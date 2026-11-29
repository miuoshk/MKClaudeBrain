# Anatomia (uczelnia) — dedup, kontrola błędów, UFO 3.0.2

Data: 2026-11-05 · przedmiot: anatomia · tematy ANA-CZA, JAM, KON, MIE, NAC, NER, OBW, OUN, TRZ, TUL, ZAL · wszystkie pytania `source='uczelnia'`.

Źródło rozstrzygające: *Anatomia człowieka. Repetytorium* (PZWL 2014, na bazie Bochenka), cytowane jako [s.N] = strona PDF. Czego repetytorium nie rozstrzyga — wiedza ogólnodostępna (linia `wiedza-ogólna`).

Zasada pracy: brzmienie i styl katedry zostają. Treść zmieniana tylko gdy (a) klucz jest merytorycznie błędny, (b) istnieje druga obronna odpowiedź — wtedy minimalna zmiana dystraktora, (c) błąd zapisu zmienia sens. Literówki bez wpływu na sens zostały nietknięte (opisane w `uwaga:`).

## Liczby

- Stan wyjściowy: 1568 pytań (1551 aktywnych, 17 nieaktywnych od wcześniej). Kopia: `private.questions_backup_anatomia_20261105`.
- Dedup 1 (duplikaty dokładne / treść + opcje): **90** wyłączonych (`is_active=false`, `question_edits` source `ana-dedup-2026-11-05`, z `duplicate_of`).
- Dedup 2 (bliskie duplikaty, podobieństwo ≥ 0,85, ta sama kombinacja opcji): **10** wyłączonych (source `ana-dedup2-2026-11-05`). Pary różniące się trzonem przy identycznych opcjach zostały jako warianty katedry; para cza-027/zal-296 to inne pytanie, zostaje.
- UFO 3.0.2 wgrane: **1461** pytań (35 partii, 147 plików SQL, każdy plik = 1 transakcja z kontrolą md5 stanu przed wsadem). Wpisy `question_edits` source `ana-uczelnia-ufo3-2026-11-05`: 1461.
- Naprawa wsadu: 6 wierszy (błędy przepisania SQL przez ładowacze, wykryte pełnym md5 kanonicznego JSONB) — poprawione z plików lokalnych, source `ana-naprawa-wsadu-2026-11-05`.
- **Stan końcowy: 1451 aktywnych, 100% v3.** `topics.question_count` = liczba aktywnych we wszystkich 11 tematach. Agregat md5 (bloki + treść) per temat zgodny 1:1 z plikami lokalnymi.

| temat | aktywne |
|---|---|
| ANA-CZA | 74 |
| ANA-JAM | 29 |
| ANA-KON | 152 |
| ANA-MIE | 33 |
| ANA-NAC | 107 |
| ANA-NER | 99 |
| ANA-OBW | 94 |
| ANA-OUN | 151 |
| ANA-TRZ | 327 |
| ANA-TUL | 104 |
| ANA-ZAL | 281 |

- Zmiana treści: **111 pytań** (10 trzonów, 105 z opcjami; 125 linii `zmiana-treści` z powodem — Aneks A).
- Zmiana klucza: **6 pytań** (niżej).
- Do recenzji katedralnej/klinicznej: **250 pytań** (Aneks B).
- Udział wiedzy ogólnej: 755 pytań ma co najmniej jedną linię `wiedza-ogólna`; w 287 nie ma żadnego cytatu z repetytorium.

## Zmiany klucza

| ID | było → jest | powód |
|---|---|---|
| ana-ner-028 | d → a | włókna wydzielnicze i smakowe odchodzą od n. VII w kanale, przed otworem rylcowo-sutkowym; przez otwór idą włókna ruchowe [s.657] |
| ana-ner-070 | a → c | „krzyżuje lewą t. podobojczykową od przodu” opisuje nerw prawy; lewy krzyżuje łuk aorty [s.664] |
| ana-ner-075 | e → a | trzon pyta o odcinek w klatce piersiowej; prawy n. krtaniowy wsteczny zawraca u nasady szyi [s.664] |
| ana-oun-079 | c → a | przywrócone oryginalne brzmienie opcji A; samo przecięcie drogi przedniej nie znosi dotyku/ucisku (sznury tylne) [s.490] |
| ana-tul-054 | c → e | żebra rzekome = VIII–XII; opcja E poprawiona z „IX–XII” na „VIII–XII” [s.41] |
| ana-zal-284 | e → b | tętnice płucne dzielą się na płatowe i segmentowe — zestaw „brak odpowiedzi” fałszywy [s.309] |

Wszystkie sześć jest też na liście do recenzji.

Ważniejsze decyzje koordynatora (treść):
- ana-tul-087: nieistniejące „Żyły Eustachiusza” → „Żyły głównej dolnej”.
- ana-oun-099, ana-kon-106, ana-nac-104: usunięte stare notatki „UWAGA!!” z trzonów.
- ana-zal-043: a → „w miejscu skrzyżowania z naczyniami jądrowymi lub jajnikowymi”, e → „w odcinku śródściennym”.
- ana-zal-176: trzon „Na prawo od więzadła obłego”, opcja B „trójkątny”.
- ana-kon-070: „otwór boczny promieniowy” → „otwór pachowy boczny”; opcja c → „t. łokciowa”.
- ana-jam-004: „zazwojowe” → „przedzwojowe”.
- Klucz katedry zostawiony mimo sporu, oznaczony do recenzji: ana-zal-057, ana-oun-066, ana-obw-039, ana-zal-050.

## Recenzja ślepa

Próbka na partię: wszystkie pytania `do-recenzji` + wszystkie ze zmienioną treścią + losowe 10% (min. 3). Eskalacja: rozbieżność klucza > 5% → ślepe rozwiązanie całej partii; zarzuty krytyczne > 15% → korekta całej partii.

Wynik: 35/35 partii przeszło; 13 partii z ślepym rozwiązaniem całości, 22 z korektą całości, 13 z korektą tylko próbki.

| partia | próbka | klucz≠ | kryt. | %kryt | eskalacja |
|---|---|---|---|---|---|
| cza-1 | 9 | 1 (11%) | 2 | 22% | ślepa całość kluczy + korekta całości |
| cza-2 | 9 | 0 | 0 | 0% | korekta próbki (drobne) |
| jam-1 | 14 | 0 | 1 | 7% | korekta próbki |
| kon-1 | 10 | 0 (1 wycofana przez recenzenta) | 1 | 10% | korekta próbki |
| kon-2 | 7 | 1 (14%; kon-070 zły zapis klucza) | 2 | 29% | ślepa całość kluczy + korekta całości (+ DECYZJA-070) |
| kon-3 | 8 | 1 (12.5%) | 2 | 25% | ślepa całość kluczy + korekta całości |
| kon-4 | 8 | 0 | 0 | 0% | korekta próbki (drobne) |
| mie-1 | 7 | 0 | 0 | 0% | korekta próbki (drobne) |
| nac-1 | 15 | 1 (6.7%; 1 wycofana) | 3 | 20% | ślepa całość kluczy + korekta całości |
| nac-2 | 9 | 0 | 0 | 0% | korekta próbki (drobne) |
| nac-3 | 12 | 1 (8%) | 2 | 17% | ślepa całość kluczy + korekta całości |
| ner-1 | 13 | 0 | 1 | 7.7% | korekta próbki |
| ner-2 | 8 | 1 (12.5%) | 2 | 25% | ślepa całość kluczy + korekta całości (+ DECYZJA-070) |
| obw-1 | 12 | 2 (17%) | 5 | 42% | czysta ślepa całość + korekta całości |
| obw-2 | 14 | 0 | 1 | 7% | korekta próbki |
| oun-1 | 9 | 0 | 3 | 33% | korekta całości |
| oun-2 | 13 | 1 (7.7%) | 3 | 23% | ślepa całość kluczy + korekta całości |
| oun-3 | 10 | 0 | 1 | 10% | korekta próbki |
| oun-4 | 11 | 0 | 2 | 18% | korekta całości |
| trz-1 | 19 | 0 | 5 | 26% | korekta całości |
| trz-2 | 17 | 0 | 2 | 12% | korekta próbki |
| trz-3 | 22 | 1 | 5 | 23% | korekta całości |
| trz-4 | 18 | 1 (5.6%) | 2 | 11% | ślepa całość kluczy + korekta próbki |
| trz-5 | 10 | 0 | 4 | 40% | korekta całości |
| trz-6 | 15 | 1 (6.7%) | 4 | 27% | ślepa całość kluczy + korekta całości |
| trz-7 | 14 | 0 | 4 | 29% | korekta całości |
| tul-1 | 13 | 0 | 2 | 15.4% | korekta całości |
| tul-2 | 17 | 0 | 6 | 35% | korekta całości |
| tul-3 | 10 | 0 | 0 | 0% | korekta próbki (drobne) |
| zal-1 | 12 | 1 (8%) | 4 | 33% | ślepa całość kluczy + korekta całości (+ DECYZJA-043) |
| zal-2 | 11 | 1 (9%) | 4 | 36% | ślepa całość kluczy + korekta całości |
| zal-3 | 8 | 0 | 0 | 0% | korekta próbki (drobne) |
| zal-4 | 13 | 0 | 4 | 31% | korekta całości (+ DECYZJA-176) |
| zal-5 | 13 | 0 | 4 | 31% | korekta całości |
| zal-6 | 16 | 1 (6.25%) | 7 | 44% | ślepa całość kluczy + korekta całości |

## Błędy i niespójności w repetytorium (zauważone przy pracy)

- [s.450] „łączy się z t. podobojczykową, wytwarzając tzw. kąt żylny” — błąd druku/OCR (ma być ż.); poprawnie na [s.464].
- Splot szyjny raz C2–C4 [s.579], raz C1–C4 [s.580]; klucze zgodne z [s.580].
- [s.652] nazywa włókna wydzielnicze n. łzowego „współczulnymi”; zgodnie z [s.658] to zazwojowe przywspółczulne z n. VII — w blokach przyjęto [s.658].
- [s.306] umieszcza dolną część tchawicy „w śródpiersiu tylnym” (stary podział).
- Łopatka: kąt z wydrążeniem stawowym nazwany „przyśrodkowym” (najpewniej błąd dla „bocznym”).

## Ryzyka

- Niepełna ślepota: w trz-6, ner-2, zal-2, nac-3 korektor widział klucze — powtórzono czyste ślepe rozwiązania osobnymi agentami; w obw-1 czyste ślepe rozwiązanie zrobiono przed korektą.
- Wysoki udział wiedzy ogólnej (287 pytań bez cytatu z repetytorium) — tam rozstrzygnięcie zależy od szkoły; stąd długa lista do recenzji.
- `blocks_status` = draft dla całej partii — do zmiany po recenzji katedralnej/klinicznej.
- Literówki katedry bez wpływu na sens zostały w treści celowo.

## Pliki robocze

Kopia całej pracy (kolejka, praca, out, recenzja, wsad, narzędzia): `Downloads/Anatomia-czlowieka-Repetytorium/_claude_praca/ana_praca_kopia.tgz`.

## Aneks A — zmiany treści (pytanie: co zmieniono — powód)

