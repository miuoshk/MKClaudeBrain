#!/usr/bin/env python3
"""Sprawdza, czy cytaty z bloku PROJEKT faktycznie występują w materiale.

To jest główna bramka antyhalucynacyjna. Model generujący pytania potrafi
napisać cytat, który brzmi jak zdanie z podręcznika, ma numer strony i
poprawną terminologię — a nie istnieje. Bez tego sprawdzenia nikt tego nie
wychwyci, bo weryfikacja ręczna 30 cytatów przy każdym batchu nie zdarza się
w praktyce.

Metoda: normalizacja obu tekstów (małe litery, bez interpunkcji, bez ogonków),
potem dopasowanie n-gramów. Cytat uznaje się za potwierdzony, gdy wystarczająco
duży odsetek jego 4-gramów występuje w źródle — to odporne na drobne różnice
w odmianie i na łamanie wierszy w PDF-ie, a nadal wyłapuje zmyślone zdania.

Sprawdza też zgodność podanej strony z miejscem, w którym cytat naprawdę leży.

Użycie:
    python3 verify_source.py batch.txt --source rozdzial10.txt
    python3 verify_source.py batch.txt --source src/ --threshold 0.8
"""

from __future__ import annotations

import argparse
import re
import sys
import unicodedata
from pathlib import Path

NGRAM = 4
DEFAULT_THRESHOLD = 0.75


def normalize(text: str) -> str:
    text = unicodedata.normalize("NFD", text.lower())
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    text = text.replace("\u2013", "-").replace("\u2014", "-")
    text = re.sub(r"[^\w\s-]", " ", text)
    return " ".join(text.split())


def ngrams(text: str, size: int = NGRAM) -> set[tuple[str, ...]]:
    words = normalize(text).split()
    if len(words) < size:
        # Krótszy fragment (np. "Ekstruzja: 30-75 g") nie może dopasować się
        # do 4-gramów zbudowanych z pełnego źródła — potrzebuje mniejszego
        # okna. Skracamy okno do długości samego cytatu, nigdy poniżej 2,
        # żeby pojedyncze słowo nie dawało fałszywych trafień.
        window = max(2, len(words))
        if len(words) < window:
            return {tuple(words)} if words else set()
        return {tuple(words[i:i + window]) for i in range(len(words) - window + 1)}
    return {tuple(words[i:i + size]) for i in range(len(words) - size + 1)}


def load_source(path: Path) -> tuple[str, dict[str, str]]:
    """Zwraca (cały tekst, mapa strona -> tekst tej strony)."""
    if path.is_dir():
        raw = "\n".join(p.read_text(encoding="utf-8", errors="replace")
                        for p in sorted(path.glob("*.txt")))
    else:
        raw = path.read_text(encoding="utf-8", errors="replace")

    # Lokalizatorem może być numer strony [s.325] albo numer podrozdziału,
    # jeśli materiał to czysty tekst z zachowaną numeracją (2.2.1. Rozwój twarzy).
    pages: dict[str, list[str]] = {}
    current = "?"
    for line in raw.splitlines():
        marker = re.match(r"\s*\[s\.\s*(\d+)\]", line)
        if marker:
            current = marker.group(1)
        else:
            # Także nagłówek najwyższego poziomu („6. Diagnostyka wad zgryzu”),
            # ograniczony długością tytułu, by nie łapać zwykłych wyliczeń.
            section = re.match(r"\s*(\d+(?:\.\d+){0,3})\.\s+(\S.*)$", line)
            if section and len(section.group(2).split()) <= 16:
                current = section.group(1)
        pages.setdefault(current, []).append(line)
    return raw, {page: "\n".join(lines) for page, lines in pages.items()}


