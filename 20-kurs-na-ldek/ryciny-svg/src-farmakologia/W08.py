"""Ryciny do notatki W08 (psychofarmakologia). Uruchom: python3 /home/claude/w/src/W08.py"""
import sys, os, json, shutil
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D

OUT = '/home/claude/w/notatki/W08'
SHARED = '/home/claude/w/schematy'
MANIFEST = '/home/claude/w/manifest/W08.jsonl'
META = []


def reg(d, plik, typ, tytul, podpis, sekcja, leki, cele):
    d.write(OUT, plik)
    if typ == 'szlak':
        os.makedirs(SHARED, exist_ok=True)
        shutil.copy(os.path.join(OUT, plik), os.path.join(SHARED, plik))
    META.append(dict(plik=plik, blok='W08', typ=typ, tytul=tytul, podpis=podpis, sekcja=sekcja, leki=leki, cele=cele))


def pill(d, x, y, label, leki=None):
    return d.drug(x, y, label, leki=leki)


# ------------------------------------------------------------------ 1. receptor GABA-A
def fig_gaba():
    d = D(800, 540, 'Receptor GABA-A i miejsca działania leków',
          'GABA uwolniony z zakończenia presynaptycznego wiąże się z pentamerycznym receptorem GABA-A (podjednostki α, β, γ₂) '
          'i otwiera kanał chlorkowy; napływ Cl⁻ hiperpolaryzuje neuron. Benzodiazepiny (diazepam, midazolam) i leki Z '
          '(zolpidem, zopiklon – tylko receptory z α₁) wiążą się na styku α/γ₂ i zwiększają częstość otwarcia kanału, '
          'flumazenil blokuje to miejsce. Barbiturany wiążą się na styku α/β, wydłużają otwarcie, a w dużej dawce otwierają kanał bez GABA. '
          'Pozasynaptyczne receptory z podjednostką δ są nieczułe na benzodiazepiny, a pobudzają je gaboksadol, etomidat i neurosteroidy.')
    # zakończenie presynaptyczne
    d.zone(250, 10, 240, 92, 'ZAKOŃCZENIE PRESYNAPTYCZNE')
    d.box(300, 44, 140, 34, ['pęcherzyki z GABA'])
    d.path('M370,78 L370,124 M293,124 L445,124', arrow=False)
    d.arrow(293, 124, 293, 194)
    d.arrow(445, 124, 445, 194)
    d.text(453, 166, 'GABA')
    # błona i receptor (pentamer)
    d.membrane(30, 224, 770, 224)
    d.text(40, 206, 'RECEPTOR GABA-A', 'tz')
    d.text(40, 246, 'pentamer = kanał Cl⁻', 'ts')
    xs = [220, 296, 372, 448, 524]
    for x, s in zip(xs, ['β', 'α', 'β', 'α', 'γ₂']):
        d.box(x, 196, 70, 56, [s], 'en')
    # benzodiazepiny + leki Z -> styk α/γ₂ (od góry)
    b = pill(d, 548, 40, 'diazepam, midazolam (BZD)', leki='benzodiazepiny;diazepam;midazolam')
    d.stim(0, 0, 0, 0, path='M548,52 L521,52 L521,194')
    d.text(548, 82, '↑ częstość otwarcia (tylko z GABA)')
    z = pill(d, 548, 104, 'zolpidem, zopiklon (leki Z)', leki='zolpidem;zopiklon')
    d.line(548, 116, 521, 116, 'lb')
    d.text(548, 146, 'tylko receptory z α₁ → nasennie')
    d.text(529, 186, 'α/γ₂', 'ts')
    # barbiturany -> styk α/β (od dołu)
    bb = pill(d, 40, 290, 'fenobarbital, tiopental (barbiturany)', leki='barbiturany;fenobarbital;tiopental')
    d.stim(0, 0, 0, 0, path=f'M{bb[0] + bb[2]},302 L369,302 L369,254')
    d.lines(40, 332, ['↑ czas otwarcia; w dużej dawce', 'otwierają kanał bez GABA'])
    d.text(377, 274, 'α/β', 'ts')
    # flumazenil -> miejsce BZD (od dołu)
    pill(d, 560, 290, 'flumazenil', leki='flumazenil')
    d.block(0, 0, 0, 0, path='M560,302 L521,302 L521,254')
    d.lines(560, 332, ['antagonista miejsca BZD', '(odtrutka)'])
    # Cl- -> hiperpolaryzacja
    d.arrow(445, 254, 445, 366)
    d.text(453, 330, 'Cl⁻')
    d.box(330, 368, 230, 44, ['napływ Cl⁻ → hiperpolaryzacja', 'neuron trudniej pobudzić'], 'pr')
    # receptor pozasynaptyczny
    d.zone(14, 432, 772, 98, 'RECEPTOR POZASYNAPTYCZNY (TONICZNY)')
    d.box(30, 458, 330, 54, ['GABA-A z podjednostką δ (zamiast γ)', 'nieczuły na BZD; wrażliwy na alkohol, neurosteroidy'], 'en')
    pill(d, 420, 452, 'gaboksadol, etomidat', leki='gaboksadol;etomidat')
    d.stim(420, 464, 362, 464)
    pill(d, 420, 486, 'breksanolon', leki='breksanolon')
    d.stim(420, 498, 362, 498)
    d.text(522, 503, 'neurosteroid; być może wybiórczo δ')
    reg(d, 'szlak_receptor_gaba.svg', 'szlak', 'Receptor GABA-A i miejsca działania leków',
        'Receptor GABA-A: miejsca wiązania benzodiazepin, leków Z, flumazenilu i barbituranów oraz receptor pozasynaptyczny z podjednostką δ',
        '## Receptor GABA-A: barbiturany i benzodiazepiny [B] (s. 261–265)',
        ['diazepam', 'midazolam', 'benzodiazepiny', 'zolpidem', 'zopiklon', 'fenobarbital', 'tiopental', 'barbiturany',
         'flumazenil', 'gaboksadol', 'etomidat', 'breksanolon'],
        ['receptor GABA-A', 'miejsce BZD (α/γ₂)', 'miejsce barbituranów (α/β)', 'podjednostka α₁', 'kanał Cl⁻',
         'pozasynaptyczny GABA-A (δ)'])


