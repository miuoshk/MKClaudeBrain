-- 02: dedup v2 (rdzeń + posortowane opcje), kolejka prawie-duplikatów,
--     poczekalnie tworzone na żądanie, nowy import arkusza, rozstrzyganie dedupu, klasyfikacja.

create extension if not exists pg_trgm with schema extensions;

create or replace function public.qtext_norm(p text)
returns text language sql immutable parallel safe set search_path = '' as $$
  select lower(regexp_replace(coalesce(p, ''), '[^[:alnum:]]+', '', 'g'))
$$;

-- odcisk pytania: rdzeń + posortowane treści opcji (odporne na przetasowanie opcji)
create or replace function public.question_fingerprint(p_text text, p_options jsonb)
returns text language sql immutable parallel safe set search_path = '' as $$
  select md5(
    public.qtext_norm(p_text) || '#' ||
    coalesce((
      select string_agg(public.qtext_norm(o->>'text'), '|' order by public.qtext_norm(o->>'text'))
      from jsonb_array_elements(
        case when jsonb_typeof(p_options) = 'array' then p_options else '[]'::jsonb end
      ) o
    ), '')
  )
$$;

-- dokument do podobieństwa trigramowego: rdzeń + opcje w kolejności alfabetycznej
create or replace function public.question_search_doc(p_text text, p_options jsonb)
returns text language sql immutable parallel safe set search_path = '' as $$
  select lower(coalesce(p_text, '')) || ' || ' ||
    coalesce((
      select string_agg(lower(o->>'text'), ' | ' order by lower(o->>'text'))
      from jsonb_array_elements(
        case when jsonb_typeof(p_options) = 'array' then p_options else '[]'::jsonb end
      ) o
    ), '')
$$;

alter table public.questions
  add column if not exists content_hash_v2 text
  generated always as (public.question_fingerprint("text", options)) stored;

create index if not exists questions_content_hash_v2_idx on public.questions (content_hash_v2);
create index if not exists questions_text_trgm_idx on public.questions
  using gin (lower("text") extensions.gin_trgm_ops);

-- kolejka par do ręcznej decyzji "to samo / inne"
create table if not exists public.cem_dedup_candidates (
  id bigint generated always as identity primary key,
  cem_session_id text not null references public.cem_sessions(id) on delete cascade,
  question_number integer,
  incoming_question_id text not null references public.questions(id) on delete cascade,
  existing_question_id text not null references public.questions(id) on delete cascade,
  existing_source public.question_source,
  similarity real not null,
  reason text not null check (reason in ('fuzzy', 'non_cem_hit')),
  status text not null default 'pending' check (status in ('pending', 'same', 'different')),
  decided_by uuid references public.profiles(id) on delete set null,
  decided_at timestamptz,
  created_at timestamptz not null default now(),
  unique (incoming_question_id, existing_question_id)
);
create index if not exists cem_dedup_pending_idx on public.cem_dedup_candidates (status, cem_session_id);
create index if not exists cem_dedup_existing_idx on public.cem_dedup_candidates (existing_question_id);

alter table public.cem_dedup_candidates enable row level security;
create policy cem_dedup_admin_read on public.cem_dedup_candidates
  for select to authenticated using (private.is_admin_or_moderator((select auth.uid())));

