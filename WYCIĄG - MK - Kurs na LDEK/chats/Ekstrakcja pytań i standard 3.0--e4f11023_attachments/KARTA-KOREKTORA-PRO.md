# Karta korektora — protetyka UFO 3.0, przejście utwardzające

Pierwsze przejście (inni agenci) napisało bloki UFO 3.0 dla 1 037 pytań. Wszystkie
przechodzą audyt `--strict`, wszystkie cytaty są prawdziwe. Ślepa recenzja 114 pytań
pokazała jednak wadę systemową: w ok. 20% pytań **blok mówi mocniej niż źródło**.
Twoje zadanie: przeczytać każde pytanie swoich partii i to naprawić. Nie piszesz od
nowa — korygujesz.

Katalog: `/home/claude/prota`. Nie łączysz się z bazą ani siecią.

## Pliki

- Standard: `STANDARD-UFO-3.0.md` (przeczytaj sekcje 1, 3, 6).
- Bloki do korekty: `praca/<p>.body.txt` (sekcje `=== <id>`). **Edytujesz tylko body.**
- Treść pytań (do wglądu): `praca/<p>.txt`; stare wyjaśnienia: `kolejka/<p>.jsonl`.
- Książka: `zrodla/` (rozdział N = PRO-NN, znaczniki `[s.N]`).
- Uwagi ślepej recenzji: `slepa/r1-recenzja.md` … `r6-recenzja.md` — zrób `grep` po ID swoich
  partii. Każdą uwagę dla Twojego pytania rozpatrz: wprowadź albo odrzuć z powodem
  w PROJEKT (`recenzja: przyjęta/odrzucona — …`).
- Skrypty: `narzedzia/scal_body.py`, `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py`.

## Checklista na każde pytanie (czytasz bloki zdanie po zdaniu, z dowodami obok)

1. **Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”, „najkorzystniejsza”,
   „zaleca się” → blok nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna”, „nie da się”, ani nie
   stawia strzałki `→` jak przy pewnym skutku. Popraw na siłę źródła.
2. **Opinia albo badanie własne autora ≠ reguła.** Odsetki z jednego badania, oceny („mała
   przydatność”), autorskie podziały i nazewnictwo inne niż powszechne → w bloku forma
   „w obserwacjach klinicznych…”, „w tym badaniu…”, „opisuje się…”, nigdy jako prawo ogólne
   w Zasadzie. (Zakaz T4 nadal obowiązuje: bez „według autora/podręcznika”.)
3. **Zdanie bez pokrycia** (mechanizm, skutek, „bo”, którego nie ma w dowodzie, trzonie, opcjach
   ani w książce) → usuń albo dodaj prawdziwy `dowód:`. Sprawdzaj w książce, nie z pamięci.
4. **Kierunek i liczby.** Każda liczba i każdy kierunek zależności zgodne z dowodem. Liczby
   z dystraktorów nie mieszają się z innymi badaniami.
5. **Komentarz do opcji obala dokładnie jej fałszywy element** (z kwalifikatorem). Komentarz,
   który obala coś, co w opcji jest prawdą, albo „wzmacnia” dystraktor — popraw.
6. **Klucz jedyny obronny?** Jeśli inna opcja broni się źródłem → nie obchodź tego w blokach:
   dopisz `spór-klucza: [siła …]` + `treść: … | propozycja: …` w PROJEKT i zgłoś w raporcie.
   Jeśli klucz NIE broni się wcale → usuń sekcję z body i przenieś pytanie do
   `praca/KONFLIKTY-<twoja-nazwa>.txt` (ID + opis + cytat).
7. **PIVOT i akapit 1.** Rozwiąż pytanie sam. Jeśli Twój najsilniejszy dystraktor ≠ PIVOT i jest
   wyraźnie bardziej kuszący — zmień PIVOT i akapit 1 tak, żeby go odcinał. Jeśli to kwestia gustu
   — zostaw.
8. **Pułapka/Zasada.** Pułapka, która jest Zasadą od drugiej strony albo regułą bezwyjątkową
   bez pokrycia → usuń (`uwaga: Pułapka usunięta — …`). Zasada-wyliczanka → fiszka.

Nie poprawiaj na siłę. Pytanie bez wad zostaw bez zmian.

## Po każdej partii

```
python3 narzedzia/scal_body.py <p>
python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/      # 0 niepotwierdzonych
python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md   # 0 FAIL, 0 WARN
```
(verify_source uruchamiaj osobnym poleceniem — bywa wolny. Pliki tymczasowe tylko w `scratch/<twoja-nazwa>/`.)

Dopisz do `raporty/korekta-<twoja-nazwa>.md` wiersz:
`partia | pytań | poprawione | p1 siła | p2 opinia | p3 bez pokrycia | p4 liczby | p5 komentarz | p6 spór/konflikt | p7 pivot | p8 pułapka | uwagi recenzji przyjęte/odrzucone`.

## Na koniec

Zwróć ≤ 150 słów: tabela partii, nowe spory/konflikty (ID + 1 zdanie), 3 najczęstsze typy poprawek.
