-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-ZAP (Zapalenia)
-- CZĘŚĆ 2/3 — 17 nowych pytań (pat-zap-066 … pat-zap-082)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. X-XII (Chrabańska) — zapalenia narządowe.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (18-34, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 065) → start 066.
-- Świeże pole: płatowe zap. płuc (4 stadia), odoskrzelowe, WŁÓKNIKOWE ZAP. OSIERDZIA (serce kosmate –
--   zero w bazie), ASPERGILOZA (zero), zap. nerek (kłębuszkowe/śródmiąższowe-odmiedniczkowe), marskość.
-- TYP: opcja zbiorcza (074) + dystraktory o jeden niuans (zwątrobienie czerwone/szare, płatowe/odoskrzelowe,
--   aspergiloza inwazyjna/alergiczna, drobno/wielkoguzkowa).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-zap-066', 'PAT-ZAP',
 'Najbardziej charakterystyczną cechą włóknikowego, płatowego zapalenia płuc jest:',
 '[
     {"id":"a","text":"jednoczasowość i jednakowość zmian w całym zajętym fragmencie płuca"},
     {"id":"b","text":"wieloogniskowość i różnoczasowość zmian"},
     {"id":"c","text":"zajęcie wyłącznie przegród międzypęcherzykowych"},
     {"id":"d","text":"całkowity brak wysięku w pęcherzykach"},
     {"id":"e","text":"obecność ziarniniaków z martwicą serowatą"}
   ]'::jsonb,
 'a',
 $E$Cechą charakterystyczną płatowego zapalenia płuc jest **jednoczasowość i jednakowość zmian w całym zajętym fragmencie płuca** – cały płat (lub segment) przechodzi przez te same fazy równocześnie. Odróżnia to płatowe zapalenie od odoskrzelowego, które jest wieloogniskowe i różnoczasowe. Za ponad 90% przypadków odpowiada Streptococcus pneumoniae. Jednoczasowość zmian jest kluczem różnicowania.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-zap-067', 'PAT-ZAP',
 'Pierwszym stadium płatowego zapalenia płuc jest stadium nawału (przekrwienia), w którym płat płuca jest:',
 '[
     {"id":"a","text":"ciężki, wiśniowoczerwony, mokry i niepowietrzny, broczący pienistym płynem"},
     {"id":"b","text":"szary, suchy, twardy i drobnoziarnisty na przekroju"},
     {"id":"c","text":"miękki, kruchy, sączący mętny żółtoróżowy płyn"},
     {"id":"d","text":"blady, powietrzny i niezmieniony makroskopowo"},
     {"id":"e","text":"czarny i całkowicie zwłókniały"}
   ]'::jsonb,
 'a',
 $E$W stadium nawału (przekrwienia) – trwającym od kilku do kilkunastu godzin – płat płuca jest **ciężki, ciastowaty, wiśniowoczerwony, mokry i niepowietrzny, a po przekrojeniu broczy pienistym płynem**. Mikroskopowo dominuje przekrwienie naczyń i płyn surowiczy z bakteriami w pęcherzykach. Klinicznie pojawia się wysoka gorączka i trzeszczenia. To faza początkowego przekrwienia, przed zwątrobieniem.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-zap-068', 'PAT-ZAP',
 'W stadium zwątrobienia czerwonego płatowego zapalenia płuc wysięk w pęcherzykach składa się głównie z:',
 '[
     {"id":"a","text":"erytrocytów z domieszką neutrofili i włóknika"},
     {"id":"b","text":"wyłącznie płynu surowiczego bez komórek"},
     {"id":"c","text":"komórek nabłonkowatych i olbrzymich Langhansa"},
     {"id":"d","text":"złogów amyloidu"},
     {"id":"e","text":"dojrzałych adipocytów"}
   ]'::jsonb,
 'a',
 $E$W stadium zwątrobienia czerwonego pęcherzyki są wypełnione wysiękiem złożonym głównie z **erytrocytów z domieszką neutrofili i włóknika** – stąd czerwona barwa i wątrobopodobna konsystencja płata. Na opłucnej pojawia się wysięk włóknikowy. W kolejnym stadium (zwątrobienie szare) erytrocyty ulegają lizie, a dominują neutrofile i włóknik. Skład wysięku odróżnia obie fazy zwątrobienia.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-zap-069', 'PAT-ZAP',
 'Czym różni się stadium zwątrobienia szarego od czerwonego w płatowym zapaleniu płuc?',
 '[
     {"id":"a","text":"w szarym dochodzi do lizy erytrocytów, a wysięk tworzą głównie neutrofile i włóknik, przez co płuco jest szare i niedokrwione"},
     {"id":"b","text":"w szarym pęcherzyki wypełniają się świeżymi erytrocytami, a płuco jest jaskrawoczerwone"},
     {"id":"c","text":"szare jest pierwszym stadium, a czerwone ostatnim"},
     {"id":"d","text":"oba stadia są makroskopowo i mikroskopowo identyczne"},
     {"id":"e","text":"w szarym pęcherzyki są całkowicie puste i powietrzne"}
   ]'::jsonb,
 'a',
 $E$W stadium zwątrobienia szarego **dochodzi do lizy erytrocytów, a wysięk tworzą głównie neutrofile, makrofagi i włóknik**, przez co płuco staje się **szare, suche i twarde** (niedokrwienie wskutek ucisku przegród). Jest to szczyt choroby i typowa faza zapalenia włóknikowego. W stadium czerwonym dominują natomiast erytrocyty, a płuco jest czerwone. Liza krwinek i zmiana barwy odróżniają te fazy.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-zap-070', 'PAT-ZAP',
 'Prawidłowa kolejność stadiów płatowego zapalenia płuc to:',
 '[
     {"id":"a","text":"nawał → zwątrobienie czerwone → zwątrobienie szare → rozejście"},
     {"id":"b","text":"rozejście → zwątrobienie szare → zwątrobienie czerwone → nawał"},
     {"id":"c","text":"zwątrobienie szare → nawał → rozejście → zwątrobienie czerwone"},
     {"id":"d","text":"nawał → rozejście → zwątrobienie czerwone → zwątrobienie szare"},
     {"id":"e","text":"zwątrobienie czerwone → nawał → zwątrobienie szare → rozejście"}
   ]'::jsonb,
 'a',
 $E$Prawidłowa kolejność to **nawał (przekrwienie) → zwątrobienie czerwone → zwątrobienie szare → rozejście (zwątrobienie żółte)**. Przekrwienie poprzedza wypełnienie pęcherzyków erytrocytami, następnie ich lizę i przewagę neutrofili z włóknikiem, a na końcu enzymatyczne trawienie i resorpcję wysięku. Sekwencja odzwierciedla narastanie i ustępowanie wysięku włóknikowego. Znajomość kolejności jest typowym pytaniem egzaminacyjnym.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-zap-071', 'PAT-ZAP',
 'Odoskrzelowe zapalenie płuc (bronchopneumonia), w odróżnieniu od płatowego, cechuje się:',
 '[
     {"id":"a","text":"wieloogniskowością i różnoczasowością zmian, często w kilku płatach"},
     {"id":"b","text":"jednoczasowym zajęciem całego płata jednakowymi zmianami"},
     {"id":"c","text":"wyłącznym zajęciem opłucnej bez miąższu płuca"},
     {"id":"d","text":"obecnością wyłącznie ziarniniaków gruźliczych"},
     {"id":"e","text":"całkowitym brakiem komórek zapalnych"}
   ]'::jsonb,
 'a',
 $E$Odoskrzelowe zapalenie płuc cechuje **wieloogniskowość i różnoczasowość zmian**, zwykle w więcej niż jednym płacie – ogniska różnej wielkości mają różny typ wysięku (najczęściej nieżytowy). Wynika to ze wstępnego zapalenia oskrzeli i oskrzelików rozszerzającego się na pęcherzyki. Płatowe zapalenie jest natomiast jednoczasowe i jednakowe w całym płacie. Różnoczasowość objawia się zmiennym obrazem osłuchowym.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-zap-072', 'PAT-ZAP',
 'Odoskrzelowe zapalenie płuc:',
 '[
     {"id":"a","text":"jest najczęstszym typem zapalenia płuc i często powikłaniem zapalenia oskrzeli lub zachłyśnięcia"},
     {"id":"b","text":"występuje wyłącznie u młodych, zdrowych dorosłych"},
     {"id":"c","text":"jest zawsze wywołane przez prątki gruźlicy"},
     {"id":"d","text":"nigdy nie dotyczy małych dzieci ani osób starszych"},
     {"id":"e","text":"jest postacią zapalenia ziarniniakowego"}
   ]'::jsonb,
 'a',
 $E$Odoskrzelowe zapalenie płuc **jest najczęstszym typem zapalenia płuc** (klinicznie i sekcyjnie) i często powstaje jako **powikłanie ropnego zapalenia oskrzeli i oskrzelików lub z zachłyśnięcia**. Czynnikami są paciorkowce i gronkowce ropotwórcze, meningokoki, pałeczki jelitowe. Szczególnie dotyczy małych dzieci i osób starszych z obniżoną odpornością. Jest to zapalenie wysiękowe, nie ziarniniakowe.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-zap-073', 'PAT-ZAP',
 'Makroskopowy obraz „serca kosmatego” (cor villosum, „bread and butter”) jest typowy dla:',
 '[
     {"id":"a","text":"włóknikowego zapalenia osierdzia"},
     {"id":"b","text":"zawału mięśnia sercowego bez zapalenia"},
     {"id":"c","text":"zwyrodnienia tłuszczowego mięśnia sercowego"},
     {"id":"d","text":"miażdżycy tętnic wieńcowych"},
     {"id":"e","text":"amyloidozy serca"}
   ]'::jsonb,
 'a',
 $E$Obraz „serca kosmatego” (cor villosum, „bread and butter” pericarditis) jest typowy dla **włóknikowego zapalenia osierdzia** – wysięk włóknikowy na nasierdziu i wewnętrznej powierzchni worka osierdziowego nadaje im chropowaty, kosmaty i nieregularny wygląd. Powstaje on, gdy dwie pokryte włóknikiem powierzchnie ocierają się o siebie. Klinicznie towarzyszy temu tarcie osierdziowe. To klasyczny makroskopowy obraz tej jednostki.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-zap-074', 'PAT-ZAP',
 'Które stwierdzenia o włóknikowym zapaleniu osierdzia są PRAWDZIWE?
