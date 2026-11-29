-- ============================================================
-- BATCH: e2019-1  ·  stoma-patologia  (PIĄTY batch patomorfologii)
-- Patomorfologia rok 2 stomatologia — 50 pytań, 7 tematów
-- Author: Claude            Date: 2026-06-11
-- Źródło: PATOMORSTO-e2018-1.txt (egzamin Darka, ID globalne 190-239)
-- source_code = oryginalny NR_LOKALNY (1-50) tego batcha
-- NUMERACJA ID kontynuuje po 4 poprzednich batchach (pat-kra od 038, pat-nabl od 034, itd.) - brak kolizji.
-- Walidacja: 50 pyt, numeracja źródła ciągła 1-50, klucz A-E=11/12/9/9/9, 5 opcji/pyt, brak duplikatów opcji.
-- Wyjaśnienia: wyczyszczone z meta-artefaktów (3 szt.: NR16, NR37, NR39 - usunięto 'autor klucza/autor wskazał').
-- NR37: oryginał Darka miał flagę; klucz uczelniany (neutrofile) skorygowany - po 2 tyg. gojenia zawału kluczowe sa fibroblasty (rozwiazane w tresci).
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
('pat-nabl-034', 'PAT-NABL',
 'Przez pojęcie „carcinoma” należy rozumieć:',
 '[
     {"id":"a","text":"nowotwór łagodny tkanki nabłonkowej"},
     {"id":"b","text":"nowotwór złośliwy pochodzenia mezenchymalnego"},
     {"id":"c","text":"nowotwór złośliwy wywodzący się z tkanki nabłonkowej"},
     {"id":"d","text":"nowotwór wywodzący się z komórek krwiotwórczych"},
     {"id":"e","text":"nieinwazyjny rozrost nabłonka gruczołowego"}
   ]'::jsonb,
 'c',
 '**Carcinoma (rak)** to nowotwór **złośliwy** wywodzący się z tkanki **nabłonkowej** — pokrywającej (rak płaskonabłonkowy, podstawnokomórkowy) lub gruczołowej (gruczolakorak/adenocarcinoma). Cechuje się naciekaniem podścieliska po przekroczeniu **błony podstawnej** oraz zdolnością do przerzutów, głównie drogą chłonną. Złośliwe nowotwory pochodzenia **mezenchymalnego** to mięsaki (sarcoma) — to odróżnia raka od guzów tkanek miękkich, kości i chrząstki.',
 NULL, NULL, 'e2018-1', '1'),
('pat-nien-035', 'PAT-NIEN',
 'Ziarnica złośliwa (lymphogranulomatosis maligna) to:',
 '[
     {"id":"a","text":"odczynowy rozrost grudkowy węzła"},
     {"id":"b","text":"chłoniak nieziarniczy z komórek B"},
     {"id":"c","text":"białaczka limfatyczna przewlekła"},
     {"id":"d","text":"przerzut raka do węzła chłonnego"},
     {"id":"e","text":"chłoniak Hodgkina"}
   ]'::jsonb,
 'e',
 '**Ziarnica złośliwa** to historyczna nazwa **chłoniaka Hodgkina** (lymphogranulomatosis maligna). Cechą diagnostyczną są komórki **Reed-Sternberga** (duże, dwujądrzaste, „sowie oczy”) na tle odczynowego nacieku z limfocytów, eozynofili, plazmocytów i histiocytów. Najczęściej zajmuje węzły **szyjne i śródpiersiowe**, szerząc się przez ciągłość do sąsiednich grup węzłowych. Rokowanie przy wczesnym wykryciu jest dobre — należy do najlepiej uleczalnych nowotworów.',
 NULL, NULL, 'e2018-1', '2'),
('pat-kra-038', 'PAT-KRA',
 'Do miejscowych następstw krwotoku nie należy:',
 '[
     {"id":"a","text":"krwiak uciskający otaczające tkanki"},
     {"id":"b","text":"wstrząs hipowolemiczny"},
     {"id":"c","text":"ognisko krwotoczne z martwicą tkanki"},
     {"id":"d","text":"nasiąkanie krwią (imbibicja) tkanek"},
     {"id":"e","text":"późniejsze odkładanie hemosyderyny"}
   ]'::jsonb,
 'b',
 '**Wstrząs hipowolemiczny** jest następstwem **ogólnoustrojowym** (pokrwotocznym), zależnym od objętości utraconej krwi — nie miejscowym. Pojawia się przy szybkiej utracie znacznej części objętości krwi krążącej. Następstwa **miejscowe** krwotoku to ucisk i zniszczenie tkanek przez krwiak, ognisko krwotoczne, nasiąkanie krwią (imbibicja) oraz wtórne gromadzenie **hemosyderyny**. Pytanie negative-phrased („nie należy”) — szukamy efektu systemowego wśród efektów lokalnych.',
 NULL, NULL, 'e2018-1', '3'),
('pat-nien-036', 'PAT-NIEN',
 '„Lipoma” oznacza:',
 '[
     {"id":"a","text":"nowotwór złośliwy tkanki tłuszczowej"},
     {"id":"b","text":"nowotwór łagodny mięśni gładkich"},
     {"id":"c","text":"złogi tłuszczu w błonie naczyń"},
     {"id":"d","text":"nowotwór łagodny tkanki tłuszczowej"},
     {"id":"e","text":"ogniskowe stłuszczenie narządu miąższowego"}
   ]'::jsonb,
 'd',
 '**Lipoma (tłuszczak)** to **łagodny** nowotwór wywodzący się z dojrzałej tkanki **tłuszczowej** — najczęstszy łagodny guz tkanek miękkich u dorosłych. Jest dobrze odgraniczony, otorebkowany, miękki, ruchomy i niebolesny, zbudowany z dojrzałych adipocytów. Rośnie powoli i rzadko nawraca po wycięciu. Odpowiednik złośliwy to **liposarcoma** (tłuszczakomięsak). Końcówka **-oma** wskazuje guz łagodny, w odróżnieniu od **-sarcoma** dla złośliwych nowotworów mezenchymalnych.',
 NULL, NULL, 'e2018-1', '4'),
('pat-nien-037', 'PAT-NIEN',
 'Najczęstszym mięsakiem dorosłych jest:',
 '[
     {"id":"a","text":"liposarcoma (tłuszczakomięsak)"},
     {"id":"b","text":"rhabdomyosarcoma"},
     {"id":"c","text":"osteosarcoma"},
     {"id":"d","text":"angiosarcoma"},
     {"id":"e","text":"chondrosarcoma"}
   ]'::jsonb,
 'a',
 '**Liposarcoma (tłuszczakomięsak)** należy do najczęstszych mięsaków tkanek miękkich u **dorosłych**, typowo lokalizuje się w głębokich tkankach miękkich kończyn dolnych i przestrzeni zaotrzewnowej. Wywodzi się z tkanki **mezenchymalnej** (komórek tłuszczowych). **Rhabdomyosarcoma** dominuje u dzieci, a **osteosarcoma** to najczęstszy pierwotny złośliwy guz kości u młodych — różnicowanie zależy od wieku i lokalizacji.',
 NULL, NULL, 'e2018-1', '5'),
('pat-nien-038', 'PAT-NIEN',
 'Pojęcie „Haemangioma” oznacza:',
 '[
     {"id":"a","text":"złośliwy nowotwór naczyń krwionośnych"},
     {"id":"b","text":"nowotwór łagodny naczyń chłonnych"},
     {"id":"c","text":"nowotwór łagodny naczyń krwionośnych"},
     {"id":"d","text":"wrodzone poszerzenie naczyń bez rozrostu"},
     {"id":"e","text":"zakrzep zorganizowany w świetle naczynia"}
   ]'::jsonb,
 'c',
 '**Haemangioma (naczyniak krwionośny)** to **łagodny** nowotwór zbudowany z proliferujących naczyń **krwionośnych** — bardzo częsty, zwłaszcza u dzieci (naczyniak truskawkowy) oraz w wątrobie (najczęstszy łagodny guz wątroby). Wyróżnia się postać włośniczkową (capillare) i jamistą (cavernosum). Odpowiednik z naczyń **chłonnych** to lymphangioma, a złośliwy guz naczyń to **angiosarcoma**. Naczyniaki zwykle są dobrze odgraniczone, czerwono-sine, i mogą ulegać samoistnej regresji w pierwszych latach życia dziecka.',
 NULL, NULL, 'e2018-1', '6'),
