# STAN — PER-01 · LDEW Periodontologia

Data: 2026-08-19. Pierwszy rozdział nowego przedmiotu (`ldew-periodontologia`).
**Status: ZAMKNIĘTY.** Recenzja Miłosza 30/30 (100%).

## Wynik

| pozycja | wartość |
|---|---|
| Temat | `PER-01` Podstawy anatomii i fizjologii przyzębia |
| Źródło | Górska R. (red.), *Periodontologia. Podręcznik dla studentów i do LDEK*, wyd. 3.1, rozdz. 1, s. 1–7 |
| Pytań | **30** |
| Klucze | a=6 b=6 c=6 d=6 e=6 (idealny rozkład) |
| Typy | T-UZUP 12 · T-ZEST 10 · T-OCEN 8 |
| Audyt | 0 błędów, 0 ostrzeżeń |
| `verify_source.py` | **53/53 cytatów, 100% pokrycia, 0 rozjazdów stron** |
| `coverage.py` | **7/7 podrozdziałów, materiał pokryty równomiernie** |
| Ślepa recenzja — solver (haiku) | 29/30; jedyna rozbieżność = pomyłka zapisu solvera |
| Ślepa recenzja — **Miłosz** | **30/30 (100%), wszystkie pewności 5, zero zastrzeżeń** |
| `batch_label` | `e_per_2026/1` |
| Rejestr | `claude/rejestr-periodontologia.json` — **30 wpisów** (nowy plik, przedmiot startuje od zera) |

Pliki: `claude/per01-CALY-ROZDZIAL-final.txt`, `claude/per01-CALY-ROZDZIAL-final.sql`,
`claude/per01-arkusz-slepy.txt`.

## Budżet pytań — jak wyszło 30

Materiał: 3 609 słów. Reguła ~110 słów na pytanie (WORKFLOW-LEAN R1) daje sufit ≈33.
Rozkład na podrozdziały (słowa → pytania):

| podrozdział | słów | pytań |
|---|---:|---:|
| wstęp / skład przyzębia | 112 | 1 |
| DZIĄSŁO | 711 | 6 |
| Nabłonek łączący | 479 | 5 |
| Tkanka łączna dziąsła | 270 | 2 |
| Przyczep nadzębodołowy | 113 | 1 |
| Wędzidełka | 192 | 2 |
| CEMENT | 398 | 3 |
| OZĘBNA | 513 | 4 |
| KOŚĆ WYROSTKA | 309 | 3 |
| Geroperiodontologia | 74 | 1 |
| Unaczynienie | 215 | 1 |
| Unerwienie | 91 | 1 |
| Układ chłonny | 132 | 1 |

## Trzy rzeczy rozstrzygnięte w tej turze

### 1. Konflikt reguł T-ZEST — ZAMKNIĘTY

Handover z 2026-08-14 zostawiał otwarty spór: `zest_builder.py` generował maski
0/5, 1/5 i 5/5, a `KARTA-TURY.md` wymaga „2, 3 albo 4 prawdziwe".
**Rozwiązanie: generator ma flagę `--masks`.** Nie trzeba wybierać między regułą
a narzędziem — wystarczy wymusić maski przy wywołaniu:

```bash
python3 bin/zest_builder.py 10 --seed 20260819 --keys b,c,e,e,a,e,a,e,a,d \
  --masks "2,5|1,2,4|3,4|1,5|2,3,4|1,3,5|1,2,4,5|2,4|1,2,3|3,4,5"
```

Efekt uboczny: ręczne podanie masek eliminuje też **kolizje masek prawdy**
(8 kolizji na 35 pytań przy ZAC-15) — wystarczy podać 10 różnych zestawów.
Ten wpis zastępuje punkt „do rozstrzygnięcia przez Miłosza" z poprzedniego handovera.

### 2. Bug `apply_plan.py` z ZAC-15 — NIE POWTÓRZYŁ SIĘ, ale skrypt zaszkodził inaczej

Kontrola przed i po (każde pytanie ma w `PROJEKT` dokładnie 5 linii literowych,
dokładnie jedna to `KLUCZ`, zgodna z polem `KLUCZ:`) przeszła **0 niezgodności**.
Bug z ZAC-15 wynikał z braku linii `X: KLUCZ` — profilaktyka działa.

**Ale `apply_plan.py` i tak został odrzucony.** Rozkład kluczy był już idealny
(6/6/6/6/6), bo klucze przypisano z `plan_batch.py` **przed** pisaniem, więc
skrypt nie miał czego naprawiać — przestawił opcje w 15 pytaniach bez zysku
i **rozsypał kolejność opcji liczbowych**:

```
przed:  A. 24 godzin  B. 3 dni  C. 5 dni  D. 7 dni  E. 21 dni
po:     A. 7 dni  B. 24 godzin  C. 3 dni  D. 5 dni  E. 21 dni
```

Wersja finalna to wersja **sprzed** `apply_plan.py`.

