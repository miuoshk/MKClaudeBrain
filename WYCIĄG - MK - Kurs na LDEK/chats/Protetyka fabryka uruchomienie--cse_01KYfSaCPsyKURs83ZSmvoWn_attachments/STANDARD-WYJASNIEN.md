# STANDARD WYJAŚNIEŃ — Kurs na LDEK / LDEW

**Wersja:** 1.1 · **Data:** 2026-08-26 · **Status:** obowiązujący
**Zmiana wobec 1.0:** dopisane sekcje 2.1 (kolizje z bramkami fabryki), 1.3a (T-ZEST),
0.1 (znaki zakazane) — wszystkie wynikają z przepuszczenia formatu przez całą taśmę
na realnych pytaniach 2026-08-26. Reszta bez zmian merytorycznych.

---

## 0. Zasada nadrzędna: gramatyka wizualna

Wartość tego standardu nie leży w estetyce, tylko w **przewidywalności**. Każde wyjaśnienie
ma identyczną strukturę: werdykt na górze, mechanizm pod nim, dystraktory w liście z kursywą,
Pułapka i Haczyk na dole w ramkach. Po kilkunastu pytaniach mózg uczy się, **gdzie patrzeć** —
przechodzi z czytania na skanowanie. Przy deficytach uwagi to różnica między „przeczytam"
a „przewinę".

Stąd reguła żelazna: **markdown daje dużo opcji, my używamy zamrożonego podzbioru,
w którym każdy element ma dokładnie jedną funkcję.** Element użyty niezgodnie z funkcją
to błąd audytu, nawet jeśli „ładnie wygląda". Kreatywność idzie w treść, nie w formatowanie.

| Element | Jedyna dozwolona funkcja | Zakazane użycia |
|---|---|---|
| `**bold**` | werdykt (etykieta) + 1–3 nośne terminy w prozie + pseudo-nagłówek dystraktorów | całe zdania, emfaza „bo ważne" |
| `*kursywa*` | treść przywoływanego dystraktora | emfaza, tytuły, cokolwiek innego |
| `- lista` | wyłącznie sekcja „Dlaczego nie pozostałe?" | wyliczanie cech w mechanizmie |
| `> blockquote` | wyłącznie Pułapka i Haczyk | cytaty, dygresje |
| tabela | wyłącznie kontrast mylonej pary (§1.4) | wyliczanie cech jednej jednostki |
| ✅ ⚠️ 💡 | kotwice: werdykt / Pułapka / Haczyk | jakiekolwiek inne emoji |
| `#` H1–H6 | **całkowicie zakazane** (rozbijają skalę typografii mobilnej) | — |

### 0.1 Znaki zakazane w pliku fabryki (potwierdzone empirycznie)

- **ZERO prostych cudzysłowów `"`.** `to_sql.clean()` przepuszcza tekst przez
  `batch_parser.normalize_quotes`, które liczy wyłącznie znaki `"` i ignoruje typograficzne
  już obecne w tekście — `„tekst"` wychodzi jako `„tekst„`. Używaj wyłącznie par `„…”`.
  Kontrola: `grep -c '"' <plik>` musi dać **0**.
- **ZERO linii `---` wewnątrz wyjaśnienia.** To separator BLOKÓW pytań; poziomy separator
  w wyjaśnieniu rozerwie pytanie na dwa. Wiersz rozdzielający tabelę (`|---|---|`) jest
  bezpieczny, bo zaczyna się od `|`.
- Emoji **tylko** ✅ ⚠️ 💡. Uwaga: `⚠️` to dwa znaki (U+26A0 + selektor U+FE0F) — kopiuj
  z tego dokumentu, nie wpisuj z pamięci.

---

## 1. Szablon kanoniczny

Kolejność sekcji jest stała. Elementy 1.1–1.3 obowiązkowe, 1.4–1.6 opcjonalne.

