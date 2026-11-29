"""Ryciny W05: krew, płytki, krzepnięcie. Uruchom: python3 /home/claude/w/src/W05.py"""
import sys, shutil
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D

OUT = '/home/claude/w/notatki/W05'
SCH = '/home/claude/w/schematy'


# ---------------------------------------------------------------- kaskada krzepnięcia
def krzepniecie():
    d = D(800, 610, 'Kaskada krzepnięcia i punkty działania leków przeciwkrzepliwych',
          'Czynnik tkankowy z VIIa (tor zewnątrzpochodny) oraz XIa (tor wewnątrzpochodny) aktywują IX; tenaza (IXa + VIIIa) '
          'i TF–VIIa aktywują X; protrombinaza (Xa + Va) zamienia protrombinę w trombinę, która z fibrynogenu tworzy fibrynę '
          'sieciowaną przez XIIIa i aktywuje płytki przez PAR-1. Antytrombina hamuje Xa i trombinę; heparyna niefrakcjonowana, '
          'LMWH i fondaparynuks działają przez antytrombinę (kolejno IIa i Xa, głównie Xa, tylko Xa). Rywaroksaban, apiksaban '
          'i edoksaban hamują bezpośrednio Xa, dabigatran, biwalirudyna i argatroban trombinę, a warfaryna i acenokumarol '
          'hamują VKORC w wątrobie, przez co nie powstają czynniki II, VII, IX i X.')
    # tor zewnątrzpochodny
    d.box(24, 40, 200, 44, ['czynnik tkankowy (TF)', 'odsłonięty po uszkodzeniu naczynia'])
    d.arrow(124, 84, 124, 118, '+ VIIa')
    d.box(24, 120, 200, 44, ['TF–VIIa', 'tor zewnątrzpochodny'], 'en')
    # tor wewnątrzpochodny
    d.box(576, 40, 200, 44, ['XIIa → XIa', 'tor wewnątrzpochodny'], 'en')
    d.path('M676,84 L676,142 L502,142')
    d.text(590, 135, 'IX → IXa', 'ts', 'middle')
    # tenaza, protrombinaza
    d.box(300, 120, 200, 44, ['tenaza: IXa + VIIIa', 'na błonie płytki'], 'en')
    d.arrow(224, 142, 298, 142)
    d.text(261, 135, 'IX → IXa', 'ts', 'middle')
    d.arrow(400, 164, 400, 204, 'X → Xa')
    d.box(300, 206, 200, 52, ['protrombinaza: Xa + Va', 'fosfolipidy płytki, Ca²⁺'], 'en')
    d.path('M124,164 L124,224 L298,224')
    d.text(132, 198, 'X → Xa')
    # trombina
    d.arrow(400, 258, 400, 324, 'II → IIa', lx=408, ly=294)
    d.box(300, 326, 200, 56, ['trombina (IIa)', 'z protrombiny (II)'], 'pr')
    d.arrow(400, 382, 400, 438)
    d.text(392, 414, 'fibrynogen → fibryna', 'ts', 'end')
    d.box(300, 440, 200, 40, ['fibryna'], 'pr')
    d.arrow(400, 480, 400, 528)
    d.text(392, 508, 'XIIIa + Ca²⁺ (sieciowanie)', 'ts', 'end')
    d.box(300, 530, 200, 48, ['usieciowana fibryna', 'stabilny skrzep'], 'pr')
    # trombina -> płytki
    d.path('M480,382 L480,420 L538,420')
    d.box(540, 400, 236, 40, ['aktywacja płytek (PAR-1)'], 'pr')
    # antytrombina
    d.box(24, 296, 236, 48, ['antytrombina (AT)', 'naturalny inhibitor Xa i IIa'], 'en')
    d.path('M200,296 L200,250 L298,250', cls='ld')
    d.text(208, 276, '(−)', 'ts')
    d.path('M260,336 L298,336', cls='ld')
    d.text(279, 329, '(−)', 'ts', 'middle')
    # heparyny przez AT
    d.drug(24, 372, 'heparyna niefrakcjonowana', leki='heparyna niefrakcjonowana')
    d.text(24, 410, 'IIa = Xa · antidotum: protamina')
    d.drug(24, 424, 'enoksaparyna i inne LMWH', leki='enoksaparyna;LMWH')
    d.text(24, 462, 'głównie Xa')
    d.drug(24, 476, 'fondaparynuks', leki='fondaparynuks')
    d.text(24, 514, 'tylko Xa · bez antidotum')
    d.line(204, 384, 250, 384, 'lb')
    d.line(197, 436, 250, 436, 'lb')
    d.line(128, 488, 250, 488, 'lb')
    d.stim(0, 0, 0, 0, path='M250,488 L250,346')
    # bezpośrednie inhibitory Xa
    d.text(536, 196, 'antidotum: andeksanet α')
    d.drug(536, 204, 'rywaroksaban, apiksaban', leki='rywaroksaban;apiksaban')
    d.drug(536, 234, 'edoksaban', leki='edoksaban')
    d.block(536, 216, 502, 216)
    d.block(536, 246, 502, 246)
    # bezpośrednie inhibitory trombiny
    d.drug(536, 330, 'dabigatran', leki='dabigatran')
    d.text(628, 346, 'antidotum: idarucyzumab')
    d.drug(536, 360, 'biwalirudyna, argatroban', leki='biwalirudyna;argatroban')
    d.block(536, 342, 502, 342)
    d.block(536, 372, 502, 372)
    # wątroba: VKA
    d.zone(532, 456, 256, 146, 'WĄTROBA')
    d.box(548, 484, 224, 58, ['VKORC (cykl witaminy K)', 'γ-karboksylacja II, VII, IX, X', '(+ białko C i S)'], 'en')
    d.drug(576, 556, 'warfaryna, acenokumarol', leki='warfaryna;acenokumarol')
    d.block(660, 556, 660, 544)
    d.text(548, 594, 'antidotum: witamina K, PCC, FFP')
    return d


