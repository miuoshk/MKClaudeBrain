# untitled

## Human

Jesteś ekspertem w układaniu testów i egzaminów. Przeaudytuj mi od początku do końcu te pytania, dystraktory, ocen trudność i jakość. Wydaj jasną ocenę, zaproponuj ulepszenia

[attachment: Periodontologia_36_pytan_KLUCZ_I_UZASADNIENIA.docx]

## Assistant



## Assistant

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

_[Claude used view]_

_[Claude used bash_tool]_

Przeczytałem cały arkusz, klucz i wszystkie 36 omówień, plus przepuściłem to przez skrypt liczący długości opcji i strukturę pytań wielostwierdzeniowych. Znalazłem parę rzeczy, które trzeba naprawić przed produkcją — w tym jedną, która kładzie 6 pytań na łopatki.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `AUDYT_Periodontologia_36q.md`**

```markdown
# Audyt arkusza: Periodontologia — anatomia i fizjologia przyzębia (36 pytań)

**Audytor:** analiza konstrukcyjna + merytoryczna + statystyczna
**Materiał:** `Periodontologia_36_pytan_KLUCZ_I_UZASADNIENIA.docx`
**Status wejściowy deklarowany przez autora:** „zweryfikowany draft", audyt deterministyczny PASS

---

## 1. Werdykt

# **7,0 / 10 — DOBRY DRAFT, NIE DO PRODUKCJI**

| Wymiar | Ocena | Komentarz |
|---|---|---|
| Merytoryka | **8/10** | 33–34 z 36 poprawnych. 1 błąd realny, 2 pozycje sporne |
| Konstrukcja trzonu | **8/10** | Czysto, bez negacji, bez „zaznacz", zgodnie ze stylem CEM |
| Jakość dystraktorów (jednokrotne) | **7/10** | Świetne siatki 2×2, ale ~8 martwych dystraktorów |
| Jakość dystraktorów (wielostwierdzeniowe) | **2/10** | **Wszystkie 6 rozwiązywalne bez wiedzy** |
| Kalibracja trudności | **4/10** | Etykiety przypisane po formacie, nie po treści |
| Higiena statystyczna | **5/10** | Rozkład kluczy poza normą, 25% klucz = najdłuższa opcja |
| Kompletność dokumentacji | **9/10** | Pełne omówienia A–E dla 36/36 — rzadkość, duży plus |

**Deklarowany „audyt deterministyczny: PASS" jest fałszywie uspokajający.** Sprawdził liczbę pytań, kompletność omówień i serie kluczy — czyli rzeczy, które i tak były w porządku. Nie sprawdził żadnego z trzech mechanizmów, które faktycznie psują ten arkusz.

---

## 2. Wada krytyczna #1 — 6/6 pytań wielostwierdzeniowych do rozwiązania bez wiedzy

To jest najpoważniejszy problem w całym zestawie.

**Heurystyka:** policz, w ilu z pięciu opcji występuje każde stwierdzenie. Wybierz opcję zawierającą dokładnie te stwierdzenia, które pojawiają się w **≥3 z 5 opcji**. Nie czytaj treści stwierdzeń.

| Pytanie | Częstości stwierdzeń | Elementy w ≥3 opcjach | Wskazana opcja | Klucz | Wynik |
|---|---|---|---|---|---|
| 7 | 1→4, 3→4, 4→4, 2→1, 5→1 | {1, 3, 4} | **C** | C | trafione |
| 20 | 2→4, 4→4, 5→4, 1→1, 3→1 | {2, 4, 5} | **E** | E | trafione |
| 21 | 1→4, 2→3, 3→1, 4→1, 5→1 | {1, 2} | **C** | C | trafione |
| 30 | 3→4, 5→4, 1→1, 2→1, 4→1 | {3, 5} | **E** | E | trafione |
| 31 | 3→4, 4→4, 1→1, 2→1, 5→1 | {3, 4} | **E** | E | trafione |
| 36 | 1→4, 2→4, 5→4, 3→1, 4→1 | {1, 2, 5} | **B** | B | trafione |

### **Skuteczność: 6/6 = 100%**

Mechanizm powstania jest oczywisty i bardzo typowy: autor zbudował dystraktory jako *odchylenia od klucza* — „klucz minus jedno prawdziwe", „klucz plus jedno fałszywe". Efekt uboczny: prawdziwe stwierdzenia wysycają się w opcjach, fałszywe pojawiają się raz.

**Skutek dla LDEK:** te 6 pytań (16,7% arkusza) ma zerową moc dyskryminacyjną. Nie odróżniają studenta, który umie, od tego, który zna sztuczkę. W pilotażu wyjdą jako pytania o `p ≈ 0,85` i `r_pbis ≈ 0,05` — czyli do wyrzucenia.

### Reguła naprawcza (do wpisania do generatora)

> **Zasada płaskiego wysycenia:** w pytaniu wielostwierdzeniowym z 5 stwierdzeniami każde stwierdzenie — prawdziwe i fałszywe — musi wystąpić w **2–3 z 5 opcji**. Żadne stwierdzenie nie może wystąpić w 4 ani w 1 opcji. Dodatkowo zbiór elementów o najwyższej częstości **nie może** pokrywać się z żadną opcją.

### Gotowe, przeliczone zestawy opcji

Sprawdziłem każdy — heurystyka częstości nie działa na żadnym.

**Q7** (prawdziwe: 1, 3, 4)
```
A. 1, 2 i 3
B. 2, 4 i 5
C. 1, 3 i 4      ← klucz
D. 1 i 5
E. 2, 3, 4 i 5
```
Wysycenie: 1→3, 2→3, 3→3, 4→3, 5→3. Idealnie płasko.

**Q20** (prawdziwe wg obecnego klucza: 2, 4, 5 — **patrz wada #2, treść do rozstrzygnięcia**)
```
A. 1, 2 i 3
B. 3 i 5
C. 1, 4 i 5
D. 1, 2, 3 i 4
E. 2, 4 i 5      ← klucz
```
Wysycenie: 1→3, 2→3, 3→3, 4→3, 5→3.

**Q21** (prawdziwe: 1, 2)
```
A. 1 i 3
B. 2, 4 i 5
C. 1 i 2         ← klucz
D. 3, 4 i 5
E. 1, 2 i 5
```
Wysycenie: 1→3, 2→3, 3→2, 4→2, 5→3. Zbiór najczęstszy {1,2,5} = opcja E, nie klucz. E jest jednocześnie świetnym near-missem („klucz + 1 fałszywe").

**Q30** (prawdziwe: 3, 5)
```
A. 3 i 5         ← klucz
B. 1 i 3
C. 2 i 4
D. 1, 2 i 5
E. 2, 3, 4 i 5
```
Wysycenie: 1→2, 2→3, 3→3, 4→2, 5→3. Zbiór {2,3,5} nie jest opcją.

**Q31** (prawdziwe: 3, 4)
```
A. 3 i 4         ← klucz
B. 1 i 4
C. 2 i 5
D. 1, 2 i 3
E. 2, 4 i 5
```
Wysycenie: 1→2, 2→3, 3→2, 4→3, 5→2. Zbiór {2,4} nie jest opcją.

**Q36** (prawdziwe: 1, 2, 5)
```
A. 1, 2 i 5      ← klucz
B. 1, 3 i 4
C. 2 i 4
D. 3 i 5
E. 1, 2, 3 i 4
```
Wysycenie: 1→3, 2→3, 3→3, 4→3, 5→2. Zbiór {1,2,3,4} = opcja E, nie klucz.

Bonus: te przesunięcia kluczy (Q30 E→A, Q31 E→A, Q36 B→A) rozwiązują przy okazji problem rozkładu liter z sekcji 4.

---

## 3. Wada krytyczna #2 — dwa pytania z realnym ryzykiem merytorycznym

### Q16 — **BŁĄD KONSTRUKCYJNY + PRAWDOPODOBNY BŁĄD MERYTORYCZNY**

> *Które włókna dziąsłowe odpowiadają za utrzymanie ustawienia zębów w łuku i mogą uczestniczyć w ich przemieszczaniu po utracie zęba sąsiedniego?*
> Klucz: **C — zębowo-zębodołowe**

Trzy niezależne problemy:

1. **Opis w trzonie to definicja włókien przezprzegrodowych (transseptalnych).** To one biegną ponad przegrodą międzyzębową od cementu jednego zęba do cementu sąsiada, utrzymują ciągłość łuku i odpowiadają za dryf mezjalny po utracie zęba. Włókna zębowo-zębodołowe biegną od cementu do brzegu wyrostka — nie tworzą sieci międzyzębowej. Uzasadnienie w kluczu („włókna zębowo-zębodołowe tworzą sieć między zębami") jest wprost nieprawdziwe.
2. **Opcji „przezprzegrodowe" w ogóle nie ma na liście.** Student, który zna prawidłową odpowiedź, nie ma jej gdzie kliknąć. To najgorszy możliwy scenariusz: pytanie karze wiedzę.
3. **Opcje C („zębowo-zębodołowe") i E („zębowo-kostne") to w polskim mianownictwie funkcjonalne synonimy** — oba oznaczają połączenie ząb→kość wyrostka. Dwa nierozróżnialne dystraktory to złamanie podstawowej zasady rozłączności opcji.

**Propozycja przepisania:**
```
16. Które włókna biegną ponad przegrodą międzyzębową, łącząc cement
    sąsiadujących zębów, i odpowiadają za utrzymanie ciągłości łuku zębowego?

