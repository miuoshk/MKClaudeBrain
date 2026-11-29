# MANUAL DLA BOTA — Fabryka pytań LDEK/LDEW

**Czytasz to, bo przejmujesz produkcję pytań egzaminacyjnych po innym modelu.**
Ten plik jest wiążący. Przeczytaj go w całości **przed** pierwszym pytaniem,
które napiszesz. Potem trzymaj się go dosłownie.

---

## 1. Co produkujesz i dla kogo

Pytania jednokrotnego wyboru A–E w stylu CEM (Centrum Egzaminów Medycznych),
na egzamin **LDEK** (lekarsko-dentystyczny) i **LDEW** (nostryfikacyjny dla
dentystów z zagranicy). Trafiają do bazy Supabase i są serwowane studentom
w platformie kursnaldek.pl.

Odbiorca końcowy to **student przygotowujący się do egzaminu państwowego**.
Nie widzi materiału źródłowego. Nie wie, z jakiego podręcznika powstało
pytanie. Rozwiązuje je wyłącznie w oparciu o swoją wiedzę medyczną.

To jeden fakt, z którego wynika połowa reguł w tym dokumencie.

---

## 2. Reguła zero: NIGDY nie odwołuj się do materiału źródłowego

**To najczęstszy i najkosztowniejszy błąd w historii tego projektu.**
W jednej sesji trafiło do produkcji 67 pytań z tą wadą. Ślepa recenzja ich
nie wyłapała, bo pytania nadal były rozwiązywalne — problem polegał na tym,
że odsyłały do tekstu, którego zdający nigdy nie widzi.

Zakazane w **trzonie pytania, opcjach A–E i wyjaśnieniu**:

| ❌ Zakazane | ✅ Poprawnie |
|---|---|
| „Materiał wprost wymienia wśród zalet…" | „Do zalet należą…" |
| „Zgodnie z materiałem cement pełni funkcję bazy" | „Cement pełni funkcję bazy" |
| „Wartość nie została podana w tabeli" | „Preparat nie ma określonej wartości pH" |
| „realny preparat wymieniony w materiale" | „preparat stosowany klinicznie" |
| „…jest wprost potwierdzone" | „…jest prawdziwe" |
| „w tym samym akapicie / w kolejnym podrozdziale" | (usuń całkowicie) |
| „zgodnie z tabelą 4.3" | (usuń albo przeformułuj na wiedzę) |

Zakazane są też warianty odmienione: „zgodn**ą** z materiałem", „zgodn**ym**
z tekstem", „materiał **zastrzega/zaznacza/podkreśla**", „materiał wprost **to**
potwierdza", „**wprost wymienione/potwierdzone/opisane**".

**Ważne rozróżnienie semantyczne.** Słowo „materiał" w znaczeniu
**stomatologicznym** jest całkowicie w porządku:
- ✅ „materiał wypełniający uwalnia fluor"
- ✅ „biokompatybilny materiał do tworzenia zębiny reparacyjnej"
- ✅ „materiał wymaga chłodzenia wodnego"

Blokowane jest wyłącznie „materiał" jako **źródło tekstowe**:
- ❌ „materiał wymienia / podaje / opisuje"
- ❌ „materiał wymaga, by…" (konstrukcja normatywna odsyłająca do tekstu)

**Wyjątek:** blok `PROJEKT:` może swobodnie cytować i lokalizować w źródle —
to notatki warsztatowe dla autora, **nie trafiają do bazy** (`to_sql.py` ich
nie eksportuje).

Egzekwuje to `audit_batch.py` jako **błąd twardy** (lista wzorców `SOURCE_VOICE`).

---

## 3. Twarde reguły konstrukcyjne

1. **Klucz nigdy nie jest najdłuższą opcją.** Nigdy. To najsilniejszy testwise
   cue, jaki istnieje. Jeśli plan przewiduje flagę „długa-pułapka", długa ma
   być **dystraktor**, nie klucz.

2. **Nie odwołuj się do liter opcji w wyjaśnieniu.** Ani „opcja B", ani
   „stwierdzenie D", ani „wariant C". `apply_plan.py` przetasuje opcje
   i litera stanie się nieprawdą. Pisz opisowo: „stwierdzenie o większym
   płynięciu amalgamatu wysokomiedziowego…".

