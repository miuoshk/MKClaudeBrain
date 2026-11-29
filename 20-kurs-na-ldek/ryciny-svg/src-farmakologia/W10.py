"""Ryciny do notatki W10 (znieczulenie miejscowe i ogólne, leki zwiotczające).
Uruchom: python3 /home/claude/w/src/W10.py  -> pliki SVG w /home/claude/w/notatki/W10/
"""
import sys
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, tw

OUT = '/home/claude/w/notatki/W10'


def pill_w(label):
    return round(tw(label, 'td') + 22)


# ---------------------------------------------------------------- 1. LZM i kanał NaV
def rycina_la_kanal_na():
    d = D(800, 610, 'Środek znieczulający miejscowo a kanał sodowy',
          'Środek znieczulający miejscowo jest słabą zasadą: w płynie zewnątrzkomórkowym (pH 7,4) przeważa postać zjonizowana BH⁺, która nie przechodzi przez błonę, '
          'a przez błonę aksonu dyfunduje tylko postać niezjonizowana B. W aksoplazmie B przyłącza H⁺ i jako BH⁺ (np. lidokaina, artykaina) blokuje kanał sodowy NaV od wewnątrz, '
          'silniej w kanałach często otwieranych (blokada zależna od użycia). Zapalenie obniża pH i osłabia znieczulenie, NaHCO₃ i pKa bliższe 7,4 przyspieszają jego początek.')
    d.zone(14, 10, 772, 186, 'PŁYN ZEWNĄTRZKOMÓRKOWY (pH 7,4)')
    d.zone(14, 216, 772, 190, 'AKSOPLAZMA')
    d.zone(14, 420, 772, 180, 'pH TKANKI A ZNIECZULENIE')
    d.membrane(14, 206, 786, 206)

    d.box(120, 182, 110, 48, ['kanał Na⁺', 'NaV'], 'en')
    d.arrow(175, 130, 175, 182)
    d.text(167, 162, 'Na⁺', 'tb', 'end')

    d.text(460, 74, 'słaba zasada, pKa 7,6–9,3', 'ts', 'middle')
    d.box(260, 96, 140, 40, ['BH⁺ (przeważa)', 'zjonizowana'])
    d.box(520, 96, 120, 40, ['B', 'niezjonizowana'])
    d.arrow(400, 116, 520, 116, '± H⁺', both=True)
    d.text(330, 156, 'nie przechodzi przez błonę', 'ts', 'middle')
    d.arrow(580, 136, 580, 280, 'przenika przez błonę', lx=588, ly=170)

    d.box(520, 280, 120, 36, ['B', 'niezjonizowana'])
    d.arrow(520, 298, 380, 298, '+ H⁺ (niższe pH)')
    d.drug(194, 286, 'lidokaina, artykaina (BH⁺)', leki='lidokaina;artykaina')
    d.block(210, 286, 210, 230)
    d.box(40, 334, 430, 56, ['blokada zależna od użycia',
                             'BH⁺ wiąże się z kanałami otwartymi i inaktywowanymi:',
                             'im częściej neuron wyładowuje się, tym silniejsza blokada'])

    rows = [
        (452, ['zapalenie, ropień', '↓ pH tkanki (kwasica)'], ['więcej BH⁺ na zewnątrz', 'mniej B przenika do aksonu'],
         ['słabsze, wolniejsze', 'znieczulenie']),
        (500, ['dodatek NaHCO₃', '↑ pH roztworu'], ['więcej postaci B', 'szybciej przez błonę'],
         ['szybszy początek', 'działania']),
        (548, ['pKa bliższe 7,4', 'lidokaina, artykaina'], ['więcej postaci B', 'przy pH 7,4'],
         ['szybki początek', 'prokaina (pKa ok. 8,9): wolny']),
    ]
    for y, a, b, c in rows:
        d.box(30, y, 210, 36, a)
        d.arrow(240, y + 18, 280, y + 18)
        d.box(280, y, 230, 36, b)
        d.arrow(510, y + 18, 550, y + 18)
        d.box(550, y, 220, 36, c, 'pr')
    return d.write(OUT, 'rycina_la_kanal_na.svg')


