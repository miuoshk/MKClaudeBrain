#!/usr/bin/env python3
"""Normalizacja + deduplikacja pytań lekarskich (ekstrakcja/wyj/*.jsonl) → kolejka/pNN.jsonl.

Reguły:
- litery opcji przenumerowane na a, b, c… (zaznaczenia przemapowane),
- duplikat = identyczny trzon (po normalizacji) i identyczny zbiór opcji → jeden rekord, źródła zsumowane,
- wspomnienie niepełne (opcje ⊂ opcje pełniejszej wersji, ten sam trzon) → dołączone do pełniejszej,
- identyczne z pytaniem banku stomatologii (bch-*) → pominięte (log),
- reszta zostaje, nawet gdy trzon ten sam, a opcje inne.
"""
import json, glob, re, unicodedata, collections, os, difflib

ROOT = '/home/claude/bchlek'
SRC_ORDER = ['e2026-2', 'e2026-1', 'e2025-2', 'e2025-1', 'e2024-2', 'e2024-1', 'e2023-2', 'e2023-1', 'e2022-1', 'stara_baza']
EXAM_LABEL = {
    'e2022-1': 'BIOCHEM SUM lek egzamin 2022 t1', 'e2023-1': 'BIOCHEM SUM lek egzamin 2023 t1',
    'e2023-2': 'BIOCHEM SUM lek egzamin 2023 t3 (11.09)', 'e2024-1': 'BIOCHEM SUM lek egzamin 2024 t1',
    'e2024-2': 'BIOCHEM SUM lek egzamin 2024 t2', 'e2025-1': 'BIOCHEM SUM lek egzamin 2025 t1',
    'e2025-2': 'BIOCHEM SUM lek egzamin 2025 t2', 'e2026-1': 'BIOCHEM SUM lek egzamin 2026 t1',
    'e2026-2': 'BIOCHEM SUM lek egzamin 2026 t2', 'stara_baza': 'BIOCHEM SUM lek stara baza',
}

