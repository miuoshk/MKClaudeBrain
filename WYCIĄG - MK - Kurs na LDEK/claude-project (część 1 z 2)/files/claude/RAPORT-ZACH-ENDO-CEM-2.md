# CEM zachowawcza + endodoncja (2026) → Kurs na LDEK — raport wsadu 2

Data: 2026-10-22 · źródło: baza pytań LDEK (CEM) „Stomatologia zachowawcza” cz. 1 (zmod. 01.06.2026, 614 pyt., nr 1–619) i cz. 2 (zmod. 18.12.2023, 145 pyt.) · dowody: podręczniki Stomatologia zachowawcza (Z01–Z23) i Endodoncja (E01–E24), txt z Drive

## Co weszło

- Cz. 1, nr 1–476 (469 pytań): **pominięte** — identyczne z wsadem `cem_zac_ldek_2026/1` (skan książki, 11.10). W bazie bez zmian, łącznie z 40 i 265, które CEM usunął w wersji 2026.
- Nowe: **286 pytań** — cz. 1 nr 477–619 (141, `source_code` CEM-ZAC-477…619, numeracja ciągła z wsadem 1) i cz. 2 (145, `CEM-ZAC2-001…145`).
- Dedup: pytania graniczne (np. 550≈161, 558≈116, 529≈459, 11 z cz. 2) mają ten sam temat, ale inne opcje → osobne pytania CEM, zostają. Wewnątrz nowych 0 dubli.
- Tematy wg treści (źródło głównego dowodu): **ZAC 181**, **END 105**. Cz. 2 nie jest samym endo — ok. 1/3 to zachowawcza.
- Typy: 158 SBA, 128 statement_set. Klucze: a 48, b 63, c 66, d 62, e 47.
- `source='cem'`, `batch_label='cem_zac_ldek_2026/2'`, `source_exam='Baza pytań LDEK (CEM) — stomatologia zachowawcza'`, bloki UFO 3.0 (`blocks_status='reviewed'`), `explanation` renderuje trigger.

## Jak rozwiązane (CEM nie podaje klucza)

- 8 pisarzy: ślepe rozwiązanie → podręcznik → klucz, temat, bloki UFO 3.0, dowody dosłowne.
- 3 ślepych recenzentów rozwiązało wszystkie 286 bez klucza: zgodność **270/286 (94%)**. 16 rozbieżności rozstrzygnięte źródłowo (niżej), 4 klucze zmienione.
- Druga ślepa runda na 13 pytaniach ze zmienioną treścią/kluczem: **13/13 zgodne**.
- Bramki na całości: build 0 błędów, audyt UFO 0 FAIL / 0 WARN, cytaty: każdy `dowód:` znaleziony dosłownie we wskazanym rozdziale; 13 pytań bez pokrycia w podręcznikach (brak-dowodu, klucz z wiedzy ogólnej): CEM-ZAC-513, CEM-ZAC-515, CEM-ZAC-524, CEM-ZAC-562, CEM-ZAC-580, CEM-ZAC2-019, CEM-ZAC2-052, CEM-ZAC2-060, CEM-ZAC2-061, CEM-ZAC2-125, CEM-ZAC2-141, CEM-ZAC2-144, CEM-ZAC2-145.
- Próba na sucho (INSERT w transakcji z ROLLBACK) przeszła: constraint bloków, render explanation, trigger question_count, ID.

## Rozstrzygnięcia rozbieżności (koordynator)