| ID | zmiana — powód |
|---|---|
| ana-cza-030 | A. Blaszek poziomych wyrostków podniebiennych szczęk → A. Blaszek poziomych wyrostków zębodołowych szczęk — reguła (b): przy rozsądnym odczytaniu opcja opisywała realny składnik podniebienia (wyrostki podniebienne), co czyniło obronnym zestaw „A i C” obok klucza; jedno słowo zmienione, by opcja była jednoznacznie fałszywa, klucz katedry C zostaje [s.102], [s.126] |
| ana-cza-035 | E. na granicy łuskowej i bębenkowej → E. na granicy skalistej i sutkowej — reguła (b): [s.699] podaje, że kostny przewód słuchowy zewnętrzny tworzą część bębenkowa i łuskowa, więc opcja „na granicy łuskowej i bębenkowej” była obronna obok klucza; po zmianie opcja jednoznacznie fałszywa, klucz katedry B zostaje [s.699], [s.115], [s.138] |
| ana-cza-068 | C. „nerw szczękowy” → „nerw okoruchowy” — według repetytorium sam nerw szczękowy przechodzi szczeliną oczodołową dolną do oczodołu [s.654], więc opcja C była równie poprawna jak klucz E (pytanie nierozstrzygalne, reguła b); słabszy dystraktor zamieniony na jednoznacznie fałszywy |
| ana-jam-004 | B „jest unerwiona wydzielniczo przez włókna nerwu pośredniego” → „jest unerwiona wydzielniczo przez włókna nerwu skalistego większego” — reguła (b): włókna wydzielnicze ślinianki podżuchwowej biegną drogą n. pośredniego, więc stara opcja była prawdziwa i pytanie miało dwie poprawne odpowiedzi [s.658] |
| ana-jam-004 | A „włókna zazwojowe przełączają się w zwoju podżuchwowym” → „włókna przedzwojowe przełączają się w zwoju podżuchwowym” — reguła (c)/(a): w zwoju przełączają się włókna przedzwojowe, a zazwojowe z niego wychodzą, więc opcja-klucz w starym brzmieniu była fałszywa (rażący błąd faktograficzny w kluczu) [s.658] |
| ana-jam-006 | B „objęta jest blaszkami powięzi szerokiej szyi” → „objęta jest blaszką przedtchawiczą powięzi szyi” — reguła (b): stara opcja była fałszywa tylko przez nieistniejący przymiotnik „szerokiej”, a treściowo prawdziwa (blaszka powierzchowna powięzi szyi obejmuje śliniankę przyuszną), więc była drugą obronną odpowiedzią; blaszka przedtchawicza leży poniżej gnyku i obejmuje mięśnie podgnykowe [s.201] |
| ana-jam-025 | E „Gałęzie zębodołowe górne” → „Gałęzie zębowe górne” — reguła (b): gałęzie zębodołowe górne to dokładnie nerwy tworzące splot, więc stara opcja była równie poprawna jak klucz (pytanie nierozstrzygalne) [s.655] |
| ana-jam-027 | C „przez gałęzie tętnicy twarzowej” → „przez gałęzie tętnicy szczękowej” — reguła (b): ślinianka podjęzykowa otrzymuje gałęzie także z t. podbródkowej (gałąź t. twarzowej), więc opcja C była prawdziwa i klucz „brak prawidłowej odpowiedzi” stawał się fałszywy [s.402] |
| ana-kon-014 | B. „Tętnica piszczelowa” → „Tętnica piszczelowa przednia” — t. piszczelowa (tylna) biegnie w kanale kostki przyśrodkowej, więc opcja bez przymiotnika była równie prawdziwa jak klucz; pytanie nierozstrzygalne [s.252] |
| ana-kon-027 | B. „M. przywodziciel wielki” → „M. przywodziciel długi” — przywodziciel wielki rozpoczyna się także na guzie kości kulszowej, więc opcja była równie poprawna jak klucz; pytanie nierozstrzygalne [s.240] |
| ana-kon-033 | D. „Zachodzą tylko w A i B” → „Zachodzą tylko w A i C” — dawna D była drugą obronną: repetytorium przypisuje nawracanie/odwracanie wprost obu stawom promieniowo-łokciowym [s.63], [s.69]; nowa D pomija staw dalszy, więc jest jednoznacznie fałszywa; klucz E bez zmian |
| ana-kon-070 | „otwór boczny promieniowy” → „otwór pachowy boczny” — reguła (c): nazwa nieistniejąca, sugerująca n. promieniowy; w ścianie tylnej jamy są otwory pachowe boczny i przyśrodkowy; decyzja koordynatora DECYZJA-070 [s.214] |
| ana-kon-070 | „t. ramienna” → „t. łokciowa” — reguła (b): t. ramienna obronna przy innej szkole (Gray/TA: początek przy dolnym brzegu m. obłego większego, czyli na granicy jamy) i wybrana w obu ślepych rozwiązaniach; t. łokciowa zaczyna się w dole łokciowym, jednoznacznie poza jamą [s.414] |
| ana-kon-106 | z trzonu usunięty dopisek redakcyjny „UWAGA…” — ślad starej redakcji, nie tekst katedry |
| ana-kon-106 | opcja B „odwodzenie” → „zgięcie dłoniowe” — reguła b: według [s.69] oba ruchy wokół osi strzałkowej to „odwodzenie łokciowe i promieniowe”, więc samo „odwodzenie” było drugą obronną odpowiedzią; zgięcie dłoniowe jest jednoznacznie ruchem wokół osi poprzecznej [s.69] |
| ana-kon-109 | opcja C „wyłącznie chrząstkozrostem pomiędzy kośćmi łonowymi” → „wyłącznie kościozrostem pomiędzy kośćmi łonowymi” — reguła b: krążek międzyłonowy to chrząstkozrost [s.28, s.74], więc C było równoważne kluczowi; kościozrost dotyczy części jednej kości miednicznej [s.74] |
| ana-kon-109 | opcja D „więzozrostami i chrząstkozrostem pomiędzy kośćmi łonowymi” → „więzozrostami i chrząstkozrostem pomiędzy kośćmi kulszowymi” — reguła b: krążek z więzadłami łonowymi to pełny opis spojenia łonowego [s.74], więc D było drugą obronną; kości kulszowe obu stron nie łączą się ze sobą |
| ana-kon-109 | opcja B „żyłami więzozrostami pomiędzy kośćmi łonowymi” → „wyłącznie więzozrostami pomiędzy kośćmi łonowymi” — reguła c: „żyłami” to zniekształcenie czyniące opcję nieczytelną; brzmienie dopasowane do „wyłącznie” w opcjach A, C, E, opcja fałszywa [s.74] |
| ana-nac-015 | „Tętnicy podobojczykowej” → „Tętnicy podobojczykowej (bezpośrednio)” — druga obronna odpowiedź przy odczytaniu pośrednim; bezpośrednio z t. podobojczykowej odchodzą samodzielnie tylko t. kręgowa i piersiowa wewnętrzna [s.405] |
| ana-nac-017 | „Tętnicy podobojczykowej” → „Tętnicy podobojczykowej (bezpośrednio)” — druga obronna odpowiedź (s.356: tt. tarczowe dolne od t. podobojczykowej), a bezpośrednio z t. podobojczykowej odchodzą samodzielnie tylko t. kręgowa i piersiowa wewnętrzna [s.405] |
| ana-nac-041 | „żyła podobojczykowa i nerw przeponowy” → „żyła podobojczykowa i nerw dodatkowy” — druga obronna odpowiedź (n. przeponowy na przedniej powierzchni m. pochyłego przedniego, między t. a ż. podobojczykową [s.200, s.582]); n. dodatkowy leży w trójkącie łopatkowo-czworobocznym [s.203] |
| ana-nac-080 | D „pomiędzy mięśniami przedtrzonowymi szyi” → „pomiędzy mięśniami podgnykowymi szyi” — reguła (b): „przedtrzonowe” czytane jako „przedkręgowe” daje drugą obronną odpowiedź (pień leży na mm. przedkręgowych w blaszce przedkręgowej), ślepa recenzja wybrała D; mm. podgnykowe leżą w blaszce przedtchawiczej, więc opcja jest jednoznacznie fałszywa [s.201, s.203] |
| ana-nac-104 | z trzonu usunięty dopisek redakcyjny „UWAGA…” — ślad starej redakcji, nie tekst katedry |
| ana-nac-104 | A „Tętnica skroniowa powierzchowna i tętnica twarzowa” → „Tętnica skroniowa powierzchowna i tętnica szczękowa” — reguła (a): klucz był fałszywy (twarzowa to gałąź boczna) i żadna opcja nie była prawdziwa; minimalna zmiana jednego słowa czyni klucz prawdziwym [s.403] |
| ana-nac-110 | E „trzonu żuchwy, grzebienia łopatki, mostka i obojczyka” → „trzonu żuchwy, wyrostka kruczego łopatki, mostka i obojczyka” — reguła (b): przyczep do grzebienia łopatki podaje część opisów (inna szkoła, stare wyjaśnienie katedry), więc E była drugą obronną; wyrostek kruczy leży pod obojczykiem i jest jednoznacznie fałszywy; klucz c zgodny z [s.201] |
| ana-ner-038 | C. „m. zwieracz dolny gardła” → „m. rylcowo-gardłowy” — trzon utożsamia n. krtaniowy dolny z wstecznym, który oddaje gałęzie gardłowe [s.664] do mięśni gardła, więc zwieracz dolny był drugą obronną odpowiedzią; m. rylcowo-gardłowy unerwia n. IX (gałąź m. rylcowo-gardłowego) [s.661], opcja jednoznacznie fałszywa, trzon katedry bez zmian |
| ana-ner-066 | B „IX i X” → „V i X” — gałąź zatoki tętnicy szyjnej n. IX dochodzi do rozwidlenia t. szyjnej wspólnej w trójkącie, więc zestaw „IX i X” był drugą obronną; zamiana jednego nerwu na V daje zestaw jednoznacznie fałszywy [s.661], [s.655] |
| ana-obw-036 | C. m. ramienny → C. m. naramienny — reguła (b): m. ramienny „część również przez n. promieniowy” [s.216], więc przy trzonie „N. promieniowy unerwia” był drugą obronną odpowiedzią (obie ślepe rundy to wskazały); m. naramienny unerwia n. pachowy, opcja jednoznacznie fałszywa, klucz katedry B zostaje [s.585] |
| ana-obw-039 | C. jądro pośrednio boczne S2-S4 → C. róg przedni S2-S4 — reguła (b): według TA/Graya krzyżowy ośrodek przywspółczulny leży w bocznej istocie pośredniej S2–S4, więc opcja była obronna według innej szkoły (ślepa runda wybrała ją dwukrotnie); róg przedni zawiera komórki ruchowe mięśni szkieletowych i jest jednoznacznie fałszywy; klucz B zostaje spójnie z ana-oun-066 i ana-zal-057 [s.488] |
| ana-obw-042 | B. leży wokół trzewnych nieparzystych gałęzi aorty brzusznej → B. leży wokół tętnicy krezkowej dolnej — reguła (b): splot otacza pień trzewny i przedłuża się na t. krezkową górną [s.668], więc opcja była prawdziwa przy rozsądnym odczytaniu (obie ślepe rundy ją wybrały); wokół t. krezkowej dolnej leży splot krezkowy dolny ze splotu międzykrezkowego, opcja jednoznacznie fałszywa; klucz C zostaje [s.668] |
| ana-obw-043 | B. m. ramienny → B. m. naramienny — reguła (b): m. ramienny „część również przez n. promieniowy” [s.216], więc przy trzonie „N. promieniowy unerwia” był drugą obronną odpowiedzią (obie ślepe rundy); m. naramienny unerwia n. pachowy, opcja jednoznacznie fałszywa, klucz katedry A zostaje [s.585] |
| ana-obw-054 | B. znajduje się wokół gałęzi parzystych aorty brzusznej → B. znajduje się wokół gałęzi końcowych aorty brzusznej — reguła (b): splot trzewny tworzy sploty wtórne na gałęziach parzystych (nadnerczowy, nerkowy, jądrowy) [s.668], więc przy tym samym odczytaniu, które broni klucza (zasięg przez sploty wtórne), opcja była obronna; gałęzie końcowe aorty odchodzą na wysokości L4 i opcja jest jednoznacznie fałszywa; klucz D zostaje [s.395], [s.425] |
| ana-obw-098 | trzon „przez nerw pochodzący z korzenia:” → „przez nerw pochodzący głównie z korzenia:” — pytanie nierozstrzygalne przy dosłownym czytaniu: n. mięśniowo-skórny powstaje z C5–C7 [s.587], a zginający łokieć m. ramienno-promieniowy unerwia n. promieniowy z C5–Th1 [s.220, s.595], więc C7, C8 i Th1 byłyby równie prawdziwe jak C6; dopowiedzenie jednego słowa zostawia jedyny klucz C6; zmiana opcji D nie wystarczała |
| ana-oun-033 | B. „Podstawnej powierzchni półkul mózgu” → „Przedniej powierzchni półkul mózgu” — druga obronna (reguła b): zakręt przyhipokampowy przechodzi na powierzchnię dolną spoczywającą na namiocie móżdżku, więc „podstawna” broniła się przy rozsądnym odczytaniu; klucz „przyśrodkowa” zgodny ze szkołą katedry [s.539, s.534] |
| ana-oun-044 | C. „Th1–L2 (L3)” → „Th1–Th12” — druga obronna (reguła b): zakres Th1–L2 podaje część podręczników (inna szkoła), więc opcja była prawdziwa poza szkołą katedry; nowy koniec na Th12 jest fałszywy w każdej szkole [s.667] |
| ana-oun-054 | „kończy się w odcinku krzyżowo-guzicznym” → „kończy się w odcinku lędźwiowym” — reguła (b), opcja była obronna: worek kończy się w części krzyżowej, a nić opony twardej przyczepia się do kości guzicznej [s.567] |
| ana-oun-058 | „Przecięcie drogi rdzeniowo-wzgórzowej tylnej:” → „Przecięcie drogi rdzeniowo-wzgórzowej przedniej:” — reguła (c), zła nazwa struktury: drogi rdzeniowo-wzgórzowej tylnej nie ma, wyróżnia się boczną i przednią, a klucz (dotyk i ucisk) odpowiada przedniej [s.490] |
| ana-oun-099 | z trzonu usunięty dopisek „UWAGA!! (przeczytaj wyjaśnienie)” — ślad starej redakcji bazy, nie tekst katedry; odsyłał do wyjaśnienia, którego już nie ma |
| ana-oun-139 | B. Oliwki → B. Trójkąty nerwu podjęzykowego — druga obronna: repetytorium opisuje oliwkę na powierzchni brzusznej rdzenia przedłużonego, bocznie od piramidy, a trzon pyta w liczbie mnogiej o „struktury” brzusznej części; reguła (b), dystraktor zamieniony na twór grzbietowy rdzenia przedłużonego [s.504, s.506] |
| ana-oun-141 | „Z którą częścią mózgu utrzymują połączenia struktury układu limbicznego?” → „Z którą częścią mózgu utrzymują połączenia przez sklepienie struktury układu limbicznego?” — pytanie nierozstrzygalne: kora czołowa (i w wiedzy ogólnej też robak móżdżku) ma połączenia z układem limbicznym, a trzon nie wskazywał drogi; dopowiedzenie drogi z dowodu, opcje bez zmian [s.546] |
| ana-trz-001 | E. „Tylko dolne jest czynnościowe, górne i środkowe — anatomiczne” → „Tylko górne jest czynnościowe, dolne i środkowe — anatomiczne” — pierwotna E była prawdziwa w podziale zaliczającym górne zwężenie do anatomicznych (dwie obronne); zamiana dwóch słów czyni ją fałszywą w obu typowych podziałach, bo w żadnym z nich górne nie jest jedynym czynnościowym przy anatomicznym dolnym [s.280] |
| ana-trz-015 | B. „Rozścięgnu m. skośnego zewnętrznego brzucha” → „Otrzewnej ściennej” — opcja była prawdziwa w ujęciu Gray/TA (dwie obronne odpowiedzi); otrzewnej odpowiada osłonka pochwowa jądra, więc nowa opcja jest fałszywa w każdej szkole [s.333] |
| ana-trz-030 | C. „Po lewej stronie mostka w miejscu przyczepu V i VII chrząstki żebrowej” → „Po lewej stronie mostka w miejscu przyczepu III i IV chrząstki żebrowej” — pierwotna C odpowiadała klinicznemu punktowi trójdzielnej (druga obronna); zmiana poziomu czyni ją fałszywą w każdej szkole |
| ana-trz-039 | B. „Dzielą się na tętnice segmentowe” → „Dzielą się na tętnice oskrzelowe” — tętnice płucne dzielą się na płatowe i segmentowe, więc pierwotna opcja B była równie prawdziwa jak klucz (pytanie nierozstrzygalne); zmiana jednego słowa czyni dystraktor jednoznacznie fałszywym [s.421] |
| ana-trz-044 | B. „Żyłę główną górną” → „Żyłę nieparzystą” — źródło łączy ujścia obu żył głównych w tylno-górnym odcinku, więc pierwotna B była równie obronna; żyła nieparzysta uchodzi do żyły głównej górnej, nie do przedsionka, więc opcja jest jednoznacznie fałszywa [s.446] |
| ana-trz-055 | C. „Otacza całą nerkę” → „Otacza bezpośrednio miąższ nerki” — reguła (b): torebka tłuszczowa z całą nerką leży w worku powięzi nerkowej, więc opcja była równie obronna jak klucz (otwarcie worka ku dołowi to tylko inne odczytanie); nowa opcja jednoznacznie fałszywa, bo miąższ powleka torebka włóknista [s.316] |
| ana-trz-074 | E. „Do tyłu od spoidła przedniego warg sromowych” → „Do tyłu od ujścia pochwy” — reguła (b): stara opcja była dosłownie prawdziwa (ujście cewki leży w przedniej części przedsionka ku tyłowi od łechtaczki, więc i od spoidła przedniego), pytanie miało dwie obronne odpowiedzi; nowa opcja jednoznacznie fałszywa [s.347] |
| ana-trz-121 | E „Po stronie prawej kręgów L2, L3” → „Po stronie prawej kręgów Th11, Th12” — głowa, najniższa część trzustki, często sięga L2–L3, więc opcja była drugą obronną; Th11–Th12 jest jednoznacznie za wysoko wobec „przeważnie I i II kręgu lędźwiowego” [s.297] |
| ana-trz-127 | E „t. żołądkowe krótkie” → „t. trzustkowo-dwunastnicza górna” — tt. żołądkowe krótkie zaopatrują dno i górny odcinek krzywizny większej, więc opcja była drugą obronną (stare wyjaśnienie też ją uznawało); nowa opcja jednoznacznie fałszywa [s.425] |
| ana-trz-128 | E „jest unerwiona przez splot podbrzuszny” → „jest unerwiona przez splot krezkowy górny” — opcja była prawdziwa (splot podbrzuszny dolny daje sploty odbytnicze środkowy i dolny), pytanie miało dwie poprawne odpowiedzi [669] |
| ana-trz-133 | A „t. nerkowa prawa” → „t. krezkowa górna” — t. nerkowa (także prawa) jest gałęzią trzewną parzystą, więc pytanie miało dwie poprawne odpowiedzi [423] |
| ana-trz-145 | A „grzebień graniczny” → „mięśnie grzebieniaste” — grzebień graniczny to listewka na wewnętrznej powierzchni ściany tylno-bocznej, więc opcja była drugą obronną; mięśnie grzebieniaste wyściełają część przednio-dolną i uszko [s.376] |
| ana-trz-146 | B „t. nasieniowodową” → „t. nabrzuszną dolną” — t. nasieniowodu jest gałęzią trzewną t. biodrowej wewnętrznej, więc pytanie miało dwie poprawne odpowiedzi [430] |
| ana-trz-155 | D „obejmuje tylko jedno jądro” → „obejmuje także powrózek nasienny” — każde jądro ma własną osłonkę pochwową i jamę surowiczą, więc opcja była prawdziwa i pytanie miało dwie poprawne odpowiedzi [332] |
| ana-trz-165 | D „żyła główna górna” → „żyła ramienno-głowowa prawa” — obie żyły główne uchodzą do tylno-górnej zatoki żył głównych, więc opcja była drugą obronną; żyła ramienno-głowowa uchodzi do żyły głównej górnej [s.376, s.446] |
| ana-trz-172 | opcja D „kończy się w mięśniach brodawkowatych” → „kończy się w mięśniach grzebieniastych” — druga obronna odpowiedź: odnogi pęczka „kończą się w mięśniach brodawkowatych” [s.385] |
| ana-trz-173 | B. podosierdziowo → B. w jamie osierdzia — opcja była drugą obronną przy odczycie histologicznym (węzeł tuż pod nasierdziem, czyli blaszką trzewną osierdzia surowiczego); jama osierdzia leży poza ścianą serca, więc opcja jest jednoznacznie fałszywa [s.387] |
| ana-trz-182 | B. po boku z nerwem błędnym → B. po boku z nerwem przeponowym — opcja była drugą obronną, bo prawy n. błędny biegnie między tchawicą a żyłą nieparzystą [s.664]; n. przeponowy leży na m. pochyłym przednim i między opłucną a osierdziem, więc opcja jest jednoznacznie fałszywa [s.582] |
| ana-trz-205 | opcja E „kończyny górne, klatka piersiowa, głowa i szyja” → „kończyny dolne, klatka piersiowa, głowa i szyja” — błąd zapisu: opcja E była dosłownym duplikatem opcji D (K6); zmiana jednego słowa, opcja pozostaje fałszywa [s.446] |
| ana-trz-221 | A. „zastawkę mitralną i trójdzielną” → „zastawkę mitralną i aortalną” — reguła (b): przy klinicznym punkcie trójdzielnej (IV–V mż przy lewym brzegu mostka) zestaw był równie obronny jak klucz; aortalna ma punkt osłuchiwania po prawej stronie mostka, więc opcja jednoznacznie fałszywa [s.387, wiedza-ogólna] |
| ana-trz-221 | C. „zastawkę trójdzielną i pnia płucnego” → „zastawkę aortalną i pnia płucnego” — reguła (b): jak wyżej, trójdzielna przy lewym brzegu mostka czyniła zestaw obronnym w ujęciu klinicznym; po zamianie na aortalną opcja jednoznacznie fałszywa [s.387, wiedza-ogólna] |
| ana-trz-247 | C. „zwieracz pochwy” → „zwieracz zewnętrzny odbytu” — reguła (b): „zwieracz pochwy” to dawna nazwa m. opuszkowo-gąbczastego u kobiety, więc opcja była synonimem klucza (dwie obronne); zwieracz zewnętrzny odbytu obejmuje kanał odbytowy, nie przedsionek — jednoznacznie fałszywy [s.349, s.350] |
| ana-trz-252 | E „ogon wewnątrzotrzewnowo w więzadle żołądkowo-śledzionowym” → „ogon wewnątrzotrzewnowo w więzadle przeponowo-śledzionowym” — zła nazwa struktury czyniła klucz fałszywym: ogon trzustki dochodzi do śledziony w więzadle przeponowo-(śledzionowo-nerkowym), a nie żołądkowo-śledzionowym [s.282, wiedza-ogólna] |
| ana-trz-252 | B. „w całości wtórnie zaotrzewnowo” → „w całości wtórnie zaotrzewnowo, podobnie jak śledziona” — reguła (b): opcja była obronna przy dosłownym odczytaniu „trzustka położona jest zaotrzewnowo” [s.297], a klucz katedry (ogon wewnątrzotrzewnowo) ma oparcie tylko w wiedzy ogólnej; dopisek o śledzionie czyni opcję jednoznacznie fałszywą, bo śledziona zachowuje położenie wewnątrzotrzewnowe [s.282] |
| ana-trz-255 | A. „9 x 6 x 3 cm” → „12 x 6 x 3 cm” — reguła (a): żadna opcja nie odpowiadała typowym wymiarom nerki (10–12 × 5–6 × 3–4 cm); klucz miał zaniżoną długość, a opcja z 12 cm trafną długość, więc pytanie było nierozstrzygalne; jedna liczba w kluczu poprawiona do typowej [wiedza-ogólna] |
| ana-trz-266 | C. Krezki grzbietowej → C. Krezki jelita cienkiego — reguła b: sieć większa z więzadłem żołądkowo-okrężniczym wywodzi się z krezki grzbietowej żołądka, więc przy rozsądnym (rozwojowym) odczycie „jest częścią” opcja była drugą obronną; nowa opcja jednoznacznie fałszywa [s.282] |
| ana-trz-274 | A. Więzadle szerokim macicy → A. Więzadle odbytniczo-macicznym — reguła b: więzadło właściwe jajnika i krezka jajnika są częściami więzadła szerokiego, więc gałąź jajnikowa realnie biegnie też „w więzadle szerokim” (druga obronna); nowa opcja jednoznacznie fałszywa [s.343] |
| ana-trz-287 | C. Struny ścięgniste → C. Mięśnie grzebieniaste — reguła b: struny ścięgniste same przyczepiają się do płatków, więc przy rozsądnym odczycie „struktury mocujące” = to, co przyczepia się do płatka, opcja była drugą obronną; nowa opcja jednoznacznie fałszywa [s.377] |
| ana-trz-300 | A. Tętnica wątrobowa właściwa → A. Tętnica krezkowa górna — reguła b: przy rozsądnym szerokim odczycie „odgałęzień” (gałęzie pnia wraz z ich przedłużeniami) t. wątrobowa właściwa należy do pnia trzewnego i opcja zbiorcza była drugą obronną; nowa opcja jednoznacznie fałszywa [s.425] |
| ana-trz-301 | A. przykręgowej → A. mostkowej — przy dosłownym odczytaniu „najniżej” i numeracji z [s.315] (Th12 przy kręgosłupie) oraz w ujęciu radiologicznym (zachyłek tylny najniższy w pozycji stojącej) opcja przykręgowa jest obronna; klucz pachowa środkowa broni się w szkole klasycznej, więc minimalnie zmieniam dystraktor na jednoznacznie fałszywy (reguła b) [s.315] |
| ana-trz-301 | B. pachowej tylnej → B. przymostkowej — reguła b: według [s.315] granica opłucnej schodzi ku tyłowi (IX przestrzeń w linii pachowej → XI żebro w łopatkowej → XII kręg), więc przy tym samym rozsądnym odczycie „najniżej”, który usunął opcję przykręgową, linia pachowa tylna też była obronna; nowa opcja leży z przodu i jest jednoznacznie fałszywa [s.315] |
| ana-trz-305 | B. Pachowej przedniej → B. Mostkowej — reguła b: rzut szczeliny skośnej w liniach pachowych różni się między podręcznikami o jedną przestrzeń (4. przestrzeń / V żebro), więc linia pachowa przednia, sąsiednia do klucza, była obronna przy rozsądnym odczycie; nowa opcja jednoznacznie fałszywa [s.22] |
| ana-trz-309 | C. C4-C6 → C. C4-C7 — repetytorium (szkoła katedry) podaje IV–VII kręg szyjny; przy C4–C6 żadna opcja nie była zgodna z [s.301], a C3–C7 jako jedyna obejmowała cały zakres, więc pytanie miało dwie obronne odpowiedzi; minimalna zmiana opcji klucza czyni ją prawdziwą (reguła a), litera klucza bez zmian [s.301] |
| ana-trz-327 | C. posiada trzy naturalne zagięcia → C. posiada trzy naturalne zwężenia — liczba zagięć niepewna (klasycznie dwa: nerkowe i brzeżne; repetytorium opisuje tylko łukowate zagięcie w miednicy), więc klucz „wszystkie” był nieobronny; trzy zwężenia to pewny opis i klucz staje się jednoznaczny [s.323] |
| ana-trz-335 | C. posiada trzy naturalne zwężenia, z czego dwa anatomiczne i jedno czynnościowe → C. posiada dwa naturalne zwężenia, jedno anatomiczne i jedno czynnościowe — opcja była prawdziwa w powszechnym opisie (górne i środkowe anatomiczne, dolne czynnościowe), więc pytanie miało dwie odpowiedzi; liczba „dwa” jest jednoznacznie fałszywa [s.280] |
| ana-trz-345 | A. Pochwą a trzonem → A. Pęcherzem a trzonem — przy definicji „oś całej macicy względem osi pochwy” opcja z trzonem była obronna obok klucza; po zmianie odniesienia na pęcherz jest jednoznacznie fałszywa [s.343] |
| ana-trz-353 | B. Kąt między trzonem macicy a pochwą → B. Kąt między trzonem macicy a pęcherzem moczowym — przy definicji „oś całej macicy względem osi pochwy” opcja była obronna obok klucza; po zmianie odniesienia jest jednoznacznie fałszywa [s.343] |
| ana-tul-010 | B. „Łonowe dolne” → „Łonowo-udowe” — „łonowe dolne” (lig. pubicum inferius, TA) to synonim więzadła łonowego łukowatego, więc zestaw z górnym i dolnym był równie poprawny jak klucz; pytanie nierozstrzygalne [s.74] |
| ana-tul-033 | B. „łuk aorty” → „aorta wstępująca” — łuk aorty bywa opisywany do przodu od górnego odcinka przewodu piersiowego (druga obronna, pytanie nierozstrzygalne); aorta wstępująca leży w obrębie osierdzia i z przewodem nie sąsiaduje [s.387] |
| ana-tul-035 | trzon „Chłonka z górnych kwadrantów sutka odpływa do:” → „Część chłonki z górnych kwadrantów sutka omija niższe grupy pachowe i uchodzi bezpośrednio do:” — dopowiedzenie kontekstu (droga bezpośrednia), bez którego piersiowe i środkowe były równie obronne jak klucz; opcje bez zmian [s.470, s.468] |
| ana-tul-037 | D. „jest jednym z wymiarów płaszczyzny wchodu” → „jest jednym z wymiarów płaszczyzny wyjścia” — sprzężna przekątna jest wymieniona wśród wymiarów płaszczyzny wejścia, więc stara opcja była równie prawdziwa jak klucz (pytanie nierozstrzygalne) [s.76] |
| ana-tul-041 | E. nerw przeponowy → E. nerw przeponowy prawy — opcja bez strony była równie poprawna jak klucz, bo rozworem przełykowym przechodzi n. przeponowy lewy [s.186]; prawy oddaje gałązki przez otwór żyły głównej [s.187] |
| ana-tul-051 | E. na wysokości kąta mostka → E. na wysokości wcięcia szyjnego mostka — kąt mostka to poziom przyczepu żebra II, więc opcja była drugą obronną odpowiedzią; wcięcie szyjne leży na górnym brzegu rękojeści, wyżej (reguła b) [s.42], [s.43] |
| ana-tul-054 | E. IX, X, XI i XII → E. VIII, IX, X, XI i XII — żadna opcja nie podawała żeber rzekomych w zakresie źródła (VIII–XII, z wolnymi XI–XII jako podgrupą); minimalna poprawka jednej opcji, by klucz był prawdziwy (reguła a) [s.41] |
| ana-tul-065 | B. …pomiędzy tętnicami a żyłą główną górną → B. …pomiędzy żyłą główną górną a żyłą główną dolną — żyła główna górna współtworzy tylną ścianę zatoki, więc opcja była drugą obronną odpowiedzią; nowa nie zawiera pni tętniczych, za którymi leży zatoka (reguła b) [s.387] |
| ana-tul-072 | B. podnosi żebra → B. unosi swoją kopułę — przy oddychaniu żebrowym dolnym (mechanizm żebrowo-przeponowy) skurcz przepony współuczestniczy w ruchu żeber, więc opcja była drugą obronną; nowa przeczy wprost czynności z [s.187] (reguła b) |
| ana-tul-074 | B. zachyłka żebrowo-śródpiersiowego przedniego → B. zachyłka żebrowo-śródpiersiowego środkowego — przy wdechu płuco wchodzi też w zachyłek żebrowo-śródpiersiowy przedni, więc B była równie poprawna jak klucz [s.315] |
| ana-tul-074 | A. zachyłka śródpiersiowo-przeponowego → A. jamy osierdzia — przejście opłucnej śródpiersiowej w przeponową też tworzy zachyłek, a w zachyłki płuco przy wdechu wchodzi brzegami, więc opcja była drugą obronną (reguła b) [s.315] |
| ana-tul-075 | C. inna nazwa krezki płuca → C. inna nazwa korzenia płuca — wg [s.315] przejście opłucnej (klucz) „stanowi krezkę płuca”, więc opcja z krezką była równie poprawna (reguła b); korzeń to twory wnęki [s.309] |
| ana-tul-087 | opcja D „Żyły Eustachiusza” → „Żyły głównej dolnej” — żyła Eustachiusza nie istnieje (eponim zastawki ż. głównej dolnej), więc formalnie też „nie uchodzi” do przedsionka prawego i była drugą obronną odpowiedzią [376] |
| ana-zal-007 | E. „Nerw strzałkowy wspólny” → „Mięsień podkolanowy” — nerw strzałkowy wspólny leży w dole „powierzchownie i bocznie od n. piszczelowego”, więc był drugą obronną odpowiedzią na pytanie o cały dół; mięsień podkolanowy z dna dołu jest jednoznacznie głęboki [621][250] |
| ana-zal-013 | A. „Jednoosiowy” → „Jednoosiowy obrotowy” — samo „jednoosiowy” broniło się zdaniem o stawie „w zasadzie zawiasowym” z jedną osią, więc pytanie miało drugą obronną odpowiedź; całość nie jest stawem obrotowym, obrotowa jest tylko składowa promieniowo-łokciowa bliższa [63] |
| ana-zal-014 | A. „Staw kulisty” → „Staw kulisty panewkowy” — opcja ogólna była prawdziwa (staw kulisty wolny jest odmianą stawu kulistego), przez co zestaw „A i B” też był prawdziwy i pytanie miało dwie obronne odpowiedzi [30][63] |
| ana-zal-022 | B. „Żyła główna górna” → „Żyły ramienno-głowowe” — obie żyły główne uchodzą do tylno-górnego odcinka przedsionka, więc opcja była obronna; żyły ramienno-głowowe uchodzą do żyły głównej górnej [376][446] |
| ana-zal-022 | D. „Zatoka wieńcowa” → „Żyła sercowa wielka” — zatoka wieńcowa też uchodzi do prawego przedsionka w jego tylnej części, więc opcja była obronna; żyła sercowa wielka jest dopływem zatoki [376][386] |
| ana-zal-035 | E. „Nerw przeponowy” → „Tętnica kręgowa” — nerw przeponowy biegnie po przedniej powierzchni pochyłego przedniego, czyli w obrębie szczeliny przedniej, i bywa wymieniany jako jej zawartość, więc opcja była obronna [200][405] |
| ana-zal-043 | A. „w przejściu miednicy większej w mniejszą” → „w miejscu skrzyżowania z naczyniami jądrowymi lub jajnikowymi” — przejście miednicy większej w mniejszą to kresa graniczna, czyli ten sam punkt co klucz; nowa opcja wskazuje odcinek brzuszny [73][323] |
| ana-zal-043 | E. „na wysokości naczyń biodrowych” → „w odcinku śródściennym” — moczowód krzyżuje naczynia biodrowe na kresie granicznej, czyli w miejscu klucza; nowa opcja wskazuje koniec moczowodu w ścianie pęcherza [323] |
| ana-zal-057 | opcja E „na całej długości rdzenia” → „Th5-Th12” — według nowszej nomenklatury (Rexed/TA) nucleus intermediomedialis ciągnie się przez cały rdzeń, więc E była drugą obronną odpowiedzią obok klucza zgodnego ze szkołą katedry; Th5–Th12 leży w zasięgu jądra pośrednio-bocznego i jest jednoznacznie fałszywe [s.667] |
| ana-zal-062 | opcja B „oś czołowa i pionowa” → „oś czołowa i strzałkowa” — oś czołowa to synonim osi poprzecznej (poziomej), więc pierwotna opcja opisywała płaszczyznę czołową i była drugą poprawną odpowiedzią [s.25, s.91] |
| ana-zal-077 | trzon „Ograniczeniem trójkąta podżuchwowego nie jest:” → „Ograniczeniem trójkąta podżuchwowego (boki i dno) nie jest:” — przy odczytaniu „ograniczenie = bok” mięsień żuchwowo-gnykowy (dno) też „nie jest ograniczeniem”, a wszystkie trzy boki są już w innych opcjach, więc bez dopowiedzenia pytanie miało dwie obronne odpowiedzi [s.203, s.271] |
| ana-zal-077 | opcja A „mięsień bródkowo-gnykowy” → „mięsień żuchwowo-gnykowy” — bródkowo-gnykowy leży nad mięśniem żuchwowo-gnykowym i nie ogranicza trójkąta, więc był drugą poprawną odpowiedzią obok bródkowo-językowego; żuchwowo-gnykowy tworzy dno trójkąta [s.203, s.271] |
| ana-zal-078 | opcja B „żyła piszczelowa” → „żyła piszczelowa przednia”; opcja C „tętnica piszczelowa” → „tętnica piszczelowa przednia” — kanałem biegną naczynia piszczelowe tylne, więc bez przymiotnika B, C, D i E były równie prawdziwe jak klucz (pytanie nierozstrzygalne); dodanie jednego słowa czyni je jednoznacznie fałszywymi [s.252, s.436] |
| ana-zal-087 | opcja C „zrasta się z pajęczynówką” → „zrasta się z oponą miękką” — [s.571] wprost opisuje zrost opony twardej z pajęczynówką luźną warstwą komórek, więc C była drugą obronną odpowiedzią; opona miękka jest oddzielona od twardej pajęczynówką [s.571, s.574] |
| ana-zal-158 | trzon „według podziału klinicznego (na górne i dolne)” → „według podziału na górne i dolne” — etykieta „kliniczny” wskazuje na podział trójdzielny (przednie, środkowe, tylne), w którym serce leży w środkowym, więc stoi w sprzeczności z nawiasem i daje drugą obronną odpowiedź; usunięte jedno słowo, klucz bez zmian [315] |
| ana-zal-176 | trzon „Do tyłu od więzadła obłego wątroby (w stosunku do bruzdy) leży płat:” → „Na prawo od więzadła obłego wątroby (w stosunku do bruzdy) leży płat:” — kierunek „do tyłu” nie wskazywał jednoznacznie żadnej opcji (ku tyłowi od więzadła obłego leży więzadło żylne, ku tyłowi od wrót płat ogoniasty); decyzja koordynatora ana-zal-176, klucz bez zmian [295] |
| ana-zal-176 | opcja B „prawy” → „trójkątny” — po zmianie kierunku w trzonie płat prawy stał się obronny (leży na prawo od więzadła obłego i od więzadła sierpowatego, w którego brzegu biegnie więzadło obłe); zamiana na nieistniejący płat, mylony z więzadłami trójkątnymi [293, 295] |
| ana-zal-184 | opcja A „stawem kulistym wolnym (panewkowym)” → „stawem kulistym wolnym” — w mianownictwie katedry staw kulisty panewkowy (art. cotylica) to osobny typ, przeciwstawny kulistemu wolnemu (staw biodrowy), więc dopisek czynił opcję-klucz wewnętrznie sprzeczną; klucz bez zmian [30] |
| ana-zal-185 | opcja C „3” → „6” — źródło dopuszcza opis trójneuronowy, więc „3” było drugą poprawną odpowiedzią; minimalna zmiana dystraktora na jednoznacznie fałszywy [552] |
| ana-zal-196 | opcja D „Ręka błogosławiąca — nerw łokciowy; ręka małpia — nerw pośrodkowy” → „Ręka błogosławiąca — nerw łokciowy; ręka małpia — nerw łokciowy” — według części szkół ręka błogosławiąca (ułożenie spoczynkowe) bywa łączona z nerwem łokciowym, więc D była drugą obronną; zmiana tylko członu „ręka małpia” czyni ją jednoznacznie fałszywą (kłąb kciuka zaopatruje nerw pośrodkowy), a zestaw nie dubluje opcji B [s.592] |
| ana-zal-224 | opcja A „…ograniczony liniami środkowo-obojczykowymi i płaszczyzną podżebrową oraz nadkolcową” → „…ograniczony liniami środkowo-obojczykowymi i płaszczyzną podżebrową” — płaszczyzna przez grzebienie biodrowe (nadkolcowa) ogranicza od dołu śródbrzusze, nie okolicę nadpępkową; klucz w starym brzmieniu fałszywy [23] |
| ana-zal-230 | opcja D „…podżuchwowa przy I zębie trzonowym; podżuchwowa pod językiem” → „…podżuchwowa przy I zębie trzonowym; podjęzykowa pod językiem” — błąd zapisu (reguła c): ta sama ślinianka podana dwa razy z różnymi ujściami, opcja wewnętrznie sprzeczna i bez trzeciej ślinianki [s.269] |
| ana-zal-237 | opcja A „(oraz częściowo zwieracz górny gardła)” → „(oraz częściowo zwieracz środkowy gardła)” — opcja klucza zawierała błąd rzeczowy: dno trójkąta podżuchwowego uzupełnia zwieracz środkowy, nie górny (reguła a, minimalna poprawka opcji klucza; litera klucza bez zmian) |
| ana-zal-249 | opcja D „przy krzywiźnie miedniczej” → „przy krzywiźnie brzusznej” — w ujęciu dwóch krzywizn (brzusznej i miednicznej) krzywizna miednicza jest drugim zagięciem, więc opcja była druga obronna; krzywizna brzuszna jest fałszywa w obu ujęciach (w części brzusznej, powyżej kresy granicznej) [s.323] |
| ana-zal-262 | opcja B „dzieli się na przednie i tylne” → „dzieli się na prawe i lewe” — w klasycznym podziale (śródpiersie przednie i tylne) opcja była druga obronna; podział na prawe i lewe jest fałszywy w każdym ujęciu [s.315] |
| ana-zal-262 | opcja D „ograniczone jest od boku przez płuca” → „ograniczone jest od boku przez żebra” — płuca w workach opłucnej leżą bezpośrednio bocznie od śródpiersia i granica „płuca” bywa akceptowana (ślepe rozwiązanie recenzji), więc opcja była druga obronna; żebra są fałszywe w każdym ujęciu [s.315] |
| ana-zal-270 | opcja B „dolne” → „boczne” — dwie opcje równie poprawne: cewka żeńska ma zwieracz górny (wewnętrzny, gładki) i dolny (zewnętrzny, prążkowany w części przeponowej); słabszy dystraktor przerobiony jednym słowem na jednoznacznie fałszywy [s.346], [s.324] |
| ana-zal-270 | opcja D „poprzeczne” → „skośne” — zwieracz cewki w części przeponowej jest poprzecznie prążkowany, więc „poprzeczne” dało się bronić jako druga odpowiedź; „skośne” jest fałszywe w każdym odczytaniu [s.346] |
| ana-zal-271 | opcja D „powoduje upośledzenie czucia dotyku i ucisku” → „powoduje upośledzenie czucia ułożenia” — droga rdzeniowo-wzgórzowa przednia przewodzi dotyk i ucisk, więc opcja była druga obronna; czucie ułożenia prowadzą sznury tylne [s.490] |
| ana-zal-273 | opcja A „żyła nieparzysta” → „żyła główna dolna” — w części opisów, także w starym wyjaśnieniu, żyła nieparzysta często przechodzi rozworem aortowym, więc opcja była druga obronna; żyła główna dolna ma własny otwór w środku ścięgnistym [s.187] |
| ana-zal-277 | opcja A „jest unerwiona wydzielniczo przez nerw uszno-skroniowy” → „jest unerwiona wydzielniczo przez strunę bębenkową” — nerw uszno-skroniowy prowadzi włókna, które „unerwiają śliniankę przyuszną”, więc opcja była dosłownie prawdziwa; struna bębenkowa zaopatruje podżuchwową i podjęzykową [s.656, s.658] |
| ana-zal-278 | opcja D „aortą” → „n. podżebrowym” — w części opisów żyła nieparzysta przechodzi rozworem aortowym razem z aortą, więc opcja była druga obronna; nerw podżebrowy przechodzi pod więzadłem łukowatym bocznym [s.186] |
| ana-zal-284 | opcja C „unaczyniają opłucną trzewną” → „unaczyniają opłucną ścienną” — opłucna trzewna bywa opisywana jako unaczyniona częściowo przez tętnice płucne, więc opcja była druga obronna według innej szkoły; opłucna ścienna ma unaczynienie z tętnic ściany klatki [wiedza ogólna] |
| ana-zal-290 | opcja E „torebka włóknista nerki” → „błona surowicza nerki” — błona podwłóknista jest warstwą torebki włóknistej, więc zdanie o torebce włóknistej przylegającej bezpośrednio do nerki było także prawdziwe (druga obronna w ślepym rozwiązaniu całości); nerka położona zewnątrzotrzewnowo nie ma błony surowiczej [s.316] |
| ana-zal-303 | opcja B (klucz) „dolno-boczne” → „tylno-boczne” — granicę dolną tworzy brzusiec górny m. łopatkowo-gnykowego, a m. mostkowo-obojczykowo-sutkowy przednim brzegiem zamyka trójkąt od tyłu i z boku; przy „dolno-boczne” obronna była opcja „brak prawidłowej odpowiedzi” [s.203] |

