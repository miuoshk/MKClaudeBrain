#!/usr/bin/env python3
"""Porównuje stan bazy po wsadzie z plikami out/*.full.jsonl (1:1).

  python3 tools/porownaj_po_wsadzie.py <plik-wyniku-execute_sql.txt>

Wynik zapytania musi zawierać jsonb_agg obiektów: id, text, options, correct_option_id,
explanation_blocks, explanation_legacy_present, blocks_status, blocks_source.
"""
import glob, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
raw = open(sys.argv[1], encoding="utf-8").read()
try:
    raw = json.loads(raw)["result"]
except Exception:
    pass
a = raw.index('[{"'); b = raw.rindex("</untrusted-data")
db = {r["id"]: r for r in json.loads(raw[a:b].strip())[0]["rows"]}
want = {}
for fn in sorted(glob.glob(f"{ROOT}/out/p*.full.jsonl")):
    for l in open(fn, encoding="utf-8"):
        if l.strip():
            r = json.loads(l); want[r["id"]] = r
bad = []
for i, w in want.items():
    d = db.get(i)
    if not d:
        bad.append((i, "brak w bazie")); continue
    if d["text"].strip() != w["text"].strip(): bad.append((i, "text"))
    if [(o["id"], o["text"]) for o in d["options"]] != [(o["id"], o["text"]) for o in w["options"]]: bad.append((i, "options"))
    if d["correct_option_id"] != w["correct_option_id"]: bad.append((i, "klucz"))
    if d["explanation_blocks"] != w["blocks"]: bad.append((i, "blocks"))
    if not d.get("legacy_ok"): bad.append((i, "explanation_legacy pusty"))
    if d.get("blocks_source") != "writer": bad.append((i, "blocks_source"))
nowe = [i for i in db if i not in want]
print(f"w plikach: {len(want)}, w bazie (ORT aktywne): {len(db)}, rozjazdy: {len(bad)}, bez bloków z tej sesji: {len(nowe)}")
for x in bad[:80]: print("  ", *x)
if nowe: print("  bez wsadu:", nowe[:40])
open(f"{ROOT}/data/rozjazdy.txt", "w").write("\n".join(i for i, _ in bad) + "\n")
