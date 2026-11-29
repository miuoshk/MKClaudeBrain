# Prompty do Cursora — wersja 2, scalona

**Ten plik zastępuje wszystkie poprzednie.** `PROMPTY-CURSOR-CEM.md`,
`POPRAWKI-PO-REKONESANSIE.md` i `POPRAWKA-2-SOURCE-EXAM.md` są nieaktualne —
wszystko z nich jest tutaj, już poprawione. Nie wracaj do tamtych.

Kontekst i uzasadnienia: `PLAN-CEM-IMPLEMENTACJA.md` (wrzuć do repo
jako `docs/PLAN-CEM.md`).

---

## Gdzie jesteś

| Krok | Stan |
|---|---|
| 0 · otwarcie | zrobione |
| 1 · rekonesans | zrobione |
| 1B · `source_exam` | zrobione — werdykt: normalizujemy, nie dublujemy |
| 2 · migracja | zrobione |
| 3 · funkcje, RLS, licznik admina | zrobione **oprócz seeda poczekalni** |
| 4 · backfill | zrobione — 8917 / 4579 / 854 |
| 4B-A · źródła referencyjne | zrobione |
| 4B-B · `reserve_bucket` generowany | zrobione — 0 niezgodnych, 30,3% |
| 5 · wykluczenie poczekalni | zrobione (gałąź, nie `main`) |
| 10-15 · UI, ANTARES, statystyki | zrobione lokalnie |
| **16b · domknięcie** | **← TU JESTEŚ, patrz na koniec pliku** |
| 3b · seed poczekalni | wisi — blokowane przez merge KROKU 5 |
| 4B-C · trigger | wisi — nigdy nie zaraportowany |
| 15b · backfill `ref_*` | wisi — bez tego karta startuje pusta |
| 7-9 · import CEM i panel | czeka na **pierwszy arkusz od Ciebie** |

Zasady na całość: jeden krok = jeden PR, po każdej fazie krok kontrolny,
kroki **[BRAMKA]** wymagają Twojej decyzji.

### Zasada naczelna: jedna funkcja, dwie osie

To nie są dwie różne funkcjonalności. To **jedna** funkcjonalność — filtr po
pochodzeniu pytania — tylko każdy produkt ma inne **źródło referencyjne**,
czyli ten zbiór pytań, na którym studentowi naprawdę zależy:

| produkt | źródła referencyjne | etykieta w UI | co to znaczy dla studenta |
|---|---|---|---|
| `ldek`, `ldew` | `{cem}` | „CEM" | oficjalne arkusze egzaminu państwowego |
| `knnp` | `{uczelnia, cem}` | „Z egzaminów" | pytania z prawdziwych egzaminów z poprzednich lat |
| `osce` | `{}` | — | filtr się nie pokazuje |

Student anatomii na drugim roku chce „pytania, które realnie były na egzaminie",
i jest mu obojętne, czy przyszły z kolokwium SUM czy ze starego arkusza LDEK.
Student przed LDEW chce wyłącznie CEM. **To jest ten sam mechanizm z inną stałą.**

Dlatego `knnp` bierze OBA źródła egzaminacyjne. Gdyby brał tylko `uczelnia`,
te 854 pytania z etykietą LDEK nie należałyby do żadnego segmentu — ani do
referencyjnych, ani do autorskich — i wypadłyby z filtra bez śladu.

Trzecia oś zostaje darmo: jak kiedyś zaczniecie pisać własne pytania do anatomii,
segment „Autorskie" w KNNP zacznie się sam wypełniać. Nic nie trzeba włączać.

**Sekcja „Egzaminy CEM" (całe arkusze na czas) to osobna sprawa** — specyficzna
dla CEM, pokazuje się tylko w `ldek`/`ldew`. Kolokwium uczelniane nie ma formatu,
który da się odtworzyć jako arkusz na czas.

### Drugie rozróżnienie: infrastruktura ≠ rollout

To jedna platforma, ale **dwa różne kursy** o różnym tempie:

| | KNNP (studenci na roku) | Kurs na LDEK / LDEW |
|---|---|---|
| infrastruktura | **jest** — kolumny, liczniki, funkcje | **jest** |
| widoczne dla użytkownika | **nie, jeszcze nie** | **tak, to jest cel** |

Dla KNNP wszystko liczy się w tle: `source` jest wypełniony, `question_count_ref`
przeliczany, `reference_sources('knnp')` zdefiniowane. Ale **żaden student KNNP
nie widzi ani jednego nowego piksela.** Siatka przedmiotów, siatka tematów,
sesja, statystyki — bajt w bajt jak dziś.

W kodzie są więc DWA osobne pojęcia i nie wolno ich mylić:

- `referenceSources(product)` — **infrastruktura**: co dla tego produktu liczy się
  jako referencyjne. Zdefiniowane dla `knnp` też.
- `isSourceFilterLive(product)` — **rollout**: czy filtr jest w ogóle renderowany.
  Dziś tylko `ldek`, `ldew`.

Włączenie KNNP w przyszłości = dopisanie `'knnp'` do jednej listy. Bez migracji,
bez przeliczania, bez dotykania UI — liczniki będą już gotowe i ciepłe.

**Kolejność w Fazie 0 jest sztywna:** migracja → funkcje → poczekalnie →
backfill. Backfill woła funkcję `refresh_cem_repeat_counts`, więc odpalony
wcześniej po prostu się wywali.

---

## KROK 2 — migracja schematu

```
Zadanie: migracja schematu pod ustrukturyzowane pochodzenie pytań.
ZERO zmian w UI, zero zmian w zachowaniu aplikacji.

Ustalenia z rekonesansu, które są tu już uwzględnione — nie poprawiaj ich:
- kolumna z treścią pytania nazywa się "text", NIE "question_text";
  cudzysłowy wokół "text" są obowiązkowe, bo to też nazwa typu
- nie ma folderu supabase/migrations; konwencja to scripts/YYYY-MM-DD-nazwa.sql
- enum ma TRZY wartości, bo w bazie są trzy pochodzenia: fabryka (8273),
  oficjalny arkusz (854), kolokwia uczelniane (4579)
- cem_question_occurrences.question_number jest NULLOWALNY, bo dla pytań
  backfillowanych nie znamy pozycji w arkuszu

Utwórz scripts/2026-08-21-cem-source.sql z DOKŁADNIE tą treścią:

BEGIN;

CREATE TYPE public.question_source AS ENUM ('own', 'cem', 'uczelnia');

ALTER TABLE public.questions
  ADD COLUMN source              public.question_source NOT NULL DEFAULT 'own',
  ADD COLUMN first_seen_session  text,
  ADD COLUMN repeat_count        smallint NOT NULL DEFAULT 0,
  ADD COLUMN reserve_bucket      smallint,
  ADD COLUMN explanation_status  text NOT NULL DEFAULT 'reviewed';

ALTER TABLE public.questions
  ADD CONSTRAINT questions_explanation_status_chk
  CHECK (explanation_status IN ('missing', 'draft', 'reviewed'));

UPDATE public.questions
SET reserve_bucket = (abs(hashtext(id)::bigint) % 100)::smallint
WHERE reserve_bucket IS NULL;

ALTER TABLE public.questions ALTER COLUMN reserve_bucket SET NOT NULL;

-- kolumna nazywa sie "text" (nie question_text) — cudzyslowy sa obowiazkowe
ALTER TABLE public.questions
  ADD COLUMN content_hash text
  GENERATED ALWAYS AS (
    md5(lower(regexp_replace("text", '[^[:alnum:]]+', '', 'g')))
  ) STORED;

CREATE INDEX questions_content_hash_idx ON public.questions (content_hash);
CREATE INDEX questions_topic_source_active_idx
  ON public.questions (topic_id, source, is_active);

CREATE TABLE public.cem_sessions (
  id              text PRIMARY KEY,
  product         text    NOT NULL,
  short_code      text    NOT NULL UNIQUE,
  label           text    NOT NULL,
  ordinal         integer,
  held_on         date,
  total_questions integer NOT NULL DEFAULT 0,
  is_published    boolean NOT NULL DEFAULT false,
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX cem_sessions_product_ordinal_idx
  ON public.cem_sessions (product, ordinal) WHERE ordinal IS NOT NULL;

ALTER TABLE public.questions
  ADD CONSTRAINT questions_first_seen_fk
  FOREIGN KEY (first_seen_session) REFERENCES public.cem_sessions(id);

ALTER TABLE public.questions
  ADD CONSTRAINT questions_source_coherence_chk
  CHECK (source = 'cem' OR first_seen_session IS NULL);

CREATE TABLE public.cem_question_occurrences (
  cem_session_id  text    NOT NULL REFERENCES public.cem_sessions(id) ON DELETE CASCADE,
  question_id     text    NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  question_number integer,
  PRIMARY KEY (cem_session_id, question_id)
);

CREATE UNIQUE INDEX cem_occ_session_number_idx
  ON public.cem_question_occurrences (cem_session_id, question_number)
  WHERE question_number IS NOT NULL;

CREATE INDEX cem_occ_question_idx ON public.cem_question_occurrences (question_id);

ALTER TABLE public.topics
  ADD COLUMN is_inbox           boolean NOT NULL DEFAULT false,
  ADD COLUMN question_count_cem integer NOT NULL DEFAULT 0;

ALTER TABLE public.profiles
  ADD COLUMN protect_cem_pool        boolean NOT NULL DEFAULT true,
  ADD COLUMN default_question_source text    NOT NULL DEFAULT 'all';

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_default_source_chk
  CHECK (default_question_source IN ('all', 'cem', 'own'));

ALTER TABLE public.topic_mastery_cache
  ADD COLUMN cem_total   integer NOT NULL DEFAULT 0,
  ADD COLUMN cem_seen    integer NOT NULL DEFAULT 0,
  ADD COLUMN cem_correct integer NOT NULL DEFAULT 0;

ALTER TABLE public.study_sessions
  ADD COLUMN source_filter text NOT NULL DEFAULT 'all';

COMMENT ON COLUMN public.questions.source IS
  'Rodzaj pochodzenia: own (fabryka) | cem (oficjalny arkusz) | uczelnia (kolokwium). Zrodlo prawdy dla filtrow i statystyk.';
COMMENT ON COLUMN public.questions.source_exam IS
  'Historyczna etykieta zrodla, wolny tekst. Zostaje jako slad audytowy i dla pytan uczelnianych. Dla source = cem miarodajne jest first_seen_session -> cem_sessions.';
COMMENT ON COLUMN public.questions.source_code IS
  'Kod/licznik w zrodle. NIE jest numerem pytania w arkuszu - nie parsuj z niego cem_question_occurrences.question_number.';

COMMIT;

Napisz też scripts/2026-08-21-cem-source-down.sql, cofający to w odwrotnej
kolejności: DROP CONSTRAINT → DROP INDEX → DROP COLUMN → DROP TABLE → DROP TYPE.

Ten SQL jest przetestowany na PostgreSQL 16 na makiecie z realnym zestawem
kolumn questions z produkcji. Jeśli coś się nie wykona — zgłoś mi błąd,
nie "napraw" go po swojemu.

PRZY OKAZJI, osobnym commitem w tym samym PR-ze: supabase-schema.sql,
docs/ARCHITECTURE.md, docs/SUPABASE.md i docs/KodyPrzedmiotow.md nadal
wymieniają kolumnę questions.difficulty, której na produkcji nie ma.
Usuń ją z tych czterech plików, commit opisany
"docs: usunięcie nieistniejącej kolumny difficulty".
To jedyny wyjątek od zasady "nic poza zakresem" — dokumentacja kłamiąca
o schemacie jest przyczyną dokładnie tego zamieszania, które właśnie mieliśmy.

Nie dotykaj w tym PR-ze żadnego pliku .ts ani .tsx.
```

