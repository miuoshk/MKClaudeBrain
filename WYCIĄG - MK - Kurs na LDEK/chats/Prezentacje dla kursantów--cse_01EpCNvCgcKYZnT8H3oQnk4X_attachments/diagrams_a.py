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
