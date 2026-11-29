"""Ryciny W12: witaminy. Uruchom: python3 /home/claude/w/src/W12.py"""
import sys, shutil
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D

OUT = '/home/claude/w/notatki/W12'


# ---------------------------------------------------------------- witamina D
def witamina_d():
    d = D(800, 470, 'Synteza i aktywacja witaminy D oraz miejsca wejścia preparatów',
          'W skórze 7-dehydrocholesterol pod wpływem UVB przechodzi w cholekalcyferol (D₃); D₃ i D₂ z diety trafiają wprost do wątroby. '
          'Wątroba hydroksyluje go w pozycji 25 do kalcyfediolu, a nerka w pozycji 1α do kalcytriolu (gdy PTH dużo, a wapnia i fosforanów mało) '
          'albo do 24,25(OH)₂D₃. Kalcytriol przez receptor VDR zwiększa wchłanianie wapnia i fosforanów w jelicie i resorpcję wapnia w nerce '
          'oraz hamuje wydzielanie PTH. Kalcyfediol omija wątrobę, alfakalcydiol i kalcytriol omijają nerkową 1α-hydroksylację, '
          'a takalcytol i kalcypotriol działają miejscowo na VDR w łuszczycy.')
    # strefy
    d.zone(12, 12, 168, 190, 'SKÓRA')
    d.zone(192, 12, 168, 300, 'WĄTROBA')
    d.zone(372, 12, 168, 452, 'NERKA')
    d.zone(552, 12, 240, 380, 'KOMÓRKI DOCELOWE')
    # skóra
    d.box(22, 44, 148, 44, ['7-dehydrocholesterol', 'z cholesterolu'])
    d.arrow(96, 88, 96, 140, 'UVB')
    d.box(22, 142, 148, 44, ['cholekalcyferol', 'witamina D₃'])
    d.drug(22, 214, 'cholekalcyferol', leki='cholekalcyferol')
    d.stim(60, 214, 60, 188)
    d.box(22, 262, 148, 58, ['dieta', 'D₃: tran, tłuszcze', 'D₂: ergosterol drożdży'])
    d.path('M170,291 L186,291 L186,164', arrow=False)
    # wątroba
    d.lines(202, 62, ['1α-OH już jest:', 'wątroba dorabia 25-OH'])
    d.drug(202, 92, 'alfakalcydiol', leki='alfakalcydiol')
    d.stim(254, 116, 254, 140)
    d.path('M330,142 L330,70 L380,70', cls='lb')
    d.arrow(170, 164, 200, 164)
    d.box(202, 142, 148, 44, ['25-hydroksylaza', 'pozycja 25'], 'en')
    d.arrow(276, 186, 276, 232)
    d.box(202, 234, 148, 60, ['kalcyfediol', '25(OH)D₃', 'postać magazynowa'], 'pr')
    d.drug(202, 324, 'kalcyfediol', leki='kalcyfediol')
    d.stim(240, 324, 240, 296)
    d.text(202, 364, 'chora wątroba: pomija 25-OH')
    # nerka
    d.path('M350,264 L366,264 L366,166 L380,166')
    d.path('M366,264 L366,362 L380,362')
    d.box(382, 40, 148, 60, ['kalcytriol', '1,25(OH)₂D₃', 'najaktywniejsza'], 'pr')
    d.drug(462, 110, 'kalcytriol', w=78, leki='kalcytriol')
    d.stim(500, 110, 500, 102)
    d.box(382, 144, 148, 44, ['1α-hydroksylaza', '↑PTH, ↓Ca²⁺, ↓P'], 'en')
    d.arrow(456, 144, 456, 102)
    d.box(382, 340, 148, 44, ['24-hydroksylaza', 'Ca²⁺, P, PTH w normie'], 'en')
    d.arrow(456, 384, 456, 414)
    d.box(382, 416, 148, 44, ['24,25(OH)₂D₃', 'postać „na wstrzymanie”'])
    # efekty
    d.box(562, 44, 198, 48, ['receptor VDR', 'wewnątrzkomórkowy'], 'en')
    d.arrow(530, 64, 560, 64)
    d.path('M760,68 L780,68 L780,296', arrow=False)
    for y, l in [(112, ['jelito', '↑ wchłanianie Ca²⁺ i fosforanów']), (166, ['nerka', '↑ resorpcja zwrotna Ca²⁺']),
                 (220, ['kość', 'mineralizacja (wtórnie)']), (274, ['przytarczyce', '↓ wydzielanie PTH'])]:
        d.box(562, y, 198, 44, l, 'pr')
        d.arrow(780, y + 22, 762, y + 22)
    d.drug(562, 330, 'takalcytol, kalcypotriol', leki='takalcytol;kalcypotriol')
    d.text(562, 370, 'analogi, miejscowo w łuszczycy')
    d.stim(0, 0, 0, 0, path='M562,342 L548,342 L548,80 L560,80')
    return d


