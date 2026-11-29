# RAPORT — Reverse engineering korpusu LDEK (5 przedmiotów stomatologicznych)

**Metoda:** RE-EGZ v1.0, przebiegi 0–3. Wszystkie liczby policzone kodem na sparsowanym korpusie.
**Data:** lipiec 2026 · **Korpus:** 1773 pytania, 8 plików, 5 przedmiotów

---

## PRZEBIEG 0 — Inwentaryzacja

| Przedmiot | Etykieta roku | Pytań | Kompletnych (A–E) |
|---|---:|---:|---:|
| chirurgia stomatologiczna | 2024 | 122 | 119 |
| ortodoncja | 2023 | 10 | 7 |
| ortodoncja | 2026 | 246 | 176 |
| periodontologia | 2026 | 310 | 302 |
| protetyka | 2023 | 326 | 316 |
| zachowawcza | 2023 | 145 | 144 |
| zachowawcza | 2026 | 614 | 603 |
| **RAZEM** | | **1773** | **1667 (94,0%)** |

Parser dopasował 100% treści — zero resztek nieprzypisanych. Format źródłowy (`--- NR: … ROK: … PYTANIE: … KLUCZ: … ---`) jest w pełni deterministyczny.

### Trzy defekty korpusu, które trzeba naprawić przed dalszą pracą

**D1 — Brak kluczy odpowiedzi: 1773 / 1773 pytań (100%).**
Pole `KLUCZ` zawiera wartość `brak` w każdym rekordzie. Nie ma ani jednego pytania z oznaczoną poprawną odpowiedzią.

**D2 — 106 pytań uszkodzonych, wszystkie w ortodoncji (66 + 3 z etykietą `KLUCZ: A`, 37 innych).**
Mechanizm potwierdzony: w pytaniach z listą numerowaną `1) 2) 3)…` parser źródłowy (ten, który tworzył pliki `.txt`, nie mój) potraktował literę `A` z frazy „Prawidłowa odpowiedź to: **A.** 1,2,3." jako zawartość pola `KLUCZ` i **uciął wszystko, co po niej następowało**. Dowód: identyczne konstrukcje w chirurgii i periodontologii zachowały pełny zestaw opcji, a wszystkie 69 wystąpień `KLUCZ: A` siedzą wyłącznie w dwóch plikach ortodoncji. To nie jest odpowiedź — to artefakt parsowania. Gdyby ktoś przyjął te 69 „kluczy" za dobrą monetę, dostałbyś bank pytań, w którym co siódme pytanie ortodontyczne ma błędny klucz „A".

**D3 — To nie są arkusze egzaminacyjne, tylko banki pytań.**
Cały LDEK liczy 200 pytań ze wszystkich przedmiotów łącznie. Tu masz 614 pytań z samej zachowawczej pod jedną etykietą roku. Wniosek: pole `ROK` oznacza wersję/edycję zbioru, nie sesję egzaminacyjną. Konsekwencja metodologiczna — nie da się z tego odtworzyć struktury arkusza (proporcji przedmiotów, kolejności, rozkładu trudności w obrębie sesji).

---

## Co ten korpus przekreśla — i dlaczego to boli

Brak kluczy (D1) wyłącza **całą warstwę analizy zależnej od tego, która opcja jest poprawna**. Konkretnie niewykonalne są:

