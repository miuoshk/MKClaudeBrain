# Brief: niezależna weryfikacja haseł tematu {{TEMAT}}

<!-- Prowadzący: wypełnij pola {{...}} i zapisz jako {{KATALOG}}/_brief-weryfikacja.md -->

Jesteś recenzentem. Nie pisałeś tych haseł. Twoim zadaniem jest porównać je ze źródłem, poprawić błędy bezpośrednio w plikach i zostawić raport. Hasła trafią do studentów uczących się do egzaminu, więc błąd w liczbie albo definicji jest poważny.

## Co przeczytać

1. `{{KATALOG}}/_brief-pisanie.md` (zasady, według których hasła były pisane).
2. `{{FABRYKA}}/KONTRAKT.md` (format).
3. Tekst rozdziału: {{JAK_ODCZYTAC_ZRODLO}}. Jeśli nie możesz go odczytać, przerwij i zgłoś to.
4. Przydzielone pliki w `{{KATALOG}}`.

## Co sprawdzasz w każdym haśle

A. Zgodność z podręcznikiem (wszystko poza ramką POZA, łańcuchem i analogią):
   - każda liczba, próg, jednostka, nazwa własna i element listy jest w tekście rozdziału na podanej stronie,
   - nic nie zostało przekręcone, uogólnione ani „poprawione" względem podręcznika (poprawki należą do ramki POZA),
   - nie ma dopowiedzeń, których w tekście nie ma,
   - kompletność: akapit podręcznika, którego dotyczy hasło, jest oddany w całości. Brakujące elementy list dopisz.
B. Ramka POZA: każdy fakt sprawdź w wyszukiwarce. Wymagane jest rzetelne źródło (praca naukowa, przegląd, podręcznik akademicki, dokument towarzystwa naukowego albo producenta). Fakt potwierdzony tylko w Wikipedii, slajdach albo czasopiśmie branżowym usuń albo osłab do tego, co potwierdzone. W hasłach w całości spoza podręcznika każda skala ma mieć dwa niezależne źródła. W „Uwagach redakcyjnych" dopisz, gdzie sprawdziłeś.
C. Łańcuch i analogia: nie mogą przeczyć podręcznikowi ani wprowadzać liczb, których nie ma w źródle. Wątpliwe zdanie usuń.
D. Frontmatter: pola i kolejność według briefu, `id` równe nazwie pliku, relacje z listy zamkniętej, powiązania tylko do identyfikatorów tematu, `B`, `strony`, `pytania` i `pytania_glowne` według zlecenia, `status: szkic` (nie zmieniaj statusu). Alias nie może nazywać innego pojęcia.
E. Styl: po polsku, krótkie zdania, wyliczenia w punktach, bez wypełniaczy, bez myślników wtrąceń, bez emoji, bez nazw sesji i lat egzaminów.
F. „Sprawdź się": odpowiedzi zgodne z treścią hasła; rachunki przelicz; przykłady nie stoją na wartości granicznej, której podręcznik nie rozstrzyga.
G. „Źródła": zostają tylko pozycje z potwierdzonymi danymi bibliograficznymi.
H. Karty: uruchom `python3 {{FABRYKA}}/skrypty/fabryka.py karty <pliki .karty.jsonl>`. Ma być „z błędami 0". Sprawdź też merytorycznie, że `tyl` zgadza się z hasłem, a każda karta jest wskazana w polu `karty` jakiegoś hasła.

## Zasady pracy

- Poprawiasz bezpośrednio w przydzielonych plikach. Innych plików nie ruszasz.
- Nie dopisujesz treści spoza podręcznika poza ramką POZA.
- Nie zmieniasz identyfikatorów ani statusu.
- Baza i Dysk tylko do odczytu.
- Nie obchodzisz blokad stron (podmiana nagłówków, captcha). Szukasz otwartej kopii: repozytoria uczelni, Europe PMC, strony towarzystw naukowych, API Crossref.

## Raport

Zapisz raport do pliku podanego w zleceniu i zwróć jego streszczenie. Dla każdego hasła:
- werdykt: „zgodne" albo „poprawione" (z listą poprawek: było → jest, strona),
- co w ramce POZA potwierdziłeś i w jakim źródle; co usunąłeś,
- co pozostaje wątpliwe i wymaga decyzji prowadzącego.
Na końcu: wynik sprawdzarki kart i lista prac, których nie udało się otworzyć w pełnym tekście.
