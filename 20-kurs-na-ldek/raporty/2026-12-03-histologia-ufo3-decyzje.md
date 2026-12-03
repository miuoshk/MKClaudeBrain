# DECYZJE-ZMIANY (koordynator zmian, etap A) — 03.12.2026

Spec wszystkich decyzji (ID, nowy trzon/opcje/klucz, powód+cytat): praca/zmiany_spec.py (generator SQL: gen_sql.py <grupy>).
Wprowadzone transakcje (source hist-ufo3-tresc-2026-12-03):
- [x] tx1: h03,h04,h05,h06,h07 (19 pytań)
- [x] tx2: h08/h09,h11,h12,h13 (17 pytań)
- [x] tx3: h14,h15,h16,h17 (18 pytań)
- [x] tx4: h18,h19 (23 pytania)
- [x] tx5: poprawki długości klucza (6)

## Tabela decyzji (stan „przed” — w question_edits, source hist-ufo3-tresc-2026-12-03)

ID | co jest (zmienione pola) | klucz | powód + cytat | hZ
---|---|---|---|---
HIST-04-008 | trzon: „Jamę stawu maziowego wyściela:”; a) „błona maziowa z synowiocytami”; b) „nabłonek jednowarstwowy płaski (mezotelium)”; c) „nabłonek jednowarstwowy sześcienny”; d) „nabłonek wielorzędowy walcowaty”; e) „chrząstka szklista stawowa z ochrzęstną” | → a | Trzon zakładał nabłonek, którego nie ma: jamę stawu wyściela błona maziowa. [s.168] „Jama stawowa nie jest wysłana nabłonkiem, lecz wyspecjalizowaną tkanką łączną nazywaną błoną maziową” | tak
HIST-04-009 | c) „nabłonek jednowarstwowy płaski — opłucna” | bez zmian | c (torebka stawowa) też było nieprawidłowym zestawieniem; teraz prawdziwe. [s.168] błona maziowa, nie nabłonek; [s.91] mezotelium opłucnej | tak
HIST-07-013 | trzon: „W chrząstce włóknistej występuje kolagen typu:” | bez zmian | Chondrocyty chrząstki włóknistej wytwarzają kolagen II, typ I jest w obszarach z fibroblastami; pytanie o tkankę jednoznaczne. [s.146] „Oba rodzaje kolagenu (typu I i typu II) występują w chrząstce włóknistej” | tak
HIST-07-004 | a) „Chondrocyty chrząstki włóknistej mogą występować pojedynczo”; b) „Chondrocyty chrząstki włóknistej produkują kolagen typu IV” | bez zmian | Zdanie A „występują pojedynczo” dwuznaczne (także w szeregach); klucz b był najdłuższy. [s.143] „Chondrocyty chrząstki włóknistej występują pojedynczo, a często także w ułożonych liniowo grupach izogenicznych, produkując kolagen typu II” | tak
HIST-05-004 | d) „Recykling włókien białkowych” | bez zmian | Forma gramatyczna opcji (kosmetyka). | nie
HIST-05-012 | e) „Zbita o utkaniu nieregularnym” | bez zmian | Opcje a i e były identyczne; e zastąpiona mocnym dystraktorem. macierz sznura pępowinowego — tkanka galaretowata (Whartona) | tak
HIST-05-014 | a) „Występują głównie w narządach narażonych na regularne rozciąganie lub zginanie” | bez zmian | Literówka „zgniatanie” → „zginanie” (kosmetyka). | nie
HIST-10-012 | d) „Sarkomery rozdzielone są prążkami Z” | bez zmian | Błąd składni (kosmetyka). [s.211] „sarkomerów oddzielonych od siebie prążkami Z” | nie
HIST-10-025 | trzon: „W cysternach brzeżnych siateczki sarkoplazmatycznej jony wapniowe wiążą się:” | bez zmian | Cysterny należą do SR, nie do kanalika T (kosmetyka). [s.212] triada = kanalik T + dwie cysterny końcowe | nie
HIST-08-020 | a) „kostnienie błoniaste kości płaskich sklepienia czaszki” | bez zmian | Uczelnia: a (kostnienie błoniaste) było częściowo obronne, bo mankiet powstaje z osteoblastów ochrzęstnej; teraz a jednoznacznie fałszywe. [s.160] „Kostnienie na podłożu chrzęstnym rozpoczyna się od powstania mankietu kostnego” | tak
HIST-10-010 | a) „Tkanka mięśniowa szkieletowa ma ograniczoną zdolność regeneracji” | bez zmian | Zdanie A przypisywało regenerację wielojądrzastym włóknom (sporne, regenerują komórki satelitarne). Tab. 10 [s.217] „Ograniczona, możliwa głównie dzięki komórkom satelitarnym” | tak
HIST-09-010 | c) „Warstwa brzeżna blaszek brzuszno-bocznych zawiera zstępujące włókna korowo-rdzeniowe tworzące piramidy” | bez zmian | C dotyczyło śródmózgowia (konary), nie rdzenia przedłużonego. wiedza-ogólna (embriologia OUN): warstwa brzeżna blaszek podstawnych rdzenia przedłużonego → piramidy | tak
HIST-09-034 | d) „Tylko B i C”; e) „A, B i C” | bez zmian | d i e obejmowały te same trzy mechanizmy; klucz e był najdłuższy. [s.194] „Zmniejszone wchłanianie PMR lub blokada jego odpływu … skutkuje stanem zwanym wodogłowiem”; nadprodukcja — wiedza-ogólna | tak
HIST-09-038 | a) „Włókna nagie są otoczone tylko neurolemmą”; c) „Włókna A mogą być czuciowe lub ruchowe” | → a | Klucz b był prawdziwy (jednoosłonkowe rdzenne = sama mielina, istota biała OUN); fałszywe jest a (włókna nagie nie mają żadnej osłonki). [s.182] oligodendrocyty istoty białej; [s.185] komórki Schwanna tylko w ObUN | tak
HIST-09-043 | c) „jądro suteczkowate” | bez zmian | „Jądro drobnokomórkowe” też jest neurosekrecyjne. [s.450] „peptydowych hormonów podwzgórza produkowanych przez neurony małokomórkowe” | tak
HIST-09-045 | trzon: „Neurony uwalniające ADH i oksytocynę w części nerwowej przysadki to:”; a) „drobnokomórkowe neurony okolicy komory III”; b) „wielkokomórkowe neurony o aksonach z osłonką mielinową”; c) „wielkokomórkowe neurony z aksonami bezmielinowymi”; d) „drobnokomórkowe neurony z aksonami bezmielinowymi”; e) „wielkokomórkowe neurony zwojów autonomicznych” | → c | Klucz „dwuosłonkowe” niemożliwy w OUN. [s.450] „ok. 100 000 bezmielinowych aksonów wielkokomórkowych neuronów neurosekrecyjnych” | tak
HIST-11-010 | c) „Obecność błony sprężystej wewnętrznej” | bez zmian | Glikoproteiny miocytów nie są fałszywą cechą błony środkowej. [s.235] „Błona wewnętrzna tętnic obejmuje cienką błonę sprężystą wewnętrzną” | tak
HIST-11-032 | a) „Tkanki łącznej siateczkowatej” | → b | Junqueira: przydanka żył — tkanka łączna zbita, bogata w kolagen. [s.249] „przydanką (A, adventitia) z tkanki łącznej zbitej o utkaniu nieregularnym” | tak
HIST-11-035 | b) „Śródbłonkowych”; e) „Chondrocytów” | bez zmian | Tuczne i adipocyty — sporne (tuczne są w każdej tkance łącznej). Nowy klucz e: chondrocytów we wsierdziu nie ma. [s.230] wsierdzie: śródbłonek, tkanka włóknisto-sprężysta z mięśniami gładkimi, warstwa podwsierdziowa z włóknami Purkinjego | tak
HIST-12-039 | e) „Spektryna tworząca sieć z filamentami aktyny” | → c | Białko prążka 3 to białko integralne błony, nie cytoszkielet. [s.257] „transporter anionowy nazywany białkiem prążka 3” | tak
HIST-12-040 | a) „Czynnik płytkowy 4 (PF4)” | bez zmian | Czynnik tkankowy nie jest składnikiem ziaren alfa. [s.267] „zawierają … czynnik płytkowy 4 (PF4)”; fibrynogen — wiedza-ogólna | tak
HIST-12-041 | b) „Hemoglobiny” | bez zmian | Defekt ankiryny też daje sferocytozę (dwie obronne). [s.255] anemia sierpowata — mutacja hemoglobiny | tak
HIST-12-042 | trzon: „Gdzie występuje system kanałów otwartych i gęstych (dense tubular system)?”; a) „Trombocyty (płytki krwi)” | bez zmian | Polskie znaki (kosmetyka). | nie
HIST-12-043 | trzon: „Hialomer i granulomer są elementami:”; a) „Trombocytów (płytek krwi)”; b) „Erytrocytów”; c) „Limfocytów”; d) „Monocytów”; e) „Granulocytów obojętnochłonnych” | bez zmian | Polskie znaki (kosmetyka). | nie
HIST-12-044 | trzon: „Co zawierają ziarnistości swoiste bazofili?”; a) „Heparynę”; b) „Histaminę”; c) „Peroksydazę”; d) „A i B”; e) „A, B i C” | → d | Klucz obejmował peroksydazę, której Junqueira w bazofilach nie podaje; polskie znaki. [s.263] „heparyny … Ziarnistości swoiste bazofili zawierają też dużo histaminy” | tak
HIST-12-046 | a) „Histaminę i heparynę” | bez zmian | Serotonina to składnik ziaren delta płytek, nie bazofili. [s.263] heparyna, histamina; [s.267] serotonina w ziarnistościach delta | tak
HIST-13-054 | a) „pokryty jest nabłonkiem wielorzędowym migawkowym” | bez zmian | Komórki M w kryptach migdałka — sporne poza Junqueirą (dwie obronne). Nowe a jednoznacznie fałszywe (to migdałek gardłowy). [J_14] migdałki podniebienne — nabłonek wielowarstwowy płaski | tak
HIST-16-029 | trzon: „Przewody międzyzrazikowe ślinianek wyścielone są nabłonkiem:”; b) „Jednowarstwowym płaskim”; e) „Przejściowym” | bez zmian | Sześcienny i wielorzędowy też występują w tych przewodach. [s.354] „nabłonki jednowarstwowe sześcienne lub walcowate, wielowarstwowe … oraz wielorzędowe” | tak
HIST-16-037 | trzon: „Jakim nabłonkiem wyścielone są zatoki mlekonośne gruczołu mlekowego?”; c) „Wielowarstwowym sześciennym”; e) „Przejściowym” | bez zmian | Klucz „dwuwarstwowy walcowaty” sprzeczny z Junqueirą. [s.516] „Zatoki mlekonośne wyściela nabłonek wielowarstwowy sześcienny” | tak
HIST-16-024 | trzon: „Jakich komórek nie ma w skórze właściwej (dermis)?”; a) „Keratynocytów”; b) „Adipocytów”; c) „Fibroblastów”; d) „Komórek tucznych” | bez zmian | Polskie znaki (kosmetyka). | nie
HIST-16-030 | trzon: „Jakie komórki biorą udział w reakcjach immunologicznych w ozębnej (periodontium)?”; e) „Wszystkie wymienione” | bez zmian | Polskie znaki, „powyższe” → „wymienione” (kosmetyka). | nie
HIST-16-027 | e) „Brak prawidłowej odpowiedzi” | bez zmian | Pusta opcja „Kombinacje”. | tak
HIST-16-028 | e) „Brak prawidłowej odpowiedzi” | bez zmian | Pusta opcja „Kombinacje”. | tak
HIST-17-017 | trzon: „W których komórkach ADH reguluje wbudowywanie akwaporyn do błony szczytowej?” | bez zmian | AQP1 są też w kanaliku bliższym i ramieniu zstępującym. [s.435] „Komórki główne są szczególnie bogate w akwaporyny” | tak
HIST-17-022 | c) „Kreatyninę” | bez zmian | Mocznik jest częściowo wchłaniany w kanaliku bliższym (d obronne). Kreatynina jest wydzielana. [s.428] glukoza, aminokwasy wchłaniane; kreatynina wśród wydzielanych anionów/kationów organicznych | tak
HIST-17-037 | trzon: „Wskaż błędne twierdzenie dotyczące fizjologii kanalika dystalnego i kanalika zbiorczego:”; a) „Resorpcja wody w kanaliku zbiorczym kontrolowana jest przez ADH”; b) „Akwaporyny w błonie szczytowej komórek głównych wbudowuje aldosteron”; c) „Aldosteron wpływa na resorpcję jonów sodu i wydalanie jonów potasu”; d) „Wymiana jonów w kanaliku dystalnym związana jest z regulacją równowagi kwasowo-zasadowej” | bez zmian | Junqueira: aldosteron pobudza reabsorpcję Na+ i wody w kanalikach dalszych (stare b prawdziwe). [s.433]; [s.435] ADH → akwaporyny | tak
HIST-18-014 | c) „Komórki przypęcherzykowe (C) tarczycy” | bez zmian | „zasadochłonne (oksyfilne)” wewnętrznie sprzeczne, a oksyfilne mogą wytwarzać trochę PTH. [J_20] komórki główne przytarczyc wydzielają PTH | tak
HIST-18-008 | a) „Wydzielaniu tyreoliberyny (TRH)” | bez zmian | TRH = tyreoliberyna (kosmetyka nazwy). | nie
HIST-18-043 | c) „Przysadka nerwowa zawiera bezmielinowe aksony wielkokomórkowych neuronów sekrecyjnych, których ciała komórkowe znajdują się w jądrze nadwzrokowym i przykomorowym podwzgórza” | bez zmian | Literówka „wielokomórkowych” (kosmetyka). | nie
HIST-18-078 | trzon: „Komórki C (przypęcherzykowe) tarczycy:”; a) „Magazynują tyreoglobulinę w świetle pęcherzyka”; d) „Wydzielają kalcytoninę” | bez zmian | Pochodzenie komórek C sporne (grzebień nerwowy vs endoderma — przypis tłum. [s.461]); klucz zredukowany do pewnej funkcji. [s.461] kalcytonina | tak
HIST-18-086 | a) „reguluje rytmy dobowe i sezonowe”; b) „pinealocyty wydzielają kalcytoninę” | bez zmian | b (piasek a pinealocyty) sporne; klucz a był najdłuższy. [s.466] melatonina, rytmy dobowe | tak
HIST-18-070 | b) „Komórki nabłonkowo-siateczkowate”; e) „Limfocyty B grasicy” | bez zmian | e było nazwą czynnika, nie komórki; klucz b był najdłuższy. [J_14] komórki nabłonkowo-siateczkowate wydzielają tymozynę, tymopoetynę | tak
HIST-18-072 | trzon: „Kule (ciałka) Herringa występują w:”; a) „Części nerwowej przysadki (pars nervosa)”; b) „Podwzgórzu”; e) „Najądrzu” | bez zmian | Polskie znaki, pisownia Herringa (kosmetyka). | nie
HIST-18-074 | trzon: „Warstwa kłębkowata, pasmowata i siateczkowata należą do:”; c) „Przytarczyc (parathyroid)” | bez zmian | Polskie znaki, literówka (kosmetyka). | nie
HIST-18-063 | c) „Komórki Hassalla” | bez zmian | Pisownia Hassalla (kosmetyka). | nie
HIST-18-066 | trzon: „Ciałka Herringa są elementem charakterystycznym:” | bez zmian | Pisownia Herringa (kosmetyka). | nie
HIST-18-084 | trzon: „Do przysadki nerwowej (neurohypophysis) NIE należy:” | bez zmian | Trzon „część nerwowa” kolidował z opcją d (kosmetyka sensu, klucz bez zmian). | nie
HIST-19-008 | d) „Ujście wewnętrzne łączy kanał szyjki z jamą macicy” | bez zmian | Strefa przejściowa nabłonków leży przy ujściu zewnętrznym. [s.513] „w strefie przejściowej, obszarze położonym tuż za ujściem zewnętrznym” | tak
HIST-19-038 | b) „Faza sekrecyjna rozpoczyna się przed owulacją” | bez zmian | „w środkowej fazie cyklu” dwuznaczne. Faza sekrecyjna zaczyna się po owulacji; zatoki obecne. [s.508] „Powierzchniowe mikrokrążenie tworzą teraz cienkościenne, wypełnione krwią zatoki” | tak
HIST-19-065 | e) „Przy braku AMH przewód pozostaje i buduje narządy żeńskie” | bez zmian | e sporne (brak „odcinka jajnikowego”). [s.479] „Przy braku MIS przewody te pozostają, stając się częścią żeńskiego układu” | tak
HIST-19-071 | trzon: „Jaki nabłonek wyściela przewodziki odprowadzające jądra?”; b) „Wielorzędowy walcowaty ze stereociliami” | → d | Trzon dwuznaczny (przewodziki vs przewód najądrza). [s.479] przewodziki: grupy komórek sześciennych obok wyższych urzęsionych | tak
HIST-19-091 | b) „Bezpośrednio daje dojrzałe plemniki”; d) „Obejmuje podziały mitotyczne spermatogonii i mejozę” | bez zmian | Junqueira definiuje spermatogenezę wąsko (d fałszywe wg książki); klucz był najdłuższy. [s.472]; [s.477] „niefunkcjonalne i nieruchliwe” | tak
HIST-19-092 | b) „inhibinę”; c) „białko wiążące androgeny (ABP)” | bez zmian | Oksytocyna i TGF-β są opisywane w komórkach Leydiga (e obronne poza książką). [s.469] testosteron; [s.479] inhibina, ABP — komórki Sertolego | tak
HIST-19-093 | a) „inhibinę” | bez zmian | Estrogeny gruczołu śródmiąższowego sporne (d obronne). [J_22] komórki śródmiąższowe wydzielają androgeny | tak
HIST-20-001 | c) „Odchylenie stereociliów nie depolaryzuje komórek włoskowatych” | bez zmian | Przy defekcie kanałów napięcie łączników się zmienia, nie ma depolaryzacji. [s.547] łączniki szczytowe otwierają kanały K+ | tak
HIST-20-017 | b) „Zeissa (łojowe rzęs)”; c) „Molla (potowe rzęs)”; d) „Woskowinowe”; e) „Krausego (łzowe dodatkowe)” | bez zmian | Opcje-atrapy „(fabrykowane)”. [s.540] tarczka otacza 20–25 gruczołów łojowych; [s.539] gruczoły łojowe i apokrynowe rzęs | tak
HIST-20-025 | e) „Proteoglikanów (np. lumikanu)” | bez zmian | Brak włókien sprężystych też obronny. [s.523] rogówka pozbawiona naczyń; [s.526] lumikan | tak
HIST-20-029 | trzon: „Transducyna w komórkach pręcikonośnych to:”; a) „Białko G aktywowane przez opsynę” | bez zmian | Transducyna nie jest efektorem (efektor = fosfodiesteraza). [s.540] transducyna stymuluje fosfodiesterazę | tak
HIST-20-032 | trzon: „Kubki smakowe w brodawce okolonej znajdują się:”; b) „W gruczołach von Ebnera uchodzących do rowka”; c) „W części bocznej brodawki (przy rowku)” | → c | Wał — bez pokrycia. [s.319] „Na bocznej powierzchni każdej brodawki okolonej występuje ich ok. 250” | tak
HIST-20-040 | trzon: „U wielu kręgowców funkcją narządu lemieszowo-nosowego jest:”; a) „Receptorowa — odbiór feromonów”; c) „Oddechowa — ogrzewanie i nawilżanie powietrza” | bez zmian | U człowieka narząd szczątkowy („brak funkcji” obronne); klucz był najdłuższy. Brak pokrycia w Junqueirze — wiedza-ogólna | tak
HIST-20-041 | b) „Prostym” | → d | „złożony” i „rozgałęziony” bywają rozłączne. [s.94] proste vs złożone; [s.541] płaty z własnymi przewodami | tak
HIST-20-044 | d) „Ciałko Ruffiniego — rozciąganie skóry” | bez zmian | Ciepło — dawny pogląd. [s.410] ciałka Ruffiniego: rozciąganie lub skręcanie skóry | tak
HIST-20-004 | b) „Osklepki w bańkach przewodów półkolistych”; e) „Komórki włoskowate narządu spiralnego” | bez zmian | e (komórki II typu w przewodach półkolistych) było obronne, „tylny przewód” niewynikający z treści. [s.547] grzebienie bańkowe — przyspieszenie kątowe | tak
HIST-20-015 | c) „Wielowarstwowy płaski” | bez zmian | Junqueira [s.543] nazywa nabłonek jamy bębenkowej sześciennym i (dalej) płaskim — usunięta opcja „jednowarstwowy płaski”. [s.543] „Wyścielający jamę bębenkową nabłonek jednowarstwowy sześcienny” | tak
HIST-20-036 | a) „Nabłonek przejściowy” | bez zmian | Jak HIST-20-015: usunięta opcja „jednowarstwowy płaski”. [s.543] | tak
HIST-20-037 | e) „A, B i C” | bez zmian | Literówka „skłladowe”; klucz był najdłuższy (kosmetyka). | nie
HIST-20-038 | trzon: „Nabłonek przedniej części soczewki:” | bez zmian | Literówki, polskie znaki (kosmetyka). | nie
HIST-20-039 | trzon: „Obszar najostrzejszego widzenia siatkówki:”; a) „Dołek środkowy (fovea centralis)”; d) „Plamka żółta (macula lutea) ogólnie”; e) „Obwód siatkówki” | bez zmian | Polskie znaki (kosmetyka). | nie
HIST-20-057 | b) „Włókna nerwu twarzowego i komórki Schwanna nerwu VIII skupione w zwój spiralny” | bez zmian | Literówka „z zwój” (kosmetyka). Uczelnia: klucz c najdłuższy — brzmienie katedry zostaje. | nie
HIST-09-026 | c) „Otwarte wady cewy nerwowej podnoszą AFP w surowicy matki” | bez zmian | c (USG 8–10 tydz.) też fałszywe. wiedza-ogólna: rozszczep kręgosłupa w USG 18–22 tydz.; AFP w otwartych wadach cewy | tak
HIST-11-007 | c) „Nabłonek dróg żółciowych pochodzi z mezodermy przegrody poprzecznej” | bez zmian | Zdanie o „układzie brzusznym” nierozstrzygalne. wiedza-ogólna: nabłonek wątroby i dróg żółciowych z endodermy | tak
HIST-22-049 | trzon: „U noworodka stwierdzono ciężką wadę rozwojową nosa związaną z brakiem wpuklania się plakod nosowych. Która struktura bezpośrednio nie powstała prawidłowo?” | bez zmian | Uczelnia: przegroda i małżowiny zależą pośrednio od dołków — dodano „bezpośrednio”, bloki zgodne (PIVOT: bezpośredni produkt). wiedza-ogólna | nie
HIST-22-028 | b) „Wyspy trzustkowe powstają z endodermy jelita” | bez zmian | Glukagon wydzielany już ok. 8–10 tyg. (b też fałszywe). [s.457] wyspy trzustkowe z endodermy rozwijającego się jelita | tak
HIST-22-034 | a) „Embrioblast daje początek zarodkowi” | bez zmian | A („powiększanie jamy → embrioblast”) wątpliwe — embrioblast istnieje wcześniej. wiedza-ogólna | tak
HIST-22-040 | trzon: „Z neuroblastów blaszek grzbietowo-bocznych móżdżku NIE powstaje:”; b) „Jądro zębate” | bez zmian | Jądra głębokie zostają w warstwie płaszczowej, więc trzon o neuroblastach migrujących do warstwy brzeżnej miał trzy obronne opcje. wiedza-ogólna: jądra mostu z blaszek skrzydłowych rdzenia przedłużonego/mostu | tak
HIST-19-018 | c) „Podczas bruzdkowania blastomery rosną między kolejnymi podziałami” | bez zmian | Spór G1 vs G2 (obie skrócone) — zdanie zastąpione jednoznacznym fałszem. wiedza-ogólna | tak
HIST-22-023 | d) „Podczas bruzdkowania blastomery rosną między kolejnymi podziałami” | bez zmian | Jak HIST-19-018 (spójnie). wiedza-ogólna | tak
HIST-12-042 | a) „Trombocyty” | bez zmian | Klucz był najdłuższą opcją (kosmetyka). | nie
HIST-16-028 | a) „Brodawka grzybowata” | bez zmian | Klucz był najdłuższą opcją. | tak
HIST-18-008 | b) „Wydzielaniu melatoniny” | bez zmian | Klucz był najdłuższą opcją (sens bez zmian). [s.466] melatonina | nie
HIST-20-015 | c) „Wielowarstwowy płaski rogowaciejący” | bez zmian | Klucz był najdłuższą opcją. | tak
HIST-20-038 | d) „Wielowarstwowy płaski rogowaciejący” | bez zmian | Klucz był najdłuższą opcją (kosmetyka). | nie
HIST-22-028 | d) „Żyła wrotna powstaje z prawej żyły żółtkowej” | bez zmian | Klucz był najdłuższą opcją. | tak

