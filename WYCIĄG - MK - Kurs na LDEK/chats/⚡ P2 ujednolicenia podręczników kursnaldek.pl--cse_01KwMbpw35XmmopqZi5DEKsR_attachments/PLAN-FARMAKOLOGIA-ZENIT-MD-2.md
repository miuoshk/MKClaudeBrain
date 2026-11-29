# Farmakologia → ZENIT-MD v2: plan

Stan na 25.11.2026. W treści farmakologii nic jeszcze nie zmieniono.

## Punkt wyjścia

- 18 notatek v1 (`content/farmakologia/notatki/W01a…L06`, `notes.kind='note'`), ok. 290 tys. słów. Źródło: Olszanecki i wsp., Farmakologia, PZWL 2023. Notatki nie mają `topic_id`.
- 19 tematów FARM-01…19, 2723 aktywne pytania. Żadne pytanie nie ma drogi do § (nie ma sekcji ani haseł).
- Pojęcia: tylko 1319 z bootstrapu (podtematy), 0 haseł atlasu (`source='entry'`).
- Atlas leków: 1488 leków (`atlas.json`, `:lek[...]`), mapa ciała, 1388 fiszek (`farma_import_apply`).
- Czytnik pokazuje już notatki farmakologii jako rozdziały (`loadNoteChapters`).

## Mapowanie notatka → temat (rozdział)

| Temat | Notatka | Uwagi |
|---|---|---|
| FARM-01 | W01a + W01b | 37 tys. słów, 29 H2 → scalić do ≤ 12 sekcji z H3 |
| FARM-02 | W02 | |
| FARM-03 | W03 | |
| FARM-04 | W04 | |
| FARM-05 | W05 | |
| FARM-06 | W06 | |
| FARM-07 | W07 | |
| FARM-08 | W08 | leki nasenne są tutaj, choć nazwa FARM-09 też je wymienia |
| FARM-09 | W10 | |
| FARM-10 | W09 | |
| FARM-11 | W12 | |
| FARM-12 | W11 | |
| FARM-13 | L02 | |
| FARM-14 | L03 | |
| FARM-15 | L04 | |
| FARM-16 | L05 | |
| FARM-17 | L06 | |
| FARM-18 | brak | toksykologia, 45 pytań |
| FARM-19 | brak | leki przeciwnowotworowe, 16 pytań |

## Kroki

1. **Konwerter v1 → v2** (skrypt, treść bez przepisywania). Frontmatter v2. `:::esencja` z istniejących podsumowań. H2 → `::::sekcja{#kotwica}`, z kotwicami ze slugów TOC v1, żeby linki `/notatki/w03#opioidy` dało się przekierować. `[B] (s. N)` → `strony=`. Callouty bez zmian. Brakujące `[!ZAPAMIETAJ]` i `::pytanie` uzupełniają agenci.
2. **Czyszczenie treści.** Usunąć meta o pytaniach i egzaminach poza Pułapką (np. „Na pytanie o… podawaj”) i słowo „kluczowy”. Dawki tylko z ChPL z datą; W10 (lidokaina) jest już zgodna z tabelą dawek.
3. **Hasła** (fabryka, jak w BCH): pojęcia, grupy leków, mechanizmy, działania niepożądane. Pojedyncze leki zostają w atlasie leków (`:lek`). Hasła linkują do nich i ich nie dublują. Szacunek: 60–80 haseł na temat, łącznie ok. 1200–1500.
4. **Pytania.** 2723 pytania przypisane do haseł, jedno hasło główne na pytanie. Cel: ≤ 10% pytań bez §.
5. **Odsyłacze BCH↔FAR** (`:h{slug przedmiot}`): witaminy, CYP, enzymy, receptory. Dopiero po krokach 3–4, bo potrzebują haseł farmakologii.
6. **Import i przełączenie.** `chapters_import_apply` dla 19 rozdziałów. Przekierowania `/notatki/<blok>` → rozdział. Notatki v1 do archiwum, bez kasowania. Solver dla 19 rozdziałów.
7. **Bramki.** `podrecznik:check` 0 błędów, `hasla:check` bez błędów, solver ≥ 0,85 albo „nie dotyczy”.

## Kolejność i koszt

- Pilotaż: FARM-03 (NLPZ i opioidy, 166 pytań) i FARM-09 (znieczulenie, 103 pytania). Kroki 1–4 i 6 na dwóch rozdziałach, ocena, potem reszta falami po 4–5 tematów.
- Najdroższe są hasła (krok 3): w BCH 5 tematów dało 363 hasła.

## Decyzje do podjęcia

1. FARM-18 i FARM-19 nie mają notatki. Pisać rozdziały od zera z Olszaneckiego (potrzebne źródło) czy na razie zostawić je bez rozdziału?
2. FARM-01: jeden rozdział ze scalonych W01a i W01b (≤ 12 sekcji) czy wyjątek z ponad 12 sekcjami?
3. Hasła: pełna fabryka dla 19 tematów (ok. 1200–1500 haseł) czy najpierw tylko pilotaż i decyzja po nim?
