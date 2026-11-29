-- 2026-09-08 — dwa uzupełnienia po pierwszym odczycie distractor_stats_90d. Dla Cursora do PR #24
-- (migracja), nie do ręcznego odpalania: zmienia definicję widoku i dodaje trigger.

-- 1) Poprawność względem OBECNEGO klucza, nie zapisanego is_correct.
--    Powód: klucze zmieniają się (HIST-05-025 a→b 9.07; ana-oun-079 22.08; ana-mie-025 4.09 itd.),
--    a widok mieszał odpowiedzi ocenione starym i nowym kluczem. Zmiana tylko w CTE `windowed`:
--
--    WITH windowed AS MATERIALIZED (
--      SELECT ss.user_id, sa.question_id, sa.selected_option_id,
--             (sa.selected_option_id = q.correct_option_id) AS is_correct,   -- ← zamiast sa.is_correct
--             sa.answered_at
--      FROM public.session_answers sa
--      JOIN public.study_sessions ss ON ss.id = sa.session_id
--      JOIN public.questions q ON q.id = sa.question_id
--      WHERE sa.answered_at >= now() - interval '90 days'
--        AND sa.selected_option_id IS NOT NULL
--    ), ...
--    Reszta definicji bez zmian (distractor_stats_90d_fix.sql). Koszt: +1 hash join z questions (18 856 wierszy).

-- 2) Historia zmian klucza — od dziś, bo wstecz nie ma z czego jej odtworzyć poza session_answers.
CREATE TABLE IF NOT EXISTS public.question_key_history (
  id            bigserial PRIMARY KEY,
  question_id   text NOT NULL,
  old_key       text,
  new_key       text,
  changed_at    timestamptz NOT NULL DEFAULT now(),
  changed_by    text,            -- auth.uid() jeśli zmiana z aplikacji, NULL z SQL Editora / migracji
  reason        text             -- opcjonalnie: id zgłoszenia błędu, nazwa batcha poprawek
);
CREATE INDEX IF NOT EXISTS question_key_history_qid ON public.question_key_history (question_id, changed_at DESC);

CREATE OR REPLACE FUNCTION public.log_question_key_change()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.correct_option_id IS DISTINCT FROM OLD.correct_option_id THEN
    INSERT INTO public.question_key_history (question_id, old_key, new_key, changed_by)
    VALUES (OLD.id, OLD.correct_option_id, NEW.correct_option_id, nullif(current_setting('request.jwt.claim.sub', true), ''));
  END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_question_key_change ON public.questions;
CREATE TRIGGER trg_question_key_change
  AFTER UPDATE OF correct_option_id ON public.questions
  FOR EACH ROW EXECUTE FUNCTION public.log_question_key_change();

-- 3) Rekonstrukcja zmian z ostatnich 90 dni z odpowiedzi studentów (jednorazowo, do przeglądu, nie do tabeli):
--    opcje, które w oknie były ocenione i jako poprawne, i jako błędne (≥5 razy każda).
SELECT sa.question_id, sa.selected_option_id AS opcja, q.correct_option_id AS klucz_teraz,
       count(*) FILTER (WHERE sa.is_correct) AS n_zaliczone,
       count(*) FILTER (WHERE NOT sa.is_correct) AS n_odrzucone,
       max(sa.answered_at) FILTER (WHERE sa.is_correct)::date AS ostatnio_zaliczone,
       min(sa.answered_at) FILTER (WHERE NOT sa.is_correct)::date AS pierwszy_raz_odrzucone
FROM public.session_answers sa JOIN public.questions q ON q.id = sa.question_id
WHERE sa.answered_at > now() - interval '90 days' AND sa.selected_option_id IS NOT NULL
GROUP BY 1, 2, 3
HAVING count(*) FILTER (WHERE sa.is_correct) >= 5 AND count(*) FILTER (WHERE NOT sa.is_correct) >= 5
ORDER BY greatest(max(sa.answered_at) FILTER (WHERE sa.is_correct), min(sa.answered_at) FILTER (WHERE NOT sa.is_correct)) DESC;
