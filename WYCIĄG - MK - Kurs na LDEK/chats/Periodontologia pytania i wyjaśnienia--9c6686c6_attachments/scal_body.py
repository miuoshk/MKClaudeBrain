#!/usr/bin/env python3
"""Scala bloki UFO z praca/<p>.body.txt z nagłówkami eksportu.

  python3 narzedzia/scal_body.py <p>          # np. per-05

Wejście: kolejka/<p>.jsonl (+ opcjonalnie praca/<p>.fix.jsonl z poprawkami treści),
praca/<p>.body.txt (sekcje „=== <id>” z polami od ZASADA/WYJAŚNIENIE do końca PROJEKT).
Wyjście: praca/<p>.txt. ID, PYTANIE, opcje i KLUCZ pochodzą wyłącznie z eksportu
(po nałożeniu poprawek z .fix.jsonl, jeśli są). Pytania bez sekcji w body są pomijane.

Format praca/<p>.fix.jsonl (jedna linia = jedno pytanie, tylko zmieniane pola):
  {"id": "per-05-007", "text": "...", "options": [{"id":"a","text":"..."},...],
   "correct_option_id": "b", "powod": "krótko: co było źle i cytat [s.N]"}
"""
import json, os, re, subprocess, sys, tempfile

p = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
rows = [json.loads(l) for l in open(f"{root}/kolejka/{p}.jsonl", encoding="utf-8") if l.strip()]
fixp = f"{root}/praca/{p}.fix.jsonl"
fixed = []
if os.path.exists(fixp):
    fixes = {}
    for l in open(fixp, encoding="utf-8"):
        if l.strip():
            f = json.loads(l); fixes[f["id"]] = f
    for r in rows:
        f = fixes.get(r["id"])
        if f:
            for k in ("text", "options", "correct_option_id"):
                if k in f: r[k] = f[k]
            fixed.append(r["id"])
    unknown = [k for k in fixes if k not in {r["id"] for r in rows}]
    if unknown: sys.exit(f"BŁĄD: fix.jsonl z nieznanym ID: {unknown}")
src = tempfile.mktemp(suffix=".jsonl")
with open(src, "w", encoding="utf-8") as g:
    for r in rows: g.write(json.dumps(r, ensure_ascii=False) + "\n")
tmp = tempfile.mktemp(suffix=".txt")
subprocess.run([sys.executable, f"{root}/fabryka/scripts/ufo3_build.py", "export", src, "--out", tmp],
               check=True, capture_output=True)
heads, order = {}, []
for blk in open(tmp, encoding="utf-8").read().split("\n---\n"):
    m = re.search(r"^ID:\s*(\S+)", blk, re.M)
    if not m: continue
    k = re.search(r"^KLUCZ:.*$", blk, re.M)
    heads[m.group(1)] = blk[:k.end()].strip("\n")
    order.append(m.group(1))
body = {}
for sec in re.split(r"^=== ", open(f"{root}/praca/{p}.body.txt", encoding="utf-8").read(), flags=re.M):
    sec = sec.strip("\n")
    if not sec: continue
    qid, _, rest = sec.partition("\n")
    body[qid.strip()] = rest.strip("\n")
unknown = [q for q in body if q not in heads]
if unknown: sys.exit(f"BŁĄD: sekcje body z nieznanym ID: {unknown}")
out, skipped = [], []
for q in order:
    if q in body: out.append(heads[q] + "\n\n" + body[q] + "\n")
    else: skipped.append(q)
open(f"{root}/praca/{p}.txt", "w", encoding="utf-8").write("\n---\n\n".join(out))
print(f"scalono {len(out)} pytań → praca/{p}.txt; z poprawioną treścią: {fixed or '—'}; pominięte (brak w body): {skipped or '—'}")
