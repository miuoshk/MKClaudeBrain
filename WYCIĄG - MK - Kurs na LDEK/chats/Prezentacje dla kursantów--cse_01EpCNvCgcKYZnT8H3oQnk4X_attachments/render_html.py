# -*- coding: utf-8 -*-
"""Renderer storyboard.json → pojedynczy, samodzielny plik HTML (własny silnik deckowy)."""
import json, os, re, html

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
SVG = os.path.join(ROOT, "svg")


def E(s):
    return html.escape(s or "")


def NL(s):
    return E(s).replace("\n", "<br>")


def svg_inline(name):
    p = os.path.join(SVG, name)
    with open(p, encoding="utf-8") as f:
        s = f.read()
    # unikalne id markerów w obrębie dokumentu
    key = re.sub(r"\W", "", name)[:14]
    for m in re.findall(r'id="(ar-\w+|dot-\w+)"', s):
        s = s.replace(f'id="{m}"', f'id="{m}-{key}"').replace(f'url(#{m})', f'url(#{m}-{key})')
    s = s.replace('<svg ', '<svg preserveAspectRatio="xMidYMid meet" ', 1)
    s = re.sub(r'(<svg[^>]*?)\swidth="\d+"\s+height="\d+"', r"\1", s, count=1)
    return s


# ─────────────────────────────────────────────────────────── layouty
def cover(d):
    return f"""<div class="l-cover">
 <div class="cv-left">
   <div class="kick">{E(d['kicker'])}</div>
   <div class="cv-brand">Kurs<br>na LDEK</div>
   <div class="cv-rule"></div>
   <div class="cv-meta">{NL(d['meta'])}</div>
 </div>
 <div class="cv-right">
   <h1>{NL(d['title'])}</h1>
   <div class="cv-rule2"></div>
   <p>{E(d['subtitle'])}</p>
 </div></div>"""


def chapter(d):
    items = "".join(f"<li>{E(i)}</li>" for i in d["items"])
    foot = f'<div class="ch-foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-chapter">
 <div class="ch-left"><div class="ch-num">{E(d['num'])}</div><div class="ch-rule"></div>
   <h2>{NL(d['title'])}</h2></div>
 <div class="ch-right"><div class="kick">W tej sekcji</div><ul>{items}</ul>{foot}</div></div>"""


def figure(d):
    note = (f'<div class="fig-note">{E(d["note"])}</div>') if d.get("note") else ""
    return f"""<div class="l-figure">
 <header><div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2></header>
 <div class="fig-wrap">{svg_inline(d['svg'])}</div>{note}</div>"""


def trap(d):
    cards = "".join(
        f'<div class="tp-card"><h4>{E(t)}</h4><p>{E(x)}</p></div>' for t, x in d["items"])
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-trap">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>
 <p class="lead">{E(d['body'])}</p>
 <div class="tp-grid c{len(d['items'])}">{cards}</div>{foot}</div>"""


def photo(d):
    pts = "".join(f'<div class="ph-row"><span>{E(t)}</span><p>{E(x)}</p></div>'
                  for t, x in d["points"])
    return f"""<div class="l-photo">
 <div class="ph-left">
   <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>
   <div class="ph-frame"><div class="ph-lab">Miejsce na rycinę</div><div class="ph-rule"></div>
     <p>{E(d['placeholder'])}</p></div>
   <div class="ph-hint">wstaw własne zdjęcie kliniczne / RTG albo rycinę z licencją</div>
 </div>
 <div class="ph-right"><p class="lead">{E(d['lead'])}</p>{pts}</div></div>"""


