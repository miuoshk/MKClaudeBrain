# Dodanie pytań do bazy danych

## Human

mamy pytania, ktore przepisal z naszej madrej ksiazki z testami z LDEK u chat gpt., jest warstwa tekstowa, jest odpowiedz. to jest zachowawcza. Dodaj ją do naszej bazy, zaciągnij jako pytania CEMowe (wzór - protetyka), dorób do każdego ufo zgodnie ze standardem i wrzuc na supabase

[attachment: zachowawcza_476_pytan.txt]

## Assistant

Zaczynam od przejrzenia konwencji projektu i struktury protetyki w bazie, żeby zachowawcza weszła 1:1 w tym samym formacie.

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

Teraz toolkit UFO 3.0 z projektu.

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

## Human

kurwa ale co ty robisz. ja ci dalem txt zachowawczej!

## Assistant

_[Claude used Bash]_

**Claude created `ufo3_contract.py`**

```python
"""Kontrakt UFO 3.0 — jedno źródło prawdy dla fabryki (port 1:1 do Zod i SQL).
Kopia z claude/ufo3/scripts/ufo3_contract.py (projekt Kurs na LDEK)."""
from __future__ import annotations

import json
import re
import sys

LIMITS = {
    "takeaway": 200, "correctReason": 900, "correctReasonStatementSet": 300,
    "distractor": 350, "trap": 350, "contrastCell": 80, "contrastRowsMin": 2,
    "contrastRows": 5, "contrastColsMin": 2, "contrastCols": 3, "pivotCriterion": 120,
    "statementId": 40, "statementLabel": 60, "statementText": 200,
    "statementRationale": 350, "statementCorrection": 200, "statementsMin": 2,
    "statementsMax": 12,
}

SBA_KEYS = {"version", "questionType", "takeaway", "correctReason", "distractors",
            "pivot", "trap", "contrast"}
SS_KEYS = {"version", "questionType", "takeaway", "correctReason", "statements",
           "optionStatements", "pivot", "trap", "contrast"}
STATEMENT_KEYS = {"id", "number", "label", "text", "isTrue", "rationale", "correction"}

TEXT_RULES = [
    ("T1", re.compile(r"(?i:odpowied\w*|opcj\w*|wariant\w*)\s+\(?[A-F]\b"), "litera opcji"),
    ("T2", re.compile(r"(^|\n)#{1,6}\s"), "nagłówek markdown"),
    ("T4", re.compile(
        r"zgodnie z materiałem|w (tym|tym samym) podziale|według (skryptu|źródła|podręcznika|autorów)"
        r"|materiał (podaje|wymienia)|w prezentacji|jak podano", re.I), "meta-odwołanie do źródła"),
    ("T5", re.compile(r"\b\w+(łeś|łaś|łbyś|łabyś)\b|\bpewn(y|a) jesteś\b|\bjesteś pewn(y|a)\b", re.I),
     "forma rodzajowa 2. os."),
    ("T7", re.compile(r"(wszystkie|żadna|żaden|żadne) z powyższych", re.I), "odwołanie pozycyjne"),
    ("T9", re.compile(r"\bTODO\b"), "niewypełniony znacznik TODO"),
]
IMPERATIVE_RE = re.compile(r"^\s*(Usuń|Dodaj|Zaznacz|Wybierz|Pamiętaj|Należy pamiętać)\b", re.I)
EMOJI_ALLOWED = {0x2640, 0x2642}


def _is_emoji(ch):
    cp = ord(ch)
    if cp in EMOJI_ALLOWED:
        return False
    return (0x2600 <= cp <= 0x27BF or 0x2B00 <= cp <= 0x2BFF or 0x1F000 <= cp <= 0x1FAFF
            or cp == 0xFE0F)


def text_issues(text, where):
    out = []
    for code, rx, label in TEXT_RULES:
        if rx.search(text):
            out.append(f"{code} {where}: {label}")
    if any(_is_emoji(ch) for ch in text):
        out.append(f"T3 {where}: emoji")
    if '"' in text:
        out.append(f"T8 {where}: prosty cudzysłów (użyj „ ”)")
    return out


def _str(value, where, maximum, errors, required=True, minimum=1):
    if value is None:
        if required:
            errors.append(f"C02 brak pola {where}")
        return None
    if not isinstance(value, str):
        errors.append(f"C02 {where}: oczekiwano tekstu")
        return None
    if len(value.strip()) < minimum:
        errors.append(f"C02 {where}: puste")
        return None
    if len(value) > maximum:
        errors.append(f"C03 {where}: {len(value)} > {maximum} znaków")
    errors.extend(text_issues(value, where))
    return value


def _contrast(value, errors):
    if value is None:
        return
    if not isinstance(value, list) or not all(isinstance(r, list) for r in value):
        errors.append("C03 contrast: oczekiwano tablicy tablic")
        return
    if not LIMITS["contrastRowsMin"] <= len(value) <= LIMITS["contrastRows"]:
        errors.append(f"C03 contrast: {len(value)} wierszy (dozwolone 2–5 z nagłówkiem)")
    if len({len(r) for r in value}) != 1:
        errors.append("C03 contrast: wiersze o różnej liczbie kolumn")
    for r_i, row in enumerate(value):
        if not LIMITS["contrastColsMin"] <= len(row) <= LIMITS["contrastCols"]:
            errors.append(f"C03 contrast[{r_i}]: {len(row)} kolumn (2–3)")
        for c_i, cell in enumerate(row):
            _str(cell, f"contrast[{r_i}][{c_i}]", LIMITS["contrastCell"], errors)


def option_ids(options):
    return [str(o["id"]) for o in options]


def validate_sba(blocks, options, key, errors, stem=None):
    unknown = set(blocks) - SBA_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReason"], errors)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    distractors = blocks.get("distractors")
    expected = [i for i in option_ids(options) if i != key]
    if not isinstance(distractors, dict):
        errors.append("C02 brak pola distractors")
        distractors = {}
    missing = [i for i in expected if i not in distractors]
    extra = [i for i in distractors if i not in expected]
    if missing:
        errors.append(f"C02 distractors: brak komentarza dla {missing}")
    if extra:
        errors.append(f"C05 distractors: klucze spoza opcji albo klucz poprawny {extra}")
    for oid, text in distractors.items():
        value = _str(text, f"distractors.{oid}", LIMITS["distractor"], errors)
        if value and IMPERATIVE_RE.search(value):
            errors.append(f"T6 distractors.{oid}: tryb rozkazujący na początku")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"option", "criterion"}:
        errors.append("C05 pivot SBA: wymagane dokładnie {option, criterion}")
    if not isinstance(pivot.get("option"), str) or pivot.get("option") not in expected:
        errors.append(f"C05 pivot.option={pivot.get('option')!r} nie jest dystraktorem")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


SET_TOKEN_RE = re.compile(r"\d+")


def parse_option_set(text, all_numbers):
    t = text.strip().lower().rstrip(".")
    if t in {"wszystkie wymienione", "wszystkie", "wszystkie stwierdzenia"}:
        return list(all_numbers)
    t = re.sub(r"^(tylko|wyłącznie)\s+", "", t)
    if not re.fullmatch(r"\d+(\s*,\s*\d+)*(\s*,?\s+(i|oraz)\s+\d+)?", t):
        return None
    nums = [int(n) for n in SET_TOKEN_RE.findall(t)]
    if len(set(nums)) != len(nums) or 0 in nums:
        return None
    return sorted(nums)


def validate_statement_set(blocks, options, key, errors, stem=None):
    unknown = set(blocks) - SS_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    if "distractors" in blocks:
        errors.append("C01 statement_set nie ma pola distractors")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReasonStatementSet"],
         errors, required=False)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    statements = blocks.get("statements")
    if not isinstance(statements, list):
        errors.append("C02 brak pola statements")
        return
    if not LIMITS["statementsMin"] <= len(statements) <= LIMITS["statementsMax"]:
        errors.append(f"C03 statements: {len(statements)} (dozwolone 2–12)")
    ids, numbers = [], []
    if stem is not None:
        stem_numbers = sorted(int(m.group(1)) for m in
                              (re.match(r"^\s*(\d+)[).]\s+\S", l) for l in stem.splitlines()) if m)
        declared = sorted(st.get("number") for st in statements
                          if isinstance(st, dict) and isinstance(st.get("number"), int))
        if stem_numbers and stem_numbers != declared:
            errors.append(f"C06 stwierdzenia w trzonie {stem_numbers} ≠ w blokach {declared}")
    true_ids = set()
    for i, st in enumerate(statements):
        where = f"statements[{i}]"
        if not isinstance(st, dict):
            errors.append(f"C02 {where}: oczekiwano obiektu")
            continue
        if set(st) - STATEMENT_KEYS:
            errors.append(f"C01 {where}: nieznane pola {sorted(set(st) - STATEMENT_KEYS)}")
        sid = st.get("id")
        if not isinstance(sid, str) or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,39}", sid, re.I):
            errors.append(f"C02 {where}.id niepoprawne")
        else:
            ids.append(sid)
        num = st.get("number")
        if not isinstance(num, int):
            errors.append(f"C02 {where}.number wymagany")
        else:
            numbers.append(num)
        _str(st.get("label"), f"{where}.label", LIMITS["statementLabel"], errors)
        _str(st.get("text"), f"{where}.text", LIMITS["statementText"], errors)
        _str(st.get("rationale"), f"{where}.rationale", LIMITS["statementRationale"], errors)
        is_true = st.get("isTrue")
        if not isinstance(is_true, bool):
            errors.append(f"C02 {where}.isTrue wymagany")
            continue
        if is_true:
            if isinstance(sid, str):
                true_ids.add(sid)
            if st.get("correction") is not None:
                errors.append(f"C02 {where}: prawdziwe stwierdzenie nie ma correction")
        else:
            _str(st.get("correction"), f"{where}.correction", LIMITS["statementCorrection"], errors)
    if len(set(ids)) != len(ids):
        errors.append("C02 statements: zduplikowane id")
    if sorted(numbers) != list(range(1, len(numbers) + 1)):
        errors.append(f"C02 statements: numery muszą być ciągłe od 1, są {sorted(numbers)}")
    by_number = {st.get("number"): st.get("id") for st in statements
                 if isinstance(st, dict) and isinstance(st.get("id"), str)}
    opt_sets = blocks.get("optionStatements")
    if not isinstance(opt_sets, dict):
        errors.append("C02 brak pola optionStatements")
        return
    if set(opt_sets) != set(option_ids(options)):
        errors.append("C06 optionStatements: klucze ≠ id opcji")
    seen = {}
    for opt in options:
        oid = str(opt["id"])
        declared = opt_sets.get(oid)
        if not isinstance(declared, list) or not declared or not all(isinstance(x, str) for x in declared):
            errors.append(f"C06 optionStatements.{oid}: pusty albo nie lista id")
            continue
        unknown_ids = [s for s in declared if s not in ids]
        if unknown_ids:
            errors.append(f"C06 optionStatements.{oid}: nieznane stwierdzenia {unknown_ids}")
        parsed = parse_option_set(opt["text"], sorted(numbers))
        if parsed is None:
            errors.append(f"C06 opcja {oid} „{opt['text']}” nie jest zestawem numerów")
        elif any(n not in by_number for n in parsed):
            errors.append(f"C06 opcja {oid} „{opt['text']}” wskazuje nieistniejące stwierdzenie")
        else:
            if sorted(declared) != sorted(by_number[n] for n in parsed):
                errors.append(f"C06 optionStatements.{oid} ≠ tekst opcji „{opt['text']}”")
        sig = tuple(sorted(declared))
        if sig in seen:
            errors.append(f"C06 opcje {seen[sig]} i {oid} mają ten sam zestaw")
        seen[sig] = oid
    key_set = opt_sets.get(key) if isinstance(opt_sets.get(key), list) else []
    if sorted(str(x) for x in key_set) != sorted(str(x) for x in true_ids):
        errors.append("C06 zestaw klucza ≠ zbiór stwierdzeń prawdziwych")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"statement", "criterion"}:
        errors.append("C05 pivot statement_set: wymagane dokładnie {statement, criterion}")
    if not isinstance(pivot.get("statement"), str) or pivot.get("statement") not in ids:
        errors.append(f"C05 pivot.statement={pivot.get('statement')!r} nie istnieje")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


def validate_blocks(blocks, options, key, stem=None):
    errors = []
    if not isinstance(blocks, dict):
        return ["C01 bloki nie są obiektem"]
    ids = option_ids(options)
    if len(set(ids)) != len(ids):
        errors.append(f"C02 zduplikowane id opcji {ids}")
    if key not in ids:
        errors.append(f"C02 klucz {key!r} nie jest opcją")
    if blocks.get("version") != 3:
        errors.append(f"C01 version={blocks.get('version')!r} (wymagane 3)")
    qtype = blocks.get("questionType")
    if qtype == "single_best_answer":
        validate_sba(blocks, options, key, errors, stem)
    elif qtype == "statement_set":
        validate_statement_set(blocks, options, key, errors, stem)
    else:
        errors.append(f"C01 questionType={qtype!r}")
        return errors
    takeaway = blocks.get("takeaway") if isinstance(blocks.get("takeaway"), str) else ""
    if "**" in takeaway or re.search(r"(^|\n)\s*[-*]\s", takeaway):
        errors.append("C08 takeaway: bold albo lista w Zasadzie")
    return errors


def iter_jsonl(path):
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            if line.strip():
                yield n, json.loads(line)


if __name__ == "__main__":
    bad = 0
    for _, row in iter_jsonl(sys.argv[1]):
        errs = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        if errs:
            bad += 1
            print(f"FAIL {row['id']}", *errs, sep="\n  ")
    print(f"\n{bad} pozycji z błędami kontraktu")
    sys.exit(1 if bad else 0)

```

