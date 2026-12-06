# Biologia z genetyką (stoma, rok 1): podręcznik BIO-01…07 (06.12.2026)

Darek / czat projektu. Zakres: tematy 1–7 (wstęp i parazytologia); genetyka (8–12) później.

## Wynik
- Repo KursNaLDEK: PR [#387](https://github.com/miuoshk/KursNaLDEK/pull/387) zmergowany za zgodą Darka (squash `c55bae8`): 7 rozdziałów ZENIT-MD v2 (43 sekcje, `bezPytan`), 73 hasła + 81 kart, 61 wycinków rycin, `czesci.json` (1: Metodyka obserwacji, 2: Parazytologia), walidator `scripts/podrecznik/check-biologia.ts`, stan w `docs/biologia/STAN-BIOLOGIA.md`.
- PR [#388](https://github.com/miuoshk/KursNaLDEK/pull/388) (reguły `quoteSources` dla Zarysu i Deryły): testy zielone, **czeka na merge** (Claude nie dostał zgody systemu uprawnień na scalenie).
- Produkcja (za zgodą Darka 13:49): tematy BIO-01…07 + `study_blocks` w istniejącym przedmiocie `stoma-biologia`; 81 kart (`flashcards`, widoczne od razu w Fiszkach), 73 hasła (status `draft`) z 158 powiązaniami, 7 rozdziałów (status `draft`, 43 sekcje, wszystkie z `concept_ids`, 73 hasła z kotwicą sekcji), części, 60 rycin (`figures` draft/quote, 180 plików w `podrecznik-ryciny/biologia/`), indeks wyszukiwania i karty-streszczenia haseł (73/70). Sumy md5 baza = pliki repo dla kart, haseł i rozdziałów.
- Do publikacji po podglądzie Darka (rozdziały, hasła, ryciny). Rycina `lit-bio-01-01` (zdjęcie mikroskopu z materiału zajęć) pominięta: nieznane źródło.

## Źródła treści
- BIO-01 wyłącznie z PDF materiału pomocniczego do zajęć 1. Gatunki [1] → Błaszkowska, Ferenc, Kurnatowski, *Zarys parazytologii medycznej* (Edra 2017); [2] → Deryło, *Parazytologia i akaroentomologia medyczna* (PWN 2002). Notatki studenckie wyznaczały zakres, fakty z książek (notatki miały błędy, np. postać inwazyjna Wuchereria).
- Seminaria 5–6 (ekologia pasożytów) bez pokrycia w książkach: Pojmańska T. 2002 (Wiad. Parazytol. 48(2)) jako [!POZA] z przypisem.
- Bez leczenia (nie ma go w zagadnieniach). Trichinella: Zarys podaje larwę mięśniową L2 (literatura L1) — stadium pominięte, uwaga w haśle.

## Jak (import bez klucza serwisowego)
- Klucza serwisowego nie ma ani Darek lokalnie, ani Miłosz; Claude nie przepisuje kluczy z panelu.
- Importery repo (`hasla:cards`, `hasla:import`, `podrecznik:import`, `podrecznik:figures --literatura`) uruchomione z atrapą klienta Supabase (selekty z bazy przez konektor jako fixtures, zapisy jako SQL, pliki rycin na dysk). Atrapa: `/home/claude/bio/mockdb/mock.ts` (sesja, nie w repo).
- Małe porcje (karty, pojęcia) przez konektor SQL. Duże (hasła, rozdziały, wiersze rycin) przez edytor SQL panelu Supabase w przeglądarce Darka: plik JSON zapisany na jego dysk mostem urządzenia, Darek wybiera go w doklejonym polu pliku, skrypt strony wkłada SQL do edytora i klika Run. Ryciny: pliki przekazane do pola „upload” w Storage (folder `biologia`). Treść nie przechodzi przez kontekst Claude.
- Pułapki: panel ostrzega „UPDATE bez WHERE” przy UPDATE z podzapytaniem (fałszywy alarm, sprawdzone 146/146 z WHERE); pliki wysyłane przez outputs sesji dostają chunk C2PA (w Storage są oryginały bez niego); szkicowe ryciny nie pokazują się nawet w podglądzie redakcji (KONTRAKT §5.1).

## Część 2 (06.12, po uwadze Darka): fabryka haseł i audyt rozdziałów

**Dlaczego:** pierwsza wersja haseł (PR #387) powstała poza fabryką haseł – odstępstwo od reguły 11 (`20-kurs-na-ldek/CLAUDE.md`). Naprawione w całości.

**Wynik:** 166 haseł (93 nowe, 73 przerobione), 481 kart, wszystkie `zatwierdzone`. Kroki ORKIESTRACJI 0–8 dla każdego tematu: lista z decyzjami → pisanie (agenci, grupy) → niezależna recenzja (PDF, piśmiennictwo) → audyt pokrycia źródła → bramka repo (`hasla:check`: bez numerów rycin cudzych książek, bez „podręcznik” o cudzych książkach, długości kart) → niezależna kontrola końcowa → decyzje prowadzącego → `fabryka.py zatwierdz` → `_raport.md`. Rozdziały BIO-01…07 porównane zdanie po zdaniu ze źródłem; ok. 120 niezgodności poprawionych.

**Najważniejsze błędy wykryte przez recenzje (przykłady):** furkocerkaria – czas odpadania ogona z gatunku ptasiego; celofan w metodzie Kato przypisany złym autorom; „4 jądra dojrzałej cysty E. histolytica” jako fakt Zarysu (Zarys: 1–4); trichrom „nie do oocyst” (Zarys pokazuje oocysty w trichromie); łańcuch „z jaja wychodzi L1” u nicieni (Zarys: L2 u glisty); wektory W. bancrofti z błędnymi epitetami z druku (zostały rodzaje); rozdziały: 4 zamiast 5 sposobów szkodliwości roztoczy (D 290), reguła 24 h przypisana KZM, „roztocze kurzu nie pasożytują”, odwrócone zdanie o enzymach antyoksydacyjnych, węgorek wśród geohelmintów, gametocyty jako postać inwazyjna.

**Błędy druku potwierdzone w PDF (korekty w ramkach POZA):** P. malariae „6–2” merozoitów, Leishmania „200–400 mln”, „samica i samiec” ssą krew (D 81), równanie katalazy, „Rhodinius”, „gruczoł korkowy”, „Wcinland/Katsudara”.

**Pliki robocze:** chmura sesji `/home/claude/bio/fab/` (briefy, `_weryfikacja-*`, `_audyt-pokrycia.md`, `_kontrola-koncowa.md`, `_raport.md` per temat, `_TODO-hasla.md` z decyzjami).

**Stan:** PR KursNaLDEK#389 (hasła + rozdziały) czeka na merge. Import na prod po zgodzie Darka: hasła jako `reviewed` (niewidoczne do `hasla:publish`), karty, rozdziały jako szkic, metadane ryciny lit-bio-01-01. Pełne `podrecznik:check` na prawdziwej bazie po imporcie. #388 (źródła cytatu rycin) nadal otwarty – nie blokuje podglądu.

## Część 3 (06.12, 16:04–16:45): merge i publikacja
- Merge: #388 (squash 0902958), #389 (squash 85886e4) po zielonym CI 15/15; w #389 dodatkowo rozdziały `status: published` i reguła źródła cytatu dla lit-bio-01-01 (z testem).
- Prod, runda 1: `farma_import_apply` (481 kart) + 8× `entries_import_apply` (166 haseł). Weryfikacja: 166 wpisów, md5(slug:content_hash) = payload, 526 powiązań kart, 1039 relacji.
- Prod, runda 2: indeks haseł (karty odpowiedzi, search, liczniki), `chapters_import_apply` + części, 61 rycin `published`, `hasla:publish` (166 → published). Weryfikacja: md5 rozdziałów = repo, 43 sekcje, figury 61/61 published, 3 pliki lit-bio-01-01 w Storage (rozmiary zgodne).
- Uwaga: pinezki z JSON rycin z literatury nie trafiają do bazy (importer literatury ustawia `pins: []`, katalog nie nadpisuje istniejących) – tak jest w całym projekcie; zdjęcie mikroskopu ma własne podpisy.
- Pełny `podrecznik:check` z kluczem serwisowym nie był możliwy; zrobiony na atrapie z danymi odczytanymi z prod (0 błędów).
