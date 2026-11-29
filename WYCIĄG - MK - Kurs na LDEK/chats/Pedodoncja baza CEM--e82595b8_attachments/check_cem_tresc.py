#!/usr/bin/env python3
"""Porównuje PYTANIE z praca/<p>.txt z oryginałem CEM (kolejka/<p>.jsonl).

Użycie: python3 tools/check_cem_tresc.py p01 [--plik praca/p01.txt]
FAIL: brak pytania, pytanie spoza partii, różnica treści bez wiersza `zmiana-treści:`,
      TEMAT spoza PED-01..19, KLUCZ spoza a–e.
"""
import json, re, sys, argparse
sys.path.insert(0, 'tools')
from ufo3_build import split_blocks, parse_fields, parse_question

def norm(s):
    return re.sub(r'\s+', ' ', s).strip()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('p')
    ap.add_argument('--plik')
    a = ap.parse_args()
    orig = {r['source_code']: r for r in map(json.loads, open(f'kolejka/{a.p}.jsonl', encoding='utf-8'))}
    plik = a.plik or f'praca/{a.p}.txt'
    raw = open(plik, encoding='utf-8').read()
    seen, fails, diffs = set(), 0, 0
    for b in split_blocks(raw):
        f = parse_fields(b)
        qid = f.get('ID', '').strip()
        if not qid:
            continue
        if qid not in orig:
            print(f'FAIL {qid}: spoza partii'); fails += 1; continue
        seen.add(qid)
        o = orig[qid]
        stem, opts = parse_question(f.get('PYTANIE', ''))
        proj = f.get('PROJEKT', '')
        has_change = 'zmiana-treści:' in proj
        problems = []
        if norm(stem) != norm(o['text']):
            problems.append(f'trzon:\n    CEM: {norm(o["text"])[:300]}\n    JEST: {norm(stem)[:300]}')
        ot = {x['id']: norm(x['text']) for x in o['options']}
        nt = {x['id']: norm(x['text']) for x in opts}
        for k in 'abcde':
            if ot.get(k) != nt.get(k):
                problems.append(f'opcja {k}: CEM „{ot.get(k)}” → „{nt.get(k)}”')
        topic = f.get('TEMAT', '').strip()
        if not re.fullmatch(r'PED-(0[1-9]|1[0-9])', topic):
            print(f'FAIL {qid}: TEMAT „{topic}”'); fails += 1
        if f.get('KLUCZ', '').strip().lower() not in list('abcde'):
            print(f'FAIL {qid}: KLUCZ „{f.get("KLUCZ","")}”'); fails += 1
        if not re.search(r'^slepo:\s*[a-e]\b', proj, re.M | re.I):
            print(f'WARN {qid}: brak wiersza slepo:')
        if problems:
            diffs += 1
            tag = 'ZGŁOSZONA' if has_change else 'FAIL'
            if not has_change:
                fails += 1
            print(f'{tag} {qid}: różnica treści')
            for p in problems:
                print('   ', p)
    for qid in orig:
        if qid not in seen:
            print(f'FAIL {qid}: brak w pliku'); fails += 1
    print(f'\npytań w partii: {len(orig)}, w pliku: {len(seen)}, różnic treści: {diffs}, FAIL: {fails}')
    return 1 if fails else 0

if __name__ == '__main__':
    raise SystemExit(main())
