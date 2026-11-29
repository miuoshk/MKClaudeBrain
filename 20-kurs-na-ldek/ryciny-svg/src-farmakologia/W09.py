"""Ryciny do notatki W09 (padaczka, Parkinson, otępienia, SM). Uruchom: python3 /home/claude/w/src/W09.py"""
import sys, os, json
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D

OUT = '/home/claude/w/notatki/W09'
MANIFEST = '/home/claude/w/manifest/W09.jsonl'
META = []


def reg(d, plik, typ, tytul, podpis, sekcja, leki, cele):
    d.write(OUT, plik)
    META.append(dict(plik=plik, blok='W09', typ=typ, tytul=tytul, podpis=podpis, sekcja=sekcja, leki=leki, cele=cele))


def pill(d, x, y, label, leki=None):
    return d.drug(x, y, label, leki=leki)


# ------------------------------------------------------------------ 1. cele leków przeciwpadaczkowych (pobudzenie)
def fig_padaczka():
    d = D(800, 556, 'Cele leków przeciwpadaczkowych w synapsie pobudzającej i we wzgórzu',
          'Potencjał czynnościowy zaczyna się od napływu Na⁺ przez kanały zależne od napięcia (blokują je fenytoina, karbamazepina, '
          'okskarbazepina, lamotrygina, a lakozamid nasila ich wolną inaktywację). Depolaryzacja otwiera kanały Ca²⁺ wysokiego napięcia '
          '(gabapentyna i pregabalina wiążą podjednostkę α₂δ), Ca²⁺ uwalnia glutaminian z pęcherzyków (lewetyracetam i briwaracetam wiążą SV2A), '
          'a glutaminian pobudza receptory AMPA (perampanel, topiramat) i NMDA (felbamat blokuje miejsce glicynowe). '
          'We wzgórzu kanały Ca²⁺ typu T napędzają pętlę wzgórze–kora w napadach nieświadomości; blokują je etosuksymid, walproinian i zonisamid.')
    # wzgórze
    d.zone(14, 10, 250, 262, 'NEURON WZGÓRZA')
    p1 = pill(d, 28, 40, 'etosuksymid', leki='etosuksymid')
    p2 = pill(d, 28, 72, 'walproinian, zonisamid', leki='walproinian;zonisamid')
    d.block(0, 0, 0, 0, path=f'M{p1[0] + p1[2]},52 L214,52 L214,124')
    d.line(p2[0] + p2[2], 84, 214, 84, 'lb')
    d.box(40, 126, 200, 44, ['kanał Ca²⁺ typu T', 'aktywny po hiperpolaryzacji'], 'en')
    d.arrow(140, 170, 140, 204)
    d.box(40, 206, 200, 44, ['pętla wzgórze–kora', 'napady nieświadomości'], 'pr')
    # zakończenie pobudzające
    d.zone(280, 10, 506, 282, 'ZAKOŃCZENIE POBUDZAJĄCE')
    d.box(320, 44, 220, 44, ['kanał Na⁺ zależny od napięcia', 'lek wiąże stan inaktywowany'], 'en')
    d.arrow(430, 88, 430, 124, 'depolaryzacja', lx=422, ly=110, anchor='end')
    d.box(320, 126, 220, 44, ['kanał Ca²⁺ wysokiego napięcia', 'podjednostka α₂δ'], 'en')
    d.arrow(430, 170, 430, 206, 'napływ Ca²⁺', lx=422, ly=192, anchor='end')
    d.box(320, 208, 220, 44, ['pęcherzyk z glutaminianem', 'białko SV2A'], 'en')
    d.membrane(290, 292, 776, 292)
    d.arrow(430, 252, 430, 308, 'egzocytoza', lx=422, ly=280, anchor='end')
    d.box(370, 310, 120, 28, ['glutaminian'], 'pr')
    d.path('M430,338 L430,352 M360,352 L500,352', arrow=False)
    d.arrow(360, 352, 360, 376)
    d.arrow(500, 352, 500, 376)
    d.membrane(290, 400, 576, 400)
    d.box(300, 378, 120, 44, ['AMPA', 'napływ Na⁺'], 'en')
    d.box(440, 378, 120, 44, ['NMDA', 'miejsce glicynowe'], 'en')
    d.arrow(360, 422, 360, 456)
    d.arrow(500, 422, 500, 456)
    d.box(300, 458, 260, 44, ['depolaryzacja, napływ Na⁺ i Ca²⁺', 'synchronizacja wyładowań = napad'], 'pr')
    # leki na kanał Na+
    a = pill(d, 590, 20, 'fenytoina, karbamazepina', leki='fenytoina;karbamazepina')
    b = pill(d, 590, 54, 'okskarbazepina, lamotrygina', leki='okskarbazepina;lamotrygina')
    c = pill(d, 590, 88, 'lakozamid (wolna inaktywacja)', leki='lakozamid')
    d.line(590, 32, 566, 32, 'lb')
    d.line(566, 32, 566, 100, 'lb')
    d.line(590, 100, 566, 100, 'lb')
    d.block(590, 66, 542, 66)
    pill(d, 590, 136, 'gabapentyna, pregabalina', leki='gabapentyna;pregabalina')
    d.block(590, 148, 542, 148)
    pill(d, 590, 218, 'lewetyracetam, briwaracetam', leki='lewetyracetam;briwaracetam')
    d.block(590, 230, 542, 230)
    pill(d, 590, 378, 'felbamat (miejsce glicynowe)', leki='felbamat')
    d.block(590, 390, 562, 390)
    pp = pill(d, 110, 380, 'perampanel, topiramat', leki='perampanel;topiramat')
    d.block(pp[0] + pp[2], 392, 298, 392)
    d.lines(24, 524, ['Mechanizm mieszany: walproinian (Na⁺, Ca²⁺ T, GABA), topiramat (Na⁺, AMPA/kainian, GABA-A), zonisamid (Na⁺, Ca²⁺ T);',
                      'kanały Ca²⁺ wysokiego napięcia blokują też m.in. lamotrygina, lewetyracetam, fenobarbital. Leki GABA-ergiczne – osobna rycina.'])
    reg(d, 'rycina_padaczka_cele.svg', 'rycina', 'Cele leków przeciwpadaczkowych w synapsie pobudzającej i we wzgórzu',
        'Punkty uchwytu leków przeciwpadaczkowych po stronie pobudzenia: kanały Na⁺, kanały Ca²⁺ (typu T i wysokiego napięcia), SV2A, receptory AMPA i NMDA',
        '## Padaczka: skąd napad i jak go zatrzymać [B] (s. 267–270)',
        ['etosuksymid', 'walproinian', 'zonisamid', 'fenytoina', 'karbamazepina', 'okskarbazepina', 'lamotrygina', 'lakozamid',
         'gabapentyna', 'pregabalina', 'lewetyracetam', 'briwaracetam', 'felbamat', 'perampanel', 'topiramat'],
        ['kanał Ca²⁺ typu T', 'kanał Na⁺ zależny od napięcia', 'kanał Ca²⁺ wysokiego napięcia (α₂δ)', 'SV2A', 'AMPA', 'NMDA (miejsce glicynowe)'])


