# Karta poprawek z listy „do decyzji” (pytania już wgrane do bazy)

Lista: `/home/claude/dostawa/DO-DECYZJI.md`. Wprowadzasz w **naszych pytaniach** (ID jednostek: W01a-…, L02c-… itd., pliki `/home/claude/farma/units/<UNIT>/batch.txt`) te rekomendacje, które są **konkretną zmianą tekstu**: „zmienić zdanie na …”, „usunąć człon …”, „zamienić opcję …”, „rozdzielić przedziały”, „dopisać w Wyjaśnieniu …”, „używać 1,73 m²” itp. Po polsku, sam.

Nie ruszasz:
- pozycji z rekomendacją „zostawić” (chyba że dopisuje zdanie do Wyjaśnienia — to wprowadzasz);
- pozycji oznaczonych „(niepewne)”, gdy zmiana dotyczy klucza lub prawdziwości zdania;
- pytań z istniejącej bazy wejściówek („klucz z wejściówek”) i notatek — to nie Twój zakres;
- klucza (`correct_option_id`) — zmiana klucza tylko wtedy, gdy rekomendacja wprost tego wymaga; wtedy zapisz to w raporcie wyraźnie.

## Dla każdej poprawianej jednostki

1. Popraw blok(i) w `batch.txt` (treść, opcje, PROJEKT: WYJAŚNIENIE, ZASADA, PIVOT, STWIERDZENIA, DLACZEGO-NIE, PUŁAPKA, KONTRAST — spójnie z nową treścią). Standard: `/home/claude/farma/KARTA-AGENTA-PISARZ.md` i UFO 3.0.2.
2. Bramki na całej jednostce (skrypty `S=/home/claude/farma/farma-ufo3/ldek-fabryka-v4/scripts`, jak w `/home/claude/farma/KARTA-POPRAWEK.md` pkt 6): verify_source 0 niepotwierdzonych, audit_batch 0 BŁĘDÓW, ufo3_build wszystkie, ufo3_audit 0 FAIL, `python3 /home/claude/farma/tools/zest_cue.py batch.txt` → flagged 0.
3. Wygeneruj SQL aktualizacji tylko dla zmienionych pytań:
   `python3 /home/claude/farma/tools/make_update_sql.py <UNIT> <TOPIC> <pełne ID z batch.txt> [...]`
   (TOPIC: W01→FARM-01, W02→02, W03→03, W04→04, W05→05, W06→06, W07→07, W08→08, W09→FARM-10, W10→FARM-09, W11→FARM-12, W12→FARM-11, L02→13, L03→14, L04→15, L05→16, L06→17). Skrypt sam sprawdza walidację i regułę T1 bazy (słowa „odpowiedź/opcja/wariant” + litera A–F, także przed indeksem dolnym, np. „odpowiednio B₂” — przeformułuj).
4. Dopisz do `units/<UNIT>/raport.md` sekcję „Poprawki z listy do decyzji”: ID → co zmienione.

Nie łączysz się z bazą.

## Odpowiedź końcowa (max 100 słów)

Lista wygenerowanych plików `sql/_updates/*.sql` z liczbą pytań, liczba wprowadzonych pozycji, pozycje pominięte i dlaczego (krótko).
