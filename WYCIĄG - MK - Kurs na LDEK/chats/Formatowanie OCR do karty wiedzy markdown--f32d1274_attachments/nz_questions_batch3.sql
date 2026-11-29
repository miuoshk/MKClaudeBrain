-- ============================================
-- BATCH 3/3 — Pytania NZ-Q-061 do NZ-Q-090
-- Tematy: brakujące przyczepy mięśni, ruchy żuchwy,
--         mięśnie nad- i podgnykowe, MOS, platysma,
--         kość gnykowa, kręgi C1/C2/C7, Whiplash,
--         język, ślinianki
-- Rozkład poprawnych: A×6, B×6, C×6, D×6, E×6
-- ============================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id, explanation, is_active, question_type
)
VALUES

(
  'nz-q-061', 'NZ-01',
  'Mięsień żwacz bierze początek od:',
  '[{"id":"a","text":"dolnego brzegu i wewnętrznej powierzchni łuku jarzmowego"},{"id":"b","text":"bocznej powierzchni czaszki wzdłuż kresy skroniowej górnej"},{"id":"c","text":"przyśrodkowej powierzchni blaszki bocznej wyrostka skrzydłowatego"},{"id":"d","text":"dolnej powierzchni skrzydła większego kości klinowej"},{"id":"e","text":"wyrostka rylcowatego i bocznej blaszki wyrostka skrzydłowatego"}]',
  'a',
  E'Mięsień żwacz bierze początek od **dolnego brzegu i przedniej 2/3 wewnętrznej powierzchni łuku jarzmowego**.\n\n**B** to przyczep początkowy mięśnia skroniowego (kresa skroniowa górna). **C** to przyczep skrzydłowego przyśrodkowego. **D** to przyczep skrzydłowego bocznego górnego. Mylenie przyczepów żwacza i skroniowego to klasyczny błąd egzaminacyjny.',
  true, 'single_choice'
),

(
  'nz-q-062', 'NZ-01',
  'Mięsień skrzydłowy boczny górny przyczepia się końcowo do:',
  '[{"id":"a","text":"szyjki wyrostka kłykciowego i tylnego brzegu gałęzi żuchwy"},{"id":"b","text":"szyjki wyrostka kłykciowego i przedniego brzegu krążka stawowego"},{"id":"c","text":"wewnętrznej powierzchni gałęzi żuchwy i kąta żuchwy"},{"id":"d","text":"wyrostka dziobiastego i przedniej części gałęzi żuchwy"},{"id":"e","text":"dolnej granicy bocznej powierzchni gałęzi i kąta żuchwy"}]',
  'b',
  E'Mięsień skrzydłowy boczny górny przyczepia się do **szyjki wyrostka kłykciowego** ORAZ do **przedniego brzegu krążka stawowego** – to unikalny przyczep do samego krążka, odróżniający go od dolnego.\n\n**A** mylnie pomija przyczep do krążka. **C** to przyczep skrzydłowego przyśrodkowego. **D** to skroniowy. **E** to żwacz.',
  true, 'single_choice'
),

(
  'nz-q-063', 'NZ-01',
  'Mięsień skrzydłowy boczny dolny przyczepia się końcowo wyłącznie do:',
  '[{"id":"a","text":"szyjki wyrostka kłykciowego i przedniego brzegu krążka stawowego"},{"id":"b","text":"wewnętrznej powierzchni gałęzi żuchwy i kąta żuchwy"},{"id":"c","text":"szyjki wyrostka kłykciowego żuchwy"},{"id":"d","text":"wyrostka dziobiastego i przedniej krawędzi gałęzi żuchwy"},{"id":"e","text":"dolnej granicy bocznej powierzchni gałęzi i kąta żuchwy"}]',
  'c',
  E'Mięsień skrzydłowy boczny dolny przyczepia się **wyłącznie do szyjki wyrostka kłykciowego** – bez przyczepu do krążka.\n\n**A** to przyczep mięśnia skrzydłowego bocznego **górnego** (z krążkiem). Różnica między górnym a dolnym: górny ma podwójny przyczep (kłykieć + krążek), dolny tylko jeden (kłykieć). To najczęściej mylony szczegół na egzaminie.',
  true, 'single_choice'
),