# ------------------------------------------------------------------ 2. synapsa GABA w padaczce
def fig_gaba():
    d = D(800, 566, 'Synapsa GABA-ergiczna: leki przeciwpadaczkowe',
          'GABA powstaje z glutaminianu dzięki dekarboksylazie kwasu glutaminowego (aktywność zwiększa walproinian, a według podręcznika także pregabalina), '
          'jest uwalniany do szczeliny (według podręcznika gabapentyna zwiększa uwalnianie; główny mechanizm obu leków to wiązanie podjednostki α₂δ kanałów Ca²⁺) i otwiera kanał chlorkowy receptora GABA-A, '
          'na który działają benzodiazepiny, fenobarbital, topiramat, cenobamat i ganaksolon. '
          'GABA wraca do komórek przez transporter GAT-1 (blokują go tiagabina i styrypentol) i jest rozkładany przez transaminazę GABA '
          '(hamują ją wigabatryna – nieodwracalnie, walproinian i styrypentol).')
    d.zone(14, 10, 516, 270, 'NEURON GABA-ERGICZNY (HAMUJĄCY)')
    d.box(110, 44, 120, 34, ['glutaminian'])
    d.arrow(170, 78, 170, 112)
    d.box(100, 114, 140, 44, ['dekarboksylaza', 'kwasu glutaminowego'], 'en')
    d.arrow(170, 158, 170, 190)
    d.box(110, 192, 120, 34, ['GABA'], 'pr')
    d.membrane(24, 280, 530, 280)
    d.arrow(170, 226, 170, 328)
    d.box(385, 256, 140, 48, ['GAT-1', 'wychwyt (neuron, glej)'], 'en')
    d.box(390, 160, 130, 44, ['transaminaza GABA', 'rozkład GABA'], 'en')
    d.arrow(455, 256, 455, 206)
    d.box(105, 330, 130, 30, ['GABA w szczelinie'], 'pr')
    d.path('M235,345 L455,345 L455,306')
    # receptor
    d.membrane(24, 410, 290, 410)
    d.arrow(170, 360, 170, 382)
    d.box(70, 384, 200, 52, ['receptor GABA-A', 'kanał Cl⁻'], 'en')
    d.arrow(170, 436, 170, 470)
    d.box(60, 472, 220, 44, ['napływ Cl⁻ → hiperpolaryzacja', 'neuron trudniej pobudzić'], 'pr')
    d.text(300, 488, 'NEURON POSTSYNAPTYCZNY', 'tz')
    d.lines(20, 538, ['* Wg podręcznika (słabo udokumentowane). Główny mechanizm gabapentyny i pregabaliny to wiązanie',
                      '  podjednostki α₂δ kanałów Ca²⁺ wysokiego napięcia (rycina z celami leków po stronie pobudzenia).'])
    # leki
    p = pill(d, 270, 124, 'walproinian, pregabalina*', leki='walproinian;pregabalina')
    d.stim(270, 136, 242, 136)
    p = pill(d, 20, 226, 'gabapentyna*', leki='gabapentyna')
    d.stim(p[0] + p[2], 238, 168, 238)
    pill(d, 560, 160, 'wigabatryna, walproinian', leki='wigabatryna;walproinian')
    pill(d, 560, 194, 'styrypentol', leki='styrypentol')
    d.block(0, 0, 0, 0, path='M560,172 L540,172 L540,182 L522,182')
    d.path('M560,206 L540,206 L540,182', arrow=False, cls='lb')
    d.text(560, 236, 'wigabatryna – nieodwracalnie')
    pill(d, 560, 280, 'tiagabina, styrypentol', leki='tiagabina;styrypentol')
    d.block(560, 292, 527, 292)
    pill(d, 300, 380, 'benzodiazepiny, fenobarbital', leki='benzodiazepiny;fenobarbital')
    d.stim(300, 392, 272, 392)
    pill(d, 300, 414, 'topiramat, cenobamat, ganaksolon', leki='topiramat;cenobamat;ganaksolon')
    d.stim(300, 426, 272, 426)
    reg(d, 'rycina_synapsa_gaba_padaczka.svg', 'rycina', 'Synapsa GABA-ergiczna: leki przeciwpadaczkowe',
        'Synapsa GABA-ergiczna: synteza, uwalnianie, receptor GABA-A, wychwyt i rozkład GABA z miejscami działania leków przeciwpadaczkowych',
        '## Leki GABA-ergiczne i leki hamujące glutaminian (s. 276–277)',
        ['walproinian', 'pregabalina', 'gabapentyna', 'wigabatryna', 'styrypentol', 'tiagabina', 'benzodiazepiny', 'fenobarbital',
         'topiramat', 'cenobamat', 'ganaksolon'],
        ['dekarboksylaza kwasu glutaminowego', 'receptor GABA-A', 'GAT-1', 'transaminaza GABA'])


