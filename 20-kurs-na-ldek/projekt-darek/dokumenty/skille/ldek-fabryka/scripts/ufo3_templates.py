"""Szablony tekstów UFO 3.0 dla zestawów stwierdzeń.

Jedno źródło z `features/shared/lib/ufo/copy.ts` — przy każdej zmianie popraw oba
pliki i odpal `python3 ufo3_templates.py --selftest` oraz test TS `copy.spec.ts`
(te same przypadki, ten sam oczekiwany tekst).
"""
from __future__ import annotations

import sys

SET_INCLUDED_FALSE = "Uznane za prawdziwe: {items} — to fałsz."
SET_MISSING_TRUE = "Pominięte: {items} — to prawda."
OPT_CONTAINS_FALSE = "Zawiera fałsz: {items}."
OPT_MISSES_TRUE = "Pomija: {items}."
ITEM = "{n}) {label}"


def join_items(items: list[str]) -> str:
    """Pozycje rozdzielone średnikiem — etykiety same mogą zawierać przecinki i „i”.

    ['1) a'] -> '1) a'; ['1) a', '3) b, c i d'] -> '1) a; 3) b, c i d'
    """
    return "; ".join(items)


def set_diff(selected: list[str], truth: list[str]) -> tuple[list[str], list[str]]:
    """Zwraca (fałszywe uznane za prawdziwe, prawdziwe pominięte) w kolejności podanej."""
    sel, tru = set(selected), set(truth)
    included_false = [s for s in selected if s not in tru]
    missing_true = [s for s in truth if s not in sel]
    return included_false, missing_true


def _items(ids: list[str], statements: list[dict]) -> str:
    by_id = {s["id"]: s for s in statements}
    ordered = sorted(ids, key=lambda i: by_id[i]["number"])
    return join_items([ITEM.format(n=by_id[i]["number"], label=by_id[i]["label"]) for i in ordered])


def your_choice_lines(selected: list[str], statements: list[dict]) -> list[str]:
    """Linie boxu „Twój wybór” — najpierw błąd przekonania, potem luka."""
    truth = [s["id"] for s in statements if s["isTrue"]]
    inc, miss = set_diff(selected, truth)
    lines = []
    if inc:
        lines.append(SET_INCLUDED_FALSE.format(items=_items(inc, statements)))
    if miss:
        lines.append(SET_MISSING_TRUE.format(items=_items(miss, statements)))
    return lines


def option_summary(selected: list[str], statements: list[dict]) -> str:
    """Skrót do listy „Pozostałe odpowiedzi” i renderu tekstowego."""
    truth = [s["id"] for s in statements if s["isTrue"]]
    inc, miss = set_diff(selected, truth)
    parts = []
    if inc:
        parts.append(OPT_CONTAINS_FALSE.format(items=_items(inc, statements)))
    if miss:
        parts.append(OPT_MISSES_TRUE.format(items=_items(miss, statements)))
    return " ".join(parts)


def _selftest() -> int:
    st = [
        {"id": "s1", "number": 1, "label": "najczęściej po drugim przedtrzonowcu", "isTrue": False},
        {"id": "s2", "number": 2, "label": "krwawienie z nosa", "isTrue": True},
        {"id": "s3", "number": 3, "label": "opór kostny", "isTrue": False},
        {"id": "s4", "number": 4, "label": "podział przyczyn", "isTrue": True},
        {"id": "s5", "number": 5, "label": "Valsalva ujemna", "isTrue": True},
    ]
    cases = [
        (["s2", "s3", "s5"], ["Uznane za prawdziwe: 3) opór kostny — to fałsz.",
                              "Pominięte: 4) podział przyczyn — to prawda."],
         "Zawiera fałsz: 3) opór kostny. Pomija: 4) podział przyczyn."),
        (["s3"], ["Uznane za prawdziwe: 3) opór kostny — to fałsz.",
                  "Pominięte: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna — to prawda."],
         "Zawiera fałsz: 3) opór kostny. Pomija: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna."),
        (["s2", "s4"], ["Pominięte: 5) Valsalva ujemna — to prawda."],
         "Pomija: 5) Valsalva ujemna."),
        (["s1"], ["Uznane za prawdziwe: 1) najczęściej po drugim przedtrzonowcu — to fałsz.",
                  "Pominięte: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna — to prawda."],
         "Zawiera fałsz: 1) najczęściej po drugim przedtrzonowcu. "
         "Pomija: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna."),
    ]
    ok = True
    for selected, lines, summary in cases:
        got_lines, got_summary = your_choice_lines(selected, st), option_summary(selected, st)
        if got_lines != lines or got_summary != summary:
            ok = False
            print("FAIL", selected, got_lines, got_summary, sep="\n  ")
    print("selftest OK" if ok else "selftest FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(_selftest())
    print(__doc__)