('pat-wst-021', 'PAT-WST',
 'Stłuszczenie to:',
 '[
     {"id":"a","text":"zewnątrzkomórkowe złogi amyloidu"},
     {"id":"b","text":"odkładanie cholesterolu w ścianie naczyń"},
     {"id":"c","text":"nowotworowy rozrost tkanki tłuszczowej"},
     {"id":"d","text":"gromadzenie hemosyderyny w hepatocytach"},
     {"id":"e","text":"gromadzenie lipidów w cytoplazmie komórek narządów miąższowych (np. wątroby)"}
   ]'::jsonb,
 'e',
 '**Stłuszczenie (steatosis)** to zmiana wsteczna polegająca na nieprawidłowym gromadzeniu **lipidów (triglicerydów)** w **cytoplazmie** komórek narządów **miąższowych**, najczęściej **wątroby**, ale też serca i nerek. Wyróżnia się postać **wielkokropelkową** (alkohol, otyłość, cukrzyca) i **drobnokropelkową** (np. ostre stłuszczenie ciężarnych, zespół Reye’a). Jest potencjalnie odwracalne po usunięciu przyczyny, lecz może postępować do stłuszczeniowego zapalenia i włóknienia.',
 NULL, NULL, 'e2018-1', '7'),
('pat-nabl-035', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym kobiet w Polsce jest:',
 '[
     {"id":"a","text":"rak płuca"},
     {"id":"b","text":"rak jelita grubego"},
     {"id":"c","text":"rak trzonu macicy"},
     {"id":"d","text":"rak piersi"},
     {"id":"e","text":"rak szyjki macicy"}
   ]'::jsonb,
 'd',
 '**Rak piersi (carcinoma mammae)** jest najczęstszym nowotworem złośliwym u **kobiet** w Polsce pod względem zachorowalności. Najczęstszy typ histologiczny to **rak przewodowy naciekający**, wywodzący się z nabłonka przewodów. Czynniki ryzyka: wczesna miesiączka, późna menopauza, bezdzietność, mutacje **BRCA1/BRCA2**. Pod względem **umieralności** kobiet od lat na czoło wysunął się rak **płuca**, co wynika ze wzrostu palenia — warto rozróżniać zachorowalność (pierś) od śmiertelności (płuco).',
 NULL, NULL, 'e2018-1', '8'),
('pat-nien-039', 'PAT-NIEN',
 'Mięsak (sarcoma) to:',
 '[
     {"id":"a","text":"nowotwór złośliwy z tkanki nabłonkowej"},
     {"id":"b","text":"nowotwór łagodny tkanki łącznej"},
     {"id":"c","text":"nowotwór z komórek układu chłonnego"},
     {"id":"d","text":"nowotwór złośliwy pochodzenia mezenchymalnego (tkanek miękkich, kości i chrząstki)"},
     {"id":"e","text":"przedinwazyjny rozrost tkanki mezenchymalnej"}
   ]'::jsonb,
 'd',
 '**Sarcoma (mięsak)** to nowotwór **złośliwy** pochodzenia **mezenchymalnego** — z tkanek miękkich, kostnej i chrzęstnej. W przeciwieństwie do raków szerzy się głównie drogą **krwionośną**, dając wczesne przerzuty do **płuc**. Nazewnictwo tworzy się: tkanka + sarcoma (np. osteosarcoma — kość, liposarcoma — tłuszcz, leiomyosarcoma — mięśnie gładkie). Złośliwy odpowiednik nabłonka to **carcinoma**, szerzący się głównie drogą **chłonną** — to kluczowe rozróżnienie pochodzenia tkankowego nowotworów złośliwych.',
 NULL, NULL, 'e2018-1', '9'),
('pat-kra-039', 'PAT-KRA',
 'Ognisko krwotoczne jest to:',
 '[
     {"id":"a","text":"wylew krwi powodujący ucisk i zniszczenie otaczających tkanek"},
     {"id":"b","text":"punktowy wybroczynowy wylew w skórze"},
     {"id":"c","text":"gromadzenie płynu przesiękowego w tkance"},
     {"id":"d","text":"zakrzep zamykający światło naczynia"},
     {"id":"e","text":"martwica skrzepowa narządu miąższowego"}
   ]'::jsonb,
 'a',
 '**Ognisko krwotoczne** to ograniczony wylew krwi do tkanki, który przez gromadzącą się krew powoduje **ucisk** i **zniszczenie** otaczających struktur. W mózgu, ze względu na zamkniętą przestrzeń czaszki, każdy przyrost objętości szybko podnosi ciśnienie śródczaszkowe i prowadzi do destrukcji tkanki nerwowej oraz powstania jamy poudarowej. Różni się od drobnych **wybroczyn** (petechiae) i większych **podbiegnięć** (sugillationes) rozmiarem oraz efektem masy. Resorpcja przez makrofagi pozostawia złogi **hemosyderyny**.',
 NULL, NULL, 'e2018-1', '10'),
('pat-nabl-036', 'PAT-NABL',
 'Rak podstawnokomórkowy skóry (carcinoma basocellulare) to:',
 '[
     {"id":"a","text":"nowotwór łagodny naskórka"},
     {"id":"b","text":"nowotwór miejscowo złośliwy"},
     {"id":"c","text":"nowotwór dający wczesne przerzuty odległe"},
     {"id":"d","text":"zmiana przedrakowa naskórka"},
     {"id":"e","text":"nowotwór pochodzenia mezenchymalnego"}
   ]'::jsonb,
 'b',
 '**Rak podstawnokomórkowy (BCC)** to nowotwór **miejscowo złośliwy** — nacieka i niszczy miejscowo (zwłaszcza twarz, okolice oczu i nosa), ale niezwykle rzadko daje przerzuty odległe. Jest **najczęstszym** nowotworem złośliwym skóry, silnie związanym z przewlekłą ekspozycją na **UV**. Wywodzi się z komórek warstwy podstawnej naskórka. Rośnie powoli, typowo jako perełkowaty guzek z **teleangiektazjami**, z czasem owrzodziały (ulcus rodens). Mimo „złośliwej” nazwy rokowanie jest bardzo dobre po doszczętnym wycięciu.',
 NULL, NULL, 'e2018-1', '11'),
('pat-zap-032', 'PAT-ZAP',
 '„Pneumocystis carinii (jiroveci)” może wywołać u osób z obniżoną odpornością:',
 '[
     {"id":"a","text":"ropień płuca"},
     {"id":"b","text":"serowaciejące zapalenie płuc"},
     {"id":"c","text":"płatowe włóknikowe zapalenie płuc"},
     {"id":"d","text":"śródmiąższowe zapalenie płuc (tzw. plazmatycznokomórkowe)"},
     {"id":"e","text":"zawał krwotoczny płuca"}
   ]'::jsonb,
 'd',
 '**Pneumocystis jiroveci (dawniej carinii)** to grzyb wywołujący u osób z **immunosupresją** (zwłaszcza AIDS przy CD4<200/µl, chorych leczonych immunosupresyjnie) **śródmiąższowe** zapalenie płuc, historycznie zwane **plazmatycznokomórkowym** ze względu na naciek z plazmocytów w przegrodach. W świetle pęcherzyków gromadzi się pienisty, kwasochłonny wysięk z cystami widocznymi w barwieniu **srebrem (Grocott)**. Klinicznie: suchy kaszel, narastająca duszność i hipoksja, przy skąpych zmianach osłuchowych.',
 NULL, NULL, 'e2018-1', '12'),
