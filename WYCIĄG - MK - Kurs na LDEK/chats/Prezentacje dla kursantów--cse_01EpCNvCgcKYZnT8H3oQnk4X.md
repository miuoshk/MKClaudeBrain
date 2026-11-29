# Prezentacje dla kursantów

## Human

z tematów które opracowujemy robię też prezentacje dla moich kursantów. mamy txt, mamy jakieś rozne rzeczy. jak prezentacje najlepiej robic? wrzucac do chata GPT? zalezy mi na duzej randomizacji wyglądu, w sensie zeby slandy nie byly na jedno kopyto, ale byly ciekawe + zawierały obrazki, ryciny, zdjecia, schematy etc.

## Assistant

Dobre pytanie, bo to jest dokładnie ten moment, w którym większość ludzi psuje sobie kurs: treść mają świetną, a slajdy wyglądają jak wydruk z Worda z 2011 roku. 🙂

## TL;DR

**Nie wrzucaj txt do GPT z prośbą "zrób prezentację".** Dostaniesz 30 slajdów typu "tytuł + 5 bulletów", zero rycin, i wszystkie na jedno kopyto. Model językowy jest genialny w *treści* i beznadziejny w *layoucie*, bo layout to nie tekst — to geometria.

Lepszy model myślenia: **rozdziel treść od formy**. Ty (albo ja) robisz *storyboard* — dla każdego slajdu decydujesz **jaki to typ slajdu** i **co na nim jest** — a dopiero potem renderujesz to szablonem, który ma 15 różnych archetypów layoutu i rotuje nimi. Wtedy randomizacja jest **kontrolowana**, a nie losowa.

## Dlaczego "losowość" to pułapka

Prawdziwie losowy wygląd = chaos, a chaos zabija uwagę (szczególnie na kursie, gdzie ludzie oglądają 6 h materiału pod rząd). To, czego chcesz, to zasada z designu redakcyjnego: **jeden system, wiele rytmów**.

- **Stałe:** typografia (2 kroje max), siatka, pozycja numeru slajdu, logo kursu.
- **Zmienne:** layout, proporcje, kolor akcentu, obecność/rozmiar grafiki.
- **Bonus:** każdy moduł dostaje własny kolor akcentu (endo = bursztyn, perio = karmin, protetyka = błękit). Między modułami czuć różnicę, wewnątrz modułu — spójność.

Efekt: kursant nigdy nie widzi dwóch identycznych slajdów pod rząd, ale zawsze wie, że to Twój kurs.

## Biblioteka archetypów slajdów (to jest sedno)

Zamiast "slajd z bulletami" definiujesz ~15 typów i mapujesz treść na typ:

| # | Archetyp | Kiedy |
|---|---|---|
| 1 | Okładka rozdziału (full-bleed, wielka typografia) | start sekcji |
| 2 | **Big number** — jedna liczba na pół ekranu | "90% niepowodzeń endo = nieszczelne wypełnienie" |
| 3 | Definicja w ramce + ikona | nowe pojęcie |
| 4 | **Flow** — 3–5 kroków ze strzałkami | ciąg przyczynowo-skutkowy (Twój ulubiony format) |
| 5 | Split 50/50 — rycina + tekst | anatomia, instrumentarium |
| 6 | Full-bleed zdjęcie + podpis w overlayu | zdjęcie kliniczne, RTG |
| 7 | Tabela porównawcza | *pulpitis reversibilis* vs *irreversibilis* |
| 8 | Schemat z numerowanymi callout-ami | budowa kanału, strefy przyzębia |
| 9 | Karta przypadku (wywiad → badanie → RTG → rozpoznanie) | case study |
| 10 | Mnemotechnika / skojarzenie | pamięciówki (Twoja pięta achillesowa z biochemii 😉) |
| 11 | Pytanie CEM A–E | sprawdzenie |
| 12 | Odpowiedź + wyjaśnienie dystraktorów | zaraz po #11 |
| 13 | **Pułapka LDEK** (czerwony box, ostrzeżenie) | typowe błędy |
| 14 | Algorytm decyzyjny (drzewko) | protokoły postępowania |
| 15 | Take-home: 3 punkty | koniec sekcji |

Reguła renderera: *ten sam archetyp nie może wystąpić dwa razy w oknie 3 slajdów*. To daje wrażenie różnorodności bez losowego bałaganu.

## Grafiki — tu jest prawdziwe wąskie gardło

Ryciny są trudniejsze niż layout, i tu masz **problem prawny**, o którym warto pomyśleć zanim, a nie po:

- ❌ **Skany z podręczników** (Bergenholtz, Lindhe, Newman) — copyright, a Ty prowadzisz kurs komercyjny. Ryzyko realne.
- ⚠️ **Radiopaedia** — świetna, ale licencja CC BY-NC-SA → **NC = non-commercial**, czyli na płatnym kursie odpada.
- ✅ **Smart Servier Medical Art** — kilka tysięcy rycin medycznych na CC BY 3.0, spójny styl, można modyfikować. To jest złoto.
- ✅ **Wikimedia Commons** — sprawdzaj licencję per plik, ale sporo CC BY / public domain.
- ✅ **Twoje własne** zdjęcia kliniczne i RTG — najlepsze, ale **anonimizacja obowiązkowa**: RTG i DICOM-y noszą dane pacjenta w metadanych i często wypalone w rogu obrazu.
- ❌ **AI-generated obrazki medyczne** (DALL-E, Midjourney) — nie. Halucynują anatomię: sześć korzeni, kanał donikąd, zęby, których nie ma w ludzkim uzębieniu. Kursant to zauważy, a Ty stracisz wiarygodność.
- ✅ **Schematy generowane jako SVG** — to co innego. Rysowane kodem, deterministyczne, w Twoich kolorach, zero problemów licencyjnych, edytowalne. Do algorytmów, osi czasu, diagramów, klasyfikacji, wykresów — idealne. To mogę robić ja.

Praktyczna proporcja na slajd: **jedna ilustracja niosąca treść > pięć ozdobników**.

## Co bym Ci polecił konkretnie

**Pipeline:**

```
txt rozdziału  →  storyboard JSON (typ slajdu + treść + spec ryciny)
               →  renderer python-pptx (15 layoutów, rotacja)
               →  .pptx + .pdf
```

Dlaczego **PPTX**, a nie Gamma/Beautiful.ai/Tome:

- edytowalne przez Ciebie po fakcie (Gamma zamyka Cię w swoim ekosystemie i abonamencie),
- Twój brand, nie "wygląda jak każda prezentacja z Gammy",
- da się **automatycznie wstrzykiwać pytania z Twojej bazy** (masz już fabrykę + eksport do Supabase — grzech nie użyć),
- działa offline, eksport do PDF dla kursantów jednym kliknięciem,
- powtarzalne: 24 rozdziały endo = 24 decki tym samym skryptem, a nie 24 wieczory klikania.

Alternatywa, jeśli kurs jest online i chcesz efektu "wow": **reveal.js** (HTML) — pełna swoboda designu, animowane schematy SVG, scroll-based reveal, działa jako link. Minus: nie zedytujesz tego w PowerPoincie, jak coś trzeba poprawić w 5 minut przed zajęciami.

Mogę Ci to postawić — szablon + renderer + demo na jednym rozdziale, żebyś zobaczył, czy to ten kierunek, zanim przepalimy czas na 24 decki.

## Human

<uploaded_files>
<file><file_path>7. Aparaty_profilaktyczne_i_lecznicze_CZYSTY_TEKST_CALOSC.txt</file_path><file_uuid>4b88d450-10b4-4dbf-91ec-7ce2eac3af65</file_uuid></file>
</uploaded_files>

to weź zrób z aparatów xD

[attachment: 7. Aparaty_profilaktyczne_i_lecznicze_CZYSTY_TEKST_CALOSC.txt]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

**Claude asked:** Rozdział ma 219 KB i 11 podrozdziałów (od płytki przedsionkowej po retencję) — pełny deck to realnie ~150 slajdów. Od czego zaczynamy?
- Demo: 7.1 + 7.2 (Rekomendowane): Aparaty w uzębieniu mlecznym/mieszanym + aparaty czynnościowe (płytki, trainery, równie, aktywator Andresena, bionatory, Fränkel). ~35 slajdów. Zobaczysz wszystkie 15 archetypów w akcji i zdecydujesz, czy kierunek jest dobry, zanim przepalimy czas na resztę.
- Moduł: aparaty zdejmowane: 7.1–7.4 w całości (czynnościowe, sprężynowe, mechaniczne, śruby). ~70 slajdów, jeden spójny blok tematyczny na zajęcia.
- Całość 7.1–7.11: Cały rozdział, podzielony na 4–5 osobnych decków (zdejmowane / stałe grubołukowe / cienkołukowe / biomechanika + retencja). Najwięcej roboty, ale dostajesz komplet.

**Claude asked:** W czym renderujemy slajdy?
- PPTX (Rekomendowane): Edytowalny w PowerPoint/Keynote, eksport do PDF, działa offline na każdym rzutniku. Najbezpieczniejszy wybór na zajęcia — 5 minut przed startem poprawisz literówkę bez znajomości kodu.
- HTML (reveal.js): Maksymalna swoboda designu: animowane schematy SVG, płynne przejścia, efekt wow. Wysyłasz kursantom link. Minus: edycja wymaga grzebania w kodzie.
- Oba naraz: Ten sam storyboard renderowany do PPTX i do HTML. Więcej pracy przy szablonie, ale masz wersję na zajęcia i wersję do wysłania online.

