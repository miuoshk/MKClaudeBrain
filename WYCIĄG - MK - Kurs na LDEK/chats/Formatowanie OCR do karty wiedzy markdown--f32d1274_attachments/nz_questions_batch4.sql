-- ============================================
-- BATCH 4/4 — Pytania NZ-Q-091 do NZ-Q-111
-- Tematy: brakujące przyczepy, ruchy żuchwy szczegółowo,
--         mięśnie głębokie szyi, język mięśnie,
--         żucie jednostronne, ślinianki, krążek morfologia
-- Rozkład poprawnych: A×4, B×4, C×5, D×4, E×4
-- ============================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id, explanation, is_active, question_type
)
VALUES

(
  'nz-q-091', 'NZ-01',
  'Który mięsień jest uznawany za najsilniejszy mięsień żucia w stosunku do swojej masy?',
  '[{"id":"a","text":"mięsień skroniowy"},{"id":"b","text":"mięsień skrzydłowy przyśrodkowy"},{"id":"c","text":"mięsień skrzydłowy boczny dolny"},{"id":"d","text":"mięsień żwacz"},{"id":"e","text":"mięsień dwubrzuścowy"}]',
  'd',
  E'**Mięsień żwacz** jest uznawany za najsilniejszy mięsień żucia w stosunku do swojej masy. Jego zwarta, czworoboczna budowa i korzystna geometria względem osi żuchwy pozwalają na generowanie największych sił zgryzowych.\n\n**Skroniowy** ma większą masę, ale siłę rozprasza na szeroki obszar przyczepu. **Skrzydłowy przyśrodkowy** tworzy z żwaczem "temblak" wokół kąta żuchwy i wspomaga jego działanie.',
  true, 'single_choice'
),

(
  'nz-q-092', 'NZ-01',
  'Mięsień skrzydłowy boczny górny bierze początek od:',
  '[{"id":"a","text":"przyśrodkowej powierzchni blaszki bocznej wyrostka skrzydłowatego"},{"id":"b","text":"bocznej powierzchni blaszki bocznej wyrostka skrzydłowatego"},{"id":"c","text":"dolnej powierzchni skrzydła większego kości klinowej i grzebienia podskroniowego"},{"id":"d","text":"dolnego brzegu łuku jarzmowego i wyrostka jarzmowego"},{"id":"e","text":"wyrostka rylcowatego i bocznej blaszki wyrostka skrzydłowatego"}]',
  'c',
  E'Mięsień skrzydłowy boczny górny bierze początek od **dolnej powierzchni skrzydła większego kości klinowej** oraz **grzebienia podskroniowego**.\n\n**B** to przyczep **dolnego** mięśnia skrzydłowego bocznego (boczna powierzchnia blaszki bocznej). **A** to przyczep **skrzydłowego przyśrodkowego** (przyśrodkowa powierzchnia blaszki bocznej). Zapamiętaj: górny = skrzydło większe, dolny = blaszka boczna.',
  true, 'single_choice'
),

(
  'nz-q-093', 'NZ-01',
  'Które mięśnie uczestniczą w retruzji żuchwy?',
  '[{"id":"a","text":"tylne włókna mięśnia skroniowego i brzusiec tylny mięśnia dwubrzuścowego"},{"id":"b","text":"mięsień żwacz i skrzydłowy przyśrodkowy"},{"id":"c","text":"skrzydłowy boczny dolny i żuchwowo-gnykowy"},{"id":"d","text":"skrzydłowy boczny dolny i przednie włókna skroniowego"},{"id":"e","text":"mięsień dwubrzuścowy i skrzydłowy przyśrodkowy"}]',
  'a',
  E'Retruzja (cofanie żuchwy 0–2 mm) realizowana jest przez **tylne włókna mięśnia skroniowego** (przebiegające niemal poziomo) oraz **brzusiec tylny mięśnia dwubrzuścowego**.\n\n**D** – skrzydłowy boczny dolny i przednie włókna skroniowego wykonują **protruzję**, nie retruzję – klasyczne odwrócenie. **B** – żwacz i skrzydłowy przyśrodkowy = przywodzenie, nie retruzja.',
  true, 'single_choice'
),

