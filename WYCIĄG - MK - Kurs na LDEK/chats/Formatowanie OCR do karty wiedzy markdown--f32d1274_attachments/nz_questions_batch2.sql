-- ============================================
-- BATCH 2/3 — Pytania NZ-Q-031 do NZ-Q-060
-- Tematy: histologia powierzchni stawowych, płyn maziowy,
--         unerwienie i unaczynienie SSŻ, więzadła,
--         mięśnie żwacz i skroniowy, mięśnie skrzydłowe
-- Rozkład poprawnych: A×6, B×6, C×6, D×6, E×6
-- ============================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id, explanation, is_active, question_type
)
VALUES

(
  'nz-q-031', 'NZ-01',
  'Strefa stawowa powierzchni stawowych SSŻ, w odróżnieniu od większości innych stawów maziówkowych, zbudowana jest z:',
  '[{"id":"a","text":"zbitej włóknistej tkanki łącznej"},{"id":"b","text":"szklistej tkanki chrzęstnej"},{"id":"c","text":"włóknistej tkanki chrzęstnej"},{"id":"d","text":"tkanki kostnej pokrytej okostną"},{"id":"e","text":"nabłonka wielowarstwowego płaskiego"}]',
  'a',
  E'Strefa stawowa SSŻ pokryta jest **zbitą włóknistą tkanką łączną** – nie szklistą chrząstką jak w większości stawów maziówkowych.\n\nDwie zalety tej tkanki: (1) **mniej podatna na starzenie** niż chrząstka szklista, (2) **większe zdolności naprawcze**. **B** to klasyczny dystraktor – szklista chrząstka pokrywa np. staw kolanowy, ale nie SSŻ.',
  true, 'single_choice'
),

(
  'nz-q-032', 'NZ-01',
  'Która strefa histologiczna powierzchni stawowej SSŻ zawiera niezróżnicowaną tkankę mezenchymatyczną odpowiedzialną za przyrost chrząstki po uszkodzeniu?',
  '[{"id":"a","text":"strefa stawowa"},{"id":"b","text":"strefa proliferacji"},{"id":"c","text":"strefa włóknisto-chrzęstna"},{"id":"d","text":"strefa chrząstki wapniejącej"},{"id":"e","text":"strefa korowa podstawy kostnej"}]',
  'b',
  E'**Strefa proliferacji** (druga od strony jamy stawowej) składa się z komórek gwiaździstych i niezróżnicowanej tkanki mezenchymatycznej – to ona odpowiada za **regenerację chrząstki** po uszkodzeniach czynnościowych.\n\n**Strefa stawowa** (pierwsza) to warstwa czynnościowa bez funkcji proliferacyjnej. **Strefa wapniejąca** to już granica z kością.',
  true, 'single_choice'
),

(
  'nz-q-033', 'NZ-01',
  'Włókna kolagenowe w strefie włóknisto-chrzęstnej powierzchni stawowej SSŻ układają się głównie:',
  '[{"id":"a","text":"prostopadle do powierzchni stawowej"},{"id":"b","text":"równolegle do powierzchni stawowej"},{"id":"c","text":"poprzecznie z nielicznymi włóknami o układzie promienistym"},{"id":"d","text":"spiralnie wokół osi długiej wyrostka kłykciowego"},{"id":"e","text":"chaotycznie bez dominującego kierunku ułożenia"}]',
  'c',
  E'W strefie włóknisto-chrzęstnej włókna kolagenowe układają się w **pęczki poprzeczne**, a nieliczne mają układ promienisty. Tworzy to **trójwymiarową sieć** warunkującą wytrzymałość na siły kompresyjne i boczne.\n\n**B** (równolegle) opisuje **strefę stawową** (pierwszą od jamy). Mylenie tych dwóch warstw to częsty błąd.',
  true, 'single_choice'
),

