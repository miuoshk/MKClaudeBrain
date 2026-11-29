#!/usr/bin/env python3
"""Porównanie kluczy pisarzy (praca/*.jsonl) ze ślepymi (slepe/*.tsv)."""
import json, glob, re, sys
blind = {}
for f in glob.glob('/home/claude/slepe/*.tsv'):
    for l in open(f, encoding='utf-8'):
        c = l.rstrip('\n').split('\t')
        if len(c) >= 2 and c[0].strip():
            code = c[0].strip()
            if not code.startswith('CEM-'):
                code = 'CEM-' + code
            blind[code] = (c[1].strip().lower()[:1], c[2].strip() if len(c) > 2 else '', '\t'.join(c[3:]))
writer = {}
for f in glob.glob('/home/claude/praca/*.jsonl'):
    for l in open(f, encoding='utf-8'):
        r = json.loads(l)
        pew = re.search(r'pewność:\s*(\d)', r.get('projekt', ''))
        writer[r['id']] = (r['correct_option_id'], pew.group(1) if pew else '?', r['topic'])
both = [k for k in writer if k in blind]
dis = [k for k in sorted(both) if writer[k][0] != blind[k][0]]
print(f'pisarz {len(writer)}, ślepy {len(blind)}, wspólne {len(both)}, zgodne {len(both)-len(dis)}, rozbieżne {len(dis)}')
for k in dis:
    print(f'{k}\tpisarz={writer[k][0]}(p{writer[k][1]})\tślepy={blind[k][0]}(p{blind[k][1]})\t{blind[k][2][:160]}')