**Claude created `ufo3_build.py`**

```python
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

```

**Claude created `ufo3_audit.py`**

```python
"""Audyt UFO 3.0: kontrakt (FAIL) + reguły redakcyjne (WARN). Kopia claude/ufo3/scripts/ufo3_audit.py.

  python3 ufo3_audit.py out/batch.full.jsonl [--report out/batch.audyt.md] [--strict]
"""
from __future__ import annotations

import argparse
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ufo3_contract import iter_jsonl, validate_blocks  # noqa: E402

STOP = set("""
oraz albo lub czyli jest są być było była były może mogą nie się jako przez przy
dla tego tej ten ta to te tych tym które który która których jego jej ich także
więc jednak tylko także bardzo zwykle często także już też jeszcze między nad pod
""".split())
QUALIFIERS = ["zawsze", "nigdy", "wyłącznie", "jedynie", "główn", "dopiero", "natychmiast",
              "niezmienion", "każd", "wszystk", "tylko", "bez "]
WORD_RE = re.compile(r"[a-ząćęłńóśźż0-9]+", re.I)


def stems(text):
    out = set()
    for w in WORD_RE.findall((text or "").lower()):
        if len(w) < 4 or w in STOP or w.isdigit():
            continue
        out.add(w[:5])
    return out


def overlap(a, b):
    sa, sb = stems(a), stems(b)
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / min(len(sa), len(sb))


def words(text):
    return len(WORD_RE.findall(text or ""))


def paragraphs(text):
    return [p for p in re.split(r"\n\s*\n", (text or "").strip()) if p.strip()]


def editorial(row):
    try:
        return _editorial(row)
    except (TypeError, AttributeError, KeyError, ValueError) as exc:
        return [f"C00 struktura bloków uniemożliwia audyt redakcyjny ({type(exc).__name__})"], []


def _editorial(row):
    fail, warn = [], []
    b = row.get("blocks") or {}
    takeaway, trap = b.get("takeaway", ""), b.get("trap", "")
    reason = b.get("correctReason", "")
    is_set = b.get("questionType") == "statement_set"
    options = {o["id"]: o["text"] for o in row["options"]}
    pivot = b.get("pivot") or {}
    if trap:
        sim = overlap(takeaway, trap)
        if sim >= 0.5:
            fail.append(f"C07 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
        elif sim >= 0.35:
            warn.append(f"E12 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
    if len(takeaway) > 140 or takeaway.count("+") >= 3:
        warn.append(f"E01 Zasada {len(takeaway)} znaków / {takeaway.count('+')}×„+”")
    if re.match(r"\s*(pamiętaj|należy pamiętać|warto pamiętać)", takeaway, re.I):
        warn.append("E01 Zasada zaczyna się od „Pamiętaj”")
    for name, text in (("trap", trap), *((f"dystraktor {k}", v) for k, v in (b.get("distractors") or {}).items())):
        if len(re.findall(r"\*\*[^*]+\*\*", text)) > 1:
            warn.append(f"E08 bold w {name} > 1")
    paras = paragraphs(reason)
    if not is_set and reason:
        if words(reason) > 70 or len(paras) > 3:
            warn.append(f"E02 Wyjaśnienie {words(reason)} słów, {len(paras)} akapity")
        if paras and overlap(paras[-1], takeaway) > 0.6:
            warn.append("E04 ostatni akapit Wyjaśnienia powtarza Zasadę")
        bolds = len(re.findall(r"\*\*[^*]+\*\*", reason))
        if bolds == 0 or bolds > 3:
            warn.append(f"E08 bold w Wyjaśnieniu: {bolds}")
        for i, p in enumerate(paras, 1):
            if p.count("→") > 3:
                warn.append(f"E09 akapit {i}: {p.count('→')} strzałek")
        if paras and not (stems(paras[0]) & stems(row.get("text", ""))):
            warn.append("E11 akapit 1 nie nawiązuje do trzonu")
        crit = stems(pivot.get("criterion", ""))
        if paras and crit and len(crit & stems(paras[0])) / len(crit) < 0.4:
            warn.append("E05 akapit 1 nie zawiera kryterium z pivot")
    if not is_set:
        for oid, text in (b.get("distractors") or {}).items():
            if words(text) > 22:
                warn.append(f"E03 dystraktor {oid}: {words(text)} słów")
            opt = options.get(oid, "").lower()
            for q in QUALIFIERS:
                if q in opt and q not in text.lower():
                    warn.append(f"E10 dystraktor {oid}: opcja ma „{q.strip()}”, komentarz nie")
                    break
        if trap and pivot.get("option") in options:
            target = stems(options[pivot["option"]]) | stems(pivot.get("criterion", ""))
            if not (stems(trap) & target):
                warn.append("E06 Pułapka nie celuje w pivot")
    else:
        statements = b.get("statements") or []
        for st in statements:
            if len(statements) >= 9 and len(st.get("label") or "") > 40:
                warn.append(f"E15 stwierdzenie {st.get('number')}: etykieta {len(st['label'])} znaków przy {len(statements)} stwierdzeniach (≤ 40)")
            if len(st.get("rationale") or "") > 250:
                warn.append(f"E14 stwierdzenie {st.get('number')}: uzasadnienie {len(st['rationale'])} znaków")
            if len(st.get("correction") or "") > 160:
                warn.append(f"E13 stwierdzenie {st.get('number')}: korekta {len(st['correction'])} znaków")
        target_st = next((st for st in statements if st.get("id") == pivot.get("statement")), None)
        if trap and target_st:
            target = stems(target_st.get("label", "") + " " + target_st.get("text", "")) | stems(pivot.get("criterion", ""))
            if not (stems(trap) & target):
                warn.append("E06 Pułapka nie celuje w pivot")
    contrast = b.get("contrast")
    if contrast and len(contrast) > 1:
        body = stems(reason) | set().union(*(stems(s.get("rationale", "")) for s in b.get("statements") or []))
        if not [r for r in contrast[1:] if stems(" ".join(r)) - body]:
            warn.append("E07 kontrast bez nowego wymiaru")
    return fail, warn


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("full_jsonl")
    ap.add_argument("--report")
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    detail = []
    n = n_fail = n_warn = 0
    for _, row in iter_jsonl(args.full_jsonl):
        n += 1
        fails = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        structural = any(f.startswith(("C01", "C02")) and ("oczekiwano" in f or "C01" in f) for f in fails)
        ed_fail, warns = editorial(row) if not structural else ([], [])
        fails += ed_fail
        n_fail += bool(fails)
        n_warn += bool(warns)
        if fails or warns:
            detail.append(f"\n## {row['id']}\n")
            detail += [f"- **FAIL** {f}" for f in fails]
            detail += [f"- WARN {w}" for w in warns]
    summary = f"\n**{n} pozycji · {n_fail} z FAIL · {n_warn} z WARN**\n"
    if args.report:
        open(args.report, "w", encoding="utf-8").write(summary + "\n".join(detail) + "\n")
    print(summary.strip())
    print("\n".join(detail))
    return 1 if n_fail or (args.strict and n_warn) else 0


if __name__ == "__main__":
    sys.exit(main())

```

