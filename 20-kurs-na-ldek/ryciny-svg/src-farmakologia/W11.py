import sys
sys.path.insert(0, '/home/claude/w/tools')
from zsvg_v1_carlito import D

OUT = '/home/claude/w/notatki/W11'


def oskrzele():
    d = D(820, 556, 'Mięsień gładki oskrzela: receptory i punkty działania leków',
          'Po lewej stronie błony leki i mediatory, po prawej szlaki w miocycie oskrzela. '
          'Agoniści β₂ (salbutamol, fenoterol, formoterol, salmeterol, indakaterol) pobudzają receptor β₂ → Gs → cyklaza adenylanowa → cAMP → PKA → rozkurcz; '
          'metyloksantyny (teofilina, aminofilina) i roflumilast (PDE4) hamują rozkład cAMP przez fosfodiesterazy, a teofilina dodatkowo blokuje receptory adenozynowe. '
          'Acetylocholina przez M₃ i leukotrieny przez CysLT₁ działają przez Gq → fosfolipaza C → IP₃ → Ca²⁺ → kinaza MLC → skurcz; '
          'cholinolityki (ipratropium, tiotropium, glikopirolan, umeklidynium, aklidynium) blokują M₃, a montelukast i zafirlukast blokują CysLT₁.')
    d.zone(292, 10, 520, 536, 'MIOCYT OSKRZELA')
    d.membrane(292, 14, 292, 542)
    RX, RW = 246, 92
    # --- receptor β2 i agoniści
    d.box(RX, 34, RW, 84, ['β₂', 'receptor'], 'en')
    for y, lab, lk in [(30, 'salbutamol, fenoterol (SABA)', 'salbutamol;fenoterol'),
                       (64, 'formoterol, salmeterol (LABA)', 'formoterol;salmeterol'),
                       (98, 'indakaterol (ultra-LABA)', 'indakaterol')]:
        x, _, w, _ = d.drug(16, y, lab, leki=lk)
        d.stim(x + w, y + 12, RX, y + 12)
    # szlak cAMP
    d.arrow(338, 76, 358, 76)
    d.box(358, 58, 48, 36, ['Gs'], 'en')
    d.arrow(406, 76, 426, 76)
    d.box(426, 52, 140, 48, ['cyklaza', 'adenylanowa'], 'en')
    d.arrow(566, 76, 586, 76)
    d.box(586, 58, 60, 36, ['cAMP'], 'pr')
    d.arrow(646, 76, 666, 76)
    d.box(666, 58, 80, 36, ['PKA'], 'en')
    d.arrow(706, 94, 706, 204)
    d.box(636, 206, 140, 52, ['ROZKURCZ', '↓ Ca²⁺, ↓ kinazy MLC'], 'pr')
    # PDE
    d.arrow(616, 94, 616, 124)
    d.box(558, 126, 116, 64, ['fosfodiesterazy', 'cAMP → AMP'], 'en')
    w1 = round(len('teofilina, aminofilina') * 6.3 + 22)
    d.drug(534 - w1, 130, 'teofilina, aminofilina', leki='teofilina;aminofilina')
    d.block(534, 142, 558, 142)
    w2 = round(len('roflumilast (PDE4)') * 6.3 + 22)
    d.drug(534 - w2, 162, 'roflumilast (PDE4)', leki='roflumilast')
    d.block(534, 174, 558, 174)
    d.text(534, 204, 'PDE4: głównie komórki zapalne', 'ts', 'end')
    # receptory adenozynowe
    d.box(RX, 228, RW, 44, ['A₁–A₃', 'adenozynowe'], 'en')
    d.box(16, 236, 92, 28, ['adenozyna'])
    d.arrow(108, 250, RX, 250)
    d.drug(130, 276, 'teofilina', leki='teofilina')
    d.block(170, 276, 170, 251)
    d.lines(352, 246, ['antagonizm nieselektywny;', 'rola w astmie niejednoznaczna'])
    # M3 i cholinolityki
    d.box(RX, 302, RW, 124, ['M₃', 'receptor'], 'en')
    d.box(16, 302, 160, 28, ['ACh (nerw błędny)'])
    d.arrow(176, 316, RX, 316)
    for y, lab, lk in [(338, 'ipratropium (SAMA)', 'ipratropium'),
                       (370, 'tiotropium, glikopirolan (LAMA)', 'tiotropium;glikopirolan'),
                       (402, 'umeklidynium, aklidynium (LAMA)', 'umeklidynium;aklidynium')]:
        x, _, w, _ = d.drug(16, y, lab, leki=lk)
        d.block(x + w, y + 12, RX, y + 12)
    d.arrow(338, 362, 358, 362)
    d.box(358, 344, 48, 36, ['Gq'], 'en')
    d.arrow(406, 362, 426, 362)
    d.box(426, 338, 140, 48, ['fosfolipaza C', 'PIP₂ → IP₃'], 'en')
    d.arrow(566, 362, 606, 362)
    d.box(608, 338, 196, 48, ['↑ Ca²⁺ – kalmodulina', 'IP₃ uwalnia Ca²⁺ z SR'])
    d.arrow(706, 386, 706, 420)
    d.box(628, 422, 156, 48, ['kinaza MLC', 'fosforylacja miozyny'], 'en')
    d.arrow(706, 470, 706, 496)
    d.box(646, 498, 120, 36, ['SKURCZ'], 'pr')
    # CysLT1
    d.box(RX, 444, RW, 76, ['CysLT₁', 'receptor'], 'en')
    d.box(16, 446, 150, 28, ['LTC₄, LTD₄, LTE₄'])
    d.arrow(166, 460, RX, 460)
    x, _, w, _ = d.drug(16, 488, 'montelukast, zafirlukast', leki='montelukast;zafirlukast')
    d.block(x + w, 500, RX, 500)
    d.path('M338 482 L382 482 L382 382')
    d.write(OUT, 'rycina_oskrzele_leki.svg')


