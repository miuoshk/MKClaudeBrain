"""Własne ryciny do notatki: Chirurgia stomatologiczna – anatomia i znieczulenie miejscowe."""
import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from zsvg import D

OUT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/chir/note'

# 1. Sworzeń: droga igły ---------------------------------------------------------
d = D(860, 250, 'Droga igły – oś całej notatki',
      'Sześć kroków od kości do powikłania: kość wyznacza punkt wkłucia, nerw wyznacza obszar znieczulenia, '
      'naczynie obok wymusza aspirację, lek blokuje kanał sodowy, wazokonstryktor go trzyma, a każdy krok ma swoje powikłanie.')
steps = [
    ('1. KOŚĆ', ['gdzie jest otwór', 'i jak gruba korówka']),
    ('2. NERW', ['co dokładnie', 'zdrętwieje']),
    ('3. NACZYNIE', ['co leży obok', '→ aspiracja']),
    ('4. LEK', ['blok kanału Na⁺', 'zależny od pH']),
    ('5. WAZOKONSTR.', ['trzyma lek', 'w miejscu']),
    ('6. POWIKŁANIE', ['co pójdzie nie tak', 'i co wtedy']),
]
kinds = ['bx', 'en', 'pr', 'en', 'pr', 'dr']
x = 14
for i, (h, sub) in enumerate(steps):
    d.box(x, 40, 124, 74, [h] + sub, kinds[i])
    if i < 5:
        d.arrow(x + 124, 77, x + 140, 77)
    x += 140
d.text(430, 24, 'Każdy temat z listy prowadzącego to jeden przystanek na tej drodze', 'tz', 'middle')
rows = [
    ('Część I', 'kości · zatoka · nerw V · tętnice · chłonka · ślinianki · podniebienie'),
    ('Część II', 'leki · mechanizm i zapalenie · wazokonstryktory · aspiracja i siarczyny · powikłania · anafilaksja · ciąża'),
]
d.box(14, 140, 832, 44, [rows[0][0] + ': teren, przez który idzie igła', rows[0][1]], 'bx')
d.box(14, 194, 832, 44, [rows[1][0] + ': co wstrzykujesz i co z tego wynika', rows[1][1]], 'bx')
d.write(OUT, 'r_sworzen.svg')

# 2. Mechanizm + pH ---------------------------------------------------------------
d = D(860, 400, 'Jak anestetyk dociera do kanału sodowego i dlaczego zapalenie to psuje',
      'Lewy panel: przy pH 7,4 dużo wolnej zasady B przechodzi przez błonę aksonu, w środku przyłącza proton i jako kation BH+ '
      'blokuje kanał sodowy od strony cytoplazmy. Prawy panel: w zapaleniu pH spada do około 6, prawie cały lek jest w formie BH+, '
      'która nie przechodzi przez błonę, więc do kanału dociera za mało leku.')