# ---------------------------------------------------------------- foliany i B12
def folian_b12():
    d = D(800, 516, 'Cykl folianowy, witamina B₁₂ i miejsca działania leków',
          'Kwas foliowy i dihydrofolian redukuje reduktaza dihydrofolianowa (DHFR) do tetrahydrofolianu (THF). 5,10-metyleno-THF '
          'oddaje jednostkę jednowęglową syntazie tymidylanowej (dTMP do DNA, powstaje DHF) i do syntezy puryn albo przechodzi w '
          '5-metylo-THF, który oddaje metyl homocysteinie w reakcji syntazy metioninowej zależnej od witaminy B₁₂; brak B₁₂ więzi folian '
          'jako 5-metylo-THF (pułapka folianowa). Metotreksat, trimetoprim i pirymetamina hamują DHFR, kwas folinowy omija DHFR, '
          'fluorouracyl hamuje syntazę tymidylanową, a cyjanokobalamina i hydroksykobalamina uzupełniają B₁₂.')
    # DHFR
    d.drug(234, 8, 'metotreksat, trimetoprim, pirymetamina', leki='metotreksat;trimetoprim;pirymetamina')
    d.block(365, 32, 365, 50)
    d.box(24, 52, 170, 52, ['kwas foliowy', 'postać utleniona'])
    d.arrow(194, 78, 268, 78)
    d.box(270, 52, 190, 52, ['DHFR', 'reduktaza dihydrofolianowa'], 'en')
    d.arrow(460, 78, 518, 78)
    d.box(520, 52, 240, 52, ['tetrahydrofolian (THF)', 'postać aktywna'], 'pr')
    d.drug(588, 8, 'kwas folinowy (leukoworyna)', leki='kwas folinowy;leukoworyna')
    d.stim(680, 32, 680, 50)
    d.drug(24, 116, 'kwas foliowy', leki='kwas foliowy')
    d.stim(60, 116, 60, 106)
    # rząd 2
    d.arrow(640, 104, 640, 158)
    d.box(520, 160, 240, 44, ['5,10-metyleno-THF', 'nośnik jednostki jednowęglowej'])
    d.arrow(520, 182, 452, 182)
    d.box(260, 160, 190, 44, ['syntaza tymidylanowa', 'dUMP → dTMP (DNA)'], 'en')
    d.drug(350, 118, 'fluorouracyl', leki='fluorouracyl')
    d.block(400, 142, 400, 158)
    d.arrow(260, 182, 196, 182)
    d.box(24, 160, 170, 44, ['dihydrofolian (DHF)'])
    d.path('M150,160 L150,130 L300,130 L300,106')
    # puryny
    d.path('M560,204 L560,240 L355,240 L355,266')
    d.box(260, 268, 190, 44, ['10-formylo-THF', 'synteza puryn'], 'pr')
    # metylo-THF i B12
    d.arrow(700, 204, 700, 270, 'MTHFR')
    d.box(520, 272, 240, 48, ['5-metylo-THF', 'brak B₁₂: pułapka folianowa'])
    d.arrow(640, 320, 640, 364)
    d.box(520, 366, 240, 52, ['syntaza metioninowa', 'kofaktor: metylokobalamina (B₁₂)'], 'en')
    d.path('M760,392 L784,392 L784,78 L762,78')
    d.box(300, 360, 150, 36, ['homocysteina'])
    d.arrow(450, 378, 518, 378)
    d.arrow(640, 418, 640, 462)
    d.box(520, 464, 240, 40, ['metionina'], 'pr')
    d.drug(24, 434, 'cyjanokobalamina, hydroksykobalamina', leki='cyjanokobalamina;hydroksykobalamina')
    d.stim(0, 0, 0, 0, path='M273,446 L500,446 L500,406 L518,406')
    return d