```
**✅ Poprawna odpowiedź:** [treść klucza przywołana dosłownie]

[Mechanizm: 2–4 zdania prozy jako łańcuch przyczynowo-skutkowy.]

**Dlaczego nie pozostałe?**

- *[treść dystraktora]* — [jedno zdanie: gdzie leży błąd tego rozumowania]
- *[treść dystraktora]* — [jedno zdanie]

[opcjonalnie: tabela kontrastu mylonej pary]

> ⚠️ **Pułapka:** [na czym łapie egzamin — 1–2 zdania]

> 💡 **Haczyk:** [reguła kciuka / próg / skojarzenie — 1–2 zdania]
```

### 1.1 Werdykt (obowiązkowy)

Jedna linia, zawsze `**✅ Poprawna odpowiedź:**` + **dosłowna treść klucza** —
nigdy litera opcji, bo opcje są tasowane przez aplikację. Długi klucz wolno skrócić
do frazy nośnej, ale **bez okrajania nazw jednostek chorobowych i terminów łacińskich**.

### 1.2 Mechanizm (obowiązkowy)

2–4 zdania ciągłej prozy jako **łańcuch przyczynowo-skutkowy** („X → więc Y → więc Z"),
nie definicja encyklopedyczna. Łańcuch daje pamięci drabinkę: kto zapomni środek,
wyprowadzi go z początku. Pierwsza fraza wiąże dane z trzonu (objawy, wartości, winietę)
z rozpoznaniem lub decyzją — to moment „aha, po TYM to poznaję".

Język: **trudne słowa, proste zdania.** Pełna terminologia w rejestrze CEM (uczymy języka,
w którym użytkownik będzie egzaminowany), ale składnia krótka, bez zdań wielokrotnie
złożonych i bez rozbiegówek typu „aby zrozumieć to zagadnienie, należy najpierw…".
Sedno w pierwszych dwóch liniach — okno uwagi po udzieleniu odpowiedzi jest krótkie.

### 1.3 Dlaczego nie pozostałe? (obowiązkowa, 1–3 pozycje)

Pseudo-nagłówek dokładnie `**Dlaczego nie pozostałe?**`, **pusta linia przed nim
i po nim**, potem lista. Każda pozycja: *treść dystraktora kursywą* — półpauza `—` —
jedno zdanie wskazujące **błąd w rozumowaniu**, nie sam fakt. Dobre zdanie mówi,
DLA KOGO ta opcja była kusząca i gdzie to rozumowanie się wykoleja.

Obalamy **1–3 najbardziej kuszące dystraktory, nie wszystkie cztery.** Dystraktor,
którego nikt nie wybiera, nie zasłużył na zdanie; docelowo decyduje statystyka
klikalności (§7.3).

Zakazy bez wyjątku: **zero liter opcji** („opcja B" nie istnieje), zero
„wszystkie/żadna z powyższych".

> **Skąd brać treść zdania o dystraktorze.** W fabryce LDEW każdy dystraktor ma
> w bloku `PROJEKT:` linię `mutacja= | kotwica= | granica=`. **`granica=` to gotowe
> zdanie o błędzie rozumowania**, ugruntowane w źródle. Pisząc wyjaśnienie, przepisz
> je prozą — nie wymyślaj nowego uzasadnienia i nie sięgaj po wiedzę spoza dowodu.

### 1.3a T-ZEST — jak cytować dystraktor (dopisane w 1.1)

W pytaniach „Oceń poprawność stwierdzeń…" treścią opcji jest **zbiór numerów**, nie zdanie.
Konwencja:

- **werdykt:** `**✅ Poprawna odpowiedź:** stwierdzenia 1, 2, 3 i 4`
- **pozycja listy:** kursywą zbiór z opcji, po półpauzie zdanie mówiące, **które
  stwierdzenie przesądza o błędzie**:
  `- *1, 2, 3 i 5* — dokłada stwierdzenie o zgodzie wyrażanej po zabiegach wstępnych; zgoda poprzedza rozpoczęcie leczenia.`

Nigdy nie pisz „opcja D" ani „zestaw D". Zbiór numerów JEST treścią dystraktora.

### 1.4 Tabela kontrastu (opcjonalna)

Wolno **wyłącznie** przy mylonej parze lub trójce (odwracalne vs nieodwracalne,
Partsch I vs Partsch II, mucositis vs periimplantitis). Limity twarde: **max 3 kolumny,
max 4 wiersze danych** — szersze łamie się na telefonie. Pierwsza kolumna to cecha
różnicująca. Tabela NIE zastępuje mechanizmu, uzupełnia go.

### 1.5 Blok ⚠️ Pułapka (opcjonalny, max 1)

**Ostrzeżenie egzaminacyjne** — na czym CEM łapie zdających: mylona para, odwrócony
kierunek zależności, wyjątek od reguły, jednostki miary, „prawie dobra" odpowiedź.
Odpowiada na pytanie „jak to pytanie spróbuje mnie oszukać następnym razem". 1–2 zdania.

### 1.6 Blok 💡 Haczyk (opcjonalny, max 1, ZAWSZE ostatni)

**Kotwica pamięciowa do zabrania na egzamin** — reguła kciuka, wartość progowa, kontrast
w jednym zdaniu, mnemonik. Stoi na samym końcu (efekt świeżości) i jest punktem wejścia
przy powtórce: wracający po tygodniach odświeża esencję bez czytania całości.

**Pułapka vs Haczyk:** Pułapka mówi „tu się przewrócisz" (defensywna), Haczyk mówi
„tak to zapamiętasz" (ofensywny). Jeśli treść pasuje do obu — wybierz jeden.
Dwa bloki są dozwolone tylko wtedy, gdy niosą RÓŻNE treści. Wyjaśnienie bez żadnego
bloku jest legalne, ale powinno być rzadkie.

---

## 2. Budżety i limity (twarde, audytowalne)

| Parametr | Limit |
|---|---|
| Bold w prozie (poza etykietami szablonu) | **max 3** |
| Zdania mechanizmu | 2–4 |
| Pozycje listy dystraktorów | 1–3, po jednym zdaniu |
| Blockquote | max 2 (max 1 Pułapka + max 1 Haczyk), każdy 1–2 zdania |
| Tabela | max 1; max 3 kolumny × 4 wiersze danych |
| Długość poza tabelą | 60–200 słów (WARN poza; FAIL <40 lub >250) |
| Nagłówki H1–H6 | 0 |
| Litery opcji A–E | 0 |
| Emoji | tylko ✅ ⚠️ 💡, każde max 1 raz |
| Proste cudzysłowy `"` | 0 |

Bold to wskaźnik laserowy: podświetlone wszystko znaczy podświetlone nic. Boldujemy nazwę
jednostki chorobowej, wartość progową, ewentualnie lek pierwszego wyboru. Etykiety szablonu
(`**✅ Poprawna odpowiedź:**`, `**Dlaczego nie pozostałe?**`, `**Pułapka:**`, `**Haczyk:**`)
**nie wliczają się** do budżetu.

Limit długości: uwaga poświęcana feedbackowi spada z długością szybciej niż krzywa
zapominania. 3–5 zdań przeczytanych bije 12 przewiniętych.

### 2.1 Kolizje z bramkami fabryki — POTWIERDZONE EMPIRYCZNIE 2026-08-26

Przepuszczenie pełnego szablonu przez całą taśmę na realnych pytaniach dało trzy rzeczy,
które agent MUSI znać, żeby nie przebudowywać poprawnego wyjaśnienia:

1. **`audit_batch.check_explanation` liczy zdania i chce 3–6.** Pełny szablon (werdykt +
   mechanizm + 2–3 pozycje listy + dwa bloki) ma ich zwykle 7–10, więc bramka rzuca
   `[OSTRZEŻENIE] wyjaśnienie ma N zd. — celuj w 3–5`. **To fałszywy alarm strukturalny,
   oczekiwany i ignorowany.** Nie skracaj przez niego wyjaśnienia. Bramką rozstrzygającą
   dla wyjaśnień jest `narzedzia/audyt_wyjasnien.py`, nie `audit_batch`.
   Limit 2–4 zdań z §1.2 dotyczy **samego mechanizmu**, nie całości.
2. **`validate.py` ostrzega o prostych cudzysłowach** — to ostrzeżenie jest PRAWDZIWE
   i trzeba je naprawić (§0.1), nie ignorować.
3. **Round-trip do SQL jest bezstratny.** Potwierdzone znak w znak: entery, puste linie,
   tabela z pionowymi kreskami, blockquote, emoji i markdown przechodzą przez
   `to_sql.py --preserve-markdown` i dollar-quoting `$E$…$E$` bez zmian, a `pglast`
   parsuje taki wsad bez błędu. Warunek: **flaga `--preserve-markdown`** (domyślna).
4. **Arkusz ślepej recenzji NIE zawiera wyjaśnienia** — sprawdzone. Werdykt cytujący
   klucz dosłownie nie psuje ślepej recenzji, solver go nie widzi.
5. `narzedzia/weryfikuj_sql.py` porównuje teraz wyjaśnienia **znak w znak** między plikiem
   fabryki a wsadem SQL i wskazuje numer pierwszej rozbieżnej linii.

---

## 3. Przykłady wzorcowe

### 3.1 Pełny — mechanizm + dystraktory + tabela + oba bloki

```
**✅ Poprawna odpowiedź:** nasilenie objawów zależy od ilości i szybkości uwalniania monomeru z tworzywa

Wolny monomer uszkadza komórki prawdopodobnie przez **rozpuszczanie tłuszczów** cytoplazmy, więc nasilenie odczynu zapalnego pozostaje w prostej proporcji do jego ilości w gotowej protezie. Rozstrzyga przy tym nie sama zawartość, lecz **ilość i szybkość uwalniania** — dlatego żywice szybkopolimeryzujące uszkadzają błonę śluzową wyraźniej niż tworzywa polimeryzowane fabrycznie.

**Dlaczego nie pozostałe?**

- *próg toksyczności wyznaczono liczbowo i jest jednakowy u pacjentów* — progu nie oznaczono, a wrażliwość na monomer jest osobnicza.
- *po polimeryzacji fabrycznej zostaje usunięty całkowicie* — polimeryzacja fabryczna obniża zawartość, ale ilość śladowa zostaje zawsze.
- *odpowiadają katalizatory, stabilizatory i barwniki* — składniki te uchodzą za biologicznie obojętne przy tak znikomym udziale.

| Cecha | Żywica fabryczna | Szybkopolimeryzująca |
|---|---|---|
| Monomer resztkowy | mniej | więcej |
| Szybkość uwalniania | wolniejsza | szybsza |
| Ryzyko odczynu | mniejsze | większe |

> ⚠️ **Pułapka:** pytanie kusi progiem toksyczności, bo brzmi naukowo — a progu nie wyznaczono; rozstrzyga kinetyka uwalniania, nie liczba.

> 💡 **Haczyk:** nie „ile monomeru jest”, tylko „ile i jak szybko wychodzi” — stąd przewaga polimeryzacji fabrycznej.
```

To pytanie przechodzi komplet bramek: `audyt_wyjasnien` PASS, `audit_batch` 0 błędów,
`validate` gotowy do eksportu, round-trip do SQL identyczny.

### 3.2 Minimalny — T-ZEST, jeden blok

```
**✅ Poprawna odpowiedź:** stwierdzenia 1, 2, 3 i 4

Plan leczenia protetycznego nie kończy się na wyborze konstrukcji — obejmuje też rodzaj zabiegów korygujących podłoże, przypisanie przypadku do **grupy I lub II** według stopnia trudności oraz dobór tworzyw i terminarza wizyt. Stopień trudności rozstrzyga o etapach, więc kwalifikacja poprzedza harmonogram. Zabiegi przygotowawcze mają wyleczyć zmiany chorobowe i skorygować okluzję, a **przestrzeganie zaleceń higienicznych** warunkuje kwalifikację.

**Dlaczego nie pozostałe?**

- *1, 2, 3 i 5* — dokłada stwierdzenie o zgodzie wyrażanej po zabiegach wstępnych; zgoda poprzedza rozpoczęcie leczenia.
- *2, 3 i 4* — usuwa zabiegi korygujące podłoże, czyli zawęża plan do samej konstrukcji.

> 💡 **Haczyk:** zgoda stoi na początku planu, wyleczone podłoże i higiena są warunkiem wejścia, a stopień trudności rozstrzyga o kolejności etapów.
```

### 3.3 Antyprzykład — każdy błąd audytu naraz

```
## Wyjaśnienie                          ← H2 zakazany
**Odpowiedź B jest poprawna.**          ← litera opcji + brak werdyktu
**Nieodwracalne zapalenie miazgi** to **poważny stan**, w którym **miazga obumiera**.
**Należy pamiętać**, że to ważne zagadnienie…   ← 5 boldów, zdanie-wata
Opcja A jest błędna, opcja C też.       ← litery, zero mechanizmu
> Ciekawostka: Ebbinghaus badał zapominanie.    ← blockquote niezgodny z funkcją
```

`audyt_wyjasnien.py` zwraca na tym 6 osobnych błędów.

---

## 4. Randomizacja i warianty pytań (rodzeństwo)

### 4.1 Problem

Powtarzanie **identycznego** pytania w cyklu FSRS uczy z czasem układu pytania, nie wiedzy
(„aha, to to z długą winietką o pacjencie 45 l."). Efekt jest najsilniejszy przy pytaniach
rozbudowanych — długa winietka jest najbardziej charakterystyczna wizualnie. Wniosek:
**im bardziej rozbudowane pytanie, tym mocniej potrzebuje wariantów.**

### 4.2 Model: koncept ⊃ warianty

- Jednostką planowania powtórek jest **koncept** (`concept_id`), nie pojedyncze pytanie.
- Koncept ma 2–3 **pytania-rodzeństwo** testujące tę samą wiedzę z innej strony.
- Przy powtórce serwer losuje wariant, preferując najdawniej widziany.
- Ocena użytkownika i poprawność zasilają FSRS na poziomie konceptu.

### 4.3 Co wolno randomizować

**Wolno i należy:** dane powierzchniowe winietki (wiek, płeć, numer zęba w tej samej klasie,
wartości **w obrębie tej samej kategorii decyzyjnej**); kierunek pytania (objawy → rozpoznanie
↔ rozpoznanie → postępowanie ↔ „które stwierdzenie prawdziwe"); zestaw dystraktorów;
rodzinę trzonu.

**Nie wolno:** wartości przekraczających **próg decyzyjny** (2 mm → 3 mm potrafi zmienić
poprawną odpowiedź); klucza merytorycznego; niczego, co unieważnia linię `dowód:` —
każdy wariant ma własny dowód.

### 4.4 Wyjaśnienia przy wariantach

Werdykt i sekcja dystraktorów są **per wariant**. Mechanizm, Pułapka i Haczyk opisują
koncept, więc mogą być współdzielone — celowo: ten sam Haczyk pod różnymi winietkami
uczy rozpoznawać koncept pod różnymi przebraniami, a to jest transfer, o który gramy.

### 4.5 Minimalny wymóg wdrożeniowy

Dopóki baza nie ma `concept_id`: pisząc pytanie rozbudowane (winietka > 40 słów), fabryka
produkuje od razu drugi wariant i oznacza parę wspólnym tagiem w `PROJEKT:`
(`koncept: <slug>`), żeby migracja była mechaniczna.

---

## 5. Legenda dla użytkownika (gotowa do wklejenia w aplikację)

```
**Jak czytać wyjaśnienia?**

Każde wyjaśnienie ma ten sam układ — po kilku pytaniach będziesz je skanować, nie czytać:

**✅ Pierwsza linia** — co było poprawne, w jednym zdaniu.
Potem krótki mechanizm: przyczyna → skutek, bez lania wody.

**Dlaczego nie pozostałe?** — najbardziej kuszące błędne odpowiedzi (*kursywą*)
i to, gdzie dokładnie ich rozumowanie się łamie. Jeśli którąś zaznaczasz — czytaj
to najuważniej.

> ⚠️ **Pułapka** — jak egzamin spróbuje Cię na tym złapać następnym razem.

> 💡 **Haczyk** — jedna rzecz do zabrania na egzamin. Wracasz po tygodniach?
> Zacznij od haczyka.

Pogrubienia wskazują terminy, które musisz znać w brzmieniu egzaminacyjnym —
jest ich mało, bo podświetlone wszystko znaczy podświetlone nic.
```

---

## 6. Integracja z pipeline

### 6.1 Warunek zero: renderer — **SPEŁNIONY 2026-08-26**

Aplikacja renderuje markdown w polu wyjaśnienia. Standard jest w mocy.

### 6.2 Warstwa „rozwiń" (opcjonalna, poza tym standardem)

Limit 200 słów dotyczy warstwy widocznej od razu. Docelowo pod wyjaśnieniem może być
rozwijana sekcja „Głębiej" (`explanation_deep`). Standard jest kompletny bez niej.

### 6.3 Zmiany w dokumentach pipeline'u

- **KARTA-AGENTA:** reguła „WYJAŚNIENIE zawsze jeden ciągły wiersz" **uchylona**.
  Entery i puste linie wewnątrz `WYJAŚNIENIE:` są teraz znaczące — `batch_parser.py`
  przepuszcza je 1:1 (potwierdzone testem round-trip).
- **Bramki:** do łańcucha dochodzi `narzedzia/audyt_wyjasnien.py` — po `audit_batch`,
  przed `validate`.
- Pozostałe reguły KARTY (dowody, cytaty, zakazy językowe, reguła zero, tasowanie)
  obowiązują **bez zmian**.

---

## 7. Pętle danych

### 7.1 Mapowanie przycisków na FSRS

| Poprawność | Ocena użytkownika | Ocena FSRS | Uwagi |
|---|---|---|---|
| ✔ | wiedziałem na pewno | Easy/Good | szybki czas → Easy |
| ✔ | trochę wiedziałem | Hard | |
| ✔ | nie wiedziałem | **Again** | trafiony strzał ≠ wiedza |
| ✘ | nie wiedziałem / trochę | Again | |
| ✘ | wiedziałem na pewno | Again + **hiperkorekcja** | błąd z wysoką pewnością zapamiętuje się najlepiej po korekcie |

### 7.2 Kolejka hiperkorekcji

Pytania z ostatniego wiersza trafiają do krótkiej sesji („Byłeś pewny — sprawdź się jeszcze
raz"), 5–10 pytań, serwowana z priorytetem. To najbardziej opłacalne powtórki w aplikacji.

### 7.3 Statystyka klikalności dystraktorów

Sekcja „Dlaczego nie pozostałe?" powinna obalać dystraktory **faktycznie klikane**
(próg ≥15% błędnych wyborów). Dystraktor martwy (<3%) to kandydat do wymiany.
Przegląd kwartalnie albo po ≥200 odpowiedziach na pytanie.

---

## 8. Kontrola jakości

### 8.1 Checklist audytora (człowiek lub agent)

1. Linia 1 = `**✅ Poprawna odpowiedź:**` + treść klucza zgodna z bazą (nie litera).
2. Mechanizm 2–4 zdania, łańcuch przyczynowo-skutkowy, wiąże trzon z decyzją.
3. Terminologia egzaminacyjna, składnia prosta, zero rozbiegówek.
4. Dystraktory: 1–3 pozycje, każda *kursywa* + zdanie o błędzie; pusta linia przed listą.
5. Zero liter opcji.
6. Bold w prozie ≤3; kursywa tylko na dystraktorach; zero nagłówków.
7. Blockquote tylko Pułapka/Haczyk; max po jednym; Haczyk ostatni; treści się nie dublują.
8. Tabela (jeśli jest): mylona para, ≤3 kolumny, ≤4 wiersze.
9. Długość 60–200 słów bez tabeli.
10. **Wszystkie twierdzenia mają pokrycie w materiale źródłowym** — wyjaśnienie nie
    wprowadza faktów spoza dowodu. (Tego bramka NIE sprawdza.)
11. Przy wariantach: werdykt i dystraktory zgodne z TYM wariantem.

### 8.2 Bramka automatyczna

```bash
python3 narzedzia/audyt_wyjasnien.py wyniki/chsNN-CALY-ROZDZIAL-final.txt
```

Sprawdza mechanicznie punkty 1, 4–9 checklisty plus emoji, cudzysłowy i strukturę bloków.
Wynik PASS/WARN/FAIL per pytanie, kod wyjścia 1 przy jakimkolwiek FAIL.
**Merytoryki nie ocenia** — punkty 2, 3, 10 zostają przy audycie przy źródle.

---

## 9. Migracja istniejącej bazy

### 9.1 Zasady bezpieczeństwa (nienegocjowalne)

1. **Bot przebudowuje, nie dopisuje.** Wolno: przeorganizować, sformatować, skrócić watę.
   Nie wolno: dodać ani jednego twierdzenia, którego nie ma w starym wyjaśnieniu,
   w treści pytania, w opcjach albo w linii `granica=` bloku PROJEKT.
2. Brak materiału na sekcję → sekcja **pominięta**, pytanie do kolejki `DO-UZUPELNIENIA`
   (uzupełnia fabryka przy źródle, nie bot migracyjny).
3. Stara wersja zostaje w `explanation_legacy` — rollback za darmo.
4. Batche po ~50; po każdym `audyt_wyjasnien.py`; audyt ludzki 10% diffów.
5. Pytania CEM bez wyjaśnienia nie wchodzą do migracji — to osobny strumień produkcji.

### 9.2 Prompt migracyjny

```
Przebudowujesz istniejące wyjaśnienia do nowego standardu formatowania.
NIE jesteś autorem treści merytorycznej.

WEJŚCIE: treść pytania, opcje, klucz, stare wyjaśnienie, blok PROJEKT (jeśli jest).

WYJŚCIE: wyjaśnienie dokładnie w szablonie z §1.

REGUŁY TWARDE:
1. ZAKAZ dodawania faktów. Każde twierdzenie musi mieć źródło w starym wyjaśnieniu,
   treści pytania, opcjach albo w linii `granica=` bloku PROJEKT. Wolno usuwać watę
   i przeformułowywać. Nie wolno uzupełniać wiedzą własną.
2. Sekcje bez pokrycia POMIŃ i dopisz linię: FLAGA: DO-UZUPELNIENIA [czego brakuje].
3. Zero liter opcji — dystraktory przywołuj treścią, kursywą.
4. Bold w prozie max 3. Zero nagłówków. Blockquote tylko Pułapka/Haczyk.
   Emoji tylko ✅ ⚠️ 💡. Zero prostych cudzysłowów — wyłącznie pary „…”.
5. Długość 60–200 słów bez tabeli. Tabela tylko dla mylonej pary, max 3×4,
   TYLKO z danych obecnych w starym tekście.
6. Jeśli stare wyjaśnienie jest sprzeczne z kluczem albo niezrozumiałe — NIE przebudowuj.
   Zwróć: FLAGA: KONFLIKT [opis].
7. Terminologię medyczną zachowuj w brzmieniu oryginału.

Zwracasz WYŁĄCZNIE gotowe wyjaśnienie (plus ewentualne linie FLAGA:), bez komentarzy.
```

### 9.3 Kolejność wdrożenia

1. ~~Renderer~~ ✔ 2026-08-26 → 2. ~~`audyt_wyjasnien.py`~~ ✔ → 3. aktualizacja kart agenta
(nowe batche od razu w standardzie — **chirurgia CHS-01…25 startuje w standardzie**) →
4. migracja starych wyjaśnień (protetyka 1039, pedodoncja 1060, endodoncja 644,
perio 383, śluzówka 232) → 5. legenda w aplikacji → 6. pętle danych → 7. warianty.

---

*Dokument jest samowystarczalny: agent, który dostaje tylko ten plik plus pytanie
z materiałem źródłowym, napisze wyjaśnienie zgodne ze standardem i zweryfikuje je
checklistą z §8.*
