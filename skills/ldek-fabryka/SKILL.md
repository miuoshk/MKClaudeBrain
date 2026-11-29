---
name: ldek-fabryka
description: "Generuje pytania egzaminacyjne LDEK/LEK/kolokwiów w stylu CEM z materiału źródłowego (PDF, PPTX, skrypt, notatki, podręcznik) — pytania jednokrotnego wyboru A–E z celowo zaprojektowanymi dystraktorami i wyjaśnieniami. Użyj ZAWSZE, gdy użytkownik prosi o wygenerowanie, napisanie, ułożenie lub wyprodukowanie pytań testowych z materiału medycznego/stomatologicznego, wspomina fabrykę pytań, batch pytań, bazę pytań, pytania z PDFa, pytania do LDEK/LEK/OSCE/kolokwium, albo chce ulepszyć istniejące pytania. Użyj też, gdy prosi o dystraktory, klucz odpowiedzi, wyjaśnienia do pytań, albo o przerobienie materiału na test. Wynik: plik .txt gotowy do walidacji merytorycznej i do etapu 2 (audyt + SQL)."
---

# Fabryka pytań LDEK

Cel: pytania, których nie powstydzi się doświadczony egzaminator. Nie „poprawne
formalnie" — **dyskryminujące**. Takie, w których student, który umie 80%,
wybiera źle, a student, który umie 95%, wybiera dobrze.

Kluczowa asymetria: napisanie trzonu i klucza zajmuje 2 minuty i każdy to umie.
Cała wartość pytania siedzi w **czterech dystraktorach**. Człowiek pisze je
ostatnie, zmęczony, i wtedy sypie wypełniaczem. Fabryka projektuje je pierwsze,
świadomie, według nazwanego mechanizmu.

Dlatego kolejność jest odwrócona: najpierw ustal **granicę decyzyjną**, potem
zaprojektuj błędy, dopiero na końcu napisz treść.

**Od v4 fabryka pisze wyjaśnienia od razu w standardzie UFO 3.0** (pola
ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST),
nie prozą. Standard: `references/ufo3/STANDARD-UFO-3.0.md` (3.0.2), nowsza wersja
w projekcie Kurs na LDEK (`claude/UFO-3.0-STANDARD.md`) ma pierwszeństwo. Batch bez pól UFO jest dziś długiem: trzeba go
potem konwertować, a pytanie bez bloków v3 nie dostaje w aplikacji boksów
„Zasada”, „Twój wybór” i „Co łatwo pomylić”.

## Zanim zaczniesz

Sprawdź materiał, jeśli użytkownik wgrał go po raz pierwszy:

```bash
python3 scripts/prep_source.py material.txt
```

Skrypt wykrywa zepsutą ekstrakcję z PDF-a, brak polskich znaków, streszczenie
zamiast transkrypcji i brak znaczników stron. Bez wiernego materiału bramka
`verify_source` nie chroni przed zmyślonym cytatem — powiedz to wprost
użytkownikowi zamiast generować batch, którego nie da się zweryfikować.

Ustal trzy rzeczy (jeśli użytkownik nie podał — dopytaj jednym pytaniem, nie trzema):

1. **Materiał** — co jest kanonem. Domyślnie: wgrany plik JEST kanonem. Nie
   dokładaj wiedzy spoza niego bez zaznaczenia. Jeśli źródło i podręcznikowy
   kanon się rozjeżdżają, prezentacje katedry mają pierwszeństwo — ale oznacz to
   w metadanych.
2. **Ile pytań i z jakiego zakresu** — jeśli materiał nie unosi żądanej liczby
   nieredundantnych pytań, powiedz to wprost i zaproponuj mniejszą. Rozciąganie
   40 sensownych konstruktów na 60 pytań produkuje 20 śmieci i psuje cały batch.
3. **Przedmiot / temat docelowy** — potrzebny do ID i `topic_id` w etapie 2.

Przy pierwszym batchu z nowego materiału zrób **pilotaż 5 pytań**, pokaż i
zapytaj, czy jechać dalej. Nie generuj 30 pytań w ciemno.

## Pakiet UFO 3.0

Od v4 skill zawiera wszystko, czego potrzeba do pól UFO:

| Plik | Rola |
|---|---|
| `references/ufo3/STANDARD-UFO-3.0.md` | standard (3.0.2) — przeczytaj sekcje 1, 3, 6, 7, 9.4 i 11 przed pierwszym pytaniem. Jeśli w projekcie Kurs na LDEK jest nowsza wersja (`claude/UFO-3.0-STANDARD.md`), obowiązuje ta z projektu |
| `references/ufo3/wzorce-ufo3.txt` | 3 wzorcowe pytania: winieta, pamięciowe, zestaw stwierdzeń |
| `scripts/ufo3_contract.py` | kontrakt v3 (C01–C08, T1–T9), ten sam co w bazie |
| `scripts/ufo3_templates.py` | szablony „Zawiera fałsz / Pomija” |
| `scripts/ufo3_build.py` | batch.txt → `out/<p>.full.jsonl` + `.apply.jsonl` |
| `scripts/ufo3_audit.py` | kontrakt + redakcja (E01–E15), raport .md |

Nie przepisuj skryptów z pamięci i nie poprawiaj ich w trakcie batcha. Kontrakt
w bazie odrzuci każdy blok, którego lokalna kopia nie sprawdziła tak samo.

## Przygotowanie materiału źródłowego — format lokalizatorów

Bramki `verify_source.py` i `coverage.py` budują mapę sekcji z materiału.
Rozpoznają **dokładnie dwa** formaty lokalizatora:

1. Znacznik strony: `[s.325]` na początku linii.
2. Nagłówek podrozdziału: `1.4.1. Tytuł` — numer **zakończony kropką**, potem
   spacja i tytuł (≤16 słów).

Twarde zasady:

- **Kropka po numerze jest obowiązkowa.** `1.1 Wywiad` (bez kropki) NIE jest
  nagłówkiem dla parsera — mapa sekcji będzie pusta i każdy cytat dostanie
  ostrzeżenie o złym lokalizatorze, mimo pełnego pokrycia treści.
- **Listy numerowane w treści zapisuj jako `N)`, nie `N.`** — krótka linia
  `7. padaczkę,` wygląda dla parsera jak nagłówek rozdziału 7 i rozsypuje
  mapę pokrycia na kilkanaście fałszywych sekcji. Zamiana dotyczy wyłącznie
  znaku interpunkcyjnego numeracji, nigdy treści.
- Jeśli materiał nie ma żadnej numeracji (czysty tekst z nagłówkami słownymi),
  **dopisz numerację do istniejących nagłówków** — sam tag przed tytułem,
  bez zmiany ani jednego słowa treści. Sekcje >800 słów rozbij na podsekcje
  (`1.4.1.`, `1.4.2.`), żeby lokalizator faktycznie zawężał miejsce cytatu.
- `prep_source.py` wykrywa oba problemy (nagłówki bez kropki, ryzykowne listy)
  i musi przejść **na zielono** przed pierwszym pytaniem. Czerwony wynik
  prep_source = nie zaczynaj pisać.

Cytaty w `dowód:` i `fałsz:` przepisuj dosłownie **z wersji po przygotowaniu**
(po zamianie `N.` → `N)`), bo weryfikacja porównuje z plikiem, który dostaje.