(
  'nz-q-094', 'NZ-01',
  'Pełna lista mięśni uczestniczących w odwodzeniu żuchwy obejmuje:',
  '[{"id":"a","text":"żwacz, skroniowy, skrzydłowy przyśrodkowy i skrzydłowy boczny dolny"},{"id":"b","text":"skrzydłowy boczny dolny, dwubrzuścowy, żuchwowo-gnykowy, bródkowo-gnykowy i mięsień szeroki szyi"},{"id":"c","text":"skrzydłowy boczny górny, dwubrzuścowy i mięsień szeroki szyi"},{"id":"d","text":"żuchwowo-gnykowy, mostkowo-gnykowy, bródkowo-gnykowy i skrzydłowy boczny dolny"},{"id":"e","text":"skrzydłowy boczny dolny, skrzydłowy przyśrodkowy i mięsień szeroki szyi"}]',
  'b',
  E'Odwodzenie żuchwy (otwieranie ust) realizują: **skrzydłowy boczny dolny** (inicjuje translację), **dwubrzuścowy** (oba brzuśce), **żuchwowo-gnykowy**, **bródkowo-gnykowy** i pomocniczo **mięsień szeroki szyi** (platysma).\n\n**A** to mięśnie **przywodzenia**. **C** pomija kluczowych aktorów i błędnie włącza skrzydłowy boczny **górny** (ten jest nieaktywny podczas odwodzenia).',
  true, 'single_choice'
),

(
  'nz-q-095', 'NZ-01',
  'Mięśnie karku wspomagają przywodzenie żuchwy poprzez:',
  '[{"id":"a","text":"bezpośredni skurcz na żuchwę i unoszenie jej ku górze"},{"id":"b","text":"stabilizację kości gnykowej umożliwiającą działanie mięśni nadgnykowych"},{"id":"c","text":"odchylanie głowy ku tyłowi i unoszenie górnego łuku zębowego ku żuchwie"},{"id":"d","text":"napinanie więzadła skroniowo-żuchwowego od strony tylnej"},{"id":"e","text":"generowanie sił kompresyjnych w przestrzeni górnej SSŻ"}]',
  'c',
  E'Mięśnie tylne szyi (karku) wspomagają przywodzenie przez **odchylanie głowy ku tyłowi** – gdy żuchwa jest ustabilizowana przez mięśnie żucia, skurcz mięśni karku powoduje uniesienie górnego łuku zębowego **ku dołowi**, czyli względne zbliżenie łuków.\n\nTo ważny mechanizm kliniczny: analiza czynności żucia nie ogranicza się tylko do mięśni żucia właściwych.',
  true, 'single_choice'
),

(
  'nz-q-096', 'NZ-01',
  'Nawilżanie stawu skroniowo-żuchwowego przez przesączanie jest ograniczone przez:',
  '[{"id":"a","text":"grubość warstwy błony maziowej i liczbę fałdów maziowych"},{"id":"b","text":"zdolność powierzchni stawowych do absorpcji płynu stawowego"},{"id":"c","text":"ciśnienie wewnątrzstawowe generowane przez napięcie mięśniowe"},{"id":"d","text":"lepkość płynu maziowego zależną od temperatury stawu"},{"id":"e","text":"liczbę czynnych naczyń w torebce stawowej"}]',
  'b',
  E'Nawilżanie przez przesączanie ograniczone jest **zdolnością powierzchni stawowych do absorpcji płynu** – mechanizm działa tylko w zakresie, w jakim chrząstka/włóknista tkanka może wchłonąć i oddać płyn pod wpływem cyklicznych sił kompresyjnych.\n\nDlatego statyczne, długotrwałe obciążenie wyczerpuje ten mechanizm – brak cyklicznej kompresji = brak wymiany płynu = wzrost tarcia.',
  true, 'single_choice'
),

