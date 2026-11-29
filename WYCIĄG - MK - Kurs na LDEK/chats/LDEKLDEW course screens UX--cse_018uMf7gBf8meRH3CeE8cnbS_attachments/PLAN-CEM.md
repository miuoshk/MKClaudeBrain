# Plan implementacji: baza CEM obok pytań autorskich

**Projekt:** Kurs na LDEK / LDEW (Zenit Labs)
**Data:** 2026-08-20
**Wykonawca:** Cursor · **Zamawiający:** Miłosz

---

## 0. Jak używać tego dokumentu

Fazy są **sekwencyjne** i każda jest osobnym PR-em. Faza 0 wchodzi na produkcję
zanim pojawi się choćby jedno pytanie CEM — jej celem jest to, żeby dane, które
przyjdą za tydzień albo za pół roku, miały gotowe miejsce.

Każda faza ma na końcu blok **`PROMPT DO CURSORA`** — wklejasz go w całości,
bez skracania. Nie wklejaj dwóch faz naraz.

Przed każdą fazą Cursor ma obowiązek przeczytać `ARCHITECTURE.md`
i `supabase-schema.sql`. Ten dokument opisuje **cel**, nie zastępuje kodu.

---

## 1. Stan obecny — co już jest

Wyprowadzone z `ARCHITECTURE.md` i konwencji fabryki. Jeżeli coś się rozjechało,
**kod ma rację, nie ten dokument.**

**Stack:** Next.js 16.2 (App Router) · React 19.2 · TS strict · Tailwind v4 ·
Supabase (SSR + admin) · Zustand persist · Radix UI · ts-fsrs 5.3 · Zod 4 ·
Recharts · lucide-react · Vercel (auto-deploy z `main`).

**Tabele, których dotyczy zmiana:**

| Tabela | Co trzyma | Co się zmieni |
|---|---|---|
| `questions` | pytania | +`source`, +dedup, +metadane CEM |
| `topics` | tematy w przedmiocie, `question_count`, `knowledge_card` | +`question_count_cem`, +`is_inbox` |
| `subjects` | przedmioty, `product` (`knnp`/`osce`/`ldew`), `year`, `track` | bez zmian |
| `user_question_progress` | stan FSRS per pytanie per user | **bez zmian** (kluczowe, patrz §2.2) |
| `topic_mastery_cache` | `mastery_score`, `avg_retrievability`, `weakness_rank` | +wycinek CEM |
| `profiles` | `current_product`, `exam_date`, `exam_readiness_score` | +2 ustawienia |
| `study_sessions` | `mode`, `session_insights` | +`source_filter` |

**Silnik ANTARES** — `features/session/lib/antares/`:
`buildAntaresInteligentnaSession.ts` (pula kandydatów), `sessionComposer.ts`
(proporcje due/new/leech, interleave), `urgencyScore.ts`, `newQuestionPriority.ts`,
`recalculateTopicMastery.ts`, `examReadiness.ts`.