- **2-059 → d**: E15 zalicza urazy zębów do stanów nagłych w endodoncji.
- **2-075 → e**: padaczka nie jest przeciwwskazaniem do sedacji N2O; stężenia 30–40% wg praktyki (E08 podaje 5–25% dla lekkiej sedacji — spór średni).
- **2-140 → a**: E13 — ultradźwięki po opracowaniu do nr 15; E13/Z17 — EDTA naprzemiennie z NaOCl usuwa warstwę mazistą (stw. 5 fałszywe).
- **562 → b**: Geristore wymaga trawienia i systemu wiążącego, więc nie jest klasycznym RMGIC (podręczniki milczą).
- **2-077**: trzon CEM miał 4 obronne opcje → zmieniony trzon („może obniżyć PUW … w kolejnych badaniach”), klucz e (profilaktyka).
- **2-137**: stw. 5 skrócone (usunięte „i brak ropnego wysięku z kanału” — sprzeczne z Z16), klucz d.
- Utrzymane klucze pisarzy: 2-008 b, 2-040 c (E04: martwica w jednym korzeniu + złogi = fałszywie ujemny), 2-106 d (spójne z 2-048: wiek nie jest przeciwwskazaniem), 2-108 b, 2-123 c, 2-125 c, 2-139 e, 540 b, 591 a, 594 c.

## Zmiany treści względem CEM (poza literówkami OCR)

- **CEM-ZAC-567**: stw. 4 „bardziej widoczna na wilgotnej powierzchni” → „widoczna już na wilgotnej powierzchni” — w kodzie 2 zmiana jest widoczna na mokro, ale wyraźniejsza po osuszeniu; dosłownie stwierdzenie byłoby fałszywe i żaden zestaw nie byłby poprawny [Z13]
- **CEM-ZAC-587**: B. 1, 2 i 3 → B. 2 i 3 — prawdziwe są tylko stwierdzenia 2 i 3, a żadna opcja CEM nie dawała tego zestawu [Z04]
- **CEM-ZAC-594**: C. 3 i 4 → C. wszystkie wymienione — według aktualnych wytycznych (ESC 2023, AHA 2021) żaden z czterech zabiegów nie wymaga profilaktyki, więc żaden zestaw dwóch stwierdzeń nie był obronny [Z22]
- **CEM-ZAC-606**: B. 2 i 3 → B. 1, 2 i 3 — stwierdzenie 1 jest prawdziwe (wiertła Gates-Glidden usuwają gutaperkę przy opracowaniu kanału pod wkład), więc żadna opcja CEM nie obejmowała pełnego zbioru prawdziwych stwierdzeń [E21]
- **CEM-ZAC2-016**: B. „zębiniak” → „zębiak” — zębiniak to złóg w miazdze (denticulus), a guzem zawierającym miazgę jest zębiak (odontoma), wymieniany wśród nowotworów związanych z aparatem zębowym [Z16]
- **CEM-ZAC2-033**: B. „nadczynność tarczycy” → „nadczynność przytarczyc” — z resorpcjami wiąże się nadczynność przytarczyc (hyperparathyroidism), nie tarczycy; bez zmiany opcja E nie jest obronna, a pojedyncze A, C, D są równie prawdziwe [E23]
- **CEM-ZAC2-077**: trzon „…nie wywiera wpływu na obniżenie…” → „…może obniżyć… w kolejnych badaniach epidemiologicznych” — w wersji CEM cztery opcje spełniały trzon [Z08]
- **CEM-ZAC2-130**: opcja B „bezbarwny materiał zmienia kolor” → „barwny materiał zmienia kolor” — typ N2 to barwny materiał ciemniejący po związaniu, a bezbarwny materiał jest cechą N3; bez zmiany żadna opcja nie opisuje N2 poprawnie [Z05]
- **CEM-ZAC2-137**: stw. 5 — usunięto „i brak ropnego wysięku z kanału” (sprzeczne z Z16: wysięk ropny z kanału jest objawem rozpoznawczym) [Z16]

## Spory klucza o sile średniej/wysokiej — do recenzji klinicznej

