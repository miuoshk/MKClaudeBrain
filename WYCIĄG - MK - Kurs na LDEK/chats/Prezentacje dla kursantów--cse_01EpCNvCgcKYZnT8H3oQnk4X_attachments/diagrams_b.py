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
