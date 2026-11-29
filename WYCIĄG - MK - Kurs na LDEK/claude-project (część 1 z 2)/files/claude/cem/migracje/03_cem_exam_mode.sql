-- 03: tryb arkusza CEM (symulacja + nauka), historia wystąpień pod adnotację, panel admina

-- porządek chronologiczny sesji (ldek-2025-s2 -> 20252)
update public.cem_sessions
   set ordinal = (substring(id from '(\d{4})-s\d+$'))::int * 10 + (substring(id from '-s(\d+)$'))::int
 where ordinal is null and id ~ '\d{4}-s\d+$';

alter table public.study_sessions
  add column if not exists cem_session_id text references public.cem_sessions(id) on delete set null,
  add column if not exists deadline_at timestamptz,
  add column if not exists exam_result jsonb;

alter table public.study_sessions drop constraint if exists study_sessions_session_kind_chk;
alter table public.study_sessions add constraint study_sessions_session_kind_chk
  check (session_kind = any (array['intelligent','classic','exam','catalog','cem_exam']));

create index if not exists study_sessions_user_cem_idx
  on public.study_sessions (user_id, cem_session_id) where cem_session_id is not null;

-- odpowiedzi w arkuszu: osobno od session_answers, żeby nie mieszać się z ANTARES/FSRS
create table if not exists public.cem_exam_answers (
  study_session_id uuid not null references public.study_sessions(id) on delete cascade,
  question_id text not null references public.questions(id) on delete cascade,
  question_number integer not null,
  selected_option_id text check (selected_option_id is null or selected_option_id in ('a','b','c','d','e')),
  is_flagged boolean not null default false,
  time_spent_seconds integer not null default 0,
  answered_at timestamptz not null default now(),
  primary key (study_session_id, question_id)
);
alter table public.cem_exam_answers enable row level security;
create policy cem_exam_answers_own_read on public.cem_exam_answers
  for select to authenticated using (
    exists (select 1 from public.study_sessions s
             where s.id = cem_exam_answers.study_session_id and s.user_id = (select auth.uid()))
    or private.is_admin_or_moderator((select auth.uid()))
  );

-- dostęp do produktu: admin/moderator albo aktywne uprawnienie na produkt
create or replace function private.has_product_access(p_uid uuid, p_product text)
returns boolean language sql stable security definer set search_path = '' as $$
  select private.is_admin_or_moderator(p_uid) or exists (
    select 1 from public.user_year_entitlements e
     where e.user_id = p_uid and e.product = p_product and e.active
       and (e.access_days is null or e.granted_at + make_interval(days => e.access_days) > now())
  )
$$;

-- historia wystąpień pytania na egzaminach (pod adnotację „Pojawiło się na…”)
-- stare wpisy 'legacy' liczą się tylko dopóki sesja nie ma zaimportowanego arkusza z numerami
create or replace view public.v_question_cem_history with (security_invoker = true) as
select o.question_id,
       count(*)::int as times,
       jsonb_agg(jsonb_build_object(
         'session_id', s.id, 'short_code', s.short_code, 'label', s.label,
         'exam_kind', s.exam_kind, 'season', s.season, 'held_on', s.held_on,
         'ordinal', s.ordinal, 'question_number', o.question_number, 'is_voided', o.is_voided
       ) order by s.ordinal nulls last, s.held_on nulls last) as sessions
  from public.cem_question_occurrences o
  join public.cem_sessions s on s.id = o.cem_session_id
 where o.match_method is distinct from 'legacy'
    or not exists (select 1 from public.cem_question_occurrences n
                    where n.cem_session_id = o.cem_session_id and n.question_number is not null)
 group by o.question_id;
grant select on public.v_question_cem_history to authenticated;

-- wspólne: sesja ucznia z kontrolą właściciela
create or replace function private.cem_exam_session(p_study_session_id uuid)
returns public.study_sessions language plpgsql stable security definer set search_path = '' as $$
declare
  ss public.study_sessions%rowtype;
