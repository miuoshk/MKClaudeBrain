-- ============================================================
-- BATCH: e2019-1  ·  stoma-patologia  (CZWARTY batch patomorfologii)
-- Patomorfologia rok 2 stomatologia — 50 pytań, 7 tematów
-- Author: Claude            Date: 2026-06-11
-- Źródło: PATOMORSTO-e2019-1.txt (egzamin Darka, ID globalne 140-189)
-- source_code = oryginalny NR_LOKALNY (1-50) tego batcha
-- NUMERACJA ID kontynuuje po e2025-1+e2024-1+e2021-1 (pat-kra od 032, pat-nien od 023, itd.) - brak kolizji.
-- Walidacja: 50 pyt, numeracja źródła ciągła 1-50, klucz A-E=10/10/10/10/10, 5 opcji/pyt, brak duplikatów opcji.
-- Wyjaśnienia: wyczyszczone z meta-artefaktów (15 szt.: 'autor klucza', 'Klucz to...' usunięte/przeredagowane).
-- NR4: oryginał Darka miał flagę; klucz uczelniany (RF) skorygowany - anty-CCP jest najswoistsze dla RZS (rozwiązane w treści).
-- ============================================================

-- 1) TOPIKI (istnieją; ON CONFLICT odświeża metadane)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-KRA', 'stoma-patologia', 'Zaburzenia w krążeniu', 1, 0),
  ('PAT-WST', 'stoma-patologia', 'Zmiany wsteczne', 2, 0),
  ('PAT-POST', 'stoma-patologia', 'Zmiany postępowe', 3, 0),
  ('PAT-PRZED', 'stoma-patologia', 'Zmiany i stany przednowotworowe', 4, 0),
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0),
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0),
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- 2) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES
('pat-kra-032', 'PAT-KRA',
 'Do miejscowych następstw krwotoku zaliczamy:',
 '[
     {"id":"a","text":"Hemosyderozę"},
     {"id":"b","text":"Ognisko krwotoczne"},
     {"id":"c","text":"Siniak"},
     {"id":"d","text":"A i C"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'e',
 'Miejscowe następstwa wynaczynienia krwi obejmują wszystkie trzy zjawiska. **Ognisko krwotoczne (haematoma)** to nagromadzenie krwi w tkance. **Siniak (sugillatio)** to powierzchowny wylew podskórny. **Hemosyderoza** to miejscowe odkładanie **hemosyderyny** z rozpadu erytrocytów, dające brunatne zabarwienie — fagocyty pochłaniają hemoglobinę i magazynują żelazo. Wszystkie są lokalnym skutkiem krwotoku, stąd odpowiedź łączna. Następstwa ogólne (np. wstrząs) to osobna kategoria.',
 NULL, NULL, 'e2019-1', '1'),
('pat-nien-023', 'PAT-NIEN',
 'Retinoblastoma:',
 '[
     {"id":"a","text":"Jest to nowotwór wywodzący się z pierwotnych komórek naczyniówki"},
     {"id":"b","text":"To najczęstszy nowotwór wewnątrzgałkowy u dzieci"},
     {"id":"c","text":"Może występować sporadycznie lub dziedzicznie"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'd',
 '**Siatkówczak** wywodzi się z komórek **siatkówki** (neuroektoderma), a nie naczyniówki — to czyni opcję A fałszywą i wyklucza E. Jest **najczęstszym złośliwym nowotworem wewnątrzgałkowym u dzieci**. Występuje w postaci **sporadycznej** oraz **dziedzicznej**, związanej z mutacją genu supresorowego **RB1** (model „dwóch uderzeń” Knudsona). Postać dziedziczna bywa obustronna i wieloogniskowa. Prawidłowe są więc B i C.',
 NULL, NULL, 'e2019-1', '2'),
('pat-zap-020', 'PAT-ZAP',
 'Rumieniowaty wykwit w kształcie motyla na twarzy jest charakterystyczny dla:',
 '[
     {"id":"a","text":"Tocznia rumieniowatego układowego"},
     {"id":"b","text":"Reumatoidalnego zapalenia stawów"},
     {"id":"c","text":"Twardziny uogólnionej"},
     {"id":"d","text":"Zespołu Sjögrena"},
     {"id":"e","text":"Zapalenia skórno-mięśniowego"}
   ]'::jsonb,
 'a',
 '**Rumień w kształcie motyla (vespertilio)** obejmujący policzki i grzbiet nosa to klasyczny objaw **tocznia rumieniowatego układowego (SLE)**, nasilany ekspozycją na światło. To choroba autoimmunologiczna z przeciwciałami **ANA** i **anty-dsDNA**. RZS dotyczy głównie stawów, twardzina daje stwardnienie skóry, Sjögren — suchość błon śluzowych, a zapalenie skórno-mięśniowe — rumień heliotropowy powiek i grudki Gottrona, nie motyla.',
 NULL, NULL, 'e2019-1', '3'),
  -- [info] NR4: oryginał Darka miał flagę; rozbieżność z kluczem uczelnianym rozwiązana w wyjaśnieniu
('pat-zap-021', 'PAT-ZAP',
 'Który z podanych odczynów serologicznych jest najbardziej specyficzny dla RZS (reumatoidalnego zapalenia stawów)?',
 '[
     {"id":"a","text":"antykoagulant tocznia"},
     {"id":"b","text":"czynnik reumatoidalny (RF)"},
     {"id":"c","text":"przeciwciała przeciwko cytrulinowanym antygenom (anty-CCP)"},
     {"id":"d","text":"antygen HLA-B27"},
     {"id":"e","text":"przeciwciała anty-Jo 1"}
   ]'::jsonb,
 'c',
 '**Anty-CCP (przeciwko cytrulinowanym peptydom)** mają najwyższą **swoistość** dla RZS (~95%) i wartość prognostyczną dla przebiegu erozyjnego — to czyni je najbardziej specyficznym markerem tej choroby. **RF** jest czuły, lecz mało swoisty: występuje też w innych chorobach układowych i u zdrowych. **HLA-B27** wiąże się ze spondyloartropatiami, **anty-Jo1** z zapaleniem wielomięśniowym, a antykoagulant tocznia z zespołem antyfosfolipidowym.',
 NULL, NULL, 'e2019-1', '4'),
('pat-nien-024', 'PAT-NIEN',
 'Ziarnica złośliwa (lymphogranulomatosis maligna) to:',
 '[
     {"id":"a","text":"przykład zapalenia ziarniniakowego"},
     {"id":"b","text":"nienowotworowy odczyn limfocytarny na infekcję wirusową"},
     {"id":"c","text":"podtyp chłoniaka"},
     {"id":"d","text":"postać białaczki limfatycznej"},
     {"id":"e","text":"łagodny nowotwór układu chłonnego"}
   ]'::jsonb,
 'c',
 '**Ziarnica złośliwa** to historyczna nazwa **chłoniaka Hodgkina** — złośliwego nowotworu układu chłonnego. Cechą diagnostyczną są komórki **Reed-Sternberga** (dwujądrowe, „sowie oczy”) na tle odczynowego nacieku zapalnego. Mimo nazwy nie jest to zapalenie ziarniniakowe ani odczyn nienowotworowy. Nie jest też białaczką (zajmuje głównie węzły chłonne) ani nowotworem łagodnym. Szerzy się typowo drogą sąsiadujących grup węzłowych.',
 NULL, NULL, 'e2019-1', '5'),
