#!/usr/bin/env python3
"""Generuje SQL wsadu ORT: treść (gdy zmieniona) + explanation_blocks v3, z wpisem do question_edits.

  python3 tools/make_apply_sql.py out/*.full.jsonl --chunk 12 --outdir sql/

Każdy plik sql/NNN.sql to jedna transakcja (BEGIN … COMMIT) dla ≤ chunk pytań.
UPDATE dotyka tylko aktywnego pytania o danym ID; constraint questions_explanation_blocks_chk
odrzuca bloki niezgodne z kontraktem → cała transakcja się wycofuje.
Na końcu każdego pliku SELECT zwraca liczbę zaktualizowanych wierszy.
"""
import argparse, json, os, re, secrets, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
orig = {r["id"]: r for r in json.load(open(f"{ROOT}/data/ort_all.json", encoding="utf-8"))}
SRC = "ort-audyt-ufo3-2026-10-22"


def jq(obj) -> str:
    # średnik w literale anuluje wywołanie po stronie narzędzia SQL → kodujemy go w JSON jako \u003b
    return f"({tq(json.dumps(obj, ensure_ascii=False))})::jsonb"


def tq(s: str) -> str:
    # literały bez średników i backslashy: narzędzie SQL anuluje zapytania ze średnikiem w literale,
    # a backslash bywa zjadany przy przekazywaniu parametru
    assert "¤" not in s and "¦" not in s and "¨" not in s
    if ";" not in s and "\\" not in s and "'" not in s:
        return dq(s)
    enc = s.replace(';', '¤').replace(chr(92), '¦').replace("'", '¨')
    return f"replace(replace(replace({dq(enc)}, '¤', chr(59)), '¦', chr(92)), '¨', chr(39))"


def dq(s: str) -> str:
    while True:
        tag = "$o" + secrets.token_hex(3) + "$"
        if tag not in s:
            return f"{tag}{s}{tag}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--chunk", type=int, default=12)
    ap.add_argument("--outdir", default=f"{ROOT}/sql")
    ap.add_argument("--only", help="plik z listą ID (jeden na linię)")
    ap.add_argument("--force-content", action="store_true")
    a = ap.parse_args()
    only = set(open(a.only).read().split()) if a.only else None
    rows = []
    for fn in a.files:
        for l in open(fn, encoding="utf-8"):
            if l.strip():
                r = json.loads(l)
                if only is None or r["id"] in only:
                    rows.append(r)
    os.makedirs(a.outdir, exist_ok=True)
    for f in os.listdir(a.outdir):
        if f.endswith(".sql"):
            os.remove(os.path.join(a.outdir, f))
    manifest = []
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        ids = ", ".join(f"'{r['id']}'" for r in part)
        out = ["BEGIN;",
               f"CREATE TEMP TABLE ort_prev ON COMMIT DROP AS SELECT id, text, options, correct_option_id, explanation_blocks FROM public.questions WHERE id IN ({ids}) AND is_active;"]
        for r in part:
            o = orig[r["id"]]
            opts = [{"id": x["id"], "text": x["text"]} for x in r["options"]]
            changed = (o["text"].strip() != r["text"].strip()
                       or [(x["id"], x["text"].strip()) for x in o["options"]] != [(x["id"], x["text"].strip()) for x in opts]
                       or o["correct_option_id"] != r["correct_option_id"])
            sets = []
            if changed or a.force_content:
                sets += [f"text = {tq(r['text'])}", f"options = {jq(opts)}",
                         f"correct_option_id = '{r['correct_option_id']}'"]
            sets += [f"explanation_blocks = {jq(r['blocks'])}", "blocks_source = 'writer'", "blocks_status = 'draft'"]
            out.append(f"UPDATE public.questions SET {', '.join(sets)} WHERE id = '{r['id']}' AND is_active;")
            manifest.append((r["id"], changed))
        out.append(
            "INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes)\n"
            "SELECT q.id, NULL, 'batch', NULL, jsonb_build_object("
            "'content', CASE WHEN (q.text, q.options, q.correct_option_id) IS DISTINCT FROM (p.text, p.options, p.correct_option_id) "
            "THEN jsonb_build_object('before', jsonb_build_object('text', p.text, 'options', p.options, 'correct_option_id', p.correct_option_id), "
            "'after', jsonb_build_object('text', q.text, 'options', q.options, 'correct_option_id', q.correct_option_id)) END, "
            "'explanation_blocks', jsonb_build_object('before', p.explanation_blocks, 'after', q.explanation_blocks), "
            f"'source', '{SRC}') FROM public.questions q JOIN ort_prev p ON p.id = q.id;")
        out.append("COMMIT;")
        out.append(f"SELECT count(*) AS ok FROM public.questions WHERE id IN ({ids}) AND blocks_source = 'writer' "
                   f"AND explanation_blocks->>'version' = '3' AND blocks_updated_at > now() - interval '15 minutes';")
        fn = os.path.join(a.outdir, f"{i // a.chunk + 1:03d}.sql")
        open(fn, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"{len(rows)} pytań, z czego zmieniona treść: {sum(c for _, c in manifest)}; plików: {(len(rows) + a.chunk - 1) // a.chunk} → {a.outdir}")
    json.dump(manifest, open(os.path.join(a.outdir, "manifest.json"), "w"))


main()
