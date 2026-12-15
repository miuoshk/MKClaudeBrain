# Fabryka pytań — reguły (czytaj przed KAŻDYM batchem)

Skille: `ldek-fabryka` (generowanie), `ldek-eksport` (audyt + SQL), `hasla-fabryka` (hasła atlasu).

## Workflow batcha

generate → `audit_batch.py` (rozkład klucza, najdłuższa-poprawna, 16 rodzin SOURCE_VOICE) → blind review w osobnym oknie → `verify_source.py` → eksport SQL.

- `narzedzia/fabryka.py` (w repo mózgu): lokalny runner, ~15× taniej dzięki prompt cachingowi; do naprawy idą tylko pytania, które nie przeszły. Dane robocze w `$FABRYKA_DIR`, nie w repo.
- Pętla naprawcza: lista masek → regeneracja struktur opcji skryptem → przeliczenie opisów mutacji → poprawki uników w wierszu fałszu → długości klucza → `apply_plan.py` → solver hill-climbing → ponowne przeliczenie mutacji → cytaty w `verify_source.py`.
- `apply_plan.py` ma potwierdzony powtarzalny bug, więc obowiązkowy post-processing fix.
- T-ZEST tylko z zestawów z `zest_builder.py`. Pisane z ręki systematycznie oblewają audyt.
- `skills/ldek-fabryka/scripts/skan_meta_odwolan.py`: wyłapuje meta-odwołania ("zgodnie z materiałem", "materiał wymienia"). Nie mogą wystąpić.
- Przy obróbce banku: tyle agentów, ile trzeba, bez pilotaży. Naprawiamy, rozstrzygamy spory, kończymy batchem do wdrożenia.

## Styl CEM

- Typy: T-UZUP 36%, T-ZEST 30%, T-OCEN 25%.
- "Zaznacz" nie występuje w korpusie CEM; negacji nie piszemy wielkimi literami.
- Biasy modelu: +6,5 pp ku najdłuższej opcji, +16 pp ku "wszystkie wymienione". Pilnuj.
- Długość opcji porównuj w znakach (nie %). Przy porównaniach max używaj ostrego ">" i raportuj remisy osobno.

## Dystraktory

- ŻELAZNA ZASADA: poprawna nigdy nie jest najdłuższa. Długie, złożone dystraktory są mile widziane.
- 5 opcji zawsze; pytania z 4 opcjami (też uczelniane) dostają piąty dystraktor.
- Różnicuj "trucizny" w zestawach kombinatorycznych (reguła M5).
- "Wszystkie powyższe/poniższe" → "wszystkie wymienione".
- Opcje odwołujące się do innych liter ("A i B prawidłowe") są dozwolone; KNNP automatycznie wyłącza tasowanie. Blokada tasowania tylko gdy opcje odwołują się do innych odpowiedzi, nie gdy litery są częścią trzonu.
- Rozkład klucza 15–25% na literę: twarda blokada od 20 pytań; mniejsze batche = ostrzeżenie, gdy litery brak lub >40%.

## Wyjaśnienia (UFO = ustrukturyzowany feedback oceny)

- `explanation_blocks`: takeaway / correctReason / distractors + warianty concise/standard/remedial.
- Zero emoji, elegancko. Bez "haczyka".
- Nigdy "X, ale klucz mówi Y" / "Klucz egzaminacyjny: …; obecnie: …". Jeśli klucz jest nieaktualny, poprawiamy pytanie, żeby było prawdziwe dziś, i piszemy czyste bloki.
- Głos autorów ("X podaje", "Olszanecki podaje") przepisujemy na wiedzę wprost.

## Źródła pytań i ich traktowanie

