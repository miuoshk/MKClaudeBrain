#!/usr/bin/env python3
"""Losuje próbkę do ślepej recenzji i robi arkusze.

  python3 tools/slepa_prep.py --n-groups 5 --frac 0.15

Wejście: out/*.full.jsonl, praca/*.txt. Do próbki zawsze trafiają pytania ze zmienionym kluczem,
potem losowo zmienione treści i reszta, łącznie ok. frac całości.
Wyjście: slepa/g<k>-arkusz.md (bez kluczy i bloków), slepa/g<k>-pelne.txt (pełne bloki z praca/,
bez PIVOT), slepa/g<k>-ids.txt.
"""
import argparse, glob, json, os, random, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_build import split_blocks, parse_fields
ap = argparse.ArgumentParser(); ap.add_argument("--n-groups", type=int, default=5); ap.add_argument("--frac", type=float, default=0.15)
ap.add_argument("--seed", type=int, default=22)
a = ap.parse_args()
random.seed(a.seed)
orig = {r["id"]: r for r in json.load(open(f"{ROOT}/data/ort_all.json", encoding="utf-8"))}
full = {}
for fn in sorted(glob.glob(f"{ROOT}/out/p*.full.jsonl")):
    for l in open(fn, encoding="utf-8"):
        if l.strip():
            r = json.loads(l); full[r["id"]] = r
blocks_txt = {}
for fn in sorted(glob.glob(f"{ROOT}/praca/p*.txt")):
    for b in split_blocks(open(fn, encoding="utf-8").read()):
        m = re.search(r"^ID:\s*(\S+)", b, re.M)
        if m: blocks_txt[m.group(1)] = b
key_changed = [i for i, r in full.items() if r["correct_option_id"] != orig[i]["correct_option_id"]]
content_changed = [i for i, r in full.items() if i not in key_changed and (
    r["text"].strip() != orig[i]["text"].strip() or [x["text"].strip() for x in r["options"]] != [x["text"].strip() for x in orig[i]["options"]])]
rest = [i for i in full if i not in key_changed and i not in content_changed]
target = round(a.frac * len(full))
sample = list(key_changed)
pool_c = random.sample(content_changed, min(len(content_changed), max(0, (target - len(sample)) * 2 // 3)))
sample += pool_c
sample += random.sample(rest, min(len(rest), max(0, target - len(sample))))
random.shuffle(sample)
os.makedirs(f"{ROOT}/slepa", exist_ok=True)
groups = [sorted(sample[k::a.n_groups]) for k in range(a.n_groups)]
for k, g in enumerate(groups, 1):
    with open(f"{ROOT}/slepa/g{k}-arkusz.md", "w", encoding="utf-8") as f:
        for i in g:
            r = full[i]
            f.write(f"### {i}\n\n{r['text'].strip()}\n\n" + "\n".join(f"{o['id'].upper()}. {o['text']}" for o in r["options"]) + "\n\n")
    with open(f"{ROOT}/slepa/g{k}-pelne.txt", "w", encoding="utf-8") as f:
        for i in g:
            b = re.sub(r"(?m)^PIVOT:.*$\n?", "", blocks_txt[i])
            f.write(b.strip() + "\n\n---\n\n")
    open(f"{ROOT}/slepa/g{k}-ids.txt", "w").write("\n".join(g) + "\n")
print(f"pytań w buildach: {len(full)}; klucz zmieniony: {len(key_changed)}; treść zmieniona: {len(content_changed)}; próbka: {len(sample)} w {a.n_groups} grupach")
