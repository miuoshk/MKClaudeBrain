# Raport: baza CEM stomatologia dziecięca (2026-10-22)

Źródło: oficjalna baza CEM LDEK „Stomatologia dziecięca” — cz. 1 (zmod. 01.06.2026, 375 pyt., numeracja 1–380, luki w źródle: 2, 9, 15, 97, 217) i cz. 2 (zmod. 01.06.2026, 118 pyt., numeracja 1–120, luki: 40, 79). Razem **493 pytania** w Supabase, `source='cem'`, `source_exam='Baza pytań LDEK (CEM) — stomatologia dziecięca'`, `batch_label='cem_ped_ldek_2026/1'`, `source_code` CEM-PED1-NNN / CEM-PED2-NNN (numer = oryginalny numer CEM), wszystkie aktywne, `blocks_status='reviewed'` (UFO 3.0.2). Dowody: Olczak-Kowalczyk, Szczepańska, Kaczmarek (red.), *Współczesna stomatologia wieku rozwojowego*, 2017 — 19 rozdziałów TXT z Drive (Stomatologia dziecięca/.txt), znaczniki stron [s.NNN].

## Co zrobiono
- Parsowanie PDF → konwencja bazy CEM (stwierdzenia `1)` w trzonie, zestawy „1, 2 i 3”, opcje a–e bez kropek, bez „Prawidłowa odpowiedź to:”). **Treść bez zmian merytorycznych** poza 7 zgłoszonymi niżej.
- Formatowanie: indeksy w LaTeX (CEM-PED1-007 `$10^6$`, CEM-PED1-191 `$mm^2$`, CEM-PED1-116 notacja zębów $i_1$, $i^1$ …); tabele-ryciny przepisane na tekst (CEM-PED1-244 kolory przebarwień, CEM-PED1-224 i CEM-PED2-012 listy dopasowań rozbite na linie) — **żadne pytanie nie wymaga ryciny**.
- Klucze rozwiązane (CEM ich nie podaje): 13 pisarzy z podręcznikiem (ślepe rozwiązanie → książka → klucz, temat, bloki UFO) + 4 ślepych recenzentów bez wglądu w klucze. Zgodność w 1. rundzie **479/493 (97%)**; 14 rozbieżności rozstrzygnięte (2 klucze zmienione), końcowo 481/493.
- Zasada „opcja A” (decyzja właściciela): klucz = odpowiedź podręcznikowa, której oczekuje CEM; gdy dzisiejsze wytyczne się różnią, w blokach rzeczowy akapit o aktualnym stanie wiedzy (lista „Aktualność” niżej).
- Tematy wg rozdziału z głównym dowodem (nie wg kolejności w CEM). Pytania trafiły do istniejących tematów PED-01…19 obok 1060 pytań autorskich.
- Typy: 353 SBA (w tym kolejności, dopasowania, notacja i zestawy bez dokładnego zbioru prawdziwych — jako T-ZEST), 140 statement_set. Klucze: a 103, b 119, c 96, d 90, e 85. Tasowanie wyłączone: 90 (opcje z literami, „wszystkie/żadne wymienione”, kolejności, dopasowania).
- Bramki na całości: verify_source 2 469 cytatów — 0 niepotwierdzonych; build 0 BŁĄD; audyt UFO --strict 0 FAIL / 0 WARN; check_cem_tresc — 0 niezgłoszonych różnic treści względem PDF.
- Wdrożenie: INSERT z samonumeracją ID per temat (CTE MAX+ROW_NUMBER), idempotentny po `source_code`. Kontrola po wgraniu: hash każdego wiersza (treść, opcje, klucz, bloki, temat, tasowanie) liczony w Postgresie = lokalny — hash zbiorczy `2023fa4b8e768ce32e360cf9367820cc` identyczny; 493/493 aktywne, `explanation` wyrenderowane (trigger), `question_count` = liczba aktywnych w 19/19 tematach.

