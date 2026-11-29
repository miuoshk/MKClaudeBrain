#!/usr/bin/env python3
"""Przestawia opcje w pytaniach tak, by klucze trafiły w zaplanowany rozkład.

Po co: autor piszący pytanie wybiera klucz nieświadomie i prawie zawsze
z odchyleniem — w praktyce ląduje na „a” albo „c”. Plan z plan_batch.py
tego sam nie wymusi, bo jest tylko zaleceniem. Ten skrypt przelicza rozkład
i permutuje opcje, nie ruszając treści.

Permutacja jest bezpieczna: zmienia wyłącznie kolejność wariantów, więc
merytoryka, długości i dystraktory pozostają nietknięte. Skrypt pomija
pytania zestawieniowe — tam kolejność kombinacji jest wynikiem osobnych
reguł (zest_builder.py) i nie wolno jej ruszać.

Użycie:
    python3 apply_plan.py batch.txt --output batch_fixed.txt
    python3 apply_plan.py batch.txt --seed ORTO --dry-run
"""

from __future__ import annotations

import argparse
import hashlib
import random
import re
import sys
from collections import Counter
from pathlib import Path

LETTERS = ("a", "b", "c", "d", "e")


def split_blocks(raw: str) -> list[str]:
    return re.split(r"^---\s*$", raw, flags=re.MULTILINE)


def parse_block(block: str) -> dict | None:
    qid = re.search(r"^ID:\s*(\S+)", block, re.MULTILINE)
    key = re.search(r"^KLUCZ:\s*([a-e])\s*$", block, re.MULTILINE)
    if not qid or not key:
        return None
    options = {}
    for letter in "ABCDE":
        match = re.search(
            rf"^{letter}\.\s*(.+?)(?=\n\s*[A-E]\.\s|\n\s*KLUCZ:|\Z)",
            block, re.MULTILINE | re.DOTALL,
        )
        if match:
            options[letter.lower()] = " ".join(match.group(1).split())
    if len(options) != 5:
        return None
    is_zest = bool(re.search(r"^\s*\d\)\s", block, re.MULTILINE))
    return {"id": qid.group(1), "key": key.group(1), "options": options, "zest": is_zest}


def target_distribution(n: int, fixed: Counter[str]) -> list[str] | None:
    """Ile kluczy każdej litery muszą dostać pytania podlegające permutacji."""
    total = n + sum(fixed.values())
    base, extra = divmod(total, 5)
    goal = {letter: base for letter in LETTERS}
    for letter in LETTERS[:extra]:
        goal[letter] += 1
    need = []
    for letter in LETTERS:
        remaining = goal[letter] - fixed[letter]
        if remaining < 0:
            return None
        need.extend([letter] * remaining)
    return need if len(need) == n else None


def assign(rng: random.Random, items: list[dict], need: list[str]) -> bool:
    """Rozdziela klucze tak, by nigdzie nie wypadły trzy te same pod rząd."""
    movable = [i for i, item in enumerate(items) if not item["zest"]]
    for _ in range(800):
        pool = need[:]
        rng.shuffle(pool)
        proposal = {index: letter for index, letter in zip(movable, pool)}
        sequence = [proposal.get(i, item["key"]) for i, item in enumerate(items)]
        run = longest = 1
        for previous, current in zip(sequence, sequence[1:]):
            run = run + 1 if current == previous else 1
            longest = max(longest, run)
        if longest <= 2:
            for index, letter in proposal.items():
                items[index]["new_key"] = letter
            return True
    return False


def rewrite(block: str, item: dict) -> str:
    """Podmienia treści opcji i klucz, zachowując resztę bloku."""
    old, new_key = item["options"], item["new_key"]
    correct = old[item["key"]]
    others = [old[l] for l in LETTERS if l != item["key"]]
    mapping, cursor = {}, 0
    for letter in LETTERS:
        if letter == new_key:
            mapping[letter] = correct
        else:
            mapping[letter] = others[cursor]
            cursor += 1

    for letter in "ABCDE":
        block = re.sub(
            rf"^{letter}\.\s*.+?(?=\n\s*[A-E]\.\s|\n\s*KLUCZ:)",
            lambda m, l=letter: f"{l}. {mapping[l.lower()]}",
            block, count=1, flags=re.MULTILINE | re.DOTALL,
        )
    block = re.sub(r"^KLUCZ:[ \t]*[a-e][ \t]*$", f"KLUCZ: {new_key}",
                   block, count=1, flags=re.MULTILINE)

    # blok PROJEKT: przenieś etykietę KLUCZ na nową literę
    design = {}
    for letter in "ABCDE":
        line = re.search(rf"^{letter}:\s*(.+)$", block, re.MULTILINE)
        if line:
            design[letter.lower()] = line.group(1).strip()
    if len(design) == 5:
        old_lines = [design[l] for l in LETTERS if l != item["key"]]
        cursor = 0
        for letter in LETTERS:
            value = "KLUCZ" if letter == new_key else old_lines[cursor]
            if letter != new_key:
                cursor += 1
            block = re.sub(rf"^{letter.upper()}:\s*.+$",
                           f"{letter.upper()}: {value}", block,
                           count=1, flags=re.MULTILINE)
    return block


def main() -> int:
    parser = argparse.ArgumentParser(description="Wyrównuje rozkład kluczy przez permutację opcji.")
    parser.add_argument("plik", type=Path)
    parser.add_argument("--seed", default="default")
    parser.add_argument("--output", type=Path)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if not args.plik.is_file():
        print(f"Nie znaleziono pliku: {args.plik}", file=sys.stderr)
        return 2

    raw = args.plik.read_text(encoding="utf-8")
    blocks = split_blocks(raw)
    items, index_map = [], []
    for position, block in enumerate(blocks):
        parsed = parse_block(block)
        if parsed:
            items.append(parsed)
            index_map.append(position)

    if not items:
        print("Nie znaleziono pytań.", file=sys.stderr)
        return 1

    fixed = Counter(item["key"] for item in items if item["zest"])
    movable_count = sum(1 for item in items if not item["zest"])
    need = target_distribution(movable_count, fixed)

    print(f"Pytań: {len(items)}  (zestawieniowe pominięte: {len(items) - movable_count})")
    print(f"Przed: {' '.join(f'{l}={Counter(i[chr(107) + chr(101) + chr(121)] for i in items)[l]}' for l in LETTERS)}")

    if need is None:
        print("Nie da się wyrównać: pytania zestawieniowe już przekraczają docelowy udział litery.")
        print("Przebuduj klucze T-ZEST przez zest_builder.py i uruchom ponownie.")
        return 1
    if not assign(random.Random(int(hashlib.sha256(args.seed.encode()).hexdigest()[:16], 16)), items, need):
        print("Nie znaleziono układu bez trzech identycznych kluczy pod rząd.")
        return 1

    final = Counter(item.get("new_key", item["key"]) for item in items)
    print(f"Po:    {' '.join(f'{l}={final[l]}' for l in LETTERS)}")
    changed = [i for i in items if "new_key" in i and i["new_key"] != i["key"]]
    print(f"Przestawiono opcje w {len(changed)} pytaniach.")

    if args.dry_run:
        for item in changed:
            print(f"  {item['id']}: {item['key']} → {item['new_key']}")
        return 0

    for position, item in zip(index_map, items):
        if "new_key" in item and item["new_key"] != item["key"]:
            blocks[position] = rewrite(blocks[position], item)

    destination = args.output or args.plik
    destination.write_text("---".join(blocks), encoding="utf-8")
    print(f"Zapisano: {destination}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
