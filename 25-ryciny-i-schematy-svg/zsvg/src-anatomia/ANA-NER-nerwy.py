"""Schematy do rozdziału ANA-NER (anatomia, nerwy czaszkowe), zsvg v2.
Źródło merytoryczne: rozdział ANA-NER (sekcje #trojdzielny, #twarzowy) i Bochenek A., Reicher M., Anatomia człowieka, t. V.
Uruchomienie: python3 ANA-NER-nerwy.py  -> ~/w/out/anatomia/*.svg
"""
import os, sys
W = os.path.expanduser('~/w')
sys.path.insert(0, os.path.join(W, 'tools'))
from zsvg import D

OUT = os.path.join(W, 'out', 'anatomia')


def rail(d, x, y0, ys, x_end):
    """Szyna pionowa na x od punktu wejścia y0 do gałęzi ys, groty do x_end."""
    lo, hi = min([y0] + ys), max([y0] + ys)
    d.line(x, lo, x, hi)
    for y in ys:
        d.arrow(x, y, x_end, y)


# ---------------------------------------------------------------- 1. n. trójdzielny
def trojdzielny():
    d = D(800, 616, 'Nerw trójdzielny: zwój i trzy gałęzie',
          'Grubszy korzeń czuciowy n. trójdzielnego tworzy zwój trójdzielny, od którego odchodzą trzy gałęzie: '
          'n. oczny (V1) przez szczelinę oczodołową górną, n. szczękowy (V2) przez otwór okrągły i n. żuchwowy (V3) przez otwór owalny. '
          'V1 i V2 są czuciowe; cieńszy korzeń ruchowy omija zwój i dołącza do V3, który jest mieszany. '
          'Dla każdej gałęzi pokazano jej główne gałęzie w oczodole, dole skrzydłowo-podniebiennym i dole podskroniowym.')

    d.zone(10, 10, 132, 538, 'KORZENIE')
    d.zone(150, 10, 160, 538, 'ZWÓJ')
    d.zone(318, 10, 204, 538, 'GAŁĘZIE N. V')
    d.zone(530, 10, 260, 538, 'GŁÓWNE GAŁĘZIE')

    # korzenie
    d.box(18, 246, 116, 40, ['korzeń czuciowy', 'grubszy'])
    d.box(18, 444, 116, 40, ['korzeń ruchowy', 'cieńszy'])

    # zwój
    d.box(158, 239, 144, 54, ['zwój trójdzielny', 'komórki czuciowe', 'przy szczycie piramidy'], 'en')
    d.arrow(134, 266, 156, 266)

    # trzy gałęzie
    V = {122: ['V1, n. oczny', 'czuciowy', 'szczelina oczodołowa górna'],
         266: ['V2, n. szczękowy', 'czuciowy', 'otwór okrągły'],
         448: ['V3, n. żuchwowy', 'czuciowy i ruchowy', 'otwór owalny']}
    for y, ln in V.items():
        d.box(326, y - 27, 188, 54, ln)
    # zwój -> V1, V2, V3 (szyna x=314)
    d.line(302, 266, 314, 266)
    d.line(314, 122, 314, 440)
    d.arrow(314, 122, 324, 122)
    d.arrow(314, 266, 324, 266)
    d.arrow(314, 440, 324, 440)
    # korzeń ruchowy omija zwój -> V3
    d.arrow(134, 464, 324, 464)
    d.text(230, 457, 'omija zwój', anchor='middle')

    # główne gałęzie
    G = [(62, 'w oczodole', 122, [84, 122, 160], ['n. łzowy', 'n. czołowy', 'n. nosowo-rzęskowy']),
         (206, 'w dole skrzydłowo-podniebiennym', 266, [228, 266, 304],
          ['nn. skrzydłowo-podniebienne', 'n. jarzmowy', 'n. podoczodołowy']),
         (350, 'w dole podskroniowym', 448, [372, 410, 448, 486, 524],
          ['nerwy mięśni żucia', 'n. policzkowy', 'n. językowy', 'n. zębodołowy dolny', 'n. uszno-skroniowy'])]
    for ly, lab, y0, ys, names in G:
        d.text(540, ly, lab)
        for y, n in zip(ys, names):
            d.box(540, y - 15, 240, 30, [n])
        d.line(514, y0, 526, y0)
        rail(d, 526, y0, ys, 538)

    d.lines(14, 572, ['Każda gałąź oddaje cienką gałąź oponową; gałąź oponowa V3 wraca do czaszki przez otwór kolcowy z t. oponową środkową.',
                      'N. V wychodzi z mózgowia na granicy mostu i konara środkowego móżdżku; V3 jako jedyny unerwia mięśnie żucia.'], lh=17)
    return d.write(OUT, 'ana-ner-schemat-trojdzielny.svg')


