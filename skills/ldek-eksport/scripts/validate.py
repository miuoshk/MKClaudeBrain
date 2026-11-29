#!/usr/bin/env python3
"""Walidacja techniczna batcha przed eksportem do SQL.

Sprawdza wyłącznie rzeczy, które psują bazę albo frontend.
Merytoryki nie sprawdza — od tego jest człowiek.

Użycie:
    python3 validate.py batch.txt
    python3 validate.py batch.txt --topic-id ORTO-03
    python3 validate.py batch.json --json
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter
from pathlib import Path

from batch_parser import (
    CONTROL_CHARS,
    LETTER_REF,
    LETTERS,
    STRAIGHT_QUOTE,
    load,
    needs_safe_tag,
)


def validate(items: list[dict], parse_errors: list[str], topic_id: str | None) -> dict:
    errors: list[str] = list(parse_errors)
    warnings: list[str] = []

    ids = [i.get("id") for i in items if i.get("id")]
    for dupe, count in Counter(ids).items():
        if count > 1:
            errors.append(f"zduplikowane ID „{dupe}” ({count}×)")
    if len(ids) < len(items):
        warnings.append(f"{len(items) - len(ids)} pytań bez ID — zostaną ponumerowane automatycznie")

    seen_stems: dict[str, str] = {}

    for item in items:
        label = item.get("id") or f"blok {item['_index']}"

        # klucz
        key = item.get("key", "")
        if key not in LETTERS:
            errors.append(f"{label}: klucz „{key}” poza zakresem a–e")
        if item.get("_key_was_upper"):
            warnings.append(f"{label}: klucz był wielką literą — zostanie zamieniony na małą")

        options = item.get("options", {})
        if set(options) - set(LETTERS):
            errors.append(f"{label}: opcje spoza a–e: {sorted(set(options) - set(LETTERS))}")
        for letter, text in options.items():
            if not text.strip():
                errors.append(f"{label}: opcja {letter} jest pusta")

        if key in LETTERS and key not in options:
            errors.append(f"{label}: klucz „{key}” nie odpowiada żadnej opcji")

        # treść
        stem = item.get("stem", "")
        explanation = item.get("explanation", "")
        if not stem.strip():
            errors.append(f"{label}: pusty trzon")
        if not explanation.strip():
            errors.append(f"{label}: puste wyjaśnienie")

        blob = " ".join([stem, explanation, *options.values()])

        if CONTROL_CHARS.search(blob):
            errors.append(f"{label}: znaki sterujące w treści — zostaną usunięte, ale sprawdź źródło")
        if STRAIGHT_QUOTE in blob:
            warnings.append(f"{label}: proste cudzysłowy — zostaną znormalizowane do typograficznych")

        # litery w wyjaśnieniu — po tasowaniu staje się fałszem
        if explanation:
            hit = LETTER_REF.search(explanation)
            if hit:
                errors.append(
                    f"{label}: wyjaśnienie odwołuje się do litery („{hit.group(0).strip()}”) "
                    f"— opcje są tasowane przy renderowaniu"
                )

        # duplikaty treści
        fingerprint = " ".join(stem.lower().split())[:180]
        if fingerprint and fingerprint in seen_stems:
            warnings.append(f"{label}: trzon identyczny jak w {seen_stems[fingerprint]}")
        elif fingerprint:
            seen_stems[fingerprint] = label

        # temat
        item_topic = item.get("topic_id")
        if not item_topic and not topic_id:
            errors.append(f"{label}: brak TEMAT i nie podano --topic-id")

        if item.get("needs_image"):
            warnings.append(f"{label}: zależy od grafiki — zostanie wstawione z is_active = false")

    return {
        "liczba_pytan": len(items),
        "rozklad_kluczy": dict(sorted(Counter(
            i["key"] for i in items if i.get("key") in LETTERS
        ).items())),
        "latex_wykryty": needs_safe_tag(items),
        "bledy": errors,
        "ostrzezenia": warnings,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Walidacja techniczna batcha.")
    parser.add_argument("plik", type=Path)
    parser.add_argument("--topic-id", help="topic_id, gdy pytania go nie mają")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    if not args.plik.is_file():
        print(f"Nie znaleziono pliku: {args.plik}", file=sys.stderr)
        return 2

    items, parse_errors = load(args.plik)
    result = validate(items, parse_errors, args.topic_id)

    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return 1 if result["bledy"] else 0

    print(f"WALIDACJA: {args.plik}")
    print(f"Pytań: {result['liczba_pytan']}   Klucze: "
          f"{' '.join(f'{k}={v}' for k, v in result['rozklad_kluczy'].items())}")
    if result["latex_wykryty"]:
        print("Wykryto „$” w treści — eksport użyje tagów $EXPL$ / $SUB$ zamiast $E$.")
    print()

    if result["bledy"]:
        print(f"── BŁĘDY ({len(result['bledy'])}) " + "─" * 50)
        for message in result["bledy"]:
            print(f"  {message}")
        print()
    if result["ostrzezenia"]:
        print(f"── OSTRZEŻENIA ({len(result['ostrzezenia'])}) " + "─" * 44)
        for message in result["ostrzezenia"]:
            print(f"  {message}")
        print()

    if result["bledy"]:
        print("Napraw błędy w pliku źródłowym przed eksportem.")
        return 1
    print("Batch technicznie gotowy do eksportu.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