(
  'nz-q-034', 'NZ-01',
  'Prawidłowa kolejność warstw histologicznych powierzchni stawowej SSŻ, licząc od strony jamy stawowej:',
  '[{"id":"a","text":"proliferacji → stawowa → włóknisto-chrzęstna → wapniejącej"},{"id":"b","text":"stawowa → wapniejącej → włóknisto-chrzęstna → proliferacji"},{"id":"c","text":"wapniejącej → włóknisto-chrzęstna → proliferacji → stawowa"},{"id":"d","text":"stawowa → proliferacji → włóknisto-chrzęstna → wapniejącej"},{"id":"e","text":"proliferacji → stawowa → wapniejącej → włóknisto-chrzęstna"}]',
  'd',
  E'Kolejność od jamy stawowej ku kości: **stawowa → proliferacji → włóknisto-chrzęstna → wapniejącej → kość**.\n\nMnemotechnika: **S-P-W-W** (Staw Przyjął Włóknistą Wapień). **A** mylnie stawia strefę proliferacji na pierwszym miejscu. **B** odwraca cały porządek stref.',
  true, 'single_choice'
),

(
  'nz-q-035', 'NZ-01',
  'Obecność tkanki włóknistej zamiast szklistej tkanki chrzęstnej w strefie stawowej SSŻ jest korzystna, ponieważ tkanka włóknista:',
  '[{"id":"a","text":"produkuje więcej płynu maziowego niż chrząstka szklista"},{"id":"b","text":"lepiej przewodzi bodźce nerwowe niż chrząstka szklista"},{"id":"c","text":"jest silniej unaczyniona niż szklista tkanka chrzęstna"},{"id":"d","text":"łatwiej ulega mineralizacji niż szklista tkanka chrzęstna"},{"id":"e","text":"jest mniej podatna na starzenie i wykazuje większe zdolności naprawcze"}]',
  'e',
  E'Tkanka włóknista ma dwie kluczowe zalety nad szklistą: (1) **mniej podatna na procesy starzenia** – rzadziej ulega degeneracji z wiekiem, (2) **większe zdolności naprawcze** – lepiej regeneruje po uszkodzeniu.\n\n**C** jest odwrotnością prawdy – obie tkanki są słabo unaczynione, a włóknista wcale nie jest bardziej unaczyniona.',
  true, 'single_choice'
),

(
  'nz-q-036', 'NZ-01',
  'Nawilżanie graniczne stawu skroniowo-żuchwowego zachodzi przede wszystkim:',
  '[{"id":"a","text":"podczas ruchu, gdy płyn stawowy przemieszcza się między obszarami stawu"},{"id":"b","text":"podczas ucisku, gdy płyn jest wyciskany z chrząstki do przestrzeni stawowej"},{"id":"c","text":"w spoczynku, gdy dyfuzja zapewnia równomierny rozkład płynu"},{"id":"d","text":"podczas połykania, gdy unoszenie kości gnykowej zmienia ciśnienie"},{"id":"e","text":"przy zaciskaniu zębów, gdy kompresja aktywuje błonę maziową"}]',
  'a',
  E'**Nawilżanie graniczne** to główny mechanizm nawilżania SSŻ – zachodzi **podczas ruchu**, gdy płyn stawowy przemieszcza się z obszarów peryferyjnych i zachyłków na powierzchnie stawowe.\n\n**B** opisuje nawilżanie przez przesączanie – mechanizm wtórny, związany z kompresją. Mylenie tych dwóch mechanizmów to klasyczny błąd.',
  true, 'single_choice'
),

(
  'nz-q-037', 'NZ-01',
  'Nawilżanie stawu skroniowo-żuchwowego przez przesączanie jest możliwe dzięki zdolności powierzchni stawowych do:',
  '[{"id":"a","text":"wytwarzania płynu maziowego podczas ruchu żuchwy"},{"id":"b","text":"absorpcji i uwalniania małych ilości płynu stawowego"},{"id":"c","text":"regeneracji warstwy mazi podczas długotrwałego ucisku"},{"id":"d","text":"wymiany jonowej z naczyniami torebki stawowej"},{"id":"e","text":"aktywnego transportu proteoglikanów do przestrzeni stawowej"}]',
  'b',
  E'Nawilżanie przez przesączanie polega na **absorpcji i uwalnianiu małych ilości płynu** przez powierzchnie stawowe. Pod wpływem sił kompresyjnych płyn jest wyciskany, co zapewnia wymianę produktów metabolizmu i odżywia chrząstkę.\n\nMechanizm ten nie jest głównym nawilżaniem podczas ruchu – to rola nawilżania granicznego.',
  true, 'single_choice'
),

