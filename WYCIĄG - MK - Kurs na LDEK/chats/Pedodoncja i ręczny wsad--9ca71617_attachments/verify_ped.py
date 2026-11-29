#!/usr/bin/env python3
"""Bramka dowodów PED: każdy wiersz `dowód:` w PROJEKT sprawdzany w rozdziale tematu, ze stroną.

  python3 tools/verify_ped.py praca/<p>.txt [--threshold 0.85]

Format wiersza:  dowód: [pedNN s.N] „dosłowny cytat (≥ 8 słów)”
                 (zakres stron dozwolony: [pedNN s.N–M], gdy cytat przechodzi przez łamanie strony)

BŁĄD (blokuje):
  D1 zły format wiersza dowodu (lokalizator, cudzysłów „ ”)
  D2 cytat krótszy niż 8 słów
  D3 cytatu nie ma w cytowanym rozdziale (pokrycie 4-gramów < próg)
  D4 pytanie bez ani jednego potwierdzonego dowodu i bez pary `do-recenzji:` + `wiedza-ogólna:`
OSTRZEŻENIE (też blokuje — wymagane 0):
  O1 cytat jest w rozdziale, ale na innej stronie (podaje faktyczną)
  O2 cytowany rozdział ≠ rozdział tematu bez wiersza `uwaga: dowód spoza rozdziału — …`
"""
from __future__ import annotations
import argparse, os, re, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_build import split_blocks, parse_fields

LINE = re.compile(r"^\s*\[ped(\d\d)\s+s\.\s?(\d+)(?:\s*[–-]\s*(\d+))?\]\s*„(.+)”\s*$")


def norm(t: str) -> list[str]:
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn").replace("ł", "l")
    t = re.sub(r"[^\w\s]", " ", t)
    return t.split()


def grams(words, n=4):
    if len(words) < n:
        return {tuple(words)}
    return {tuple(words[i:i + n]) for i in range(len(words) - n + 1)}


_cache: dict[str, dict[int, list[str]]] = {}


def pages(ch: str) -> dict[int, list[str]]:
    if ch not in _cache:
        raw = open(f"{ROOT}/src/ped{ch}.txt", encoding="utf-8").read()
        parts = re.split(r"\[s\.(\d+)\]", raw)
        d = {}
        for i in range(1, len(parts), 2):
            d[int(parts[i])] = norm(parts[i + 1])
        _cache[ch] = d
    return _cache[ch]


def coverage(q: set, words: list[str]) -> float:
    g = grams(words)
    return len(q & g) / len(q) if q else 0.0


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("batch")
    ap.add_argument("--threshold", type=float, default=0.85)
    a = ap.parse_args()
    errs, warns, n_ok, n_q = [], [], 0, 0
    for blk in split_blocks(open(a.batch, encoding="utf-8").read()):
        f = parse_fields(blk)
        qid = f.get("ID", "").strip()
        if not qid:
            continue
        n_q += 1
        topic = re.sub(r"\D", "", f.get("TEMAT", ""))[-2:]
        proj = f.get("PROJEKT", "")
        good = 0
        for line in proj.splitlines():
            if not line.lower().startswith("dowód:"):
                continue
            body = line.split(":", 1)[1]
            m = LINE.match(body)
            if not m:
                errs.append(f"{qid} D1 format: {body.strip()[:90]}")
                continue
            ch, p1, p2, quote = m.group(1), int(m.group(2)), int(m.group(3) or m.group(2)), m.group(4)
            if not os.path.exists(f"{ROOT}/src/ped{ch}.txt"):
                errs.append(f"{qid} D1 brak rozdziału ped{ch}")
                continue
            w = norm(quote)
            if len(w) < 8:
                errs.append(f"{qid} D2 cytat {len(w)} słów: „{quote[:60]}”")
                continue
            q = grams(w)
            pg = pages(ch)
            span = []
            for p in range(p1, max(p2, p1) + 2):  # strona cytowana (+ następna — łamanie strony)
                span += pg.get(p, [])
            cov = coverage(q, span)
            if cov >= a.threshold:
                good += 1
                n_ok += 1
            else:
                best = max(((coverage(q, pg[p] + pg.get(p + 1, [])), p) for p in pg), default=(0, None))
                if best[0] >= a.threshold:
                    warns.append(f"{qid} O1 cytat leży na s.{best[1]}, podano s.{p1}: „{quote[:60]}”")
                    good += 1
                else:
                    where = ""
                    for fn in sorted(os.listdir(f"{ROOT}/src")):
                        c2 = fn[3:5]
                        if c2 == ch:
                            continue
                        pg2 = pages(c2)
                        b2 = max(((coverage(q, pg2[p] + pg2.get(p + 1, [])), p) for p in pg2), default=(0, None))
                        if b2[0] >= a.threshold:
                            where = f" (jest w ped{c2} s.{b2[1]})"
                            break
                    errs.append(f"{qid} D3 brak w ped{ch} (pokrycie {cov:.2f}/{best[0]:.2f}){where}: „{quote[:70]}”")
                    continue
            if ch != topic and not re.search(r"(?mi)^uwaga:\s*dowód spoza rozdziału", proj):
                warns.append(f"{qid} O2 dowód z ped{ch} przy temacie PED-{topic} bez „uwaga: dowód spoza rozdziału — …”")
        if not good and not (re.search(r"(?m)^do-recenzji:", proj) and re.search(r"(?m)^wiedza-ogólna:", proj)):
            errs.append(f"{qid} D4 brak potwierdzonego dowodu (i brak do-recenzji + wiedza-ogólna)")
    print(f"verify_ped {os.path.basename(a.batch)}: pytań {n_q}, dowodów potwierdzonych {n_ok}, BŁĘDÓW {len(errs)}, OSTRZEŻEŃ {len(warns)}")
    for e in errs:
        print("  BŁĄD", e)
    for w in warns:
        print("  OSTRZ", w)
    return 1 if errs or warns else 0


if __name__ == "__main__":
    sys.exit(main())
