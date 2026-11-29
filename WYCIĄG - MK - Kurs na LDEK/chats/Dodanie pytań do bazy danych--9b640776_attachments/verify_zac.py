"""Weryfikacja cytatów w PROJEKT (zachowawcza, bez znaczników stron).

  python3 verify_zac.py praca/z01.txt [--zrodla zrodla]

Wiersz:  dowód: [Z14] „dosłowny fragment” ; „drugi fragment”
Każdy fragment w „ ” (≥ 8 słów) musi występować dosłownie w rozdziale 14
(porównanie po normalizacji: małe litery, białe znaki, cudzysłowy, myślniki).
Wiersz `wiedza-ogólna:` nie jest sprawdzany. Każde pytanie musi mieć ≥ 1 potwierdzony dowód.
"""
from __future__ import annotations

import glob
import os
import re
import sys

ZRODLA = "zrodla"
args = [a for a in sys.argv[1:] if not a.startswith("--")]
if "--zrodla" in sys.argv:
    ZRODLA = sys.argv[sys.argv.index("--zrodla") + 1]
    args = [a for a in args if a != ZRODLA]


def norm(t: str) -> str:
    t = t.lower()
    t = re.sub(r"[„”“\"«»‘’']", "", t)
    t = re.sub(r"[–—−-]", "-", t)
    t = re.sub(r"\s*-\s*", "-", t)
    t = re.sub(r"\s+", " ", t)
    return t.strip(" .,;:")


CH = {}
for path in glob.glob(os.path.join(ZRODLA, "*.txt")):
    num = int(os.path.basename(path).split("_")[0])
    CH[num] = norm(open(path, encoding="utf-8").read())
ALL = " ".join(CH.values())

bad_total = 0
for path in args:
    raw = open(path, encoding="utf-8").read()
    for block in re.split(r"(?m)^---\s*$", raw):
        m = re.search(r"(?m)^ID:\s*(\S+)", block)
        if not m:
            continue
        qid = m.group(1)
        ok = 0
        problems = []
        for line in re.findall(r"(?m)^dowód:\s*(.*)$", block):
            if line.lower().startswith("wiedza"):
                problems.append("dowód: wiedza ogólna — użyj wiersza `wiedza-ogólna:`")
                continue
            ch = re.match(r"\[Z(\d+)\]", line)
            frags = re.findall(r"„([^”]+)”", line)
            if not ch or not frags:
                problems.append(f"zły format: {line[:80]}")
                continue
            text = CH.get(int(ch.group(1)), "")
            for fr in frags:
                if len(fr.split()) < 8:
                    problems.append(f"fragment < 8 słów: „{fr[:60]}”")
                    continue
                if norm(fr) in text:
                    ok += 1
                elif norm(fr) in ALL:
                    problems.append(f"fragment jest w innym rozdziale niż Z{ch.group(1)}: „{fr[:60]}…”")
                else:
                    problems.append(f"NIE ZNALEZIONO w Z{ch.group(1)}: „{fr[:70]}…”")
        if ok == 0:
            problems.append("brak potwierdzonego dowodu")
        if problems:
            bad_total += 1
            print(f"{qid}:")
            for p in problems:
                print("   ", p)
print(f"\n{bad_total} pytań z problemami")
sys.exit(1 if bad_total else 0)
