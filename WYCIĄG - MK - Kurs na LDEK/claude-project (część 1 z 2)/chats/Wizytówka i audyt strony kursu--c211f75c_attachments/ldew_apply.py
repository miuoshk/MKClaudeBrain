import re, sys, html
sys.path.insert(0, "/home/claude/og")
from ldew_copy import L

R = "/home/claude/kursnaldek/public/ldew"
FILES = {"pl": f"{R}/index.html", "ua": f"{R}/ua/index.html", "ru": f"{R}/ru/index.html", "en": f"{R}/en/index.html"}
TOPIC_KEYS = ["stacjonarny", "online", "dokumenty", "inne"]
LANG_CODE = {"pl": "pl", "ua": "uk", "ru": "ru", "en": "en"}

ICONS = [
  '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
  '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
]

CSS = r"""
/* pozycjonowanie w hero */
.kicker{display:inline-flex;align-items:center;gap:10px;margin:0 0 22px;padding:8px 16px 8px 12px;border-radius:999px;border:1px solid rgba(239,228,198,.2);background:rgba(239,228,198,.07);font-size:15px;font-weight:700;line-height:1.35;color:var(--krem);text-wrap:balance}
.kicker i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--bursztyn)}
.hero-cta .btn-link{color:var(--krem)}
/* dlaczego my */
.why{list-style:none;margin:48px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}
.why li{background:var(--card);border:1px solid var(--hair);border-radius:var(--r-card);padding:28px;display:flex;flex-direction:column;gap:14px}
.why svg{width:28px;height:28px;fill:none;stroke:var(--zielen);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.why p{color:var(--text-2);font-size:16px}
@media (max-width:1100px){.why{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.why{grid-template-columns:1fr}.why li{padding:24px}}
/* droga do zawodu */
.sec.dark{background:var(--butelka);color:var(--krem)}
.sec.dark .label{color:#C4D3C7}
.sec.dark .lead{color:#D5E0D7}
.route{list-style:none;margin:56px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));counter-reset:r}
.route li{counter-increment:r;position:relative;padding-right:28px}
.route li::before{content:counter(r);position:relative;z-index:1;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--krem);color:var(--butelka);font-size:18px;font-weight:800}
.route li:last-child::before{background:var(--bursztyn)}
.route li::after{content:"";position:absolute;top:22px;left:44px;right:0;height:1px;background:#4A6E52}
.route li:last-child::after{display:none}
.route .h-3{margin-top:22px}
.route p{margin-top:10px;font-size:16px;color:#D5E0D7}
.route .tag{display:inline-flex;align-items:center;gap:8px;margin-top:16px;font-size:13px;font-weight:700;letter-spacing:.04em;color:var(--bursztyn)}
.route .tag::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.route-note{margin-top:48px;max-width:44em;font-size:15px;color:#B3BA97}
@media (max-width:860px){.route{grid-template-columns:1fr;gap:36px}.route li{padding:0 0 0 64px}.route li::before{position:absolute;left:0;top:0}.route li::after{top:44px;left:22px;right:auto;width:1px;height:calc(100% - 8px)}.route .h-3{margin-top:9px}}
/* kontakt */
.contact{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:56px;align-items:start}
.contact-aside{margin-top:28px;color:var(--text-2)}
.contact-aside a{display:inline-flex;align-items:center;min-height:44px;font-weight:700;text-underline-offset:4px}
.form{position:relative;background:var(--card);border:1px solid var(--hair);border-radius:var(--r-card);padding:32px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.field{display:flex;flex-direction:column;gap:8px;min-width:0}
.field.full{grid-column:1/-1}
.field label{font-size:14px;font-weight:700}
.field input,.field select,.field textarea{width:100%;min-height:48px;padding:10px 14px;border:1px solid var(--hair);border-radius:12px;background:var(--kosc);color:var(--text);font:inherit;font-size:16px}
.field textarea{min-height:140px;resize:vertical}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--zielen)}
.form [aria-invalid=true]{border-color:#9C4331;box-shadow:0 0 0 1px #9C4331}
.check{grid-column:1/-1;display:flex;gap:12px;align-items:flex-start;font-size:14px;line-height:1.5;color:var(--text-2);cursor:pointer}
.check input{flex:none;width:20px;height:20px;margin:2px 0 0;accent-color:var(--zielen)}
.check a{font-weight:700;text-underline-offset:3px}
.hp{position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden}
.form-foot{grid-column:1/-1;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.form-foot .btn:disabled{opacity:.6;cursor:progress}
.form-status{font-size:15px;font-weight:600}
.form-status.ok{color:var(--zielen)}
.form-status.err{color:#9C4331}
@media (max-width:860px){.contact{grid-template-columns:1fr;gap:32px}}
@media (max-width:560px){.form{grid-template-columns:1fr;padding:22px}}
/* nagłówek na telefonie: logowanie zostaje na górze */
@media (max-width:1180px){.nav ul{display:none}}
@media (max-width:560px){
  .nav .wrap{gap:8px;padding:0 14px}
  .nav-right{gap:4px}
  .nav-right .btn{min-height:40px;padding:0 13px;font-size:14px}
  .nav-right .login{display:inline-flex;border:1px solid rgba(239,228,198,.4);text-decoration:none}
  .lang-menu{margin-right:0}
  .lang-menu summary{padding:0 8px}
  .lang-menu summary span{display:none}
  .nav-logo img{height:30px}
}
@media (max-width:389px){.nav .wrap{padding:0 10px}.nav-right .btn{padding:0 10px;font-size:13px}.nav-logo img{height:26px}.lang-menu summary{padding:0 4px}}
"""