---

## Przepływ

```
plan (losowany) → materiał → twierdzenia → konstrukty → dystraktory → trzon i opcje
    → egzekucja planu (litery ostateczne) → pola UFO 3.0 → weryfikacja cytatów
    → audyt fabryki + audyt UFO → .txt
```

Bramki maszynowe: `verify_source` (czy cytaty istnieją), `apply_plan` (rozkład
kluczy), `audit_batch` (długości, frazy, kombinacje, mutacje, placeholdery),
`ufo3_build` + `ufo3_audit` (kontrakt v3 i redakcja wyjaśnień), `registry`
(duplikaty między batchami), `validate`, `to_sql` i `ufo3_sql` w etapie 2.
Żadna nie ufa temu, co napisał model — każda liczy od nowa z treści pytania.

Jedna bramka nie jest maszynowa i nie da się jej zastąpić: `blind_review`
w osobnym oknie. Tylko ona odpowiada na pytanie, czy klucz jest prawdziwy.

### 0. Wylosuj plan — ZANIM napiszesz pierwsze pytanie

```bash
python3 scripts/plan_batch.py 20 --seed ORTO-rozwoj-2026
```

To nie jest formalność. Autor wybierający klucz i typ w trakcie pisania
**zawsze** dryfuje: klucze lądują na „a" i „c", połowa batcha to jedna rodzina
konstrukcyjna, a w pytaniach zestawieniowych prawdziwe okazują się stwierdzenia
1, 2 i 3. Dotyczy to ludzi i modeli w równym stopniu. Plan losowany z góry
przypisuje każdemu pytaniu typ, klucz, rodzinę dystraktorów i rodzinę otwarcia
trzonu — i te przypisania są wiążące.

Jeśli materiał nie unosi przydzielonej formy dla konkretnego konstruktu, zamień
formę i odnotuj zamianę. **Nie zmieniaj przydzielonego klucza** — to on chroni
rozkład odpowiedzi.

Dla pytań zestawieniowych wygeneruj kombinacje osobno:

```bash
python3 scripts/zest_builder.py 7 --seed ORTO-rozwoj-2026 --keys b,a,c,a,b,c,e
```

Ręcznie układane kombinacje mają trzy wady systemowe: wszędzie tyle samo
prawdziwych stwierdzeń, prawda na stałych pozycjach, a najczęściej powtarzający
się numer wskazuje klucz bez czytania treści. Skrypt eliminuje wszystkie trzy
i **wypisuje gotowe linie PROJEKT** z wyliczonymi mutacjami — przenieś je do
pliku bez zmian, uzupełniając tylko `kotwica=` i `granica=`.

### 1. Wyciągnij twierdzenia (claims)

Przejdź materiał i wypisz **atomowe twierdzenia rozstrzygalne** — takie, które
mogą być prawdziwe albo fałszywe i mają granicę. Nie „miazga zawiera naczynia",
tylko „w zapaleniu miazgi nieodwracalnym ból utrzymuje się po ustąpieniu bodźca".

Dla każdego zanotuj: lokalizację w źródle (strona/slajd), zakres obowiązywania,
wyjątki, oraz **sąsiadów pomyłkowych** — z czym student to myli. Ci sąsiedzi to
surowiec na dystraktory; bez nich będziesz zmyślał.

### 2. Wybierz konstrukty

Nie każde twierdzenie zasługuje na pytanie. Konstrukt kwalifikuje się, gdy da
się nazwać:

- **testowaną decyzję** — co student ma rozstrzygnąć;
- **regułę kompetentnego** — co wie ten, kto odpowie dobrze;
- **błąd granicznego** — co konkretnie myli ten, kto odpowie źle.

Jeśli reguła kompetentnego i błąd granicznego to to samo zdanie w innych
słowach, konstrukt jest pusty — odrzuć.

Odrzucaj też twierdzenia, które są prawdziwe, ale nierozstrzygające: definicje
bez granicy, listy bez hierarchii, ciekawostki.

### 3. Zaprojektuj dystraktory — PRZED napisaniem trzonu i wyjaśnień

To jest sedno. **Przeczytaj `references/dystraktory.md`.** Tam są mechanizmy
konstrukcyjne, przepisy i katalog zakazanych chwytów.

Minimum dla każdego pytania pozytywnego:
- co najmniej **2 dystraktory w odległości jeden** od klucza (zmieniona dokładnie
  jedna cecha decydująca);
- każdy dystraktor ma **kotwicę** (dlaczego kusi) i **granicę** (dlaczego jednak nie);
- wszystkie A–E w jednej przestrzeni odpowiedzi — ta sama encja, kategoria, typ zdania;
- zero prawdziwych faktów o innej encji wklejonych jako dystraktor.

### 4. Napisz trzon i opcje

Trzon samowystarczalny, pytanie zadane wprost, bez ozdobników. Styl i formy
pytań: **`references/styl-cem.md`**. Tam są typy T-UZUP / T-ZEST / T-OCEN,
zakazane sformułowania i reguły językowe wyprowadzone z korpusu CEM.

Wyjaśnień jeszcze nie piszesz. Pola UFO odwołują się do liter opcji
(`PIVOT`, `DLACZEGO-NIE`), a litery są ostateczne dopiero po kroku 5.

### 5. Wyegzekwuj plan kluczy

Po napisaniu całego batcha rozkład kluczy prawie na pewno odbiega od planu —
to normalne i dlatego istnieje osobne narzędzie:

```bash
python3 scripts/apply_plan.py batch.txt --dry-run   # podgląd
python3 scripts/apply_plan.py batch.txt             # zapis
```

Skrypt permutuje **kolejność opcji** tak, by klucze trafiły w rozkład
docelowy, i przenosi etykietę `KLUCZ` w bloku PROJEKT. Nie rusza treści, więc
merytoryka, długości i dystraktory zostają nietknięte. Pytania zestawieniowe
pomija — tam kolejność wynika z reguł kombinacji.

`apply_plan.py` przenosi tylko etykiety `A:`–`E:` w PROJEKT, nie litery w polach
UFO. Dlatego pola UFO piszesz **po** tym kroku. Gdyby trzeba było permutować
później, przepisz ręcznie litery w `PIVOT` i `DLACZEGO-NIE` i przebuduj — audyt
złapie brak komentarza, ale nie komentarz pod złą literą.

### 6. Napisz pola wyjaśnień (UFO 3.0)

Wyjaśnienie to nie proza, tylko pola. Każde ma jedną rolę (standard, sekcja 3).
Blok, którego usunięcie nic nie zabiera, nie istnieje.

