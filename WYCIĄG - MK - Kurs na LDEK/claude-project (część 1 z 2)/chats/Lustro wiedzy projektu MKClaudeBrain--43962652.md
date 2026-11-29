# Lustro wiedzy projektu MKClaudeBrain

## Human

Dokończ lustro wiedzy projektu w repo miuoshk/MKClaudeBrain. Twój zakres: indeksy 0–69.

1. Dodaj repo miuoshk/MKClaudeBrain (dostęp push) i sklonuj je. Przeczytaj CLAUDE.md i 20-kurs-na-ldek/wiedza-projektu/README.md.
2. Z tabeli „Indeks” w README weź tylko wiersze ze statusem „DO SKOPIOWANIA” i indeksem z Twojego zakresu. Wiersze „kopia” i „gdzie indziej” pomijasz.
3. Każdy taki dokument odczytaj narzędziem Projects (project_read, ścieżka z kolumny „Dokument w projekcie”). Zapisz go pod ścieżką z kolumny „W lustrze / gdzie indziej”, licząc względem 20-kurs-na-ldek/wiedza-projektu/.
   - Treść 1:1, znak w znak: polskie litery, cudzysłowy typograficzne, białe znaki, końcowa nowa linia.
   - Nic nie streszczasz, nie poprawiasz, nie formatujesz i nie dopisujesz nagłówków. JSON, SQL, py, sh i html też dokładnie.
   - Jeśli narzędzie zapisze treść do pliku lokalnego, skopiuj go przez cp, nie przepisuj ręcznie.
4. Co 10 plików: uruchom `python3 20-kurs-na-ldek/wiedza-projektu/_status.py`, zrób commit „Lustro wiedzy: indeksy X–Y” i push na main. Przy odrzuceniu: git fetch --depth=20 origin main, potem rebase, potem push. Nie ruszaj plików spoza wiedza-projektu/ poza README.md, który przelicza skrypt.
5. Zanim zapiszesz plik, sprawdź go pod kątem sekretów (klucze API, tokeny, hasła, numery kont). Jeśli coś znajdziesz, nie commituj tego pliku i napisz mi, który to.
6. Gdy okno zacznie się zapełniać: commit i push tego, co masz, a potem napisz, od którego indeksu trzeba zacząć w kolejnym czacie.
Na koniec podaj: ile plików skopiowane, ile zostało w Twoim zakresie i wynik _status.py.

## Assistant

Dodaję repo MKClaudeBrain z dostępem push, klonuję je i przechodzę przez Twój zakres 0–69.

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used Projects]_

**Claude created `RAPORT-KONCOWY-CEM-UFO-ARKUSZE.md`**

```markdown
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

```

_[Claude used Projects]_

**Claude created `RAPORT-IMPORT-ARKUSZY-CEM.md`**

```markdown
# Import arkuszy CEM: stan po imporcie (2026-11-06)

## Liczby
- 27 arkuszy po 200 pytań (LDEP 2008 jesień → LDEK 2026 jesień) = 5400 wystąpień z numerem; wszystkie sesje `is_published = false`
- dodatkowo ~850 starych adnotacji bez numeru (2017–2020, 2023-s3 itd.) — widok je chowa, gdy sesja ma pełny arkusz
- statystyki CEM (rozkład %, rpbi, trudność, moc różnicująca) ma 3558 z 3600 wystąpień LDEK; LDEP nie ma statystyk (PDF-y ich nie dają)
- 3298 nowych pytań: nieaktywne, w poczekalniach `INBOX--…`, `explanation_status = missing`
- 282 kandydatów do decyzji „to samo / inne” w `cem_dedup_candidates` (111 z podobieństwem ≥ 0,9)
- 33 obrazki w `question-images/cem/`

## Kolejka UFO (nowe pytania wg przedmiotu)
| Przedmiot | Nowe |
|---|---|
| Stomatologia zachowawcza (+ endo) | 885 (+1) |
| Stomatologia dziecięca | 461 |
| Chirurgia stomatologiczna | 451 |
| Protetyka | 447 |
| Ortodoncja | 306 |
| Bioetyka i prawo medyczne | 159 |
| Medycyna ratunkowa | 140 |
| Orzecznictwo | 133 |
| Choroby błony śluzowej | 125 |
| Periodontologia | 112 |
| Zdrowie publiczne | 78 |

Uwaga: ZAC i END na arkuszu to jeden blok (1–46), więc endodoncja wylądowała w zachowawczej. Rozdział przy UFO.

## Poprawka po imporcie
- pytania „wskaż kolejność” (opcje typu `3,2,1,5,4`) były sklejane, bo kanon sortował cyfry → teraz zachowuje kolejność; 3 klucze przestawione na właściwe (pro-26-086, mra-03-026 ×2)
- 10 pytań LDEP źle sparsowanych z PDF (skróty bakterii, ucięte opcje, tekst instrukcji w opcji) — treść podmieniona
- `cem-p10s1-100` (płynotok, Le Fort) przywrócone do chirurgii

## Klucze do przejrzenia przez redakcję (48 pytań, 66 wystąpień)
Klucz CEM z arkusza ≠ klucz w naszym banku. Tryb egzaminu liczy wynik **wg klucza CEM z danego arkusza**, a wyjaśnienie z banku opisuje **nasz** klucz, więc student zobaczy sprzeczność. Każde trzeba rozstrzygnąć.

### A. Prawdopodobnie błąd w naszym banku (CEM ≥ 55% trafień, nasz klucz mało wybierany) — 21
| ID | Sesje | CEM | nasz | % CEM | % nasz |
|---|---|---|---|---|---|
| chs-05-207 | 2022-s1, 2026-s1, 2026-s2 | b | e | 98,8 | 1,5 |
| chs-05-228 | 2022-s2 | d | b | 93,4 | 2,2 |
| chs-04-193 | 2021-s1, 2021-s2 | e | d | 93,3 | 6,3 |
| zac-17-17-232 | 2021-s2 … 2026-s2 (6×) | b | c | 91,0 | 21,6 |
| slu-05-019 | 2023-s1 | c | d | 89,6 | 4,6 |
| chs-05-243 | 2023-s1 | c | e | 85,4 | 8,7 |
| mra-04-023 | 2023-s2, 2026-s1 | e | b | 84,9 | 28,6 |
| slu-08-059 | 2025-s1 | a | b | 81,3 | 10,1 |
| chs-12-157 | 2021-s1, 2021-s2, 2025-s1, 2026-s2 | b | a | 81,1 | 15,1 |
| ort-03-213 | 2023-s1, 2023-s2, 2024-s2, 2026-s1 | e | c | 80,9 | 60,2 |
| zac-14-14-218 | 2024-s1 | a | b | 73,5 | 16,5 |
| chs-11-034 | 2025-s1 | b | d | 72,2 | 14,9 |
| chs-12-265 | 2024-s2 | e | c | 71,5 | 10,9 |
| chs-09-216 | 2022-s2 | c | e | 70,2 | 9,8 |
| chs-10-050 | 2024-s2 | d | c | 66,1 | 12,1 |
| pro-13-029 | 2021-s1, 2021-s2 | c | a | 65,4 | 19,0 |
| pro-12-041 | 2024-s2 | c | a | 63,2 | 7,7 |
| chs-04-221 | 2024-s2 | c | d | 61,7 | 12,4 |
| chs-05-257 | 2025-s1 | d | c | 59,8 | 21,1 |
| chs-05-208 | 2026-s1 | a | e | 59,6 | 18,2 |
| chs-12-212 | 2022-s2 | d | c | 57,3 | 10,3 |

### B. Niejasne (oba klucze słabo wybierane albo podobnie) — 12
chs-04-209 (CEM b / nasz d), ped-13-134 (a/c), ped-06-109 (a/d), zac-04-242 (d/b), chs-12-219 (e/b), chs-04-206 (c/e), ort-05-078 (e/a), ort-08-104 (b/c), pro-03-056 (b/a), chs-07-127 (a/c), chs-12-220 (a/e), cem-p10s1-119 (LDEP 2010-s1 e, LDEP 2011-s2 b — CEM sam niespójny)

### C. Zdający wybierali nasz klucz, CEM ma inny (zmiana klucza po odwołaniach / pytanie de facto unieważnione) — 15
pro-20-036 (CEM a / nasz c, nasz 74,6%), ped-14-052 (c/d), pro-11-066 (c/a), chs-12-221 (b/c, moc różn. 0), chs-12-217 (c/d), end-21-013 (d/a), ped-07-123 (a/b), slu-08-044 (d/b), zac-04-234 (c/e, moc różn. 0), zac-16-16-141 (c/d), chs-12-206 (c/a), chs-12-273 (b/c, nasz 83%), chs-12-214 (b/d), cem-d21s2-056 (2021-s2 b, 2023-s1 d — CEM niespójny), ped-07-113 (b/e, trudność i moc różn. = 0 → najpewniej unieważnione; do oznaczenia jako `is_voided`)

## Co dalej
1. Redakcja: A → poprawić klucz + wyjaśnienie w banku; C → zostawić nasz, w UFO dopisać „klucz CEM w sesji X: …”; ewentualnie oznaczyć jako unieważnione
2. Dedup: 282 kandydatów (`cem_resolve_dedup`)
3. UFO dla 3298 nowych → przeniesienie z poczekalni do tematów (`cem_classify_question`) → aktywacja
4. Publikacja sesji (`cem_set_session_published`), gdy `cem_session_readiness` pokaże komplet

```

