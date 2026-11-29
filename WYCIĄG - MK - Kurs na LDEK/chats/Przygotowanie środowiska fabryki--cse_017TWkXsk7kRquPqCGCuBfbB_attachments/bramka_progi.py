#!/usr/bin/env python3
"""Bramka progów liczbowych — wykrywa dystraktory logicznie zawierające się
w kluczu (albo odwrotnie), czyli sytuacje z dwiema poprawnymi odpowiedziami.

To jedyna z czterech najczęstszych wpadek fabryki, której audit_batch.py
nie wykrywa (patrz CLAUDE.md, „Reguły konstrukcyjne").

Mechanizm: każda opcja jest tłumaczona na przedział liczbowy z jednostką.
  „poniżej 90°"     → (-inf, 90)  °
  „co najmniej 3 mm"→ [3, inf)    mm
  „30–60 s"         → [30, 60]    s
Potem sprawdzane jest zawieranie się przedziałów klucza i dystraktorów.

  klucz ⊆ dystraktor  → klucz prawdziwy WYMUSZA prawdziwość dystraktora
                        = zawsze dwie poprawne odpowiedzi
  dystraktor ⊆ klucz  → dwie poprawne, jeśli rzeczywista wartość mieści się
                        w węższym przedziale

Ponieważ bramka jest ślepa na orzeczenie zdania („wiąże poniżej 30 s" vs
„twardnieje poniżej 30 s" to różne wielkości), stopień pewności zależy od
podobieństwa reszty tekstu po usunięciu liczb i operatorów.

Użycie:
    python3 narzedzia/bramka_progi.py plik.txt
    python3 narzedzia/bramka_progi.py --self-test
"""
from __future__ import annotations

import argparse
import math
import os
import re
import sys

_CANDIDATES = [
    os.environ.get("LDEK_EKSPORT_SCRIPTS", ""),
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "bin"),
    "/root/.claude/skills/synced/ldek-eksport/scripts",
    os.path.expanduser("~/.claude/skills/synced/ldek-eksport/scripts"),
]
for _p in _CANDIDATES:
    if _p and os.path.isfile(os.path.join(_p, "batch_parser.py")):
        sys.path.insert(0, os.path.abspath(_p))
        break
else:
    sys.exit("Nie znalazłem batch_parser.py — ustaw LDEK_EKSPORT_SCRIPTS.")

from batch_parser import parse_txt  # noqa: E402

INF = math.inf

# ── jednostki ────────────────────────────────────────────────────────────────
# kanon → (rodzina, mnożnik do jednostki bazowej rodziny)
UNITS: dict[str, tuple[str, float]] = {
    "°": ("kąt", 1.0), "stopni": ("kąt", 1.0), "stopnia": ("kąt", 1.0),
    "°c": ("temp", 1.0), "℃": ("temp", 1.0),
    "%": ("proc", 1.0), "procent": ("proc", 1.0),
    "nm": ("dł", 1e-6), "µm": ("dł", 1e-3), "μm": ("dł", 1e-3),
    "um": ("dł", 1e-3), "mm": ("dł", 1.0), "cm": ("dł", 10.0),
    "m": ("dł", 1000.0),
    "s": ("czas", 1.0), "sek": ("czas", 1.0), "sekund": ("czas", 1.0),
    "sekundy": ("czas", 1.0), "sekundach": ("czas", 1.0),
    "min": ("czas", 60.0), "minut": ("czas", 60.0), "minuty": ("czas", 60.0),
    "minutach": ("czas", 60.0),
    "h": ("czas", 3600.0), "godz": ("czas", 3600.0), "godzin": ("czas", 3600.0),
    "godziny": ("czas", 3600.0),
    "doby": ("czas", 86400.0), "dni": ("czas", 86400.0), "dób": ("czas", 86400.0),
    "tygodni": ("czas", 604800.0), "tygodnie": ("czas", 604800.0),
    "mpa": ("ciśn", 1.0), "gpa": ("ciśn", 1000.0), "mmhg": ("mmhg", 1.0),
    "n": ("siła", 1.0), "kn": ("siła", 1000.0),
    "g": ("masa", 1.0), "mg": ("masa", 1e-3), "kg": ("masa", 1000.0),
    "ml": ("obj", 1.0), "l": ("obj", 1000.0),
    "hz": ("częst", 1.0), "khz": ("częst", 1000.0),
    "ph": ("ph", 1.0),
}
UNIT_RE = "|".join(sorted((re.escape(u) for u in UNITS), key=len, reverse=True))

