#!/usr/bin/env python3
"""Wsad CEM zachowawcza/endodoncja: INSERT nowych pytań + bloki v3 (self-numbering ID per temat).

  python3 tools/make_insert_sql.py out/final.jsonl --chunk 25 --outdir sql/

Wejście: JSONL z polami id(=source_code), topic, text, options, correct_option_id, blocks, active(bool).
Każdy plik sql/NNN.sql = jedno zapytanie INSERT … SELECT (idempotentne: strażnik po source_code).
ID = <prefiks tematu z bazy><MAX+ROW_NUMBER, 3 cyfry>. Trigger renderuje explanation i liczy question_count.
"""
import argparse, json, os, re, secrets

SOURCE_EXAM = "Baza pytań LDEK (CEM) — stomatologia zachowawcza"
BATCH = "cem_zac_ldek_2026/2"


def dq(s: str) -> str:
    while True:
        tag = "$q" + secrets.token_hex(3) + "$"
        if tag not in s:
            return f"{tag}{s}{tag}"


def tq(s: str) -> str:
    # bez średników/backslashy/apostrofów w literałach (narzędzie SQL tnie po średniku)
    assert "¤" not in s and "¦" not in s and "¨" not in s
    if ";" not in s and "\\" not in s and "'" not in s:
        return dq(s)
    enc = s.replace(";", "¤").replace(chr(92), "¦").replace("'", "¨")
    return f"replace(replace(replace({dq(enc)}, '¤', chr(59)), '¦', chr(92)), '¨', chr(39))"


def jq(obj) -> str:
    return f"({tq(json.dumps(obj, ensure_ascii=False))})::jsonb"


def no_shuffle(options) -> bool:
    return any(re.search(r"odpowied|wszystkie|żadn|powyższ|poniższ", o["text"], re.I) for o in options)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jsonl")
    ap.add_argument("--chunk", type=int, default=25)
    ap.add_argument("--outdir", default="sql")
    a = ap.parse_args()
    rows = [json.loads(l) for l in open(a.jsonl, encoding="utf-8") if l.strip()]
    os.makedirs(a.outdir, exist_ok=True)
    for f in os.listdir(a.outdir):
        if f.endswith(".sql"):
            os.remove(os.path.join(a.outdir, f))
    seq = 0
    files = []
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        vals = []
        for r in part:
            seq += 1
            opts = [{"id": o["id"], "text": o["text"]} for o in r["options"]]
            vals.append(
                f"({seq}, '{r['topic']}', '{r['id']}', {tq(r['text'])}, {jq(opts)}, '{r['correct_option_id']}', "
                f"{jq(r['blocks'])}, {'true' if no_shuffle(opts) else 'false'}, {'true' if r.get('active', True) else 'false'})")
        sql = (
            "WITH src(seq, topic_id, source_code, text, options, key, blocks, noshuf, active) AS (VALUES\n  "
            + ",\n  ".join(vals) + "\n),\n"
            "todo AS (SELECT s.* FROM src s WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = s.source_code)),\n"
            "base AS (SELECT t.topic_id,\n"
            "  (SELECT regexp_replace(q.id, '[0-9]+$', '') FROM public.questions q WHERE q.topic_id = t.topic_id ORDER BY q.created_at LIMIT 1) AS pref,\n"
            "  (SELECT COALESCE(MAX((regexp_match(q.id, '([0-9]+)$'))[1]::int), 0) FROM public.questions q WHERE q.topic_id = t.topic_id) AS mx\n"
            "  FROM (SELECT DISTINCT topic_id FROM todo) t),\n"
            "num AS (SELECT d.*, b.pref || lpad((b.mx + ROW_NUMBER() OVER (PARTITION BY d.topic_id ORDER BY d.seq))::text, 3, '0') AS new_id\n"
            "  FROM todo d JOIN base b USING (topic_id))\n"
            "INSERT INTO public.questions (id, topic_id, text, options, correct_option_id, source_exam, source_code, batch_label, source,\n"
            "  is_active, question_type, disable_option_shuffle, explanation_blocks, blocks_source, blocks_status, blocks_updated_at, explanation_status)\n"
            f"SELECT new_id, topic_id, text, options, key, '{SOURCE_EXAM}', source_code, '{BATCH}', 'cem'::question_source,\n"
            "  active, 'single_choice', noshuf, blocks, 'writer', 'reviewed', now(), 'reviewed' FROM num\n"
            "RETURNING source_code, id")
        fn = os.path.join(a.outdir, f"{i // a.chunk + 1:02d}.sql")
        open(fn, "w", encoding="utf-8").write(sql + "\n")
        files.append(fn)
    print(f"{len(rows)} pytań → {len(files)} plików w {a.outdir}")


main()
