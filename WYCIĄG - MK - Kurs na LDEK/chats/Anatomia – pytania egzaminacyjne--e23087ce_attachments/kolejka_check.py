#!/usr/bin/env python3
"""Sprawdza kolejka/<p>.jsonl: każdy wiersz ma h zgodne z md5 liczonym jak w bazie.

  python3 tools/kolejka_check.py kon-2 [--expect 39]
"""
import hashlib, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def h(r):
    opts = chr(29).join(f"{o['id']}{chr(30)}{o['text']}" for o in sorted(r["options"], key=lambda o: o["id"]))
    return hashlib.md5(f"{r['text']}{chr(31)}{opts}{chr(31)}{r['correct_option_id']}".encode()).hexdigest()


p = sys.argv[1]
exp = int(sys.argv[sys.argv.index("--expect") + 1]) if "--expect" in sys.argv else None
rows = [json.loads(l) for l in open(f"{ROOT}/kolejka/{p}.jsonl", encoding="utf-8") if l.strip()]
bad = [r["id"] for r in rows if h(r) != r["h"]]
ids = [r["id"] for r in rows]
dup = len(ids) != len(set(ids))
print(f"kolejka {p}: {len(rows)} wierszy, niezgodnych hashy {len(bad)}{', DUPLIKATY ID' if dup else ''}")
for b in bad:
    print("  ZŁY HASH", b)
if exp is not None and exp != len(rows):
    print(f"  LICZBA {len(rows)} ≠ oczekiwane {exp}")
sys.exit(1 if bad or dup or (exp is not None and exp != len(rows)) else 0)
