#!/usr/bin/env python3
"""Sprawdza cytaty `dowód: [Z04] „…”` / `[E13] „…”` w praca/<p>.txt względem src/zac/ZNN.txt i src/end/ENN.txt.

  python3 tools/verify_src.py praca/z1.txt

Porównanie po normalizacji (małe litery, białe znaki, myślniki/łączniki przy złamaniu wiersza, cudzysłowy).
Wynik: lista niepotwierdzonych cytatów i pytań bez żadnego potwierdzonego dowodu. Kod wyjścia 1, jeśli są.
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def norm(s: str) -> str:
    s = s.lower().replace("\u00ad", "")
    s = re.sub(r"[‐‑‒–—-]\s*\n\s*", "", s)          # przeniesienie wyrazu
    s = re.sub(r"[„”“\"'‚’`«»]", "", s)
    s = re.sub(r"[‐‑‒–—]", "-", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


SRC = {}
for f in glob.glob(f"{ROOT}/src/zac/Z*.txt") + glob.glob(f"{ROOT}/src/end/E*.txt"):
    SRC[os.path.basename(f)[:-4]] = norm(open(f, encoding="utf-8").read())

DOW = re.compile(r"^dowód:\s*\[([ZE]\d{2})[^\]]*\]\s*„(.+)”\s*$")


def main(path):
    raw = open(path, encoding="utf-8").read()
    bad, noev, total = [], [], 0
    for block in re.split(r"(?m)^---\s*$", raw):
        m = re.search(r"(?m)^ID:\s*(\S+)", block)
        if not m:
            continue
        qid = m.group(1); ok = 0
        for line in block.splitlines():
            d = DOW.match(line.strip())
            if not d:
                if line.strip().lower().startswith("dowód:"):
                    bad.append((qid, "zły format", line.strip()[:120]))
                continue
            total += 1
            loc, frag = d.group(1), norm(d.group(2))
            if len(frag.split()) < 6:
                bad.append((qid, "za krótki (<6 słów)", frag[:80])); continue
            if loc in SRC and frag in SRC[loc]:
                ok += 1; continue
            other = [k for k, v in SRC.items() if frag in v]
            if other:
                bad.append((qid, f"zły lokalizator {loc} → faktycznie {other[0]}", frag[:80]))
            else:
                bad.append((qid, f"nie znaleziono w {loc}", frag[:100]))
        if ok == 0:
            noev.append(qid)
    print(f"{path}: cytatów {total}, niepotwierdzonych {len(bad)}, pytań bez potwierdzonego dowodu {len(noev)}")
    for b in bad:
        print("  ✗", *b)
    for q in noev:
        print("  BRAK-DOWODU", q)
    return 1 if (bad or noev) else 0


if __name__ == "__main__":
    sys.exit(max(main(p) for p in sys.argv[1:]))