## Bez zmian treści (rozpatrzone, odrzucone)

- HIST-17-024: klucz „tkanka łączna zbita” POTWIERDZONY — [s.438] „tkanka łączna zbita o utkaniu nieregularnym błony podśluzowej”. Zarzut recenzenta niezasadny (do korektora: dopisać cytat w blokach, jeśli brak).
- HIST-18-005: „większość komórek głównych” ≈ Junqueira „ponad 50%” — bez zmian.
- HIST-19-029, HIST-19-006 (ZMIANY-h16, spory średni/niski): klucze zgodne z Junqueirą — bez zmian.
- HIST-20-045 (słaby rozjazd): gruczoły Bowmana surowicze, przewody krótkie — klucz a bez zmian.
- HIST-18-044: tylko pole refs w question_edits (bloki OK) — odnotowane.
- HIST-22-049 (uczelnia): tylko trzon („bezpośrednio”), bloki zgodne — bez hZ.
- Remis długości: HIST-22-034 klucz b = c (38 zn., „Trofoblast przekształca się w omocznię/kosmówkę”) — zgłoszony, zostawiony.
- Klucz najdłuższy, zostawione: HIST-20-057 (uczelnia, brzmienie katedry), HIST-16-030 („Wszystkie wymienione”), HIST-18-072 (dystraktory jednowyrazowe), HIST-05-014 (b 99 zn., nie ruszane — do decyzji), HIST-13-046/13-060 (wcześniejsze zmiany koordynatora).

