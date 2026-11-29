-- ============================================================
-- BATCH: e_mju_zal_2022 (B — pytania 26-50 ze źródła)
-- IDs:   mju-zal-076 … mju-zal-100
-- Topic: MJU-ZAL (Zaliczenie całościowe) — JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Źródło: Egzamin MJU 2022 (pytania 26-50)
--
-- UWAGI WALIDATORSKIE:
--   * mju-zal-084 (źr. Q34): pytanie w źródle ma adnotację "ponoć anulowane"
--     + podświetlone B i C w kluczu, przy C dopisek "to było w kluczu".
--     Zostawione zgodnie z kluczem (C), kontrowersja omówiona w wyjaśnieniu.
--   * mju-zal-085 (źr. Q35): użyto archaicznej nazwy "S. sanguis" zamiast
--     współczesnej "S. sanguinis" — zostawione jak w źródle (synonim), w
--     wyjaśnieniu odniesienie do nowego nazewnictwa.
--   * mju-zal-089 (źr. Q39): opcja E mówi o "ACE 1" (prawidłowo ACE2) —
--     zostawione, to dystraktor i pasuje jako błędna odpowiedź.
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   batch_label)
VALUES

-- ── Q26: Zdanie fałszywe o dezynfekcji ─────────────────────────────────
('mju-zal-076', 'MJU-ZAL',
 'Wskaż zdanie fałszywe:',
 '[
   {"id":"a","text":"wraz ze wzrostem długości łańcucha węglowego alkoholi maleje ich aktywność przeciwdrobnoustrojowa"},
   {"id":"b","text":"czwartorzędowe związki amoniowe w niższych stężeniach działają bakteriostatycznie, a w wyższych bakteriobójczo"},
   {"id":"c","text":"aktywność przeciwdrobnoustrojowa tlenku etylenu wzrasta wraz ze wzrostem temperatury"},
   {"id":"d","text":"spośród halogenków najskuteczniejsze działanie dezynfekcyjne wykazują związki jodu"},
   {"id":"e","text":"dezynfekcyjne działanie chloru jest skuteczniejsze w środowisku o niższej wartości pH"}
 ]'::jsonb,
 'a',
 'Klasyczne **odwrócenie relacji** w opcji A. **Aktywność alkoholi *wzrasta* z długością łańcucha** węglowego do około **C5-C8** (metanol C1 — słaba aktywność, etanol C2 — średnia, izopropanol C3 i n-butanol C4 — optymalne), dopiero powyżej C8 spada (rozpuszczalność w wodzie). Stąd kliniczny standard: **70% etanol** lub **60-70% izopropanol**. Pozostałe stwierdzenia prawidłowe: **(B)** *„dose-response"* QAC — niskie = bakteriostatyczne, wysokie = bakteriobójcze. **(C)** EO — reguła Arrheniusa, ↑ T → ↑ kinetyka alkilacji (typowe cykle 37°C lub 55°C). **(D)** halogeny — jod (jodyna, jodofory) > chlor > brom > fluor pod kątem antyseptyki. **(E)** chlor — równowaga HOCl ↔ OCl-; **HOCl** (niezdysocjowany kwas podchlorawy, dominujący w niskim pH) jest **~80× silniejszy** od OCl- (anion, wysokie pH).',
 'e_mju_zal_2022'),

-- ── Q27: Najbardziej podatne powierzchnie próchnicowe ─────────────────
('mju-zal-077', 'MJU-ZAL',
 'Na próchnicę najbardziej podatne są następujące powierzchnie zębów:',
 '[
   {"id":"a","text":"powierzchnie styczne"},
   {"id":"b","text":"powierzchnie językowe zębów w żuchwie"},
   {"id":"c","text":"powierzchnie językowe zębów szczęki"},
   {"id":"d","text":"powierzchnie żujące pierwszych i drugich trzonowców"},
   {"id":"e","text":"powierzchnie policzkowe"}
 ]'::jsonb,
 'd',
 '**Powierzchnie żujące (okluzyjne)** pierwszych i drugich trzonowców są **najbardziej kariogenne** z trzech powodów: **(1) głębokie bruzdy i dołki** (*fissure caries*) — fizyczna nisza dla *S. mutans*, niedostępna dla mechanicznego oczyszczania szczoteczką ani języka; **(2) długi okres dojrzewania szkliwa po wyrznięciu** (~2-3 lata) — *„posteruptywna dojrzewałość"* — szkliwo świeże jest bardziej porowate i podatne na demineralizację; **(3) położenie z tyłu łuku** — pacjenci źle szczotkują tylne zęby. *Powierzchnie styczne* (A, *aproksymalne*) — drugie w kolejności (Q14 z 2023, *Actinomyces*-dominacja), próchnica „przy punktach stycznych". *Powierzchnie językowe i policzkowe* (B, C, E) — najlepiej obmywane przez ślinę i ruchy języka/policzka → najniższe ryzyko. Mnemonika: **bruzdy → kariogenny gettonażylk**.',
 'e_mju_zal_2022'),

-- ── Q28: Inwazja zębiny — wszystkie drogi ──────────────────────────────
('mju-zal-078', 'MJU-ZAL',
 'Inwazja bakterii do zębiny następuje wskutek:',
 '[
   {"id":"a","text":"rozwoju ubytku próchnicowego w obrębie szkliwa"},
   {"id":"b","text":"rozwoju ubytku próchnicowego w obrębie cementu korzeniowego"},
   {"id":"c","text":"przemieszczenia z kieszonki dziąsłowej poprzez kanały boczne"},
   {"id":"d","text":"pęknięcia lub urazu podczas leczenia"},
   {"id":"e","text":"wszystkie powyższe odpowiedzi są prawidłowe"}
 ]'::jsonb,
 'e',
 'Cztery drogi inwazji bakterii do **zębiny**: **(A)** *droga koronowa* — najczęstsza, próchnica szkliwa → granica szkliwno-zębinowa (DEJ) → kanaliki zębinowe (~30 tys/mm² o średnicy 0,5-2 µm — wystarczające dla *S. mutans*). **(B)** *droga cementowa* — próchnica korzenia/cementu (Q7 z 2023, seniorzy) → odsłonięta zębina korzeniowa. **(C)** *droga *„retrogradalna"** — z kieszonki dziąsłowej przez **kanały boczne** (Hess, Hertwig) lub apex → bakterie periodontopatogenne wnikają do miazgi *„od dołu"* (klasyczna teoria zmian endo-perio). **(D)** *jatrogenna/urazowa* — pęknięcie szkliwa, niedostatecznie wypełniona zębina, urazy zębów stałych z otwartym apex. Wszystkie 4 + → **E**. Klucz dydaktyczny: zębina jest *„barierą"*, ale ma wiele „bram" — szkliwo, cement, kanały, urazy.',
 'e_mju_zal_2022'),

