-- ============================================================
-- BATCH: e_anat_2025/2  ·  stoma-anatomia
-- Source: Termin_2_2025_-_klucz_docx.pdf (Termin II 24/25, UMS Zabrze)
-- Date:   2026-05-17
-- Count:  100 pytan (ID ANAT-e2025-2-096 do 195)
-- Format: explanation z markdown (bold/italic/listy) — renderer obsluguje
-- ============================================================

BEGIN;

-- ============================================================
-- A) Safety net: upewnij sie ze 5 nowych topikow z batcha 1 istnieja
--    (idempotentnie — jesli sa, nic sie nie wydarzy)
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('ANA-OUN', 'stoma-anatomia', 'Ośrodkowy układ nerwowy',     6, 0),
  ('ANA-OBW', 'stoma-anatomia', 'Nerwy obwodowe i sploty',     7, 0),
  ('ANA-KON', 'stoma-anatomia', 'Anatomia kończyn',            8, 0),
  ('ANA-TUL', 'stoma-anatomia', 'Anatomia tułowia',            9, 0),
  ('ANA-TRZ', 'stoma-anatomia', 'Trzewia (serce, płuca, jelita, układ moczowo-płciowy)', 10, 0)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- B) Pytania (100 sztuk)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   source_exam, source_code, theme_label, subtheme_label, batch_label)
VALUES

('ana-trz-028', 'ANA-TRZ',
 'Do elementów szkieletu serca należą:',
 '[{"id": "a", "text": "Pierścienie włókniste"}, {"id": "b", "text": "Trójkąty włókniste"}, {"id": "c", "text": "Część błoniasta przegrody międzykomorowej"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A, B i C"}]'::jsonb,
 'e',
 '**Szkielet włóknisty serca** to system tkanki łącznej zwartej w obrębie podstawy serca — pełni funkcję **izolacji elektrycznej** przedsionków od komór i daje przyczep mięśniówce. Składa się z: **czterech pierścieni włóknistych** wokół ujść zastawkowych, **dwóch trójkątów włóknistych** (prawy i lewy) oraz **części błoniastej przegrody międzykomorowej** (tu biegnie pęczek Hisa). Wszystkie trzy elementy należą do szkieletu — stąd poprawna E.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-096',
 'Układ krążenia', 'Szkielet serca', 'e_anat_2025/2'),

('ana-trz-029', 'ANA-TRZ',
 'Prawidłowy rytm serca osoby dorosłej wynosi:',
 '[{"id": "a", "text": "40–50/min i jest generowany przez węzeł zatokowo-przedsionkowy"}, {"id": "b", "text": "50–60/min i jest generowany przez węzeł zatokowo-przedsionkowy"}, {"id": "c", "text": "40–50/min i jest generowany przez węzeł przedsionkowo-komorowy"}, {"id": "d", "text": "50–60/min i jest generowany przez węzeł przedsionkowo-komorowy"}, {"id": "e", "text": "60–90/min i jest generowany przez węzeł zatokowo-przedsionkowy"}]'::jsonb,
 'e',
 '**Węzeł zatokowo-przedsionkowy (SA, Keitha-Flacka)** to fizjologiczny rozrusznik serca — leży w ścianie przedsionka prawego przy ujściu żyły głównej górnej i generuje rytm **60–90/min**. **Węzeł AV** to rozrusznik zastępczy o rytmie własnym **40–60/min**, włącza się dopiero przy bloku węzła SA. Niżej w hierarchii: pęczek Hisa i włókna Purkinjego (~20–40/min). Klinicznie: bradykardia <60/min może być fizjologiczna (sportowcy) lub patologiczna (blok zatokowy).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-097',
 'Układ krążenia', 'Układ bodźcoprzewodzący', 'e_anat_2025/2'),

('ana-oun-017', 'ANA-OUN',
 'Przegroda przezroczysta:',
 '[{"id": "a", "text": "Tworzy część ściany przedniej komory III"}, {"id": "b", "text": "Leży w ścianie przyśrodkowej rogu dolnego komory bocznej"}, {"id": "c", "text": "Leży w ścianie przyśrodkowej rogu przedniego komory bocznej"}, {"id": "d", "text": "Leży w ścianie bocznej rogu przedniego komory bocznej"}, {"id": "e", "text": "Leży w ścianie bocznej rogu tylnego komory bocznej"}]'::jsonb,
 'c',
 '**Przegroda przezroczysta** (*septum pellucidum*) to cienka, parzysta blaszka rozpięta między **ciałem modzelowatym** (góra) a **sklepieniem** (dół) — rozdziela rogi przednie komór bocznych. Stanowi więc **ścianę przyśrodkową rogu przedniego komory bocznej**. Między obiema blaszkami leży **jama przegrody przezroczystej** (*cavum septi pellucidi*). Ścianę przednią komory III tworzy **blaszka krańcowa**, nie przegroda przezroczysta — to klasyczny dystraktor.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-098',
 'Ośrodkowy układ nerwowy', 'Przegroda przezroczysta', 'e_anat_2025/2'),

('ana-trz-030', 'ANA-TRZ',
 'Zastawkę trójdzielną osłuchujemy:',
 '[{"id": "a", "text": "W miejscu rzutu koniuszka serca"}, {"id": "b", "text": "Po lewej stronie mostka w miejscu przyczepu II i III chrząstki żebrowej do mostka"}, {"id": "c", "text": "Po lewej stronie mostka w miejscu przyczepu V i VII chrząstki żebrowej do mostka"}, {"id": "d", "text": "Po prawej stronie mostka w miejscu przyczepu II i III chrząstki żebrowej do mostka"}, {"id": "e", "text": "Po prawej stronie mostka w miejscu przyczepu V i VI chrząstki żebrowej do mostka"}]'::jsonb,
 'e',
 '**Zastawka trójdzielna** osłuchuje się **na dolnym brzegu mostka po stronie prawej** — w miejscu przyczepu V i VI chrząstki żebrowej, czyli klasyczny „punkt T" w schemacie ABPM. Anatomicznie sama zastawka rzutuje się centralnie, ale dźwięk najlepiej propaguje wzdłuż prawej części dolnej mostka. Lewa II/III przestrzeń — to **pień płucny**; prawa II — **aorta**; koniuszek serca — **mitralna**. Mnemonik **APTM** od góry do dołu.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-099',
 'Układ krążenia', 'Zastawki serca', 'e_anat_2025/2'),

('ana-kon-013', 'ANA-KON',
 'Żyła odstrzałkowa uchodzi do:',
 '[{"id": "a", "text": "Żyły biodrowej zewnętrznej"}, {"id": "b", "text": "Żyły udowej"}, {"id": "c", "text": "Żyły piszczelowej"}, {"id": "d", "text": "Żyły strzałkowej"}, {"id": "e", "text": "Żyły podkolanowej"}]'::jsonb,
 'e',
 '**Żyła odstrzałkowa** (*v. saphena parva*) biegnie po **tylnej stronie łydki** — od bocznej krawędzi stopy, za kostką boczną, w bruździe między głowami m. brzuchatego łydki — i kończy się **uchodząc do żyły podkolanowej** w dole podkolanowym. To „mała siostra" żyły odpiszczelowej (*v. saphena magna*), która uchodzi do **żyły udowej**. Klinicznie: oba pnie to częste lokalizacje **żylaków** kończyn dolnych.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-100',
 'Układ krążenia', 'Żyła odstrzałkowa', 'e_anat_2025/2'),

('ana-nac-007', 'ANA-NAC',
 'Żyła twarzowa rozpoczyna się jako:',
 '[{"id": "a", "text": "Żyła zażuchwowa"}, {"id": "b", "text": "Żyła głęboka twarzy"}, {"id": "c", "text": "Żyła nadbloczkowa"}, {"id": "d", "text": "Żyła kątowa"}, {"id": "e", "text": "Żyła podstawna"}]'::jsonb,
 'd',
 '**Żyła twarzowa** zaczyna się jako **żyła kątowa** w okolicy kąta przyśrodkowego oka — z połączenia żyły nadbloczkowej i nadoczodołowej. Następnie biegnie skośnie po twarzy ku dołowi (towarzysząc tętnicy twarzowej, ale leżąc bardziej powierzchownie i tylnie) i uchodzi do **żyły szyjnej wewnętrznej**. **Klinicznie krytyczne**: żyła kątowa łączy się z **żyłami ocznymi** → **zatoką jamistą**, dlatego okolica wargowo-nosowa to **„trójkąt śmierci"** — infekcja może wstecznie zająć zatokę jamistą.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-101',
 'Topografia głowy i szyi', 'Żyła twarzowa', 'e_anat_2025/2'),

('ana-obw-009', 'ANA-OBW',
 'Splot szyjny:',
 '[{"id": "a", "text": "Unerwia mięsień żuchwowo-gnykowy"}, {"id": "b", "text": "Oddaje nerw potyliczny większy"}, {"id": "c", "text": "Oddaje nerw potyliczny trzeci"}, {"id": "d", "text": "Oddaje nerw przeponowy"}, {"id": "e", "text": "Powstaje z gałęzi grzbietowych nerwów rdzeniowych C1–C4"}]'::jsonb,
 'd',
 '**Splot szyjny** (C1–C4) oddaje **nerw przeponowy** (głównie C4, z dodatkami z C3 i C5) — jego ruchowe unerwienie przepony jest najważniejszą gałęzią motoryczną tego splotu. **Nerw potyliczny większy** (C2) i **trzeci** (C3) odchodzą od **gałęzi grzbietowych**, nie od splotu (który tworzą gałęzie brzuszne). **M. żuchwowo-gnykowy** unerwia n. żuchwowo-gnykowy z V3 (gałąź n. trójdzielnego). Mnemonik dla n. przeponowego: **„C3, 4, 5 keep the diaphragm alive"**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-102',
 'Obwodowy układ nerwowy', 'Splot szyjny', 'e_anat_2025/2'),

('ana-trz-031', 'ANA-TRZ',
 'Wyrostek robaczkowy:',
 '[{"id": "a", "text": "Rozpoczyna się zastawką krętniczo-kątniczą"}, {"id": "b", "text": "Leży w lewym dole biodrowym"}, {"id": "c", "text": "Jest unaczyniony przez tętnicę wyrostka robaczkowego, która odchodzi od tętnicy krętniczo-esiczej"}, {"id": "d", "text": "Na całej swojej powierzchni jest powleczony otrzewną"}, {"id": "e", "text": "Wszystkie odpowiedzi prawidłowe"}]'::jsonb,
 'd',
 '**Wyrostek robaczkowy** to narząd **wewnątrzotrzewnowy** — pokryty otrzewną na całej powierzchni i zaopatrzony własną **krezeczką** (*mesoappendix*), w której biegnie **a. appendicularis** (gałąź t. krętniczo-okrężniczej, nie „krętniczo-esiczej" — taka tętnica nie istnieje). Leży w **prawym** dole biodrowym (rzut: **punkt McBurneya** na 1/3 dystansu od kolca biodrowego przedniego górnego do pępka). Zastawka krętniczo-kątnicza znajduje się w **kątnicy**, nie w samym wyrostku.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-103',
 'Układ pokarmowy', 'Wyrostek robaczkowy', 'e_anat_2025/2'),

('ana-trz-032', 'ANA-TRZ',
 'Żyły jądrowe uchodzą:',
 '[{"id": "a", "text": "Prawa do żyły głównej dolnej"}, {"id": "b", "text": "Lewa do żyły głównej dolnej"}, {"id": "c", "text": "Obie do żyły głównej dolnej"}, {"id": "d", "text": "Prawa do żyły nerkowej"}, {"id": "e", "text": "Obie do żyły nerkowej"}]'::jsonb,
 'a',
 '**Asymetria spływu żył gonadalnych**: **prawa** żyła jądrowa uchodzi pod kątem ostrym **bezpośrednio do żyły głównej dolnej**, natomiast **lewa** — pod kątem prostym do **lewej żyły nerkowej** (która dopiero potem wpada do VCI). Ta różnica ma istotne konsekwencje kliniczne: **żylaki powrózka nasiennego** (*varicocele*) są częstsze po **lewej stronie** ze względu na dłuższą drogę, kąt prosty i ewentualny ucisk lewej żyły nerkowej między aortą a t. krezkową górną (**„nutcracker syndrome"**).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-104',
 'Układ moczowo-płciowy', 'Żyły jądrowe', 'e_anat_2025/2'),

('ana-cza-009', 'ANA-CZA',
 'Ścianę przednią dołu skrzydłowo-podniebiennego budują:',
 '[{"id": "a", "text": "Wyrostek oczodołowy kości podniebiennej"}, {"id": "b", "text": "Blaszka pionowa kości podniebiennej"}, {"id": "c", "text": "Trzon szczęki"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Dół skrzydłowo-podniebienny** to klucz topograficzny twarzoczaszki — łączy się z jamą czaszki (otwór okrągły), oczodołem (szczelina oczodołowa dolna), jamą nosową (otwór klinowo-podniebienny), jamą ustną (kanał podniebienny większy) i dołem podskroniowym. Jego **ściana przednia** to **wyrostek oczodołowy kości podniebiennej + trzon szczęki**. Ścianę tylną tworzy wyrostek skrzydłowaty k. klinowej, przyśrodkową — **blaszka pionowa kości podniebiennej** (uwaga: to dystraktor — przyśrodkowa, nie przednia).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-105',
 'Topografia głowy i szyi', 'Dół skrzydłowo-podniebienny', 'e_anat_2025/2'),

('ana-trz-033', 'ANA-TRZ',
 'W ścianie tylnej torby sieciowej występuje:',
 '[{"id": "a", "text": "Wątroba (płat ogoniasty)"}, {"id": "b", "text": "Trzustka"}, {"id": "c", "text": "Dwunastnica"}, {"id": "d", "text": "Żołądek"}, {"id": "e", "text": "Wątroba (płat czworoboczny)"}]'::jsonb,
 'b',
 '**Torba sieciowa** (*bursa omentalis*) to przestrzeń otrzewnowa **za żołądkiem**. Jej **ściana przednia** to żołądek i sieć mniejsza; **ściana tylna** — **trzustka** (pokryta otrzewną ścienną tylnej ściany torby) wraz z lewą nerką i lewym nadnerczem. **Płat ogoniasty wątroby** tworzy strop torby sieciowej, dwunastnica leży poza nią. Klinicznie istotne: ostre zapalenie trzustki → wysięk w torbie sieciowej, dostęp chirurgiczny → przez więzadło żołądkowo-okrężnicze.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-106',
 'Układ pokarmowy', 'Torba sieciowa', 'e_anat_2025/2'),

('ana-kon-014', 'ANA-KON',
 'W kanale kostki przyśrodkowej leży:',
 '[{"id": "a", "text": "Ścięgno m. piszczelowego przedniego"}, {"id": "b", "text": "Tętnica piszczelowa"}, {"id": "c", "text": "Żyła odpiszczelowa"}, {"id": "d", "text": "Ścięgno mięśnia piszczelowego tylnego"}, {"id": "e", "text": "Ścięgno mięśnia podeszwowego"}]'::jsonb,
 'd',
 '**Kanał kostki przyśrodkowej** (*canalis malleolaris*) — przestrzeń pod **troczkiem zginaczy**, za kostką przyśrodkową. Zawartość od przodu do tyłu (mnemonik **„Tom, Dick And Very Nervous Harry"**): **T**ibialis posterior, **D**igitorum longus, **A**rtery tibialis posterior, **V**ein, **N**ervus tibialis, **H**allucis longus. Czyli **ścięgno m. piszczelowego tylnego** jest najbardziej z przodu kanału. M. piszczelowy przedni biegnie po przedniej stronie kostki (pod troczkami prostowników).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-107',
 'Topografia kończyn', 'Kanał kostki przyśrodkowej', 'e_anat_2025/2'),