A. jest najczęstszą postacią zapalenia osierdzia
B. może powstać we wczesnej fazie zawału serca lub jako składowa zespołu Dresslera
C. bywa częstym powikłaniem mocznicy i zabiegów kardiochirurgicznych',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie stwierdzenia są prawdziwe: włóknikowe zapalenie osierdzia jest **najczęstszą postacią** zapalenia osierdzia (A), powstaje we **wczesnej fazie zawału serca lub jako składowa zespołu Dresslera** (B) i bywa **częstym powikłaniem mocznicy oraz zabiegów kardiochirurgicznych** (C). Mocznica jest najczęstszą chorobą układową wywołującą zapalenie osierdzia. To zapalenie wysiękowe z dominacją wysięku włóknikowego.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-zap-075', 'PAT-ZAP',
 'Groźnym powikłaniem zapalenia osierdzia, pojawiającym się przy szybkim narastaniu objętości płynu w worku osierdziowym, jest:',
 '[
     {"id":"a","text":"tamponada serca"},
     {"id":"b","text":"kamica żółciowa"},
     {"id":"c","text":"rozedma płuc"},
     {"id":"d","text":"wrzód trawienny żołądka"},
     {"id":"e","text":"kamica nerkowa"}
   ]'::jsonb,
 'a',
 $E$Przy szybkim narastaniu objętości płynu w worku osierdziowym pojawiają się objawy zagrażającej **tamponady serca** – płyn ogranicza rozkurczowe napełnianie komór, co upośledza rzut serca. Jest to stan bezpośredniego zagrożenia życia wymagający pilnego odbarczenia (perikardiocenteza). Powikłanie to wynika z ograniczonej rozciągliwości worka osierdziowego. Tempo narastania płynu jest tu ważniejsze niż jego objętość.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-zap-076', 'PAT-ZAP',
 'Kropidlakowe zapalenie płuc (aspergiloza) jest najczęściej wywoływane przez:',
 '[
     {"id":"a","text":"grzyba Aspergillus fumigatus, zwłaszcza w stanach obniżonej odporności"},
     {"id":"b","text":"prątki gruźlicy"},
     {"id":"c","text":"dwoinki zapalenia płuc"},
     {"id":"d","text":"wirus grypy"},
     {"id":"e","text":"pierwotniaki z rodzaju Toxoplasma"}
   ]'::jsonb,
 'a',
 $E$Aspergiloza jest najczęściej wywoływana przez **grzyba Aspergillus fumigatus**, który w normalnych warunkach jest saprofitem, a ujawnia patogenność **w stanach obniżonej odporności** (immunosupresja, choroby nowotworowe, długa antybiotykoterapia). Do zakażenia dochodzi drogą wziewną, stąd zmiany lokalizują się głównie w układzie oddechowym. Kropidlak rozmnaża się zarodnikami przenoszonymi z wiatrem.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-zap-077', 'PAT-ZAP',
 'Inwazyjna postać aspergilozy charakteryzuje się tym, że grzyb:',
 '[
     {"id":"a","text":"nacieka ściany naczyń krwionośnych, prowadząc do zawałów i zmian krwotocznych (obraz „tarczy strzelniczej”)"},
     {"id":"b","text":"pozostaje wyłącznie na powierzchni błony śluzowej bez naciekania"},
     {"id":"c","text":"tworzy ziarniniaki z martwicą serowatą"},
     {"id":"d","text":"wywołuje wyłącznie reakcję alergiczną bez zmian tkankowych"},
     {"id":"e","text":"powoduje wyłącznie łagodne przeziębienie"}
   ]'::jsonb,
 'a',
 $E$W postaci inwazyjnej Aspergillus **nacieka ściany naczyń krwionośnych, prowadząc do zakrzepów, zawałów i zmian krwotocznych** – mikroskopowo daje to zapalenie martwiczo-krwotoczne z martwicą w centrum i krwotokami na obwodzie (obraz „tarczy strzelniczej”). Rozwija się u osób z głęboką neutropenią lub w immunosupresji i ułatwia rozsiew hematogenny. Naczyniowy tropizm grzyba jest kluczową cechą tej postaci.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-zap-078', 'PAT-ZAP',
 'Alergiczna aspergiloza oskrzelowo-płucna występuje prawie wyłącznie u chorych na astmę i cechuje się:',
 '[
     {"id":"a","text":"obecnością przeciwciał IgE przeciw kropidlakowi oraz eozynofilią"},
     {"id":"b","text":"głęboką neutropenią i naciekaniem naczyń przez grzyba"},
     {"id":"c","text":"obecnością ziarniniaków gruźliczych z martwicą serowatą"},
     {"id":"d","text":"wytwarzaniem przeciwciał przeciwjądrowych ANA"},
     {"id":"e","text":"całkowitym brakiem komórek zapalnych w oskrzelach"}
   ]'::jsonb,
 'a',
 $E$Alergiczna aspergiloza oskrzelowo-płucna występuje prawie wyłącznie u chorych na astmę i wiąże się z **obecnością przeciwciał IgE przeciw kropidlakowi oraz eozynofilią** – jest skutkiem reakcji nadwrażliwości typu I. Mikroskopowo oskrzela nacieczone są limfocytami, plazmocytami i eozynofilami, a w śluzie widać strzępki grzybni. Naciekanie naczyń jest natomiast cechą postaci inwazyjnej, nie alergicznej.$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-zap-079', 'PAT-ZAP',
 'Zapalenia nerek dzielą się zasadniczo na:',
 '[
     {"id":"a","text":"kłębuszkowe (dotyczące kłębuszków) i śródmiąższowe (dotyczące tkanki śródmiąższowej)"},
     {"id":"b","text":"korowe i rdzeniowe wyłącznie"},
     {"id":"c","text":"surowicze i włóknikowe wyłącznie"},
     {"id":"d","text":"barwnikowe i bezbarwnikowe"},
     {"id":"e","text":"ostre wyłącznie, bez postaci przewlekłych"}
   ]'::jsonb,
 'a',
 $E$Zapalenia nerek dzielą się na **kłębuszkowe (glomerulonephritis)** – zmiany dotyczą kłębuszków nerkowych – oraz **śródmiąższowe** – zmiany dotyczą głównie tkanki śródmiąższowej. Zapalenia śródmiąższowe mogą mieć charakter wstępujący (odmiedniczkowe zapalenie nerek) lub zstępujący drogą krwiopochodną. Ten podział anatomiczny jest punktem wyjścia klasyfikacji zapaleń nerek.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-zap-080', 'PAT-ZAP',
 'Odmiedniczkowe zapalenie nerek jest postacią śródmiąższowego zapalenia nerek o charakterze:',
 '[
     {"id":"a","text":"wstępującym (zakażenie szerzy się z dróg moczowych w górę)"},
     {"id":"b","text":"wyłącznie zstępującym drogą krwiopochodną"},
     {"id":"c","text":"autoimmunologicznym przeciw błonie podstawnej kłębuszka"},
     {"id":"d","text":"nowotworowym wywodzącym się z nabłonka cewek"},
     {"id":"e","text":"zwyrodnieniowym bez udziału drobnoustrojów"}
   ]'::jsonb,
 'a',
 $E$Odmiedniczkowe zapalenie nerek to śródmiąższowe zapalenie o charakterze **wstępującym – zakażenie szerzy się z dolnych dróg moczowych w górę**, do miedniczki i tkanki śródmiąższowej nerki. Alternatywnie zapalenie śródmiąższowe może mieć charakter zstępujący drogą krwiopochodną. Droga wstępująca jest najczęstsza i wiąże się z zakażeniami układu moczowego. Kierunek szerzenia odróżnia te postaci.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-zap-081', 'PAT-ZAP',
 'Głównym czynnikiem odpowiedzialnym za włóknienie w marskości wątroby jest aktywacja:',
 '[
     {"id":"a","text":"komórek okołozatokowych (komórek Ito)"},
     {"id":"b","text":"hepatocytów strefy środkowej zrazika"},
     {"id":"c","text":"komórek Browicza-Kupffera wyłącznie"},
     {"id":"d","text":"nabłonka dróg żółciowych"},
     {"id":"e","text":"komórek śródbłonka żyły wrotnej"}
   ]'::jsonb,
 'a',
 $E$Głównym czynnikiem włóknienia w wątrobie jest aktywacja **komórek okołozatokowych (komórek Ito, gwiaździstych)** – po pobudzeniu przekształcają się one w miofibroblasty produkujące kolagen. Marskość to rozlany proces z włóknieniem i przebudową miąższu w guzki regeneracyjne, będący końcowym stadium przewlekłych chorób wątroby. Przebudowa zaburza przepływ krwi i prowadzi do nadciśnienia wrotnego.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-zap-082', 'PAT-ZAP',
 'Marskość drobnoguzkowa (typowa m.in. dla marskości poalkoholowej) charakteryzuje się guzkami regeneracyjnymi o średnicy:',
 '[
     {"id":"a","text":"do około 3 mm"},
     {"id":"b","text":"zawsze powyżej 5 cm"},
     {"id":"c","text":"kilkunastu centymetrów"},
     {"id":"d","text":"dokładnie 1 cm w każdym przypadku"},
     {"id":"e","text":"niemierzalnej, bo guzki nie powstają"}
   ]'::jsonb,
 'a',
 $E$Marskość drobnoguzkowa charakteryzuje się guzkami regeneracyjnymi o średnicy **do około 3 mm** – jest typowa m.in. dla wczesnej marskości poalkoholowej. Z czasem guzki mogą się powiększać, dając marskość wielkoguzkową (guzki do kilkunastu centymetrów). Powiększone guzki uciskają żyły podzrazikowe, utrudniając przepływ i wywołując nadciśnienie wrotne. Wielkość guzków jest podstawą podziału morfologicznego marskości.$E$,
 NULL, NULL, 'gen-2026-1', '34');

-- PRZELICZ LICZNIK PAT-ZAP (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-ZAP' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