('pat-nien-025', 'PAT-NIEN',
 'Oponiak (Meningioma):',
 '[
     {"id":"a","text":"jest przeważnie nowotworem łagodnym"},
     {"id":"b","text":"pojawia się głównie w linii środkowej na sklepieniu czaszki"},
     {"id":"c","text":"najczęściej stwierdzany jest u kobiet"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'e',
 '**Oponiak** wywodzi się z komórek **meningotelialnych** pajęczynówki i jest przeważnie **łagodny** (WHO G1), dobrze odgraniczony, rosnący ekspansywnie. Lokalizuje się głównie przyśrodkowo, w okolicy **sklepienia czaszki** i zatok żylnych (np. sierp mózgu). Występuje **częściej u kobiet** — komórki wykazują ekspresję receptorów progesteronowych. Może dawać zmiany kostne (hyperostosis). Wszystkie trzy stwierdzenia są prawdziwe, stąd odpowiedź łączna obejmująca A, B i C.',
 NULL, NULL, 'e2019-1', '6'),
('pat-zap-022', 'PAT-ZAP',
 'Gruźliczak (tuberculoma):',
 '[
     {"id":"a","text":"postać gruźlicy wtórnej odosobnionej"},
     {"id":"b","text":"pierwotne ognisko gruźlicze"},
     {"id":"c","text":"gruźliczy ropień opadowy"},
     {"id":"d","text":"postać nowotworu łagodnego"},
     {"id":"e","text":"postać nowotworu złośliwego"}
   ]'::jsonb,
 'a',
 '**Gruźliczak** to odosobnione, otorbione ognisko gruźlicy **wtórnej (popierwotnej)** — kulisty guzek z serowaceniem otoczony tkanką włóknistą, często w płucach. Nie jest nowotworem, choć radiologicznie może go imitować (guzek wymagający różnicowania z rakiem). Ognisko pierwotne (Ghona) to inny element gruźlicy pierwotnej, a ropień opadowy to zaciek treści serowatej wzdłuż powięzi. Kluczowe jest „wtórna odosobniona”.',
 NULL, NULL, 'e2019-1', '7'),
('pat-kra-033', 'PAT-KRA',
 'Hyperaemia passiva hepatis recens to:',
 '[
     {"id":"a","text":"II okres przekrwienia biernego wątroby"},
     {"id":"b","text":"III okres przekrwienia biernego wątroby"},
     {"id":"c","text":"IV okres przekrwienia biernego wątroby"},
     {"id":"d","text":"I okres przekrwienia biernego wątroby"},
     {"id":"e","text":"V okres przekrwienia biernego wątroby"}
   ]'::jsonb,
 'd',
 '**Recens** znaczy „świeże” — to **I (wczesny) etap** przekrwienia biernego wątroby: przepełnienie krwią żył środkowych i naczyń zatokowych, narząd powiększony z wiśniowoczerwoną torebką. Kolejne etapy to: wątroba muszkatołowa (**hepar moschatum**, stłuszczenie obwodu zrazika), muszkatołowa zanikowa oraz stwardnienie zastoinowe (**induratio venostatica**) z włóknieniem. Najczęstsza przyczyna to przewlekła niewydolność prawokomorowa serca.',
 NULL, NULL, 'e2019-1', '8'),
('pat-nien-026', 'PAT-NIEN',
 'Teratoma immaturum:',
 '[
     {"id":"a","text":"jest nowotworem z grupy nowotworów germinalnych"},
     {"id":"b","text":"jest nowotworem łagodnym"},
     {"id":"c","text":"to potworniak dojrzały"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'a',
 '**Teratoma immaturum (potworniak niedojrzały)** należy do nowotworów **germinalnych (zarodkowych)** — wywodzi się z komórek rozrodczych zdolnych do różnicowania w tkanki trzech listków zarodkowych. W odróżnieniu od potworniaka dojrzałego zawiera **niedojrzałe**, najczęściej neuroektodermalne elementy i jest **złośliwy** — to wyklucza B i C. „Immaturum” oznacza niedojrzały, więc nie może być jednocześnie dojrzały. Prawdziwa jest tylko opcja A.',
 NULL, NULL, 'e2019-1', '9'),
('pat-zap-023', 'PAT-ZAP',
 'Zbiorowisko ropy w jamie surowiczej bądź w narządzie jamistym nazywa się:',
 '[
     {"id":"a","text":"ropotokiem"},
     {"id":"b","text":"ropniakiem"},
     {"id":"c","text":"ropowicą"},
     {"id":"d","text":"ropniem"},
     {"id":"e","text":"czyrakiem"}
   ]'::jsonb,
 'b',
 '**Ropniak (empyema)** to nagromadzenie ropy w istniejącej, naturalnej **jamie ciała** lub narządzie jamistym (np. opłucnej, pęcherzyku żółciowym, wyrostku). Różni się od **ropnia (abscessus)**, który jest jamą nowo utworzoną przez rozpad tkanek. **Ropowica (phlegmone)** to rozlane zapalenie szerzące się wzdłuż przestrzeni tkankowych. **Ropotok** to wyciek ropy, a **czyrak** to ropne zapalenie mieszka włosowego. Decyduje obecność ropy w jamie preformowanej.',
 NULL, NULL, 'e2019-1', '10'),
('pat-nien-027', 'PAT-NIEN',
 'Desmoid to:',
 '[
     {"id":"a","text":"włókniec"},
     {"id":"b","text":"włókniak"},
     {"id":"c","text":"włóknina"},
     {"id":"d","text":"bliznowiec"},
     {"id":"e","text":"żadne z powyższych"}
   ]'::jsonb,
 'a',
 '**Desmoid** to polska nazwa **włókniec** — guz desmoidalny, czyli agresywna fibromatoza. Zbudowany z dojrzałych fibroblastów i obfitego kolagenu, rośnie miejscowo naciekająco i nawraca, ale **nie daje przerzutów** (zmiana o pośrednim charakterze). Różni się od **włókniaka (fibroma)** — łagodnego, dobrze odgraniczonego, oraz od **bliznowca (keloid)** — przerostu blizny po urazie. Termin „włókniec” jest utrwaloną nazwą guza desmoidalnego.',
 NULL, NULL, 'e2019-1', '11'),
('pat-wst-014', 'PAT-WST',
 'Rozedma zrazikowa (środkowa część zrazika) to postać histologiczna rozedmy pierwotnej, w której:',
 '[
     {"id":"a","text":"rozszerzają się oskrzeliki oddechowe i przewody pęcherzykowe"},
     {"id":"b","text":"dotyczy obwodowych części zrazików, tj. woreczków pęcherzykowych oraz pęcherzyków; tworzą się duże pęcherze"},
     {"id":"c","text":"nadmiernie rozszerzają się wszystkie odcinki dystalne do oskrzelików końcowych"},
     {"id":"d","text":"wszystkie powyższe"},
     {"id":"e","text":"żadne z powyższych"}
   ]'::jsonb,
 'a',
 '**Rozedma środkowozrazikowa (centriacinarna)** obejmuje **centralną** część zrazika — poszerzeniu ulegają **oskrzeliki oddechowe**, podczas gdy obwodowe pęcherzyki pozostają względnie zachowane. Dominuje w **górnych płatach** i jest typowa dla **palaczy**. Opcja B opisuje rozedmę **obwodowozrazikową** (paraseptalną), a C — rozedmę **panacinarną** (całozrazikową, związaną z niedoborem α1-antytrypsyny). Stąd poprawna jest tylko A.',
 NULL, NULL, 'e2019-1', '12'),
('pat-nabl-029', 'PAT-NABL',
 'Najczęstszym miejscem przerzutów nowotworowych różnego pochodzenia są:',
 '[
     {"id":"a","text":"wątroba, płuca, kości"},
     {"id":"b","text":"wątroba, skóra, kości"},
     {"id":"c","text":"wątroba, płuca, skóra"},
     {"id":"d","text":"skóra, płuca, kości"},
     {"id":"e","text":"wątroba, płuca, mózg"}
   ]'::jsonb,
 'a',
 'Najczęstszymi narządami docelowymi przerzutów krwiopochodnych są **wątroba, płuca i kości** — bogato unaczynione, pełniące rolę filtrów dla krążących komórek nowotworowych. Wątroba przyjmuje komórki spływem wrotnym z jelit, płuca filtrują krew żylną, a szkielet (kręgosłup, miednica) jest częstym celem raków prostaty, piersi, nerki. Skóra i mózg są rzadszymi lokalizacjami, co eliminuje pozostałe zestawy.',
 NULL, NULL, 'e2019-1', '13'),
