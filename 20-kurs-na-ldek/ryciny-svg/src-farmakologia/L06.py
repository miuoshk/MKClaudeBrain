"""Ryciny do notatki L06 (gospodarka wapniowa, cukrzyca, otyłość).
Uruchom: python3 /home/claude/w/src/L06.py  -> zapisuje SVG do /home/claude/w/notatki/L06/ (+ szlak do /home/claude/w/schematy/).
"""
import sys, shutil
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D

OUT = '/home/claude/w/notatki/L06'
SCH = '/home/claude/w/schematy'


# ---------------------------------------------------------------- 1. komórka beta
def komorka_beta():
    d = D(800, 640, 'Wydzielanie insuliny przez komórkę β i miejsca działania leków',
          'Glukoza wchodzi do komórki β przez GLUT2, glukokinaza i glikoliza zwiększają stosunek ATP/ADP, '
          'co zamyka kanał K_ATP (Kir6.2 i SUR1), depolaryzuje błonę, otwiera kanały Ca²⁺ i wywołuje egzocytozę insuliny. '
          'Pochodne sulfonylomocznika i glinidy zamykają K_ATP przez SUR1 niezależnie od glukozy. '
          'GLP-1 i GIP z jelita przez receptory sprzężone z Gs zwiększają cAMP i wzmacniają wydzielanie tylko przy wysokiej glukozie; '
          'analogi GLP-1 i tirzepatyd pobudzają te receptory, a gliptyny hamują DPP-IV rozkładający GLP-1.')
    d.zone(14, 10, 214, 620, 'KREW I JELITO')
    d.zone(242, 10, 544, 620, 'KOMÓRKA β WYSP TRZUSTKI')

    # lewa strefa
    d.box(30, 52, 182, 48, ['glukoza', '↑ po posiłku'])
    d.arrow(212, 76, 270, 76)
    d.box(30, 330, 182, 48, ['posiłek', 'komórki L i K jelita'])
    d.arrow(121, 378, 121, 418)
    d.box(30, 420, 182, 44, ['GLP-1, GIP', 'inkretyny'], 'pr')
    d.arrow(212, 442, 270, 442)
    d.arrow(121, 464, 121, 498)
    d.box(30, 500, 182, 48, ['DPP-IV', 'rozkład GLP-1 w minuty'], 'en')
    d.drug(29, 576, 'sytagliptyna, linagliptyna', leki='sytagliptyna;linagliptyna')
    d.block(121, 576, 121, 550)
    d.text(121, 616, 'gliptyny (inhibitory DPP-IV)', 'ts', 'middle')

    # kolumna 1 komórki: metabolizm glukozy
    cx = 367
    d.box(272, 52, 190, 48, ['GLUT2', 'u człowieka głównie GLUT1'], 'en')
    d.arrow(cx, 100, cx, 126)
    d.box(272, 128, 190, 36, ['glukokinaza'], 'en')
    d.arrow(cx, 164, cx, 190)
    d.box(272, 192, 190, 48, ['glikoliza, oddychanie', 'mitochondrialne'])
    d.arrow(cx, 240, cx, 266)
    d.box(272, 268, 190, 40, ['↑ ATP/ADP'], 'pr')
    d.arrow(462, 288, 548, 288)

    # kolumna 2: kanały i egzocytoza
    c2 = 660
    d.lines(560, 52, ['SU i glinidy zamykają K_ATP przez SUR1', 'niezależnie od glukozy → hipoglikemia,', '↑ masy ciała'])
    d.text(560, 142, 'pochodne sulfonylomocznika', 'ts')
    d.drug(560, 150, 'glimepiryd, gliklazyd', leki='glimepiryd;gliklazyd')
    d.text(612, 198, 'glinidy (inne miejsce SUR1)', 'ts')
    d.drug(612, 204, 'repaglinid, nateglinid', leki='repaglinid;nateglinid')
    d.block(580, 174, 580, 254)
    d.block(700, 228, 700, 254)
    d.box(550, 256, 220, 64, ['kanał K_ATP (Kir6.2 + SUR1)', 'ATP wypiera Mg-ADP → zamknięcie,', 'K⁺ nie wypływa'], 'en')
    d.arrow(c2, 320, c2, 346)
    d.box(550, 348, 220, 36, ['depolaryzacja błony'])
    d.arrow(c2, 384, c2, 410)
    d.box(550, 412, 220, 48, ['kanał Ca²⁺ typu L', 'zależny od napięcia'], 'en')
    d.arrow(c2, 460, c2, 504, 'napływ Ca²⁺')
    d.box(550, 506, 220, 48, ['egzocytoza insuliny', 'ziarnistości: heksamery z Zn²⁺'], 'pr')

    # kolumna 1 dół: inkretyny
    d.text(272, 368, 'analogi GLP-1, oporne na DPP-IV', 'ts')
    d.drug(272, 376, 'liraglutyd, semaglutyd, dulaglutyd', leki='liraglutyd;semaglutyd;dulaglutyd')
    d.stim(390, 400, 390, 418)
    d.drug(440, 330, 'tirzepatyd', leki='tirzepatyd')
    d.stim(0, 0, 0, 0, path='M525,342 L538,342 L538,442 L504,442')
    d.box(272, 420, 230, 44, ['receptory GLP-1 i GIP', 'sprzężone z Gs'], 'en')
    d.arrow(387, 464, 387, 504)
    d.box(297, 506, 180, 48, ['↑ cAMP', 'działa tylko przy ↑ glukozy'], 'pr')
    d.arrow(477, 530, 548, 530, 'wzmacnia')
    d.lines(272, 578, ['inkretyny wzmacniają wydzielanie wywołane glukozą:', 'w monoterapii bez hipoglikemii'])
    p = d.write(OUT, 'szlak_komorka_beta.svg')
    shutil.copy(p, SCH)


