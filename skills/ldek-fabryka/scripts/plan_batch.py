#!/usr/bin/env python3
"""Losuje plan batcha PRZED napisaniem pytań.

Sens: jeśli typ pytania, klucz i rodzina dystraktorów są wybierane w trakcie
pisania, model dryfuje — klucz ląduje na „c", wszystkie trzony zaczynają się
tak samo, a połowa batcha to jedna rodzina konstrukcyjna. Plan losowany z góry
wymusza różnorodność, której autor (człowiek czy model) sam z siebie nie
utrzyma.

Plan jest wiążący, ale nie ślepy: jeśli materiał nie unosi przydzielonej formy,
wolno ją zamienić i odnotować zamianę w nagłówku pliku wyjściowego.

Użycie:
    python3 plan_batch.py 20
    python3 plan_batch.py 30 --seed ORTO-2026-01 --json
"""

from __future__ import annotations

import argparse
import hashlib
import json
import random
from collections import Counter

LETTERS = ("a", "b", "c", "d", "e")

# Proporcje typów zmierzone na korpusie CEM (1774 pytania).
TYPE_SHARES = {"T-UZUP": 0.39, "T-ZEST": 0.33, "T-OCEN": 0.28}

# Formy pochodne nakładają się na typ główny, nie są osobnym typem.
NEGATIVE_SHARE = 0.10   # ~10,7% korpusu
VIGNETTE_SHARE = 0.15   # w korpusie ~3%, ale winietki dobrze różnicują
LONG_TRAP_SHARE = 0.35  # w ilu pytaniach celowa długa pułapka

# Rodziny konstrukcyjne zgodne z references/dystraktory.md
FAMILIES = {
    "T-UZUP": [
        "bliski_minimalny_sasiad",
        "macierz_slotow",
        "podmiana_czlonka_zbioru",
        "sasiad_numeryczny",
        "permutacja_sekwencji",
    ],
    "T-OCEN": [
        "para_kontrastowa",
        "bliski_minimalny_sasiad",
        "odwrocona_relacja",
        "falszywa_tozsamosc",
    ],
    "T-ZEST": ["maska_prawdy"],
}
VIGNETTE_FAMILY = "przeciecie_ograniczen"

OPENINGS = [
    "ktory",          # Który/Która/Które — jedna rodzina
    "wskaz",
    "ocen",           # zarezerwowane dla T-ZEST
    "rzeczownikowe",  # „Bezpośrednią przyczyną… jest:"
    "urwany_trzon",   # „Z pierwszego łuku skrzelowego wywodzą się:"
    "przyczynowe",    # „…, ponieważ:"
    "winietka",       # opis przypadku
    "czasowe",        # „W którym tygodniu…" / „Do 7. roku życia…"
]
MAX_OPENING_SHARE = 0.45


def largest_remainder(total: int, shares: dict[str, float]) -> dict[str, int]:
    """Rozdziela `total` wg udziałów bez gubienia sztuk na zaokrągleniach."""
    raw = {key: total * share for key, share in shares.items()}
    counts = {key: int(value) for key, value in raw.items()}
    remaining = total - sum(counts.values())
    order = sorted(raw, key=lambda k: raw[k] - counts[k], reverse=True)
    for key in order[:remaining]:
        counts[key] += 1
    return counts


def sample_keys(rng: random.Random, n: int) -> list[str]:
    """Zbalansowane klucze, maksymalnie dwa te same pod rząd."""
    base = largest_remainder(n, {letter: 0.2 for letter in LETTERS})
    pool = [letter for letter, count in base.items() for _ in range(count)]
    for _ in range(400):
        rng.shuffle(pool)
        run = longest = 1
        for previous, current in zip(pool, pool[1:]):
            run = run + 1 if current == previous else 1
            longest = max(longest, run)
        if longest <= 2:
            return pool
    # awaryjnie: przeplot deterministyczny
    buckets = {letter: base[letter] for letter in LETTERS}
    result: list[str] = []
    while len(result) < n:
        for letter in LETTERS:
            if buckets[letter] and (len(result) < 2 or result[-1] != letter or result[-2] != letter):
                result.append(letter)
                buckets[letter] -= 1
    return result[:n]