('pat-post-016', 'PAT-POST',
 'Pojawienie się komórek morfologicznie i czynnościowo odmiennych od tkanki macierzystej, jednak w pełni zróżnicowanych morfologicznie i czynnościowo to:',
 '[
     {"id":"a","text":"anaplazja"},
     {"id":"b","text":"metaplazja"},
     {"id":"c","text":"kataplazja"},
     {"id":"d","text":"hiperplazja"},
     {"id":"e","text":"dysplazja"}
   ]'::jsonb,
 'b',
 '**Metaplazja** to odwracalne zastąpienie jednego typu **dojrzałych** komórek innym dojrzałym typem, lepiej znoszącym bodziec szkodliwy (np. nabłonek walcowaty → wielowarstwowy płaski w oskrzelach palaczy). Kluczowe: komórki są w pełni zróżnicowane. **Anaplazja** to utrata zróżnicowania (cecha złośliwości), **dysplazja** to nieprawidłowe, atypowe różnicowanie, **hiperplazja** to wzrost liczby komórek bez zmiany typu. To odróżnia metaplazję od pozostałych.',
 NULL, NULL, 'e2019-1', '14'),
('pat-nien-028', 'PAT-NIEN',
 'Kosmówczak (Chorioepithelioma):',
 '[
     {"id":"a","text":"jest łagodnym nowotworem germinalnym (zarodkowym), rozwijającym się z komórek trofoblastu"},
     {"id":"b","text":"jego rozwój poprzedzony bywa zaśniadem groniastym, poronieniem, prawidłową ciążą i porodem oraz ciążą pozamaciczną"},
     {"id":"c","text":"powoduje podwyższenie poziomu beta-HCG"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'd',
 '**Kosmówczak** jest **wysoce złośliwym** nowotworem trofoblastu — to czyni opcję A fałszywą (nie „łagodnym”), więc odpada E. Poprzedza go ciąża w różnej postaci: **zaśniad groniasty** (najczęściej), poronienie, ciąża prawidłowa, poród lub ciąża **pozamaciczna**. Komórki **syncytiotrofoblastu** wydzielają **beta-HCG**, którego wzrost służy diagnostyce i monitorowaniu leczenia. Nowotwór szerzy się wcześnie drogą krwi, dając przerzuty głównie do **płuc**. Jest chemiowrażliwy. Prawdziwe są stwierdzenia B i C.',
 NULL, NULL, 'e2019-1', '15'),
('pat-zap-024', 'PAT-ZAP',
 'Czyrak to:',
 '[
     {"id":"a","text":"ropowica na końcu palca"},
     {"id":"b","text":"ropne zapalenie torebki włosa"},
     {"id":"c","text":"ropowica podminowująca paznokieć"},
     {"id":"d","text":"ropna infekcja powieki"},
     {"id":"e","text":"zbiorowisko ropy w jamie opłucnowej"}
   ]'::jsonb,
 'b',
 '**Czyrak (furunculus)** to ropne, martwicze zapalenie **mieszka włosowego** i otaczającej tkanki, najczęściej wywołane przez **gronkowca złocistego**, z charakterystycznym czopem martwiczym. Zlewające się czyraki tworzą **czyrak gromadny (carbunculus)**. Opcje A i C opisują zmiany okolicy palca/paznokcia (zastrzał, zanokcica), D dotyczy gradówki/jęczmienia, a E to ropniak opłucnej. Istotą czyraka jest zajęcie mieszka włosowego.',
 NULL, NULL, 'e2019-1', '16'),
('pat-zap-025', 'PAT-ZAP',
 'Najczęściej spotykaną postacią zmian w nerkach w przebiegu SLE (toczeń układowy) jest:',
 '[
     {"id":"a","text":"minimalne toczniowe mezangialne zapalenie kłębuszkowe nerek"},
     {"id":"b","text":"ogniskowe toczniowe zapalenie kłębuszkowe nerek"},
     {"id":"c","text":"rozlane toczniowe zapalenie kłębuszków nerek"},
     {"id":"d","text":"zaawansowane toczniowe stwardnienie kłębuszków nerkowych"},
     {"id":"e","text":"błoniaste toczniowe zapalenie kłębuszków nerek"}
   ]'::jsonb,
 'c',
 '**Rozlane toczniowe zapalenie kłębuszków (klasa IV wg WHO/ISN)** to najczęstsza i zarazem najcięższa postać nefropatii toczniowej. Zajmuje >50% kłębuszków, daje obraz „pętli z drutu” (wire-loop), masywne złogi podśródbłonkowe kompleksów immunologicznych, białkomocz i niewydolność nerek. Postaci I (mezangialna minimalna) i II są łagodniejsze, klasa V to błoniasta, a VI to zaawansowane stwardnienie schyłkowe.',
 NULL, NULL, 'e2019-1', '17'),
('pat-post-017', 'PAT-POST',
 'Odrost (regeneratio) to:',
 '[
     {"id":"a","text":"częsty sposób odbudowy tkanek i narządów człowieka"},
     {"id":"b","text":"zjawisko obserwowane w okresie prenatalnym"},
     {"id":"c","text":"pojawienie się komórek morfologicznie i czynnościowo zróżnicowanych jednak bez całkowitego powrotu tkanki lub narządu do stanu przed uszkodzeniem"},
     {"id":"d","text":"zastąpienie ubytku tkanek przez bliznę łącznotkankową i chaotycznie ułożone struktury tkanki, w której dochodzi do odrostu"},
     {"id":"e","text":"całkowity powrót tkanek do stanu przed uszkodzeniem, pod względem anatomicznym i czynnościowym"}
   ]'::jsonb,
 'e',
 '**Regeneratio (odrost)** to **pełna** odbudowa uszkodzonej tkanki — przywrócenie struktury i funkcji jak przed uszkodzeniem, możliwe w tkankach o dużym potencjale podziałowym (nabłonki, **wątroba**, szpik). U człowieka prawdziwy odrost jest **rzadki**, bo większość ubytków goi się przez bliznę — to wyklucza opcję A. Niepełna odbudowa z blizną łącznotkankową i zaburzoną strukturą to **reparatio (naprawa)**, opisana w opcjach C i D. Kluczowa cecha odrostu: **całkowity** powrót anatomiczny i czynnościowy bez pozostawienia śladu.',
 NULL, NULL, 'e2019-1', '18'),
('pat-kra-034', 'PAT-KRA',
 'Zmniejszenie liczby leukocytów we krwi obwodowej nazywamy:',
 '[
     {"id":"a","text":"leukocytozą"},
     {"id":"b","text":"limfocytozą"},
     {"id":"c","text":"eozynofilią"},
     {"id":"d","text":"leukopenią"},
     {"id":"e","text":"pancytopenią"}
   ]'::jsonb,
 'd',
 '**Leukopenia** to spadek całkowitej liczby **leukocytów** poniżej normy (<4000/µl), najczęściej z neutropenii. **Leukocytoza** to wzrost (przeciwieństwo), **limfocytoza** i **eozynofilia** dotyczą wzrostu konkretnych frakcji. **Pancytopenia** to obniżenie wszystkich trzech linii (krwinek białych, czerwonych i płytek) — szersze pojęcie. Pytanie dotyczy wyłącznie zmniejszenia liczby krwinek białych, więc jedyną właściwą odpowiedzią jest leukopenia.',
 NULL, NULL, 'e2019-1', '19'),
