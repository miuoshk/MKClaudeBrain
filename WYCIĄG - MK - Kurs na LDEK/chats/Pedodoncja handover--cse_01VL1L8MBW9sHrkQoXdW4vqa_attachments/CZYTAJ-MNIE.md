# Zestaw startowy — fabryka pytań LDEW · ORTODONCJA
### spakowany 2026-08-22, po zamknięciu i wgraniu pedodoncji

## Jak z tego skorzystać

Otwórz **nowe okno czatu**, wrzuć ten folder jako kontekst i napisz:

> czytaj `00-START-ORTODONCJA/START-ORTODONCJA.md` i ruszamy z ortodoncją

Tyle. `START-ORTODONCJA.md` zawiera całą procedurę taśmy: dane przedmiotu, postawienie
środowiska, budżet, wzór polecenia dla agenta turowego, kontrole zbiorcze, ślepą recenzję,
eksport do SQL i import na produkcję.

Dorzuć rozdziały podręcznika jako czysty tekst (jeden plik na rozdział) — resztę
sesja główna wyliczy sama.

---

## Co jest w środku

| Plik | Do czego |
|---|---|
| **`START-ORTODONCJA.md`** | **Zacznij tutaj.** Cała procedura w jednym dokumencie. |
| `KARTA-AGENTA-ORT.md` | Karta agenta turowego, czytana przez każdego agenta jako krok 0. Sekcja „Specyfika ortodoncji" ostrzega przed normami cefalometrycznymi z tolerancją i klasyfikacjami z podklasami — to tutejszy odpowiednik progów wiekowych z pedodoncji. |
| `SETUP-FABRYKA.sh` | `bash SETUP-FABRYKA.sh` — odtwarza katalogi i symlinki do 12 skryptów fabryki. |
| `SEED-TEMATOW.sql` | Szablon seeda przedmiotu i tematów `ORT-01…`. Nazwy do podmiany. |
| `DIAGNOSTYKA-schematu.sql` | **Odpal przed generowaniem SQL.** Wypisuje kolumny `NOT NULL`, generowane i te z defaultem — z zapytaniem, które faktycznie rozstrzyga, co trzeba wypełnić. |
| `wgraj-przedmiot.sh` | Import na produkcję: sprawdza schemat i stan bazy przed, robi import, liczy kontrolę po. Nic nie kasuje. |
| `FormatPisaniaPytan-LDEW.md` | Mapa wszystkich przedmiotów LDEW, konwencje ID, szablon SQL. |
| `WZOR-handover-przedmiotu.md` | Handover endodoncji jako wzór struktury. |

### `narzedzia/`

| Skrypt | Do czego |
|---|---|
| `rozbroj_material.py` | **Wersja 2.** Neutralizuje buga „nagłówek udaje numer strony", drukuje sufit gęstości. Wersja 1 kosztowała kiedyś 34 fałszywe rozjazdy stron. |
| `podzial.py` | Budżet i podział rozdziałów. Wypisuje N na rozdział, części po zakresach stron, ID i nazwy plików. `python3 narzedzia/podzial.py ort 0.63 32` |
| `scal_czesci.py` | Scala części rozdziału dzielonego, pilnując separatora `---` na szwie. |
| `kontrola_zbiorcza.py` | Kontrole, których **nie robi żadna bramka fabryki** — brakujące linie `X: KLUCZ`, kwantyfikatory z polskimi znakami, serie kluczy na szwie. |
| `rozbij_sql.py` | Przepisuje SQL na **ID deterministyczne** (idempotentność) i tnie na kawałki mieszczące się w edytorze Supabase. |
| `weryfikuj_sql.py` | Porównuje wygenerowany SQL z plikami fabryki znak w znak i puszcza go przez prawdziwy parser Postgresa. |

### `lekcje/`

| Plik | Do czego |
|---|---|
| `RAPORT-PORANNY-PED01-19.md` | Pełny raport z pedodoncji: 1060 pytań, bilans per rozdział, **10 potwierdzonych bugów skryptów**, 30+ anomalii podręcznika, stan schematu bazy po imporcie. Najgęstsze źródło wiedzy operacyjnej, jakie ma fabryka. |
| `HANDOVER-STAN-PROJEKTU.md` | Stan całego projektu sprzed pedodoncji — perio, śluzówka, endodoncja. |

---

## Pięć rzeczy, które wyszły w pedodoncji i oszczędzą Ci czasu

**1. Projekt claude.ai bywa pełny — nie licz na niego.** Limit 2 mln tokenów. Cała taśma
pedodoncji poszła bez ani jednego `project_write`; agenci zapisywali WIP na dysk, sesja
główna robiła backup na dysk Miłosza po każdej fali. Było szybciej i nic nie przepadło.

**2. Solver haiku urywa lekturę powyżej ~10 tys. słów.** Trzy rozdziały pedodoncji spadły
pod próg 90%, jeden do 54% — a rozjemcy przy źródle orzekli potem 102 × KLUCZ OK i **zero**
błędnych kluczy. Batch był czysty, mylił się solver. Dziel materiał solverom tak samo
jak agentom piszącym, albo wymagaj lokalizatora `[s.NNN]` przy każdej odpowiedzi.

**3. `to_sql.py` produkuje wsad, który NIE jest idempotentny**, mimo `ON CONFLICT DO UPDATE`.
ID liczone jako `MAX+ROW_NUMBER()` przy drugim uruchomieniu dają duplikaty.
`rozbij_sql.py` to naprawia.

**4. `reserve_bucket` i `content_hash` są kolumnami GENEROWANYMI.** Stara dokumentacja
każe wypełniać `reserve_bucket` podzapytaniem — to już nieprawda i kończy się twardym
błędem. Kolumna generowana wygląda w `information_schema` identycznie jak zwykła
`NOT NULL` bez defaultu; rozróżnia je dopiero `is_generated`.

**5. Edytor SQL Supabase ma limit rozmiaru zapytania.** Komplet 1060 pytań (1,4 MB) odbił
się z „Query is too large". Rozwiązanie: `psql -f` albo kawałki po ≤50 KB — oba warianty
generuje `rozbij_sql.py`.

---

## Stan banku na dziś

| Przedmiot | Tematy | Pytań | Walidacja człowieka |
|---|---|---:|---|
| Periodontologia | PER-01…16 | 383 | 99,7% |
| Choroby błony śluzowej | SLU-01…14 | 232 | 100% |
| Endodoncja | END-01…24 | 644 | czeka |
| Stomatologia dziecięca | PED-01…19 | **1060** | czeka |
| Zachowawcza (starsze) | ZAC-10, 15, 16, 17 | — | — |

**Razem 2319 pytań.**
