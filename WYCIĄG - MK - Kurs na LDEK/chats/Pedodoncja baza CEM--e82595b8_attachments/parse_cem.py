#!/usr/bin/env python3
"""Parser bazy CEM stomatologia dziecięca (cz.1 i cz.2) -> kolejka/cem_raw.jsonl"""
import re, json, sys

def clean(s):
    s = s.replace('\f', '\n').replace('­', '')
    return s

def join_lines(lines):
    out = ''
    for l in lines:
        l = l.strip()
        if not l:
            continue
        if out.endswith('-') and not out.endswith(' -') and re.match(r'[a-ząćęłńóśźż]', l):
            # dzielenie wyrazu? zostawiamy myślnik tylko gdy złożenie (np. wodorotlenkowo-wapniowy)
            out = out + l
        else:
            out = (out + ' ' + l) if out else l
    return re.sub(r'\s+', ' ', out).strip()

OPT_RE = re.compile(r'(?:(?<=\n)|(?<=\s))([A-E])\.\s*')

def split_options(body):
    """Znajdź ostatnią sekwencję A. B. C. D. E. (w tej kolejności)."""
    cands = [(m.start(), m.end(), m.group(1)) for m in OPT_RE.finditer(body)]
    # od końca: E, potem D przed nim itd.
    need = ['E', 'D', 'C', 'B', 'A']
    pos = len(body)
    picked = []
    for L in need:
        c = [x for x in cands if x[2] == L and x[1] <= pos]
        if not c:
            return None
        # preferuj kandydatów na początku linii
        line_start = [x for x in c if x[0] == 0 or body[x[0]-1] == '\n']
        x = (line_start or c)[-1]
        picked.append(x)
        pos = x[0]
    picked.reverse()
    stem = body[:picked[0][0]]
    opts = {}
    for i, (s, e, L) in enumerate(picked):
        end = picked[i+1][0] if i + 1 < 5 else len(body)
        opts[L.lower()] = body[e:end]
    return stem, opts

def norm_set(t):
    """'1,2,4.' -> '1, 2 i 4'; 'tylko 2.' bez zmian; 'wszystkie wymienione.' """
    t = t.strip().rstrip('.').strip()
    m = re.fullmatch(r'(\d+)(?:\s*,\s*(\d+))*', t.replace(' ', ''))
    if m and ',' in t:
        nums = [n for n in re.split(r'\s*,\s*', t.replace(' ', ''))]
        if nums != sorted(nums, key=int):
            return ', '.join(nums), 'sequence'
        return ', '.join(nums[:-1]) + ' i ' + nums[-1], 'set'
    return t, None

def process(block, part, num):
    body = clean(block)
    sp = split_options(body)
    if not sp:
        return {'part': part, 'num': num, 'error': 'options', 'raw': body}
    stem_raw, opts = sp
    stem_lines = stem_raw.split('\n')
    # rozbij na trzon i stwierdzenia
    trzon, stmts, cur = [], [], None
    for l in stem_lines:
        ls = l.strip()
        if re.match(r'^Prawidłowa odpowiedź to:?$', ls):
            continue
        m = re.match(r'^(\d+)\)\s*(.*)$', ls)
        if m:
            cur = [m.group(1), [m.group(2)]]
            stmts.append(cur)
        elif cur is not None and ls:
            cur[1].append(ls)
        elif ls:
            trzon.append(ls)
    trzon_t = join_lines(trzon)
    st = []
    for n, ls in stmts:
        t = join_lines(ls)
        t = re.sub(r'[;.,]\s*$', '', t).strip()
        st.append((int(n), t))
    options = []
    kinds = set()
    for L in 'abcde':
        t = join_lines(opts[L].split('\n'))
        t = re.sub(r'Prawidłowa odpowiedź to:?$', '', t).strip()
        if st:
            t2, k = norm_set(t)
            if k:
                kinds.add(k)
            t = t2
        t = t.rstrip()
        if t.endswith('.') and not re.search(r'\b(np|tzw|ok|m\.in|itp|itd|r|ż|wg|św)\.$', t):
            t = t[:-1]
        options.append({'id': L, 'text': t})
    text = trzon_t
    if st:
        text = trzon_t + '\n\n' + '\n'.join(f'{n}) {t}' for n, t in st)
    letter_ref = any(re.search(r'\b(odpowiedzi|odpowiedź)\s+[A-E]\b|\b[A-E] i [A-E]\b', o['text']) for o in options)
    return {
        'source_code': f'CEM-PED{part}-{num:03d}', 'part': part, 'num': num,
        'text': text, 'options': options,
        'kind': 'statement_set' if st else 'sba',
        'set_kind': sorted(kinds), 'n_statements': len(st),
        'letter_ref': letter_ref,
    }

def main():
    out = []
    p1 = open('pdf/p1raw.txt', encoding='utf-8').read()
    p1 = p1.split('Zmodyfikowano 01.06.2026', 1)[1]
    parts = re.split(r'\n\s*Pytanie nr (\d+)\s*\n', '\n' + p1)
    for i in range(1, len(parts), 2):
        out.append(process(parts[i+1], 1, int(parts[i])))
    p2 = open('pdf/p2raw.txt', encoding='utf-8').read()
    p2 = p2.split('Zmodyfikowano 01.06.2026.', 1)[1]
    parts = re.split(r'\n\s*Nr (\d+)\.\s*', '\n' + p2)
    for i in range(1, len(parts), 2):
        out.append(process(parts[i+1], 2, int(parts[i])))
    with open('kolejka/cem_raw.jsonl', 'w', encoding='utf-8') as f:
        for r in out:
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    errs = [r for r in out if 'error' in r]
    print('pytań:', len(out), 'błędów:', len(errs))
    for r in errs:
        print('ERR', r['part'], r['num'], r['raw'][:200])

if __name__ == '__main__':
    main()