**Reguła na przyszłość:** jeśli klucze pochodzą z `plan_batch.py` i rozkład jest
już równy, `apply_plan.py` pomijamy — a jeśli go uruchamiamy, sprawdzamy pytania
z opcjami liczbowymi, bo skrypt nie wie, że one mają być rosnące.

### 3. `to_sql.py --id-prefix` — pułapka nazewnicza

`--id-prefix per-01` daje `per-01-01-001` (podwójny numer tematu).
**Poprawnie: `--id-prefix per`** → `per-01-001`. Pełne wywołanie dla LDEW:

```bash
python3 bin/to_sql.py wyniki/per01-CALY-ROZDZIAL-final.txt \
  --schema ldew --topic-id PER-01 --id-prefix per --id-width 3 \
  --batch-label 'e_per_2026/1' --preserve-markdown \
  --output wyniki/per01-CALY-ROZDZIAL-final.sql
```

`--schema ldew` istnieje i działa — kolumna `text`, `options` jako tablica JSONB,
`batch_label`, `ON CONFLICT`, `UPDATE question_count`, self-numbering ID. Nic nie
trzeba dopisywać pod nowy przedmiot.

## Ślepa recenzja — trzy rundy

Solver maszynowy: osobny subagent na **słabszym modelu** (haiku), dostęp wyłącznie
do arkusza ślepego i materiału źródłowego, jawny zakaz otwierania plików z kluczami
i dotykania `/root/.claude/skills/`. Zakaz uszanowany w obu przebiegach.

**Runda 1** (wersja po `apply_plan`): 29/30. Rozbieżność `PER01-027` — solver wybrał
najdłuższy dystraktor („przerostowi włókien oksytalanowych oplatających korzeń
**trójwymiarową siecią**…"). Diagnoza: długość pochodziła z opisowej waty, nie
z kryterium merytorycznego — dokładnie to, czego zakazuje `KARTA-TURY`. Watę
usunięto, długości opcji wyrównano. Powtórna recenzja tego pytania osobnym
solverem: **B, pewność 5**.

**Runda 2** (wersja finalna, pełne 30 pytań): 29/30 literalnie. Rozbieżność
`PER01-020` — solver **w uzasadnieniu** wypisał „1 PRAWDA, 2 PRAWDA, 3 FAŁSZ,
4 PRAWDA, 5 PRAWDA", co jest dokładnie opcją A (klucz), po czym zapisał w tabeli
„→ D". Zdiagnozowane jako **pomyłka transkrypcji solvera**, nie wada pytania.

**Runda 3 — recenzja Miłosza (człowiek): 30/30, 100%.** Wszystkie pewności 5,
zero zastrzeżeń typu DWIE / BRAK / NIEJASNE / SPRZECZNE.
Dwa potwierdzenia wprost:

- `PER01-020` → **a**, co domyka diagnozę z rundy 2: to była pomyłka zapisu
  solvera, pytanie jest w porządku.
- `PER01-027` → **b**, pewność 5, co potwierdza skuteczność wycięcia waty
  z dystraktora E.

Odpowiedzi: `wyniki/per01-odpowiedzi-milosz.txt`.

**Wniosek metodyczny:** obie rozbieżności maszynowe okazały się artefaktami
solvera, nie wadami pytań — ale każda z nich wymagała ręcznego rozstrzygnięcia
i jedna (`PER01-027`) doprowadziła do realnej poprawki. Bariera działa dokładnie
tak, jak zaprojektowano: słabszy model wyłapuje testwise cue, którego mocniejszy
by nie zauważył, bo naprawiłby pytanie sobie w głowie.

## Otwarte punkty (przeniesione, nadal nierozwiązane)

- **Historia ZAC-01–ZAC-10** (270 wpisów wg starszych handoverów) — nadal nie odnaleziona.
- **`narzedzia/bramka_progi.py`** — żyje tylko na MacBooku Miłosza, w sandboxie go nie ma.
  W tej turze pułapkę podzbiorów sprawdzono ręcznie (brak pytań progowych liczbowych
  poza `PER01-003` i `PER01-030`, gdzie opcje są rozłącznymi wartościami punktowymi).
  Warto wrzucić skrypt do Projektu.
- **`audit_batch.py check_absolutes` nie działa dla polskich znaków** — kwantyfikatory
  („wyłącznie", „każd…", „żadn…") sprawdzane ręcznie grepem. Poprawka musi trafić
  do skilla na koncie, pliki w sandboxie to read-only cache.
- **Poprawki do skilla `ldek-eksport`**: `--id-prefix` powinien albo odrzucać
  prefiks zawierający numer tematu, albo to dokumentować.

## Co dalej

`PER-02` Etiopatogeneza chorób przyzębia i okołowszczepowych — temat **core**
(12–20 pytań wg handovera przedmiotu). Potrzebny materiał: rozdział 2 Górskiej
w tym samym formacie (czysty tekst z lokalizatorami `[s.N]`).

Wzorzec krok po kroku: ten plik. Środowisko odtwarza się jak w
`claude/HANDOVER-NASTEPNE-OKNO.md`, z jedną zmianą — rejestr dla perio to
`claude/rejestr-periodontologia.json`, nie zachowawcza.