-- ── Q29: Bakterie miazgi i zębiny w periodontitis ─────────────────────
('mju-zal-079', 'MJU-ZAL',
 'Do bakterii licznie występujących zarówno w miazdze jak i zębinie u pacjentów z chorobami przyzębia należą:',
 '[
   {"id":"a","text":"Fusobacterium nucleatum"},
   {"id":"b","text":"Actinomyces naeslundii"},
   {"id":"c","text":"Streptococcus sobrinus"},
   {"id":"d","text":"prawidłowe odpowiedzi to A i B"},
   {"id":"e","text":"wszystkie odpowiedzi są prawidłowe"}
 ]'::jsonb,
 'd',
 'U pacjentów z **chorobą przyzębia + zmianami endo-perio** dominują w miazdze i zębinie dwa typy bakterii: ***Fusobacterium nucleatum*** (A) — *bridge organism* periodontopatogenny, główny patogen w infekcjach mieszanych, hub kolonizacji wtórnej; ***Actinomyces naeslundii*** (B) — *pioneer* powierzchni aproksymalnych i kanałów bocznych, izolowany w ~60% nekroz miazgi. ***S. sobrinus*** (C) — typowo **powierzchniowy paciorkowiec próchnicowy** (grupa mutans), niezbyt głęboko penetrujący; izolowany z biofilmu, nie z głębokiej miazgi. *Wszystkie odpowiedzi* (E) — błędne ze względu na S. sobrinus. Stąd kombinacja **D = A + B**. Klucz: pamiętaj o duecie Fusobacterium + Actinomyces w mikrobiologii endodontycznej u pacjentów periodontologicznych.',
 'e_mju_zal_2022'),

-- ── Q30: Ksylitol — substytut hamujący glikolizę ──────────────────────
('mju-zal-080', 'MJU-ZAL',
 'Substytutem cukru zaburzającym metabolizm cukrów paciorkowców zmiennych i hamującym proces glikolizy na poziomie fosfofruktokinazy jest:',
 '[
   {"id":"a","text":"sorbitol"},
   {"id":"b","text":"sacharyna"},
   {"id":"c","text":"aspartam"},
   {"id":"d","text":"ksylitol"},
   {"id":"e","text":"mannitol"}
 ]'::jsonb,
 'd',
 '***Ksylitol*** to pentitol (alkohol cukrowy 5-węglowy) z **udowodnioną aktywnością antypróchnicową** — nie tylko *„nieaktywny dla bakterii"*, ale **aktywnie hamujący** *S. mutans*. Mechanizm: paciorkowce zmienne (mutans) **transportują ksylitol do komórki przez PEP-PTS** (system fosfotransferazowy zużywający fosfoenolopirogronian) → wewnątrz powstaje **ksylitolo-5-fosforan**, który **hamuje fosfofruktokinazę (PFK)** — kluczowy enzym glikolizy. Efekt: blokada produkcji ATP, *„futile cycle"* (paciorkowiec marnuje fosfoenolopirogronian na pobranie substratu nieproduktywnego), spadek populacji *S. mutans* o ~2 log po 6-12 mies. używania. *Sorbitol* (A) — niefermentowalny, ale tylko *„bezzębny"* (nieaktywny inhibicyjnie). *Mannitol* (E) — analogiczny, neutralny. *Sacharyna/aspartam* (B, C) — intensywne słodziki, niefermentowalne. Klucz: ksylitol = aktywny inhibitor, sorbitol = pasywny zamiennik.',
 'e_mju_zal_2022'),

-- ── Q31: Wybarwienie płytki = erytrozyna ───────────────────────────────
('mju-zal-081', 'MJU-ZAL',
 'Do wybarwienia płytki nazębnej używamy:',
 '[
   {"id":"a","text":"aneksyny"},
   {"id":"b","text":"propidyny"},
   {"id":"c","text":"erytrozyny"},
   {"id":"d","text":"katepsyny"},
   {"id":"e","text":"akrydyny"}
 ]'::jsonb,
 'c',
 '***Erytrozyna*** (CI 45430, *Red No. 3*) — czerwony barwnik ksantenowy stosowany w **tabletkach uwidaczniających płytkę** (*disclosing tablets*) — pacjent rozgryza tabletkę, ślina rozprowadza barwnik, płytka wybarwia się na czerwono (a po nowoczesnych formułach dwukolorowych: świeża płytka różowa, dojrzała niebieska/fioletowa). Klasyczne narzędzie edukacji higieny jamy ustnej i nauki szczotkowania u dzieci. Pułapki — *anhetynki* z innej dziedziny: *aneksyny* (A) — białka wiążące fosfolipidy w apoptozie. *Propidyna* (jodek propidyny, B) — barwnik DNA w cytometrii przepływowej (martwe komórki). *Katepsyny* (D) — enzymy lizosomalne (proteazy). *Akrydyna* (E, akridyna pomarańczowa) — barwnik DNA fluorescencyjny. Wszystkie *„-yny"* — pułapka „pary podobnych nazw" zgodnie z regułą 8 ze specyfikacji dystraktorów.',
 'e_mju_zal_2022'),