(
  'nz-q-064', 'NZ-01',
  'Mięsień skrzydłowy przyśrodkowy bierze początek od:',
  '[{"id":"a","text":"dolnego brzegu łuku jarzmowego i wyrostka jarzmowego kości skroniowej"},{"id":"b","text":"bocznej powierzchni czaszki na całej długości kresy skroniowej górnej"},{"id":"c","text":"dolnej powierzchni skrzydła większego i grzebienia podskroniowego kości klinowej"},{"id":"d","text":"przyśrodkowej powierzchni blaszki bocznej wyrostka skrzydłowatego i wyrostka piramidowego kości podniebiennej"},{"id":"e","text":"bocznej powierzchni blaszki bocznej wyrostka skrzydłowatego kości klinowej"}]',
  'd',
  E'Mięsień skrzydłowy przyśrodkowy ma dwa przyczepy początkowe: **przyśrodkową powierzchnię blaszki bocznej** wyrostka skrzydłowatego kości klinowej ORAZ **wyrostek piramidowy kości podniebiennej**.\n\n**E** opisuje przyczep **skrzydłowego bocznego dolnego** (boczna powierzchnia blaszki bocznej). Różnica: przyśrodkowy bierze się od przyśrodkowej powierzchni, boczny od bocznej.',
  true, 'single_choice'
),

(
  'nz-q-065', 'NZ-01',
  'Brzusiec przedni mięśnia dwubrzuścowego bierze początek od:',
  '[{"id":"a","text":"wcięcia sutkowatego i powierzchni wyrostka sutkowatego kości skroniowej"},{"id":"b","text":"kolca bródkowego na wewnętrznej powierzchni żuchwy"},{"id":"c","text":"wyrostka rylcowatego kości skroniowej"},{"id":"d","text":"wewnętrznej powierzchni żuchwy wzdłuż kresy żuchwowo-gnykowej"},{"id":"e","text":"dołka na przyśrodkowej powierzchni żuchwy przy spojeniu"}]',
  'e',
  E'Brzusiec przedni mięśnia dwubrzuścowego bierze początek od **dołka na przyśrodkowej powierzchni żuchwy** (dołek dwubrzuścowy) w pobliżu spojenia.\n\n**A** to przyczep **brzuśca tylnego** (wcięcie sutkowate). Mylenie obu brzuśców to bardzo częsty błąd – przedni = żuchwa, tylny = wyrostek sutkowaty.',
  true, 'single_choice'
),

(
  'nz-q-066', 'NZ-01',
  'Brzusiec tylny mięśnia dwubrzuścowego jest unerwiony przez:',
  '[{"id":"a","text":"gałąź nerwu twarzowego"},{"id":"b","text":"nerw żuchwowo-gnykowy"},{"id":"c","text":"nerw językowo-gardłowy"},{"id":"d","text":"gałąź nerwu językowego"},{"id":"e","text":"nerw podjęzykowy"}]',
  'a',
  E'**Brzusiec tylny** mięśnia dwubrzuścowego unerwiony jest przez **gałąź nerwu twarzowego (VII)**.\n\n**Brzusiec przedni** unerwiony jest przez **nerw żuchwowo-gnykowy** (gałąź V₃). To jedyny mięsień żucia i okolicy, którego dwa brzuśce mają różne unerwienie – stąd to ulubione pytanie egzaminatorów.',
  true, 'single_choice'
),

(
  'nz-q-067', 'NZ-01',
  'Które mięśnie odpowiadają za przywodzenie żuchwy?',
  '[{"id":"a","text":"skrzydłowy boczny dolny, dwubrzuścowy i żuchwowo-gnykowy"},{"id":"b","text":"żwacz, skroniowy i skrzydłowy przyśrodkowy"},{"id":"c","text":"skroniowy, skrzydłowy boczny górny i dwubrzuścowy"},{"id":"d","text":"skrzydłowy przyśrodkowy, dwubrzuścowy i łopatkowo-gnykowy"},{"id":"e","text":"żwacz, skrzydłowy boczny dolny i tarczowo-gnykowy"}]',
  'b',
  E'**Przywodzenie** (zamykanie ust) realizują: **żwacz + skroniowy + skrzydłowy przyśrodkowy**. Skrzydłowy boczny górny stabilizuje krążek i kłykieć podczas przywodzenia, ale nie jest mięśniem zamykającym.\n\n**A** to mięśnie odwodzenia. **C** mylnie dodaje dwubrzuścowy (otwiera usta). Mnemotechnika: **Ż-S-S** zamyka.',
  true, 'single_choice'
),

