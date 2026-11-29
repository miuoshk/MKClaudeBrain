-- ============================================
-- BATCH 1/3 — Pytania NZ-Q-001 do NZ-Q-030
-- Tematy: US definicja, kości czaszki, szczęka, żuchwa,
--         kość klinowa, podstawy SSŻ i krążka stawowego
-- Rozkład poprawnych: A×6, B×6, C×6, D×6, E×6
-- Uruchom w Supabase SQL Editor (idempotentne)
-- ============================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id,
  explanation, difficulty, is_active, question_type
)
VALUES

(
  'nz-q-001', 'NZ-01',
  'Który z wymienionych elementów wchodzi w skład zespołu zębowo-zębodołowego?',
  '[{"id":"a","text":"więzadła ozębnej, cement korzeniowy i kość wyrostka zębodołowego"},{"id":"b","text":"więzadła torebkowe, chrząstka stawowa i błona maziowa stawu"},{"id":"c","text":"więzadła krążkowe, krążek stawowy i przestrzenie stawowe"},{"id":"d","text":"więzadła szyjne, powięź głęboka szyjna i mięśnie żucia"},{"id":"e","text":"więzadła tarczowo-gnykowe, kość gnykowa i chrząstki krtani"}]',
  'a',
  E'**Zespół zębowo-zębodołowy** (periodontium) obejmuje: ząb, więzadła ozębnej, cement korzeniowy, kość wyrostka zębodołowego i dziąsło.\n\n**Dlaczego B jest błędne:** błona maziowa i chrząstka stawowa to struktury SSŻ – mylenie periodontium z aparatem stawowym to klasyczny błąd poznawczy.\n\n**C** opisuje struktury piętrowości stawu skroniowo-żuchwowego, nie aparatu zawieszeniowego zęba.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-002', 'NZ-01',
  'Układ stomatognatyczny człowieka odpowiada bezpośrednio za:',
  '[{"id":"a","text":"kontrolę napięcia mięśni posturalnych i równowagę ciała"},{"id":"b","text":"żucie, mowę, połykanie i odbiór bodźców smakowych"},{"id":"c","text":"regulację ciśnienia tętniczego i częstości akcji serca"},{"id":"d","text":"produkcję hormonów anabolicznych i regulację metabolizmu"},{"id":"e","text":"termoregulację i utrzymanie homeostazy płynowej ustroju"}]',
  'b',
  E'Układ stomatognatyczny ma cztery główne funkcje: **żucie, mowę, połykanie i odbiór bodźców smakowych**. Dodatkowo wspomagająco uczestniczy w oddychaniu.\n\nPozostałe odpowiedzi dotyczą układu nerwowego autonomicznego, hormonalnego i termoregulacyjnego – poza zakresem US.',
  'latwe', true, 'single_choice'
),