_[Claude used Projects]_

**Claude created `13_cem_order_canon_mapkey.sql`**

```sql
-- 13: zapis zmian wdrożonych bezpośrednio po imporcie arkuszy (2026-11-05/06)
--  * cem_qopt_canon_keep_order: opcje cyfrowe ("3,2,1,5,4") zachowują KOLEJNOŚĆ — wcześniej sortowane,
--    przez co pytania „wskaż kolejność” sklejały różne opcje w jedną (26 pytań, błędne klucze)
--  * cem_map_key_prefer_exact: przy kilku opcjach o tym samym kanonie wygrywa dosłownie ta sama treść, potem ta sama litera
--  * poprawka 34 pozycji (fix2): ponowny import 15 pozycji LDEK + 19 pozycji LDEP (10 źle sparsowanych z PDF)
--  * ręcznie: cem-p10s1-100 (płynotok, Le Fort) wraca do chirurgii po reimporcie

create or replace function public.qopt_canon(p text) returns text
language sql immutable parallel safe set search_path = '' as $$
  select case when s ~ '^[0-9 ,;.]+$' and s ~ '[0-9]' then
    'N:' || (select string_agg(d, '|' order by ord)
               from regexp_split_to_table(btrim(regexp_replace(s, '[^0-9]+', ' ', 'g')), ' ') with ordinality t(d, ord)
              where d <> '')
  else public.qtext_norm(p) end
  from (select regexp_replace(lower(coalesce(p, '')),
          '(^|[^[:alpha:]])(tylko|wyłącznie|i|oraz|odpowiedzi?)(?=[^[:alpha:]]|$)', '\1 ', 'g') as s) x
$$;

-- content_hash_v3 przeliczony (drop + add generated as public.question_fingerprint_v3("text", options))
-- private.cem_map_key: order by (znormalizowana treść identyczna) desc, (ta sama litera) desc limit 1
-- Pełne treści w historii migracji Supabase (list_migrations).

```

_[Claude used Projects]_

**Claude created `prep_ldek_crawler.py`**

