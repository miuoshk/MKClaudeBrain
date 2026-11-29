#!/usr/bin/env python3
"""Mierzy, jaka część materiału źródłowego została pokryta pytaniami.

Po co: przy dłuższym materiale autor nieświadomie koncentruje się na
fragmentach, które są dla niego ciekawsze albo łatwiejsze do przerobienia na
pytanie, a całe podrozdziały zostają nietknięte. Nikt tego nie zauważa, bo
batch wygląda na kompletny — ma właściwą liczbę pytań i przechodzi wszystkie
bramki. Dopiero zestawienie lokalizatorów ze strukturą źródła pokazuje dziury.

Skrypt liczy dwie rzeczy:
  - ile pytań przypada na każdy podrozdział (z wierszy `dowód:`),
  - które akapity źródła nie mają żadnego pytania w pobliżu.

Użycie:
    python3 coverage.py batch.txt --source material.txt
    python3 coverage.py batch.txt --source material.txt --min 2
"""

from __future__ import annotations

import argparse
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path

MIN_PER_SECTION = 1


def normalize(text: str) -> str:
    decomposed = unicodedata.normalize("NFD", text.lower())
    text = "".join(c for c in decomposed if unicodedata.category(c) != "Mn")
    return " ".join(re.sub(r"[^\w\s]", " ", text).split())


def source_sections(raw: str) -> dict[str, tuple[str, int]]:
    """Zwraca {lokalizator: (tytuł, liczba słów)} w kolejności występowania."""
    sections: dict[str, tuple[str, int]] = {}
    current, title, words = None, "", 0
    for line in raw.splitlines():
        page = re.match(r"\s*\[s\.\s*(\d+)\]", line)
        # Kropka po numerze jest OBOWIĄZKOWA — musi być identyczna z verify_source.py,
        # inaczej wiersze tabel ("1 | Palce | ...") łapią się jako nagłówki sekcji
        # i rozsypują mapę pokrycia (wykryte na materiale z tabelą klas ruchów, ZAC-02).
        head = re.match(r"\s*(\d+(?:\.\d+){0,3})\.\s+(\S.*)$", line)
        marker = None
        if page:
            marker, heading = page.group(1), ""
        elif head and len(head.group(2).split()) <= 16:
            marker, heading = head.group(1), head.group(2).strip()
        if marker:
            if current:
                sections[current] = (title, words)
            current, title, words = marker, heading, 0
        elif current:
            words += len(line.split())
    if current:
        sections[current] = (title, words)
    return sections


def batch_locators(raw: str) -> Counter:
    found = Counter()
    for block in re.split(r"^---\s*$", raw, flags=re.MULTILINE):
        hit = re.search(r"^dowód:\s*\[(?:s\.\s*)?([\d.]+)\]", block, re.MULTILINE)
        if hit:
            found[hit.group(1)] += 1
    return found


def main() -> int:
    parser = argparse.ArgumentParser(description="Pokrycie materiału pytaniami.")
    parser.add_argument("plik", type=Path)
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--min", type=int, default=MIN_PER_SECTION,
                        help="ile pytań na podrozdział uznać za wystarczające")
    args = parser.parse_args()

    for path in (args.plik, args.source):
        if not path.is_file():
            print(f"Nie znaleziono pliku: {path}", file=sys.stderr)
            return 2

    sections = source_sections(args.source.read_text(encoding="utf-8"))
    counts = batch_locators(args.plik.read_text(encoding="utf-8"))
    if not sections:
        print("Materiał nie ma rozpoznawalnych lokalizatorów — pokrycia nie da się zmierzyć.")
        return 1

    total_words = sum(w for _, w in sections.values()) or 1
    print(f"POKRYCIE: {args.plik.name} wobec {args.source.name}")
    print(f"Pytań: {sum(counts.values())}   podrozdziałów: {len(sections)}\n")

    gaps = []
    for marker, (title, words) in sections.items():
        n = counts.get(marker, 0)
        share = words / total_words
        expected = max(args.min, round(sum(counts.values()) * share))
        bar = "█" * min(n, 12) if n else "—"
        flag = ""
        if n < args.min:
            flag = "  ← brak pytań"
            gaps.append((marker, title, words, n, expected))
        elif n < expected * 0.5:
            flag = f"  ← rzadko jak na {words} słów (oczekiwane ~{expected})"
            gaps.append((marker, title, words, n, expected))
        print(f"  {marker:<8} {title[:40]:<42} {bar:<13} {n:>2}{flag}")

    covered = sum(1 for m in sections if counts.get(m, 0) >= args.min)
    print(f"\nPodrozdziały z pytaniami: {covered}/{len(sections)} "
          f"({covered / len(sections):.0%})")

    if not gaps:
        print("Materiał pokryty równomiernie.")
        return 0

    print(f"\n── LUKI ({len(gaps)}) " + "─" * 50)
    missing_words = sum(w for _, _, w, _, _ in gaps)
    for marker, title, words, n, expected in sorted(gaps, key=lambda g: -g[2]):
        print(f"  [{marker}] {title or '(bez tytułu)'} — {words} słów, {n} pytań "
              f"(oczekiwane ~{expected})")
    print(f"\nNiepokryte lub niedoreprezentowane: {missing_words} słów "
          f"({missing_words / total_words:.0%} materiału).")
    print("Rozważ dobicie batcha albo świadomą decyzję o pominięciu tych fragmentów.")
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