**Claude asked:** Co robimy z rycinami? (rozdział ortodontyczny bez obrazków to zbrodnia — aparat Fränkla trzeba ZOBACZYĆ)
- SVG + ramki na zdjęcia (Rekomendowane): Rysuję kodem wszystko, co się da: schematy sił, biomechanika ruchu zębów, budowa zamka, algorytmy, osie czasu, klasyfikacje. Do zdjęć klinicznych zostawiam opisane ramki („tu wklej: aktywator Andresena w zwarciu konstrukcyjnym") — wstawisz własne albo z podręcznika na własny użytek.
- SVG + lista linków CC: To samo, plus osobny plik z konkretnymi propozycjami rycin z Wikimedia Commons / Servier (z licencją i linkiem), które możesz legalnie użyć na płatnym kursie. Dłużej, ale dostajesz gotowe źródła.
- Tylko SVG, zero ramek: Deck w pełni samowystarczalny, bez pustych miejsc. Mniej realizmu klinicznego, ale nic nie wymaga dorabiania.

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

Materiał przeczytany w całości. Teraz budowa — zaczynam od schematów.

**Claude created `svgkit.py`**

```python
# -*- coding: utf-8 -*-
"""Wspólny język wizualny dla schematów SVG w decku 'Aparaty ortodontyczne'."""

INK      = "#0F1B2D"
INK_SOFT = "#3A4A61"
PAPER    = "#FAF8F4"
SURFACE  = "#ECE6DC"
LINE     = "#C9C1B4"
TEAL     = "#0F8B8D"
TEAL_D   = "#0A6265"
TEAL_L   = "#D3EAEA"
ORANGE   = "#E36414"
ORANGE_L = "#FBE3D2"
VIOLET   = "#6D5BD0"
VIOLET_L = "#E4E0F8"
GOLD     = "#C99A2E"
GOLD_L   = "#F7EBCF"
RED      = "#C42E2E"
RED_L    = "#F8DCDC"
GREEN    = "#2E7D5B"
GREEN_L  = "#D8EDE3"
MUTED    = "#7C8AA0"
BONE     = "#E7DCC7"
BONE_D   = "#CBBB9C"
ENAMEL   = "#FDFCF8"
DENTIN   = "#F0E6D2"

SANS = "Calibri, Carlito, 'Trebuchet MS', sans-serif"
SERIF = "Cambria, Caladea, Georgia, serif"


def head(w, h, bg=None):
    b = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" font-family="{SANS}">'
            f'<defs>{_defs()}</defs>{b}')


def _defs():
    out = []
    for name, col in [("ink", INK), ("teal", TEAL), ("orange", ORANGE),
                      ("violet", VIOLET), ("red", RED), ("green", GREEN),
                      ("muted", MUTED), ("gold", GOLD)]:
        out.append(
            f'<marker id="ar-{name}" viewBox="0 0 10 10" refX="9" refY="5" '
            f'markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
            f'<path d="M0,0 L10,5 L0,10 z" fill="{col}"/></marker>')
        out.append(
            f'<marker id="dot-{name}" viewBox="0 0 10 10" refX="5" refY="5" '
            f'markerWidth="4" markerHeight="4"><circle cx="5" cy="5" r="5" fill="{col}"/></marker>')
    return "".join(out)


def tail():
    return "</svg>"


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def txt(x, y, s, size=17, fill=INK, weight="400", anchor="start",
        family=None, style="normal", ls="0", opacity=1):
    fam = family or SANS
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" '
            f'font-weight="{weight}" text-anchor="{anchor}" font-family="{fam}" '
            f'font-style="{style}" letter-spacing="{ls}" opacity="{opacity}">{esc(s)}</text>')


def wrap(x, y, s, size=16, fill=INK_SOFT, width=40, lh=1.35, weight="400",
         anchor="start", family=None):
    """Prymitywne zawijanie po liczbie znaków."""
    words, lines, cur = s.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if len(t) > width and cur:
            lines.append(cur); cur = w
        else:
            cur = t
    if cur:
        lines.append(cur)
    out = []
    for i, ln in enumerate(lines):
        out.append(txt(x, y + i * size * lh, ln, size, fill, weight, anchor, family))
    return "".join(out), len(lines) * size * lh


def rect(x, y, w, h, fill="none", stroke="none", rx=0, sw=1.5, dash=None, op=1):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" '
            f'stroke="{stroke}" stroke-width="{sw}" opacity="{op}"{d}/>')


def circ(cx, cy, r, fill="none", stroke="none", sw=1.5, dash=None, op=1):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{stroke}" '
            f'stroke-width="{sw}" opacity="{op}"{d}/>')


def line(x1, y1, x2, y2, stroke=LINE, sw=1.5, dash=None, cap="round", op=1):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" '
            f'stroke-width="{sw}" stroke-linecap="{cap}" opacity="{op}"{d}/>')


def path(d, fill="none", stroke="none", sw=1.5, dash=None, cap="round", join="round", op=1):
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" '
            f'stroke-linecap="{cap}" stroke-linejoin="{join}" opacity="{op}"{da}/>')


def arrow(x1, y1, x2, y2, col=INK, sw=2.6, dash=None, marker="ar"):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    key = {INK: "ink", TEAL: "teal", ORANGE: "orange", VIOLET: "violet",
           RED: "red", GREEN: "green", MUTED: "muted", GOLD: "gold"}.get(col, "ink")
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" '
            f'stroke-width="{sw}" stroke-linecap="round" '
            f'marker-end="url(#{marker}-{key})"{d}/>')


def curve(d, col=INK, sw=2.6, dash=None, arrowhead=True):
    key = {INK: "ink", TEAL: "teal", ORANGE: "orange", VIOLET: "violet",
           RED: "red", GREEN: "green", MUTED: "muted", GOLD: "gold"}.get(col, "ink")
    m = f' marker-end="url(#ar-{key})"' if arrowhead else ""
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{sw}" '
            f'stroke-linecap="round"{m}{da}/>')


def chip(x, y, label, col=TEAL, bg=None, size=14, pad=11, h=26, weight="700"):
    bg = bg or (TEAL_L if col == TEAL else SURFACE)
    w = len(label) * size * 0.56 + pad * 2
    return (rect(x, y, w, h, fill=bg, rx=h / 2) +
            txt(x + w / 2, y + h * 0.69, label, size, col, weight, "middle")), w


def badge(cx, cy, n, col=TEAL, r=15, fg="#FFFFFF"):
    return (circ(cx, cy, r, fill=col) +
            txt(cx, cy + r * 0.36, str(n), r * 1.05, fg, "700", "middle"))


def card(x, y, w, h, title=None, col=TEAL, bg=PAPER, rx=14, bar=5):
    s = rect(x, y, w, h, fill=bg, stroke=LINE, rx=rx, sw=1.2)
    s += path(f"M{x+rx} {y+h} L{x+w-rx} {y+h}", stroke="none")
    s += rect(x, y, bar, h, fill=col, rx=bar / 2)
    if title:
        s += txt(x + 20, y + 30, title, 18, INK, "700")
    return s


# ---------- kształty anatomiczne ----------

def incisor(cx, top, scale=1.0, col=ENAMEL, root_col=DENTIN, stroke=INK_SOFT,
            angle=0, sw=2.0):
    """Ząb sieczny w przekroju: korona + korzeń. top = szczyt korony."""
    s = 1.0 * scale
    crown = (f"M{-16*s},{0} L{16*s},{0} L{14*s},{52*s} "
             f"Q{0},{62*s} {-14*s},{52*s} Z")
    root = (f"M{-14*s},{52*s} Q{-13*s},{110*s} {0},{132*s} "
            f"Q{13*s},{110*s} {14*s},{52*s} Z")
    g = (f'<g transform="translate({cx},{top}) rotate({angle})">'
         f'{path(root, fill=root_col, stroke=stroke, sw=sw)}'
         f'{path(crown, fill=col, stroke=stroke, sw=sw)}'
         f'{line(-14*s, 52*s, 14*s, 52*s, stroke, sw*0.7)}'
         f'</g>')
    return g


def molar(cx, top, scale=1.0, col=ENAMEL, root_col=DENTIN, stroke=INK_SOFT, sw=2.0):
    s = scale
    crown = (f"M{-26*s},{6*s} Q{-20*s},{-6*s} {-12*s},{4*s} Q{0},{-8*s} {12*s},{4*s} "
             f"Q{20*s},{-6*s} {26*s},{6*s} L{24*s},{46*s} L{-24*s},{46*s} Z")
    r1 = f"M{-22*s},{46*s} Q{-24*s},{96*s} {-12*s},{112*s} Q{-6*s},{92*s} {-6*s},{46*s} Z"
    r2 = f"M{22*s},{46*s} Q{24*s},{96*s} {12*s},{112*s} Q{6*s},{92*s} {6*s},{46*s} Z"
    return (f'<g transform="translate({cx},{top})">'
            f'{path(r1, fill=root_col, stroke=stroke, sw=sw)}'
            f'{path(r2, fill=root_col, stroke=stroke, sw=sw)}'
            f'{path(crown, fill=col, stroke=stroke, sw=sw)}'
            f'</g>')


def bone_block(x, y, w, h, col=BONE, stroke=BONE_D, rx=8):
    return rect(x, y, w, h, fill=col, stroke=stroke, rx=rx, sw=1.6)


def caption(x, y, s, size=13, col=MUTED):
    return txt(x, y, s, size, col, "600", "start", SANS, ls="0.06em")


def dim_h(x1, x2, y, label, col=VIOLET, size=13, off=0):
    """Wymiar poziomy ze strzałkami w obie strony."""
    return (line(x1, y - 6, x1, y + 6, col, 1.4) +
            line(x2, y - 6, x2, y + 6, col, 1.4) +
            arrow(x1, y, x2, y, col, 1.6) + arrow(x2, y, x1, y, col, 1.6) +
            txt((x1 + x2) / 2, y - 9 + off, label, size, col, "700", "middle"))


def dim_v(y1, y2, x, label, col=VIOLET, size=13):
    return (line(x - 6, y1, x + 6, y1, col, 1.4) +
            line(x - 6, y2, x + 6, y2, col, 1.4) +
            arrow(x, y1, x, y2, col, 1.6) + arrow(x, y2, x, y1, col, 1.6) +
            f'<g transform="translate({x-10},{(y1+y2)/2}) rotate(-90)">' +
            txt(0, 0, label, size, col, "700", "middle") + '</g>')

```

**Claude created `diagrams_a.py`**

```python
# -*- coding: utf-8 -*-
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from svgkit import *

OUT = os.path.join(os.path.dirname(__file__), "..", "svg")


def save(name, body):
    p = os.path.join(OUT, name)
    with open(p, "w", encoding="utf-8") as f:
        f.write(body)
    print("  ✓", name)


# ─────────────────────────────────────────────────────────── 1. MAPA ROZDZIAŁU
def mapa_aparatow():
    W, H = 1480, 780
    s = head(W, H)
    s += txt(40, 46, "OŚ 1 — SPOSÓB WYZWALANIA SIŁY", 14, MUTED, "700", ls="0.12em")

    cols = [
        ("BIERNE", "siła nie powstaje w aparacie —\naparat tylko blokuje / prowadzi", MUTED, SURFACE),
        ("CZYNNE (mechaniczne)", "siła z materiału aparatu:\nśruba, sprężyna, drut, guma", ORANGE, ORANGE_L),
        ("CZYNNOŚCIOWE", "siła z mięśni pacjenta,\nprzeniesiona przez aparat", TEAL, TEAL_L),
        ("MECHANICZNO-CZYNN.", "obie naraz — śruba/wodzidło\n+ praca mięśni", VIOLET, VIOLET_L),
    ]
    x0, cw, gap = 40, 340, 12
    for i, (name, desc, col, bg) in enumerate(cols):
        x = x0 + i * (cw + gap)
        s += rect(x, 60, cw, 78, fill=bg, rx=12)
        s += txt(x + 18, 90, name, 17, col, "700")
        for j, ln in enumerate(desc.split("\n")):
            s += txt(x + 18, 110 + j * 17, ln, 13, INK_SOFT)

    rows = [
        ("ZDEJMOWANE", TEAL_D, [
            "równia pochyła\npłytka podniebienna\nutrzymywacz przestrzeni",
            "płyta aktywna Schwarza\nkrótka płyta dolna\naparat Crozata",
            "aktywator Andresena\nKlammt · Balters · Fränkel\nBimler · Kinetor · Karłowska",
            "podwójne płyty (PPW)\nTwin Block\npłyta Schwarza z wałem",
        ]),
        ("STAŁE", INK, [
            "łuk językowy\npłyta Nance\nretainer 3–3",
            "Quad-Helix · Goshgarian\naparaty cienkołukowe\nHyrax / RPE · Jones-Jig",
            "—\n(brak czystej postaci)\n ",
            "aparat Herbsta\nstała płaszczyzna nagryzowa\nkorona z płaszczyzną kier.",
        ]),
    ]
    y = 168
    s += txt(40, y - 12, "OŚ 2 — MOCOWANIE", 14, MUTED, "700", ls="0.12em")
    for r, (rname, rcol, cells) in enumerate(rows):
        ry = y + r * 178
        s += rect(40, ry, 4 * cw + 3 * gap, 160, fill=PAPER, stroke=LINE, rx=14, sw=1.2)
        s += rect(40, ry, 6, 160, fill=rcol, rx=3)
        s += f'<g transform="translate(30,{ry+80}) rotate(-90)">' + \
             txt(0, 0, rname, 13, rcol, "700", "middle", ls="0.14em") + '</g>'
        for i, cell in enumerate(cells):
            x = x0 + i * (cw + gap)
            if i:
                s += line(x - gap / 2, ry + 16, x - gap / 2, ry + 144, LINE, 1)
            for j, ln in enumerate(cell.split("\n")):
                s += txt(x + 18, ry + 40 + j * 26, ln, 16,
                         INK if j == 0 else INK_SOFT, "700" if j == 0 else "400")

    # pasek zewnątrzustnych
    s += rect(40, 536, 4 * cw + 3 * gap, 92, fill=GOLD_L, rx=14)
    s += rect(40, 536, 6, 92, fill=GOLD, rx=3)
    s += txt(66, 566, "ZEWNĄTRZUSTNE — oparcie poza łukiem zębowym", 17, GOLD, "700")
    s += txt(66, 594, "czepiec z procą bródkową  ·  Headgear (wysoki / prosty / niski)  ·  maska twarzowa Delaire’a (reverse HG)", 16, INK_SOFT)
    s += txt(66, 616, "…oraz zakotwienie szkieletowe: miniimplanty, minipłytki, onplanty", 14, MUTED)

    s += rect(40, 648, 4 * cw + 3 * gap, 92, fill=PAPER, stroke=TEAL, rx=14, sw=1.6)
    s += txt(66, 680, "KLUCZ DO CAŁEGO ROZDZIAŁU", 14, TEAL, "700", ls="0.1em")
    s += txt(66, 708, "Zapytaj o każdy aparat: (1) skąd bierze siłę?  (2) o co się opiera — zęby, śluzówka, kość, głowa?", 17, INK)
    s += txt(66, 730, "(3) co przesuwa — koronę, korzeń czy całą podstawę kostną?  Trzy odpowiedzi = pełna charakterystyka.", 17, INK)
    return s + tail()


# ─────────────────────────────────────────────────────────── 2. RÓWNIA POCHYŁA
def rownia():
    W, H = 1200, 720
    s = head(W, H)
    cx, base = 520, 430

    # kość żuchwy
    s += bone_block(180, base, 700, 150, rx=10)
    s += txt(200, base + 130, "część zębodołowa żuchwy", 13, "#8B7B5C", "600")

    # dolne sieczne
    for dx in (-40, 0, 40):
        s += incisor(cx + dx, base - 60, 0.95, angle=180)
    # akryl równi
    s += path(f"M{cx-92},{base-58} L{cx+92},{base-58} L{cx+92},{base-118} "
              f"L{cx-30},{base-196} L{cx-92},{base-150} Z",
              fill="#DCE9F5", stroke=TEAL_D, sw=2.4, op=0.94)
    s += txt(cx - 78, base - 78, "akryl", 15, TEAL_D, "700")

    # górny siekacz na równi
    s += f'<g transform="rotate(-22,{cx-42},{base-232})">' + \
         incisor(cx - 42, base - 232, 1.0) + '</g>'

    # kąt 45°
    ax, ay = cx - 34, base - 188
    s += line(ax, ay, ax + 120, ay, MUTED, 1.4, dash="5 5")
    s += path(f"M{ax+58},{ay} A58,58 0 0 0 {ax+41},{ay-41}", stroke=ORANGE, sw=2.2)
    s += txt(ax + 66, ay - 22, "≈45°", 20, ORANGE, "700")
    s += txt(ax + 66, ay - 2, "styczna do miejsca nagryzu", 13, MUTED, "600")

    # wektory
    s += arrow(cx - 42, base - 250, cx - 42, base - 196, INK, 3)
    s += txt(cx - 96, base - 262, "F  siła nagryzu", 16, INK, "700")
    s += arrow(cx - 34, base - 188, cx + 74, base - 188, TEAL, 3)
    s += txt(cx + 82, base - 182, "Fx → wychyla ząb górny", 15, TEAL, "700")
    s += arrow(cx - 34, base - 188, cx - 34, base - 120, VIOLET, 3)
    s += txt(cx - 250, base - 132, "Fy → wtłacza / spłyca nagryz", 15, VIOLET, "700")

    # przedłużenie 5 mm
    s += path(f"M{cx+30},{base-124} L{cx+92},{base-118}", stroke=RED, sw=3, dash="6 4")
    s += txt(cx + 104, base - 112, "≈5 mm za miejscem nagryzu", 14, RED, "700")
    s += txt(cx + 104, base - 92, "chroni przed wysunięciem żuchwy przy jedzeniu", 12, MUTED)

    # warunki
    s += rect(40, 60, 470, 250, fill=PAPER, stroke=LINE, rx=14, sw=1.2)
    s += rect(40, 60, 5, 250, fill=RED, rx=3)
    s += txt(66, 96, "TRZY WARUNKI — bez nich nie zakładasz", 16, RED, "700")
    for i, (t, d) in enumerate([
            ("Dodatni test cofania", "brzegi dolnych siekaczy muszą dosięgnąć wychylanego zęba górnego"),
            ("Dość miejsca w łuku górnym", "brak stłoczeń — inaczej nie ma dokąd wychylać"),
            ("Odwrotny nagryz pionowy > 2 mm", "równia zawsze spłyca nagryz — przy płytkim grozi zgryz otwarty")]):
        y = 130 + i * 60
        s += badge(84, y + 6, i + 1, RED, 13)
        s += txt(106, y + 2, t, 16, INK, "700")
        b, _ = wrap(106, y + 24, d, 13, MUTED, 52)
        s += b

    s += txt(40, 690, "Równia pochyła — aparat BIERNY: siła pochodzi wyłącznie z nagryzu pacjenta, akryl tylko zmienia jej kierunek (Catalan, 1808).",
             15, INK_SOFT, "600")
    return s + tail()


# ────────────────────────────────────────────────── 3. ZGRYZ KONSTRUKCYJNY
def zgryz_konstrukcyjny():
    W, H = 1300, 720
    s = head(W, H)

    def scene(x0, title, sub, gap_v, adv, col, bg, note):
        g = rect(x0, 90, 380, 500, fill=bg, rx=16)
        g += txt(x0 + 24, 130, title, 19, col, "700")
        g += txt(x0 + 24, 152, sub, 13, MUTED, "600")
        cx = x0 + 190
        # szczęka (stała)
        g += bone_block(cx - 130, 190, 260, 60, rx=8)
        g += txt(cx - 118, 226, "SZCZĘKA", 12, "#8B7B5C", "700", ls="0.1em")
        g += molar(cx - 60, 250, 0.66)
        g += molar(cx + 40, 250, 0.66)
        # żuchwa (ruchoma)
        my = 250 + 34 + gap_v
        g += f'<g transform="translate({adv},0)">'
        g += molar(cx - 60, my + 34, 0.66)  # placeholder scale; rysujemy odbicie
        g += '</g>'
        # zamiast lustrzanego molara — prosty blok żuchwy
        g += f'<g transform="translate({adv},0)">'
        g += bone_block(cx - 130, my + 74, 260, 60, rx=8)
        g += txt(cx - 118, my + 110, "ŻUCHWA", 12, "#8B7B5C", "700", ls="0.1em")
        g += '</g>'
        g += dim_v(250 + 34, my + 34, cx + 118, f"{gap_v} px", col)
        g += txt(x0 + 24, 560, note, 14, INK, "700")
        return g

    # ręcznie, czytelniej niż generycznie
    s = head(W, H)
    s += txt(40, 46, "ZGRYZ KONSTRUKCYJNY — dwa ruchy żuchwy naraz", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "wykonywany na wałku woskowym o grubości 12 mm, potem przenoszony na modele", 15, MUTED)

    panels = [
        (60, "POZYCJA SPOCZYNKOWA", "punkt wyjścia", TEAL, TEAL_L,
         "szpara spoczynkowa", "1,5–3 mm", 0),
        (460, "ZGRYZ KONSTRUKCYJNY", "to, co pobierasz", ORANGE, ORANGE_L,
         "rozklinowanie na trzonowcach", "4–6 mm", 0),
        (860, "+ WYSUNIĘCIE ŻUCHWY", "ruch doprzedni", VIOLET, VIOLET_L,
         "wysunięcie", "maks. 4–7 mm", 34),
    ]
    for x0, title, sub, col, bg, dl, dv, adv in panels:
        s += rect(x0, 100, 370, 430, fill=bg, rx=16)
        s += txt(x0 + 24, 138, title, 18, col, "700")
        s += txt(x0 + 24, 158, sub, 13, MUTED, "600")
        cx = x0 + 185
        gapv = {TEAL: 16, ORANGE: 52, VIOLET: 52}[col]
        s += bone_block(cx - 120, 200, 240, 46, rx=8)
        s += rect(cx - 92, 246, 34, 30, fill=ENAMEL, stroke=INK_SOFT, rx=4)
        s += rect(cx + 58, 246, 34, 30, fill=ENAMEL, stroke=INK_SOFT, rx=4)
        yb = 276 + gapv
        s += f'<g transform="translate({adv},0)">'
        s += rect(cx - 92, yb, 34, 30, fill=ENAMEL, stroke=INK_SOFT, rx=4)
        s += rect(cx + 58, yb, 34, 30, fill=ENAMEL, stroke=INK_SOFT, rx=4)
        s += bone_block(cx - 120, yb + 30, 240, 46, rx=8)
        s += '</g>'
        if adv:
            s += arrow(cx - 130, yb + 52, cx - 130 + adv, yb + 52, VIOLET, 3)
        s += dim_v(276, yb, cx + 112, dv, col)
        s += txt(x0 + 24, 470, dl, 13, MUTED, "700", ls="0.06em")
        s += txt(x0 + 24, 496, dv, 24, col, "700", family=SERIF)

    s += rect(60, 556, 1170, 118, fill=PAPER, stroke=ORANGE, rx=14, sw=1.8)
    s += txt(86, 590, "ZASADA ANDRESENA — odwrotna proporcja", 15, ORANGE, "700", ls="0.08em")
    s += txt(86, 622, "Im bardziej zmieniasz przednio-tylne położenie żuchwy, tym NIŻSZY musi być zgryz konstrukcyjny.", 19, INK, "700")
    s += txt(86, 650, "Po przekroczeniu granicy tolerancji mięśniowej aparat nie zostanie zaadaptowany — dziecko wypluje go przez sen.", 15, INK_SOFT)
    return s + tail()


# ──────────────────────────────────────────────────── 4. AKTYWATOR — BUDOWA
def aktywator():
    W, H = 1240, 720
    s = head(W, H)
    cx, cy = 470, 380

    s += bone_block(200, 120, 540, 70, rx=10)
    s += txt(220, 160, "podniebienie / wyrostek zębodołowy szczęki", 13, "#8B7B5C", "600")
    s += bone_block(200, 570, 540, 70, rx=10)
    s += txt(220, 612, "część zębodołowa żuchwy", 13, "#8B7B5C", "600")

    # blok akrylowy
    s += path("M250,190 L690,190 L690,300 Q690,330 660,340 L280,340 "
              "Q250,330 250,300 Z", fill="#E3EEF7", stroke=TEAL_D, sw=2.4)
    s += path("M250,420 L690,420 Q690,455 660,470 L280,470 Q250,455 250,420 "
              "L250,570 L690,570 L690,420 Z", fill="#E3EEF7", stroke=TEAL_D, sw=2.4)
    s += rect(250, 335, 440, 90, fill="#E3EEF7", stroke=TEAL_D, rx=6, sw=2.4)
    s += txt(cx, 392, "JEDEN BLOK AKRYLU", 16, TEAL_D, "700", "middle")

    # sprężyna Coffina (odwrócone M)
    s += path("M330,262 L370,224 L410,262 L450,224 L490,262", stroke=ORANGE, sw=3.4)
    # łuk wargowy
    s += path("M232,300 Q206,266 216,240 Q232,214 262,222", stroke=VIOLET, sw=3.4)

    calls = [
        (1, 760, 170, "Płyta górna", "przylega do podniebienia i ścian podniebiennych zębów"),
        (2, 760, 250, "Sprężyna Coffina (drut 1,2 mm)", "leży 2 mm od podniebienia; kształt odwróconego M — dziś częściej dwie sprężyny 0,9 mm albo śruba"),
        (3, 760, 350, "Łuk wargowy (drut 0,8 mm)", "wychodzi między kłem a „czwórką”; przy brzegu siecznym = przechylanie, przy szyjkach = cofanie"),
        (4, 760, 452, "Płaszczyzny prowadzące", "wypiłowane w akrylu — kierują ruch zębów bocznych; odnawiane co ~4 miesiące"),
        (5, 760, 552, "Płyta dolna", "przylega do ścian językowych zębów i części zębodołowej żuchwy"),
    ]
    anchors = {1: (600, 210), 2: (410, 244), 3: (222, 258), 4: (300, 420), 5: (600, 540)}
    for n, tx, ty, t, d in calls:
        ax, ay = anchors[n]
        s += curve(f"M{tx-14},{ty-6} Q{(tx+ax)/2},{ty-6} {ax},{ay}", MUTED, 1.6, dash="4 4")
        s += badge(tx + 6, ty - 12, n, TEAL, 14)
        s += txt(tx + 30, ty - 7, t, 16, INK, "700")
        b, _ = wrap(tx + 30, ty + 14, d, 13, MUTED, 46)
        s += b

    s += rect(40, 640, 680, 62, fill=TEAL_L, rx=12)
    s += txt(64, 668, "SIŁA PRZERYWANA", 13, TEAL_D, "700", ls="0.1em")
    s += txt(64, 690, "mięśnie dążą do pozycji spoczynkowej → skurcz → siła → faza odpoczynku. Stąd 14 h/dobę.", 15, INK_SOFT)
    return s + tail()


# ─────────────────────────────────────────────── 5. FRÄNKEL — PRZEKRÓJ
def frankel():
    W, H = 1180, 700
    s = head(W, H)
    s += txt(40, 46, "REGULATOR FUNKCJI FRÄNKLA — przekrój poprzeczny", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "cała masa aparatu przeniesiona do PRZEDSIONKA — jamę ustną zostawiamy językowi", 15, MUTED)

    cx, cy = 560, 380
    # wyrostek + zęby
    s += bone_block(cx - 150, cy - 40, 300, 190, rx=16)
    s += rect(cx - 120, cy - 90, 66, 56, fill=ENAMEL, stroke=INK_SOFT, rx=6)
    s += rect(cx + 54, cy - 90, 66, 56, fill=ENAMEL, stroke=INK_SOFT, rx=6)
    s += txt(cx, cy + 70, "wyrostek zębodołowy", 13, "#8B7B5C", "700", "middle")

    # tarcze
    for sgn in (-1, 1):
        x = cx + sgn * 186
        s += path(f"M{x},{cy-150} Q{x+sgn*22},{cy-40} {x},{cy+90}",
                  stroke=TEAL_D, sw=14, cap="round")
        s += dim_h(min(x, cx + sgn * 120), max(x, cx + sgn * 120), cy - 118, "2 mm", VIOLET, 13)
    s += txt(cx - 330, cy - 168, "TARCZA PRZEDSIONKOWA", 15, TEAL_D, "700")
    s += txt(cx + 214, cy - 168, "TARCZA PRZEDSIONKOWA", 15, TEAL_D, "700")

    # policzki
    for sgn in (-1, 1):
        x = cx + sgn * 236
        s += path(f"M{x},{cy-180} Q{x+sgn*40},{cy-20} {x},{cy+120}",
                  stroke="#E9B6A8", sw=26, cap="round", op=0.85)
        s += arrow(x + sgn * 34, cy - 30, x + sgn * 6, cy - 30, ORANGE, 2.6)
    s += txt(cx - 386, cy + 156, "policzek odsunięty", 14, ORANGE, "700")
    s += txt(cx + 250, cy + 156, "policzek odsunięty", 14, ORANGE, "700")

    # język
    s += path(f"M{cx-96},{cy-60} Q{cx},{cy-140} {cx+96},{cy-60} Q{cx},{cy-20} {cx-96},{cy-60}",
              fill="#F2B8B8", stroke="#D08C8C", sw=2)
    s += txt(cx, cy - 84, "JĘZYK", 15, "#A85454", "700", "middle")
    s += arrow(cx - 60, cy - 74, cx - 118, cy - 74, GREEN, 2.8)
    s += arrow(cx + 60, cy - 74, cx + 118, cy - 74, GREEN, 2.8)
    s += txt(cx, cy - 178, "modelujące działanie języka — teraz nic go nie ogranicza", 14, GREEN, "700", "middle")

    # cztery typy
    types = [("Fr I", "zwężenia + tyłozgryzy (kl. I / II podgrupa 1)", TEAL),
             ("Fr II", "tyłozgryzy z przechyleniem siekaczy lub nadzgryzem", ORANGE),
             ("Fr III", "przodozgryzy", VIOLET),
             ("Fr IV", "zgryzy otwarte / protruzja dwuszczękowa", GOLD)]
    for i, (n, d, col) in enumerate(types):
        y = 546 + (i // 2) * 66
        x = 60 + (i % 2) * 570
        s += rect(x, y, 550, 56, fill=PAPER, stroke=LINE, rx=10, sw=1.2)
        s += rect(x, y, 5, 56, fill=col, rx=3)
        s += txt(x + 22, y + 34, n, 20, col, "700", family=SERIF)
        s += txt(x + 92, y + 34, d, 15, INK_SOFT)
    return s + tail()


# ────────────────────────────────────────── 6. CENTRUM OPORU / ROTACJI
def centrum_oporu():
    W, H = 1260, 700
    s = head(W, H)
    s += txt(40, 46, "CENTRUM OPORU (CR) — punkt, wokół którego kręci się cała ortodoncja", 22, INK, "700", family=SERIF)

    def panel(x0, title, sub, col, kind, note):
        g = rect(x0, 90, 380, 430, fill=PAPER, stroke=LINE, rx=16, sw=1.2)
        g += rect(x0, 90, 5, 430, fill=col, rx=3)
        g += txt(x0 + 24, 128, title, 18, col, "700")
        g += txt(x0 + 24, 150, sub, 13, MUTED, "600")
        cx = x0 + 190
        if kind == "single":
            g += incisor(cx, 190, 1.35)
            g += line(cx - 60, 260, cx + 60, 260, MUTED, 1.4, dash="5 5")
            g += txt(cx + 66, 264, "szyjka", 12, MUTED, "600")
            cry = 260 + (178 - 70) * 0.33 + 22
            g += circ(cx, cry, 11, fill=col)
            g += circ(cx, cry, 19, stroke=col, sw=2, dash="4 3")
            g += txt(cx + 30, cry + 5, "CR", 17, col, "700")
            g += dim_v(260, cry, cx - 66, "≈1/3 długości korzenia", col, 12)
        elif kind == "multi":
            g += molar(cx, 200, 1.25)
            g += circ(cx, 200 + 46 * 1.25 + 8, 11, fill=col)
            g += circ(cx, 200 + 46 * 1.25 + 8, 19, stroke=col, sw=2, dash="4 3")
            g += txt(cx + 30, 200 + 46 * 1.25 + 13, "CR", 17, col, "700")
            g += txt(cx - 150, 400, "okolica rozwidlenia korzeni", 14, INK_SOFT, "700")
        else:
            g += incisor(cx, 190, 1.35)
            g += rect(cx - 74, 300, 148, 130, fill=BONE, stroke=BONE_D, rx=8, sw=1.6, op=0.9)
            g += txt(cx, 296, "zanik kości", 13, RED, "700", "middle")
            cry = 372
            g += circ(cx, cry, 11, fill=RED)
            g += txt(cx + 30, cry + 5, "CR", 17, RED, "700")
            g += arrow(cx - 44, 320, cx - 44, cry - 14, RED, 2.6)
            g += txt(cx - 150, 452, "CR wędruje dowierzchołkowo →", 14, RED, "700")
            g += txt(cx - 150, 472, "dłuższe ramię = większy moment", 14, RED, "700")
        g += txt(x0 + 24, 500, note, 14, INK, "700")
        return g

    s += panel(40, "ZĄB JEDNOKORZENIOWY", "siekacze, kły", TEAL, "single", "")
    s += panel(440, "ZĄB WIELOKORZENIOWY", "trzonowce", VIOLET, "multi", "")
    s += panel(840, "ZĄB PERIODONTALNY", "uwaga kliniczna!", RED, "loss", "")

    s += rect(40, 546, 1180, 128, fill=VIOLET_L, rx=14)
    s += txt(66, 582, "CENTRUM ROTACJI ≠ CENTRUM OPORU", 16, VIOLET, "700", ls="0.06em")
    s += txt(66, 614, "CR (oporu) jest cechą ZĘBA — zależy od anatomii i poziomu kości. Centrum rotacji jest wynikiem TWOJEJ mechaniki —", 16, INK)
    s += txt(66, 638, "zależy od tego, gdzie przyłożysz siłę. Siła przez CR → oś obrotu ucieka w nieskończoność → translacja.", 16, INK)
    s += txt(66, 662, "Siła obok CR → powstaje moment M = F · r · sin α → ząb się przechyla.", 16, INK, "700")
    return s + tail()


# ───────────────────────────────────────────────────── 7. STOSUNKI M/F
def mf_ratio():
    W, H = 1400, 700
    s = head(W, H)
    s += txt(40, 46, "CZTERY KOMBINACJE M/F — od przechylenia do czystego ruchu korzenia", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "M/F = stosunek momentu siły do siły. Jedna liczba, która decyduje, jak ruszy się ząb.", 15, MUTED)

    items = [
        ("M/F = 0 : 1", "Nachylenie NIEKONTROLOWANE", MUTED,
         "np. łuk wargowy płyty Schwarza", "korona idzie zgodnie z siłą, korzeń w przeciwną stronę",
         "CRot ≈ 2 mm dowierzchołkowo od CR", 0.20),
        ("M/F = 4–7 : 1", "Nachylenie KONTROLOWANE", TEAL,
         "korona się rusza, wierzchołek stoi", "centrum rotacji przy wierzchołku korzenia",
         "CRot = wierzchołek", 0.95),
        ("M/F = 10 : 1", "TRANSLACJA", VIOLET,
         "przesunięcie równoległe", "centrum rotacji ucieka w nieskończoność",
         "CRot = ∞", 0.5),
        ("M/F ≥ 12 : 1", "TORK — ruch korzenia", ORANGE,
         "korzeń idzie, korona stoi", "punkt przyłożenia apikalnie od CR, centrum obrotu dokoronowo",
         "CRot = korona", 0.05),
    ]
    for i, (ratio, name, col, sub, desc, crot, rotpos) in enumerate(items):
        x = 40 + i * 340
        s += rect(x, 100, 320, 460, fill=PAPER, stroke=LINE, rx=16, sw=1.2)
        s += rect(x, 100, 320, 6, fill=col, rx=3)
        s += txt(x + 22, 142, ratio, 26, col, "700", family=SERIF)
        s += txt(x + 22, 168, name, 14, INK, "700", ls="0.04em")
        s += txt(x + 22, 188, sub, 12, MUTED, "600")

        cx = x + 160
        # ząb przed (szary) i po (kolor)
        s += f'<g opacity="0.28">{incisor(cx - 34, 210, 0.9)}</g>'
        ang = {0: 16, 1: 12, 2: 0, 3: -14}[i]
        dx = {0: 22, 1: 20, 2: 34, 3: 4}[i]
        s += f'<g transform="rotate({ang},{cx+dx},{210+ (0 if i!=1 else 118)})">' + \
             incisor(cx + dx, 210, 0.9, col=TEAL_L if col == TEAL else PAPER) + '</g>'
        # centrum rotacji
        cry = 210 + 118 * rotpos + 20
        if i != 2:
            s += circ(cx + dx, cry, 8, fill=col)
            s += txt(cx + dx + 16, cry + 5, "CRot", 12, col, "700")
        else:
            s += txt(cx + 22, 344, "CRot → ∞", 14, col, "700", "middle")
        s += arrow(cx - 90, 232, cx - 34, 232, INK, 2.6)
        s += txt(cx - 130, 226, "F", 16, INK, "700")

        b, _ = wrap(x + 22, 400, desc, 14, INK_SOFT, 34)
        s += b
        s += rect(x + 22, 480, 276, 52, fill=SURFACE, rx=8)
        s += txt(x + 36, 502, "centrum rotacji", 11, MUTED, "700", ls="0.08em")
        s += txt(x + 36, 522, crot, 14, INK, "700")

    s += rect(40, 586, 1320, 84, fill=ORANGE_L, rx=14)
    s += txt(66, 620, "DLACZEGO TO BOLI NA EGZAMINIE", 14, ORANGE, "700", ls="0.1em")
    s += txt(66, 650, "Nachylenie to ruch, który najłatwiej WYWOŁAĆ i najtrudniej ZATRZYMAĆ — dlatego jest najczęstszym efektem ubocznym. Tork wymaga kontaktu DWUPUNKTOWEGO (drut czworokątny w slocie).", 16, INK)
    return s + tail()


# ───────────────────────────────────────── 8. STREFY NACISKU I CIĄGNIENIA
def strefy():
    W, H = 1240, 700
    s = head(W, H)
    s += txt(40, 46, "STREFA NACISKU vs STREFA CIĄGNIENIA", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "Ząb nie „przepycha się” przez kość — kość jest przed nim rozbierana, a za nim dobudowywana.", 15, MUTED)

    cx, top = 520, 150
    s += bone_block(cx - 210, top + 60, 420, 330, rx=14)
    # szpara ozębnej
    s += path(f"M{cx-46},{top+60} Q{cx-52},{top+300} {cx},{top+340} "
              f"Q{cx+66},{top+300} {cx+58},{top+60} Z", fill=RED_L, stroke=RED, sw=0)
    s += incisor(cx, top, 1.5)
    s += arrow(cx - 120, top + 40, cx - 34, top + 40, INK, 3.4)
    s += txt(cx - 190, top + 34, "F", 22, INK, "700")

    # opisy stref
    s += rect(cx + 130, top + 80, 300, 150, fill=GREEN_L, rx=12)
    s += txt(cx + 152, top + 112, "STREFA CIĄGNIENIA", 16, GREEN, "700")
    s += txt(cx + 152, top + 138, "szpara ozębnej POSZERZONA", 14, INK)
    s += txt(cx + 152, top + 160, "włókna równolegle do siły", 14, INK_SOFT)
    s += txt(cx + 152, top + 182, "naczynia rozszerzone, fibroblasty wrzecionowate", 12, MUTED)
    s += txt(cx + 152, top + 212, "→ APOZYCJA KOŚCI", 17, GREEN, "700")
    s += curve(f"M{cx+126},{top+150} Q{cx+96},{top+150} {cx+62},{top+170}", GREEN, 2)

    s += rect(cx - 440, top + 250, 300, 150, fill=RED_L, rx=12)
    s += txt(cx - 418, top + 282, "STREFA NACISKU", 16, RED, "700")
    s += txt(cx - 418, top + 308, "szpara ozębnej ZWĘŻONA", 14, INK)
    s += txt(cx - 418, top + 330, "włókna równolegle do osi korzenia", 14, INK_SOFT)
    s += txt(cx - 418, top + 352, "przepływ krwi i chłonki spowolniony", 12, MUTED)
    s += txt(cx - 418, top + 382, "→ RESORPCJA KOŚCI", 17, RED, "700")
    s += curve(f"M{cx-136},{top+320} Q{cx-96},{top+320} {cx-52},{top+280}", RED, 2)

    # wg ruchu
    rows = [("Translacja", "jednostronna strefa nacisku i ciągnienia — na całej długości korzenia", VIOLET),
            ("Torkowanie", "strefa ucisku i ciągnienia w części PRZYWIERZCHOŁKOWEJ", ORANGE),
            ("Ekstruzja", "włókna Sharpeya silnie naciągnięte → ostrożnie z siłą! (30–75 g)", RED),
            ("Intruzja", "dobrze znoszona — aparat buforowy ozębnej, nacisk rozłożony (15–25 g)", GREEN),
            ("Rotacja", "korzeń o przekroju koła (siekacze, kły) = tylko naciąganie włókien → CZĘSTE NAWROTY", GOLD)]
    for i, (n, d, col) in enumerate(rows):
        y = 540 + (i % 3) * 52 if i < 3 else 540 + (i - 3) * 52
        x = 40 if i < 3 else 640
        s += rect(x, y, 580, 44, fill=PAPER, stroke=LINE, rx=9, sw=1.1)
        s += rect(x, y, 4, 44, fill=col, rx=2)
        s += txt(x + 18, y + 28, n, 15, col, "700")
        s += txt(x + 132, y + 28, d, 13, INK_SOFT)
    return s + tail()


# ────────────────────────────────── 9. RESORPCJA BEZPOŚREDNIA vs POŚREDNIA
def resorpcja():
    W, H = 1320, 660
    s = head(W, H)
    s += txt(40, 46, "RESORPCJA BEZPOŚREDNIA vs POŚREDNIA — dlaczego „mocniej” znaczy „wolniej”", 22, INK, "700", family=SERIF)

    def track(y, title, col, bg, points, verdict):
        g = rect(40, y, 1240, 200, fill=bg, rx=16)
        g += txt(66, y + 38, title, 19, col, "700")
        g += line(150, y + 118, 1150, y + 118, col, 3)
        for i, (t, d) in enumerate(points):
            x = 210 + i * 235
            g += circ(x, y + 118, 9, fill=col)
            g += line(x, y + 118, x, y + 94, col, 2)
            g += txt(x, y + 86, t, 16, col, "700", "middle")
            b, _ = wrap(x - 100, y + 142, d, 12.5, INK_SOFT, 30, anchor="start")
            g += f'<g transform="translate(0,0)">{b}</g>'
        g += txt(66, y + 172, verdict, 15, INK, "700")
        return g

    s += track(90, "RESORPCJA BEZPOŚREDNIA — siła SŁABA, krążenie zachowane", GREEN, GREEN_L,
               [("12 h", "wzmożona proliferacja komórek"),
                ("24 h", "osteoklasty w strefie ucisku"),
                ("36 h", "pasmo osteoblastów w strefie ciągnienia"),
                ("2–4 dni", "osteoid — start apozycji kości")],
               "Ząb rusza się od razu i płynnie. To jest cel.")

    s += track(320, "RESORPCJA POŚREDNIA (podminowująca) — siła ZA DUŻA", RED, RED_L,
               [("2 h", "martwica ozębnej JUŻ NIEODWRACALNA"),
                ("mas szkliste", "bezkomórkowy obszar martwicy jałowej"),
                ("1–2 tyg.", "resorpcja z jamek szpikowych sąsiedniej kości gąbczastej"),
                ("dopiero potem", "ruch przerywany, następnie powolny ciągły")],
               "Przez 1–2 tygodnie ZĘBA NIE MA RUCHU. Silniejsza siła = dłuższy przestój.")

    s += rect(40, 546, 1240, 96, fill=PAPER, stroke=ORANGE, rx=14, sw=1.8)
    s += txt(66, 580, "TRZY ETAPY PRZEMODELOWANIA KOŚCI (do zapamiętania jako ciąg)", 14, ORANGE, "700", ls="0.06em")
    s += txt(66, 612, "WCZESNY — natychmiastowe przesunięcie w granicach bioelastyczności ozębnej   →   PRZEJŚCIOWY — ruch USTAJE mimo działającej siły (masy szkliste)   →   PÓŹNY — eliminacja mas szklistych, realny ruch zęba.", 14.5, INK)
    s += txt(66, 634, "Im większa siła, tym DŁUŻSZY etap wczesny i przejściowy. Paradoks, który egzaminatorzy uwielbiają.", 14.5, INK_SOFT, "600")
    return s + tail()


if __name__ == "__main__":
    print("Generuję schematy (A)…")
    save("mapa-aparatow.svg", mapa_aparatow())
    save("rownia-45.svg", rownia())
    save("zgryz-konstrukcyjny.svg", zgryz_konstrukcyjny())
    save("aktywator-budowa.svg", aktywator())
    save("frankel-przekroj.svg", frankel())
    save("centrum-oporu.svg", centrum_oporu())
    save("mf-ratio.svg", mf_ratio())
    save("strefy-nacisku.svg", strefy())
    save("resorpcja-os-czasu.svg", resorpcja())

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `diagrams_b.py`**

```python
# -*- coding: utf-8 -*-
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from svgkit import *
from diagrams_a import save


# ───────────────────────────── 10. STOPNIE DZIAŁANIA BIOLOGICZNEGO (SCHWARZ)
def schwarz_stopnie():
    W, H = 1300, 640
    s = head(W, H)
    s += txt(40, 46, "CZTERY STOPNIE DZIAŁANIA BIOLOGICZNEGO wg SCHWARZA", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "Jedna oś: nacisk na 1 cm² powierzchni korzenia. Wszystko, co robisz, mieści się w tych czterech przedziałach.", 15, MUTED)

    x0, x1, y = 90, 1230, 300
    s += line(x0, y, x1, y, LINE, 3)
    marks = [(0, "0"), (15, "15"), (20, "20"), (50, "50"), (75, "> 50")]
    def px(v):
        return x0 + (v / 75.0) * (x1 - x0)

    bands = [
        (0, 15, "I stopień", "SIŁY PODPROGOWE", MUTED, SURFACE,
         "nie zmieniają położenia zęba", "równowaga mięśni warg i policzków"),
        (15, 20, "II stopień", "SIŁY SŁABE", GREEN, GREEN_L,
         "nie przerywają krążenia włośniczkowego", "częściowo zwężają szparę ozębnej"),
        (20, 50, "III stopień", "SIŁY ŚREDNIE", TEAL, TEAL_L,
         "przekraczają ciśnienie kapilarne", "ale NIE zaciskają całkowicie ozębnej"),
        (50, 75, "IV stopień", "SIŁY DUŻE", RED, RED_L,
         "zgniecenie tkanek przyzębia", "NIE WOLNO stosować w leczeniu"),
    ]
    for lo, hi, num, name, col, bg, d1, d2 in bands:
        a, b = px(lo), px(hi)
        s += rect(a, y - 58, b - a, 58, fill=bg, rx=6)
        s += rect(a, y - 58, b - a, 5, fill=col, rx=2)
        s += txt((a + b) / 2, y - 30, num, 15, col, "700", "middle")
        s += txt((a + b) / 2, y - 10, name, 12, INK, "700", "middle")

    for v, lab in marks:
        s += line(px(v), y, px(v), y + 12, MUTED, 1.6)
        s += txt(px(v), y + 32, lab, 14, INK_SOFT, "700", "middle")
    s += txt((x0 + x1) / 2, y + 62, "g / cm² powierzchni korzenia", 14, MUTED, "600", "middle")

    for i, (lo, hi, num, name, col, bg, d1, d2) in enumerate(bands):
        x = 40 + i * 315
        s += rect(x, 400, 295, 130, fill=PAPER, stroke=LINE, rx=12, sw=1.2)
        s += rect(x, 400, 5, 130, fill=col, rx=3)
        s += txt(x + 22, 432, name, 15, col, "700")
        b1, _ = wrap(x + 22, 458, d1, 13.5, INK, 32, weight="600")
        s += b1
        b2, _ = wrap(x + 22, 500, d2, 12.5, MUTED, 34)
        s += b2

    s += rect(40, 552, 1220, 62, fill=TEAL_L, rx=12)
    s += txt(66, 578, "W ORTODONCJI PRACUJESZ WYŁĄCZNIE NA II i III STOPNIU", 14, TEAL_D, "700", ls="0.08em")
    s += txt(66, 602, "Czyli siły słabe i średnie, 15–50 g/cm². Ogólna granica bezpieczeństwa: nie przekraczaj 50 g na 1 cm² powierzchni korzenia.", 15, INK)
    return s + tail()


# ────────────────────────────────── 11. OPTYMALNE SIŁY DLA RUCHÓW ZĘBÓW
def sily_optymalne():
    W, H = 1240, 700
    s = head(W, H)
    s += txt(40, 46, "OPTYMALNE SIŁY DLA POSZCZEGÓLNYCH RUCHÓW", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "1 N ≈ 100 g. Zapamiętaj skrajności: intruzja najdelikatniej, translacja dużych zębów najmocniej.", 15, MUTED)

    data = [
        ("Intruzja", 15, 25, GREEN),
        ("Nachylenie małych zębów", 20, 30, TEAL),
        ("Ekstruzja", 30, 75, GOLD),
        ("Translacja małych zębów", 40, 50, TEAL),
        ("Przemieszczenie korzenia — mały ząb", 50, 50, VIOLET),
        ("Nachylenie większych zębów", 50, 75, TEAL),
        ("Rotacja", 50, 75, ORANGE),
        ("Translacja większych zębów", 100, 150, TEAL),
        ("Przemieszczenie korzenia — duży ząb", 120, 150, VIOLET),
    ]
    x0, xw, ytop, rowh = 470, 700, 130, 52
    mx = 160.0
    for i in range(0, int(mx) + 1, 20):
        gx = x0 + (i / mx) * xw
        s += line(gx, ytop - 14, gx, ytop + len(data) * rowh - 18, "#E5E0D6", 1)
        s += txt(gx, ytop - 24, str(i), 12, MUTED, "600", "middle")
    s += txt(x0 + xw / 2, ytop - 48, "gramy [g]", 13, MUTED, "700", "middle", ls="0.08em")

    for i, (name, lo, hi, col) in enumerate(data):
        y = ytop + i * rowh
        s += txt(x0 - 24, y + 6, name, 15, INK, "600", "end")
        a = x0 + (lo / mx) * xw
        b = x0 + (max(hi, lo + 2) / mx) * xw
        s += rect(a, y - 12, b - a, 24, fill=col, rx=12, op=0.9)
        lab = f"{lo}–{hi} g" if hi != lo else f"{lo} g"
        s += txt(b + 12, y + 6, lab, 14, col, "700")

    s += rect(40, 604, 1160, 74, fill=ORANGE_L, rx=12)
    s += txt(66, 634, "PUŁAPKA", 13, ORANGE, "700", ls="0.1em")
    s += txt(66, 660, "Ekstruzja wymaga OSTROŻNOŚCI mimo pozornie średnich wartości — włókna Sharpeya są silnie naciągane. Intruzja jest znoszona lepiej, bo działa hydrodynamiczny aparat buforowy ozębnej.", 15, INK)
    return s + tail()


# ───────────────────────────────────────────────── 12. ŚRUBA FISCHERA
def sruba():
    W, H = 1200, 660
    s = head(W, H)
    s += txt(40, 46, "ŚRUBA FISCHERA — arytmetyka, którą musisz umieć na pamięć", 22, INK, "700", family=SERIF)

    cx, cy = 320, 300
    s += rect(cx - 150, cy - 60, 300, 120, fill=SURFACE, stroke=LINE, rx=14, sw=1.4)
    s += rect(cx - 150, cy - 60, 140, 120, fill="#E3EEF7", stroke=TEAL_D, rx=14, sw=1.8)
    s += rect(cx + 10, cy - 60, 140, 120, fill="#E3EEF7", stroke=TEAL_D, rx=14, sw=1.8)
    s += line(cx, cy - 76, cx, cy + 76, RED, 2.4, dash="7 5")
    s += txt(cx, cy - 88, "linia przecięcia płyty", 12, RED, "700", "middle")
    # korpus śruby
    s += rect(cx - 62, cy - 22, 124, 44, fill="#D5D9DE", stroke=INK_SOFT, rx=8, sw=1.6)
    for k in range(4):
        ang = k * 45
        s += f'<g transform="rotate({ang},{cx},{cy})">' + line(cx - 14, cy, cx + 14, cy, INK_SOFT, 2) + '</g>'
    s += circ(cx, cy, 15, fill=PAPER, stroke=INK_SOFT, sw=2)
    s += arrow(cx - 96, cy + 46, cx - 150, cy + 46, TEAL, 2.8)
    s += arrow(cx + 96, cy + 46, cx + 150, cy + 46, TEAL, 2.8)
    s += txt(cx, cy + 96, "gwint prawy z jednej strony, lewy z drugiej", 14, INK_SOFT, "600", "middle")
    s += txt(cx, cy + 118, "→ równomierne rozsuwanie obu połówek", 14, TEAL_D, "700", "middle")

    steps = [
        ("360°", "pełny obrót = SKOK GWINTU", "0,8 mm", TEAL),
        ("90°", "1/4 skoku — tak rozkręca pacjent", "0,2 mm", ORANGE),
        ("1× / tydzień", "standardowe zalecenie", "≈ 1 mm / miesiąc", VIOLET),
    ]
    for i, (a, b, c, col) in enumerate(steps):
        y = 130 + i * 148
        s += rect(640, y, 520, 124, fill=PAPER, stroke=LINE, rx=14, sw=1.2)
        s += rect(640, y, 5, 124, fill=col, rx=3)
        s += txt(668, y + 46, a, 30, col, "700", family=SERIF)
        s += txt(668, y + 76, b, 14, MUTED, "600")
        s += txt(1132, y + 60, c, 26, INK, "700", "end", family=SERIF)
        s += txt(1132, y + 84, "poszerzenia", 12, MUTED, "600", "end")

    s += rect(40, 566, 1120, 68, fill=GOLD_L, rx=12)
    s += txt(66, 594, "ZAKRES SKOKÓW U RÓŻNYCH PRODUCENTÓW: 0,3–0,9 mm.", 15, INK, "700")
    s += txt(66, 618, "U starszych pacjentów lepiej 2× w tygodniu po 1/8 skoku (45°) niż raz po 1/4 — mniejsza pojedyncza dawka siły.", 14, INK_SOFT)
    return s + tail()


# ───────────────────────────────── 13. APARATY GRUBOŁUKOWE — WIDOK PODNIEBIENIA
def luki_podniebienne():
    W, H = 1320, 640
    s = head(W, H)
    s += txt(40, 46, "APARATY GRUBOŁUKOWE — cztery konstrukcje na jednym podniebieniu", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "Wszystkie z drutu 0,8–1,1 mm, oparte na pierścieniach na trzonowcach. Różni je KSZTAŁT i CEL.", 15, MUTED)

    def palate(x0, y0, w, h):
        g = path(f"M{x0+w/2},{y0} Q{x0+w*0.98},{y0+h*0.18} {x0+w*0.9},{y0+h*0.86} "
                 f"Q{x0+w*0.72},{y0+h} {x0+w*0.5},{y0+h*0.98} "
                 f"Q{x0+w*0.28},{y0+h} {x0+w*0.1},{y0+h*0.86} "
                 f"Q{x0+w*0.02},{y0+h*0.18} {x0+w/2},{y0} Z",
                 fill="#F6E9E4", stroke="#DCC3BA", sw=1.8)
        for i in range(6):
            for sgn in (-1, 1):
                t = i / 5.0
                px_ = x0 + w / 2 + sgn * (w * 0.30 + t * w * 0.10)
                py = y0 + h * 0.10 + t * h * 0.74
                g += circ(px_, py, 11, fill=ENAMEL, stroke=INK_SOFT, sw=1.4)
        return g

    items = [
        ("QUAD-HELIX", "4 pętle (2 przednie + 2 tylne)\ndrut 0,9 mm — poszerzanie", TEAL, "quad"),
        ("BI-HELIX", "tylko 2 pętle przednie\nwygodniejszy, ten sam cel", GREEN, "bi"),
        ("ŁUK GOSHGARIANA", "„strzemię” z pętlą U otwartą do tyłu\nstabilizacja trzonowców", VIOLET, "gosh"),
        ("PŁYTA NANCE", "guzik akrylowy na fałdach\npodniebiennych — zakotwienie", ORANGE, "nance"),
    ]
    for i, (name, desc, col, kind) in enumerate(items):
        x = 40 + i * 320
        s += rect(x, 100, 300, 380, fill=PAPER, stroke=LINE, rx=16, sw=1.2)
        s += rect(x, 100, 300, 6, fill=col, rx=3)
        s += txt(x + 20, 140, name, 17, col, "700")
        for j, ln in enumerate(desc.split("\n")):
            s += txt(x + 20, 162 + j * 18, ln, 13, MUTED, "600")
        px0, py0, pw, ph = x + 40, 210, 220, 230
        s += palate(px0, py0, pw, ph)
        mx = px0 + pw / 2
        if kind == "quad":
            s += path(f"M{px0+42},{py0+186} L{px0+42},{py0+120} "
                      f"M{px0+178},{py0+186} L{px0+178},{py0+120}", stroke=col, sw=3)
            s += path(f"M{px0+42},{py0+120} Q{px0+8},{py0+96} {px0+46},{py0+84} "
                      f"L{px0+174},{py0+84} Q{px0+212},{py0+96} {px0+178},{py0+120}", stroke=col, sw=3)
            for cxx, cyy in [(px0 + 46, py0 + 96), (px0 + 174, py0 + 96),
                             (px0 + 60, py0 + 60), (px0 + 160, py0 + 60)]:
                s += circ(cxx, cyy, 13, stroke=col, sw=3)
            s += path(f"M{px0+60},{py0+48} L{px0+160},{py0+48}", stroke=col, sw=3)
        elif kind == "bi":
            s += path(f"M{px0+42},{py0+186} L{px0+42},{py0+96} L{px0+178},{py0+96} L{px0+178},{py0+186}", stroke=col, sw=3)
            for cxx in (px0 + 62, px0 + 158):
                s += circ(cxx, py0 + 66, 15, stroke=col, sw=3)
            s += path(f"M{px0+62},{py0+52} L{px0+158},{py0+52}", stroke=col, sw=3)
        elif kind == "gosh":
            s += path(f"M{px0+42},{py0+170} Q{px0+42},{py0+120} {mx-26},{py0+118} "
                      f"L{mx-26},{py0+160} Q{mx},{py0+178} {mx+26},{py0+160} "
                      f"L{mx+26},{py0+118} Q{px0+178},{py0+120} {px0+178},{py0+170}",
                      stroke=col, sw=3.4)
            s += txt(mx, py0 + 204, "pętla U", 12, col, "700", "middle")
        else:
            s += path(f"M{px0+42},{py0+176} Q{px0+42},{py0+120} {mx-34},{py0+104} "
                      f"M{px0+178},{py0+176} Q{px0+178},{py0+120} {mx+34},{py0+104}", stroke=col, sw=3)
            s += path(f"M{mx-46},{py0+96} Q{mx},{py0+58} {mx+46},{py0+96} "
                      f"Q{mx},{py0+126} {mx-46},{py0+96} Z", fill=ORANGE_L, stroke=col, sw=2.4)
            s += txt(mx, py0 + 100, "akryl", 12, col, "700", "middle")

    s += rect(40, 500, 1240, 116, fill=SURFACE, rx=14)
    s += txt(66, 532, "AKTYWACJA QUAD-HELIX — liczba do zapamiętania", 14, TEAL_D, "700", ls="0.08em")
    s += txt(66, 562, "Aparat cementuje się ZAKTYWOWANY: rozpiętość większa o POŁOWĘ SZEROKOŚCI ZĘBA TRZONOWEGO niż aktualna w ustach.", 16, INK)
    s += txt(66, 588, "Ponowna aktywacja po 1–2 miesiącach — najlepiej POZA jamą ustną (w ustach nie kontrolujesz kierunku ani wielkości siły).", 15, INK_SOFT)
    return s + tail()


# ──────────────────────────────────── 14. LIP-BUMPER — POZIOMY GREENFIELDA
def lipbumper():
    W, H = 1200, 660
    s = head(W, H)
    s += txt(40, 46, "LIP-BUMPER — trzy poziomy wg GREENFIELDA", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "Ten sam drut 1,1 mm. Zmieniasz wysokość przebiegu w przedsionku — i dostajesz inny efekt na trzonowcu.", 15, MUTED)

    cx = 300
    s += bone_block(140, 190, 330, 300, rx=16)
    s += rect(300, 150, 70, 130, fill=ENAMEL, stroke=INK_SOFT, rx=8, sw=2)
    s += txt(335, 130, "ząb sieczny", 12, MUTED, "600", "middle")
    s += line(180, 280, 470, 280, LINE, 1.4, dash="5 5")
    s += txt(150, 276, "szyjka", 12, MUTED, "600", "end")
    s += line(180, 340, 470, 340, LINE, 1.4, dash="5 5")
    s += txt(150, 336, "dziąsło\nprzyczepione", 12, MUTED, "600", "end")

    levels = [
        ("I", 210, TEAL, "1/3 wysokości powierzchni wargowej",
         "wychylenie siekaczy dolnych + EKSTRUZJA i prostowanie trzonowców", "efekt opisywany najczęściej"),
        ("II", 300, ORANGE, "1,5–2 mm poniżej szyjek",
         "mniejsza siła ekstruzyjna i dystalizująca", "przedtrzonowce wchodzą w strefę neutralną"),
        ("III", 372, VIOLET, "głęboko — na wysokości dziąsła przyczepionego",
         "INTRUZJA pierwszych trzonowców", "słabszy efekt na siekaczach i przedtrzonowcach"),
    ]
    for i, (n, y, col, where, eff, note) in enumerate(levels):
        s += circ(392, y, 13, fill=col)
        s += txt(392, y + 5, n, 14, "#FFFFFF", "700", "middle")
        s += line(405, y, 560, y, col, 2, dash="5 4")
        s += rect(566, y - 44, 594, 92, fill=PAPER, stroke=LINE, rx=12, sw=1.2)
        s += rect(566, y - 44, 5, 92, fill=col, rx=3)
        s += txt(590, y - 18, f"POZIOM {n}", 14, col, "700", ls="0.08em")
        s += txt(590, y + 4, where, 14, INK_SOFT)
        s += txt(590, y + 26, eff, 15, INK, "700")
        s += txt(590, y + 44, note, 12, MUTED)

    s += rect(40, 520, 1120, 106, fill=TEAL_L, rx=14)
    s += txt(66, 552, "DLACZEGO LIP-BUMPER JEST CZĘŚCIOWO APARATEM CZYNNOŚCIOWYM", 14, TEAL_D, "700", ls="0.06em")
    s += txt(66, 582, "Zmienia równowagę warga/policzek ↔ język. Odsuwa zewnętrzny pierścień mięśniowy, więc dominuje siła języka → łuk dolny", 15, INK)
    s += txt(66, 606, "rośnie poprzecznie i podłużnie. Stąd wskazanie: stłoczenia małe i średnie — niedobór miejsca DO 4 mm.", 15, INK)
    return s + tail()


# ──────────────────────────────────────────────────── 15. RPE vs SPE
def rpe_spe():
    W, H = 1240, 620
    s = head(W, H)
    s += txt(40, 46, "ROZSUWANIE SZWU PODNIEBIENNEGO — RPE vs SPE", 22, INK, "700", family=SERIF)

    panels = [
        ("RPE", "rapid palatal expansion", ORANGE, ORANGE_L,
         "0,5–1 mm / DZIEŃ", "2–3 tygodnie",
         "Zęby „nie mają czasu” się przesunąć — siła idzie prosto na szew.",
         [("na starcie", "8 mm szkielet : 2 mm ząb", 0.8),
          ("po 4 miesiącach", "1 : 1", 0.5)]),
        ("SPE", "slow palatal expansion", TEAL, TEAL_L,
         "1 mm / TYDZIEŃ", "≈ 3 miesiące",
         "Tempo bliższe fizjologicznemu tworzeniu nowej kości.",
         [("przez cały czas", "1 : 1", 0.5)]),
    ]
    for i, (n, full, col, bg, rate, dur, why, splits) in enumerate(panels):
        x = 40 + i * 590
        s += rect(x, 96, 570, 356, fill=bg, rx=16)
        s += txt(x + 28, 140, n, 34, col, "700", family=SERIF)
        s += txt(x + 110, 140, full, 15, MUTED, "600")
        s += txt(x + 28, 182, "TEMPO AKTYWACJI", 12, MUTED, "700", ls="0.1em")
        s += txt(x + 28, 210, rate, 24, INK, "700", family=SERIF)
        s += txt(x + 320, 182, "CZAS LECZENIA AKTYWNEGO", 12, MUTED, "700", ls="0.1em")
        s += txt(x + 320, 210, dur, 24, INK, "700", family=SERIF)
        b, _ = wrap(x + 28, 244, why, 14, INK_SOFT, 58)
        s += b
        for j, (lab, val, frac) in enumerate(splits):
            y = 292 + j * 76
            s += txt(x + 28, y, lab, 12, MUTED, "700", ls="0.06em")
            s += rect(x + 28, y + 10, 500, 26, fill="#FFFFFF", rx=13)
            s += rect(x + 28, y + 10, 500 * frac, 26, fill=col, rx=13)
            s += txt(x + 38, y + 28, "SZKIELET", 12, "#FFFFFF", "700")
            s += txt(x + 518, y + 28, "ZĄB", 12, MUTED, "700", "end")
            s += txt(x + 28 + 500 * frac + 8, y + 56, val, 15, INK, "700")

    s += rect(40, 472, 1160, 132, fill=PAPER, stroke=LINE, rx=14, sw=1.2)
    s += txt(66, 504, "GÓRNA GRANICA WIEKU — autorzy się nie zgadzają (i egzamin o tym wie)", 15, INK, "700")
    for i, (a, b) in enumerate([("Werts, Haas", "15 r.ż."), ("Bishara", "13–15 r.ż."),
                                ("Hasund", "16 r.ż."), ("Proffit", "15–18 r.ż.")]):
        x = 66 + i * 285
        s += txt(x, 542, a, 15, MUTED, "600")
        s += txt(x, 570, b, 22, TEAL_D, "700", family=SERIF)
    s += txt(66, 592, "U dorosłych: SA-RME (osteotomia grzebienia jarzmowo-zębodołowego + podniebienia) albo dystrakcja przezpodniebienna TPD.", 13.5, INK_SOFT)
    return s + tail()


# ─────────────────────────────────────── 16. ZAMEK — ELEMENTY 1°/2°/3°
def zamek():
    W, H = 1280, 660
    s = head(W, H)
    s += txt(40, 46, "ELEMENTY ŁUKU IDEALNEGO — 1°, 2°, 3° i gdzie one dziś siedzą", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "Angle wyginał je na drucie. Andrews (1970) wbudował je w zamek — i tak powstał straight-wire.", 15, MUTED)

    defs = [
        ("ELEMENTY 1°", "inset / offset", "przesunięcia policzkowo-językowe",
         "różna grubość PODSTAWY zamka", TEAL, "one"),
        ("ELEMENTY 2°", "angulacja  (tip-back, sweep, artistik)", "zagięcia w płaszczyźnie pionowej",
         "nachylenie SZCZELINY mezjodystalnie", ORANGE, "two"),
        ("ELEMENTY 3°", "tork", "kontrola osi policzkowo-językowej",
         "nachylenie szczeliny zgryzowo-dziąsłowo\n(tork w slocie) lub całego zamka (tork w podstawie)", VIOLET, "three"),
    ]
    for i, (n, alias, what, how, col, kind) in enumerate(defs):
        x = 40 + i * 410
        s += rect(x, 100, 390, 400, fill=PAPER, stroke=LINE, rx=16, sw=1.2)
        s += rect(x, 100, 390, 6, fill=col, rx=3)
        s += txt(x + 24, 142, n, 18, col, "700")
        s += txt(x + 24, 166, alias, 15, INK, "700")
        s += txt(x + 24, 188, what, 13, MUTED, "600")

        cx, cy = x + 195, 300
        # ząb od przodu + zamek
        s += rect(cx - 62, cy - 74, 124, 148, fill=ENAMEL, stroke=INK_SOFT, rx=12, sw=2)
        if kind == "one":
            s += rect(cx - 40, cy - 22, 80, 44, fill=col, rx=6, op=0.9)
            s += rect(cx - 46, cy - 8, 92, 16, fill=SURFACE, stroke=INK_SOFT, rx=3, sw=1.2)
            s += arrow(cx - 96, cy, cx - 52, cy, col, 2.6)
            s += arrow(cx + 96, cy, cx + 52, cy, col, 2.6)
            s += txt(cx, cy + 86, "grubsza / cieńsza podstawa", 13, col, "700", "middle")
        elif kind == "two":
            s += f'<g transform="rotate(-11,{cx},{cy})">'
            s += rect(cx - 40, cy - 22, 80, 44, fill=col, rx=6, op=0.9)
            s += rect(cx - 52, cy - 8, 104, 16, fill=SURFACE, stroke=INK_SOFT, rx=3, sw=1.2)
            s += '</g>'
            s += line(cx - 56, cy, cx + 56, cy, MUTED, 1.4, dash="4 4")
            s += path(f"M{cx+40},{cy} A40,40 0 0 0 {cx+39},{cy-8}", stroke=col, sw=2.4)
            s += txt(cx, cy + 86, "szczelina pochylona mezjodystalnie", 13, col, "700", "middle")
        else:
            s += rect(cx - 40, cy - 22, 80, 44, fill=col, rx=6, op=0.9)
            s += f'<g transform="rotate(0,{cx},{cy})">'
            s += path(f"M{cx-46},{cy+6} L{cx+46},{cy-10} L{cx+46},{cy+4} L{cx-46},{cy+20} Z",
                      fill=SURFACE, stroke=INK_SOFT, sw=1.2)
            s += '</g>'
            s += txt(cx, cy + 86, "szczelina pochylona zgryzowo-dziąsłowo", 13, col, "700", "middle")

        b, _ = wrap(x + 24, 424, how.replace("\n", " "), 13.5, INK_SOFT, 44)
        s += b

    s += rect(40, 522, 1200, 100, fill=SURFACE, rx=14)
    s += txt(66, 554, "SZEROKOŚCI SZCZELIN — proste, a często mylone", 14, INK, "700", ls="0.06em")
    s += txt(66, 584, "Edgewise: szczelina SZEROKA poprzecznie — 0,018\" albo 0,022\", głębokość 0,028\".", 16, INK_SOFT)
    s += txt(66, 608, "Begg: szczelina WĄSKA poprzecznie. Jarabak w 1963 r. jako pierwszy zastosował zamki z torkiem i angulacją.", 16, INK_SOFT)
    return s + tail()


# ──────────────────────────────────────── 17. PIĘĆ FAZ TECHNIKI EDGEWISE
def fazy_edgewise():
    W, H = 1400, 640
    s = head(W, H)
    s += txt(40, 46, "PIĘĆ FAZ LECZENIA APARATEM STAŁYM (wg Hasunda) — z drutami i czasem", 22, INK, "700", family=SERIF)

    phases = [
        ("I", "NIWELACJA", "2–4 mies.", "co 4 tyg.", TEAL,
         "wyrównanie zamków w pionie i poziomie, derotacje", "Sentaloy 0,016\"\nNitinol 0,014\""),
        ("II", "PROWADZENIE", "2–6 mies.", "co 4 tyg.", GREEN,
         "przesunięcia w segmencie bocznym, kły do I klasy, linia pośrodkowa", "0,016×0,016\" SS\n0,016×0,022\" SS/NiTi"),
        ("III", "KONTRAKCJA", "≈3 mies.", "co 3 tyg.", ORANGE,
         "strzałkowa pozycja siekaczy, angulacja kłów 6–9°", "0,016×0,022\" SS\n0,017×0,022\" SS"),
        ("IV", "WYRÓWNANIE", "—", "—", VIOLET,
         "zamknięcie luk resztkowych, osie zębów, optymalne zaguzkowanie", "0,017×0,022\" SS\n0,018×0,018\" NiTi"),
        ("V", "RETENCJA", "≥ 1/2 leczenia", "—", INK,
         "utrwalenie wyniku — patrz osobny blok", "retainer / płyta\nHawleya / szyna"),
    ]
    x0, cw, gap = 40, 258, 12
    for i, (n, name, dur, visits, col, task, wires) in enumerate(phases):
        x = x0 + i * (cw + gap)
        s += rect(x, 110, cw, 400, fill=PAPER, stroke=LINE, rx=16, sw=1.2)
        s += rect(x, 110, cw, 6, fill=col, rx=3)
        s += badge(x + 34, 152, n, col, 19)
        s += txt(x + 66, 158, name, 16, INK, "700")
        b, _ = wrap(x + 22, 200, task, 13.5, INK_SOFT, 30)
        s += b
        s += rect(x + 22, 300, cw - 44, 80, fill=SURFACE, rx=10)
        s += txt(x + 36, 324, "ŁUKI", 11, MUTED, "700", ls="0.1em")
        for j, ln in enumerate(wires.split("\n")):
            s += txt(x + 36, 346 + j * 20, ln, 14, INK, "700")
        s += txt(x + 22, 414, "CZAS", 11, MUTED, "700", ls="0.1em")
        s += txt(x + 22, 438, dur, 17, col, "700")
        s += txt(x + 22, 470, "WIZYTY", 11, MUTED, "700", ls="0.1em")
        s += txt(x + 22, 492, visits, 15, INK_SOFT, "600")
        if i < 4:
            s += arrow(x + cw + 1, 300, x + cw + gap - 1, 300, MUTED, 2.4)

    s += rect(40, 532, 1320, 84, fill=TEAL_L, rx=14)
    s += txt(66, 564, "REGUŁA BRAMKI", 13, TEAL_D, "700", ls="0.1em")
    s += txt(66, 594, "Fazę II wolno zacząć DOPIERO gdy wykonane są wszystkie zadania szczególne fazy I. W każdej fazie równolegle biegną trzy zadania przechodnie: kontrola zakotwienia · harmonia łuków · HIGIENA.", 16, INK)
    return s + tail()


# ─────────────────────────────────────────── 18. HEADGEAR — TRZY CIĄGI
def headgear():
    W, H = 1300, 680
    s = head(W, H)
    s += txt(40, 46, "HEADGEAR — kierunek ciągu decyduje o wszystkim", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "Ten sam łuk twarzowy, trzy punkty oparcia na głowie → trzy różne wektory względem centrum oporu szczęki.", 15, MUTED)

    # profil głowy
    cx, cy = 360, 340
    s += path(f"M{cx-40},{cy-190} Q{cx+130},{cy-200} {cx+140},{cy-40} "
              f"Q{cx+146},{cy+50} {cx+70},{cy+80} L{cx+60},{cy+150} "
              f"Q{cx-60},{cy+170} {cx-130},{cy+90} Q{cx-180},{cy-40} {cx-40},{cy-190} Z",
              fill="#F6E9E4", stroke="#DCC3BA", sw=2)
    s += circ(cx + 108, cy + 6, 30, fill=SURFACE, stroke=INK_SOFT, sw=1.6)
    s += txt(cx + 108, cy + 12, "6", 20, INK, "700", "middle")
    s += txt(cx + 108, cy + 54, "ząb szósty", 12, MUTED, "600", "middle")
    s += circ(cx + 60, cy - 30, 10, fill=RED)
    s += txt(cx + 20, cy - 44, "CR szczęki", 13, RED, "700", "end")

    vecs = [("WYSOKI", "ciemieniowo-potyliczny", cx - 30, cy - 170, VIOLET,
             "hamuje pionowy wzrost szczęki\nwskazany przy zgryzie otwartym,\nposteriorotacji, „gummy smile”"),
            ("PROSTY", "kombinowany", cx - 130, cy - 40, TEAL,
             "wypadkowa pośrednia\nnajbliżej „czystej” dystalizacji"),
            ("NISKI", "karkowy (szyjny)", cx - 110, cy + 90, ORANGE,
             "składowa pionowa → EKSTRUZJA\nspłyca nagryz, stosowany\nw anteriorotacji żuchwy")]
    for i, (n, sub, tx, ty, col, desc) in enumerate(vecs):
        s += arrow(cx + 108, cy + 6, tx, ty, col, 3.4)
        x = 700
        y = 120 + i * 168
        s += rect(x, y, 560, 148, fill=PAPER, stroke=LINE, rx=14, sw=1.2)
        s += rect(x, y, 5, 148, fill=col, rx=3)
        s += txt(x + 24, y + 38, n, 19, col, "700")
        s += txt(x + 130, y + 38, sub, 14, MUTED, "600")
        for j, ln in enumerate(desc.split("\n")):
            s += txt(x + 24, y + 68 + j * 22, ln, 14.5, INK_SOFT)

    s += rect(40, 552, 620, 110, fill=ORANGE_L, rx=14)
    s += txt(66, 584, "SIŁY — dwie liczby do zapamiętania", 14, ORANGE, "700", ls="0.06em")
    s += txt(66, 614, "działanie ORTODONTYCZNE (zębowo-wyrostkowe):  150–350 g na stronę", 15, INK)
    s += txt(66, 640, "działanie ORTOPEDYCZNE (na szwy, u rosnących):  350–450 g na stronę", 15, INK, "700")
    s += txt(700, 584, "Zalecany czas noszenia: 12–16 h/dobę.", 15, INK_SOFT, "600")
    s += txt(700, 610, "Realny, nawet u dobrze współpracujących: 10–12 h.", 15, MUTED)
    s += txt(700, 644, "Przeciwwskazania do wyciągu szyjnego: mały overbite,", 13.5, RED, "600")
    s += txt(700, 662, "kontakt tête-à-tête, zgryz otwarty, posteriorotacja.", 13.5, RED, "600")
    return s + tail()


# ──────────────────────────────────────────── 19. APARAT HERBSTA
def herbst():
    W, H = 1200, 620
    s = head(W, H)
    s += txt(40, 46, "APARAT HERBSTA — „sztuczny staw” między szczęką a żuchwą", 22, INK, "700", family=SERIF)
    s += txt(40, 72, "Herbst 1909 → publikacje 1934 → odkryty na nowo przez Pancherza od 1977 r.", 15, MUTED)

    cx, cy = 340, 320
    s += bone_block(140, 170, 420, 60, rx=10)
    s += txt(160, 206, "SZCZĘKA", 12, "#8B7B5C", "700", ls="0.1em")
    s += bone_block(180, 420, 420, 60, rx=10)
    s += txt(200, 456, "ŻUCHWA", 12, "#8B7B5C", "700", ls="0.1em")
    s += rect(300, 230, 64, 46, fill=SURFACE, stroke=INK_SOFT, rx=6, sw=2)
    s += txt(332, 259, "16", 15, INK, "700", "middle")
    s += rect(420, 374, 56, 46, fill=SURFACE, stroke=INK_SOFT, rx=6, sw=2)
    s += txt(448, 403, "34", 15, INK, "700", "middle")
    # teleskop
    s += line(332, 276, 400, 336, INK_SOFT, 11)
    s += line(392, 330, 448, 374, TEAL, 7)
    s += circ(332, 276, 9, fill=INK)
    s += circ(448, 374, 9, fill=INK)
    s += txt(300, 330, "rurka\nprowadząca", 12, INK_SOFT, "700", "end")
    s += txt(480, 344, "ruchomy trzpień", 12, TEAL_D, "700")
    s += txt(cx, 530, "osie teleskopów MUSZĄ być równoległe", 15, RED, "700", "middle")

    facts = [
        ("Zgryz konstrukcyjny", "tête-à-tête; jeśli OJ za duży — wysuwamy tyle, na ile pozwolą stawy: ok. 10–12 mm", TEAL),
        ("Czas leczenia", "6–8 miesięcy — działa 24 h/dobę, bez współpracy pacjenta", GREEN),
        ("Kontrole", "pierwsza po tygodniu, potem co 4–6 tygodni", VIOLET),
        ("Efekty", "stymulacja wzrostu żuchwy · dystalizacja w szczęce · mezjalizacja w żuchwie · wychylenie i intruzja dolnych siekaczy", ORANGE),
        ("Wskazanie główne", "klasa II/1 z retrognatyczną żuchwą, szczyt wzrostu pokwitaniowego lub tuż po", INK),
        ("Retencja", "najlepszym retainerem po Herbście jest… AKTYWATOR", RED),
    ]
    for i, (a, b, col) in enumerate(facts):
        y = 110 + i * 78
        s += rect(640, y, 540, 66, fill=PAPER, stroke=LINE, rx=11, sw=1.2)
        s += rect(640, y, 4, 66, fill=col, rx=2)
        s += txt(664, y + 26, a, 14.5, col, "700")
        b2, _ = wrap(664, y + 46, b, 12.5, INK_SOFT, 62)
        s += b2
    return s + tail()


# ────────────────────────────────────── 20. DRUTY — MAPA WŁAŚCIWOŚCI
def druty():
    W, H = 1320, 640
    s = head(W, H)
    s += txt(40, 46, "STOPY ORTODONTYCZNE — który drut, na jakim etapie i dlaczego", 22, INK, "700", family=SERIF)

    rows = [
        ("Stal nierdzewna (SS)", "łatwo lutować, spawać, giąć · MAŁE tarcie · obróbka termiczna",
         "faza prowadzenia 0,016/0,022\" · łuki stabilizujące, Quad-Helix, Goshgarian", TEAL),
        ("Twist-flex (stal pleciona)", "3, 6 lub 8 cienkich drutów skręconych · duża defleksja · rozplata się na końcach",
         "faza niwelizacji · RETAINER", GREEN),
        ("Stal chromokobaltowa (CrCo)", "moduł sprężystości WIĘKSZY niż SS · lutowanie, spawanie, obróbka termiczna",
         "łuk utility w technice Rickettsa 0,016×0,016\"", VIOLET),
        ("TMA (tytan-molibden)", "formowalny, ale KRUCHY przy ostrych zagięciach · BARDZO DUŻE tarcie",
         "sprężyny retrakcyjne, prostujące kły, intruzyjne · łuki segmentowe", ORANGE),
        ("NiTi", "NIE lutować, NIE spawać · zagięcia tylko do 90° · pamięć kształtu",
         "faza niwelizacji · tork „zaprogramowany” · gotowe łuki anty-Spee", RED),
    ]
    for i, (n, prop, use, col) in enumerate(rows):
        y = 100 + i * 88
        s += rect(40, y, 1240, 76, fill=PAPER, stroke=LINE, rx=13, sw=1.2)
        s += rect(40, y, 5, 76, fill=col, rx=3)
        s += txt(70, y + 32, n, 17, col, "700")
        s += txt(70, y + 58, prop, 13, MUTED)
        s += line(700, y + 14, 700, y + 62, LINE, 1)
        s += txt(724, y + 30, "GDZIE UŻYWASZ", 11, MUTED, "700", ls="0.1em")
        s += txt(724, y + 54, use, 14, INK)

    s += rect(40, 548, 1240, 74, fill=SURFACE, rx=13)
    s += txt(66, 578, "KLASYFIKACJA WG WYTRZYMAŁOŚCI NA ROZCIĄGANIE [N/mm²]", 13, INK, "700", ls="0.08em")
    for i, (a, b) in enumerate([("miękki", "500–650"), ("twardy", "1400–1600"),
                                ("sprężysty", "1800–2000"), ("bardzo sprężysty", "2300–2500")]):
        x = 66 + i * 306
        s += txt(x, 606, a, 14, MUTED, "600")
        s += txt(x + 150, 606, b, 16, TEAL_D, "700")
    return s + tail()


if __name__ == "__main__":
    print("Generuję schematy (B)…")
    save("schwarz-stopnie.svg", schwarz_stopnie())
    save("sily-optymalne.svg", sily_optymalne())
    save("sruba-fischera.svg", sruba())
    save("luki-podniebienne.svg", luki_podniebienne())
    save("lipbumper-poziomy.svg", lipbumper())
    save("rpe-spe.svg", rpe_spe())
    save("zamek-elementy.svg", zamek())
    save("fazy-edgewise.svg", fazy_edgewise())
    save("headgear-ciagi.svg", headgear())
    save("herbst-teleskop.svg", herbst())
    save("druty-stopy.svg", druty())

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `storyboard.py`**

```python
# -*- coding: utf-8 -*-
"""Storyboard decku: Aparaty profilaktyczne i lecznicze (ortodoncja, rozdz. 7).
Treść wyłącznie ze źródła. Każdy slajd = typ layoutu + zawartość."""
import json, os

S = []


def add(t, **kw):
    kw["type"] = t
    S.append(kw)
    return kw


# ═══════════════════════════════════════════════════ OTWARCIE
add("cover",
    kicker="ORTODONCJA · ROZDZIAŁ 7",
    title="Aparaty profilaktyczne\ni lecznicze",
    subtitle="Od płytki przedsionkowej do miniimplantu — 11 podrozdziałów, jedna logika",
    meta="Kurs na LDEK · materiał dla kursantów")

add("figure", accent="teal", kicker="MAPA ROZDZIAŁU",
    title="Dwie osie, na których leży każdy aparat",
    svg="mapa-aparatow.svg",
    note="Zanim zaczniesz się uczyć nazwisk — zbuduj sobie ten układ współrzędnych. Reszta rozdziału to wypełnianie kratek.")

add("trap", accent="orange", kicker="PUŁAPKA NR 1",
    title="„Czynny” to nie to samo co „czynnościowy”",
    body="Dwa słowa różniące się jedną sylabą oznaczają dwa przeciwstawne źródła siły — i to jest najczęstszy błąd na kolokwiach.",
    items=[("APARAT CZYNNY (mechaniczny)", "Siła powstaje W APARACIE: rozkręcana śruba, sprężysty drut, rozciągnięta guma. Pacjent nic nie musi robić poza noszeniem. Przykład: płyta aktywna Schwarza."),
           ("APARAT CZYNNOŚCIOWY", "Siła powstaje W PACJENCIE: mięśnie dążą do pozycji spoczynkowej, a aparat tylko przenosi i ukierunkowuje ich skurcz. Przykład: aktywator Andresena."),
           ("APARAT BIERNY", "Aparat nie generuje ani nie przenosi siły — tylko BLOKUJE ruch albo utrzymuje przestrzeń. Przykład: łuk językowy, utrzymywacz przestrzeni.")],
    foot="Trzeci typ — mechaniczno-czynnościowy — łączy oba mechanizmy (Twin Block, podwójne płyty, płyta Schwarza z wałem nagryzowym).")

# ═══════════════════════════════════════════════════ 7.1
add("chapter", accent="teal", num="7.1",
    title="Aparaty stosowane w uzębieniu\nmlecznym i mieszanym",
    items=["Płytka przedsionkowa", "Aparaty typu trainer", "Płytka podniebienna z wałem prostym i skośnym",
           "Równia pochyła — nakładkowa, skrzydełkowa, prosta", "Czepiec z procą bródkową"],
    foot="Autorki podrozdziału: Irena Karłowska, Joanna Janiszewska-Olszowska")

add("photo", accent="teal", kicker="7.1.1",
    title="Płytka przedsionkowa",
    lead="Najprostszy aparat w całym rozdziale. Zależnie od budowy i przeznaczenia bywa klasyfikowany jako BIERNY albo CZYNNOŚCIOWY.",
    placeholder="Płytka przedsionkowa standardowa poliamidowa w jamie ustnej — widok od przodu, warga odsunięta",
    points=[("Leczy", "tyłozgryzy, zgryzy otwarte"),
            ("Ćwiczy", "mięśnie warg i policzków"),
            ("Blokuje", "nawykowy ustny tor oddychania"),
            ("Po wmontowaniu zapory", "likwiduje nawyk wypychania języka między łuki")])

add("table", accent="teal", kicker="7.1.1.1 vs 7.1.1.2",
    title="Indywidualna akrylowa vs standardowa poliamidowa",
    headers=["", "INDYWIDUALNA AKRYLOWA", "STANDARDOWA POLIAMIDOWA"],
    rows=[["Autorzy i rok", "Hotz i Nord, 1949", "Schönherr, 1957"],
          ["Główne wskazanie", "tyłozgryz z wychyleniem górnych siekaczy", "ćwiczenia mięśniowe, tyłozgryzy, zgryzy otwarte"],
          ["Wykonanie", "na modelach w zgryzie konstrukcyjnym z wysunięciem żuchwy", "fabrycznie, w trzech rozmiarach"],
          ["Rozmiary", "—", "1: do 3 r.ż. · 2: 3–5 r.ż. · 3: 5–7 r.ż."],
          ["Zasięg akrylu", "pion: od sklepienia górnego do dolnego przedsionka (wędzidełka wolne)\npoziom: przykrywa drugie trzonowce mleczne", "—"],
          ["Aktywacja", "podkładanie masy szybko polimeryzującej", "termoplastycznie: woda 60–80 °C → formowanie palcami → strumień zimnej wody"]],
    foot="Obie mogą dostać zaporę (drucianą lub akrylową) dla języka — usuwaną w miarę zmniejszania się szpary niedogryzowej.")

add("compare", accent="green", kicker="7.1.2",
    title="Trainery — prefabrykat zamiast pracowni",
    lead="Standardowe aparaty z tworzyw elastycznych. Kanały na zęby obu łuków, elastyczne wały nagryzowe, skrzydełka odsuwające tkanki miękkie (zapora językowa + zderzak wargowy). Wymuszają pozycję siekaczy „brzeg na brzeg”.",
    cols=[("ZA", "green", ["nie wymagają pracowni technicznej — zero czasu na wykonanie",
                           "brak łuków, sprężyn i pelot → nic się nie łamie, brak reparacji",
                           "wymiana uzębienia i słaba współpraca nie psują dopasowania",
                           "brak śrub → pacjent nic nie aktywuje",
                           "EMG: istotny wzrost napięcia mięśnia okrężnego ust",
                           "cefalometria: ↓ kąta ANB, ↓ nagryzu poziomego"]),
          ("PRZECIW", "red", ["większy dyskomfort niż przy aparacie indywidualnym",
                              "silniejsze uczucie nacisku na zęby",
                              "większa wrażliwość zębów na nagryzanie",
                              "wyraźniejsze upośledzenie mowy niż przy aktywatorze",
                              "PRZECIWWSKAZANIE: przeszkody w drogach oddechowych — polipy, obrzęk alergiczny, skrzywiona przegroda"])],
    foot="Odmiany: T4K (for kids) · T4B (for braces — równolegle z aparatem stałym) · T4A (for alignment — elementy o działaniu łuku ortodontycznego).")

add("compare", accent="violet", kicker="7.1.3 vs 7.1.4",
    title="Płytka podniebienna: wał prosty czy skośny?",
    lead="Ta sama płyta akrylowa. O wskazaniu decyduje kształt jednego wałka biegnącego od kła do kła.",
    cols=[("WAŁ PROSTY", "teal", ["WSKAZANIE: pogłębiony nagryz zębów siecznych",
                                  "biegnie od kła do kła, potem do brzegów siecznych",
                                  "HAMUJE wyrastanie siekaczy",
                                  "akryl przylega powyżej największej wypukłości zębów bocznych → POZWALA im wyrastać",
                                  "efekt: różnica wysokości niweluje głęboki nagryz"]),
          ("WAŁ SKOŚNY", "orange", ["WSKAZANIE: tyłozgryz z przechyleniem górnych siekaczy",
                                    "skierowany od tyłu do przodu i ku górze",
                                    "opiera się na guzkach podniebiennych zębów przednich",
                                    "dolne siekacze ześlizgują się do przodu → WYSUWA ŻUCHWĘ i wychyla górne siekacze",
                                    "siła nagryzu przemieszcza płytkę → konieczne klamry"])],
    foot="Oba aparaty: noszenie przez całą dobę poza posiłkami. W uzębieniu mieszanym retencja na klamrach na pierwsze stałe trzonowce.")

add("figure", accent="orange", kicker="7.1.5",
    title="Równia pochyła — fizyka w jednym kawałku akrylu",
    svg="rownia-45.svg",
    note="Catalan opisał metalową równię już w 1808 roku. Dziś: akryl, metodą pośrednią w laboratorium albo bezpośrednio w ustach.")

add("flow", accent="orange", kicker="7.1.5.1–7.1.5.3",
    title="Trzy równie — dobierasz do wieku i głębokości nagryzu",
    steps=[("NAKŁADKOWA", "uzębienie MLECZNE", "wady doprzednie z PŁYTKIM odwrotnym nagryzem pionowym. Akryl pokrywa korony WSZYSTKICH zębów dolnych; nakładka na zęby boczne zapobiega ich wydłużaniu (inaczej powikłanie: zgryz otwarty)."),
           ("SKRZYDEŁKOWA", "uzębienie MLECZNE", "wady doprzednie z GŁĘBSZYM odwrotnym nagryzem. Akryl pokrywa tylko dolne zęby przednie; dwa skrzydełka na ścianach językowych trzonowców zapewniają utrzymanie."),
           ("PROSTA", "uzębienie MIESZANE i STAŁE", "ruchoma albo STAŁA po zacementowaniu. Cementuje się na 1 do kilku tygodni — im płytszy nagryz, tym krócej, w obawie przed zgryzem otwartym.")],
    foot="Kontrola CO TYDZIEŃ: usuwanie akrylu z miejsc kontaktu z przyzębiem. Grubość akrylu przy przyzębiu nie może przekraczać 0,5 mm.")

add("photo", accent="red", kicker="7.1.6",
    title="Czepiec z procą bródkową",
    lead="Aparat ZEWNĄTRZUSTNY i CZYNNY — siłę wywiązują rozciągnięte gumy. Stosowany w przodozgryzach i zgryzach otwartych całkowitych, w uzębieniu mlecznym, mieszanym i stałym.",
    placeholder="Pacjent w czepcu z procą bródkową — widok z profilu, widoczny przebieg gum powyżej stawów skroniowo-żuchwowych",
    points=[("Budowa", "czepiec z taśm · część obejmująca bródkę (dawniej akryl, dziś zszyte płótno) · gumy z pętelkami na guzikach"),
            ("Wariant rozbudowany", "4 gumy — dolne (kark) aktywne w przodozgryzach, górne (skronie) w zgryzach otwartych"),
            ("Korzyść", "zahamowanie doprzedniego wzrostu żuchwy i utrzymanie jej w pozycji dotylnej"),
            ("RYZYKO", "cofane głowy żuchwy uszkadzają staw → DYSKOPATIA z doprzednim przemieszczeniem krążka. Czas krótki, siły niewielkie!")])

add("quiz", accent="teal", kicker="SPRAWDŹ SIĘ · 1",
    question="U 6-letniego dziecka rozpoznano przodozgryz z odwrotnym nagryzem pionowym wynoszącym 1 mm. Test cofania żuchwy dodatni, w łuku górnym brak stłoczeń. Które postępowanie jest NAJMNIEJ właściwe?",
    options=[("A", "Zastosowanie równi pochyłej nakładkowej"),
             ("B", "Zastosowanie równi pochyłej prostej cementowanej na kilka tygodni"),
             ("C", "Zastosowanie aktywatora w zgryzie konstrukcyjnym z maksymalnym cofnięciem żuchwy"),
             ("D", "Zastosowanie czepca z procą bródkową jako aparatu wspomagającego"),
             ("E", "Szlifowanie zębów mlecznych z mioterapią")])

add("answer", accent="teal", correct="B",
    title="Odpowiedź: B",
    explanation="Równię pochyłą stosuje się przy odwrotnym nagryzie pionowym PRZEKRACZAJĄCYM 2 mm. Równia zawsze doprowadza do spłycenia nagryzu — przy nagryzie 1 mm ryzykujesz wytworzenie zgryzu otwartego. Im płytszy nagryz, tym krócej wolno ją stosować; przy 1 mm w ogóle nie jest to metoda z wyboru.",
    distractors=[("A", "Równia nakładkowa jest przeznaczona właśnie do PŁYTKIEGO odwrotnego nagryzu w uzębieniu mlecznym — kusi, ale w pytaniu chodzi o „najmniej właściwe”, a nakładka na zęby boczne dodatkowo zabezpiecza przed zgryzem otwartym."),
                 ("C", "Dodatni test cofania to warunek leczenia aktywatorem w przodozgryzie — postępowanie prawidłowe."),
                 ("D", "Proca bródkowa figuruje w źródle jako aparat wspomagający mioterapię i szlifowanie zębów mlecznych."),
                 ("E", "Szlifowanie zębów mlecznych i mioterapia to standardowe postępowanie w tym wieku.")])

# ═══════════════════════════════════════════════════ 7.2
add("chapter", accent="violet", num="7.2",
    title="Aparaty czynnościowe",
    items=["Aktywator Andresena i technika zgryzu konstrukcyjnego", "Otwarte aktywatory Klammta",
           "Bionatory Baltersa — trzy typy", "Wunderer · Metzelder · Ostrowski · Lehman",
           "Regulatory funkcji Fränkla Fr I–IV"],
    foot="Wspólny mianownik: siłę wytwarzają MIĘŚNIE pacjenta, a aparat jest tylko pośrednikiem.")

add("bignumber", accent="violet", kicker="POCZĄTEK ERY LECZENIA CZYNNOŚCIOWEGO",
    value="1927", label="Andresen opisuje aparat blokowy",
    body="Pierwszy aparat blokowy opisał jednak ROBIN w 1902 roku — bez elementów drucianych, ze śrubą na podniebieniu do adaptacyjnego poszerzania łuków. Andresen w 1927 r. przedstawił swój blok ze zgryzu konstrukcyjnego, z łukiem wargowym, początkowo do leczenia RETENCYJNEGO. Dopiero wersja lecznicza, nazwana AKTYWATOREM, otworzyła nową erę.",
    side=[("1902", "Robin — pierwszy aparat blokowy"), ("1927", "Andresen — wersja retencyjna"),
          ("potem", "Andresen — wersja lecznicza = aktywator")])

add("figure", accent="violet", kicker="7.2.1",
    title="Aktywator Andresena — anatomia aparatu",
    svg="aktywator-budowa.svg",
    note="Najbardziej fizjologiczny sposób leczenia: przebudowa powstaje dzięki mięśniom pacjenta, więc zwykle NIE WYMAGA leczenia retencyjnego.")

add("figure", accent="orange", kicker="7.2.1 · TECHNIKA",
    title="Zgryz konstrukcyjny — serce leczenia czynnościowego",
    svg="zgryz-konstrukcyjny.svg",
    note="Zakres wysunięcia żuchwy w pierwszym etapie: wg jednych autorów nie więcej niż 4 mm, wg innych do 7 mm.")

add("flow", accent="violet", kicker="7.2.1 · MECHANIKA",
    title="Płaszczyzny prowadzące — rzeźbisz akryl, sterujesz zębem",
    steps=[("CHCESZ COFAĆ ZĄB BOCZNY", "usuń akryl", "od TYLNEJ podniebiennej strony zęba — zwalniasz mu drogę do tyłu"),
           ("CHCESZ PRZESUWAĆ DO PRZODU", "usuń akryl", "od PRZEDNIEJ podniebiennej strony zęba"),
           ("CHCESZ SKRACAĆ ZĄB", "dodaj akryl", "pokryj powierzchnie żujące lub brzegi sieczne, resztę zębów uwolnij"),
           ("CHCESZ WYDŁUŻAĆ ZĄB BOCZNY", "zostaw tylko rąbek", "akryl przylega wyłącznie wzdłuż brzegu dziąsłowego, reszta korony wolna")],
    foot="Płaszczyzny prowadzące odnawia się masą szybko polimeryzującą zazwyczaj co CZTERY MIESIĄCE. Wizyty kontrolne: co 6 tygodni. Noszenie: 14 h efektywnego leczenia na dobę.")

add("table", accent="violet", kicker="7.2.1.1",
    title="Aktywator w pięciu wadach — ściąga do zgryzu konstrukcyjnego",
    headers=["WADA", "ZGRYZ KONSTRUKCYJNY", "ŁUK WARGOWY", "AKRYL / DETAL"],
    rows=[["Tyłozgryz", "oddalenie + wysunięcie zależne od rysów twarzy;\nw tyłożuchwiu czynnościowym dominuje WYSUNIĘCIE,\nw tyłozgryzie całkowitym — ODDALENIE", "GÓRNY", "przechylanie → łuk przy brzegu siecznym;\ncofanie → łuk przy szyjkach;\nczapeczki akrylowe na wydłużone dolne siekacze"],
          ["Przodozgryz", "MAKSYMALNE cofnięcie żuchwy;\nwysokość ≥ 4 mm na trzonowcach i o 1–2 mm większa\nniż odwrotny nagryz pionowy", "DOLNY", "test cofania musi być DODATNI;\ndoprzednia rozbudowa szczęki omegami\n(nie przy wychylonych siekaczach górnych)"],
          ["Zgryz otwarty", "mniejsze oddalenie, ale zawsze > szpara spoczynkowa", "GÓRNY", "akryl POKRYWA powierzchnie żujące zębów\ndochodzących do płaszczyzny zwarcia,\nUWALNIA te, które nie dochodzą"],
          ["Zgryz głęboki całkowity", "relatywnie WYSOKI — czasem do 10 mm\n(szpara spoczynkowa bywa 8 mm)", "GÓRNY", "zęby boczne uwolnione → wyrastają;\nczapeczka akrylowa na dolne siekacze → skracanie"],
          ["Protruzja dwuszczękowa", "oddalenie + nieznaczne wysunięcie kompensujące cofnięcie", "GÓRNY i DOLNY", "akryl nie przylega do zębów przednich\nani okolicy korzeniowej; śruba na podniebieniu"]])

add("compare", accent="teal", kicker="7.2.2 vs 7.2.3",
    title="Klammt vs Balters — dwie drogi odchudzania aktywatora",
    lead="Obaj autorzy zauważyli ten sam problem: klasyczny aktywator jest duży, przeszkadza w mówieniu i w oddychaniu. Rozwiązali go inaczej.",
    cols=[("OTWARTY AKTYWATOR KLAMMTA", "teal",
           ["usunięty akryl z PRZEDNIEJ części łuków → łatwiej mówić i w razie potrzeby oddychać ustami",
            "dwa łuki wargowe z drutu 0,9 mm do drugich przedtrzonowców + śruba",
            "ŁUKI PROTRUZJNE naciskają na guzki siekaczy — skracają je albo (przez zmianę miejsca nacisku) wysuwają",
            "wersja elastyczna: dwa skrzydełka + łuk podniebienny z drutu 1,2 mm otwarty z przodu",
            "najskuteczniejszy w uzębieniu mieszanym i wczesnym stałym; noszony całą dobę"]),
          ("BIONATOR BALTERSA (1960)", "violet",
           ["punkt wyjścia to „hipokinetoza” — najpierw wyrównać ogólną dynamikę organizmu i przywrócić nosowy tor oddychania",
            "TYP PODSTAWOWY — tyłozgryzy, zwężenia, zgryzy krzyżowe; łuk językowy 1,2 mm z pętlą OTWARTĄ Z PRZODU obniża i wysuwa język",
            "BIONATOR ZASŁONOWY — zgryzy otwarte; boczne powierzchnie nagryzowe, osłona akrylowa, niższy łuk wargowy wzdłuż szpary niedogryzowej",
            "BIONATOR ODWROTNY — przodozgryzy; pętla łuku językowego OTWARTA Z TYŁU, nacisk języka na przednie podniebienie",
            "Balters zaleca CZĘSTE MÓWIENIE w aparacie"])])

add("table", accent="gold", kicker="7.2.4–7.2.7",
    title="Cztery aparaty nazwiskowe — minimum, które musi zostać w głowie",
    headers=["APARAT", "ROK / AUTOR", "PRZEZNACZENIE", "CECHA ROZPOZNAWCZA"],
    rows=[["Wunderer", "1948, współpracownik Andresena", "przodożuchwie", "blok PRZECIĘTY wzdłuż płaszczyzny zgryzu + śruba Fischera-Wunera;\ndziś rzadko — zajmował miejsce dla końca języka"],
          ["Metzelder", "modyfikacja aktywatora", "tyłozgryz ze stłoczeniem dolnych siekaczy", "ODSŁONIĘTE PODNIEBIENIE; śruba zawsze ZA dolnymi siekaczami;\ndwa skrzydełka z płyty dolnej opierają się na zębach górnych"],
          ["Ostrowskiego", "modyfikacja aktywatora", "ZGRYZ PRZEWIESZONY", "boczna pętla z drutu 0,7 mm naciska od policzka;\nakryl usunięty od podniebiennej; przy zachodzeniu > 2 mm konieczne\nstałe podniesienie zwarcia (glasjonomer / kompozyt / korona)"],
          ["Lehmana", "1984", "klasa II/1 z dużym nagryzem poziomym i pionowym,\nprawidłowy łuk dolny bez wychylenia siekaczy", "TRZY CZĘŚCI: płyta górna + pelota żuchwowa + dwie sprężyny 1,1–1,2 mm;\nrurki do wyciągu zewnątrzustnego; 14 h/dobę"]],
    foot="Najlepszy moment dla aparatu Lehmana: późne uzębienie mieszane i wczesne stałe — skok wzrostowy.")

add("figure", accent="teal", kicker="7.2.8",
    title="Regulatory funkcji Fränkla",
    svg="frankel-przekroj.svg",
    note="Tarcze odsunięte od zębów i wyrostków o 2 mm. Pociąganie okostnej w sklepieniach przedsionka ma — wg Fränkla — rozbudowywać BAZY APIKALNE szczęk.")

add("split", accent="teal", kicker="7.2.8 · SZCZEGÓŁY",
    title="Fränkel — z czego to jest zbudowane",
    svg=None,
    lead="Poza dwiema tarczami przedsionkowymi aparat zawiera komplet elementów drucianych. Grubości drutów lubią wracać w pytaniach.",
    points=[("Peloty wargowe", "odsuwają wargę dolną (Fr I) lub górną (Fr III) — umożliwiają doprzedni wzrost odpowiedniej szczęki"),
            ("Łuk podniebienny", "drut 1,0–1,1 mm; w Fr I tworzy pętlę pośrodku podniebienia, której aktywacja rozsuwa tarcze"),
            ("Łuk językowy", "drut 0,8 mm — dwie pętle zmuszają do trzymania żuchwy w pozycji doprzedniej; cofnięcie boli, odruch wysuwa"),
            ("Łuki protruzjne", "drut 0,6–0,7 mm (z tarczy językowej: 0,5–0,6 mm)"),
            ("Ciernie druciane", "na powierzchniach żucia pierwszych trzonowców górnych — chronią przed obrotem tylnej części aparatu do góry"),
            ("Klamry na kły górne", "stabilizacja + korekta pozycji kłów")],
    foot="Fränkl zaleca noszenie 24 h/dobę poza jedzeniem i oczyszczaniem — po kilkudniowej adaptacji.")

add("trap", accent="red", kicker="PUŁAPKA NR 2",
    title="Fränkel: świetny mechanizm, wysoka cena wejścia",
    body="Niski zgryz konstrukcyjny i przeniesienie masy do przedsionka sprawiają, że pacjent adaptuje się łatwo — mówi i połyka w aparacie. Ale…",
    items=[("TRUDNE WYKONANIE", "Aparat jest skomplikowany technicznie i trudny w REPARACJI. To nie jest konstrukcja dla początkującej pracowni."),
           ("WYMAGA DYSCYPLINY", "Osiągnięcie pozytywnych wyników wymaga BARDZO DUŻEGO zdyscyplinowania pacjenta — 24 h/dobę."),
           ("MECHANIZM ≠ MAGIA", "Rozbudowa baz apikalnych przez pociąganie okostnej to koncepcja Fränkla; tam, gdzie nie jest potrzebna, tarcze celowo PRZYLEGAJĄ do podłoża dla lepszej stabilizacji.")],
    foot="Zapamiętaj kontrast: aktywator wypełnia jamę ustną, Fränkel ją opróżnia i wypełnia przedsionek.")

add("mnemonic", accent="violet", kicker="SKOJARZENIE",
    title="Fr I–IV bez wkuwania",
    lead="Numeracja Fränkla idzie „od najczęstszego do najrzadszego” problemu przednio-tylnego, a czwórka to worek na wady pionowe.",
    items=[("Fr I", "„I jak Iniciacja”", "zwężenia + tyłozgryzy z I lub II klasą (podgrupa 1) — wersja bazowa, od której wszystko się wywodzi"),
           ("Fr II", "„II jak dwa problemy naraz”", "tyłozgryzy z PRZECHYLENIEM siekaczy lub z NADZGRYZEM — różni się protruzjnymi łukami górnymi 0,6–0,7 mm i łukiem podniebiennym BEZ pętli"),
           ("Fr III", "„III jak III klasa”", "przodozgryzy — dolny łuk wargowy, GÓRNE peloty wargowe, górne sprężyny protruzjne"),
           ("Fr IV", "„IV jak w pionie”", "zgryzy otwarte i protruzja dwuszczękowa — cztery okluzyjne ciernie stabilizują aparat PIONOWO")],
    foot="Klucz: peloty zawsze odsuwają wargę po stronie tej szczęki, którą chcesz rozbudować doprzednio.")

# ═══════════════════════════════════════════════════ 7.3
add("chapter", accent="green", num="7.3",
    title="Aparaty sprężynowe\n(elastyczne)",
    items=["Aparaty Bimlera — typy A, B, C", "Kinetor Stockfischa", "Aparaty Karłowskiej — typy A i B"],
    foot="Schwarz nazwał leczenie tymi aparatami DYNAMICZNO-CZYNNOŚCIOWYM.")

add("split", accent="green", kicker="7.3 · IDEA",
    title="Co odróżnia sprężynowy od aktywatora",
    svg=None,
    lead="Też opierają się na zgryzie konstrukcyjnym. Ale górną i dolną część łączy SPRĘŻYSTY DRUT, a nie sztywny blok akrylu.",
    points=[("Większy zakres ruchów żuchwy", "wykorzystujesz pracę WSZYSTKICH mięśni, nie tylko tych, które reagują na jedno wymuszone położenie"),
            ("Małe rozmiary", "w porównaniu z aktywatorem — łatwiejsza adaptacja"),
            ("Sprężystość jako bodziec", "dostarcza zakończeniom czuciowym jamy ustnej podniet wywołujących MIMOWOLNE ruchy nagryzania"),
            ("Wada nr 1", "druty łatwo PĘKAJĄ i odkształcają się — reparacje i wymiany są częste"),
            ("Ograniczenie kliniczne", "wielu autorów: nadają się głównie do wad NIEPOWIKŁANYCH innymi nieprawidłowościami")],
    foot="Pierwsze aparaty Bimlera przedstawiono na zjeździe ortopedów szczękowych w 1949 roku.")

add("table", accent="green", kicker="7.3.1–7.3.3",
    title="Trzy rodziny aparatów sprężynowych",
    headers=["APARAT", "TYPY", "PRZEZNACZENIE", "MECHANIZM / DETAL"],
    rows=[["Bimlera", "A · B · C", "A — tyłozgryzy\nB — zgryzy głębokie z zachowaną I klasą trzonowcową\nC — przodozgryzy", "„zestawiaj elementy jak receptę”;\naktywacja przez przeginanie TYLNYCH PĘTLI\nłączących obie części — ostrożnie, drut się męczy"],
          ["Kinetor Stockfischa (1953)", "—", "różne wady, zależnie od doboru elementów", "płyty połączone szerokimi pętlami z drutu 1 mm,\n2 mm od zębów bocznych; z płyty dolnej wychodzą\npoziome pętle z GUMOWYMI WĘŻYKAMI pobudzającymi\ndo nagryzania. Masywny — trudniejsza adaptacja, utrudnia mowę"],
          ["Karłowskiej (1959)", "A · B", "A — tyłozgryz i tyłożuchwie\nB — przodozgryz i przodożuchwie", "płyty połączone dwiema sprężynami w kształcie SINUSOIDY,\nnachylonymi ~40° do płaszczyzny zgryzu;\nA: od przodu-dołu ku tyłowi-górze → ćwiczy WYSUWANIE\nB: sprężyny odwrotnie → ćwiczy COFANIE żuchwy"]],
    foot="Mechanika Karłowskiej: ściśnięta sprężyna daje siłę F (prawo Hooke’a) rozkładającą się na F1 — dociskającą aparat do podłoża — i F2, działającą w szczęce doprzednio, a w żuchwie cofająco.")

# ═══════════════════════════════════════════════════ 7.4
add("chapter", accent="orange", num="7.4",
    title="Aparaty mechaniczne",
    items=["Płyta aktywna Schwarza", "Krótka płyta aktywna dolna", "Płyta górna z łukiem zstępującym",
           "Aparat Crozata", "Podwójne płyty i Twin Block", "Śruby ortodontyczne"],
    foot="Tu siła pochodzi z materiału aparatu — śruby, drutu, sprężyny.")

add("split", accent="orange", kicker="7.4.1",
    title="Płyta aktywna Schwarza — elementy",
    svg=None,
    lead="Udoskonalona płytka Norda (1929). Najczęściej stosowany aparat ruchomy w ogóle: łatwy w adaptacji, nie utrudnia higieny.",
    points=[("KLAMRA GROTOWA — znak firmowy Schwarza", "drut 0,7 mm; groty wchodzą w podcięte przestrzenie międzyzębowe. Liczba grotów w klamrze: 1–3, najczęściej DWA."),
            ("Półgroty", "gdy planujesz przesuwanie zębów bocznych — wygięciem skierowane w stronę przesuwanych zębów"),
            ("Klamry Adamsa", "w uzębieniu mieszanym: 0,7 mm na zęby stałe, 0,6 mm na mleczne (i na kły stałe, gdy trzeba)"),
            ("Łuk wargowy", "drut 0,6 lub 0,7 mm — przy brzegu siecznym = przechylanie; przy dziąśle = cofanie (ale nie urażaj brodawek)"),
            ("Sprężyny", "omegi zamknięte (oba końce w akrylu) 0,5–0,6 mm; sprężyny otwarte, tzw. międzyzębowe, 0,5–0,7 mm do pojedynczych zębów"),
            ("UWAGA na łuk bierny", "każde rozkręcenie śruby AKTYWUJE łuk wargowy i zwiększa nacisk na zęby przednie")])

add("figure", accent="orange", kicker="7.4.6",
    title="Śruba ortodontyczna — liczby, które trzeba znać",
    svg="sruba-fischera.svg",
    note="Śruba działa z JEDNAKOWĄ siłą w obu kierunkach. Chcesz większego nacisku na jedną powierzchnię? Zrób ją MNIEJSZĄ od tej, w której zatopiona jest druga część śruby.")

add("compare", accent="violet", kicker="7.4.1 · WAŁY NAGRYZOWE",
    title="Dodaj wał — i płyta Schwarza staje się mechaniczno-czynnościowa",
    lead="Trzy kształty wału, trzy różne zadania. Wał zmienia klasyfikację aparatu, bo zaczyna wykorzystywać siłę nagryzu.",
    cols=[("WAŁY BOCZNE", "teal", ["pokrywają powierzchnie żucia przedtrzonowców i trzonowców GÓRNYCH",
                                   "cel 1: rozklinowanie guzków w leczeniu zgryzów krzyżowych",
                                   "cel 2: skracanie zębów bocznych w leczeniu zgryzów otwartych"]),
          ("WAŁ PROSTY", "orange", ["biegnie od kła do kła, sięga brzegów siecznych",
                                    "rozklinowuje łuki zębowe",
                                    "SKRACA dolne zęby sieczne"]),
          ("WAŁ SKOŚNY", "violet", ["najczęściej stosowany — od linii kłów ukosem do guzków górnych zębów przednich",
                                    "SPŁYCA nagryz sieczny",
                                    "CHRONI PRZED COFNIĘCIEM ŻUCHWY",
                                    "Hotz: modeluj bezpośrednio w ustach pacjenta"])],
    foot="ZASADA BEZPIECZEŃSTWA: lecząc płytą górną zwężenie szczęki z NAJMNIEJSZĄ NAWET tendencją do tyłozgryzu — zawsze wykonaj przedni skośny wał nagryzowy.")

add("trap", accent="red", kicker="PUŁAPKA NR 3",
    title="Płyta dolna Schwarza — „wyniki iluzoryczne”",
    body="Klasyczna płyta dolna do rozbudowy dolnego łuku po prostu nie działa tak, jak się wydaje. Hotz, Weise i Burwikow są zgodni.",
    items=[("DLACZEGO NIE DZIAŁA", "Długie ramiona dźwigni działające na śrubę odkształcają aparat, a nieraz go łamią. Po zlikwidowaniu podcieni kontakt aparatu z polem naciskanym redukuje się do wąskiego paska."),
           ("PRÓBY RATUNKU", "Dwie śruby w bocznych odcinkach paraboli, śruby kabłąkowe, śruby na wygiętych drucianych wodzidłach — półśrodki."),
           ("ROZWIĄZANIE — Karłowska, 1980", "KRÓTKA PŁYTA AKTYWNA DOLNA: ramiona skrócone do przedniej ściany pierwszych trzonowców, BEZ łuku wargowego (nie hamuje śruby), utrzymanie na 4 klamrach Adamsa. Nie odkształca się, nie pęka, nie przeszkadza w mówieniu.")],
    foot="U starszych pacjentów: lepiej rozkręcać 2× w tygodniu po 1/8 skoku (45°) niż raz po 1/4. Wskazania krótkiej płyty: tyłozgryz częściowy ze stłoczeniem dolnych siekaczy, zgryz przewieszony ze zwężenia łuku dolnego.")

add("compare", accent="teal", kicker="7.4.3 · 7.4.4",
    title="Dwa aparaty niszowe, o które i tak zapytają",
    cols=[("PŁYTA GÓRNA Z ŁUKIEM ZSTĘPUJĄCYM", "teal",
           ["WSKAZANIE: zgryz krzyżowy przedni lub przodozgryz częściowy z PŁYTKIM nagryzem siecznym",
            "szczególnie wtedy, gdy po leczeniu równią uzyskano UJEMNY nagryz na zębach wychylanych",
            "łuk wychodzi między kłem a siekaczem bocznym, tworzy ciasną pętlę i schodzi w dół",
            "zagina się w POŁOWIE WYSOKOŚCI dolnych zębów przednich ustawionych w zgryzie prostym",
            "łuk chroni aparat przed spadaniem podczas nagryzu — to jego przewaga nad podobnym aparatem Bimlera",
            "korzystne równoczesne wały nagryzowe boczne"]),
          ("APARAT CROZATA (1919)", "gold",
           ["zbudowany z LUTOWANYCH stalowych drutów — pierwotnie ze złotoplatyny",
            "Crozat, podobnie jak Angle, był PRZECIWNIKIEM usuwania zębów",
            "łuk podniebienny/językowy 1,3 mm · ramiona językowe 1,0 mm · zmodyfikowane klamry Jacksona 0,7 mm",
            "pazur z drutu 1,0 mm na powierzchni żucia szóstek zapobiega uciskowi aparatu na przyzębie",
            "z dodatkowymi elementami leczy prawie wszystkie wady POZA zgryzem otwartym",
            "trudny technicznie i trudny do aktywacji — tylko dla doświadczonych"])])

add("table", accent="violet", kicker="7.4.5",
    title="Podwójne płyty (PPW) i Twin Block — mechaniczno-czynnościowe",
    headers=["", "PPW wg SCHWARZA / MÜLLERA / SANDERA", "TWIN BLOCK (Clark, lata 80.)"],
    rows=[["Zasada", "dwie płyty prowadzone WODZIDŁAMI do pożądanej pozycji żuchwy", "dwa bloki na wysokości powierzchni żujących,\nkontaktujące się skośną powierzchnią prowadzącą"],
          ["Kąt prowadzenia", "wodzidła i płaszczyzny nachylone 60–70° do płaszczyzny okluzji (Sander)", "powierzchnia skośna dolna nachylona 70° do płaszczyzny zgryzu"],
          ["Utrzymanie", "MINIMUM 4 elementy: 2 klamry na trzonowcach + 2 na przedtrzonowcach.\nStosować, gdy wymiana w strefach podparcia jest już (prawie) zakończona", "klamry Adamsa na pierwszych przedtrzonowcach\n+ pierwotnie klamry kulkowe między siekaczami"],
          ["Zgryz konstrukcyjny", "wysunięcie maks. o szerokość przedtrzonowca (do 7 mm);\nkły do 2 mm w okluzji mezjalnej; siekacze brzeg na brzeg;\nlinie pośrodkowe zgodne (korekta ok. 2 mm, w tym 1 mm przekorygowania)", "siekacze brzegami siecznymi, OJ nie przekracza 6–7 mm;\nrozklinowanie 2 mm na siekaczach\ni 5–7 mm na przedtrzonowcach"],
          ["Noszenie", "pierwszy tydzień tylko w dzień, potem 12–14 h/dobę", "CAŁODOBOWO — by wykorzystać siły żucia"],
          ["Czas / retencja", "okres retencji RÓWNY okresowi leczenia aktywnego", "korekta strzałkowa ~6 mies., pionowa ~9 mies.;\nśredni czas leczenia 8–16 miesięcy"]],
    foot="Baccetti i wsp. (2000): największe zmiany szkieletowe — przyrost trzonu (Go-Pg), gałęzi (Co-Go) i całkowitej długości żuchwy (Co-Pg) — gdy leczenie zaczyna się W SZCZYCIE lub krótko po szczycie wzrostu pokwitaniowego.")

add("list", accent="orange", kicker="7.4.6",
    title="Katalog śrub — po co komu tyle rodzajów",
    lead="Śruba to gwintowany trzpień + wodzidła + obudowa. Gwint może być trójkątny, trapezowy lub okrągły; prawy lub lewy. W śrubie Fischera („rzymskiej”) z jednej strony jest prawy, z drugiej lewy — stąd równomierne rozsuwanie.",
    items=[("Bertoniego", "trójkierunkowe — poszerzenie szczęki w TRZECH kierunkach"),
           ("Beuchelspacher", "wielosekcyjne — do płyt dolnych przy stłoczeniach siekaczy, jeżeli nie ma ich protruzji"),
           ("Wachlarzowa (Przyłipiaka)", "jedno- lub dwuelementowa; rozbudowa PRZEDNIEJ, rzadziej tylnej części łuku"),
           ("Zawiasowa", "do wychylania przechylonych dojęzykowo dolnych trzonowców"),
           ("Teleskopowa", "dla pojedynczych zębów — łączy działanie sprężyny i śruby → siła CIĄGŁA"),
           ("Z „pamięcią”", "rozwinięcie teleskopowej: sprężyna ze stali zastąpiona drutem SUPERSPRĘŻYSTYM → stała siła w granicach biologicznej odporności")],
    foot="Skok gwintu podaje producent; najczęściej 0,3–0,9 mm. Długość gwintu określa maksymalne rozkręcenie.")

# ═══════════════════════════════════════════════════ 7.5
add("chapter", accent="teal", num="7.5",
    title="Aparaty stałe czynnościowe",
    items=["Aparat Herbsta i jego modyfikacje", "Stała płaszczyzna nagryzowa", "Korona z dolewaną płaszczyzną kierunkową"],
    foot="Zaleta wspólna: działają 24 h/dobę i nie zależą od współpracy pacjenta.")

add("figure", accent="teal", kicker="7.5.1",
    title="Aparat Herbsta",
    svg="herbst-teleskop.svg",
    note="Nie ma żadnych dowodów na uszkadzający wpływ aparatu na staw skroniowo-żuchwowy. Zaburzenia czynnościowe są rzadkie i występują głównie w pierwszych trzech miesiącach.")

add("compare", accent="violet", kicker="7.5.2 vs 7.5.3",
    title="Dwa aparaty na siłę nagryzu",
    lead="W obu elementem czynnym jest po prostu to, że pacjent zagryza. Różni je to, co robią z tą siłą.",
    cols=[("STAŁA PŁASZCZYZNA NAGRYZOWA (Karłowska, 1973)", "teal",
           ["WSKAZANIE: NADZGRYZ we wczesnym uzębieniu stałym",
            "najlepszy moment: bezpośrednio po wyrznięciu stałych kłów",
            "PRZECIWWSKAZANIE: stłoczenia górnych zębów przednich — najpierw je wylecz",
            "budowa: stalowe korony na kły górne + przęsło w okolicy guzków siekaczy + akrylowa powierzchnia nagryzowa",
            "spłycenie nagryzu przez: wychylenie i nieznaczne wtłoczenie siekaczy + wydłużenie trzonowców",
            "EFEKT: 5–7 mm spłycenia w ciągu 3 MIESIĘCY",
            "potem płyta retencyjna ze skośnym wałem — 14 h/dobę przez ROK"]),
          ("KORONA Z DOLEWANĄ PŁASZCZYZNĄ (Kuligowski, 1967)", "orange",
           ["WSKAZANIE: zgryz przewieszony",
            "siła nagryzu WYCHYLA ząb dolny i PRZECHYLA górny",
            "równocześnie podnosi zwarcie → zapobiega mikronawrotom podczas jedzenia",
            "jako jedyny aparat tylko wtedy, gdy przewieszenie dotyczy POJEDYNCZEGO zęba stałego bez stłoczeń",
            "najczęściej używana jako element leczenia innym aparatem — wtedy trzeba wyciąć w nim łożysko",
            "płaszczyzna kierunkowa musi podchodzić pod ścianę językową zęba dolnego BEZ kontaktu z przyzębiem"])],
    foot="Zabezpiecz podniebienną stronę górnych siekaczy lakierem — oczyszczanie styku akrylu ze szkliwem jest trudne, a odwapnienia realne.")

add("quiz", accent="violet", kicker="SPRAWDŹ SIĘ · 2",
    question="14-letni pacjent z klasą II/1, retrognatyczną żuchwą, po szczycie wzrostu pokwitaniowego, z zakończoną wymianą w strefach podparcia. Rodzice deklarują bardzo słabą współpracę dziecka. Który aparat będzie najskuteczniejszy?",
    options=[("A", "Aktywator Andresena"),
             ("B", "Regulator funkcji Fränkla typu II"),
             ("C", "Aparat Herbsta"),
             ("D", "Aparat Lehmana z wyciągiem zewnątrzustnym"),
             ("E", "Trainer T4K")])

add("answer", accent="violet", correct="C",
    title="Odpowiedź: C",
    explanation="Aparat Herbsta jest STAŁY — działa 24 godziny na dobę niezależnie od woli pacjenta. Wskazanie główne to dokładnie klasa II/1 z retrognatyczną pozycją żuchwy, a najlepsze rezultaty daje w okresie maksimum wzrostu pokwitaniowego LUB KRÓTKO PO JEGO PRZEKROCZENIU. Warunek „zakończona wymiana w strefach podparcia” również jest spełniony. Czas leczenia: 6–8 miesięcy.",
    distractors=[("A", "Aktywator wymaga 14 h efektywnego noszenia na dobę — przy zadeklarowanej słabej współpracy to fikcja. (Świetnie sprawdzi się natomiast jako RETAINER po Herbście.)"),
                 ("B", "Fränkel wymaga BARDZO DUŻEGO zdyscyplinowania pacjenta — 24 h/dobę poza jedzeniem."),
                 ("D", "Lehman to aparat zdejmowany, 14 h/dobę, w tym część z wyciągiem zewnątrzustnym — jeszcze więcej współpracy."),
                 ("E", "Trainer jest przeznaczony do uzębienia MIESZANEGO i daje większy dyskomfort niż aktywator.")])

# ═══════════════════════════════════════════════════ 7.6
add("chapter", accent="violet", num="7.6",
    title="Biomechanika ruchu zębów",
    items=["Siła jako wektor — i co z tego wynika", "Centrum oporu i centrum rotacji",
           "Cztery kombinacje M/F", "Zakotwienie i III prawo Newtona",
           "Optymalne siły i cztery stopnie Schwarza", "Strefy nacisku i ciągnienia · resorpcja"],
    foot="Autor podrozdziału: Zygmunt Ziemba. To jest najbardziej „egzaminowa” część rozdziału.")

add("definition", accent="violet", kicker="7.6 · PODSTAWY",
    term="SIŁA",
    body="Oddziaływanie między ciałami, opisywane WEKTOREM. Ma punkt przyłożenia, wartość, kierunek i zwrot. W ortodoncji dochodzą jeszcze trzy rzeczy, o których fizyka nie mówi: CZAS DZIAŁANIA, DYSTANS i PUNKT PRZYŁOŻENIA.",
    formulas=[("1 N ≈ 100 g", "jednostką jest niuton, ale dla wygody liczymy w gramach"),
              ("F = Fx + Fy", "każdą siłę rozkładasz na składowe (reguła równoległoboku)"),
              ("Fx = F · cos α    Fy = F · sin α", "składowe decydują o skutkach ubocznych"),
              ("M = F · r · sin α  [N·m]", "moment siły: r = ramię działania, α = kąt między wektorem a ramieniem")],
    foot="Źródła siły w aparatach: sprężystość drutu · śruba · elastyczne gumki · MIĘŚNIE. Ząb nie ulegnie rotacji, gdy SUMA MOMENTÓW SIŁ wynosi zero.")

add("figure", accent="violet", kicker="7.6 · GEOMETRIA",
    title="Centrum oporu — gdzie ono właściwie jest",
    svg="centrum-oporu.svg",
    note="Położenie CR zmienia się nie tylko z anatomią zęba, ale też gdy rozpatrujesz GRUPĘ zębów jako jeden blok.")

add("figure", accent="orange", kicker="7.6 · KLUCZOWE",
    title="Cztery kombinacje M/F",
    svg="mf-ratio.svg",
    note="Bezpośrednie przyłożenie siły na poziomie środka ciężkości rzadko bywa możliwe — dlatego tork wprowadza się drutem CZWOROKĄTNYM w aparacie stałym.")

add("list", accent="teal", kicker="7.6 · RUCHY",
    title="Sześć ruchów zęba i kontakt, którego wymagają",
    lead="Reguła nadrzędna: efekt INTRUZYJNY lub EKSTRUZYJNY osiągniesz kontaktem JEDNOPUNKTOWYM. Kontrolowana rotacja i prowadzenie równoległe wymagają kontaktu DWUPUNKTOWEGO i pary sił.",
    items=[("TRANSLACJA", "równoległe przemieszczenie zęba — wymaga dodatkowego momentu prostującego, czyli kontaktu dwupunktowego"),
           ("EKSTRUZJA", "wzdłuż osi długiej w kierunku płaszczyzny zgryzu. Siła DOKŁADNIE na osi → czysta ekstruzja; siła obwodowo (prawie zawsze w aparatach stałych) → dodatkowo nachylenie"),
           ("INTRUZJA", "wzdłuż osi długiej w kierunku podstawy kostnej. Trudno uniknąć nachylenia, szczególnie w obrębie siekaczy"),
           ("PRZECHYLENIE / WYCHYLENIE", "oś podłużna przed i po leczeniu tworzy kąt; oś obrotu znajduje się W KORZENIU"),
           ("TORK (torque)", "przemieszczenie KORZENIA względem korony w kierunku policzkowo-językowym. Wymaga kontaktu DWUPUNKTOWEGO"),
           ("ROTACJA", "obrót wokół osi długiej. Bez przeciwmomentu każda siła obok CR wywołuje ruch obrotowy")],
    foot="Prowadzenie równoległe może przebiegać dwuetapowo: najpierw nachyla się KORONA (kontakt jednopunktowy), potem prostuje KORZEŃ (kontakt dwupunktowy).")

add("figure", accent="teal", kicker="7.6 · DAWKOWANIE",
    title="Cztery stopnie działania biologicznego",
    svg="schwarz-stopnie.svg",
    note="Siła ciągła = aparaty stałe. Siła przerywana (fazy obciążenia i odpoczynku) = aparaty czynnościowe; przy sile przerywanej dochodzi do OPÓŹNIONEJ przebudowy.")

add("figure", accent="green", kicker="7.6 · TABELA SIŁ",
    title="Optymalne siły — liczby do wykucia",
    svg="sily-optymalne.svg",
    note="Ogólna granica: siły nie powinny przekraczać 50 g na 1 cm² powierzchni korzenia. Siła przyłożona na ząb musi być WIĘKSZA od siły tarcia, żeby w ogóle doszło do przemieszczenia.")

add("figure", accent="red", kicker="7.6 · BIOLOGIA",
    title="Co dzieje się w ozębnej",
    svg="strefy-nacisku.svg",
    note="Lecznicze przesuwanie i fizjologiczna „wędrówka” zębów mają tę samą podstawę: odnowa kości (osteoklasty, osteoblasty, osteocyty), przemiana ozębnej i apozycyjny przyrost cementu korzeniowego.")

add("figure", accent="orange", kicker="7.6 · CZAS",
    title="Resorpcja bezpośrednia vs pośrednia",
    svg="resorpcja-os-czasu.svg",
    note="Melsen: proces zachodzący przy rozciągnięciu włókien ozębnej to REMODELOWANIE kości zębodołu; remodelowanie bezpośrednie = sterylny stan zapalny usuwający niedotlenioną kość.")

add("list", accent="violet", kicker="7.6 · ZAKOTWIENIE",
    title="Zakotwienie — czyli III prawo Newtona w ustach",
    lead="Przy każdej sile działa równocześnie siła tej samej wielkości, przeciwnie skierowana. Zakotwienie to OPÓR stawiany przez ząb, grupę zębów, jednostkę anatomiczną lub kotwicę przeciw przesunięciu, gdy zostają włączone jako nośnik siły poruszającej inne zęby.",
    items=[("WZAJEMNE", "opór jednostki kotwiącej JEST IDENTYCZNY z oporem jednostki przesuwanej — np. zamykanie diastemy"),
           ("STACJONARNE", "jednostka kotwiąca stawia WIELKI opór jednostce przesuwanej"),
           ("Podziały dodatkowe", "wewnątrz- i zewnątrzustne · jedno- i międzyszczękowe · maksymalne, umiarkowane, minimalne"),
           ("Zakotwienie maksymalne ZĘBOWE", "przykład ekstremalny: ząb w ANKYLOZIE"),
           ("Zakotwienie maksymalne POZAZĘBOWE", "implant, miniśruba, miniimplant ortodontyczny — przeniesienie sił reakcji na połączenie elementu kotwiącego z kością")],
    foot="Tarcie to siła oporu przeszkadzająca ruchowi zęba; zależy od siły nacisku i współczynnika tarcia, czyli od właściwości powierzchni trących.")

# ═══════════════════════════════════════════════════ 7.7
add("chapter", accent="gold", num="7.7",
    title="Miniimplanty ortodontyczne",
    items=["Po co — problem zakotwienia maksymalnego", "Charakterystyka i klasyfikacja", "Wskazania i zasady umieszczania"],
    foot="Autor: Zygmunt Ziemba. Synonimy w piśmiennictwie: ortoimplant · MIA · TAD · mikroimplant · miniśruba.")

add("split", accent="gold", kicker="7.7 · CHARAKTERYSTYKA",
    title="Sześć cech, które zrobiły miniimplantom karierę",
    svg=None,
    lead="Problem: u dorosłych z brakami w strefach podparcia albo zredukowanym przyzębiem trudno o zakotwienie maksymalne — takie, w którym zespół kotwiący NIE ULEGA żadnemu przemieszczeniu.",
    points=[("Biokompatybilny materiał", "stal chirurgiczna, stop tytanowo-wanadowy, stopy tytanu"),
            ("Małe wymiary", "duża swoboda umiejscowienia w szczęce i żuchwie"),
            ("Łatwe wprowadzenie i usunięcie", "bez pozostawienia ubytku w tkance kostnej"),
            ("Prosta procedura", "nie wymaga skomplikowanych zabiegów chirurgicznych"),
            ("Natychmiastowe obciążenie", "brak konieczności czekania na osteointegrację"),
            ("Adaptowalność", "układ sił zakotwienia można zmienić wraz ze zmianą potrzeb leczenia")],
    foot="Zysk dodatkowy: skrócenie całkowitego czasu leczenia dzięki stałym i ciągłym siłom oraz kierunki sił nieosiągalne innymi metodami.")

add("table", accent="gold", kicker="7.7 · KLASYFIKACJA",
    title="Implanty ortodontyczne i sposoby ich wprowadzania",
    headers=["OSTEOINTEGRACYJNE — obciążenie PO osteointegracji", "NIEOSTEOINTEGRACYJNE — obciążenie NATYCHMIASTOWE"],
    rows=[["implanty podniebienne", "minipłytki"],
          ["implanty okolicy zatrzonowcowej", "miniimplanty, ortoimplanty"],
          ["onplanty", "miniśruby"],
          ["implanty ortodontyczne", "—"]],
    extra_title="TRZY METODY WPROWADZANIA",
    extra=[("Wstępne gwintowanie", "nawiercanie → gwintowanie → wkręcanie (większość implantów protetycznych)"),
           ("Samowkręcające", "większość miniimplantów ortodontycznych — jedno- lub dwuetapowo, z zaznaczeniem miejsca"),
           ("Samogwintujące", "zaznaczenie → nawiercenie → wprowadzenie; dwuetapowo przy bardzo grubej warstwie korowej")],
    foot="MIEJSCA: w szczęce — podniebienie, trzon w okolicy podjarzmowej, kolec nosowy przedni. W żuchwie — obszar zatrzonowcowy, wyrostek zębodołowy, spojenie żuchwy.")

add("list", accent="gold", kicker="7.7 · KLINIKA",
    title="Kiedy sięgasz po miniimplant",
    lead="Wspólny mianownik wskazań: brak tylnego zakotwienia albo potrzeba ruchu, którego nie da się wykonać bez punktu podparcia niezależnego od zębów.",
    items=[("Ruchy segmentu przedniego", "cofnięcie i/lub intruzja zębów przednich · retrakcja „en masse” · wychylenie dolnych siekaczy przy braku zębów bocznych"),
           ("Ruchy trzonowców", "intruzja trzonowców bez antagonistów · dystalizacja w szczęce i żuchwie · wyprostowanie trzonowców · doprzednie przemieszczenie bez cofania zębów przednich"),
           ("Przestrzenie", "zamknięcie przestrzeni przy CAŁKOWITYM braku zakotwienia · zamykanie przestrzeni w klasie I · mechanika ślizgowa w klasie II"),
           ("Asymetrie", "asymetryczne przesunięcie dla korekty linii pośrodkowej · asymetryczna jednostronna klasa II · korekta skośnej płaszczyzny zgryzowej"),
           ("ZASADA MECHANICZNA", "Linia działania siły MUSI przebiegać przez oś długą miniimplantu. Momenty wokół głównej osi MI (ruch wkręcający/wykręcający) nie są dobrze tolerowane"),
           ("Źródło siły", "sprężynki NiTi działające z siłą 50–150 g jako łącznik między MI a przemieszczanymi zębami")],
    foot="OSTROŻNIE: nie uszkodź korzeni. Pacjenci z wieloletnimi brakami mogą mieć kość zbyt cienką do umieszczenia MI. Zaprojektuj aparat PRZED wprowadzeniem miniimplantu.")

# ═══════════════════════════════════════════════════ 7.8
add("chapter", accent="teal", num="7.8",
    title="Aparaty stałe grubołukowe",
    items=["Łuk W, Bi-Helix, Quad-Helix", "Łuk podniebienny Goshgariana", "Aparat Nance i Jones-Jig",
           "Lip-bumper", "Łuk językowy · łuk EK · utrzymywacze przestrzeni", "Rozsuwanie szwu podniebiennego"],
    foot="Nazwa od drutów ze stali nierdzewnej o przekroju okrągłym i średnicy 0,8–1,1 mm.")

add("figure", accent="teal", kicker="7.8.1 · 7.8.2 · 7.8.4",
    title="Cztery konstrukcje na jednym podniebieniu",
    svg="luki-podniebienne.svg",
    note="Łuk W opisał Ricketts — polecany szczególnie u pacjentów z rozszczepem szczęki do poszerzania PRZEDNIEJ części łuku. Z niego powstały Bi-Helix i Quad-Helix.")

add("list", accent="violet", kicker="7.8.2",
    title="Łuk Goshgariana — sześć rzeczy, które umie jeden drut",
    lead="Drut okrągły 0,9 mm, przebieg zgodny z wypukłością podniebienia, w linii pośrodkowej wygięcie w kształcie U OTWARTE DO TYŁU. Jeden z najczęściej używanych aparatów grubołukowych — przede wszystkim do zwiększenia stabilizacji trzonowców.",
    items=[("Poszerzenie łuku", "na wysokości pierwszych / drugich trzonowców"),
           ("Zwężenie łuku", "na tej samej wysokości — ta sama konstrukcja, odwrotna aktywacja"),
           ("Rotacja trzonowców", "pierwszych i/lub drugich"),
           ("Policzkowe torkowanie korzeni trzonowców", "→ tym samym WZMOCNIENIE ZAKOTWIENIA"),
           ("Tork jednostronny", "wywołuje ruch zęba przeciwstawnego w płaszczyźnie PIONOWEJ"),
           ("Rotacja jednostronna", "wywołuje ruch zęba przeciwstawnego w płaszczyźnie STRZAŁKOWEJ")],
    foot="Modyfikacja do zgryzu przewieszonego: dłuższe ramię powrotne zakończone TRZEMA pętelkami w kształcie trójkąta; ostatnie ramię odgięte pod kątem 60°. Ligatura przez pętle wprowadza ząb do łuku.")

add("figure", accent="green", kicker="7.8.6",
    title="Lip-bumper — trzy poziomy Greenfielda",
    svg="lipbumper-poziomy.svg",
    note="Przebieg standardowy (= poziom I): w odcinku przednim 1,5–2 mm od powierzchni wargowych i 3–6 mm poniżej brzegu siecznego; dalej ~3 mm (w późniejszych aktywacjach do 4 mm) od powierzchni policzkowych zębów bocznych.")

add("compare", accent="orange", kicker="7.8.7 · 7.8.4 · 7.8.9",
    title="Trzy sposoby na utrzymanie przestrzeni",
    cols=[("ŁUK JĘZYKOWY", "teal",
           ["drut 0,9 mm, na pierścieniach na dolnych szóstkach (czasem na drugich trzonowcach mlecznych)",
            "w segmencie bocznym 1,0–1,5 mm od szyjek — żeby nie zaburzać wyrzynania przedtrzonowców",
            "z przodu opiera się na guzkach zębowych stałych siekaczy",
            "GŁÓWNE WSKAZANIE: utrzymanie przestrzeni po utracie mlecznych trzonowców",
            "hamuje doprzedni ruch trzonowców i dotylny ruch zębów przednich",
            "PRZECIWWSKAZANIE w szczęce: kontakt dolnych siekaczy z łukiem na podniebiennej"]),
          ("PŁYTA NANCE", "orange",
           ["drut 0,9 mm + akrylowa płytka w kształcie MOTYLA na fałdach podniebiennych",
            "łuk biegnie 1,5–3,5 mm od zębów bocznych",
            "płytka NIE MOŻE kontaktować się z dziąsłem brzeżnym ani brodawką przysieczną",
            "wersja LUTOWANA jest polecana — większa sztywność",
            "wzmocnienie zakotwienia trzonowców w szczęce",
            "składowa aparatu JONES-JIG do dystalizacji (sprężyna NiTi otwarta, ślizg po łuku policzkowym)"]),
          ("STAŁY UTRZYMYWACZ PRZESTRZENI", "violet",
           ["aparat JEDNOSTRONNY: pierścień + pętla",
            "drut okrągły 0,8–0,9 mm; pętla otwarta lub zamknięta",
            "musi być szeroka policzkowo-językowo, by przedtrzonowiec mógł się wyrznąć BEZ zdejmowania aparatu",
            "biegnie 1,5 mm od wyrostka zębodołowego",
            "dogięta do wypukłości stycznej ściany zęba POWYŻEJ największego obwodu — inaczej obsunie się pod siłami żucia"])],
    foot="Bonus: ŁUK EK (wzorowany na łuku E Angle’a) — drut 1,1 mm, biegnie w przedsionku jak wewnętrzny łuk Headgeara; do ekspansji lub kompresji poprzecznej. Hasund (1975) wykonał go z drutu 0,9 mm z pętlami stop.")

add("figure", accent="orange", kicker="7.8.10",
    title="Rozsuwanie szwu podniebiennego — RPE vs SPE",
    svg="rpe-spe.svg",
    note="Ekspansja postępuje szybciej i w większym wymiarze w PRZEDNIEJ części podniebienia — z powodu innych szwów szczęki z tyłu (jarzmowo-szczękowy, skrzydłowo-podniebienny, podniebienno-szczękowy).")

add("table", accent="orange", kicker="7.8.10",
    title="Cztery aparaty do rozsuwania szwu — i czym się różnią",
    headers=["APARAT", "AUTOR", "KONSTRUKCJA / ŚRUBA"],
    rows=[["Derichsweilera", "Derichsweiler", "druciane uszka dolutowane do pierścieni, zatopione w płycie akrylowej obejmującej\npodniebienne powierzchnie wszystkich zębów POZA siecznymi.\nModyfikacja Karłowskiej (1969): rurki + sprężyny agrafkowe umożliwiają „odpinanie” płyty do higieny"],
          ["Haasa", "Haas", "drut 1,15 mm dolutowany podniebiennie; końce wchodzą w akrylowe skrzydełka ze śrubą.\nCzęści akrylowe ograniczone — nie kontaktują się z zębami ani pierścieniami"],
          ["Isaacsona", "Isaacson", "pierścienie połączone grubym drutem, do którego dolutowana jest śruba aktywowana\nsprężyną DOZUJĄCĄ SIŁĘ — tzw. MINNE EXPANDER"],
          ["Biedermanna", "Biedermann", "śruba HYRAX, zakres poszerzenia 7–15 mm; po dwa ramiona z drutu 1,5 mm z każdej strony,\ndolutowane do pierścieni; dodatkowo drut 0,7–0,9 mm łączący pierścienie podniebiennie"]],
    foot="Retencja po zakończonej ekspansji: 3–6 miesięcy z nieaktywnym aparatem w ustach (wg B. Ludwiga nawet do roku). Diastema zamyka się SAMOISTNIE dzięki ciągnięciu włókien dziąsłowych nadprzegrodowych. Efekt uboczny korzystny: poszerzenie nosowego odcinka dróg oddechowych, poprawa niedosłuchu przewodzeniowego, zmniejszenie migdałków, prostowanie przegrody (Kamińska, 2008).")

# ═══════════════════════════════════════════════════ 7.9
add("chapter", accent="ink", num="7.9",
    title="Aparaty stałe cienkołukowe",
    items=["Elementy mocujące — pierścienie, zaczepy, zamki, druty", "Materiały: SS · CrCo · TMA · NiTi",
           "Technika Edgewise i pięć faz leczenia", "Straight-wire · bioprogresywna · niskie tarcie",
           "Protokół montażu aparatu", "Technika językowa"],
    foot="Autorzy: Izabella Doniec-Zawidzka, Zygmunt Ziemba, Beata Rucińska-Grygiel.")

add("bignumber", accent="ink", kicker="NARODZINY APARATU WIELOPIERŚCIENIOWEGO",
    value="1906", label="Edward Angle rozwija system multiband",
    body="Angle skonstruował pionowy ŁUK TAŚMOWY (ribbon-arch), w którym po raz pierwszy zintegrowano zamki utrzymujące łuk. Drut złoto-platynowy 0,22 × 0,28\" leżał w POZIOMEJ szczelinie zamka. Tak powstał mechanizm krawędziowy — nazwany później EDGEWISE.",
    side=[("1906", "Angle — multiband, ribbon-arch"), ("1917", "Mershon — łuk językowy z przylutowanymi sprężynami"),
          ("1963", "Jarabak — pierwsze zamki z torkiem i angulacją"), ("1970", "Andrews — technika łuku prostego")])

add("split", accent="ink", kicker="7.9.1",
    title="Cztery grupy elementów techniki Edgewise",
    svg=None,
    lead="Głównymi elementami są druty CZWOROKĄTNE, elementy mocujące i tzw. elementy dodatkowe.",
    points=[("PIERŚCIENIE", "fabryczne obrączki ze stali chromoniklowej, grubość 0,1 mm, z dospawanym zaczepem. Najczęściej na pierwsze i drugie trzonowce. W szczęce zwykle rurki POTRÓJNE, w żuchwie PODWÓJNE"),
            ("ZACZEPY", "metalowe paski, haczyki, uszka mocowane od strony JĘZYKOWEJ"),
            ("ZAMKI — szczelina szeroka poprzecznie", "zamki EDGEWISE: 0,018\" lub 0,022\" szerokości, 0,028\" głębokości"),
            ("ZAMKI — szczelina wąska poprzecznie", "zamki BEGGA"),
            ("MATERIAŁY ZAMKÓW", "stal, tytan, tworzywa sztuczne, porcelana"),
            ("DRUTY — element czynny", "stal nierdzewna, chromokobaltowa, β-tytan, NiTi. Dostarczane jako pręty, rolki lub wstępnie uformowane łuki")],
    foot="Producenci oferują też łuki częściowe, sprężyny prostujące i torkujące, łuki utility oraz różne systemy pętli.")

add("figure", accent="teal", kicker="7.9.2",
    title="Stopy — właściwości i wskazania",
    svg="druty-stopy.svg",
    note="Moduł sprężystości: im większy, tym drut TRUDNIEJ się odkształca i tym WIĘKSZE są działające siły. Obróbka cieplna (260–460 °C, 0,5–0,75 min) likwiduje napięcia wewnętrzne i podnosi sprężystość — dotyczy stali chromokobaltowej.")

add("split", accent="violet", kicker="7.9.2 · NiTi",
    title="Dwa rodzaje NiTi — i dlaczego to nie to samo",
    svg=None,
    lead="Na rynku funkcjonują dwie zupełnie różne rodziny stopów niklowo-tytanowych. Różnią się KSZTAŁTEM krzywej siła–odkształcenie.",
    points=[("MARTENZYT — np. Nitinol", "zachowuje się jak stopy konwencjonalne: LINIOWA zmiana sprężystości, bardzo niski moduł sprężystości, duża podatność na ugięcie"),
            ("PSEUDOSUPERSPRĘŻYSTY — np. Sentaloy", "przy zginaniu siła rośnie do pewnego momentu, a potem POZOSTAJE STAŁA. Przy odginaniu nieco spada i znów jest stała — to jest pseudosprężystość"),
            ("Z pamięcią kształtu", "sprężystość zależna od temperatury — w temperaturze jamy ustnej łuk wraca do pierwotnego kształtu"),
            ("UWAGA techniczna", "NiTi nie da się lutować ani spawać; zagięcia tylko do 90°, potem drut pęka. Łuki NiTi zaginaj ZA rurkami — łatwo się wyślizgują i ranią tkanki miękkie")],
    foot="Koncepcja łuku idealnego: kształt narzucony przez naturę (elipsoidalny, paraboliczny, U, V) + wielkość + symetria + harmonia. Segmenty łuku: sieczny · kłowy · przedtrzonowcowy · trzonowcowy.")

add("figure", accent="violet", kicker="7.9.3 · 7.9.4",
    title="Elementy 1°, 2°, 3° — od zagięcia do zamka",
    svg="zamek-elementy.svg",
    note="Zaletą straight-wire jest znaczne skrócenie czasu leczenia i wizyt — nie wykonujesz ŻADNYCH zagięć na łuku. Niebezpieczeństwo: skuteczność wysoce sprężystych łuków czworokątnych zależy przede wszystkim od DOBREGO ZAKOTWIENIA.")

add("figure", accent="teal", kicker="7.9.3 · 7.9.7",
    title="Pięć faz leczenia aparatem stałym",
    svg="fazy-edgewise.svg",
    note="O zakończeniu celów leczniczych informuje ocena zmian w telerentgenogramie bocznym czaszki, zdjęcia pantomograficznego oraz indywidualna analiza funkcjonalna (prowadzenie sieczne, ruchy boczne żuchwy).")

add("flow", accent="orange", kicker="7.9.7 · PROTOKÓŁ",
    title="Od separacji do założonego łuku",
    steps=[("1. SEPARACJA", "min. 24 h", "gumki separacyjne zakładane specjalnymi kleszczami (połowa poniżej punktu stycznego) · drut mosiężny 0,6 mm, ok. 2 cm, zgięty w półkole · gotowe sprężyny separacyjne NiTi. NIE zaleca się lateksowych pasków — traumatyzują brodawkę."),
           ("2. DOBÓR I OSADZENIE PIERŚCIENI", "na modelach + w ustach", "pierścień ma ŚCIŚLE przylegać — unikasz nadmiaru cementu. Konturowanie i zakładanie: dźwignia Mershona. Cementy: glasjonomerowe (Ketac-Cem), fosforanowe z fluorem, polikarboksylowe."),
           ("3. KLEJENIE ZAMKÓW", "bezpośrednio lub pośrednio", "wytrawienie kwasem fosforowym → wypłukanie → osuszenie. Dobrze wytrawione szkliwo jest KREDOWOBIAŁE. Mało materiału — nie może wydostawać się spod podstawy zamka."),
           ("4. FAZA NIWELIZACJI", "2–4 miesiące", "łuki o dużej sprężystości, ligatury gumowe lub druciane. Comiesięczne wizyty — łuk się zdejmuje, pacjent dokładnie czyści zęby, potem NOWE ligatury.")],
    foot="POZYCJONOWANIE ZAMKÓW indywidualizujesz: w zgryzie OTWARTYM klejisz bliżej brzegu DZIĄSŁOWEGO, w pogłębionym nagryzie — bliżej brzegu SIECZNEGO.")

add("compare", accent="green", kicker="7.9.7",
    title="Klejenie bezpośrednie vs pośrednie",
    cols=[("BEZPOŚREDNIE", "teal",
           ["zamek przykładany pęsetą wprost na ząb",
            "kleje chemo- lub światłoutwardzalne",
            "pozycja wg odległości od brzegu siecznego, osi długiej zęba i rodzaju wady",
            "pomocne narzędzie: bracket pozycjoner",
            "szybkie, ale precyzja zależy wprost od ręki lekarza"]),
          ("POŚREDNIE", "violet",
           ["zamki pozycjonowane na modelu gipsowym, przenoszone SZYNAMI TRANSFEROWYMI",
            "dziś zwykle podwójna szyna termoformowalna: miękka warstwa wewnętrzna + twarda zewnętrzna",
            "ZALETA: dokładne umiejscowienie zamka → mniej dogięć kompensacyjnych, krótsze wizyty, krótsza faza aktywna",
            "badania nie wykazały jednoznacznych różnic w dokładności ani sile wiązania — ale MNIEJ BŁĘDÓW obserwowano przy metodzie pośredniej",
            "nie jest „złotym standardem” — zbyt wiele zmiennych etapów do kontroli"])],
    foot="Wzmocnienie zakotwienia w fazie niwelizacji (szczególnie w przypadkach ekstrakcyjnych): mobilny łuk Goshgariana · przylutowany łuk podniebienny · Quad-Helix · płyta Nance · łuk językowy · miniimplanty.")

add("compare", accent="violet", kicker="7.9.4 · 7.9.5 · 7.9.6",
    title="Trzy filozofie po Edgewise",
    cols=[("STRAIGHT-WIRE", "teal",
           ["Andrews, 1970",
            "elementy 1°, 2° i 3° WBUDOWANE w zamki",
            "1°: różna grubość podstawy zamka",
            "2°: nachylenie szczeliny mezjodystalnie",
            "3°: nachylenie szczeliny (tork w slocie) lub całego zamka (tork w podstawie)",
            "zamki ekstrakcyjne z elementami antyrotacyjnymi",
            "RYZYKO: nieodpowiednie zakotwienie"]),
          ("BIOPROGRESYWNA (Ricketts)", "orange",
           ["lata 60., rozwinięta w 70. przez Benseka, Hilgero i Gugino",
            "light square progressive segmented technique",
            "planowanie od VTO — visual treatment objective na telerentgenogramie",
            "ŁUK UTILITY: 4 siekacze → omija kły i przedtrzonowce → rurka przydziąsłowa na trzonowcu",
            "drut: niebieski Elgiloy 0,016 × 0,016\"",
            "łuki sekcyjne z licznymi pętlami = małe siły ciągłe",
            "zakotwienie trzonowców w warstwie ZBITEJ kości"]),
          ("NISKIE TARCIE / SELF-LIGATING", "violet",
           ["SmartClip, H4, Damon, In-Ovation, Speed",
            "pasywna mechanika w fazie początkowej + superelastyczne łuki NiTi",
            "łuki bywają pokrywane jonami metali szlachetnych — jeszcze mniejsze tarcie w slocie",
            "system ewoluuje: pasywny → interaktywny → aktywny wraz ze wzrostem wymiaru łuku",
            "OGRANICZENIE: nie sprawdza się tam, gdzie potrzebna jest precyzyjna kontrola nachyleń, torku lub pełna kontrola 3D",
            "SLIDE — próba połączenia zalet obu podejść"])])

add("split", accent="gold", kicker="7.9.9",
    title="Technika językowa — estetyka za cenę biomechaniki",
    svg=None,
    lead="Kurz (Beverly Hills, 1973) zaczął modyfikować wargowe zamki Edgewise dla powierzchni językowych. 1979: prototyp Ormco; w tym samym roku Fujita w Japonii opisuje ŁUK GRZYBOWATY (mushroom arch), stosowany do dziś.",
    points=[("ZALETY", "pełna niewidoczność · brak białych plam odwapnienia na powierzchniach wargowych · brak widocznych przerostów dziąsła · szybkie spłycenie nagryzu w zgryzach głębokich · redukcja bruksizmu · lepsza współpraca"),
            ("ODMIENNOŚĆ BIOMECHANIKI", "Językowy punkt przyłożenia siły pionowej leży BLIŻEJ osi przez CR — korzystnie przy intruzji zębów przednich, bo nie ma niepożądanego dowargowego torku koron"),
            ("PROBLEM", "Przy retrakcji z intruzją wypadkowa NIE przechodzi przez CR → dojęzykowe przechylenie koron. Rozwiązanie: retrakcja „en masse” + większy dojęzykowy tork korzeni"),
            ("KONSEKWENCJA", "Zaleca się objęcie aparatem także DRUGICH trzonowców — utrzymuje kształt łuku, redukuje interferencje i wzmacnia zakotwienie"),
            ("OGRANICZENIA", "Wysokość powierzchni podniebiennej mniejsza o ~30% → zamki blisko dziąsła (pożądane min. 1,5 mm) · trudne dogięcia in-out · gorsze oświetlenie i pozycja lekarza · droższe · przejściowe trudności w mówieniu"),
            ("PRZECIWWSKAZANIA", "dysfunkcje SSŻ · rozległe braki · duży kąt międzyszczękowy · krótkie korony kliniczne · krytyczne warunki zakotwienia · nasilona klasa II · zła higiena lub zaostrzona choroba przyzębia")],
    foot="Zamki: Ormco VII generacji (slot 0,018\" lub 0,022\", powierzchnie nagryzowe w zamkach przednich górnych) · STb Scuzzo-Takemoto (mniejsze, bez powierzchni nagryzowych) · Incognito (odlewane ze stopu złota indywidualnie).")

add("table", accent="gold", kicker="7.9.9 · TABELA 7.2",
    title="Tork i angulacja: aparat językowy vs wargowy",
    headers=["ZĄB", "JĘZYKOWY (Kurz)\ntork", "angulacja", "WARGOWY (Roth diamond)\ntork", "angulacja"],
    rows=[["SZCZĘKA — siekacz przyśrodkowy", "+68", "+5", "+14", "+5"],
          ["siekacz boczny", "+58", "+9", "+7", "+8"],
          ["kieł", "+55", "+12", "0", "+10"],
          ["ząb przedtrzonowy", "+17", "0", "−7", "0"],
          ["ząb trzonowy", "+8", "0", "−10", "0"],
          ["ŻUCHWA — ząb sieczny", "+46", "0", "−1", "0"],
          ["kieł", "+40", "+9", "−11", "+6"],
          ["pierwszy przedtrzonowy", "+9", "0", "−17", "0"],
          ["drugi przedtrzonowy", "+4", "0", "−22", "0"],
          ["ząb trzonowy", "−8", "0", "−27", "0"]],
    foot="Tork (+): im większa wartość, tym bardziej DOJĘZYKOWO położony korzeń. Tork (−): im większa wartość, tym bardziej DOPOLICZKOWO. Angulacja (+): korzeń bardziej DYSTALNIE; (−): bardziej MEZJALNIE.")

# ═══════════════════════════════════════════════════ 7.10
add("chapter", accent="orange", num="7.10",
    title="Inne aparaty",
    items=["Headgear — wyciąg zewnątrzustny", "Maska twarzowa Delaire’a (reverse Headgear)",
           "Płytki termoformowalne", "Systemy szyn: Invisalign, Clear Aligner, AccuSmile"],
    foot="Autorzy: Hanna Bielawska-Victorini, Zygmunt Ziemba, Irena Karłowska, Joanna Janiszewska-Olszowska.")

add("figure", accent="orange", kicker="7.10.1",
    title="Headgear — trzy ciągi, trzy skutki",
    svg="headgear-ciagi.svg",
    note="Budowa: łuk wewnętrzny 1,15 mm biegnący 3–4 mm od powierzchni wargowych (z przodu o 1–2 mm więcej) + łuk zewnętrzny 1,5 mm, lutowany lub punktowany laserowo w linii pośrodkowej. Przy swobodnych wargach wyciąg ma leżeć DOKŁADNIE w środku szpary ustnej.")

add("split", accent="violet", kicker="7.10.2",
    title="Maska twarzowa — Headgear na odwrót",
    svg=None,
    lead="Zaprojektowana przez Delaire’a. Podpórka bródkowa + nakładka czołowa połączone pionową drucianą ramką, w której na wysokości szpary ust biegnie pozioma poprzeczka do zaczepiania wyciągów elastycznych.",
    points=[("CEL", "sterowany DOPRZEDNI wzrost szczęki — niedorozwój szczęki, przodozgryzy rzekome, rozszczepy, tendencja do III klasy"),
            ("NAJLEPSZY MOMENT", "wczesne uzębienie mieszane"),
            ("SIŁY", "do 400 g na stronę przy działaniu tylko na zęby · do 800 g na stronę przy naciągu rozłożonym na całą szczękę"),
            ("CZAS", "jak najdłużej — nawet 12–14 h/dobę"),
            ("ZACZEPIA SIĘ DO", "płyty aktywnej górnej · Quad-Helix · aparatu do rozszerzania szwu podniebiennego · aparatu stałego"),
            ("MODYFIKACJE", "PETIT — wodzidło w podpórce bródkowej: lepsze dopasowanie, dynamiczny ruch żuchwy, zmiana kąta przyłożenia siły. GRUMMONS — maska SUBORBITALNA: podpórka na łukach jarzmowych zamiast na bródce")],
    foot="UWAGA: oparcie na bródce działa jak proca bródkowa — hamuje doprzedni wzrost żuchwy, a zbyt duża i zbyt długo działająca siła jest TRAUMATYCZNA dla stawów skroniowo-żuchwowych.")

add("list", accent="teal", kicker="7.10.3",
    title="Płytki termoformowalne — trzy nazwiska i trzy warunki",
    lead="Dann Schwartz (Raintree Essix, 1993–1994) — pierwszy termoformowalny plastik. Jack Sheridan — całościowa metoda wykonania i leczenia. Keith Hillard (2000) — kleszcze do aktywacji bez wymiany aparatu.",
    items=[("ZALETY wg Sheridana", "praktycznie niewidoczne · małe · tanie · wytrzymałe · nie przeszkadzają w mowie i funkcjach · trzymają się BEZ klamer"),
           ("TRZY WARUNKI LECZENIA", "MIEJSCE · SIŁA · CZAS. Miejsce uzyskujesz m.in. strippingiem"),
           ("Jak wywołać ruch — metoda 1", "wycięcie OKIENKA w tworzywie + dołek 1 mm w modelu w miejscu wymaganego nacisku"),
           ("Jak wywołać ruch — metoda 2", "przyklejenie do zęba 1 mm warstwy kompozytu, która spycha ząb we właściwe miejsce"),
           ("Jak wywołać ruch — metoda 3", "kleszcze Hillarda: rozgrzane czubki formują małe fałdki bez wymiany aparatu"),
           ("TECHNIKA", "wyciski masami SILIKONOWYMI (alginat trzeba odlewać natychmiast) · model obcięty 5 mm pod brzegiem dziąsła, nie wyższy niż 2 cm, bez podcięć · termoformowanie ciśnieniowe (Biostar, Ministar) lub próżniowe")],
    foot="Czas noszenia jednego aparatu: do 6 miesięcy. Retainer Sheridana po zdjęciu aparatu stałego: całą dobę, po 2–3 dniach 8 h — najlepiej w nocy.")

add("compare", accent="green", kicker="7.10.3.1",
    title="Systemy szyn — i gdzie leży ich granica",
    lead="Kesling zastosował stopniową zmianę pozycji zębów termoplastycznymi pozycjonerami już w 1964 roku. W 1997 Align Technology połączyła tę metodę z technologiami cyfrowymi.",
    cols=[("JAK TO DZIAŁA", "teal",
           ["zęby przesunięte na modelu o ok. 0,2 mm",
            "cienka szyna 0,4–1,0 mm daje się założyć i wywiera siły ortodontyczne",
            "kolejna szyna = kolejna zmiana pozycji",
            "PACJENT MUSI NOSIĆ ok. 22 h/dobę — zdejmować tylko do posiłków i mycia zębów"]),
          ("SYSTEMY", "violet",
           ["INVISALIGN — skan 3D, przestawianie cyfrowe, projektowanie zaczepów, stereolitografia; nakładki na CAŁY przebieg leczenia od razu",
            "CLEAR ALIGNER — pomiary i przestawianie na modelach GIPSOWYCH; po wyczerpaniu zakresu nowe wyciski",
            "ACCUSMILE — skan 3D wycisku lub skan wewnątrzustny, powtarzany przy każdej szynie",
            "FANTASMINO (Włochy) — PCV + sprężyny z β-tytanu lub drutu australijskiego, łuk wargowy, haczyki"]),
          ("GRANICE METODY", "red",
           ["EKSTRUZJĘ, INTRUZJĘ i ROTACJĘ niezwykle trudno uzyskać bez zaczepów kompozytowych",
            "nawet z zaczepami bardzo trudno o przesunięcie OSIOWE (równoległe)",
            "korekta przebiegu osi długiej KORZENIA — niemal niemożliwa",
            "zaczepy Invisalign: elipsoidalne, czworokątne lub skośnie ścięte — projektowane wg szerokości, osi i kształtu zęba"])],
    foot="Plan leczenia — z uwzględnieniem etiologii, wieku, potencjału wzrostowego, stanu zębów i przyzębia oraz budowy twarzoczaszki — jest ZAWSZE rolą lekarza, nie technika i nie oprogramowania.")

# ═══════════════════════════════════════════════════ 7.11
add("chapter", accent="red", num="7.11",
    title="Retencja wyników leczenia",
    items=["Skala problemu", "Czas trwania retencji", "Dwanaście kryteriów rozpoczęcia",
           "Czynniki zapobiegające nawrotowi", "Aparaty retencyjne"],
    foot="Autorka: Beata Rucińska-Grygiel. „Ostatnia faza postępowania — i ta, która sprawia najwięcej problemów klinicznych”.")

add("bignumber", accent="red", kicker="UNIWERSYTET IM. WASZYNGTONA W SEATTLE",
    value="30%", label="tylko tyle pacjentów miało zadowalające ustawienie zębów",
    body="Badano osoby leczone w ciągu 35 lat przez asystentów Departamentu Ortodoncji, ocenione 10 LAT po zakończeniu fazy retencyjnej. W pozostałych przypadkach doszło do nawrotów o różnym stopniu nasilenia.",
    side=[("20–24 tyg.", "porządkuje się kolagen włókien więzadeł zębodołowych"),
          ("do 12 mies.", "włókna ELASTYCZNE mogą pozostawać niestabilne"),
          ("≥ 1/2 leczenia", "minimalny czas retencji"),
          ("1–2 lata", "typowy zalecany okres retencji")])

add("list", accent="red", kicker="7.11 · CHECKLISTA",
    title="Dwanaście kryteriów, które muszą być spełnione PRZED retencją",
    lead="Jeśli któregoś brakuje — nie zaczynasz retencji, tylko wracasz do leczenia aktywnego. Ta lista bywa pytana wprost.",
    numbered=["I klasa kłowa",
              "uzyskanie triad czynnościowych",
              "prawidłowy overbite i overjet",
              "zachowana INDYWIDUALNA szerokość międzykłowa",
              "kąt międzysieczny bliski normy",
              "właściwy tork i angulacja",
              "prawidłowe zachodzenie zębów bocznych górnych na dolne",
              "wypoziomowany łuk szczęki i żuchwy — właściwa korekta krzywej Spee",
              "prawidłowe kontakty styczne: zamknięte wszystkie luki, skorygowane obroty",
              "zachowana równoległość korzeni zębów",
              "zgodność relacji centralnej ze zwarciem centralnym",
              "prawidłowy okluzjogram"],
    foot="Liczby do zapamiętania: szerokość międzykłowa w żuchwie po 11.–13. r.ż. jest STAŁA i wynosi średnio 24–26 mm. Docelowy kąt międzysieczny: 140°.")

add("trap", accent="red", kicker="PUŁAPKA NR 4",
    title="Trzy najczęstsze przyczyny nawrotu — i jak ich uniknąć",
    body="Nawrót nie bierze się znikąd. Trzy mechanizmy odpowiadają za większość niepowodzeń, a wszystkie trzy da się przewidzieć na etapie PLANOWANIA.",
    items=[("EKSPANSJA SZEROKOŚCI MIĘDZYKŁOWEJ", "Jej powiększenie podczas leczenia powoduje nawrót po zakończeniu retencji. Zamiast nadmiernej ekspansji łuku zaplanuj EKSTRAKCJE albo stripping. Odległość międzykłowa i tak zmniejsza się w kolejnych dekadach życia."),
           ("NIEDOKOREGOWANA ROTACJA", "Nawet minimalne niedokorygowanie obrotu z załamaniem punktu kontaktu szybko powoduje nawrót — zwłaszcza w dolnych siekaczach. Derotacja rozciąga włókna przyzębia, które ciągną ząb z powrotem. U dorosłych nie licz na pełną reorganizację włókien → RETENCJA STAŁA. Metoda wspomagająca: fiberotomia włókien okrężnych ozębnej (CSF) wg Edwardsa."),
           ("NIEWYELIMINOWANA DYSFUNKCJA", "Zgryz otwarty z dysfunkcji języka leczysz dopóty, dopóki nie wyeliminujesz nawyku. Nawrót nawyku = nawrót zgryzu otwartego. Przy zgryzie otwartym i protruzji dwuszczękowej rozważ rozmiary języka.")],
    foot="Zachrisson: wykonuj plan leczenia w 11/10 albo 12/10 — NIGDY nie pozwalaj sobie na wykonanie go tylko w 9/10.")

add("list", accent="teal", kicker="7.11.1",
    title="Aparaty retencyjne — od Hawleya do FSWR",
    items=[("Aparaty czynnościowe", "użytkowane jako BIERNE, bez dalszej aktywacji; stopniowo zmniejszasz liczbę godzin na dobę"),
           ("PŁYTA HAWLEYA", "minimalna liczba klamer (by umożliwić adaptację czynnościową) · łuk wargowy o kształcie łuku IDEALNEGO z twardego drutu 0,8 mm z zapasowymi pętlami U · łuk NIE jest wpuszczany w akryl, tylko LUTOWANY do klamer Adamsa"),
           ("PŁYTY RETENCYJNE SCHWARZA", "łuk wargowy WPUSZCZONY w płytę za kłami lub siekaczami bocznymi; oddawane pacjentowi NATYCHMIAST po zdjęciu aparatu stałego. Jeśli po przerwie aparat wchodzi ciasno — zwiększ liczbę godzin"),
           ("POZYCJONER", "dwuszczękowy, silikonowy, obejmuje oba łuki od strony językowej i wargowej wraz z częścią wyrostka. Pozwala na ostateczną korektę DO 2 mm. Chętnie stosowany w retencji zgryzu otwartego"),
           ("RETAINER FSWR — najpopularniejszy", "flexible spiral wire retainer: drut pleciony z 3–8 drutów. Klejony do KAŻDEGO zęba osobno, kompozyt NIE pokrywa drutu w przestrzeniach międzyzębowych (zostawiasz fizjologiczną ruchomość). W łuku dolnym ~2 mm poniżej brzegu siecznego; w górnym POZA zwarciem; w obu unikaj kontaktu z dziąsłem brzeżnym"),
           ("Szyny termoformowalne i uzupełnienia protetyczne", "szyna = retainer ruchomy, estetyczny. Uzupełnienia stałe lub ruchome mogą PRZEJĄĆ funkcję aparatu retencyjnego")],
    foot="Retainery 3–3 i 4–4 stosuje się w przednim odcinku obu łuków. Wskazania szczególne: po leczeniu diastemy, u dorosłych z zanikami przyzębia — tam nawet retencja PERMANENTNA.")

# ═══════════════════════════════════════════════════ ZAMKNIĘCIE
add("quiz", accent="orange", kicker="SPRAWDŹ SIĘ · 3",
    question="Planujesz translację górnego siekacza przyśrodkowego. Który układ mechaniczny jest prawidłowy?",
    options=[("A", "Stosunek M/F = 0:1, siła 20–30 g, kontakt jednopunktowy"),
             ("B", "Stosunek M/F = 4:1, siła 100–150 g, kontakt jednopunktowy"),
             ("C", "Stosunek M/F = 10:1, siła 40–50 g, kontakt dwupunktowy"),
             ("D", "Stosunek M/F = 12:1, siła 15–25 g, kontakt dwupunktowy"),
             ("E", "Stosunek M/F = 7:1, siła 50–75 g, kontakt jednopunktowy")])

add("answer", accent="orange", correct="C",
    title="Odpowiedź: C",
    explanation="Translacja wymaga M/F = 10:1. Siekacz przyśrodkowy to „mały ząb”, więc optymalna siła translacji wynosi 40–50 g. Prowadzenie równoległe wymaga dodatkowego momentu prostującego, a ten można uzyskać wyłącznie przez kontakt DWUPUNKTOWY — praktycznie: drut czworokątny w slocie zamka.",
    distractors=[("A", "M/F = 0:1 to nachylenie NIEKONTROLOWANE — dokładnie ten efekt uboczny, którego chcesz uniknąć."),
                 ("B", "M/F = 4:1 daje nachylenie kontrolowane (centrum rotacji przy wierzchołku), a 100–150 g to siła dla translacji DUŻYCH zębów."),
                 ("D", "M/F ≥ 12:1 to tork — ruch samego korzenia. 15–25 g to siła intruzyjna."),
                 ("E", "M/F = 7:1 mieści się jeszcze w przedziale nachylenia kontrolowanego (4–7:1), a nie translacji.")])

add("takehome", accent="teal", kicker="NA KONIEC",
    title="Pięć rzeczy, z którymi wychodzisz z tego rozdziału",
    points=[("Trzy pytania zamiast trzydziestu nazwisk",
             "Skąd siła? O co się opiera? Co przesuwa — koronę, korzeń czy podstawę kostną? Każdy aparat z tego rozdziału da się opisać tą trójką."),
            ("M/F to jedna liczba, która rządzi wszystkim",
             "0:1 przechylenie niekontrolowane · 4–7:1 kontrolowane · 10:1 translacja · ≥12:1 tork. Zapamiętasz to raz i będzie działać przez całe studia."),
            ("Mocniej ≠ szybciej",
             "Siła powyżej IV stopnia Schwarza daje martwicę ozębnej po 2 godzinach i przez 1–2 tygodnie ZEROWY ruch zęba. Pracujesz wyłącznie na II i III stopniu, 15–50 g/cm²."),
            ("Zgryz konstrukcyjny to nie formalność",
             "Odwrotna proporcja Andresena: im większe wysunięcie, tym niższy zgryz. Przekroczysz tolerancję mięśniową — dziecko wypluje aparat przez sen i nie dowiesz się dlaczego."),
            ("Retencję planujesz na etapie DIAGNOZY",
             "Nie po zdjęciu aparatu. 30% stabilnych wyników po 10 latach w Seattle to nie ciekawostka, tylko argument, żeby nie rozpychać łuku ponad indywidualną szerokość międzykłową.")],
    foot="Materiał opracowany na podstawie rozdziału 7 „Aparaty profilaktyczne i lecznicze”. Wszystkie liczby, nazwiska i daty pochodzą ze źródła.")


if __name__ == "__main__":
    out = os.path.join(os.path.dirname(__file__), "..", "storyboard.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump({"slides": S}, f, ensure_ascii=False, indent=1)
    from collections import Counter
    c = Counter(x["type"] for x in S)
    print(f"Slajdów: {len(S)}")
    for k, v in c.most_common():
        print(f"  {k:12s} {v}")

```

_[Claude used Bash]_

Schematy gotowe. Teraz silnik renderujący do PPTX.

**Claude created `render_pptx.py`**

```python
# -*- coding: utf-8 -*-
"""Renderer storyboard.json → .pptx  (16:9, 15 archetypów layoutu)."""
import json, os, sys, math
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
PNG = os.path.join(ROOT, "png")

W, H = 13.333, 7.5

C = dict(
    ink="0F1B2D", inksoft="3A4A61", paper="FAF8F4", surface="ECE6DC", line="C9C1B4",
    teal="0F8B8D", teald="0A6265", teall="D3EAEA",
    orange="E36414", orangel="FBE3D2",
    violet="6D5BD0", violetl="E4E0F8",
    gold="C99A2E", goldl="F7EBCF",
    red="C42E2E", redl="F8DCDC",
    green="2E7D5B", greenl="D8EDE3",
    muted="7C8AA0", white="FFFFFF",
)
ACCENT = {"teal": ("teal", "teall"), "orange": ("orange", "orangel"),
          "violet": ("violet", "violetl"), "gold": ("gold", "goldl"),
          "red": ("red", "redl"), "green": ("green", "greenl"),
          "ink": ("ink", "surface")}

SANS = "Calibri"
SERIF = "Cambria"


def rgb(k):
    return RGBColor.from_string(C.get(k, k))


# ───────────────────────────────────────────────────────── prymitywy
def bg(slide, color="paper"):
    s = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(W), Inches(H))
    s.fill.solid(); s.fill.fore_color.rgb = rgb(color); s.line.fill.background()
    s.shadow.inherit = False
    return s


def box(slide, x, y, w, h, fill=None, line=None, lw=1.0, rounded=0.0, shadow=False):
    shp = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE,
        Inches(x), Inches(y), Inches(w), Inches(h))
    if rounded:
        try:
            shp.adjustments[0] = min(0.5, rounded / min(w, h))
        except Exception:
            pass
    if fill:
        shp.fill.solid(); shp.fill.fore_color.rgb = rgb(fill)
    else:
        shp.fill.background()
    if line:
        shp.line.color.rgb = rgb(line); shp.line.width = Pt(lw)
    else:
        shp.line.fill.background()
    shp.shadow.inherit = False
    return shp


def text(slide, x, y, w, h, content, size=16, color="ink", bold=False, font=SANS,
         align="l", anchor="t", spacing=1.0, space_after=0, caps=False, ls=None,
         italic=False):
    """content: str  albo  lista (str, dict-nadpisań) dla runów w jednym akapicie."""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = {"t": MSO_ANCHOR.TOP, "m": MSO_ANCHOR.MIDDLE,
                          "b": MSO_ANCHOR.BOTTOM}[anchor]
    paras = content if isinstance(content, list) else [content]
    for i, p in enumerate(paras):
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        para.alignment = {"l": PP_ALIGN.LEFT, "c": PP_ALIGN.CENTER,
                          "r": PP_ALIGN.RIGHT, "j": PP_ALIGN.JUSTIFY}[align]
        para.line_spacing = spacing
        para.space_after = Pt(space_after)
        if isinstance(p, tuple):
            body, ov = p
        else:
            body, ov = p, {}
        r = para.add_run()
        r.text = body.upper() if (caps or ov.get("caps")) else body
        f = r.font
        f.size = Pt(ov.get("size", size))
        f.bold = ov.get("bold", bold)
        f.italic = ov.get("italic", italic)
        f.name = ov.get("font", font)
        f.color.rgb = rgb(ov.get("color", color))
    return tb


def pic(slide, name, x, y, w, h):
    """Wpasowuje obraz w prostokąt z zachowaniem proporcji (contain)."""
    from PIL import Image
    p = os.path.join(PNG, name.replace(".svg", ".png"))
    iw, ih = Image.open(p).size
    ar = iw / ih
    bw, bh = w, h
    if bw / bh > ar:
        nh, nw = bh, bh * ar
    else:
        nw, nh = bw, bw / ar
    slide.shapes.add_picture(p, Inches(x + (w - nw) / 2), Inches(y + (h - nh) / 2),
                             Inches(nw), Inches(nh))


def rule(slide, x, y, w, color, h=0.035):
    box(slide, x, y, w, h, fill=color, rounded=h / 2)


def kicker(slide, x, y, txt_, color, w=8.0):
    text(slide, x, y, w, 0.28, txt_, 10.5, color, True, SANS, caps=True)


def title(slide, x, y, w, txt_, size=32, color="ink", font=SERIF, h=1.2):
    text(slide, x, y, w, h, txt_.split("\n"), size, color, True, font, spacing=0.98)


def footnote(slide, txt_, color="muted", y=6.82, x=0.75, w=11.83, size=10.5):
    text(slide, x, y, w, 0.5, txt_, size, color, False, SANS, spacing=1.15)


def pagenum(slide, n, total, accent):
    text(slide, 12.0, 6.95, 0.9, 0.3, f"{n:02d}", 11, accent, True, SANS, align="r")


def est_lines(s, width_in, size):
    """Prymitywne oszacowanie liczby linii."""
    cpl = max(8, int(width_in * 72 / (size * 0.50)))
    n = 0
    for part in s.split("\n"):
        n += max(1, math.ceil(len(part) / cpl))
    return n


def autosize(s, width_in, height_in, base, minimum=9, lh=1.25):
    sz = base
    while sz > minimum:
        if est_lines(s, width_in, sz) * sz * lh / 72.0 <= height_in:
            break
        sz -= 0.5
    return sz


# ───────────────────────────────────────────────────────── layouty
def L_cover(s, d, i, n):
    bg(s, "ink")
    box(s, 0, 0, 4.6, H, fill="teald")
    box(s, 4.6, 0, 0.06, H, fill="teal")
    text(s, 0.85, 1.05, 3.4, 0.3, d["kicker"], 11, "teall", True, SANS, caps=True)
    text(s, 0.85, 1.6, 3.5, 3.0, ["Kurs", "na LDEK"], 34, "white", True, SERIF, spacing=0.95)
    box(s, 0.85, 4.5, 1.4, 0.045, fill="teall")
    text(s, 0.85, 4.9, 3.3, 1.0, d["meta"], 11.5, "teall", False, SANS, spacing=1.3)
    title(s, 5.6, 1.9, 7.2, d["title"], 46, "white", SERIF, h=2.4)
    box(s, 5.6, 4.55, 1.8, 0.05, fill="teal")
    text(s, 5.6, 4.95, 7.0, 1.0, d["subtitle"], 16, "teall", False, SANS, spacing=1.35)


def L_chapter(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 5.2, H, fill=a)
    text(s, 0.8, 1.25, 3.8, 1.6, d["num"], 76, "white", True, SERIF)
    box(s, 0.82, 2.75, 1.3, 0.05, fill="white")
    title(s, 0.8, 3.15, 4.0, d["title"], 30, "white", SERIF, h=2.2)
    text(s, 6.1, 1.35, 6.5, 0.3, "W TEJ SEKCJI", 10.5, a, True, SANS, caps=True)
    y = 1.95
    for it in d["items"]:
        box(s, 6.1, y + 0.09, 0.16, 0.16, fill=a, rounded=0.08)
        text(s, 6.5, y, 6.1, 0.5, it, 15.5, "ink", False, SANS, spacing=1.15)
        y += 0.62
    if d.get("foot"):
        box(s, 6.1, y + 0.15, 6.4, 0.02, fill="line")
        text(s, 6.1, y + 0.4, 6.4, 0.6, d["foot"], 11, "muted", False, SANS, spacing=1.2)
    pagenum(s, i, n, "white")


def L_figure(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    dark = (i % 7 == 3)
    bg(s, "ink" if dark else "paper")
    tc = "white" if dark else "ink"
    kicker(s, 0.75, 0.5, d["kicker"], al if dark else a)
    title(s, 0.75, 0.82, 11.8, d["title"], 27, tc, SERIF, h=0.75)
    box(s, 0.75, 1.62, 1.1, 0.04, fill=a)
    noteh = 0.95 if d.get("note") else 0.25
    pic(s, d["svg"], 0.75, 1.85, 11.83, H - 1.85 - noteh - 0.35)
    if d.get("note"):
        box(s, 0.75, H - noteh - 0.28, 11.83, noteh - 0.05,
            fill="surface" if not dark else "teald", rounded=0.1)
        box(s, 0.75, H - noteh - 0.28, 0.06, noteh - 0.05, fill=a, rounded=0.03)
        text(s, 1.02, H - noteh - 0.14, 11.4, noteh - 0.3, d["note"], 11.5,
             "inksoft" if not dark else "teall", False, SANS, spacing=1.2)
    pagenum(s, i, n, al if dark else "muted")


def L_trap(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, al)
    box(s, 0, 0, W, 0.14, fill=a)
    kicker(s, 0.75, 0.55, d["kicker"], a)
    title(s, 0.75, 0.87, 11.8, d["title"], 30, "ink", SERIF, h=0.8)
    text(s, 0.75, 1.78, 11.8, 0.6, d["body"], 14.5, "inksoft", False, SANS, spacing=1.25)
    y = 2.55
    cols = len(d["items"])
    cw = (11.83 - 0.3 * (cols - 1)) / cols
    for j, (t, dsc) in enumerate(d["items"]):
        x = 0.75 + j * (cw + 0.3)
        box(s, x, y, cw, 3.35, fill="paper", rounded=0.14)
        box(s, x, y, cw, 0.07, fill=a, rounded=0.035)
        text(s, x + 0.28, y + 0.32, cw - 0.56, 0.7, t, 14, a, True, SANS)
        sz = autosize(dsc, cw - 0.56, 2.1, 13, 9.5)
        text(s, x + 0.28, y + 1.05, cw - 0.56, 2.2, dsc, sz, "inksoft", False, SANS, spacing=1.28)
    if d.get("foot"):
        footnote(s, d["foot"], "ink", y=6.15)
    pagenum(s, i, n, a)


def L_photo(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 6.4, H, fill=al)
    fr = box(s, 0.7, 1.5, 5.0, 4.5, fill="paper", line=a, lw=2.0, rounded=0.16)
    fr.line.dash_style = 4  # dashed
    text(s, 1.05, 2.55, 4.3, 0.4, "MIEJSCE NA RYCINĘ", 11, a, True, SANS, align="c", caps=True)
    box(s, 2.55, 3.15, 1.3, 0.035, fill=a)
    text(s, 1.05, 3.45, 4.3, 1.8, d["placeholder"], 13.5, "inksoft", False, SANS,
         align="c", spacing=1.3)
    text(s, 0.7, 6.15, 5.0, 0.5, "wstaw własne zdjęcie kliniczne / RTG albo rycinę z licencją",
         9.5, "muted", False, SANS, align="c")
    kicker(s, 0.7, 0.62, d["kicker"], a, w=5.0)
    text(s, 0.7, 0.9, 5.0, 0.5, d["title"], 26, "ink", True, SERIF)
    text(s, 6.95, 0.85, 5.6, 1.5, d["lead"], 14.5, "inksoft", False, SANS, spacing=1.28)
    y = 2.55
    for t, dsc in d["points"]:
        box(s, 6.95, y, 5.63, 0.9, fill="surface", rounded=0.1)
        text(s, 7.2, y + 0.13, 5.1, 0.3, t, 12, a, True, SANS, caps=True)
        sz = autosize(dsc, 5.1, 0.45, 12.5, 9.5)
        text(s, 7.2, y + 0.42, 5.1, 0.5, dsc, sz, "ink", False, SANS, spacing=1.15)
        y += 1.0
    pagenum(s, i, n, a)


def L_table(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 26, "ink", SERIF, h=0.7)
    box(s, 0.75, 1.5, 1.1, 0.04, fill=a)

    rows = d["rows"]; heads = d["headers"]
    ncol = len(heads)
    extra_h = 0.0
    if d.get("extra"):
        extra_h = 1.55
    foot_h = 0.65 if d.get("foot") else 0.15
    top = 1.78
    avail = H - top - foot_h - extra_h - 0.2
    hdr_h = 0.46
    rh = (avail - hdr_h) / len(rows)
    # szerokości kolumn: pierwsza szersza gdy nagłówek pusty/etykieta
    if ncol == 2:
        widths = [5.9, 5.93]
    elif ncol == 3:
        widths = [2.7, 4.55, 4.58]
    elif ncol == 4:
        widths = [2.35, 3.35, 2.9, 3.23]
    else:
        widths = [3.4] + [2.11] * (ncol - 1)
    tot = sum(widths); widths = [w * 11.83 / tot for w in widths]

    x = 0.75
    for j, hd in enumerate(heads):
        box(s, x, top, widths[j] - 0.04, hdr_h, fill=a, rounded=0.06)
        text(s, x + 0.16, top + 0.06, widths[j] - 0.36, hdr_h,
             hd.split("\n"), 10.5, "white", True, SANS, spacing=1.05)
        x += widths[j]
    y = top + hdr_h + 0.06
    for r, row in enumerate(rows):
        if r % 2 == 0:
            box(s, 0.75, y, 11.83, rh - 0.05, fill="surface", rounded=0.06)
        x = 0.75
        for j, cell in enumerate(row):
            sz = autosize(cell, widths[j] - 0.36, rh - 0.18, 12.5, 8.0)
            text(s, x + 0.16, y + 0.08, widths[j] - 0.36, rh - 0.1,
                 cell.split("\n"), sz,
                 a if (j == 0 and ncol > 2) else "ink",
                 j == 0 and ncol > 2, SANS, spacing=1.14, anchor="t")
            x += widths[j]
        y += rh
    if d.get("extra"):
        y += 0.08
        text(s, 0.75, y, 11.8, 0.3, d["extra_title"], 10.5, a, True, SANS, caps=True)
        y += 0.32
        cw = (11.83 - 0.24 * 2) / 3
        for j, (t, dsc) in enumerate(d["extra"]):
            x = 0.75 + j * (cw + 0.24)
            box(s, x, y, cw, 0.98, fill="paper", line="line", lw=1.0, rounded=0.1)
            text(s, x + 0.2, y + 0.12, cw - 0.4, 0.3, t, 12, "ink", True, SANS)
            sz = autosize(dsc, cw - 0.4, 0.5, 11, 8.5)
            text(s, x + 0.2, y + 0.4, cw - 0.4, 0.55, dsc, sz, "muted", False, SANS, spacing=1.12)
    if d.get("foot"):
        footnote(s, d["foot"], "inksoft", y=H - 0.62, size=10)
    pagenum(s, i, n, a)


def L_compare(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 26, "ink", SERIF, h=0.7)
    y0 = 1.55
    if d.get("lead"):
        lh = 0.28 * est_lines(d["lead"], 11.6, 13.5)
        text(s, 0.75, y0, 11.83, lh + 0.2, d["lead"], 13.5, "inksoft", False, SANS, spacing=1.28)
        y0 += lh + 0.22
    foot_h = 0.72 if d.get("foot") else 0.2
    cols = d["cols"]; k = len(cols)
    cw = (11.83 - 0.28 * (k - 1)) / k
    ch = H - y0 - foot_h - 0.18
    for j, (name, ck, bullets) in enumerate(cols):
        cc, ccl = ACCENT.get(ck, (ck, "surface"))
        x = 0.75 + j * (cw + 0.28)
        box(s, x, y0, cw, ch, fill="paper", line="line", lw=1.0, rounded=0.16)
        box(s, x, y0, cw, 0.5, fill=cc, rounded=0.16)
        box(s, x, y0 + 0.34, cw, 0.16, fill=cc)
        text(s, x + 0.24, y0 + 0.12, cw - 0.48, 0.34, name, 12.5, "white", True, SANS, caps=True)
        yy = y0 + 0.72
        joined = " ".join(b for b in bullets)
        sz = autosize(joined, cw - 0.66, ch - 1.05, 13, 8.5, lh=1.55)
        for b in bullets:
            ln = est_lines(b, cw - 0.66, sz)
            box(s, x + 0.26, yy + 0.075, 0.1, 0.1, fill=cc, rounded=0.05)
            text(s, x + 0.5, yy - 0.03, cw - 0.76, ln * sz * 1.3 / 72 + 0.2, b,
                 sz, "ink", False, SANS, spacing=1.22)
            yy += ln * sz * 1.32 / 72 + 0.13
    if d.get("foot"):
        box(s, 0.75, H - foot_h - 0.05, 11.83, 0.02, fill="line")
        footnote(s, d["foot"], "inksoft", y=H - foot_h + 0.1, size=10.5)
    pagenum(s, i, n, a)


def L_flow(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "surface")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 27, "ink", SERIF, h=0.7)
    steps = d["steps"]; k = len(steps)
    gap = 0.42
    cw = (11.83 - gap * (k - 1)) / k
    y0, ch = 1.75, 4.1
    for j, (t, tag, dsc) in enumerate(steps):
        x = 0.75 + j * (cw + gap)
        box(s, x, y0, cw, ch, fill="paper", rounded=0.16)
        box(s, x, y0, cw, 0.07, fill=a, rounded=0.035)
        cir = box(s, x + 0.26, y0 + 0.3, 0.46, 0.46, fill=a, rounded=0.23)
        text(s, x + 0.26, y0 + 0.4, 0.46, 0.3, str(j + 1), 15, "white", True, SERIF, align="c")
        text(s, x + 0.26, y0 + 0.95, cw - 0.52, 0.55, t, 14.5, "ink", True, SANS)
        box(s, x + 0.26, y0 + 1.58, min(cw - 0.52, 0.14 + len(tag) * 0.085), 0.3,
            fill=al, rounded=0.15)
        text(s, x + 0.33, y0 + 1.63, cw - 0.6, 0.24, tag, 10.5, a, True, SANS)
        sz = autosize(dsc, cw - 0.52, ch - 2.35, 12.5, 8.5)
        text(s, x + 0.26, y0 + 2.05, cw - 0.52, ch - 2.2, dsc, sz, "inksoft", False, SANS, spacing=1.28)
        if j < k - 1:
            text(s, x + cw + 0.04, y0 + ch / 2 - 0.22, gap - 0.08, 0.4, "▶", 15, a,
                 True, SANS, align="c")
    if d.get("foot"):
        box(s, 0.75, 6.12, 11.83, 0.9, fill="paper", rounded=0.12)
        box(s, 0.75, 6.12, 0.07, 0.9, fill=a, rounded=0.035)
        text(s, 1.05, 6.32, 11.3, 0.6, d["foot"], 11.5, "ink", False, SANS, spacing=1.2)
    pagenum(s, i, n, a)


def L_quiz(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "ink")
    box(s, 0, 0, W, 0.14, fill=a)
    kicker(s, 0.9, 0.62, d["kicker"], al)
    sz = autosize(d["question"], 11.4, 1.7, 22, 15)
    text(s, 0.9, 1.05, 11.5, 1.9, d["question"], sz, "white", True, SERIF, spacing=1.2)
    y = 3.15
    for letter, opt in d["options"]:
        box(s, 0.9, y, 11.53, 0.66, fill="inksoft", rounded=0.1)
        box(s, 0.9, y, 0.62, 0.66, fill=a, rounded=0.1)
        text(s, 0.9, y + 0.16, 0.62, 0.34, letter, 15, "white", True, SERIF, align="c")
        osz = autosize(opt, 10.5, 0.42, 14, 10)
        text(s, 1.72, y + 0.17, 10.5, 0.42, opt, osz, "white", False, SANS)
        y += 0.76
    pagenum(s, i, n, al)


def L_answer(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0.75, 0.5, 2.0, 1.6, fill="green", rounded=0.16)
    text(s, 0.75, 0.72, 2.0, 0.9, d["correct"], 52, "white", True, SERIF, align="c")
    text(s, 0.75, 1.62, 2.0, 0.3, "POPRAWNA", 10, "greenl", True, SANS, align="c", caps=True)
    text(s, 3.1, 0.55, 9.4, 0.5, "DLACZEGO", 11, "green", True, SANS, caps=True)
    sz = autosize(d["explanation"], 9.3, 1.4, 14.5, 11)
    text(s, 3.1, 0.9, 9.4, 1.5, d["explanation"], sz, "ink", False, SANS, spacing=1.3)
    text(s, 0.75, 2.35, 11.8, 0.3, "DLACZEGO NIE POZOSTAŁE", 11, a, True, SANS, caps=True)
    box(s, 0.75, 2.68, 11.83, 0.02, fill="line")
    y = 2.85
    ds = d["distractors"]
    rh = (H - 0.45 - y) / len(ds)
    for letter, why in ds:
        box(s, 0.75, y, 0.5, 0.5, fill="surface", rounded=0.1)
        text(s, 0.75, y + 0.1, 0.5, 0.3, letter, 15, "muted", True, SERIF, align="c")
        wsz = autosize(why, 11.0, rh - 0.2, 13, 9.5)
        text(s, 1.42, y + 0.06, 11.1, rh - 0.15, why, wsz, "inksoft", False, SANS, spacing=1.24)
        y += rh
    pagenum(s, i, n, a)


def L_bignumber(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 5.9, H, fill=a)
    text(s, 0.8, 0.75, 4.6, 0.4, d["kicker"], 10.5, "white", True, SANS, caps=True)
    vsz = 150 if len(d["value"]) <= 4 else 110
    text(s, 0.8, 1.75, 4.9, 2.4, d["value"], vsz, "white", True, SERIF, spacing=0.9)
    box(s, 0.82, 4.35, 1.4, 0.05, fill="white")
    text(s, 0.8, 4.7, 4.7, 1.4, d["label"], 17, "white", False, SANS, spacing=1.28)
    sz = autosize(d["body"], 6.6, 2.4, 15, 11)
    text(s, 6.5, 0.95, 6.1, 2.6, d["body"], sz, "ink", False, SANS, spacing=1.35)
    y = 3.95
    for k, v in d["side"]:
        box(s, 6.5, y, 1.65, 0.5, fill=al, rounded=0.1)
        text(s, 6.5, y + 0.11, 1.65, 0.3, k, 13, a, True, SERIF, align="c")
        text(s, 8.35, y + 0.1, 4.25, 0.4, v, 12.5, "inksoft", False, SANS, spacing=1.15)
        y += 0.66
    pagenum(s, i, n, "muted")


def L_list(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    tint = (i % 5 == 0)
    bg(s, "surface" if tint else "paper")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 27, "ink", SERIF, h=0.7)
    y0 = 1.58
    if d.get("lead"):
        lh = 0.26 * est_lines(d["lead"], 11.6, 13.5)
        text(s, 0.75, y0, 11.83, lh + 0.2, d["lead"], 13.5, "inksoft", False, SANS, spacing=1.28)
        y0 += lh + 0.25
    foot_h = 0.62 if d.get("foot") else 0.15
    avail = H - y0 - foot_h - 0.15
    if d.get("numbered"):
        items = d["numbered"]
        k = len(items); half = (k + 1) // 2
        rh = min(0.52, avail / half)
        for j, it in enumerate(items):
            col = j // half
            row = j % half
            x = 0.75 + col * 6.05
            y = y0 + row * rh
            box(s, x, y, 0.42, 0.42, fill=a, rounded=0.21)
            text(s, x, y + 0.09, 0.42, 0.28, str(j + 1), 13, "white", True, SERIF, align="c")
            text(s, x + 0.58, y + 0.06, 5.2, 0.42, it, 13.5, "ink", False, SANS, spacing=1.1)
        pagenum(s, i, n, a)
        if d.get("foot"):
            box(s, 0.75, H - foot_h - 0.08, 11.83, 0.02, fill="line")
            footnote(s, d["foot"], "ink", y=H - foot_h + 0.08, size=11)
        return
    items = d["items"]
    k = len(items)
    two = k >= 5
    cols = 2 if two else 1
    per = math.ceil(k / cols)
    cw = (11.83 - 0.32) / cols
    rh = avail / per
    for j, (t, dsc) in enumerate(items):
        col = j // per; row = j % per
        x = 0.75 + col * (cw + 0.32)
        y = y0 + row * rh
        box(s, x, y, cw, rh - 0.12, fill="paper" if tint else "surface", rounded=0.12)
        box(s, x, y, 0.06, rh - 0.12, fill=a, rounded=0.03)
        text(s, x + 0.26, y + 0.11, cw - 0.5, 0.3, t, 12.5, a, True, SANS)
        sz = autosize(dsc, cw - 0.5, rh - 0.62, 12.5, 8.0)
        text(s, x + 0.26, y + 0.42, cw - 0.5, rh - 0.55, dsc, sz, "ink", False, SANS, spacing=1.2)
    if d.get("foot"):
        box(s, 0.75, H - foot_h - 0.08, 11.83, 0.02, fill="line")
        footnote(s, d["foot"], "inksoft", y=H - foot_h + 0.08, size=10.5)
    pagenum(s, i, n, a)


def L_mnemonic(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, al)
    kicker(s, 0.75, 0.5, d["kicker"], a)
    title(s, 0.75, 0.82, 11.8, d["title"], 30, "ink", SERIF, h=0.7)
    text(s, 0.75, 1.62, 11.83, 0.6, d["lead"], 13.5, "inksoft", False, SANS, spacing=1.28)
    y = 2.42
    rh = (H - y - 0.75) / len(d["items"])
    for code, hook, dsc in d["items"]:
        box(s, 0.75, y, 11.83, rh - 0.14, fill="paper", rounded=0.14)
        box(s, 0.75, y, 1.45, rh - 0.14, fill=a, rounded=0.14)
        box(s, 1.6, y, 0.6, rh - 0.14, fill=a)
        text(s, 0.75, y + (rh - 0.14) / 2 - 0.22, 1.45, 0.44, code, 24, "white", True, SERIF, align="c")
        text(s, 2.45, y + 0.16, 3.3, 0.5, hook, 14, a, True, SERIF, italic=True)
        sz = autosize(dsc, 6.6, rh - 0.4, 13, 9.5)
        text(s, 5.95, y + 0.14, 6.5, rh - 0.3, dsc, sz, "ink", False, SANS, spacing=1.22)
        y += rh
    if d.get("foot"):
        footnote(s, d["foot"], "ink", y=H - 0.6, size=11)
    pagenum(s, i, n, a)


def L_definition(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, W, 2.75, fill=a)
    kicker(s, 0.75, 0.55, d["kicker"], al)
    text(s, 0.75, 0.92, 11.8, 0.8, d["term"], 46, "white", True, SERIF)
    sz = autosize(d["body"], 11.5, 1.0, 15, 11.5)
    text(s, 0.75, 1.8, 11.83, 1.0, d["body"], sz, "white", False, SANS, spacing=1.3)
    y = 3.1
    for f, dsc in d["formulas"]:
        box(s, 0.75, y, 11.83, 0.78, fill="surface", rounded=0.12)
        text(s, 1.05, y + 0.19, 4.3, 0.44, f, 19, a, True, SERIF)
        text(s, 5.7, y + 0.24, 6.6, 0.4, dsc, 12.5, "inksoft", False, SANS, spacing=1.1)
        y += 0.9
    if d.get("foot"):
        footnote(s, d["foot"], "ink", y=H - 0.72, size=11.5)
    pagenum(s, i, n, a)


def L_split(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 4.35, H, fill=al)
    kicker(s, 0.7, 0.62, d["kicker"], a, w=3.2)
    text(s, 0.7, 0.95, 3.4, 2.0, d["title"], 27, "ink", True, SERIF, spacing=0.98)
    box(s, 0.72, 2.95, 1.1, 0.045, fill=a)
    lsz = autosize(d["lead"], 3.3, 3.0, 13.5, 10)
    text(s, 0.7, 3.3, 3.4, 3.3, d["lead"], lsz, "inksoft", False, SANS, spacing=1.35)
    items = d["points"]
    y0 = 0.62
    foot_h = 0.72 if d.get("foot") else 0.2
    avail = H - y0 - foot_h - 0.15
    rh = avail / len(items)
    for t, dsc in items:
        box(s, 4.85, y0, 7.73, rh - 0.13, fill="surface", rounded=0.12)
        text(s, 5.1, y0 + 0.1, 7.2, 0.3, t, 12, a, True, SANS, caps=True)
        sz = autosize(dsc, 7.2, rh - 0.58, 12.5, 8.0)
        text(s, 5.1, y0 + 0.42, 7.2, rh - 0.5, dsc, sz, "ink", False, SANS, spacing=1.2)
        y0 += rh
    if d.get("foot"):
        box(s, 4.85, H - foot_h, 7.73, 0.02, fill="line")
        footnote(s, d["foot"], "inksoft", y=H - foot_h + 0.14, x=4.85, w=7.73, size=10.5)
    pagenum(s, i, n, a)


def L_takehome(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "ink")
    kicker(s, 0.75, 0.55, d["kicker"], al)
    title(s, 0.75, 0.88, 11.8, d["title"], 32, "white", SERIF, h=0.75)
    y = 1.95
    rh = 0.86
    for j, (t, dsc) in enumerate(d["points"]):
        box(s, 0.75, y, 11.83, rh - 0.1, fill="inksoft", rounded=0.12)
        box(s, 0.75, y, 0.9, rh - 0.1, fill=a, rounded=0.12)
        box(s, 1.2, y, 0.45, rh - 0.1, fill=a)
        text(s, 0.75, y + 0.16, 0.9, 0.45, str(j + 1), 22, "white", True, SERIF, align="c")
        text(s, 1.95, y + 0.1, 10.4, 0.3, t, 14, al, True, SANS)
        sz = autosize(dsc, 10.3, rh - 0.5, 12.5, 9)
        text(s, 1.95, y + 0.4, 10.4, rh - 0.45, dsc, sz, "white", False, SANS, spacing=1.2)
        y += rh
    if d.get("foot"):
        footnote(s, d["foot"], "muted", y=H - 0.55, size=10)
    pagenum(s, i, n, al)


LAYOUTS = {"cover": L_cover, "chapter": L_chapter, "figure": L_figure, "trap": L_trap,
           "photo": L_photo, "table": L_table, "compare": L_compare, "flow": L_flow,
           "quiz": L_quiz, "answer": L_answer, "bignumber": L_bignumber, "list": L_list,
           "mnemonic": L_mnemonic, "definition": L_definition, "split": L_split,
           "takehome": L_takehome}


def build(sb, out):
    prs = Presentation()
    prs.slide_width, prs.slide_height = Inches(W), Inches(H)
    blank = prs.slide_layouts[6]
    slides = sb["slides"]
    for i, d in enumerate(slides, 1):
        s = prs.slides.add_slide(blank)
        LAYOUTS[d["type"]](s, d, i, len(slides))
    prs.save(out)
    return len(slides)


if __name__ == "__main__":
    sb = json.load(open(os.path.join(ROOT, "storyboard.json"), encoding="utf-8"))
    out = os.path.join(ROOT, "Aparaty-ortodontyczne-rozdzial-7.pptx")
    k = build(sb, out)
    print(f"PPTX: {k} slajdów → {out}")

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Schematy dopracowane. Teraz wersja HTML.

**Claude created `render_html.py`**

```python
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

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Audyt wykrył jeden twardy błąd i trzy nieścisłości — poprawiam.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude shared: Aparaty-ortodontyczne-rozdzial-7.pptx, Aparaty-ortodontyczne-rozdzial-7.html, Aparaty-ortodontyczne-rozdzial-7.pdf, Fabryka-prezentacji-toolkit.zip**

_[Claude used Projects]_

Gotowe. 87 slajdów z całego rozdziału 7 — w tym 11 przerywników sekcji i 6 slajdów quizowych, więc realnie ok. 70 slajdów treści, dokładnie tak jak chciałeś.

**Co dostałeś:**

- **PPTX** — edytowalny, 16:9, Cambria + Calibri (obie są w standardowym Office, więc nic Ci się nie rozjedzie).
- **HTML** — samodzielny plik, działa offline, schematy wklejone jako inline SVG (ostre przy każdym zoomie). Sterowanie: ← → nawigacja, **O** = miniatury wszystkich slajdów naraz, **F** = pełny ekran, **Ctrl+P** = własny eksport do PDF.
- **PDF** — gotowy do rozesłania kursantom.
- **ZIP z silnikiem** — cały kod. Następny rozdział to podmiana treści w jednym pliku, nie budowanie od zera.

**Jak rozwiązałem „nie na jedno kopyto”:** 16 archetypów layoutu, a slajd dostaje archetyp na podstawie tego, CZYM jest — tabela porównawcza wygląda jak tabela, ciąg przyczynowo-skutkowy jak flow, pułapka egzaminacyjna ma własny czerwony layout, quiz ma ciemne tło. Efekt: różnorodność wynika z treści, a nie z losowania, więc nie ma chaosu. Każdy podrozdział ma też własny kolor akcentu.

**20 schematów narysowanych kodem** — biomechanika (centrum oporu, cztery kombinacje M/F, strefy nacisku i ciągnienia, oś czasu resorpcji), stopnie Schwarza, tabela sił, śruba Fischera, cztery aparaty grubołukowe na jednym podniebieniu, RPE vs SPE, elementy 1°/2°/3° w zamku, pięć faz Edgewise, trzy ciągi headgeara. Zero problemów licencyjnych, wszystko w Twoich kolorach i edytowalne.

**Zdjęcia kliniczne** zostawiłem jako opisane ramki („tu wklej: płytka przedsionkowa poliamidowa, widok od przodu z odsuniętą wargą”) — wstawiasz własne. Pamiętaj o anonimizacji RTG: dane pacjenta siedzą i w metadanych DICOM, i często wypalone w rogu obrazu.

**Weryfikacja:** puściłem osobnego agenta, który porównał ~250 danych — grubości drutów, siły w gramach, lata, nazwiska, kąty, rozmiary slotów, klucze quizów — z tekstem źródłowym. Znalazł jeden twardy błąd (miałem aparat Herbsta w złej kratce mapy rozdziału) i trzy nieścisłości. Wszystkie już poprawione w plikach, które dostałeś.

Jedno pytanie na przyszłość: mapa rozdziału (slajd 2) i schemat M/F to najgęstsze rycine w decku. Jeśli będziesz to puszczał na dużej sali, daj znać po pierwszych zajęciach, czy tekst na nich jest czytelny z ostatniego rzędu — mam w silniku jedno pokrętło (`FS` w `svgkit.py`), którym podbijam pismo we wszystkich schematach naraz.

## Human

to zrób mi prezkę z placeholderami na zdjecia i opisz mi dokladnie co tam ma byc - w sensie co wstawic, czy stock, czy zdjecie jakies z podryla, czy przypadek kliniczny 

takze zedytuj to

## Assistant

Jasne — dorabiam pełny system rycin: placeholdery w decku plus osobną specyfikację, co dokładnie w każdy z nich wstawić i skąd to wziąć.

**Claude created `shotlist.py`**

```python
# -*- coding: utf-8 -*-
"""Jedno źródło prawdy o rycinach: używane i przez deck (placeholdery), i przez listę rycin."""

# kind → (etykieta na badge, kolor akcentu, ryzyko RODO/licencyjne)
KINDS = {
    "MODEL":   ("MODEL GIPSOWY", "green",
                "Zero RODO, zero licencji. Najłatwiejsza do zdobycia klasa zdjęć — rób sam w gabinecie lub pracowni."),
    "APARAT":  ("APARAT NA STOLE", "teal",
                "Zero RODO. Aparat na neutralnym tle (szara/biała kartka, rozproszone światło). Też robisz sam."),
    "KLINIKA": ("WŁASNY PRZYPADEK", "orange",
                "Zdjęcie wewnątrzustne pacjenta — wymaga PISEMNEJ zgody na użycie w materiałach edukacyjnych i kadru bez cech identyfikujących."),
    "RTG":     ("WŁASNE RTG", "violet",
                "Anonimizacja obowiązkowa: dane pacjenta siedzą w metadanych DICOM i często są WYPALONE w rogu obrazu."),
    "STOCK":   ("KATALOG PRODUCENTA", "gold",
                "Napisz do producenta z prośbą o zgodę na użycie w materiałach szkoleniowych — zwykle zgadzają się chętnie, bo to dla nich reklama. Zgodę zachowaj na piśmie."),
    "CC":      ("ŹRÓDŁO OTWARTE", "teal",
                "Wikimedia Commons / Smart Servier Medical Art (CC BY 3.0). Sprawdź licencję PER PLIK i podaj atrybucję na slajdzie."),
}

SHOTS = [
 # ── 7.1 ─────────────────────────────────────────────────────────────
 dict(id="R-01", sec="7.1.1", name="Płytka przedsionkowa standardowa — trzy rozmiary", kind="APARAT",
      what="Trzy poliamidowe płytki obok siebie, od najmniejszej do największej, na jednolitym tle. Widoczna pętla z drutu z przodu. Jedna sztuka ustawiona bokiem, żeby było widać wygięcie w wymiarze pionowym.",
      src="Kup komplet (rozmiary 1–3) albo pożycz z gabinetu ortodontycznego i sfotografuj na szarej kartce. Telefon w trybie portretowym + światło z okna wystarczy.",
      caption="Płytka przedsionkowa standardowa poliamidowa w trzech rozmiarach (wg Schönherra, 1957): 1 — do 3. r.ż., 2 — 3.–5. r.ż., 3 — 5.–7. r.ż.",
      alt="Jeśli nie zdobędziesz kompletu — sfotografuj jedną sztukę i dopisz rozmiary tekstem na slajdzie."),
 dict(id="R-02", sec="7.1.1", name="Płytka przedsionkowa w ustach — widok od przodu", kind="KLINIKA",
      what="Dziecko z założoną płytką, warga odsunięta hakiem policzkowym. Musi być widać, że akryl przylega tylko do zębów przednich i sięga od sklepienia górnego do dolnego przedsionka, z UWOLNIONYMI wędzidełkami.",
      src="Własny przypadek z gabinetu (albo od kolegi ortodonty). Kadr od czubka nosa do bródki — bez oczu.",
      caption="Płytka przedsionkowa in situ. Zwróć uwagę na uwolnioną okolicę wędzidełek wargowych.",
      alt="Zamiennie: ta sama płytka nałożona na model gipsowy z zaznaczonym przebiegiem akrylu — bez RODO i prawie tak samo czytelne."),
 dict(id="R-03", sec="7.1.2", name="Trainer T4K — widok od przodu i z boku", kind="STOCK",
      what="Dwa ujęcia jednego aparatu. Od przodu: widoczne kanały na zęby obu łuków i skrzydełka (zapora językowa + zderzak wargowy). Z boku: elastyczne wały nagryzowe rozdzielające łuki.",
      src="Katalog Myofunctional Research Co. (producent trainerów) — poproś o zgodę na materiały szkoleniowe. Albo kup jeden aparat i sfotografuj samodzielnie.",
      caption="Trainer T4K — prefabrykowany aparat elastyczny. Kanały na zęby, wały nagryzowe, zapora językowa i zderzak wargowy.",
      alt="Jeśli chcesz uniknąć nazw handlowych — sfotografuj dowolny trainer i podpisz rodzajowo „aparat typu trainer”."),
 dict(id="R-04", sec="7.1.4", name="Płytka podniebienna z wałem skośnym — na modelu", kind="MODEL",
      what="Aparat założony na model gipsowy szczęki, ujęcie od przodu i lekko z dołu, żeby widać było SKOŚNY przebieg wału od kła do kła i jego oparcie na guzkach podniebiennych zębów przednich.",
      src="Poproś pracownię techniczną o wykonanie aparatu poglądowego albo sfotografuj archiwalny aparat na modelu.",
      caption="Płytka podniebienna z wałem skośnym. Wał biegnie od tyłu do przodu i ku górze — dolne siekacze ześlizgują się po nim do przodu, wysuwając żuchwę.",
      alt="Rysunek schematyczny — ale wtedy tracisz kontrast z wałem prostym, który jest sednem tego slajdu."),
 dict(id="R-05", sec="7.1.5", name="Odwrotny nagryz przed leczeniem równią", kind="KLINIKA",
      what="Zdjęcie wewnątrzustne od przodu, zwarcie centralne, widoczny zgryz krzyżowy przedni z odwrotnym nagryzem pionowym PRZEKRACZAJĄCYM 2 mm. Idealnie: para zdjęć przed/po.",
      src="Własny przypadek. Do pomiaru dołóż sondę periodontologiczną w kadrze — kursanci od razu widzą skalę.",
      caption="Zgryz krzyżowy przedni z odwrotnym nagryzem pionowym > 2 mm — warunek kwalifikacji do równi pochyłej.",
      alt="Modele gipsowe pacjenta ustawione w zwarciu — mniej efektowne, ale całkowicie wystarczające i bez RODO."),
 dict(id="R-06", sec="7.1.6", name="Czepiec z procą bródkową — pacjent z profilu", kind="KLINIKA",
      what="Ujęcie z profilu. Musi być widać przebieg gum POWYŻEJ stawu skroniowo-żuchwowego oraz sposób obejmowania bródki. Jeśli masz wariant z czterema gumami — pokaż go, bo to on jest opisany w źródle.",
      src="Własny przypadek albo aranżacja: załóż aparat na manekina/głowę fantomową i sfotografuj. Fantom rozwiązuje problem RODO w całości.",
      caption="Czepiec z procą bródkową. Przebieg ciągu nieco powyżej stawów skroniowo-żuchwowych jest przebiegiem najwłaściwszym.",
      alt="Rysunek poglądowy z zaznaczonym wektorem siły — ale wtedy dodaj ostrzeżenie o dyskopatii tekstem."),

 # ── 7.2 ─────────────────────────────────────────────────────────────
 dict(id="R-07", sec="7.2.1", name="Aktywator Andresena na modelach w artykulatorze", kind="MODEL",
      what="Widok boczny: dwie płyty połączone w jeden blok, modele rozklinowane zgodnie ze zgryzem konstrukcyjnym. Widoczne: łuk wargowy górny i sprężyna Coffina (lub dwie sprężyny podniebienne).",
      src="Pracownia techniczna — poproś o aparat poglądowy na modelach. To zdjęcie „pracuje” w decku najmocniej ze wszystkich.",
      caption="Aktywator Andresena osadzony na modelach w zgryzie konstrukcyjnym. Rozklinowanie na trzonowcach 4–6 mm.",
      alt="Sam aparat na stole — ale tracisz najważniejszą informację, czyli wzajemne położenie szczęk."),
 dict(id="R-08", sec="7.2.1", name="Pobieranie zgryzu konstrukcyjnego — wałek woskowy", kind="KLINIKA",
      what="Wałek woskowy o grubości 12 mm ułożony na dolnym łuku, dolne siekacze lekko zanurzone w przednim brzegu wałka. Idealnie sekwencja dwóch zdjęć: wałek na łuku → wałek z odbiciem po nagryzieniu.",
      src="Zainscenizuj na fantomie z modelami — nie potrzebujesz pacjenta i wychodzi czyściej niż w ustach.",
      caption="Zgryz konstrukcyjny: wałek woskowy grubości 12 mm, dolne siekacze zanurzone w jego przednim brzegu — to chroni wałek przed przemieszczeniem przy unoszeniu żuchwy.",
      alt="Zdjęcie samego wałka z gotowymi odciskami guzków, opisane strzałkami."),
 dict(id="R-09", sec="7.2.2", name="Otwarty aktywator Klammta", kind="APARAT",
      what="Widok od przodu, żeby było widać PUSTĄ przednią część (brak akrylu na wysokości siekaczy) — to jest cała różnica względem aktywatora. Widoczne dwa łuki wargowe i łuki protruzjne.",
      src="Pracownia techniczna albo archiwum gabinetu. Zestaw to zdjęcie w parze z R-07 na jednym slajdzie — kontrast robi robotę.",
      caption="Otwarty aktywator Klammta. Usunięcie akrylu z przedniej części łuków ułatwia mowę i, w razie potrzeby, oddychanie ustami.",
      alt="Rysunek schematyczny obok zdjęcia aktywatora — kontrast nadal czytelny."),
 dict(id="R-10", sec="7.2.3", name="Bionator Baltersa — typ podstawowy", kind="APARAT",
      what="Ujęcie od góry/od tyłu, żeby pokazać ODSŁONIĘTE podniebienie i przechodzący przez nie łuk językowy 1,2 mm z pętlą OTWARTĄ Z PRZODU. Widoczny łuk wargowy z pętlami odsuniętymi ~4 mm od zębów bocznych.",
      src="Pracownia techniczna. Jeżeli zdobędziesz też bionator odwrotny — pokaż oba, bo kierunek otwarcia pętli to klasyczne pytanie.",
      caption="Bionator Baltersa, typ podstawowy. Pętla łuku językowego otwarta z PRZODU — obniża i wysuwa język.",
      alt="Schemat rysunkowy pętli językowej w dwóch wariantach (podstawowy vs odwrotny)."),
 dict(id="R-11", sec="7.2.8", name="Regulator funkcji Fränkla — aparat i in situ", kind="APARAT",
      what="Dwa ujęcia. 1) Aparat na stole od przodu: dwie tarcze przedsionkowe, peloty wargowe, łuk podniebienny, ciernie. 2) Aparat w ustach lub na modelu — kluczowe, żeby było widać, że tarcze są ODSUNIĘTE od wyrostka o ~2 mm.",
      src="Pracownia techniczna (aparat) + własny przypadek albo model (in situ). Fränkel jest wizualnie najbardziej „nieoczywisty” z całego rozdziału — bez zdjęcia kursant go sobie nie wyobrazi.",
      caption="Regulator funkcji Fränkla. Główna masa aparatu leży w przedsionku; tarcze odsunięte od zębów i wyrostków o 2 mm.",
      alt="Sam aparat + nasz schemat przekroju poprzecznego (slajd obok) — to już wystarczy do zrozumienia mechanizmu."),

 # ── 7.3 ─────────────────────────────────────────────────────────────
 dict(id="R-12", sec="7.3.1", name="Aparat sprężynowy — Bimler albo kinetor", kind="APARAT",
      what="Ujęcie boczne pokazujące SPRĘŻYSTE połączenie drutowe między częścią górną a dolną — to jedyna rzecz, która odróżnia tę grupę od aktywatorów. Dobrze, jeśli widać tylne pętle służące do aktywacji.",
      src="Archiwum pracowni — te aparaty są dziś rzadkie, więc pytaj starszych techników. Jedno zdjęcie na całą sekcję 7.3 wystarczy.",
      caption="Aparat sprężynowy Bimlera. Płyty połączone sprężystym drutem — stąd nazwa „leczenie dynamiczno-czynnościowe” (Schwarz).",
      alt="Jeśli nie znajdziesz aparatu — pokaż sam schemat sprężyn sinusoidalnych Karłowskiej z wektorami F1/F2."),

 # ── 7.4 ─────────────────────────────────────────────────────────────
 dict(id="R-13", sec="7.4.1", name="Płyta aktywna Schwarza — makro elementów", kind="APARAT",
      what="Zdjęcie z góry, ostre, blisko. Podpisz strzałkami cztery elementy: klamra grotowa (widoczne DWA groty w przestrzeniach międzyzębowych), śruba Fischera na środku, łuk wargowy, linia przecięcia płyty.",
      src="Pracownia techniczna. To najczęściej stosowany aparat ruchomy w ogóle — powinien być na zdjęciu, nie na rysunku.",
      caption="Płyta aktywna Schwarza. Klamry grotowe z drutu 0,7 mm — najczęściej po dwa groty na klamrę.",
      alt="Zdjęcie samej klamry grotowej w makro + osobne zdjęcie śruby — dwa mniejsze kadry zamiast jednego dużego."),
 dict(id="R-14", sec="7.4.6", name="Rozkręcanie śruby kluczykiem", kind="MODEL",
      what="Dłoń wprowadzająca kluczyk w otwór śruby, aparat trzymany w drugiej ręce lub na modelu. Chodzi o pokazanie GESTU, który pacjent ma wykonać raz w tygodniu o ćwierć obrotu.",
      src="Zainscenizuj sam — aparat + kluczyk + Twoja dłoń. Dwie minuty roboty, a kursantom zostaje w głowie „90° = 0,2 mm”.",
      caption="Aktywacja śruby: 1/4 skoku (90°) raz w tygodniu = 0,2 mm poszerzenia, czyli prawie 1 mm miesięcznie.",
      alt="Sam schemat śruby (mamy go w decku) — zdjęcie jest tu bonusem, nie koniecznością."),
 dict(id="R-15", sec="7.4.5", name="Twin Block na modelach — widok boczny", kind="MODEL",
      what="Ujęcie boczne w zwarciu: dwa bloki kontaktujące się SKOŚNĄ powierzchnią prowadzącą. Dorysuj lub nałóż kątomierz pokazujący nachylenie 70° do płaszczyzny zgryzu.",
      src="Pracownia techniczna. Kąt 70° to konkretna liczba egzaminacyjna — zdjęcie z zaznaczonym kątem jest lepsze niż zdanie w tekście.",
      caption="Twin Block wg Clarka. Powierzchnia skośna nachylona pod kątem 70° do płaszczyzny zgryzu prowadzi żuchwę ku przodowi.",
      alt="Schemat rysunkowy dwóch bloków z zaznaczonym kątem."),

 # ── 7.5 ─────────────────────────────────────────────────────────────
 dict(id="R-16", sec="7.5.1", name="Aparat Herbsta w ustach — widok boczny", kind="KLINIKA",
      what="Zdjęcie boczne przy rozwartych ustach: rurka prowadząca od pierścienia na górnej szóstce, trzpień do dolnej czwórki. Idealnie para zdjęć: zwarcie i rozwarcie — widać ruch teleskopu.",
      src="Własny przypadek albo poproś ortodontę o udostępnienie dokumentacji. Herbst jest na tyle charakterystyczny wizualnie, że jedno zdjęcie tłumaczy całą konstrukcję.",
      caption="Aparat Herbsta — „sztuczny staw” między szczęką a żuchwą. Teleskop biegnie od pierwszego trzonowca górnego do pierwszego przedtrzonowca dolnego.",
      alt="Aparat na modelach (pracownia) — bez RODO i równie czytelnie."),

 # ── 7.6 ─────────────────────────────────────────────────────────────
 dict(id="R-17", sec="7.6", name="Resorpcja wierzchołków korzeni w RTG", kind="RTG",
      what="Zdjęcie pantomograficzne lub celowane pokazujące skrócenie i zaokrąglenie wierzchołków korzeni siekaczy górnych po leczeniu aparatem stałym. Zaznacz strzałkami i dołóż zdjęcie sprzed leczenia, jeśli masz.",
      src="Archiwum RTG własne lub zaprzyjaźnionej pracowni. To jest wizualny argument za tym, dlaczego nie wolno przekraczać IV stopnia Schwarza.",
      caption="Resorpcja wierzchołków korzeni — kliniczna konsekwencja sił przekraczających fizjologiczną tolerancję przyzębia.",
      alt="Pomiń — sekcja biomechaniki ma już komplet własnych schematów i broni się bez zdjęcia.",
      optional=True),

 # ── 7.7 ─────────────────────────────────────────────────────────────
 dict(id="R-18", sec="7.7", name="Miniimplant wprowadzony w wyrostek zębodołowy", kind="KLINIKA",
      what="Zdjęcie wewnątrzustne: miniimplant między korzeniami, sprężynka NiTi łącząca go z przemieszczanym zębem. Widoczna główka miniimplantu ponad dziąsłem.",
      src="Własny przypadek albo dokumentacja od ortodonty. Alternatywnie: katalog producenta (Dentaurum, Forestadent) po uzyskaniu zgody.",
      caption="Miniimplant ortodontyczny jako wewnątrzustne pozazębowe zakotwienie maksymalne. Sprężynka NiTi działa siłą 50–150 g.",
      alt="Zdjęcie samego miniimplantu obok linijki — pokazuje skalę, a to bywa najbardziej zaskakujące dla studentów."),
 dict(id="R-19", sec="7.7", name="RTG kontrolne z miniimplantem", kind="RTG",
      what="Zdjęcie celowane pokazujące położenie miniimplantu WZGLĘDEM korzeni sąsiednich zębów. Sedno przekazu: nie uszkodzić korzenia.",
      src="Archiwum własne. Jeśli masz przypadek z implantem zbyt blisko korzenia — tym lepiej, to najlepszy materiał dydaktyczny.",
      caption="Kontrola radiologiczna położenia miniimplantu. Ryzyko uszkodzenia korzenia jest głównym powikłaniem tej metody.",
      alt="Pomiń, jeśli nie masz materiału — R-18 wystarcza do zilustrowania sekcji.",
      optional=True),

 # ── 7.8 ─────────────────────────────────────────────────────────────
 dict(id="R-20", sec="7.8.1", name="Quad-Helix zacementowany — widok podniebienia", kind="KLINIKA",
      what="Zdjęcie zwierciadlane podniebienia: cztery pętle korpusu i ramiona boczne przylegające do powierzchni podniebiennych. Widoczne pierścienie na pierwszych trzonowcach.",
      src="Własny przypadek + lusterko wewnątrzustne. Zdjęcia zwierciadlane podniebienia są łatwe technicznie i całkowicie anonimowe.",
      caption="Quad-Helix zacementowany w formie zaktywowanej. Rozpiętość aktywna większa o połowę szerokości zęba trzonowego.",
      alt="Aparat na modelu gipsowym szczęki — zero RODO, praktycznie ta sama informacja."),
 dict(id="R-21", sec="7.8.6", name="Lip-bumper in situ — przedsionek żuchwy", kind="KLINIKA",
      what="Widok od przodu z odsuniętą wargą dolną. Musi być widać ODSTĘP łuku od powierzchni wargowych (1,5–2 mm z przodu) i akrylową pelotę od kła do kła.",
      src="Własny przypadek. Odstęp jest tu sednem — bez niego aparat nie odsuwa mięśni i nie działa.",
      caption="Lip-bumper, poziom I wg Greenfielda. Odstęp 1,5–2 mm od powierzchni wargowych, 3–6 mm poniżej brzegu siecznego.",
      alt="Aparat na modelu żuchwy z zaznaczonym odstępem — mamy już schemat trzech poziomów, więc to tylko uzupełnienie."),
 dict(id="R-22", sec="7.8.10", name="Diastema po rozsunięciu szwu podniebiennego", kind="KLINIKA",
      what="Zdjęcie od przodu: szeroka szpara między jedynkami górnymi w trakcie aktywnej fazy RPE. Idealnie para: w trakcie ekspansji → po samoistnym zamknięciu.",
      src="Własny przypadek — to najbardziej spektakularne zdjęcie w całym rozdziale i kursanci je zapamiętają.",
      caption="Diastema powstała w wyniku rozsunięcia szwu podniebiennego. Zamyka się SAMOISTNIE dzięki ciągnięciu włókien dziąsłowych nadprzegrodowych.",
      alt="Wikimedia Commons — hasło „rapid palatal expansion”; sprawdź licencję per plik (część zdjęć jest na CC BY-SA)."),
 dict(id="R-23", sec="7.8.10", name="Aparat Hyrax w jamie ustnej", kind="KLINIKA",
      what="Zdjęcie zwierciadlane podniebienia: korpus śruby w linii szwu, po dwa ramiona z drutu 1,5 mm z każdej strony, dolutowane do pierścieni na trzonowcach i przedtrzonowcach.",
      src="Własny przypadek albo model demonstracyjny od producenta śrub. Zestaw na jednym slajdzie z R-22 — konstrukcja plus jej efekt.",
      caption="Aparat Biedermanna ze śrubą Hyrax. Zakres poszerzenia w asortymencie: 7–15 mm.",
      alt="Sama śruba Hyrax na białym tle (katalog producenta) + nasz schemat RPE/SPE."),

 # ── 7.9 ─────────────────────────────────────────────────────────────
 dict(id="R-24", sec="7.9.7", name="Gumki separacyjne między zębami", kind="KLINIKA",
      what="Makro na przestrzeń międzyzębową z założoną gumką separacyjną — połowa gumki poniżej punktu stycznego. Można w kadrze pokazać kleszcze separacyjne.",
      src="Własny przypadek albo fantom z modelami. Fantom robi tu robotę idealnie i pozwala zrobić ostre makro bez pośpiechu.",
      caption="Separacja gumkami separacyjnymi. Minimalny czas: 24 godziny. Gumki zawierają barwnik kontrastujący na RTG — na wypadek wepchnięcia pod dziąsło.",
      alt="Zdjęcie samych gumek i kleszczy na stole — słabsze, ale wystarczy."),
 dict(id="R-25", sec="7.9.7", name="Sekwencja montażu aparatu stałego", kind="KLINIKA",
      what="Trzy kadry w rzędzie: (1) wytrawione szkliwo o KREDOWOBIAŁEJ barwie, (2) zamek pozycjonowany pęsetą, (3) gotowy łuk NiTi zaligaturowany kolorowymi gumkami.",
      src="Własny przypadek — zrób serię podczas jednej wizyty zakładania aparatu. To najlepiej wykorzystany kwadrans fotograficzny w całym kursie.",
      caption="Montaż aparatu stałego: wytrawienie → pozycjonowanie zamka → łuk fazy niwelizacji.",
      alt="Pojedyncze zdjęcie założonego aparatu — traci walor sekwencji, ale nadal działa."),
 dict(id="R-26", sec="7.9.2", name="Zestaw łuków ortodontycznych", kind="STOCK",
      what="Kilka łuków ułożonych równolegle i podpisanych: SS okrągły, SS czworokątny, NiTi, TMA, twist-flex. Widoczna różnica przekroju (okrągły vs czworokątny) — to sedno techniki Edgewise.",
      src="Twoja szuflada w gabinecie albo katalog dystrybutora (Ormco, 3M, Dentaurum) po uzyskaniu zgody.",
      caption="Łuki ortodontyczne. Mechanizm krawędziowy (Edgewise) wymaga drutu CZWOROKĄTNEGO w szczelinie zamka.",
      alt="Nasz schemat stopów wystarcza merytorycznie — zdjęcie dodaje realizmu, nie treści.",
      optional=True),
 dict(id="R-27", sec="7.9.9", name="Aparat językowy — zamki od strony podniebiennej", kind="KLINIKA",
      what="Zdjęcie zwierciadlane łuku górnego: zamki naklejone na powierzchniach podniebiennych, łuk o kształcie GRZYBOWATYM (mushroom arch) z załamaniem między przedtrzonowcami a kłami.",
      src="Trudne do zdobycia — technika językowa jest niszowa. Poproś ortodontę pracującego w tej technice albo napisz do dystrybutora systemu Incognito.",
      caption="Aparat językowy. Kształt grzybowaty łuku wynika z załamania krzywizny między powierzchniami przedtrzonowców i kłów (Fujita, 1979).",
      alt="Zdjęcie pacjenta z założonym aparatem językowym w uśmiechu — pokazuje główny argument metody, czyli pełną niewidoczność."),
 dict(id="R-28", sec="7.9.7", name="Odwapnienia po zdjęciu aparatu stałego", kind="KLINIKA",
      what="Białe plamy odwapnionego szkliwa na powierzchniach wargowych, w kształcie obrysu zdjętych zamków. Zdjęcie od przodu, po polerowaniu.",
      src="Własny przypadek — niestety materiału zwykle nie brakuje. To najsilniejszy możliwy argument za trzecim zadaniem przechodnim każdej fazy: HIGIENĄ.",
      caption="Odwapnienia szkliwa po leczeniu aparatem stałym. Higiena figuruje jako zadanie przechodnie we WSZYSTKICH pięciu fazach leczenia — właśnie dlatego.",
      alt="Wikimedia Commons — hasło „white spot lesions orthodontics”; sprawdź licencję per plik."),

 # ── 7.10 ────────────────────────────────────────────────────────────
 dict(id="R-29", sec="7.10.1", name="Headgear założony na pacjencie — profil", kind="KLINIKA",
      what="Ujęcie z profilu z widocznym oparciem na głowie (czepek albo opaska karkowa) i łukiem zewnętrznym. Najlepiej trzy kadry pokazujące ciąg wysoki, prosty i niski — wtedy schemat wektorów obok staje się oczywisty.",
      src="Fantom albo manekin z założonym aparatem — rozwiązuje RODO i pozwala spokojnie ustawić trzy warianty.",
      caption="Headgear. Rodzaj oparcia na głowie nadaje kierunek sile: ciemieniowo-potyliczny, kombinowany albo karkowy.",
      alt="Sam łuk twarzowy na stole + nasz schemat trzech ciągów."),
 dict(id="R-30", sec="7.10.2", name="Maska twarzowa Delaire'a", kind="STOCK",
      what="Aparat na pacjencie lub fantomie: podpórka bródkowa, nakładka czołowa, pionowa ramka i pozioma poprzeczka na wysokości szpary ust z zaczepionymi wyciągami elastycznymi.",
      src="Katalog producenta (Petit, Delaire) po uzyskaniu zgody albo fantom z założoną maską.",
      caption="Maska twarzowa Delaire'a (reverse Headgear). Siły do 400 g na stronę przy działaniu na zęby, do 800 g przy naciągu rozłożonym na całą szczękę.",
      alt="Rysunek poglądowy — konstrukcja jest prosta i da się ją zrozumieć ze schematu."),
 dict(id="R-31", sec="7.10.3", name="Alignery z zaczepami kompozytowymi", kind="KLINIKA",
      what="Dwa kadry: (1) zęby z naklejonymi zaczepami kompozytowymi BEZ nakładki — widać kształt zaczepów, (2) ta sama sytuacja z założoną przezroczystą szyną.",
      src="Własny przypadek albo katalog Align Technology. Zaczepy są tu kluczowe — bez nich nie uzyskasz ekstruzji, intruzji ani rotacji.",
      caption="Szyny termoformowalne z zaczepami kompozytowymi. Bez zaczepów ekstruzja, intruzja i rotacja są niezwykle trudne do uzyskania.",
      alt="Sama szyna na modelu — ale wtedy dopisz, gdzie byłyby zaczepy."),

 # ── 7.11 ────────────────────────────────────────────────────────────
 dict(id="R-32", sec="7.11.1", name="Retainer stały FSWR 3–3 — makro", kind="KLINIKA",
      what="Zdjęcie zwierciadlane od strony językowej dolnych zębów przednich. Musi być widać, że kompozyt jest na KAŻDYM zębie osobno, a drut w przestrzeniach międzyzębowych pozostaje NIEPOKRYTY.",
      src="Własny przypadek + lusterko. To jest zdjęcie, na którym najlepiej widać różnicę między retainerem zrobionym dobrze a zalanym kompozytem na całej długości.",
      caption="Retainer FSWR. Drut nie jest pokryty kompozytem w przestrzeniach międzyzębowych — to zapewnia zębom fizjologiczną ruchomość.",
      alt="Model gipsowy z naklejonym retainerem — dydaktycznie prawie równoważny."),
 dict(id="R-33", sec="7.11.1", name="Płyta Hawleya", kind="APARAT",
      what="Widok z góry: łuk wargowy o kształcie łuku IDEALNEGO z zapasowymi pętlami U, przylutowany do klamer Adamsa (a nie wpuszczony w akryl — to szczegół egzaminacyjny).",
      src="Pracownia techniczna albo archiwum gabinetu. Aparat jest pospolity, więc zdobycie go jest trywialne.",
      caption="Płyta Hawleya. Łuk wargowy z drutu 0,8 mm jest LUTOWANY do klamer Adamsa, nie wpuszczany w płytę akrylową.",
      alt="Zdjęcie dowolnego aparatu retencyjnego ruchomego, podpisane rodzajowo."),
 dict(id="R-34", sec="7.11", name="Nawrót stłoczeń dolnych siekaczy", kind="KLINIKA",
      what="Para zdjęć tego samego pacjenta: bezpośrednio po zdjęciu aparatu i kilka lat później, ze stłoczeniem w odcinku przednim żuchwy. Podpisz odstęp czasu.",
      src="Archiwum własne lub zaprzyjaźnionego gabinetu. To zdjęcie robi za ilustrację liczby „30% po 10 latach” z Seattle.",
      caption="Nawrót stłoczeń w odcinku przednim żuchwy. Odległość międzykłowa zmniejsza się w kolejnych dekadach życia niezależnie od leczenia.",
      alt="Modele gipsowe z dwóch punktów czasowych ustawione obok siebie — jeszcze wymowniejsze, bo można je obrócić i pokazać na żywo."),
]

BY_ID = {s["id"]: s for s in SHOTS}


def get(*ids):
    return [BY_ID[i] for i in ids]


if __name__ == "__main__":
    from collections import Counter
    c = Counter(s["kind"] for s in SHOTS)
    print(f"Rycin: {len(SHOTS)}  (opcjonalnych: {sum(1 for s in SHOTS if s.get('optional'))})")
    for k, v in c.most_common():
        print(f"  {KINDS[k][0]:22s} {v}")

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

Teraz te same layouty w wersji HTML.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

Placeholdery działają. Teraz osobny dokument ze specyfikacją każdej ryciny.

**Claude created `render_shotlist.py`**

```python
# -*- coding: utf-8 -*-
"""Lista rycin — dokument produkcyjny A4 (HTML → PDF)."""
import os, sys, html, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shotlist import SHOTS, KINDS

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")


def E(s):
    return html.escape(s or "")


SECTIONS = {
    "7.1": "Aparaty w uzębieniu mlecznym i mieszanym",
    "7.2": "Aparaty czynnościowe",
    "7.3": "Aparaty sprężynowe",
    "7.4": "Aparaty mechaniczne",
    "7.5": "Aparaty stałe czynnościowe",
    "7.6": "Biomechanika ruchu zębów",
    "7.7": "Miniimplanty ortodontyczne",
    "7.8": "Aparaty stałe grubołukowe",
    "7.9": "Aparaty stałe cienkołukowe",
    "7.10": "Inne aparaty",
    "7.11": "Retencja wyników leczenia",
}


def sec_key(s):
    parts = s["sec"].split(".")
    return ".".join(parts[:2])


CSS = r"""
@page{size:A4 portrait;margin:14mm 13mm 16mm}
:root{
 --ink:#0F1B2D;--inksoft:#3A4A61;--paper:#FAF8F4;--surface:#ECE6DC;--line:#C9C1B4;
 --teal:#0F8B8D;--teald:#0A6265;--teall:#D3EAEA;--orange:#E36414;--orangel:#FBE3D2;
 --violet:#6D5BD0;--violetl:#E4E0F8;--gold:#C99A2E;--goldl:#F7EBCF;--red:#C42E2E;--redl:#F8DCDC;
 --green:#2E7D5B;--greenl:#D8EDE3;--muted:#7C8AA0;
 --sans:"Calibri","Carlito","Trebuchet MS",system-ui,sans-serif;
 --serif:"Cambria","Caladea",Georgia,serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:var(--sans);color:var(--ink);background:#fff;font-size:10pt;line-height:1.45}
h1,h2,h3{font-family:var(--serif);font-weight:700;line-height:1.15}
.cover{background:var(--ink);color:#fff;padding:26mm 18mm;margin:-14mm -13mm 10mm;
 page-break-after:always;min-height:255mm;display:flex;flex-direction:column}
.cover .kick{font-size:8.5pt;letter-spacing:.18em;text-transform:uppercase;color:var(--teall);font-weight:700}
.cover h1{font-size:30pt;margin:8mm 0 4mm}
.cover .sub{font-size:12pt;color:var(--teall);max-width:130mm;line-height:1.5}
.cover .rule{width:34mm;height:1.2mm;background:var(--teal);margin:8mm 0}
.legend{margin-top:auto;display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.lg{background:#1c2739;border-radius:3mm;padding:5mm}
.lg b{display:block;font-size:8.5pt;letter-spacing:.1em;text-transform:uppercase;margin-bottom:2mm}
.lg p{font-size:8.5pt;color:#c3cdda;line-height:1.45}
.lg .cnt{float:right;font-family:var(--serif);font-size:14pt;color:#fff;line-height:1}
.rules{margin-top:6mm;background:#2a1a16;border-left:1.2mm solid var(--orange);border-radius:2mm;padding:5mm}
.rules b{color:#ffb287;font-size:8.5pt;letter-spacing:.1em;text-transform:uppercase}
.rules p{font-size:8.5pt;color:#e4d6cf;margin-top:2mm;line-height:1.5}

h2.sec{font-size:15pt;margin:7mm 0 3mm;padding-bottom:2mm;border-bottom:.6mm solid var(--ink);
 page-break-after:avoid}
h2.sec span{font-family:var(--sans);font-size:9pt;font-weight:700;color:var(--muted);
 letter-spacing:.1em;text-transform:uppercase;display:block;margin-bottom:1mm}
.card{border:.35mm solid var(--line);border-radius:3mm;padding:4.5mm 5mm;margin-bottom:4mm;
 page-break-inside:avoid;background:var(--paper)}
.hd{display:grid;grid-template-columns:20mm 1fr auto;gap:4mm;align-items:start;
 border-bottom:.3mm solid var(--line);padding-bottom:3mm;margin-bottom:3mm}
.id{font-family:var(--serif);font-size:17pt;font-weight:700;color:var(--k)}
.id small{display:block;font-family:var(--sans);font-size:7pt;color:var(--muted);font-weight:700;
 letter-spacing:.08em;margin-top:.5mm}
.nm{font-size:11.5pt;font-weight:700;line-height:1.25}
.nm em{display:block;font-style:normal;font-size:8pt;color:var(--muted);font-weight:400;margin-top:1mm}
.badge{background:var(--k);color:#fff;font-size:7.5pt;font-weight:700;letter-spacing:.08em;
 text-transform:uppercase;padding:1.5mm 3mm;border-radius:6mm;white-space:nowrap}
.chk{width:6mm;height:6mm;border:.4mm solid var(--muted);border-radius:1.2mm;margin-top:2mm}
.row{display:grid;grid-template-columns:26mm 1fr;gap:4mm;margin-bottom:2.5mm}
.row b{font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:700;
 padding-top:.6mm}
.row p{font-size:9.5pt;line-height:1.5}
.row.cap p{font-style:italic;background:var(--surface);border-radius:2mm;padding:2.5mm 3.5mm;font-size:9pt}
.row.alt p{color:var(--muted);font-size:9pt}
.risk{background:var(--kl);border-radius:2mm;padding:2.5mm 3.5mm;font-size:8.5pt;color:var(--ink);
 margin-top:1mm}
.risk b{color:var(--k);font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase}
.opt{display:inline-block;background:var(--surface);color:var(--muted);font-size:7pt;font-weight:700;
 letter-spacing:.1em;text-transform:uppercase;padding:1mm 2.5mm;border-radius:5mm;margin-left:2mm}
.k-teal{--k:var(--teal);--kl:var(--teall)} .k-orange{--k:var(--orange);--kl:var(--orangel)}
.k-violet{--k:var(--violet);--kl:var(--violetl)} .k-gold{--k:var(--gold);--kl:var(--goldl)}
.k-green{--k:var(--green);--kl:var(--greenl)} .k-red{--k:var(--red);--kl:var(--redl)}
.foot{margin-top:8mm;padding-top:3mm;border-top:.3mm solid var(--line);font-size:8pt;color:var(--muted)}
"""


def build_html():
    from collections import Counter
    cnt = Counter(s["kind"] for s in SHOTS)
    order = ["MODEL", "APARAT", "KLINIKA", "RTG", "STOCK", "CC"]
    legend = ""
    for k in order:
        if not cnt.get(k):
            continue
        lab, col, risk = KINDS[k]
        legend += (f'<div class="lg k-{col}"><span class="cnt">{cnt[k]}</span>'
                   f'<b style="color:var(--k)">{E(lab)}</b><p>{E(risk)}</p></div>')

    body = ""
    last = None
    for s in sorted(SHOTS, key=lambda x: (float(sec_key(x).split(".")[1]), x["id"])):
        sk = sec_key(s)
        if sk != last:
            last = sk
            body += f'<h2 class="sec"><span>Rozdział {E(sk)}</span>{E(SECTIONS[sk])}</h2>'
        lab, col, risk = KINDS[s["kind"]]
        opt = '<span class="opt">opcjonalna</span>' if s.get("optional") else ""
        body += f"""<div class="card k-{col}">
 <div class="hd">
   <div class="id">{E(s['id'])}<small>{E(s['sec'])}</small></div>
   <div class="nm">{E(s['name'])}{opt}<em>Slajd oznaczony w decku tym samym numerem</em></div>
   <div style="text-align:right"><div class="badge">{E(lab)}</div><div class="chk"></div></div>
 </div>
 <div class="row"><b>Co ma być widoczne</b><p>{E(s['what'])}</p></div>
 <div class="row"><b>Skąd to wziąć</b><p>{E(s['src'])}</p></div>
 <div class="row cap"><b>Podpis pod ryciną</b><p>{E(s['caption'])}</p></div>
 <div class="row alt"><b>Jeśli nie zdobędziesz</b><p>{E(s['alt'])}</p></div>
 <div class="risk"><b>{E(lab)}</b><br>{E(risk)}</div>
</div>"""

    n_opt = sum(1 for s in SHOTS if s.get("optional"))
    doc = f"""<!doctype html><html lang="pl"><head><meta charset="utf-8">
<title>Lista rycin — Aparaty profilaktyczne i lecznicze</title><style>{CSS}</style></head><body>
<div class="cover">
  <div class="kick">Kurs na LDEK · dokument produkcyjny</div>
  <h1>Lista rycin</h1>
  <div class="rule"></div>
  <div class="sub">Ortodoncja, rozdział 7 — „Aparaty profilaktyczne i lecznicze”.<br>
  {len(SHOTS)} ponumerowanych rycin (R-01…R-{len(SHOTS):02d}), z czego {n_opt} opcjonalne.
  Numer w tym dokumencie odpowiada numerowi na placeholderze w prezentacji.</div>
  <div class="rules">
    <b>Czego NIE wolno użyć na kursie komercyjnym</b>
    <p>Skany z podręczników — objęte prawem autorskim. · Radiopaedia — licencja CC BY-NC-SA, człon
    <i>non-commercial</i> wyklucza kurs płatny. · Obrazy medyczne generowane przez AI — halucynują
    anatomię (dodatkowe korzenie, kanały donikąd), a kursanci to wyłapią i stracisz wiarygodność.</p>
    <p><b style="color:#ffb287">Anonimizacja RTG:</b> dane pacjenta są w DWÓCH miejscach — w metadanych
    DICOM oraz wypalone bezpośrednio w rogu obrazu. Sam eksport do JPG nie usuwa nadruku, trzeba wykadrować.</p>
    <p><b style="color:#ffb287">Zdjęcia wewnątrzustne:</b> pisemna zgoda pacjenta na wykorzystanie
    w materiałach edukacyjnych. Kadr od czubka nosa do bródki — bez oczu i bez cech identyfikujących.</p>
  </div>
  <div class="legend">{legend}</div>
</div>
{body}
<div class="foot">Kolejność pracy, która oszczędza najwięcej czasu: najpierw jedno popołudnie w pracowni
technicznej (11 rycin typu MODEL GIPSOWY i APARAT NA STOLE — bez zgód i bez licencji), potem seria zdjęć
podczas normalnych wizyt, na końcu to, co wymaga polowania na konkretny przypadek.</div>
</body></html>"""
    return doc


if __name__ == "__main__":
    out_html = os.path.join(ROOT, "Lista-rycin.html")
    with open(out_html, "w", encoding="utf-8") as f:
        f.write(build_html())
    print(f"HTML: {out_html}")

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

**Claude created `make_tracker.py`**

```python
# -*- coding: utf-8 -*-
"""Arkusz do odhaczania rycin: status, terminy, pełny brief."""
import os, sys, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shotlist import SHOTS, KINDS
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
INK, TEAL, MUTED, YELLOW = "0F1B2D", "0F8B8D", "7C8AA0", "FFF6D6"
HEAD = PatternFill("solid", fgColor=INK)
BANDS = PatternFill("solid", fgColor="F2EFE9")
EDIT = PatternFill("solid", fgColor=YELLOW)
THIN = Side(style="thin", color="D5CFC4")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
F = "Arial"


def slide_map():
    m = {}
    sb = json.load(open(os.path.join(ROOT, "storyboard.json"), encoding="utf-8"))
    for i, d in enumerate(sb["slides"], 1):
        if d.get("type") == "photo":
            m[d["shot"]["id"]] = i
        elif d.get("type") == "photostrip":
            for x in d["shots"]:
                m[x["id"]] = i
    return m


def style_header(ws, row, cols, widths):
    for j, (c, w) in enumerate(zip(cols, widths), 1):
        cell = ws.cell(row=row, column=j, value=c)
        cell.font = Font(name=F, bold=True, size=9, color="FFFFFF")
        cell.fill = HEAD
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        cell.border = BOX
        ws.column_dimensions[get_column_letter(j)].width = w
    ws.row_dimensions[row].height = 30


def build():
    SM = slide_map()
    wb = Workbook()

    # ── arkusz 1: postęp ────────────────────────────────────────────
    ws = wb.active
    ws.title = "Lista rycin"
    ws.sheet_view.showGridLines = False

    ws["A1"] = "LISTA RYCIN — Aparaty profilaktyczne i lecznicze (ortodoncja, rozdz. 7)"
    ws["A1"].font = Font(name=F, bold=True, size=14, color=INK)
    ws["A2"] = "Wypełniaj TYLKO kolumny na żółtym tle: Status, Kto robi, Termin, Plik, Uwagi. Reszta jest opisem ryciny."
    ws["A2"].font = Font(name=F, size=9, color=MUTED)

    first = 8                      # pierwszy wiersz danych
    last = first + len(SHOTS) - 1
    stat_col = "F"

    kpi = [("Rycin łącznie", f'=COUNTA(A{first}:A{last})'),
           ("Zrobione", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"zrobione")'),
           ("W toku", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"w toku")'),
           ("Do zrobienia", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"do zrobienia")'),
           ("Pominięte", f'=COUNTIF({stat_col}{first}:{stat_col}{last},"pominięta")'),
           ("% ukończenia", f'=IFERROR(COUNTIF({stat_col}{first}:{stat_col}{last},"zrobione")'
                            f'/(COUNTA(A{first}:A{last})-COUNTIF({stat_col}{first}:{stat_col}{last},"pominięta")),0)')]
    for j, (lab, formula) in enumerate(kpi):
        c1 = ws.cell(row=4, column=1 + j * 2, value=lab)
        c1.font = Font(name=F, bold=True, size=8, color=MUTED)
        c2 = ws.cell(row=5, column=1 + j * 2, value=formula)
        c2.font = Font(name=F, bold=True, size=16, color=TEAL)
        if lab.startswith("%"):
            c2.number_format = "0%"

    cols = ["ID", "Rozdz.", "Rycina", "Typ źródła", "Slajd",
            "Status", "Kto robi", "Termin", "Plik / lokalizacja", "Uwagi"]
    widths = [8, 8, 46, 22, 7, 15, 14, 12, 30, 34]
    style_header(ws, 7, cols, widths)

    for i, s in enumerate(sorted(SHOTS, key=lambda q: q["id"])):
        r = first + i
        lab = KINDS[s["kind"]][0]
        name = s["name"] + (" — OPCJONALNA" if s.get("optional") else "")
        vals = [s["id"], s["sec"], name, lab, SM.get(s["id"], ""),
                "do zrobienia", "", "", "", ""]
        for j, v in enumerate(vals, 1):
            c = ws.cell(row=r, column=j, value=v)
            c.font = Font(name=F, size=9,
                          bold=(j == 1),
                          color=TEAL if j == 1 else INK)
            c.alignment = Alignment(vertical="center", wrap_text=(j == 3 or j >= 9))
            c.border = BOX
            if i % 2 == 0 and j <= 5:
                c.fill = BANDS
            if j >= 6:
                c.fill = EDIT
        ws.row_dimensions[r].height = 26

    dv = DataValidation(type="list",
                        formula1='"do zrobienia,w toku,zrobione,pominięta"',
                        allow_blank=False, showDropDown=False)
    dv.error = "Wybierz jedną z czterech wartości z listy."
    ws.add_data_validation(dv)
    dv.add(f"{stat_col}{first}:{stat_col}{last}")

    ws.freeze_panes = f"A{first}"
    ws.auto_filter.ref = f"A7:J{last}"

    # ── arkusz 2: pełny brief ───────────────────────────────────────
    ws2 = wb.create_sheet("Brief")
    ws2.sheet_view.showGridLines = False
    ws2["A1"] = "PEŁNA SPECYFIKACJA KAŻDEJ RYCINY"
    ws2["A1"].font = Font(name=F, bold=True, size=14, color=INK)
    ws2["A2"] = "Arkusz wyłącznie do czytania — te same treści co w pliku Lista-rycin.pdf."
    ws2["A2"].font = Font(name=F, size=9, color=MUTED)
    cols2 = ["ID", "Rycina", "Typ źródła", "Co ma być widoczne", "Skąd to wziąć",
             "Podpis pod ryciną", "Jeśli nie zdobędziesz", "Uwagi prawne / RODO"]
    widths2 = [8, 34, 20, 58, 52, 52, 46, 46]
    style_header(ws2, 4, cols2, widths2)
    for i, s in enumerate(sorted(SHOTS, key=lambda q: q["id"])):
        r = 5 + i
        lab, col, risk = KINDS[s["kind"]]
        vals = [s["id"], s["name"], lab, s["what"], s["src"], s["caption"], s["alt"], risk]
        for j, v in enumerate(vals, 1):
            c = ws2.cell(row=r, column=j, value=v)
            c.font = Font(name=F, size=9, bold=(j == 1), color=TEAL if j == 1 else INK)
            c.alignment = Alignment(vertical="top", wrap_text=True)
            c.border = BOX
            if i % 2 == 0:
                c.fill = BANDS
        ws2.row_dimensions[r].height = 88
    ws2.freeze_panes = "A5"

    # ── arkusz 3: instrukcja + przykład ─────────────────────────────
    ws3 = wb.create_sheet("Instrukcja")
    ws3.sheet_view.showGridLines = False
    ws3["A1"] = "JAK KORZYSTAĆ Z TEGO ARKUSZA"
    ws3["A1"].font = Font(name=F, bold=True, size=14, color=INK)
    ws3.column_dimensions["A"].width = 26
    ws3.column_dimensions["B"].width = 96
    rows = [
        ("Co wypełniasz", "W arkuszu „Lista rycin” edytujesz WYŁĄCZNIE kolumny na żółtym tle: Status, Kto robi, Termin, Plik / lokalizacja, Uwagi."),
        ("Status", "Lista rozwijana: do zrobienia · w toku · zrobione · pominięta. Liczniki u góry arkusza przeliczają się same."),
        ("% ukończenia", "Liczony jako zrobione ÷ (wszystkie − pominięte). Ryciny świadomie pominięte nie psują statystyki."),
        ("Slajd", "Numer slajdu prezentacji, na którym stoi dany placeholder — po wstawieniu zdjęcia szukasz właśnie tego numeru."),
        ("Kolejność pracy", "Najpierw MODEL GIPSOWY i APARAT NA STOLE (11 rycin, bez zgód i licencji), potem dokumentacja kliniczna, na końcu polowanie na konkretny przypadek."),
        ("Czego nie wolno", "Skany z podręczników · Radiopaedia (licencja CC BY-NC-SA — człon non-commercial wyklucza kurs płatny) · obrazy medyczne generowane przez AI."),
        ("Anonimizacja RTG", "Dane pacjenta są w metadanych DICOM ORAZ wypalone w rogu obrazu. Eksport do JPG nie usuwa nadruku — trzeba wykadrować."),
    ]
    for i, (a, b) in enumerate(rows):
        r = 3 + i
        ca = ws3.cell(row=r, column=1, value=a)
        ca.font = Font(name=F, bold=True, size=9, color=TEAL)
        ca.alignment = Alignment(vertical="top")
        cb = ws3.cell(row=r, column=2, value=b)
        cb.font = Font(name=F, size=9, color=INK)
        cb.alignment = Alignment(vertical="top", wrap_text=True)
        ws3.row_dimensions[r].height = 34

    r0 = 3 + len(rows) + 1
    ws3.cell(row=r0, column=1, value="PRZYKŁAD WYPEŁNIENIA").font = Font(name=F, bold=True, size=10, color=INK)
    style_header(ws3, r0 + 1, ["ID", "Status", "Kto robi", "Termin", "Plik / lokalizacja", "Uwagi"],
                 [8, 15, 14, 12, 30, 40])
    ex = ["R-13", "zrobione", "Miłosz", "2026-09-05", "ryciny/R-13_plyta_schwarza.jpg",
          "Dodać strzałki opisujące klamrę grotową przy wstawianiu na slajd"]
    for j, v in enumerate(ex, 1):
        c = ws3.cell(row=r0 + 2, column=j, value=v)
        c.font = Font(name=F, size=9, bold=(j == 1), color=TEAL if j == 1 else INK)
        c.fill = EDIT
        c.border = BOX
        c.alignment = Alignment(vertical="center", wrap_text=(j == 6))
    ws3.row_dimensions[r0 + 2].height = 26

    out = os.path.join(ROOT, "Lista-rycin-tracker.xlsx")
    wb.save(out)
    print(f"XLSX: {out}")
    return out


if __name__ == "__main__":
    build()

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: Aparaty-ortodontyczne-rozdzial-7.pptx, Aparaty-ortodontyczne-rozdzial-7.html, Aparaty-ortodontyczne-rozdzial-7.pdf, Lista-rycin.pdf, Lista-rycin-tracker.xlsx, Fabryka-prezentacji-toolkit.zip**

_[Claude used Projects]_

Zrobione — deck ma teraz 96 slajdów, w tym **34 ponumerowane placeholdery R-01…R-34**.

**Jak to działa w praktyce.** Każdy placeholder to ramka z numerem, kolorowym badge'em typu źródła i skróconym briefem. Kolor od razu mówi, ile Cię to będzie kosztować:

- 🟢 **MODEL GIPSOWY** (4) i 🔵 **APARAT NA STOLE** (7) — zero RODO, zero licencji. Aparat na szarej kartce, światło z okna, telefon. **Jedno popołudnie w pracowni technicznej zamyka jedną trzecią listy.**
- 🟠 **WŁASNY PRZYPADEK** (18) — zdjęcia wewnątrzustne, wymagają pisemnej zgody i kadru od czubka nosa do bródki.
- 🟣 **WŁASNE RTG** (2) — anonimizacja obowiązkowa.
- 🟡 **KATALOG PRODUCENTA** (3) — napisz o zgodę na materiały szkoleniowe, zwykle zgadzają się chętnie, bo to dla nich reklama.

**Lista-rycin.pdf** (20 stron A4) to odpowiedź na „opisz mi dokładnie". Dla każdej ryciny masz pięć rzeczy: co dokładnie ma być widoczne w kadrze, skąd to konkretnie wziąć, **gotowy podpis do wklejenia pod zdjęcie**, wariant awaryjny gdyby się nie udało, i uwagi prawne. Zaczyna się od indeksu wszystkich 34 z checkboxami i numerem slajdu — wiesz od razu, gdzie wkleić gotowe zdjęcie.

**Tracker XLSX** — trzy zakładki: lista ze statusem z rozwijanej listy i licznikami postępu (żółte kolumny do wypełniania), pełny brief do czytania, instrukcja z przykładem wypełnienia.

Trzy rzeczy, które warto wiedzieć zanim zaczniesz zbierać:

**Fantom zdejmuje połowę problemu.** Headgear w trzech wariantach ciągu, maska Delaire'a, proca bródkowa, gumki separacyjne, pobieranie zgryzu konstrukcyjnego — wszystko to sfotografujesz na fantomie. Bez zgód, bez pośpiechu, z powtarzalnym kadrem, i możesz poprawiać do skutku.

**R-25 to najlepiej wykorzystany kwadrans w całym kursie.** Jedna wizyta zakładania aparatu stałego daje trzy kadry sekwencji montażu: wytrawione kredowobiałe szkliwo, zamek na pęsecie, gotowy łuk z kolorowymi ligaturami.

**Trzy ryciny oznaczyłem jako opcjonalne** (R-17, R-19, R-26) — sekcje biomechaniki i stopów mają komplet własnych schematów i bronią się bez zdjęć. Każdy slajd z placeholderami możesz zresztą po prostu usunąć; deck merytorycznie stoi na 20 schematach, a fotografie są dodatkiem.

Anonimizacja RTG — jedna pułapka techniczna: dane pacjenta siedzą w **dwóch** miejscach naraz, w metadanych DICOM i wypalone bezpośrednio w rogu obrazu. Sam eksport do JPG usuwa tylko to pierwsze, róg trzeba wykadrować.

[attachment: Aparaty-ortodontyczne-rozdzial-7.pptx]

[attachment: Aparaty-ortodontyczne-rozdzial-7.html]

[attachment: Aparaty-ortodontyczne-rozdzial-7.pdf]

[attachment: Lista-rycin.pdf]

[attachment: Lista-rycin-tracker.xlsx]

[attachment: Fabryka-prezentacji-toolkit.zip]