---

## KROK 3 — funkcje, poczekalnie, RLS, naprawa licznika

```
Zadanie: funkcje pomocnicze, tematy-poczekalnie, RLS i naprawa istniejącego
licznika. Ciąg dalszy poprzedniego PR-a. Nadal zero zmian w UI.

1. scripts/2026-08-21-cem-functions.sql — dokładnie ta treść:

CREATE OR REPLACE FUNCTION public.refresh_topic_counts(p_topic_ids text[])
RETURNS void LANGUAGE sql SECURITY DEFINER AS $$
  UPDATE public.topics t
  SET question_count     = c.total,
      question_count_cem = c.cem
  FROM unnest(p_topic_ids) AS ids(topic_id)
  CROSS JOIN LATERAL (
    SELECT COUNT(*) FILTER (WHERE q.is_active)                      AS total,
           COUNT(*) FILTER (WHERE q.is_active AND q.source = 'cem') AS cem
    FROM public.questions q
    WHERE q.topic_id = ids.topic_id
  ) c
  WHERE t.id = ids.topic_id;
$$;

CREATE OR REPLACE FUNCTION public.refresh_cem_repeat_counts()
RETURNS void LANGUAGE sql SECURITY DEFINER AS $$
  UPDATE public.questions q
  SET repeat_count = COALESCE(o.n, 0)
  FROM (SELECT question_id, COUNT(*)::smallint AS n
        FROM public.cem_question_occurrences GROUP BY question_id) o
  WHERE q.id = o.question_id AND q.repeat_count IS DISTINCT FROM o.n;
$$;

2. scripts/2026-08-21-cem-inbox-topics.sql — poczekalnie.
   NIE wpisuj listy przedmiotów z ręki. Jest ich 12, część nie ma jeszcze
   tematów, więc nie da się wyprowadzić prefiksu. Generuj z subjects:

-- generowany z subjects, bez wpisywania listy z reki
INSERT INTO public.topics (id, subject_id, display_order, name, question_count, is_inbox)
SELECT 'INBOX--' || s.id, s.id, -1, 'Do przypisania (CEM)', 0, true
FROM public.subjects s
WHERE s.product = 'ldew'
ON CONFLICT (id) DO UPDATE
  SET is_inbox = true, display_order = -1, name = EXCLUDED.name;

   Sprawdzone: daje 12 wierszy, jest idempotentne, nie dotyka knnp ani osce.
   Celowo tylko ldew: 854 pytania CEM, które już są w bazie, siedzą na tematach
   knnp i są JUŻ przypisane — nie potrzebują poczekalni. Gdy kiedyś będziecie
   importować arkusze LDEK/LEK dla knnp, dopiszecie poczekalnie dla knnp
   tym samym zapytaniem ze zmienionym product.
   ID poczekalni jest brzydkie i to jest celowe — ma się rzucać w oczy
   w każdym logu i każdym dumpie.

3. scripts/2026-08-21-cem-rls.sql — polityki:

ALTER TABLE public.cem_sessions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cem_question_occurrences  ENABLE ROW LEVEL SECURITY;

CREATE POLICY cem_sessions_read ON public.cem_sessions
  FOR SELECT TO authenticated USING (is_published = true);

CREATE POLICY cem_occ_read ON public.cem_question_occurrences
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM public.cem_sessions s
            WHERE s.id = cem_session_id AND s.is_published)
  );

Zapis wyłącznie przez service_role_key, jak reszta operacji admina.

4. NAPRAW ISTNIEJĄCY LICZNIK.
   features/admin/server/syncTopicQuestionCount.ts (linia ~20) robi .update
   na topics.question_count. Po tej migracji będzie nadpisywał licznik
   i zostawiał question_count_cem nieaktualny — cichy rozjazd, który wyjdzie
   dopiero na froncie.

   Przepisz go tak, żeby zamiast własnego .update wołał RPC refresh_topic_counts
   z tablicą tematów. Jedno źródło prawdy dla obu liczników.
   Znajdź wszystkie miejsca wołające syncTopicQuestionCount i sprawdź,
   czy przekazują komplet tematów.
```

---

## KROK 4 — backfill istniejących danych

```
Zadanie: backfill kolumny source z istniejącej etykiety source_exam.
Wymaga KROKÓW 2 i 3 — backfill woła refresh_cem_repeat_counts.

Kontekst: source_exam trzyma ten sam sens co nowa kolumna source, tylko jako
wolny tekst. Normalizujemy to, zamiast trzymać dwie prawdy o tym samym.

Utwórz scripts/2026-08-21-cem-backfill.sql:

BEGIN;

-- 1. sesje CEM z etykiet source_exam
INSERT INTO public.cem_sessions (id, product, short_code, label, is_published)
SELECT DISTINCT
  lower((regexp_match(q.source_exam,'^(LDEK|LDEW|LEK)'))[1]) || '-' ||
    (regexp_match(q.source_exam,'([0-9]{4})'))[1] || '-s' ||
    (regexp_match(q.source_exam,'sesja ([0-9]+)'))[1],
  lower((regexp_match(q.source_exam,'^(LDEK|LDEW|LEK)'))[1]),
  CASE (regexp_match(q.source_exam,'^(LDEK|LDEW|LEK)'))[1]
       WHEN 'LDEK' THEN 'd' WHEN 'LDEW' THEN 'w' ELSE 'l' END ||
    right((regexp_match(q.source_exam,'([0-9]{4})'))[1],2) || 's' ||
    (regexp_match(q.source_exam,'sesja ([0-9]+)'))[1],
  q.source_exam,
  false
FROM public.questions q
WHERE q.source_exam ~ '^(LDEK|LDEW|LEK) [0-9]{4} sesja [0-9]+$'
ON CONFLICT (id) DO NOTHING;

-- 2. oznacz pytania CEM
UPDATE public.questions q
SET source = 'cem',
    first_seen_session = s.id
FROM public.cem_sessions s
WHERE q.source_exam = s.label
  AND q.source_exam ~ '^(LDEK|LDEW|LEK) [0-9]{4} sesja [0-9]+$';

-- 3. oznacz pytania uczelniane
UPDATE public.questions
SET source = 'uczelnia'
WHERE source_exam IS NOT NULL
  AND source_exam !~ '^(LDEK|LDEW|LEK) [0-9]{4} sesja [0-9]+$';

-- 4. wystąpienia — BEZ question_number, bo source_code go nie zawiera wiarygodnie
INSERT INTO public.cem_question_occurrences (cem_session_id, question_id, question_number)
SELECT q.first_seen_session, q.id, NULL
FROM public.questions q
WHERE q.source = 'cem' AND q.first_seen_session IS NOT NULL
ON CONFLICT DO NOTHING;

SELECT public.refresh_cem_repeat_counts();

COMMIT;

Regex jest przetestowany na etykietach z Twojego rekonesansu:
'Egzamin anatomia LEK SUM 2021 (ANATLEK e2021-1)' poprawnie NIE łapie się
jako CEM, mimo że zawiera słowo LEK. 'LDEK 2024 sesja 1' i 'LDEW 2024 sesja 1'
dają różne short_code (d24s1, w24s1) — pierwsza wersja skracania dawała
kolizję na kolumnie UNIQUE.

TRZY RZECZY, KTÓRYCH NIE ROBISZ:

1. NIE parsuj question_number z source_code. HISLEK-e2023-1-282 to licznik
   wewnętrzny, nie pozycja w arkuszu (arkusz ma ~200 pytań). Zostaw NULL.
2. NIE kasuj source_exam ani source_code. Zostają jako ślad audytowy
   i jako jedyne źródło informacji dla pytań uczelnianych.
3. NIE scalaj duplikatów, które ten backfill ujawni. To samo pytanie
   w LDEK 2020 i LDEK 2023 to dziś DWA wiersze, każdy z własną historią FSRS
   u użytkowników. Scalenie kasuje komuś postęp. Ma być RAPORT, nie akcja.

PO backfillu odpal i wklej mi surowe wyniki:

  SELECT source, count(*) FROM questions GROUP BY 1 ORDER BY 2 DESC;
  -- oczekiwane mniej więcej: own 8273, uczelnia 4579, cem 854

  SELECT count(*) FROM cem_sessions;   -- oczekiwane 14

  SELECT s.label, count(*) FROM questions q
  JOIN cem_sessions s ON s.id = q.first_seen_session
  GROUP BY 1 ORDER BY 1;

  SELECT count(*) FROM questions WHERE source_exam IS NOT NULL AND source = 'own';
  -- MUSI być 0; jeśli nie, regex coś przepuścił

RAPORT DUPLIKATÓW — osobne zapytanie, wynik wklej w całości:

  SELECT content_hash, count(*) AS wystapien,
         array_agg(id ORDER BY id) AS pytania,
         array_agg(DISTINCT first_seen_session) AS sesje
  FROM questions
  WHERE source = 'cem' AND is_active
  GROUP BY content_hash
  HAVING count(*) > 1
  ORDER BY 2 DESC;

Nic z tym nie rób. To dana wejściowa do decyzji, którą podejmę ja.
```

---

## KROK 3b — zaległy seed poczekalni

Nie został nałożony w KROKU 3. Robimy go teraz, bo **pusta poczekalnia to
darmowy test szczelności KROKU 5** — nie ma w niej ani jednego pytania,
więc nie może nic wyciec, a jeśli kafelek gdzieś wyskoczy, znalazłeś dziurę
za zero ryzyka.