('ana-trz-034', 'ANA-TRZ',
 'Ujście zewnętrzne cewki moczowej żeńskiej znajduje się:',
 '[{"id": "a", "text": "W przedsionku pochwy na szczycie łechtaczki"}, {"id": "b", "text": "W przedsionku pochwy"}, {"id": "c", "text": "Na przedniej ścianie pochwy"}, {"id": "d", "text": "W obrębie spoidła przedniego warg sromowych"}, {"id": "e", "text": "W obrębie spoidła tylnego warg sromowych"}]'::jsonb,
 'b',
 '**Ujście zewnętrzne cewki moczowej żeńskiej** otwiera się **w przedsionku pochwy** — przestrzeni między wargami sromowymi mniejszymi. Leży **między łechtaczką (z przodu) a ujściem pochwy (z tyłu)**, ok. 2 cm poniżej łechtaczki, nie na jej szczycie. To istotne klinicznie: cewka żeńska jest **krótka (~3–4 cm)** i prosta, stąd kobiety są dużo bardziej podatne na infekcje dróg moczowych.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-108',
 'Układ moczowo-płciowy', 'Cewka moczowa żeńska', 'e_anat_2025/2'),

('ana-ner-008', 'ANA-NER',
 'Nerw skrzydłowy przyśrodkowy:',
 '[{"id": "a", "text": "Jest gałęzią nerwu szczękowego"}, {"id": "b", "text": "Jest gałęzią nerwu żuchwowego"}, {"id": "c", "text": "Unerwia mięsień strzemiączkowy"}, {"id": "d", "text": "Unerwia mięsień dźwigacz podniebienia miękkiego"}, {"id": "e", "text": "Jest nerwem czysto ruchowym"}]'::jsonb,
 'b',
 '**Nerw skrzydłowy przyśrodkowy** to gałąź **n. żuchwowego (V3)** — unerwia ruchowo **m. skrzydłowy przyśrodkowy** oraz przez gałęzie poboczne: **m. napinacz podniebienia miękkiego** i **m. napinacz błony bębenkowej**. **M. strzemiączkowy** unerwia n. twarzowy (VII). **M. dźwigacz podniebienia miękkiego** — splot gardłowy (gałęzie X). Nie jest „czysto ruchowy" — daje też włókna proprioceptywne.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-109',
 'Obwodowy układ nerwowy', 'Nerw trójdzielny (V)', 'e_anat_2025/2'),

('ana-ner-009', 'ANA-NER',
 'Przez otwór okrągły przechodzi:',
 '[{"id": "a", "text": "N. żuchwowy"}, {"id": "b", "text": "N. szczękowy"}, {"id": "c", "text": "N. oczny"}, {"id": "d", "text": "N. skalisty mniejszy"}, {"id": "e", "text": "N. skalisty głęboki"}]'::jsonb,
 'b',
 '**Gałęzie n. trójdzielnego — otwory**: V1 (oczny) → **szczelina oczodołowa górna**, V2 (szczękowy) → **otwór okrągły** (do dołu skrzydłowo-podniebiennego), V3 (żuchwowy) → **otwór owalny**. Mnemonik **„SOR"** od V1 do V3 (Superior orbital fissure, Round, Oval). **N. skalisty mniejszy** (z IX) → otwór owalny lub kolcowy; **n. skalisty głęboki** (włókna współczulne) biegnie w kanale tętnicy szyjnej, dołącza do n. skalistego większego tworząc n. kanału skrzydłowego.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-110',
 'Obwodowy układ nerwowy', 'Nerw trójdzielny (V)', 'e_anat_2025/2'),

('ana-tul-007', 'ANA-TUL',
 'Przez otwór żyły głównej w przeponie oprócz żyły głównej dolnej przebiega:',
 '[{"id": "a", "text": "Żyła nieparzysta"}, {"id": "b", "text": "Nerw błędny"}, {"id": "c", "text": "Przewód piersiowy"}, {"id": "d", "text": "Gałęzie lewego nerwu przeponowego"}, {"id": "e", "text": "Nie przebiega żadna z wymienionych struktur"}]'::jsonb,
 'e',
 '**Otwór żyły głównej dolnej** (Th8, w **centrum ścięgnistym** przepony) — jako jedyny z rozworów leży poza częścią mięśniową, więc nie zaciska się przy skurczu przepony (przeciwnie, wdech go poszerza). Przez niego biegnie **VCI** oraz gałęzie **prawego** (nie lewego!) **nerwu przeponowego**. Nn. **błędne** idą przez **rozwór przełykowy** (Th10) razem z przełykiem; **przewód piersiowy** i **żyła nieparzysta** — przez **rozwór aortowy** (Th12) razem z aortą.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-111',
 'Układ oddechowy', 'Przepona', 'e_anat_2025/2'),

('ana-obw-010', 'ANA-OBW',
 'Sploty przełykowe tworzą:',
 '[{"id": "a", "text": "Nn. przeponowe"}, {"id": "b", "text": "Gałęzie nerwu IX"}, {"id": "c", "text": "Gałęzie trzewne nerwów przeponowych"}, {"id": "d", "text": "Nn. błędne"}, {"id": "e", "text": "Gałęzie naczyniowe splotu przełykowego"}]'::jsonb,
 'd',
 '**Splot przełykowy** tworzą oba **nerwy błędne (X)** po opuszczeniu okolicy korzeni płuc — splatają się dookoła przełyku tworząc obfitą sieć, z której wychodzą następnie **pień błędny przedni i tylny** (przed przebiciem przepony). To główne źródło **unerwienia przywspółczulnego** przełyku. **N. IX (językowo-gardłowy)** unerwia tylko górną część gardła, nie przełyk. **Nn. przeponowe** zaopatrują przeponę, nie przełyk.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-112',
 'Obwodowy układ nerwowy', 'Splot przełykowy', 'e_anat_2025/2'),

('ana-cza-010', 'ANA-CZA',
 'Skrzydło mniejsze kości klinowej stanowi element:',
 '[{"id": "a", "text": "Dołu przedniego czaszki"}, {"id": "b", "text": "Dołu środkowego czaszki"}, {"id": "c", "text": "Dołu tylnego czaszki"}, {"id": "d", "text": "Jamy bębenkowej"}, {"id": "e", "text": "Prawidłowe C i D"}]'::jsonb,
 'a',
 '**Skrzydło mniejsze kości klinowej** tworzy **tylną granicę dołu przedniego czaszki** — odgranicza go od dołu środkowego. W skrzydle mniejszym (u jego nasady) leży **kanał wzrokowy** dla n. II + t. ocznej. Między skrzydłem mniejszym a większym kości klinowej znajduje się **szczelina oczodołowa górna**. **Skrzydło większe** natomiast budowuje dół środkowy (z otworami okrągłym, owalnym, kolcowym).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-113',
 'Układ ruchu głowy i szyi', 'Kość klinowa', 'e_anat_2025/2'),

('ana-cza-011', 'ANA-CZA',
 'Ograniczenie wejścia przedniego do kostnej części jamy nosowej stanowi:',
 '[{"id": "a", "text": "Zachyłek klinowo-sitowy"}, {"id": "b", "text": "Przewód nosowy górny"}, {"id": "c", "text": "Przewód nosowy środkowy"}, {"id": "d", "text": "Przewód nosowy dolny"}, {"id": "e", "text": "Otwór gruszkowaty"}]'::jsonb,
 'e',
 '**Otwór gruszkowaty** (*apertura piriformis*) to **przednie wejście do kostnej jamy nosowej** — kształtem przypomina gruszkę. Ograniczają go: **kości nosowe** (góra) i **wyrostki nosowe szczęk** (boki, dół), z dolnym brzegiem zwieńczonym **kolcem nosowym przednim**. Pozostałe wymienione opcje to przewody i zachyłki **wewnątrz** jamy nosowej (do których uchodzą zatoki i kanały) — nie ograniczenia wejścia. Tylne wejście to **nozdrza tylne** (*choanae*).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-114',
 'Topografia głowy i szyi', 'Jama nosowa', 'e_anat_2025/2'),

('ana-obw-011', 'ANA-OBW',
 'Splot lędźwiowy leży:',
 '[{"id": "a", "text": "Na mięśniu zasłaniaczu wewnętrznym"}, {"id": "b", "text": "Na mięśniu gruszkowatym"}, {"id": "c", "text": "W mięśniu lędźwiowym większym"}, {"id": "d", "text": "Na mięśniu dźwigaczu odbytu"}, {"id": "e", "text": "Na mięśniu zasłaniaczu zewnętrznym"}]'::jsonb,
 'c',
 '**Splot lędźwiowy** (L1–L4) leży **w grubości m. lędźwiowego większego** — gałęzie brzuszne wymienionych nerwów rdzeniowych łączą się i rozdzielają wewnątrz mięśnia, a wychodzą z niego z różnych jego stron. **Splot krzyżowy** (L4–S4) leży natomiast **na powierzchni przedniej m. gruszkowatego**. Mnemonik dla gałęzi splotu lędźwiowego: **„I, I get laid on Fridays"** — Iliohypogastric, Ilioinguinal, Genitofemoral, LFCN, Obturator, Femoral.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-115',
 'Obwodowy układ nerwowy', 'Splot lędźwiowy', 'e_anat_2025/2'),

('ana-tul-008', 'ANA-TUL',
 'Żyła nieparzysta uchodzi do:',
 '[{"id": "a", "text": "Żyły nieparzystej krótkiej"}, {"id": "b", "text": "Kąta żylnego"}, {"id": "c", "text": "Żyły głównej górnej"}, {"id": "d", "text": "Żyły ramienno-głowowej"}, {"id": "e", "text": "Żyły głównej dolnej"}]'::jsonb,
 'c',
 '**Żyła nieparzysta** (*v. azygos*) biegnie po **prawej stronie** trzonów kręgów piersiowych, na poziomie Th4 wygina się ku przodowi nad korzeniem prawego płuca (**„łuk żyły nieparzystej"**) i **uchodzi do żyły głównej górnej**. Stanowi **alternatywną drogę** odpływu krwi przy niedrożności VCI (przez połączenia z ż. lędźwiowymi wstępującymi). **Ż. nieparzysta krótka i dodatkowa** uchodzą natomiast do azygos, nie odwrotnie.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-116',
 'Topografia tułowia', 'Żyła nieparzysta', 'e_anat_2025/2'),

('ana-kon-015', 'ANA-KON',
 'Żyła odłokciowa i odpromieniowa biegną wzdłuż:',
 '[{"id": "a", "text": "Mięśnia dwugłowego ramienia"}, {"id": "b", "text": "Mięśnia trójgłowego ramienia"}, {"id": "c", "text": "Mięśnia kruczo-ramiennego"}, {"id": "d", "text": "Mięśnia naramiennego"}, {"id": "e", "text": "Mięśnia ramienno-promieniowego"}]'::jsonb,
 'a',
 'Obie żyły powierzchowne ramienia biegną w bruzdach po obu stronach **m. dwugłowego ramienia**: **żyła odpromieniowa** (*v. cephalica*) — w **bruździe bocznej** (radialnej), później wchodzi w **bruzdę naramienno-piersiową** i uchodzi do żyły pachowej; **żyła odłokciowa** (*v. basilica*) — w **bruździe przyśrodkowej**, w 1/3 środkowej ramienia przebija powięź i uchodzi do żyły ramiennej. Na zgięciu łokciowym łączy je **żyła pośrodkowa łokcia** — częste miejsce pobrań krwi i wkłuć.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-117',
 'Topografia kończyn', 'Żyły powierzchowne ramienia', 'e_anat_2025/2'),

('ana-oun-018', 'ANA-OUN',
 'Zatoka esowata uchodzi do:',
 '[{"id": "a", "text": "Żyły potylicznej"}, {"id": "b", "text": "Żyły szyjnej zewnętrznej"}, {"id": "c", "text": "Żyły zażuchwowej"}, {"id": "d", "text": "Zatoki poprzecznej"}, {"id": "e", "text": "Żyły szyjnej wewnętrznej"}]'::jsonb,
 'e',
 '**Spływ żył wewnątrzczaszkowych**: zatoki strzałkowa górna + prosta → **spływ zatok** (*confluens sinuum*) → **zatoki poprzeczne** → **zatoki esowate** → przez **otwór żyły szyjnej** do **żył szyjnych wewnętrznych** (które na szyi łączą się z podobojczykowymi tworząc ż. ramienno-głowowe). Zatoka esowata ma kształt litery „S" w okolicy podstawy czaszki — biegnie w bruździe na powierzchni wewnętrznej k. skroniowej i potylicznej.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-118',
 'Ośrodkowy układ nerwowy', 'Zatoki żylne mózgu', 'e_anat_2025/2'),

('ana-cza-012', 'ANA-CZA',
 'Przewód nosowo-łzowy uchodzi do:',
 '[{"id": "a", "text": "Przewodu nosowego górnego"}, {"id": "b", "text": "Przewodu nosowego dolnego"}, {"id": "c", "text": "Przewodu nosowego środkowego"}, {"id": "d", "text": "Przewodu nosowego wspólnego"}, {"id": "e", "text": "Zachyłku klinowo-sitowego"}]'::jsonb,
 'b',
 '**Łzy** spływają z worka spojówkowego do kanalików łzowych → woreczka łzowego → **przewodu nosowo-łzowego** → **przewodu nosowego dolnego** (pod małżowiną nosową dolną, z fałdem Hasnera na końcu). Stąd „kapie z nosa" przy płaczu. Pozostałe ujścia: górny — komórki sitowe tylne; środkowy — zatoka czołowa, szczękowa, komórki sitowe przednie i środkowe; zachyłek klinowo-sitowy — zatoka klinowa. To pytanie powtarza się między batchami — warto sprawdzić deduplikację w SQL.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-119',
 'Topografia głowy i szyi', 'Drogi łzowe', 'e_anat_2025/2'),

('ana-trz-035', 'ANA-TRZ',
 'Do pozostałości krążenia płodowego NIE należy:',
 '[{"id": "a", "text": "Zatoka wieńcowa"}, {"id": "b", "text": "Dół owalny"}, {"id": "c", "text": "Więzadło obłe wątroby"}, {"id": "d", "text": "Więzadło żylne"}, {"id": "e", "text": "Więzadło tętnicze"}]'::jsonb,
 'a',
 '**Zatoka wieńcowa** to **funkcjonalna struktura dorosłego serca** — zbiera krew żylną z większości żył serca i uchodzi do prawego przedsionka. **NIE jest pozostałością po krążeniu płodowym**. Pozostałe pozostałości: **dół owalny** ← otwór owalny w przegrodzie międzyprzedsionkowej; **więzadło obłe wątroby** ← żyła pępkowa; **więzadło żylne** ← przewód żylny Aranzjusza; **więzadło tętnicze** ← przewód tętniczy Botalla. Pełna lista pozostałości po krążeniu płodowym to klasyk egzaminów.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-120',
 'Układ krążenia', 'Krążenie płodowe', 'e_anat_2025/2'),

('ana-kon-016', 'ANA-KON',
 'Staw biodrowy jest stawem:',
 '[{"id": "a", "text": "Kulistym wolnym"}, {"id": "b", "text": "Kulistym panewkowym"}, {"id": "c", "text": "Wieloosiowym"}, {"id": "d", "text": "Odpowiedź A i C jest poprawna"}, {"id": "e", "text": "Odpowiedź B i C jest poprawna"}]'::jsonb,
 'e',
 '**Staw biodrowy** to **staw kulisty panewkowy** (sferoidalny zwarty) — głowa kości udowej jest głęboko wpasowana w panewkę otoczoną dodatkowo **obrąbkiem panewkowym**. To czyni go **stabilnym** kosztem zakresu ruchu. Jednocześnie jest **wieloosiowy** (3 osie ruchu: zginanie/prostowanie, odwodzenie/przywodzenie, rotacja). **Kulisty wolny** to staw ramienny — z płytką panewką i dużą ruchomością kosztem stabilności.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-121',
 'Układ ruchu kończyn', 'Staw biodrowy', 'e_anat_2025/2'),