('pat-przed-012', 'PAT-PRZED',
 'Leukoplakia:',
 '[
     {"id":"a","text":"to rogowacenie nabłonka paraepidermoidalnego"},
     {"id":"b","text":"pojawia się na błonie śluzowej"},
     {"id":"c","text":"jest stanem przednowotworowym, z którego rozwija się rak podstawnokomórkowy"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'd',
 '**Leukoplakia** to biaława plama będąca **rogowaceniem nabłonka paraepidermoidalnego (wielowarstwowego płaskiego)** na **błonie śluzowej** (jamy ustnej, sromu). Jest **stanem przednowotworowym**, ale rozwija się z niej **rak płaskonabłonkowy (kolczystokomórkowy)**, a NIE podstawnokomórkowy — to czyni opcję C fałszywą i wyklucza E. Rak podstawnokomórkowy dotyczy skóry, nie błon śluzowych. Leukoplakia wymaga obserwacji i biopsji. Prawdziwe są A i B.',
 NULL, NULL, 'e2019-1', '20'),
('pat-post-018', 'PAT-POST',
 'Do zmian postępowych nie zalicza się:',
 '[
     {"id":"a","text":"Regeneratio"},
     {"id":"b","text":"Reparatio"},
     {"id":"c","text":"Atrophia"},
     {"id":"d","text":"Hypertrophia"},
     {"id":"e","text":"Hyperplasia"}
   ]'::jsonb,
 'c',
 '**Atrophia (zanik)** to zmniejszenie objętości komórek/narządu — należy do **zmian wstecznych (regresywnych)**, a nie postępowych. Zmiany postępowe (progresywne) to procesy odbudowy i przerostu: **regeneratio** (odrost), **reparatio** (naprawa), **hypertrophia** (przerost przez powiększenie komórek) i **hyperplasia** (rozrost przez wzrost ich liczby). Atrofia jest ich przeciwieństwem, stąd jako jedyna nie pasuje do tej grupy.',
 NULL, NULL, 'e2019-1', '21'),
('pat-wst-015', 'PAT-WST',
 'Ulcus acutum (owrzodzenie ostre):',
 '[
     {"id":"a","text":"jest przeważnie jednym z objawów w różnych zespołach (urazowe lub operacyjne uszkodzenie mózgu, rozległe oparzenia, stres, posocznica)"},
     {"id":"b","text":"powstaje w krótkim czasie i goi się szybko"},
     {"id":"c","text":"jego średnica jest zwykle większa od 1 cm"},
     {"id":"d","text":"jest związany z infekcją H. pylori"},
     {"id":"e","text":"A i B"}
   ]'::jsonb,
 'e',
 '**Owrzodzenie ostre (ulcus acutum)** to powierzchowny, szybko powstający i szybko gojący się ubytek, towarzyszący stanom stresowym: rozległym **oparzeniom (wrzód Curlinga)**, urazom lub operacjom OUN **(wrzód Cushinga)**, posocznicy, wstrząsowi. Jest zwykle **drobne** (<1 cm), często **mnogie** i płytkie — to wyklucza opcję C mówiącą o średnicy >1 cm. Związek z zakażeniem **H. pylori** oraz przewlekły, pojedynczy przebieg cechują **owrzodzenie przewlekłe**, a nie ostre (wyklucza D). Prawdziwe są więc stwierdzenia A i B.',
 NULL, NULL, 'e2019-1', '22'),
('pat-nien-029', 'PAT-NIEN',
 'Najczęstszym mięsakiem dorosłych jest:',
 '[
     {"id":"a","text":"sarcoma synoviale"},
     {"id":"b","text":"osteosarcoma"},
     {"id":"c","text":"liposarcoma"},
     {"id":"d","text":"MFH (fibrohistiocytoma malignum)"},
     {"id":"e","text":"Fibrosarcoma"}
   ]'::jsonb,
 'c',
 '**Liposarcoma (tłuszczakomięsak)** jest jednym z najczęstszych mięsaków tkanek miękkich u **dorosłych**, lokalizuje się typowo w głębokich tkankach kończyn i przestrzeni zaotrzewnowej. Wywodzi się z tkanki tłuszczowej, a kluczową komórką jest **lipoblast**. **Osteosarcoma** dominuje u młodzieży (kości długie), **MFH** opisywano dawniej jako częsty, lecz reklasyfikowano go, a mięsak maziówkowy i włókniakomięsak są rzadsze.',
 NULL, NULL, 'e2019-1', '23'),
('pat-nien-030', 'PAT-NIEN',
 'Przez pojęcie „mięsak - sarcoma” należy rozumieć:',
 '[
     {"id":"a","text":"każdy nowotwór złośliwy"},
     {"id":"b","text":"nowotwór złośliwy wywodzący się z tkanki mezenchymalnej (tj. tkanek miękkich i szkieletowych)"},
     {"id":"c","text":"nowotwór złośliwy wywodzący się z tkanki mięśniowej szkieletowej"},
     {"id":"d","text":"nowotwory złośliwe i zmiany nowotworopodobne wywodzące się z tkanki łącznej"},
     {"id":"e","text":"nowotwór łagodny z tkanki mięśniowej gładkiej"}
   ]'::jsonb,
 'b',
 '**Mięsak (sarcoma)** to nowotwór **złośliwy** pochodzący z tkanki **mezenchymalnej** — tkanek miękkich (tłuszczowej, włóknistej, mięśniowej, naczyniowej) i szkieletowych (kość, chrząstka). Przeciwieństwem jest **rak (carcinoma)** — złośliwy nowotwór nabłonkowy. Opcja A jest zbyt szeroka, C zawęża tylko do mięśni szkieletowych, D błędnie włącza zmiany nienowotworowe, a E opisuje nowotwór łagodny. Decyduje mezenchymalne pochodzenie nowotworu.',
 NULL, NULL, 'e2019-1', '24'),
('pat-wst-016', 'PAT-WST',
 'Stłuszczenie to:',
 '[
     {"id":"a","text":"gromadzenie się lipidów w cytoplazmie komórek narządów miąższowych np. wątroby"},
     {"id":"b","text":"nadmierne gromadzenie się tkanki tłuszczowej"},
     {"id":"c","text":"otłuszczenie ustroju, jako całości"},
     {"id":"d","text":"lipomatosis"},
     {"id":"e","text":"obesitas"}
   ]'::jsonb,
 'a',
 '**Stłuszczenie (steatosis)** to nieprawidłowe gromadzenie **lipidów w cytoplazmie komórek miąższowych** — najczęściej hepatocytów, ale też mięśnia sercowego czy nerek. To zmiana **wsteczna** na poziomie komórki. Należy odróżnić ją od **otyłości (obesitas)** i **lipomatozy** — nadmiaru tkanki tłuszczowej w ustroju lub narządzie (zrąb), które opisują opcje B-E. Istotą jest odkładanie tłuszczu wewnątrz komórek narządu, nie rozrost tkanki tłuszczowej.',
 NULL, NULL, 'e2019-1', '25'),
('pat-kra-035', 'PAT-KRA',
 'Najczęstszą konsekwencją ogniska krwotocznego w mózgu jest:',
 '[
     {"id":"a","text":"powstanie siniaka mózgu"},
     {"id":"b","text":"brak konsekwencji - cofnięcie się zmian bez pozostawienia śladu"},
     {"id":"c","text":"powstanie krwiaka mózgu"},
     {"id":"d","text":"powstanie blizny łącznotkankowej"},
     {"id":"e","text":"żadna z odpowiedzi nie jest prawidłowa"}
   ]'::jsonb,
 'e',
 'Tkanka nerwowa goi się przez **gliozę**, a nie blizną łącznotkankową — w OUN nie ma fibroblastów tworzących typową bliznę. Po resorpcji krwiaka pozostaje **jama (torbiel) poudarowa** otoczona rozplemem astrocytów (blizna glejowa), a nie blizna łącznotkankowa ani „siniak”. Zmiana nie cofa się bez śladu. Ponieważ żadna z opcji A-D nie opisuje poprawnie typowego zejścia (jama + glioza), prawidłowa jest odpowiedź E.',
 NULL, NULL, 'e2019-1', '26'),