-- ── Q32: P. gingivalis + trypsyna ──────────────────────────────────────
('mju-zal-082', 'MJU-ZAL',
 'Przyleganie Porphyromonas gingivalis do komórek nabłonkowych jest ułatwione po zadziałaniu:',
 '[
   {"id":"a","text":"neuraminidazy"},
   {"id":"b","text":"trypsyny"},
   {"id":"c","text":"amylazy"},
   {"id":"d","text":"fosfolipazy"},
   {"id":"e","text":"papainy"}
 ]'::jsonb,
 'b',
 '**Trypsyna** (proteaza serynowa o specyficzności na Arg-Lys) działa na powierzchniowe białka komórek nabłonkowych demaskując **kryptyczne receptory adhezyjne** dla *P. gingivalis*. Sama bakteria produkuje analogi: **gingipainy Rgp/Kgp** — proteazy cysteinowe o aktywności *„trypsyno-podobnej"* (cięcie po Arg-Lys), które *in vivo* pełnią tę samą funkcję — eksponują nowe miejsca wiązania na komórkach nabłonka kieszonki + uwalniają hemoglobinę i białka gospodarza dla heminy. Stąd test diagnostyczny: **BANA-test** (N-benzoyl-DL-arginine-2-naphthylamide) wykrywa aktywność trypsynopodobną *P. gingivalis*, *T. denticola*, *T. forsythia* — *„big three"* czerwonego kompleksu. *Neuraminidaza* (A) — kwas sialowy, np. influenza, *S. pneumoniae*. *Amylaza* (C) — cukry. *Fosfolipaza* (D) — błony. *Papaina* (E) — proteaza roślinna, ale niezwiązana z aktywacją receptorów dla P. gingivalis.',
 'e_mju_zal_2022'),

-- ── Q33: Pierwsi kolonizatorzy protez ──────────────────────────────────
('mju-zal-083', 'MJU-ZAL',
 'U pacjentów z ruchomymi protezami pierwszymi kolonizatorami tych powierzchni są:',
 '[
   {"id":"a","text":"Streptococcus mutans, Streptococcus oralis, Actinomyces israelii"},
   {"id":"b","text":"Candida albicans, Staphylococcus aureus, Actinomyces israelii"},
   {"id":"c","text":"Streptococcus oralis, Actinomyces israelii, Candida albicans"},
   {"id":"d","text":"Streptococcus mutans, Streptococcus sanguinis"},
   {"id":"e","text":"Streptococcus mutans, Actinomyces israelii"}
 ]'::jsonb,
 'd',
 '**Pierwsi kolonizatorzy akrylu** to **paciorkowce grupy mutans i mitis** — ***S. mutans*** + ***S. sanguinis*** (oraz *S. oralis*, *S. mitis*). Mechanizm: na akrylu w ciągu sekund-minut tworzy się **osłonka nabyta** (białka śliny analogiczne do tej na szkliwie — PRP, statheryny, mucyny), a paciorkowce wiążą się przez antygen I/II do tych białek (Q15 z 2023 — paciorkowce do 60-70% bakterii z protez). *Candida albicans* (B, C) — pojawia się **wtórnie** (sukcesja, kandydoza protetyczna 50-65% nosicieli protez), wymaga preekspozycji *S. mutans* tworzącego matrycę glukanów do przylegania. *S. aureus* (B) — sporadyczny, nie pionier. *Actinomyces israelii* (A, B, C, E) — *successor*, nie pionier, pojawia się w dojrzałej płytce. Klucz: zasada pionierzy = paciorkowce, *Candida* dołącza później.',
 'e_mju_zal_2022'),

-- ── Q34: Płyn płytki nazębnej (KONTROWERSYJNE) ─────────────────────────
-- UWAGA: pytanie z adnotacją "ponoć anulowane" w źródle. Klucz wskazuje C,
-- ale B również było podświetlone. Idziemy za kluczem (C) — kontrowersja
-- omówiona w wyjaśnieniu dla świadomości studenta.
('mju-zal-084', 'MJU-ZAL',
 'Które twierdzenie dotyczące płynu płytki nazębnej jest prawdziwe?',
 '[
   {"id":"a","text":"w płynie płytki nazębnej stosunek stężeń K+/Na+ jest niższy niż w ślinie"},
   {"id":"b","text":"obecność hydroksyproliny i hydroksylizyny w płynie płytki świadczy o intensywnej syntezie kolagenu zachodzącej w obrębie płytki nazębnej"},
   {"id":"c","text":"właściwości buforujące płynu płytki nazębnej są większe niż śliny"},
   {"id":"d","text":"zawartość białka w płynie płytki nazębnej jest niższa niż w ślinie"},
   {"id":"e","text":"stężenie lizozymu jest wyższe w ślinie niż w płynie płytki nazębnej"}
 ]'::jsonb,
 'c',
 '**UWAGA:** pytanie w źródle z adnotacją *„ponoć anulowane"* — klucz wskazuje **C** (właściwości buforujące płynu płytki > śliny), ale walidatorzy egzaminacyjni podświetlali też **B**. Idziemy za kluczem. **(C)** Buforowanie płynu płytki — wyższa zawartość białek, peptydów, amoniaku (z proteolizy) i wodorowęglanów lokalnie zatężonych w matrycy biofilmu. **(B)** *hydroksyprolina/hydroksylizyna* — aminokwasy *charakterystyczne dla kolagenu*; ich obecność w płynie płytki świadczy o **degradacji kolagenu** (z tkanek przyzębia) przez bakteryjne kolagenazy, NIE o syntezie (komórki płytki nie syntetyzują kolagenu) — stąd B w prawidłowej interpretacji jest fałszywe, **chyba że potraktować twierdzenie luźno**. **(A)** odwrócenie — K+/Na+ w płycie wyższy niż w ślinie (bakterie konsumują Na, akumulują K). **(D, E)** odwrócenia — białka i lizozym ze śliny napływają do płytki, ich stężenie tam jest *zbliżone lub wyższe*. Dla bezpieczeństwa: w sesji nauki obie opcje (B, C) są w „strefie buforowej" — przy nauce do egzaminu zaznacz C zgodnie z oficjalnym kluczem.',
 'e_mju_zal_2022'),