## Lista hZ (74)

HIST-02-009 HIST-02-011 HIST-02-015 HIST-03-012 HIST-03-023 HIST-03-027 HIST-03-033 HIST-03-038 HIST-13-025 HIST-13-035 HIST-05-019 HIST-05-022 HIST-05-025 HIST-05-032 HIST-13-050 HIST-13-052 HIST-14-077 HIST-04-008 HIST-04-009 HIST-07-013 HIST-07-004 HIST-05-012 HIST-08-020 HIST-10-010 HIST-09-010 HIST-09-034 HIST-09-038 HIST-09-043 HIST-09-045 HIST-11-010 HIST-11-032 HIST-11-035 HIST-12-039 HIST-12-040 HIST-12-041 HIST-12-044 HIST-12-046 HIST-13-054 HIST-16-029 HIST-16-037 HIST-16-027 HIST-16-028 HIST-17-017 HIST-17-022 HIST-17-037 HIST-18-014 HIST-18-078 HIST-18-086 HIST-18-070 HIST-19-008 HIST-19-038 HIST-19-065 HIST-19-071 HIST-19-091 HIST-19-092 HIST-19-093 HIST-20-001 HIST-20-017 HIST-20-025 HIST-20-029 HIST-20-032 HIST-20-040 HIST-20-041 HIST-20-044 HIST-20-004 HIST-20-015 HIST-20-036 HIST-09-026 HIST-11-007 HIST-22-028 HIST-22-034 HIST-22-040 HIST-19-018 HIST-22-023
- [x] tx6: HIST-22-040 trzon (dopełniacz) + b „Jądra zębatego”; HIST-09-043 e „żadne z wymienionych”