(
  'nz-q-003', 'NZ-01',
  'Która z wymienionych kości buduje zarówno dół środkowy czaszki, jak i boczną ścianę oczodołu?',
  '[{"id":"a","text":"kość czołowa"},{"id":"b","text":"kość potyliczna"},{"id":"c","text":"kość klinowa"},{"id":"d","text":"kość skroniowa"},{"id":"e","text":"kość sitowa"}]',
  'c',
  E'**Kość klinowa**: skrzydła większe tworzą dno dołu środkowego czaszki, a jednocześnie boczną ścianę oczodołu.\n\n**Kość sitowa** tworzy dół przedni i ścianę **przyśrodkową** oczodołu (nie boczną) – to klasyczny dystraktor. **Kość czołowa** = dół przedni + strop oczodołu. **Kość skroniowa** = dół środkowy i tylny, ale nie buduje oczodołu.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-004', 'NZ-01',
  'Która kość tworzy ruchomy szkielet dolnej części twarzy i nie posiada bezpośredniego połączenia kostnego z czaszką?',
  '[{"id":"a","text":"kość jarzmowa"},{"id":"b","text":"kość nosowa"},{"id":"c","text":"kość szczękowa"},{"id":"d","text":"żuchwa"},{"id":"e","text":"kość gnykowa"}]',
  'd',
  E'**Żuchwa** jest jedyną ruchomą kością twarzoczaszki – podwieszona na mięśniach, więzadłach i tkankach miękkich, bez połączenia kostnego z czaszką.\n\n**Kość gnykowa** (E) to świetny dystraktor – ona też nie ma połączenia kostnego z żadną inną kością, ale nie tworzy szkieletu twarzy i nie wchodzi w skład twarzoczaszki. **Szczęka** jest nieruchoma – zrośnięta szwami.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-005', 'NZ-01',
  'Który wyrostek kości klinowej stanowi miejsce przyczepu dla mięśni żucia?',
  '[{"id":"a","text":"wyrostek jarzmowy"},{"id":"b","text":"wyrostek sutkowaty"},{"id":"c","text":"wyrostek rylcowaty"},{"id":"d","text":"wyrostek dziobiasty"},{"id":"e","text":"wyrostek skrzydłowaty"}]',
  'e',
  E'**Wyrostek skrzydłowaty** kości klinowej zawiera blaszkę boczną i przyśrodkową – do obu przyczepiają się mięśnie skrzydłowe.\n\n**Wyrostek sutkowaty** i **rylcowaty** należą do kości skroniowej. **Wyrostek dziobiasty** to część żuchwy (przyczep mięśnia skroniowego). **Wyrostek jarzmowy** buduje łuk jarzmowy.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-006', 'NZ-01',
  'Zatoka szczękowa wyścielona jest od wewnątrz:',
  '[{"id":"a","text":"błoną śluzową z nabłonkiem rzęskowym"},{"id":"b","text":"błoną śluzową z nabłonkiem wielowarstwowym płaskim"},{"id":"c","text":"okostną pokrytą tkanką łączną gęstą"},{"id":"d","text":"błoną surowiczą z mezoteliocytami"},{"id":"e","text":"nabłonkiem walcowatym pozbawionym urzęsienia"}]',
  'a',
  E'Zatoka szczękowa (jak wszystkie zatoki przynosowe) wyścielona jest **błoną Schneiderian** – błoną śluzową z nabłonkiem rzęskowym walcowatym wielorzędowym (typ oddechowy).\n\n**B** (nabłonek wielowarstwowy płaski) to wyściółka jamy ustnej i przełyku. **E** (bez rzęsek) to celowy dystraktor – brak rzęsek uniemożliwiałby oczyszczanie zatoki. Rzęski transportują śluz ku otworowi zatoki.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-007', 'NZ-01',
  'Główną funkcją więzadeł ozębnej jest:',
  '[{"id":"a","text":"łączenie szczęki z żuchwą za pomocą tkanki chrzęstnej"},{"id":"b","text":"zawieszanie zęba w zębodole i amortyzowanie sił okluzyjnych"},{"id":"c","text":"uszczelnianie bruzdy dziąsłowej i ochrona przed infekcją"},{"id":"d","text":"unerwienie zęba włóknami czuciowymi nerwu trójdzielnego"},{"id":"e","text":"produkcja płynu dziąsłowego odżywiającego cement korzeniowy"}]',
  'b',
  E'Więzadła ozębnej **zawieszają ząb w zębodole** i działają jak amortyzator sprężysty podczas sił okluzyjnych. Zawierają receptory proprioceptywne przekazujące informacje o nacisku do OUN.\n\n**A** – szczęka i żuchwa nie są połączone chrząstką, lecz stawem (SSŻ). **C** – uszczelnienie bruzdy to funkcja nabłonka łączącego, nie więzadeł ozębnej.',
  'latwe', true, 'single_choice'
),