```
Zadanie: nałóż zaległy seed poczekalni i sprawdź szczelność KROKU 5.

1. Zanim nałożysz — potwierdź, że KROK 5 jest naprawdę skończony.
   Tabelka: wszystkie miejsca z listy KROKU 5, przy każdym czy filtr
   is_inbox = false jest w kodzie (plik:linia) czy nie.
   Osobno i wprost: czy funkcja SQL due_review_question_ids została zmieniona?
   Pokaż jej aktualną definicję przez pg_get_functiondef. Filtr w TypeScripcie
   jej nie dotyczy — jeśli jej nie ruszałeś, to jest dziura.

2. UWAGA, PUŁAPKA NA SIATCE PRZEDMIOTÓW. Karta przedmiotu pokazuje
   "383 pytania · 16 działów". Ten drugi licznik to COUNT po tematach.
   Po seedzie poczekalnia doda się jako siedemnasty dział, jeśli to zliczanie
   nie ma warunku is_inbox = false.

   Znajdź KAŻDE miejsce, które liczy działy przedmiotu (COUNT po topics,
   .length na tablicy tematów, "N działów" w UI) i sprawdź, czy odcina
   poczekalnię. To jest inne miejsce niż SELECT listy tematów — łatwo
   je przeoczyć, bo lista może już filtrować, a licznik nie.

3. Nałóż scripts/2026-08-21-cem-inbox-topics.sql (z KROKU 3).
   Potem: SELECT count(*) FROM topics WHERE is_inbox;   -- ma być 12

4. Wejdź w UI jako student i przejrzyj wszystkie 12 przedmiotów LDEW:
   - kafelek "Do przypisania (CEM)" nie może się pojawić w siatce tematów
   - licznik działów na karcie przedmiotu musi być taki sam jak przed seedem
     (zapisz go PRZED, porównaj PO)
   Jeśli nie masz jak kliknąć — powiedz, a nie zgaduj.

5. Sprawdź, że KNNP nie dostał ani jednej poczekalni:
   SELECT count(*) FROM topics t JOIN subjects s ON s.id=t.subject_id
   WHERE t.is_inbox AND s.product <> 'ldew';   -- ma być 0
```

---

## KROK 4B — poprawki schematu przed UI

Dwie rzeczy w jednym PR-ze: uogólnienie na źródła referencyjne (A)
i naprawa `reserve_bucket` (B). Obie dotyczą kolumn, których nic jeszcze
nie czyta — dlatego robimy je teraz, a nie za dwa tygodnie.

### 4B-A — źródła referencyjne

```
Zadanie: uogólnij mechanizm z "CEM" na "źródło referencyjne produktu".
Wymaga KROKÓW 2-4.

Powód: to nie są dwie funkcje. Student KNNP chce filtrować po pytaniach
z prawdziwych egzaminów (uczelnianych ORAZ ze starych arkuszy LDEK, które
u nas siedzą na tematach KNNP), student LDEW chce filtrować po CEM.
Ten sam mechanizm, inna stała.

NAJPIERW odpal i wklej mi to — chcę wiedzieć, czy oś w KNNP ma sens:

  SELECT s.product, q.source, count(*)
  FROM questions q
  JOIN topics t   ON t.id = q.topic_id
  JOIN subjects s ON s.id = t.subject_id
  WHERE q.is_active
  GROUP BY 1,2 ORDER BY 1, 3 DESC;

  SELECT DISTINCT product FROM subjects ORDER BY 1;
  SELECT current_product, count(*) FROM profiles GROUP BY 1;

docs/ARCHITECTURE.md twierdzi, że profiles.current_product przyjmuje
'knnp'/'ldek', a subjects.product 'knnp'/'osce'/'ldew'. To się nie składa.
Muszę wiedzieć, co jest naprawdę, zanim oprzemy na tym bramkę.

POTEM utwórz scripts/2026-08-21-reference-sources.sql:

BEGIN;

-- Zrodla REFERENCYJNE produktu: ZBIOR, nie pojedyncza wartosc.
-- knnp bierze i uczelniane, i te z arkuszy LDEK — dla studenta na roku
-- jedno i drugie to "pytania z prawdziwego egzaminu".
CREATE OR REPLACE FUNCTION public.reference_sources(p_product text)
RETURNS public.question_source[]
LANGUAGE sql IMMUTABLE AS $$
  SELECT CASE p_product
    WHEN 'ldek' THEN ARRAY['cem']::public.question_source[]
    WHEN 'ldew' THEN ARRAY['cem']::public.question_source[]
    WHEN 'knnp' THEN ARRAY['uczelnia','cem']::public.question_source[]
    ELSE ARRAY[]::public.question_source[]
  END;
$$;

ALTER TABLE public.topics RENAME COLUMN question_count_cem TO question_count_ref;
ALTER TABLE public.topic_mastery_cache RENAME COLUMN cem_total   TO ref_total;
ALTER TABLE public.topic_mastery_cache RENAME COLUMN cem_seen    TO ref_seen;
ALTER TABLE public.topic_mastery_cache RENAME COLUMN cem_correct TO ref_correct;

ALTER TABLE public.profiles DROP CONSTRAINT profiles_default_source_chk;
UPDATE public.profiles SET default_question_source = 'reference'
  WHERE default_question_source = 'cem';
ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_default_source_chk
  CHECK (default_question_source IN ('all', 'reference', 'own'));

CREATE OR REPLACE FUNCTION public.refresh_topic_counts(p_topic_ids text[])
RETURNS void LANGUAGE sql SECURITY DEFINER AS $$
  UPDATE public.topics t
  SET question_count     = c.total,
      question_count_ref = c.ref
  FROM unnest(p_topic_ids) AS ids(topic_id)
  JOIN public.topics t2  ON t2.id = ids.topic_id
  JOIN public.subjects s ON s.id  = t2.subject_id
  CROSS JOIN LATERAL (
    SELECT COUNT(*) FILTER (WHERE q.is_active) AS total,
           COUNT(*) FILTER (WHERE q.is_active
                              AND q.source = ANY(public.reference_sources(s.product))) AS ref
    FROM public.questions q
    WHERE q.topic_id = ids.topic_id
  ) c
  WHERE t.id = ids.topic_id;
$$;

COMMENT ON COLUMN public.topics.question_count_ref IS
  'Liczba aktywnych pytan ze zrodel REFERENCYJNYCH produktu tego przedmiotu: {cem} dla ldek/ldew, {uczelnia,cem} dla knnp.';

COMMIT;

Napisz też wersję down (rename z powrotem + poprzednia wersja funkcji).

Przetestowane na PostgreSQL 16: liczniki sumują się poprawnie
(referencyjne + autorskie = wszystkie) dla tematów knnp i ldew.

PO migracji odpal przeliczenie i kontrolę sumowania:

  SELECT refresh_topic_counts(ARRAY(SELECT id FROM topics));

  SELECT t.id, s.product, t.question_count AS wszystkie,
         t.question_count_ref AS referencyjne,
         (SELECT count(*) FROM questions q
          WHERE q.topic_id=t.id AND q.is_active AND q.source='own') AS autorskie,
         CASE WHEN t.question_count = t.question_count_ref +
              (SELECT count(*) FROM questions q
               WHERE q.topic_id=t.id AND q.is_active AND q.source='own')
              THEN 'OK' ELSE 'DZIURA' END AS kontrola
  FROM topics t JOIN subjects s ON s.id = t.subject_id
  WHERE t.question_count > 0
  ORDER BY kontrola DESC, s.product, t.id
  LIMIT 40;

  -- inwariant: ldek/ldew nie ma pytan uczelnianych. Ma byc 0.
  SELECT count(*) FROM questions q
  JOIN topics t ON t.id=q.topic_id JOIN subjects s ON s.id=t.subject_id
  WHERE s.product IN ('ldek','ldew') AND q.source='uczelnia';

Każde 'DZIURA' i każdy wynik > 0 w inwariancie zgłoś mi, zanim pójdziesz dalej.
```

### 4B-B — naprawa `reserve_bucket`

Kontrola po Fazie 0 pokazała 33,4% pytań w rezerwie zamiast 30%. Przy 14 350
wierszach to odchylenie **8,9 sigma** — nie szum, tylko błąd. Przyrost rezerwy
(+640) niemal dokładnie równa się liczbie pytań dodanych po migracji (+644),
czyli **wszystkie nowe pytania dostają zły bucket**.

Przyczyna jest strukturalna: `reserve_bucket` policzyłem jednorazowym
`UPDATE`-em, a kolumna nie ma żadnego mechanizmu, który pilnowałby jej
przy kolejnych insertach. To był mój błąd projektowy — poprawiam u źródła,
zamiast dopisywać wyliczanie do każdej ścieżki importu.

