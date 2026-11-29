-- Podręcznik: schemat modułu (etapy E1–E3).
-- Zasada: rozdział = rozszerzony wiersz notes (kind = 'chapter'), postęp = note_progress.
-- Nie kasuje danych. Nie dotyka tabeli questions. Plik down: 2026-11-17-podrecznik-down.sql.
-- Wymaga: 2026-11-13-entries.sql, 2026-11-13-study-blocks-topics.sql, 2026-11-16-podrecznik-e0.sql.
-- Kolejność wdrożenia: staging → testy (npm run podrecznik:check, golden set) → produkcja.

BEGIN;

-- =====================================================================
-- 1. Bloki nauki dla wszystkich tematów przedmiotów klinicznych i LDEK
--    (notes ma FK (subject_id, block_code) → study_blocks). Kod bloku = id tematu.
-- =====================================================================
INSERT INTO public.study_blocks (subject_id, code, topic_id, title, display_order)
SELECT t.subject_id, t.id, t.id, t.name, substring(t.id from '[0-9]{2}$')::int
FROM public.topics t
WHERE (t.subject_id LIKE 'ldew-%' OR t.subject_id IN (
        'ldek-bioetyka-prawo-medyczne', 'ldek-medycyna-ratunkowa',
        'ldek-orzecznictwo', 'ldek-zdrowie-publiczne'))
  AND NOT t.is_inbox
  AND t.id ~ '^[A-Z]{2,4}-[0-9]{2}$'
ON CONFLICT (subject_id, code) DO UPDATE SET
  topic_id = EXCLUDED.topic_id,
  title = EXCLUDED.title,
  display_order = EXCLUDED.display_order;