## Rozkład na tematy (nowe CEM)
- PED-01 Rozwój zęba, przyzębia i błony śluzowej: 11
- PED-02 Mechanizm wyrzynania: 11
- PED-03 Morfologia i fizjologia zębów: 4
- PED-04 Mikrobiom: 1
- PED-05 Parafunkcje: 1
- PED-06 Patologie rozwoju twarzoczaszki: 81
- PED-07 Dziecko jako pacjent: 18
- PED-08 Choroby twardych tkanek: 33
- PED-09 Leczenie próchnicy: 52
- PED-10 Profilaktyka próchnicy: 45
- PED-11 Żywienie: 3
- PED-12 Choroby miazgi: 76
- PED-13 Urazy: 84
- PED-14 Choroby infekcyjne, zmiany nieinfekcyjne: 16
- PED-15 Stany przednowotworowe: 9
- PED-16 Przyzębie: 8
- PED-17 Dzieci niepełnosprawne i z chorobami ogólnymi: 38
- PED-18 Zapalenia twarzoczaszki: 1
- PED-19 Ekstrakcje: 1

## Rozstrzygnięcia rozbieżności (pisarz vs ślepy recenzent)
- **CEM-PED1-073 → d** (było a): książka zleca antybiotyk ogólnie tylko po replantacji zęba wybitego; wtłoczenie nie jest wskazaniem (zgodnie z IADT 2020).
- **CEM-PED2-026 → d** (było c): popromienne zapalenie błony śluzowej narasta w 2. tygodniu radioterapii; książka podaje ~7 dni tylko dla chemioterapii (pisarz i recenzent ślepo wskazali d).
- Utrzymane klucze pisarzy (mocniejsze oparcie w tekście, recenzent zwykle z pewnością 1–2): 003 a, 014 e, 023 a, 035 b, 055 e, 071 b, 082 a, 340 e, 358 d, 372 b, 378 d; 182 — patrz zmiany treści.

## Zmiany treści względem CEM
- **CEM-PED1-047** (klucz a): odwołanie pozycyjne „…powyższ…” → „…wymienion…” — konwencja bazy (opcje tasowane)
- **CEM-PED1-182** (klucz e): E. „1, 3 i 5” → „1, 3, 4 i 5” — stwierdzenia 4 i 5 są prawdziwe (opóźnione wyrzynanie wśród objawów towarzyszących AI, jama zęba prawidłowa lub poszerzona w postaci hipoplastycznej), więc w oryginale zestawy „1, 3 i 4” oraz „1, 3 i 5” były równie obronne i żaden nie odpowiadał zbiorowi prawdziwych stwierdzeń [s.160]
- **CEM-PED1-346** (klucz c): opcja B „występuje częściej w odcinku przednim szczęki niż w odcinkach bocznych” → „występuje rzadziej w odcinku przednim szczęki niż w odcinkach bocznych” — w oryginalnym brzmieniu B i C są równie prawdziwe (hiperdoncja „częściej w odcinku przednim szczęki niż w bocznych” oraz zęby dysmorficzne i eumorficzne) [s.138]
- **CEM-PED2-104** (klucz d): odwołanie pozycyjne „…powyższ…” → „…wymienion…” — konwencja bazy (opcje tasowane)
- **CEM-PED1-078** (klucz a): odwołanie pozycyjne „…powyższ…” → „…wymienion…” — konwencja bazy (opcje tasowane)
- **CEM-PED1-271** (klucz b): odwołanie pozycyjne „…powyższ…” → „…wymienion…” — konwencja bazy (opcje tasowane)
- **CEM-PED1-314** (klucz a): odwołanie pozycyjne „…powyższ…” → „…wymienion…” — konwencja bazy (opcje tasowane)