_[Claude used Bash]_

_[Claude used Bash]_

## Human

a ksiazke z zacho masz podlaczona?

## Assistant

Tak — wszystkie 23 rozdziały podręcznika zachowawczej w txt (`Downloads/Stomatologia zachowawcza/txt`) są już w workspace i to z nich idą dowody do UFO (cytat dosłowny + nr rozdziału).

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `verify_zac.py`**

```python
"""Weryfikacja cytatów w PROJEKT (zachowawcza, bez znaczników stron).

  python3 verify_zac.py praca/z01.txt [--zrodla zrodla]

Wiersz:  dowód: [Z14] „dosłowny fragment” ; „drugi fragment”
Każdy fragment w „ ” (≥ 8 słów) musi występować dosłownie w rozdziale 14
(porównanie po normalizacji: małe litery, białe znaki, cudzysłowy, myślniki).
Wiersz `wiedza-ogólna:` nie jest sprawdzany. Każde pytanie musi mieć ≥ 1 potwierdzony dowód.
"""
from __future__ import annotations

import glob
import os
import re
import sys

ZRODLA = "zrodla"
args = [a for a in sys.argv[1:] if not a.startswith("--")]
if "--zrodla" in sys.argv:
    ZRODLA = sys.argv[sys.argv.index("--zrodla") + 1]
    args = [a for a in args if a != ZRODLA]


def norm(t: str) -> str:
    t = t.lower()
    t = re.sub(r"[„”“\"«»‘’']", "", t)
    t = re.sub(r"[–—−-]", "-", t)
    t = re.sub(r"\s*-\s*", "-", t)
    t = re.sub(r"\s+", " ", t)
    return t.strip(" .,;:")


CH = {}
for path in glob.glob(os.path.join(ZRODLA, "*.txt")):
    num = int(os.path.basename(path).split("_")[0])
    CH[num] = norm(open(path, encoding="utf-8").read())
ALL = " ".join(CH.values())

bad_total = 0
for path in args:
    raw = open(path, encoding="utf-8").read()
    for block in re.split(r"(?m)^---\s*$", raw):
        m = re.search(r"(?m)^ID:\s*(\S+)", block)
        if not m:
            continue
        qid = m.group(1)
        ok = 0
        problems = []
        for line in re.findall(r"(?m)^dowód:\s*(.*)$", block):
            if line.lower().startswith("wiedza"):
                problems.append("dowód: wiedza ogólna — użyj wiersza `wiedza-ogólna:`")
                continue
            ch = re.match(r"\[Z(\d+)\]", line)
            frags = re.findall(r"„([^”]+)”", line)
            if not ch or not frags:
                problems.append(f"zły format: {line[:80]}")
                continue
            text = CH.get(int(ch.group(1)), "")
            for fr in frags:
                if len(fr.split()) < 8:
                    problems.append(f"fragment < 8 słów: „{fr[:60]}”")
                    continue
                if norm(fr) in text:
                    ok += 1
                elif norm(fr) in ALL:
                    problems.append(f"fragment jest w innym rozdziale niż Z{ch.group(1)}: „{fr[:60]}…”")
                else:
                    problems.append(f"NIE ZNALEZIONO w Z{ch.group(1)}: „{fr[:70]}…”")
        if ok == 0:
            problems.append("brak potwierdzonego dowodu")
        if problems:
            bad_total += 1
            print(f"{qid}:")
            for p in problems:
                print("   ", p)
print(f"\n{bad_total} pytań z problemami")
sys.exit(1 if bad_total else 0)

```

