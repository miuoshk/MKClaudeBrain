#!/usr/bin/env python3
"""Generuje SQL wsadu CHS do Supabase (unfcpipxraiyacyzqanh).

  python3 tools/make_deploy_sql.py own  wsad/own_final.jsonl  --chunk 10 --outdir wsad/sql_own
  python3 tools/make_deploy_sql.py cem  wsad/cem_final.jsonl  --chunk 10 --outdir wsad/sql_cem

Wejście: JSONL z ufo3_build (pola id, topic, text, options, correct_option_id, blocks)
+ dla CEM: disable_option_shuffle; dla OWN porównanie z kolejka/*.jsonl (zmiana treści).

OWN: UPDATE treści (gdy zmieniona) + explanation_blocks v3, wpis do question_edits.
CEM: INSERT z samonumeracją ID per temat (MAX+ROW_NUMBER), idempotentny po source_code.
Literały bez średników/backslashy/apostrofów (MCP execute_sql anuluje zapytania ze średnikiem
w literale) — kodowane przez replace(…, chr(59)).
Każdy plik = jedna transakcja; na końcu SELECT kontrolny.
"""
import argparse, glob, json, os, secrets

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_EDIT = "chs-audyt-ufo3-2026-10-25"
CEM_EXAM = "Baza pytań LDEK (CEM) — chirurgia stomatologiczna"
CEM_BATCH = "cem_chs_ldek_2026/1"


def dq(s):
    while True:
        tag = "$o" + secrets.token_hex(3) + "$"
        if tag not in s:
            return f"{tag}{s}{tag}"


def tq(s):
    assert "¤" not in s and "¦" not in s and "¨" not in s
    if ";" not in s and "\\" not in s and "'" not in s:
        return dq(s)
    enc = s.replace(";", "¤").replace(chr(92), "¦").replace("'", "¨")
    return f"replace(replace(replace({dq(enc)}, '¤', chr(59)), '¦', chr(92)), '¨', chr(39))"


def jq(obj):
    return f"({tq(json.dumps(obj, ensure_ascii=False))})::jsonb"


def load(fn):
    return [json.loads(l) for l in open(fn, encoding="utf-8") if l.strip()]


def own(rows, a):
    orig = {}
    for fn in glob.glob(f"{ROOT}/kolejka/o*.jsonl"):
        for r in load(fn):
            orig[r["id"]] = r
    manifest = []
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        ids = ", ".join(f"'{r['id']}'" for r in part)
        out = ["BEGIN;",
               f"CREATE TEMP TABLE chs_prev ON COMMIT DROP AS SELECT id, text, options, correct_option_id, explanation_blocks FROM public.questions WHERE id IN ({ids}) AND is_active;"]
        for r in part:
            o = orig[r["id"]]
            opts = [{"id": x["id"], "text": x["text"]} for x in r["options"]]
            changed = (o["text"].strip() != r["text"].strip()
                       or [(x["id"], x["text"].strip()) for x in o["options"]] != [(x["id"], x["text"].strip()) for x in opts]
                       or o["correct_option_id"] != r["correct_option_id"])
            sets = []
            if changed:
                sets += [f"text = {tq(r['text'])}", f"options = {jq(opts)}", f"correct_option_id = '{r['correct_option_id']}'"]
            sets += [f"explanation_blocks = {jq(r['blocks'])}", "blocks_source = 'writer'", f"blocks_status = '{a.status}'"]
            out.append(f"UPDATE public.questions SET {', '.join(sets)} WHERE id = '{r['id']}' AND is_active;")
            manifest.append((r["id"], changed))
        out.append(
            "INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes) "
            "SELECT q.id, NULL, 'batch', NULL, jsonb_build_object("
            "'content', CASE WHEN (q.text, q.options, q.correct_option_id) IS DISTINCT FROM (p.text, p.options, p.correct_option_id) "
            "THEN jsonb_build_object('before', jsonb_build_object('text', p.text, 'options', p.options, 'correct_option_id', p.correct_option_id), "
            "'after', jsonb_build_object('text', q.text, 'options', q.options, 'correct_option_id', q.correct_option_id)) END, "
            "'explanation_blocks', jsonb_build_object('before', p.explanation_blocks, 'after', q.explanation_blocks), "
            f"'source', '{SRC_EDIT}') FROM public.questions q JOIN chs_prev p ON p.id = q.id;")
        out.append("COMMIT;")
        out.append(f"SELECT count(*) AS ok FROM public.questions WHERE id IN ({ids}) AND blocks_source = 'writer' "
                   f"AND explanation_blocks->>'version' = '3' AND blocks_updated_at > now() - interval '30 minutes';")
        write(a, i, out)
    return manifest