A. okrężne
B. zębowo-dziąsłowe
C. przezprzegrodowe        ← klucz
D. zębowo-okostnowe
E. dziąsłowo-zębodołowe
```
Wszystkie pięć to realne, rozłączne grupy włókien aparatu dziąsłowego. Zero synonimów.

> ⚠️ **Do rozstrzygnięcia z Kasią:** jeżeli skrypt katedry SUM faktycznie używa nazwy „zębowo-zębodołowe" na to, co reszta świata nazywa transseptalnymi — trzymamy nomenklaturę skryptu, ale **i tak** trzeba wyciąć opcję E jako synonim.

### Q20 — **KLUCZ SPRZECZNY ZE STANDARDOWĄ KLASYFIKACJĄ PLACKA**

Klucz: **E (2, 4, 5)** — czyli przyjmuje, że *przyczep dziąsłowy jest patologiczny*.

W kanonicznej klasyfikacji Placka za przyczepy nieprawidłowe uznaje się **brodawkowy i penetrujący brodawkę**, natomiast **śluzówkowy i dziąsłowy są fizjologiczne**. Przy takim odczytaniu prawdziwe byłyby stwierdzenia 4 i 5 — czyli **opcja C**.

I tu jest pułapka szczególnie brzydka: **opcja C jest w arkuszu obecna**. Student, który zna Placka z podręcznika, wybiera C i dostaje zero.

**Działanie:** to jest twardy stop-ship. Zanim to pytanie wejdzie do bazy, trzeba dosłownie zacytować zdanie ze źródła (skrypt SUM, strona, akapit) klasyfikujące przyczep dziąsłowy. Jeżeli źródło mówi „fizjologiczny" — klucz zmienia się na C i trzeba przebudować opcje. Jeżeli skrypt naprawdę mówi inaczej niż kanon, dopisujemy w uzasadnieniu jawną adnotację o rozbieżności ze źródłami międzynarodowymi.

---

## 4. Wada #3 — higiena statystyczna

### 4a. Klucz = najdłuższa opcja: 9/36 = **25,0%**

Próg losowy to 20%. Twój zmierzony korpus CEM daje **16,9%**. Ten arkusz jest zatem *powyżej* i losu, i realnego wzorca egzaminu — czyli uczy studenta złego nawyku i jednocześnie daje darmowe punkty.

Pytania do przepisania (klucz jednoznacznie najdłuższy):

| Q | Klucz | dł. klucza | najkrótsza opcja | Δ znaków |
|---|---|---|---|---|
| **34** | D | 97 | 57 | **+40** |
| **33** | A | 114 | 79 | **+35** |
| **11** | B | 108 | 67 | **+41** |
| **5** | D | 89 | 65 | +24 |
| **25** | C | 90 | 66 | +24 |
| **27** | C | 93 | 70 | +23 |
| **22** | D | 96 | 75 | +21 |
| 23 | B | 101 | 83 | +18 |
| 16 | C | 17 | 7 | +10 |

Trzy pierwsze (Δ ≥ 35 znaków) to rażące przypadki — student widzi klucz z drugiego końca sali.

**Reguła docelowa:** Δ między najdłuższą a najkrótszą opcją ≤ 25% długości najkrótszej, a klucz nigdy nie jest jednoznacznie najdłuższy. Jeżeli klucz z natury wymaga więcej treści — **dopompuj dystraktor**, nie skracaj klucza. Bardzo długi, złożony dystraktor jako pułapka na łowców najdłuższej opcji jest wręcz zalecany.

### 4b. Rozkład kluczy poza normą

| Litera | Liczba | % | Norma 15–25% |
|---|---|---|---|
| A | 5 | 13,9% | ❌ poniżej |
| B | 8 | 22,2% | ✅ |
| C | 9 | 25,0% | ✅ granica |
| D | 9 | 25,0% | ✅ granica |
| E | 5 | 13,9% | ❌ poniżej |

Docelowo dla 36 pytań: **7/7/7/7/8**. Przesunięcia z sekcji 2 (Q30 E→A, Q31 E→A, Q36 B→A) plus przeliterowanie dwóch pytań z kluczem D (najlepiej Q5 i Q34, i tak przepisywanych) dają: **A=7, B=7, C=7, D=7, E=8**. ✅

### 4c. Cue „opcja wyważona vs. absolutystyczne" — Q5 i Q19

W obu pytaniach klucz jest jedyną opcją bez słowa absolutnego, a wszystkie dystraktory zawierają *bezwzględne / każdego / wyklucza / niezależnie od / bez możliwości / mimo*. To klasyczny test-wiseness: student wybiera „tę ostrożną" i trafia bez wiedzy.

**Q5 — propozycja przepisania** (usuwa jednocześnie cue absolutów i cue długości):
```
5. U pacjenta bez recesji i bez cech zapalenia szerokość dziąsła właściwego
   wynosi miejscowo 1,5 mm. Które postępowanie jest właściwe?