(
  'nz-q-008', 'NZ-01',
  'Który ząb stały posiada 4–5 guzków i pełni główną rolę w miażdżeniu pokarmu?',
  '[{"id":"a","text":"ząb kłowy"},{"id":"b","text":"ząb sieczny boczny"},{"id":"c","text":"ząb trzonowy"},{"id":"d","text":"ząb przedtrzonowy pierwszy"},{"id":"e","text":"ząb sieczny przyśrodkowy"}]',
  'c',
  E'**Zęby trzonowe** mają 4–5 guzków i największą powierzchnię okluzyjną – służą do miażdżenia i mielenia pokarmu w końcowej fazie żucia.\n\n**Kły** mają 1 guzek (rozłupywanie). **Siekacze** mają brzeg sieczny (odgryzanie). **Przedtrzonowce** mają 2 guzki i zapoczątkowują rozdrabnianie pokarmu.',
  'latwe', true, 'single_choice'
),

(
  'nz-q-009', 'NZ-01',
  'Szyjka żuchwy łączy głowę żuchwy z:',
  '[{"id":"a","text":"wyrostkiem dziobiastym żuchwy"},{"id":"b","text":"kątem i trzonem żuchwy"},{"id":"c","text":"trzonem żuchwy poniżej linii zębów"},{"id":"d","text":"górnym brzegiem gałęzi żuchwy"},{"id":"e","text":"wyrostkiem kłykciowym i łukiem jarzmowym"}]',
  'd',
  E'**Szyjka żuchwy** to przewężenie wyrostka kłykciowego tuż poniżej głowy, łączące ją z górnym brzegiem gałęzi wstępującej.\n\nTo klinicznie ważne miejsce – przy ekstremalnym otwarciu ust szyjka jest narażona na złamanie, zanim dojdzie do uszkodzenia tkanek zakrążkowych (co chroni nerwy i naczynia).',
  'srednie', true, 'single_choice'
),