(
  'nz-q-097', 'NZ-01',
  'Krążek stawowy w rzucie od przodu jest zazwyczaj grubszy w części przyśrodkowej niż bocznej, co odpowiada:',
  '[{"id":"a","text":"większemu unerwieniu bocznego bieguna głowy żuchwy"},{"id":"b","text":"mniejszemu ciśnieniu wewnątrzstawowemu po stronie przyśrodkowej"},{"id":"c","text":"większej przestrzeni między głową żuchwy a dołkiem po stronie przyśrodkowej"},{"id":"d","text":"silniejszemu przyczepowi mięśnia skrzydłowego bocznego po stronie przyśrodkowej"},{"id":"e","text":"grubszej warstwie tkanki zakrążkowej po stronie przyśrodkowej"}]',
  'c',
  E'Krążek jest grubszy przyśrodkowo, bo **przestrzeń między głową żuchwy a dołkiem stawowym jest większa po stronie przyśrodkowej** – wynika to z kształtu głowy żuchwy (biegun przyśrodkowy bardziej wypukły) i geometrii dołka stawowego.\n\nKrążek adaptuje swój kształt do morfologii powierzchni stawowych – grubszy tam, gdzie jest więcej przestrzeni do wypełnienia.',
  true, 'single_choice'
),

(
  'nz-q-098', 'NZ-01',
  'Podczas żucia jednostronnego twardego kęsa mięsień skrzydłowy boczny górny po stronie pracującej:',
  '[{"id":"a","text":"pozostaje całkowicie nieaktywny aby nie zakłócać ruchu żucia"},{"id":"b","text":"kurczy się stabilizując krążek i zapobiegając dyslokacji stawu"},{"id":"c","text":"rozluźnia się zmniejszając ciśnienie wewnątrzstawowe po tej stronie"},{"id":"d","text":"pociąga krążek ku tyłowi kompensując działanie górnej blaszki zakrążkowej"},{"id":"e","text":"wysuwa krążek ku przodowi razem z wyrostkiem kłykciowym"}]',
  'b',
  E'Podczas **power stroke** (żucie jednostronne) ciśnienie wewnątrzstawowe po stronie roboczej gwałtownie spada – grozi dyslokacja stawu. Mięsień skrzydłowy boczny górny **kurczy się**, przemieszczając krążek tak, że jego grubsza część wypełnia przestrzeń i **zapobiega separacji powierzchni stawowych**.\n\nTo jedyna sytuacja, gdzie aktywacja skrzydłowego górnego pokrywa się z odwodzeniem – jest antagonistą dolnego, ale działa tu jako stabilizator.',
  true, 'single_choice'
),

(
  'nz-q-099', 'NZ-01',
  'Mięsień żuchwowo-gnykowy przyczepia się do żuchwy od:',
  '[{"id":"a","text":"zewnętrznej powierzchni trzonu żuchwy wzdłuż linii ukośnej zewnętrznej"},{"id":"b","text":"dołka dwubrzuścowego przy spojeniu żuchwy"},{"id":"c","text":"wewnętrznej powierzchni żuchwy wzdłuż kresy żuchwowo-gnykowej"},{"id":"d","text":"wyrostka dziobiastego i górnego brzegu gałęzi żuchwy"},{"id":"e","text":"kąta żuchwy i dolnej granicy wewnętrznej powierzchni gałęzi"}]',
  'c',
  E'Mięsień żuchwowo-gnykowy przyczepia się do żuchwy wzdłuż **kresy żuchwowo-gnykowej** na wewnętrznej powierzchni żuchwy – od spojenia do ostatniego zęba trzonowego.\n\n**B** to przyczep brzuśca przedniego **dwubrzuścowego**. **Kresa żuchwowo-gnykowa** jest anatomicznie odrębna od dołka dwubrzuścowego – mylenie tych dwóch punktów to częsty błąd.',
  true, 'single_choice'
),

(
  'nz-q-100', 'NZ-01',
  'Obustronny skurcz mięśnia żuchwowo-gnykowego przy ustabilizowanej kości gnykowej powoduje:',
  '[{"id":"a","text":"unoszenie kości gnykowej i krtani podczas połykania"},{"id":"b","text":"unoszenie dna jamy ustnej i cofanie języka"},{"id":"c","text":"odwodzenie żuchwy i opuszczanie ku dołowi"},{"id":"d","text":"protruzję żuchwy i wysuwanie do przodu"},{"id":"e","text":"retruzję żuchwy i cofanie ku tyłowi"}]',
  'c',
  E'Przy **ustabilizowanej kości gnykowej** obustronny skurcz żuchwowo-gnykowego → **odwodzenie żuchwy** (opuszczanie).\n\nPrzy **ustabilizowanej żuchwie** → unosi dno jamy ustnej i kość gnykową (ważne przy połykaniu). Ten sam mięsień, dwa różne efekty zależnie od tego, który punkt jest unieruchomiony – to klasyczne pytanie o punkt podpory.',
  true, 'single_choice'
),

