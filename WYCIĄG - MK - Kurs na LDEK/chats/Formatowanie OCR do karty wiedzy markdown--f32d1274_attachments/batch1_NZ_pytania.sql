-- ============================================================
-- BATCH 1 / 3 — Fizjologia Narządu Żucia
-- Pytania NZ-Q001 – NZ-Q030
-- NZ-01: anatomia ogólna, kości, zęby, kość klinowa
-- NZ-02: SSŻ, krążek, histologia, płyn, unerwienie, więzadła
-- Idempotentne: ON CONFLICT (id) DO UPDATE
-- ============================================================

-- Q001 ── Funkcje układu stomatognatycznego ──────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q001','NZ-01',
'Które zestawienie funkcji układu stomatognatycznego jest poprawne i kompletne?',
'[{"id":"a","text":"żucie, mowa, połykanie, odbiór bodźców smakowych i wspomaganie oddychania"},{"id":"b","text":"żucie, mowa, połykanie, odbiór bodźców słuchowych i wspomaganie oddychania"},{"id":"c","text":"żucie, mowa, trawienie, odbiór bodźców smakowych i wspomaganie oddychania"},{"id":"d","text":"żucie, mowa, połykanie, odbiór bodźców węchowych i wspomaganie oddychania"},{"id":"e","text":"żucie, mowa, połykanie, odbiór bodźców smakowych i regulacja ciśnienia tętniczego"}]',
'a',
$e$## Funkcje układu stomatognatycznego

US odpowiada za: **żucie, mowę, połykanie, odbiór bodźców smakowych** i **wspomaganie oddychania**.

- **B** – bodźce słuchowe odbiera narząd słuchu (ucho wewnętrzne), nie układ stomatognatyczny
- **C** – trawienie enzymatyczne to funkcja układu pokarmowego; US jedynie mechanicznie rozdrabnia pokarm
- **D** – węch ≠ smak; bodźce węchowe przetwarza nabłonek węchowy jamy nosowej
- **E** – regulacja ciśnienia tętniczego należy do układu sercowo-naczyniowego i autonomicznego$e$,
'latwe','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q002 ── Zespół zębowo-zębodołowy ──────────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q002','NZ-01',
'Które elementy wchodzą w skład zespołu zębowo-zębodołowego układu stomatognatycznego?',
'[{"id":"a","text":"ząb, okostna wyrostka, naczynia ozębnej, szpara zębodołowa i kość gąbczasta"},{"id":"b","text":"ząb, więzadła ozębnej, cement korzeniowy, dziąsło i kość wyrostka zębodołowego"},{"id":"c","text":"ząb, błona śluzowa jamy ustnej, szew podniebienny, okostna i kość szczęki"},{"id":"d","text":"ząb, chrząstka stawowa, więzadła krążkowe, błona maziowa i kość skroniowa"},{"id":"e","text":"ząb, szpara ozębnej, nabłonek gruczołowy, okostna i chrząstka korzeniowa"}]',
'b',
$e$## Zespół zębowo-zębodołowy

Zespół zębowo-zębodołowy = **ząb + przyzębie**:
- **więzadła ozębnej** – włókna łącznotkankowe zawieszające ząb w zębodole
- **cement korzeniowy** – pokrywa korzeń, do niego przyczepiają się włókna ozębnej
- **dziąsło** – przyczep nabłonkowy i tkanka łączna właściwa
- **kość wyrostka zębodołowego** – ściana zębodołu

Więzadła ozębnej pełnią też rolę **naturalnego amortyzatora** i zawierają receptory proprioceptywne.

- **A** – okostna i kość gąbczasta to struktury kostne, nie przyzębie; brakuje cementu i więzadeł ozębnej
- **C** – błona śluzowa podniebienia i szew podniebienny nie należą do aparatu zawieszeniowego zęba
- **D** – chrząstka stawowa i więzadła krążkowe to elementy SSŻ, nie przyzębia
- **E** – „chrząstka korzeniowa" nie istnieje anatomicznie$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q003 ── Zatoka szczękowa – wyściółka ──────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q003','NZ-01',
'Jaka tkanka wyściela zatokę szczękową od wewnątrz?',
'[{"id":"a","text":"chrząstka szklista z chondrocytami i bogatą macierzą proteoglikanową"},{"id":"b","text":"okostna z gęsto ułożonymi włóknami kolagenowymi i osteoblastami"},{"id":"c","text":"błona śluzowa z nabłonkiem rzęskowym jednowarstwowym i blaszką właściwą"},{"id":"d","text":"błona maziowa ze specjalnymi komórkami śródbłonka produkującymi płyn"},{"id":"e","text":"włóknista tkanka łączna z licznymi włóknami elastycznymi i fibroblastami"}]',
'c',
$e$## Wyściółka zatoki szczękowej

Zatoka szczękowa wyściełana jest **błoną śluzową** (błona Schneidera) – nabłonek rzęskowy jednowarstwowy walcowaty + blaszka właściwa.

- **A** – chrząstka szklista wyściela powierzchnie stawowe (ale NIE zatoki przynosowe ani SSŻ)
- **B** – okostna wyściela wewnętrzną powierzchnię kości; zatoki mają błonę śluzową, nie okostną
- **D** – błona maziowa to wyściółka jam stawowych (SSŻ, kolano); typowy błąd u studentów stomatologii
- **E** – luźna tkanka łączna z włóknami elastycznymi to opis różnych tkanek, ale nie wyściółki zatok$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q004 ── Żuchwa – połączenie z czaszką ─────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q004','NZ-01',
'Co odróżnia połączenie żuchwy z czaszką od połączeń pozostałych kości twarzoczaszki?',
'[{"id":"a","text":"żuchwa łączy się z czaszką przez szew łuskowy, a inne kości przez stawy maziówkowe"},{"id":"b","text":"żuchwa posiada stały szew kostny jak inne kości czaszki, ale jest on wyjątkowo ruchomy"},{"id":"c","text":"żuchwa łączy się przez chrząstkę synchondrozę, inne kości przez szwy włókniste"},{"id":"d","text":"żuchwa nie posiada połączenia kostnego z czaszką, jest podwieszona na tkankach miękkich"},{"id":"e","text":"żuchwa łączy się przez szew łącznotkankowy z kością skroniową i kością gnykową"}]',
'd',
$e$## Wyjątkowość żuchwy

Żuchwa jest **jedyną ruchomą kością czaszki** – nie ma połączenia kostnego z żadną inną kością czaszki. Jest podwieszona **na mięśniach, więzadłach i tkankach miękkich** poniżej szczęki. Dzięki temu posiada ruchomość niezbędną do żucia, mowy i połykania.

