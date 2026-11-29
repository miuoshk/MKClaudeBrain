"""Audyt UFO 3.0: kontrakt (FAIL) + reguły redakcyjne (WARN).

  python3 ufo3_audit.py out/batch.full.jsonl [--report out/batch.audyt.md] [--strict]

Kody bramek = sekcja 9.1 standardu UFO 3.0. --strict traktuje WARN jak FAIL
(używaj przy strumieniu A i E, gdzie recenzja ma być 100%).
Kod wyjścia: 1 przy jakimkolwiek FAIL (albo WARN z --strict).
"""
from __future__ import annotations

import argparse
import re
import sys

from ufo3_contract import iter_jsonl, validate_blocks

STOP = set("""
oraz albo lub czyli jest są być było była były może mogą nie się jako przez przy
dla tego tej ten ta to te tych tym które który która których jego jej ich także
więc jednak tylko także bardzo zwykle często także już też jeszcze między nad pod
""".split())
QUALIFIERS = ["zawsze", "nigdy", "wyłącznie", "jedynie", "główn", "dopiero", "natychmiast",
              "niezmienion", "każd", "wszystk", "tylko", "bez "]
WORD_RE = re.compile(r"[a-ząćęłńóśźż0-9]+", re.I)


def stems(text: str) -> set[str]:
    out = set()
    for w in WORD_RE.findall((text or "").lower()):
        if len(w) < 4 or w in STOP or w.isdigit():
            continue
        out.add(w[:5])
    return out


def overlap(a: str, b: str) -> float:
    sa, sb = stems(a), stems(b)
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / min(len(sa), len(sb))


def words(text: str) -> int:
    return len(WORD_RE.findall(text or ""))


def paragraphs(text: str) -> list[str]:
    return [p for p in re.split(r"\n\s*\n", (text or "").strip()) if p.strip()]


def editorial(row: dict) -> tuple[list[str], list[str]]:
    """Zwraca (fail, warn) dla reguł redakcyjnych. Nigdy nie rzuca wyjątku."""
    try:
        return _editorial(row)
    except (TypeError, AttributeError, KeyError, ValueError) as exc:
        return [f"C00 struktura bloków uniemożliwia audyt redakcyjny ({type(exc).__name__})"], []


def _editorial(row: dict) -> tuple[list[str], list[str]]:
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
        new_rows = [r for r in contrast[1:] if stems(" ".join(r)) - body]
        if not new_rows:
            warn.append("E07 kontrast bez nowego wymiaru")
    return fail, warn


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("full_jsonl")
    ap.add_argument("--report")
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    lines = ["# Audyt UFO 3.0", "", "| id | FAIL | WARN |", "|---|---|---|"]
    detail: list[str] = []
    n = n_fail = n_warn = 0
    for _, row in iter_jsonl(args.full_jsonl):
        n += 1
        fails = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        structural = any(f.startswith(("C01", "C02")) and ("oczekiwano" in f or "C01" in f) for f in fails)
        try:
            ed_fail, warns = editorial(row) if not structural else ([], [])
        except (TypeError, AttributeError, KeyError) as exc:
            ed_fail, warns = [f"C00 struktura bloków uniemożliwia audyt redakcyjny ({type(exc).__name__})"], []
        fails += ed_fail
        if fails:
            n_fail += 1
        if warns:
            n_warn += 1
        lines.append(f"| {row['id']} | {len(fails)} | {len(warns)} |")
        if fails or warns:
            detail.append(f"\n## {row['id']}\n")
            detail += [f"- **FAIL** {f}" for f in fails]
            detail += [f"- WARN {w}" for w in warns]
    summary = f"\n**{n} pozycji · {n_fail} z FAIL · {n_warn} z WARN**\n"
    report = "\n".join(lines) + "\n" + summary + "\n".join(detail) + "\n"
    if args.report:
        open(args.report, "w", encoding="utf-8").write(report)
        print(f"raport → {args.report}")
    print(summary.strip())
    if not args.report:
        print("\n".join(detail))
    return 1 if n_fail or (args.strict and n_warn) else 0


if __name__ == "__main__":
    sys.exit(main())
