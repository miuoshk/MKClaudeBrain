# Karta korektora — chirurgia UFO 3.0, przejście utwardzające

Pierwsze przejście (pisarze) napisało bloki UFO 3.0 i wszystkie przechodzą bramki. Ślepa recenzja
próbki pokazała jednak wady w ok. 30% pytań: **blok mówi mocniej niż książka**, **mechanizm
rozstrzygający klucz nie ma pokrycia**, **komentarz do opcji mija jej fałszywy element**, zdarzają się
też wadliwe klucze. Twoje zadanie: przeczytać KAŻDE pytanie swoich partii i to naprawić. Nie piszesz
od nowa — korygujesz. Nie łączysz się z bazą. Katalog `/home/claude/chs`.

## Pliki

- Standard: `ref/STANDARD-UFO-3.0.md` (sekcje 1, 3, 6). Karty pisarzy: `ref/KARTA-CEM.md` (CEM) / `ref/KARTA-OWN.md` (autorskie) — zasady treści i klucza obowiązują dalej.
- Twoje partie: `praca/<p>.txt` (edytujesz tylko bloki UFO i PROJEKT; w CEM treści pytania nie ruszasz,
  poza wyjątkami z KARTA-CEM; w autorskich wolno poprawić treść z wierszem `zmiana-treści:`).
- Książka: `ksiazka/chsNN.txt`; błędy książki: `ref/POLA-MINOWE-CHS.md`.
- Uwagi ślepej recenzji: `recenzja/*-recenzja.md` — zrób `grep` po ID swoich partii. Każdą uwagę
  dla Twojego pytania rozpatrz: wprowadź albo odrzuć z powodem w PROJEKT (`recenzja: przyjęta/odrzucona — …`).

## Checklista na KAŻDE pytanie (bloki zdanie po zdaniu, z dowodami i książką obok)

1. **Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”, „najkorzystniejsza”,
   „zaleca się”, „wskazane” → blok nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna”, „nie da się”,
   „pobiera się”, i nie stawia strzałki `→` jak przy pewnym skutku.
2. **Opinia albo badanie ≠ reguła.** Odsetki z jednego badania, opinie części autorów, autorskie podziały
   → „opisuje się…”, „w obserwacjach…”, nigdy prawo ogólne w Zasadzie (bez „według autora/podręcznika”).
3. **Zdanie bez pokrycia** — mechanizm, skutek, „bo”, którego nie ma w dowodzie, trzonie, opcjach
   ani w książce → usuń albo dodaj prawdziwy `dowód:` (sprawdzaj `grep`, nie z pamięci). Fakt spoza
   książki konieczny dla klucza → `wiedza-ogólna:` i ostrożne sformułowanie.
4. **Kierunek i liczby** zgodne z dowodem; progi z jednostką („> 2 mm”, nie „drobne”).
5. **Komentarz do opcji obala dokładnie jej fałszywy element**, z jej kwalifikatorem i całym zdaniem
   (nie zamienia „częste” na „ciężkie”, nie pomija członu). W zestawach (T-ZEST jako SBA) komentarz
   wskazuje, które stwierdzenie wywraca zestaw; Wyjaśnienie omawia każde stwierdzenie, od którego
   zależy klucz.
6. **Klucz jedyny obronny?** Rozwiąż sam. Jeśli inna opcja broni się książką:
   - CEM: `spór-klucza: [siła …]` + rozstrzygnięcie wg KARTA-CEM (klucz podręcznikowy; zmiana treści
     tylko gdy oryginał nie ma jednej obronnej odpowiedzi — najmniejsza zmiana + `zmiana-treści:`);
   - autorskie: popraw treść opcji (z `zmiana-treści:`), żeby została jedna obronna.
   Zmiana klucza → przepisz bloki i dopisz `korekta: klucz <stary> → <nowy> — powód`.
7. **Typ:** jeśli wszystkie opcje to zestawy, a zestaw klucza = dokładnie zbiór prawdziwych stwierdzeń,
   a stwierdzenia mieszczą się w limicie 200 znaków — to ma być `statement_set` (blok STWIERDZENIA),
   nie SBA. W innych przypadkach SBA (T-ZEST) zostaje.
8. **PIVOT i akapit 1.** Twój najsilniejszy dystraktor ≠ PIVOT i wyraźnie bardziej kuszący → zmień PIVOT
   i akapit 1. Kwestia gustu → zostaw.
9. **Pułapka/Zasada.** Pułapka = Zasada od drugiej strony albo reguła bez pokrycia → usuń
   (`uwaga: Pułapka usunięta — …`). Zasada-wyliczanka → fiszka.

Nie poprawiaj na siłę. Pytanie bez wad zostaw bez zmian.

## Po każdej partii (z katalogu `/home/claude/chs`)

```
python3 tools/check_tresc.py <p> [--cem]
python3 tools/verify_chs.py praca/<p>.txt [--cem]
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md
```
(`--cem` dla partii cNN). Wszystkie 0 FAIL / 0 błędów / 0 ostrzeżeń verify; audyt bez WARN albo
z uzasadnieniem `uwaga: E0x — …`. Pliki tymczasowe tylko w `scratch/<twoja-nazwa>/`.

Dopisz do `raporty/korekta-<twoja-nazwa>.md` wiersz na partię:
`partia | pytań | poprawione | p1 siła | p2 opinia | p3 bez pokrycia | p4 liczby | p5 komentarz | p6 klucz (zmienione) | p7 typ | p8 pivot | p9 pułapka | uwagi recenzji przyjęte/odrzucone`
oraz listę `ID — zmiana klucza/treści (1 zdanie)`.

Zwróć ≤ 150 słów: tabela partii, zmienione klucze (ID + 1 zdanie), 3 najczęstsze typy poprawek.