('ana-kon-017', 'ANA-KON',
 'Ruch nawracania i odwracania odbywa się w stawach:',
 '[{"id": "a", "text": "Ramienno-łokciowym, ramienno-promieniowym i promieniowo-łokciowym dalszym"}, {"id": "b", "text": "Ramienno-łokciowym, ramienno-promieniowym i promieniowo-łokciowym bliższym"}, {"id": "c", "text": "Ramienno-łokciowym, promieniowo-łokciowym bliższym i promieniowo-łokciowym dalszym"}, {"id": "d", "text": "Ramienno-łokciowym, ramienno-promieniowym i promieniowo-nadgarstkowym"}, {"id": "e", "text": "Ramienno-promieniowym, promieniowo-łokciowym bliższym i promieniowo-łokciowym dalszym"}]'::jsonb,
 'e',
 '**Pronacja/supinacja** to ruch obracania promienia wokół osi łokciowej — odbywa się w **trzech stawach jednocześnie**: **ramienno-promieniowym** (głowa promienia obraca się w panewce), **promieniowo-łokciowym bliższym** (głowa promienia w wycięciu łokcia) oraz **promieniowo-łokciowym dalszym** (przy nadgarstku). **Staw ramienno-łokciowy** to staw **zawiasowy** — tylko zgięcie/prostowanie, bez obrotów. Mięśnie: pronacja → m. nawrotny obły i czworoboczny; supinacja → m. dwugłowy ramienia i odwracacz.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-122',
 'Układ ruchu kończyn', 'Staw łokciowy', 'e_anat_2025/2'),

('ana-cza-013', 'ANA-CZA',
 'Szew wieńcowy oddziela:',
 '[{"id": "a", "text": "Kość ciemieniową od kości potylicznej"}, {"id": "b", "text": "Kość czołową od kości potylicznej"}, {"id": "c", "text": "Kość potyliczną od kości skroniowej"}, {"id": "d", "text": "Kość potyliczną od kości klinowej"}, {"id": "e", "text": "Kość czołową od kości ciemieniowych"}]'::jsonb,
 'e',
 '**Szew wieńcowy** (*sutura coronalis*) biegnie poprzecznie przez sklepienie czaszki i oddziela **kość czołową** od **dwóch kości ciemieniowych**. Pozostałe główne szwy: **strzałkowy** — między ciemieniowymi (w płaszczyźnie pośrodkowej), **węgłowy** — między ciemieniowymi a potyliczną. Punkty zbiegu: **bregma** (wieńcowy + strzałkowy), **lambda** (strzałkowy + węgłowy) — u noworodka ciemiączka. Klinicznie: przedwczesne zarośnięcie szwu (*craniosynostosis*) → deformacja czaszki.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-123',
 'Układ ruchu głowy i szyi', 'Szwy czaszki', 'e_anat_2025/2'),

('ana-cza-014', 'ANA-CZA',
 'Ujście przewodu słuchowego wewnętrznego znajduje się:',
 '[{"id": "a", "text": "W części bębenkowej kości skroniowej"}, {"id": "b", "text": "W części skalistej kości skroniowej"}, {"id": "c", "text": "W części sutkowej kości skroniowej"}, {"id": "d", "text": "W części łuskowej kości skroniowej"}, {"id": "e", "text": "W części podstawnej kości potylicznej"}]'::jsonb,
 'b',
 '**Przewód słuchowy wewnętrzny** otwiera się na **tylnej (środkowej) powierzchni części skalistej (piramidy) kości skroniowej** — wewnątrz czaszki, w **dole tylnym**. Zawiera nerwy **VII** (twarzowy) i **VIII** (przedsionkowo-ślimakowy) oraz **t. błędnikową**. Pozostałe części kości skroniowej: **łuskowa** (boczna ściana czaszki), **bębenkowa** (otacza przewód słuchowy zewnętrzny), **sutkowata** (z wyrostkiem sutkowatym i komórkami sutkowymi — drogi propagacji zapalenia ucha).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-124',
 'Układ ruchu głowy i szyi', 'Kość skroniowa', 'e_anat_2025/2'),

('ana-cza-015', 'ANA-CZA',
 'Podniebienie kostne składa się z:',
 '[{"id": "a", "text": "Wyrostków podniebiennych szczęk"}, {"id": "b", "text": "Blaszek pionowych kości podniebiennej"}, {"id": "c", "text": "Blaszek poziomych kości podniebiennej"}, {"id": "d", "text": "Poprawna odpowiedź A i B"}, {"id": "e", "text": "Poprawna odpowiedź A i C"}]'::jsonb,
 'e',
 '**Podniebienie kostne** tworzą dwie pary kości: z przodu — **wyrostki podniebienne szczęk** (~3/4 powierzchni), z tyłu — **blaszki poziome kości podniebiennej** (~1/4 powierzchni). Wszystko spotyka się w **szwie podniebiennym pośrodkowym i poprzecznym**. **Blaszki pionowe** kości podniebiennej tworzą natomiast ścianę **boczną jamy nosowej** + przyśrodkową dołu skrzydłowo-podniebiennego. Klinicznie: nieprawidłowe zrastanie szwów → **rozszczep podniebienia**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-125',
 'Układ ruchu głowy i szyi', 'Podniebienie kostne', 'e_anat_2025/2'),

('ana-tul-009', 'ANA-TUL',
 'Szerokość międzykolcowa miednicy:',
 '[{"id": "a", "text": "To odległość między kolcami biodrowymi przednimi górnymi i wynosi średnio 28–29 cm"}, {"id": "b", "text": "To odległość między kolcami biodrowymi przednimi dolnymi i wynosi średnio 25–26 cm"}, {"id": "c", "text": "To odległość między kolcami biodrowymi tylnymi górnymi i wynosi średnio 28–29 cm"}, {"id": "d", "text": "To odległość między kolcami biodrowymi tylnymi dolnymi i wynosi średnio 28–29 cm"}, {"id": "e", "text": "To odległość między kolcami biodrowymi przednimi górnymi i wynosi średnio 25–26 cm"}]'::jsonb,
 'e',
 '**Wymiary zewnętrzne miednicy** (pelwimetria — kiedyś standardowa w położnictwie): **szerokość międzykolcowa** (*distantia spinarum*) między **kolcami biodrowymi przednimi górnymi** = **25–26 cm**. Inne: **międzygrzebieniowa** (*distantia cristarum*) ok. 28 cm, **międzykrętarzowa** (*distantia trochanterica*) ok. 31 cm. Mnemonik: **„25 – 28 – 31"**. Klasycznie liczyła się też **sprzężna zewnętrzna** (Baudelocque''a) ok. 20 cm — minus 9 cm = sprzężna prawdziwa ~11 cm.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-126',
 'Układ ruchu tułowia', 'Miednica', 'e_anat_2025/2'),

('ana-tul-010', 'ANA-TUL',
 'Spojenie łonowe wzmacniają więzadła:',
 '[{"id": "a", "text": "Łonowe górne"}, {"id": "b", "text": "Łonowe dolne"}, {"id": "c", "text": "Łonowe łukowate"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Spojenie łonowe** (*symphysis pubica*) — chrząstkozrost zawierający krążek międzyłonowy — wzmocnione jest dwoma więzadłami: **łonowym górnym** (po stronie górnej, w linii pośrodkowej) i **łonowym łukowatym** (= dolnym łonowym, tworzącym kąt podłonowy). „Łonowe dolne" to inna nazwa **łukowatego** — w niektórych podręcznikach jest to traktowane synonimicznie. W tym pytaniu autor rozdziela te terminy, więc poprawne są **A i C** zgodnie z nomenklaturą polską.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-127',
 'Układ ruchu tułowia', 'Spojenie łonowe', 'e_anat_2025/2'),

('ana-tul-011', 'ANA-TUL',
 'Blaszkę tylną pochewki mięśnia prostego brzucha poniżej pępka tworzy:',
 '[{"id": "a", "text": "Rozcięgno m. skośnego wewnętrznego brzucha"}, {"id": "b", "text": "Rozcięgno m. skośnego zewnętrznego brzucha"}, {"id": "c", "text": "Rozcięgno m. poprzecznego brzucha"}, {"id": "d", "text": "Prawidłowe A, B i C"}, {"id": "e", "text": "Powięź poprzeczna"}]'::jsonb,
 'e',
 '**Poniżej linii łukowatej (Douglasa)** — ok. 1/3 odległości pępek–spojenie — **wszystkie trzy rozcięgna** mięśni bocznych brzucha przechodzą **przed mięśniem prostym** (tworząc grubą blaszkę przednią). **Blaszkę tylną poniżej linii łukowatej tworzy tylko powięź poprzeczna** + otrzewna. Powyżej linii: rozcięgno m. skośnego wewn. rozdwaja się — przed i za m. prostym; rozcięgno skośnego zewn. tylko z przodu, poprzecznego tylko z tyłu. Klinicznie: poniżej linii łukowatej tylna ściana słabsza.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-128',
 'Układ ruchu tułowia', 'Pochewka m. prostego brzucha', 'e_anat_2025/2'),

('ana-tul-012', 'ANA-TUL',
 'Ścianę dolną kanału pachwinowego tworzy:',
 '[{"id": "a", "text": "Więzadło pachwinowe"}, {"id": "b", "text": "Mięsień skośny zewnętrzny brzucha"}, {"id": "c", "text": "Powięź poprzeczna"}, {"id": "d", "text": "Rozcięgno mięśnia skośnego wewnętrznego brzucha"}, {"id": "e", "text": "Otrzewna ścienna"}]'::jsonb,
 'a',
 '**Ściany kanału pachwinowego**: **dno (ściana dolna)** = **więzadło pachwinowe** (wraz z więzadłem rynienkowatym/lacunare), **strop (górna)** = m. skośny wewn. + poprzeczny brzucha (tworzą sierp pachwinowy), **przednia** = rozcięgno m. skośnego zewn., **tylna** = powięź poprzeczna. Pierścień **głęboki** to otwór w powięzi poprzecznej, **powierzchowny** — w rozcięgnie m. skośnego zewn. Przepukliny **skośne** wchodzą przez głęboki, **proste** — przez ścianę tylną przyśrodkowo.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-129',
 'Układ ruchu tułowia', 'Kanał pachwinowy', 'e_anat_2025/2'),

('ana-kon-018', 'ANA-KON',
 'Trójkąt udowy:',
 '[{"id": "a", "text": "Ogranicza więzadło pachwinowe"}, {"id": "b", "text": "Ogranicza mięsień smukły"}, {"id": "c", "text": "Ogranicza mięsień biodrowo-lędźwiowy"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Trójkąt udowy (Scarpy)** — granice: **góra** = **więzadło pachwinowe**, **bocznie** = m. krawiecki, **przyśrodkowo** = m. przywodziciel długi. Dno: bocznie — **m. biodrowo-lędźwiowy**, przyśrodkowo — m. grzebieniowy. Stąd m. biodrowo-lędźwiowy „ogranicza" trójkąt jako jego dno boczne. **M. smukły** leży po przyśrodkowej stronie uda, ale nie jest granicą trójkąta. Zawartość trójkąta od bocznej do przyśrodkowej: **N**-**A**-**V**-**L** (nerw udowy, t. udowa, ż. udowa, naczynia limfatyczne).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-130',
 'Topografia kończyn', 'Trójkąt udowy', 'e_anat_2025/2'),

('ana-obw-012', 'ANA-OBW',
 'Nerw pośladkowy dolny unerwia:',
 '[{"id": "a", "text": "Mięsień pośladkowy mały"}, {"id": "b", "text": "Mięsień pośladkowy średni"}, {"id": "c", "text": "Mięsień pośladkowy wielki"}, {"id": "d", "text": "Napinacz powięzi szerokiej"}, {"id": "e", "text": "Wszystkie powyżej wymienione mięśnie"}]'::jsonb,
 'c',
 'Prosty podział: **n. pośladkowy dolny (L5–S2)** → **tylko m. pośladkowy wielki** (główny prostownik biodra). **N. pośladkowy górny (L4–S1)** → m. pośladkowy średni + mały + **napinacz powięzi szerokiej** (odwodzenie i rotacja wewnętrzna biodra). Klinicznie: porażenie n. pośladkowego górnego → **objaw Trendelenburga** (miednica opada po stronie zdrowej przy staniu na chorej nodze). Porażenie n. pośladkowego dolnego → trudność wstawania z pozycji siedzącej i wchodzenia po schodach.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-131',
 'Obwodowy układ nerwowy', 'Nerwy pośladkowe', 'e_anat_2025/2'),

('ana-trz-036', 'ANA-TRZ',
 'Miedniczka nerkowa leży w zatoce nerkowej:',
 '[{"id": "a", "text": "Najbardziej ku tyłowi"}, {"id": "b", "text": "Najbardziej do przodu"}, {"id": "c", "text": "Najbardziej z góry"}, {"id": "d", "text": "Najbardziej bocznie"}, {"id": "e", "text": "Najbardziej przyśrodkowo"}]'::jsonb,
 'a',
 '**W zatoce nerkowej** (we wnęce) struktury układają się od **przodu ku tyłowi**: **żyła nerkowa** (najbardziej z przodu), **tętnica nerkowa** (środkowo), **miedniczka nerkowa** (najbardziej z tyłu). Mnemonik **„ŻTM"** od przodu lub **„VAU"** (Vein-Artery-Ureter). Klinicznie ważne dla **dostępu chirurgicznego do nerki od tyłu** (lumbotomia): pierwszą strukturą po wejściu w zatokę będzie miedniczka. To samo dotyczy układu we wnęce na zewnątrz nerki — moczowód odchodzi najbardziej z tyłu.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-132',
 'Układ moczowo-płciowy', 'Nerka', 'e_anat_2025/2'),

('ana-obw-013', 'ANA-OBW',
 'Źródłem włókien przywspółczulnych dla przełyku jest:',
 '[{"id": "a", "text": "Gałęzie sercowe szyjne"}, {"id": "b", "text": "Pień współczulny"}, {"id": "c", "text": "Nerw X"}, {"id": "d", "text": "Gałęzie sercowe szyjne górne i środkowe"}, {"id": "e", "text": "Nerw IX"}]'::jsonb,
 'c',
 '**Unerwienie przywspółczulne przełyku** pochodzi z **nerwów błędnych (X)** — tworzą one **splot przełykowy** wokół przełyku w śródpiersiu tylnym. Stymulacja → **wzrost perystaltyki i wydzielania gruczołów**. **Pień współczulny** daje włókna współczulne (przeciwnie — hamowanie). **N. IX** unerwia tylko górną część gardła, nie przełyk. Klinicznie: uszkodzenie obustronne n. X → zaburzenia połykania i refluks.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-133',
 'Obwodowy układ nerwowy', 'Nerw błędny (X)', 'e_anat_2025/2'),

('ana-kon-019', 'ANA-KON',
 'Przez kanał nadgarstka przechodzą:',
 '[{"id": "a", "text": "Ścięgna m. prostowników i nerw promieniowy"}, {"id": "b", "text": "Ścięgna m. prostowników i nerw pośrodkowy"}, {"id": "c", "text": "Ścięgna m. zginaczy i tętnica promieniowa"}, {"id": "d", "text": "Ścięgna m. zginaczy i żyła promieniowa"}, {"id": "e", "text": "Ścięgna m. zginaczy i nerw pośrodkowy"}]'::jsonb,
 'e',
 '**Kanał nadgarstka** to przestrzeń pod **troczkiem zginaczy** (retinaculum flexorum) na **dłoniowej** stronie nadgarstka. Zawartość: **9 ścięgien zginaczy** (4× zginacz powierzchowny palców + 4× zginacz głęboki palców + 1× zginacz długi kciuka) + **nerw pośrodkowy**. **NIE wchodzi tu**: t. promieniowa (biegnie obok), ścięgna prostowników (są pod troczkiem prostowników na grzbiecie), n. łokciowy (idzie przez **kanał Guyona**, równolegle). Klinicznie: ucisk → **zespół cieśni nadgarstka** (parestezje I–III palców).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-134',
 'Topografia kończyn', 'Kanał nadgarstka', 'e_anat_2025/2'),

