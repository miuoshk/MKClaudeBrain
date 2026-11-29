-- Admin → Nauka: wykres dzienny (pytania, sesje, osoby, minuty) z filtrami przedmiotu.
--
-- Źródło: analytics_daily_user (dzień Europe/Warsaw × osoba × przedmiot sesji), bez kadry,
-- jak w admin_analytics_learning. `p_subjects` = null → wszystkie przedmioty (także sesje bez przedmiotu).
-- Zwraca:
--   total:     dzień → suma dla wybranych przedmiotów; `users` to unikalne osoby w dniu
--   bySubject: dzień × przedmiot (do podziału na serie)

create or replace function public.admin_analytics_learning_daily(
  p_from date,
  p_to date,
  p_subjects text[] default null
)
returns jsonb
language plpgsql
volatile
set search_path = public
as $$
declare
  v_result jsonb;
begin
  perform analytics_ensure_fresh();
  with staff as (select id from profiles where role in ('admin', 'moderator')),
  d as (
    select a.day, a.user_id, a.subject_id, a.sessions, a.answers, a.correct, a.study_seconds
    from analytics_daily_user a
    where a.day between p_from and p_to
      and a.user_id not in (select id from staff)
      and (p_subjects is null or a.subject_id = any (p_subjects))
  ),
  total as (
    select day,
      sum(sessions)::int as sessions,
      sum(answers)::int as answers,
      sum(correct)::int as correct,
      round(sum(least(study_seconds, 86400)) / 60.0)::int as minutes,
      count(distinct user_id) filter (where sessions > 0 or answers > 0)::int as users
    from d group by day
  ),
  by_subject as (
    select day, subject_id,
      sum(sessions)::int as sessions,
      sum(answers)::int as answers,
      sum(correct)::int as correct,
      round(sum(least(study_seconds, 86400)) / 60.0)::int as minutes,
      count(distinct user_id) filter (where sessions > 0 or answers > 0)::int as users
    from d where subject_id <> '' group by day, subject_id
  )
  select jsonb_build_object(
    'total', coalesce((select jsonb_agg(jsonb_build_object(
      'day', day, 'sessions', sessions, 'answers', answers, 'correct', correct,
      'minutes', minutes, 'users', users) order by day) from total), '[]'::jsonb),
    'bySubject', coalesce((select jsonb_agg(jsonb_build_object(
      'day', day, 'subjectId', subject_id, 'sessions', sessions, 'answers', answers,
      'correct', correct, 'minutes', minutes, 'users', users) order by day, subject_id) from by_subject), '[]'::jsonb)
  ) into v_result;
  return v_result;
end;
$$;

revoke all on function public.admin_analytics_learning_daily(date, date, text[]) from public, anon, authenticated;
grant execute on function public.admin_analytics_learning_daily(date, date, text[]) to service_role;
