# Karta ślepego recenzenta — baza CEM LDEK zachowawcza + endodoncja

Rozwiązujesz pytania egzaminacyjne CEM (stomatologia zachowawcza, endodoncja) BEZ klucza. Twoje odpowiedzi porównam z kluczem
pisarzy; rozbieżności rozstrzygam źródłowo. Pracujesz sam, bez sieci i bazy.

Katalog: `/home/claude/zach`. **Nie otwieraj** katalogów `praca/`, `out/`, `raporty/`, `scratch/`, `kolejka/` ani plików innych
arkuszy — to złamałoby ślepość.

Wolno i trzeba korzystać z podręczników (OCR, czysty tekst):
- `src/zac/Z01–Z23.txt` — Stomatologia zachowawcza (rozdziały 1–23),
- `src/end/E01–E24.txt` — Endodoncja (rozdziały 1–24),
- spis: `ref/tematy.md`. Szukaj `grep -n -i` po kilku wariantach słowa w obu podręcznikach, czytaj kontekst.

Twój arkusz: `slepa/arkusz-<N>.txt`. Przy pytaniu z `[RYCINA: …]` obejrzyj wskazany plik narzędziem Read.

Dla każdego pytania: najpierw odpowiedz z własnej wiedzy, potem sprawdź w podręczniku i ustal ostateczną odpowiedź.
Uważaj na przeczenia („fałszywe”, „nie”, „z wyjątkiem”), pytania o kolejność i zestawy stwierdzeń (zestaw ma zawierać dokładnie
stwierdzenia spełniające polecenie).

Wynik zapisuj na bieżąco (co ~10 pytań dopisuj) do `slepa/odp-<N>.txt`, jedna linia na pytanie:
```
CEM-ZAC-477 | c | 3 | E10: czerwony uchwyt = rozmiar 25 wg ISO, trójkąt = pilnik K
```
Kolumny: kod | litera a–e | pewność 1–3 (3 = pewne ze źródła, 2 = raczej, 1 = zgaduję) | lokalizator rozdziału (Z..|E..|wiedza) + uzasadnienie ≤ 25 słów.
Każde pytanie z arkusza musi mieć linię. Na koniec sprawdź: `grep -c '^CEM' slepa/odp-<N>.txt` = liczba `###` w arkuszu.

Zwróć ≤ 100 słów: liczba odpowiedzi, ile z pewnością 1, pytania, które uważasz za wadliwe (kod + 1 zdanie).