- **CEM-ZAC-481** → `b`: [siła: średnia] szkliwiak może wystąpić także w przednim odcinku żuchwy, więc klinicznie żadnej zmiany nie wolno pominąć; klucz opiera się na typowej lokalizacji bocznej.
- **CEM-ZAC-501** → `b`: [siła: średnia] zdania 2 i 4 nie mają pokrycia w żadnej z książek; starsze prace wiązały próchnicę korzenia ze swoistą florą (Actinomyces), a cement z czasem gromadzi dużo fluoru, co broniłoby zestawu „3 i 4”.
- **CEM-ZAC-505** → `d`: [siła: średnia] rak prostaty i nadnerczy także bywa opisywany jako źródło przerzutów do szczęk, więc zestawy a i b są klinicznie możliwe; klucz d to jedyny zestaw w całości z klasycznej listy.
- **CEM-ZAC-525** → `d`: [siła: średnia] Przy zakażonych kanałach przeważa zalecenie leczenia dwuwizytowego z wkładką, więc stwierdzenie 4 jest obronne; występuje jednak tylko w zestawie z antybiotykiem (1 i 4), dlatego najlepszy pozostaje zestaw „tylko 3”.
- **CEM-ZAC-540** → `b`: [siła: średnia] Cariogram podaje procentową szansę uniknięcia próchnicy, a nie wprost przydział do trzech grup, więc zdanie o trzech grupach także można uznać za fałszywe; o kluczu przesądza wyraźny błąd w zdaniu o CAMBRA, spójny z kluczem CEM-ZAC-520.
- **CEM-ZAC-546** → `b`: [siła: średnia] Część opracowań zalicza do metod termomechanicznych kondensację boczną z ultradźwiękowym rozpychaczem (tarcie podnosi temperaturę), co wspierałoby zestaw 1 i 2; ćwieki dodatkowe przy kompaktorze nie są opisane wprost, a klasyfikacja metod wypeł
- **CEM-ZAC-561** → `d`: [siła: średnia] Wśród klasycznych wymogów jest odporność na wilgoć, więc stwierdzenie o braku pęcznienia może zostać uznane za prawdziwe; zestaw 1 i 3 pozostaje jednak w całości prawdziwy.
- **CEM-ZAC-580** → `a`: [siła: średnia] Bez oryginalnej tabeli klasyfikacji nie da się wykluczyć, że klasie 3 przypisano wkład przy efekcie obręczy; wariant z utratą ponad 50% korony zęba przedniego najlepiej pasuje do środka skali.
- **CEM-ZAC-591** → `a`: [siła: średnia] Stwierdzenie 1 jest kategoryczne („nie ma szans”), a remineralizacja zachodzi w przerwach między atakami kwasów także pod płytką; klucz opiera się na tym, że zatrzymanie zmiany wymaga usuwania płytki, a 3 i 4 są jednoznacznie fałszywe.
- **CEM-ZAC-593** → `a`: [siła: średnia] Opis wskazań wymienia rejon przyszyjkowy, więc stwierdzenie 3 też jest fałszywe i bronią się zestawy 2 i 3 oraz 1 i 3; klucz wybiera jedyny zestaw z dwóch bezspornie fałszywych stwierdzeń (ostrożność przy brzegu dziąsła bywa zalecana).
- **CEM-ZAC-594** → `c`: [siła: średnia] Intencją CEM był najpewniej zestaw 1 i 3 (pacjenci bez czynników ryzyka); stwierdzenia 2 i 4 są jednak prawdziwe według aktualnych wytycznych, stąd zmiana opcji.
- **CEM-ZAC-595** → `d`: [siła: średnia] „Może wykazać” dopuszcza zaostrzenie nierozpoznanego procesu przewlekłego (ropień typu Phoenix), w którym widoczne byłyby zmiany ze stwierdzeń 2 i 4; wywiad nie wskazuje jednak przebiegu przewlekłego.
- **CEM-ZAC-612** → `a`: [siła: średnia] Część badań wskazuje złamanie skrętne (zaklinowanie, nacisk) jako równie częste lub częstsze; zmęczenie cykliczne pozostaje typową odpowiedzią dla kanałów zakrzywionych.
- **CEM-ZAC2-007** → `d`: [siła: średnia] Granica między hipercementozą a naprawczym odkładaniem cementu nie jest w podręcznikach wyraźna; przy szerokiej definicji prawdziwe byłyby też 1, 2 i 5, ale takiego zestawu nie ma.
- **CEM-ZAC2-008** → `b`: [siła: średnia] Stwierdzenie 1 opisuje ankylozę nietypowo („nadmierny rozrost”); gdyby uznać je za fałszywe, a 2 za prawdziwe, broniłby się zestaw 2, 3 i 5.
- **CEM-ZAC2-010** → `d`: [siła: średnia] Zębiniaki prawdziwe tworzą czynne odontoblasty, więc część autorów traktuje je jako zmianę postępową; wtedy prawdziwe byłyby 1, 2, 3 i 5, a bliżej klucza byłby zestaw 1, 3 i 5.
- **CEM-ZAC2-013** → `b`: [siła: średnia] Część schematów stosuje amputację całkowitą także w zapaleniu częściowo nieodwracalnym (zestaw A); stanowisko ESE 2019 opisuje pulpotomię całkowitą jako opcję w zapaleniu nieodwracalnym.
- **CEM-ZAC2-017** → `b`: [siła: średnia] Rak szkliwiakowy jest histologicznie złośliwy; jeśli zaliczyć go do „grupy szkliwiaków”, stwierdzenie 5 byłoby prawdziwe i broniłby się zestaw 2 i 5.
- **CEM-ZAC2-019** → `d`: [siła: średnia] Wpływ wieku jest pośredni (wynika z czasu trwania choroby), więc opcja A także może uchodzić za cechę niezwiększającą ryzyka.
- **CEM-ZAC2-021** → `b`: [siła: średnia] Część zaleceń odradza jednoczesne stosowanie wody ozonowanej i podchlorynu (dwa silne utleniacze); wtedy prawdziwe byłoby 2 i broniłby się zestaw 2, 3 i 4.
- **CEM-ZAC2-022** → `c`: [siła: średnia] Stwierdzenie 2 nie ma pokrycia w podręcznikach; jeśli preparaty jodu uznać za długo działające, broniłby się zestaw 1, 2, 3 i 4.
- **CEM-ZAC2-025** → `c`: [siła: średnia] Kanały przyśrodkowych siekaczy szczęki opisuje się też jako szerokie (opracowywane nawet do nr 80), co podważa stwierdzenie 2; zestaw 2, 4 i 5 pozostaje jedynym spójnym z podziałem.
- **CEM-ZAC2-028** → `b`: [siła: średnia] Ćwieki opisuje się też jako plastyczne, łatwe do usunięcia i dobrze biozgodne, co przemawia za stwierdzeniami 1 i 2 (zestaw 1 i 2).
- **CEM-ZAC2-029** → `d`: [siła: średnia] Ten sam opis wspomina „dobry kontrast” metalowych ćwieków maskujący błędy wypełnienia, co przemawia za stwierdzeniem 3 (zestaw 1, 2 i 3).
- **CEM-ZAC2-040** → `c`: [siła: średnia] Część autorów zalicza częściową martwicę do przyczyn wyniku fałszywie dodatniego (żywa tkanka reaguje), co dałoby zestaw 4 i 5, którego wśród opcji nie ma; jedyny zestaw zawierający 4 i 5 to klucz.
- **CEM-ZAC2-048** → `a`: [siła: średnia] Młody wiek figuruje wśród wskazań ogólnych, a przeciwieństwo wskazań uznaje się za przeciwwskazanie, więc wiek dojrzały bywa traktowany jako przeciwwskazanie względne; pozostałe opcje to jednak przeciwwskazania silniejsze i jednoznaczne.
- **CEM-ZAC2-051** → `d`: [siła: średnia] Wiertło dostępowe bywa opisywane jako narzędzie odsłaniające ujścia, co przemawiałoby za zestawem wszystkich; nie pracuje ono jednak w ujściu kanału.
- **CEM-ZAC2-052** → `d`: [siła: średnia] Niektóre opracowania wymieniają omiatanie wśród ogólnych technik laseroterapii biostymulacyjnej, co przemawiałoby za opcją ze wszystkimi technikami.
- **CEM-ZAC2-061** → `e`: [siła: średnia] Klucz opiera się na wiedzy ogólnej: zabiegi przygotowawcze odpowiadają najbardziej zniszczonym zębom, czyli najwyższej klasie; bez dostępu do oryginału klasyfikacji nie da się wykluczyć innej numeracji.
- **CEM-ZAC2-071** → `a`: [siła: średnia] Część zaleceń odradza zwiadowcze otwieranie bruzd jako zbyt inwazyjne, co czyniłoby stwierdzenie 2 prawdziwym; zestawu 1 i 2 nie ma jednak wśród opcji.
- **CEM-ZAC2-094** → `a`: [siła: średnia] Najczęściej używana spirala łączy cechy igły Lentulo i spirali Druxa, więc opcja ze spiralą Druxa też ma oparcie.
- **CEM-ZAC2-095** → `c`: [siła: średnia] Przewlekłemu ropnemu zapaleniu mogą towarzyszyć też zmiany ziarninowe o obrazie ostro odgraniczonego ziarniniaka, co wspiera opcję z ogniskiem poniżej 8 mm z otoczką.
- **CEM-ZAC2-105** → `a`: [siła: średnia] Opis ryciny 7.17 mówi o pomiarze długości zęba na przekroju czołowym CBCT, więc opcja z płaszczyzną czołową też ma oparcie.
- **CEM-ZAC2-106** → `d`: [siła: średnia] Tekst endodoncji uznaje młody wiek za wskazanie ogólne, a przeciwwskazaniem nazywa przeciwieństwo wskazań ogólnych, co wspiera zestawy ze stwierdzeniem 4; współczesne zalecenia nie traktują wieku jako przeciwwskazania.
- **CEM-ZAC2-107** → `a`: [siła: średnia] Oba podręczniki opisują płukanie i tamowanie krwawienia solą fizjologiczną, co wspiera zestaw 1, 3 i 5; klucz oparto na nowszych zaleceniach z NaOCl, z których pochodzi termin „klasa II”.
- **CEM-ZAC2-110** → `c`: [siła: średnia] E15 opisuje preparat antybiotykowo-steroidowy także w opracowanym kanale, co zbliża opcję e (bez oparcia dla jodoformu); współczesne zalecenia preferują Ca(OH)2 międzywizytowo, co wspiera opcję b.
- **CEM-ZAC2-111** → `d`: [siła: średnia] Klucz ustalony głównie przez eliminację (4 i 5 fałszywe); część opisów dopuszcza blednięcie także przy odruchowym skurczu tętnicy bez wazokonstryktora, co broniłoby stwierdzenia 1, ale zestaw 1, 2, 3 nie występuje wśród opcji.
- **CEM-ZAC2-112** → `c`: [siła: średnia] Część źródeł uznaje za prawidłowy ból ustępujący w ciągu 1–2 s, co czyniłoby stwierdzenie 2 prawdziwym; zestawu 1, 2 i 3 nie ma jednak wśród opcji.
- **CEM-ZAC2-115** → `d`: [siła: średnia] Część piśmiennictwa podaje dla niższych stężeń wydłużony czas kontaktu (ok. 30 min i dłużej), co wspierałoby stwierdzenie 2 i opcję a; stwierdzenie 1 jest prawdziwe tylko jako dolna granica (zalecane ok. 10 ml).
- **CEM-ZAC2-123** → `c`: [siła: średnia] Według ICDAS/ICCMS zmiana bez ubytku w zewnętrznej 1/3 zębiny może być leczona nieinwazyjnie, co wspiera opcję b; trzon nie podaje, czy w zębie 25 jest ubytek kliniczny.
- **CEM-ZAC2-125** → `c`: [siła: średnia] W protokole CAMBRA badanie śliny przy umiarkowanym ryzyku jest głównie badaniem wyjściowym, co podważa stwierdzenie 3; pozostałe zestawy zawierają jednak wyraźniejsze błędy odstępów.
- **CEM-ZAC2-138** → `c`: [siła: średnia] Dwa korzenie i dodatkowy kanał opisuje się znacznie częściej w kle żuchwy (E06: postać dwukorzeniowa, 94% typu I), co wspiera opcję d; za kłem szczęki przemawia wymiar przedsionkowo-podniebienny i powierzchnia podniebienna.
- **CEM-ZAC2-139** → `e`: [siła: średnia] E16 opisuje w drugiej wizycie usuwanie zębiny do braku zarysowania zgłębnikiem (twardej), co wspiera stwierdzenie 2 i opcję a; klucz opiera się na terminologii ESE (zębina zbita).
- **CEM-ZAC2-142** → `c`: [siła: średnia] Wytyczne ESC (2023) nie obejmują cukrzycy profilaktyką przeciw IZW, a obejmują zastawki wszczepione przezskórnie (opcja a); klucz opiera się na szerokiej grupie ryzyka z Z22, która wymienia cukrzycę.
- **CEM-ZAC2-145** → `a`: [siła: średnia] Z04 opisuje uwalnianie z macierzy zębiny BMP i TGF-β1 także przez wodorotlenek wapnia (opcja e); w protokołach rewitalizacji tę funkcję przypisuje się jednak EDTA.