| Pole | Rola | Limit redakcyjny (twardy) |
|---|---|---|
| `WYJAŚNIENIE:` | SBA: akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; akapit 2 = mechanizm (strzałki tylko przy przyczynie); akapit 3 tylko przy wyjątku. Zestawy: jedno zdanie spinające | SBA ≤ 70 słów, 1–3 boldy (900 zn.); zestaw ≤ 300 zn. |
| `ZASADA:` | fiszka, zrozumiała bez pytania | jedna linia ≤ 140 zn. (200), bez boldów, bez wyliczanki 4+ „+” |
| `PIVOT:` | najsilniejszy dystraktor i kryterium, które go odcina | SBA `litera \| kryterium`; zestaw `numer \| kryterium`; kryterium ≤ 120 zn. |
| `DLACZEGO-NIE:` | SBA: linia `x: komentarz` dla **każdej** opcji poza kluczem | ≤ 22 słowa (350 zn.) |
| `STWIERDZENIA:` | zestawy: `n \| P/F \| etykieta \| uzasadnienie \| korekta` | etykieta ≤ 60 zn. (≤ 40 przy 9+); korekta tylko i zawsze przy F |
| `PUŁAPKA:` | heurystyka przenośna celowana w PIVOT — opcjonalna | ≤ 220 zn. (350) |
| `KONTRAST:` | tabela mylonej pary z co najmniej jednym wymiarem spoza WYJAŚNIENIA — opcjonalna | 2–5 wierszy × 2–3 kolumny, komórka ≤ 40 (80) |

Kolejność pracy przy każdym pytaniu (nie skracaj):

1. **PIVOT najpierw.** Weź z PROJEKT kotwice dystraktorów i rozwiąż pytanie jak
   student, który zna temat w 70%. Dystraktor, który wtedy wybierasz, to PIVOT.
   Zestaw: stwierdzenie, które najczęściej się pomyli (zwykle fałszywe, brzmiące
   prawdziwie).
2. **WYJAŚNIENIE, akapit 1** odcina PIVOT. Cecha wspólna klucza i PIVOT (np.
   objaw, który mają obie jednostki) nie otwiera akapitu. Słowa z kryterium
   PIVOT muszą w akapicie 1 paść (audyt E05).
3. **ZASADA** — jedno zdanie albo `A → B`. Nie powtarzaj jej w ostatnim akapicie
   Wyjaśnienia (E04) ani w Pułapce (C07 = FAIL).
4. **DLACZEGO-NIE** — winieta: „co pasuje + co przeważa za kluczem”, nie
   „wykluczone”. Zachowaj kwalifikator opcji („zawsze”, „wyłącznie”, „bez”,
   „dopiero”…) i obal zdanie z nim (E10). Obalaj dokładnie fałszywy element,
   nie to, co w opcji jest prawdą. Komentarze możesz budować z `kotwica=` /
   `granica=` z PROJEKT — to ten sam materiał.
   Pytanie z przeczeniem („z wyjątkiem”, „nie jest trafne”): kluczem jest jedyne
   zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe
   („Trafne: …”), a akapit 1 obala klucz.
5. **PUŁAPKA** tylko, gdy masz heurystykę przydatną w innym pytaniu z tematu.
   Jeśli wychodzi Zasada od drugiej strony albo ogólna strategia testowa — pomiń
   i wpisz w PROJEKT `uwaga: Pułapka pominięta — <powód>`. Realnie uczciwa
   Pułapka wychodzi w ok. 60% pytań; wymuszona jest gorsza niż żadna.
6. **Zestawy:** wartości P/F to wartości z wiersza `prawda:` — ustalone wobec źródła,
   zanim dopasowałeś maskę (krok 7), etykieta
   rzeczownikowo, uzasadnienie dotyczy elementu, który przesądza, korekta mówi,
   jak brzmi prawda. `optionStatements` liczy `ufo3_build.py` z tekstu opcji —
   nigdy nie wpisujesz ich ręcznie.

**Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”,
„zaleca się” → pole nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna” i nie
stawia `→` jak przy pewnym skutku. Odsetek z jednego badania albo ocena autora
nie trafia do Zasady jako prawo ogólne. To najczęstsza wada wyłapana w ślepej
recenzji 3.0 (ok. 20% pytań w protetyce) i żaden skrypt jej nie łapie — czytasz
każde zdanie z cytatem obok.

Twarde zakazy w polach (kontrakt w bazie odrzuci zapis): litery opcji w treści
(„w odpowiedzi B”), nagłówki `#`, emoji (dozwolone ♀ ♂), meta-odwołania do
źródła, formy -łeś/-łaś i „pewny jesteś”, tryb rozkazujący na początku
komentarza („Usuń”, „Dodaj”, „Pamiętaj”), „wszystkie / żadne z powyższych”,
prosty cudzysłów `"` (używaj „ ”), `TODO`, znak `|` w treści pól tabelarycznych.

Po każdych 10 pytaniach:

```bash
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch --source writer
python3 scripts/ufo3_audit.py out/batch.full.jsonl --report out/batch.audyt.md
```

FAIL napraw od razu. WARN popraw albo uzasadnij w PROJEKT (`uwaga: E05 — …`).
Cel przy oddaniu: 0 FAIL i WARN w najwyżej 15% pytań; dla batcha wzorcowego
`--strict` (0 WARN).

### 7. Zweryfikuj cytaty wobec źródła

```bash
python3 scripts/verify_source.py batch.txt --source material.txt
```

To główna bramka antyhalucynacyjna. Model potrafi napisać cytat, który brzmi
jak zdanie z podręcznika, ma numer strony i poprawną terminologię — a nie
istnieje. Nikt tego nie wychwyci ręcznie, bo weryfikacja trzydziestu cytatów
przy każdym batchu po prostu się nie zdarza.

Skrypt dopasowuje n-gramy po normalizacji, więc znosi różnice w odmianie i
łamanie wierszy, a nadal wykrywa zdania zmyślone. Sprawdza też, czy podana
strona zgadza się z miejscem, w którym cytat naprawdę leży.

Jeśli materiał źródłowy to PDF, wyekstrahuj go najpierw do `.txt`
(`pdftotext -layout`). Gdy PDF ma zepsute mapowanie fontów i ekstrakcja zwraca
śmieci, przepisz kluczowe fragmenty ręcznie — bez pliku źródłowego ta bramka
nie działa, a wtedy nie masz żadnej ochrony przed zmyślonym cytatem.

Każde pytanie musi mieć w bloku PROJEKT co najmniej jeden wiersz potwierdzający
klucz (albo rozstrzygające stwierdzenie):

```
dowód: [s.325] dosłowny fragment ze źródła
```

Fragment ≥ 8 słów, jedna myśl = jeden wiersz `dowód:`. Każdy fakt z pól UFO,
którego nie ma w trzonie ani w opcjach, potrzebuje własnego `dowód:`. Fakt
konieczny, którego źródło nie pokrywa, zapisz jako `wiedza-ogólna: <czego
dotyczy>` — nigdy jako `dowód:` (verify_source traktuje każdy `dowód:` jak
cytat). Walidator kliniczny przegląda wszystkie wiersze `wiedza-ogólna:`.

Dla pytań zestawieniowych dochodzą dwa wiersze — wartości logiczne oraz
uzasadnienie każdej pozycji fałszywej:

```
prawda: 1, 3, 4
fałsz: 2 — [s.328] Obrzęk nie ustępuje pod naciskiem palca ani przy zmianie pozycji;
       5 — [s.328] Skóra jest mało sprężysta, łuszcząca się, szorstka i sucha
```