('pat-przed-016', 'PAT-PRZED',
 'Które z poniższych są przykładami stanów/zmian przedrakowych:
I. dysplazja nabłonka,
II. gruczolak jelita grubego,
III. naczyniak wątroby?',
 '[
     {"id":"a","text":"tylko I"},
     {"id":"b","text":"I i II"},
     {"id":"c","text":"tylko II"},
     {"id":"d","text":"II i III"},
     {"id":"e","text":"I, II i III"}
   ]'::jsonb,
 'b',
 '**Dysplazja nabłonka** (I) i **gruczolak jelita grubego** (II, adenoma coli) to klasyczne zmiany/stany przedrakowe — gruczolak jest podłożem **sekwencji gruczolak–rak** jelita grubego, a ryzyko zezłośliwienia rośnie z wielkością i typem kosmkowym gruczolaka. **Naczyniak** (III) to łagodny nowotwór naczyniowy bez potencjału złośliwienia, więc nie jest stanem przedrakowym. Stan przedrakowy to taki, na podłożu którego istotnie częściej niż w tkance prawidłowej rozwija się nowotwór złośliwy.',
 NULL, NULL, 'e2018-1', '13'),
('pat-wst-022', 'PAT-WST',
 'Które cechy charakteryzują marskość wątroby (cirrhosis hepatis):
I. włóknienie z przebudową guzkową,
II. nieodwracalność zmian,
III. przyczyną może być przewlekłe wirusowe zapalenie wątroby?',
 '[
     {"id":"a","text":"II i III"},
     {"id":"b","text":"tylko I"},
     {"id":"c","text":"I i II"},
     {"id":"d","text":"tylko III"},
     {"id":"e","text":"I, II i III"}
   ]'::jsonb,
 'e',
 '**Marskość** to nieodwracalna, **rozlana** przebudowa wątroby z **włóknieniem** i tworzeniem **guzków regeneracyjnych** otoczonych pasmami tkanki łącznej, co niszczy prawidłową architekturę zrazikową. Najczęstsze przyczyny to przewlekłe **WZW typu B i C** oraz nadużywanie **alkoholu**. Zaburzony przepływ przez wątrobę prowadzi do **nadciśnienia wrotnego** (żylaki przełyku, wodobrzusze, splenomegalia) oraz niewydolności wątroby (żółtaczka, encefalopatia). Stanowi główne podłoże rozwoju **raka wątrobowokomórkowego (HCC)**.',
 NULL, NULL, 'e2018-1', '14'),
('pat-kra-040', 'PAT-KRA',
 'Najczęstszą konsekwencją ogniska krwotocznego w mózgu jest:',
 '[
     {"id":"a","text":"powstanie jamy poudarowej pokrwotocznej"},
     {"id":"b","text":"zwapnienie ogniska"},
     {"id":"c","text":"całkowita regeneracja neuronów"},
     {"id":"d","text":"ropień mózgu"},
     {"id":"e","text":"bliznowacenie kolagenowe"}
   ]'::jsonb,
 'a',
 'W mózgu zachodzi martwica **rozpływna (kolikwacyjna)**, dlatego po resorpcji ogniska krwotocznego przez makrofagi powstaje **jama poudarowa** (torbiel pokrwotoczna) wypełniona płynem, otoczona glejozą. Tkanka nerwowa **nie regeneruje** się — neurony są komórkami trwałymi (postmitotycznymi). Brak typowej blizny kolagenowej; jej rolę pełni **glejoza** astrocytarna, czyli rozplem astrocytów na obrzeżu ubytku. Złogi **hemosyderyny** nadają ścianom torbieli brunatne (rdzawe) zabarwienie.',
 NULL, NULL, 'e2018-1', '15'),
('pat-przed-017', 'PAT-PRZED',
 'Wybierz prawidłowe stwierdzenie opisujące rogowacenie białe (leukoplakia):',
 '[
     {"id":"a","text":"makroskopowo to biała, dobrze odgraniczona plamka na błonie śluzowej, będąca stanem przedrakowym tylko gdy towarzyszy jej dysplazja"},
     {"id":"b","text":"jest to złośliwy nowotwór nabłonka błony śluzowej"},
     {"id":"c","text":"zawsze ulega zezłośliwieniu niezależnie od obrazu mikroskopowego"},
     {"id":"d","text":"to termin histologiczny oznaczający martwicę nabłonka"},
     {"id":"e","text":"występuje wyłącznie na skórze owłosionej"}
   ]'::jsonb,
 'a',
 '**Leukoplakia** to termin **kliniczny** — biała, dobrze odgraniczona plamka na błonie śluzowej (jamy ustnej, sromu, tarczy szyjki macicy), której nie da się zetrzeć szpatułką. Stanem **przedrakowym** jest tylko wtedy, gdy histologicznie towarzyszy jej **dysplazja** nabłonka; bez dysplazji to zwykła hiperkeratoza o niewielkim ryzyku. Poprawne stwierdzenie łączy więc wygląd makroskopowy plamki z warunkiem obecności dysplazji jako kryterium przedrakowości.',
 NULL, NULL, 'e2018-1', '16'),
('pat-nabl-037', 'PAT-NABL',
 'Wybierz stwierdzenie fałszywie opisujące szkliwiaka (ameloblastoma):',
 '[
     {"id":"a","text":"daje liczne odległe przerzuty krwiopochodne"},
     {"id":"b","text":"jest to nowotwór wywodzący się z nabłonka zębotwórczego"},
     {"id":"c","text":"jest miejscowo złośliwy i nawrotowy"},
     {"id":"d","text":"lokalizuje się najczęściej w żuchwie"},
     {"id":"e","text":"rośnie powoli, niszcząc miejscowo kość"}
   ]'::jsonb,
 'a',
 'Pytanie szuka stwierdzenia **fałszywego**. **Szkliwiak (ameloblastoma)** to nowotwór **miejscowo złośliwy** wywodzący się z nabłonka **zębotwórczego**, najczęściej w **żuchwie** (okolica trzonowców i kąta). Rośnie powoli, nacieka i niszczy kość miejscowo, dając wielokomorowy obraz „baniek mydlanych” w RTG, oraz ma silną skłonność do **nawrotów** po niedoszczętnym wycięciu. Praktycznie jednak **nie daje przerzutów odległych** — dlatego odpowiedź A (liczne przerzuty krwiopochodne) jest fałszywa.',
 NULL, NULL, 'e2018-1', '17'),
('pat-nabl-038', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym mężczyzn w Polsce jest:',
 '[
     {"id":"a","text":"rak płuca"},
     {"id":"b","text":"rak stercza (gruczołu krokowego)"},
     {"id":"c","text":"rak żołądka"},
     {"id":"d","text":"rak jelita grubego"},
     {"id":"e","text":"rak pęcherza moczowego"}
   ]'::jsonb,
 'b',
 'Pod względem **zachorowalności** rak **stercza (gruczołu krokowego)** jest obecnie najczęstszym nowotworem złośliwym u **mężczyzn** w Polsce, wyprzedzając raka płuca. Najczęstszy typ histologiczny to **gruczolakorak** rozwijający się w strefie obwodowej, oceniany w skali **Gleasona**. Pod względem **umieralności** mężczyzn nadal prowadzi rak **płuca** — analogicznie jak u kobiet rozróżniamy zachorowalność (stercz) od śmiertelności (płuco).',
 NULL, NULL, 'e2018-1', '18'),