('pat-zap-026', 'PAT-ZAP',
 'Połącz w pary: 1 - komórka Reed-Sternberga; 2 - choroba Hashimoto; 3 - martwica Balsera; 4 - komórki olbrzymie Langhansa; oraz: I - martwica tkanki tłuszczowej; II - ziarnica złośliwa; III - gruźlica; IV - wole limfocytarne:',
 '[
     {"id":"a","text":"1-I, 2-II, 3-III, 4-IV"},
     {"id":"b","text":"1-III, 2-II, 3-I, 4-IV"},
     {"id":"c","text":"1-II, 2-IV, 3-I, 4-III"},
     {"id":"d","text":"1-IV, 2-II, 3-III, 4-I"},
     {"id":"e","text":"1-III, 2-IV, 3-I, 4-II"}
   ]'::jsonb,
 'c',
 '**Komórka Reed-Sternberga** jest patognomoniczna dla **ziarnicy złośliwej** (chłoniak Hodgkina) → 1-II. **Hashimoto** to przewlekłe limfocytarne zapalenie tarczycy, czyli **wole limfocytarne** → 2-IV. **Martwica Balsera** to **martwica enzymatyczna tkanki tłuszczowej** w ostrym zapaleniu trzustki → 3-I. **Komórki Langhansa** (podkowiaste ułożenie jąder) tworzą gruzełki w **gruźlicy** → 4-III. Zestaw zgadza się tylko w opcji C.',
 NULL, NULL, 'e2019-1', '27'),
('pat-przed-013', 'PAT-PRZED',
 'Koilocytoza (koilocytosis) to:',
 '[
     {"id":"a","text":"prawidłowe, lecz nadmierne rogowacenie; warstwa rogowa jest znacznie pogrubiała"},
     {"id":"b","text":"cechy cytologiczne komórek świadczące o infekcji wirusem brodawczaka ludzkiego HPV (wakuolizacja okołojądrowa komórek naskórka, szczególnie wyraźna w komórkach warstwy kolczystej; jądra komórek mają zbitą strukturę chromatyny o pomarszczonej błonie jądrowej)"},
     {"id":"c","text":"ścieńczenie warstwy rogowej"},
     {"id":"d","text":"wzmożone, nieprawidłowe i niepełne rogowacenie, w warstwie rogowej są zachowane jądra komórkowe"},
     {"id":"e","text":"żadna z powyższych"}
   ]'::jsonb,
 'b',
 '**Koilocyt** to komórka nabłonka płaskiego zmieniona przez zakażenie **HPV** — z charakterystycznym jasnym **halo okołojądrowym (wakuolizacja)** i pomarszczonym, hiperchromatycznym jądrem („rodzynkowatym”). To marker cytologiczny np. w rozmazie szyjkowym. Opcja A opisuje **hiperkeratozę**, C — atrofię nabłonka, D — **parakeratozę** (zachowane jądra w warstwie rogowej). Kluczowa jest wakuolizacja okołojądrowa jako wyraz infekcji HPV.',
 NULL, NULL, 'e2019-1', '28'),
('pat-przed-014', 'PAT-PRZED',
 'Prawidłowy opis dotyczący carcinoma in situ (rak in situ) to:
1. wywodzi się z tkanki nabłonkowej;
2. jak każdy rak nacieka otoczenie;
3. jak każdy nowotwór złośliwy daje przerzuty;
4. wystarczającym postępowaniem leczniczym jest usunięcie zmiany z zachowaniem marginesu tkanek zdrowych;
5. zajmuje całą grubość nabłonka bez przekraczania jego błony podstawnej;
6. jest zmianą o dobrym rokowaniu:',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 3, 4, 5"},
     {"id":"c","text":"1, 4, 5, 6"},
     {"id":"d","text":"2, 3, 6"},
     {"id":"e","text":"1, 2, 4, 5"}
   ]'::jsonb,
 'c',
 '**Rak in situ** to rak **przedinwazyjny**: pochodzi z **nabłonka** (1), obejmuje jego **całą grubość, ale NIE przekracza błony podstawnej** (5) — dlatego z definicji **nie nacieka podścieliska i nie daje przerzutów** (wyklucza stwierdzenia 2 i 3). Brak inwazji oznacza **dobre rokowanie** (6), a **doszczętne wycięcie** zmiany z marginesem tkanek zdrowych jest leczeniem wystarczającym (4). Stan ten poprzedza raka inwazyjnego i jest w pełni wyleczalny. Poprawny zestaw to 1, 4, 5, 6.',
 NULL, NULL, 'e2019-1', '29'),
('pat-zap-027', 'PAT-ZAP',
 'Do objawów podstawowych zapalenia nie należy:',
 '[
     {"id":"a","text":"wzmożenie ucieplenia"},
     {"id":"b","text":"zaczerwienienie"},
     {"id":"c","text":"anemia"},
     {"id":"d","text":"ból"},
     {"id":"e","text":"utrata funkcji"}
   ]'::jsonb,
 'c',
 'Klasyczne miejscowe objawy zapalenia to pięć cech: **rubor** (zaczerwienienie), **calor** (wzmożone ucieplenie), **tumor** (obrzęk), **dolor** (ból) — opisane przez Celsusa, oraz dodana później przez Galena **functio laesa** (utrata/upośledzenie funkcji). Wynikają z rozszerzenia naczyń, wzrostu przepuszczalności i nacieku zapalnego. **Anemia (niedokrwistość)** jest objawem **ogólnym, układowym** i nie należy do podstawowej miejscowej pentady zapalenia. Stąd w pytaniu typu „nie należy” to właśnie ona jest wyjątkiem.',
 NULL, NULL, 'e2019-1', '30'),
('pat-kra-036', 'PAT-KRA',
 'Zator powstały w wyniku wędrówki czopa przeciwnie do prądu krwi to:',
 '[
     {"id":"a","text":"zator wsteczny"},
     {"id":"b","text":"zator skrzyżowany"},
     {"id":"c","text":"zator typowy"},
     {"id":"d","text":"zator prosty"},
     {"id":"e","text":"żadne z powyższych"}
   ]'::jsonb,
 'a',
 '**Zator wsteczny (retrogradny)** powstaje, gdy materiał zatorowy przemieszcza się **przeciwnie do prądu krwi** — np. pod wpływem grawitacji lub wzrostu ciśnienia w klatce piersiowej (kaszel) w układzie żylnym. **Zator skrzyżowany (paradoksalny)** przechodzi z krążenia żylnego do tętniczego przez ubytek w przegrodzie serca (np. PFO). **Zator prosty (typowy)** wędruje zgodnie z prądem krwi. To właśnie ruch przeciw prądowi definiuje zator wsteczny.',
 NULL, NULL, 'e2019-1', '31'),
('pat-nabl-030', 'PAT-NABL',
 'Rak podstawnokomórkowy skóry (carcinoma basocellulare cutis) to:',
 '[
     {"id":"a","text":"nowotwór łagodny skóry"},
     {"id":"b","text":"nowotwór miejscowo złośliwy skóry"},
     {"id":"c","text":"zmiana nienowotworowa skóry"},
     {"id":"d","text":"nowotwór złośliwy tkanek miękkich"},
     {"id":"e","text":"nowotwór miejscowo - złośliwy żuchwy"}
   ]'::jsonb,
 'b',
 '**Rak podstawnokomórkowy (BCC)** to najczęstszy nowotwór skóry, **miejscowo złośliwy** — nacieka i niszczy tkanki miejscowo (twarz, okolice oczu, nos), ale **praktycznie nie daje przerzutów**. Wywodzi się z komórek **warstwy podstawnej** naskórka, rośnie powoli, lecz destrukcyjnie. Mimo nazwy „rak” jego biologia jest pośrednia — stąd określenie miejscowo złośliwy, a nie typowo złośliwy. Nie jest zmianą łagodną, nie dotyczy żuchwy (to **szkliwiak**) ani tkanek miękkich. Czynnikiem ryzyka jest ekspozycja na UV.',
 NULL, NULL, 'e2019-1', '32'),
