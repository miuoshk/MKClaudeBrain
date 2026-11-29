"""Ryciny do notatki L04 (układ pokarmowy). Uruchom: python3 /home/claude/w/src/L04.py"""
import sys
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D, tw

OUT = '/home/claude/w/notatki/L04'


def pw(s):
    return round(tw(s, 'td') + 22)


# ------------------------------------------------------------------ 1. komórka okładzinowa
def okladzinowa():
    d = D(820, 494, 'Regulacja wydzielania HCl w komórce okładzinowej i punkty działania leków',
          'Acetylocholina z nerwu błędnego (M₃) i gastryna z komórek G (CCK₂) zwiększają w komórce okładzinowej stężenie Ca²⁺, '
          'a histamina z komórek ECL (pobudzanych gastryną) przez H₂ zwiększa cAMP; wszystkie sygnały kończą się na pompie protonowej '
          'H⁺/K⁺-ATPazie, która wydziela H⁺ do światła żołądka. PGE₂ i PGI₂ przez EP₃ hamują ten szlak. Pirenzepina blokuje M₁ '
          'na neuronach, famotydyna i cymetydyna blokują H₂, mizoprostol pobudza EP₃, IPP (omeprazol, pantoprazol) nieodwracalnie '
          'i wonaprazan kompetycyjnie blokują pompę, a leki zobojętniające neutralizują wydzielony kwas.')
    d.zone(14, 10, 216, 474, 'ŚCIANA ŻOŁĄDKA')
    d.zone(246, 10, 354, 474, 'KOMÓRKA OKŁADZINOWA')
    d.zone(616, 10, 190, 474, 'ŚWIATŁO ŻOŁĄDKA')
    rows = [80, 190, 300, 410]
    src = [['nerw błędny', 'acetylocholina'], ['komórka G', 'gastryna'], ['komórka ECL', 'histamina'], ['PGE₂', 'śluzówka']]
    rec = ['M₃', 'CCK₂', 'H₂', 'EP₃']
    for y, s_, r in zip(rows, src, rec):
        d.box(40, y - 22, 170, 44, s_)
        d.box(258, y - 22, 96, 44, [r], 'en')
        if r == 'EP₃':
            d.arrow(210, y, 256, y)
        else:
            d.arrow(210, y, 256, y)
    # gastryna -> ECL
    d.arrow(125, 212, 125, 276, 'gastryna (CCK₂)', lx=133, ly=248)
    # przekaźniki
    d.box(372, 113, 76, 44, ['↑ Ca²⁺'], 'pr')
    d.box(372, 333, 76, 44, ['↑ cAMP'], 'pr')
    d.path('M354,80 L410,80 L410,111')
    d.path('M354,190 L410,190 L410,159')
    d.path('M354,300 L410,300 L410,331')
    d.path('M354,410 L410,410 L410,379', cls='ld')
    d.text(416, 398, '(−)')
    # pompa
    d.box(476, 100, 112, 300, ['pompa protonowa', 'H⁺/K⁺-ATPaza'], 'en')
    d.arrow(448, 135, 474, 135)
    d.arrow(448, 355, 474, 355)
    d.arrow(588, 255, 628, 255)
    d.text(608, 248, 'H⁺', anchor='middle')
    d.box(632, 233, 150, 44, ['HCl w świetle'], 'pr')
    # leki
    d.drug(40, 118, 'pirenzepina (M₁)', leki='pirenzepina')
    d.block(101, 118, 101, 104)
    s = 'famotydyna, cymetydyna'
    d.drug(200, 336, s, leki='famotydyna;cymetydyna')
    d.block(306, 336, 306, 324)
    s = 'mizoprostol (analog PGE₁)'
    d.drug(216, 448, s, leki='mizoprostol')
    d.stim(306, 448, 306, 434)
    s = 'zobojętniające (Mg, Al)'
    d.drug(707 - pw(s) / 2, 172, s, leki='sole magnezu;sole glinu')
    d.block(707, 196, 707, 231)
    s = 'IPP: omeprazol, pantoprazol'
    d.drug(618, 300, s, leki='omeprazol;pantoprazol')
    d.block(618, 312, 590, 312)
    d.lines(624, 342, ['prolek, aktywacja w kwasie,', 'wiązanie nieodwracalne'])
    d.drug(618, 378, 'wonaprazan', leki='wonaprazan')
    d.block(618, 390, 590, 390)
    d.lines(624, 420, ['kompetycyjnie z K⁺,', 'odwracalnie'])
    d.write(OUT, 'rycina_komorka_okladzinowa.svg')