(
  'nz-q-038', 'NZ-01',
  'Który mechanizm nawilżania stawu skroniowo-żuchwowego jest uznawany za główny podczas wykonywania ruchów?',
  '[{"id":"a","text":"nawilżanie przez przesączanie"},{"id":"b","text":"nawilżanie dyfuzyjne"},{"id":"c","text":"nawilżanie graniczne"},{"id":"d","text":"nawilżanie osmotyczne"},{"id":"e","text":"nawilżanie elastohydrodynamiczne"}]',
  'c',
  E'**Nawilżanie graniczne** jest głównym mechanizmem podczas ruchu – płyn przemieszcza się po powierzchniach stawowych zapobiegając tarciu.\n\n**Nawilżanie przez przesączanie** (A) pełni rolę uzupełniającą – głównie metaboliczną (odżywianie chrząstki) i działa głównie podczas kompresji statycznej, nie ruchu.',
  true, 'single_choice'
),

(
  'nz-q-039', 'NZ-01',
  'Długotrwałe statyczne obciążenie struktur stawowych SSŻ prowadzi przede wszystkim do:',
  '[{"id":"a","text":"wzrostu produkcji płynu maziowego przez błonę maziową"},{"id":"b","text":"pogrubienia warstwy włóknistej powierzchni stawowych"},{"id":"c","text":"zwiększenia zakresu ruchu przez rozciąganie torebki stawowej"},{"id":"d","text":"wyczerpania zasobów płynu maziowego i wzrostu tarcia"},{"id":"e","text":"aktywacji komórek mezenchymalnych strefy proliferacji"}]',
  'd',
  E'Długotrwałe statyczne obciążenie **wyczerpuje zasoby płynu maziowego** – mechanizm przesączania jest efektywny tylko przy zmiennych obciążeniach (ruch). Przedłużona kompresja statyczna prowadzi do wzrostu tarcia i potencjalnego uszkodzenia powierzchni stawowych.\n\n**A** jest odwrotnością prawdy – kompresja nie aktywuje błony maziowej.',
  true, 'single_choice'
),

(
  'nz-q-040', 'NZ-01',
  'Który nerw odpowiada w głównej mierze za czuciowe unerwienie stawu skroniowo-żuchwowego?',
  '[{"id":"a","text":"nerw twarzowy"},{"id":"b","text":"nerw błędny"},{"id":"c","text":"nerw językowy"},{"id":"d","text":"nerw żwaczowy"},{"id":"e","text":"nerw usznoskroniowy"}]',
  'e',
  E'**Nerw usznoskroniowy** – gałąź nerwu żuchwowego (V₃) – odpowiada w głównej mierze za czuciowe unerwienie SSŻ. Dodatkowe unerwienie pochodzi od nerwu skroniowego głębokiego i nerwu żwaczowego.\n\n**Nerw twarzowy** (A) jest ruchowy (mięśnie mimiczne). **Nerw żwaczowy** (D) to motor mięśnia żwacza, nie główne unerwienie stawu.',
  true, 'single_choice'
),

(
  'nz-q-041', 'NZ-01',
  'Nerw usznoskroniowy w stosunku do stawu skroniowo-żuchwowego przebiega:',
  '[{"id":"a","text":"dotylnie od stawu, następnie wznosi się ku górze i bocznie oplatając jego tylną część"},{"id":"b","text":"doprzednio od stawu i wnika do jego wnętrza przez szczelinę łuskowo-bębenkową"},{"id":"c","text":"przyśrodkowo i ku dołowi, oplatając szyjkę wyrostka kłykciowego"},{"id":"d","text":"bocznie i ku górze, przekazując włókna przez otwór owalny"},{"id":"e","text":"pionowo od góry ku dołowi, przechodząc przez dołek stawowy"}]',
  'a',
  E'Nerw usznoskroniowy **rozpoczyna się dotylnie od SSŻ**, następnie wznosi się ku górze i w kierunku bocznym, **oplatając tylną część stawu**. Dlatego urazy tylnej okolicy SSŻ często obejmują ten nerw.\n\nPozostałe opisy przebiegów są anatomicznie niemożliwe lub dotyczą innych nerwów tej okolicy.',
  true, 'single_choice'
),