('pat-kra-041', 'PAT-KRA',
 'Zaznacz prawidłowe stwierdzenia o skrzepie i zakrzepie:
I. zakrzep powstaje w naczyniach za życia, a skrzep za życia pozanaczyniowo i po śmierci w naczyniach,
II. najczęstszym zejściem zakrzepu jest jego organizacja,
III. czynniki sprzyjające zakrzepom opisuje triada Virchowa.',
 '[
     {"id":"a","text":"I i III"},
     {"id":"b","text":"tylko I"},
     {"id":"c","text":"I, II i III"},
     {"id":"d","text":"tylko II"},
     {"id":"e","text":"II i III"}
   ]'::jsonb,
 'c',
 '**Zakrzep (thrombus)** powstaje przyżyciowo w **świetle** naczynia lub serca, natomiast **skrzep (cruor)** tworzy się fizjologicznie poza naczyniami oraz pośmiertnie w naczyniach i jest niezwiązany ze ścianą (I — prawda). Częstym zejściem zakrzepu jest jego **organizacja** z rekanalizacją (II — prawda). **Triada Virchowa** — uszkodzenie śródbłonka, zaburzenia przepływu i nadkrzepliwość — opisuje czynniki sprzyjające zakrzepicy (III — prawda). Wszystkie trzy stwierdzenia są prawdziwe.',
 NULL, NULL, 'e2018-1', '19'),
('pat-zap-033', 'PAT-ZAP',
 'Wybierz prawidłowe odpowiedzi dotyczące zapaleń swoistych:
I. przykładami są gruźlica, sarkoidoza, kiła,
II. synonimem zapaleń swoistych są zapalenia ziarniniakowe,
III. charakteryzują się powstawaniem ziarniny swoistej, czyli ziarniniaków.',
 '[
     {"id":"a","text":"tylko III"},
     {"id":"b","text":"tylko I"},
     {"id":"c","text":"I i II"},
     {"id":"d","text":"I, II i III"},
     {"id":"e","text":"II i III"}
   ]'::jsonb,
 'd',
 '**Zapalenia swoiste** to synonim zapaleń **ziarniniakowych** (II), których istotą jest tworzenie **ziarniniaków** — ograniczonych skupień **komórek nabłonkowatych**, komórek olbrzymich wielojądrowych i otaczających limfocytów (III). Klasyczne przykłady to **gruźlica** (ziarniniak z martwicą serowatą i komórkami Langhansa), **sarkoidoza** (ziarniniaki nieserowaciejące) oraz **kiła** (kilak) (I). Obraz mikroskopowy często pozwala wskazać etiologię — stąd „swoiste”. Wszystkie trzy stwierdzenia są prawdziwe.',
 NULL, NULL, 'e2018-1', '20'),
('pat-wst-023', 'PAT-WST',
 'Przyczyną zaniku nie jest:',
 '[
     {"id":"a","text":"niedotlenienie tkanki"},
     {"id":"b","text":"niedobór składników odżywczych tkanki"},
     {"id":"c","text":"brak czynności (unieruchomienie)"},
     {"id":"d","text":"ucisk na tkankę"},
     {"id":"e","text":"powiększenie komórek przy stałej ich liczbie"}
   ]'::jsonb,
 'e',
 'Pytanie negative-phrased. **Zanik (atrophia)** to zmniejszenie objętości komórki/narządu uprzednio prawidłowo rozwiniętego. Przyczyny: **niedobór** substancji odżywczych, **bezczynność**, **ucisk**, **niedotlenienie**, odnerwienie, brak bodźców hormonalnych. **Powiększenie** komórek przy stałej liczbie to definicja **przerostu (hypertrophia)** — przeciwieństwo zaniku, więc nie może być jego przyczyną. To odróżnia procesy zmniejszające od zwiększających masę tkanki.',
 NULL, NULL, 'e2018-1', '21'),
('pat-post-020', 'PAT-POST',
 'Odrost (regeneratio) to:',
 '[
     {"id":"a","text":"zastąpienie ubytku blizną łącznotkankową"},
     {"id":"b","text":"rozrost nowotworowy komórek macierzystych"},
     {"id":"c","text":"odtworzenie zniszczonych tkanek z całkowitym powrotem do stanu pierwotnego anatomicznie i czynnościowo"},
     {"id":"d","text":"przerost komórek w odpowiedzi na uszkodzenie"},
     {"id":"e","text":"przejście jednego typu nabłonka w inny"}
   ]'::jsonb,
 'c',
 '**Regeneracja (odrost)** to **całkowite** odtworzenie zniszczonych tkanek — powrót do stanu pierwotnego pod względem **anatomicznym** i **czynnościowym (fizjologicznym)**. Możliwa w tkankach o dużej zdolności podziałowej (nabłonki, wątroba, szpik). Gdy pełne odtworzenie nie jest możliwe (tkanki trwałe, np. mięsień sercowy, neurony), ubytek wypełnia **blizna** łącznotkankowa — naprawa przez gojenie, nie regeneracja. Przejście jednego dojrzałego nabłonka w inny to **metaplazja** — odrębny proces adaptacyjny.',
 NULL, NULL, 'e2018-1', '22'),
('pat-wst-024', 'PAT-WST',
 'Po kilku tygodniach unieruchomienia kończyny dolnej stwierdzono zmniejszenie obwodu uda. Doszło do:',
 '[
     {"id":"a","text":"przerostu"},
     {"id":"b","text":"zaniku"},
     {"id":"c","text":"rozrostu"},
     {"id":"d","text":"metaplazji"},
     {"id":"e","text":"hipertrofii kompensacyjnej"}
   ]'::jsonb,
 'b',
 'Zmniejszenie obwodu uda po **unieruchomieniu** to klasyczny **zanik z bezczynności** (atrophia ex inactivitate) mięśni szkieletowych. Brak bodźców mechanicznych i obciążenia prowadzi do zmniejszenia objętości włókien mięśniowych (zanik prosty, bez ubytku liczby komórek). Jest **odwracalny** po przywróceniu aktywności i rehabilitacji. Przeciwieństwem byłby **przerost** roboczy mięśni u sportowca — tu kierunek zmiany jest odwrotny, stąd odpowiedź „zanik”.',
 NULL, NULL, 'e2018-1', '23'),
('pat-wst-025', 'PAT-WST',
 '49-letni mężczyzna przeszedł zawał mięśnia sercowego wskutek zamknięcia tętnicy wieńcowej zstępującej. Ten typ martwicy mięśnia sercowego jest:',
 '[
     {"id":"a","text":"martwicą rozpływną"},
     {"id":"b","text":"martwicą serowatą"},
     {"id":"c","text":"martwicą skrzepową"},
     {"id":"d","text":"martwicą enzymatyczną"},
     {"id":"e","text":"zgorzelą gazową"}
   ]'::jsonb,
 'c',
 'Zawał serca to **martwica skrzepowa (denaturacyjna, koagulacyjna)** — typowa dla niedokrwienia wszystkich narządów **poza mózgiem**. Niedotlenienie powoduje denaturację białek, która zachowuje początkowo zarys komórek (kwasochłonne „cienie” kardiomiocytów bez jąder). Martwica **rozpływna (kolikwacyjna)** dotyczy mózgu, **serowata** — gruźlicy, **enzymatyczna (Balsera)** — tkanki tłuszczowej w zapaleniu trzustki. Mechanizm: zamknięcie naczynia → niedokrwienie → koagulacja białek tkankowych.',
 NULL, NULL, 'e2018-1', '24'),
('pat-wst-026', 'PAT-WST',
 'Amyloidoza to choroba, która należy do:',
 '[
     {"id":"a","text":"zmian postępowych o charakterze rozrostu"},
     {"id":"b","text":"zmian wstecznych o charakterze zwyrodnień"},
     {"id":"c","text":"zapaleń swoistych"},
     {"id":"d","text":"nowotworów nienabłonkowych"},
     {"id":"e","text":"zaburzeń w krążeniu"}
   ]'::jsonb,
 'b',
 '**Amyloidoza** to **zmiana wsteczna** o charakterze **zwyrodnienia** — pozakomórkowe odkładanie nieprawidłowego, włókienkowego białka **amyloidu** o strukturze **β-harmonijki**. Barwi się **czerwienią Kongo** dając dwójłomność jabłkowozieloną w świetle spolaryzowanym. Odkłada się m.in. w nerkach, sercu, wątrobie, śledzionie, upośledzając ich funkcję przez ucisk i zanik miąższu. Należy do zwyrodnień białkowych zewnątrzkomórkowych.',
 NULL, NULL, 'e2018-1', '25'),
