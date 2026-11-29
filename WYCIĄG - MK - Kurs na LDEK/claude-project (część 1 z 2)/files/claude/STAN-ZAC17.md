# STAN ZAC-17 — Leczenie endodontyczne (Mariusz Lipski)

Data: 2026-08-13

## Status: KOMPLETNE — SQL DOSTARCZONY, registry.py add WYKONANY (182/182)

Cały rozdział 17 przerobiony na **182 pytania** (10 tur przez subagentów +
10 pytań dobitych na luki pokrycia), przepuszczony przez pełną bramkę
maszynową, ślepa recenzja potwierdzona, SQL wyeksportowany i dostarczony,
rejestr dopisany. Zamknięte w całości.

## Co zrobiono

1. **Przygotowanie źródła**: `materialy/zac17-raw.txt` (19 164 słowa, brak
   numeracji sekcji w oryginale) → `materialy/zac17.txt` z wstawionymi 90
   lokalizatorami (17.1–17.22, mocno podzielone w głąb, np. 17.12.1.1–
   17.12.2.2, 17.14.2.1–17.14.2.5). Zweryfikowano round-trip: zero zmian
   treści poza wstawieniem lokalizatorów i konwersją list `N.`→`N)` (85
   wystąpień, żeby parser nie mylił kroków procedury z nagłówkami sekcji).

2. **Produkcja**: 10 tur, każda przez osobnego subagenta, ID ZAC17-001 do
   ZAC17-172 (liczby pytań na turę: 18,20,20,15,19,16,19,21,14,10). Tura 8
   wymagała ponownego uruchomienia po zerwaniu połączenia w trakcie —
   zweryfikowano brak plików wyjściowych przed ponowieniem.

3. **Dobicie luk**: napisano ręcznie (nie delegowano) 10 pytań
   ZAC17-173–182 celujących w najpoważniejsze luki z `coverage.py`. Po
   drodze złamałem własną zasadę — 3 pytania T-ZEST (178, 180, 182) miały
   ręcznie wymyślone kombinacje opcji A–E zamiast dosłownego outputu
   `zest_builder.py`; naprawiono przepisując je 1:1 wg wygenerowanych
   kombinacji (co wymagało też zmiany klucza 182: a→d i przepisania treści
   stwierdzenia 5 w 180 z prawdy na fałsz). Poprawiono też cytaty `fałsz:`
   w PROJEKT — `verify_source.py` traktuje CAŁY tekst po `[lokalizator]`
   w danym segmencie jako cytat do sprawdzenia, więc dopisywanie
   uzasadnienia po cytacie w tej samej klauzuli psuje pokrycie; poprawka:
   sam cytat, uzasadnienie tylko w WYJAŚNIENIU.

4. **Scalenie finalne (182 pytania)** → pełna bramka:
   - `audit_batch.py`: 0 błędów twardych, tylko ostrzeżenia kontekstowe
   - `verify_source.py`: 314/314 potwierdzonych (100%)
   - `coverage.py`: 75/90 podrozdziałów (83%), **15 luk pozostałych,
     528 słów = 3% materiału** — świadomie zaakceptowane jako pominięte
     (patrz niżej), reszta to głównie nagłówki-kontenery bez własnej treści
     (0 słów) albo bardzo krótkie fragmenty (13–73 słów)
   - `apply_plan.py` na CAŁYM scalonym pliku (nie per-tura — lekcja z
     ZAC-14): wyrównano rozkład kluczy a=40/b=37/c=37/d=36/e=32 →
     a=37/b=37/c=36/d=36/e=36, przestawiono opcje w 101 pytaniach
   - re-weryfikacja po permutacji: audyt 0 błędów, verify 314/314, parser
     182/182 unikalnych ID — wszystko zielone

5. **Finalny plik**: `wyniki/zac17-CALY-ROZDZIAL-final.txt` (182 pytania,
   ZAC17-001–ZAC17-182, klucze zbalansowane).

## Świadomie pominięte luki (15, 528 słów, 3%)

Niepokryte lub niedoreprezentowane podrozdziały: 17.3.2.1 Przebieg leczenia
(126 sł.), 17.13 Maszynowe opracowanie kanałów (73 sł.), 17.2 Metody
leczenia (60 sł.), 17.14.2.4 Kwas cytrynowy (50 sł.), 17.12 Narzędzia —
nagłówek (46 sł.), 17.13.3 Rotacyjne narzędzia NiTi (41 sł.), 17.10.1
Metoda radiologiczna (33 sł.), 17.22 Znieczulenie — nagłówek (33 sł.),
17.14.2.5 Alkohol izopropylowy (28 sł.), 17.5 Leczenie interwencyjne
(25 sł.), 17.6.2 Morfologia systemu kanałowego (13 sł.), 17.8/17.12.1/
17.12.2/17.14.2 — nagłówki-kontenery bez własnej treści (0 sł., cała treść
w podsekcjach dzieci, które SĄ pokryte). Decyzja: nie dobijać kolejnym
batchem — malejące zwroty.

## Ślepa recenzja — JEDEN przebieg, potwierdzony