def table(d):
    th = "".join(f"<th>{NL(h)}</th>" for h in d["headers"])
    tr = "".join("<tr>" + "".join(f"<td>{NL(c)}</td>" for c in row) + "</tr>"
                 for row in d["rows"])
    extra = ""
    if d.get("extra"):
        cards = "".join(f'<div class="tx-card"><h5>{E(t)}</h5><p>{E(x)}</p></div>'
                        for t, x in d["extra"])
        extra = f'<div class="kick tx-t">{E(d["extra_title"])}</div><div class="tx-grid">{cards}</div>'
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-table">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>
 <table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table>{extra}{foot}</div>"""


def compare(d):
    cols = "".join(
        f'<div class="cp-col a-{ck}"><h4>{E(name)}</h4><ul>' +
        "".join(f"<li>{E(b)}</li>" for b in bs) + "</ul></div>"
        for name, ck, bs in d["cols"])
    lead = f'<p class="lead">{E(d["lead"])}</p>' if d.get("lead") else ""
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-compare">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>{lead}
 <div class="cp-grid c{len(d['cols'])}">{cols}</div>{foot}</div>"""


def flow(d):
    steps = "".join(
        f'<div class="fl-step"><div class="fl-n">{i+1}</div><h4>{E(t)}</h4>'
        f'<div class="fl-tag">{E(tag)}</div><p>{E(x)}</p></div>'
        for i, (t, tag, x) in enumerate(d["steps"]))
    foot = f'<div class="fl-foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-flow">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>
 <div class="fl-grid c{len(d['steps'])}">{steps}</div>{foot}</div>"""


def quiz(d):
    opts = "".join(f'<div class="qz-opt"><b>{E(l)}</b><span>{E(o)}</span></div>'
                   for l, o in d["options"])
    return f"""<div class="l-quiz">
 <div class="kick">{E(d['kicker'])}</div>
 <h2>{E(d['question'])}</h2><div class="qz-list">{opts}</div></div>"""


def answer(d):
    ds = "".join(f'<div class="an-row"><b>{E(l)}</b><p>{E(w)}</p></div>'
                 for l, w in d["distractors"])
    return f"""<div class="l-answer">
 <div class="an-top"><div class="an-badge"><span>{E(d['correct'])}</span><small>POPRAWNA</small></div>
  <div><div class="kick k-green">Dlaczego</div><p class="an-exp">{E(d['explanation'])}</p></div></div>
 <div class="kick">Dlaczego nie pozostałe</div><div class="an-list">{ds}</div></div>"""


def bignumber(d):
    side = "".join(f'<div class="bn-row"><b>{E(k)}</b><span>{E(v)}</span></div>'
                   for k, v in d["side"])
    return f"""<div class="l-big">
 <div class="bn-left"><div class="kick">{E(d['kicker'])}</div>
   <div class="bn-val">{E(d['value'])}</div><div class="bn-rule"></div>
   <div class="bn-lab">{E(d['label'])}</div></div>
 <div class="bn-right"><p>{E(d['body'])}</p><div class="bn-side">{side}</div></div></div>"""


def lst(d):
    lead = f'<p class="lead">{E(d["lead"])}</p>' if d.get("lead") else ""
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    if d.get("numbered"):
        items = "".join(f'<div class="ls-num"><i>{i+1}</i><span>{E(t)}</span></div>'
                        for i, t in enumerate(d["numbered"]))
        return f"""<div class="l-list">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>{lead}
 <div class="ls-grid num">{items}</div>{foot}</div>"""
    items = "".join(f'<div class="ls-card"><h5>{E(t)}</h5><p>{E(x)}</p></div>'
                    for t, x in d["items"])
    cols = "two" if len(d["items"]) >= 5 else "one"
    return f"""<div class="l-list">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>{lead}
 <div class="ls-grid {cols}">{items}</div>{foot}</div>"""


def mnemonic(d):
    rows = "".join(f'<div class="mn-row"><div class="mn-code">{E(c)}</div>'
                   f'<div class="mn-hook">{E(h)}</div><p>{E(x)}</p></div>'
                   for c, h, x in d["items"])
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-mnemo">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>
 <p class="lead">{E(d['lead'])}</p>{rows}{foot}</div>"""


