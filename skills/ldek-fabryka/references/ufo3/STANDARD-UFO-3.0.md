# STANDARD UFO 3.0 — warstwa wyjaśnień Kurs na LDEK

**Wersja:** 3.0.2 · **Data:** 2026-10-09 (3.0: 2026-10-06) · **Status:** obowiązuje dla każdego nowego wyjaśnienia i dla migracji całej bazy (18 856 pytań)
**Zastępuje:** STANDARD-WYJASNIEN 1.0 (proza z emoji) i konwencje v2 / v2.2 z PROTOKOL-UFO.
**Czytelnicy:** pisarz (Claude w fabryce), konwerter (migracja starych wyjaśnień), recenzent ślepy, recenzent kliniczny, Cursor (render i UI), Miłosz.

Ten plik jest samowystarczalny. Agent, który dostaje tylko ten plik, pytanie i materiał źródłowy, ma napisać wyjaśnienie zgodne ze standardem i samodzielnie sprawdzić je checklistą z sekcji 9.

---

## 0. Co się zmienia względem UFO 2.x (TL;DR)

| # | Zmiana | Dlaczego |
|---|---|---|
| 1 | **Jedna rola na blok.** Każdy blok ma jedno zadanie i pytanie kontrolne. Blok, którego usunięcie nic nie zabiera, nie istnieje. | Zasada, koniec mechanizmu i Pułapka mówiły to samo trzy razy (chs-11-011). Czytelnik z ADHD po drugim powtórzeniu przechodzi w skanowanie i gubi to, co nowe. |
| 2 | **Celujemy w granicę decyzji.** Nowe obowiązkowe pole `pivot`: najsilniejszy dystraktor + kryterium, które go odcina od klucza. Mechanizm i Pułapka budowane wokół `pivot`. | chs-10-014: wyjaśnienie zaczynało od objawu Vincenta, który mają obie torbiele z pary klucz–dystraktor. Rozstrzygające cechy (lokalizacja, wiek) były na drugim planie albo wcale. |
| 3 | **Pytania zestawieniowe zawsze jako `statement_set`.** Koniec tekstowych komentarzy „Usuń 4); dodaj 3)”. Różnicę wyboru i klucza liczy UI. | Tryb rozkazujący brzmi jak instrukcja edycji, nie diagnoza. Tekst był generowany ze struktury, więc struktura powinna jechać do bazy. |
| 4 | **Komentarz do każdego dystraktora.** `distractors` obowiązkowe dla wszystkich opcji poza kluczem. | Box „Twój wybór” musi mieć treść niezależnie od tego, co ktoś kliknie. Statystyka klikalności dalej decyduje o kolejności i o tym, który komentarz dopracować. |
| 5 | **Neutralność rodzajowa i zero meta-odwołań** egzekwowane mechanicznie. | „miałeś”, „byłeś pewny” na kierunku, gdzie większość to kobiety. „W tym podziale” to odwołanie do źródła i sygnał, że stwierdzenie jest sporne. |
| 6 | **Kontrast tylko z nowym wymiarem.** Tabela musi zawierać co najmniej jedną cechę, której nie ma w mechanizmie. | chs-10-004: tabela powtarzała trzy zdania mechanizmu. |
| 7 | **Wersja kontraktu `3`**, nowe pola `pivot` i `label` (krótki uchwyt stwierdzenia), twardsze limity redakcyjne. Kontrakt v2 dalej się renderuje, nowa treść idzie wyłącznie w v3. | Migracja bez wyłączania starych bloków. |

---

## 1. Zasady nadrzędne

1. **Gramatyka wizualna.** Każde wyjaśnienie ma te same sloty w tej samej kolejności. Po kilkunastu pytaniach użytkownik wie, gdzie patrzeć, i przestaje czytać od góry do dołu. Kreatywność idzie w treść, nigdy w formę.
2. **Jedna rola na blok** (sekcja 3). Test: zakryj blok. Jeśli nic nie zginęło, blok wypada.
3. **Granica decyzji przed opisem.** Wyjaśnienie odpowiada najpierw na pytanie „co odróżnia klucz od tego, co prawie wybrałem”, a dopiero potem „co wiem o kluczu”. Cechy wspólne klucza i `pivot` nie otwierają mechanizmu.
4. **Prawda kliniczna ważniejsza niż chwytliwość.** Typowa cecha nie staje się warunkiem bezwyjątkowym („zwykle bezobjawowa”, nie „przebiega niemo”). Strzałka `→` tylko dla zależności przyczynowej. Zasada z onkologii nie wędruje na zmiany nienowotworowe, bo dobrze brzmi.
5. **Trudne słowa, proste zdania.** Terminologia w rejestrze CEM (uczymy języka egzaminu), składnia krótka, zero rozbiegówek. Sedno w pierwszym zdaniu.
6. **Zero nowych faktów bez dowodu.** Każde twierdzenie ma pokrycie w źródle pytania (`dowód:` w PROJEKT) albo w treści pytania i opcji. Konwerter bez źródła nie dopisuje wiedzy w ogóle. Szczegóły dowodów: sekcja 9.4.
6a. **Siła twierdzenia = siła źródła** (3.0.2). Źródło mówi „może”, „często”, „zwykle”, „zaleca się”, „najkorzystniejsza” → blok nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna”, „nie da się” i nie stawia strzałki `→` jak przy pewnym skutku. Ślepa recenzja 114 pytań z protetyki (10.2026) wykazała, że w ok. 20% pytań blok mówił mocniej niż książka. Audyt automatyczny tego nie łapie, łapie tylko recenzja ze źródłem obok.
6b. **Opinia albo jedno badanie ≠ reguła** (3.0.2). Odsetki z pojedynczego badania, oceny autora („mała przydatność”), autorskie podziały i nazewnictwo inne niż powszechne nie trafiają do Zasady jako prawo ogólne. W Wyjaśnieniu forma „w obserwacjach klinicznych…”, „w badaniach…”, „opisuje się…”. Zakaz T4 nadal obowiązuje: bez „według autora / podręcznika”.
7. **Zwracamy się do treści, nie do człowieka.** Komentarz opisuje opcję („Pasuje wiekiem, ale…”), nie użytkownika („Wybrałeś, bo…”). Dzięki temu nie ma form rodzajowych i nie ma oceniania.
8. **Uczciwość wobec harmonogramu.** Żaden tekst nie obiecuje powtórki, której FSRS nie robi (zasada z KROKU 11.1).

---

## 2. Typy pytań