('pat-nien-031', 'PAT-NIEN',
 'Pojęcie Lipoma oznacza:',
 '[
     {"id":"a","text":"nowotwór złośliwy tkanki tłuszczowej"},
     {"id":"b","text":"nowotwór łagodny tkanki naczyniowej"},
     {"id":"c","text":"nowotwór łagodny tkanki tłuszczowej"},
     {"id":"d","text":"nowotwór łagodny tkanki włóknistej"},
     {"id":"e","text":"zmianę odczynową z tkanki tłuszczowej"}
   ]'::jsonb,
 'c',
 '**Tłuszczak (lipoma)** to najczęstszy **łagodny** nowotwór tkanki miękkiej, zbudowany z dojrzałych **adipocytów**, dobrze odgraniczony i otorebkowany, miękki i przesuwalny w badaniu. Złośliwym odpowiednikiem jest **liposarcoma** (wyklucza A). Łagodny nowotwór tkanki włóknistej to **fibroma**, a naczyniowej — **haemangioma** (opcje B, D). Zmiana odczynowa nie jest nowotworem (wyklucza E). Końcówka „-oma” przy dojrzałej tkance tłuszczowej wskazuje na guz **łagodny**, w odróżnieniu od końcówki „-sarcoma”.',
 NULL, NULL, 'e2019-1', '33'),
('pat-wst-017', 'PAT-WST',
 'Amyloidoza to choroba, która:',
 '[
     {"id":"a","text":"wiąże się z odkładaniem eozynochłonnych włókien kolagenowych"},
     {"id":"b","text":"może towarzyszyć nowotworom złośliwym lub przewlekłym zapaleniom"},
     {"id":"c","text":"jest jednostką należącą do zmian zapalnych"},
     {"id":"d","text":"wiąże się z powiększeniem narządów, dlatego należy do zmian postępowych"},
     {"id":"e","text":"występuje u osób starszych, jako konsekwencja niewydolności serca"}
   ]'::jsonb,
 'b',
 '**Amyloidoza (skrobiawica)** to odkładanie nieprawidłowego, pozakomórkowego białka **amyloidu** o budowie **β-fałdowej** (wykrywanego czerwienią Kongo z dwójłomnością jabłkowozieloną). Postać wtórna (**AA**) **towarzyszy przewlekłym zapaleniom** (RZS, gruźlica) i nowotworom, a postać **AL** szpiczakowi. To zmiana **wsteczna (regresywna)**, nie zapalna ani postępowa — wyklucza to opcje C i D. Amyloid nie jest kolagenem (eliminuje A), a powiększenie narządów wynika z gromadzenia złogów, nie z rozrostu komórek.',
 NULL, NULL, 'e2019-1', '34'),
('pat-wst-018', 'PAT-WST',
 'Na wystąpienie RDS (zespół zaburzeń oddychania noworodka) narażone są:',
 '[
     {"id":"a","text":"noworodki urodzone przed 36 tygodniem ciąży"},
     {"id":"b","text":"noworodki urodzone drogą cięcia cesarskiego, po porodzie pośladkowym lub „ulicznym”"},
     {"id":"c","text":"noworodki matek chorych na cukrzycę"},
     {"id":"d","text":"noworodki urodzone w zamartwicy z niską wartością Apgar"},
     {"id":"e","text":"wszystkie odpowiedzi prawidłowe"}
   ]'::jsonb,
 'e',
 '**RDS** wynika z niedoboru **surfaktantu** produkowanego przez pneumocyty typu II, co prowadzi do niedodmy i błon szklistych. Czynniki ryzyka: **wcześniactwo** (płuca niedojrzałe), **cukrzyca matki** (insulina hamuje dojrzewanie surfaktantu), **cięcie cesarskie** (brak stresu porodowego pobudzającego produkcję) oraz **zamartwica/niska punktacja Apgar**. Wszystkie wymienione sytuacje zwiększają ryzyko, stąd odpowiedź zbiorcza E.',
 NULL, NULL, 'e2019-1', '35'),
('pat-post-019', 'PAT-POST',
 'Hypertrophia to:',
 '[
     {"id":"a","text":"zastąpienie ubytku tkankowego przez bliznę łącznotkankową"},
     {"id":"b","text":"powiększenie narządu lub tkanki wskutek wzrostu ilości jego komórek"},
     {"id":"c","text":"odtworzenie pierwotnej postaci zniszczonych, zużytych części ustroju, czyli całkowity powrót tkanek do stanu poprzedniego pod względem anatomicznym i czynnościowym"},
     {"id":"d","text":"powiększenie narządu lub tkanki wskutek powiększenia jego komórek przy niezmienionej ich ilości"},
     {"id":"e","text":"pojawienie się komórek morfologicznie i czynnościowo niezróżnicowanych"}
   ]'::jsonb,
 'd',
 '**Hypertrophia (przerost)** to powiększenie narządu przez **wzrost objętości pojedynczych komórek**, przy **niezmienionej ich liczbie** — typowe dla tkanek o ograniczonym potencjale podziałowym (mięsień sercowy w nadciśnieniu, mięśnie szkieletowe pod wpływem treningu). Opcja B opisuje **hyperplazję** (wzrost liczby komórek), C — **regenerację** (pełna odbudowa), A — **reparację** (gojenie przez bliznę), a E — cechy **anaplazji**. Istotą przerostu są większe komórki przy tej samej ich liczbie.',
 NULL, NULL, 'e2019-1', '36'),
('pat-zap-028', 'PAT-ZAP',
 'Przykładem zapalenia wytwórczego przewlekłego z rozplemem tkanki łącznej jest:',
 '[
     {"id":"a","text":"kłykciny kończyste"},
     {"id":"b","text":"kłębuszkowe zapalenie nerek"},
     {"id":"c","text":"włóknikowe zapalenie osierdzia"},
     {"id":"d","text":"marskość wątroby"},
     {"id":"e","text":"polipowate zapalenie błony śluzowej jamy nosowej"}
   ]'::jsonb,
 'd',
 '**Marskość wątroby** to klasyczne zapalenie **wytwórcze (proliferacyjne) przewlekłe** z włóknieniem — przewlekłe uszkodzenie pobudza **komórki gwiaździste (Ito)** do **rozplemu tkanki łącznej**, tworząc przegrody włókniste i guzki regeneracyjne, które zaburzają architekturę narządu. Kłykciny i polip nosa to rozrost nabłonka/podścieliska o innym charakterze, **KZN** to zapalenie kłębuszków, a włóknikowe zapalenie osierdzia jest **wysiękowe**, nie wytwórcze. Marskość jest modelowym przykładem przewlekłego włóknienia narządu.',
 NULL, NULL, 'e2019-1', '37'),
('pat-wst-019', 'PAT-WST',
 'Erosio (nadżerka) to:',
 '[
     {"id":"a","text":"głęboki ubytek zmienionej chorobowo, pokrywnej tkanki nabłonkowej, przekraczający błonę podstawną i wnikający w podścielisko"},
     {"id":"b","text":"powierzchowny ubytek nabłonka błony śluzowej, nieprzekraczający błony podstawnej"},
     {"id":"c","text":"klinowaty ubytek zmienionej chorobowo, pokrywnej tkanki nabłonkowej, przekraczający błonę podstawną i wnikający w podścielisko"},
     {"id":"d","text":"powierzchowny ubytek zmienionej chorobowo, pokrywnej tkanki nabłonkowej, przekraczający błonę podstawną i wnikający w podścielisko"},
     {"id":"e","text":"żadne z powyższych"}
   ]'::jsonb,
 'b',
 '**Nadżerka (erosio)** to **powierzchowny** ubytek nabłonka **nieprzekraczający błony podstawnej** — goi się bez blizny, bo zachowana błona podstawna umożliwia pełną regenerację nabłonka. To odróżnia ją od **owrzodzenia (ulcus)**, które przekracza błonę podstawną, sięga podścieliska i goi się przez bliznę (opcje A, C, D opisują de facto owrzodzenie). Kluczowa cecha nadżerki: brak przekroczenia błony podstawnej.',
 NULL, NULL, 'e2019-1', '38'),
