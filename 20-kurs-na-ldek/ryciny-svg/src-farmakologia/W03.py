"""Ryciny do notatki W03 (NLPZ, opioidy, RZS, dna). Uruchom: python3 /home/claude/w/src/W03.py"""
import sys, shutil
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D as _D


class D(_D):
    def drug(self, x, y, label, w=None, leki=None, h=24):
        # data-leki = dokładnie nazwy z pigułki (lista ';')
        return super().drug(x, y, label, w, leki=';'.join(t.strip() for t in label.split(',')), h=h)

OUT = '/home/claude/w/notatki/W03'
SCH = '/home/claude/w/schematy'


# ------------------------------------------------------------------ COX-1 vs COX-2
def cox():
    d = D(800, 474, 'COX-1 i COX-2: skąd działania lecznicze i niepożądane NLPZ',
          'Kwas arachidonowy jest przekształcany przez konstytutywną COX-1 (żołądek, płytki) i indukowaną w zapaleniu '
          'COX-2 (ognisko zapalne, podwzgórze, śródbłonek); w nerce działają obie. ASA, indometacyna i ketoprofen '
          'hamują preferencyjnie COX-1, ibuprofen, naproksen i diklofenak podobnie obie, a celekoksyb i etorykoksyb '
          'preferencyjnie lub wybiórczo COX-2. Hamowanie COX-1 uszkadza śluzówkę żołądka i osłabia agregację płytek, '
          'hamowanie obu w nerce zatrzymuje sód i wodę, a hamowanie COX-2 w śródbłonku przy zachowanym TXA₂ z płytek '
          'sprzyja zakrzepicy (koksyby).')
    d.box(300, 20, 200, 34, ['kwas arachidonowy'])
    d.path('M400 54 L400 72 L140 72 L140 98')
    d.path('M400 72 L660 72 L660 98')
    d.box(40, 100, 200, 44, ['COX-1', 'konstytutywna'], 'en')
    d.box(560, 100, 200, 44, ['COX-2', 'indukowana w zapaleniu'], 'en')

    d.text(24, 22, 'preferencyjnie COX-1')
    d.drug(24, 30, 'ASA, indometacyna, ketoprofen', leki='kwas acetylosalicylowy;indometacyna;ketoprofen')
    d.block(60, 54, 60, 98)
    d.text(593, 22, 'preferencyjnie / wybiórczo COX-2')
    d.drug(593, 30, 'celekoksyb, etorykoksyb', leki='celekoksyb;etorykoksyb')
    d.block(740, 54, 740, 98)
    d.text(400, 104, 'podobnie na COX-1 i COX-2', anchor='middle')
    d.drug(288, 110, 'ibuprofen, naproksen, diklofenak', leki='ibuprofen;naproksen;diklofenak')
    d.block(288, 122, 242, 122)
    d.block(512, 122, 558, 122)

    # nerka – obie izoformy
    d.path('M220 144 L220 178 L298 178')
    d.path('M580 144 L580 178 L502 178')
    d.box(300, 156, 200, 44, ['nerka (obie COX)', 'przepływ, filtracja, natriureza'], 'pr')

    # COX-1
    d.line(52, 144, 52, 262)
    d.arrow(52, 208, 74, 208)
    d.arrow(52, 262, 74, 262)
    d.box(76, 186, 170, 44, ['żołądek: PGE₂, PGI₂', 'śluz, HCO₃⁻, przepływ'], 'pr')
    d.box(76, 240, 170, 44, ['płytka: TXA₂', 'agregacja'], 'pr')
    # COX-2
    d.line(748, 144, 748, 316)
    for y in (208, 262, 316):
        d.arrow(748, y, 726, y)
    d.box(554, 186, 170, 44, ['ognisko zapalne: PGE₂', 'ból, obrzęk, przekrwienie'], 'pr')
    d.box(554, 240, 170, 44, ['podwzgórze: PGE₂', 'gorączka'], 'pr')
    d.box(554, 294, 170, 44, ['śródbłonek: PGI₂', 'hamuje agregację płytek'], 'pr')
    d.lines(400, 238, ['hamowanie COX-2 w ognisku', 'zapalnym i w podwzgórzu', '= efekt leczniczy: przeciwbólowy,',
                       'przeciwzapalny, przeciwgorączkowy'], anchor='middle')

    d.zone(14, 356, 772, 108, 'SKUTKI ZAHAMOWANIA – DZIAŁANIA NIEPOŻĄDANE')
    d.box(24, 384, 176, 64, ['żołądek (COX-1)', 'owrzodzenie, krwawienie,', 'perforacja'])
    d.box(216, 384, 176, 64, ['płytka (COX-1)', '↓ TXA₂ → słabsza agregacja,', 'krwawienia'])
    d.box(408, 384, 176, 64, ['nerka (obie COX)', 'zatrzymanie Na⁺ i wody,', 'obrzęki, ↑ RR – każdy NLPZ'])
    d.box(600, 384, 176, 64, ['śródbłonek (COX-2)', '↓ PGI₂ przy zachowanym TXA₂', '→ zakrzepica (koksyby)'])
    d.write(OUT, 'rycina_cox1_cox2.svg')


