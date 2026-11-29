"""Schematy do rozdziału ANA-OBW (anatomia, nerwy obwodowe), zsvg v2.
Źródło merytoryczne: rozdział ANA-OBW (sekcja #splot-ramienny, #nerwy-kg) i Bochenek A., Reicher M., Anatomia człowieka, t. V.
Uruchomienie: python3 ANA-OBW.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D

OUT = os.path.join(W, 'out', 'anatomia')


def splot_ramienny():
    d = D(800, 604, 'Splot ramienny: od korzeni do gałęzi końcowych',
          'Pięć korzeni splotu ramiennego (C5–Th1) łączy się w trzy pnie: górny z C5 i C6, środkowy z C7, dolny z C8 i Th1, '
          'a każdy pień dzieli się na część przednią i tylną. Części przednie pnia górnego i środkowego tworzą pęczek boczny, '
          'część przednia pnia dolnego pęczek przyśrodkowy, a części tylne wszystkich pni pęczek tylny. '
          'Pęczek boczny daje n. mięśniowo-skórny i korzeń boczny n. pośrodkowego, pęczek przyśrodkowy n. łokciowy, '
          'korzeń przyśrodkowy n. pośrodkowego i nerwy skórne przyśrodkowe ramienia i przedramienia, a pęczek tylny n. promieniowy i n. pachowy.')

    # strefy (z lewej do prawej)
    d.zone(10, 10, 80, 524, 'KORZENIE')
    d.zone(98, 10, 128, 524, 'PNIE')
    d.zone(234, 10, 92, 524, 'CZĘŚCI')
    d.zone(334, 10, 152, 524, 'PĘCZKI')
    d.zone(494, 10, 296, 524, 'GAŁĘZIE KOŃCOWE')

    # korzenie: środki y
    R = {'C5': 85, 'C6': 145, 'C7': 245, 'C8': 345, 'Th1': 405}
    for k, y in R.items():
        d.box(24, y - 15, 52, 30, [k])

    # pnie
    T = {'górny': (115, 'C5–C6'), 'środkowy': (245, 'C7'), 'dolny': (375, 'C8–Th1')}
    for k, (y, seg) in T.items():
        d.box(106, y - 22, 104, 44, [k, seg])

    # korzenie -> pnie (łączenie na szynie x=92)
    d.path('M76,85 L92,85 L92,115 L104,115')
    d.path('M76,145 L92,145 L92,115', arrow=False)
    d.arrow(76, 245, 104, 245)
    d.path('M76,345 L92,345 L92,375 L104,375')
    d.path('M76,405 L92,405 L92,375', arrow=False)

    # części: przednia/tylna każdego pnia (kolejność: G-p, G-t, Ś-p, Ś-t, D-t, D-p)
    P = [('przednia', 85, 115), ('tylna', 145, 115),
         ('przednia', 215, 245), ('tylna', 275, 245),
         ('tylna', 345, 375), ('przednia', 405, 375)]
    for name, y, ty in P:
        d.box(236, y - 15, 88, 30, [name])
    # pnie -> części (rozwidlenie na x=222)
    for name, y, ty in P:
        d.path(f'M210,{ty} L222,{ty} L222,{y} L234,{y}')

    # pęczki
    C = {'boczny': (115, 'C5–C7'), 'tylny': (275, 'C5–Th1'), 'przyśrodkowy': (405, 'C8–Th1')}
    for k, (y, seg) in C.items():
        d.box(378, y - 22, 100, 44, [k, seg])

    # części -> pęczki. Szyna x=342 (boczny), x=360 (tylny).
    d.path('M324,85 L342,85 L342,115 L376,115')        # G-p -> boczny
    d.path('M324,215 L342,215 L342,115', arrow=False)   # Ś-p -> boczny
    # G-t -> tylny: jedyne skrzyżowanie (z szyną x=342), z przerwą w linii poziomej
    d.line(324, 145, 338, 145)
    d.path('M346,145 L360,145 L360,275 L376,275')
    d.path('M324,275 L360,275', arrow=False)            # Ś-t -> tylny
    d.path('M324,345 L360,345 L360,275', arrow=False)   # D-t -> tylny
    d.arrow(324, 405, 376, 405)                         # D-p -> przyśrodkowy

    # gałęzie końcowe
    d.box(514, 95, 150, 40, ['n. mięśniowo-skórny', 'C5–C7'])
    d.arrow(478, 115, 512, 115)

    d.box(514, 225, 132, 40, ['n. pachowy', 'C5–C6, nerw krótki'])
    d.box(514, 285, 132, 40, ['n. promieniowy', 'C5–Th1'])
    d.path('M478,275 L498,275 L498,245 L512,245')
    d.path('M498,275 L498,305 L512,305')

    d.box(674, 255, 110, 40, ['n. pośrodkowy', 'C5–Th1'])
    d.path('M428,137 L428,175 L729,175 L729,253')       # korzeń boczny z pęczka bocznego
    d.text(560, 168, 'korzeń boczny (C5–C7)')
    d.path('M428,383 L428,355 L729,355 L729,297')       # korzeń przyśrodkowy z pęczka przyśrodkowego
    d.text(560, 348, 'korzeń przyśrodkowy (C8–Th1)')

    d.box(514, 385, 132, 40, ['n. łokciowy', 'C8–Th1'])
    d.box(514, 433, 270, 40, ['n. skórny przyśrodkowy ramienia', 'C8–Th1'])
    d.box(514, 483, 270, 40, ['n. skórny przyśrodkowy przedramienia', 'C8–Th1'])
    d.arrow(478, 405, 512, 405)
    d.path('M498,405 L498,453 L512,453')
    d.path('M498,453 L498,503 L512,503')

    d.lines(14, 560, ['Części przednie dają nerwy strony zginaczy, części tylne nerwy strony prostowników.',
                      'Część nadobojczykowa: korzenie i pnie. Część podobojczykowa: pęczki wokół t. pachowej.'], cls='ts', lh=17)
    return d.write(OUT, 'ana-obw-schemat-splot-ramienny.svg')


if __name__ == '__main__':
    splot_ramienny()