```python
import json, glob, re, html, os, sys
SRC = "/mnt/user-data/uploads/Ldeki i LDEPy/cem_ldek_tools/cem_ldek"
SUP = str.maketrans("0123456789+-−()", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁽⁾")
SUB = str.maketrans("0123456789+-()", "₀₁₂₃₄₅₆₇₈₉₊₋₍₎")

def html_to_text(h):
    if h is None: return ""
    h = re.sub(r'<sup>(.*?)</sup>', lambda m: (re.sub('<[^>]+>','',m.group(1)).translate(SUP) if re.fullmatch(r'[0-9+\-−()]+', re.sub('<[^>]+>','',m.group(1))) else '^'+re.sub('<[^>]+>','',m.group(1))), h, flags=re.S|re.I)
    h = re.sub(r'<sub>(.*?)</sub>', lambda m: (re.sub('<[^>]+>','',m.group(1)).translate(SUB) if re.fullmatch(r'[0-9+\-()]+', re.sub('<[^>]+>','',m.group(1))) else '_'+re.sub('<[^>]+>','',m.group(1))), h, flags=re.S|re.I)
    h = re.sub(r'<br\s*/?>', '\n', h, flags=re.I)
    h = re.sub(r'</p>\s*<p[^>]*>', '\n', h, flags=re.I)
    h = re.sub(r'<img[^>]*>', '', h, flags=re.I)
    h = re.sub(r'<[^>]+>', '', h)
    t = html.unescape(h)
    t = t.replace(' ', ' ').replace('\xa0', ' ').replace('​','')
    t = re.sub(r'[ \t]+', ' ', t)
    t = '\n'.join(l.strip() for l in t.split('\n'))
    t = re.sub(r'\n{3,}', '\n\n', t).strip()
    return t

POT = re.compile(r'\s*Prawidłowa odpowiedź to\s*:?\s*$', re.I)

def clean_stem(r):
    t = html_to_text(r.get('stem_html') or r.get('stem'))
    t = POT.sub('', t).rstrip()
    lines = t.split('\n')
    out=[]; first_item=True
    for l in lines:
        if re.match(r'^\d+\)\s', l):
            l = re.sub(r'[;,]\s*$', '', l)
            l = re.sub(r'\.\s*$', '', l) if not re.search(r'\b(?:np|itp|itd|tzw|ok|r|godz|min|mg|ml)\.$', l) else l
            if first_item and out and out[-1] != '':
                out.append('')
            first_item=False
        out.append(l)
    return '\n'.join(out).strip()

def clean_opt(s):
    t = html_to_text(s)
    t = re.sub(r'\s*\.\s*$', '', t) if not re.search(r'\b(?:np|itp|itd|tzw|ok)\.$', t) else t
    return t.strip()

sessions=[]; items_all={}
for f in sorted(glob.glob(SRC+'/LDEK_*.jsonl')):
    name = os.path.basename(f)[:-6]
    rows=[json.loads(l) for l in open(f)]
    y=rows[0]['session_year']; s=rows[0]['session_season']
    items=[]
    for r in sorted(rows, key=lambda r:r['question_no']):
        opts = r.get('options_html') or r['options']
        key = (r.get('correct_raw') or '').strip().upper()
        voided = key not in list('ABCDE')
        comments=[]
        for c in r.get('currency_comments') or []:
            for part in re.split(r'(?=Uwaga \d+:)', re.sub(r'\s+',' ', c.get('text') or '').strip()):
                part=part.strip()
                if part: comments.append(part)
        st = r.get('stats') or {}
        items.append({
            'number': r['question_no'],
            'text': clean_stem(r),
            'options': [{'id': k.lower(), 'text': clean_opt(opts[k])} for k in sorted(opts)],
            'correct_option_id': None if voided else key.lower(),
            'is_voided': voided,
            'cem_question_id': str(r.get('cem_question_id') or ''),
            'stats': {'pct': {k.lower(): v for k,v in (st.get('pct') or {}).items()},
                      'rpbi': {k.lower(): v for k,v in ((st.get('rpbi') or (st.get('extra_columns') or {}).get('rpbi')) or {}).items()},
                      'difficulty_index': st.get('difficulty_index'),
                      'discrimination_index': st.get('discrimination_index')},
            'comments': comments,
            'images': [i.get('local_path') for i in r.get('images') or []],
        })
    sessions.append({'name':name,'year':y,'season':s,'cem_sesja':rows[0]['cem_sesja']})
    items_all[name]=items
json.dump({'sessions':sessions,'items':items_all}, open('ldek_clean.json','w'), ensure_ascii=False)
print(len(sessions), sum(len(v) for v in items_all.values()))
it = items_all['LDEK_2025_jesien'][0]; print(json.dumps(it, ensure_ascii=False, indent=1)[:1500])
print(sum(1 for v in items_all.values() for i in v if i['is_voided']), 'uniewaznionych')
print(sum(1 for v in items_all.values() for i in v if i['images']), 'z obrazkami')

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude created `parse_ldep.py`**

```python
import re, subprocess, json, sys, os
SRC = "/mnt/user-data/uploads/Ldeki i LDEPy/LDEPy poprzednie egzaminy"
HDR = re.compile(r'^\s*(L-DEP|L‐DEP)\b.*$|^\s*(WERSJA\s+I+)?\s*(luty|wrzesień|jesień|wiosna|styczeń|marzec)?\s*\d{4}\s*$|^\s*-\s*\d+\s*-\s*$')
def layout_text(pdf):
    return subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
def segments(line):
    out=[];
    for m in re.finditer(r'\S(?:.*?\S)?(?=\s{3,}|$)', line):
        out.append((m.start(), m.group(0)))
    return out
MARK_OPT = re.compile(r'^([A-E])\.\s+(.*)$|^([A-E])\.$')
MARK_LIST = re.compile(r'^(\d{1,2})\)\s*(.*)$')
MARK_LLIST = re.compile(r'^([a-j])\)\s*(.*)$')
LOW='a-ząćęłńóśźż'
def joinw(a, b):
    a=a.strip(); b=b.strip()
    if not a: return b
    if re.search(r'['+LOW+r']-$', a) and re.match(r'['+LOW+r']', b) and not re.search(r'\d-$', a):
        return a[:-1] + b
    return a + ' ' + b
def split_inline(seg_text):
    # "A. stożkowaty. B. wgłobiony." -> kolejne opcje.
    # Nowa opcja: litera dalsza niż bieżąca, poprzedzona kropką/średnikiem/szerokim odstępem
    # (bez spacji: tylko po kropce za małą literą, np. "nadliczbowe.D. hipodoncję").
    # Skrót po przecinku ("P. gingivalis, C. rectus") NIE jest nową opcją.
    parts=[]; start=0; cur=seg_text[0]
    for m in re.finditer(r'(\s*)(?=([A-E])\.\s)', seg_text):
        pos=m.start(); L=m.group(2)
        if pos == 0 or L <= cur: continue
        sp=m.group(1); before=seg_text[:pos]
        if sp == '':
            if not re.search(r'[a-ząćęłńóśźż]\.$', before): continue
        elif not (before.rstrip().endswith(('.', ';', ':')) or len(sp) >= 2):
            continue
        parts.append(seg_text[start:pos].strip()); start=m.end(1); cur=L
    parts.append(seg_text[start:].strip())
    return parts
def parse(pdf):
    txt = layout_text(pdf)
    lines = [l.rstrip() for l in txt.split('\n')]
    # od pierwszego "Nr 1."
    blocks={}; cur=None
    for l in lines:
        if HDR.match(l) and not re.search(r'Nr\s+\d+\.', l): continue
        if re.search(r'Weź teraz drugą kartę|na niej będziesz zaznaczał|od Nr 101 do Nr 200', l): continue
        if re.match(r'^\s*(INSTRUKCJA|Życzymy|Powodzenia)', l): pass
        m = re.match(r'^\s*Nr\s+(\d{1,3})\.\s*(.*)$', l)
        if m:
            cur=int(m.group(1)); blocks.setdefault(cur, []);
            blocks[cur].append(' '*(len(l)-len(l.lstrip()))+ m.group(2)); continue
        if cur is not None: blocks[cur].append(l)
    res={}
    for n, bl in blocks.items():
        stem=[]; opts={}; items={}; litems={}; tail=[]
        cols=[]  # lista (x, kind, key)
        phase='stem'
        for l in bl:
            if not l.strip(): continue
            segs = segments(l)
            for x, s in segs:
                if re.match(r'^[A-E]\.\s', s): sub = split_inline(s)
                elif re.match(r'^(\d{1,2}|[a-j])\)\s', s): sub = re.split(r'(?<=[;.])\s*(?=(?:\d{1,2}|[a-j])\)\s)|\s+(?=[a-j]\)\s)', s) if re.match(r'^\d', s) else re.split(r'(?<=[;.])\s*(?=(?:\d{1,2}|[a-j])\)\s)', s)
                else: sub = [s]
                for j, t in enumerate(sub):
                    xx = x if j==0 else l.find(t, x)
                    if xx < 0: xx = x + 1 + j
                    mo = MARK_OPT.match(t); ml = MARK_LIST.match(t)
                    if mo:
                        k = mo.group(1) or mo.group(3); opts[k]=(mo.group(2) or '').strip()
                        cols=[c for c in cols if c[1]!='opt' or abs(c[0]-xx)>2] + [(xx,'opt',k)]; phase='opt'
                    elif ml and phase!='opt' and len(t)>0:
                        k=int(ml.group(1)); items[k]=ml.group(2).strip()
                        cols=[c for c in cols if c[1] not in ('list','llist') or abs(c[0]-xx)>2] + [(xx,'list',k)]; phase='list'
                    elif MARK_LLIST.match(t) and phase!='opt':
                        m2=MARK_LLIST.match(t); k=m2.group(1); litems[k]=m2.group(2).strip()
                        cols=[c for c in cols if c[1] not in ('list','llist') or abs(c[0]-xx)>2] + [(xx,'llist',k)]; phase='list'
                    else:
                        if phase=='stem' or not cols:
                            stem.append(t.strip())
                        else:
                            # kontynuacja: najbliższa kolumna na lewo (albo pierwsza)
                            kinds=('opt',) if phase=='opt' else ('list','llist')
                            cand=[c for c in cols if c[1] in kinds and c[0]<=xx+2]
                            if phase=='list' and re.match(r'^(Prawidłowa odpowiedź|Wskaż|Które)', t):
                                tail.append(t.strip()); continue
                            if not cand: cand=[c for c in cols if c[1] in kinds]
                            if phase=='list' and xx < min(c[0] for c in cand)-2 and not tail and False: pass
                            mx=max(c[0] for c in cand)
                            band=[c for c in cand if c[0] >= mx-8]
                            c=band[-1]
                            if c[1]=='opt': opts[c[2]]=joinw(opts[c[2]], t)
                            elif c[1]=='llist': litems[c[2]]=joinw(litems[c[2]], t)
                            else: items[c[2]]=joinw(items[c[2]], t)
        st='';
        for piece in stem: st=joinw(st, piece)
        res[n]={'stem':st,'items':items,'litems':litems,'opts':opts,'tail':' '.join(tail)}
    return res
