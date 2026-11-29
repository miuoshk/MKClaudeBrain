-- Podręcznik, etap E4: wektory dla „Zapytaj podręcznik” i awaryjnej ścieżki wyszukiwania.
-- pgvector (nie Pinecone): skala < 50 tys. wektorów, filtr przedmiotu i ranking osobisty w jednym SQL.
-- Wymiar 1024 (np. Cohere embed-multilingual-v3). Zmiana modelu = nowy wiersz z inną wartością model.
-- Wektory liczy skrypt importu tylko dla zmienionych content_hash. Plik down: ...-embeddings-down.sql.

BEGIN;

CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions;

CREATE TABLE IF NOT EXISTS public.content_embeddings (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  subject_id text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  target_kind text NOT NULL,
  concept_id uuid REFERENCES public.concepts(id) ON DELETE CASCADE,
  note_id text REFERENCES public.notes(id) ON DELETE CASCADE,
  anchor text,
  chunk_no smallint NOT NULL DEFAULT 0,
  chunk_text text NOT NULL,
  model text NOT NULL,
  embedding extensions.vector(1024) NOT NULL,
  content_hash text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT content_embeddings_kind_chk CHECK (target_kind IN ('entry', 'section')),
  CONSTRAINT content_embeddings_target_chk CHECK (
    (target_kind = 'entry' AND concept_id IS NOT NULL AND note_id IS NULL)
    OR (target_kind = 'section' AND note_id IS NOT NULL AND anchor IS NOT NULL AND concept_id IS NULL)
  ),
  CONSTRAINT content_embeddings_chunk_chk CHECK (length(chunk_text) BETWEEN 20 AND 4000)
);
CREATE UNIQUE INDEX IF NOT EXISTS content_embeddings_target_key
  ON public.content_embeddings (target_kind, coalesce(concept_id::text, note_id || '#' || anchor), chunk_no, model);
CREATE INDEX IF NOT EXISTS content_embeddings_hnsw
  ON public.content_embeddings USING hnsw (embedding extensions.vector_cosine_ops);
CREATE INDEX IF NOT EXISTS content_embeddings_subject_idx ON public.content_embeddings (subject_id, model);

ALTER TABLE public.content_embeddings ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.content_embeddings FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.content_embeddings TO service_role;

CREATE OR REPLACE FUNCTION public.podrecznik_semantic(
  q_embedding extensions.vector(1024),
  subject_ids text[],
  p_model text,
  lim integer
)
RETURNS TABLE (
  target_kind text,
  concept_id uuid,
  note_id text,
  anchor text,
  chunk_text text,
  similarity real
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, extensions
AS $fn$
  SELECT ce.target_kind, ce.concept_id, ce.note_id, ce.anchor, ce.chunk_text,
         (1 - (ce.embedding <=> q_embedding))::real
  FROM public.content_embeddings ce
  WHERE ce.subject_id = ANY (coalesce(subject_ids, '{}'::text[]))
    AND ce.model = p_model
  ORDER BY ce.embedding <=> q_embedding
  LIMIT least(greatest(coalesce(lim, 0), 0), 40);
$fn$;

REVOKE ALL ON FUNCTION public.podrecznik_semantic(extensions.vector, text[], text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.podrecznik_semantic(extensions.vector, text[], text, integer) TO service_role;

COMMIT;
