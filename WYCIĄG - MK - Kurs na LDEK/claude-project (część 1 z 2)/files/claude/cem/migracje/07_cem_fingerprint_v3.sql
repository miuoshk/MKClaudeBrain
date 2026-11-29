-- 07: odcisk v3 — kanoniczna postać pytań CEM, żeby arkusz („1,2,5.”) i bank („1, 2 i 5”) dawały ten sam odcisk

-- opcja kanoniczna: zestawy numerów -> posortowane cyfry; reszta -> qtext_norm
create or replace function public.qopt_canon(p text)
returns text language sql immutable parallel safe set search_path = '' as $$
  select case
    when s ~ '^[0-9 ,;.]+$' and s ~ '[0-9]' then
      'N:' || (select string_agg(d, '|' order by d::int)
                 from regexp_split_to_table(btrim(regexp_replace(s, '[^0-9]+', ' ', 'g')), ' ') d
                where d <> '')
    else public.qtext_norm(p)
  end
  from (select regexp_replace(lower(coalesce(p, '')),
                 '(^|[^[:alpha:]])(tylko|wyłącznie|i|oraz|odpowiedzi?)(?=[^[:alpha:]]|$)', '\1 ', 'g') as s) x
$$;

-- rdzeń kanoniczny: bez końcówki „Prawidłowa odpowiedź to:”
create or replace function public.qstem_canon(p text)
returns text language sql immutable parallel safe set search_path = '' as $$
  select public.qtext_norm(regexp_replace(coalesce(p, ''), '\s*prawidłowa\s+odpowiedź\s+to\s*:?\s*$', '', 'i'))
$$;

create or replace function public.question_fingerprint_v3(p_text text, p_options jsonb)
returns text language sql immutable parallel safe set search_path = '' as $$
  select md5(
    public.qstem_canon(p_text) || '#' ||
    coalesce((
      select string_agg(public.qopt_canon(o->>'text'), '|' order by public.qopt_canon(o->>'text'))
      from jsonb_array_elements(
        case when jsonb_typeof(p_options) = 'array' then p_options else '[]'::jsonb end
      ) o
    ), '')
  )
$$;

alter table public.questions
  add column if not exists content_hash_v3 text
  generated always as (public.question_fingerprint_v3("text", options)) stored;
create index if not exists questions_content_hash_v3_idx on public.questions (content_hash_v3);

-- mapowanie liter po opcji kanonicznej (obejmuje „1,2,5.” vs „1, 2 i 5”)
create or replace function private.cem_map_key(p_sheet_options jsonb, p_sheet_key text, p_target_options jsonb)
returns text language sql immutable set search_path = '' as $$
  select t->>'id'
    from jsonb_array_elements(p_target_options) t
   where public.qopt_canon(t->>'text') = (
           select public.qopt_canon(s->>'text') from jsonb_array_elements(p_sheet_options) s
            where lower(s->>'id') = lower(p_sheet_key) limit 1)
   limit 1
$$;
