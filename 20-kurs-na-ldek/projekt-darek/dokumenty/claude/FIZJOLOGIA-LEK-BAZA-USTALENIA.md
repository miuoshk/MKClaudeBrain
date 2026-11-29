# Fizjologia LEK (2. rok) — wsad pytań: ustalenia z Darkiem (2026-11-28)

## Zakres
Dysk: Fizjologia (LEK) `1rWxoN3kMJwWW00inN43Qk62qa-DCGAvf` — Zbiorcze (48), Egzaminy (21), Rozboje (2), Małe teorie (22 pliki, lata 2019–2026). Podfolder **Inne pomijamy**.
Źródła prawdy: **wyłącznie Konturek** „Fizjologia człowieka” (egzaminy, zbiorcze, rozboje) i **Jochem** „Skrypt do ćwiczeń” (małe teorie). Traczyk i Górski to podręczniki stomatologii — dla LEK ich nie używamy (Miłosz robi dwa osobne podręczniki: LEK i STO). Kopie lokalne: laptop Darka `Pobrane\fizjo-zrodla` (konektor Dysku obcina duże PDF-y). Konturek: strona książki = strona PDF − 20.

## Formaty
- **Zbiorcze** = wielokrotny P/F: pytanie + 5 podpunktów, punkt za każdy dobrze oceniony podpunkt (max 5). W bazie typ `true_false_multi` (aplikacja już to obsługuje: `scoreSelection`, wynik X/5; wyjaśnienia w `options[].explanation` + `explanation`).
- **Egzaminy, rozboje, małe teorie** = jednokrotny wybór A–E (`single_choice`, bloki UFO 3.0). Wszędzie 5 opcji.
- Ze zbiorczych dodatkowo **1 MCQ jednokrotnego wyboru na każde pytanie P/F** (do puli egzaminacyjnej), ID z sufiksem `-m1`.
- Małe teorie: wartości liczbowe wg norm/wytycznych oznaczane do przeglądu (zmieniają się co roku; aktualizacja po nowych wytycznych od Darka).

## Decyzje
- **Budujemy wszystko od nowa** pod nowymi ID `FIZLEK-k_<seria>-<rok>-<nr>-<n>`, `FIZLEK-e<rok>-<nr>-<n>`, `FIZLEK-r<rok>-<nr>-<n>`, `FIZLEK-m<rok>-<nr>-<n>` (numer ciągły w grupie). Powtórki = `question_occurrences`.
- **Stomatologii nie ruszamy.** PHYS-S1–S9, PHYS-SEM-S1–S9, PHYS-CX i podręcznik w przedmiocie `fizjologia` należą do stomy (Miłosz, `docs/fizjologia/STAN-FIZJOLOGIA.md` w repo). Żadnych wyłączeń ich pytań.
- **Osobne tematy LEK** w przedmiocie `fizjologia`, `tracks = {lekarski}`: FIZLEK-S1…S9 (pula egzamin: egzaminy, rozboje, MCQ ze zbiorczych), FIZLEK-SEM-S1…S9 (pula kolokwium: P/F), FIZLEK-CX (pula ćwiczenia: małe teorie). Seria → S: pobudliwość S1, krew S2, nerwowy S3, receptory S4, oddechowy S5, krwionośny S6, wydalniczy S7, pokarmowy S8, hormony S9. Po podręczniku LEK — przepięcie na rozdziały i tagi w wyjaśnieniach.
- **Nowe pytania wgrywane jako ukryte** (`is_active = false`). **Kafla `lek-fizjologia` nie ruszać** — ukryty w kodzie (`HIDDEN_CATALOG_SUBJECT_IDS`), ma pozostać niedostępny.
- Wyjaśnienia UFO 3.0 z odniesieniami do Konturka (rozdz./s.) albo Jochema; zero odwołań do baz studenckich, dopisków, „kolokwium”, „katedry”.
