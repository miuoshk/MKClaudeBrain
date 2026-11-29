#!/usr/bin/env python3
"""Wsad CEM pedodoncja → SQL (INSERT z samonumeracją ID per temat).

  python3 tools/make_cem_sql.py wsad/final.jsonl --chunk 30 --outdir wsad/sql

Wejście (jeden wiersz = jedno pytanie):
  {source_code, topic, text, options, correct_option_id, blocks, disable_option_shuffle}

Każdy plik NNN.sql = jedna instrukcja INSERT … SELECT (atomowa):
  - id = ped-XX-NNN, numeracja od MAX(sufiksu) w temacie + ROW_NUMBER() (wzorzec CTE projektu),
  - pomija source_code już obecne w bazie (idempotencja; is_active nigdy nie nadpisywane),
  - source='cem', batch_label, source_exam, blocks_status='reviewed', blocks_source='writer',
  - explanation renderuje trigger z explanation_blocks; question_count — trigger.
Literały: dollar-quoting; średnik / backslash / apostrof kodowane (narzędzie SQL anuluje zapytania
ze średnikiem w literale).
"""
import argparse, json, os, secrets

BATCH = 'cem_ped_ldek_2026/1'
EXAM = 'Baza pytań LDEK (CEM) — stomatologia dziecięca'


def dq(s):
    while True:
        tag = '$q' + secrets.token_hex(3) + '$'
        if tag not in s:
            return f'{tag}{s}{tag}'


def tq(s):
    assert '¤' not in s and '¦' not in s and '¨' not in s
    if ';' not in s and '\\' not in s and "'" not in s:
        return dq(s)
    enc = s.replace(';', '¤').replace('\\', '¦').replace("'", '¨')
    return f"replace(replace(replace({dq(enc)}, '¤', chr(59)), '¦', chr(92)), '¨', chr(39))"


def jq(obj):
    return f'({tq(json.dumps(obj, ensure_ascii=False))})::jsonb'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('final')
    ap.add_argument('--chunk', type=int, default=30)
    ap.add_argument('--outdir', default='wsad/sql')
    a = ap.parse_args()
    rows = [json.loads(l) for l in open(a.final, encoding='utf-8') if l.strip()]
    os.makedirs(a.outdir, exist_ok=True)
    for f in os.listdir(a.outdir):
        if f.endswith('.sql'):
            os.remove(os.path.join(a.outdir, f))
    n = 0
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        vals = []
        for k, r in enumerate(part):
            assert r['correct_option_id'] in 'abcde'
            vals.append(
                f"({i + k + 1}, '{r['source_code']}', '{r['topic']}', {tq(r['text'])}, "
                f"{jq(r['options'])}, '{r['correct_option_id']}', {jq(r['blocks'])}, "
                f"{'true' if r['disable_option_shuffle'] else 'false'})")
        sql = (
            "WITH v(seq, source_code, topic_id, text, options, correct_option_id, blocks, no_shuffle) AS (VALUES\n"
            + ',\n'.join(vals) + "\n),\n"
            "nowe AS (SELECT v.* FROM v WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = v.source_code)),\n"
            "baza AS (SELECT t.topic_id, COALESCE(MAX((regexp_match(q.id, '([0-9]+)$'))[1]::int), 0) AS mx\n"
            "         FROM (SELECT DISTINCT topic_id FROM nowe) t LEFT JOIN public.questions q ON q.topic_id = t.topic_id GROUP BY t.topic_id),\n"
            "num AS (SELECT n.*, lower(n.topic_id) || '-' || lpad((b.mx + ROW_NUMBER() OVER (PARTITION BY n.topic_id ORDER BY n.seq))::text, 3, '0') AS new_id\n"
            "        FROM nowe n JOIN baza b USING (topic_id))\n"
            "INSERT INTO public.questions (id, topic_id, text, options, correct_option_id, explanation, explanation_blocks,\n"
            "  source, source_exam, source_code, batch_label, is_active, question_type, disable_option_shuffle,\n"
            "  blocks_status, blocks_source, explanation_status)\n"
            f"SELECT new_id, topic_id, text, options, correct_option_id, '', blocks,\n"
            f"  'cem', '{EXAM}', source_code, '{BATCH}', true, 'single_choice', no_shuffle,\n"
            "  'reviewed', 'writer', 'reviewed'\n"
            "FROM num ORDER BY seq\n"
            "RETURNING source_code, id")
        n += 1
        open(os.path.join(a.outdir, f'{n:03d}.sql'), 'w', encoding='utf-8').write(sql + '\n')
    print(f'{len(rows)} pytań → {n} plików w {a.outdir}')


if __name__ == '__main__':
    main()