(
  'nz-q-042', 'NZ-01',
  'Który naczynie krwionośne zaopatruje tylny obszar stawu skroniowo-żuchwowego?',
  '[{"id":"a","text":"tętnica szczękowa"},{"id":"b","text":"tętnica skroniowa powierzchowna"},{"id":"c","text":"tętnica oponowa środkowa"},{"id":"d","text":"tętnica uszna głęboka"},{"id":"e","text":"tętnica zębodołowa dolna"}]',
  'b',
  E'Obszar **tylny** SSŻ zaopatruje **tętnica skroniowa powierzchowna**. Obszar **przedni** – tętnica oponowa środkowa. Obszar **głęboki** – tętnica szczękowa.\n\nWyrostki kłykciowe zaopatrywane są przez **tętnicę zębodołową dolną** (przez jamy szpikowe) oraz naczynia zasilające.\n\nMnemotechnika: **T**ylny = **T**emporalis powierzchowna.',
  true, 'single_choice'
),

(
  'nz-q-043', 'NZ-01',
  'Tętnica oponowa środkowa zaopatruje staw skroniowo-żuchwowy w obszarze:',
  '[{"id":"a","text":"tylnym"},{"id":"b","text":"bocznym"},{"id":"c","text":"przednim"},{"id":"d","text":"przyśrodkowym"},{"id":"e","text":"dolnym"}]',
  'c',
  E'**Tętnica oponowa środkowa** zaopatruje **przedni** obszar SSŻ. Obszar tylny = tętnica skroniowa powierzchowna. Obszar głęboki = tętnica szczękowa.\n\nTa tętnica jest klinicznie ważna – przebiega przez otwór kolczysty kości klinowej i przy urazach głowy może powodować krwiak nadtwardówkowy.',
  true, 'single_choice'
),

(
  'nz-q-044', 'NZ-01',
  'Badanie obrazowe uznawane za złoty standard w ocenie tkanek miękkich SSŻ, w tym położenia krążka stawowego, to:',
  '[{"id":"a","text":"zdjęcie pantomograficzne"},{"id":"b","text":"tomografia komputerowa"},{"id":"c","text":"ultrasonografia"},{"id":"d","text":"rezonans magnetyczny"},{"id":"e","text":"artrografia kontrastowa"}]',
  'd',
  E'**Rezonans magnetyczny (MRI)** to złoty standard w obrazowaniu tkanek miękkich SSŻ – umożliwia ocenę położenia, kształtu i integralności krążka stawowego w obu przestrzeniach.\n\n**Pantomografia** ocenia struktury kostne. **TK** = lepsza od RTG dla kości, ale gorszy od MRI dla tkanek miękkich. **Artrografia** jest inwazyjna i historyczna.',
  true, 'single_choice'
),

(
  'nz-q-045', 'NZ-01',
  'Więzadło torebkowe stawu skroniowo-żuchwowego przyczepia się od góry do kości skroniowej, a od dołu do:',
  '[{"id":"a","text":"kąta żuchwy"},{"id":"b","text":"trzonu żuchwy"},{"id":"c","text":"wyrostka dziobiastego"},{"id":"d","text":"wyrostka jarzmowego kości skroniowej"},{"id":"e","text":"szyjki żuchwy"}]',
  'e',
  E'Więzadło torebkowe otacza niemal cały SSŻ – przyczepia się od góry do kości skroniowej (wzdłuż granic powierzchni stawowych), a **od dołu do szyjki żuchwy**.\n\n**Kąt żuchwy** (A) jest zbyt daleko – to przyczep mięśni żwacza i skrzydłowego przyśrodkowego. **Wyrostek dziobiasty** (C) to przyczep mięśnia skroniowego.',
  true, 'single_choice'
),