# ---------------------------------------------------------------- 2. n. szczękowy
def szczekowy():
    d = D(800, 690, 'Nerw szczękowy (V2): drzewo gałęzi',
          'N. szczękowy oddaje w czaszce gałąź oponową środkową, a przez otwór okrągły wchodzi do dołu skrzydłowo-podniebiennego, '
          'gdzie dzieli się na n. podoczodołowy, n. jarzmowy i nn. skrzydłowo-podniebienne. '
          'N. podoczodołowy oddaje gałęzie zębodołowe górne tylne, środkową i przednie, które tworzą splot zębowy górny, oraz gałęzie końcowe do skóry twarzy. '
          'Nn. skrzydłowo-podniebienne przechodzą bez przełączenia przez zwój skrzydłowo-podniebienny i dają gałęzie nosowe tylne, n. nosowo-podniebienny i nerwy podniebienne.')

    d.zone(10, 10, 128, 614, 'JAMA CZASZKI')
    d.zone(146, 10, 232, 614, 'DÓŁ SKRZYDŁOWO-PODNIEBIENNY')
    d.zone(386, 10, 404, 614, 'GAŁĘZIE KOŃCOWE I OBSZAR')

    # pień
    d.box(18, 279, 112, 54, ['n. szczękowy', 'V2, czuciowy', 'otwór okrągły'])
    d.box(18, 380, 112, 40, ['gałąź oponowa', 'środkowa'])
    d.arrow(74, 333, 74, 378)

    # gałęzie główne
    d.box(162, 122, 204, 40, ['n. podoczodołowy', 'bruzda i kanał podoczodołowy'])
    d.box(162, 286, 204, 40, ['n. jarzmowy', 'szczelina oczodołowa dolna'])
    d.box(162, 376, 204, 40, ['nn. skrzydłowo-podniebienne', 'korzeń czuciowy zwoju'])
    d.box(162, 448, 204, 54, ['zwój skrzydłowo-podniebienny', 'włókna czuciowe przechodzą', 'bez przełączenia'], 'en')
    d.arrow(264, 416, 264, 446)
    d.line(130, 306, 142, 306)
    rail(d, 142, 306, [142, 306, 396], 160)

    # n. podoczodołowy -> gałęzie zębodołowe i końcowe
    Z = [(68, ['gałęzie zębodołowe górne tylne', 'zęby trzonowe górne i ich dziąsła']),
         (116, ['gałąź zębodołowa górna środkowa', 'zęby przedtrzonowe górne']),
         (164, ['gałęzie zębodołowe górne przednie', 'kieł i siekacze górne'])]
    for y, ln in Z:
        d.box(394, y - 20, 220, 40, ln)
    d.box(394, 192, 386, 54, ['gałęzie końcowe n. podoczodołowego',
                              'skóra powieki dolnej, bocznej powierzchni nosa,', 'skóra i śluzówka wargi górnej'])
    d.line(366, 142, 382, 142)
    rail(d, 382, 142, [68, 116, 164, 219], 392)
    # splot zębowy górny
    d.box(636, 89, 144, 54, ['splot zębowy górny', 'gałęzie zębowe górne', 'gałęzie dziąsłowe górne'])
    d.path('M614,68 L624,68 L624,116 L634,116')
    d.path('M614,164 L624,164 L624,116', arrow=False)
    d.line(614, 116, 624, 116)

    # n. jarzmowy
    d.box(394, 266, 386, 32, ['skóra przedniej części skroni i policzka'], 'pr')
    d.box(394, 310, 386, 40, ['gałąź łącząca do n. łzowego', 'niesie włókna wydzielnicze n. VII ze zwoju do gruczołu łzowego'])
    d.line(366, 306, 382, 306)
    rail(d, 382, 306, [282, 330], 392)

    # zwój -> gałęzie
    S = [(386, 40, ['gałęzie nosowe tylne górne boczne', 'małżowina nosowa górna i środkowa']),
         (441, 54, ['gałęzie nosowe tylne dolne', 'małżowina nosowa dolna, przewód nosowy dolny i środkowy,', 'zatoka szczękowa']),
         (496, 40, ['n. nosowo-podniebienny', 'przegroda nosa, podniebienie do przodu od linii kłów']),
         (544, 40, ['n. podniebienny większy', 'podniebienie twarde, dziąsło od strony podniebienia do kła']),
         (592, 40, ['nn. podniebienne mniejsze', 'podniebienie miękkie, okolica migdałka'])]
    for y, h, ln in S:
        d.box(394, y - h // 2, 386, h, ln)
    d.line(366, 475, 382, 475)
    rail(d, 382, 475, [y for y, _, _ in S], 392)

    d.lines(14, 648, ['Gałęzie zębodołowe górne odchodzą od n. podoczodołowego; splot zębowy górny leży nad szczytami korzeni.',
                      'Gałęzie nosowe tylne i nerwy podniebienne wychodzą ze zwoju, ale ich włókna czuciowe należą do V2.'], lh=17)
    return d.write(OUT, 'ana-ner-schemat-szczekowy.svg')


# ---------------------------------------------------------------- 3. n. żuchwowy
def zuchwowy():
    d = D(800, 688, 'Nerw żuchwowy (V3): gałęzie pnia, grupa przednia i tylna',
          'N. żuchwowy wychodzi z czaszki otworem owalnym; z pnia, przed podziałem, odchodzą gałąź oponowa (wraca przez otwór kolcowy) i n. skrzydłowy przyśrodkowy. '
          'Potem nerw dzieli się na grupę przednią, czyli nerwy ruchowe pozostałych mięśni żucia i czuciowy n. policzkowy, oraz grupę tylną: n. językowy, n. zębodołowy dolny i n. uszno-skroniowy. '
          'N. zębodołowy dolny oddaje ruchowy n. żuchwowo-gnykowy i n. bródkowy. '
          'Do n. językowego dołącza struna bębenkowa z n. VII, a do n. uszno-skroniowego włókna wydzielnicze n. IX ze zwoju usznego.')

    d.zone(10, 10, 136, 620, 'PIEŃ')
    # etykiety stref nad pudełkami (x=184), żeby szyna x=166 ich nie przecinała
    d.zone(154, 10, 636, 112)
    d.text(184, 30, 'Z PNIA, PRZED PODZIAŁEM', cls='tz')
    d.zone(154, 130, 636, 226)
    d.text(184, 150, 'GRUPA PRZEDNIA', cls='tz')
    d.zone(154, 364, 636, 266)
    d.text(184, 384, 'GRUPA TYLNA', cls='tz')

    d.box(18, 273, 120, 54, ['n. żuchwowy', 'V3, mieszany', 'otwór owalny'])
    d.box(18, 176, 120, 54, ['gałąź oponowa', 'otwór kolcowy,', 'wraca do czaszki'])
    d.arrow(78, 273, 78, 232)

    N = [(44, 70, ['n. skrzydłowy przyśrodkowy', 'ruchowe: m. skrzydłowy przyśrodkowy,',
                   'm. napinacz podniebienia miękkiego,', 'm. napinacz błony bębenkowej']),
         (164, 40, ['n. żwaczowy', 'ruchowe: m. żwacz; czuciowe: staw skroniowo-żuchwowy']),
         (212, 40, ['nn. skroniowe głębokie', 'ruchowe: m. skroniowy']),
         (260, 40, ['n. skrzydłowy boczny', 'ruchowe: m. skrzydłowy boczny']),
         (308, 40, ['n. policzkowy', 'czuciowe: skóra i błona śluzowa policzka, część dziąseł']),
         (398, 70, ['n. językowy', 'czuciowe: czucie ogólne przednich 2/3 języka,',
                    'dno jamy ustnej, dziąsło od strony języka,', 'cieśń gardzieli']),
         (476, 54, ['n. zębodołowy dolny', 'czuciowe: zęby i dziąsła żuchwy (splot zębowy dolny);',
                    'ruchowe tylko dla n. żuchwowo-gnykowego']),
         (568, 54, ['n. uszno-skroniowy', 'czuciowe: skóra skroni i przed uchem, przewód słuchowy',
                    'zewnętrzny; ślinianka przyuszna (włókna n. IX)'])]
    ys = []
    for y, h, ln in N:
        d.box(184, y, 342, h, ln, align='start')
        ys.append(y + h // 2)
    d.line(138, 300, 166, 300)
    rail(d, 166, 300, ys, 182)

    # prawa kolumna: struna, gałęzie n. zębodołowego dolnego, zwój uszny
    d.box(548, 413, 232, 40, ['struna bębenkowa (n. VII)', 'smak przednich 2/3 języka'])
    d.arrow(548, 433, 528, 433, dashed=True)
    d.box(548, 462, 232, 54, ['n. żuchwowo-gnykowy', 'ruchowe: m. żuchwowo-gnykowy,', 'brzusiec przedni m. dwubrzuścowego'])
    d.box(548, 524, 232, 40, ['n. bródkowy', 'skóra wargi dolnej i bródki'])
    d.line(526, 503, 536, 503)
    rail(d, 536, 503, [489, 544], 546)
    d.box(548, 575, 232, 40, ['zwój uszny', 'włókna wydzielnicze n. IX'], 'en')
    d.arrow(548, 595, 528, 595, dashed=True)

    d.lines(14, 654, ['Linia przerywana: włókna dołączone z innego nerwu (struna bębenkowa z n. VII, włókna n. IX ze zwoju usznego).',
                      'N. policzkowy należy do grupy przedniej, choć jest czuciowy; m. policzkowy unerwia n. VII.'], lh=17)
    return d.write(OUT, 'ana-ner-schemat-zuchwowy.svg')


# ---------------------------------------------------------------- 4. n. twarzowy
def twarzowy():
    d = D(800, 814, 'Nerw twarzowy (VII): gałęzie w kolejności odejścia',
          'N. twarzowy z n. pośrednim wchodzi przez przewód słuchowy wewnętrzny do kanału n. twarzowego. '
          'W kanale oddaje kolejno n. skalisty większy (z kolanka), n. strzemiączkowy i strunę bębenkową tuż nad otworem rylcowo-sutkowym. '
          'Za otworem odchodzą n. uszny tylny i gałąź dwubrzuścowa, a w śliniance przyusznej nerw tworzy splot przyuszniczy '
          'z gałęziami skroniowymi, jarzmowymi, policzkowymi, brzeżną żuchwy i szyi.')

    # strefy-pasma; etykiety na prawo od pnia, żeby linia pnia ich nie przecinała
    for y, h, lab in [(10, 88, 'PRZEWÓD SŁUCHOWY WEWNĘTRZNY'), (106, 238, 'KANAŁ N. TWARZOWEGO'),
                      (352, 148, 'ZA OTWOREM RYLCOWO-SUTKOWYM'), (508, 228, 'ŚLINIANKA PRZYUSZNA')]:
        d.zone(10, y, 780, h)
        d.text(160, y + 20, lab, cls='tz')

    X, BW, BX = 30, 220, 300
    cx = X + BW // 2
    # pień
    d.box(X, 44, BW, 40, ['n. VII i n. pośredni', 'razem z n. VIII'])
    d.box(X, 151, BW, 40, ['kolanko', 'zwój kolanka'], 'en')
    d.box(X, 222, BW, 40, ['odcinek zstępujący', 'kanału n. twarzowego'])
    d.box(X, 418, BW, 40, ['pień n. VII', 'głównie włókna ruchowe'])
    d.box(X, 605, BW, 54, ['splot przyuszniczy', 'ruchowe gałęzie n. VII', 'w miąższu ślinianki'])
    d.arrow(cx, 84, cx, 149)
    d.arrow(cx, 191, cx, 220)
    d.arrow(cx, 262, cx, 416)
    d.arrow(cx, 458, cx, 603)

    # gałęzie w kanale
    d.box(BX, 136, 480, 70, ['n. skalisty większy', 'przywspółczulne przedzwojowe, czuciowe',
                             'otwór poszarpany, kanał skrzydłowy, zwój skrzydłowo-podniebienny',
                             'gruczoł łzowy, gruczoły nosa i podniebienia'], align='start')
    d.arrow(250, 171, 298, 171)
    d.box(BX, 222, 480, 40, ['n. strzemiączkowy', 'ruchowe: m. strzemiączkowy'], align='start')
    d.arrow(250, 242, 298, 242)
    d.box(BX, 278, 480, 54, ['struna bębenkowa', 'smakowe, przywspółczulne przedzwojowe; odchodzi tuż nad otworem',
                             'smak przednich 2/3 języka; przez n. językowy do zwoju podżuchwowego'], align='start')
    d.arrow(cx, 305, 298, 305)

    # za otworem
    d.box(BX, 382, 480, 54, ['n. uszny tylny', 'ruchowe: mięśnie małżowiny usznej,',
                             'brzusiec potyliczny m. potyliczno-czołowego'], align='start')
    d.box(BX, 448, 480, 40, ['gałąź dwubrzuścowa', 'ruchowe: brzusiec tylny m. dwubrzuścowego, m. rylcowo-gnykowy'], align='start')
    d.line(250, 438, 274, 438)
    rail(d, 274, 438, [409, 468], 298)

    # splot przyuszniczy -> gałęzie końcowe
    T = ['gałęzie skroniowe', 'gałęzie jarzmowe', 'gałęzie policzkowe', 'gałąź brzeżna żuchwy', 'gałąź szyi']
    ys = [556 + 38 * i for i in range(5)]
    for y, n in zip(ys, T):
        d.box(BX, y - 15, 220, 30, [n])
    d.line(250, 632, 274, 632)
    rail(d, 274, 632, ys, 298)
    d.line(536, 541, 536, 685, cls='ax')
    d.text(548, 617, 'mięśnie wyrazowe')
    d.text(548, 712, 'm. szeroki szyi')

    d.lines(14, 760, ['Kolejność gałęzi wyznacza miejsce uszkodzenia: za otworem rylcowo-sutkowym tylko porażenie ruchowe;',
                      'wyżej w kanale dochodzi utrata smaku (struna), potem nadwrażliwość na dźwięki (n. strzemiączkowy),',
                      'a na wysokości kolanka zmniejszenie wydzielania łez i suchość nosa (n. skalisty większy).'], lh=17)
    return d.write(OUT, 'ana-ner-schemat-twarzowy.svg')


if __name__ == '__main__':
    trojdzielny()
    szczekowy()
    zuchwowy()
    twarzowy()