# ---------------------------------------------------------------- płytka krwi
def plytka():
    d = D(800, 534, 'Aktywacja płytki krwi i punkty działania leków przeciwpłytkowych',
          'Kolagen i czynnik von Willebranda (GPVI, GPIa, GPIb-IX-V), TXA₂ wytwarzany przez COX-1 aktywowanych płytek (receptor TP) i trombina (PAR-1) aktywują płytkę; '
          'ADP przez P2Y₁₂ (Gi) obniża cAMP, a PGI₂ przez receptor IP (Gs) go podnosi; cAMP hamuje aktywację, a rozkłada go fosfodiesteraza. '
          'Aktywowana płytka wystawia GP IIb/IIIa, który przez fibrynogen spina płytki w agregat. Kaplacyzumab blokuje vWF, kwas '
          'acetylosalicylowy COX-1, worapaksar PAR-1, tienopirydyny, tykagrelor i kangrelor P2Y₁₂, dipirydamol i cylostazol PDE, '
          'abcyksymab, eptyfibatyd i tyrofiban GP IIb/IIIa, a epoprostenol, iloprost i treprostynil pobudzają receptor IP.')
    d.zone(302, 8, 490, 518, None)
    d.text(316, 28, 'PŁYTKA KRWI', 'tz')
    d.membrane(302, 8, 302, 526)
    # R1 adhezja
    d.box(16, 30, 120, 44, ['kolagen', 'vWF'])
    d.arrow(136, 52, 176, 52)
    d.box(178, 30, 120, 44, ['GPVI, GPIa', 'GPIb-IX-V'], 'en')
    d.drug(16, 84, 'kaplacyzumab', leki='kaplacyzumab')
    d.block(60, 84, 60, 76)
    # R2 TXA2
    d.box(16, 116, 120, 72, ['COX-1', 'aktywowanych płytek', 'kwas arachidonowy', '→ TXA₂'], 'en')
    d.arrow(136, 152, 176, 152, 'TXA₂')
    d.box(178, 134, 120, 36, ['TP'], 'en')
    d.drug(16, 200, 'kwas acetylosalicylowy', leki='kwas acetylosalicylowy')
    d.block(76, 200, 76, 190)
    d.text(186, 216, 'nieodwracalnie')
    # R3 trombina
    d.box(16, 236, 120, 36, ['trombina'])
    d.arrow(136, 254, 176, 254)
    d.box(178, 236, 120, 36, ['PAR-1'], 'en')
    d.drug(190, 286, 'worapaksar', leki='worapaksar')
    d.block(238, 286, 238, 274)
    # R4 ADP
    d.box(16, 330, 120, 36, ['ADP'])
    d.arrow(136, 348, 176, 348)
    d.box(178, 330, 120, 36, ['P2Y₁₂ (Gi)'], 'en')
    d.drug(16, 378, 'klopidogrel, prasugrel, tyklopidyna', leki='klopidogrel;prasugrel;tyklopidyna')
    d.drug(16, 410, 'tykagrelor, kangrelor', leki='tykagrelor;kangrelor')
    d.line(259, 390, 280, 390, 'lb')
    d.line(170, 422, 280, 422, 'lb')
    d.block(0, 0, 0, 0, path='M280,422 L280,368')
    # R5 PGI2
    d.box(16, 452, 120, 36, ['PGI₂ (śródbłonek)'])
    d.arrow(136, 470, 176, 470)
    d.box(178, 452, 120, 36, ['IP (Gs)'], 'en')
    d.drug(16, 502, 'epoprostenol, iloprost, treprostynil', leki='epoprostenol;iloprost;treprostynil')
    d.stim(238, 502, 238, 490)
    # wnętrze: aktywacja
    d.box(400, 124, 200, 56, ['aktywacja płytki', 'zmiana kształtu', 'uwalnia ADP, wytwarza TXA₂'], 'pr')
    d.path('M298,52 L500,52 L500,122')
    d.arrow(298, 152, 398, 152)
    d.path('M298,254 L450,254 L450,182')
    # GP IIb/IIIa -> agregacja
    d.box(630, 128, 150, 48, ['GP IIb/IIIa', 'aktywna integryna'], 'en')
    d.arrow(600, 152, 628, 152)
    d.drug(544, 76, 'abcyksymab, eptyfibatyd, tyrofiban', leki='abcyksymab;eptyfibatyd;tyrofiban')
    d.block(705, 100, 705, 126)
    d.arrow(705, 176, 705, 232)
    d.text(697, 208, 'fibrynogen spina płytki', 'ts', 'end')
    d.box(620, 234, 170, 48, ['agregacja', 'czop płytkowy'], 'pr')
    # cAMP
    d.box(400, 380, 160, 44, ['cAMP', 'hamulec płytki'], 'pr')
    d.path('M298,348 L440,348 L440,378', cls='ld')
    d.text(448, 368, 'Gi: ↓cAMP')
    d.path('M298,470 L440,470 L440,426')
    d.text(448, 452, 'Gs: ↑cAMP')
    d.path('M520,380 L520,182', cls='ld')
    d.text(528, 330, '(−) hamuje aktywację')
    d.box(620, 380, 150, 44, ['PDE', 'cAMP → AMP'], 'en')
    d.arrow(560, 402, 618, 402)
    d.drug(612, 446, 'dipirydamol, cylostazol', leki='dipirydamol;cylostazol')
    d.block(695, 446, 695, 426)
    return d