(
  'nz-q-010', 'NZ-01',
  'Wymiar przednio-tylny głowy żuchwy wynosi prawidłowo:',
  '[{"id":"a","text":"3–5 mm"},{"id":"b","text":"5–7 mm"},{"id":"c","text":"10–14 mm"},{"id":"d","text":"15–18 mm"},{"id":"e","text":"8–10 mm"}]',
  'e',
  E'Głowa żuchwy ma **wymiar przednio-tylny 8–10 mm** i wymiar boczno-przyśrodkowy 18–23 mm.\n\nZapamiętaj: głowa jest znacznie **szersza** (18–23 mm) niż **głęboka** (8–10 mm). Zakres 10–14 mm to celowa pułapka – mieści się między tymi dwoma wartościami i jest często wskazywany przez mylących oba wymiary.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-011', 'NZ-01',
  'Wyrostek dziobiasty żuchwy stanowi miejsce przyczepu dla:',
  '[{"id":"a","text":"mięśnia skroniowego"},{"id":"b","text":"mięśnia żwacza"},{"id":"c","text":"mięśnia skrzydłowego bocznego"},{"id":"d","text":"mięśnia dwubrzuścowego"},{"id":"e","text":"mięśnia skrzydłowego przyśrodkowego"}]',
  'a',
  E'**Mięsień skroniowy** przyczepia się do wyrostka dziobiastego i przedniej części gałęzi żuchwy – to jeden z jego kluczowych przyczepów końcowych.\n\n**Mięsień żwacz** przyczepia się do kąta i bocznej powierzchni gałęzi. **Skrzydłowy boczny dolny** przyczepia się do szyjki kłykcia. Mylenie wyrostka dziobiastego z kłykciowym na egzaminie to błąd numer jeden z tej okolicy.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-012', 'NZ-01',
  'Przez który otwór kości klinowej przechodzi gałąź żuchwowa nerwu trójdzielnego?',
  '[{"id":"a","text":"otwór okrągły"},{"id":"b","text":"otwór owalny"},{"id":"c","text":"szczelina oczodołowa górna"},{"id":"d","text":"otwór kolczysty"},{"id":"e","text":"kanał wzrokowy"}]',
  'b',
  E'Gałąź żuchwowa V₃ przechodzi przez **otwór owalny**. Przez **otwór okrągły** – V₂ (gałąź szczękowa). To klasyczne pytanie testujące mylenie odgałęzień tego samego nerwu!\n\n**Szczelina oczodołowa górna** – nerwy III, IV, V₁, VI. **Otwór kolczysty** – tętnica oponowa środkowa. **Kanał wzrokowy** – nerw wzrokowy II.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-013', 'NZ-01',
  'Zatoka klinowa zlokalizowana jest w obrębie:',
  '[{"id":"a","text":"skrzydeł mniejszych kości klinowej"},{"id":"b","text":"skrzydeł większych kości klinowej"},{"id":"c","text":"trzonu kości klinowej"},{"id":"d","text":"wyrostków skrzydłowatych kości klinowej"},{"id":"e","text":"grzebienia podskroniowego kości klinowej"}]',
  'c',
  E'**Zatoka klinowa** leży wewnątrz **trzonu kości klinowej** – centralnej, prostopadłościennej części.\n\nSkrzydła większe tworzą dno dołu środkowego czaszki. Skrzydła mniejsze tworzą strop oczodołu. Wyrostki skrzydłowate to miejsca przyczepu mięśni skrzydłowych. Żaden z tych elementów nie zawiera zatoki.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-014', 'NZ-02',
  'Staw skroniowo-żuchwowy klasyfikowany jest jako zawiasowo-posuwisty, ponieważ:',
  '[{"id":"a","text":"łączy kość ruchomą z nieruchomą za pomocą chrząstki"},{"id":"b","text":"może wykonywać wyłącznie ruchy rotacyjne wokół stałej osi"},{"id":"c","text":"zawiera chrząstkę szklistą jako główny element stawowy"},{"id":"d","text":"obok ruchów zawiasowych odbywają się w nim ruchy translacyjne"},{"id":"e","text":"jest zbudowany wyłącznie z tkanek kostnych bez chrząstki"}]',
  'd',
  E'SSŻ to staw ginglimowo-stawowy: ruch **zawiasowy** (rotacja) odbywa się w dolnym piętrze, a ruch **posuwisty** (translacja) w górnym piętrze.\n\n**B** jest odwrotnością prawdy. **C** – w SSŻ powierzchnie stawowe pokryte są tkanką **włóknistą**, nie chrząstką szklistą – to ważna i celowo testowana cecha adaptacyjna tego stawu. **A** opisuje chrząstkozrost.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-015', 'NZ-02',
  'Ile niezależnych przestrzeni stawowych zawiera jeden staw skroniowo-żuchwowy?',
  '[{"id":"a","text":"cztery przestrzenie stawowe"},{"id":"b","text":"trzy przestrzenie stawowe"},{"id":"c","text":"pięć przestrzeni stawowych"},{"id":"d","text":"jedną przestrzeń stawową"},{"id":"e","text":"dwie przestrzenie stawowe"}]',
  'e',
  E'Krążek stawowy dzieli SSŻ na **dwie niezależne przestrzenie**: górną (między dołkiem skroniowym a górną powierzchnią krążka – translacja) i dolną (między głową żuchwy a dolną powierzchnią krążka – rotacja). Każda wyścielona jest osobną błoną maziową.',
  'latwe', true, 'single_choice'
),

