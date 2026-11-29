-- 13: zapis zmian wdrożonych bezpośrednio po imporcie arkuszy (2026-11-05/06)
--  * cem_qopt_canon_keep_order: opcje cyfrowe ("3,2,1,5,4") zachowują KOLEJNOŚĆ — wcześniej sortowane,
--    przez co pytania „wskaż kolejność” sklejały różne opcje w jedną (26 pytań, błędne klucze)
--  * cem_map_key_prefer_exact: przy kilku opcjach o tym samym kanonie wygrywa dosłownie ta sama treść, potem ta sama litera
--  * poprawka 34 pozycji (fix2): ponowny import 15 pozycji LDEK + 19 pozycji LDEP (10 źle sparsowanych z PDF)
--  * ręcznie: cem-p10s1-100 (płynotok, Le Fort) wraca do chirurgii po reimporcie

create or replace function public.qopt_canon(p text) returns text
language sql immutable parallel safe set search_path = '' as $$
  select case when s ~ '^[0-9 ,;.]+$' and s ~ '[0-9]' then
    'N:' || (select string_agg(d, '|' order by ord)
               from regexp_split_to_table(btrim(regexp_replace(s, '[^0-9]+', ' ', 'g')), ' ') with ordinality t(d, ord)
              where d <> '')
  else public.qtext_norm(p) end
  from (select regexp_replace(lower(coalesce(p, '')),
          '(^|[^[:alpha:]])(tylko|wyłącznie|i|oraz|odpowiedzi?)(?=[^[:alpha:]]|$)', '\1 ', 'g') as s) x
$$;

-- content_hash_v3 przeliczony (drop + add generated as public.question_fingerprint_v3("text", options))
-- private.cem_map_key: order by (znormalizowana treść identyczna) desc, (ta sama litera) desc limit 1
-- Pełne treści w historii migracji Supabase (list_migrations).
