# Raport końcowy: import arkuszy CEM + UFO 3.0.2 + naprawa błędnych pytań (stan 2026-11-06, wieczór)

## Liczby (baza po przeliczeniu liczników tematów)

- Pytania CEM: 3298, w tym 197 duplikatów wcześniej istniejących pytań, czyli **3101 unikalnych**.
- **Aktywne: 3093 (99,7%)**. Każde ma pełne UFO 3.0.2 i temat, a weryfikacja md5 każdej partii przeszła bez rozjazdów.
- Nieaktywne: **8**, wszystkie NIE-DO-NAPRAWY (lista niżej).
- 12 pytań z paczek wcześniej zatrzymanych przez filtr bezpieczeństwa (`chs-10/03`, `pro-14/01`; treść neutralna, prawdopodobnie fałszywy alarm na zakodowany SQL) zostało dogranych na prośbę właściciela. Weryfikacja md5 przeszła.

## Co zrobiono z pytaniami błędnymi/wycofanymi (decyzja: poprawiamy, nie sprzedajemy błędów)

- Do naprawy trafiło 182 pytań CEM:
  - 46 ze złym kluczem, 82 niejednoznaczne/unieważnione, 12 z wadą treści;
  - 11 odwołujących się do ryciny, której nie ma (CEM jej nie udostępnia);
  - 31 aktywnych z wątpliwością korektora.
- Pipeline: pisarz Opus → niezależny korektor Opus → wgranie z weryfikacją md5.
- Wynik: **174 naprawione i aktywne**, 8 NIE-DO-NAPRAWY. Klucz zmieniony w **60** pytaniach, treść poprawiona w **127**.
- Oficjalny klucz CEM pozostaje zapisany w `cem_question_occurrences.official_key` (statystyki CEM nietknięte). W `questions.correct_option_id` jest teraz klucz poprawny merytorycznie, a w wyjaśnieniu jedno zdanie o tym, co uznawał klucz CEM i dlaczego to błąd.
- Ślad dowodowy (cytaty, `klucz-poprawiony:`, `treść-poprawiona:`) jest w `praca/n-01…n-07.txt`.
- Dodatkowo naprawiono 7 autorskich pytań banku:
  - chs-09-216: poprawiony zestaw;
  - chs-12-219: nowe stwierdzenia 1 i 2;
  - pro-03-056: klucz „tylko 4”, pytanie znów aktywne;
  - zac-04-134, zac-04-136, chs-05-088, chs-05-091: potwierdzone cytatami.

## Do Twojego rzutu oka (najbardziej dyskusyjne)

- **cem-d15s1-181**: zgoda ustna na poważny zabieg. Klucz CEM obroniony (forma pisemna bez rygoru nieważności), choć sam CEM w uwadze uznał go za sprzeczny z prawem.
- **cem-p11s2-042**: przetoka. Zmiana „zazwyczaj” → „nigdy”; korektor potwierdził, że stwierdzenie jest fałszywe zarówno według podręczników, jak i histologii.
- **cem-p09s1-088**: TNM8. Doprecyzowane N2c i głębokość naciekania, dowód z tabel AJCC 8 (NCI PDQ).
- **cem-d24s1-101**: w trzonie „HbA1c” zamienione na „glukozę”.
- **cem-d25s2-010**: profilaktyka IZW przepisana według ESC 2023.
- **cem-d14s1-121**: opcja „tylko 5” przy 4 stwierdzeniach; klucz 1,2 da się rozwiązać, pytanie aktywne.

## Zmienione klucze (60)

