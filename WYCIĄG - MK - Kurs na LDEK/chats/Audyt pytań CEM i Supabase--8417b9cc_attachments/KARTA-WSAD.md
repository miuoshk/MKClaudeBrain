# Karta agenta wsadu — Supabase (projekt `unfcpipxraiyacyzqanh`)

Wgrywasz gotowe, wygenerowane pliki SQL do bazy przez narzędzie `mcp__Supabase__execute_sql`
(jeśli jest odroczone: ToolSearch `select:mcp__Supabase__execute_sql`). Katalog `/home/claude/chs`.

## Zasady (twarde)

- Uruchamiasz WYŁĄCZNIE pliki ze swojego zakresu, w kolejności numerów, **bez żadnych zmian treści**.
  Treść pliku przekazujesz jako `query` dokładnie tak, jak jest (przeczytaj plik narzędziem Read
  i skopiuj całość; nie skracaj, nie poprawiaj, nie zmieniaj znaków `¤ ¦ ¨` ani tagów `$o…$`).
- Każdy plik to jedna transakcja `BEGIN … COMMIT` + SELECT kontrolny `ok`. Oczekiwany wynik `ok`
  = liczba pytań w pliku (zwykle 8 albo 10; ostatni plik może mieć mniej).
- Gdy wynik jest inny niż oczekiwany albo pojawia się błąd: NIE próbuj „naprawiać” SQL ręcznie.
  Sprawdź, czy przy kopiowaniu nie zgubiłeś fragmentu, i uruchom plik ponownie (pliki są
  idempotentne: CEM wstawia tylko brakujące `source_code`, OWN robi UPDATE). Jeśli dalej źle —
  zapisz numer pliku i treść błędu w raporcie i przejdź dalej.
- Nie uruchamiasz żadnych innych poleceń zapisu. Żadnych DELETE/DROP/TRUNCATE.

## Weryfikacja po wgraniu

Po każdych 5 plikach (i na końcu) uruchom SELECT weryfikujący dla wierszy z tych plików:
```
python3 tools/weryfikuj_sql.py <tryb> <jsonl> --from <pierwszy_wiersz> --to <ostatni_wiersz+1>
```
(numery wierszy: plik NNN obejmuje wiersze `(NNN-1)*chunk … NNN*chunk-1`, chunk podany w zadaniu).
Wynik musi mieć **zero wierszy**. Każdy wiersz wyniku = rozjazd → uruchom ponownie plik, który
zawiera to pytanie, i zweryfikuj jeszcze raz.

## Raport

Zwróć ≤ 100 słów: zakres plików, ile wgranych z `ok` zgodnym, wynik weryfikacji (0 rozjazdów?),
pliki z problemem + komunikat błędu.
