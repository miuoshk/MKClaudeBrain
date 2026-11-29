-- ============================================================
-- BATCH: e_anat_2024/1  ·  stoma-anatomia
-- Source: ANAT-e2024-1.txt (Egzamin Anatomia, Termin I 23/24, UMS Zabrze)
-- Date:   2026-05-17
-- Count:  93 pytania (ID ANAT-e2024-1-196 do 288)
-- Format: explanation z markdown (bold/italic/listy)
-- ============================================================

BEGIN;

-- ============================================================
-- A) Safety net: upewnij sie ze 5 dodatkowych topikow istnieja
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('ANA-OUN', 'stoma-anatomia', 'Ośrodkowy układ nerwowy',     6, 0),
  ('ANA-OBW', 'stoma-anatomia', 'Nerwy obwodowe i sploty',     7, 0),
  ('ANA-KON', 'stoma-anatomia', 'Anatomia kończyn',            8, 0),
  ('ANA-TUL', 'stoma-anatomia', 'Anatomia tułowia',            9, 0),
  ('ANA-TRZ', 'stoma-anatomia', 'Trzewia (serce, płuca, jelita, układ moczowo-płciowy)', 10, 0)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- B) Pytania (93 sztuk)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   source_exam, source_code, theme_label, subtheme_label, batch_label)
VALUES

('ana-oun-023', 'ANA-OUN',
 'Włókna korowo-jądrowe przechodzą przez:',
 '[{"id": "a", "text": "Część przednią odnogi przedniej torebki wewnętrznej"}, {"id": "b", "text": "Część tylną odnogi przedniej torebki wewnętrznej"}, {"id": "c", "text": "Kolano torebki wewnętrznej"}, {"id": "d", "text": "Część przednią odnogi tylnej torebki wewnętrznej"}, {"id": "e", "text": "Część tylną odnogi tylnej torebki wewnętrznej"}]'::jsonb,
 'c',
 '**Torebka wewnętrzna** ma kształt litery „V" leżącej na boku — odnoga przednia, **kolano** i odnoga tylna. **Włókna korowo-jądrowe** (do jąder ruchowych nerwów czaszkowych) biegną przez **kolano**. **Włókna korowo-rdzeniowe** (do rdzenia kręgowego) — przez **przednie 2/3 odnogi tylnej**. Tylna 1/3 odnogi tylnej + część zasoczewkowa: drogi czuciowe i wzrokowe (promienistość wzrokowa). Klinicznie: udar lakunarny torebki = klasyczny czysto ruchowy zespół połowiczy z porażeniem nerwów czaszkowych po stronie przeciwnej.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-196',
 'Ośrodkowy układ nerwowy', 'Torebka wewnętrzna', 'e_anat_2024/1'),

('ana-oun-024', 'ANA-OUN',
 'Tętnica łącząca tylna jest gałęzią:',
 '[{"id": "a", "text": "Tętnicy kręgowej"}, {"id": "b", "text": "Tętnicy podstawnej"}, {"id": "c", "text": "Tętnicy tylnej mózgu"}, {"id": "d", "text": "Tętnicy środkowej mózgu"}, {"id": "e", "text": "Tętnicy szyjnej wewnętrznej"}]'::jsonb,
 'e',
 '**T. łącząca tylna** (*a. communicans posterior*) odchodzi od **tętnicy szyjnej wewnętrznej** i łączy ją z **t. tylną mózgu** (gałąź t. podstawnej) — zamyka **koło Willisa** od strony tylnej. Jest częstym miejscem **tętniaków** — uciska wówczas **nerw III** (oczoruchowy), dając porażenie z opadnięciem powieki i poszerzoną źrenicą. Mnemonik koła: ICA → ACA + MCA, ACA łączone przez a. comm. anterior; ICA → **a. comm. posterior** → PCA.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-197',
 'Ośrodkowy układ nerwowy', 'Koło Willisa', 'e_anat_2024/1'),

('ana-oun-025', 'ANA-OUN',
 'Zatoki żylne mózgowia leżą między:',
 '[{"id": "a", "text": "Oponą pajęczą a miękką"}, {"id": "b", "text": "Oponą miękką a twardą"}, {"id": "c", "text": "Oponą pajęczą a twardą"}, {"id": "d", "text": "Komorami mózgu"}, {"id": "e", "text": "Blaszkami opony twardej"}]'::jsonb,
 'e',
 '**Zatoki opony twardej** (*sinus durae matris*) to przestrzenie żylne **wewnątrz opony twardej** — między jej blaszką okostnową (zewnętrzną) a oponową (wewnętrzną). Ściany zatok nie mają mięśniówki ani zastawek, więc krew płynie biernie. Zbierają krew z mózgowia i odprowadzają ją głównie do **żył szyjnych wewnętrznych** przez **otwór żyły szyjnej**. Stąd ryzyko **zakrzepicy zatok (CVST)** i propagacji infekcji z okolicy twarzy przez **zatokę jamistą** (związanej z żyłą kątową).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-198',
 'Ośrodkowy układ nerwowy', 'Zatoki żylne mózgu', 'e_anat_2024/1'),

('ana-obw-021', 'ANA-OBW',
 'Nerw pachowy odchodzi z:',
 '[{"id": "a", "text": "Pęczka tylnego"}, {"id": "b", "text": "Pęczka bocznego"}, {"id": "c", "text": "Pęczka przyśrodkowego"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe B i C"}]'::jsonb,
 'a',
 '**Nerw pachowy** (*n. axillaris*, C5–C6) odchodzi od **pęczka tylnego** splotu ramiennego — razem z **nerwem promieniowym** (drugą gałęzią końcową tego pęczka). Z pęczka **bocznego** wychodzą: n. mięśniowo-skórny + korzeń boczny n. pośrodkowego. Z **przyśrodkowego**: n. łokciowy + korzeń przyśrodkowy n. pośrodkowego. Mnemonik gałęzi pęczka tylnego: **„STAR"** — Subscapular, Thoracodorsal, Axillary, Radial.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-199',
 'Obwodowy układ nerwowy', 'Splot ramienny', 'e_anat_2024/1'),

('ana-obw-022', 'ANA-OBW',
 'Uszkodzenie nerwu mięśniowo-skórnego spowoduje przede wszystkim utrudnienie w ruchach:',
 '[{"id": "a", "text": "Zginania w stawie ramiennym i prostowania w stawie łokciowym"}, {"id": "b", "text": "Prostowania w stawie ramiennym i zginania w stawie łokciowym"}, {"id": "c", "text": "Prostowania w obu stawach"}, {"id": "d", "text": "Zginania w stawie ramiennym i zginania w stawie łokciowym"}, {"id": "e", "text": "Odwodzenia w stawie ramiennym i nawracania w stawie łokciowym"}]'::jsonb,
 'd',
 '**Nerw mięśniowo-skórny** unerwia mięśnie przedziału przedniego ramienia: **kruczo-ramienny**, **dwugłowy ramienia** i **ramienny**. Uszkodzenie → osłabienie **zginania w stawie łokciowym** (głównie biceps i brachialis) i pomocniczo **zginania w stawie ramiennym** (kruczo-ramienny). Dodatkowo: zniesienie **supinacji** przedramienia (biceps to silny supinator) + znieczulenie skóry **bocznej strony przedramienia** (jego gałąź końcowa).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-200',
 'Obwodowy układ nerwowy', 'Nerw mięśniowo-skórny', 'e_anat_2024/1'),

('ana-obw-023', 'ANA-OBW',
 'Nerw łokciowy oddaje między innymi gałęzie do:',
 '[{"id": "a", "text": "Mięśnia zginacza powierzchownego palców dla palca I, II i III"}, {"id": "b", "text": "Mięśnia zginacza głębokiego palców dla palca I, II i III"}, {"id": "c", "text": "Mięśnia zginacza powierzchownego i głębokiego palców dla palca IV i V"}, {"id": "d", "text": "Mięśnia zginacza powierzchownego palców dla palca IV i V"}, {"id": "e", "text": "Mięśnia zginacza głębokiego palców dla palca IV i V"}]'::jsonb,
 'e',
 '**Nerw łokciowy** w przedramieniu unerwia: **m. zginacz łokciowy nadgarstka** + **część zginacza głębokiego palców dla IV i V**. Cały **m. zginacz powierzchowny palców** + **zginacz głęboki dla II i III** unerwia **n. pośrodkowy**. To podstawa **„znaku przysięgi"**: uszkodzenie n. pośrodkowego → pacjent próbujący zacisnąć pięść nie może zgiąć II i III palca (działają tylko IV i V z n. łokciowego).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-201',
 'Obwodowy układ nerwowy', 'Nerw łokciowy', 'e_anat_2024/1'),

('ana-obw-024', 'ANA-OBW',
 'Gałąź płciowa nerwu płciowo-udowego biegnie przez:',
 '[{"id": "a", "text": "Kanał przywodzicieli"}, {"id": "b", "text": "Kanał udowy"}, {"id": "c", "text": "Kanał pachwinowy"}, {"id": "d", "text": "Rozstęp naczyń"}, {"id": "e", "text": "Rozstęp mięśni"}]'::jsonb,
 'c',
 '**Nerw płciowo-udowy** (*n. genitofemoralis*, L1–L2) dzieli się na dwie gałęzie: **płciową** i **udową**. Gałąź **płciowa** wchodzi do **kanału pachwinowego** przez pierścień pachwinowy głęboki i unerwia ruchowo m. dźwigacz jądra, a czuciowo skórę moszny (lub warg sromowych większych u kobiet). Gałąź **udowa** przechodzi przez **rozstęp naczyń** pod więzadłem pachwinowym i unerwia skórę trójkąta udowego.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-202',
 'Obwodowy układ nerwowy', 'Nerw płciowo-udowy', 'e_anat_2024/1'),

('ana-kon-028', 'ANA-KON',
 'Mięśnie przywodziciele uda są unerwione przez nerw:',
 '[{"id": "a", "text": "Udowy"}, {"id": "b", "text": "Gałąź udową n. płciowo-udowego"}, {"id": "c", "text": "Pośladkowy górny"}, {"id": "d", "text": "Pośladkowy dolny"}, {"id": "e", "text": "Zasłonowy"}]'::jsonb,
 'e',
 '**Mięśnie przywodzące uda** (przywodziciel długi, krótki, wielki — część przyśrodkowa, smukły, grzebieniowy — częściowo) unerwia **n. zasłonowy** (L2–L4). Wychodzi z miednicy przez **kanał zasłonowy** i wchodzi do grupy przyśrodkowej uda. **Wyjątek**: część kulszowa **m. przywodziciela wielkiego** unerwiona przez n. piszczelowy (z n. kulszowego). **N. udowy** — prostowniki uda (m. czworogłowy + krawiecki + grzebieniowy częściowo). Klinicznie: uszkodzenie n. zasłonowego → trudność z **krzyżowaniem nogi przez nogę**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-203',
 'Układ ruchu kończyn', 'Mięśnie przywodzące uda', 'e_anat_2024/1'),

('ana-obw-025', 'ANA-OBW',
 'Opadanie stopy (brak możliwości wykonania zgięcia grzbietowego stopy) jest spowodowane uszkodzeniem nerwu:',
 '[{"id": "a", "text": "Piszczelowego"}, {"id": "b", "text": "Podeszwowego"}, {"id": "c", "text": "Łydkowego"}, {"id": "d", "text": "Strzałkowego głębokiego"}, {"id": "e", "text": "Strzałkowego powierzchownego"}]'::jsonb,
 'd',
 '**Stopa opadająca** (*pes equinus*, „foot drop") = brak zgięcia grzbietowego stopy — wynika z porażenia mięśni przedziału **przedniego goleni** (piszczelowy przedni, prostowniki palców), które unerwia **nerw strzałkowy głęboki**. **Strzałkowy powierzchowny** unerwia mm. strzałkowe długi i krótki (ewersja); **piszczelowy** — zginacze podeszwowe (przeciwnik). Klinicznie: nerw strzałkowy wspólny owija się wokół **głowy strzałki** — łatwe miejsce ucisku (gips, krzyżowanie nóg, długie leżenie na boku).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-204',
 'Obwodowy układ nerwowy', 'Nerw strzałkowy', 'e_anat_2024/1'),

('ana-oun-026', 'ANA-OUN',
 'Ściana przyśrodkowa rogu przedniego komory bocznej jest utworzona przez:',
 '[{"id": "a", "text": "Zasłonę rdzeniową górną"}, {"id": "b", "text": "Splot naczyniówkowy"}, {"id": "c", "text": "Sklepienie"}, {"id": "d", "text": "Ciało modzelowate"}, {"id": "e", "text": "Przegrodę przezroczystą"}]'::jsonb,
 'e',
 '**Róg przedni komory bocznej** ma cztery ściany: górną — **ciało modzelowate**, dolną i boczną — głowa **jądra ogoniastego**, przednią — **kolano ciała modzelowatego**, a **przyśrodkową** — **przegrodę przezroczystą** (*septum pellucidum*). Przegroda to cienka, parzysta blaszka rozpięta między ciałem modzelowatym a sklepieniem; oddziela dwa rogi przednie. Splot naczyniówkowy do rogu przedniego **nie wchodzi** — zaczyna się dopiero od otworu Monro w trzonie.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-205',
 'Ośrodkowy układ nerwowy', 'Komora boczna', 'e_anat_2024/1'),

('ana-oun-027', 'ANA-OUN',
 'Powierzchnię grzbietową mostu i rdzenia przedłużonego oddzielają:',
 '[{"id": "a", "text": "Prążki móżdżkowe komory trzeciej"}, {"id": "b", "text": "Prążki rdzeniowe komory trzeciej"}, {"id": "c", "text": "Prążki móżdżkowe komory czwartej"}, {"id": "d", "text": "Prążki rdzeniowe komory czwartej"}, {"id": "e", "text": "Konary mózgu"}]'::jsonb,
 'd',
 '**Prążki rdzeniowe komory czwartej** (*striae medullares ventriculi quarti*) biegną poprzecznie przez dno komory IV i stanowią **anatomiczną granicę między grzbietową powierzchnią mostu (powyżej) a rdzeniem przedłużonym (poniżej)**. Są to włókna z jąder ślimakowych grzbietowych biegnące do móżdżku przez konar dolny. „Prążki móżdżkowe komory trzeciej" to czysty dystraktor — nie istnieje. **Konary mózgu** to brzuszna strona śródmózgowia, nie granica między mostem a rdzeniem przedłużonym.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-206',
 'Ośrodkowy układ nerwowy', 'Rdzeń przedłużony', 'e_anat_2024/1'),