**Każda pozycja fałszywa wymaga cytatu z lokalizatorem.** Powód jest prosty:
stwierdzenia prawdziwego nie da się obalić cytatem ze źródła. Jeśli szukasz
zdania, które przeczy pozycji, i nie możesz go znaleźć — pozycja jest prawdziwa,
a zła jest maska. Dwie bramki to egzekwują: `verify_source` sprawdza, czy cytat
istnieje, a `audit_batch` wykrywa cytaty, które **powtarzają** treść stwierdzenia
zamiast jej przeczyć (zbieżność n-gramów ≥60%).

Wiersz `fałsz:` nie jest formalnością. Sama deklaracja prawdy nie wystarcza,
bo autor konsekwentnie pomylony wpisze ją zgodnie z błędnym kluczem i bramka
przepuści — tak stało się w trzecim z rzędu batchu. Uzasadnienie zmusza do
sprawdzenia każdej fałszywej pozycji osobno wobec źródła, a **zdania
przepisanego z materiału nie da się uzasadnić jako fałszywego**.

**Kolejność pracy ma znaczenie:** najpierw ustal wartość logiczną każdego
z pięciu stwierdzeń wobec źródła, dopiero potem dopasuj je do maski
z `zest_builder.py`. Odwrotna kolejność — najpierw maska, potem naginanie
treści — jest źródłem wszystkich dotychczasowych błędów tego typu.

### 8. Ślepa recenzja w osobnym oknie

Sprawdzenia deterministyczne nie odpowiedzą na pytanie, czy klucz jest
prawdziwy. Model, który widzi klucz, nie rozwiązuje pytania — potwierdza je.
Dlatego recenzja musi odbyć się w kontekście, w którym klucza nie ma.

```bash
python3 scripts/blind_review.py sheet batch.txt --output arkusz.md
```

Arkusz zawiera wyłącznie trzony i opcje — bez kluczy, wyjaśnień i bloków
PROJEKT. Wyślij **arkusz plus materiał źródłowy** do osobnego okna czatu.
Nie dołączaj pliku batcha.

Solver zwraca linie `ID | litera | pewność | uwaga`, gdzie w uwadze zaznacza
`DWIE`, `BRAK`, `NIEJASNE` albo `SPRZECZNE`. Zapisz je do pliku i porównaj:

```bash
python3 scripts/blind_review.py compare batch.txt --answers odpowiedzi.txt
```

Każda rozbieżność to albo błąd klucza, albo pytanie niejednoznaczne —
rozstrzyga człowiek z materiałem, nie ponowne uruchomienie solvera. To ta
bramka łapie pytania z dwiema obronnymi odpowiedziami i klucze wskazujące
stwierdzenia fałszywe wobec źródła.

### 9. Pokrycie materiału

```bash
python3 scripts/coverage.py batch.txt --source material.txt
```

Przy dłuższym materiale autor nieświadomie koncentruje się na fragmentach
ciekawszych albo łatwiejszych do przerobienia na pytanie, a całe podrozdziały
zostają nietknięte. Batch wygląda na kompletny — ma właściwą liczbę pytań
i przechodzi wszystkie bramki — więc nikt tego nie zauważa. Skrypt zestawia
lokalizatory z wierszy `dowód:` ze strukturą źródła i pokazuje dziury.

Jeśli raport wskazuje luki, są dwa wyjścia: dobić batch albo świadomie uznać
fragment za pominięty. Nie ma trzeciego — milczące zostawienie luki oznacza,
że przy następnym batchu z tego samego materiału nikt o niej nie będzie
pamiętał.

### 10. Rejestr — kontrola duplikatów między batchami

```bash
python3 scripts/registry.py check batch.txt --registry rejestr.json
python3 scripts/registry.py add batch.txt --registry rejestr.json --temat ORTO-10
```

Audyt widzi tylko jeden plik naraz. Rejestr wykrywa pytania powtórzone z
wcześniejszych batchy, w tym te z przeformułowanym trzonem i identycznym
zestawem opcji. Trzymaj plik rejestru w repo i commituj razem z batchami.

### 11. Self-audit

Zanim pokażesz cokolwiek, uruchom deterministyczne sprawdzenia:

```bash
python3 scripts/audit_batch.py batch.txt
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch --source writer
python3 scripts/ufo3_audit.py out/batch.full.jsonl --report out/batch.audyt.md
```

`audit_batch.py` liczy rozkład kluczy, długości opcji, rytm trzonów, zakazane
frazy i wykrywalne wzorce; całą strefę od `WYJAŚNIENIE:` do `PROJEKT:` sprawdza
pod kątem meta-odwołań i liter. Napraw wszystko, co zgłosi jako BŁĄD.
Ostrzeżenie „wyjaśnienie ma N zd. — celuj w 3–5” pochodzi z formatu prozy i przy
polach UFO nie obowiązuje — długości pilnuje `ufo3_audit.py` (E01–E15).
`ufo3_build.py` musi zbudować wszystkie pytania, a `ufo3_audit.py` dać 0 FAIL.
Pytanie, które nie przechodzi buildu, nie może zniknąć z batcha po cichu.

Potem przejdź ręcznie checklistę z **`references/audyt.md`** — tam są rzeczy,
których skrypt nie złapie (import prawdy z innej encji, drugi ukryty błąd,
przeciek trzonu).

## Format wyjścia

Plik `.txt`, bloki rozdzielone linią `---`. Ten format czyta walidator
merytoryczny bez żadnych narzędzi, parsuje go `ufo3_build.py` i etap 2.

### SBA

```
ID: ORTO-001
TEMAT: ORTO-03
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Dziewczynka 9 lat, zgryz krzyżowy jednostronny prawy z przemieszczeniem
czynnościowym żuchwy. Postępowaniem z wyboru jest:

A. obserwacja do zakończenia wymiany uzębienia
B. poszerzenie szczęki aparatem stałym z ekspansją szwu podniebiennego
C. szlifowanie selektywne guzków i poszerzenie płytą Schwarza
D. wyciąg zewnątrzustny typu headgear
E. ekstrakcja seryjna zębów przedtrzonowych

KLUCZ: c

WYJAŚNIENIE:
Rozstrzyga **przemieszczenie czynnościowe** żuchwy u 9-latki: boczne ustawienie wymusza przeszkoda zwarciowa, a zwężenie jest zębowo-wyrostkowe, nie szkieletowe.

**Szlifowanie selektywne** znosi kontakt przedwczesny → żuchwa przestaje uciekać w bok; **płyta Schwarza** poszerza łuk w tempie odpowiednim dla uzębienia mieszanego.
ZASADA: Zgryz krzyżowy z przemieszczeniem czynnościowym w uzębieniu mieszanym → najpierw zniesienie przeszkody zwarciowej, potem poszerzenie łuku.
PIVOT: b | zwężenie zębowo-wyrostkowe, nie szkieletowe; uzębienie mieszane
DLACZEGO-NIE:
a: Obserwacja bywa słuszna w zgryzie krzyżowym zębowym, ale utrwalone przemieszczenie czynnościowe prowadzi do asymetrii wzrostowej gałęzi żuchwy.
b: Poszerzenie jest potrzebne, ale rozszerzenie szwu podniebiennego służy zwężeniom szkieletowym; przy zębowo-wyrostkowym to przeleczenie.
d: Aparat ortopedyczny wieku mieszanego, ale headgear działa w płaszczyźnie strzałkowej, a zaburzenie jest poprzeczne.
e: Ekstrakcja seryjna to metoda wieku mieszanego, ale dotyczy stłoczeń, nie zaburzeń poprzecznych.
PUŁAPKA: Potrzeba poszerzenia nie przesądza o metodzie; narzędzie wybiera poziom zwężenia: szkieletowe czy zębowo-wyrostkowe.

PROJEKT:
encja: zgryz krzyżowy jednostronny z przemieszczeniem czynnościowym, uzębienie mieszane
dowód: [s.142] „przy przemieszczeniu czynnościowym w pierwszej kolejności znosi się przeszkodę zwarciową”
A: mutacja=wskazanie | kotwica=obserwacja bywa słuszna w krzyżowym zębowym | granica=przemieszczenie czynnościowe wymaga interwencji
B: mutacja=poziom-zaburzenia | kotwica=poszerzenie jest potrzebne | granica=RPE dla zwężeń szkieletowych
C: KLUCZ
D: mutacja=płaszczyzna | kotwica=aparat ortopedyczny w uzębieniu mieszanym | granica=headgear działa strzałkowo, nie poprzecznie
E: mutacja=strategia | kotwica=ekstrakcja seryjna to metoda wieku mieszanego | granica=dotyczy stłoczeń, nie zaburzeń poprzecznych

---
```

