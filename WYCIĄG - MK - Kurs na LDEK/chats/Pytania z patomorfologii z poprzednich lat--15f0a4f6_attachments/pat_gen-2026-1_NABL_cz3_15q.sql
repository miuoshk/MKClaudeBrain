-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NABL (Nowotwory nabłonkowe)
-- CZĘŚĆ 3/3 — 15 nowych pytań (pat-nabl-083 … pat-nabl-097)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VI+VII.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (31-45, kontynuacja cz.1-2).
-- NUMERACJA ID kontynuuje po cz.2 (max 082) → start 083.
-- Materiał: rak inwazyjny piersi (LCIS/DCIS, BRCA, postać zapalna), rak brodawkowaty tarczycy
--   (matowe szkło, oczy sierotki Marysi, ciałka piaszczakowate), rak wątrobowokomórkowy
--   (marskość/HBV, ciałka Mallory'ego), rakowiak (APUD, zespół rakowiaka), gruczolakorak śluzowy.
-- TYP: opcje zbiorcze (090, 093) + dystraktory o jeden niuans (LCIS/DCIS, sygnetowate).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- DOMKNIĘCIE DZIAŁU PAT-NABL.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nabl-083', 'PAT-NABL',
 'Najczęstszym typem histopatologicznym raka inwazyjnego piersi (do 80% przypadków) jest:',
 '[
     {"id":"a","text":"rak rdzeniasty"},
     {"id":"b","text":"rak przewodowy (NST, niesklasyfikowany inaczej)"},
     {"id":"c","text":"rak zrazikowy"},
     {"id":"d","text":"rak cewkowy"},
     {"id":"e","text":"rak śluzowy (koloidowy)"}
   ]'::jsonb,
 'b',
 $E$Najczęstszym typem jest **rak przewodowy, niesklasyfikowany inaczej (NST/NOS)** – stanowi do 80% przypadków. Rak zrazikowy obejmuje do 20% chorych, a podtypy cewkowy, rdzeniasty czy śluzowy są rzadkie. Podtypy specyficzne rokują zwykle lepiej niż „zwykły” rak przewodowy. To rozróżnienie ma znaczenie dla rokowania i leczenia.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-nabl-084', 'PAT-NABL',
 'Czym różni się LCIS (rak zrazikowy in situ) od DCIS (rak przewodowy in situ) piersi?',
 '[
     {"id":"a","text":"LCIS jest często obustronny i wieloogniskowy oraz nie tworzy guza, a DCIS jest częściej jednostronny i daje zwapnienia widoczne w mammografii"},
     {"id":"b","text":"LCIS jest jednostronny ze zwapnieniami, a DCIS obustronny bez zwapnień"},
     {"id":"c","text":"oba zawsze przekraczają błonę podstawną i naciekają podścielisko"},
     {"id":"d","text":"LCIS tworzy duży lity guz, a DCIS nigdy nie jest wykrywany radiologicznie"},
     {"id":"e","text":"oba są łagodnymi zmianami niezwiązanymi z ryzykiem raka"}
   ]'::jsonb,
 'a',
 $E$**LCIS** (rak zrazikowy in situ) jest **często obustronny i wieloogniskowy oraz nie tworzy guza**, przez co bywa wykrywany przypadkowo. **DCIS** (rak przewodowy in situ) jest **częściej jednostronny i daje mikrozwapnienia widoczne w mammografii**. Oba są zmianami in situ (nieprzekraczającymi błony podstawnej) i stanowią zmiany prekursorowe raka inwazyjnego. Kluczowy niuans to obustronność/brak guza vs zwapnienia widoczne radiologicznie.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-nabl-085', 'PAT-NABL',
 'Rodzinne przypadki raka piersi (5–10%) najczęściej wiążą się z mutacjami genów:',
 '[
     {"id":"a","text":"APC i KRAS"},
     {"id":"b","text":"RET i VHL"},
     {"id":"c","text":"BRCA1 i BRCA2"},
     {"id":"d","text":"CFTR i HFE"},
     {"id":"e","text":"FMR1 i HTT"}
   ]'::jsonb,
 'c',
 $E$Rodzinne przypadki raka piersi (5–10% wszystkich) najczęściej wiążą się z mutacjami genów **BRCA1 i BRCA2**. Ryzyko zwiększają też zespoły Cowdena i Li-Fraumeni oraz nadekspresja HER2 i mutacje MYC, RAS, RB1, TP53. Geny APC, RET czy VHL wiążą się z innymi nowotworami (jelito, tarczyca rdzeniasta, nerka). BRCA są kluczowe w poradnictwie genetycznym.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-nabl-086', 'PAT-NABL',
 'Objaw „skórki pomarańczy” (peau d’orange) w raku piersi jest skutkiem:',
 '[
     {"id":"a","text":"rogowacenia naskórka nad guzem"},
     {"id":"b","text":"obrzęku limfatycznego skóry przy zajęciu naczyń chłonnych"},
     {"id":"c","text":"masywnego krwawienia podskórnego"},
     {"id":"d","text":"zaniku tkanki tłuszczowej podskórnej"},
     {"id":"e","text":"przerostu gruczołów łojowych skóry piersi"}
   ]'::jsonb,
 'b',
 $E$Objaw „skórki pomarańczy” wynika z **obrzęku limfatycznego skóry przy zajęciu naczyń chłonnych** – skóra jest pociągana w miejscach mieszków włosowych, co daje charakterystyczny wygląd. Towarzyszy zwykle zaawansowanej chorobie z naciekaniem dróg chłonnych. Jest cechą niekorzystną rokowniczo i wiąże się z postacią zapalną raka piersi.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-nabl-087', 'PAT-NABL',
 'Postać zapalna raka piersi charakteryzuje się:',
 '[
     {"id":"a","text":"twardym, dobrze odgraniczonym guzkiem bez zmian skórnych"},
     {"id":"b","text":"obrzmieniem i zaczerwienieniem piersi bez wyczuwalnego guza"},
     {"id":"c","text":"łagodnym przebiegiem i bardzo dobrym rokowaniem"},
     {"id":"d","text":"obecnością licznych torbieli wypełnionych mlekiem"},
     {"id":"e","text":"samoistnym ustępowaniem bez leczenia"}
   ]'::jsonb,
 'b',
 $E$Postać zapalna raka piersi objawia się **obrzmieniem i zaczerwienieniem piersi bez wyczuwalnego guza** – obraz przypomina zapalenie, lecz wynika z masywnego zajęcia naczyń chłonnych skóry przez komórki nowotworowe. Wiąże się z agresywnym przebiegiem i złym rokowaniem. Brak typowego guza może opóźniać rozpoznanie, dlatego wymaga czujności.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-nabl-088', 'PAT-NABL',
 'Najczęstszą lokalizacją raka piersi jest:',
 '[
     {"id":"a","text":"kwadrant górny zewnętrzny (ok. 50% przypadków)"},
     {"id":"b","text":"kwadrant dolny wewnętrzny"},
     {"id":"c","text":"kwadrant dolny zewnętrzny"},
     {"id":"d","text":"okolica fałdu podsutkowego"},
     {"id":"e","text":"wyłącznie brodawka sutkowa"}
   ]'::jsonb,
 'a',
 $E$Najczęstszą lokalizacją raka piersi jest **kwadrant górny zewnętrzny – około 50% przypadków**; część centralna stanowi ok. 20%, a pozostałe kwadranty po ok. 10%. Wynika to z największej masy tkanki gruczołowej w tym obszarze (ogon Spence'a kierujący się ku pasze). Lokalizacja ma znaczenie dla badania palpacyjnego i dróg przerzutowania do węzłów pachowych.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-nabl-089', 'PAT-NABL',
 'Rak piersi drogą krwionośną przerzutuje przede wszystkim do:',
 '[
     {"id":"a","text":"kości (a także płuc, opłucnej i jajników)"},
     {"id":"b","text":"wyłącznie do śledziony"},
     {"id":"c","text":"wyłącznie do trzustki"},
     {"id":"d","text":"przede wszystkim do mięśni szkieletowych"},
     {"id":"e","text":"wyłącznie do tarczycy"}
   ]'::jsonb,
 'a',
 $E$Drogą krwionośną rak piersi przerzutuje przede wszystkim do **kości**, a także do płuc, opłucnej oraz jajników. Drogą chłonną zajmuje natomiast węzły pachowe (kwadranty zewnętrzne) lub okołomostkowe (kwadranty wewnętrzne), a drugą stację stanowią węzły nadobojczykowe. Przerzuty do kości tłumaczą częste bóle kostne i złamania patologiczne w zaawansowanej chorobie.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-nabl-090', 'PAT-NABL',
 'Które cechy jąder komórkowych są charakterystyczne dla raka brodawkowatego tarczycy?
