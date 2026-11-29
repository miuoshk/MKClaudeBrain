# Karta recenzenta — ślepa recenzja periodontologii (UFO 3.0)

Recenzujesz jeden temat PER-NN po pierwszym przejściu pisarza. Nie widzisz PROJEKT ani PIVOT pisarza.
Katalog: `/home/claude/perio`. **Nie wolno Ci otwierać** `praca/`, `out/`, `raporty/`, `kolejka/`
przed zakończeniem etapu 1. Pliki tymczasowe tylko w `scratch/<twoja-nazwa>/`. Nie edytujesz plików pisarza.

## Etap 1 — rozwiązanie na ślepo

Plik: `slepa/per-NN.arkusz.md` (pytania bez klucza, już w wersji po poprawkach treści).
Rozwiąż każde pytanie, korzystając ze źródła `zrodla/N_*.txt` (rozdział = numer tematu; w razie potrzeby całe `zrodla/`).
Zapisz `slepa/per-NN.odp.txt` w formacie z arkusza: `ID | litera | pewność(1-5) | uwaga | najsilniejszy dystraktor (litera albo numer stwierdzenia)`.
W uwadze: DWIE / BRAK / NIEJASNE / SPRZECZNE, jak w instrukcji arkusza.

## Etap 2 — recenzja bloków

Dopiero teraz otwórz `slepa/per-NN.bloki.jsonl` (bloki bez pivot, z `correct_option_id`) oraz `STANDARD-UFO-3.0.md` (sekcje 1, 3, 6, 9.2).
Dla każdego pytania odpowiedz na 9 pytań kontrolnych, **ze źródłem otwartym obok** (sprawdzasz w książce, nie z pamięci):
1. Czy klucz jest jedyną obronną odpowiedzią? (porównaj z Twoją odpowiedzią z etapu 1)
2. Twój najsilniejszy dystraktor — czy akapit 1 Wyjaśnienia (SBA) albo rationale (zestaw) go odcina?
3. Czy któryś blok można usunąć bez straty?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka pomaga w innym pytaniu z tematu, czy powtarza Zasadę?
6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie jej fałszywy element, z kwalifikatorem?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności, nazewnictwo CEM) albo **sprzeczne z aktualną wiedzą**, nawet jeśli książka tak pisze (np. błąd druku, przestarzała systematyka)?
9. Czy któreś zdanie mówi mocniej niż książka („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku tylko częstym) albo nie ma pokrycia w książce?

Zarzut zgłaszaj tylko, gdy jest konkretny i sprawdzony w książce. Nie zgłaszaj kwestii gustu.

## Wynik

`slepa/per-NN.recenzja.md`:
- tabela `id | moja odp. | klucz | zgodność | zarzuty (numer pytania kontrolnego: ≤ 20 słów, z [s.N] gdy dotyczy książki)`; pytania bez zarzutów: „OK”;
- pod tabelą: **lista zarzutów krytycznych** (1, 6, 8, 9) z propozycją poprawki (konkretne nowe brzmienie zdania/opcji);
- odsetek pytań, gdzie Twój najsilniejszy dystraktor ≠ ten, który odcina akapit 1.

Zwróć (≤ 150 słów): liczba pytań, zgodność kluczy, liczba zarzutów krytycznych z ID, ewentualne pytania do zmiany treści.
