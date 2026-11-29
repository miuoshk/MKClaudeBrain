-- 12: zapis zmian wdrożonych bezpośrednio (migracje cem_trgm_gist_knn_index, cem_knn_subject_rerank, cem_exam_stats_in_payload)
--  * indeks GiST na lower(questions.text) dla wyszukiwania najbliższych sąsiadów (operator <->)
--  * private.cem_knn_subject(text, options): 40 kandydatów z indeksu -> ranking po rdzeniu + opcjach -> głos 7 najlepszych
--  * get_cem_exam_sheet / save_cem_exam_answer zwracają cem_stats i cem_comments po odsłonięciu odpowiedzi
--  * v_question_cem_history zawiera difficulty_index per sesja
-- Pełne treści funkcji są w historii migracji Supabase (list_migrations); plik 11 zawiera aktualny import_cem_sheet_v2.

create index if not exists questions_text_trgm_gist on public.questions
  using gist (lower("text") extensions.gist_trgm_ops);

create or replace function private.cem_knn_subject(p_text text, p_options jsonb default null)
returns text language sql stable set search_path = '' as $$
  with cand as (
    select q0."text", q0.options, q0.topic_id
      from public.questions q0
      join public.topics t0 on t0.id = q0.topic_id
      join public.subjects s0 on s0.id = t0.subject_id
     where s0.product = any (private.cem_exam_products())
     order by lower(q0."text") operator(extensions.<->) lower(p_text)
     limit 40
  ), ranked as (
    select c.topic_id,
           extensions.similarity(public.question_search_doc(c."text", c.options),
                                 public.question_search_doc(p_text, coalesce(p_options, '[]'::jsonb))) as sim
      from cand c
     order by sim desc
     limit 7
  )
  select t.subject_id
    from ranked r join public.topics t on t.id = r.topic_id
   group by t.subject_id
   order by sum(r.sim) desc
   limit 1
$$;