- Trzy źródła: **CEM**, **autorskie**, **uczelnia**.
- CEM: importowane w oryginale, nic nie wyłączamy, oznaczane jako CEM. 100% blind review. Pytania, które CEM usunął, a my naprawiliśmy, zostają aktywne. Wadliwe/unieważnione z arkuszy: naprawiamy i wgrywamy ("robimy dobrą bazę, a nie sprzedajemy ludziom błędy").
- Banki CEM bez klucza: gdy podręcznik i aktualne wytyczne się rozjeżdżają, klucz = odpowiedź oczekiwana przez podręcznik/CEM; wyjaśnienie podaje stan wiedzy rzeczowo, bez asekuracji.
- Uczelnia (`source='uczelnia'`): zachowujemy brzmienie katedry, bo student musi się go nauczyć. Poprawiamy klucz/dystraktory tylko przy rażących błędach.
- Autorskie banki: targetowany blind review (flagi autora + niezweryfikowane cytaty + losowe 10% na rozdział; pełny rozdział, gdy >5% rozbieżności).
- Zachowawcza CEM: nowe pytania kierujemy do ZAC-xx lub END-xx wg tego, który podręcznik zawiera główny dowód.
- Arkusze CEM per sesja → baza CEM z dedupem i adnotacją sesji. Nie propagują się do przedmiotów uczelnianych.
- LDEW = de facto ten sam egzamin co LDEK; liczy się poprawna propagacja.
- Dedup: wyłączamy tylko duplikaty "toczka w toczkę" (ta sama treść i te same odpowiedzi). Warianty z innymi dystraktorami zostają.
- **ID nowych pytań KNNP z plików uczelnianych (Miłosz, 15.12.2026, kluczowe):** `<PREFIKS>-<kod pliku>-<X>`, gdzie X = numer pytania w pliku źródłowym (nie licznik w temacie). Kod pliku: `e<rok sesji>-<termin>` dla egzaminów, rozbojów i plików „Inne” traktowanych jak egzaminy (np. `MIKSTO-e2026-1-75`, `MIKSTO-r2026-1-12`), bazy `b1`, `mediclearn`. Pytania autorskie ze wspominek dostają ID wspominki. Self-numbering CTE dotyczy tylko starych banków z numeracją w temacie.
- Stary bank przedmiotu przy wgraniu nowego z plików katedry (mikrobiologia, 15.12.2026): duble nowych pytań wyłączamy (`is_active=false`, `duplicate_of` = nowe ID, wpis w `question_edits`), pytania odpowiadające pozycjom odrzuconym w nowym banku też wyłączamy, reszta idzie na UFO 3.0. Przed zmianą kopia w `private.questions_backup_<przedmiot>_<data>`.

## SQL / Supabase

- Opcje: JSONB, małe `a`–`e`; `correct_option_id` jako litera.
- Bez kolumny `difficulty`. Nie przypisuj `content_hash`.
- Wszystkie pytania NZ → `topic_id = 'NZ-01'`.
- Samonumerowanie (KRYTYCZNE): CTE z `COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0)` per topic + `ROW_NUMBER() OVER (PARTITION BY topic_id ORDER BY seq)`. Twarde numery startowe = kolizje, bo `question_count` liczy tylko aktywne.
- Poprawki: `skills/ldek-eksport/scripts/make_update_sql.py` (UPDATE pozycyjny; najpierw sprawdź `count(*)` tematu, jak każe nagłówek SQL). `to_sql.py` tworzy duplikaty.
- Dollar-quoting: `$E$…$E$` dla wyjaśnień; `$EXPL$`, gdy treść zawiera `$E$` z LaTeX.
- Apostrofy w pojedynczych cudzysłowach: `''`.
- Proste cudzysłowy `"` w polach JSON psują JSONB, więc zamieniaj na typograficzne.
- Zakaz `DELETE`/`DROP`/`TRUNCATE`. `ON CONFLICT DO UPDATE` nie rusza `is_active`. Na końcu `UPDATE topics SET question_count`.

## Pipeline TS→SQL

`extract.mjs` (zdejmuje typy, eval do JSON) → `generate.mjs` (SQL). Małe ID opcji, bez difficulty, bez emoji, markdown zostaje (RichContent), `imageUrl` → `is_active=false` + osobny UPDATE, identyczne duplikaty pomijamy, konflikty ID renumerujemy, `subject_id='[przedmiot]-[rok]-[track]'`, `topic_id`=prefiks+kod.