# ---------------------------------------------------------------- 2. mapa narządowa leków przeciwcukrzycowych
def leki_przeciwcukrzycowe():
    d = D(800, 640, 'Mapa narządowa leków przeciwcukrzycowych',
          'Glukoza we krwi pochodzi z wątroby i z jelita, a usuwają ją mięśnie i tkanka tłuszczowa pod wpływem insuliny; '
          'w nerce SGLT2 odzyskuje glukozę z moczu pierwotnego. Metformina aktywuje AMPK i hamuje wątrobową produkcję glukozy, '
          'akarboza i miglitol hamują α-glukozydazy jelita, flozyny blokują SGLT2, pioglitazon przez PPAR-γ zwiększa wrażliwość na insulinę. '
          'Pochodne sulfonylomocznika i glinidy zwiększają wydzielanie insuliny niezależnie od glukozy i jako jedyne obok insuliny grożą hipoglikemią; '
          'analogi GLP-1 i tirzepatyd działają na komórkę β oraz w OUN i żołądku, gliptyny hamują DPP-IV.')
    # strefy
    d.zone(14, 10, 248, 210, 'WĄTROBA')
    d.zone(276, 10, 248, 210, 'OUN I ŻOŁĄDEK')
    d.zone(538, 10, 248, 210, 'TRZUSTKA')
    d.zone(14, 360, 248, 236, 'JELITO CIENKIE')
    d.zone(276, 360, 248, 236, 'NERKA')
    d.zone(538, 360, 248, 236, 'MIĘŚNIE, ADIPOCYTY')

    # centrum
    d.box(320, 244, 160, 48, ['glukoza we krwi'], 'pr')

    # wątroba
    d.drug(28, 36, 'metformina', leki='metformina')
    d.stim(67, 60, 67, 78)
    d.box(28, 80, 150, 44, ['AMPK', 'kinaza zależna od AMP'], 'en')
    d.inhib(67, 124, 67, 148, '(−)', lx=75, ly=141)
    d.box(28, 150, 220, 48, ['glukoneogeneza, glikogenoliza', 'produkcja glukozy na czczo'])
    d.path('M138,198 L138,256 L318,256')
    d.text(150, 249, 'uwalnianie glukozy')

    # OUN i żołądek
    d.drug(300, 36, 'analogi GLP-1, tirzepatyd', leki='liraglutyd;semaglutyd;dulaglutyd;eksenatyd;liksysenatyd;tirzepatyd')
    d.stim(390, 60, 390, 82)
    d.stim(0, 0, 0, 0, path='M480,48 L512,48 L512,174 L550,174')
    d.box(290, 84, 200, 44, ['receptor GLP-1 (+ GIP)', 'podwzgórze, żołądek'], 'en')
    d.arrow(390, 128, 390, 146)
    d.box(290, 148, 200, 58, ['sytość, ↓ łaknienia', 'wolniejsze opróżnianie żołądka', '↓ masy ciała'], 'pr')

    # trzustka
    d.drug(552, 36, 'pochodne sulfonylomocznika', leki='glibenklamid;gliklazyd;glimepiryd;glipizyd;glikwidon')
    d.text(744, 52, '(!)', 'td')
    d.block(566, 60, 566, 106)
    d.drug(600, 66, 'glinidy', leki='repaglinid;nateglinid')
    d.text(672, 82, '(!)', 'td')
    d.block(633, 90, 633, 106)
    d.box(552, 108, 220, 36, ['kanał K_ATP (SUR1) komórki β'], 'en')
    d.box(552, 156, 188, 36, ['receptor GLP-1 i GIP'], 'en')

    # DPP-IV i gliptyny (krew)
    d.box(28, 276, 112, 40, ['DPP-IV', 'rozkład GLP-1'], 'en')
    d.drug(162, 284, 'gliptyny', leki='sytagliptyna;wildagliptyna;saksagliptyna;linagliptyna;alogliptyna')
    d.block(162, 296, 142, 296)
    d.text(28, 336, 'gliptyny: dłużej działa własny GLP-1', 'ts')

    # jelito
    d.box(28, 398, 190, 36, ['skrobia, sacharoza'])
    d.arrow(123, 434, 123, 456)
    d.box(28, 458, 190, 48, ['α-glukozydazy', 'rąbek szczoteczkowy'], 'en')
    d.drug(58, 534, 'akarboza, miglitol', leki='akarboza;miglitol')
    d.block(123, 534, 123, 508)
    d.text(28, 578, 'tylko glikemia poposiłkowa; wzdęcia', 'ts')
    d.path('M218,482 L252,482 L252,282 L318,282')
    d.text(262, 300, 'wchłanianie')

    # nerka
    d.arrow(350, 292, 350, 396)
    d.text(342, 350, 'przesączanie', 'ts', 'end')
    d.box(290, 398, 140, 36, ['mocz pierwotny'])
    d.arrow(360, 434, 360, 456)
    d.box(290, 458, 220, 48, ['SGLT2 (cewka proksymalna)', 'blokada → glukozuria, ↓ masy ciała'], 'en')
    d.arrow(470, 458, 470, 294)
    d.text(462, 350, 'resorpcja', 'ts', 'end')
    d.text(462, 365, 'zwrotna', 'ts', 'end')
    d.drug(310, 532, 'flozyny (inhibitory SGLT2)', leki='dapagliflozyna;empagliflozyna;kanagliflozyna')
    d.block(400, 532, 400, 508)
    d.text(290, 574, 'dapagliflozyna, empagliflozyna,', 'ts')
    d.text(290, 589, 'kanagliflozyna; ZUM i grzybice', 'ts')

    # mięśnie i tłuszcz
    d.path('M480,268 L531,268 L531,422 L550,422')
    d.text(505, 261, 'wychwyt', 'ts', 'middle')
    d.arrow(760, 144, 760, 398)
    d.text(752, 240, 'insulina', 'ts', 'end')
    d.drug(640, 310, 'insuliny', leki='lispro;aspart;glulizynowa;glarginowa;detemir;degludec')
    d.text(718, 326, '(!)', 'td')
    d.stim(682, 334, 682, 398)
    d.box(552, 400, 220, 44, ['receptor insulinowy → GLUT4', '↑ wychwytu glukozy'], 'en')
    d.arrow(617, 490, 617, 446)
    d.text(625, 472, '↑ wrażliwości na insulinę')
    d.box(552, 492, 130, 40, ['PPAR-γ', 'receptor jądrowy'], 'en')
    d.drug(552, 556, 'pioglitazon', leki='pioglitazon')
    d.stim(597, 556, 597, 534)
    d.text(656, 572, 'obrzęki', 'ts')

    d.text(14, 622, '(!) ryzyko hipoglikemii w monoterapii: insuliny, pochodne sulfonylomocznika, glinidy – dokładają insulinę niezależnie od glukozy', 'ts')
    d.write(OUT, 'rycina_leki_przeciwcukrzycowe.svg')


