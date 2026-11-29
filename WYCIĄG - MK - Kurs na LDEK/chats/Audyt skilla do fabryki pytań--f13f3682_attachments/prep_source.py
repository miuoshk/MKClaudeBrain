#!/usr/bin/env python3
"""Przygotowuje materiał źródłowy i sprawdza, czy nadaje się do weryfikacji cytatów.

Bramka `verify_source.py` działa tylko wtedy, gdy plik tekstowy jest WIERNY —
zawiera dosłowne zdania z podręcznika, a nie streszczenie. Dwa typowe sposoby
zepsucia materiału:

1. Zepsuta ekstrakcja z PDF-a. Część podręczników ma niestandardowe mapowanie
   fontów i `pdftotext` zwraca znaki sterujące zamiast liter. Wygląda to jak
   plik tekstowy, ale nie da się w nim niczego znaleźć.
2. Streszczenie zamiast transkrypcji. Model poproszony o „przerobienie PDF-a na
   tekst" chętnie skraca, parafrazuje i gubi liczby. Wtedy weryfikacja cytatów
   odrzuca zdania prawdziwe, bo w materiale ich już nie ma w tej postaci.

Skrypt wykrywa oba przypadki i mówi wprost, czy plik nadaje się do użycia.

Użycie:
    python3 prep_source.py rozdzial.pdf --output rozdzial.txt
    python3 prep_source.py rozdzial.txt            # sama kontrola jakości
"""

from __future__ import annotations

import argparse
import re
import shutil
import subprocess
import sys
import unicodedata
from pathlib import Path

POLISH = set("ąćęłńóśźżĄĆĘŁŃÓŚŹŻ")
MIN_PRINTABLE = 0.95
MIN_POLISH_RATIO = 0.005
MIN_WORDS = 300


def extract_pdf(source: Path, target: Path) -> bool:
    if not shutil.which("pdftotext"):
        print("Brak narzędzia pdftotext (pakiet poppler-utils).", file=sys.stderr)
        return False
    result = subprocess.run(["pdftotext", "-layout", str(source), str(target)],
                            capture_output=True)
    return result.returncode == 0 and target.is_file()


def assess(text: str) -> dict:
    total = len(text)
    if not total:
        return {"pusty": True}
    control = sum(1 for c in text if unicodedata.category(c) == "Cc" and c not in "\n\r\t")
    printable = 1 - control / total
    letters = sum(1 for c in text if c.isalpha())
    polish = sum(1 for c in text if c in POLISH)
    words = text.split()
    long_words = [w for w in words if len(w) > 3]
    return {
        "pusty": False,
        "znaków": total,
        "słów": len(words),
        "drukowalne": printable,
        "polskie_znaki": polish / max(letters, 1),
        "średnia_długość_słowa": sum(len(w) for w in long_words) / max(len(long_words), 1),
        "strony": len(re.findall(r"\[s\.\s*\d+\]", text)),
    }


def report(stats: dict, path: Path) -> int:
    print(f"MATERIAŁ: {path.name}")
    if stats.get("pusty"):
        print("  Plik jest pusty. Nie nadaje się do weryfikacji cytatów.")
        return 1

    print(f"  znaków: {stats['znaków']}   słów: {stats['słów']}")
    print(f"  znaki drukowalne: {stats['drukowalne']:.1%}")
    print(f"  udział polskich znaków: {stats['polskie_znaki']:.2%}")
    print(f"  znaczniki stron [s.NNN]: {stats['strony']}")
    print()

    problems = []
    if stats["drukowalne"] < MIN_PRINTABLE:
        problems.append(
            "Plik zawiera znaki sterujące zamiast liter — ekstrakcja z PDF-a nie "
            "powiodła się (zepsute mapowanie fontów). Potrzebny OCR albo ręczne "
            "przepisanie tekstu."
        )
    if stats["polskie_znaki"] < MIN_POLISH_RATIO:
        problems.append(
            "Prawie brak polskich znaków diakrytycznych — tekst mógł zostać "
            "zapisany w złym kodowaniu albo pozbawiony ogonków. Weryfikacja "
            "cytatów będzie zawodna."
        )
    if stats["słów"] < MIN_WORDS:
        problems.append(
            f"Tylko {stats['słów']} słów. To za mało na rozdział — plik jest "
            f"prawdopodobnie streszczeniem, nie transkrypcją. Weryfikacja cytatów "
            f"będzie odrzucać zdania prawdziwe."
        )
    if stats["strony"] == 0:
        problems.append(
            "Brak znaczników stron w formacie [s.NNN]. Weryfikacja potwierdzi "
            "istnienie cytatu, ale nie sprawdzi, czy podana strona się zgadza. "
            "Dopisz znaczniki na początku akapitów z każdej strony."
        )

    if not problems:
        print("Materiał nadaje się do weryfikacji cytatów.")
        return 0
    for index, text in enumerate(problems, 1):
        print(f"  [{index}] {text}")
    print()
    print("Bez wiernego materiału bramka verify_source nie chroni przed zmyślonym")
    print("cytatem — a to jedyna automatyczna ochrona, jaką ma fabryka.")
    return 1


def main() -> int:
    parser = argparse.ArgumentParser(description="Przygotowanie i kontrola materiału źródłowego.")
    parser.add_argument("plik", type=Path)
    parser.add_argument("--output", type=Path, help="dokąd zapisać tekst z PDF-a")
    args = parser.parse_args()

    if not args.plik.is_file():
        print(f"Nie znaleziono pliku: {args.plik}", file=sys.stderr)
        return 2

    target = args.plik
    if args.plik.suffix.lower() == ".pdf":
        target = args.output or args.plik.with_suffix(".txt")
        print(f"Ekstrakcja: {args.plik.name} → {target.name}")
        if not extract_pdf(args.plik, target):
            print("Ekstrakcja nie powiodła się.", file=sys.stderr)
            return 1
        print()

    text = target.read_text(encoding="utf-8", errors="replace")
    return report(assess(text), target)


if __name__ == "__main__":
    raise SystemExit(main())