(
  'nz-q-068', 'NZ-01',
  'Który mięsień inicjuje translację wyrostka kłykciowego podczas odwodzenia żuchwy?',
  '[{"id":"a","text":"mięsień żwacz"},{"id":"b","text":"mięsień skroniowy"},{"id":"c","text":"mięsień skrzydłowy boczny dolny"},{"id":"d","text":"mięsień skrzydłowy przyśrodkowy"},{"id":"e","text":"mięsień mostkowo-obojczykowo-sutkowy"}]',
  'c',
  E'**Mięsień skrzydłowy boczny dolny** inicjuje translacyjny komponent odwodzenia żuchwy – pociąga wyrostek kłykciowy ku przodowi i przyśrodkowo, umożliwiając ślizg w przestrzeni górnej SSŻ.\n\nMięsień skrzydłowy boczny **górny** jest podczas odwodzenia nieaktywny – aktywuje się dopiero podczas przywodzenia.',
  true, 'single_choice'
),

(
  'nz-q-069', 'NZ-01',
  'Retruzja żuchwy obejmuje jej cofnięcie ku tyłowi w zakresie:',
  '[{"id":"a","text":"0–0,5 mm od pozycji zwarcia centralnego"},{"id":"b","text":"2–5 mm od pozycji zwarcia centralnego"},{"id":"c","text":"5–10 mm od pozycji zwarcia centralnego"},{"id":"d","text":"0–2 mm od pozycji zwarcia centralnego"},{"id":"e","text":"0,5–3 mm od pozycji zwarcia centralnego"}]',
  'd',
  E'Retruzja żuchwy to bardzo ograniczony ruch ku tyłowi w zakresie **0–2 mm** od pozycji zwarcia centralnego.\n\nRealzują go **tylne włókna mięśnia skroniowego** oraz brzusiec tylny dwubrzuścowego. To klinicznie ważny zakres – wyznacza różnicę między okluzją centralną a relacją centralną.',
  true, 'single_choice'
),

(
  'nz-q-070', 'NZ-01',
  'Laterotruzja żuchwy to ruch ku stronie, po której:',
  '[{"id":"a","text":"głowa żuchwy wysuwa się do przodu i ku przyśrodkowi"},{"id":"b","text":"mięsień skrzydłowy boczny dolny jest aktywny"},{"id":"c","text":"głowa żuchwy opuszcza dołek i przesuwa się po guzku stawowym"},{"id":"d","text":"głowa żuchwy przemieszcza się ku przyśrodkowi i do przodu"},{"id":"e","text":"głowa żuchwy pozostaje w dołku lub nieznacznie się rotuje"}]',
  'e',
  E'**Laterotruzja** = ruch w stronę **roboczą** (working side), po której głowa żuchwy **pozostaje w dołku** lub nieznacznie rotuje – to punkt obrotu.\n\n**Mediotruzja** = ruch po stronie balansowej (non-working), gdzie głowa przemieszcza się ku przyśrodkowi i do przodu. **D** opisuje mediotruzję, nie laterotruzję – klasyczne odwrócenie.',
  true, 'single_choice'
),