('pat-post-021', 'PAT-POST',
 'Przerost (hypertrophia) to:',
 '[
     {"id":"a","text":"powiększenie narządu/tkanki wskutek powiększenia komórek przy niezmienionej ich liczbie"},
     {"id":"b","text":"powiększenie narządu wskutek wzrostu liczby komórek"},
     {"id":"c","text":"zmniejszenie objętości komórek"},
     {"id":"d","text":"zastąpienie komórek tkanką łączną"},
     {"id":"e","text":"zmiana jednego typu komórek w inny"}
   ]'::jsonb,
 'a',
 '**Przerost (hypertrophia)** to powiększenie narządu lub tkanki przez zwiększenie **rozmiaru** komórek przy **niezmienionej ich liczbie**. Dotyczy głównie komórek o ograniczonej zdolności podziału, np. **mięśnia sercowego** (np. w nadciśnieniu) i mięśni szkieletowych (przerost roboczy u sportowca). Może być fizjologiczny lub patologiczny. Należy odróżniać go od **rozrostu (hyperplasia)**, który oznacza wzrost **liczby** komórek. Oba procesy często współistnieją, np. w macicy ciężarnej.',
 NULL, NULL, 'e2018-1', '26'),
('pat-przed-018', 'PAT-PRZED',
 'Wybierz fałszywe stwierdzenie na temat dysplazji w nabłonku wielowarstwowym płaskim (np. jamy ustnej):',
 '[
     {"id":"a","text":"jest zmianą potencjalnie odwracalną"},
     {"id":"b","text":"oznacza zaburzenia dojrzewania i atypię komórek nabłonka"},
     {"id":"c","text":"może być małego, średniego lub dużego stopnia"},
     {"id":"d","text":"dysplazja dużego stopnia obejmuje całą grubość nabłonka"},
     {"id":"e","text":"synonimem dysplazji jest rak inwazyjny"}
   ]'::jsonb,
 'e',
 'Pytanie szuka stwierdzenia **fałszywego**. **Dysplazja** to zaburzenie dojrzewania z **atypią** komórkową, ograniczone do nabłonka, **nieprzekraczające błony podstawnej** — dzieli się na małego, średniego i dużego stopnia (pełna grubość = rak in situ). Może się cofnąć po usunięciu czynnika. **Rak inwazyjny** nacieka podścielisko przez błonę podstawną — to całkiem inna jakość, więc utożsamianie go z dysplazją jest fałszywe.',
 NULL, NULL, 'e2018-1', '27'),
('pat-nien-040', 'PAT-NIEN',
 'Fałszywe stwierdzenie na temat chłoniaków to:',
 '[
     {"id":"a","text":"wywodzą się z komórek limfoidalnych"},
     {"id":"b","text":"chłoniak to nowotwór łagodny układu chłonnego"},
     {"id":"c","text":"dzielą się na ziarnicze (Hodgkina) i nieziarnicze"},
     {"id":"d","text":"mogą zajmować węzły chłonne i lokalizacje pozawęzłowe"},
     {"id":"e","text":"są nowotworami złośliwymi"}
   ]'::jsonb,
 'b',
 'Pytanie szuka stwierdzenia **fałszywego**. **Chłoniaki (lymphoma)** to nowotwory **złośliwe** układu chłonnego wywodzące się z **limfocytów** i ich prekursorów (komórek B, T lub NK). Dzielą się na **Hodgkina** (ziarnicze, z komórkami Reed-Sternberga) i **nieziarnicze (NHL)**. Mogą zajmować węzły chłonne oraz lokalizacje **pozawęzłowe** (przewód pokarmowy, skóra, OUN). Klinicznie dają limfadenopatię i objawy ogólne (gorączka, poty, chudnięcie). Określenie chłoniaka jako guza **łagodnego** jest błędne — z definicji są złośliwe.',
 NULL, NULL, 'e2018-1', '28'),
('pat-post-022', 'PAT-POST',
 'Do gojenia tkanek przez rychłozrost (zrost pierwotny) dochodzi najczęściej w ranach:
I. niezakażonych,
II. ciętych,
III. o brzegach ściśle przylegających.',
 '[
     {"id":"a","text":"I i II"},
     {"id":"b","text":"tylko I"},
     {"id":"c","text":"I, II i III"},
     {"id":"d","text":"tylko III"},
     {"id":"e","text":"II i III"}
   ]'::jsonb,
 'c',
 '**Gojenie przez rychłozrost (per primam intentionem)** zachodzi w ranach **czystych (niezakażonych)**, **ciętych**, o gładkich, **ściśle przylegających** brzegach (np. chirurgicznych zszytych). Ubytek jest minimalny, blizna delikatna. Przeciwieństwem jest gojenie **przez ziarninowanie (per secundam)** — w ranach zakażonych, z ubytkiem tkanki i rozejściem brzegów, dające większą bliznę. Wszystkie wymienione warunki sprzyjają zrostowi pierwotnemu.',
 NULL, NULL, 'e2018-1', '29'),
('pat-post-023', 'PAT-POST',
 'Rozrost (hyperplasia) to:',
 '[
     {"id":"a","text":"zmniejszenie liczby komórek narządu"},
     {"id":"b","text":"powiększenie komórek przy stałej ich liczbie"},
     {"id":"c","text":"powiększenie narządu/tkanki wskutek wzrostu liczby komórek"},
     {"id":"d","text":"martwica komórek miąższowych"},
     {"id":"e","text":"zastąpienie miąższu tkanką tłuszczową"}
   ]'::jsonb,
 'c',
 '**Rozrost (hyperplasia)** to powiększenie narządu lub tkanki przez wzrost **liczby** komórek wskutek wzmożonej proliferacji. Dotyczy tkanek zdolnych do podziałów (np. endometrium, stercz, sutek). Należy odróżniać go od **przerostu (hypertrophia)** — wzrostu **rozmiaru** komórek. Może być fizjologiczny (hormonalny, np. gruczołu sutkowego w ciąży) lub patologiczny (np. **rozrost endometrium** przy nadmiarze estrogenów). Niektóre postacie rozrostu patologicznego bywają podłożem rozwoju nowotworu.',
 NULL, NULL, 'e2018-1', '30'),
('pat-zap-034', 'PAT-ZAP',
 'W przebiegu zmian gruźliczych o charakterze ziarniniaków cechą stałą jest:',
 '[
     {"id":"a","text":"martwica serowata"},
     {"id":"b","text":"martwica rozpływna"},
     {"id":"c","text":"ropienie z neutrofilami"},
     {"id":"d","text":"zwapnienie dystroficzne od początku"},
     {"id":"e","text":"tworzenie torbieli"}
   ]'::jsonb,
 'a',
 'Charakterystyczną i stałą cechą ziarniniaka **gruźliczego** jest centralna **martwica serowata (caseosa)** — bezpostaciowa, kwasochłonna, makroskopowo serowata. Otacza ją wał komórek **nabłonkowatych**, komórek olbrzymich **Langhansa** (jądra w podkowę) i limfocytów. Mechanizm to nadwrażliwość **typu IV** na prątki. Zwapnienie pojawia się dopiero później jako zejście — to martwica serowata, nie zwapnienie, jest cechą stałą.',
 NULL, NULL, 'e2018-1', '31'),