**Claude created `KARTA-PISARZA.md`**

```markdown
# Karta pisarza — CEM zachowawcza → UFO 3.0 (Kurs na LDEK)

Katalog roboczy: `/home/claude/zcem` (dalej `$W`). Pracujesz sam, bez dostępu do bazy. Oddajesz plik.

## Pliki

| Co | Gdzie |
|---|---|
| Twoja partia wejściowa | `kolejka/<partia>.txt` (pytania z bazy CEM, klucz z książki — zweryfikowany z tabelą klucza) |
| Wynik | `praca/<partia>.txt` — ten sam format, uzupełniony |
| Źródło: podręcznik „Stomatologia zachowawcza”, rozdz. 1–23 | `zrodla/N_*.txt` (N = numer rozdziału = temat ZAC-NN). Brak znaczników stron. |
| Wzorzec jakości (CEM protetyka po ślepej recenzji) | `wzorzec/p01.txt` — przeczytaj min. 3 zestawy i 3 SBA przed startem |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_zac.py` |

## Tematy (TEMAT: ZAC-NN = rozdział N)

01 Postępowanie lekarsko-stomatologiczne (wywiad, badanie, dokumentacja, plan leczenia, testy diagnostyczne ogólnie) · 02 Ergonomia (pozycje, koferdam NIE — patrz 18) · 03 Komputer i internet · 04 Materiały (kompozyty, systemy wiążące, glassjonomery, kompomery, amalgamat, adhezja, polimeryzacja) · 05 Nieprawidłowości rozwojowe (dentinogenesis/amelogenesis imperfecta, MIH, fluoroza, hipoplazja, dens invaginatus/evaginatus, przebarwienia rozwojowe) · 06 Choroby twardych tkanek niepróchnicowe (erozja, abrazja, atrycja, abfrakcja, urazy twardych tkanek) · 07 Nadwrażliwość zębiny · 08 Epidemiologia (PUWz, wskaźniki) · 09 Zapobieganie (fluor, lakowanie, PRR, ksylitol, ocena ryzyka, CHX profilaktycznie) · 10 Etiologia (płytka, biofilm, ślina, pH, krzywa Stephana, dieta, bakterie) · 11 Patologia próchnicy (histologia zmiany w szkliwie i zębinie, zębina sklerotyczna, drogi śmierci, kompleks miazgowo-zębinowy w próchnicy) · 12 Przebieg kliniczny i podział (klasy Blacka, Si/Sta, próchnica wtórna, zatrzymana, ukryta, korzenia) · 13 Diagnostyka próchnicy (ICDAS, DIFOTI, QLF, Diagnodent, ECM, RTG skrzydłowo-zgryzowe) · 14 Leczenie próchnicy (opracowanie ubytków, kształt oporowy, zukośnienie, preparacja tunelowa, pre-wedging, remineralizacja, pokrycie pośrednie, wybór materiału) · 15 Choroby miazgi (budowa miazgi i zębiny, odontoblasty, zębiniaki, zapalenia, testy żywotności, pokrycie bezpośrednie, amputacja, apeksogeneza) · 16 Tkanki okołowierzchołkowe (zapalenia, ropień, torbiel, przetoka, endo-perio, ból promieniujący) · 17 Leczenie endodontyczne (anatomia kanałów, Vertucci, kanały C, narzędzia ISO, techniki opracowania, płukanie, opatrunki, wypełnianie, gutaperka, znieczulenia, retreatment, MTA, apeksyfikacja, hemisekcja/bikuspidacja/premolaryzacja/resekcja) · 18 Izolacja pola (koferdam, klamry, kliny) · 19 Trudności i powikłania endo (perforacje, złamanie narzędzia, przepchnięcie, odma, pionowe złamanie korzenia, podchloryn) · 20 Resorpcja · 21 Gerostomatologia (starzenie miazgi i zębiny, hiposaliwacja u starszych, leki) · 22 Zakażenie ogniskowe (profilaktyka antybiotykowa) · 23 Wybielanie.

Temat = rozdział, w którym jest dowód rozstrzygający klucz. Gdy pasują dwa, wybierz ten, z którego cytujesz dowód klucza.

## Co robisz z każdym pytaniem (kolejność)

1. **Rozwiąż sam**, zanim spojrzysz na klucz. Zanotuj najsilniejszy dystraktor (kandydat na PIVOT).
2. **Napraw OCR bez zmiany sensu.** Tekst pochodzi z OCR książki: literówki („wypelnienie”, „zebina”, „nalezy”, „tączącego”), urwane słowa, wtrącenia odręcznych notatek z marginesów („Dziecięco - 302 p.”, „ZANATALT87 Wohl miesz. 53g”, „stomatol slu aachowaweza”, „ohl miesz. 530”, „Mesa, S30”, „lenie”), kawałki sąsiedniego pytania doklejone do opcji (np. pyt. 183, 191, 192, 299, 320, 382). Poprawiasz pisownię i interpunkcję, usuwasz śmieci, przywracasz oczywiste brzmienie trzonu (np. 299 zaczyna się urwanym zdaniem — odtwórz początek „Materiałem z wyboru do wypełnień u pacjentów z dużym ryzykiem próchnicy…”). Każdą istotną naprawę zapisz w PROJEKT: `ocr: <co było> → <co jest>`. Drobne literówki zbiorczo: `ocr: literówki`. **Nie wolno** zmieniać sensu trzonu, opcji, kolejności opcji ani klucza. Opcje zestawów w formacie bazy są już znormalizowane („1, 3 i 5”, „tylko 2”, „wszystkie wymienione”) — zostaw je.
3. **Uzupełnij TEMAT** (ZAC-NN) i **POZIOM** (łatwe / średnie / trudne).
4. **Szukaj dowodu w podręczniku** (`grep -i` po kilku słowach kluczowych, najpierw rozdział tematu, potem cały `zrodla/`). Przeczytaj kontekst wokół trafienia.
5. **Napisz pola UFO** (format niżej), zgodnie z zasadami standardu UFO 3.0 (skrót niżej).
6. **PROJEKT** — dowody i decyzje (niżej).

