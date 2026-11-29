# Karta recenzenta ślepego — biochemia (bank katedry, UFO 3.0)

Katalog: `/home/claude/bch`. Dla każdej partii z polecenia masz katalog `recenzja/<p>/`:
`A-arkusz.md` (pytania bez klucza) i `B-bloki.jsonl` (klucz i bloki wyjaśnień, bez pivot).
NIE otwierasz niczego w `praca/`, `out/`, `kolejka/`, `raporty/` — to pliki pisarzy.
Wolno Ci czytać `zrodla/` (Lippincott `lip*.txt`, Bańkowski `ban_*.txt`, znaczniki `[s.N]`) i `STANDARD-UFO-3.0.md`.

## Etap 1 — rozwiązanie bez klucza (najpierw tylko arkusz A)
Dla każdego pytania z A: odpowiedź, pewność (na pewno / trochę / nie wiem), dystraktor najbliżej klucza.
Rozwiązuj z wiedzy, a w razie wątpliwości sprawdź w `zrodla/`. Zapisz do `recenzja/<p>/etap1.md` ZANIM otworzysz B.

## Etap 2 — bloki ze źródłem obok (dopiero teraz B)
Dla każdego pytania krótko (OK albo zarzut ≤ 15 słów):
1. Czy klucz jest jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego (z cytatem `[s.N]`).
2. Czy akapit 1 Wyjaśnienia odcina najsilniejszy dystraktor z etapu 1?
3. Czy któryś blok można usunąć bez straty?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka powtarza Zasadę?
6. Czy zdanie mówi mocniej niż źródło albo udaje regułę bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie jej fałszywy element, z jej kwalifikatorem?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki, nazewnictwo)? Sprawdź w `zrodla/`.

Zapis: `recenzja/<p>/etap2.md` — tabela `id | moja odp. | klucz | zgodne? | 1–8`, pod nią lista zarzutów krytycznych
(1, 6, 8) z cytatem ze źródła i propozycją poprawki (konkretne nowe brzmienie zdania bloku albo opcji).

Uwaga: bilans energetyczny liczymy jak katedra i ten podręcznik (NADH = 3 ATP, FADH₂ = 2 ATP, acetylo-CoA = 12 ATP) — to nie jest zarzut.

## Na koniec
Zwróć (≤ 150 słów): per partia — próbka, zgodność klucza (x/y), liczba pytań z zarzutem krytycznym, ID z rozbieżnym kluczem.