# ------------------------------------------------------------------ 2. wymioty
def wymioty():
    d = D(820, 566, 'Wejścia do ośrodka wymiotnego i receptory, na które działają leki przeciwwymiotne',
          'Ośrodek wymiotny w rdzeniu przedłużonym pobudzają: area postrema (strefa chemowrażliwa przed barierą krew–mózg) '
          'przez D₂, 5-HT₃ i NK₁; przewód pokarmowy przez 5-HT₃ na aferentnych włóknach nerwu błędnego (serotonina z komórek '
          'enterochromafinowych po chemioterapii); błędnik przez M₁ i słabiej H₁; wyższe ośrodki (lęk). Metoklopramid, domperydon '
          'i droperydol blokują D₂, setrony 5-HT₃, aprepitant i fosaprepitant NK₁, skopolamina M₁, dimenhydrynat i prometazyna H₁. '
          'Lorazepam wzmacnia GABA-A, dronabinol i nabilon pobudzają CB₁. Deksametazon hamuje wymioty mechanizmem niewyjaśnionym '
          '(linia przerywana) i wzmacnia setrony i neuroleptyki.')
    ZW = 556
    d.zone(14, 10, ZW, 152, 'AREA POSTREMA (CTZ): LEKI, TOKSYNY, MOCZNIK WE KRWI')
    d.zone(14, 172, ZW, 80, 'PRZEWÓD POKARMOWY: 5-HT Z KOMÓREK EC')
    d.zone(14, 262, ZW, 120, 'BŁĘDNIK I MÓŻDŻEK (NERW VIII): KOŁYSANIE')
    d.zone(14, 392, ZW, 124, 'OUN: LĘK, WYŻSZE OŚRODKI')
    XR, WR = 400, 130
    XO = 600
    d.box(XO, 40, 196, 432, ['OŚRODEK WYMIOTNY', 'rdzeń przedłużony'], 'pr')

    def rec(y, lines, drug, leki, kind='block', h=32, dashed=False):
        d.box(XR, y - h / 2, WR, h, lines, 'en')
        if dashed:
            d.inhib(XR + WR, y, XO - 2, y)
            d.text(565, y - 6, '(−)', anchor='middle')
        else:
            d.arrow(XR + WR, y, XO - 2, y)
        w = pw(drug)
        d.drug(XR - 16 - w, y - 12, drug, leki=leki)
        (d.block if kind == 'block' else d.stim)(XR - 16, y, XR - 2, y)

    rec(56, ['D₂'], 'metoklopramid, domperydon, droperydol', 'metoklopramid;domperydon;droperydol')
    rec(96, ['5-HT₃'], 'ondansetron, granisetron, palonosetron', 'ondansetron;granisetron;palonosetron')
    rec(136, ['NK₁ (substancja P)'], 'aprepitant, fosaprepitant', 'aprepitant;fosaprepitant')
    rec(222, ['5-HT₃', 'aferenty nerwu X'], 'setrony (ondansetron)', 'ondansetron', h=40)
    rec(308, ['M₁'], 'skopolamina', 'skopolamina')
    rec(348, ['H₁ (słabiej)'], 'dimenhydrynat, prometazyna', 'dimenhydrynat;prometazyna')
    rec(438, ['GABA-A', 'wymioty antycypacyjne'], 'lorazepam', 'lorazepam', 'stim', h=40, dashed=True)
    rec(488, ['CB₁'], 'dronabinol, nabilon', 'dronabinol;nabilon', 'stim', dashed=True)
    # deksametazon
    s = 'deksametazon'
    d.drug(XO + 98 - pw(s) / 2, 490, s, leki='deksametazon')
    d.raw(f'<path class="lbd" d="M{XO + 98},490 L{XO + 98},474" marker-end="url(#tb)"/>')
    d.lines(XO + 98, 532, ['mechanizm niewyjaśniony;', 'wzmacnia setrony, neuroleptyki'], anchor='middle')
    d.write(OUT, 'rycina_wymioty.svg')