A. Skierowanie na przeszczep dziąsła przed jakąkolwiek próbą leczenia zachowawczego.
B. Ocena warunków anatomicznych, kontroli płytki i sił mięśniowych w tej okolicy.   ← klucz
C. Rozpoznanie recesji I klasy według Millera na podstawie samego pomiaru.
D. Uznanie okolicy za technicznie niemożliwą do prawidłowego oczyszczenia.
E. Zaplanowanie frenulektomii jako postępowania pierwszego wyboru.
```
Wszystkie opcje to konkretne decyzje kliniczne o zbliżonej długości. Nie ma „tej łagodnej".

**Q19** — analogicznie: usuń z A, C i E frazy `niezależnie od biotypu`, `bez możliwości`, `mimo`. Przerób A na *„recesji, o ile biotyp jest cienki, bez ryzyka zapalenia"* — dystraktor prawdziwy w połowie, a nie oczywisty absurd.

---

## 5. Wada #4 — kalibracja trudności jest pozorna

Obecny rozkład etykiet:

| Poziom | Liczba | % |
|---|---|---|
| łatwe | 2 | 5,6% |
| średnie | 28 | 77,8% |
| trudne | 6 | 16,7% |

Dwa problemy:

1. **„Trudne" = dokładnie i wyłącznie 6 pytań wielostwierdzeniowych.** Trudność została przypisana po formacie, nie po treści. A jak pokazała sekcja 2, akurat te pytania są w praktyce **najłatwiejsze w całym arkuszu**, bo rozwiązuje je heurystyka. Etykiety są odwrócone względem rzeczywistości.
2. **78% w jednym koszyku to brak informacji.** Kategoria, do której trafia cztery na pięć pozycji, niczego nie różnicuje w ANTARES-ie — FSRS dostaje płaski sygnał wejściowy.

### Rubryka zastępcza (3 osie, sumujesz punkty)

| Oś | 0 pkt | 1 pkt | 2 pkt |
|---|---|---|---|
| **Poziom poznawczy** | odtworzenie definicji | zrozumienie zależności | zastosowanie w sytuacji klinicznej |
| **Liczba faktów sprawdzanych łącznie** | 1 | 2 | ≥3 |
| **Bliskość dystraktorów** | ≥2 martwe opcje | 1 martwa opcja | wszystkie 5 sensowne |

**0–1 pkt = łatwe · 2–3 pkt = średnie · 4–6 pkt = trudne**

Rozkład docelowy dla arkusza LDEK: **~25% łatwe / ~50% średnie / ~25% trudne**.

### Propozycja przeklasyfikowania

- **Na „łatwe" (obecnie średnie):** 6, 18, 26, 32, 34 → razem z 1 i 3 daje 7 pozycji (19%)
- **Na „trudne" (obecnie średnie):** 9, 14, 23, 25 → razem daje 10 pozycji (28%)
- Q7, Q30, Q31, Q36 zostają „trudne" **dopiero po naprawie opcji** z sekcji 2. W obecnej formie to „łatwe".

---

## 6. Wada #5 — martwe dystraktory

Dystraktor jest martwy, gdy w pilotażu wybiera go <5% zdających. Kandydaci:

| Q | Opcja | Dlaczego martwa | Naprawa |
|---|---|---|---|
| 8 | C (resztki Malasseza + cementoblasty) | Dwa niepowiązane byty naraz — nikt nie kupi | *„Powstaje ze zredukowanego nabłonka szkliwnego i odtwarza się wyłącznie z jego pozostałości."* |
| 8 | E (fibroblasty blaszki właściwej) | Nabłonek z fibroblastów — absurd kategorialny | *„Powstaje z nabłonka bruzdy i odtwarza się z warstwy podstawnej nabłonka jamy ustnej."* |
| 11 | E („nie umożliwia transportu żadnego") | Zaprzecza treści trzonu | *„Antygeny i płyn przemieszczają się wyłącznie wzdłuż powierzchni szkliwa, bez przejścia przez nabłonek."* |
| 34 | A (okostna beznaczyniowa) | Fałsz podręcznikowy pierwszego roku | patrz przepisanie niżej |
| 34 | E (usunięcie zwiększa ukrwienie) | Sprzeczne z intuicją każdego zdającego | patrz przepisanie niżej |
| 6 | C (kolczysta przed podstawną) | Trzon mówi „od najgłębszej" — natychmiast odpada | *„podstawna – kolczysta – rogowa – ziarnista – złuszczająca"* |
| 6 | E (pełne odwrócenie) | Odpada z tej samej przyczyny | *„podstawna – ziarnista – rogowa – kolczysta"* |
| 26 | B, C | Wewnętrznie sprzeczne („ulega przebudowie, dlatego nie dochodzi do…") | przeformułować bez autonegacji |

**Q34 — przepisanie w całości** (usuwa 2 martwe dystraktory + cue najdłuższej opcji, Δ spada z 40 do ~12 znaków):
```
34. Jakie następstwo może mieć odwarstwienie i usunięcie okostnej
    pokrywającej blaszkę korową wyrostka zębodołowego?

