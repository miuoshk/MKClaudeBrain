# Fizjologia LEK, blok „Pobudliwość i mięśnie”: wsad 2027-2, klucz prowadzących, filtr „tylko 2027” (2026-12-13)

## Decyzja Darka (12.12, 23:59)
Klucz zestawów prawda/fałsz z kolokwiów = klucz prowadzących (kartki z X). Gdy odbiega od nauki, wyjaśnienie mówi obie rzeczy: „Na zajęciach przyjmuje się: …” + „Według aktualnej fizjologii …”, a ogólne wyjaśnienie kończy akapit „Uwaga do klucza”. Pytania jednokrotnego wyboru (`-m1`) budujemy tylko ze zdań bezspornych (zgodnych i z kluczem, i z nauką).

## Dysk
- Plik ze zdjęciami (`… (zdjecia).pdf`) w koszu. Zostaje `FIZLEK-k_pobudliwosc_i_miesnie-2027-2.pdf` (przepisany na czysto, id `1sM9P6OZnmS6yYXt4VE5pb0KKG1uJiY4a`).

## Wsad (na produkcji od 13.12, za zgodą Darka 00:32)
- `wsad_new.sql`: 40 zestawów P/F `FIZLEK-k_pobudliwosc_i_miesnie-2027-2-136…175` (temat FIZLEK-SEM-S1, `true_false_multi`, aktywne, `tracks {lekarski}`), 40 pytań `…-m1` (FIZLEK-S1, `single_choice`, UFO 3.0), 40 wystąpień `question_occurrences` (batch 2027-2, rok 2027, pozycje jak w PDF), 80 powiązań `question_concepts` (Doczytaj).
- `wsad_sr.sql`: 9 zestawów 2027-1 przestawionych na klucz prowadzących (122, 123, 124, 126, 127, 129, 132, 133, 135; w 132 trzon „Skurcz tężcowy:” i zdanie „…jest maksymalna”, jak na kartce) + 5 przepisanych `-m1` (122, 125, 127, 133, 135); stan sprzed zmiany idzie do `question_edits` (source `FIZLEK-k1-2027-klucz-prowadzacych-2026-12-13`).
- Kontrola: walidator (`check_out.py`, odwzorowuje `explanation_blocks_valid_v3` i bramkę słów) 50/50 OK; ślepa recenzja 2 recenzentów: 45/45 `-m1` zgodne z kluczem na ślepo; 2 błędy merytoryczne i przeoczone spory poprawione (`korekta.md`).
- 36 spornych zdań w 24 zestawach (lista w JSON-ach, pole `dispute`).

## Tryb prawda/fałsz: filtr „tylko pytania z roku N”
- PR KursNaLDEK #403 (`kolos/filtr-roku`): kolumna `kolos_scopes.year_filters`, przełącznik „Wszystkie lata / Tylko 2027” na karcie zakresu, `kolosYear` w adresie sesji. CI zielone. Ogólne: działa dla każdego zakresu z ustawionymi latami.
- Migracja `kolos_filtr_roku` na prod (`fizjologia-lek-k1.year_filters = {2027}`), potem PR #403 zmergowany (squash ca57f47), deploy Vercel READY.

## Błędy w podręczniku S1 znalezione przy recenzji (poprawione 13.12)
- l. 481: hamowanie presynaptyczne „nie zmienia pobudliwości włókna presynaptycznego” → powinno być: neuronu postsynaptycznego.
- l. 242, 262, 295: Nav1.8 nie jest niskoprogowy (próg ok. –30 do –20 mV; niskoprogowy jest Nav1.9); w rozrusznikach OUN prąd przetrwały niosą też Nav1.6/Nav1.1/Nav1.2.

## Wykonanie i kontrola (13.12)
- Zapis: 80 pytań (40 P/F + 40 `-m1`), 40 wystąpień 2027-2, 80 powiązań z hasłami (0 pytań bez hasła), 9 zestawów + 5 `-m1` z 2027-1 przestawione (14 wpisów `question_edits`).
- Zgodność baza = pliki: md5 treści (trzon, opcje, klucz, wyjaśnienia, bloki) 94/94.
- `-m1`: 40/40 wyjaśnień wyrenderowanych z bloków przez trigger; constraint `explanation_blocks_valid` przeszedł przy zapisie.
- Filtr „tylko 2027” w bloku 1: 60 zestawów (2027-1: 20, 2027-2: 40) z 183 w bloku.
- Podręcznik FIZLEK-S1 1.0.1 przez `chapters_import_apply` (hash c9e957f0…, 12 sekcji), hasło `phys-lek-hamowanie-presynaptyczne` 1.0.1 i karta `fizlek-s1-k053` przez UPDATE; PR KursNaLDEK #404 zmergowany (6f3d648).
- Uwaga: hasło w bazie ma ręczną podmianę tekstu, `content_hash` hasła nie przeliczony (przy następnym `hasla:import` się wyrówna).