Pozostałe kości twarzoczaszki i mózgoczaszki łączą się **szwami** (synarthroses – połączenia nieruchome).

- **A** – odwrotnie: żuchwa łączy się przez staw (SSŻ), inne kości przez szwy; nie przez szew łuskowy
- **B** – żadna kość czaszki nie ma „ruchomego szwu kostnego"
- **C** – synchondroza to chrząstka; żuchwa nie łączy się przez chrząstkę z czaszką
- **E** – kość gnykowa to osobna kość niepołączona stawowo z niczym$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q005 ── Wymiary głowy żuchwy ───────────────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q005','NZ-01',
'Jaki jest prawidłowy wymiar boczno-przyśrodkowy głowy żuchwy?',
'[{"id":"a","text":"5–10 mm w osi boczno-przyśrodkowej głowy żuchwy"},{"id":"b","text":"8–12 mm w osi boczno-przyśrodkowej głowy żuchwy"},{"id":"c","text":"12–16 mm w osi boczno-przyśrodkowej głowy żuchwy"},{"id":"d","text":"15–20 mm w osi boczno-przyśrodkowej głowy żuchwy"},{"id":"e","text":"18–23 mm w osi boczno-przyśrodkowej głowy żuchwy"}]',
'e',
$e$## Wymiary głowy żuchwy

| Oś | Wymiar |
|----|--------|
| **Boczno-przyśrodkowa** | **18–23 mm** |
| Przednio-tylna | 8–10 mm |

Głowa żuchwy jest więc wyraźnie szersza niż głęboka. Biegun **przyśrodkowy** jest bardziej wypukły niż boczny.

- **A, B, C, D** – to wartości zbyt małe; odpowiadają raczej wymiarowi przednio-tylnemu lub w ogóle nie opisują głowy żuchwy
- Klasyczna pomyłka: 8–10 mm to wymiar **przednio-tylny**, nie boczno-przyśrodkowy$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q006 ── Kość klinowa – przyczep mięśnia skrzydłowego bocznego
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q006','NZ-01',
'Do której powierzchni blaszki wyrostka skrzydłowatego kości klinowej przyczepia się mięsień skrzydłowy boczny?',
'[{"id":"a","text":"do bocznej powierzchni blaszki bocznej wyrostka skrzydłowatego"},{"id":"b","text":"do przyśrodkowej powierzchni blaszki bocznej wyrostka skrzydłowatego"},{"id":"c","text":"do bocznej powierzchni blaszki przyśrodkowej wyrostka skrzydłowatego"},{"id":"d","text":"do przyśrodkowej powierzchni blaszki przyśrodkowej wyrostka skrzydłowatego"},{"id":"e","text":"do podstawy obu blaszek wyrostka skrzydłowatego od strony klinowej"}]',
'a',
$e$## Przyczepy na wyrostku skrzydłowatym kości klinowej

Wyrostek skrzydłowaty ma **dwie blaszki**: boczną i przyśrodkową. 

| Mięsień | Przyczepia się do... |
|---------|---------------------|
| **Skrzydłowy boczny** | boczna pow. **blaszki bocznej** |
| **Skrzydłowy przyśrodkowy** | przyśrodkowa pow. **blaszki bocznej** + wyrostek piramidowy k. podniebiennej |

- **B** – przyśrodkowa pow. blaszki bocznej to przyczep skrzydłowego **przyśrodkowego**, nie bocznego
- **C i D** – blaszka przyśrodkowa nie jest miejscem przyczepu mięśnia skrzydłowego bocznego
- **E** – oba mięśnie nie mają wspólnego przyczepienia do podstawy wyrostka
- Typowy błąd: mieszanie „boczny mięsień" = „blaszka boczna" bez uwzględnienia, która **powierzchnia**$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q007 ── SSŻ – typ ruchu i piętra ─────────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q007','NZ-02',
'Jak przebiega podział ruchów między piętrami stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"w obu piętrach odbywa się wyłącznie rotacja zawiasowa bez ruchu translacyjnego"},{"id":"b","text":"w dolnym piętrze odbywa się rotacja, w górnym – translacja ślizgowa"},{"id":"c","text":"w dolnym piętrze odbywa się translacja ślizgowa, w górnym – rotacja zawiasowa"},{"id":"d","text":"w górnym piętrze odbywa się rotacja, w dolnym – translacja ślizgowa ku tyłowi"},{"id":"e","text":"oba piętra wykonują jednocześnie rotację i translację bez funkcjonalnego rozdziału"}]',
'b',
$e$## Biomechanika dwóch pięter SSŻ

SSŻ to staw **zawiasowo-posuwisty** (ginglymoarthrodial) z dwoma niezależnymi systemami:

| Piętro | Kompleks | Ruch |
|--------|---------|------|
| **Dolne** | głowa żuchwy ↔ krążek | **rotacja** (zawiasowa) |
| **Górne** | krążek+głowa ↔ dołek stawowy | **translacja** (posuwista) |

- **A** – SSŻ wykonuje obie formy ruchu; wyłącznie rotacja to opis jednego piętra
- **C** – odwrotnie: translacja jest w GÓRNYM, rotacja w DOLNYM piętrze
- **D** – odwrotnie + translacja nie biegnie „ku tyłowi" (to ruch doprzedni w górnym piętrze)
- **E** – piętra mają funkcjonalny rozdział, co jest kluczową cechą SSŻ$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q008 ── Guzek stawowy vs tylne sklepienie dołu ───────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q008','NZ-02',
'Dlaczego guzek stawowy jest bardziej odporny na duże siły niż tylne sklepienie dołu żuchwowego?',
'[{"id":"a","text":"guzek stawowy wyściełany jest grubszą warstwą chrząstki szklistej absorbującej obciążenia"},{"id":"b","text":"guzek stawowy zawiera gęstszą sieć naczyń odżywczych wzmacniających jego strukturę"},{"id":"c","text":"guzek stawowy zbudowany jest z grubej zbitej kości, a tylne sklepienie ma niewielką grubość"},{"id":"d","text":"guzek stawowy otoczony jest gęstą siecią więzadeł chroniących go przed przeciążeniem"},{"id":"e","text":"guzek stawowy posiada szerszą powierzchnię rozkładającą siły na większy obszar kości"}]',
'c',
$e$## Guzek stawowy vs tylne sklepienie dołu żuchwowego

**Tylne sklepienie** dołu żuchwowego ma **małą grubość** → nie jest przeznaczone do przenoszenia dużych sił; uszkodzenie grozi przebiciem kości podstawy czaszki.