for ox, title, ph, nB, nBH, ok in [(14, 'TKANKA ZDROWA', 'pH ≈ 7,4', 'dużo B', 'część BH⁺', True),
                                   (440, 'OGNISKO ZAPALNE', 'pH ≈ 6', 'mało B', 'prawie wszystko BH⁺', False)]:
    d.zone(ox, 10, 406, 380, title)
    d.text(ox + 394, 30, ph, 'tb', 'end')
    # zewnątrz
    d.box(ox + 30, 52, 120, 44, ['B', nB + ' (niezjonizowana)'], 'pr')
    d.box(ox + 230, 52, 150, 44, ['BH⁺', nBH], 'bx')
    d.arrow(ox + 150, 68, ox + 228, 68, both=True)
    d.text(ox + 189, 88, '+H⁺ / −H⁺', 'ts', 'middle')
    # błona
    d.membrane(ox + 16, 150, ox + 392, 150)
    d.text(ox + 24, 140, 'błona aksonu (lipidy)', 'ts')
    # kanał
    d.box(ox + 270, 128, 70, 44, ['Nav', 'kanał Na⁺'], 'en')
    if ok:
        d.arrow(ox + 90, 98, ox + 90, 200, 'dyfuzja przez lipidy', lx=ox + 98, ly=160)
    else:
        d.path(f'M{ox + 90},98 L{ox + 90},138', arrow=False, cls='ld')
        d.text(ox + 98, 124, 'za mało B, żeby przejść', 'ts')
    d.block(ox + 305, 98, ox + 305, 124)
    d.text(ox + 314, 116, 'BH⁺ nie przenika', 'ts')
    # wnętrze
    d.box(ox + 30, 204, 120, 44, ['B → BH⁺', 'w aksoplazmie'], 'pr' if ok else 'bx')
    if ok:
        d.stim(ox + 150, 226, ox + 286, 176)
        d.text(ox + 196, 214, 'BH⁺ zatyka kanał', 'td')
        d.text(ox + 196, 228, 'od środka', 'td')
        d.box(ox + 30, 280, 350, 92, ['Skutek: znieczulenie', 'Na⁺ nie wpada → brak depolaryzacji do progu',
                                       '→ brak potencjału czynnościowego', '→ impuls bólowy nie dochodzi do OUN'], 'en')
    else:
        d.box(ox + 30, 280, 350, 92, ['Skutek: „nie łapie”', 'mało leku w kanale + przekrwienie wypłukuje lek',
                                       '+ uczulone nocyceptory (PGE₂, kanały Nav1.8)', '→ znieczulaj z dala: przewodowo'], 'dr')
d.write(OUT, 'r_mechanizm_ph.svg')

# 3. Drzewo nerwu V ---------------------------------------------------------------
d = D(860, 560, 'Nerw trójdzielny: od zwoju do zęba',
      'Drzewo gałęzi nerwu trójdzielnego istotnych w stomatologii: V1 przez szczelinę oczodołową górną, V2 przez otwór okrągły '
      'z gałęziami do zębów górnych i podniebienia, V3 przez otwór owalny z nerwem zębodołowym dolnym, językowym, policzkowym '
      'i uszno-skroniowym.')
d.box(330, 12, 200, 46, ['zwój trójdzielny (Gassera)', 'piramida k. skroniowej'], 'pr')
cols = [(20, 'V1 oczny', 'szczelina oczodołowa górna', 'tylko czuciowy'),
        (300, 'V2 szczękowy', 'otwór okrągły', 'tylko czuciowy'),
        (590, 'V3 żuchwowy', 'otwór owalny', 'czuciowy + RUCHOWY')]
for x, n, otw, typ in cols:
    d.box(x, 92, 250, 52, [n, otw + ' · ' + typ], 'en')
    d.path(f'M430,58 L430,74 L{x + 125},74 L{x + 125},90')
d.box(20, 172, 250, 92, ['czoło, powieka górna, grzbiet nosa,', 'rogówka (odruch rogówkowy)', 'w stomatologii: tylko orientacyjnie',
                         '(zakres ocen przy urazach)'], 'bx', bold_first=False)
d.arrow(145, 144, 145, 170)
# V2
v2 = [('zębodołowe górne tylne (PSA)', '7, 8 i 6 (bez korzenia MB) · przez guz szczęki'),
      ('zębodołowa górna środkowa (MSA)', '4, 5, korzeń MB 6 · niestała'),
      ('zębodołowe górne przednie (ASA)', '1, 2, 3 · z n. podoczodołowego'),
      ('n. podoczodołowy (koniec)', 'powieka dolna, skrzydło nosa, warga górna'),
      ('n. podniebienny większy', 'podniebienie od 8 do 3 + dziąsło podn.'),
      ('n. nosowo-podniebienny', 'podniebienie przed kłami (brodawka)'),
      ('nn. podniebienne mniejsze', 'podniebienie miękkie')]