(
  'nz-q-071', 'NZ-01',
  'Które mięśnie zaliczamy do grupy mięśni nadgnykowych?',
  '[{"id":"a","text":"żuchwowo-gnykowy, bródkowo-gnykowy, rylcowo-gnykowy i dwubrzuścowy"},{"id":"b","text":"mostkowo-gnykowy, mostkowo-tarczycowy, tarczowo-gnykowy i łopatkowo-gnykowy"},{"id":"c","text":"żuchwowo-gnykowy, mostkowo-gnykowy, tarczowo-gnykowy i dwubrzuścowy"},{"id":"d","text":"bródkowo-gnykowy, mostkowo-tarczycowy, łopatkowo-gnykowy i rylcowo-gnykowy"},{"id":"e","text":"skroniowy, żwacz, skrzydłowy przyśrodkowy i dwubrzuścowy"}]',
  'a',
  E'Mięśnie **nadgnykowe** (powyżej kości gnykowej): **żuchwowo-gnykowy, bródkowo-gnykowy, rylcowo-gnykowy i dwubrzuścowy**. Przyczepiają się do żuchwy lub czaszki i kości gnykowej – **opuszczają żuchwę lub unoszą kość gnykową**.\n\n**B** to w całości mięśnie **podgnykowe**. **C i D** mieszają obie grupy.',
  true, 'single_choice'
),

(
  'nz-q-072', 'NZ-01',
  'Mięsień żuchwowo-gnykowy jest unerwiony przez:',
  '[{"id":"a","text":"gałąź nerwu twarzowego"},{"id":"b","text":"nerw żuchwowo-gnykowy jako gałąź nerwu żuchwowego"},{"id":"c","text":"nerw podjęzykowy"},{"id":"d","text":"gałąź nerwu językowo-gardłowego"},{"id":"e","text":"nerw szyjny C1 przebiegający wzdłuż nerwu podjęzykowego"}]',
  'b',
  E'Mięsień żuchwowo-gnykowy unerwiony jest przez **nerw żuchwowo-gnykowy** – gałąź nerwu żuchwowego (V₃).\n\n**A** (nerw twarzowy VII) unerwia brzusiec tylny dwubrzuścowego i mięsień rylcowo-gnykowy. **E** (C1 przez XII) unerwia mięsień bródkowo-gnykowy. Mylenie tych unerwień to typowy błąd.',
  true, 'single_choice'
),

(
  'nz-q-073', 'NZ-01',
  'Mięsień bródkowo-gnykowy jest unerwiony przez:',
  '[{"id":"a","text":"nerw żuchwowy"},{"id":"b","text":"nerw twarzowy"},{"id":"c","text":"nerw szyjny C1 przebiegający wzdłuż nerwu podjęzykowego"},{"id":"d","text":"nerw podjęzykowy bezpośrednio"},{"id":"e","text":"nerw językowo-gardłowy"}]',
  'c',
  E'Mięsień bródkowo-gnykowy jest unerwiony przez **włókna nerwu szyjnego C1**, które biegną wzdłuż nerwu podjęzykowego (XII) – używają go jako "autostrady", ale to nie są włókna XII.\n\n**D** (podjęzykowy bezpośrednio) to klasyczny błąd – XII unerwia mięśnie języka, nie bródkowo-gnykowy. **A** (V3) to unerwienie żuchwowo-gnykowego.',
  true, 'single_choice'
),

(
  'nz-q-074', 'NZ-01',
  'Mięsień rylcowo-gnykowy jest unerwiony przez:',
  '[{"id":"a","text":"nerw językowo-gardłowy"},{"id":"b","text":"nerw żuchwowy"},{"id":"c","text":"nerw żuchwowo-gnykowy"},{"id":"d","text":"gałąź nerwu twarzowego"},{"id":"e","text":"nerw dodatkowy"}]',
  'd',
  E'**Mięsień rylcowo-gnykowy** unerwiony jest przez **gałąź nerwu twarzowego (VII)** – tak samo jak brzusiec tylny dwubrzuścowego.\n\n**A** (językowo-gardłowy IX) unerwia mięsień rylcowo-gardłowy – jedna litera różnicy, częsty błąd. **E** (nerw dodatkowy XI) unerwia MOS i mięsień czworoboczny.',
  true, 'single_choice'
),