begin
  select * into ss from public.study_sessions
   where id = p_study_session_id and session_kind = 'cem_exam';
  if not found or ss.user_id is distinct from auth.uid() then
    raise exception 'brak takiego podejscia do arkusza' using errcode = '42501';
  end if;
  return ss;
end;
$$;

-- zliczenie wyniku i zamknięcie podejścia
create or replace function private.cem_exam_finalize(p_study_session_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  ss public.study_sessions%rowtype;
  s public.cem_sessions%rowtype;
  v_scored int; v_correct int; v_correct_off int; v_unanswered int; v_voided int;
  v_pct numeric; v_pct_off numeric;
  v_by_subject jsonb;
  v_result jsonb;
begin
  select * into ss from public.study_sessions where id = p_study_session_id for update;
  if ss.is_completed then return ss.exam_result; end if;
  select * into s from public.cem_sessions where id = ss.cem_session_id;

  with items as (
    select x.qid, o.is_voided, o.official_key, q.correct_option_id, a.selected_option_id as sel,
           coalesce(t.subject_id, '?') as subject_id, coalesce(sj.name, 'Inne') as subject_name
      from jsonb_array_elements_text(ss.question_ids) with ordinality x(qid, ord)
      join public.questions q on q.id = x.qid
      left join public.cem_question_occurrences o
             on o.cem_session_id = ss.cem_session_id and o.question_id = x.qid
      left join public.cem_exam_answers a
             on a.study_session_id = ss.id and a.question_id = x.qid
      left join public.topics t on t.id = q.topic_id
      left join public.subjects sj on sj.id = t.subject_id
  )
  select count(*) filter (where not coalesce(is_voided, false)),
         count(*) filter (where not coalesce(is_voided, false) and sel = correct_option_id),
         count(*) filter (where not coalesce(is_voided, false) and sel = coalesce(official_key, correct_option_id)),
         count(*) filter (where not coalesce(is_voided, false) and sel is null),
         count(*) filter (where coalesce(is_voided, false))
    into v_scored, v_correct, v_correct_off, v_unanswered, v_voided
    from items;

  with items as (
    select q.correct_option_id, a.selected_option_id as sel, o.is_voided,
           coalesce(t.subject_id, '?') as subject_id, coalesce(sj.name, 'Inne') as subject_name
      from jsonb_array_elements_text(ss.question_ids) x(qid)
      join public.questions q on q.id = x.qid
      left join public.cem_question_occurrences o
             on o.cem_session_id = ss.cem_session_id and o.question_id = x.qid
      left join public.cem_exam_answers a
             on a.study_session_id = ss.id and a.question_id = x.qid
      left join public.topics t on t.id = q.topic_id
      left join public.subjects sj on sj.id = t.subject_id
     where not coalesce(o.is_voided, false)
  ), agg as (
    select subject_id, subject_name, count(*) as scored,
           count(*) filter (where sel = correct_option_id) as correct
      from items group by subject_id, subject_name
  )
  select coalesce(jsonb_agg(jsonb_build_object(
           'subject_id', subject_id, 'subject_name', subject_name,
           'scored', scored, 'correct', correct,
           'pct', round(100.0 * correct / nullif(scored, 0), 1)
         ) order by subject_name), '[]'::jsonb)
    into v_by_subject from agg;

  v_pct := round(100.0 * v_correct / nullif(v_scored, 0), 2);
  v_pct_off := round(100.0 * v_correct_off / nullif(v_scored, 0), 2);

  v_result := jsonb_build_object(
    'scored', v_scored, 'correct', v_correct, 'pct', coalesce(v_pct, 0),
    'correct_official', v_correct_off, 'pct_official', coalesce(v_pct_off, 0),
    'unanswered', v_unanswered, 'voided', v_voided,
    'pass_threshold_pct', s.pass_threshold_pct,
    'passed', coalesce(v_pct, 0) >= s.pass_threshold_pct,
    'by_subject', v_by_subject,
    'finished_at', now(),
    'timed_out', ss.deadline_at is not null and now() > ss.deadline_at
  );

  update public.study_sessions
     set is_completed = true,
         completed_at = now(),
         correct_answers = v_correct,
         accuracy = case when v_scored > 0 then v_correct::float8 / v_scored else 0 end,
         duration_seconds = greatest(0, extract(epoch from (least(now(), coalesce(deadline_at, now())) - started_at))::int),
         exam_result = v_result
   where id = ss.id;

  return v_result;
end;
$$;

-- START / WZNOWIENIE podejścia
create or replace function public.start_cem_exam(p_cem_session_id text, p_mode text default 'egzamin')
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  s public.cem_sessions%rowtype;
  v_id uuid;
  v_ids jsonb;
  v_n int;
begin
  if v_uid is null then raise exception 'niezalogowany' using errcode = '42501'; end if;
  if p_mode not in ('egzamin', 'nauka') then raise exception 'tryb: egzamin albo nauka'; end if;
  select * into s from public.cem_sessions where id = p_cem_session_id;
  if not found then raise exception 'brak arkusza %', p_cem_session_id; end if;
  if not s.is_published and not private.is_admin_or_moderator(v_uid) then
    raise exception 'arkusz niedostepny' using errcode = '42501';
  end if;
  if not private.has_product_access(v_uid, s.product) then
    raise exception 'brak dostepu do produktu %', s.product using errcode = '42501';
  end if;

  -- przeterminowane symulacje domykamy automatycznie
  perform private.cem_exam_finalize(x.id)
     from public.study_sessions x
    where x.user_id = v_uid and x.session_kind = 'cem_exam' and not coalesce(x.is_completed, false)
      and x.deadline_at is not null and x.deadline_at < now() - interval '60 seconds';

  select id into v_id from public.study_sessions
   where user_id = v_uid and cem_session_id = s.id and session_kind = 'cem_exam'
     and mode = p_mode and not coalesce(is_completed, false)
   order by started_at desc limit 1;
  if v_id is not null then return v_id; end if;

  select jsonb_agg(question_id order by question_number), count(*)
    into v_ids, v_n
    from public.cem_question_occurrences
   where cem_session_id = s.id and question_number is not null;
  if coalesce(v_n, 0) = 0 then raise exception 'arkusz nie ma jeszcze pytan'; end if;

  insert into public.study_sessions
    (user_id, subject_id, mode, total_questions, question_ids, session_kind,
     cem_session_id, deadline_at, source_filter, started_at, is_completed)
  values
    (v_uid, null, p_mode, v_n, v_ids, 'cem_exam', s.id,
     case when p_mode = 'egzamin' then now() + make_interval(mins => coalesce(s.duration_minutes, 240)) end,
     'cem', now(), false)
  returning id into v_id;
  return v_id;
end;
$$;

-- ARKUSZ: pytania w kolejności, bez klucza dopóki nie wolno go pokazać
create or replace function public.get_cem_exam_sheet(p_study_session_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  ss public.study_sessions%rowtype;
  s public.cem_sessions%rowtype;
  v_items jsonb;
begin
  ss := private.cem_exam_session(p_study_session_id);
  if ss.mode = 'egzamin' and not coalesce(ss.is_completed, false)
     and ss.deadline_at is not null and now() > ss.deadline_at + interval '60 seconds' then
    perform private.cem_exam_finalize(ss.id);
    select * into ss from public.study_sessions where id = ss.id;
  end if;
  select * into s from public.cem_sessions where id = ss.cem_session_id;

  select jsonb_agg(
           jsonb_build_object(
             'number', coalesce(o.question_number, x.ord::int),
             'question_id', q.id,
             'text', q."text",
             'options', q.options,
             'image_url', q.image_url,
             'is_voided', coalesce(o.is_voided, false),
             'selected', a.selected_option_id,
             'flagged', coalesce(a.is_flagged, false)
           )
           || case when coalesce(ss.is_completed, false)
                     or (ss.mode = 'nauka' and a.selected_option_id is not null)
                   then jsonb_build_object(
                     'correct_option_id', q.correct_option_id,
                     'official_key', o.official_key,
                     'is_correct', a.selected_option_id = q.correct_option_id,
                     'explanation', q.explanation,
                     'explanation_blocks', q.explanation_blocks)
                   else '{}'::jsonb end
           order by x.ord)
    into v_items
    from jsonb_array_elements_text(ss.question_ids) with ordinality x(qid, ord)
    join public.questions q on q.id = x.qid
    left join public.cem_question_occurrences o
           on o.cem_session_id = ss.cem_session_id and o.question_id = x.qid
    left join public.cem_exam_answers a
           on a.study_session_id = ss.id and a.question_id = x.qid;

  return jsonb_build_object(
    'study_session_id', ss.id,
    'mode', ss.mode,
    'started_at', ss.started_at,
    'deadline_at', ss.deadline_at,
    'server_now', now(),
    'is_completed', coalesce(ss.is_completed, false),
    'result', ss.exam_result,
    'exam', jsonb_build_object(
      'id', s.id, 'label', s.label, 'short_code', s.short_code, 'exam_kind', s.exam_kind,
      'season', s.season, 'held_on', s.held_on,
      'duration_minutes', coalesce(s.duration_minutes, 240),
      'pass_threshold_pct', s.pass_threshold_pct),
    'items', coalesce(v_items, '[]'::jsonb)
  );
end;
$$;

-- ZAPIS ODPOWIEDZI / FLAGI
-- p_selected = null nie zmienia odpowiedzi; p_clear = true czyści ją (tylko symulacja)
create or replace function public.save_cem_exam_answer(
  p_study_session_id uuid,
  p_question_id text,
  p_selected text default null,
  p_flagged boolean default null,
  p_time_spent integer default 0,
  p_clear boolean default false
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  ss public.study_sessions%rowtype;
  v_num int;
  v_prev text;
  v_sel text;
  q public.questions%rowtype;
  o public.cem_question_occurrences%rowtype;
begin
  ss := private.cem_exam_session(p_study_session_id);
  if coalesce(ss.is_completed, false) then raise exception 'podejscie juz zakonczone'; end if;
  if ss.deadline_at is not null and now() > ss.deadline_at + interval '60 seconds' then
    raise exception 'czas minal';
  end if;
  if p_selected is not null and lower(p_selected) not in ('a','b','c','d','e') then
    raise exception 'odpowiedz poza a–e';
  end if;

  select x.ord::int into v_num
    from jsonb_array_elements_text(ss.question_ids) with ordinality x(qid, ord)
   where x.qid = p_question_id;
  if v_num is null then raise exception 'pytanie spoza tego arkusza'; end if;
  select * into o from public.cem_question_occurrences
   where cem_session_id = ss.cem_session_id and question_id = p_question_id;
  v_num := coalesce(o.question_number, v_num);

  select selected_option_id into v_prev from public.cem_exam_answers
   where study_session_id = ss.id and question_id = p_question_id;

  v_sel := case
    when ss.mode = 'nauka' and v_prev is not null then v_prev          -- w nauce pierwsza odpowiedź jest ostateczna
    when p_clear and ss.mode = 'egzamin' then null
    when p_selected is not null then lower(p_selected)
    else v_prev end;

  insert into public.cem_exam_answers
    (study_session_id, question_id, question_number, selected_option_id, is_flagged, time_spent_seconds, answered_at)
  values
    (ss.id, p_question_id, v_num, v_sel, coalesce(p_flagged, false), greatest(coalesce(p_time_spent, 0), 0), now())
  on conflict (study_session_id, question_id) do update
    set selected_option_id = v_sel,
        is_flagged = coalesce(p_flagged, public.cem_exam_answers.is_flagged),
        time_spent_seconds = public.cem_exam_answers.time_spent_seconds + greatest(coalesce(p_time_spent, 0), 0),
        answered_at = now();

  if ss.mode = 'nauka' and v_sel is not null then
    select * into q from public.questions where id = p_question_id;
    return jsonb_build_object(
      'saved', true, 'selected', v_sel,
      'is_correct', v_sel = q.correct_option_id,
      'correct_option_id', q.correct_option_id,
      'official_key', o.official_key,
      'is_voided', coalesce(o.is_voided, false),
      'explanation', q.explanation,
      'explanation_blocks', q.explanation_blocks);
  end if;
  return jsonb_build_object('saved', true, 'selected', v_sel);
end;
$$;

-- ZAKOŃCZENIE
create or replace function public.submit_cem_exam(p_study_session_id uuid)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  ss public.study_sessions%rowtype;
begin
  ss := private.cem_exam_session(p_study_session_id);
  return private.cem_exam_finalize(ss.id);
end;
$$;

-- LISTA ARKUSZY dla zakładki
create or replace function public.get_cem_exams_overview(p_product text default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_admin boolean;
  v_out jsonb;
begin
  if v_uid is null then raise exception 'niezalogowany' using errcode = '42501'; end if;
  v_admin := private.is_admin_or_moderator(v_uid);

  select coalesce(jsonb_agg(row_data order by ord desc nulls last), '[]'::jsonb) into v_out
  from (
    select s.ordinal as ord, jsonb_build_object(
      'id', s.id, 'label', s.label, 'short_code', s.short_code, 'product', s.product,
      'exam_kind', s.exam_kind, 'season', s.season, 'held_on', s.held_on,
      'year', (substring(s.id from '(\d{4})'))::int,
      'is_published', s.is_published,
      'duration_minutes', coalesce(s.duration_minutes, 240),
      'pass_threshold_pct', s.pass_threshold_pct,
      'question_count', (select count(*) from public.cem_question_occurrences o
                          where o.cem_session_id = s.id and o.question_number is not null),
      'voided_count', (select count(*) from public.cem_question_occurrences o
                        where o.cem_session_id = s.id and o.question_number is not null and o.is_voided),
      'has_access', private.has_product_access(v_uid, s.product),
      'attempts', (select count(*) from public.study_sessions x
                    where x.user_id = v_uid and x.cem_session_id = s.id and x.is_completed),
      'best_pct', (select max((x.exam_result->>'pct')::numeric) from public.study_sessions x
                    where x.user_id = v_uid and x.cem_session_id = s.id and x.is_completed and x.mode = 'egzamin'),
      'last_result', (select x.exam_result || jsonb_build_object('study_session_id', x.id, 'mode', x.mode)
                        from public.study_sessions x
                       where x.user_id = v_uid and x.cem_session_id = s.id and x.is_completed
                       order by x.completed_at desc limit 1),
      'in_progress', (select jsonb_build_object('study_session_id', x.id, 'mode', x.mode, 'deadline_at', x.deadline_at,
                               'answered', (select count(*) from public.cem_exam_answers a
                                             where a.study_session_id = x.id and a.selected_option_id is not null))
                        from public.study_sessions x
                       where x.user_id = v_uid and x.cem_session_id = s.id and x.session_kind = 'cem_exam'
                         and not coalesce(x.is_completed, false)
                       order by x.started_at desc limit 1)
    ) as row_data
    from public.cem_sessions s
    where (s.is_published or v_admin)
      and (p_product is null or s.product = p_product)
  ) z;
  return v_out;
end;
$$;

-- ADMIN: gotowość sesji do publikacji
create or replace function public.cem_session_readiness(p_cem_session_id text default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  v_out jsonb;
begin
  if auth.uid() is not null and not private.is_admin_or_moderator(auth.uid()) then raise exception 'tylko admin'; end if;
  select coalesce(jsonb_agg(r order by (r->>'ordinal')::int desc nulls last), '[]'::jsonb) into v_out
  from (
    select jsonb_build_object(
      'id', s.id, 'label', s.label, 'ordinal', s.ordinal, 'is_published', s.is_published,
      'total_questions', s.total_questions,
      'numbered', count(o.*) filter (where o.question_number is not null),
      'legacy_unnumbered', count(o.*) filter (where o.question_number is null),
      'in_inbox', count(o.*) filter (where o.question_number is not null and t.is_inbox),
      'inactive', count(o.*) filter (where o.question_number is not null and not q.is_active),
      'explanation_missing', count(o.*) filter (where o.question_number is not null and q.explanation_status = 'missing'),
      'explanation_not_reviewed', count(o.*) filter (where o.question_number is not null and q.explanation_status <> 'reviewed'),
      'no_official_key', count(o.*) filter (where o.question_number is not null and o.official_key is null and not o.is_voided),
      'voided', count(o.*) filter (where o.question_number is not null and o.is_voided),
      'pending_dedup', (select count(*) from public.cem_dedup_candidates d
                         where d.cem_session_id = s.id and d.status = 'pending')
    ) as r
    from public.cem_sessions s
    left join public.cem_question_occurrences o on o.cem_session_id = s.id
    left join public.questions q on q.id = o.question_id
    left join public.topics t on t.id = q.topic_id
    where p_cem_session_id is null or s.id = p_cem_session_id
    group by s.id
  ) z;
  return v_out;
end;
$$;

-- ADMIN: publikacja z bramką jakości
create or replace function public.cem_set_session_published(
  p_cem_session_id text, p_publish boolean, p_force boolean default false
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_r jsonb;
begin
  if auth.uid() is not null and not private.is_admin_or_moderator(auth.uid()) then raise exception 'tylko admin'; end if;
  v_r := public.cem_session_readiness(p_cem_session_id) -> 0;
  if v_r is null then raise exception 'brak sesji %', p_cem_session_id; end if;
  if p_publish and not p_force and (
       (v_r->>'numbered')::int = 0
    or (v_r->>'numbered')::int < coalesce((v_r->>'total_questions')::int, 0)
    or (v_r->>'in_inbox')::int > 0
    or (v_r->>'inactive')::int > 0
    or (v_r->>'explanation_not_reviewed')::int > 0
    or (v_r->>'pending_dedup')::int > 0) then
    raise exception 'arkusz nie jest gotowy: %', v_r::text;
  end if;
  update public.cem_sessions set is_published = p_publish, updated_at = now() where id = p_cem_session_id;
  return v_r || jsonb_build_object('is_published', p_publish);
end;
$$;

revoke all on function public.start_cem_exam(text, text) from public, anon;
revoke all on function public.get_cem_exam_sheet(uuid) from public, anon;
revoke all on function public.save_cem_exam_answer(uuid, text, text, boolean, integer, boolean) from public, anon;
revoke all on function public.submit_cem_exam(uuid) from public, anon;
revoke all on function public.get_cem_exams_overview(text) from public, anon;
revoke all on function public.cem_session_readiness(text) from public, anon;
revoke all on function public.cem_set_session_published(text, boolean, boolean) from public, anon;
grant execute on function public.start_cem_exam(text, text) to authenticated;
grant execute on function public.get_cem_exam_sheet(uuid) to authenticated;
grant execute on function public.save_cem_exam_answer(uuid, text, text, boolean, integer, boolean) to authenticated;
grant execute on function public.submit_cem_exam(uuid) to authenticated;
grant execute on function public.get_cem_exams_overview(text) to authenticated;
grant execute on function public.cem_session_readiness(text) to authenticated, service_role;
grant execute on function public.cem_set_session_published(text, boolean, boolean) to authenticated, service_role;
