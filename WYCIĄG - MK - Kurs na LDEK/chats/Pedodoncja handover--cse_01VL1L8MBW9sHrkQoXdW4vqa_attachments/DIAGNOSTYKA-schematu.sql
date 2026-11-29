-- ============================================================
-- DIAGNOSTYKA SCHEMATU przed generowaniem SQL
-- Odpal to ZANIM zbudujesz wsad. Stan sprawdzony 2026-08-22 na produkcji.
-- ============================================================

-- 1. WSZYSTKIE kolumny NOT NULL — pełny obraz
SELECT column_name, data_type, is_nullable,
       coalesce(column_default, '(brak defaultu)') AS default_,
       is_generated, is_identity
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO'
 ORDER BY ordinal_position;

-- 2. TO JEST TO ZAPYTANIE, KTÓRE ROZSTRZYGA.
--    Kolumnę trzeba wypełnić we INSERT tylko wtedy, gdy jest NOT NULL, nie ma defaultu
--    ORAZ nie jest generowana ani tożsamościowa.
--    Kolumna GENERATED wygląda inaczej niż zwykła NOT NULL bez defaultu wyłącznie
--    w polach is_generated / is_identity — sama para (is_nullable, column_default)
--    ich NIE odróżnia. Na tym wywrócił się import pedodoncji:
--        ERROR: 428C9: cannot insert a non-DEFAULT value into column "reserve_bucket"
--        DETAIL: Column "reserve_bucket" is a generated column.
SELECT column_name, data_type
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO'
   AND column_default IS NULL
   AND is_generated <> 'ALWAYS'
   AND is_identity  <> 'YES'
 ORDER BY ordinal_position;
-- Oczekiwane (stan 2026-08-22): id, text, options, correct_option_id, explanation.
-- Cokolwiek ponadto → trzeba dopisać do INSERT-a.

-- 3. Kolumny generowane i tożsamościowe — do tych NIE WOLNO wstawiać wartości
SELECT column_name, is_generated, is_identity, generation_expression
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND (is_generated = 'ALWAYS' OR is_identity = 'YES');
-- Stan 2026-08-22: content_hash, reserve_bucket.

-- 4. Kolumny z defaultem — wypełnią się same, ale sprawdź CZYM
SELECT column_name, column_default
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND column_default IS NOT NULL
 ORDER BY ordinal_position;
-- Stan 2026-08-22: disable_option_shuffle=false, source='own', repeat_count=0,
-- explanation_status='reviewed'.
-- UWAGA na explanation_status: świeży batch wchodzi oznaczony jako ZRECENZOWANY,
-- mimo że walidacja merytoryczna człowieka dopiero przed nami. Jeśli ta kolumna
-- czymkolwiek steruje w aplikacji, przestaw ją po imporcie:
--   UPDATE public.questions SET explanation_status = 'draft'
--    WHERE batch_label = 'e_ort_2026/1';

-- 5. Indeksy i ograniczenia unikalności — czy coś poza id może wywrócić import
SELECT indexname, indexdef
  FROM pg_indexes
 WHERE schemaname = 'public' AND tablename = 'questions';

-- 6. Czy tematy przedmiotu istnieją i czy są puste (PODMIEŃ PREFIKS)
SELECT t.id, t.name, t.display_order, t.question_count,
       (SELECT COUNT(*) FROM public.questions q WHERE q.topic_id = t.id) AS realnie
  FROM public.topics t
 WHERE t.id LIKE 'ORT-%'
 ORDER BY t.display_order;
-- Jeśli `realnie` nie jest zerem, a wsad ma ID deterministyczne (ort-01-001…),
-- to import NADPISZE istniejące pytania o tych ID. Zatrzymaj się i przemyśl.

-- 7. Czy przedmiot istnieje w subjects
SELECT id, name, track, product, icon_name
  FROM public.subjects
 WHERE id = 'ldew-ortodoncja';

-- 8. Stan całego banku — kontekst
SELECT LEFT(topic_id, 3) AS przedmiot, COUNT(*) AS pytan
  FROM public.questions
 GROUP BY 1 ORDER BY 2 DESC;