(
  'nz-q-016', 'NZ-02',
  'Tylne sklepienie dołu żuchwowego ma niewielką grubość kości, co oznacza, że:',
  '[{"id":"a","text":"nie jest przystosowane do przenoszenia dużych sił"},{"id":"b","text":"stanowi główne miejsce przenoszenia sił okluzyjnych"},{"id":"c","text":"ulega wyrównawczemu pogrubieniu w przebiegu bruksizmu"},{"id":"d","text":"jest chronione grubą warstwą chrząstki szklistej"},{"id":"e","text":"wykazuje najwyższą gęstość mineralną spośród elementów stawu"}]',
  'a',
  E'Tylna część dołu żuchwowego jest **cienka i nieprzeznaczona do obciążania**. W przeciwieństwie do niej, **guzek stawowy** zbudowany z grubej, zbitej kości przenosi siły okluzyjne.\n\n**B** odwraca prawdę. Cienka kość tylna jest klinicznie istotna przy urazach – złamanie podstawy czaszki przebiega często przez tę właśnie okolicę.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-017', 'NZ-02',
  'Górna blaszka zakrążkowa różni się od dolnej przede wszystkim tym, że:',
  '[{"id":"a","text":"jest zbudowana z włókien kolagenowych zamiast elastycznych"},{"id":"b","text":"jest zbudowana z włókien elastycznych zamiast kolagenowych"},{"id":"c","text":"przyczepia się do szyjki kłykcia zamiast pola bębenkowego"},{"id":"d","text":"ogranicza ruchy dotylne krążka zamiast ruchów doprzednich"},{"id":"e","text":"jest bogatsza w naczynia krwionośne niż blaszka dolna"}]',
  'b',
  E'**Górna blaszka** = włókna **elastyczne** → łączy krążek z polem bębenkowym (pasmo krążkowo-skroniowe); dzięki elastyczności generuje siłę cofającą krążek ku tyłowi.\n**Dolna blaszka** = włókna **kolagenowe** → łączy tylny brzeg krążka z kłykciem; jest nierozciągliwa.\n\n**A** odwraca ten związek – to klasyczny dystraktor testujący czy pamiętasz, która blaszka jest elastyczna.',
  'trudne', true, 'single_choice'
),

(
  'nz-q-018', 'NZ-02',
  'Przestrzeń górna stawu skroniowo-żuchwowego ograniczona jest przez:',
  '[{"id":"a","text":"wyrostek kłykciowy i dolną powierzchnię krążka stawowego"},{"id":"b","text":"wyrostek kłykciowy i górną powierzchnię krążka stawowego"},{"id":"c","text":"dołek stawowy i górną powierzchnię krążka stawowego"},{"id":"d","text":"dołek stawowy i dolną powierzchnię krążka stawowego"},{"id":"e","text":"guzek stawowy i dolną powierzchnię krążka stawowego"}]',
  'c',
  E'**Przestrzeń górna**: dołek stawowy (kość skroniowa) ↔ górna powierzchnia krążka → tu odbywa się **translacja**.\n**Przestrzeń dolna**: wyrostek kłykciowy ↔ dolna powierzchnia krążka → tu odbywa się **rotacja**.\n\nDystraktory A i B podstawiają wyrostek kłykciowy zamiast dołka stawowego – to typowy błąd zamiany elementów po obu stronach krążka.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-019', 'NZ-02',
  'W którym obszarze krążka stawowego umieszczona jest głowa żuchwy w warunkach prawidłowych?',
  '[{"id":"a","text":"w części przedniej krążka stawowego"},{"id":"b","text":"w tylnym brzegu krążka stawowego"},{"id":"c","text":"w bocznej krawędzi krążka stawowego"},{"id":"d","text":"w części pośredniej krążka stawowego"},{"id":"e","text":"w przyśrodkowej krawędzi krążka stawowego"}]',
  'd',
  E'Prawidłowo głowa żuchwy spoczywa na **części pośredniej** – najcieńszym obszarze krążka, ograniczonym grubszą częścią przednią i tylną.\n\nPrzemieszczenie głowy na **tylny brzeg** krążka (B) to kliniczny znak przemieszczenia krążka. Ciśnienie wewnątrzstawowe dociska głowę do najcieńszego miejsca – to geometryczna konieczność.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-020', 'NZ-02',
  'Krążek stawowy uzasadnia klasyfikację SSŻ jako stawu złożonego, ponieważ:',
  '[{"id":"a","text":"tworzy połączenie trzech różnych kości przez dwie powierzchnie"},{"id":"b","text":"składa się z trzech warstw chrząstki i jednej warstwy kości"},{"id":"c","text":"generuje dwie niezależne porcje płynu maziowego"},{"id":"d","text":"dzieli staw na cztery niezależne przestrzenie czynnościowe"},{"id":"e","text":"funkcjonuje jako niezesyfikowana kość umożliwiając złożone ruchy"}]',
  'e',
  E'Staw złożony z definicji wymaga co najmniej trzech kości. SSŻ łączy **tylko dwie kości** (skroniową i żuchwę), ale krążek **funkcjonuje jako niezesyfikowana trzecia kość**, co uzasadnia klasyfikację.\n\n**A** – SSŻ łączy DWIE, nie trzy kości. **D** – są dwie przestrzenie, nie cztery.',
  'trudne', true, 'single_choice'
),