ORPH = re.compile(r"(?<=[\s(„«])([aiouwzAIOUWZвзіуйкосиаяВЗІУКОСИАЯ]) ")
def t(s):
    """Tekst do HTML: escapowanie + twarda spacja po jednoliterowych słowach."""
    out = html.escape(s, quote=False)
    return ORPH.sub(lambda m: m.group(1) + "&nbsp;", " " + out)[1:]

def raw(s):
    return ORPH.sub(lambda m: m.group(1) + "&nbsp;", " " + s)[1:]

def why_section(c):
    items = "".join(
        f'<li><svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[i]}</svg><h3 class="h-3">{t(h)}</h3><p>{t(p)}</p></li>'
        for i, (h, p) in enumerate(c["why"]))
    return (f'<section class="sec" id="dlaczego">\n  <div class="wrap">\n    <div class="sec-head"><p class="label">{t(c["why_label"])}</p>'
            f'<h2 class="h-sec">{t(c["why_h"])}</h2><p class="lead">{t(c["why_lead"])}</p></div>\n'
            f'    <ul class="why">{items}</ul>\n  </div>\n</section>\n')

def route_section(c):
    items = "".join(f'<li><h3 class="h-3">{t(h)}</h3><p>{t(p)}</p><span class="tag">{t(tag)}</span></li>' for h, p, tag in c["route"])
    return (f'<section class="sec dark" id="droga">\n  <div class="wrap">\n    <div class="sec-head"><p class="label">{t(c["path_label"])}</p>'
            f'<h2 class="h-sec">{t(c["path_h"])}</h2><p class="lead">{t(c["path_lead"])}</p></div>\n'
            f'    <ol class="route">{items}</ol>\n    <p class="route-note">{t(c["path_note"])}</p>\n  </div>\n</section>\n')

def contact_section(c, lang):
    a = lambda s: html.escape(s, quote=True)
    opts = "".join(f'<option value="{k}"{" selected" if i == 0 else ""}>{t(v)}</option>' for i, (k, v) in enumerate(zip(TOPIC_KEYS, c["topics"])))
    return f'''<section class="sec alt" id="kontakt">
  <div class="wrap contact">
    <div class="sec-head"><p class="label">{t(c["c_label"])}</p><h2 class="h-sec">{t(c["c_h"])}</h2><p class="lead">{t(c["c_lead"])}</p><p class="contact-aside">{t(c["c_aside"])}<br><a href="mailto:info@zenitlabs.pl">info@zenitlabs.pl</a></p></div>
    <form class="form" id="kontakt-form" novalidate data-msg-sending="{a(c["m_sending"])}" data-msg-ok="{a(c["m_ok"])}" data-msg-invalid="{a(c["m_invalid"])}" data-msg-rate="{a(c["m_rate"])}" data-msg-server="{a(c["m_server"])}">
      <div class="field"><label for="f-name">{t(c["f_name"])}</label><input id="f-name" name="name" autocomplete="name" required minlength="2" maxlength="120"></div>
      <div class="field"><label for="f-email">{t(c["f_email"])}</label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="200"></div>
      <div class="field"><label for="f-phone">{t(c["f_phone"])}</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="40" pattern="[+()\\d\\s.\\-]*"></div>
      <div class="field"><label for="f-topic">{t(c["f_topic"])}</label><select id="f-topic" name="topic">{opts}</select></div>
      <div class="field full"><label for="f-msg">{t(c["f_msg"])}</label><textarea id="f-msg" name="message" required minlength="10" maxlength="4000" placeholder="{a(c["f_ph"])}"></textarea></div>
      <div class="hp" aria-hidden="true"><label for="f-web">Website</label><input id="f-web" name="website" tabindex="-1" autocomplete="off"></div>
      <label class="check"><input type="checkbox" name="consent" required><span>{raw(c["f_consent"])}</span></label>
      <input type="hidden" name="lang" value="{LANG_CODE[lang]}">
      <div class="form-foot"><button class="btn btn-primary" type="submit">{t(c["f_btn"])}</button><p class="form-status" role="status" aria-live="polite"></p></div>
    </form>
  </div>
</section>
'''

