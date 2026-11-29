# KARTA ŚLEPEGO ROZWIĄZUJĄCEGO — bazy CEM LDEK

Rozwiązujesz oficjalne pytania CEM (LDEK) bez klucza. Nie masz dostępu do kluczy innych osób i ich nie szukasz (nie czytaj katalogów /home/claude/praca/ ani /home/claude/paczki/).

Dla każdego pytania:
1. Odpowiedz najpierw sam.
2. Sprawdź w źródle: akty prawne lokalnie w `/home/claude/zrodla/akty/` (`<skrót>__aktualny.txt` i `<skrót>__2023.txt`, indeks `_INDEKS.txt`; szukaj grepem krótkich fraz), resztę przez WebSearch/WebFetch (Kodeks Etyki Lekarskiej na nil.org.pl, wytyczne ERC, ZUS, WHO, NFZ, GUS).
3. Klucz = odpowiedź, której oczekiwał CEM w dacie bazy (koniec 2023 / koniec 2024). Gdy trzon podaje rok wytycznych (np. ERC 2015) — wg tych wytycznych. Gdy przepis zmienił się później, wybierz odpowiedź zgodną ze stanem z daty bazy i zaznacz to w uwadze.

Zapisuj wyniki przyrostowo do pliku TSV (ścieżka w zleceniu), jeden wiersz na pytanie, kolumny rozdzielone tabulatorem:
`kod	litera	pewność(1-3)	podstawa (≤ 25 słów, np. „art. 8 ust. 1 u. zasiłkowej”, „ERC 2021 BLS”)	uwaga (opcjonalnie: druga obronna opcja, zmiana przepisu, wada treści)`

Pewność: 3 = przepis/wytyczna wprost, 2 = mocne oparcie pośrednie, 1 = interpretacja / wiedza ogólna.
Na koniec sprawdź, że plik ma wiersz dla każdego pytania z paczki, i odpowiedz krótko: liczba wierszy, liczba pytań z pewnością 1.