| ID | klucz CEM | nowy klucz | dlaczego |
|---|---|---|---|
| cem-d13s2-051 | a | d | d — zamiast klucza z arkusza (a: 2, 3), który pomijał martwicę i krwawienie po pulpotomii |
| cem-d13s2-052 | d | c | c — zawiązek zęba obejmuje woreczek zębowy, więc stwierdzenie 1 jest fałszywe, a 2 prawdziwe; klucz CEM (1, 4, 5) wybrało 6,8% zdających, zestaw 2, 4, 5 — 68% |
| cem-d13s2-082 | c | b | b — żadna opcja CEM nie podawała dawki maksymalnej bupiwakainy (150 mg), a klucz wskazywał wartość lidokainy z adrenaliną |
| cem-d13s2-090 | a | e | e — przy ropniu wewnątrzustnym ząb przyczynowy usuwa się na pierwszej wizycie razem z odbarczeniem, więc żaden z podanych terminów nie jest poprawny |
| cem-d13s2-096 | b | d | d — torbiel dziąsłowa radiologicznie jest zwykle niema, a torbiel przyzębna boczna daje charakterystyczny ubytek kości |
| cem-d13s2-152 | a | e | e — nić retrakcyjna jednocześnie ogranicza wysięk z kieszonki i poszerza ją dla dokładnego odwzorowania w wycisku |
| cem-d13s2-162 | a | c | c — powierzchnia retencyjna jest definiowana jako dolnokątowa |
| cem-d14s1-052 | e | d | d — stwierdzenie 4 przeczy celowi metody (leczenie osób bez dostępu do opieki), a stwierdzenie 3 ma oparcie: ART stosuje się w gabinecie u dzieci niewspółpracujących |
| cem-d14s1-082 | e | a | a — cięcie submarginalne (płat Luebke-Ochsenbeina) jest typowym dostępem przy resekcji wierzchołka w zębach z koronami, a chirurgię przyzębia prowadzi się z cięcia brzeżnego |
| cem-d14s1-108 | a | e | e — według zasady CPI sekstant z mniej niż dwoma zębami jest wyłączony, więc wynik to 2 1 X / X 2 X, CPI 2; klucz CEM powstaje tylko po dołączeniu zębów 26 i 34 do sąsiednich sekstantów |
| cem-d14s1-120 | e | a | a — wysiew rumienia wielopostaciowego zaczyna się od grudek, a pęcherze w tej chorobie są podnabłonkowe; śródnabłonkowe (akantolityczne) to cecha pęcherzyc |
| cem-d14s2-060 | e | d | d — nawroty po wyłuszczeniu występują u około 20% chorych, więc stwierdzenie 4 jest fałszywe, a 1, 2 i 3 prawdziwe |
| cem-d14s2-093 | c | b | b — sarkoidoza może dawać owrzodzenie języka (rozpad guzków), więc prawdziwe są 1, 3, 4 i 5 |
| cem-d14s2-109 | b | d | d — linijny rumień dziąsła to zmiana związana z zakażeniem Candida u chorych z niedoborem odporności, a nie bakteryjne zapalenie dziąseł |
| cem-d14s2-159 | c | e | e — obie przyczyny zaburzeń głosek s i z mają bezpośrednie pokrycie |
| cem-d15s1-011 | a | d | e — prawdziwe jest wyłącznie stwierdzenie 1; maszynowe pilniki NiTi pracują ruchem obrotowym |
| cem-d15s1-055 | e | d | d — stwierdzenie 3 („nigdy” na krwawiącą miazgę) przeczy opisowi techniki: tampon z formokrezolem zostawia się dłużej przy trudnościach z hemostazą |
| cem-d15s1-071 | c | a | a — opis korony podaje guzek policzkowy bliższy jako największy, a językowy bliższy jako drugi |
| cem-d15s1-171 | e | a | a — u nieprzytomnego dorosłego z niedrożnością spowodowaną ciałem obcym rozpoczyna się uciśnięcia klatki piersiowej według BLS (30:2); 5 oddechów dotyczy dzieci. |
| cem-d15s2-056 | a | c | c — bezpośrednia aplikacja Ca(OH)₂ wywołuje powierzchowną martwicę rozpływną (stwierdzenie 2 prawdziwe), a po poprawce stwierdzenie 1 jest jednoznacznie fałszywe |
| cem-d15s2-090 | c | b | b — szeroka, niereagująca źrenica wynika z porażenia nerwu III, a nie z uszkodzenia czuciowego nerwu trójdzielnego |
| cem-d15s2-100 | d | c | c — donosowe glikokortykosteroidy są elementem leczenia bakteryjnego zapalenia zatok, a punkcja Becka jest zabiegiem inwazyjnym |
| cem-d15s2-111 | e | a | a — chlorheksydyna w stężeniu terapeutycznym nie występuje w pastach do codziennego stosowania, a czwartorzędowe związki amoniowe (CPC) wchodzą w skład past |
| cem-d15s2-149 | a | e | e — wkład można wykonać w zębie leczonym endodontycznie, jedno- i wielokorzeniowym, także przy rozbieżnych kanałach |
| cem-d15s2-164 | b | a | a — w grupie C2 łuk przeciwny jest bezzębny, więc zęby nie mogą służyć jako klucze zwarciowe (st. 5 fałszywe), a zwarcie centralne rejestruje się kluczami na wzornikach (st. 6 prawdziwe); jedyny zestaw z 3 i 6 bez 4 i 5 to 1,3,6 |
| cem-d15s2-194 | a | b | b — pytanie unieważnione przez CEM; dane monitoringowe dają frekwencję próchnicy u 6-latków ok. 85% (53,8% u 3-latków + 31,8 pp; 7-latki 90,5%, o ok. 5 pp więcej), czyli ok. 15% dzieci wolnych od próchnicy |
| cem-d22s1-142 | d | e | e — norma odwodzenia mierzona między brzegami siecznymi to 40–60 mm, a przedział 40–50 mm nie ma pokrycia |
| cem-d22s2-193 | d | c | c — HLY rosnące szybciej niż LE oznacza dłuższe życie z większym udziałem lat w zdrowiu; klucz CEM opisywał sytuację odwrotną, co przyznają uwagi CEM do pytania |
| cem-d23s1-027 | d | e | e — prawdziwe jest wyłącznie stwierdzenie 1; maszynowe pilniki NiTi pracują ruchem obrotowym |
| cem-d23s1-102 | d | a | a — WHO podaje 1,36%; wartość 4–6% z klucza CEM nie ma pokrycia |
| cem-d24s1-015 | a | e | e — stwierdzenie 2 jest fałszywe (rozmiary 15–140 mają ćwieki o stożkowatości 0,02), zgodnie z komentarzami CEM wskazującymi zestaw 1, 4 |
| cem-d24s1-107 | b | d | d — jedynie leukoplakia homogenna jest postacią o niskim ryzyku transformacji |
| cem-d24s2-010 | a | c | c — prawdziwe są dokładnie stwierdzenia 1, 2 i 5 (w kolejce był klucz unieważnionego pytania) |
| cem-d25s2-012 | a | e | e — prawdziwe są 2 i 4: Ca(OH)₂ stosuje się do przykrycia bezpośredniego, a obnażenie nie leży w zębinie zakażonej |
| cem-d26s1-144 | d | e | e — siekacze 7,0 mm wargowo od środka brodawki i szyjka kła 7,0 mm od pierwszego fałdu, czyli odległości równe, a nie 8 i 10 mm |
| cem-d26s2-054 | c | a | a — po zawężeniu trzonu do techniki opisanej w tekście (jednoetapowe częściowe usunięcie) poprawne jest pozostawienie cienkiej warstwy odwapnionej zębiny o skórzastej konsystencji |
| cem-p08s2-094 | a | b | b — kontrole kliniczne i radiologiczne po wyłuszczeniu torbieli rogowaciejącej są konieczne przy nawrotowości 25–32%, więc prawdziwe są 1, 2 i 3 |
| cem-p09s1-028 | e | b | b — silna reakcja na bodziec termiczny, przemijająca po jego ustąpieniu, towarzyszy zapaleniu odwracalnemu |
| cem-p09s1-082 | a | b | b — kontrole kliniczne i radiologiczne po wyłuszczeniu torbieli rogowaciejącej są konieczne przy nawrotowości 25–32%, więc prawdziwe są 1, 2 i 3 |
| cem-p09s1-088 | b | d | d — guz do 2 cm przy naciekaniu do 5 mm to T1, więc T2N2cM0 opisuje tylko guz > 2–4 cm z obustronnymi, ruchomymi węzłami |
| cem-p09s1-095 | a | c | e — czas od zakończenia radioterapii wpływa na ryzyko martwicy (najwyższe do 3 miesięcy, poekstrakcyjne głównie do 2 lat), więc prawdziwe są wszystkie stwierdzenia |
| cem-p09s2-072 | a | e | e — niewielkie obnażenie pourazowe przy zgłoszeniu do 24 godzin także jest wskazaniem, więc pełny zestaw obejmuje oba przypadki |
| cem-p09s2-170 | d | e | e — najczęstszą przyczyną niedrożności dróg oddechowych u nieprzytomnego jest zapadnięcie języka. |
| cem-p10s1-104 | d | e | e — czas od zakończenia radioterapii wpływa na ryzyko martwicy (najwyższe do 3 miesięcy, poekstrakcyjne głównie do 2 lat), więc prawdziwe są wszystkie stwierdzenia |
| cem-p10s1-105 | c | e | e — we wtórnie przewlekłym zapaleniu kości mogą wystąpić powikłania ropnych zapaleń tkanek miękkich (ropnie przerzutowe, zakrzepowe zapalenie żył twarzy i zatoki jamistej), więc prawdziwe są wszystkie stwierdzenia |
| cem-p10s1-120 | e | c | c — pryszczycę wywołuje wirus choroby pyska i racic, więc z wymienionych chorób tylko herpangina Zaorskiego ma etiologię Coxsackie |
| cem-p10s1-171 | c | d | d — lekiem pierwszego rzutu w anafilaksji z obrzękiem dróg oddechowych jest adrenalina, a β2-mimetyki leczą skurcz oskrzeli. |
| cem-p10s2-076 | e | d | d — pierwsza część fałszywa (Candida jest składnikiem naturalnej mikroflory), druga prawdziwa (protezy płytowe sprzyjają jej rozwojowi) |
| cem-p10s2-085 | c | d | d — zalecany ucisk tamponu trwa 20–30 minut, a 10–15 minut jest poniżej zalecenia. |
| cem-p10s2-097 | c | d | d — obustronny wytrzeszcz z objawami oponowymi po zakażeniu twarzy wskazuje na zakrzepowe zapalenie zatoki jamistej, a nie ropowicę oczodołu. |
| cem-p10s2-104 | a | e | e — jak wyżej (w kolejce zapisano a). |
| cem-p11s1-053 | e | d | d — niewielkie pourazowe obnażenie żywej, krwawiącej miazgi po 2 dniach to wskazanie do amputacji przyżyciowej, nie do ekstyrpacji |
| cem-p11s1-083 | c | d | d — zimny ropień bywa jedynym objawem gruźliczego zapalenia kości, więc gruźlica kości musi być w zestawie; jedyny zestaw z 2, 3 i 4 to d. |
| cem-p11s2-075 | c | b | b — bez wazokonstryktora limit 3 mg/kg (60 mg) mieści jedną ampułkę 40 mg, dwie (80 mg) go przekraczają. |
| cem-p11s2-116 | a | b | b — przy braku bodźca zgryzowego szczelina ozębnej się zwęża, więc fałszywe jest zdanie o szerszej ozębnej zęba bez antagonisty; zdanie o szyjce jest prawdziwe |
| cem-p11s2-165 | c | b | b — przedział 40–60 kg odpowiada 400–600 N; dawny klucz 50–80 kg wykraczał ponad normę |
| cem-p12s1-014 | a | b | b — w końcowym płukaniu EDTA stosuje się w celu usunięcia warstwy mazistej |
| cem-p12s1-066 | d | c | c — krótkotrwały ból samoistny jest wskazaniem do amputacji miazgi, a przeciwwskazaniem dopiero ból długo trwający, więc prawdziwe są stwierdzenia 1, 2 i 3 |
| cem-p12s2-091 | b | a | a — wysoką agresywność miejscową opisano dla klasycznego szkliwiaka litego/wielokomorowego; jednokomorowy i obwodowy są łagodniejsze. |
| cem-p12s2-092 | d | e | e — postać pierwotna to suchość jamy ustnej i oczu bez innej choroby tkanki łącznej; zestaw z zapaleniem tkanki łącznej opisuje postać wtórną. |

