"""Kontrakt UFO 3.0 — jedno źródło prawdy dla fabryki (port 1:1 do Zod i SQL).

Użycie jako moduł:  from ufo3_contract import validate_blocks
Użycie z CLI:       python3 ufo3_contract.py plik.full.jsonl

Wejście CLI: JSONL, jedna linia = {"id", "text", "options", "correct_option_id", "blocks"}.
Zwraca kod 1, jeśli którakolwiek pozycja ma błąd kontraktu (FAIL C01–C06, C08).
"""
from __future__ import annotations

import json
import re
import sys

LIMITS = {
    "takeaway": 200,
    "correctReason": 900,
    "correctReasonStatementSet": 300,
    "distractor": 350,
    "trap": 350,
    "contrastCell": 80,
    "contrastRowsMin": 2,
    "contrastRows": 5,
    "contrastColsMin": 2,
    "contrastCols": 3,
    "pivotCriterion": 120,
    "statementId": 40,
    "statementLabel": 60,
    "statementText": 200,
    "statementRationale": 350,
    "statementCorrection": 200,
    "statementsMin": 2,
    "statementsMax": 12,  # CEM ma pytania z 9–12 stwierdzeniami (RAPORT-PROTETYKA-CEM)
}

SBA_KEYS = {"version", "questionType", "takeaway", "correctReason", "distractors",
            "pivot", "trap", "contrast"}
SS_KEYS = {"version", "questionType", "takeaway", "correctReason", "statements",
           "optionStatements", "pivot", "trap", "contrast"}
STATEMENT_KEYS = {"id", "number", "label", "text", "isTrue", "rationale", "correction"}

# Reguły treści T1–T9 (sekcja 4 standardu; T3 emoji, T6 tryb rozkazujący i T8 cudzysłów osobno). Kolejność = kody.
TEXT_RULES: list[tuple[str, re.Pattern[str], str]] = [
    # Python: \w i \b są unikodowe. Port do JS wymaga flagi u i lookaroundów \p{L},
    # port do PG — \m / \M / \y (w PG \b to backspace). Patrz standard, sekcja 4.1.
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


EMOJI_ALLOWED = {0x2640, 0x2642}  # ♀ ♂ — symbole płci w tekście klinicznym


def _is_emoji(ch: str) -> bool:
    cp = ord(ch)
    if cp in EMOJI_ALLOWED:
        return False
    return (0x2600 <= cp <= 0x27BF or 0x2B00 <= cp <= 0x2BFF or 0x1F000 <= cp <= 0x1FAFF
            or cp == 0xFE0F)


def text_issues(text: str, where: str) -> list[str]:
    out: list[str] = []
    for code, rx, label in TEXT_RULES:
        if rx.search(text):
            out.append(f"{code} {where}: {label}")
    if any(_is_emoji(ch) for ch in text):
        out.append(f"T3 {where}: emoji")
    if '"' in text:
        out.append(f"T8 {where}: prosty cudzysłów (użyj „ ”)")
    return out


def _str(value, where: str, maximum: int, errors: list[str], required=True, minimum=1) -> str | None:
    if value is None:
        if required:
            errors.append(f"C02 brak pola {where}")
        return None
    if not isinstance(value, str):
        errors.append(f"C02 {where}: oczekiwano tekstu")
        return None
    stripped = value.strip()
    if len(stripped) < minimum:
        errors.append(f"C02 {where}: puste")
        return None
    if len(value) > maximum:
        errors.append(f"C03 {where}: {len(value)} > {maximum} znaków")
    errors.extend(text_issues(value, where))
    return value


def _contrast(value, errors: list[str]) -> None:
    if value is None:
        return
    if not isinstance(value, list) or not all(isinstance(r, list) for r in value):
        errors.append("C03 contrast: oczekiwano tablicy tablic")
        return
    if not LIMITS["contrastRowsMin"] <= len(value) <= LIMITS["contrastRows"]:
        errors.append(f"C03 contrast: {len(value)} wierszy (dozwolone 2–5 z nagłówkiem)")
    widths = {len(r) for r in value}
    if len(widths) != 1:
        errors.append("C03 contrast: wiersze o różnej liczbie kolumn")
    for r_i, row in enumerate(value):
        if not LIMITS["contrastColsMin"] <= len(row) <= LIMITS["contrastCols"]:
            errors.append(f"C03 contrast[{r_i}]: {len(row)} kolumn (2–3)")
        for c_i, cell in enumerate(row):
            _str(cell, f"contrast[{r_i}][{c_i}]", LIMITS["contrastCell"], errors)


def option_ids(options) -> list[str]:
    return [str(o["id"]) for o in options]


def validate_sba(blocks: dict, options, key: str, errors: list[str], stem: str | None = None) -> None:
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


def parse_option_set(text: str, all_numbers: list[int]) -> list[int] | None:
    """'2, 4 i 5' -> [2,4,5]; 'tylko 1' -> [1]; 'wszystkie wymienione' -> all. Inaczej None."""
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


def validate_statement_set(blocks: dict, options, key: str, errors: list[str],
                           stem: str | None = None) -> None:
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
        errors.append(f"C03 statements: {len(statements)} (dozwolone {LIMITS['statementsMin']}–{LIMITS['statementsMax']})")
    ids: list[str] = []
    numbers: list[int] = []
    if stem is not None:
        stem_numbers = sorted(int(m.group(1)) for m in
                              (re.match(r"^\s*(\d+)[).]\s+\S", l) for l in stem.splitlines()) if m)
        declared_numbers = sorted(st.get("number") for st in statements
                                  if isinstance(st, dict) and isinstance(st.get("number"), int))
        if stem_numbers and stem_numbers != declared_numbers:
            errors.append(f"C06 stwierdzenia w trzonie {stem_numbers} ≠ w blokach {declared_numbers}")
    true_ids: set[str] = set()
    for i, st in enumerate(statements):
        where = f"statements[{i}]"
        if not isinstance(st, dict):
            errors.append(f"C02 {where}: oczekiwano obiektu")
            continue
        unknown_st = set(st) - STATEMENT_KEYS
        if unknown_st:
            errors.append(f"C01 {where}: nieznane pola {sorted(unknown_st)}")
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
    seen: dict[tuple, str] = {}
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
            expected = sorted(by_number[n] for n in parsed)
            if sorted(declared) != expected:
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


def validate_blocks(blocks, options, key: str, stem: str | None = None) -> list[str]:
    errors: list[str] = []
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


def iter_jsonl(path: str):
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.strip()
            if line:
                yield n, json.loads(line)


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print(__doc__)
        return 2
    bad = 0
    for _, row in iter_jsonl(argv[1]):
        errs = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        if errs:
            bad += 1
            print(f"FAIL {row['id']}")
            for e in errs:
                print(f"  {e}")
    print(f"\n{bad} pozycji z błędami kontraktu")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