```
Zadanie: napraw reserve_bucket. To druga część tego samego PR-a.

NAJPIERW diagnostyka — chcę wiedzieć, co dokładnie się dzieje. Wklej wyniki:

  -- 1. ILE wierszy ma bucket niezgodny ze wzorem. To jest zapytanie rozstrzygające.
  SELECT count(*) AS niezgodne
  FROM questions
  WHERE reserve_bucket IS DISTINCT FROM (abs(hashtext(id)::bigint) % 100)::smallint;

  -- 2. jakie wartosci maja te niezgodne
  SELECT reserve_bucket, count(*)
  FROM questions
  WHERE reserve_bucket IS DISTINCT FROM (abs(hashtext(id)::bigint) % 100)::smallint
  GROUP BY 1 ORDER BY 2 DESC LIMIT 15;

  -- 3. kto je wstawil
  SELECT batch_label, source, count(*)
  FROM questions
  WHERE reserve_bucket IS DISTINCT FROM (abs(hashtext(id)::bigint) % 100)::smallint
  GROUP BY 1,2 ORDER BY 3 DESC LIMIT 15;

  -- 4. czy kolumna ma DEFAULT albo trigger
  SELECT column_default, is_nullable FROM information_schema.columns
  WHERE table_name='questions' AND column_name='reserve_bucket';
  SELECT tgname FROM pg_trigger WHERE tgrelid='public.questions'::regclass AND NOT tgisinternal;

  -- 5. czy ktorys skrypt wstawia te kolumne
  rg -n "reserve_bucket" --type sql --type js --type ts --type py

POTEM scripts/2026-08-21-reserve-bucket-generated.sql:

BEGIN;

-- Kolumna GENEROWANA zamiast jednorazowego UPDATE.
-- hashtext() jest IMMUTABLE (sprawdzone: pg_proc.provolatile = 'i'),
-- wiec Postgres pozwala jej uzyc w wyrazeniu generujacym.
-- Od teraz zaden insert nie moze wstawic zlej wartosci: probe nadpisania
-- baza odrzuca bledem "can only be updated to DEFAULT".
ALTER TABLE public.questions DROP COLUMN reserve_bucket;

ALTER TABLE public.questions
  ADD COLUMN reserve_bucket smallint
  GENERATED ALWAYS AS ((abs(hashtext(id)::bigint) % 100)::smallint) STORED;

COMMENT ON COLUMN public.questions.reserve_bucket IS
  'Deterministyczny kubelek 0-99 z hasha id. Kolumna generowana - nie wstawiaj jej i nie aktualizuj recznie. Rezerwa puli referencyjnej to bucket >= 70.';

COMMIT;

DROP COLUMN kasuje wartości, ale wyrażenie odtwarza je co do jednej —
to ten sam wzór, który był w migracji. Nic nie tracimy, prostujemy 644 wiersze.

UWAGA, KONSEKWENCJA: jeśli KTÓRYKOLWIEK skrypt importu wstawia reserve_bucket
w INSERT-cie, po tej zmianie zacznie się wywalać błędem. To jest ZAMIERZONE —
lepiej głośna awaria niż cicho zły bucket. Znajdź takie miejsca zapytaniem 5
powyżej i USUŃ z nich tę kolumnę. Dotyczy to też skryptów fabryki
(to_sql.py i pochodne) — jeśli ktoś je zdążył zaktualizować.

PO migracji potwierdź:

  SELECT count(*) FROM questions
  WHERE reserve_bucket IS DISTINCT FROM (abs(hashtext(id)::bigint) % 100)::smallint;
  -- MUSI byc 0

  SELECT round(100.0*count(*) FILTER (WHERE reserve_bucket >= 70)/count(*),1)
  FROM questions;
  -- ma wrocic w okolice 30 (na tej bazie oczekuje 30-31)

  -- test szczelnosci: insert bez podania kolumny musi przejsc i policzyc sam
  BEGIN;
  INSERT INTO questions (id, topic_id, text, options, correct_option_id)
  VALUES ('__test-gen-001','<dowolny temat>','test','{"a":"a"}','a');
  SELECT reserve_bucket FROM questions WHERE id='__test-gen-001';
  ROLLBACK;
```

### 4B-C — trigger `questions_refresh_topic_count`

Wyszedł przy diagnostyce 4B-B i nikt go nie sprawdził.

```
Zadanie: sprawdź, czy trigger questions_refresh_topic_count utrzymuje OBA
liczniki. Krótkie, ale ważne — to ten sam typ błędu co syncTopicQuestionCount.

1. Pokaż definicję:
   SELECT pg_get_functiondef(tgfoid) FROM pg_trigger
   WHERE tgrelid='public.questions'::regclass AND tgname='questions_refresh_topic_count';
   SELECT pg_get_triggerdef(oid) FROM pg_trigger
   WHERE tgrelid='public.questions'::regclass AND NOT tgisinternal;

2. Odpowiedz wprost na trzy pytania:
   - czy ustawia question_count_ref, czy tylko question_count?
   - na jakich zdarzeniach się odpala (INSERT / UPDATE / DELETE)?
   - czy łapie UPDATE topic_id, czyli przeniesienie pytania między tematami?
     To jest operacja z panelu mapowania i musi przeliczyć OBA tematy.

3. Test empiryczny, w transakcji z ROLLBACK:
   - wstaw pytanie do tematu, sprawdź oba liczniki
   - przenieś je do innego tematu, sprawdź liczniki OBU tematów
   - ustaw is_active = false, sprawdź ponownie
   Wklej wyniki po każdym kroku.

4. Jeśli trigger NIE utrzymuje question_count_ref — przepisz go tak, żeby
   wołał refresh_topic_counts na tematach, których dotyczy zmiana
   (przy UPDATE topic_id: i stary, i nowy). Jedno źródło prawdy, jak
   w syncTopicQuestionCount.

Nie zakładaj, że trigger to załatwia. Pokaż, że załatwia.
```

---

## KROK 5 — wykluczenie poczekalni ze ścieżek studenckich

```
Zadanie: wyklucz tematy-poczekalnie (topics.is_inbox = true) ze ścieżek
studenckich. NIE ze ścieżek admina.

To zadanie na kompletność, nie na kreatywność. Poczekalnia, która wycieknie
do puli pytań, pokaże studentowi pytanie bez przypisanego tematu.

=== DOŁÓŻ FILTR is_inbox = false ===

Katalog i dashboard:
  features/shared/server/knnpCatalogCache.ts:71
  features/subjects/server/loadSubjectDashboard.ts:65
  features/statistics/server/masteryFromUqp.ts:27

Sesje:
  features/session/api/startSession.ts:148, 271, 494
  features/session/server/questionSelection.ts:25
  features/session/server/resolveStudySessionTopicId.ts:16
  features/session/server/completeSessionPostAntares.ts:323, 353
  features/session/server/buildAntaresInteligentnaSession.ts:87
  features/session/server/fetchSessionQuestionMeta.ts:70
  features/session/api/loadSessionQuestions.ts:85, 87, 111, 113
  features/session/server/sessionSummaryBuilder.ts:93
  lib/content/fetchActiveQuestionsForTopics.ts:22
  lib/content/fetchThemeLabelQuestions.ts:17, 48

Zapisane pytania:
  features/saved/server/loadSavedQuestions.ts:32

=== NIE DOKŁADAJ FILTRA — admin musi widzieć poczekalnię ===

  features/admin/server/loadAdminTopicCatalog.ts:35
  features/admin/server/loadAdminQuestions.ts:104, 110
  features/admin/server/loadAdminQuestionDetail.ts:52
  features/admin/server/loadAdminDiscussions.ts:98
  features/admin/server/loadAdminReports.ts:96, 134
  features/admin/server/adminActions.ts:389

Zamiast filtra dodaj tam widoczne oznaczenie tematu jako poczekalni,
żeby admin wiedział, na co patrzy.

=== OSOBNY PRZYPADEK, NAJWAŻNIEJSZY ===

Jest RPC due_review_question_ids, wołany z sessionQuestionMix.ts:77.
To funkcja W BAZIE, nie kod TypeScript. Filtr dołożony w TS jej NIE dotyczy.

Zmień definicję samej funkcji SQL: dołóż JOIN do topics z warunkiem
is_inbox = false, zachowując dotychczasową sygnaturę. Osobna migracja
scripts/2026-08-21-due-review-exclude-inbox.sql.

To dokładnie ten rodzaj miejsca, którego grep po .ts nie pokaże jako zapytania.

=== OSCE I SKRYPTY ===

features/osce/* zostaw — poczekalnie powstają tylko dla product = 'ldew'.
Napisz jednak w PR-ze, że to sprawdziłeś i dlaczego uznałeś za bezpieczne.
scripts/*.mjs zostaw — to narzędzia jednorazowe.

=== RAPORT ===

W opisie PR-a tabelka: plik | linia | dołożyłeś filtr TAK/NIE | uzasadnienie.
Także dla tych z NIE. Chcę widzieć, że rozważyłeś każde miejsce.

=== TEST ===

Pytanie w temacie z is_inbox = true nie może trafić do wyniku
buildAntaresInteligentnaSession ani do due_review_question_ids.
```

---

## KROK 6 — kontrola po Fazie 0

```
Zadanie kontrolne. Nie zmieniaj kodu, chyba że coś nie przejdzie.

Odpal i wklej surowe wyniki:

1. SELECT source, count(*) FROM questions GROUP BY 1;
2. SELECT count(*) FROM questions WHERE reserve_bucket IS NULL;   -- 0
3. SELECT min(reserve_bucket), max(reserve_bucket),
          round(100.0*count(*) FILTER (WHERE reserve_bucket >= 70)/count(*),1)
   FROM questions;   -- ostatnia liczba w okolicach 30
4. SELECT count(*) FROM topics WHERE is_inbox;   -- 12
5. SELECT id, question_count, question_count_ref FROM topics WHERE is_inbox;
   -- same zera
6. Test zerowania licznika:
   - dodaj 2 pytania do tematu testowego
   - refresh_topic_counts(ARRAY['<temat>'])  → 2
   - przenieś oba do innego tematu
   - refresh_topic_counts(ARRAY['<temat>'])  → MUSI być 0
   Jeśli zostało 2, funkcja używa GROUP BY zamiast CROSS JOIN LATERAL. Popraw.

W aplikacji:
7. Siatka przedmiotów — czy liczby są IDENTYCZNE jak przed migracją?
8. Sesja inteligentna od początku do końca — bez zmian w zachowaniu?
9. Screenshot siatki tematów — poczekalnia niewidoczna?
10. Sesja z pytaniami z KNNP — czy pytania z etykietą LDEK dalej się pokazują?
    Powinny; zmieniło się ich source, nie widoczność.

Jeśli któryś punkt nie przechodzi — napisz który i dlaczego, ZANIM naprawisz.
```

> **[BRAMKA]** Dopiero po zielonej kontroli idź dalej.

---

## KROK 7 — import arkusza CEM

```
Zadanie: importer arkusza CEM do poczekalni. Wymaga Fazy 0.

Wejście: JSON, tablica obiektów
{ number: int, text: string, options: {a,b,c,d,e}, correct_option_id: 'a'..'e',
  explanation?: string }
plus metadane arkusza: cem_session_id, short_code, subject_id.

Uwaga na nazwy: kolumna treści to "text", nie "question_text".

Logika, po kolei dla każdego pytania:

1. Odcisk: md5(lower(regexp_replace(text,'[^[:alnum:]]+','','g')))
2. Szukaj istniejącego pytania o tym content_hash i is_active = true.
3. Zachowaj się wg wyniku — TRZY przypadki, nie dwa:

   BRAK TRAFIENIA
     → INSERT nowego pytania:
        id          = 'cem-{short_code}-{numer, 3 cyfry, LPAD}'
        topic_id    = 'INBOX--' || subject_id
        source      = 'cem'
        first_seen_session = cem_session_id
        explanation_status = 'missing' gdy brak wyjaśnienia, inaczej 'draft'
        tracks      = zgodnie z przedmiotem ('{stomatologia}' dla LDEW)

     NIE wstawiaj reserve_bucket. Po KROKU 4B-B to kolumna generowana —
     baza policzy ją sama, a próba wstawienia zakończy się błędem.
     → INSERT do cem_question_occurrences Z NUMEREM z arkusza

   TRAFIENIE, source = 'cem'
     → NIE wstawiaj pytania. Wstaw TYLKO occurrence, z numerem.
       Duplikat wiersza dałby dwie karty FSRS na jedną wiedzę.

   TRAFIENIE, source IN ('own','uczelnia')
     → NIE decyduj automatycznie. Wstaw pytanie CEM jako nowy wiersz
       (ono jest kanoniczne), a trafione dodaj do RAPORTU kolizji.

4. ID numerujesz Z ARKUSZA. Nie używaj ROW_NUMBER() ani self-numbering CTE —
   numer w arkuszu jest daną, nie artefaktem.
5. Na końcu: refresh_topic_counts(<poczekalnia>) i refresh_cem_repeat_counts().
6. ON CONFLICT (id) DO UPDATE — ale NIGDY nie ustawiaj tam is_active.
7. Pamiętaj o tracks. Pominięcie da pytania niewidoczne dla połowy
   użytkowników — tracks filtruje pulę w fetchActiveQuestionsForTopics.ts:29
   i buildAntaresInteligentnaSession.ts:91.

Raport: ile nowych, ile powtórzeń, lista kolizji.

TEST OBOWIĄZKOWY: import tego samego arkusza dwa razy pod rząd daje identyczny
stan bazy. Żadnych duplikatów, repeat_count bez zmian.
```