def fmt(q):
    t = re.sub(r'\s+',' ', q['stem']).strip()
    t = re.sub(r'(\w)- (\w)', r'\1-\2', t)
    if q['items']:
        its=[f"{k}) {re.sub(r'[;,.]\s*$','',re.sub(r'\s+',' ',v)).strip()}" for k,v in sorted(q['items'].items())]
        t = t + '\n\n' + '\n'.join(its)
        if q.get('litems'):
            t += '\n\n' + '\n'.join(f"{k}) {re.sub(r'[;,.]\s*$','',re.sub(r'\s+',' ',v)).strip()}" for k,v in sorted(q['litems'].items()))
        tail = re.sub(r'\s*Prawidłowa odpowiedź to\s*:?\s*$','',q['tail'],flags=re.I).strip()
        if tail: t += '\n\n' + tail
    opts=[{'id':k.lower(),'text':re.sub(r'\s*\.\s*$','',re.sub(r'\s*Weź teraz drugą kartę.*$','',re.sub(r'\s+',' ',v))).strip()} for k,v in sorted(q['opts'].items())]
    return t, opts
def keys(pdf):
    txt=subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
    k={}
    for l in txt.split('\n'):
        toks=l.split()
        # pary (nr, odp) albo trójki (nr, odp, nrII)
        i=0
        while i < len(toks)-1:
            if toks[i].isdigit() and re.fullmatch(r'[A-EX]', toks[i+1]):
                k[int(toks[i])]=toks[i+1]; i+=3 if (i+2<len(toks) and toks[i+2].isdigit() and 'II' in txt[:400]) else 2
            else: i+=1
    return k
if __name__=='__main__':
    allres={}
    for code in ['08D2','09D1','09D2','10D1','10D2','11D1','11D2','12D1','12D2']:
        q=parse(os.path.join(SRC,code+'.pdf')); k=keys(os.path.join(SRC,code+'_klucz.pdf'))
        bad=[n for n in range(1,201) if n not in q or len(q[n]['opts'])!=5]
        lists=[n for n in q if q[n]['items'] and sorted(q[n]['items'])!=list(range(1,max(q[n]['items'])+1))]
        print(code, 'pytan', len(q), 'klucz', len(k), 'zle_opcje', bad[:15], len(bad), 'dziury_w_listach', lists[:10], len(lists), 'X', [n for n,v in k.items() if v=='X'])
        allres[code]={'q':{n:dict(zip(('text','options'),fmt(v))) for n,v in q.items()},'k':k}
    json.dump(allres, open('ldep_raw.json','w'), ensure_ascii=False)

```

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude created `12_cem_knn_index_and_stats_payload.sql`**

```sql
-- 12: zapis zmian wdrożonych bezpośrednio (migracje cem_trgm_gist_knn_index, cem_knn_subject_rerank, cem_exam_stats_in_payload)
--  * indeks GiST na lower(questions.text) dla wyszukiwania najbliższych sąsiadów (operator <->)
--  * private.cem_knn_subject(text, options): 40 kandydatów z indeksu -> ranking po rdzeniu + opcjach -> głos 7 najlepszych
--  * get_cem_exam_sheet / save_cem_exam_answer zwracają cem_stats i cem_comments po odsłonięciu odpowiedzi
--  * v_question_cem_history zawiera difficulty_index per sesja
-- Pełne treści funkcji są w historii migracji Supabase (list_migrations); plik 11 zawiera aktualny import_cem_sheet_v2.

create index if not exists questions_text_trgm_gist on public.questions
  using gist (lower("text") extensions.gist_trgm_ops);

create or replace function private.cem_knn_subject(p_text text, p_options jsonb default null)
returns text language sql stable set search_path = '' as $$
  with cand as (
    select q0."text", q0.options, q0.topic_id
      from public.questions q0
      join public.topics t0 on t0.id = q0.topic_id
      join public.subjects s0 on s0.id = t0.subject_id
     where s0.product = any (private.cem_exam_products())
     order by lower(q0."text") operator(extensions.<->) lower(p_text)
     limit 40
  ), ranked as (
    select c.topic_id,
           extensions.similarity(public.question_search_doc(c."text", c.options),
                                 public.question_search_doc(p_text, coalesce(p_options, '[]'::jsonb))) as sim
      from cand c
     order by sim desc
     limit 7
  )
  select t.subject_id
    from ranked r join public.topics t on t.id = r.topic_id
   group by t.subject_id
   order by sum(r.sim) desc
   limit 1
$$;

```

**Claude created `11_cem_subject_knn_fast.sql`**

```sql
-- 11 (zastępuje 10): przedmiot nowych pytań z arkusza: głos 7 najbliższych pytań z banku egzaminacyjnego + wygładzenie blokowe ±2
--     (najstarsze arkusze mają w banku pojedyncze dokładne dopasowania, więc samo sąsiedztwo nie wystarcza)