# ------------------------------------------------------------------ 3. motoryka jelita
def motoryka():
    d = D(820, 452, 'Regulacja motoryki jelita i punkty działania prokinetyków i leków zapierających',
          'Serotonina z komórek enterochromafinowych pobudza neurony splotów, które uwalniają acetylocholinę; przez 5-HT₄ '
          'serotonina dodatkowo zwiększa uwalnianie ACh. Główny neuron motoryczny wydziela ACh, która przez M₃ kurczy miocyt. '
          'Hamulcami są dopamina przez D₂ i receptory opioidowe μ, które zmniejszają uwalnianie ACh. Prukalopryd, cyzapryd '
          'i metoklopramid pobudzają 5-HT₄, metoklopramid i domperydon blokują D₂, erytromycyna pobudza receptor motyliny. '
          'Loperamid i opioidy pobudzają μ (zaparcie), PAMORA (metylnaltrekson, naloksegol) blokują μ w jelicie, a racekadotryl '
          'hamuje enkefalinazę, zwiększając ilość własnych enkefalin.')
    d.zone(14, 10, 792, 432, 'ŚCIANA JELITA: SPLOTY I MIĘŚNIÓWKA')
    Y = 260
    d.box(20 + 6, Y, 116, 44, ['komórka EC', 'serotonina'])
    d.box(176, Y, 130, 44, ['neurony splotów', 'uwalniają ACh'])
    d.box(344, Y, 130, 44, ['główny neuron', 'motoryczny (ACh)'])
    d.box(512, Y, 110, 44, ['M₃', 'miocyt'], 'en')
    d.box(664, Y, 130, 44, ['skurcz', '↑ perystaltyki'], 'pr')
    d.arrow(142, 282, 174, 282)
    d.arrow(306, 282, 342, 282, 'ACh')
    d.arrow(474, 282, 510, 282, 'ACh')
    d.arrow(622, 282, 662, 282)
    # 5-HT4
    d.box(176, 150, 130, 40, ['5-HT₄', '↑ uwalniania ACh'], 'en')
    d.path('M84,260 L84,170 L174,170')
    d.text(92, 214, '5-HT')
    d.arrow(241, 190, 241, 258)
    s = 'prukalopryd, cyzapryd, metoklopramid'
    d.drug(20 + 6, 90, s, leki='prukalopryd;cyzapryd;metoklopramid')
    d.stim(241, 114, 241, 148)
    # mu
    d.box(400, 150, 130, 40, ['μ (opioidowy)', '↓ uwalniania ACh'], 'en')
    d.inhib(450, 190, 450, 258)
    d.text(458, 228, '(−)')
    s = 'loperamid, opioidy'
    d.drug(440 - pw(s) / 2, 90, s, leki='loperamid;opioidy')
    d.stim(440, 114, 440, 148)
    s = 'metylnaltrekson, naloksegol'
    d.drug(300, 40, s, leki='metylnaltrekson;naloksegol')
    d.block(0, 0, 0, 0, path=f'M{300 + pw(s)},52 L516,52 L516,148')
    # enkefaliny
    d.box(604, 150, 130, 40, ['enkefalinaza', 'rozkłada enkefaliny'], 'en')
    d.inhib(602, 170, 532, 170)
    d.text(567, 163, '(−)', anchor='middle')
    d.drug(620, 90, 'racekadotryl', leki='racekadotryl')
    d.block(669, 114, 669, 148)
    # D2
    d.box(344, 340, 130, 40, ['D₂', 'dopamina hamuje'], 'en')
    d.inhib(409, 340, 409, 306)
    d.text(417, 328, '(−)')
    s = 'metoklopramid, domperydon'
    d.drug(409 - pw(s) / 2, 398, s, leki='metoklopramid;domperydon')
    d.block(409, 398, 409, 382)
    # motylina
    d.box(512, 340, 150, 40, ['receptor motyliny'], 'en')
    d.path('M662,360 L729,360 L729,306')
    d.drug(587 - pw('erytromycyna') / 2, 398, 'erytromycyna', leki='erytromycyna')
    d.stim(587, 398, 587, 382)
    d.write(OUT, 'rycina_motoryka_jelita.svg')


