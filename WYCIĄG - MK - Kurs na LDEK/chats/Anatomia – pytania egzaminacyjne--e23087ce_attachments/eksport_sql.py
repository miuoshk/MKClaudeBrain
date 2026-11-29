#!/usr/bin/env python3
"""Drukuje SELECT eksportujący jedną partię anatomii (np. kon-2) jako wiersze JSONL.

  python3 tools/eksport_sql.py kon-2

Wynik zapytania (kolumna `j`, jeden wiersz = jedno pytanie) zapisujesz 1:1 do
kolejka/<p>.jsonl, a potem sprawdzasz: python3 tools/kolejka_check.py <p>
Pole `h` = md5 trzonu, opcji i klucza liczony w bazie; kolejka_check liczy to samo lokalnie.
"""
import sys

p = sys.argv[1]
code, part = p.rsplit("-", 1)
SQL = f"""with a as (select q.*, row_number() over (partition by topic_id order by id) rn,
  count(*) over (partition by topic_id) n
  from public.questions q where topic_id = 'ANA-{code.upper()}' and is_active),
b as (select *, ceil(n/ceil(n/50.0)) sz from a)
select json_build_object('id', id, 'topic_id', topic_id, 'text', text, 'options', options,
  'correct_option_id', correct_option_id, 'explanation', explanation, 'source_exam', source_exam,
  'h', md5(text || chr(31) || (select string_agg(o->>'id' || chr(30) || (o->>'text'), chr(29) order by o->>'id')
        from jsonb_array_elements(options) o) || chr(31) || correct_option_id))::text j
from b where ceil(rn/sz)::int = {int(part)} order by id"""
print(" ".join(SQL.split()))
