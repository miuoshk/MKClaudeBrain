"""Schematy do rozdziału ANA-RDZ (anatomia, rdzeń kręgowy i drogi nerwowe), zsvg v2.
Źródło merytoryczne: rozdział ANA-RDZ (sekcja #ruchowe), ANA-OUN (#istota-biala-jadra, torebka wewnętrzna)
i Bochenek A., Reicher M., Anatomia człowieka, t. IV, wyd. VI, PZWL 2014 (str. PDF 108–112).
Uruchomienie: python3 ANA-RDZ.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D

OUT = os.path.join(W, 'out', 'anatomia')


def droga_piramidowa():
    d = D(800, 812, 'Droga piramidowa: od kory ruchowej do mięśnia',
          'Włókna korowo-rdzeniowe zaczynają się głównie w zakręcie przedśrodkowym, przechodzą przez wieniec promienisty, '
          'przednią część odnogi tylnej torebki wewnętrznej, odnogę mózgu, część brzuszną mostu i piramidę rdzenia przedłużonego. '
          'W skrzyżowaniu piramid 80–90% włókien przechodzi na stronę przeciwną jako droga korowo-rdzeniowa boczna, '
          'a 10–20% biegnie nieskrzyżowane jako droga korowo-rdzeniowa przednia; obie kończą się przy komórkach ruchowych rogów przednich, '
          'które z korzeniami brzusznymi i nerwami tworzą neuron obwodowy. Droga korowo-jądrowa biegnie przez kolano torebki wewnętrznej '
          'do jąder ruchowych nerwów czaszkowych; obok podano objawy uszkodzenia neuronu ośrodkowego i obwodowego.')

    # pasy: neuron ośrodkowy (góra) i obwodowy (dół)
    d.zone(10, 10, 780, 582, 'NEURON OŚRODKOWY')
    d.zone(10, 600, 780, 154)
    d.text(116, 620, 'NEURON OBWODOWY', cls='tz')   # etykieta na prawo od linii korowo-jądrowej
    d.text(592, 30, 'OBJAWY USZKODZENIA', cls='tz')

    # --- droga korowo-rdzeniowa: kolumna główna (środek x=380)
    X, BW = 248, 264
    cx = X + BW // 2
    chain = [
        (44, 44, ['kora ruchowa', 'zakręt przedśrodkowy (płat czołowy)']),
        (108, 34, ['wieniec promienisty']),
        (162, 44, ['torebka wewnętrzna', 'przednia część odnogi tylnej']),
        (226, 34, ['odnoga mózgu']),
        (280, 44, ['most', 'część brzuszna']),
        (344, 44, ['piramida rdzenia przedłużonego', 'przednia powierzchnia']),
        (408, 44, ['skrzyżowanie piramid', 'dolna część rdzenia przedłużonego']),
    ]
    for i, (y, h, lines) in enumerate(chain):
        d.box(X, y, BW, h, lines)
        if i + 1 < len(chain):
            d.arrow(cx, y + h, cx, chain[i + 1][0] - 2)

    # rozdział w skrzyżowaniu piramid
    d.path(f'M{cx},452 L{cx},470', arrow=False)
    d.path('M286,470 L482,470', arrow=False)
    d.arrow(286, 470, 286, 486)
    d.arrow(482, 470, 482, 486)
    d.box(192, 488, 188, 90, ['korowo-rdzeniowa boczna', '80–90% włókien, skrzyżowana',
                               'tylna część sznura bocznego', 'zwykle do S3 albo niżej'])
    d.box(388, 488, 188, 90, ['korowo-rdzeniowa przednia', '10–20% włókien, nieskrzyżowana',
                               'sznur przedni', 'zwykle do zgrubienia szyjnego', 'albo części piersiowej'])

    # --- droga korowo-jądrowa: kolumna lewa (oś x=104)
    d.path('M248,66 L104,66 L104,160')
    d.text(112, 58, 'droga korowo-jądrowa')
    d.box(24, 162, 160, 44, ['torebka wewnętrzna', 'kolano'])
    d.arrow(104, 206, 104, 224)
    d.box(24, 226, 160, 34, ['odnoga mózgu'])
    d.arrow(104, 260, 104, 630)
    d.lines(112, 296, ['włókna skrzyżowane', 'i nieskrzyżowane:', 'większość mięśni', 'z obu półkul;',
                       'wyjątek: mięśnie', 'języka (n. XII)', 'i wyrazowe dolnej', 'części twarzy (n. VII)',
                       'tylko z półkuli', 'przeciwległej'], lh=16)

    # --- neuron obwodowy
    d.box(24, 632, 160, 44, ['jądra ruchowe', 'nerwów czaszkowych'], 'en')
    d.arrow(104, 676, 104, 694)
    d.box(24, 696, 160, 44, ['mięśnie głowy', 'część mięśni szyi'], 'pr')

    d.arrow(286, 578, 286, 630)
    d.arrow(482, 578, 482, 630)
    d.box(X, 632, BW, 44, ['komórki ruchowe rogów przednich', 'korzenie brzuszne → nerwy rdzeniowe'], 'en')
    d.arrow(cx, 676, cx, 694)
    d.box(X, 696, BW, 44, ['mięśnie szkieletowe', 'tułów, kończyny, większość mięśni szyi'], 'pr')

    # --- objawy uszkodzenia (kolumna prawa)
    d.box(592, 44, 190, 90, ['niedowład spastyczny', 'napięcie mięśni wzmożone',
                             'odruchy własne wzmożone', 'zwykle odruchy patologiczne,', 'np. Babińskiego'], 'pr')
    d.box(592, 376, 190, 104, ['strona niedowładu', 'uszkodzenie w mózgowiu', '(nad skrzyżowaniem):', 'strona przeciwna',
                              'droga boczna w rdzeniu:', 'ta sama strona'], 'pr')
    d.box(592, 632, 190, 74, ['niedowład wiotki', 'napięcie mięśni obniżone',
                              'odruchy zmienione', 'długo trwający: zanik mięśni'], 'pr')

    d.lines(14, 778, ['Neuron ośrodkowy leży w całości w OUN; neuron obwodowy biegnie w dużej części w nerwach obwodowych.',
                      'Między włóknami piramidowymi a komórkami ruchowymi bywają krótkie neurony pośredniczące.'], lh=17)
    return d.write(OUT, 'ana-rdz-schemat-droga-piramidowa.svg')


if __name__ == '__main__':
    droga_piramidowa()
