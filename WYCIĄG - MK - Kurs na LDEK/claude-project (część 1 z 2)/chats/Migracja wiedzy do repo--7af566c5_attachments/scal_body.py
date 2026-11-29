#!/usr/bin/env python3
"""Scala bloki UFO z praca/<p>.body.txt z nagłówkami eksportu.

  python3 narzedzia/scal_body.py <p>          # np. pro-05-1

Wejście: kolejka/<p>.jsonl (przez ufo3_build export → nagłówki), praca/<p>.body.txt
(sekcje „=== <id>” z polami od ZASADA do końca PROJEKT).
Wyjście: praca/<p>.txt. ID, PYTANIE, opcje i KLUCZ pochodzą wyłącznie z eksportu.
Pytania bez sekcji w body (np. przeniesione do KONFLIKTY) są pomijane i wypisane.
"""
import re, subprocess, sys, os, tempfile
p = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
tmp = tempfile.mktemp(suffix=".txt")
subprocess.run([sys.executable, f"{root}/fabryka/scripts/ufo3_build.py", "export",
                f"{root}/kolejka/{p}.jsonl", "--out", tmp], check=True, capture_output=True)
heads = {}
order = []
for blk in open(tmp, encoding="utf-8").read().split("\n---\n"):
    m = re.search(r"^ID:\s*(\S+)", blk, re.M)
    if not m: continue
    k = re.search(r"^KLUCZ:.*$", blk, re.M)
    heads[m.group(1)] = blk[:k.end()]
    order.append(m.group(1))
body = {}
for sec in re.split(r"^=== ", open(f"{root}/praca/{p}.body.txt", encoding="utf-8").read(), flags=re.M):
    sec = sec.strip("\n")
    if not sec: continue
    qid, _, rest = sec.partition("\n")
    body[qid.strip()] = rest.strip("\n")
unknown = [q for q in body if q not in heads]
if unknown: sys.exit(f"BŁĄD: sekcje body z nieznanym ID: {unknown}")
out, skipped = [], []
for q in order:
    if q in body: out.append(heads[q] + "\n\n" + body[q] + "\n")
    else: skipped.append(q)
open(f"{root}/praca/{p}.txt", "w", encoding="utf-8").write("\n---\n\n".join(out))
print(f"scalono {len(out)} pytań → praca/{p}.txt; pominięte (brak w body): {skipped or '—'}")