# ------------------------------------------------------------------ 4. przeczyszczające
def przeczyszczajace():
    d = D(820, 540, 'Punkty działania leków przeczyszczających',
          'Środki masowe (błonnik, metyloceluloza) zwiększają masę stolca i rozciągają ścianę, co odruchowo nasila perystaltykę. '
          'Osmotyczne (siarczan magnezu, laktuloza, makrogol) zatrzymują wodę w świetle, zmiękczające (dokuzynian sodu, parafina ciekła) '
          'ułatwiają poślizg. W nabłonku lubiproston otwiera kanał chlorkowy ClC-2, linaklotyd pobudza cyklazę guanylową C, '
          'a tenapanor hamuje wymiennik NHE3 – więcej soli i wody zostaje w świetle. Środki drażniące (bisakodyl, antrachinony, '
          'olej rycynowy) podrażniają śluzówkę, nasilając wydzielanie i perystaltykę.')
    d.zone(14, 10, 792, 220, 'ŚWIATŁO JELITA')
    d.zone(14, 246, 792, 134)
    d.text(794, 266, 'NABŁONEK JELITA', 'tz', 'end')
    d.zone(14, 396, 792, 134)
    d.text(794, 416, 'ŚCIANA JELITA', 'tz', 'end')
    # światło
    p1, p2, p3 = 'błonnik, metyloceluloza', 'siarczan magnezu, laktuloza, makrogol', 'dokuzynian sodu, parafina ciekła'
    d.box(30, 96, 168, 44, ['masowe', 'pęcznieją, ↑ masy'])
    d.drug(114 - pw(p1) / 2, 44, p1, leki='błonnik;metyloceluloza')
    d.stim(114, 68, 114, 94)
    d.box(296, 96, 200, 44, ['osmotyczne', 'woda zostaje w świetle'])
    d.drug(396 - pw(p2) / 2, 44, p2, leki='siarczan magnezu;laktuloza;makrogol')
    d.stim(396, 68, 396, 94)
    d.box(560, 96, 196, 44, ['zmiękczające', '↓ napięcia, poślizg'])
    d.drug(658 - pw(p3) / 2, 44, p3, leki='dokuzynian sodu;parafina ciekła')
    d.stim(658, 68, 658, 94)
    d.box(196, 172, 400, 40, ['↑ wody w świetle → miękki stolec'], 'pr')
    d.arrow(396, 140, 396, 170)
    d.path('M658,140 L658,182 L598,182')
    # nabłonek
    E = [(196, ['ClC-2', 'kanał chlorkowy'], 'Cl⁻ i woda', 'lubiproston', 'stim'),
         (336, ['GC-C', 'cyklaza guanylowa C'], 'H₂O, Na⁺, HCO₃⁻', 'linaklotyd', 'stim'),
         (476, ['NHE3', 'wymiennik Na⁺/H⁺'], 'Na⁺ zostaje', 'tenapanor', 'block')]
    for x, lines, lab, drug, kind in E:
        c = x + 60
        d.box(x, 262, 120, 44, lines, 'en')
        d.arrow(c, 262, c, 214)
        d.text(c + 6, 245, lab)
        d.drug(c - pw(drug) / 2, 322, drug, leki=drug)
        (d.stim if kind == 'stim' else d.block)(c, 322, c, 308)
    # ściana
    d.box(196, 430, 224, 44, ['↑ perystaltyki', 'wypróżnienie'], 'pr')
    d.path('M114,140 L114,452 L194,452')
    d.lines(122, 340, ['rozciągnięcie', 'ściany → odruch'])
    d.box(470, 430, 180, 44, ['śluzówka', 'podrażnienie'])
    d.arrow(470, 452, 422, 452)
    d.path('M610,430 L610,204 L598,204')
    d.text(618, 330, '↑ wydzielania')
    s = 'bisakodyl, senes, olej rycynowy'
    d.drug(560 - pw(s) / 2, 490, s, leki='bisakodyl;senes;olej rycynowy')
    d.stim(560, 490, 560, 476)
    d.write(OUT, 'rycina_przeczyszczajace.svg')


if __name__ == '__main__':
    okladzinowa()
    wymioty()
    motoryka()
    przeczyszczajace()
