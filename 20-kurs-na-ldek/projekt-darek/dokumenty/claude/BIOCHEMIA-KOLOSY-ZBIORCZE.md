# Biochemia LEK — kolokwia zbiorcze (ustalenia z Darkiem, 2026-11-26; stan 2026-11-27)

## Źródło
Dysk: Zenit Labs › … › Biochemia (LEK) › **Zbiorcze** (`1LjvPC2VH4ESSwsHjoap5sSl0QUwZMv_s`), 48 plików `BIOCHEMLEK-k_<seria>-<rok>-<nr>`.
- Serie: `k_bialka`, `k_lipidy`, `k_weglowodany` (nazwa umowna — w praktyce szerszy materiał: enzymy, oddychanie, Krebs, węglowodany itd.), `k_witaminy`.
- Rok = rok sesji (2026 = rok akad. 2025/2026; obecny sezon w nomenklaturze = 2027 zima).
- `STARE` = starsze bazy skumulowane w jeden plik (rok nieznany, dużo śmieci). Brak witamin 2022 — OK.
- `k_stechiometria-2026.pdf` to NIE baza, tylko arkusz zadań z seminarium „Obliczenia biochemiczne” → materiał do autorskich pytań obliczeniowych.
- Sekcje „układane przez studentów” pomijamy (kolos 1: 16 grup, kolos 2: 223 pozycje w STARE).
- Seria `k_bialka` = dawny kolos z białek łącznie z metabolizmem; w 2027 budowa białek (BCH-02, 03) → kolos 1, metabolizm (BCH-04, 16, 17, 18…) → kolosy 3–4 (nowe pytania z tej części jeszcze nie napisane; 119 pytań z bazy ma już wystąpienia).

## Zakres kolokwiów 2027 (program katedry, semestr zimowy 2026/27)
- **Kolos 1** (pon. 30.11.2026): BCH-01, 02, 03, 05, 07, 08, 09, 10, 11.
- **Kolos 2**: lipidy (BCH-12, 13, 14) + błony, transport, sygnalizacja (BCH-15). Data nieznana.
- **Kolosy 3 i 4** (semestr letni): metabolizm białek/aminokwasów, witaminy i reszta.
- Na kolosie 2 regularnie padają pytania kliniczne o udar (TK głowy, profilaktyka) — poza podręcznikiem.

## Architektura (wdrożona)
- Pytania z kolosów w przedmiocie `biochemia`, tematy BCH-xx wg treści; `tracks = {lekarski}`; zasilają główną bazę.
- `question_occurrences(question_id, batch_label, series, kind, year, position)` — rejestr wystąpień; duplikaty z bazą (także z bazy egzaminacyjnej) tylko jako wystąpienie — i są w kaflu kolosa.
- `kolos_scopes`: `biochemia-lek-k1-2027` (BCH-01…11, serie k_weglowodany, k_bialka, aSTECH1, 2026-11-30, `restricted_series = {BIOCHEMLEK-k_bialka}`) i `biochemia-lek-k2-2027` (BCH-12…15, seria k_lipidy, bez daty).
- **Reguła kafla (PR #283, 2026-11-27):** pytanie należy do kolosa, gdy ma wystąpienie w serii zakresu — w dowolnym rozdziale przedmiotu (także ukrytym na kierunku). Serie z `restricted_series` liczą się tylko w `topic_ids`. Baner w rozdziale podręcznika tylko dla rozdziałów zakresu. Stan: kolos 1 — 828 pytań (12 spoza rozdziałów zakresu), kolos 2 — 383 (26 spoza).
- PR #281 (tryb kolosa) i #283 (wszystkie pytania z kolokwium) zmergowane 2026-11-27, deploy prod OK. Migracje: `kolos_question_occurrences`, `kolos_restricted_series` (obie na prod, z rollbackami i w `sql-smoke`).
- Karta „Doczytaj w podręczniku”: `question_concepts` (primary 0.8 / transfer 0.3, source manual) → `chapter_sections.concept_ids`. Nie przez `chapter_sections.question_ids` (nadpisywane przy imporcie).
- Widoczność rozdziałów w zwykłej bazie: topics.tracks — dla lekarskiego niewidoczne BCH-04, 06, 16, 17, 18 (tylko stomatologia) i BCH-19–22 („lekarski-lato”). Darek 2026-11-27: na razie zostawiamy tak, jak jest (kafel kolosa i tak pokazuje pytania z kolokwium z tych rozdziałów).

## ID
- `questions.id` = `BIOCHEMLEK-k_<seria>-<rok>-<nr>-<numer>`, numer ciągły w serii 2022 → 2026, `STARE` na końcu. Stan: k_bialka do 552; k_weglowodany do 658; k_lipidy do 394.
- Autorskie obliczeniowe: `BIOCHEMLEK-aSTECH1-<n>` (50).

## Stan (2026-11-27)
- Kolos 1: 628 nowych pytań (UFO v3), 828 w kaflu; 79 sporów klucza opisanych w wyjaśnieniach; 627/628 z kartą podręcznika. Raport: `claude/BIOCHEMIA-KOLOS1-RAPORT.md`.
- Kolos 2: 305 nowych pytań (UFO v3), 383 w kaflu, 566 wystąpień; ślepa recenzja + korekta 32 zgłoszeń; 297/305 z kartą podręcznika; sumy kontrolne 0 rozbieżności. Raport: `claude/BIOCHEMIA-KOLOS2-RAPORT.md`.
- Pipeline (kolos 2): parsery Drive → klastrowanie (rapidfuzz) → ID → pisarze (KARTA-UFO-KOLOSY + zasady od kolosa 2) → bramki → ślepa recenzja → korektor (KARTA-KOREKTOR) → SQL → loadery → checksumy → wystąpienia (w tym grupy scalone przez pisarzy) → pojęcia podręcznika.

## Otwarte
- Przypisania do Harpera/Lippincotta/Bańkowskiego z wiedzy ogólnej — do weryfikacji z książkami.
- Kolos 1: część wystąpień grup scalonych przez pisarzy może brakować (w kolosie 2 dopisane).
- Kolos 2: data egzaminu do wpisania w `kolos_scopes.exam_date`.
- Następnie: kolosy 3–4 (semestr letni), w tym nowe pytania z części metabolicznej `k_bialka` i `k_witaminy`.

## Zgody
- Darek (2026-11-26): samodzielne wgrywanie po pełnym audycie, PR z trybem kolosa. 2026-11-27: spory klucza z opisem niejasności i źródeł; merge PR; odnośniki do podręcznika; kolos 2 (lipidy) wg tych samych ustaleń; wszystkie pytania z kolokwium w kaflu (PR #283, scalić od razu).