def definition(d):
    fs = "".join(f'<div class="df-row"><b>{E(f)}</b><span>{E(x)}</span></div>'
                 for f, x in d["formulas"])
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-def">
 <div class="df-head"><div class="kick">{E(d['kicker'])}</div>
   <h1>{E(d['term'])}</h1><p>{E(d['body'])}</p></div>
 <div class="df-body">{fs}{foot}</div></div>"""


def split(d):
    pts = "".join(f'<div class="sp-card"><h5>{E(t)}</h5><p>{E(x)}</p></div>'
                  for t, x in d["points"])
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-split">
 <div class="sp-left"><div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>
   <div class="sp-rule"></div><p>{E(d['lead'])}</p></div>
 <div class="sp-right">{pts}{foot}</div></div>"""


def takehome(d):
    rows = "".join(f'<div class="th-row"><i>{i+1}</i><div><h5>{E(t)}</h5><p>{E(x)}</p></div></div>'
                   for i, (t, x) in enumerate(d["points"]))
    foot = f'<div class="foot">{E(d["foot"])}</div>' if d.get("foot") else ""
    return f"""<div class="l-take">
 <div class="kick">{E(d['kicker'])}</div><h2>{NL(d['title'])}</h2>{rows}{foot}</div>"""


R = {"cover": cover, "chapter": chapter, "figure": figure, "trap": trap, "photo": photo,
     "table": table, "compare": compare, "flow": flow, "quiz": quiz, "answer": answer,
     "bignumber": bignumber, "list": lst, "mnemonic": mnemonic, "definition": definition,
     "split": split, "takehome": takehome}

