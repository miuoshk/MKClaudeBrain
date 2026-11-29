# -*- coding: utf-8 -*-
"""Buduje wejścia do parserów repo (parse-standard-v1 / parse-statement-set-v1) z content_*.py
i waliduje lokalnie tym samym zestawem reguł, co explanation_blocks_valid na stagingu."""
import json, re, sys
from content_sba import SBA
from content_ss import SS

Q = {q["id"]: q for q in json.load(open("chs02_questions.json", encoding="utf-8"))}
LIM = dict(correctReason=900, takeaway=200, trap=350, distractor=350, cell=80,
           stText=200, stRationale=350, stCorrection=200)
LETTER_RE = re.compile(r"(odpowied[źz]|opcj[aięe]|wariant)\s*[A-F]\b")
HEAD_RE = re.compile(r"(^|\n)#{1,6}\s")

def text_ok(s, where, errs):
    if LETTER_RE.search(s): errs.append(f"{where}: litera opcji")
    if HEAD_RE.search(s): errs.append(f"{where}: nagłówek #")
    for ch in s:
        cp = ord(ch)
        if 0x2600 <= cp <= 0x27BF or 0x1F300 <= cp <= 0x1FAFF: errs.append(f"{where}: emoji U+{cp:X}")
    if not s.strip(): errs.append(f"{where}: pusty")

def numbers_in(opt_text):
    return sorted(set(int(n) for n in re.findall(r"\d+", opt_text)))

def build_sba(qid, c):
    q = Q[qid]; errs = []
    opts = {o["id"]: o["text"] for o in q["options"]}
    key = q["correct_option_id"]
    cr = c["correctReason"]; text_ok(cr, "correctReason", errs)
    if len(cr) > LIM["correctReason"]: errs.append(f"correctReason {len(cr)}>900")
    tk = c["takeaway"]; text_ok(tk, "takeaway", errs)
    if len(tk) > LIM["takeaway"]: errs.append(f"takeaway {len(tk)}>200")
    if set(c["distractors"]) != set(opts) - {key}:
        errs.append(f"distractors {sorted(c['distractors'])} != {sorted(set(opts)-{key})}")
    for k, v in c["distractors"].items():
        text_ok(v, f"distractor {k}", errs)
        if len(v) > LIM["distractor"]: errs.append(f"distractor {k} {len(v)}>350")
    trap = c.get("trap")
    if trap:
        text_ok(trap, "trap", errs)
        if len(trap) > LIM["trap"]: errs.append(f"trap {len(trap)}>350")
    contrast = c.get("contrast")
    if contrast:
        if not (1 <= len(contrast) <= 5): errs.append("contrast rows")
        for row in contrast:
            if not (1 <= len(row) <= 3): errs.append("contrast cols")
            for cell in row:
                text_ok(cell, "contrast cell", errs)
                if len(cell) > LIM["cell"]: errs.append(f"contrast cell {len(cell)}>80")
    # Standard 1.0 markdown for parse-standard-v1
    lines = [f"**Poprawna odpowiedź:** {opts[key]}", "", cr, "", "**Dlaczego nie pozostałe?**", ""]
    for o in q["options"]:
        if o["id"] == key: continue
        lines.append(f"- *{o['text']}* — {c['distractors'][o['id']]}")
    if contrast:
        lines.append("")
        lines.append("| " + " | ".join(contrast[0]) + " |")
        lines.append("| " + " | ".join("---" for _ in contrast[0]) + " |")
        for row in contrast[1:]:
            lines.append("| " + " | ".join(row) + " |")
    if trap:
        lines += ["", f"> **Pułapka:** {trap}"]
    lines += ["", f"> **Zasada:** {tk}"]
    rec = {"id": qid, "correct_option_id": key, "options": q["options"], "explanation": "\n".join(lines)}
    return rec, errs

STMT_RE = re.compile(r"^\s*(\d+)\)\s+(.+?)\s*$", re.M)

