#!/usr/bin/env python3
"""Buduje zestawy kombinacji A-E dla pytań zestawieniowych (T-ZEST).

Ręczne układanie kombinacji zawodzi systemowo: autor niemal zawsze robi
prawdziwe stwierdzenia 1, 2 i 3, a błędne kombinacje układa tak, że
najczęściej powtarzający się numer wskazuje klucz. Ten skrypt dobiera maski
z rezerwuaru i sprawdza wszystkie reguły deterministycznie.

Reguły egzekwowane (patrz references/dystraktory.md):
  - równa kardynalność wszystkich A-E
  - żadna kombinacja nie powtarza się w obrębie pytania
  - każde stwierdzenie obecne w ≥1 opcji i nieobecne w ≥1
  - ≥2 błędne kombinacje różnią się od klucza o jeden element
  - heurystyka częstościowa nie wskazuje klucza jednoznacznie
  - maski prawdy nie powtarzają się między pytaniami batcha

Użycie:
    python3 zest_builder.py 8                    # 8 pytań T-ZEST
    python3 zest_builder.py 8 --seed ORTO --keys b,a,c,a,b,c,d,e
"""

from __future__ import annotations

import argparse
import hashlib
import random
from collections import Counter
from itertools import combinations

LETTERS = ("a", "b", "c", "d", "e")
POSITIONS = (1, 2, 3, 4, 5)


def all_masks(size: int) -> list[frozenset[int]]:
    return [frozenset(c) for c in combinations(POSITIONS, size)]


def frequency_heuristic_reveals_key(options: list[frozenset[int]], key_index: int) -> bool:
    """Czy student wybierający opcję z najczęstszymi numerami trafi w klucz."""
    freq = Counter(n for option in options for n in option)
    if not freq:
        return False
    top = max(freq.values())
    scores = [sum(1 for n in option if freq[n] == top) for option in options]
    best = max(scores)
    return scores[key_index] == best and scores.count(best) == 1


def build_option_set(
    rng: random.Random, key_mask: frozenset[int], key_letter: str
) -> list[frozenset[int]] | None:
    """Zwraca listę 5 kombinacji w kolejności a-e, z kluczem na key_letter."""
    size = len(key_mask)
    pool = [m for m in all_masks(size) if m != key_mask]
    neighbours = [m for m in pool if len(m ^ key_mask) == 2]
    distant = [m for m in pool if len(m ^ key_mask) > 2]
    key_index = LETTERS.index(key_letter)

    for _ in range(600):
        near_count = rng.choice([2, 3])
        if len(neighbours) < near_count or len(distant) < 4 - near_count:
            return None
        chosen = rng.sample(neighbours, near_count) + rng.sample(distant, 4 - near_count)
        options = chosen[:]
        rng.shuffle(options)
        options.insert(key_index, key_mask)

        counts = Counter(n for option in options for n in option)
        if any(counts[n] == 0 or counts[n] == len(options) for n in POSITIONS):
            continue
        if len(set(options)) != len(options):
            continue
        if frequency_heuristic_reveals_key(options, key_index):
            continue
        return options
    return None


def render_mask(mask: frozenset[int]) -> str:
    numbers = sorted(mask)
    if len(numbers) == 1:
        return str(numbers[0])
    return ", ".join(str(n) for n in numbers[:-1]) + f" i {numbers[-1]}"


def main() -> int:
    parser = argparse.ArgumentParser(description="Kombinacje A-E dla pytań T-ZEST.")
    parser.add_argument("liczba", type=int, help="ile pytań T-ZEST w batchu")
    parser.add_argument("--seed", default="default")
    parser.add_argument("--keys", help="klucze z planu, np. b,a,c,a")
    parser.add_argument("--true-count", type=int, default=3, choices=[2, 3, 4])
    args = parser.parse_args()

    rng = random.Random(int(hashlib.sha256(args.seed.encode()).hexdigest()[:16], 16))

    masks = all_masks(args.true_count)
    if args.liczba > len(masks):
        print(f"Przy {args.true_count} prawdziwych stwierdzeniach dostępnych jest "
              f"tylko {len(masks)} unikalnych masek.")
        return 1
    rng.shuffle(masks)
    masks = masks[: args.liczba]

    if args.keys:
        keys = [k.strip().lower() for k in args.keys.split(",")]
        if len(keys) != args.liczba or any(k not in LETTERS for k in keys):
            print("Lista --keys musi mieć tyle pozycji ile pytań i zawierać tylko a-e.")
            return 2
    else:
        keys = [rng.choice(LETTERS) for _ in range(args.liczba)]

    print(f"KOMBINACJE T-ZEST · seed={args.seed} · {args.liczba} pytań "
          f"· {args.true_count} prawdziwe stwierdzenia\n")

    for index, (mask, key) in enumerate(zip(masks, keys), 1):
        options = build_option_set(rng, mask, key)
        if options is None:
            print(f"[{index}] nie udało się zbudować zestawu dla maski {sorted(mask)}")
            continue
        print(f"[{index}] prawdziwe stwierdzenia: {sorted(mask)}   klucz: {key}")
        for letter, option in zip(LETTERS, options):
            marker = "  ← KLUCZ" if letter == key else ""
            print(f"     {letter.upper()}. {render_mask(option)}{marker}")
        near = sum(1 for o in options if o != mask and len(o ^ mask) == 2)
        print(f"     sąsiadów o jeden element: {near}\n")

    print("Przypisz treści stwierdzeń tak, by prawdziwe wypadły na wskazanych pozycjach.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