# ---------------------------------------------------------------- 3. oś wapniowa
def os_wapniowa():
    d = D(800, 520, 'Homeostaza wapnia: witamina D, parathormon, kalcytonina i leki',
          'Cholekalcyferol jest hydroksylowany w wątrobie do kalcyfediolu, a w nerce przez 1α-hydroksylazę do kalcytriolu, '
          'który zwiększa wchłanianie wapnia w jelicie. Spadek wapnia wykrywa receptor CaSR przytarczyc, rośnie PTH, który pobudza 1α-hydroksylazę, '
          'zwiększa resorpcję wapnia i zmniejsza resorpcję fosforanów w nerce, a działając stale nasila resorpcję kości. '
          'Kalcymimetyki uwrażliwiają CaSR i obniżają PTH, kalcytonina hamuje osteoklasty, teryparatyd i abaloparatyd podawane przerywanie budują kość. '
          'Kalcyfediol omija wątrobę, alfakalcydol (już 1α-OH) potrzebuje tylko 25-hydroksylacji w wątrobie i omija nerkę, a kalcytriol jest gotową formą aktywną.')
    # rząd A: aktywacja witaminy D
    y, h = 72, 44
    m = y + h / 2
    d.box(20, y, 140, h, ['cholekalcyferol', 'D₃ ze skóry (UV)'])
    d.arrow(160, m, 182, m)
    d.box(184, y, 130, h, ['25-hydroksylaza', 'wątroba'], 'en')
    d.arrow(314, m, 336, m)
    d.box(338, y, 120, h, ['kalcyfediol', '25-OH-D₃'])
    d.arrow(458, m, 480, m)
    d.box(482, y, 130, h, ['1α-hydroksylaza', 'nerka'], 'en')
    d.arrow(612, m, 634, m)
    d.box(636, y, 150, h, ['kalcytriol', '1,25-(OH)₂D₃'], 'pr')
    # preparaty witaminy D: każdy wchodzi tam, gdzie zaczyna brakować etapu
    d.drug(31, 14, 'cholekalcyferol', leki='cholekalcyferol')
    d.stim(90, 38, 90, 70)
    d.text(156, 30, 'suplementacja')
    d.drug(240, 14, 'alfakalcydol', leki='alfakalcydol')
    d.stim(268, 38, 268, 70)
    d.text(346, 30, 'chora nerka')
    d.path('M300,72 L300,54 L660,54 L660,70')          # 1α-OH-D₃ → (25-hydroksylaza) → kalcytriol, z pominięciem nerki
    d.text(480, 48, 'alfakalcydol: tylko wątroba, omija nerkę', 'ts', 'middle')
    d.drug(692, 14, 'kalcytriol', leki='kalcytriol')
    d.stim(734, 38, 734, 70)
    d.text(684, 30, 'najszybciej', 'ts', 'end')
    d.drug(352, 134, 'kalcyfediol', leki='kalcyfediol')
    d.stim(398, 134, 398, 118)
    d.text(451, 150, 'chora wątroba')

    # rząd B: przytarczyce, PTH, jelito
    B = 224
    d.box(20, B, 130, 48, ['↓ Ca²⁺ we krwi'])
    d.arrow(150, B + 24, 172, B + 24)
    d.box(174, B, 166, 48, ['CaSR', 'komórki główne przytarczyc'], 'en')
    d.arrow(340, B + 24, 358, B + 24)
    d.box(360, B, 110, 48, ['PTH', 'parathormon'], 'pr')
    d.path(f'M456,{B} L456,192 L547,192 L547,118')
    d.text(555, 170, 'pobudza')
    d.text(180, 176, 'kalcymimetyki: CaSR „czuje” więcej Ca²⁺ → ↓ PTH')
    d.drug(180, 184, 'cynakalcet, etelkalcetyd', leki='cynakalcet;etelkalcetyd')
    d.stim(257, 208, 257, B - 2)
    d.arrow(660, 116, 660, B - 2)
    d.box(600, B, 186, 48, ['JELITO CIENKIE', '↑ wchłaniania Ca²⁺ (kalbindyna)'])
    d.text(20, 290, 'mało Ca²⁺ → ↑ PTH,')
    d.text(20, 305, 'dużo Ca²⁺ → ↓ PTH')

    # rząd C: kość, nerka, wynik
    C = 332
    d.arrow(376, B + 48, 376, C - 2)
    d.arrow(456, B + 48, 456, C - 2)
    d.box(174, C, 220, 64, ['KOŚĆ', 'PTH stale: ↑ RANKL → osteoklasty', 'resorpcja: uwalnia Ca²⁺ i fosforany'])
    d.box(440, C, 210, 64, ['NERKA', '↑ resorpcji zwrotnej Ca²⁺', '↓ resorpcji fosforanów (NaPi II)'])
    d.arrow(650, C + 32, 674, C + 32)
    d.box(676, C + 12, 110, 40, ['↑ Ca²⁺ we krwi'], 'pr')
    d.arrow(731, B + 48, 731, C + 10)
    d.path(f'M384,{C + 64} L384,492 L760,492 L760,{C + 54}')
    d.drug(20, C + 12, 'kalcytonina', leki='kalcytonina')
    d.block(111, C + 24, 172, C + 24)
    d.lines(20, C + 52, ['kalcytonina (komórki C', 'tarczycy) hamuje', 'osteoklasty → ↓ Ca²⁺'])
    d.drug(186, C + 84, 'teryparatyd, abaloparatyd', leki='teryparatyd;abaloparatyd')
    d.stim(276, C + 84, 276, C + 66)
    d.text(186, C + 124, 'podawane przerywanie (1×/d)', 'ts')
    d.text(186, C + 139, '→ przewaga tworzenia kości', 'ts')
    d.write(OUT, 'rycina_os_wapniowa.svg')