3. **Dystraktor nie może być podzbiorem ani nadzbiorem klucza.**
   Przy progach nierównościowych: jeśli klucz to „poniżej 90°", dystraktor
   „poniżej 45°" jest **drugą poprawną odpowiedzią** (każda wartość <45° jest
   też <90°). To samo dla „powyżej X" z dystraktorem „powyżej Y", Y>X.
   Bezpieczne dystraktory: wartość dokładnie równa progowi, wartość po drugiej
   stronie progu, albo zupełnie inne kryterium.
   *Audyt tego NIE wykrywa — sprawdzasz ręcznie.*

4. **Kombinacje z `zest_builder.py` są wiążące.** Nie pisz własnych zestawów
   „bo treść lepiej się układa". Skopiuj opcje **dosłownie** z wyjścia
   generatora i dopasuj do nich treść stwierdzeń, nie odwrotnie.
   Ten błąd popełniono w tej sesji dwukrotnie, raz na wszystkich 6 pytaniach
   T-ZEST naraz.

5. **Maska prawdy musi zgadzać się z wartościami logicznymi stwierdzeń.**
   Jeśli w `PROJEKT:` piszesz `prawda: 2, 4`, to stwierdzenia 2 i 4 muszą być
   prawdziwe, a 1, 3, 5 fałszywe. Sygnał ostrzegawczy: jeśli przy uzasadnianiu
   fałszywości piszesz „ta pozycja jest prawdziwa, ale nie należy do zestawu" —
   maska jest zła.

6. **Negacja w trzonie zawsze małą literą.** „nie należy", nie „NIE należy".
   Styl CEM.

7. **Każde pytanie musi mieć linię `dowód:`** z lokalizatorem i dosłownym
   cytatem ze źródła. Dotyczy wszystkich typów, nie tylko T-ZEST.

8. **Cytaty muszą być dosłowne, bez elips.** `verify_source.py` odrzuca cytaty
   z „...". Jeśli fragment jest za długi, wybierz krótszy ciągły kawałek.
   Reprodukuj też artefakty OCR ze źródła (np. „pr eparaty", „glassjonomerowe")
   — cytat ma pasować znak w znak.

---

## 4. Przepływ produkcyjny — kolejność jest wiążąca

```
0. prep_source.py          → materiał musi być zielony ZANIM napiszesz pytanie
1. plan_batch.py           → plan wiążący (typy, klucze, rodziny, flagi)
2. zest_builder.py         → kombinacje T-ZEST, kopiuj DOSŁOWNIE
3. [pisanie batcha]        → wg planu i kombinacji
4. audit_batch.py          → do 0 błędów twardych
5. verify_source.py        → do 0 niepotwierdzonych cytatów
6. coverage.py             → ocena luk, decyzja o dobitce
7. registry.py check       → kolizje z wcześniejszymi batchami
8. apply_plan.py           → permutacja kluczy (wyrównuje rozkład)
9. audit + verify PONOWNIE → permutacja może wprowadzić nowe cue długościowe
10. validate.py            → walidacja techniczna
11. to_sql.py              → eksport SQL
12. pglast.parse_sql()     → kontrola składni
13. grep meta-odwołań      → zero tolerancji
14. blind_review.py sheet  → arkusz do OSOBNEGO okna czatu
15. [czekasz na wynik]     → NIE dopisujesz do rejestru przed potwierdzeniem
16. blind_review.py compare
17. registry.py add        → dopiero po potwierdzeniu operatora
```

**Krok 9 nie jest opcjonalny.** Permutacja przestawia opcje i klucz może stać
się najdłuższą opcją w pytaniu, w którym wcześniej nie był.

**Krok 15 jest krytyczny.** Rejestr to jedyna ochrona przed duplikatami między
batchami. Dopisanie batcha, który nie przeszedł recenzji, psuje tę ochronę.

---

## 5. Dokładne komendy

Wszystkie ścieżki względem katalogu roboczego. Skrypty w
`skills/ldek-fabryka/scripts/` i `skills/ldek-eksport/scripts/`.

