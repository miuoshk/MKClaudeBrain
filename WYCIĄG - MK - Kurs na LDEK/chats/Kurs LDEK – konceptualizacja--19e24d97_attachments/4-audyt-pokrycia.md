# Brief: audyt pokrycia tematu {{TEMAT}}

Zadanie: sprawdź, czy każde pojęcie i każda informacja z rozdziału ({{ZRODLO_OPIS}}, s. {{STRONY}}) ma swoje miejsce w hasłach atlasu. Niczego nie poprawiasz; tylko czytasz i piszesz raport. Nie zadawaj pytań.

## Źródła

1. Tekst rozdziału: {{JAK_ODCZYTAC_ZRODLO}}. Znaczniki `[s.NN]` to strony; ryciny są usunięte. Jeśli nie możesz odczytać tekstu, przerwij i zgłoś to.
2. Hasła: wszystkie pliki `{{PREFIKS}}-*.md` w `{{KATALOG}}`. Nie czytaj wszystkich w całości naraz; pracuj przez wyszukiwanie (grep) po słowach kluczowych i czytaj tylko trafione fragmenty.

## Metoda

- Przejdź rozdział akapit po akapicie, zdanie po zdaniu. Dla każdej informacji (definicja, liczba, element listy, nazwa własna, zalecenie) znajdź hasło, które ją zawiera.
- Informacja jest pokryta, jeśli stoi w części publikowanej hasła, czyli przed nagłówkiem „## Uwagi redakcyjne". Wzmianka wyłącznie w uwagach redakcyjnych się nie liczy.
- Zwróć szczególną uwagę na elementy długich wyliczeń oraz na pojedyncze zdania wciśnięte między większe tematy (zdania otwierające sekcje, odsyłacze do innych rozdziałów).
- Sprawdź podpisy usuniętych rycin: czy każda jest odnotowana w części publikowanej jakiegoś hasła.
- Porównaj między hasłami informacje, które się powtarzają (progi, wymiary, strony).

## Raport

Zapisz do `{{KATALOG}}/_audyt-pokrycia.md` i zwróć streszczenie. Układ:

1. Liczba sprawdzonych akapitów i ogólny wynik.
2. Tabela braków: strona | cytat albo opis informacji z podręcznika | najbliższe tematycznie hasło, do którego należałoby ją dopisać. Tylko rzeczywiste braki.
3. Informacje pokryte częściowo: strona, czego brakuje, które hasło.
4. Rozbieżności: miejsca, w których dwa hasła podają tę samą informację z podręcznika inaczej.
5. Przy okazji: powiązania do nieistniejących haseł, pozycje listy bez pliku.