# ------------------------------------------------------------------ receptor opioidowy
def opioid():
    d = D(800, 552, 'Receptor opioidowy: sygnalizacja i leki',
          'Receptory opioidowe μ, κ i δ są sprzężone z białkiem Gi/o. Podjednostka Gαi hamuje cyklazę adenylanową '
          '(spadek cAMP), a Gβγ zamyka presynaptyczne kanały wapniowe, co zmniejsza uwalnianie glutaminianu i '
          'substancji P, oraz otwiera kanały potasowe w neuronie rogu tylnego, co go hiperpolaryzuje; wynikiem jest '
          'analgezja. Agoniści pełni (morfina, fentanyl, metadon) i częściowi (kodeina, działająca głównie przez morfinę powstałą z udziałem CYP2D6) pobudzają μ, buprenorfina '
          'częściowo pobudza μ i blokuje κ, butorfanol, nalbufina i pentazocyna pobudzają κ i blokują μ, nalokson '
          'i naltrekson blokują wszystkie receptory, a metylnaltrekson i naloksegol tylko obwodowe receptory μ w jelicie.')
    d.zone(14, 10, 772, 296, 'MECHANIZM: RÓG TYLNY RDZENIA')
    d.box(40, 44, 190, 44, ['receptor μ (κ, δ)', 'sprzężony z Gi/o'], 'en')
    d.arrow(230, 66, 278, 66)
    d.box(280, 48, 120, 36, ['białko Gi/o'], 'en')
    d.line(300, 84, 300, 226)
    for y in (122, 174, 226):
        d.arrow(300, y, 318, y)
    d.box(320, 104, 90, 36, ['Gαi'], 'en')
    d.box(320, 156, 90, 36, ['Gβγ'], 'en')
    d.box(320, 208, 90, 36, ['Gβγ'], 'en')
    d.inhib(410, 122, 446, 122, '(−)', lx=420, ly=115)
    d.inhib(410, 174, 446, 174, '(−)', lx=420, ly=167)
    d.arrow(410, 226, 446, 226, '(+)', lx=428, ly=219, anchor='middle')
    d.box(448, 104, 140, 36, ['cyklaza adenylanowa'], 'en')
    d.box(448, 156, 140, 36, ['kanał Ca²⁺', 'zamknięty (presynapt.)'], 'en')
    d.box(448, 208, 140, 36, ['kanał K⁺', 'otwarty (postsynapt.)'], 'en')
    for y in (122, 174, 226):
        d.arrow(588, y, 618, y)
    d.box(620, 104, 140, 36, ['↓ cAMP'], 'pr')
    d.box(620, 156, 140, 36, ['↓ uwalniania', 'glutaminianu, subst. P'], 'pr')
    d.box(620, 208, 140, 36, ['wypływ K⁺', 'hiperpolaryzacja'], 'pr')
    d.arrow(690, 244, 690, 262)
    d.path('M760 174 L772 174 L772 280 L750 280')
    d.box(448, 264, 300, 32, ['↓ przekaźnictwa bólu → analgezja'], 'pr')

    d.box(24, 100, 262, 66, ['receptor μ – efekty', 'analgezja, euforia, depresja oddechowa,',
                             'zwężenie źrenic, zaparcia, uzależnienie'], 'pr')
    d.box(24, 176, 262, 50, ['receptor κ (dynorfiny)', 'analgezja rdzeniowa, dysforia'], 'pr')
    d.box(24, 236, 262, 50, ['receptor δ (enkefaliny)', 'najmniej ważny dla analgezji'], 'pr')

    d.zone(14, 322, 772, 222, 'LEKI A RECEPTORY')

    def tag(x, y, s, w=44):
        d.box(x, y, w, 22, [s], 'en')

    def row(x0, y0, label, lek, leki):
        d.text(x0, y0 + 16, label)
        return d.drug(x0, y0 + 24, lek, leki=leki), y0 + 36

    # kolumna 1
    (x, y, w, h), c = row(24, 346, 'agoniści pełni', 'morfina, fentanyl, metadon', 'morfina;fentanyl;metadon')
    d.stim(x + w, c, 298, c); tag(300, c - 11, 'μ')
    (x, y, w, h), c = row(24, 410, 'agonista częściowy (prolek: CYP2D6 → morfina)', 'kodeina', 'kodeina')
    d.stim(x + w, c, 298, c); tag(300, c - 11, 'μ')
    (x, y, w, h), c = row(24, 474, 'mieszany: częściowy agonista μ, antagonista κ', 'buprenorfina', 'buprenorfina')
    d.stim(0, 0, 0, 0, path=f'M{x + w} {c} L270 {c} L270 {c - 13} L298 {c - 13}'); tag(300, c - 24, 'μ')
    d.block(0, 0, 0, 0, path=f'M{x + w} {c} L270 {c} L270 {c + 13} L298 {c + 13}'); tag(300, c + 2, 'κ')
    # kolumna 2
    (x, y, w, h), c = row(410, 346, 'mieszani: agoniści κ, antagoniści μ', 'butorfanol, nalbufina, pentazocyna',
                          'butorfanol;nalbufina;pentazocyna')
    d.block(0, 0, 0, 0, path=f'M{x + w} {c} L672 {c} L672 {c - 13} L698 {c - 13}'); tag(700, c - 24, 'μ')
    d.stim(0, 0, 0, 0, path=f'M{x + w} {c} L672 {c} L672 {c + 13} L698 {c + 13}'); tag(700, c + 2, 'κ')
    (x, y, w, h), c = row(410, 410, 'antagoniści (ośrodkowo i obwodowo)', 'nalokson, naltrekson', 'nalokson;naltrekson')
    d.block(x + w, c, 698, c); tag(700, c - 11, 'μ, κ, δ', 76)
    (x, y, w, h), c = row(410, 474, 'antagoniści obwodowi (PAMORA)', 'metylnaltrekson, naloksegol',
                          'metylnaltrekson;naloksegol')
    d.block(x + w, c, 698, c); tag(700, c - 11, 'μ (jelito)', 76)
    d.write(OUT, 'rycina_receptor_opioidowy.svg')