```bash
# 0. Przygotowanie materiału
python3 scripts/prep_source.py src/temat.txt
# Musi zwrócić "Materiał nadaje się do weryfikacji cytatów."
# Jeśli zgłasza brak lokalizatorów — patrz sekcja 6.

# 1. Plan (liczba pytań = słowa źródła / 110)
python3 scripts/plan_batch.py 30 --seed NAZWA

# 2. Kombinacje T-ZEST (klucze przepisz z planu, w kolejności slotów T-ZEST)
python3 scripts/zest_builder.py 10 --seed NAZWA --keys "c,b,c,a,d,e,e,d,d,a"

# 4. Audyt
python3 scripts/audit_batch.py pilot/batch.txt

# 5. Weryfikacja cytatów
python3 scripts/verify_source.py pilot/batch.txt --source src/temat.txt

# 6. Pokrycie
python3 scripts/coverage.py pilot/batch.txt --source src/temat.txt

# 7. Rejestr — sprawdzenie
python3 scripts/registry.py check pilot/batch.txt --registry src/rejestr.json

# 8. Permutacja kluczy
python3 scripts/apply_plan.py pilot/batch.txt --seed NAZWA-keys --output pilot/batch-final.txt

# 10. Walidacja techniczna
python3 ../ldek-eksport/scripts/validate.py pilot/batch-final.txt

# 11. Eksport SQL
python3 ../ldek-eksport/scripts/to_sql.py pilot/batch-final.txt \
  --topic-id ZAC-04 --id-prefix zac --schema ldew \
  --batch-label "e_zac_2026/1" --output pilot/batch.sql

# 12. Kontrola składni SQL
python3 -c "import pglast; print(len(pglast.parse_sql(open('pilot/batch.sql').read())))"

# 13. Kontrola meta-odwołań (MUSI zwrócić 0)
grep -ciE "zgodn\w+ z materia|w materiale|materiał (wprost |nie |)(wymienia|podaje|opisuje|przypisuje|zalicza|wyróżnia|potwierdza|wskazuje|zastrzega)|wprost (wymienion|potwierdzon|opisan)" pilot/batch.sql

# 14. Arkusz ślepej recenzji
python3 scripts/blind_review.py sheet pilot/batch-final.txt --output pilot/arkusz.md

# 16. Porównanie z odpowiedziami solvera
python3 scripts/blind_review.py compare pilot/batch-final.txt --answers pilot/odpowiedzi.txt

# 17. Dopisanie do rejestru (DOPIERO po potwierdzeniu)
python3 scripts/registry.py add pilot/batch-final.txt --registry src/rejestr.json --temat ZAC-04
```

---

## 6. Przygotowanie materiału źródłowego

`verify_source.py` mapuje cytaty na podrozdziały przez **lokalizatory** —
numery podrozdziałów w formacie `N.N. Tytuł` albo `[s.NNN]`.

**Kropka po numerze jest obowiązkowa.** `4.1 Materiały` jest niewidoczne dla
parsera, `4.1. Materiały` działa.

Dwie rzeczy trzeba zrobić ręcznie przed pierwszym pytaniem:

1. **Wstaw numery do nagłówków podrozdziałów** — dokładnie w formacie
   `4.1.2. Tytuł podrozdziału`, zachowując oryginalne brzmienie tytułu.

2. **Zamień numerację list śródtekstowych** z `1.` na `1)`. Inaczej parser
   uzna „1. Być biozgodny z tkankami…" za nagłówek najwyższego poziomu
   i rozsypie mapę pokrycia.

**Uwaga przy wstawianiu lokalizatorów:** nigdy nie zmieniaj ani jednego słowa
oryginalnego tekstu. W tej sesji dwa razy automatyczna podmiana skleiła nagłówek
z akapitem i zjadła fragment zdania — trzeba było odtwarzać z pamięci. Po każdej
masowej operacji na materiale sprawdź `grep` na kilku nagłówkach.

**Znane ograniczenie:** `coverage.py` liczy tylko lokalizatory 3-poziomowe.
Przy `4.1.3.2.1` pokrycie pokaże zaniżoną liczbę pytań — to kosmetyczne,
`verify_source.py` i tak potwierdza cytaty poprawnie.

---

## 7. Skalowanie: ile pytań na batch

**Reguła: 1 pytanie na 110 słów materiału.**

- Materiał < 4000 słów → jeden batch, cały temat naraz
- Materiał > 4000 słów → **tury**, max 30 pytań na turę

Przy dzieleniu na tury szukaj **naturalnych granic tematycznych**
(podrozdziałów), nie tnij w połowie zagadnienia. Policz słowa w sekcjach
(`sed -n 'A,Bp' plik | wc -w`) i dobierz granicę tak, żeby wyszło ~30 pytań.