## Format pól (dokładnie jak we wzorcu)

SBA (`TYP: T-UZUP` / `T-OCEN` — pytanie z jedną poprawną opcją-treścią, także „wskaż fałszywe”, kolejność, liczby):
```
ZASADA: <jedno zdanie, ≤ 140 znaków, fiszka, bez boldów i list>
WYJAŚNIENIE:
<akapit 1: dane z trzonu → kryterium z PIVOT → decyzja; tu stoi to, co odcina najsilniejszy dystraktor>

<akapit 2: mechanizm, łańcuch przyczynowy; strzałka → tylko przy przyczynie>
PIVOT: <litera dystraktora> | <kryterium ≤ 120 znaków, bez pełnego zdania>
DLACZEGO-NIE:
a: <komentarz>
b: <komentarz>
... (każda opcja poza kluczem, małe litery)
PUŁAPKA: <opcjonalnie, 1–2 zdania ≤ 220 znaków, heurystyka przenośna celująca w PIVOT>
KONTRAST:            (opcjonalnie, tylko z wierszem spoza Wyjaśnienia)
| Cecha | X | Y |
|---|---|---|
| … | … | … |
```
Wyjaśnienie ≤ 70 słów, 2–3 akapity po 1–2 zdania, **1–3 boldy** (`**…**`, tylko nazwa, kryterium, wartość progowa). Komentarz do dystraktora ≤ 22 słowa, jedno zdanie: co pasuje + co przesądza, że to fałsz; zachowuje kwalifikator opcji („zawsze”, „tylko”, „wyłącznie”, „każdy”, „bez”).

Zestaw stwierdzeń (`TYP: T-ZEST`, opcje to zestawy numerów):
```
ZASADA: <…>
STWIERDZENIA:
1 | P | <etykieta ≤ 60 znaków, rzeczownikowo> | <uzasadnienie ≤ 250 znaków>
2 | F | <etykieta> | <uzasadnienie> | <korekta ≤ 160 znaków: jak brzmi prawda>
...
PIVOT: <numer stwierdzenia> | <kryterium>
PUŁAPKA: <opcjonalnie>
```
Kolumny rozdziela dokładnie ` | ` — w treści NIE wolno używać znaku `|`. Prawdziwe = 4 kolumny, fałszywe = 5. Przy 9+ stwierdzeniach etykiety ≤ 40 znaków. Zestaw P musi dać dokładnie zestaw klucza (skrypt to sprawdzi). W zestawach nie ma WYJAŚNIENIE ani DLACZEGO-NIE.

Pytania z przeczeniem („fałszywe”, „nie jest”, „z wyjątkiem”, „nie należy”, „najmniej prawdopodobna”): kluczem jest jedyne zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe, wzorem „Trafne: …” / „Prawda: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.

Pytania o kolejność (opcje „3, 1, 2, 4”): SBA. Komentarz do dystraktora wskazuje pierwszy błędnie ustawiony element.

## Zasady treści (twarde — skrypt odrzuci)

- Zero liter opcji w tekście („odpowiedź B”, „opcja C”). Zero „wszystkie/żadne z powyższych”.
- Zero meta-odwołań: „zgodnie z materiałem”, „według podręcznika/autorów/źródła”, „w tym podziale”, „jak podano”, „w prezentacji”.
- Zero form rodzajowych 2. os. (-łeś, -łaś). Komentarz opisuje opcję, nie użytkownika.
- Zero trybu rozkazującego na początku komentarza (Usuń, Dodaj, Wybierz, Pamiętaj).
- Zero prostego cudzysłowu `"` w polach UFO (także w trzonie i opcjach) — tylko „ ”.
- Zero nagłówków markdown, emoji, `TODO`.
- Zasada ≠ Pułapka (podobieństwo słów ≥ 0,5 = FAIL). Pułapka pomijana, gdy nie ma nic przenośnego — wtedy w PROJEKT `uwaga: Pułapka pominięta — <powód>`. Realnie ok. 50–60% pytań ma Pułapkę.

## Zasady merytoryczne (to sprawdza ślepa recenzja)

- **Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”, „zaleca się” → nie piszesz „zawsze”, „wyklucza”, „jedyny”, „konieczne”.
- **Opinia albo jedno badanie ≠ reguła.** Odsetki z pojedynczych badań nie trafiają do Zasady jako prawo ogólne.
- **Granica decyzji przed opisem.** Akapit 1 odpowiada: co odróżnia klucz od PIVOT. Cechy wspólne klucza i PIVOT nie otwierają Wyjaśnienia.
- **Zero nowych faktów bez dowodu.** Fakt spoza trzonu i opcji → cytat w PROJEKT albo `wiedza-ogólna:`.
- **Klucz z książki CEM jest kluczem.** Bloki pisze się pod klucz. Gdy klucz się nie broni (inna opcja ma równie dobre lub lepsze oparcie, wiedza przestarzała, dwie obronne odpowiedzi) — nie wykręcasz się w blokach; piszesz bloki pod klucz bez fałszu klinicznego i dopisujesz `spór-klucza:` z siłą. Przy sile **wysokiej** (klucz nieobronny) dopisz `status: wstrzymać — <powód w jednym zdaniu>`.
- Wiedza przestarzała w podręczniku vs obecne wytyczne (ESE 2019/AAE 2021, IADT 2020, amalgamat w UE od 2025, AHA/ESC): nie przenosisz przestarzałego twierdzenia jako prawdy ogólnej poza to, czego wymaga klucz; odnotuj w `spór-klucza:`.

## Ryciny

Pytania z `rycina=IMG_…` w meta albo z odwołaniem w trzonie do ryciny/zdjęcia/schematu („na poniższym zdjęciu”, „na rycinie”, „na schemacie”) wymagają obrazu, którego w bazie jeszcze nie ma. Piszesz pełne bloki normalnie (zakładając, że rycina przedstawia to, co mówi klucz), ale:
- jeśli bez ryciny pytanie jest **nierozstrzygalne** → `status: wstrzymać — wymaga ryciny`,
- jeśli da się je rozwiązać z samego tekstu (rycina tylko ilustruje) → `uwaga: rycina pomocnicza, pytanie rozstrzygalne bez niej`.
Trzonu nie przepisuj na wersję bez ryciny.

## PROJEKT (nie trafia do bazy — ślad dla recenzji)