def assign_openings(rng: random.Random, items: list[dict]) -> None:
    """Rodziny otwarć: ≥4 różne, żadna powyżej 45%."""
    n = len(items)
    cap = max(1, int(n * MAX_OPENING_SHARE))
    used: Counter[str] = Counter()

    for item in items:
        if item["typ"] == "T-ZEST":
            item["otwarcie"] = "ocen"          # kontrakt formalny T-ZEST
            used["ocen"] += 1
        elif item["winietka"]:
            item["otwarcie"] = "winietka"
            used["winietka"] += 1

    free = [i for i in items if "otwarcie" not in i]
    for item in free:
        allowed = [
            o for o in OPENINGS
            if o not in ("ocen", "winietka") and used[o] < cap
        ]
        if item["typ"] == "T-OCEN":
            allowed = [o for o in allowed if o in ("wskaz", "ktory", "rzeczownikowe")] or allowed
        choice = rng.choice(allowed) if allowed else rng.choice(OPENINGS)
        item["otwarcie"] = choice
        used[choice] += 1

    if len({i["otwarcie"] for i in items}) < 4 and n >= 10:
        spare = [o for o in OPENINGS if o not in {i["otwarcie"] for i in items}]
        for item, opening in zip(rng.sample(free, min(len(spare), len(free))), spare):
            item["otwarcie"] = opening


def build_plan(n: int, seed: str) -> dict:
    rng = random.Random(int(hashlib.sha256(seed.encode()).hexdigest()[:16], 16))

    type_counts = largest_remainder(n, TYPE_SHARES)
    types = [t for t, count in type_counts.items() for _ in range(count)]
    rng.shuffle(types)

    keys = sample_keys(rng, n)

    negatives = set(rng.sample(
        [i for i, t in enumerate(types) if t != "T-ZEST"],
        min(max(1, round(n * NEGATIVE_SHARE)), sum(1 for t in types if t != "T-ZEST")),
    ))
    vignette_pool = [i for i, t in enumerate(types) if t == "T-UZUP" and i not in negatives]
    vignettes = set(rng.sample(
        vignette_pool, min(max(1, round(n * VIGNETTE_SHARE)), len(vignette_pool))
    ))
    # Długa pułapka nie ma sensu w T-ZEST — tam opcje to kombinacje numerów
    # o wymuszonej równej kardynalności.
    trap_pool = [i for i, t in enumerate(types) if t != "T-ZEST"]
    long_traps = set(rng.sample(
        trap_pool, min(max(1, round(n * LONG_TRAP_SHARE)), len(trap_pool))
    ))

    items = []
    for index in range(n):
        typ = types[index]
        vignette = index in vignettes
        family = VIGNETTE_FAMILY if vignette else rng.choice(FAMILIES[typ])
        items.append({
            "nr": index + 1,
            "typ": typ,
            "klucz": keys[index],
            "negatywne": index in negatives,
            "winietka": vignette,
            "rodzina": family,
            "dluga_pulapka": index in long_traps,
        })

    assign_openings(rng, items)

    return {
        "seed": seed,
        "liczba_pytan": n,
        "rozklad_typow": dict(Counter(i["typ"] for i in items)),
        "rozklad_kluczy": dict(sorted(Counter(i["klucz"] for i in items).items())),
        "rozklad_otwarc": dict(Counter(i["otwarcie"] for i in items)),
        "pytania": items,
    }


def render(plan: dict) -> str:
    lines = [
        f"PLAN BATCHA · seed={plan['seed']} · {plan['liczba_pytan']} pytań",
        "Typy:    " + "  ".join(f"{k}={v}" for k, v in sorted(plan["rozklad_typow"].items())),
        "Klucze:  " + "  ".join(f"{k}={v}" for k, v in plan["rozklad_kluczy"].items()),
        "Otwarcia:" + "  ".join(f" {k}={v}" for k, v in sorted(plan["rozklad_otwarc"].items())),
        "",
        f"{'nr':>3}  {'typ':<7} {'klucz':<5} {'otwarcie':<14} {'rodzina':<24} flagi",
        "─" * 84,
    ]
    for item in plan["pytania"]:
        flags = []
        if item["negatywne"]:
            flags.append("negatywne")
        if item["winietka"]:
            flags.append("winietka")
        if item["dluga_pulapka"]:
            flags.append("długa-pułapka")
        lines.append(
            f"{item['nr']:>3}  {item['typ']:<7} {item['klucz']:<5} "
            f"{item['otwarcie']:<14} {item['rodzina']:<24} {', '.join(flags)}"
        )
    lines += [
        "",
        "Plan jest wiążący. Jeśli materiał nie unosi przydzielonej formy dla danego",
        "konstruktu — zamień formę i odnotuj zamianę w nagłówku pliku wyjściowego.",
        "Nie zmieniaj przydzielonego klucza: to on chroni rozkład odpowiedzi.",
    ]
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Losuje plan batcha przed pisaniem pytań.")
    parser.add_argument("liczba", type=int)
    parser.add_argument("--seed", default="default")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    if args.liczba < 1:
        print("Liczba pytań musi być dodatnia.")
        return 2

    plan = build_plan(args.liczba, args.seed)
    print(json.dumps(plan, ensure_ascii=False, indent=2) if args.json else render(plan))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
