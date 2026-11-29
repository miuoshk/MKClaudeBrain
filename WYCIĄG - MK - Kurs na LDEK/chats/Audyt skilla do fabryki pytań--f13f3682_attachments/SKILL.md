---
name: ldek-fabryka
description: Generuje pytania egzaminacyjne LDEK/LEK/kolokwiów w stylu CEM z materiału źródłowego (PDF, PPTX, skrypt, notatki, podręcznik) — pytania jednokrotnego wyboru A–E z celowo zaprojektowanymi dystraktorami i wyjaśnieniami. Użyj ZAWSZE, gdy użytkownik prosi o wygenerowanie, napisanie, ułożenie lub wyprodukowanie pytań testowych z materiału medycznego/stomatologicznego, wspomina fabrykę pytań, batch pytań, bazę pytań, pytania z PDFa, pytania do LDEK/LEK/OSCE/kolokwium, albo chce ulepszyć istniejące pytania. Użyj też, gdy prosi o dystraktory, klucz odpowiedzi, wyjaśnienia do pytań, albo o przerobienie materiału na test. Wynik: plik .txt gotowy do walidacji merytorycznej i do etapu 2 (audyt + SQL).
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
zaprojektuj błędy, dopiero na końcu napisz prozę.

## Zanim zaczniesz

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

## Przepływ

```
materiał → twierdzenia → konstrukty → projekt dystraktorów → proza → self-audit → .txt
```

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

### 3. Zaprojektuj dystraktory — PRZED napisaniem prozy

To jest sedno. **Przeczytaj `references/dystraktory.md`.** Tam są mechanizmy
konstrukcyjne, przepisy i katalog zakazanych chwytów.

Minimum dla każdego pytania pozytywnego:
- co najmniej **2 dystraktory w odległości jeden** od klucza (zmieniona dokładnie
  jedna cecha decydująca);
- każdy dystraktor ma **kotwicę** (dlaczego kusi) i **granicę** (dlaczego jednak nie);
- wszystkie A–E w jednej przestrzeni odpowiedzi — ta sama encja, kategoria, typ zdania;
- zero prawdziwych faktów o innej encji wklejonych jako dystraktor.

### 4. Napisz prozę

Trzon samowystarczalny, pytanie zadane wprost, bez ozdobników. Styl i formy
pytań: **`references/styl-cem.md`**. Tam są typy T-UZUP / T-ZEST / T-OCEN,
zakazane sformułowania i reguły językowe wyprowadzone z korpusu CEM.

### 5. Napisz wyjaśnienia

3–5 zdań. Ton: jeden kolega tłumaczy drugiemu, dlaczego to jest tak, a nie
inaczej — nie recytacja skryptu.

Zawartość: **decydujące kryterium** rozstrzygające na rzecz klucza, potem
najsilniejsza pułapka i dlaczego wpada. Łańcuch przyczynowo-skutkowy ze
strzałkami tam, gdzie jest mechanizm.

Bezwzględnie:
- **Zero liter.** Nigdy „odpowiedź C", „opcja B jest błędna". Platforma tasuje
  opcje przy renderowaniu — litera w wyjaśnieniu staje się kłamstwem. Odwołuj
  się do **treści**: „wariant mówiący o resorpcji zewnętrznej…".
- Zero „według skryptu", „w materiale podano", „jak wynika z prezentacji".
- Zero notatek warsztatowych: „klucz to…", „uwaga dla walidatora…".
- **Pogrub** kluczowe terminy, *kursywa* dla łaciny i nazw gatunkowych.

### 6. Self-audit

Zanim pokażesz cokolwiek, uruchom deterministyczne sprawdzenia:

```bash
python3 scripts/audit_batch.py batch.txt
```

Skrypt liczy rozkład kluczy, długości opcji, rytm trzonów, zakazane frazy i
wykrywalne wzorce. Napraw wszystko, co zgłosi jako BŁĄD, zanim oddasz batch.
Ostrzeżenia oceń — część jest kontekstowa.

Potem przejdź ręcznie checklistę z **`references/audyt.md`** — tam są rzeczy,
których skrypt nie złapie (import prawdy z innej encji, drugi ukryty błąd,
przeciek trzonu).

## Format wyjścia