create or replace function public.import_cem_sheet_v2(
  p_cem_session_id text,
  p_items jsonb,
  p_default_subject_id text default null,
  p_fuzzy_threshold real default 0.6
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_ses public.cem_sessions%rowtype;
  v_item jsonb;
  v_num int;
  v_stem text;
  v_opts jsonb;
  v_key text;
  v_voided boolean;
  v_expl text;
  v_img text;
  v_subject text;
  v_inbox text;
  v_tracks text[];
  v_track text;
  v_product text;
  v_qid text;
  v_hit_id text;
  v_hit_src public.question_source;
  v_hit_topic text;
  v_existing public.questions%rowtype;
  v_cand record;
  v_doc text;
  v_seen int[] := '{}';
  v_inboxes text[] := '{}';
  v_new int := 0;
  v_repeats int := 0;
  v_non_cem jsonb := '[]'::jsonb;
  v_fuzzy jsonb := '[]'::jsonb;
  v_conflicts jsonb := '[]'::jsonb;
  v_offline int := 0;
  v_mq text;
  v_mkey text;
  v_hit_subjects jsonb;
  v_inferred int := 0;
  v_variants jsonb := '[]'::jsonb;
  v_prev_subj text;
  v_next_subj text;
  v_var record;
  v_labels jsonb := '{}'::jsonb;
  v_knn_item jsonb;
begin
  if auth.uid() is not null and not private.is_admin_or_moderator(auth.uid()) then
    raise exception 'tylko admin';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'p_items musi byc tablica JSON';
  end if;
  select * into v_ses from public.cem_sessions where id = p_cem_session_id;
  if not found then
    raise exception 'brak sesji CEM %', p_cem_session_id;
  end if;

  perform set_config('pg_trgm.similarity_threshold', '0.45', true);

  -- przedmioty pytań dopasowanych na tym arkuszu (do wnioskowania przedmiotu nowych pytań z sąsiedztwa)
  select coalesce(jsonb_object_agg(num::text, subject_id), '{}'::jsonb) into v_hit_subjects
    from (
      select (i->>'number')::int as num,
             coalesce(
               (select t.subject_id from public.questions q
                  join public.topics t on t.id = q.topic_id
                  join public.subjects sj on sj.id = t.subject_id
                 where q.id = nullif(i->>'match_question_id', '') and not t.is_inbox),
               (select t.subject_id from public.questions q
                  join public.topics t on t.id = q.topic_id
                  join public.subjects sj on sj.id = t.subject_id
                 where q.content_hash_v3 = public.question_fingerprint_v3(i->>'text', i->'options')
                   and sj.product = any (private.cem_exam_products())
                 order by (q.source = 'cem') desc, q.is_active desc, q.id
                 limit 1)) as subject_id
        from jsonb_array_elements(p_items) i
    ) x
   where subject_id is not null;

  -- etykiety przedmiotu dla całego arkusza: dokładne dopasowania (waga 1.5) + głos 7 najbliższych pytań z banku (waga 1)
  select coalesce(jsonb_object_agg(key, jsonb_build_object('s', value, 'w', 1.5)), '{}'::jsonb)
    into v_labels from jsonb_each_text(v_hit_subjects);
  for v_knn_item in select value from jsonb_array_elements(p_items) loop
    continue when v_hit_subjects ? (v_knn_item->>'number');
    v_subject := private.cem_knn_subject(v_knn_item->>'text', v_knn_item->'options');
    if v_subject is not null then
      v_labels := v_labels || jsonb_build_object(v_knn_item->>'number', jsonb_build_object('s', v_subject, 'w', 1));
    end if;
  end loop;
  v_subject := null;
  perform set_config('pg_trgm.similarity_threshold', '0.45', true);

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_num := (v_item->>'number')::int;
    if v_num is null or v_num < 1 then
      raise exception 'pozycja arkusza bez poprawnego number';
    end if;
    if v_num = any (v_seen) then
      raise exception 'zdublowany numer % w arkuszu', v_num;
    end if;
    v_seen := v_seen || v_num;

    v_stem := btrim(coalesce(v_item->>'text', ''));
    if v_stem = '' then
      raise exception 'puste text przy numerze %', v_num;
    end if;

    v_voided := coalesce((v_item->>'is_voided')::boolean, false);
    v_key := lower(nullif(btrim(coalesce(v_item->>'correct_option_id', '')), ''));
    if v_key is not null and v_key not in ('a','b','c','d','e') then
      raise exception 'correct_option_id poza a–e przy numerze %', v_num;
    end if;
    if v_key is null and not v_voided then
      raise exception 'brak klucza przy numerze % (a pytanie nie jest uniewaznione)', v_num;
    end if;

    v_opts := v_item->'options';
    if v_opts is null or jsonb_typeof(v_opts) = 'null' then
      raise exception 'brak options przy numerze %', v_num;
    end if;
    if jsonb_typeof(v_opts) <> 'array' then
      select jsonb_agg(jsonb_build_object('id', k, 'text', v_opts->>k) order by k)
        into v_opts
        from unnest(array['a','b','c','d','e']) k
       where v_opts ? k;
    end if;
    if coalesce(jsonb_array_length(v_opts), 0) < 2 then
      raise exception 'za malo opcji przy numerze %', v_num;
    end if;

    v_expl := nullif(btrim(coalesce(v_item->>'explanation', '')), '');
    v_img := nullif(btrim(coalesce(v_item->>'image_url', '')), '');
    v_qid := 'cem-' || v_ses.short_code || '-' || lpad(v_num::text, 3, '0');

    -- 1) dokładne trafienie po odcisku v2 (CEM ma pierwszeństwo, idziemy po duplicate_of)
    -- 0) dopasowanie policzone poza bazą (normalizator kombinacji itp.), z kluczem już w literach pytania docelowego
    v_mq := nullif(v_item->>'match_question_id', '');
    if v_mq is not null then
      select coalesce(q.duplicate_of, q.id) into v_mq
        from public.questions q
        join public.topics t on t.id = q.topic_id
        join public.subjects sj on sj.id = t.subject_id
       where q.id = v_mq and sj.product = any (private.cem_exam_products());
      if v_mq is null then
        raise exception 'match_question_id % przy nr % nie istnieje albo nie jest w przedmiocie egzaminacyjnym', v_item->>'match_question_id', v_num;
      end if;
      v_mkey := lower(nullif(v_item->>'match_key', ''));
      if v_mkey is not null and v_mkey not in ('a','b','c','d','e') then
        raise exception 'match_key poza a–e przy nr %', v_num;
      end if;
      perform private.cem_link_occurrence(p_cem_session_id, v_mq, v_num,
        coalesce(v_mkey, private.cem_map_key(v_opts, v_key, (select options from public.questions where id = v_mq))),
        v_voided, 'offline_match', nullif(v_item->>'match_score', '')::real);
      perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
      v_offline := v_offline + 1;
      continue;
    end if;

    v_hit_id := null; v_hit_src := null; v_hit_topic := null;
    select coalesce(q.duplicate_of, q.id) into v_hit_id
      from public.questions q
      join public.topics t on t.id = q.topic_id
      join public.subjects sj on sj.id = t.subject_id
     where q.content_hash_v3 = public.question_fingerprint_v3(v_stem, v_opts)
       and sj.product = any (private.cem_exam_products())
     order by (q.source = 'cem') desc, q.is_active desc, (q.duplicate_of is null) desc,
              (q.id = v_qid) desc, q.id
     limit 1;
    if v_hit_id is not null then
      select q.source, q.topic_id into v_hit_src, v_hit_topic from public.questions q where q.id = v_hit_id;
    end if;

    if v_hit_src = 'cem' then
      -- klucz z arkusza odnosi się do liter arkusza -> tłumaczymy na litery pytania w bazie
      perform private.cem_link_occurrence(p_cem_session_id, v_hit_id, v_num,
        private.cem_map_key(v_opts, v_key, (select options from public.questions where id = v_hit_id)),
        v_voided, case when v_hit_id = v_qid then 'new' else 'hash_v2' end, 1);
      if v_hit_id <> v_qid then v_repeats := v_repeats + 1; end if;
      perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
      continue;
    end if;

    -- 2) nowe pytanie CEM: przedmiot z pozycji -> domyślny -> przedmiot trafienia autorskiego
    -- wariant: ten sam rdzeń, ta sama treść poprawnej odpowiedzi, >= 60% wspólnych opcji -> to samo pytanie CEM
    if v_hit_id is null and v_key is not null then
      select q.id, q.options, private.cem_option_jaccard(q.options, v_opts) as jac into v_var
        from public.questions q
        join public.topics t on t.id = q.topic_id
        join public.subjects sj on sj.id = t.subject_id
       where q.stem_hash_v3 = md5(public.qstem_canon(v_stem))
         and sj.product = any (private.cem_exam_products())
         and q.source = 'cem' and q.duplicate_of is null and q.id <> v_qid
         and private.cem_map_key(v_opts, v_key, q.options) = q.correct_option_id
       order by private.cem_option_jaccard(q.options, v_opts) desc, q.is_active desc, q.id
       limit 1;
      if v_var.id is not null and v_var.jac >= 0.6 then
        perform private.cem_link_occurrence(p_cem_session_id, v_var.id, v_num,
          private.cem_map_key(v_opts, v_key, v_var.options), v_voided, 'variant_auto', v_var.jac::real);
        perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
        v_variants := v_variants || jsonb_build_object('number', v_num, 'id', v_var.id, 'wspolne_opcje', round(v_var.jac::numeric, 2));
        v_repeats := v_repeats + 1;
        continue;
      end if;
    end if;

    v_subject := coalesce(nullif(v_item->>'subject_id', ''), p_default_subject_id);
    if v_subject is null and v_hit_topic is not null then
      select t.subject_id into v_subject from public.topics t where t.id = v_hit_topic;
    end if;
    if v_subject is null then
      -- wygładzenie ±2 pozycje (arkusz jest ułożony blokami): własna etykieta x2, sąsiedzi wg wagi
      select l.value->>'s' into v_subject
        from jsonb_each(v_labels) l
       where abs(l.key::int - v_num) <= 4
       group by l.value->>'s'
       order by sum((l.value->>'w')::numeric * case when l.key::int = v_num then 2 else 1 end) desc
       limit 1;
      if v_subject is null then
        select value into v_prev_subj from jsonb_each_text(v_hit_subjects)
         where key::int < v_num order by key::int desc limit 1;
        select value into v_next_subj from jsonb_each_text(v_hit_subjects)
         where key::int > v_num order by key::int asc limit 1;
        v_subject := coalesce(v_prev_subj, v_next_subj);
      end if;
      if v_subject is not null then v_inferred := v_inferred + 1; end if;
    end if;
    if v_subject is null then
      raise exception 'nie wiem, do jakiego przedmiotu wrzucic pytanie nr % (podaj subject_id w pozycji albo p_default_subject_id)', v_num;
    end if;
    if not exists (select 1 from public.subjects s where s.id = v_subject
                    and s.product = any (private.cem_exam_products())) then
      raise exception 'przedmiot % nie jest przedmiotem egzaminacyjnym (nr %) — arkusze CEM nie trafiaja do przedmiotow szkolnych', v_subject, v_num;
    end if;
    v_inbox := private.ensure_cem_inbox(v_subject);
    if not (v_inbox = any (v_inboxes)) then v_inboxes := v_inboxes || v_inbox; end if;

    select s.product, s.track into v_product, v_track from public.subjects s where s.id = v_subject;
    v_tracks := case
      when v_product in ('ldek', 'ldew') then array['stomatologia']::text[]
      when v_track in ('stomatologia', 'lekarski') then array[v_track]
      else null end;

    select * into v_existing from public.questions where id = v_qid;
    if found and (v_existing.explanation_status <> 'missing' or v_existing.topic_id not like 'INBOX--%') then
      -- pytanie z tym ID już przeszło obróbkę -> nie nadpisujemy, raport
      v_conflicts := v_conflicts || jsonb_build_object('number', v_num, 'id', v_qid,
        'powod', 'ID istnieje i bylo juz obrabiane, a tresc z arkusza ma inny odcisk');
      perform private.cem_link_occurrence(p_cem_session_id, v_qid, v_num, v_key, v_voided, 'new', null);
      perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
      continue;
    end if;

    insert into public.questions (
      id, topic_id, "text", options, correct_option_id, explanation, image_url,
      question_type, source, first_seen_session, explanation_status, tracks,
      is_active, source_exam, batch_label
    ) values (
      v_qid, v_inbox, v_stem, v_opts, coalesce(v_key, 'a'), coalesce(v_expl, ''), v_img,
      'single_choice', 'cem', p_cem_session_id,
      case when v_expl is null then 'missing' else 'draft' end, v_tracks,
      false, v_ses.label, 'cem-arkusz/' || v_ses.short_code
    )
    on conflict (id) do update set
      topic_id = excluded.topic_id, "text" = excluded."text", options = excluded.options,
      correct_option_id = excluded.correct_option_id, explanation = excluded.explanation,
      image_url = excluded.image_url, explanation_status = excluded.explanation_status,
      tracks = excluded.tracks;
    v_new := v_new + 1;

    perform private.cem_link_occurrence(p_cem_session_id, v_qid, v_num, v_key, v_voided,
      case when v_hit_id is not null then 'non_cem_hit' else 'new' end, null);
    perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);

    -- dokładne trafienie w pytanie autorskie/uczelniane -> informacyjnie do kolejki
    if v_hit_id is not null then
      insert into public.cem_dedup_candidates
        (cem_session_id, question_number, incoming_question_id, existing_question_id,
         existing_source, similarity, reason)
      values (p_cem_session_id, v_num, v_qid, v_hit_id, v_hit_src, 1, 'non_cem_hit')
      on conflict (incoming_question_id, existing_question_id) do nothing;
      v_non_cem := v_non_cem || jsonb_build_object('number', v_num, 'id', v_qid, 'hit', v_hit_id, 'source', v_hit_src);
      continue;
    end if;

    -- 3) prawie-duplikaty: filtr trigramowy po rdzeniu, ranking po rdzeniu + opcjach
    v_doc := public.question_search_doc(v_stem, v_opts);
    for v_cand in
      select coalesce(q.duplicate_of, q.id) as id, q.source,
             (0.5 * extensions.similarity(lower(q."text"), lower(v_stem))
              + 0.5 * private.cem_option_jaccard(q.options, v_opts)) as sim
        from public.questions q
        join public.topics t on t.id = q.topic_id
        join public.subjects sj on sj.id = t.subject_id
       where lower(q."text") operator(extensions.%) lower(v_stem)
         and sj.product = any (private.cem_exam_products())
         and q.id <> v_qid
         and q.duplicate_of is null
       order by sim desc
       limit 3
    loop
      exit when v_cand.sim < p_fuzzy_threshold;
      insert into public.cem_dedup_candidates
        (cem_session_id, question_number, incoming_question_id, existing_question_id,
         existing_source, similarity, reason)
      values (p_cem_session_id, v_num, v_qid, v_cand.id, v_cand.source, v_cand.sim, 'fuzzy')
      on conflict (incoming_question_id, existing_question_id) do nothing;
      v_fuzzy := v_fuzzy || jsonb_build_object('number', v_num, 'id', v_qid, 'kandydat', v_cand.id,
                                               'source', v_cand.source, 'sim', round(v_cand.sim::numeric, 3));
    end loop;
  end loop;

  update public.cem_sessions
     set total_questions = greatest(coalesce(total_questions, 0),
           (select coalesce(max(question_number), 0) from public.cem_question_occurrences
             where cem_session_id = p_cem_session_id)),
         updated_at = now()
   where id = p_cem_session_id;

  if array_length(v_inboxes, 1) > 0 then
    perform public.refresh_topic_counts(v_inboxes);
  end if;
  perform public.refresh_cem_repeat_counts();

  return jsonb_build_object(
    'sesja', p_cem_session_id,
    'pozycji', jsonb_array_length(p_items),
    'nowe', v_new,
    'dopasowane_offline', v_offline,
    'przedmiot_z_sasiedztwa', v_inferred,
    'powtorki_z_bazy_cem', v_repeats,
    'warianty_scalone_auto', v_variants,
    'trafienia_w_autorskie_uczelniane', v_non_cem,
    'kandydaci_fuzzy', v_fuzzy,
    'konflikty', v_conflicts,
    'poczekalnie', to_jsonb(v_inboxes)
  );
