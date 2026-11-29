# STAN ZAC-15 — Choroby miazgi zęba (Bolesława Arabska-Przedpełska)

Data: 2026-08-14

## Status: KOMPLETNE — SQL DOSTARCZONY, registry.py add WYKONANY (112/112)

Cały rozdział 15 przerobiony na **112 pytań** (6 tur przez subagentów + 10 pytań
dobijających luki pokrycia), przepuszczony przez pełną bramkę maszynową,
ślepa recenzja **112/112 (100%) zgodności**, SQL wyeksportowany i dostarczony,
rejestr dopisany. Zamknięte w całości.

## ⚠️ Kontekst: poprzednia sesja przepadła w całości

Sandbox jest ulotny i został zwolniony. Wszystkie 103 pytania z poprzedniego
podejścia **przepadły bezpowrotnie** — nie było ich ani w Projekcie, ani na
Dysku. Odtworzone dało się:

- **źródło** — `15_Choroby_miazgi_zeba_CZYSTY_TEKST.txt` z Google Drive
  (id `1RGwQSNOZD_9rHCTP-k8HbPIhCvJKtJu8`, 94 962 bajty, 11 265 słów), bajt
  w bajt ten sam plik co poprzedni `zac15-raw.txt`;
- **rejestr** — `claude/rejestr-zachowawcza.json` z Projektu (377 wpisów).

Cała produkcja pytań zrobiona **od zera**. Numeracja i podział na tury są inne
niż w poprzednim podejściu (112 zamiast 103 pytań).

**Lekcja wdrożona:** każdy trwały artefakt ląduje w Projekcie natychmiast po
powstaniu, nie na koniec sesji.

## Co zrobiono

1. **Przygotowanie źródła**: `materialy/zac15-raw.txt` → `materialy/zac15.txt`
   z **60 lokalizatorami** (22 nagłówki oryginalne + 38 syntetycznych
   podsekcji, głębokość max 4). 28 zamian `N.` → `N)`. `prep_source.py`
   zielony. **Round-trip zweryfikowany dwukrotnie i niezależnie** (subagent
   + sesja główna): po odwróceniu wstawek plik jest **bajt w bajt identyczny**
   z oryginałem.

2. **Produkcja — 6 tur równolegle**, każda przez osobnego subagenta:

   | Tura | Zakres sekcji | Linie | ID | Pytań | audit | verify |
   |---|---|---|---|---|---|---|
   | 1 | 15.1.–15.3.2. | 1–100 | 001–016 | 16 | 0 błędów, 0 ostrz. | 34/34 |
   | 2 | 15.3.3.–15.4.2.2. | 101–200 | 017–033 | 17 | 0 błędów, 2 ostrz. | 25/25 |
   | 3 | 15.4.2.3.–15.6.1.3. | 201–280 | 034–050 | 17 | 0 błędów, 0 ostrz. | 28/28 |
   | 4 | 15.6.1.4.–15.7.1. | 281–413 | 051–066 | 16 | 0 błędów, 0 ostrz. | 29/29 |
   | 5 | 15.7.2.–15.8.2.1. | 414–602 | 067–084 | 18 | 0 błędów, 1 ostrz. | 32/32 |
   | 6 | 15.8.2.2.–15.9.2. | 603–koniec | 085–102 | 18 | 0 błędów, 0 ostrz. | 33/33 |

   Każda tura trzymała się planu `plan_batch.py` co do typu i klucza,
   kombinacje T-ZEST kopiowane dosłownie z `zest_builder.py`.
   `apply_plan.py` per-tura **nie był uruchamiany** (lekcja z ZAC-14/17).

3. **Dobicie luk pokrycia**: pierwsze `coverage.py` na scalonych 102 pytaniach
   dało 43/60 podrozdziałów i **883 słowa (8%) bez pokrycia**. Mini-batch
   10 pytań (**ZAC15-103–112**) na 8 realnych luk: 15.2.2.2 (×2), 15.8.2.1
   (×2), 15.3., 15.3.3., 15.4., 15.4.1., 15.4.2., 15.6.2. (po 1).
   Po dobiciu: **50/60 podrozdziałów, luki 61 słów = 1%**.

4. **Bramka całorozdziałowa (112 pytań)**:
   - `batch_parser.parse_txt`: 112 pytań, 112 unikalnych ID, **0 ostrzeżeń**
   - `audit_batch.py`: **0 błędów twardych**, 4 ostrzeżenia kontekstowe
   - `verify_source.py`: **203/203 cytatów potwierdzonych (100%)**
   - `coverage.py`: 50/60, 1% materiału poza pokryciem
   - `apply_plan.py --seed ZAC15-keys` na **CAŁYM** scalonym pliku:
     a=26 b=24 c=22 d=20 e=20 → **a=23 b=23 c=22 d=22 e=22**, przestawiono
     opcje w 62 pytaniach
   - re-weryfikacja po permutacji: wszystko zielone