-- ── Q35: S. cricetus nie należy do grupy mitis ─────────────────────────
('mju-zal-085', 'MJU-ZAL',
 'Który z wymienionych gatunków nie jest zaliczany do grupy Streptococcus mitis?',
 '[
   {"id":"a","text":"Streptococcus sanguis"},
   {"id":"b","text":"Streptococcus gordonii"},
   {"id":"c","text":"Streptococcus parasanguinis"},
   {"id":"d","text":"Streptococcus cricetus"},
   {"id":"e","text":"Streptococcus oralis"}
 ]'::jsonb,
 'd',
 '***Streptococcus cricetus*** należy do **grupy *mutans*** (paciorkowce zmienne kariogenne, Q32 z 2023) — razem z *S. mutans*, *S. sobrinus*, *S. rattus*, *S. ferus*, *S. macacae*, *S. downei*. Pozostałe gatunki to klasycy **grupy *mitis*** — pionierzy zdrowej płytki nazębnej, *„dobrzy" paciorkowce*: ***S. sanguis*** (A — używana w źródle archaiczna nazwa; współcześnie ***S. sanguinis***), ***S. gordonii*** (B), ***S. parasanguinis*** (C), ***S. oralis*** (E). Mnemotechnika: **mitis = MGOSP** (mitis-gordonii-oralis-sanguinis-parasanguinis), **mutans = MSCRFMD** (mutans-sobrinus-cricetus-rattus-ferus-macacae-downei). Klinicznie *grupa mitis* częsta w **infekcyjnym zapaleniu wsierdzia** po zabiegach stomatologicznych (transient bacteriemia → przyleganie do uszkodzonych zastawek przez antygen I/II).',
 'e_mju_zal_2022'),

-- ── Q36: γ-hemoliza = S. salivarius ────────────────────────────────────
('mju-zal-086', 'MJU-ZAL',
 'Który z wymienionych gatunków paciorkowców powoduje hemolizę typu γ (brak hemolizy):',
 '[
   {"id":"a","text":"Streptococcus pneumoniae"},
   {"id":"b","text":"Streptococcus salivarius"},
   {"id":"c","text":"Streptococcus agalactiae"},
   {"id":"d","text":"Streptococcus pyogenes"},
   {"id":"e","text":"Streptococcus mitis"}
 ]'::jsonb,
 'b',
 'Trzy typy hemolizy na agarze krwawym: **α** — *„zieleniąca"* (niepełne utlenienie hemu → biliwerdyna; *viridans* — *S. mitis*, *S. pneumoniae*, *S. oralis*). **β** — *„czysta"* (kompletna liza erytrocytów → przejrzysta strefa; *S. pyogenes* — paskowate hemolizyny SLO/SLS, *S. agalactiae* — słabsza β + CAMP-test). **γ** — *„brak hemolizy"* (kolonie bez zmian wokół; ***S. salivarius***, *Enterococcus* itp.). Stąd: **(B)** *S. salivarius* — typowo **niehemolizujący (γ)** lub α słaby; preferuje powierzchnię języka (Q34 z 2023, lewan). **(A)** *S. pneumoniae* — **α**. **(C)** *S. agalactiae* — **β**. **(D)** *S. pyogenes* — **β** (klasyk!). **(E)** *S. mitis* — **α**. Klasyfikacja hemolizy to klucz pierwszego rzutu w diagnostyce paciorkowców.',
 'e_mju_zal_2022'),

-- ── Q37: Kiła w jamie ustnej ───────────────────────────────────────────
('mju-zal-087', 'MJU-ZAL',
 'Do objawów kiły w obrębie jamy ustnej należy/ą:',
 '[
   {"id":"a","text":"wrzód twardy w kile drugorzędowej"},
   {"id":"b","text":"owrzodzenie pełzające w jamie ustnej w kile pierwszorzędowej"},
   {"id":"c","text":"perforacja podniebienia w kile trzeciorzędowej"},
   {"id":"d","text":"kilaki umiejscowione w jamie ustnej w kile pierwszorzędowej"},
   {"id":"e","text":"siekacze Hutchinsona w kile pierwszorzędowej"}
 ]'::jsonb,
 'c',
 '**Kiła trzeciorzędowa** (*lues tertiaria*, 3-15+ lat od zakażenia) — destrukcja tkanek przez **kilaki gummowe** (*gummata*) w podniebieniu, języku, jamie nosowej → **perforacja podniebienia twardego/miękkiego** ze sztywnym, charakterystycznym obrazem („siodełkowaty nos" + szczeliny). Pozostałe odpowiedzi to **klasyczne odwrócenia stadiów** (zgodnie z regułą 5 — typowe błędy poznawcze): **(A)** *wrzód twardy (chancre)* — **kiła pierwszorzędowa**, nie drugorzędowa. **(B)** *owrzodzenia pełzające/błony śluzowej* — **kiła drugorzędowa** (*plaques muqueuses*), nie pierwszorzędowa. **(D)** *kilaki* — **kiła trzeciorzędowa**, nie pierwszorzędowa. **(E)** *siekacze Hutchinsona* (z półksiężycową bruzdą) — **kiła wrodzona**, nie nabyta pierwszorzędowa; triada Hutchinsona: zęby + zapalenie miąższowe rogówki + głuchota labiryntowa. Pułapka: każda zła odpowiedź ma poprawny *element* w niewłaściwym *kontekście stadium*.',
 'e_mju_zal_2022'),

