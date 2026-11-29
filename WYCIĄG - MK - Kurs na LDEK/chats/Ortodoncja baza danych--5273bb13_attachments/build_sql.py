"""final.jsonl → out/sql/chunkNN.sql (idempotentne INSERT-y CEM ortodoncja).
Konwencje jak CEM PER/ZAC: source='cem', self-numbering ort-NN-NNN, strażnik po source_code,
content_hash = md5(lower(alnum(text))), reserve_bucket = abs(hashtext(id)) % 100,
bloki v3 → trigger renderuje explanation; constraint waliduje kontrakt.
"""
import json, os, sys

BASE = {json.loads(l)['code']: json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')}
SOURCE_EXAM = 'Baza pytań LDEK (CEM) — ortodoncja'
BATCH = 'cem_ort_ldek_2026/1'
CHUNK = int(sys.argv[2]) if len(sys.argv) > 2 else 25


def dq(s, tag):
    assert f'${tag}$' not in s, tag
    return f'${tag}${s}${tag}$'


def main(final_path):
    rows = [json.loads(l) for l in open(final_path) if l.strip()]
    rows.sort(key=lambda r: (BASE[r['code']]['part'], BASE[r['code']]['num']))
    os.makedirs('/home/claude/orto/out/sql', exist_ok=True)
    chunks = [rows[i:i + CHUNK] for i in range(0, len(rows), CHUNK)]
    for ci, chunk in enumerate(chunks, 1):
        vals = []
        for seq, r in enumerate(chunk, 1):
            b = BASE[r['code']]
            opts = json.dumps(b['options'], ensure_ascii=False)
            blocks = json.dumps(r['blocks'], ensure_ascii=False)
            vals.append('(' + ', '.join([
                str(seq), f"'{r['topic']}'", f"'{r['code']}'", dq(b['text'], 'T'),
                dq(opts, 'O') + '::jsonb', f"'{r['key']}'", dq(blocks, 'J') + '::jsonb',
                'true' if r.get('disable_option_shuffle', b['disable_option_shuffle']) else 'false',
            ]) + ')')
        topics = sorted({r['topic'] for r in chunk})
        sql = f"""-- CEM ortodoncja, chunk {ci}/{len(chunks)} ({len(chunk)} pytań)
WITH src(seq, topic_id, source_code, text, options, key, blocks, dis) AS (
VALUES
{(','+chr(10)).join(vals)}
),
todo AS (
  SELECT s.* FROM src s
  WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = s.source_code)
),
base AS (
  SELECT topic_id, COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS mx
  FROM public.questions WHERE topic_id IN ({', '.join(f"'{t}'" for t in topics)})
  GROUP BY topic_id
),
numbered AS (
  SELECT t.*, 'ort-' || lower(substr(t.topic_id, 5)) || '-' ||
         lpad((COALESCE(b.mx, 0) + ROW_NUMBER() OVER (PARTITION BY t.topic_id ORDER BY t.seq))::text, 3, '0') AS qid
  FROM todo t LEFT JOIN base b USING (topic_id)
)
INSERT INTO public.questions (
  id, topic_id, text, options, correct_option_id, explanation, explanation_blocks,
  source, source_exam, source_code, batch_label, is_active, disable_option_shuffle,
  question_type, explanation_status, blocks_status, blocks_source, content_hash, reserve_bucket
)
SELECT qid, topic_id, text, options, key, '', blocks,
  'cem', '{SOURCE_EXAM}', source_code, '{BATCH}', true, dis,
  'single_choice', 'reviewed', 'reviewed', 'writer',
  md5(lower(regexp_replace(text, '[^[:alnum:]]+', '', 'g'))), abs(hashtext(qid)) % 100
FROM numbered
RETURNING id, source_code;
"""
        open(f'/home/claude/orto/out/sql/chunk{ci:02d}.sql', 'w').write(sql)
    print(f'{len(rows)} pytań → {len(chunks)} chunków')


if __name__ == '__main__':
    main(sys.argv[1])
