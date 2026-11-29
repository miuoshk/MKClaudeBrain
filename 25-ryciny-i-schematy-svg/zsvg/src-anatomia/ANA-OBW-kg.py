"""Schematy do rozdziału ANA-OBW (anatomia, nerwy obwodowe), zsvg v2: splot szyjny i unerwienie mięśni kończyny górnej.
Źródło merytoryczne: rozdział ANA-OBW (sekcje #splot-szyjny, #splot-ramienny, #nerwy-kg) i Bochenek A., Reicher M., Anatomia człowieka, t. V.
Uruchomienie: python3 ANA-OBW-kg.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
from html import escape as _e
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D

OUT = os.path.join(W, 'out', 'anatomia')


def esc(s):
    return _e(s, quote=False)


def bx(d, x, y, w, h, spec, kind='bx'):
    """Pudełko z dowolną kolejnością linii: spec = [('b'|'s', tekst), ...], wyśrodkowane."""
    d.raw(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
    rows = [(t, 'tb', 17) if k == 'b' else (t, 'ts', 15) for k, t in spec]
    cy = y + (h - sum(r[2] for r in rows)) / 2
    for s, cls, lh in rows:
        d.raw(f'<text class="{cls}" x="{x + w / 2:.1f}" y="{cy + lh - 4.5:.1f}" text-anchor="middle">{esc(s)}</text>')
        cy += lh
    return (x, y, w, h)


def S(*lines):
    """Pierwsza linia pogrubiona, reszta małym tekstem."""
    return [('b', lines[0])] + [('s', t) for t in lines[1:]]


def SB(*lines):
    return [('b', t) for t in lines]


def hh(spec, pad=12, mn=40):
    return max(mn, pad + sum(17 if k == 'b' else 15 for k, _ in spec))


def rail(d, x0, cy, xr, ys, x1, dashed=()):
    """Z punktu (x0, cy) na szynę xr i strzałki do x1 na wysokościach ys."""
    if len(ys) == 1 and abs(ys[0] - cy) < 0.5:
        d.arrow(x0, cy, x1, cy, dashed=0 in dashed)
        return
    d.line(x0, cy, xr, cy)
    for i, y in enumerate(ys):
        d.path(f'M{xr},{cy:g} L{xr},{y:g} L{x1},{y:g}', cls='ld' if i in dashed else 'ln')


# ---------------------------------------------------------------------------------------------
def splot_szyjny():
    # (grupa spec, [(nerw spec, [(cel spec, kind, przerywana?)])])
    G = [
        (S('gałęzie skórne', 'czuciowe; wychodzą', 'w punkcie nerwowym szyi'), [
            (S('n. potyliczny mniejszy', 'C2, C3'), [(S('boczna strona potylicy, okolica skroniowa', 'górna część małżowiny, strona przyśrodkowa'), 'pr', False)]),
            (S('n. uszny wielki', 'C3 (C2), najsilniejsza'), [(S('małżowina uszna z płatkiem', 'kąt żuchwy, dół zażuchwowy, okolica za uchem'), 'pr', False)]),
            (S('n. poprzeczny szyi', 'C2–C4'), [(S('przednia strona szyi', 'od żuchwy do dołu szyjnego'), 'pr', False)]),
            (S('nn. nadobojczykowe', 'C3, C4', 'przyśrodkowe, pośrednie, tylne'),
             [(S('dolna część trójkąta bocznego szyi', 'skóra pod obojczykiem, okolica naramienna'), 'pr', False)]),
        ]),
        (SB('gałęzie mięśniowe', 'krótkie'), [
            (S('gałęzie krótkie', 'C1–C4, przed połączeniem', 'w splot'),
             [(S('mięśnie głębokie szyi', 'm. prosty przedni i boczny głowy, m. długi głowy', 'i szyi, m. dźwigacz łopatki, mm. pochyłe,',
                 'mm. międzypoprzeczne przednie'), 'pr', False)]),
        ]),
        (SB('gałęzie mięśniowe', 'długie'), [
            (S('gałąź mięśniowa', 'C2, C3'), [(S('m. mostkowo-obojczykowo-sutkowy', 'wspólnie z gałęzią zewnętrzną n. XI'), 'pr', False)]),
            (S('gałąź mięśniowa', 'C3, C4'), [(S('m. czworoboczny', 'wspólnie z n. XI'), 'pr', False)]),
            (S('pętla szyjna', 'gałąź górna: C1, C2,', 'biegnie najpierw torem n. XII', 'gałąź dolna: C2, C3'),
             [(SB('m. mostkowo-gnykowy', 'm. mostkowo-tarczowy', 'm. łopatkowo-gnykowy'), 'pr', False),
              (S('m. tarczowo-gnykowy, m. bródkowo-gnykowy', 'reszta włókien C1, C2: dalej torem n. XII,', 'poza pętlą'), 'pr', True)]),
            (S('n. przeponowy', 'głównie C4, także C3 i C5', 'największa gałąź splotu'),
             [(S('przepona', 'ruchowo wyłącznie n. przeponowy;', 'czuciowo opłucna, osierdzie, otrzewna'), 'pr', False)]),
        ]),
    ]
    GX, GW, R1, NX, NW, R2, CX, CW = 20, 152, 190, 206, 230, 452, 470, 310
    GAP, GG, TOP = 8, 16, 40

    def rowh(n):
        cels = n[1]
        return max(hh(n[0]), sum(hh(c[0]) for c in cels) + GAP * (len(cels) - 1))

    H = TOP + sum(sum(rowh(n) for n in ns) + GAP * (len(ns) - 1) for _, ns in G) + GG * (len(G) - 1) + 12
    d = D(800, H + 64, 'Splot szyjny: gałęzie skórne, mięśniowe i n. przeponowy',
          'Splot szyjny tworzą gałęzie brzuszne C1–C4. Cztery czuciowe gałęzie skórne (n. potyliczny mniejszy, n. uszny wielki, '
          'n. poprzeczny szyi i nn. nadobojczykowe) wychodzą razem w punkcie nerwowym szyi. Gałęzie mięśniowe krótkie zaopatrują głębokie mięśnie szyi, '
          'a cztery długie: m. mostkowo-obojczykowo-sutkowy i m. czworoboczny (wspólnie z n. XI), przez pętlę szyjną mięśnie podgnykowe, '
          'a reszta włókien C1–C2 biegnąca dalej torem n. XII m. tarczowo-gnykowy i m. bródkowo-gnykowy. N. przeponowy, głównie z C4, unerwia ruchowo przeponę.')
    d.zone(8, 10, 176, H - 10, 'SPLOT C1–C4')
    d.zone(192, 10, 256, H - 10, 'NERWY I SEGMENTY')
    d.zone(456, 10, 336, H - 10, 'ZAOPATRUJĄ')

    y = TOP
    for gspec, ns in G:
        hs = [rowh(n) for n in ns]
        gh = sum(hs) + GAP * (len(ns) - 1)
        bx(d, GX, y, GW, gh, gspec)
        cys = []
        yy = y
        for (nspec, cels), h in zip(ns, hs):
            bx(d, NX, yy, NW, h, nspec)
            ch = [hh(c[0]) for c in cels]
            extra = h - (sum(ch) + GAP * (len(cels) - 1))
            ch[-1] += extra
            cy = yy + h / 2
            ty, tys, dash = yy, [], set()
            for i, ((cspec, kind, dsh), c_h) in enumerate(zip(cels, ch)):
                bx(d, CX, ty, CW, c_h, cspec, kind)
                tys.append(ty + c_h / 2)
                if dsh:
                    dash.add(i)
                ty += c_h + GAP
            rail(d, NX + NW, cy, R2, tys, CX - 2, dashed=dash)
            cys.append(cy)
            yy += h + GAP
        rail(d, GX + GW, y + gh / 2, R1, cys, NX - 2)
        y += gh + GG

    yf = H + 22
    d.lines(14, yf, ['Punkt nerwowy szyi: środek tylnego brzegu m. mostkowo-obojczykowo-sutkowego, mniej więcej na wysokości C3.',
                     'Linia przerywana: część włókien C1, C2 nie wchodzi do pętli, tylko biegnie dalej torem n. XII; sam n. XII tych mięśni nie unerwia.'], cls='ts', lh=17)
    return d.write(OUT, 'ana-obw-schemat-splot-szyjny.svg')


# ---------------------------------------------------------------------------------------------
def unerwienie_kg():
    # (nerw spec, [grupy mięśni spec], [(skutek spec, [indeksy grup])])
    N = [
        (S('n. mięśniowo-skórny', 'C5–C7', 'pęczek boczny'),
         [S('przednia grupa mięśni ramienia', 'm. kruczo-ramienny, m. dwugłowy ramienia,', 'm. ramienny')],
         [(S('osłabione zginanie łokcia', 'nie zniesione: zastępują je mięśnie', 'n. promieniowego i pośrodkowego'), [0])]),
        (S('n. pachowy', 'C5, C6', 'pęczek tylny'),
         [S('mięśnie obręczy', 'm. naramienny, m. obły mniejszy')],
         [(S('odwodzenie prawie zniesione', 'w stawie ramiennym;', 'zaburzenia czucia nad m. naramiennym'), [0])]),
        (S('n. promieniowy', 'C5–Th1', 'pęczek tylny'),
         [S('ramię, tylna grupa', 'm. trójgłowy ramienia, m. łokciowy'),
          S('przedramię, grupa boczna', 'm. ramienno-promieniowy,', 'm. prostownik promieniowy długi i krótki nadgarstka'),
          S('przedramię, grupa tylna', 'gałąź głęboka: m. odwracacz, wszystkie prostowniki,', 'm. odwodziciel długi kciuka')],
         [(S('ręka opadająca', 'brak prostowania ręki i palców', 'w stawach śródręczno-paliczkowych;',
             'łokieć nie prostuje się tylko', 'przy uszkodzeniu w jamie pachowej'), [0, 1, 2], [0])]),
        (S('n. pośrodkowy', 'C5–Th1', 'pęczek boczny', 'i przyśrodkowy'),
         [S('przedramię, zginacze', 'm. nawrotny obły, m. zginacz promieniowy nadgarstka,', 'm. dłoniowy długi, m. zginacz powierzchowny palców',
            'i pozostałe zginacze, poza dwoma mięśniami n. łokciowego'),
          S('ręka', 'kłąb kciuka: m. odwodziciel krótki kciuka,', 'm. przeciwstawiacz kciuka, głowa powierzchowna', 'm. zginacza krótkiego kciuka; mm. glistowate I i II')],
         [(S('ręka błogosławiąca', 'przy zaciskaniu pięści kciuk', 'i wskaziciel zostają wyprostowane'), [0]),
          (S('ręka małpia', 'kciuk w płaszczyźnie dłoni,', 'nie zgina się i nie przeciwstawia'), [1])]),
        (S('n. łokciowy', 'C8–Th1', 'pęczek przyśrodkowy'),
         [S('przedramię', 'm. zginacz łokciowy nadgarstka, przyśrodkowa', 'część m. zginacza głębokiego palców (IV i V)'),
          S('ręka', 'mięśnie kłębu palca V, wszystkie mm. międzykostne,', 'mm. glistowate III i IV, m. przywodziciel kciuka,',
            'głowa głęboka m. zginacza krótkiego kciuka')],
         [(S('ręka szponiasta', 'palce w wyproście w stawach', 'śródręczno-paliczkowych i w zgięciu', 'w międzypaliczkowych; głównie IV i V'), [1])]),
    ]
    NX, NW, R1, MX, MW, R2, SX, SW = 18, 140, 172, 186, 344, 546, 562, 222
    GAP, GG, TOP = 8, 18, 40

    # wysokości grup mięśni; skutki muszą się zmieścić w wysokości swoich grup
    lay = []
    for nspec, groups, effects in N:
        hs = [hh(g) for g in groups]
        for espec, idx, *_ in effects:
            need = hh(espec)
            have = sum(hs[i] for i in idx) + GAP * (len(idx) - 1)
            if need > have:
                hs[idx[-1]] += need - have
        lay.append(hs)
    H = TOP + sum(sum(hs) + GAP * (len(hs) - 1) for hs in lay) + GG * (len(N) - 1) + 12

    d = D(800, H + 64, 'Unerwienie mięśni kończyny górnej i skutki porażeń',
          'Mapa „nerw → grupa mięśni → obraz porażenia” dla pięciu głównych nerwów kończyny górnej. N. mięśniowo-skórny unerwia przednią grupę mięśni ramienia, '
          'n. pachowy m. naramienny i m. obły mniejszy, n. promieniowy prostowniki ramienia i przedramienia z grupą boczną (porażenie: ręka opadająca). '
          'N. pośrodkowy zaopatruje zginacze przedramienia poza dwoma mięśniami n. łokciowego i mięśnie kłębu kciuka (ręka błogosławiąca i ręka małpia), '
          'a n. łokciowy m. zginacz łokciowy nadgarstka, część m. zginacza głębokiego palców i większość mięśni ręki (ręka szponiasta).')
    d.zone(8, 10, 158, H - 10, 'NERW')
    d.zone(176, 10, 364, H - 10, 'MIĘŚNIE')
    d.zone(552, 10, 240, H - 10, 'PORAŻENIE')

    y = TOP
    for (nspec, groups, effects), hs in zip(N, lay):
        gh = sum(hs) + GAP * (len(hs) - 1)
        bx(d, NX, y, NW, gh, nspec)
        ys, cys = [], []
        yy = y
        for g, h in zip(groups, hs):
            bx(d, MX, yy, MW, h, g)
            ys.append(yy)
            cys.append(yy + h / 2)
            yy += h + GAP
        rail(d, NX + NW, y + gh / 2, R1, cys, MX - 2)
        for espec, idx, *dd in effects:
            dsh = set(dd[0]) if dd else set()
            e0 = ys[idx[0]]
            e1 = ys[idx[-1]] + hs[idx[-1]]
            bx(d, SX, e0, SW, e1 - e0, espec, 'pr')
            ecy = (e0 + e1) / 2
            if len(idx) == 1:
                d.arrow(MX + MW, cys[idx[0]], SX - 2, cys[idx[0]])
            else:
                # pola zależne od miejsca uszkodzenia (dsh) idą osobną strzałką przerywaną
                solid = [i for i in idx if i not in dsh]
                for i in idx:
                    if i in dsh:
                        d.arrow(MX + MW, cys[i], SX - 2, cys[i], dashed=True)
                for i in solid:
                    d.line(MX + MW, cys[i], R2, cys[i])
                ry = (cys[solid[0]] + cys[solid[-1]]) / 2
                d.line(R2, cys[solid[0]], R2, cys[solid[-1]])
                d.arrow(R2, ry, SX - 2, ry)
        y += gh + GG

    yf = H + 22
    d.lines(14, yf, ['Strzałka: porażenie mięśni z danego pola prowadzi do obrazu klinicznego z prawej kolumny; przerywana: tylko przy uszkodzeniu w jamie pachowej.',
                     'Uszkodzenie n. pośrodkowego na ramieniu poraża cały nerw i daje zarówno rękę błogosławiącą, jak i rękę małpią.'], cls='ts', lh=17)
    return d.write(OUT, 'ana-obw-schemat-unerwienie-miesni-kg.svg')


if __name__ == '__main__':
    splot_szyjny()
    unerwienie_kg()
