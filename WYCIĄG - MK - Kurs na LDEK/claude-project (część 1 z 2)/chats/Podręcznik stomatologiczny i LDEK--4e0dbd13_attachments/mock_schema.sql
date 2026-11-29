-- Minimalna replika schematu produkcji (tylko to, czego dotykają migracje podręcznika).
CREATE ROLE anon NOLOGIN; CREATE ROLE authenticated NOLOGIN; CREATE ROLE service_role NOLOGIN BYPASSRLS;
CREATE SCHEMA extensions; CREATE SCHEMA auth;
CREATE EXTENSION pg_trgm WITH SCHEMA extensions;
CREATE EXTENSION pgcrypto WITH SCHEMA extensions;
ALTER DATABASE postgres SET search_path = public, extensions;
SET search_path = public, extensions;
CREATE TABLE auth.users (id uuid PRIMARY KEY);
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE AS $$ SELECT nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth, extensions TO anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION auth.uid() TO anon, authenticated, service_role;
CREATE FUNCTION public.is_service_role() RETURNS boolean LANGUAGE sql STABLE AS $$ SELECT current_user = 'service_role' OR current_user = 'postgres' $$;
CREATE TABLE subjects (id text PRIMARY KEY);
CREATE TABLE profiles (id uuid PRIMARY KEY);
CREATE TABLE topics (id text PRIMARY KEY, subject_id text REFERENCES subjects(id), name text NOT NULL, display_order int, is_inbox boolean NOT NULL DEFAULT false);
CREATE TABLE questions (id text PRIMARY KEY);
CREATE TABLE study_blocks (subject_id text NOT NULL, code text NOT NULL, topic_id text, title text NOT NULL, display_order int NOT NULL, PRIMARY KEY (subject_id, code),
  CONSTRAINT study_blocks_code_check CHECK (code ~ '^([WL][0-9]{2}|[A-Z]{2,4}-[0-9]{2})$'));
CREATE TABLE concepts (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), subject_id text NOT NULL REFERENCES subjects(id), topic_id text REFERENCES topics(id), parent_id uuid,
  slug text NOT NULL, name text NOT NULL, description text, source text NOT NULL, is_active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
  kind text, aliases text[] NOT NULL DEFAULT '{}', name_norm text, is_frequent boolean NOT NULL DEFAULT false, cem_hits int NOT NULL DEFAULT 0, UNIQUE (subject_id, slug));
CREATE INDEX concepts_aliases_gin ON concepts USING gin (aliases);
CREATE TABLE question_concepts (question_id text NOT NULL REFERENCES questions(id), concept_id uuid NOT NULL REFERENCES concepts(id), relation text NOT NULL, weight real NOT NULL, source text NOT NULL,
  reviewed_by uuid, reviewed_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), is_active boolean NOT NULL DEFAULT true, PRIMARY KEY (question_id, concept_id),
  CONSTRAINT question_concepts_relation_chk CHECK (relation = ANY (ARRAY['primary','topic','prerequisite','transfer'])));
CREATE TABLE concept_entries (concept_id uuid PRIMARY KEY REFERENCES concepts(id), summary text NOT NULL, md text NOT NULL, pages text, source_ref text, outside_textbook boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'draft', reviewed_by_label text, reviewed_at timestamptz, version text NOT NULL, content_hash text NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE concept_links (from_id uuid NOT NULL REFERENCES concepts(id), to_id uuid NOT NULL REFERENCES concepts(id), relation text NOT NULL, note text, is_active boolean NOT NULL DEFAULT true, PRIMARY KEY (from_id, to_id, relation));
CREATE TABLE notes (id text PRIMARY KEY, subject_id text NOT NULL REFERENCES subjects(id), block_code text NOT NULL, slug text NOT NULL, title text NOT NULL, subtitle text, source_ref text, pages text, version text NOT NULL,
  md text NOT NULL, toc jsonb NOT NULL, word_count int NOT NULL, content_hash text NOT NULL, display_order int NOT NULL, is_published boolean NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(),
  tags text[] NOT NULL DEFAULT '{}', tags_manual boolean NOT NULL DEFAULT false, UNIQUE (subject_id, slug), FOREIGN KEY (subject_id, block_code) REFERENCES study_blocks(subject_id, code));
CREATE TABLE note_progress (user_id uuid NOT NULL REFERENCES auth.users(id), note_id text NOT NULL REFERENCES notes(id), last_section text, read_sections text[] NOT NULL DEFAULT '{}', answers_opened int NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY (user_id, note_id));
CREATE TABLE study_sessions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid);
CREATE TABLE session_answers (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), session_id uuid REFERENCES study_sessions(id), question_id text);
CREATE TABLE user_concept_attempts (answer_id uuid NOT NULL, user_id uuid NOT NULL, concept_id uuid NOT NULL, is_correct boolean, retrievability real, is_leech boolean, attempted_at timestamptz,
  CONSTRAINT user_concept_attempts_pkey PRIMARY KEY (answer_id, concept_id));