y = 166
for a, b in v2:
    d.box(300, y, 270, 46, [a, b], 'bx')
    d.path(f'M290,{y + 23} L300,{y + 23}', arrow=False)
    y += 54
d.line(290, 144, 290, y - 31)
d.line(425, 144, 425, 156); d.line(425, 156, 290, 156)
# V3
v3 = [('n. zębodołowy dolny (IAN)', 'wszystkie zęby dolne + dziąsło wargowe przed 5'),
      ('  ↳ n. bródkowy', 'warga dolna, bródka, dziąsło 1–5 od przedsionka'),
      ('  ↳ n. żuchwowo-gnykowy (ruchowy)', 'odchodzi PRZED otworem żuchwy'),
      ('n. językowy', '2/3 przednie języka, dno j. ustnej, dziąsło językowe'),
      ('n. policzkowy (długi)', 'policzek + dziąsło przedsionkowe trzonowców'),
      ('n. uszno-skroniowy', 'skroń, małżowina, staw s-ż, ślinianka przyuszna'),
      ('gałęzie ruchowe', 'mm. żucia, napinacze, żuchwowo-gnykowy')]
y = 166
for a, b in v3:
    d.box(590, y, 250, 46, [a, b], 'bx' if 'ruchow' not in a else 'pr')
    d.path(f'M580,{y + 23} L590,{y + 23}', arrow=False)
    y += 54
d.line(580, 144, 580, y - 31)
d.line(715, 144, 715, 156); d.line(715, 156, 580, 156)
d.box(20, 290, 250, 124, ['Reguła kciuka', 'zęby górne = 3 nerwy zębodołowe (V2)', 'zęby dolne = 1 nerw zębodołowy (V3)',
                           'podniebienie = 2 nerwy (V2)', 'tkanki dolne = IAN + językowy', '+ policzkowy (3 nerwy z V3)'], 'pr')
d.write(OUT, 'r_nerw_v.svg')

# 4. Połączenie vs przetoka --------------------------------------------------------
d = D(860, 300, 'Połączenie ustno-zatokowe a przetoka',
      'Po ekstrakcji zęba bocznego szczęki może powstać otwór do zatoki. Świeże połączenie to rana, bez nabłonka. Jeśli się nie zamknie, '
      'nabłonek jamy ustnej i zatoki wrasta w kanał i po kilku dniach do tygodni powstaje przetoka – trwały kanał wysłany nabłonkiem, '
      'który sam się już nie zagoi.')
d.box(14, 20, 150, 58, ['Ekstrakcja 6/7', '(też 5, 8)'], 'bx')
d.box(200, 20, 200, 58, ['POŁĄCZENIE (OAC)', 'świeży ubytek, ściany = rana', 'brak nabłonka'], 'pr')
d.arrow(164, 49, 198, 49)
d.box(450, 2, 190, 52, ['mały (≈ < 2 mm), czysty', 'skrzep → zagoi się sam'], 'en')
d.box(450, 66, 190, 52, ['duży / zakażony / zostawiony', 'skrzep nie utrzyma się'], 'dr')
d.arrow(400, 40, 448, 28); d.arrow(400, 58, 448, 92)
d.box(680, 66, 166, 52, ['PRZETOKA (OAF)', 'kanał wysłany nabłonkiem'], 'dr')
d.arrow(640, 92, 678, 92, 'dni–tygodnie')
d.box(14, 150, 400, 136, ['Jak rozpoznać', 'próba nosowa Valsalvy: zatkaj nos, dmuchnij →', 'bąbelki/świst w zębodole, krew się pieni',
                           'przetoka: przewlekle – płyny z ust do nosa, nosowanie,', 'jednostronny katar, przewlekłe zapalenie zatoki',
                           'NIE sonduj na siłę i NIE płucz zatoki przez ubytek'], 'bx', align='start')
