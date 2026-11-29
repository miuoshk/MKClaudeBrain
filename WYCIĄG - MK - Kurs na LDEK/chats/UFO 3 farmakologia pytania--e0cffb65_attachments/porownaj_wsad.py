#!/usr/bin/env python3
"""Porównuje wynik wsad/<p>.check.sql (wklejony do pliku) z wsad/<p>.md5.

  python3 narzedzia/porownaj_wsad.py <p> <plik_z_wynikiem>
Plik z wynikiem: surowy string „id:md5:status:true,id:md5:…” (może być w JSON-ie wyniku).
"""
import re, sys, os
p, res = sys.argv[1], open(sys.argv[2], encoding="utf-8").read()
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
local = dict(l.rstrip("\n").split("\t") for l in open(f"{root}/wsad/{p}.md5"))
got = {}
for m in re.finditer(r"([A-Za-z]+-\d+-\d+):([0-9a-f]{32}):(\w+):(true|false)", res):
    got[m.group(1)] = (m.group(2), m.group(3), m.group(4))
bad = [i for i in local if i not in got or got[i][0] != local[i] or got[i][2] != "true"]
print(f"{p}: lokalnie {len(local)}, w bazie {len(got)}, zgodnych {len(local) - len(bad)}")
if bad:
    print("ROZJAZD:", bad)
    sys.exit(1)
