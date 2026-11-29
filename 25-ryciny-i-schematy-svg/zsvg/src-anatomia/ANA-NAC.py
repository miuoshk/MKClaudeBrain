"""Schematy do rozdziału ANA-NAC (anatomia, naczynia głowy, szyi i mózgowia), zsvg v2.
Źródło merytoryczne: rozdział ANA-NAC (sekcje #szyjna-zewnetrzna, #szczekowa, #podobojczykowa, #zatoki, #zyly-szyi)
i Bochenek A., Reicher M., Anatomia człowieka, t. III, wyd. IX, PZWL 2012.
Uruchomienie: python3 ANA-NAC.py  -> ~/w/out/anatomia/*.svg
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


def bh(lines):
    """Wysokość pudełka dla liczby linii (pierwsza pogrubiona)."""
    return {1: 32, 2: 40, 3: 56, 4: 70, 5: 86}[len(lines)]


# ---------------------------------------------------------------- 1. t. szczękowa
def szczekowa():
    d = D(800, 1040, 'Tętnica szczękowa: trzy części i ich gałęzie',
          'T. szczękowa, silniejsza gałąź końcowa t. szyjnej zewnętrznej, zaczyna się za szyjką żuchwy i biegnie przez trzy części: '
          'żuchwową, skrzydłową (podskroniową) i skrzydłowo-podniebienną. '
          'Część żuchwowa oddaje t. uszną głęboką, t. bębenkową przednią, t. oponową środkową (przez otwór kolcowy do czaszki) i t. zębodołową dolną (kanał żuchwy), '
          'część skrzydłowa gałęzie do mięśni żucia i t. policzkową, a część skrzydłowo-podniebienna tętnice zębów górnych, t. podoczodołową, t. podniebienną zstępującą, '
          't. kanału skrzydłowego i t. klinowo-podniebienną do jamy nosowej.')

    BX, BW = 224, 296          # gałęzie
    SX, SW = 552, 228          # gałęzie gałęzi
    LX, LW = 22, 162           # kolumna części

    # strefy: pasy poziome, etykiety nad pudełkami gałęzi (x=BX), żeby szyna x=204 ich nie przecinała
    Z = [(78, 314, 'CZĘŚĆ ŻUCHWOWA'), (400, 248, 'CZĘŚĆ SKRZYDŁOWA (PODSKRONIOWA)'), (656, 328, 'CZĘŚĆ SKRZYDŁOWO-PODNIEBIENNA')]
    for y, h, lab in Z:
        d.zone(10, y, 780, h)
        d.text(BX, y + 20, lab, cls='tz')

    # pień: początek
    d.box(LX, 10, LW, 56, ['t. szczękowa', 'gałąź końcowa', 't. szyjnej zewnętrznej'])

    def branches(items, y0):
        ys, pos = [], []
        y = y0
        for ln in items:
            h = bh(ln)
            d.box(BX, y, BW, h, ln, align='start')
            ys.append(y + h // 2)
            pos.append((y, h))
            y += h + 8
        return ys, pos

    # --- część żuchwowa
    ys1, p1 = branches([
        ['t. uszna głęboka', 'staw skroniowo-żuchwowy, przewód słuchowy', 'zewnętrzny, błona bębenkowa'],
        ['t. bębenkowa przednia', 'jama bębenkowa'],
        ['t. oponowa środkowa', 'przez otwór kolcowy do środkowego dołu', 'czaszki; opona twarda, okostna'],
        ['t. zębodołowa dolna', 'przez otwór żuchwy do kanału żuchwy,', 'razem z n. zębodołowym dolnym'],
    ], 110)
    c1y = 198
    d.box(LX, c1y, LW, 56, ['część żuchwowa', 'za szyjką żuchwy,', 'przykryta nią od boku'])
    d.arrow(LX + LW // 2, 66, LX + LW // 2, c1y - 2)
    d.line(LX + LW, c1y + 28, 204, c1y + 28)
    rail(d, 204, c1y + 28, ys1, BX - 2)

    # gałęzie t. zębodołowej dolnej
    S1 = [['gałąź żuchwowo-gnykowa', 'mięśnie dna jamy ustnej'],
          ['gałęzie zębowe', 'zęby, zębodoły, dziąsła żuchwy'],
          ['t. bródkowa', 'otwór bródkowy; bródka, warga dolna']]
    sy, sys_ = 246, []
    for ln in S1:
        d.box(SX, sy, SW, 40, ln, align='start')
        sys_.append(sy + 20)
        sy += 48
    zy = ys1[3]
    d.line(BX + BW, zy, 536, zy)
    rail(d, 536, zy, sys_, SX - 2)

    # --- część skrzydłowa
    ys2, p2 = branches([
        ['t. żwaczowa', 'm. żwacz'],
        ['tt. skroniowe głębokie', 'm. skroniowy'],
        ['gałązki skrzydłowe', 'mm. skrzydłowe'],
        ['t. policzkowa', 'm. policzkowy, dziąsła szczęki,', 'błona śluzowa policzka'],
    ], 432)
    c2y = 504
    d.box(LX, c2y, LW, 56, ['część skrzydłowa', 'dół podskroniowy,', 'przy mięśniach żucia'])
    d.arrow(LX + LW // 2, c1y + 56, LX + LW // 2, c2y - 2)
    d.line(LX + LW, c2y + 28, 204, c2y + 28)
    rail(d, 204, c2y + 28, ys2, BX - 2)

    # --- część skrzydłowo-podniebienna
    ys3, p3 = branches([
        ['t. zębodołowa górna tylna', 'na guzie szczęki; zęby trzonowe', 'i przedtrzonowe szczęki, zatoka szczękowa'],
        ['t. podoczodołowa', 'szczelina oczodołowa dolna, kanał', 'podoczodołowy; powieka dolna'],
        ['t. podniebienna zstępująca', 'kanał skrzydłowo-podniebienny'],
        ['t. kanału skrzydłowego', 'gardło, trąbka słuchowa'],
        ['t. klinowo-podniebienna', 'przez otwór klinowo-podniebienny;', 'jama nosowa (tt. nosowe tylne)'],
    ], 688)
    c3y = 800
    d.box(LX, c3y, LW, 56, [])
    cx = LX + LW // 2
    d.text(cx, c3y + 19, 'część skrzydłowo-', 'tb', 'middle')
    d.text(cx, c3y + 34, 'podniebienna', 'tb', 'middle')
    d.text(cx, c3y + 49, 'dół skrzydłowo-podniebienny', 'ts', 'middle')
    d.arrow(LX + LW // 2, c2y + 56, LX + LW // 2, c3y - 2)
    d.line(LX + LW, c3y + 28, 204, c3y + 28)
    rail(d, 204, c3y + 28, ys3, BX - 2)

    # gałęzie t. podoczodołowej i t. podniebiennej zstępującej
    y_po, h_po = p3[1]
    d.box(SX, y_po, SW, h_po, ['tt. zębodołowe górne przednie', 'zęby przednie szczęki'], align='start')
    d.arrow(BX + BW, ys3[1], SX - 2, ys3[1])
    S3 = [['t. podniebienna większa', 'podniebienie twarde'],
          ['tt. podniebienne mniejsze', 'podniebienie miękkie, migdałki']]
    sy, sys_ = p3[2][0], []
    for ln in S3:
        d.box(SX, sy, SW, 40, ln, align='start')
        sys_.append(sy + 20)
        sy += 48
    d.line(BX + BW, ys3[2], 536, ys3[2])
    rail(d, 536, ys3[2], sys_, SX - 2)

    d.lines(14, 1008, ['Gałęzie części żuchwowej biegną w kanałach kostnych, części skrzydłowej zaopatrują mięśnie żucia,',
                      'części skrzydłowo-podniebiennej wnikają do kanałów kostnych jamy nosowej i jamy ustnej.'], lh=17)
    return d.write(OUT, 'ana-nac-schemat-tetnica-szczekowa.svg')


# ---------------------------------------------------------------- 2. t. szyjna zewnętrzna
def szyjna_zewnetrzna():
    d = D(800, 920, 'Tętnica szyjna zewnętrzna: osiem gałęzi w czterech grupach',
          'T. szyjna zewnętrzna, przednia gałąź t. szyjnej wspólnej, oddaje 8 gałęzi: 6 bocznych i 2 końcowe. '
          'Z przedniego obwodu odchodzą kolejno t. tarczowa górna, t. językowa i t. twarzowa, przyśrodkowo t. gardłowa wstępująca, '
          'z tylnego obwodu t. potyliczna i t. uszna tylna, a za szyjką żuchwy pień kończy się t. skroniową powierzchowną i t. szczękową. '
          'Pięć pierwszych gałęzi odchodzi w trójkącie t. szyjnej, trzy ostatnie w dole zażuchwowym.')

    SP = 100                  # pień (szyna pionowa)
    BX, BW = 236, 548

    # pień: strefa i dwa odcinki przebiegu (przerywane ramki)
    d.zone(10, 10, 180, 900, 'PIEŃ')
    d.zone(18, 40, 164, 266, dashed=True)
    d.lines(26, 62, ['dół', 'zażuchwowy'])
    d.zone(18, 314, 164, 456, dashed=True)
    d.lines(26, 336, ['trójkąt', 't. szyjnej'])

    # grupy gałęzi (od góry: końcowe ... przednie; numer = kolejność odejścia od dołu)
    G = [(10, 182, 'GAŁĘZIE KOŃCOWE', [
            (8, ['t. szczękowa', 'odejście: dół zażuchwowy, za szyjką żuchwy',
                 'obszar: głębokie okolice twarzy, zęby, jama nosowa, opona twarda']),
            (7, ['t. skroniowa powierzchowna', 'odejście: dół zażuchwowy, za szyjką żuchwy',
                 'obszar: ślinianka przyuszna, m. skroniowy, małżowina, skóra skroni',
                 'i sklepienia; t. poprzeczna twarzy'])]),
         (200, 182, 'GAŁĘZIE TYLNE', [
            (6, ['t. uszna tylna', 'odejście: o szerokość m. dwubrzuścowego wyżej, w dole zażuchwowym',
                 'obszar: m. strzemiączkowy, jama bębenkowa, komórki sutkowe, małżowina']),
            (5, ['t. potyliczna', 'odejście: wysokość dolnego brzegu m. dwubrzuścowego',
                 'obszar: m. mostkowo-obojczykowo-sutkowy, opona twarda, małżowina,',
                 'mięśnie karku, potylica'])]),
         (390, 104, 'GAŁĄŹ PRZYŚRODKOWA', [
            (4, ['t. gardłowa wstępująca', 'odejście: na poziomie t. językowej',
                 'obszar: gardło, opona twarda (t. oponowa tylna), jama bębenkowa'])]),
         (502, 274, 'GAŁĘZIE PRZEDNIE', [
            (3, ['t. twarzowa', 'odejście: tuż nad t. językową',
                 'obszar: gardło, podniebienie miękkie, migdałek, ślinianka podżuchwowa,',
                 'okolica podbródkowa, wargi, twarz']),
            (2, ['t. językowa', 'odejście: wysokość rogu większego kości gnykowej',
                 'obszar: język, nagłośnia, migdałek podniebienny, dno jamy ustnej,',
                 'dziąsła żuchwy']),
            (1, ['t. tarczowa górna', 'odejście: tuż nad rozwidleniem t. szyjnej wspólnej',
                 'obszar: górny biegun tarczycy, krtań, m. mostkowo-obojczykowo-sutkowy,',
                 'okolica podgnykowa'])])]
    ys = []
    for zy, zh, lab, items in G:
        d.zone(198, zy, 592, zh)
        d.text(BX, zy + 20, lab, cls='tz')
        y = zy + 32
        for n, ln in items:
            h = bh(ln)
            d.box(BX, y, BW, h, ln, align='start')
            cy = y + h // 2
            ys.append(cy)
            d.arrow(SP, cy, BX - 2, cy)
            d.text(214, cy - 6, str(n), cls='tb', anchor='middle')
            y += h + 8

    # t. szyjna wspólna -> t. szyjna zewnętrzna -> pień
    d.box(22, 784, 156, 40, ['t. szyjna zewnętrzna', 'przednia gałąź'])
    d.box(22, 846, 156, 56, ['t. szyjna wspólna', 'podział: górny brzeg', 'chrząstki tarczowatej'])
    d.arrow(SP, 846, SP, 826)
    d.line(SP, 784, SP, min(ys))

    d.lines(206, 806, ['Numery 1–8 wg Bochenka: grupami (przednie, przyśrodkowa, tylne, końcowe).',
                       'T. gardłowa wstępująca (4) odchodzi niżej, na poziomie t. językowej (2).',
                       'Pięć pierwszych gałęzi odchodzi w trójkącie t. szyjnej, trzy ostatnie w dole zażuchwowym.',
                       'Obszar: szyja i cała głowa poza mózgowiem, narządem wzroku i uchem wewnętrznym.'], lh=17)
    return d.write(OUT, 'ana-nac-schemat-tetnica-szyjna-zewnetrzna.svg')


# ---------------------------------------------------------------- 3. t. podobojczykowa
def podobojczykowa():
    d = D(800, 712, 'Tętnica podobojczykowa: odcinki łuku i siedem gałęzi',
          'T. podobojczykowa (prawa z pnia ramienno-głowowego, lewa z łuku aorty) ma część wstępującą do przyśrodkowego brzegu m. pochyłego przedniego, '
          'część szczytową za tym mięśniem w szczelinie tylnej mm. pochyłych i część zstępującą na pierwszym żebrze; na jego zewnętrznym brzegu przechodzi w t. pachową. '
          'Z części wstępującej odchodzą samodzielnie t. kręgowa i t. piersiowa wewnętrzna oraz dwa pnie: '
          'pień tarczowo-szyjny (t. tarczowa dolna, t. nadłopatkowa, t. poprzeczna szyi) i pień żebrowo-szyjny (t. szyjna głęboka, t. międzyżebrowa najwyższa).')

    LX, LW = 22, 156
    RAIL, BX = 214, 246
    PW = 150                 # pnie
    SX = 428                 # gałęzie pni
    SW = 784 - SX

    # odcinki łuku
    d.zone(10, 10, 180, 624, 'ODCINKI ŁUKU')
    C = [(40, ['t. podobojczykowa', 'P: pień ramienno-głowowy', 'L: łuk aorty']),
         (120, ['część wstępująca', 'do przyśrodkowego brzegu', 'm. pochyłego przedniego']),
         (200, ['część szczytowa', 'za m. pochyłym przednim', '(szczelina tylna', 'mm. pochyłych)']),
         (294, ['część zstępująca', 'trójkąt boczny szyi,', 'na pierwszym żebrze']),
         (374, ['t. pachowa', 'od zewnętrznego brzegu', 'pierwszego żebra'])]
    prev = None
    for y, ln in C:
        h = bh(ln)
        d.box(LX, y, LW, h, ln)
        if prev is not None:
            d.arrow(LX + LW // 2, prev, LX + LW // 2, y - 2)
        prev = y + h

    # strefy gałęzi (etykiety nad pudełkami, x=BX, żeby szyna ich nie przecinała)
    Z = [(10, 182, 'GAŁĘZIE SAMODZIELNE'), (200, 274, 'PIEŃ TARCZOWO-SZYJNY'), (482, 152, 'PIEŃ ŻEBROWO-SZYJNY')]
    for y, h, lab in Z:
        d.zone(198, y, 592, h)
        d.text(BX, y + 20, lab, cls='tz')

    def stack(x, w, items, y):
        ys = []
        for ln in items:
            h = bh(ln)
            d.box(x, y, w, h, ln, align='start')
            ys.append(y + h // 2)
            y += h + 8
        return ys

    ys_s = stack(BX, 784 - BX, [
        ['t. kręgowa', 'pierwsza i najsilniejsza; ku górze przez otwory wyrostków poprzecznych',
         'do czaszki; obszar: mózgowie i rdzeń'],
        ['t. piersiowa wewnętrzna', 'w dół, 1–2 cm od bocznego brzegu mostka; obszar: ściana klatki',
         'piersiowej, śródpiersie, przepona; kończy się t. mięśniowo-przeponową',
         'i t. nabrzuszną górną'],
    ], 42)

    ys_t = stack(SX, SW, [
        ['t. tarczowa dolna', 'do tarczycy od tyłu, po zagięciu na wysokości C6;',
         'gardło, przełyk, tchawica; t. krtaniowa dolna;', 'bywa jej gałęzią t. szyjna wstępująca'],
        ['t. nadłopatkowa', 'przed m. pochyłym przednim i n. przeponowym,',
         'nad więzadłem poprzecznym łopatki; dół', 'nadgrzebieniowy i podgrzebieniowy'],
        ['t. poprzeczna szyi', 'poprzecznie przez szyję, wyżej niż nadłopatkowa;',
         'gałąź powierzchowna: mięśnie karku;', 'gałąź głęboka: wzdłuż przyśrodkowego brzegu łopatki'],
    ], 232)
    pt = (ys_t[0] + ys_t[-1]) // 2
    d.box(BX, pt - 16, PW, 32, ['pień tarczowo-szyjny'])
    d.line(BX + PW, pt, 412, pt)
    rail(d, 412, pt, ys_t, SX - 2)

    ys_z = stack(SX, SW, [
        ['t. szyjna głęboka', 'głębokie mięśnie karku'],
        ['t. międzyżebrowa najwyższa', 'pierwsza albo pierwsza i druga przestrzeń', 'międzyżebrowa'],
    ], 514)
    pz = (ys_z[0] + ys_z[-1]) // 2
    d.box(BX, pz - 16, PW, 32, ['pień żebrowo-szyjny'])
    d.line(BX + PW, pz, 412, pz)
    rail(d, 412, pz, ys_z, SX - 2)

    # szyna z części wstępującej
    yw = 120 + 28
    d.line(LX + LW, yw, RAIL, yw)
    rail(d, RAIL, yw, ys_s + [pt, pz], BX - 2)

    d.lines(14, 662, ['Gałęzie odchodzą przeważnie z części wstępującej, przyśrodkowo od m. pochyłego przedniego.',
                      'Szczelina tylna mm. pochyłych: t. podobojczykowa i splot ramienny; ż. podobojczykowa biegnie przed m. pochyłym przednim.'], lh=17)
    return d.write(OUT, 'ana-nac-schemat-tetnica-podobojczykowa.svg')


# ---------------------------------------------------------------- 4. odpływ żylny mózgowia
def odplyw_zylny():
    d = D(800, 748, 'Odpływ krwi żylnej z mózgowia: zatoki opony twardej',
          'Żyły górne mózgu uchodzą do zatoki strzałkowej górnej, a żyły wewnętrzne mózgu przez ż. wielką mózgu do zatoki prostej, która przyjmuje też zatokę strzałkową dolną; '
          'żyły dolne mózgu uchodzą do zatok podstawy i zatoki poprzecznej, częściowo przez ż. podstawną do ż. wielkiej mózgu. '
          'Zatoka strzałkowa górna i zatoka prosta uchodzą do spływu zatok, skąd krew płynie zatoką poprzeczną i esowatą do ż. szyjnej wewnętrznej; zatoka potyliczna uchodzi przez zatoki brzeżne do opuszki tej żyły. '
          'Zatoka jamista zbiera krew z żż. ocznych i odprowadza ją zatoką skalistą górną do zatoki esowatej oraz zatoką skalistą dolną do ż. szyjnej wewnętrznej; '
          'przez ż. kątową i splot skrzydłowy łączy się z żyłami twarzy. Ż. szyjna wewnętrzna łączy się z ż. podobojczykową w kącie żylnym.')

    A, AW = 22, 168          # kolumna dopływów
    B, BW = 218, 172
    C, CW = 414, 160
    Dx, DW = 598, 180
    H = 44

    # strefy: grupa górna w kształcie L (kolumna Dx sięga w dół do zatoki potylicznej)
    d.zone(10, 10, 188, 512, 'DOPŁYWY')
    d.zone(206, 10, 584, 252, 'GRUPA GÓRNA ZATOK')
    d.zone(590, 10, 200, 512)
    d.zone(206, 270, 376, 252, 'GRUPA DOLNA ZATOK')
    d.zone(10, 530, 780, 128, 'ODPŁYW Z CZASZKI')

    def bxc(x, w, cy, ln, h=None):
        h = h or bh(ln)
        d.box(x, cy - h // 2, w, h, ln)
        return cy - h // 2, cy + h // 2

    # --- grupa górna
    r1, r2, r3 = 62, 140, 218
    bxc(A, AW, r1, ['żyły górne mózgu', 'powierzchowne półkul'])
    bxc(A, AW, r2, ['żyły dolne mózgu', 'wprost do zatok podstawy', 'i poprzecznej, część przez', 'ż. podstawną'])
    bxc(A, AW, r3, ['żż. wewnętrzne mózgu', 'parzyste, z głębi mózgu'])
    bxc(B, BW, r1, ['zatoka strzałkowa górna', 'przyczep sierpa mózgu'])
    bxc(B, BW, r2, ['zatoka strzałkowa dolna', 'wolny brzeg sierpa mózgu'])
    bxc(B, BW, r3, ['ż. wielka mózgu', 'nieparzysta'])
    bxc(C, CW, r1, ['spływ zatok', 'punkt zbiorczy grupy górnej'])
    bxc(C, CW, r2, ['zatoka prosta', 'sierp mózgu z namiotem'])
    bxc(Dx, DW, r1, ['zatoka poprzeczna', 'namiot móżdżku'])
    bxc(Dx, DW, r3, ['zatoka esowata', 'bruzda kości skroniowej'])

    d.arrow(A + AW, r1, B - 2, r1)
    d.arrow(B + BW, r1, C - 2, r1)
    d.arrow(C + CW, r1, Dx - 2, r1)
    d.arrow(A + AW, r3 + 10, B - 2, r3 + 10)                                 # żż. wewnętrzne -> ż. wielka
    d.path(f'M{A + AW},{r2} L{A + AW + 14},{r2} L{A + AW + 14},{r3 - 10} L{B - 2},{r3 - 10}')   # żyły dolne -> ż. wielka (przez ż. podstawną)
    d.arrow(B + BW, r2, C - 2, r2)
    d.path(f'M{B + BW},{r3} L{C + 40},{r3} L{C + 40},{r2 + 20 + 2}')        # ż. wielka -> zatoka prosta
    d.arrow(C + CW // 2, r2 - 20, C + CW // 2, r1 + 20 + 2)                # prosta -> spływ
    d.arrow(Dx + DW // 2, r1 + 20, Dx + DW // 2, r3 - 20 - 2)              # poprzeczna -> esowata

    # --- grupa dolna
    r4, r5, r6 = 326, 402, 478
    jam_top, jam_bot = bxc(B, BW, r5, ['zatoka jamista', 'punkt zbiorczy grupy dolnej',
                                       'zatoki międzyjamiste:', 'połączenie z drugą stroną'])
    bxc(A, AW, r4, ['ż. kątowa', 'początek ż. twarzowej'])
    bxc(A, AW, r5, ['żż. oczne', 'główny dopływ'])
    bxc(A, AW, r6 + 8, ['splot skrzydłowy', 'dół podskroniowy'])
    bxc(C, CW, r4, ['zatoka skalista górna'], h=H)
    bxc(C, CW, r6, ['zatoka skalista dolna'], h=H)

    d.arrow(A + AW, r5, B - 2, r5)                                           # żż. oczne -> jamista
    d.arrow(A + AW // 2 + 50, r4 + 20, A + AW // 2 + 50, r5 - 20 - 2, dashed=True, both=True)
    d.text(A + AW // 2 + 42, r5 - 32, 'ż. nosowo-czołowa', anchor='end')
    d.raw(f'<path class="ld" d="M{B + 40},{jam_bot + 2} L{B + 40},{r6 + 8} L{A + AW + 2},{r6 + 8}" marker-end="url(#ah)" marker-start="url(#ah)"/>')
    d.path(f'M{B + BW},{r5 - 24} L{B + BW + 12},{r5 - 24} L{B + BW + 12},{r4} L{C - 2},{r4}')   # jamista -> skalista górna
    d.path(f'M{B + BW},{r5 + 24} L{B + BW + 12},{r5 + 24} L{B + BW + 12},{r6} L{C - 2},{r6}')   # jamista -> skalista dolna
    d.path(f'M{C + CW},{r4} L{Dx + 24},{r4} L{Dx + 24},{r3 + 20 + 2}')                         # skalista górna -> esowata

    # zatoka potyliczna (grupa górna): sierp móżdżku, przez zatoki brzeżne do opuszki ż. szyjnej wewnętrznej
    pot_top, pot_bot = bxc(Dx, 150, r5, ['zatoka potyliczna', 'sierp móżdżku; ze spływu'])

    # --- odpływ
    yi = 578
    d.box(C, yi, Dx + DW - C, 56, ['ż. szyjna wewnętrzna', 'opuszka górna w otworze szyjnym;', 'główny odpływ żylny głowy i szyi'])
    d.arrow(Dx + DW - 14, r3 + 20, Dx + DW - 14, yi - 2)                     # esowata -> ż. szyjna wewn.
    d.text(Dx + DW - 22, 554, 'otwór szyjny', anchor='end')
    d.arrow(Dx + 42, pot_bot, Dx + 42, yi - 2)                               # potyliczna -> opuszka ż. szyjnej wewn.
    d.arrow(C + CW // 2, r6 + H // 2, C + CW // 2, yi - 2)                   # skalista dolna -> ż. szyjna wewn.
    d.text(C + CW // 2 - 8, 554, 'poniżej podstawy czaszki', anchor='end')
    d.box(B, yi + 8, BW, 40, ['ż. ramienno-głowowa', 'powstaje w kącie żylnym'])
    d.box(A, yi + 8, AW, 40, ['ż. podobojczykowa'], bold_first=True)
    d.arrow(C, yi + 28, B + BW + 2, yi + 28)
    d.arrow(A + AW, yi + 28, B - 2, yi + 28)

    d.lines(14, 682, ['Strzałka ciągła = kierunek przepływu krwi. Linia przerywana z dwoma grotami = połączenie bez stałego kierunku',
                      '(żyły bez zastawek): droga zakażenia z twarzy do zatoki jamistej. Splot skrzydłowy łączy się z nią przez',
                      'splot żylny otworu owalnego i splot żylny t. szyjnej wewnętrznej. Zatoka potyliczna zaczyna się zwykle w spływie',
                      'i przez zatoki brzeżne uchodzi do opuszki górnej ż. szyjnej wewnętrznej albo do zatoki esowatej.'], lh=17)
    return d.write(OUT, 'ana-nac-schemat-odplyw-zylny-mozgowia.svg')


if __name__ == '__main__':
    szczekowa()
    szyjna_zewnetrzna()
    podobojczykowa()
    odplyw_zylny()