end;
$$;

```

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude created `07_cem_fingerprint_v3.sql`**

```sql
-- 07: odcisk v3 — kanoniczna postać pytań CEM, żeby arkusz („1,2,5.”) i bank („1, 2 i 5”) dawały ten sam odcisk

-- opcja kanoniczna: zestawy numerów -> posortowane cyfry; reszta -> qtext_norm
create or replace function public.qopt_canon(p text)
returns text language sql immutable parallel safe set search_path = '' as $$
  select case
    when s ~ '^[0-9 ,;.]+$' and s ~ '[0-9]' then
      'N:' || (select string_agg(d, '|' order by d::int)
                 from regexp_split_to_table(btrim(regexp_replace(s, '[^0-9]+', ' ', 'g')), ' ') d
                where d <> '')
    else public.qtext_norm(p)
  end
  from (select regexp_replace(lower(coalesce(p, '')),
                 '(^|[^[:alpha:]])(tylko|wyłącznie|i|oraz|odpowiedzi?)(?=[^[:alpha:]]|$)', '\1 ', 'g') as s) x
$$;

-- rdzeń kanoniczny: bez końcówki „Prawidłowa odpowiedź to:”
create or replace function public.qstem_canon(p text)
returns text language sql immutable parallel safe set search_path = '' as $$
  select public.qtext_norm(regexp_replace(coalesce(p, ''), '\s*prawidłowa\s+odpowiedź\s+to\s*:?\s*$', '', 'i'))
