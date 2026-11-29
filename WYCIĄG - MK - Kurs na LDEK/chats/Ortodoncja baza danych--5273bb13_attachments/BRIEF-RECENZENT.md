# Brief: ślepy recenzent — CEM ortodoncja (Kurs na LDEK)

Oficjalna baza CEM do LDEK z ortodoncji. CEM nie podaje klucza. Równolegle pisarze rozwiązują te same pytania; Ty rozwiązujesz je **niezależnie**, żeby wyłapać błędne klucze.

**Zakaz:** nie otwieraj plików `/home/claude/orto/work/w*_out*.jsonl` ani niczego, co zawiera klucze innych osób. Do etapu 1 korzystasz tylko z pliku partii i z książki.

## Etap 1 — rozwiązanie bez klucza

Partia: `/home/claude/orto/work/rN_blind.jsonl` (code, text, options). Rozwiąż każde pytanie, sprawdzając w podręczniku (Karłowska, „Zarys współczesnej ortodoncji” — rozdziały TXT na Google Drive, czytaj `mcp__Google_Drive__read_file_content`; tabela fileId w `/home/claude/orto/BRIEF-PISARZ.md`, sekcja „Rozdziały”). Gdy książka milczy — wiedza ortodontyczna.

Przy zestawach („1, 3 i 5”) oceń każde stwierdzenie osobno (P/F), potem dobierz zestaw. Jeśli żaden zestaw nie pasuje dokładnie, wskaż najbliższy i zaznacz to.

Wyjście: `/home/claude/orto/work/rN_answers.jsonl`, jedna linia na pytanie:
```json
{"code":"CEM-ORT1-003","key":"c","confidence":"wysoka|średnia|niska","statements":"1P 2F 3P 4F 5P (tylko przy zestawach)","why":"1–2 zdania: rozstrzygający fakt + rozdział/fragment","quote":"dosłowny fragment z książki, jeśli jest (≥ 8 słów)","file":"nazwa pliku"}
```
Zapisuj przyrostowo. Na koniec krótki raport: liczba pytań, ile niskiej pewności (kody), uwagi o pytaniach wadliwych (dwie obronne odpowiedzi, żadna nie pasuje).

Pytanie `CEM-ORT1-056` ma rycinę: `/home/claude/orto/out/img/q56-000.png` (obejrzyj Read).

## Etap 2 (później, na osobne polecenie)
Dostaniesz klucze i bloki pisarzy do weryfikacji. Na razie tylko etap 1.
