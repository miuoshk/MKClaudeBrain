#!/usr/bin/env python3
"""SQL poprawek treści + bloków dla grup p1–p8 → wsad3/pk-NN.sql (po ≤ 8 pytań) + wsad3/kontrola.md5

Każdy kawałek: BEGIN; DO-blok: dla każdego pytania sprawdza, że obecna treść (text, options, klucz)
= kopia z 10.10 (nikt jej nie ruszał), zapisuje question_edits (before/after) i jednym UPDATE
ustawia text, options, correct_option_id, explanation_blocks (trigger renderuje explanation,
constraint sprawdza kontrakt v3). Każdy UPDATE = 1 wiersz, inaczej RAISE i wycofanie kawałka. COMMIT;
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pgjson import md5

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rows = []
for g in [f"p{i}" for i in range(1, 9)]:
    content = {json.loads(l)["id"]: json.loads(l) for l in open(f"{root}/kolejka/{g}.jsonl") if l.strip()}
    for l in open(f"{root}/out/{g}.apply.jsonl"):
        a = json.loads(l)
        c = content[a["id"]]
        rows.append({"id": a["id"], "text": c["text"], "options": c["options"],
                     "correct_option_id": c["correct_option_id"], "blocks": a["blocks"]})
os.makedirs(f"{root}/wsad3", exist_ok=True)
with open(f"{root}/wsad3/kontrola.md5", "w") as fh:
    for r in rows:
        fh.write(f"{r['id']}\t{md5(r['blocks'])}\t{md5({'t': r['text'], 'o': r['options'], 'k': r['correct_option_id']})}\n")
n = 0
for k in range(0, len(rows), 8):
    ch = rows[k:k + 8]
    payload = json.dumps(ch, ensure_ascii=False, separators=(",", ":"))
    assert "$UFO$" not in payload
    name = f"pk-{k // 8 + 1:02d}"
    sql = f"""BEGIN;
DO $do$
DECLARE r record; q record; n int;
BEGIN
  FOR r IN SELECT * FROM jsonb_to_recordset($UFO${payload}$UFO$::jsonb)
           AS x(id text, text text, options jsonb, correct_option_id text, blocks jsonb) LOOP
    SELECT p.text, p.options, p.correct_option_id, p.explanation_blocks INTO q
      FROM public.questions p JOIN private.questions_backup_farm_uczelnia_20261010 b USING (id)
     WHERE p.id = r.id AND p.source = 'uczelnia'
       AND p.text = b.text AND p.options = b.options AND p.correct_option_id = b.correct_option_id;
    IF NOT FOUND THEN RAISE EXCEPTION '{name}: % — treść zmieniona od kopii albo brak wiersza', r.id; END IF;
    INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes)
    VALUES (r.id, NULL, 'batch', NULL, jsonb_build_object(
      'text', jsonb_build_object('before', q.text, 'after', r.text),
      'options', jsonb_build_object('before', q.options, 'after', r.options),
      'correct_option_id', jsonb_build_object('before', q.correct_option_id, 'after', r.correct_option_id),
      'explanation_blocks', jsonb_build_object('before', q.explanation_blocks, 'after', r.blocks),
      'source', 'converter', 'reason', 'poprawka pytań spornych i nieaktualnych 2026-10-10'));
    UPDATE public.questions
       SET text = r.text, options = r.options, correct_option_id = r.correct_option_id,
           explanation_blocks = r.blocks, blocks_source = 'converter', blocks_status = 'draft'
     WHERE id = r.id;
    GET DIAGNOSTICS n = ROW_COUNT;
    IF n <> 1 THEN RAISE EXCEPTION '{name}: % — zaktualizowano % wierszy', r.id, n; END IF;
  END LOOP;
END
$do$;
COMMIT;
"""
    open(f"{root}/wsad3/{name}.sql", "w").write(sql)
    n += 1
print(f"{len(rows)} pytań, {n} kawałków, max {max(os.path.getsize(f'{root}/wsad3/pk-{i:02d}.sql') for i in range(1, n + 1))} B")
