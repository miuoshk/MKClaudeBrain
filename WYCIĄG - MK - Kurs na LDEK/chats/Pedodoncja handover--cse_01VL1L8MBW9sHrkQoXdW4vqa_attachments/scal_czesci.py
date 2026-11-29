#!/usr/bin/env python3
"""
Scala części rozdziału dzielonego między agentów w jeden plik finalny.

    python3 narzedzia/scal_czesci.py ort 07     # scala ort07a/b/c/d → ort07-CALY-ROZDZIAL-final.txt
    python3 narzedzia/scal_czesci.py ort        # scala wszystko, co ma części

Pilnuje separatora `---` na szwie — brak separatora sklejał w pedodoncji
dwa pytania w jedno i audyt tego NIE wykrywał.
"""
import re, sys, glob, os

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()
tylko  = sys.argv[2] if len(sys.argv) > 2 else None

rozdzialy = {}
for f in sorted(glob.glob(f'wyniki/{prefix}??[a-h]-CZESC-final.txt')):
    nn = re.search(rf'{prefix}(\d\d)[a-h]-', f).group(1)
    rozdzialy.setdefault(nn, []).append(f)

if tylko:
    rozdzialy = {k: v for k, v in rozdzialy.items() if k == tylko}
if not rozdzialy:
    sys.exit('Nie znalazłem plików *-CZESC-final.txt do scalenia.')

for nn, czesci in sorted(rozdzialy.items()):
    czesci.sort()
    out = f'wyniki/{prefix}{nn}-CALY-ROZDZIAL-final.txt'
    kawalki = []
    for i, f in enumerate(czesci):
        t = open(f, encoding='utf-8').read().rstrip()
        if i == 0:
            kawalki.append(t)
        else:
            m = re.search(r'^ID: ', t, re.M)
            kawalki.append(t[m.start():])
    tresc = '\n---\n'.join(kawalki) + '\n'
    tresc = re.sub(r'\n-{3,}\s*\n-{3,}\s*\n', '\n---\n', tresc)
    open(out, 'w', encoding='utf-8').write(tresc)

    ids   = re.findall(r'^ID:\s*(\S+)', tresc, re.M)
    bloki = [b for b in tresc.split('\n---') if 'ID: ' in b]
    nry   = [int(i.split('-')[-1]) for i in ids]
    ciagle = nry == list(range(1, len(nry) + 1))
    status = 'OK' if (len(bloki) == len(ids) and ciagle and len(set(ids)) == len(ids)) else 'PROBLEM'
    print(f'{out}: {len(ids)} pytań z {len(czesci)} części · bloków {len(bloki)} · '
          f'numeracja ciągła: {ciagle} · duplikaty: {len(ids) - len(set(ids))} · {status}')
    if status == 'PROBLEM' and len(bloki) != len(ids):
        print('   → brak separatora `---` na szwie: znajdź ID, przy którym numeracja przeskakuje,')
        print('     i wstaw `---` w linii bezpośrednio przed nim.')
