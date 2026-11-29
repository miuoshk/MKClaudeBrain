"""Schemat n. błędnego do rozdziału ANA-NER (anatomia, nerwy czaszkowe), zsvg v2.
Źródło merytoryczne: rozdział ANA-NER (sekcja #bledny) i Bochenek A., Reicher M., Anatomia człowieka, t. V (n. błędny, str. 227–237).
Uruchomienie: python3 ANA-NER-bledny.py  -> ~/w/out/anatomia/ana-ner-schemat-nerw-bledny.svg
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
    """Pudełko z dowolną kolejnością linii: spec = [('b'|'s', tekst), ...], wyśrodkowane w pionie i poziomie."""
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
    """Wszystkie linie pogrubione."""
    return [('b', t) for t in lines]


# kolumny
TX, TW = 24, 176          # pień (zwoje, pień n. X, splot, pnie błędne)
TXB, TWB = 48, 152        # pnie błędne (węższe, żeby zmieścić szynę do pnia tylnego)
R1 = 212                  # szyna pień -> gałęzie
BX_, BW = 228, 244        # gałęzie
R2 = 484                  # szyna gałąź -> gałęzie dalsze
GX, GW = 500, 280         # gałęzie dalsze / zaopatrzenie


def bledny():
    # strefy: (etykieta, wiersze, pień)
    # wiersz: dict(h, br=spec, tg=[(spec, kind, h), ...], gap=dodatkowy odstęp przed wierszem)
    # pień: (pierwszy wiersz, ostatni wiersz, spec, kind, wąski)
    Z = [
        ('ODCINEK GŁOWOWY', [
            dict(h=44, br=S('gałąź oponowa'), tg=[(S('opona twarda', 'tylny dół czaszki'), 'pr', 44)]),
            dict(h=44, br=S('gałąź uszna', 'jedyna gałąź skórna'),
                 tg=[(S('błona bębenkowa, muszla małżowiny', 'przewód słuchowy zewnętrzny'), 'pr', 44)]),
        ], [(0, 1, S('zwój górny', 'w otworze szyjnym'), 'en', False)]),
        ('ODCINEK SZYJNY', [
            dict(h=44, br=S('gałęzie gardłowe'), tg=[(S('splot gardłowy', 'mięśnie gardła i podniebienia miękkiego'), 'pr', 44)]),
            dict(h=96, br=S('n. krtaniowy górny', 'dzieli się przy rogu większym', 'kości gnykowej'),
                 tg=[(S('gałąź wewnętrzna', 'błona śluzowa górnej części krtani'), 'bx', 40),
                     (S('gałąź zewnętrzna', 'm. pierścienno-tarczowy,', 'm. zwieracz gardła dolny'), 'bx', 48)]),
            dict(h=44, gap=24, br=S('gałęzie sercowe szyjne górne'), tg=[(S('splot sercowy'), 'pr', 44)]),
            dict(h=88, br=S('n. krtaniowy wsteczny', 'mięśnie wewnętrzne krtani poza', 'm. pierścienno-tarczowym'),
                 tg=[(S('lewy', 'zawraca pod łukiem aorty'), 'bx', 40),
                     (S('prawy', 'zawraca pod t. podobojczykową prawą'), 'bx', 40)]),
        ], [(0, 1, S('zwój dolny', 'ok. 1 cm poniżej górnego'), 'en', False),
            (2, 3, S('pień n. X', 'w pochewce naczyń szyjnych'), 'bx', False)]),
        ('ODCINEK PIERSIOWY', [
            dict(h=40, br=S('gałęzie sercowe piersiowe'), tg=[(S('splot sercowy'), 'pr', 40)]),
            dict(h=40, br=S('gałęzie oskrzelowe'), tg=[(S('sploty płucne'), 'pr', 40)]),
            dict(h=46, br=SB('gałęzie tchawicze dolne,', 'śródpiersiowe, osierdziowe'),
                 tg=[(SB('tchawica, opłucna śródpiersiowa,', 'osierdzie'), 'pr', 46)]),
            dict(h=56, gap=24, br=S('gałęzie przełykowe'), tg=[(S('przełyk', 'część piersiowa'), 'pr', 56)]),
        ], [(0, 2, S('pień n. X', 'za korzeniem płuca'), 'bx', False),
            (3, 3, S('splot przełykowy', 'lewy n. X na ścianie przedniej,', 'prawy na ścianie tylnej'), 'bx', False)]),
        ('ODCINEK BRZUSZNY', [
            dict(h=44, br=S('gałęzie żołądkowe przednie', 'splot żołądkowy przedni'), tg=[(S('żołądek', 'ściana przednia'), 'pr', 44)]),
            dict(h=44, br=S('gałęzie wątrobowe'), tg=[(S('wątroba'), 'pr', 44)]),
            dict(h=44, gap=16, br=S('gałęzie trzewne', 'do splotu trzewnego'),
                 tg=[(S('splot trzewny', 'trzustka, śledziona, jelito cienkie, nerki'), 'pr', 44)]),
            dict(h=44, br=S('gałęzie żołądkowe tylne', 'splot żołądkowy tylny'), tg=[(S('żołądek', 'ściana tylna'), 'pr', 44)]),
        ], [(0, 1, S('pień błędny przedni', 'głównie z lewego n. X'), 'bx', True),
            (2, 3, S('pień błędny tylny', 'głównie z prawego n. X,', 'silniejszy od przedniego'), 'bx', True)]),
    ]

    GAP, ZTOP, ZBOT, ZGAP = 8, 34, 12, 8
    # wysokość całości
    y = 10
    layout = []
    for lab, rows, trunk in Z:
        z0 = y
        y += ZTOP
        ys = []
        for i, r in enumerate(rows):
            if i:
                y += GAP + r.get('gap', 0)
            ys.append(y)
            y += r['h']
        y += ZBOT
        layout.append((lab, rows, trunk, z0, y, ys))
        y += ZGAP
    H = y - ZGAP + 76

    d = D(800, H, 'Nerw błędny: zwoje i gałęzie w czterech odcinkach',
          'N. błędny tworzy zwój górny w otworze szyjnym i zwój dolny około 1 cm niżej. Odcinek głowowy daje gałąź oponową i uszną, '
          'odcinek szyjny gałęzie gardłowe, n. krtaniowy górny z gałęzią wewnętrzną (czuciową) i zewnętrzną (m. pierścienno-tarczowy, m. zwieracz gardła dolny), gałęzie sercowe szyjne górne '
          'i n. krtaniowy wsteczny, który po lewej zawraca pod łukiem aorty, a po prawej pod t. podobojczykową prawą. '
          'Odcinek piersiowy daje gałęzie sercowe, oskrzelowe, tchawicze, śródpiersiowe, osierdziowe i przełykowe oraz tworzy splot przełykowy, '
          'z którego powstają pnie błędne przedni i tylny, zaopatrujące żołądek, wątrobę i przez splot trzewny inne narządy jamy brzusznej.')

    prev_trunk = None   # (x_środka, y_dołu, wąski)
    for lab, rows, trunk, z0, z1, ys in layout:
        d.zone(8, z0, 784, z1 - z0)
        d.text(780, z0 + 20, lab, 'tz', 'end')   # etykieta z prawej: lewą stroną biegnie pień
        # gałęzie i dalsze
        for r, ry in zip(rows, ys):
            h = r['h']
            bx(d, BX_, ry, BW, h, r['br'])
            tg = r['tg']
            th = sum(t[2] for t in tg) + GAP * (len(tg) - 1)
            ty = ry + (h - th) / 2
            cys = []
            for spec, kind, hh in tg:
                bx(d, GX, ty, GW, hh, spec, kind)
                cys.append(ty + hh / 2)
                ty += hh + GAP
            cy = ry + h / 2
            if len(cys) == 1:
                d.arrow(BX_ + BW, cy, GX - 2, cy)
            else:
                d.line(BX_ + BW, cy, R2, cy)
                for c in cys:
                    d.path(f'M{R2},{cy:g} L{R2},{c:g} L{GX - 2},{c:g}')
        # pień
        for a, b, spec, kind, narrow in trunk:
            y0, y1 = ys[a], ys[b] + rows[b]['h']
            x, w = (TXB, TWB) if narrow else (TX, TW)
            bx(d, x, y0, w, y1 - y0, spec, kind)
            cy = (y0 + y1) / 2
            rys = [ys[i] + rows[i]['h'] / 2 for i in range(a, b + 1)]
            if len(rys) == 1:
                d.arrow(x + w, cy, BX_ - 2, cy)
            else:
                d.line(x + w, cy, R1, cy)
                for c in rys:
                    d.path(f'M{R1},{cy:g} L{R1},{c:g} L{BX_ - 2},{c:g}')
            # połączenie z poprzednim elementem pnia
            if prev_trunk is not None:
                px, pb, pnarrow = prev_trunk
                if narrow and a > 0:
                    # pień tylny: szyna po lewej od pnia przedniego, od dołu splotu przełykowego
                    d.path(f'M34,{splot_bottom} L34,{cy:g} L{TXB - 2},{cy:g}')
                else:
                    d.arrow(px, pb, px, y0 - 2)
            if narrow and a > 0:
                continue
            if spec[0][1] == 'splot przełykowy':
                splot_bottom = y1
            prev_trunk = (TX + TW // 2, y1, narrow)

    yf = layout[-1][4] + 26
    d.lines(14, yf, ['Odcinek piersiowy zaczyna się poniżej odejścia n. krtaniowego wstecznego i kończy na rozworze przełykowym przepony.',
                     'Pnie błędne zawierają włókna obu nerwów. N. X unerwia jelito grube do granicy 2/3 okrężnicy poprzecznej.',
                     'Gałęzie sercowe n. X (szyjne, piersiowe i od n. krtaniowego wstecznego) zwalniają serce; nerwy sercowe z pnia współczulnego je przyspieszają.'], cls='ts', lh=17)
    return d.write(OUT, 'ana-ner-schemat-nerw-bledny.svg')


if __name__ == '__main__':
    bledny()