NUM = r"\d+(?:[.,]\d+)?"

# ── operatory ────────────────────────────────────────────────────────────────
LT = r"poniżej|mniej\s+niż|mniejsz\w+\s+niż|krócej\s+niż|krótsz\w+\s+niż|przed\s+upływem|szybciej\s+niż|<"
LE = r"nie\s+więcej\s+niż|nie\s+dłużej\s+niż|nie\s+przekracza\w*|co\s+najwyżej|najwyżej|maksymalnie|maks\.?|≤|<="
GT = r"powyżej|ponad|więcej\s+niż|większ\w+\s+niż|dłużej\s+niż|przekracza\w*|wolniej\s+niż|>"
GE = r"co\s+najmniej|nie\s+mniej\s+niż|nie\s+krócej\s+niż|przynajmniej|minimum|min\.|≥|>="

RANGE_PATTERNS = [
    rf"od\s+({NUM})\s*(?:{UNIT_RE})?\s*do\s+({NUM})\s*({UNIT_RE})?",
    rf"między\s+({NUM})\s*(?:{UNIT_RE})?\s*a\s+({NUM})\s*({UNIT_RE})?",
    rf"({NUM})\s*[–—-]\s*({NUM})\s*({UNIT_RE})?",
]

OPEN_PATTERNS = [
    (rf"(?:{GE})\s*({NUM})\s*({UNIT_RE})?", "ge"),
    (rf"(?:{LE})\s*({NUM})\s*({UNIT_RE})?", "le"),
    (rf"(?:{LT})\s*({NUM})\s*({UNIT_RE})?", "lt"),
    (rf"(?:{GT})\s*({NUM})\s*({UNIT_RE})?", "gt"),
]

STOPWORDS = {
    "i", "w", "z", "na", "do", "od", "o", "a", "po", "przy", "dla", "nie",
    "jest", "są", "być", "to", "się", "oraz", "lub", "albo", "niż", "że",
    "co", "tylko", "ok", "około", "wynosi", "wynoszą", "ma", "mają",
}


def _f(s: str) -> float:
    return float(s.replace(",", "."))


def _unit(raw: str | None) -> tuple[str | None, float]:
    if not raw:
        return None, 1.0
    fam, mult = UNITS.get(raw.strip().lower(), (None, 1.0))
    return fam, mult


def extract_intervals(text: str, with_facts: bool = False):
    """Zwraca listę (lo, hi, rodzina_jednostki) — przedziały domknięte umownie.

    with_facts=True dokłada liczbę „faktów liczbowych" w opcji: przedziały plus
    liczby stojące poza nimi. Opcja z więcej niż jednym faktem (np. para
    parametrów „80 MPa; 30–40 N") nie nadaje się do wnioskowania o zawieraniu,
    bo nie wiadomo, który fakt jest różnicujący.
    """
    t = " " + text.lower() + " "
    out = []
    consumed = []

    for pat in RANGE_PATTERNS:
        for m in re.finditer(pat, t):
            lo, hi = _f(m.group(1)), _f(m.group(2))
            fam, mult = _unit(m.group(3))
            if lo > hi:
                lo, hi = hi, lo
            out.append((lo * mult, hi * mult, fam))
            consumed.append((m.start(), m.end()))

    def overlaps(a, b):
        return any(not (b <= s or a >= e) for s, e in consumed)

    for pat, kind in OPEN_PATTERNS:
        for m in re.finditer(pat, t):
            if overlaps(m.start(), m.end()):
                continue
            v = _f(m.group(1))
            fam, mult = _unit(m.group(2))
            v *= mult
            if kind in ("lt", "le"):
                out.append((-INF, v, fam))
            else:
                out.append((v, INF, fam))
            consumed.append((m.start(), m.end()))

    if not with_facts:
        return out

    loose = 0
    for m in re.finditer(NUM, t):
        if not overlaps(m.start(), m.end()):
            loose += 1
    return out, len(out) + loose


