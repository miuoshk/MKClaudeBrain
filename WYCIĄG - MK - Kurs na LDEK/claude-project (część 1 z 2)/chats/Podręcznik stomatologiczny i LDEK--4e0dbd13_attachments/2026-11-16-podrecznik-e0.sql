-- Podręcznik, etap 0: naprawy przed wpięciem modułu.
-- 1) record_concept_attempt liczy tylko aktywne powiązania pytanie–pojęcie (is_active).
-- 2) Powiązania pytań z hasłami (concepts.source = 'entry') przechodzą z 'primary' na 'transfer'.
--    Hasło nie zawyża wtedy opanowania pojedynczego pytania (REKONESANS A.3).
-- Nie kasuje żadnych wierszy. Plik down przywraca stan.
-- Najpierw staging, potem produkcja. Tabela questions nie jest dotykana.

BEGIN;

CREATE OR REPLACE FUNCTION public.record_concept_attempt(
  p_user_id uuid,
  p_answer_id uuid,
  p_question_id text,
  p_is_correct boolean,
  p_retrievability real,
  p_is_leech boolean,
  p_attempted_at timestamp with time zone
)
RETURNS TABLE(concept_id uuid, mastery_score real, next_transfer_due timestamp with time zone)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF NOT public.is_service_role()
  THEN
    RAISE EXCEPTION 'Forbidden';
  END IF;
  IF NOT EXISTS (
    SELECT 1
    FROM public.session_answers answer
    JOIN public.study_sessions session ON session.id = answer.session_id
    WHERE answer.id = p_answer_id
      AND answer.question_id = p_question_id
      AND session.user_id = p_user_id
  ) THEN
    RAISE EXCEPTION 'Answer does not belong to user and question';
  END IF;

  RETURN QUERY
  WITH inserted_attempts AS (
    INSERT INTO public.user_concept_attempts (
      answer_id, user_id, concept_id, is_correct, retrievability, is_leech, attempted_at
    )
    SELECT
      p_answer_id,
      p_user_id,
      qc.concept_id,
      p_is_correct,
      LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0)))::real,
      p_is_leech,
      p_attempted_at
    FROM public.question_concepts qc
    WHERE qc.question_id = p_question_id
      AND qc.is_active                      -- ZMIANA: wyłączone powiązania nie liczą się do opanowania
    ON CONFLICT ON CONSTRAINT user_concept_attempts_pkey DO NOTHING
    RETURNING user_concept_attempts.concept_id
  ),
  updated_states AS (
    INSERT INTO public.user_concept_state AS state (
      user_id, concept_id, exposures, correct_answers, mastery_score,
      avg_retrievability, leech_count, last_seen_at, next_transfer_due, updated_at
    )
    SELECT
      p_user_id,
      attempt.concept_id,
      1,
      CASE WHEN p_is_correct THEN 1 ELSE 0 END,
      (
        (CASE WHEN p_is_correct THEN 0.7 ELSE 0.15 END) * 0.7
        + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.3
      )::real,
      LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0)))::real,
      CASE WHEN p_is_leech THEN 1 ELSE 0 END,
      p_attempted_at,
      CASE
        WHEN NOT p_is_correct OR p_is_leech
          THEN p_attempted_at + interval '10 minutes'
        ELSE p_attempted_at + interval '7 days'
      END,
      p_attempted_at
    FROM inserted_attempts attempt
    ON CONFLICT ON CONSTRAINT user_concept_state_pkey DO UPDATE
    SET
      exposures = state.exposures + 1,
      correct_answers = state.correct_answers
        + CASE WHEN p_is_correct THEN 1 ELSE 0 END,
      mastery_score = LEAST(
        1,
        GREATEST(
          0,
          state.mastery_score * 0.8
            + (
                (CASE WHEN p_is_correct THEN 0.7 ELSE 0.15 END) * 0.7
                + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.3
              ) * 0.2
        )
      )::real,
      avg_retrievability = (
        state.avg_retrievability * 0.8
        + LEAST(1, GREATEST(0, COALESCE(p_retrievability, 0))) * 0.2
      )::real,
      leech_count = state.leech_count + CASE WHEN p_is_leech THEN 1 ELSE 0 END,
      last_seen_at = p_attempted_at,
      next_transfer_due = CASE
        WHEN NOT p_is_correct OR p_is_leech
          THEN p_attempted_at + interval '10 minutes'
        ELSE p_attempted_at + interval '7 days'
      END,
      updated_at = p_attempted_at
    RETURNING state.concept_id, state.mastery_score, state.next_transfer_due
  )
  SELECT
    updated_states.concept_id,
    updated_states.mastery_score,
    updated_states.next_transfer_due
  FROM updated_states;
END;
$function$;

-- 2) Hasła jako transfer. Zapamiętujemy, które wiersze zmieniamy, żeby down przywrócił dokładnie je.
CREATE TABLE IF NOT EXISTS public._podrecznik_e0_primary_backup (
  question_id text NOT NULL,
  concept_id uuid NOT NULL,
  PRIMARY KEY (question_id, concept_id)
);
REVOKE ALL ON TABLE public._podrecznik_e0_primary_backup FROM PUBLIC, anon, authenticated;

INSERT INTO public._podrecznik_e0_primary_backup (question_id, concept_id)
SELECT qc.question_id, qc.concept_id
FROM public.question_concepts qc
JOIN public.concepts c ON c.id = qc.concept_id
WHERE c.source = 'entry'
  AND qc.relation = 'primary'
ON CONFLICT DO NOTHING;

UPDATE public.question_concepts qc
SET relation = 'transfer'
FROM public.concepts c
WHERE c.id = qc.concept_id
  AND c.source = 'entry'
  AND qc.relation = 'primary';

COMMIT;

-- Kontrola po wdrożeniu (oczekiwane: 0 wierszy primary dla haseł):
-- SELECT qc.relation, count(*) FROM question_concepts qc JOIN concepts c ON c.id = qc.concept_id
-- WHERE c.source = 'entry' GROUP BY 1;