('ana-kon-020', 'ANA-KON',
 'Przez dół łokciowy przebiegają:',
 '[{"id": "a", "text": "Nerw promieniowy"}, {"id": "b", "text": "Nerw łokciowy"}, {"id": "c", "text": "Nerw pośrodkowy"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Dół łokciowy** zawiera od bocznej do przyśrodkowej (mnemonik **„TAN"** — Tendon, Artery, Nerve): **ścięgno bicepsa**, **t. ramienna**, **n. pośrodkowy**. Dodatkowo bocznie, między brachialis a brachioradialis biegnie **n. promieniowy**, który dzieli się tu na gałąź powierzchowną (czuciową) i głęboką (ruchową). **N. łokciowy** biegnie **POZA dołem** — z tyłu, w bruździe nerwu łokciowego za nadkłykciem przyśrodkowym („funny bone"). Klinicznie: dół łokciowy to miejsce pobierania krwi.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-135',
 'Topografia kończyn', 'Dół łokciowy', 'e_anat_2025/2'),

('ana-trz-037', 'ANA-TRZ',
 'W ścianie przedniej przedsionka prawego występuje:',
 '[{"id": "a", "text": "Grzebień graniczny"}, {"id": "b", "text": "Ujście zatoki wieńcowej"}, {"id": "c", "text": "Uszko lewe serca"}, {"id": "d", "text": "Mięśnie grzebieniaste"}, {"id": "e", "text": "Przegroda międzyprzedsionkowa"}]'::jsonb,
 'd',
 '**Przedsionek prawy** ma **dwie morfologicznie różne części**: część **gładkościenną** (tylna, od zatoki żylnej — przyjmuje VCI, VCS i zatokę wieńcową) i część **mięśniową z uszkiem** (przednia, z **mięśniami grzebieniastymi**). Granica między nimi to **grzebień graniczny** (*crista terminalis*) na ścianie bocznej. Stąd w ścianie **przedniej** dominują **mięśnie grzebieniaste**. **Ujście zatoki wieńcowej** i przegroda międzyprzedsionkowa są w ścianie **tylnej/przyśrodkowej**. Uszko lewe nie należy do prawego przedsionka.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-136',
 'Układ krążenia', 'Przedsionek prawy', 'e_anat_2025/2'),

('ana-nac-008', 'ANA-NAC',
 'Tętnica tarczowa dolna odchodzi od:',
 '[{"id": "a", "text": "Pnia tarczowo-szyjnego"}, {"id": "b", "text": "Tętnicy piersiowej wewnętrznej"}, {"id": "c", "text": "Tętnicy szyjnej wspólnej"}, {"id": "d", "text": "Tętnicy kręgowej"}, {"id": "e", "text": "Tętnicy szyjnej zewnętrznej"}]'::jsonb,
 'a',
 '**T. tarczowa dolna** odchodzi od **pnia tarczowo-szyjnego** (gałąź t. podobojczykowej). **T. tarczowa górna** — od **t. szyjnej zewnętrznej** (jej pierwsza gałąź!). W ~10% przypadków występuje dodatkowo **t. tarczowa najniższa** (Neubauera) — bezpośrednio od łuku aorty lub pnia ramienno-głowowego. Pień tarczowo-szyjny daje 4 gałęzie (**„STAS"**): Suprascapularis, Thyroidea inferior, Ascendens cervicis, Superficialis (transversa colli).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-137',
 'Topografia głowy i szyi', 'Tarczyca', 'e_anat_2025/2'),

('ana-kon-021', 'ANA-KON',
 'Tętnica główna kciuka jest gałęzią:',
 '[{"id": "a", "text": "Tętnicy promieniowej"}, {"id": "b", "text": "Tętnicy łokciowej"}, {"id": "c", "text": "Łuku dłoniowego powierzchownego"}, {"id": "d", "text": "Łuku dłoniowego głębokiego"}, {"id": "e", "text": "Tętnic dłoniowych wspólnych palców"}]'::jsonb,
 'a',
 '**T. główna kciuka** (*a. princeps pollicis*) odchodzi od **tętnicy promieniowej** tuż po jej wejściu na dłoniową stronę ręki (po przejściu przez **„tabakierkę anatomiczną"**), zanim utworzy łuk dłoniowy głęboki. Daje dwie tętnice grzbietowe kciuka. Również tu zaczyna się **t. promieniowa wskaziciela**. Tętnice palców II–V odchodzą natomiast z **łuku powierzchownego** (powierzchnia palmarna) i głębokiego (przebijające). Klinicznie: kciuk ma w związku z tym dwa źródła unaczynienia — co tłumaczy jego dobre gojenie.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-138',
 'Układ krążenia', 'Tętnice ręki', 'e_anat_2025/2'),

('ana-trz-038', 'ANA-TRZ',
 'Tętnice piersiowe wewnętrzne są gałęziami:',
 '[{"id": "a", "text": "T. szyjnej wspólnej"}, {"id": "b", "text": "T. szyjnej wewnętrznej"}, {"id": "c", "text": "T. podstawnej"}, {"id": "d", "text": "T. szyjnej zewnętrznej"}, {"id": "e", "text": "T. podobojczykowej"}]'::jsonb,
 'e',
 '**T. piersiowa wewnętrzna** (*a. thoracica interna*) odchodzi od **t. podobojczykowej** — zstępuje za chrząstkami żebrowymi I–VI (~1 cm od mostka), oddając tętnice międzyżebrowe przednie. Kończy się rozdwojeniem na **t. nabrzuszną górną** (do brzucha) i **t. mięśniowo-przeponową**. **Klinicznie krytyczna**: to **„złoty standard" graftu w pomostowaniu aortalno-wieńcowym (CABG)** — lewa LIMA na LAD daje najlepsze długoterminowe wyniki.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-139',
 'Układ krążenia', 'Tętnica piersiowa wewnętrzna', 'e_anat_2025/2'),

('ana-trz-039', 'ANA-TRZ',
 'Tętnice płucne:',
 '[{"id": "a", "text": "Zawierają krew odtlenowaną"}, {"id": "b", "text": "Dzielą się na tętnice segmentowe"}, {"id": "c", "text": "Unaczyniają opłucną trzewną"}, {"id": "d", "text": "Należą do krążenia odżywczego płuc"}, {"id": "e", "text": "Brak prawidłowej odpowiedzi"}]'::jsonb,
 'a',
 '**Tętnice płucne** to **wyjątek anatomiczny**: niosą krew **odtlenowaną** (z prawej komory do płuc — krążenie **czynnościowe** wymiany gazowej). Również opłucną trzewną unaczyniają, ale na peryferii płuc; samo unaczynienie **odżywcze** (oskrzeli, tkanki podporowej) pełnią **tętnice oskrzelowe** (gałęzie aorty piersiowej). Tętnice płucne dzielą się na **płatowe → segmentowe → subsegmentowe** — analogicznie do drzewa oskrzelowego. Pytanie z podpuchą: opcje B i C są też prawdziwe, ale „brak prawidłowej" w E je wyklucza — autor klucza wskazał A jako najbardziej fundamentalną cechę.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-140',
 'Układ oddechowy', 'Tętnice płucne', 'e_anat_2025/2'),

('ana-nac-009', 'ANA-NAC',
 'Tętnica szczękowa:',
 '[{"id": "a", "text": "Nie leży w dole podskroniowym"}, {"id": "b", "text": "Oddaje tętnicę zażuchwową"}, {"id": "c", "text": "Oddaje tętnicę zębodołową dolną"}, {"id": "d", "text": "Nie leży w dole skrzydłowo-podniebiennym"}, {"id": "e", "text": "Jest gałęzią tętnicy szyjnej wewnętrznej"}]'::jsonb,
 'c',
 '**T. szczękowa** to większa gałąź końcowa **t. szyjnej zewnętrznej** (nie wewnętrznej!). Biegnie przez **dół podskroniowy** i kończy się w **dole skrzydłowo-podniebiennym**. Anatomicznie dzieli się na **trzy części**: żuchwową (oddaje m.in. **t. zębodołową dolną** wchodzącą do otworu żuchwowego — znieczulenie zębów dolnych!), skrzydłową, skrzydłowo-podniebienną (oddaje t. podoczodołową, klinową, podniebienną zstępującą). „T. zażuchwowa" nie istnieje — pułapka.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-141',
 'Topografia głowy i szyi', 'Tętnica szczękowa', 'e_anat_2025/2'),

('ana-oun-019', 'ANA-OUN',
 'Wzgórek nerwu twarzowego:',
 '[{"id": "a", "text": "Leży na grzbietowej powierzchni rdzenia przedłużonego"}, {"id": "b", "text": "Leży na brzusznej powierzchni rdzenia przedłużonego"}, {"id": "c", "text": "Leży w górnej części wyniosłości przyśrodkowej dołu równoległobocznego"}, {"id": "d", "text": "Leży bocznie od trójkąta nerwu błędnego"}, {"id": "e", "text": "Leży bocznie od wzgórków dolnych pokrywy"}]'::jsonb,
 'c',
 '**Wzgórek nerwu twarzowego** (*colliculus facialis*) leży na **dnie komory IV** — w **górnej części wyniosłości przyśrodkowej dołu równoległobocznego** (czyli na grzbietowej powierzchni **mostu**, nie rdzenia przedłużonego). Powstaje przez **wewnętrzne kolano nerwu VII** owijające się wokół **jądra n. odwodzącego (VI)** — stąd udary w okolicy mostu mogą uszkadzać oba nerwy (VI i VII) po tej samej stronie + niedowład połowiczy po przeciwnej (zespół Foville''a/Millarda-Gublera).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-142',
 'Ośrodkowy układ nerwowy', 'Most', 'e_anat_2025/2'),

('ana-nac-010', 'ANA-NAC',
 'Szczelina przednia mięśni pochyłych zawiera:',
 '[{"id": "a", "text": "Tętnicę podobojczykową"}, {"id": "b", "text": "Tętnicę ramienną"}, {"id": "c", "text": "Korzenie splotu szyjnego"}, {"id": "d", "text": "Żyłę podobojczykową"}, {"id": "e", "text": "Nerw pachowy"}]'::jsonb,
 'd',
 '**Szczelina przednia mięśni pochyłych** = przestrzeń między m. pochyłym przednim a m. mostkowo-obojczykowo-sutkowym — biegnie nią **żyła podobojczykowa**. **Szczelina tylna (właściwa)** — między m. pochyłym przednim a środkowym — zawiera **t. podobojczykową** i pnie **splotu ramiennego**. Klinicznie różnica ma znaczenie: ucisk w szczelinie tylnej = **thoracic outlet syndrome (TOS)** — objawy ze splotu i tętnicy, ale nie z żyły (chyba że żebro dodatkowe szyjne).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-143',
 'Topografia głowy i szyi', 'Mięśnie pochyłe', 'e_anat_2025/2'),

('ana-trz-040', 'ANA-TRZ',
 'Tętnica nadnerczowa górna jest gałęzią:',
 '[{"id": "a", "text": "T. przeponowej górnej"}, {"id": "b", "text": "T. przeponowej dolnej"}, {"id": "c", "text": "T. nerkowej dolnej"}, {"id": "d", "text": "T. nerkowej górnej"}, {"id": "e", "text": "Nieparzystą gałęzią aorty brzusznej"}]'::jsonb,
 'b',
 '**Nadnercze** ma niezwykle bogate, **potrójne unaczynienie**: **t. nadnerczowa górna** — od **t. przeponowej dolnej** (gałąź aorty brzusznej tuż pod przeponą); **t. nadnerczowa środkowa** — bezpośrednio od **aorty brzusznej**; **t. nadnerczowa dolna** — od **t. nerkowej**. „T. przeponowa górna" istnieje, ale jest gałęzią aorty piersiowej i unaczynia górną powierzchnię przepony, nie nadnercze. Ten bogaty napływ tętniczy + jedna żyła odpływowa = typowy obraz krwawienia z nadnercza przy urazie.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-144',
 'Układ moczowo-płciowy', 'Nadnercza', 'e_anat_2025/2'),

('ana-trz-041', 'ANA-TRZ',
 'Żołądek:',
 '[{"id": "a", "text": "Leży wtórnie zaotrzewnowo"}, {"id": "b", "text": "Tworzy tylną ścianę torby sieciowej"}, {"id": "c", "text": "Unaczyniony jest przez gałęzie t. krezkowej dolnej"}, {"id": "d", "text": "Leży wewnątrzotrzewnowo"}, {"id": "e", "text": "Jest unerwiony przywspółczulnie przez splot podbrzuszny górny"}]'::jsonb,
 'd',
 '**Żołądek** to klasyczny narząd **wewnątrzotrzewnowy** — całkowicie pokryty otrzewną, podwieszony przez **sieć mniejszą** (do wątroby), **sieć większą** (do okrężnicy) i **więzadło żołądkowo-przeponowe + śledzionowe**. Tworzy **PRZEDNIĄ** ścianę torby sieciowej (tylna to trzustka). Unaczyniony przez gałęzie **pnia trzewnego** (nie krezkowej dolnej!). Unerwiony przywspółczulnie przez **nn. błędne** (X) przez splot trzewny — nie przez splot podbrzuszny górny (ten unerwia narządy miednicy).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-145',
 'Układ pokarmowy', 'Żołądek', 'e_anat_2025/2'),

('ana-oun-020', 'ANA-OUN',
 'Zakręt przedśrodkowy i część przednia płacika okołośrodkowego zawiera ośrodki:',
 '[{"id": "a", "text": "Pamięci"}, {"id": "b", "text": "Węchu"}, {"id": "c", "text": "Układu piramidowego"}, {"id": "d", "text": "Układu limbicznego"}, {"id": "e", "text": "Wzroku"}]'::jsonb,
 'c',
 '**Zakręt przedśrodkowy** (*gyrus precentralis*, pole 4 Brodmanna) + **przednia część płacika okołośrodkowego** stanowią **pierwotną korę ruchową** — początek **drogi piramidowej (korowo-rdzeniowej i korowo-jądrowej)**. Tu znajdują się **komórki olbrzymie Betza**. **Reprezentacja somatotopowa** (homunkulus Penfielda) — od bocznej powierzchni (twarz, kończyna górna) do przyśrodkowej i na płacik okołośrodkowy (kończyna dolna, krocze). Ośrodki **wzroku** — płat potyliczny (pole 17); **węchu** — kora gruszkowata; **pamięci** — hipokamp i kora skroniowa przyśrodkowa.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-146',
 'Ośrodkowy układ nerwowy', 'Kora ruchowa', 'e_anat_2025/2'),

('ana-trz-042', 'ANA-TRZ',
 'Granicę części brzusznej i miedniczej moczowodu stanowi:',
 '[{"id": "a", "text": "Miejsce skrzyżowania moczowodu z pęcherzem moczowym"}, {"id": "b", "text": "Miejsce skrzyżowania nerwu płciowo-udowego z kresą łukowatą"}, {"id": "c", "text": "Miejsce skrzyżowania nerwu płciowo-udowego z kresą graniczną"}, {"id": "d", "text": "Miejsce skrzyżowania linii stawu krzyżowo-biodrowego z kresą łukowatą"}, {"id": "e", "text": "Miejsce skrzyżowania linii stawu krzyżowo-biodrowego z kresą graniczną"}]'::jsonb,
 'e',
 '**Granica część brzuszna/miednicza moczowodu** = **kresa graniczna** miednicy (linea terminalis) — miejsce gdzie moczowód **krzyżuje rozwidlenie t. biodrowej wspólnej** w okolicy stawu krzyżowo-biodrowego. **„Kresa łukowata"** to wewnętrzna granica miednicy małej (na kości biodrowej). To miejsce jest jednym z **trzech fizjologicznych zwężeń moczowodu** (obok połączenia miedniczkowo-moczowodowego i ujścia do pęcherza) — w tych zwężeniach najczęściej zatrzymują się kamienie nerkowe.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-147',
 'Układ moczowo-płciowy', 'Moczowód', 'e_anat_2025/2'),

