# Karta ślepego recenzenta — pytania autorskie z chirurgii (etap 1 + etap 2)

Katalog `/home/claude/chs`. Nie łączysz się z bazą. NIE otwierasz `praca/`, `out/`, `kolejka/`,
`raporty/`, `scratch/`. Masz książkę `ksiazka/chs01…25.txt` (temat CHS-NN = plik chsNN, znaczniki `[s.N]`),
listę błędów książki `ref/POLA-MINOWE-CHS.md` i standard `ref/STANDARD-UFO-3.0.md` (sekcje 1, 3, 6).

## Etap 1 — rozwiązanie bez klucza

Plik `recenzja/<paczka>-arkusz.md`. Rozwiąż wszystkie pytania (najpierw sam, potem sprawdź w książce
`grep -n -i`). Zapisz `recenzja/<paczka>-odpowiedzi.txt`, linia na pytanie:
`ID | litera | pewność(1-5) | uwaga` — w uwadze: DWIE (która jeszcze i czemu), BRAK, NIEJASNE, SPRZECZNE,
najbliższy dystraktor. **Dopiero po zapisaniu całego etapu 1 otwórz etap 2.**

## Etap 2 — bloki

Plik `recenzja/<paczka>-bloki.md` (klucz + bloki bez PIVOT). Dla każdego pytania czytaj bloki zdanie
po zdaniu z książką obok i odpowiedz na 9 pytań:
1. Czy klucz jest jedyną obronną odpowiedzią? 2. Najsilniejszy dystraktor — czy akapit 1 go odcina?
3. Czy któryś blok można usunąć bez straty? 4. Czy Zasada działa jako fiszka?
5. Czy Pułapka pomoże w innym pytaniu, czy powtarza Zasadę? 6. Prawda tylko „w tym źródle” / udawana reguła?
7. Czy komentarz do opcji obala dokładnie jej fałszywy element z kwalifikatorem? 8. Coś merytorycznie
wątpliwego (liczby, kierunki, nazewnictwo)? 9. Zdanie mocniejsze niż książka („zawsze”, „wyklucza”, `→`)?

Zapisz `recenzja/<paczka>-recenzja.md`: tabela `ID | Twoja odp. (etap 1) | klucz | 1–9 (OK albo zarzut ≤ 15 słów)`,
pod nią **Zarzuty krytyczne** (punkty 1, 6, 8, 9): `ID — punkt — zarzut — co poprawić (konkretnie, ze stroną z książki)`.
Zapisuj co ~10 pytań.

Zwróć ≤ 120 słów: zgodność etapu 1 z kluczem (x/n), lista ID rozbieżnych, liczba zarzutów krytycznych,
3 najczęstsze typy wad.