(
  'nz-q-101', 'NZ-01',
  'Mięsień bródkowo-gnykowy bierze początek od:',
  '[{"id":"a","text":"dołka dwubrzuścowego na wewnętrznej powierzchni żuchwy"},{"id":"b","text":"wyrostka rylcowatego kości skroniowej"},{"id":"c","text":"kresy żuchwowo-gnykowej na wewnętrznej powierzchni żuchwy"},{"id":"d","text":"kolca bródkowego dolnego na wewnętrznej powierzchni żuchwy"},{"id":"e","text":"wyrostka dziobiastego żuchwy"}]',
  'd',
  E'Mięsień bródkowo-gnykowy bierze początek od **kolca bródkowego dolnego** (spina mentalis inferior) na wewnętrznej powierzchni żuchwy przy spojeniu.\n\n**A** (dołek dwubrzuścowy) to przyczep **brzuśca przedniego dwubrzuścowego**. **C** (kresa żuchwowo-gnykowa) to przyczep **żuchwowo-gnykowego**. Trzy różne mięśnie, trzy różne punkty w okolicy spojenia żuchwy.',
  true, 'single_choice'
),

(
  'nz-q-102', 'NZ-01',
  'Mięśnie głębokie szyi dzielimy na dwie grupy. Która para jest prawidłowa?',
  '[{"id":"a","text":"pochyłe i gnykowe"},{"id":"b","text":"pochyłe i czworoboczne"},{"id":"c","text":"pochyłe i przedkręgowe"},{"id":"d","text":"przykręgowe i gnykowe"},{"id":"e","text":"mostkowo-obojczykowo-sutkowe i pochyłe"}]',
  'c',
  E'Mięśnie głębokie szyi dzielą się na: **mięśnie pochyłe** (scaleni: przedni, środkowy, tylny) i **mięśnie przedkręgowe** (długi głowy, długi szyi, prosty przedni głowy, prosty boczny głowy).\n\n**MOS** (E) to mięsień powierzchowny szyi, nie głęboki. **Mięśnie gnykowe** to osobna kategoria (nad- i podgnykowe).',
  true, 'single_choice'
),

(
  'nz-q-103', 'NZ-01',
  'Mięśnie pochyłe boczne szyi biorą udział przede wszystkim w:',
  '[{"id":"a","text":"unoszeniu żeber I i II podczas wdechu i bocznym zgięciu szyi"},{"id":"b","text":"obniżaniu żeber podczas wydechu i prostowaniu kręgosłupa szyjnego"},{"id":"c","text":"rotacji głowy i obustronnym zgięciu do przodu"},{"id":"d","text":"unoszeniu kości gnykowej podczas połykania"},{"id":"e","text":"stabilizacji kręgów szyjnych bez czynnego ruchu"}]',
  'a',
  E'Mięśnie pochyłe (scaleni) pełnią dwie główne funkcje: **unoszą pierwsze i drugie żebro** podczas głębokiego wdechu (mięśnie pomocnicze oddychania) oraz powodują **boczne zgięcie szyi**.\n\nKlinicznie ważne: między mięśniem pochyłym przednim a środkowym przechodzi **tętnica podobojczykowa i sploty ramienne** – ucisk w tym miejscu powoduje zespół górnego otworu klatki piersiowej.',
  true, 'single_choice'
),