5. **Finalny plik**: `wyniki/zac15-CALY-ROZDZIAL-final.txt` (112 pytań,
   T-UZUP 44 / T-ZEST 35 / T-OCEN 33; poziomy: trudne 86, średnie 14,
   bardzo trudne 12).

## Ślepa recenzja — JEDEN przebieg, 100% zgodności

`robocze/zac15-recenzja1.txt`: **112/112 rozwiązanych, 112/112 (100%)
zgodności klucza**, **0 flag** DWIE/BRAK/NIEJASNE/SPRZECZNE, **0 rozbieżności
do rozstrzygania ręcznego**. Jedyne wahanie solvera: **ZAC15-088** z pewnością
4 (pozostałe 111 z pewnością 5) — i tam też trafił w klucz.

To najlepszy wynik w serii: ZAC-17 miał 96% (7 rozbieżności, wszystkie
okazały się błędami solvera), ZAC-15 ma 100% bez ani jednej.

**Uczciwa uwaga:** 100% zgodności potwierdza, że pytania są rozwiązywalne
z materiału i mają jedną obronną odpowiedź — ale nie mówi nic o tym, czy
dobrze dyskryminują na prawdziwych zdających. Solver ma cały materiał przed
oczami; student nie ma. Rozkład poziomów (86 trudnych) i konstrukcja
dystraktorów zweryfikują się dopiero na statystykach z platformy.

## 🐛 ZŁAPANY BUG INTEGRALNOŚCI — `apply_plan.py` + niekompletny PROJEKT

Najważniejsza rzecz do zapamiętania z tej sesji.

**Objaw:** po pierwszym przebiegu `apply_plan.py` audyt pokazał 7 nowych
ostrzeżeń „PROJEKT: brak wpisu dla X", których wcześniej nie było.

**Przyczyna:** `apply_plan.rewrite()` przestawia treści opcji ZAWSZE, ale
etykiety w bloku `PROJEKT:` przenosi **tylko pod warunkiem `len(design) == 5`**
(linia 118). 15 pytań (ZAC15-003…016 z tury 1 oraz ZAC15-105 z dobitki) nie
miało linii `X: KLUCZ` w bloku PROJEKT. Efekt: opcje zostały przestawione,
a opisy `mutacja= | kotwica= | granica=` **zostały przy starych literach** →
cała dokumentacja dystraktorów rozjechała się z treścią.

**Żadna bramka nie łapie tego jako błędu twardego** — tylko ostrzeżenie
o brakującym wpisie, i to dopiero jeśli brakująca litera przestała być
kluczem. Gdyby permutacja zostawiła klucz na tej samej literze, rozjazd
byłby całkowicie niewidoczny.

**Naprawa:** wycofano plik po permutacji, dopisano brakujące `X: KLUCZ`
we wszystkich 15 blokach PRZED permutacją (kopia:
`robocze/zac15-tmp2-przed-naprawa-PROJEKT.txt`), `apply_plan.py` uruchomiony
ponownie od nowa. Po naprawie sprawdzono programowo wszystkie 112 bloków:
każdy ma dokładnie 5 linii literowych w PROJEKT, dokładnie jedna to `KLUCZ`
i zgadza się z `KLUCZ:`; dla T-ZEST `prawda:` zgadza się z zestawem numerów
w opcji-kluczu. **0 problemów.**

**Kontrola retroaktywna:** `claude/zac10-CALY-ROZDZIAL-final.txt` sprawdzony
— **czysty**, wszystkie bloki mają komplet 5 linii. **ZAC-14 i ZAC-17 nie
dały się sprawdzić** — ich pliki finalne nie trafiły do Projektu, a tamte
sandboxy już nie istnieją. Jeśli Miłosz ma je lokalnie, warto przepuścić.

**Do wdrożenia (wybierz jedno):**
- w `audit_batch.py` uczynić brak którejkolwiek z 5 linii literowych w PROJEKT
  **błędem twardym**, albo
- w `apply_plan.py` zamienić cichy `if len(design) == 5` na twardy błąd,
- i w KARCIE TURY dopisać wprost: **linia `X: KLUCZ` jest obowiązkowa**.

## 🐛 Drugi bug — `audit_batch.py check_absolutes` (zgłoszony przez 4 subagentów niezależnie)

Wzorzec `r"\b(?:zawsze|nigdy|wyłącznie|jedynie|każd\w+|żadn\w+|wszystk\w+)\b"`
jest szukany w tekście przepuszczonym przez `normalize()`, które **zdejmuje
polskie znaki diakrytyczne**, ale sam wzorzec diakrytyki zachowuje. Realnie
działają wyłącznie `zawsze`, `nigdy`, `jedynie`, `wszystk`. Martwe są
**`wyłącznie`, `każd…`, `żadn…`**.

Skutki: (a) opcja z samotnym „wyłącznie" nigdy nie zapali ostrzeżenia,
(b) para „wszystkie wymienione" / „żadne z wymienionych" z `zest_builder.py`
liczy się jako JEDNO trafienie, więc generuje fałszywe ostrzeżenie
„kwantyfikator tylko w jednej opcji" (dokładnie te w ZAC15-021, 023, 077).