A. Utrata unerwienia kory przy zachowanym ukrwieniu z jamy szpikowej.
B. Zmniejszenie ukrwienia i unerwienia kory z ryzykiem jej częściowej resorpcji.   ← klucz
C. Zmniejszenie ukrwienia przy zachowanym unerwieniu z gałązek zębodołowych.
D. Nasilenie apozycji kości wskutek odsłonięcia warstwy korowej.
E. Brak zmian, bo warstwa korowa jest zaopatrywana wyłącznie od strony ozębnej.
```

---

## 7. Wada #6 — spójność liczbowa i redundancja

### 7a. Konflikt szerokości biologicznej (Q9 vs Q17)

- **Q9:** nabłonek łączący ≈ **2 mm**
- **Q17:** przyczep łącznotkankowy ≈ **1 mm**
- Suma = **3 mm**

Klasyczny pomiar Gargiulo daje szerokość biologiczną **2,04 mm** (nabłonek łączący ≈ 0,97 mm, przyczep łącznotkankowy ≈ 1,07 mm). Część polskich podręczników periodontologii podaje jednak „nabłonek łączący ok. 2 mm" — więc arkusz może być wewnętrznie zgodny ze skryptem, ale rozjechany z kanonem, na którym CEM potrafi oprzeć pytanie.

**Działanie:** zacytować źródło do obu liczb. Jeżeli zostaje wersja 2 + 1 mm, dopisać w uzasadnieniu Q9 jedno zdanie: *„W piśmiennictwie anglojęzycznym podaje się długość nabłonka łączącego ok. 1 mm (Gargiulo), a szerokość biologiczną łącznie ok. 2 mm."* Studenci i tak na to trafią.

### 7b. Redundancja Q31 ↔ Q33

Stwierdzenia 3, 4 i 5 z pytania 31 to **dokładnie te same trzy fakty**, które sprawdza pytanie 33 (zakotwiczenie Sharpeya, szybsza przebudowa niż kora, zanik po utracie zęba). Dwa pytania mierzą jedną jednostkę wiedzy — marnujesz slot i zawyżasz rzetelność arkusza sztucznie (wzrost alfa Cronbacha bez wzrostu pokrycia materiału).

**Działanie:** zostaw Q31 (wielostwierdzeniowe, po naprawie), a Q33 przebuduj na inny aspekt blaszki zbitej — np. jej obraz radiologiczny jako *lamina dura*, kanały Volkmanna przechodzące z jamy szpikowej do ozębnej, albo różnicę między blaszką zbitą a blaszką korową w RTG.

### 7c. Przeciek treści w trzonie — Q27

Trzon podaje: *„widoczne jest poszerzenie szpary ozębnej"*. Opcje D („zwężenie") i E („brak zmian włókien") odpadają **na podstawie samego trzonu**, bez wiedzy. Pytanie faktycznie ma 3 opcje.

**Naprawa:** utnij informację o poszerzeniu z trzonu.
> *„U pacjenta z przewlekłym przeciążeniem zgryzowym, bez cech zapalenia. Która adaptacja ozębnej jest najbardziej prawdopodobna?"*

### 7d. Q36, stwierdzenie 3 — dwuznaczność językowa

> *„Włókna nocyceptywne ozębnej mają niski próg pobudliwości bólowej."*

„Niski próg pobudliwości bólowej" da się przeczytać jako *„łatwo je pobudzić"* (fałsz — to receptory wysokoprogowe) albo jako *„pacjent ma niski próg bólu"*. Klucz zakłada pierwsze odczytanie, ale zdanie tego nie wymusza.

**Naprawa:** *„Włókna nocyceptywne ozębnej reagują dopiero na bodźce o dużym natężeniu, w przeciwieństwie do niskoprogowych mechanoreceptorów."*

### 7e. Q3 — tautologia

*„Dziąsło wolne tworzą: A. brzeg dziąsłowy i brodawka międzyzębowa"* — a w większości źródeł „dziąsło wolne" i „dziąsło brzeżne" to synonimy. Pytanie brzmi trochę jak „co tworzy X? — X i coś jeszcze". Do przeformułowania, np. przez pytanie o granicę anatomiczną (bruzda dziąsłowa) zamiast o skład.

---

## 8. Co jest zrobione dobrze — nie psuj tego

Żeby było jasne: warsztat konstrukcyjny jest tu **wyraźnie powyżej średniej** dla materiałów studenckich.

1. **Siatki faktorialne 2×2** w Q4, Q9, Q10, Q13, Q17, Q24, Q29, Q35. Dwie niezależne osie zmienności, cztery kombinacje + jedna opcja z trzeciej kategorii. To jest technika z podręczników psychometrii, nie z internetu. **Q29 to wzorcowy item całego arkusza**: wszystkie pięć opcji zaczyna się tą samą liczbą (0,1–0,4 mm), więc zero cue długości, a różnicowanie idzie po dwóch osiach (lokalizacja najwęższego odcinka × kierunek zmiany z wiekiem). Powielaj ten schemat.
2. **Zero „zaznacz", zero negacji kapitalizowanych, zero „wszystkie powyższe"** — zgodne z Twoim zmierzonym korpusem CEM.
3. **Homogeniczność gramatyczna dystraktorów** — w każdym pytaniu opcje mają tę samą część mowy i strukturę składniową. To rzadko się udaje.
4. **Pełne omówienia A–E dla 36/36** z wyjaśnieniem *dlaczego konkretnie ten dystraktor jest zły*, a nie tylko „ta odpowiedź jest błędna". To jest realna wartość dydaktyczna i to sprzedaje produkt.
5. **Uzasadnienia bez odniesień do liter** — nie ma „klucz to C", tylko opis merytoryczny. Zgodne z Twoją regułą (opcje i tak są tasowane na froncie).
6. **Pola „Lokalizacja kontrolna: s. X"** — dobra praktyka audytowa, ułatwia weryfikację Kasi.
7. **Winiety kliniczne** Q5, Q27, Q28 — dobry kierunek, tylko za mało (patrz niżej).

---

## 9. Braki pokrycia — czego w arkuszu nie ma

Tylko **4 z 36 pytań (11%)** wymagają zastosowania wiedzy w sytuacji klinicznej (Q5, Q19, Q27, Q28). Reszta to rozpoznawanie definicji. LDEK od kilku lat przesuwa się w stronę zastosowania — 11% to za mało.

Nieobsłużone tematy z zakresu „anatomia i fizjologia przyzębia", które CEM lubi:

- **Biotyp dziąsła** (cienki/gruby, metoda oceny przezierności sondy) — pojawia się jako tło w Q19, ale nie jest sprawdzany wprost
- **Płyn dziąsłowy (GCF)** — skład, mechanizm powstawania, przejście z przesięku w wysięk; wspomniany tylko marginalnie
- **Unaczynienie dziąsła** — splot podnabłonkowy, pętle naczyniowe brodawek, splot zębowo-dziąsłowy
- **Wskaźnik krwawienia / definicja zdrowia klinicznego przyzębia** wg klasyfikacji 2017
- **Recesje — klasyfikacja Millera lub Cairo** (czysta anatomia, mieści się w rozdziale)
- **Włókna oksytalanowe i elaunina** — pojawiają się tylko jako dystraktory, nigdy jako temat
- **Kanały Volkmanna / kość pęczkowa jako lamina dura w RTG**

**Rekomendacja:** dobić arkusz do **45 pytań** — 9 nowych, z czego minimum 6 klinicznych (winieta + decyzja). Docelowy udział pytań aplikacyjnych: **25–30%**.

---

## 10. Tabela zbiorcza: ocena 36 pytań

Legenda: ✅ do produkcji · ⚠️ poprawka techniczna · ❌ stop-ship

| Q | Temat | Klucz | Merytoryka | Konstrukcja | Trudność deklar. → real. | Status |
|---|---|---|---|---|---|---|
| 1 | Składowe przyzębia | C | ✅ | ✅ | łatwe → łatwe | ✅ |
| 2 | Szerokość dziąsła właściwego | D | ✅ | ✅ świetny dystraktor A (dziąsło zrogowaciałe) | średnie → średnie | ✅ |
| 3 | Podział dziąsła | A | ✅ | ⚠️ tautologia trzonu | łatwe → łatwe | ⚠️ |
| 4 | Szczelina dziąsłowa | B | ✅ | ✅ siatka 2×2 | średnie → średnie | ✅ |
| 5 | Znaczenie 2 mm | D | ✅ | ❌ cue absolutów + klucz najdłuższy | średnie → łatwe | ⚠️ przepisać |
| 6 | Warstwy nabłonka | B | ✅ | ⚠️ 2 martwe dystraktory | średnie → **łatwe** | ⚠️ |
| 7 | Nabłonki dziąsła | C | ⚠️ 7 dni? (weryfikacja) | ❌ heurystyka częstości | trudne → **łatwe** | ❌ |
| 8 | Pochodzenie nabłonka łączącego | D | ✅ | ⚠️ 2 martwe dystraktory (C, E) | średnie → średnie | ⚠️ |
| 9 | Morfologia nabłonka łączącego | C | ⚠️ 2 mm vs Gargiulo | ✅ siatka 2×2 | średnie → **trudne** | ⚠️ |
| 10 | Przyczep nabłonkowy | C | ✅ | ✅ siatka 2×2 | średnie → średnie | ✅ |
| 11 | Przepuszczalność | B | ✅ | ⚠️ klucz najdłuższy (Δ41) + martwe E | średnie → średnie | ⚠️ |
| 12 | Komórki plazmatyczne | D | ✅ | ✅ | średnie → średnie | ✅ |
| 13 | Łęk międzyzębowy | C | ✅ | ✅ siatka 2×2 | średnie → średnie | ✅ |
| 14 | Migracja leukocytów | A | ✅ | ✅ siatka 2×2 | średnie → **trudne** | ✅ |
| 15 | Tkanka łączna dziąsła | E | ✅ | ⚠️ „najlepiej" — miękki kwalifikator | średnie → średnie | ⚠️ |
| 16 | Włókna dziąsłowe | C | ❌ **transseptalne** | ❌ **C i E synonimy, brak prawidłowej opcji** | średnie → **niemierzalne** | ❌ **STOP** |
| 17 | Przyczep łącznotkankowy | A | ⚠️ patrz 7a | ✅ siatka 2×2 | średnie → średnie | ⚠️ |
| 18 | Przyczep nadzębodołowy | E | ✅ | ✅ | średnie → **łatwe** | ✅ |
| 19 | Naruszenie przyczepu | B | ✅ | ⚠️ cue absolutów, D bełkotliwe | średnie → łatwe | ⚠️ |
| 20 | Przyczepy wędzidełek (Placek) | E | ❌ **sprzeczne z kanonem** | ❌ heurystyka częstości | trudne → **łatwe** | ❌ **STOP** |
| 21 | Rodzaje cementu | C | ✅ | ❌ heurystyka częstości | trudne → **łatwe** | ❌ |
| 22 | AEFC | D | ✅ | ⚠️ klucz najdłuższy | średnie → średnie | ⚠️ |
| 23 | CIFC | B | ✅ | ⚠️ klucz najdłuższy | średnie → **trudne** | ⚠️ |
| 24 | CMSC | D | ✅ | ✅ siatka 2×2 | średnie → średnie | ✅ |
| 25 | AAC | C | ✅ | ⚠️ klucz najdłuższy | średnie → **trudne** | ⚠️ |
| 26 | Przebudowa cementu | A | ✅ | ⚠️ B i C autosprzeczne | średnie → **łatwe** | ⚠️ |
| 27 | Adaptacja do obciążenia | C | ✅ | ⚠️ przeciek w trzonie + klucz najdłuższy | średnie → łatwe | ⚠️ |
| 28 | Ozębna bez obciążenia | D | ✅ | ✅ dobra winieta | średnie → średnie | ✅ |
| 29 | Szerokość ozębnej | B | ✅ | ✅ **wzorcowy item arkusza** | średnie → średnie | ✅ |
| 30 | Komórki i macierz ozębnej | E | ✅ | ❌ heurystyka częstości | trudne → **łatwe** | ❌ |
| 31 | Kość wyrostka | E | ✅ | ❌ heurystyka + redundancja z Q33 | trudne → **łatwe** | ❌ |
| 32 | Warstwa korowa | B | ✅ | ✅ | średnie → **łatwe** | ✅ |
| 33 | Blaszka zbita | A | ✅ | ❌ klucz najdłuższy (Δ35) + redundancja z Q31 | średnie → łatwe | ⚠️ przepisać |
| 34 | Okostna | D | ✅ | ❌ klucz najdłuższy (Δ40) + 2 martwe | średnie → **łatwe** | ⚠️ przepisać |
| 35 | Triada Parmy | D | ⚠️ eponim — weryfikacja | ✅ siatka trójosiowa | średnie → średnie | ⚠️ |
| 36 | Naczynia, nerwy, chłonka | B | ⚠️ stwierdz. 3 dwuznaczne | ❌ heurystyka częstości | trudne → **łatwe** | ❌ |

**Podsumowanie:** ✅ 12 · ⚠️ 17 · ❌ 7

---

## 11. Plan naprawczy — kolejność działań

### Tura 1 — stop-ship (bez tego nie publikujesz)
1. **Q16** — rozstrzygnąć nomenklaturę ze skryptem, przepisać opcje, usunąć synonim
2. **Q20** — zacytować źródło do klasyfikacji Placka, ustalić klucz ostatecznie
3. **Q7, Q20, Q21, Q30, Q31, Q36** — podmienić zestawy opcji na przeliczone z sekcji 2

### Tura 2 — higiena statystyczna
4. Przepisać **Q5, Q11, Q22, Q23, Q25, Q27, Q33, Q34** pod kątem długości opcji (dopompuj dystraktor, nie skracaj klucza)
5. Przeliterować klucze do rozkładu **7/7/7/7/8**
6. Usunąć cue absolutów w **Q5** i **Q19**

### Tura 3 — jakość dystraktorów
7. Zastąpić 8 martwych dystraktorów (sekcja 6)
8. Usunąć przeciek treści z trzonu **Q27**
9. Rozwiązać redundancję **Q31 ↔ Q33** — przebudować Q33 na inny aspekt
10. Przeformułować **Q36 stwierdzenie 3** i **Q3**

### Tura 4 — weryfikacja merytoryczna (Kasia, ze źródłem w ręku)
11. Q7, stwierdzenie 3 — czas odnowy nabłonka zewnętrznego (7 vs 10–12 dni)
12. Q9 + Q17 — długość nabłonka łączącego i szerokość biologiczna (skrypt vs Gargiulo)
13. Q35 — triada Parmy: potwierdzić eponim i skład
14. Q17 — przyczep łącznotkankowy wokół implantu (uproszczenie vs strefa tkanki łącznej z włóknami równoległymi)

### Tura 5 — rozbudowa
15. Dopisać 9 pytań do 45, minimum 6 klinicznych (biotyp, GCF, unaczynienie, recesje, zdrowie kliniczne 2017)
16. Przeklasyfikować trudność wg rubryki 3-osiowej

### Tura 6 — walidacja empiryczna
17. Pilotaż na **min. 40 studentach**
18. Policzyć dla każdego itemu: `p` (wskaźnik trudności) i `r_pbis` (moc dyskryminacyjna)
19. **Odrzucić:** `r_pbis < 0,15` · `p > 0,90` · `p < 0,25`
20. Policzyć **efektywność dystraktorów** — każdy wybierany przez <5% oznaczyć do wymiany

---

## 12. Do wpisania do `GENERATOR_LDEK`

Pięć reguł, które ten audyt wyprodukował i które warto zakodować na stałe:

```
R1  ZASADA PŁASKIEGO WYSYCENIA (T-ZEST)
    Każde stwierdzenie występuje w 2–3 z 5 opcji.
    Zbiór stwierdzeń o najwyższej częstości nie może być równy żadnej opcji.
    Walidator: policz częstości -> zbiór {e : count(e) >= 3} != żadna opcja.

