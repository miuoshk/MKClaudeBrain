"""Łatka chapter_sections po zmianie treści rozdziałów (README obok).

gen_patch.py zmienia tylko notes; importer trzyma też w chapter_sections hash każdej sekcji,
question_ids i reading_seconds. Ten skrypt porównuje pola wyliczone z repo (sections.ts)
ze zrzutem z bazy i składa UPDATE tylko dla różnic. Kotwice muszą być te same (inaczej pełny import).

Użycie:
  npx tsx scripts/podrecznik/latki/sections.ts content/*/podrecznik/*.md > /tmp/secs_repo.json
  # zrzut z bazy: select json_agg(json_build_array(note_id,anchor,content_hash,
  #   array_to_string(question_ids,','),weight,reading_seconds)) from chapter_sections where is_active
  python3 scripts/podrecznik/latki/sections_patch.py /tmp/secs_repo.json secs_db.json <prefiks>
"""
import json, sys

repo = {(r[0], r[1]): r for r in json.load(open(sys.argv[1]))}
db = {(r[0], r[1]): r for r in json.load(open(sys.argv[2]))}
notes = {k[0] for k in repo}
missing = [k for k in db if k[0] in notes and k not in repo] + [k for k in repo if k not in db]
if missing:
    raise SystemExit(f"inne kotwice niż w bazie (potrzebny pełny import): {missing[:5]}")

def q(s):
    return "$zq$" + s + "$zq$"

stmts = []
for k, r in sorted(repo.items()):
    d = db[k]
    sets = []
    if r[2] != d[2]:
        sets.append(f"content_hash={q(r[2])}")
    if r[3] != d[3]:
        arr = ",".join(q(x) for x in r[3].split(",") if x)
        sets.append(f"question_ids=array[{arr}]::text[]" if arr else "question_ids='{}'::text[]")
    if r[6] != d[5]:
        sets.append(f"reading_seconds={int(r[6])}")
    if sets:
        stmts.append(f"update public.chapter_sections set {', '.join(sets)}, updated_at=now() "
                     f"where note_id={q(k[0])} and anchor={q(k[1])} and is_active;")

chunks, cur = [], []
for s in stmts:
    if sum(len(x) for x in cur) + len(s) > 40000:
        chunks.append(cur); cur = []
    cur.append(s)
if cur:
    chunks.append(cur)
for i, c in enumerate(chunks, 1):
    open(f"{sys.argv[3]}-sekcje-{i:02d}.sql", "w").write("begin;\n" + "\n".join(c) + "\ncommit;\n")
print(len(stmts), "sekcji,", len(chunks), "plików")