| `questionType` | Kiedy | Jednostka feedbacku |
|---|---|---|
| `single_best_answer` (SBA) | jedna poprawna opcja, opcje to treści | opcja |
| `statement_set` | „Oceń poprawność stwierdzeń…”, opcje to zestawy numerów („1, 2 i 5”, „tylko 4”, „wszystkie wymienione”) | stwierdzenie |

Pytania z opcjami zestawieniowymi zapisanymi jako SBA (17 pytań na prod z komentarzami „Usuń/dodaj”) są **niezgodne z 3.0** i idą do konwersji (`03-UNIFIKACJA`, sekcja C).

Poza zakresem 3.0: pytania kolejności, hotspot, 6-opcjowe `micro-exam` (kontrakt v2 obsługuje `a`–`f`, 3.0 też, bez zmian), `stoma-angielski` (D12).

---

## 3. Bloki — rola, pytanie kontrolne, limity

Limity: **twardy** = walidator w bazie i w Zod odrzuca. **Redakcyjny** = `ufo3_audit.py` daje WARN, recenzent decyduje.

### 3.1 `takeaway` — etykieta UI „Zasada”

- **Rola:** jedna rzecz do zapamiętania. Fiszka.
- **Pytanie kontrolne:** czy da się z tego zrobić kartę „przód/tył” i czy zrozumie ją ktoś, kto nie widział pytania?
- **Obowiązkowe** w obu typach.
- Limity: twardy 200 znaków, redakcyjny **≤ 140 znaków**, jedno zdanie albo wzór `A → B`. Bez boldów, bez list, bez „Pamiętaj, że…”.
- Najlepsze formy: wzorzec rozpoznania („Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → gruczołowa.”), próg liczbowy („Śluzówka zatoki widoczna, > 2 mm → najwcześniejszy objaw zapalenia.”), kontrast w jednym zdaniu.
- Zakazane: wyliczanka 4+ elementów połączonych `+` (to nie fiszka, to lista), zdanie, które jest tylko powtórzeniem klucza.

### 3.2 `distractors[id]` — box „Twój wybór” (po błędzie) i lista „Pozostałe odpowiedzi”

- **Rola:** dlaczego ta opcja kusi i w którym miejscu rozumowanie się łamie.
- **Pytanie kontrolne:** czy ktoś, kto kliknął tę opcję, dowie się, co dokładnie pomylił?
- **Obowiązkowe dla każdej opcji poza kluczem** (SBA). W `statement_set` pole nie istnieje.
- Limity: twardy 350 znaków, redakcyjny **≤ 22 słowa**, jedno zdanie (wyjątkowo dwa krótkie).
- Wzór dla winiet „najbardziej prawdopodobne”: **co pasuje + co przeważa za kluczem** („Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy i u młodszych.”). Nie „wykluczone”, bo w diagnostyce różnicowej rzadko coś jest wykluczone.
- Komentarz **zachowuje kwalifikatory opcji** („zawsze”, „główne”, „bez”, „dopiero”, „natychmiast”, „niezmieniona chorobowo”) i obala zdanie z tym kwalifikatorem, nie jego uproszczenie.
- Uzasadnia **dokładnie ten element**, przez który opcja jest fałszywa.
- Zakazane: „Odwraca obie definicje.” bez wskazania, które (za mało treści), tryb rozkazujący, druga osoba, forma rodzajowa, litery opcji.
- Komentarz nie obala tego, co w opcji jest prawdą, i nie „wzmacnia” dystraktora dodatkowym argumentem za nim.
- **Pytania z przeczeniem** („nie jest trafne”, „nie towarzyszy”, „z wyjątkiem”) (3.0.2): kluczem jest jedyne zdanie fałszywe, a pozostałe opcje są prawdziwe. Komentarz do nich mówi, dlaczego są prawdziwe, wzorem „Trafne: …” / „Towarzyszy: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.

### 3.3 `correctReason` — etykieta UI „Wyjaśnienie”

- **Rola:** mechanizm, czyli dlaczego Zasada jest prawdziwa.
- **Pytanie kontrolne:** czy jest tu „bo”, a nie tylko „jest”? Czy pierwsze zdanie wiąże dane z trzonu z decyzją i odcina `pivot`?
- **Obowiązkowe** w SBA. W `statement_set` opcjonalne (jedno zdanie spinające, ≤ 300 znaków), zwykle pomijane.
- Limity: twardy 900 znaków, redakcyjny **≤ 70 słów**, 2–3 akapity po 1–2 zdania.
- Budowa:
  1. **Akapit 1 = granica decyzji.** Dane z trzonu → kryterium z `pivot.criterion` → decyzja. Tu stoi to, co odcina najsilniejszy dystraktor.
  2. **Akapit 2 = mechanizm** w łańcuchu przyczynowym ze strzałkami tam, gdzie jest przyczyna.
  3. **Akapit 3 (opcjonalny) = granica stosowania**: kiedy to przestaje działać, wyjątek, kolejność w czasie.
- Bold: **1–3** na całość, wyłącznie nazwa jednostki, kryterium, wartość progowa. Nigdy całe zdania.
- Zakazane: ostatnie zdanie, które powtarza Zasadę innymi słowami (test w audycie: podobieństwo > 0,6 → WARN).

### 3.4 `trap` — etykieta UI „Co łatwo pomylić”

- **Rola:** heurystyka przenośna. Ma pomóc w pytaniu, którego użytkownik jeszcze nie widział.
- **Pytanie kontrolne:** czy to zdanie przyda się przy innym pytaniu z tego tematu? Czy celuje w `pivot`, a nie w dystraktory, których nikt nie klika?
- Opcjonalne. Pomijane, gdy jedyne, co da się napisać, to Zasada od drugiej strony, ogólna strategia rozwiązywania testów albo reguła bezwyjątkowa bez pokrycia w źródle. Pominięcie zapisz w PROJEKT: `uwaga: Pułapka pominięta — <powód>`.
- Realna skala (3.0.2): w protetyce (1 037 pytań) uczciwą Pułapkę dało się napisać w ok. 60% pytań. Brak Pułapki to nie wada, wymuszona Pułapka jest wadą.
- Limity: twardy 350 znaków, redakcyjny **≤ 220 znaków**, 1–2 zdania.
- Wzory: „Objawy agresji mają obie agresywne torbiele — różnicuje lokalizacja i wiek.”; „Kuszą objawy spektakularne; najwcześniejszy objaw radiologiczny jest najskromniejszy.”
- **Zakaz:** podobieństwo do Zasady ≥ 0,5 (C07, FAIL w fabryce i blokada zapisu w adminie; baza tego nie liczy). To była najczęstsza wada 2.x.

### 3.5 `contrast` — etykieta UI „Kontrast”

