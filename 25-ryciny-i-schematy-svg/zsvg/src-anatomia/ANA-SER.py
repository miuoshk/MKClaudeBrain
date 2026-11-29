"""Schematy do rozdziału ANA-SER (anatomia, serce i duże naczynia), zsvg v2.
Źródło merytoryczne: rozdział ANA-SER (sekcja #aorta), ANA-NAC (nazwy tętnic szyjnych i podobojczykowych)
i Bochenek A., Reicher M., Anatomia człowieka, t. III, wyd. IX, PZWL 2012 (str. PDF 176–186).
Uruchomienie: python3 ANA-SER.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D

OUT = os.path.join(W, 'out', 'anatomia')


def luk_aorty():
    d = D(800, 700, 'Aorta piersiowa i gałęzie łuku aorty',
          'Aorta wstępująca oddaje tylko t. wieńcową prawą i lewą. Łuk aorty oddaje kolejno od prawej i od przodu: '
          'pień ramienno-głowowy, który dzieli się na t. podobojczykową prawą i t. szyjną wspólną prawą, '
          'następnie t. szyjną wspólną lewą i jako ostatnią t. podobojczykową lewą. '
          'Za cieśnią aorty łuk przechodzi w aortę piersiową, górną część aorty zstępującej, która oddaje gałęzie trzewne i ścienne, '
          'a po przejściu przez rozwór aortowy przepony staje się aortą brzuszną.')

    # strefy
    d.zone(10, 10, 240, 638, 'ODCINKI AORTY')
    d.zone(258, 10, 532, 114, 'GAŁĘZIE AORTY WSTĘPUJĄCEJ')
    d.zone(258, 132, 532, 244, 'GAŁĘZIE ŁUKU (KOLEJNO OD PRAWEJ I OD PRZODU)')
    d.zone(258, 400, 532, 194, 'GAŁĘZIE AORTY PIERSIOWEJ')

    TX, TW = 24, 212
    tc = TX + TW // 2

    # --- aorta wstępująca
    d.box(TX, 50, TW, 58, ['aorta wstępująca', 'z komory lewej, w osierdziu', 'gałęzie przy zastawce aorty'])
    d.path('M236,79 L278,79', arrow=False)
    d.path('M278,59 L278,99', arrow=False)
    d.arrow(278, 59, 296, 59)
    d.arrow(278, 99, 296, 99)
    d.box(298, 44, 190, 30, ['t. wieńcowa prawa'])
    d.box(298, 84, 190, 30, ['t. wieńcowa lewa'])

    # --- łuk aorty
    d.arrow(tc, 108, tc, 233)
    d.box(TX, 235, TW, 74, ['łuk aorty', 'za rękojeścią mostka', 'od II prawego stawu',
                            'mostkowo-żebrowego do Th3–Th4'])
    d.path('M236,272 L278,272', arrow=False)
    d.path('M278,205 L278,340', arrow=False)
    for y in (205, 280, 340):
        d.arrow(278, y, 296, y)

    d.box(298, 168, 262, 74, ['1. pień ramienno-głowowy', 'pierwsza i największa gałąź, 30–45 mm',
                              'dzieli się przy prawym stawie', 'mostkowo-obojczykowym'])
    d.path('M560,205 L580,205', arrow=False)
    d.path('M580,187 L580,227', arrow=False)
    d.arrow(580, 187, 598, 187)
    d.arrow(580, 227, 598, 227)
    d.box(600, 170, 182, 34, ['t. podobojczykowa prawa'])
    d.box(600, 210, 182, 34, ['t. szyjna wspólna prawa'])

    d.box(298, 258, 262, 44, ['2. t. szyjna wspólna lewa', 'wprost z łuku; ma część piersiową'])
    d.box(298, 318, 262, 44, ['3. t. podobojczykowa lewa', 'ostatnia gałąź łuku, wprost z łuku'])

    # --- cieśń aorty
    d.arrow(tc, 309, tc, 324)
    d.box(TX, 326, TW, 74, ['cieśń aorty', 'końcowy odcinek łuku:', 'od t. podobojczykowej lewej', 'do więzadła tętniczego'])

    # --- aorta piersiowa
    d.arrow(tc, 400, tc, 465)
    d.box(TX, 467, TW, 74, ['aorta piersiowa', 'górna część aorty zstępującej',
                            'śródpiersie tylne', 'od Th3–Th4 do Th12'])
    d.path('M236,504 L278,504', arrow=False)
    d.path('M278,466 L278,542', arrow=False)
    d.arrow(278, 466, 296, 466)
    d.arrow(278, 542, 296, 542)
    d.box(298, 436, 262, 59, ['gałęzie trzewne', 'oskrzelowe, przełykowe,', 'śródpiersiowe, osierdziowe'])
    d.box(298, 505, 262, 74, ['gałęzie ścienne', 'tt. przeponowe górne',
                              'tt. międzyżebrowe tylne (III–XI)', 't. podżebrowa'])

    # --- aorta brzuszna
    d.arrow(tc, 541, tc, 590, 'rozwór aortowy', lx=tc + 8, ly=570)
    d.box(TX, 592, TW, 44, ['aorta brzuszna', 'poniżej przepony, od Th12'])

    d.lines(14, 672, ['Aorta wstępująca oddaje tylko tt. wieńcowe. T. piersiowa wewnętrzna jest gałęzią t. podobojczykowej, nie aorty.',
                      'T. szyjna wspólna lewa i t. podobojczykowa lewa odchodzą wprost z łuku, prawe z pnia ramienno-głowowego.'], lh=17)
    return d.write(OUT, 'ana-ser-schemat-luk-aorty.svg')


if __name__ == '__main__':
    luk_aorty()
