# -*- coding: utf-8 -*-
"""Walidator kontraktu v2 + budowa JSONL dla batcha CHS-03."""
import json, re, sys
from chs03_blocks import BLOCKS, REVIEW

LIMITS = dict(takeaway=200, correctReason=900, distractor=350, trap=350,
              contrast_rows=5, contrast_cols=3, cell=80)
ALLOWED = {"version", "correctReason", "takeaway", "distractors", "trap", "contrast"}

# klucz poprawnej odpowiedzi per pytanie (z prod, 2026-09-06) — wszystkie mają opcje a–e
CORRECT = {
    "chs-03-001": "e", "chs-03-002": "a", "chs-03-003": "b", "chs-03-004": "d",
    "chs-03-005": "e", "chs-03-006": "e", "chs-03-007": "d", "chs-03-008": "c",
    "chs-03-009": "d", "chs-03-010": "a", "chs-03-011": "b", "chs-03-012": "c",
    "chs-03-013": "b", "chs-03-014": "a", "chs-03-015": "a", "chs-03-016": "c",
}
OPTION_IDS = set("abcde")

LETTER_RE = re.compile(r"(odpowied[źz]|opcj[aięe]|wariant)\s*[A-F]\b", re.I)
HEADING_RE = re.compile(r"(^|\n)#{1,6}\s")
EMOJI_RE = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
PAREN_LETTER_RE = re.compile(r"\(\s*[A-E]\s*(błędn|poprawn|fałsz|prawd)", re.I)


def texts(b):
    for k in ("correctReason", "takeaway", "trap"):
        if k in b:
            yield k, b[k]
    for k, v in b.get("distractors", {}).items():
        yield f"distractors.{k}", v
    for r, row in enumerate(b.get("contrast", [])):
        for c, cell in enumerate(row):
            yield f"contrast[{r}][{c}]", cell


def validate(qid, b):
    errs = []
    if set(b) - ALLOWED:
        errs.append(f"nieznane klucze: {set(b) - ALLOWED}")
    if b.get("version") != 2:
        errs.append("version != 2")
    cr = b.get("correctReason", "").strip()
    if not cr:
        errs.append("correctReason pusty")
    if len(cr) > LIMITS["correctReason"]:
        errs.append(f"correctReason {len(cr)} > {LIMITS['correctReason']}")
    for k in ("takeaway", "trap"):
        if k in b:
            if not b[k].strip():
                errs.append(f"{k} pusty")
            if len(b[k]) > LIMITS[k]:
                errs.append(f"{k} {len(b[k])} > {LIMITS[k]}")
    d = b.get("distractors", {})
    for k, v in d.items():
        if k not in OPTION_IDS:
            errs.append(f"dystraktor {k} spoza opcji")
        if k == CORRECT[qid]:
            errs.append(f"dystraktor {k} = klucz")
        if not v.strip():
            errs.append(f"dystraktor {k} pusty")
        if len(v) > LIMITS["distractor"]:
            errs.append(f"dystraktor {k} {len(v)} > {LIMITS['distractor']}")
    c = b.get("contrast")
    if c is not None:
        if not (1 <= len(c) <= LIMITS["contrast_rows"]):
            errs.append(f"contrast {len(c)} wierszy")
        for row in c:
            if not (1 <= len(row) <= LIMITS["contrast_cols"]):
                errs.append(f"contrast wiersz {len(row)} kolumn")
            for cell in row:
                if len(cell) > LIMITS["cell"]:
                    errs.append(f"contrast komórka {len(cell)} > {LIMITS['cell']}: {cell[:30]}")
        widths = {len(r) for r in c}
        if len(widths) != 1:
            errs.append("contrast: nierówna liczba kolumn")
    for name, t in texts(b):
        if LETTER_RE.search(t) or PAREN_LETTER_RE.search(t):
            errs.append(f"{name}: litera opcji")
        if HEADING_RE.search(t):
            errs.append(f"{name}: nagłówek")
        if EMOJI_RE.search(t):
            errs.append(f"{name}: emoji")
        if "Haczyk" in t or "Zapamiętaj" in t:
            errs.append(f"{name}: stara etykieta")
    return errs


def main():
    ok = True
    rows = []
    stats = dict(n=0, takeaway=0, trap=0, contrast=0, distractors=0)
    for qid in sorted(BLOCKS):
        b = BLOCKS[qid]
        errs = validate(qid, b)
        if errs:
            ok = False
            print(f"FAIL {qid}: " + "; ".join(errs))
        stats["n"] += 1
        stats["takeaway"] += "takeaway" in b
        stats["trap"] += "trap" in b
        stats["contrast"] += "contrast" in b
        stats["distractors"] += len(b.get("distractors", {}))
        rows.append({"id": qid, "source": "writer", "blocks": b,
                     "refs": ["explanation_legacy (Standard 1.0)", "trzon pytania"] +
                             [f"DO PRZEGLĄDU: {r}" for r in REVIEW.get(qid, [])]})
    with open("chs03-ufo-v2.jsonl", "w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    with open("chs03-batch.json", "w", encoding="utf-8") as f:
        json.dump(rows, f, ensure_ascii=False)
    print("PASS" if ok else "ERRORS", stats)
    lens = [len(b["correctReason"]) for b in BLOCKS.values()]
    print("correctReason min/max:", min(lens), max(lens))
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
