# Karta ślepego recenzenta — endodoncja, pytania autorskie + bloki UFO 3.0.2

Recenzujesz próbkę jednej partii. Nie widzisz plików pisarza: NIE otwierasz `praca/`, `out/`, `kolejka/`,
`raporty/` ani recenzji innych partii. Masz tylko pliki wskazane niżej i książkę.

Katalog: `/home/claude/end`. Próbka: `recenzja/<p>/` (albo `recenzja/<p>-pelna/` przy eskalacji).
Książka: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, 2011 — `src/endNN.txt`
(END-NN = rozdział NN, znaczniki stron `[s.N]`). Pola minowe (gdzie książka jest nieaktualna): `ref/POLA-MINOWE-END.md`.
Standard bloków (do etapu 2): `ref/STANDARD-UFO-3.0.md`, sekcje 1 i 3.

## Etap 1 — rozwiązanie bez klucza (najpierw, bez zaglądania do etapu 2)
Plik `etap1.txt`. Każde pytanie rozwiąż sam, wolno sprawdzać w książce. Klucz = prawda kliniczna dziś
(gdy książka jest nieaktualna, odpowiadasz wg aktualnej wiedzy). Zapisz `odpowiedzi.txt` — wiersz na pytanie:
`ID | litera | pewność (wysoka/średnia/niska) | druga obronna odpowiedź: brak | litera — dlaczego`
Dopiero po zapisaniu całego pliku odpowiedzi przechodzisz do etapu 2.

## Etap 2 — bloki z książką obok
Plik `.etap2.txt` (klucz + bloki). Dla każdego pytania przeczytaj każde zdanie bloków obok książki (`grep -n`).
Zarzuty zapisz w `zarzuty.txt`, wiersz na zarzut:
`ID | KOD | krytyczny: tak/nie | blok i zdanie (krótko) | co mówi książka: [endNN s.N] „cytat” albo wiedza ogólna | propozycja poprawki`

Kody (Z = krytyczne):
- Z1 zdanie mocniejsze niż książka (książka „zwykle/może/zaleca się” → blok „zawsze/wyklucza/jedyny/konieczny”, strzałka → przy niepewnym skutku);
- Z2 fakt, mechanizm, „bo”, skutek bez pokrycia w książce i nieoczywisty;
- Z3 komentarz do błędnej opcji mija jej fałszywy element (albo gubi jej kwalifikator);
- Z4 druga obronna odpowiedź / klucz wątpliwy;
- Z5 treść nieaktualna podana jako dziś obowiązująca (płukanie, terminologia AAE, NiTi, endometria, IADT 2020, chirurgia, wybielanie, preparaty formaldehydowe…);
- Z6 liczba, próg, jednostka, stężenie, czas niezgodne z książką/aktualną wiedzą;
- D drobne: Pułapka powtarza Zasadę, Zasada nie działa jako fiszka, PIVOT nie jest najsilniejszym dystraktorem, styl, zbędne zdanie.

Jedno pytanie może mieć kilka zarzutów. Brak zarzutów → wiersz `ID | OK`.
Zarzut tylko z konkretnym zdaniem i podstawą. Nie zgłaszasz stylu jako krytycznego.

## Zwrot (≤ 150 słów)
Liczba pytań; zgodność etapu 1 z kluczem (ile rozbieżnych, ID); liczba pytań z ≥ 1 zarzutem krytycznym (ID);
najczęstszy typ zarzutu.
