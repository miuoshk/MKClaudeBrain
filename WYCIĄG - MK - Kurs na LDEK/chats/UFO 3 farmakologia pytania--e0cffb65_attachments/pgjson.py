#!/usr/bin/env python3
"""Kanoniczna postać jsonb::text (PostgreSQL) i md5 — do kontroli wsadu.

  python3 narzedzia/pgjson.py out/<p>.apply.jsonl      → id<TAB>md5(blocks::text)
Kolejność kluczy jsonb: najpierw krótsze (bajty UTF-8), przy równej długości bajtowo.
"""
import hashlib, json, sys


def canon(v):
    if isinstance(v, dict):
        keys = sorted(v, key=lambda k: (len(k.encode()), k.encode()))
        return "{" + ", ".join(json.dumps(k, ensure_ascii=False) + ": " + canon(v[k]) for k in keys) + "}"
    if isinstance(v, list):
        return "[" + ", ".join(canon(x) for x in v) + "]"
    return json.dumps(v, ensure_ascii=False)


def md5(v):
    return hashlib.md5(canon(v).encode()).hexdigest()


if __name__ == "__main__":
    for line in open(sys.argv[1], encoding="utf-8"):
        if line.strip():
            r = json.loads(line)
            print(f"{r['id']}\t{md5(r['blocks'])}")
