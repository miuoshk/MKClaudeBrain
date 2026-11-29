#!/usr/bin/env python3
"""Zbiorcze liczby do raportu: orginał vs stan końcowy (out/*.full.jsonl)."""
import glob, json, os, re, sys, collections, statistics
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_contract import parse_option_set
orig = {r["id"]: r for r in json.load(open(f"{ROOT}/data/ort_all.json", encoding="utf-8"))}
fin = {}
for fn in sorted(glob.glob(f"{ROOT}/out/p*.full.jsonl")):
    for l in open(fn, encoding="utf-8"):
        if l.strip():
            r = json.loads(l); fin[r["id"]] = r
STMT = re.compile(r"^\s*(\d+)[).]\s+\S")
def stats(rows, keyf, optsf, textf):
    c = collections.Counter()
    for r in rows:
        opts = optsf(r); key = keyf(r)
        L = {o["id"]: len(o["text"].strip()) for o in opts}
        mx = max(v for k, v in L.items() if k != key)
        if L[key] >= mx: c["klucz najdłuższy/ex aequo"] += 1
        kt = [o["text"] for o in opts if o["id"] == key][0]
        if re.match(r"\s*wszystkie", kt, re.I): c["klucz „wszystkie wymienione”"] += 1
        if any(re.match(r"\s*żadn", o["text"], re.I) for o in opts): c["opcja „żadne z wymienionych”"] += 1
        nums = [int(re.match(r"\s*(\d+)", l).group(1)) for l in textf(r).splitlines() if STMT.match(l)]
        if nums:
            c["zestawieniowe"] += 1
            sets = [set(parse_option_set(o["text"], nums) or ()) for o in opts]
            ks = set(parse_option_set(kt, nums) or ())
            cnt = collections.Counter(x for s in sets for x in s)
            if ks and {x for x, v in cnt.items() if v >= 3} == ks: c["zestaw: klucz z heurystyki częstości"] += 1
    return c
a = stats(orig.values(), lambda r: r["correct_option_id"], lambda r: r["options"], lambda r: r["text"])
b = stats(fin.values(), lambda r: r["correct_option_id"], lambda r: r["options"], lambda r: r["text"])
print(f"pytań: oryginał {len(orig)}, stan końcowy {len(fin)}")
for k in sorted(set(a) | set(b)):
    print(f"  {k}: {a.get(k,0)} → {b.get(k,0)}")
ch_text = sum(1 for i, r in fin.items() if r["text"].strip() != orig[i]["text"].strip())
ch_opt = sum(1 for i, r in fin.items() if [o["text"].strip() for o in r["options"]] != [o["text"].strip() for o in orig[i]["options"]])
ch_key = sum(1 for i, r in fin.items() if r["correct_option_id"] != orig[i]["correct_option_id"])
ch_any = sum(1 for i, r in fin.items() if r["text"].strip() != orig[i]["text"].strip() or [o["text"].strip() for o in r["options"]] != [o["text"].strip() for o in orig[i]["options"]] or r["correct_option_id"] != orig[i]["correct_option_id"])
print(f"zmieniona treść: {ch_any} (trzon {ch_text}, opcje {ch_opt}, litera klucza {ch_key})")
types = collections.Counter(r["blocks"]["questionType"] for r in fin.values())
print("typy bloków:", dict(types))
traps = sum(1 for r in fin.values() if r["blocks"].get("trap")); con = sum(1 for r in fin.values() if r["blocks"].get("contrast"))
print(f"z Pułapką: {traps}, z Kontrastem: {con}")
keys = collections.Counter(r["correct_option_id"] for r in fin.values())
print("rozkład kluczy:", {k: f"{v} ({100*v/len(fin):.1f}%)" for k, v in sorted(keys.items())})
missing = [i for i in orig if i not in fin]
print("bez bloków (konflikty / brak):", missing)
