"""Kolokwia fizjologii (stoma) → SQL: tematy PHYS-SEM-*, pytania true_false_multi, wystąpienia, kolos_scopes.
Użycie: python3 kol_sql.py OUT_DIR SQL_PREFIX  → SQL_PREFIX-01..NN.sql (pliki ≤ ~400 KB)
"""
import json, glob, re, sys, os

out_dir, prefix = sys.argv[1], sys.argv[2]
NAMES = {'S-1': 'Pobudliwość i mięśnie', 'S-2': 'Homeostaza i krew', 'S-3': 'Układ nerwowy', 'S-4': 'Receptory',
         'S-5': 'Układ oddechowy', 'S-6': 'Układ krążenia', 'S-7': 'Układ wydalniczy', 'S-8': 'Układ pokarmowy',
         'S-9': 'Układ wewnątrzwydzielniczy i rozrodczy'}
KOL = {'S-1': 'K1', 'S-2': 'K1', 'S-3': 'K2', 'S-4': 'K2', 'S-6': 'K3', 'S-7': 'K3', 'S-8': 'K4', 'S-9': 'K4', 'S-5': 'K5'}
KOL_LABEL = {'K1': 'Kolokwium 1: krew i homeostaza, pobudliwość i mięśnie', 'K2': 'Kolokwium 2: układ nerwowy i receptory',
             'K3': 'Kolokwium 3: krążenie i układ wydalniczy', 'K4': 'Kolokwium 4: układ pokarmowy i wewnątrzwydzielniczy',
             'K5': 'Kolokwium 5: układ oddechowy'}
LET = 'abcdef'

def typo(t):
    t = t.replace('"', '”')
    t = re.sub(r'„([^”]*)”', r'„\1”', t)
    return re.sub(r'\s+', ' ', t).strip()

def stem_fix(s):
    s = re.sub(r'\s*[–-]\s*zaznacz stwierdzenia prawdziwe:?\s*$', ':', s, flags=re.I)
    s = typo(s)
    if not re.search(r'[:?.]$', s): s += ':'
    return s

def q(s): return '$q$' + s + '$q$'

items = []
for f in sorted(glob.glob(f'{out_dir}/*.json')):
    for v in json.load(open(f)):
        if v.get('odrzuc'): continue
        items.append(v)
items.sort(key=lambda v: (int(v['topic'][2]), v['tmp_id']))

stmts = []
topics = sorted({v['topic'] for v in items}, key=lambda t: int(t[2]))
stmts.append('begin;')
for t in topics:
    tid = f"PHYS-SEM-S{t[2]}"
    stmts.append(f"insert into topics (id, subject_id, name, display_order, question_count, pool) values ('{tid}','fizjologia',{q('Seminaria: ' + NAMES[t].lower() if False else NAMES[t] + ' (kolokwium)')},{20 + int(t[2])},0,'kolokwium') on conflict (id) do update set pool='kolokwium', name=excluded.name;")
stmts.append("update topics set pool='egzamin' where id in ('PHYS-S1','PHYS-S2','PHYS-S3','PHYS-S4','PHYS-S5','PHYS-S6','PHYS-S7','PHYS-S8','PHYS-S9');")
stmts.append("update topics set pool='cwiczenia' where id='PHYS-CX';")
for k, lab in KOL_LABEL.items():
    tids = [f"PHYS-SEM-S{t[2]}" for t, kk in KOL.items() if kk == k]
    stmts.append(f"insert into kolos_scopes (id, subject_id, label, description, topic_ids, series, restricted_series, tracks, display_order, is_active) values ('fizjologia-stoma-{k.lower()}','fizjologia',{q(lab)},{q('Kolokwium zbiorcze z fizjologii, stomatologia. Pytania wielokrotne prawda/fałsz, 1 pkt za każde stwierdzenie.')},array{tids}::text[],array['FIZJO-STOMA-{k}']::text[],array[]::text[],array['stomatologia']::text[],{int(k[1])},true) on conflict (id) do update set topic_ids=excluded.topic_ids, series=excluded.series, label=excluded.label;")
stmts.append('commit;')
head = '\n'.join(stmts)

body = []
for n, v in enumerate(items, 1):
    qid = f'physio-kol-{n:03d}'
    opts = []
    for i, s in enumerate(v['statements']):
        opts.append({'id': LET[i], 'text': typo(s['text']), 'is_true': bool(s['mark']), 'explanation': typo(s['explanation'])})
    key = ','.join(o['id'] for o in opts if o['is_true']) or '-'
    tid = f"PHYS-SEM-S{v['topic'][2]}"
    years = sorted({y for y in ('2023/24', '2024/25', '2025/26') for src in v.get('sources', []) if src.startswith(y)})
    sql = (f"insert into questions (id, topic_id, text, options, correct_option_id, explanation, question_type, source, source_exam, batch_label, is_active, explanation_status, blocks_status, disable_option_shuffle) values "
           f"('{qid}','{tid}',{q(stem_fix(v['stem']))},{q(json.dumps(opts, ensure_ascii=False))}::jsonb,'{key}',{q(typo(v.get('summary') or ''))},'true_false_multi','uczelnia',{q('Kolokwium zbiorcze z fizjologii, stomatologia ŚUM')},'FIZJO-KOL-2026-11',true,'reviewed','none',false) "
           f"on conflict (id) do update set text=excluded.text, options=excluded.options, correct_option_id=excluded.correct_option_id, explanation=excluded.explanation;")
    occ = []
    for pos, y in enumerate(years or ['2024/25']):
        occ.append(f"insert into question_occurrences (question_id, batch_label, series, kind, year, position) values ('{qid}','FIZJO-KOL-{y.replace('/', '-')}','FIZJO-STOMA-{KOL[v['topic']]}','kolokwium',{int(y[:4]) + 1},{pos}) on conflict do nothing;")
    body.append(sql + '\n' + '\n'.join(occ))
    v['_qid'] = qid

chunks, cur = [], []
for b in body:
    cur.append(b)
    if sum(len(x) for x in cur) > 350_000: chunks.append(cur); cur = []
if cur: chunks.append(cur)
open(f'{prefix}-00-tematy.sql', 'w').write(head)
for i, c in enumerate(chunks, 1):
    open(f'{prefix}-{i:02d}.sql', 'w').write('begin;\n' + '\n'.join(c) + '\ncommit;\n')
json.dump({v['tmp_id']: v['_qid'] for v in items}, open(f'{prefix}-mapa.json', 'w'), indent=1)
print('pytań', len(items), 'plików', len(chunks) + 1)