## Korektor kA (etap C, 03.12.2026)
| ID | co było | co jest | powód | cytat |
|---|---|---|---|---|
| HIST-03-025 | b „Błona mitochondrium” | b „Mitochondria” (klucz d bez zmian) | enzymy β-oksydacji w macierzy, nie w błonie; bez zmiany klucz A i B był nieobronny | [s.58] „Macierz mitochondrialna zawiera enzymy β-oksydacji kwasów tłuszczowych” |
| HIST-05-014 | e „…większość proteaz…” (92 zn.) | e „…większość enzymów proteolitycznych…” (109 zn.) | klucz b (99 zn.) był najdłuższą opcją | [s.118] „Elastyna jest oporna na trawienie przez większość proteaz” |
HIST-18-072 | b) „Podwzgórzu” | b) „Podwzgórzu (jądrach nadwzrokowym i przykomorowym)” | Korektor kC, twarda reguła: klucz a (40 zn.) był najdłuższy; dystraktor wydłużony bez zmiany sensu. | [s.445]
HIST-20-057 | b) „Włókna nerwu twarzowego i komórki Schwanna nerwu VIII skupione w zwój spiralny” | b) „Włókna nerwu twarzowego (VII nerwu czaszkowego) i komórki Schwanna nerwu przedsionkowo-ślimakowego (VIII) skupione w zwój spiralny” | Korektor kC, twarda reguła: klucz c (112 zn.) był najdłuższy; b ma 130 zn., klucz bez zmian. | —
HIST-16-030 | b „Makrofagi” (klucz e „Wszystkie wymienione” najdłuższy) | b „Makrofagi tkanki łącznej” | twarda reguła: poprawna nie jest najdłuższą; sens bez zmian (korektor kB) | [s.107] „Makrofagi występują w tkance łącznej większości narządów, a przez patologów są niekiedy określane jako „histiocyty”.”
| HIST-05-019 | b „Proteoglikany”, c „Agrekany” | b „Fibronektyna”, c „Włókna kolagenu typu III” (klucz a) | korektor kZ: proteoglikany/agrekan amortyzują ściskanie dzięki GAG — dystraktory obronne; kolagen II celowo pominięty (tab. 5–3: ściskanie) | [s.122] „GAG mogą wypełniać wolne przestrzenie oraz funkcjonować jako amortyzator i smar”; tab. 5–3 kolagen III „Zachowanie struktury w narządach podlegających rozciąganiu” |
| HIST-09-019 | trzon „…rozwoju rdzenia przedłużonego”, c „Warstwa obwodowa blaszki brzuszno-bocznej tworzy podstawę konarów mózgu” | trzon „…rozwoju pnia mózgu”, c „Warstwa obwodowa blaszki brzuszno-bocznej śródmózgowia powiększa się i tworzy podstawę konarów mózgu, w której biegną włókna korowo-rdzeniowe” (klucz b) | korektor kZ: przy „rdzeniu przedłużonym” c też fałszywe (konary = śródmózgowie) → dwa fałsze; c 141 zn. > klucz 132 zn. | wiedza-ogólna (brak w J/Z) |
| HIST-19-081 | c „W pęcherzykach dojrzewających występuje jedna duża jama wypełniona płynem” | c „Pęcherzyki pierwotne mają oocyt otoczony kilkoma warstwami komórek ziarnistych” (klucz d) | korektor kZ: wg J pęcherzyk dojrzewający = wzrastający jamisty, ma już antrum → stare c obronne | [s.496] „ulegają reorganizacji wokół większej jamy pęcherzyka, czyli antrum (…) wzrastające jamiste (dojrzewające)”; [s.492] „pojedynczą warstwą spłaszczonych komórek pęcherzykowych” |
| HIST-09-040 | e „komórki okołobiegunowe” | e „oligodendrocyty” (klucz b) | korektor kZ: nazwa z aparatu przykłębuszkowego nerki, dystraktor niejasny; komórek Schwanna nie użyto (grzebień nerwowy „uzyskuje właściwości komórek mezenchymalnych” [s.173]) | [s.183] tab. 9–2 „Oligodendrocyt Cewa nerwowa” |
| HIST-22-023 | e „Reakcja osłony polega na polimeryzacji osłony przejrzystej, która staje się nieprzepuszczalna dla plemników” | e „Reakcja osłony zmienia osłonę przejrzystą w barierę nieprzepuszczalną dla plemników” (klucz d) | korektor kZ: „polimeryzacja” to nieścisły mechanizm | [s.520] „proteazy, które przekształcają osłonkę przejrzystą w barierę okołożółtkową, która zapobiega polispermii” |
| HIST-22-028 | a „Jelito cienkie różnicuje się z jelita środkowego” | a „Jelito czcze i kręte różnicują się z jelita środkowego” (klucz d) | korektor kZ: początek dwunastnicy z jelita przedniego → stare a było drugim częściowym fałszem | wiedza-ogólna |
| HIST-02-015 | b „…białek które…” | b „…białek, które…” | kosmetyka (przecinek) | — |