('ana-ner-010', 'ANA-NER',
 'Włókna smakowe nerwu językowo-gardłowego unerwiają:',
 '[{"id": "a", "text": "Przednie 2/3 języka"}, {"id": "b", "text": "Tylne 1/3 języka"}, {"id": "c", "text": "Podniebienie twarde"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'b',
 '**Czucie smaku z języka** — podział:
- **przednie 2/3** → **struna bębenkowa** (gałąź **n. VII**) — biegnie z n. językowym (V3)
- **tylna 1/3** + brodawki okolone → **n. IX (językowo-gardłowy)**
- **okolica nagłośni** → **n. X (błędny)**

**Czucie ogólne** języka: **przednie 2/3** → n. językowy (V3); **tylna 1/3** → n. IX. **Podniebienie miękkie** — czucie smaku przez n. VII (przez n. skalisty większy → zwój skrzydłowo-podniebienny → nn. podniebienne). **Podniebienie twarde** smaku nie ma.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-148',
 'Obwodowy układ nerwowy', 'Nerw językowo-gardłowy (IX)', 'e_anat_2025/2'),

('ana-ner-011', 'ANA-NER',
 'Nerw krtaniowy dolny unerwia:',
 '[{"id": "a", "text": "Powierzchnię językową nagłośni"}, {"id": "b", "text": "Fałd przedsionkowy"}, {"id": "c", "text": "Mięsień pierścienno-nalewkowy boczny"}, {"id": "d", "text": "Powierzchnię krtaniową nagłośni"}, {"id": "e", "text": "Przedsionek krtani"}]'::jsonb,
 'c',
 '**Nerw krtaniowy dolny** to gałąź końcowa **n. krtaniowego wstecznego** (z n. błędnego X). Unerwia **wszystkie mięśnie wewnętrzne krtani** EXCEPT m. pierścienno-tarczowego (ten zaopatruje **n. krtaniowy górny — gałąź zewnętrzna**). Daje też **czucie BŁONY ŚLUZOWEJ KRTANI PONIŻEJ FAŁDÓW GŁOSOWYCH**. **N. krtaniowy górny — gałąź wewnętrzna** unerwia czuciowo część krtani **powyżej fałdów głosowych** (nagłośnia, fałdy przedsionkowe, przedsionek). Klinicznie: uszkodzenie n. krtaniowego wstecznego (np. w operacjach tarczycy) → porażenie strun głosowych.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-149',
 'Obwodowy układ nerwowy', 'Nerw krtaniowy wsteczny', 'e_anat_2025/2'),

('ana-obw-014', 'ANA-OBW',
 'Nerwy międzyżebrowe:',
 '[{"id": "a", "text": "To korzenie brzuszne górnych 9 nerwów rdzeniowych odcinka piersiowego"}, {"id": "b", "text": "To nerwy rdzeniowe piersiowe od drugiego do dziesiątego"}, {"id": "c", "text": "To korzenie grzbietowe górnych 10 nerwów rdzeniowych odcinka piersiowego"}, {"id": "d", "text": "Unerwiają mięśnie międzyżebrowe"}, {"id": "e", "text": "To korzenie przednie nerwów rdzeniowych piersiowych"}]'::jsonb,
 'd',
 '**Nerwy międzyżebrowe** to **gałęzie brzuszne nerwów rdzeniowych Th1–Th11** (nie korzenie — korzenie są w worku oponowym; gałęzie powstają po wyjściu z otworu międzykręgowego). Th12 to **n. podżebrowy** (leży pod 12. żebrem). Każdy nerw biegnie w **bruździe żebra** (mnemonik **„VAN"** od góry: Vein-Artery-Nerve) i unerwia: m. międzyżebrowe, mm. brzucha, skórę. Klinicznie: punkcję opłucnej wykonuje się **nad** żebrem (nie pod!), żeby ominąć VAN.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-150',
 'Obwodowy układ nerwowy', 'Nerwy międzyżebrowe', 'e_anat_2025/2'),

('ana-obw-015', 'ANA-OBW',
 'Nerwy przeponowe:',
 '[{"id": "a", "text": "Unerwiają opłucną trzewną"}, {"id": "b", "text": "Krzyżują od tyłu korzeń płuca"}, {"id": "c", "text": "Unerwiają opłucną śródpiersiową"}, {"id": "d", "text": "Unerwiają śródsierdzie"}, {"id": "e", "text": "Unerwiają otrzewną ścienną przedniej ściany brzucha"}]'::jsonb,
 'c',
 '**Nn. przeponowe (C3–C5)** biegną przez **śródpiersie środkowe**, **przed korzeniem płuca** (nn. błędne — za korzeniem; mnemonik: **PAV** — Phrenic Anterior, Vagus posterior). Unerwiają: **opłucną śródpiersiową**, **opłucną przeponową** (część centralną), **osierdzie**, **otrzewną pokrywającą część centralną przepony od dołu** + ruchowo całą przeponę. **Opłucna trzewna** ma unerwienie autonomiczne (bezbólowe). Klinicznie: ból z podrażnienia przepony (np. krwawienie w jamie brzusznej) **promieniuje do barku** — bo C3–C5 unerwia też skórę barku.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-151',
 'Obwodowy układ nerwowy', 'Nerw przeponowy', 'e_anat_2025/2'),

('ana-ner-012', 'ANA-NER',
 'Zwój uszny powstaje z:',
 '[{"id": "a", "text": "Korzeń czuciowy z n. V2, korzeń przywspółczulny z n. VII, korzeń współczulny ze splotu tętnicy twarzowej"}, {"id": "b", "text": "Korzeń czuciowy z n. V2, korzeń przywspółczulny z n. VII, korzeń współczulny ze splotu szyjno-tętniczego wewnętrznego"}, {"id": "c", "text": "Korzeń czuciowy z n. V3, korzeń przywspółczulny z n. IX, korzeń współczulny ze splotu szyjno-tętniczego wewnętrznego"}, {"id": "d", "text": "Korzeń czuciowy z n. V3, korzeń przywspółczulny z n. VII, korzeń współczulny ze splotu szyjno-tętniczego wewnętrznego"}, {"id": "e", "text": "Korzeń czuciowy z n. V3, korzeń przywspółczulny z n. X, korzeń współczulny ze splotu tętnicy oponowej środkowej"}]'::jsonb,
 'c',
 '**Zwój uszny** (*ganglion oticum*) to przywspółczulny zwój **ślinianki przyusznej**. Trzy korzenie: **czuciowy z V3** (na zwoju „dosiada" n. uszno-skroniowy z V3), **przywspółczulny z IX** (z jądra ślinowego dolnego → n. bębenkowy → n. skalisty mniejszy → zwój), **współczulny ze splotu szyjno-tętniczego wewnętrznego**. Włókna pozazwojowe dosiadają **n. uszno-skroniowego** i docierają do **ślinianki przyusznej**. Mnemonik: **„IX dla przyusznej"**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-152',
 'Obwodowy układ nerwowy', 'Zwój uszny', 'e_anat_2025/2'),

('ana-oun-021', 'ANA-OUN',
 'Opona twarda rdzenia kręgowego:',
 '[{"id": "a", "text": "Zrasta się z oponą pajęczą"}, {"id": "b", "text": "Składa się z dwóch blaszek"}, {"id": "c", "text": "Zrasta się z wyrostkami poprzecznymi kręgów"}, {"id": "d", "text": "Kończy się przechodząc w oponę miękką"}, {"id": "e", "text": "Nie występuje w odcinku lędźwiowym"}]'::jsonb,
 'b',
 '**Opona twarda rdzenia kręgowego** składa się z **dwóch blaszek**: zewnętrznej (okostnowej, wyściela kanał kręgowy) i wewnętrznej (oponowej, właściwej). Między blaszkami leży **przestrzeń nadtwardówkowa** zawierająca tłuszcz i sploty żylne — miejsce **znieczulenia zewnątrzoponowego (EPI)**. Worek oponowy kończy się na poziomie **S2** ślepym workiem. Z oponą pajęczą NIE zrasta się (przestrzeń podtwardówkowa). Klinicznie istotne: rdzeń kręgowy kończy się na L1/L2, ale opony idą do S2 — między nimi **cysterna lędźwiowa** = miejsce punkcji lędźwiowej.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-153',
 'Ośrodkowy układ nerwowy', 'Opony rdzenia kręgowego', 'e_anat_2025/2'),

('ana-trz-043', 'ANA-TRZ',
 'Trójkąt grasiczy:',
 '[{"id": "a", "text": "To najniżej położona część zachyłka żebrowo-śródpiersiowego"}, {"id": "b", "text": "Jest najniżej położonym zachyłkiem opłucnej"}, {"id": "c", "text": "Leży w obrębie szyi"}, {"id": "d", "text": "Leży pomiędzy zachyłkami żebrowo-śródpiersiowymi"}, {"id": "e", "text": "To najniżej położona część zachyłka żebrowo-przeponowego"}]'::jsonb,
 'd',
 '**Trójkąt grasiczy** (zwany też **trójkątem międzyopłucnowym górnym**) to przestrzeń **między prawym a lewym zachyłkiem żebrowo-śródpiersiowym przednim** — w **górnej części śródpiersia przedniego**, gdzie u dzieci leży **grasica**. U dorosłych zachyłki opłucnej stykają się w linii pośrodkowej **od poziomu II do IV żebra**, ale **powyżej II żebra** się rozchodzą, tworząc trójkąt grasiczy (góra) i **trójkąt osierdziowy** (na wysokości serca, gdzie osierdzie styka się z mostkiem). Klinicznie: dostęp chirurgiczny do grasicy.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-154',
 'Układ oddechowy', 'Opłucna', 'e_anat_2025/2'),

('ana-trz-044', 'ANA-TRZ',
 'Ściana tylna przedsionka prawego zawiera:',
 '[{"id": "a", "text": "Żyłę główną dolną"}, {"id": "b", "text": "Żyłę główną górną"}, {"id": "c", "text": "Żyły płucne"}, {"id": "d", "text": "Węzeł zatokowo-przedsionkowy"}, {"id": "e", "text": "Mięśnie grzebieniaste"}]'::jsonb,
 'a',
 '**Przedsionek prawy** — schemat ujść w ścianie tylnej/gładkościennej: **żyła główna górna** uchodzi na **górnym brzegu**, **żyła główna dolna** — na **dolnym brzegu ściany tylnej**, **zatoka wieńcowa** — przyśrodkowo nad zastawką trójdzielną. **Żyły płucne** uchodzą do **lewego** przedsionka, nie prawego — klasyczna pułapka. **Węzeł SA** leży w **bocznej części** ściany przedniej, przy ujściu VCS (nie w tylnej). **Mięśnie grzebieniaste** są w ścianie **przedniej** (uszko prawe).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-155',
 'Układ krążenia', 'Przedsionek prawy', 'e_anat_2025/2'),

('ana-kon-022', 'ANA-KON',
 'Mięsień dwugłowy uda działa w ten sposób, że:',
 '[{"id": "a", "text": "Obie głowy prostują w stawie biodrowym i kolanowym"}, {"id": "b", "text": "Obie głowy zginają w stawie biodrowym i kolanowym"}, {"id": "c", "text": "Obie głowy zginają w stawie biodrowym i prostują w kolanowym"}, {"id": "d", "text": "Tylko głowa długa prostuje w stawie biodrowym, a obie głowy zginają w stawie kolanowym"}, {"id": "e", "text": "Tylko głowa krótka prostuje w stawie biodrowym, a obie głowy zginają w stawie kolanowym"}]'::jsonb,
 'd',
 '**M. dwugłowy uda** to mięsień **dwustawowy tylko swoją głową długą**. **Głowa długa** zaczyna się na **guzie kulszowym** (jak cała grupa „hamstrings") → przebiega przez staw biodrowy i kolanowy → **prostuje** staw biodrowy i **zgina** kolanowy. **Głowa krótka** zaczyna się dopiero na **kresie chropawej kości udowej** → działa **tylko w stawie kolanowym** (zgina i rotuje na zewnątrz). To jedyny z grupy tylnej uda rotujący podudzie **na zewnątrz** — półścięgnisty i półbłoniasty rotują do wewnątrz.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-156',
 'Układ ruchu kończyn', 'Mięsień dwugłowy uda', 'e_anat_2025/2'),

('ana-trz-045', 'ANA-TRZ',
 'Moczowód leży na mięśniu:',
 '[{"id": "a", "text": "Lędźwiowym większym i ku tyłowi od naczyń gonadalnych"}, {"id": "b", "text": "Lędźwiowym mniejszym i ku tyłowi od naczyń gonadalnych"}, {"id": "c", "text": "Lędźwiowym większym i ku przodowi od naczyń gonadalnych"}, {"id": "d", "text": "Lędźwiowym mniejszym i ku przodowi od naczyń gonadalnych"}, {"id": "e", "text": "Żadna z odpowiedzi nie jest prawidłowa"}]'::jsonb,
 'a',
 '**Moczowód brzuszny** biegnie **zaotrzewnowo na powierzchni przedniej m. lędźwiowego większego**. **Naczynia gonadalne** krzyżują go **od przodu** (mnemonik: **„water under the bridge"** — moczowód = woda, naczynia = most). Czyli z perspektywy moczowodu — naczynia są **z przodu**, on **z tyłu od nich**. **M. lędźwiowy mniejszy** jest u części populacji szczątkowy lub nieobecny — nie pełni tu roli orientacyjnej. Klinicznie: w resekcjach okrężnicy lub histerektomii moczowód musi być zidentyfikowany, by uniknąć uszkodzenia.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-157',
 'Układ moczowo-płciowy', 'Moczowód', 'e_anat_2025/2'),

('ana-trz-046', 'ANA-TRZ',
 'Cewka moczowa męska składa się kolejno z następujących części:',
 '[{"id": "a", "text": "Sterczowej, opuszkowej, gąbczastej"}, {"id": "b", "text": "Sterczowej, błoniastej, opuszkowej"}, {"id": "c", "text": "Opuszkowej, sterczowej, gąbczastej"}, {"id": "d", "text": "Sterczowej, błoniastej, gąbczastej"}, {"id": "e", "text": "Gąbczastej, opuszkowej, sterczowej"}]'::jsonb,
 'd',
 '**Cewka męska** ma cztery klasyczne części od pęcherza do ujścia zewnętrznego: **śródścienna** (w ścianie pęcherza), **sterczowa** (przez gruczoł krokowy, ok. 3 cm — najszersza), **błoniasta** (przez przeponę moczowo-płciową, ok. 1–2 cm — najkrótsza, najwęższa, najmniej rozciągliwa), **gąbczasta** (w ciele gąbczastym prącia, ok. 15 cm). „Opuszkowa" nie jest osobną częścią — to **początek części gąbczastej** w obrębie opuszki prącia. Klinicznie: część **błoniasta** jest najbardziej narażona na uraz przy złamaniu miednicy (zerwanie cewki).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-158',
 'Układ moczowo-płciowy', 'Cewka moczowa męska', 'e_anat_2025/2'),