**Guzek stawowy** (wyniosłość stawowa) zbudowany jest z **grubej, zbitej kości** → odporny na siły przenoszące się przez głowę żuchwy podczas wysuwania i żucia.

- **A** – SSŻ nie ma chrząstki szklistej; powierzchnie stawowe pokryte są zbitą włóknistą tkanką łączną
- **B** – różnica nie wynika z unaczynienia, lecz z grubości i budowy kości
- **D** – więzadła chronią zakres ruchu, nie strukturalną wytrzymałość kości
- **E** – powierzchnia guzka nie jest wyraźnie większa$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q009 ── Krążek stawowy – tkanka ───────────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q009','NZ-02',
'Z jakiej tkanki zbudowany jest krążek stawowy stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"ze szklistej tkanki chrzęstnej z chondrocytami i bogatą macierzą proteoglikanową"},{"id":"b","text":"z chrząstki włóknistej z licznymi chondrocytami i macierzą kolagenową na całej grubości"},{"id":"c","text":"ze zbitej tkanki kostnej z kanałami odżywczymi i wewnętrzną błoną okostnową"},{"id":"d","text":"ze zbitej włóknistej tkanki łącznej, w przeważającej części bez naczyń i nerwów"},{"id":"e","text":"z luźnej tkanki łącznej bogatej w proteoglikany, kwas hialuronowy i fibroblasty"}]',
'd',
$e$## Budowa krążka stawowego SSŻ

Krążek stawowy zbudowany jest ze **zbitej włóknistej tkanki łącznej** i w przeważającej części jest:
- **pozbawiony naczyń krwionośnych** (avaskullarny)
- **pozbawiony włókien nerwowych**

Jedynie **skrajne obrzeża** krążka są lekko unerwione.

- **A** – chrząstka szklista to typowe powierzchnie stawowe innych stawów; SSŻ jest wyjątkiem
- **B** – chrząstka włóknista z chondrocytami to opis krążka w kolanie (łąkotka); skład SSŻ jest inny
- **C** – kość z kanałami Haversa to struktura kostna, nie krążek stawowy
- **E** – luźna tkanka łączna z proteoglikanami opisuje raczej tkankę podskórną lub galaretowatą$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q010 ── Krążek stawowy – najcieńsza część ─────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q010','NZ-02',
'W której części jest krążek stawowy najcieńszy i gdzie w warunkach prawidłowych spoczywa głowa żuchwy?',
'[{"id":"a","text":"w części przedniej krążka, na grubszym brzegu przyczepionym do torebki stawowej"},{"id":"b","text":"w części tylnej krążka, gdzie łączy się z bogatą w naczynia tkanką zakrążkową"},{"id":"c","text":"w biegunie bocznym krążka, przy przyczepisie bocznego więzadła krążkowego"},{"id":"d","text":"w biegunie przyśrodkowym krążka, gdzie przestrzeń stawowa jest największa"},{"id":"e","text":"w części pośredniej krążka, gdzie w warunkach prawidłowych kontaktuje głowa żuchwy"}]',
'e',
$e$## Grubość części krążka stawowego

```
   PRZEDNIA      POŚREDNIA      TYLNA
  (grubsza)   (NAJCIEŃSZA)   (najgrubsza)
      │              │              │
      ▼              ▼              ▼
  ████████       ░░░░░░░░       ██████████
```

W warunkach prawidłowych głowa żuchwy spoczywa na **części pośredniej** – najcieńszej, ograniczonej grubszą częścią przednią i tylną.

- **A** – część przednia jest **grubsza**, nie najcieńsza
- **B** – część tylna jest najgrubsza (tylny brzeg grubszy od przedniego)
- **C i D** – bieguny boczny i przyśrodkowy nie są opisane jako najcieńszy punkt krążka$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q011 ── Blaszki zakrążkowe – porównanie ───────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q011','NZ-02',
'Która cecha strukturalna odróżnia górną blaszkę zakrążkową od dolnej blaszki zakrążkowej?',
'[{"id":"a","text":"górna zbudowana jest z włókien elastycznych, dolna z włókien kolagenowych"},{"id":"b","text":"górna zbudowana jest z włókien kolagenowych, dolna z włókien elastycznych"},{"id":"c","text":"górna łączy krążek z głową żuchwy, dolna z dołkiem stawowym kości skroniowej"},{"id":"d","text":"górna wytwarza płyn maziowy, dolna reguluje ciśnienie wewnątrzstawowe"},{"id":"e","text":"górna jest nierozciągliwa i ogranicza ruch, dolna jest rozciągliwa i amortyzuje siły"}]',
'a',
$e$## Górna vs dolna blaszka zakrążkowa (strefa dwublaszkowa)

| Blaszka | Budowa | Przyczep | Kluczowa funkcja |
|---------|--------|----------|-----------------|
| **Górna** | włókna **elastyczne** | krążek → pole bębenkowe kości skroniowej | jedyna struktura mogąca **pociągać krążek ku tyłowi** |
| **Dolna** | włókna **kolagenowe** | krążek → tylna pow. głowy żuchwy | mocuje krążek do wyrostka kłykciowego |

- **B** – klasyczna odwrócona wersja; zapamiętaj: G jak Górna – Gumy (elastyczne)
- **C** – odwrotnie: DOLNA łączy z głową, GÓRNA z kością skroniową
- **D** – żadna blaszka nie produkuje płynu maziowego (to rola błony maziowej)
- **E** – właściwości odwrotne: kolagenowa (dolna) jest nierozciągliwa, elastyczna (górna) jest rozciągliwa$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q012 ── Górna przestrzeń stawowa – ograniczenie ───────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q012','NZ-02',
'Co ogranicza górną przestrzeń stawową stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"dolna powierzchnia głowy żuchwy i dolna powierzchnia krążka stawowego"},{"id":"b","text":"dół żuchwowy kości skroniowej i górna powierzchnia krążka stawowego"},{"id":"c","text":"górna powierzchnia głowy żuchwy i dolna powierzchnia krążka stawowego"},{"id":"d","text":"guzek stawowy kości skroniowej i dolna powierzchnia krążka stawowego"},{"id":"e","text":"szczelina łuskowo-bębenkowa kości skroniowej i górna powierzchnia krążka"}]',
'b',
$e$## Dwie przestrzenie stawowe SSŻ

Krążek stawowy dzieli SSŻ na dwie niezależne przestrzenie:

| Przestrzeń | Ograniczenie górne | Ograniczenie dolne |
|-----------|--------------------|--------------------|
| **Górna** (SC) | dół żuchwowy kości skroniowej | **górna** pow. krążka |
| **Dolna** (IC) | **dolna** pow. krążka | pow. stawowa głowy żuchwy |

