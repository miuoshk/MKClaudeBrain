BEGIN;

-- =====================================================================
-- Farmakologia: bloki, karty (FSRS), notatki ZENIT-MD, atlas leków
-- Zasada dostępu: tabele TREŚCI nie mają żadnej polityki SELECT dla
-- anon/authenticated (RLS włączony = odmowa). Czyta je wyłącznie serwer
-- (service role) PO sprawdzeniu dostępu do przedmiotu w TypeScripcie.
-- Tabele STANU UŻYTKOWNIKA mają RLS auth.uid() = user_id.
-- =====================================================================

-- 1. Bloki zajęć (W01…W12, L02…L06) i ich mapowanie na tematy.
--    Mapowanie NIE jest liniowe (W09 -> FARM-10, W10 -> FARM-09,
--    W12 -> FARM-11), dlatego jest daną, nie wzorem.
CREATE TABLE public.study_blocks (
  subject_id    text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  code          text NOT NULL CHECK (code ~ '^[WL][0-9]{2}$'),
  topic_id      text REFERENCES public.topics(id) ON DELETE SET NULL,
  title         text NOT NULL,
  display_order integer NOT NULL,
  PRIMARY KEY (subject_id, code)
);

-- 2. Karty do nauki
CREATE TABLE public.flashcards (
  id           text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  subject_id   text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  block_code   text NOT NULL,
  topic_id     text REFERENCES public.topics(id) ON DELETE SET NULL,
  card_type    text NOT NULL CHECK (card_type IN ('formatka','lek','wymien','lancuch','porownanie')),
  is_frequent  boolean NOT NULL DEFAULT false,
  front        text NOT NULL CHECK (length(front) BETWEEN 5 AND 600),
  back         jsonb NOT NULL CHECK (jsonb_typeof(back) = 'array' AND jsonb_array_length(back) BETWEEN 1 AND 12),
  keywords     jsonb NOT NULL CHECK (jsonb_typeof(keywords) = 'array' AND jsonb_array_length(keywords) BETWEEN 1 AND 16),
  pages        text,
  content_hash text NOT NULL,
  is_active    boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (subject_id, block_code) REFERENCES public.study_blocks(subject_id, code)
);
CREATE INDEX flashcards_subject_block_idx ON public.flashcards (subject_id, block_code) WHERE is_active;

-- 3. Stan FSRS karty per użytkownik (jeden wiersz na parę user-karta).
--    Celowo OSOBNO od user_question_memory_v2: karty nie mogą zawyżać
--    licznika powtórek pytań ani wpływać na ANTARES.
CREATE TABLE public.flashcard_reviews (
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id        text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  state          smallint NOT NULL DEFAULT 0 CHECK (state BETWEEN 0 AND 3), -- ts-fsrs State: 0 New,1 Learning,2 Review,3 Relearning
  stability      real NOT NULL DEFAULT 0,
  difficulty     real NOT NULL DEFAULT 0,
  elapsed_days   integer NOT NULL DEFAULT 0,
  scheduled_days integer NOT NULL DEFAULT 0,
  learning_steps integer NOT NULL DEFAULT 0,
  reps           integer NOT NULL DEFAULT 0,
  lapses         integer NOT NULL DEFAULT 0,
  due            timestamptz NOT NULL DEFAULT now(),
  last_review    timestamptz,
  last_rating    smallint CHECK (last_rating BETWEEN 1 AND 4),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_id)
);
CREATE INDEX flashcard_reviews_due_idx ON public.flashcard_reviews (user_id, due);

-- 4. Log każdej oceny: do strojenia `keywords` (fałszywe negatywy)
--    i do przyszłej optymalizacji wag FSRS.
CREATE TABLE public.flashcard_review_log (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id         text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  rating          smallint NOT NULL CHECK (rating BETWEEN 1 AND 4),
  suggested       smallint CHECK (suggested BETWEEN 1 AND 4),
  answer_text     text CHECK (length(answer_text) <= 4000),
  matched_groups  smallint[] NOT NULL DEFAULT '{}',
  scored_groups   smallint NOT NULL,
  state_before    smallint NOT NULL,
  elapsed_days    integer NOT NULL DEFAULT 0,
  duration_ms     integer,
  reviewed_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX flashcard_review_log_card_idx ON public.flashcard_review_log (card_id, reviewed_at);
CREATE INDEX flashcard_review_log_user_idx ON public.flashcard_review_log (user_id, reviewed_at);

-- 5. Notatki ZENIT-MD
CREATE TABLE public.notes (
  id           text PRIMARY KEY,                 -- frontmatter.id, np. farm-w02-autakoidy
  subject_id   text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  block_code   text NOT NULL,
  slug         text NOT NULL,                    -- w01a, w02, l03 …
  title        text NOT NULL,
  subtitle     text,
  source_ref   text,
  pages        text,
  version      text NOT NULL,
  md           text NOT NULL,                    -- treść BEZ frontmattera, po normalizacji calloutów
  toc          jsonb NOT NULL DEFAULT '[]',      -- [{slug,title}] z nagłówków ##
  word_count   integer NOT NULL DEFAULT 0,
  content_hash text NOT NULL,
  display_order integer NOT NULL,
  is_published boolean NOT NULL DEFAULT false,
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (subject_id, slug),
  FOREIGN KEY (subject_id, block_code) REFERENCES public.study_blocks(subject_id, code)
);

CREATE TABLE public.note_progress (
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id        text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  last_section   text,
  read_sections  text[] NOT NULL DEFAULT '{}',
  answers_opened integer NOT NULL DEFAULT 0,
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, note_id)
);