('pat-nien-041', 'PAT-NIEN',
 'Najczęstszym nowotworem złośliwym kości u dzieci jest:',
 '[
     {"id":"a","text":"chrzęstniakomięsak (chondrosarcoma)"},
     {"id":"b","text":"kostniakomięsak (osteosarcoma)"},
     {"id":"c","text":"szpiczak mnogi"},
     {"id":"d","text":"kostniak (osteoma)"},
     {"id":"e","text":"przerzut raka do kości"}
   ]'::jsonb,
 'b',
 '**Kostniakomięsak (osteosarcoma)** to najczęstszy pierwotny **złośliwy** nowotwór kości u **dzieci i młodzieży**, lokalizujący się typowo w okolicy przynasad kości długich (kolano — dalsza kość udowa i bliższa piszczel). Komórki nowotworowe wytwarzają **osteoid** (niedojrzałą macierz kostną), co odróżnia go od innych mięsaków. Daje wczesne przerzuty **krwiopochodne do płuc**. **Chondrosarcoma** dotyczy raczej dorosłych, a **szpiczak mnogi** to nowotwór wieku starszego — wiek pacjenta istotnie pomaga w różnicowaniu.',
 NULL, NULL, 'e2018-1', '32'),
('pat-nabl-039', 'PAT-NABL',
 'Najczęstszy łagodny nowotwór piersi u kobiet w wieku rozrodczym to:',
 '[
     {"id":"a","text":"brodawczak wewnątrzprzewodowy"},
     {"id":"b","text":"gruczolakowłókniak (fibroadenoma)"},
     {"id":"c","text":"tłuszczak"},
     {"id":"d","text":"rak przewodowy in situ"},
     {"id":"e","text":"torbiel prosta"}
   ]'::jsonb,
 'b',
 '**Gruczolakowłókniak (fibroadenoma)** to najczęstszy **łagodny** guz piersi u **młodych** kobiet w wieku rozrodczym. Klinicznie: dobrze odgraniczony, ruchomy, niebolesny guzek („mysz sutkowa”). Histologicznie zbudowany z elementu **nabłonkowego** (przewodów) i **podścieliska** łącznotkankowego. Hormonozależny — może rosnąć w ciąży. Rak **in situ** to zmiana złośliwa, a torbiel nie jest nowotworem — stąd wybór fibroadenoma.',
 NULL, NULL, 'e2018-1', '33'),
('pat-nabl-040', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym jelita grubego u dorosłych jest:',
 '[
     {"id":"a","text":"mięsak gładkokomórkowy"},
     {"id":"b","text":"rak płaskonabłonkowy"},
     {"id":"c","text":"rakowiak (guz neuroendokrynny)"},
     {"id":"d","text":"chłoniak"},
     {"id":"e","text":"gruczolakorak (adenocarcinoma)"}
   ]'::jsonb,
 'e',
 '**Gruczolakorak (adenocarcinoma)** stanowi zdecydowaną większość nowotworów złośliwych **jelita grubego**, wywodząc się z nabłonka **gruczołowego** błony śluzowej. Powstaje najczęściej na podłożu **gruczolaka** w **sekwencji gruczolak–rak** (kumulacja mutacji APC, KRAS, TP53). Objawia się krwawieniem i zmianą rytmu wypróżnień. Rak **płaskonabłonkowy** dotyczy raczej kanału **odbytu**, nie jelita grubego. Gruczołowy charakter nabłonka błony śluzowej determinuje typ histologiczny — stąd gruczolakorak.',
 NULL, NULL, 'e2018-1', '34'),
('pat-nabl-041', 'PAT-NABL',
 'Wybierz stwierdzenie fałszywie opisujące nowotwory złośliwe:',
 '[
     {"id":"a","text":"cechują się atypią komórkową"},
     {"id":"b","text":"naciekają otaczające tkanki"},
     {"id":"c","text":"dają przerzuty"},
     {"id":"d","text":"są dobrze odgraniczone i posiadają torebkę"},
     {"id":"e","text":"rosną szybko i niszczą podłoże"}
   ]'::jsonb,
 'd',
 'Pytanie szuka cechy **fałszywej**. Nowotwory **złośliwe** są **źle odgraniczone**, **bez torebki**, **naciekają** otaczające tkanki, **dają przerzuty**, wykazują **atypię** komórkową i wysoką aktywność mitotyczną, rosną szybko i niszczą podłoże. Dobre odgraniczenie i obecność **torebki** to typowe cechy nowotworów **łagodnych** (np. tłuszczak, gruczolakowłókniak) — dlatego przypisanie tych cech nowotworom złośliwym jest fałszywe. Naciekanie i przerzutowanie pozostają głównymi wyznacznikami złośliwości.',
 NULL, NULL, 'e2018-1', '35'),
('pat-zap-035', 'PAT-ZAP',
 'Połącz w pary:
1. komórki Reed-Sternberga,
2. choroba Hashimoto,
3. martwica Balsera,
4. komórki olbrzymie Langhansa z:
I. martwica tkanki tłuszczowej,
II. ziarnica złośliwa,
III. gruźlica,
IV. wole limfocytarne.',
 '[
     {"id":"a","text":"1-II, 2-IV, 3-I, 4-III"},
     {"id":"b","text":"1-III, 2-I, 3-IV, 4-II"},
     {"id":"c","text":"1-IV, 2-III, 3-II, 4-I"},
     {"id":"d","text":"1-I, 2-II, 3-III, 4-IV"},
     {"id":"e","text":"1-II, 2-III, 3-IV, 4-I"}
   ]'::jsonb,
 'a',
 '**Komórki Reed-Sternberga** są patognomoniczne dla **ziarnicy złośliwej** (chłoniaka Hodgkina) → 1-II. **Choroba Hashimoto** to przewlekłe limfocytarne (autoimmunologiczne) zapalenie tarczycy, czyli **wole limfocytarne** → 2-IV. **Martwica Balsera** to enzymatyczna **martwica tkanki tłuszczowej** w ostrym zapaleniu trzustki (saponifikacja przez lipazy) → 3-I. **Komórki olbrzymie Langhansa** (z jądrami ułożonymi w podkowę na obwodzie) są typowe dla ziarniniaka **gruźliczego** → 4-III. Wszystkie skojarzenia dają zestaw A.',
 NULL, NULL, 'e2018-1', '36'),
  -- [info] NR37: oryginał Darka miał flagę; rozbieżność z kluczem uczelnianym rozwiązana w wyjaśnieniu
('pat-post-024', 'PAT-POST',
 '65-letni mężczyzna umiera 2 tygodnie po zawale; w ścianie lewej komory widoczna tworząca się blizna pozawałowa. Które komórki odgrywają najważniejszą rolę w tym etapie gojenia?',
 '[
     {"id":"a","text":"neutrofile"},
     {"id":"b","text":"fibroblasty"},
     {"id":"c","text":"eozynofile"},
     {"id":"d","text":"komórki tuczne"},
     {"id":"e","text":"limfocyty B"}
   ]'::jsonb,
 'b',
 'Po **2 tygodniach** zawału dominuje faza **ziarninowania i bliznowacenia** — najważniejszą rolę odgrywają **fibroblasty (miofibroblasty)** produkujące **kolagen**, wraz z proliferacją naczyń włosowatych. **Neutrofile** dominują w pierwszych dobach (faza ostra), a **makrofagi** sprzątają martwicę w ok. 3.–10. dobie. Dojrzewanie blizny i odkładanie kolagenu to zadanie fibroblastów — dlatego na tym etapie to one są komórkami kluczowymi, a nie neutrofile.',
 NULL, NULL, 'e2018-1', '37'),
('pat-kra-042', 'PAT-KRA',
 'Najczęstszym materiałem zatorowym jest:',
 '[
     {"id":"a","text":"tkanka tłuszczowa"},
     {"id":"b","text":"płyn owodniowy"},
     {"id":"c","text":"zakrzep (skrzeplina)"},
     {"id":"d","text":"powietrze"},
     {"id":"e","text":"komórki nowotworowe"}
   ]'::jsonb,
 'c',
 'Najczęstszym materiałem zatorowym jest oderwany fragment **zakrzepu (skrzepliny)** — zjawisko **zakrzepowo-zatorowości**. Zakrzepy **żył głębokich** kończyn dolnych są źródłem groźnej **zatorowości płucnej**, a zakrzepy tętnicze lub powstające w sercu (np. przy migotaniu przedsionków, na tętniaku pozawałowym) powodują zatory mózgu, nerek i śledziony. Zatory **tłuszczowe**, **płynem owodniowym** (po porodzie), **powietrzne** czy nowotworowe są znacznie rzadsze. Stąd dominującym materiałem zatorowym pozostaje zakrzep.',
 NULL, NULL, 'e2018-1', '38'),