### Zestaw stwierdzeń (T-ZEST / T-OCEN → `statement_set`)

Stwierdzenia stoją w `PYTANIE` jako `1) …`, opcje to zestawy numerów
z `zest_builder.py` („2, 4 i 5”, „tylko 1”, „wszystkie wymienione”).

```
KLUCZ: a

WYJAŚNIENIE:
Jedno zdanie spinające, ≤ 300 znaków.
ZASADA: …
STWIERDZENIA:
1 | F | etykieta ≤ 60 znaków | uzasadnienie elementu, który przesądza | korekta: jak brzmi prawda
2 | P | etykieta | uzasadnienie
PIVOT: 1 | kryterium
PUŁAPKA: …

PROJEKT:
prawda: 2, 4, 5
fałsz: 1 — [s.N] dosłowny cytat; 3 — [s.N] dosłowny cytat
dowód: [s.N] „…”
A: mutacja=… | kotwica=… | granica=…
```

Pełny wzorzec zestawu: `chs-11-027` w `references/ufo3/wzorce-ufo3.txt`.

Reguły formatu:
- Pola `ID`, `TEMAT`, `TYP`, `POZIOM`, `PYTANIE`, opcje `A.`–`E.`, `KLUCZ`,
  `WYJAŚNIENIE`, `ZASADA`, `PIVOT` są obowiązkowe; w SBA także `DLACZEGO-NIE`
  dla każdej opcji poza kluczem, w zestawach `STWIERDZENIA`.
- **`WYJAŚNIENIE:` jest pierwszym polem UFO, a jego treść zaczyna się od
  następnej linii.** Parsery fabryki i eksportu traktują wszystko od
  `WYJAŚNIENIE:` do `PROJEKT:` jako strefę wyjaśnienia; `ufo3_build.py` czyta
  pola po nazwach. W zestawach pole też musi istnieć (jedno zdanie).
- Blok `PROJEKT` generuj zawsze — bez niego etap 2 nie zweryfikuje jakości
  dystraktorów, a walidator merytoryczny nie zobaczy, co było zamierzone.
- `KLUCZ` małą literą (`a`–`e`) — tak trafia do bazy. W `PIVOT` i
  `DLACZEGO-NIE` też małe litery.

Zapisz plik do `/mnt/user-data/outputs/` (razem z `out/batch.full.jsonl`
i raportem audytu UFO) i pokaż użytkownikowi przez `present_files`.

## Twarde reguły

Te wynikają z pomiarów na korpusie CEM albo z bolesnych doświadczeń
produkcyjnych. Łamanie ich psuje batch systemowo, nie punktowo.

0. **ZAKAZ ODWOŁAŃ DO MATERIAŁU ŹRÓDŁOWEGO.** Pytanie, opcje i wyjaśnienie nie
   mogą w żaden sposób zdradzać, że powstały z konkretnego tekstu. Zdający widzi
   tylko pytanie — nie ma pojęcia, jaki podręcznik był źródłem, i nie wolno go do
   takiej wiedzy odsyłać. Pytanie sprawdza **wiedzę o rzeczywistości klinicznej**,
   nie znajomość konkretnego rozdziału.

   Zakazane w trzonie, opcjach i wyjaśnieniu (lista niewyczerpująca):
   - „zgodnie z materiałem", „według materiału", „wg podręcznika", „zgodnie z tabelą"
   - „materiał wymienia / podaje / opisuje / przypisuje / zalicza / wyróżnia /
     potwierdza / nie podaje…" — i to samo dla „tekst", „źródło", „rozdział",
     „autorzy", „tabela"
   - „wymieniony w materiale", „potwierdzone w materiale", „opisany w tekście"
   - „w tym samym akapicie", „w kolejnym podrozdziale", „w poprzednim fragmencie"
   - „materiał źródłowy", „przytoczony fragment", „na podstawie załączonego…"

   Zamiast tego pisz **z pozycji wiedzy medycznej**:
   - ❌ „Materiał wprost wymienia wśród zalet…" → ✅ „Do zalet należą…"
   - ❌ „Zgodnie z materiałem cement pełni funkcję bazy" → ✅ „Cement pełni funkcję bazy"
   - ❌ „Wartość nie została podana w tabeli" → ✅ „Preparat nie ma określonej wartości pH"
   - ❌ „realny preparat wymieniony w materiale" → ✅ „preparat stosowany klinicznie"

   Uwaga semantyczna: słowo „materiał" w znaczeniu **stomatologicznym** (materiał
   wypełniający, materiał podkładowy, biokompatybilny materiał) jest całkowicie
   w porządku i bramka go nie blokuje. Blokowane jest wyłącznie „materiał" jako
   *źródło tekstowe*.

   Blok `PROJEKT:` jest wyjątkiem — to notatki warsztatowe dla autora, nie trafiają
   do bazy, więc mogą swobodnie cytować i lokalizować w źródle.

   Egzekwuje to `audit_batch.py` jako **błąd twardy** (`SOURCE_VOICE`).

1. **Klucz nigdy nie jest najdłuższą opcją.** Nigdy. To najsilniejszy testwise
   cue, jaki istnieje, i studenci go znają.
2. **Jeden długi dystraktor-pułapka jest dozwolony i zalecany** — celowa zasadzka
   na polujących na najdłuższą odpowiedź. Warunek: jego długość musi pochodzić z
   **realnych kryteriów merytorycznych**, nie z waty. Maksymalnie jeden na
   pytanie, do ~2,2× mediany.
3. **Klucz nie jest też unikalnie najkrótszy** o więcej niż ~25% od mediany —
   to działa jako cue w drugą stronę.
4. **Rozkład kluczy**: przy 30 pytaniach dokładnie 6×`a`, 6×`b`, 6×`c`, 6×`d`,
   6×`e`. Przy batchu ≥20 twardo 15–25% na literę. Poniżej 20 — ostrzeżenie
   tylko, gdy litera nie występuje w ogóle albo przekracza 40%. Nie więcej niż
   dwa te same klucze pod rząd. Rozkładu nie pilnuj w głowie — od tego są
   `plan_batch.py` i `apply_plan.py`.