## Aktualność — klucz podręcznikowy, dzisiejsze wytyczne inaczej (opisane w blokach)
- **CEM-PED1-068** → d: współczesne wytyczne (AAPD 2017) opisują SDF jako niezabiegową metodę zatrzymywania próchnicy (caries arrest), a nie tylko jako „impregnację” stosowaną w braku współpracy
- **CEM-PED1-156** → c: rozporządzenie UE 2017/852 zakazuje amalgamatu u dzieci poniżej 15 lat od 1.07.2018, a rozporządzenie UE 2024/1849 wprowadza zakaz stosowania od 1.01.2025
- **CEM-PED1-104** → c: nowsze prace opisują zmniejszoną wrażliwość części bakterii na chlorheksydynę (tzw. adaptacja), podręcznik wyklucza oporność
- **CEM-PED1-084** → b: obecne zalecenia (AAPD) dopuszczają MTA i inne cementy krzemianowo-wapniowe także jako materiał w pośrednim pokryciu miazgi.
- **CEM-PED1-163** → c: wytyczne EAPD (2022) preferują w pulpotomii zębów mlecznych MTA i inne cementy krzemianowo-wapniowe, a formokrezol jest wycofywany z powodu toksyczności formaldehydu.
- **CEM-PED1-191** → d: wytyczne EAPD (2022) preferują w pulpotomii zębów mlecznych MTA i inne cementy krzemianowo-wapniowe, a formokrezol jest wycofywany z powodu toksyczności formaldehydu.
- **CEM-PED1-200** → e: wytyczne AAE dotyczące leczenia regeneracyjnego zalecają płukanie 1,5% NaOCl i jako wkładkę Ca(OH)2 albo pastę dwu- lub trójantybiotykową w niskim stężeniu.
- **CEM-PED1-230** → c: formaldehyd sklasyfikowano jako kancerogen grupy 1 (IARC), a wytyczne EAPD (2022) preferują w pulpotomii zębów mlecznych MTA i cementy krzemianowo-wapniowe.
- **CEM-PED1-261** → c: IARC (2004) sklasyfikowała formaldehyd jako rakotwórczy dla ludzi; część nowszych wytycznych odchodzi od formokrezolu w pulpotomii zębów mlecznych
- **CEM-PED1-020** → b: IADT 2020 przy zwichnięciu bocznym zęba mlecznego zaleca szynę elastyczną na 4 tygodnie, gdy ząb po repozycji jest niestabilny; podręcznik szyny nie wymienia.
- **CEM-PED1-052** → b: IADT 2020 dopuszcza szynę elastyczną (4 tygodnie) po repozycji zwichnięcia bocznego zęba mlecznego, gdy ząb jest niestabilny; podręcznik tego nie przewiduje.
- **CEM-PED1-207** → b: wytyczne IADT (2020) nadal zalecają przy zamkniętym wierzchołku szynę elastyczną na 2 tyg. i leczenie kanałowe w ciągu 2 tyg., a ogólny antybiotyk traktują jako postępowanie o ograniczonych dowodach.
- **CEM-PED1-252** → a: wytyczne IADT (2020) nie traktują miejscowego antybiotyku przed replantacją jako kroku o udowodnionej skuteczności klinicznej.
- **CEM-PED1-324** → a: wytyczne IADT (2020) dla intruzji zęba mlecznego zalecają samoistną repozycję niezależnie od kierunku przemieszczenia, więc stwierdzenia 3 i 4 oceniane są dziś odwrotnie.
- **CEM-PED1-210** → c: AHA 2021 usunęła klindamycynę z profilaktyki IZW (działania niepożądane, C. difficile); przy alergii na penicyliny azytromycyna, klarytromycyna lub doksycyklina.
- **CEM-PED1-296** → a: nowsze zalecenia (MASCC/ISOO) wiążą ryzyko martwicy popromiennej z dawką w okolicy zęba i uznają dowody na rutynową antybiotykoterapię po radioterapii za ograniczone.
- **CEM-PED1-316** → b: nowsze zalecenia (MASCC/ISOO) wiążą ryzyko martwicy popromiennej z dawką w okolicy zęba i uznają dowody na rutynową antybiotykoterapię po radioterapii za ograniczone.
- **CEM-PED1-355** → d: nowsze zalecenia (MASCC/ISOO) wiążą ryzyko martwicy popromiennej z dawką w okolicy zęba i uznają dowody na rutynową antybiotykoterapię po radioterapii za ograniczone.
- **CEM-PED1-365** → c: nowsze zalecenia (MASCC/ISOO) wiążą ryzyko martwicy popromiennej z dawką w okolicy zęba i uznają dowody na rutynową antybiotykoterapię po radioterapii za ograniczone.
- **CEM-PED2-023** → c: klasyfikacje WHO (2022) i ICC (2022) stosują dla ostrych białaczek próg co najmniej 20% blastów; część autorów przyjmuje go także w ALL.
- **CEM-PED2-092** → b: wytyczne IADT (2020) uznają korzyść z ogólnoustrojowego antybiotyku po replantacji za niepewną i pozostawiają decyzję lekarzowi.