FORM_JS = r"""
  // Formularz kontaktowy: JSON na /api/kontakt (mail na info@zenitlabs.pl). elapsed i pole website odsiewają boty.
  const form = document.getElementById("kontakt-form");
  if (form) {
    const t0 = performance.now();
    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');
    const fields = () => [...form.querySelectorAll("input,textarea,select")].filter((el) => el.name && el.name !== "website" && el.type !== "hidden");
    const say = (kind, text) => { status.className = "form-status " + kind; status.textContent = text; };
    const mark = (names) => { for (const el of fields()) { if (names.includes(el.name)) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid"); } };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const bad = fields().filter((el) => !el.checkValidity()).map((el) => el.name);
      mark(bad);
      if (bad.length) { say("err", form.dataset.msgInvalid); form.elements[bad[0]].focus(); return; }
      const d = new FormData(form);
      const body = { name: d.get("name"), email: d.get("email"), phone: d.get("phone") || "", topic: d.get("topic"), message: d.get("message"), consent: form.elements.consent.checked, lang: d.get("lang"), website: d.get("website") || "", elapsed: Math.round(performance.now() - t0) };
      const label = button.textContent;
      button.disabled = true; button.textContent = form.dataset.msgSending; say("", "");
      try {
        const res = await fetch("/api/kontakt", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.ok) { form.reset(); say("ok", form.dataset.msgOk); }
        else {
          if (Array.isArray(json.fields)) mark(json.fields);
          say("err", json.error === "rate" ? form.dataset.msgRate : json.error === "invalid" ? form.dataset.msgInvalid : form.dataset.msgServer);
        }
      } catch { say("err", form.dataset.msgServer); }
      finally { button.disabled = false; button.textContent = label; }
    });
  }
"""

def apply(lang, path):
    c = L[lang]
    s = open(path, encoding="utf-8").read()
    assert 'id="dlaczego"' not in s, "już zastosowane"
    # CSS
    s = s.replace("</style>", CSS.strip() + "\n</style>", 1)
    # nawigacja
    nav = "".join(f'<li><a href="#{h}">{t(n)}</a></li>' for h, n in zip(["dlaczego", "droga", "kurs", "kontakt"], c["nav"]))
    s, n = re.subn(r'(<nav aria-label="[^"]+"><ul>).*?(</ul></nav>)', lambda m: m.group(1) + nav + m.group(2), s, count=1); assert n == 1
    # hero: wyróżnik nad etykietą, drugi przycisk prowadzi do kontaktu, cennik jako link
    s, n = re.subn(r'(<section class="hero">\s*<div class="wrap">\s*<div>\s*)', lambda m: m.group(1) + f'<p class="kicker"><i aria-hidden="true"></i>{t(c["kicker"])}</p>\n      ', s, count=1); assert n == 1
    s, n = re.subn(r'<a class="btn btn-ghost" href="https://kursnaldek.pl/cennik">([^<]+)</a></div>',
                   lambda m: f'<a class="btn btn-ghost" href="#kontakt">{t(c["ghost"])}</a><a class="btn btn-link" href="https://kursnaldek.pl/cennik">{m.group(1)}</a></div>', s, count=1); assert n == 1
    # nowe sekcje po liczbach
    s, n = re.subn(r'(<section class="stats"[^>]*>.*?</section>\n)', lambda m: m.group(1) + why_section(c) + route_section(c), s, count=1, flags=re.S); assert n == 1
    # kontakt przed FAQ, FAQ na jasnym tle (kontakt ma alt)
    s, n = re.subn(r'<section class="sec alt" id="pytania">', lambda m: contact_section(c, lang) + '<section class="sec" id="pytania">', s, count=1); assert n == 1
    # FAQ: dwa nowe pytania na początku
    faq = "".join(f'<details><summary>{t(q)}<i aria-hidden="true"></i></summary><p>{raw(a)}</p></details>' for q, a in c["faq"])
    s, n = re.subn(r'<div class="faq">', lambda m: '<div class="faq">' + faq, s, count=1); assert n == 1
    # stopka: adres kontaktowy
    s, n = re.subn(r'(<footer class="foot">\s*<span>[^<]*(?:<[^>]+>[^<]*)*?</span>)', lambda m: m.group(1) + f'\n      <a href="mailto:info@zenitlabs.pl">{t(c["foot_contact"])}: info@zenitlabs.pl</a>', s, count=1); assert n == 1
    # skrypt formularza
    s, n = re.subn(r'\n\}\)\(\);\n</script>', lambda m: FORM_JS + "})();\n</script>", s, count=1); assert n == 1
    # JSON-LD: kurs online i stacjonarny
    s = s.replace('"courseMode": "Online"', '"courseMode": ["Online", "Onsite"]')
    open(path, "w", encoding="utf-8").write(s)
    print("ok", lang)

for lang, path in FILES.items():
    apply(lang, path)