- **A** – to opis przestrzeni **dolnej**, nie górnej
- **C** – „górna powierzchnia głowy żuchwy" nie istnieje jako samodzielne pojęcie; myli górę z dołem
- **D** – guzek stawowy jest przed dołem żuchwowym; nie ogranicza bezpośrednio przestrzeni górnej
- **E** – szczelina łuskowo-bębenkowa leży **za** dołem żuchwowym; nie ogranicza przestrzeni stawowej$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q013 ── Splot żylny zakrążkowy ───────────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q013','NZ-02',
'W jakich okolicznościach duży splot żylny tkanki zakrążkowej stawu skroniowo-żuchwowego wypełnia się krwią?',
'[{"id":"a","text":"podczas spoczynku żuchwy, gdy ciśnienie wewnątrzstawowe jest najwyższe"},{"id":"b","text":"podczas zaciskania zębów, gdy głowa żuchwy jest mocno dociśnięta do dołka"},{"id":"c","text":"podczas ruchu doprzedniego głowy żuchwy, gdy tkanka zakrążkowa ulega rozciągnięciu"},{"id":"d","text":"podczas retruzji żuchwy, gdy wewnętrzna blaszka zakrążkowa jest maksymalnie naprężona"},{"id":"e","text":"podczas nawilżania granicznego, gdy płyn stawowy jest wypychany do przestrzeni"}]',
'c',
$e$## Splot żylny tkanki zakrążkowej

Tkanka zakrążkowa jest przyczepiona od tyłu do **dużego splotu żylnego**, który:
- Wypełnia się krwią, gdy wyrostek kłykciowy przesuwa się **do przodu** (odwodzenie, protruzja)
- Wtedy tkanka zakrążkowa ulega rozciągnięciu, a splot rozszerza się i wypełnia krwią
- Pełni funkcję naczyniowego „wypełniacza" przestrzeni po przemieszczonym kłykciu

- **A** – w spoczynku ciśnienie jest NISKIE, a splot nie jest szczególnie wypełniony
- **B** – przy zaciskaniu ciśnienie wewnątrzstawowe rośnie, ale ruch kłykcia ku przodowi jest minimalny
- **D** – retruzja cofa kłykieć, zmniejszając napięcie tkanki zakrążkowej; splot raczej opróżnia
- **E** – nawilżanie graniczne to mechanizm płynu maziowego, niezwiązany ze splotem żylnym$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q014 ── Histologia – strefa stawowa ───────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q014','NZ-02',
'Czym różni się warstwa wierzchnia powierzchni stawowej głowy żuchwy od odpowiadającej warstwy w typowych stawach maziówkowych?',
'[{"id":"a","text":"pokryta jest szklistą tkanką chrzęstną z chondrocytami w regularnych jamkach chrzęstnych"},{"id":"b","text":"wyściełana jest jednowarstwową błoną maziową produkującą płyn stawowy miejscowo"},{"id":"c","text":"zbudowana jest z tkanki kostnej z siecią kanałów odżywczych i komórek kościotwórczych"},{"id":"d","text":"pokryta jest zbitą włóknistą tkanką łączną zamiast typowej chrząstki szklistej"},{"id":"e","text":"zawiera warstwę chrząstki włóknistej z gęsto upakowanymi chondrocytami i proteoglikanami"}]',
'd',
$e$## Strefa stawowa SSŻ – wyjątkowość

W **typowych stawach maziówkowych** (kolano, biodro): powierzchnia stawowa = **chrząstka szklista**.

W **SSŻ**: powierzchnia stawowa = **zbita włóknista tkanka łączna** (nie chrząstka szklista!).

Dlaczego to korzystne?
- tkanka włóknista mniej podatna na starzenie niż chrząstka
- wykazuje większe zdolności naprawcze
- odporniejsza na typowe obciążenia SSŻ

- **A** – to opis chrząstki szklistej w typowym stawie; w SSŻ tej tkanki nie ma
- **B** – błona maziowa wyściela torebkę stawową i zachyłki, nie powierzchnię stawową
- **C** – tkanka kostna z kanałami Haversa to kość, nie powierzchnia stawowa
- **E** – chrząstka włóknista z chondrocytami to opis łąkotki, nie powierzchni stawowej SSŻ$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q015 ── Histologia – strefa proliferacji ──────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q015','NZ-02',
'Jaką rolę pełni strefa proliferacji w budowie histologicznej powierzchni stawowej stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"stanowi warstwę ślizgową zmniejszającą tarcie między powierzchniami stawowymi"},{"id":"b","text":"amortyzuje siły kompresyjne dzięki trójwymiarowej sieci włókien kolagenowych"},{"id":"c","text":"magazynuje minerały wapnia niezbędne do przebudowy kości podchrzęstnej"},{"id":"d","text":"wytwarza proteoglikany stabilizujące macierz zewnątrzkomórkową chrząstki stawowej"},{"id":"e","text":"dostarcza niezróżnicowanych komórek mezenchymalnych do regeneracji chrząstki po uszkodzeniu"}]',
'e',
$e$## Cztery strefy powierzchni stawowej SSŻ

| Strefa | Charakterystyka | Funkcja |
|--------|----------------|---------|
| **Stawowa** | zbita włóknista tk. łączna | ślizg, ochrona |
| **Proliferacji** | komórki gwiaździste + tk. mezenchymalna | **regeneracja chrząstki** |
| **Włóknisto-chrzęstna** | sieć kolagenowa 3D | amortyzacja kompresji |
| **Chrząstki wapniejącej** | chondrocyty + chondroblasty | wzrost kości |

- **A** – ślizg to rola strefy **stawowej** (najwierzchniejszej)
- **B** – amortyzacja kompresji to rola strefy **włóknisto-chrzęstnej**
- **C** – magazynowanie minerałów wapnia to cecha strefy **chrząstki wapniejącej**
- **D** – produkcja proteoglikanów to rola **chondrocytów** głębszych stref, nie strefy proliferacji$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q016 ── Nawilżanie – mechanizm główny ─────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q016','NZ-02',
'Który mechanizm nawilżania stawu skroniowo-żuchwowego jest uznawany za główny i podczas jakiej czynności działa?',
'[{"id":"a","text":"nawilżanie graniczne działające podczas ruchu, gdy płyn przesuwa się między obszarami stawu"},{"id":"b","text":"nawilżanie przez przesączanie działające podczas ruchu, gdy siły kompresyjne uwalniają płyn"},{"id":"c","text":"nawilżanie osmotyczne działające w spoczynku, oparte na gradiencie stężeń proteoglikanów"},{"id":"d","text":"nawilżanie dyfuzyjne działające podczas kompresji, gdy płyn dyfunduje z błony maziowej"},{"id":"e","text":"nawilżanie hydrodynamiczne działające podczas ruchu, oparte na ciśnieniu dynamicznym płynu"}]',
'a',
$e$## Dwa mechanizmy nawilżania SSŻ

