#!/usr/bin/env python3
"""Przebudowa wizytówki LDEW (public/ldew/**/index.html) na układ v2.

Treść bierzemy z obecnych stron (4 języki), więc teksty się nie gubią; zmienia się układ, style i skrypty.
Użycie: python3 scripts/ldew/build-ldew.py   (wymaga beautifulsoup4)
Szablon CSS/JS: scripts/ldew/ldew.css, scripts/ldew/ldew.js.
"""
import os
import re
import sys

from bs4 import BeautifulSoup

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
HERE = os.path.dirname(__file__)
FILES = {
    "pl": "public/ldew/index.html",
    "uk": "public/ldew/ua/index.html",
    "ru": "public/ldew/ru/index.html",
    "en": "public/ldew/en/index.html",
}
ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"]

# Krótkie podpisy po prawej stronie linii sekcji (jak „Jedno pytanie, pięć kroków” na kursnaldek.pl).
CAPTIONS = {
    "pl": ["Program, ludzie, formalności", "Cztery etapy", "Cztery narzędzia", "Program polskich studiów", "Trzy kroki", "info@zenitlabs.pl", "Zanim zapytasz"],
    "uk": ["Програма, люди, формальності", "Чотири етапи", "Чотири інструменти", "Програма польських студій", "Три кроки", "info@zenitlabs.pl", "Перш ніж запитати"],
    "ru": ["Программа, люди, формальности", "Четыре этапа", "Четыре инструмента", "Программа польского обучения", "Три шага", "info@zenitlabs.pl", "Прежде чем спросить"],
    "en": ["Curriculum, people, paperwork", "Four stages", "Four tools", "The Polish curriculum", "Three steps", "info@zenitlabs.pl", "Before you ask"],
}
SWIPE = {"pl": "Przesuń", "uk": "Гортайте", "ru": "Листайте", "en": "Swipe"}


def inner(el):
    return "".join(str(c) for c in el.contents).strip() if el else ""


def text_of(el):
    return inner(el)


def rule_top(n, label, caption):
    return (
        f'<div class="rule-top rise"><span class="label">{ROMAN[n]}&nbsp;· {label}</span>'
        f'<span class="label cap">{caption}</span></div>'
    )


def extract(soup):
    d = {}
    d["head_before_style"] = None
    hero = soup.select_one("section.hero")
    d["hero_label"] = text_of(hero.select_one(".label"))
    d["hero_h1"] = text_of(hero.select_one("h1"))
    d["hero_sub"] = text_of(hero.select_one(".hero-sub"))
    d["hero_lead"] = text_of(hero.select_one(".lead"))
    cta = hero.select_one(".hero-cta")
    d["cta_primary"] = cta.select_one(".btn-krem")
    d["cta_ghost"] = cta.select_one(".btn-ghost")
    d["cta_link"] = cta.select_one(".btn-link")
    d["hero_note"] = text_of(hero.select_one(".hero-note"))
    d["stats_label"] = soup.select_one("section.stats")["aria-label"]
    d["stats"] = [(text_of(li.b), text_of(li.find("span", recursive=False))) for li in soup.select("section.stats li")]

    why = soup.select_one("#dlaczego")
    d["why"] = dict(
        label=text_of(why.select_one(".label")), h=text_of(why.select_one("h2")), lead=text_of(why.select_one(".lead")),
        items=[(text_of(li.h3), text_of(li.p)) for li in why.select(".why li")],
    )
    route = soup.select_one("#droga")
    d["route"] = dict(
        label=text_of(route.select_one(".label")), h=text_of(route.select_one("h2")), lead=text_of(route.select_one(".lead")),
        items=[(text_of(li.h3), text_of(li.p), text_of(li.select_one(".tag"))) for li in route.select(".route li")],
        note=text_of(route.select_one(".route-note")),
    )
    kurs = soup.select_one("#kurs")
    items = []
    for li in kurs.select(".cards li"):
        mask = re.search(r"url\(([^)]+)\)", li.select_one(".ryc")["style"]).group(1)
        items.append((text_of(li.select_one(".no")), text_of(li.h3), text_of(li.p), mask))
    d["kurs"] = dict(label=text_of(kurs.select_one(".label")), h=text_of(kurs.select_one("h2")), items=items)
    prz = soup.select_one("#przedmioty")
    subs = []
    for li in prz.select(".subjects li"):
        span = li.find("span")
        local = text_of(span) if span else ""
        if span:
            span.extract()
        subs.append((inner(li), local))
    d["prz"] = dict(label=text_of(prz.select_one(".label")), h=text_of(prz.select_one("h2")), lead=text_of(prz.select_one(".lead")), items=subs)
    start = soup.select_one("ol.steps").find_parent("section")
    d["start"] = dict(label=text_of(start.select_one(".label")), h=text_of(start.select_one("h2")),
                      items=[(text_of(li.h3), text_of(li.p)) for li in start.select("ol.steps li")])
    kont = soup.select_one("#kontakt")
    d["kont"] = dict(label=text_of(kont.select_one(".label")), h=text_of(kont.select_one("h2")), lead=text_of(kont.select_one(".lead")),
                     aside=text_of(kont.select_one(".contact-aside")), form=str(kont.select_one("form")))
    faq = soup.select_one("#pytania")
    d["faq"] = dict(label=text_of(faq.select_one(".label")), h=text_of(faq.select_one("h2")), body=inner(faq.select_one(".faq")))
    end = soup.select_one("section.end")
    d["end"] = dict(h=text_of(end.select_one("h2")), lead=text_of(end.select_one(".lead")), cta=inner(end.select_one(".hero-cta")),
                    foot=inner(end.select_one("footer")))
    d["nav"] = str(soup.select_one("header.nav"))
    d["skip"] = str(soup.select_one("a.skip"))
    return d