Plik `.txt`, bloki rozdzielone linią `---`. Ten format czyta walidator
merytoryczny bez żadnych narzędzi i parsuje go etap 2.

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
W zgryzie krzyżowym z **przemieszczeniem czynnościowym** żuchwy pierwszym celem
jest usunięcie przeszkody zwarciowej, która wymusza boczne ustawienie —
**szlifowanie selektywne** znosi kontakt przedwczesny, a **płyta Schwarza**
poszerza łuk w tempie odpowiednim dla uzębienia mieszanego. Wariant z ekspansją
szwu podniebiennego kusi, bo poszerzenie faktycznie jest potrzebne, ale
*disjunctio* to narzędzie do zwężeń szkieletowych, nie zębowo-wyrostkowych →
przeleczenie. Sama obserwacja jest błędem, bo utrwalone przemieszczenie
czynnościowe prowadzi do asymetrii wzrostowej gałęzi żuchwy.

PROJEKT:
encja: zgryz krzyżowy jednostronny z przemieszczeniem czynnościowym, uzębienie mieszane
dowód: [s.142] "przy przemieszczeniu czynnościowym w pierwszej kolejności znosi się przeszkodę zwarciową"
A: mutacja=wskazanie | kotwica=obserwacja bywa słuszna w krzyżowym zębowym | granica=przemieszczenie czynnościowe wymaga interwencji
B: mutacja=poziom-zaburzenia | kotwica=poszerzenie jest potrzebne | granica=RPE dla zwężeń szkieletowych
C: KLUCZ
D: mutacja=płaszczyzna | kotwica=aparat ortopedyczny w uzębieniu mieszanym | granica=headgear działa strzałkowo, nie poprzecznie
E: mutacja=strategia | kotwica=ekstrakcja seryjna to metoda wieku mieszanego | granica=dotyczy stłoczeń, nie zaburzeń poprzecznych

---
```

Pola `ID`, `TEMAT`, `TYP`, `POZIOM`, `PYTANIE`, opcje `A.`–`E.`, `KLUCZ`,
`WYJAŚNIENIE` są obowiązkowe. Blok `PROJEKT` jest opcjonalny dla użytkownika,
ale **generuj go zawsze** — bez niego etap 2 nie zweryfikuje jakości
dystraktorów, a walidator merytoryczny nie zobaczy, co było zamierzone.

`KLUCZ` małą literą (`a`–`e`) — tak trafia do bazy.

Zapisz plik do `/mnt/user-data/outputs/` i pokaż użytkownikowi przez
`present_files`.

## Twarde reguły

Te wynikają z pomiarów na korpusie CEM albo z bolesnych doświadczeń
produkcyjnych. Łamanie ich psuje batch systemowo, nie punktowo.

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
   dwa te same klucze pod rząd.
5. **Zero „Zaznacz"** — w korpusie 1774 pytań to słowo nie pada ani razu.
6. **Negacja nigdy kapitalizowana** — „nie jest", nie „NIE jest".
7. **„Wszystkie wymienione"**, nigdy „wszystkie powyższe/poniższe" — opcje są
   tasowane, więc odniesienia pozycyjne stają się fałszem. Sama konstrukcja jest
   dozwolona (8,9% korpusu CEM), ale używaj oszczędnie i **nigdy jako klucza
   częściej niż losowo** — model ma silne obciążenie w jej stronę.
8. **Opcje odwołujące się do numerów stwierdzeń są dozwolone** w pytaniach typu
   T-ZEST/T-OCEN — platforma automatycznie wyłącza tasowanie dla takich pytań.
9. **Nie kopiuj pytań CEM.** Ta sama granica decyzyjna wyprowadzona niezależnie
   jest w porządku. Przepisanie z podmianą rzeczownika — nie.

## Czego NIE robić

- Nie generuj „na oko" i nie licz, że audyt to naprawi. Audyt wyłapuje wzorce,
  nie ratuje pustych konstruktów.
- Nie polerował w nieskończoność słabego pytania. Jedna naprawa; jeśli dalej
  kuleje, wyrzuć konstrukt i weź inny. Sklejaniec jest gorszy niż brak pytania.
- Nie deklaruj, że batch jest „zwalidowany". Fabryka produkuje **szkic
  strukturalnie poprawny**. Walidacja merytoryczna to człowiek z wiedzą
  dziedzinową — powiedz to wprost przy oddaniu.
- Nie wypisuj SQL-a. To robi etap 2 (`ldek-eksport`), deterministycznie, pod
  konkretny schemat bazy.

## Pliki pomocnicze

| Plik | Kiedy czytać |
|------|--------------|
| `references/dystraktory.md` | **Zawsze przed projektowaniem opcji.** Rdzeń jakości. |
| `references/styl-cem.md` | Przy pisaniu prozy — formy pytań, język, zakazane frazy. |
| `references/audyt.md` | Przed oddaniem batcha — checklista ręczna. |
| `scripts/audit_batch.py` | Przed oddaniem batcha — sprawdzenia deterministyczne. |