CREATE TABLE user_concept_state (user_id uuid NOT NULL, concept_id uuid NOT NULL, exposures int NOT NULL, correct_answers int NOT NULL, mastery_score real NOT NULL, avg_retrievability real NOT NULL,
  leech_count int NOT NULL, last_seen_at timestamptz, next_transfer_due timestamptz, updated_at timestamptz NOT NULL, CONSTRAINT user_concept_state_pkey PRIMARY KEY (user_id, concept_id));
CREATE TABLE learning_experiment_configs (experiment_key text PRIMARY KEY, scheduler_version text NOT NULL, rollout_percent int NOT NULL, active boolean NOT NULL, guardrails jsonb NOT NULL, updated_at timestamptz NOT NULL, updated_by text);
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;

-- dane
INSERT INTO subjects VALUES ('ldew-chirurgia-stomatologiczna'), ('ldew-periodontologia'), ('ldek-orzecznictwo'), ('farmakologia');
INSERT INTO topics VALUES ('CHS-03','ldew-chirurgia-stomatologiczna','Znieczulenie miejscowe',3,false), ('INBOX--ldew-chirurgia-stomatologiczna','ldew-chirurgia-stomatologiczna','Inbox',99,true),
  ('PER-02','ldew-periodontologia','Badanie',2,false), ('ORZ-01','ldek-orzecznictwo','Orzekanie',1,false);
INSERT INTO study_blocks VALUES ('farmakologia','W03',NULL,'W03',3);
INSERT INTO notes (id,subject_id,block_code,slug,title,version,md,toc,word_count,content_hash,display_order,is_published) VALUES ('farm-w03','farmakologia','W03','w03','W03','1','# x','[]',1,'h',3,true);
INSERT INTO auth.users VALUES ('00000000-0000-0000-0000-000000000001'), ('00000000-0000-0000-0000-000000000002');
INSERT INTO questions VALUES ('q1'), ('q2');
INSERT INTO concepts (id, subject_id, topic_id, slug, name, source, aliases, name_norm, is_frequent, cem_hits) VALUES
 ('10000000-0000-0000-0000-000000000001','ldew-chirurgia-stomatologiczna','CHS-03','ianb','Blokada nerwu zębodołowego dolnego','entry','{ianb,znieczulenie przewodowe zuchwy}','blokada nerwu zebodolowego dolnego',true,23),
 ('10000000-0000-0000-0000-000000000002','ldew-chirurgia-stomatologiczna','CHS-03','artykaina','Artykaina','entry','{}','artykaina',false,11),
 ('10000000-0000-0000-0000-000000000003','ldew-chirurgia-stomatologiczna','CHS-03','lidokaina','Lidokaina','entry','{lignokaina}','lidokaina',false,9),
 ('10000000-0000-0000-0000-000000000004','ldew-chirurgia-stomatologiczna','CHS-03','chs-03-topic','Znieczulenie','topic-bootstrap','{}',NULL,false,0);
INSERT INTO concept_entries (concept_id, summary, md, status, version, content_hash) SELECT id, 's', 'm', 'published', '1', 'h' FROM concepts WHERE source='entry';
INSERT INTO question_concepts VALUES ('q1','10000000-0000-0000-0000-000000000001','primary',0.15,'manual',NULL,NULL,now(),true),
 ('q1','10000000-0000-0000-0000-000000000004','primary',1,'topic-bootstrap',NULL,NULL,now(),true),
 ('q2','10000000-0000-0000-0000-000000000002','transfer',0.15,'manual',NULL,NULL,now(),false);