| Mechanizm | Kiedy | Rola |
|-----------|-------|------|
| **Nawilżanie graniczne** | podczas **ruchu** | **GŁÓWNY** – płyn przesuwa się po powierzchniach zapobiegając tarciu |
| Nawilżanie przez przesączanie | podczas **kompresji** | uzupełniający – wymiana produktów metabolizmu w chrząstce |

- **B** – przesączanie jest **uzupełniające**, nie główne; i działa przy kompresji, nie w ruchu ogólnym
- **C** – nawilżanie osmotyczne nie jest opisanym mechanizmem nawilżania SSŻ
- **D** – nawilżanie dyfuzyjne z błony maziowej to nie wyodrębniony mechanizm z podręcznika
- **E** – nawilżanie hydrodynamiczne (ciśnienie dynamiczne) nie jest mechanizmem opisywanym dla SSŻ$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q017 ── Nawilżanie przez przesączanie – ograniczenie ──────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q017','NZ-02',
'Czym jest ograniczona skuteczność nawilżania przez przesączanie w stawie skroniowo-żuchwowym?',
'[{"id":"a","text":"grubością warstwy włóknistej pokrywającej powierzchnie stawowe głowy żuchwy"},{"id":"b","text":"zdolnością powierzchni stawowych do absorpcji niewielkich ilości płynu stawowego"},{"id":"c","text":"elastycznością górnej blaszki zakrążkowej ograniczającą powrót płynu do przestrzeni"},{"id":"d","text":"ciśnieniem wewnątrzstawowym generowanym przez mięśnie unoszące żuchwę"},{"id":"e","text":"brakiem naczyń krwionośnych w krążku uniemożliwiającym dyfuzję zwrotną płynu"}]',
'b',
$e$## Nawilżanie przez przesączanie

Podczas ruchu siły powstające między powierzchniami stawowymi **przesączają małe ilości płynu** z tkanek stawu do przestrzeni. Mechanizm ten:
- Umożliwia **wymianę produktów metabolizmu** w chrząstce
- Jego skuteczność jest ograniczona **zdolnością powierzchni stawowych do absorpcji** tych małych ilości płynu

Długotrwałe statyczne obciążenia → wyczerpanie zasobów płynu → wzrost tarcia → ból.

- **A** – grubość warstwy włóknistej wpływa na wytrzymałość, nie na absorpcję płynu
- **C** – górna blaszka zakrążkowa reguluje pozycję krążka, nie absorpcję płynu
- **D** – ciśnienie wewnątrzstawowe sprzyja przesączaniu, a nie je ogranicza
- **E** – brak naczyń w krążku to cecha stała; odżywienie przez dyfuzję jest właśnie celem tego mechanizmu$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q018 ── Unerwienie główne SSŻ ─────────────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q018','NZ-02',
'Który nerw odpowiada w głównej mierze za unerwienie stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"nerw twarzowy oplatający tylną część stawu od strony przyusznicowej"},{"id":"b","text":"nerw skroniowy głęboki będący dodatkowym unerwicielem górnej części stawu"},{"id":"c","text":"nerw usznoskroniowy będący gałęzią nerwu żuchwowego trzeciej gałęzi nerwu trójdzielnego"},{"id":"d","text":"nerw żwaczowy biegnący wzdłuż zewnętrznej powierzchni mięśnia żwacza"},{"id":"e","text":"nerw językowy odchodzący poniżej otworu owalnego od nerwu żuchwowego"}]',
'c',
$e$## Unerwienie SSŻ

**Nerw usznoskroniowy** (gałąź nerwu żuchwowego – V₃, trzecia gałąź nerwu trójdzielnego):
- Rozpoczyna się **dotylnie** od SSŻ
- Wznosi się **ku górze i bocznie**, oplatając tylną część stawu
- Odpowiada za główne unerwienie czuciowe SSŻ

Nerwy dodatkowe: nerw skroniowy głęboki + nerw żwaczowy.

- **A** – nerw twarzowy (VII) przebiega przez śliniankę przyuszną i zaopatruje mięśnie twarzy ruchowo; nie jest głównym nerwem czuciowym SSŻ
- **B** – nerw skroniowy głęboki to unerwienie **dodatkowe**, nie główne
- **D** – nerw żwaczowy to unerwienie **dodatkowe**, nie główne
- **E** – nerw językowy zaopatruje 2/3 przednie języka czuciowo; nie unerwia SSŻ$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q019 ── Unaczynienie SSŻ – obszar tylny ────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q019','NZ-02',
'Które naczynie tętnicze zaopatruje tylny obszar stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"tętnica szczękowa biegnąca przez głęboką część dołu skrzydłowo-podniebiennego"},{"id":"b","text":"tętnica oponowa środkowa wchodząca przez otwór kolczysty kości klinowej"},{"id":"c","text":"tętnica twarzowa przechodząca przez wcięcie żuchwowe do ślinianki przyusznej"},{"id":"d","text":"tętnica skroniowa powierzchowna zaopatrująca tylny obszar stawu"},{"id":"e","text":"tętnica szyjna zewnętrzna biegnąca przyśrodkowo od wyrostka kłykciowego"}]',
'd',
$e$## Unaczynienie SSŻ – trzy główne obszary

| Obszar SSŻ | Tętnica |
|-----------|---------|
| **Tylny** | **tętnica skroniowa powierzchowna** |
| Przedni | tętnica oponowa środkowa |
| Głęboki | tętnica szczękowa |

- **A** – tętnica szczękowa zaopatruje obszar **głęboki** SSŻ, nie tylny
- **B** – tętnica oponowa środkowa zaopatruje obszar **przedni** SSŻ
- **C** – tętnica twarzowa nie zaopatruje SSŻ bezpośrednio
- **E** – tętnica szyjna zewnętrzna to naczynie macierzyste; nie zaopatruje SSŻ bezpośrednio$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q020 ── Unaczynienie wyrostków kłykciowych ────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q020','NZ-02',
'W jaki sposób wyrostki kłykciowe żuchwy są zaopatrywane w krew?',
'[{"id":"a","text":"wyłącznie przez tętnicę skroniową powierzchowną od strony tylnej stawu"},{"id":"b","text":"przez tętnicę szczękową biegnącą przez szczelinę łuskowo-bębenkową kości skroniowej"},{"id":"c","text":"przez naczynia oponowe środkowe penetrujące kość skroniową od strony górnej"},{"id":"d","text":"przez tętnicę twarzową wnikającą przez wcięcie szyjki wyrostka kłykciowego"},{"id":"e","text":"przez jamy szpikowe (tętnicą zębodołową dolną) oraz naczynia zasilające z przodu i tyłu"}]',
'e',
$e$## Unaczynienie wyrostków kłykciowych