('ana-trz-047', 'ANA-TRZ',
 'Wzgórek nasienny znajduje się:',
 '[{"id": "a", "text": "W części sterczowej cewki moczowej"}, {"id": "b", "text": "W części błoniastej cewki moczowej"}, {"id": "c", "text": "U podstawy trójkąta pęcherza moczowego"}, {"id": "d", "text": "W dnie pęcherza moczowego"}, {"id": "e", "text": "Nad ujściem wewnętrznym cewki moczowej"}]'::jsonb,
 'a',
 '**Wzgórek nasienny** (*colliculus seminalis*) to wyniosłość na **tylnej ścianie części sterczowej cewki moczowej**. Na nim otwierają się: **łagiewka stercza** (pozostałość przewodów Müllera) w środku, a po obu jej stronach — **ujścia przewodów wytryskowych** (z połączenia nasieniowodu i przewodu pęcherzyka nasiennego). Wokół wzgórka uchodzą liczne **przewodziki stercza** (głównie do **zatok bocznych**). Klinicznie istotny: punkt orientacyjny w cystoskopii.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-159',
 'Układ moczowo-płciowy', 'Wzgórek nasienny', 'e_anat_2025/2'),

('ana-trz-048', 'ANA-TRZ',
 'Kolejne odcinki moczowodu to:',
 '[{"id": "a", "text": "Brzuszny, miedniczy, śródścienny"}, {"id": "b", "text": "Śródścienny, brzuszny, miedniczy"}, {"id": "c", "text": "Brzuszny, miedniczy, pęcherzowy"}, {"id": "d", "text": "Nerkowy, brzuszny, miedniczy"}, {"id": "e", "text": "Nerkowy, miedniczy, śródścienny"}]'::jsonb,
 'a',
 '**Moczowód** ma trzy odcinki anatomiczne: **brzuszny** (od miedniczki nerkowej do kresy granicznej), **miedniczy** (od kresy granicznej do wnikania w pęcherz), **śródścienny** (przebicie ściany pęcherza, ok. 2 cm — wewnątrzpęcherzowy mechanizm antyrefluksowy). Klinicznie istotne **trzy fizjologiczne zwężenia**: (1) połączenie miedniczkowo-moczowodowe, (2) skrzyżowanie z naczyniami biodrowymi, (3) ujście do pęcherza. **W tych miejscach najczęściej zatrzymują się kamienie** podczas kolki nerkowej.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-160',
 'Układ moczowo-płciowy', 'Moczowód', 'e_anat_2025/2'),

('ana-kon-023', 'ANA-KON',
 'W skład kośćca stopy wchodzi:',
 '[{"id": "a", "text": "19 kości"}, {"id": "b", "text": "25 kości"}, {"id": "c", "text": "26 kości"}, {"id": "d", "text": "27 kości"}, {"id": "e", "text": "28 kości"}]'::jsonb,
 'c',
 '**Kościec stopy** = **26 kości** (analogicznie do ręki 27, ale stopa ma mniej z palucha): **7 stępu** (skokowa, piętowa, łódkowata, sześcienna, 3 klinowate), **5 śródstopia**, **14 paliczków** (3 na każdy palec, oprócz palucha który ma 2). Mnemonik: **7+5+14 = 26**. Bywa traktowane razem z **trzeszczkami palucha** = wtedy 28. Liczba kości szkieletu człowieka ogółem: 206. **Ręka** ma 27 (8 nadgarstka + 5 śródręcza + 14 paliczków = 27) — różnica względem stopy: jedna kość więcej w nadgarstku.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-161',
 'Układ ruchu kończyn', 'Kości stopy', 'e_anat_2025/2'),

('ana-obw-016', 'ANA-OBW',
 'Nerw promieniowy odchodzi:',
 '[{"id": "a", "text": "Pęczka bocznego (C5–Th1)"}, {"id": "b", "text": "Pęczka bocznego (C8–Th1)"}, {"id": "c", "text": "Pęczka przyśrodkowego (C5–Th1)"}, {"id": "d", "text": "Pęczka przyśrodkowego (C8–Th1)"}, {"id": "e", "text": "Pęczka tylnego (C5–Th1)"}]'::jsonb,
 'e',
 '**N. promieniowy (C5–Th1)** to **największa gałąź końcowa pęczka tylnego** splotu ramiennego. Z pęczka **bocznego**: n. mięśniowo-skórny + korzeń boczny n. pośrodkowego. Z **przyśrodkowego**: n. łokciowy + korzeń przyśrodkowy n. pośrodkowego + nn. skórne. Z **tylnego (mnemonik STAR)**: **S**ubscapularis, **T**horacodorsal, **A**xillary, **R**adial. Klinicznie: złamanie trzonu kości ramiennej w okolicy **bruzdy n. promieniowego** → **ręka opadająca** (porażenie prostowników).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-162',
 'Obwodowy układ nerwowy', 'Nerw promieniowy', 'e_anat_2025/2'),

('ana-obw-017', 'ANA-OBW',
 'Nerw zasłonowy:',
 '[{"id": "a", "text": "Jest gałęzią długą splotu krzyżowego"}, {"id": "b", "text": "Jest gałęzią długą splotu lędźwiowego"}, {"id": "c", "text": "Jest gałęzią krótką splotu krzyżowego"}, {"id": "d", "text": "Jest gałęzią krótką splotu lędźwiowego"}, {"id": "e", "text": "Jest gałęzią długą splotu podbrzusznego"}]'::jsonb,
 'b',
 '**N. zasłonowy (L2–L4)** to jedna z dwóch **gałęzi długich splotu lędźwiowego** (druga to **n. udowy**, L2–L4). „Długie" = idą na kończynę dolną. „Krótkie" → unerwiają ścianę brzucha i okolicę pachwiny (n. biodrowo-podbrzuszny, biodrowo-pachwinowy, płciowo-udowy, skórny boczny uda). N. zasłonowy wychodzi z miednicy przez **kanał zasłonowy** i unerwia: **m. przywodziciele** (długi, krótki, wielki — część przyśrodkowa), **m. smukły, m. grzebieniowy** (zmiennie), skórę przyśrodkowej części uda. „Splot podbrzuszny" jest **autonomiczny** (nie somatyczny).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-163',
 'Obwodowy układ nerwowy', 'Nerw zasłonowy', 'e_anat_2025/2'),

('ana-nac-011', 'ANA-NAC',
 'Ograniczenie dolno-przyśrodkowe trójkąta tętnicy szyjnej stanowi:',
 '[{"id": "a", "text": "Brzusiec przedni m. dwubrzuścowego"}, {"id": "b", "text": "Brzusiec tylny m. dwubrzuścowego"}, {"id": "c", "text": "Brzusiec górny m. łopatkowo-gnykowego"}, {"id": "d", "text": "Brzusiec dolny m. łopatkowo-gnykowego"}, {"id": "e", "text": "M. mostkowo-obojczykowo-sutkowy"}]'::jsonb,
 'c',
 '**Trójkąt tętnicy szyjnej** (część szyjki bocznej szyi) granice: **góra** = **brzusiec tylny m. dwubrzuścowego**, **dolno-przyśrodkowo** = **brzusiec górny m. łopatkowo-gnykowego**, **bocznie** = m. mostkowo-obojczykowo-sutkowy. Klinicznie kluczowy: zawiera **tętnicę szyjną wspólną z miejscem podziału na zewn. i wewn.** (~C4) + n. błędny + ż. szyjną wewnętrzną. To rejon **endarterektomii t. szyjnej** w stenozie. Również: w tym trójkącie tt. szyjna zewn. oddaje większość gałęzi szyjnych.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-164',
 'Topografia głowy i szyi', 'Trójkąt tętnicy szyjnej', 'e_anat_2025/2'),

('ana-obw-018', 'ANA-OBW',
 'Nerw łokciowy oddaje między innymi gałęzie dla:',
 '[{"id": "a", "text": "Mięśnia zginacza powierzchownego palców dla palca I, II i III"}, {"id": "b", "text": "Mięśnia zginacza głębokiego palców dla palca I, II i III"}, {"id": "c", "text": "Mięśnia zginacza powierzchownego i głębokiego palców dla palca IV i V"}, {"id": "d", "text": "Mięśnia zginacza powierzchownego palców dla palca IV i V"}, {"id": "e", "text": "Mięśnia zginacza głębokiego palców dla palca IV i V"}]'::jsonb,
 'e',
 '**N. łokciowy** w przedramieniu unerwia: **m. zginacz łokciowy nadgarstka** + **część zginacza głębokiego palców dla IV i V**. **Cały m. zginacz powierzchowny palców** + **zginacz głęboki dla II i III** unerwia **n. pośrodkowy**. To podstawa **„znaku przysięgi"**: uszkodzenie n. pośrodkowego → pacjent próbujący zacisnąć pięść nie może zgiąć II i III palca (działają tylko IV i V z n. łokciowego). Powtarza się z batcha 1 — warto sprawdzić deduplikację.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-165',
 'Obwodowy układ nerwowy', 'Nerw łokciowy', 'e_anat_2025/2'),

('ana-trz-049', 'ANA-TRZ',
 'Tętnice żołądkowe krótkie:',
 '[{"id": "a", "text": "Są gałęziami tętnicy śledzionowej"}, {"id": "b", "text": "Zaopatrują dno żołądka"}, {"id": "c", "text": "Biegną w więzadle żołądkowo-przeponowym"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A, B i C"}]'::jsonb,
 'e',
 '**Tętnice żołądkowe krótkie** (*aa. gastricae breves*) to **gałęzie t. śledzionowej** (z pnia trzewnego). Biegną w **więzadle żołądkowo-śledzionowym** i zaopatrują **dno żołądka** + przylegającą część krzywizny większej. W praktyce więzadło żołądkowo-śledzionowe to część **śledzionowa** ciągłości otrzewnej obejmującej dno żołądka. „Żołądkowo-przeponowe" w pytaniu autora to być może uproszczenie nomenklatorowe — sąsiadują ze sobą i u góry przechodzą jedno w drugie. Klucz autora: prawdziwe są wszystkie trzy stwierdzenia.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-166',
 'Układ pokarmowy', 'Żołądek', 'e_anat_2025/2'),

('ana-ner-013', 'ANA-NER',
 'Splot bębenkowy powstaje między innymi z połączenia:',
 '[{"id": "a", "text": "Nerwu bębenkowego"}, {"id": "b", "text": "Gałęzi łączącej z nerwu skalistego głębokiego"}, {"id": "c", "text": "Gałęzi łączącej z nerwu twarzowego"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Splot bębenkowy** (Jacobsona) leży na **promontorium jamy bębenkowej**. Tworzą go: **n. bębenkowy** (z n. IX — gałąź unerwiająca błonę śluzową jamy bębenkowej i niosąca włókna przywspółczulne do ślinianki przyusznej) oraz **gałęzie łączące z n. VII** (z części wewnątrzkanałowej) i **ze splotu szyjno-tętniczego wewnętrznego**. Włókna przywspółczulne z IX kontynuują jako **n. skalisty mniejszy** → otwór owalny/kolcowy → zwój uszny → ślinianka przyuszna. „N. skalisty głęboki" niesie włókna **współczulne** ze splotu wokół t. szyjnej wewn., nie tworzy splotu bębenkowego bezpośrednio.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-167',
 'Obwodowy układ nerwowy', 'Splot bębenkowy', 'e_anat_2025/2'),

('ana-trz-050', 'ANA-TRZ',
 'Wzdłuż krzywizny mniejszej żołądka przebiega:',
 '[{"id": "a", "text": "Tętnica żołądkowa prawa"}, {"id": "b", "text": "Tętnica żołądkowa lewa"}, {"id": "c", "text": "Tętnica żołądkowo-sieciowa prawa"}, {"id": "d", "text": "Tętnica żołądkowo-sieciowa lewa"}, {"id": "e", "text": "Prawidłowe A i B"}]'::jsonb,
 'e',
 '**Krzywizna mniejsza żołądka** ma „swój" łuk tętniczy z dwóch tętnic: **t. żołądkowa lewa** (gałąź **pnia trzewnego**) — biegnie od wpustu wzdłuż krzywizny mniejszej, i **t. żołądkowa prawa** (gałąź **t. wątrobowej właściwej**) — od odźwiernika ku górze. Łączą się tworząc łuk tętniczy w obrębie **sieci mniejszej**. **Krzywizna większa** ma analogiczny łuk z **tt. żołądkowo-sieciowych prawej** (z t. żołądkowo-dwunastniczej) i **lewej** (z t. śledzionowej) — w sieci większej.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-168',
 'Układ pokarmowy', 'Żołądek', 'e_anat_2025/2'),

('ana-trz-051', 'ANA-TRZ',
 'Naturalne krzywizny cewki moczowej męskiej to:',
 '[{"id": "a", "text": "Krzywizna przedłonowa"}, {"id": "b", "text": "Krzywizna miednicza"}, {"id": "c", "text": "Krzywizna podłonowa"}, {"id": "d", "text": "Prawidłowe A i C"}, {"id": "e", "text": "Prawidłowe B i C"}]'::jsonb,
 'd',
 '**Cewka męska** ma w stanie wiotkim **dwie krzywizny**: **podłonową** (stała, pod spojeniem łonowym — w przejściu części błoniastej w gąbczastą) i **przedłonową** (przed spojeniem, znika przy wzwodzie i podczas cewnikowania, gdy zegnie się prącie ku górze). Stąd technika cewnikowania: lekarz **wyprostowuje prącie i unosi je**, by zniwelować krzywiznę przedłonową. **Krzywizna miednicza** nie jest terminem klasycznie używanym — to czysty dystraktor. Klinicznie: ostre cewnikowanie najprościej iść w pozycji prącia 90° ku górze.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-169',
 'Układ moczowo-płciowy', 'Cewka moczowa męska', 'e_anat_2025/2'),

('ana-trz-052', 'ANA-TRZ',
 'Gałęzi międzykomorowej tylnej towarzyszy:',
 '[{"id": "a", "text": "Żyła sercowa mała"}, {"id": "b", "text": "Żyła sercowa średnia"}, {"id": "c", "text": "Żyła sercowa wielka"}, {"id": "d", "text": "Żyła tylna komory lewej"}, {"id": "e", "text": "Żadna z wyżej wymienionych"}]'::jsonb,
 'b',
 '**Towarzyszące tętnice/żyły serca**:
- **Gałąź międzykomorowa przednia** (LAD) → **żyła sercowa wielka** (na ścianie przedniej)
- **Gałąź międzykomorowa tylna** (z prawej tętnicy wieńcowej w 80% — dominacja prawokomorowa) → **żyła sercowa średnia** (na ścianie tylnej)
- **Gałąź okalająca** → **żyła sercowa wielka** (w bruździe wieńcowej lewej)
- **Prawa tętnica wieńcowa** (w bruździe wieńcowej) → **żyła sercowa mała**

Wszystkie spływają do **zatoki wieńcowej**, która uchodzi do prawego przedsionka.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-170',
 'Układ krążenia', 'Żyły serca', 'e_anat_2025/2'),

('ana-kon-024', 'ANA-KON',
 'Tętnica podkolanowa dzieli się na:',
 '[{"id": "a", "text": "Tętnicę strzałkową i t. piszczelową"}, {"id": "b", "text": "Tętnicę strzałkową wspólną i t. piszczelową"}, {"id": "c", "text": "Tętnicę piszczelową wspólną i t. strzałkową"}, {"id": "d", "text": "Tętnicę strzałkową przednią i tylną"}, {"id": "e", "text": "Tętnicę piszczelową przednią i tylną"}]'::jsonb,
 'e',
 '**T. podkolanowa** to kontynuacja t. udowej za stawem kolanowym. Na **dolnym brzegu m. podkolanowego** dzieli się na: **t. piszczelową przednią** (przechodzi przez błonę międzykostną do przedniej grupy goleni) i **t. piszczelową tylną**. Z **t. piszczelowej tylnej** odchodzi **t. strzałkowa** (do bocznej grupy goleni). „T. piszczelowa wspólna" lub „strzałkowa wspólna" — nazwy nie istnieją (są to dystraktory).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-171',
 'Topografia kończyn', 'Tętnica podkolanowa', 'e_anat_2025/2'),

