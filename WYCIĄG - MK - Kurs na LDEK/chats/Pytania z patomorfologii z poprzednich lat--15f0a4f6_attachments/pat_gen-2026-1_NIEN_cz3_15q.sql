-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NIEN (Nowotwory nienabłonkowe)
-- CZĘŚĆ 3/3 — 15 nowych pytań (pat-nien-085 … pat-nien-099)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VIII+IX (układ krwiotwórczy).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (31-45, kontynuacja cz.1-2).
-- NUMERACJA ID kontynuuje po cz.2 (max 084) → start 085.
-- Materiał: chłoniaki (B/T, agresywne/indolentne, mikro), chłoniak Hodgkina (Reed-Sternberg, podtypy,
--   objawy układowe), białaczki (ALL, AML-przerwa białaczkowa, CLL, CML-Philadelphia).
-- TYP: opcja zbiorcza (093) + dystraktory o jeden niuans (agresywne/indolentne, przerwa białaczkowa,
--   CLL/CML, limfatyczna/szpikowa).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- DOMKNIĘCIE DZIAŁU PAT-NIEN.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nien-085', 'PAT-NIEN',
 'Chłoniaki dzielą się zasadniczo na:',
 '[
     {"id":"a","text":"chłoniaki nieziarnicze (non-Hodgkin) oraz chłoniaka ziarniczego Hodgkina"},
     {"id":"b","text":"chłoniaki nabłonkowe oraz mezenchymalne"},
     {"id":"c","text":"chłoniaki łagodne oraz złośliwe"},
     {"id":"d","text":"chłoniaki kostne oraz skórne wyłącznie"},
     {"id":"e","text":"chłoniaki barwnikowe oraz bezbarwnikowe"}
   ]'::jsonb,
 'a',
 $E$Chłoniaki – złośliwe nowotwory układu chłonnego – dzielą się na **chłoniaki nieziarnicze (non-Hodgkin)** oraz **chłoniaka ziarniczego Hodgkina**. W 75% lokalizują się pierwotnie w węzłach chłonnych, w 25% są pozawęzłowe. Istnieje kilkanaście typów, a ustalenie podtypu (fenotypizacja) jest konieczne dla leczenia. Podział na ziarnicze i nieziarnicze jest podstawowy.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-nien-086', 'PAT-NIEN',
 'Większość chłoniaków nieziarniczych wywodzi się z limfocytów:',
 '[
     {"id":"a","text":"B (80–90% przypadków)"},
     {"id":"b","text":"T (80–90% przypadków)"},
     {"id":"c","text":"NK (większość przypadków)"},
     {"id":"d","text":"wyłącznie z makrofagów"},
     {"id":"e","text":"wyłącznie z komórek tucznych"}
   ]'::jsonb,
 'a',
 $E$Większość chłoniaków nieziarniczych wywodzi się z **limfocytów B (80–90%)** – ze względu na hipermutacje zachodzące w grudkach chłonnych; mają tendencję do zajmowania węzłów chłonnych i śledziony. Chłoniaki z limfocytów T i NK stanowią łącznie ok. 12% i częściej zajmują skórę oraz śródpiersie. Przewaga linii B jest cechą charakterystyczną.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-nien-087', 'PAT-NIEN',
 'Czym różnią się chłoniaki agresywne od indolentnych?',
 '[
     {"id":"a","text":"agresywne rozwijają się szybko i gorzej rokują, lecz dobrze odpowiadają na chemioterapię, a indolentne rosną powoli, ale są często nieuleczalne"},
     {"id":"b","text":"agresywne rosną powoli i są zwykle uleczalne, a indolentne rozwijają się gwałtownie"},
     {"id":"c","text":"oba typy rosną identycznie szybko i mają takie samo rokowanie"},
     {"id":"d","text":"agresywne są zawsze łagodne, a indolentne zawsze złośliwe"},
     {"id":"e","text":"różnią się jedynie lokalizacją, a nie tempem wzrostu"}
   ]'::jsonb,
 'a',
 $E$Chłoniaki **agresywne** rozwijają się **szybko i gorzej rokują, ale dobrze odpowiadają na chemioterapię** (możliwe wyleczenie), natomiast **indolentne** rosną **powoli, lecz są często nieuleczalne**. To pozorny paradoks: szybki wzrost czyni komórki wrażliwymi na leczenie cytostatyczne. Tempo wzrostu jest tu kluczowym kryterium klinicznym i rokowniczym.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-nien-088', 'PAT-NIEN',
 'Co odróżnia naciek chłoniaka w węźle chłonnym od odczynowego nacieku zapalnego?',
 '[
     {"id":"a","text":"chłoniak daje naciek monomorficzny (klonalny) z zatarciem struktury węzła, a zapalny jest polimorficzny"},
     {"id":"b","text":"chłoniak daje naciek polimorficzny, a zapalny zawsze monomorficzny"},
     {"id":"c","text":"oba nacieki są identyczne morfologicznie i nie da się ich odróżnić"},
     {"id":"d","text":"chłoniak zachowuje prawidłową strukturę węzła, a zapalny ją zaciera"},
     {"id":"e","text":"oba całkowicie niszczą węzeł bez pozostawienia komórek"}
   ]'::jsonb,
 'a',
 $E$Chłoniak daje **naciek monomorficzny (rozrost klonalny) z zatarciem prawidłowej struktury węzła** – komórki są do siebie podobne morfologicznie. Odczynowy naciek zapalny jest natomiast **polimorficzny** (różnorodny skład komórkowy) i zwykle zachowuje zarys struktury węzła. Ta monomorficzność i klonalność, potwierdzana immunohistochemicznie, jest kluczem rozpoznania chłoniaka.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-nien-089', 'PAT-NIEN',
 'Klasyczna komórka Reed-Sternberga, podstawowe kryterium rozpoznania chłoniaka Hodgkina, charakteryzuje się:',
 '[
     {"id":"a","text":"dwupłatowym jądrem z wyraźnymi jąderkami otoczonymi przejaśnieniem („sowie oczy”)"},
     {"id":"b","text":"pojedynczym małym jądrem bez jąderek"},
     {"id":"c","text":"cytoplazmą wypełnioną melaniną"},
     {"id":"d","text":"jądrem zepchniętym na obwód przez kroplę tłuszczu"},
     {"id":"e","text":"obecnością rąbka szczoteczkowego"}
   ]'::jsonb,
 'a',
 $E$Klasyczna komórka Reed-Sternberga ma **duże, dwupłatowe jądro (symetryczne płaty) z wyraźnymi jąderkami otoczonymi przejaśnieniem – obraz „sowich oczu”**. Jej obecność jest podstawowym kryterium diagnostycznym chłoniaka Hodgkina. Występuje głównie w podtypie mieszanym. Towarzyszą jej inne komórki (Hodgkina, lakunarne, L&H) zależnie od podtypu.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-nien-090', 'PAT-NIEN',
 'Charakterystycznym dla chłoniaka Hodgkina, w odróżnieniu od większości chłoniaków nieziarniczych, jest:',
 '[
     {"id":"a","text":"towarzyszący odczynowy, nienowotworowy naciek zapalny i prawie nigdy zajęcie krwi obwodowej"},
     {"id":"b","text":"stałe zajęcie krwi obwodowej z fazą białaczkową"},
     {"id":"c","text":"brak jakichkolwiek komórek zapalnych w tle"},
     {"id":"d","text":"wywodzenie się z komórek nabłonkowych"},
     {"id":"e","text":"obecność komórek sygnetowatych w jeziorach śluzu"}
   ]'::jsonb,
 'a',
 $E$Dla chłoniaka Hodgkina charakterystyczny jest **towarzyszący odczynowy, nienowotworowy naciek zapalny** (eozynofile, neutrofile, limfocyty, histiocyty) oraz fakt, że **prawie nigdy nie stwierdza się zajęcia krwi obwodowej**. Choroba szerzy się przez kolejne grupy węzłowe i daje objawy układowe. Wykazano jej związek z przebyciem mononukleozy. To odróżnia ją od wielu chłoniaków nieziarniczych.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-nien-091', 'PAT-NIEN',
 'Najczęstszym podtypem klasycznego chłoniaka Hodgkina jest:',
 '[
     {"id":"a","text":"stwardnienie guzkowe (z dominacją komórek lakunarnych)"},
     {"id":"b","text":"postać z zanikiem limfocytów"},
     {"id":"c","text":"postać guzkowa z przewagą limfocytów"},
     {"id":"d","text":"postać z przewagą limfocytów"},
     {"id":"e","text":"postać drobnokomórkowa"}
   ]'::jsonb,
 'a',
 $E$Najczęstszym podtypem klasycznego chłoniaka Hodgkina jest **stwardnienie guzkowe**, w którym dominują **komórki lakunarne**, a włókniste pasma rozdzielają utkanie węzła na guzki. Dotyczy głównie kobiet w wieku 15–40 lat (węzły szyjne dolne, śródpiersia, nadobojczykowe) i dobrze rokuje. Postać z zanikiem limfocytów jest rzadka i rokuje najgorzej.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-nien-092', 'PAT-NIEN',
 'Który podtyp klasycznego chłoniaka Hodgkina rokuje NAJGORZEJ i dotyczy m.in. starszych mężczyzn oraz pacjentów z HIV?',
 '[
     {"id":"a","text":"postać z zanikiem limfocytów (lymphocytic depletion)"},
     {"id":"b","text":"stwardnienie guzkowe"},
     {"id":"c","text":"postać z przewagą limfocytów"},
     {"id":"d","text":"postać guzkowa z przewagą limfocytów"},
     {"id":"e","text":"postać mieszanokomórkowa"}
   ]'::jsonb,
 'a',
 $E$Najgorzej rokuje **postać z zanikiem limfocytów (lymphocytic depletion)** – dotyczy m.in. starszych mężczyzn i pacjentów z HIV. Najlepiej rokuje natomiast postać guzkowa z przewagą limfocytów (mężczyźni poniżej 35 lat). Rokowanie w chłoniaku Hodgkina zależy głównie od zaawansowania klinicznego, ale typ morfologiczny również ma znaczenie. Skrajne podtypy wyznaczają granice rokowania.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-nien-093', 'PAT-NIEN',
 'Które objawy układowe są typowe dla chłoniaka Hodgkina?