(
  'nz-q-104', 'NZ-01',
  'Mięśnie przedkręgowe szyi (np. mięsień długi szyi) pełnią głównie funkcję:',
  '[{"id":"a","text":"unoszenia żeber podczas wdechu i stabilizacji klatki piersiowej"},{"id":"b","text":"rotacji głowy w stronę ipsilateralną"},{"id":"c","text":"zgięcia szyi i głowy ku przodowi"},{"id":"d","text":"bocznego zgięcia szyi i unoszenia żeber"},{"id":"e","text":"wyprostu szyi i odchylania głowy ku tyłowi"}]',
  'c',
  E'Mięśnie przedkręgowe (m. długi szyi, m. długi głowy, mm. proste głowy) pełnią głównie funkcję **zgięcia szyi i głowy ku przodowi**.\n\n**E** (wyprost) to funkcja mięśni **grzbietu i tylnych mięśni szyi**. **A** (unoszenie żeber) to mięśnie **pochyłe**. Mylenie przedkręgowych z pochyłymi to typowy błąd.',
  true, 'single_choice'
),

(
  'nz-q-105', 'NZ-01',
  'Mięsień mostkowo-obojczykowo-sutkowy należy do grupy mięśni:',
  '[{"id":"a","text":"głębokich szyi – przedkręgowych"},{"id":"b","text":"głębokich szyi – pochyłych"},{"id":"c","text":"nadgnykowych"},{"id":"d","text":"powierzchownych szyi"},{"id":"e","text":"podgnykowych"}]',
  'd',
  E'**MOS** należy do mięśni **powierzchownych szyi** – razem z mięśniem szerokim szyi (platysma) tworzy powierzchowną warstwę mięśniową szyi.\n\n**Mięśnie głębokie szyi** to pochyłe i przedkręgowe. **Nadgnykowe i podgnykowe** to mięśnie przygnykowe. MOS leży powierzchownie i jest widoczny przez skórę jako charakterystyczne wyniosłości po bokach szyi.',
  true, 'single_choice'
),

(
  'nz-q-106', 'NZ-01',
  'Który mięsień języka jest uznawany za jego najsilniejszy mięsień zewnętrzny?',
  '[{"id":"a","text":"mięsień rylcowo-językowy"},{"id":"b","text":"mięsień gnykowo-językowy"},{"id":"c","text":"mięsień podniebienno-językowy"},{"id":"d","text":"mięsień bródkowo-językowy"},{"id":"e","text":"mięsień pionowy języka"}]',
  'd',
  E'**Mięsień bródkowo-językowy** jest największym i najsilniejszym mięśniem zewnętrznym języka. Bierze początek od kolca bródkowego wewnętrznej powierzchni żuchwy i wysuwa język ku przodowi oraz ku dołowi.\n\n**Mięsień pionowy** (E) to mięsień **wewnętrzny** języka. **Rylcowo-językowy** (A) jest antagonistą bródkowo-językowego – cofa i unosi język.',
  true, 'single_choice'
),

(
  'nz-q-107', 'NZ-01',
  'Mięsień gnykowo-językowy przyczepia się do rogu większego kości gnykowej i powoduje:',
  '[{"id":"a","text":"wysuwanie języka ku przodowi i obniżanie jego środkowej części"},{"id":"b","text":"cofanie i obniżanie języka"},{"id":"c","text":"cofanie i unoszenie tylnej części języka"},{"id":"d","text":"unoszenie języka ku podniebieniu twardemu"},{"id":"e","text":"spłaszczanie języka i szerzenie go na boki"}]',
  'b',
  E'**Mięsień gnykowo-językowy** biegnie od rogu większego kości gnykowej ku językowi i powoduje **cofanie i obniżanie języka** – jest antagonistą mięśnia bródkowo-językowego.\n\n**A** to działanie **bródkowo-językowego**. **C** (cofanie i unoszenie) to działanie **rylcowo-językowego**. Zapamiętaj: gnykowy = obniża, rylcowy = unosi.',
  true, 'single_choice'
),