-- ── Q38: Fusobacterium — asacharolityczne ──────────────────────────────
('mju-zal-088', 'MJU-ZAL',
 'Gatunki z tego rodzaju są bezwzględnie beztlenowe, asacharolityczne, zwykle niehemolizujące, do wzrostu wymagają bogatego podłoża. Powyższy opis dotyczy rodzaju:',
 '[
   {"id":"a","text":"Aggregatibacter"},
   {"id":"b","text":"Haemophilus"},
   {"id":"c","text":"Neisseria"},
   {"id":"d","text":"Fusobacterium"},
   {"id":"e","text":"Streptococcus"}
 ]'::jsonb,
 'd',
 'Cztery klucze: **(1) bezwzględnie beztlenowe**, **(2) asacharolityczne**, **(3) niehemolizujące**, **(4) wymagające bogatego podłoża**. Komplet pasuje do ***Fusobacterium*** — Gram(-) pleomorficzne pałeczki wrzecionowate, *bridge organism* biofilmu, produkujące maślan i propionian z białek (asacharolizm) — Q5/Q24 z 2023 (NUG), Q57/Q68 (*F. sulci*, *F. nucleatum*). Pułapki: **(A)** *Aggregatibacter* — **fakultatywny tlenowiec**, kapnofilny, **sacharolityczny** (rozkłada glukozę, maltozę). **(B)** *Haemophilus* — fakultatywny tlenowiec, wymaga **czynników X i V**, **sacharolityczny**. **(C)** *Neisseria* — **tlenowiec**, sacharolityczny (Q11/Q61). **(E)** *Streptococcus* — **fakultatywny tlenowiec**, sacharolityczny, większość *hemolizuje* (α/β; Q86). Klucz: tylko *Fusobacterium* spełnia wszystkie 4 cechy naraz.',
 'e_mju_zal_2022'),

-- ── Q39: SARS-CoV-2 — osłonka ──────────────────────────────────────────
('mju-zal-089', 'MJU-ZAL',
 'Wskaż prawidłowe twierdzenie dotyczące wirusa SARS-CoV-2:',
 '[
   {"id":"a","text":"jego kapsyd jest otoczony osłonką"},
   {"id":"b","text":"zawiera RNA o ujemnej polarności"},
   {"id":"c","text":"nie ulega inaktywacji podczas 30 minutowego ogrzewania w temp. 60°C"},
   {"id":"d","text":"jego rozmiary wynoszą około 200 nm"},
   {"id":"e","text":"łączy się z komórką za pośrednictwem receptorów ACE 1"}
 ]'::jsonb,
 'a',
 '***SARS-CoV-2*** (rodzina *Coronaviridae*) to **otoczkowy wirus RNA o dodatniej polarności (+ssRNA)** — osłonka lipidowa z białkami **S (spike), M (membranowe), E (envelope), N (nukleokapsyd)**. Otoczka odpowiada za **wrażliwość na detergenty/alkohol** (dlatego mydło i 70% etanol działają!). Pozostałe: **(B)** *„ujemna polarność"* — odwrócenie; *SARS-CoV-2 to (+)ssRNA*, czyli RNA *„gotowy do tłumaczenia"* — przy wejściu do komórki od razu jest mRNA dla rybosomu. Wirusy (-)ssRNA to grypa, rabies, ebola, RSV. **(C)** *„nie ulega inaktywacji 60°C/30min"* — *odwrócenie*; SARS-CoV-2 **ulega** inaktywacji termicznej (60°C/30 min, 70°C/5 min) — stąd skuteczność pasteryzacji i autoklawu. **(D)** *200 nm* — za duże; rzeczywisty rozmiar **60-140 nm** (z wypustkami S do 220 nm, ale wirion ~100 nm). **(E)** ***ACE2***, nie *ACE1* — *„receptor wejścia"* (klasyczna pułapka „one letter difference"); proteaza komórkowa **TMPRSS2** aktywuje białko S.',
 'e_mju_zal_2022'),

-- ── Q40: Adenowirusy — ikosaedralne ────────────────────────────────────
('mju-zal-090', 'MJU-ZAL',
 'Przykładem wirusów o dwudziestościennej (ikosaedralnej) budowie są:',
 '[
   {"id":"a","text":"wirusy grypy"},
   {"id":"b","text":"adenowirusy"},
   {"id":"c","text":"wirusy wścieklizny"},
   {"id":"d","text":"wirusy mozaiki tytoniowej"},
   {"id":"e","text":"wirusy ospy prawdziwej"}
 ]'::jsonb,
 'b',
 '**Symetrie kapsydu wirusów** — trzy główne typy: **(1) ikosaedralna** (dwudziestościan, 20 trójkątnych ścian, 12 wierzchołków) — adenowirusy (charakterystyczne *„fibry"* z wierzchołków, Q37 z 2023), pikornawirusy (polio, rhino, HAV), parwowirusy, papilomawirusy. **(2) helikalna** (spiralna) — wirusy grypy (A — wewnętrzny nukleokapsyd RNP), rabies (C, *„kulista" zewnętrzna, ale helikalny nukleokapsyd"*), TMV (D, klasyczny przykład helikalny — pręcikowaty). **(3) złożona** (*complex*) — wirusy ospy (E, *Poxviridae* — *„box-shaped"*, brak prostej symetrii), bakteriofagi typu T (głowa+ogonek). Stąd ikosaedralne = **B (adenowirusy)** — klasyczny przykład egzaminacyjny. Klucz: symetria kapsydu = jedna z 6 podstawowych cech klasyfikacji ICTV (Baltimorea).',
 'e_mju_zal_2022'),