-- =====================================================================
-- 2. notes → rozdziały
-- =====================================================================
ALTER TABLE public.notes
  ADD COLUMN IF NOT EXISTS kind text NOT NULL DEFAULT 'note',
  ADD COLUMN IF NOT EXISTS topic_id text REFERENCES public.topics(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS format text NOT NULL DEFAULT 'zenit-md-1',
  ADD COLUMN IF NOT EXISTS essence_md text,
  ADD COLUMN IF NOT EXISTS status text,
  ADD COLUMN IF NOT EXISTS review_level text,
  ADD COLUMN IF NOT EXISTS source_hash text,
  ADD COLUMN IF NOT EXISTS reading_minutes integer,
  ADD COLUMN IF NOT EXISTS solver_score real,
  ADD COLUMN IF NOT EXISTS reviewed_at timestamptz,
  ADD COLUMN IF NOT EXISTS reviewed_by_label text;

-- Istniejące notatki: status z is_published.
UPDATE public.notes
SET status = CASE WHEN is_published THEN 'published' ELSE 'draft' END
WHERE status IS NULL;

ALTER TABLE public.notes ALTER COLUMN status SET DEFAULT 'draft';
ALTER TABLE public.notes ALTER COLUMN status SET NOT NULL;

ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_kind_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_kind_chk CHECK (kind IN ('note', 'chapter'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_format_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_format_chk CHECK (format IN ('zenit-md-1', 'zenit-md-2'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_status_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_status_chk CHECK (status IN ('draft', 'reviewed', 'published'));
-- review_level: 'expert' = zaakceptował lekarz; 'auto' = wersja robocza po bramkach (solver + walidator).
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_review_level_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_review_level_chk
  CHECK (review_level IS NULL OR review_level IN ('auto', 'expert'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_chapter_topic_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_chapter_topic_chk
  CHECK (kind <> 'chapter' OR (topic_id IS NOT NULL AND format = 'zenit-md-2'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_published_consistency_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_published_consistency_chk
  CHECK (is_published = (status = 'published'));
ALTER TABLE public.notes DROP CONSTRAINT IF EXISTS notes_solver_score_chk;
ALTER TABLE public.notes ADD CONSTRAINT notes_solver_score_chk
  CHECK (solver_score IS NULL OR (solver_score >= 0 AND solver_score <= 1));

CREATE UNIQUE INDEX IF NOT EXISTS notes_chapter_topic_key
  ON public.notes (topic_id) WHERE kind = 'chapter';
CREATE INDEX IF NOT EXISTS notes_subject_kind_idx
  ON public.notes (subject_id, kind, display_order);

-- note_progress: pretest, test zamykający, ulubiona głębokość.
ALTER TABLE public.note_progress
  ADD COLUMN IF NOT EXISTS pretest_session_id uuid,
  ADD COLUMN IF NOT EXISTS closing_score real,
  ADD COLUMN IF NOT EXISTS closing_at timestamptz,
  ADD COLUMN IF NOT EXISTS depth_pref text;
ALTER TABLE public.note_progress DROP CONSTRAINT IF EXISTS note_progress_depth_chk;
ALTER TABLE public.note_progress ADD CONSTRAINT note_progress_depth_chk
  CHECK (depth_pref IS NULL OR depth_pref IN ('esencja', 'rozdzial', 'poglebienie'));
ALTER TABLE public.note_progress DROP CONSTRAINT IF EXISTS note_progress_closing_chk;
ALTER TABLE public.note_progress ADD CONSTRAINT note_progress_closing_chk
  CHECK (closing_score IS NULL OR (closing_score >= 0 AND closing_score <= 1));

-- =====================================================================
-- 3. Sekcje rozdziałów (most pytanie → pojęcie → §)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.chapter_sections (
  note_id text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  anchor text NOT NULL,
  ord integer NOT NULL,
  title text NOT NULL,
  depth smallint NOT NULL DEFAULT 2,
  parent_anchor text,
  page_from integer,
  page_to integer,
  reading_seconds integer NOT NULL DEFAULT 0,
  weight smallint NOT NULL DEFAULT 1,
  concept_ids uuid[] NOT NULL DEFAULT '{}',
  question_ids text[] NOT NULL DEFAULT '{}',
  content_hash text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (note_id, anchor),
  CONSTRAINT chapter_sections_anchor_chk CHECK (anchor ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  CONSTRAINT chapter_sections_depth_chk CHECK (depth IN (2, 3)),
  CONSTRAINT chapter_sections_weight_chk CHECK (weight BETWEEN 1 AND 3),
  CONSTRAINT chapter_sections_pages_chk CHECK (page_to IS NULL OR page_from IS NULL OR page_to >= page_from)
);
CREATE INDEX IF NOT EXISTS chapter_sections_concepts_gin
  ON public.chapter_sections USING gin (concept_ids);
CREATE INDEX IF NOT EXISTS chapter_sections_note_ord_idx
  ON public.chapter_sections (note_id, ord) WHERE is_active;

-- Stare kotwice nie psują linków z UFO ani udostępnionych adresów.
CREATE TABLE IF NOT EXISTS public.chapter_anchor_redirects (
  note_id text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  old_anchor text NOT NULL,
  new_anchor text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (note_id, old_anchor),
  CONSTRAINT chapter_anchor_redirects_not_self_chk CHECK (old_anchor <> new_anchor)
);

ALTER TABLE public.chapter_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapter_anchor_redirects ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.chapter_sections FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public.chapter_anchor_redirects FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.chapter_sections TO service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.chapter_anchor_redirects TO service_role;

-- =====================================================================
-- 4. Hasła: karta odpowiedzi liczona w imporcie, dom hasła w rozdziale
-- =====================================================================
ALTER TABLE public.concept_entries
  ADD COLUMN IF NOT EXISTS card jsonb,
  ADD COLUMN IF NOT EXISTS search_text text,
  ADD COLUMN IF NOT EXISTS question_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS card_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS section_note_id text REFERENCES public.notes(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS section_anchor text;
ALTER TABLE public.concept_entries DROP CONSTRAINT IF EXISTS concept_entries_card_chk;
ALTER TABLE public.concept_entries ADD CONSTRAINT concept_entries_card_chk
  CHECK (card IS NULL OR (jsonb_typeof(card) = 'object' AND card ? 'oneLiner' AND card ? 'points'));
ALTER TABLE public.concept_entries DROP CONSTRAINT IF EXISTS concept_entries_section_pair_chk;
ALTER TABLE public.concept_entries ADD CONSTRAINT concept_entries_section_pair_chk
  CHECK ((section_note_id IS NULL) = (section_anchor IS NULL));

-- Tabela różnicowania dla relacji 'roznicuj': [{"cecha": "...", "a": "...", "b": "...", "exam": true}]
ALTER TABLE public.concept_links ADD COLUMN IF NOT EXISTS diff jsonb;
ALTER TABLE public.concept_links DROP CONSTRAINT IF EXISTS concept_links_diff_chk;
ALTER TABLE public.concept_links ADD CONSTRAINT concept_links_diff_chk
  CHECK (diff IS NULL OR (relation = 'roznicuj' AND jsonb_typeof(diff) = 'array'));

-- =====================================================================
-- 5. Wyszukiwanie: rdzenie z importera + tsvector 'simple' + prefiks
--    (w bazie nie ma polskiej konfiguracji FTS; rdzenie liczy importer w TS)
-- =====================================================================
ALTER TABLE public.concepts
  ADD COLUMN IF NOT EXISTS search_tokens text,
  ADD COLUMN IF NOT EXISTS search_tsv tsvector;

CREATE OR REPLACE FUNCTION public.concepts_search_tsv_refresh()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_catalog
AS $fn$
BEGIN
  NEW.search_tsv := to_tsvector(
    'simple',
    coalesce(NEW.name_norm, '') || ' '
      || coalesce(array_to_string(NEW.aliases, ' '), '') || ' '
      || coalesce(NEW.search_tokens, '')
  );
  RETURN NEW;
END;
$fn$;

DROP TRIGGER IF EXISTS concepts_search_tsv_trg ON public.concepts;
CREATE TRIGGER concepts_search_tsv_trg
  BEFORE INSERT OR UPDATE OF name_norm, aliases, search_tokens
  ON public.concepts
  FOR EACH ROW EXECUTE FUNCTION public.concepts_search_tsv_refresh();

UPDATE public.concepts SET search_tokens = search_tokens WHERE source = 'entry';

CREATE INDEX IF NOT EXISTS concepts_search_tsv_gin ON public.concepts USING gin (search_tsv);
CREATE INDEX IF NOT EXISTS concepts_name_norm_prefix
  ON public.concepts (name_norm text_pattern_ops) WHERE source = 'entry' AND is_active;

-- =====================================================================
-- 6. Dane użytkownika: zakreślenia, notatki, fiszki z zaznaczenia
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.user_highlights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  anchor text NOT NULL,
  start_offset integer NOT NULL,
  end_offset integer NOT NULL,
  quote text NOT NULL,
  comment text,
  color text NOT NULL DEFAULT 'gold',
  flashcard_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz,
  CONSTRAINT user_highlights_range_chk CHECK (start_offset >= 0 AND end_offset > start_offset),
  CONSTRAINT user_highlights_quote_chk CHECK (length(quote) BETWEEN 1 AND 2000),
  CONSTRAINT user_highlights_comment_chk CHECK (comment IS NULL OR length(comment) <= 4000),
  CONSTRAINT user_highlights_color_chk CHECK (color IN ('gold', 'green', 'red'))
);
CREATE INDEX IF NOT EXISTS user_highlights_user_note_idx
  ON public.user_highlights (user_id, note_id) WHERE deleted_at IS NULL;

ALTER TABLE public.user_highlights ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.user_highlights FROM PUBLIC, anon;
GRANT SELECT, INSERT, UPDATE ON TABLE public.user_highlights TO authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.user_highlights TO service_role;

DROP POLICY IF EXISTS user_highlights_select_own ON public.user_highlights;
CREATE POLICY user_highlights_select_own ON public.user_highlights
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS user_highlights_insert_own ON public.user_highlights;
CREATE POLICY user_highlights_insert_own ON public.user_highlights
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS user_highlights_update_own ON public.user_highlights;
CREATE POLICY user_highlights_update_own ON public.user_highlights
  FOR UPDATE TO authenticated
  USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);

-- =====================================================================
-- 7. Zgłoszenia błędów w treści podręcznika (z akapitu)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.content_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id text REFERENCES public.notes(id) ON DELETE SET NULL,
  concept_id uuid REFERENCES public.concepts(id) ON DELETE SET NULL,
  anchor text,
  quote text,
  category text NOT NULL,
  description text NOT NULL,
  status text NOT NULL DEFAULT 'open',
  admin_response text,
  created_at timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  CONSTRAINT content_reports_target_chk CHECK (note_id IS NOT NULL OR concept_id IS NOT NULL),
  CONSTRAINT content_reports_category_chk
    CHECK (category IN ('merytoryczny', 'literowka', 'nieaktualne', 'niejasne', 'rycina', 'inne')),
  CONSTRAINT content_reports_status_chk CHECK (status IN ('open', 'accepted', 'rejected', 'fixed')),
  CONSTRAINT content_reports_text_chk CHECK (length(description) BETWEEN 3 AND 4000)
);
CREATE INDEX IF NOT EXISTS content_reports_open_idx
  ON public.content_reports (created_at DESC) WHERE status = 'open';

ALTER TABLE public.content_reports ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.content_reports FROM PUBLIC, anon;
GRANT SELECT, INSERT ON TABLE public.content_reports TO authenticated;
GRANT SELECT, INSERT, UPDATE ON TABLE public.content_reports TO service_role;

DROP POLICY IF EXISTS content_reports_select_own ON public.content_reports;
CREATE POLICY content_reports_select_own ON public.content_reports
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
DROP POLICY IF EXISTS content_reports_insert_own ON public.content_reports;
CREATE POLICY content_reports_insert_own ON public.content_reports
  FOR INSERT TO authenticated
  WITH CHECK ((SELECT auth.uid()) = user_id AND status = 'open' AND admin_response IS NULL);

-- =====================================================================
-- 8. Log wyszukiwania (puste zapytania → aliasy, p95)
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.search_log (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  subject_id text,
  q_norm text NOT NULL,
  intent text NOT NULL,
  top_slug text,
  result_count integer NOT NULL,
  latency_ms integer,
  clicked_slug text,
  surface text NOT NULL DEFAULT 'podrecznik',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT search_log_intent_chk CHECK (intent IN ('lookup', 'compare', 'question', 'ask')),
  CONSTRAINT search_log_surface_chk CHECK (surface IN ('podrecznik', 'paleta', 'zapytaj')),
  CONSTRAINT search_log_q_chk CHECK (length(q_norm) BETWEEN 1 AND 300)
);
CREATE INDEX IF NOT EXISTS search_log_created_idx ON public.search_log (created_at DESC);
CREATE INDEX IF NOT EXISTS search_log_misses_idx
  ON public.search_log (subject_id, created_at DESC) WHERE result_count = 0;

ALTER TABLE public.search_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.search_log FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.search_log TO service_role;

CREATE OR REPLACE VIEW public.podrecznik_search_misses
WITH (security_invoker = true) AS
SELECT
  subject_id,
  q_norm,
  count(*) AS searches,
  count(DISTINCT user_id) AS users,
  bool_or(result_count = 0) AS had_empty,
  max(created_at) AS last_seen
FROM public.search_log
WHERE created_at > now() - interval '30 days'
  AND (result_count = 0 OR clicked_slug IS NULL)
GROUP BY subject_id, q_norm;
REVOKE ALL ON TABLE public.podrecznik_search_misses FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.podrecznik_search_misses TO service_role;

-- =====================================================================
-- 9. Ryciny: katalog, warstwa etykiet, rejestr pochodzenia
-- =====================================================================
CREATE TABLE IF NOT EXISTS public.figures (
  id text PRIMARY KEY,
  subject_id text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  width integer NOT NULL,
  height integer NOT NULL,
  alt text NOT NULL,
  caption text NOT NULL,
  pins jsonb NOT NULL DEFAULT '[]',
  overlays jsonb NOT NULL DEFAULT '[]',
  license text NOT NULL,
  provenance jsonb NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'draft',
  content_hash text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT figures_id_chk CHECK (id ~ '^[a-z0-9][a-z0-9-]{2,79}$'),
  CONSTRAINT figures_license_chk
    CHECK (license IN ('own', 'own_ai', 'public_domain', 'cc_by', 'cc_by_sa', 'licensed', 'unlicensed')),
  CONSTRAINT figures_status_chk CHECK (status IN ('draft', 'reviewed', 'published')),
  CONSTRAINT figures_publishable_chk CHECK (status <> 'published' OR license <> 'unlicensed'),
  CONSTRAINT figures_pins_chk CHECK (jsonb_typeof(pins) = 'array'),
  CONSTRAINT figures_overlays_chk CHECK (jsonb_typeof(overlays) = 'array'),
  CONSTRAINT figures_size_chk CHECK (width > 0 AND height > 0)
);
CREATE INDEX IF NOT EXISTS figures_subject_status_idx ON public.figures (subject_id, status);

ALTER TABLE public.figures ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.figures FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE ON TABLE public.figures TO service_role;

-- =====================================================================
-- 10. RPC: wyszukiwarka podręcznika (jeden round-trip, kaskada etapów)
--     q i terms są już po normalizePl (features/shared/lib/normalizePl.ts).
--     terms = rdzenie zapytania liczone tą samą funkcją co search_tokens w imporcie.
-- =====================================================================
CREATE OR REPLACE FUNCTION public.podrecznik_search(
  q text,
  terms text[],
  subject_ids text[],
  p_user uuid,
  lim integer
)
RETURNS TABLE (
  concept_id uuid,
  slug text,
  name text,
  subject_id text,
  topic_id text,
  kind text,
  is_frequent boolean,
  cem_hits integer,
  summary text,
  card jsonb,
  question_count integer,
  card_count integer,
  section_note_id text,
  section_anchor text,
  match_stage smallint,
  score real,
  mastery real
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, extensions
AS $fn$
  WITH params AS (
    SELECT
      coalesce(q, '') AS qn,
      replace(replace(replace(coalesce(q, ''), E'\\', E'\\\\'), '%', E'\\%'), '_', E'\\_') AS pat,
      (
        SELECT string_agg(t || ':*', ' & ')
        FROM unnest(coalesce(terms, '{}'::text[])) AS t
        WHERE t ~ '^[a-z0-9]{2,40}$'
      ) AS tsq
  ),
  base AS MATERIALIZED (
    SELECT c.id, c.name_norm, c.aliases, c.search_tsv
    FROM public.concepts c
    WHERE c.is_active
      AND c.source = 'entry'
      AND c.subject_id = ANY (coalesce(subject_ids, '{}'::text[]))
  ),
  cand AS (
    SELECT b.id, 100::real AS s, 1::smallint AS st
    FROM base b, params p
    WHERE p.qn <> '' AND (b.aliases @> ARRAY[p.qn] OR b.name_norm = p.qn)
    UNION ALL
    SELECT b.id, 80::real, 2::smallint
    FROM base b, params p
    WHERE char_length(p.qn) >= 2 AND b.name_norm LIKE p.pat || '%' ESCAPE '\'
    UNION ALL
    SELECT b.id,
           (60 * greatest(similarity(b.name_norm, p.qn), word_similarity(p.qn, b.name_norm)))::real,
           3::smallint
    FROM base b, params p
    WHERE char_length(p.qn) >= 3
      AND b.name_norm IS NOT NULL
      AND (b.name_norm % p.qn OR p.qn <% b.name_norm)
    UNION ALL
    SELECT b.id,
           (10 + 40 * ts_rank_cd(b.search_tsv, to_tsquery('simple', p.tsq)))::real,
           4::smallint
    FROM base b, params p
    WHERE p.tsq IS NOT NULL
      AND b.search_tsv @@ to_tsquery('simple', p.tsq)
  ),
  best AS (
    SELECT id, max(s) AS s, min(st) AS st FROM cand GROUP BY id
  )
  SELECT
    c.id,
    c.slug,
    c.name,
    c.subject_id,
    c.topic_id,
    c.kind,
    c.is_frequent,
    c.cem_hits,
    e.summary,
    e.card,
    e.question_count,
    e.card_count,
    e.section_note_id,
    e.section_anchor,
    best.st,
    (
      best.s
      + CASE WHEN c.is_frequent THEN 8 ELSE 0 END
      + 4 * ln(1 + c.cem_hits)
      + CASE WHEN u.mastery_score IS NOT NULL AND u.mastery_score < 0.5 THEN 10 ELSE 0 END
    )::real AS score,
    u.mastery_score
  FROM best
  JOIN public.concepts c ON c.id = best.id
  JOIN public.concept_entries e ON e.concept_id = c.id AND e.status = 'published'
  LEFT JOIN public.user_concept_state u ON u.concept_id = c.id AND u.user_id = p_user
  ORDER BY score DESC, c.slug
  LIMIT greatest(coalesce(lim, 0), 0);
$fn$;

COMMENT ON FUNCTION public.podrecznik_search(text, text[], text[], uuid, integer) IS
  'Kaskada: 1 alias/nazwa (100) · 2 prefiks (80) · 3 trigram (60×sim) · 4 pełny tekst na rdzeniach (10+40×rank). '
  'Ranking: + 8 is_frequent + 4 ln(1+cem_hits) + 10 słabe miejsce. Tylko service_role (po assertSubjectAccess).';

REVOKE ALL ON FUNCTION public.podrecznik_search(text, text[], text[], uuid, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.podrecznik_search(text, text[], text[], uuid, integer) TO service_role;

-- =====================================================================
-- 11. RPC: pytanie → sekcja (link z wyjaśnienia UFO do §)
-- =====================================================================
CREATE OR REPLACE FUNCTION public.chapter_sections_for_questions(question_ids text[])
RETURNS TABLE (
  question_id text,
  note_id text,
  note_slug text,
  subject_id text,
  topic_id text,
  anchor text,
  section_title text,
  reading_seconds integer
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $fn$
  SELECT DISTINCT ON (qc.question_id)
    qc.question_id,
    n.id,
    n.slug,
    n.subject_id,
    n.topic_id,
    s.anchor,
    s.title,
    s.reading_seconds
  FROM public.question_concepts qc
  JOIN public.chapter_sections s
    ON s.is_active AND s.concept_ids @> ARRAY[qc.concept_id]
  JOIN public.notes n
    ON n.id = s.note_id AND n.kind = 'chapter' AND n.status = 'published'
  WHERE qc.question_id = ANY (coalesce(question_ids, '{}'::text[]))
    AND qc.is_active
  ORDER BY qc.question_id,
           (qc.relation = 'primary') DESC,
           qc.weight DESC,
           s.weight DESC,
           s.ord;
$fn$;

REVOKE ALL ON FUNCTION public.chapter_sections_for_questions(text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chapter_sections_for_questions(text[]) TO service_role;

-- =====================================================================
-- 12. RPC: opanowanie sekcji dla użytkownika (mapa opanowania, słabe miejsca)
-- =====================================================================
CREATE OR REPLACE FUNCTION public.user_section_mastery(p_user uuid, p_note_ids text[])
RETURNS TABLE (
  note_id text,
  anchor text,
  mastery real,
  exposures integer,
  concepts_seen integer,
  concepts_total integer
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $fn$
  SELECT
    s.note_id,
    s.anchor,
    avg(u.mastery_score)::real,
    coalesce(sum(u.exposures), 0)::integer,
    count(u.concept_id)::integer,
    cardinality(s.concept_ids)
  FROM public.chapter_sections s
  LEFT JOIN LATERAL unnest(s.concept_ids) AS cid(id) ON true
  LEFT JOIN public.user_concept_state u
    ON u.user_id = p_user AND u.concept_id = cid.id
  WHERE s.note_id = ANY (coalesce(p_note_ids, '{}'::text[]))
    AND s.is_active
  GROUP BY s.note_id, s.anchor, s.concept_ids;
$fn$;

REVOKE ALL ON FUNCTION public.user_section_mastery(uuid, text[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.user_section_mastery(uuid, text[]) TO service_role;

-- =====================================================================
-- 13. RPC: import rozdziałów (jedna transakcja, bez DELETE, upsert po hashu)
--     payload = {"chapters": [ { ...patrz KONTRAKT, sekcja „Payload importu” } ]}
-- =====================================================================
CREATE OR REPLACE FUNCTION public.chapters_import_apply(payload jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = public
AS $fn$
DECLARE
  ch jsonb;
  sec jsonb;
  red jsonb;
  home jsonb;
  v_note_id text;
  v_subject text;
  v_status text;
  v_missing text[];
  v_anchors text[];
  v_concepts uuid[];
  n_chapters integer := 0;
  n_sections integer := 0;
  n_deactivated integer := 0;
  n_homes integer := 0;
  n_tmp integer;
BEGIN
  IF payload IS NULL OR jsonb_typeof(payload -> 'chapters') <> 'array' THEN
    RAISE EXCEPTION 'payload.chapters musi być tablicą';
  END IF;

  FOR ch IN SELECT * FROM jsonb_array_elements(payload -> 'chapters') LOOP
    v_note_id := ch ->> 'id';
    v_subject := ch ->> 'subject_id';
    v_status := coalesce(ch ->> 'status', 'draft');

    IF v_note_id IS NULL OR v_subject IS NULL OR (ch ->> 'topic_id') IS NULL THEN
      RAISE EXCEPTION 'Rozdział bez id, subject_id albo topic_id: %', ch ->> 'slug';
    END IF;
    IF NOT EXISTS (
      SELECT 1 FROM public.topics t WHERE t.id = ch ->> 'topic_id' AND t.subject_id = v_subject
    ) THEN
      RAISE EXCEPTION 'Temat % nie należy do przedmiotu %', ch ->> 'topic_id', v_subject;
    END IF;

    INSERT INTO public.notes AS n (
      id, subject_id, block_code, slug, title, subtitle, source_ref, pages, version,
      md, toc, word_count, content_hash, display_order, is_published, updated_at, tags, tags_manual,
      kind, topic_id, format, essence_md, status, review_level, source_hash, reading_minutes,
      solver_score, reviewed_at, reviewed_by_label
    ) VALUES (
      v_note_id, v_subject, ch ->> 'topic_id', ch ->> 'slug', ch ->> 'title', ch ->> 'subtitle',
      ch ->> 'source_ref', ch ->> 'pages', ch ->> 'version',
      ch ->> 'md', coalesce(ch -> 'toc', '[]'::jsonb), coalesce((ch ->> 'word_count')::int, 0),
      ch ->> 'content_hash', coalesce((ch ->> 'display_order')::int, 0), v_status = 'published', now(),
      coalesce(ARRAY(SELECT jsonb_array_elements_text(ch -> 'tags')), '{}'::text[]), false,
      'chapter', ch ->> 'topic_id', 'zenit-md-2', ch ->> 'essence_md', v_status, ch ->> 'review_level',
      ch ->> 'source_hash', (ch ->> 'reading_minutes')::int, (ch ->> 'solver_score')::real,
      (ch ->> 'reviewed_at')::timestamptz, ch ->> 'reviewed_by_label'
    )
    ON CONFLICT (id) DO UPDATE SET
      slug = EXCLUDED.slug,
      title = EXCLUDED.title,
      subtitle = EXCLUDED.subtitle,
      source_ref = EXCLUDED.source_ref,
      pages = EXCLUDED.pages,
      version = EXCLUDED.version,
      md = EXCLUDED.md,
      toc = EXCLUDED.toc,
      word_count = EXCLUDED.word_count,
      content_hash = EXCLUDED.content_hash,
      display_order = EXCLUDED.display_order,
      is_published = EXCLUDED.is_published,
      updated_at = now(),
      tags = EXCLUDED.tags,
      essence_md = EXCLUDED.essence_md,
      status = EXCLUDED.status,
      review_level = EXCLUDED.review_level,
      source_hash = EXCLUDED.source_hash,
      reading_minutes = EXCLUDED.reading_minutes,
      solver_score = EXCLUDED.solver_score,
      reviewed_at = EXCLUDED.reviewed_at,
      reviewed_by_label = EXCLUDED.reviewed_by_label
    WHERE n.kind = 'chapter'
      AND (n.content_hash IS DISTINCT FROM EXCLUDED.content_hash
        OR n.status IS DISTINCT FROM EXCLUDED.status
        OR n.review_level IS DISTINCT FROM EXCLUDED.review_level
        OR n.solver_score IS DISTINCT FROM EXCLUDED.solver_score);

    IF EXISTS (SELECT 1 FROM public.notes WHERE id = v_note_id AND kind <> 'chapter') THEN
      RAISE EXCEPTION 'Id % należy do zwykłej notatki, nie rozdziału', v_note_id;
    END IF;
    n_chapters := n_chapters + 1;

    v_anchors := '{}';
    FOR sec IN SELECT * FROM jsonb_array_elements(coalesce(ch -> 'sections', '[]'::jsonb)) LOOP
      SELECT array_agg(s) INTO v_missing
      FROM jsonb_array_elements_text(coalesce(sec -> 'concept_slugs', '[]'::jsonb)) AS s
      WHERE NOT EXISTS (
        SELECT 1 FROM public.concepts c
        WHERE c.subject_id = v_subject AND c.slug = s AND c.is_active
      );
      IF v_missing IS NOT NULL THEN
        RAISE EXCEPTION 'Sekcja %#%: nieznane hasła %', v_note_id, sec ->> 'anchor', v_missing;
      END IF;

      SELECT coalesce(array_agg(c.id ORDER BY c.slug), '{}') INTO v_concepts
      FROM public.concepts c
      WHERE c.subject_id = v_subject
        AND c.is_active
        AND c.slug IN (SELECT jsonb_array_elements_text(coalesce(sec -> 'concept_slugs', '[]'::jsonb)));

      INSERT INTO public.chapter_sections AS s (
        note_id, anchor, ord, title, depth, parent_anchor, page_from, page_to,
        reading_seconds, weight, concept_ids, question_ids, content_hash, is_active, updated_at
      ) VALUES (
        v_note_id, sec ->> 'anchor', (sec ->> 'ord')::int, sec ->> 'title',
        coalesce((sec ->> 'depth')::smallint, 2), sec ->> 'parent_anchor',
        (sec ->> 'page_from')::int, (sec ->> 'page_to')::int,
        coalesce((sec ->> 'reading_seconds')::int, 0), coalesce((sec ->> 'weight')::smallint, 1),
        v_concepts,
        coalesce(ARRAY(SELECT jsonb_array_elements_text(sec -> 'question_ids')), '{}'::text[]),
        sec ->> 'content_hash', true, now()
      )
      ON CONFLICT (note_id, anchor) DO UPDATE SET
        ord = EXCLUDED.ord,
        title = EXCLUDED.title,
        depth = EXCLUDED.depth,
        parent_anchor = EXCLUDED.parent_anchor,
        page_from = EXCLUDED.page_from,
        page_to = EXCLUDED.page_to,
        reading_seconds = EXCLUDED.reading_seconds,
        weight = EXCLUDED.weight,
        concept_ids = EXCLUDED.concept_ids,
        question_ids = EXCLUDED.question_ids,
        content_hash = EXCLUDED.content_hash,
        is_active = true,
        updated_at = now()
      WHERE s.content_hash IS DISTINCT FROM EXCLUDED.content_hash
         OR s.ord IS DISTINCT FROM EXCLUDED.ord
         OR s.concept_ids IS DISTINCT FROM EXCLUDED.concept_ids
         OR NOT s.is_active;

      v_anchors := v_anchors || (sec ->> 'anchor');
      n_sections := n_sections + 1;
    END LOOP;

    UPDATE public.chapter_sections
    SET is_active = false, updated_at = now()
    WHERE note_id = v_note_id AND is_active AND NOT (anchor = ANY (v_anchors));
    GET DIAGNOSTICS n_tmp = ROW_COUNT;
    n_deactivated := n_deactivated + n_tmp;

    FOR red IN SELECT * FROM jsonb_array_elements(coalesce(ch -> 'anchor_redirects', '[]'::jsonb)) LOOP
      INSERT INTO public.chapter_anchor_redirects (note_id, old_anchor, new_anchor)
      VALUES (v_note_id, red ->> 'old', red ->> 'new')
      ON CONFLICT (note_id, old_anchor) DO UPDATE SET new_anchor = EXCLUDED.new_anchor;
    END LOOP;

    -- Dom hasła: sekcja, do której prowadzi karta odpowiedzi.
    FOR home IN SELECT * FROM jsonb_array_elements(coalesce(ch -> 'entry_homes', '[]'::jsonb)) LOOP
      UPDATE public.concept_entries e
      SET section_note_id = v_note_id, section_anchor = home ->> 'anchor', updated_at = now()
      FROM public.concepts c
      WHERE c.id = e.concept_id
        AND c.subject_id = v_subject
        AND c.slug = home ->> 'slug'
        AND (e.section_note_id IS DISTINCT FROM v_note_id
          OR e.section_anchor IS DISTINCT FROM home ->> 'anchor');
      GET DIAGNOSTICS n_tmp = ROW_COUNT;
      n_homes := n_homes + n_tmp;
    END LOOP;
  END LOOP;

  RETURN jsonb_build_object(
    'chapters', n_chapters,
    'sections', n_sections,
    'sections_deactivated', n_deactivated,
    'entry_homes_updated', n_homes
  );
END;
$fn$;

REVOKE ALL ON FUNCTION public.chapters_import_apply(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chapters_import_apply(jsonb) TO service_role;

-- =====================================================================
-- 14. Flaga i eksperyment (rollout: admini → 10% → 50% → 100%)
-- =====================================================================
INSERT INTO public.learning_experiment_configs (experiment_key, scheduler_version, rollout_percent, active, guardrails, updated_at, updated_by)
VALUES (
  'podrecznik-v1', 'not-applicable', 0, false,
  '{"search_p95_ms": 150, "empty_result_rate": 0.08, "error_rate_5xx": 0.01}'::jsonb,
  now(), 'migracja 2026-11-17-podrecznik'
)
ON CONFLICT (experiment_key) DO NOTHING;

COMMIT;