## Poprawiona treść (127)

| ID | co zmieniono |
|---|---|
| cem-d13s1-068 | opcja „0,05 ppm” → „0,01 ppm” — 0,05 ppm mieści się w przedziale 0,03–0,1 ppm, więc poprawne były dwie opcje; 0,01 ppm leży poniżej progu 0,03 ppm; klucz CEM bez zmian |
| cem-d13s1-069 | opcja „od urodzenia do 36. miesiąca życia” → „od 48. do 72. miesiąca życia” — pierwsze trzy lata życia to okres krytyczny dla siekaczy centralnych szczęki, więc ta opcja miała równie mocne oparcie jak klucz; klucz CEM bez zmian |
| cem-d13s1-098 | stwierdzenia rozdzielone na osobne wiersze 1–5 (sklejone kolumny arkusza); w trzonie dodano „w pierwszym tygodniu choroby”; stwierdzenie 4 „przetoki skórne i dziąsłowe” zastąpiono „twardy, tkliwy naciek ze zgrubieniem kości (odczyn… |
| cem-d13s1-100 | stwierdzenia rozdzielone na osobne wiersze 1–5 w kolejności numerów (sklejone kolumny arkusza); brzmienie stwierdzeń, opcje i klucz bez zmian |
| cem-d13s1-101 | stwierdzenia rozdzielone na osobne wiersze 1–5 w kolejności numerów (sklejone kolumny arkusza); brzmienie stwierdzeń, opcje i klucz bez zmian |
| cem-d13s1-105 | w trzonie dopisano „(zębopochodnej torbieli rogowaciejącej)”, a w opcji „z cechami orto- i parakeratozy” → „z cechami parakeratozy” — termin „torbiel pierwotna” był nieostry, a wyściółka ortokeratotyczna cechuje odrębną jednostkę, więc… |
| cem-d13s1-124 | „całkowity” → „częściowy” — dwupoziomową płaszczyznę zgryzu opisano przy zgryzie głębokim częściowym (nadzgryzie), a żadna opcja nie opisywała zgryzu głębokiego całkowitego. |
| cem-d13s1-131 | opcja b „dolną płytkę z łukiem wargowym” → „dolną płytkę bez łuku wargowego” i opcja c „aparat blokowy” → „aparat Fränkla typu III” — z tyłozgryzem częściowym tekst wiąże krótką płytę dolną bez łuku wargowego oraz aktywator (zgryz… |
| cem-d13s2-051 | stwierdzenie 2 „zakończony rozwój korzenia” → „zaawansowana resorpcja fizjologiczna korzenia” (stary warunek był tylko pośrednio prawdziwy i dawał dwuznaczność); opcja D „3,5” → „1,3,5” — tak, by jeden zestaw odpowiadał stwierdzeniom… |
| cem-d13s2-065 | stwierdzenie 2 „opóźnienie wyrzynania zębów” → „przyspieszenie wyrzynania zębów” — opóźnione wyrzynanie ma oparcie w tekście, więc prawdziwy był zestaw 2, 3, 4, 5, którego nie było w opcjach; po poprawce prawdziwe są 3, 4, 5 i klucz CEM… |
| cem-d13s2-079 | opcja A „1,3” → „3,4” — prawdziwe są 3 i 4, a takiego zestawu nie było w opcjach; komentarz CEM sam uznaje pytanie za niezgodne z aktualną wiedzą |
| cem-d13s2-082 | opcja „200 mg” → „150 mg” — w pierwotnym zestawie nie było poprawnej wartości, zmiana zachowuje rosnący porządek opcji |
| cem-d13s2-096 | opcja „zastoinowej” → „zastoinowej wargi dolnej” — torbiel zastoinową zatoki szczękowej rozpoznaje się radiologicznie, więc bez doprecyzowania opcja byłaby drugą poprawną |
| cem-d13s2-117 | opcja „osteoporoza” → „neutropenia nabyta” — osteoporoza, tak jak leki, należy do pozostałych nieprawidłowości o umiarkowanym wpływie bez odrębnych objawów, więc też nie upoważniała do rozpoznania i pytanie miało dwie poprawne odpowiedzi;… |
| cem-d13s2-124 | dodano „Pionowe” — wady szkieletowe rozpatruje się względem trzech płaszczyzn, więc bez kierunku wady żadna opcja nie była jedyna (przyczyna unieważnienia). |
| cem-d13s2-152 | opcja „wszystkie odpowiedzi są prawdziwe” → „prawdziwe są odpowiedzi A i B” — pytanie unieważnione miało dwie prawdziwe opcje (ograniczenie wysięku i negatyw kieszonki), a opcja zbiorcza obejmowała też dwie fałszywe; po podmianie jedna… |
| cem-d13s2-162 | opcja „powierzchnia górnokątowa stanowi powierzchnię stabilizacyjną protezy” → „powierzchnia prowadząca klasyczna tworzy z analizatorem kąt ostry” — powierzchnia stabilizacyjna jest opisana jako górnokątowa (ryc. 9.21), więc pytanie… |
| cem-d13s2-195 | w opcji C „do 18. roku życia” → „do ukończenia 19. roku życia” — ustawa podaje ukończenie 19. roku życia, więc oryginalna opcja C była dosłownie fałszywa, a opcja zbiorcza nie mogła być poprawna; po zmianie klucz CEM jest jedyny |
| cem-d14s1-055 | opcja D „jest wystarczająca” → „jest niewystarczająca” — ekstruzja dotyczy wszystkich rodzajów złamania koronowo-korzeniowego przy odpowiedniej długości korzenia, więc stara opcja D (52% zdających) była równie poprawna jak klucz; klucz CEM… |
| cem-d14s1-082 | opcja „wyłuszczeniu torbieli” → „plastyce połączenia ustno-zatokowego” — wyłuszczenie małej torbieli okołowierzchołkowej też bywa wykonywane z płata submarginalnego, co dawałoby drugą obronną odpowiedź |
| cem-d14s1-084 | trzon „Maksymalny okres od utraty zęba do reinplantacji nie może przekroczyć” → próg przeżycia ozębnej w warunkach suchych; opcja „4 godz” → „1 godz” — zęby replantuje się także po przekroczeniu progu, a próg przeżycia ozębnej podaje się w… |
| cem-d14s1-108 | opcja E „2 3 X CPI 2,4 / 2 2 3” → „2 1 X CPI 2 / X 2 X” — żadna opcja nie odpowiadała wynikowi zgodnemu z regułą wyłączania sekstantów; podmieniono najrzadziej wybierany dystraktor (7,9%) |
| cem-d14s1-191 | opcja C „zasiłek wychowawczy” → „zasiłek macierzyński” — zasiłek wychowawczy też nie był wypłacany z funduszu chorobowego, co dawało dwie poprawne odpowiedzi; zasiłek macierzyński jest świadczeniem z ubezpieczenia chorobowego |
| cem-d14s2-024 | „Jaką sytuację kliniczną przedstawiono na poniższej rycinie?” → słowny opis sytuacji (pilnik opiera się o zębinę przy ujściu i wygina się) — rycina niedostępna; opis odtworzony z klucza i opcji, zgodny z zasadą prostego dojścia |
| cem-d14s2-034 | „Na rycinie pokazano opracowanie ubytku w zębie przedtrzonowym…” → słowny opis drogi dostępu (od powierzchni policzkowej, bez naruszania powierzchni żującej) — rycina niedostępna; opis odtworzony z klucza i definicji preparacji… |
| cem-d14s2-035 | „Jaką sytuację kliniczną przedstawiono na rycinie poniżej?” → słowny opis sytuacji i schematu (mały ubytek w zębinie w jednym miejscu bruzdy, głębokie zdrowe bruzdy obok, punkt pośrodku i linia przerywana) — rycina niedostępna; opis… |
| cem-d14s2-093 | stwierdzenie 2 „zespołu Melkerssona-Rosenthala” → „języka geograficznego” — w ziarniniakowatości jamy ustnej obejmującej zespół Melkerssona-Rosenthala opisuje się także owrzodzenia, więc stwierdzenie nie było jednoznacznie fałszywe |
| cem-d14s2-103 | „torbiel zapalną (cystis inflammatoria)” → „torbiel korzeniową (cystis radicularis)” — do torbieli zapalnych należy też zapalna torbiel boczna przy zębie z żywą miazgą, więc stwierdzenie 1 było prawdziwe dla całej grupy, a zestawu 1, 2, 4… |
| cem-d14s2-139 | opcja e „próchnicy” → „krzywicy” — retrogenia nasila się po przebytej krzywicy; z „próchnicą” opcja też była cechą, której retrogenia nie ma, więc pytanie miało dwie odpowiedzi. |
| cem-d14s2-159 | opcja „za wąsko ustawionymi zębami przedtrzonowymi” → „prawdziwe są odpowiedzi A i C” — zaburzenia głosek syczących wiąże się wprost zarówno z nadmiernym wymiarem pionowym (opcja wybierana przez 31%), jak i z wychyleniem siekaczy (klucz… |
| cem-d15s1-011 | opcja „głębokich ubytków materiałem glassjonomerowym” → „głębokich i średnio głębokich ubytków materiałem glassjonomerowym” — definicja stabilizacji obejmuje ubytki głębokie i średnio głębokie, a w pierwotnym brzmieniu opis leżał między… |
| cem-d15s1-014 | opcja „kompozytowy mikrohybrydowy” → „amalgamat” — przy abfrakcji zaleca się adhezyjnie kompozyt do zębów bocznych o odpowiedniej wytrzymałości, więc mikrohybrydowy (a także kondensowalny) miałby oparcie obok mikrofilowego; amalgamat… |
| cem-d15s1-082 | stwierdzenie 4 „uszkodzenie nerwu zębodołowego dolnego” → „uszkodzenie nerwu podoczodołowego” — uszkodzenie nerwu zębodołowego dolnego jest typowym powikłaniem tego zabiegu, więc w pierwotnej treści żaden zestaw nie był poprawny; po… |
| cem-d15s1-085 | stwierdzenie 2 „marsupializacja” → „radioterapia” — marsupializacja jest w piśmiennictwie powszechnie zaliczana do metod leczenia torbieli (nazwa używana dla odbarczenia), więc zestaw z nią był równie obronny jak klucz; po zmianie klucz… |
| cem-d15s1-099 | opcja „śluzowiak (mucocoele)” → „torbiel zastoinowa zatoki szczękowej lewej” — śluzowiak całkowicie wypełnia światło zatoki, a opisany obraz zachodzącego słońca u bezobjawowego chorego odpowiada torbieli zastoinowej; litera klucza bez… |
| cem-d15s1-104 | „grupy C” → „grupy B” oraz w opcji c „górnego zęba mądrości” → „dolnego zęba mądrości” — do grupy C spływa chłonka z migdałka i tylnych trzonowców obu szczęk, więc trzy opcje były jednakowo poprawne, a górne trzonowce drenują także do… |
| cem-d15s1-105 | opcja d „zaleca się podskórne podanie heparyny po kilkudniowym odstawieniu kwasu acetylosalicylowego” zastąpiona postępowaniem zgodnym z tekstem (kontynuacja monoterapii, odstawienie na 7–10 dni tylko przy małym ryzyku sercowo-naczyniowym)… |
| cem-d15s1-120 | opcja „operacja płatowa” → „resekcja wierzchołka korzenia” — współczesny podział zalicza do chirurgii terapii śluzówkowo-dziąsłowej zabiegi redukujące głębokość kieszonek, więc odpowiedź „wszystkie wymienione” była równie obronna jak… |
| cem-d15s1-171 | dodano „dorosłego” — u dziecka, które straciło przytomność, RKO zaczyna się od 5 oddechów ratunkowych, więc bez wieku pytanie miało dwie odpowiedzi. |
| cem-d15s2-006 | „konfigurację ujść kanałowych przedstawioną na poniższej rycinie” → słowny opis konfiguracji (kanały poprzedzielane cienkimi przegrodami tworzą jedno półkoliste ujście na nisko położonym dnie komory) — rycina niedostępna; opis z cech… |
| cem-d15s2-020 | „pokazany na rycinie poniżej” → słowny opis drogi dostępu (od powierzchni żującej, wiertło skośnie do zmiany stycznej, zachowana krawędź brzeżna) — rycina niedostępna; opis odtworzony z klucza i definicji preparacji tunelowej |
| cem-d15s2-045 | „przedstawionej na rysunku” → „jeśli cyframi 1–3 oznaczono kolejne struktury od strony korony ku szczytowi korzenia” — rycina niedostępna; kolejność odtworzona z klucza i anatomii okolicy okołowierzchołkowej |
| cem-d15s2-056 | stwierdzenie 1 „w miazdze znajdującej się w bezpośrednim kontakcie z Ca(OH)₂” → „obejmującej całą miazgę koronową” — pod Ca(OH)₂ powstają warstwy martwicy rozpływnej i skrzepowej, więc stare 1 i 2 różniły się tylko sporną nazwą martwicy (a… |
| cem-d15s2-061 | stwierdzenie 2 „prognacja” → „protruzja szczęki” — termin „prognacja” był dwuznaczny (tekst opisuje protruzję żuchwy z retruzją szczęki); stwierdzenie 5 „mutacje w genie MSX1 lub PAX9” → „mutacje w genie EDA lub GJB6” — MSX1 i PAX9 to geny… |
| cem-d15s2-100 | w trzonie „w którego leczeniu” → „w którego leczeniu zachowawczym”; opcja „leków mukolitycznych” → „leków obkurczających błonę śluzową nosa” — przydatność mukolityków i punkcji w ostrym zapaleniu zatok jest sporna, więc w pierwotnej treści… |
| cem-d15s2-149 | opcja „1,3,5” → „1,2,3,5” — prawdziwe są stwierdzenia 1, 2, 3 i 5 (warunek równoległości korzeni nie ma pokrycia), a takiego zestawu nie było, więc CEM unieważnił pytanie; dopisanie jednej liczby do najbliższej opcji daje jeden poprawny… |
| cem-d15s2-164 | stwierdzenie 2 dopisano „bez względu na brzegi sieczne zachowanych zębów” — w odcinkach bocznych bez zębów płaszczyznę nadal odnosi się do linii Campera, więc bez tego dopowiedzenia stwierdzenie było częściowo prawdziwe obok stwierdzenia 1… |
| cem-d15s2-194 | trzon „Z badań … przeprowadzonych w okresie minionych 18 lat … wynosił około” → „Z ostatnich badań monitoringowych … wynosi około” — oryginał pytał o szereg z 18 lat, w którym odsetek zmieniał się w czasie (stąd unieważnienie), a dostępne… |
| cem-d21s1-060 | trzon „Po złamaniu szkliwa:” → „Po złamaniu szkliwa zęba mlecznego:” — trzon nie określał uzębienia, a dla zęba stałego obowiązuje kontrola po 6–8 tyg. (opcja D, 38% zdających); klucz CEM zachowany |
| cem-d21s1-127 | stw. 3 „zaburzone wydzielanie hormonów przedniego płata przysadki mózgowej” → „działanie niektórych leków (np. talidomidu)” — hormony przysadki należą do zaburzeń wewnątrzwydzielniczych, więc w pierwotnym brzmieniu do czynników… |
| cem-d21s2-019 | stwierdzenie 1 „laserowe źródło światła” → „źródło światła widzialnego” — DI-FOTI wykorzystuje wiązkę światła widzialnego, a laser (655 nm) należy do DIAGNOdentu, więc zestaw klucza zawierał wątpliwe stwierdzenie; klucz CEM bez zmian |
| cem-d21s2-032 | stwierdzenie 3 „uwalniają więcej fluoru niż szkło-jonomery modyfikowane żywicą” → „uwalniają więcej fluoru niż kompomery” — szkło-jonomery modyfikowane żywicą uwalniają fluor podobnie jak konwencjonalne, więc zestaw klucza zawierał fałsz,… |
| cem-d21s2-042 | trzon „nie wymaga” → „zgodnie z aktualnymi zaleceniami wymaga” — w wersji z przeczeniem wg obecnych zaleceń profilaktyki nie wymagają ani pacjenci z nadciśnieniem, ani z cukrzycą, ani z endoprotezami (trzy poprawne odpowiedzi); po… |
| cem-d22s1-113 | opcja „3,6” → „2,3,6” — bez wcześniejszej dokumentacji rozpoznanie wymaga łącznie krwawienia lub wysięku, kieszonki ≥6 mm i ubytku kości ≥3 mm; zestaw 3, 6 pomijał kryterium głębokości, a zestawu 2, 3, 6 nie było; klucz CEM zachowany |
| cem-d23s1-027 | opcja „2,4” → „tylko 1” — prawdziwe było tylko stwierdzenie 1, a takiego zestawu wśród opcji nie było; zachowanie klucza CEM wymagałoby uznania obrotu maszynowych NiTi za błąd |
| cem-d23s1-029 | „połączenia szkliwno-zębinowego” → „połączenia szkliwno-cementowego” — w pierwotnym brzmieniu trzon odpowiadał opisowi Si/Sta 3.1 (56% zdających), a klucz 3.2 opisuje ubytek sięgający połączenia szkliwno-cementowego; klucz CEM bez zmian |
| cem-d23s1-102 | trzon „Długotrwałe obserwacje wykazały, że leukoplakia ulega procesowi transformacji nowotworowej w:” → „Według WHO ryzyko transformacji nowotworowej leukoplakii, bez względu na jej typ, wynosi:” — w literaturze ryzyko waha się 0,1–17,5%,… |
| cem-d23s1-145 | opcja D „w okresie 10 lat” → „w okresie 40 lat” — przeżywalność ok. 95% po 10 latach jest dla koron metalowych prawdziwa, więc pytanie nie miało zdania fałszywego; po zmianie liczba przeczy zdaniu o okresie użytkowania ok. 20 lat |
| cem-d23s2-114 | trzon „jest odmianą:” → „jest uznawana za ciężką postać:” oraz opcja C „rumienia wysiękowego wielopostaciowego” → „zespołu Stevensa-Johnsona” — współcześnie TEN nie jest odmianą rumienia wielopostaciowego, a żadna inna opcja nie była… |
| cem-d24s1-015 | stwierdzenie 4 „literami A,B,C i D” → „literami XF, MF, F, FM, M i L” — w pierwotnym brzmieniu prawdziwe było tylko stwierdzenie 1 i żaden zestaw nie pasował; oznaczenia literowe ćwieków dodatkowych to XF, MF, F, FM, M, L |
| cem-d24s1-101 | trzon „Poziom hemoglobiny glikowanej” → „Poziom glukozy” — opcje podają przedziały glikemii na czczo w mmol/l, a HbA1c wyraża się w mmol/mol lub %; CEM w komentarzu stwierdził brak prawidłowej odpowiedzi |
| cem-d24s1-107 | trzon „Średnie ryzyko” → „Niskie ryzyko”; opcja „niehomogennej grubej” → „niehomogennej brodawkującej” — leukoplakia gruba jest odmianą homogenną, więc „niehomogenna gruba” nie istnieje, a średniego ryzyka nie przypisuje się żadnej… |
| cem-d24s1-148 | opcja D „braki międzyzębowe bez modyfikacji” → „braki skrzydłowe jednostronne bez modyfikacji” — klasa III Kennedy'ego obejmuje braki międzyzębowe z modyfikacją i bez niej, więc opcje C i D były obie poprawne; po zmianie D opisuje klasę II |
| cem-d24s2-005 | stwierdzenie 5 „badanie to można przeprowadzić metodą endometryczną” → „badanie to przeprowadza się w kanale osuszonym, bez płynu i środków smarnych” — w oryginale zdanie 5 było prawdziwe (drożność potwierdza się endometrem), więc żaden… |
| cem-d24s2-010 | w trzonie „fałszywe” → „prawdziwe” — pytanie unieważnione: fałszywe są 3 i 4, a takiego zestawu nie było wśród opcji; po zmianie jedynym poprawnym zestawem jest 1, 2, 5 |
| cem-d24s2-053 | opcja C „może polegać na występowaniu zębów eumorficznych i o nieprawidłowej budowie” → „polega wyłącznie na występowaniu zębów eumorficznych” — stara opcja C była prawdziwa obok klucza (40,6% zdających), a trzon nie dawał kryterium… |
| cem-d25s1-082 | w opcji c dodano „wyłącznie” — w pierwotnej treści wszystkie pięć stwierdzeń było prawdziwych (zakażenie, ciało obce i pozostawiony korzeń to potwierdzone czynniki ryzyka); litera klucza bez zmian |
| cem-d25s2-010 | stwierdzenie 2 „zdjęcie szwów u pacjenta po przebytym epizodzie IZW” → „ekstrakcja zęba u pacjenta po przebytym epizodzie IZW”; stwierdzenie 4 „wykonanie znieczulenia miejscowego do zabiegu ekstyrpacji miazgi u pacjenta z wrodzoną wadą… |
| cem-d25s2-012 | w trzonie usunięto „klasy II” (klasyfikacja bez pokrycia w źródłach, od niej zależało, czy zdanie 1 da się czytać jako prawdziwe); w zdaniu 2 „brak dolegliwości pochodzenia miazgowego” → „brak samoistnych dolegliwości bólowych pochodzenia… |
| cem-d26s1-061 | opcja A „puwz= 4” → „puwz= 3” — ząb 75 z próchnicą i wypełnieniem liczy się raz, więc puwz = 3; do trzonu dodano zdanie „Braki pozostałych zębów nie są następstwem próchnicy.”, bo przy brakach 54 i 64 przed fizjologiczną wymianą składowa u… |
| cem-d26s1-144 | trzon „pomocniczą linię CPC … a linią CPC” → „położenie brodawki przysiecznej i pierwszego dużego fałdu podniebiennego … a tymi punktami orientacyjnymi” (oraz literówka „miedzy” → „między”) — pojęcie linii CPC i wartości 8/10 mm nie mają… |
| cem-d26s1-146 | trzon „różnica ta wynosi” → „różnica ta, mierzona funkcjogramem w warunkach prawidłowych, wynosi” — wartość 0,3 mm pochodzi z pomiaru funkcjogramem w prawidłowych stawach, a bez tego zawężenia przedział 0,5–1,5 mm (różnica mierzona na… |
| cem-d26s2-054 | trzon „Selektywne usuwanie zębiny próchnicowej” → „Jednoetapowe częściowe usuwanie zębiny próchnicowej” — dla terminu „selektywne usuwanie” (ICCC) obronne były opcje b i c, a tekst nie używa tej nazwy; zawężenie do techniki z tekstu daje… |
| cem-p08s2-008 | w opcji B „do środowiskowych przyczyn” → „do genetycznych przyczyn” — w oryginale opcja B była prawdziwa (ekstrakcja zęba mlecznego i napromieniowanie to czynniki miejscowe defektów zdeterminowanych środowiskowo), więc dwie opcje były… |
| cem-p08s2-094 | w trzonie dodano „u chorego z wydłużonym wyrostkiem rylcowatym w badaniu radiologicznym”; literówka „stytalgii” → „stylalgii” — sam opis bólu pasował też do karotydynii, więc pytanie miało dwie obronne odpowiedzi |
| cem-p08s2-114 | trzon „zalecisz … stosowanie” → „zalecisz … jako najskuteczniejsze stosowanie” — przy zębach połączonych szyną zaleca się też nici specjalne (Super Floss), więc bez zawężenia prawdziwe byłyby stwierdzenia 2 i 5, a takiego zestawu nie ma;… |
| cem-p08s2-142 | stwierdzenie 5 „co najmniej równa długości części koronowej wkładu” → „co najmniej równa długości korzenia” — pierwotne brzmienie wynikało logicznie z prawdziwego stwierdzenia 4 (część koronowa wkładu leży wewnątrz korony), więc klucz… |
| cem-p09s1-020 | w trzonie dodano „o numeracji wyższej od 40 wg ISO” — pytanie unieważnione, bo przekrój zależy od rozmiaru (kwadrat 06–40, trójkąt powyżej 40); zawężenie zachowuje klucz z kolejki |
| cem-p09s1-041 | stwierdzenie 4 „pilniki niklowo-tytanowe” → „igły Lentulo” — w oryginale zdanie 4 było prawdziwe (maszynowe narzędzia NiTi, np. ProTaper SX, RaCe, K3 Orifice Opener, poszerzają ujścia), a zestawu 1, 2, 4 nie było; po zmianie klucz CEM 1, 2… |
| cem-p09s1-082 | opcja „2,3” → „1,2,3” — w pierwotnej treści żaden zestaw nie łączył trzech prawdziwych stwierdzeń |
| cem-p09s1-088 | „T2N2M0” → „T2N2cM0”, dodano „o głębokości naciekania do 5 mm”, w opcji d „> 2cm” → „> 2 cm i ≤ 4 cm” — w klasyfikacji TNM 8. wyd. cecha T zależy też od głębokości naciekania, a N2 obejmuje także pojedynczy węzeł > 3 cm i mnogie węzły po… |
| cem-p09s1-095 | z opcji b usunięto „chrzęstniakośluzak” (nie jest guzem zębopochodnym, przez co opcja b też była fałszywa); poprawiono literówki „włokniak” → „włókniak” |
| cem-p09s1-130 | stw. 1 „nieprawidłowym wykonywaniem fizjologicznych czynności” → „wydłużeniem łuku zębowego” — zaburzenia funkcji są wprost następstwem przedwczesnej utraty zębów, więc zestawy „2,1” i „4,2” były oba w pełni prawdziwe. |
| cem-p09s2-021 | stwierdzenie 2 „stanowi typ próchnicy przewlekłej” → „może dotyczyć zmian o przebiegu zarówno ostrym, jak i przewlekłym” — tekst ujmuje próchnicę zatrzymaną osobno od przebiegu ostrego i przewlekłego, więc oryginalne zdanie było fałszywe i… |
| cem-p09s2-072 | w trzonie dodano „w zębach stałych”, w opcji B dodano „rozległe” — według tekstów pokrycie bywa możliwe w punktowym obnażeniu próchnicowym i w powikłanym złamaniu korony zęba mlecznego, więc bez tych zawężeń także B i D dawały się bronić |
| cem-p09s2-141 | opcja D „zarówno w zwarciu ekscentrycznym” → „wyłącznie w zwarciu ekscentrycznym” — opcja była urwana (brak drugiego członu po „zarówno”), a od jej brzmienia zależała opcja E; minimalna zmiana jednego słowa daje pełne, jednoznacznie… |
| cem-p09s2-143 | opcja A dodano „wyłącznie” — korzenie spełniające kryteria filaru konwencjonalnego także mogą podpierać overdenture, więc bez kwalifikatora opcja A była prawdziwa obok E |
| cem-p09s2-170 | dodano „u nieprzytomnego pacjenta” — źródło podaje najczęstszą przyczynę dla pacjenta nieprzytomnego, a bez tego zawężenia przyczyna zależy od sytuacji (np. ciało obce u przytomnego). |
| cem-p10s1-018 | opcja A „pośredniego pokrycia miazgi” → „ostatecznego wypełniania kanałów zębów mlecznych” — w oryginale nie było opcji „niewskazanej”: MTA stosuje się do pokrycia pośredniego (klucz CEM sprzeczny z tekstem) i do wypełniania kanałów (opcja… |
| cem-p10s1-157 | opcja A „mukostatycznych” → „ekstensyjnych” — wycisk mukostatyczny to synonim anatomicznego, więc A i E były obie poprawne; podmieniono jeden dystraktor na odmianę wycisku czynnościowego |
| cem-p10s1-171 | „epinefryna dożylnie” → „epinefryna domięśniowo” — wytyczne zalecają adrenalinę domięśniowo, a dożylnie tylko w anafilaksji opornej i przez doświadczony personel. |
| cem-p10s1-194 | opcja B „tylko diagnostycznych” → „diagnostycznych” — słowo „tylko” wykluczało logicznie opcję zbiorczą, więc klucz był wewnętrznie sprzeczny; intencja pytania (pełny zakres działań) bez zmian |
| cem-p10s2-037 | opcja A „znana jest także pod nazwą premolaryzacji” → „poprzedza ją leczenie endodontyczne zachowywanej części zęba” — oryginalna opcja A była równie fałszywa jak klucz (premolaryzacja, czyli bikuspidacja, to odrębny zabieg z… |
| cem-p10s2-072 | w opcji B dodano „wyłącznie” — aktywna próchnica matki lub opiekuna jest jednym ze wskaźników ryzyka, więc bez zawężenia opcja B dawała się bronić i obok zestawu A, C poprawny byłby też A, B; po zmianie klucz CEM jest jedyny |
| cem-p10s2-077 | w opcji A „2-3 miesiące” → „2-3 lata”; w opcji B zamieniono kolejność segmentów („tylne i językowe bardziej zmienione niż policzkowe i przednie”) — w oryginale A i B były prawdziwe obok klucza (przerost po ok. 3 miesiącach, przewaga… |
| cem-p10s2-084 | opcja „4 do 6 tygodni” → „4 do 5 tygodni” — 6 tygodni było wspólną granicą dwóch przedziałów, więc obie opcje obejmowały wartość z dowodu; klucz CEM bez zmian |
| cem-p10s2-094 | opcja „brodawczak” → „liszaj płaski” — dla brodawczaków brakuje dowodów związku z rakiem jamy ustnej, więc obok choroby Bowena też nie były stanem przedrakowym (dwie odpowiedzi); liszaj płaski jest stanem przedrakowym w klasyfikacji… |
| cem-p10s2-097 | „wytrzeszczu gałki ocznej” → „obustronnego wytrzeszczu gałek ocznych” — bez strony wytrzeszczu opis pasował do ropowicy oczodołu i do zakrzepu zatoki jamistej, a objawy oponowe, obrzęk tarczy, zastój żylny i bradykardia przemawiają za… |
| cem-p10s2-104 | opcja „amputację korzenia z usunięciem przynależnej części korony zęba” → „chirurgiczne wydłużenie korony klinicznej zęba” — w trzonowcu żuchwy usunięcie korzenia z przynależną częścią korony to hemisekcja, więc opcja dublowała hemisekcję… |
| cem-p10s2-164 | opcja C „2,3,4,5,6” → „1,2,3,4,5,6” — analiza paralelometryczna dotyczy każdego uzupełnienia niezależnie od rodzaju, więc wyłączenie zębów sztyftowych nie miało oparcia i żaden zestaw nie był w pełni poprawny; epitezy (protezy zewnętrzne… |
| cem-p11s1-062 | opcja A „dolne rozpoczynają wyrzynanie wcześniej od górnych” → „górne rozpoczynają wyrzynanie wcześniej od dolnych” — sekwencja (M₁ przed M¹) potwierdzała starą opcję A obok klucza; po zamianie łuków opcja A jest fałszywa, klucz CEM… |
| cem-p11s1-068 | stwierdzenie 2 „krwawienie z kieszonki dziąsłowej” → „brak krwawienia z kieszonki dziąsłowej” — definicja wstrząsu wyklucza krwawienie z kieszonki, więc oryginalne stwierdzenie było fałszywe, a zestawu 1, 3 nie było wśród opcji; po… |
| cem-p11s1-074 | opcja „nie ma korelacji między wystąpieniem anomalii a brakiem stałego następcy” → „istnieje korelacja między wystąpieniem anomalii a brakiem stałego następcy” — brak następcy często towarzyszy zatopieniu, więc oryginalna opcja była drugim… |
| cem-p11s1-101 | opcja „T0N1M1” → „T5N1M1” — T0 (brak cech guza pierwotnego, np. przerzuty z nieznanego ogniska) jest pełnoprawną kategorią TNM, więc w pierwotnym brzmieniu żaden zapis nie był fałszywy; T5 nie istnieje. |
| cem-p11s1-102 | opcja „wzrost ciśnienia tętniczego krwi” → „uogólniona pokrzywka” — hipertensja figuruje wśród objawów kardiotoksyczności LAST, więc w pierwotnym brzmieniu każdy objaw mógł wystąpić. |
| cem-p11s1-109 | opcja „ropień przykoronowy” → „polekowy przerost dziąseł” — ropień przykoronowy to synonim ropnia okołokoronowego, czyli stanu ostrego, więc żadna opcja nie była poprawna; podmiana opcji klucza zachowuje literę klucza CEM |
| cem-p11s1-164 | opcja D „4,5” → „3,4” — trzon zawiera 4 stwierdzenia, a opcja odwoływała się do nieistniejącego stwierdzenia 5 (błąd arkusza lub parsowania); nowy zestaw jest fałszywy, klucz CEM c zachowany |
| cem-p11s1-193 | trzon „trendu zmian liczby zgonów” → „trendu zmian umieralności”; stwierdzenie 1 „ogólnej liczby zgonów” → „natężenia zgonów (umieralności ogólnej)”; w stwierdzeniach 4 i 5 „redukcji ogólnej liczby zgonów” → „redukcji umieralności ogólnej”… |
| cem-p11s2-042 | w opcji A „zazwyczaj jest wysłana nabłonkiem” → „nigdy nie jest wysłana nabłonkiem” — oba podręczniki opisują kanał przetoki jako wysłany nabłonkiem, więc oryginalna opcja A była prawdziwa i pytanie nie miało zdania fałszywego; po zmianie… |
| cem-p11s2-062 | stwierdzenie 2 „zespole Turnera” → „niedoczynności tarczycy” — zespół Turnera należy do przyczyn wczesnego, a nie opóźnionego wyrzynania, więc zestaw z kluczem CEM był błędny, a prawdziwego zestawu 1, 3 nie było; podmiana jednego… |
| cem-p11s2-075 | dodano „maksymalnie” (pół ampułki też jest bezpieczne) oraz „bez dodatku środka obkurczającego naczynia” — limit zależy od wazokonstryktora, a dla lidokainy z wazokonstryktorem teksty podają różne limity dla dzieci (4,5 mg/kg i 7 mg/kg),… |
| cem-p11s2-086 | opcja „1,3,4” → „tylko 5” — objawy 1–4 opisano w ostrym ropnym zapaleniu kości, a obraz kości marmurkowatej w zapaleniu wtórnie przewlekłym; żaden pierwotny zestaw nie odpowiadał temu podziałowi (przyczyna unieważnienia). |
| cem-p11s2-165 | opcje B „40-50 kg” → „40-60 kg” i C „50-80 kg” → „60-80 kg” — wartość 400–600 N (ok. 41–61 kg) nie mieściła się w żadnym przedziale; po zmianie jeden przedział odpowiada jej w całości |
| cem-p12s1-014 | trzon „Wskaż, w jakim celu stosowany jest preparat EDTA w leczeniu endodontycznym?” → „Wskaż, w jakim celu stosowany jest roztwór EDTA w końcowym płukaniu kanału po zakończeniu jego opracowania?” — bez zawężenia prawdziwe były co najmniej… |
| cem-p12s1-086 | stw. 4 „może dochodzić do zaburzeń” → „nie dochodzi do zaburzeń” — uszkodzenie zwoju wprost zaburza czynność gruczołów łzowych, nosowych i podniebiennych, więc w pierwotnym brzmieniu prawdziwe były 2, 3, 4, 5, a takiego zestawu nie było. |
| cem-p12s1-132 | stwierdzenie 5 „rysów twarzy” → „grupy krwi pacjenta” — morfologia twarzy wpływa na wybór leczenia stłoczeń granicznych (ekspansja przy twarzy szerokiej, ekstrakcje przy wąskiej), więc zestaw 1, 5 był równie obronny jak klucz; nowe… |
| cem-p12s1-141 | opcja „2,3,4,6” → „2,3,4,5,6” — stwierdzenie 5 jest prawdziwe (część skośna ogranicza ruchy doprzednie), a żaden zestaw nie łączył 5 z 6. |
| cem-p12s1-156 | stwierdzenie 1 „długością 6 mm” → „długością 2 mm”, stwierdzenie 3 „głębokością 2 mm” → „głębokością 0,2 mm” — obie wartości przesunięte poniżej progów minimalnych, by zestaw 2,4 zamierzony przez CEM był jedynym poprawnym |
| cem-p12s1-164 | opcja C „2,0-25 kg” → „2-25 kg” — zapis „2,0” przy górnej granicy bez przecinka wyglądał na literówkę; odczytano go jako przedział 2–25 kg, który obejmuje siły żucia użytkowników protez całkowitych i pozostaje kluczem CEM |
| cem-p12s2-014 | w trzonie dodano „nieinwazyjnym”, „stan miazgi” → „żywotność miazgi” — ten sam akapit nazywa test cięcia zębiny „najbardziej wiarygodnym”, a przepływomierz Dopplera „najbardziej obiektywną oceną żywotności”, więc bez zawężenia obie opcje… |
| cem-p12s2-091 | opcja „szkliwiak desmoplastyczny” → „szkliwiak obwodowy” — desmoplastyczny to typ histologiczny klasycznego szkliwiaka bez odrębnej oceny agresywności, więc nie dało się rozstrzygnąć między nim a postacią litą. |
| cem-p12s2-092 | „ksenoftalmia” → „kseroftalmia” w opcjach b, d, e — literówka; termin to kseroftalmia (suchość oka). |
| cem-p12s2-093 | skrót „GMT” → „górnego masywu twarzy” w opcjach b, c, d — skrót nierozwinięty w treści. |
| cem-p12s2-097 | opcja „1,4,5” → „1,3,5” — prawdziwe są stwierdzenia 1, 3 i 5, a takiego zestawu nie było; stwierdzenie 4 w kluczu przeczyło wymogom transportu materiału. |
| cem-p12s2-099 | stw. 5 „najrzadziej” → „najczęściej” — torbiel zawiązkowa rozwija się najczęściej wokół korony zatrzymanego dolnego zęba mądrości, więc „najrzadziej” było fałszem, a bez stw. 5 nie było zestawu 1, 2, 3, 4 (przyczyna unieważnienia). |
| cem-p12s2-113 | opcja „stan zapalny niewspółmierny do ilości złogów nazębnych” → „szybka utrata kości wyrostka zębodołowego” — niewspółmierność złogów do destrukcji jest w konsensusie z 1999 r. cechą drugorzędową, więc pytanie miało dwie poprawne… |
| cem-p12s2-153 | opcja D „żwaczy, skrzydłowych bocznych i dwubrzuścowych” → „żuchwowo-gnykowych, bródkowo-gnykowych i dwubrzuścowych” — opcje B i D były identyczne (błąd importu lub arkusza); podmieniono duplikat na zestaw mięśni opuszczających żuchwę |

## NIE-DO-NAPRAWY (nieaktywne)

- **cem-d13s1-065**: Klucz opiera się na klasycznym podziale radiologicznym okresów rozwoju korzenia, którego źródła nie opisują, a jedyny dostępny podział (Ketterl) łączy ściany równoległe z korzeniem przed osiągnięciem fizjologicznej długości, więc stwierdzenia 1 i 4 wzajemnie się wykluczają, a 5 i 6 nakładają się bez możliwości rozstrzygnięcia cytatem.
- **cem-d14s2-071**: Źródła potwierdzają tylko zanik blaszki zbitej przy zgryzie urazowym i w nadczynności przytarczyc; prawdziwość stwierdzeń o białaczce, nadczynności tarczycy i okresie wyrzynania (od której zależy wybór między kluczem a „wszystkie wymienione”) nie ma pokrycia, więc żadnej minimalnej poprawki nie da się obronić dowodem.
- **cem-d15s2-008**: Bez zdjęcia nie wiadomo, jaki typ resorpcji przedstawiono, a uraz, leczenie ortodontyczne, endodontyczne, wybielanie i replantacja są udokumentowanymi przyczynami resorpcji, więc słownego opisu nie da się uczciwie odtworzyć z klucza.
- **cem-d23s1-146**: Pytanie unieważnione, a dostępne teksty zalecają przy zniszczeniu ponad 50% wkład z włókna, przy całkowitym wkład ze stopów złota i nie podają wskazań do indywidualnych wkładów ceramicznych, więc żadnej minimalnej zmiany nie da się obronić dowodem.
- **cem-d23s2-004**: Pytanie unieważnione przez CEM: stwierdzenie 1 przeczy tekstowi (przedłużające się leczenie otwarte sprzyja zakażeniu), a stwierdzenia 2–4 (immunoglobuliny, polipeptydy śliny, torbiele) nie mają pokrycia, więc nie da się ustalić zamierzonego zestawu bez zmyślania treści.
- **cem-d23s2-015**: Pytanie unieważnione przez CEM: osiem stwierdzeń o wskazaniach do wymiany wypełnienia bez listy wskazań w piśmiennictwie, które przy szczelinie bez aktywnej próchnicy przedkłada naprawę nad wymianę; minimalna poprawka nie daje jednego obronionego zestawu.
- **cem-p11s1-066**: Trzon błędnie łączy przyspieszoną resorpcję z wypadaniem (w hipofosfatazji zęby wypadają z korzeniami bez resorpcji), a przedwczesną utratę zębów opisuje się też w zespole Downa i cherubizmie, więc jedna poprawna opcja wymagałaby przebudowy trzonu i kilku stwierdzeń.
- **cem-p11s1-088**: Klucz opiera się na przestarzałym zakazie szycia u chorych na hemofilię (WFH zaleca szycie), a status cukrzycy i nadciśnienia jako wskazań do szycia nie jest opisany w źródłach, więc żadna minimalna zmiana nie daje jednego zestawu z dowodem.

## Bezpieczeństwo
- **Zmień hasło do bazy Supabase**: zostało wcześniej ujawnione w czacie.