```
PROJEKT:
meta: <zostaw wiersz meta z wejścia bez zmian>
dowód: [Z14] „dosłowny fragment z rozdziału 14, co najmniej 8 słów, przepisany co do litery”
dowód: [Z17] „inny fragment” ; „jeszcze jeden fragment z tego samego rozdziału”
wiedza-ogólna: <czego dotyczy, gdy książka nie pokrywa> (oszczędnie)
ocr: <co było> → <co jest>
spór-klucza: [siła: niska|średnia|wysoka] <opis + cytat>
status: wstrzymać — <powód>      (tylko gdy klucz nieobronny albo pytanie wymaga ryciny)
uwaga: <E0x — świadomie zostawione WARN / Pułapka pominięta — powód>
```
- **Każde pytanie ma co najmniej jeden `dowód:`** potwierdzający klucz albo rozstrzygające stwierdzenie, z cytatem dosłownym. `verify_zac.py` porównuje każdy fragment w „ ” z rozdziałem w nawiasie — fragment musi tam być dosłownie (wielkość liter, cudzysłowy i białe znaki są ignorowane, wszystko inne nie). Nie parafrazuj w cudzysłowie. Fragment < 8 słów jest odrzucany.
- Gdy książka naprawdę nie ma nic na temat klucza: `wiedza-ogólna:` + i tak co najmniej jeden `dowód:` z kontekstu (np. definicja pojęcia z trzonu). Takich pytań ma być mało.

## Bramki przed oddaniem (obowiązkowe)

```bash
cd /home/claude/zcem
python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix praca/out/<p>
python3 fabryka/scripts/ufo3_audit.py praca/out/<p>.full.jsonl --report praca/out/<p>.audyt.md --strict
python3 fabryka/scripts/verify_zac.py praca/<p>.txt
```
Wymóg: build 0 BŁĄD, audyt 0 FAIL. WARN-y: popraw, a te, których poprawić się nie da bez szkody dla prawdy (np. E05 przy pytaniu pamięciowym), opisz w PROJEKT `uwaga: E0x — …`. verify_zac: 0 problemów (poza świadomym `wiedza-ogólna:` przy pytaniu, które ma też ≥ 1 potwierdzony dowód).

Nie zmieniaj ID, KLUCZ, kolejności ani liczby opcji. Nie ruszaj plików innych partii.

## Raport końcowy (Twoja ostatnia wiadomość, ≤ 25 linii)

- liczba pytań, wynik build/audyt/verify,
- lista `status: wstrzymać` (ID + jedno zdanie),
- lista `spór-klucza` średnia/wysoka (ID + jedno zdanie),
- ryciny: ID → rozstrzygalne bez ryciny tak/nie.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

Odpalam 10 pisarzy równolegle.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `KARTA-RECENZENTA.md`**

```markdown
# Karta ślepego recenzenta — CEM zachowawcza, UFO 3.0

Katalog: `/home/claude/zcem`. Nie czytasz plików z `praca/`, `kolejka/` ani `wzorzec/` — nie znasz intencji autora.

## Etap 1 — rozwiąż (zanim zobaczysz klucz)

Otwórz TYLKO `slepa/<p>-arkusz.md`. Rozwiąż każde pytanie z własnej wiedzy klinicznej (lekarz dentysta, poziom LDEK). Zapisz od razu do `slepa/<p>-etap1.md` tabelę: `id | odpowiedź | pewność (na pewno / trochę / nie wiem) | najsilniejszy dystraktor`. Zapisz plik ZANIM otworzysz bloki.

## Etap 2 — oceń bloki

Otwórz `slepa/<p>-bloki.jsonl` (klucz + bloki UFO 3.0, bez pivot). Podręcznik do sprawdzania faktów: `zrodla/N_*.txt` (rozdział N; szukaj grep -i). Dla każdego pytania odpowiedz krótko:

1. Klucz jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego (cytat z podręcznika albo wiedza aktualna).
2. Twój najsilniejszy dystraktor — czy akapit 1 Wyjaśnienia (SBA) / uzasadnienie stwierdzenia (zestaw) go odcina?
3. Czy któryś blok można usunąć bez straty?
4. Zasada działa jako fiszka bez pytania?
5. Pułapka przenośna, czy powtarza Zasadę?
6. Zdanie prawdziwe tylko „w tym źródle” albo cecha typowa udająca bezwyjątkową?
7. Komentarz do opcji obala dokładnie ten element, z kwalifikatorem opcji?
8. Coś merytorycznie wątpliwego (liczby, kierunki zależności, nazewnictwo CEM, przestarzałe wytyczne)?
9. Zdanie mocniejsze niż źródło („zawsze”, „wyklucza”, „jedyny”, → przy skutku tylko częstym)?

Sprawdzaj fakty w podręczniku, gdy masz wątpliwość. Nie zgłaszaj kosmetyki stylu.

## Wynik: `slepa/<p>-recenzja.md`

```
# Recenzja <p>
## Zgodność z kluczem: X/N (lista rozbieżności z etapu 1: id — Twoja odp. vs klucz)

| id | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
(OK albo zarzut ≤ 15 słów)

## Zarzuty do poprawy (tylko realne)
- id — blok (Zasada / Wyjaśnienie / dystraktor x / stwierdzenie n / Pułapka) — co jest źle — PROPOZYCJA: konkretne nowe brzmienie albo kierunek poprawki — [ZN] „cytat”, jeśli dotyczy faktu
## Klucz nieobronny (krytyczne)
- id — dlaczego, z cytatem
```

Twoja ostatnia wiadomość: zgodność z kluczem, liczba zarzutów, lista krytycznych (≤ 15 linii).

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Status: wszystkie 475 pytań mają bloki UFO 3.0 (build 0 błędów, audyt --strict 0 FAIL / 0 WARN, każdy cytat z podręcznika potwierdzony skryptem co do litery). Tematy ZAC-01…23 przypisane. Teraz ślepa recenzja 100% (osobni recenzenci najpierw rozwiązują bez klucza), potem poprawki i wsad.

Na razie do wstrzymania (`is_active=false`) idzie ok. 20 pytań: ~12 bez ryciny nierozstrzygalnych (58, 80, 102, 112, 136, 164, 188, 202, 226, 266, 286, 319) i kilka z kluczem, którego podręcznik nie broni (m.in. 81, 197, 470, 471). Pełna lista z powodami będzie w raporcie.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

**Claude created `KARTA-POPRAWEK.md`**

```markdown
# Runda poprawek po ślepej recenzji

Recenzja Twojej partii: `slepa/<p>-recenzja.md` (zarzuty + propozycje). Poprawiasz `praca/<p>.txt`.

1. Każdy zarzut: przyjmij i popraw, albo odrzuć z uzasadnieniem źródłowym. Zapisz w PROJEKT jedną linią: `recenzja-przyjęta: <co zmienione>` albo `recenzja-odrzucona: <zarzut> — <dlaczego, cytat>`.
2. Siła twierdzeń: zawsze w dół do siły źródła. Fakt spoza podręcznika bez pewności → usuń z bloku.
3. **Klucz nieobronny** (recenzent albo Ty wskazał, że klucz przeczy podręcznikowi/aktualnej wiedzy albo są dwie obronne odpowiedzi). Obowiązuje decyzja właściciela (10.2026): wyjaśnienia nigdy nie lawirują „klucz mówi X, ale…”; pytanie ma być poprawne dziś. Kolejność:
   a) minimalna poprawka treści (jedna opcja albo jedno stwierdzenie) tak, żeby klucz CEM stał się jedyną obronną odpowiedzią — preferowane, bo zachowuje klucz CEM;
   b) jeśli się nie da — zmiana litery KLUCZ na jedyną obronną opcję;
   c) jeśli żadna opcja nie jest czysta i nie ma minimalnej poprawki — `status: wstrzymać — <powód>`.
   Przy a/b dopisz `treść-zmieniona: <co było> → <co jest> — <dlaczego>` albo `klucz-zmieniony: <stary> → <nowy> — <dlaczego, cytat>`, usuń/zmień `status: wstrzymać`, jeśli był z tego powodu, i przepisz bloki do czysta (bez wzmianek o kluczu CEM). Zestaw stwierdzeń: po zmianie stwierdzenia P/F musi się zgadzać z zestawem klucza (build to sprawdzi).
