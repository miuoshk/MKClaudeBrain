-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NIEN (Nowotwory nienabłonkowe)
-- CZĘŚĆ 1/3 — 15 nowych pytań (pat-nien-055 … pat-nien-069)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VIII+IX (nowotwory mezenchymalne).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-15).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-NIEN max = 054) → start 055.
-- Świeże pole (baza 54q, gł. definicje mięsaków/chłoniaków): CHRZĘSTNIAK (brak w bazie), MIĘŚNIAK
--   GŁADKI/leiomyoma, mikroskopia (tłuszczak, kostniakomięsak-osteoid), zimowiak, mięśniakomięsak.
-- TYP: opcja zbiorcza (061) + dystraktory o jeden niuans (tłuszczak/zimowiak, mięśniak/mięśniakomięsak).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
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

('pat-nien-055', 'PAT-NIEN',
 'Obraz mikroskopowy tłuszczaka (lipoma) przedstawia:',
 '[
     {"id":"a","text":"dojrzałą tkankę tłuszczową otoczoną torebką, z typowych adipocytów o jasnej cytoplazmie i jądrze zepchniętym na obwód"},
     {"id":"b","text":"wrzecionowate komórki w przeplatających się pęczkach, bez atypii"},
     {"id":"c","text":"zraziki macierzy chrząstki szklistej z chondrocytami w jamkach"},
     {"id":"d","text":"eozynochłonny osteoid produkowany przez atypowe komórki"},
     {"id":"e","text":"gniazda komórek bazaloidnych z palisadą obwodową"}
   ]'::jsonb,
 'a',
 $E$Tłuszczak mikroskopowo to **dojrzała tkanka tłuszczowa otoczona torebką, zbudowana z typowych adipocytów o obfitej, jasnej cytoplazmie i jądrze zepchniętym na obwód** komórki. Guzy powierzchowne mają torebkę, głębokie bywają nieotorebkowane. Wrzecionowate pęczki to obraz mięśniaka, a osteoid – kostniakomięsaka. Brak atypii potwierdza łagodny charakter zmiany.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-nien-056', 'PAT-NIEN',
 'Tłuszczak jest najczęstszym łagodnym guzem tkanek miękkich (ok. 1/3 wszystkich) i lokalizuje się najczęściej:',
 '[
     {"id":"a","text":"powierzchownie w tkance podskórnej górnej połowy ciała (tułów, szyja)"},
     {"id":"b","text":"wyłącznie w jamie szpikowej kości długich"},
     {"id":"c","text":"wyłącznie w obrębie mięśnia sercowego"},
     {"id":"d","text":"jedynie w błonie śluzowej przewodu pokarmowego"},
     {"id":"e","text":"wyłącznie wewnątrzczaszkowo w oponach mózgu"}
   ]'::jsonb,
 'a',
 $E$Tłuszczak najczęściej usytuowany jest **powierzchownie w tkance podskórnej, głównie w górnej połowie ciała (tułów, szyja)** – stanowi ok. 1/3 wszystkich guzów tkanek miękkich, zwykle u dorosłych w 6.–7. dekadzie. Rzadziej rośnie w mięśniach, międzymięśniowo czy w narządach wewnętrznych. Lokalizacje takie jak szpik czy mózg są wyjątkowe i nie są typowe.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-nien-057', 'PAT-NIEN',
 'Zimowiak (hibernoma), w odróżnieniu od zwykłego tłuszczaka, wywodzi się z:',
 '[
     {"id":"a","text":"tkanki tłuszczowej brunatnej"},
     {"id":"b","text":"dojrzałej tkanki tłuszczowej żółtej"},
     {"id":"c","text":"chrząstki szklistej nasad kości"},
     {"id":"d","text":"mięśniówki gładkiej naczyń"},
     {"id":"e","text":"tkanki kostnej zbitej"}
   ]'::jsonb,
 'a',
 $E$Zimowiak (hibernoma) wywodzi się z **tkanki tłuszczowej brunatnej** (u człowieka obecnej głównie w życiu płodowym; u części osób pozostają jej resztki). Mikroskopowo ma obfitą siateczkę naczyń i komórki o zwakuolizowanej lub ziarnistej, eozynochłonnej cytoplazmie z centralnie położonym jądrem. To odróżnia go od zwykłego tłuszczaka, zbudowanego z tłuszczu żółtego z jądrem na obwodzie.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-nien-058', 'PAT-NIEN',
 'Chrzęstniak (chondroma) to:',
 '[
     {"id":"a","text":"łagodny nowotwór chrząstki szklistej, najczęściej rosnący w jamie szpikowej (enchondroma)"},
     {"id":"b","text":"złośliwy nowotwór produkujący osteoid bez podłoża chrzęstnego"},
     {"id":"c","text":"łagodny nowotwór tkanki tłuszczowej brunatnej"},
     {"id":"d","text":"złośliwy nowotwór mięśni gładkich macicy"},
     {"id":"e","text":"łagodny nowotwór naczyń krwionośnych skóry"}
   ]'::jsonb,
 'a',
 $E$Chrzęstniak to **łagodny nowotwór chrząstki szklistej**, najczęściej rosnący w **jamie szpikowej (enchondroma – chrzęstniak śródkostny)**, rzadziej na powierzchni kości (chrzęstniak okołokostny). Dotyczy zwykle dorosłych w 3.–5. dekadzie. Produkcja osteoidu cechuje kostniakomięsak, a nie chrzęstniaka – ten tworzy macierz chrzęstną.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-nien-059', 'PAT-NIEN',
 'Najczęstszą lokalizacją chrzęstniaka śródkostnego (enchondroma) są:',
 '[
     {"id":"a","text":"kości rąk i stóp (szkielet obwodowy)"},
     {"id":"b","text":"kości sklepienia czaszki"},
     {"id":"c","text":"trzony kręgów szyjnych"},
     {"id":"d","text":"żebra i mostek"},
     {"id":"e","text":"kości miednicy"}
   ]'::jsonb,
 'a',
 $E$Chrzęstniak śródkostny typowo lokalizuje się w **szkielecie obwodowym – głównie w kościach rąk i stóp**, obejmując przynasady lub nasady kości; rzadziej dotyczy kości długich (częściej postać okołokostna) i płaskich. Makroskopowo to dobrze odgraniczony, zrazikowy, twardy i połyskliwy guz do 3–5 cm. Lokalizacja w drobnych kościach dłoni i stóp jest charakterystyczna.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-nien-060', 'PAT-NIEN',
 'W obrazie mikroskopowym chrzęstniaka widoczne są:',
 '[
     {"id":"a","text":"chondrocyty zatopione w jamkach chrzęstnych w obrębie macierzy chrząstki szklistej, bez cech atypii"},
     {"id":"b","text":"komórki produkujące osteoid z licznymi atypowymi mitozami"},
     {"id":"c","text":"adipocyty o jądrze zepchniętym na obwód komórki"},
     {"id":"d","text":"komórki olbrzymie wielojądrowe typu Reed-Sternberga"},
     {"id":"e","text":"gniazda komórek z palisadą obwodową i szczeliną retrakcyjną"}
   ]'::jsonb,
 'a',
 $E$Mikroskopowo chrzęstniak tworzą **chondrocyty zatopione w jamkach chrzęstnych w obrębie macierzy chrząstki szklistej**, układające się w zraziki rozdzielone przegrodami; komórki mają regularne jądra **bez cech atypii** i przypominają prawidłową chrząstkę. Produkcja osteoidu czy komórki Reed-Sternberga to cechy zupełnie innych nowotworów. Brak atypii odróżnia go od chrzęstniakomięsaka.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-nien-061', 'PAT-NIEN',
 'Z którymi zespołami wiąże się zwiększone ryzyko transformacji złośliwej chrzęstniaków (mnogie zmiany)?
