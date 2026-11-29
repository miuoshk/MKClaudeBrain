#!/usr/bin/env python3
"""Składa out/*.full.jsonl → out/final.jsonl, kontrola treści vs oryginał CEM i spójności."""
import glob, json, re, sys, unicodedata, collections
sys.path.insert(0, '/home/claude/zach/tools')
from ufo3_contract import validate_blocks

R = '/home/claude/zach'
orig = {i['code']: i for i in json.load(open(f'{R}/work/items_raw.json'))}
praca = {}
for f in glob.glob(f'{R}/praca/*.txt'):
    for b in re.split(r'(?m)^---\s*$', open(f).read()):
        m = re.search(r'(?m)^ID:\s*(\S+)', b)
        if m: praca[m.group(1)] = b

def clean(s):
    s = unicodedata.normalize('NFC', s)
    s = re.sub(r'[̀-ͯ]', '', unicodedata.normalize('NFD', s))
    return unicodedata.normalize('NFC', s).replace('"', '”')

def deep(o):
    if isinstance(o, str): return clean(o)
    if isinstance(o, list): return [deep(x) for x in o]
    if isinstance(o, dict): return {k: deep(v) for k, v in o.items()}
    return o

NOIMG = {'CEM-ZAC-495', 'CEM-ZAC2-097'}
rows = []; problems = []
for f in sorted(glob.glob(f'{R}/out/[ze][0-9].full.jsonl')):
    for l in open(f):
        r = json.loads(l)
        r = deep(r)
        o = orig.get(r['id'])
        if not o: problems.append(f"{r['id']}: brak w oryginale"); continue
        if not re.fullmatch(r'(ZAC-(0[1-9]|1\d|2[0-3])|END-(0[1-9]|1\d|2[0-4]))', r['topic']):
            problems.append(f"{r['id']}: zły temat {r['topic']}")
        errs = validate_blocks(r['blocks'], r['options'], r['correct_option_id'], r['text'])
        if errs: problems.append(f"{r['id']}: kontrakt {errs[:2]}")
        b = praca.get(r['id'], '')
        logged = bool(re.search(r'(?m)^(zmiana-treści|ocr):', b))
        def n(s): return re.sub(r'\s+', ' ', clean(s)).strip()
        diffs = []
        if n(o['text']) != n(r['text']): diffs.append('trzon')
        for a, c in zip(o['options'], r['options']):
            if n(a['text']) != n(c['text']): diffs.append('opcja ' + a['id'])
        if diffs and not logged: problems.append(f"{r['id']}: NIELOGOWANA zmiana {diffs}")
        r['changed'] = diffs
        r['active'] = r['id'] not in NOIMG
        rows.append(r)
ids = [r['id'] for r in rows]
missing = sorted(set(orig) - set(ids)); dup = [k for k, v in collections.Counter(ids).items() if v > 1]
rows.sort(key=lambda r: (r['id'].startswith('CEM-ZAC2'), r['id']))
with open(f'{R}/out/final.jsonl', 'w') as fh:
    for r in rows: fh.write(json.dumps(r, ensure_ascii=False) + '\n')
print(f"pytań {len(rows)}, brak {missing}, duble {dup}, zmienione treści {sum(1 for r in rows if r['changed'])}")
print('klucze:', collections.Counter(r['correct_option_id'] for r in rows))
print('typy:', collections.Counter(r['blocks']['questionType'] for r in rows))
print('ZAC/END:', collections.Counter(r['topic'][:3] for r in rows))
for p in problems: print('PROBLEM', p)