(
  'nz-q-046', 'NZ-01',
  'Ważną funkcją więzadła torebkowego stawu skroniowo-żuchwowego jest:',
  '[{"id":"a","text":"utrzymanie płynu stawowego poprzez otoczenie przestrzeni stawowej"},{"id":"b","text":"ograniczenie ruchu rotacyjnego krążka na głowie żuchwy"},{"id":"c","text":"generowanie siły cofającej krążek ku tyłowi podczas odwodzenia"},{"id":"d","text":"wzmocnienie więzadła skroniowo-żuchwowego od strony tylnej"},{"id":"e","text":"podział stawu na przestrzeń górną i dolną"}]',
  'a',
  E'Więzadło torebkowe **otacza niemal cały staw** i pełni dwie kluczowe funkcje: utrzymuje płyn stawowy w przestrzeniach stawowych oraz jest dobrze unerwione – przekazuje proprioceptywne informacje o pozycji stawu.\n\n**E** to funkcja **krążka stawowego**, nie torebki. **B** to funkcja więzadeł krążkowych.',
  true, 'single_choice'
),

(
  'nz-q-047', 'NZ-01',
  'Więzadła krążkowe w stawie skroniowo-żuchwowym odpowiadają za:',
  '[{"id":"a","text":"generowanie ciśnienia wewnątrzstawowego podczas żucia"},{"id":"b","text":"podział stawu na piętro górne i dolne"},{"id":"c","text":"łączenie krążka stawowego z polem bębenkowym kości skroniowej"},{"id":"d","text":"napinanie się podczas retruzji żuchwy"},{"id":"e","text":"ograniczenie translacji kompleksu krążek-kłykieć w przestrzeni górnej"}]',
  'b',
  E'**Więzadła krążkowe** łączą przyśrodkowy i boczny brzeg krążka z biegunami głowy żuchwy – tym samym **dzielą staw na piętro górne i dolne**. Umożliwiają rotację krążka względem głowy żuchwy, ale zapobiegają jego nadmiernemu przemieszczeniu.\n\n**C** to funkcja **górnej blaszki zakrążkowej** (pasmo krążkowo-skroniowe), nie więzadeł krążkowych.',
  true, 'single_choice'
),

(
  'nz-q-048', 'NZ-01',
  'Więzadła krążkowe zbudowane są z włókien kolagenowych, co oznacza, że:',
  '[{"id":"a","text":"mogą się rozciągać podczas ekstremalnego odwodzenia żuchwy"},{"id":"b","text":"generują siłę sprężystą cofającą krążek podczas protruzji"},{"id":"c","text":"nie ulegają rozciąganiu i biernie ograniczają ruch krążka"},{"id":"d","text":"kurczą się aktywnie podczas przywodzenia żuchwy"},{"id":"e","text":"ulegają stopniowemu wydłużeniu w przebiegu bruksizmu"}]',
  'c',
  E'Kolagenowe więzadła krążkowe są **nierozciągliwe** – nie wydłużają się podczas normalnych ruchów i biernie ograniczają nadmierne przemieszczenie krążka względem głowy żuchwy.\n\n**B** opisuje funkcję górnej blaszki zakrążkowej (elastycznej). **E** jest częściowo prawdziwe klinicznie (chroniczne przeciążenie może wydłużać więzadła), ale nie jest ich prawidłową cechą.',
  true, 'single_choice'
),

(
  'nz-q-049', 'NZ-01',
  'Zewnętrzna skośna część więzadła skroniowo-żuchwowego zapobiega przede wszystkim:',
  '[{"id":"a","text":"dotylnemu przemieszczeniu głowy żuchwy i krążka"},{"id":"b","text":"przyśrodkowemu przemieszczeniu głowy żuchwy"},{"id":"c","text":"translacji krążka podczas ruchu protruzyjnego"},{"id":"d","text":"nadmiernemu opuszczeniu głowy żuchwy i nadmiernemu otwarciu ust"},{"id":"e","text":"rotacji krążka na głowie żuchwy podczas odwodzenia"}]',
  'd',
  E'**Zewnętrzna skośna część (OOP)** więzadła skroniowo-żuchwowego biegnie od guzka stawowego ku szyjce żuchwy – jej napięcie przy ~20–25 mm otwarcia powoduje **zmianę ruchu rotacyjnego w translacyjny** i ogranicza nadmierne opuszczenie głowy.\n\n**A** to funkcja wewnętrznej poziomej części (IHP). **E** to funkcja więzadeł krążkowych.',
  true, 'single_choice'
),