(
  'nz-q-075', 'NZ-01',
  'Które mięśnie zaliczamy do grupy mięśni podgnykowych?',
  '[{"id":"a","text":"żuchwowo-gnykowy, bródkowo-gnykowy i rylcowo-gnykowy"},{"id":"b","text":"dwubrzuścowy, żuchwowo-gnykowy i mostkowo-gnykowy"},{"id":"c","text":"skroniowy, żwacz i skrzydłowy przyśrodkowy"},{"id":"d","text":"tarczowo-gnykowy, mostkowo-gnykowy i dwubrzuścowy"},{"id":"e","text":"mostkowo-gnykowy, mostkowo-tarczycowy, tarczowo-gnykowy i łopatkowo-gnykowy"}]',
  'e',
  E'Mięśnie **podgnykowe** (poniżej kości gnykowej): **mostkowo-gnykowy, mostkowo-tarczycowy, tarczowo-gnykowy i łopatkowo-gnykowy**. Stabilizują kość gnykową podczas żucia i mowy, unerwione przez pętlę szyjną.\n\n**A** to mięśnie nadgnykowe. **D** mylnie dodaje dwubrzuścowy (nadgnykowy).',
  true, 'single_choice'
),

(
  'nz-q-076', 'NZ-01',
  'Główną funkcją mięśnia mostkowo-gnykowego jest:',
  '[{"id":"a","text":"obniżanie kości gnykowej po zakończeniu aktu połykania"},{"id":"b","text":"unoszenie kości gnykowej podczas inicjacji połykania"},{"id":"c","text":"przesuwanie kości gnykowej ku przodowi podczas mowy"},{"id":"d","text":"stabilizacja krtani podczas wdechu nosowego"},{"id":"e","text":"obniżanie żuchwy podczas szerokiego otwarcia ust"}]',
  'a',
  E'**Mięsień mostkowo-gnykowy** obniża kość gnykową **po połknięciu** – przywraca ją do pozycji spoczynkowej po tym, jak mięśnie nadgnykowe uniosły ją podczas aktu połykania.\n\n**B** to rola mięśni **nadgnykowych** (nie podgnykowych). Zapamiętaj: nadgnykowe unoszą, podgnykowe opuszczają kość gnykową.',
  true, 'single_choice'
),

(
  'nz-q-077', 'NZ-01',
  'Mięsień łopatkowo-gnykowy, poza obniżaniem kości gnykowej, pełni ważną dodatkową funkcję:',
  '[{"id":"a","text":"stabilizacji głowy podczas mowy i połykania"},{"id":"b","text":"napinania powięzi szyi i zmniejszania ciśnienia w żyłach szyjnych"},{"id":"c","text":"unoszenia łopatki podczas wznoszenia kończyny górnej"},{"id":"d","text":"rotacji głowy w stronę przeciwną przy jednostronnym skurczu"},{"id":"e","text":"zamykania jamy ustnej podczas aktu połykania"}]',
  'b',
  E'Mięsień łopatkowo-gnykowy **napina powięź głęboką szyi** i tym samym **zmniejsza ciśnienie w żyłach szyjnych** – ważna funkcja hemodynamiczna zapobiegająca kolapsowi żył szyjnych podczas wdechu.\n\n**C** to funkcja mięśnia czworobocznego (trapezius) i zębatego przedniego. **D** to funkcja MOS.',
  true, 'single_choice'
),

(
  'nz-q-078', 'NZ-01',
  'Jednostronny skurcz mięśnia mostkowo-obojczykowo-sutkowego powoduje:',
  '[{"id":"a","text":"zgięcie głowy do przodu i obniżenie kości gnykowej"},{"id":"b","text":"wyprost głowy i odchylenie ku tyłowi"},{"id":"c","text":"rotację głowy w stronę przeciwną i zgięcie boczne ku tej samej stronie"},{"id":"d","text":"rotację głowy w tę samą stronę i zgięcie boczne ku stronie przeciwnej"},{"id":"e","text":"uniesienie obojczyka i pierwszego żebra"}]',
  'c',
  E'Jednostronny skurcz MOS = **rotacja głowy w stronę PRZECIWNĄ** + **zgięcie boczne ku tej SAMEJ stronie**.\n\n**D** odwraca kierunek rotacji – to klasyczny dystraktor testujący czy student nie myli rotacji z ipsilateralną. Obustronne skurcze MOS = zgięcie głowy do przodu.',
  true, 'single_choice'
),