-- poczekalnia dla przedmiotu, tworzona przy pierwszym użyciu
create or replace function private.ensure_cem_inbox(p_subject_id text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  v_id text := 'INBOX--' || p_subject_id;
begin
  if not exists (select 1 from public.subjects where id = p_subject_id) then
    raise exception 'nieznany przedmiot %', p_subject_id;
  end if;
  insert into public.topics (id, subject_id, name, display_order, question_count, is_inbox)
  values (v_id, p_subject_id, 'Poczekalnia CEM', 9999, 0, true)
  on conflict (id) do nothing;
  return v_id;
end;
$$;

-- tłumaczenie litery klucza z arkusza na literę w pytaniu docelowym (po treści opcji)
create or replace function private.cem_map_key(p_sheet_options jsonb, p_sheet_key text, p_target_options jsonb)
returns text language sql immutable set search_path = '' as $$
  select t->>'id'
    from jsonb_array_elements(p_target_options) t
   where public.qtext_norm(t->>'text') = (
           select public.qtext_norm(s->>'text') from jsonb_array_elements(p_sheet_options) s
            where lower(s->>'id') = lower(p_sheet_key) limit 1)
   limit 1
$$;

-- podpięcie pytania pod numer na arkuszu (idempotentne przy ponownym imporcie)
create or replace function private.cem_link_occurrence(
  p_session text, p_question text, p_number int, p_key text, p_voided boolean,
  p_method text, p_score real
) returns void language plpgsql security definer set search_path = '' as $$
begin
  -- numer był wcześniej podpięty pod inne pytanie -> przepinamy
  update public.cem_question_occurrences
     set question_id = p_question, official_key = p_key, is_voided = p_voided,
         match_method = p_method, match_score = p_score
   where cem_session_id = p_session and question_number = p_number
     and question_id <> p_question
     and not exists (select 1 from public.cem_question_occurrences x
                      where x.cem_session_id = p_session and x.question_id = p_question);

  insert into public.cem_question_occurrences
    (cem_session_id, question_id, question_number, official_key, is_voided, match_method, match_score)
  values (p_session, p_question, p_number, p_key, p_voided, p_method, p_score)
  on conflict (cem_session_id, question_id) do update
    set question_number = excluded.question_number,
        official_key    = excluded.official_key,
        is_voided       = excluded.is_voided,
        match_method    = excluded.match_method,
        match_score     = excluded.match_score;
end;
$$;

-- IMPORT ARKUSZA v2
-- p_items: [{number, text, options ([{id,text}] albo {a..e}), correct_option_id,
--            explanation?, subject_id?, is_voided?, image_url?}]
create or replace function public.import_cem_sheet_v2(
  p_cem_session_id text,
  p_items jsonb,
  p_default_subject_id text default null,
  p_fuzzy_threshold real default 0.6
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_ses public.cem_sessions%rowtype;
  v_item jsonb;
  v_num int;
  v_stem text;
  v_opts jsonb;
  v_key text;
  v_voided boolean;
  v_expl text;
  v_img text;
  v_subject text;
  v_inbox text;
  v_tracks text[];
  v_track text;
  v_product text;
  v_fp text;
  v_qid text;
  v_hit_id text;
  v_hit_src public.question_source;
  v_hit_topic text;
  v_existing public.questions%rowtype;
  v_cand record;
  v_doc text;
  v_seen int[] := '{}';
  v_inboxes text[] := '{}';
  v_new int := 0;
  v_repeats int := 0;
  v_non_cem jsonb := '[]'::jsonb;
  v_fuzzy jsonb := '[]'::jsonb;
  v_conflicts jsonb := '[]'::jsonb;
begin
  if auth.uid() is not null and not private.is_admin_or_moderator(auth.uid()) then
    raise exception 'tylko admin';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'p_items musi byc tablica JSON';
  end if;
  select * into v_ses from public.cem_sessions where id = p_cem_session_id;
  if not found then
    raise exception 'brak sesji CEM %', p_cem_session_id;
  end if;

  perform set_config('pg_trgm.similarity_threshold', '0.45', true);

  for v_item in select value from jsonb_array_elements(p_items) loop
    v_num := (v_item->>'number')::int;
    if v_num is null or v_num < 1 then
      raise exception 'pozycja arkusza bez poprawnego number';
    end if;
    if v_num = any (v_seen) then
      raise exception 'zdublowany numer % w arkuszu', v_num;
    end if;
    v_seen := v_seen || v_num;

    v_stem := btrim(coalesce(v_item->>'text', ''));
    if v_stem = '' then
      raise exception 'puste text przy numerze %', v_num;
    end if;

    v_voided := coalesce((v_item->>'is_voided')::boolean, false);
    v_key := lower(nullif(btrim(coalesce(v_item->>'correct_option_id', '')), ''));
    if v_key is not null and v_key not in ('a','b','c','d','e') then
      raise exception 'correct_option_id poza a–e przy numerze %', v_num;
    end if;
    if v_key is null and not v_voided then
      raise exception 'brak klucza przy numerze % (a pytanie nie jest uniewaznione)', v_num;
    end if;

    v_opts := v_item->'options';
    if v_opts is null or jsonb_typeof(v_opts) = 'null' then
      raise exception 'brak options przy numerze %', v_num;
    end if;
    if jsonb_typeof(v_opts) <> 'array' then
      select jsonb_agg(jsonb_build_object('id', k, 'text', v_opts->>k) order by k)
        into v_opts
        from unnest(array['a','b','c','d','e']) k
       where v_opts ? k;
    end if;
    if coalesce(jsonb_array_length(v_opts), 0) < 2 then
      raise exception 'za malo opcji przy numerze %', v_num;
    end if;

    v_expl := nullif(btrim(coalesce(v_item->>'explanation', '')), '');
    v_img := nullif(btrim(coalesce(v_item->>'image_url', '')), '');
    v_fp := public.question_fingerprint(v_stem, v_opts);
    v_qid := 'cem-' || v_ses.short_code || '-' || lpad(v_num::text, 3, '0');

    -- 1) dokładne trafienie po odcisku v2 (CEM ma pierwszeństwo, idziemy po duplicate_of)
    v_hit_id := null; v_hit_src := null; v_hit_topic := null;
    select coalesce(q.duplicate_of, q.id) into v_hit_id
      from public.questions q
     where q.content_hash_v2 = v_fp
     order by (q.source = 'cem') desc, q.is_active desc, (q.duplicate_of is null) desc,
              (q.id = v_qid) desc, q.id
     limit 1;
    if v_hit_id is not null then
      select q.source, q.topic_id into v_hit_src, v_hit_topic from public.questions q where q.id = v_hit_id;
    end if;

    if v_hit_src = 'cem' then
      -- klucz z arkusza odnosi się do liter arkusza -> tłumaczymy na litery pytania w bazie
      perform private.cem_link_occurrence(p_cem_session_id, v_hit_id, v_num,
        private.cem_map_key(v_opts, v_key, (select options from public.questions where id = v_hit_id)),
        v_voided, case when v_hit_id = v_qid then 'new' else 'hash_v2' end, 1);
      if v_hit_id <> v_qid then v_repeats := v_repeats + 1; end if;
      continue;
    end if;

    -- 2) nowe pytanie CEM: przedmiot z pozycji -> domyślny -> przedmiot trafienia autorskiego
    v_subject := coalesce(nullif(v_item->>'subject_id', ''), p_default_subject_id);
    if v_subject is null and v_hit_topic is not null then
      select t.subject_id into v_subject from public.topics t where t.id = v_hit_topic;
    end if;
    if v_subject is null then
      raise exception 'nie wiem, do jakiego przedmiotu wrzucic pytanie nr % (podaj subject_id w pozycji albo p_default_subject_id)', v_num;
    end if;
    v_inbox := private.ensure_cem_inbox(v_subject);
    if not (v_inbox = any (v_inboxes)) then v_inboxes := v_inboxes || v_inbox; end if;

    select s.product, s.track into v_product, v_track from public.subjects s where s.id = v_subject;
    v_tracks := case
      when v_product in ('ldek', 'ldew') then array['stomatologia']::text[]
      when v_track in ('stomatologia', 'lekarski') then array[v_track]
      else null end;

    select * into v_existing from public.questions where id = v_qid;
    if found and (v_existing.explanation_status <> 'missing' or v_existing.topic_id not like 'INBOX--%') then
      -- pytanie z tym ID już przeszło obróbkę -> nie nadpisujemy, raport
      v_conflicts := v_conflicts || jsonb_build_object('number', v_num, 'id', v_qid,
        'powod', 'ID istnieje i bylo juz obrabiane, a tresc z arkusza ma inny odcisk');
      perform private.cem_link_occurrence(p_cem_session_id, v_qid, v_num, v_key, v_voided, 'new', null);
      continue;
    end if;

    insert into public.questions (
      id, topic_id, "text", options, correct_option_id, explanation, image_url,
      question_type, source, first_seen_session, explanation_status, tracks,
      is_active, source_exam, batch_label
    ) values (
      v_qid, v_inbox, v_stem, v_opts, coalesce(v_key, 'a'), coalesce(v_expl, ''), v_img,
      'single_choice', 'cem', p_cem_session_id,
      case when v_expl is null then 'missing' else 'draft' end, v_tracks,
      false, v_ses.label, 'cem-arkusz/' || v_ses.short_code
    )
    on conflict (id) do update set
      topic_id = excluded.topic_id, "text" = excluded."text", options = excluded.options,
      correct_option_id = excluded.correct_option_id, explanation = excluded.explanation,
      image_url = excluded.image_url, explanation_status = excluded.explanation_status,
      tracks = excluded.tracks;
    v_new := v_new + 1;

    perform private.cem_link_occurrence(p_cem_session_id, v_qid, v_num, v_key, v_voided,
      case when v_hit_id is not null then 'non_cem_hit' else 'new' end, null);

    -- dokładne trafienie w pytanie autorskie/uczelniane -> informacyjnie do kolejki
    if v_hit_id is not null then
      insert into public.cem_dedup_candidates
        (cem_session_id, question_number, incoming_question_id, existing_question_id,
         existing_source, similarity, reason)
      values (p_cem_session_id, v_num, v_qid, v_hit_id, v_hit_src, 1, 'non_cem_hit')
      on conflict (incoming_question_id, existing_question_id) do nothing;
      v_non_cem := v_non_cem || jsonb_build_object('number', v_num, 'id', v_qid, 'hit', v_hit_id, 'source', v_hit_src);
      continue;
    end if;

    -- 3) prawie-duplikaty: filtr trigramowy po rdzeniu, ranking po rdzeniu + opcjach
    v_doc := public.question_search_doc(v_stem, v_opts);
    for v_cand in
      select coalesce(q.duplicate_of, q.id) as id, q.source,
             extensions.similarity(public.question_search_doc(q."text", q.options), v_doc) as sim
        from public.questions q
       where lower(q."text") operator(extensions.%) lower(v_stem)
         and q.id <> v_qid
         and q.duplicate_of is null
       order by sim desc
       limit 3
    loop
      exit when v_cand.sim < p_fuzzy_threshold;
      insert into public.cem_dedup_candidates
        (cem_session_id, question_number, incoming_question_id, existing_question_id,
         existing_source, similarity, reason)
      values (p_cem_session_id, v_num, v_qid, v_cand.id, v_cand.source, v_cand.sim, 'fuzzy')
      on conflict (incoming_question_id, existing_question_id) do nothing;
      v_fuzzy := v_fuzzy || jsonb_build_object('number', v_num, 'id', v_qid, 'kandydat', v_cand.id,
                                               'source', v_cand.source, 'sim', round(v_cand.sim::numeric, 3));
    end loop;
  end loop;

  update public.cem_sessions
     set total_questions = greatest(coalesce(total_questions, 0),
           (select coalesce(max(question_number), 0) from public.cem_question_occurrences
             where cem_session_id = p_cem_session_id)),
         updated_at = now()
   where id = p_cem_session_id;

  if array_length(v_inboxes, 1) > 0 then
    perform public.refresh_topic_counts(v_inboxes);
  end if;
  perform public.refresh_cem_repeat_counts();

  return jsonb_build_object(
    'sesja', p_cem_session_id,
    'pozycji', jsonb_array_length(p_items),
    'nowe', v_new,
    'powtorki_z_bazy_cem', v_repeats,
    'trafienia_w_autorskie_uczelniane', v_non_cem,
    'kandydaci_fuzzy', v_fuzzy,
    'konflikty', v_conflicts,
    'poczekalnie', to_jsonb(v_inboxes)
  );