CSS = r"""
:root{
 --ink:#0F1B2D; --inksoft:#3A4A61; --paper:#FAF8F4; --surface:#ECE6DC; --line:#C9C1B4;
 --teal:#0F8B8D; --teald:#0A6265; --teall:#D3EAEA;
 --orange:#E36414; --orangel:#FBE3D2; --violet:#6D5BD0; --violetl:#E4E0F8;
 --gold:#C99A2E; --goldl:#F7EBCF; --red:#C42E2E; --redl:#F8DCDC;
 --green:#2E7D5B; --greenl:#D8EDE3; --muted:#7C8AA0;
 --a:var(--teal); --al:var(--teall);
 --sans:"Calibri","Carlito","Trebuchet MS",system-ui,sans-serif;
 --serif:"Cambria","Caladea",Georgia,"Times New Roman",serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;background:#11151c;font-family:var(--sans);overflow:hidden}
#stage{position:absolute;top:50%;left:50%;width:1280px;height:720px;
 transform-origin:center center;background:var(--paper);overflow:hidden;
 box-shadow:0 30px 80px rgba(0,0,0,.55)}
.slide{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .22s}
.slide.on{opacity:1;pointer-events:auto}
.slide>div{position:absolute;inset:0;background:var(--paper)}
.a-teal{--a:var(--teal);--al:var(--teall)} .a-orange{--a:var(--orange);--al:var(--orangel)}
.a-violet{--a:var(--violet);--al:var(--violetl)} .a-gold{--a:var(--gold);--al:var(--goldl)}
.a-red{--a:var(--red);--al:var(--redl)} .a-green{--a:var(--green);--al:var(--greenl)}
.a-ink{--a:var(--ink);--al:var(--surface)}
.kick{font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--a)}
.k-green{color:var(--green)}
h1,h2{font-family:var(--serif);font-weight:700;color:var(--ink);line-height:1.06}
h2{font-size:25px;margin:5px 0 0}
.lead{font-size:13px;color:var(--inksoft);line-height:1.45}
.foot{font-size:10.5px;color:var(--inksoft);line-height:1.4;border-top:1px solid var(--line);padding-top:8px;margin-top:auto}
.num{position:absolute;right:26px;bottom:16px;font-size:11px;font-weight:700;color:var(--muted);z-index:5}

/* cover */
.l-cover{display:grid;grid-template-columns:440px 1fr;background:var(--ink)!important}
.cv-left{background:var(--teald);padding:64px 52px;display:flex;flex-direction:column;
 border-right:5px solid var(--teal)}
.cv-left .kick{color:var(--teall)}
.cv-brand{font-family:var(--serif);font-size:44px;color:#fff;font-weight:700;line-height:1.05;margin-top:34px}
.cv-rule{width:100px;height:3px;background:var(--teall);margin:auto 0 26px}
.cv-meta{font-size:11.5px;color:var(--teall);line-height:1.5}
.cv-right{padding:110px 60px;display:flex;flex-direction:column;justify-content:center}
.cv-right h1{font-size:52px;color:#fff}
.cv-rule2{width:140px;height:4px;background:var(--teal);margin:34px 0 26px}
.cv-right p{font-size:15px;color:var(--teall);line-height:1.5;max-width:640px}

/* chapter */
.l-chapter{display:grid;grid-template-columns:500px 1fr}
.ch-left{background:var(--a);padding:56px 46px;display:flex;flex-direction:column}
.ch-num{font-family:var(--serif);font-size:92px;font-weight:700;color:#fff;line-height:1}
.ch-rule{width:96px;height:4px;background:#fff;margin:22px 0 26px}
.ch-left h2{color:#fff;font-size:27px}
.ch-right{padding:104px 54px 40px 44px;display:flex;flex-direction:column}
.ch-right ul{list-style:none;margin-top:18px}
.ch-right li{font-size:15px;color:var(--ink);padding:9px 0 9px 22px;position:relative;line-height:1.35}
.ch-right li:before{content:"";position:absolute;left:0;top:15px;width:9px;height:9px;
 border-radius:50%;background:var(--a)}
.ch-foot{margin-top:auto;border-top:1px solid var(--line);padding-top:14px;font-size:11px;color:var(--muted)}

/* figure */
.l-figure{padding:20px 24px 16px;display:flex;flex-direction:column;gap:8px}
.l-figure header h2{font-size:21px}
.fig-wrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.fig-wrap svg{max-width:100%;max-height:100%;height:100%;width:auto}
.fig-note{background:var(--surface);border-left:4px solid var(--a);border-radius:8px;
 padding:9px 14px;font-size:10.5px;color:var(--inksoft);line-height:1.4}

/* trap */
.l-trap{background:var(--al)!important;padding:34px 40px 26px;display:flex;flex-direction:column;
 border-top:8px solid var(--a)}
.l-trap h2{font-size:28px;margin-bottom:12px}
.tp-grid{display:grid;gap:16px;margin:20px 0 auto}
.tp-grid.c3{grid-template-columns:repeat(3,1fr)} .tp-grid.c2{grid-template-columns:repeat(2,1fr)}
.tp-card{background:var(--paper);border-radius:12px;border-top:5px solid var(--a);padding:18px 18px 20px}
.tp-card h4{font-size:13px;color:var(--a);letter-spacing:.02em;margin-bottom:9px}
.tp-card p{font-size:12px;color:var(--inksoft);line-height:1.5}
.l-trap .foot{border:0;font-size:11px;color:var(--ink);padding-top:12px}

/* photo */
.l-photo{display:grid;grid-template-columns:610px 1fr}
.ph-left{background:var(--al);padding:38px 34px;display:flex;flex-direction:column}
.ph-left h2{font-size:24px;margin-bottom:16px}
.ph-frame{flex:1;border:2px dashed var(--a);border-radius:14px;background:var(--paper);
 display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center}
.ph-lab{font-size:10px;letter-spacing:.14em;font-weight:700;color:var(--a);text-transform:uppercase}
.ph-rule{width:64px;height:3px;background:var(--a);margin:12px 0 16px}
.ph-frame p{font-size:12.5px;color:var(--inksoft);line-height:1.5;max-width:400px}
.ph-hint{font-size:9.5px;color:var(--muted);text-align:center;margin-top:10px}
.ph-right{padding:38px 34px;display:flex;flex-direction:column;gap:9px}
.ph-right .lead{margin-bottom:6px}
.ph-row{background:var(--surface);border-radius:9px;padding:10px 14px}
.ph-row span{display:block;font-size:10px;font-weight:700;letter-spacing:.1em;
 text-transform:uppercase;color:var(--a);margin-bottom:3px}
.ph-row p{font-size:12px;color:var(--ink);line-height:1.4}

/* table */
.l-table{padding:26px 30px 20px;display:flex;flex-direction:column}
.l-table h2{font-size:23px;margin-bottom:14px}
table{width:100%;border-collapse:separate;border-spacing:0 3px;font-size:11px}
th{background:var(--a);color:#fff;font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;
 text-align:left;padding:8px 11px;line-height:1.25}
th:first-child{border-radius:6px 0 0 6px} th:last-child{border-radius:0 6px 6px 0}
td{padding:8px 11px;color:var(--ink);line-height:1.35;vertical-align:top}
tbody tr:nth-child(odd) td{background:var(--surface)}
tbody td:first-child{font-weight:700;color:var(--a);border-radius:6px 0 0 6px}
tbody td:last-child{border-radius:0 6px 6px 0}
.tx-t{margin:12px 0 8px}
.tx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.tx-card{border:1px solid var(--line);border-radius:9px;padding:10px 12px}
.tx-card h5{font-size:11.5px;color:var(--ink)} .tx-card p{font-size:10px;color:var(--muted);line-height:1.35;margin-top:3px}

/* compare */
.l-compare{padding:26px 30px 20px;display:flex;flex-direction:column}
.l-compare h2{font-size:23px} .l-compare .lead{margin:10px 0 4px}
.cp-grid{display:grid;gap:14px;margin:14px 0 auto;min-height:0}
.cp-grid.c2{grid-template-columns:repeat(2,1fr)} .cp-grid.c3{grid-template-columns:repeat(3,1fr)}
.cp-col{border:1px solid var(--line);border-radius:13px;overflow:hidden;background:var(--paper);
 display:flex;flex-direction:column}
.cp-col h4{background:var(--a);color:#fff;font-size:11px;letter-spacing:.08em;text-transform:uppercase;
 padding:10px 14px;line-height:1.25}
.cp-col ul{list-style:none;padding:12px 14px 14px}
.cp-col li{font-size:11.5px;color:var(--ink);line-height:1.42;padding:0 0 8px 14px;position:relative}
.cp-col li:before{content:"";position:absolute;left:0;top:6px;width:6px;height:6px;border-radius:50%;
 background:var(--a)}

/* flow */
.l-flow{background:var(--surface)!important;padding:26px 30px 18px;display:flex;flex-direction:column}
.l-flow h2{font-size:24px}
.fl-grid{display:grid;gap:18px;margin:16px 0 14px;flex:1;min-height:0}
.fl-grid.c3{grid-template-columns:repeat(3,1fr)} .fl-grid.c4{grid-template-columns:repeat(4,1fr)}
.fl-step{background:var(--paper);border-radius:13px;border-top:5px solid var(--a);padding:16px 16px 18px;
 position:relative;display:flex;flex-direction:column}
.fl-step:not(:last-child):after{content:"›";position:absolute;right:-14px;top:50%;transform:translateY(-50%);
 font-size:24px;color:var(--a);font-weight:700}
.fl-n{width:26px;height:26px;border-radius:50%;background:var(--a);color:#fff;font-family:var(--serif);
 font-weight:700;font-size:13px;display:grid;place-items:center;margin-bottom:10px}
.fl-step h4{font-size:13px;color:var(--ink);line-height:1.3}
.fl-tag{display:inline-block;align-self:flex-start;background:var(--al);color:var(--a);font-size:9.5px;
 font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:4px 9px;border-radius:9px;margin:9px 0 10px}
.fl-step p{font-size:11.5px;color:var(--inksoft);line-height:1.45}
.fl-foot{background:var(--paper);border-left:5px solid var(--a);border-radius:10px;padding:11px 15px;
 font-size:11px;color:var(--ink);line-height:1.4}

/* quiz */
.l-quiz{background:var(--ink)!important;padding:44px 46px;border-top:8px solid var(--a);
 display:flex;flex-direction:column}
.l-quiz h2{color:#fff;font-size:25px;margin:12px 0 22px;line-height:1.25;max-width:1120px}
.qz-list{display:flex;flex-direction:column;gap:9px}
.qz-opt{display:flex;align-items:stretch;background:var(--inksoft);border-radius:9px;overflow:hidden}
.qz-opt b{background:var(--a);color:#fff;font-family:var(--serif);font-size:15px;width:52px;
 display:grid;place-items:center}
.qz-opt span{padding:12px 16px;color:#fff;font-size:13px;line-height:1.35}

/* answer */
.l-answer{padding:30px 34px;display:flex;flex-direction:column}
.an-top{display:grid;grid-template-columns:150px 1fr;gap:26px;margin-bottom:22px}
.an-badge{background:var(--green);border-radius:13px;display:flex;flex-direction:column;
 align-items:center;justify-content:center;padding:16px}
.an-badge span{font-family:var(--serif);font-size:52px;font-weight:700;color:#fff;line-height:1}
.an-badge small{font-size:9px;letter-spacing:.14em;color:var(--greenl);margin-top:6px}
.an-exp{font-size:13px;color:var(--ink);line-height:1.5;margin-top:8px}
.an-list{display:flex;flex-direction:column;gap:9px;margin-top:10px;border-top:1px solid var(--line);padding-top:12px}
.an-row{display:grid;grid-template-columns:38px 1fr;gap:14px;align-items:start}
.an-row b{background:var(--surface);border-radius:8px;font-family:var(--serif);font-size:14px;
 color:var(--muted);text-align:center;padding:6px 0}
.an-row p{font-size:11.5px;color:var(--inksoft);line-height:1.45}

/* bignumber */
.l-big{display:grid;grid-template-columns:560px 1fr}
.bn-left{background:var(--a);padding:48px 44px;display:flex;flex-direction:column}
.bn-left .kick{color:#fff;opacity:.85}
.bn-val{font-family:var(--serif);font-size:120px;font-weight:700;color:#fff;line-height:1;margin-top:26px}
.bn-rule{width:96px;height:4px;background:#fff;margin:26px 0 20px}
.bn-lab{font-size:16px;color:#fff;line-height:1.4}
.bn-right{padding:48px 40px;display:flex;flex-direction:column}
.bn-right>p{font-size:13.5px;color:var(--ink);line-height:1.6}
.bn-side{margin-top:auto;display:flex;flex-direction:column;gap:9px}
.bn-row{display:grid;grid-template-columns:140px 1fr;gap:16px;align-items:center}
.bn-row b{background:var(--al);color:var(--a);font-family:var(--serif);font-size:13px;text-align:center;
 padding:7px 0;border-radius:8px}
.bn-row span{font-size:11.5px;color:var(--inksoft);line-height:1.35}

/* list */
.l-list{padding:26px 30px 20px;display:flex;flex-direction:column}
.l-list h2{font-size:24px} .l-list .lead{margin:10px 0 0}
.ls-grid{display:grid;gap:10px;margin:16px 0 auto;min-height:0}
.ls-grid.two{grid-template-columns:1fr 1fr} .ls-grid.one{grid-template-columns:1fr}
.ls-grid.num{grid-template-columns:1fr 1fr;gap:7px 26px}
.ls-card{background:var(--surface);border-left:4px solid var(--a);border-radius:9px;padding:10px 14px}
.ls-card h5{font-size:11px;color:var(--a);letter-spacing:.04em;margin-bottom:4px}
.ls-card p{font-size:11.5px;color:var(--ink);line-height:1.42}
.ls-num{display:flex;gap:12px;align-items:center}
.ls-num i{width:24px;height:24px;flex:none;border-radius:50%;background:var(--a);color:#fff;
 font-family:var(--serif);font-style:normal;font-weight:700;font-size:12px;display:grid;place-items:center}
.ls-num span{font-size:12.5px;color:var(--ink);line-height:1.3}

/* mnemonic */
.l-mnemo{background:var(--al)!important;padding:30px 34px 22px;display:flex;flex-direction:column;gap:10px}
.l-mnemo h2{font-size:28px}
.mn-row{display:grid;grid-template-columns:120px 220px 1fr;background:var(--paper);border-radius:12px;
 overflow:hidden;align-items:center;flex:1;min-height:0}
.mn-code{background:var(--a);color:#fff;font-family:var(--serif);font-size:26px;font-weight:700;
 text-align:center;padding:16px 0;height:100%;display:grid;place-items:center}
.mn-hook{font-family:var(--serif);font-style:italic;font-size:14px;color:var(--a);padding:0 18px}
.mn-row p{font-size:12px;color:var(--ink);line-height:1.45;padding:12px 18px 12px 0}

/* definition */
.l-def{display:flex;flex-direction:column}
.df-head{background:var(--a);padding:34px 38px 28px}
.df-head .kick{color:#fff;opacity:.85}
.df-head h1{font-size:46px;color:#fff;margin:8px 0 12px}
.df-head p{font-size:13.5px;color:#fff;line-height:1.55;max-width:1100px}
.df-body{padding:22px 38px 20px;display:flex;flex-direction:column;gap:9px;flex:1}
.df-row{background:var(--surface);border-radius:10px;padding:13px 18px;display:grid;
 grid-template-columns:340px 1fr;gap:20px;align-items:center}
.df-row b{font-family:var(--serif);font-size:18px;color:var(--a)}
.df-row span{font-size:12px;color:var(--inksoft);line-height:1.35}

/* split */
.l-split{display:grid;grid-template-columns:420px 1fr}
.sp-left{background:var(--al);padding:40px 32px;display:flex;flex-direction:column}
.sp-left h2{font-size:25px;margin-top:8px}
.sp-rule{width:80px;height:3px;background:var(--a);margin:20px 0 18px}
.sp-left p{font-size:12.5px;color:var(--inksoft);line-height:1.55}
.sp-right{padding:26px 30px 20px;display:flex;flex-direction:column;gap:8px}
.sp-card{background:var(--surface);border-radius:9px;padding:9px 14px}
.sp-card h5{font-size:10px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--a)}
.sp-card p{font-size:11.5px;color:var(--ink);line-height:1.4;margin-top:3px}

/* takehome */
.l-take{background:var(--ink)!important;padding:34px 38px 24px;display:flex;flex-direction:column;gap:9px}
.l-take h2{color:#fff;font-size:29px;margin-bottom:10px}
.th-row{display:grid;grid-template-columns:64px 1fr;background:var(--inksoft);border-radius:11px;
 overflow:hidden;align-items:center;flex:1;min-height:0}
.th-row i{background:var(--a);color:#fff;font-family:var(--serif);font-style:normal;font-weight:700;
 font-size:22px;height:100%;display:grid;place-items:center}
.th-row h5{font-size:12.5px;color:var(--al);padding:10px 18px 0}
.th-row p{font-size:11.5px;color:#fff;line-height:1.45;padding:4px 18px 10px}
.l-take .foot{border-top-color:#31405a;color:var(--muted);font-size:9.5px}

/* chrome */
#bar{position:fixed;left:0;bottom:0;height:3px;background:var(--teal);z-index:20;transition:width .2s}
#hud{position:fixed;right:16px;bottom:12px;color:#7b8798;font-size:12px;z-index:20;font-family:var(--sans)}
#hud b{color:#dfe6ee}
#help{position:fixed;left:16px;bottom:12px;color:#5d6976;font-size:11px;z-index:20}
#grid{position:fixed;inset:0;background:#0d1117;overflow:auto;display:none;z-index:30;padding:22px;
 grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}
#grid.on{display:grid}
.gcell{position:relative;aspect-ratio:16/9;background:#1a2230;border-radius:8px;overflow:hidden;cursor:pointer;
 border:2px solid transparent}
.gcell:hover{border-color:var(--teal)}
.gcell .mini{position:absolute;top:0;left:0;width:1280px;height:720px;transform-origin:top left}
.gcell b{position:absolute;right:6px;bottom:4px;font-size:10px;color:#8b98a8;z-index:3}
@media print{
 html,body{overflow:visible;background:#fff}
 #stage{position:static;transform:none!important;box-shadow:none;page-break-after:always}
 .slide{position:static;opacity:1!important;page-break-after:always;width:1280px;height:720px}
 #bar,#hud,#help,#grid{display:none}
}
"""

