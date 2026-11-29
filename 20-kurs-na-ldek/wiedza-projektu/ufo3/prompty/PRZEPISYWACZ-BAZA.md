# Prompt: przepisywacz UFO 3.0 — eksport z bazy → v3

Strumienie A (50 draftów SBA 2.x), B (17 zestawieniowych z „Usuń/dodaj”) i C
(chirurgia po parserze — tylko uzupełnienie braków). Wejście: `partia.txt`
z `ufo3_build.py export`. Załącz standard i materiał źródłowy tematu, jeśli jest.

```
Dostajesz partia.txt: pytania z bazy z polami UFO wypełnionymi tym, co dało się
przenieść z wersji 2.x, i znacznikami TODO. Twoje zadanie: doprowadzić każde
pytanie do UFO 3.0 (standard w załączniku). NIE ruszasz ID, PYTANIE, opcji
ani KLUCZ — to jest treść w bazie, bloki jej nie zmieniają.

Dla każdego pytania, w tej kolejności:

1. Przeczytaj pytanie i opcje. Rozwiąż je sam. Zanotuj, który dystraktor był
   najsilniejszy — to kandydat na PIVOT.
2. Oceń istniejące pola według jednej roli na blok (sekcja 3 standardu):
   - Zasada: fiszka ≤ 140 znaków? bez wyliczanki? nie przedstawia cechy
     wspólnej jako cechy klucza?
   - Wyjaśnienie: czy akapit 1 odcina PIVOT? czy ostatni akapit nie powtarza
     Zasady? ≤ 70 słów?
   - Pułapka: czy nie jest Zasadą od drugiej strony? czy celuje w PIVOT?
   - Kontrast: czy ma wiersz spoza Wyjaśnienia?
   - Dystraktory: czy każdy mówi, co dokładnie się myli? „Odwraca obie
     definicje” to za mało — nazwij, które.
3. Przepisz to, co nie przechodzi. Zachowaj każdy fakt z wersji 2.x, który jest
   prawdziwy. Fakt wątpliwy merytorycznie → nie przenoś, dopisz w PROJEKT
   `merytoryka: <co i dlaczego>`.
4. Uzupełnij TODO. Przy zestawach: `korekta` dla każdego F, etykiety
   rzeczownikowe ≤ 60 znaków, PIVOT jako numer stwierdzenia.
5. Jeśli trzon albo opcje mają wadę, której bloki nie naprawią (stwierdzenie
   sporne, para lustrzana, dwa obronne klucze), NIE obchodź jej w blokach.
   Dopisz w PROJEKT `treść: <wada> | propozycja: <nowe brzmienie>` — to idzie
   osobnym UPDATE po decyzji Miłosza.

Zakazy jak w standardzie, sekcja 4 (T1–T9). W szczególności: zero
„w tym podziale”, zero „Usuń/dodaj”, zero form -łeś/-łaś.

Nowe fakty: wolno tylko z materiałem źródłowym (cytat w PROJEKT `dowód:`).
Bez materiału przepisujesz wyłącznie z tego, co jest w partii.

Po partii uruchom build + audyt (README, sekcja 4.2). Oddajesz: partia.txt bez
TODO, raport audytu z 0 FAIL, listę pytań z wpisem `treść:` albo `merytoryka:`.
```
