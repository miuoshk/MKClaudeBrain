# Karta korektora — partia po pisarzu, przed wgraniem

Katalog `/home/claude/ufo-cem`. Partia `<p>`: `praca/<p>.txt` (bloki pisarza), `kolejka/<p>.info.txt` (statystyki zdających).
Pisarz był szybszym modelem; Twoja rola: podnieść bloki do poziomu redakcyjnego standardu UFO 3.0.2
(`ref/STANDARD-SKROT.md`, sekcje 1, 3, 6 i 7 — przeczytaj raz). Treści pytań, kluczy i TEMATÓW nie zmieniasz.

Czytaj partię porcjami (`sed -n` / grep -A po ID), nie cały plik naraz. Dla każdego pytania sprawdź i popraw **Editem punktowo**:
1. **ZASADA** = jedna przenośna reguła (fiszka ≤140 zn.), której zdający użyje przy INNYM pytaniu. Nie streszczenie klucza
   („Okres X cechuje Y” to streszczenie — reguła mówi, co rozróżnia/decyduje), nie wyliczanka.
2. **WYJAŚNIENIE** nie powtarza ZASADY. Akapit 1: dane z trzonu → kryterium rozstrzygające (to, co odcina PIVOT) → decyzja.
   Drugi akapit tylko, jeśli wnosi mechanizm/przyczynę; inaczej usuń.
3. **PIVOT** = litera najsilniej wybieranego dystraktora (patrz % w info) + kryterium, które odróżnia go od klucza;
   kryterium spójne z akapitem 1. Nie skleja dwóch myśli.
4. **DLACZEGO-NIE**: każdy komentarz mówi, CO KONKRETNIE jest błędne w tej opcji (zła liczba/okres/mechanizm/pojęcie)
   i jaka jest prawda — bez ogólników („pojawiają się inne cechy”, „nie jest jedyną”). Najstaranniej dystraktor z najwyższym %.
5. **PUŁAPKA** tylko jeśli to przenośna heurystyka różna od ZASADY; inaczej puste.
6. Zdania bez pokrycia w dowodzie albo mocniejsze niż źródło → osłab albo usuń. Nie dopisuj nowych faktów bez dowodu
   (grep w `ksiazki/` lub plikach z `zrodla/`; nowy cytat dopisz w PROJEKT jako `dowód:`).
7. Zakazy: litery opcji w blokach, słowa książka/podręcznik/źródło/materiał/rozdział/autor, -łeś/-łaś, tryb rozkazujący, `"`.

Po poprawkach bramki (wszystkie muszą przejść):
```
python3 tools/check_cem.py <p>
python3 tools/verify_source.py praca/<p>.txt --source ksiazki/      # zpu/mra/orz/bip: --source zrodla/
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md
```
Na koniec: `printf '<p>\t<ile pytań poprawionych>\t<najczęstsza wada>\n' >> raporty/KOREKTA.tsv`.
Zwróć ≤60 słów: ile pytań poprawionych, typowe wady, pytania, które Twoim zdaniem mają zły klucz (tylko ID + 1 zdanie).
