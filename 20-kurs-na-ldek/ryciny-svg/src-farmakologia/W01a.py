"""Ryciny do notatki W01a (farmakologia ogólna I). Uruchom: python3 /home/claude/w/src/W01a.py"""
import sys, shutil, math
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, esc

OUT = '/home/claude/w/notatki/W01a'
SCHEMATY = '/home/claude/w/schematy'


def mbox(d, x, y, w, h, bold, small=(), kind='bx'):
    d.raw(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
    lines = [(s, 'tb', 17) for s in bold] + [(s, 'ts', 15) for s in small]
    total = sum(l[2] for l in lines)
    cy = y + (h - total) / 2
    for s, cls, lh in lines:
        d.raw(f'<text class="{cls}" x="{x + w / 2:.1f}" y="{cy + lh - 4.5:.1f}" text-anchor="middle">{esc(s)}</text>')
        cy += lh


def curve(d, pts, dash=None):
    """Krzywa wykresu (klasa cur); dash = wzór przerywania (nie kolor)."""
    s = 'M' + ' L'.join(f'{x:.1f},{y:.1f}' for x, y in pts)
    st = f' style="stroke-dasharray:{dash}"' if dash else ''
    d.raw(f'<path class="cur" d="{s}"{st}/>')


def axes(d, x0, y0, w, h, xlab, ylab):
    """Osie z grotami: (x0,y0) = początek układu (lewy dolny róg)."""
    d.raw(f'<path class="ax" d="M{x0},{y0} L{x0 + w},{y0}" marker-end="url(#ah)"/>')
    d.raw(f'<path class="ax" d="M{x0},{y0} L{x0},{y0 - h}" marker-end="url(#ah)"/>')
    d.text(x0 + w, y0 + 36, xlab, 'ts', 'end')
    d.text(x0 - 6, y0 - h - 10, ylab, 'ts', 'start')


# ---------------------------------------------------------------- SZLAK: typy receptorów i białka G
def receptory():
    d = D(800, 600, 'Cztery typy receptorów i szlaki białek G',
          'Receptory jonotropowe odpowiadają w milisekundach, receptory sprzężone z białkiem G w sekundach, '
          'receptory kinazowe w minutach, a jądrowe w godzinach. Receptory β₁, β₂, β₃ i D₁ przez białko Gs pobudzają '
          'cyklazę adenylanową, która z ATP tworzy cAMP aktywujący kinazę białkową A; receptory α₂ i M₂ przez białko Gi '
          'hamują cyklazę. Receptory M₁, M₃ i α₁ przez białko Gq pobudzają fosfolipazę C, która tnie PIP₂ na IP₃ '
          '(uwalnia Ca²⁺ z siateczki) i DAG (aktywuje kinazę białkową C). cAMP rozkłada fosfodiesteraza, którą hamuje milrynon.')
    d.zone(8, 8, 784, 156, 'CZTERY TYPY RECEPTORÓW')
    typy = [('jonotropowy', 'sam jest kanałem jonowym', 'nikotynowy, GABA-A', 'milisekundy'),
            ('GPCR (metabotropowy)', 'białko G → wtórny przekaźnik', 'muskarynowe, adrenergiczne', 'sekundy'),
            ('kinazowy', 'kinaza tyrozynowa', 'insulinowy', 'minuty'),
            ('jądrowy', 'czynnik transkrypcyjny', 'estrogenowy', 'godziny')]
    for i, (a, b, c, t) in enumerate(typy):
        x = 20 + i * 192
        mbox(d, x, 38, 180, 62, [a], [b, c], 'en')
        mbox(d, x + 50, 112, 80, 26, [t], [], 'pr')
    d.arrow(20, 158, 780, 158)
    d.text(400, 151, 'coraz wolniejsza odpowiedź', 'ts', 'middle')

    d.zone(8, 172, 784, 420, 'RECEPTORY SPRZĘŻONE Z BIAŁKIEM G')
    # Gs
    mbox(d, 60, 204, 180, 40, ['β₁, β₂, β₃, D₁'], ['receptory'])
    d.arrow(150, 244, 150, 262)
    mbox(d, 110, 264, 80, 30, ['Gs'], [], 'en')
    d.arrow(150, 294, 150, 312)
    mbox(d, 60, 314, 180, 36, ['cyklaza adenylanowa'], [], 'en')
    d.arrow(150, 350, 150, 378, 'ATP → cAMP')
    mbox(d, 100, 380, 100, 32, ['↑ cAMP'], [], 'pr')
    d.arrow(150, 412, 150, 440)
    mbox(d, 60, 442, 180, 36, ['kinaza białkowa A'], [], 'en')
    d.arrow(150, 478, 150, 506)
    mbox(d, 24, 508, 252, 62, ['efekt zależy od komórki'], ['serce: ↑ siły skurczu', 'mięsień gładki: rozkurcz'], 'pr')
    # Gi
    mbox(d, 300, 204, 120, 40, ['α₂, M₂'], ['receptory'])
    d.arrow(360, 244, 360, 262)
    mbox(d, 320, 264, 80, 30, ['Gi'], [], 'en')
    d.raw('<path class="ld" d="M360,294 L360,332 L242,332" marker-end="url(#ah)"/>')
    d.text(296, 326, '(−) hamuje', 'ts', 'middle')
    # PDE
    d.arrow(200, 396, 304, 396)
    mbox(d, 306, 378, 120, 36, ['PDE'], ['cAMP → 5′-AMP'], 'en')
    d.drug(306, 440, 'milrynon (PDE3)', leki='milrynon')
    d.block(366, 440, 366, 416)
    # Gq
    mbox(d, 520, 204, 180, 40, ['M₁, M₃, α₁'], ['też H₁, AT₁'])
    d.arrow(610, 244, 610, 262)
    mbox(d, 570, 264, 80, 30, ['Gq'], [], 'en')
    d.arrow(610, 294, 610, 312)
    mbox(d, 520, 314, 180, 40, ['fosfolipaza C'], ['tnie PIP₂ błony'], 'en')
    d.arrow(550, 354, 550, 378)
    d.arrow(670, 354, 670, 378)
    mbox(d, 500, 380, 100, 32, ['IP₃'], [], 'pr')
    mbox(d, 620, 380, 100, 32, ['DAG'], [], 'pr')
    d.arrow(550, 412, 550, 440)
    mbox(d, 462, 442, 176, 40, ['receptor IP₃'], ['w siateczce śródplazmatycznej'], 'en')
    d.arrow(550, 482, 550, 506)
    mbox(d, 462, 508, 176, 46, ['↑ Ca²⁺ w cytozolu'], ['skurcz mięśnia gładkiego'], 'pr')
    d.arrow(670, 412, 670, 440)
    mbox(d, 650, 442, 130, 40, ['kinaza białkowa C'], [], 'en')
    d.path('M638,531 L715,531 L715,484')
    d.text(722, 528, 'Ca²⁺ też', 'ts')
    d.text(722, 543, 'potrzebny', 'ts')
    return d.write(OUT, 'szlak_receptory_bialka_g.svg')


# ---------------------------------------------------------------- dawka-odpowiedź
def sig(x, ec, emax, n=1.0):
    return emax / (1 + 10 ** ((ec - x) * n))


def dawka():
    d = D(800, 400, 'Krzywe dawka–odpowiedź: agoniści i antagoniści',
          'Na osi poziomej logarytm dawki agonisty, na pionowej efekt w procentach efektu maksymalnego. '
          'Agonista pełny osiąga 100% Eₘₐₓ, agonista częściowy tylko część; EC₅₀ to dawka dająca połowę efektu maksymalnego. '
          'Antagonista kompetycyjny przesuwa krzywę agonisty równolegle w prawo bez zmiany Eₘₐₓ, '
          'antagonista niekompetycyjny obniża Eₘₐₓ (według podręcznika krzywa także przesuwa się w prawo).')
    panels = [(8, 'AGONIŚCI: SIŁA I SKUTECZNOŚĆ'), (408, 'ANTAGONIŚCI')]
    for zx, lab in panels:
        d.zone(zx, 8, 384, 384, lab)
    H = 240                       # wysokość 100%
    for zx, _ in panels:
        x0, y0 = zx + 52, 330
        axes(d, x0, y0, 312, 270, 'log dawki agonisty', 'efekt (% Eₘₐₓ)')
        for v in (50, 100):
            yy = y0 - H * v / 100
            d.raw(f'<path class="ax" d="M{x0 - 4},{yy} L{x0},{yy}"/>')
            d.text(x0 - 8, yy + 4, str(v), 'ts', 'end')
        d.text(x0 - 8, y0 + 4, '0', 'ts', 'end')

    def pts(x0, y0, ec, emax, shift=0.0):
        out = []
        for i in range(0, 61):
            lx = -3 + i * 0.1          # log dawki od -3 do 3
            out.append((x0 + (lx + 3) * 48, y0 - H * sig(lx, ec + shift, emax) / 100))
        return out

    # panel lewy
    x0, y0 = 60, 330
    curve(d, pts(x0, y0, -0.6, 100))
    curve(d, pts(x0, y0, -0.6, 50), dash='7 4')
    ecx = x0 + (-0.6 + 3) * 48
    d.raw(f'<path class="ld" d="M{x0},{y0 - H / 2} L{ecx},{y0 - H / 2} L{ecx},{y0}"/>')
    d.text(ecx, y0 + 16, 'EC₅₀', 'tb', 'middle')
    d.lines(256, 122, ['agonista pełny', 'α = 1, Eₘₐₓ 100%'], 'ts')
    d.lines(256, 234, ['agonista częściowy', '0 < α < 1, niższe Eₘₐₓ'], 'ts')
    d.lines(72, 64, ['krzywa w lewo = lek silniejszy (siła)', 'wysokość plateau = skuteczność'], 'ts')
    # panel prawy
    x0, y0 = 460, 330
    curve(d, pts(x0, y0, -1.3, 100))
    curve(d, pts(x0, y0, -1.3, 100, shift=1.5), dash='7 4')
    curve(d, pts(x0, y0, -1.3, 55, shift=0.4), dash='2 4')
    d.lines(472, 64, ['sam agonista (linia ciągła)'], 'ts')
    d.lines(668, 132, ['+ kompetycyjny:', 'w prawo, Eₘₐₓ', 'bez zmian'], 'ts')
    d.lines(668, 222, ['+ niekompetycyjny:', '↓ Eₘₐₓ (wg podręcznika', 'też lekko w prawo)'], 'ts')
    return d.write(OUT, 'rycina_dawka_odpowiedz.svg')


# ---------------------------------------------------------------- kinetyka
def kinetyka():
    d = D(800, 400, 'Farmakokinetyka: stan stacjonarny i rząd eliminacji',
          'Lewy wykres: dawki dożylne podawane co jeden okres półtrwania kumulują się, aż ilość eliminowana zrówna się z podawaną; '
          'stan stacjonarny osiąga się po 4–5 okresach półtrwania (ok. 94–97%). Prawy wykres: w kinetyce pierwszego rzędu '
          'w jednostce czasu ubywa stały ułamek leku (krzywa wykładnicza), w kinetyce zerowego rzędu stała ilość (prosta), '
          'jak przy etanolu.')
    d.zone(8, 8, 444, 384, 'DAWKI WIELOKROTNE → STAN STACJONARNY')
    d.zone(460, 8, 332, 384, 'RZĄD ELIMINACJI')
    # lewy wykres
    x0, y0, ux, H = 60, 330, 52, 105      # ux = px na 1 t½, H = px na stężenie dawki C0
    axes(d, x0, y0, 380, 270, 'czas (w okresach półtrwania t½)', 'stężenie w osoczu')
    pts = []
    c = 0.0
    for k in range(7):
        c += 1.0                              # dawka i.v. co 1 t½
        for i in range(0, 21):
            t = k + i / 20
            cc = c * 0.5 ** (i / 20)
            pts.append((x0 + t * ux, y0 - cc * H))
        c = c * 0.5
    curve(d, pts)
    for k in range(1, 8):
        xx = x0 + k * ux
        d.raw(f'<path class="ax" d="M{xx},{y0} L{xx},{y0 + 4}"/>')
        d.text(xx, y0 + 16, str(k), 'ts', 'middle')
    # średni poziom stanu stacjonarnego (średnia z 1..2 C0 ≈ 1,44 C0)
    css = 1 / math.log(2)
    yss = y0 - css * H
    d.raw(f'<path class="ld" d="M{x0},{yss:.1f} L{x0 + 7 * ux + 10},{yss:.1f}"/>')
    x45 = x0 + 4.5 * ux
    d.raw(f'<path class="ld" d="M{x45},{y0} L{x45},{y0 - 262}"/>')
    d.lines(x45 + 6, 74, ['po 1 t½: 50%', 'po 2: 75%, po 3: 87,5%', 'po 4–5 t½: 94–97%'], 'ts')
    d.lines(x0 + 8, 74, ['linia pozioma: średnie stężenie', 'w stanie stacjonarnym', '(eliminowane = podawane)'], 'ts')
    # prawy wykres
    x0, y0 = 504, 330
    axes(d, x0, y0, 270, 270, 'czas', 'stężenie')
    p1 = [(x0 + t * 4, y0 - 230 * 0.5 ** (t / 14)) for t in range(0, 64)]
    curve(d, p1)
    p0 = [(x0, y0 - 230), (x0 + 230, y0)]
    curve(d, p0, dash='7 4')
    d.lines(560, 52, ['linia ciągła – 1. rząd:', 'ubywa stały ułamek, t½ stały'], 'ts')
    d.lines(560, 92, ['linia przerywana – 0. rząd:', 'ubywa stała ilość, np. etanol'], 'ts')
    return d.write(OUT, 'rycina_kinetyka.svg')


# ---------------------------------------------------------------- ADME
def adme():
    d = D(800, 470, 'Droga leku: wchłanianie, dystrybucja, biotransformacja, wydalanie',
          'Lek połknięty uwalnia się z postaci leku i wchłania w jelicie, a żyłą wrotną trafia najpierw do wątroby, '
          'gdzie część dawki ginie w efekcie pierwszego przejścia; podanie podjęzykowe, przezskórne lub dożylne omija ten etap. '
          'W krążeniu ogólnym lek wiąże się z białkami osocza, a działa i jest eliminowana tylko frakcja wolna. '
          'Biotransformacja w wątrobie to faza I (głównie cytochrom P450) i faza II (sprzęganie); induktory przyspieszają fazę I, '
          'inhibitory CYP3A4 ją hamują. Polarny metabolit wydalają nerki i żółć.')
    d.zone(8, 8, 784, 134, 'WCHŁANIANIE')
    d.zone(8, 150, 784, 112, 'DYSTRYBUCJA')
    d.zone(8, 270, 784, 192, 'ELIMINACJA: BIOTRANSFORMACJA I WYDALANIE')
    m = 62
    mbox(d, 20, m - 22, 128, 44, ['lek doustnie'], ['uwalnianie z postaci'])
    d.arrow(148, m, 178, m)
    mbox(d, 180, m - 22, 110, 44, ['jelito'], ['wchłanianie'])
    d.arrow(290, m, 362, m, 'żyła wrotna')
    mbox(d, 364, m - 22, 168, 44, ['wątroba'], ['efekt pierwszego przejścia'])
    d.arrow(532, m, 586, m)
    mbox(d, 588, m - 22, 192, 44, ['krążenie ogólne'], ['dostępność biologiczna F'], 'pr')
    mbox(d, 20, 98, 288, 34, ['podjęzykowo, przezskórnie, dożylnie'], [])
    d.path('M308,115 L684,115 L684,86')
    d.text(450, 110, 'z pominięciem wątroby', 'ts', 'middle')
    # dystrybucja
    d.arrow(740, 84, 740, 178)
    mbox(d, 588, 180, 192, 44, ['frakcja wolna'], ['działa, filtruje się, jest metabolizowana'], 'pr')
    mbox(d, 330, 180, 200, 44, ['lek związany z białkami'], ['albuminy: magazyn, nie działa'])
    d.arrow(532, 202, 586, 202, both=True)
    mbox(d, 20, 180, 228, 44, ['receptor → efekt'], ['tkanki (objętość dystrybucji Vd)'], 'en')
    d.path('M684,224 L684,244 L134,244 L134,226')
    # eliminacja
    d.path('M760,224 L760,330 L742,330')
    mbox(d, 552, 306, 188, 48, ['faza I'], ['CYP450: utlenianie, redukcja, hydroliza'], 'en')
    d.arrow(552, 330, 518, 330)
    mbox(d, 316, 306, 200, 48, ['faza II'], ['sprzęganie: glukuronian, siarczan'], 'en')
    d.arrow(316, 330, 282, 330)
    mbox(d, 20, 306, 260, 48, ['metabolit polarny'], ['nie wraca z kanalików do krwi'], 'pr')
    d.arrow(150, 354, 150, 384)
    mbox(d, 20, 386, 260, 62, ['wydalanie'], ['nerki: przesączanie + wydzielanie', '− wchłanianie zwrotne; żółć'])
    d.drug(476, 390, 'ryfampicyna, fenobarbital, fenytoina', leki='ryfampicyna;fenobarbital;fenytoina')
    d.stim(620, 390, 620, 356)
    d.text(480, 430, 'induktory: ↑ enzymów fazy I', 'ts')
    d.drug(320, 390, 'klarytromycyna', leki='klarytromycyna')
    d.block(380, 390, 380, 372, path='M380,390 L380,372 L580,372 L580,356')
    d.text(320, 430, 'inhibitor CYP3A4', 'ts')
    return d.write(OUT, 'rycina_adme.svg')


if __name__ == '__main__':
    p = receptory()
    shutil.copy(p, SCHEMATY)
    dawka()
    kinetyka()
    adme()