Poprawka: `re.search(normalize(pattern), normalize(t))`, jak w `check_banned`.
**Skryptu nie ruszano** — read-only cache, poprawka musi trafić do skilla
na koncie użytkownika.

## Ostrzeżenia audytu — ocena

4 ostrzeżenia, wszystkie kontekstowe, żadne nie blokowało wydania:

- **8 powtórzonych masek prawdy między pytaniami T-ZEST** — nieuchronne przy
  6 turach z niezależnymi seedami: żaden subagent nie widzi masek pozostałych.
  Przy 35 pytaniach T-ZEST statystycznie oczekiwane. **Na przyszłość: jeden
  globalny `zest_builder.py` na cały rozdział, rozdzielany między tury.**
- **ZAC15-021, 023, 077** — artefakt buga `check_absolutes` (patrz wyżej).
  Nie jest to realny cue.

## Świadomie pominięte luki (10 sekcji, 61 słów, 1%)

8 z nich to **nagłówki-kontenery bez własnej treści** (0 słów): 15.2, 15.2.1,
15.2.2, 15.3.4, 15.5, 15.6.1, 15.8.2, 15.9 — cała treść w podsekcjach, które
SĄ pokryte. Pozostałe dwie: **15.8** (34 sł., akapit zapowiadający, treść
powtórzona w 15.7.4 i 15.8.1) i **15.8.3** (27 sł., wstęp o rozpadzie gnilnym,
obie tezy przerobione w ZAC15-088). Decyzja: nie dobijać.

## Eksport SQL — DOSTARCZONY

`registry.py check` wobec 377 wpisów: brak kolizji.
`validate.py --topic-id ZAC-15`: 0 błędów, batch technicznie gotowy.

`to_sql.py --topic-id ZAC-15 --id-prefix zac-15 --schema ldew --batch-label
"e_zac_2026/caly-rozdzial" --output wyniki/zac15-CALY-ROZDZIAL-final.sql`

Zweryfikowany programowo: **112 wierszy VALUES** (ord 1…112 ciągłe), klucze
w SQL a=23 b=23 c=22 d=22 e=22 (zgodne z plikiem TXT), **0 wystąpień
DELETE/DROP/TRUNCATE**, jedno `BEGIN;` i jedno `COMMIT;`, `ON CONFLICT (id)
DO UPDATE` nie dotyka `is_active` (słowo nie występuje w pliku), kończy się
`UPDATE public.topics SET question_count`. ID w formacie `zac-15-15-NNN`
(self-numbering z `MAX(...)+ROW_NUMBER()`, ta sama potwierdzona konwencja
co w ZAC-09/10/14/17 — nie błąd).

Plik dostarczony Miłoszowi. **To jedyny plik do importu tego rozdziału — nie
importować plików per-tura osobno.**

## registry.py add — WYKONANY (112/112, bez wyjątków)

Rejestr zawiera teraz **489 wpisów** (195 ZAC-14 + 182 ZAC-17 + 112 ZAC-15),
zero kolizji odcisków. **Zaktualizowany rejestr zapisany w Projekcie** jako
`claude/rejestr-zachowawcza.json`.

## Otwarte punkty

- **`narzedzia/bramka_progi.py` nie istnieje w sandboxie** — to skrypt
  z lokalnej maszyny Miłosza. Pułapkę „dystraktor jest podzbiorem klucza"
  wszystkie tury sprawdzały ręcznie. Warto wrzucić do Projektu albo do skilla.
- **Konflikt reguł T-ZEST**: `KARTA-TURY.md` i `styl-cem.md` wymagają 2–4
  prawdziwych stwierdzeń, `zest_builder.py` generuje też maski 0/5, 1/5 i 5/5,
  a `dystraktory.md` skrajności dopuszcza. Trzy tury napotkały to niezależnie
  i poszły za generatorem. **Do rozstrzygnięcia przez Miłosza.**
- **Historia ZAC-01–ZAC-10 (270 wpisów) nadal nie odnaleziona.**

## Pliki

W Projekcie (przetrwają reset sandboxa):
- `claude/zac15-ZRODLO-z-lokalizatorami.txt` — źródło, 60 lokalizatorów
- `claude/zac15-CALY-ROZDZIAL-final.txt` — **112 pytań, plik produkcyjny**
- `claude/zac15-CALY-ROZDZIAL-final.sql` — **gotowy SQL, dostarczony**
- `claude/zac15-arkusz-slepy.txt` — arkusz użyty do recenzji
- `claude/rejestr-zachowawcza.json` — rejestr, **489 wpisów**

W sandboxie `/root/fabryka-ldek/` (ulotne):
- `materialy/zac15-raw.txt`, `materialy/zac15.txt`
- `wyniki/zac15-tura{1..6}-final.txt`, `robocze/zac15-luki-batch01.txt` —
  historia, **NIE importować osobno**
- `robocze/zac15-recenzja1.txt` — dosłowny wynik ślepej recenzji
- `robocze/zac15-mapa-sekcji.txt` — mapa 60 sekcji z liczbą słów
