#!/usr/bin/env python3
"""Buduje zestawy kombinacji A-E dla pytań zestawieniowych (T-ZEST).

Trzy wady, które ten skrypt eliminuje, bo autor ręcznie popełnia je zawsze:

1. STAŁA KARDYNALNOŚĆ. Jeśli w każdym pytaniu prawdziwe są dokładnie trzy
   stwierdzenia, student przestaje czytać treść i liczy numery. Skrypt losuje
   liczbę prawdziwych stwierdzeń per pytanie (2, 3 albo 4) i wymusza co
   najmniej dwie różne wartości w batchu.

2. SATURACJA POZYCJI. Autor podświadomie umieszcza prawdę na stałych
   pozycjach. W pomiarze poprzedniego batcha pozycja 5 była prawdziwa w 75%
   pytań. Skrypt pilnuje, by udział każdej pozycji mieścił się w wąskim
   paśmie wokół średniej wynikającej z kardynalności.

3. HALUCYNOWANY OPIS MUTACJI. Opisy typu „podmiana pozycji 4 na 3" pisane
   ręcznie rozjeżdżają się z rzeczywistą różnicą zbiorów — w pomiarze 15 z 20
   deklaracji było fałszywych. Skrypt wypisuje gotowe linie PROJEKT wyliczone
   z faktycznej różnicy symetrycznej. Nie przepisuj ich ręcznie.

Reguły egzekwowane (patrz references/dystraktory.md):
  - równa kardynalność wszystkich A-E w obrębie pytania
  - żadna kombinacja nie powtarza się w obrębie pytania
  - każde stwierdzenie obecne w ≥1 opcji i nieobecne w ≥1
  - ≥2 błędne kombinacje różnią się od klucza o jeden element
  - heurystyka częstościowa nie wskazuje klucza jednoznacznie
  - maski prawdy nie powtarzają się między pytaniami batcha

Użycie:
    python3 zest_builder.py 8 --seed ORTO --keys e,a,a,c,b,b,c,c
"""

from __future__ import annotations

import argparse
import hashlib
import random
from collections import Counter
from itertools import combinations

LETTERS = ("a", "b", "c", "d", "e")
POSITIONS = (1, 2, 3, 4, 5)

# Ile stwierdzeń bywa prawdziwych. Nigdy 0, 1 ani 5 — takie pytania nie
# różnicują, bo odpowiedź daje się odgadnąć bez czytania treści.
CARDINALITY_WEIGHTS = {2: 0.30, 3: 0.50, 4: 0.20}

# Dopuszczalne odchylenie udziału pozycji od średniej, w pytaniach.
SATURATION_TOLERANCE = 1.5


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

    if len(pool) < 4:
        return None

    for _ in range(800):
        max_near = min(len(neighbours), 4)
        min_near = max(2, 4 - len(distant))
        if min_near > max_near:
            return None
        near_count = rng.randint(min_near, max_near)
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


def pick_masks(rng: random.Random, count: int) -> list[frozenset[int]] | None:
    """Dobiera maski o zmiennej kardynalności i zrównoważonej saturacji pozycji."""
    sizes_pool = [s for s, w in CARDINALITY_WEIGHTS.items() for _ in range(int(w * 100))]

    for _ in range(4000):
        sizes = [rng.choice(sizes_pool) for _ in range(count)]
        if count > 2 and len(set(sizes)) < 2:
            continue

        masks, used, ok = [], set(), True
        for size in sizes:
            available = [m for m in all_masks(size) if m not in used]
            if not available:
                ok = False
                break
            mask = rng.choice(available)
            masks.append(mask)
            used.add(mask)
        if not ok:
            continue

        saturation = Counter(n for m in masks for n in m)
        mean = sum(len(m) for m in masks) / len(POSITIONS)
        if all(abs(saturation[n] - mean) <= SATURATION_TOLERANCE for n in POSITIONS):
            return masks
    return None


