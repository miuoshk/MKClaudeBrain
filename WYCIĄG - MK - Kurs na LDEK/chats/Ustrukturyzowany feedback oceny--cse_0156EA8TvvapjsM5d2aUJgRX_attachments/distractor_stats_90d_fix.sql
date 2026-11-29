-- distractor_stats_90d — poprawka definicji (2026-09-08)
-- Powód: wersja z PR #24 robi LEFT JOIN windowed i LEFT JOIN first_attempts na (question_id, option_id)
-- bez wcześniejszej agregacji → iloczyn kartezjański per opcja (ana-jam-006/a: 563 × 74 = 41 662 wierszy
-- zamiast 563). Skutki: (1) refresh nie kończy się w timeoucie, (2) n_selected i n_first_attempt
-- byłyby pomnożone przez siebie. Poniżej agregacja PRZED złączeniem; na prodzie: 13,3 s, 44 939 wierszy.
-- Uruchom w SQL Editorze w całości (albo Cursor wkłada 1:1 do migracji w PR #24).

DROP MATERIALIZED VIEW IF EXISTS public.distractor_stats_90d;

CREATE MATERIALIZED VIEW public.distractor_stats_90d AS
WITH windowed AS MATERIALIZED (
  SELECT ss.user_id, sa.question_id, sa.selected_option_id, sa.is_correct, sa.answered_at
  FROM public.session_answers sa
  JOIN public.study_sessions ss ON ss.id = sa.session_id
  WHERE sa.answered_at >= now() - interval '90 days'
    AND sa.selected_option_id IS NOT NULL
), first_attempts AS MATERIALIZED (
  -- pierwsza odpowiedź danego użytkownika na dane pytanie w oknie 90 dni
  SELECT DISTINCT ON (user_id, question_id) user_id, question_id, selected_option_id, is_correct
  FROM windowed
  ORDER BY user_id, question_id, answered_at
), totals AS (
  SELECT question_id, count(*)::int AS n_total,
         count(*) FILTER (WHERE NOT is_correct)::int AS n_wrong
  FROM windowed GROUP BY 1
), first_totals AS (
  SELECT question_id, count(*)::int AS n_first_total,
         count(*) FILTER (WHERE NOT is_correct)::int AS n_first_wrong
  FROM first_attempts GROUP BY 1
), per_option AS (
  SELECT question_id, selected_option_id AS option_id, count(*)::int AS n_selected,
         count(*) FILTER (WHERE is_correct IS FALSE)::int AS n_selected_wrong
  FROM windowed GROUP BY 1, 2
), per_option_first AS (
  SELECT question_id, selected_option_id AS option_id, count(*)::int AS n_first_attempt,
         count(*) FILTER (WHERE is_correct IS FALSE)::int AS n_first_wrong_opt
  FROM first_attempts GROUP BY 1, 2
), options AS (
  SELECT q.id AS question_id, opt.option_id
  FROM public.questions q
  JOIN totals t ON t.question_id = q.id
  CROSS JOIN LATERAL (
    SELECT e.value->>'id' AS option_id
    FROM jsonb_array_elements(CASE WHEN jsonb_typeof(q.options) = 'array' THEN q.options ELSE '[]'::jsonb END) e
  ) opt
  WHERE opt.option_id IS NOT NULL AND opt.option_id <> ''
)
SELECT o.question_id,
       o.option_id,
       coalesce(po.n_selected, 0)                                                  AS n_selected,
       t.n_total,
       round(100.0 * coalesce(po.n_selected, 0)       / nullif(t.n_total, 0), 2)   AS pct_of_answers,
       round(100.0 * coalesce(po.n_selected_wrong, 0) / nullif(t.n_wrong, 0), 2)   AS pct_of_wrong,
       coalesce(pf.n_first_attempt, 0)                                             AS n_first_attempt,
       ft.n_first_total,
       round(100.0 * coalesce(pf.n_first_wrong_opt, 0) / nullif(ft.n_first_wrong, 0), 2) AS pct_of_wrong_first
FROM options o
JOIN totals t        ON t.question_id  = o.question_id
JOIN first_totals ft ON ft.question_id = o.question_id
LEFT JOIN per_option po       ON po.question_id = o.question_id AND po.option_id = o.option_id
LEFT JOIN per_option_first pf ON pf.question_id = o.question_id AND pf.option_id = o.option_id
WITH DATA;

CREATE UNIQUE INDEX distractor_stats_90d_pk ON public.distractor_stats_90d (question_id, option_id);

-- CONCURRENTLY: czytelnicy nie widzą pustego widoku w trakcie odświeżania (wymaga unikalnego indeksu — jest).
CREATE OR REPLACE FUNCTION public.refresh_distractor_stats_90d()
RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY public.distractor_stats_90d;
END $$;
REVOKE ALL ON FUNCTION public.refresh_distractor_stats_90d() FROM public;
GRANT EXECUTE ON FUNCTION public.refresh_distractor_stats_90d() TO service_role;
GRANT SELECT ON public.distractor_stats_90d TO service_role;

-- KONTROLA 1: sanity (n_selected nie może przekraczać n_total; suma n_selected per pytanie = n_total)
SELECT count(*) AS rows_total,
       count(*) FILTER (WHERE n_selected > n_total) AS n_selected_gt_total,       -- oczekiwane 0
       count(*) FILTER (WHERE n_first_attempt > n_selected) AS first_gt_all,      -- oczekiwane 0
       (SELECT count(*) FROM (SELECT question_id FROM public.distractor_stats_90d GROUP BY 1 HAVING sum(n_selected) <> max(n_total)) x) AS sum_mismatch -- oczekiwane 0
FROM public.distractor_stats_90d;

-- KONTROLA 2: 5 dystraktorów, gdzie powtórki po przeczytaniu wyjaśnienia najbardziej zniekształcają obraz
SELECT question_id, option_id, n_selected, n_first_attempt, pct_of_wrong, pct_of_wrong_first,
       round(pct_of_wrong - pct_of_wrong_first, 2) AS delta
FROM public.distractor_stats_90d
WHERE n_first_attempt >= 30 AND pct_of_wrong IS NOT NULL AND pct_of_wrong_first IS NOT NULL
ORDER BY abs(pct_of_wrong - pct_of_wrong_first) DESC
LIMIT 5;

-- OPCJONALNIE (po włączeniu pg_cron w Dashboard → Integrations): odświeżanie co noc, bez timeoutów edytora
-- SELECT cron.schedule('refresh-distractor-stats-90d', '20 3 * * *', $$SELECT public.refresh_distractor_stats_90d()$$);
