"""Paczka fabryki (full.jsonl + apply.jsonl) → SQL dla prod.
python3 egz_sql.py <full.jsonl> <apply.jsonl> <in.json> <out.sql> [--batch FIZJO-EGZ-2026-11] [--source own|uczelnia] [--theme-from <batch.txt>]
- UPDATE dla id istniejących (tryb UPDATE w wejściu), INSERT dla nowych (tryb INSERT),
- bloki przez apply_explanation_blocks (max 50 na wywołanie),
- pytania z wejścia, których nie ma w wyjściu (ODRZUĆ) → is_active=false.
"""
import json, sys, re, argparse

ap = argparse.ArgumentParser()
ap.add_argument('full'); ap.add_argument('apply'); ap.add_argument('inp'); ap.add_argument('out')
ap.add_argument('--batch', default='FIZJO-EGZ-2026-11')
ap.add_argument('--source', default='own')
ap.add_argument('--theme-from')
a = ap.parse_args()

full = [json.loads(l) for l in open(a.full) if l.strip()]
apply_ = [json.loads(l) for l in open(a.apply) if l.strip()]
inp = {q['id']: q for q in json.load(open(a.inp))}
themes = {}
if a.theme_from:
    for blk in open(a.theme_from).read().split('\n---'):
        m = re.search(r'^ID:\s*(\S+)', blk, re.M); b = re.search(r'^blok:\s*(\S+)', blk, re.M)
        if m and b: themes[m.group(1)] = b.group(1)
TH = {'krew': 'Krew', 'krazenie': 'Krążenie', 'oddech': 'Oddychanie i wydolność', 'zmysly': 'Narządy zmysłów', 'odruchy': 'Odruchy i EEG'}

def q(s): return '$q$' + s + '$q$'
def fix(t): return t.replace('"', '”')

out = ['begin;']
seen = set()
for r in full:
    qid = r['id']; seen.add(qid)
    src = inp.get(qid)
    if src is None: raise SystemExit(f'{qid} nie ma w wejściu')
    opts = json.dumps([{'id': o['id'], 'text': fix(o['text'])} for o in r['options']], ensure_ascii=False)
    th = TH.get(themes.get(qid, ''), None)
    th_sql = f", theme_label={q(th)}" if th else ''
    if src['mode'] == 'UPDATE':
        out.append(f"update questions set text={q(fix(r['text']))}, options={q(opts)}::jsonb, correct_option_id='{r['correct_option_id']}', explanation_blocks=null, is_active=true{th_sql} where id='{qid}' and topic_id='{r['topic']}';")
    else:
        th_col, th_val = ((', theme_label', ', ' + q(th)) if th else ('', ''))
        out.append(f"insert into questions (id, topic_id, text, options, correct_option_id, explanation, question_type, source, batch_label, is_active, explanation_status, blocks_status{th_col}) values ('{qid}','{r['topic']}',{q(fix(r['text']))},{q(opts)}::jsonb,'{r['correct_option_id']}','','single_choice','{a.source}','{a.batch}',true,'reviewed','none'{th_val}) on conflict (id) do nothing;")
for qid, src in inp.items():
    if qid not in seen and src['mode'] == 'UPDATE':
        out.append(f"update questions set is_active=false where id='{qid}';  -- ODRZUĆ")
for i in range(0, len(apply_), 50):
    chunk = json.dumps(apply_[i:i + 50], ensure_ascii=False)
    out.append(f"select (r->>'status') s, count(*) from jsonb_array_elements((public.apply_explanation_blocks({q(chunk)}::jsonb,'writer',false))->'results') r group by 1;")
out.append(f"update questions set explanation_status='reviewed' where id in ({','.join(repr(x['id']) for x in full)});")
out.append('commit;')
open(a.out, 'w').write('\n'.join(out))
print(a.out, 'pytań', len(full), 'odrzuconych', sum(1 for k, v in inp.items() if k not in seen and v['mode'] == 'UPDATE'), 'bajtów', sum(len(x) for x in out))