**Tryby sesji:** `inteligentna` (ANTARES) · `przeglad` (w UI: „Nauka klasyczna") ·
`katalog` (browse).

**Formaty ID (LDEW):** `subjects.id` = `ldew-periodontologia`;
`topics.id` = `PER-01`; `questions.id` = `per-01-007`.
**Uwaga: ID pytania koduje temat.** To ma konsekwencje — §2.2.

---

## 2. Sześć decyzji architektonicznych

Każda z uzasadnieniem, bo Cursor ma je zrozumieć, a nie tylko wykonać.

### 2.1. `source` to kolumna, nie osobna tabela

Pytanie CEM i pytanie autorskie mają **identyczną strukturę** — trzon, pięć opcji
`a`–`e`, klucz, wyjaśnienie. Trzymanie ich w dwóch tabelach oznaczałoby
dublowanie każdego joinu, każdego RLS-a i całego FSRS-a.

`source question_source NOT NULL DEFAULT 'own'` — enum, nie boolean. Boolean
`is_cem` umiera w dniu, w którym dojdzie trzecie źródło (licencjonowany zestaw,
pytania od użytkowników, baza z innej uczelni).

### 2.2. Pytania CEM dostają WŁASNĄ przestrzeń ID — `cem-{sesja}-{nr}`

**To jest najważniejsza decyzja w całym dokumencie.**

Wasze ID koduje temat: `per-01-007` znaczy „temat PER-01, pytanie 7". Dla pytań
autorskich to działa, bo temat jest znany w chwili pisania.

Pytanie CEM przychodzi z arkusza i **nie wie jeszcze, do którego tematu należy**.
Gdyby dostało ID w schemacie tematowym, to po przypisaniu do właściwego tematu
trzeba by je przenumerować — a `questions.id` jest kluczem obcym w
`user_question_progress`, `session_answers`, `saved_questions` i
`question_discussions`. Zmiana PK po fakcie = kasacja historii FSRS użytkowników.

Dlatego:

```
pytanie autorskie:  per-01-007      (ID koduje temat, jak dotąd)
pytanie CEM:        cem-23j-087     (ID koduje ARKUSZ i numer w arkuszu)
```

Zalety, wszystkie za darmo:
- `topic_id` można zmieniać dowolnie, ID zostaje — przypisanie do tematu to
  zwykły `UPDATE`, nie migracja;
- powtórny import tego samego arkusza jest idempotentny przez `ON CONFLICT (id)`;
- ID jest czytelne dla człowieka i odtwarzalne z papierowego arkusza.

### 2.3. Powtarzalność modelujemy przez tabelę wystąpień, nie przez duplikaty

CEM recyklinguje pytania między sesjami. Naiwne rozwiązanie — wstawić to samo
pytanie trzy razy — daje trzy osobne karty FSRS na jedną wiedzę, trzy razy
zawyżony licznik i studenta, który widzi to samo pytanie trzy razy w jednej sesji.

Model docelowy: **jeden wiersz w `questions` na jedno RÓŻNE pytanie**, plus

```
cem_question_occurrences (cem_session_id, question_number) → question_id
```

Stąd `repeat_count` (zdenormalizowany na `questions`), stąd badge
„Powtarzało się 3×", stąd cały tryb „Egzaminy CEM" (arkusz = `SELECT`
z occurrences po sesji, `ORDER BY question_number`).

### 2.4. Placeholder na niezmapowane pytania to temat-poczekalnia, nie `topic_id IS NULL`

`questions.topic_id` jest `NOT NULL` i cała maszyneria (liczniki, mastery,
composer) zakłada, że temat istnieje. Rozluźnienie tego pociągnie za sobą
`null`-check w kilkunastu miejscach i pierwszy zapomniany wywali produkcję.

Zamiast tego: **jeden temat-poczekalnia na przedmiot**, `is_inbox = true`.

```
INBOX-PER · 'Do przypisania (CEM)' · display_order = -1 · is_inbox = true
```

Poczekalnia jest wykluczona z: siatki tematów, agregatu przedmiotu, puli
kandydatów ANTARES-a, `recalculateTopicMastery` i `examReadiness`. Jedno miejsce,
w którym jest widoczna, to panel mapowania (Faza 1).

Zysk: pytanie CEM może wylądować w bazie **tego samego dnia, w którym dostaniecie
arkusz**, bez czekania na decyzję tematyczną, i przy tym jest niewidoczne dla
studenta. To jest dokładnie ten „placeholder", o który prosiłeś.

### 2.5. Rezerwa puli CEM jest deterministyczna i globalna

Pytań CEM jest skończenie wiele. Jeśli ANTARES wypali je wszystkie w pierwszym
tygodniu, na tydzień przed egzaminem nie ma z czego zrobić uczciwej próby
generalnej.

Rozwiązanie bez żadnego stanu per-user:

```sql
reserve_bucket = (abs(hashtext(id)::bigint) % 100)::smallint   -- raz, przy insercie
```

Rezerwa = `reserve_bucket >= 70` (30% puli). Stabilne między sesjami, stabilne
między deployami, zero dodatkowych tabel. Użytkownik może wyłączyć ochronę
(`profiles.protect_cem_pool`), wtedy filtr po prostu nie jest nakładany.

### 2.6. Mastery: dokładamy wycinek CEM, nie przebudowujemy klucza cache'u

Kuszące jest dorzucenie `source` do klucza `topic_mastery_cache` (wiersz per
user × temat × źródło). Kosztuje to przepisanie `recalculateTopicMastery`,
`examReadiness` i `weakness_rank` — czyli całej matematyki, na której stoi
produkt.

Tańsza i wystarczająca ścieżka: istniejący wiersz nadal znaczy „wszystko"
(zero regresji), a obok dochodzą trzy liczniki wycinka CEM:
`cem_total`, `cem_seen`, `cem_correct`. Autorskie = całość minus CEM.
Trafność CEM liczy się z nich jednym dzieleniem.

---

## 3. FAZA 0 — migracja schematu

**Cel:** dane CEM mają gotowe miejsce. **Zero zmian w UI. Zero zmian w zachowaniu.**
Po tej fazie aplikacja wygląda i działa identycznie.

### 3.1. Migracja

Plik: `supabase/migrations/<timestamp>_cem_source.sql`

```sql
BEGIN;

-- ── 1. Źródło pytania ────────────────────────────────────────────────
CREATE TYPE public.question_source AS ENUM ('own', 'cem');

ALTER TABLE public.questions
  ADD COLUMN source              public.question_source NOT NULL DEFAULT 'own',
  ADD COLUMN first_seen_session  text,
  ADD COLUMN repeat_count        smallint NOT NULL DEFAULT 0,
  ADD COLUMN reserve_bucket      smallint,
  ADD COLUMN explanation_status  text NOT NULL DEFAULT 'reviewed';

ALTER TABLE public.questions
  ADD CONSTRAINT questions_explanation_status_chk
  CHECK (explanation_status IN ('missing', 'draft', 'reviewed'));

-- deterministyczny bucket 0..99, liczony raz, nigdy nie zmieniany
-- UWAGA: rzutowanie na bigint jest obowiązkowe. hashtext() zwraca int4,
-- a abs(-2147483648) w int4 rzuca „integer out of range" i wywala całą migrację.
UPDATE public.questions
SET reserve_bucket = (abs(hashtext(id)::bigint) % 100)::smallint
WHERE reserve_bucket IS NULL;

ALTER TABLE public.questions ALTER COLUMN reserve_bucket SET NOT NULL;

-- odcisk treści do deduplikacji (kolumna generowana — nie da się rozjechać)
ALTER TABLE public.questions
  ADD COLUMN content_hash text
  GENERATED ALWAYS AS (
    md5(lower(regexp_replace(question_text, '[^[:alnum:]]+', '', 'g')))
  ) STORED;

CREATE INDEX questions_content_hash_idx ON public.questions (content_hash);
CREATE INDEX questions_topic_source_active_idx
  ON public.questions (topic_id, source, is_active);

-- ── 2. Sesje egzaminacyjne CEM ───────────────────────────────────────
CREATE TABLE public.cem_sessions (
  id              text PRIMARY KEY,               -- 'ldew-2023-jesien'
  product         text    NOT NULL,               -- 'ldew' | 'ldek'
  short_code      text    NOT NULL UNIQUE,        -- '23j'  → używane w ID pytań
  label           text    NOT NULL,               -- 'Jesień 2023'
  ordinal         integer,                        -- numer egzaminu (zliczanie)
  held_on         date,
  total_questions integer NOT NULL DEFAULT 0,
  is_published    boolean NOT NULL DEFAULT false, -- czy widoczna dla studentów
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

-- ── 3. Wystąpienia pytania w arkuszach ───────────────────────────────
CREATE TABLE public.cem_question_occurrences (
  cem_session_id  text    NOT NULL REFERENCES public.cem_sessions(id) ON DELETE CASCADE,
  question_number integer NOT NULL,
  question_id     text    NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  PRIMARY KEY (cem_session_id, question_number)
);

CREATE INDEX cem_occ_question_idx ON public.cem_question_occurrences (question_id);

-- ── 4. Temat-poczekalnia ─────────────────────────────────────────────
ALTER TABLE public.topics
  ADD COLUMN is_inbox           boolean NOT NULL DEFAULT false,
  ADD COLUMN question_count_cem integer NOT NULL DEFAULT 0;

-- ── 5. Ustawienia użytkownika ────────────────────────────────────────
ALTER TABLE public.profiles
  ADD COLUMN protect_cem_pool        boolean NOT NULL DEFAULT true,
  ADD COLUMN default_question_source text    NOT NULL DEFAULT 'all';

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_default_source_chk
  CHECK (default_question_source IN ('all', 'cem', 'own'));

-- ── 6. Wycinek CEM w cache mastery ───────────────────────────────────
ALTER TABLE public.topic_mastery_cache
  ADD COLUMN cem_total   integer NOT NULL DEFAULT 0,
  ADD COLUMN cem_seen    integer NOT NULL DEFAULT 0,
  ADD COLUMN cem_correct integer NOT NULL DEFAULT 0;

-- ── 7. Ślad źródła na sesji (do statystyk) ───────────────────────────
ALTER TABLE public.study_sessions
  ADD COLUMN source_filter text NOT NULL DEFAULT 'all';

COMMIT;
```

### 3.2. Funkcje pomocnicze

Plik: `supabase/migrations/<timestamp>_cem_functions.sql`

```sql
-- Przelicza OBA liczniki tematu. Zastępuje dotychczasowy
-- `UPDATE topics SET question_count = ...` na końcu każdego batcha.
-- CROSS JOIN LATERAL, a NIE zwykłe podzapytanie z GROUP BY.
-- Temat, który stracił wszystkie pytania, wypadłby z GROUP BY i zachował
-- stary licznik. To dokładnie przypadek poczekalni po zmapowaniu ostatniego
-- pytania — czyli najczęstsza operacja w tym module.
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

-- Przelicza repeat_count po imporcie arkusza.
CREATE OR REPLACE FUNCTION public.refresh_cem_repeat_counts()
RETURNS void LANGUAGE sql SECURITY DEFINER AS $$
  UPDATE public.questions q
  SET repeat_count = COALESCE(o.n, 0)
  FROM (
    SELECT question_id, COUNT(*)::smallint AS n
    FROM public.cem_question_occurrences
    GROUP BY question_id
  ) o
  WHERE q.id = o.question_id AND q.repeat_count IS DISTINCT FROM o.n;
$$;
```

> Obie funkcje przetestowane na PostgreSQL 16 na makiecie Waszego schematu.
> Wersja z `CROSS JOIN LATERAL` poprawnie zeruje licznik tematu, z którego
> wyprowadzono wszystkie pytania; wersja z `GROUP BY` tego **nie robi**.

### 3.3. Seed poczekalni

Jeden temat na przedmiot LDEW. Prefiksy wypisz z realnej tabeli `topics`,
**nie wyprowadzaj ich z `subjects.id`** — nie da się (`ldew-choroby-sluzowki` → `SLU`).

```sql
INSERT INTO public.topics (id, subject_id, display_order, name, question_count, is_inbox)
VALUES
  ('INBOX-PER', 'ldew-periodontologia',   -1, 'Do przypisania (CEM)', 0, true),
  ('INBOX-SLU', 'ldew-choroby-sluzowki',  -1, 'Do przypisania (CEM)', 0, true),
  ('INBOX-END', 'ldew-endodoncja',        -1, 'Do przypisania (CEM)', 0, true),
  ('INBOX-ZAC', 'ldew-zachowawcza',       -1, 'Do przypisania (CEM)', 0, true),
  ('INBOX-ORT', 'ldew-ortodoncja',        -1, 'Do przypisania (CEM)', 0, true)
ON CONFLICT (id) DO UPDATE
  SET name = EXCLUDED.name, is_inbox = true, display_order = -1;
```

> `subjects.id` powyżej są **do zweryfikowania** — `ldew-periodontologia`,
> `ldew-choroby-sluzowki` i `ldew-endodoncja` mam potwierdzone z handoverów
> fabryki, resztę zgaduję. Cursor: `SELECT id, name FROM subjects WHERE product = 'ldew'`
> i popraw listę zanim odpalisz.

### 3.4. RLS

Nowe tabele muszą dostać polityki, inaczej Supabase je domyślnie zamknie
i pierwsze zapytanie z frontu zwróci pustkę **bez błędu**.

```sql
ALTER TABLE public.cem_sessions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cem_question_occurrences  ENABLE ROW LEVEL SECURITY;

CREATE POLICY cem_sessions_read ON public.cem_sessions
  FOR SELECT TO authenticated USING (is_published = true);

CREATE POLICY cem_occ_read ON public.cem_question_occurrences
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM public.cem_sessions s
            WHERE s.id = cem_session_id AND s.is_published)
  );
```

Zapis wyłącznie przez `service_role_key` — zgodnie z tym, jak już działają
operacje admina (`ROTA_OWNER_IDS`).

### 3.5. Wykluczenie poczekalni z istniejących zapytań

To jest jedyne miejsce w Fazie 0, w którym ruszasz kod aplikacji. Znajdź
**każde** zapytanie czytające `topics` i dołóż `AND is_inbox = false`.
Punkty startowe do grepa:

- `features/shared/server/knnpCatalogCache.ts` (i odpowiednik dla `product = 'ldew'`)
- `features/subjects/server/loadKnnpSubjects.ts` (i odpowiednik LDEW)
- `features/session/server/buildAntaresInteligentnaSession.ts`
- `features/session/lib/antares/recalculateTopicMastery.ts`
- `features/session/lib/antares/examReadiness.ts`
- każdy komponent renderujący siatkę tematów

```bash
rg -n "from\(['\"]topics['\"]\)|FROM topics|topic_id" --type ts
```

### 3.6. Kryteria akceptacji Fazy 0

- [ ] Migracja przechodzi na kopii produkcji i jest odwracalna (napisz `down`).
- [ ] `SELECT count(*) FROM questions WHERE source = 'own'` = liczba pytań sprzed migracji.
- [ ] `SELECT count(*) FROM questions WHERE reserve_bucket IS NULL` = 0.
- [ ] Siatka przedmiotów, siatka tematów i licznik „2838 pytań" pokazują **te same
      liczby co przed migracją** (poczekalnie są puste, więc to test wykluczenia).
- [ ] Sesja inteligentna startuje i kończy się bez zmian w zachowaniu.
- [ ] `refresh_topic_counts` na dowolnym temacie daje ten sam `question_count`,
      co dotychczasowy `UPDATE`.

### PROMPT DO CURSORA — Faza 0

```
Zadanie: migracja schematu pod drugie źródło pytań (baza CEM). ZERO zmian w UI
i zero zmian w zachowaniu aplikacji — po tym PR-ze użytkownik nie widzi różnicy.

Najpierw przeczytaj ARCHITECTURE.md i supabase-schema.sql. Potem wykonaj
sekcje 3.1–3.5 z załączonego planu, dosłownie:

1. Migracja `_cem_source.sql` — sekcja 3.1 planu, przepisz 1:1.
2. Funkcje `refresh_topic_counts` i `refresh_cem_repeat_counts` — sekcja 3.2.
3. Seed poczekalni — sekcja 3.3, ale NAJPIERW wykonaj
   `SELECT id, name FROM subjects WHERE product = 'ldew'` i popraw listę
   subject_id na realną. Nie zgaduj.
4. Polityki RLS — sekcja 3.4.
5. Wyklucz poczekalnie: znajdź KAŻDE zapytanie czytające tabelę `topics`
   i dołóż warunek `is_inbox = false`. Zacznij od plików wypisanych w 3.5,
   ale przejedź grepem cały `features/` i `app/`. Wypisz w opisie PR-a listę
   plików, które zmieniłeś.

Napisz też migrację `down`.

Na koniec przejedź checklistę z sekcji 3.6 i wklej wyniki zapytań kontrolnych.

Czego NIE robisz w tym PR-ze: nie dotykasz UI, nie dodajesz filtra źródła,
nie ruszasz ANTARES-a poza wykluczeniem poczekalni z puli kandydatów.
```

---

## 4. FAZA 1 — import arkusza CEM i mapowanie na tematy

**Cel:** arkusz CEM wjeżdża do bazy tego samego dnia, w którym go dostajecie,
ląduje w poczekalni, a mapowanie na tematy jest oddzielną, wygodną czynnością.

### 4.1. Rozszerzenie `to_sql.py`

Skrypt `ldek-eksport/scripts/to_sql.py` dostaje trzy flagi:

```bash
python3 bin/to_sql.py arkusz-2023j.txt \
  --source cem \
  --cem-session ldew-2023-jesien \
  --schema ldew \
  --output wyniki/cem-2023j.sql
```

Przy `--source cem` skrypt:

1. **Nie przyjmuje `--topic-id`** — temat ustala się później. `topic_id` = poczekalnia
   przedmiotu (nowa flaga `--inbox INBOX-PER`).
2. **Numeruje ID z arkusza, nie przez CTE:** `cem-{short_code}-{LPAD(nr,3,'0')}`.
   Numeracja przez `ROW_NUMBER()` jest tu wręcz szkodliwa — numer w arkuszu
   jest daną, nie artefaktem.
3. Ustawia `explanation_status`: `'missing'` gdy pole `WYJAŚNIENIE:` jest puste,
   `'draft'` gdy wygenerowane maszynowo, `'reviewed'` po walidacji człowieka.
4. Dopisuje wiersz do `cem_question_occurrences`.
5. Kończy batch wywołaniem `refresh_topic_counts` + `refresh_cem_repeat_counts`
   zamiast dotychczasowego `UPDATE topics SET question_count`.

### 4.2. Deduplikacja przy imporcie

Trzy przypadki, trzy różne zachowania. To jest sedno importu.

```sql
-- dla każdego pytania z arkusza, przed insertem:
SELECT id, source, topic_id
FROM public.questions
WHERE content_hash = md5(lower(regexp_replace($stem, '[^[:alnum:]]+', '', 'g')))
  AND is_active;
```

| Wynik | Co robić |
|---|---|
| brak trafienia | `INSERT` nowego pytania do poczekalni + wiersz w occurrences |
| trafienie, `source = 'cem'` | **NIE wstawiaj pytania.** Dopisz tylko occurrence. `repeat_count` podniesie funkcja. |
| trafienie, `source = 'own'` | **Zatrzymaj się i zgłoś.** Napisaliście pytanie, które CEM naprawdę zadał — patrz niżej. |

Trzeci przypadek jest cenny, nie kłopotliwy: znaczy, że fabryka trafiła w realne
pytanie egzaminacyjne. Domyślne zachowanie: wstaw pytanie CEM jako osobny wiersz
(to ono jest kanoniczne), a autorskie oznacz `is_active = false` z komentarzem —
ale **decyzję zostaw człowiekowi**, wypisz listę w raporcie z importu.

> `content_hash` łapie tylko identyczny trzon. Parafrazy nie złapie. Do wykrywania
> parafraz przyda się później podobieństwo trigramowe (`pg_trgm`, `similarity() > 0.85`)
> jako raport do ręcznego przejrzenia — **nie** jako automatyczna decyzja.

### 4.3. Panel mapowania (`/admin/cem/inbox`)

Prosty, jednoekranowy, klawiaturowy. To narzędzie robocze, nie produkt.

```
┌─────────────────────────────────────────────────────────────┐
│ Poczekalnia CEM · Periodontologia · 41 do przypisania       │
├─────────────────────────────────────────────────────────────┤
│ cem-23j-087   Jesień 2023 · nr 87                           │
│ Wskaż strukturę, która NIE wchodzi w skład przyzębia:       │
│ a. dziąsło  b. nabłonek łączący  c. ozębna  d. miazga …     │
│                                                              │
│ Temat: [PER-01 Podstawy anatomii i fizjologii ▾]  [Zapisz]  │
│ Podpowiedzi: PER-01 (0.71) · PER-04 (0.22) · PER-02 (0.09)  │
└─────────────────────────────────────────────────────────────┘
```

Wymagania:
- lista pytań z `topic_id LIKE 'INBOX-%'` dla wybranego przedmiotu;
- dropdown z tematami tego przedmiotu (`is_inbox = false`, `ORDER BY display_order`);
- zapis = `UPDATE questions SET topic_id = $1 WHERE id = $2`, potem
  `refresh_topic_counts(ARRAY[$1, $stary_inbox])`;
- skróty klawiszowe: `1`–`9` przypisuje do N-tego tematu, `Enter` zapisuje i idzie
  dalej, `S` pomija. Przy 200 pytaniach na arkusz to jest różnica między
  dwiema godzinami a dwudziestoma minutami;
- **podpowiedź tematu** — pierwsza wersja: ranking po pokryciu słów kluczowych
  z `topics.name` i `topics.knowledge_card`. Wystarczy `ts_rank` na
  `to_tsvector('simple', question_text)`. Nie buduj na to embeddingów w v1.

Dostęp: `ROTA_OWNER_IDS`, tak jak reszta operacji admina.

### 4.4. Wyjaśnienia do pytań CEM

**CEM publikuje pytania i klucz. Nie publikuje wyjaśnień.** To znaczy, że
zaimportowane pytania mają puste `explanation`, a `explanation` jest tym,
za co studenci płacą.

Dlatego `explanation_status` z Fazy 0. Przepływ:

```
import (missing) → fabryka pisze wyjaśnienie (draft) → walidacja człowieka (reviewed)
```

Pytania z `explanation_status = 'missing'` **mogą** być serwowane (klucz jest
poprawny), ale UI ma pokazać zamiast wyjaśnienia: *„Wyjaśnienie w przygotowaniu"*.
Alternatywnie ustaw je na `is_active = false` do czasu opracowania — decyzja
biznesowa, nie techniczna.

To jest osobna taśma dla fabryki (`ldek-fabryka`), nie zadanie dla Cursora.

### 4.5. Kryteria akceptacji Fazy 1

- [ ] Import tego samego arkusza dwa razy nie tworzy duplikatów ani nie podbija `repeat_count`.
- [ ] Import drugiego arkusza z 30% powtórzeń tworzy tylko nowe pytania, a powtórzonym
      podbija `repeat_count` do 2.
- [ ] Pytania w poczekalni **nie pojawiają się** w żadnej sesji ani w katalogu.
- [ ] Po zmapowaniu pytania liczniki obu tematów (poczekalni i docelowego) są poprawne.
- [ ] Panel przechodzi 50 pytań na samej klawiaturze, bez myszy.

### PROMPT DO CURSORA — Faza 1

```
Zadanie: import arkuszy CEM do poczekalni + panel mapowania na tematy.
Wymaga wdrożonej Fazy 0.

Zakres:
1. Endpoint/skrypt importu arkusza. Wejście: JSON z polami
   {number, question_text, options{a..e}, correct_option_id, explanation?}.
   Logika deduplikacji — sekcja 4.2 planu, TRZY przypadki, każdy inaczej.
   ID pytania: `cem-{short_code}-{numer 3 cyfry}`. NIE numeruj przez ROW_NUMBER.
2. Panel /admin/cem/inbox — sekcja 4.3. Ma być klawiaturowy: cyfry przypisują,
   Enter zapisuje i przechodzi dalej, S pomija. Podpowiedź tematu przez ts_rank
   na to_tsvector('simple', question_text) vs topics.name + knowledge_card.
   Żadnych embeddingów.
3. Po każdym zapisie wołaj refresh_topic_counts na OBU tematach — poczekalni
   i docelowym. Zapomnienie o poczekalni to najczęstszy błąd w tym miejscu.
4. Raport z importu: ile nowych, ile powtórzeń, lista kolizji z pytaniami
   autorskimi (source='own') do ręcznej decyzji.

Dostęp do panelu: ROTA_OWNER_IDS, jak reszta admina.

Testy: import tego samego arkusza dwa razy musi być idempotentny. Napisz na to test.
```

---

## 5. FAZA 2 — filtr źródła w UI

**Cel:** to, co widać na makiecie. Źródło jest **parametrem**, nie trybem nauki.

Makieta klikalna: https://claude.ai/code/artifact/244cfcf2-a6da-4888-849e-6dd74894fd24

### 5.1. Typ i stan

```ts
// features/session/types.ts  (albo najbliższy istniejący plik z typami sesji)
export type QuestionSource = 'all' | 'cem' | 'own';
```

Stan trzymany w Zustand z `persist` (macie już ten wzorzec), klucz per produkt:

```ts
// features/shared/stores/useSourceFilter.ts
type SourceFilterState = {
  source: QuestionSource;
  setSource: (s: QuestionSource) => void;
};
```

Dodatkowo **czytelny z URL** (`?src=cem`), żeby dało się wysłać link i żeby
back/forward działał. URL wygrywa nad store'em przy pierwszym renderze.

Wartość początkowa: `profiles.default_question_source`.

### 5.2. Komponent

`features/shared/components/SourceFilter.tsx` — Radix `ToggleGroup` (macie
w zależnościach), trzy segmenty, każdy z licznikiem:

```
ŹRÓDŁO PYTAŃ   [ Wszystkie 424 ] [ CEM 41 ] [ Autorskie 383 ]
```

Liczniki są **prawdziwe i policzone serwerowo** — `topics.question_count`
i `question_count_cem` zagregowane po przedmiocie. Licznik, który kłamie,
jest gorszy niż brak licznika.

### 5.3. Miejsca do podpięcia

| Miejsce | Co się zmienia |
|---|---|
| Strona przedmiotu | `SourceFilter` pod H1; przelicza kafle tematów, „Dostępnych pytań", karty statystyk |
| Modal działu | pasek „Źródło pytań" z podpisem *dziedziczone ze strony przedmiotu* + możliwość nadpisania lokalnie |
| Katalog pytań | filtr źródła + filtr sesji CEM + filtr „tylko powtarzalne" |
| `startSession(params)` | nowy parametr `source: QuestionSource`, zapisywany do `study_sessions.source_filter` |
| Ustawienia | `default_question_source`, `protect_cem_pool` |

### 5.4. Badge źródła

`features/session/components/QuestionSourceBadge.tsx`

```
CEM · Jesień 2021 · nr 87        złota pigułka, ikona dokumentu
Powtarzało się 3×                 druga pigułka, tylko gdy repeat_count > 1
Autorskie                         miętowa pigułka
```

Renderowany w sesji nad trzonem pytania i w katalogu przy każdym wierszu.
Dane: `source`, `first_seen_session` → `cem_sessions.label`, `repeat_count`,
numer z `cem_question_occurrences`.

### 5.5. Stany chude i puste — obowiązkowe

Pokrycie CEM jest nierówne. Dział z dwoma pytaniami CEM **musi** być obsłużony,
bo inaczej filtr prowadzi w ślepy zaułek.

Reguły:
- `dostępnych < 5` przy filtrze CEM → pasek informacyjny w modalu:
  *„W tym dziale mamy tylko N pytań CEM"* + przełącznik **„Uzupełnij autorskimi"**,
  domyślnie **włączony**;
- pigułki liczby pytań większe niż dostępna pula → wyszarzone i przekreślone,
  nie ukryte (użytkownik ma widzieć, dlaczego nie może wybrać 50);
- `dostępnych = 0` → kafel tematu wyszarzony z podpisem *„Brak pytań CEM"*,
  przycisk „Rozpocznij" nieaktywny. Nigdy pusty ekran po kliknięciu.

### 5.6. Kryteria akceptacji Fazy 2

- [ ] Zmiana filtra przelicza **wszystkie** liczby na ekranie, nie tylko część.
- [ ] Filtr przeżywa reload i jest w URL-u.
- [ ] Wybrana liczba pytań większa niż dostępna pula nie da się zatwierdzić.
- [ ] Dział z 0 pytań CEM nie pozwala wystartować pustej sesji.
- [ ] Badge pokazuje poprawną sesję i numer dla pytania, które wystąpiło 3×
      (pokazuj **pierwsze** wystąpienie, `first_seen_session`).
- [ ] Flaga `NEXT_PUBLIC_FEATURE_CEM_SOURCE=false` chowa cały filtr i przywraca
      zachowanie sprzed fazy.

### PROMPT DO CURSORA — Faza 2

```
Zadanie: filtr źródła pytań w UI. Wymaga Faz 0 i 1.

Makieta referencyjna (klikalna, pokazuje zachowanie):
https://claude.ai/code/artifact/244cfcf2-a6da-4888-849e-6dd74894fd24

ZASADA NADRZĘDNA: źródło to FILTR, nie tryb nauki. Nie dodawaj czwartej karty
obok „Inteligentna sesja / Nauka klasyczna / Katalog pytań". Modal działu ma
zostać strukturalnie taki sam — dochodzi jeden pasek, nic więcej.

Zakres: sekcje 5.1–5.5 planu.
- typ QuestionSource = 'all' | 'cem' | 'own'
- Zustand persist + odczyt z ?src= w URL (URL wygrywa przy pierwszym renderze)
- komponent SourceFilter na Radix ToggleGroup, liczniki liczone SERWEROWO
  z topics.question_count i question_count_cem
- badge źródła w sesji i w katalogu
- stany chude i puste wg sekcji 5.5 — to nie jest opcjonalne, bez tego
  filtr prowadzi w ślepy zaułek

Całość za flagą NEXT_PUBLIC_FEATURE_CEM_SOURCE.

Przejedź checklistę 5.6 i pokaż screeny stanów: pełny, chudy (2 pytania), pusty.
```

---

## 6. FAZA 3 — ANTARES i statystyki per źródło

### 6.1. Filtr źródła w puli kandydatów

`features/session/server/buildAntaresInteligentnaSession.ts` — do zapytań
budujących pulę (due / new / leech) dochodzi:

```sql
AND ($source = 'all' OR q.source = $source::question_source)
AND t.is_inbox = false
```

`urgencyScore` i `newQuestionPriority` **zostają bez zmian**. Filtr zawęża pulę,
nie zmienia rankingu — to ważne, bo inaczej trzeba by rekalibrować całą heurystykę.

### 6.2. Ochrona puli CEM

W `sessionComposer.ts`, przy budowie puli nowych (niewidzianych) pytań:

```ts
// gdy profiles.protect_cem_pool && source !== 'cem'
candidates = candidates.filter(q =>
  q.source !== 'cem' || q.reserve_bucket < 70
);
```

Rezerwa jest odblokowywana, gdy:
- użytkownik jawnie wybierze filtr `cem` (świadoma decyzja — nie blokujemy), **albo**
- `mastery_score` tematu przekroczy 0.7, **albo**
- do `profiles.exam_date` zostało ≤ 14 dni.

Ostatni warunek napisz jako jedną, nazwaną funkcję (`isCemReserveUnlocked`),
nie rozsypuj trzech `if`-ów po composerze.

### 6.3. Wzbogacenie ANTARES-a o sygnał CEM

Opcjonalne, ale to jest realna przewaga produktu: pytania CEM z `repeat_count > 1`
są **statystycznie najlepszym przewidywaniem tego, co będzie na egzaminie**.
W `newQuestionPriority.ts` dodaj mnożnik:

```ts
const cemBoost = q.source === 'cem' ? (1 + 0.15 * Math.min(q.repeat_count, 3)) : 1;
```

Wartości do wykalibrowania — zacznij od tych, zmierz wpływ na trafność po miesiącu.
**Nie wdrażaj tego razem z resztą fazy** — to osobny PR, żeby dało się odróżnić,
co poprawiło wynik.

### 6.4. Statystyki per źródło

`recalculateTopicMastery.ts` — dolicz trzy liczniki wycinka CEM:

```sql
cem_total   = COUNT(*)          FILTER (WHERE q.source = 'cem' AND q.is_active)
cem_seen    = COUNT(DISTINCT p.question_id) FILTER (WHERE q.source = 'cem')
cem_correct = COUNT(*)          FILTER (WHERE q.source = 'cem' AND a.is_correct)
```

UI (`Statystyki` + karta na stronie przedmiotu):

```
TRAFNOŚĆ WEDŁUG ŹRÓDŁA
CEM        72%   18 z 25 pytań
Autorskie  64%   154 z 241 pytań

Pula CEM: wykorzystano 25 z 96 pytań · 29 chronionych
```

Podpis pod kartą — i to jest zdanie, które warto tam dosłownie umieścić:

> *Trafność na pytaniach CEM przewiduje wynik egzaminu. Trafność na autorskich
> mierzy, ile już umiesz. To dwie różne rzeczy i dlatego nie sumujemy ich
> w jedną liczbę.*

### 6.5. `examReadiness` — czy uwzględniać źródło?

**Na razie nie.** `exam_readiness_score` stoi na ważonej średniej mastery i karze
za pokrycie. Wpuszczenie tam wagi CEM przy 41 pytaniach na przedmiot da wynik
oparty na próbce zbyt małej, żeby cokolwiek znaczyła.

Wróćcie do tego, gdy baza CEM przekroczy ~150 pytań na przedmiot. Wtedy naturalny
kształt to: `readiness = 0.6 × mastery_ogólne + 0.4 × trafność_CEM`.
Zapisz to jako TODO w kodzie, nie implementuj.

### PROMPT DO CURSORA — Faza 3

```
Zadanie: ANTARES respektuje filtr źródła + statystyki per źródło. Wymaga Faz 0–2.

1. buildAntaresInteligentnaSession.ts — filtr źródła w puli kandydatów.
   urgencyScore i newQuestionPriority ZOSTAJĄ BEZ ZMIAN. Filtr zawęża pulę,
   nie zmienia rankingu.
2. sessionComposer.ts — ochrona rezerwy CEM: przy protect_cem_pool i źródle
   innym niż 'cem' odfiltruj nowe pytania z reserve_bucket >= 70.
   Warunki odblokowania (sekcja 6.2) zamknij w jednej nazwanej funkcji
   isCemReserveUnlocked, nie rozsypuj if-ów.
3. recalculateTopicMastery.ts — dolicz cem_total / cem_seen / cem_correct
   do topic_mastery_cache. Istniejące pola mastery_score, avg_retrievability,
   weakness_rank licz DALEJ ze wszystkiego. Nie ruszaj ich definicji.
4. UI statystyk — rozbicie trafności na CEM / autorskie + pasek wykorzystania
   puli CEM.
5. examReadiness.ts — NIE ruszaj. Dodaj tylko komentarz TODO z sekcji 6.5.

Boost dla powtarzalnych pytań CEM (sekcja 6.3) to OSOBNY PR. Nie rób go teraz.
```

---

## 7. FAZA 4 — Egzaminy CEM (całe arkusze)

**Cel:** arkusz rozwiązywany w całości, na czas, z wynikiem liczonym jak na
egzaminie. To jedyne miejsce, gdzie baza CEM dostaje własną nawigację.

Zakres skrótowy — dopiszemy szczegóły, gdy Fazy 0–3 będą na produkcji.

- Nowa pozycja w sidebarze `Egzaminy CEM` → `/egzaminy`.
- Lista sesji z `cem_sessions WHERE is_published`, wynik ostatniego podejścia.
- Tryb sesji `egzamin`: pytania z jednego arkusza w kolejności `question_number`,
  timer, **bez natychmiastowego feedbacku**, wynik dopiero na końcu.
- **`skipFsrs: true`** — dokładnie tak, jak macie w trybie `przeglad`. Egzamin
  próbny nie może rozjechać harmonogramu powtórek; to jest pomiar, nie nauka.
- Nowa tabela `cem_attempts (user_id, cem_session_id, started_at, finished_at,
  correct_count, total, passed)` — wzoruj się na `osce_simulations`, macie
  gotowy wzorzec z timerem i progiem zdawalności.
- „Próba generalna": 200 losowych pytań z całej bazy CEM, **z rezerwy włącznie**.
  To jest to, po co rezerwa istnieje.

---

## 8. Czego nie robić — checklista pułapek

Każda pozycja to konkretny sposób, w jaki ta zmiana może po cichu zepsuć produkcję.

1. **Nie przenumerowuj `questions.id`.** Nigdy, w żadnej fazie. To FK w
   `user_question_progress`, `session_answers`, `saved_questions`,
   `question_discussions`. Zmiana PK = kasacja historii FSRS użytkowników.
2. **Nie zapominaj o poczekalni przy `refresh_topic_counts`.** Przy mapowaniu
   zmieniają się liczniki DWÓCH tematów.
3. **Nie licz `question_count` jako `total - cem`** w kodzie. Trzymaj oba
   liczniki w bazie i czytaj oba. Wyliczanie „na froncie" rozjeżdża się przy
   pierwszym pytaniu z `is_active = false`.
4. **Nie wstawiaj powtórzonego pytania jako nowego wiersza.** Occurrence, nie insert.
5. **Nie ustawiaj `is_active` w `ON CONFLICT DO UPDATE`.** Wasza istniejąca reguła,
   obowiązuje też przy imporcie CEM.
6. **Nie serwuj pytań z poczekalni.** Sprawdź to testem, nie okiem.
7. **Nie zmieniaj definicji `mastery_score`.** Wycinek CEM jest obok, nie zamiast.
8. **Nie licz FSRS w trybie egzaminacyjnym.** `skipFsrs: true`.
9. **Nie zakładaj, że pytanie CEM ma wyjaśnienie.** CEM publikuje klucz, nie
   wyjaśnienie. Obsłuż `explanation_status = 'missing'` w UI.
10. **Nie odpalaj migracji bez `down`.** Ta akurat dotyka siedmiu tabel.
11. **Nie pisz `abs(hashtext(id))` bez rzutowania na `bigint`.** `hashtext`
    zwraca `int4`; `abs(-2147483648)` w `int4` rzuca „integer out of range"
    i przerywa migrację na losowym wierszu.
12. **Nie licz `refresh_topic_counts` podzapytaniem z `GROUP BY`.** Temat bez
    pytań wypada z wyniku i zachowuje stary licznik — a to jest dokładnie
    poczekalnia po zmapowaniu ostatniego pytania.

---

## 9. Otwarte pytania — do rozstrzygnięcia przed Fazą 0

Cursor: **nie zgaduj żadnej z tych rzeczy.** Zapytaj Miłosza.

1. **Kolumna `questions.difficulty`** — `ARCHITECTURE.md` ją wymienia,
   `ldek-eksport/references/schemat.md` mówi, że została usunięta i INSERT z nią
   się wywala. Który stan jest prawdziwy na produkcji? To wpływa na skrypty importu.
2. **Realne `subjects.id` dla LDEW** — potwierdzone mam trzy
   (`ldew-periodontologia`, `ldew-choroby-sluzowki`, `ldew-endodoncja`).
   Reszta w seedzie poczekalni to zgadywanka.
3. **Format arkusza CEM na wejściu** — PDF, skan, tekst? Czy z kluczami?
   Od tego zależy, czy Faza 1 zaczyna się od parsera, czy od importera.
4. **Czy jedno pytanie CEM może należeć do dwóch tematów?** Plan zakłada 1:1
   (`topic_id`). Jeśli potrzebujecie M:N, powiedz teraz — potem to migracja.
5. **Nazewnictwo i numeracja sesji CEM** — „Jesień 2023" czy numer egzaminu?
   Kolumna `ordinal` czeka, ale trzeba wiedzieć, co w niej trzymać.
6. **Próg zaliczenia i liczba pytań w arkuszu LDEW** — do Fazy 4.
   W makiecie wpisałem 56% i 200 pytań, ale to liczby z LEK/LDEK.
7. **Co z pytaniami CEM bez wyjaśnienia** — serwować z adnotacją „w przygotowaniu",
   czy trzymać `is_active = false` do czasu opracowania?

---

## 10. Kolejność i szacunki

| Faza | Zakres | Ryzyko | Blokuje |
|---|---|---|---|
| 0 · Schemat | migracja + wykluczenie poczekalni | niskie, ale dotyka 7 tabel | wszystko |
| 1 · Import | skrypt + panel mapowania | średnie (deduplikacja) | 2, 3, 4 |
| 2 · UI | filtr, badge, stany chude | niskie, za flagą | 3 |
| 3 · ANTARES | pula, rezerwa, statystyki | średnie (dotyka silnika) | 4 |
| 4 · Egzaminy | całe arkusze | niskie (wzorzec OSCE gotowy) | — |

**Fazę 0 zrób teraz, zanim dostaniecie pierwszy arkusz.** Jest odwracalna,
niewidoczna dla użytkownika i to ona decyduje, czy reszta będzie łatwa.
