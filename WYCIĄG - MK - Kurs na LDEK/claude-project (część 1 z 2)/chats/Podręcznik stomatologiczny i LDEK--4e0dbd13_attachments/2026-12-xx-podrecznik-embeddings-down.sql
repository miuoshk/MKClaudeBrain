-- Cofnięcie 2026-12-xx-podrecznik-embeddings.sql (rozszerzenie vector zostaje).
BEGIN;
DROP FUNCTION IF EXISTS public.podrecznik_semantic(extensions.vector, text[], text, integer);
DROP TABLE IF EXISTS public.content_embeddings;
COMMIT;
