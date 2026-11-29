"""Builder UFO 3.0: batch.txt → JSONL (kopia trybu build z claude/ufo3/scripts/ufo3_build.py).

  python3 ufo3_build.py build batch.txt [--out-prefix out/batch]
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ufo3_contract import parse_option_set  # noqa: E402

KEYS = ["ID", "TEMAT", "TYP", "POZIOM", "PYTANIE", "KLUCZ", "ZASADA", "WYJAŚNIENIE",
        "PIVOT", "DLACZEGO-NIE", "PUŁAPKA", "KONTRAST", "STWIERDZENIA", "PROJEKT"]
KEY_RE = re.compile(r"^(" + "|".join(re.escape(k) for k in KEYS) + r"):\s?(.*)$")
OPTION_RE = re.compile(r"^([A-F])\.\s+(.*)$")
STEM_STATEMENT_RE = re.compile(r"^\s*(\d+)[).]\s+(.*\S)\s*$")
TRUE_WORDS = {"p", "prawda", "true", "t"}
FALSE_WORDS = {"f", "fałsz", "falsz", "false"}


class BuildError(Exception):
    pass


def split_blocks(raw):
    return [p.strip("\n") for p in re.split(r"(?m)^---\s*$", raw) if p.strip()]


def parse_fields(block):
    fields, current = {}, None
    for line in block.splitlines():
        m = KEY_RE.match(line)
        if m:
            current = m.group(1)
            fields[current] = [m.group(2)] if m.group(2) else []
        elif current:
            fields[current].append(line)
    return {k: "\n".join(v).strip("\n") for k, v in fields.items()}


def parse_question(pytanie):
    lines = pytanie.splitlines()
    start = None
    for i, line in enumerate(lines):
        if re.match(r"^A\.\s+\S", line) and any(re.match(r"^B\.\s+\S", l) for l in lines[i + 1:]):
            start = i
    if start is None:
        return pytanie.strip(), []
    options, expected = [], "A"
    for line in lines[start:]:
        m = OPTION_RE.match(line)
        if m and m.group(1) == expected:
            options.append({"id": m.group(1).lower(), "text": m.group(2).strip()})
            expected = chr(ord(expected) + 1)
        elif options and line.strip():
            options[-1]["text"] += " " + line.strip()
    return "\n".join(lines[:start]).strip(), options


def paragraphs(text):
    chunks = [re.sub(r"\s*\n\s*", " ", c.strip()) for c in re.split(r"\n\s*\n", text) if c.strip()]
    return "\n\n".join(chunks)


def one_line(text):
    return re.sub(r"\s+", " ", text).strip()


def parse_contrast(text):
    rows = []
    for line in text.splitlines():
        line = line.strip()
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
            continue
        rows.append(cells)
    return rows or None


def parse_distractors(text):
    out, current = {}, None
    for line in text.splitlines():
        m = re.match(r"^\s*([A-Fa-f])\s*:\s+(.*)$", line)
        if m:
            current = m.group(1).lower()
            if current in out:
                raise BuildError(f"DLACZEGO-NIE: litera {current} dwa razy")
            out[current] = m.group(2).strip()
        elif current and line.strip():
            out[current] += " " + line.strip()
    return out


def parse_statements(text, stem):
    stem_texts = {int(m.group(1)): m.group(2) for m in
                  (STEM_STATEMENT_RE.match(l) for l in stem.splitlines()) if m}
    out = []
    for line in text.splitlines():
        if not line.strip():
            continue
        cells = [c.strip() for c in line.split(" | ")]
        if len(cells) not in (4, 5) or any("|" in c for c in cells):
            raise BuildError(f"STWIERDZENIA: oczekiwano 4–5 kolumn rozdzielonych „ | ” w „{line}”")
        if not cells[0].rstrip(").").isdigit():
            raise BuildError(f"STWIERDZENIA: numer „{cells[0]}”")
        num = int(cells[0].rstrip(")."))
        verdict = cells[1].lower()
        if verdict in TRUE_WORDS:
            is_true = True
        elif verdict in FALSE_WORDS:
            is_true = False
        else:
            raise BuildError(f"STWIERDZENIA {num}: werdykt „{cells[1]}” (P/F)")
        if num not in stem_texts:
            raise BuildError(f"STWIERDZENIA {num}: brak stwierdzenia {num}) w PYTANIE")
        if is_true and len(cells) == 5:
            raise BuildError(f"STWIERDZENIA {num}: prawdziwe ma 4 kolumny (bez korekty)")
        st = {"id": f"s{num}", "number": num, "label": cells[2], "text": stem_texts[num],
              "isTrue": is_true, "rationale": cells[3]}
        if not is_true:
            st["correction"] = cells[4] if len(cells) > 4 and cells[4] else None
        out.append(st)
    return sorted(out, key=lambda s: s["number"])


def option_statements(options, statements):
    numbers = [s["number"] for s in statements]
    out = {}
    for opt in options:
        parsed = parse_option_set(opt["text"], numbers)
        if parsed is None:
            raise BuildError(f"opcja {opt['id']} „{opt['text']}” nie jest zestawem numerów")
        out[opt["id"]] = [f"s{n}" for n in parsed]
    return out


def parse_pivot(text, is_set):
    if not text.strip():
        return None
    target, sep, criterion = text.partition("|")
    target = target.strip().lower()
    if not sep:
        raise BuildError(f"PIVOT: oczekiwano „cel | kryterium”, jest „{text.strip()}”")
    if is_set:
        number = target.lstrip("s")
        if not number.isdigit():
            raise BuildError(f"PIVOT: numer stwierdzenia „{target}”")
        return {"statement": f"s{int(number)}", "criterion": criterion.strip()}
    if not re.fullmatch(r"[a-f]", target):
        raise BuildError(f"PIVOT: litera opcji „{target}”")
    return {"option": target, "criterion": criterion.strip()}


def evidence(projekt):
    return [l.split(":", 1)[1].strip() for l in projekt.splitlines() if l.lower().startswith("dowód:")]


def build_one(block):
    f = parse_fields(block)
    qid = f.get("ID", "").strip()
    if not qid:
        raise BuildError("brak ID")
    stem, options = parse_question(f.get("PYTANIE", ""))
    if len(options) < 2:
        raise BuildError("PYTANIE: nie znaleziono opcji A., B., …")
    key = f.get("KLUCZ", "").strip().lower()
    is_set = bool(f.get("STWIERDZENIA", "").strip())
    blocks = {"version": 3, "questionType": "statement_set" if is_set else "single_best_answer",
              "takeaway": one_line(f.get("ZASADA", ""))}
    if f.get("WYJAŚNIENIE", "").strip():
        blocks["correctReason"] = paragraphs(f["WYJAŚNIENIE"])
    if is_set:
        statements = parse_statements(f["STWIERDZENIA"], stem)
        blocks["statements"] = statements
        blocks["optionStatements"] = option_statements(options, statements)
    else:
        blocks["distractors"] = parse_distractors(f.get("DLACZEGO-NIE", ""))
    pivot = parse_pivot(f.get("PIVOT", ""), is_set)
    if pivot:
        blocks["pivot"] = pivot
    if f.get("PUŁAPKA", "").strip():
        blocks["trap"] = one_line(f["PUŁAPKA"])
    contrast = parse_contrast(f.get("KONTRAST", ""))
    if contrast:
        blocks["contrast"] = contrast
    full = {"id": qid, "topic": f.get("TEMAT", "").strip(), "text": stem, "options": options,
            "correct_option_id": key, "blocks": blocks}
    return full, {"id": qid, "blocks": blocks, "refs": evidence(f.get("PROJEKT", ""))}


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build")
    b.add_argument("batch")
    b.add_argument("--out-prefix")
    args = ap.parse_args()
    raw = open(args.batch, encoding="utf-8").read()
    fulls, errors = [], []
    for block in split_blocks(raw):
        try:
            full, _ = build_one(block)
            fulls.append(full)
        except BuildError as exc:
            errors.append(f"{block.splitlines()[0] if block else '?'}: {exc}")
    prefix = args.out_prefix or os.path.splitext(args.batch)[0]
    os.makedirs(os.path.dirname(prefix) or ".", exist_ok=True)
    with open(prefix + ".full.jsonl", "w", encoding="utf-8") as fh:
        for r in fulls:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"zbudowano {len(fulls)} pozycji → {prefix}.full.jsonl")
    for e in errors:
        print("BŁĄD", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