## Spory klucza o sile średniej/wysokiej — do ewentualnej recenzji klinicznej
- **CEM-PED1-012** → c: [siła: średnia] Tabela podaje dla tego zęba szeroki zakres 10.–12. (oraz 8.–12.) rok, więc przedział 11.–12. też mieści się w normie; klucz wygrywa jako typowy termin i dlatego, że ząb wyprzedza drugi przedtrzonowiec i kieł szczęki.
- **CEM-PED1-050** → d: [siła: wysoka] Żaden zestaw nie odpowiada dokładnie opisowi: krzywica i hipofosfatazja pojawiają się tylko jako choroby z powiększonymi komorami do różnicowania z taurodontyzmem, a amelogenesis imperfecta (stwierdzenie 5) jest wprost wymieniona wśród chorób z taurodontyzmem; zestaw 1, 3 i 4 wybrany jako najlepszy z dostępnych, …
- **CEM-PED1-121** → b: [siła: średnia] Opcja o „wyglądzie zębów prawidłowych” też budzi wątpliwość, bo korony tych zębów są mniejsze i często przebarwione; rozstrzyga to, że teza o zębach dodatkowych jest wprost sprzeczna z odsetkiem 85–90% zębów mlecznych, a „wygląd zębów prawidłowych” da się czytać jako budowę zęba szeregu.
- **CEM-PED1-182** → e: [siła: średnia] W oryginale CEM zapewne uznawał zestaw 1, 3 i 4; poszerzona jama zęba w postaci hipoplastycznej jest jednak opisana wprost, a opóźnione wyrzynanie tylko jako objaw towarzyszący AI ogólnie, więc bez zmiany zestawu dwie opcje byłyby równie obronne.
- **CEM-PED1-196** → c: [siła: średnia] Stwierdzenie 4 jest wątpliwe, bo zespół Pierre’a Robina wymieniono wśród zespołów z agenezją zębów; zestaw 2 i 4 wybrano jako najlepszy z dostępnych, bo jako jedyny nie zawiera stanów z typową hipodoncją (dysplazja ektodermalna, rozszczepy, zespół Downa).
- **CEM-PED1-328** → b: [siła: średnia] zestaw z dużą jamą, krótkim korzeniem, zębami stożkowatymi i taurodontycznymi też ma oparcie, bo taurodontyzm sam w sobie oznacza dużą komorę i krótkie korzenie; zestaw z zębami pieńkowatymi i stożkowatymi oraz taurodontyzmem odpowiada dosłownie wyliczeniu objawów i nie zawiera cechy spornej
- **CEM-PED1-375** → d: [siła: średnia] w piśmiennictwie pojawia się palenie tytoniu przez matkę jako możliwy czynnik prenatalny MIH, co broniłoby zestawu A, B i C; opis etiologii ogranicza się do czynników ogólnych z pierwszych trzech lat życia, więc wygrywa zestaw A i B
- **CEM-PED2-003** → b: [siła: średnia] źródło wymienia ogólnie guzy zębo- i niezębopochodne (co mogłoby objąć 6) i z nazwy tylko zębiaka; zestaw 1, 2 i 5 też ma oparcie, jeśli śluzaka uznać za zmianę głównie przemieszczającą zęby; żaden zestaw nie jest bezspornie dokładnym zbiorem prawdziwych stwierdzeń, dlatego forma SBA
- **CEM-PED1-340** → e: [siła: średnia] Tekst nie opisuje lusterka, skosu ani głębokości 4–5 mm, a część autorów zaleca poruszanie wargą dla odwrócenia uwagi, co osłabia zdanie o nieruchomym policzku; mimo to tylko opcja zbiorcza obejmuje pozostałe trafne kroki.
- **CEM-PED1-371** → b: [siła: średnia] Zdanie 2 ma oparcie w tabeli dawek maksymalnych (lidokaina z wazokonstryktorem 7 mg/kg wobec 2 mg/kg bez), lecz tekst wiąże wazokonstryktor ze zmniejszeniem ilości leku; nawet przy uznaniu 2 za prawdę żaden zestaw z 2 nie jest wolny od fałszu, więc 1, 3 i 4 pozostaje jedynym spójnym.
- **CEM-PED1-372** → b: [siła: średnia] Paralingwistyczne cechy głosu bywają zaliczane do komunikacji niewerbalnej, a obrazowanie nie jest wymienione wprost; za kluczem przemawia ujęcie tonu, tempa i głośności wśród zasad komunikacji werbalnej z dzieckiem.
- **CEM-PED1-149** → d: [siła: średnia] Tekst nie zawęża PRR do zębów stałych, więc mały ubytek na powierzchni żującej zęba mlecznego (opcja c) ma częściowe oparcie; za opcją d przemawia opis PRR dla zmian szkliwa i niewielkich zmian w zębinie oraz kontekst świeżo wyrżniętych zębów stałych.
- **CEM-PED1-338** → d: [siła: średnia] Próchnica głęboka jest obronna: w tabeli przykładów Si/Sta ząb 74 z utratą krawędzi brzeżnej sklasyfikowano jako 2.4 (głęboki ubytek w zębinie). Klucz wygrywa, bo pytanie dotyczy zęba mlecznego, w którym cienka zębina nad wydatnymi rogami miazgi czyni objęcie miazgi najbardziej prawdopodobnym.
- **CEM-PED1-027** → e: [siła: średnia] Zestaw 2, 3 i 5 jest obronny przy założeniu, że brak czynników ryzyka świadczy o niskim ryzyku. Klucz wygrywa, bo w CRA niskie ryzyko wyznaczają czynniki ochronne, kwestionariusz pielęgniarski nie zawiera próchnicy wtórnej ani poziomu S. mutans, a choroba wymagająca specjalistycznej opieki sama jest czynnikiem …
- **CEM-PED1-049** → d: [siła: średnia] Źródło nie grupuje parametrów jako „środowiskowe”, więc rozstrzyga wiedza ogólna; higienę i choroby ogólne można by uznać za szerokie uwarunkowania, ale w klasycznym podziale są to parametry osobnicze, stąd 1, 2 i 5.
- **CEM-PED1-060** → d: [siła: średnia] Stwierdzenie 1 („równie wysokie”) jest uproszczeniem, bo ryzyko się zmienia i ocenę się powtarza; gdyby uznać je za fałsz, żaden zestaw nie odpowiada dokładnie prawdzie. Zestaw 3 i 5 broni się tylko przy uznaniu 5 za prawdziwe, czego źródło nie potwierdza, więc najlepszy jest zestaw 1 i 3.
- **CEM-PED1-257** → a: [siła: średnia] Za stwierdzeniem o długotrwałej ochronie przemawia zdanie o „długotrwałym działaniu kariostatycznym” uszczelniaczy szkło-jonomerowych; wygrywa jednak teza, że po wyrżnięciu zęba zastępuje się je kompozytowym.
- **CEM-PED1-317** → e: [siła: średnia] Trzon pyta, z czym wysokie ryzyko „może wystąpić w związku”, co luźno czytane obejmuje wszystkie czynniki; ścisłe kryterium CRA (wskaźniki kategorii wysokiej u dziecka > 6 lat) daje tylko 3 i 4.
- **CEM-PED2-084** → c: [siła: średnia] Cement szkło-jonomerowy modyfikowany żywicą ma według tab. 33-II odporność na wilgoć w czasie twardnienia, więc bywa obronny; opis zastosowania w zębie częściowo wyrżniętym dotyczy jednak wprost uszczelniacza konwencjonalnego.
- **CEM-PED1-226** → d: [siła: średnia] 450 mg (22,5 mg/kg) też mieści się w przedziale LD 14–28 mg/kg; klucz 300 mg, bo „prawdopodobna” dawka śmiertelna to w piśmiennictwie ok. 15 mg/kg, a 300 mg jest jedyną opcją przy dolnej granicy przedziału
- **CEM-PED1-377** → c: [siła: średnia] w badaniach in vitro arginina ogranicza biofilmy wielogatunkowe, także z udziałem P. gingivalis, więc zdanie o P. gingivalis bywa uznawane za trafne; src go nie opisuje, a zdanie o S. sanguinis ma bezpośrednie pokrycie, dlatego klucz pozostaje przy S. sanguinis
- **CEM-PED1-378** → d: [siła: średnia] klucz z wiedzy ogólnej o CCI; zestaw 3, 4 i 6 byłby obronny, gdyby choroby współistniejące uznać za samodzielny czynnik wysokiego ryzyka; w CCI przesądza hiposaliwacja (skutek choroby), a wizyta z powodu bólu jest osobnym czynnikiem
- **CEM-PED1-003** → a: [siła: średnia] część klasyfikacji zalicza przekąski skrobiowe do produktów o niskiej kariogenności, bo nie zawierają cukrów prostych; src wskazuje skrobię przetworzoną jako substrat kariogenny i podkreśla niski potencjał produktów mlecznych, więc wygrywa zestaw mleczny
- **CEM-PED1-071** → b: [siła: średnia] Zakres 2–3 miesięcy obejmuje też 3 miesiące; 2 miesiące wybrane, bo sam ZnOE jest słabszy od IRM (3–6 miesięcy) i od kilku do kilkunastu tygodni służy jako wypełnienie tymczasowe, więc 3 miesiące to dopiero granica.
- **CEM-PED1-080** → a: [siła: średnia] Sformułowanie „może sugerować” dopuszcza szerokie odczytanie, co daje oparcie opcji zbiorczej; najbliższym wnioskiem z samego objawu koronowego jest jednak początek choroby miazgi, a martwica i zmiany okołowierzchołkowe wymagają innych objawów.
- **CEM-PED1-160** → e: [siła: średnia] Ekstrakcja jest wymieniana na równi z ekstyrpacją; za pulpektomią przemawia wiek 5 lat, brak zmian na rtg i najlepszy okres dla leczenia endodontycznego.
- **CEM-PED1-184** → c: [siła: średnia] Wybrane wady serca wymienia się wśród chorób, przy których rozważa się leczenie endodontyczne, gdy ekstrakcja wymaga znieczulenia ogólnego; jednocześnie wrodzone wady serca są przeciwwskazaniem ogólnym, więc opcja bez tego zastrzeżenia przegrywa ze współpracą dziecka, która jest warunkiem leczenia.
- **CEM-PED1-222** → d: [siła: średnia] Przy obnażeniu punktowym pokrycie bezpośrednie MTA byłoby dopuszczalne; trzon nie podaje wielkości obnażenia, a amputacja jest wprost wskazana przy obnażeniu podczas opracowywania ubytku próchnicowego.
- **CEM-PED1-284** → a: [siła: średnia] wady serca i cukrzyca są wymienione warunkowo jako sytuacje przemawiające za leczeniem, co uwiarygadnia opcję „każdą z wymienionych”; bezwarunkowo wymienione są tylko zaburzenia krzepnięcia, a wrodzone wady serca figurują też wśród przeciwwskazań ogólnych
- **CEM-PED1-354** → e: [siła: średnia] apeksyfikacja MTA lub Biodentine bywa jedno- lub dwuwizytowa i mogłaby zmieścić się przed terapią; zalecenia dla pacjentów przed leczeniem przeciwnowotworowym dopuszczają jednak leczenie endodontyczne zębów z zakończonym rozwojem korzenia, a zęby ze złą prognozą usuwa się
- **CEM-PED1-360** → e: [siła: średnia] jeśli zachowane są co najmniej 2/3 korzenia, amputacja całkowita z siarczanem żelaza lub MTA jest obronna przy zapaleniu ograniczonym do komory; obie te opcje są jednak materiałowo równorzędne, co wskazuje, że rozstrzyga wiek i faza rozwoju zęba
- **CEM-PED1-369** → c: [siła: średnia] stwierdzenie 4 ma oparcie w tabeli wskazań (obnażenie punktowe wskazaniem, powyżej 1 mm przeciwwskazaniem), więc pełny zbiór prawdziwych to 1, 3 i 4, którego nie ma wśród opcji; 1 i 3 to najlepszy dostępny zestaw, bo 3 i 4 pomija najlepiej udokumentowane wskazanie urazowe
- **CEM-PED2-109** → e: [siła: średnia] metody mortalne w szerokim sensie (leczenie zęba z martwą miazgą) obejmują apeksyfikację, co uwiarygadnia opcję o procedurach apeksyfikacyjnych; trzon dotyczy jednak leczenia zapaleń, czyli żywej miazgi, a jej dewitalizacji się nie zaleca
- **CEM-PED2-113** → d: [siła: średnia] ekstyrpacja przyżyciowa częściowa bywa opisywana razem z apeksyfikacją, co wspiera zestaw 4, 5 i 6; zestaw ten zawiera jednak amputację całkowitą, po której zachodzi apeksogeneza, więc najlepszy pozostaje zestaw z samym 6
- **CEM-PED1-014** → e: [siła: średnia] trzon nie mówi wprost o ruchomości; przy nadwichnięciu elastyczne unieruchomienie na 2 tygodnie jest dopuszczalne, co wspiera zestaw 2, 3 i 5; brak opisu ruchomości i przemieszczenia przemawia za wstrząsem, dla którego unieruchomienie jest zbędne
- **CEM-PED1-035** → b: [siła: średnia] Stwierdzenie 2 jest uogólnieniem (przy wtłoczeniu < 3 mm zęba dojrzałego zaleca się reerupcję), a 4 bywa uznawane za prawdziwe, bo uszkodzenie ozębnej powstaje w chwili urazu, co dałoby zestaw 1, 3 i 4; zestaw 1, 2 i 3 najlepiej zgadza się z tab. 52-II i opisem opcji leczenia.
- **CEM-PED1-073** → d: [siła: średnia] Część starszych schematów urazowych dopuszczała antybiotyk przy wtłoczeniu zęba stałego, co wspiera zestaw 1, 3, 4 i 5; podręcznik zleca antybiotyk ogólnie tylko po replantacji, a IADT 2020 nie zaleca go przy intruzji, więc wygrywa 1, 4 i 5.
- **CEM-PED1-081** → c: [siła: średnia] Podręcznik nie wskazuje, które zwichnięcie przeważa, a w części badań najczęstsze jest nadwichnięcie lub zwichnięcie boczne; wtłoczenie przyjęto za klasycznym piśmiennictwem dla siekaczy mlecznych szczęki.
- **CEM-PED1-082** → a: [siła: średnia] Prawdziwe są dokładnie 1 i 3, a takiego zestawu brak; stwierdzenie 5 jest nieprecyzyjne (po odcięciu korony skraca się korzeń poniżej brzegu kości), ale zestaw 1, 3 i 5 wygrywa z 1, 3 i 4, bo 4 opisuje usuwanie kości, sprzeczne z celem zabiegu.
- **CEM-PED1-087** → d: [siła: średnia] Częściowa pulpotomia jest zalecana także u młodych pacjentów z uformowanym korzeniem, więc opcja z amputacją broni się; wygrywa leczenie kanałowe, bo gingiwektomię podręcznik łączy z leczeniem kanałowym i wkładem.
- **CEM-PED1-177** → b: [siła: średnia] Podręcznik pisze ogólnie, że zwiększoną ruchomość obserwuje się po złamaniu korzenia [s.564], co wspiera zestaw 2, 3 i 5; o fałszu stwierdzenia 5 przesądza kwalifikator „niezależnie od lokalizacji”, bo złamania przywierzchołkowe często dają minimalną ruchomość.
- **CEM-PED1-379** → a: [siła: średnia] Niedojrzały ząb ma cieńszą, bardziej przepuszczalną zębinę, szybszą resorpcję zapalną i ryzyko zahamowania rozwoju korzenia, więc opcja „wszystkie wymienione” ma oparcie; klucz wygrywa, bo niedojrzałość wprost wiąże się z lepszym gojeniem i rzadszym obumarciem miazgi.
- **CEM-PED1-036** → b: [siła: średnia] stwierdzenie 2 bywa uznawane za prawdziwe (skupiska pęcherzyków dają skupiska płytkich ubytków); wtedy prawdziwe byłyby 1, 2, 3 i 5, a takiego zestawu brak, więc zestaw 1, 3 i 5 pozostaje jedynym spójnym.
- **CEM-PED2-024** → a: [siła: średnia] rozsiane wykrzepianie bywa też opisywane w postaciach monocytowych z hiperleukocytozą; naciekanie dziąseł pozostaje objawem najbardziej charakterystycznym dla M4/M5 i jedynym dotyczącym jamy ustnej.
- **CEM-PED2-037** → a: [siła: średnia] obraz kliniczny postaci ostrej i przewlekłej jest taki sam; za postacią ostrą przemawia wiek dziecięcy (pleśniawki) i brak informacji o przewlekłym niedoborze odporności.
- **CEM-PED2-114** → e: [siła: średnia] zdanie o „atypowych monocytach” jest ściśle nieprecyzyjne (chodzi o atypowe limfocyty), więc bywa uznawane za fałszywe; okres inkubacji 2–6 dni jest jednak wprost sprzeczny z 30–50 dniami i stanowi błąd rozstrzygający.
- **CEM-PED1-358** → d: [siła: średnia] zdanie o zmianach barwnikowych bywa uznawane za prawdziwe (różnicowanie z czerniakiem); zdanie o owrzodzeniu jest wprost potwierdzone progiem 3 tygodni, a zmiany barwnikowe u dzieci w większości nie wymagają diagnostyki onkologicznej.
- **CEM-PED2-001** → a: [siła: średnia] ściśle leukoplakia jest zmianą, a nie stanem przednowotworowym, więc w pełni prawdziwy byłby zestaw 1 i 3, którego brak; zestaw 1, 3 i 5 jako jedyny nie zawiera choroby Kawasaki ani zwykłych postaci pęcherzowego oddzielania naskórka.
- **CEM-PED1-072** → d: [siła: średnia] rozrost dziąseł z nacieków także występuje w ostrej białaczce limfoblastycznej; krwawienie wygrywa sformułowaniem „skłonność do” i małopłytkowością wynikającą z upośledzenia szpiku.
- **CEM-PED2-023** → c: [siła: średnia] 20% bywa podawane jako próg ostrej białaczki (WHO); klucz pozostaje przy 25%, bo to klasyczne kryterium ALL w pediatrii.
- **CEM-PED2-026** → d: [siła: średnia] Opcja 7–10 dzień jest obronna, bo pierwsze owrzodzenia mogą się pojawić ok. 7. dnia; nasilenie bólu i trudności w jedzeniu po napromienianiu przypada jednak na 2. tydzień, czyli 10–14 dzień.

## Uwagi o źródle
- 127 pytań z kluczem opartym (całkowicie lub częściowo) na wiedzy ogólnej — wiersze `wiedza-ogólna` w PROJEKT. Główne luki TXT: brak rozdz. 1–2, 57–58 (guzy, nowotwory wieku dziecięcego, białaczki), systemu CariesCare International i tabeli kariogenności pokarmów.
- Tabele 30-I/30-II (ocena ryzyka próchnicy, CRA) w transkrypcji nie mają czytelnych kolumn ryzyka — klucze pytań CRA (m.in. CEM-PED1-027, -031, -128, -317, -362, CEM-PED2-039) przypisane wg AAPD; warto sprawdzić w papierowym wydaniu.
- Literówki CEM zostawione w treści (zasada oryginału), np. CEM-PED1-012 „miedzy”.

## Mapowanie CEM → ID
`select source_code, id, topic_id, correct_option_id from questions where batch_label = 'cem_ped_ldek_2026/1' order by source_code;`
Pliki robocze (sesja): `/home/claude/ped/wsad/final.jsonl` (wsad), `praca/p01–p13.txt` (bloki + PROJEKT z dowodami), `recenzja/` (ślepe odpowiedzi i rozbieżności).
