#!/usr/bin/env python3
"""Zestawia klucze pisarzy (praca/p*.txt) z kluczami ślepych recenzentów (recenzja/wynik-r*.tsv).

  python3 tools/porownaj.py [--out recenzja/rozbieznosci.md]
"""
import glob, json, re, sys, argparse, collections
sys.path.insert(0, 'tools')
from ufo3_build import split_blocks, parse_fields


def writers():
    out = {}
    for fn in sorted(glob.glob('praca/p[0-9][0-9].txt')):
        for b in split_blocks(open(fn, encoding='utf-8').read()):
            f = parse_fields(b)
            qid = f.get('ID', '').strip()
            if not qid:
                continue
            proj = f.get('PROJEKT', '')
            m = re.search(r'^slepo:\s*([a-e])', proj, re.M | re.I)
            spor = re.findall(r'^spór-klucza:.*$', proj, re.M)
            out[qid] = {'klucz': f.get('KLUCZ', '').strip().lower(), 'temat': f.get('TEMAT', '').strip(),
                        'slepo': m.group(1).lower() if m else '?', 'spor': spor, 'plik': fn}
    return out


def reviewers():
    out = {}
    for fn in sorted(glob.glob('recenzja/wynik-r*.tsv')):
        for line in open(fn, encoding='utf-8'):
            c = line.rstrip('\n').split('\t')
            if len(c) < 3 or not c[0].startswith('CEM-'):
                continue
            out[c[0].strip()] = {'litera': c[1].strip().lower(), 'pewnosc': c[2].strip(),
                                 'pf': c[3].strip() if len(c) > 3 else '', 'temat': c[4].strip() if len(c) > 4 else '',
                                 'uzas': c[5].strip() if len(c) > 5 else '', 'plik': fn}
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default='recenzja/rozbieznosci.md')
    a = ap.parse_args()
    W, R = writers(), reviewers()
    ids = sorted(set(W) | set(R))
    agree, dis, miss = 0, [], []
    for i in ids:
        if i not in W or i not in R:
            miss.append(i); continue
        if W[i]['klucz'] == R[i]['litera']:
            agree += 1
        else:
            dis.append(i)
    lines = [f'# Rozbieżności pisarz vs ślepy recenzent', '',
             f'Zgodne: {agree}  Rozbieżne: {len(dis)}  Brak pary: {len(miss)}', '']
    for i in dis:
        w, r = W[i], R[i]
        lines.append(f"- **{i}** pisarz={w['klucz']} (ślepo {w['slepo']}, {w['temat']}) · recenzent={r['litera']} "
                     f"(pewność {r['pewnosc']}, {r['pf']}) — {r['uzas']}")
        for s in w['spor']:
            lines.append(f'  - {s}')
    if miss:
        lines += ['', 'Brak pary: ' + ', '.join(miss)]
    open(a.out, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(f'zgodne {agree}, rozbieżne {len(dis)}, brak pary {len(miss)} → {a.out}')
    json.dump(dis, open('recenzja/rozbiezne.json', 'w'))


if __name__ == '__main__':
    main()
