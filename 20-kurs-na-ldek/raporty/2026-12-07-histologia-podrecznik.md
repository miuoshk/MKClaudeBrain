# Histologia: Nasz Podręcznik, hasła i ryciny (07–11.12.2026)

Zlecenie: Miłosz, noc 07.12 (pełna zgoda na działanie, merge i publikację). Wykonanie: Claude Code, workflow agentów. PR [#395](https://github.com/miuoshk/KursNaLDEK/pull/395).

## Wynik
- 22 rozdziały HIST-01…22, 248 sekcji, ok. 190 tys. słów, 4 części (Metody i cytologia; Tkanki; Histologia narządowa; Rozwój zęba i embriologia).
- 263 ryciny: 220 wycinków z Junqueiry i Zabela (`quote`) + 43 własne schematy zsvg; wszystkie użyte i opublikowane.
- 1850 haseł `hist-` (z 1852; 2 szkice niewpięte w HIST-09), 2267 kart; każde z 1157 aktywnych pytań ma hasło główne; jeden dom na hasło.
- Prod: hasła i karty published, ryciny published, 22 bloki `study_blocks`, rozdziały: 14 published (HIST-05, 09–15, 17–22; solver 0,9–1,0), 8 draft (HIST-01–04, 06–08, 16).

## Przebieg
1. Rozdziały z książek (Junqueira wiodący, Zabel główny dla HIST-14/15/21), zbieżność 8-gramów z książkami ≤ 0,47%.
2. Komisja I: 2 recenzentów + recenzja krzyżowa, 22/22 zaliczone.
3. Fabryka haseł: pisanie (238 grup), niezależna weryfikacja, audyt pokrycia, zatwierdzenie z wpięciem `hasla=`.
4. Komisja II (hasła + rozdziały): 2 recenzentów, krzyżowa, poprawki, walidacja; 22/22 zaliczone. Workflow przerywany limitem konta, pauzą i restartem komputera, wznawiany z journala bez utraty pracy (ok. 500 agentów, ok. 49 mln tokenów subagentów w ostatnim przebiegu).
5. Faza 3 (komisja koherencji przedmiotu) pominięta decyzją Miłosza 10.12.

## Wydanie: problemy i poprawki
- Vercel: funkcja `arkusze/[studySessionId]/wynik` miała 271 MB (limit 250). Przyczyna: czytniki z dynamiczną ścieżką `process.cwd()/content` wciągają cały `content/`. Poprawka: `outputFileTracingExcludes` dla md, jsonl, bitmap i skryptów w `content/` (największa trasa ok. 75 MB). Dotyczy wszystkich przedmiotów.
- Brak `study_blocks` dla histologii (FK kart i rozdziałów): migracja 22 bloków (zgoda Miłosza).
- 30 bloków `::roznicowanie` z nazwami pojęć zamiast slugów haseł: 26 poprawionych, 4 zamienione na tabele (brak dwóch haseł z relacją `roznicuj`).
- `hasla:publish` gubił hasła przy > 1000 wierszy (stronicowanie bez `order`): 430 z 1850; poprawione w `scripts/hasla/publish-entries.ts` (dotyczy dużych przedmiotów).
- G-SOLVER: pytania kontrolne HIST-02, 03, 16 i część HIST-05 były w bazie przypisane do złych tematów (np. embriologia w Cytoplazmie). Miłosz wybrał przepięcie: 89 pytań przeniesionych do tematów docelowych z wpisem w `question_edits` (`hist-przypisanie-2026-12-11`). Po przepięciu HIST-05 solver 1,0.
- Pozostałe 8 rozdziałów ma 0–2 pytania niecytowane w treści, więc G-SOLVER nie dotyczy. Kontrola rozszerzona (ten sam prompt solvera, wszystkie aktywne pytania tematu): HIST-01, 02, 03, 04, 06, 07, 08 = 1,0; HIST-16 = 0,966. Miłosz wybrał zmianę bramki: przy „nie dotyczy” decyduje kontrola rozszerzona (`--rozszerzony`, ≥ 0,85); 8 rozdziałów opublikowanych 11.12, PR [#396](https://github.com/miuoshk/KursNaLDEK/pull/396). Na prod 22/22 published. Wyniki: `~/fabryka-ldek-praca/hist-podr/solver-rozszerzony/`.

## Otwarte
- Komisja koherencji całego przedmiotu (spójność między rozdziałami, duplikaty pojęć).
- Numeracja stron Zabela w znacznikach `[Z s.N]` (część raportów: strona PDF − 3).
- Testy ekranowe „Przegląd ekranów” (a11y atlasu, e2e przedmiot-v2) czerwone także na `main`, niezależne od tej zmiany.