# ------------------------------------------------------------------ 3. lewodopa
def fig_lewodopa():
    d = D(800, 610, 'Droga lewodopy z jelita do synapsy i miejsca działania leków przeciwparkinsonowskich',
          'Lewodopa wchłania się w jelicie transporterem aminokwasów obojętnych (konkuruje z białkiem posiłku). We krwi rozkładają ją '
          'obwodowa dekarboksylaza DOPA (hamują karbidopa i benserazyd) do dopaminy, która nie wchodzi do mózgu i daje nudności oraz hipotonię, '
          'oraz COMT do 3-O-metylodopy (hamują entakapon, opikapon i tolkapon, który działa też w mózgu). Przez barierę krew–mózg przechodzi transporterem LAT1, '
          'w mózgu dekarboksylaza zamienia ją w dopaminę, którą rozkłada MAO-B (selegilina, rasagilina, safinamid). '
          'Agoniści (pramipeksol, ropinirol, rotygotyna, apomorfina, bromokryptyna) pobudzają receptory D₂ bezpośrednio, '
          'a amantadyna zwiększa uwalnianie dopaminy i blokuje receptory NMDA.')
    d.zone(14, 10, 170, 230, 'JELITO')
    d.box(26, 52, 146, 34, ['lewodopa p.o.'])
    d.arrow(99, 86, 99, 122)
    d.box(26, 124, 146, 48, ['transporter', 'aminokwasów obojętnych'], 'en')
    d.lines(26, 196, ['konkuruje z aminokwasami', 'z białka posiłku'])
    d.zone(196, 10, 590, 230, 'KREW (OBWÓD)')
    d.arrow(172, 148, 228, 148)
    d.box(230, 128, 130, 40, ['lewodopa'])
    d.path('M295,128 L295,92 L398,92')
    d.box(400, 72, 150, 40, ['dekarboksylaza DOPA', 'obwodowa'], 'en')
    d.arrow(550, 92, 598, 92)
    d.box(600, 72, 176, 40, ['dopamina na obwodzie', 'nudności, hipotonia'], 'pr')
    d.arrow(360, 148, 398, 148)
    d.box(400, 128, 150, 40, ['COMT'], 'en')
    d.arrow(550, 148, 598, 148)
    d.box(600, 128, 176, 40, ['3-O-metylodopa'], 'pr')
    pill(d, 398, 18, 'karbidopa, benserazyd', leki='karbidopa;benserazyd')
    d.block(475, 42, 475, 70)
    d.text(562, 35, 'nie przechodzą do mózgu')
    pill(d, 340, 196, 'entakapon, opikapon', leki='entakapon;opikapon')
    d.block(420, 196, 420, 170)
    pill(d, 494, 196, 'tolkapon', leki='tolkapon')
    d.block(530, 196, 530, 170)
    d.text(574, 212, 'działa też w mózgu')
    # bariera krew-mózg
    d.membrane(14, 262, 786, 262)
    d.arrow(295, 168, 295, 236)
    d.box(220, 238, 150, 48, ['LAT1', 'transporter aminokwasów'], 'en')
    d.text(388, 282, 'BARIERA KREW–MÓZG', 'tz')
    # mózg
    d.zone(14, 296, 772, 300, 'MÓZG (PRĄŻKOWIE)')
    d.arrow(295, 286, 295, 314)
    d.box(230, 316, 130, 40, ['lewodopa'])
    d.arrow(295, 356, 295, 388)
    d.box(215, 390, 160, 44, ['dekarboksylaza DOPA', 'w neuronach'], 'en')
    d.arrow(295, 434, 295, 464)
    d.box(230, 466, 130, 40, ['dopamina'], 'pr')
    d.arrow(230, 486, 182, 486)
    d.box(40, 466, 140, 40, ['MAO-B', 'rozkład dopaminy'], 'en')
    d.arrow(360, 486, 428, 486)
    d.box(430, 466, 150, 40, ['receptory D₂, D₃', 'prążkowie'], 'en')
    d.arrow(580, 486, 618, 486)
    d.box(620, 466, 156, 40, ['↓ hipokinezy', 'i sztywności'], 'pr')
    d.box(596, 390, 180, 44, ['receptor NMDA', 'blokada → ↓ uwalniania ACh'], 'en')
    p = pill(d, 470, 400, 'amantadyna', leki='amantadyna')
    d.block(p[0] + p[2], 412, 594, 412)
    d.stim(0, 0, 0, 0, path='M490,424 L490,448 L340,448 L340,464')
    d.text(498, 442, '↑ uwalniania DA')
    pill(d, 24, 530, 'selegilina, rasagilina, safinamid', leki='selegilina;rasagilina;safinamid')
    d.block(110, 530, 110, 508)
    pill(d, 290, 530, 'pramipeksol, ropinirol, rotygotyna', leki='pramipeksol;ropinirol;rotygotyna')
    d.stim(470, 530, 470, 508)
    pill(d, 560, 530, 'apomorfina, bromokryptyna', leki='apomorfina;bromokryptyna')
    d.stim(570, 530, 570, 508)
    d.text(290, 574, 'agoniści receptorów dopaminowych – działają bez dekarboksylazy')
    reg(d, 'rycina_lewodopa.svg', 'rycina', 'Droga lewodopy z jelita do synapsy i miejsca działania leków przeciwparkinsonowskich',
        'Droga lewodopy z jelita do prążkowia i miejsca działania inhibitorów dekarboksylazy, COMT i MAO-B, agonistów dopaminy oraz amantadyny',
        '## Choroba Parkinsona I: lewodopa i dopamina [B] (s. 301–302)',
        ['karbidopa', 'benserazyd', 'entakapon', 'opikapon', 'tolkapon', 'selegilina', 'rasagilina', 'safinamid', 'pramipeksol',
         'ropinirol', 'rotygotyna', 'apomorfina', 'bromokryptyna', 'amantadyna'],
        ['transporter aminokwasów obojętnych', 'dekarboksylaza DOPA (obwodowa)', 'COMT', 'LAT1', 'dekarboksylaza DOPA (mózg)', 'MAO-B',
         'D₂', 'D₃', 'NMDA'])