-- ── Q41: Fluor — mechanizm trójpunktowy ────────────────────────────────
('mju-zal-091', 'MJU-ZAL',
 'Fluor wpływa hamująco na przemianę materii bakterii płytki nazębnej poprzez:',
 '[
   {"id":"a","text":"zmniejszenie wydajności glikolizy"},
   {"id":"b","text":"blokowanie systemu PEP-PTS"},
   {"id":"c","text":"hamowanie syntezy glikogenu"},
   {"id":"d","text":"prawidłowe A, B"},
   {"id":"e","text":"prawidłowe A, B, C"}
 ]'::jsonb,
 'e',
 '**Fluor** ma **trójtorowy** mechanizm antybakteryjny w płytce, niezależny od remineralizacji szkliwa (która jest *innym*, równoległym mechanizmem). **(A) Hamowanie glikolizy** — F- jako składnik **fluoroapatytu enolazy** blokuje **enolazę** (przejście 2-fosfoglicerynian → fosfoenolopirogronian, PEP) → spadek produkcji ATP. **(B) Blokada PEP-PTS** — niedobór PEP (przez enolazę powyżej) → mniej fosforylacji cukrów na wejściu (system PEP-PTS dostarcza P z PEP) → bakterie nie mogą transportować ani fosforylować glukozy. **(C) Hamowanie syntezy glikogenu wewnątrzkomórkowego (IPS, *intracellular polysaccharide stores*)** — bakterie nie mogą gromadzić zapasów na *„noc"* (gdy brak cukru z diety). Wszystkie 3 efekty razem → **E**. Klinicznie: fluor (NaF, SnF2, AmF — aminefluoryd) w pastach to nie tylko remineralizator, ale i **inhibitor metabolizmu *S. mutans***. To dlatego pasty z fluorem działają „podwójnie".',
 'e_mju_zal_2022'),

-- ── Q42: Gram-dodatni z listy = A. israelii ────────────────────────────
('mju-zal-092', 'MJU-ZAL',
 'Spośród wymienionych wskaż drobnoustrój Gram-dodatni:',
 '[
   {"id":"a","text":"Serratia marcescens"},
   {"id":"b","text":"Porphyromonas gingivalis"},
   {"id":"c","text":"Neisseria subflava"},
   {"id":"d","text":"Campylobacter jejuni"},
   {"id":"e","text":"Actinomyces israelii"}
 ]'::jsonb,
 'e',
 '***Actinomyces israelii*** — Gram(+) pałeczka nitkowata, beztlenowiec; jedyny Gram(+) na liście (Q2/Q52). Pozostałe to **Gram-ujemne**: **(A)** *Serratia marcescens* — Gram(-) pałeczka (Enterobacteriaceae), klasyk infekcji szpitalnych, czerwony pigment **prodygiozyna**. **(B)** *Porphyromonas gingivalis* — Gram(-) pałeczka beztlenowa, czerwony kompleks. **(C)** *Neisseria subflava* — Gram(-) dwoinka (Q11/Q18 z 2023). **(D)** *Campylobacter jejuni* — Gram(-) pałeczka spiralna („mewka"), patogen biegunki zakaźnej, w jamie ustnej oportunistycznie. Mnemotechnika: **„actino" = aktyny = jak komórki ssaków (Gram+)**; **„neisseria/porphyro/serratia/campylo" = brzmią obco/„dziko" = Gram-** (regułka prymitywna ale działa w 80%).',
 'e_mju_zal_2022'),

-- ── Q43: Gram(-) pałeczka = Prevotella ─────────────────────────────────
('mju-zal-093', 'MJU-ZAL',
 'Spośród wymienionych wskaż pałeczkę Gram-ujemną:',
 '[
   {"id":"a","text":"Prevotella intermedia"},
   {"id":"b","text":"Neisseria sicca"},
   {"id":"c","text":"Staphylococcus epidermidis"},
   {"id":"d","text":"Bacillus subtilis"},
   {"id":"e","text":"Lactobacillus acidophilus"}
 ]'::jsonb,
 'a',
 'Pytanie testuje **dwie cechy jednocześnie**: morfologię (*pałeczka*) i barwienie (*Gram-ujemna*). ***Prevotella intermedia*** (A) — Gram(-) pałeczka beztlenowa, czarno-pigmentowana, klasyk ciążowego gingivitis (Q58) i pomarańczowego kompleksu. Pozostałe nie pasują *jednym* niuansem każda — klasyczna *„pułapka pojedynczego niuansu"*: **(B)** *Neisseria sicca* — Gram(-) ✓, ale **ziarniak**, nie pałeczka. **(C)** *Staphylococcus epidermidis* — **Gram(+)** ✗, ziarniak. **(D)** *Bacillus subtilis* — pałeczka ✓, ale **Gram(+)** ✗ (przetrwalniki!). **(E)** *Lactobacillus acidophilus* — pałeczka ✓, ale **Gram(+)** ✗ (klasyczne paciorki *„Doderleina"*). Klucz dydaktyczny: zawsze sprawdzaj **dwa wymiary** (kształt + Gram), opcja chybiająca jednego z nich jest błędna.',
 'e_mju_zal_2022'),

-- ── Q44: Ziehl-Neelsen — kwasoodporne na czerwono ─────────────────────
('mju-zal-094', 'MJU-ZAL',
 'Wskaż twierdzenie prawdziwe na temat barwienia Ziehla-Neelsena:',
 '[
   {"id":"a","text":"służy do barwienia przetrwalników"},
   {"id":"b","text":"jest wykorzystywane do diagnostyki błonicy"},
   {"id":"c","text":"w tym typie barwienia bakterie kwasoodporne przybierają kolor czerwony pochodzący od fuksyny (nie odbarwiają się w kwaśnym alkoholu)"},
   {"id":"d","text":"jest to metoda pozwalająca wykryć polifosforany w komórkach maczugowców"},
   {"id":"e","text":"służy do wykrycia ciałek zapasowych (Ernsta-Babesa) u Corynebacterium"}
 ]'::jsonb,
 'c',
 '**Barwienie Ziehla-Neelsena (ZN)** = wykrywanie **kwasoodporności (AFB, *acid-fast bacilli*)** — diagnostyka **prątków** (*Mycobacterium tuberculosis*, *M. leprae*, *M. avium*). Procedura: **(1)** fuksyna karbolowa + ogrzewanie (penetracja przez woskową ścianę z kwasami mikolowymi); **(2)** odbarwianie **kwaśnym alkoholem (3% HCl w 95% etanolu)** — bakterie kwasoodporne **zatrzymują czerwień fuksyny** (gruba warstwa lipidów chroni), pozostałe się odbarwiają; **(3)** dobarwianie błękitem metylenowym → tło niebieskie + prątki *„różowo-czerwone pałeczki"*. Pułapki — wszystkie pozostałe to **inne barwienia**: **(A)** *przetrwalniki* → **Schaeffer-Fulton** (zielona malachit + safranina). **(B)** *błonica/maczugowce* → **Neisser** (czerń + brąz, wykrywa ziarna metachromatyczne Ernst-Babesa). **(D, E)** *polifosforany Ernst-Babes* → także **Neisser**, nie ZN.',
 'e_mju_zal_2022'),