d.box(440, 150, 406, 136, ['Co robisz', 'połączenie: zamknij od razu (skrzep / plastyka płatem', 'przedsionkowym Rehrmanna), zalecenia „zatokowe”:',
                            'nie wydmuchiwać nosa, kichać z otwartymi ustami', 'przetoka: najpierw wyleczyć zatokę, potem wyciąć', 'nabłonkowy kanał i zamknąć plastyką'], 'en', align='start')
d.write(OUT, 'r_oac_oaf.svg')

# 5. Warga drętwa, ząb boli -------------------------------------------------------
d = D(860, 330, 'Warga zdrętwiała, a ząb dalej boli – przyczyny',
      'Drętwienie wargi dowodzi tylko, że lek dotarł do włókien nerwu bródkowego. Ząb może dalej boleć z pięciu powodów: dodatkowe unerwienie, '
      'zapalenie miazgi, zbyt niski lub płytki depozyt (teoria rdzenia), anatomia kanału oraz za mało czasu lub leku.')
d.box(300, 12, 260, 56, ['Warga drętwa, ząb boli', 'IANB „zadziałało” tylko częściowo'], 'dr')
causes = [
    (14, 'Dodatkowe unerwienie', ['n. żuchwowo-gnykowy (otworki', 'językowe), n. policzkowy,', 'n. uszno-skroniowy, włókna', 'strony przeciwnej (siekacze)']),
    (186, 'Zapalenie miazgi', ['kwaśne pH → mało wolnej zasady', 'nocyceptory uczulone (PGE₂)', 'kanały Nav1.8 oporne', 'na anestetyk']),
    (358, 'Teoria rdzenia', ['włókna do wargi leżą', 'na obwodzie pnia, do zębów', 'trzonowych głębiej → lek', 'nie zdążył dojść']),
    (530, 'Anatomia', ['otwór żuchwy wyżej/niżej', 'podwójny kanał (bifid)', 'otwór zatrzonowcowy', 'gruba korówka (kresa skośna)']),
    (702, 'Czas i dawka', ['za wcześnie zacząłeś', '(odczekaj 5–10 min)', 'za mało leku, lek', 'przeterminowany / ciepły']),
]
for x, h, ls in causes:
    d.box(x, 108, 158, 108, [h] + ls, 'bx')
    d.path(f'M430,68 L430,86 L{x + 79},86 L{x + 79},106')
d.box(14, 238, 832, 80, ['Co robisz', 'odczekaj → policzkowy / językowy osobno → powtórz IANB wyżej (Gow-Gates) → śródwięzadłowe lub śródkostne',
                         '→ w ostrym zapaleniu miazgi: domiazgowe po otwarciu komory; przed zabiegiem rozważ ibuprofen (zwiększa skuteczność IANB)'], 'en', align='start')
d.write(OUT, 'r_warga_zab.svg')

# 6. Anafilaksja – algorytm ------------------------------------------------------
d = D(860, 470, 'Anafilaksja w gabinecie – algorytm',
      'Rozpoznanie: nagłe objawy skórne, oddechowe, krążeniowe lub pokarmowe po ekspozycji. Kolejność: przerwij, wezwij pomoc, ułóż, ABC, '
      'adrenalina domięśniowo w przednio-boczną część uda, tlen, dostęp dożylny i płyny, dopiero potem glikokortykosteroid, lek '
      'przeciwhistaminowy i salbutamol.')
d.box(14, 12, 832, 60, ['ROZPOZNANIE: minuty po wstrzyknięciu', 'pokrzywka / obrzęk warg, języka · świst, stridor, chrypka · spadek ciśnienia, tachykardia · ból brzucha, wymioty',
                        'skóra może być CZYSTA – nie czekaj na pokrzywkę'], 'dr')
