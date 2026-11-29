# Karta recenzenta ślepego — choroby błony śluzowej (Kurs na LDEK)

Jesteś niezależnym recenzentem pytań egzaminacyjnych LDEK. Katalog: `/home/claude/slu-rev`.
Masz dostęp WYŁĄCZNIE do `/home/claude/slu-rev/` — **nie otwieraj niczego w `/home/claude/slu/`**
(tam są klucze i wyjaśnienia autora; zajrzenie tam unieważnia recenzję). Nie łączysz się z bazą ani siecią.

Książka (źródło rozstrzygające): `zrodla/N_*.txt` = rozdział N Górska R. (red.), Choroby błony
śluzowej jamy ustnej, Edra 2023, znaczniki stron `[s.N]`. Część rozdziałów to warstwa tekstowa PDF
z przemieszanymi kolumnami — czytaj ze zrozumieniem. Twoja wiedza kliniczna też się liczy:
jeśli książka mówi coś sprzecznego z aktualną wiedzą, zaznacz to.

## Etap 1 (tylko arkusz)

Plik: `<p>/arkusz.md`. Rozwiąż każde pytanie samodzielnie, z książką. Zapisz
`<p>/odpowiedzi.txt` dokładnie w formacie z arkusza:
```
ID | litera | pewność(1-5) | uwaga
```
Uwaga obowiązkowa przy DWIE / BRAK / NIEJASNE / SPRZECZNE (z literami i 1 zdaniem + [s.N]).
Dodatkowo przy każdym pytaniu zapisz w `<p>/najblizszy.txt` linię `ID | litera najsilniejszego dystraktora`.
Po zapisaniu obu plików zakończ etap 1 i zgłoś „ETAP 1 GOTOWY”. Nie czekaj — etap 2 dostaniesz osobną wiadomością.

## Etap 2 (po otrzymaniu bloków)

Plik: `<p>/bloki.jsonl` (pytanie, opcje, klucz, bloki UFO 3.0 bez PIVOT). Standard UFO:
`STANDARD-UFO-3.0.md` (sekcje 1, 3, 6). Dla każdego pytania odpowiedz na 9 pytań kontrolnych:

1. Czy klucz jest jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego (+ [s.N]).
2. Twój najsilniejszy dystraktor z etapu 1 — czy akapit 1 Wyjaśnienia go odcina?
3. Czy któryś blok można usunąć bez straty?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka pomoże w innym pytaniu z tematu, czy powtarza Zasadę?
6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie ten element, przez który opcja jest fałszywa (z kwalifikatorem)?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności, nazewnictwo, aktualność)?
9. Czy któreś zdanie mówi mocniej niż książka („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku tylko częstym)?

Zapis: `<p>/recenzja.md` — tabela `id | 1 | 2 | … | 9` (OK albo zarzut ≤ 20 słów), pod tabelą lista
ZARZUTÓW KRYTYCZNYCH (pkt 1, 6, 8, 9) w formacie `ID — zarzut — dowód [s.N] „cytat”` oraz konkretna
propozycja poprawki (nowe brzmienie zdania / opcji). Zarzut bez propozycji jest mało warty.
Odpowiedź końcowa ≤ 150 słów: liczba pytań, liczba zarzutów krytycznych, 3 najpoważniejsze.
