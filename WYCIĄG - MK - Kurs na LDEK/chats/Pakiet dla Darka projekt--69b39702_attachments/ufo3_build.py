"""Builder UFO 3.0: batch.txt ⇄ JSONL.

Tryby:
  python3 ufo3_build.py build  batch.txt  [--out-prefix out/batch] [--source writer]
      batch.txt (format fabryki 3.0) → out/batch.full.jsonl (do audytu)
                                     + out/batch.apply.jsonl (do apply-blocks.mjs)
  python3 ufo3_build.py export rows.jsonl [--out batch.txt]
      eksport z bazy (id, text, options, correct_option_id, explanation_blocks,
      explanation) → batch.txt z polami UFO wypełnionymi tym, co da się przenieść
      z v2, i znacznikami TODO tam, gdzie pisarz musi uzupełnić.

Format pól UFO w batch.txt — patrz 04-fabryka-ufo3/README.md, sekcja „Format”.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys

from ufo3_contract import parse_option_set

KEYS = ["ID", "TEMAT", "TYP", "POZIOM", "PYTANIE", "KLUCZ", "ZASADA", "WYJAŚNIENIE",
        "PIVOT", "DLACZEGO-NIE", "PUŁAPKA", "KONTRAST", "STWIERDZENIA", "PROJEKT"]
KEY_RE = re.compile(r"^(" + "|".join(re.escape(k) for k in KEYS) + r"):\s?(.*)$")
OPTION_RE = re.compile(r"^([A-F])\.\s+(.*)$")
STEM_STATEMENT_RE = re.compile(r"^\s*(\d+)[).]\s+(.*\S)\s*$")
TRUE_WORDS = {"p", "prawda", "true", "t"}
FALSE_WORDS = {"f", "fałsz", "falsz", "false"}


class BuildError(Exception):
    pass


def split_blocks(raw: str) -> list[str]:
    parts = re.split(r"(?m)^---\s*$", raw)
    return [p.strip("\n") for p in parts if p.strip()]


def parse_fields(block: str) -> dict[str, str]:
    fields: dict[str, list[str]] = {}
    current = None
    for line in block.splitlines():
        m = KEY_RE.match(line)
        if m:
            current = m.group(1)
            fields[current] = [m.group(2)] if m.group(2) else []
        elif current:
            fields[current].append(line)
    return {k: "\n".join(v).strip("\n") for k, v in fields.items()}


def parse_question(pytanie: str) -> tuple[str, list[dict]]:
    """Opcje = ostatni ciąg linii „A. …”, „B. …”, … w kolejności liter.

    Dzięki temu „A. facialis” albo „E. coli” w trzonie nie stają się opcjami.
    """
    lines = pytanie.splitlines()
    start = None
    for i, line in enumerate(lines):
        if re.match(r"^A\.\s+\S", line) and any(re.match(r"^B\.\s+\S", l) for l in lines[i + 1:]):
            start = i
    if start is None:
        return pytanie.strip(), []
    options: list[dict] = []
    expected = "A"
    for line in lines[start:]:
        m = OPTION_RE.match(line)
        if m and m.group(1) == expected:
            options.append({"id": m.group(1).lower(), "text": m.group(2).strip()})
            expected = chr(ord(expected) + 1)
        elif options and line.strip():
            options[-1]["text"] += " " + line.strip()
    return "\n".join(lines[:start]).strip(), options


def paragraphs(text: str) -> str:
    chunks = [re.sub(r"\s*\n\s*", " ", c.strip()) for c in re.split(r"\n\s*\n", text) if c.strip()]
    return "\n\n".join(chunks)


def one_line(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def parse_contrast(text: str) -> list[list[str]] | None:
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


def parse_distractors(text: str) -> dict[str, str]:
    """Linie „b: komentarz”. Kontynuacja = linia bez prefiksu „x: ”."""
    out: dict[str, str] = {}
    current = None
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


def parse_statements(text: str, stem: str) -> list[dict]:
    stem_texts = {int(m.group(1)): m.group(2) for m in
                  (STEM_STATEMENT_RE.match(l) for l in stem.splitlines()) if m}
    out = []
    for line in text.splitlines():
        if not line.strip():
            continue
        cells = [c.strip() for c in line.split(" | ")]
        if len(cells) not in (4, 5) or any("|" in c for c in cells):
            raise BuildError(f"STWIERDZENIA: oczekiwano 4–5 kolumn rozdzielonych „ | ” "
                             f"(bez „|” w treści) w „{line}”")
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
            raise BuildError(f"STWIERDZENIA {num}: prawdziwe ma 4 kolumny (bez korekty) — "
                             f"sprawdź, czy w uzasadnieniu nie ma „ | ”")
        st = {"id": f"s{num}", "number": num, "label": cells[2], "text": stem_texts[num],
              "isTrue": is_true, "rationale": cells[3]}
        if not is_true:
            st["correction"] = cells[4] if len(cells) > 4 and cells[4] else None
        out.append(st)
    return sorted(out, key=lambda s: s["number"])


def option_statements(options: list[dict], statements: list[dict]) -> dict[str, list[str]]:
    numbers = [s["number"] for s in statements]
    out = {}
    for opt in options:
        parsed = parse_option_set(opt["text"], numbers)
        if parsed is None:
            raise BuildError(f"opcja {opt['id']} „{opt['text']}” nie jest zestawem numerów")
        out[opt["id"]] = [f"s{n}" for n in parsed]
    return out


def parse_pivot(text: str, is_set: bool) -> dict | None:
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


def evidence(projekt: str) -> list[str]:
    return [l.split(":", 1)[1].strip() for l in projekt.splitlines() if l.lower().startswith("dowód:")]


def build_one(block: str) -> tuple[dict, dict]:
    f = parse_fields(block)
    qid = f.get("ID", "").strip()
    if not qid:
        raise BuildError("brak ID")
    stem, options = parse_question(f.get("PYTANIE", ""))
    if len(options) < 2:
        raise BuildError("PYTANIE: nie znaleziono opcji A., B., …")
    key = f.get("KLUCZ", "").strip().lower()
    is_set = bool(f.get("STWIERDZENIA", "").strip())
    blocks: dict = {"version": 3,
                    "questionType": "statement_set" if is_set else "single_best_answer",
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
    apply = {"id": qid, "blocks": blocks, "refs": evidence(f.get("PROJEKT", ""))}
    return full, apply


def cmd_build(args) -> int:
    raw = open(args.batch, encoding="utf-8").read()
    fulls, applies, errors = [], [], []
    for block in split_blocks(raw):
        try:
            full, apply = build_one(block)
            apply["source"] = args.source
            fulls.append(full)
            applies.append(apply)
        except BuildError as exc:
            head = block.splitlines()[0] if block else "?"
            errors.append(f"{head}: {exc}")
    prefix = args.out_prefix or os.path.splitext(args.batch)[0]
    os.makedirs(os.path.dirname(prefix) or ".", exist_ok=True)
    for suffix, rows in ((".full.jsonl", fulls), (".apply.jsonl", applies)):
        with open(prefix + suffix, "w", encoding="utf-8") as fh:
            for r in rows:
                fh.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"zbudowano {len(fulls)} pozycji → {prefix}.full.jsonl, {prefix}.apply.jsonl")
    for e in errors:
        print("BŁĄD", e)
    return 1 if errors else 0


# ---------- eksport z bazy do batch.txt (strumienie A–D) ----------

V22_RE = re.compile(r"^\*\*(\d+)\)\s+(.+?)\s+—\s+(prawda|fałsz)\.\*\*\s*(.*)$", re.S)


def _v2_statements(correct_reason: str) -> list[tuple[int, str, bool, str]] | None:
    out = []
    for para in re.split(r"\n\s*\n", correct_reason.strip()):
        m = V22_RE.match(para.strip())
        if not m:
            return None
        out.append((int(m.group(1)), m.group(2), m.group(3) == "prawda", one_line(m.group(4))))
    return out or None


def export_one(row: dict) -> str:
    blocks = row.get("explanation_blocks") or {}
    options = row["options"]
    key = row["correct_option_id"]
    numbers = [int(m.group(1)) for m in (STEM_STATEMENT_RE.match(l) for l in row["text"].splitlines()) if m]
    is_set = bool(numbers) and all(parse_option_set(o["text"], numbers) for o in options)
    lines = [f"ID: {row['id']}", f"TEMAT: {row.get('topic_id', '')}",
             f"TYP: {'T-OCEN' if is_set else 'T-UZUP'}", "", "PYTANIE:", row["text"].strip(), ""]
    lines += [f"{o['id'].upper()}. {one_line(o['text'])}" for o in options]
    lines += ["", f"KLUCZ: {key}", ""]
    lines.append(f"ZASADA: {blocks.get('takeaway') or 'TODO'}")
    v2_set = _v2_statements(blocks.get("correctReason", "")) if is_set else None
    if is_set:
        lines.append("STWIERDZENIA:")
        if v2_set:
            for num, label, is_true, why in v2_set:
                cells = [str(num), "P" if is_true else "F", label, why]
                if not is_true:
                    cells.append("TODO korekta")
                lines.append(" | ".join(cells))
        else:
            lines += [f"{n} | TODO | TODO etykieta | TODO uzasadnienie" for n in numbers]
        lines.append("PIVOT: TODO numer | TODO kryterium")
    else:
        lines.append("WYJAŚNIENIE:")
        lines.append(blocks.get("correctReason") or row.get("explanation") or "TODO")
        lines.append("PIVOT: TODO litera | TODO kryterium")
        lines.append("DLACZEGO-NIE:")
        distractors = blocks.get("distractors") or {}
        for o in options:
            if o["id"] != key:
                lines.append(f"{o['id']}: {distractors.get(o['id']) or 'TODO'}")
    lines.append(f"PUŁAPKA: {blocks.get('trap') or ''}".rstrip())
    if blocks.get("contrast"):
        lines.append("KONTRAST:")
        for i, r in enumerate(blocks["contrast"]):
            lines.append("| " + " | ".join(r) + " |")
            if i == 0:
                lines.append("|" + "---|" * len(r))
    lines += ["", "PROJEKT:", "źródło: eksport z bazy (UFO 2.x)"]
    return "\n".join(lines)


def cmd_export(args) -> int:
    rows = [json.loads(l) for l in open(args.rows, encoding="utf-8") if l.strip()]
    text = "\n\n---\n\n".join(export_one(r) for r in rows) + "\n"
    out = args.out or os.path.splitext(args.rows)[0] + ".txt"
    open(out, "w", encoding="utf-8").write(text)
    todo = text.count("TODO")
    print(f"wyeksportowano {len(rows)} pytań → {out} ({todo} znaczników TODO)")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build")
    b.add_argument("batch")
    b.add_argument("--out-prefix")
    b.add_argument("--source", default="writer", choices=["parser", "converter", "writer", "manual"])
    e = sub.add_parser("export")
    e.add_argument("rows")
    e.add_argument("--out")
    args = ap.parse_args()
    return cmd_build(args) if args.cmd == "build" else cmd_export(args)


if __name__ == "__main__":
    sys.exit(main())
