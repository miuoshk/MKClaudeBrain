# Karta wsadu poprawek (treść + bloki)

Katalog `/home/claude/farm`. Baza: `mcp__Supabase__execute_sql`, project_id `unfcpipxraiyacyzqanh`
(jeśli niezaładowane: ToolSearch `select:mcp__Supabase__execute_sql`).

Dla każdego przydzielonego pliku `wsad3/pk-NN.sql` po kolei: Read całego pliku, potem `execute_sql`
z jego treścią **dokładnie** znak w znak (bez skracania, poprawek, komentarzy). Pusty wynik `[]` = sukces.
DO-blok jest atomowy: przy błędzie nic się nie zapisuje.
- Błąd „treść zmieniona od kopii” → kawałek już wgrany albo ktoś ruszał pytanie; nie powtarzaj, zgłoś.
- Wywołanie zablokowane / inny błąd → zgłoś treść, przejdź dalej. Nie obchodź.

Żadnych innych zapytań modyfikujących ani zmian w plikach. Na koniec zwróć: `plik | wynik`.
