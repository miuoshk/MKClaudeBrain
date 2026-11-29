"""Ryciny do notatki L05 (hormony). Uruchom: python3 /home/claude/w/src/L05.py"""
import sys, shutil, os
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, tw

OUT = '/home/claude/w/notatki/L05'
SCH = '/home/claude/w/schematy'


def pw(s):
    return round(tw(s, 'td') + 22)


# ------------------------------------------------------------------ 1. szlak_tarczyca
def tarczyca():
    d = D(820, 616, 'Synteza hormonów tarczycy i punkty działania leków',
          'Jodek z krwi wchodzi do tyreocytu przez symporter sodowo-jodkowy (NIS), który hamuje nadchloran. '
          'Peroksydaza tarczycowa (TPO) utlenia jodek, joduje tyrozynę w tyreoglobulinie i sprzęga MIT i DIT w T₄ i T₃; '
          'TPO hamują tiamazol i propylotiouracyl. Koloid wraca do komórki, lizosomy uwalniają T₄ i T₃ do krwi, '
          'co natychmiast hamują duże dawki jodu (płyn Lugola) i lit. T₄ i T₃ hamują TRH i TSH (długa pętla); '
          'lewotyroksyna uzupełnia T₄. Na obwodzie dejodynazy zamieniają T₄ w T₃ (hamują propylotiouracyl i hydrokortyzon), '
          'a β-blokery znoszą objawy współczulne w sercu. Jod radioaktywny ¹³¹I wchodzi przez NIS i niszczy tyreocyty promieniowaniem β.')
    # strefy
    d.zone(14, 10, 166, 434, 'KREW')
    d.zone(196, 10, 304, 434, 'TYREOCYT')
    d.zone(516, 10, 290, 434, 'KOLOID')
    d.zone(14, 460, 792, 146)
    d.text(794, 480, 'TKANKI OBWODOWE', 'tz', 'end')

    # oś TRH -> TSH
    d.box(40, 40, 128, 32, ['TRH (podwzgórze)'])
    d.arrow(104, 72, 104, 94)
    d.box(40, 96, 128, 32, ['TSH (przysadka)'])
    d.arrow(168, 112, 206, 112)
    d.box(208, 90, 184, 44, ['receptor TSH', '↑ wychwyt, synteza, uwalnianie'], 'en')

    # wychwyt jodku
    d.box(40, 162, 128, 36, ['I⁻ (jodek)'])
    d.arrow(168, 180, 206, 180)
    d.box(208, 154, 108, 52, ['NIS', 'symporter Na⁺/I⁻'], 'en')
    d.drug(220, 222, 'nadchloran', leki='nadchloran potasu')
    d.block(262, 222, 262, 208)
    d.drug(68, 214, 'jod ¹³¹I', leki='jod radioaktywny ¹³¹I')
    d.arrow(104, 214, 104, 200)   # ¹³¹I dołącza do puli jodku (substrat), nie „pobudza” jej
    d.lines(40, 254, ['wychwyt przez NIS,', 'β niszczy tyreocyt'])

    d.arrow(316, 180, 350, 180)
    d.box(352, 162, 64, 36, ['I⁻'])
    d.arrow(384, 198, 384, 236, 'utlenianie', lx=392, ly=221)
    d.box(320, 238, 168, 60, ['TPO', 'peroksydaza tarczycowa', 'utlenia, joduje, sprzęga'], 'en')
    t = 'tiamazol, propylotiouracyl'
    d.drug(302, 314, t, leki='tiamazol;propylotiouracyl')
    d.block(404, 314, 404, 300)

    # koloid
    d.box(632, 162, 160, 36, ['tyrozyna w Tg'])
    d.arrow(712, 198, 712, 244)
    d.text(720, 226, 'jodowanie')
    d.box(632, 246, 160, 36, ['MIT, DIT w Tg'])
    d.arrow(712, 282, 712, 332)
    d.text(720, 311, 'sprzęganie')
    d.box(632, 334, 160, 52, ['T₄, T₃ w Tg', 'DIT+DIT = T₄; MIT+DIT = T₃'], 'pr')
    d.path('M488,254 L600,254 L600,221 L710,221')
    d.path('M488,282 L600,282 L600,307 L710,307')

    # endocytoza i uwalnianie
    d.arrow(632, 374, 486, 374)
    d.box(300, 350, 184, 48, ['endocytoza, proteoliza', 'lizosomy uwalniają T₄, T₃'])
    d.arrow(300, 374, 170, 374)
    d.box(40, 356, 128, 36, ['T₄ (80–90%), T₃'], 'pr')
    d.drug(196, 412, 'duże dawki jodu (Lugol), lit', leki='jodek potasu;płyn Lugola;lit')
    d.block(250, 412, 250, 376)
    d.drug(52, 300, 'lewotyroksyna', leki='lewotyroksyna')
    d.stim(104, 324, 104, 354)

    # długa pętla
    d.path('M40,374 L24,374 L24,56 L38,56', cls='ld')
    d.path('M24,112 L38,112', cls='ld')
    d.text(30, 148, '(−)')

    # obwód
    d.arrow(104, 392, 104, 498)
    d.box(40, 500, 160, 52, ['dejodynazy', 'wątroba, nerki: T₄ → T₃'], 'en')
    d.drug(40, 568, 'propylotiouracyl, hydrokortyzon', leki='propylotiouracyl;hydrokortyzon')
    d.block(120, 568, 120, 554)
    d.arrow(200, 526, 238, 526)
    d.box(240, 500, 128, 52, ['T₃ (aktywny)', 'lub nieaktywny rT₃'], 'pr')
    d.arrow(368, 526, 406, 526)
    d.box(408, 500, 176, 52, ['receptor jądrowy', 'geny: ↑ przemiany materii'], 'en')
    d.arrow(584, 526, 622, 526)
    d.box(624, 500, 168, 52, ['serce (receptory β₁)', 'tachykardia, drżenie'])
    d.drug(624, 568, 'propranolol, metoprolol', leki='propranolol;metoprolol')
    d.block(708, 568, 708, 554)
    d.write(OUT, 'szlak_tarczyca.svg')