- **Rola:** zestawienie mylonej pary lub trójki w wymiarach, których mechanizm nie pokrywa.
- **Pytanie kontrolne:** czy tabela mówi coś, czego nie ma w Wyjaśnieniu?
- Opcjonalne. Wiersz 1 = nagłówek (`Cecha | X | Y`), max 4 wiersze danych, max 3 kolumny, komórka ≤ 80 znaków (twarde), redakcyjnie ≤ 40.
- Wymóg 3.0: **co najmniej jeden wiersz z cechą nieobecną w `correctReason`** (audyt: WARN „kontrast bez nowego wymiaru”).

### 3.6 `pivot` — niewidoczne w UI (nowe w 3.0)

```json
"pivot": { "option": "d", "criterion": "lokalizacja w przednim odcinku i przekraczanie linii pośrodkowej; wiek" }
```

- **Rola:** jawna deklaracja, przeciw czemu pisany jest mechanizm. Steruje audytem (czy akapit 1 zawiera kryterium, czy Pułapka celuje w `pivot`) i analityką (jeśli po 200 odpowiedziach najczęściej klikany dystraktor ≠ `pivot.option`, pytanie trafia do kolejki przepisania).
- SBA: `option` = id opcji ≠ klucz. `statement_set`: `statement` = id stwierdzenia, które najczęściej się myli (zwykle fałszywe brzmiące prawdziwie).
- `criterion` ≤ 120 znaków, język kliniczny, bez pełnych zdań.
- UI w 3.0 używa `pivot` w jednym miejscu: lista „Pozostałe odpowiedzi” zaczyna się od `pivot.option`, potem reszta w kolejności ekranowej.

### 3.7 `statements` i `optionStatements` — tylko `statement_set`

```json
"statements": [
  { "id": "s1", "number": 1, "label": "najczęściej po drugim przedtrzonowcu",
    "text": "Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.",
    "isTrue": false,
    "rationale": "Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec.",
    "correction": "Najczęściej po usunięciu górnego pierwszego trzonowca." }
],
"optionStatements": { "a": ["s2","s4","s5"], "b": ["s1","s2","s4"] }
```

- Liczba stwierdzeń: **2–12** (CEM ma pytania z 9–12 stwierdzeniami). Przy 9+ chipy zestawu w UI łamią się do drugiego rzędu, a etykiety muszą być krótkie (≤ 40 znaków redakcyjnie), żeby linie „Uznane za prawdziwe / Pominięte” dało się przeczytać.
- `text` = stwierdzenie dokładnie jak w trzonie (≤ 200).
- `label` (nowe, obowiązkowe w 3.0) = uchwyt ≤ 60 znaków, ten sam, którego UI używa w chipach różnicy i w liście werdyktów. Rzeczownikowo, bez czasownika w trybie rozkazującym.
- `rationale` ≤ 250 znaków redakcyjnie (350 twardo): dlaczego prawda albo dlaczego fałsz, dokładnie w elemencie, który przesądza. Bez znaku `|` (separator w batch.txt).
- `correction` **obowiązkowe dla fałszywych**: redakcyjnie ≤ 160 znaków (twardo 200): jak brzmi prawda. Dla prawdziwych zakazane.
- `optionStatements` generuje skrypt z tekstu opcji (`ufo3_build.py`), nigdy człowiek. Walidator sprawdza: zestaw klucza = dokładnie stwierdzenia prawdziwe; każdy inny zestaw ≠ zestaw klucza; każda opcja ma zestaw.
- Pole `distractors` w tym typie **nie istnieje**. „Twój wybór” renderuje UI z różnicy zestawów (sekcja 5.3).

---

## 4. Kontrakt danych v3

```ts
type Pivot =
  | { option: string; criterion: string }          // SBA
  | { statement: string; criterion: string };      // statement_set

type UfoV3Sba = {
  version: 3;
  questionType: "single_best_answer";
  takeaway: string;                        // 1–200 (WARN > 140)
  correctReason: string;                   // 1–900 (WARN > 70 słów)
  distractors: Record<string, string>;     // klucze = wszystkie options[].id ≠ correct_option_id; 1–350 (WARN > 22 słowa)
  pivot: { option: string; criterion: string };   // option ∈ keys(distractors); criterion 1–120
  trap?: string;                           // 1–350 (WARN > 220)
  contrast?: string[][];                   // 2–5 wierszy × 2–3 kolumny, komórka 1–80
};

type UfoV3StatementSet = {
  version: 3;
  questionType: "statement_set";
  takeaway: string;
  correctReason?: string;                  // ≤ 300
  statements: {
    id: string; number: number; label: string;      // label 1–60
    text: string; isTrue: boolean;
    rationale: string; correction?: string;         // correction ⇔ !isTrue
  }[];                                     // 2–12, number ciągłe od 1
  optionStatements: Record<string, string[]>;       // każda opcja; klucz == prawdziwe
  pivot: { statement: string; criterion: string };
  trap?: string;
  contrast?: string[][];
};
```

Reguły treści na **każdym** stringu (twarde: baza, Zod, fabryka; jedna tabela przypadków testowych `testy/test_negatywy.py` dla wszystkich trzech):

