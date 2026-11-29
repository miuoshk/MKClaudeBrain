#!/usr/bin/env python3
"""Składa out/p*.full.jsonl → wsad/final.jsonl + kontrole całości."""
import glob, json, re, sys, collections, hashlib
sys.path.insert(0, 'tools')
from ufo3_contract import validate_blocks

meta = {r['source_code']: r for r in map(json.loads, open('kolejka/cem.jsonl', encoding='utf-8'))}
rows, seen = [], set()
for fn in sorted(glob.glob('out/p[0-9][0-9].full.jsonl')):
    for l in open(fn, encoding='utf-8'):
        if not l.strip():
            continue
        r = json.loads(l)
        sc = r['id']
        assert sc not in seen, f'duplikat {sc}'
        seen.add(sc)
        m = meta[sc]
        errs = validate_blocks(r['blocks'], r['options'], r['correct_option_id'], r['text'])
        assert not errs, (sc, errs)
        assert re.fullmatch(r'PED-(0[1-9]|1[0-9])', r['topic']), (sc, r['topic'])
        ot = ' '.join(o['text'] for o in r['options'])
        no_shuffle = bool(m['disable_option_shuffle'] or re.search(
            r'\b(wszystkie|żadne|żaden|żadna|każda) (z )?(wymienion|odpowiedzi)|odpowiedzi [A-E]\b|\b[A-E] i [A-E]\b', ot))
        rows.append({'source_code': sc, 'topic': r['topic'], 'text': r['text'], 'options': r['options'],
                     'correct_option_id': r['correct_option_id'], 'blocks': r['blocks'],
                     'disable_option_shuffle': no_shuffle})
missing = set(meta) - seen
assert not missing, f'brak: {sorted(missing)}'
rows.sort(key=lambda r: (r['source_code'].split('-')[1], int(r['source_code'].split('-')[2])))
with open('wsad/final.jsonl', 'w', encoding='utf-8') as f:
    for r in rows:
        f.write(json.dumps(r, ensure_ascii=False) + '\n')


def md5row(r):
    s = json.dumps([r['text'], r['options'], r['correct_option_id'], r['blocks'], r['topic'], r['disable_option_shuffle']],
                   ensure_ascii=False, sort_keys=True)
    return hashlib.md5(s.encode()).hexdigest()


json.dump({r['source_code']: md5row(r) for r in rows}, open('wsad/md5.json', 'w'))
print('pytań:', len(rows))
print('tematy:', sorted(collections.Counter(r['topic'] for r in rows).items()))
print('klucze:', sorted(collections.Counter(r['correct_option_id'] for r in rows).items()))
print('typy:', collections.Counter(r['blocks']['questionType'] for r in rows))
print('bez tasowania:', sum(r['disable_option_shuffle'] for r in rows))