def render_mask(mask: frozenset[int]) -> str:
    numbers = sorted(mask)
    if len(numbers) == 1:
        return str(numbers[0])
    return ", ".join(str(n) for n in numbers[:-1]) + f" i {numbers[-1]}"


def describe_mutation(key_mask: frozenset[int], option: frozenset[int]) -> str:
    """Wylicza faktyczną różnicę zbiorów. To jedyne prawidłowe źródło opisu."""
    removed = sorted(key_mask - option)
    added = sorted(option - key_mask)
    if len(removed) == 1 and len(added) == 1:
        return f"podmiana pozycji {removed[0]} na {added[0]}"
    return (f"podmiana pozycji {', '.join(map(str, removed))} "
            f"na {', '.join(map(str, added))}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Kombinacje A-E dla pytań T-ZEST.")
    parser.add_argument("liczba", type=int, help="ile pytań T-ZEST w batchu")
    parser.add_argument("--seed", default="default")
    parser.add_argument("--keys", help="klucze z planu, np. b,a,c,a")
    args = parser.parse_args()

    rng = random.Random(int(hashlib.sha256(args.seed.encode()).hexdigest()[:16], 16))

    masks = pick_masks(rng, args.liczba)
    if masks is None:
        print(f"Nie udało się dobrać {args.liczba} masek spełniających saturację. "
              f"Zmień seed albo zmniejsz liczbę pytań T-ZEST.")
        return 1

    if args.keys:
        keys = [k.strip().lower() for k in args.keys.split(",")]
        if len(keys) != args.liczba or any(k not in LETTERS for k in keys):
            print("Lista --keys musi mieć tyle pozycji ile pytań i zawierać tylko a-e.")
            return 2
    else:
        keys = [rng.choice(LETTERS) for _ in range(args.liczba)]

    print(f"KOMBINACJE T-ZEST · seed={args.seed} · {args.liczba} pytań\n")

    saturation: Counter[int] = Counter()
    cardinalities: Counter[int] = Counter()
    for index, (mask, key) in enumerate(zip(masks, keys), 1):
        options = build_option_set(rng, mask, key)
        if options is None:
            print(f"[{index}] nie udało się zbudować zestawu dla maski {sorted(mask)}")
            continue
        saturation.update(mask)
        cardinalities[len(mask)] += 1

        print(f"[{index}] prawdziwe stwierdzenia: {sorted(mask)}  "
              f"({len(mask)} z 5)   klucz: {key}")
        for letter, option in zip(LETTERS, options):
            marker = "  ← KLUCZ" if letter == key else ""
            print(f"     {letter.upper()}. {render_mask(option)}{marker}")
        print("     PROJEKT (opisy wyliczone z różnicy zbiorów — nie przepisuj ręcznie):")
        for letter, option in zip(LETTERS, options):
            if letter == key:
                print(f"       {letter.upper()}: KLUCZ")
            else:
                print(f"       {letter.upper()}: mutacja={describe_mutation(mask, option)}"
                      f" | kotwica=… | granica=…")
        near = sum(1 for o in options if o != mask and len(o ^ mask) == 2)
        print(f"     sąsiadów o jeden element: {near}\n")

    print("── kontrola batcha " + "─" * 50)
    print("kardynalność:      " + "   ".join(f"{k} prawdziwych ×{v}"
                                             for k, v in sorted(cardinalities.items())))
    total = sum(cardinalities[k] * k for k in cardinalities)
    mean = total / len(POSITIONS)
    print("saturacja pozycji: " + "   ".join(f"{n}={saturation[n]}" for n in POSITIONS)
          + f"   (średnia {mean:.1f})")
    print("\nPrzypisz treści stwierdzeń tak, by prawdziwe wypadły na wskazanych pozycjach.")
    print("Uzupełnij tylko „kotwica=” i „granica=”. Pól „mutacja=” nie ruszaj.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
