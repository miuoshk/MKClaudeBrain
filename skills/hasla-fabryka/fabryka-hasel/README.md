# Fabryka haseł Kurs na LDEK

Komplet do wytwarzania haseł atlasu z jednego rozdziału podręcznika: instrukcja dla prowadzącego, cztery briefy dla agentów, skrypt z bramkami jakości, zapytania do banku pytań, wzory gotowych haseł. Powstał po przejściu tematu PER-05 (58 haseł, 73 karty) i odtwarza dokładnie tamten tryb pracy.

## Jak uruchomić

1. Wrzuć ten folder tam, gdzie pracuje model: do repo (np. `docs/hasla/fabryka/`) albo do folderu roboczego.
2. Sprawdź w `zrodla.md`, czy rozdział ma transkrypcję txt ze stronami.
3. Wklej modelowi prompt z `PROMPT-START.md`, uzupełniając temat i ścieżki.

Model sam czyta `ORKIESTRACJA.md` i prowadzi temat od listy haseł do raportu.

## Co jest w środku

| Plik | Do czego |
|---|---|
| `PROMPT-START.md` | prompt, który wklejasz, żeby odpalić temat |
| `ORKIESTRACJA.md` | instrukcja dla prowadzącego: kroki 0–8, bramki, zasady, koszt |
| `briefy/1-lista.md` | zlecenie: lista haseł z rozdziału |
| `briefy/2-pisanie.md` | zlecenie: pisanie haseł i kart |
| `briefy/3-weryfikacja.md` | zlecenie: niezależna recenzja |
| `briefy/4-audyt-pokrycia.md` | zlecenie: czy w rozdziale coś zostało bez hasła |
| `skrypty/fabryka.py` | walidacja, sprawdzarka kart, stan tematu, zatwierdzanie, paczka |
| `skrypty/sprawdz_karty.ts` | sprawdzarka kart na kodzie aplikacji (wymaga repo) |
| `sql/pytania.sql` | pobranie pytań tematu i ich wyjaśnień |
| `KONTRAKT.md` | format hasła i karty, jeden dla wszystkich przedmiotów |
| `zrodla.md` | gdzie leżą teksty źródłowe i czego brakuje |
| `wzory/` | cztery wzorcowe hasła, lista haseł PER-05, raport PER-05 |

## Skrypt

```
python3 skrypty/fabryka.py waliduj   <katalog> --strony 53-65
python3 skrypty/fabryka.py karty     <katalog>
python3 skrypty/fabryka.py stan      <katalog>
python3 skrypty/fabryka.py zatwierdz <katalog> --strony 53-65 --zrodlo "Górska wyd. 3.1, rozdz. 5" --pomin per-algorytmy-efp
python3 skrypty/fabryka.py paczka    <katalog> <plik.zip>
python3 skrypty/fabryka.py rozpakuj  <plik.zip> <katalog-docelowy>
```

- Tylko biblioteka standardowa Pythona 3.
- Sprawdzarka kart jest portem `features/flashcards/lib/matchAnswer.ts`. Zgodność z oryginałem sprawdzona na 730 przypadkach (wszystkie karty PER-05, ich warianty i przypadki brzegowe): zero różnic. Po zmianie `matchAnswer.ts` w aplikacji port trzeba zaktualizować.
- `zatwierdz` odmawia, gdy walidacja ma choć jeden błąd.

## Czego fabryka wymaga od otoczenia

- tekstu rozdziału ze znacznikami stron,
- odczytu banku pytań (albo gotowego `_pytania.json` i wyciągu wyjaśnień),
- wyszukiwarki,
- możliwości uruchamiania agentów (bez niej działa wolniej, z recenzją w osobnym przebiegu).

## Czego fabryka nie robi

- Nie transkrybuje podręczników. Rozdział musi już istnieć jako txt.
- Nie rysuje rycin.
- Nie importuje haseł do aplikacji. To robi importer z `03-PROMPTY-CURSOR-HASLA.md` (prompt 3).
- Nie zastępuje recenzji klinicznej. „Zatwierdzone" znaczy: zgodne z podręcznikiem i ze sprawdzonym piśmiennictwem.