---

## KROK 8 — panel mapowania

```
Zadanie: panel /admin/cem/inbox do przypisywania pytań CEM do tematów.
Narzędzie robocze, nie produkt. Ma być szybkie, nie ładne.

Widok:
- wybór przedmiotu
- pytania z topic_id = 'INBOX--' || subject_id, po jednym na ekranie
- treść pytania i pięć opcji skrótowo, żeby dało się rozpoznać temat
- numer w arkuszu i sesja
- dropdown z tematami przedmiotu (is_inbox = false, ORDER BY display_order)
- trzy najlepiej pasujące tematy z punktacją

Podpowiedź: ts_rank na to_tsvector('simple', "text") przeciwko
topics.name + topics.knowledge_card. ŻADNYCH embeddingów w tej wersji.

Klawiatura — wymóg, nie ozdoba. Przy 200 pytaniach na arkusz to różnica
między dwiema godzinami a dwudziestoma minutami:
  1-9        przypisz do N-tego tematu z listy
  Enter      zapisz i następne
  S          pomiń
  Backspace  cofnij ostatnie przypisanie

Zapis:
  UPDATE questions SET topic_id = $nowy WHERE id = $id;
  SELECT refresh_topic_counts(ARRAY[$nowy, $poczekalnia]);

refresh MUSI objąć OBA tematy. Zapomnienie o poczekalni to najczęstszy błąd
w tym miejscu — jej licznik zostanie zawyżony na zawsze.

Dostęp: ROTA_OWNER_IDS.
```

---

## KROK 9 — kontrola po Fazie 1

```
Zadanie kontrolne. Wyniki, nie opis.

1. Zaimportuj testowy arkusz (10 pytań). Wklej raport.
2. Zaimportuj TEN SAM arkusz drugi raz. Pokaż, że nic się nie zmieniło.
3. Zaimportuj drugi arkusz z 3 pytaniami-kopiami. Pokaż, że powstały tylko
   nowe, a powtórzonym repeat_count = 2.
4. SELECT id, repeat_count FROM questions WHERE repeat_count > 1;
5. SELECT count(*) FROM cem_question_occurrences WHERE question_number IS NULL;
   -- rosnąć mogą tylko backfillowane; nowe importy MUSZĄ mieć numer
6. Pytania z poczekalni nie pojawiają się w: sesji inteligentnej, nauce
   klasycznej, katalogu. Pokaż zapytania, którymi to sprawdziłeś.
7. Zmapuj 5 pytań. Liczniki OBU tematów przed i po.
8. Przejdź 20 pytań w panelu bez myszy. Ile zajęło?
```

---

## KROK 10 — feature flag i bramka produktowa (przed UI)

```
Zadanie: dwa przełączniki — globalna flaga i bramka produktowa. Oba są
warunkiem wstępnym całego UI. W repo nie ma żadnego mechanizmu flag.
Nie instaluj LaunchDarkly ani niczego podobnego — potrzebuję dwóch stałych,
nie platformy.

CZĘŚĆ 1 — flaga

lib/featureFlags.ts:

export const FEATURES = {
  cemSource: process.env.NEXT_PUBLIC_FEATURE_CEM_SOURCE === 'true',
} as const;

Dopisz NEXT_PUBLIC_FEATURE_CEM_SOURCE do .env.example i do dokumentacji
zmiennych w docs/ARCHITECTURE.md (koło linii 429, gdzie są NEXT_PUBLIC_SUPABASE_*).

W komentarzu napisz wprost: zmienne NEXT_PUBLIC_* są wstrzykiwane przy buildzie,
nie czytane w runtime. Zmiana flagi wymaga redeployu na Vercelu.
To nie jest kill switch.

CZĘŚĆ 2 — źródła referencyjne po stronie TypeScriptu

Odpowiednik funkcji SQL reference_sources z KROKU 4B. lib/products.ts:

export type QuestionSourceValue = 'own' | 'cem' | 'uczelnia';

export const REFERENCE_SOURCES: Record<string, QuestionSourceValue[]> = {
  ldek: ['cem'],
  ldew: ['cem'],
  knnp: ['uczelnia', 'cem'],
  osce: [],
};

export const REFERENCE_LABEL: Record<string, string> = {
  ldek: 'CEM',
  ldew: 'CEM',
  knnp: 'Z egzaminów',
};

export function referenceSources(product?: string | null): QuestionSourceValue[] {
  return (product && REFERENCE_SOURCES[product]) || [];
}

// INFRASTRUKTURA: czy dla tego produktu pojęcie "referencyjne" ma sens.
export function hasReferenceSources(product?: string | null): boolean {
  return referenceSources(product).length > 0;
}

// ROLLOUT: czy filtr jest RENDEROWANY. To osobna decyzja niż powyższa.
// KNNP ma gotową infrastrukturę, ale świadomie nie jest jeszcze na live —
// to inny kurs, o innym tempie. Włączenie = dopisanie 'knnp' do tej listy.
const SOURCE_FILTER_LIVE = ['ldek', 'ldew'];

export function isSourceFilterLive(product?: string | null): boolean {
  return !!product
    && SOURCE_FILTER_LIVE.includes(product)
    && hasReferenceSources(product);
}

// Egzaminy CEM (całe arkusze na czas) to OSOBNA funkcja, tylko dla CEM.
// Kolokwium uczelniane nie ma formatu, który da się odtworzyć jako arkusz.
export function hasCemExams(product?: string | null): boolean {
  return product === 'ldek' || product === 'ldew';
}

NAPISZ TEST PARYTETU: dla każdego produktu z SELECT DISTINCT product FROM subjects
wynik referenceSources() w TS musi być identyczny z reference_sources() w SQL.
Dwie definicje tej samej mapy rozjadą się w ciągu miesiąca, jeśli nic ich
nie pilnuje.

Bramkuj po subjects.product (produkt przedmiotu, na który patrzy użytkownik),
NIE po profiles.current_product. Produkt przedmiotu jest jednoznaczny;
current_product to preferencja użytkownika i może się rozjechać.

Od KROKU 11 każdy element UI i każda gałąź algorytmu ma być opakowana w:
  FEATURES.cemSource && isSourceFilterLive(subject.product)
a sekcja Egzaminy CEM dodatkowo w hasCemExams(...).

hasReferenceSources() używasz WYŁĄCZNIE tam, gdzie liczysz dane w tle
(liczniki, cache mastery). Nigdy do decyzji "renderować czy nie".

Testy:
- dla product = 'osce' żadna z nowych ścieżek się nie uruchamia
- dla product = 'knnp' liczniki referencyjne SIĘ LICZĄ, ale UI nie renderuje
  ani jednego nowego elementu
```

---

## KROK 11 — filtr źródła w UI

```
Zadanie: filtr źródła pytań w UI. Wymaga Faz 0 i 1.

Makieta pokazująca docelowe zachowanie (klikalna):
https://claude.ai/code/artifact/244cfcf2-a6da-4888-849e-6dd74894fd24

ZASADA NADRZĘDNA, przeczytaj dwa razy:
Źródło to FILTR, nie tryb nauki. NIE dodawaj czwartej karty obok
"Inteligentna sesja / Nauka klasyczna / Katalog pytań". Modal działu zostaje
strukturalnie taki sam — dochodzi jeden pasek, nic więcej. Jeśli kusi Cię
zrobienie z tego kafla albo zakładki, wróć do tego akapitu.

1. Typ: export type SourceFilter = 'all' | 'reference' | 'own';
   Filtr jest ABSTRAKCYJNY — 'reference' rozwija się na konkretne wartości
   dopiero w zapytaniu, przez referenceSources(subject.product):
   dla ldew da source = 'cem', dla knnp source IN ('uczelnia','cem').

   UWAGA: 'own' to ZAWSZE source = 'own', nigdy "wszystko poza referencyjnym".
   Inaczej w ldew pytanie uczelniane wpadłoby pod etykietę "Autorskie".
2. Stan: Zustand persist + odczyt z ?src= w URL. URL wygrywa przy pierwszym
   renderze. Wartość początkowa z profiles.default_question_source.
3. Parametr source dokładasz DO SCHEMATU ZOD w
   features/session/api/startSession.ts:50-60, nie do osobnego typu.
   Unia trybów UI to KnnpSessionMode w features/session/types.ts:1.
4. Komponent SourceFilter na Radix ToggleGroup, trzy segmenty z licznikami.
   Środkowy segment ma etykietę z REFERENCE_LABEL[product]:
     ldew → "Wszystkie 424 | CEM 41 | Autorskie 383"
     knnp → "Wszystkie 9100 | Z egzaminów 5433 | Autorskie 3667"
            (kod gotowy, ale KNNP NIE jest na live — nie zobaczysz tego,
             dopóki ktoś nie dopisze 'knnp' do SOURCE_FILTER_LIVE)
   Liczniki SERWEROWO z topics.question_count i question_count_ref
   zagregowanych po przedmiocie. Licznik, który kłamie, jest gorszy
   niż brak licznika — nie licz go na froncie.
5. Podpięcie: strona przedmiotu (pod H1), modal działu (pasek z podpisem
   "dziedziczone ze strony przedmiotu" + nadpisanie lokalne), katalog pytań
   (+ filtr sesji CEM i "tylko powtarzalne"), ustawienia.

Całość za  FEATURES.cemSource && isSourceFilterLive(subject.product),
czyli dziś: TYLKO ldek i ldew.

DRUGI WARUNEK, RÓWNIE WAŻNY: filtr nie renderuje się, gdy w przedmiocie jest
ZERO pytań referencyjnych. LDEW ma dziś 0 pytań CEM — segment „CEM 0" byłby
martwym elementem, który tylko myli. Warunek:
  SUM(topics.question_count_ref) dla przedmiotu > 0

Konsekwencja, którą trzeba znać: **po wdrożeniu Fazy 2 nie zobaczysz w LDEW
żadnej zmiany, dopóki nie wejdzie pierwszy arkusz CEM.** To jest poprawne —
filtr pojawi się sam w dniu importu. Nie „naprawiaj" tego, pokazując pusty
segment.

Dla KNNP i OSCE wszystko wygląda dokładnie jak przed zmianą: żadnego segmentu,
żadnego licznika, ŻADNEGO DODATKOWEGO ZAPYTANIA. Nie renderuj wyszarzonego
filtra "niedostępne w tym module" — ma go po prostu nie być. Nie dokładaj też
question_count_ref do SELECT-ów na ścieżkach KNNP; kolumna się liczy w tle,
ale front jej tam nie pobiera.
```