$$;

create or replace function public.question_fingerprint_v3(p_text text, p_options jsonb)
returns text language sql immutable parallel safe set search_path = '' as $$
  select md5(
    public.qstem_canon(p_text) || '#' ||
    coalesce((
      select string_agg(public.qopt_canon(o->>'text'), '|' order by public.qopt_canon(o->>'text'))
      from jsonb_array_elements(
        case when jsonb_typeof(p_options) = 'array' then p_options else '[]'::jsonb end
      ) o
    ), '')
  )
$$;

alter table public.questions
  add column if not exists content_hash_v3 text
  generated always as (public.question_fingerprint_v3("text", options)) stored;
create index if not exists questions_content_hash_v3_idx on public.questions (content_hash_v3);

-- mapowanie liter po opcji kanonicznej (obejmuje „1,2,5.” vs „1, 2 i 5”)
create or replace function private.cem_map_key(p_sheet_options jsonb, p_sheet_key text, p_target_options jsonb)
returns text language sql immutable set search_path = '' as $$
  select t->>'id'
    from jsonb_array_elements(p_target_options) t
   where public.qopt_canon(t->>'text') = (
           select public.qopt_canon(s->>'text') from jsonb_array_elements(p_sheet_options) s
            where lower(s->>'id') = lower(p_sheet_key) limit 1)
   limit 1
$$;

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

Ten czat skopiował tylko 8 z 63 plików w zakresie 0–69, bo okno się zapełniło. Te 8 jest wypchnięte na main w commicie `20d0ab8` „Lustro wiedzy: indeksy 2–10”. Dokumenty z projektu wracają jako tekst i każdy trzeba w całości przepisać do repo, więc jeden czat mieści około 8–10 plików, a nie 40.

**Skopiowane (8):** indeksy 2, 3, 4, 6, 7, 8, 9, 10.

**Zostało w zakresie: 55** (indeksy 5 i 11–69 ze statusem „DO SKOPIOWANIA”).

**Wynik `_status.py`:** `{'kopia': 18, 'gdzie indziej': 21, 'DO SKOPIOWANIA': 169}`

Rzeczy, które powinieneś wiedzieć:
- **Indeks 5 (`cem/narzedzia/prep_ldek_crawler.py`) celowo nie trafił do repo.** W linii `t.replace(' ', ' ')` pierwszy znak to prawie na pewno niewidoczna spacja specjalna (np. wąska spacja niełamiąca). Narzędzie oddało ją jako zwykłą spację, więc nie dało się jej odtworzyć 1:1. Do repo poszłaby wersja z błędem, która po cichu nie robi tego, co powinna. W README ma nadal status „DO SKOPIOWANIA”, a mój szkic leży poza repo. Ten plik najlepiej skopiować ręcznie z projektu.
- **Indeks 9 (`09_cem_variants_subject_gaps.sql`)** ma 19 KB i w ok. 90% pokrywa się z plikiem 11. Złożyłem go skryptem z pliku 11, podmieniając trzy fragmenty, które się różnią, a resztę wpisałem ręcznie. Fragmenty sprawdziłem wzrokiem z oryginałem, ale nie mam sumy kontrolnej z projektu, więc pełnej gwarancji brak.
- **Sekrety:** nic nie znalazłem. Raport z indeksu 2 tylko przypomina, żeby zmienić hasło do bazy Supabase, bo kiedyś wyciekło w czacie. Samego hasła w pliku nie ma.

**Następny czat zacznij od indeksu 11.** Indeks 5 potraktuj osobno, jak wyżej. Żeby zmieścić zakres 11–69, daj kolejnym czatom po około 10 indeksów, np. 11–24, 25–40, 41–55, 56–69. Prompt z README z limitem „maksymalnie 40 plików na czat” jest za optymistyczny.

## Human

a nie da się tego zapisac na kompie zeby bylo szybciej?

## Assistant

Zapis na komputer nic tu nie przyspieszy. Wolno idzie dlatego, że narzędzie do projektu oddaje mi każdy plik jako tekst w rozmowie. Żeby zapisać go do repo, muszę całą treść przepisać z powrotem, bez względu na to, czy zapisuję w chmurze, czy u Ciebie. Każdy plik przechodzi przeze mnie dwa razy i to zapełnia okno.

