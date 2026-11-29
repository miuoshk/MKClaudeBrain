import json, glob
W = {}
for f in glob.glob('/home/claude/orto/work/w?_out.jsonl'):
    for l in open(f):
        if l.strip():
            r = json.loads(l); W[r['code']] = r
R = {}
for f in glob.glob('/home/claude/orto/work/r?_answers.jsonl'):
    for l in open(f):
        if l.strip():
            r = json.loads(l); R[r['code']] = r
base = [json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')]
agree = dis = miss = 0
out = []
for b in base:
    c = b['code']
    w, r = W.get(c), R.get(c)
    if not w or not r:
        miss += 1; continue
    if w['key'] == r['key']:
        agree += 1
    else:
        dis += 1
        out.append({'code': c, 'writer': w['key'], 'reviewer': r['key'], 'conf': r.get('confidence'),
                    'r_why': r.get('why'), 'r_st': r.get('statements'),
                    'w_notes': [n for n in w.get('notes', []) if 'spór' in n]})
print(f'zgodne {agree}, rozbieżne {dis}, brak {miss}')
json.dump(out, open('/home/claude/orto/work/disputes.json', 'w'), ensure_ascii=False, indent=1)
for d in out:
    print(d['code'], 'W', d['writer'], 'R', d['reviewer'], d['conf'], '|', (d['r_why'] or '')[:160])