# ---------------------------------------------------------------- 2. płytka nerwowo-mięśniowa
def rycina_plytka():
    d = D(800, 612, 'Płytka nerwowo-mięśniowa i leki zwiotczające',
          'Impuls w zakończeniu nerwu ruchowego uwalnia acetylocholinę (hamują to toksyna botulinowa i siarczan magnezu). ACh pobudza receptor Nm, który blokują kompetycyjnie '
          'leki niedepolaryzujące (cisatrakurium, pankuronium, rokuronium, wekuronium), a suksametonium pobudza i utrzymuje w depolaryzacji. Neostygmina hamuje AChE i zwiększa ilość ACh, '
          'co odwraca blok niedepolaryzujący; atropina lub glikopironium chronią przed działaniem ACh na receptory M. Sugammadeks wiąże rokuronium i wekuronium. '
          'W miocycie depolaryzację wyczuwa kanał typu L (czujnik napięcia), który mechanicznie otwiera RyR-1 w siateczce; dantrolen blokuje RyR-1.')
    d.zone(14, 10, 772, 160, 'ZAKOŃCZENIE NERWU RUCHOWEGO')
    d.zone(14, 400, 772, 200, 'MIOCYT – MIĘSIEŃ SZKIELETOWY')
    d.zone(590, 192, 196, 128, 'POZA PŁYTKĄ', dashed=True)
    d.membrane(14, 176, 786, 176)
    d.membrane(14, 400, 786, 400)
    d.text(24, 200, 'SZCZELINA', 'tz')

    # zakończenie
    d.box(30, 56, 200, 36, ['impuls nerwowy', 'potencjał czynnościowy, Ca²⁺'])
    d.arrow(230, 74, 320, 74)
    d.box(320, 56, 120, 36, ['ACh', 'w pęcherzykach'], 'pr')
    d.arrow(380, 92, 380, 222)
    d.text(390, 134, 'uwalnianie ACh')
    d.drug(60, 118, 'toksyna botulinowa, siarczan magnezu', leki='toksyna botulinowa;siarczan magnezu')
    d.block(309, 130, 379, 130)

    # szczelina
    d.box(340, 222, 80, 28, ['ACh'], 'pr')
    d.arrow(340, 236, 300, 236)
    d.box(160, 217, 140, 38, ['AChE', 'acetylocholinoesteraza'], 'en')
    d.arrow(160, 236, 134, 236)
    d.box(24, 223, 110, 26, ['cholina + octan'])
    d.drug(160, 262, 'neostygmina')
    d.block(205, 262, 205, 255)
    d.box(605, 217, 165, 38, ['receptory M', 'serce, ślinianki, oskrzela'], 'en')
    d.arrow(420, 236, 605, 236, 'nadmiar ACh (neostygmina)', dashed=True)
    d.drug(605, 270, 'atropina, glikopironium', leki='atropina;glikopironium')
    d.block(690, 270, 690, 255)

    d.arrow(380, 250, 380, 388)
    d.drug(180, 300, 'cisatrakurium, pankuronium', leki='cisatrakurium;pankuronium')
    d.block(356, 324, 356, 388)
    d.drug(180, 340, 'rokuronium, wekuronium', leki='rokuronium;wekuronium')
    d.block(335, 364, 335, 388)
    d.drug(40, 340, 'sugammadeks')
    d.block(131, 352, 180, 352)
    d.drug(420, 330, 'suksametonium')
    d.stim(440, 354, 440, 388)
    d.lines(532, 338, ['depolaryzuje płytkę,', 'brak repolaryzacji'])

    # miocyt
    d.box(320, 388, 140, 44, ['Nm', 'kanał kationowy'], 'en')
    d.arrow(390, 432, 390, 452)
    d.box(230, 452, 200, 36, ['depolaryzacja płytki', '→ potencjał czynnościowy'])
    d.arrow(430, 470, 470, 470)
    d.box(470, 452, 110, 36, ['kanał typu L', 'czujnik napięcia'], 'en')
    d.arrow(580, 470, 616, 470)
    d.box(616, 452, 164, 36, ['RyR-1', 'siateczka sarkoplazmatyczna'], 'en')
    d.arrow(710, 488, 710, 530)
    d.box(630, 530, 150, 36, ['↑ Ca²⁺ w cytoplazmie', 'skurcz'], 'pr')
    d.drug(470, 496, 'dantrolen')
    d.block(0, 0, 0, 0, path='M549,508 L640,508 L640,488')
    d.lines(30, 560, ['hipertermia złośliwa: zmutowany RyR-1 wylewa Ca²⁺ po anestetyku',
                      'halogenowym lub suksametonium; dantrolen jest odtrutką'])
    return d.write(OUT, 'rycina_plytka_nerwowo_miesniowa.svg')