(
  'nz-q-079', 'NZ-01',
  'Klinicznie istotna funkcja mięśnia szerokiego szyi polega na:',
  '[{"id":"a","text":"unoszeniu żuchwy i wspomaganiu przywodzenia"},{"id":"b","text":"stabilizacji kości gnykowej podczas połykania"},{"id":"c","text":"unoszeniu kąta ust i napinaniu policzków"},{"id":"d","text":"zmniejszaniu ciśnienia w żyle szyjnej zewnętrznej"},{"id":"e","text":"napinaniu skóry szyi i stabilizacji kręgosłupa szyjnego"}]',
  'd',
  E'Mięsień szeroki szyi (platysma) **zmniejsza ciśnienie w żyle szyjnej zewnętrznej** – napinając skórę i powięź szyi, zapobiega kolapsowi żyły podczas głębokiego wdechu.\n\n**A** – platysma wspomagająco uczestniczy w odwodzeniu żuchwy (nie przywodzeniu). **C** to funkcja mięśni mimicznych twarzy (np. jarzmowy większy).',
  true, 'single_choice'
),

(
  'nz-q-080', 'NZ-01',
  'Kość gnykowa składa się z:',
  '[{"id":"a","text":"trzonu, pary rogów większych i wyrostka rylcowatego"},{"id":"b","text":"trzonu, pary rogów mniejszych i blaszki poziomej"},{"id":"c","text":"trzonu i jednej pary rogów przednich i tylnych"},{"id":"d","text":"dwóch połówek połączonych szwem i jednej pary rogów"},{"id":"e","text":"trzonu, pary rogów większych i pary rogów mniejszych"}]',
  'e',
  E'Kość gnykowa = **trzon** + para **rogów większych** + para **rogów mniejszych** = łącznie 5 elementów.\n\n**A** – wyrostek rylcowaty należy do kości skroniowej, nie gnykowej. **D** – kość gnykowa nie ma szwu łączącego dwie połówki.',
  true, 'single_choice'
),

(
  'nz-q-081', 'NZ-01',
  'Na jakim poziomie kręgosłupa szyjnego zlokalizowana jest kość gnykowa?',
  '[{"id":"a","text":"między kręgiem C3 a C4"},{"id":"b","text":"między kręgiem C1 a C2"},{"id":"c","text":"między kręgiem C5 a C6"},{"id":"d","text":"między kręgiem C2 a C3"},{"id":"e","text":"na poziomie kręgu C6"}]',
  'a',
  E'Kość gnykowa zlokalizowana jest na poziomie **C3** (między C3 a C4).\n\n**D** (C2–C3) to o jeden poziom za wysoko – klasyczny błąd o jedną przestrzeń. **E** (C6) to poziom chrząstki pierścieniowatej krtani. Zapamiętaj: **C3 = gnykowa**, **C6 = cricoid**.',
  true, 'single_choice'
),

(
  'nz-q-082', 'NZ-01',
  'Kręg C1 wyróżnia się spośród wszystkich pozostałych kręgów tym, że:',
  '[{"id":"a","text":"posiada najdłuższy wyrostek kolczysty wyczuwalny przez skórę"},{"id":"b","text":"nie posiada trzonu, który zastępuje ząb kręgu C2"},{"id":"c","text":"jego wyrostki poprzeczne nie posiadają otworów dla tętnicy kręgowej"},{"id":"d","text":"łączy się z kością potyliczną za pomocą stawu obrotowego"},{"id":"e","text":"posiada powierzchnie stawowe wyłącznie po stronie dolnej"}]',
  'b',
  E'Kręg C1 (atlas) **nie posiada trzonu** – w toku rozwoju trzon C1 oddzielił się i zrósł z C2, tworząc ząb obrotnika. Atlas ma tylko łuk przedni, łuk tylny i dwie masy boczne.\n\n**D** – staw szczytowo-potyliczny to staw elipsoidalny (do ruchów zgięcia/wyprostu), nie obrotowy. Staw obrotowy to szczytowo-obrotowy (C1–C2).',
  true, 'single_choice'
),