# ------------------------------------------------------------------ 4. Alzheimer
def fig_alzheimer():
    d = D(800, 512, 'Choroba Alzheimera: punkty działania leków',
          'W synapsie cholinergicznej acetylocholinę rozkłada acetylocholinesteraza; donepezyl, rywastygmina i galantamina ją hamują, '
          'więc acetylocholina dłużej działa na receptory nikotynowe i muskarynowe (galantamina dodatkowo nasila działanie receptorów nikotynowych). '
          'Nadmiar glutaminianu z uszkodzonych neuronów stale pobudza receptory NMDA, co przez napływ Ca²⁺ zabija neurony; memantyna blokuje NMDA niekompetycyjnie i zależnie od potencjału. '
          'Białko APP cięte przez sekretazy daje fragmenty amyloidu β, które tworzą oligomery i blaszki; przeciwciała lekanemab i donanemab usuwają amyloid.')
    # cholinergiczna
    d.zone(14, 10, 380, 330, 'SYNAPSA CHOLINERGICZNA')
    d.box(60, 46, 130, 34, ['acetylocholina'], 'pr')
    d.membrane(24, 120, 384, 120)
    d.arrow(125, 80, 125, 158, 'uwolnienie', lx=133, ly=104)
    d.box(60, 160, 130, 30, ['ACh w szczelinie'], 'pr')
    d.arrow(190, 175, 268, 175)
    d.box(270, 150, 110, 50, ['AChE', '→ cholina + octan'], 'en')
    d.path('M125,190 L125,210 M95,210 L225,210', arrow=False)
    d.arrow(95, 210, 95, 236)
    d.arrow(225, 210, 225, 236)
    d.membrane(24, 260, 384, 260)
    d.box(40, 238, 110, 44, ['nikotynowe (N)'], 'en')
    d.box(170, 238, 110, 44, ['muskarynowe (M)'], 'en')
    pill(d, 30, 310, 'galantamina', leki='galantamina')
    d.stim(80, 310, 80, 284)
    pill(d, 140, 310, 'donepezyl, rywastygmina, galantamina', leki='donepezyl;rywastygmina;galantamina')
    d.block(330, 310, 330, 202)
    # glutaminianowa
    d.zone(406, 10, 380, 330, 'SYNAPSA GLUTAMINIANOWA')
    d.box(446, 46, 220, 40, ['nadmiar glutaminianu', 'uszkodzone, ginące neurony'])
    d.membrane(416, 120, 776, 120)
    d.arrow(556, 86, 556, 138)
    d.membrane(416, 162, 650, 162)
    d.box(476, 140, 160, 44, ['receptor NMDA', 'kanał Ca²⁺'], 'en')
    d.arrow(556, 184, 556, 228)
    d.box(446, 230, 220, 44, ['↑ Ca²⁺ → ekscytotoksyczność', 'śmierć neuronów'], 'pr')
    pill(d, 676, 160, 'memantyna', leki='memantyna')
    d.block(676, 172, 638, 172)
    d.lines(420, 296, ['memantyna: niekompetycyjny antagonista zależny', 'od potencjału – blokuje stałe pobudzenie, a krótki',
                       'fizjologiczny sygnał przepuszcza (spoza podręcznika)'])
    # amyloid
    d.zone(14, 352, 772, 150, 'AMYLOID β')
    d.box(30, 392, 110, 40, ['APP', 'białko prekursorowe'])
    d.arrow(140, 412, 188, 412)
    d.box(190, 392, 100, 40, ['sekretazy'], 'en')
    d.arrow(290, 412, 338, 412)
    d.box(340, 392, 120, 40, ['fragmenty Aβ'])
    d.arrow(460, 412, 498, 412)
    d.box(500, 392, 140, 40, ['oligomery → blaszki'], 'pr')
    d.arrow(640, 412, 668, 412)
    d.box(670, 392, 110, 40, ['degeneracja', 'neuronów'], 'pr')
    pill(d, 496, 456, 'lekanemab, donanemab', leki='lekanemab;donanemab')
    d.block(570, 456, 570, 434)
    d.text(652, 472, 'usuwają amyloid')
    d.lines(30, 470, ['przeciwciała anty-Aβ (adukanumab wycofany);', 'DN: obrzęk mózgu, krwawienia (ARIA)'])
    reg(d, 'rycina_alzheimer.svg', 'rycina', 'Choroba Alzheimera: punkty działania leków',
        'Choroba Alzheimera: inhibitory acetylocholinesterazy, memantyna na receptorze NMDA i przeciwciała przeciw amyloidowi β',
        '## Otępienie: choroba Alzheimera i leki prokognitywne [B] (s. 299–301)',
        ['donepezyl', 'rywastygmina', 'galantamina', 'memantyna', 'lekanemab', 'donanemab'],
        ['acetylocholinesteraza', 'receptory nikotynowe', 'receptory muskarynowe', 'NMDA', 'sekretazy', 'amyloid β'])


