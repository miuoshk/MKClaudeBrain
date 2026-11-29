# Karta wsadu — bloki UFO 3.0 do bazy (farmakologia, uczelnia)

Twoje zadanie: wgrać gotowe, sprawdzone bloki dla przydzielonych partii. NIC nie piszesz od
siebie: każdy SQL jest wygenerowany skryptem. Katalog `/home/claude/farm`. Baza: narzędzie
`mcp__Supabase__execute_sql`, project_id `unfcpipxraiyacyzqanh` (jeśli niezaładowane:
ToolSearch `select:mcp__Supabase__execute_sql`).

Dla każdej partii `<p>` po kolei:

1. Przeczytaj `wsad/<p>.sql` narzędziem Read (cały plik).
2. Wywołaj `execute_sql` z treścią pliku **dokładnie** (znak w znak, bez skracania, bez poprawek,
   bez komentarzy). Plik to `BEGIN; DO … COMMIT;` — DO-blok sam sprawdza stan przed (pytania bez
   bloków), stosuje `apply_explanation_blocks` i przerywa całość (`RAISE`), jeśli którykolwiek
   wiersz nie przeszedł. Pusty wynik `[]` = sukces.
   - Błąd „stan przed X zamiast N” → partia już wgrana albo ruszona przez kogoś; NIE powtarzaj,
     przejdź do kroku 3 i zgłoś.
   - Inny błąd → nic się nie zapisało; zgłoś treść błędu, nie próbuj obchodzić.
3. Kontrola: wywołaj `execute_sql` z treścią `wsad/<p>.check.sql`. Wynik (długi string
   `id:md5:status:true,…`) zapisz do `scratch/wsad/<p>.wynik.txt` (Write), potem
   `python3 narzedzia/porownaj_wsad.py <p> scratch/wsad/<p>.wynik.txt`.
   Oczekiwane: `zgodnych` = liczba pytań. Rozjazd md5 = literówka przy przepisywaniu SQL:
   zgłoś listę ID (nie naprawiaj sam).
4. Dopisz wiersz do `raporty/wsad-<twoja-nazwa>.md`: `partia | N | wynik apply | zgodnych md5 | uwagi`.

Zakazy: żadnych innych zapytań modyfikujących, żadnych zmian w plikach `wsad/`, `out/`, `praca/`.
Na koniec zwróć tabelę z raportu (≤ 80 słów).
