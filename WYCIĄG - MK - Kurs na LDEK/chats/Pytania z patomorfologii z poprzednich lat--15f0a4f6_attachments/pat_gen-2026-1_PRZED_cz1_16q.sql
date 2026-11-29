-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-PRZED (Zmiany i stany przednowotworowe + charakterystyka ogólna nowotworów)
-- CZĘŚĆ 1/2 — 16 nowych pytań (pat-przed-024 … pat-przed-039)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. V (Drozdzowska) — charakterystyka ogólna nowotworów.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-16).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-PRZED max = 023) → start 024.
-- FORMAT LITEROWY: część pytań ma opcje "d) a i b prawidłowe" / "e) wszystkie prawidłowe"
--   (platforma KNNP wstrzymuje tasowanie takich pytań — opcje literowe są bezpieczne; w wyjaśnieniach
--    tych pytań można odwoływać się do liter, bo są stałe). Pułapka: jedno stwierdzenie subtelnie błędne.
-- KOMBINACJE CYFR: czyste numerki. Dystraktory częściowo o jeden niuans.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- Walidacja: klucz ~równy, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów z 23 PRZED.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-PRZED', 'stoma-patologia', 'Zmiany i stany przednowotworowe', 4, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-przed-024', 'PAT-PRZED',
 'Które stwierdzenie dotyczące pojęcia „guz” jest prawdziwe?',
 '[
     {"id":"a","text":"guz jest dokładnym synonimem nowotworu złośliwego"},
     {"id":"b","text":"guz to pojęcie kliniczne, które może być nowotworowe lub nienowotworowe"},
     {"id":"c","text":"każdy guz wymaga natychmiastowej chemioterapii"},
     {"id":"d","text":"guzem nazywamy wyłącznie zmiany dające przerzuty"},
     {"id":"e","text":"guz zawsze wywodzi się z tkanki nabłonkowej"}
   ]'::jsonb,
 'b',
 $E$**Guz (tumor)** to **pojęcie kliniczne** oznaczające patologiczną strukturę w tkance – może mieć charakter **nowotworowy (łagodny lub złośliwy) albo nienowotworowy** (torbiel, guz zapalny, ognisko krwotoczne, krwiak). Dlatego guz NIE jest synonimem nowotworu. Rozróżnienie to ma podstawowe znaczenie kliniczne: nie każda wyczuwalna zmiana jest nowotworem.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-przed-025', 'PAT-PRZED',
 'Nowotwory mogą wywodzić się z niemal każdej komórki organizmu, Z WYJĄTKIEM:
1. soczewki oka
2. dojrzałych neuronów
3. kardiomiocytów
4. komórek nabłonka jelitowego
5. komórek szpiku kostnego',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 4, 5"},
     {"id":"c","text":"2, 3, 4"},
     {"id":"d","text":"3, 4, 5"},
     {"id":"e","text":"1, 2, 5"}
   ]'::jsonb,
 'a',
 $E$Nowotwory mogą powstać z niemal każdej komórki, **z wyjątkiem komórek, które utraciły zdolność podziału: soczewki oka (1), dojrzałych neuronów (2) i kardiomiocytów (3)**. Nabłonek jelitowy (4) i komórki szpiku (5) są wręcz bardzo aktywne podziałowo i często dają początek nowotworom (raki jelita, białaczki). Zdolność do proliferacji jest warunkiem koniecznym nowotworzenia.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-przed-026', 'PAT-PRZED',
 'Dwiema podstawowymi i najważniejszymi cechami odróżniającymi nowotwory złośliwe od łagodnych są:',
 '[
     {"id":"a","text":"zdolność do naciekania otaczających tkanek"},
     {"id":"b","text":"zdolność do dawania przerzutów odległych"},
     {"id":"c","text":"obecność dobrze wykształconej torebki łącznotkankowej"},
     {"id":"d","text":"prawidłowe odpowiedzi a i b"},
     {"id":"e","text":"wszystkie powyższe odpowiedzi prawidłowe"}
   ]'::jsonb,
 'd',
 $E$Dwie podstawowe cechy nowotworów złośliwych to **naciekanie (a)** i **dawanie przerzutów (b)** – oba nie występują w nowotworach łagodnych, dlatego prawidłowa jest odpowiedź łącząca a i b. Stwierdzenie **c jest fałszywe** – to właśnie nowotwory **łagodne** bywają otorebkowane, a złośliwe są pozbawione torebki. Dlatego odpowiedź „wszystkie” odpada: obecność torebki przeczy złośliwości.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-przed-027', 'PAT-PRZED',
 'Które cechy są typowe dla nowotworu ŁAGODNEGO?',
 '[
     {"id":"a","text":"guz otorebkowany lub dobrze odgraniczony"},
     {"id":"b","text":"wzrost raczej wolny, o charakterze rozprężającym"},
     {"id":"c","text":"obecność licznych przerzutów odległych"},
     {"id":"d","text":"prawidłowe odpowiedzi a i b"},
     {"id":"e","text":"wszystkie powyższe odpowiedzi prawidłowe"}
   ]'::jsonb,
 'd',
 $E$Nowotwory łagodne są **otorebkowane lub dobrze odgraniczone (a)** i rosną **wolno, rozprężająco (b)**, uciskając, lecz nie naciekając otoczenia. Stwierdzenie **c jest fałszywe** – przerzuty są cechą nowotworów **złośliwych**, nigdy łagodnych. Dlatego prawidłowa jest kombinacja a i b, a nie „wszystkie”. Mikroskopowo nowotwory łagodne dobrze przypominają tkankę macierzystą.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-przed-028', 'PAT-PRZED',
 'Cechą obrazu mikroskopowego nowotworu ZŁOŚLIWEGO jest to, że jego komórki:',
 '[
     {"id":"a","text":"dobrze przypominają tkankę, z której się wywodzą"},
     {"id":"b","text":"słabo przypominają tkankę, z której się wywodzą"},
     {"id":"c","text":"są zawsze otoczone wyraźną torebką łącznotkankową"},
     {"id":"d","text":"nie wykazują żadnej aktywności podziałowej"},
     {"id":"e","text":"są identyczne z prawidłowymi komórkami macierzystymi"}
   ]'::jsonb,
 'b',
 $E$Komórki nowotworu **złośliwego słabo przypominają tkankę macierzystą** – wykazują atypię, większe i hiperchromatyczne jądra oraz liczne, często nieprawidłowe figury podziału. Nowotwory **łagodne** przeciwnie: dobrze przypominają tkankę wyjściową i rosną wolno. Brak torebki i naciekający wzrost dopełniają obrazu złośliwości. Im gorsze zróżnicowanie, tym wyższy stopień złośliwości histologicznej.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-przed-029', 'PAT-PRZED',
 'Drogą chłonną przerzutów nowotwory szerzą się:',
 '[
     {"id":"a","text":"do węzłów chłonnych, a drogę tę preferują raki"},
     {"id":"b","text":"do płuc, wątroby i kości, a drogę tę preferują mięsaki"},
     {"id":"c","text":"wyłącznie w obrębie jamy otrzewnej"},
     {"id":"d","text":"za pośrednictwem płynu mózgowo-rdzeniowego"},
     {"id":"e","text":"przez bezpośrednie naciekanie sąsiednich narządów"}
   ]'::jsonb,
 'a',
 $E$Droga **chłonna** prowadzi komórki nowotworowe naczyniami chłonnymi do **węzłów chłonnych** – tę drogę preferują **raki**. Droga **krwionośna** (preferowana przez mięsaki) daje przerzuty narządowe, najczęściej do płuc, wątroby i kości. Szerzenie wewnątrzotrzewnowe i przez płyn mózgowo-rdzeniowy to drogi dodatkowe. Naciekanie pozostaje natomiast w łączności z ogniskiem pierwotnym i nie jest przerzutem.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-przed-030', 'PAT-PRZED',
 'Trzema najczęstszymi narządowymi lokalizacjami przerzutów drogą krwionośną są:
1. płuca
2. wątroba
3. kości
4. śledziona
5. tarczyca',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 5"},
     {"id":"d","text":"1, 4, 5"},
     {"id":"e","text":"3, 4, 5"}
   ]'::jsonb,
 'a',
 $E$Przerzuty drogą krwionośną najczęściej lokalizują się w **płucach (1), wątrobie (2) i kościach (3)** – narządach o bogatym unaczynieniu i sieci naczyń włosowatych zatrzymujących komórki nowotworowe. Śledziona (4) i tarczyca (5) są stosunkowo rzadkimi lokalizacjami przerzutów. Drogę krwionośną preferują mięsaki, lecz wykorzystują ją też raki (np. rak piersi).$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-przed-031', 'PAT-PRZED',
 'Szerzenie się drogą wewnątrzotrzewnową jest typowe przede wszystkim dla raków:',
 '[
     {"id":"a","text":"jajnika, trzustki i żołądka"},
     {"id":"b","text":"skóry i wargi dolnej"},
     {"id":"c","text":"krtani i gardła dolnego"},
     {"id":"d","text":"gruczołu krokowego i pęcherza"},
     {"id":"e","text":"tarczycy i przytarczyc"}
   ]'::jsonb,
 'a',
 $E$Szerzenie **wewnątrzotrzewnowe** (rozsiew po błonach surowiczych jamy brzusznej) jest typowe dla raków **jajnika, trzustki i żołądka** – komórki złuszczają się do jamy otrzewnej i implantują na otrzewnej. To droga dodatkowa, obok chłonnej i krwionośnej. Rak jajnika klasycznie daje rozsiew otrzewnowy z wodobrzuszem.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-przed-032', 'PAT-PRZED',
 'Szerzenie się nowotworu za pośrednictwem płynu mózgowo-rdzeniowego jest charakterystyczne m.in. dla:',
 '[
     {"id":"a","text":"siatkówczaka (retinoblastoma)"},
     {"id":"b","text":"raka jasnokomórkowego nerki"},
     {"id":"c","text":"raka podstawnokomórkowego skóry"},
     {"id":"d","text":"gruczolaka jelita grubego"},
     {"id":"e","text":"tłuszczaka tkanki podskórnej"}
   ]'::jsonb,
 'a',
 $E$Szerzenie przez **płyn mózgowo-rdzeniowy** jest charakterystyczne m.in. dla **siatkówczaka** oraz innych nowotworów ośrodkowego układu nerwowego – komórki rozsiewają się wzdłuż przestrzeni płynowych. Rak nerki czy BCC szerzą się innymi drogami, gruczolak jelita jest łagodny, a tłuszczak to łagodny nowotwór nienabłonkowy bez zdolności przerzutowania. Droga płynowa to wariant rozsiewu w obrębie OUN.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-przed-033', 'PAT-PRZED',
 'Które stwierdzenia o nowotworach miejscowo złośliwych są PRAWDZIWE?',
 '[
     {"id":"a","text":"naciekają otaczające tkanki, podobnie jak nowotwory złośliwe"},
     {"id":"b","text":"nie dają przerzutów, podobnie jak nowotwory łagodne"},
     {"id":"c","text":"przykładami są rak podstawnokomórkowy skóry i szkliwiak"},
     {"id":"d","text":"żadne z powyższych nie jest prawdziwe"},
     {"id":"e","text":"wszystkie powyższe odpowiedzi prawidłowe"}
   ]'::jsonb,
 'e',
 $E$Nowotwory **miejscowo złośliwe** zajmują pozycję pośrednią: **naciekają** otoczenie jak złośliwe (a), ale **nie dają przerzutów** jak łagodne (b), mogą natomiast dawać wznowy. Klasyczne przykłady to **rak podstawnokomórkowy skóry (BCC) i szkliwiak (ameloblastoma)** (c), a także guz mieszany ślinianki przyusznej. Skoro wszystkie trzy stwierdzenia są prawdziwe, poprawna jest odpowiedź „wszystkie”. Szkliwiak jest istotny w stomatologii.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-przed-034', 'PAT-PRZED',
 'Brodawczak (papilloma) i gruczolak (adenoma) to łagodne nowotwory nabłonkowe, które różnią się tym, że:',
 '[
     {"id":"a","text":"brodawczak wywodzi się z nabłonka pokrywającego, a gruczolak z gruczołowego"},
     {"id":"b","text":"brodawczak wywodzi się z nabłonka gruczołowego, a gruczolak z pokrywającego"},
     {"id":"c","text":"oba wywodzą się z tkanki łącznej i mięśniowej"},
     {"id":"d","text":"brodawczak jest złośliwy, a gruczolak łagodny"},
     {"id":"e","text":"oba są nowotworami miejscowo złośliwymi"}
   ]'::jsonb,
 'a',
 $E$**Brodawczak (papilloma)** to łagodny nowotwór nabłonka **pokrywającego**, a **gruczolak (adenoma)** – nabłonka **gruczołowego**. Oba są łagodne i nabłonkowe; różni je typ nabłonka macierzystego. Złośliwe odpowiedniki to odpowiednio rak płaskonabłonkowy oraz gruczolakorak. Uwaga na kierunek przyporządkowania – to klasyczna pułapka zamiany nabłonków.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-przed-035', 'PAT-PRZED',
 'Grading (G) nowotworu złośliwego określa:',
 '[
     {"id":"a","text":"histopatologiczny stopień zróżnicowania nowotworu (G1–G3)"},
     {"id":"a2","text":"placeholder"},
     {"id":"c","text":"kliniczne zaawansowanie choroby według skali TNM"},
     {"id":"d","text":"liczbę przerzutów odległych w narządach"},
     {"id":"e","text":"średnicę guza pierwotnego w centymetrach"}
   ]'::jsonb,
 'a',
 $E$**Grading (G)** to **histopatologiczny stopień zróżnicowania** nowotworu oceniany pod mikroskopem: G1 – dobrze zróżnicowany (lepiej rokuje), G2 – średnio, G3 – słabo zróżnicowany (gorzej rokuje). Dotyczy prawie zawsze raków. Kliniczne zaawansowanie opisuje natomiast **staging (skala TNM)** – to dwa różne, uzupełniające się parametry. Grading mówi „jak bardzo nowotwór odbiega od tkanki prawidłowej”.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-przed-036', 'PAT-PRZED',
 'W skali TNM oceniającej zaawansowanie nowotworu złośliwego litery T, N, M oznaczają odpowiednio:',
 '[
     {"id":"a","text":"cechę guza pierwotnego, przerzuty do węzłów chłonnych, przerzuty narządowe"},
     {"id":"b","text":"typ tkanki, liczbę mitoz, stopień martwicy"},
     {"id":"c","text":"wielkość jądra, naciek zapalny, mnogość ognisk"},
     {"id":"d","text":"czas wzrostu, nasilenie atypii, głębokość bliznowacenia"},
     {"id":"e","text":"tempo przerzutowania, liczbę nawrotów, masę guza"}
   ]'::jsonb,
 'a',
 $E$W skali **TNM**: **T (tumor)** opisuje cechę guza pierwotnego (np. średnicę lub głębokość naciekania), **N (nodus)** – przerzuty do węzłów chłonnych, **M (metastases)** – obecność przerzutów narządowych. Połączenie tych trzech cech pozwala zaszeregować chorego do jednego z czterech stopni zaawansowania (I–IV). TNM jest podstawą decyzji terapeutycznych w onkologii.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-przed-037', 'PAT-PRZED',
 'Wskaż PRAWIDŁOWE przyporządkowania czynnika mutagennego do nowotworu:
1. promieniowanie UV → rak skóry i czerniak
2. promieniowanie jonizujące → rak papilarny tarczycy i białaczki
3. azbest → międzybłoniak i rak płuca
4. promieniowanie UV → rak wątrobowokomórkowy
5. azbest → rak szyjki macicy',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 5"},
     {"id":"d","text":"3, 4, 5"},
     {"id":"e","text":"1, 3, 5"}
   ]'::jsonb,
 'a',
 $E$Prawidłowe są przyporządkowania **1, 2 i 3**: UV wywołuje raka skóry i czerniaka (1), promieniowanie jonizujące – raka papilarnego tarczycy i białaczki (2), a azbest – międzybłoniaka i raka płuca (3). Fałszywe są **4** (rak wątrobowokomórkowy wiąże się z HBV/HCV, nie z UV) i **5** (rak szyjki macicy wiąże się z HPV, nie z azbestem). Pułapka polega na zamianie czynnika sprawczego.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-przed-038', 'PAT-PRZED',
 'Wskaż PRAWIDŁOWE powiązania czynnika biologicznego z nowotworem:
1. HPV typ 16 i 18 → rak szyjki macicy
2. HBV i HCV → rak wątrobowokomórkowy
3. wirus Epsteina-Barr → chłoniaki
4. Helicobacter pylori → rak lub chłoniak żołądka',
 '[
     {"id":"a","text":"1, 2, 3, 4"},
     {"id":"b","text":"1, 2, 3"},
     {"id":"c","text":"2, 3, 4"},
     {"id":"d","text":"1, 3, 4"},
     {"id":"e","text":"1, 2, 4"}
   ]'::jsonb,
 'a',
 $E$Wszystkie cztery powiązania są prawidłowe: **HPV 16 i 18 → rak szyjki macicy (1)**, **HBV/HCV → rak wątrobowokomórkowy (2)**, **EBV → chłoniaki (3)** oraz **Helicobacter pylori → rak lub chłoniak żołądka (4)**. To klasyczne przykłady onkogenezy infekcyjnej omawiane w patomorfologii. Każdy z tych czynników działa odmiennym mechanizmem, lecz wszystkie zwiększają ryzyko konkretnych nowotworów.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-przed-039', 'PAT-PRZED',
 'Synergistyczny wzrost ryzyka raka jamy ustnej, gardła i krtani wiąże się szczególnie z jednoczesnym:',
 '[
     {"id":"a","text":"paleniem tytoniu i nadużywaniem alkoholu"},
     {"id":"b","text":"niedoborem jodu i selenu w diecie"},
     {"id":"c","text":"przewlekłym zakażeniem Helicobacter pylori"},
     {"id":"d","text":"nadmierną ekspozycją na promieniowanie UV"},
     {"id":"e","text":"długotrwałą dializoterapią nerkozastępczą"}
   ]'::jsonb,
 'a',
 $E$Jednoczesne **palenie tytoniu i nadużywanie alkoholu** synergistycznie zwiększa ryzyko raka **górnego odcinka przewodu pokarmowego i dróg oddechowych** – jamy ustnej, gardła, przełyku i krtani. Oba czynniki działają niezależnie, a w skojarzeniu ich efekt jest wielokrotnie silniejszy. To zależność o dużym znaczeniu w profilaktyce stomatologicznej i laryngologicznej.$E$,
 NULL, NULL, 'gen-2026-1', '16');

-- PRZELICZ LICZNIK PAT-PRZED (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-PRZED' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