A. obraz „matowego szkła” (równomiernie rozproszona chromatyna)
B. „oczy sierotki Marysi” (centralne przejaśnienie jądra)
C. podłużne bruzdy jądrowe i wpuklenia cytoplazmy',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy cechy są charakterystyczne dla raka brodawkowatego tarczycy: obraz **„matowego szkła”** (równomiernie rozproszona chromatyna) (A), **„oczy sierotki Marysi”** (centralne przejaśnienie jądra) (B) oraz **podłużne bruzdy jądrowe i wpuklenia cytoplazmy** dające pseudoinkluzje (C). To głównie cechy jądrowe, a nie architektura, decydują o rozpoznaniu tego raka. W połowie przypadków obecne są też ciałka piaszczakowate.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-nabl-091', 'PAT-NABL',
 'Ciałka piaszczakowate (psammoma bodies) obecne w ok. połowie przypadków raka brodawkowatego tarczycy to:',
 '[
     {"id":"a","text":"koncentryczne, blaszkowate zwapnienia"},
     {"id":"b","text":"szkliste eozynochłonne wtręty białkowe w cytoplazmie"},
     {"id":"c","text":"złogi amyloidu w podścielisku"},
     {"id":"d","text":"krople tłuszczu w komórkach nowotworowych"},
     {"id":"e","text":"masy keratyny w centrum gniazd"}
   ]'::jsonb,
 'a',
 $E$Ciałka piaszczakowate to **koncentryczne, blaszkowate (warstwowe) zwapnienia** – w raku brodawkowatym tarczycy stwierdza się je w około połowie przypadków i są rzadkie w innych podtypach raka tarczycy. Bywają też obecne w niektórych rakach jajnika i oponiakach. Szkliste wtręty białkowe (ciałka Mallory'ego) czy masy keratyny (perły rogowe) to cechy zupełnie innych nowotworów.$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-nabl-092', 'PAT-NABL',
 'Najsilniej związanym z rakiem brodawkowatym tarczycy czynnikiem ryzyka jest:',
 '[
     {"id":"a","text":"radioterapia (napromienianie okolicy szyi)"},
     {"id":"b","text":"niedobór jodu w diecie"},
     {"id":"c","text":"przewlekłe palenie tytoniu"},
     {"id":"d","text":"nadmierna podaż jodu"},
     {"id":"e","text":"przewlekłe zapalenie gardła"}
   ]'::jsonb,
 'a',
 $E$Najsilniejszy związek wśród raków tarczycy wykazuje **radioterapia (napromienianie okolicy szyi)** – szczególnie w dzieciństwie. Znaczenie mają też czynniki genetyczne (zespół Cowdena, Gardnera). Scyntygraficznie rak brodawkowaty daje „guzek zimny”, a nie powoduje zaburzeń hormonalnych. Niedobór jodu wiąże się raczej z wolem i rakiem pęcherzykowym, a nie brodawkowatym.$E$,
 NULL, NULL, 'gen-2026-1', '40'),