def norm(s):
    s = unicodedata.normalize('NFKC', s or '').lower()
    s = re.sub(r'[​ ]', ' ', s)
    s = re.sub(r'^\s*(\d+[.)]|[a-e][.)])\s*', '', s)
    s = re.sub(r'[^\w\s]', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()

recs = []
for f in sorted(glob.glob(f'{ROOT}/ekstrakcja/wyj/*.jsonl')):
    chunk = os.path.basename(f)[:-6]
    for i, l in enumerate(open(f)):
        d = json.loads(l)
        opts = [o for o in d.get('options') or [] if (o.get('text') or '').strip()]
        old2new = {}
        new = []
        for k, o in enumerate(opts):
            nid = 'abcdefghij'[k]
            old2new[(o.get('id') or '').lower()] = nid
            new.append({'id': nid, 'text': o['text'].strip()})
        zazn = [old2new.get(str(z).lower(), None) for z in d.get('zaznaczone') or []]
        zazn = [z for z in zazn if z]
        recs.append({'chunk': chunk, 'src': d.get('src') or chunk, 'nr': str(d.get('nr')), 'text': (d.get('text') or '').strip(),
                     'options': new, 'zaznaczone': zazn, 'odpowiedz_tekst': d.get('odpowiedz_tekst'), 'status': d.get('status'),
                     'negacja': d.get('negacja'), 'roman': d.get('roman'), 'komentarz': d.get('komentarz'), 'zrodla': d.get('zrodla') or [],
                     'ryciny': d.get('ryciny') or [], 'uwagi': d.get('uwagi'), 'ord': SRC_ORDER.index(d.get('src') or 'stara_baza') if (d.get('src') or 'stara_baza') in SRC_ORDER else 99})

# bank stomatologii
stoma = {}
for f in glob.glob('/home/claude/bch/out/*.full.jsonl'):
    for l in open(f):
        d = json.loads(l)
        stoma[(norm(d['text']), frozenset(norm(o['text']) for o in d['options']))] = d['id']

log = {'stoma_dup': [], 'merged_exact': [], 'merged_partial': [], 'empty': []}
groups = collections.OrderedDict()
recs.sort(key=lambda r: (r['ord'], r['chunk']))
for r in recs:
    st = norm(r['text']); ops = frozenset(norm(o['text']) for o in r['options'])
    if not st and not ops:
        log['empty'].append(f"{r['chunk']}#{r['nr']}"); continue
    if (st, ops) in stoma and ops:
        log['stoma_dup'].append({'src': f"{r['chunk']}#{r['nr']}", 'bch': stoma[(st, ops)]}); continue
    key = (st, ops)
    if key in groups and ops:
        groups[key]['dups'].append(r); log['merged_exact'].append(f"{r['chunk']}#{r['nr']}"); continue
    groups[key] = {'main': r, 'dups': []}

# scalanie niepełnych wspomnień: ten sam trzon, opcje ⊂ opcje innej wersji
by_stem = collections.defaultdict(list)
for key, g in groups.items():
    by_stem[key[0]].append(key)
removed = set()
for st, keys in by_stem.items():
    if len(keys) < 2 or not st: continue
    keys = sorted(keys, key=lambda k: -len(k[1]))
    for small in keys[1:]:
        for big in keys:
            if big == small or big in removed or small in removed: continue
            if len(big[1]) > len(small[1]) and small[1] <= big[1]:
                groups[big]['dups'].append(groups[small]['main']); groups[big]['dups'] += groups[small]['dups']
                log['merged_partial'].append(f"{groups[small]['main']['chunk']}#{groups[small]['main']['nr']} → {groups[big]['main']['chunk']}#{groups[big]['main']['nr']}")
                removed.add(small); break
for k in removed: del groups[k]

# podobne (do wiadomości agentów): trzon bardzo podobny
items = list(groups.values())
out = []
for n, g in enumerate(items, 1):
    m = g['main']; srcs = [m] + g['dups']
    zazn = m['zaznaczone'] or next((d['zaznaczone'] for d in g['dups'] if d['zaznaczone']), [])
    qid = f'bchl-{n:04d}'
    exams = sorted({EXAM_LABEL.get(s['src'], s['src']) for s in srcs})
    komentarze = '\n\n'.join(f"[{s['chunk']}#{s['nr']}] {s['komentarz']}" for s in srcs if s.get('komentarz'))
    out.append({'id': qid, 'topic_id': None, 'text': m['text'], 'options': m['options'],
                'correct_option_id': zazn[0] if zazn else None, 'explanation': komentarze or '',
                'meta': {'zrodla_pytania': [f"{s['chunk']}#{s['nr']}" for s in srcs], 'source_exam': exams,
                         'status': m['status'], 'zaznaczone': zazn, 'odpowiedz_tekst': m['odpowiedz_tekst'] or next((d['odpowiedz_tekst'] for d in g['dups'] if d['odpowiedz_tekst']), None),
                         'negacja': m['negacja'], 'roman': m['roman'], 'ryciny': sorted({x for s in srcs for x in s['ryciny']}),
                         'zrodla_studentow': sorted({x for s in srcs for x in s['zrodla']}),
                         'uwagi_ekstrakcji': ' | '.join(f"[{s['chunk']}#{s['nr']}] {s['uwagi']}" for s in srcs if s.get('uwagi')) or None,
                         'warianty': [{'src': f"{d['chunk']}#{d['nr']}", 'options': d['options'], 'zaznaczone': d['zaznaczone']} for d in g['dups'] if d['options'] != m['options']]}})

# podejrzenia duplikatów (trzon ≥ 0,92 podobny, różne opcje) → informacja dla agentów
stems = [(o['id'], norm(o['text'])) for o in out]
near = collections.defaultdict(list)
for i in range(len(stems)):
    for j in range(i + 1, len(stems)):
        a, b = stems[i][1], stems[j][1]
        if not a or not b or abs(len(a) - len(b)) > 0.15 * max(len(a), len(b)): continue
        if a == b or difflib.SequenceMatcher(None, a, b).quick_ratio() > 0.92 and difflib.SequenceMatcher(None, a, b).ratio() > 0.92:
            near[stems[i][0]].append(stems[j][0]); near[stems[j][0]].append(stems[i][0])
for o in out:
    if near.get(o['id']): o['meta']['podobne'] = near[o['id']]

json.dump(out, open(f'{ROOT}/kolejka_orig/wszystkie.json', 'w'), ensure_ascii=False, indent=1)
json.dump(log, open(f'{ROOT}/raporty/dedup.json', 'w'), ensure_ascii=False, indent=1)
print('rekordów wejściowych', len(recs), '→ unikalnych', len(out))
print({k: len(v) for k, v in log.items()}, 'z podobnymi:', sum(1 for o in out if o['meta'].get('podobne')))
print(collections.Counter(o['meta']['status'] for o in out))
