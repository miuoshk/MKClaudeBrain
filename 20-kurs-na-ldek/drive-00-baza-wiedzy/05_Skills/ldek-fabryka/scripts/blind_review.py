#!/usr/bin/env python3
"""Ślepa recenzja batcha: arkusz bez kluczy + porównanie odpowiedzi solvera.

Po co osobno: model, który widzi klucz, nie rozwiązuje pytania — potwierdza je.
Żeby recenzja cokolwiek znaczyła, musi odbyć się w kontekście, w którym klucza
nie ma. Drugie okno czatu z materiałem źródłowym spełnia ten warunek dokładnie
tak samo jak osobne wywołanie API: czysty kontekst, brak klucza, brak historii.

Ta bramka łapie to, czego nie wychwyci żadne sprawdzenie deterministyczne:
  - pytania z dwiema obronnymi odpowiedziami
  - klucz wskazujący stwierdzenia fałszywe wobec źródła
  - cytat, który istnieje, ale zaprzecza kluczowi
  - trzon niejednoznaczny albo zdradzający odpowiedź

Użycie:
    python3 blind_review.py sheet batch.txt --output arkusz.md
    python3 blind_review.py compare batch.txt --answers odpowiedzi.txt
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

LETTERS = ("a", "b", "c", "d", "e")

INSTRUKCJA = """# Arkusz do ślepej recenzji

Rozwiąż poniższe pytania, korzystając **wyłącznie** z załączonego materiału
źródłowego. Nie znasz klucza odpowiedzi i nie próbuj go odgadywać z konstrukcji
pytania — chodzi o to, co wynika z materiału.

Dla każdego pytania podaj jedną linię w formacie:

```
ID | litera | pewność(1-5) | uwaga
```

W polu `uwaga` zaznacz koniecznie, jeśli:
- **DWIE**: więcej niż jedna opcja daje się obronić na podstawie materiału
  (napisz które),
- **BRAK**: żadna opcja nie jest poprawna albo materiał nie rozstrzyga,
- **NIEJASNE**: trzon jest dwuznaczny lub brakuje w nim danych do decyzji,
- **SPRZECZNE**: odpowiedź, którą uważasz za poprawną, jest sprzeczna z tym,
  co mówi materiał w innym miejscu.

Jeśli nie masz zastrzeżeń, zostaw `uwaga` puste. Nie pisz uzasadnień poza
tabelą — porównanie jest maszynowe.

Przykład formatu (identyfikatory fikcyjne):
```
XXX-001 | c | 4 |
XXX-002 | a | 2 | DWIE: a i b opisują to samo zjawisko
```

---