ARCH = '<svg class="arch" viewBox="0 -40 400 330" aria-hidden="true" data-arch></svg>'


def render(lang, d, css, js, script_old):
    cap = CAPTIONS[lang]
    p = d["cta_primary"]
    g = d["cta_ghost"]
    lk = d["cta_link"]
    stats = "".join(f"<li><b>{b}</b><span>{s}</span></li>" for b, s in d["stats"])
    why = "".join(
        f'<li class="rise"><span class="n">{i + 1:02d}</span><h3 class="h-3">{h}</h3><p>{t}</p></li>' for i, (h, t) in enumerate(d["why"]["items"])
    )
    route = "".join(
        f'<li class="rise"><span class="dot" aria-hidden="true"></span><h3 class="h-3">{h}</h3><p>{t}</p><span class="tag">{tag}</span></li>'
        for h, t, tag in d["route"]["items"]
    )
    cards = "".join(
        f'<li class="slide"><div class="plate"><div class="ryc" aria-hidden="true" style="-webkit-mask-image:url({m});mask-image:url({m})"></div></div>'
        f'<div class="slide-txt"><span class="n">{no}</span><h3 class="h-3">{h}</h3><p>{t}</p></div></li>'
        for no, h, t, m in d["kurs"]["items"]
    )
    dots = "".join(f'<i{" class=on" if i == 0 else ""}></i>' for i in range(len(d["kurs"]["items"])))
    subs = "".join(
        f'<li><span class="r">{ROMAN[i]}</span><span class="nm">{nm}</span>{f"<span class=pl>{pl}</span>" if pl else ""}</li>'
        for i, (nm, pl) in enumerate(d["prz"]["items"])
    )
    steps = "".join(f'<li class="rise"><span class="n">{i + 1:02d}</span><h3 class="h-3">{h}</h3><p>{t}</p></li>' for i, (h, t) in enumerate(d["start"]["items"]))
    k = d["kont"]
    body = f"""<body>
{d["skip"]}
{d["nav"]}
<main id="tresc">
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <div class="hero-mark">{ARCH}</div>
      <p class="label">{d["hero_label"]}</p>
      <h1 class="h-display">{d["hero_h1"]}</h1>
      <p class="hero-sub">{d["hero_sub"]}</p>
      <p class="lead">{d["hero_lead"]}</p>
      <div class="hero-cta" id="heroCta">{p}{g}</div>
      <p class="hero-note">{d["hero_note"]} {lk}</p>
    </div>
    <div class="hero-art">{ARCH}</div>
  </div>
</section>
<section class="stats" aria-label="{d["stats_label"]}"><div class="wrap"><ul>{stats}</ul></div></section>

<section class="sec" id="dlaczego">
  <div class="wrap">
    {rule_top(0, d["why"]["label"], cap[0])}
    <div class="split">
      <div class="sec-head rise"><h2 class="h-sec">{d["why"]["h"]}</h2><p class="lead">{d["why"]["lead"]}</p></div>
      <ol class="list">{why}</ol>
    </div>
  </div>
</section>

<section class="sec dark" id="droga">
  <div class="wrap">
    {rule_top(1, d["route"]["label"], cap[1])}
    <div class="sec-head rise"><h2 class="h-sec">{d["route"]["h"]}</h2><p class="lead">{d["route"]["lead"]}</p></div>
    <ol class="route" data-route><span class="route-line" aria-hidden="true"><i></i></span>{route}</ol>
    <p class="route-note rise">{d["route"]["note"]}</p>
  </div>
</section>

<section class="sec" id="kurs">
  <div class="wrap">
    {rule_top(2, d["kurs"]["label"], cap[2])}
    <div class="sec-head rise"><h2 class="h-sec">{d["kurs"]["h"]}</h2></div>
  </div>
  <div class="slider-wrap">
    <ul class="slider" data-slider>{cards}</ul>
    <div class="wrap slider-foot"><span class="dots" aria-hidden="true">{dots}</span><span class="label swipe">{SWIPE[lang]}</span></div>
  </div>
</section>

<section class="sec alt" id="przedmioty">
  <div class="wrap">
    {rule_top(3, d["prz"]["label"], cap[3])}
    <div class="sec-head rise"><h2 class="h-sec">{d["prz"]["h"]}</h2><p class="lead">{d["prz"]["lead"]}</p></div>
    <ol class="subjects rise">{subs}</ol>
  </div>
</section>

<section class="sec" id="start">
  <div class="wrap">
    {rule_top(4, d["start"]["label"], cap[4])}
    <div class="sec-head rise"><h2 class="h-sec">{d["start"]["h"]}</h2></div>
    <ol class="list cols3">{steps}</ol>
  </div>
</section>

<section class="sec alt" id="kontakt">
  <div class="wrap">
    {rule_top(5, k["label"], cap[5])}
    <div class="contact">
      <div class="sec-head rise"><h2 class="h-sec">{k["h"]}</h2><p class="lead">{k["lead"]}</p><p class="contact-aside">{k["aside"]}</p></div>
      {k["form"]}
    </div>
  </div>
</section>

<section class="sec" id="pytania">
  <div class="wrap">
    {rule_top(6, d["faq"]["label"], cap[6])}
    <div class="sec-head rise"><h2 class="h-sec">{d["faq"]["h"]}</h2></div>
    <div class="faq">{d["faq"]["body"]}</div>
  </div>
</section>

<section class="end" id="koniec">
  <div class="wrap">
    <div class="end-mark rise">{ARCH.replace("data-arch", "data-arch data-full")}</div>
    <h2 class="h-sec rise">{d["end"]["h"]}</h2>
    <p class="lead rise">{d["end"]["lead"]}</p>
    <div class="hero-cta rise">{d["end"]["cta"]}</div>
    <footer class="foot">{d["end"]["foot"]}</footer>
  </div>
</section>
</main>
<div class="sticky-cta" id="stickyCta" aria-hidden="true">{str(p).replace('class="btn btn-krem"', 'class="btn btn-krem" tabindex="-1"')}</div>
<script>
(()=>{{
{script_old}
{js}
}})();
</script>
</body>
</html>
"""
    return body


def main():
    css = open(os.path.join(HERE, "ldew.css"), encoding="utf-8").read().strip()
    js = open(os.path.join(HERE, "ldew.js"), encoding="utf-8").read().strip()
    for lang, rel in FILES.items():
        path = os.path.join(ROOT, rel)
        src = open(path, encoding="utf-8").read()
        if "data-arch" in src:
            sys.exit(f"{rel}: już w układzie v2 — budujemy z wersji v1 (git show <rev>:{rel})")
        soup = BeautifulSoup(src, "html.parser")
        d = extract(soup)
        head = src[: src.index("<style>")] + "<style>\n" + css + "\n</style>\n</head>\n"
        old = soup.select("script")[-1].string
        old = old.strip()
        assert old.startswith("(()=>{") and old.endswith("})();")
        old_inner = old[len("(()=>{") : -len("})();")].strip("\n")
        open(path, "w", encoding="utf-8").write(head + render(lang, d, css, js, old_inner))
        print("ok", rel)


if __name__ == "__main__":
    main()