## Wdrożenie (stan: 22.10.2026, wieczór)

- Wsad wgrany przez MCP w 15 porcjach: **286/286 w bazie, wszystkie `is_active=true`**. Weryfikacja: md5 każdego wiersza (treść, opcje, klucz, bloki, temat) zgodny z lokalnym plikiem — 286/286.
- Poprawki treści przed/po wsadzie: CEM-ZAC-570 i CEM-ZAC2-013 (listy dopasowań rozbite na 1)–n) i a)–e) w osobnych liniach), CEM-ZAC2-083 (znaki punktorów z PDF zamienione na listę „•”).
- Mapa CEM → id: `final-286.jsonl` + RETURNING w bazie (`select source_code, id from questions where batch_label='cem_zac_ldek_2026/2'`).

## Ryciny

- Wszystkie pytania z rycinami są **już aktywne** (decyzja: najpierw włączyć, potem dograć obrazki w adminie). Pliki w `wsad/ryciny/` mają nazwę = id w bazie; lista w `RYCINY-ID.md`.
- 12 starych: zac-19-042 (058), zac-17-17-224 (080), zac-19-046 (102), zac-19-049 (112), zac-14-14-219 (136), zac-17-17-246 (164), zac-14-14-224 (188), zac-17-17-259 (202), zac-14-14-229 (226), zac-17-17-278 (266), zac-23-051 (286), zac-17-17-298 (319).
- 2 nowe: **end-10-052** (CEM-ZAC-495, długość L1), **zac-18-045** (CEM-ZAC2-097, klamry).
- 3 opcjonalne: zac-17-17-229 (095), zac-14-14-221 (151), zac-17-17-336 (427).
- Stare pliki SQL (sprzed poprawek) przeniesione do `_stare_sql/` — nie uruchamiać.

## Uwagi o źródłach

- Poza oboma podręcznikami: klasyfikacja Żarowa (580, 2-061), Geristore (562), LAST (513), RAD (515), guzy zębopochodne (2-016…019), sedacja N2O, aktualne wytyczne IZW (594, 2-142), protokół rewitalizacji AAE (2-144, 2-145), ESE 2019 (2-139) — klucze z wiedzy ogólnej, wiersze `wiedza-ogólna`.
- Błędy w CEM zostawione w treści (zgodnie z zasadą „oryginał”): 2-108 „NLPZ np. paracetamol” (paracetamol nie jest NLPZ — wyjaśnienie tego nie powtarza).
- OCR podręczników: Z12 zgubił nazwisko Billings, Z08 ucina zdanie o profilaktyce w PUW, tabela CAMBRA 13.2 w Z13 to rycina bez tekstu, E13 „chlorek toluenu” (błąd podręcznika).