# ---------------------------------------------------------------- cykl witaminy K
def cykl_k():
    d = D(800, 410, 'Cykl witaminy K i miejsce działania antagonistów witaminy K',
          'W wątrobie zredukowana witamina K (hydrochinon, KH₂) jest kofaktorem γ-glutamylokarboksylazy, która zamienia reszty Glu '
          'w czynnikach II, VII, IX, X oraz białkach C i S w reszty Gla wiążące Ca²⁺; KH₂ utlenia się przy tym do epoksydu. '
          'VKORC1 (reduktaza epoksydu) odtwarza z epoksydu chinon, a chinon do KH₂ redukuje VKORC1 lub inne reduktazy. Warfaryna i acenokumarol '
          'hamują VKORC1, więc powstają czynniki bez Gla; witamina K₁ (fitomenadion) dostarcza chinonu, który inne reduktazy '
          'zamieniają w KH₂ mimo VKA, i dlatego jest antidotum.')
    d.drug(40, 12, 'witamina K₁ (fitomenadion)', leki='witamina K₁;fitomenadion')
    d.text(240, 29, 'antidotum VKA: działa po kilku–kilkunastu godzinach')
    d.zone(24, 52, 768, 350, None)
    d.stim(130, 36, 130, 70)
    d.text(788, 72, 'WĄTROBA', 'tz', 'end')
    # cykl
    d.box(40, 72, 180, 48, ['witamina K (chinon)', 'K₁ z diety lub leku'])
    d.arrow(220, 96, 318, 96)
    d.text(269, 76, 'VKORC1 lub inne', 'ts', 'middle')
    d.text(269, 89, 'reduktazy', 'ts', 'middle')
    d.box(320, 72, 180, 48, ['hydrochinon (KH₂)', 'postać zredukowana'])
    d.arrow(410, 120, 410, 176)
    d.box(320, 178, 180, 60, ['γ-glutamylokarboksylaza', 'Glu → Gla w białkach', 'kofaktor: KH₂'], 'en')
    d.arrow(410, 238, 410, 294, 'KH₂ utlenia się')
    d.box(320, 296, 180, 48, ['epoksyd witaminy K', '(KO)'])
    d.path('M320,320 L130,320 L130,240')
    d.box(40, 178, 180, 60, ['VKORC1', 'reduktaza epoksydu', 'witaminy K'], 'en')
    d.arrow(130, 178, 130, 122)
    d.drug(40, 356, 'warfaryna, acenokumarol', leki='warfaryna;acenokumarol')
    d.block(0, 0, 0, 0, path='M70,356 L70,240')
    # białka
    d.box(560, 172, 220, 48, ['czynniki z resztami Glu', 'II, VII, IX, X, białko C i S'])
    d.arrow(560, 196, 502, 196)
    d.path('M500,222 L530,222 L530,286 L558,286')
    d.box(560, 260, 220, 52, ['czynniki z resztami Gla', 'wiążą Ca²⁺ i fosfolipidy płytki'], 'pr')
    d.lines(560, 334, ['przy VKA: czynniki bez Gla', '→ nie przyłączają się do płytki', '→ krzepnięcie słabnie'])
    return d