## Fala Zabela — domknięcie (03.12.2026, agent domykający hY1b)

Etap A fali Zabela (hY1–hY3 + kosmetyka) koordynator Z wprowadził przed pauzą (question_edits, source hist-ufo3-tresc-2026-12-03, 07:28–07:29); powody są w question_edits.changes->>'reason'. Tu tylko domknięcie:

| ID | co było | co jest | powód | cytat |
|---|---|---|---|---|
| HIST-14-003, 14-025, 14-036, 14-049, 14-060, 14-076, 14-084, HIST-20-023 | treść zmieniona 03.12 (etap A), brak bloków v3 | bloki v3 wgrane (hY1b) | treść po zmianie, body z hY1 sprawdzone z aktualną bazą | dowody w praca/hY1b.txt |
| HIST-14-085, HIST-14-105 | bloki v3 pisane do starej treści (14-105: komentarz e mówił o „nierogowaciejącym”, a opcja e to „rogowaciejący”; 14-085: „wyłącznie surowicze”) | bloki z hY1 wgrane | STAN mówił „wgrane”, w bazie były stare | [s.5240], [s.347] |
| HIST-15-036 | komentarz c: „trzy oskrzela główne płatów, czyli przyszłe oskrzela płatowe” | „prawy pączek oskrzelowy dzieli się na trzy oskrzela płatowe”; Zasada i akapit 2 rozdzielają oskrzele główne (pączek) od płatowych | zarzut ślepej h23 | [s.5226] |
| HIST-15-038 | — | bez zmian bloków | sód usunięty z opcji w etapie A (b → „Wapnia”, e → „Magnezu”); bloki już mówią „chloru i sodu” | [s.5196] |
| HIST-21-031 | akapit 1 bez nazwania granicy | akapit 1: „leżą na granicy miazgi i zębiny” | zarzut łagodny (opcja nieostra); uczelnia — brzmienie katedry zostaje, klucz obronny (nawias wskazuje obwodową miazgę i zębinę płaszczową) | [s.5261], [s.5269] |
| HIST-21-084 | „błony podśluzowej, która zawsze jest silnie unaczyniona”; komentarz c bez odniesienia do „nierogowaciejącego” | bez „zawsze”; akapit 1 wiąże „zbitą blaszkę bez powierzchownych splotów” z brakiem dużych naczyń; komentarz c: dziąsło ma nabłonek rogowaciejący | zarzut ślepej h26 | [s.5264], [s.5240] |
| HIST-15-043 | e „Komorek Ito” | e „Komórek Ito” | polskie znaki | — |
| HIST-15-047 | d „Skora” | d „Skóra” | polskie znaki | — |
| HIST-15-033 | e „…postnatalnie do ~8 r.ż.” | e „…postnatalnie, do około 8. roku życia” | kosmetyka (skróty) | — |
| HIST-14-069 | e „HCO₃” | e „HCO₃⁻” | kosmetyka (ładunek jonu) | — |