R2  ZAKAZ SYNONIMÓW W OPCJACH
    Żadne dwa dystraktory nie mogą być funkcjonalnymi synonimami
    w nomenklaturze źródła. Walidator: ręczny przegląd par opcji.

R3  KOMPLETNOŚĆ PRZESTRZENI ODPOWIEDZI
    Jeśli trzon opisuje byt X, opcja "X" musi znaleźć się na liście.
    Pytanie nie może karać prawidłowej wiedzy brakiem opcji.

R4  ZAKAZ PRZECIEKU W TRZONIE
    Trzon nie może zawierać informacji eliminującej dystraktory.
    Walidator: dla każdej opcji sprawdź, czy odpada wyłącznie na podstawie trzonu.

R5  ZAKAZ MONOPOLU NA WYWAŻENIE
    Klucz nie może być jedyną opcją bez kwantyfikatora absolutnego
    (bezwzględnie / zawsze / nigdy / każdy / wyłącznie / niezależnie od).
    Walidator: policz opcje zawierające absolut; jeśli == 4 i klucz jest piąta -> FAIL.
```

---

## 13. Jedno zdanie na koniec

Warsztat konstrukcyjny masz wysoki — siatki 2×2 i pełne omówienia A–E to poziom, którego nie ma większość komercyjnych baz na rynku. Zawalają dwie rzeczy: **pytania wielostwierdzeniowe zbudowane jako odchylenia od klucza** (co czyni je darmowymi) oraz **brak walidatora długości opcji**. Obie da się zamknąć regułą w generatorze i obie znikną na stałe.

Po turach 1–3 ten arkusz jest **8,5/10** i idzie do produkcji.

```