A. zespół Olliera
B. zespół Maffucciego
C. zespół Li-Fraumeni',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'c',
 $E$Mnogie chrzęstniaki ze zwiększonym ryzykiem transformacji złośliwej występują w **zespole Olliera** (A) oraz **zespole Maffucciego** (jednostronne chrzęstniaki i liczne naczyniaki) (B). **Zespół Li-Fraumeni (C)** wiąże się natomiast z kostniakomięsakiem i innymi nowotworami, a nie z chrzęstniakami – dlatego „wszystkie” jest pułapką. W zespole Olliera ryzyko transformacji sięga 5–30%.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-nien-062', 'PAT-NIEN',
 'Mięśniak gładkokomórkowy (leiomyoma) jest najczęstszym łagodnym nowotworem u kobiet po okresie dojrzewania i najczęściej lokalizuje się w:',
 '[
     {"id":"a","text":"trzonie macicy"},
     {"id":"b","text":"szyjce macicy"},
     {"id":"c","text":"jajowodzie"},
     {"id":"d","text":"sromie"},
     {"id":"e","text":"pochwie"}
   ]'::jsonb,
 'a',
 $E$Mięśniak gładkokomórkowy to **najczęstszy łagodny nowotwór u kobiet po okresie dojrzewania** (występuje u niemal połowy kobiet), najczęściej zlokalizowany w **trzonie macicy** (rzadziej w szyjce). Mięśniaki macicy są zwykle mnogie i hormonozależne. Mogą być podśluzówkowe, śródścienne lub podsurowicówkowe i dawać nadmierne krwawienia oraz objawy uciskowe.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-nien-063', 'PAT-NIEN',
 'Wzrost mięśniaków gładkokomórkowych macicy jest stymulowany przez:',
 '[
     {"id":"a","text":"estrogeny i progesteron"},
     {"id":"b","text":"androgeny (testosteron i DHT)"},
     {"id":"c","text":"hormony tarczycy"},
     {"id":"d","text":"kortyzol i aldosteron"},
     {"id":"e","text":"insulinę i glukagon"}
   ]'::jsonb,
 'a',
 $E$Mięśniaki macicy są **hormonozależne – ich wzrost stymulują estrogeny i progesteron**. Tłumaczy to ich rozwój w okresie rozrodczym i tendencję do regresji po menopauzie, gdy poziom tych hormonów spada. Androgeny czy hormony tarczycy nie mają tu znaczenia. Hormonozależność jest podstawą niektórych metod leczenia farmakologicznego.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-nien-064', 'PAT-NIEN',
 'Obraz mikroskopowy mięśniaka gładkokomórkowego macicy przedstawia:',
 '[
     {"id":"a","text":"wrzecionowate komórki naśladujące myometrium, ułożone w przeplatające się pęczki, bez cech atypii"},
     {"id":"b","text":"adipocyty z jądrem zepchniętym na obwód, otoczone torebką"},
     {"id":"c","text":"chondrocyty w jamkach chrzęstnych macierzy szklistej"},
     {"id":"d","text":"komórki produkujące osteoid z licznymi atypowymi mitozami"},
     {"id":"e","text":"struktury gruczołowe wypełnione koloidem z ciałkami piaszczakowatymi"}
   ]'::jsonb,
 'a',
 $E$Mikroskopowo mięśniak tworzą **wrzecionowate komórki naśladujące mięśniówkę gładką (myometrium), ułożone w chaotycznie przeplatające się pęczki, bez cech atypii** – z eozynochłonną cytoplazmą i jądrami o zaokrąglonych końcach. Duża aktywność mitotyczna, atypia, martwica skrzepowa nasuwałyby podejrzenie mięśniakomięsaka. Brak tych cech potwierdza łagodny charakter zmiany.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-nien-065', 'PAT-NIEN',
 'Które cechy mikroskopowe nasuwają podejrzenie mięśniakomięsaka gładkokomórkowego (różnicowanie z łagodnym mięśniakiem)?',
 '[
     {"id":"a","text":"duża aktywność mitotyczna, atypowe mitozy, pleomorfizm i martwica skrzepowa"},
     {"id":"b","text":"jednorodne komórki bez mitoz i bez cech atypii jądrowej"},
     {"id":"c","text":"obecność dojrzałej tkanki tłuszczowej w torebce"},
     {"id":"d","text":"chondrocyty w jamkach chrzęstnych bez atypii"},
     {"id":"e","text":"całkowity brak komórkowości i samego utkania guza"}
   ]'::jsonb,
 'a',
 $E$Podejrzenie mięśniakomięsaka gładkokomórkowego nasuwają **duża aktywność mitotyczna, atypowe mitozy, pleomorfizm komórkowy i martwica skrzepowa** – cechy, które trzeba wykluczyć w różnicowaniu z łagodnym mięśniakiem. Mięśniakomięsak rozwija się głównie w trzonie macicy, jest agresywny i daje przerzuty (najczęściej do płuc). Łagodny mięśniak takich cech nie wykazuje.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-nien-066', 'PAT-NIEN',
 'Kluczowym kryterium rozpoznania kostniakomięsaka (osteosarcoma) w obrazie mikroskopowym jest stwierdzenie:',
 '[
     {"id":"a","text":"osteoidu (eozynochłonnej, szklistej, bezpostaciowej substancji) produkowanego przez komórki nowotworowe"},
     {"id":"b","text":"dojrzałej macierzy chrząstki szklistej z chondrocytami bez atypii"},
     {"id":"c","text":"dojrzałej tkanki tłuszczowej otoczonej torebką"},
     {"id":"d","text":"komórek olbrzymich wielojądrowych typu Reed-Sternberga"},
     {"id":"e","text":"gniazd komórek z obwodową palisadą i szczeliną retrakcyjną"}
   ]'::jsonb,
 'a',
 $E$Kluczem rozpoznania kostniakomięsaka jest znalezienie **osteoidu – eozynochłonnej, szklistej, bezpostaciowej substancji o nieregularnych obrysach – produkowanego przez komórki nowotworowe** (bez podłoża chrzęstnego jako źródła tkanki kostnej). Towarzyszą mu atypia, liczne, w tym atypowe, mitozy oraz naciekający wzrost. To zdolność wytwarzania osteoidu definiuje ten nowotwór.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-nien-067', 'PAT-NIEN',
 'Obraz „trójkąta Codmana” w badaniu radiologicznym kości jest skutkiem:',
 '[
     {"id":"a","text":"uniesienia okostnej przez szybko rosnący nowotwór (kąt między okostną a powierzchnią kości)"},
     {"id":"b","text":"zwapnienia całej jamy szpikowej kości długiej"},
     {"id":"c","text":"obecności licznych ciałek piaszczakowatych w korze"},
     {"id":"d","text":"prawidłowego gojenia złamania przez kostninę"},
     {"id":"e","text":"zaniku kości z poszerzeniem jamy szpikowej"}
   ]'::jsonb,
 'a',
 $E$„Trójkąt Codmana” powstaje wskutek **uniesienia okostnej przez szybko rosnący nowotwór – to kąt między uniesioną okostną a powierzchnią kości**. Jest typowym, choć nieswoistym, radiologicznym wykładnikiem agresywnych zmian kostnych, m.in. kostniakomięsaka. Odzwierciedla tempo wzrostu guza przekraczające zdolność adaptacji okostnej. Nie należy go mylić z gojeniem złamania przez kostninę.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-nien-068', 'PAT-NIEN',
 'Kostniakomięsak daje przerzuty przede wszystkim drogą krwionośną, najczęściej do:',
 '[
     {"id":"a","text":"płuc"},
     {"id":"b","text":"węzłów chłonnych pachowych"},
     {"id":"c","text":"śledziony"},
     {"id":"d","text":"tarczycy"},
     {"id":"e","text":"skóry"}
   ]'::jsonb,
 'a',
 $E$Kostniakomięsak szybko daje przerzuty **drogą krwionośną, najczęściej do płuc** (ok. 98%), rzadziej do innych kości, opłucnej i serca. Jest szybko rosnącym, agresywnym nowotworem, a przerzuty płucne często decydują o rokowaniu. Droga chłonna i przerzuty do węzłów odgrywają tu znacznie mniejszą rolę niż w rakach.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-nien-069', 'PAT-NIEN',
 'Włókniak twardy skóry (dermatofibroma) jest zmianą łagodną, której złośliwym odpowiednikiem fibrohistiocytarnym jest:',
 '[
     {"id":"a","text":"guzowaty włókniakomięsak skóry (dermatofibrosarcoma protuberans)"},
     {"id":"b","text":"kostniakomięsak (osteosarcoma)"},
     {"id":"c","text":"tłuszczakomięsak (liposarcoma)"},
     {"id":"d","text":"mięśniakomięsak prążkowanokomórkowy (rhabdomyosarcoma)"},
     {"id":"e","text":"chrzęstniakomięsak (chondrosarcoma)"}
   ]'::jsonb,
 'a',
 $E$Łagodny włókniak twardy skóry (dermatofibroma, łagodny włóknisty histiocytoma) ma swój złośliwy odpowiednik fibrohistiocytarny w postaci **guzowatego włókniakomięsaka skóry (dermatofibrosarcoma protuberans)**. Pozostałe wymienione mięsaki wywodzą się z innych tkanek (kość, tłuszcz, mięśnie poprzecznie prążkowane, chrząstka). Pokrewieństwo histogenetyczne dotyczy linii fibrohistiocytarnej.$E$,
 NULL, NULL, 'gen-2026-1', '15');

-- PRZELICZ LICZNIK PAT-NIEN (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NIEN' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