| Kod | Reguła | Uwagi |
|---|---|---|
| T1 | zero liter opcji | słowo „odpowiedź / opcja / wariant” w dowolnej odmianie + spacja + wielka litera A–F jako osobny wyraz („w odpowiedzi B”, „opcjach A”, „wariant (C”). Nie łapie „E. coli”, „witamina D” |
| T2 | zero nagłówków markdown | `#`–`######` na początku linii |
| T3 | zero emoji | U+2600–27BF, U+2B00–2BFF, U+1F000–1FAFF, U+FE0F; **dozwolone** ♀ ♂ (U+2640, U+2642) |
| T4 | zero meta-odwołań | „zgodnie z materiałem”, „w tym (samym) podziale”, „według skryptu/źródła/podręcznika/autorów”, „materiał podaje/wymienia”, „w prezentacji”, „jak podano” |
| T5 | zero form rodzajowych 2. os. | wyraz kończący się na -łeś, -łaś, -łbyś, -łabyś; „pewny/pewna jesteś”, „jesteś pewny/pewna” |
| T6 | zero trybu rozkazującego na początku komentarza do opcji | „Usuń”, „Dodaj”, „Zaznacz”, „Wybierz”, „Pamiętaj”, „Należy pamiętać” — bez względu na wielkość liter |
| T7 | zero odwołań pozycyjnych | „wszystkie / żadna / żaden / żadne z powyższych” |
| T8 | zero prostego cudzysłowu `"` | psuje JSONB przy eksporcie SQL; używaj „ ” |
| T9 | zero znaczników `TODO` | blokuje wsad niedokończonych pozycji z eksportu |

### 4.1 Te same reguły w trzech silnikach

Wzorce **nie** przenoszą się 1:1 — trzy silniki różnie rozumieją granicę słowa:

| Silnik | Granica słowa i litery | Przykład T5 |
|---|---|---|
| Python `re` | `\w`, `\b` są unikodowe | `\b\w+(łeś\|łaś)\b` |
| JS (Zod, i18n-lint) | `\w`, `\b` są ASCII — **wymagana flaga `u` i `\p{L}`** | `/\p{L}+(łeś\|łaś)(?!\p{L})/u` |
| PostgreSQL | `\b` = backspace; granice: `\m` (początek), `\M` (koniec), `\y` (dowolna) | `'\m\w+(łeś\|łaś)\M'` |

T1 w PG: `'\m(odpowied\w*\|opcj\w*\|wariant\w*)\s+\(?[A-F]\M'` z `~*` tylko dla słowa (litera wielka sprawdzana osobno: `~` na `\s\(?[A-F]\M`). Parzystość dowodzi test: te same fixture'y, te same werdykty w trzech implementacjach.

Zgodność wsteczna: v2 (SBA bez `pivot`, `distractors` częściowe, `statement_set` bez `label`) dalej przechodzi walidator i renderuje się jak dziś. Fabryka, konwerter i admin zapisują wyłącznie v3. Licznik postępu: `ufo_coverage` dostaje kolumnę `v3`.

---

## 5. Render i widoczność w UI

### 5.1 Stałe sloty (kolejność nigdy się nie zmienia, elementy tylko znikają)

1. Werdykt (Poprawnie / Niepoprawnie) + ikona; pod spodem jedna linia statusu pewności, jeśli dotyczy (5.4).
2. Linia „Poprawna odpowiedź” — **tylko gdy trzon i opcje są zwinięte**. Gdy opcje są widoczne, klucz jest już zaznaczony na zielono.
3. **Zasada** — nagłówek karty, serif (DM Serif Display), jedyny złoty element panelu.
4. **Twój wybór** — tylko po błędzie. SBA: pigułka z literą ekranową + tekst opcji + `distractors[selected]`. `statement_set`: chipy różnicy zestawu (5.3).
5. **Wyjaśnienie** — `correctReason` (SBA) albo lista werdyktów stwierdzeń (`statement_set`).
6. **Co łatwo pomylić** — `trap`, złota kreska 2 px z lewej.
7. **Kontrast** — tabela; na < 640 px karty zamiast tabeli (każda kolumna jednostki jako karta z wierszami cech).
8. **Pozostałe odpowiedzi** — zwinięte, zawsze ostatnie. Kolejność: `pivot.option` pierwszy, dalej kolejność ekranowa.

Reguła: **wszystko, co rozwinięte, stoi nad tym, co zwinięte.** Żaden widoczny blok nie stoi pod zwiniętą sekcją.

### 5.2 Macierz widoczności (wynik × pewność)

| Sytuacja | Widoczne od razu | Zwinięte pod „Pokaż wyjaśnienie” |
|---|---|---|
| Błąd (każda pewność) | 1, 3, 4, 5, 6, 7 | 8 |
| Błąd + „Na pewno” | jak wyżej + linia „Błąd przy wysokiej pewności” | 8 |
| Poprawnie + „Na pewno” | 1, 3 | 5, 6, 7, 8 |
| Poprawnie + „Nie wiem” | 1 + linia „Trafione bez pewności”, 3, 5, 6 | 7, 8 |
| Poprawnie + „Trochę wiem” | 1, 3, 5 | 6, 7, 8 |
| Przegląd (bez pewności) | 1, 3, 5 | 6, 7, 8 |

Cel: przy błędzie na 390 × 844 widać bez scrollowania werdykt, Zasadę i Twój wybór. Przy pewnej poprawnej odpowiedzi panel ma ≤ 30 słów.

### 5.3 `statement_set` w UI — szablony

Box „Twój wybór” = rząd chipów 1…n dla zestawu użytkownika i jedna linia diagnozy.

| Stan stwierdzenia | Chip | Tekst przy błędzie |
|---|---|---|
| prawdziwe, w zestawie | zielone wypełnienie, ✓ | — |
| fałszywe, w zestawie | czerwone, przekreślone, ✕ | **Uznane za prawdziwe:** {n}) {label} — to fałsz. |
| prawdziwe, poza zestawem | zielony przerywany kontur | **Pominięte:** {n}) {label} — to prawda. |
| fałszywe, poza zestawem | szare | — |

Kolejność linii: najpierw „Uznane za prawdziwe” (błąd przekonania), potem „Pominięte” (luka). Ten sam wzór w liście „Pozostałe odpowiedzi”, tylko w wersji skróconej: `Zawiera fałsz: 4) {label}. Pomija: 3) {label}; 5) {label}.`

Szablony tekstowe (jedno źródło: `features/shared/lib/ufo/copy.ts` i `ufo3_templates.py`, identyczne; test `copy.spec.ts` = selftest Pythona):

```
SET_INCLUDED_FALSE  = "Uznane za prawdziwe: {items} — to fałsz."
SET_MISSING_TRUE    = "Pominięte: {items} — to prawda."
OPT_CONTAINS_FALSE  = "Zawiera fałsz: {items}."
OPT_MISSES_TRUE     = "Pomija: {items}."
ITEM                = "{n}) {label}"
JOIN                = "; "            (etykiety same mają przecinki i „i”)
```

### 5.4 Linie statusu pewności (pod werdyktem)

Mapowanie w kodzie (`scheduler.ts: confidenceToRating`, stan 06.10): błąd → Again
niezależnie od pewności; poprawnie + „Nie wiem” → Hard; + „Trochę wiem” → Good;
+ „Na pewno” → Easy. Teksty mówią dokładnie tyle, ile robi harmonogram:

| Warunek | Tekst |
|---|---|
| błąd + `na_pewno` | Błąd przy wysokiej pewności — to pytanie wróci wkrótce. |
| poprawnie + `nie_wiedzialem` | Trafione bez pewności — pytanie wróci szybciej niż przy pewnej odpowiedzi. |
| poprawnie + `troche` | brak linii (zwykły harmonogram) |

Jeśli decyzja produktowa P4 (`05-PROMPTY-PRODUKTOWE.md`) zmieni trafienie bez
pewności na Again, tekst zmienia się w tym samym PR na „Trafione bez pewności —
liczymy to jak błąd, pytanie wróci wkrótce.” Nigdy wcześniej.

### 5.5 Render tekstowy w bazie (katalog, Word, schowek, podsumowanie bez UI bloków)