**Claude shared: AUDYT_Periodontologia_36q.md**

_[Artifact: AUDYT Periodontologia 36q]_

## Werdykt: **7,0/10 — dobry draft, nie do produkcji**

Merytoryka trzyma poziom (33–34/36 poprawnych), warsztat konstrukcyjny masz miejscami naprawdę wysoki. Ale są trzy rzeczy, które musisz naprawić, zanim to wejdzie do bazy — i jedna z nich jest brzydka.

### 🔴 1. Wszystkie 6 pytań wielostwierdzeniowych rozwiązuje się bez wiedzy

To najgorsze znalezisko. Zbudowałeś dystraktory jako *odchylenia od klucza* („klucz minus jedno prawdziwe", „klucz plus jedno fałszywe"), przez co prawdziwe stwierdzenia wysyciły się w opcjach, a fałszywe pojawiają się raz.

**Heurystyka:** policz, w ilu opcjach występuje każde stwierdzenie. Wybierz opcję zawierającą te, które są w ≥3 z 5 opcji. Nie czytaj treści.

| Q | Elementy w ≥3 opcjach | Wskazuje | Klucz |
|---|---|---|---|
| 7 | {1,3,4} | C | **C** |
| 20 | {2,4,5} | E | **E** |
| 21 | {1,2} | C | **C** |
| 30 | {3,5} | E | **E** |
| 31 | {3,4} | E | **E** |
| 36 | {1,2,5} | B | **B** |