JS = r"""
const slides=[...document.querySelectorAll('.slide')];
let i=0;
function fit(){const s=Math.min(innerWidth/1280,innerHeight/720)*0.97;
 stage.style.transform=`translate(-50%,-50%) scale(${s})`;}
function show(n){i=Math.max(0,Math.min(slides.length-1,n));
 slides.forEach((s,k)=>s.classList.toggle('on',k===i));
 hud.innerHTML=`<b>${i+1}</b> / ${slides.length}`;
 bar.style.width=((i+1)/slides.length*100)+'%';
 location.hash=i+1;}
addEventListener('resize',fit);
addEventListener('keydown',e=>{
 if(grid.classList.contains('on')){if(e.key==='Escape'||e.key==='o'){grid.classList.remove('on');}return;}
 if(['ArrowRight','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();show(i+1);}
 else if(['ArrowLeft','PageUp','Backspace'].includes(e.key)){e.preventDefault();show(i-1);}
 else if(e.key==='Home')show(0); else if(e.key==='End')show(slides.length-1);
 else if(e.key==='o'||e.key==='Escape'){buildGrid();grid.classList.add('on');}
 else if(e.key==='f'){document.documentElement.requestFullscreen?.();}
});
stage.addEventListener('click',e=>{show(i+(e.clientX<innerWidth*0.28?-1:1));});
let gridBuilt=false;
function buildGrid(){if(gridBuilt)return;gridBuilt=true;
 slides.forEach((s,k)=>{const c=document.createElement('div');c.className='gcell';
  const m=document.createElement('div');m.className='mini';m.innerHTML=s.innerHTML;
  m.style.transform='scale(0.1875)';c.appendChild(m);
  const b=document.createElement('b');b.textContent=k+1;c.appendChild(b);
  c.onclick=()=>{grid.classList.remove('on');show(k);};grid.appendChild(c);});}
fit();show(parseInt(location.hash.slice(1))-1||0);
"""