seq = [('1. Przerwij', 'wyjmij igłę, nic więcej nie podawaj'),
       ('2. Wezwij pomoc', '112 / ZRM'),
       ('3. Ułóż', 'płasko, nogi w górę · duszność: półsiedząco · ciąża: lewy bok'),
       ('4. ABC', 'drogi oddechowe, oddech, tętno · NZK → RKO')]
y = 92
for a, b in seq:
    d.box(14, y, 400, 40, [a, b], 'bx')
    if y > 92:
        d.arrow(214, y - 12, 214, y - 2)
    y += 52
d.box(446, 92, 400, 92, ['5. ADRENALINA i.m. – TERAZ', '0,5 mg (0,5 ml roztworu 1 mg/ml) dorosły · 0,3 mg ampułkostrzykawka',
                           'przednio-boczna część uda (nie pośladek, nie s.c.)', 'brak poprawy → powtórz co 5 min'], 'pr')
d.arrow(414, 112, 444, 128)
d.box(446, 200, 400, 40, ['6. Tlen', '10–15 l/min przez maskę'], 'en')
d.box(446, 252, 400, 40, ['7. Dostęp i płyny', '2 duże wenflony · 0,9% NaCl / krystaloid, szybko'], 'en')
d.arrow(646, 184, 646, 198); d.arrow(646, 240, 646, 250)
d.box(14, 312, 832, 66, ['8. Leki DRUGIEGO rzutu (nigdy zamiast adrenaliny)', 'glikokortykosteroid (deksametazon 8 mg / hydrokortyzon 200–400 mg) · lek przeciwhistaminowy',
                         '· salbutamol przy świście (skurcz oskrzeli)'], 'bx')
d.arrow(646, 292, 646, 310)
d.box(14, 396, 832, 62, ['Nie myl z:', 'omdleniem wazowagalnym (bladość, BRADYKARDIA, szybki powrót po ułożeniu, brak świstu/pokrzywki) ·',
                         'reakcją na adrenalinę (kołatanie, drżenie, lęk; mija w minutach) · LAST (drętwienie ust, metaliczny smak, drgawki)'], 'pr', align='start')
d.write(OUT, 'r_anafilaksja.svg')

# 7. Wazokonstryktor – łańcuch ---------------------------------------------------------
d = D(860, 230, 'Po co wazokonstryktor',
      'Anestetyk sam rozszerza naczynia, więc szybko ucieka do krwi: działa krótko, słabo, jest bardziej toksyczny i pole krwawi. '
      'Adrenalina obkurcza naczynia, lek zostaje w miejscu dłużej: znieczulenie głębsze i dłuższe, mniejsze stężenie we krwi, mniejsza dawka, sucho w polu.')
top = [('Anestetyk', 'rozszerza naczynia'), ('szybkie wchłanianie', 'lek ucieka do krwi'), ('KRÓTKO + SŁABO', '+ toksyczność + krwawienie')]
x = 14
for i, (a, b) in enumerate(top):
    d.box(x, 20, 260, 52, [a, b], ['bx', 'bx', 'dr'][i])
    if i < 2:
        d.arrow(x + 260, 46, x + 284, 46)
    x += 286
bot = [('+ adrenalina (α₁)', 'skurcz naczyń w miejscu'), ('wolne wchłanianie', 'lek siedzi przy nerwie'), ('DŁUŻEJ + GŁĘBIEJ', 'mniej leku · mniej toksycznie · sucho')]
x = 14
for i, (a, b) in enumerate(bot):
    d.box(x, 120, 260, 52, [a, b], ['pr', 'en', 'en'][i])
    if i < 2:
        d.arrow(x + 260, 146, x + 284, 146)
    x += 286
d.text(430, 106, 'dlatego prawie każda karpula w chirurgii ma wazokonstryktor', 'tz', 'middle')
d.text(430, 206, 'cena: działanie ogólne (β₁ serce, α₁ ciśnienie) + siarczyn jako konserwant adrenaliny', 'ts', 'middle')
d.write(OUT, 'r_wazokonstryktor.svg')
