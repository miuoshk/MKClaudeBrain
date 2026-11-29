#!/usr/bin/env python3
"""Parse CEM LDEK PDFs (pdftotext -layout) into JSONL.
Two formats: part 1 "Pytanie nr N" + blank-line separated options; part 2 "Nr N." + indented options.
"""
import re, json, sys, unicodedata

def norm_ws(s):
    s = s.replace(' ', ' ')
    return re.sub(r'[ \t]+', ' ', s).strip()

HEADER_PAT = re.compile(r'(Baza pytań do Lekarsko|^\s*Część \d|^\s*Końcowego\s*$|Zmodyfikowano|^\s*\d+\s*$)')

def clean_lines(txt, title):
    out = []
    for ln in txt.split('\n'):
        if '\f' in ln:
            ln = ln.replace('\f', '')
        if HEADER_PAT.search(ln):
            continue
        if ln.strip() == title:
            continue
        out.append(ln)
    return out

OPT = re.compile(r'^\s*([A-E])\.\s*(.*)$')

def split_body(lines):
    """lines of one question -> stem, options dict"""
    stem, opts, cur = [], {}, None
    for ln in lines:
        m = OPT.match(ln)
        if m and (cur is None and m.group(1) == 'A' or cur is not None and ord(m.group(1)) == ord(cur) + 1):
            cur = m.group(1)
            opts[cur] = [m.group(2)]
            continue
        if cur is None:
            stem.append(ln)
        else:
            if ln.strip():
                opts[cur].append(ln.strip())
    return stem, opts

def join_lines(ls):
    # keep numbered statements on own lines
    res = []
    for ln in ls:
        t = norm_ws(ln)
        if not t:
            continue
        if res and not re.match(r'^(\d+\)|[a-e]\)|Prawidłowa odpowiedź)', t):
            # continuation
            if res[-1].endswith('-') and not res[-1].endswith(' -'):
                res[-1] = res[-1][:-1] + t
            else:
                res[-1] += ' ' + t
        else:
            res.append(t)
    return res

def parse(path, part, prefix):
    txt = open(path, encoding='utf-8').read()
    title = None
    lines = clean_lines(txt, None)
    if part == 1:
        start = re.compile(r'^\s*Pytanie nr (\d+)\s*$')
    else:
        start = re.compile(r'^\s*Nr (\d+)\.\s*(.*)$')
    qs, cur = [], None
    for ln in lines:
        m = start.match(ln)
        if m:
            if cur: qs.append(cur)
            cur = {'num': int(m.group(1)), 'lines': []}
            if part == 2 and m.group(2).strip():
                cur['lines'].append(m.group(2))
            continue
        if cur is not None:
            cur['lines'].append(ln)
    if cur: qs.append(cur)
    out = []
    for q in qs:
        stem, opts = split_body(q['lines'])
        stem_l = join_lines(stem)
        # drop subject title lines that slipped in
        stem_l = [s for s in stem_l if s]
        has_prawid = any(s.startswith('Prawidłowa odpowiedź') for s in stem_l)
        stem_l = [s for s in stem_l if not s.startswith('Prawidłowa odpowiedź')]
        options = {}
        for k, v in opts.items():
            t = norm_ws(' '.join(v))
            t = re.sub(r'(\w)- (\w)', r'\1\2', t) if False else t
            options[k.lower()] = t
        out.append({'code': f'{prefix}-{q["num"]:03d}', 'num': q['num'], 'stem_lines': stem_l,
                    'had_prawidlowa': has_prawid, 'options': options})
    return out

if __name__ == '__main__':
    path, part, prefix, outp = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
    res = parse(path, part, prefix)
    with open(outp, 'w', encoding='utf-8') as f:
        for r in res:
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    nums = [r['num'] for r in res]
    bad = [r['code'] for r in res if len(r['options']) != 5]
    gaps = sorted(set(range(1, max(nums) + 1)) - set(nums))
    dup = sorted({n for n in nums if nums.count(n) > 1})
    print(f'{prefix}: {len(res)} q, max {max(nums)}, gaps {gaps}, dup {dup}, bad-opts {bad}')