('pat-nabl-093', 'PAT-NABL',
 'Które z poniższych są czynnikami ryzyka raka wątrobowokomórkowego?
A. marskość wątroby (niezależnie od etiologii)
B. zakażenie wirusem zapalenia wątroby typu B
C. aflatoksyny',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy są czynnikami ryzyka raka wątrobowokomórkowego: **marskość** wątroby niezależnie od etiologii (A), zakażenie **HBV** (B) oraz **aflatoksyny** (C). Do listy należą też WZW C, niedobór α-1-antytrypsyny i polichlorek winylu. Geograficzny rozkład zachorowań ściśle wiąże się z rozpowszechnieniem zakażeń HBV. Marskość jest najważniejszym podłożem w krajach o niskim ryzyku.$E$,
 NULL, NULL, 'gen-2026-1', '41'),

('pat-nabl-094', 'PAT-NABL',
 'Ciałka Mallory’ego, które mogą występować w raku wątrobowokomórkowym, to:',
 '[
     {"id":"a","text":"koncentryczne blaszkowate zwapnienia podścieliska"},
     {"id":"b","text":"szkliste, eozynochłonne wtręty cytoplazmatyczne hepatocytów"},
     {"id":"c","text":"złogi hemosyderyny w komórkach Browicza-Kupffera"},
     {"id":"d","text":"jeziora śluzu z komórkami sygnetowatymi"},
     {"id":"e","text":"ziarniniaki z komórek nabłonkowatych"}
   ]'::jsonb,
 'b',
 $E$Ciałka Mallory'ego to **szkliste, eozynochłonne wtręty cytoplazmatyczne** w hepatocytach (skupiska nieprawidłowych białek cytoszkieletu). W dobrze zróżnicowanym raku wątrobowokomórkowym komórki tworzą pogrubiałe beleczki (2–3 warstwy) poprzedzielane sinusoidami i mogą zawierać też złogi α-1-antytrypsyny czy żółci. Ciałka Mallory'ego widuje się również w alkoholowej chorobie wątroby.$E$,
 NULL, NULL, 'gen-2026-1', '42'),