5. **W T-ZEST opcje mają różną długość, a klucz nie wyróżnia się liczbą
   pozycji.** W jednym pytaniu ≥3 różne kardynalności; kardynalność klucza
   dzielona z ≥2 innymi opcjami. Liczba prawdziwych stwierdzeń zmienia się
   między pytaniami (0–5), maski się nie powtarzają, prawda nie siada na
   stałych pozycjach. Wszystkiego pilnuje `zest_builder.py` — nie układaj
   kombinacji ręcznie.
6. **Każde pytanie T-ZEST ma w bloku PROJEKT wiersz `prawda:`** wypisujący
   numery stwierdzeń prawdziwych wobec źródła. Musi zgadzać się z kluczem —
   rozjazd to błąd twardy. Ta deklaracja istnieje, bo dwa kolejne batche
   wyłożyły się identycznie: wyjaśnienie poprawnie opisywało, które
   stwierdzenia są prawdziwe, a maska klucza tego nie odzwierciedlała.
   Zapisanie tego osobno pozwala wykryć rozjazd maszynowo.
7. **Opisy `mutacja=` w bloku PROJEKT muszą zgadzać się z treścią.** Dla T-ZEST
   generuje je `zest_builder.py`; autor uzupełnia tylko `kotwica=` i `granica=`.
   Rozjazd opisu z rzeczywistą różnicą zbiorów to błąd twardy — blok PROJEKT
   ma dokumentować pytanie, nie brzmieć wiarygodnie.
8. **Zero „Zaznacz"** — w korpusie 1774 pytań to słowo nie pada ani razu.
9. **Negacja nigdy kapitalizowana** — „nie jest", nie „NIE jest".
10. **„Wszystkie wymienione"**, nigdy „wszystkie powyższe/poniższe" — opcje są
   tasowane, więc odniesienia pozycyjne stają się fałszem. Sama konstrukcja jest
   dozwolona (8,9% korpusu CEM), ale używaj oszczędnie i **nigdy jako klucza
   częściej niż losowo** — model ma silne obciążenie w jej stronę.
11. **Opcje odwołujące się do numerów stwierdzeń są dozwolone** w pytaniach typu
   T-ZEST/T-OCEN — platforma automatycznie wyłącza tasowanie dla takich pytań.
12. **Każde pytanie ma w bloku PROJEKT wiersz `dowód:` z dosłownym cytatem**
    i numerem strony. Cytat bez pokrycia w materiale = pytanie do wyrzucenia,
    niezależnie od tego, jak wiarygodnie brzmi.
13. **Nie kopiuj pytań CEM.** Ta sama granica decyzyjna wyprowadzona niezależnie
   jest w porządku. Przepisanie z podmianą rzeczownika — nie.
14. **Każde pytanie ma kompletne pola UFO 3.0** (sekcja 6) i przechodzi
    `ufo3_audit.py` z 0 FAIL. Proza w miejscu pól = batch nieukończony.
15. **Zakaz par lustrzanych.** Dystraktor nie może być kluczem z zamienionymi
    stronami („X polega na A, a Y na B” vs „X polega na B, a Y na A”). Para
    lustrzana zdradza, że klucz jest jednym z dwóch. Mutacja „odwrócenie”
    dopuszczalna tylko dla jednej połowy zdania.
16. **Neutralność rodzajowa.** Zero form -łeś/-łaś i „pewny jesteś” w trzonie,
    opcjach i polach UFO. Piszesz o pacjencie, opcji i zestawie, nie o zdającym.
17. **Stwierdzenie fałszywe ma być fałszywe klinicznie, nie „według podziału”.**
    Jeśli jedyny argument za fałszem to klasyfikacja jednego źródła, przepisz
    stwierdzenie tak, żeby było fałszywe bez względu na podręcznik.
18. **Winieta „najbardziej prawdopodobne”: dane z trzonu muszą pracować.** Każda
    cecha w trzonie (wiek, płeć, lokalizacja, czas trwania) albo rozstrzyga, albo
    jest celowym szumem opisanym w PROJEKT (`szum: wiek — nie różnicuje`). Cecha,
    której nikt nie użył, to sygnał, że PIVOT jest źle wybrany.
19. **Siła twierdzenia = siła źródła** (sekcja 6). „Zwykle” w źródle nie staje
    się „zawsze” w Zasadzie.

## Znane pułapki autorskie

Te błędy powtarzają się między batchami niezależnie od materiału. Zmierzone na
pięciu batchach z ortodoncji — wszystkie wyszły dopiero w ślepej recenzji albo
w audycie, żaden nie był widoczny przy pisaniu.

**Maska T-ZEST niezgodna z wartościami logicznymi.** Sześć wystąpień w trzech
batchach. Mechanizm zawsze ten sam: autor pisze maskę z generatora, potem
dopasowuje do niej treść stwierdzeń i przy jednym z nich się myli — a
w wyjaśnieniu opisuje wartość logiczną **poprawnie**, bo tam nie musi się
zgadzać z maską. Stąd wiersze `prawda:` i `fałsz:`. Jeśli przy uzasadnianiu
fałszywości piszesz „ta pozycja jest prawdziwa, ale nie należy do zestawu" —
to nie jest uzasadnienie, tylko sygnał, że maska jest zła.

**Ignorowanie zestawu z `zest_builder.py`.** Trzy wystąpienia. Kombinacje
napisane ręcznie „bo treść lepiej się układa" łamią sąsiedztwo albo rozjeżdżają
opisy mutacji. Zestaw z generatora jest wiążący razem z przypisanym kluczem —
jeśli treść do niego nie pasuje, zmień treść, nie zestaw.

**Klucz najdłuższy w pytaniach negatywnych.** Systematyczne. Przy pytaniu „co
nie należy do…" autor rozpisuje klucz najszerzej, bo to on jest „tym innym" —
a wtedy długość zdradza odpowiedź. Pułapka ma być **dystraktorem**.

**Cytat z pamięci zamiast ze źródła.** Trzy wystąpienia w jednym batchu. Po
przeczytaniu materiału łatwo napisać zdanie, które brzmi jak cytat, ma numer
strony i poprawną terminologię — a nie istnieje. Kopiuj dosłownie z pliku.

**Klucz zawierający fałszywe stwierdzenie.** Trzy wystąpienia. Gorszy błąd niż
wykręt: maska wskazuje pozycję, którą samemu opisało się w wyjaśnieniu jako
fałszywą. W jednym przypadku wyjaśnienie zawierało wprost zdanie „z zastrzeżeniem,
że aparat jest stały, nie zdejmowany" — a to samo stwierdzenie zostało w kluczu.
Bramki tego nie łapią, bo deklaracja `prawda:` jest spójna z (błędnym) kluczem.
Łapie tylko ślepa recenzja.

**Cytat z własnym komentarzem.** Bardzo częste. Bramka `verify_source.py` odrzuca
cytat, jeśli dokleisz do niego wyjaśnienie:
```
ŹLE:    fałsz: 3 — [7.6] Translacja – centrum rotacji leży w nieskończoności — nie pokrywa się z centrum oporu
DOBRZE: fałsz: 3 — [7.6] Translacja – centrum rotacji leży w nieskończoności
```
To samo dotyczy `[…]` zamiast pełnego tekstu i zmiany kolejności słów.