def residual(text: str) -> set[str]:
    """Tekst opcji po usunięciu liczb, jednostek i operatorów — do oceny,
    czy dwie opcje mówią o tej samej wielkości."""
    t = text.lower()
    for pat in (LT, LE, GT, GE):
        t = re.sub(pat, " ", t)
    t = re.sub(rf"\b{NUM}\b", " ", t)
    t = re.sub(rf"\b(?:{UNIT_RE})\b", " ", t)
    t = re.sub(r"[^\wąćęłńóśźż\s]", " ", t)
    return {w for w in t.split() if len(w) > 2 and w not in STOPWORDS}


def same_quantity(a: str, b: str) -> bool:
    ra, rb = residual(a), residual(b)
    if not ra and not rb:
        return True          # gołe progi — wielkość ustala trzon
    if not ra or not rb:
        return False
    return len(ra & rb) / len(ra | rb) >= 0.5


def contains(outer: tuple, inner: tuple) -> bool:
    """Czy przedział `inner` zawiera się w `outer` (właściwie lub równo)."""
    lo_o, hi_o, fam_o = outer
    lo_i, hi_i, fam_i = inner
    if fam_o != fam_i:
        return False
    return lo_o <= lo_i and hi_i <= hi_o


def fmt(iv: tuple) -> str:
    lo, hi, fam = iv
    u = f" [{fam}]" if fam else ""
    if lo == -INF:
        return f"(−∞, {hi:g}){u}"
    if hi == INF:
        return f"[{lo:g}, +∞){u}"
    return f"[{lo:g}, {hi:g}]{u}"


def check_item(item: dict) -> list[tuple[str, str]]:
    """Zwraca listę (poziom, komunikat)."""
    key = item.get("key")
    opts = item.get("options", {})
    if not key or key not in opts:
        return []

    key_ivs, key_facts = extract_intervals(opts[key], with_facts=True)
    if not key_ivs:
        return []

    found = []
    for letter, text in sorted(opts.items()):
        if letter == key:
            continue
        d_ivs, d_facts = extract_intervals(text, with_facts=True)
        if not d_ivs:
            continue
        if not same_quantity(opts[key], text):
            continue

        # opcja wieloparametrowa („80 MPa; 30–40 N") — wspólna wartość na jednej
        # osi nie znaczy, że są dwie poprawne odpowiedzi; różnicuje inna oś
        multi = key_facts > 1 or d_facts > 1

        for ki in key_ivs:
            for di in d_ivs:
                if ki[2] != di[2]:
                    continue
                equal = ki[0] == di[0] and ki[1] == di[1]
                if equal and multi:
                    continue
                if contains(di, ki) and not (equal and contains(ki, di) and multi):
                    found.append((
                        "OSTRZEŻENIE" if multi else "BŁĄD",
                        f"klucz {key.upper()} {fmt(ki)} zawiera się w dystraktorze "
                        f"{letter.upper()} {fmt(di)} — klucz prawdziwy wymusza "
                        f"prawdziwość {letter.upper()}, dwie poprawne odpowiedzi"
                        + (" (opcja wieloparametrowa — sprawdź, czy różnicuje inna oś)"
                           if multi else ""),
                    ))
                elif contains(ki, di):
                    found.append((
                        "OSTRZEŻENIE",
                        f"dystraktor {letter.upper()} {fmt(di)} zawiera się w kluczu "
                        f"{key.upper()} {fmt(ki)} — dwie poprawne, jeśli rzeczywista "
                        f"wartość mieści się w węższym przedziale",
                    ))
    return found