('pat-nabl-042', 'PAT-NABL',
 'Poniższe stwierdzenia dotyczące raka podstawnokomórkowego skóry są prawdziwe z wyjątkiem:',
 '[
     {"id":"a","text":"często daje odległe przerzuty drogą krwionośną"},
     {"id":"b","text":"jest najczęstszym nowotworem złośliwym skóry"},
     {"id":"c","text":"związany jest z ekspozycją na promieniowanie UV"},
     {"id":"d","text":"rośnie powoli, naciekając miejscowo"},
     {"id":"e","text":"typowo lokalizuje się na twarzy"}
   ]'::jsonb,
 'a',
 'Pytanie szuka wyjątku (stwierdzenia **fałszywego**). **Rak podstawnokomórkowy (BCC)** jest **najczęstszym** nowotworem złośliwym skóry, silnie związanym z **UV**, rośnie powoli, nacieka **miejscowo** i typowo zajmuje **twarz** (okolice oczu, nosa). Praktycznie **nie daje przerzutów odległych** — jest miejscowo złośliwy. Dlatego fałszywe (i będące szukaną odpowiedzią) jest twierdzenie o częstych przerzutach krwiopochodnych.',
 NULL, NULL, 'e2018-1', '39'),
('pat-kra-043', 'PAT-KRA',
 'Obrzęk płuc jest typowo spowodowany:',
 '[
     {"id":"a","text":"niewydolnością nerek wyłącznie"},
     {"id":"b","text":"niewydolnością prawokomorową serca"},
     {"id":"c","text":"zatorowością tętnicy płucnej"},
     {"id":"d","text":"nadciśnieniem wrotnym"},
     {"id":"e","text":"niewydolnością lewokomorową serca (np. w przebiegu zawału)"}
   ]'::jsonb,
 'e',
 '**Obrzęk płuc** to gromadzenie płynu najpierw w przegrodach międzypęcherzykowych, potem w świetle **pęcherzyków**. Typowa przyczyna kardiogenna to **niewydolność lewokomorowa** (np. w zawale) — wzrost ciśnienia w lewym przedsionku i żyłach płucnych przenosi się wstecznie na naczynia włosowate płuc. Niewydolność **prawokomorowa** daje obrzęki obwodowe i zastój w krążeniu dużym, a nie obrzęk płuc — stąd kluczowa jest lewa komora.',
 NULL, NULL, 'e2018-1', '40'),
('pat-przed-019', 'PAT-PRZED',
 'Prawdziwy opis raka „carcinoma in situ” obejmuje:
I. wywodzi się z tkanki nabłonkowej,
II. zajmuje całą grubość nabłonka bez przekraczania błony podstawnej,
III. jest rakiem przedinwazyjnym,
IV. nacieka otoczenie i daje przerzuty.',
 '[
     {"id":"a","text":"I, II i III"},
     {"id":"b","text":"I, II, III i IV"},
     {"id":"c","text":"tylko IV"},
     {"id":"d","text":"II i IV"},
     {"id":"e","text":"tylko I"}
   ]'::jsonb,
 'a',
 '**Rak in situ (przedinwazyjny)** wywodzi się z **nabłonka** (I), zajmuje **całą grubość** nabłonka cechami atypii i dysplazji, ale **nie przekracza błony podstawnej** (II), i z definicji jest rakiem **przedinwazyjnym** (III). Ponieważ błona podstawna pozostaje nienaruszona, zmiana **nie nacieka** podścieliska i **nie daje przerzutów** (IV — fałsz), a rokowanie jest **dobre** po doszczętnym wycięciu. Stanowi etap poprzedzający raka inwazyjnego, który powstaje po przerwaniu błony podstawnej. Prawdziwe są więc I, II i III.',
 NULL, NULL, 'e2018-1', '41'),
('pat-nabl-043', 'PAT-NABL',
 'Wybierz prawidłowe odpowiedzi dotyczące skali TNM:
I. służy ocenie klinicznego zaawansowania nowotworów złośliwych,
II. skrót pochodzi od guza (T), przerzutów do węzłów chłonnych (N) i przerzutów narządowych (M).',
 '[
     {"id":"a","text":"tylko I"},
     {"id":"b","text":"tylko II"},
     {"id":"c","text":"I i II"},
     {"id":"d","text":"żadne"},
     {"id":"e","text":"I i II, ale T oznacza typ histologiczny"}
   ]'::jsonb,
 'c',
 '**Skala TNM** służy ocenie klinicznego **zaawansowania (staging)** nowotworów złośliwych (I). Skrót pochodzi od trzech ocenianych cech: **T (tumor)** — guz/jego rozległość lub głębokość naciekania, **N (nodus)** — przerzuty do **regionalnych węzłów chłonnych**, **M (metastases)** — przerzuty **odległe/narządowe** (II). Pozwala to zaszeregować chorego do stopni I–IV. Obie definicje prawdziwe. Staging różni się od **gradingu (G)** — oceny zróżnicowania histologicznego.',
 NULL, NULL, 'e2018-1', '42'),
('pat-post-025', 'PAT-POST',
 '69-letni mężczyzna od 5 lat ma problemy z oddawaniem moczu; urolog stwierdza dwukrotne powiększenie gruczołu krokowego. Jaki proces patologiczny za to odpowiada?',
 '[
     {"id":"a","text":"martwica skrzepowa"},
     {"id":"b","text":"zanik"},
     {"id":"c","text":"metaplazja"},
     {"id":"d","text":"rozrost (hyperplasia)"},
     {"id":"e","text":"dysplazja dużego stopnia"}
   ]'::jsonb,
 'd',
 'Powiększenie stercza u starszego mężczyzny z objawami z dolnych dróg moczowych to **łagodny rozrost stercza (BPH)** — **hyperplasia** elementów gruczołowych i podścieliskowych **strefy przejściowej**, zależna od androgenów (głównie **DHT**). Powiększony gruczoł uciska cewkę sterczową, utrudniając odpływ moczu. Co istotne, **rozrost stercza NIE jest stanem przedrakowym** dla raka stercza — to odrębny proces. Wzrost liczby komórek definiuje rozrost (hyperplasia), a nie przerost (hypertrophia).',
 NULL, NULL, 'e2018-1', '43'),
('pat-post-026', 'PAT-POST',
 'Macica 20-letniej kobiety ma wymiary 7x4x3 cm; pod koniec ciąży 34x18x12 cm. Jaki proces dominująco to tłumaczy?',
 '[
     {"id":"a","text":"obrzęk podścieliska"},
     {"id":"b","text":"rozrost nabłonka endometrium"},
     {"id":"c","text":"zanik mięśniówki"},
     {"id":"d","text":"metaplazja płaskonabłonkowa"},
     {"id":"e","text":"przerost mięśni gładkich macicy (myometrium)"}
   ]'::jsonb,
 'e',
 'Powiększenie macicy ciężarnej to przede wszystkim **przerost (hypertrophia)** komórek mięśni **gładkich myometrium** — zwiększenie ich rozmiaru pod wpływem **estrogenów** i rozciągania, z towarzyszącym mniejszym **rozrostem (hiperplazją)**. To klasyczny przykład przerostu fizjologicznego, hormonozależnego, **odwracalnego** po porodzie (inwolucja macicy). Dominuje powiększenie istniejących miocytów, stąd „przerost mięśniówki”.',
 NULL, NULL, 'e2018-1', '44'),