"""


def parse_batch(raw: str) -> list[dict]:
    items = []
    for block in re.split(r"^---\s*$", raw, flags=re.MULTILINE):
        qid = re.search(r"^ID:\s*(\S+)", block, re.MULTILINE)
        if not qid:
            continue
        stem = re.search(r"^PYTANIE:\s*\n(.*?)(?=\n\s*[A-E]\.\s)",
                         block, re.MULTILINE | re.DOTALL)
        options = {}
        for letter in "ABCDE":
            hit = re.search(rf"^{letter}\.\s*(.+?)(?=\n\s*[A-E]\.\s|\n\s*KLUCZ:|\Z)",
                            block, re.MULTILINE | re.DOTALL)
            if hit:
                options[letter.lower()] = " ".join(hit.group(1).split())
        key = re.search(r"^KLUCZ:\s*([a-e])\s*$", block, re.MULTILINE)
        if stem and len(options) == 5 and key:
            items.append({"id": qid.group(1), "stem": stem.group(1).strip(),
                          "options": options, "key": key.group(1)})
    return items


def build_sheet(items: list[dict]) -> str:
    parts = [INSTRUKCJA]
    for item in items:
        parts.append(f"### {item['id']}\n")
        parts.append(item["stem"] + "\n")
        for letter in LETTERS:
            parts.append(f"{letter.upper()}. {item['options'][letter]}")
        parts.append("")
    return "\n".join(parts)


def parse_answers(raw: str) -> dict[str, dict]:
    answers = {}
    for line in raw.splitlines():
        line = line.strip().strip("`|")
        if not line or line.lower().startswith(("id ", "id|")):
            continue
        fields = [f.strip() for f in line.split("|")]
        if len(fields) < 2:
            continue
        qid, letter = fields[0], fields[1].lower()
        # ID bywa złożone: POW-001, ORT01-001, ldew-orto-12
        if not re.match(r"^[A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*$", qid) or letter not in LETTERS:
            continue
        confidence = 0
        if len(fields) > 2:
            digits = re.search(r"\d", fields[2])
            confidence = int(digits.group()) if digits else 0
        answers[qid] = {"letter": letter, "confidence": confidence,
                        "note": fields[3] if len(fields) > 3 else ""}
    return answers


FLAGS = {"DWIE": "więcej niż jedna opcja obronna",
         "BRAK": "żadna opcja nie jest poprawna",
         "NIEJASNE": "trzon dwuznaczny lub niekompletny",
         "SPRZECZNE": "sprzeczność z materiałem"}


def compare(items: list[dict], answers: dict[str, dict]) -> int:
    mismatches, flagged, low, missing = [], [], [], []

    for item in items:
        answer = answers.get(item["id"])
        if not answer:
            missing.append(item["id"])
            continue
        note = answer["note"].upper()
        hits = [name for name in FLAGS if name in note]
        if hits:
            flagged.append((item["id"], hits, answer["note"]))
        if answer["letter"] != item["key"]:
            mismatches.append((item["id"], item["key"], answer["letter"], answer["note"]))
        elif 0 < answer["confidence"] <= 2:
            low.append((item["id"], answer["confidence"]))

    total = len(items)
    resolved = total - len(missing)
    agreed = resolved - len(mismatches)
    print(f"ŚLEPA RECENZJA: {resolved}/{total} pytań rozwiązanych")
    if resolved:
        print(f"Zgodność z kluczem: {agreed}/{resolved} ({agreed / resolved:.0%})\n")

    if missing:
        print(f"── brak odpowiedzi ({len(missing)}) " + "─" * 40)
        print("  " + ", ".join(missing) + "\n")

    if mismatches:
        print(f"── ROZBIEŻNOŚĆ Z KLUCZEM ({len(mismatches)}) " + "─" * 32)
        for qid, key, given, note in mismatches:
            print(f"  {qid}: klucz „{key}”, solver wybrał „{given}”"
                  + (f" — {note}" if note else ""))
        print("  Każda rozbieżność to albo błąd klucza, albo pytanie niejednoznaczne.")
        print("  Rozstrzyga człowiek z materiałem, nie ponowne uruchomienie solvera.\n")

    if flagged:
        print(f"── ZASTRZEŻENIA SOLVERA ({len(flagged)}) " + "─" * 34)
        for qid, hits, note in flagged:
            print(f"  {qid}: {', '.join(FLAGS[h] for h in hits)}")
            print(f"      „{note}”")
        print()

    if low:
        print(f"── niska pewność mimo trafienia ({len(low)}) " + "─" * 27)
        for qid, confidence in low:
            print(f"  {qid}: pewność {confidence}/5 — sprawdź, czy trafienie nie było losowe")
        print()

    problems = len(mismatches) + len(flagged)
    if problems == 0 and not missing:
        print("Solver zgodny z kluczem, bez zastrzeżeń. Batch przechodzi ślepą recenzję.")
        print("To nie zastępuje walidacji merytorycznej — potwierdza tylko, że pytania")
        print("są rozwiązywalne z materiału i mają jedną obronną odpowiedź.")
        return 0
    print(f"Do rozstrzygnięcia przez człowieka: {problems} pytań.")
    return 1


def main() -> int:
    parser = argparse.ArgumentParser(description="Ślepa recenzja batcha pytań.")
    sub = parser.add_subparsers(dest="command", required=True)

    sheet = sub.add_parser("sheet", help="wygeneruj arkusz bez kluczy")
    sheet.add_argument("plik", type=Path)
    sheet.add_argument("--output", type=Path)

    comp = sub.add_parser("compare", help="porównaj odpowiedzi solvera z kluczem")
    comp.add_argument("plik", type=Path)
    comp.add_argument("--answers", type=Path, required=True)

    args = parser.parse_args()
    if not args.plik.is_file():
        print(f"Nie znaleziono batcha: {args.plik}", file=sys.stderr)
        return 2

    items = parse_batch(args.plik.read_text(encoding="utf-8"))
    if not items:
        print("Batch nie zawiera kompletnych pytań.", file=sys.stderr)
        return 2

    if args.command == "sheet":
        text = build_sheet(items)
        if args.output:
            args.output.write_text(text, encoding="utf-8")
            print(f"Zapisano arkusz: {args.output}   ({len(items)} pytań)")
            print("Wyślij go razem z materiałem źródłowym do OSOBNEGO okna czatu.")
            print("Nie dołączaj pliku batcha — zawiera klucze i wyjaśnienia.")
        else:
            print(text)
        return 0

    if not args.answers.is_file():
        print(f"Nie znaleziono odpowiedzi: {args.answers}", file=sys.stderr)
        return 2
    answers = parse_answers(args.answers.read_text(encoding="utf-8"))
    if not answers:
        print("Nie rozpoznano żadnej odpowiedzi. Oczekiwany format: „ID | litera | pewność | uwaga”.")
        return 2
    return compare(items, answers)


if __name__ == "__main__":
    raise SystemExit(main())