**Poprawianie literówek źródła.** Materiał miał błąd drukarski
(„nieostecointegracyjne"). Cytat z poprawną pisownią nie przechodzi weryfikacji.
Cytuj to, co jest, nie to, co autor chciał napisać.

**Niekompletna struktura pytania.** Dwa wystąpienia: pytanie z czterema
stwierdzeniami zamiast pięciu, przy opcjach odwołujących się do pozycji 5.
Rozwiązanie to **dopisanie brakującego stwierdzenia**, nie usunięcie opcji.

**Nierówne pokrycie materiału.** Przy dłuższym rozdziale uwaga skupia się na
fragmentach ciekawszych. W zmierzonym przypadku 17 pytań przypadło na wady
zgryzu, a 5 na nieprawidłowości zębowe i 0 na wstęp — mimo że batch przechodził
wszystkie bramki. Od tego jest `coverage.py`.

## Pętla naprawcza — czego się spodziewać

**Pierwszy audyt pokaże 25–50 błędów.** To nie jest oznaka katastrofy, tylko
normalny etap. Zmierzone na sześciu batchach: 26, 32, 33, 40, 47, 50 błędów
przy pierwszym przebiegu. Wszystkie doszły do zera.

Główna przyczyna, powtarzalna w każdym przypadku: **pisanie T-ZEST bez trzymania
się kombinacji z `zest_builder.py`**. Model ma silną tendencję do układania
własnych kombinacji „bo lepiej pasują do treści". Nie rób tego — koszt to
kilkanaście rund naprawczych zamiast zera.

### Kolejność naprawy (stosuj dokładnie)

```
1. wypisz faktyczne maski wszystkich T-ZEST
2. wygeneruj zest_builder.py dla KAŻDEJ z tych masek
3. podmień opcje A–E i klucze programowo
4. przelicz opisy mutacji SKRYPTEM (ręcznie zawodzi za każdym razem)
5. napraw wykręty w wierszu fałsz:
6. napraw długości kluczy
7. apply_plan.py — rozkład kluczy
8. solver saturacji pozycji
9. przelicz mutacje PONOWNIE — solver je rozjeżdża
10. verify_source.py — napraw cytaty
11. pola UFO zestawów (STWIERDZENIA, PIVOT) pisz albo przenumeruj DOPIERO teraz
12. ufo3_build.py + ufo3_audit.py — 0 FAIL
```

Solver saturacji i ręczne podmiany opcji zmieniają numery stwierdzeń i litery.
`STWIERDZENIA`, `PIVOT` i `DLACZEGO-NIE` muszą odpowiadać ostatecznej wersji
pytania — dlatego w pętli naprawczej idą na sam koniec.

**Punkt 9 jest krytyczny.** Solver permutuje numery stwierdzeń, więc rozjeżdża
zarówno opisy `mutacja=`, jak i numery w wierszu `fałsz:`. Pominięcie tego kroku
oznacza powrót do kilkunastu błędów, które wyglądają na nowe.

### Skrypty pomocnicze

Kod do przeliczania mutacji i solvera saturacji — patrz `HANDOVER-ortodoncja.md`,
sekcje 6.3 i 6.4. Trzymaj je pod ręką, będą potrzebne przy każdym batchu.

### Obserwacja z sesji

Batche, w których pętla naprawcza była najdłuższa, miały **zero zastrzeżeń**
w ślepej recenzji. Batch z najkrótszą naprawą miał ich sześć. Im więcej pracy
przed wysłaniem, tym mniej błędów po — bramki nie tylko wyłapują błędy, ale
wymuszają ponowne przeczytanie każdego pytania.

## Czego NIE robić

- Nie generuj „na oko" i nie licz, że audyt to naprawi. Audyt wyłapuje wzorce,
  nie ratuje pustych konstruktów.
- Nie polerował w nieskończoność słabego pytania. Jedna naprawa; jeśli dalej
  kuleje, wyrzuć konstrukt i weź inny. Sklejaniec jest gorszy niż brak pytania.
- Nie deklaruj, że batch jest „zwalidowany". Fabryka produkuje **szkic
  strukturalnie poprawny**. Walidacja merytoryczna to człowiek z wiedzą
  dziedzinową — powiedz to wprost przy oddaniu.
- Nie wypisuj SQL-a. To robi etap 2 (`ldek-eksport`), deterministycznie, pod
  konkretny schemat bazy — razem z blokami UFO (`ufo3_sql.py`).
- Nie pisz wyjaśnień prozą „na razie, UFO później”. Konwersja po fakcie kosztuje
  więcej niż napisanie pól od razu i gubi PIVOT, który znasz tylko w chwili
  projektowania dystraktorów.

## Pliki pomocnicze

| Plik | Kiedy czytać |
|------|--------------|
| `scripts/prep_source.py` | Przy nowym materiale — czy nadaje się do weryfikacji. |
| `scripts/plan_batch.py` | **Krok zerowy.** Losuje typy, klucze, rodziny, otwarcia. |
| `scripts/zest_builder.py` | Gdy w planie są pytania T-ZEST — kombinacje A–E. |
| `references/dystraktory.md` | **Zawsze przed projektowaniem opcji.** Rdzeń jakości. |
| `references/styl-cem.md` | Przy pisaniu trzonu i opcji — formy pytań, język, zakazane frazy. |
| `scripts/verify_source.py` | Po napisaniu batcha — sprawdzenie, czy cytaty istnieją. |
| `scripts/blind_review.py` | Ślepa recenzja w osobnym oknie — czy klucz jest prawdziwy. |
| `scripts/coverage.py` | Po batchu — czy materiał pokryty równomiernie. |
| `scripts/registry.py` | Kontrola duplikatów wobec wcześniejszych batchy. |
| `scripts/apply_plan.py` | Po napisaniu batcha — wyrównanie rozkładu kluczy. |
| `scripts/audit_batch.py` | Przed oddaniem — sprawdzenia deterministyczne. |
| `references/audyt.md` | Przed oddaniem — checklista ręczna. |
| `references/ufo3/STANDARD-UFO-3.0.md` | Przed pierwszym batchem — sekcje 1, 3, 6, 7, 9.4, 11. |
| `scripts/ufo3_build.py` + `scripts/ufo3_audit.py` | Po każdych 10 pytaniach i przed oddaniem — kontrakt v3 i redakcja. |
| `references/ufo3/wzorce-ufo3.txt` | Przed pierwszym batchem — 3 wzorce pól UFO. |


---

## Changelog v2 (sesja zachowawcza, 2026-08-10)

Naprawione w skryptach — nie obchodź tych zachowań ręcznie, już działają:

1. **`apply_plan.py`** — regex klucza (`\s*$`) połykał znak nowej linii,
   przez co po permutacji znikała pusta linia między `KLUCZ:` a `WYJAŚNIENIE:`
   (historyczny bug znany z ortodoncji, dotąd łatany post-processingiem).
   Naprawione u źródła: `[ \t]*$`.
2. **`verify_source.py`** — pokrycie sekcji liczyło się czystymi 4-gramami,
   podczas gdy pokrycie globalne mieszanką 2/3/4-gramów. Skutek: każdy cytat
   krótszy niż 4 słowa dostawał fałszywe ostrzeżenie „nie w [sekcji]”.
   Teraz obie ścieżki używają tej samej mieszanki.
3. **`audit_batch.py`** — reguła 12 (każde pytanie ma `dowód:`) była zapisana
   w SKILL.md, ale nieegzekwowana; T-UZUP i T-OCEN przechodziły bez cytatu
   i bramka antyhalucynacyjna obejmowała ~1/3 batcha. Teraz brak `dowód:`
   z lokalizatorem = BŁĄD twardy.
4. **`prep_source.py`** — wzorzec lokalizatora był luźniejszy niż w
   verify_source (akceptował numer bez kropki), więc raportował „OK” dla
   materiału, którego verify_source nie umiał zmapować. Wzorce ujednolicone;
   dodana detekcja list numerowanych mylonych z nagłówkami.
5. **`coverage.py`** — miał WŁASNĄ, jeszcze luźniejszą kopię tego samego
   regexa (kropka po numerze opcjonalna), więc łapał wiersze tabel
   („1 | Palce | Paluch | ...”) jako nagłówki sekcji i rozsypywał mapę
   pokrycia (wykryte na tabeli klas ruchów w materiale ZAC-02). Ujednolicony
   z verify_source.py — kropka znów obowiązkowa.

**Wniosek na przyszłość:** trzy różne skrypty miały trzy lekko różne kopie
tego samego regexa lokalizatora. Jeśli w kolejnej sesji trzeba go jeszcze
raz poprawić, sprawdź WSZYSTKIE wystąpienia w katalogu scripts/, nie tylko
ten w verify_source.py.

## Changelog v3 (sesja zachowawcza, 2026-08-11)

6. **`audit_batch.py` — `SOURCE_VOICE` przepisany od zera.** Stara lista miała
   5 wzorców i łapała tylko „wg materiału" oraz „w materiale podano/opisano".
   Przepuszczała najczęstszą w praktyce formę — **„zgodnie z materiałem"** —
   a także „materiał wymienia/podaje/przypisuje/zalicza/wyróżnia/potwierdza",
   „wymieniony w materiale", „zgodnie z tabelą", „w tym samym akapicie" i
   dziesiątki wariantów. W efekcie **67 pytań w 5 batchach** (ZAC-01…ZAC-04)
   trafiło do produkcji z meta-odwołaniem do źródła — wada niewidoczna dla
   ślepej recenzji, bo pytania nadal były rozwiązywalne.

   Nowa lista ma 14 rodzin wzorców, przetestowanych na 21 przypadkach
   pozytywnych i 10 negatywnych. Kluczowa właściwość: **rozróżnia „materiał"
   jako źródło tekstowe od „materiału" w znaczeniu stomatologicznym** —
   „materiał wypełniający uwalnia fluor" czy „biokompatybilny materiał do
   tworzenia zębiny" przechodzą czysto, bo wzorce wymagają czasownika
   referencyjnego („wymienia", „podaje", „opisuje"…) albo przyimka
   lokalizującego („w materiale", „zgodnie z…").

   Sprawdzanie odbywa się osobno w trzech strefach (trzon / opcje /
   wyjaśnienie), a komunikat błędu podaje **wykrytą frazę i strefę**, więc
   naprawa nie wymaga szukania po omacku. `PROJEKT:` jest z tego wyłączony —
   to notatki warsztatowe, nie trafiają do bazy.

7. **`audit_batch.py` — `LETTER_REF` rozszerzony** o „stwierdzenie B",
   „twierdzenie C", „zdanie D". Wcześniej łapał tylko „opcja/odpowiedź/wariant
   /podpunkt/dystraktor/punkt + litera", więc wyjaśnienie zaczynające się od
   „Stwierdzenie B odwraca zależność…" przechodziło — mimo że po permutacji
   `apply_plan.py` litera staje się nieprawdą.

**Wniosek na przyszłość:** bramka, która sprawdza *obecność* zakazanej frazy,
jest tyle warta, ile pełna jest jej lista wariantów. Przy dopisywaniu nowej
reguły językowej zawsze zrób test negatywny (co NIE powinno się zapalić) —
inaczej albo przepuścisz połowę przypadków, albo zablokujesz normalny język
dziedzinowy. Pomocniczy skrypt naprawczy: `fix_meta.py` (przepisuje strefy
widoczne dla zdającego, zostawia PROJEKT).

## Changelog v3.1 — dwie lekcje z naprawy (ta sama sesja)

8. **Automatyczna podmiana regexem zniszczyła polszczyznę w ~40 zdaniach.**
   Reguła `"Materiał podaje " → "Znane są "` przy wejściu „Materiał podaje
   **wprost**, że…" dała „Znane są wprost, że…" — bo wzorzec dopasował
   krótszy prefiks i zostawił sierotę. Podobnie usunięcie „w materiale"
   zostawiało urwane zdania („czyli innego urządzenia wymienionego.")
   i osierocone przecinki w trzonach („…wiertarkę turbinową,:").

   **Zasada: nie przepisuj treści merytorycznej masową podmianą regexem.**
   Regex nadaje się do *wykrywania*, nie do *naprawiania* języka naturalnego.
   Naprawa musi być ręczna, zdanie po zdaniu, a po niej OBOWIĄZKOWO:
   - skan osieroconej interpunkcji: `,\s*[:.]`, `\s+[,.]`, `[.]\s*[.]`
   - skan urwanych zdań: przyimek/imiesłów przed kropką
   - odczytanie każdego zmienionego zdania w całości, nie fragmentu

9. **`to_sql.py` nie nadaje się do poprawiania już wgranego batcha.**
   ID powstaje jako `MAX(numer w temacie) + ord`, więc ponowne uruchomienie
   tego samego pliku wygeneruje **nowe ID** i `ON CONFLICT (id) DO UPDATE`
   nigdy się nie odpali — zamiast aktualizacji dostaniesz **komplet
   duplikatów**. Do poprawiania treści już obecnej w bazie służy osobny
   generator `make_update_sql.py`, który dopasowuje wiersze po pozycji
   porządkowej w obrębie tematu i wykonuje UPDATE w transakcji.

## Changelog v4 — UFO 3.0 (2026-10-09)

10. **Wyjaśnienia jako pola UFO 3.0 zamiast prozy.** Krok 6 przepisany; krok
    „Wyegzekwuj plan kluczy” przesunięty przed pola UFO, bo `PIVOT`
    i `DLACZEGO-NIE` odwołują się do liter. Nowy format wyjścia (SBA i zestaw),
    reguły 14–19, pakiet `scripts/ufo3_*.py` (dołączony do skilla) jako obowiązkowa bramka.
    Przyczyna: pytania z prozą trafiały do bazy bez bloków v3, a ich konwersja
    po fakcie gubi PIVOT i komentarze do dystraktorów.
11. **Lekcje z przepisania protetyki (1 037 pytań):** siła twierdzenia = siła
    źródła (ok. 20% pytań mówiło mocniej niż książka), ≥ 1 `dowód:` na pytanie,
    `wiedza-ogólna:` zamiast udawanego cytatu, Pułapka opcjonalna naprawdę,
    wzór pytań z przeczeniem.