# ---------------------------------------------------------------- witamina A
def witamina_a():
    d = D(800, 450, 'Witamina A: retinal w widzeniu, kwas retynowy i retinoidy na receptorach RAR i RXR',
          'β-karoten z diety przechodzi w jelicie w retinol, magazynowany w wątrobie; retinol utlenia się do retinalu. '
          '11-cis-retinal z opsyną tworzy rodopsynę pręcików potrzebną do widzenia o zmierzchu, a kwas retynowy działa przez jądrowe '
          'receptory RAR i RXR, sterując różnicowaniem nabłonków, naskórkiem, erytropoezą, gonadami i wzrostem; jego nadmiar w zarodku '
          'wywołuje wady wrodzone. Retinoidy I generacji (tretynoina, izotretynoina, alitretynoina) i II generacji (acytretyna, adapalen, '
          'tazaroten, trifaroten) pobudzają receptory RAR i RXR.')
    d.drug(24, 8, 'betakaroten', leki='betakaroten')
    d.stim(70, 32, 70, 50)
    d.drug(290, 8, 'retinol', leki='retinol')
    d.stim(326, 32, 326, 50)
    d.box(24, 52, 200, 44, ['β-karoten', 'prowitamina: marchew, szpinak'])
    d.arrow(224, 74, 288, 74, 'jelito')
    d.box(290, 52, 200, 44, ['retinol (witamina A)', 'tran, wątroba; magazyn: wątroba'])
    d.arrow(390, 96, 390, 138)
    d.box(290, 140, 200, 44, ['retinal'])
    # widzenie
    d.path('M290,162 L134,162 L134,238')
    d.text(142, 204, '11-cis-retinal')
    d.box(24, 240, 220, 52, ['rodopsyna (pręciki)', '11-cis-retinal + opsyna'], 'en')
    d.arrow(134, 292, 134, 338)
    d.box(24, 340, 220, 60, ['widzenie o zmierzchu', 'niedobór: ślepota zmierzchowa'], 'pr')
    # kwas retynowy
    d.arrow(390, 184, 390, 238)
    d.box(290, 240, 200, 52, ['kwas retynowy', 'all-trans i 9-cis'])
    d.arrow(490, 266, 558, 266)
    d.box(560, 240, 220, 52, ['receptory RAR, RXR', 'jądrowe czynniki transkrypcji'], 'en')
    d.arrow(670, 292, 670, 338)
    d.box(560, 340, 220, 60, ['ekspresja genów', 'różnicowanie nabłonków, naskórek,', 'erytropoeza, gonady, wzrost'], 'pr')
    d.arrow(560, 370, 492, 370)
    d.text(526, 363, 'nadmiar', 'ts', 'middle')
    d.box(290, 340, 200, 60, ['nadmiar w zarodku', 'ciężkie wady wrodzone', 'retinoidy: przeciwwskazane w ciąży'], 'pr')
    d.lines(560, 424, ['tretynoina: ostra białaczka promielocytowa', '(przywraca dojrzewanie promielocytów)'])
    # retinoidy
    d.text(548, 62, 'retinoidy I generacji')
    d.drug(548, 70, 'tretynoina, izotretynoina', leki='tretynoina;izotretynoina')
    d.drug(548, 102, 'alitretynoina', leki='alitretynoina')
    d.text(548, 148, 'retinoidy II generacji')
    d.drug(548, 156, 'acytretyna, adapalen', leki='acytretyna;adapalen')
    d.drug(548, 188, 'tazaroten, trifaroten', leki='tazaroten;trifaroten')
    for x2, y in [(728, 82), (652, 114), (696, 168), (702, 200)]:
        d.line(x2, y, 770, y, 'lb')
    d.stim(0, 0, 0, 0, path='M770,82 L770,238')
    return d


if __name__ == '__main__':
    which = sys.argv[1:] or ['all']
    figs = {'rycina_witamina_d.svg': witamina_d, 'rycina_folian_b12.svg': folian_b12, 'rycina_witamina_a.svg': witamina_a}
    for name, fn in figs.items():
        if which != ['all'] and name not in which:
            continue
        fn().write(OUT, name)
    if which == ['all']:
        shutil.copy('/home/claude/w/notatki/W05/rycina_cykl_witaminy_k.svg', OUT)