## Aneks B — lista do recenzji klinicznej / katedralnej

| ID | co sprawdzić |
|---|---|
| ana-cza-009 | udział wyrostka oczodołowego w ścianie przedniej to wiedza ogólna (część opisów przypisuje go ścianie górnej); klucz „A i C” zostaje |
| ana-cza-031 | opcja „ciało rzęskowe” częściowo obronna; klucz „tęczówka” zostaje |
| ana-cza-035 | część łuskowa (opcja C) ma częściowe oparcie w [s.699]; klucz „bębenkowa” jako odpowiedź najlepsza, część bębenkowa obejmuje otwór od przodu, dołu i tyłu (wiedza ogólna) |
| ana-cza-040 | klucz oparty na wiedzy ogólnej — repetytorium nie podaje, która chrząstka tworzy próg |
| ana-cza-048 | druga część klucza (przewód słuchowy zewnętrzny) oparta na wiedzy ogólnej — repetytorium podaje tylko gałąź żuchwy i wyrostek sutkowy |
| ana-cza-064 | w części ujęć współczesnych chrząstka boczna nosa jest częścią chrząstki przegrody; klucz zgodny z klasyczną szkołą polską |
| ana-cza-068 | zmiana opcji C (nerw szczękowy → okoruchowy); alternatywnie katedra może uznać C i E za poprawne lub przyjąć ujęcie, że w szczelinie biegnie już n. podoczodołowy |
| ana-cza-298 | druga część klucza (dół podskroniowy) z wiedzy ogólnej; repetytorium wymienia tylko dół skrzydłowo-podniebienny |
| ana-cza-299 | klucz oparty na wiedzy ogólnej — repetytorium nie opisuje ściany przyśrodkowej dołu zażuchwowego |
| ana-jam-004 | zmienione opcje A (zazwojowe → przedzwojowe) i B (nerw pośredni → nerw skalisty większy); klucz a bez zmian |
| ana-jam-006 | zmieniona opcja B; opcja E — fałsz opiera się na wiedzy ogólnej o podziale gruczołu na część powierzchowną i głęboką |
| ana-jam-007 | opcja C — przy luźnym czytaniu („dół zażuchwowy nad kątem żuchwy”) bliska prawdy; fałsz opiera się na wiedzy ogólnej o zasięgu gruczołu |
| ana-jam-010 | klucz (czuciowe unerwienie gruczołu przez n. uszno-skroniowy) poparty wiedzą ogólną; repetytorium potwierdza jedynie przebieg włókien wydzielniczych |
| ana-jam-014 | nerw X też ma udział w tylnej 1/3 [s.271]; klucz IX jako nerw główny broni się [s.660] |
| ana-jam-015 | nerw X też ma udział w tylnej 1/3 [s.271]; klucz IX jako nerw główny broni się [s.661] |
| ana-jam-022 | klucz i komentarze oparte na wiedzy ogólnej — repetytorium nie wymienia zębów sąsiadujących z zatoką |
| ana-jam-023 | granice przestrzeni przygardłowej poza repetytorium; opis z wiedzy ogólnej |
| ana-jam-025 | zmiana opcji E; do potwierdzenia, czy katedra uznawała „gałęzie zębodołowe górne” za zestaw niepełny |
| ana-jam-027 | zmiana opcji C; repetytorium nie wymienia wprost tętnic ślinianki podjęzykowej, decyzja oparta na wiedzy ogólnej (t. podbródkowa) |
| ana-jam-028 | przy szerokim czytaniu „czuciowe” (ze smakiem) zestaw z VII byłby niepełny, ale nie fałszywy |
| ana-kon-001 | rozbieżność szkół co do ujścia żyły odłokciowej (ż. ramienna vs ż. pachowa) |
| ana-kon-014 | zmiana opcji B — do potwierdzenia, czy katedra uznawała „tętnicę piszczelową” bez przymiotnika za fałsz |
| ana-kon-021 | klucz oparty na wiedzy ogólnej; w części opisów t. główna kciuka bywa podawana jako gałąź z początku łuku głębokiego |
| ana-kon-026 | opcja B z nieistniejącą nazwą struktury; klucz zależy od tego, że nerwu piszczelowego nie ma wśród opcji |
| ana-kon-027 | zmiana opcji B — katedra mogła traktować przywodziciel wielki jako dystraktor; w Bochenku zaczyna się on też na guzie kulszowym |
| ana-kon-033 | zmiana opcji D (A i B → A i C) — do potwierdzenia, czy katedra akceptuje; udział stawu ramienno-promieniowego z wiedzy ogólnej i z „ruchów obrotowych” [s.63], repetytorium [s.69] wymienia tylko oba stawy promieniowo-łokciowe (spór-klucza: niska) |
| ana-kon-057 | podział wewnątrz-/zewnątrzstawowy nie występuje wprost w repetytorium; klucz oparty na wiedzy ogólnej |
| ana-kon-065 | początek ż. odpiszczelowej (treść klucza) to wiedza ogólna — repetytorium opisuje tylko ujście |
| ana-kon-070 | dwie zmiany treści w jednym pytaniu (b nazwa, c dystraktor) — do akceptacji katedry |
| ana-kon-089 | przebieg na łydce i stosunek do powięzi tylko z wiedzy ogólnej; opcja E częściowo prawdziwa dla górnej części łydki |
| ana-kon-121 | opcja B — półbłoniasty i półścięgnisty mają wspólne miejsce początku (guz kulszowy); fałsz opiera się na rozróżnieniu wspólnej głowy (wiedza ogólna) |
| ana-kon-126 | proporcje przy kluczu tylko z wiedzy ogólnej; repetytorium podaje jedynie, że panewkę tworzą wszystkie trzy kości |
| ana-kon-142 | numeracja warstw I–IV z wiedzy ogólnej (klasyczny podział czterowarstwowy); klucz zgodny z położeniem zginacza powierzchownego [s.218] |
| ana-kon-143 | skład sklepienia stawu ramiennego tylko z wiedzy ogólnej |
| ana-kon-144 | ujście żyły odłokciowej różni się między szkołami (ramienna vs pachowa); klucz zgodny z repetytorium |
| ana-mie-011 | klucz (część zewnętrzna m. tarczowo-nalewkowego) oparty na wiedzy ogólnej; tekst nie opisuje podziału mięśnia |
| ana-mie-019 | klucz (część wewnętrzna) oparty na wiedzy ogólnej; tekst nie opisuje podziału m. tarczowo-nalewkowego |
| ana-mie-028 | klucz (ciało tłuszczowe między blaszkami) oparty na wiedzy ogólnej |
| ana-nac-004 | opcja z t. podobojczykową bywa w innych opracowaniach wariantem częstym — klucz zgodny z s.405 i s.408 |
| ana-nac-007 | klucz oparty na wiedzy ogólnej — repetytorium nie opisuje żyły kątowej |
| ana-nac-020 | udział t. twarzowej (t. wargowa górna) w unaczynieniu przedniej części przegrody — opcja z twarzową i szczękową ma częściowe oparcie |
| ana-nac-023 | klucz oparty na wiedzy ogólnej (trójkąt podbródkowy nieopisany w repetytorium) |
| ana-nac-026 | zdanie I opiera się na wiedzy ogólnej; zdania III i V dotyczą szczelin, a nie samego trójkąta |
| ana-nac-030 | „od przodu” dla trójkąta t. szyjnej to raczej bok górny/przednio-górny — klucz broni się jako jedyny, opis kierunków z wiedzy ogólnej |
| ana-nac-031 | repetytorium podaje granicę podstawy czaszki, nie wprost granicę głowy i szyi; klucz z wiedzy ogólnej |
| ana-nac-034 | klucz oparty na wiedzy ogólnej (repetytorium nie opisuje unaczynienia przytarczyc); przytarczyce górne bywają zaopatrywane też z t. tarczowej górnej |
| ana-nac-040 | klucz oparty na wiedzy ogólnej; uzasadnienie kolejności z przyczepów (s.174, s.200) |
| ana-nac-041 | klucz (pień chłonny podobojczykowy w szczelinie przedniej) z wiedzy ogólnej; repetytorium wymienia w szczelinie tylko żyłę [s.200] |
| ana-nac-042 | udział ż. zażuchwowej w powstaniu ż. szyjnej zewnętrznej tylko z wiedzy ogólnej; klucz „wszystkie” zależy od uznania wszystkich trzech żył za źródła. |
| ana-nac-048 | tylna granica (powięź przedkręgowa) wyłącznie z wiedzy ogólnej; część opisów podaje tu także pochewkę naczyń szyjnych. |
| ana-nac-064 | granice przestrzeni przygardłowej wyłącznie z wiedzy ogólnej (repetytorium nie opisuje ich wprost). |
| ana-nac-076 | klucz wyłącznie z wiedzy ogólnej; w części opisów przepona rylcowa dzieli przestrzeń przygardłową na część przednią i tylną. |
| ana-nac-078 | klucz wyłącznie z wiedzy ogólnej; opcja o połączeniu splotu z ż. szyjną zewnętrzną jest pośrednio prawdziwa (przez ż. zażuchwową) — spór-klucza: [siła: niska] klucz jako opis bezpośredni broni się. |
| ana-nac-080 | nieostry trzon i ogólnikowy klucz „w przestrzeni szyi”; klucz broni się jako jedyny niesprzeczny z położeniem pnia; potwierdzić zmianę D z katedrą |
| ana-nac-083 | żyła szyjna zewnętrzna w składzie trójkąta tylko z wiedzy ogólnej; opcja E (sama żyła) jest trafna, lecz niepełna |
| ana-nac-090 | klucz (szew gardłowy) oparty na wiedzy ogólnej; repetytorium nie opisuje szwu gardłowego |
| ana-nac-098 | klucz oparty na wiedzy ogólnej; repetytorium nie opisuje żyły głębokiej twarzy |
| ana-nac-100 | przypisanie stron (przyśrodkowo / bocznie / od góry) tylko z wiedzy ogólnej, zgodne ze starym wyjaśnieniem katedry |
| ana-nac-103 | „najsilniejsza” tylko z wiedzy ogólnej; repetytorium nie porównuje kalibrów gałęzi |
| ana-nac-104 | zmiana opcji A (twarzowa → szczękowa); potwierdzić, że ta wersja odpowiada intencji katedry |
| ana-nac-110 | potwierdzić z katedrą zmianę opcji E (grzebień → wyrostek kruczy) |
| ana-nac-112 | opcja C („gałąź tętnicy kręgowej”) może być broniona szerokim odczytaniem układu kręgowo-podstawnego |
| ana-ner-003 | lokalizacja z klucza oparta na wiedzy ogólnej — repetytorium [637] umieszcza zwoje n. VIII ogólnie „w błędniku”, a przewód słuchowy wewnętrzny zalicza do ucha wewnętrznego [708] |
| ana-ner-008 | opcja E — część opisów nazywa n. skrzydłowy przyśrodkowy nerwem ruchowym; klucz „gałąź n. żuchwowego” jednoznaczny |
| ana-ner-012 | trzeci element klucza („korzeń współczulny ze splotu szyjno-tętniczego wewnętrznego”) — w ujęciu klasycznym korzeń współczulny zwoju usznego pochodzi ze splotu t. oponowej środkowej (element opcji E); włókna ze splotu szyjno-tętniczego wewnętrznego dochodzą przez splot bębenkowy [661]. Klucz rozstrzyga para V3 + n. IX, jedyna w opcji C |
| ana-ner-013 | składnik „gałąź łącząca z n. twarzowego” oparty na wiedzy ogólnej; repetytorium wymienia tylko n. bębenkowy i nn. szyjno-bębenkowe |
| ana-ner-017 | opcja „N. VII” ma częściowe oparcie w [657]; klucz V2 zgodny z ujęciem klasycznym |
| ana-ner-022 | opcja „N. VII” ma częściowe oparcie w [657]; klucz V2 zgodny z ujęciem klasycznym |
| ana-ner-028 | zmieniony klucz d → a; katedra mogła traktować n. VII w otworze jako „nerw mieszany ze wszystkimi rodzajami włókien”. Alternatywa: przepisanie opcji na „ruchowe i czuciowe” |
| ana-ner-038 | zmieniona opcja C (zwieracz dolny gardła → rylcowo-gardłowy) — do potwierdzenia z katedrą |
| ana-ner-066 | repetytorium wymienia zawartość nerwową trójkąta tylko ogólnie („i nerwy”); obecność n. XII z wiedzy ogólnej; zmieniona opcja B do akceptacji katedry |
| ana-ner-067 | sporny zestaw „mieszany i przywspółczulny” — zależy od przyjęcia, czy włókna „pasażerskie” zmieniają klasyfikację nerwu |
| ana-ner-070 | zmiana klucza katedry a → c (wiedza-ogólna); opcja „oddaje nerw krtaniowy wsteczny” — [664] zalicza n. wsteczny do gałęzi odcinka szyjnego; przy sporze rozważyć „w obrębie szyi oddaje nerw krtaniowy wsteczny” → treść jednoznacznie fałszywa |
| ana-ner-075 | zmiana klucza katedry e → a; [s.664] umieszcza skrzyżowanie t. podobojczykowej prawej po wejściu n. X przez otwór górny klatki, więc rozstrzyga wiedza ogólna o pętli prawego nerwu u nasady szyi |
| ana-obw-035 | opcja z n. krtaniowym wstecznym ma częściowe oparcie |
| ana-obw-039 | rozbieżność szkół co do nazwy krzyżowego jądra przywspółczulnego |
| ana-obw-042 | klucz cząstkowy („powstaje z” bez „również”); trzonu i klucza nie ruszano, bo po zmianie opcji pytanie jest rozstrzygalne |
| ana-obw-055 | skład pni splotu ramiennego to wiedza ogólna |
| ana-obw-057 | chód koguci to obraz kliniczny spoza repetytorium (wiedza ogólna) |
| ana-obw-058 | podział na część powierzchowną i głęboką nie występuje w repetytorium; klucz oparty na wiedzy ogólnej |
| ana-obw-077 | obecność włókien trzewnoczuciowych w gałęziach szarych sporna; klucz jedyny z włóknami zazwojowymi, więc się broni |
| ana-obw-082 | repetytorium nie opisuje mięśnia przewodnika n. dodatkowego; klucz oparty na wiedzy ogólnej |
| ana-obw-084 | opcja „gałąź nerwu podkolanowego” przy dawnym mianownictwie (n. podkolanowy boczny) bywa trafna; sprawdzić, czy katedra używa tej nazwy |
| ana-obw-095 | skład segmentowy pni nie występuje w repetytorium; klucz oparty na wiedzy ogólnej |
| ana-obw-097 | obrazy kliniczne ręki nie występują w repetytorium; klucz oparty na wiedzy ogólnej |
| ana-obw-098 | klucz oparty na miotomach (wiedza ogólna); n. mięśniowo-skórny zawiera też włókna C7, więc pytanie wymaga konwencji „segment dominujący” |
| ana-obw-102 | obrazy kliniczne ręki nie występują w repetytorium; klucz oparty na wiedzy ogólnej |
| ana-obw-105 | obraz chodu nie występuje w repetytorium; klucz oparty na wiedzy ogólnej |
| ana-oun-021 | opcja „zrasta się z oponą pajęczą” — częściowe oparcie w [571]; klucz (dwie blaszki) jednoznacznie prawdziwy |
| ana-oun-040 | słupy sklepienia w ścianie przedniej — repetytorium wymienia tylko blaszkę krańcową i spoidło przednie |
| ana-oun-043 | opcja „zrasta się z oponą pajęczą” — częściowe oparcie w [571]; klucz (dwie blaszki) jednoznacznie prawdziwy |
| ana-oun-050 | klucz (dwuneuronowa) oparty na wiedzy ogólnej — repetytorium nie podaje liczby neuronów dróg rdzeniowo-móżdżkowych |
| ana-oun-052 | klucz na wiedzy ogólnej — repetytorium wymienia tylko pięć pęcherzyków wtórnych |
| ana-oun-058 | zmieniona nazwa drogi w trzonie (tylnej → przedniej); gdyby autorowi chodziło o drogi sznurów tylnych, kluczem byłoby czucie ułożenia — do potwierdzenia przez katedrę |
| ana-oun-061 | klucz na wiedzy ogólnej — repetytorium wymienia tylko pęcherzyki wtórne |
| ana-oun-063 | klucz na wiedzy ogólnej — repetytorium nie podaje wprost ujścia zatoki strzałkowej dolnej |
| ana-oun-065 | klucz (nieskrzyżowana) na wiedzy ogólnej — repetytorium nie opisuje skrzyżowań dróg rdzeniowo-móżdżkowych |
| ana-oun-066 | rozbieżność szkół — w części ujęć jądro pośrednio-przyśrodkowe (trzewno-czuciowe) występuje w całej długości rdzenia, a krzyżowe neurony przywspółczulne S2–S4 leżą w istocie pośredniej bocznej; klucz zgodny z tradycją katedry, wśród opcji brak zakresu „cały rdzeń” |
| ana-oun-079 | zmiana klucza c → a na podstawie rozróżnienia upośledzenie/zanik — do potwierdzenia przez katedrę (opcja C bywa uznawana w ujęciu uproszczonym) |
| ana-oun-098 | udział niskowzgórza w dnie komory III (dopisek w opcji klucza) |
| ana-oun-099 | sporny klucz (strop vs ściana tylna); dopisek w trzonie „UWAGA!! (przeczytaj wyjaśnienie)” to nie tekst katedry, tylko ślad starej redakcji — propozycja usunięcia osobnym UPDATE (bloki go nie wyjaśniają) |
| ana-oun-107 | poziom jąder III/IV tylko z wiedzy ogólnej |
| ana-oun-111 | somatotopia z wiedzy ogólnej przy kluczu |
| ana-oun-121 | klucz potwierdzony tylko wiedzą ogólną (repetytorium nie opisuje drogi interoceptywnej) |
| ana-oun-126 | somatotopia z wiedzy ogólnej przy kluczu |
| ana-oun-137 | komentarz do opcji ze spoidłem szarym przednim opiera się na wiedzy ogólnej |
| ana-oun-150 | komentarze do pęczka przegrodowo-brzeżnego i międzypęczkowego z wiedzy ogólnej |
| ana-oun-152 | komentarze „Trafne” do istoty czarnej i jądra brzusznego przedniego wzgórza z wiedzy ogólnej |
| ana-oun-163 | repetytorium podaje wstęgę boczną jako dochodzącą do wzgórka dolnego „przede wszystkim”; część włókien może biec dalej do ciała kolankowatego przyśrodkowego (nie do torebki) |
| ana-oun-164 | sporny zakres proprioreceptorów (narządy ruchu vs także naczynia i trzewia) — klucz utrzymany |
| ana-trz-001 | klasyfikacja anatomiczne/czynnościowe nie ma pokrycia w repetytorium (tylko lokalizacje zwężeń) |
| ana-trz-003 | opcja A — część opracowań (Gray) umieszcza początek łuku na wysokości kąta mostka; klucz zgodny ze szkołą polską i precyzyjniejszy |
| ana-trz-006 | opcja E częściowo prawdziwa (przyczep płatka przegrodowego); klucz broni się jako definicja — element szkieletu serca |
| ana-trz-008 | Z4 rozważony — górny koniec więzadła może obejmować krótki przewód wątrobowy wspólny (Gray); klucz dosłownie zgodny z [s.282], opcja z przewodem wątrobowym słabo obronna, treści nie zmieniano |
| ana-trz-009 | klucz oparty na wiedzy ogólnej |
| ana-trz-015 | zmiana opcji B przy rozbieżności szkół (Gray/TA: powięź nasienna zewnętrzna z rozcięgna m. skośnego zewnętrznego); po zmianie w ujęciu Gray/TA żadna opcja nie jest trafna — do decyzji, czy katedra przyjmuje klucz E |
| ana-trz-029 | liczby rytmu tylko z wiedzy ogólnej |
| ana-trz-030 | punkt osłuchiwania tylko z wiedzy ogólnej; zmiana opcji C (rozbieżność szkół: klinicznie dolny lewy brzeg mostka) |
| ana-trz-033 | klucz z wiedzy ogólnej; płat ogoniasty bywa opisywany jako ograniczenie górnej części ściany tylnej przedsionka torby — opcja A ma słabe oparcie |
| ana-trz-036 | opcja E ma oparcie (miedniczka leży przyśrodkowo względem kielichów i wystaje z wnęki) — spór klucza o sile średniej; klucz broni się kolejnością przód–tył, bez zmiany treści |
| ana-trz-039 | zmiana opcji B; opcja C — część opracowań podaje udział tętnic płucnych w unaczynieniu opłucnej trzewnej |
| ana-trz-040 | klucz z wiedzy ogólnej |
| ana-trz-043 | definicja trójkąta grasiczego z wiedzy ogólnej |
| ana-trz-048 | opcja C — nazwa „część pęcherzowa” bywa używana opisowo dla odcinka śródściennego; jeśli katedra uznaje ją za synonim, pytanie ma dwie odpowiedzi |
| ana-trz-049 | klucz oparty na wiedzy ogólnej |
| ana-trz-050 | klucz oparty na wiedzy ogólnej |
| ana-trz-053 | klucz oparty na wiedzy ogólnej (kolejność pionowa we wnęce lewej) |
| ana-trz-057 | klucz oparty na wiedzy ogólnej; repetytorium nie opisuje trójkątów grasiczego i osierdziowego |
| ana-trz-060 | klucz oparty na wiedzy ogólnej |
| ana-trz-064 | klucz oparty na wiedzy ogólnej |
| ana-trz-086 | numeracja zgięć z wiedzy ogólnej |
| ana-trz-088 | klucz oparty na wiedzy ogólnej (pochodzenie tt. żołądkowych krótkich) |
| ana-trz-093 | klucz oparty na wiedzy ogólnej |
| ana-trz-110 | klucz oparty na wiedzy ogólnej; repetytorium nie opisuje trójkątów grasiczego i osierdziowego |
| ana-trz-121 | zmieniona opcja E (L2, L3 → Th11, Th12) |
| ana-trz-123 | o odrzuceniu powięzi nerkowej przesądza wiedza-ogólna (otwarcie worka), repetytorium podaje tylko „worek powięziowy” |
| ana-trz-127 | zmieniona opcja E (tt. żołądkowe krótkie → t. trzustkowo-dwunastnicza górna) |
| ana-trz-128 | zmieniona opcja E (splot podbrzuszny → splot krezkowy górny) |
| ana-trz-133 | zmieniona opcja A (t. nerkowa prawa → t. krezkowa górna) |
| ana-trz-136 | dokładne położenie pnia (część błoniasta vs górny brzeg części mięśniowej) |
| ana-trz-137 | klucz oparty na wiedzy ogólnej (unaczynienie węzła wariantowe) |
| ana-trz-141 | węzeł zatokowo-przedsionkowy leży na przednim brzegu ujścia ż. głównej górnej — opcja częściowo bliska ścianie przedniej; klucz (mięśnie grzebieniaste) pewniejszy |
| ana-trz-145 | zmieniona opcja A (grzebień graniczny → mięśnie grzebieniaste) |
| ana-trz-146 | zmieniona opcja B (t. nasieniowodowa → t. nabrzuszna dolna) |
| ana-trz-147 | numeracja zgięć moczowodu spoza repetytorium; spójna z kluczem ana-trz-156 |
| ana-trz-150 | zakres styku (2.–4.) oparty na wiedzy ogólnej |
| ana-trz-155 | zmieniona opcja D (tylko jedno jądro → także powrózek nasienny) |
| ana-trz-156 | numeracja zgięć moczowodu spoza repetytorium; spójna z kluczem ana-trz-147 |
| ana-trz-160 | t. piersiowa wewnętrzna jako możliwe źródło gałęzi osierdziowych |
| ana-trz-163 | zakres styku oparty na wiedzy ogólnej (duplikat merytoryczny ana-trz-150) |
| ana-trz-165 | zmieniona opcja D (żyła główna górna → żyła ramienno-głowowa prawa) |
| ana-trz-172 | zmiana opcji D (brodawkowatych → grzebieniastych); w oryginale opcja D była obronna, bo odnogi pęczka kończą się w mięśniach brodawkowatych. |
| ana-trz-173 | zmieniona opcja B (było „podosierdziowo”) — sprawdzić, czy katedra akceptuje zmianę. |
| ana-trz-178 | liczby częstotliwości oparte wyłącznie na wiedzy ogólnej. |
| ana-trz-179 | rozstrzygnięcie oparte na wiedzy ogólnej (dowód tylko pośredni — żyły żołądkowe). |
| ana-trz-182 | zmieniona opcja B (było „nerwem błędnym”) — sprawdzić, czy katedra akceptuje zmianę. |
| ana-trz-185 | numeracja zgięć oparta na wiedzy ogólnej; zgodna ze starym wyjaśnieniem. |
| ana-trz-191 | definicja gronka oparta na wiedzy ogólnej (histologia). |
| ana-trz-192 | liczby oparte na wiedzy ogólnej. |
| ana-trz-196 | klucz oparty wyłącznie na wiedzy ogólnej; samo istnienie odrębnych szlaków jest sporne w literaturze. |
| ana-trz-201 | odchylenie w lewo oparte na wiedzy ogólnej. |
| ana-trz-203 | klucz oparty na wiedzy ogólnej (rzut topograficzny). |
| ana-trz-205 | zmiana treści opcji E (duplikat opcji D w kolejce). |
| ana-trz-207 | klucz oparty na wiedzy ogólnej (repetytorium nie opisuje gałęzi tętnicy płucnej). |
| ana-trz-245 | opcja „prawy leży pomiędzy okrężnicą wstępującą a aortą” jest w szerokim sensie topograficznym niewykluczona (między nimi leży też żyła główna dolna); komentarz opiera fałsz na sąsiedztwie żyły głównej dolnej |
| ana-trz-252 | położenie ogona trzustki (wewnątrzotrzewnowo w więzadle przeponowo-śledzionowym) ma oparcie tylko w wiedzy ogólnej; repetytorium podaje „zaotrzewnowo” bez wyjątku |
| ana-trz-255 | repetytorium nie podaje wymiarów nerki; zmiana długości w kluczu oparta na wiedzy ogólnej (12 × 6 × 3 cm) |
| ana-trz-263 | granice kanału sromowego oparte na wiedzy ogólnej |
| ana-trz-274 | przebieg gałęzi jajnikowej oparty na wiedzy ogólnej |
| ana-trz-282 | według [315] różnica wynosi ok. 1–2 żeber zależnie od linii; „około dwóch żeber” to przybliżenie katedry — jedyna obronna opcja |
| ana-trz-284 | klucz oparty na wiedzy ogólnej (repetytorium nie nazywa wcięcia koniuszka) |
| ana-trz-300 | klucz oparty na wiedzy ogólnej |
| ana-trz-301 | repetytorium nie wskazuje wprost linii najniższego punktu; klucz z wiedzy ogólnej |
| ana-trz-305 | klucz oparty na wiedzy ogólnej; część podręczników podaje V żebro w linii pachowej środkowej, nie 4. przestrzeń |
| ana-trz-306 | klucz przybliżony (zachyłek nad przewodem górnym) |
| ana-trz-309 | opcja klucza zmieniona z C4–C6 na C4–C7 zgodnie z [301]; przy recenzji klinicznej rozważyć, czy katedra woli brzmienie C4–C6 |
| ana-trz-317 | klucz oparty na wiedzy ogólnej; zatoka żył głównych opisana jako odcinek tylno-górny, więc dystraktor ze ścianą tylną bywa kuszący |
| ana-trz-319 | fałszywość przebiegu „między uszkiem lewym a opuszką aorty” oparta na wiedzy ogólnej; tętnica wychodzi z opuszki, więc zdanie bywa czytane jako częściowo trafne |
| ana-trz-321 | górny brzeg stożka (więzadło głosowe) leży na poziomie głośni, więc zestaw „środkowe i dolne” bywa broniony |
| ana-trz-325 | koniec szczeliny opisywany w linii środkowoobojczykowej albo przy mostku; klucz rozstrzyga tu poziom kręgu i chrząstki, nie linia |
| ana-trz-327 | zmieniona opcja (zagięcia → zwężenia) do akceptacji przez katedrę; trzy zwężenia z wiedzy ogólnej |
| ana-trz-331 | więzadło jest przejściem opłucnej ściennej w trzewną, więc opcja „przedłużenie opłucnej płucnej” ma częściowe oparcie (spór niski) |
| ana-trz-335 | zmieniona opcja (trzy → dwa zwężenia) do akceptacji przez katedrę |
| ana-trz-338 | „więzadło wątrobowo-przeponowe” bywa traktowane jako synonim części więzadła wieńcowego; klucz (trójkątne przednie i tylne) bez zastrzeżeń |
| ana-trz-345 | opis klasyczny mówi o osi całej macicy względem pochwy; klucz przyjmuje oś szyjki (definicja kliniczna); zmieniona opcja do akceptacji przez katedrę |
| ana-trz-353 | jak w ana-trz-345 — oś całej macicy (opis klasyczny) vs oś szyjki (klucz); zmieniona opcja do akceptacji przez katedrę |
| ana-tul-004 | brzmienie trzonu dopuszcza czytanie, w którym część lędźwiowa otacza także przełyk; klucz zgodny z opisem więzadła łukowatego pośrodkowego |
| ana-tul-009 | wartości liczbowe i punkty pomiaru tylko z wiedzy ogólnej |
| ana-tul-010 | zmiana opcji B — katedra mogła traktować „łonowe dolne” jako fałsz; synonimia z łukowatym w TA czyniła pytanie nierozstrzygalnym |
| ana-tul-032 | wszystkie liczby i punkty pomiaru tylko z wiedzy ogólnej |
| ana-tul-033 | zmiana opcji B (łuk aorty → aorta wstępująca); położenie przewodu za przełykiem nadal z wiedzy ogólnej |
| ana-tul-034 | przejście żyły nieparzystej (rozwór aortowy vs odnoga prawa) — rozbieżność szkół |
| ana-tul-035 | zmiana trzonu; klucz oparty na wiedzy ogólnej (klasyczna szkoła polska); węzły śródpiersiowe jako dalsza stacja chłonki sutka [s.689] |
| ana-tul-037 | zmiana opcji D (wchodu → wyjścia); punkty pomiaru i liczby z wiedzy ogólnej |
| ana-tul-040 | punkty pomiaru tylko z wiedzy ogólnej |
| ana-tul-041 | zmiana opcji E (dopisane „prawy”) — potwierdzić z katedrą; bez niej pytanie miało dwie odpowiedzi wg Bochenka |
| ana-tul-043 | wszystkie liczby z wiedzy ogólnej — repetytorium wymienia wymiary bez wartości |
| ana-tul-046 | klucz oparty na wiedzy ogólnej; legacy sygnalizowało spór o więzadło Treitza |
| ana-tul-049 | klucz („wszystkie”) oparty wyłącznie na wiedzy ogólnej |
| ana-tul-051 | zmiana opcji E do potwierdzenia przez katedrę |
| ana-tul-054 | zmiana opcji E i klucza (uwaga koordynatora); podział trójdzielny (prawdziwe/rzekome/wolne) z innych podręczników dawałby VIII–X — potwierdzić z katedrą |
| ana-tul-062 | klucz oparty na wiedzy ogólnej; repetytorium podaje granice tylko numerami żeber i międzyżebrzy |
| ana-tul-065 | zmiana opcji B do potwierdzenia przez katedrę |
| ana-tul-066 | klucz i punkty osłuchowe z wiedzy ogólnej (fizykalna, nie anatomia opisowa) |
| ana-tul-072 | zmiana opcji B do potwierdzenia przez katedrę |
| ana-tul-073 | klucz (tętnica, nie żyły) z wiedzy ogólnej |
| ana-tul-074 | zmiany opcji A i B do potwierdzenia; klucz używa nieformalnej nazwy „zachyłek żebrowy”; opcja c (tylny, opisywany w części starszych podręczników) słaby dystraktor — pytanie warto przeredagować |
| ana-tul-075 | zmiana opcji C do potwierdzenia przez katedrę |
| ana-tul-078 | drogi międzyżebrowa tylna i międzymięśniowa tylko z wiedzy ogólnej; klucz „wszystkie” zależy od przyjętego podziału dróg. |
| ana-tul-080 | klucz i kolejność zrostu nasad wyłącznie z wiedzy ogólnej. |
| ana-tul-088 | wszystkie liczby z wiedzy ogólnej (repetytorium nie podaje wartości). |
| ana-tul-093 | element „lub żyły głównej dolnej” w kluczu słabo uzasadniony (droga pośrednia przez żż. lędźwiowe wstępujące); klucz broni się jako jedyna opcja z żyłami nieparzystymi. |
| ana-tul-098 | klucz Th8 wyłącznie z wiedzy ogólnej (repetytorium podaje tylko Th12 dla rozworu aortowego). |
| ana-tul-107 | klucz („najsilniejsza”) wyłącznie z wiedzy ogólnej; repetytorium nie porównuje siły części. |
| ana-zal-004 | klucz oparty na wiedzy ogólnej; ewentualny spór z opcją o łuku głębokim |
| ana-zal-013 | zgodność „dwuosiowy” z ujęciem katedry wobec „w zasadzie zawiasowy” |
| ana-zal-021 | liczby z wiedzy ogólnej; część źródeł podaje 60–100/min |
| ana-zal-022 | zmienione dwa dystraktory (pytanie miało trzy obronne odpowiedzi) — do akceptacji katedry; alternatywą jest pytanie o zastawkę w ujściu |
| ana-zal-043 | dwa dystraktory zmienione decyzją koordynatora (DECYZJA-043, pierwotnie konflikt) — do akceptacji katedry; kolejność zgięć z wiedzy ogólnej |
| ana-zal-050 | czysta ślepa runda wybrała „podłonowo” (część podręczników opisuje lekkie wygięcie cewki żeńskiej pod spojeniem); repetytorium [346] mówi tylko o przebiegu równoległym do pochwy — klucz katedry „nie występują zgięcia” zostawiony |
| ana-zal-057 | przypisanie S2–S4 jądru pośrednio-przyśrodkowemu stoi na wiedzy ogólnej szkoły polskiej; wariant „cały rdzeń” usunięty z opcji |
| ana-zal-062 | zmiana opcji B; po zmianie opcje A i B opisują tę samą płaszczyznę poziomą, a D oś zdublowaną — styl katedry, do decyzji, czy nie lepsza inna minimalna zmiana |
| ana-zal-077 | zmiana opcji A; alternatywa — uznać, że katedra liczy dno jako „ograniczenie” i bródkowo-gnykowy jako część dna (tak twierdziło stare wyjaśnienie), co jest anatomicznie nieścisłe |
| ana-zal-078 | zmiana dwóch opcji (po jednym słowie); stare wyjaśnienie broniło klucza tylko „niedokładnością nazw” |
| ana-zal-083 | klucz zakłada czuciowe unerwienie przez V (n. uszno-skroniowy); część podręczników przypisuje czucie torebki n. usznemu wielkiemu — klucz broni się, ale wiedza-ogólna |
| ana-zal-086 | klucz potwierdzony tylko wiedzą ogólną (repetytorium nie opisuje źródeł t. nadnerczowej górnej w tekście) |
| ana-zal-109 | szew i wklinowanie to także połączenia ścisłe, dla których repetytorium podaje zbiorczo „mała lub w ogóle wykluczona” ruchomość; klucz zgodny z klasycznym podziałem (chrząstkozrost = połączenie półruchome), rozgraniczenie oparte na wiedzy ogólnej |
| ana-zal-129 | [s.667] mówi „Część szyjna leży na wyrostkach poprzecznych”, co zbliża opcję o trzonach kręgów; klucz broni się przez [s.203] („obejmuje pień współczulny”) |
| ana-zal-143 | przynależność przepony do tłoczni — repetytorium opisuje ją jako mięsień wypychany przez tłocznię; klasycznie (Bochenek) przepona i dno miednicy zaliczane do tłoczni; klucz niezależny od tego sporu |
| ana-zal-146 | utożsamienie jądra dodatkowego z przywspółczulnym jądrem n. III z wiedzy ogólnej (repetytorium nie używa nazwy) |
| ana-zal-152 | pętla n. krtaniowego wstecznego przy kluczu z wiedzy ogólnej |
| ana-zal-154 | skład podstawy serca przy kluczu wnioskowany + wiedza ogólna |
| ana-zal-164 | liczba segmentów płata górnego lewego opiera się na wiedzy ogólnej (repetytorium podaje tylko 10 na płuco); część szkół łączy szczytowy i tylny w szczytowo-tylny i liczy 4 |
| ana-zal-176 | zmiana trzonu i opcji B z decyzji koordynatora; płat ogoniasty leży na prawo od tylnej części tej samej bruzdy (więzadło żylne), więc rozstrzyga odcinek bruzdy przy więzadle obłym — klucz broni się klasyczną parą więzadło obłe–płat czworoboczny, więzadło żylne–płat ogoniasty |
| ana-zal-180 | „największa” przy kluczu z wiedzy ogólnej |
| ana-zal-183 | granice przestrzeni przygardłowej poza dołem podskroniowym oparte na wiedzy ogólnej |
| ana-zal-184 | opcja-klucz ma dopisek „(panewkowym)”, a w szkole Bochenka staw kulisty panewkowy (biodrowy) to osobna kategoria przeciwstawna kulistemu wolnemu; klucz broni się (pozostałe opcje fałszywe), ale dopisek wprowadza w błąd — proponowana zmiana: usunąć „(panewkowym)” |
| ana-zal-196 | klucz oparty na wiedzy ogólnej (nazwy objawów); zmieniona treść dystraktora D |
| ana-zal-198 | początek i koniec więzadła (klucz) potwierdzone wiedzą ogólną, przebieg przez kanał z repetytorium |
| ana-zal-205 | poziom Th10 i „głównie prawa odnoga” z opcji klucza bez pokrycia w repetytorium (wiedza ogólna) |
| ana-zal-209 | źródła tętnicy górnej i dolnej (klucz) potwierdzone wiedzą ogólną |
| ana-zal-214 | część wewnątrzścienna (element klucza) z wiedzy ogólnej, w repetytorium podział trzyczęściowy |
| ana-zal-218 | strop i dno (część klucza) z wiedzy ogólnej |
| ana-zal-224 | zmieniona treść opcji klucza (usunięta błędna dolna granica) |
| ana-zal-237 | udział zwieracza środkowego gardła w dnie trójkąta (zmieniona treść klucza) z wiedzy ogólnej |
| ana-zal-241 | opcja o odpływie zatoką żylną w skurczu — odpływ z zatoki wieńcowej fizjologicznie rośnie w skurczu; fałsz opcji opiera się na nazwie „zatoka żylna” zamiast „zatoka wieńcowa” |
| ana-zal-250 | słupy sklepienia w ścianie przedniej — w tekście wymienione tylko blaszka krańcowa i spoidło przednie |
| ana-zal-270 | nazwy „górne” spoza mianownictwa (wewnętrzny/zewnętrzny); pytanie rozstrzygalne, ale słabe |
| ana-zal-278 | klucz opiera się na wiedzy ogólnej (tekst opisuje tę drogę dla żyły nieparzystej krótkiej) |
| ana-zal-284 | zmieniony klucz (e → b) oparty na wiedzy ogólnej |