# ---------------------------------------------------------------- fibrynoliza
def fibrynoliza():
    d = D(800, 410, 'Fibrynoliza i punkty działania leków fibrynolitycznych i antyfibrynolitycznych',
          'Plazminogen wiąże się z fibryną przez miejsca wiążące lizynę i tam aktywatory (t-PA ze śródbłonka, urokinaza) zamieniają go '
          'w plazminę, która rozkłada usieciowaną fibrynę do produktów degradacji (D-dimery). Fizjologicznie hamują PAI-1 '
          '(aktywatory) i α₂-antyplazmina (plazmina). Fibrynolityki (streptokinaza, urokinaza, alteplaza, reteplaza, tenekteplaza) '
          'działają jako egzogenne aktywatory plazminogenu, a kwas traneksamowy i kwas ε-aminokapronowy, analogi lizyny, blokują '
          'wiązanie plazminogenu z fibryną.')
    d.box(300, 40, 200, 44, ['plazminogen', 'proenzym osocza'])
    d.arrow(400, 84, 400, 138)
    d.box(290, 140, 220, 56, ['aktywacja plazminogenu', 't-PA (śródbłonek), urokinaza', 'najsilniej na fibrynie'], 'en')
    d.arrow(400, 196, 400, 254)
    d.box(300, 256, 200, 44, ['plazmina', 'proteaza serynowa'], 'pr')
    d.arrow(500, 278, 558, 278, 'rozkład')
    d.box(560, 256, 220, 44, ['usieciowana fibryna', 'skrzep'])
    d.arrow(670, 300, 670, 346)
    d.box(560, 348, 220, 44, ['produkty rozkładu fibryny', 'm.in. D-dimery'], 'pr')
    # wiązanie z fibryną + antyfibrynolityki
    d.path('M500,62 L740,62 L740,254')
    d.text(512, 55, 'wiąże się z fibryną (miejsce lizynowe)')
    d.drug(536, 100, 'kwas traneksamowy', leki='kwas traneksamowy')
    d.drug(536, 132, 'kwas ε-aminokapronowy', leki='kwas ε-aminokapronowy')
    d.block(665, 112, 738, 112)
    d.block(690, 144, 738, 144)
    d.lines(536, 176, ['analogi lizyny:', 'antyfibrynolityki'])
    # fibrynolityki
    d.text(24, 82, 'FIBRYNOLITYKI (AKTYWATORY PLAZMINOGENU)', 'tz')
    d.text(24, 106, 'I generacja')
    d.drug(24, 112, 'streptokinaza, urokinaza', w=200, leki='streptokinaza;urokinaza')
    d.text(24, 158, 'II generacja')
    d.drug(24, 164, 'alteplaza', w=200, leki='alteplaza')
    d.text(24, 210, 'III generacja')
    d.drug(24, 216, 'reteplaza, tenekteplaza', w=200, leki='reteplaza;tenekteplaza')
    d.line(224, 124, 270, 124, 'lb')
    d.line(224, 176, 270, 176, 'lb')
    d.line(224, 228, 270, 228, 'lb')
    d.line(270, 124, 270, 228, 'lb')
    d.stim(270, 168, 288, 168)
    # hamulce fizjologiczne
    d.box(24, 266, 170, 36, ['PAI-1'])
    d.path('M194,284 L240,284 L240,246 L320,246 L320,198', cls='ld')
    d.text(248, 240, '(−)')
    d.box(24, 320, 170, 36, ['α₂-antyplazmina'])
    d.path('M194,338 L400,338 L400,302', cls='ld')
    d.text(408, 326, '(−)')
    return d


if __name__ == '__main__':
    which = sys.argv[1:] or ['all']
    figs = {'szlak_krzepniecie.svg': krzepniecie, 'szlak_plytka.svg': plytka, 'rycina_cykl_witaminy_k.svg': cykl_k, 'rycina_fibrynoliza.svg': fibrynoliza}
    for name, fn in figs.items():
        if which != ['all'] and name not in which:
            continue
        p = fn().write(OUT, name)
        if name.startswith('szlak_'):
            shutil.copy(p, SCH)