Szybciej będzie, jeśli te pliki leżą już gdzieś u Ciebie na dysku. Wtedy w ogóle nie czytam ich przez projekt:

- podłączasz folder z oryginałami, a ja kopiuję je do repo zwykłym `cp`, bajt w bajt, bez przepisywania;
- jeden czat mógłby wtedy zrobić całą resztę zakresu zamiast 8 plików;
- przy okazji rozwiązuje się problem z indeksem 5 (ta niewidoczna spacja), bo kopia z dysku przenosi ją 1:1;
- przed skopiowaniem sprawdzę, czy wersja z dysku jest taka sama jak ta w projekcie, żeby nie wrzucić starszej.

Większość tych plików (`mapa/partia*`, `cem/`, `ufo3/`, raporty) powstała w sesjach na Twoim Macu albo w repo KursNaLDEK, więc kopie pewnie gdzieś są.

Pytanie do Ciebie: wiesz, gdzie mogą leżeć? Na przykład w folderze roboczym fabryki, w `Desktop/...` albo w sklonowanym KursNaLDEK. Podaj ścieżkę albo napisz „poszukaj”. Poproszę wtedy o dostęp do folderu domowego, przejrzę strukturę i znajdę je sam.

Jeśli tych plików na dysku nie ma, zostaje mozolna droga: po około 10 plików na czat. Możesz wtedy wkleić prompt do kilku czatów naraz, każdy z innym zakresem.

## Human

a innej opcji na export wiedzy projektu nie ma?

## Assistant

_[Claude used WebSearch]_

Jest kilka dróg. Każda działa tak samo: pliki trafiają na Twój dysk, Ty podłączasz folder, a ja kopiuję je do repo przez `cp`. Wtedy treść nie przechodzi przeze mnie, więc cała reszta zakresu zmieści się w jednym czacie, a nie w kilkunastu.

- **Oficjalny eksport konta.** Robisz go w Settings > Privacy w wersji webowej albo w Claude Desktop (nie da się go uruchomić z aplikacji na iOS ani Androida). Nie ma gwarancji, że będą tam dokumenty projektu. Pomoc Claude mówi, że eksport obejmuje dane rozmów i dane użytkownika konta, a w innym miejscu, że nie zawiera treści plików, które wgrałeś. Nasze dokumenty nie są wgranymi plikami, tylko tekstem zapisanym w projekcie, więc mogą się tam znaleźć. To trzeba sprawdzić. Koszt jest zerowy: zlecasz eksport, a gdy przyjdzie zip, ja go przeszukam.
- **Bookmarklet open source.** Narzędzie Claude Project Knowledge Exporter na GitHubie zapisujesz w zakładkach przeglądarki. Klikasz go na stronie projektu i pobiera wiedzę tego projektu jako Markdown i JSON. Kod jest jawny i działa w Twojej przeglądarce, więc dane nie trafiają do nikogo obcego. To prawdopodobnie najszybsza opcja. Ryzyko: narzędzie może spłaszczyć ścieżki (`cem/migracje/...` zamieni się w same nazwy plików). To akurat naprawię, bo indeks w README ma pełne ścieżki.
- **Rozszerzenia do Chrome**, np. „Claude Project Downloader”. Pobierają jednym kliknięciem wszystkie pliki z projektu Claude. Odradzam je: to zamknięty kod z dostępem do całego Twojego konta Claude.
- **Ja w przeglądarce na Twoim Macu.** Otwieram projekt we wbudowanej przeglądarce, na Twoim zalogowanym koncie, i pobieram dokumenty hurtem do folderu, który podłączysz. To działa, ale jest bardziej kombinowane niż bookmarklet.

Proponuję zacząć od bookmarkletu. Zrzucasz projekt, wypakowujesz go do jakiegoś folderu, podłączasz ten folder („Add folder”) i dajesz znać. Wtedy:

- dopasuję pliki do indeksu i każdy porównam z wersją w projekcie;
- skopiuję je 1:1, także indeks 5 z niewidoczną spacją;
- zrobię commity co 10 plików według zasad z README.

Jeśli bookmarklet przekłamie treść, na przykład zmieni białe znaki, wychwycę to przy porównaniu i wrócimy do wolnej drogi tylko dla tych plików.

## Human

a to co bedzie

[attachment: claude_project_exporter.js]

## Assistant

Przejrzałem skrypt i do naszego celu nada się dobrze.

**Co robi:**
- Działa w konsoli przeglądarki na claude.ai, na Twoim zalogowanym koncie. Odpytuje tylko wewnętrzne `/api` claude.ai, nic nie wysyła na zewnątrz.
- Kluczowe jest to, że pobiera `/projects/{id}/docs` i każdy dokument zapisuje jako pole `doc.content`, bez żadnej obróbki. To daje kopię bajt w bajt, razem z tą niewidoczną spacją z indeksu 5.
- Pliki zapisuje do wybranego folderu: `Kurs na LDEK/Files/…`.
- Przy okazji eksportuje wszystkie czaty projektu (`Chats/`). Tego nie potrzebujemy, a przy wielu czatach może to potrwać.

**Dwie rzeczy zmieniają nazwy plików, ale nie treść, więc naprawię je przy kopiowaniu:**
- `/` w ścieżce zamienia na `–`, więc `claude/cem/migracje/13_….sql` zapisze się jako `claude–cem–migracje–13_….sql`. Dopasuję to do indeksu w README.
- Do plików `.sql`, `.py`, `.sh`, `.js` dokleja `.extracted.md`. To odetnę.

**Co trzeba zrobić:**
1. Otwórz projekt „Kurs na LDEK” na claude.ai w **Chrome albo Edge**. Safari odpada, bo nie ma potrzebnego okna wyboru folderu.
2. Otwórz DevTools: `Cmd+Opt+J`. Wklej cały skrypt i naciśnij Enter. Chrome może kazać najpierw wpisać `allow pasting`.
3. W prawym dolnym rogu pojawi się przycisk **Export Claude Project**. Kliknij go i wybierz pusty folder, np. `~/Desktop/eksport-ldek`.
4. Na mnie czekają tylko pliki z `Files/`. Gdy się zapiszą, eksport czatów możesz przerwać, zamykając kartę, jeśli długo trwa.
5. W tym czacie w Claude Desktop kliknij **+ → Add folder** i dodaj `eksport-ldek`. Daj znać.

**Co zrobię potem:**
- Sprawdzę, czy jest wszystkie 208 dokumentów. Nie wiem, czy to API nie obcina listy.
- Porównam bajtowo 8 plików, które już są w repo, z ich wersjami z eksportu. Jeśli się zgadzają, eksport jest wiarygodny. Jeśli nie, zobaczymy dokładnie, co się różni.
- Skopiuję `cp` całą resztę zakresu 0–69, łącznie z indeksem 5, i sprawdzę wszystko pod kątem sekretów.
- Zrobię commity co 10 plików i push. Do repo nie trafią pliki `Project Memory.md`, `Project Instructions.md` ani `Chats/`.

Jeśli to wyjdzie, w jednym czacie da się zrobić też zakresy 70–207, które miały iść równolegle.
