#!/usr/bin/env python3
"""Próbka do ślepej recenzji partii: wszystkie `do-recenzji:` + losowe 10% pozostałych (min. 3).
  python3 tools/probka.py <p> [--all]     → recenzja/<p>/etap1.txt (bez klucza i bloków)
                                           recenzja/<p>/etap2.txt (klucz + bloki, bez PROJEKT)
                                           recenzja/<p>/probka.json (ID, klucze — tylko dla koordynatora)
"""
import json, math, os, random, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_build import split_blocks, parse_fields
p = sys.argv[1]
full = [json.loads(l) for l in open(f"{ROOT}/out/{p}.full.jsonl", encoding="utf-8") if l.strip()]
flag = {}
for blk in split_blocks(open(f"{ROOT}/praca/{p}.txt", encoding="utf-8").read()):
    f = parse_fields(blk)
    m = re.findall(r"(?m)^do-recenzji:\s*(.*)$", f.get("PROJEKT", ""))
    if m:
        flag[f.get("ID", "").strip()] = m
if "--all" in sys.argv:
    pick = [r["id"] for r in full]
else:
    rest = [r["id"] for r in full if r["id"] not in flag]
    rnd = random.Random(f"ped-{p}")
    k = max(3, math.ceil(0.10 * len(full)))
    pick = sorted(set(flag) | set(rnd.sample(rest, min(k, len(rest)))))
rows = [r for r in full if r["id"] in pick]
d = f"{ROOT}/recenzja/{p}"
os.makedirs(d, exist_ok=True)
e1, e2 = [], []
for r in rows:
    q = [f"ID: {r['id']}", f"TEMAT: {r['topic']}", "", r["text"], ""] + [f"{o['id'].upper()}. {o['text']}" for o in r["options"]]
    e1.append("\n".join(q))
    b = r["blocks"]
    s = q + ["", f"KLUCZ: {r['correct_option_id']}", f"ZASADA: {b.get('takeaway','')}"]
    if b.get("correctReason"):
        s += ["WYJAŚNIENIE:", b["correctReason"]]
    pv = b.get("pivot") or {}
    s.append(f"PIVOT: {pv.get('option') or pv.get('statement')} | {pv.get('criterion','')}")
    if b.get("distractors"):
        s.append("DLACZEGO-NIE:")
        s += [f"{k}: {v}" for k, v in sorted(b["distractors"].items())]
    if b.get("statements"):
        s.append("STWIERDZENIA:")
        s += [f"{st['number']} | {'P' if st['isTrue'] else 'F'} | {st['label']} | {st['rationale']}" + (f" | {st['correction']}" if st.get("correction") else "") for st in b["statements"]]
    if b.get("trap"):
        s.append(f"PUŁAPKA: {b['trap']}")
    if b.get("contrast"):
        s.append("KONTRAST:")
        s += ["| " + " | ".join(row) + " |" for row in b["contrast"]]
    e2.append("\n".join(s))
open(f"{d}/etap1.txt", "w", encoding="utf-8").write("\n\n---\n\n".join(e1) + "\n")
open(f"{d}/etap2.txt", "w", encoding="utf-8").write("\n\n---\n\n".join(e2) + "\n")
json.dump({"ids": pick, "flag": flag, "keys": {r["id"]: r["correct_option_id"] for r in rows}},
          open(f"{d}/probka.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{p}: próbka {len(pick)} (do-recenzji {len(flag)}) z {len(full)}")