Wyrostki kłykciowe mają **podwójne unaczynienie**:
1. **Jamy szpikowe** – przez tętnicę zębodołową dolną (wnika od dołu przez kanał żuchwy)
2. **Naczynia zasilające** – dochodzą bezpośrednio od dużych naczyń z **przodu i z tyłu** głowy żuchwy

To podwójne zaopatrzenie zapewnia wyrostkom kłykciowym dobrą odporność na niedokrwienie.

- **A, B, C, D** – wszystkie wymieniają pojedyncze naczynie; rzeczywiste unaczynienie jest złożone i dwutorowe$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q021 ── Więzadła SSŻ – zasada ogólna ─────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q021','NZ-02',
'Jaka jest prawidłowa zasada dotycząca roli więzadeł podczas prawidłowej czynności stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"więzadła pełnią rolę biernych ograniczników ruchów granicznych, nie kurczą się aktywnie"},{"id":"b","text":"więzadła aktywnie kurczą się podczas ruchów granicznych, stabilizując pozycję krążka"},{"id":"c","text":"więzadła regularnie się rozciągają przystosowując długość do zakresu wykonywanych ruchów"},{"id":"d","text":"więzadła produkują płyn maziowy uzupełniając zapasy podczas ruchów granicznych żuchwy"},{"id":"e","text":"więzadła przewodzą głównie sygnały motoryczne koordynując aktywność mięśni żucia"}]',
'a',
$e$## Rola więzadeł SSŻ

Więzadła SSŻ:
- Zbudowane z **nierozciągliwych** włókien kolagenowych o określonej długości
- Pełnią rolę **biernych ograniczników** ruchu – mechanicznie lub jako odruch nerwowo-mięśniowy
- **Nie kurczą się** aktywnie (nie są mięśniami!)
- Przewodzą informacje **proprioceptywne** (nie motoryczne)

> ⚠️ Przy nadmiernych lub długotrwałych siłach mogą ulec **wydłużeniu** → upośledzenie funkcji stawu

- **B** – aktywne kurczenie to cecha mięśni, nie więzadeł
- **C** – wydłużenie więzadeł to stan **patologiczny**, nie fizjologiczne przystosowanie
- **D** – płyn maziowy produkuje błona maziowa, nie więzadła
- **E** – więzadła mają unerwienie czuciowe (proprioceptywne), nie motoryczne$e$,
'latwe','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q022 ── Więzadło torebkowe – przyczepy ────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q022','NZ-02',
'Do jakich struktur przyczepia się więzadło torebkowe stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"od guzka stawowego do bocznego bieguna głowy żuchwy i tylnej części krążka stawowego"},{"id":"b","text":"od kości skroniowej wzdłuż granic powierzchni stawowych do szyjki żuchwy"},{"id":"c","text":"od wyrostka rylcowatego kości skroniowej do kąta i tylnego brzegu gałęzi żuchwy"},{"id":"d","text":"od kolca kości klinowej wzdłuż szczeliny łuskowo-bębenkowej do językczka żuchwy"},{"id":"e","text":"od łuku jarzmowego do szyjki wyrostka kłykciowego i przyśrodkowego bieguna głowy"}]',
'b',
$e$## Więzadło torebkowe (capsulare)

Otacza **niemal cały SSŻ**. Przyczepy:
- **Górnie** → kość skroniowa wzdłuż granic powierzchni stawowych dołu żuchwowego i wyniosłości stawowej
- **Dolnie** → szyjka żuchwy

**Funkcje:**
- Przeciwdziała siłom rozdzielającym powierzchnie stawowe (przyśrodkowo, bocznie, ku dołowi)
- Utrzymuje płyn stawowy
- Dobrze unerwione → propriocepcja

- **A** – to opis zewnętrznej skośnej części więzadła **skroniowo-żuchwowego** (OOP)
- **C** – to opis więzadła **rylcowo-żuchwowego**
- **D** – to opis więzadła **klinowo-żuchwowego**
- **E** – łuk jarzmowy i przyśrodkowy biegun głowy to przyczepy więzadła **skroniowo-żuchwowego**$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q023 ── Więzadło skroniowo-żuchwowe – część OOP ───────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q023','NZ-02',
'Jaka jest główna funkcja zewnętrznej skośnej części więzadła skroniowo-żuchwowego?',
'[{"id":"a","text":"ogranicza dotylne ruchy głowy żuchwy chroniąc tkanki zakrążkowe przed urazem"},{"id":"b","text":"zapobiega nadmiernemu przemieszczeniu krążka stawowego ku przodowi względem głowy"},{"id":"c","text":"zapobiega nadmiernemu opuszczeniu głowy żuchwy i ogranicza nadmierne otwarcie ust"},{"id":"d","text":"stabilizuje krążek stawowy podczas jednostronnego obciążenia w trakcie żucia"},{"id":"e","text":"ogranicza ruchy boczne żuchwy podczas ruchów laterotruzji i mediotruzji"}]',
'c',
$e$## Zewnętrzna skośna część (OOP) więzadła skroniowo-żuchwowego

**Przebieg:** od zewnętrznej pow. guzka stawowego i wyrostka jarzmowego → ku tyłowi i dołowi → do zewnętrznej pow. **szyjki żuchwy**.

**Funkcja:** zapobiega nadmiernemu **opuszczeniu głowy żuchwy** → ogranicza nadmierne otwarcie ust.

**Mechanizm kliniczny:** przy rozwarciu ~20–25 mm OOP staje się napięta → inicjuje zmianę ruchu z **rotacyjnego** (piętro dolne) na **translacyjny** (piętro górne).