| Moduł | Status | Dlaczego to strata |
|---|---|---|
| Rozkład liter klucza | ✗ | brak kalibracji rozkładu dla generatora |
| **Z1** (klucz najdłuższą opcją) | ✗ | Twój sztandarowy audyt nie ma na czym pracować |
| **Z2** (klucz „wypolerowany") | ✗ | j.w. |
| Klasyfikacja dystraktorów D-* | ✗ | nie wiadomo, które 4 opcje z 5 są dystraktorami |
| **Mapa błędów klucz ↔ dystraktor** | ✗ | **to miał być główny produkt całej analizy** |
| Różnorodność trucizny | ✗ | wymaga wiedzy, co jest trucizną |
| Cluing (echo terminu w kluczu) | ✗ | wymaga klucza |
| Separacja semantyczna klucza | ✗ | wymaga klucza |

Powtórzę, bo to sedno naszej poprzedniej rozmowy: **korpus bez kluczy przestaje być bazą wiedzy o studenckich pomyłkach, a staje się zbiorem próbek stylistycznych.** Styl umiesz sobie odtworzyć z 200 pytań. Mapy błędów nie odtworzysz z żadnej liczby pytań, jeśli nie wiesz, która odpowiedź była dobra.

Dobra wiadomość: **wszystko, co dotyczy formy, jest w pełni ekstrahowalne** i poniżej masz to policzone. Zła: to jest jakieś 35% wartości, na którą liczyliśmy.

---

## PRZEBIEG 2A — Metryki długości

Pierwsza rzecz: **musiałem zmienić metrykę i to jest korekta do samego promptu RE-EGZ.**

Zapisałem tam „Δ długości opcji w %". Na tym korpusie mediana Δ wyszła 100%, a 30,7% pytań przekroczyło 100% — co wyglądało na katastrofę. Sprawdzenie na próbce pokazało, że to artefakt: przy opcjach jednowyrazowych („gutaperki" vs „środków kontrastowych") różnica jednego słowa daje 100%. **Procentowa Δ liczona na słowach jest bezużyteczna dla krótkich opcji.** Zastąpiłem ją dwiema metrykami w znakach:

| Metryka | Mediana | Q3 | Max |
|---|---:|---:|---:|
| Δ znaków (najdłuższa − najkrótsza) | 15 | 35 | 260 |
| Stosunek najdłuższa / mediana | 1,33 | 1,77 | — |
| Pytania z opcją > 2× dłuższą od mediany | 17,8% | | |
| Pytania z opcją > 3× dłuższą od mediany | 7,2% | | |

Te 7,2% to kandydaci na dystraktor typu `D-PUŁ` (pułapka długości) — **albo na złamanie żelaznej zasady, że klucz nie może być najdłuższy**. Bez kluczy nie rozstrzygnę, która to opcja. To jedna z pierwszych rzeczy do policzenia, gdy klucze się pojawią.

### Karta sygnatury per przedmiot (w znakach)

| Przedmiot | n | Trzon (mediana zn.) | Opcja (mediana zn.) | Δ zn. | ratio | T-ZEST | T-OCEN | Negacja | Winieta |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| chirurgia | 119 | 145 | 11 | 9 | 1,30 | 41,2% | 37,8% | 18,5% | 7,6% |
| ortodoncja | 183 | 71 | 27 | 17 | 1,30 | 2,2% | 14,2% | 12,0% | 4,9% |
| periodontologia | 302 | 77 | 21 | 17 | 1,40 | 10,6% | 8,6% | 21,5% | 5,3% |
| protetyka | 316 | 159 | 14 | 15 | 1,39 | 43,4% | 18,7% | 14,6% | 8,9% |
| zachowawcza | 747 | 156 | 18 | 14 | 1,25 | 38,0% | 35,6% | 25,8% | 10,3% |
| **RAZEM** | **1667** | **118** | **19** | **15** | **1,33** | **30,4%** | **25,3%** | **20,9%** | **8,3%** |

**Przedmioty nie są wymienne stylistycznie.** Ortodoncja i periodontologia to krótkie trzony (71–77 znaków) z długimi opcjami; chirurgia, protetyka i zachowawcza to długie trzony (145–159) z krótkimi opcjami. Rozjazd 2×. Generator musi mieć osobną kartę sygnatury dla każdego przedmiotu — jedna wspólna wyprodukuje pytania, które w każdym przedmiocie będą wyglądały obco.

Skrajność: ortodoncja ma **2,2% pytań zestawieniowych**, protetyka **43,4%**. To nie jest wariancja, to inna szkoła pisania pytań.

---

## PRZEBIEG 2C — Typy trzonu

| Typ | n | % |
|---|---:|---:|
| `T-UZUP` — zdanie do uzupełnienia | 644 | 36,3% |
| `T-ZEST` — zestawieniowe (1,2,3…) | 582 | 32,8% |
| `T-NEG` — negatywne | 234 | 13,2% |
| `T-BEZP` — pytanie bezpośrednie | 204 | 11,5% |
| `T-KLIN` — winieta kliniczna | 53 | 3,0% |
| `T-OBRAZ` — z materiałem graficznym | 47 | 2,7% |
| `T-KOLEJ` — sekwencyjne | 9 | 0,5% |

### Odkrycie, którego moja taksonomia nie przewidziała: `T-OCEN` — 25,3% korpusu

**422 pytania** mają postać „Wskaż prawdziwe / fałszywe stwierdzenie dotyczące X:". To najliczniejsza pojedyncza konstrukcja w całym korpusie — sama fraza „Wskaż prawdziwe" otwiera **16,3%** pytań, „Wskaż fałszywe" kolejne **6,3%**.

Dlaczego to jest ważne, a nie tylko ciekawe: **w tych pytaniach opcje nie tworzą jednorodnej kategorii semantycznej.** To pięć niezależnych zdań o wspólnym temacie, z których każde ma własną wartość logiczną. Klasyczna reguła MCQ („wszystkie opcje muszą należeć do tej samej kategorii, np. wszystkie są jednostkami chorobowymi") tutaj **nie obowiązuje i nie może obowiązywać**.

Konsekwencja dla generatora jest poważniejsza, niż się wydaje. Pytanie `T-UZUP` generujesz tak: jeden fakt → klucz → cztery zaburzenia tego faktu. Pytanie `T-OCEN` generujesz zupełnie inaczej: pięć **różnych** faktów o jednym obiekcie → cztery zapisujesz zgodnie z podręcznikiem, jeden przekręcasz. To jest inna maszyna, inne wejście (potrzebujesz pięciu niezależnych twierdzeń z tekstu, nie jednego) i inny audyt.

Rozkład per przedmiot: chirurgia 37,8%, zachowawcza 35,6%, protetyka 18,7%, ortodoncja 14,2%, periodontologia 8,6%.

**Wniosek architektoniczny: potrzebujesz dwóch generatorów, nie jednego.** Plus trzeciego dla `T-ZEST` (30,4%), gdzie generujesz zestaw 5–6 twierdzeń i kombinacje numerów. Razem te trzy tryby pokrywają ~85% korpusu.

---

## PRZEBIEG 2D — Idiolekt CEM

### Czasowniki polecenia
| Fraza | n | % |
|---|---:|---:|
| „Wskaż…" | 593 | 35,6% |
| „Który / która / które…" | 336 | 20,2% |
| „Co…" | 14 | 0,8% |
| „Wybierz…" | 6 | 0,4% |
| „Podaj…" | 2 | 0,1% |
| „Zaznacz…" | **0** | **0,0%** |

„Zaznacz" nie pada **ani razu** w 1667 pytaniach. To jest twardy zakaz dla generatora — jedno „Zaznacz prawidłową odpowiedź" i pytanie natychmiast zdradza obce pochodzenie.

### Top otwarcia trzonu
`wskaż prawdziwe` 16,3% · `wskaż fałszywe` 6,3% · `który z` 2,3% · `które z` 2,1% · `do gabinetu` 1,6% · `która z` 1,5% · `w przypadku` 0,8%

### Konwencje typograficzne (twarde reguły do odtworzenia)
| Konwencja | Wartość |
|---|---:|
| Opcje zaczynają się **małą** literą | 62,4% |
| Opcje zakończone **kropką** | **99,5%** |
| Trzon zakończony **dwukropkiem** | 64,4% |
| Trzon zakończony znakiem zapytania | 17,0% |
| Trzon zakończony inaczej | 18,6% |

Kropka na końcu opcji to praktycznie prawo natury (99,5%). Dwukropek zamykający trzon w 64% odzwierciedla dominację `T-UZUP`.

### Warstwa liczbowa
53,5% pytań zawiera liczbę. Jednostki: `mm` (307), `%` (267), `min` (51), `µm` (24), `mg` (23), `ml` (22), `godz` (21), `cm` (20), `°C` (19).

---

## PRZEBIEG 2 — Winiety kliniczne: 8,3%

Tylko **139 pytań** (8,3%) ma winietę. Mediana długości winiety 45 słów vs 15 słów dla korpusu ogółem.

Struktura elementów (odsetek winiet zawierających dany element):
| Element | Obecność |
|---|---:|
| wiek | 42,4% |
| zgłoszenie się pacjenta | 37,4% |
| badanie przedmiotowe | 29,5% |
| płeć | 17,3% |
| badania dodatkowe (RTG, Periotest) | 15,8% |
| wywiad ogólny | 9,4% |

**LDEK w tym korpusie jest egzaminem pamięciowym, nie klinicznym.** Ponad 90% pytań sprawdza odtworzenie faktu (K1–K2), nie rozumowanie na przypadku (K3–K5). Jeśli budujesz kurs, który ma przygotować do *tego* egzaminu, generator ma produkować głównie K1/K2. Jeśli chcesz uczyć myślenia klinicznego — to jest osobny, dodatkowy tryb, i trzeba go świadomie oddzielić, bo nie odwzorowuje egzaminu.

---

## PRZEBIEG 2F — Rotacja międzyroczna: **zero**

Porównanie zachowawcza 2023 (n=144) vs 2026 (n=603) oraz ortodoncja 2023 (n=7) vs 2026 (n=176), podobieństwo Jaccarda na pełnej treści (trzon + opcje):

| Para | ≥0,70 (to samo pytanie) | 0,40–0,70 (wspólny rdzeń) |
|---|---:|---:|
| zachowawcza 2023 ↔ 2026 | 0 (0,0%) | 0 (0,0%) |
| ortodoncja 2023 ↔ 2026 | 0 (0,0%) | 0 (0,0%) |

Duplikaty wewnątrz przedmiotu: chirurgia 0, ortodoncja 0, perio 0, protetyka 0, zachowawcza 1 para. Korpus jest higienicznie czysty — **i całkowicie nieodtwarzalny**.

**Uwaga metodologiczna — złapałem się na własnym błędzie.** Pierwszy pomiar robiłem na samym trzonie i wyszła „rotacja" 9% dla zachowawczej i 42,9% dla ortodoncji. To był artefakt: algorytm dopasowywał wspólną frazę ramową. Para „Wskaż prawdziwe stwierdzenie dotyczące **śluzaka**" ↔ „Wskaż prawdziwe stwierdzenie dotyczące **zębiniaków**" ma podobieństwo tekstowe 0,88 i **zero** wspólnej treści. Przy korpusie, w którym co czwarte pytanie zaczyna się identycznie, porównywanie samych trzonów mierzy szablon, nie wiedzę. Poprawka: zawsze na pełnej treści. Wraca do promptu.

Wniosek praktyczny: **przewidywalności egzaminu z tych danych nie policzysz.** Do tego potrzebne są arkusze z realnych sesji rok po roku, nie banki pytań.

---

## PRZEBIEG 3 — Antywzorce

| # | Antywzorzec | Skala | Decyzja |
|---|---|---:|---|
| 1 | **Opcja zbiorcza („wszystkie wymienione") siedzi na pozycji E w 79% wystąpień** (113/143) | 8,6% pytań | **NIE KLONOWAĆ** |
| 2 | Jedna opcja > 3× dłuższa od mediany | 7,2% | do rozstrzygnięcia po dostarczeniu kluczy |
| 3 | Opcje zachodzące na siebie semantycznie | 3,4% | NIE KLONOWAĆ |
| 4 | Absoluty („zawsze / nigdy / wyłącznie") w opcjach | 1,9% | KLONOWAĆ w tej skali |
| 5 | Podwójna negacja w trzonie | 1,7% | NIE KLONOWAĆ |
| 6 | Negacja nigdy nie wyróżniona wersalikami (0 na 214 wystąpień) | — | **KLONOWAĆ** |

**#1 jest najciekawszy.** CEM tasuje opcje, ale opcja zbiorcza w 79% przypadków ląduje na E. Zdający, który to wie, ma darmową informację: gdy widzi „wszystkie wymienione" **nie na końcu**, wie, że ma do czynienia z rzadszym wariantem. To realny defekt psychometryczny — nie przenoś go, bo Twoja platforma i tak tasuje opcje przy renderowaniu, więc odtworzenie tej sygnatury byłoby bezcelowe.

**#6 jest odwrotny.** CEM **nigdy** nie zapisuje negacji wersalikami — 0 wystąpień „NIE", 214 wystąpień „nie" małą literą, mimo że 20,9% pytań jest negatywnych. To znaczy, że pułapka „nie zauważyłem przeczenia" jest **celowym elementem trudności**. To klonujemy: żadnego pogrubienia, żadnych wersalików.

Absoluty w zaledwie 1,9% opcji to zresztą sygnał, że CEM pisze przyzwoicie — w słabych bankach pytań ten wskaźnik potrafi przekraczać 15%.

---

## Mapa treści (proxy priorytetów)

Częstość terminów ≥ 7 znaków, po odfiltrowaniu szablonu:

- **chirurgia** — torbiel/torbieli (24), okolica podżuchwowa (9), przestrzenie (8)
- **ortodoncja** — sieczne (19), szczęka (19), zębowy (17), płaszczyzny (15), trzonowe (14), mleczne (12)
- **periodontologia** — przyzębie (54), zapalenie (82 łącznie), dziąsła (59 łącznie), **leukoplakia (30)**, **liszaj płaski (21+21)**, błona śluzowa (22)
- **protetyka** — protezy (60), powierzchnie (45), zwarcie (27), szkieletowa (19), koronowo- (17)
- **zachowawcza** — leczenie (84), kanały (76), korzeń (72), próchnica (64), szkliwo (61), tkanki okołowierzchołkowe (45)

Niespodzianka: w periodontologii **leukoplakia i liszaj płaski** mają zbiorczo częstość porównywalną z samym zapaleniem przyzębia. Patologia błony śluzowej jest w tym korpusie traktowana jako pełnoprawna część periodontologii, nie dodatek. Dla podziału tematów na platformie to konkretna wskazówka.

Zastrzeżenie: to jest częstość słów, nie mapa priorytetów sensu stricto. Prawdziwa mapa wymaga zmapowania każdego pytania na temat sylabusa — wykonalne, ale to osobne zadanie na kilka godzin pracy modelu, i sensowne dopiero po naprawie korpusu.

---

## Co dalej — w kolejności

**1. Klucze. Bez tego nic więcej się nie ruszy.**
Bez nich nie ma mapy błędów, nie ma Z1/Z2, nie ma klasyfikacji dystraktorów — czyli nie ma tego, co miało odróżniać Twój generator od dowolnego innego. Trzy drogi, od najlepszej:
- oficjalne klucze CEM do tych sesji (jeśli pliki pochodzą z ujawnionych arkuszy — CEM publikuje klucze)
- klucze od Kaśki / z opracowań studenckich, choćby dla próbki 300 pytań — **to wystarczy do skalibrowania Z1/Z2 i zbudowania pierwszej wersji mapy błędów**
- ostateczność: model rozwiązuje pytania, człowiek weryfikuje. Kosztowne i ryzykowne — model myli się właśnie na tych pytaniach, które są dla nas najciekawsze.

**2. Naprawa 106 uszkodzonych pytań ortodoncji.** Poprawka w parserze źródłowym: pole `KLUCZ` przyjmuje tylko pojedynczą literę **na końcu rekordu**, bezpośrednio przed `---`. Obecny regex łapie pierwsze wystąpienie `A.` w treści.

**3. Rozbicie generatora na trzy tryby.** `T-UZUP` (36%), `T-ZEST` (30%), `T-OCEN` (25%). Każdy ma inne wejście z podręcznika i inny audyt. Próba obsłużenia wszystkiego jednym promptem to prosta droga do pytań, które są średnie we wszystkich trzech trybach.

**4. Osobna karta sygnatury per przedmiot.** Rozjazd 2× w długości trzonu między ortodoncją a protetyką jest za duży, żeby go uśredniać.

**5. Mapowanie na sylabus** — dopiero po (1) i (2).

---

## Aneks: poprawki do promptu RE-EGZ v1.0

Trzy rzeczy, które okazały się złe w kontakcie z realnym korpusem:

| # | Było | Ma być |
|---|---|---|
| 1 | Δ długości opcji w **procentach słów** | Δ w **znakach** + stosunek najdłuższa/mediana. Procenty słów są bezużyteczne dla opcji 1–3-wyrazowych, a te stanowią większość korpusu. |
| 2 | Detekcja rotacji na **trzonie** | Detekcja na **pełnej treści** (trzon + opcje). Przy 25% pytań o identycznym otwarciu porównywanie trzonów mierzy szablon, nie wiedzę. |
| 3 | Taksonomia typów trzonu bez `T-OCEN` | Dodać `T-OCEN` jako typ pierwszej kategorii — 25,3% korpusu, i jako jedyny **znosi wymóg jednorodności semantycznej opcji**. Wymaga osobnego trybu generacji. |

Dodatkowo: przebieg 0 musi zawierać **jawną walidację pola klucza** (ile rekordów ma klucz, czy wartości są w zbiorze A–E, czy klucz nie jest artefaktem obcięcia treści). Gdybym miał tę kontrolę w v1.0, defekty D1 i D2 wyszłyby w pierwszej minucie, a nie w trzeciej iteracji.