# ------------------------------------------------------------------ dna moczanowa
def dna():
    d = D(800, 560, 'Dna moczanowa: przemiana puryn, nerka, napad i punkty działania leków',
          'Oksydaza ksantynowa zamienia hipoksantynę w ksantynę i ksantynę w kwas moczowy; hamują ją allopurynol i '
          'febuksostat. Urykaza, której człowiek nie ma, rozkłada kwas moczowy do alantoiny; podaje się ją jako lek '
          '(rasburykaza, peglotykaza). W kanaliku proksymalnym URAT1 wchłania zwrotnie moczany, co blokują probenecyd, '
          'benzbromaron, lesynurad i sulfinpyrazon. W stawie kryształy moczanu sodu aktywują inflamasom i wyrzut IL-1β '
          '(blokery IL-1: anakinra, rylonacept, kanakinumab), LTB₄ ściąga neutrofile (kolchicyna hamuje ich migrację i '
          'fagocytozę), a NLPZ i glikokortykosteroidy tłumią zapalenie w napadzie.')
    d.zone(14, 10, 772, 124, 'PRZEMIANA PURYN')
    d.box(24, 54, 120, 40, ['hipoksantyna', 'z adenozyny, inozyny'])
    d.arrow(144, 74, 242, 74)
    d.text(193, 108, 'oksydaza ksantynowa', anchor='middle')
    d.box(244, 54, 110, 40, ['ksantyna', 'też z guaniny'])
    d.arrow(354, 74, 452, 74)
    d.text(403, 108, 'oksydaza ksantynowa', anchor='middle')
    d.box(454, 54, 146, 40, ['kwas moczowy', 'hiperurykemia > 7 mg/dl'], 'pr')
    d.arrow(600, 74, 682, 74)
    d.lines(641, 108, ['urykaza', '(brak u człowieka)'], anchor='middle', lh=14)
    d.box(684, 54, 92, 40, ['alantoina', 'rozpuszczalna'])
    d.drug(212, 18, 'allopurynol, febuksostat', leki='allopurynol;febuksostat')
    d.block(0, 0, 0, 0, path='M230 42 L230 50 L193 50 L193 71')
    d.block(0, 0, 0, 0, path='M367 42 L367 50 L403 50 L403 71')
    d.drug(555, 18, 'rasburykaza, peglotykaza', leki='rasburykaza;peglotykaza')
    d.stim(641, 42, 641, 71)

    d.zone(14, 150, 372, 250, 'NERKA – KANALIK PROKSYMALNY')
    d.box(40, 184, 104, 36, ['moczany', 'światło kanalika'])
    d.arrow(92, 220, 92, 254)
    d.box(40, 256, 104, 56, ['URAT1', 'reabsorpcja'], 'en')
    d.arrow(92, 312, 92, 346)
    d.box(40, 348, 104, 36, ['moczany', 'we krwi'])
    d.text(170, 250, 'leki urykozuryczne')
    d.drug(170, 258, 'probenecyd, benzbromaron', leki='probenecyd;benzbromaron')
    d.block(170, 270, 146, 270)
    d.drug(170, 286, 'lesynurad, sulfinpyrazon', leki='lesynurad;sulfinpyrazon')
    d.block(170, 298, 146, 298)
    d.lines(170, 336, ['zablokowany URAT1 →', 'więcej moczanów w moczu', 'nie przy kamicy moczowej'])

    d.zone(14, 416, 372, 134, 'DWA CELE LECZENIA')
    d.text(30, 460, 'Napad: gasić zapalenie', 'tb')
    d.text(30, 478, 'kolchicyna, NLPZ, GKS, blokery IL-1')
    d.text(30, 506, 'Przewlekle: obniżać kwas moczowy', 'tb')
    d.text(30, 524, 'inhibitory oksydazy ksantynowej,')
    d.text(30, 539, 'leki urykozuryczne, urykazy')

    d.zone(402, 150, 384, 400, 'STAW – NAPAD DNY')
    d.box(420, 184, 180, 36, ['kryształy moczanu sodu'])
    d.arrow(510, 220, 510, 242)
    d.box(420, 244, 180, 40, ['inflamasom (NLRP3)', 'monocyty, synowiocyty'], 'en')
    d.arrow(510, 284, 510, 306)
    d.box(420, 308, 180, 56, ['IL-1β', 'też TNF-α, IL-8, PG, LTB₄'], 'pr')
    d.text(624, 302, 'blokery IL-1')
    d.drug(624, 310, 'anakinra, rylonacept', leki='anakinra;rylonacept')
    d.block(624, 322, 602, 322)
    d.drug(624, 338, 'kanakinumab')
    d.block(624, 350, 602, 350)
    d.arrow(510, 364, 510, 392, 'LTB₄ → napływ', lx=518, ly=382)
    d.box(420, 394, 180, 40, ['neutrofile', 'fagocytują kryształy'])
    d.drug(624, 402, 'kolchicyna')
    d.block(624, 414, 602, 414)
    d.lines(624, 444, ['tubulina: ↓ migracji', 'i fagocytozy'], lh=14)
    d.arrow(510, 434, 510, 462, 'enzymy', lx=518, ly=452)
    d.box(420, 464, 356, 36, ['ostry napad dny', 'ból, obrzęk, zaczerwienienie, gorączka'], 'pr')
    d.drug(440, 520, 'NLPZ')
    d.block(463, 520, 463, 502)
    d.text(495, 536, '(COX → PG)')
    d.drug(560, 520, 'glikokortykosteroidy')
    d.block(634, 520, 634, 502)
    d.write(OUT, 'rycina_dna_puryny.svg')


if __name__ == '__main__':
    shutil.copy(f'{SCH}/szlak_arachidonowy.svg', f'{OUT}/szlak_arachidonowy.svg')
    print('skopiowano szlak_arachidonowy.svg do', OUT)
    cox(); opioid(); dna()
