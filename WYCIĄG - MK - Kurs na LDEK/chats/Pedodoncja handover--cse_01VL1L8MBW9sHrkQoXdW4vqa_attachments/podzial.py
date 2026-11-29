#!/usr/bin/env python3
"""
Budżet pytań i podział rozdziałów między agentów.

    python3 narzedzia/podzial.py ort            # domyślnie 63% sufitu, próg dzielenia 32
    python3 narzedzia/podzial.py ort 0.57 32    # inny procent sufitu / inny próg

Czyta materialy/{prefix}??.txt, liczy sufit (słowa/110), bierze zadany procent,
a rozdziały powyżej progu tnie po ZAKRESACH STRON [s.NNN] z kumulacji słów.
Wypisuje gotowy plan: ile pytań na rozdział, jakie części, jakie zakresy stron
i jakie ID dla każdej części.
"""
import re, sys, glob, os

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()
TARGET = float(sys.argv[2]) if len(sys.argv) > 2 else 0.63
PROG   = int(sys.argv[3]) if len(sys.argv) > 3 else 32

pliki = sorted(glob.glob(f'materialy/{prefix}??.txt'))
if not pliki:
    sys.exit(f'Brak plików materialy/{prefix}??.txt — jesteś w /root/fabryka-ldek?')

suma_n, suma_slow, suma_agentow = 0, 0, 0
print(f'# Budżet: {TARGET:.0%} sufitu (słowa/110), próg dzielenia rozdziału: {PROG} pytań\n')

for f in pliki:
    nn  = re.search(rf'{prefix}(\d\d)\.txt$', f).group(1)
    txt = open(f, encoding='utf-8').read()
    tot = len(txt.split())
    N   = round((tot // 110) * TARGET)
    suma_slow += tot
    suma_n    += N

    parts = re.split(r'(\[s\.\d+\])', txt)
    strony = []
    cur, buf = None, parts[0]
    for i in range(1, len(parts), 2):
        if cur is not None:
            strony.append((cur, len(buf.split())))
        cur = parts[i]
        buf = parts[i + 1] if i + 1 < len(parts) else ''
    if cur is not None:
        strony.append((cur, len(buf.split())))

    if N <= PROG or not strony:
        zakres = f'{strony[0][0]}–{strony[-1][0]}' if strony else '(brak znaczników stron)'
        print(f'{prefix.upper()}-{nn}  N={N:<4} slow={tot:<6} {zakres}  BEZ PODZIALU')
        print(f'        ID: {prefix.upper()}{nn}-001 … {prefix.upper()}{nn}-{N:03d}\n')
        suma_agentow += 1
        continue

    nparts = -(-N // PROG)
    krok   = tot / nparts
    cum, ciecia = 0, []
    for m, w in strony:
        cum += w
        if len(ciecia) < nparts - 1 and cum >= krok * (len(ciecia) + 1):
            ciecia.append(m)

    marks  = [p[0] for p in strony]
    idx    = [marks.index(c) for c in ciecia]
    granice = [0] + [i + 1 for i in idx] + [len(marks)]
    rngs = []
    for a, b in zip(granice, granice[1:]):
        w = sum(x[1] for x in strony[a:b])
        rngs.append((marks[a], marks[b - 1], w))

    per = [round(N * r[2] / tot) for r in rngs]
    per[0] += N - sum(per)

    print(f'{prefix.upper()}-{nn}  N={N:<4} slow={tot:<6} → {nparts} części:')
    start = 1
    for (a, b, w), n, litera in zip(rngs, per, 'abcdefgh'):
        koniec = start + n - 1
        print(f'    część {litera.upper()}  {a}–{b}  {w} słów  N={n}   '
              f'ID: {prefix.upper()}{nn}-{start:03d} … {prefix.upper()}{nn}-{koniec:03d}   '
              f'plik: wyniki/{prefix}{nn}{litera}-CZESC-final.txt')
        start = koniec + 1
    print()
    suma_agentow += nparts

print('─' * 70)
print(f'RAZEM: {len(pliki)} rozdziałów · {suma_slow} słów · sufit {suma_slow // 110} · '
      f'N = {suma_n} pytań · {suma_agentow} agentów')
print(f'Fale po 6–8 agentów → około {-(-suma_agentow // 7)} fal.')