('pat-nien-042', 'PAT-NIEN',
 'Najczęstszym łagodnym nowotworem tkanek miękkich jest:',
 '[
     {"id":"a","text":"mięśniak gładkokomórkowy (leiomyoma)"},
     {"id":"b","text":"tłuszczak (lipoma)"},
     {"id":"c","text":"naczyniak (haemangioma)"},
     {"id":"d","text":"włókniak (fibroma)"},
     {"id":"e","text":"nerwiak (neurinoma)"}
   ]'::jsonb,
 'b',
 '**Tłuszczak (lipoma)** to najczęstszy **łagodny** nowotwór tkanek miękkich u dorosłych — zbudowany z dojrzałych adipocytów, dobrze odgraniczony, otorebkowany, miękki i niebolesny. Lokalizuje się typowo w tkance podskórnej tułowia, karku i kończyn. Rośnie powoli i rzadko nawraca po doszczętnym wycięciu. Złośliwy odpowiednik to **liposarcoma** (tłuszczakomięsak). Spośród wymienionych łagodnych guzów mezenchymalnych tłuszczak jest najpospolitszy.',
 NULL, NULL, 'e2018-1', '45'),
('pat-wst-027', 'PAT-WST',
 'Które stwierdzenie o zgorzeli miazgi zęba jest nieprawdziwe?',
 '[
     {"id":"a","text":"towarzyszy jej nieprzyjemny zapach"},
     {"id":"b","text":"powstaje wskutek wniknięcia bakterii gnilnych do martwej miazgi"},
     {"id":"c","text":"jest postacią martwicy rozpływnej z gniciem"},
     {"id":"d","text":"jest to zgorzel gazowa wywołana przez Clostridium"},
     {"id":"e","text":"rozwija się na podłożu martwicy miazgi"}
   ]'::jsonb,
 'd',
 'Pytanie szuka stwierdzenia **nieprawdziwego**. **Zgorzel miazgi** to **zgorzel wilgotna** — martwica rozpływna miazgi wtórnie zakażona bakteriami **gnilnymi**, z gniciem białek i charakterystycznym cuchnącym zapachem. Rozwija się na podłożu wcześniejszej martwicy miazgi. **Zgorzel gazowa** to odrębna, ciężka postać wywołana przez beztlenowce z rodzaju **Clostridium** (m.in. C. perfringens), z trzeszczącymi pęcherzykami gazu w tkankach — niezwiązana ze zgorzelą miazgi. Utożsamianie obu jest błędne.',
 NULL, NULL, 'e2018-1', '46'),
('pat-kra-044', 'PAT-KRA',
 'Wybierz prawdziwe stwierdzenia o tętniakach:
I. mogą być źródłem zatorów, bo powstają w nich zakrzepy,
II. tętniak rozwarstwiający aorty to w istocie krwiak śródścienny,
III. częstą przyczyną tętniaka rozwarstwiającego jest nadciśnienie,
IV. tętniak może powstać także w sercu.',
 '[
     {"id":"a","text":"I, II i III"},
     {"id":"b","text":"tylko I i III"},
     {"id":"c","text":"tylko II i IV"},
     {"id":"d","text":"I, II, III i IV"},
     {"id":"e","text":"tylko IV"}
   ]'::jsonb,
 'd',
 'Wszystkie stwierdzenia są prawdziwe. W workowatych/wrzecionowatych **tętniakach** zwalnia przepływ, tworzą się **zakrzepy** przyścienne → źródło zatorów (I). **Tętniak rozwarstwiający** to napływ krwi w ścianę aorty z wytworzeniem **krwiaka śródściennego** i kanału rzekomego (II). Sprzyja mu **nadciśnienie** i osłabienie błony środkowej (III). Tętniak może dotyczyć też **serca** — np. pozawałowy tętniak lewej komory (IV).',
 NULL, NULL, 'e2018-1', '47'),
('pat-nien-043', 'PAT-NIEN',
 'Rhabdomyoma, czyli mięśniak mięśni poprzecznie prążkowanych, to:',
 '[
     {"id":"a","text":"nowotwór złośliwy mięśni poprzecznie prążkowanych"},
     {"id":"b","text":"nowotwór łagodny mięśni poprzecznie prążkowanych"},
     {"id":"c","text":"nowotwór łagodny mięśni gładkich"},
     {"id":"d","text":"nowotwór złośliwy mięśni gładkich"},
     {"id":"e","text":"rozrost reaktywny tkanki mięśniowej"}
   ]'::jsonb,
 'b',
 '**Rhabdomyoma** to **łagodny** nowotwór mięśni **poprzecznie prążkowanych** — rzadki; jego postać sercowa jest najczęstszym pierwotnym guzem serca u dzieci i silnie kojarzona ze **stwardnieniem guzowatym** (tuberous sclerosis). Złośliwy odpowiednik to **rhabdomyosarcoma**, dominujący wśród mięsaków wieku dziecięcego. Łagodny guz mięśni **gładkich** to **leiomyoma**, a jego złośliwa forma to **leiomyosarcoma**. Końcówka **-oma** (bez „sarco-”) wskazuje na charakter łagodny — stąd rhabdomyoma = łagodny guz mięśni prążkowanych.',
 NULL, NULL, 'e2018-1', '48'),
('pat-nien-044', 'PAT-NIEN',
 '18-letnia kobieta: w jajniku lito-torbielowaty guz 10 cm z łojem i włosami; histologicznie niedojrzała tkanka mezenchymalna, niedojrzała chrząstka, mięśnie i tkanka neuroepitelialna. Najbardziej prawdopodobne rozpoznanie:',
 '[
     {"id":"a","text":"ziarniszczak"},
     {"id":"b","text":"potworniak dojrzały (torbiel skórzasta)"},
     {"id":"c","text":"torbiel prosta jajnika"},
     {"id":"d","text":"rak surowiczy jajnika"},
     {"id":"e","text":"potworniak niedojrzały"}
   ]'::jsonb,
 'e',
 'Obecność tkanek z **trzech listków zarodkowych** wskazuje na **potworniaka**, a kluczowa jest **niedojrzała tkanka neuroepitelialna** i inne **niedojrzałe** elementy (chrząstka, mezenchyma) — to cecha **potworniaka niedojrzałego (złośliwego)**. Potworniak **dojrzały** (torbiel skórzasta) zawiera wyłącznie tkanki dojrzałe i jest łagodny. Stopień złośliwości zależy od ilości niedojrzałego neuroepithelium — stąd rozpoznanie potworniaka niedojrzałego.',
 NULL, NULL, 'e2018-1', '49'),
('pat-nabl-044', 'PAT-NABL',
 'Które z poniższych stwierdzeń jest fałszywe?',
 '[
     {"id":"a","text":"w ocenie stopnia zaawansowania klinicznego (staging) bierze się pod uwagę nasilenie martwicy w guzie"},
     {"id":"b","text":"staging ocenia kliniczne zaawansowanie nowotworu"},
     {"id":"c","text":"skala TNM uwzględnia guz, węzły chłonne i przerzuty odległe"},
     {"id":"d","text":"grading ocenia stopień zróżnicowania histologicznego"},
     {"id":"e","text":"stopień zaawansowania ma znaczenie rokownicze"}
   ]'::jsonb,
 'a',
 'Pytanie szuka stwierdzenia **fałszywego**. **Staging** (zaawansowanie kliniczne) opiera się na skali **TNM** — guz/jego rozległość (T), zajęcie węzłów chłonnych (N), przerzuty odległe (M) — i pozwala zaszeregować chorego do stopni I–IV o znaczeniu **rokowniczym** (stage I rokuje najlepiej, IV najgorzej). **Grading** ocenia odrębnie **zróżnicowanie histologiczne** (G). Nasilenie **martwicy** w guzie nie jest składową stagingu TNM (bywa elementem niektórych systemów gradingu) — dlatego stwierdzenie A jest fałszywe.',
 NULL, NULL, 'e2018-1', '50');

-- 3) PRZELICZ LICZNIKI (wszystkie 5 batchy)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions WHERE topic_id IN ('PAT-KRA', 'PAT-WST', 'PAT-POST', 'PAT-PRZED', 'PAT-NABL', 'PAT-NIEN', 'PAT-ZAP') GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