A. gorączka i nocne poty
B. utrata masy ciała powyżej 10%
C. uporczywy świąd skóry',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy objawy są typowe dla chłoniaka Hodgkina: **gorączka i nocne poty** (A), **utrata masy ciała powyżej 10%** (B) oraz **uporczywy świąd skóry** (C). Objawy gorączki, nocnych potów i ubytku masy określa się jako objawy „B” i mają znaczenie w ocenie zaawansowania. Towarzyszą szerzeniu się choroby w obrębie układu limfatycznego.$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-nien-094', 'PAT-NIEN',
 'Białaczka (leukemia) to złośliwy nowotwór, który:',
 '[
     {"id":"a","text":"powstaje w szpiku kostnym z komórek układu krwiotwórczego i pierwotnie zajmuje szpik"},
     {"id":"b","text":"wywodzi się z nabłonka gruczołowego przewodów"},
     {"id":"c","text":"powstaje z melanocytów skóry"},
     {"id":"d","text":"wywodzi się z chrząstki szklistej kości"},
     {"id":"e","text":"powstaje z komórek mięśniówki gładkiej"}
   ]'::jsonb,
 'a',
 $E$Białaczka to złośliwy nowotwór **powstający w szpiku kostnym z komórek układu krwiotwórczego**, którego charakterystyczną cechą jest **pierwotne zajęcie szpiku** (z wyparciem prawidłowej hematopoezy). Moment pojawienia się komórek nowotworowych we krwi obwodowej to „faza białaczkowa”. Postać bez zajęcia krwi nazywa się białaczką bezbiałaczkową. Histogeneza krwiotwórcza odróżnia ją od raków czy mięsaków.$E$,
 NULL, NULL, 'gen-2026-1', '40'),