(
  'nz-q-083', 'NZ-01',
  'Charakterystyczną cechą kręgu C2 jest posiadanie zęba, który embryologicznie jest:',
  '[{"id":"a","text":"bocznym wyrostkiem kości klinowej"},{"id":"b","text":"wyrostkiem kolczystym szczególnie wydłużonym"},{"id":"c","text":"zrośniętym trzonem kręgu C1"},{"id":"d","text":"wyrostkiem poprzecznym kręgu C1"},{"id":"e","text":"niezesyfikowaną chrząstką szczytową"}]',
  'c',
  E'Ząb kręgu C2 (dens axis) jest embryologicznie **zrośniętym trzonem kręgu C1** – w toku rozwoju oddzielił się od atlasu i zlał z C2. Działa jako oś obrotu dla atlasu.\n\nTo ważne klinicznie: złamanie zęba lub uszkodzenie więzadła poprzecznego → niestabilność → zagrożenie rdzenia kręgowego.',
  true, 'single_choice'
),

(
  'nz-q-084', 'NZ-01',
  'Kręg C7 wyróżnia się spośród pozostałych kręgów szyjnych przede wszystkim tym, że:',
  '[{"id":"a","text":"nie posiada trzonu i ma pierścieniowaty kształt"},{"id":"b","text":"posiada ząb będący elementem stawu szczytowo-obrotowego"},{"id":"c","text":"jego otwory poprzeczne są największe i przewodzą obie tętnice kręgowe"},{"id":"d","text":"posiada najdłuższy wyrostek kolczysty wyczuwalny przez skórę"},{"id":"e","text":"łączy się z pierwszą parą żeber za pomocą stawów żebrowo-poprzecznych"}]',
  'd',
  E'Kręg C7 = **vertebra prominens** – posiada najdłuższy wyrostek kolczysty ze wszystkich kręgów szyjnych, łatwo wyczuwalny przez skórę. Jest standardowym punktem orientacyjnym przy liczeniu kręgów.\n\n**A** opisuje C1 (atlas). **B** opisuje C2 (axis). **C** jest odwrotnością prawdy – C7 ma małe lub nieobecne otwory poprzeczne, tętnice kręgowe nie przechodzą przez C7.',
  true, 'single_choice'
),

(
  'nz-q-085', 'NZ-01',
  'Uraz smagnięcia biczem najczęściej powstaje w wyniku:',
  '[{"id":"a","text":"bezpośredniego uderzenia w żuchwę powodującego dyslokację SSŻ"},{"id":"b","text":"stopniowego przeciążenia mięśni szyi w przebiegu bruksizmu"},{"id":"c","text":"nagłego skurczu mięśni głębokich szyi przy zwężeniu kanału kręgowego"},{"id":"d","text":"upadku na głowę z wysokości i gwałtownego zgięcia szyi"},{"id":"e","text":"gwałtownego przyspieszenia i hamowania głowy w wypadku komunikacyjnym"}]',
  'e',
  E'Uraz whiplash = mechanizm **przyspieszenia-hamowania**: głowa gwałtownie odchyla się ku tyłowi (hiper-ekstensja), a następnie ku przodowi (hiper-fleksja). Najczęściej w **wypadkach komunikacyjnych** przy uderzeniu od tyłu.\n\nKlinicznie ważne: ten uraz może wywołać lub zaostrzyć dysfunkcję SSŻ przez napięcie mięśniowe i bezpośredni uraz.',
  true, 'single_choice'
),

(
  'nz-q-086', 'NZ-01',
  'Która odmiana brodawek językowych jest pozbawiona kubków smakowych i pełni wyłącznie funkcję mechaniczną?',
  '[{"id":"a","text":"brodawki nitkowate"},{"id":"b","text":"brodawki grzybowate"},{"id":"c","text":"brodawki liściaste"},{"id":"d","text":"brodawki wałowate"},{"id":"e","text":"brodawki stożkowate"}]',
  'a',
  E'**Brodawki nitkowate** (filiformes) – najliczniejsze, pokrywają całą powierzchnię grzbietową języka – **nie posiadają kubków smakowych**. Pełnią funkcję mechaniczną: nadają językowi szorstką powierzchnię ułatwiającą mieszanie i przesuwanie pokarmu.\n\nWszystkie pozostałe typy (grzybowate, liściaste, wałowate) **posiadają kubki smakowe**.',
  true, 'single_choice'
),