# ------------------------------------------------------------------ 2. szlak_steroidogeneza
def steroidy():
    d = D(820, 562, 'Steroidogeneza w korze nadnerczy i gonadach – punkty działania inhibitorów',
          'Cholesterol przechodzi w pregnenolon (CYP11A1, hamuje aminoglutetymid), a dehydrogenaza 3β-hydroksysteroidowa '
          '(hamuje trilostan) daje progesteron, z którego przez 21-hydroksylazę i syntazę aldosteronu (CYP11B2) powstaje aldosteron. '
          'CYP17A1 (17α-hydroksylaza i 17,20-liaza) kieruje szlak ku kortyzolowi (11β-hydroksylaza, CYP11B1) i androgenom; '
          'abirateron hamuje CYP17A1, ketokonazol 17,20-liazę, metyrapon CYP11B1, osilodrostat CYP11B1 i CYP11B2. '
          'Testosteron przechodzi w DHT (5α-reduktaza, hamują finasteryd i dutasteryd) albo w estradiol (aromataza, '
          'hamują anastrozol, letrozol, eksemestan oraz aminoglutetymid).')
    c1, c2, c3 = 130, 410, 684
    W = 140
    for c, lab in [(c1, 'MINERALOKORTYKOSTEROIDY'), (c2, 'GLIKOKORTYKOSTEROIDY'), (c3, 'ANDROGENY I ESTROGENY')]:
        d.text(c, 24, lab, 'tz', 'middle')
    d.box(c1 - W / 2, 40, W, 34, ['cholesterol'])
    d.arrow(c1, 74, c1, 124)
    d.text(c1 - 8, 104, 'CYP11A1', anchor='end')
    d.drug(150, 88, 'aminoglutetymid', leki='aminoglutetymid')
    d.block(150, 100, 132, 100)

    R1, R2, R3, R4 = 126, 216, 302, 430
    # rząd 1 (Δ5)
    d.box(c1 - W / 2, R1, W, 34, ['pregnenolon'])
    d.box(c2 - W / 2, R1, W, 34, ['17-OH-pregnenolon'])
    d.box(c3 - W / 2, R1, W, 34, ['DHEA'])
    d.arrow(c1 + W / 2, 143, c2 - W / 2 - 2, 143)
    d.text(208, 136, '17α-hydroksylaza')
    d.text(208, 157, 'CYP17A1')
    d.arrow(c2 + W / 2, 143, c3 - W / 2 - 2, 143)
    d.text(488, 136, '17,20-liaza')
    d.text(488, 157, 'CYP17A1')
    d.drug(c2 - 43, 76, 'abirateron', leki='abirateron')
    d.block(0, 0, 0, 0, path='M367,88 L320,88 L320,141')
    d.block(0, 0, 0, 0, path='M453,88 L562,88 L562,141')
    d.drug(548, 172, 'ketokonazol', leki='ketokonazol')
    d.block(592, 172, 592, 145)

    # 3β-HSD
    for c in (c1, c2, c3):
        d.arrow(c, 160, c, 214)
    d.text(c1 - 8, 192, '3β-HSD', anchor='end')
    d.text(c2 + 8, 192, '3β-HSD')
    d.text(c3 + 8, 192, '3β-HSD')
    d.drug(150, 175, 'trilostan', leki='trilostan')
    d.block(150, 187, 132, 187)

    # rząd 2 (Δ4)
    d.box(c1 - W / 2, R2, W, 34, ['progesteron'])
    d.box(c2 - W / 2, R2, W, 34, ['17-OH-progesteron'])
    d.box(c3 - W / 2, R2, W, 34, ['androstendion'])
    d.arrow(c1, 250, c1, 300)
    d.text(c1 - 8, 280, '21-hydroksylaza', anchor='end')
    d.arrow(c2, 250, c2, 300)
    d.text(c2 - 8, 280, '21-hydroksylaza', anchor='end')
    d.arrow(c3, 250, c3, 300)
    d.text(c3 - 8, 280, '17β-HSD', anchor='end')

    # rząd 3
    d.box(c1 - W / 2, R3, W, 40, ['DOC', '11-deoksykortykosteron'])
    d.box(c2 - W / 2, R3, W, 40, ['11-deoksykortyzol'])
    d.box(c3 - 74, R3, 148, 40, ['testosteron'], 'pr')
    d.arrow(c1, 342, c1, 428)
    d.text(c1 - 8, 384, 'CYP11B2', anchor='end')
    d.arrow(c2, 342, c2, 428)
    d.text(c2 - 8, 384, 'CYP11B1', anchor='end')
    d.drug(221, 352, 'osilodrostat', leki='osilodrostat')
    d.block(221, 364, 132, 364)
    d.block(319, 364, 408, 364)
    d.drug(230, 392, 'metyrapon', leki='metyrapon')
    d.block(309, 404, 408, 404)

    # androgeny -> DHT / estradiol
    d.arrow(640, 342, 640, 428)
    d.text(632, 372, '5α-reduktaza', anchor='end')
    d.arrow(730, 342, 730, 428)
    d.text(738, 362, 'aromataza')
    d.drug(436, 392, 'finasteryd, dutasteryd', leki='finasteryd;dutasteryd')
    d.block(597, 404, 638, 404)

    # rząd 4
    d.box(c1 - W / 2, R4, W, 34, ['aldosteron'], 'pr')
    d.box(c2 - W / 2, R4, W, 34, ['kortyzol'], 'pr')
    d.box(586, R4, 86, 34, ['DHT'], 'pr')
    d.box(690, R4, 80, 34, ['estradiol'], 'pr')
    d.drug(566, 488, 'anastrozol, letrozol, eksemestan', leki='anastrozol;letrozol;eksemestan')
    d.block(0, 0, 0, 0, path='M784,488 L784,408 L732,408')
    # aminoglutetymid hamuje też aromatazę (notatka: CYP11A1 + aromataza)
    d.drug(566, 520, 'aminoglutetymid', leki='aminoglutetymid')
    d.block(0, 0, 0, 0, path='M682,532 L800,532 L800,384 L732,384')
    d.write(OUT, 'szlak_steroidogeneza.svg')


