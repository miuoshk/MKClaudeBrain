#!/usr/bin/env python3
"""Buduje zestawy kombinacji A-E dla pytań zestawieniowych (T-ZEST).

KLUCZOWA ZASADA: opcje w obrębie jednego pytania mają RÓŻNĄ liczbę pozycji.

Wcześniejsza wersja wymuszała równą kardynalność — rozumowanie było takie, że
jeśli klucz ma trzy pozycje, a reszta po dwie, to liczenie elementów zdradza
odpowiedź. Rozumowanie jest błędne w skutkach: pięć opcji o identycznej
długości to sam w sobie wzorzec, a batch takich pytań wygląda jak wygenerowany
maszynowo. Prawdziwe arkusze mieszają „1 i 3", „2, 4 i 5", „wszystkie
wymienione" i „żadne z wymienionych" w jednym pytaniu.

Właściwa reguła nie brzmi „wszystkie równe", tylko:
    kardynalność klucza nie może być unikalna.
Wystarczy, że co najmniej dwie błędne opcje mają tyle samo pozycji co klucz —
wtedy licznik nie rozstrzyga, a długości mogą się swobodnie różnić.

Reguły egzekwowane:
  - w pytaniu występują ≥3 różne kardynalności opcji
  - kardynalność klucza dzielona z ≥2 innymi opcjami
  - ≥3 opcje różnią się od klucza o najwyżej dwa elementy
  - każde stwierdzenie obecne w ≥1 opcji i nieobecne w ≥1
  - żadna kombinacja nie powtarza się w obrębie pytania
  - heurystyka częstościowa nie wskazuje klucza jednoznacznie
  - maski prawdy nie powtarzają się między pytaniami batcha
  - liczba prawdziwych stwierdzeń zmienna w batchu (0-5), z kontrolą saturacji
  - opisy mutacji wyliczane z faktycznej różnicy zbiorów, nie pisane ręcznie

Użycie:
    python3 zest_builder.py 5 --seed POWIK --keys d,a,c,b,c
    python3 zest_builder.py 5 --seed POWIK --keys d,a,c,b,c --masks "2,4,5|1,2,5|3,4|1,2,3,5|1,3"
"""

from __future__ import annotations

import argparse
import hashlib
import random
from collections import Counter
from itertools import combinations

LETTERS = ("a", "b", "c", "d", "e")
POSITIONS = (1, 2, 3, 4, 5)

# Ile stwierdzeń bywa prawdziwych. Zero i komplet są rzadkie, ale muszą się
# zdarzać — inaczej student wie, że skrajności nigdy nie są kluczem.
CARDINALITY_WEIGHTS = {0: 0.06, 1: 0.12, 2: 0.24, 3: 0.30, 4: 0.20, 5: 0.08}

SATURATION_TOLERANCE = 1.5
MIN_DISTINCT_SIZES = 3      # ile różnych długości opcji w jednym pytaniu
MIN_KEY_SIZE_SHARERS = 2    # ile innych opcji ma tyle samo pozycji co klucz
MIN_NEAR = 3                # ile opcji różni się od klucza o ≤2 elementy


def all_subsets() -> list[frozenset[int]]:
    out = []
    for size in range(len(POSITIONS) + 1):
        out.extend(frozenset(c) for c in combinations(POSITIONS, size))
    return out


SUBSETS = all_subsets()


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
    """Pięć kombinacji o zróżnicowanej długości, z kluczem na key_letter."""
    key_index = LETTERS.index(key_letter)
    pool = [s for s in SUBSETS if s != key_mask]
    same_size = [s for s in pool if len(s) == len(key_mask)]

    # „Wszystkie wymienione” i „żadne z wymienionych” są jedynymi zbiorami swojej
    # wielkości — wymóg dwóch opcji o tej samej kardynalności jest wtedy
    # niespełnialny. Zastępujemy go sąsiedztwem: opcje o wielkości różniącej się
    # o jeden, żeby klucz nie odstawał skokowo od reszty zestawu.
    extreme = len(key_mask) in (0, len(POSITIONS))
    required_sharers = 0 if extreme else MIN_KEY_SIZE_SHARERS
    if extreme:
        same_size = [s for s in pool if abs(len(s) - len(key_mask)) == 1]

    for _ in range(4000):
        if len(same_size) < max(required_sharers, 2):
            return None
        sharers = rng.sample(same_size, 2)
        remaining = [s for s in pool if s not in sharers]
        chosen = sharers + rng.sample(remaining, 2)
        options = chosen[:]
        rng.shuffle(options)
        options.insert(key_index, key_mask)

        sizes = [len(o) for o in options]
        if len(set(sizes)) < MIN_DISTINCT_SIZES:
            continue
        if sizes.count(len(key_mask)) < required_sharers + 1:
            continue
        if extreme and sum(1 for s in sizes if abs(s - len(key_mask)) == 1) < 2:
            continue
        if sum(1 for o in options if o != key_mask and len(o ^ key_mask) <= 2) < MIN_NEAR:
            continue
        if len(set(options)) != len(options):
            continue
        counts = Counter(n for o in options for n in o)
        if any(counts[n] == 0 or counts[n] == len(options) for n in POSITIONS):
            continue
        if frequency_heuristic_reveals_key(options, key_index):
            continue
        return options
    return None