4. Pytania wymagające ryciny zostają `status: wstrzymać — wymaga ryciny`. Usuń z bloków zwroty typu „zakładając, że rycina…” — pisz wprost to, co pokazuje rycina zgodna z kluczem.
5. Dublety treści w obrębie partii zostaw (decyzja właściciela) — dopisz tylko `uwaga: dublet z cem-zac-NNN`.
6. Nie zmieniaj ID, liczby i kolejności opcji. Bramki jak w karcie pisarza: build 0 BŁĄD, audyt --strict 0 FAIL, verify_zac 0 problemów.

Raport (≤ 15 linii): ile zarzutów przyjętych/odrzuconych, lista zmian klucza i treści (ID: co), aktualna lista `status: wstrzymać`.

```

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Bash]_

**Claude created `RAPORT-ZACHOWAWCZA-CEM.md`**

```markdown
# CEM zachowawcza → Kurs na LDEK — raport wsadu

Data: 2026-10-11 · źródło: baza pytań LDEK (CEM), stomatologia zachowawcza, pyt. 1–476 (txt) + klucz s. 411–413 · uzasadnienia: UFO 3.0, dowody z podręcznika „Stomatologia zachowawcza” (rozdz. 1–23)

## Status

**SQL gotowy, w bazie jeszcze nic nie ma.** Test na prodzie (3 pytania, transakcja wycofana) przeszedł: walidator v3 przyjął bloki, trigger wyrenderował `explanation`, numeracja ID poprawna. Wsadu przez konektor nie dało się dokończyć, trzeba go odpalić w SQL Editorze (niżej).

## Liczby

- Pytań: **475** (pyt. 19 ma w kluczu X = unieważnione przez CEM, pominięte).
- Klucz z txt porównany z tabelą klucza w książce: **475/475 zgodny**.
- Aktywne: **463**; wstrzymane (`is_active=false`): **12** — wszystkie z powodu ryciny.
- Typy: 356 SBA (w tym pytania o kolejność i 4 pytania „wskaż fałszywe” z opcjami-zestawami zapisane jako SBA: 289, 346, 433, 469), 119 zestawów stwierdzeń.
- Bramki na całości: build 0 błędów, `ufo3_audit.py --strict` 0 FAIL / 0 WARN, `verify_zac.py` — każdy cytat w PROJEKT znaleziony dosłownie w podanym rozdziale, każde pytanie ma ≥ 1 potwierdzony dowód.
- Ślepa recenzja: **100%** (10 recenzentów rozwiązywało bez klucza, potem oceniało bloki), runda poprawek, **druga ślepa recenzja** 26 pytań ze zmienioną treścią/kluczem, druga runda poprawek.
- Pułapka w 432 pytaniach; wiersz `wiedza-ogólna` (książka nie pokrywa wprost części faktu) w 205 — warto, żeby klinicysta przejrzał zwłaszcza: Vertucci, balanced force, technika antykrzywiznowa, bikuspidacja/premolaryzacja, Gow-Gates, symbole ISO.

## Pliki (Downloads/zacho-cem/)

- `sql/chunk01.sql … chunk12.sql` — wsad w 12 kawałkach (po ~40 pytań). Każdy jest jednym INSERT-em, idempotentny (strażnik po `source_code` CEM-ZAC-NNN), self-numbering ID w tematach ZAC (prefiksy jak w bazie, np. `zac-17-17-NNN`), `source='cem'`, `batch_label='cem_zac_ldek_2026/1'`, bloki v3 (trigger renderuje `explanation`).
- `sql/01-zachowawcza-cem-insert.sql` — to samo w jednym pliku z `BEGIN/COMMIT` i `refresh_topic_counts` (1 MB — SQL Editor może się przy nim dławić, bezpieczniej chunki).
- `partie/z01–z10.txt` — źródło w formacie fabryki z PROJEKT: dowody [ZNN] „cytat”, naprawy OCR, spory klucza, decyzje recenzji.
- `slepa/` — arkusze, odpowiedzi recenzentów (etap 1) i recenzje.
- `ALL.full.jsonl` — finalne bloki.

**Jak wgrać:** SQL Editor → wklej i uruchom `chunk01.sql`, potem kolejne do `chunk12.sql` → na koniec `select refresh_topic_counts(array(select distinct topic_id from questions where source_code like 'CEM-ZAC-%'));`. Kontrola: `select count(*), count(*) filter (where is_active) from questions where source_code like 'CEM-ZAC-%';` → 475 / 463. Ponowne uruchomienie chunka nic nie zdubluje.

## Wstrzymane — wymagają ryciny (is_active=false)

58, 80, 102, 112, 136, 164, 188, 202, 226, 266, 286, 319. Ryciny są na zdjęciach w `Downloads/zacho` (np. 58 → IMG_6193, 80 → IMG_6196, 266 → IMG_6215, 319 → IMG_6220). Po wgraniu ryciny w adminie (`question-images`) wystarczy `is_active=true`. Bloki są napisane wprost pod rycinę zgodną z kluczem (recenzenci sprawdzili 80, 266, 319 na zdjęciach — zgodne).

## Zmiany klucza (5)

Zgodnie z zasadą „pytanie ma być poprawne dziś” — tam, gdzie klucz CEM przeczył podręcznikowi i nie dało się tego naprawić jedną zmianą treści:

- **14**: c → d — małe obnażenie próchnicowe jest wskazaniem do pokrycia bezpośredniego [Z17]; stw. 5 fałszywe.
- **69**: d → e — igłę Lentulo na głębokość DR − 0,5–1 mm wprowadza się już na wolnych obrotach [Z17].
- **99**: a → b — ubytek do połączenia szkliwno-zębinowego to Si/Sta 3.1, a 3.2 sięga połączenia szkliwno-cementowego [Z14].
- **119**: b → c — „3 rozmiary ponad pilnik początkowy” to reguła step back, nie definicja MAF [Z17].
- **470**: c → e — 0,01–0,1 µm to zakres mikrofili, mikrohybrydy to mikrofile + minifile (tab. 4.3) [Z4].

## Zmiany treści przy zachowanym kluczu CEM (21 pytań)

8, 9, 16, 22, 25, 30, 81, 104, 134, 197, 229, 251, 255, 264, 265, 289, 305, 318, 398, 416, 471. Każda zmiana: jedna opcja albo jedno stwierdzenie, tak żeby klucz CEM był jedyną obronną odpowiedzią. Szczegóły z cytatami: linie `treść-zmieniona:` w `partie/*.txt`. Najważniejsze: 81 (NiTi maszynowe pracują obrotem), 104 (perhydrol → nadboran sodu), 197 (opcja D: 15% kwas cytrynowy jest w zakresie), 264 (antyseptyczne leczenie → martwa miazga), 265 (cukrzyca/endoprotezy → IZW / immunosupresja, AHA/ESC), 471 (OptiDam → OpalDam).

## Spory klucza średnie (aktywne, klucz broni się słabo)

