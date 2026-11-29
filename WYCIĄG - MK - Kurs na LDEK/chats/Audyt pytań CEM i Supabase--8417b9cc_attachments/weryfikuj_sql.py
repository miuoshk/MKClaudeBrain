#!/usr/bin/env python3
"""SELECT weryfikujący wsad: porównuje bazę z lokalnym JSONL (hash trzonu, opcji, klucz, temat,
md5 Zasady i Wyjaśnienia). Wynik ma mieć ZERO wierszy.

  python3 tools/weryfikuj_sql.py cem wsad/cem_final.jsonl [--from N --to M]
  python3 tools/weryfikuj_sql.py own wsad/own_final.jsonl [--from N --to M]
"""
import argparse, hashlib, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hashe import text_hash, opt_hash

ap = argparse.ArgumentParser()
ap.add_argument("mode", choices=["cem", "own"]); ap.add_argument("jsonl")
ap.add_argument("--from", dest="a", type=int, default=0); ap.add_argument("--to", dest="b", type=int, default=10**9)
a = ap.parse_args()
rows = [json.loads(l) for l in open(a.jsonl, encoding="utf-8") if l.strip()][a.a:a.b]
md5 = lambda s: hashlib.md5((s or "").encode()).hexdigest()
col = "source_code" if a.mode == "cem" else "id"
vals = ", ".join(
    f"('{r['id']}', '{text_hash(r['text'])}', '{opt_hash(r['options'])}', '{r['correct_option_id']}', '{r['topic']}', "
    f"'{md5(r['blocks'].get('takeaway'))}', '{md5(r['blocks'].get('correctReason'))}')" for r in rows)
OH = ("md5(lower(regexp_replace((select string_agg(o->>'id'||(o->>'text'),'' order by o->>'id') "
      "from jsonb_array_elements(q.options) o),'[^[:alnum:]]+','','g')))")
print(f"with v(k, th, oh, key, t, ta, cr) as (values {vals}) "
      f"select v.k, q.id, q.id is null as brak, q.content_hash <> v.th as trzon, {OH} <> v.oh as opcje, "
      f"q.correct_option_id <> v.key as klucz, q.topic_id <> v.t as temat, "
      f"md5(coalesce(q.explanation_blocks->>'takeaway','')) <> v.ta as zasada, "
      f"md5(coalesce(q.explanation_blocks->>'correctReason','')) <> v.cr as wyjasnienie "
      f"from v left join questions q on q.{col} = v.k and q.is_active "
      f"where q.id is null or q.content_hash <> v.th or {OH} <> v.oh or q.correct_option_id <> v.key or q.topic_id <> v.t "
      f"or md5(coalesce(q.explanation_blocks->>'takeaway','')) <> v.ta or md5(coalesce(q.explanation_blocks->>'correctReason','')) <> v.cr;")
