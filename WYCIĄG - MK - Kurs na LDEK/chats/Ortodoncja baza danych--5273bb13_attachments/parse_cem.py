"""Parsuje CEM ortodoncja (cz. 1 i cz. 2) do JSONL w konwencji bazy (jak PER/ZAC)."""
import json, re, sys

def norm_quotes(s):
    # „…” zostają; proste " -> typograficzne; ” cale (0,018”) zostaje bo to U+201D
    out, open_ = [], True
    for ch in s:
        if ch == '"':
            out.append('„' if open_ else '”'); open_ = not open_
        else:
            out.append(ch)
    return ''.join(out)

def clean(s):
    s = re.sub(r'\s+', ' ', s).strip()
    s = s.replace("'", "’")
    return norm_quotes(s)

SET_RE = re.compile(r'^(tylko\s+)?\d+(\s*,\s*\d+)*\.?$', re.I)

def norm_option(t):
    t = clean(t)
    t = re.sub(r'\.$', '', t) if not re.search(r'\b(np|itp|itd|m\. ?ż|r\. ?ż|ok)\.$', t) else t
    m = SET_RE.match(t)
    if m:
        pre = 'tylko ' if t.lower().startswith('tylko') else ''
        nums = re.findall(r'\d+', t)
        if len(nums) == 1:
            return pre + nums[0]
        return pre + ', '.join(nums[:-1]) + ' i ' + nums[-1]
    return t

def split_opts_line(line):
    # "A. 1,5. B. 1,3. C. 3,5." -> lista; tylko gdy linia zaczyna się od markera opcji
    parts = re.split(r'\s+(?=[B-E]\.\s)', line)
    return parts

def parse_block(num, lines, part):
    # lines: surowe linie po nagłówku
    body = []
    for l in lines:
        l = l.rstrip()
        if not l.strip():
            continue
        if re.match(r'^[A-E]\.\s', l.strip()):
            body.extend(split_opts_line(l.strip()))
        else:
            body.append(l.strip())
    # opcje = ostatni ciąg od 'A. '
    start = max(i for i, l in enumerate(body) if l.startswith('A. '))
    stem_lines, opt_lines = body[:start], body[start:]
    opts, exp = [], 'A'
    for l in opt_lines:
        m = re.match(r'^([A-E])\.\s+(.*)$', l)
        if m and m.group(1) == exp:
            opts.append([m.group(1).lower(), m.group(2)]); exp = chr(ord(exp) + 1)
        else:
            opts[-1][1] += ' ' + l
    stem, stmts, had_pa = [], [], False
    for l in stem_lines:
        if re.match(r'^Prawidłowa odpowiedź to:?$', l):
            had_pa = True; continue
        m = re.match(r'^(\d+)\)\s+(.*)$', l)
        if m and (not stmts or int(m.group(1)) == stmts[-1][0] + 1) and (stmts or int(m.group(1)) == 1):
            stmts.append([int(m.group(1)), m.group(2)])
        elif stmts:
            stmts[-1][1] += ' ' + l
        else:
            stem.append(l)
    stem_txt = clean(' '.join(stem))
    st_clean = []
    for n, t in stmts:
        t = clean(t)
        t = re.sub(r'[;.,]$', '', t).strip()
        st_clean.append((n, t))
    text = stem_txt
    if st_clean:
        text += '\n\n' + '\n'.join(f'{n}) {t}' for n, t in st_clean)
    options = [{'id': i, 'text': norm_option(t)} for i, t in opts]
    disable = any(re.search(r'prawdziwe są odpowiedzi|odpowiedzi [A-E]\b|wszystkie wymienione|żadna z|żadne z', o['text'], re.I) for o in options)
    code = f'CEM-ORT{part}-{num:03d}'
    return {'code': code, 'part': part, 'num': num, 'text': text, 'options': options,
            'n_statements': len(st_clean), 'had_prawidlowa': had_pa, 'disable_option_shuffle': disable,
            'raw': '\n'.join(lines).strip()}

def parse_p1(path):
    raw = open(path, encoding='utf-8').read().replace('\f', '\n')
    chunks = re.split(r'(?m)^Pytanie nr (\d+)\s*$', raw)
    out = []
    for i in range(1, len(chunks), 2):
        out.append(parse_block(int(chunks[i]), chunks[i + 1].splitlines(), 1))
    return out

def parse_p2(path):
    raw = open(path, encoding='utf-8').read().replace('\f', '\n')
    chunks = re.split(r'(?m)^Nr (\d+)\.\s+', raw)
    out = []
    for i in range(1, len(chunks), 2):
        out.append(parse_block(int(chunks[i]), chunks[i + 1].splitlines(), 2))
    return out

if __name__ == '__main__':
    rows = parse_p1(sys.argv[1]) + parse_p2(sys.argv[2])
    with open(sys.argv[3], 'w', encoding='utf-8') as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    print(len(rows))
