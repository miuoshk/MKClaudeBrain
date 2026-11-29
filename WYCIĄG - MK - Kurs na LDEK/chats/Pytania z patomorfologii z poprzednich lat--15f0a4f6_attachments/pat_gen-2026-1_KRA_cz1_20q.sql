-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-KRA (Zaburzenia w krążeniu)
-- CZĘŚĆ 1/2 — 20 nowych pytań (pat-kra-052 … pat-kra-071)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii" (red. Drozdzowska, Ziora),
--                      rozdz. II "Zaburzenia w krążeniu" (Drozdzowska, Kiczmer).
-- batch_label = 'gen-2026-1' (pytania generowane AI — odróżnialne od egzaminacyjnych e20XX).
-- source_code = lokalny NR w tej części (1-20).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-KRA max = 051) → start 052, brak kolizji.
-- POLITYKA: wyjaśnienia BEZ odwołań do liter opcji (front tasuje opcje przy renderze).
-- Walidacja: 20 pyt, 5 opcji/pyt, klucz A-E = 4/4/4/4/4, brak duplikatów wobec istniejących 51 KRA.
-- Luki celowo pokryte (niewystępujące w bazie): przekrwienie bierne/wątroba muszkatołowa,
--   tętniaki (prawdziwy/rzekomy/rozwarstwiający), zatory nietypowe (skrzyżowany/gazowy/owodniowy),
--   tętnice anatomicznie vs czynnościowo końcowe, zawał blady vs krwotoczny, mechanizmy obrzęku.
-- UWAGA WALIDATOR (Kasia/Laura): brak flag merytorycznych w tej części.
-- ============================================================

