#!/usr/bin/env python3
"""Rejestr wydanych pytań — wykrywa duplikaty MIĘDZY batchami.

Audyt widzi tylko jeden plik naraz, więc pytanie powtórzone z batcha sprzed
miesiąca przechodzi bez śladu. Przy bazie rosnącej o kilkaset pozycji rocznie
to pewność, nie ryzyko: ten sam fragment materiału trafia pod nóż drugi raz i
powstaje wariant tego samego konstruktu.

Rejestr trzyma odcisk każdego wydanego pytania (znormalizowany trzon + zbiór
opcji). Plik jest zwykłym JSON-em — trzymaj go w repo obok batchy i commituj
razem z nimi.

Użycie:
    python3 registry.py check batch.txt --registry rejestr.json
    python3 registry.py add batch.txt --registry rejestr.json
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import unicodedata
from pathlib import Path

SIMILARITY_THRESHOLD = 0.70


def normalize(text: str) -> str:
    text = unicodedata.normalize("NFD", text.lower())
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    text = re.sub(r"[^\w\s]", " ", text)
    return " ".join(text.split())


def fingerprint(stem: str, options: dict[str, str]) -> str:
    payload = normalize(stem) + "||" + "|".join(sorted(normalize(v) for v in options.values()))
    return hashlib.sha256(payload.encode()).hexdigest()[:16]


def is_combination_set(options: dict[str, str]) -> bool:
    """Czy opcje to same kombinacje numerów (pytanie zestawieniowe).

    Dla takich pytań odcisk opcji nie niesie informacji — „1, 2, 3 i 5" wygląda
    tak samo niezależnie od treści stwierdzeń, więc porównywanie po nim dawałoby
    fałszywe duplikaty między pytaniami o zupełnie różnych rzeczach.
    """
    for text in options.values():
        stripped = re.sub(r"[1-5,\si]|tylko|wszystkie wymienione|zadne z wymienionych",
                          "", normalize(text))
        if len(stripped) > 2:
            return False
    return True


def option_fingerprint(options: dict[str, str]) -> str:
    """Odcisk samego zestawu opcji.

    Przeformułowany trzon przy identycznych opcjach to ten sam konstrukt —
    najczęstsza postać nieświadomego duplikatu, gdy ten sam fragment materiału
    trafia pod nóż drugi raz.
    """
    payload = "|".join(sorted(normalize(v) for v in options.values()))
    return hashlib.sha256(payload.encode()).hexdigest()[:16]


def tokens(stem: str, options: dict[str, str]) -> set[str]:
    return set((normalize(stem) + " " + " ".join(normalize(v) for v in options.values())).split())


def parse_batch(raw: str) -> list[dict]:
    items = []
    for block in re.split(r"^---\s*$", raw, flags=re.MULTILINE):
        qid = re.search(r"^ID:\s*(\S+)", block, re.MULTILINE)
        stem = re.search(r"^PYTANIE:\s*\n(.*?)(?=\n\s*[A-E]\.\s)",
                         block, re.MULTILINE | re.DOTALL)
        if not qid or not stem:
            continue
        options = {}
        for letter in "ABCDE":
            hit = re.search(rf"^{letter}\.\s*(.+?)(?=\n\s*[A-E]\.\s|\n\s*KLUCZ:|\Z)",
                            block, re.MULTILINE | re.DOTALL)
            if hit:
                options[letter.lower()] = " ".join(hit.group(1).split())
        if len(options) == 5:
            items.append({"id": qid.group(1), "stem": stem.group(1).strip(),
                          "options": options})
    return items


def load_registry(path: Path) -> dict:
    if not path.is_file():
        return {"pytania": []}
    return json.loads(path.read_text(encoding="utf-8"))


def main() -> int:
    parser = argparse.ArgumentParser(description="Rejestr wydanych pytań.")
    sub = parser.add_subparsers(dest="command", required=True)
    for name, helptext in (("check", "sprawdź batch wobec rejestru"),
                           ("add", "dopisz batch do rejestru")):
        p = sub.add_parser(name, help=helptext)
        p.add_argument("plik", type=Path)
        p.add_argument("--registry", type=Path, required=True)
        p.add_argument("--temat", default="")
    args = parser.parse_args()

    if not args.plik.is_file():
        print(f"Nie znaleziono batcha: {args.plik}", file=sys.stderr)
        return 2

    items = parse_batch(args.plik.read_text(encoding="utf-8"))
    registry = load_registry(args.registry)
    known = registry["pytania"]

    if args.command == "add":
        existing = {entry["odcisk"] for entry in known}
        # Ten sam zestaw opcji to ten sam konstrukt, nawet po przestawieniu
        # kolejności przez apply_plan albo przeformułowaniu trzonu.
        existing_options = {entry.get("odcisk_opcji") for entry in known}
        added = 0
        for item in items:
            mark = fingerprint(item["stem"], item["options"])
            combination = is_combination_set(item["options"])
            option_mark = None if combination else option_fingerprint(item["options"])
            if mark in existing or (option_mark and option_mark in existing_options):
                continue
            known.append({"id": item["id"], "temat": args.temat, "odcisk": mark,
                          "odcisk_opcji": option_mark,
                          "trzon": item["stem"][:150],
                          "tokeny": sorted(tokens(item["stem"], item["options"]))})
            existing.add(mark)
            if option_mark:
                existing_options.add(option_mark)
            added += 1
        args.registry.parent.mkdir(parents=True, exist_ok=True)
        args.registry.write_text(json.dumps(registry, ensure_ascii=False, indent=1),
                                 encoding="utf-8")
        print(f"Dopisano {added} pytań. Rejestr zawiera {len(known)}.")
        return 0

    print(f"REJESTR: {args.plik.name} wobec {len(known)} wydanych pytań\n")
    identical, same_options, similar = [], [], []
    for item in items:
        mark = fingerprint(item["stem"], item["options"])
        option_mark = (None if is_combination_set(item["options"])
                       else option_fingerprint(item["options"]))
        item_tokens = tokens(item["stem"], item["options"])
        for entry in known:
            if entry["odcisk"] == mark:
                identical.append((item["id"], entry["id"]))
                break
            if option_mark and entry.get("odcisk_opcji") == option_mark:
                same_options.append((item["id"], entry["id"]))
                break
            other = set(entry.get("tokeny", []))
            if not other:
                continue
            overlap = len(item_tokens & other) / max(len(item_tokens | other), 1)
            if overlap >= SIMILARITY_THRESHOLD:
                similar.append((item["id"], entry["id"], overlap))

    if identical:
        print(f"── DUPLIKATY ({len(identical)}) " + "─" * 42)
        for new, old in identical:
            print(f"  {new} jest identyczne z wydanym wcześniej {old}")
        print()
    if same_options:
        print(f"── IDENTYCZNY ZESTAW OPCJI ({len(same_options)}) " + "─" * 30)
        for new, old in same_options:
            print(f"  {new} ma te same opcje co {old} — przeformułowany trzon,")
            print(f"      ten sam konstrukt")
        print()
    if similar:
        print(f"── podobne ({len(similar)}) " + "─" * 45)
        for new, old, score in sorted(similar, key=lambda x: -x[2]):
            print(f"  {new} ~ {old}: pokrycie słów {score:.0%}")
        print("  Sprawdź, czy nie testują tej samej granicy decyzyjnej.\n")

    if not identical and not similar and not same_options:
        print("Brak kolizji z wcześniejszymi batchami.")
        return 0
    return 1 if (identical or same_options) else 0


if __name__ == "__main__":
    raise SystemExit(main())
