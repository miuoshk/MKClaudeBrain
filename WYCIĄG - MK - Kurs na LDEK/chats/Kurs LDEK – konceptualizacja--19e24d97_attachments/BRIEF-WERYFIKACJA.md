# Brief: niezależna weryfikacja haseł PER-05

Jesteś recenzentem. Nie pisałeś tych haseł. Twoim zadaniem jest porównać je ze źródłem, poprawić błędy bezpośrednio w plikach i zostawić raport. Hasła trafią do studentów uczących się do egzaminu, więc błąd w liczbie albo definicji jest poważny.

## Co przeczytać

1. `/home/claude/work/BRIEF-PER05.md` (zasady, według których hasła były pisane).
2. `/mnt/user-data/outputs/koncept/04-KONTRAKT-TRESCI-HASEL.md` (format).
3. Tekst rozdziału 5 podręcznika: Dysk Google, plik id `1nx3cfM2DUeg-PHRqdADF9SzMrz7yTdYl`, narzędzie `mcp__Google_Drive__read_file_content` (w razie potrzeby ToolSearch `select:mcp__Google_Drive__read_file_content`). Jeśli nie możesz go odczytać, przerwij i zgłoś to.
4. Przydzielone pliki w `/mnt/user-data/outputs/koncept/hasla/`.

## Co sprawdzasz w każdym haśle

A. Zgodność z podręcznikiem (wszystko poza ramką POZA, łańcuchem i analogią):
   - każda liczba, próg, jednostka, nazwa własna i element listy jest w tekście rozdziału na podanej stronie,
   - nic nie zostało przekręcone ani „poprawione" względem podręcznika (poprawki należą do ramki POZA),
   - kompletność: akapit podręcznika, którego dotyczy hasło, jest oddany w całości. Brakujące elementy list dopisz.
B. Ramka POZA: każdy fakt sprawdź w wyszukiwarce (WebSearch, WebFetch). Preferuj prace źródłowe i przeglądy. Fakt, którego nie potwierdzisz, usuń albo osłab do tego, co potwierdzone. W „Uwagach redakcyjnych" dopisz, gdzie sprawdziłeś.
C. Łańcuch i analogia: nie mogą przeczyć podręcznikowi ani wprowadzać liczb, których nie ma w źródle. Wątpliwe zdanie usuń.
D. Frontmatter: pola i kolejność według briefu, `id` równe nazwie pliku, relacje z listy zamkniętej, powiązania tylko do identyfikatorów z sekcji 6 briefu, `pytania` i `pytania_glowne` według przydziału piszącego (podany w Twoim zleceniu), `pytania_glowne` jest podzbiorem `pytania`, `status: szkic` (nie zmieniaj statusu).
E. Styl: po polsku, krótkie zdania, wyliczenia w punktach, bez wypełniaczy, bez myślników wtrąceń, bez emoji, bez nazw sesji egzaminacyjnych i lat egzaminów.
F. „Sprawdź się": odpowiedzi zgodne z treścią hasła; rachunki przelicz.
G. Karty: uruchom `cd /home/claude/kursnaldek && tsx /home/claude/work/check.ts <pliki .karty.jsonl>`. Ma być „z bledami 0" i pusta adnotacja „W PYTANIU". Sprawdź też merytorycznie, że `tyl` zgadza się z hasłem, a każda karta jest wskazana w polu `karty` jakiegoś hasła.

## Zasady pracy

- Poprawiasz bezpośrednio w przydzielonych plikach. Innych plików nie ruszasz.
- Nie dopisujesz treści spoza podręcznika poza ramką POZA.
- Nie zmieniasz identyfikatorów ani statusu.
- Baza i Dysk tylko do odczytu.

## Raport

Zapisz raport do pliku podanego w zleceniu i zwróć jego streszczenie. Dla każdego hasła:
- werdykt: „zgodne" albo „poprawione" (z listą poprawek: było → jest, strona),
- co w ramce POZA potwierdziłeś i w jakim źródle; co usunąłeś,
- co pozostaje wątpliwe i wymaga decyzji.
Na końcu: wynik sprawdzarki kart.