-- ── Q45: Chapman — NaCl 7,5% (nie ma w opcjach) ───────────────────────
('mju-zal-095', 'MJU-ZAL',
 'Czynnikiem wybiórczym w podłożu Chapmana jest:',
 '[
   {"id":"a","text":"7,5% NaOH"},
   {"id":"b","text":"mannitol"},
   {"id":"c","text":"czerwień fenolowa"},
   {"id":"d","text":"sole żółci"},
   {"id":"e","text":"wszystkie powyższe odpowiedzi są nieprawidłowe"}
 ]'::jsonb,
 'e',
 'Czynnikiem wybiórczym (selektywnym) w **agarze Chapmana** (Q44 z 2023 — *gronkowce*) jest **7,5% NaCl** — wysokie stężenie chlorku sodu hamuje wzrost większości bakterii, tolerują je tylko ***Staphylococcus*** (halotolerancja). Pytanie jest „podstępne" — opcja **(A)** mówi *„NaOH"* (zasada sodowa!), nie NaCl — to **wodorotlenek**, który zabiłby wszystko, nie selekcjonowałby gronkowców. **(B)** *mannitol* — to **substrat** różnicujący w Chapman (fermentacja → zmiana koloru), nie czynnik wybiórczy. **(C)** *czerwień fenolowa* — to **wskaźnik pH** (żółta przy fermentacji mannitolu przez *S. aureus*), nie selektor. **(D)** *sole żółci* — to selektor w **agarze MacConkeya** dla pałeczek jelitowych, nie w Chapman. Stąd **wszystkie wymienione są nieprawidłowe** → **E**. Pułapka „one letter difference": NaCl ≠ NaOH — jeden klasyczny błąd przy szybkim czytaniu.',
 'e_mju_zal_2022'),

-- ── Q46: Antybiogram gronkowców = Mueller-Hinton ──────────────────────
('mju-zal-096', 'MJU-ZAL',
 'Które z wymienionych podłoży służy do oceny lekowrażliwości gronkowców?',
 '[
   {"id":"a","text":"Löwensteina-Jensena"},
   {"id":"b","text":"Ogawy"},
   {"id":"c","text":"Stonebrinka"},
   {"id":"d","text":"Mueller-Hintona"},
   {"id":"e","text":"Middlebrooka"}
 ]'::jsonb,
 'd',
 '**Agar Mueller-Hinton (MH)** = **złoty standard antybiogramu** (testy lekowrażliwości metodą **Kirby-Bauer** — krążki bibułowe nasączone antybiotykiem, pomiar stref zahamowania wzrostu wg standardów **EUCAST/CLSI**). Wymagania MH: pH 7,2-7,4, kationy Ca2+/Mg2+ w określonym stężeniu (wpływają na MIC aminoglikozydów), grubość 4 mm. Dla *Streptococcus*, *Haemophilus*, *Neisseria* używa się **MH wzbogaconego krwią/NAD+ (MH-F, MH-Hb)**. Pozostałe opcje to **podłoża dla prątków** (mykobakterii): **(A)** *Löwenstein-Jensen* — klasyczna pożywka jajowa (Q44 z 2023). **(B)** *Ogawa* — analog L-J, alternatywa stosowana w Azji. **(C)** *Stonebrink* — modyfikacja L-J z pirogronianem (dla *M. bovis* nie używającym glicerolu). **(E)** *Middlebrook* — syntetyczne podłoże agarowe dla prątków. Klucz: jeśli widzisz „Mueller-Hinton" — to o antybiotykach.',
 'e_mju_zal_2022'),

-- ── Q47: Oportunistyczni patogeni ──────────────────────────────────────
('mju-zal-097', 'MJU-ZAL',
 'Spośród wymienionych wskaż patogeny oportunistyczne: a) Porphyromonas gingivalis; b) Candida albicans; c) Clostridium botulinum; d) Pseudomonas aeruginosa; e) Salmonella Typhi; f) Candida auris. Prawidłowe zestawienie to:',
 '[
   {"id":"a","text":"a, b, c, d"},
   {"id":"b","text":"b, c, d, f"},
   {"id":"c","text":"b, d, e, f"},
   {"id":"d","text":"b, d, f"},
   {"id":"e","text":"b, e, f"}
 ]'::jsonb,
 'd',
 '**Patogeny oportunistyczne** = mikroorganizmy chorobotwórcze **tylko** w warunkach **osłabionej odporności** lub **przerwania bariery** (cewniki, oparzenia, transplantacje, HIV, neutropenia). U zdrowego — komensale lub środowiskowe. Klasyczna trójka oportunistów z listy: **(b)** ***Candida albicans*** — komensal jamy ustnej, kandydoza tylko gdy dysbioza/immunosupresja (Q9 z 2023 — kserostomia, sterydy, antybiotyki); **(d)** ***Pseudomonas aeruginosa*** — środowiskowa (woda, gleba), oportunista u OIT, mukowiscydoza, oparzenia; **(f)** ***Candida auris*** — emerging *multidrug-resistant* drożdżak, oportunistyczne zakażenia szpitalne. Stąd **D = b, d, f**. Patogeny **obligatoryjne** (zawsze chorobotwórcze): **(a)** *P. gingivalis* — *właściwy* patogen periodontopatii u praktycznie wszystkich; **(c)** *C. botulinum* — toksyna botulinowa działa nawet u zdrowych; **(e)** *S. Typhi* — dur brzuszny, klasyczna patogen obligatoryjny (zakaża zdrowych).',
 'e_mju_zal_2022'),