('pat-nien-032', 'PAT-NIEN',
 'Najczęstszy łagodny nowotwór piersi u kobiet w wieku rozrodczym to:',
 '[
     {"id":"a","text":"rak piersi (breast carcinoma)"},
     {"id":"b","text":"naczyniak (haemangioma)"},
     {"id":"c","text":"mięśniak gładkokomórkowy (leiomyoma)"},
     {"id":"d","text":"tłuszczak (lipoma)"},
     {"id":"e","text":"brak prawidłowej odpowiedzi"}
   ]'::jsonb,
 'e',
 'Najczęstszym **łagodnym** nowotworem piersi u młodych kobiet w wieku rozrodczym jest **gruczolakowłókniak (fibroadenoma)** — dobrze odgraniczony, ruchomy, niebolesny guzek powstający z proliferacji elementów **nabłonkowych i podścieliska**, wrażliwy hormonalnie (rośnie w ciąży). Ponieważ **nie wymieniono go** wśród opcji A-D (rak piersi jest złośliwy, a naczyniak, mięśniak gładkokomórkowy i tłuszczak nie są typowymi nowotworami piersi), jedyną prawidłową odpowiedzią jest E — brak właściwej opcji wśród podanych.',
 NULL, NULL, 'e2019-1', '39'),
('pat-nabl-031', 'PAT-NABL',
 'Przykładem nowotworu miejscowo złośliwego jest:',
 '[
     {"id":"a","text":"rak podstawnokomórkowy"},
     {"id":"b","text":"gruczolak jelita grubego"},
     {"id":"c","text":"szkliwiak"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"A i C"}
   ]'::jsonb,
 'e',
 'Nowotwory **miejscowo złośliwe** naciekają i niszczą tkanki miejscowo, ale **nie dają przerzutów** odległych. Należą do nich **rak podstawnokomórkowy (BCC)** skóry oraz **szkliwiak (ameloblastoma)** kości szczęk — oba rosną destrukcyjnie i nawrotowo w miejscu pierwotnym, lecz nie metastazują. **Gruczolak jelita grubego** to nowotwór **łagodny** (choć przedrakowy, na drodze sekwencji gruczolak-rak), więc nie spełnia kryterium miejscowej złośliwości, co eliminuje opcje B i D. Prawidłowy zestaw to A i C.',
 NULL, NULL, 'e2019-1', '40'),
('pat-nabl-032', 'PAT-NABL',
 'Wybierz prawidłowe odpowiedzi dotyczące skali TNM:
1. skala służy ocenie histopatologicznego stopnia zróżnicowania nowotworu;
2. skala służy ocenie klinicznego zaawansowania każdej choroby nowotworowej (łagodnej, złośliwej, miejscowo złośliwej);
3. skala służy ocenie klinicznego zaawansowania nowotworów złośliwych;
4. skrót TNM pochodzi od ocenianych 3 elementów: guza nowotworowego (T), przerzutów do węzłów chłonnych (N), przerzutów narządowych (M):',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"1, 4"},
     {"id":"c","text":"3, 4"},
     {"id":"d","text":"2, 4"},
     {"id":"e","text":"4"}
   ]'::jsonb,
 'c',
 'Skala **TNM** ocenia **kliniczne zaawansowanie nowotworów złośliwych** (stwierdzenie 3), nie obejmuje nowotworów łagodnych ani miejscowo złośliwych, co wyklucza opcję 2. Skrót oznacza trzy elementy: **T** – guz pierwotny i jego wielkość (tumor), **N** – zajęcie regionalnych węzłów chłonnych (nodi), **M** – przerzuty odległe, narządowe (metastases) (stwierdzenie 4). Histopatologiczny stopień **zróżnicowania** komórek to osobny parametr — **grading (G)**, niezależny od TNM, co eliminuje stwierdzenie 1. Poprawny zestaw to 3 i 4.',
 NULL, NULL, 'e2019-1', '41'),
('pat-wst-020', 'PAT-WST',
 'Necrosis caseosa:',
 '[
     {"id":"a","text":"jest to martwica serowata"},
     {"id":"b","text":"powstaje w bogatokomórkowych i słabo unaczynionych tkankach pod wpływem czynników egzogennych"},
     {"id":"c","text":"występuje w przebiegu gruźlicy i w niektórych nowotworach złośliwych"},
     {"id":"d","text":"histologicznie martwa tkanka jest całkowicie amorficzna, homogenna, kwasochłonna"},
     {"id":"e","text":"wszystkie prawdziwe"}
   ]'::jsonb,
 'e',
 '**Martwica serowata (necrosis caseosa)** to szczególna postać martwicy o serowatym, kruchym wyglądzie makroskopowym. Powstaje w tkankach **słabo unaczynionych** pod wpływem czynników egzogennych, jest typowa dla **gruźlicy** (centrum gruzełka), kiły i niektórych nowotworów. Histologicznie martwa tkanka jest **bezpostaciowa, homogenna i kwasochłonna**, bez zachowanej struktury komórkowej. Wszystkie cztery opisy są prawdziwe, stąd odpowiedź E.',
 NULL, NULL, 'e2019-1', '42'),
('pat-nabl-033', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym jelita grubego u osób dorosłych jest:',
 '[
     {"id":"a","text":"melanoma"},
     {"id":"b","text":"lymphoma"},
     {"id":"c","text":"leiomyosarcoma"},
     {"id":"d","text":"adenocarcinoma"},
     {"id":"e","text":"adenoma"}
   ]'::jsonb,
 'd',
 '**Gruczolakorak (adenocarcinoma)** stanowi zdecydowaną większość (>90%) nowotworów złośliwych jelita grubego — rozwija się głównie na drodze **sekwencji gruczolak-rak** z polipów gruczolakowych (mutacje **APC, KRAS, TP53**). **Adenoma** (gruczolak) to zmiana **łagodna**, choć przedrakowa, więc nie jest nowotworem złośliwym i stanowi pułapkę nazewniczą. Czerniak, chłoniak i mięśniakomięsak gładkokomórkowy występują w jelicie grubym rzadko. Gruczolakorak pozostaje dominującym histologicznie rakiem jelita grubego.',
 NULL, NULL, 'e2019-1', '43'),
('pat-nien-033', 'PAT-NIEN',
 'Fałszywe stwierdzenie na temat chłoniaków to:',
 '[
     {"id":"a","text":"chłoniaki to nowotwory złośliwe układu chłonnego"},
     {"id":"b","text":"chłoniaki dzielą się na chłoniaki nieziarnicze i chłoniaka ziarniczego (ziarnica złośliwa)"},
     {"id":"c","text":"chłoniaki nie są zmianami rozrostowymi układu chłonnego o charakterze nienowotworowym"},
     {"id":"d","text":"chłoniak to nowotwór łagodny układu chłonnego"},
     {"id":"e","text":"chłoniak ziarniczy to chłoniak Hodgkina"}
   ]'::jsonb,
 'd',
 'Pytanie szuka stwierdzenia **fałszywego**. Chłoniaki to zawsze nowotwory **złośliwe** układu chłonnego — twierdzenie, że są „nowotworem **łagodnym**” (D) jest błędne i to ono jest szukaną odpowiedzią. Prawdziwe są pozostałe: dzielą się na **nieziarnicze (NHL)** i **ziarnicze (Hodgkina)**, ziarnica = chłoniak Hodgkina z komórkami **Reed-Sternberga**, a podwójne przeczenie w opcji C (nie są zmianami nienowotworowymi) również jest prawdziwe. Złośliwy charakter wynika z klonalnego rozrostu limfocytów.',
 NULL, NULL, 'e2019-1', '44'),