---

## KROK 12 — badge i stany chude

```
Zadanie: badge źródła + obsługa stanów chudych. Ciąg dalszy Fazy 2.

CZĘŚĆ 1 — badge

QuestionSourceBadge, nad trzonem pytania w sesji i przy wierszu katalogu:

  source = 'cem'       złota pigułka: "CEM · Jesień 2021 · nr 87"
                       + druga pigułka "Powtarzało się 3×", gdy repeat_count > 1
  source = 'uczelnia'   złota pigułka z etykietą z source_exam,
                       np. "Egzamin Anatomia, Termin II 24/25"
  source = 'own'        miętowa pigułka "Autorskie"

Złoty kolor niesie sens "to było na prawdziwym egzaminie" — dlatego dostają go
oba źródła referencyjne, a nie tylko CEM. Miętowy znaczy "napisaliśmy to my".

Etykietę sesji bierz z cem_sessions.label przez first_seen_session,
NIE z source_exam — dla source='cem' miarodajne jest cem_sessions.

source_code jest JUŻ zaciągany do sesji jako SessionQuestion.sourceCode
(mapSessionQuestion.ts:36, types.ts:23) i nigdzie nie renderowany.
Możesz go użyć bez dokładania zapytania.

Numer w arkuszu bierz z cem_question_occurrences.question_number —
i pamiętaj, że dla pytań backfillowanych jest NULL. Wtedy badge pokazuje
samą sesję, bez numeru. Nie wymyślaj numeru.

CZĘŚĆ 2 — stany chude

To nie jest opcjonalne. Pokrycie CEM jest nierówne; bez tego filtr prowadzi
w ślepy zaułek i użytkownik ląduje na pustym ekranie.

1. Dostępnych < 5 przy filtrze CEM → pasek w modalu działu:
   "W tym dziale mamy tylko N pytań CEM" + przełącznik "Uzupełnij autorskimi",
   DOMYŚLNIE WŁĄCZONY. Pod pigułkami napis: "Skład sesji: 2 pytania CEM
   + 8 autorskich".
2. Pigułka większa niż dostępna pula → wyszarzona i przekreślona, NIE ukryta.
   Jeśli aktualnie wybrana liczba stała się niedostępna, przestaw wybór na ∞.
   Nie zostawiaj stanu "nic nie zaznaczone".
3. Dostępnych = 0 → kafel wyszarzony, "Brak pytań CEM", przycisk nieaktywny.
   Nigdy pustego ekranu po kliknięciu.

Screeny trzech stanów: pełnego, chudego, pustego.
```

---

## KROK 13 — kontrola po Fazie 2

```
Zadanie kontrolne, klikane. Screeny.

1. Przełącz filtr na stronie przedmiotu. Czy przeliczają się WSZYSTKIE liczby:
   kafle tematów, "Dostępnych pytań", karty statystyk, licznik przy segmencie?
   Którakolwiek stara liczba = bug.
2. Ustaw CEM, przeładuj. Filtr przeżył?
3. Skopiuj URL, otwórz w nowej karcie. Zgadza się?
4. Dział z małą liczbą pytań CEM — pasek z przełącznikiem jest? Przełącz
   w obie strony: zmienia się skład sesji i treść przycisku?
5. Wybierz 50, przełącz na CEM gdzie jest ich mniej. Pigułka przekreślona
   I wybór przeskoczył na coś dostępnego?
6. Dział z 0 pytań CEM przy filtrze CEM — da się wystartować pustą sesję?
   Nie powinno.
7. Pytanie z repeat_count > 1 — badge pokazuje sesję i pigułkę "Powtarzało się"?
8. Pytanie backfillowane (question_number IS NULL) — badge pokazuje samą sesję,
   bez wymyślonego numeru?
9. FEATURES.cemSource = false — aplikacja wygląda jak przed Fazą 2?
```

---

## KROK 14 — ANTARES

```
Zadanie: silnik doboru respektuje filtr źródła i chroni pulę CEM.

1. buildAntaresInteligentnaSession.ts — filtr źródła w puli kandydatów:
     AND ($source = 'all' OR q.source = $source::question_source)
     AND t.is_inbox = false

   $source to filtr ABSTRAKCYJNY ('all' | 'reference' | 'own'). Rozwijaj go
   na wartości przez referenceSources(subject.product) dopiero w zapytaniu:
     'reference' → q.source = ANY(reference_sources(<produkt przedmiotu>))
     'own'       → q.source = 'own'
     'all'       → brak warunku
   Dla produktów bez źródeł referencyjnych (osce) wymuś 'all' na SERWERZE,
   nawet jeśli ktoś dopisze ?src=reference do URL-a.
   Warunek is_inbox = false zostaje BEZ bramki, wszędzie.

   urgencyScore.ts i newQuestionPriority.ts ZOSTAJĄ BEZ ZMIAN. Filtr zawęża
   pulę, nie zmienia rankingu. Gdybyś zmienił ranking, trzeba by rekalibrować
   całą heurystykę i nie dałoby się odróżnić, co poprawiło wynik.

2. sessionComposer.ts — ochrona rezerwy. Przy protect_cem_pool = true
   i źródle innym niż 'cem' odfiltruj nowe pytania z
   source = 'cem' AND reserve_bucket >= 70.

   DWA WARUNKI NADRZĘDNE — bez nich ten PR jest regresją dla KNNP.
   Po backfillu 854 pytania CEM siedzą na tematach product = 'knnp'.
   Gdyby rezerwa działała globalnie, studenci KNNP z dnia na dzień straciliby
   dostęp do ~256 pytań, które widzieli wczoraj.

   WARUNEK 1 — bramka produktowa. Rezerwa w ogóle się nie uruchamia, gdy
   !hasCemExams(subject.product). Dla KNNP i OSCE cała ta gałąź jest martwa.

   Uwaga na rozróżnienie: FILTR źródła działa też w KNNP (student chce
   „pytania z egzaminów"), ale REZERWA już nie. Rezerwa istnieje po to,
   żeby zostawić materiał na próbę generalną z całego arkusza — a kolokwium
   uczelniane nie ma formatu arkusza. To nie jest niekonsekwencja, tylko
   dwie różne funkcje o różnym zasięgu.

   WARUNEK 2 — jest dla czego rezerwować. Nawet w ldek/ldew rezerwa ma sens
   tylko wtedy, gdy istnieje choć jeden opublikowany arkusz do próby generalnej:

     EXISTS (SELECT 1 FROM cem_sessions
             WHERE product = <produkt przedmiotu> AND is_published)

   Backfillowane sesje mają is_published = false, więc dziś rezerwa jest
   wyłączona wszędzie. Włączy się sama w dniu, w którym zaimportujecie
   pierwszy pełny arkusz — bez konfiguracji i bez pamiętania o tym.

   Pozostałe warunki odblokowania, gdy zachodzi którykolwiek:
     - użytkownik jawnie wybrał filtr 'cem'
     - mastery_score tematu > 0.7
     - do profiles.exam_date <= 14 dni

   Zamknij oba warunki nadrzędne i te trzy w JEDNEJ nazwanej funkcji
   isCemReserveUnlocked(). Nie rozsypuj if-ów po composerze.

   UWAGA NA ZASIĘG. Sprawdzenie "czy jest opublikowany arkusz" musi być
   ZAWĘŻONE DO PRODUKTU przedmiotu:
     EXISTS (SELECT 1 FROM cem_sessions WHERE product = $produkt AND is_published)
   Nie globalnie. Dziś obie wersje dają ten sam wynik, bo opublikowanych
   arkuszy jest zero — więc błąd jest niewidoczny. Ale w dniu, w którym
   opublikujecie pierwszy arkusz LDEW, wersja globalna włączy rezerwę
   RÓWNIEŻ w KNNP i zabierze tamtym studentom 272 pytania.

   Pokaż mi ciało isCemReserveUnlocked i zapytanie, którym sprawdzasz
   opublikowane arkusze. Chcę zobaczyć w nim filtr po produkcie.

   TEST: student KNNP przed i po tym PR-ze musi mieć dostęp do tej samej
   liczby pytań. Pokaż to zapytaniem, nie deklaracją.

3. Zapis source_filter do study_sessions przy insertach w startSession.ts
   (~162, ~171, ~501, ~510). UWAGA: tryb 'katalog' NIE insertuje wiersza
   (linie 473-483) — nie próbuj tam nic zapisywać.

NIE dotykaj examReadiness.ts. Dodaj tylko komentarz:
// TODO: gdy baza CEM przekroczy ~150 pytań na przedmiot, rozważyć
// readiness = 0.6 * mastery_ogólne + 0.4 * trafność_CEM.
```

---

## KROK 15 — statystyki per źródło

