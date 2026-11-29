"""Schematy do rozdziału ANA-OBW (anatomia, nerwy obwodowe kończyny dolnej), zsvg v2.
Źródło merytoryczne: rozdział ANA-OBW (sekcje #splot-ledzwiowy, #splot-krzyzowy), ANA-KDO (#biodro, #udo, #stopa: grupy mięśni)
i Bochenek A., Reicher M., Anatomia człowieka, t. V (splot lędźwiowo-krzyżowy).
Uruchomienie: python3 ANA-OBW-kd.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D, esc

OUT = os.path.join(W, 'out', 'anatomia')


def bl(d, x, y, w, h, bold, small=(), kind='bx'):
    """Pudełko z kilkoma pogrubionymi liniami (bold) i liniami małym tekstem (small), wyśrodkowane."""
    d.raw(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
    rows = [(s, 'tb', 17) for s in bold] + [(s, 'ts', 15) for s in small]
    cy = y + (h - sum(r[2] for r in rows)) / 2
    for s, cls, lh in rows:
        d.raw(f'<text class="{cls}" x="{x + w / 2:.1f}" y="{cy + lh - 4.5:.1f}" text-anchor="middle">{esc(s)}</text>')
        cy += lh
    return (x, y, w, h)


def rail(d, x, y0, ys, x_end):
    """Szyna pionowa na x od punktu wejścia y0 do gałęzi ys, groty do x_end."""
    lo, hi = min([y0] + ys), max([y0] + ys)
    d.line(x, lo, x, hi)
    for y in ys:
        d.arrow(x, y, x_end, y)


# ---------------------------------------------------------------- 1. splot lędźwiowy
def splot_ledzwiowy():
    d = D(800, 760, 'Splot lędźwiowy: od korzeni do gałęzi i obszaru',
          'Splot lędźwiowy tworzą gałęzie brzuszne L1–L3, większość L4 i włókna n. podżebrowego (Th12); leży w m. lędźwiowym większym. '
          'Reszta L4 z L5 tworzy pień lędźwiowo-krzyżowy dla splotu krzyżowego. Grupa górna gałęzi długich (n. biodrowo-podbrzuszny, '
          'n. biodrowo-pachwinowy, n. płciowo-udowy z gałęzią płciową i udową) zaopatruje dolne odcinki mięśni brzucha i skórę nad obręczą, '
          'grupa dolna (n. skórny boczny uda, n. udowy, n. zasłonowy) wolną część kończyny dolnej; gałęzie krótkie idą do mięśni sąsiednich.')

    d.zone(10, 10, 78, 690, 'KORZENIE')
    d.zone(96, 10, 128, 690, 'SPLOT')
    d.zone(232, 10, 200, 690, 'GAŁĘZIE')
    d.zone(440, 10, 350, 690, 'OBSZAR')

    # korzenie
    for k, cy in [('Th12', 230), ('L1', 280), ('L2', 330), ('L3', 380)]:
        d.box(18, cy - 15, 64, 30, [k])
    bl(d, 18, 404, 64, 56, ['L4'], ['większość'])
    d.box(18, 500, 64, 30, ['L5'])
    # korzenie -> splot (szyna x=92)
    for y in (230, 280, 330, 380, 414):
        d.line(82, y, 92, y)
    d.line(92, 230, 92, 414)
    d.arrow(92, 330, 102, 330)
    bl(d, 104, 284, 108, 92, ['splot', 'lędźwiowy'], ['Th12–L4', 'w m. lędźwiowym', 'większym'])
    # reszta L4 + L5 -> pień lędźwiowo-krzyżowy
    d.line(82, 450, 92, 450)
    d.line(82, 515, 92, 515)
    d.line(92, 450, 92, 515)
    d.arrow(92, 483, 102, 483)
    bl(d, 104, 438, 108, 90, ['pień', 'lędźwiowo-', 'krzyżowy'], ['do splotu', 'krzyżowego'])

    NX, NW = 244, 178          # gałęzie
    OX, OW = 456, 326          # obszar
    rows = []                  # środki y gałęzi na szynie splotu

    def nerw(y, h, bold, small):
        bl(d, NX, y, NW, h, bold, small)
        rows.append(y + h / 2)

    def obszar(y, h, bold, small, x=OX, w=OW):
        bl(d, x, y, w, h, bold, small, 'pr')

    d.text(NX, 52, 'grupa górna')
    nerw(60, 56, ['n. biodrowo-podbrzuszny'], ['Th12, L1 · mieszany'])
    obszar(60, 56, ['dolne odcinki mm. brzucha'], ['skóra nad więzadłem pachwinowym, okolicy łonowej',
                                                   'i biodrowej; otrzewna ścienna'])
    d.arrow(NX + NW, 88, OX - 2, 88)

    nerw(126, 72, ['n. biodrowo-pachwinowy'], ['L1 · mieszany'])
    obszar(126, 72, ['dolne odcinki mm. brzucha'], ['skóra wzgórka łonowego, przedniej części moszny',
                                                    'albo warg sromowych większych i górnej części',
                                                    'przyśrodkowej powierzchni uda'])
    d.arrow(NX + NW, 162, OX - 2, 162)

    # n. płciowo-udowy: dwie gałęzie
    nerw(253, 56, ['n. płciowo-udowy'], ['L1, L2 · prawie czuciowy'])
    BX, BW, PX, PW = 456, 112, 584, 198
    bl(d, BX, 208, BW, 72, ['gałąź płciowa'], ['kanał pachwinowy'])
    bl(d, BX, 290, BW, 56, ['gałąź udowa'], ['rozstęp naczyń'])
    obszar(208, 72, ['m. dźwigacz jądra'], ['skóra moszny albo wargi', 'sromowej większej', 'i sąsiedniej części uda'], PX, PW)
    obszar(290, 56, ['skóra górnego odcinka'], ['trójkąta udowego'], PX, PW)
    rail(d, 438, 281, [244, 318], BX - 2)
    d.line(NX + NW, 281, 438, 281)
    d.arrow(BX + BW, 244, PX - 2, 244)
    d.arrow(BX + BW, 318, PX - 2, 318)

    d.text(NX, 368, 'grupa dolna')
    nerw(376, 56, ['n. skórny boczny uda'], ['L2, L3 · czuciowy', 'pod więzadłem pachwinowym'])
    obszar(376, 56, ['skóra bocznej powierzchni uda'], [])
    d.arrow(NX + NW, 404, OX - 2, 404)

    nerw(442, 72, ['n. udowy'], ['L2–L4 · mieszany', 'rozstęp mięśni'])
    obszar(442, 72, ['przednia grupa mięśni uda'], ['m. czworogłowy, m. krawiecki; też m. grzebieniowy,',
                                                    'm. biodrowy; skóra przednio-przyśrodkowa uda',
                                                    'i przyśrodkowa goleni (n. udowo-goleniowy)'])
    d.arrow(NX + NW, 478, OX - 2, 478)

    nerw(524, 72, ['n. zasłonowy'], ['L2–L4 · mieszany', 'kanał zasłonowy'])
    obszar(524, 72, ['przyśrodkowa grupa mięśni uda'], ['przywodziciele, m. smukły, m. grzebieniowy,',
                                                        'm. zasłaniacz zewnętrzny; skóra dolnej 1/3',
                                                        'przyśrodkowej powierzchni uda'])
    d.arrow(NX + NW, 560, OX - 2, 560)

    nerw(626, 62, ['gałęzie krótkie'], ['mięśniowe'])
    obszar(626, 62, ['mięśnie sąsiednie'], ['mm. międzypoprzeczne boczne, m. czworoboczny',
                                            'lędźwi, m. lędźwiowy większy i mniejszy'])
    d.arrow(NX + NW, 657, OX - 2, 657)

    # splot -> wszystkie gałęzie (szyna x=228)
    d.line(212, 330, 228, 330)
    rail(d, 228, 330, rows, NX - 2)

    d.lines(14, 726, ['Z m. lędźwiowego większego: brzegiem bocznym wychodzą n. biodrowo-podbrzuszny, biodrowo-pachwinowy, skórny boczny uda',
                      'i udowy, przednią powierzchnię przebija n. płciowo-udowy, brzegiem przyśrodkowym n. zasłonowy (jedyny schodzi do miednicy mniejszej).'],
            lh=17)
    return d.write(OUT, 'ana-obw-schemat-splot-ledzwiowy.svg')


# ---------------------------------------------------------------- 2. splot krzyżowy
def splot_krzyzowy():
    d = D(800, 892, 'Splot krzyżowy: od korzeni do gałęzi końcowych',
          'Splot krzyżowy tworzą część L4 i L5 (jako pień lędźwiowo-krzyżowy), S1–S5 i n. guziczny; leży na przedniej powierzchni m. gruszkowatego. '
          'Gałęzie krótkie idą do obracaczy uda na zewnątrz. Przez otwór nadgruszkowy wychodzi n. pośladkowy górny, przez podgruszkowy '
          'n. pośladkowy dolny, n. skórny tylny uda, n. kulszowy i n. sromowy; n. guziczny nie przechodzi przez otwór kulszowy. '
          'N. kulszowy unerwia zginacze uda i dzieli się na n. piszczelowy i n. strzałkowy wspólny, a ten na n. strzałkowy głęboki i powierzchowny.')

    d.zone(10, 10, 78, 822, 'KORZENIE')
    d.zone(96, 10, 128, 822, 'SPLOT')
    d.zone(232, 10, 196, 822, 'GAŁĘZIE')
    d.zone(436, 10, 354, 822, 'GAŁĘZIE KOŃCOWE I OBSZAR')

    # korzenie
    bl(d, 18, 174, 64, 44, ['L4'], ['część'])
    d.box(18, 235, 64, 30, ['L5'])
    S = [('S1', 320), ('S2', 366), ('S3', 412), ('S4', 458), ('S5', 504), ('Co', 550)]
    for k, cy in S:
        d.box(18, cy - 15, 64, 30, [k])
    # L4 + L5 -> pień lędźwiowo-krzyżowy
    d.line(82, 196, 92, 196)
    d.line(82, 250, 92, 250)
    d.line(92, 196, 92, 250)
    d.arrow(92, 223, 102, 223)
    bl(d, 104, 183, 108, 80, ['pień', 'lędźwiowo-', 'krzyżowy'], ['L4 + L5'])
    # S1–Co -> splot
    for _, cy in S:
        d.line(82, cy, 92, cy)
    d.line(92, 320, 92, 550)
    d.arrow(92, 435, 102, 435)
    bl(d, 104, 381, 108, 108, ['splot', 'krzyżowy'], ['L4–Co', 'na przedniej', 'powierzchni', 'm. gruszkowatego'])
    d.arrow(158, 263, 158, 379)

    NX, NW = 242, 178
    PX, PW = 448, 334                 # obszar na całą szerokość
    AX, AW, BX, BW = 448, 160, 630, 152
    rows = []

    def nerw(y, h, bold, small):
        bl(d, NX, y, NW, h, bold, small)
        rows.append(y + h / 2)

    def obszar(y, h, bold, small):
        bl(d, PX, y, PW, h, bold, small, 'pr')
        d.arrow(NX + NW, y + h / 2, PX - 2, y + h / 2)

    nerw(60, 72, ['gałęzie krótkie'], ['mięśniowe'])
    obszar(60, 72, ['obracacze uda na zewnątrz'], ['m. gruszkowaty, m. zasłaniacz wewnętrzny',
                                                   'z m. bliźniaczym górnym, m. czworoboczny uda',
                                                   'z m. bliźniaczym dolnym'])

    d.text(NX, 154, 'otwór nadgruszkowy')
    nerw(162, 56, ['n. pośladkowy górny'], ['L4–S1 · ruchowy'])
    obszar(162, 56, ['m. pośladkowy średni i mały'], ['m. naprężacz powięzi szerokiej'])

    d.text(NX, 240, 'otwór podgruszkowy')
    nerw(248, 56, ['n. pośladkowy dolny'], ['L5–S2', 'prawie wyłącznie ruchowy'])
    obszar(248, 56, ['m. pośladkowy wielki'], [])
    nerw(314, 56, ['n. skórny tylny uda'], ['S1–S3 · czuciowy'])
    obszar(314, 56, ['cała tylna powierzchnia uda'], ['dolna 1/3 pośladka, tylna część krocza'])

    # n. kulszowy i jego gałęzie
    nerw(461, 70, ['n. kulszowy'], ['L4–S3', 'największy nerw ciała'])
    bl(d, AX, 380, PW, 48, ['zginacze uda'], ['gałęzie mięśniowe pnia'], 'pr')
    bl(d, AX, 438, AW, 62, ['n. piszczelowy'], ['L4–S3, przyśrodkowa'])
    bl(d, BX, 438, BW, 62, ['zginacze goleni'], ['mięśnie podeszwy', '(nn. podeszwowe)'], 'pr')
    d.arrow(AX + AW, 469, BX - 2, 469)
    bl(d, AX, 556, AW, 66, ['n. strzałkowy', 'wspólny'], ['L4–S2, boczna'])
    bl(d, BX, 510, BW, 74, ['n. strzałkowy', 'głęboki'], ['grupa przednia goleni', 'mięśnie grzbietu stopy'])
    bl(d, BX, 594, BW, 74, ['n. strzałkowy', 'powierzchowny'], ['mm. strzałkowe', 'skóra grzbietu stopy'])
    rail(d, 619, 589, [547, 631], BX - 2)
    d.line(AX + AW, 589, 619, 589)
    d.line(NX + NW, 496, 434, 496)
    rail(d, 434, 496, [404, 469, 589], AX - 2)

    nerw(678, 56, ['n. sromowy'], ['S2–S4 · mieszany'])
    obszar(678, 56, ['mięśnie dna miednicy i krocza'], ['skóra krocza i narządów płciowych zewnętrznych'])

    d.text(NX, 756, 'poza otworem kulszowym')
    nerw(764, 56, ['n. guziczny'], ['S5, Co'])
    obszar(764, 56, ['okolica kości guzicznej'], ['skóra i mięśnie'])

    # splot -> gałęzie (szyna x=228)
    d.line(212, 435, 228, 435)
    rail(d, 228, 435, rows, NX - 2)

    d.lines(14, 858, ['Wszystkie gałęzie długie poza n. guzicznym opuszczają miednicę przez otwór kulszowy większy, nad albo pod m. gruszkowatym.',
                      'N. kulszowy dzieli się przy wejściu do dołu podkolanowego; n. strzałkowy wspólny owija się wokół szyjki strzałki.'], lh=17)
    return d.write(OUT, 'ana-obw-schemat-splot-krzyzowy.svg')


# ---------------------------------------------------------------- 3. unerwienie mięśni kończyny dolnej
def unerwienie_miesni_kd():
    # grupy: (nerw bold, nerw small, wcięty?, [(gałąź bold, gałąź small, mięśnie bold, mięśnie small)], skutek bold, skutek small)
    G = [
        (['n. udowy'], ['L2–L4', 'splot lędźwiowy'], False, [
            (['gałęzie mięśniowe'], [], ['przednia grupa uda'], ['m. czworogłowy uda, m. krawiecki;', 'poza nią m. grzebieniowy,',
                                                                'm. biodrowy, m. lędźwiowy większy']),
        ], ['brak czynnego', 'prostowania kolana'], ['kolano się ugina, brak odruchu', 'rzepkowego, słabsze zginanie biodra']),
        (['n. zasłonowy'], ['L2–L4', 'splot lędźwiowy'], False, [
            (['gałąź przednia'], [], ['przyśrodkowa grupa uda'], ['m. smukły, m. grzebieniowy,', 'przywodziciel krótki i długi']),
            (['gałąź tylna'], [], ['m. przywodziciel wielki'], ['(z n. kulszowym)']),
            (['gałąź mięśniowa'], [], ['m. zasłaniacz zewnętrzny'], []),
        ], ['brak przywodzenia uda'], ['chory nie zwiera ud', 'i nie założy nogi na nogę']),
        (['n. pośladkowy', 'górny'], ['L4–S1', 'splot krzyżowy'], False, [
            (['gałęzie mięśniowe'], ['otwór nadgruszkowy'], ['m. pośladkowy średni i mały'], ['m. naprężacz powięzi szerokiej']),
        ], ['objaw Trendelenburga'], ['brak odwodzenia uda, miednica', 'opada na stronę zdrową,', 'chód kaczkowaty']),
        (['n. pośladkowy', 'dolny'], ['L5–S2', 'splot krzyżowy'], False, [
            (['gałęzie mięśniowe'], ['otwór podgruszkowy'], ['m. pośladkowy wielki'], ['prostuje biodro']),
        ], ['słabsze prostowanie biodra'], ['nie wejdzie po schodach,', 'nie wstanie z siedzenia']),
        (['n. kulszowy'], ['L4–S3', 'splot krzyżowy'], False, [
            (['gałęzie mięśniowe'], ['pnia, na udzie'], ['tylna grupa uda (zginacze)'], ['m. półścięgnisty, m. półbłoniasty,', 'm. dwugłowy uda (głowa krótka:', 'część strzałkowa nerwu)']),
        ], ['osłabione zginanie kolana'], ['porażenie pnia: też brak', 'wszystkich ruchów stopy,', 'kończyna jak szczudło']),
        (['n. piszczelowy'], ['L4–S3'], True, [
            (['gałęzie mięśniowe'], [], ['tylna grupa goleni'], ['m. trójgłowy łydki, m. podeszwowy,', 'm. podkolanowy, piszczelowy tylny,',
                                                                'zginacze długie palców i palucha']),
            (['nn. podeszwowe'], ['przyśrodkowy i boczny'], ['mięśnie podeszwy'], []),
        ], ['brak zgięcia podeszwowego'], ['nie wspina się na palce,', 'palce szponiaste,', 'później stopa piętowa']),
        (['n. strzałkowy', 'wspólny'], ['L4–S2'], True, [
            (['n. strzałkowy', 'głęboki'], [], ['przednia grupa goleni'], ['m. piszczelowy przedni,', 'prostownik długi palców i palucha,',
                                                                        'na stopie prostowniki krótkie']),
            (['n. strzałkowy', 'powierzchowny'], [], ['boczna grupa goleni'], ['m. strzałkowy długi i krótki']),
        ], ['opadanie stopy'], ['brak zgięcia grzbietowego', 'i nawracania stopy,', 'brzeg boczny niżej,', 'chód koguci (ptasi),',
                                'później stopa końsko-szpotawa']),
    ]

    def hrow(b):
        return max(36, 14 + 17 * len(b[0]) + 15 * len(b[1]), 14 + 17 * len(b[2]) + 15 * len(b[3]))

    def hsk(g):
        return 14 + 17 * len(g[4]) + 15 * len(g[5])

    GAP, GG, TOP = 8, 16, 40
    gh = []
    for g in G:
        h = sum(hrow(b) for b in g[3]) + GAP * (len(g[3]) - 1)
        gh.append(max(h, hsk(g), 14 + 17 * len(g[0]) + 15 * len(g[1])))
    H = TOP + sum(gh) + GG * (len(G) - 1)
    d = D(808, H + 72, 'Unerwienie mięśni kończyny dolnej: nerw → mięśnie → skutek uszkodzenia',
          'Mapa unerwienia ruchowego kończyny dolnej. Ze splotu lędźwiowego n. udowy unerwia przednią grupę uda (porażenie: brak prostowania kolana), '
          'a n. zasłonowy przywodziciele (brak przywodzenia uda). Ze splotu krzyżowego n. pośladkowy górny unerwia m. pośladkowy średni i mały '
          '(objaw Trendelenburga), n. pośladkowy dolny m. pośladkowy wielki, a n. kulszowy zginacze uda; jego gałęzie końcowe to n. piszczelowy '
          '(tylna grupa goleni i podeszwa: brak zgięcia podeszwowego) i n. strzałkowy wspólny (grupa przednia i boczna goleni: opadanie stopy, chód koguci).')
    Z = [(8, 150, 'NERW'), (166, 146, 'GAŁĄŹ'), (320, 254, 'MIĘŚNIE'), (582, 218, 'SKUTEK USZKODZENIA')]
    for x, w, lab in Z:
        d.zone(x, 10, w, H - 2, lab)
    NX, NW, IX, IW = 16, 134, 40, 110
    BX, BW, MX, MW, SX, SW = 174, 130, 328, 238, 590, 202
    y = TOP
    pos = {}
    for g, h_g in zip(G, gh):
        nb, ns, ind, br, sb, ss = g
        nx, nw = (IX, IW) if ind else (NX, NW)
        bl(d, nx, y, nw, h_g, nb, ns)
        pos[nb[0]] = (y, h_g)
        bl(d, SX, y, SW, h_g, sb, ss, 'pr')
        hs = [hrow(b) for b in br]
        tot = sum(hs) + GAP * (len(br) - 1)
        yy = y + (h_g - tot) / 2
        cys = []
        for (bb, bs, mb, ms), h in zip(br, hs):
            cy = yy + h / 2
            cys.append(cy)
            bl(d, BX, yy, BW, h, bb, bs)
            bl(d, MX, yy, MW, h, mb, ms)
            d.arrow(BX + BW, cy, MX - 2, cy)
            d.arrow(MX + MW, cy, SX - 2, cy)
            yy += h + GAP
        ncy = y + h_g / 2
        if len(cys) == 1:
            d.arrow(nx + nw, cys[0], BX - 2, cys[0])
        else:
            r = NX + NW + 10
            d.line(nx + nw, ncy, r, ncy)
            rail(d, r, ncy, cys, BX - 2)
        y += h_g + GG

    # n. kulszowy -> n. piszczelowy i n. strzałkowy wspólny (szyna w kolumnie nerwów)
    ky, kh = pos['n. kulszowy']
    py, ph = pos['n. piszczelowy']
    sy, sh = pos['n. strzałkowy']
    d.line(28, ky + kh, 28, sy + sh / 2)
    d.arrow(28, py + ph / 2, IX - 2, py + ph / 2)
    d.arrow(28, sy + sh / 2, IX - 2, sy + sh / 2)

    d.lines(14, H + 30, ['Porażenie pnia n. kulszowego wyłącza zginacze uda i obie gałęzie końcowe, dlatego znosi wszystkie ruchy stopy.',
                         'M. grzebieniowy (n. udowy i zasłonowy) i m. przywodziciel wielki (n. zasłonowy i kulszowy) mają podwójne unerwienie.'], lh=17)
    return d.write(OUT, 'ana-obw-schemat-unerwienie-miesni-kd.svg')


if __name__ == '__main__':
    splot_ledzwiowy()
    splot_krzyzowy()
    unerwienie_miesni_kd()
