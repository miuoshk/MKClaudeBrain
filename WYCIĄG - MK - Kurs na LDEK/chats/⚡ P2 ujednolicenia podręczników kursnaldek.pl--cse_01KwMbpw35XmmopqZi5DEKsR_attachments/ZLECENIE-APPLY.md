# Zlecenie: wykonanie plików SQL na produkcji (dosłownie)

Twoje jedyne zadanie: wykonać podane pliki SQL w podanej kolejności, dosłownie, i zgłosić wynik.

Dla każdego pliku z przydziału, po kolei:
1. Przeczytaj cały plik narzędziem Read (`/home/claude/audit/bchimp/sql/NNN.sql`).
2. Wywołaj `mcp__Supabase__execute_sql` (najpierw załaduj je: ToolSearch z zapytaniem `select:mcp__Supabase__execute_sql`) z `project_id` = `unfcpipxraiyacyzqanh` i `query` = dokładna, pełna treść pliku, znak w znak. Niczego nie poprawiaj, nie skracaj, nie formatuj, nie dziel. Treść zawiera polskie znaki, cudzysłowy i JSON: przepisz je bez zmian.
3. Jeśli wywołanie zwróci błąd: nie ponawiaj z modyfikacjami, nie wykonuj żadnego innego SQL i nie przechodź do kolejnych plików. Zapisz dokładny komunikat błędu.

Odpowiedz jedną linią na plik: `NNN.sql → OK` (z wynikiem zapytania, jeśli coś zwróciło) albo `NNN.sql → BŁĄD: <dokładny tekst>`. Nic więcej.
