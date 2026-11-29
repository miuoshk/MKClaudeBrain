# Poprawki po rekonesansie — zastępują KROKI 2, 3 i 4

**Data:** 2026-08-20 · dotyczy `PLAN-CEM-IMPLEMENTACJA.md` i `PROMPTY-CURSOR-CEM.md`

Rekonesans Cursora wywrócił pięć założeń. Poniżej: co się zmieniło, jedna nowa
bramka i trzy przepisane prompty. **KROKI 0, 1 zostają. KROKI 2, 3, 4 zastępujesz
tymi poniżej. KROKI 5+ zostają, z drobnymi adnotacjami w §7.**

---

## 1. Co się nie zgadzało

| Plan zakładał | Produkcja | Skutek |
|---|---|---|
| kolumna `question_text` | kolumna **`text`** | migracja by się nie wykonała |
| `supabase/migrations/` z parami up/down | **folderu nie ma**; konwencja to `scripts/YYYY-MM-DD-nazwa.sql`, aplikowane ręcznie | zła ścieżka pliku |
| istnieje konwencja feature flag | **żadnej nie ma** | trzeba ją założyć, nie „użyć" |
| 5 przedmiotów LDEW | **12** | seed poczekalni niekompletny |
| `ldew-zachowawcza` | `ldew-stomatologia-zachowawcza` | zgadywanka, jak przewidywałem |
| `recalculateTopicMastery` i `examReadiness` czytają `topics` | **nie czytają** | zła lista plików w KROKU 4 |
| `questions.difficulty` — niepewne | **nie ma na produkcji**, jest w dumpie i w trzech docs | dump nieaktualny |

Plus trzy rzeczy, których w ogóle nie było w planie, a są ważne:

**A. Kolumny `source_exam` i `source_code` już istnieją.** To jest potencjalnie
ten sam koncept, który dokładam jako `source` + `first_seen_session`.
Nie ruszamy migracji, dopóki nie wiemy, co w nich siedzi — patrz KROK 1B.

**B. `syncTopicQuestionCount.ts` już aktualizuje `topics.question_count`.**
Jeśli go nie ruszymy, będzie nadpisywał licznik i zostawiał
`question_count_cem` nieaktualny. Cichy rozjazd.

**C. Jest RPC `due_review_question_ids`.** To funkcja w bazie, nie kod TS —
więc wykluczenie poczekalni trzeba dołożyć **w środku funkcji SQL**.
Filtr w TypeScripcie jej nie dotyczy. To jest dokładnie ten rodzaj miejsca,
który się przeocza.

**D. `study_sessions.mode` nie trzyma trybu z UI.** Zapisuje `"nauka"` albo
`"egzamin"`, a tryb `katalog` w ogóle nie insertuje wiersza. Ma znaczenie dla
Fazy 3 (zapis `source_filter`) i Fazy 4 (tryb `egzamin` już jest zajęty jako nazwa).

---

## 2. KROK 1B — [BRAMKA] czym są `source_exam` i `source_code`

**Wklej to zanim ruszysz migrację.** Odpowiedź może zmienić nazwy kolumn.

```
Zadanie tylko do czytania. Nie zmieniaj żadnego pliku.

W tabeli questions są już kolumny source_exam i source_code. Muszę wiedzieć,
czy to jest ten sam koncept, który zamierzam dodać (skąd pochodzi pytanie),
bo jeśli tak, to zamiast dokładać nowe kolumny powinniśmy je wykorzystać.

Odpowiedz na wszystko, z surowymi wynikami zapytań:

1. SELECT source_exam, count(*) FROM questions GROUP BY 1 ORDER BY 2 DESC LIMIT 30;
2. SELECT source_code, count(*) FROM questions GROUP BY 1 ORDER BY 2 DESC LIMIT 30;
3. SELECT count(*) FROM questions WHERE source_exam IS NOT NULL;
   SELECT count(*) FROM questions WHERE source_code IS NOT NULL;
4. Pokaż 5 przykładowych wierszy: id, topic_id, source_exam, source_code, batch_label.
5. Gdzie w kodzie te dwie kolumny są CZYTANE? Gdzie są ZAPISYWANE?
   rg -n "source_exam|source_code" — pełna lista, z liniami.
6. Czy któraś jest renderowana w UI? Jeśli tak, jak wygląda dla użytkownika?
7. To samo dla batch_label, theme_label, subtheme_label i tracks —
   jednym zdaniem na każdą: co trzyma i kto to czyta.

Na końcu odpowiedz wprost na jedno pytanie:
czy source_exam trzyma informację "z jakiego egzaminu pochodzi to pytanie"
(np. nazwę sesji CEM/LEK), czy coś zupełnie innego?
```