(
  'nz-q-108', 'NZ-01',
  'Które mięśnie języka zaliczamy do mięśni wewnętrznych?',
  '[{"id":"a","text":"bródkowo-językowy, gnykowo-językowy i rylcowo-językowy"},{"id":"b","text":"podniebienno-językowy, gnykowo-językowy i bródkowo-językowy"},{"id":"c","text":"podłużny górny, podłużny dolny, poprzeczny i pionowy"},{"id":"d","text":"podłużny górny, rylcowo-językowy, poprzeczny i pionowy"},{"id":"e","text":"gnykowo-językowy, podłużny dolny, poprzeczny i pionowy"}]',
  'c',
  E'Mięśnie **wewnętrzne** języka: **podłużny górny, podłużny dolny, poprzeczny i pionowy** – wszystkie mają oba przyczepy w samym języku i zmieniają jego **kształt**.\n\nMięśnie **zewnętrzne** (bródkowo-językowy, gnykowo-językowy, rylcowo-językowy, podniebienno-językowy) mają jeden przyczep poza językiem i zmieniają jego **pozycję**.',
  true, 'single_choice'
),

(
  'nz-q-109', 'NZ-01',
  'Mięsień rylcowo-językowy powoduje:',
  '[{"id":"a","text":"wysuwanie języka ku przodowi i ku dołowi"},{"id":"b","text":"cofanie i obniżanie języka"},{"id":"c","text":"unoszenie tylnej części języka i zamykanie jamy ustnej"},{"id":"d","text":"cofanie i unoszenie języka"},{"id":"e","text":"szerzenie języka i spłaszczanie jego grzbietu"}]',
  'd',
  E'**Mięsień rylcowo-językowy** bierze początek od wyrostka rylcowatego kości skroniowej i wnika do bocznej powierzchni języka – powoduje **cofanie i unoszenie języka**.\n\n**A** to działanie **bródkowo-językowego** (wysuwa ku przodowi). **B** to działanie **gnykowo-językowego** (obniża). Zapamiętaj: rylcowy = unosi i cofa, gnykowy = obniża i cofa.',
  true, 'single_choice'
),

(
  'nz-q-110', 'NZ-01',
  'Ślinianki podżuchwowe produkują wydzielinę:',
  '[{"id":"a","text":"wyłącznie surowiczą, bogatą w amylazę ślinową"},{"id":"b","text":"wyłącznie śluzową, bogatą w mucynę"},{"id":"c","text":"mieszaną surowiczo-śluzową"},{"id":"d","text":"wyłącznie enzymatyczną bez mucyny"},{"id":"e","text":"surowiczo-śluzową z przewagą składnika śluzowego"}]',
  'c',
  E'Ślinianki **podżuchwowe** produkują wydzielinę **mieszaną surowiczo-śluzową**.\n\nMnemotechnika: **Przyuszna = surowicza** (P-S), **Podżuchwowa = mieszana** (P-M), **Podjęzykowa = śluzowa** (P-Ś). **E** (z przewagą śluzową) to cecha ślinianki **podjęzykowej**, nie podżuchwowej.',
  true, 'single_choice'
),

(
  'nz-q-111', 'NZ-01',
  'Przewód ślinianki podżuchwowej otwiera się na:',
  '[{"id":"a","text":"błonie śluzowej policzka naprzeciwko drugiego zęba trzonowego górnego"},{"id":"b","text":"szczycie wyrostka zębodołowego w okolicy zębów trzonowych dolnych"},{"id":"c","text":"podniebieniu miękkim w okolicy łuku podniebienno-gardłowego"},{"id":"d","text":"brodawce podjęzykowej na dnie jamy ustnej"},{"id":"e","text":"bocznie od wędzidełka języka na szczycie wyniosłości"}]',
  'd',
  E'Przewód ślinianki podżuchwowej (przewód Whartona) otwiera się na **brodawce podjęzykowej** (caruncula sublingualis) na dnie jamy ustnej, po obu stronach wędzidełka języka.\n\n**A** to ujście przewodu **Stenona** (ślinianka przyuszna). Zapamiętaj: Wharton → dno jamy ustnej, Stenon → policzek przy M2 górnym.',
  true, 'single_choice'
)

ON CONFLICT (id) DO UPDATE SET
  text              = EXCLUDED.text,
  options           = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation       = EXCLUDED.explanation,
  is_active         = EXCLUDED.is_active;

-- Aktualizuj licznik pytań
UPDATE topics
SET question_count = (
  SELECT COUNT(*) FROM questions
  WHERE topic_id = 'NZ-01' AND is_active = true
)
WHERE id = 'NZ-01';