Renderuje baza (`render_explanation_blocks` → `render_explanation_blocks_v3`, migracja `ufo3_contract`, prod od 2026-10-09). Trigger przepisuje `explanation` przy każdej zmianie `explanation_blocks` i `options`. Ręczna edycja `explanation` przy pytaniu z blokami nie ma sensu, bo nadpisze ją następny zapis bloków.

```
**Poprawna odpowiedź:** {tekst opcji klucza}

**Zasada:** {takeaway}

{correctReason | lista werdyktów stwierdzeń}

> **Co łatwo pomylić:** {trap}

{contrast jako tabela GFM}

**Pozostałe odpowiedzi**

- *{tekst opcji pivot}* — {distractors[pivot]}
- *{tekst opcji}* — {distractors[id]}
```

Linia „Poprawna odpowiedź” stoi na samej górze (3.0.2, zgodnie z tym, co renderuje baza). Tekst `explanation` żyje też tam, gdzie opcji nie widać (katalog, eksport, schowek, kontekst tutora), a v2 zaczynało tak samo, więc stare i nowe wyjaśnienia wyglądają spójnie. Panel UI z blokami tej linii nie pokazuje, gdy opcje są widoczne (5.1, slot 2). Zaraz pod nią Zasada, nie na dole (3.0 zmienia decyzję z 1.0: efekt świeżości przegrywa z tym, że większość czyta pierwsze dwie linie). Werdykt stwierdzenia: `**{n}) {label} — prawda.** {rationale}` albo `**{n}) {label} — fałsz.** {rationale} {correction}`.

---

## 6. Język i forma

- **Bold**: 1–3 w `correctReason`, 0 w Zasadzie, 0–1 w dystraktorach, w Pułapce 0–1. Etykiety stwierdzeń w renderze nie liczą się do budżetu.
- **Kursywa**: łacina, nazwy gatunkowe. W renderze tekstowym tekst opcji w liście.
- **Strzałka `→`**: tylko przyczyna → skutek albo krok → krok w procedurze. Max 3 w akapicie. Współwystępowanie opisujemy słowami.
- **Liczby**: z jednostką i spacją niełamliwą (`2 mm`, `12 tygodni`), zakresy półpauzą bez spacji (`1–2 mm`). Liczby z trzonu zostają, bez strzałki sugerującej uniwersalny efekt.
- **Neutralność**: formy bezosobowe („liczy się”, „warto”), rzeczowniki („wybór”, „zestaw”), opis opcji zamiast opisu osoby.
- **Zakazane frazy**: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”, „to bardzo ważne zagadnienie”, „w praktyce klinicznej często” bez treści.
- **Polskie znaki typograficzne**: cudzysłowy „ ”, półpauza –, myślnik — dopuszczalny w prozie, w JSON zawsze typograficzne cudzysłowy (prosty `"` psuje JSONB).

---

## 7. Wzorce (przepisane pytania z prod)

### 7.1 SBA, winieta — chs-10-014 (torbiel gruczołowa)

Problem w 2.x: mechanizm otwierał objaw Vincenta (wspólny dla klucza i `pivot`), wiek 58 lat z trzonu niewykorzystany, Pułapka celowała w dystraktory nieagresywne, Zasada przedstawiała objaw Vincenta jak cechę gruczołowej.

```json
{
  "version": 3,
  "questionType": "single_best_answer",
  "takeaway": "Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → torbiel gruczołowa.",
  "correctReason": "Rozstrzygają dwie cechy z trzonu: **przedni odcinek żuchwy z przekroczeniem linii pośrodkowej** i **58 lat**. Torbiel rogowaciejąca rośnie typowo w tylnym odcinku i u młodszych, gruczołowa z przodu i w średnim wieku.\n\nPozostałe cechy wskazują na proces agresywny: rozdęcie kości → przerwanie blaszki zbitej → ucisk nerwu → drętwienie wargi (**objaw Vincenta**). Tak zachowują się obie torbiele z tej pary, więc same niczego nie różnicują.\n\nŻywe miazgi przemieszczonych zębów odsuwają torbiele zapalne.",
  "distractors": {
    "b": "Wymaga wcześniej usuniętego zęba o martwej miazdze; jest jednokomorowa i nie przekracza linii pośrodkowej.",
    "c": "Zwykle jednokomorowa z uwapnieniami; nie tłumaczy agresywnego wzrostu ani drętwienia wargi.",
    "d": "Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy (kąt, gałąź) i u młodszych pacjentów.",
    "e": "Wymaga częściowo zatrzymanego zęba z nawracającym zapaleniem, a tu zęby są żywe i bez stanu zapalnego."
  },
  "pivot": {
    "option": "d",
    "criterion": "przedni odcinek żuchwy i przekroczenie linii pośrodkowej; wiek 58 lat"
  },
  "trap": "Objawy agresji (rozdęcie, perforacja blaszki, drętwienie wargi) mają obie agresywne torbiele; różnicuje lokalizacja i wiek, a nie objawy."
}
```

Przed wsadem: `verify_source.py` dla rozkładu wieku obu torbieli — jeśli źródło go nie podaje, wiek wypada z mechanizmu i z `pivot.criterion`, zostaje sama lokalizacja.

### 7.2 SBA, pamięciowe — chs-11-011 (objaw radiologiczny zapalenia zatoki)

Problem w 2.x: Zasada, ostatni akapit mechanizmu i Pułapka mówiły to samo; komentarz do opcji o ścianie przyśrodkowej był błędny merytorycznie (zespół cichej zatoki to zapadanie się ścian do środka zatoki, a przemieszczenie ku jamie nosowej oznacza proces rozprężający).

```json
{
  "version": 3,
  "questionType": "single_best_answer",
  "takeaway": "Widoczna, pogrubiała powyżej 2 mm błona śluzowa zatoki → najwcześniejszy i najczęstszy objaw zapalenia w obrazowaniu.",
  "correctReason": "Pierwsza zmiana w obrazie dotyczy wyściółki: prawidłowa ma poniżej **2 mm** i jej nie widać, a obrzęk i przerost błony Schneidera dają pasmo wzdłuż ścian. Kość pozostaje nietknięta, bo **zmiany kostne** wymagają procesu powikłanego albo niszczącego.\n\nPoziom płynu wymaga nagromadzenia wysięku, dlatego pojawia się później i rzadziej niż pogrubienie śluzówki.",
  "distractors": {
    "a": "Zwężenie światła o połowę to skutek znacznego przerostu albo zmiany wypełniającej, a nie typowy obraz wczesnego zapalenia.",
    "b": "Zanik blaszki dna zatoki to cecha procesu niszczącego (guz, zapalenie powikłane); w niepowikłanym zapaleniu kość jest zachowana.",
    "c": "Poziom płynu występuje w ostrym zapaleniu, ale wymaga wysięku, więc pojawia się później i rzadziej niż pogrubienie śluzówki.",
    "e": "Uwypuklenie ściany przyśrodkowej ku jamie nosowej oznacza proces rozprężający (śluzowiak, guz), a nie niepowikłane zapalenie."
  },
  "pivot": {
    "option": "b",
    "criterion": "zmiany kostne tylko w procesie powikłanym albo niszczącym"
  },
  "trap": "Zmiany kostne i przemieszczenie ścian zatoki to sygnał procesu powikłanego albo rozprężającego, a nie zwykłego zapalenia."
}
```