(
  'nz-q-021', 'NZ-02',
  'Która struktura jest jedyną zdolną do pociągania krążka ku tyłowi względem głowy żuchwy?',
  '[{"id":"a","text":"górna blaszka zakrążkowa"},{"id":"b","text":"dolna blaszka zakrążkowa"},{"id":"c","text":"więzadło skroniowo-żuchwowe"},{"id":"d","text":"mięsień skrzydłowy boczny górny"},{"id":"e","text":"więzadło torebkowe od strony tylnej"}]',
  'a',
  E'**Górna blaszka zakrążkowa** zawiera włókna elastyczne i jest jedyną strukturą generującą siłę cofającą krążek ku tyłowi – ale TYLKO podczas szerokiego otwierania ust, gdy jest rozciągnięta.\n\n**Mięsień skrzydłowy boczny górny** (D) działa przeciwnie – ciągnie krążek **ku przodowi**. **Dolna blaszka** z włókien kolagenowych jest nieelastyczna i nie generuje sił cofających.',
  'trudne', true, 'single_choice'
),

(
  'nz-q-022', 'NZ-02',
  'Dolna blaszka zakrążkowa łączy tylny brzeg krążka z:',
  '[{"id":"a","text":"polem bębenkowym kości skroniowej"},{"id":"b","text":"tylnym brzegiem powierzchni stawowej wyrostka kłykciowego"},{"id":"c","text":"przyczepem mięśnia skrzydłowego bocznego górnego"},{"id":"d","text":"górnym brzegiem dołka stawowego kości skroniowej"},{"id":"e","text":"szczytem guzka stawowego kości skroniowej"}]',
  'b',
  E'**Dolna blaszka** (kolagenowa) = pasmo **krążkowo-kłykciowe** → łączy tylny brzeg krążka z tylnym brzegiem powierzchni stawowej wyrostka kłykciowego.\n\n**A** to przyczep GÓRNEJ blaszki (pasmo krążkowo-skroniowe). Zamiana tych przyczepów to klasyczny błąd: górna idzie ku kości **skroniowej**, dolna ku **kłykciowi**.',
  'trudne', true, 'single_choice'
),

(
  'nz-q-023', 'NZ-02',
  'Splot żylny w tkance zakrążkowej wypełnia się krwią podczas:',
  '[{"id":"a","text":"zaciskania zębów i wzrostu ciśnienia wewnątrzstawowego"},{"id":"b","text":"przywodzenia żuchwy i unoszenia ku górze"},{"id":"c","text":"ruchu doprzedniego wyrostka kłykciowego"},{"id":"d","text":"połykania i unoszenia kości gnykowej ku górze"},{"id":"e","text":"ruchu dotylnego głowy żuchwy w dołku stawowym"}]',
  'c',
  E'Gdy wyrostek kłykciowy przemieszcza się **ku przodowi** (odwodzenie, protruzja), dołek stawowy jest zwalniany, a **splot żylny wypełnia się krwią** – pełni wtedy rolę hydraulicznej poduszki.\n\n**A** – podczas zaciskania ciśnienie wewnątrzstawowe rośnie i splot jest **uciskany**, nie wypełniany. **E** – ruch dotylny również uciska splot.',
  'trudne', true, 'single_choice'
),