```
Zadanie: rozbicie trafności na źródła.

1. recalculateTopicMastery.ts — dolicz do topic_mastery_cache TYLKO DWA pola:
     ref_seen    = liczba RÓŻNYCH pytań referencyjnych, na które user odpowiedział
     ref_correct = liczba poprawnych odpowiedzi na pytania referencyjne
   "Referencyjne" rozwijasz przez reference_sources(subjects.product).

   ref_total USUŃ z tabeli:
     ALTER TABLE public.topic_mastery_cache DROP COLUMN ref_total;

   Jest redundantne — to dokładnie topics.question_count_ref, tylko skopiowane
   per użytkownik. Sprawdziłem: obie wartości zgadzają się co do jednej.
   Trzymanie tego samego w dwóch miejscach oznacza, że jedno z nich będzie
   nieaktualne, a per-user kopia aktualizuje się dopiero po zakończeniu sesji —
   więc byłaby nieaktualna PRAWIE ZAWSZE. Mianownik do trafności czytaj
   z topics.question_count_ref.

   mastery_score, avg_retrievability i weakness_rank licz DALEJ ze wszystkiego.
   Nie zmieniaj ich definicji. Wycinek CEM jest OBOK, nie ZAMIAST.

2. UI — karta "Trafność według źródła":

     CEM        72%   18 z 25 pytań
     Autorskie  64%   154 z 241 pytań

     Pula CEM: wykorzystano 25 z 96 pytań · 29 chronionych

   Podpis pod kartą, dosłownie:
   "Trafność na pytaniach CEM przewiduje wynik egzaminu. Trafność na autorskich
   mierzy, ile już umiesz. To dwie różne rzeczy i dlatego nie sumujemy ich
   w jedną liczbę."

   Autorskie liczysz jako source = 'own'.

   Karta pokazuje się przy isSourceFilterLive(subject.product) — czyli dziś
   tylko w ldek/ldew. Kod obsługuje etykietę z REFERENCE_LABEL, więc po
   włączeniu KNNP pokaże "Z egzaminów 68% / Autorskie 61%" bez zmian w kodzie.
   Liczniki ref_* w topic_mastery_cache liczą się dla KNNP już teraz —
   po to, żeby w dniu włączenia statystyki były od razu pełne, a nie zaczynały
   się od zera.

   Podpis pod kartą dobierz do produktu: dla ldek/ldew mówi o wyniku egzaminu
   państwowego, dla knnp o egzaminie uczelnianym. Sens jest ten sam —
   trafność na pytaniach, które realnie padły, przewiduje wynik;
   trafność na autorskich mierzy, ile już umiesz.

3. Nie sumuj tych procentów w jedną liczbę nigdzie w UI.
```

---

## KROK 15b — backfill `ref_*` przed uruchomieniem karty

Bez tego karta trafności startuje pusta dla wszystkich.

```
Zadanie: uzupełnij ref_seen i ref_correct dla istniejących wierszy cache'u.
Odpal PRZED wypuszczeniem karty statystyk.

Problem: recalculateTopicMastery wywołuje się dopiero przy completeSession.
Na produkcji jest 18 119 wierszy topic_mastery_cache i wszystkie mają ref_* = 0.
Gdybyśmy wypuścili kartę teraz, każdy użytkownik zobaczyłby "0 z 0 pytań"
przy przedmiocie, na którym ma za sobą setki odpowiedzi. Dla funkcji, której
cały sens brzmi "Twoja trafność na pytaniach z egzaminu przewiduje wynik",
start od zer jest gorszy niż brak funkcji.

scripts/2026-08-21-backfill-ref-stats.sql:

UPDATE public.topic_mastery_cache tmc
SET ref_seen    = x.seen,
    ref_correct = x.correct
FROM (
  SELECT ss.user_id,
         q.topic_id,
         count(DISTINCT sa.question_id)        AS seen,
         count(*) FILTER (WHERE sa.is_correct) AS correct
  FROM public.session_answers sa
  JOIN public.study_sessions ss ON ss.id = sa.session_id
  JOIN public.questions q       ON q.id  = sa.question_id
  JOIN public.topics t          ON t.id  = q.topic_id
  JOIN public.subjects s        ON s.id  = t.subject_id
  WHERE q.source = ANY(public.reference_sources(s.product))
  GROUP BY 1, 2
) x
WHERE tmc.user_id = x.user_id AND tmc.topic_id = x.topic_id;

Przetestowane na PostgreSQL 16 na makiecie: liczy tylko pytania referencyjne,
pomija autorskie, ref_seen liczy RÓŻNE pytania a ref_correct wszystkie
poprawne odpowiedzi.

DWIE RZECZY DO SPRAWDZENIA, ZANIM ODPALISZ:

1. PARYTET Z recalculateTopicMastery. Ten UPDATE musi liczyć DOKŁADNIE tak samo
   jak Twój kod w KROKU 15. Jeśli kod liczy ref_correct jako liczbę RÓŻNYCH
   pytań odpowiedzianych poprawnie (a nie liczbę poprawnych odpowiedzi),
   popraw tu na count(DISTINCT ...) FILTER (...). Rozjazd między backfillem
   a bieżącym przeliczaniem da użytkownikom skok procentu po pierwszej sesji.
   Pokaż mi obie definicje obok siebie i potwierdź, że są zgodne.

2. Sprawdź, czy session_answers ma kolumnę user_id. Jeśli ma, użyj jej zamiast
   joinu przez study_sessions — będzie szybciej i odporniej.

Na 98 149 sesjach to zapytanie może chwilę mielić. Odpal w oknie serwisowym
i pokaż EXPLAIN ANALYZE, jeśli przekroczy minutę.

PO backfillu:
  SELECT count(*) FILTER (WHERE ref_seen > 0) AS z_danymi,
         count(*) AS wszystkie,
         max(ref_seen), max(ref_correct)
  FROM topic_mastery_cache;

  -- sanity: nikt nie ma wiecej poprawnych niz widzianych pytan razy rozsadny mnoznik
  SELECT count(*) FROM topic_mastery_cache WHERE ref_correct > 0 AND ref_seen = 0;
  -- MUSI byc 0
```

---

## KROK 16 — kontrola po Fazie 3

```
1. Sesja z filtrem CEM — czy WSZYSTKIE pytania mają source='cem'?
   Pokaż zapytanie po session_answers.
2. Sesja "wszystkie" przy protect_cem_pool = true — ani jednego pytania
   z reserve_bucket >= 70?
3. exam_date za 10 dni → rezerwa odblokowana?
4. protect_cem_pool = false → rezerwa dostępna?
5. mastery_score tego samego tematu przed i po PR-ze przy tych samych danych
   MUSI być identyczny. Jeśli się zmienił — zmieniłeś definicję, cofnij.
5b. REGRESJA KNNP: rozmiar puli dostępnej studentowi KNNP przed i po
   MUSI być identyczny. Jeśli spadł o ~256 — rezerwa uruchomiła się w KNNP.
5c. Wejdź w przedmiot KNNP jako student. NIE MOŻE tam być segmentu źródła,
   badge'a przy pytaniu, rozbicia statystyk ani pozycji Egzaminy CEM.
   Ma wyglądać bajt w bajt jak przed całą tą robotą. Screen.
5d. To samo dla OSCE. Screen.
5e. Ale liczniki dla KNNP mają się liczyć w tle. Pokaż:
   SELECT t.id, t.question_count, t.question_count_ref
   FROM topics t JOIN subjects s ON s.id=t.subject_id
   WHERE s.product='knnp' AND t.question_count_ref > 0 LIMIT 10;
   Jeśli wszystko jest zerami — hasReferenceSources('knnp') zwraca pustkę
   i po włączeniu KNNP statystyki wystartują od zera zamiast być gotowe.
5f. ZASIĘG BRAMKI REZERWY. Ustaw tymczasowo is_published = true na jednym
   arkuszu CEM (w transakcji z ROLLBACK) i policz pulę KNNP jeszcze raz.
   MUSI zostać 10 759. Jeśli spadnie do 10 487 — sprawdzenie opublikowanych
   arkuszy nie jest zawężone do produktu i publikacja arkusza LDEW zabierze
   pytania studentom KNNP.
6. SELECT topic_id, ref_seen, ref_correct FROM topic_mastery_cache
   WHERE user_id = '<testowy>';
   -- po KROKU 15b nie moga byc same zera dla usera z historia
7. Screen karty statystyk.
```

---

## KROK 17 — Egzaminy CEM

Dopiero gdy Fazy 0–3 są na produkcji i pooddychały tydzień.

```
Zadanie: tryb "Egzaminy CEM" — całe arkusze na czas.
Przeczytaj sekcję 7 w docs/PLAN-CEM.md.

Wzoruj się na module OSCE — jest tam gotowy wzorzec sesji z timerem i progiem
zdawalności (osce_simulations, osce_station_results, OSCESimulation.tsx).
Nie wymyślaj tego od zera.

1. Pozycja "Egzaminy CEM" w sidebarze → /egzaminy.
   Widoczna tylko przy hasCemExams(produkt aktywny u użytkownika).
   W KNNP i OSCE tej pozycji nie ma w ogóle.
2. Lista arkuszy z cem_sessions WHERE is_published, z wynikiem ostatniego
   podejścia.

   WAŻNE: backfillowane sesje mają is_published = false, bo to fragmenty
   (~61 pytań), nie kompletne arkusze (~200). Lista będzie PUSTA do czasu
   zaimportowania pierwszego pełnego arkusza. To poprawne zachowanie,
   nie bug — napisz to w opisie PR-a, żeby nikt tego nie "naprawił".

3. Karta "Próba generalna": 200 losowych pytań z całej bazy CEM,
   Z REZERWĄ WŁĄCZNIE. To działa już dziś, na danych backfillowanych.
4. Tryb sesji: pytania jednego arkusza w kolejności question_number, timer,
   BEZ natychmiastowego feedbacku, wynik na końcu.
5. skipFsrs: true — jak w trybie 'przeglad'. Egzamin próbny to POMIAR,
   nie nauka; nie może rozjechać harmonogramu powtórek. Krytyczne.
6. study_sessions.mode przyjmuje dziś 'nauka' i 'egzamin', gdzie 'egzamin'
   znaczy po prostu "nie inteligentna". Nazwa jest ZAJĘTA I MYLĄCA —
   użyj osobnej wartości, np. 'cem_arkusz'.
7. Tabela cem_attempts (user_id, cem_session_id, started_at, finished_at,
   correct_count, total, passed) na wzór osce_simulations.

Próg zaliczenia i liczbę pytań w arkuszu LDEW podam Ci przed punktem 7 —
zapytaj mnie.
```

---

## KROK 16b — domknięcie przed produkcją

Pięć zaległości z różnych miejsc, w jedynej kolejności, w której są bezpieczne.
Każda ma bramkę — nie idź dalej, dopóki poprzednia nie jest zielona.