`pivot` = b, bo to wybór użytkownika z tej sesji i najbardziej „spektakularny” dystraktor. Po 200 odpowiedziach `distractor_stats_90d` może to zmienić.

### 7.3 `statement_set` — chs-11-027 (połączenie ustno-zatokowe)

Problem w 2.x: komentarze „Usuń/dodaj”, Zasada sugerowała, że dodatnia próba Valsalvy nie służy rozpoznaniu.

```json
{
  "version": 3,
  "questionType": "statement_set",
  "takeaway": "Połączenie ustno-zatokowe najczęściej po pierwszym górnym trzonowcu; ujemna próba Valsalvy go nie wyklucza.",
  "statements": [
    {
      "id": "s1",
      "number": 1,
      "label": "najczęściej po drugim przedtrzonowcu",
      "text": "Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.",
      "isTrue": false,
      "rationale": "Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec.",
      "correction": "Najczęściej po usunięciu górnego pierwszego trzonowca."
    },
    {
      "id": "s2",
      "number": 2,
      "label": "krwawienie z nosa, przechodzenie płynów i powietrza",
      "text": "Do objawów należą krwawienie z nosa oraz przechodzenie płynów i powietrza między jamą ustną a zatoką szczękową.",
      "isTrue": true,
      "rationale": "Otwarte dno zatoki → swobodny przepływ krwi, płynów i powietrza między jamą ustną a zatoką."
    },
    {
      "id": "s3",
      "number": 3,
      "label": "sonda kulkowa napotyka opór kostny",
      "text": "Delikatne badanie dna zębodołu sondą kulkową ujawnia wyraźny opór kostny.",
      "isTrue": false,
      "rationale": "Opór kostny oznacza zachowane dno zębodołu; połączenie potwierdza właśnie jego brak.",
      "correction": "Sonda nie napotyka oporu kostnego."
    },
    {
      "id": "s4",
      "number": 4,
      "label": "przyczyny: anatomiczne, jatrogenne, patologiczne, urazowe",
      "text": "Przyczyny dzieli się na anatomiczne, jatrogenne, związane ze stanami patologicznymi oraz urazowe.",
      "isTrue": true,
      "rationale": "To pełny podział przyczyn połączenia ustno-zatokowego."
    },
    {
      "id": "s5",
      "number": 5,
      "label": "Valsalva ujemna przy zmianach w świetle zatoki",
      "text": "Próba Valsalvy bywa ujemna, gdy w świetle zatoki szczękowej znajdują się torbiele, polipy albo guzy.",
      "isTrue": true,
      "rationale": "Zmiana wypełniająca światło zatoki blokuje przepływ powietrza, więc wynik ujemny nie wyklucza połączenia."
    }
  ],
  "optionStatements": {
    "a": [
      "s2",
      "s4",
      "s5"
    ],
    "b": [
      "s1",
      "s2",
      "s4"
    ],
    "c": [
      "s2",
      "s3",
      "s5"
    ],
    "d": [
      "s2",
      "s4"
    ],
    "e": [
      "s1"
    ]
  },
  "pivot": {
    "statement": "s5",
    "criterion": "ujemna próba nie wyklucza połączenia"
  },
  "trap": "Ujemny test czynnościowy wyklucza tylko wtedy, gdy nic nie blokuje przepływu; zmiana w świetle zatoki daje wynik fałszywie ujemny."
}
```

### 7.4 `statement_set` z poprawką trzonu — chs-11-018 (przewlekłe zapalenie zatok)

Stwierdzenie 3 („alergia predysponuje do postaci ostrej” = fałsz) jest sporne: alergiczny nieżyt nosa bywa wymieniany także przy ostrym zapaleniu, a jedyne uzasadnienie w 2.x to meta-odwołanie „w tym podziale”. **Bloki tego nie naprawią** — trzeba zmienić trzon (osobny UPDATE treści, nie wsad bloków). Propozycja do weryfikacji źródłowej:

> 3) Podstawowym leczeniem tej postaci jest od początku zabieg endoskopowy zatok.

(fałsz: leczenie zaczyna się od steroidu donosowego i płukania, zabieg przy nieskuteczności leczenia zachowawczego). Klucz `1, 4 i 5` bez zmian.

### 7.5 SBA bez sensownej Pułapki — chs-10-004 (wyłuszczenie vs wyłyżeczkowanie)

Kontrast w 2.x powtarzał mechanizm wiersz po wierszu → w 3.0 wypada albo dostaje nowy wymiar (np. „kiedy wybieramy”: torebka gruba i spoista vs cienka, krucha, pękająca). Osobny problem treści: opcja z odwróconymi definicjami jest lustrem klucza, co zdradza parę kandydatów. To poprawka opcji w fabryce (sekcja 8 w `04-fabryka`, reguła „zakaz par lustrzanych”), nie w blokach.

### 7.6 Antyprzykład (wszystkie błędy 2.x naraz)

```json
{
  "takeaway": "Przedni odcinek + linia pośrodkowa + wielokomorowa + objaw Vincenta = gruczołowa.",   // wyliczanka, cecha wspólna jako cecha klucza
  "correctReason": "Agresywny wzrost → objaw Vincenta ... Zęby przemieszczone, ale miazga żywa.",     // otwiera cechą wspólną z pivot
  "distractors": { "a": "Usuń 4) ...; dodaj 3) ...", "b": "Odwraca obie definicje." },             // tryb rozkazujący; komentarz bez treści
  "trap": "Śluzówka ponad 2 mm to najczęstszy objaw.",                                               // = Zasada
  "contrast": [["Cecha","X","Y"],["Torebka","w całości","we fragmentach"]]                            // = mechanizm
}
```

---

## 8. Migracja całej bazy

Kolejka (D9 bez zmian): żywe > 100 odp./90 dni → 3853 → 401 → 9849 martwe. Pierwsze w kolejce: anatomia 1554, histologia 1128, biofizyka 852, patologia 453.