('ana-oun-028', 'ANA-OUN',
 'Wzgórek nerwu twarzowego znajduje się w:',
 '[{"id": "a", "text": "Śródmózgowiu"}, {"id": "b", "text": "Międzymózgowiu"}, {"id": "c", "text": "Moście"}, {"id": "d", "text": "Rdzeniu przedłużonym"}, {"id": "e", "text": "Rdzeniu kręgowym"}]'::jsonb,
 'c',
 '**Wzgórek nerwu twarzowego** (*colliculus facialis*) leży na **dnie komory IV** w obrębie **mostu** — powstaje przez **wewnętrzne kolano nerwu twarzowego** owijające się wokół **jądra n. odwodzącego (VI)**. Stąd anatomiczna sąsiedztwo: udar mostu → możliwe uszkodzenie obu nerwów (VI i VII) po tej samej stronie + niedowład połowiczy po przeciwnej (zespół Foville''a/Millarda-Gublera).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-207',
 'Ośrodkowy układ nerwowy', 'Most', 'e_anat_2024/1'),

('ana-oun-029', 'ANA-OUN',
 'Do najstarszych filogenetycznie części móżdżku należy:',
 '[{"id": "a", "text": "Grudka"}, {"id": "b", "text": "Ciało rdzenne"}, {"id": "c", "text": "Kłaczek"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Filogenetyczny podział móżdżku**:
- **Archicerebellum** (najstarszy, „móżdżek przedsionkowy") = **kłaczek + grudka** (płatek kłaczkowo-grudkowy) → równowaga, kontrola gałek ocznych
- **Paleocerebellum** ("móżdżek rdzeniowy") = robak + części przyrobakowe → koordynacja postawy
- **Neocerebellum** ("móżdżek mostowo-móżdżkowy") = większość półkul → precyzja ruchów dowolnych

**Ciało rdzenne** to nie część funkcjonalna, lecz istota biała móżdżku — nie podlega podziałowi filogenetycznemu.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-208',
 'Ośrodkowy układ nerwowy', 'Móżdżek', 'e_anat_2024/1'),

('ana-oun-030', 'ANA-OUN',
 'Konar górny móżdżku:',
 '[{"id": "a", "text": "Zawiera głównie drogi domóżdżkowe"}, {"id": "b", "text": "Zawiera głównie drogi odmóżdżkowe"}, {"id": "c", "text": "Łączy móżdżek z mostem"}, {"id": "d", "text": "Łączy móżdżek ze śródmózgowiem"}, {"id": "e", "text": "Prawidłowe B i D"}]'::jsonb,
 'e',
 '**Konar górny móżdżku** (*pedunculus cerebellaris superior*, brachium conjunctivum) **łączy móżdżek ze śródmózgowiem** i zawiera **głównie drogi odmóżdżkowe** (eferentne) — w tym kluczową **drogę zębato-czerwienno-wzgórzową** z jądra zębatego przez czerwienne do wzgórza. Konary **środkowe** łączą z mostem (drogi korowo-mostowo-móżdżkowe, domóżdżkowe). **Dolne** — z rdzeniem przedłużonym (drogi mieszane, głównie domóżdżkowe).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-209',
 'Ośrodkowy układ nerwowy', 'Móżdżek', 'e_anat_2024/1'),

('ana-oun-031', 'ANA-OUN',
 'Wzgórki górne blaszki pokrywy to:',
 '[{"id": "a", "text": "Podkorowe ośrodki wzroku, a ich ramiona dochodzą do ciała kolankowego bocznego"}, {"id": "b", "text": "Podkorowe ośrodki wzroku, a ich ramiona dochodzą do ciała kolankowego przyśrodkowego"}, {"id": "c", "text": "Podkorowe ośrodki słuchu, a ich ramiona dochodzą do ciała kolankowego bocznego"}, {"id": "d", "text": "Podkorowe ośrodki słuchu, a ich ramiona dochodzą do ciała kolankowego przyśrodkowego"}, {"id": "e", "text": "Podkorowe ośrodki wzroku i słuchu, a ich ramiona dochodzą do ciała kolankowego przyśrodkowego"}]'::jsonb,
 'a',
 '**Wzgórki górne** = podkorowe ośrodki **wzroku**, łączą się przez **ramię wzgórka górnego** z **ciałem kolankowym bocznym** (LGN) → dalej do kory wzrokowej w płacie potylicznym. **Wzgórki dolne** = podkorowe ośrodki **słuchu** → przez ramię wzgórka dolnego do **ciała kolankowego przyśrodkowego** (MGN) → kora słuchowa. Mnemonik: **„góra widzi, dół słyszy"**, **„boczne widzi, przyśrodkowe słyszy"**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-210',
 'Ośrodkowy układ nerwowy', 'Śródmózgowie', 'e_anat_2024/1'),

('ana-oun-032', 'ANA-OUN',
 'Jądra uzdeczki to elementy:',
 '[{"id": "a", "text": "Wzgórza"}, {"id": "b", "text": "Podwzgórza"}, {"id": "c", "text": "Niskowzgórza"}, {"id": "d", "text": "Zawzgórza"}, {"id": "e", "text": "Nadwzgórza"}]'::jsonb,
 'e',
 '**Nadwzgórze (epithalamus)** to grzbietowo-tylna część międzymózgowia. Zawiera: **szyszynkę** (gruczoł melatoninowy), **trójkąt uzdeczki** z **jądrami uzdeczki** (przyśrodkowym i bocznym), **spoidło uzdeczek** i **spoidło tylne**. Jądra uzdeczki łączą układ limbiczny ze strukturami pnia (przez prążek rdzenny wzgórza i pęczek wzgórzowo-przegrodowy) — pośredniczą w reakcjach awersji i regulacji nastroju. To rosnący temat psychiatrii — DBS uzdeczki w depresji opornej.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-211',
 'Ośrodkowy układ nerwowy', 'Nadwzgórze', 'e_anat_2024/1'),

('ana-oun-033', 'ANA-OUN',
 'Zakręt przyhipokampowy znajduje się na:',
 '[{"id": "a", "text": "Grzbietowej powierzchni półkul mózgu"}, {"id": "b", "text": "Podstawnej powierzchni półkul mózgu"}, {"id": "c", "text": "Bocznej powierzchni półkul mózgu"}, {"id": "d", "text": "Przyśrodkowej powierzchni półkul mózgu"}, {"id": "e", "text": "Tylnej powierzchni półkul mózgu"}]'::jsonb,
 'd',
 '**Zakręt przyhipokampowy** (*gyrus parahippocampalis*) leży na **przyśrodkowej powierzchni płata skroniowego** — sięga w dół na powierzchnię podstawną (stąd zaznaczona w pytaniu adnotacja, że odpowiedź B też częściowo poprawna). Część układu limbicznego — zawiera korę śródwęchową (entorhinal cortex, pole 28 Brodmanna), kluczową bramę dla informacji wchodzącej do hipokampa. Klinicznie: jedna z pierwszych okolic dotkniętych w **chorobie Alzheimera** (atrofia tej okolicy widoczna w MRI).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-212',
 'Ośrodkowy układ nerwowy', 'Kora limbiczna', 'e_anat_2024/1'),

('ana-oun-034', 'ANA-OUN',
 'Ciało migdałowate leży w okolicy:',
 '[{"id": "a", "text": "Trzonu komory bocznej"}, {"id": "b", "text": "Rogu przedniego komory bocznej"}, {"id": "c", "text": "Rogu dolnego komory bocznej"}, {"id": "d", "text": "Rogu tylnego komory bocznej"}, {"id": "e", "text": "Między rogiem tylnym a trzonem komory bocznej"}]'::jsonb,
 'c',
 '**Ciało migdałowate** (*corpus amygdaloideum*) leży w **przednim końcu rogu dolnego komory bocznej**, w głębi **płata skroniowego** — bezpośrednio przed głową hipokampa. Część układu limbicznego — kluczowa dla **przetwarzania emocji** (szczególnie strachu) i pamięci emocjonalnej. Klinicznie: uszkodzenie obustronne → **zespół Klüvera-Bucy''ego** (utrata strachu, hiperoralność, hiperseksualność).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-213',
 'Ośrodkowy układ nerwowy', 'Ciało migdałowate', 'e_anat_2024/1'),

('ana-mie-006', 'ANA-MIE',
 'Mięśnie skrzydłowe znajdują się:',
 '[{"id": "a", "text": "W dole żuchwowym"}, {"id": "b", "text": "W dole skrzydłowo-podniebiennym"}, {"id": "c", "text": "W dole podskroniowym"}, {"id": "d", "text": "W dole skrzydłowym"}, {"id": "e", "text": "W dole jarzmowym"}]'::jsonb,
 'c',
 '**Mięśnie skrzydłowe** (boczny i przyśrodkowy) leżą w **dole podskroniowym** — przestrzeni głębokiej twarzoczaszki ograniczonej: górno-bocznie przez kość skroniową, przyśrodkowo przez blaszkę boczną wyrostka skrzydłowatego, bocznie przez gałąź żuchwy. **Dół skrzydłowy** = wąska przestrzeń między blaszkami wyrostka skrzydłowatego (zawiera tylko głowę m. skrzydłowego przyśrodkowego). **Dół skrzydłowo-podniebienny** leży głębiej i przyśrodkowo — zawiera zwój skrzydłowo-podniebienny i naczynia.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-214',
 'Układ ruchu głowy i szyi', 'Mięśnie żwaczowe', 'e_anat_2024/1'),

('ana-tul-016', 'ANA-TUL',
 'Do mięśni kolcowo-ramiennych należą:',
 '[{"id": "a", "text": "Mięśnie zębate"}, {"id": "b", "text": "Mięsień biodrowo-żebrowy"}, {"id": "c", "text": "Mięsień kolcowy"}, {"id": "d", "text": "Najszerszy grzbietu"}, {"id": "e", "text": "Mięśnie dźwigacze żeber"}]'::jsonb,
 'd',
 '**Mięśnie kolcowo-ramienne** to **powierzchowna warstwa mięśni grzbietu** — przechodzą z grzbietu na obręcz kończyny górnej i działają na nią. Są to: **m. czworoboczny, m. najszerszy grzbietu, m. równoległoboczny większy i mniejszy, m. dźwigacz łopatki**. **M. zębate** (tylne górne i dolne) to mięśnie **kolcowo-żebrowe** (głębsza warstwa). **M. biodrowo-żebrowy i kolcowy** to mięśnie **właściwe grzbietu (przykręgosłupowe)**. **Dźwigacze żeber** też są właściwe.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-215',
 'Układ ruchu tułowia', 'Mięśnie grzbietu', 'e_anat_2024/1'),

('ana-tul-017', 'ANA-TUL',
 'Część żebrowa przepony przyczepia się do:',
 '[{"id": "a", "text": "Wewnętrznych powierzchni żeber VII–X"}, {"id": "b", "text": "Wewnętrznych powierzchni żeber VII–XI"}, {"id": "c", "text": "Wewnętrznych powierzchni żeber VII–XII"}, {"id": "d", "text": "Zewnętrznych powierzchni żeber VII–XI"}, {"id": "e", "text": "Zewnętrznych powierzchni żeber VII–XII"}]'::jsonb,
 'c',
 '**Część żebrowa przepony** (*pars costalis*) przyczepia się do **wewnętrznych powierzchni 6 dolnych żeber (VII–XII)** lub ich chrząstek — wymiennie z m. poprzecznym brzucha. **Część mostkowa** — do tylnej powierzchni wyrostka mieczykowatego. **Część lędźwiowa** — odnogi prawa (L1–L3) i lewa (L1–L2) do trzonów kręgów. Klinicznie: między częściami są dwa **trójkąty wolne** od mięśnia (Larreya/Morgagniego, Bochdaleka) — typowe lokalizacje **przepuklin przeponowych** (zwłaszcza wrodzonych).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-216',
 'Układ oddechowy', 'Przepona', 'e_anat_2024/1'),

('ana-tul-018', 'ANA-TUL',
 'Blaszkę tylną pochewki mięśnia prostego brzucha poniżej pępka tworzy:',
 '[{"id": "a", "text": "Rozcięgno m. skośnego wewnętrznego brzucha"}, {"id": "b", "text": "Rozcięgno m. skośnego zewnętrznego brzucha"}, {"id": "c", "text": "Rozcięgno m. poprzecznego brzucha"}, {"id": "d", "text": "Prawidłowe A, B i C"}, {"id": "e", "text": "Powięź poprzeczna"}]'::jsonb,
 'e',
 '**Poniżej linii łukowatej (Douglasa)** — ok. 1/3 odległości pępek–spojenie — **wszystkie trzy rozcięgna** mięśni bocznych brzucha przechodzą **przed mięśniem prostym** (tworząc grubą blaszkę przednią). **Blaszkę tylną poniżej linii łukowatej tworzy tylko powięź poprzeczna** + otrzewna. Powyżej linii: rozcięgno m. skośnego wewn. rozdwaja się — przed i za m. prostym; rozcięgno skośnego zewn. tylko z przodu, poprzecznego tylko z tyłu. Klinicznie: poniżej linii łukowatej tylna ściana słabsza.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-217',
 'Układ ruchu tułowia', 'Pochewka m. prostego brzucha', 'e_anat_2024/1'),

('ana-tul-019', 'ANA-TUL',
 'Ścianę dolną kanału pachwinowego tworzy:',
 '[{"id": "a", "text": "Spojenie łonowe"}, {"id": "b", "text": "Więzadło pachwinowe"}, {"id": "c", "text": "Więzadło krzyżowe"}, {"id": "d", "text": "Powięź poprzeczna"}, {"id": "e", "text": "Kresa biała"}]'::jsonb,
 'b',
 '**Ściany kanału pachwinowego**: **dno (ściana dolna)** = **więzadło pachwinowe** (wraz z więzadłem rynienkowatym/lacunare), **strop (górna)** = m. skośny wewn. + poprzeczny brzucha (tworzą sierp pachwinowy), **przednia** = rozcięgno m. skośnego zewn., **tylna** = powięź poprzeczna. Pierścień **głęboki** to otwór w powięzi poprzecznej, **powierzchowny** — w rozcięgnie m. skośnego zewn. Przepukliny **skośne** wchodzą przez głęboki, **proste** — przez ścianę tylną przyśrodkowo.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-218',
 'Układ ruchu tułowia', 'Kanał pachwinowy', 'e_anat_2024/1'),

('ana-trz-061', 'ANA-TRZ',
 'Przez kanał pachwinowy u kobiet przechodzi:',
 '[{"id": "a", "text": "Więzadło obłe wątroby"}, {"id": "b", "text": "Więzadło sierpowate wątroby"}, {"id": "c", "text": "Więzadło szerokie macicy"}, {"id": "d", "text": "Więzadło obłe macicy"}, {"id": "e", "text": "Żadne z wyżej wymienionych"}]'::jsonb,
 'd',
 '**Kanał pachwinowy u kobiet** zawiera: **więzadło obłe macicy** (*lig. teres uteri*) + n. płciowo-udowy (gałąź płciowa) + naczynia limfatyczne. Więzadło zaczyna się na rogu macicy, biegnie przez kanał i kończy w **wargach sromowych większych**. To embriologiczny odpowiednik **gubernaculum testis** u mężczyzn. **Więzadło obłe wątroby** = pozostałość żyły pępkowej, biegnie w więzadle sierpowatym — nie wchodzi do kanału pachwinowego.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-219',
 'Układ moczowo-płciowy', 'Kanał pachwinowy', 'e_anat_2024/1'),

('ana-nac-013', 'ANA-NAC',
 'Blaszka przedtchawicza biegnie:',
 '[{"id": "a", "text": "Od chrząstki tarczowatej do mostka"}, {"id": "b", "text": "Od kości gnykowej do mostka"}, {"id": "c", "text": "Od chrząstki pierścieniowatej do obojczyków"}, {"id": "d", "text": "Od chrząstki tarczowatej do obojczyków i mostka"}, {"id": "e", "text": "Od kości gnykowej do obojczyków i mostka"}]'::jsonb,
 'e',
 '**Blaszka przedtchawicza** (*lamina pretrachealis*) powięzi szyi to środkowa z trzech blaszek powięzi szyjnej. Rozpięta jest od **kości gnykowej** (góra) do **obojczyków i mostka** (dół). Otacza **mięśnie podgnykowe** i tworzy pochewki dla **tarczycy, krtani, gardła, przełyku i tchawicy**. **Blaszka powierzchowna (powierzchowna szyjna)** otacza mm. mostkowo-obojczykowo-sutkowe i czworoboczny. **Blaszka przedkręgowa** otacza mm. głębokie szyi i kręgosłup szyjny.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-220',
 'Topografia głowy i szyi', 'Powięzie szyi', 'e_anat_2024/1'),

('ana-mie-007', 'ANA-MIE',
 'Obustronny skurcz mięśni skrzydłowych bocznych:',
 '[{"id": "a", "text": "Obniża żuchwę"}, {"id": "b", "text": "Cofa wysuniętą żuchwę"}, {"id": "c", "text": "Wysuwa żuchwę do przodu"}, {"id": "d", "text": "Unosi żuchwę"}, {"id": "e", "text": "Dociska żuchwę do szczęki"}]'::jsonb,
 'c',
 '**M. skrzydłowy boczny** ciągnie szyjkę żuchwy i krążek stawowy SSŻ **do przodu i przyśrodkowo**. Obustronny skurcz = **protrakcja żuchwy** (wysunięcie do przodu); jednostronny — ruch żuchwy w stronę przeciwną (lateropulsja). Mięsień **inicjuje otwieranie ust** (przesuwając głowę żuchwy do przodu na guzku stawowym), choć samo obniżanie żuchwy to bardziej rola mięśni nadgnykowych (m. dwubrzuścowy, żuchwowo-gnykowy). Zaciskanie i unoszenie → m. żwacz, skroniowy, skrzydłowy przyśrodkowy.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-221',
 'Układ ruchu głowy i szyi', 'Mięśnie żwaczowe', 'e_anat_2024/1'),

('ana-kon-029', 'ANA-KON',
 'Który z poniżej wymienionych mięśni wchodzi w skład ściany tylnej jamy pachowej:',
 '[{"id": "a", "text": "Najszerszy grzbietu"}, {"id": "b", "text": "Nadłopatkowy"}, {"id": "c", "text": "Zębaty tylny górny"}, {"id": "d", "text": "Dźwigacz łopatki"}, {"id": "e", "text": "Czworoboczny"}]'::jsonb,
 'a',
 '**Ściany jamy pachowej**:
- **przednia** = m. piersiowy większy + mniejszy
- **tylna** = **m. podłopatkowy + obły większy + najszerszy grzbietu**
- **przyśrodkowa** = m. zębaty przedni + ściana klatki
- **boczna** = bruzda międzyguzkowa kości ramiennej

**M. nadłopatkowy** leży na łopatce, ale nie tworzy ściany pachy (jest powyżej). **M. dźwigacz łopatki, czworoboczny i zębaty tylny górny** są na grzbiecie/karku, nie sięgają jamy pachowej.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-222',
 'Topografia kończyn', 'Jama pachowa', 'e_anat_2024/1'),

('ana-kon-030', 'ANA-KON',
 'Mięsień trójgłowy ramienia działa na staw ramienny i łokciowy w ten sposób, że:',
 '[{"id": "a", "text": "Głowa długa prostuje staw ramienny i zgina staw łokciowy"}, {"id": "b", "text": "Głowy boczna i przyśrodkowa prostują staw ramienny i zginają staw łokciowy"}, {"id": "c", "text": "Wszystkie głowy prostują staw ramienny i zginają staw łokciowy"}, {"id": "d", "text": "Głowa długa prostuje staw łokciowy a wszystkie głowy prostują staw ramienny"}, {"id": "e", "text": "Głowa długa prostuje staw ramienny a wszystkie głowy prostują staw łokciowy"}]'::jsonb,
 'e',
 '**M. trójgłowy ramienia** — trzy głowy: **długa** zaczyna się na **guzku podpanewkowym łopatki** (jedyna sięgająca łopatki — przez to **dwustawowy**: działa na staw ramienny i łokciowy), **boczna i przyśrodkowa** — na trzonie kości ramiennej (działają tylko na łokieć). Funkcja: **wszystkie trzy głowy prostują staw łokciowy**, a tylko **głowa długa dodatkowo prostuje (i przywodzi) staw ramienny**. Wszystkie trzy unerwia **n. promieniowy**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-223',
 'Układ ruchu kończyn', 'Mięsień trójgłowy ramienia', 'e_anat_2024/1'),

('ana-tul-020', 'ANA-TUL',
 'Kręg szczytowy:',
 '[{"id": "a", "text": "Nie ma trzonu"}, {"id": "b", "text": "Ma tylko jeden łuk"}, {"id": "c", "text": "Nie ma wyrostków poprzecznych"}, {"id": "d", "text": "Ma dołki stawowe boczne"}, {"id": "e", "text": "Nie łączy się z innymi kręgami"}]'::jsonb,
 'a',
 '**Atlas (C1)** to najbardziej **nietypowy kręg**: **nie ma trzonu** (jego trzon „migrował" do C2 jako **ząb obrotnika**), **ma dwa łuki** (przedni i tylny zamiast trzonu i kolca), **wyrostki poprzeczne ma** (z otworami dla t. kręgowej), **łączy się z czaszką** (stawem szczytowo-potylicznym — „kiwanie głową") i z C2 (stawem szczytowo-obrotowym — „kręcenie głową"). Klinicznie: **dołek na zębie obrotnika** w przedniej powierzchni łuku przedniego — kluczowy w urazach kręgosłupa szyjnego.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-224',
 'Układ ruchu tułowia', 'Kręg szczytowy (C1)', 'e_anat_2024/1'),

('ana-tul-021', 'ANA-TUL',
 'Otwory w wyrostkach poprzecznych są cechą charakterystyczną dla:',
 '[{"id": "a", "text": "Kręgów szyjnych"}, {"id": "b", "text": "Kręgów piersiowych"}, {"id": "c", "text": "Kręgów lędźwiowych"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'a',
 '**Otwory w wyrostkach poprzecznych** (*foramina transversaria*) to charakterystyczna cecha **kręgów szyjnych (C1–C7)**. Przechodzi przez nie **tętnica i żyła kręgowa** (od C6 ku górze; w C7 zwykle tylko żyła). To unikalna cecha — żaden inny region kręgosłupa nie ma takich otworów. Inne cechy szyjnych: rozdwojony wyrostek kolczysty (C2–C6), C1 bez trzonu, C2 z zębem, C7 z długim wyrostkiem (vertebra prominens — wyczuwalna palpacyjnie).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-225',
 'Układ ruchu tułowia', 'Kręgosłup', 'e_anat_2024/1'),

('ana-tul-022', 'ANA-TUL',
 'Łuk żebrowy utworzony jest przez żebra:',
 '[{"id": "a", "text": "V, VI, VII i VIII"}, {"id": "b", "text": "VI, VII, VIII i IX"}, {"id": "c", "text": "VII, VIII, IX i X"}, {"id": "d", "text": "VIII, IX, X i XI"}, {"id": "e", "text": "IX, X, XI i XII"}]'::jsonb,
 'c',
 '**Łuk żebrowy** (*arcus costalis*) to dolna granica klatki piersiowej z przodu. Tworzą go **chrząstki żeber rzekomych: VIII, IX i X** (które łączą się ze sobą i z chrząstką VII) oraz **chrząstka VII żebra** (ostatnie żebro prawdziwe, dochodzi bezpośrednio do mostka). Żebra **XI i XII** to **żebra wolne** (nie sięgają łuku, kończą się w mięśniach grzbietu). Klinicznie: kąt podmostkowy ograniczony przez oba łuki (~70–90°) — ważny punkt orientacyjny.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-226',
 'Układ ruchu tułowia', 'Klatka piersiowa', 'e_anat_2024/1'),

('ana-tul-023', 'ANA-TUL',
 'Kąt mostka (miejsce połączenia trzonu z rękojeścią) to miejsce przyczepu:',
 '[{"id": "a", "text": "I żebra"}, {"id": "b", "text": "II żebra"}, {"id": "c", "text": "III żebra"}, {"id": "d", "text": "XI żebra"}, {"id": "e", "text": "XII żebra"}]'::jsonb,
 'b',
 '**Kąt mostka (Louisa, *angulus sterni*)** to wyczuwalna palpacyjnie poprzeczna wyniosłość na mostku — granica między **rękojeścią a trzonem**. Stanowi **rzut przyczepu II żebra** (klasyczny punkt orientacyjny do liczenia żeber od góry). Leży na **płaszczyźnie Ludwiga (Th4/Th5)** — szczególnie ważnej klinicznie: rzut **rozdwojenia tchawicy**, **łuku aorty** (jej kończenia), **granicy śródpiersia górnego i dolnego**, **dystalnego końca przewodu piersiowego**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-227',
 'Układ ruchu tułowia', 'Mostek', 'e_anat_2024/1'),

('ana-kon-031', 'ANA-KON',
 'W skład kośćca ręki wchodzi:',
 '[{"id": "a", "text": "32 kości"}, {"id": "b", "text": "31 kości"}, {"id": "c", "text": "30 kości"}, {"id": "d", "text": "29 kości"}, {"id": "e", "text": "27 kości"}]'::jsonb,
 'e',
 '**Kościec ręki** = **27 kości**: **8 nadgarstka** (2 szeregi po 4: łódeczkowata, księżycowata, trójgraniasta, grochowata + czworoboczna większa, czworoboczna mniejsza, główkowata, haczykowata), **5 śródręcza** (I–V), **14 paliczków** (3 na każdy palec II–V + 2 na kciuk = 14). Mnemonik na nadgarstek: **„She Looks Too Pretty, Try To Catch Her"** (Scaphoid, Lunate, Triquetrum, Pisiform, Trapezium, Trapezoid, Capitate, Hamate). Stopa ma 26 (o jedną mniej — w stępie jest 7 kości zamiast 8).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-228',
 'Układ ruchu kończyn', 'Kości ręki', 'e_anat_2024/1'),

('ana-kon-032', 'ANA-KON',
 'Staw ramienny to staw:',
 '[{"id": "a", "text": "Kulisty panewkowy"}, {"id": "b", "text": "Jednoosiowy"}, {"id": "c", "text": "Zawiasowy"}, {"id": "d", "text": "Płaski"}, {"id": "e", "text": "Żadne z powyższych"}]'::jsonb,
 'e',
 '**Staw ramienny** to staw **kulisty wolny** (nie „panewkowy"!) — głowa kości ramiennej jest znacznie większa od płytkiej panewki łopatki (obrąbek stawowy ją tylko powiększa). Stąd: **najbardziej ruchomy** staw ciała (3 osie, 6 kierunków ruchu), ale **najmniej stabilny** (najczęściej zwichany). „Kulisty panewkowy" = staw biodrowy (głęboka panewka). To **podpucha klucza**: opcja A wygląda zachęcająco, ale to inny typ stawu kulistego — stąd „żadne z powyższych" jest jedyną poprawną.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-229',
 'Układ ruchu kończyn', 'Staw ramienny', 'e_anat_2024/1'),

('ana-kon-033', 'ANA-KON',
 'Ruchy nawracania i odwracania przedramienia zachodzą w stawie:',
 '[{"id": "a", "text": "Promieniowo-łokciowym bliższym"}, {"id": "b", "text": "Promieniowo-łokciowym dalszym"}, {"id": "c", "text": "Ramienno-promieniowym"}, {"id": "d", "text": "Zachodzą tylko w A i B"}, {"id": "e", "text": "Zachodzą w A, B i C"}]'::jsonb,
 'e',
 '**Pronacja/supinacja** to ruch obracania promienia wokół łokcia — odbywa się **w trzech stawach jednocześnie**: **ramienno-promieniowym** (głowa promienia obraca się w panewce), **promieniowo-łokciowym bliższym** (głowa promienia w wycięciu łokcia) oraz **promieniowo-łokciowym dalszym** (przy nadgarstku). Staw **ramienno-łokciowy** to staw zawiasowy — bierze udział tylko w zgięciu/prostowaniu, nie w obrotach. Mięśnie: pronacja → m. nawrotny obły i czworoboczny; supinacja → m. dwugłowy ramienia i odwracacz.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-230',
 'Układ ruchu kończyn', 'Staw łokciowy', 'e_anat_2024/1'),

('ana-kon-034', 'ANA-KON',
 'Staw Choparta to staw:',
 '[{"id": "a", "text": "Skokowy górny"}, {"id": "b", "text": "Staw poprzeczny stępu"}, {"id": "c", "text": "Staw stępowo-śródstopny"}, {"id": "d", "text": "Staw międzypaliczkowy palucha"}, {"id": "e", "text": "Staw międzypaliczkowy palca małego"}]'::jsonb,
 'b',
 '**Staw Choparta** = **staw poprzeczny stępu** (*articulatio tarsi transversa*) — kompleks dwóch stawów (skokowo-łódkowatego i piętowo-sześciennego) położonych w jednej linii poprzecznej. To **klasyczna linia amputacji środka stopy** (amputacja Choparta) — stosowana m.in. w przypadkach martwicy palców lub przedstopia. **Staw Lisfranca** = staw stępowo-śródstopny (klinowate i sześcienna ↔ kości śródstopia) — kolejna linia amputacji bardziej obwodowo.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-231',
 'Układ ruchu kończyn', 'Staw Choparta', 'e_anat_2024/1'),

('ana-cza-017', 'ANA-CZA',
 'Szew wieńcowy łączy:',
 '[{"id": "a", "text": "Kości ciemieniowe z kością czołową"}, {"id": "b", "text": "Kości ciemieniowe z kością potyliczną"}, {"id": "c", "text": "Kość czołową z kością potyliczną"}, {"id": "d", "text": "Kość ciemieniową z kością skroniową"}, {"id": "e", "text": "Tylko kości ciemieniowe"}]'::jsonb,
 'a',
 '**Szew wieńcowy** (*sutura coronalis*) biegnie poprzecznie przez sklepienie czaszki i oddziela **kość czołową** od **dwóch kości ciemieniowych**. Pozostałe główne szwy: **strzałkowy** — między ciemieniowymi (w płaszczyźnie pośrodkowej), **węgłowy** — między ciemieniowymi a potyliczną. Punkty zbiegu: **bregma** (wieńcowy + strzałkowy), **lambda** (strzałkowy + węgłowy) — u noworodka ciemiączka. Klinicznie: przedwczesne zarośnięcie szwu → **kraniosynostozy** (deformacje czaszki).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-232',
 'Układ ruchu głowy i szyi', 'Szwy czaszki', 'e_anat_2024/1'),

('ana-cza-018', 'ANA-CZA',
 'Skrzydło większe kości klinowej stanowi element:',
 '[{"id": "a", "text": "Dołu przedniego czaszki"}, {"id": "b", "text": "Dołu środkowego czaszki"}, {"id": "c", "text": "Dołu tylnego czaszki"}, {"id": "d", "text": "Jamy bębenkowej"}, {"id": "e", "text": "Prawidłowe C i D"}]'::jsonb,
 'b',
 '**Skrzydło większe kości klinowej** tworzy znaczną część dna **dołu środkowego czaszki**. Zawiera trzy ważne otwory (mnemonik **„ROSE"**): **otwór okrągły** (V2), **otwór owalny** (V3), **otwór kolcowy** (t. oponowa środkowa). **Skrzydło mniejsze** tworzy tylną granicę **dołu przedniego**. **Dół tylny** budują: kość potyliczna, część skalista k. skroniowej i trzon k. klinowej.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-233',
 'Układ ruchu głowy i szyi', 'Kość klinowa', 'e_anat_2024/1'),

('ana-cza-019', 'ANA-CZA',
 'Przez kanał wzrokowy przechodzi:',
 '[{"id": "a", "text": "Nerw wzrokowy"}, {"id": "b", "text": "Tętnica oczna"}, {"id": "c", "text": "Żyła oczna"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A, B i C"}]'::jsonb,
 'd',
 '**Kanał wzrokowy** (*canalis opticus*) w skrzydle mniejszym kości klinowej — przepuszcza **n. wzrokowy II** (z oponami) i **t. oczną** (gałąź t. szyjnej wewnętrznej). **Żyły oczne** (górna i dolna) opuszczają oczodół przez **szczelinę oczodołową górną** i uchodzą do **zatoki jamistej** — to droga rozprzestrzeniania się infekcji z twarzy. Mnemonik treści szczeliny oczodołowej górnej: **„LFT IS"** + nn. żyłczowo-rzęskowe oraz dwie żyły oczne.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-234',
 'Topografia głowy i szyi', 'Oczodół', 'e_anat_2024/1'),

('ana-cza-020', 'ANA-CZA',
 'Komórki sitowe tylne uchodzą do:',
 '[{"id": "a", "text": "Zachyłku klinowo-sitowego"}, {"id": "b", "text": "Przewodu nosowego górnego"}, {"id": "c", "text": "Przewodu nosowego środkowego"}, {"id": "d", "text": "Przewodu nosowego dolnego"}, {"id": "e", "text": "Przewodu nosowego wspólnego"}]'::jsonb,
 'b',
 '**Ujścia zatok przynosowych i komórek sitowych**:
- **Przewód górny** → **komórki sitowe tylne**
- **Zachyłek klinowo-sitowy** → **zatoka klinowa**
- **Przewód środkowy (ostiomeatal complex)** → zatoka czołowa, szczękowa, komórki sitowe przednie i środkowe
- **Przewód dolny** → przewód nosowo-łzowy (jedyne ujście niebędące zatoki)

**Przewód wspólny** to przestrzeń przyśrodkowa wzdłuż przegrody nosa — nie ma do niego osobnych ujść. Klinicznie: ognisko zapalne zatok przednich (czołowa, szczękowa) → odpływ w przewodzie środkowym.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-235',
 'Topografia głowy i szyi', 'Komórki sitowe', 'e_anat_2024/1'),

('ana-cza-021', 'ANA-CZA',
 'Przez otwór okrągły przechodzi:',
 '[{"id": "a", "text": "Nerw oczny"}, {"id": "b", "text": "Nerw szczękowy"}, {"id": "c", "text": "Nerw żuchwowy"}, {"id": "d", "text": "Nerw twarzowy"}, {"id": "e", "text": "Nerw podjęzykowy"}]'::jsonb,
 'b',
 '**Gałęzie n. trójdzielnego — otwory**:
- **V1 (oczny)** → szczelina oczodołowa górna
- **V2 (szczękowy)** → **otwór okrągły** (do dołu skrzydłowo-podniebiennego)
- **V3 (żuchwowy)** → otwór owalny

Mnemonik **„SOR"** od V1 do V3 (Superior orbital fissure, Round, Oval). **N. twarzowy (VII)** opuszcza czaszkę przez **otwór rylcowo-sutkowy** (po długiej drodze w kanale n. twarzowego). **N. podjęzykowy (XII)** — przez własny kanał w kości potylicznej.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-236',
 'Topografia głowy i szyi', 'Otwory podstawy czaszki', 'e_anat_2024/1'),

('ana-ner-018', 'ANA-NER',
 'Nerw bloczkowy unerwia mięsień:',
 '[{"id": "a", "text": "Skośny górny"}, {"id": "b", "text": "Skośny dolny"}, {"id": "c", "text": "Prosty górny"}, {"id": "d", "text": "Prosty dolny"}, {"id": "e", "text": "Nie unerwia żadnego z wyżej wymienionych mięśni"}]'::jsonb,
 'a',
 '**Reguła „LR6 SO4"**: **L**ateral **R**ectus = **n. VI** (odwodzący), **S**uperior **O**blique = **n. IV** (bloczkowy), wszystkie pozostałe — **n. III** (okoruchowy). **N. bloczkowy** to jedyny nerw czaszkowy wychodzący z **tyłu pnia mózgu** (z grzbietowej strony śródmózgowia) i **krzyżujący się**. M. skośny górny obraca gałkę **w dół i do wewnątrz** — uszkodzenie n. IV → trudność w schodzeniu po schodach (pacjent przechyla głowę w stronę przeciwną — objaw Bielschowsky''ego).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-237',
 'Obwodowy układ nerwowy', 'Nerw bloczkowy (IV)', 'e_anat_2024/1'),

('ana-ner-019', 'ANA-NER',
 'Druga gałąź nerwu trójdzielnego (V2 — n. szczękowy) oddaje gałęzie do:',
 '[{"id": "a", "text": "Zwoju rzęskowego"}, {"id": "b", "text": "Zwoju skrzydłowo-podniebiennego"}, {"id": "c", "text": "Zwoju usznego"}, {"id": "d", "text": "Zwoju podżuchwowego"}, {"id": "e", "text": "Zwoju podjęzykowego"}]'::jsonb,
 'b',
 '**Cztery przywspółczulne zwoje głowy** „dosiadają" gałęzi V (jako korzenie czuciowe), choć ich przywspółczulne włókna pochodzą z innych nerwów:
- **rzęskowy** (zwoju → V1; przywspółczulnie od III) — dla oka
- **skrzydłowo-podniebienny** (→ **V2**; od VII przez n. skalisty większy) — łzy, śluz nosa
- **uszny** (→ V3; od IX) — ślinianka przyuszna
- **podżuchwowy** (→ V3; od VII przez strunę bębenkową) — ślinianki podżuchwowa i podjęzykowa

Czyli **V2 czuciowo „dosiada" zwoju skrzydłowo-podniebiennego**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-238',
 'Obwodowy układ nerwowy', 'Nerw szczękowy (V2)', 'e_anat_2024/1'),

('ana-oun-035', 'ANA-OUN',
 'Przywspółczulne jądro nerwu twarzowego to jądro:',
 '[{"id": "a", "text": "Dodatkowe"}, {"id": "b", "text": "Pasma samotnego"}, {"id": "c", "text": "Ślinowe dolne"}, {"id": "d", "text": "Ślinowe górne"}, {"id": "e", "text": "Grzbietowe"}]'::jsonb,
 'd',
 '**Nerw twarzowy (VII)** ma cztery jądra w moście: **ruchowe** (do mm. wyrazowych), **ślinowe górne** (przywspółczulne — wydzielanie ślinianki podżuchwowej, podjęzykowej i gruczołów łzowych), **pasma samotnego górna część** (czucie smaku z 2/3 przednich języka) i **jądro czuciowe trójdzielnego** (czucie skóry ucha). **Ślinowe dolne** to jądro **n. IX** (dla ślinianki przyusznej). **Grzbietowe** (jądro grzbietowe n. X) — dla n. błędnego (do narządów wewn.).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-239',
 'Ośrodkowy układ nerwowy', 'Jądra nerwów czaszkowych', 'e_anat_2024/1'),

('ana-ner-020', 'ANA-NER',
 'Zwój przedsionkowy leży w:',
 '[{"id": "a", "text": "Przewodzie słuchowym wewnętrznym"}, {"id": "b", "text": "Wyrostku sutkowatym"}, {"id": "c", "text": "Dole skrzydłowo-podniebiennym"}, {"id": "d", "text": "Dole podskroniowym"}, {"id": "e", "text": "Dole skrzydłowym"}]'::jsonb,
 'a',
 '**Zwój przedsionkowy** (Scarpy, *ganglion vestibulare*) leży **w przewodzie słuchowym wewnętrznym** — w jego dnie. Zawiera ciała komórek I neuronu drogi przedsionkowej, których wypustki obwodowe idą do plamki łagiewki i woreczka oraz grzebieni baniek przewodów półkolistych. Razem z nim w przewodzie słuchowym wewnętrznym biegną: nerw twarzowy (VII), nerw pośredni i tętnica błędnikowa. Klinicznie: nerwiak osłonkowy zwoju (schwannoma) = klasyczny guz kąta móżdżkowo-mostowego.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-240',
 'Obwodowy układ nerwowy', 'Nerw przedsionkowo-ślimakowy (VIII)', 'e_anat_2024/1'),

('ana-oun-036', 'ANA-OUN',
 'Nerw językowo-gardłowy (IX) opuszcza mózgowie w:',
 '[{"id": "a", "text": "Między piramidą a mostem"}, {"id": "b", "text": "Kącie móżdżkowo-mostowym"}, {"id": "c", "text": "W bruździe bocznej tylnej rdzenia przedłużonego"}, {"id": "d", "text": "Między konarem górnym móżdżku a mostem"}, {"id": "e", "text": "Między konarem dolnym móżdżku a rdzeniem przedłużonym"}]'::jsonb,
 'c',
 '**Nerw IX** wychodzi z **bruzdy bocznej tylnej rdzenia przedłużonego** — razem z nerwami **X** (błędnym) i **XI** (dodatkowym, jego część rdzeniowa). Wszystkie trzy opuszczają następnie czaszkę przez **otwór żyły szyjnej**. Mnemonik miejsc wyjścia w pniu: III i IV — śródmózgowie; V, VI, VII, VIII — most i kąt móżdżkowo-mostowy; IX, X, XI, XII — rdzeń przedłużony (przy czym XII wychodzi z bruzdy bocznej **przedniej**, między piramidą a oliwką).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-241',
 'Ośrodkowy układ nerwowy', 'Pień mózgu — nerwy czaszkowe', 'e_anat_2024/1'),

('ana-trz-062', 'ANA-TRZ',
 'Dół łódkowaty to:',
 '[{"id": "a", "text": "Początkowy odcinek części sterczowej cewki moczowej męskiej"}, {"id": "b", "text": "Początkowy odcinek części błoniastej cewki moczowej męskiej"}, {"id": "c", "text": "Początkowy odcinek części gąbczastej cewki moczowej męskiej"}, {"id": "d", "text": "Końcowy odcinek części sterczowej cewki moczowej męskiej"}, {"id": "e", "text": "Końcowy odcinek części gąbczastej cewki moczowej męskiej"}]'::jsonb,
 'e',
 '**Dół łódkowaty** (*fossa navicularis*) to **rozszerzenie końcowe cewki moczowej w obrębie żołędzi prącia** — czyli na końcu **części gąbczastej**. Cewka męska ma 4 części: **śródścienna** (w ścianie pęcherza) → **sterczowa** (przez stercz) → **błoniasta** (najkrótsza, w przeponie moczowo-płciowej) → **gąbczasta** (w prąciu). Klinicznie: dół łódkowaty + opuszka cewki = miejsca utrudniające cewnikowanie (zwężenia).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-242',
 'Układ moczowo-płciowy', 'Cewka moczowa męska', 'e_anat_2024/1'),

('ana-obw-026', 'ANA-OBW',
 'Układ przywspółczulny składa się z części:',
 '[{"id": "a", "text": "Głowowej, krzyżowej i śródbłoniastej"}, {"id": "b", "text": "Głowowej, krzyżowej i śródściennej"}, {"id": "c", "text": "Głowowej, piersiowej i śródbłoniastej"}, {"id": "d", "text": "Głowowej, piersiowej i śródściennej"}, {"id": "e", "text": "Głowowej, rdzeniowej i śródściennej"}]'::jsonb,
 'b',
 '**Część przywspółczulna autonomicznego ukł. nerwowego** ma trzy „piętra": **głowową** (jądra przywspółczulne w pniu mózgu — III, VII, IX, X), **krzyżową** (jądra w segmentach S2–S4, dające nn. trzewne miednicze) oraz **śródścienną** (zwoje wewnątrz narządów: splot Auerbacha między warstwami mięśniówki jelita, splot Meissnera w podśluzówce). **Piersiowa** to domena **współczulnego** układu (Th1–L2/L3) — częsta pułapka pytaniowa.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-243',
 'Obwodowy układ nerwowy', 'Układ przywspółczulny', 'e_anat_2024/1'),

('ana-cza-022', 'ANA-CZA',
 'Dno żyły szyjnej (wewnętrznej) stanowi:',
 '[{"id": "a", "text": "Ścianę górną jamy bębenkowej"}, {"id": "b", "text": "Ścianę dolną jamy bębenkowej"}, {"id": "c", "text": "Ścianę boczną jamy bębenkowej"}, {"id": "d", "text": "Ścianę przyśrodkową jamy bębenkowej"}, {"id": "e", "text": "Ścianę tylną jamy bębenkowej"}]'::jsonb,
 'b',
 '**Jama bębenkowa** ma 6 ścian — **dolna** (*paries jugularis*) jest cienką blaszką kości oddzielającą jamę bębenkową od **dołu żyły szyjnej** (gdzie zaczyna się **opuszka żyły szyjnej wewnętrznej**). Stąd polska nazwa tej ściany — „**ściana szyjna**". Pozostałe ściany: górna = **stropowa** (oddziela od dołu środkowego czaszki), boczna = błona bębenkowa, przyśrodkowa = **labiryntowa** (z promontorium i okienkami), tylna = sutkowata, przednia = tętnicza (sąsiaduje z kanałem t. szyjnej wewnętrznej).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-244',
 'Topografia głowy i szyi', 'Jama bębenkowa', 'e_anat_2024/1'),

('ana-trz-063', 'ANA-TRZ',
 'Więzadło wątrobowo-dwunastnicze zawiera:',
 '[{"id": "a", "text": "Przewód żółciowy wspólny, tętnicę wątrobową właściwą, żyłę wrotną"}, {"id": "b", "text": "Przewód wątrobowy wspólny, tętnicę wątrobową właściwą, żyłę wrotną"}, {"id": "c", "text": "Przewód żółciowy wspólny, tętnicę wątrobową właściwą, żyły wątrobowe"}, {"id": "d", "text": "Przewód wątrobowy wspólny, tętnicę wątrobową właściwą, żyły wątrobowe"}, {"id": "e", "text": "Przewód wątrobowy wspólny, tętnicę wątrobową właściwą, więzadło obłe wątroby"}]'::jsonb,
 'a',
 '**Więzadło wątrobowo-dwunastnicze** to wolny brzeg **sieci mniejszej** — w jego obrębie leży słynna **triada wątrobowa**: **żyła wrotna** (z tyłu), **t. wątrobowa właściwa** (z przodu po lewej) i **przewód żółciowy wspólny** (z przodu po prawej). Klinicznie: **manewr Pringle''a** — uciśnięcie więzadła palcami zatrzymuje napływ krwi do wątroby (przydatne w urazach wątroby). **Żyły wątrobowe** to drogowskaz inny — uchodzą bezpośrednio do żyły głównej dolnej, omijając więzadło.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-245',
 'Układ pokarmowy', 'Sieć mniejsza', 'e_anat_2024/1'),

('ana-trz-064', 'ANA-TRZ',
 'Otwór sieciowy (Winslowa) prowadzący do torby sieciowej jest ograniczony z tyłu przez:',
 '[{"id": "a", "text": "Więzadło obłe wątroby"}, {"id": "b", "text": "Więzadło wątrobowo-dwunastnicze"}, {"id": "c", "text": "Żyły wątrobowe"}, {"id": "d", "text": "Żyłę wrotną"}, {"id": "e", "text": "Żyłę główną dolną"}]'::jsonb,
 'e',
 '**Otwór sieciowy (Winslowa)** ma cztery granice: **przód** = więzadło wątrobowo-dwunastnicze (z triadą wątrobową), **tył** = **żyła główna dolna**, **góra** = płat ogoniasty wątroby, **dół** = część górna dwunastnicy. Przez ten otwór można palpacyjnie dotrzeć do torby sieciowej — klasyczne miejsce manewru Pringle''a (uciska się więzadło między palcami przez otwór).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-246',
 'Układ pokarmowy', 'Torba sieciowa', 'e_anat_2024/1'),

('ana-tul-024', 'ANA-TUL',
 'W śródpiersiu tylnym dolnym NIE znajduje się:',
 '[{"id": "a", "text": "Przełyk"}, {"id": "b", "text": "Nerwy błędne"}, {"id": "c", "text": "Nerwy przeponowe"}, {"id": "d", "text": "Żyła nieparzysta"}, {"id": "e", "text": "Przewód piersiowy"}]'::jsonb,
 'c',
 '**Nerwy przeponowe** (*nn. phrenici*) biegną przez **śródpiersie środkowe** — wzdłuż bocznych ścian worka osierdziowego, między nim a opłucną śródpiersiową. **Śródpiersie tylne** zawiera: przełyk (z nerwami błędnymi tworzącymi splot przełykowy), aortę zstępującą piersiową, przewód piersiowy, żyłę nieparzystą i półnieparzyste, pień współczulny piersiowy. Mnemonik: **przeponowe = środkowe (przy osierdziu)**, **błędne = tylne (przy przełyku)**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-247',
 'Topografia tułowia', 'Śródpiersie tylne', 'e_anat_2024/1'),

('ana-mie-008', 'ANA-MIE',
 'Głowa dolna mięśnia skrzydłowego bocznego przyczepia się między innymi:',
 '[{"id": "a", "text": "W dole skrzydłowym"}, {"id": "b", "text": "Na blaszce bocznej wyrostka skrzydłowatego"}, {"id": "c", "text": "Na wyrostku piramidowym kości podniebiennej"}, {"id": "d", "text": "Na łuku jarzmowym"}, {"id": "e", "text": "Na grzebieniu podskroniowym"}]'::jsonb,
 'b',
 '**M. skrzydłowy boczny** ma dwie głowy: **górną** od grzebienia podskroniowego skrzydła większego k. klinowej, i **dolną** od **bocznej powierzchni blaszki bocznej wyrostka skrzydłowatego**. Obie głowy zbiegają się i kończą na szyjce żuchwy i krążku stawowym SSŻ. Funkcja: **wysuwa żuchwę** (protrakcja) i pośredniczy w otwieraniu ust — to czyni go „motorem" stawu skroniowo-żuchwowego.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-248',
 'Układ ruchu głowy i szyi', 'Mięsień skrzydłowy boczny', 'e_anat_2024/1'),

('ana-kon-035', 'ANA-KON',
 'Mięsień dwugłowy uda działa w ten sposób, że:',
 '[{"id": "a", "text": "Głowa długa zgina staw biodrowy i obie głowy zginają staw kolanowy"}, {"id": "b", "text": "Głowa krótka zgina staw biodrowy i obie głowy zginają staw kolanowy"}, {"id": "c", "text": "Głowa długa prostuje staw biodrowy i obie głowy zginają staw kolanowy"}, {"id": "d", "text": "Głowa długa zgina staw biodrowy i obie głowy prostują staw kolanowy"}, {"id": "e", "text": "Obie głowy zginają staw biodrowy i kolanowy"}]'::jsonb,
 'c',
 '**M. dwugłowy uda** to mięsień **dwustawowy tylko swoją głową długą**. **Głowa długa** zaczyna się na **guzie kulszowym** (jak cała grupa „hamstrings") → **prostuje** staw biodrowy i zgina kolanowy. **Głowa krótka** zaczyna się na **kresie chropawej kości udowej** → działa **tylko w stawie kolanowym** (zgina). Razem obie głowy zginają i rotują **na zewnątrz** podudzie w kolanie. To jedyny z mięśni grupy tylnej uda rotujący na zewnątrz — pozostałe (półścięgnisty, półbłoniasty) rotują do wewnątrz.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-249',
 'Układ ruchu kończyn', 'Mięsień dwugłowy uda', 'e_anat_2024/1'),

('ana-kon-036', 'ANA-KON',
 'Ograniczenie górne dołu podkolanowego tworzą:',
 '[{"id": "a", "text": "Po stronie bocznej mięsień dwugłowy uda, po stronie przyśrodkowej mięśnie półścięgnisty i półbłoniasty"}, {"id": "b", "text": "Po stronie przyśrodkowej mięsień dwugłowy uda, po stronie bocznej mięśnie półścięgnisty i półbłoniasty"}, {"id": "c", "text": "Po stronie bocznej dwugłowy uda, po stronie przyśrodkowej smukły i krawiecki"}, {"id": "d", "text": "Po stronie przyśrodkowej dwugłowy uda, po stronie bocznej smukły i krawiecki"}, {"id": "e", "text": "Po stronie bocznej półścięgnisty i półbłoniasty, po stronie przyśrodkowej smukły i krawiecki"}]'::jsonb,
 'a',
 '**Dół podkolanowy** ma kształt rombu. **Granice górne**: bocznie — **m. dwugłowy uda**, przyśrodkowo — **półścięgnisty i półbłoniasty**. **Granice dolne**: bocznie i przyśrodkowo — odpowiednie **głowy m. brzuchatego łydki**. Zawartość od głębi do powierzchni: **t. podkolanowa** (najgłębiej) → **żyła podkolanowa** → **nerw piszczelowy** (najbardziej powierzchownie). Mnemonik: **„NVA"** od skóry — Nerve, Vein, Artery.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-250',
 'Topografia kończyn', 'Dół podkolanowy', 'e_anat_2024/1'),

('ana-trz-065', 'ANA-TRZ',
 'Węzeł przedsionkowo-komorowy leży:',
 '[{"id": "a", "text": "Na dnie przedsionka lewego"}, {"id": "b", "text": "Na dnie przedsionka prawego"}, {"id": "c", "text": "W bruździe wieńcowej"}, {"id": "d", "text": "W części błoniastej przegrody międzykomorowej"}, {"id": "e", "text": "W części mięśniowej przegrody międzykomorowej"}]'::jsonb,
 'b',
 '**Węzeł AV (Aschoffa-Tawary)** leży w **trójkącie Kocha** w **dnie przedsionka prawego** — okolica ograniczona przez: ujście zatoki wieńcowej, ścięgno Todaro i przyczep płatka przegrodowego zastawki trójdzielnej. Stanowi **fizjologiczne opóźnienie** przewodzenia (~0,1 s) → zapewnia kolejność: skurcz przedsionków → komór. Z węzła wybiega **pęczek Hisa** przebijający szkielet serca w okolicy części błoniastej przegrody. Klinicznie: blok AV III° = rytm z węzła AV (40–60/min).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-251',
 'Układ krążenia', 'Układ bodźcoprzewodzący', 'e_anat_2024/1'),

('ana-cza-023', 'ANA-CZA',
 'W skład ściany przyśrodkowej oczodołu NIE wchodzą elementy kości:',
 '[{"id": "a", "text": "Szczęki"}, {"id": "b", "text": "Łzowej"}, {"id": "c", "text": "Sitowej"}, {"id": "d", "text": "Podniebiennej"}, {"id": "e", "text": "Klinowej"}]'::jsonb,
 'd',
 '**Ściana przyśrodkowa oczodołu** (najcieńsza, „lamina papyracea") zbudowana jest z czterech kości — od przodu ku tyłowi: **wyrostek czołowy szczęki**, **kość łzowa**, **blaszka oczodołowa kości sitowej**, **trzon kości klinowej**. **Kość podniebienna** uczestniczy w ścianie **dolnej** (wyrostek oczodołowy) — nie przyśrodkowej. Klinicznie: cienka blaszka papyracea = częste „blow-out fractures" oczodołu z propagacją do zatok sitowych.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-252',
 'Topografia głowy i szyi', 'Oczodół', 'e_anat_2024/1'),

('ana-nac-014', 'ANA-NAC',
 'Tętnica szyjna wewnętrzna oddaje na szyi:',
 '[{"id": "a", "text": "3 gałęzie"}, {"id": "b", "text": "4 gałęzie"}, {"id": "c", "text": "6 gałęzi"}, {"id": "d", "text": "8 gałęzi"}, {"id": "e", "text": "Nie oddaje żadnych gałęzi"}]'::jsonb,
 'e',
 '**Tętnica szyjna wewnętrzna** (*a. carotis interna*) na odcinku szyjnym jest słynna z jednej cechy: **nie oddaje żadnych gałęzi bocznych**. Wchodzi do czaszki przez kanał tętnicy szyjnej i dopiero w obrębie czaszki rozdaje gałęzie (m.in. a. oczna, a. przednia mózgu, a. środkowa mózgu, a. łącząca tylna). To ważny klinicznie wyróżnik względem **t. szyjnej zewnętrznej**, która już na szyi rozdaje liczne gałęzie (twarzowa, językowa, tarczowa górna itd.).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-253',
 'Topografia głowy i szyi', 'Tętnica szyjna wewnętrzna', 'e_anat_2024/1'),

('ana-oun-037', 'ANA-OUN',
 'Tętnica podstawna powstaje z połączenia:',
 '[{"id": "a", "text": "Tętnic kręgowych"}, {"id": "b", "text": "Tętnic oponowych środkowych"}, {"id": "c", "text": "Tętnic szyjnych wewnętrznych"}, {"id": "d", "text": "Tętnic szyjnych zewnętrznych"}, {"id": "e", "text": "Tętnic mózgu środkowych"}]'::jsonb,
 'a',
 '**Tętnica podstawna** powstaje z **połączenia obu tętnic kręgowych** na **dolnym brzegu mostu**. Biegnie w bruździe podstawnej mostu ku górze i kończy się rozwidleniem na **dwie tętnice tylne mózgu**. Po drodze oddaje: AICA, t. labiryntową, tętnice mostowe, SCA. Stanowi **tylne piętro koła Willisa**. Klinicznie: zakrzepica t. podstawnej = **„locked-in syndrome"** (zachowana świadomość, ruchy gałek pionowe i mrugnięcia, ale całkowity paraliż reszty ciała).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-254',
 'Ośrodkowy układ nerwowy', 'Tętnica podstawna', 'e_anat_2024/1'),

('ana-nac-015', 'ANA-NAC',
 'Tętnica poprzeczna szyi jest gałęzią:',
 '[{"id": "a", "text": "Tętnicy szyjnej zewnętrznej"}, {"id": "b", "text": "Tętnicy szyjnej wewnętrznej"}, {"id": "c", "text": "Tętnicy podobojczykowej"}, {"id": "d", "text": "Pnia tarczowo-szyjnego"}, {"id": "e", "text": "Pnia żebrowo-szyjnego"}]'::jsonb,
 'd',
 '**T. poprzeczna szyi** odchodzi typowo od **pnia tarczowo-szyjnego** (gałąź t. podobojczykowej). Pień tarczowo-szyjny daje 4 gałęzie — mnemonik **„STAS"**: **S**uprascapularis, **T**hyroidea inferior, **A**scendens cervicis, **S**uperficialis (cervicis = transversa colli). W ~30% przypadków wychodzi bezpośrednio z t. podobojczykowej (wariant). Klinicznie: tętnica jest punktem orientacyjnym przy blokadzie splotu ramiennego.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-255',
 'Topografia głowy i szyi', 'Pień tarczowo-szyjny', 'e_anat_2024/1'),

('ana-kon-037', 'ANA-KON',
 'Łuk dłoniowy głęboki oddaje:',
 '[{"id": "a", "text": "Tętnice palców wspólne"}, {"id": "b", "text": "Tętnice palców właściwe"}, {"id": "c", "text": "Tętnice palców głębokie"}, {"id": "d", "text": "Tętnice grzbietowe śródręcza"}, {"id": "e", "text": "Tętnice dłoniowe śródręcza"}]'::jsonb,
 'e',
 '**Łuk dłoniowy głęboki** oddaje **trzy tętnice dłoniowe śródręcza** — biegną one w przestrzeniach międzykostnych dłoni i łączą się z **tętnicami palców dłoniowymi wspólnymi** (z łuku powierzchownego) przed rozdwojeniem na palce. To system **„dwóch łuków + dwóch poziomów tętnic śródręcza"**, dający bogate krążenie poboczne dla ręki. **Łuk powierzchowny** oddaje **tt. dłoniowe wspólne palców** (3 sztuki), które dzielą się na **tt. dłoniowe właściwe palców**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-256',
 'Układ krążenia', 'Łuki dłoniowe', 'e_anat_2024/1'),

('ana-kon-038', 'ANA-KON',
 'Łuk dłoniowy głęboki powstaje z połączenia:',
 '[{"id": "a", "text": "Końcowej gałęzi t. promieniowej i gałęzi dłoniowej głębokiej t. łokciowej"}, {"id": "b", "text": "Końcowej gałęzi t. promieniowej i gałęzi dłoniowej powierzchownej t. łokciowej"}, {"id": "c", "text": "Końcowej gałęzi t. łokciowej i gałęzi dłoniowej głębokiej t. promieniowej"}, {"id": "d", "text": "Końcowej gałęzi t. łokciowej i gałęzi dłoniowej powierzchownej t. promieniowej"}, {"id": "e", "text": "Końcowych gałęzi t. łokciowej i t. promieniowej"}]'::jsonb,
 'a',
 '**Reguła krzyżowa łuków dłoniowych**: każdy łuk tworzy **gałąź końcowa jednej tętnicy** + **gałąź drugorzędna drugiej tętnicy**. Łuk **głęboki** = końcowa t. **promieniowej** + głęboka t. łokciowej. Łuk **powierzchowny** = końcowa t. **łokciowej** + powierzchowna t. promieniowej. Mnemonik: **„głęboki promień, powierzchowny łokieć"** — patrząc na to, która tętnica daje gałąź końcową.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-257',
 'Układ krążenia', 'Łuki dłoniowe', 'e_anat_2024/1'),

('ana-nac-016', 'ANA-NAC',
 'Kąt żylny powstaje z połączenia:',
 '[{"id": "a", "text": "Żyły szyjnej wewnętrznej z żyłą szyjną zewnętrzną"}, {"id": "b", "text": "Żyły szyjnej zewnętrznej z żyłą podobojczykową"}, {"id": "c", "text": "Żyły szyjnej wewnętrznej z żyłą podobojczykową"}, {"id": "d", "text": "Dwóch żył ramienno-głowowych"}, {"id": "e", "text": "Dwóch żył szyjnych wspólnych"}]'::jsonb,
 'c',
 '**Kąt żylny** (*angulus venosus*) to miejsce połączenia **żyły szyjnej wewnętrznej** z **żyłą podobojczykową**, dające początek **żyle ramienno-głowowej**. Jest ich dwa — prawy i lewy. **Kluczowe klinicznie**: do **lewego kąta żylnego** uchodzi **przewód piersiowy** (zbierający chłonkę z całego ciała poza prawym górnym kwadrantem), do **prawego** — krótki **przewód chłonny prawy**. Dostęp dożylny centralny często celuje w okolice kąta.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-258',
 'Topografia głowy i szyi', 'Kąt żylny', 'e_anat_2024/1'),

('ana-kon-039', 'ANA-KON',
 'Żyła odpromieniowa odprowadza krew do żyły:',
 '[{"id": "a", "text": "Promieniowej"}, {"id": "b", "text": "Łokciowej"}, {"id": "c", "text": "Ramiennej"}, {"id": "d", "text": "Głębokiej ramienia"}, {"id": "e", "text": "Pachowej"}]'::jsonb,
 'e',
 '**Żyła odpromieniowa** (*v. cephalica*) — żyła powierzchowna kończyny górnej — biegnie po **bocznej (promieniowej) stronie** przedramienia i ramienia. W bruździe naramienno-piersiowej wchodzi pod obojczyk i **uchodzi do żyły pachowej** (na poziomie III trójkąta delto-mostkowego). Jej „siostra" **żyła odłokciowa** (*v. basilica*) uchodzi do **żyły ramiennej** wcześniej (przebija powięź w 1/3 środkowej ramienia). Klinicznie: ż. odpromieniowa to częste miejsce wkłuć obwodowych i miejsce wszczepiania portów naczyniowych.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-259',
 'Topografia kończyn', 'Żyła odpromieniowa', 'e_anat_2024/1'),

('ana-kon-040', 'ANA-KON',
 'Żyła odpiszczelowa odprowadza krew do żyły:',
 '[{"id": "a", "text": "Piszczelowej"}, {"id": "b", "text": "Strzałkowej"}, {"id": "c", "text": "Podkolanowej"}, {"id": "d", "text": "Udowej"}, {"id": "e", "text": "Biodrowej zewnętrznej"}]'::jsonb,
 'd',
 '**Żyła odpiszczelowa** (*v. saphena magna*) — najdłuższa żyła ciała — biegnie po **przyśrodkowej** stronie nogi i uda, i kończy się **uchodząc do żyły udowej** przez **rozwór odpiszczelowy** w powięzi szerokiej (tzw. **junction safeno-femoralna**). To kluczowe miejsce w żylakach kończyn dolnych — częste miejsce **stripping**. Jej „siostra" — **żyła odstrzałkowa** (*v. saphena parva*) — biegnie po tyle łydki i uchodzi do **żyły podkolanowej**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-260',
 'Układ krążenia', 'Żyła odpiszczelowa', 'e_anat_2024/1'),

('ana-trz-066', 'ANA-TRZ',
 'Część błoniasta przegrody międzykomorowej jest:',
 '[{"id": "a", "text": "Elementem szkieletu serca"}, {"id": "b", "text": "Pozostałością po krążeniu płodowym"}, {"id": "c", "text": "Miejscem przyczepu strun ścięgnistych"}, {"id": "d", "text": "Miejscem przyczepu płatków zastawki dwudzielnej"}, {"id": "e", "text": "Miejscem przyczepu płatków zastawki trójdzielnej"}]'::jsonb,
 'a',
 '**Część błoniasta przegrody międzykomorowej** to mały, ścięgnisty obszar tuż pod zastawkami pnia płucnego i aorty — należy do **szkieletu włóknistego serca** (razem z pierścieniami zastawkowymi i trójkątami włóknistymi). To miejsce wymiany izolacji elektrycznej między komorami a przedsionkami. **Klinicznie**: najczęstszy **VSD okołobłoniasty** to ubytek właśnie tutaj. Pozostałością po krążeniu płodowym jest **dół owalny w przegrodzie międzyprzedsionkowej** (nie międzykomorowej).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-261',
 'Układ krążenia', 'Szkielet serca', 'e_anat_2024/1'),

('ana-oun-038', 'ANA-OUN',
 'Zachyłek szyszynkowy znajduje się w:',
 '[{"id": "a", "text": "Ścianie przedniej komory bocznej"}, {"id": "b", "text": "Ścianie przedniej komory czwartej"}, {"id": "c", "text": "Ścianie przedniej komory trzeciej"}, {"id": "d", "text": "Ścianie tylnej komory trzeciej"}, {"id": "e", "text": "Ścianie tylnej komory czwartej"}]'::jsonb,
 'd',
 '**Komora trzecia** ma cztery główne zachyłki: **nadwzrokowy** (nad skrzyżowaniem wzrokowym), **lejkowy** (do lejka — w ścianie przedniej), **nadszyszynkowy** (suprapinealis) i **szyszynkowy** (do szyszynki) — oba w **ścianie tylnej**. Zachyłek szyszynkowy wchodzi w trzon szyszynki. Klinicznie: guzy szyszynki (np. germinoma) mogą zamykać wodociąg mózgu Sylwiusza → **wodogłowie** + **objaw Parinauda** (porażenie spojrzenia w górę).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-262',
 'Ośrodkowy układ nerwowy', 'Komora trzecia', 'e_anat_2024/1'),

('ana-trz-067', 'ANA-TRZ',
 'We wnęce nerki w kolejności od przodu do tyłu leżą:',
 '[{"id": "a", "text": "Tętnica, żyła, moczowód"}, {"id": "b", "text": "Żyła, tętnica, moczowód"}, {"id": "c", "text": "Moczowód, tętnica, żyła"}, {"id": "d", "text": "Moczowód, żyła, tętnica"}, {"id": "e", "text": "Tętnica, moczowód, żyła"}]'::jsonb,
 'b',
 '**We wnęce nerki** struktury układają się od przodu ku tyłowi: **Ż**yła → **T**ętnica → **M**oczowód. Polski mnemonik: **„ŻTM"** (od przodu) lub angielski: **„VAU"** (Vein, Artery, Ureter). Ważne klinicznie: lewa **żyła nerkowa** krzyżuje aortę z przodu (między aortą a SMA — ryzyko **„nutcracker syndrome"**), prawa **tętnica nerkowa** przechodzi za żyłą główną dolną.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-263',
 'Układ moczowo-płciowy', 'Nerka', 'e_anat_2024/1'),

('ana-trz-068', 'ANA-TRZ',
 'Moczowód biegnie:',
 '[{"id": "a", "text": "Od przodu naczyń krezkowych, a od tyłu naczyń biodrowych"}, {"id": "b", "text": "Od przodu naczyń krezkowych, a od tyłu naczyń gonadalnych"}, {"id": "c", "text": "Od przodu naczyń gonadalnych, a od tyłu naczyń krezkowych"}, {"id": "d", "text": "Od przodu naczyń biodrowych, a od tyłu naczyń gonadalnych"}, {"id": "e", "text": "Od przodu naczyń gonadalnych, a od tyłu naczyń biodrowych"}]'::jsonb,
 'd',
 '**Moczowód** w odcinku brzusznym biegnie **zaotrzewnowo na m. lędźwiowym większym**. **Naczynia gonadalne** krzyżują go **od przodu** (mnemonik: **„water under the bridge"** — moczowód = woda, naczynia = most), czyli z perspektywy moczowodu są **z przodu** (moczowód za nimi). Dalej moczowód krzyżuje **rozwidlenie t. biodrowej wspólnej od przodu** (od przodu naczyń biodrowych) i wnika do miednicy. Stąd kompletny układ: **z przodu naczyń biodrowych, z tyłu (za) naczyń gonadalnych**.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-264',
 'Układ moczowo-płciowy', 'Moczowód', 'e_anat_2024/1'),

('ana-trz-069', 'ANA-TRZ',
 'Powięź nasienna zewnętrzna odpowiada:',
 '[{"id": "a", "text": "Rozcięgnu m. skośnego wewnętrznego brzucha"}, {"id": "b", "text": "Rozcięgnu m. skośnego zewnętrznego brzucha"}, {"id": "c", "text": "Rozcięgnu m. poprzecznego brzucha"}, {"id": "d", "text": "Powięzi poprzecznej"}, {"id": "e", "text": "Powięzi podskórnej"}]'::jsonb,
 'e',
 '**Powłoki jądra/powrózka nasiennego** — pochodzenie od powłok brzucha:
- **mięsień szkielik** ← powięź podskórna Scarpy
- **powięź nasienna zewnętrzna** ← powięź podskórna / powierzchowna powięź m. skośnego zewn. brzucha
- **m. dźwigacz jądra** ← m. skośny wewn. brzucha
- **powięź nasienna wewnętrzna** ← powięź poprzeczna

Autor klucza wskazał **E (powięź podskórna)** — to interpretacja klasyczna w polskiej anatomii. W batchu 2 (ANAT-e2025-2) ten sam temat miał wskazaną odpowiedź **B (rozcięgno m. skośnego zewn.)** — to nomenklaturowa niejednoznaczność. Dla SQL warto przyjąć jedną interpretację jako standard.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-265',
 'Układ moczowo-płciowy', 'Powrózek nasienny', 'e_anat_2024/1'),

('ana-trz-070', 'ANA-TRZ',
 'Nasieniowód przebiega przez:',
 '[{"id": "a", "text": "Trójkąt udowy"}, {"id": "b", "text": "Kanał udowy"}, {"id": "c", "text": "Kanał pachwinowy"}, {"id": "d", "text": "Kanał zasłonowy"}, {"id": "e", "text": "Dół nadpęcherzowy"}]'::jsonb,
 'c',
 '**Nasieniowód** (*ductus deferens*) zaczyna się na **ogonie najądrza** w mosznie, wstępuje w **powrózku nasiennym** i przechodzi przez **kanał pachwinowy** do jamy brzusznej. Następnie krzyżuje moczowód („water under the bridge — vas over the bridge") i schodzi do miednicy mniejszej, gdzie łączy się z przewodem **pęcherzyka nasiennego** tworząc **przewód wytryskowy** (uchodzący do cewki sterczowej). Klinicznie: **wasektomia** = przecięcie nasieniowodu w obrębie moszny (najprostszy dostęp).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-266',
 'Układ moczowo-płciowy', 'Nasieniowód', 'e_anat_2024/1'),

('ana-trz-071', 'ANA-TRZ',
 'W obrębie prącia cewka moczowa otoczona jest przez:',
 '[{"id": "a", "text": "Ciało jamiste"}, {"id": "b", "text": "Ciało gąbczaste"}, {"id": "c", "text": "Osłonkę białawą"}, {"id": "d", "text": "Osłonkę pochwową"}, {"id": "e", "text": "Osłonkę powięziową"}]'::jsonb,
 'b',
 '**Cewka moczowa w prąciu** (część gąbczasta) biegnie **w obrębie ciała gąbczastego** (*corpus spongiosum*) — niesparzonego ciała leżącego w bruździe między dwoma **ciałami jamistymi** prącia. Ciało gąbczaste kończy się **żołędzią prącia**. Podczas wzwodu ciało gąbczaste napełnia się krwią mniej silnie niż ciała jamiste, żeby zachować drożność cewki dla ejakulatu. **Osłonka biaława** to torebka okrywająca ciała jamiste i gąbczaste z osobna. **Osłonka pochwowa** otacza jądro w mosznie.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-267',
 'Układ moczowo-płciowy', 'Cewka moczowa męska', 'e_anat_2024/1'),

('ana-trz-072', 'ANA-TRZ',
 'Kolejne odcinki jajowodu licząc od końca jajnikowego to:',
 '[{"id": "a", "text": "Bańka, cieśń, lejek"}, {"id": "b", "text": "Bańka, lejek, cieśń"}, {"id": "c", "text": "Lejek, cieśń, bańka"}, {"id": "d", "text": "Lejek, bańka, cieśń"}, {"id": "e", "text": "Cieśń, bańka, lejek"}]'::jsonb,
 'd',
 '**Jajowód** od strony **jajnika** ku **macicy**: **lejek** (*infundibulum*, ze strzępkami zbierającymi komórkę jajową) → **bańka** (*ampulla*, najszersza i najdłuższa, miejsce zapłodnienia) → **cieśń** (*isthmus*, wąska) → **część maciczna** (przebiega przez ścianę macicy). Klinicznie: **ciąża jajowodowa** najczęściej w bańce; pęknięcie w cieśni — szybkie, krwawe. Mnemonik PL: **„LBC ma jajowód"** (Lejek–Bańka–Cieśń od jajnika).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-268',
 'Układ moczowo-płciowy', 'Jajowód', 'e_anat_2024/1'),

('ana-trz-073', 'ANA-TRZ',
 'Prawidłowo macica położona jest w:',
 '[{"id": "a", "text": "Przodozgięciu i tyłopochyleniu"}, {"id": "b", "text": "Tyłozgięciu i przodopochyleniu"}, {"id": "c", "text": "Tyłozgięciu i tyłopochyleniu"}, {"id": "d", "text": "Przodozgięciu i przodopochyleniu"}, {"id": "e", "text": "Macica leży prostopadle do przepony miednicy"}]'::jsonb,
 'd',
 '**Prawidłowa pozycja macicy**: **anteversio** (przodopochylenie) — kąt między długą osią pochwy a osią macicy otwarty do przodu (~90°); **anteflexio** (przodozgięcie) — kąt między trzonem a szyjką macicy otwarty do przodu (~170°). Razem: macica „leży" na pęcherzu moczowym. **Klinicznie**: retroversio/retroflexio u ok. 20% kobiet — bywa wariantem normy, ale w połączeniu z bólem może sugerować endometriozę lub zrosty pozapalne.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-269',
 'Układ moczowo-płciowy', 'Macica', 'e_anat_2024/1'),

('ana-trz-074', 'ANA-TRZ',
 'Ujście zewnętrzne cewki moczowej żeńskiej znajduje się:',
 '[{"id": "a", "text": "Na szczycie łechtaczki w przedsionku pochwy"}, {"id": "b", "text": "Na brodawce cewkowej w przedsionku pochwy"}, {"id": "c", "text": "Na szczycie łechtaczki na przednim sklepieniu pochwy"}, {"id": "d", "text": "Na brodawce cewkowej na przednim sklepieniu pochwy"}, {"id": "e", "text": "Do tyłu od spoidła przedniego warg sromowych"}]'::jsonb,
 'b',
 '**Ujście zewnętrzne cewki moczowej żeńskiej** otwiera się na **brodawce cewkowej w przedsionku pochwy** — przestrzeni między wargami sromowymi mniejszymi. Leży **między łechtaczką (z przodu) a ujściem pochwy (z tyłu)**, ok. 2 cm poniżej łechtaczki. Sklepienie pochwy to natomiast szczyt **wewnątrz** pochwy (otacza szyjkę macicy) — błąd anatomiczny w opcji C/D. Cewka żeńska jest **krótka (~3–4 cm)** i prosta — stąd częstsze infekcje dróg moczowych.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-270',
 'Układ moczowo-płciowy', 'Cewka moczowa żeńska', 'e_anat_2024/1'),

('ana-trz-075', 'ANA-TRZ',
 'Więzadło obłe wątroby to pozostałość po:',
 '[{"id": "a", "text": "Przewodzie żylnym"}, {"id": "b", "text": "Przewodzie tętniczym"}, {"id": "c", "text": "Żyle pępkowej"}, {"id": "d", "text": "Tętnicy pępkowej"}, {"id": "e", "text": "Tętnicy pępowinowej"}]'::jsonb,
 'c',
 '**Pozostałości po krążeniu płodowym w obrębie wątroby**:
- **Żyła pępkowa** (niosąca krew utlenowaną z łożyska do płodu) → **więzadło obłe wątroby** (w wolnym brzegu więzadła sierpowatego)
- **Przewód żylny Aranzjusza** (omijający wątrobę, łączący ż. pępkową z VCI) → **więzadło żylne** (w bruździe strzałkowej lewej)

Inne pozostałości: przewód tętniczy Botalla → więzadło tętnicze (łuk aorty ↔ pień płucny); tętnice pępkowe → więzadła pępkowe boczne/przyśrodkowe; otwór owalny → dół owalny. „T. pępowinowa" to dystraktor — termin nie odnoszący się do anatomii płodu.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-271',
 'Układ krążenia', 'Krążenie płodowe', 'e_anat_2024/1'),

('ana-trz-076', 'ANA-TRZ',
 'Nasada krezki zaczyna się na wysokości:',
 '[{"id": "a", "text": "II kręgu lędźwiowego po stronie lewej"}, {"id": "b", "text": "II kręgu lędźwiowego po stronie prawej"}, {"id": "c", "text": "II kręgu lędźwiowego w jego części środkowej"}, {"id": "d", "text": "III kręgu lędźwiowego po stronie lewej"}, {"id": "e", "text": "III kręgu lędźwiowego w jego części środkowej"}]'::jsonb,
 'a',
 '**Nasada krezki** (*radix mesenterii*) ma długość ok. 15 cm i biegnie skośnie z **lewej strony L2** (zagięcie dwunastniczo-czcze, więzadło Treitza) do **prawego stawu krzyżowo-biodrowego** (zastawka krętniczo-kątnicza). Po drodze przekracza: część poziomą dwunastnicy, aortę, ż. główną dolną, prawy moczowód i naczynia biodrowe prawe. Stąd krótka, gruba krezka jelita cienkiego = ryzyko skrętu jelit (volvulus).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-272',
 'Układ pokarmowy', 'Krezka jelita cienkiego', 'e_anat_2024/1'),

('ana-trz-077', 'ANA-TRZ',
 'Więzadło sierpowate oddziela w wątrobie:',
 '[{"id": "a", "text": "Płat ogoniasty od płata czworobocznego"}, {"id": "b", "text": "Płat ogoniasty od płata lewego"}, {"id": "c", "text": "Płat ogoniasty od płata prawego"}, {"id": "d", "text": "Płat czworoboczny od płata prawego"}, {"id": "e", "text": "Płat lewy od płata prawego"}]'::jsonb,
 'e',
 '**Więzadło sierpowate** (*lig. falciforme hepatis*) to fałd otrzewnej rozpięty między przeponą a górną powierzchnią wątroby. Anatomicznie **oddziela płat prawy od lewego** (na powierzchni przepononowej). W wolnym brzegu więzadła sierpowatego biegnie **więzadło obłe wątroby** (pozostałość po żyle pępkowej). **Płaty ogoniasty i czworoboczny** to części płata prawego na powierzchni trzewnej, ograniczone bruzdami strzałkowymi i bruzdą poprzeczną. Klinicznie: chirurgiczna **lewa krezka** to płat lewy oddzielony więzadłem sierpowatym.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-273',
 'Układ pokarmowy', 'Wątroba', 'e_anat_2024/1'),

('ana-trz-078', 'ANA-TRZ',
 'Przewód żółciowy wspólny powstaje z połączenia:',
 '[{"id": "a", "text": "Przewodu wątrobowego prawego z przewodem pęcherzykowym"}, {"id": "b", "text": "Przewodu wątrobowego lewego z przewodem pęcherzykowym"}, {"id": "c", "text": "Prawego i lewego przewodu wątrobowego"}, {"id": "d", "text": "Przewodu wątrobowego wspólnego z przewodem pęcherzykowym"}, {"id": "e", "text": "Przewodu wątrobowego wspólnego z przewodem trzustkowym"}]'::jsonb,
 'd',
 '**Schemat dróg żółciowych**: przewody wątrobowe prawy + lewy → przewód **wątrobowy wspólny** (*ductus hepaticus communis*); ten dopiero z przewodem **pęcherzykowym** (od pęcherzyka żółciowego) tworzy **przewód żółciowy wspólny** (*ductus choledochus*). Choledochus uchodzi do dwunastnicy razem z przewodem trzustkowym przez **brodawkę większą dwunastnicy** (Vatera), regulowane przez **zwieracz Oddiego**. Klinicznie: kamień blokujący choledochus daje żółtaczkę mechaniczną.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-274',
 'Układ pokarmowy', 'Drogi żółciowe', 'e_anat_2024/1'),

('ana-trz-079', 'ANA-TRZ',
 'Dół pęcherzykowy znajduje się w wątrobie w:',
 '[{"id": "a", "text": "Odcinku przednim bruzdy strzałkowej prawej"}, {"id": "b", "text": "Odcinku tylnym bruzdy strzałkowej prawej"}, {"id": "c", "text": "Odcinku przednim bruzdy strzałkowej lewej"}, {"id": "d", "text": "Odcinku tylnym bruzdy strzałkowej lewej"}, {"id": "e", "text": "W bruździe poprzecznej"}]'::jsonb,
 'a',
 '**Bruzda strzałkowa prawa** wątroby ma dwa odcinki: **przedni — dół pęcherzykowy** (mieści pęcherzyk żółciowy) i **tylny — bruzda żyły głównej dolnej**. **Bruzda strzałkowa lewa**: przedni = szczelina więzadła obłego (pozostałość żyły pępkowej), tylny = szczelina więzadła żylnego (pozostałość przewodu żylnego Aranzjusza). **Bruzda poprzeczna** = **wnęka wątroby** (przewód wątrobowy wspólny, t. wątrobowa właściwa, ż. wrotna).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-275',
 'Układ pokarmowy', 'Wątroba', 'e_anat_2024/1'),

('ana-trz-080', 'ANA-TRZ',
 'Trzustka:',
 '[{"id": "a", "text": "Leży wewnątrzotrzewnowo i krzyżuje I i II krąg lędźwiowy"}, {"id": "b", "text": "Leży wewnątrzotrzewnowo i krzyżuje II i III krąg lędźwiowy"}, {"id": "c", "text": "Leży zewnątrzotrzewnowo i krzyżuje I i II krąg lędźwiowy"}, {"id": "d", "text": "Leży zewnątrzotrzewnowo i krzyżuje II i III krąg lędźwiowy"}, {"id": "e", "text": "Żadna z powyższych odpowiedzi nie jest prawidłowa"}]'::jsonb,
 'c',
 '**Trzustka** to narząd **zaotrzewnowy wtórny** (wyjątek: ogon, który wnika do więzadła śledzionowo-nerkowego — wewnątrzotrzewnowo). Trzon leży poprzecznie na poziomie **L1–L2**, głowa po prawej w pętli dwunastnicy, ogon sięga do wnęki śledziony. Anatomia kliniczna: ze względu na położenie zaotrzewnowe ostre zapalenie trzustki daje **bóle promieniujące do pleców** i charakterystyczne zmiany w okolicy lędźwiowej (objaw Greya Turnera).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-276',
 'Układ pokarmowy', 'Trzustka', 'e_anat_2024/1'),

('ana-trz-081', 'ANA-TRZ',
 'Dwunastnica otacza:',
 '[{"id": "a", "text": "Głowę trzustki"}, {"id": "b", "text": "Ogon trzustki"}, {"id": "c", "text": "Prawą nerkę"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe B i C"}]'::jsonb,
 'a',
 '**Dwunastnica** ma kształt litery **„C"** otaczającej **głowę trzustki**. Cztery jej części: **górna** (D1, bańka dwunastnicy, jedyna wewnątrzotrzewnowa), **zstępująca** (D2, gdzie uchodzi przewód żółciowy i trzustkowy przez brodawkę Vatera), **pozioma/dolna** (D3, krzyżowana przez t. krezkową górną — SMA syndrome), **wstępująca** (D4, kończy się w więzadle Treitza). Otacza **głowę** trzustki tak ciasno, że nowotwory głowy trzustki dają wczesną żółtaczkę mechaniczną.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-277',
 'Układ pokarmowy', 'Dwunastnica', 'e_anat_2024/1'),

('ana-cza-024', 'ANA-CZA',
 'Do przewodu nosowego środkowego uchodzą:',
 '[{"id": "a", "text": "Zatoka czołowa, klinowa, szczękowa"}, {"id": "b", "text": "Zatoka czołowa, szczękowa i komórki sitowe przednie"}, {"id": "c", "text": "Zatoka czołowa, szczękowa i komórki sitowe tylne"}, {"id": "d", "text": "Zatoka szczękowa, klinowa i komórki sitowe przednie"}, {"id": "e", "text": "Zatoka szczękowa, klinowa i komórki sitowe tylne"}]'::jsonb,
 'b',
 '**Przewód nosowy środkowy** to „**ostiomeatal complex**" — do niego uchodzą: **zatoka czołowa** (przez lejek), **zatoka szczękowa** (najczęściej zaczopowywana), **komórki sitowe przednie i środkowe**. **Komórki sitowe tylne** uchodzą do **przewodu nosowego górnego**. **Zatoka klinowa** — do **zachyłka klinowo-sitowego**. **Przewód dolny** — przewód nosowo-łzowy (i tylko on). Klinicznie: blokada przewodu środkowego → zapalenie kilku zatok jednocześnie.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-278',
 'Topografia głowy i szyi', 'Jama nosowa', 'e_anat_2024/1'),

('ana-mie-009', 'ANA-MIE',
 'Mięsień rozwierający szparę głośni to:',
 '[{"id": "a", "text": "M. pierścienno-nalewkowy boczny"}, {"id": "b", "text": "M. pierścienno-nalewkowy tylny"}, {"id": "c", "text": "M. tarczowo-nalewkowy"}, {"id": "d", "text": "M. pierścienno-tarczowy"}, {"id": "e", "text": "M. nalewkowo-nagłośniowy"}]'::jsonb,
 'b',
 '**M. pierścienno-nalewkowy tylny** („posticus") to **jedyny mięsień rozwierający szparę głośni** — i przez to **jedyny ratujący życie** mięsień krtani. Obraca chrząstki nalewkowate na zewnątrz, odsuwając wyrostki głosowe i otwierając głośnię na wdech. Pozostałe wymienione mięśnie zwężają szparę głośni (boczny, tarczowo-nalewkowy) lub napinają fałdy głosowe (pierścienno-tarczowy). Klinicznie: obustronne porażenie n. krtaniowego wstecznego → konieczność tracheostomii.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-279',
 'Układ ruchu głowy i szyi', 'Mięśnie krtani', 'e_anat_2024/1'),

('ana-trz-082', 'ANA-TRZ',
 'Najniżej położonym elementem w korzeniu płuc jest:',
 '[{"id": "a", "text": "Tętnica płucna"}, {"id": "b", "text": "Żyła płucna"}, {"id": "c", "text": "Oskrzele"}, {"id": "d", "text": "Zachyłek opłucnej"}, {"id": "e", "text": "Osklepek opłucnej"}]'::jsonb,
 'b',
 '**Korzeń płuca** — układ od góry do dołu jest asymetryczny po obu stronach, ale **najniżej zawsze leży żyła płucna dolna**. Po **prawej** (od góry do dołu): oskrzele główne prawe (nadtętnicze, OAV) → t. płucna prawa → ż. płucna dolna. Po **lewej**: t. płucna lewa (najwyżej, AOV) → oskrzele główne lewe → ż. płucna dolna. **Osklepek opłucnej** — szczyt opłucnej nad pierwszym żebrem, nie wchodzi do korzenia. **Zachyłek** — kieszonka opłucnej w dolnej części klatki.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-280',
 'Układ oddechowy', 'Korzeń płuca', 'e_anat_2024/1'),

('ana-trz-083', 'ANA-TRZ',
 'Wnęka nerki leży na wysokości:',
 '[{"id": "a", "text": "I kręgu lędźwiowego po stronie lewej i II kręgu lędźwiowego po stronie prawej"}, {"id": "b", "text": "II kręgu lędźwiowego po stronie lewej i I kręgu lędźwiowego po stronie prawej"}, {"id": "c", "text": "IV kręgu lędźwiowego po stronie prawej i III kręgu lędźwiowego po stronie lewej"}, {"id": "d", "text": "III kręgu lędźwiowego po stronie prawej i II kręgu lędźwiowego po stronie lewej"}, {"id": "e", "text": "II kręgu lędźwiowego po stronie prawej i III kręgu lędźwiowego po stronie lewej"}]'::jsonb,
 'a',
 '**Lewa nerka** leży **wyżej** niż prawa (~1,5–2 cm), bo prawą „spycha" wątroba. Stąd **wnęka lewej** = poziom **L1**, **wnęki prawej** = poziom **L2**. Górne bieguny: lewa — Th11, prawa — Th12. Mnemonik: **„LEFT is LIFTED"** (lewa wyżej). Nerki przesuwają się o ok. 2–3 cm przy oddechu — istotne klinicznie przy biopsji nerki i ESWL.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-281',
 'Układ moczowo-płciowy', 'Nerka', 'e_anat_2024/1'),

('ana-kon-041', 'ANA-KON',
 'Przez kanał nadgarstka przechodzą:',
 '[{"id": "a", "text": "Ścięgna m. prostowników i nerw promieniowy"}, {"id": "b", "text": "Ścięgna m. prostowników i nerw pośrodkowy"}, {"id": "c", "text": "Ścięgna m. zginaczy i tętnica promieniowa"}, {"id": "d", "text": "Ścięgna m. zginaczy i żyła promieniowa"}, {"id": "e", "text": "Ścięgna m. zginaczy i nerw pośrodkowy"}]'::jsonb,
 'e',
 '**Kanał nadgarstka** to przestrzeń pod **troczkiem zginaczy** na **dłoniowej** stronie nadgarstka. Zawartość: **9 ścięgien zginaczy** (4× zginacz powierzchowny palców + 4× zginacz głęboki palców + 1× zginacz długi kciuka) + **nerw pośrodkowy**. **NIE wchodzi tu**: t. promieniowa (biegnie obok), ścięgna prostowników (są pod troczkiem prostowników na grzbiecie), n. łokciowy (idzie przez **kanał Guyona**, równolegle). Klinicznie: ucisk → **zespół cieśni nadgarstka** (parestezje I–III palców).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-282',
 'Topografia kończyn', 'Kanał nadgarstka', 'e_anat_2024/1'),

('ana-kon-042', 'ANA-KON',
 'Gęsia stopka (pes anserinus) jest utworzona przez ścięgna mięśni:',
 '[{"id": "a", "text": "Krawieckiego, smukłego, półbłoniastego"}, {"id": "b", "text": "Krawieckiego, smukłego, półścięgnistego"}, {"id": "c", "text": "Smukłego, półścięgnistego i półbłoniastego"}, {"id": "d", "text": "Krawieckiego, półścięgnistego i półbłoniastego"}, {"id": "e", "text": "Półścięgnistego, półbłoniastego i przywodziciela wielkiego"}]'::jsonb,
 'b',
 '**Gęsia stopka** (*pes anserinus*) to wspólny przyczep trzech ścięgien na **przyśrodkowej powierzchni guzowatości piszczeli**, poniżej szczeliny stawu kolanowego. Mięśnie: **krawiecki** (z przedniej grupy uda, n. udowy), **smukły** (przyśrodkowej, n. zasłonowy), **półścięgnisty** (tylnej, n. piszczelowy). Mnemonik: **„Say Grace Before Tea"** (Sartorius, Gracilis, semiTendinosus). Wszystkie trzy zginają kolano i rotują podudzie do wewnątrz. Zapalenie tej kaletki = ból przyśrodkowy poniżej szpary stawu.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-283',
 'Topografia kończyn', 'Gęsia stopka', 'e_anat_2024/1'),

('ana-kon-043', 'ANA-KON',
 'Ograniczeniem kanału udowego NIE jest:',
 '[{"id": "a", "text": "Tętnica udowa"}, {"id": "b", "text": "Żyła udowa"}, {"id": "c", "text": "Więzadło pachwinowe"}, {"id": "d", "text": "Więzadło rozstępowe"}, {"id": "e", "text": "Grzebień kości łonowej"}]'::jsonb,
 'a',
 '**Kanał udowy** (*canalis femoralis*) to **przyśrodkowa, najbardziej medialna część rozstępu naczyń** pod więzadłem pachwinowym — zawiera zwykle tylko węzeł chłonny **Cloqueta** i naczynia limfatyczne (przestrzeń „rezerwowa" do rozszerzania ż. udowej). Granice: **przyśrodkowo** = **więzadło rozstępowe (Gimbernata)**, **bocznie** = **żyła udowa**, **góra** = **więzadło pachwinowe**, **dół** = **grzebień kości łonowej** + **więzadło łonowe (Coopera)**. **T. udowa** leży **bocznie od żyły** (jest poza kanałem) — stąd nie jest jego granicą. Klinicznie: przepukliny udowe wchodzą tym kanałem (częstsze u kobiet).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-284',
 'Topografia kończyn', 'Kanał udowy', 'e_anat_2024/1'),

('ana-jam-002', 'ANA-JAM',
 'Ślinianka przyuszna:',
 '[{"id": "a", "text": "Leży w dole zażuchwowym"}, {"id": "b", "text": "Jej przewód znajduje się w dnie jamy ustnej"}, {"id": "c", "text": "Jej przewód znajduje się w przedsionku jamy ustnej"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Ślinianka przyuszna** (*glandula parotidea*) leży w **dole zażuchwowym** — przestrzeni między gałęzią żuchwy a wyrostkiem sutkowatym. Jej **przewód Stenona** biegnie poziomo po powierzchni m. żwacza, przebija m. policzkowy i uchodzi **w przedsionku jamy ustnej** na wysokości górnego II zęba trzonowego. W dnie jamy ustnej uchodzą natomiast przewody **podżuchwowej i podjęzykowej** — to częsty dystraktor.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-285',
 'Topografia głowy i szyi', 'Ślinianka przyuszna', 'e_anat_2024/1'),

('ana-trz-084', 'ANA-TRZ',
 'Zwężenie anatomiczne przełyku spowodowane jest skrzyżowaniem:',
 '[{"id": "a", "text": "Przełyku z żyłą główną dolną i aortą zstępującą"}, {"id": "b", "text": "Przełyku z żyłą główną górną i łukiem aorty"}, {"id": "c", "text": "Przełyku z lewym oskrzelem i aortą zstępującą"}, {"id": "d", "text": "Przełyku z prawym oskrzelem i łukiem aorty"}, {"id": "e", "text": "Żadne z powyższych"}]'::jsonb,
 'c',
 '**Zwężenie anatomiczne przełyku** = **zwężenie aortowo-oskrzelowe** (*constrictio aortica/bronchoaortica*) — spowodowane uciskiem z zewnątrz: **łuku aorty** i **lewego oskrzela głównego**. To **jedyne prawdziwie anatomiczne zwężenie** (twarda przeszkoda). Pozostałe dwa zwężenia są **czynnościowe**: górne (m. pierścienno-gardłowy) i dolne (rozwór przełykowy przepony). Adnotacja autora w PDF: powinno być „łukiem aorty" w opcji C, ale autor zostawił „aorta zstępująca" — co jest błędem (klasycznie to łuk, ale aorta piersiowa zstępująca przebiega obok przełyku w śródpiersiu).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-286',
 'Układ pokarmowy', 'Przełyk', 'e_anat_2024/1'),

('ana-kon-044', 'ANA-KON',
 'Ścianę przyśrodkową kanału przywodzicieli stanowi:',
 '[{"id": "a", "text": "M. obszerny przyśrodkowy"}, {"id": "b", "text": "M. krawiecki"}, {"id": "c", "text": "M. smukły"}, {"id": "d", "text": "M. przywodziciel długi"}, {"id": "e", "text": "M. przywodziciel wielki"}]'::jsonb,
 'e',
 '**Kanał przywodzicieli (Huntera)** w 1/3 dolnej uda — granice: **bocznie** = m. obszerny przyśrodkowy, **przyśrodkowo** = **m. przywodziciel wielki**, **z przodu/góry** = przykrywa go m. krawiecki (jako „dach" błoniasty z włókien przywodziciela długiego i wielkiego, *lamina vastoadductoria*). Zawartość: **t. udowa, ż. udowa, n. udowo-goleniowy** (długa gałąź skórna n. udowego), gałąź mięśniowa do m. obszernego przyśrodkowego. Kanał kończy się **rozworem przywodzicieli** w m. przywodzicielu wielkim — t. udowa wchodzi tu do dołu podkolanowego jako t. podkolanowa.',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-287',
 'Topografia kończyn', 'Kanał przywodzicieli', 'e_anat_2024/1'),

('ana-kon-045', 'ANA-KON',
 'Wierzchołek trójkąta udowego stanowi wejście do:',
 '[{"id": "a", "text": "Kanału pachwinowego"}, {"id": "b", "text": "Kanału zasłonowego"}, {"id": "c", "text": "Dołu podkolanowego"}, {"id": "d", "text": "Kanału przywodzicieli"}, {"id": "e", "text": "Kanału kostki przyśrodkowej"}]'::jsonb,
 'd',
 '**Trójkąt udowy (Scarpy)** to obszar w górnej części uda: ograniczony przez więzadło pachwinowe (góra), m. krawiecki (bocznie) i m. przywodziciel długi (przyśrodkowo). Jego **wierzchołek skierowany ku dołowi** przechodzi w **kanał przywodzicieli (Huntera)**, którym tętnica udowa i żyła udowa biegną dalej w stronę dołu podkolanowego. Pamiętaj: **NAVeL** w trójkącie (Nerw, Arteria, Vena, węzły Limfatyczne — od bocznej do przyśrodkowej).',
 'Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)', 'ANAT-e2024-1-288',
 'Topografia kończyn', 'Trójkąt udowy', 'e_anat_2024/1')
;

-- ============================================================
-- C) Synchronizacja question_count dla wszystkich 10 topikow
-- ============================================================

UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN ('ANA-CZA','ANA-MIE','ANA-NAC','ANA-NER','ANA-JAM',
                        'ANA-OUN','ANA-OBW','ANA-KON','ANA-TUL','ANA-TRZ')
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;

-- ============================================================
-- DODANE W TYM BATCHU PER TOPIC
-- ============================================================
--   ANA-CZA: + 8 (po batchu 3:  24)
--   ANA-JAM: + 1 (po batchu 3:   2)
--   ANA-KON: +18 (po batchu 3:  45)
--   ANA-MIE: + 4 (po batchu 3:   9)
--   ANA-NAC: + 4 (po batchu 3:  16)
--   ANA-NER: + 3 (po batchu 3:  20)
--   ANA-OBW: + 6 (po batchu 3:  26)
--   ANA-OUN: +16 (po batchu 3:  38)
--   ANA-TRZ: +24 (po batchu 3:  84)
--   ANA-TUL: + 9 (po batchu 3:  24)
--   RAZEM:  +93 (laczne po batchach 1+2+3: 288)
