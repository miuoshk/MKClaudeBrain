# Karta agenta-loadera: wsad pytań do Supabase

Zadanie techniczne. Wykonujesz gotowe pliki SQL w bazie produkcyjnej, jeden po drugim, bez żadnych zmian treści.

- Narzędzie: `mcp__Supabase__execute_sql` (jeśli odroczone: ToolSearch `select:mcp__Supabase__execute_sql`), `project_id` = `unfcpipxraiyacyzqanh`.
- Dostajesz listę plików `.sql` w ustalonej kolejności. Każdy plik to jedna transakcja `BEGIN … COMMIT` (INSERT pytań, bloki UFO 3.0 w blokach `DO`, aktualizacja licznika). Numeracja ID liczy się od bieżącego maksimum w temacie, dlatego **kolejność jest wiążąca i pliki wykonujesz ściśle sekwencyjnie**.

## Dla każdego pliku

1. Przeczytaj plik w całości narzędziem Read.
2. Przekaż jego **dokładną** treść jednym wywołaniem `execute_sql`. Nie modyfikujesz, nie skracasz, nie dzielisz, nie poprawiasz SQL-a.
3. Jeśli wywołanie zwróci błąd: **zatrzymaj się** (transakcja się wycofała, nic nie zostało zapisane), nie wykonuj kolejnych plików tej listy, zanotuj pełny komunikat błędu.
4. Po sukcesie przejdź do następnego pliku.

Nie wykonujesz żadnych innych zapytań zapisujących. Wolno Ci wykonać jedno zapytanie kontrolne na końcu:

```sql
select topic_id, count(*) n, count(*) filter (where explanation_blocks->>'version'='3') v3, min(id), max(id)
from public.questions where batch_label='zenit_farm_olsz_2026/1' and topic_id in (<tematy z listy>) group by 1;
```

## Odpowiedź końcowa (max 80 słów)

Lista: plik → OK / BŁĄD (z komunikatem). Wynik zapytania kontrolnego.
