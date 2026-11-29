#!/usr/bin/env python3
"""final.jsonl -> wsad/*.sql (INSERT z samonumeracją per temat, idempotentny po source_code)."""
import json, sys, os, hashlib

SUBJ = {
    'ZPU': ('zdrowie publiczne', 'cem_zpu_ldek_2026/1'),
    'MRA': ('medycyna ratunkowa', 'cem_mra_ldek_2026/1'),
    'ORZ': ('orzecznictwo', 'cem_orz_ldek_2026/1'),
    'BIO': ('bioetyka i prawo medyczne', 'cem_bip_ldek_2026/1'),
}


def dq(s, tag):
    assert f'${tag}$' not in s, tag
    return f'${tag}${s}${tag}$'


def row_sql(r, seq):
    subj = r['code'].split('-')[1][:3]
    exam, batch = SUBJ[subj]
    vals = [dq(r['code'], 'C'), dq(r['topic'], 'C'), dq(r['text'], 'Q'),
            dq(json.dumps(r['options'], ensure_ascii=False), 'J') + '::jsonb',
            dq(r['correct_option_id'], 'C'), dq(json.dumps(r['blocks'], ensure_ascii=False), 'J') + '::jsonb',
            'true' if r['disable_option_shuffle'] else 'false', 'true' if r['active'] else 'false',
            dq(f'Baza pytań LDEK (CEM) — {exam}', 'C'), dq(batch, 'C'), str(seq)]
    return '(' + ', '.join(vals) + ')'


def chunk_sql(rows, start):
    topics = sorted({r['topic'] for r in rows})
    values = ',\n'.join(row_sql(r, start + i) for i, r in enumerate(rows))
    tl = ', '.join(f"'{t}'" for t in topics)
    return f"""with src(source_code, topic_id, text, options, correct_option_id, blocks, dis, active, source_exam, batch_label, seq) as (values
{values}
),
nowe as (
  select s.*, row_number() over (partition by s.topic_id order by s.seq) rn
  from src s where not exists (select 1 from questions q where q.source_code = s.source_code)
),
baza as (
  select t.id topic_id, coalesce(max((regexp_match(q.id, '([0-9]+)$'))[1]::int), 0) mx
  from topics t left join questions q on q.topic_id = t.id
  where t.id in ({tl}) group by t.id
)
insert into questions (id, topic_id, text, options, correct_option_id, explanation, source, source_exam, source_code,
  batch_label, disable_option_shuffle, is_active, explanation_status, blocks_status, blocks_source,
  explanation_blocks, blocks_updated_at, question_type)
select lower(n.topic_id) || '-' || lpad((b.mx + n.rn)::text, 3, '0'), n.topic_id, n.text, n.options, n.correct_option_id, '',
  'cem', n.source_exam, n.source_code, n.batch_label, n.dis, n.active, 'reviewed', 'reviewed', 'writer',
  n.blocks, now(), 'single_choice'
from nowe n join baza b using (topic_id)
returning id, source_code;
"""


if __name__ == '__main__':
    src, outdir, size = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 40
    rows = [json.loads(l) for l in open(src, encoding='utf-8')]
    os.makedirs(outdir, exist_ok=True)
    for i in range(0, len(rows), size):
        part = rows[i:i + size]
        p = os.path.join(outdir, f'wsad_{i // size + 1:02d}.sql')
        open(p, 'w', encoding='utf-8').write(chunk_sql(part, i + 1))
        print(p, len(part), os.path.getsize(p))