# ---------------------------------------------------------------- 4. przebudowa kości
def przebudowa_kosci():
    d = D(800, 656, 'Przebudowa kości: RANKL–OPG i leki w osteoporozie',
          'Osteoblast wystawia RANKL, który łączy się z RANK na prekursorze osteoklastu i razem z M-CSF tworzy dojrzały osteoklast resorbujący kość; '
          'osteoprotegeryna wyłapuje RANKL. Osteocyty wydzielają sklerostynę hamującą szlak Wnt w osteoblastach. '
          'Denozumab wiąże RANKL, romosozumab sklerostynę, raloksyfen zmniejsza tworzenie osteoklastów, kalcytonina hamuje osteoklasty, '
          'bisfosfoniany hamują w nich syntazę pirofosforanu farnezylu, a teryparatyd i abaloparatyd pobudzają receptor PTH1 osteoblastów. '
          'Bisfosfoniany, denozumab i romosozumab grożą martwicą kości szczęk (MRONJ).')
    d.zone(14, 10, 316, 570, 'LINIA OSTEOBLASTÓW')
    d.zone(486, 10, 300, 570, 'LINIA OSTEOKLASTÓW')

    # anabolicznie: PTH1 i Wnt
    d.drug(28, 40, 'teryparatyd, abaloparatyd', leki='teryparatyd;abaloparatyd')
    d.stim(103, 64, 103, 118)
    d.text(111, 96, 'przerywanie')
    d.box(28, 120, 150, 44, ['receptor PTH1', 'cAMP, ↑ IGF-1'], 'en')
    d.arrow(103, 164, 103, 228)
    d.box(222, 40, 94, 40, ['osteocyt'])
    d.arrow(269, 80, 269, 100)
    d.box(222, 102, 94, 36, ['sklerostyna'], 'pr')
    d.inhib(269, 138, 269, 162, '(−)', lx=277, ly=154)
    d.box(222, 164, 94, 40, ['szlak Wnt'], 'en')
    d.arrow(269, 204, 269, 228)
    d.drug(344, 108, 'romosozumab', leki='romosozumab')
    d.block(344, 120, 318, 120)
    d.lines(344, 148, ['↑ tworzenia kości', 'i ↓ resorpcji'])

    d.box(28, 230, 288, 48, ['osteoblast', 'buduje osteoid i go mineralizuje'])
    d.arrow(44, 278, 44, 398)
    d.arrow(116, 278, 116, 298)
    d.box(64, 300, 104, 44, ['OPG', 'osteoprotegeryna'], 'pr')
    d.arrow(256, 278, 256, 298)
    d.box(196, 300, 120, 44, ['RANKL', 'na osteoblaście'], 'en')
    d.inhib(168, 322, 194, 322)
    d.text(173, 314, '(−)')
    d.text(196, 362, 'PTH (stale), TGF-β ↑ RANKL')
    d.box(28, 400, 288, 44, ['tworzenie kości', 'osteoid (kolagen I) + mineralizacja'], 'pr')

    # RANKL -> RANK
    d.arrow(316, 322, 498, 322)
    d.drug(370, 276, 'denozumab', leki='denozumab')
    d.block(409, 300, 409, 320)
    d.text(409, 342, 'anty-RANKL', 'ts', 'middle')

    # osteoklast
    d.box(500, 210, 160, 44, ['monocyt', 'prekursor osteoklastu'])
    d.arrow(580, 254, 580, 294)
    d.box(500, 296, 160, 52, ['RANK', 'na prekursorze', '+ M-CSF'], 'en')
    d.arrow(580, 348, 580, 386)
    d.drug(604, 356, 'raloksyfen (SERM)', leki='raloksyfen')
    d.block(604, 368, 582, 368)
    d.box(500, 388, 160, 44, ['osteoklast', 'kwasy, kolagenaza'])
    d.arrow(580, 432, 580, 452)
    d.box(500, 454, 160, 48, ['syntaza pirofosforanu', 'farnezylu (mewalonian)'], 'en')
    d.arrow(580, 502, 580, 520)
    d.box(500, 522, 160, 44, ['resorpcja kości', 'Ca²⁺ i fosforany do krwi'], 'pr')
    d.drug(680, 398, 'kalcytonina', leki='kalcytonina')
    d.block(680, 410, 662, 410)
    d.drug(680, 466, 'bisfosfoniany', leki='alendronian;ryzedronian;ibandronian;pamidronian;zoledronian')
    d.block(680, 478, 662, 478)
    d.lines(676, 522, ['azotowe; wiążą', 'hydroksyapatyt,', 'zostają latami'])

    # ranelinian strontu
    d.drug(342, 532, 'ranelinian strontu', leki='ranelinian strontu')
    d.stim(0, 0, 0, 0, path='M342,544 L172,544 L172,446')
    d.block(477, 544, 498, 544)
    d.text(409, 572, '(wycofany)', 'ts', 'middle')

    # MRONJ
    d.box(14, 592, 772, 52, ['MRONJ – martwica kości szczęk (odsłonięta kość > 8 tygodni)',
                              'bisfosfoniany, denozumab, romosozumab; najczęstszy wyzwalacz: ekstrakcja zęba → sanacja przed leczeniem'], 'pr')
    d.write(OUT, 'rycina_przebudowa_kosci.svg')