('pat-nien-095', 'PAT-NIEN',
 'Najczęstszą białaczką wieku dziecięcego (ok. 80%) jest:',
 '[
     {"id":"a","text":"ostra białaczka limfoblastyczna (ALL)"},
     {"id":"b","text":"ostra białaczka szpikowa (AML)"},
     {"id":"c","text":"przewlekła białaczka limfatyczna (CLL)"},
     {"id":"d","text":"przewlekła białaczka szpikowa (CML)"},
     {"id":"e","text":"białaczka włochatokomórkowa"}
   ]'::jsonb,
 'a',
 $E$Najczęstszą białaczką wieku dziecięcego (ok. 80%) jest **ostra białaczka limfoblastyczna (ALL)** – T- lub B-komórkowa, dotycząca dzieci i młodych dorosłych. Może przebiegać jako chłoniak limfoblastyczny (częściej z limfocytów T, w śródpiersiu, u młodych chłopców). AML dotyczy głównie dorosłych, a przewlekłe białaczki – osób starszych. Wiek jest ważną wskazówką różnicującą.$E$,
 NULL, NULL, 'gen-2026-1', '41'),

('pat-nien-096', 'PAT-NIEN',
 '„Przerwa białaczkowa” (hiatus leucaemicus) charakterystyczna dla ostrej białaczki to:',
 '[
     {"id":"a","text":"obecność licznych blastów i form dojrzałych przy braku postaci pośrednich"},
     {"id":"b","text":"całkowity brak leukocytów we krwi obwodowej"},
     {"id":"c","text":"obecność wyłącznie dojrzałych granulocytów bez blastów"},
     {"id":"d","text":"równomierna obecność wszystkich stadiów dojrzewania komórek"},
     {"id":"e","text":"obecność komórek sygnetowatych w rozmazie krwi"}
   ]'::jsonb,
 'a',
 $E$„Przerwa białaczkowa” to **obecność licznych blastów oraz postaci dojrzałych przy braku form pośrednich** w rozmazie krwi. Odzwierciedla utratę zdolności komórek nowotworowych do prawidłowego różnicowania w ostrej białaczce – powstają „blasty”, a brakuje stadiów przejściowych. Różni się to od przewlekłej białaczki szpikowej, gdzie obecne są wszystkie stadia dojrzewania. To ważna cecha rozmazu w białaczkach ostrych.$E$,
 NULL, NULL, 'gen-2026-1', '42'),