```
Zadanie: domknięcie Fazy 0-3 przed wypuszczeniem na produkcję.

Pięć rzeczy, PO KOLEI. Po każdej wklej mi wynik i CZEKAJ na potwierdzenie,
zanim ruszysz następną. Nie rób wszystkiego naraz — jak coś pójdzie źle,
chcę wiedzieć co.

=== 1. TRIGGER (zaległość z 4B-C, nigdy nie zaraportowana) ===

Na questions jest trigger questions_refresh_topic_count. Nikt nie sprawdził,
czy po migracji utrzymuje OBA liczniki.

  SELECT pg_get_triggerdef(oid) FROM pg_trigger
  WHERE tgrelid='public.questions'::regclass AND NOT tgisinternal;
  SELECT pg_get_functiondef(tgfoid) FROM pg_trigger
  WHERE tgrelid='public.questions'::regclass AND tgname='questions_refresh_topic_count';

Odpowiedz wprost:
  a) ustawia question_count_ref czy tylko question_count?
  b) na jakich zdarzeniach się odpala?
  c) czy łapie UPDATE topic_id i przelicza OBA tematy, stary i nowy?

Punkt (c) jest krytyczny — to jest operacja panelu mapowania.

Test w transakcji z ROLLBACK: wstaw pytanie, przenieś je do innego tematu,
wyłącz (is_active = false). Po każdym kroku pokaż oba liczniki obu tematów.

Jeśli trigger nie utrzymuje question_count_ref albo gubi stary temat przy
przenosinach — przepisz go tak, żeby wołał refresh_topic_counts na wszystkich
tematach, których dotyczy zmiana.

BRAMKA: nie idź dalej bez tego. Cała reszta opiera się na tych licznikach.

=== 2. ZASIĘG BRAMKI REZERWY (punkt 5f z kontroli) ===

W raporcie napisałeś "isCemReserveUnlocked jest true globalnie". Chcę zobaczyć,
że sprawdzenie opublikowanych arkuszy jest ZAWĘŻONE DO PRODUKTU:

  EXISTS (SELECT 1 FROM cem_sessions WHERE product = $produkt AND is_published)

Pokaż ciało isCemReserveUnlocked i to zapytanie.

Test empiryczny: w transakcji z ROLLBACK ustaw is_published = true na jednym
arkuszu CEM i policz pulę dostępną studentowi KNNP jeszcze raz.
MUSI zostać 10 759. Jeśli spadnie do 10 487 — bramka nie jest zawężona
i publikacja pierwszego arkusza LDEW zabierze pytania studentom KNNP.

=== 3. USUNIĘCIE ref_total ===

scripts/2026-08-21-drop-ref-total.sql:
  ALTER TABLE public.topic_mastery_cache DROP COLUMN ref_total;

Powód: to jest wielkość TEMATU (ile ma pytań referencyjnych), a siedzi
w cache'u PER UŻYTKOWNIK, gdzie odświeża się dopiero po zakończeniu sesji.
Czyli mianownik do trafności byłby nieaktualny prawie zawsze. Wartość jest
identyczna z topics.question_count_ref — sprawdzone.

Popraw recalculateTopicMastery (przestaje liczyć ref_total) i kartę statystyk
(mianownik czyta z topics.question_count_ref).

=== 4. MERGE KROKU 5 NA MAIN, POTEM SEED POCZEKALNI ===

Kolejność jest ważna i to jest powód, dla którego seed czekał.

4a. Zmerguj wykluczenie poczekalni na main. Potwierdź, że jest tam także
    zmiana RPC due_review_question_ids — filtr w TypeScripcie jej nie dotyczy.
    Pokaż pg_get_functiondef tej funkcji z produkcji.

4b. PUŁAPKA NA SIATCE. Karta przedmiotu pokazuje "N działów". To COUNT
    po tematach. Poczekalnia doda się jako kolejny dział, jeśli to zliczanie
    nie odcina is_inbox. To INNE miejsce niż SELECT listy tematów.
    Zrób SNAPSHOT liczby działów dla wszystkich 12 przedmiotów LDEW PRZED
    seedem i wklej mi go.

4c. Nałóż scripts/2026-08-21-cem-inbox-topics.sql.
    SELECT count(*) FROM topics WHERE is_inbox;   -- ma być 12

4d. Powtórz snapshot z 4b i porównaj. Każda różnica to bug.

4e. SELECT count(*) FROM topics t JOIN subjects s ON s.id=t.subject_id
    WHERE t.is_inbox AND s.product <> 'ldew';   -- ma być 0

=== 5. BACKFILL ref_* (KROK 15b) ===

Dopiero po punkcie 3, bo ref_total już wtedy nie istnieje.

Odpal scripts/2026-08-21-backfill-ref-stats.sql z KROKU 15b.
NAJPIERW potwierdź parytet: pokaż obok siebie definicję ref_seen/ref_correct
z recalculateTopicMastery i z tego UPDATE-a. Muszą liczyć identycznie,
inaczej użytkownikom skoczy procent po pierwszej sesji.

Po backfillu:
  SELECT count(*) FILTER (WHERE ref_seen > 0) AS z_danymi, count(*) AS wszystkie
  FROM topic_mastery_cache;
  SELECT count(*) FROM topic_mastery_cache WHERE ref_correct > 0 AND ref_seen = 0;
  -- drugie MUSI byc 0

=== NA KONIEC ===

Odpal sekcję "Nienaruszalne — workflow na przedmioty" (sześć inwariantów)
i wklej komplet wyników. Dopiero wtedy rozmawiamy o deployu.
```

---

## Nienaruszalne — workflow na przedmioty

Dwa kursy na jednej platformie znaczy, że KNNP ma się przez całą tę robotę
**nie zauważyć, że coś się dzieje**. To nie jest miła zasada, tylko twarde
kryterium odbioru. Wklej to jako osobne zadanie po KROKU 4B i jeszcze raz
po KROKU 13.

```
Zadanie kontrolne: udowodnij, że workflow na przedmioty jest nietknięty.
Nie zmieniaj kodu, chyba że coś nie przechodzi.

Sześć inwariantów. Każdy potwierdź zapytaniem albo screenem, nie zdaniem.

1. topics.question_count znaczy dokładnie to co przed migracją: liczba
   aktywnych pytań w temacie. Definicja się NIE zmieniła, zmienił się tylko
   sposób jej przeliczania. Pokaż SUM(question_count) i porównaj z
   COUNT(*) FROM questions WHERE is_active.

2. Liczba działów na karcie każdego przedmiotu jest taka sama jak przed
   seedem poczekalni. To ten licznik, który najłatwiej wywalić — poczekalnia
   jest tematem i dolicza się do "16 działów", jeśli COUNT nie odcina is_inbox.
   Zrób snapshot PRZED i porównaj PO, dla wszystkich przedmiotów, nie dla jednego.

3. Żaden przedmiot KNNP ani OSCE nie ma poczekalni:
   SELECT count(*) FROM topics t JOIN subjects s ON s.id=t.subject_id
   WHERE t.is_inbox AND s.product <> 'ldew';   -- 0

4. Ścieżki KNNP nie dostały ANI JEDNEGO nowego zapytania ani nowej kolumny
   w SELECT. Przejdź diffem po loadKnnpSubjects, knnpCatalogCache
   i loadSubjectDashboard i pokaż, że jedyna zmiana to warunek is_inbox = false
   (który dla KNNP i tak nic nie odcina, bo poczekalni tam nie ma).

5. Rozmiar puli pytań dostępnych studentowi KNNP jest identyczny przed i po.
   Policz to zapytaniem dla trzech losowych przedmiotów KNNP.

6. Liczniki referencyjne dla KNNP SĄ policzone, choć nikt ich nie renderuje.
   SELECT count(*) FROM topics t JOIN subjects s ON s.id=t.subject_id
   WHERE s.product='knnp' AND t.question_count_ref > 0;   -- > 0

Punkt 6 jest celowo odwrotny do reszty: infrastruktura ma być gotowa,
tylko niewidoczna. Jeśli punkty 1-5 przechodzą, a 6 daje zero — zrobiłeś
za dużo i po włączeniu KNNP statystyki zaczną się od zera.
```

---

## Jak włączyć KNNP później

Gdy zdecydujecie, że studenci na roku mają dostać filtr „Z egzaminów":

1. Dopisz `'knnp'` do `SOURCE_FILTER_LIVE` w `lib/products.ts`.
2. Deploy.

To wszystko. Liczniki są już policzone, `source` wypełniony, cache mastery
zbiera `ref_*` od pierwszego dnia. Nie ma migracji, nie ma backfillu,
nie ma przeliczania — i statystyki studenta nie startują od zera, tylko
pokazują całą jego historię.

Przed włączeniem warto zerknąć na rozkład z KROKU 4B: jeśli w KNNP segment
„Autorskie" byłby prawie pusty, filtr niewiele daje i lepiej poczekać,
aż dojdą wasze autorskie pytania do przedmiotów podstawowych.

---

## Prompty awaryjne

### Cursor wyszedł poza zakres

```
Stop. Wyszedłeś poza zakres zadania. Wypisz listę wszystkich plików, które
zmieniłeś, i przy każdym jedno zdanie: czy ta zmiana należała do zadania,
o które prosiłem. Cofnij wszystko, co nie należało. Nie tłumacz, dlaczego
to była dobra zmiana — ma być osobny PR albo wcale.
```

### Coś się zepsuło po deployu

```
Zanim cokolwiek naprawisz:
1. Wypisz DOKŁADNY objaw — co widzi użytkownik, jaki błąd w logach.
2. Trzy najbardziej prawdopodobne przyczyny, uszeregowane.
3. Dla każdej: jedno zapytanie albo jedna komenda, która ją potwierdzi lub wykluczy.
4. Dopiero potem proponuj fix.

Nie zgaduj i nie "napraw na wszelki wypadek" trzech rzeczy naraz — wtedy
nie wiadomo, która pomogła.
```

### Liczniki się rozjechały

```
SELECT t.id, t.question_count AS w_tabeli,
       (SELECT count(*) FROM questions q
        WHERE q.topic_id = t.id AND q.is_active) AS naprawde,
       t.question_count_ref AS ref_w_tabeli,
       (SELECT count(*) FROM questions q JOIN subjects s2 ON s2.id = t.subject_id
        WHERE q.topic_id = t.id AND q.is_active
          AND q.source = ANY(public.reference_sources(s2.product))) AS ref_naprawde
FROM topics t
WHERE t.question_count <> (SELECT count(*) FROM questions q
                           WHERE q.topic_id = t.id AND q.is_active);

Wklej wynik. Potem: SELECT refresh_topic_counts(ARRAY(SELECT id FROM topics));
i pokaż, czy tabela jest pusta po ponownym odpaleniu diagnostyki.

Jeśli dalej się rozjeżdża — refresh_topic_counts używa GROUP BY zamiast
CROSS JOIN LATERAL. Popraw.
```

### Cofamy fazę

```
1. Wypisz, które migracje wchodzą w skład tej fazy.
2. Pokaż ich wersje down i powiedz, czy któraś jest destrukcyjna
   (czy cofnięcie kasuje dane, których nie da się odtworzyć).
3. NIE odpalaj nic, dopóki nie potwierdzę.
```

### Cursor twierdzi, że działa, a nie masz pewności

```
Nie chcę opisu, chcę dowód. Dla każdego punktu uznanego za zrobiony pokaż
JEDNO z trzech:
- surowy wynik zapytania SQL
- output przechodzącego testu
- screenshot

Punkty bez dowodu traktuję jako niezrobione.
```