def build_ss(qid, c):
    q = Q[qid]; errs = []
    key = q["correct_option_id"]
    stem_stmts = {int(n): t for n, t in STMT_RE.findall(q["text"])}
    statements = []
    truth = {}
    for n, is_true, rationale, correction in c["statements"]:
        if n not in stem_stmts: errs.append(f"stwierdzenie {n} nie występuje w trzonie"); continue
        text = stem_stmts[n]
        st = {"id": f"s{n}", "number": n, "text": text, "isTrue": is_true, "rationale": rationale}
        if is_true and correction: errs.append(f"s{n}: correction przy prawdzie")
        if not is_true and correction: st["correction"] = correction
        for fld, lim in (("text", LIM["stText"]), ("rationale", LIM["stRationale"])):
            text_ok(st[fld], f"s{n}.{fld}", errs)
            if len(st[fld]) > lim: errs.append(f"s{n}.{fld} {len(st[fld])}>{lim}")
        if "correction" in st:
            text_ok(st["correction"], f"s{n}.correction", errs)
            if len(st["correction"]) > LIM["stCorrection"]: errs.append(f"s{n}.correction >200")
        statements.append(st); truth[n] = is_true
    if set(truth) != set(stem_stmts): errs.append(f"pokrycie stwierdzeń {sorted(truth)} vs trzon {sorted(stem_stmts)}")
    if not (2 <= len(statements) <= 8): errs.append("liczba stwierdzeń")
    opt_st = {}
    for o in q["options"]:
        nums = numbers_in(o["text"])
        if not nums: errs.append(f"opcja {o['id']} bez numerów: {o['text']}")
        opt_st[o["id"]] = [f"s{n}" for n in nums]
    true_set = sorted(f"s{n}" for n, v in truth.items() if v)
    matches = [oid for oid, ids in opt_st.items() if sorted(ids) == true_set]
    if matches != [key]:
        errs.append(f"SPRZECZNOŚĆ: zbiór prawdziwych {true_set} pasuje do {matches}, klucz={key}")
    tk = c["takeaway"]; text_ok(tk, "takeaway", errs)
    if len(tk) > LIM["takeaway"]: errs.append(f"takeaway {len(tk)}>200")
    rec = {"id": qid, "questionType": "statement_set", "correct_option_id": key, "options": q["options"],
           "takeaway": tk, "statements": statements, "optionStatements": opt_st}
    if c.get("trap"):
        text_ok(c["trap"], "trap", errs); rec["trap"] = c["trap"]
    return rec, errs

def main(ids=None):
    import os
    os.makedirs("out", exist_ok=True)
    sba_rows, ss_rows, evidence, problems = [], [], {}, {}
    for qid, c in SBA.items():
        if ids and qid not in ids: continue
        rec, errs = build_sba(qid, c)
        (problems if errs else {}).update({qid: errs} if errs else {})
        if not errs: sba_rows.append(rec)
        evidence[qid] = {"type": "sba", "pages": sorted({p for p, _ in c["evidence"]}), "quotes": c["evidence"]}
    for qid, c in SS.items():
        if ids and qid not in ids: continue
        rec, errs = build_ss(qid, c)
        if errs: problems[qid] = errs
        else: ss_rows.append(rec)
        evidence[qid] = {"type": "statement_set", "pages": sorted({p for p, _ in c["evidence"]}), "quotes": c["evidence"]}
    suffix = "-pilot" if ids else ""
    with open(f"out/chs02-sba-input{suffix}.jsonl", "w", encoding="utf-8") as f:
        for r in sorted(sba_rows, key=lambda r: r["id"]): f.write(json.dumps(r, ensure_ascii=False) + "\n")
    with open(f"out/chs02-ss-input{suffix}.jsonl", "w", encoding="utf-8") as f:
        for r in sorted(ss_rows, key=lambda r: r["id"]): f.write(json.dumps(r, ensure_ascii=False) + "\n")
    json.dump(evidence, open("out/chs02-evidence.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    covered = set(SBA) | set(SS)
    missing = sorted(set(Q) - covered)
    print(f"SBA ok {len(sba_rows)} / SS ok {len(ss_rows)} / problemy {len(problems)} / bez treści {len(missing)} {missing}")
    for k, v in problems.items(): print(" !!", k, v)
    return problems

if __name__ == "__main__":
    ids = set(sys.argv[1].split(",")) if len(sys.argv) > 1 else None
    main(ids)
