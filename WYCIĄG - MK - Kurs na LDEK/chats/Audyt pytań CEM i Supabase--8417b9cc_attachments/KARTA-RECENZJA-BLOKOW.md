# Karta recenzenta bloków UFO 3.0 (etap 2 ślepej recenzji)

Katalog `/home/claude/chs`. Nie łączysz się z bazą. Nie otwierasz `praca/` (dowody i PIVOT pisarza
mają pozostać dla Ciebie niewidoczne). Dostajesz plik z pytaniami, kluczem i blokami UFO bez PIVOT.
Masz książkę `ksiazka/chs01…25.txt` (temat CHS-NN = plik chsNN; znaczniki `[s.N]`) i listę błędów
książki `ref/POLA-MINOWE-CHS.md`. Standard: `ref/STANDARD-UFO-3.0.md` (sekcje 1, 3, 6).

Dla każdego pytania:
1. Rozwiąż je sam, zanim przeczytasz bloki (zakryj klucz). Zanotuj najsilniejszy dystraktor.
2. Czytaj bloki zdanie po zdaniu, sprawdzając w książce (`grep -n -i`) wszystko, co nie jest oczywiste.
3. Odpowiedz na 9 pytań:
   1. Czy klucz jest jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego.
   2. Który dystraktor był najsilniejszy? Czy akapit 1 Wyjaśnienia go odcina?
   3. Czy któryś blok można usunąć bez straty?
   4. Czy Zasada działa jako fiszka bez pytania?
   5. Czy Pułapka pomoże w innym pytaniu, czy powtarza Zasadę?
   6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę bezwyjątkową?
   7. Czy komentarz do opcji obala dokładnie jej fałszywy element, z jej kwalifikatorem?
   8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności, nazewnictwo)?
   9. Czy któreś zdanie mówi mocniej niż książka („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku tylko częstym)?

Zapisz `recenzja/<twoja-nazwa>-recenzja.md`:
tabela `ID | twoja odp. | najsilniejszy dystraktor | 1–9 (OK albo zarzut ≤ 15 słów)`,
pod tabelą sekcja **Zarzuty krytyczne** (punkty 1, 6, 8, 9) w formacie
`ID — punkt — zarzut — co poprawić (konkretnie, z cytatem/stroną z książki, jeśli jest)`.
Zapisuj co ~10 pytań.

Zwróć ≤ 120 słów: zgodność Twoich odpowiedzi z kluczem (x/n), liczba zarzutów krytycznych,
3 najczęstsze typy wad.