- **A** – ograniczanie ruchów dotylnych to funkcja wewnętrznej poziomej części (**IHP**)
- **B** – zapobieganie nadmiernemu przemieszczeniu krążka do przodu to funkcja **więzadeł krążkowych**
- **D** – stabilizacja krążka przy obciążeniu jednostronnym to funkcja **mięśnia skrzydłowego bocznego górnego**
- **E** – ograniczanie ruchów bocznych nie jest główną funkcją OOP$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q024 ── Zmiana ruchu – przy jakim rozwarciu ────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q024','NZ-02',
'Przy jakim przybliżonym rozwarciu między zębami przednimi dochodzi do zmiany ruchu odwodzenia z rotacyjnego na translacyjny?',
'[{"id":"a","text":"przy rozwarciu 5–10 mm między zębami przednimi"},{"id":"b","text":"przy rozwarciu 10–15 mm między zębami przednimi"},{"id":"c","text":"przy rozwarciu 15–18 mm między zębami przednimi"},{"id":"d","text":"przy rozwarciu 20–25 mm między zębami przednimi"},{"id":"e","text":"przy rozwarciu 30–35 mm między zębami przednimi"}]',
'd',
$e$## Zmiana charakteru ruchu odwodzenia

**20–25 mm** między siekaczami = punkt krytyczny:
- Do tego momentu → **wyłącznie rotacja** głów w dołkach stawowych
- Powyżej → więzadło skroniowo-żuchwowe (część OOP) napina się → inicjuje **translację**
- Głowy żuchwy przemieszczają się ku dołowi i przodowi, przed guzki stawowe

**Klinicznie:** ten efekt można zademonstrować podczas zamykania ust przy umiarkowanym nacisku na bródkę – do ~20–25 mm odczuwalna jest swobodna rotacja, potem pojawia się opór.

- **A, B, C** – za małe wartości; rotacja trwa dłużej niż 15 mm
- **E** – za duże; zmiana następuje wcześniej niż przy 30 mm$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q025 ── Więzadło klinowo-żuchwowe – przyczep ──────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q025','NZ-02',
'Od jakiej struktury kostnej i do jakiej struktury biegnie więzadło klinowo-żuchwowe?',
'[{"id":"a","text":"od wyrostka rylcowatego kości skroniowej do tylnego brzegu gałęzi żuchwy"},{"id":"b","text":"od guzka stawowego kości skroniowej do szyjki wyrostka kłykciowego żuchwy"},{"id":"c","text":"od grzebienia podskroniowego kości klinowej do wcięcia żuchwowego gałęzi"},{"id":"d","text":"od łuku jarzmowego kości skroniowej do kąta i dolnego brzegu gałęzi żuchwy"},{"id":"e","text":"od kolca kości klinowej do języczka na wewnętrznej powierzchni gałęzi żuchwy"}]',
'e',
$e$## Więzadło klinowo-żuchwowe

**Przyczep górny:** kolec kości klinowej (spina ossis sphenoidalis)  
**Przyczep dolny:** języczek żuchwy (lingula mandibulae) – mała wyniosłość na wewnętrznej pow. gałęzi żuchwy

**Funkcja:** nie ma większego znaczenia w ograniczaniu ruchów żuchwy; traktowane jako więzadło dodatkowe.

- **A** – to opis więzadła **rylcowo-żuchwowego**
- **B** – guzek stawowy → szyjka kłykcia; takie więzadło nie istnieje
- **C** – grzebień podskroniowy to przyczep mięśnia skrzydłowego bocznego górnego, nie więzadła klinowo-żuchwowego
- **D** – łuk jarzmowy → kąt żuchwy to opis więzadła… właściwie żadnego; myli z zarysem m. żwacza$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q026 ── Więzadło rylcowo-żuchwowe – napięcie ──────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q026','NZ-02',
'Kiedy więzadło rylcowo-żuchwowe ulega napięciu i jaki ruch ogranicza?',
'[{"id":"a","text":"napina się podczas protruzji żuchwy i zapobiega nadmiernemu wysunięciu ku przodowi"},{"id":"b","text":"napina się podczas odwodzenia żuchwy i zapobiega nadmiernemu otwarciu ust"},{"id":"c","text":"napina się podczas retruzji żuchwy i chroni tkanki zakrążkowe przed urazem dotylnym"},{"id":"d","text":"napina się podczas laterotruzji i ogranicza boczne przemieszczenie żuchwy"},{"id":"e","text":"napina się podczas przywodzenia żuchwy i stabilizuje głowę żuchwy w dołku stawowym"}]',
'a',
$e$## Więzadło rylcowo-żuchwowe

**Przyczep:** od wyrostka rylcowatego kości skroniowej → do kąta i tylnego brzegu gałęzi żuchwy.

**Napina się podczas:** protruzji (wysuwania żuchwy do przodu)  
**Rozluźnia się podczas:** odwodzenia żuchwy

**Funkcja:** zapobiega nadmiernemu **wysunięciu żuchwy do przodu** (nadmiernej protruzji).

- **B** – przy odwodzeniu się ROZLUŹNIA, nie napina
- **C** – retruzja → więzadło jest luźne (żuchwa wraca do tyłu)
- **D** – ograniczanie ruchów bocznych nie jest główną funkcją tego więzadła
- **E** – przy przywodzeniu (zamykaniu) więzadło nie jest szczególnie napięte$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q027 ── Więzadła krążkowe – funkcja ───────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q027','NZ-02',
'Jaką rolę pełnią więzadła krążkowe w biomechanice stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"aktywnie pociągają krążek ku tyłowi podczas szerokiego otwierania ust powyżej 25 mm"},{"id":"b","text":"dzielą staw na piętro górne i dolne oraz umożliwiają rotację krążka na głowie żuchwy"},{"id":"c","text":"produkują płyn maziowy uzupełniając go w obu przestrzeniach stawowych podczas ruchu"},{"id":"d","text":"łączą krążek z błoną maziową torebki stawowej stabilizując jego pozycję w spoczynku"},{"id":"e","text":"umożliwiają translację krążka razem z głową żuchwy w górnym piętrze stawu"}]',
'b',
$e$## Więzadła krążkowe (oboczne / collateral)

Łączą **przyśrodkowy i boczny brzeg krążka** z odpowiednimi biegunami głowy żuchwy.

**Dwie kluczowe funkcje:**
1. **Podział stawu** na piętro górne (translacja) i dolne (rotacja)
2. **Umożliwiają rotację** krążka na powierzchni stawowej głowy żuchwy podczas ruchów
3. Zapobiegają **nadmiernemu przemieszczeniu** krążka względem głowy

Są dobrze **unerwione** → propriocepcja (pozycja stawu i wykonywane ruchy).