('pat-nien-097', 'PAT-NIEN',
 'Z przewlekłą białaczką szpikową (CML) charakterystycznie wiąże się:',
 '[
     {"id":"a","text":"chromosom Philadelphia (translokacja 9;22) z genem fuzyjnym BCR-ABL"},
     {"id":"b","text":"delecja genu RB1 na chromosomie 13"},
     {"id":"c","text":"mutacja genu BRCA1"},
     {"id":"d","text":"trisomia chromosomu 21"},
     {"id":"e","text":"mutacja genu APC"}
   ]'::jsonb,
 'a',
 $E$Z przewlekłą białaczką szpikową charakterystycznie (choć nieswoiście) wiąże się **chromosom Philadelphia – wzajemna translokacja między chromosomami 9 i 22 – z powstaniem genu fuzyjnego BCR-ABL**. CML to zespół mieloproliferacyjny ze znacznym powiększeniem śledziony i leukocytozą z dominacją neutrofili i mielocytów. Z czasem może dojść do przełomu blastycznego. BCR-ABL jest celem terapii celowanej.$E$,
 NULL, NULL, 'gen-2026-1', '43'),

('pat-nien-098', 'PAT-NIEN',
 'Przewlekła białaczka limfatyczna (CLL) jest rozrostem:',
 '[
     {"id":"a","text":"małych limfocytów B, któremu często towarzyszy hipogammaglobulinemia i skłonność do infekcji"},
     {"id":"b","text":"niedojrzałych mieloblastów z przewagą linii granulocytarnej"},
     {"id":"c","text":"komórek plazmatycznych produkujących białko monoklonalne"},
     {"id":"d","text":"prekursorów erytrocytów z nadprodukcją krwinek czerwonych"},
     {"id":"e","text":"megakariocytów z nadprodukcją płytek krwi"}
   ]'::jsonb,
 'a',
 $E$Przewlekła białaczka limfatyczna to rozrost **małych limfocytów B** (z zajęciem szpiku, krwi, węzłów i narządów), któremu często towarzyszy **hipogammaglobulinemia ze skłonnością do infekcji bakteryjnych**. Ta sama choroba bez zajęcia krwi to chłoniak z małych limfocytów (SLL). Dotyczy osób po 50. roku życia i może transformować w chłoniaka rozlanego z dużych komórek B. Rozrost linii granulocytarnej cechuje natomiast CML.$E$,
 NULL, NULL, 'gen-2026-1', '44'),

('pat-nien-099', 'PAT-NIEN',
 'Czym różni się naciek białaczki limfatycznej od szpikowej w obrazie mikroskopowym (np. w wątrobie)?',
 '[
     {"id":"a","text":"limfatyczna daje komórki monomorficzne wielkości limfocytu ze skłonnością do grupowania, a szpikowa komórki polimorficzne, rozsiane"},
     {"id":"b","text":"limfatyczna daje komórki polimorficzne i rozsiane, a szpikowa monomorficzne i zgrupowane"},
     {"id":"c","text":"oba nacieki zbudowane są wyłącznie z komórek tłuszczowych"},
     {"id":"d","text":"oba nacieki są identyczne i nie do odróżnienia"},
     {"id":"e","text":"oba nacieki tworzą wyłącznie struktury gruczołowe"}
   ]'::jsonb,
 'a',
 $E$Naciek **białaczki limfatycznej** tworzą **komórki monomorficzne, wielkości zbliżonej do limfocytu, ze skłonnością do ogniskowego grupowania się**, natomiast naciek **białaczki szpikowej** – **komórki polimorficzne, o wysokim stosunku jądrowo-cytoplazmatycznym, rozsiane**. Ta różnica w monomorfizmie i sposobie rozmieszczenia pomaga je rozróżnić w preparacie (np. nacieku w wątrobie). Stanowi praktyczne kryterium mikroskopowe.$E$,
 NULL, NULL, 'gen-2026-1', '45');

-- PRZELICZ LICZNIK PAT-NIEN (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NIEN' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