# ------------------------------------------------------------------ 2. synapsa dopaminowa
def fig_dopamina():
    d = D(800, 560, 'Synapsa dopaminergiczna i punkty działania leków',
          'W zakończeniu dopaminergicznym tyrozyna przechodzi w L-DOPA (hydroksylaza tyrozynowa), a L-DOPA w dopaminę (dekarboksylaza DOPA). '
          'VMAT2 pompuje dopaminę do pęcherzyków, skąd jest uwalniana do szczeliny i działa na receptory D₁ i D₂. '
          'Dopaminę z szczeliny wychwytuje DAT, a rozkładają ją MAO-B w neuronie i COMT poza nim. '
          'Neuroleptyki (haloperydol, chlorpromazyna) blokują D₂, arypiprazol jest częściowym agonistą D₂, bromokryptyna agonistą D₂; '
          'kokaina, metylfenidat i bupropion blokują DAT, walbenazyna i deutetrabenazyna – VMAT2, selegilina i rasagilina – MAO-B.')
    d.zone(14, 10, 556, 320, 'ZAKOŃCZENIE DOPAMINERGICZNE')
    d.box(30, 44, 100, 34, ['tyrozyna'])
    d.arrow(80, 78, 80, 116, 'hydroksylaza tyrozynowa', lx=88, ly=101)
    d.box(30, 118, 100, 34, ['L-DOPA'])
    d.arrow(130, 135, 238, 135, 'dekarboksylaza DOPA')
    d.box(240, 118, 180, 34, ['dopamina (cytoplazma)'], 'pr')
    d.arrow(420, 135, 448, 135)
    d.box(450, 114, 110, 42, ['MAO-B', 'rozkład DA'], 'en')
    d.arrow(375, 152, 375, 190)
    d.box(320, 192, 110, 40, ['VMAT2', 'do pęcherzyka'], 'en')
    d.arrow(375, 232, 375, 260)
    d.box(320, 262, 110, 36, ['pęcherzyk z DA'])
    d.membrane(24, 330, 560, 330)
    d.arrow(375, 298, 375, 370, 'egzocytoza', lx=383, ly=356)
    d.box(200, 310, 110, 40, ['DAT', 'wychwyt zwrotny'], 'en')
    d.arrow(255, 310, 255, 154)
    d.box(330, 372, 150, 30, ['dopamina w szczelinie'], 'pr')
    d.path('M330,387 L255,387 L255,352')
    d.arrow(480, 387, 538, 387)
    d.box(540, 366, 130, 42, ['COMT', 'rozkład poza neuronem'], 'en')
    # receptory
    d.membrane(24, 446, 600, 446)
    d.text(26, 474, 'NEURON POSTSYNAPTYCZNY', 'tz')
    d.arrow(345, 402, 345, 422)
    d.arrow(450, 402, 450, 422)
    d.box(250, 424, 120, 44, ['D₁', 'Gs → ↑ cAMP'], 'en')
    d.box(400, 424, 180, 44, ['D₂', 'Gi → ↓ cAMP'], 'en')
    # leki
    p = pill(d, 580, 200, 'walbenazyna, deutetrabenazyna', leki='walbenazyna;deutetrabenazyna')
    d.block(p[0], 212, 432, 212)
    p = pill(d, 600, 123, 'selegilina, rasagilina', leki='selegilina;rasagilina')
    d.block(p[0], 135, 562, 135)
    p = pill(d, 20, 262, 'kokaina, metylfenidat, bupropion', leki='kokaina;metylfenidat;bupropion')
    d.block(0, 0, 0, 0, path='M100,286 L100,340 L198,340')
    p = pill(d, 270, 500, 'haloperydol, chlorpromazyna', leki='haloperydol;chlorpromazyna;neuroleptyki')
    d.block(440, 500, 440, 470)
    d.text(270, 540, 'neuroleptyki typowe: blokada D₂')
    p = pill(d, 500, 500, 'arypiprazol', leki='arypiprazol')
    d.stim(550, 500, 550, 470)
    d.text(500, 540, 'częściowy agonista D₂')
    p = pill(d, 630, 444, 'bromokryptyna', leki='bromokryptyna')
    d.stim(630, 456, 582, 456)
    d.text(630, 486, 'agonista D₂ (leczenie NMS)')
    reg(d, 'szlak_synapsa_dopaminowa.svg', 'szlak', 'Synapsa dopaminergiczna i punkty działania leków',
        'Synapsa dopaminergiczna: synteza, magazynowanie, wychwyt i rozkład dopaminy oraz punkty działania leków',
        '## Schizofrenia i neuroleptyki typowe [B] (s. 290–292)',
        ['haloperydol', 'chlorpromazyna', 'arypiprazol', 'bromokryptyna', 'kokaina', 'metylfenidat', 'bupropion',
         'walbenazyna', 'deutetrabenazyna', 'selegilina', 'rasagilina'],
        ['hydroksylaza tyrozynowa', 'dekarboksylaza DOPA', 'VMAT2', 'DAT', 'MAO-B', 'COMT', 'D₁', 'D₂'])