end;
$$;

-- stary podpis zostaje jako nakładka na v2 (stara wersja kleiła pytania po samym rdzeniu)
create or replace function public.import_cem_sheet(
  p_cem_session_id text, p_short_code text, p_subject_id text, p_items jsonb
) returns jsonb language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.cem_sessions where id = p_cem_session_id and short_code = p_short_code) then
    raise exception 'short_code % nie zgadza sie z sesja %', p_short_code, p_cem_session_id;
  end if;
  return public.import_cem_sheet_v2(p_cem_session_id, p_items, p_subject_id);
end;
$$;

-- decyzja admina w kolejce dedupu
create or replace function public.cem_resolve_dedup(p_candidate_id bigint, p_same boolean)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  c public.cem_dedup_candidates%rowtype;
  v_target text;
  v_moved int := 0;
  v_conflict int := 0;
  v_unmapped int := 0;
  r record;
begin
  if not private.is_admin_or_moderator(auth.uid()) then
    raise exception 'tylko admin';
  end if;
  select * into c from public.cem_dedup_candidates where id = p_candidate_id for update;
  if not found then raise exception 'brak kandydata %', p_candidate_id; end if;
  if c.status <> 'pending' then
    return jsonb_build_object('status', c.status, 'info', 'juz rozstrzygniete');
  end if;

  if not p_same then
    update public.cem_dedup_candidates
       set status = 'different', decided_by = auth.uid(), decided_at = now()
     where id = p_candidate_id;
    return jsonb_build_object('status', 'different');
  end if;

  if c.existing_source = 'cem' then
    -- nowe pytanie z arkusza to stare pytanie CEM: przepinamy wystąpienia, nowe gaśnie
    select coalesce(duplicate_of, id) into v_target from public.questions where id = c.existing_question_id;
    for r in select * from public.cem_question_occurrences where question_id = c.incoming_question_id loop
      if exists (select 1 from public.cem_question_occurrences
                  where cem_session_id = r.cem_session_id and question_id = v_target) then
        v_conflict := v_conflict + 1;
      else
        update public.cem_question_occurrences
           set question_id = v_target, match_method = 'fuzzy_confirmed', match_score = c.similarity,
               official_key = private.cem_map_key(
                 (select options from public.questions where id = c.incoming_question_id),
                 r.official_key,
                 (select options from public.questions where id = v_target))
         where cem_session_id = r.cem_session_id and question_id = r.question_id;
        if r.official_key is not null and private.cem_map_key(
             (select options from public.questions where id = c.incoming_question_id), r.official_key,
             (select options from public.questions where id = v_target)) is null then
          v_unmapped := v_unmapped + 1;
        end if;
        v_moved := v_moved + 1;
      end if;
    end loop;
    update public.questions set duplicate_of = v_target, is_active = false
     where id = c.incoming_question_id;
    -- inne otwarte pary tego samego pytania tracą sens
    update public.cem_dedup_candidates
       set status = 'different', decided_by = auth.uid(), decided_at = now()
     where incoming_question_id = c.incoming_question_id and id <> c.id and status = 'pending';
  else
    -- pytanie autorskie/uczelniane okazało się pytaniem CEM: wersja CEM jest główna,
    -- autorskie dostaje wskaźnik (nie wyłączamy go — decyzja należy do redakcji)
    update public.questions set duplicate_of = c.incoming_question_id
     where id = c.existing_question_id and duplicate_of is null;
  end if;

  update public.cem_dedup_candidates
     set status = 'same', decided_by = auth.uid(), decided_at = now()
   where id = p_candidate_id;
  perform public.refresh_cem_repeat_counts();

  return jsonb_build_object('status', 'same', 'przepiete', v_moved, 'konflikty', v_conflict,
                            'klucze_do_recznego_sprawdzenia', v_unmapped);