def extract_citations(batch: str) -> list[tuple[str, str, str]]:
    """Zwraca listę (id pytania, deklarowana strona, treść cytatu)."""
    found = []
    for block in re.split(r"^---\s*$", batch, flags=re.MULTILINE):
        qid = re.search(r"^ID:\s*(\S+)", block, re.MULTILINE)
        if not qid:
            continue
        for line in block.splitlines():
            # Weryfikujemy zarówno wiersz „dowód:”, jak i cytaty uzasadniające
            # fałszywość pozycji w wierszu „fałsz:”. To drugie jest istotniejsze:
            # stwierdzenia prawdziwego nie da się obalić cytatem, więc wymóg
            # cytatu odcina wykręty skuteczniej niż jakakolwiek lista fraz.
            hit = re.match(r"\s*(?:dowód|fałsz):\s*(.+)$", line, re.IGNORECASE)
            if not hit:
                continue
            if line.lower().lstrip().startswith("fałsz:"):
                for chunk in re.split(r"\s*;\s*", hit.group(1)):
                    quoted = re.search(r"\[(?:s\.\s*)?([\d.]+)\]\s*(.+)$", chunk)
                    if quoted:
                        found.append((qid.group(1) + " (fałsz)", quoted.group(1),
                                      quoted.group(2).strip()))
                continue
            payload = hit.group(1).strip()
            page = ""
            page_hit = re.match(r"\[(?:s\.\s*)?(\d+(?:\.\d+)*)\]\s*(.*)$", payload)
            if page_hit:
                page, payload = page_hit.group(1), page_hit.group(2)
            payload = payload.strip().strip('"„”')
            if payload:
                found.append((qid.group(1), page, payload))
    return found


def coverage(quote: str, source_ngrams: set) -> float:
    quote_ngrams = ngrams(quote)
    if not quote_ngrams:
        return 0.0
    return len(quote_ngrams & source_ngrams) / len(quote_ngrams)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Weryfikuje cytaty z bloku PROJEKT wobec materiału źródłowego.")
    parser.add_argument("plik", type=Path)
    parser.add_argument("--source", type=Path, required=True,
                        help="plik .txt z materiałem albo katalog z plikami")
    parser.add_argument("--threshold", type=float, default=DEFAULT_THRESHOLD)
    args = parser.parse_args()

    if not args.plik.is_file():
        print(f"Nie znaleziono batcha: {args.plik}", file=sys.stderr)
        return 2
    if not args.source.exists():
        print(f"Nie znaleziono źródła: {args.source}", file=sys.stderr)
        return 2

    raw, pages = load_source(args.source)
    source_ngrams = ngrams(raw) | ngrams(raw, size=2) | ngrams(raw, size=3)
    citations = extract_citations(args.plik.read_text(encoding="utf-8"))

    if not citations:
        print("Batch nie zawiera linii „dowód:” — nie ma czego weryfikować.")
        print("Dodaj do bloku PROJEKT wiersz: dowód: [s.NNN] cytat ze źródła")
        return 1

    print(f"WERYFIKACJA ŹRÓDŁA: {args.plik.name} wobec {args.source}")
    print(f"Cytatów: {len(citations)}   próg pokrycia: {args.threshold:.0%}\n")

    failures = warnings = 0
    for qid, page, quote in citations:
        score = coverage(quote, source_ngrams)
        short = quote if len(quote) <= 58 else quote[:55] + "..."
        if score < args.threshold:
            failures += 1
            print(f"  [BŁĄD] {qid}: pokrycie {score:.0%} — cytat nie występuje w źródle")
            print(f"         „{short}”")
            continue
        if page and page in pages:
            def page_grams(text):
                # Ta sama mieszanka rozmiarów co przy pokryciu globalnym.
                # Bez tego cytaty krótsze niż 4 słowa (okno 2-3-gramowe) nigdy
                # nie przecinają czystych 4-gramów sekcji i każdy krótki cytat
                # generuje fałszywe ostrzeżenie o złej sekcji.
                return ngrams(text) | ngrams(text, size=2) | ngrams(text, size=3)
            local = coverage(quote, page_grams(pages[page]))
            if local < args.threshold:
                warnings += 1
                real = [p for p in pages if coverage(quote, page_grams(pages[p])) >= args.threshold]
                print(f"  [OSTRZEŻENIE] {qid}: cytat potwierdzony, ale nie w [{page}]"
                      + (f" — faktycznie [{'], ['.join(real)}]" if real else ""))
                continue
        elif page:
            warnings += 1
            print(f"  [OSTRZEŻENIE] {qid}: w źródle nie ma znacznika [s.{page}]")
            continue
        print(f"  [OK] {qid}: pokrycie {score:.0%}" + (f", [{page}]" if page else ""))

    print(f"\nPotwierdzone: {len(citations) - failures - warnings}"
          f"   Ostrzeżenia: {warnings}   Niepotwierdzone: {failures}")
    if failures:
        print("\nCytaty niepotwierdzone = treść zmyślona albo przepisana z pamięci.")
        print("Popraw je w źródle batcha albo usuń pytanie. Nie eksportuj takiego batcha.")
        return 1
    print("\nWszystkie cytaty mają pokrycie w materiale.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