# ------------------------------------------------------------------ 5. stwardnienie rozsiane
def fig_sm():
    d = D(800, 462, 'Stwardnienie rozsiane: droga limfocytów do mieliny i miejsca działania leków',
          'Autoreaktywne limfocyty T i B aktywują się i dzielą w węźle chłonnym (teryflunomid hamuje dehydrogenazę dihydroorotanową, '
          'alemtuzumab niszczy limfocyty z CD52), wychodzą do krwi dzięki receptorowi S1P (fingolimod, siponimod, ozanimod i ponesimod zatrzymują je w węzłach), '
          'przyklejają się do śródbłonka przez integrynę α4 (blokuje ją natalizumab) i przechodzą do OUN, gdzie niszczą mielinę. '
          'Okrelizumab i ublituksymab usuwają limfocyty B z CD20. Famprydyna blokuje odsłonięte kanały K⁺ w aksonach bez mieliny i poprawia przewodzenie.')
    d.zone(14, 10, 772, 140, 'WĘZEŁ CHŁONNY')
    d.box(30, 44, 170, 44, ['limfocyty T i B', 'autoreaktywne'])
    d.arrow(200, 66, 238, 66)
    d.box(240, 44, 190, 44, ['DHODH', 'pirymidyny → proliferacja'], 'en')
    d.arrow(430, 66, 468, 66)
    d.box(470, 44, 170, 44, ['receptor S1P', 'wyjście z węzła'], 'en')
    pill(d, 40, 112, 'alemtuzumab (CD52)', leki='alemtuzumab')
    d.block(110, 112, 110, 90)
    pill(d, 286, 112, 'teryflunomid', leki='teryflunomid')
    d.block(335, 112, 335, 90)
    pill(d, 410, 112, 'fingolimod, siponimod, ozanimod, ponesimod', leki='fingolimod;siponimod;ozanimod;ponesimod')
    d.block(555, 112, 555, 90)
    d.zone(14, 162, 772, 140, 'KREW')
    d.path('M640,66 L730,66 L730,194')
    d.box(650, 196, 130, 44, ['limfocyty we krwi'])
    d.arrow(650, 218, 592, 218)
    d.box(400, 196, 190, 44, ['integryna α4', 'adhezja do śródbłonka'], 'en')
    d.arrow(400, 218, 332, 218)
    d.box(130, 196, 200, 44, ['przejście przez barierę', 'krew–mózg do OUN'])
    pill(d, 450, 262, 'natalizumab', leki='natalizumab')
    d.block(495, 262, 495, 242)
    pill(d, 560, 262, 'okrelizumab, ublituksymab (CD20)', leki='okrelizumab;ublituksymab')
    d.block(715, 262, 715, 242)
    d.zone(14, 314, 772, 140, 'OUN')
    d.arrow(230, 240, 230, 346)
    d.box(130, 348, 200, 44, ['atak na mielinę'])
    d.arrow(330, 370, 378, 370)
    d.box(380, 348, 200, 44, ['demielinizacja', 'rozpad aksonów'], 'pr')
    d.arrow(580, 370, 608, 370)
    d.box(610, 348, 170, 44, ['odsłonięte kanały K⁺', 'gorsze przewodzenie'], 'en')
    pill(d, 652, 414, 'famprydyna', leki='famprydyna')
    d.block(695, 414, 695, 394)
    d.text(30, 432, 'immunomodulacja bez blokady drogi: interferon β, octan glatyrameru, dimetylofumaran')
    reg(d, 'rycina_sm_limfocyty.svg', 'rycina', 'Stwardnienie rozsiane: droga limfocytów do mieliny i miejsca działania leków',
        'Stwardnienie rozsiane: droga autoreaktywnych limfocytów z węzła chłonnego do mieliny i miejsca, w których przecinają ją leki',
        '## Stwardnienie rozsiane [B] (s. 305–307)',
        ['alemtuzumab', 'teryflunomid', 'fingolimod', 'siponimod', 'ozanimod', 'ponesimod', 'natalizumab', 'okrelizumab',
         'ublituksymab', 'famprydyna'],
        ['CD52', 'dehydrogenaza dihydroorotanowa', 'receptor S1P', 'integryna α4', 'CD20', 'kanały K⁺'])


if __name__ == '__main__':
    only = sys.argv[1:]
    figs = [fig_padaczka, fig_gaba, fig_lewodopa, fig_alzheimer, fig_sm]
    for f in figs:
        if not only or f.__name__ in only:
            f()
    if not only:
        os.makedirs(os.path.dirname(MANIFEST), exist_ok=True)
        with open(MANIFEST, 'w', encoding='utf-8') as fh:
            for m in META:
                fh.write(json.dumps(m, ensure_ascii=False) + '\n')
        print('manifest', MANIFEST, len(META))