end;
$$;

-- klasyfikacja pytania z poczekalni do właściwego tematu
create or replace function public.cem_classify_question(
  p_question_id text, p_topic_id text, p_activate boolean default false
) returns void language plpgsql security definer set search_path = '' as $$
declare
  v_old text;
begin
  if not private.is_admin_or_moderator(auth.uid()) then
    raise exception 'tylko admin';
  end if;
  if exists (select 1 from public.topics where id = p_topic_id and is_inbox) then
    raise exception 'temat docelowy nie moze byc poczekalnia';
  end if;
  select topic_id into v_old from public.questions where id = p_question_id and source = 'cem';
  if v_old is null then raise exception 'brak pytania CEM %', p_question_id; end if;

  update public.questions
     set topic_id = p_topic_id,
         is_active = case when p_activate then true else is_active end
   where id = p_question_id;
  perform public.refresh_topic_counts(array[v_old, p_topic_id]);
end;
$$;

revoke all on function public.import_cem_sheet_v2(text, jsonb, text, real) from public, anon;
revoke all on function public.import_cem_sheet(text, text, text, jsonb) from public, anon;
revoke all on function public.cem_resolve_dedup(bigint, boolean) from public, anon;
revoke all on function public.cem_classify_question(text, text, boolean) from public, anon;
grant execute on function public.import_cem_sheet_v2(text, jsonb, text, real) to authenticated, service_role;
grant execute on function public.import_cem_sheet(text, text, text, jsonb) to authenticated, service_role;
grant execute on function public.cem_resolve_dedup(bigint, boolean) to authenticated, service_role;
grant execute on function public.cem_classify_question(text, text, boolean) to authenticated, service_role;