Sprawdzone, już w bazie (bez działań): 15-015 „Płytki chrzęstne”, 15-033 b „płatowe”, 15-036, 15-038/042 (bez „Brak odpowiedzi”/„Żadna z powyższych”), 15-041…047 polskie znaki, 15-045 a dokończona, 14-069 a, 14-081, 16-031, 21-020 „samoistne”, 21-029 „prezębiny”. Komentarze do zmienionych opcji pasują, explanation_blocks_valid = true.

## Korektor kK (03.12, kontrolna ślepa recenzja 44 zmienionych)

| ID | co było | co jest | powód | cytat |
|---|---|---|---|---|
| HIST-22-028 | d „Żyła wrotna powstaje z prawej żyły żółtkowej” | d „Żyła wrotna powstaje wyłącznie z prawej żyły żółtkowej” | bez „wyłącznie” fałsz częściowy (żyła wrotna z odcinków obu żył żółtkowych); klucz d bez zmian, d nie najdłuższa | wiedza-ogólna (brak pokrycia w J/Z) |
| HIST-21-084 | a „…bez powierzchownych splotów naczyniowych” | a „…bez dużych naczyń krwionośnych” | dziąsło ma pętle kapilarne w brodawkach; brzmienie wg książki; klucz a bez zmian, a krótsza od c | [s.5264] „Bladość dziąsła spowodowana jest silniejszym rogowaceniem nabłonka, brakiem dużych naczyń krwionośnych” |