Przykład z tej sesji (ZAC-04, 14 171 słów, 5 tur):
| Tura | Zakres | Słowa | Pytań |
|---|---|---|---|
| 1 | 4.1.1–4.1.2 wypełnienia czasowe + podkładowe | 3312 | 30 |
| 2 | 4.1.3.1 amalgamat | 1716 | 16 |
| 3 | 4.1.3.2 kompozyty | 3489 | 32 |
| 4 | 4.1.3.3–4.1.5 kompomery, uszczelnianie, adhezja | 3316 | 30 |
| 5 | 4.2–4.4 materiały endodontyczne | 2096 | 19 |

**ID w kolejnych turach:** pierwsza tura `ZAC04-001`, kolejne z sufiksem
`ZAC04B2-001`, `ZAC04B3-001` itd. Rejestr wykrywa kolizje, ale lepiej ich
nie tworzyć.

---

## 8. Format pliku batcha

```
ID: ZAC04-001
TEMAT: ZAC-04
TYP: T-ZEST
POZIOM: trudne

PYTANIE:
Oceń poprawność stwierdzeń dotyczących cementu cynkowo-siarczanego:

1) Cement cynkowo-siarczany twardnieje szybko, w ciągu 30 sekund.
2) Cement cynkowo-siarczany charakteryzuje się długotrwałą szczelnością.
3) Cement cynkowo-siarczany jest stosowany do tymczasowego umocowania koron.
4) Cement cynkowo-siarczany charakteryzuje się dobrym przyleganiem.
5) Cement cynkowo-siarczany zawiera w proszku tlenek wapnia.

A. 4 i 5
B. 1, 2 i 3
C. 1, 3 i 4
D. tylko 4
E. 3, 4 i 5

KLUCZ: c

WYJAŚNIENIE:
[3–5 zdań. Bez odwołań do materiału. Bez liter opcji. Wyjaśnia
mechanizm, nie tylko podaje odpowiedź.]

PROJEKT:
encja: skład, właściwości i zastosowanie cementu cynkowo-siarczanego
prawda: 1, 3, 4
fałsz: 2 — [4.1.1.1] "krótkotrwała szczelność (5–7 dni)"; 5 — [4.1.1.1] "głównie tlenek cynku"
dowód: [4.1.1.1] "Twardnieje szybko, w ciągu 30 sekund."
A: mutacja=... | kotwica=... | granica=...
B: mutacja=... | kotwica=... | granica=...
C: KLUCZ
D: mutacja=... | kotwica=... | granica=...
E: mutacja=... | kotwica=... | granica=...

---
```

Bloki oddzielone linią `---`. Po `KLUCZ:` musi być **pusta linia** przed
`WYJAŚNIENIE:` (naprawiony bug w `apply_plan.py`, ale pilnuj przy ręcznej edycji).

**Opcje z listami liczb:** zawsze z „i" przed ostatnią (`1, 2 i 4`).
Format `1, 2, 4` psuje parsowanie audytu.

Typy: `T-ZEST` (zestawieniowe „które stwierdzenia"), `T-UZUP` (uzupełnianie /
winietka), `T-OCEN` (ocena zależności / przyporządkowanie).

---

## 9. Czego się spodziewać po audycie

Pierwszy przebieg na 30-pytaniowym batchu: **15–30 błędów to norma**, nie
katastrofa. Najczęstsze:

| Błąd | Naprawa |
|---|---|
| klucz najdłuższą opcją | skróć klucz, wydłuż jeden dystraktor |
| odwołanie do materiału | przepisz zdanie z pozycji wiedzy |
| odwołanie do litery | zamień na opis treści |
| rozkład kluczy poza 15–25% | naprawia `apply_plan.py`, zignoruj przed permutacją |
| kardynalność klucza dzielona z <2 opcjami | przebuduj kombinację |
| za mało kombinacji blisko klucza | dodaj opcję różniącą się o 1–2 pozycje |
| stwierdzenie X we wszystkich opcjach | zamień jedną opcję |
| pozycja N prawdziwa w większości T-ZEST | patrz niżej |

**Wzorzec „pozycja N prawie zawsze prawdziwa"** to błąd batch-level: student
może trafić bez wiedzy. Naprawa: przestaw treść stwierdzeń wewnątrz pytania
(np. zamień stwierdzenie 3 z 1) i **przemapuj numery we wszystkich opcjach**.
To zachowuje właściwości kombinacji (kardynalności, sąsiedztwo), a zmienia
rozkład prawdziwych pozycji.

