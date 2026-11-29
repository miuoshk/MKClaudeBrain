"""Schematy do rozdziału ANA-NER (anatomia, nerwy czaszkowe): zwoje przywspółczulne głowy i unerwienie mięśni, zsvg v2.
Źródło merytoryczne: rozdział ANA-NER (#jadra, #twarzowy, #zwoje, #jezykowo-gardlowy, #trojdzielny, #dodatkowy-podjezykowy),
ANA-JAM (#miesnie-zucia), ANA-SZY (#miesnie-szyi) i Bochenek A., Reicher M., Anatomia człowieka, t. V.
Uruchomienie: python3 ANA-NER-zwoje.py  -> ~/w/out/anatomia/*.svg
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
    return _rows(d, x, y, w, h, rows)


def bl2(d, x, y, w, h, spec, kind='bx'):
    """Jak bl, ale dowolna kolejność: spec = [('b'|'s', tekst), ...]."""
    d.raw(f'<rect class="{kind}" x="{x}" y="{y}" width="{w}" height="{h}" rx="7"/>')
    rows = [(t, 'tb', 17) if k == 'b' else (t, 'ts', 15) for k, t in spec]
    return _rows(d, x, y, w, h, rows)


def _rows(d, x, y, w, h, rows):
    cy = y + (h - sum(r[2] for r in rows)) / 2
    for s, cls, lh in rows:
        d.raw(f'<text class="{cls}" x="{x + w / 2:.1f}" y="{cy + lh - 4.5:.1f}" text-anchor="middle">{esc(s)}</text>')
        cy += lh
    return (x, y, w, h)


# ---------------------------------------------------------------------------------------------
def drogi_wydzielnicze():
    d = D(816, 520, 'Przywspółczulne drogi wydzielnicze głowy',
          'Cztery drogi przywspółczulne głowy biegną od jądra w pniu mózgu przez nerw czaszkowy do zwoju, w którym włókna '
          'przełączają się na drugi neuron, a dalej włóknami zazwojowymi do narządu. Jądro dodatkowe n. III przez zwój rzęskowy '
          'zaopatruje m. zwieracz źrenicy i m. rzęskowy. Jądro ślinowe górne przez n. VII daje n. skalisty większy do zwoju '
          'skrzydłowo-podniebiennego (gruczoł łzowy drogą n. jarzmowego i n. łzowego, gruczoły nosa i podniebienia) oraz strunę '
          'bębenkową przez n. językowy do zwoju podżuchwowego (ślinianka podżuchwowa i podjęzykowa). Jądro ślinowe dolne przez n. IX, '
          'n. bębenkowy, splot bębenkowy i n. skalisty mniejszy dochodzi do zwoju usznego, skąd n. uszno-skroniowy prowadzi włókna do ślinianki przyusznej.')

    Z = [(8, 136, 'JĄDRO'), (150, 88, 'NERW'), (244, 156, 'PRZEDZWOJOWE'),
         (406, 120, 'ZWÓJ'), (532, 148, 'ZAZWOJOWE'), (686, 122, 'NARZĄD')]
    for x, w, lab in Z:
        d.zone(x, 10, w, 448, lab)
    bx = [(x + 8, w - 16) for x, w, _ in Z]   # (x, szer.) pudełek w kolumnach
    R = lambda i: bx[i][0] + bx[i][1]         # prawa krawędź pudełka kolumny i
    L = lambda i: bx[i][0]

    # wiersze (środki y): r1 III, r2a łzowy, r2b nos/podniebienie, r3 podżuchwowy, r4 przyuszna
    r1, r2a, r2b, r3, r4 = 80, 160, 232, 312, 400
    # --- droga 1: n. III
    bl(d, L(0), r1 - 30, bx[0][1], 60, ['jądro dodatkowe', 'n. III'], ['śródmózgowie'], 'en')
    bl(d, L(1), r1 - 18, bx[1][1], 36, ['n. III'])
    bl(d, L(2), r1 - 26, bx[2][1], 52, ['korzeń krótki'], ['od gałęzi dolnej n. III'])
    bl(d, L(3), r1 - 26, bx[3][1], 52, ['zwój', 'rzęskowy'], (), 'en')
    bl(d, L(4), r1 - 26, bx[4][1], 52, ['nn. rzęskowe', 'krótkie'])
    bl(d, L(5), r1 - 30, bx[5][1], 60, ['m. zwieracz', 'źrenicy,', 'm. rzęskowy'], (), 'pr')
    for i in range(5):
        d.arrow(R(i), r1, L(i + 1) - 2, r1)

    # --- drogi 2 i 3: jądro ślinowe górne, n. VII
    ym = (r2a + r3) / 2
    bl(d, L(0), ym - 30, bx[0][1], 60, ['jądro ślinowe', 'górne'], ['most'], 'en')
    bl(d, L(1), r2a - 26, bx[1][1], r3 - r2a + 52, ['n. VII'], ['n. pośredni'])
    d.arrow(R(0), ym, L(1) - 2, ym)
    # n. skalisty większy (wiersz 2a/2b) i struna bębenkowa (wiersz 3)
    ys = (r2a + r2b) / 2
    bl(d, L(2), ys - 34, bx[2][1], 68, ['n. skalisty', 'większy'], ['od kolanka,', 'przez kanał skrzydłowy'])
    d.arrow(R(1), ys, L(2) - 2, ys)
    bl(d, L(2), r3 - 26, bx[2][1], 52, ['struna bębenkowa'], ['przez n. językowy (V3)'])
    d.arrow(R(1), r3, L(2) - 2, r3)
    # zwój skrzydłowo-podniebienny
    bl(d, L(3), ys - 34, bx[3][1], 68, ['zwój', 'skrzydłowo-', 'podniebienny'], (), 'en')
    d.arrow(R(2), ys, L(3) - 2, ys)
    bl(d, L(4), r2a - 30, bx[4][1], 60, ['n. jarzmowy (V2)'], ['gałąź łącząca', 'do n. łzowego (V1)'])
    bl(d, L(4), r2b - 26, bx[4][1], 52, ['gałęzie nosowe', 'tylne,'], ['nn. podniebienne'])
    xr = R(3) + 11
    d.path(f'M{R(3)},{ys} L{xr},{ys} L{xr},{r2a} L{L(4) - 2},{r2a}')
    d.path(f'M{xr},{ys} L{xr},{r2b} L{L(4) - 2},{r2b}')
    bl(d, L(5), r2a - 22, bx[5][1], 44, ['gruczoł łzowy'], (), 'pr')
    bl(d, L(5), r2b - 26, bx[5][1], 52, ['gruczoły nosa', 'i podniebienia'], (), 'pr')
    d.arrow(R(4), r2a, L(5) - 2, r2a)
    d.arrow(R(4), r2b, L(5) - 2, r2b)
    # zwój podżuchwowy
    bl(d, L(3), r3 - 26, bx[3][1], 52, ['zwój', 'podżuchwowy'], (), 'en')
    bl(d, L(4), r3 - 26, bx[4][1], 52, ['gałęzie', 'gruczołowe'])
    bl(d, L(5), r3 - 30, bx[5][1], 60, ['ślinianka', 'podżuchwowa', 'i podjęzykowa'], (), 'pr')
    for i in (2, 3, 4):
        d.arrow(R(i), r3, L(i + 1) - 2, r3)

    # --- droga 4: jądro ślinowe dolne, n. IX
    bl(d, L(0), r4 - 34, bx[0][1], 68, ['jądro ślinowe', 'dolne'], ['rdzeń', 'przedłużony'], 'en')
    bl(d, L(1), r4 - 18, bx[1][1], 36, ['n. IX'])
    bl2(d, L(2), r4 - 40, bx[2][1], 80, [('b', 'n. bębenkowy'), ('s', '↓ splot bębenkowy ↓'), ('b', 'n. skalisty'), ('b', 'mniejszy')])
    bl(d, L(3), r4 - 26, bx[3][1], 52, ['zwój', 'uszny'], (), 'en')
    bl(d, L(4), r4 - 30, bx[4][1], 60, ['n. uszno-', 'skroniowy'], ['przez gałąź łączącą'])
    bl(d, L(5), r4 - 22, bx[5][1], 44, ['ślinianka', 'przyuszna'], (), 'pr')
    for i in range(5):
        d.arrow(R(i), r4, L(i + 1) - 2, r4)

    d.lines(14, 484, ['Szron: jądro, w którym zaczynają się włókna przedzwojowe, i zwój, w którym przełączają się na drugi neuron.',
                      'Do gruczołu łzowego i ślinianki przyusznej włókna zazwojowe biegną gałęziami n. V, które są dla nich tylko drogą.'], cls='ts', lh=17)
    return d.write(OUT, 'ana-ner-schemat-drogi-wydzielnicze.svg')


# ---------------------------------------------------------------------------------------------
def zwoje_korzenie():
    d = D(816, 708, 'Zwoje przywspółczulne głowy: korzenie i gałęzie',
          'Każdy z czterech zwojów przywspółczulnych głowy (rzęskowy, skrzydłowo-podniebienny, podżuchwowy, uszny) przyjmuje '
          'trzy korzenie: czuciowy zawsze z n. V, przywspółczulny z n. III, VII albo IX oraz współczulny ze splotu okołotętniczego. '
          'Synapsy tworzą w zwoju tylko włókna przywspółczulne, włókna czuciowe i współczulne przechodzą bez przełączenia. '
          'Gałęzie odprowadzające prowadzą włókna do narządów: m. zwieracza źrenicy i m. rzęskowego, gruczołu łzowego i gruczołów nosa, '
          'ślinianki podżuchwowej i podjęzykowej oraz ślinianki przyusznej.')

    Z = [(8, 284, 'KORZENIE'), (298, 120, 'ZWÓJ'), (424, 208, 'GAŁĘZIE ODPROWADZAJĄCE'), (638, 170, 'NARZĄD')]
    for x, w, lab in Z:
        d.zone(x, 10, w, 634, lab)
    KX, KW = 16, 260          # korzenie
    GX, GW = 310, 96          # zwój
    OX, OW = 432, 192         # gałęzie odprowadzające
    NX, NW = 646, 154         # narząd

    BH, GAP = 40, 6           # wysokość pudełka korzenia, odstęp
    blocks = [
        ('rzęskowy', ['oczodół'],
         [('n. nosowo-rzęskowy (V1)', 'czuciowy'),
          ('n. III, gałąź dolna', 'przywspółczulny · jądro dodatkowe n. III'),
          ('splot szyjno-tętniczy wewnętrzny', 'współczulny')],
         [(['nn. rzęskowe krótkie'], ['do gałki ocznej'], ['m. zwieracz źrenicy', 'm. rzęskowy'], [])]),
        ('skrzydłowo-|podniebienny', ['dół skrzydłowo-', 'podniebienny'],
         [('nn. skrzydłowo-podniebienne (V2)', 'czuciowy'),
          ('n. skalisty większy (VII)', 'przywspółczulny · jądro ślinowe górne'),
          ('n. skalisty głęboki', 'współczulny · splot szyjno-tętniczy wewnętrzny')],
         [(['n. jarzmowy → n. łzowy'], ['gałąź łącząca V2 z V1'], ['gruczoł łzowy'], []),
          (['gałęzie nosowe tylne,', 'nn. podniebienne'], ['gałęzie oczodołowe, gałąź gardłowa'],
           ['gruczoły jamy nosowej,'], ['podniebienia i górnej', 'części gardła'])]),
        ('podżuchwowy', ['pod n. językowym'],
         [('z n. językowego (V3)', 'czuciowy'),
          ('struna bębenkowa (VII)', 'przywspółczulny · przez n. językowy'),
          ('splot t. twarzowej', 'współczulny')],
         [(['gałęzie gruczołowe'], ['i włókna w n. językowym'], ['ślinianka podżuchwowa', 'ślinianka podjęzykowa'], ['gruczoły języka'])]),
        ('uszny', ['pod otworem', 'owalnym'],
         [('z n. żuchwowego (V3)', 'czuciowy'),
          ('n. skalisty mniejszy (IX)', 'przywspółczulny · jądro ślinowe dolne'),
          ('splot szyjno-tętniczy wewnętrzny', 'współczulny · lub splot t. oponowej środkowej')],
         [(['gałąź łącząca'], ['z n. uszno-skroniowym'], ['ślinianka przyuszna'], ['gruczoły policzkowe'])]),
    ]
    y = 40
    for name, loc, roots, outs in blocks:
        bh = 3 * BH + 2 * GAP
        bl(d, GX, y, GW, bh, ['zwój'] + name.split('|'), loc, 'en')
        for k, (src, typ) in enumerate(roots):
            ry = y + k * (BH + GAP)
            bl(d, KX, ry, KW, BH, [src], [typ])
            d.arrow(KX + KW, ry + BH / 2, GX - 2, ry + BH / 2, dashed=(k != 1))
        n = len(outs)
        oh = 52 if n == 1 else 60
        tops = [y + (bh - oh) / 2] if n == 1 else [y, y + bh - oh]
        xr = GX + GW + 12
        for (ob, os_, nb, ns), oy in zip(outs, tops):
            bl(d, OX, oy, OW, oh, ob, os_)
            bl(d, NX, oy, NW, oh, nb, ns, 'pr')
            cy = oy + oh / 2
            d.arrow(OX + OW, cy, NX - 2, cy)
            if n == 1:
                d.arrow(GX + GW, cy, OX - 2, cy)
            else:
                d.path(f'M{xr},{y + bh / 2} L{xr},{cy} L{OX - 2},{cy}')
        if n > 1:
            d.line(GX + GW, y + bh / 2, xr, y + bh / 2)
        y += bh + 20

    d.arrow(16, 666, 52, 666)
    d.text(60, 670, 'linia ciągła: włókna przywspółczulne, przedzwojowe do zwoju (tu przełączenie), zazwojowe od zwoju do narządu')
    d.arrow(16, 688, 52, 688, dashed=True)
    d.text(60, 692, 'linia przerywana: włókna czuciowe (z n. V) i współczulne, przechodzą przez zwój bez przełączenia')
    return d.write(OUT, 'ana-ner-schemat-zwoje-korzenie.svg')


# ---------------------------------------------------------------------------------------------
def unerwienie_miesni():
    # grupy: (nerw: bold, small), [(gałąź bold, gałąź small, mięśnie bold, mięśnie small, dopisek z prawej)]
    G = [
        (['n. żuchwowy', '(V3)'], ['I łuk skrzelowy'], [
            (['n. żwaczowy'], [], ['żwacz'], [], 'mięsień żucia'),
            (['nn. skroniowe głębokie'], [], ['m. skroniowy'], [], 'mięsień żucia'),
            (['n. skrzydłowy boczny'], [], ['m. skrzydłowy boczny'], [], 'mięsień żucia'),
            (['n. skrzydłowy przyśrodkowy'], [], ['m. skrzydłowy przyśrodkowy'],
             ['m. napinacz podniebienia miękkiego, m. napinacz błony bębenkowej'], 'mięsień żucia'),
            (['n. żuchwowo-gnykowy'], ['z n. zębodołowego dolnego'],
             ['m. żuchwowo-gnykowy', 'm. dwubrzuścowy, brzusiec przedni'], [], None),
        ]),
        (['n. twarzowy', '(VII)'], ['II łuk skrzelowy'], [
            (['n. strzemiączkowy'], ['w kanale n. VII'], ['m. strzemiączkowy'], [], None),
            (['n. uszny tylny'], ['za otworem rylcowo-sutkowym'],
             ['mięśnie małżowiny usznej'], ['brzusiec potyliczny m. potyliczno-czołowego'], None),
            (['gałąź dwubrzuścowa'], ['za otworem rylcowo-sutkowym'], ['m. dwubrzuścowy, brzusiec tylny'], [], None),
            (['gałąź rylcowo-gnykowa'], ['z gałęzi dwubrzuścowej'], ['m. rylcowo-gnykowy'], [], None),
            (['splot przyuszniczy'], ['gałęzie skroniowe, jarzmowe,', 'policzkowe, brzeżna żuchwy', 'i szyi'],
             ['mięśnie wyrazowe', 'm. szeroki szyi'], [], None),
        ]),
        (['n. językowo-', 'gardłowy (IX)'], [], [
            (['gałąź m. rylcowo-', 'gardłowego'], [], ['m. rylcowo-gardłowy'], [], None),
        ]),
        (['n. dodatkowy', '(XI)'], [], [
            (['gałąź zewnętrzna'], [], ['m. mostkowo-obojczykowo-sutkowy', 'm. czworoboczny'], ['oba dostają też włókna ze splotu szyjnego'], None),
        ]),
        (['n. podjęzykowy', '(XII)'], [], [
            (['gałęzie językowe'], [], ['wszystkie mięśnie języka'],
             ['wewnętrzne i zewnętrzne: m. bródkowo-językowy,', 'gnykowo-językowy i rylcowo-językowy'], None),
        ]),
        (['splot szyjny'], [], [
            (['gałązki drogą n. XII'], ['włókna C1–C2 w pniu n. XII'], ['m. bródkowo-gnykowy', 'm. tarczowo-gnykowy'], [], None),
            (['pętla szyjna'], ['gałąź górna biegnie w n. XII'],
             ['m. mostkowo-gnykowy, m. łopatkowo-gnykowy', 'm. mostkowo-tarczowy'], [], None),
        ]),
    ]
    hrow = lambda b: max(32, 12 + 17 * len(b[0]) + 15 * len(b[1]), 12 + 17 * len(b[2]) + 15 * len(b[3]))
    GAP, GG, TOP = 8, 16, 40
    H = TOP + sum(sum(hrow(b) for b in br) + GAP * (len(br) - 1) for _, _, br in G) + GG * (len(G) - 1)
    d = D(816, H + 74, 'Unerwienie mięśni żucia, wyrazowych, gnykowych, języka i szyi: nerw → mięśnie',
          'Mapa unerwienia ruchowego mięśni głowy i szyi. N. żuchwowy (V3, I łuk skrzelowy) unerwia mięśnie żucia, '
          'm. żuchwowo-gnykowy i brzusiec przedni m. dwubrzuścowego, a n. twarzowy (VII, II łuk) mięśnie wyrazowe, m. strzemiączkowy, '
          'brzusiec tylny m. dwubrzuścowego i m. rylcowo-gnykowy. N. IX unerwia m. rylcowo-gardłowy, n. XI m. mostkowo-obojczykowo-sutkowy '
          'i m. czworoboczny, n. XII wszystkie mięśnie języka. Splot szyjny unerwia m. bródkowo-gnykowy i m. tarczowo-gnykowy włóknami C1–C2, '
          'dla których n. XII jest tylko drogą, a pozostałe mięśnie podgnykowe przez pętlę szyjną.')
    Z = [(8, 148, 'NERW'), (162, 232, 'GAŁĄŹ'), (400, 408, 'MIĘŚNIE')]
    for x, w, lab in Z:
        d.zone(x, 10, w, H - 2, lab)
    NX, NW, BX, BW, MX, MW = 16, 132, 170, 216, 408, 392
    y = TOP
    pos = {}
    for nb, ns, br in G:
        hs = [hrow(b) for b in br]
        gh = sum(hs) + GAP * (len(br) - 1)
        bl(d, NX, y, NW, gh, nb, ns)
        pos[nb[0]] = (y, gh)
        rail = NX + NW + 10
        yy = y
        cys = []
        for (bb, bs, mb, ms, note), h in zip(br, hs):
            cy = yy + h / 2
            cys.append(cy)
            sub = bb[0] == 'gałąź rylcowo-gnykowa'
            bxx, bww = (BX + 24, BW - 24) if sub else (BX, BW)
            bl(d, bxx, yy, bww, h, bb, bs)
            bl(d, MX, yy, MW, h, mb, ms, 'pr')
            if note:
                tot = 17 * len(mb) + 15 * len(ms)
                d.text(MX + MW - 10, yy + (h - tot) / 2 + 12.5, note, 'ts', 'end')
            d.arrow(BX + BW, cy, MX - 2, cy)
            pos[bb[0]] = (yy, h)
            yy += h + GAP
        # nerw -> gałęzie (szyna); gałąź rylcowo-gnykowa odchodzi od gałęzi dwubrzuścowej
        cys_main = [c for (b, *_), c in zip(br, cys) if b[0] != 'gałąź rylcowo-gnykowa']
        ncy = y + gh / 2
        if len(cys_main) == 1:
            d.arrow(NX + NW, cys_main[0], BX - 2, cys_main[0])
        else:
            d.line(NX + NW, ncy, rail, ncy)
            d.line(rail, min(cys_main), rail, max(cys_main))
            for c in cys_main:
                d.arrow(rail, c, BX - 2, c)
        y += gh + GG

    # gałąź rylcowo-gnykowa z gałęzi dwubrzuścowej
    dy, dh = pos['gałąź dwubrzuścowa']
    ry, rh = pos['gałąź rylcowo-gnykowa']
    d.path(f'M{BX + 12},{dy + dh} L{BX + 12},{ry + rh / 2} L{BX + 22},{ry + rh / 2}')
    # n. XII jako droga dla włókien C1–C2 (linia przerywana)
    xy, xh = pos['n. podjęzykowy']
    gy, gh_ = pos['gałązki drogą n. XII']
    d.path(f'M{NX + 30},{xy + xh} L{NX + 30},{gy - 6} L{BX + 40},{gy - 6} L{BX + 40},{gy - 2}', cls='ld')

    d.lines(14, H + 32, ['M. dwubrzuścowy ma dwa nerwy: brzusiec przedni z I łuku (V3), brzusiec tylny z II łuku (VII).',
                         'Linia przerywana: n. XII jest tylko drogą dla włókien C1–C2 do m. bródkowo-gnykowego i tarczowo-gnykowego.'], cls='ts', lh=17)
    return d.write(OUT, 'ana-ner-schemat-unerwienie-miesni.svg')


if __name__ == '__main__':
    drogi_wydzielnicze()
    zwoje_korzenie()
    unerwienie_miesni()
