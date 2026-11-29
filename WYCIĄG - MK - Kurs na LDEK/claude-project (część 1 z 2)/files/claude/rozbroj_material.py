#!/usr/bin/env python3
"""Rozbrojenie transkrypcji przed prep_source.py.

Neutralizuje buga „tytul rozdzialu udaje numer strony" i numeracje list
srodtekstowych, ktora parser sekcji bierze za naglowek najwyzszego poziomu.

Uzycie:  python3 rozbroj_material.py materialy/end01.txt [end02.txt ...]
Oryginaly zapisuje jako *.ORYGINAL.txt (jesli jeszcze nie istnieja).
"""
import re, sys, shutil, os

for path in sys.argv[1:]:
    orig = path.replace('.txt', '.ORYGINAL.txt')
    if not os.path.exists(orig):
        shutil.copy2(path, orig)
    lines = open(path, encoding='utf-8').read().split('\n')
    zmian = 0
    for i, ln in enumerate(lines):
        if i < 12 and re.match(r'^\d+\.?\s+[A-ZŁŚŻŹĆÓĄĘŃ]', ln):
            lines[i] = 'Rozdzial ' + ln; zmian += 1
        elif i >= 12 and re.match(r'^\d+\.\s', ln):
            lines[i] = re.sub(r'^(\d+)\.\s', r'\1) ', ln); zmian += 1
        elif i >= 12 and re.match(r'^\d+\.\d+(\.\d+)?\.\s', ln):
            lines[i] = re.sub(r'^([\d.]+)\.\s', r'\1) ', ln); zmian += 1
        elif i >= 12 and re.match(r'^(I{1,3}|IV|V|VI{0,3}|IX|X)\.\s', ln):
            lines[i] = re.sub(r'^([IVX]+)\.\s', r'\1) ', ln); zmian += 1
    open(path, 'w', encoding='utf-8').write('\n'.join(lines))
    slowa = len(' '.join(lines).split())
    print(f"{os.path.basename(path):20s} {zmian:3d} linii poprawionych | {slowa:6d} slow | sufit {slowa//110:3d} | sugerowane N {round(slowa/110*0.57):3d}")
