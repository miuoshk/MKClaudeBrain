"""Schematy do rozdziału ANA-JAM (anatomia, jama ustna, zęby, język), zsvg v2.
Źródło merytoryczne: rozdział ANA-JAM (#zeby, #jezyk), ANA-NER (#trojdzielny, #twarzowy, #jezykowo-gardlowy,
#bledny, #dodatkowy-podjezykowy) i Bochenek A., Reicher M., Anatomia człowieka, t. II i t. V.
Uruchomienie: python3 ANA-JAM.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D

OUT = os.path.join(W, 'out', 'anatomia')


def B(d, x, cy, w, h, lines, kind='bx'):
    """Pudełko podane środkiem pionowym."""
    return d.box(x, cy - h // 2, w, h, lines, kind)


def unerwienie_zebow():
    d = D(820, 760, 'Unerwienie zębów i dziąseł',
          'Zęby i dziąsło szczęki unerwia V2: z n. podoczodołowego odchodzą gałęzie zębodołowe górne tylne do zębów trzonowych, '
          'gałąź zębodołowa górna środkowa do przedtrzonowych i gałęzie zębodołowe górne przednie do kła i siekaczy; dziąsło od strony '
          'podniebienia zaopatruje n. podniebienny większy ku tyłowi od kła i n. nosowo-podniebienny do przodu od linii kłów. '
          'Zęby żuchwy i dziąsło od strony policzka i wargi unerwia V3 przez n. zębodołowy dolny i splot zębowy dolny, dziąsło od strony policzka '
          'częściowo także n. policzkowy, a dziąsło od strony języka n. językowy. N. bródkowy zaopatruje wargę dolną i bródkę.')

    # kolumny: V (16..104) | nerw (130..300) | gałąź (326..566) | obszar (588..804)
    X1, W1 = 16, 88
    X2, W2 = 130, 170
    X3, W3 = 326, 240
    X4, W4 = 588, 216
    R1, R2, R3 = 116, 313, 576   # szyny rozgałęzień

    # ---------------- SZCZĘKA (V2)
    d.zone(8, 8, 804, 354, 'SZCZĘKA · V2')
    B(d, X1, 132, W1, 44, ['V2', 'n. szczękowy'])
    B(d, X2, 132, W2, 44, ['n. podoczodołowy', 'przedłużenie V2'])
    d.arrow(X1 + W1, 132, X2 - 2, 132)

    rows = [(72, ['gałęzie zębodołowe górne tylne', 'otwory zębodołowe na guzie szczęki'],
             ['zęby trzonowe górne', 'i dziąsło od strony przedsionka']),
            (132, ['gałąź zębodołowa górna środkowa', 'w bruździe podoczodołowej'],
             ['zęby przedtrzonowe górne', 'i dziąsło od strony przedsionka']),
            (192, ['gałęzie zębodołowe górne przednie', 'w kanale podoczodołowym'],
             ['kieł i siekacze górne', 'i dziąsło od strony przedsionka'])]
    for y, nerw, obszar in rows:
        B(d, X3, y, W3, 44, nerw)
        B(d, X4, y, W4, 44, obszar, 'pr')
        d.arrow(X3 + W3, y, X4 - 2, y)
    d.path(f'M{X2 + W2},132 L{R2},132 L{R2},72 L{X3 - 2},72')
    d.arrow(R2, 132, X3 - 2, 132)
    d.path(f'M{R2},132 L{R2},192 L{X3 - 2},192')

    # podniebienie: nn. skrzydłowo-podniebienne przez zwój bez przełączenia (linia przerywana)
    pal = [(262, ['n. podniebienny większy', 'otwór podniebienny większy'],
            ['podniebienie twarde', 'dziąsło od strony podniebienia', 'ku tyłowi od kła']),
           (326, ['n. nosowo-podniebienny', 'gałąź końcowa: n. przysieczny'],
            ['przód podniebienia', 'dziąsło od strony podniebienia', 'do przodu od linii kłów'])]
    for y, nerw, obszar in pal:
        B(d, X3, y, W3, 44, nerw)
        B(d, X4, y, W4, 56, obszar, 'pr')
        d.arrow(X3 + W3, y, X4 - 2, y)
    d.path(f'M{X1 + W1 // 2},154 L{X1 + W1 // 2},294 L{R2},294', arrow=False, cls='ld')
    d.path(f'M{R2},294 L{R2},262 L{X3 - 2},262')
    d.path(f'M{R2},294 L{R2},326 L{X3 - 2},326')
    d.lines(X1 + W1 // 2 + 12, 266, ['nn. skrzydłowo-podniebienne', 'przez zwój skrzydłowo-podniebienny'], lh=16)

    # ---------------- ŻUCHWA (V3)
    d.zone(8, 372, 804, 290, 'ŻUCHWA · V3')
    B(d, X1, 526, W1, 44, ['V3', 'n. żuchwowy'])
    B(d, X2, 481, W2, 44, ['n. zębodołowy dolny', 'grupa tylna, kanał żuchwy'])
    B(d, X2, 572, W2, 44, ['n. policzkowy', 'grupa przednia'])
    B(d, X2, 624, W2, 44, ['n. językowy', 'grupa tylna'])
    d.path(f'M{X1 + W1},526 L{R1},526 L{R1},481 L{X2 - 2},481')
    d.path(f'M{R1},526 L{R1},572 L{X2 - 2},572')
    d.path(f'M{R1},572 L{R1},624 L{X2 - 2},624')

    B(d, X3, 436, W3, 44, ['n. bródkowy', 'otwór bródkowy'])
    B(d, X3, 526, W3, 44, ['splot zębowy dolny', 'gałęzie zębowe i dziąsłowe dolne'])
    d.path(f'M{X2 + W2},481 L{R2},481 L{R2},436 L{X3 - 2},436')
    d.path(f'M{R2},481 L{R2},526 L{X3 - 2},526')

    B(d, X4, 436, W4, 44, ['warga dolna i bródka', 'skóra, błona śluzowa wargi'], 'pr')
    B(d, X4, 496, W4, 44, ['zęby żuchwy', 'gałęzie zębowe do miazgi'], 'pr')
    B(d, X4, 556, W4, 56, ['dziąsło od strony policzka', 'i wargi'], 'pr')
    B(d, X4, 624, W4, 44, ['dziąsło od strony języka', 'i dno jamy ustnej'], 'pr')
    d.arrow(X3 + W3, 436, X4 - 2, 436)
    d.path(f'M{X3 + W3},526 L{R3},526 L{R3},496 L{X4 - 2},496')
    d.path(f'M{R3},526 L{R3},544 L{X4 - 2},544')
    d.arrow(X2 + W2, 572, X4 - 2, 572)
    d.arrow(X2 + W2, 624, X4 - 2, 624)
    d.text(X3 + W3 // 2, 566, 'część dziąseł', anchor='middle')

    d.lines(14, 690, ['Linia przerywana: włókna czuciowe przechodzą przez zwój skrzydłowo-podniebienny bez przełączenia.',
                      'Gałęzie zębodołowe górne tworzą splot zębowy górny; z obu splotów odchodzą gałęzie zębowe (miazga) i dziąsłowe.',
                      'Granica n. podniebiennego większego i n. przysiecznego leży zwykle przy kle, ale bywa przesunięta.',
                      'Znieczulenie przy języczku żuchwy obejmuje n. zębodołowy dolny i n. bródkowy; n. policzkowy znieczulasz osobno.'],
            cls='ts', lh=17)
    return d.write(OUT, 'ana-jam-schemat-unerwienie-zebow.svg')


def unerwienie_jezyka():
    d = D(800, 540, 'Unerwienie języka',
          'Przednie 2/3 języka czuciowo zaopatruje n. językowy z V3, a smakowo struna bębenkowa z n. VII, '
          'której włókna biegną w n. językowym; ich komórki leżą w zwoju kolanka. '
          'Tylną 1/3 czuciowo zaopatrują gałęzie językowe n. IX i n. krtaniowy górny z n. X, a smakowo n. IX. '
          'Wszystkie mięśnie języka, wewnętrzne i zewnętrzne, unerwia ruchowo n. XII.')

    d.zone(8, 8, 144, 460, 'NERW')
    d.zone(160, 8, 248, 460, 'GAŁĄŹ')
    d.zone(424, 8, 368, 460, 'OBSZAR JĘZYKA')
    d.zone(436, 40, 344, 140, 'PRZEDNIE 2/3', dashed=True)
    d.zone(436, 192, 344, 144, 'TYLNA 1/3', dashed=True)
    d.zone(436, 348, 344, 108, 'MIĘŚNIE', dashed=True)

    X1, W1 = 20, 120
    X2, W2 = 176, 216
    X3, W3 = 448, 320

    # V3 -> n. językowy
    B(d, X1, 94, W1, 44, ['V3', 'n. żuchwowy'])
    d.box(X2, 72, W2, 90, ['n. językowy', 'nerw czuciowy z V3', 'niesie włókna struny', 'bębenkowej'])
    d.arrow(X1 + W1, 94, X2 - 2, 94)
    B(d, X3, 94, W3, 44, ['czucie ogólne', 'dotyk, ból, temperatura'], 'pr')
    B(d, X3, 150, W3, 44, ['smak', 'brodawki grzybowate'], 'pr')
    d.arrow(X2 + W2, 94, X3 - 2, 94)
    d.arrow(X2 + W2, 150, X3 - 2, 150, dashed=True)

    # VII -> struna bębenkowa -> (dołącza) n. językowy
    B(d, X1, 214, W1, 44, ['n. VII', 'n. twarzowy'])
    B(d, X2, 214, W2, 44, ['struna bębenkowa', 'komórki w zwoju kolanka'])
    d.arrow(X1 + W1, 214, X2 - 2, 214)
    d.arrow(X2 + W2 // 2, 192, X2 + W2 // 2, 164, dashed=True)

    # IX -> gałęzie językowe -> smak + czucie tylnej 1/3
    B(d, X1, 270, W1, 44, ['n. IX', 'językowo-gardłowy'])
    B(d, X2, 270, W2, 44, ['gałęzie językowe'])
    d.arrow(X1 + W1, 270, X2 - 2, 270)
    B(d, X3, 242, W3, 44, ['smak', 'brodawki okolone i liściaste'], 'pr')
    B(d, X3, 300, W3, 56, ['czucie ogólne', 'nasada języka'], 'pr')
    d.path(f'M{X2 + W2},270 L408,270 L408,242 L{X3 - 2},242')
    d.path(f'M408,270 L408,288 L{X3 - 2},288')

    # X -> n. krtaniowy górny -> czucie tylnej 1/3
    B(d, X1, 352, W1, 44, ['n. X', 'n. błędny'])
    B(d, X2, 352, W2, 44, ['n. krtaniowy górny'])
    d.arrow(X1 + W1, 352, X2 - 2, 352)
    d.path(f'M{X2 + W2},352 L400,352 L400,314 L{X3 - 2},314')

    # XII -> mięśnie
    B(d, X1, 414, W1, 44, ['n. XII', 'n. podjęzykowy'])
    B(d, X2, 414, W2, 44, ['gałęzie językowe'])
    d.arrow(X1 + W1, 414, X2 - 2, 414)
    B(d, X3, 414, W3, 44, ['wszystkie mięśnie języka', 'wewnętrzne i zewnętrzne'], 'pr')
    d.arrow(X2 + W2, 414, X3 - 2, 414)

    d.lines(14, 496, ['Linia przerywana: włókna smakowe struny bębenkowej (n. VII), które dołączają do n. językowego i biegną w nim.',
                      'Po znieczuleniu n. językowego drętwieją przednie 2/3 języka i dno jamy ustnej; nasada czuje (n. IX i n. X).'],
            cls='ts', lh=17)
    return d.write(OUT, 'ana-jam-schemat-unerwienie-jezyka.svg')


if __name__ == '__main__':
    unerwienie_zebow()
    unerwienie_jezyka()