# ------------------------------------------------------------------ 3. rycina_os_przysadka
def os_przysadka():
    d = D(820, 624, 'Osie podwzgórze–przysadka–gruczoł i punkty działania leków',
          'Pięć osi przedniego płata przysadki: GHRH i somatostatyna sterują GH, dopamina tonicznie hamuje prolaktynę przez D₂, '
          'TRH pobudza TSH, CRH pobudza ACTH, a pulsacyjny GnRH pobudza FSH i LH. Hormony obwodowe (T₄, T₃, kortyzol, '
          'hormony płciowe) hamują podwzgórze i przysadkę przez długą pętlę. Oktreotyd i lanreotyd pobudzają SSTR₂ (↓ GH), '
          'pegwisomant blokuje receptor GH, kabergolina i bromokryptyna pobudzają D₂ (↓ PRL). Protyrelina, kortykorelina, '
          'tyreotropina i kortykotropina pobudzają kolejne piętra w diagnostyce. Gonadorelina podawana pulsacyjnie pobudza '
          'receptor GnRH, długo działający agoniści (gozerelina, leuprorelina) podawani ciągle go wyłączają, a antagoniści '
          '(cetroreliks, degareliks) blokują od razu.')
    d.zone(14, 10, 162, 604, 'PODWZGÓRZE')
    d.zone(192, 10, 260, 604, 'PRZEDNI PŁAT PRZYSADKI')
    d.zone(468, 10, 338, 604, 'GRUCZOŁ / TKANKA')
    X1, W1 = 26, 140      # podwzgórze
    X2, W2 = 204, 132     # komórka przysadki
    X3, W3 = 362, 76      # hormon przysadki
    X4, W4 = 480, 170     # narząd docelowy
    H = 44

    def row(ry, hyp, cell, horm, target, tkind='en', dashed=False):
        d.box(X1, ry, W1, H, hyp)
        d.box(X2, ry, W2, H, cell, 'en')
        d.box(X3, ry, W3, H, [horm], 'pr')
        d.box(X4, ry, W4, H, target, tkind)
        y = ry + H / 2
        if dashed:
            d.inhib(X1 + W1, y, X2 - 2, y)
            d.text((X1 + W1 + X2) / 2, y - 6, '(−)', anchor='middle')
        d.arrow(X2 + W2, y, X3 - 2, y)
        d.arrow(X3 + W3, y, X4 - 2, y)

    def feedback(ry, label):
        tx = X4 + W4 / 2
        d.path(f'M{tx},{ry} L{tx},{ry - 14} L{X1 + W1 / 2},{ry - 14} L{X1 + W1 / 2},{ry - 2}', cls='ld')
        d.path(f'M{X2 + W2 / 2},{ry - 14} L{X2 + W2 / 2},{ry - 2}', cls='ld')
        d.text(tx + 8, ry - 4, label)

    # GH
    ry = 48
    row(ry, ['GHRH', 'somatostatyna (−)'], ['somatotrofy', 'SSTR₂'], 'GH', ['receptor GH (wątroba)', '→ IGF-1 → wzrost'])
    d.arrow(X1 + W1, ry + 14, X2 - 2, ry + 14)
    d.inhib(X1 + W1, ry + 32, X2 - 2, ry + 32)
    s = 'oktreotyd, lanreotyd'
    d.drug(X2 + W2 / 2 - pw(s) / 2, ry + 58, s, leki='oktreotyd;lanreotyd')
    d.stim(X2 + W2 / 2, ry + 58, X2 + W2 / 2, ry + 46)
    d.drug(676, ry + 10, 'pegwisomant', leki='pegwisomant')
    d.block(676, ry + 22, X4 + W4 + 2, ry + 22)

    # PRL
    ry = 152
    row(ry, ['dopamina', 'hamuje tonicznie'], ['laktotrofy', 'receptor D₂'], 'PRL', ['gruczoł sutkowy', 'laktacja'], 'bx', dashed=True)
    s = 'kabergolina, bromokryptyna'
    d.drug(X2 + W2 / 2 - 60, ry + 58, s, leki='kabergolina;bromokryptyna')
    d.stim(X2 + W2 / 2, ry + 58, X2 + W2 / 2, ry + 46)

    # TSH
    ry = 256
    row(ry, ['TRH'], ['tyreotrofy'], 'TSH', ['tarczyca (receptor TSH)', '→ T₄, T₃'])
    feedback(ry, '(−) T₄, T₃')
    s = 'protyrelina (TRH)'
    d.drug(X2 + W2 / 2 - pw(s) / 2, ry + 58, s, leki='protyrelina')
    d.stim(X2 + W2 / 2, ry + 58, X2 + W2 / 2, ry + 46)
    d.drug(676, ry + 10, 'tyreotropina', leki='tyreotropina')
    d.stim(676, ry + 22, X4 + W4 + 2, ry + 22)

    # ACTH
    ry = 360
    row(ry, ['CRH'], ['kortykotrofy', 'POMC'], 'ACTH', ['kora nadnerczy', '→ kortyzol, androgeny'])
    feedback(ry, '(−) kortyzol')
    s = 'kortykorelina (CRH)'
    d.drug(X2 + W2 / 2 - pw(s) / 2, ry + 58, s, leki='kortykorelina')
    d.stim(X2 + W2 / 2, ry + 58, X2 + W2 / 2, ry + 46)
    d.drug(676, ry + 10, 'kortykotropina', leki='kortykotropina')
    d.stim(676, ry + 22, X4 + W4 + 2, ry + 22)

    # GnRH
    ry = 464
    row(ry, ['GnRH', 'pulsy'], ['gonadotrofy', 'receptor GnRH'], 'FSH, LH', ['jajnik, jądro', 'estrogeny, testosteron'], 'bx')
    feedback(ry, '(−) estrogeny, testosteron')
    s1, s2, s3 = 'gonadorelina (pulsy)', 'gozerelina, leuprorelina (ciągle)', 'cetroreliks, degareliks'
    d.drug(26, ry + 58, s1, leki='gonadorelina')
    d.stim(0, 0, 0, 0, path=f'M{26 + pw(s1)},{ry + 70} L232,{ry + 70} L232,{ry + 46}')
    d.drug(26, ry + 90, s2, leki='gozerelina;leuprorelina')
    d.block(0, 0, 0, 0, path=f'M{26 + pw(s2)},{ry + 102} L276,{ry + 102} L276,{ry + 46}')
    d.drug(26, ry + 122, s3, leki='cetroreliks;degareliks')
    d.block(0, 0, 0, 0, path=f'M{26 + pw(s3)},{ry + 134} L316,{ry + 134} L316,{ry + 46}')
    d.lines(330, ry + 100, ['ciągle: desensytyzacja,', '↓ LH → ↓ testosteronu'])
    d.write(OUT, 'rycina_os_przysadka.svg')