# ------------------------------------------------------------------ 3. cztery szlaki dopaminergiczne
def fig_szlaki():
    d = D(800, 470, 'Cztery szlaki dopaminergiczne a blokada D₂',
          'Blokada receptorów D₂ przez neuroleptyk działa w czterech szlakach dopaminergicznych naraz. '
          'W szlaku mezolimbicznym (nakrywka → jądro półleżące, hipokamp) gasi objawy pozytywne – to cel leczenia. '
          'W szlaku mezokortykalnym (nakrywka → kora przedczołowa) nie poprawia objawów negatywnych, '
          'w nigrostriatalnym (istota czarna → prążkowie) daje objawy pozapiramidowe, '
          'a w guzkowo-lejkowym (podwzgórze → przysadka) znosi hamowanie prolaktyny i wywołuje hiperprolaktynemię.')
    d.text(20, 30, 'SZLAK (POCZĄTEK)', 'tz')
    d.text(320, 30, 'CEL PROJEKCJI', 'tz')
    d.text(590, 30, 'SKUTEK BLOKADY D₂', 'tz')
    rows = [
        (['mezolimbiczny', 'z nakrywki (VTA)'], ['jądro półleżące, hipokamp', 'emocje; w schizofrenii nadmiar DA'],
         ['↓ objawów pozytywnych', 'cel leczenia']),
        (['mezokortykalny', 'z nakrywki (VTA)'], ['kora przedczołowa', 'planowanie, uwaga, motywacja'],
         ['objawy negatywne', 'bez poprawy, mogą się nasilić']),
        (['nigrostriatalny', 'z istoty czarnej'], ['prążkowie', 'ruch zależny od woli'],
         ['objawy pozapiramidowe', 'parkinsonizm, dystonie, akatyzja']),
        (['guzkowo-lejkowy', 'z podwzgórza'], ['przysadka', 'dopamina hamuje prolaktynę'],
         ['hiperprolaktynemia', 'mlekotok, ginekomastia']),
    ]
    for i, (a, b, c) in enumerate(rows):
        y0 = 48 + i * 100
        yc = y0 + 25
        d.box(20, y0, 160, 50, a)
        # projekcja dopaminowa (sygnał DA → receptor D₂ w miejscu docelowym) – tu działa neuroleptyk
        d.arrow(180, yc, 318, yc)
        lab = 'neuroleptyk (D₂)'
        w = round(len(lab) * 6.3 + 22)
        d.drug(249 - w // 2, yc - 42, lab, w=w, leki='neuroleptyki;haloperydol;chlorpromazyna')
        d.block(249, yc - 18, 249, yc)
        d.box(320, y0, 210, 50, b)
        # skutek blokady
        d.arrow(530, yc, 588, yc)
        d.box(590, y0, 196, 50, c, 'pr')
    d.lines(20, 436, ['Leki atypowe (blokada 5-HT₂A silniejsza niż D₂) i arypiprazol (częściowy agonista D₂) rzadziej dają objawy',
                      'pozapiramidowe i hiperprolaktynemię. Nazwy „nigrostriatalny” i „guzkowo-lejkowy” – spoza podręcznika.'])
    reg(d, 'rycina_szlaki_dopaminowe.svg', 'rycina', 'Cztery szlaki dopaminergiczne a blokada D₂',
        'Jedna blokada D₂, cztery szlaki dopaminergiczne: efekt przeciwpsychotyczny, objawy negatywne, objawy pozapiramidowe i hiperprolaktynemia',
        '## Schizofrenia i neuroleptyki typowe [B] (s. 290–292)',
        ['neuroleptyki', 'haloperydol', 'chlorpromazyna'],
        ['D₂', 'szlak mezolimbiczny', 'szlak mezokortykalny', 'szlak nigrostriatalny', 'szlak guzkowo-lejkowy'])


# ------------------------------------------------------------------ 4. synapsa NA / 5-HT i antydepresanty
def fig_serotonina():
    d = D(800, 600, 'Synapsa noradrenergiczna i serotoninergiczna: punkty działania leków przeciwdepresyjnych',
          'Noradrenalina i serotonina są uwalniane do szczeliny, wychwytywane z powrotem przez transportery NET i SERT i rozkładane w neuronie przez MAO-A; '
          'presynaptyczne autoreceptory α₂ i 5-HT₁D hamują ich uwalnianie. SSRI blokują SERT, reboksetyna i bupropion NET, '
          'TLPD i SNRI oba transportery, a TLPD dodatkowo receptory M, H₁, α₁ i kanały sodowe serca (działania niepożądane). '
          'Moklobemid hamuje MAO-A, mirtazapina i mianseryna blokują α₂, a mirtazapina i trazodon receptory 5-HT₂ (mirtazapina także 5-HT₃, mianseryna także 5-HT₂ i H₁).')
    # neuron NA
    d.zone(14, 44, 266, 216, 'NEURON NORADRENERGICZNY')
    d.box(166, 76, 104, 40, ['MAO-A', 'rozkład'], 'en')
    d.box(75, 136, 110, 34, ['noradrenalina'], 'pr')
    d.path('M185,153 L218,153 L218,118')
    d.membrane(14, 260, 280, 260)
    d.box(46, 236, 70, 48, ['α₂', 'autoreceptor'], 'en')
    d.box(190, 226, 90, 70, ['NET', 'transporter', 'noradrenaliny'], 'en')
    d.arrow(130, 170, 130, 318)
    d.box(95, 320, 70, 28, ['NA'], 'pr')
    d.path('M95,334 L81,334 L81,286')
    d.path('M165,334 L235,334 L235,298')
    d.path('M235,226 L235,195 L160,195 L160,172')
    d.path('M81,236 L81,206 L128,206', cls='ld')
    d.text(86, 200, '(−)')
    # neuron 5-HT
    d.zone(520, 44, 266, 216)
    d.text(774, 64, 'NEURON SEROTONINERGICZNY', 'tz', 'end')
    d.box(530, 76, 104, 40, ['MAO-A', 'rozkład'], 'en')
    # moklobemid (rysowany po strefach, żeby linie nie znikały pod ich tłem)
    p = pill(d, 336, 14, 'moklobemid (iMAO)', leki='moklobemid')
    d.block(0, 0, 0, 0, path=f'M{p[0]},26 L218,26 L218,74')
    d.block(0, 0, 0, 0, path=f'M{p[0] + p[2]},26 L582,26 L582,74')
    d.box(630, 136, 110, 34, ['serotonina'], 'pr')
    d.path('M630,153 L582,153 L582,118')
    d.membrane(520, 260, 786, 260)
    d.box(520, 226, 90, 70, ['SERT', 'transporter', 'serotoniny'], 'en')
    d.box(700, 236, 76, 48, ['5-HT₁D', 'autoreceptor'], 'en')
    d.arrow(685, 170, 685, 318)
    d.box(650, 320, 70, 28, ['5-HT'], 'pr')
    d.path('M650,334 L565,334 L565,298')
    d.path('M720,334 L738,334 L738,286')
    d.path('M565,226 L565,195 L650,195 L650,172')
    d.path('M738,236 L738,206 L687,206', cls='ld')
    d.text(698, 200, '(−)')
    # TLPD i SNRI (środek), receptory dodatkowe
    d.box(295, 112, 210, 92, ['receptory dodatkowe TLPD', 'M: suchość w ustach, zaparcia', 'H₁: sedacja, ↑ masy ciała',
                               'α₁: hipotonia ortostatyczna', 'Na⁺ w sercu: bloki przewodzenia'], 'en')
    lab = 'TLPD (amitryptylina)'
    w = round(len(lab) * 6.3 + 22)
    x = 400 - w // 2
    d.drug(x, 232, lab, w=w, leki='TLPD;amitryptylina')
    d.block(x, 244, 282, 244)
    d.block(x + w, 244, 518, 244)
    d.block(400, 232, 400, 206)
    lab = 'SNRI (duloksetyna)'
    w = round(len(lab) * 6.3 + 22)
    x = 400 - w // 2
    d.drug(x, 268, lab, w=w, leki='SNRI;duloksetyna')
    d.block(x, 280, 282, 280)
    d.block(x + w, 280, 518, 280)
    # leki na transportery od dołu
    pill(d, 190, 370, 'reboksetyna, bupropion', leki='reboksetyna;bupropion')
    d.block(260, 370, 260, 298)
    pill(d, 430, 370, 'SSRI: sertralina, fluoksetyna', leki='SSRI;sertralina;fluoksetyna')
    d.block(540, 370, 540, 298)
    # postsynaptycznie
    d.membrane(24, 460, 786, 460)
    d.text(204, 482, 'NEURON POSTSYNAPTYCZNY', 'tz')
    d.arrow(130, 348, 130, 438)
    d.box(70, 440, 120, 40, ['receptory', 'adrenergiczne'], 'en')
    d.path('M685,348 L685,410 M550,410 L748,410', arrow=False)
    for x in (550, 650, 748):
        d.arrow(x, 410, x, 438)
    d.box(510, 440, 80, 40, ['5-HT₁', 'efekt leczniczy'], 'en')
    d.box(610, 440, 80, 40, ['5-HT₂'], 'en')
    d.box(710, 440, 76, 40, ['5-HT₃'], 'en')
    pill(d, 560, 516, 'trazodon', leki='trazodon')
    d.block(620, 516, 620, 482)
    pill(d, 650, 516, 'mirtazapina', leki='mirtazapina')
    d.block(670, 516, 670, 482)
    d.block(730, 516, 730, 482)
    p = pill(d, 14, 520, 'mirtazapina, mianseryna', leki='mirtazapina;mianseryna')
    d.block(0, 0, 0, 0, path='M30,520 L30,270 L44,270')
    d.text(14, 562, 'blokada α₂ → ↑ uwalniania NA; mianseryna blokuje też 5-HT₂ i H₁')
    d.text(560, 562, 'trazodon słabo hamuje też SERT')
    d.text(14, 588, 'Efekt kliniczny po 2–4 tygodniach: regulacja w dół autoreceptorów α₂ i 5-HT₁D.')
    reg(d, 'szlak_synapsa_serotoninowa.svg', 'szlak',
        'Synapsa noradrenergiczna i serotoninergiczna: punkty działania leków przeciwdepresyjnych',
        'Punkty działania leków przeciwdepresyjnych w synapsie noradrenergicznej i serotoninergicznej oraz receptory odpowiedzialne za działania niepożądane TLPD',
        '## Depresja i trójcykliczne leki przeciwdepresyjne [B] (s. 294–296)',
        ['moklobemid', 'TLPD', 'amitryptylina', 'SNRI', 'duloksetyna', 'reboksetyna', 'bupropion', 'SSRI', 'sertralina',
         'fluoksetyna', 'trazodon', 'mirtazapina', 'mianseryna'],
        ['SERT', 'NET', 'MAO-A', 'α₂', '5-HT₁D', '5-HT₁', '5-HT₂', '5-HT₃', 'M', 'H₁', 'α₁', 'kanały Na⁺ serca'])


# ------------------------------------------------------------------ 5. amfetamina vs kokaina
def fig_stymulanty():
    d = D(800, 440, 'Kokaina a amfetamina: blokada i odwrócenie transportera',
          'Kokaina i metylfenidat blokują transporter dopaminy (słabiej noradrenaliny i serotoniny), więc dopamina uwolniona przez neuron dłużej zostaje w szczelinie. '
          'Amfetamina wnika do neuronu, wypiera aminy z pęcherzyków do cytoplazmy i odwraca kierunek pracy transporterów DAT i NET, '
          'które wyrzucają aminy (dopaminę, noradrenalinę, także serotoninę) do szczeliny niezależnie od impulsów nerwowych.')
    # kokaina
    d.zone(14, 10, 380, 420, 'KOKAINA, METYLFENIDAT: BLOKADA')
    d.box(60, 50, 150, 40, ['pęcherzyki z DA'])
    d.membrane(24, 200, 384, 200)
    d.arrow(135, 90, 135, 238, 'impuls → egzocytoza', lx=143, ly=150)
    d.box(240, 176, 110, 48, ['DAT', '(NET, SERT)'], 'en')
    d.box(70, 240, 130, 30, ['DA w szczelinie'], 'pr')
    d.path('M200,255 L295,255 L295,226')
    d.path('M295,176 L295,70 L212,70')
    d.text(303, 130, 'wychwyt')
    pill(d, 200, 300, 'kokaina, metylfenidat', leki='kokaina;metylfenidat')
    d.block(320, 300, 320, 226)
    d.lines(30, 368, ['Blokada wychwytu (kokaina najsilniej DAT): dopamina', 'dłużej zostaje w szczelinie, ale tylko tyle, ile neuron', 'sam uwolni w odpowiedzi na impulsy.'])
    # amfetamina
    d.zone(406, 10, 380, 420, 'AMFETAMINA: ODWRÓCENIE TRANSPORTERA')
    d.box(430, 50, 170, 40, ['pęcherzyki z aminami'])
    d.arrow(515, 90, 515, 128, 'wyciek', lx=523, ly=114)
    d.box(430, 130, 170, 40, ['↑ amin w cytoplazmie'], 'pr')
    d.membrane(416, 240, 776, 240)
    d.box(610, 216, 140, 48, ['DAT, NET (SERT)', 'odwrócone'], 'en')
    d.path('M600,150 L680,150 L680,214')
    d.arrow(680, 264, 680, 298, 'wyrzut', lx=688, ly=286)
    d.box(610, 300, 140, 40, ['↑ DA, NA, 5-HT', 'w szczelinie'], 'pr')
    p = pill(d, 660, 50, 'amfetamina', leki='amfetamina')
    d.stim(660, 62, 602, 62)
    d.text(631, 56, 'wypiera', 'ts', 'middle')
    d.stim(0, 0, 0, 0, path=f'M{p[0] + p[2]},62 L765,62 L765,228 L752,228')
    d.text(757, 124, 'odwraca', 'ts', 'end')
    d.lines(420, 368, ['Amfetamina wnika przez transporter, wypiera aminy', 'z pęcherzyków i odwraca DAT/NET (najsilniej NET):', '↑ amin niezależnie od impulsów; słabo hamuje też MAO.'])
    reg(d, 'rycina_amfetamina_kokaina.svg', 'rycina', 'Kokaina a amfetamina: blokada i odwrócenie transportera',
        'Kokaina blokuje transporter dopaminy, a amfetamina wypiera aminy z pęcherzyków i odwraca kierunek pracy transportera',
        '## Psychostymulanty, kannabinoidy, halucynogeny i leki w ADHD [B] (s. 309–314)',
        ['kokaina', 'metylfenidat', 'amfetamina'],
        ['DAT', 'NET', 'SERT', 'pęcherzyki (VMAT)'])


if __name__ == '__main__':
    import sys as _s
    only = _s.argv[1:]
    figs = [fig_gaba, fig_dopamina, fig_szlaki, fig_serotonina, fig_stymulanty]
    for f in figs:
        if not only or f.__name__ in only:
            f()
    if not only:
        os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
        with open(MANIFEST, 'w', encoding='utf-8') as fh:
            for m in META:
                fh.write(json.dumps(m, ensure_ascii=False) + '\n')
        print('manifest', MANIFEST, len(META))