(
  'nz-q-050', 'NZ-01',
  'Wewnętrzna pozioma część więzadła skroniowo-żuchwowego ogranicza przede wszystkim:',
  '[{"id":"a","text":"ruch obrotowy krążka na głowie żuchwy podczas odwodzenia"},{"id":"b","text":"nadmierne opuszczenie głowy żuchwy poniżej guzka stawowego"},{"id":"c","text":"protruzję żuchwy przy napięciu mięśni skrzydłowych"},{"id":"d","text":"naprężenie tkanki zakrążkowej podczas szerokiego otwarcia ust"},{"id":"e","text":"dotylne ruchy głowy żuchwy i krążka stawowego"}]',
  'e',
  E'**Wewnętrzna pozioma część (IHP)** przebiega horyzontalnie i ogranicza **ruchy dotylne** głowy żuchwy i krążka. Chroni tkanki zakrążkowe przed uszkodzeniem przy dotylnym przemieszczeniu.\n\n**B** to funkcja zewnętrznej skośnej części (OOP). Zapamiętaj: **OOP = ogranicza opadanie** (otwarcie), **IHP = ogranicza dotylne** (tył).',
  true, 'single_choice'
),

(
  'nz-q-051', 'NZ-01',
  'Więzadło klinowo-żuchwowe przyczepia się od góry do kolca kości klinowej, a od dołu do:',
  '[{"id":"a","text":"języczka żuchwy na wewnętrznej powierzchni gałęzi"},{"id":"b","text":"kąta żuchwy na zewnętrznej powierzchni gałęzi"},{"id":"c","text":"wyrostka dziobiastego żuchwy"},{"id":"d","text":"szyjki wyrostka kłykciowego żuchwy"},{"id":"e","text":"wyrostka rylcowatego kości skroniowej"}]',
  'a',
  E'Więzadło klinowo-żuchwowe biegnie od kolca kości klinowej ku dołowi, kończąc się na **języczku żuchwy** – małej kostnej wyniosłości na wewnętrznej powierzchni gałęzi żuchwy.\n\n**E** to mylący dystraktor – wyrostek rylcowaty to górny przyczep **więzadła rylcowo-żuchwowego**, nie klinowo-żuchwowego.',
  true, 'single_choice'
),

(
  'nz-q-052', 'NZ-01',
  'Więzadło rylcowo-żuchwowe napina się podczas:',
  '[{"id":"a","text":"odwodzenia żuchwy i szerokiego otwierania ust"},{"id":"b","text":"protruzji żuchwy i wysuwania do przodu"},{"id":"c","text":"retruzji żuchwy i cofania ku tyłowi"},{"id":"d","text":"laterotruzji żuchwy i ruchu bocznego"},{"id":"e","text":"przywodzenia żuchwy i zgryzania pokarmu"}]',
  'b',
  E'Więzadło rylcowo-żuchwowe **napina się podczas protruzji** (wysunięcia żuchwy do przodu) i rozluźnia podczas odwodzenia. Jego funkcją jest zapobieganie **nadmiernemu wysunięciu żuchwy**.\n\n**A** – podczas odwodzenia więzadło się rozluźnia. **C** – retruzja to cofanie, co mogłoby napinać więzadło, ale protruzja jest klasyczną i podręcznikową odpowiedzią.',
  true, 'single_choice'
),

