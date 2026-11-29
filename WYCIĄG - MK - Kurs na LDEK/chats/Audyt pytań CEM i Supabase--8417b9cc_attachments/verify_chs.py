#!/usr/bin/env python3
"""Weryfikacja cytatów PROJEKT wobec książki Rahnamy (CHS), rozdział po rozdziale.

  python3 tools/verify_chs.py praca/<p>.txt

Każde pytanie ma TEMAT: CHS-NN → rozdział ksiazka/chsNN.txt (własna mapa stron [s.N]).
Cytat szukany najpierw w rozdziale tematu. Jeśli go tam nie ma, a jest w innym rozdziale,
wiersz musi wskazać ten rozdział prefiksem:  dowód: [chs05 s.155] „…”
(bez prefiksu = rozdział tematu). Strona sprawdzana w rozdziale, w którym leży cytat.
Lokalizator może być też numerem podrozdziału: [4.3.2] albo [chs05 4.4.1].

Wynik: OK / OSTRZEŻENIE (zła strona — popraw) / BŁĄD (cytatu nie ma w książce).
Kod wyjścia 1, gdy jest jakikolwiek BŁĄD albo OSTRZEŻENIE.
"""
import re, sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from pathlib import Path
from verify_source import load_source, ngrams, coverage
from ufo3_build import split_blocks, parse_fields

TH = 0.75
_cache = {}
def chapter(n):
    if n not in _cache:
        raw, pages = load_source(Path(f"{ROOT}/ksiazka/chs{n:02d}.txt"))
        g = ngrams(raw) | ngrams(raw, 2) | ngrams(raw, 3)
        pg = {k: (ngrams(v) | ngrams(v, 2) | ngrams(v, 3)) for k, v in pages.items()}
        _cache[n] = (g, pg)
    return _cache[n]

def main():
    path = sys.argv[1]
    raw = open(path, encoding="utf-8").read()
    ok = warn = err = 0
    per_q = {}
    for blk in split_blocks(raw):
        f = parse_fields(blk)
        qid = f.get("ID", "").strip()
        if not qid:
            continue
        m = re.search(r"CHS-(\d\d)", f.get("TEMAT", ""))
        if not m:
            print(f"  [BŁĄD] {qid}: brak TEMAT: CHS-NN"); err += 1; continue
        home = int(m.group(1))
        n_dow = 0
        for line in f.get("PROJEKT", "").splitlines():
            h = re.match(r"\s*dowód:\s*(.+)$", line, re.I)
            if not h:
                continue
            n_dow += 1
            payload = h.group(1).strip()
            ch, page = home, ""
            pm = re.match(r"\[(?:chs(\d\d)\s*)?(?:s\.\s*)?(\d+(?:\.\d+)*)?\]\s*(.*)$", payload)
            if pm:
                if pm.group(1): ch = int(pm.group(1))
                page = pm.group(2) or ""
                payload = pm.group(3)
            quote = payload.strip().strip('"„”').strip()
            if len(quote.split()) < 4:
                print(f"  [BŁĄD] {qid}: cytat krótszy niż 4 słowa"); err += 1; continue
            g, pg = chapter(ch)
            sc = coverage(quote, g)
            if sc < TH:
                where = [k for k in range(1, 26) if k != ch and coverage(quote, chapter(k)[0]) >= TH]
                hint = f" — jest w chs{where[0]:02d}, dodaj prefiks [chs{where[0]:02d} s.N]" if where else ""
                print(f"  [BŁĄD] {qid}: pokrycie {sc:.0%} w chs{ch:02d}{hint} „{quote[:60]}”"); err += 1; continue
            if page:
                if page not in pg:
                    print(f"  [OSTRZEŻENIE] {qid}: w chs{ch:02d} nie ma lokalizatora [{page}]"); warn += 1; continue
                if coverage(quote, pg[page]) < TH:
                    real = [k for k, v in pg.items() if coverage(quote, v) >= TH]
                    print(f"  [OSTRZEŻENIE] {qid}: cytat jest w chs{ch:02d}, ale nie na [{page}]"
                          + (f" — faktycznie [{', '.join(real)}]" if real else "")); warn += 1; continue
            ok += 1
        per_q[qid] = n_dow
    for q, n in per_q.items():
        if n == 0:
            print(f"  [BŁĄD] {q}: brak wiersza dowód:"); err += 1
    print(f"\nverify_chs {os.path.basename(path)}: potwierdzone {ok}, ostrzeżenia {warn}, błędy {err}")
    return 1 if (err or warn) else 0

if __name__ == "__main__":
    sys.exit(main())
