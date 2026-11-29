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
        out = ["BEGIN;"]
        for r in part:
            o = orig[r["id"]]
            opts = [{"id": x["id"], "text": x["text"]} for x in r["options"]]
            changed = (o["text"].strip() != r["text"].strip()
                       or [(x["id"], x["text"].strip()) for x in o["options"]] != [(x["id"], x["text"].strip()) for x in opts]
                       or o["correct_option_id"] != r["correct_option_id"])
            after = {"text": r["text"], "options": opts, "correct_option_id": r["correct_option_id"]}
            blocks = json.dumps(r["blocks"], ensure_ascii=False)
            content = (f"jsonb_build_object('before', jsonb_build_object('text', q.text, 'options', q.options, "
                       f"'correct_option_id', q.correct_option_id), 'after', {dq(json.dumps(after, ensure_ascii=False))}::jsonb)"
                       if changed else "NULL")
            out.append(
                "INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes)\n"
                f"SELECT q.id, NULL, 'batch', NULL, jsonb_build_object('content', {content}, "
                f"'explanation_blocks', jsonb_build_object('before', q.explanation_blocks, 'after', {dq(blocks)}::jsonb), "
                f"'source', '{SRC}') FROM public.questions q WHERE q.id = '{r['id']}' AND q.is_active;")
            sets = []
            if changed:
                sets += [f"text = {dq(r['text'])}", f"options = {dq(json.dumps(opts, ensure_ascii=False))}::jsonb",
                         f"correct_option_id = '{r['correct_option_id']}'"]
            sets += [f"explanation_blocks = {dq(blocks)}::jsonb", "blocks_source = 'writer'", "blocks_status = 'draft'"]
            out.append(f"UPDATE public.questions SET {', '.join(sets)} WHERE id = '{r['id']}' AND is_active;")
            manifest.append((r["id"], changed))
        ids = ", ".join(f"'{r['id']}'" for r in part)
        out.append("COMMIT;")
        out.append(f"SELECT count(*) AS ok FROM public.questions WHERE id IN ({ids}) AND blocks_source = 'writer' "
                   f"AND explanation_blocks->>'version' = '3' AND blocks_updated_at > now() - interval '10 minutes';")
        fn = os.path.join(a.outdir, f"{i // a.chunk + 1:03d}.sql")
        open(fn, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"{len(rows)} pytań, z czego zmieniona treść: {sum(c for _, c in manifest)}; plików: {(len(rows) + a.chunk - 1) // a.chunk} → {a.outdir}")
    json.dump(manifest, open(os.path.join(a.outdir, "manifest.json"), "w"))


main()