('pat-zap-029', 'PAT-ZAP',
 'Wskaż autoprzeciwciała najbardziej charakterystyczne dla zespołu Sjögrena:',
 '[
     {"id":"a","text":"czynnik reumatoidalny (RF)"},
     {"id":"b","text":"przeciwciała anty-SS-A i anty-SS-B"},
     {"id":"c","text":"przeciwciała typu ANCA"},
     {"id":"d","text":"przeciwciała anty-dsDNA"},
     {"id":"e","text":"przeciwciała anty-Jo 1"}
   ]'::jsonb,
 'b',
 '**Anty-SS-A (Ro)** i **anty-SS-B (La)** są najbardziej charakterystyczne dla **zespołu Sjögrena** — autoimmunologicznego zapalenia gruczołów wydzielania zewnętrznego (ślinowych, łzowych), dającego suchość oczu i jamy ustnej (zespół **sicca**). Naciek limfocytarny niszczy gruczoły. **RF** bywa dodatni, lecz jest mało swoisty. **Anty-dsDNA** wskazują na SLE, **ANCA** na zapalenia naczyń (np. ziarniniakowatość), a **anty-Jo1** na zapalenie wielomięśniowe. Zespół zwiększa ryzyko chłoniaka MALT.',
 NULL, NULL, 'e2019-1', '45'),
('pat-przed-015', 'PAT-PRZED',
 'Przykładami stanów przedrakowych są:
1. OIN (oral intraepithelial neoplasia);
2. gruczolak jelita grubego (adenoma coli);
3. szkliwiak (ameloblastoma);
4. naczyniak (haemangioma);
5. marskość wątroby (cirrhosis hepatis):',
 '[
     {"id":"a","text":"1, 2, 5"},
     {"id":"b","text":"3, 4, 5"},
     {"id":"c","text":"1, 2, 3, 4, 5"},
     {"id":"d","text":"2, 3, 4"},
     {"id":"e","text":"1, 2, 3"}
   ]'::jsonb,
 'a',
 'Stany przedrakowe to zmiany istotnie zwiększające ryzyko rozwoju raka: **wewnątrznabłonkowa neoplazja jamy ustnej (OIN)** → rak płaskonabłonkowy, **gruczolak jelita** (adenoma coli) → gruczolakorak na drodze sekwencji gruczolak-rak, oraz **marskość wątroby** → rak wątrobowokomórkowy (HCC). **Szkliwiak** jest nowotworem miejscowo złośliwym, a nie stanem przedrakowym, natomiast **naczyniak** to łagodna zmiana naczyniowa pozbawiona potencjału złośliwienia — oba nie należą do stanów przedrakowych. Poprawny zestaw to 1, 2, 5.',
 NULL, NULL, 'e2019-1', '46'),
('pat-zap-030', 'PAT-ZAP',
 'Guzki Aschoffa są charakterystyczne dla:',
 '[
     {"id":"a","text":"kłębuszkowego zapalenia nerek"},
     {"id":"b","text":"reumatycznego zapalenia wsierdzia"},
     {"id":"c","text":"guzkowego zapalenia tętnic"},
     {"id":"d","text":"wola limfocytarnego tarczycy"},
     {"id":"e","text":"sarkoidozy"}
   ]'::jsonb,
 'b',
 '**Guzki Aschoffa** to patognomoniczne ziarniniaki **gorączki reumatycznej** — ogniska martwicy włóknikowatej otoczone makrofagami (komórki Aniczkowa o „gąsienicowatej” chromatynie) i limfocytami, lokalizujące się w **sercu** (mięsień, wsierdzie). Stanowią morfologiczny wykładnik reumatycznego zapalenia serca po zakażeniu paciorkowcem grupy A. Nie występują w KZN, PAN, Hashimoto ani sarkoidozie.',
 NULL, NULL, 'e2019-1', '47'),
('pat-zap-031', 'PAT-ZAP',
 'Do objawów kiły późnej zalicza się:',
 '[
     {"id":"a","text":"wiąd rdzenia"},
     {"id":"b","text":"wrzód pierwotny"},
     {"id":"c","text":"guz Pancoasta"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'a',
 '**Wiąd rdzenia (tabes dorsalis)** to objaw **kiły późnej (trzeciorzędowej)** — kiła układu nerwowego z degeneracją sznurów tylnych rdzenia kręgowego, dająca zaburzenia czucia głębokiego i ataksję. **Wrzód pierwotny (objaw twardy, sclerosis primaria)** cechuje kiłę **pierwszorzędową**, więc nie pasuje (wyklucza opcje D i E). **Guz Pancoasta** to rak szczytu płuca, zupełnie niezwiązany z kiłą. Inne zmiany późne to **kilaki (gummata)** i kiła sercowo-naczyniowa (tętniak aorty).',
 NULL, NULL, 'e2019-1', '48'),
('pat-kra-037', 'PAT-KRA',
 'Zaznacz nieprawdziwe stwierdzenie dotyczące skrzepu i zakrzepu:
1. skrzeplina jest synonimem skrzepu;
2. zakrzep powstaje w naczyniach za życia, natomiast skrzep powstaje za życia pozanaczyniowo, a po śmierci w naczyniach;
3. zakrzep powstaje za życia pozanaczyniowo oraz po śmierci w naczyniach, natomiast skrzep powstaje w naczyniach za życia;
4. najczęstszym zejściem zakrzepu jest jego organizacja;
5. czynniki sprzyjające powstawaniu zakrzepów opisuje triada Virchowa:',
 '[
     {"id":"a","text":"1, 4"},
     {"id":"b","text":"2, 4, 5"},
     {"id":"c","text":"3, 4, 5"},
     {"id":"d","text":"1, 3"},
     {"id":"e","text":"4, 5"}
   ]'::jsonb,
 'd',
 'Pytanie szuka stwierdzeń **nieprawdziwych**. **Skrzeplina = zakrzep** (thrombus), a NIE skrzep (coagulum) — więc utożsamienie skrzepliny ze skrzepem (1) jest fałszywe. **Zakrzep** powstaje **w naczyniach za życia** (przy zaburzeniach krzepnięcia), natomiast skrzep tworzy się pozanaczyniowo lub pośmiertnie w naczyniach — stwierdzenie (3) **odwraca** te definicje, więc też jest fałszywe. Prawdziwe pozostają: **organizacja** jako najczęstsze zejście zakrzepu (4) oraz **triada Virchowa** (5). Zestaw fałszywych to 1 i 3.',
 NULL, NULL, 'e2019-1', '49'),
('pat-nien-034', 'PAT-NIEN',
 'Neurofibroma (nerwiakowłókniak):',
 '[
     {"id":"a","text":"jest łagodnym nowotworem włókien nerwowych osiowych, lemocytów i tkanki łącznej"},
     {"id":"b","text":"nie może być usunięty bez przerwania ciągłości zajętego nerwu"},
     {"id":"c","text":"makroskopowo często widoczne są niezbyt duże mnogie guzki, występujące w powłokach, koloru „kawy z mlekiem”"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"A, B, C"}
   ]'::jsonb,
 'e',
 '**Nerwiakowłókniak** to **łagodny** guz osłonki nerwu zbudowany z **komórek Schwanna (lemocytów)**, fibroblastów i włókien osiowych — przerastających nerw, przez co **nie da się go wyłuszczyć bez przerwania jego ciągłości** (odróżnia od osłoniaka). W **nerwiakowłókniakowatości typu 1** występują mnogie guzki skórne i plamy **café-au-lait** („kawy z mlekiem”). Wszystkie trzy stwierdzenia są prawdziwe, stąd odpowiedź E.',
 NULL, NULL, 'e2019-1', '50');

-- 3) PRZELICZ LICZNIKI (wszystkie 4 batche)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions WHERE topic_id IN ('PAT-KRA', 'PAT-WST', 'PAT-POST', 'PAT-PRZED', 'PAT-NABL', 'PAT-NIEN', 'PAT-ZAP') GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