def run(path: str) -> int:
    raw = open(path, encoding="utf-8").read()
    items, errors = parse_txt(raw)
    if errors:
        print("BŁĘDY PARSOWANIA:", "; ".join(errors[:5]))

    hard = warn = 0
    print(f"BRAMKA PROGÓW: {os.path.basename(path)} — {len(items)} pytań\n")
    for item in items:
        msgs = check_item(item)
        if not msgs:
            continue
        print(f"  {item.get('id', '?')}")
        for level, msg in msgs:
            print(f"    [{level}] {msg}")
            if level == "BŁĄD":
                hard += 1
            else:
                warn += 1
        print()

    if hard:
        print(f"Błędy twarde: {hard}   Ostrzeżenia: {warn}")
        return 1
    print(f"Brak błędów twardych. Ostrzeżenia: {warn}")
    return 0


# ── testy ────────────────────────────────────────────────────────────────────
POSITIVE = [
    # (klucz, dystraktor, oczekiwany poziom)
    ("poniżej 45°", "poniżej 90°", "BŁĄD"),
    ("poniżej 90°", "poniżej 45°", "OSTRZEŻENIE"),
    ("powyżej 100 MPa", "powyżej 50 MPa", "BŁĄD"),
    ("co najmniej 3 mm", "co najmniej 1 mm", "BŁĄD"),
    ("30–60 s", "10–120 s", "BŁĄD"),
    ("poniżej 60 s", "poniżej 2 min", "BŁĄD"),
    ("nie więcej niż 2 mm", "nie więcej niż 1 cm", "BŁĄD"),
]

NEGATIVE = [
    # (klucz, dystraktor) — NIE wolno zapalić
    ("poniżej 90 °", "poniżej 90 s"),              # różne rodziny jednostek
    ("37–40 °C", "20–25 °C"),                      # rozłączne zakresy
    ("poniżej 45°", "powyżej 45°"),                # przeciwne strony progu
    ("poniżej 45°", "dokładnie 45°"),              # wartość równa progowi
    ("wiąże poniżej 30 s", "twardnieje całkowicie poniżej 300 s"),  # inne orzeczenie
    ("kąt zbieżności poniżej 6°", "grubość warstwy poniżej 60 mm"),  # inna wielkość
    ("zawiera tlenek cynku", "zawiera tlenek wapnia"),  # brak liczb
    ("30–60 s", "90–120 s"),                       # rozłączne
    ("co najmniej 3 mm", "poniżej 3 mm"),          # dopełnienie, nie zawieranie
    # regresja z ZAC04B2-007: para parametrów, wspólna wartość na jednej osi,
    # różnicuje druga — nie wolno tego czytać jako dwóch poprawnych odpowiedzi
    ("minimalna wytrzymałość na ściskanie wg ADA: 80 MPa; siła kondensacji: 30–40 N",
     "minimalna wytrzymałość na ściskanie wg ADA: 10–14 MPa; siła kondensacji: 30–40 N"),
]


def self_test() -> int:
    fails = []
    for key, dist, expected in POSITIVE:
        item = {"key": "a", "options": {"a": key, "b": dist, "c": "x", "d": "y", "e": "z"}}
        msgs = check_item(item)
        levels = {lv for lv, _ in msgs}
        if expected not in levels:
            fails.append(f"POZYTYW nie zapalił [{expected}]: klucz „{key}” vs „{dist}” → {levels or 'nic'}")

    for key, dist in NEGATIVE:
        item = {"key": "a", "options": {"a": key, "b": dist, "c": "x", "d": "y", "e": "z"}}
        msgs = check_item(item)
        if msgs:
            fails.append(f"NEGATYW zapalił: klucz „{key}” vs „{dist}” → {[m for _, m in msgs]}")

    print(f"TEST: {len(POSITIVE)} pozytywnych, {len(NEGATIVE)} negatywnych")
    if fails:
        print(f"\nNIEPOWODZENIA ({len(fails)}):")
        for f in fails:
            print("  ✗", f)
        return 1
    print("\nWszystkie przeszły — bramka łapie progi i nie zapala się na żargonie.")
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Bramka progów liczbowych.")
    ap.add_argument("plik", nargs="?")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not a.plik:
        ap.error("podaj plik albo --self-test")
    sys.exit(run(a.plik))