-- 6. Atlas: cele, leki, powiązania
CREATE TABLE public.drug_targets (
  id         text PRIMARY KEY,
  subject_id text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  name       text NOT NULL,
  kind       text NOT NULL,
  location   text,
  signal     text,
  effect     text,
  ligand     text,
  blocks     text[] NOT NULL DEFAULT '{}',
  is_active  boolean NOT NULL DEFAULT true
);

CREATE TABLE public.drugs (
  id                text PRIMARY KEY,
  subject_id        text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  name              text NOT NULL,
  name_norm         text NOT NULL,              -- lower, bez diakrytyków; klucz linkowania z notatek
  aliases           text[] NOT NULL DEFAULT '{}', -- znormalizowane, dodatkowe klucze linkowania
  group_name        text,
  mechanism         text,
  effect            text,
  indications       text[] NOT NULL DEFAULT '{}',
  adverse_effects   text[] NOT NULL DEFAULT '{}',
  contraindications text[] NOT NULL DEFAULT '{}',
  interactions      text[] NOT NULL DEFAULT '{}',
  dental_note       text,
  is_frequent       boolean NOT NULL DEFAULT false,
  pages             text,
  blocks            text[] NOT NULL DEFAULT '{}',
  is_active         boolean NOT NULL DEFAULT true
);
-- NIE unique: w danych jest zdublowana nazwa ("toksyna botulinowa typu A").
CREATE INDEX drugs_subject_name_idx ON public.drugs (subject_id, name_norm);

CREATE TABLE public.drug_target_links (
  drug_id   text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  target_id text NOT NULL REFERENCES public.drug_targets(id) ON DELETE CASCADE,
  action    text NOT NULL,
  PRIMARY KEY (drug_id, target_id, action)
);
CREATE INDEX drug_target_links_target_idx ON public.drug_target_links (target_id);

CREATE TABLE public.drug_cards (
  drug_id text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  card_id text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  PRIMARY KEY (drug_id, card_id)
);
CREATE INDEX drug_cards_card_idx ON public.drug_cards (card_id);

-- Pytania, w których lek występuje (liczone importerem, odświeżalne).
CREATE TABLE public.drug_question_links (
  drug_id     text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  question_id text NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  PRIMARY KEY (drug_id, question_id)
);
CREATE INDEX drug_question_links_q_idx ON public.drug_question_links (question_id);

-- 7. RLS
ALTER TABLE public.study_blocks         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcards           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_targets         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drugs                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_target_links    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_cards           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_question_links  ENABLE ROW LEVEL SECURITY;
-- ^ celowo ZERO polityk: odczyt tylko service role po assertSubjectAccess().

ALTER TABLE public.flashcard_reviews    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_review_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.note_progress        ENABLE ROW LEVEL SECURITY;

CREATE POLICY flashcard_reviews_own_select ON public.flashcard_reviews
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY flashcard_review_log_own_select ON public.flashcard_review_log
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_select ON public.note_progress
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_upsert ON public.note_progress
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_update ON public.note_progress
  FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
-- flashcard_reviews i flashcard_review_log: zapis WYŁĄCZNIE server action
-- (service role), bo stan FSRS liczy serwer. Klient nie może sobie
-- wpisać due = 2099.

-- Admin wgląd (panel) — przez istniejącą funkcję
CREATE POLICY flashcards_admin_select ON public.flashcards
  FOR SELECT TO authenticated USING (private.is_admin_or_moderator((SELECT auth.uid())));
CREATE POLICY notes_admin_select ON public.notes
  FOR SELECT TO authenticated USING (private.is_admin_or_moderator((SELECT auth.uid())));

COMMENT ON TABLE public.flashcards IS
  'Karty do nauki z aktywnym przypominaniem. keywords = grupy synonimów; element zaliczony, gdy dowolna fraza z grupy wystepuje w odpowiedzi (po normalizacji normalizePl). Czytane tylko przez serwer po assertSubjectAccess.';
COMMENT ON TABLE public.flashcard_reviews IS
  'Stan FSRS karty per uzytkownik. Osobno od user_question_memory_v2. Zapis tylko server action.';
COMMENT ON TABLE public.notes IS
  'Notatki ZENIT-MD v1. md bez frontmattera, po normalizacji calloutow. toc liczony tym samym sluggerem co rehype-slug.';

COMMIT;