- **A** – pociąganie krążka ku tyłowi to funkcja **górnej blaszki zakrążkowej** (elastycznej)
- **C** – płyn maziowy produkuje **błona maziowa**, nie więzadła
- **D** – więzadła nie łączą krążka z błoną maziową
- **E** – translacja krążka w górnym piętrze zachodzi RAZEM z głową, ale to nie jest funkcja więzadeł krążkowych$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q028 ── Obrazowanie SSŻ – gold standard ───────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q028','NZ-02',
'Która metoda obrazowania jest metodą z wyboru do oceny krążka stawowego i tkanek miękkich stawu skroniowo-żuchwowego?',
'[{"id":"a","text":"zdjęcie panoramiczne pozwalające ocenić obie głowy żuchwy i dołki stawowe jednocześnie"},{"id":"b","text":"tomografia komputerowa wiązką stożkową dostarczająca trójwymiarowych danych kostnych"},{"id":"c","text":"rezonans magnetyczny umożliwiający ocenę pozycji, kształtu i przemieszczeń krążka stawowego"},{"id":"d","text":"arthrografia z kontrastem uwidaczniająca perforacje krążka i komunikacje przestrzeni stawowych"},{"id":"e","text":"ultrasonografia dynamiczna oceniająca ruchomość tkanek miękkich w czasie rzeczywistym"}]',
'c',
$e$## Obrazowanie SSŻ

| Metoda | Zastosowanie | Ograniczenie |
|--------|-------------|-------------|
| **MRI** ✅ | **gold standard** tkanek miękkich; krążek, jego przemieszczenie | czas, koszt |
| RTG panoramiczne | przesiew kostny | słaba ocena tkanek miękkich |
| CBCT | kości 3D (wyrostki kłykciowe) | słaba ocena tkanek miękkich |
| Arthrografia | perforacje krążka | inwazyjna (kontrast) |
| USG | dynamika, dostępność | gorszy kontrast tkankowy niż MRI |

- **A** – OPG jest przesiewowym badaniem kostnym; krążek jest niewidoczny
- **B** – CBCT doskonale ocenia kości, ale **nie tkanki miękkie** w tym krążek
- **D** – arthrografia może uwidocznić perforacje, ale jest inwazyjną metodą drugiego rzutu
- **E** – USG jest pomocnicze; nie ma rozdzielczości MRI dla małych struktur jak krążek SSŻ$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q029 ── Pozycja krążka w spoczynku ───────────────────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q029','NZ-02',
'Na której części krążka stawowego spoczywa głowa żuchwy w pozycji spoczynkowej przy niskim ciśnieniu wewnątrzstawowym i dlaczego?',
'[{"id":"a","text":"na grubej części przedniej, bo krążek jest biernie wypychany ku tyłowi przez głowę"},{"id":"b","text":"na grubej części tylnej, bo napięcie górnej blaszki zakrążkowej przesuwa krążek ku przodowi"},{"id":"c","text":"na biegunie bocznym, bo asymetria kształtu głowy żuchwy przesuwa krążek przyśrodkowo"},{"id":"d","text":"na części pośredniej i tylnej, bo tonus górnego mięśnia skrzydłowego bocznego przesuwa krążek ku przodowi"},{"id":"e","text":"na całej powierzchni równomiernie, bo równoważące się siły mięśniowe neutralizują ruch krążka"}]',
'd',
$e$## Pozycja krążka w spoczynku

W pozycji spoczynkowej:
- Ciśnienie wewnątrzstawowe jest **niskie** → przestrzeń krążkowa jest **szeroka**
- Mięsień skrzydłowy boczny górny utrzymuje stały **tonus** → delikatny nacisk doprzednio-dośrodkowy
- Krążek przesuwa się ku **przodowi** o tyle, na ile pozwala szerokość przestrzeni
- Głowa żuchwy kontaktuje z **częścią pośrednią i tylną** krążka

Innymi słowy: skrzydłowy boczny górny „wysuwa" krążek nieco do przodu → głowa żuchwy „ląduje" na tyłach pośredniej i części tylnej.

- **A** – część przednia jest grubsza; głowa nie spoczywa na „grubej przedniej"
- **B** – górna blaszka (elastyczna) w pozycji spoczynkowej nie generuje wystarczającej siły cofającej
- **C** – biegun boczny nie jest miejscem spoczynkowego kontaktu
- **E** – siły nie są zrównoważone; tonus skrzydłowego bocznego górnego dominuje w spoczynku$e$,
'trudne','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- Q030 ── Więzadła ozębnej – rola proprioceptywna ───────────
INSERT INTO questions (id,topic_id,text,options,correct_option_id,explanation,difficulty,question_type,is_active)
VALUES (
'NZ-Q030','NZ-01',
'Jaką dodatkową rolę pełnią więzadła ozębnej poza mechanicznym zawieszeniem zęba w zębodole?',
'[{"id":"a","text":"produkują cement korzeniowy chroniący korzeń przed procesem resorpcji zewnętrznej"},{"id":"b","text":"wydzielają enzymy proteolityczne rozkładające tkankę kostną podczas remodelowania zębodołu"},{"id":"c","text":"regulują przepływ krwi w miazdze zęba odpowiadając na zmiany ciśnienia podczas żucia"},{"id":"d","text":"przewodzą impulsy motoryczne inicjując odruchowe skurcze mięśni żucia podczas gryzienia"},{"id":"e","text":"zawierają receptory proprioceptywne przekazujące informacje o nacisku i pozycji zęba"}]',
'e',
$e$## Więzadła ozębnej – dwie główne role

**1. Mechaniczna:** zawieszają ząb w zębodole; rozkładają siły zgryzowe na kość wyrostka zębodołowego; pełnią rolę **naturalnego amortyzatora**.

**2. Sensoryczna:** zawierają **receptory proprioceptywne** (mechanoreceptory) → przekazują informacje o:
- nacisku wywieranym na ząb
- pozycji zęba w zębodole
- kierunku sił zgryzowych

Ta sensoryczna informacja jest niezbędna dla prawidłowej funkcji układu stomatognatycznego.

- **A** – cement produkują **cementoblasty**, nie włókna więzadłowe
- **B** – enzymy proteolityczne w procesie remodelowania produkują osteoblasty/osteoklasty
- **C** – przepływ krwi w miazdze regulowany jest przez unerwienie autonomiczne, nie więzadła ozębnej
- **D** – więzadła ozębnej mają unerwienie **aferentne** (czuciowe), nie eferentne (motoryczne)$e$,
'srednie','single_choice',true)
ON CONFLICT (id) DO UPDATE SET text=EXCLUDED.text,options=EXCLUDED.options,
correct_option_id=EXCLUDED.correct_option_id,explanation=EXCLUDED.explanation;

-- ============================================================
-- Aktualizacja question_count dla obu tematów
-- ============================================================
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'NZ-01' AND is_active = true) WHERE id = 'NZ-01';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'NZ-02' AND is_active = true) WHERE id = 'NZ-02';