(
  'nz-q-087', 'NZ-01',
  'Które brodawki językowe tworzą rząd graniczny na granicy 2/3 przednich i 1/3 tylnej języka i posiadają największe kubki smakowe?',
  '[{"id":"a","text":"brodawki liściaste"},{"id":"b","text":"brodawki wałowate"},{"id":"c","text":"brodawki grzybowate"},{"id":"d","text":"brodawki nitkowate"},{"id":"e","text":"brodawki stożkowate"}]',
  'b',
  E'**Brodawki wałowate** (okolone, circumvallate) tworzą charakterystyczny **rząd V** na granicy 2/3 przednich i 1/3 tylnej języka. Mają największe kubki smakowe i jest ich 8–12.\n\n**Brodawki liściaste** (A) zlokalizowane są na bocznych brzegach języka, nie na granicy 2/3. **Grzybowate** (C) rozsiane są po całej powierzchni.',
  true, 'single_choice'
),

(
  'nz-q-088', 'NZ-01',
  'Który nerw przewodzi bodźce smakowe z 2/3 przednich języka?',
  '[{"id":"a","text":"nerw językowo-gardłowy"},{"id":"b","text":"nerw podjęzykowy"},{"id":"c","text":"struna bębenkowa"},{"id":"d","text":"nerw błędny"},{"id":"e","text":"gałąź językowa nerwu żuchwowego"}]',
  'c',
  E'Smak z **2/3 przednich** języka: **struna bębenkowa** (chorda tympani) – gałąź nerwu twarzowego (VII).\n\n**E** (gałąź językowa V₃) przewodzi **czucie dotykowe** z 2/3 przednich – nie smak! Struna bębenkowa tylko "jedzie" nerwem językowym jak pasażer, ale jej włókna należą do VII. **A** (IX) = smak z 1/3 tylnej.',
  true, 'single_choice'
),

(
  'nz-q-089', 'NZ-01',
  'Przewód ślinianki przyusznej otwiera się na:',
  '[{"id":"a","text":"brodawce podjęzykowej przy ujściu żuchwy"},{"id":"b","text":"dnie jamy ustnej bocznie od wędzidełka języka"},{"id":"c","text":"podniebieniu twardym na poziomie zębów trzonowych"},{"id":"d","text":"błonie śluzowej policzka naprzeciwko drugiego zęba trzonowego górnego"},{"id":"e","text":"szczycie wyrostka zębodołowego w okolicy zęba mądrości"}]',
  'd',
  E'Przewód ślinianki przyusznej (przewód Stenona) otwiera się na **błonie śluzowej policzka naprzeciwko drugiego zęba trzonowego górnego**.\n\n**A i B** opisują okolicę ślinianki podżuchwowej (przewód Whartona otwiera się na brodawce podjęzykowej). Mylenie ujść obu przewodów to klasyczny błąd.',
  true, 'single_choice'
),

(
  'nz-q-090', 'NZ-01',
  'Ślinianki przyuszne produkują wydzielinę wyłącznie:',
  '[{"id":"a","text":"śluzową bogatą w mucynę"},{"id":"b","text":"mieszaną surowiczo-śluzową"},{"id":"c","text":"śluzowo-surowiczą o odczynie kwaśnym"},{"id":"d","text":"enzymatyczną bogatą wyłącznie w lizozym"},{"id":"e","text":"surowiczą bogatą w amylazę ślinową"}]',
  'e',
  E'Ślinianki przyuszne produkują **wyłącznie wydzielinę surowiczą**, bogatą w **amylazę ślinową** (ptyalinę) – enzym rozkładający skrobię.\n\n**A** (śluzowa) = ślinianki **podjęzykowe** (sublingualne). **B** (mieszana) = ślinianki **podżuchwowe** (submandibularne). Zapamiętaj: Przyuszna = **surowicza**, Podżuchwowa = **mieszana**, Podjęzykowa = **śluzowa**.',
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
