#!/usr/bin/env python3
"""Generuje SQL wsadu dla partii + plik kontrolny md5.

  python3 narzedzia/gen_wsad.py <p>   → wsad/<p>.sql, wsad/<p>.md5

SQL: BEGIN; DO-blok (kontrola stanu przed, apply_explanation_blocks bez dry-run,
kontrola: każdy wiersz 'applied', liczba = N; inaczej RAISE → całość wycofana); COMMIT;
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pgjson import md5

p = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = [json.loads(l) for l in open(f"{root}/out/{p}.apply.jsonl", encoding="utf-8") if l.strip()]
batch = [{"id": r["id"], "blocks": r["blocks"]} for r in rows]
payload = json.dumps(batch, ensure_ascii=False, separators=(",", ":"))
tag = next(t for t in ("$UFO$", "$UFO1$", "$UFO2$") if t not in payload)
ids = ",".join("'" + r["id"].replace("'", "''") + "'" for r in rows)
n = len(rows)
assert n <= 50
sql = f"""BEGIN;
DO $do$
DECLARE j jsonb; bad int; pre int;
BEGIN
  SELECT count(*) INTO pre FROM public.questions
   WHERE id IN ({ids}) AND source = 'uczelnia' AND explanation_blocks IS NULL;
  IF pre <> {n} THEN RAISE EXCEPTION 'partia {p}: stan przed % zamiast {n}', pre; END IF;
  j := public.apply_explanation_blocks({tag}{payload}{tag}::jsonb, 'converter', false);
  SELECT count(*) INTO bad FROM jsonb_array_elements(j->'results') x WHERE x->>'status' <> 'applied';
  IF bad > 0 OR jsonb_array_length(j->'results') <> {n} THEN
    RAISE EXCEPTION 'partia {p}: % odrzuconych: %', bad, j->'results';
  END IF;
END
$do$;
COMMIT;
"""
os.makedirs(f"{root}/wsad", exist_ok=True)
open(f"{root}/wsad/{p}.sql", "w", encoding="utf-8").write(sql)
with open(f"{root}/wsad/{p}.md5", "w") as fh:
    for r in rows:
        fh.write(f"{r['id']}\t{md5(r['blocks'])}\n")
check = (f"select string_agg(id||':'||md5(explanation_blocks::text)||':'||blocks_status||':'||"
         f"(explanation like '**Poprawna odpowiedź:**%')::text, ',' order by id) from public.questions where id in ({ids});")
open(f"{root}/wsad/{p}.check.sql", "w", encoding="utf-8").write(check + "\n")
print(f"{p}: {n} pytań, SQL {len(sql)} zn.")
