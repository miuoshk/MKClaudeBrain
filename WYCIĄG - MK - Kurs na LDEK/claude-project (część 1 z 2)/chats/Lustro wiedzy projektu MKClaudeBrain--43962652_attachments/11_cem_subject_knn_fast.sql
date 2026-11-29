-- 11 (zastępuje 10): przedmiot nowych pytań z arkusza: głos 7 najbliższych pytań z banku egzaminacyjnego + wygładzenie blokowe ±2
--     (najstarsze arkusze mają w banku pojedyncze dokładne dopasowania, więc samo sąsiedztwo nie wystarcza)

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
  v_offline int := 0;
  v_mq text;
  v_mkey text;
  v_hit_subjects jsonb;
  v_inferred int := 0;
  v_variants jsonb := '[]'::jsonb;
  v_prev_subj text;
  v_next_subj text;
  v_var record;
  v_labels jsonb := '{}'::jsonb;
  v_knn_item jsonb;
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

  -- przedmioty pytań dopasowanych na tym arkuszu (do wnioskowania przedmiotu nowych pytań z sąsiedztwa)
  select coalesce(jsonb_object_agg(num::text, subject_id), '{}'::jsonb) into v_hit_subjects
    from (
      select (i->>'number')::int as num,
             coalesce(
               (select t.subject_id from public.questions q
                  join public.topics t on t.id = q.topic_id
                  join public.subjects sj on sj.id = t.subject_id
                 where q.id = nullif(i->>'match_question_id', '') and not t.is_inbox),
               (select t.subject_id from public.questions q
                  join public.topics t on t.id = q.topic_id
                  join public.subjects sj on sj.id = t.subject_id
                 where q.content_hash_v3 = public.question_fingerprint_v3(i->>'text', i->'options')
                   and sj.product = any (private.cem_exam_products())
                 order by (q.source = 'cem') desc, q.is_active desc, q.id
                 limit 1)) as subject_id
        from jsonb_array_elements(p_items) i
    ) x
   where subject_id is not null;

  -- etykiety przedmiotu dla całego arkusza: dokładne dopasowania (waga 1.5) + głos 7 najbliższych pytań z banku (waga 1)
  select coalesce(jsonb_object_agg(key, jsonb_build_object('s', value, 'w', 1.5)), '{}'::jsonb)
    into v_labels from jsonb_each_text(v_hit_subjects);
  for v_knn_item in select value from jsonb_array_elements(p_items) loop
    continue when v_hit_subjects ? (v_knn_item->>'number');
    v_subject := private.cem_knn_subject(v_knn_item->>'text', v_knn_item->'options');
    if v_subject is not null then
      v_labels := v_labels || jsonb_build_object(v_knn_item->>'number', jsonb_build_object('s', v_subject, 'w', 1));
    end if;
  end loop;
  v_subject := null;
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
    v_qid := 'cem-' || v_ses.short_code || '-' || lpad(v_num::text, 3, '0');

    -- 1) dokładne trafienie po odcisku v2 (CEM ma pierwszeństwo, idziemy po duplicate_of)
    -- 0) dopasowanie policzone poza bazą (normalizator kombinacji itp.), z kluczem już w literach pytania docelowego
    v_mq := nullif(v_item->>'match_question_id', '');
    if v_mq is not null then
      select coalesce(q.duplicate_of, q.id) into v_mq
        from public.questions q
        join public.topics t on t.id = q.topic_id
        join public.subjects sj on sj.id = t.subject_id
       where q.id = v_mq and sj.product = any (private.cem_exam_products());
      if v_mq is null then
        raise exception 'match_question_id % przy nr % nie istnieje albo nie jest w przedmiocie egzaminacyjnym', v_item->>'match_question_id', v_num;
      end if;
      v_mkey := lower(nullif(v_item->>'match_key', ''));
      if v_mkey is not null and v_mkey not in ('a','b','c','d','e') then
        raise exception 'match_key poza a–e przy nr %', v_num;
      end if;
      perform private.cem_link_occurrence(p_cem_session_id, v_mq, v_num,
        coalesce(v_mkey, private.cem_map_key(v_opts, v_key, (select options from public.questions where id = v_mq))),
        v_voided, 'offline_match', nullif(v_item->>'match_score', '')::real);
      perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
      v_offline := v_offline + 1;
      continue;
    end if;

    v_hit_id := null; v_hit_src := null; v_hit_topic := null;
    select coalesce(q.duplicate_of, q.id) into v_hit_id
      from public.questions q
      join public.topics t on t.id = q.topic_id
      join public.subjects sj on sj.id = t.subject_id
     where q.content_hash_v3 = public.question_fingerprint_v3(v_stem, v_opts)
       and sj.product = any (private.cem_exam_products())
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
      perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
      continue;
    end if;

    -- 2) nowe pytanie CEM: przedmiot z pozycji -> domyślny -> przedmiot trafienia autorskiego
    -- wariant: ten sam rdzeń, ta sama treść poprawnej odpowiedzi, >= 60% wspólnych opcji -> to samo pytanie CEM
    if v_hit_id is null and v_key is not null then
      select q.id, q.options, private.cem_option_jaccard(q.options, v_opts) as jac into v_var
        from public.questions q
        join public.topics t on t.id = q.topic_id
        join public.subjects sj on sj.id = t.subject_id
       where q.stem_hash_v3 = md5(public.qstem_canon(v_stem))
         and sj.product = any (private.cem_exam_products())
         and q.source = 'cem' and q.duplicate_of is null and q.id <> v_qid
         and private.cem_map_key(v_opts, v_key, q.options) = q.correct_option_id
       order by private.cem_option_jaccard(q.options, v_opts) desc, q.is_active desc, q.id
       limit 1;
      if v_var.id is not null and v_var.jac >= 0.6 then
        perform private.cem_link_occurrence(p_cem_session_id, v_var.id, v_num,
          private.cem_map_key(v_opts, v_key, v_var.options), v_voided, 'variant_auto', v_var.jac::real);
        perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
        v_variants := v_variants || jsonb_build_object('number', v_num, 'id', v_var.id, 'wspolne_opcje', round(v_var.jac::numeric, 2));
        v_repeats := v_repeats + 1;
        continue;
      end if;
    end if;

    v_subject := coalesce(nullif(v_item->>'subject_id', ''), p_default_subject_id);
    if v_subject is null and v_hit_topic is not null then
      select t.subject_id into v_subject from public.topics t where t.id = v_hit_topic;
    end if;
    if v_subject is null then
      -- wygładzenie ±2 pozycje (arkusz jest ułożony blokami): własna etykieta x2, sąsiedzi wg wagi
      select l.value->>'s' into v_subject
        from jsonb_each(v_labels) l
       where abs(l.key::int - v_num) <= 4
       group by l.value->>'s'
       order by sum((l.value->>'w')::numeric * case when l.key::int = v_num then 2 else 1 end) desc
       limit 1;
      if v_subject is null then
        select value into v_prev_subj from jsonb_each_text(v_hit_subjects)
         where key::int < v_num order by key::int desc limit 1;
        select value into v_next_subj from jsonb_each_text(v_hit_subjects)
         where key::int > v_num order by key::int asc limit 1;
        v_subject := coalesce(v_prev_subj, v_next_subj);
      end if;
      if v_subject is not null then v_inferred := v_inferred + 1; end if;
    end if;
    if v_subject is null then
      raise exception 'nie wiem, do jakiego przedmiotu wrzucic pytanie nr % (podaj subject_id w pozycji albo p_default_subject_id)', v_num;
    end if;
    if not exists (select 1 from public.subjects s where s.id = v_subject
                    and s.product = any (private.cem_exam_products())) then
      raise exception 'przedmiot % nie jest przedmiotem egzaminacyjnym (nr %) — arkusze CEM nie trafiaja do przedmiotow szkolnych', v_subject, v_num;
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
      perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);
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
    perform private.cem_occurrence_meta(p_cem_session_id, v_num, v_item);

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
             (0.5 * extensions.similarity(lower(q."text"), lower(v_stem))
              + 0.5 * private.cem_option_jaccard(q.options, v_opts)) as sim
        from public.questions q
        join public.topics t on t.id = q.topic_id
        join public.subjects sj on sj.id = t.subject_id
       where lower(q."text") operator(extensions.%) lower(v_stem)
         and sj.product = any (private.cem_exam_products())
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
    'dopasowane_offline', v_offline,
    'przedmiot_z_sasiedztwa', v_inferred,
    'powtorki_z_bazy_cem', v_repeats,
    'warianty_scalone_auto', v_variants,
    'trafienia_w_autorskie_uczelniane', v_non_cem,
    'kandydaci_fuzzy', v_fuzzy,
    'konflikty', v_conflicts,
    'poczekalnie', to_jsonb(v_inboxes)
  );
end;
$$;