-- ── Q48: IgA w ślinie ──────────────────────────────────────────────────
('mju-zal-098', 'MJU-ZAL',
 'Która z wymienionych klas przeciwciał przeważa w ślinie spoczynkowej?',
 '[
   {"id":"a","text":"IgA"},
   {"id":"b","text":"IgG"},
   {"id":"c","text":"IgM"},
   {"id":"d","text":"IgE"},
   {"id":"e","text":"IgD"}
 ]'::jsonb,
 'a',
 '**Wydzielnicza IgA (sIgA, *secretory IgA*)** dominuje we wszystkich wydzielinach śluzówkowych — ślinie, łzach, mleku, śluzie nosowo-gardłowym, jelitowym. W ślinie spoczynkowej **>95%** immunoglobulin to **sIgA** produkowana przez plazmocyty obrzeży ślinianek. Struktura: **dimer IgA + łańcuch J + komponent wydzielniczy (SC, secretory component)** — SC dodawany podczas transcytozy przez komórki gruczołowe; chroni Ig przed proteolizą śliny. Funkcje: **immune exclusion** — agglutynacja bakterii i zapobieganie ich przyleganiu do błon śluzowych (głównie przez wiązanie adhezyn — Ag I/II *S. mutans*!), neutralizacja toksyn, blokada wchłaniania alergenów. Niedobór sIgA = wzrost ryzyka próchnicy, infekcji błon śluzowych. *IgG* (B) — pojawia się w **płynie dziąsłowym** (przesącz osocza, GCF), nie w ślinie. *IgM, IgE, IgD* (C, D, E) — śladowe ilości w ślinie.',
 'e_mju_zal_2022'),

-- ── Q49: Składniki śliny spoczynkowej — kolejność ─────────────────────
('mju-zal-099', 'MJU-ZAL',
 'Wskaż prawidłowe zestawienie określające zawartość poszczególnych składników w ślinie spoczynkowej:',
 '[
   {"id":"a","text":"węglan > potas > wapń > fosforan"},
   {"id":"b","text":"węglan > potas > sód > magnez"},
   {"id":"c","text":"magnez > fosforan > wapń > węglan"},
   {"id":"d","text":"sód > magnez > fosforan > potas"},
   {"id":"e","text":"potas > sód > wapń > magnez"}
 ]'::jsonb,
 'e',
 '**Ślina spoczynkowa** ma **wysokie K+ i niskie Na+** — odwrotnie niż osocze. Mechanizm: ślinianki w trybie spoczynkowym **aktywnie resorbują Na+** z pierwotnej śliny (izotonicznej z osoczem) w przewodach, jednocześnie **sekrując K+** → ślina hipotoniczna, K+ >> Na+. Stężenia rzędu: **K+ ~20-40 mmol/L**, **Na+ ~5-15 mmol/L**, **Ca2+ ~1-2 mmol/L**, **Mg2+ ~0,2-0,3 mmol/L** → kolejność **K > Na > Ca > Mg** = **E**. W *ślinie pobudzonej* (Q16 z 2023) napływ z przyusznicy → Na+ wzrasta, K+ relatywnie spada (jednak wciąż K+ ≥ Na+ w większości pomiarów). Stężenia HCO3- (węglanu) w spoczynku są **niskie** (~2-5 mmol/L, niski potencjał buforujący), w pobudzeniu silnie rosną do ~20-40 mmol/L (główny bufor antypróchnicowy).',
 'e_mju_zal_2022'),

-- ── Q50: Sód najwyższy w GCF ───────────────────────────────────────────
('mju-zal-100', 'MJU-ZAL',
 'Średnie stężenie którego z wymienionych składników jest najwyższe w płynie dziąsłowym?',
 '[
   {"id":"a","text":"węglan"},
   {"id":"b","text":"potas"},
   {"id":"c","text":"sód"},
   {"id":"d","text":"magnez"},
   {"id":"e","text":"fosforan"}
 ]'::jsonb,
 'c',
 '**Płyn dziąsłowy (GCF)** to **eksudat osocza** przesączający się przez nabłonek przyczepu — stąd skład **zbliżony do surowicy**, nie do śliny. W osoczu/GCF **najwyższym kationem** jest **Na+** (~140 mmol/L) — dlatego sód wygrywa wszystkie inne wymienione: **(B)** potas ~4-5 mmol/L (vs ~20-40 w ślinie — odwrócenie!), **(D)** magnez ~0,8 mmol/L, **(A, E)** węglan/fosforan jako aniony rzędu kilku-kilkudziesięciu mmol/L, ale wciąż poniżej Na+. To kluczowa różnica metaboliczna i diagnostyczna **GCF vs ślina**: ślina ma odwrócony stosunek Na/K (Q99), GCF zachowuje proporcje osocza (Q42 z 2023). Kliniczne: **wysokie stężenie Ca2+ w GCF** sprzyja mineralizacji **kamienia poddziąsłowego** (różny od naddziąsłowego, który wywodzi się ze śliny). Klucz: pamiętaj — GCF = osocze, ślina = odwrócone Na/K.',
 'e_mju_zal_2022');

-- ─────────────────────────────────────────────────────────────────────
-- AKTUALIZACJA LICZNIKA QUESTION_COUNT NA KAFELKU TEMATU
-- (zliczy 50 + 25 + 25 = 100 pytań w MJU-ZAL)
-- ─────────────────────────────────────────────────────────────────────
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id = 'MJU-ZAL'
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

-- ============================================================
-- KONIEC BATCHA B: e_mju_zal_2022 (mju-zal-076 … mju-zal-100)
-- 25 pytań · topic_id = MJU-ZAL · Łącznie w worku: 100 pytań
-- ============================================================