**Jak zinterpretować odpowiedź:**

- **`source_exam` puste albo martwe (nikt nie czyta)** → jedziemy planem bez zmian.
  Ewentualnie w tej samej migracji dodaj `DROP COLUMN source_exam, source_code`,
  żeby nie zostawiać dwóch konceptów o tej samej nazwie.
- **`source_exam` trzyma nazwy egzaminów i jest używane** → nie dokładamy
  `first_seen_session`, tylko migrujemy istniejące wartości do `cem_sessions`
  i podpinamy FK. Napisz do mnie, przerobię migrację.
- **`source_exam` znaczy coś innego** (np. „z którego podręcznika") → jedziemy
  planem, ale **zmieniamy nazwę mojej kolumny z `source` na `origin`**,
  żeby nikt za pół roku nie mylił `source` z `source_exam`.

---

## 3. KROK 2 v2 — migracja schematu (przepisana)

Zmiany wobec v1: kolumna `text` zamiast `question_text`, ścieżka `scripts/`
zamiast `supabase/migrations/`, wymuszone cudzysłowy wokół `"text"`.

```
Zadanie: migracja schematu pod drugie źródło pytań. ZERO zmian w UI, zero zmian
w zachowaniu aplikacji.

WAŻNE, dwie rzeczy z rekonesansu:
- kolumna z treścią pytania nazywa się "text", NIE "question_text"
- nie ma folderu supabase/migrations; konwencja to scripts/YYYY-MM-DD-nazwa.sql

Utwórz scripts/2026-08-20-cem-source.sql z DOKŁADNIE tą treścią. Nie skracaj,
nie zmieniaj nazw, nie „popraw" cudzysłowów wokół "text" — są obowiązkowe,
bo text to też nazwa typu:

BEGIN;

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

-- rzutowanie na bigint jest OBOWIĄZKOWE: hashtext() zwraca int4,
-- a abs(-2147483648) w int4 rzuca "integer out of range" i wywala migrację
UPDATE public.questions
SET reserve_bucket = (abs(hashtext(id)::bigint) % 100)::smallint
WHERE reserve_bucket IS NULL;

ALTER TABLE public.questions ALTER COLUMN reserve_bucket SET NOT NULL;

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
  question_number integer NOT NULL,
  question_id     text    NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  PRIMARY KEY (cem_session_id, question_number)
);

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

COMMIT;

Napisz też scripts/2026-08-20-cem-source-down.sql, cofający to w odwrotnej
kolejności (DROP CONSTRAINT → DROP COLUMN → DROP TABLE → DROP TYPE).

Ten SQL jest przetestowany na PostgreSQL 16 na makiecie z realnym zestawem
kolumn questions z produkcji. Jeśli coś się nie wykona — zgłoś mi błąd,
nie „napraw" go po swojemu.

PRZY OKAZJI, osobno: supabase-schema.sql, docs/ARCHITECTURE.md, docs/SUPABASE.md
i docs/KodyPrzedmiotow.md nadal wymieniają kolumnę questions.difficulty, której
na produkcji nie ma. Usuń ją z tych czterech plików w TYM SAMYM PR-ze, jednym
commitem opisanym "docs: usunięcie nieistniejącej kolumny difficulty".
To jedyny wyjątek od zasady „nic poza zakresem" — dokumentacja, która kłamie
o schemacie, jest przyczyną dokładnie tego zamieszania, które właśnie mieliśmy.

Nie dotykaj w tym PR-ze żadnego pliku .ts ani .tsx.
```

---

## 4. KROK 3 v2 — funkcje, poczekalnie, RLS, licznik admina

Zmiany wobec v1: seed poczekalni **generowany z `subjects`**, bez listy z ręki
(12 przedmiotów, część bez tematów — ręczna lista to proszenie się o pomyłkę),
plus obsługa istniejącego `syncTopicQuestionCount.ts`.

```
Zadanie: funkcje pomocnicze, tematy-poczekalnie, RLS i naprawa istniejącego
licznika. Ciąg dalszy poprzedniego PR-a.

1. scripts/2026-08-20-cem-functions.sql — dokładnie ta treść:

-- CROSS JOIN LATERAL, a NIE podzapytanie z GROUP BY. Temat, który stracił
-- wszystkie pytania, wypadłby z GROUP BY i zachował stary licznik — a to jest
-- dokładnie przypadek poczekalni po zmapowaniu ostatniego pytania.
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

2. scripts/2026-08-20-cem-inbox-topics.sql — seed poczekalni.
   NIE wpisuj listy przedmiotów z ręki. Jest ich 12 i część nie ma jeszcze
   tematów, więc nie da się wyprowadzić prefiksu. Generuj z subjects:

INSERT INTO public.topics (id, subject_id, display_order, name, question_count, is_inbox)
SELECT 'INBOX--' || s.id, s.id, -1, 'Do przypisania (CEM)', 0, true
FROM public.subjects s
WHERE s.product = 'ldew'
ON CONFLICT (id) DO UPDATE
  SET is_inbox = true, display_order = -1, name = EXCLUDED.name;

   Sprawdzone: daje 12 wierszy, jest idempotentne, nie dotyka knnp ani osce.
   ID poczekalni jest brzydkie i to jest celowe — ma się rzucać w oczy
   w każdym logu i każdym dumpie.

3. RLS na obie nowe tabele:

ALTER TABLE public.cem_sessions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cem_question_occurrences  ENABLE ROW LEVEL SECURITY;

CREATE POLICY cem_sessions_read ON public.cem_sessions
  FOR SELECT TO authenticated USING (is_published = true);

CREATE POLICY cem_occ_read ON public.cem_question_occurrences
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM public.cem_sessions s
            WHERE s.id = cem_session_id AND s.is_published)
  );

4. NAPRAW ISTNIEJĄCY LICZNIK — to jest nowy punkt, którego nie było w planie.
   features/admin/server/syncTopicQuestionCount.ts (linia ~20) robi .update
   na topics.question_count. Po tej migracji będzie nadpisywał licznik
   i zostawiał question_count_cem nieaktualny — czyli cichy rozjazd,
   który wyjdzie dopiero na froncie.

   Przepisz go tak, żeby zamiast własnego .update wołał RPC refresh_topic_counts
   z tablicą tematów. Jedno źródło prawdy dla obu liczników.

   Znajdź WSZYSTKIE miejsca, które wołają syncTopicQuestionCount, i sprawdź,
   czy przekazują komplet tematów.

Nadal zero zmian w UI.
```

---

## 5. KROK 4 v2 — wykluczenie poczekalni (realna lista)

To najbardziej zmieniony krok. Rekonesans dał 25+ miejsc zamiast 6,
i **nie wszędzie filtr jest pożądany** — admin musi widzieć poczekalnię,
bo tam się mapuje.

```
Zadanie: wyklucz tematy-poczekalnie (topics.is_inbox = true) ze ścieżek
studenckich. NIE ze ścieżek admina.

To zadanie na kompletność, nie na kreatywność. Poczekalnia, która wycieknie
do puli pytań, pokaże studentowi pytanie bez przypisanego tematu.

=== DOŁÓŻ FILTR is_inbox = false ===

Ścieżki studenckie — katalog i dashboard:
  features/shared/server/knnpCatalogCache.ts:71
  features/subjects/server/loadSubjectDashboard.ts:65
  features/statistics/server/masteryFromUqp.ts:27

Ścieżki sesji:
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

Jest RPC due_review_question_ids, wołany z
features/session/server/sessionQuestionMix.ts:77.

To jest funkcja W BAZIE, nie kod TypeScript. Filtr dołożony w TS jej NIE dotyczy.
Musisz zmienić definicję samej funkcji SQL i dołożyć w niej JOIN do topics
z warunkiem is_inbox = false. Zrób to jako osobną migrację
scripts/2026-08-20-due-review-exclude-inbox.sql, z zachowaniem dotychczasowej
sygnatury.

To jest dokładnie ten rodzaj miejsca, który się przeocza, bo grep po .ts
go nie pokaże jako zapytania.

=== OSCE ===

Pliki features/osce/* zostaw bez zmian. Poczekalnie powstają tylko dla
product = 'ldew', a OSCE ma 'osce'. Napisz mi jednak w PR-ze, że to sprawdziłeś
i dlaczego uznałeś, że są bezpieczne.

=== SKRYPTY ===

scripts/*.mjs zostaw. To narzędzia jednorazowe, uruchamiane ręcznie.

=== RAPORT ===

W opisie PR-a tabelka: plik | linia | dołożyłeś filtr TAK/NIE | uzasadnienie.
Także dla tych z NIE. Chcę widzieć, że rozważyłeś każde miejsce, a nie
że przeoczyłeś połowę.

=== TEST ===

Napisz test: pytanie w temacie z is_inbox = true nie może trafić do wyniku
buildAntaresInteligentnaSession ani do due_review_question_ids.
```

---

## 6. Feature flagi — trzeba je założyć, nie ma czego użyć

W repo nie ma żadnego mechanizmu. Wklej to przed KROKIEM 9 (Faza 2, UI).

```
Zadanie: minimalna obsługa feature flag. Nie instaluj LaunchDarkly ani niczego
podobnego — potrzebuję jednego przełącznika, nie platformy.

Utwórz lib/featureFlags.ts:

export const FEATURES = {
  cemSource: process.env.NEXT_PUBLIC_FEATURE_CEM_SOURCE === 'true',
} as const;

Dopisz NEXT_PUBLIC_FEATURE_CEM_SOURCE do .env.example z komentarzem
i do dokumentacji zmiennych środowiskowych w docs/ARCHITECTURE.md
(sekcja koło linii 429, gdzie są opisane NEXT_PUBLIC_SUPABASE_*).

UWAGA, napisz to w komentarzu w pliku: zmienne NEXT_PUBLIC_* są wstrzykiwane
przy buildzie, nie czytane w runtime. Zmiana flagi wymaga redeployu na Vercelu,
nie samego restartu. To nie jest kill switch.
```

---

## 7. Adnotacje do dalszych kroków

Zostają bez zmian, ale przy wklejaniu dopisz sobie te akapity.

**KROK 5 (kontrola po Fazie 0)** — punkt 4 checklisty ma teraz sprawdzać
**12** poczekalni, nie 5:
`SELECT count(*) FROM topics WHERE is_inbox;` → ma dać 12.

**KROK 9 (Faza 2, UI)** — typ trybu sesji to `KnnpSessionMode`
w `features/session/types.ts:1`, a parametry `startSession` to schemat Zod
w `features/session/api/startSession.ts:50-60`. `source` dokładasz **do tego
schematu Zod**, nie do osobnego typu.

**KROK 12 (Faza 3, ANTARES)** — zapis `source_filter` idzie w
`startSession.ts` przy insertach w liniach ~162, ~171, ~501, ~510.
Pamiętaj, że tryb `katalog` **nie insertuje** wiersza do `study_sessions`
(linie 473-483) — nie próbuj tam nic zapisywać.

**KROK 15 (Faza 4, Egzaminy CEM)** — `study_sessions.mode` przyjmuje dziś
`"nauka"` i `"egzamin"`, gdzie `"egzamin"` oznacza po prostu „nie inteligentna".
Nazwa jest **zajęta i myląca**. Dla arkuszy CEM użyj osobnej wartości,
np. `"cem_arkusz"`, i nie próbuj rozpoznawać egzaminu próbnego po `mode = 'egzamin'`.

---

## 8. Zaktualizowana lista otwartych pytań

Zamknięte przez rekonesans: `difficulty` (nie ma), `subject_id` (12 sztuk, znane),
konwencja migracji (`scripts/`), feature flagi (brak).

Nadal otwarte:

1. **Co siedzi w `source_exam` / `source_code`** — KROK 1B. Blokuje migrację.
2. **Format arkusza CEM na wejściu** — PDF, skan, tekst? Z kluczami?
   Decyduje, czy Faza 1 zaczyna się od parsera, czy od importera.
3. **Nazewnictwo i numeracja sesji CEM** — co wpisujemy w `ordinal`.
4. **Czy pytanie CEM może należeć do dwóch tematów** — plan zakłada 1:1.
5. **Próg zaliczenia i liczba pytań w arkuszu LDEW** — do Fazy 4.
6. **Co z pytaniami CEM bez wyjaśnienia** — serwować z adnotacją
   „w przygotowaniu", czy trzymać `is_active = false`?