`robocze/zac17-recenzja1.txt`: 182/182 rozwiązanych, **175/182 (96%)
zgodności klucza**, 0 flag DWIE/BRAK/NIEJASNE/SPRZECZNE, prawie wszystkie
pewności=5. Wszystkie 7 rozbieżności zweryfikowane ręcznie wobec
`materialy/zac17.txt` — **każda okazała się błędem solvera, klucz był
poprawny w każdym przypadku**:

- ZAC17-042 (klucz e, solver b) — solver odrzucił prawdziwe stwierdzenie 2
  (mikrosilnik do trepanacji), potwierdzone w 17.7.1
- ZAC17-059 (klucz c, solver a) — solver błędnie zaliczył stwierdzenia 1/2
  jako prawdziwe wbrew 17.8.1 (miazgociąg "po ściance", nie środkiem;
  siedem rozmiarów, nie pięć)
- ZAC17-076 (klucz a, solver e) — solver pomylił wartość końcową rozmiaru
  pilnika H (45–35, nie 35–25), 17.11.3
- ZAC17-110 (klucz d, solver b) — solver pominął prawdziwe stwierdzenie 3
  (inaktywacja endotoksyn), 17.14.2.1
- ZAC17-113 (klucz b, solver c) — solver pominął prawdziwe stwierdzenie 2
  (działanie bakteriobójcze zbliżone do podchlorynu), 17.14.2.2
- ZAC17-143 (klucz a, solver d) — solver błędnie zaliczył stwierdzenie 3
  jako prawdziwe (miesza typ ćwieka pokrytego żywicą z sealerem
  glass-jonomerowym), 17.19
- ZAC17-171 (klucz a, solver b) — solver odwrócił kolejność kroków (opór
  przed obrotem, nie po), 17.22.2

Brak realnych wad treściowych — żadna poprawka merytoryczna nie była
potrzebna.

## Eksport SQL — DOSTARCZONY

`registry.py check` wobec 195 wpisów (same ZAC-14): brak kolizji.
`validate.py --topic-id ZAC-17`: 0 błędów, 1 kosmetyczne ostrzeżenie
(proste cudzysłowy, auto-normalizowane).

`to_sql.py --topic-id ZAC-17 --id-prefix zac-17 --schema ldew --batch-label
"e_zac_2026/caly-rozdzial" --output wyniki/zac17-CALY-ROZDZIAL-final.sql`.
Zweryfikowany programowo: 182 wiersze VALUES, 0 wystąpień DELETE/DROP/
TRUNCATE, kończy się `UPDATE topics SET question_count` + `COMMIT`,
`ON CONFLICT` nie nadpisuje `is_active`. ID mają format `zac-17-17-NNN`
(ta sama, potwierdzona wcześniej konwencja dublowania numeru tematu co
w ZAC-09/10/14 — nie błąd).

Plik dostarczony Miłoszowi: `wyniki/zac17-CALY-ROZDZIAL-final.sql`. **To
jedyny plik do importu tego rozdziału — nie importować plików per-tura
osobno.**

## registry.py add — WYKONANY (182/182, bez wyjątków)

`registry.py add wyniki/zac17-CALY-ROZDZIAL-final.txt --registry
rejestr/rejestr-zachowawcza.json` → dopisano **182/182 pytań** (w
przeciwieństwie do ZAC-14, gdzie 1 pytanie ominięto z powodu kolizji
odcisku opcji — tu żadnych kolizji). Rejestr zawiera teraz **377 wpisów**
(195 ZAC-14 + 182 ZAC-17). **Zaktualizowany rejestr zapisany w Projekcie**
jako `claude/rejestr-zachowawcza.json` — pierwszy raz w tej serii sesji,
żeby uniknąć powtórki problemu z brakującym rejestrem przy starcie kolejnej
sesji.

## Wciąż otwarty punkt — historia ZAC-01–ZAC-10

Rejestr w tej sesji (teraz w Projekcie) zawiera wyłącznie ZAC-14 i ZAC-17
(377 wpisów). Historyczny rejestr ZAC-01–ZAC-10 (270 wpisów wg wcześniejszego
handoveru) nadal nie został odnaleziony ani dołączony — flagowane po raz
kolejny. Jeśli się znajdzie, warto dociążyć nim rejestr i odpalić
`registry.py check` retroaktywnie wobec ZAC-14/ZAC-17.

## Pliki

- `materialy/zac17.txt` — przygotowane źródło z lokalizatorami
- `wyniki/zac17-CALY-ROZDZIAL-final.txt` — zbiorczy batch, 182 pytania,
  klucze zbalansowane, użyty do SQL
- `wyniki/zac17-CALY-ROZDZIAL-final.sql` — gotowy SQL, dostarczony Miłoszowi
- `wyniki/zac17-arkusz-slepy.txt` — arkusz użyty do ślepej recenzji
- `robocze/zac17-recenzja1.txt` — dosłowny wynik przebiegu ślepej recenzji
- `wyniki/zac17-tura{1..10}-final.txt`, `robocze/zac17-luki-batch01.txt` —
  pliki per-tura i dobitka luk, do wglądu/historii, NIE importować osobno
- `rejestr/rejestr-zachowawcza.json` (lokalnie) / `claude/rejestr-
  zachowawcza.json` (w Projekcie) — rejestr, 377 wpisów (ZAC-14 + ZAC-17)
