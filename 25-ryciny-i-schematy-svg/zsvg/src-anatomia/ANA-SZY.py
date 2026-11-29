"""Schematy do rozdziału ANA-SZY (anatomia, szyja, krtań), zsvg v2.
Źródło merytoryczne: rozdział ANA-SZY (#miesnie-krtani), ANA-NER (#bledny) i Bochenek A., Reicher M., Anatomia człowieka, t. V.
Uruchomienie: python3 ANA-SZY.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D

OUT = os.path.join(W, 'out', 'anatomia')


def B(d, x, cy, w, h, lines, kind='bx'):
    """Pudełko podane środkiem pionowym."""
    return d.box(x, cy - h // 2, w, h, lines, kind)


def unerwienie_krtani():
    d = D(800, 692, 'Unerwienie krtani',
          'Krtań unerwiają dwie gałęzie n. błędnego. N. krtaniowy górny odchodzi od zwoju dolnego n. X i przy rogu większym kości gnykowej '
          'dzieli się na gałąź wewnętrzną, czuciową dla błony śluzowej górnej części krtani nad szparą głośni, i gałąź zewnętrzną dla '
          'm. pierścienno-tarczowego i m. zwieracza gardła dolnego. N. krtaniowy wsteczny, lewy pod łukiem aorty, prawy pod t. podobojczykową prawą, '
          'przez gałąź końcową, n. krtaniowy dolny, unerwia wszystkie pozostałe mięśnie wewnętrzne krtani i błonę śluzową poniżej szpary głośni.')

    d.zone(8, 8, 116, 622, 'NERW')
    d.zone(132, 8, 232, 622, 'NERWY KRTANIOWE')
    d.zone(372, 8, 166, 622, 'GAŁĘZIE')
    d.zone(546, 8, 246, 622, 'ZAOPATRUJĄ')

    X1, W1 = 18, 96
    X2, W2 = 144, 212
    X3, W3 = 384, 142
    X4, W4 = 556, 226
    R1, R2, R3 = 129, 370, 541

    # pień
    B(d, X1, 262, W1, 44, ['n. X', 'n. błędny'])

    # n. krtaniowy górny
    B(d, X2, 120, W2, 64, ['n. krtaniowy górny', 'od zwoju dolnego n. X', 'dzieli się przy rogu większym', 'kości gnykowej'])
    d.path(f'M{X1 + W1},262 L{R1},262 L{R1},120 L{X2 - 2},120')

    B(d, X3, 72, W3, 44, ['gałąź wewnętrzna', 'czuciowa'])
    B(d, X3, 172, W3, 44, ['gałąź zewnętrzna', 'unerwia ruchowo'])
    d.path(f'M{X2 + W2},120 L{R2},120 L{R2},72 L{X3 - 2},72')
    d.path(f'M{R2},120 L{R2},172 L{X3 - 2},172')

    B(d, X4, 72, W4, 56, ['błona śluzowa krtani', 'górna część,', 'nad szparą głośni'], 'pr')
    B(d, X4, 146, W4, 44, ['m. pierścienno-tarczowy', 'napinacz warg głosowych'])
    B(d, X4, 198, W4, 44, ['m. zwieracz gardła dolny', 'mięsień gardła'])
    d.arrow(X3 + W3, 72, X4 - 2, 72)
    d.path(f'M{X3 + W3},172 L{R3},172 L{R3},146 L{X4 - 2},146')
    d.path(f'M{R3},172 L{R3},198 L{X4 - 2},198')

    # n. krtaniowy wsteczny -> n. krtaniowy dolny
    B(d, X2, 418, W2, 80, ['n. krtaniowy wsteczny', 'lewy: pod łukiem aorty', 'prawy: pod t. podobojczykową prawą',
                            'bruzda tchawiczo-przełykowa'])
    d.path(f'M{R1},262 L{R1},418 L{X2 - 2},418')
    B(d, X3, 418, W3, 44, ['n. krtaniowy dolny', 'gałąź końcowa'])
    d.arrow(X2 + W2, 418, X3 - 2, 418)

    T = [(266, ['m. pierścienno-nalewkowy tylny', 'jedyny rozwieracz'], 'bx', 44),
         (318, ['m. pierścienno-nalewkowy boczny', 'zwieracz'], 'bx', 44),
         (370, ['m. tarczowo-nalewkowy', 'zwieracz'], 'bx', 44),
         (422, ['m. nalewkowy', 'zwieracz'], 'bx', 44),
         (474, ['m. głosowy', 'napinacz'], 'bx', 44),
         (530, ['mięśnie wejścia do krtani', 'm. tarczowo-nagłośniowy', 'm. nalewkowo-nagłośniowy'], 'bx', 56),
         (594, ['błona śluzowa krtani', 'poniżej szpary głośni,', 'górna część tchawicy'], 'pr', 52)]
    for y, lines, kind, h in T:
        B(d, X4, y, W4, h, lines, kind)
    d.path(f'M{X3 + W3},418 L{R3},418', arrow=False)
    d.line(R3, T[0][0], R3, T[-1][0])
    for y, *_ in T:
        d.arrow(R3, y, X4 - 2, y)

    d.lines(14, 658, ['Lewy n. krtaniowy wsteczny owija łuk aorty i schodzi do śródpiersia; prawy owija t. podobojczykową prawą wyżej.',
                      'Uszkodzenie n. krtaniowego wstecznego wyłącza mięśnie wewnętrzne krtani poza m. pierścienno-tarczowym.'],
            cls='ts', lh=17)
    return d.write(OUT, 'ana-szy-schemat-unerwienie-krtani.svg')


if __name__ == '__main__':
    unerwienie_krtani()
