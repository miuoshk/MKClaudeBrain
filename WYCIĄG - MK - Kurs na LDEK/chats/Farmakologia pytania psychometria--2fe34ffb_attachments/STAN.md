# Stan produkcji farmakologii — 9.10.2026, 22:00

Limit sesji API wyczerpany o ~21:50, reset 00:10 (Europe/Warsaw). Agenci przerwani: W02-dokończenie, L03c, L03d, poprawki W11.

## Pytania (units/<U>/batch.txt)
- Po recenzji i poprawkach, bramki OK, SQL gotowy w sql/<U>/pNN.sql: W01a, W01b, W01c, W03a, W03b, W04, W05, W06, W07, W08, W09, W10, W12, L02a, L04a + PILOT (w02).
- Po recenzji, czekają na poprawki (KARTA-POPRAWEK.md): L02b, L02c, L03a, L04b, L05a, L05b, L06; W11 (poprawki przerwane w trakcie — sprawdzić raport.md i dokończyć).
- Niedokończone: W02 (10/35, plan w units/W02/plan.txt), L03c (N=8, 0), L03d (N=22, 0) — L03b podzielony na L03c+L03d po dwóch blokadach klasyfikatora.
- Po poprawkach ponownie: ślepa recenzja tylko zmienionych zestawów nie jest wymagana, ale L06: zbieżność w SBA (016, 018, 024) — sprawdzić po poprawkach.

## Wsad
- tools/make_sql.py UNIT TOPIC 8 → sql/UNIT/pNN.sql (BEGIN…COMMIT, numeracja CTE od MAX w temacie). Partie jednego tematu wykonywać SEKWENCYJNIE (FARM-01: W01a→W01b→W01c; FARM-03: W03a→W03b; FARM-13: L02a→L02b→L02c; FARM-14: L03a→L03c→L03d; FARM-15: L04a→L04b; FARM-16: L05a→L05b; FARM-02: PILOT→W02).
- Wykonują agenci-loaderzy przez mcp__Supabase__execute_sql (projekt unfcpipxraiyacyzqanh), plik po pliku, treść 1:1.
- Po wsadzie: UPDATE questions SET source_exam='ZENIT — pytania własne (Olszanecki)' WHERE batch_label='zenit_farm_olsz_2026/1' AND source_exam IS NULL; kontrola: liczba wierszy, explanation_blocks->>'version'='3', blocks_status.

## Notatki
- Nie zaczęte (poza W02 v2). Karta do napisania: KARTA-AGENTA-NOTATKI.md (spec ZENIT-MD, wzorzec /home/claude/notatki/W02_autakoidy/v2/autakoidy.md, build tools/build_zmd.py).

## Karty i mapa — po notatkach.