('ana-tul-013', 'ANA-TUL',
 'Przewód piersiowy leży w:',
 '[{"id": "a", "text": "Śródpiersiu górnym"}, {"id": "b", "text": "Śródpiersiu środkowym"}, {"id": "c", "text": "Śródpiersiu tylnym"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**Przewód piersiowy** (*ductus thoracicus*) zaczyna się w **cysternie mleczu** (Pecqueta) na Th12, wchodzi do śródpiersia przez **rozwór aortowy** razem z aortą i ż. nieparzystą. Biegnie przez **śródpiersie tylne** wzdłuż prawej strony aorty piersiowej. Na poziomie **Th4–5** krzyżuje linię pośrodkową i wchodzi do **śródpiersia górnego** — uchodzi do **lewego kąta żylnego** (lewa ż. podobojczykowa + ż. szyjna wewn. lewa). Zbiera chłonkę z **całego ciała poza prawym górnym kwadrantem** (ten drenuje krótszy **przewód chłonny prawy**).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-172',
 'Topografia tułowia', 'Przewód piersiowy', 'e_anat_2025/2'),

('ana-mie-005', 'ANA-MIE',
 'Napięcie warg głosowych jest głównie regulowane przez pracę:',
 '[{"id": "a", "text": "Mięśnia głosowego"}, {"id": "b", "text": "Mięśnia pierścienno-tarczowego"}, {"id": "c", "text": "Mięśnia pierścienno-nalewkowego tylnego"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'd',
 '**Napięcie fałdów głosowych** = regulacja **wysokości tonu**: **m. pierścienno-tarczowy** (jedyny zewnętrzny napinacz; przechyla chrząstkę tarczowatą do przodu → wydłuża fałdy → wyższy ton) + **m. głosowy** (część wewnętrzna m. tarczowo-nalewkowego, napina fałdy lokalnie). **M. pierścienno-nalewkowy tylny** to z kolei jedyny mięsień **rozwierający szparę głośni** (otwiera ją na wdech, „posticus") — nie napina, tylko otwiera. Mnemonik: **PCT napina + Vocalis dostraja, PCA otwiera, reszta zwęża**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-173',
 'Układ ruchu głowy i szyi', 'Mięśnie krtani', 'e_anat_2025/2'),

('ana-ner-014', 'ANA-NER',
 'Nerw XI opuszcza czaszkę przez:',
 '[{"id": "a", "text": "Część przyśrodkową otworu szyjnego"}, {"id": "b", "text": "Część boczną otworu szyjnego"}, {"id": "c", "text": "Część boczną otworu słuchowego wewnętrznego"}, {"id": "d", "text": "Część przyśrodkową otworu słuchowego wewnętrznego"}, {"id": "e", "text": "Część przyśrodkową kanału nerwu podjęzykowego"}]'::jsonb,
 'b',
 '**Otwór szyjny** dzieli się funkcjonalnie na dwie części: **przyśrodkową (przednią)** — przechodzą nerwy **IX, X i XI** (klasycznie podawane jako „nerwy szyjne"), **boczną (tylną)** — **żyła szyjna wewnętrzna** i **zatoka esowata**. W polskiej tradycji anatomicznej podział bywa ujmowany odwrotnie (z naciskiem na różne autorów); autor klucza wskazał na część **boczną** dla n. XI. Mnemonik: w otworze szyjnym pomieszczone są wszystkie 3 ostatnie nerwy mózgowe poza n. XII (ten ma własny **kanał n. podjęzykowego** w kości potylicznej).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-174',
 'Obwodowy układ nerwowy', 'Nerw dodatkowy (XI)', 'e_anat_2025/2'),

