# Fizjologia LEK, blok „Pobudliwość i mięśnie”: wsad 2027-2, klucz prowadzących, filtr „tylko 2027” (2026-12-13)

## Decyzja Darka (12.12, 23:59)
Klucz zestawów prawda/fałsz z kolokwiów = klucz prowadzących (kartki z X). Gdy odbiega od nauki, wyjaśnienie mówi obie rzeczy: „Na zajęciach przyjmuje się: …” + „Według aktualnej fizjologii …”, a ogólne wyjaśnienie kończy akapit „Uwaga do klucza”. Pytania jednokrotnego wyboru (`-m1`) budujemy tylko ze zdań bezspornych (zgodnych i z kluczem, i z nauką).

## Dysk
- Plik ze zdjęciami (`… (zdjecia).pdf`) w koszu. Zostaje `FIZLEK-k_pobudliwosc_i_miesnie-2027-2.pdf` (przepisany na czysto, id `1sM9P6OZnmS6yYXt4VE5pb0KKG1uJiY4a`).

## Wsad (przygotowany, czeka na zgodę na zapis do bazy)
- `wsad_new.sql`: 40 zestawów P/F `FIZLEK-k_pobudliwosc_i_miesnie-2027-2-136…175` (temat FIZLEK-SEM-S1, `true_false_multi`, aktywne, `tracks {lekarski}`), 40 pytań `…-m1` (FIZLEK-S1, `single_choice`, UFO 3.0), 40 wystąpień `question_occurrences` (batch 2027-2, rok 2027, pozycje jak w PDF), 80 powiązań `question_concepts` (Doczytaj).
- `wsad_sr.sql`: 9 zestawów 2027-1 przestawionych na klucz prowadzących (122, 123, 124, 126, 127, 129, 132, 133, 135; w 132 trzon „Skurcz tężcowy:” i zdanie „…jest maksymalna”, jak na kartce) + 5 przepisanych `-m1` (122, 125, 127, 133, 135); stan sprzed zmiany idzie do `question_edits` (source `FIZLEK-k1-2027-klucz-prowadzacych-2026-12-13`).
- Kontrola: walidator (`check_out.py`, odwzorowuje `explanation_blocks_valid_v3` i bramkę słów) 50/50 OK; ślepa recenzja 2 recenzentów: 45/45 `-m1` zgodne z kluczem na ślepo; 2 błędy merytoryczne i przeoczone spory poprawione (`korekta.md`).
- 36 spornych zdań w 24 zestawach (lista w JSON-ach, pole `dispute`).

## Tryb prawda/fałsz: filtr „tylko pytania z roku N”
- PR KursNaLDEK #403 (`kolos/filtr-roku`): kolumna `kolos_scopes.year_filters`, przełącznik „Wszystkie lata / Tylko 2027” na karcie zakresu, `kolosYear` w adresie sesji. CI zielone. Ogólne: działa dla każdego zakresu z ustawionymi latami.
- Migracja `20261213010000_kolos_filtr_roku` NIE jest jeszcze na prod (zablokował ją automat uprawnień, czeka na zgodę). Kolejność: migracja → merge PR. Merge bez migracji schowałby karty P/F we wszystkich przedmiotach.

## Błędy w podręczniku S1 znalezione przy recenzji (bez zmian, do poprawki)
- l. 481: hamowanie presynaptyczne „nie zmienia pobudliwości włókna presynaptycznego” → powinno być: neuronu postsynaptycznego.
- l. 242, 262, 295: Nav1.8 nie jest niskoprogowy (próg ok. –30 do –20 mV; niskoprogowy jest Nav1.9); w rozrusznikach OUN prąd przetrwały niosą też Nav1.6/Nav1.1/Nav1.2.