# ---------------------------------------------------------------- 3. cele anestetyków ogólnych
def rycina_cele_anestetykow():
    d = D(800, 460, 'Cele molekularne anestetyków ogólnych',
          'Receptor GABA-A (kanał Cl⁻) wzmacniają propofol, etomidat, tiopental, benzodiazepiny i halogenowe anestetyki wziewne; flumazenil blokuje miejsce benzodiazepinowe. '
          'Receptor NMDA blokują ketamina i esketamina, a przepływ jonów przez niego hamują podtlenek azotu i ksenon. Deksmedetomidyna pobudza receptor α₂, '
          'fentanyl i remifentanyl receptor opioidowy μ, którego antagonistą jest nalokson.')
    d.zone(254, 10, 202, 440, 'NEURON OUN')

    def pills_left(items, ys, fn):
        for (lab, lk), y in zip(items, ys):
            w = pill_w(lab)
            d.drug(240 - w, y, lab, leki=lk)
            fn(240, y + 12, 270, y + 12)

    # GABA-A
    d.box(270, 40, 170, 96, ['receptor GABA-A', 'kanał Cl⁻'], 'en')
    pills_left([('propofol, etomidat, tiopental', 'propofol;etomidat;tiopental'),
                ('midazolam, diazepam', 'midazolam;diazepam'),
                ('sewofluran, izofluran, halotan', 'sewofluran;izofluran;halotan')], [44, 76, 108], d.stim)
    d.drug(300, 148, 'flumazenil')
    d.block(342, 148, 342, 136)
    d.text(392, 164, '(miejsce benzodiazepinowe)')
    d.arrow(440, 88, 470, 88)
    d.box(470, 64, 310, 48, ['↑ napływu Cl⁻ → hiperpolaryzacja', 'sen, niepamięć; propofol bez analgezji',
                             'wziewne: też kanały K⁺ z domeną dwuporową'], 'pr')
    # NMDA
    d.box(270, 196, 170, 64, ['receptor NMDA', 'glutaminian'], 'en')
    pills_left([('ketamina, esketamina', 'ketamina;esketamina'),
                ('podtlenek azotu, ksenon', 'podtlenek azotu;ksenon')], [204, 236], d.block)
    d.arrow(440, 228, 470, 228)
    d.box(470, 204, 310, 48, ['blokada pobudzenia glutaminianem', 'ketamina: znieczulenie zdysocjowane',
                              'silna analgezja, ↑ HR i RR'], 'pr')
    # alfa2
    d.box(270, 290, 170, 44, ['receptor α₂', 'presynaptyczny hamulec'], 'en')
    pills_left([('deksmedetomidyna', 'deksmedetomidyna')], [300], d.stim)
    d.arrow(440, 312, 470, 312)
    d.box(470, 288, 310, 48, ['sedacja z zachowanym kontaktem', '↓ aktywności współczulnej',
                              'bradykardia, ↓ RR'], 'pr')
    # mu
    d.box(270, 364, 170, 44, ['receptor μ', 'opioidowy'], 'en')
    pills_left([('fentanyl, remifentanyl', 'fentanyl;remifentanyl')], [374], d.stim)
    d.drug(300, 420, 'nalokson')
    d.block(340, 420, 340, 408)
    d.arrow(440, 386, 470, 386)
    d.box(470, 362, 310, 48, ['analgezja', 'bez niepamięci i bez hamowania', 'kurczliwości serca'], 'pr')
    return d.write(OUT, 'rycina_cele_anestetykow_ogolnych.svg')


