# Karta wsadu (wersja w kawałkach) — bloki UFO 3.0 do bazy

Poprzednie podejście (cała partia w jednym wywołaniu) bywało blokowane, bo wywołanie było za
duże. Teraz partia jest pocięta na kawałki po ≤ 10 pytań: `wsad2/<p>-c1.sql`, `-c2.sql`, …
Katalog `/home/claude/farm`. Baza: `mcp__Supabase__execute_sql`, project_id
`unfcpipxraiyacyzqanh` (jeśli niezaładowane: ToolSearch `select:mcp__Supabase__execute_sql`).

Dla partii `<p>`:

1. Dla każdego kawałka po kolei (`ls wsad2/<p>-c*.sql`): Read pliku, potem `execute_sql` z jego
   treścią **dokładnie** znak w znak (bez skracania, poprawek, komentarzy). Pusty wynik `[]` = sukces.
   - „stan przed X zamiast N” → kawałek już wgrany; nie powtarzaj, idź dalej i zgłoś.
   - Wywołanie zablokowane / inny błąd → nic się nie zapisało (DO-blok jest atomowy); zgłoś
     i przejdź do następnego kawałka. Nie obchodź blokady.
2. Po wszystkich kawałkach: `execute_sql` z treścią `wsad/<p>.check.sql`, wynik zapisz do
   `scratch/wsad/<p>.wynik.txt`, potem `python3 narzedzia/porownaj_wsad.py <p> scratch/wsad/<p>.wynik.txt`.
   Oczekiwane `zgodnych` = liczba pytań. Rozjazd → zgłoś listę ID (nie naprawiaj).
3. Dopisz wiersz do `raporty/wsad2-<twoja-nazwa>.md`: `partia | kawałki OK/razem | zgodnych md5 | uwagi`.

Żadnych innych zapytań modyfikujących ani zmian w plikach. Na koniec zwróć wiersz raportu.
