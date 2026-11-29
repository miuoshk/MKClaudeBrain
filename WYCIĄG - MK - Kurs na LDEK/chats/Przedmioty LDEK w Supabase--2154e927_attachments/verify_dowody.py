#!/usr/bin/env python3
"""Sprawdza wiersze `dowód: [<plik> …] „fragment”` z paczek pisarzy względem /home/claude/zrodla/akty/<plik>.txt."""
import re, sys, os, glob, functools

AKTY = '/home/claude/zrodla/akty'
HDR = re.compile(r'(?m)^\s*(Dziennik Ustaw|Monitor Polski)\s*[–-]\s*\d+\s*[–-]\s*Poz\.\s*\d+.*$|^\s*©Kancelaria Sejmu.*$|^\s*\d{4}-\d{2}-\d{2}\s*$')


def norm(s):
    s = s.replace('\u00ad', '')
    s = re.sub(r'(\w)-\s*\n\s*(\w)', r'\1\2', s)
    s = s.translate(str.maketrans({'„': '"', '”': '"', '“': '"', '‘': "'", '’': "'", '–': '-', '—': '-', '\u00a0': ' '}))
    s = re.sub(r'\s+', ' ', s).lower()
    return s.strip()


@functools.lru_cache(None)
def load(name):
    p = os.path.join(AKTY, name + '.txt')
    if not os.path.exists(p):
        return None
    t = open(p, encoding='utf-8', errors='replace').read()
    t = HDR.sub(' ', t)
    return norm(t)


def nohyph(s):
    return s.replace('-', '').replace(' ', '')


def check(path):
    raw = open(path, encoding='utf-8').read()
    cur, bad, ok, www, n_q, noev = None, [], 0, 0, 0, []
    blocks = re.split(r'(?m)^---\s*$', raw)
    for b in blocks:
        m = re.search(r'(?m)^ID:\s*(\S+)', b)
        if not m:
            continue
        cur = m.group(1); n_q += 1
        has = False
        for line in b.splitlines():
            ls = line.strip()
            if ls.startswith('dowód-www:'):
                www += 1; has = True; continue
            if not ls.startswith('dowód:'):
                continue
            has = True
            mm = re.match(r'dowód:\s*\[([^\]\s]+)[^\]]*\]\s*„(.+)”\s*$', ls)
            if not mm:
                bad.append(f'{cur}: zły format wiersza dowodu: {ls[:100]}'); continue
            name, frag = mm.group(1), mm.group(2)
            txt = load(name)
            if txt is None:
                bad.append(f'{cur}: brak pliku aktu {name}.txt'); continue
            nf = norm(frag)
            if len(nf.split()) < 8:
                bad.append(f'{cur}: fragment < 8 słów ({name})'); continue
            parts = [p.strip() for p in re.split(r'\s*(?:\.\.\.|…)\s*', nf) if p.strip()]
            if all(p in txt or nohyph(p) in nohyph(txt) for p in parts):
                ok += 1
            else:
                bad.append(f'{cur}: NIEPOTWIERDZONY w {name}: „{frag[:90]}”')
        if not has:
            noev.append(cur)
    print(f'{path}: pytań {n_q}, dowodów lokalnych potwierdzonych {ok}, www {www}, błędów {len(bad)}, bez dowodu {len(noev)}')
    for x in bad:
        print('BŁĄD', x)
    for x in noev:
        print('BŁĄD brak dowodu:', x)
    return 1 if bad or noev else 0


if __name__ == '__main__':
    rc = 0
    for p in sys.argv[1:]:
        rc |= check(p)
    sys.exit(rc)