# ---------------------------------------------------------------- 4. anestetyki wziewne: krew/gaz, olej/gaz
def rycina_wziewne():
    d = D(800, 420, 'Anestetyki wziewne: szybkość i siła działania',
          'Wykres pokazuje jakościowo narastanie ciśnienia parcjalnego anestetyku w pęcherzykach (i mózgu) względem mieszaniny wdechowej: '
          'leki o niskim współczynniku krew/gaz (podtlenek azotu, desfluran, sewofluran) osiągają je szybko, o wysokim (halotan, enfluran, izofluran) wolno. '
          'Współczynnik krew/gaz decyduje o szybkości indukcji i wybudzenia, a współczynnik olej/gaz o sile działania: im wyższy, tym niższe MAC.')
    # wykres
    d.raw('<path class="ax" d="M70,48 L70,300 L392,300"/>')
    d.raw('<path class="ax" d="M66,56 L70,48 L74,56 M384,296 L392,300 L384,304"/>')
    d.raw('<path class="ax" style="stroke-dasharray:3 3" d="M70,70 L380,70"/>')
    d.text(76, 64, 'stężenie wdechowe (100%)')
    d.text(70, 36, 'ciśnienie parcjalne w pęcherzykach ≈ w mózgu', 'ts')
    d.text(392, 320, 'czas od początku podawania', 'ts', 'end')
    d.raw('<path class="cur" d="M70,300 C82,170 120,112 380,90"/>')
    d.raw('<path class="cur" style="stroke-dasharray:7 4" d="M70,300 C120,250 220,214 380,196"/>')
    d.lines(180, 152, ['niski krew/gaz: szybko', 'podtlenek azotu, desfluran, sewofluran'])
    d.lines(200, 254, ['wysoki krew/gaz: wolno', 'halotan, enfluran, izofluran'])
    d.lines(30, 352, ['MAC: pęcherzykowe ciśnienie parcjalne, które znosi',
                      'ruchową reakcję na nacięcie skóry u 50% badanych.',
                      'Olej/gaz nie wpływa istotnie na szybkość indukcji.'])

    # łańcuchy
    d.text(430, 36, 'SZYBKOŚĆ: WSPÓŁCZYNNIK KREW/GAZ', 'tz')
    d.box(430, 48, 350, 36, ['niski krew/gaz', 'lek słabo rozpuszcza się we krwi („szklanka”)'])
    d.arrow(605, 84, 605, 104)
    d.box(430, 104, 350, 36, ['krew szybko się wysyca', '↑ ciśnienia parcjalnego we krwi i w mózgu'])
    d.arrow(605, 140, 605, 160)
    d.box(430, 160, 350, 36, ['szybka indukcja i szybkie wybudzenie', 'podtlenek azotu, desfluran, sewofluran'], 'pr')

    d.text(430, 236, 'SIŁA: WSPÓŁCZYNNIK OLEJ/GAZ', 'tz')
    d.box(430, 248, 350, 36, ['wysoki olej/gaz', 'lek dobrze rozpuszcza się w tłuszczach'])
    d.arrow(605, 284, 605, 304)
    d.box(430, 304, 350, 36, ['więcej leku w błonach neuronów', 'przy tym samym ciśnieniu parcjalnym'])
    d.arrow(605, 340, 605, 360)
    d.box(430, 360, 350, 36, ['silniejsze działanie = niższe MAC', 'halotan najsilniejszy; N₂O: MAC ok. 1,01 atm'], 'pr')
    return d.write(OUT, 'rycina_wziewne_krew_gaz.svg')


if __name__ == '__main__':
    rycina_la_kanal_na()
    rycina_plytka()
    rycina_cele_anestetykow()
    rycina_wziewne()
