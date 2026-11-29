#!/usr/bin/env python3
"""Generuje jeden plik SQL na temat: poprawki treści (fix.jsonl) + wsad bloków v3, w jednej transakcji.

  python3 narzedzia/gen_push_sql.py per-05   → push/per-05.sql

Kolejność w bloku DO: (1) dla każdego pytania z fix.jsonl wpis do question_edits (before/after)
i UPDATE text/options/correct_option_id; (2) apply_explanation_blocks(batch,'writer',false).
Każde odrzucenie (not_found / invalid_blocks) → RAISE → cała transakcja tematu się wycofuje.
"""
import json, os, sys

p = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
apply_rows = [json.loads(l) for l in open(f"{root}/out/{p}.apply.jsonl", encoding="utf-8") if l.strip()]
batch = [{"id": r["id"], "blocks": r["blocks"], "refs": r.get("refs", [])} for r in apply_rows]
fixes = []
fp = f"{root}/praca/{p}.fix.jsonl"
if os.path.exists(fp):
    for l in open(fp, encoding="utf-8"):
        if l.strip():
            f = json.loads(l)
            fixes.append({k: f[k] for k in ("id", "text", "options", "correct_option_id", "powod") if k in f})
ids = {r["id"] for r in batch}
missing = [f["id"] for f in fixes if f["id"] not in ids]
if missing: sys.exit(f"BŁĄD: poprawki bez bloków: {missing}")
for s in (json.dumps(batch, ensure_ascii=False), json.dumps(fixes, ensure_ascii=False)):
    if "$UFO$" in s: sys.exit("BŁĄD: znacznik $UFO$ w treści")
fix_json = json.dumps(fixes, ensure_ascii=False)
batch_json = json.dumps(batch, ensure_ascii=False)
sql = f"""DO $do$
DECLARE
  f jsonb; r jsonb; res jsonb; n int := 0;
BEGIN
  FOR f IN SELECT value FROM jsonb_array_elements($UFO${fix_json}$UFO$::jsonb) LOOP
    INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes)
    SELECT q.id, NULL, 'batch', NULL, jsonb_build_object(
      'content', jsonb_build_object(
        'before', jsonb_build_object('text', q.text, 'options', q.options, 'correct_option_id', q.correct_option_id),
        'after', jsonb_build_object('text', coalesce(f->>'text', q.text), 'options', coalesce(f->'options', q.options),
                                    'correct_option_id', coalesce(f->>'correct_option_id', q.correct_option_id))),
      'reason', f->>'powod', 'source', 'audyt-perio-2026-10')
    FROM public.questions q WHERE q.id = f->>'id';
    UPDATE public.questions q SET
      text = coalesce(f->>'text', q.text),
      options = coalesce(f->'options', q.options),
      correct_option_id = coalesce(f->>'correct_option_id', q.correct_option_id)
    WHERE q.id = f->>'id';
    IF NOT FOUND THEN RAISE EXCEPTION 'fix: brak pytania %', f->>'id'; END IF;
  END LOOP;
  res := public.apply_explanation_blocks($UFO${batch_json}$UFO$::jsonb, 'writer', false);
  FOR r IN SELECT value FROM jsonb_array_elements(res->'results') LOOP
    IF r->>'status' <> 'applied' THEN RAISE EXCEPTION 'blocks: % %', r->>'id', r->>'reason'; END IF;
    n := n + 1;
  END LOOP;
  IF n <> {len(batch)} THEN RAISE EXCEPTION 'blocks: applied % of {len(batch)}', n; END IF;
END
$do$;
"""
os.makedirs(f"{root}/push", exist_ok=True)
open(f"{root}/push/{p}.sql", "w", encoding="utf-8").write(sql)
print(f"push/{p}.sql: {len(fixes)} poprawek treści, {len(batch)} bloków, {len(sql)} znaków")