-- 1) TOPIKI (istnieją; ON CONFLICT odświeża metadane, NIE rusza is_active)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-KRA', 'stoma-patologia', 'Zaburzenia w krążeniu', 1, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- 2) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-kra-052', 'PAT-KRA',
 'Przekrwienie bierne (żylne) narządu to:',
 '[
     {"id":"a","text":"zwiększenie objętości krwi wskutek utrudnionego odpływu żylnego z narządu"},
     {"id":"b","text":"zwiększenie objętości krwi wskutek wzmożonego napływu tętniczego do narządu"},
     {"id":"c","text":"ucieczka krwi w pełnym składzie poza łożysko naczyniowe narządu"},
     {"id":"d","text":"miejscowe gromadzenie hemosyderyny po przebytym wynaczynieniu krwi"},
     {"id":"e","text":"martwica narządu spowodowana nagłym ustaniem dopływu krwi tętniczej"}
   ]'::jsonb,
 'a',
 $E$**Przekrwienie bierne (żylne, hyperaemia passiva)** wynika z **utrudnionego odpływu krwi żylnej** z narządu i prowadzi do **zastoju żylnego (venostasis)** – jest zawsze zjawiskiem **patologicznym**. Wzmożony napływ tętniczy to przekrwienie **czynne**, które może być fizjologiczne (praca mięśni, trawienie). Ucieczka krwi poza naczynia to krwotok, a nagłe ustanie dopływu tętniczego prowadzi do zawału. Przewlekły zastój żylny powoduje niedotlenienie, zanik miąższu i wtórne włóknienie narządu.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-kra-053', 'PAT-KRA',
 'Charakterystyczny dwubarwny, wiśniowo-żółty rysunek wątroby muszkatołowej (hepar moschatum) wynika z:',
 '[
     {"id":"a","text":"naprzemiennych ognisk martwicy skrzepowej i rozpływnej w obrębie zrazików"},
     {"id":"b","text":"współistnienia zastoju żylnego w środku zrazika i stłuszczenia jego obwodu"},
     {"id":"c","text":"odkładania złogów amyloidu wokół naczyń zatokowych i w przestrzeniach wrotnych"},
     {"id":"d","text":"przewlekłego nacieku zapalnego z włóknieniem przestrzeni wrotnych narządu"},
     {"id":"e","text":"rozplemu dróg żółciowych z zastojem żółci w kanalikach wewnątrzwątrobowych"}
   ]'::jsonb,
 'b',
 $E$**Wątroba muszkatołowa (hepar moschatum)** powstaje w przewlekłym **przekrwieniu biernym** (zwykle niewydolność prawokomorowa). Część **centralna zrazika** jest wiśniowa wskutek **zastoju krwi** w żyle środkowej i naczyniach zatokowych, a część **obwodowa** żółta wskutek **stłuszczenia** niedotlenionych hepatocytów. Daje to wygląd przypominający przekrojoną gałkę muszkatołową. W dalszym etapie rozwija się stwardnienie zastoinowe (induratio venostatica), gdy zastój utrwala się i pojawia się włóknienie.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-kra-054', 'PAT-KRA',
 'Prawidłowa kolejność etapów przewlekłego przekrwienia biernego wątroby to:',
 '[
     {"id":"a","text":"przekrwienie wczesne → wątroba muszkatołowa → wątroba muszkatołowa zanikowa → stwardnienie zastoinowe"},
     {"id":"b","text":"stwardnienie zastoinowe → wątroba muszkatołowa → przekrwienie wczesne → wątroba zanikowa"},
     {"id":"c","text":"wątroba muszkatołowa → przekrwienie wczesne → stwardnienie zastoinowe → wątroba zanikowa"},
     {"id":"d","text":"wątroba zanikowa → stwardnienie zastoinowe → przekrwienie wczesne → wątroba muszkatołowa"},
     {"id":"e","text":"przekrwienie wczesne → stwardnienie zastoinowe → wątroba muszkatołowa → wątroba zanikowa"}
   ]'::jsonb,
 'a',
 $E$Przewlekłe przekrwienie bierne wątroby przebiega **etapami**: najpierw **przekrwienie wczesne (recens)** – przepełnienie żył środkowych i zatok, potem **wątroba muszkatołowa** – zastój centralny ze stłuszczeniem obwodu zrazika, następnie **postać zanikowa** – maksymalnie poszerzone zatoki uciskają i niszczą beleczki wątrobowe, a na końcu **stwardnienie zastoinowe (induratio venostatica hepatis)** z rozplemem włókien kolagenowych i włóknieniem narządu. Sekwencja odzwierciedla narastanie niedotlenienia i wtórnego zaniku miąższu w długotrwałej niewydolności krążenia.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-kra-055', 'PAT-KRA',
 'Najczęstszą przyczyną przewlekłego przekrwienia biernego wątroby jest:',
 '[
     {"id":"a","text":"zakrzepica żył wątrobowych w przebiegu zespołu Budda-Chiariego"},
     {"id":"b","text":"przewlekła niewydolność prawokomorowa serca prowadząca do zastoju żylnego"},
     {"id":"c","text":"marskość wątroby z nadciśnieniem w układzie żyły wrotnej"},
     {"id":"d","text":"niedrożność dróg żółciowych zewnątrzwątrobowych z zastojem żółci"},
     {"id":"e","text":"przewlekłe wirusowe zapalenie wątroby typu C z włóknieniem"}
   ]'::jsonb,
 'b',
 $E$Najczęstszą przyczyną przewlekłego przekrwienia biernego wątroby jest **przewlekła niewydolność prawokomorowa serca** – utrudniony odpływ krwi z żył wątrobowych powoduje cofanie się krwi i zastój w naczyniach zatokowych. Zakrzepica żył wątrobowych (zespół Budda-Chiariego) to przyczyna **rzadsza**. Marskość, cholestaza i wirusowe zapalenie uszkadzają miąższ innymi mechanizmami niż zastój żylny. Klinicznie szybko narastający zastój może dawać wodobrzusze (ascites), choć zwykle nie upośledza istotnie czynności narządu.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-kra-056', 'PAT-KRA',
 'Tętniak rozwarstwiający aorty (aneurysma dissecans) jest w istocie:',
 '[
     {"id":"a","text":"workowatym uwypukleniem ściany tętnicy mózgowej o wrodzonym podłożu"},
     {"id":"b","text":"wrzecionowatym poszerzeniem całego obwodu aorty na tle miażdżycowym"},
     {"id":"c","text":"zakrzepem przyściennym narastającym na blaszce miażdżycowej aorty"},
     {"id":"d","text":"krwiakiem śródściennym powstałym wskutek wtłoczenia krwi pod błonę wewnętrzną"},
     {"id":"e","text":"workiem o ścianie zbudowanej wyłącznie z tkanki włóknistej wokół naczynia"}
   ]'::jsonb,
 'd',
 $E$**Tętniak rozwarstwiający aorty** to w istocie **krwiak śródścienny (haematoma intramurale)** – po uszkodzeniu śródbłonka krew zostaje **wtłoczona pod błonę wewnętrzną**, rozwarstwiając ścianę i tworząc nowy kanał przepływu. Makroskopowo uwypukla to ścianę na zewnątrz, przypominając tętniak. W ok. 90% przyczyną jest **nadciśnienie tętnicze** (typowo mężczyźni ok. 60 r.ż.), rzadziej wrodzony defekt tkanki łącznej, np. zespół Marfana. Kanał może przebić się do światła lub na zewnątrz, co grozi gwałtownym krwotokiem i zgonem.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-kra-057', 'PAT-KRA',
 'Tętniak prawdziwy różni się od rzekomego tym, że:',
 '[
     {"id":"a","text":"jego ściana zawiera te same warstwy co prawidłowa ściana tętnicy"},
     {"id":"b","text":"jego ściana jest zbudowana wyłącznie z tkanki włóknistej wokół naczynia"},
     {"id":"c","text":"powstaje zawsze w następstwie urazu mechanicznego ściany naczynia"},
     {"id":"d","text":"dotyczy wyłącznie żył i naczyń chłonnych, nigdy tętnic dużego kalibru"},
     {"id":"e","text":"jest poszerzeniem światła powstającym jedynie w obrębie jam serca"}
   ]'::jsonb,
 'a',
 $E$**Tętniak prawdziwy** ma ścianę zbudowaną z **wszystkich warstw** prawidłowej ściany tętnicy (są one tylko poszerzone i ścieńczałe); jego najczęstszą przyczyną jest **miażdżyca** lub zapalenie ściany. **Tętniak rzekomy** ma ścianę utworzoną wyłącznie z **tkanki włóknistej** na zewnątrz naczynia i powstaje zwykle po **urazie**. Tętniaki dotyczą tętnic (a także serca, np. w bliźnie pozawałowej), nie żył. Niezależnie od typu grożą pęknięciem z krwotokiem, są źródłem materiału zatorowego i uciskają sąsiednie struktury.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-kra-058', 'PAT-KRA',
 'Tętniak workowaty (aneurysma saccatum) najczęściej lokalizuje się:',
 '[
     {"id":"a","text":"w aorcie brzusznej poniżej odejścia tętnic nerkowych"},
     {"id":"b","text":"w naczyniach koła tętniczego mózgu (koło Willisa)"},
     {"id":"c","text":"w ścianie lewej komory w miejscu blizny pozawałowej"},
     {"id":"d","text":"w tętnicy śledzionowej w okolicy wnęki narządu"},
     {"id":"e","text":"w tętnicach biodrowych wspólnych po obu stronach"}
   ]'::jsonb,
 'b',
 $E$**Tętniak workowaty** to ograniczone, kuliste uwypuklenie ściany tętnicy, spotykane najczęściej w **ośrodkowym układzie nerwowym** – w naczyniach koła tętniczego mózgu (koła Willisa), gdzie często mają charakter wrodzony. Tętniak **wrzecionowaty**, obejmujący cały obwód naczynia, dotyczy typowo aorty (zwłaszcza brzusznej) i ma podłoże miażdżycowe. Pęknięcie tętniaka workowatego koła Willisa jest klasyczną przyczyną krwotoku podpajęczynówkowego.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-kra-059', 'PAT-KRA',
 'Zator skrzyżowany (paradoksalny) to sytuacja, w której:',
 '[
     {"id":"a","text":"materiał zatorowy przemieszcza się przeciwnie do kierunku przepływu krwi"},
     {"id":"b","text":"czop zatorowy jest złożony z kropli tłuszczu uwolnionych po złamaniu kości"},
     {"id":"c","text":"czop z żył krążenia dużego trafia do tętnic z pominięciem krążenia płucnego"},
     {"id":"d","text":"pęcherzyki gazu zamykają światło naczynia po dekompresji nurka"},
     {"id":"e","text":"materiał zatorowy stanowią komórki nowotworowe niesione z prądem krwi"}
   ]'::jsonb,
 'c',
 $E$**Zator skrzyżowany (paradoksalny)** powstaje, gdy materiał zatorowy z **żył krążenia dużego** przedostaje się do **tętnic krążenia dużego z pominięciem płuc** – warunkiem jest połączenie między prawą a lewą stroną serca (drożny otwór owalny, ubytek przegrody, drożny przewód Botalla). Przemieszczanie czopa **przeciwnie** do prądu krwi to zator wsteczny, a zator z kropli tłuszczu, gazu czy komórek nowotworowych to podziały według **rodzaju materiału**. Klinicznie zator paradoksalny tłumaczy udar mózgu mający źródło w zakrzepicy żył kończyn dolnych.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-kra-060', 'PAT-KRA',
 'Azot zamykający światło naczyń u nurka po zbyt szybkim wynurzeniu to przykład:',
 '[
     {"id":"a","text":"zatoru tłuszczowego powstającego po złamaniach dużych kości długich"},
     {"id":"b","text":"zatoru komórkami nowotworowymi niesionymi z prądem krwi"},
     {"id":"c","text":"zatoru płynem owodniowym przedostającym się do krążenia matki"},
     {"id":"d","text":"zatoru ciałem gazowym w przebiegu choroby kesonowej (dekompresyjnej)"},
     {"id":"e","text":"zatoru bakteryjnego pochodzącego z zakażonego materiału zakrzepowego"}
   ]'::jsonb,
 'd',
 $E$Wydzielanie się pęcherzyków **azotu** z krwi po gwałtownym spadku ciśnienia (zbyt szybka dekompresja u nurka) to **zator ciałem gazowym** w przebiegu **choroby kesonowej (dekompresyjnej)**. Inny wariant zatoru gazowego to zator powietrzny po uszkodzeniu dużych żył o niskim ciśnieniu (np. żyły szyjnej). Zator tłuszczowy wiąże się ze złamaniami kości, owodniowy z porodem, a zator komórkami nowotworowymi czy bakteriami należy do zatorów ciałem stałym. Pęcherzyki gazu blokują mikrokrążenie, prowadząc do niedokrwienia tkanek.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-kra-061', 'PAT-KRA',
 'Zator płynem owodniowym jest powikłaniem typowo występującym:',
 '[
     {"id":"a","text":"po złamaniu kości udowej w przebiegu rozległego urazu kończyny"},
     {"id":"b","text":"po szybkim wynurzeniu się nurka z dużej głębokości"},
     {"id":"c","text":"w czasie porodu lub bezpośrednio po nim u rodzącej kobiety"},
     {"id":"d","text":"po uszkodzeniu dużej żyły szyjnej z zassaniem powietrza"},
     {"id":"e","text":"w przebiegu rozsiewu nowotworu drogą naczyń krwionośnych"}
   ]'::jsonb,
 'c',
 $E$**Zator płynem owodniowym** to przykład zatoru **ciałem płynnym** występujący **w trakcie porodu lub tuż po nim** – płyn owodniowy z elementami komórkowymi przedostaje się do krążenia matki przez uszkodzone naczynia macicy. Złamanie kości to mechanizm zatoru tłuszczowego, dekompresja u nurka i zassanie powietrza – zatorów gazowych, a rozsiew nowotworu – zatoru ciałem stałym. Zator owodniowy może wywołać gwałtowną duszność, wstrząs i rozsiane wykrzepianie wewnątrznaczyniowe.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-kra-062', 'PAT-KRA',
 'Pojawienie się młodej tkanki łącznej z naczyniami włosowatymi wrastającej w zakrzep, prowadzące do przywrócenia częściowego przepływu, to:',
 '[
     {"id":"a","text":"organizacja zakrzepu z rekanalizacją naczynia"},
     {"id":"b","text":"obkurczenie zakrzepu wskutek odwodnienia materiału"},
     {"id":"c","text":"wapnienie zakrzepu z wytworzeniem flebolitu"},
     {"id":"d","text":"rozmiękanie zakrzepu z oderwaniem materiału zatorowego"},
     {"id":"e","text":"nawarstwienie zakrzepu z jego wydłużeniem w świetle naczynia"}
   ]'::jsonb,
 'a',
 $E$**Organizacja zakrzepu** polega na wrastaniu w jego masę **młodej tkanki łącznej z naczyniami włosowatymi**; prowadzi do włóknienia i obkurczenia zakrzepu oraz częściowego przywrócenia przepływu, czyli **rekanalizacji** naczynia. Pozostałe losy zakrzepu to obkurczenie przez odwodnienie, wapnienie (powstaje wówczas flebolit), rozpuszczanie lub rozmiękanie oraz powiększanie przez nawarstwianie. Organizacja przekształca świeży zakrzep w trwałą strukturę łącznotkankową przyrośniętą do ściany naczynia.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-kra-063', 'PAT-KRA',
 'Zakrzep biały:',
 '[
     {"id":"a","text":"powstaje wyłącznie poza układem sercowo-naczyniowym po śmierci organizmu"},
     {"id":"b","text":"jest typowy dla krążenia tętniczego i zbudowany głównie z konglomeratów płytek krwi"},
     {"id":"c","text":"jest typowy dla naczyń żylnych i zbudowany głównie z włóknika oraz erytrocytów"},
     {"id":"d","text":"jest elastycznym, lśniącym tworem nieprzytwierdzonym do ściany naczynia"},
     {"id":"e","text":"stanowi gromadzenie hemosyderyny w makrofagach wokół ogniska krwotocznego"}
   ]'::jsonb,
 'b',
 $E$**Zakrzep biały** jest typowy dla **krążenia tętniczego** i zbudowany głównie z **konglomeratów płytek krwi**. Zakrzep **czerwony** dominuje w naczyniach żylnych i składa się z włóknika oraz zlepionych nim krwinek czerwonych. Cechy elastycznego, lśniącego, łatwo dającego się usunąć tworu opisują **skrzep** (powstający poza naczyniami lub po śmierci), nie zakrzep, który przylega ściśle do ściany i jest kruchy oraz matowy. Skład zakrzepu wynika z warunków przepływu: szybki przepływ tętniczy sprzyja agregacji płytek.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-kra-064', 'PAT-KRA',
 'Zakrzep przyścienny najczęściej obserwuje się:',
 '[
     {"id":"a","text":"w świetle pęcherzyków płucnych w przebiegu obrzęku płuc"},
     {"id":"b","text":"w przestrzeniach wrotnych wątroby w przebiegu zastoju żylnego"},
     {"id":"c","text":"na blaszkach miażdżycowych ściany tętnicy lub aorty"},
     {"id":"d","text":"w jamie poudarowej pozostałej po przebytym ognisku krwotocznym"},
     {"id":"e","text":"w obrębie naczyń chłonnych w przebiegu zaburzeń odpływu chłonki"}
   ]'::jsonb,
 'c',
 $E$**Zakrzep przyścienny** lokalizuje się wzdłuż **ściany naczynia** i klasycznie powstaje na **blaszkach miażdżycowych** tętnic i aorty, gdzie uszkodzony śródbłonek inicjuje krzepnięcie. Nie powstaje w świetle pęcherzyków płucnych ani w jamie poudarowej, które nie są przestrzeniami naczyniowymi. W odróżnieniu od zakrzepu **zatykającego** nie zamyka całkowicie światła naczynia, lecz może być źródłem materiału zatorowego po oderwaniu fragmentu.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-kra-065', 'PAT-KRA',
 'Który z narządów, dzięki bardzo bogatemu unaczynieniu z wielu źródeł, praktycznie nigdy nie ulega zawałowi?',
 '[
     {"id":"a","text":"nerka zaopatrywana przez tętnicę anatomicznie końcową"},
     {"id":"b","text":"śledziona zaopatrywana przez tętnicę anatomicznie końcową"},
     {"id":"c","text":"siatkówka zaopatrywana przez tętnicę środkową siatkówki"},
     {"id":"d","text":"język zaopatrywany obficie z wielu źródeł tętniczych"},
     {"id":"e","text":"istota biała mózgu zaopatrywana przez tętnice końcowe"}
   ]'::jsonb,
 'd',
 $E$**Język** należy do narządów o tak bogatym unaczynieniu z **wielu źródeł tętniczych**, że zamknięcie pojedynczej tętnicy nie powoduje zawału – podobnie jak tarczyca, prącie, łechtaczka czy ściana pęcherza i macicy. Przeciwieństwem są narządy zaopatrywane przez **tętnice anatomicznie końcowe** (nerka, śledziona, siatkówka, istota biała mózgu, kończyny), gdzie brak krążenia obocznego sprawia, że zamknięcie tętnicy zawsze prowadzi do zawału. Ta cecha języka ma znaczenie w stomatologii i chirurgii głowy i szyi, gdzie rozległe zabiegi rzadko skutkują martwicą niedokrwienną.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-kra-066', 'PAT-KRA',
 'Zawał niedokrwienny narządu zaopatrywanego przez tętnicę anatomicznie końcową (np. nerki, śledziony) ma typowo kształt:',
 '[
     {"id":"a","text":"stożka zwróconego podstawą ku obwodowi, a wierzchołkiem do miejsca zaczopowania"},
     {"id":"b","text":"nieregularnego ogniska otoczonego na obwodzie wiśniowym rąbkiem przekrwienia"},
     {"id":"c","text":"rozlanego, ciemnowiśniowego obszaru przepojonego krwią bez wyraźnych granic"},
     {"id":"d","text":"kulistej jamy wypełnionej płynem, otoczonej torebką łącznotkankową"},
     {"id":"e","text":"pierścienia martwicy otaczającego zachowane centralnie żywe utkanie narządu"}
   ]'::jsonb,
 'a',
 $E$W narządzie zaopatrywanym przez **tętnicę anatomicznie końcową** (nerka, śledziona) zawał niedokrwienny ma kształt **stożka (klina)** – jego **podstawa** leży na obwodzie narządu, a **wierzchołek** wskazuje miejsce zaczopowania tętnicy. Nieregularne ognisko z **wiśniowym rąbkiem** na obwodzie jest typowe dla tętnicy **czynnościowo końcowej** (serce), gdzie istnieje nieskuteczne krążenie oboczne. Rozlany obszar przepojony krwią to zawał krwotoczny. Stożkowaty kształt odzwierciedla obszar zaopatrywany przez zamkniętą gałąź tętniczą.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-kra-067', 'PAT-KRA',
 'Zawał krwotoczny (czerwony) typowo rozwija się w:',
 '[
     {"id":"a","text":"nerce, śledzionie i siatkówce zaopatrywanych przez tętnice końcowe"},
     {"id":"b","text":"płucu, jelicie i jądrze, zwłaszcza przy współistniejącym przekrwieniu"},
     {"id":"c","text":"korze nadnerczy i przysadce mózgowej w przebiegu wstrząsu"},
     {"id":"d","text":"mięśniu sercowym lewej komory w przebiegu miażdżycy wieńcowej"},
     {"id":"e","text":"warstwie korowej nerki w przebiegu rozsianego wykrzepiania wewnątrznaczyniowego"}
   ]'::jsonb,
 'b',
 $E$**Zawał krwotoczny (czerwony, nadzianka krwawa)** powstaje tam, gdzie martwicze ognisko zostaje **przepojone krwią** – typowo w narządach o **podwójnym lub obfitym unaczynieniu** bądź przy współistniejącym przekrwieniu: **płuco, jelito, jądro, jajnik**, a także mózg. Nerka i śledziona dają zawał **blady (niedokrwienny)** ze względu na tętnice anatomicznie końcowe. Zawał krwotoczny często towarzyszy skrętowi narządu (jądra, jajnika, jelita), gdy jednocześnie zaciśnięte są naczynia żylne i tętnicze.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-kra-068', 'PAT-KRA',
 'Wiśniowy rąbek na obwodzie bladego ogniska zawału mięśnia sercowego świadczy o tym, że serce dorosłego jest zaopatrywane przez:',
 '[
     {"id":"a","text":"tętnicę anatomicznie końcową pozbawioną jakiegokolwiek krążenia obocznego"},
     {"id":"b","text":"wyłącznie naczynia żylne odprowadzające krew z mięśnia sercowego"},
     {"id":"c","text":"tętnicę czynnościowo końcową z obecnym, lecz niewystarczającym krążeniem obocznym"},
     {"id":"d","text":"liczne źródła tętnicze czyniące zawał mięśnia sercowego praktycznie niemożliwym"},
     {"id":"e","text":"naczynia chłonne zapewniające zastępczy odpływ płynu z obszaru niedokrwienia"}
   ]'::jsonb,
 'c',
 $E$Serce dorosłego jest zaopatrywane przez **tętnice czynnościowo końcowe** – istnieje **krążenie oboczne**, ale zwykle **niewystarczające**, by uchronić mięsień przed zawałem przy zamknięciu naczynia wieńcowego. Dlatego ognisko zawałowe jest blade, lecz otoczone **wiśniowym rąbkiem** przekrwienia – śladem działania krążenia obocznego. Gdyby tętnice były anatomicznie końcowe, rąbka by nie było; gdyby źródeł było wiele i wydolnych, zawał w ogóle by nie powstał. U dzieci tętnice wieńcowe zachowują się jak anatomicznie końcowe.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-kra-069', 'PAT-KRA',
 'Obrzęk wynikający ze zmniejszonego ciśnienia onkotycznego osocza powstaje wskutek:',
 '[
     {"id":"a","text":"wzrostu ciśnienia w żyłach na skutek niewydolności prawokomorowej serca"},
     {"id":"b","text":"niedoboru albumin osocza w chorobach nerek, wątroby lub w niedożywieniu"},
     {"id":"c","text":"upośledzenia odpływu chłonki na tle zapalnym lub nowotworowym"},
     {"id":"d","text":"nadmiernego zwrotnego wchłaniania jonów sodu w kanalikach nerkowych"},
     {"id":"e","text":"rozszerzenia naczyń i wzrostu ich przepuszczalności w przebiegu zapalenia"}
   ]'::jsonb,
 'b',
 $E$Obrzęk o mechanizmie **onkotycznym** wynika ze **zmniejszenia ciśnienia onkotycznego osocza**, czyli **niedoboru albumin (odbiałczenia)** – w chorobach nerek (utrata białka), wątroby (upośledzona synteza), jelit (utrata) oraz w niedożywieniu. Wzrost ciśnienia żylnego to mechanizm **hydrostatyczny**, upośledzony odpływ chłonki to obrzęk **limfatyczny**, a wzrost przepuszczalności naczyń – obrzęk **zapalny (wysięk)**. Albuminy utrzymują wodę w łożysku naczyniowym, więc ich spadek sprzyja przechodzeniu płynu do przestrzeni pozanaczyniowej.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-kra-070', 'PAT-KRA',
 'Uogólniony obrzęk całego ciała (anasarca) płodu jest klasycznym następstwem:',
 '[
     {"id":"a","text":"ostrej niewydolności lewokomorowej serca matki w czasie ciąży"},
     {"id":"b","text":"miejscowego upośledzenia odpływu chłonki z kończyn dolnych"},
     {"id":"c","text":"konfliktu serologicznego prowadzącego do choroby hemolitycznej"},
     {"id":"d","text":"nadmiaru aldosteronu z zatrzymaniem sodu u ciężarnej"},
     {"id":"e","text":"miejscowego procesu zapalnego z wysiękiem w jamach ciała"}
   ]'::jsonb,
 'c',
 $E$**Uogólniony obrzęk (anasarca)** płodu jest klasycznym następstwem **konfliktu serologicznego** i wynikającej z niego **choroby hemolitycznej** – nasilona hemoliza prowadzi do niedokrwistości, niewydolności krążenia i rozległego gromadzenia płynu (obrzęk uogólniony, hydrops fetalis). Obrzęk **miejscowy** dotyczy pojedynczej okolicy (kończyna, płuco, mózg), a mechanizm sodowy czy aldosteronowy daje obrzęki obwodowe, lecz nie tak masywne. Anasarca odzwierciedla skojarzenie kilku mechanizmów obrzęku w przebiegu ciężkiej anemii płodu.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-kra-071', 'PAT-KRA',
 'Które stwierdzenie dotyczące hemosyderozy jest PRAWDZIWE?',
 '[
     {"id":"a","text":"jest pierwotnym, uwarunkowanym genetycznie nadmiarem wchłaniania żelaza z jelit"},
     {"id":"b","text":"to wtórne do wynaczynienia krwi gromadzenie hemosyderyny powstającej w makrofagach"},
     {"id":"c","text":"jest zawsze następstwem nadmiaru jodu uszkadzającego tarczycę"},
     {"id":"d","text":"polega na odkładaniu w tkankach złogów wapnia w miejscach martwicy"},
     {"id":"e","text":"to gromadzenie barwnika lipofuscyny w komórkach starzejących się narządów"}
   ]'::jsonb,
 'b',
 $E$**Hemosyderoza** to **wtórne** do krwawienia/wynaczynienia gromadzenie **hemosyderyny** – brunatnego barwnika zawierającego żelazo, powstającego z hemoglobiny pochłanianej przez **makrofagi**. W odróżnieniu od niej **hemochromatoza** jest zaburzeniem pierwotnym, związanym z nadmiernym wchłanianiem żelaza. Złogi hemosyderyny barwią się na niebiesko w reakcji na żelazo (błękit pruski). Postać miejscowa pojawia się wokół krwiaków i ognisk krwotocznych, a uogólniona obejmuje narządy miąższowe, węzły chłonne, a nawet mięsień sercowy.$E$,
 NULL, NULL, 'gen-2026-1', '20');

-- 3) PRZELICZ LICZNIK (idempotentnie liczy is_active=true; bezpieczny do wielokrotnego uruchomienia)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-KRA' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
