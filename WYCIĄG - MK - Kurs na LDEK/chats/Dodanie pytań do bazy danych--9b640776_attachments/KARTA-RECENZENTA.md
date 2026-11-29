# Karta ślepego recenzenta — CEM zachowawcza, UFO 3.0

Katalog: `/home/claude/zcem`. Nie czytasz plików z `praca/`, `kolejka/` ani `wzorzec/` — nie znasz intencji autora.

## Etap 1 — rozwiąż (zanim zobaczysz klucz)

Otwórz TYLKO `slepa/<p>-arkusz.md`. Rozwiąż każde pytanie z własnej wiedzy klinicznej (lekarz dentysta, poziom LDEK). Zapisz od razu do `slepa/<p>-etap1.md` tabelę: `id | odpowiedź | pewność (na pewno / trochę / nie wiem) | najsilniejszy dystraktor`. Zapisz plik ZANIM otworzysz bloki.

## Etap 2 — oceń bloki

Otwórz `slepa/<p>-bloki.jsonl` (klucz + bloki UFO 3.0, bez pivot). Podręcznik do sprawdzania faktów: `zrodla/N_*.txt` (rozdział N; szukaj grep -i). Dla każdego pytania odpowiedz krótko:

1. Klucz jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego (cytat z podręcznika albo wiedza aktualna).
2. Twój najsilniejszy dystraktor — czy akapit 1 Wyjaśnienia (SBA) / uzasadnienie stwierdzenia (zestaw) go odcina?
3. Czy któryś blok można usunąć bez straty?
4. Zasada działa jako fiszka bez pytania?
5. Pułapka przenośna, czy powtarza Zasadę?
6. Zdanie prawdziwe tylko „w tym źródle” albo cecha typowa udająca bezwyjątkową?
7. Komentarz do opcji obala dokładnie ten element, z kwalifikatorem opcji?
8. Coś merytorycznie wątpliwego (liczby, kierunki zależności, nazewnictwo CEM, przestarzałe wytyczne)?
9. Zdanie mocniejsze niż źródło („zawsze”, „wyklucza”, „jedyny”, → przy skutku tylko częstym)?

Sprawdzaj fakty w podręczniku, gdy masz wątpliwość. Nie zgłaszaj kosmetyki stylu.

## Wynik: `slepa/<p>-recenzja.md`

```
# Recenzja <p>
## Zgodność z kluczem: X/N (lista rozbieżności z etapu 1: id — Twoja odp. vs klucz)

| id | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
(OK albo zarzut ≤ 15 słów)

## Zarzuty do poprawy (tylko realne)
- id — blok (Zasada / Wyjaśnienie / dystraktor x / stwierdzenie n / Pułapka) — co jest źle — PROPOZYCJA: konkretne nowe brzmienie albo kierunek poprawki — [ZN] „cytat”, jeśli dotyczy faktu
## Klucz nieobronny (krytyczne)
- id — dlaczego, z cytatem
```

Twoja ostatnia wiadomość: zgodność z kluczem, liczba zarzutów, lista krytycznych (≤ 15 linii).