def wdrug(label):
    return round(len(label) * 6.3 + 22)


def astma():
    d = D(820, 540, 'Zapalenie typu 2 w astmie i punkty działania leków',
          'Alergen drażni nabłonek dróg oddechowych, który wydziela TSLP; TSLP aktywuje komórki dendrytyczne, a te limfocyty Th2. '
          'Th2 wydzielają IL-4 i IL-13, które przełączają limfocyty B na produkcję IgE, oraz IL-5, która pobudza eozynofile. '
          'IgE wiąże się z FcεRI na mastocycie; po kontakcie z alergenem degranulacja uwalnia histaminę i leukotrieny, co daje skurcz i zapalenie oskrzeli. '
          'Tezepelumab wiąże TSLP, dupilumab łańcuch α receptora IL-4, omalizumab IgE, mepolizumab i reslizumab IL-5, benralizumab receptor IL-5 na eozynofilach; '
          'kromony stabilizują mastocyt, a GKS wziewne hamują zapalenie szeroko, m.in. aktywację limfocytów Th2.')
    # rząd górny: od alergenu do Th2
    d.box(16, 62, 90, 36, ['alergen'])
    d.arrow(106, 80, 128, 80)
    d.box(130, 56, 124, 48, ['nabłonek', 'dróg oddechowych'])
    d.arrow(254, 80, 276, 80)
    d.box(278, 62, 64, 36, ['TSLP'], 'pr')
    d.arrow(342, 80, 394, 80)
    d.box(396, 56, 132, 48, ['komórka', 'dendrytyczna'])
    d.arrow(528, 80, 558, 80)
    d.box(560, 56, 120, 48, ['limfocyt Th2', 'CD4⁺'])
    w = wdrug('tezepelumab (TSLP)')
    d.drug(368 - w // 2, 12, 'tezepelumab (TSLP)', leki='tezepelumab')
    d.block(368, 36, 368, 79)
    d.drug(712, 68, 'GKS wziewne', leki='glikokortykosteroidy wziewne')
    d.block(712, 80, 681, 80)
    d.lines(712, 112, ['działają szeroko:', '↓ Th2 i cytokin,', '↓ eozynofilów,', '↓ mastocytów'])
    # rozgałęzienie cytokin
    d.line(620, 104, 620, 132)
    d.path('M620 132 L180 132 L180 160')
    d.arrow(620, 132, 620, 160)
    # IL-4/IL-13 -> limfocyt B -> IgE -> mastocyt
    d.box(130, 162, 100, 36, ['IL-4, IL-13'], 'pr')
    d.arrow(180, 198, 180, 248)
    d.box(100, 250, 160, 48, ['limfocyt B', 'przełączenie na IgE'])
    lab = 'dupilumab (IL-4Rα)'
    d.drug(204, 211, lab, leki='dupilumab')
    d.block(204, 223, 181, 223)
    d.arrow(180, 298, 180, 338)
    d.box(140, 340, 80, 36, ['IgE'], 'pr')
    d.arrow(180, 376, 180, 426)
    d.drug(204, 389, 'omalizumab (IgE)', leki='omalizumab')
    d.block(204, 401, 181, 401)
    d.box(105, 428, 150, 52, ['mastocyt', 'IgE na FcεRI'])
    d.arrow(255, 454, 333, 454, 'degranulacja')
    d.box(335, 428, 170, 52, ['mediatory', 'histamina, leukotrieny'], 'pr')
    d.arrow(505, 454, 543, 454)
    d.box(545, 428, 210, 52, ['SKURCZ I ZAPALENIE', 'oskrzeli'], 'pr')
    lab = 'kromoglikan, nedokromil'
    w = wdrug(lab)
    d.drug(294 - w // 2, 500, lab, leki='kromoglikan sodu;nedokromil')
    d.block(294, 500, 294, 455)
    # IL-5 -> eozynofile
    d.box(580, 162, 80, 36, ['IL-5'], 'pr')
    d.arrow(620, 198, 620, 248)
    lab = 'mepolizumab, reslizumab (IL-5)'
    w = wdrug(lab)
    d.drug(596 - w, 211, lab, leki='mepolizumab;reslizumab')
    d.block(596, 223, 619, 223)
    d.box(535, 250, 170, 48, ['eozynofile', 'produkcja, aktywacja'])
    lab = 'benralizumab (IL-5Rα)'
    w = wdrug(lab)
    d.drug(511 - w, 262, lab, leki='benralizumab')
    d.block(511, 274, 535, 274)
    d.text(511, 302, 'niszczy eozynofile (ADCC)', 'ts', 'end')
    d.arrow(620, 298, 620, 426)
    d.write(OUT, 'rycina_astma_zapalenie.svg')


def cftr():
    d = D(800, 420, 'Mukowiscydoza: droga białka CFTR i modulatory',
          'Gen CFTR ulega transkrypcji, a białko powstaje na rybosomie, fałduje się w siateczce śródplazmatycznej i przez aparat Golgiego trafia do błony szczytowej, '
          'gdzie jako kanał wypuszcza Cl⁻ do światła dróg oddechowych, a za nim wodę. '
          'Mutacja nonsens przerywa translację (ataluren pozwala rybosomowi przeczytać przedwczesny kodon stop), '
          'delecja F508 powoduje złe fałdowanie i degradację białka (korektory lumakaftor, tezakaftor, eleksakaftor zwiększają liczbę CFTR w błonie), '
          'a mutacja G551D daje kanał, który słabo przewodzi Cl⁻ (iwakaftor jako potencjalizator zwiększa jego przewodnictwo).')
    d.zone(14, 10, 772, 92, 'ŚWIATŁO DRÓG ODDECHOWYCH')
    d.zone(14, 118, 772, 292, 'KOMÓRKA NABŁONKA')
    d.membrane(14, 110, 786, 110)
    # światło
    d.box(560, 22, 200, 44, ['płynny, ruchomy śluz', 'Cl⁻ do światła, za nim woda'], 'pr')
    d.arrow(660, 88, 660, 68, 'Cl⁻', lx=668, ly=82)
    # kanał w błonie
    d.box(590, 88, 140, 44, ['CFTR', 'kanał Cl⁻'], 'en')
    lab = 'iwakaftor (potencjalizator)'
    w = wdrug(lab)
    d.drug(566 - w, 98, lab, leki='iwakaftor')
    d.stim(566, 110, 588, 110)
    d.text(470, 146, 'G551D: CFTR jest w błonie, ale słabo przewodzi Cl⁻', 'ts', 'middle')
    # synteza i transport
    d.box(24, 300, 112, 48, ['gen CFTR', 'jądro → mRNA'])
    d.arrow(136, 324, 178, 324)
    d.box(180, 300, 130, 48, ['rybosom', 'translacja'], 'en')
    d.arrow(310, 324, 388, 324)
    d.box(390, 300, 160, 48, ['siateczka (ER)', 'fałdowanie białka'], 'en')
    d.arrow(550, 324, 598, 324)
    d.box(600, 300, 120, 48, ['aparat Golgiego', 'transport do błony'])
    d.arrow(660, 300, 660, 134)
    # defekty
    d.box(160, 172, 170, 48, ['mutacja nonsens', 'przedwczesny kodon stop'])
    d.arrow(245, 300, 245, 222, 'przy mutacji', lx=253, ly=266)
    d.box(385, 172, 170, 48, ['F508del', 'złe fałdowanie → degradacja'])
    d.arrow(470, 300, 470, 222, 'przy mutacji', lx=478, ly=266)
    # leki
    lab = 'ataluren (read-through)'
    w = wdrug(lab)
    d.drug(245 - w // 2, 372, lab, leki='ataluren')
    d.stim(245, 372, 245, 350)
    lab = 'lumakaftor, tezakaftor, eleksakaftor'
    w = wdrug(lab)
    d.drug(470 - w // 2, 372, lab, leki='lumakaftor;tezakaftor;eleksakaftor')
    d.stim(470, 372, 470, 350)
    d.text(600, 388, '= korektory', 'ts')
    d.write(OUT, 'rycina_cftr.svg')


if __name__ == '__main__':
    oskrzele()
    astma()
    cftr()