('ana-tul-014', 'ANA-TUL',
 'Naturalną krzywizną kręgosłupa jest:',
 '[{"id": "a", "text": "Lordoza szyjna"}, {"id": "b", "text": "Kyfoza szyjna"}, {"id": "c", "text": "Skolioza lędźwiowa"}, {"id": "d", "text": "Kyfoza lędźwiowa"}, {"id": "e", "text": "Lordoza piersiowa"}]'::jsonb,
 'a',
 '**Cztery naturalne krzywizny kręgosłupa**:
- **Lordoza szyjna** (wygięcie do przodu) — pierwotna postawna, kształtuje się gdy niemowlę zaczyna trzymać głowę
- **Kyfoza piersiowa** (do tyłu) — pierwotna, obecna od urodzenia
- **Lordoza lędźwiowa** (do przodu) — postawna, kształtuje się gdy dziecko zaczyna chodzić
- **Kyfoza krzyżowa** (do tyłu) — pierwotna

**Skolioza** to **zawsze patologiczne** wygięcie boczne. **Kyfoza szyjna** i **lordoza piersiowa** to deformacje (np. „garb wdowi" w osteoporozie u starszych kobiet to nasilona kyfoza piersiowa).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-175',
 'Układ ruchu tułowia', 'Kręgosłup', 'e_anat_2025/2'),

('ana-obw-019', 'ANA-OBW',
 'Mięśnie grupy bocznej przedramienia są unerwione przez:',
 '[{"id": "a", "text": "N. promieniowy"}, {"id": "b", "text": "N. pośrodkowy"}, {"id": "c", "text": "N. łokciowy"}, {"id": "d", "text": "A i B"}, {"id": "e", "text": "A i C"}]'::jsonb,
 'a',
 '**Mięśnie grupy bocznej przedramienia** (m. ramienno-promieniowy, prostownik promieniowy długi i krótki nadgarstka) są unerwione przez **n. promieniowy** — bezpośrednio lub przez jego gałąź głęboką. To „wyjątek od reguły", że n. promieniowy unerwia tylko prostowniki przedziału tylnego — bo m. ramienno-promieniowy jest funkcjonalnie zginaczem (zgina łokieć), ale leży w grupie bocznej. **Grupa przednia** (zginacze) → n. pośrodkowy + łokciowy (połowa zginacza głębokiego palców i zginacz łokciowy nadgarstka). **Grupa tylna** (prostowniki) → gałąź głęboka n. promieniowego.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-176',
 'Obwodowy układ nerwowy', 'Nerw promieniowy', 'e_anat_2025/2'),

('ana-trz-053', 'ANA-TRZ',
 'We wnęce płuca lewego najwyżej leży:',
 '[{"id": "a", "text": "Tętnica płucna lewa"}, {"id": "b", "text": "Żyła płucna lewa górna"}, {"id": "c", "text": "Żyła płucna lewa dolna"}, {"id": "d", "text": "Oskrzele nadtętnicze"}, {"id": "e", "text": "Oskrzele podtętnicze"}]'::jsonb,
 'a',
 '**Wnęka płuca lewego** od góry do dołu: **t. płucna lewa** (najwyżej, bo łuk aorty „wypycha" ją do góry — układ **A-O-V** od góry: Artery-Oskrzele-Vein), potem **oskrzele główne lewe**, na dole **żyły płucne**. **Płuco prawe** ma układ odmienny: najwyżej leży **oskrzele główne prawe** (nadtętnicze, eparteriale, bo idzie nad t. płucną prawą — układ **O-A-V**). Stąd nazwy: oskrzele „**nadtętnicze**" istnieje tylko po prawej; po lewej obie tętnice są nad oskrzelem.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-177',
 'Układ oddechowy', 'Wnęka płuca', 'e_anat_2025/2'),

('ana-trz-054', 'ANA-TRZ',
 'Gałęzie osierdziowe odchodzą od:',
 '[{"id": "a", "text": "T. podobojczykowej"}, {"id": "b", "text": "Łuku aorty"}, {"id": "c", "text": "Aorty zstępującej"}, {"id": "d", "text": "Pnia ramienno-głowowego"}, {"id": "e", "text": "Tt. tarczowej górnej i dolnej"}]'::jsonb,
 'c',
 '**Gałęzie osierdziowe** to drobne tętnice odżywiające osierdzie — odchodzą od **aorty piersiowej zstępującej** (są to tzw. **gałęzie trzewne aorty piersiowej**, razem z tt. oskrzelowymi, przełykowymi i śródpiersiowymi). Dodatkowo osierdzie unaczyniają: **t. piersiowa wewnętrzna** (przez gałęzie osierdziowo-przeponowe — towarzyszą n. przeponowemu), **gałęzie t. mięśniowo-przeponowej**. Aorta zstępująca jako **główne źródło** to fakt egzaminacyjny.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-178',
 'Układ krążenia', 'Osierdzie', 'e_anat_2025/2'),

('ana-kon-025', 'ANA-KON',
 'Mięsień trójgłowy ramienia:',
 '[{"id": "a", "text": "Głowa długa przyczepia się do guzka podpanewkowego łopatki"}, {"id": "b", "text": "Głowa długa przyczepia się do guzka nadpanewkowego łopatki"}, {"id": "c", "text": "Głowa boczna przyczepia się do guzka podpanewkowego łopatki"}, {"id": "d", "text": "Głowa boczna przyczepia się do guzka nadpanewkowego łopatki"}, {"id": "e", "text": "Głowa przyśrodkowa przyczepia się do guzka podpanewkowego łopatki"}]'::jsonb,
 'a',
 '**M. trójgłowy ramienia** — trzy głowy:
- **długa** → **guzek podpanewkowy łopatki** (jedyna sięgająca na łopatkę — dlatego mięsień dwustawowy)
- **boczna** → tylna powierzchnia kości ramiennej powyżej bruzdy n. promieniowego
- **przyśrodkowa** → tylna powierzchnia poniżej bruzdy n. promieniowego

Wspólne **ścięgno końcowe** → wyrostek łokciowy łokcia. **Guzek nadpanewkowy** = przyczep **głowy długiej m. dwugłowego ramienia** (mnemonik: nad = biceps, pod = triceps). Wszystkie trzy głowy unerwia **n. promieniowy**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-179',
 'Układ ruchu kończyn', 'Mięsień trójgłowy ramienia', 'e_anat_2025/2'),

('ana-trz-055', 'ANA-TRZ',
 'Powięź nerkowa:',
 '[{"id": "a", "text": "Posiada blaszkę przednią i tylną"}, {"id": "b", "text": "Na zewnątrz jest otoczona torebką tłuszczową nerki"}, {"id": "c", "text": "Otacza całą nerkę"}, {"id": "d", "text": "Zrasta się z torebką włóknistą nerki"}, {"id": "e", "text": "Wszystkie odpowiedzi prawidłowe"}]'::jsonb,
 'a',
 '**Powięź nerkowa (Geroty)** ma dwie blaszki — **przednią (Toldta)** i **tylną (Zuckerkandla)** — które łączą się **bocznie**, ale są **otwarte przyśrodkowo** (przepuszczając naczynia i moczowód) i **otwarte ku dołowi** (dlatego nerka może opadać — *ren mobilis*). **Otacza torebkę tłuszczową nerki** (czyli torebka tłuszczowa leży **wewnątrz** powięzi, nie na zewnątrz!) — to typowa pułapka. **NIE zrasta się** z torebką włóknistą (między nimi tłuszcz). Klinicznie: w urazach okolicy lędźwiowej tłuszcz okołonerkowy + powięź zapewniają tzw. „przestrzeń Geroty" — granicę propagacji ropnia.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-180',
 'Układ moczowo-płciowy', 'Nerka', 'e_anat_2025/2'),

('ana-ner-015', 'ANA-NER',
 'Gałęziami n. podjęzykowego są:',
 '[{"id": "a", "text": "Gałąź móżdżkowa przednia i gałęzie językowe"}, {"id": "b", "text": "Gałąź móżdżkowa tylna i gałęzie językowe"}, {"id": "c", "text": "Gałąź móżdżkowa środkowa i gałęzie językowe"}, {"id": "d", "text": "Gałąź oponowa i gałęzie językowe"}, {"id": "e", "text": "Tylko gałęzie językowe"}]'::jsonb,
 'd',
 '**N. podjęzykowy (XII)** — czysto ruchowy nerw do **mięśni języka** (poza m. podniebienno-językowym — ten z X przez splot gardłowy). Gałęzie: **gałąź oponowa** (wraca przez kanał n. podjęzykowego do opony twardej dołu tylnego) + **gałęzie językowe** (do mm. wewn. języka + bródkowo-językowy, gnykowo-językowy, rylcowo-językowy). Z n. XII biegnie też **pętla szyjna** (włókna z C1 dosiadające XII, oddające gałęzie do mm. podgnykowych). „Gałęzie móżdżkowe" to czysty dystraktor — n. XII nie ma związku z móżdżkiem.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-181',
 'Obwodowy układ nerwowy', 'Nerw podjęzykowy (XII)', 'e_anat_2025/2'),

('ana-oun-022', 'ANA-OUN',
 'Ramiona wzgórków dolnych:',
 '[{"id": "a", "text": "Przewodzą impulsy dróg słuchowych"}, {"id": "b", "text": "Łączą most ze śródmózgowiem"}, {"id": "c", "text": "Leżą na powierzchni brzusznej śródmózgowia"}, {"id": "d", "text": "Przewodzą impulsy dróg wzrokowych"}, {"id": "e", "text": "Zawierają włókna spoidłowe"}]'::jsonb,
 'a',
 '**Wzgórki dolne** = podkorowe ośrodki **słuchu**. **Ramię wzgórka dolnego** łączy wzgórek dolny z **ciałem kolankowym przyśrodkowym** (MGN) → dalej droga słuchowa biegnie do kory słuchowej (zakręt Heschla). **Wzgórki górne** = podkorowe ośrodki wzroku, ich **ramiona** → **ciało kolankowe boczne** (LGN) → kora wzrokowa. Wzgórki leżą na **grzbietowej (tylnej) powierzchni śródmózgowia** — tworzą **blaszkę pokrywy** (4 wzgórki = corpora quadrigemina). Mnemonik: **„góra widzi, dół słyszy"**, **„boczne widzi, przyśrodkowe słyszy"**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-182',
 'Ośrodkowy układ nerwowy', 'Śródmózgowie', 'e_anat_2025/2'),

('ana-trz-056', 'ANA-TRZ',
 'Tętnica okrężnicza lewa jest gałęzią:',
 '[{"id": "a", "text": "Pnia trzewnego"}, {"id": "b", "text": "Nieparzystą aorty brzusznej"}, {"id": "c", "text": "Tętnicy krętniczo-okrężniczej"}, {"id": "d", "text": "Tętnicy krezkowej górnej"}, {"id": "e", "text": "Tętnicy krezkowej dolnej"}]'::jsonb,
 'e',
 '**Gałęzie t. krezkowej dolnej** (zaopatrującej dystalną część jelita grubego): **t. okrężnicza lewa** (do okrężnicy zstępującej), **tt. esicze** (do esicy), **t. odbytnicza górna** (do górnej części odbytnicy). **T. krezkowa górna** daje natomiast: t. krętniczo-okrężniczą, t. okrężniczą prawą i środkową (+ tt. czcze i kręte do jelita cienkiego). **Punkt krytyczny krążenia okrężnicy** = **„punkt Griffithsa"** na zgięciu śledzionowym, gdzie spotykają się obszary zaopatrzenia SMA i IMA — najbardziej narażony na **niedokrwienne zapalenie okrężnicy**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-183',
 'Układ pokarmowy', 'Jelito grube', 'e_anat_2025/2'),

('ana-ner-016', 'ANA-NER',
 'Korzeń przywspółczulny zwoju skrzydłowo-podniebiennego pochodzi z:',
 '[{"id": "a", "text": "N. X"}, {"id": "b", "text": "N. VII"}, {"id": "c", "text": "Nerwu skalistego głębokiego"}, {"id": "d", "text": "Nerwu skalistego mniejszego"}, {"id": "e", "text": "N. V"}]'::jsonb,
 'b',
 '**Zwój skrzydłowo-podniebienny** — przywspółczulny zwój dla **gruczołów łzowych, śluzowych nosa i podniebienia**. Trzy korzenie: **przywspółczulny z n. VII** (z jądra ślinowego górnego → n. pośredni → **n. skalisty większy** → kanał skrzydłowy → zwój), **współczulny** z **n. skalistego głębokiego** (włókna pozazwojowe z górnego zwoju szyjnego, dosiadają n. skalistego większego tworząc **n. kanału skrzydłowego**), **czuciowy z V2** (przez nn. skrzydłowo-podniebienne). Mnemonik: **„VII dla wszystkich zwojów głowy oprócz usznego (IX)"**.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-184',
 'Obwodowy układ nerwowy', 'Zwój skrzydłowo-podniebienny', 'e_anat_2025/2'),

('ana-trz-057', 'ANA-TRZ',
 'Zachyłki żebrowo-śródpiersiowe przednie:',
 '[{"id": "a", "text": "Stykają się ze sobą na całej długości"}, {"id": "b", "text": "Stykają się ze sobą na wysokości 1 do 5 przestrzeni międzyżebrowej"}, {"id": "c", "text": "Stykają się ze sobą na wysokości 2 do 5 przestrzeni międzyżebrowej"}, {"id": "d", "text": "Stykają się na wysokości trójkąta grasiczego"}, {"id": "e", "text": "Stykają się ze sobą powyżej trójkąta osierdziowego"}]'::jsonb,
 'e',
 '**Zachyłki żebrowo-śródpiersiowe przednie** (prawy i lewy) stykają się w **linii pośrodkowej** na ograniczonym odcinku — między **trójkątem grasiczym** (powyżej, gdzie u dorosłych jest tkanka tłuszczowa, u dzieci grasica) a **trójkątem osierdziowym** (poniżej, gdzie osierdzie styka się z mostkiem, ok. IV–VI żebro). Stąd zachyłki **stykają się ze sobą powyżej trójkąta osierdziowego** — typowo na poziomie **II–IV żebra**. Trójkąt osierdziowy = klinicznie miejsce **nakłucia osierdzia** (perikardiocenteza, technika Marfana).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-185',
 'Układ oddechowy', 'Opłucna', 'e_anat_2025/2'),

('ana-trz-058', 'ANA-TRZ',
 'Powięź nasienna zewnętrzna to przedłużenie:',
 '[{"id": "a", "text": "Rozcięgna mięśnia skośnego wewnętrznego brzucha"}, {"id": "b", "text": "Rozcięgna mięśnia skośnego zewnętrznego brzucha"}, {"id": "c", "text": "Powięzi powierzchownej brzucha"}, {"id": "d", "text": "Powięzi podskórnej brzucha"}, {"id": "e", "text": "Tkanki podskórnej brzucha"}]'::jsonb,
 'b',
 '**„Cebulka" powłok jądra** od zewnątrz do wewnątrz:
- skóra → tkanka podskórna
- **mięsień szkielik** (od m. szkielika brzucha — Scarpy)
- **powięź nasienna zewnętrzna** ← z **rozcięgna m. skośnego zewnętrznego brzucha**
- **m. dźwigacz jądra** ← z m. skośnego wewn.
- **powięź nasienna wewnętrzna** ← z **powięzi poprzecznej brzucha**
- **osłonka pochwowa jądra** (parietalis + visceralis) ← z otrzewnej (wyrostek pochwowy)

W tym pytaniu autor podkreśla, że powięź nasienna zewnętrzna pochodzi **z rozcięgna**, nie z powięzi nad nim. To różni się od interpretacji w batchu 1 (gdzie autor wskazywał powięź podskórną) — terminologia bywa niejednoznaczna, ale klasyczna definicja anatomiczna to rozcięgno m. skośnego zewnętrznego.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-186',
 'Układ moczowo-płciowy', 'Powrózek nasienny', 'e_anat_2025/2'),

('ana-kon-026', 'ANA-KON',
 'W dole podkolanowym najbardziej powierzchownie leży:',
 '[{"id": "a", "text": "N. strzałkowy wspólny"}, {"id": "b", "text": "M. piszczelowy wspólny"}, {"id": "c", "text": "N. strzałkowy głęboki"}, {"id": "d", "text": "T. podkolanowa"}, {"id": "e", "text": "Ż. podkolanowa"}]'::jsonb,
 'a',
 '**Dół podkolanowy** zawiera od głębi do powierzchni (mnemonik **„NVA od skóry: Nerve-Vein-Artery"**, czyli przeciwnie od dołu łokciowego): **t. podkolanowa** (najgłębiej, przylega do torebki stawu kolanowego), **ż. podkolanowa**, **n. piszczelowy**. **N. strzałkowy wspólny** odchodzi od n. kulszowego wyżej i biegnie **wzdłuż brzegu m. dwugłowego uda** — czyli **bocznie i powierzchownie** w dole podkolanowym, najczęściej najbardziej powierzchownie ze wszystkich struktur. Klinicznie owija się dalej wokół **głowy strzałki** — łatwo uszkodzić (foot drop).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-187',
 'Topografia kończyn', 'Dół podkolanowy', 'e_anat_2025/2'),

('ana-trz-059', 'ANA-TRZ',
 'Przez kanał pachwinowy u kobiety przechodzi:',
 '[{"id": "a", "text": "Więzadło właściwe jajnika"}, {"id": "b", "text": "Więzadło obłe macicy"}, {"id": "c", "text": "Tętnica jajnikowa"}, {"id": "d", "text": "Prawidłowe A i C"}, {"id": "e", "text": "Prawidłowe B i C"}]'::jsonb,
 'b',
 '**Kanał pachwinowy u kobiety** zawiera: **więzadło obłe macicy** (*lig. teres uteri*) + gałąź płciowa n. płciowo-udowego + naczynia limfatyczne. **Więzadło obłe macicy** zaczyna się na rogu macicy → przez pierścień pachwinowy głęboki → kanał → kończy się w **wargach sromowych większych**. To embriologiczny odpowiednik **gubernaculum testis** u mężczyzn. **Więzadło właściwe jajnika** łączy jajnik z rogiem macicy w obrębie więzadła szerokiego — nie wchodzi do kanału. **T. jajnikowa** odchodzi od aorty brzusznej i wchodzi do miednicy przez **więzadło wieszadłowe jajnika** (infundibulopelvic).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-188',
 'Układ moczowo-płciowy', 'Kanał pachwinowy', 'e_anat_2025/2'),

('ana-cza-016', 'ANA-CZA',
 'Ujście zatoki szczękowej znajduje się:',
 '[{"id": "a", "text": "Do przodu od zachyłku sitowego"}, {"id": "b", "text": "W przewodzie nosowym wspólnym"}, {"id": "c", "text": "W przewodzie nosowym górnym"}, {"id": "d", "text": "W przewodzie nosowym środkowym"}, {"id": "e", "text": "W przewodzie nosowym dolnym"}]'::jsonb,
 'd',
 '**Zatoka szczękowa** uchodzi do **przewodu nosowego środkowego** — konkretnie do **rozworu półksiężycowatego**, razem z zatoką czołową (przez lejek sitowy) i przednimi komórkami sitowymi. **Niefortunne położenie ujścia**: leży **wysoko w ścianie przyśrodkowej zatoki**, więc utrudnia naturalny drenaż — stąd częstość **zapalenia zatoki szczękowej** (głównie po stronie z ankietowanym ujściem, kiedy obrzęk błony śluzowej zamyka odpływ). Inne ujścia: górny — komórki sitowe tylne; dolny — przewód nosowo-łzowy; zachyłek klinowo-sitowy — zatoka klinowa.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-189',
 'Topografia głowy i szyi', 'Zatoki przynosowe', 'e_anat_2025/2'),

('ana-nac-012', 'ANA-NAC',
 'Tętnica szczękowa:',
 '[{"id": "a", "text": "Rozpoczyna się w dole zażuchwowym"}, {"id": "b", "text": "Rozpoczyna się w dole skrzydłowym"}, {"id": "c", "text": "Dzieli się na część żuchwową, skrzydłową i skrzydłowo-podniebienną"}, {"id": "d", "text": "Prawidłowe A i C"}, {"id": "e", "text": "Prawidłowe B i C"}]'::jsonb,
 'd',
 '**T. szczękowa** — jedna z dwóch gałęzi końcowych **t. szyjnej zewnętrznej** (druga to t. skroniowa powierzchowna). Zaczyna się w **dole zażuchwowym** (w obrębie ślinianki przyusznej, za szyjką żuchwy) i biegnie przez **dół podskroniowy** do **dołu skrzydłowo-podniebiennego**. Topograficzne **trzy części**: **żuchwowa** (od początku do m. skrzydłowego bocznego — daje m.in. t. zębodołową dolną, t. oponową środkową), **skrzydłowa** (na m. skrzydłowym bocznym — daje gałęzie do mm. żwaczowych), **skrzydłowo-podniebienna** (w dole skrzydłowo-podniebiennym — gałęzie końcowe: t. klinowo-podniebienna, podoczodołowa, zębodołowa górna tylna, podniebienna zstępująca).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-190',
 'Topografia głowy i szyi', 'Tętnica szczękowa', 'e_anat_2025/2'),

('ana-tul-015', 'ANA-TUL',
 'Śródsierdzie:',
 '[{"id": "a", "text": "Jest środkową warstwą serca"}, {"id": "b", "text": "Dzieli się na przednie i tylne"}, {"id": "c", "text": "Zawiera przełyk i tchawicę"}, {"id": "d", "text": "Ograniczone jest od boku przez płuca"}, {"id": "e", "text": "Brak prawidłowej odpowiedzi"}]'::jsonb,
 'd',
 '**Śródsierdzie** (*mediastinum*) = środkowa część jamy klatki piersiowej, między prawą a lewą **opłucną śródpiersiową** — czyli **od boku ograniczone przez płuca** (a właściwie ich opłucne). Granice: z przodu **mostek**, z tyłu **kręgosłup piersiowy**, z góry **wejście klatki**, z dołu **przepona**. Klasycznie dzieli się na **górne i dolne** (granica = płaszczyzna kąta mostka/Th4-Th5), a dolne na **przednie, środkowe, tylne**. „Środkowa warstwa serca" to **myocardium**, nie śródsierdzie — typowa pułapka tłumaczeniowa.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-191',
 'Topografia tułowia', 'Śródpiersie', 'e_anat_2025/2'),

('ana-ner-017', 'ANA-NER',
 'Małżowinę nosową dolną unerwia:',
 '[{"id": "a", "text": "N. VII"}, {"id": "b", "text": "N. V1"}, {"id": "c", "text": "N. V2"}, {"id": "d", "text": "N. V3"}, {"id": "e", "text": "N. I"}]'::jsonb,
 'c',
 '**Czucie z jamy nosowej** — podział:
- **Część przednio-górna** (przedsionek, przegroda, część małżowiny środkowej) → **V1** (przez n. sitowy przedni, gałąź n. nosowo-rzęskowego)
- **Część tylno-dolna** (większość bocznej ściany w tym **małżowina dolna**, podniebienie tylne, zatoki) → **V2** (przez nn. nosowe tylne ze zwoju skrzydłowo-podniebiennego)

**N. I (węchowy)** to nerw węchu, nie czucia ogólnego. **N. VII** — łzy i wydzielanie śluzu (przywspółczulnie przez zwój skrzydłowo-podniebienny), nie czucie skórne. Klinicznie: blokada nn. nosowo-podniebiennych w dole skrzydłowo-podniebiennym znieczula tę okolicę.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-192',
 'Obwodowy układ nerwowy', 'Nerw szczękowy (V2)', 'e_anat_2025/2'),

('ana-trz-060', 'ANA-TRZ',
 'Tętnica żołądkowa prawa jest gałęzią:',
 '[{"id": "a", "text": "Pnia trzewnego"}, {"id": "b", "text": "Tętnicy krezkowej górnej"}, {"id": "c", "text": "Tętnicy krezkowej dolnej"}, {"id": "d", "text": "Tętnicy wątrobowej właściwej"}, {"id": "e", "text": "Tętnicy śledzionowej"}]'::jsonb,
 'd',
 '**T. żołądkowa prawa** odchodzi od **t. wątrobowej właściwej** (gałąź t. wątrobowej wspólnej, która z kolei jest gałęzią **pnia trzewnego**). Biegnie wzdłuż **krzywizny mniejszej** żołądka od odźwiernika ku górze i zespala się z **t. żołądkową lewą** (bezpośrednio z pnia trzewnego). Razem tworzą **łuk tętniczy krzywizny mniejszej** w sieci mniejszej. Wniosek pośredni: t. żołądkowa prawa nadal pochodzi z pnia trzewnego, ale **przez t. wątrobową właściwą** — opcja D bardziej precyzyjna niż A.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-193',
 'Układ pokarmowy', 'Żołądek', 'e_anat_2025/2'),

('ana-kon-027', 'ANA-KON',
 'Do guza kulszowego przyczepia się:',
 '[{"id": "a", "text": "M. krawiecki"}, {"id": "b", "text": "M. przywodziciel wielki"}, {"id": "c", "text": "M. półścięgnisty"}, {"id": "d", "text": "M. zasłonowy"}, {"id": "e", "text": "M. smukły"}]'::jsonb,
 'c',
 '**Guz kulszowy** to przyczep początkowy **grupy „hamstrings"** (zginaczy uda na guzie kulszowym): **m. półścięgnisty**, **m. półbłoniasty**, **głowa długa m. dwugłowego uda**. Dodatkowo: część kulszowa **m. przywodziciela wielkiego** (część „tylna"). **M. krawiecki** zaczyna się na **kolcu biodrowym przednim górnym**. **M. smukły** — na gałęzi dolnej kości łonowej. **M. zasłonowy wewn.** — na powierzchni wewnętrznej błony zasłonowej. Klinicznie: ból przy siedzeniu (np. „bursit ischiotrochanteryczny") = częsty objaw przy entezopatiach hamstringów.',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-194',
 'Układ ruchu kończyn', 'Mięśnie tylne uda', 'e_anat_2025/2'),

('ana-obw-020', 'ANA-OBW',
 'Brzusiec dolny mięśnia łopatkowo-gnykowego unerwiony jest przez:',
 '[{"id": "a", "text": "Nerw dodatkowy"}, {"id": "b", "text": "Gałązki splotu szyjnego (z pętli szyjnej)"}, {"id": "c", "text": "M. twarzowy"}, {"id": "d", "text": "N. trójdzielny"}, {"id": "e", "text": "N. mięśniowo-skórny"}]'::jsonb,
 'b',
 '**Mięśnie podgnykowe** (mostkowo-gnykowy, mostkowo-tarczowy, tarczowo-gnykowy, łopatkowo-gnykowy) są unerwione przez **pętlę szyjną** (*ansa cervicalis*) — utworzoną z gałązek **C1–C3 splotu szyjnego**. Wyjątek: m. tarczowo-gnykowy — unerwiany bezpośrednio przez gałąź C1 dosiadającą n. podjęzykowego (XII), nie przez pętlę. M. łopatkowo-gnykowy ma dwa brzuśce (dolny i górny) połączone ścięgnem pośrednim — oba unerwione z pętli szyjnej. „M. twarzowy" jako odpowiedź to oczywisty dystraktor (nie istnieje taki mięsień).',
 'Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)', 'ANAT-e2025-2-195',
 'Obwodowy układ nerwowy', 'Pętla szyjna', 'e_anat_2025/2')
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
--   ANA-CZA: + 8 (po batchu 2:  16)
--   ANA-JAM: + 0 (po batchu 2:   1)
--   ANA-KON: +15 (po batchu 2:  27)
--   ANA-MIE: + 1 (po batchu 2:   5)
--   ANA-NAC: + 6 (po batchu 2:  12)
--   ANA-NER: +10 (po batchu 2:  17)
--   ANA-OBW: +12 (po batchu 2:  20)
--   ANA-OUN: + 6 (po batchu 2:  22)
--   ANA-TRZ: +33 (po batchu 2:  60)
--   ANA-TUL: + 9 (po batchu 2:  15)
--   RAZEM:  +100 (laczne po batchach 1+2: 195)