def pick_masks(rng: random.Random, count: int) -> list[frozenset[int]] | None:
    """Maski o zmiennej liczbie prawdziwych stwierdzeń i zrównoważonej saturacji."""
    sizes_pool = [s for s, w in CARDINALITY_WEIGHTS.items() for _ in range(int(w * 100))]

    for _ in range(6000):
        sizes = [rng.choice(sizes_pool) for _ in range(count)]
        if count > 2 and len(set(sizes)) < 2:
            continue
        if sizes.count(5) > max(1, count // 8):     # „wszystkie wymienione" rzadko
            continue

        masks, used, ok = [], set(), True
        for size in sizes:
            available = [frozenset(c) for c in combinations(POSITIONS, size)
                         if frozenset(c) not in used]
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
    if not numbers:
        return "żadne z wymienionych"
    if len(numbers) == len(POSITIONS):
        return "wszystkie wymienione"
    if len(numbers) == 1:
        return f"tylko {numbers[0]}"
    return ", ".join(str(n) for n in numbers[:-1]) + f" i {numbers[-1]}"


def describe_mutation(key_mask: frozenset[int], option: frozenset[int]) -> str:
    """Faktyczna różnica zbiorów. Jedyne prawidłowe źródło opisu."""
    removed = sorted(key_mask - option)
    added = sorted(option - key_mask)
    if removed and added:
        return (f"podmiana pozycji {', '.join(map(str, removed))} "
                f"na {', '.join(map(str, added))}")
    if removed:
        return f"usunięcie pozycji {', '.join(map(str, removed))}"
    if added:
        return f"dodanie pozycji {', '.join(map(str, added))}"
    return "brak różnicy"


def parse_masks(text: str) -> list[frozenset[int]]:
    out = []
    for chunk in text.split("|"):
        chunk = chunk.strip()
        out.append(frozenset(int(x) for x in chunk.split(",") if x.strip().isdigit())
                   if chunk and chunk != "-" else frozenset())
    return out


def main() -> int:
    parser = argparse.ArgumentParser(description="Kombinacje A-E dla pytań T-ZEST.")
    parser.add_argument("liczba", type=int, help="ile pytań T-ZEST w batchu")
    parser.add_argument("--seed", default="default")
    parser.add_argument("--keys", help="klucze z planu, np. b,a,c,a")
    parser.add_argument("--masks", help="wymuszone maski, np. \"2,4,5|1,3|-\"")
    args = parser.parse_args()

    rng = random.Random(int(hashlib.sha256(args.seed.encode()).hexdigest()[:16], 16))

    if args.masks:
        masks = parse_masks(args.masks)
        if len(masks) != args.liczba:
            print("Liczba masek w --masks musi odpowiadać liczbie pytań.")
            return 2
    else:
        masks = pick_masks(rng, args.liczba)
        if masks is None:
            print(f"Nie udało się dobrać {args.liczba} masek. Zmień seed.")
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
    true_counts: Counter[int] = Counter()
    for index, (mask, key) in enumerate(zip(masks, keys), 1):
        options = build_option_set(rng, mask, key)
        if options is None:
            print(f"[{index}] nie udało się zbudować zestawu dla maski {sorted(mask)}")
            continue
        saturation.update(mask)
        true_counts[len(mask)] += 1

        print(f"[{index}] prawdziwe stwierdzenia: {sorted(mask) or 'żadne'}  "
              f"({len(mask)} z 5)   klucz: {key}")
        for letter, option in zip(LETTERS, options):
            marker = "  ← KLUCZ" if letter == key else ""
            print(f"     {letter.upper()}. {render_mask(option)}{marker}")
        print("     PROJEKT (opisy wyliczone z różnicy zbiorów — nie przepisuj ręcznie):")
        print(f"       prawda: {', '.join(map(str, sorted(mask))) or 'żadne'}")
        false_positions = [n for n in POSITIONS if n not in mask]
        if false_positions:
            print("       fałsz: " + "; ".join(f"{n} — …" for n in false_positions))
        for letter, option in zip(LETTERS, options):
            if letter == key:
                print(f"       {letter.upper()}: KLUCZ")
            else:
                print(f"       {letter.upper()}: mutacja={describe_mutation(mask, option)}"
                      f" | kotwica=… | granica=…")
        sizes = sorted(len(o) for o in options)
        near = sum(1 for o in options if o != mask and len(o ^ mask) <= 2)
        print(f"     długości opcji: {sizes}   bliskich dystraktorów: {near}\n")

    print("── kontrola batcha " + "─" * 50)
    print("prawdziwych stwierdzeń: " + "   ".join(
        f"{k}×{v}" for k, v in sorted(true_counts.items())))
    total = sum(true_counts[k] * k for k in true_counts)
    mean = total / len(POSITIONS)
    print("saturacja pozycji:      " + "   ".join(f"{n}={saturation[n]}" for n in POSITIONS)
          + f"   (średnia {mean:.1f})")
    print("\nPrzypisz treści stwierdzeń tak, by prawdziwe wypadły na wskazanych pozycjach.")
    print("Uzupełnij tylko „kotwica=” i „granica=”. Pól „mutacja=” nie ruszaj.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