def build(sb, out):
    parts = []
    for n, d in enumerate(sb["slides"], 1):
        acc = d.get("accent", "teal")
        body = R[d["type"]](d)
        num = "" if d["type"] == "cover" else f'<div class="num">{n:02d}</div>'
        parts.append(f'<section class="slide a-{acc}" data-n="{n}">{body}{num}</section>')
    doc = f"""<!doctype html><html lang="pl"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Aparaty profilaktyczne i lecznicze — ortodoncja, rozdział 7</title>
<style>{CSS}</style></head><body>
<div id="stage">{''.join(parts)}</div>
<div id="bar"></div><div id="hud"></div>
<div id="help">← → nawigacja · O — miniatury · F — pełny ekran · Ctrl+P — PDF</div>
<div id="grid"></div>
<script>{JS}</script></body></html>"""
    with open(out, "w", encoding="utf-8") as f:
        f.write(doc)
    return len(sb["slides"]), len(doc)


if __name__ == "__main__":
    sb = json.load(open(os.path.join(ROOT, "storyboard.json"), encoding="utf-8"))
    out = os.path.join(ROOT, "Aparaty-ortodontyczne-rozdzial-7.html")
    k, sz = build(sb, out)
    print(f"HTML: {k} slajdów, {sz/1024:.0f} KB → {out}")