| Strumień | Wejście | Kto | Wyjście | Bramka |
|---|---|---|---|---|
| A. Przepisanie 50 draftów 2.x SBA (67 minus 17 ze strumienia B) | bloki v2 z prod | przepisywacz 3.0 | v3 | audyt + ślepa recenzja 100% |
| B. Konwersja 17 SBA-zestawieniowych | bloki v2 z „Usuń/dodaj” | `ufo3_build.py export` (etykiety i uzasadnienia przenosi mechanicznie) + przepisywacz uzupełnia `correction`, `pivot`, poprawia `label` | v3 `statement_set` | audyt 100% |
| C. Chirurgia 2349 (Standard 1.0) | proza z emoji | parser (`parse-standard-v1.ts`) → v2 → pisarz uzupełnia braki do v3 | v3 | audyt + ślepa recenzja 10% |
| D. Proza poza standardem (~13,4k own + ~4,6k uczelnia) | `explanation` | konwerter 3.0 („zero nowych faktów”) | v3 albo v3-częściowe + `DO-UZUPEŁNIENIA` | audyt + recenzja 10% |
| E. Uzupełnienia | lista `DO-UZUPEŁNIENIA` | pisarz 3.0 ze źródłem | v3 pełne | audyt + `verify_source` + recenzja 100% |

v3-częściowe (tylko strumień D): dozwolone tymczasowo `distractors` niepełne i brak `pivot` → zapis jako `version: 2` z flagą w raporcie. Do v3 dopiero po E. Nie oszukujemy wersji.

Wsad: `apply-blocks.mjs` (albo `apply_explanation_blocks(batch, source, dry_run)` w bazie), partie po 50, najpierw dry-run, raport, potem zapis. Rollback: `rollback-blocks.mjs` (legacy zachowane w `explanation_legacy`, każda zmiana ma wpis w `question_edits`). Staging nie ma kopii bazy pytań, więc dla wsadów bloków liczy się dry-run na prodzie. Na stagingu testuje się zmiany SQL.

**Strumień D ze źródłem (sprawdzony na protetyce, 10.2026).** Gdy do przedmiotu jest podręcznik w tekście z `[s.N]`, konwerter dopisuje brakujące elementy (komentarz do dystraktora, korektę, kryterium PIVOT) ze źródła, z cytatem, zamiast zostawiać TODO. Wynik: 1 033 pytania v3 pełne w jednej nocy, 0 FAIL, 0 WARN `--strict`. Procedura do powtórzenia na kolejnym przedmiocie:
1. Przepisanie partiami po 50: `claude/ufo3/KARTA-AGENTA-PRZEPISYWANIE.md` (bloki do `praca/<p>.body.txt`, nagłówki pytań skleja `narzedzia/scal_body.py`, więc ID, trzonu, opcji i klucza nie da się zmienić przypadkiem).
2. Ślepa recenzja próbki co najmniej 10%.
3. Przejście utwardzające po recenzji: `claude/ufo3/KARTA-KOREKTORA-UTWARDZANIE.md`. Siła twierdzeń, opinie jako reguły, zdania bez pokrycia, liczby, PIVOT.
4. Wsad z dry-runem, raport stanu jak `STAN-PROTETYKA-UFO3-PROD-2026-10-09.md`.

---

## 9. Kontrola jakości

### 9.1 Bramki automatyczne `ufo3_audit.py`

Baza (U1) i Zod (U2) egzekwują C01–C06, C08 i T1–T9. C07 i wszystkie E* liczy fabryka (`ufo3_audit.py`) i admin (podpowiedzi; C07 blokuje zapis v3).

FAIL (blokuje wsad):

| Kod | Sprawdzenie |
|---|---|
| C01 | `version == 3`, `questionType` poprawny |
| C02 | pola obowiązkowe (SBA: takeaway, correctReason, distractors dla wszystkich nie-kluczy, pivot; SS: takeaway, statements z label, optionStatements, pivot; correction ⇔ fałsz) |
| C03 | limity twarde znaków i kształt contrast |
| C04 | dowolny kod T1–T9 na dowolnym stringu (raport podaje kod T) |
| C05 | `pivot` wskazuje istniejący dystraktor / stwierdzenie |
| C06 | `optionStatements` zgodne z tekstem opcji i kluczem, zestawy unikalne |
| C07 | podobieństwo Zasada ↔ Pułapka ≥ 0,5 (współczynnik nakładania rdzeni słów treściowych) — tylko fabryka i admin |
| C08 | bold w Zasadzie albo lista w Zasadzie |
| C00 | bloki o złych typach — audyt redakcyjny niemożliwy (zawsze razem z C01/C02) |

WARN (decyduje recenzent):

| Kod | Sprawdzenie |
|---|---|
| E01 | Zasada > 140 znaków albo 4+ elementy połączone `+` |
| E02 | `correctReason` > 70 słów albo > 3 akapity |
| E03 | dystraktor > 22 słowa |
| E04 | ostatni akapit `correctReason` ↔ Zasada podobieństwo > 0,6 |
| E05 | słowa z `pivot.criterion` nieobecne w akapicie 1 |
| E06 | Pułapka bez słowa treściowego z opcji/stwierdzenia `pivot` (ani z kryterium) |
| E07 | kontrast bez wiersza spoza `correctReason` |
| E08 | bold w `correctReason` = 0 albo > 3; w Pułapce albo dystraktorze > 1 |
| E09 | > 3 strzałki w akapicie |
| E10 | kwalifikator opcji („zawsze”, „główne”, „bez”…) nieobecny w jej komentarzu |
| E11 | akapit 1 nie dzieli żadnego słowa treściowego z trzonem |
| E12 | podobieństwo Zasada ↔ Pułapka 0,35–0,5 (strefa ostrzegawcza przed C07) |
| E13 | `correction` > 160 znaków |
| E14 | `rationale` stwierdzenia > 250 znaków |
| E15 | przy 9–12 stwierdzeniach etykieta > 40 znaków |

### 9.2 Ślepa recenzja (osobne okno, bez dostępu do intencji autora)

Recenzent dostaje pytanie bez klucza, rozwiązuje, potem dostaje bloki i odpowiada na 8 pytań:
1. Czy klucz jest jedyną obronną odpowiedzią?
2. Który dystraktor był dla Ciebie najsilniejszy? Czy to `pivot`?
3. Czy akapit 1 Wyjaśnienia odcina ten dystraktor?
4. Czy którykolwiek blok można usunąć bez straty?
5. Czy Zasada działa jako fiszka bez pytania?
6. Czy Pułapka pomoże w innym pytaniu z tematu?
7. Czy któreś zdanie jest prawdą tylko „w tym źródle”?
8. Czy jakaś cecha typowa udaje bezwyjątkową?
9. Czy któreś zdanie mówi mocniej niż źródło („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku, który jest tylko częsty)? (3.0.2)