(
  'nz-q-053', 'NZ-01',
  'Mięsień żwacz przyczepia się końcowo do:',
  '[{"id":"a","text":"wyrostka dziobiastego i przedniej krawędzi gałęzi żuchwy"},{"id":"b","text":"wewnętrznej powierzchni gałęzi żuchwy i kąta żuchwy"},{"id":"c","text":"dolnej granicy bocznej powierzchni gałęzi i kąta żuchwy"},{"id":"d","text":"szyjki wyrostka kłykciowego i tylnego brzegu gałęzi"},{"id":"e","text":"kresy żuchwowo-gnykowej i wewnętrznej powierzchni trzonu"}]',
  'c',
  E'Mięsień żwacz przyczepia się końcowo do **dolnej granicy i bocznej powierzchni gałęzi żuchwy**, włącznie z kątem żuchwy (od okolicy 2. trzonowca do kąta).\n\n**A** to przyczep **mięśnia skroniowego**. **B** to przyczep **mięśnia skrzydłowego przyśrodkowego** (wewnętrzna powierzchnia). **D** to przyczep **mięśnia skrzydłowego bocznego dolnego**.',
  true, 'single_choice'
),

(
  'nz-q-054', 'NZ-01',
  'Część głęboka mięśnia żwacza różni się od powierzchownej przede wszystkim tym, że:',
  '[{"id":"a","text":"przyczepia się do wyrostka dziobiastego zamiast do łuku jarzmowego"},{"id":"b","text":"jest unerwiana przez nerw skroniowy zamiast nerwu żwaczowego"},{"id":"c","text":"przyczepia się do kąta żuchwy zamiast do bocznej powierzchni gałęzi"},{"id":"d","text":"jej włókna przebiegają głównie pionowo zamiast skośnie"},{"id":"e","text":"zawiera wyłącznie włókna wolnokurczliwe zamiast szybkokurczliwych"}]',
  'd',
  E'**Część głęboka** mięśnia żwacza zawiera włókna przebiegające głównie **pionowo**. **Część powierzchowna** ma włókna skierowane ku dołowi i nieznacznie ku tyłowi (skośnie).\n\n**B** – obie części unerwia **nerw żwaczowy** (gałąź V₃). **E** – obie części mają mieszane typy włókien.',
  true, 'single_choice'
),

(
  'nz-q-055', 'NZ-01',
  'Tylne włókna mięśnia skroniowego uczestniczą przede wszystkim w:',
  '[{"id":"a","text":"unoszeniu żuchwy podczas przywodzenia"},{"id":"b","text":"protruzji żuchwy podczas wysuwania do przodu"},{"id":"c","text":"laterotruzji żuchwy podczas ruchu bocznego"},{"id":"d","text":"odwodzeniu żuchwy podczas otwierania ust"},{"id":"e","text":"retruzji żuchwy podczas cofania ku tyłowi"}]',
  'e',
  E'**Tylne włókna mięśnia skroniowego** przebiegają niemal poziomo – ich skurcz powoduje **retruzję** (cofanie żuchwy ku tyłowi). Zakres retruzji wynosi 0–2 mm od pozycji zwarcia centralnego.\n\nWszystkie włókna skroniowego uczestniczą w unoszeniu (A), ale retruzja to cecha charakterystyczna **wyłącznie włókien tylnych**.',
  true, 'single_choice'
),

(
  'nz-q-056', 'NZ-01',
  'Mięsień skroniowy bierze początek od:',
  '[{"id":"a","text":"bocznej powierzchni czaszki na całej długości kresy skroniowej górnej"},{"id":"b","text":"bocznej powierzchni łuku jarzmowego i wyrostka jarzmowego"},{"id":"c","text":"przyśrodkowej powierzchni blaszki bocznej wyrostka skrzydłowatego"},{"id":"d","text":"dolnej powierzchni skrzydła większego kości klinowej"},{"id":"e","text":"bocznej powierzchni czaszki na poziomie grzebienia podskroniowego"}]',
  'a',
  E'Mięsień skroniowy bierze początek od **bocznej powierzchni czaszki** – pokrywa całą jamę skroniową na całej długości **kresy skroniowej górnej**.\n\n**B** to przyczep **mięśnia żwacza** (łuk jarzmowy). **D** to przyczep **mięśnia skrzydłowego bocznego górnego** (skrzydło większe kości klinowej).',
  true, 'single_choice'
),

