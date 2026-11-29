# Projektowanie dystraktorów

Ten plik jest sercem fabryki. Wszystko inne pilnuje, żeby pytanie nie było
złe — to pilnuje, żeby było dobre.

## Spis treści

1. [Zasada nadrzędna](#zasada-nadrzędna)
2. [Anatomia dystraktora](#anatomia-dystraktora)
3. [Rodziny konstrukcyjne](#rodziny-konstrukcyjne)
4. [Kalibracja trudności](#kalibracja-trudności)
5. [Zakazane chwyty](#zakazane-chwyty)
6. [Długość opcji](#długość-opcji)
7. [Pytania negatywne](#pytania-negatywne)
8. [Pytania zestawieniowe](#pytania-zestawieniowe)

---

## Zasada nadrzędna

**Dobry dystraktor to prawdziwe zdanie, w którym zmieniono dokładnie jedną
decydującą cechę.**

Nie zdanie fałszywe. Nie zdanie z innej bajki. Zdanie, które student
przygotowany w 80% uzna za prawdziwe, bo wszystko poza jednym elementem się
zgadza — i to właśnie ten jeden element jest tym, czego pytanie dotyczy.

Sprawdzian: jeżeli potrafisz wyeliminować dystraktor **bez** wiedzy, której
pytanie dotyczy, to jest to zły dystraktor.

Drugi sprawdzian: jeżeli po odsłonięciu klucza dystraktor wygląda absurdalnie,
był zbyt daleki. Dobry dystraktor po odsłonięciu klucza wygląda jak *„a, no
tak, przecież to dotyczy tamtego przypadku"*.

## Anatomia dystraktora

Każda błędna opcja musi mieć nazwane cztery rzeczy. Jeśli nie potrafisz ich
napisać, opcja jest wypełniaczem.

| Element | Pytanie kontrolne | Przykład |
|---|---|---|
| **Twierdzenie bazowe** | Z jakiego prawdziwego faktu to wyrosło? | „lidokaina ma czas półtrwania ~1,6 h" |
| **Kotwica** | Dlaczego to kusi? Co się w tym zgadza? | student pamięta, że to amid o średnim czasie działania |
| **Mutacja** | Co dokładnie zmieniono, z czego na co? | oś=czas · z „1,6 h" na „3,5 h" (wartość artykainy) |
| **Granica wykluczenia** | Jaki konkretny fakt to obala? | tabela farmakokinetyki — 3,5 h dotyczy bupiwakainy |

Zapisuj to w bloku `PROJEKT` w formacie jednolinijkowym:

```
B: mutacja=czas | kotwica=amid o średnim działaniu | granica=3,5 h to bupiwakaina
```

**Osie mutacji** — wybieraj jedną (maksymalnie dwie, i tylko gdy pytanie jest
o zależność między nimi):

kierunek · próg/wartość · lokalizacja · kolejność · wskazanie · przeciwwskazanie
· wyjątek · typ komórki/tkanki · materiał · czas · mechanizm · zakres
obowiązywania · laterality · faza

## Rodziny konstrukcyjne

Wybierz jedną rodzinę na pytanie i trzymaj się jej. Mieszanie rodzin w jednym
zestawie A–E daje nierówne opcje, a nierówność to cue.

### 1. Bliski minimalny sąsiad *(domyślna, uniwersalna)*

Weź prawdziwe zdanie, zmień jedną cechę decydującą. Powtórz cztery razy, za
każdym razem na tej samej osi albo na osiach pokrewnych.

> **Który parametr wzrasta w niewydolności nerek?**
> Klucz: stężenie fosforanów.
> Dystraktory: stężenie wapnia (kierunek odwrócony), stężenie kalcytriolu
> (kierunek odwrócony), stężenie erytropoetyny (kierunek odwrócony), wydalanie
> fosforanów (encja pokrewna, kierunek).

Zaleta: zawsze działa. Wada: przy całym batchu w tej rodzinie robi się monotonnie
— przeplataj innymi.

### 2. Macierz slotów mechanistycznych *(biochemia, farmakologia, fizjologia)*

Rozbij odpowiedź na 2–5 uporządkowanych slotów (enzym → substrat → produkt →
kofaktor). Zamroź wartości klucza. Każdy dystraktor **zachowuje wszystkie sloty
poza dokładnie jednym**. Cztery dystraktory razem powinny naruszać co najmniej
dwa różne sloty.

> Klucz: `dehydrogenaza pirogronianowa | pirogronian → acetylo-CoA | TPP, liponian, FAD, NAD⁺, CoA`
> D1: ten sam enzym, ten sam produkt, **kofaktor** podmieniony na biotynę (to jest karboksylaza pirogronianowa)
> D2: ten sam substrat, **produkt** zmieniony na szczawiooctan
> D3: **enzym** zmieniony na dehydrogenazę α-ketoglutaranową (ta sama rodzina, ten sam zestaw kofaktorów — bardzo mocny dystraktor)
> D4: ten sam enzym, **kierunek** odwrócony

To jest najlepsze narzędzie na przedmioty pamięciowe. Zamienia „wykuj listę" w
„zrozum, który element jest specyficzny", bo student musi trzymać całą strukturę
i sprawdzić ją slot po slocie.

### 3. Przecięcie ograniczeń *(winietki kliniczne, diagnostyka)*

Zadeklaruj 2–6 kryteriów z opisu przypadku. Klucz spełnia wszystkie. Co najmniej
trzy dystraktory łamią **dokładnie jedno** — każdy inne.

> Przypadek: wiek 45, ból samoistny nocny, dodatnia próba na zimno przedłużona,
> brak zmian okołowierzchołkowych w RTG, ząb reaguje na opuk poziomy.
>
> Klucz: zapalenie miazgi nieodwracalne objawowe (spełnia wszystko)
> D1: zapalenie odwracalne — łamie tylko „ból samoistny"
> D2: martwica miazgi — łamie tylko „dodatnia próba na zimno"
> D3: zapalenie okołowierzchołkowe ostre — łamie tylko „brak zmian w RTG"
> D4: pęknięcie zęba — łamie tylko wzorzec bólu

Genialne, bo wymusza czytanie **całego** opisu. Student, który skanuje pierwsze
zdanie, wpada w D1.

**Warunek:** każdy szczegół w winietce musi coś rozstrzygać. Ozdobniki („pacjent
przyszedł w towarzystwie żony") są zakazane — to nie realizm, to szum.

### 4. Para kontrastowa

Dwie opcje to lustrzane wersje jednej cechy (rośnie / maleje). Pozostałe trzy
dotyczą innych aspektów tego samego mikrotematu. Losuj, czy klucz należy do
pary.

Zasada logiczna: jeśli para jest wyczerpująca w tych samych warunkach, jedna z
nich **musi** być prawdziwa — chyba że źródło zna trzeci stan. Jeśli klucz leży
poza parą, każdy jej człon musi być fałszywy z **innego, jawnego powodu**.
Deklarowanie obu za fałszywe bez uzasadnienia to błąd konstrukcyjny.

### 5. Sąsiad numeryczny

Wartości wyłącznie z **tej samej tabeli, skali lub sekwencji** w źródle, albo z
udokumentowanej pomyłki. Zachowaj jednostki i precyzję. Zmień jedną wartość albo
jedną granicę zakresu.

Zakazane: liczby wymyślone „bo wyglądają wiarygodnie". Jeśli w źródle nie ma
sąsiada, nie rób pytania numerycznego z tego twierdzenia.

Uwaga na zaokrąglenia i wersje wytycznych — jeśli różnica między kluczem a
dystraktorem znika przy zaokrągleniu, pytanie jest wadliwe.

### 6. Podmiana członka zbioru / permutacja sekwencji

Wymień jeden element zbioru na rodzeństwo z tej samej hierarchii źródłowej.
Albo: przestaw kolejność tych samych elementów, nie dokładając nowych.

Dobre do klasyfikacji, etapów zabiegu, kolejności warstw, sekwencji gojenia.

---

## Kalibracja trudności

Trudność ma pochodzić z **bliskości decyzji**, nie z zaciemnienia.

**Dozwolone źródła trudności:**
- bliska dyskryminacja (dwie sąsiednie jednostki chorobowe)
- integracja (trzeba połączyć dwa fakty)
- mechanizm (trzeba rozumieć, nie pamiętać)
- zastosowanie (fakt w nowym kontekście)
- wyjątek (reguła i jej granica)
- sekwencja / próg

**Niedozwolone źródła trudności:**
- pokrętne sformułowanie
- brakujący kontekst
- egzotyka bez znaczenia klinicznego
- podwójna negacja
- celowa dwuznaczność

Test: jeśli po podaniu klucza student mówi *„aha, nie zrozumiałem pytania"* —
trudność była fałszywa. Jeśli mówi *„kurde, faktycznie, pomyliłem to z tamtym"* —
trudność była prawdziwa.

**Rozkład docelowy dla LDEK:** ~25% średnie, ~60% trudne, ~15% bardzo trudne.
Egzamin ma różnicować, nie przepuszczać.

---

## Zakazane chwyty

Każdy z poniższych sprawia, że pytanie jest wykrywalne bez wiedzy albo
niesprawiedliwe. Odrzucaj bezwzględnie.

**Zbyt łatwe:**
- niedopasowanie kategorii widoczne bez wiedzy dziedzinowej (pytanie o lek,
  opcja to nazwa zabiegu)
- mechanizm absurdalny albo niekliniczny
- wymyślona liczba bez oparcia w źródle
- sprzeczność widoczna z samego sformułowania
- opcja, której **żaden** częściowo przygotowany student nie obroniłby
- dwie lub więcej opcji usuwalne bez merytorycznego przypomnienia

**Konstrukcyjnie wadliwe:**
- **dwa niezależne błędy w jednym dystraktorze**, gdy pozostałe mają po jednym —
  to natychmiast wyróżnia go jako „ten najbardziej fałszywy"
- prawdziwy fakt o **innej encji** wklejony do pytania, którego trzon ustala
  encję (najczęstszy grzech generatorów — wygląda mądrze, jest bezwartościowy)
- odległa choroba/materiał/narzędzie użyte tylko dlatego, że jest fałszywe
- dystraktor napompowany dodatkowym zabiegiem lub następstwem tylko po to, żeby
  udawał trudność
- mutacja poza zadeklarowaną osią

**Językowo wykrywalne:**
- unikalny kwantyfikator absolutny („zawsze", „nigdy", „wyłącznie", „tylko") w
  jednej opcji — natychmiastowy cue. Jeśli używasz, użyj w co najmniej dwóch,
  albo uzasadnij dydaktycznie.
- klucz jako jedyna opcja niekategoryczna, gdy trzy pozostałe są kategoryczne
  (odwrotny cue — studenci uczą się, że „ostrożne" odpowiedzi są prawdziwe)
- mieszana gramatyka opcji (część rzeczownikowa, część zdaniowa)
- mieszane typy zdań (część o przyczynie, część o objawie)
- przeciek trzonu — słowo z trzonu powtórzone tylko w kluczu

---

## Długość opcji

Reguła jest **asymetryczna** i to jest celowe.

```
klucz:  NIGDY najdłuższy          (twarde)
klucz:  nie unikalnie najkrótszy   (>25% poniżej mediany = ostrzeżenie)
jeden dystraktor: MOŻE być długi   (do ~2,2× mediany, celowa pułapka)
pozostałe:        zbliżone         (rozrzut do ~35% mediany)
```

Długi dystraktor-pułapka to świadoma zasadzka na studentów, którzy nauczyli się,
że „najdłuższa odpowiedź zwykle jest poprawna". W realnym korpusie CEM klucz jest
ściśle najdłuższy tylko w **16,9%** przypadków — czyli **poniżej** losowego 20%.
Ta heurystyka jest fałszywa i warto ją karać.

**Warunek dopuszczalności długiego dystraktora:** jego długość musi pochodzić z
realnych kryteriów merytorycznych (dodatkowe kryteria diagnostyczne, wymienione
warunki, pełniejszy opis mechanizmu). Długość z waty — powtórzeń, ozdobników,
oczywistości — jest zakazana i wykrywalna.

Maksymalnie **jeden** taki dystraktor na pytanie.

---

## Pytania negatywne

Polaryzacja odwrócona: klucz jest **fałszywy**, cztery pozostałe są **prawdziwe**.

- Zaznacz negację **raz**, w trzonie, małymi literami: „…nie jest cechą…"
- Żadnych negacji w opcjach — podwójna negacja to okrucieństwo, nie trudność
- Klucz powstaje przez **jedną** celową mutację prawdziwego zdania
- Cztery foile muszą być **udowodnione jako prawdziwe** w tym samym zakresie —
  nie „prawdopodobnie prawdziwe"
- Zakaz łączenia z „wszystkie wymienione" — powstaje druga poprawna odpowiedź

Używaj oszczędnie: w korpusie CEM ~10,7% pytań. To nie jest podstawowa forma.

---

## Pytania zestawieniowe (T-ZEST)

Pięć numerowanych stwierdzeń, opcje A–E to kombinacje numerów.

**Konstrukcja — kolejność ma znaczenie:**

1. Napisz pięć **niezależnie sprawdzalnych** stwierdzeń, bez numerów
2. Ustal wartość logiczną każdego wobec źródła
3. Nałóż maskę prawdy (ile i które prawdziwe)
4. Przetasuj kolejność stwierdzeń
5. Ponumeruj 1–5
6. Zbuduj kombinacje A–E

**Liczba prawdziwych stwierdzeń musi się zmieniać między pytaniami** — od zera
do pięciu. Jeśli w każdym pytaniu prawdziwe są dokładnie trzy, student przestaje
czytać treść i zaczyna liczyć pozycje. Skrajności („żadne z wymienionych",
„wszystkie wymienione") mają się zdarzać rzadko, ale muszą się zdarzać —
inaczej student wie z góry, że nigdy nie są kluczem.

**Prawdziwe stwierdzenia nie mogą siadać na stałych pozycjach.** W zmierzonym
batchu ortodontycznym pozycja 5 była prawdziwa w 75% pytań — to wzorzec
wykrywalny bez żadnej wiedzy. Udział każdej pozycji trzymaj blisko średniej.

Obu rzeczy nie da się utrzymać ręcznie. Używaj `scripts/zest_builder.py`.

**Reguły kombinacji — inaczej klucz da się odgadnąć bez wiedzy:**

- Opcje mają **różną liczbę** pozycji — w pytaniu co najmniej trzy różne
  długości. Dopuszczalne są „tylko 3", „wszystkie wymienione" i „żadne
  z wymienionych". Pięć opcji o identycznej długości to sam w sobie wzorzec
  i batch takich pytań wygląda jak wygenerowany maszynowo.
- **Kardynalność klucza nie może być unikalna**: co najmniej dwie błędne opcje
  mają tyle samo pozycji co klucz. To jest właściwa ochrona przed liczeniem
  zamiast czytania — nie równa długość wszystkich, tylko brak wyróżnienia klucza.
- Co najmniej **trzy** opcje leżą blisko klucza (różnica ≤2 pozycji: podmiana,
  dodanie albo usunięcie jednego elementu)
- Każde stwierdzenie występuje w **podobnej liczbie** opcji
- **Żadna heurystyka częstościowa nie może wskazać klucza** — jeśli stwierdzenie
  nr 3 jest w czterech opcjach na pięć, student wybierze opcję z trójką bez
  czytania stwierdzeń
- Co najmniej **dwie** błędne kombinacje różnią się od klucza o **jeden element**
- Każde stwierdzenie musi być w co najmniej jednej opcji **i** nieobecne w co
  najmniej jednej — inaczej nie wpływa na decyzję
- Nigdy nie powtarzaj tej samej kombinacji w jednym pytaniu
- Numery w opcjach **rosnąco**: „1, 3 i 4", nie „3, 1 i 4"

**Batch:** nie powtarzaj tej samej maski prawdy między pytaniami. Nie rób
nawyku, że prawdziwe są zawsze 1, 2 i 3 — to pierwsza rzecz, jaką student
zauważy. Odsetek prawdziwych na każdej pozycji trzymaj w przedziale 35–65%.

**Opisy mutacji w bloku PROJEKT wylicza generator, nie autor.** Ręcznie pisane
opisy „podmiana pozycji X na Y" rozjeżdżają się z treścią przy każdej zmianie
kombinacji — w pomiarze 15 z 20 deklaracji było fałszywych, mimo że brzmiały
wiarygodnie. `zest_builder.py` wypisuje gotowe linie; uzupełniaj wyłącznie
`kotwica=` i `granica=`. Zgodność sprawdza bramka w `audit_batch.py`.

**Format trzonu i opcji:** patrz `styl-cem.md`.