# ------------------------------------------------------------------ 4. rycina_wazopresyna
def wazopresyna():
    d = D(820, 452, 'Receptory wazopresyny i miejsca działania jej analogów i antagonistów',
          'Wzrost osmolalności lub spadek wolemii uwalnia wazopresynę z tylnego płata przysadki. Przez V₁a kurczy naczynia, '
          'przez V₁b zwiększa ACTH, przez V₂ w kanaliku zbiorczym (Gs → cAMP → kinaza białkowa A) wbudowuje akwaporynę 2 '
          'i zatrzymuje wolną wodę, a przez V₂ w śródbłonku uwalnia czynnik VIII i czynnik von Willebranda. Terlipresyna pobudza V₁a, '
          'desmopresyna wybiórczo V₂; koniwaptan blokuje V₁a i V₂, tolwaptan V₂.')
    d.zone(14, 10, 204, 432, 'PODWZGÓRZE, TYLNY PŁAT')
    d.zone(234, 10, 572, 432, 'RECEPTORY I EFEKTY')
    d.box(30, 100, 172, 52, ['bodziec', '↑ osmolalności, ↓ wolemii'])
    d.arrow(116, 152, 116, 194)
    d.box(30, 196, 172, 52, ['wazopresyna (ADH)', 'z tylnego płata przysadki'], 'pr')
    XE, WE, XP, WP = 300, 200, 556, 240
    rows = [48, 148, 248, 348]
    d.line(202, 222, 260, 222)
    d.line(260, rows[0] + 26, 260, rows[3] + 26)
    en = [['V₁a', 'mięśnie gładkie naczyń (Gq)'], ['V₁b', 'przedni płat przysadki'],
          ['V₂', 'kanalik zbiorczy: Gs → cAMP → PKA'], ['V₂', 'śródbłonek']]
    pr = [['skurcz naczyń', '↑ RR; ↓ ciśnienia wrotnego'], ['↑ ACTH', '→ ↑ glikokortykosteroidów'],
          ['akwaporyna 2 do błony', 'resorpcja wolnej wody, ↓ diurezy'],
          ['uwalnianie czynnika VIII i vWF', 'zapas wyczerpuje się po kilku dniach']]
    for ry, e, p in zip(rows, en, pr):
        y = ry + 26
        d.arrow(260, y, XE - 2, y)
        d.box(XE, ry, WE, 52, e, 'en')
        d.arrow(XE + WE, y, XP - 2, y)
        d.box(XP, ry, WP, 52, p, 'pr')
    # leki
    r = rows[0]
    d.drug(300, r + 64, 'terlipresyna', leki='terlipresyna')
    d.stim(349, r + 64, 349, r + 54)
    d.drug(410, r + 64, 'koniwaptan', leki='koniwaptan')
    d.block(452, r + 64, 452, r + 54)
    r = rows[2]
    d.drug(300, r + 64, 'desmopresyna', leki='desmopresyna')
    d.stim(349, r + 64, 349, r + 54)
    s = 'tolwaptan, koniwaptan'
    d.drug(410, r + 64, s, leki='tolwaptan;koniwaptan')
    d.block(452, r + 64, 452, r + 54)
    r = rows[3]
    d.drug(300, r + 64, 'desmopresyna', leki='desmopresyna')
    d.stim(349, r + 64, 349, r + 54)
    d.write(OUT, 'rycina_wazopresyna.svg')


