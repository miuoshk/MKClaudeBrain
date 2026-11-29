import sys
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D

OUT = '/home/claude/w/notatki/L03'


def wdrug(label):
    return round(len(label) * 6.3 + 22)


def left_pill(d, xr, y, label, leki, target_x):
    """Pigułka po lewej stronie kolumny; linia blokady poziomo do target_x."""
    w = wdrug(label)
    d.drug(xr - w, y, label, leki=leki)
    d.block(xr, y + 12, target_x, y + 12)


def right_pill(d, xl, y, label, leki, target_x):
    d.drug(xl, y, label, leki=leki)
    d.block(xl, y + 12, target_x, y + 12)


def hiv():
    d = D(820, 760, 'Cykl replikacji HIV i punkty działania leków',
          'Wirion HIV wiąże gp120 z CD4 i koreceptorem CCR5 lub CXCR4 (marawirok blokuje CCR5), gp41 stapia otoczkę z błoną (enfuwirtyd blokuje gp41). '
          'Odwrotna transkryptaza przepisuje RNA na DNA (NRTI: zydowudyna, lamiwudyna, emtrycytabina, abakawir, tenofowir; NNRTI: efawirenz, newirapina, rilpiwiryna), '
          'integraza wbudowuje DNA w genom (raltegrawir, dolutegrawir, biktegrawir), po transkrypcji i translacji proteaza tnie poliproteinę Gag-Pol '
          '(darunawir, atazanawir, lopinawir), a kapsyd się składa (lenakapawir). Rytonawir i kobicystat hamują CYP3A4 w wątrobie i jelicie i wzmacniają inhibitory proteazy.')
    X, W = 310, 200
    C = X + W // 2
    XR = X + W
    d.zone(14, 88, 792, 534, 'LIMFOCYT T CD4⁺')
    d.zone(196, 330, 330, 112, 'JĄDRO', dashed=True)
    d.membrane(14, 88, 806, 88)
    d.membrane(14, 622, 806, 622)
    d.text(26, 30, 'PRZESTRZEŃ', 'tz')
    d.text(26, 46, 'ZEWNĄTRZKOMÓRKOWA', 'tz')
    # kroki
    d.box(X, 14, W, 36, ['wirion HIV', ], 'bx')
    d.arrow(C, 50, C, 66)
    d.box(X, 68, W, 40, ['przyłączenie', 'gp120 → CD4 + CCR5 / CXCR4'], 'en')
    right_pill(d, XR + 24, 76, 'marawirok (CCR5)', 'marawirok', XR)
    d.arrow(C, 108, C, 124)
    d.box(X, 126, W, 40, ['fuzja', 'gp41 stapia otoczkę z błoną'], 'en')
    left_pill(d, X - 24, 134, 'enfuwirtyd (gp41)', 'enfuwirtyd', X)
    d.arrow(C, 166, C, 182)
    d.box(X, 184, W, 32, ['RNA wirusa w cytoplazmie'])
    d.arrow(C, 216, C, 232)
    d.box(X, 234, W, 84, ['odwrotna transkryptaza', 'RNA → DNA'], 'en')
    left_pill(d, X - 24, 240, 'zydowudyna, lamiwudyna, emtrycytabina', 'zydowudyna;lamiwudyna;emtrycytabina', X)
    left_pill(d, X - 24, 274, 'abakawir, tenofowir', 'abakawir;tenofowir', X)
    d.text(X - 24, 314, 'NRTI – fałszywe nukleotydy, koniec łańcucha', 'ts', 'end')
    right_pill(d, XR + 24, 248, 'efawirenz, newirapina, rilpiwiryna', 'efawirenz;newirapina;rilpiwiryna', XR)
    d.text(XR + 24, 290, 'NNRTI – wiązanie allosteryczne', 'ts')
    d.arrow(C, 318, C, 344)
    d.box(X, 346, W, 40, ['integraza', 'DNA wirusa → genom'], 'en')
    right_pill(d, XR + 24, 354, 'raltegrawir, dolutegrawir, biktegrawir', 'raltegrawir;dolutegrawir;biktegrawir', XR)
    d.arrow(C, 386, C, 400)
    d.box(X, 402, W, 32, ['prowirus → transkrypcja'])
    d.arrow(C, 434, C, 450)
    d.box(X, 452, W, 40, ['translacja', 'poliproteina Gag-Pol'])
    d.arrow(C, 492, C, 508)
    d.box(X, 510, W, 40, ['proteaza', 'tnie Gag-Pol na białka rdzenia'], 'en')
    left_pill(d, X - 24, 518, 'darunawir, atazanawir, lopinawir', 'darunawir;atazanawir;lopinawir', X)
    d.arrow(C, 550, C, 566)
    d.box(X, 568, W, 36, ['składanie kapsydu'], 'en')
    right_pill(d, XR + 24, 574, 'lenakapawir', 'lenakapawir', XR)
    d.arrow(C, 604, C, 638)
    d.box(X, 640, W, 36, ['dojrzały wirion'], 'pr')
    # booster
    d.zone(540, 640, 266, 108, 'WĄTROBA, JELITO')
    d.box(556, 666, 234, 34, ['CYP3A4: rozkład inhibitorów proteazy'], 'en', bold_first=False)
    lab = 'rytonawir, kobicystat (booster)'
    w = wdrug(lab)
    d.drug(673 - w // 2, 716, lab, leki='rytonawir;kobicystat')
    d.block(673, 716, 673, 701)
    d.write(OUT, 'szlak_replikacja_hiv.svg')


def hcv_hbv():
    d = D(820, 500, 'HCV i HBV: punkty działania leków',
          'Po lewej HCV: wirus RNA(+) namnaża się w cytoplazmie hepatocyta; poliproteinę tnie proteaza NS3/4A (glekaprewir, grazoprewir, woksylaprewir), '
          'a RNA powiela kompleks replikacyjny z białkiem NS5A (pibrentaswir, welpataswir, ledipaswir, elbaswir) i polimerazą RNA NS5B (sofosbuwir, dasabuwir); '
          'HCV nie ma postaci w jądrze, więc da się go wyleczyć. Po prawej HBV: DNA wirusa tworzy w jądrze stabilne cccDNA, z którego powstaje pregenomowe RNA; '
          'polimeraza HBV przepisuje je na DNA odwrotną transkrypcją (entekawir, tenofowir). cccDNA zostaje w jądrze, dlatego leczenie trwa latami; '
          'interferon alfa działa przez modulację odporności.')
    d.zone(14, 10, 392, 480, 'HCV – CYTOPLAZMA HEPATOCYTA')
    d.zone(414, 10, 392, 480, 'HBV – HEPATOCYT')
    X, W = 30, 160
    C = X + W // 2
    XR = X + W
    d.box(X, 44, W, 40, ['HCV', 'RNA(+)'])
    d.arrow(C, 84, C, 104)
    d.box(X, 106, W, 40, ['translacja', 'poliproteina'])
    d.arrow(C, 146, C, 166)
    d.box(X, 168, W, 64, ['proteaza NS3/4A', 'tnie poliproteinę'], 'en')
    right_pill(d, XR + 24, 172, 'glekaprewir, grazoprewir', 'glekaprewir;grazoprewir', XR)
    right_pill(d, XR + 24, 206, 'woksylaprewir', 'woksylaprewir', XR)
    d.arrow(C, 232, C, 252)
    d.zone(X - 8, 254, 376, 160, 'KOMPLEKS REPLIKACYJNY', dashed=True)
    d.box(X, 284, W, 64, ['NS5A', 'białko replikacyjne'], 'en')
    right_pill(d, XR + 24, 288, 'pibrentaswir, welpataswir', 'pibrentaswir;welpataswir', XR)
    right_pill(d, XR + 24, 322, 'ledipaswir, elbaswir', 'ledipaswir;elbaswir', XR)
    d.box(X, 362, W, 40, ['NS5B', 'polimeraza RNA'], 'en')
    right_pill(d, XR + 24, 370, 'sofosbuwir, dasabuwir', 'sofosbuwir;dasabuwir', XR)
    d.arrow(C, 414, C, 434)
    d.box(X, 436, W, 40, ['nowe RNA(+)', 'nowe wiriony'], 'pr')
    d.lines(XR + 24, 452, ['brak postaci w jądrze', '→ wyleczenie (95–100%)'])
    # HBV
    X2 = 432
    C2 = X2 + W // 2
    XR2 = X2 + W
    d.box(X2, 44, W, 40, ['HBV', 'DNA wnika do hepatocyta'])
    d.arrow(C2, 84, C2, 126)
    d.zone(X2 - 8, 102, 368, 146, 'JĄDRO', dashed=True)
    d.box(X2, 128, W, 40, ['cccDNA', 'stabilna matryca'])
    d.lines(XR2 + 24, 144, ['nie znika po leczeniu', '→ brak wyleczenia,', 'leczenie latami'])
    d.arrow(C2, 168, C2, 188)
    d.box(X2, 190, W, 40, ['transkrypcja', 'pregenomowe RNA'])
    d.arrow(C2, 230, C2, 280)
    d.box(X2, 282, W, 64, ['polimeraza HBV', 'odwrotna transkrypcja', 'pgRNA → DNA'], 'en')
    right_pill(d, XR2 + 24, 302, 'entekawir, tenofowir', 'entekawir;tenofowir', XR2)
    d.arrow(C2, 346, C2, 366)
    d.box(X2, 368, W, 40, ['nowe DNA HBV', 'nowe wiriony'], 'pr')
    d.box(X2, 436, W, 40, ['odpowiedź', 'immunologiczna'])
    d.drug(XR2 + 24, 444, 'interferon alfa', leki='interferon alfa')
    d.stim(XR2 + 24, 456, XR2 + 2, 456)
    d.write(OUT, 'szlak_hcv_hbv.svg')


def acyklowir():
    d = D(820, 510, 'Aktywacja acyklowiru i gancyklowiru, oporność',
          'Walacyklowir i walgancyklowir to estry z L-waliną, które w jelicie i wątrobie przechodzą w acyklowir i gancyklowir. '
          'Pierwszy fosforan dokłada kinaza wirusa: kinaza tymidynowa HSV i VZV dla acyklowiru, UL97 CMV dla gancyklowiru (maribawir hamuje UL97 i antagonizuje gancyklowir); '
          'drugi i trzeci dokładają kinazy komórkowe. Trifosforany konkurują z dGTP o polimerazę DNA wirusa i kończą łańcuch DNA (acyklowir nie ma grupy 3′-OH). '
          'Brak lub mutacja kinazy tymidynowej daje oporność krzyżową na -cyklowiry; wtedy działają foskarnet (bez aktywacji) i cydofowir (fosforylowany tylko przez kinazy komórki).')
    W = 160
    CA, CB = 210, 450
    d.zone(14, 86, 792, 414, 'KOMÓRKA ZAKAŻONA')
    # proleki
    d.box(CA - W // 2, 16, W, 36, ['walgancyklowir'])
    d.box(CB - W // 2, 16, W, 36, ['walacyklowir'])
    d.arrow(CA, 52, CA, 114)
    d.arrow(CB, 52, CB, 114)
    d.text(330, 74, 'hydroliza estru z L-waliną', 'ts', 'middle')
    d.text(330, 89, '(jelito, wątroba)', 'ts', 'middle')
    # leki macierzyste
    d.box(CA - W // 2, 116, W, 36, ['gancyklowir'])
    d.box(CB - W // 2, 116, W, 36, ['acyklowir'])
    d.arrow(CA, 152, CA, 174)
    d.arrow(CB, 152, CB, 174)
    d.box(CA - 90, 176, 180, 48, ['UL97', 'kinaza CMV'], 'en')
    d.box(CB - 90, 176, 180, 48, ['kinaza tymidynowa', 'wirusa (HSV, VZV)'], 'en')
    d.drug(16, 188, 'maribawir', leki='maribawir')
    d.block(95, 200, CA - 90, 200)
    d.lines(16, 236, ['antagonizuje', 'gancyklowir'])
    d.arrow(CA, 224, CA, 246, '1. fosforan', lx=CA + 8, ly=239)
    d.arrow(CB, 224, CB, 246, '1. fosforan', lx=CB + 8, ly=239)
    d.box(CA - W // 2, 248, W, 36, ['monofosforan'])
    d.box(CB - W // 2, 248, W, 36, ['monofosforan'])
    d.arrow(CA, 284, CA, 306)
    d.arrow(CB, 284, CB, 306)
    d.box(CA - W // 2, 308, CB - CA + W, 44, ['kinazy komórkowe', '2. i 3. fosforan'], 'en')
    d.arrow(CA, 352, CA, 378)
    d.arrow(CB, 352, CB, 378)
    lab = 'trifosforan gancyklowiru'
    w = wdrug(lab)
    d.drug(CA - w // 2, 380, lab, leki='gancyklowir;walgancyklowir')
    lab = 'trifosforan acyklowiru'
    w = wdrug(lab)
    d.drug(CB - w // 2, 380, lab, leki='acyklowir;walacyklowir')
    d.block(CA, 404, CA, 431)
    d.block(CB, 404, CB, 431)
    d.box(CA - W // 2, 432, CB - CA + W, 52, ['polimeraza DNA wirusa', 'konkurencja z dGTP → koniec łańcucha (acyklowir: brak 3′-OH)'], 'en')
    # oporność i leki niewymagające kinazy wirusa
    d.box(574, 168, 222, 64, ['TK⁻: brak lub mutacja', 'oporność krzyżowa: walacyklowir,', 'famcyklowir, gancyklowir'])
    d.inhib(574, 200, CB + 92, 200)
    d.text(556, 194, '(−)', 'ts', 'middle')
    d.lines(574, 400, ['działają także przy TK⁻', 'i mutacji UL97:'])
    d.drug(574, 434, 'foskarnet', leki='foskarnet')
    d.block(574, 446, CB + 81, 446)
    d.text(666, 450, 'bez aktywacji')
    d.drug(574, 462, 'cydofowir', leki='cydofowir')
    d.block(574, 474, CB + 81, 474)
    d.text(666, 478, 'tylko kinazy komórki')
    d.write(OUT, 'rycina_acyklowir.svg')


def grypa():
    d = D(820, 470, 'Cykl wirusa grypy i punkty działania leków',
          'Hemaglutynina wirionu wiąże kwas sjalowy, wirus wnika przez endocytozę; w kwaśnym endosomie kanał protonowy M2 wpuszcza H⁺ do wirionu i dochodzi do odpłaszczenia '
          '(amantadyna i rymantadyna blokują M2, tylko grypa A). W jądrze polimeraza wirusa odcina czapeczki z mRNA gospodarza dzięki endonukleazie w białku PA '
          '(baloksawir ją hamuje). Po translacji wirion pączkuje i trzyma się kwasu sjalowego, aż neuraminidaza go odetnie; '
          'oseltamiwir, zanamiwir i peramiwir hamują neuraminidazę, więc nowe wiriony nie uwalniają się z komórki.')
    d.zone(14, 96, 792, 364, 'KOMÓRKA')
    d.membrane(14, 96, 806, 96)
    CA = 230
    XA, WA = 140, 180
    d.box(XA, 10, WA, 40, ['wirion grypy', 'hemaglutynina (HA)'])
    d.arrow(CA, 50, CA, 74)
    d.box(XA, 76, WA, 40, ['przyłączenie', 'HA → kwas sjalowy'], 'en')
    d.arrow(CA, 116, CA, 146)
    d.box(XA, 148, WA, 40, ['endocytoza', 'endosom, kwaśne pH'])
    d.arrow(CA, 188, CA, 208)
    d.box(XA, 210, WA, 48, ['kanał protonowy M2', 'H⁺ do wnętrza wirionu'], 'en')
    d.drug(344, 222, 'amantadyna, rymantadyna', leki='amantadyna;rymantadyna')
    d.block(344, 234, XA + WA, 234)
    d.text(344, 264, 'tylko grypa A')
    d.arrow(CA, 258, CA, 278)
    d.box(XA, 280, WA, 40, ['odpłaszczenie', 'RNP wirusa → jądro'])
    d.zone(240, 340, 520, 108, 'JĄDRO', dashed=True)
    d.path(f'M{CA} 320 L{CA} 404 L258 404')
    d.box(260, 372, 220, 64, ['polimeraza wirusa', 'PA: endonukleaza zależna', 'od czapeczki (cap-snatching)'], 'en')
    d.drug(378, 314, 'baloksawir', leki='baloksawir')
    d.block(420, 338, 420, 371)
    d.arrow(480, 404, 608, 404, 'transkrypcja,', lx=544, ly=382, anchor='middle')
    d.text(544, 397, 'replikacja', 'ts', 'middle')
    d.box(610, 380, 140, 48, ['mRNA i nowe RNA', 'wirusa'])
    CB, XB, WB = 680, 600, 160
    d.arrow(CB, 380, CB, 310)
    d.box(XB, 268, WB, 40, ['translacja', 'białka wirusa'])
    d.arrow(CB, 268, CB, 226)
    d.box(XB, 176, WB, 48, ['pączkowanie', 'HA trzyma kwas sjalowy'])
    d.arrow(CB, 176, CB, 122)
    d.box(XB, 72, WB, 48, ['neuraminidaza', 'odcina kwas sjalowy'], 'en')
    d.arrow(CB, 72, CB, 52)
    d.box(XB, 10, WB, 40, ['uwolnienie wirionu', 'zakaża dalsze komórki'], 'pr')
    lab = 'oseltamiwir, zanamiwir, peramiwir'
    w = wdrug(lab)
    d.drug(576 - w, 66, lab, leki='oseltamiwir;zanamiwir;peramiwir')
    d.block(576, 78, XB, 78)
    d.write(OUT, 'rycina_grypa.svg')


def grzyby():
    d = D(820, 522, 'Komórka grzyba: cele leków przeciwgrzybiczych',
          'Syntaza β-(1,3)-glukanu w błonie buduje glukan ściany komórkowej; hamują ją echinokandyny (kaspofungina, mykafungina, anidulafungina). '
          'Polieny (amfoterycyna B, nystatyna, natamycyna) wiążą ergosterol błony i tworzą pory. '
          'Ergosterol powstaje ze skwalenu przez epoksydazę skwalenową (hamuje ją terbinafina i naftyfina, gromadzi się toksyczny skwalen) '
          'i lanosterol, który 14α-demetylaza (CYP51) przekształca dalej (hamują ją azole). '
          'Flucytozyna jest zamieniana przez deaminazę cytozynową grzyba w 5-fluorouracyl, który zaburza syntezę DNA i RNA; gryzeofulwina uszkadza mikrotubule wrzeciona.')
    d.zone(14, 10, 792, 90, 'ŚCIANA KOMÓRKOWA')
    d.zone(14, 120, 792, 392, 'CYTOPLAZMA')
    d.membrane(14, 110, 806, 110)
    # ściana
    d.box(170, 24, 170, 40, ['β-(1,3)-glukan', 'spaja ścianę'], 'pr')
    d.arrow(255, 90, 255, 66)
    d.box(170, 90, 170, 40, ['syntaza', 'β-(1,3)-glukanu'], 'en')
    lab = 'kaspofungina, mykafungina, anidulafungina'
    d.drug(364, 98, lab, leki='kaspofungina;mykafungina;anidulafungina')
    d.block(364, 110, 340, 110)
    # ergosterol w błonie
    d.box(668, 90, 128, 40, ['ergosterol', 'w błonie'], 'pr')
    lab = 'amfoterycyna B, nystatyna, natamycyna'
    w = wdrug(lab)
    d.drug(796 - w, 34, lab, leki='amfoterycyna B;nystatyna;natamycyna')
    d.block(732, 58, 732, 89)
    d.text(796 - w - 8, 50, 'wiążą ergosterol → pory', 'ts', 'end')
    # synteza ergosterolu
    d.box(40, 190, 120, 40, ['skwalen'])
    d.arrow(160, 210, 194, 210)
    d.box(196, 184, 170, 52, ['epoksydaza', 'skwalenowa'], 'en')
    d.arrow(366, 210, 400, 210)
    d.box(402, 190, 112, 40, ['lanosterol'])
    d.arrow(514, 210, 538, 210)
    d.box(540, 184, 150, 52, ['14α-demetylaza', 'CYP51'], 'en')
    d.path('M690 210 L732 210 L732 132')
    lab = 'terbinafina, naftyfina'
    w = wdrug(lab)
    d.drug(281 - w // 2, 262, lab, leki='terbinafina;naftyfina')
    d.block(281, 262, 281, 237)
    d.text(281, 302, 'gromadzi się toksyczny skwalen', 'ts', 'middle')
    lab = 'azole: flukonazol, itrakonazol, worykonazol'
    w = wdrug(lab)
    d.drug(615 - w // 2, 262, lab, leki='flukonazol;itrakonazol;worykonazol')
    d.block(615, 262, 615, 237)
    d.text(615, 302, 'hamują też ludzkie CYP → interakcje', 'ts', 'middle')
    # flucytozyna
    d.drug(256, 356, 'flucytozyna', leki='flucytozyna')
    d.arrow(347, 368, 374, 368)
    d.box(376, 344, 170, 48, ['deaminaza cytozynowa', 'tylko u grzyba'], 'en')
    d.arrow(546, 368, 572, 368)
    lab = '5-fluorouracyl'
    w = wdrug(lab)
    d.drug(574, 356, lab, leki='flucytozyna')
    d.zone(530, 412, 270, 92, 'JĄDRO', dashed=True)
    d.box(549, 442, 160, 44, ['synteza DNA i RNA', 'FdUMP, FUTP'], 'en')
    d.block(629, 380, 629, 441)
    # gryzeofulwina
    d.box(40, 440, 180, 48, ['mikrotubule', 'wrzeciono podziałowe'], 'en')
    lab = 'gryzeofulwina'
    w = wdrug(lab)
    d.drug(130 - w // 2, 392, lab, leki='gryzeofulwina')
    d.block(130, 416, 130, 439)
    d.write(OUT, 'rycina_grzyby_cele.svg')


def malaria():
    d = D(820, 512, 'Cykl zarodźca malarii w człowieku i punkty działania leków',
          'Komar wstrzykuje sporozoity, na które nie działa żaden lek. W wątrobie powstają schizonty (prymachina, tafenochina; atowakwon z proguanilem w P. falciparum), '
          'a u P. vivax i P. ovale także uśpione hipnozoity, które niszczą tylko prymachina i tafenochina. Merozoity namnażają się w erytrocytach: '
          'chlorochina, chinina i meflochina blokują polimeryzację toksycznego hemu do hemozoiny, a na formy krwinkowe działają też pochodne artemizyniny, '
          'atowakwon z proguanilem, pirymetamina z proguanilem i doksycyklina lub klindamycyna. Gametocyty niszczą prymachina i pochodne artemizyniny (P. falciparum).')
    X, W = 300, 180
    C, XR = X + W // 2, X + W
    d.box(X, 14, W, 40, ['komar', 'wstrzykuje sporozoity'])
    d.text(XR + 24, 38, 'na sporozoity nie działa żaden lek')
    d.zone(14, 70, 792, 168, 'WĄTROBA')
    d.arrow(C, 54, C, 94)
    d.box(X, 96, W, 72, ['schizont wątrobowy', 'faza pozakrwinkowa', '5–21 dni'])
    right_pill(d, XR + 24, 104, 'prymachina, tafenochina', 'prymachina;tafenochina', XR)
    right_pill(d, XR + 24, 138, 'atowakwon + proguanil (P. falciparum)', 'atowakwon;proguanil', XR)
    d.box(60, 104, 180, 48, ['hipnozoity', 'P. vivax, P. ovale'])
    d.path(f'M{X} 34 L150 34 L150 102')
    d.text(158, 62, 'część sporozoitów')
    d.text(158, 77, 'zostaje uśpiona')
    d.arrow(242, 128, X - 2, 128)
    d.text(271, 120, 'nawroty', 'ts', 'middle')
    lab = 'prymachina, tafenochina'
    w = wdrug(lab)
    d.drug(150 - w // 2, 180, lab, leki='prymachina;tafenochina')
    d.block(150, 180, 150, 153)
    d.zone(14, 250, 792, 252, 'KREW')
    d.arrow(C, 168, C, 288, 'merozoity', lx=C + 8, ly=262)
    d.box(X, 290, W, 124, ['formy krwinkowe', 'w erytrocytach', 'gorączka, dreszcze,', 'hemoliza'])
    for y, lab, lk in [(290, 'artezunat, artemeter (artemizyniny)', 'artezunat;artemeter;artemizynina'),
                       (324, 'atowakwon + proguanil', 'atowakwon;proguanil'),
                       (358, 'pirymetamina, proguanil (DHFR)', 'pirymetamina;proguanil'),
                       (392, 'doksycyklina, klindamycyna', 'doksycyklina;klindamycyna')]:
        right_pill(d, XR + 24, y, lab, lk, XR)
    # wakuola: hem
    d.zone(36, 282, 248, 214, 'WAKUOLA PASOŻYTA', dashed=True)
    d.box(60, 308, 200, 30, ['hemoglobina'])
    d.arrow(160, 338, 160, 354)
    d.box(60, 356, 200, 30, ['wolny hem (toksyczny)'])
    d.arrow(160, 386, 160, 402)
    d.box(60, 404, 200, 44, ['hemopolimeraza', 'hem → hemozoina'], 'en')
    lab = 'chlorochina, chinina, meflochina'
    w = wdrug(lab)
    d.drug(160 - w // 2, 464, lab, leki='chlorochina;chinina;meflochina')
    d.block(160, 464, 160, 449)
    # gametocyty
    d.arrow(C, 414, C, 434)
    d.box(X, 436, W, 52, ['gametocyty', 'zakażają komara'])
    right_pill(d, XR + 24, 438, 'prymachina', 'prymachina', XR)
    right_pill(d, XR + 24, 466, 'artemizyniny (P. falciparum)', 'artemizynina', XR)
    d.write(OUT, 'rycina_malaria.svg')


if __name__ == '__main__':
    hiv()
    hcv_hbv()
    acyklowir()
    grypa()
    grzyby()
    malaria()
