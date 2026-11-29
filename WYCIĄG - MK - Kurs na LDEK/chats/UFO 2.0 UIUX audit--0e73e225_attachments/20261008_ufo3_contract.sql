-- UFO 3.0 — kontrakt v3 w bazie (walidacja + render), bez zmiany zachowania v2.
--
-- Plan:
--   1. Kopia obecnych funkcji jako *_v2 (dynamicznie, z pg_get_functiondef),
--      z jedną zmianą: limit stwierdzeń statement_set 8 → 12.
--   2. Nowe funkcje v3: ufo3_text_issue, ufo3_parse_option_set,
--      explanation_blocks_valid_v3, render_explanation_blocks_v3.
--   3. explanation_blocks_valid / render_explanation_blocks (ta sama sygnatura,
--      ten sam OID — constraint questions_explanation_blocks_chk i triggery bez
--      zmian) stają się dyspozytorami: version 3 → v3, reszta → v2.
--
-- Regexy: w PostgreSQL \b to backspace, granice słów to \m \M \y.
-- Down: na końcu pliku (zakomentowane).

-- 1. Kopie v2 -----------------------------------------------------------------
DO $mig$
DECLARE
  d text;
  n integer;
BEGIN
  d := pg_get_functiondef('public.explanation_blocks_valid(jsonb,jsonb,text)'::regprocedure);
  IF position('explanation_blocks_valid_v3' IN d) > 0 THEN
    RAISE EXCEPTION 'explanation_blocks_valid jest już dyspozytorem — migracja była uruchomiona';
  END IF;
  n := (length(d) - length(replace(d, '''statements'') > 8 THEN', ''))) / length('''statements'') > 8 THEN');
  IF n <> 1 THEN
    RAISE EXCEPTION 'oczekiwano dokładnie 1 limitu stwierdzeń > 8, jest %', n;
  END IF;
  d := replace(d, '''statements'') > 8 THEN', '''statements'') > 12 THEN');
  d := replace(d, 'FUNCTION public.explanation_blocks_valid(', 'FUNCTION public.explanation_blocks_valid_v2(');
  EXECUTE d;

  d := pg_get_functiondef('public.render_explanation_blocks(jsonb,jsonb,text)'::regprocedure);
  d := replace(d, 'FUNCTION public.render_explanation_blocks(', 'FUNCTION public.render_explanation_blocks_v2(');
  EXECUTE d;
END
$mig$;

-- 2a. Reguły treści T1–T9 (bez T6, który dotyczy tylko komentarzy do opcji) --
CREATE OR REPLACE FUNCTION public.ufo3_text_issue(p text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  i integer;
  cp integer;
BEGIN
  IF p IS NULL THEN
    RETURN 'null';
  END IF;
  -- T1: słowo odpowiedź/opcja/wariant (dowolna odmiana) + wielka litera A–F jako osobny wyraz
  IF p ~ '\m([Oo]dpowied\w*|[Oo]pcj\w*|[Ww]ariant\w*)\s+\(?[A-F]\M' THEN RETURN 'T1'; END IF;
  -- T2: nagłówek markdown
  IF p ~ ('(^|' || chr(10) || ')#{1,6}\s') THEN RETURN 'T2'; END IF;
  -- T3: emoji (dozwolone ♀ ♂)
  FOR i IN 1..char_length(p) LOOP
    cp := ascii(substr(p, i, 1));
    IF cp IN (9792, 9794) THEN CONTINUE; END IF;
    IF (cp BETWEEN 9728 AND 10175) OR (cp BETWEEN 11008 AND 11263)
       OR (cp BETWEEN 126976 AND 129791) OR cp = 65039 THEN
      RETURN 'T3';
    END IF;
  END LOOP;
  -- T4: meta-odwołania do źródła
  IF p ~* '(zgodnie z materiałem|w tym( samym)? podziale|według (skryptu|źródła|podręcznika|autorów)|materiał (podaje|wymienia)|w prezentacji|jak podano)' THEN
    RETURN 'T4';
  END IF;
  -- T5: formy rodzajowe 2. os.
  IF p ~* '\m\w+(łeś|łaś|łbyś|łabyś)\M' OR p ~* '\mpewn(y|a) jesteś\M' OR p ~* '\mjesteś pewn(y|a)\M' THEN
    RETURN 'T5';
  END IF;
  -- T7: odwołania pozycyjne
  IF p ~* '(wszystkie|żadna|żaden|żadne) z powyższych' THEN RETURN 'T7'; END IF;
  -- T8: prosty cudzysłów
  IF position('"' IN p) > 0 THEN RETURN 'T8'; END IF;
  -- T9: niewypełniony znacznik
  IF p ~ '\mTODO\M' THEN RETURN 'T9'; END IF;
  RETURN NULL;
END;
$fn$;

-- 2b. Opcja zestawieniowa → numery stwierdzeń ('2, 4 i 5', 'tylko 1', 'wszystkie wymienione')
CREATE OR REPLACE FUNCTION public.ufo3_parse_option_set(p text, n_statements integer)
RETURNS integer[]
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  t text;
  nums integer[];
BEGIN
  IF p IS NULL THEN RETURN NULL; END IF;
  t := rtrim(lower(btrim(p)), '.');
  IF t IN ('wszystkie wymienione', 'wszystkie', 'wszystkie stwierdzenia') THEN
    RETURN ARRAY(SELECT generate_series(1, n_statements));
  END IF;
  t := regexp_replace(t, '^(tylko|wyłącznie)\s+', '');
  IF t !~ '^\d+(\s*,\s*\d+)*(\s*,?\s+(i|oraz)\s+\d+)?$' THEN
    RETURN NULL;
  END IF;
  SELECT array_agg(m[1]::integer ORDER BY m[1]::integer) INTO nums
  FROM regexp_matches(t, '(\d+)', 'g') AS m;
  IF 0 = ANY (nums) OR (SELECT count(DISTINCT x) FROM unnest(nums) x) <> array_length(nums, 1) THEN
    RETURN NULL;
  END IF;
  RETURN nums;
END;
$fn$;

-- 2c. Walidacja v3 (sekcje 3–4 standardu; C07 i E* liczy fabryka/admin) -------
CREATE OR REPLACE FUNCTION public.explanation_blocks_valid_v3(blocks jsonb, options jsonb, correct_option_id text)
RETURNS boolean
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  qtype text;
  key text;
  s text;
  opt jsonb;
  opt_ids text[] := ARRAY[]::text[];
  non_key text[];
  raw text;
  row_ jsonb;
  cell jsonb;
  width integer;
  stmt jsonb;
  st_ids text[] := ARRAY[]::text[];
  st_nums integer[] := ARRAY[]::integer[];
  true_ids text[] := ARRAY[]::text[];
  declared text[];
  parsed integer[];
  expected text[];
  sigs text[] := ARRAY[]::text[];
  sig text;
  n_st integer;
BEGIN
  IF blocks IS NULL OR jsonb_typeof(blocks) IS DISTINCT FROM 'object' THEN RETURN false; END IF;
  IF (blocks -> 'version') IS DISTINCT FROM '3'::jsonb THEN RETURN false; END IF;
  IF jsonb_typeof(options) IS DISTINCT FROM 'array' THEN RETURN false; END IF;

  SELECT coalesce(array_agg(e ->> 'id'), ARRAY[]::text[]) INTO opt_ids FROM jsonb_array_elements(options) e;
  IF array_length(opt_ids, 1) IS NULL
     OR (SELECT count(DISTINCT x) FROM unnest(opt_ids) x) <> array_length(opt_ids, 1)
     OR NOT coalesce(correct_option_id = ANY (opt_ids), false) THEN
    RETURN false;
  END IF;
  non_key := array_remove(opt_ids, correct_option_id);

  -- T1–T5, T7–T9 na każdym stringu
  FOR s IN SELECT jsonb_array_elements_text(jsonb_path_query_array(blocks, 'strict $.** ? (@.type() == "string")')) LOOP
    IF public.ufo3_text_issue(s) IS NOT NULL THEN RETURN false; END IF;
  END LOOP;

  -- takeaway (obowiązkowe, ≤ 200, bez bolda i list) — C02, C03, C08
  IF jsonb_typeof(blocks -> 'takeaway') IS DISTINCT FROM 'string' THEN RETURN false; END IF;
  raw := blocks ->> 'takeaway';
  IF btrim(raw) = '' OR char_length(raw) > 200 OR position('**' IN raw) > 0
     OR raw ~ ('(^|' || chr(10) || ')\s*[-*]\s') THEN
    RETURN false;
  END IF;

  -- trap (opcjonalne, ≤ 350)
  IF blocks ? 'trap' THEN
    IF jsonb_typeof(blocks -> 'trap') IS DISTINCT FROM 'string' THEN RETURN false; END IF;
    raw := blocks ->> 'trap';
    IF btrim(raw) = '' OR char_length(raw) > 350 THEN RETURN false; END IF;
  END IF;

  -- contrast (opcjonalne, 2–5 wierszy × 2–3 kolumny, równa szerokość, komórka ≤ 80)
  IF blocks ? 'contrast' THEN
    IF jsonb_typeof(blocks -> 'contrast') IS DISTINCT FROM 'array' THEN RETURN false; END IF;
    IF jsonb_array_length(blocks -> 'contrast') NOT BETWEEN 2 AND 5 THEN RETURN false; END IF;
    width := NULL;
    FOR row_ IN SELECT value FROM jsonb_array_elements(blocks -> 'contrast') LOOP
      IF jsonb_typeof(row_) IS DISTINCT FROM 'array' THEN RETURN false; END IF;
      IF jsonb_array_length(row_) NOT BETWEEN 2 AND 3 THEN RETURN false; END IF;
      IF width IS NULL THEN width := jsonb_array_length(row_);
      ELSIF width <> jsonb_array_length(row_) THEN RETURN false; END IF;
      FOR cell IN SELECT value FROM jsonb_array_elements(row_) LOOP
        IF jsonb_typeof(cell) IS DISTINCT FROM 'string' THEN RETURN false; END IF;
        raw := cell #>> '{}';
        IF btrim(raw) = '' OR char_length(raw) > 80 THEN RETURN false; END IF;
      END LOOP;
    END LOOP;
  END IF;

  qtype := blocks ->> 'questionType';

  IF qtype = 'single_best_answer' THEN
    FOR key IN SELECT jsonb_object_keys(blocks) LOOP
      IF NOT key = ANY (ARRAY['version','questionType','takeaway','correctReason','distractors','pivot','trap','contrast']) THEN
        RETURN false;
      END IF;
    END LOOP;
    IF jsonb_typeof(blocks -> 'correctReason') IS DISTINCT FROM 'string' THEN RETURN false; END IF;
    raw := blocks ->> 'correctReason';
    IF btrim(raw) = '' OR char_length(raw) > 900 THEN RETURN false; END IF;

    -- distractors: dokładnie wszystkie opcje poza kluczem, ≤ 350, bez trybu rozkazującego (T6)
    IF jsonb_typeof(blocks -> 'distractors') IS DISTINCT FROM 'object' THEN RETURN false; END IF;
    IF (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'distractors') k)
       IS DISTINCT FROM (SELECT array_agg(k ORDER BY k) FROM unnest(non_key) k) THEN
      RETURN false;
    END IF;
    FOR key IN SELECT jsonb_object_keys(blocks -> 'distractors') LOOP
      IF jsonb_typeof((blocks -> 'distractors') -> key) IS DISTINCT FROM 'string' THEN RETURN false; END IF;
      raw := (blocks -> 'distractors') ->> key;
      IF btrim(raw) = '' OR char_length(raw) > 350
         OR raw ~* '^\s*(usuń|dodaj|zaznacz|wybierz|pamiętaj|należy pamiętać)\M' THEN
        RETURN false;
      END IF;
    END LOOP;

    -- pivot {option, criterion}
    IF jsonb_typeof(blocks -> 'pivot') IS DISTINCT FROM 'object' THEN RETURN false; END IF;
    IF (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'pivot') k) IS DISTINCT FROM ARRAY['criterion','option']
       OR jsonb_typeof(blocks #> '{pivot,option}') IS DISTINCT FROM 'string'
       OR NOT ((blocks #>> '{pivot,option}') = ANY (non_key))
       OR jsonb_typeof(blocks #> '{pivot,criterion}') IS DISTINCT FROM 'string'
       OR btrim(blocks #>> '{pivot,criterion}') = ''
       OR char_length(blocks #>> '{pivot,criterion}') > 120 THEN
      RETURN false;
    END IF;
    RETURN true;

  ELSIF qtype = 'statement_set' THEN
    FOR key IN SELECT jsonb_object_keys(blocks) LOOP
      IF NOT key = ANY (ARRAY['version','questionType','takeaway','correctReason','statements','optionStatements','pivot','trap','contrast']) THEN
        RETURN false;
      END IF;
    END LOOP;
    IF blocks ? 'correctReason' THEN
      IF jsonb_typeof(blocks -> 'correctReason') IS DISTINCT FROM 'string' THEN RETURN false; END IF;
      raw := blocks ->> 'correctReason';
      IF btrim(raw) = '' OR char_length(raw) > 300 THEN RETURN false; END IF;
    END IF;

    IF jsonb_typeof(blocks -> 'statements') IS DISTINCT FROM 'array' THEN RETURN false; END IF;
    n_st := jsonb_array_length(blocks -> 'statements');
    IF n_st NOT BETWEEN 2 AND 12 THEN RETURN false; END IF;

    FOR stmt IN SELECT value FROM jsonb_array_elements(blocks -> 'statements') LOOP
      IF jsonb_typeof(stmt) IS DISTINCT FROM 'object' THEN RETURN false; END IF;
      FOR key IN SELECT jsonb_object_keys(stmt) LOOP
        IF NOT key = ANY (ARRAY['id','number','label','text','isTrue','rationale','correction']) THEN RETURN false; END IF;
      END LOOP;
      IF jsonb_typeof(stmt -> 'id') IS DISTINCT FROM 'string' OR (stmt ->> 'id') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,39}$'
         OR (stmt ->> 'id') = ANY (st_ids) THEN
        RETURN false;
      END IF;
      st_ids := st_ids || (stmt ->> 'id');
      IF jsonb_typeof(stmt -> 'number') IS DISTINCT FROM 'number' OR (stmt ->> 'number') !~ '^\d+$' THEN RETURN false; END IF;
      st_nums := st_nums || (stmt ->> 'number')::integer;
      IF jsonb_typeof(stmt -> 'label') IS DISTINCT FROM 'string' OR btrim(stmt ->> 'label') = '' OR char_length(stmt ->> 'label') > 60
         OR jsonb_typeof(stmt -> 'text') IS DISTINCT FROM 'string' OR btrim(stmt ->> 'text') = '' OR char_length(stmt ->> 'text') > 200
         OR jsonb_typeof(stmt -> 'rationale') IS DISTINCT FROM 'string' OR btrim(stmt ->> 'rationale') = '' OR char_length(stmt ->> 'rationale') > 350
         OR jsonb_typeof(stmt -> 'isTrue') IS DISTINCT FROM 'boolean' THEN
        RETURN false;
      END IF;
      IF (stmt -> 'isTrue') = 'true'::jsonb THEN
        IF stmt ? 'correction' THEN RETURN false; END IF;
        true_ids := true_ids || (stmt ->> 'id');
      ELSE
        IF jsonb_typeof(stmt -> 'correction') IS DISTINCT FROM 'string' OR btrim(stmt ->> 'correction') = ''
           OR char_length(stmt ->> 'correction') > 200 THEN
          RETURN false;
        END IF;
      END IF;
    END LOOP;

    -- numery ciągłe od 1
    IF (SELECT array_agg(x ORDER BY x) FROM unnest(st_nums) x) IS DISTINCT FROM ARRAY(SELECT generate_series(1, n_st)) THEN
      RETURN false;
    END IF;

    -- optionStatements: klucze = opcje, zestaw = tekst opcji, zestawy unikalne, klucz = prawdziwe
    IF jsonb_typeof(blocks -> 'optionStatements') IS DISTINCT FROM 'object' THEN RETURN false; END IF;
    IF (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'optionStatements') k)
          IS DISTINCT FROM (SELECT array_agg(k ORDER BY k) FROM unnest(opt_ids) k) THEN
      RETURN false;
    END IF;
    FOR opt IN SELECT value FROM jsonb_array_elements(options) LOOP
      key := opt ->> 'id';
      IF jsonb_typeof((blocks -> 'optionStatements') -> key) IS DISTINCT FROM 'array' THEN RETURN false; END IF;
      IF jsonb_array_length((blocks -> 'optionStatements') -> key) < 1
         OR EXISTS (SELECT 1 FROM jsonb_array_elements((blocks -> 'optionStatements') -> key) v WHERE jsonb_typeof(v) IS DISTINCT FROM 'string') THEN
        RETURN false;
      END IF;
      SELECT array_agg(v ORDER BY v) INTO declared FROM jsonb_array_elements_text((blocks -> 'optionStatements') -> key) v;
      parsed := public.ufo3_parse_option_set(opt ->> 'text', n_st);
      IF parsed IS NULL OR EXISTS (SELECT 1 FROM unnest(parsed) x WHERE x > n_st) THEN RETURN false; END IF;
      SELECT array_agg(st ->> 'id' ORDER BY st ->> 'id') INTO expected
      FROM jsonb_array_elements(blocks -> 'statements') st
      WHERE (st ->> 'number')::integer = ANY (parsed);
      IF declared IS DISTINCT FROM expected THEN RETURN false; END IF;
      sig := array_to_string(declared, ',');
      IF sig = ANY (sigs) THEN RETURN false; END IF;
      sigs := sigs || sig;
    END LOOP;
    SELECT array_agg(v ORDER BY v) INTO declared
    FROM jsonb_array_elements_text((blocks -> 'optionStatements') -> correct_option_id) v;
    IF declared IS DISTINCT FROM (SELECT array_agg(x ORDER BY x) FROM unnest(true_ids) x) THEN
      RETURN false;
    END IF;

    -- pivot {statement, criterion}
    IF jsonb_typeof(blocks -> 'pivot') IS DISTINCT FROM 'object' THEN RETURN false; END IF;
    IF (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'pivot') k) IS DISTINCT FROM ARRAY['criterion','statement']
       OR jsonb_typeof(blocks #> '{pivot,statement}') IS DISTINCT FROM 'string'
       OR NOT ((blocks #>> '{pivot,statement}') = ANY (st_ids))
       OR jsonb_typeof(blocks #> '{pivot,criterion}') IS DISTINCT FROM 'string'
       OR btrim(blocks #>> '{pivot,criterion}') = ''
       OR char_length(blocks #>> '{pivot,criterion}') > 120 THEN
      RETURN false;
    END IF;
    RETURN true;
  END IF;

  RETURN false;
END;
$fn$;

-- 2d. Render v3 (standard 5.5) ---------------------------------------------------
CREATE OR REPLACE FUNCTION public.render_explanation_blocks_v3(blocks jsonb, options jsonb, correct_option_id text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  sections text[] := ARRAY[]::text[];
  qtype text := blocks ->> 'questionType';
  verdict text;
  opt jsonb;
  opt_id text;
  opt_text text;
  stmt jsonb;
  lines text[] := ARRAY[]::text[];
  rest text[] := ARRAY[]::text[];
  pivot_line text;
  inc text[];
  miss text[];
  summary text;
  cells text[];
  tbl text[] := ARRAY[]::text[];
  row_ jsonb;
  ridx integer := 0;
  result text;
BEGIN
  IF blocks IS NULL OR jsonb_typeof(blocks) <> 'object' THEN RETURN ''; END IF;

  SELECT nullif(btrim(e ->> 'text'), '') INTO verdict
  FROM jsonb_array_elements(options) e WHERE e ->> 'id' = correct_option_id LIMIT 1;
  IF verdict IS NOT NULL THEN
    sections := sections || ('**Poprawna odpowiedź:** ' || verdict);
  END IF;

  IF nullif(btrim(coalesce(blocks ->> 'takeaway', '')), '') IS NOT NULL THEN
    sections := sections || ('**Zasada:** ' || btrim(blocks ->> 'takeaway'));
  END IF;

  IF nullif(btrim(coalesce(blocks ->> 'correctReason', '')), '') IS NOT NULL THEN
    sections := sections || btrim(blocks ->> 'correctReason');
  END IF;

  IF qtype = 'statement_set' THEN
    FOR stmt IN
      SELECT value FROM jsonb_array_elements(blocks -> 'statements') ORDER BY (value ->> 'number')::integer
    LOOP
      lines := lines || (
        '**' || (stmt ->> 'number') || ') ' || btrim(stmt ->> 'label') || ' — '
        || CASE WHEN (stmt -> 'isTrue') = 'true'::jsonb THEN 'prawda' ELSE 'fałsz' END || '.** '
        || btrim(stmt ->> 'rationale')
        || CASE WHEN nullif(btrim(coalesce(stmt ->> 'correction', '')), '') IS NOT NULL
                THEN ' ' || btrim(stmt ->> 'correction') ELSE '' END
      );
    END LOOP;
    IF coalesce(array_length(lines, 1), 0) > 0 THEN
      sections := sections || array_to_string(lines, chr(10) || chr(10));
    END IF;
  END IF;

  IF nullif(btrim(coalesce(blocks ->> 'trap', '')), '') IS NOT NULL THEN
    sections := sections || ('> **Co łatwo pomylić:** ' || btrim(blocks ->> 'trap'));
  END IF;

  IF jsonb_typeof(blocks -> 'contrast') = 'array' THEN
    FOR row_ IN SELECT e.value FROM jsonb_array_elements(blocks -> 'contrast') WITH ORDINALITY e(value, ord) ORDER BY e.ord LOOP
      SELECT array_agg(btrim(c.value #>> '{}') ORDER BY c.ord) INTO cells
      FROM jsonb_array_elements(row_) WITH ORDINALITY c(value, ord);
      ridx := ridx + 1;
      tbl := tbl || ('| ' || array_to_string(cells, ' | ') || ' |');
      IF ridx = 1 THEN
        tbl := tbl || ('| ' || array_to_string(array_fill('---'::text, ARRAY[array_length(cells, 1)]), ' | ') || ' |');
      END IF;
    END LOOP;
    IF coalesce(array_length(tbl, 1), 0) > 0 THEN
      sections := sections || array_to_string(tbl, chr(10));
    END IF;
  END IF;

  -- Pozostałe odpowiedzi: pivot pierwszy, dalej kolejność opcji
  FOR opt IN SELECT e.value FROM jsonb_array_elements(options) WITH ORDINALITY e(value, ord) ORDER BY e.ord LOOP
    opt_id := opt ->> 'id';
    IF opt_id IS NULL OR opt_id = correct_option_id THEN CONTINUE; END IF;
    opt_text := btrim(coalesce(opt ->> 'text', ''));
    IF qtype = 'statement_set' THEN
      SELECT array_agg((st ->> 'number') || ') ' || btrim(st ->> 'label') ORDER BY (st ->> 'number')::integer) INTO inc
      FROM jsonb_array_elements(blocks -> 'statements') st
      WHERE (st -> 'isTrue') <> 'true'::jsonb
        AND (st ->> 'id') IN (SELECT jsonb_array_elements_text((blocks -> 'optionStatements') -> opt_id));
      SELECT array_agg((st ->> 'number') || ') ' || btrim(st ->> 'label') ORDER BY (st ->> 'number')::integer) INTO miss
      FROM jsonb_array_elements(blocks -> 'statements') st
      WHERE (st -> 'isTrue') = 'true'::jsonb
        AND (st ->> 'id') NOT IN (SELECT jsonb_array_elements_text((blocks -> 'optionStatements') -> opt_id));
      summary := btrim(
        coalesce('Zawiera fałsz: ' || array_to_string(inc, '; ') || '. ', '')
        || coalesce('Pomija: ' || array_to_string(miss, '; ') || '.', '')
      );
    ELSE
      summary := nullif(btrim(coalesce((blocks -> 'distractors') ->> opt_id, '')), '');
    END IF;
    IF summary IS NULL OR summary = '' THEN CONTINUE; END IF;
    IF opt_id = (blocks #>> '{pivot,option}') THEN
      pivot_line := '- *' || opt_text || '* — ' || summary;
    ELSE
      rest := rest || ('- *' || opt_text || '* — ' || summary);
    END IF;
  END LOOP;
  IF pivot_line IS NOT NULL THEN rest := pivot_line || rest; END IF;
  IF coalesce(array_length(rest, 1), 0) > 0 THEN
    sections := sections || ('**Pozostałe odpowiedzi**' || chr(10) || chr(10) || array_to_string(rest, chr(10)));
  END IF;

  IF coalesce(array_length(sections, 1), 0) = 0 THEN RETURN ''; END IF;
  result := array_to_string(sections, chr(10) || chr(10));
  result := array_to_string(ARRAY(SELECT rtrim(l) FROM unnest(string_to_array(result, chr(10))) l), chr(10));
  RETURN rtrim(result, chr(10));
END;
$fn$;

-- 3. Dyspozytory (ten sam OID → constraint i triggery bez zmian) ----------------
CREATE OR REPLACE FUNCTION public.explanation_blocks_valid(blocks jsonb, options jsonb, correct_option_id text)
RETURNS boolean
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
BEGIN
  IF jsonb_typeof(blocks) = 'object' AND (blocks -> 'version') = '3'::jsonb THEN
    RETURN public.explanation_blocks_valid_v3(blocks, options, correct_option_id);
  END IF;
  RETURN public.explanation_blocks_valid_v2(blocks, options, correct_option_id);
END;
$fn$;

CREATE OR REPLACE FUNCTION public.render_explanation_blocks(blocks jsonb, options jsonb, correct_option_id text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
BEGIN
  IF jsonb_typeof(blocks) = 'object' AND (blocks -> 'version') = '3'::jsonb THEN
    RETURN public.render_explanation_blocks_v3(blocks, options, correct_option_id);
  END IF;
  RETURN public.render_explanation_blocks_v2(blocks, options, correct_option_id);
END;
$fn$;

-- Uprawnienia: celowo bez REVOKE. Dyspozytor działa z prawami wywołującego
-- (constraint odpala się w roli, która zapisuje questions), więc odebranie EXECUTE
-- na _v2/_v3 wywróciłoby zapisy z panelu admina. Funkcje są czyste (IMMUTABLE, bez dostępu do tabel).

-- Down (ręcznie, w razie potrzeby):
-- BEGIN;
-- DO $d$ DECLARE d text; BEGIN
--   d := pg_get_functiondef('public.explanation_blocks_valid_v2(jsonb,jsonb,text)'::regprocedure);
--   d := replace(replace(d, '''statements'') > 12 THEN', '''statements'') > 8 THEN'),
--                'FUNCTION public.explanation_blocks_valid_v2(', 'FUNCTION public.explanation_blocks_valid(');
--   EXECUTE d;
--   d := pg_get_functiondef('public.render_explanation_blocks_v2(jsonb,jsonb,text)'::regprocedure);
--   d := replace(d, 'FUNCTION public.render_explanation_blocks_v2(', 'FUNCTION public.render_explanation_blocks(');
--   EXECUTE d;
-- END $d$;
-- DROP FUNCTION public.explanation_blocks_valid_v3(jsonb,jsonb,text), public.render_explanation_blocks_v3(jsonb,jsonb,text),
--   public.explanation_blocks_valid_v2(jsonb,jsonb,text), public.render_explanation_blocks_v2(jsonb,jsonb,text),
--   public.ufo3_text_issue(text), public.ufo3_parse_option_set(text,integer);
-- COMMIT;