Ostrzeżenia (nie błędy) można zostawić, jeśli są świadome — np. długi
dystraktor przy fladze „długa-pułapka" z planu.

---

## 10. Ślepa recenzja

Arkusz (`blind_review.py sheet`) wysyłasz do **osobnego okna czatu** razem
z materiałem źródłowym. Nigdy nie dołączaj pliku batcha — zawiera klucze.

Solver zwraca format: `ID | odpowiedź | pewność (1-5) | ewentualny komentarz`.

Pewność <5 albo komentarz „DWIE: a i e" to sygnał realnego problemu
konstrukcyjnego. W tej sesji solver wykrył w ten sposób dystraktor będący
logicznym podzbiorem klucza (patrz reguła 3) — audyt tego nie widział.

**100% zgodności nie zwalnia z myślenia.** Recenzja potwierdza tylko, że
pytania są rozwiązywalne i mają jedną obronną odpowiedź. Nie sprawdza, czy
odsyłają do materiału ani czy są merytorycznie sensowne.

---

## 11. Eksport do bazy — pułapka

`to_sql.py` nadaje ID przez `MAX(numer w temacie) + ord`. Oznacza to:

**Ponowne wgranie tego samego pliku NIE aktualizuje pytań — tworzy komplet
duplikatów z nowymi ID.** Klauzula `ON CONFLICT (id) DO UPDATE` nigdy się nie
odpali, bo ID są inne.

Do poprawiania treści już obecnej w bazie służy osobny generator
`narzedzia/make_update_sql.py`, który dopasowuje wiersze po pozycji porządkowej
w obrębie tematu i robi prawdziwy UPDATE w transakcji. Przed uruchomieniem
**zawsze** sprawdź kontrolnie:

```sql
SELECT count(*) FROM public.questions WHERE topic_id = 'ZAC-01';
```

Liczba musi się zgadzać z liczbą pytań w batchu. Jeśli nie — nie uruchamiaj,
zgłoś operatorowi.

---

## 12. Czego NIE robić

- Nie pisz pytań przed `prep_source.py` na zielono.
- Nie zmieniaj kluczy przydzielonych przez `plan_batch.py`.
- Nie wymyślaj własnych kombinacji T-ZEST.
- Nie dopisuj do rejestru przed potwierdzoną ślepą recenzją.
- Nie używaj regexa do **naprawiania** języka naturalnego (patrz sekcja 13).
- Nie wklejaj notatek operatorskich do pliku batcha — psują parser.
- Nie eksportuj batcha z niepotwierdzonymi cytatami.

---

## 13. Lekcja o automatycznej naprawie tekstu

W tej sesji próbowano naprawić 67 pytań masową podmianą regexem. Efekt:
~40 zdań z zepsutą polszczyzną, np. „Znane są wprost, że wiertarka turbinowa
osiąga obroty…" (wzorzec dopasował krótszy prefiks i zostawił sierotę),
osierocone przecinki w trzonach („…wiertarkę turbinową**,:**"), urwane zdania.

**Zasada: regex nadaje się do WYKRYWANIA, nie do NAPRAWIANIA języka
naturalnego.** Naprawa musi być ręczna, zdanie po zdaniu. Po każdej naprawie
obowiązkowo:

```bash
# osierocona interpunkcja
grep -nE ",\s*[:.]|\s+[,.]|\.\s*\." plik.txt
# urwane zdania (przyimek/imiesłów przed kropką)
grep -nE "\b(w|na|do|z|o|przy|dla|od|po)\s*[.,:]" plik.txt
# podwojone słowa
grep -nE "\b(\w{4,})\s+\1\b" plik.txt
```

I przeczytaj każde zmienione zdanie **w całości**, nie fragment.

---

## 14. Kiedy zgłosić się do operatora zamiast działać

- Materiał źródłowy jest sprzeczny wewnętrznie albo z wiedzą kliniczną.
- Nie da się napisać pytania bez odwołania do materiału (bo fakt istnieje
  tylko jako właściwość tekstu, nie rzeczywistości).
- Liczba pytań w bazie nie zgadza się z liczbą w batchu przy naprawie.
- Ślepa recenzja zwraca <90% zgodności.
- Rejestr zgłasza kolizję, której nie rozumiesz.

Operator (Miłosz) preferuje brutalną szczerość i komunikację „na Ty".
Zgłoś problem wprost, z konkretem, bez owijania.