# ------------------------------------------------------------------ 5. rycina_gks_mechanizm
def gks():
    d = D(820, 470, 'Genomowy mechanizm działania glikokortykosteroidów',
          'Glikokortykosteroid przenika przez błonę i wiąże receptor GR w cytoplazmie; odłączają się białka szoku cieplnego, '
          'kompleks ulega fosforylacji i dimeryzacji i wędruje do jądra. Tam przez DNA zwiększa syntezę aneksyny 1 (lipokortyny), '
          'która hamuje fosfolipazę A₂, przez transrepresję blokuje NF-κB, AP-1 i IRF-3 (działanie przeciwzapalne), '
          'przez transaktywację włącza geny metaboliczne (źródło większości działań niepożądanych) i hamuje gen POMC (↓ ACTH). '
          'Wamorolon zachowuje transrepresję bez transaktywacji. Szybkie działania niegenomowe zachodzą przez błonę.')
    d.zone(14, 10, 316, 450, 'CYTOPLAZMA')
    d.zone(346, 10, 460, 450, 'JĄDRO')
    s = 'hydrokortyzon, prednizolon, deksametazon'
    d.drug(36, 44, s, leki='hydrokortyzon;prednizolon;deksametazon')
    d.stim(170, 68, 170, 118)
    d.text(178, 98, 'przenika przez błonę')
    d.box(40, 120, 260, 52, ['GR w cytoplazmie', 'związany z białkami szoku cieplnego'], 'en')
    d.arrow(170, 172, 170, 220)
    d.lines(178, 192, ['odłączenie HSP,', 'fosforylacja'])
    d.box(40, 222, 260, 52, ['kompleks GKS–GR', 'dimeryzacja, transport do jądra'], 'en')
    # niegenomowe
    d.path('M36,56 L22,56 L22,370 L38,370')
    d.box(40, 344, 260, 52, ['działanie niegenomowe (szybkie)', 'rozkurcz oskrzeli, ↓ insuliny, eNOS'], 'pr')
    # jądro
    rows = [48, 158, 268, 378]
    XE, WE, XP, WP = 392, 200, 612, 186
    d.line(300, 248, 366, 248)
    d.line(366, rows[0] + 26, 366, rows[3] + 26)
    en = [['aktywacja genów', 'dimer GR wiąże DNA'], ['transrepresja', 'GR blokuje NF-κB, AP-1, IRF-3'],
          ['transaktywacja', 'GR pobudza Stat-5'], ['represja genu POMC', 'przez DNA']]
    pr = [['↑ aneksyny 1 (lipokortyny)', '↓ PLA₂ → ↓ PG, LT, PAF'], ['przeciwzapalnie', '↓ cytokin, adhezyn, iNOS, COX-2'],
          ['geny metaboliczne', '→ większość DN'], ['↓ ACTH', 'długa pętla → zanik kory']]
    for ry, e, p in zip(rows, en, pr):
        y = ry + 26
        d.arrow(366, y, XE - 2, y)
        d.box(XE, ry, WE, 52, e, 'en')
        d.arrow(XE + WE, y, XP - 2, y)
        d.box(XP, ry, WP, 52, p, 'pr')
    d.drug(400, 226, 'wamorolon', leki='wamorolon')
    d.stim(440, 226, 440, 212)
    d.text(490, 242, 'bez transaktywacji')
    d.write(OUT, 'rycina_gks_mechanizm.svg')


if __name__ == '__main__':
    tarczyca()
    steroidy()
    os_przysadka()
    wazopresyna()
    gks()
    for f in ('szlak_tarczyca.svg', 'szlak_steroidogeneza.svg'):
        shutil.copy(os.path.join(OUT, f), os.path.join(SCH, f))