### 9.3 Recenzja kliniczna (próbka, człowiek)

Fakty liczbowe (głębokości, progi, odsetki), kierunki zależności, nazwy jednostek w brzmieniu CEM, aktualność wytycznych (steroidy, antybiotyki). Każde „nie jestem pewny” → `verify_source.py` albo wypada. Recenzent kliniczny przegląda **wszystkie** wiersze `wiedza-ogólna:` i `korekta-legacy:` z PROJEKT, nie próbkę.

### 9.4 Dowody w PROJEKT (3.0.2)

PROJEKT nie trafia do bazy. To ślad, z którego da się sprawdzić każde zdanie bloków.

| Wiersz | Kiedy | Reguła |
|---|---|---|
| `dowód: [s.N] „dosłowny fragment”` | **co najmniej jeden na pytanie**, potwierdzający klucz albo rozstrzygające stwierdzenie; każdy fakt spoza trzonu, opcji i starego wyjaśnienia | fragment ≥ 8 słów, przepisany dosłownie (z literówkami źródła), strona = ostatni znacznik `[s.N]` nad fragmentem; jedna myśl = jeden wiersz = jeden cudzysłów; `verify_source.py` → 0 niepotwierdzonych |
| `wiedza-ogólna: <czego dotyczy>` | fakt konieczny, którego źródło nie pokrywa | nigdy jako `dowód:` (verify_source traktuje każdy `dowód:` jak cytat); oszczędnie; pytanie nadal musi mieć ≥ 1 prawdziwy `dowód:` |
| `korekta-legacy: <co było> → <co jest> [s.N]` | stare wyjaśnienie sprzeczne ze źródłem | sprzecznego faktu nie przenosi się do bloków |
| `spór-klucza: [siła: niska/średnia/wysoka] …` | klucz broni się, ale inna opcja też ma oparcie | bloki pisze się pod klucz, pytanie idzie też na listę konfliktów |
| `treść: <wada> \| propozycja: <nowe brzmienie>` | wada trzonu albo opcji | bloki nie naprawiają treści pytania; zmiana treści to osobny UPDATE |
| `uwaga: E0x — …` / `uwaga: Pułapka pominięta — …` | WARN zostawiony świadomie, pominięty blok | — |

Klucz, który nie broni się źródłem: bloków się nie pisze, pytanie idzie do pliku konfliktów (ID + opis + cytat). Bloki nie obchodzą sporu.

---

## 10. Słowniczek etykiet UI (jedno źródło: `messages/pl.json`)

| Klucz | Tekst |
|---|---|
| `feedbackPrinciple` | Zasada |
| `feedbackYourChoice` | Twój wybór |
| `feedbackExplanation` | Wyjaśnienie |
| `feedbackConfusion` | Co łatwo pomylić |
| `feedbackContrast` | Kontrast |
| `feedbackRemaining` | Pozostałe odpowiedzi |
| `feedbackShowMore` | Pokaż wyjaśnienie |
| `feedbackSetIncludedFalse` | Uznane za prawdziwe: {items} — to fałsz. |
| `feedbackSetMissingTrue` | Pominięte: {items} — to prawda. |
| `feedbackOptionContainsFalse` | Zawiera fałsz: {items}. |
| `feedbackOptionMissesTrue` | Pomija: {items}. |
| `feedbackHypercorrection` | Błąd przy wysokiej pewności — to pytanie wróci wkrótce. |
| `feedbackLuckyGuess` | Trafione bez pewności — pytanie wróci szybciej niż przy pewnej odpowiedzi. |

---

## 11. Nowe pytania z fabryki (3.0.2)

Fabryka (`ldek-fabryka`, od v4) pisze pola UFO 3.0 od razu, bez prozy. Kolejność w pliku batcha i przepływ:

```
plan → twierdzenia → konstrukty → dystraktory → trzon i opcje → apply_plan.py (litery ostateczne)
  → pola UFO: WYJAŚNIENIE, ZASADA, PIVOT, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST
  → verify_source.py → audit_batch.py → ufo3_build.py build → ufo3_audit.py (0 FAIL)
  → ślepa recenzja → ldek-eksport: INSERT pytań + UPDATE explanation_blocks w tej samej transakcji
```

- `WYJAŚNIENIE:` stoi jako pierwsze pole UFO, treść od następnej linii. Narzędzia fabryki i eksportu traktują wszystko od `WYJAŚNIENIE:` do `PROJEKT:` jako strefę wyjaśnienia i sprawdzają w niej meta-odwołania i litery.
- W `statement_set` `WYJAŚNIENIE` to jedno zdanie spinające (≤ 300 znaków). Pole musi istnieć, bo wymagają go parsery fabryki i eksportu.
- Eksport wstawia pytania, a potem w tej samej transakcji ustawia `explanation_blocks` (dopasowanie po `topic_id` + treść trzonu). Trigger renderuje `explanation`, constraint odrzuca bloki niezgodne z kontraktem i wtedy wycofuje się cały batch. Pytanie nigdy nie jest widoczne bez wyjaśnienia v3.

---

## Changelog

- **3.0.2 (2026-10-09)** — wnioski z przepisania protetyki (1 037 pytań, ślepa recenzja 114): zasady 6a „siła twierdzenia = siła źródła” i 6b „opinia ≠ reguła”, wzór pytań z przeczeniem (3.2), realna skala Pułapki i obowiązek odnotowania pominięcia (3.4), pytanie 9 ślepej recenzji, sekcja 9.4 „Dowody w PROJEKT” (≥ 1 `dowód:` na pytanie, `wiedza-ogólna`, `korekta-legacy`, `spór-klucza`, `treść`), strumień D ze źródłem (8). Render 5.5 zgodny z bazą: linia „Poprawna odpowiedź” nad Zasadą. Nowa sekcja 11: nowe pytania z fabryki w 3.0 i ścieżka SQL.

- **3.0.1 (2026-10-08)** — limit stwierdzeń 8 → 12 (pytania CEM z 9–12 stwierdzeniami); te same zmiany w SQL i Zod (U1, U2), także dla gałęzi v2 `statement_set`.

- **3.0 (2026-10-06)** — jedna rola na blok, `pivot`, `label`, obowiązkowe `distractors` i `correction`, `statement_set` dla zestawieniowych, szablony „zawiera/pomija”, Zasada na górze renderu, neutralność rodzajowa, zakaz meta-odwołań, macierz widoczności, kontrast z nowym wymiarem.