7 (kieł prawy/lewy vs „kieł szczęki”), 63, 66 (każdy wymieniony cukier jest fermentowany), 72 (cukrzyca a osłona antybiotykowa — podręcznik vs AHA/ESC), 89, 121 (resekcja vs reendo wg ESE), 161, 209, 241 (pokrycie bezpośrednie przy obnażeniu próchnicowym — niespójność rozdz. 15 i 17). Opis w liniach `spór-klucza:`.

## Inne uwagi

- **Naprawy OCR**: tekst z txt miał literówki, dopiski z marginesów (np. „Dziecięco - 302 p.”, „ZANATALT87 Wohl miesz. 53g”) i kawałki sąsiednich pytań w opcjach (183, 191, 192, 299, 320, 382). Poprawione bez zmiany sensu, każda większa naprawa w `ocr:`. Pyt. 457: stw. 3 było nieczytelne, odtworzone.
- **Dublety treści w CEM** (różne dystraktory, zostawione): 013/046, 035/048, 040/043, 114/128, 386/433, 413/420, 140/177/200/259 (pH płytki 30–60 min).
- **Błędy w podręczniku** ważne przy reklamacjach: rozdz. 9 „1,1%, czyli 5000 ppm” (1,1% NaF ≈ 5000 ppm F⁻, nie 1,1% F); rozdz. 10 wodorowęglany w μmol zamiast mmol/l.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

Zachowawcza CEM jest gotowa, ale **na Supabase jeszcze nic nie weszło**. Wsadu przez konektor nie dało się dokończyć, bo system zablokował wklejanie tak dużych porcji tekstu pytań z książki przez narzędzie bazy, a obchodzić tego nie będę. Test na prodzie (3 pytania, transakcja wycofana) przeszedł: walidator v3 przyjął bloki, trigger wyrenderował wyjaśnienie, numeracja ID się zgadza. Do odpalenia zostało 12 plików w SQL Editorze.

**Co jest zrobione**
- **475 pytań:** pyt. 19 ma w kluczu X (unieważnione). Klucz z Twojego txt zgadza się 475/475 z tabelą klucza w książce.
- **Tematy i format:** pytania rozłożone na ZAC-01…23, każde z pełnym UFO 3.0 (356 jednokrotnego wyboru, 119 zestawów stwierdzeń).
- **Bramki:** audyt `--strict` daje 0 FAIL i 0 WARN. Każdy cytat-dowód skrypt znalazł dosłownie w podręczniku zachowawczej.
- **Recenzja:** ślepa recenzja objęła 100% pytań, po niej była runda poprawek. 26 pytań ze zmienioną treścią przeszło drugą ślepą recenzję.
- **OCR:** wyczyściłem dopiski z marginesów i kawałki sąsiednich pytań w opcjach.

**Decyzje, które warto znać**
- **Zmiana klucza w 5 pytaniach:** 14, 69, 99, 119 i 470. W każdym klucz CEM przeczył podręcznikowi, a poprawką treści nie dało się tego naprawić.
- **Zmiana jednej opcji lub jednego stwierdzenia w 21 pytaniach:** klucz CEM zostaje, a zmiana sprawia, że jest jedyną obronną odpowiedzią. Przykłady: 81 (NiTi maszynowe), 104 (perhydrol zamieniony na nadboran), 265 (osłona antybiotykowa według AHA/ESC), 471 (OptiDam zamieniony na OpalDam).
- **12 pytań wstrzymanych (`is_active=false`):** wszystkie wymagają ryciny, której w bazie nie ma: 58, 80, 102, 112, 136, 164, 188, 202, 226, 266, 286, 319. Ryciny są na Twoich zdjęciach w `Downloads/zacho`. Po wgraniu ich w adminie wystarczy przełączyć te pytania na aktywne.

**Jak wgrać**
1. W Supabase otwórz SQL Editor i uruchom po kolei `chunk01.sql` … `chunk12.sql` z `Downloads/zacho-cem/sql/`. Każdy chunk to około 40 pytań. Ponowne uruchomienie nic nie zdubluje.
2. Na koniec uruchom: `select refresh_topic_counts(array(select distinct topic_id from questions where source_code like 'CEM-ZAC-%'));`
3. Sprawdź wynik: `select count(*), count(*) filter (where is_active) from questions where source_code like 'CEM-ZAC-%';` powinno dać 475 / 463.

Raport ze wszystkimi listami (zmiany z cytatami, spory klucza, dublety, błędy w podręczniku) leży w `Downloads/zacho-cem/RAPORT-ZACHOWAWCZA-CEM.md` i w projekcie. Partie źródłowe i recenzje są obok. Daj znać, jak puścisz chunki, to sprawdzę bazę 1:1 z plikami. Mogę też wyciąć te 12 rycin ze zdjęć do PNG, gotowych do wgrania w admin.

[attachment: KARTA-PISARZA.md]

[attachment: KARTA-RECENZENTA.md]

[attachment: KARTA-POPRAWEK.md]

[attachment: RAPORT-ZACHOWAWCZA-CEM.md]

## Human

ruszyc z RLSem?

## Assistant

Nie, RLS nie ruszaj.

- **SQL Editor nie podlega RLS.** Supabase odpala tam zapytania jako rola `postgres`, a RLS jej nie dotyczy. Chunki wejdą bez zmiany polityk.
- **Wyłączenie RLS na `questions` byłoby szkodliwe.** Każdy z kluczem `anon` mógłby wtedy pobrać całą bazę pytań przez API, razem z kluczami odpowiedzi i wyjaśnieniami. Do tego wsadu nie jest to w ogóle potrzebne.

Jeśli któryś chunk wywali błąd, wklej mi go dosłownie. To nie będzie RLS, tylko np. walidator bloków albo kolizja ID, i wtedy poprawię konkretny plik.

## Human

wgralem. sprawdz

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wynik zapisał się do pliku — porównuję go skryptem z lokalnymi danymi.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

Wsad wszedł czysto, wszystko zgadza się 1:1 z plikami.

- **Liczby:** 475 pytań, 463 aktywne. Nieaktywnych jest dokładnie 12 z ryciną: 58, 80, 102, 112, 136, 164, 188, 202, 226, 266, 286, 319.
- **Zgodność z plikami:** porównałem md5 każdego wiersza z `ALL.full.jsonl`, osobno dla treści, opcji, klucza, bloków v3 i tematu. Rozbieżności: 0.
- **ID:** żadnych duplikatów. Numeracja ciągnie się dalej w każdym temacie, np. `zac-04-189…`, `zac-17-17-…`.
- **Wyjaśnienia:** wszystkie 475 mają wyrenderowane `explanation` w standardowym formacie („Poprawna odpowiedź” → „Zasada” → reszta). Sprawdziłem na zestawie 030.
- **Liczniki:** `question_count` w ZAC-01…23 jest równy liczbie aktywnych pytań, bez wyjątków. Zachowawcza ma teraz łącznie 2075 aktywnych pytań, a największy temat to ZAC-17 z 336.
- **Tasowanie opcji:** wyłączone tylko w 22, 133 i 335, bo te opcje odwołują się do liter.

Do raportu (w `Downloads/zacho-cem/` i w projekcie) dopisałem stan po wsadzie i pełne mapowanie numerów CEM na id w bazie.

Został jeden krok: 12 rycin. Mogę wyciąć je ze zdjęć do PNG i nazwać po id z bazy. Wtedy wgrywasz je w adminie i przełączasz pytania na aktywne.