def cem(rows, a):
    manifest = []
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        topics = sorted({r["topic"] for r in part})
        vals = []
        for k, r in enumerate(part):
            opts = [{"id": x["id"], "text": x["text"]} for x in r["options"]]
            vals.append(f"({i + k}, '{r['topic']}', {tq(r['text'])}, {jq(opts)}, '{r['correct_option_id']}', "
                        f"{jq(r['blocks'])}, '{r['id']}', {'true' if r.get('disable_option_shuffle') else 'false'})")
            manifest.append((r["id"], r["topic"]))
        codes = ", ".join(f"'{r['id']}'" for r in part)
        out = ["BEGIN;",
               "WITH src(seq, topic_id, text, options, k, blocks, source_code, shuf) AS (VALUES\n" + ",\n".join(vals) + "),\n"
               "todo AS (SELECT s.*, row_number() OVER (PARTITION BY s.topic_id ORDER BY s.seq) AS rn FROM src s "
               "WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = s.source_code)),\n"
               "base AS (SELECT t.topic_id, COALESCE(MAX((regexp_match(q.id, '([0-9]+)$'))[1]::int), 0) AS mx "
               "FROM (SELECT DISTINCT topic_id FROM todo) t LEFT JOIN public.questions q ON q.topic_id = t.topic_id GROUP BY t.topic_id)\n"
               "INSERT INTO public.questions (id, topic_id, text, options, correct_option_id, explanation, source, source_exam, "
               "source_code, batch_label, disable_option_shuffle, explanation_blocks, blocks_status, blocks_source, is_active) "
               "SELECT lower(t.topic_id) || '-' || lpad((b.mx + t.rn)::text, 3, '0'), t.topic_id, t.text, t.options, t.k, '', "
               f"'cem', '{CEM_EXAM}', t.source_code, '{CEM_BATCH}', t.shuf, t.blocks, 'reviewed', 'writer', true "
               "FROM todo t JOIN base b ON b.topic_id = t.topic_id;",
               "COMMIT;",
               f"SELECT count(*) AS ok FROM public.questions WHERE source_code IN ({codes}) AND explanation_blocks->>'version' = '3' AND is_active;"]
        write(a, i, out)
    return manifest


def write(a, i, out):
    fn = os.path.join(a.outdir, f"{i // a.chunk + 1:03d}.sql")
    open(fn, "w", encoding="utf-8").write("\n".join(out) + "\n")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mode", choices=["own", "cem"])
    ap.add_argument("jsonl")
    ap.add_argument("--chunk", type=int, default=10)
    ap.add_argument("--outdir", required=True)
    ap.add_argument("--status", default="draft")
    a = ap.parse_args()
    rows = load(a.jsonl)
    os.makedirs(a.outdir, exist_ok=True)
    for f in os.listdir(a.outdir):
        if f.endswith(".sql"):
            os.remove(os.path.join(a.outdir, f))
    man = own(rows, a) if a.mode == "own" else cem(rows, a)
    json.dump(man, open(os.path.join(a.outdir, "manifest.json"), "w"), ensure_ascii=False)
    n = (len(rows) + a.chunk - 1) // a.chunk
    print(f"{a.mode}: {len(rows)} pytań → {n} plików w {a.outdir}")


main()
