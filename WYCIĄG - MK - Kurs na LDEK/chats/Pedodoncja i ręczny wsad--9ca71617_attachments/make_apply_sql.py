#!/usr/bin/env python3
"""Wsad PED-own: explanation_blocks v3 (+ treść, gdy zmieniona) + question_edits + SELECT kontrolny.

  python3 tools/make_apply_sql.py out/p01.full.jsonl … --chunk 10 --outdir wsad/

Każdy plik = jedna transakcja (BEGIN … COMMIT) dla ≤ chunk pytań. Literały bez średników, backslashy
i apostrofów (dollar-quoting + replace z chr()). Manifest: wsad/manifest.json (plik → ID, zmiana treści).
"""
import argparse, json, os, secrets, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
orig = {r["id"]: r for r in json.load(open(f"{ROOT}/data/ped_all.json", encoding="utf-8"))}
SRC = "ped-own-ufo3-2026-10-26"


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--chunk", type=int, default=10)
    ap.add_argument("--outdir", default=f"{ROOT}/wsad")
    ap.add_argument("--prefix", default="")
    a = ap.parse_args()
    rows = [json.loads(l) for fn in a.files for l in open(fn, encoding="utf-8") if l.strip()]
    os.makedirs(a.outdir, exist_ok=True)
    man_path = os.path.join(a.outdir, "manifest.json")
    manifest = json.load(open(man_path)) if os.path.exists(man_path) else {}
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        ids = ", ".join(f"'{r['id']}'" for r in part)
        out = ["BEGIN;",
               f"CREATE TEMP TABLE ped_prev ON COMMIT DROP AS SELECT id, text, options, correct_option_id, explanation_blocks "
               f"FROM public.questions WHERE id IN ({ids}) AND is_active AND source = 'own';"]
        ch = []
        for r in part:
            o = orig[r["id"]]
            assert r["topic"] == o["topic_id"], r["id"]
            opts = [{"id": x["id"], "text": x["text"]} for x in r["options"]]
            changed = (o["text"] != r["text"] or [(x["id"], x["text"]) for x in o["options"]] != [(x["id"], x["text"]) for x in opts]
                       or o["correct_option_id"] != r["correct_option_id"])
            sets = []
            if changed:
                sets += [f"text = {tq(r['text'])}", f"options = {jq(opts)}", f"correct_option_id = '{r['correct_option_id']}'"]
                ch.append(r["id"])
            sets += [f"explanation_blocks = {jq(r['blocks'])}", "blocks_source = 'writer'", "blocks_status = 'draft'"]
            out.append(f"UPDATE public.questions SET {', '.join(sets)} WHERE id = '{r['id']}' AND is_active AND source = 'own';")
        out.append(
            "INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes) "
            "SELECT q.id, NULL, 'batch', NULL, jsonb_build_object("
            "'content', CASE WHEN (q.text, q.options, q.correct_option_id) IS DISTINCT FROM (p.text, p.options, p.correct_option_id) "
            "THEN jsonb_build_object('before', jsonb_build_object('text', p.text, 'options', p.options, 'correct_option_id', p.correct_option_id), "
            "'after', jsonb_build_object('text', q.text, 'options', q.options, 'correct_option_id', q.correct_option_id)) END, "
            "'explanation_blocks', jsonb_build_object('before', p.explanation_blocks, 'after', q.explanation_blocks), "
            f"'source', '{SRC}') FROM public.questions q JOIN ped_prev p ON p.id = q.id;")
        out.append("COMMIT;")
        out.append(f"SELECT count(*) AS ok FROM public.questions WHERE id IN ({ids}) AND blocks_source = 'writer' "
                   f"AND explanation_blocks->>'version' = '3' AND blocks_updated_at > now() - interval '30 minutes';")
        name = f"{a.prefix}{part[0]['id']}.sql"
        open(os.path.join(a.outdir, name), "w", encoding="utf-8").write("\n".join(out) + "\n")
        manifest[name] = {"ids": [r["id"] for r in part], "changed": ch}
    json.dump(manifest, open(man_path, "w"), indent=0)
    print(f"{len(rows)} pytań → {(len(rows) + a.chunk - 1) // a.chunk} plików w {a.outdir}")


main()
