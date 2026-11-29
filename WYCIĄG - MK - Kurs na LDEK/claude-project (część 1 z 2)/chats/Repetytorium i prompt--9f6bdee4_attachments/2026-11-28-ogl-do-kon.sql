-- Anatomia: likwidacja tematu ANA-OGL, 15 pytań → ANA-KON (decyzja Miłosza 28.11.2026)
-- Jedna transakcja. Strażniki liczb przed i po; przy rozjeździe wyjątek i nic się nie zmienia.
-- Kopie: private._ogl_backup_20261128_* (topic, questions, concepts, question_concepts, learning_events ids).
DO $body$
DECLARE
  n_q int; n_qi int; n_ev int; n_c int; n_s int; n_m int; n_other int; kon_concept uuid; ogl_concept uuid;
BEGIN
  -- 1. Stan wyjściowy
  SELECT count(*) FILTER (WHERE is_active), count(*) FILTER (WHERE NOT is_active) INTO n_q, n_qi FROM questions WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_ev FROM learning_events WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_c FROM concepts WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_s FROM study_sessions WHERE topic_id = 'ANA-OGL';
  SELECT count(*) INTO n_m FROM topic_mastery_cache WHERE topic_id = 'ANA-OGL';
  SELECT (SELECT count(*) FROM flashcards WHERE topic_id='ANA-OGL') + (SELECT count(*) FROM notes WHERE topic_id='ANA-OGL')
       + (SELECT count(*) FROM study_blocks WHERE topic_id='ANA-OGL')
       + (SELECT count(*) FROM kolos_scopes WHERE 'ANA-OGL' = ANY(topic_ids)) INTO n_other;
  IF (n_q, n_qi, n_ev, n_c, n_s, n_m, n_other) <> (15, 0, 3320, 13, 0, 0, 0) THEN
    RAISE EXCEPTION 'Stan inny niż w planie: q=% qi=% ev=% c=% s=% m=% inne=%', n_q, n_qi, n_ev, n_c, n_s, n_m, n_other;
  END IF;
  SELECT id INTO kon_concept FROM concepts WHERE subject_id = 'anatomia' AND slug = 'topic:ANA-KON';
  SELECT id INTO ogl_concept FROM concepts WHERE subject_id = 'anatomia' AND slug = 'topic:ANA-OGL';
  IF kon_concept IS NULL OR ogl_concept IS NULL THEN RAISE EXCEPTION 'Brak pojęcia tematu'; END IF;

  -- 2. Kopie
  CREATE TABLE private._ogl_backup_20261128_topic AS SELECT * FROM topics WHERE id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_questions AS SELECT id, topic_id FROM questions WHERE topic_id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_concepts AS SELECT * FROM concepts WHERE topic_id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_qc AS SELECT qc.* FROM question_concepts qc JOIN concepts c ON c.id = qc.concept_id WHERE c.topic_id = 'ANA-OGL';
  CREATE TABLE private._ogl_backup_20261128_events AS SELECT id FROM learning_events WHERE topic_id = 'ANA-OGL';

  -- 3. Pytania → ANA-KON (+ log)
  UPDATE questions SET topic_id = 'ANA-KON' WHERE topic_id = 'ANA-OGL';
  INSERT INTO question_edits (question_id, editor_id, editor_role, report_id, changes)
  SELECT id, NULL, 'batch', NULL, jsonb_build_object('source', 'ana-ogl-do-kon-2026-11-28',
         'topic', jsonb_build_object('from', 'ANA-OGL', 'to', 'ANA-KON'))
  FROM private._ogl_backup_20261128_questions;

  -- 4. Historia nauki zostaje przy pytaniach (bez NULL-i)
  UPDATE learning_events SET topic_id = 'ANA-KON' WHERE topic_id = 'ANA-OGL';

  -- 5. Pojęcia: 12 podtematów → ANA-KON, powiązania „topic” → pojęcie ANA-KON, węzeł OGL wyłączony
  UPDATE concepts SET topic_id = 'ANA-KON', parent_id = kon_concept, updated_at = now()
   WHERE topic_id = 'ANA-OGL' AND id <> ogl_concept;
  UPDATE question_concepts SET concept_id = kon_concept WHERE concept_id = ogl_concept;
  UPDATE concepts SET topic_id = 'ANA-KON', is_active = false, updated_at = now() WHERE id = ogl_concept;

  -- 6. Temat: usunięcie wiersza (nic już na niego nie wskazuje) + liczniki i kolejność
  DELETE FROM topics WHERE id = 'ANA-OGL';
  UPDATE topics SET question_count = (SELECT count(*) FROM questions q WHERE q.topic_id = 'ANA-KON' AND q.is_active)
   WHERE id = 'ANA-KON';
  UPDATE topics SET display_order = display_order - 1 WHERE subject_id = 'anatomia' AND display_order > 1;

  -- 7. Stan po
  IF (SELECT question_count FROM topics WHERE id = 'ANA-KON') <> 120 THEN RAISE EXCEPTION 'KON ≠ 120'; END IF;
  IF (SELECT count(*) FROM topics WHERE subject_id = 'anatomia') <> 16 THEN RAISE EXCEPTION 'tematów ≠ 16'; END IF;
  IF (SELECT count(*) FROM questions q JOIN topics t ON t.id = q.topic_id WHERE t.subject_id = 'anatomia' AND q.is_active) <> 1451
    THEN RAISE EXCEPTION 'aktywnych ≠ 1451'; END IF;
  IF (SELECT count(*) FROM learning_events WHERE topic_id = 'ANA-KON' AND id IN (SELECT id FROM private._ogl_backup_20261128_events)) <> 3320
    THEN RAISE EXCEPTION 'zdarzenia'; END IF;
END
$body$;