# ---------------------------------------------------------------- 5. otyłość
def otylosc():
    d = D(800, 570, 'Droga sytości i miejsca działania leków na otyłość',
          'Leptyna z tkanki tłuszczowej pobudza receptor LEPR na neuronach POMC podwzgórza; PCSK1 tnie POMC do α-MSH, '
          'które przez receptor MC4 daje sytość. Neuron POMC wydziela też β-endorfinę, która przez receptor μ hamuje go zwrotnie. '
          'Bupropion pobudza neurony POMC, naltrekson blokuje receptor μ, setmelanotyd pobudza MC4 w otyłości z mutacjami POMC, PCSK1 lub LEPR, '
          'analogi GLP-1 i tirzepatyd nasilają sytość, a orlistat w jelicie hamuje lipazy i trawienie tłuszczu.')
    d.zone(14, 10, 500, 550, 'PODWZGÓRZE')
    d.zone(528, 10, 258, 550, 'PRZEWÓD POKARMOWY')

    cx = 128
    d.box(28, 44, 200, 44, ['leptyna', 'z tkanki tłuszczowej'], 'pr')
    d.arrow(cx, 88, cx, 110)
    d.box(28, 112, 200, 44, ['LEPR', 'receptor leptyny'], 'en')
    d.arrow(cx, 156, cx, 178)
    d.box(28, 180, 292, 44, ['neuron POMC', 'proopiomelanokortyna'])
    d.arrow(cx, 224, cx, 246)
    d.box(28, 248, 200, 44, ['PCSK1', 'tnie POMC'], 'en')
    d.arrow(cx, 292, cx, 314)
    d.box(28, 316, 200, 44, ['α-MSH'], 'pr')
    d.arrow(cx, 360, cx, 382)
    d.box(28, 384, 200, 44, ['MC4', 'receptor melanokortynowy 4'], 'en')
    d.arrow(cx, 428, cx, 450)
    d.box(28, 452, 200, 44, ['sytość', '↓ łaknienia, ↓ masy ciała'], 'pr')

    # bupropion + naltrekson
    d.drug(262, 136, 'bupropion', leki='bupropion')
    d.stim(290, 160, 290, 178)
    d.text(349, 152, '↓ wychwytu DA i NA')
    d.arrow(320, 202, 348, 202)
    d.box(350, 180, 150, 44, ['β-endorfina'], 'pr')
    d.arrow(425, 224, 425, 246)
    d.box(350, 248, 150, 44, ['receptor μ', 'opioidowy'], 'en')
    d.path('M350,270 L300,270 L300,226', cls='ld')
    d.text(306, 290, '(−)')
    d.drug(383, 316, 'naltrekson', leki='naltrekson')
    d.block(425, 316, 425, 294)
    d.lines(350, 358, ['znosi hamowanie zwrotne', '→ neuron POMC działa dłużej'])

    # setmelanotyd, GLP-1
    d.drug(262, 394, 'setmelanotyd', leki='setmelanotyd')
    d.stim(262, 406, 230, 406)
    d.text(262, 438, 'tylko mutacje POMC, PCSK1, LEPR')
    d.box(262, 452, 240, 44, ['receptor GLP-1 (i GIP)', 'podwzgórze; żołądek: wolniej się opróżnia'], 'en')
    d.arrow(262, 474, 230, 474)
    d.drug(262, 520, 'liraglutyd, semaglutyd, tirzepatyd', leki='liraglutyd;semaglutyd;tirzepatyd')
    d.stim(382, 520, 382, 498)

    # jelito: orlistat
    d.box(542, 44, 230, 44, ['triglicerydy z pokarmu'])
    d.arrow(606, 88, 606, 126)
    d.box(542, 128, 128, 44, ['lipazy', 'trzustkowa, żołądkowa'], 'en')
    d.drug(694, 138, 'orlistat', leki='orlistat')
    d.block(694, 150, 672, 150)
    d.arrow(606, 172, 606, 210)
    d.box(542, 212, 230, 44, ['kwasy tłuszczowe', 'wchłanianie'], 'pr')
    d.lines(542, 290, ['orlistat: tłuszcz nie jest trawiony', '→ ↓ wchłaniania o ¼–⅓', '→ luźne, tłuste stolce',
                       '→ ↓ witamin A, D, E, K', 'efekt ok. 3 kg w pierwszym roku'])
    d.write(OUT, 'rycina_leki_otylosc.svg')


if __name__ == '__main__':
    komorka_beta()
    leki_przeciwcukrzycowe()
    os_wapniowa()
    przebudowa_kosci()
    otylosc()