**Skuteczność 6/6 = 100%.** Te pytania mają zerową moc dyskryminacyjną. Twoje „trudne" to w rzeczywistości najłatwiejsze itemy w arkuszu. W pliku masz przeliczone, płaskie zestawy opcji dla wszystkich sześciu.

### 🔴 2. Q16 — pytanie karze wiedzę

Trzon opisuje **włókna przezprzegrodowe (transseptalne)** — to one biegną ponad przegrodą i odpowiadają za dryf po utracie sąsiada. Klucz mówi „zębowo-zębodołowe", a uzasadnienie („tworzą sieć między zębami") jest wprost nieprawdziwe. **Opcji „przezprzegrodowe" w ogóle nie ma na liście.** Do tego C („zębowo-zębodołowe") i E („zębowo-kostne") to funkcjonalne synonimy — dwa nierozróżnialne dystraktory.

### 🔴 3. Q20 — klucz sprzeczny z klasyfikacją Placka

Klucz E zakłada, że *przyczep dziąsłowy jest patologiczny*. W kanonie Placka patologiczne są **brodawkowy i penetrujący brodawkę**, a śluzówkowy i dziąsłowy są fizjologiczne → prawdziwe byłyby 4 i 5, czyli **opcja C, która jest w arkuszu**. Student z podręcznikiem wybiera C i dostaje zero. Trzeba dosłownie zacytować zdanie ze skryptu SUM, zanim to opublikujesz.

### 🟡 Higiena statystyczna

- **9/36 = 25% klucz to jednoznacznie najdłuższa opcja.** Losowo 20%, Twój korpus CEM 16,9%. Czyli uczysz złego nawyku *i* rozdajesz punkty. Najgorsze: Q34 (Δ+40 znaków), Q11 (Δ+41), Q33 (Δ+35).
- **Rozkład kluczy A=13,9%, E=13,9%** — oba poniżej progu 15%.
- **Q5 i Q19:** klucz to jedyna opcja bez absolutu (*bezwzględne / każdego / wyklucza*). Klasyczny test-wiseness.
- **Kalibracja trudności pozorna:** 78% w koszyku „średnie", a „trudne" = dokładnie i wyłącznie format wielostwierdzeniowy. Trudność przypisana po formacie, nie po treści.

### 🟢 Co jest dobre — nie ruszaj

Siatki faktorialne 2×2 (Q4, 9, 10, 13, 17, 24, 29, 35) to technika z psychometrii, nie z internetu. **Q29 to wzorcowy item** — wszystkie opcje zaczynają się tą samą liczbą, więc zero cue długości, a różnicowanie idzie po dwóch osiach. Powielaj ten schemat. Do tego pełne omówienia A–E dla 36/36 z wyjaśnieniem *dlaczego ten konkretny dystraktor jest zły* — tego nie ma większość komercyjnych baz.

### Do dopisania: 5 reguł do generatora

Zasada płaskiego wysycenia, zakaz synonimów w opcjach, kompletność przestrzeni odpowiedzi, zakaz przecieku w trzonie, zakaz monopolu na wyważenie. Wszystkie z gotowymi walidatorami — sekcja 12 w pliku.

W dokumencie masz pełną tabelę 36 pytań (✅12 / ⚠️17 / ❌7), gotowe przepisania Q5, Q16, Q34 i plan naprawczy w 6 turach. **Po turach 1–3 to jest 8,5/10 i idzie do produkcji.**

Jedna uwaga na koniec: bez pilotażu na min. 40 studentach i policzenia `p` oraz `r_pbis` etykieta „trudności" pozostaje zgadywaniem — a to akurat masz jak zmierzyć, skoro ANTARES i tak loguje każdą odpowiedź.