(
  'nz-q-024', 'NZ-02',
  'Górny przedni przyczep krążka stawowego łączy go z:',
  '[{"id":"a","text":"szyjką wyrostka kłykciowego żuchwy"},{"id":"b","text":"torebką stawową od strony przyśrodkowej"},{"id":"c","text":"przednim brzegiem powierzchni stawowej wyrostka kłykciowego"},{"id":"d","text":"przednim brzegiem powierzchni stawowej kości skroniowej"},{"id":"e","text":"bocznym aspektem guzka stawowego kości skroniowej"}]',
  'd',
  E'Krążek ma dwa przednie przyczepy:\n- **Górny** → przedni brzeg powierzchni stawowej **kości skroniowej**\n- **Dolny** → przedni brzeg powierzchni stawowej **wyrostka kłykciowego**\n\n**C** opisuje dolny przedni przyczep, nie górny. Zamiana tych dwóch to częsty błąd egzaminacyjny.',
  'trudne', true, 'single_choice'
),

(
  'nz-q-025', 'NZ-02',
  'Które stwierdzenie dotyczące ruchów w przestrzeniach SSŻ jest prawidłowe?',
  '[{"id":"a","text":"płyn maziowy produkowany jest wyłącznie w przestrzeni górnej"},{"id":"b","text":"ruch rotacyjny odbywa się głównie w przestrzeni górnej"},{"id":"c","text":"obie przestrzenie komunikują się przez otwory w krążku stawowym"},{"id":"d","text":"przestrzeń dolna umożliwia translację wyrostka kłykciowego"},{"id":"e","text":"ruch translacyjny odbywa się w przestrzeni górnej stawu"}]',
  'e',
  E'**Przestrzeń górna = translacja** (ślizg kompleksu krążek+kłykieć po powierzchni skroniowej). **Przestrzeń dolna = rotacja** (krążek obraca się na kłykciu).\n\n**B** odwraca tę zasadę – to najczęstszy błąd na egzaminie. **C** – zdrowy krążek nie ma otworów; komunikacja między przestrzeniami oznacza patologię (perforacja krążka). **D** – dolna przestrzeń to rotacja, nie translacja.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-026', 'NZ-02',
  'Błona maziowa SSŻ spełnia przede wszystkim rolę:',
  '[{"id":"a","text":"produkcji płynu stawowego o funkcji lubrykacyjnej i metabolicznej"},{"id":"b","text":"nośnika komórek odpornościowych do przestrzeni stawowej"},{"id":"c","text":"bariery uszczelniającej zapobiegającej przemieszczeniu krążka"},{"id":"d","text":"źródła komórek macierzystych regenerujących chrząstkę stawową"},{"id":"e","text":"regulatora ciśnienia osmotycznego między przestrzeniami stawu"}]',
  'a',
  E'Błona maziowa produkuje **płyn maziowy** pełniący dwie kluczowe role: **lubrykant** (zmniejsza tarcie między powierzchniami) i **medium metaboliczne** (odżywia avaskularne powierzchnie stawowe przez dyfuzję).\n\nFunkcje immunologiczne i regeneracyjne mają marginalne znaczenie w kontekście SSŻ i nie są jego pierwszoplanową funkcją.',
  'latwe', true, 'single_choice'
),