('pat-nabl-095', 'PAT-NABL',
 'Rakowiak (carcinoid) to nowotwór neuroendokrynny, który najczęściej lokalizuje się w:',
 '[
     {"id":"a","text":"wyrostku robaczkowym"},
     {"id":"b","text":"przełyku"},
     {"id":"c","text":"ślince przyusznej"},
     {"id":"d","text":"tarczycy"},
     {"id":"e","text":"nadnerczu"}
   ]'::jsonb,
 'a',
 $E$Rakowiak najczęściej lokalizuje się w **wyrostku robaczkowym** (ok. 35% przypadków), następnie w jelicie cienkim (25%), płucach i oskrzelach oraz żołądku. Wywodzi się z komórek neuroendokrynnych układu APUD i ma potencjalną złośliwość (w nowej terminologii NEN/NET G1–G3). Bywa elementem zespołu mnogiej gruczolakowatości wewnątrzwydzielniczej MEN1.$E$,
 NULL, NULL, 'gen-2026-1', '43'),

('pat-nabl-096', 'PAT-NABL',
 'Zespół rakowiaka, wywołany substancjami hormonalnie czynnymi, objawia się m.in.:',
 '[
     {"id":"a","text":"napadowym rumieńcem, biegunką, objawami astmatycznymi i włóknieniem wsierdzia"},
     {"id":"b","text":"przewlekłym zaparciem, bladością skóry i nadciśnieniem złośliwym"},
     {"id":"c","text":"wielomoczem, wzmożonym pragnieniem i odwodnieniem"},
     {"id":"d","text":"bólami kostnymi, hiperkalcemią i kamicą nerkową"},
     {"id":"e","text":"żółtaczką, świądem skóry i odbarwieniem stolca"}
   ]'::jsonb,
 'a',
 $E$Zespół rakowiaka objawia się m.in. **napadowym rumieńcem (objawy naczynioruchowe), biegunką, objawami astmatycznymi oraz włóknieniem wsierdzia** – prawej komory w rakowiaku obwodowym, lewej w rakowiaku płuca. Wynika z wydzielania substancji wazoaktywnych (m.in. serotoniny). Pełen zespół pojawia się zwykle przy przerzutach do wątroby, gdy mediatory omijają jej metabolizm.$E$,
 NULL, NULL, 'gen-2026-1', '44'),

('pat-nabl-097', 'PAT-NABL',
 'Charakterystyczną komórką gruczolakoraka śluzowego (galaretowatego) jest komórka sygnetowata, czyli komórka, w której:',
 '[
     {"id":"a","text":"obfity śluz wypełnia cytoplazmę i spycha jądro na obwód komórki"},
     {"id":"b","text":"jądro leży centralnie, a cytoplazma jest skąpa i ciemna"},
     {"id":"c","text":"cytoplazma wypełniona jest ziarnami melaniny"},
     {"id":"d","text":"obecne są liczne wakuole tłuszczowe rozpychające jądro"},
     {"id":"e","text":"jądro jest wielopłatowe, a cytoplazma kwasochłonna"}
   ]'::jsonb,
 'a',
 $E$**Komórka sygnetowata** to komórka, w której **obfity śluz wypełnia cytoplazmę i spycha jądro na obwód**, nadając jej wygląd „sygnetu”. Jest charakterystyczna dla gruczolakoraka śluzowego (galaretowatego), w którym komórki nowotworowe „pływają” w jeziorach śluzu. Wakuole tłuszczowe (komórki jasne) czy ziarna melaniny (czerniak) to cechy zupełnie innych nowotworów. Śluz jest tu kluczem rozpoznania.$E$,
 NULL, NULL, 'gen-2026-1', '45');

-- PRZELICZ LICZNIK PAT-NABL (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NABL' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
