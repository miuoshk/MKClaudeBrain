#!/usr/bin/env python3
"""Kontrola wierności eksportu: md5 kanonicznego jsonb liczone w bazie vs lokalnie.

  python3 narzedzia/sprawdz_eksport.py kolejka/<p>.jsonl

Każda linia: obiekt z polami id, topic_id, text, options, correct_option_id, explanation
oraz _md5 = md5(jsonb_build_object(...)::text) z bazy. Wynik: OK albo lista ID z rozjazdem.
"""
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pgjson import md5

bad, n = [], 0
for line in open(sys.argv[1], encoding="utf-8"):
    if not line.strip():
        continue
    r = json.loads(line)
    n += 1
    m = r.pop("_md5", None)
    core = {k: r[k] for k in ("id", "topic_id", "text", "options", "correct_option_id", "explanation")}
    if md5(core) != m:
        bad.append(r["id"])
print(f"{n} wierszy; zgodnych md5: {n - len(bad)}")
if bad:
    print("ROZJAZD:", " ".join(bad))
    sys.exit(1)