(
  'nz-q-027', 'NZ-02',
  'Translacja w stawie skroniowo-żuchwowym odbywa się między:',
  '[{"id":"a","text":"głową żuchwy a dolną powierzchnią krążka stawowego"},{"id":"b","text":"górną powierzchnią krążka a powierzchnią stawową kości skroniowej"},{"id":"c","text":"szyjką żuchwy a torebką stawową od strony bocznej"},{"id":"d","text":"dolną blaszką zakrążkową a wyrostkiem kłykciowym żuchwy"},{"id":"e","text":"guzkiem stawowym a tylną powierzchnią głowy żuchwy"}]',
  'b',
  E'Translacja = **przestrzeń górna** = między **górną powierzchnią krążka** a **powierzchnią stawową kości skroniowej** (dołek + guzek stawowy).\n\n**A** opisuje przestrzeń dolną (rotacja). Zapamiętaj: podczas translacji krążek i kłykieć przemieszczają się razem jako jeden kompleks – ślizg tego kompleksu po powierzchni skroniowej to właśnie translacja.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-028', 'NZ-02',
  'Guzek stawowy kości skroniowej jest odporny na duże siły, ponieważ:',
  '[{"id":"a","text":"jest pokryty grubą warstwą chrząstki szklistej"},{"id":"b","text":"zawiera liczne beleczki kostne gąbczaste"},{"id":"c","text":"jest zbudowany z grubej i zbitej kości"},{"id":"d","text":"jest wzmocniony przez silne więzadło torebkowe przednie"},{"id":"e","text":"posiada warstwę korową bogatą w komórki kościotwórcze"}]',
  'c',
  E'Guzek stawowy zbudowany jest z **grubej, zbitej kości** – dlatego jest odporny na obciążenia, w przeciwieństwie do cienkiego tylnego sklepienia dołu żuchwowego.\n\n**A** – w SSŻ nie ma chrząstki szklistej; powierzchnie stawowe pokrywa **włóknista tkanka łączna** – to ważna różnica od innych stawów maziówkowych.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-029', 'NZ-02',
  'Kąt nachylenia tylnego stoku guzka stawowego wyznacza przede wszystkim:',
  '[{"id":"a","text":"zakres rotacji krążka podczas przywodzenia żuchwy"},{"id":"b","text":"stopień naprężenia więzadła skroniowo-żuchwowego w spoczynku"},{"id":"c","text":"amplitudę ruchów bocznych głowy żuchwy podczas żucia"},{"id":"d","text":"drogę głowy żuchwy podczas ruchu wysuwania do przodu"},{"id":"e","text":"pozycję neutralną krążka względem głowy żuchwy w okluzji"}]',
  'd',
  E'Kąt tylnego stoku guzka stawowego wyznacza **drogę głowy żuchwy podczas protruzji** – im bardziej stromy stok, tym bardziej kłykieć opada ku dołowi podczas wysuwania. Ma to bezpośredni wpływ na okluzję i projektowanie uzupełnień protetycznych.',
  'srednie', true, 'single_choice'
),

(
  'nz-q-030', 'NZ-02',
  'Mięsień skrzydłowy boczny górny jest aktywny przede wszystkim podczas:',
  '[{"id":"a","text":"odwodzenia żuchwy i opuszczania ku dołowi"},{"id":"b","text":"protruzji żuchwy i wysuwania do przodu"},{"id":"c","text":"retruzji żuchwy i cofania ku tyłowi"},{"id":"d","text":"laterotruzji żuchwy i ruchu ku stronie roboczej"},{"id":"e","text":"przywodzenia żuchwy i dociskania zębów"}]',
  'e',
  E'**Mięsień skrzydłowy boczny górny** jest aktywny podczas **przywodzenia i zaciskania** (power stroke) – stabilizuje krążek i kłykieć podczas dużych sił okluzyjnych.\n\n**Mięsień skrzydłowy boczny dolny** odpowiada za odwodzenie i protruzję (A, B). Mylenie górnego z dolnym to jeden z najczęstszych błędów na egzaminie – są czynnościowo antagonistami!',
  'trudne', true, 'single_choice'
)

ON CONFLICT (id) DO UPDATE SET
  text        = EXCLUDED.text,
  options     = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation = EXCLUDED.explanation,
  difficulty  = EXCLUDED.difficulty,
  is_active   = EXCLUDED.is_active;