(
  'nz-q-057', 'NZ-01',
  'Mięsień skroniowy przyczepia się końcowo do:',
  '[{"id":"a","text":"kąta i dolnej granicy bocznej powierzchni gałęzi żuchwy"},{"id":"b","text":"wyrostka dziobiastego i przedniej części gałęzi żuchwy"},{"id":"c","text":"szyjki wyrostka kłykciowego i przedniego brzegu krążka"},{"id":"d","text":"wewnętrznej powierzchni gałęzi i kąta żuchwy"},{"id":"e","text":"dolnej granicy łuku jarzmowego i bocznej powierzchni gałęzi"}]',
  'b',
  E'Mięsień skroniowy przyczepia się końcowo do **wyrostka dziobiastego** i przedniej części gałęzi żuchwy – dlatego wyrostek dziobiasty jest jego kluczowym punktem przyczepu.\n\n**A** to przyczep **mięśnia żwacza**. **C** to przyczep **mięśnia skrzydłowego bocznego górnego**. **D** to przyczep **mięśnia skrzydłowego przyśrodkowego**.',
  true, 'single_choice'
),

(
  'nz-q-058', 'NZ-01',
  'Obustronny skurcz mięśnia skrzydłowego bocznego dolnego powoduje:',
  '[{"id":"a","text":"unoszenie żuchwy i zwiększenie siły zgryzu"},{"id":"b","text":"retruzję żuchwy i cofanie ku tyłowi"},{"id":"c","text":"protruzję żuchwy i wysuwanie do przodu"},{"id":"d","text":"stabilizację krążka podczas dociskania zębów"},{"id":"e","text":"rotację krążka ku tyłowi na głowie żuchwy"}]',
  'c',
  E'Obustronny skurcz mięśnia skrzydłowego bocznego dolnego → **protruzja** (wysunięcie żuchwy do przodu). Jednostronny skurcz → ruch boczny (laterotruzja na stronę przeciwną).\n\n**A** – unoszenie to żwacz, skroniowy, skrzydłowy przyśrodkowy. **D** – stabilizacja krążka to zadanie mięśnia skrzydłowego bocznego **górnego**.',
  true, 'single_choice'
),

(
  'nz-q-059', 'NZ-01',
  'Który z mięśni skrzydłowych bocznych jest NIEAKTYWNY podczas odwodzenia żuchwy?',
  '[{"id":"a","text":"oba mięśnie skrzydłowe boczne"},{"id":"b","text":"żaden z mięśni skrzydłowych bocznych"},{"id":"c","text":"mięsień skrzydłowy boczny dolny"},{"id":"d","text":"mięsień skrzydłowy boczny górny"},{"id":"e","text":"obie głowy mięśnia skrzydłowego bocznego"}]',
  'd',
  E'Podczas odwodzenia żuchwy **mięsień skrzydłowy boczny dolny** jest aktywny (inicjuje translację). **Mięsień skrzydłowy boczny górny** jest podczas odwodzenia **nieaktywny** – pobudza się dopiero podczas przywodzenia i dociskania zębów.\n\nTo jeden z najważniejszych faktów egzaminacyjnych: obie głowy pracują **naprzemiennie**, nie jednocześnie.',
  true, 'single_choice'
),

(
  'nz-q-060', 'NZ-01',
  'Mięsień skrzydłowy przyśrodkowy przyczepia się końcowo do:',
  '[{"id":"a","text":"bocznej powierzchni kąta i gałęzi żuchwy"},{"id":"b","text":"wyrostka dziobiastego i górnego brzegu gałęzi"},{"id":"c","text":"szyjki wyrostka kłykciowego i krążka stawowego"},{"id":"d","text":"wewnętrznej powierzchni trzonu żuchwy powyżej kąta"},{"id":"e","text":"dolnej i tylnej części wewnętrznej powierzchni gałęzi i kąta"}]',
  'e',
  E'Mięsień skrzydłowy przyśrodkowy przyczepia się końcowo do **dolnej i tylnej części wewnętrznej powierzchni gałęzi żuchwy i kąta żuchwy**.\n\n**A** – boczna powierzchnia to przyczep **mięśnia żwacza**. Skrzydłowy przyśrodkowy i żwacz tworzą tzw. "temblak" (proszkę) wokół kąta żuchwy – jeden od wewnątrz, drugi od zewnątrz.',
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
