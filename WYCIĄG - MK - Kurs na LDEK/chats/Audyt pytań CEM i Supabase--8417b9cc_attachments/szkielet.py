#!/usr/bin/env python3
"""Szkielet pliku praca/<p>.txt z kolejki (nagłówki pytań + puste pola UFO).

  python3 tools/szkielet.py <p>      → scratch/<p>/szkielet.txt

Trzon, opcje i ID są przepisane maszynowo z kolejki — kopiuj je z szkieletu,
nie przepisuj ręcznie. Pola UFO (ZASADA…PROJEKT) wypełniasz sam.
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_contract import parse_option_set

p = sys.argv[1]
rows = [json.loads(l) for l in open(f"{ROOT}/kolejka/{p}.jsonl", encoding="utf-8") if l.strip()]
STMT = re.compile(r"^\s*(\d+)[).]\s+(.*\S)\s*$")
out = []
for r in rows:
    nums = [int(m.group(1)) for m in (STMT.match(l) for l in r["text"].splitlines()) if m]
    is_set = bool(nums) and all(parse_option_set(o["text"], nums) for o in r["options"])
    one = lambda s: re.sub(r"\s+", " ", s).strip()
    stem = "\n".join(l for l in r["text"].splitlines() if l.strip())
    L = [f"ID: {r['id']}", f"TEMAT: {r.get('topic_id') or 'CHS-??'}",
         f"TYP: {'T-OCEN' if is_set else 'T-UZUP'}", "", "PYTANIE:", stem, ""]
    L += [f"{o['id'].upper()}. {one(o['text'])}" for o in r["options"]]
    L += ["", f"KLUCZ: {r.get('correct_option_id') or '?'}", "", "ZASADA: ", "WYJAŚNIENIE:", ""]
    if is_set:
        L += ["PIVOT: ", "STWIERDZENIA:"] + [f"{n} | ? | | " for n in nums]
    else:
        L += ["PIVOT: ", "DLACZEGO-NIE:"] + [f"{o['id']}: " for o in r["options"] if o["id"] != r.get("correct_option_id")]
    L += ["PUŁAPKA: ", "", "PROJEKT:", "dowód: "]
    out.append("\n".join(L))
os.makedirs(f"{ROOT}/scratch/{p}", exist_ok=True)
open(f"{ROOT}/scratch/{p}/szkielet.txt", "w", encoding="utf-8").write("\n\n---\n\n".join(out) + "\n")
print(f"{len(rows)} pytań → scratch/{p}/szkielet.txt (zestawy rozpoznane: {sum('T-OCEN' in x for x in out)})")
