import re, glob, json, os, statistics as st, sys
from collections import Counter, defaultdict
ROOT = '/home/claude/audit/c'
SUBJ = ['BCH', 'FARM', 'ORT', 'PED', 'SLU']

FORBID = [r'\bLDEW\b', r'\bzenit', r'\baudyt', r'baz[aęyi] pyta', r'\bkluczow', r'w pytaniu nr', r'wyjaśnieni\w* pytani', r'\bdr\.? Maksym', r'\bMaksym']
SLOP = [r'warto pamiętać', r'warto zauważyć', r'należy podkreślić', r'należy pamiętać', r'istotne jest', r'podsumowując', r'w kontekście', r'odgrywa (kluczow|istotn|ważn)', r'nie tylko .{1,40}, ale (także|również)', r'co więcej', r'w praktyce klinicznej', r'jest to', r'pamiętaj, że']


def strip_fm(t):
    m = re.match(r'^---\n(.*?)\n---\n', t, re.S)
    return (m.group(1) if m else ''), (t[m.end():] if m else t)


def words(s):
    return re.findall(r'[A-Za-zÀ-žŁłŚśŻżŹźĆćŃńÓóĘęĄą0-9αβγδκμ₂₃⁺]+', s)


def prose_only(b):
    out = []
    for ln in b.split('\n'):
        s = ln.strip()
        if not s or s.startswith(('#', '|', ':::', '::', '<!--', '```')):
            continue
        s = re.sub(r'^>\s*(\[![A-Z]+\][^\n]*)?', '', s).strip()
        s = re.sub(r'^([-*]|\d+\.)\s+', '', s)
        if s:
            out.append(s)
    return out


def analyze(path, subj):
    t = open(path, encoding='utf-8').read()
    fm, b = strip_fm(t)
    r = {'file': os.path.basename(path), 'subj': subj}
    r['fm_status'] = (re.search(r'^status:\s*(\S+)', fm, re.M) or [None, None])[1]
    r['fm_recenzja'] = (re.search(r'^recenzja:\s*(\S+)', fm, re.M) or [None, None])[1]
    r['fm_strony'] = (re.search(r'^strony:\s*"?([^"\n]+)', fm, re.M) or [None, None])[1]
    r['zrodlo'] = (re.search(r'^zrodlo:\s*"?([^\n]+)', fm, re.M) or [None, ''])[1][:300]
    r['words'] = len(words(b))
    r['h1'] = len(re.findall(r'^# ', b, re.M))
    r['h2'] = len(re.findall(r'^## ', b, re.M))
    r['h3'] = len(re.findall(r'^### ', b, re.M))
    r['h4plus'] = len(re.findall(r'^####', b, re.M))
    es = re.search(r':::esencja\n(.*?)\n:::', b, re.S)
    r['esencja_pts'] = len(re.findall(r'^- ', es.group(1), re.M)) if es else 0
    r['esencja_chars'] = len(es.group(1)) if es else 0
    secs = re.findall(r'::::sekcja\{([^}]*)\}\n(.*?)\n::::(?!:)', b, re.S)
    r['sections'] = len(secs)
    sw, bad_first, no_q, wts = [], 0, 0, Counter()
    for attrs, body in secs:
        w = re.search(r'waga=(\d)', attrs)
        wts[w.group(1) if w else '?'] += 1
        bb = re.sub(r':::poglebienie.*?\n:::', '', body, flags=re.S)
        sw.append(len(words(bb)))
        lines = [l for l in body.split('\n') if l.strip()]
        if len(lines) < 2 or not lines[0].startswith('## ') or not lines[1].startswith('> [!ZAPAMIETAJ]'):
            bad_first += 1
        if 'rola="sekcja"' not in body:
            no_q += 1
    r['sec_words'] = sw
    r['sec_short'] = sum(1 for x in sw if x < 300)
    r['sec_long'] = sum(1 for x in sw if x > 1200)
    r['sec_bad_head'] = bad_first
    r['sec_no_q'] = no_q
    r['weights'] = dict(wts)
    q = re.findall(r'::pytanie\{id="([^"]+)" rola="([^"]+)"', b)
    r['q_ids'] = [x[0] for x in q]
    rc = Counter(x[1] for x in q)
    r['q_pretest'], r['q_sekcja'], r['q_zamyk'] = rc['pretest'], rc['sekcja'], rc['zamykajacy']
    r['q_dup'] = len(q) - len(set(x[0] for x in q))
    for k, pat in {
        'zapamietaj': r'\[!ZAPAMIETAJ\]', 'lancuch': r'\[!LANCUCH\]', 'pulapka_c': r'\[!PULAPKA\]', 'pulapka_d': r':::pulapka',
        'analogia': r'\[!ANALOGIA\]', 'poza': r'\[!POZA\]', 'sprawdz': r'\[!SPRAWDZ\]', 'wytlumacz': r':::wytlumacz',
        'poglebienie': r':::poglebienie', 'aktualizacja': r':::aktualizacja', 'roznicowanie': r':::roznicowanie',
        'rycina': r'::rycina\{', 'algorytm': r'::algorytm\{', 'widget': r'::widget\{', 'h_link': r':h\[', 'lek_link': r':lek\[',
        'przypis': r':przypis\[', 'B': r'\[B\]', 'pages': r'\(s\. ?\d', 'tables': r'^\|[-: |]+\|$', 'notatka_left': r'<!-- ?NOTATKA',
        'katex': r'\$[^$\n]+\$', 'mermaid': r'```mermaid', 'html': r'<(div|span|br|table|img)\b',
    }.items():
        r[k] = len(re.findall(pat, b, re.M))
    r['fig_ids'] = re.findall(r'::rycina\{id="([^"]+)"', b)
    r['hasla_slugs'] = sum([a.split(',') for a in re.findall(r'hasla="([^"]*)"', b)], [])
    pro = prose_only(b)
    sents = []
    for p in pro:
        for s in re.split(r'(?<=[.!?])\s+(?=[A-ZŁŚŻŹĆŃÓĘĄ])', p):
            n = len(words(s))
            if n >= 3:
                sents.append(n)
    r['sent_n'] = len(sents)
    r['sent_avg'] = round(st.mean(sents), 1) if sents else 0
    r['sent_gt25'] = round(100 * sum(1 for x in sents if x > 25) / max(1, len(sents)), 1)
    r['sent_gt35'] = round(100 * sum(1 for x in sents if x > 35) / max(1, len(sents)), 1)
    prose = '\n'.join(pro)
    pul = ' '.join(re.findall(r':::pulapka.*?\n:::', b, re.S) + re.findall(r'> \[!PULAPKA\].*?(?:\n(?!>)|$)', b, re.S))
    r['egzamin_outside'] = len(re.findall(r'egzamin', prose, re.I)) - len(re.findall(r'egzamin', pul, re.I))
    r['forbidden'] = {p: len(re.findall(p, prose, re.I)) for p in FORBID if re.findall(p, prose, re.I)}
    r['slop'] = {p: len(re.findall(p, prose, re.I)) for p in SLOP if re.findall(p, prose, re.I)}
    r['podrecznik_word'] = len(re.findall(r'podręczni', prose, re.I))
    r['notatk_word'] = len(re.findall(r'\bnotatk', prose, re.I))
    r['wejsciowk'] = len(re.findall(r'wejściówk|kolokwi|zaliczeni', prose, re.I))
    r['ty_forms'] = len(re.findall(r'\b\w+(esz|isz|ysz|asz)\b', prose))
    r['ty_per_1k'] = round(1000 * r['ty_forms'] / max(1, r['words']), 1)
    r['emdash'] = prose.count('—')
    r['endash'] = prose.count(' – ')
    r['qid_leak'] = len(re.findall(r'\b(bch|bchl|cem|ped|ort|orto|slu|farm)-[a-z0-9-]*\d{3,}\b', prose))
    r['en_words'] = len(re.findall(r'\b(the|and|of|with|which|is)\b', prose))
    r['todo'] = len(re.findall(r'TODO|TBD|\?\?\?|\[brak|XXX|lorem', b))
    pages = [int(x) for x in re.findall(r'\(s\. ?(\d+)', b)]
    if r['fm_strony'] and pages:
        m = re.findall(r'\d+', r['fm_strony'])
        if len(m) >= 2:
            lo, hi = int(m[0]), int(m[-1])
            r['pages_out'] = sum(1 for p in pages if p < lo or p > hi)
    r['dots_pct_para'] = round(100 * r['B'] / max(1, len(pro)), 1)
    r['para_n'] = len(pro)
    return r


rows = []
for s in SUBJ:
    for f in sorted(glob.glob(f'{ROOT}/{s}/*.md')):
        rows.append(analyze(f, s))
json.dump(rows, open('/home/claude/audit/rows.json', 'w'), ensure_ascii=False, indent=1)

keys = ['words', 'sections', 'h2', 'h3', 'h4plus', 'esencja_pts', 'zapamietaj', 'lancuch', 'pulapka_c', 'pulapka_d', 'analogia', 'poza', 'sprawdz', 'wytlumacz', 'poglebienie', 'aktualizacja', 'roznicowanie', 'rycina', 'algorytm', 'widget', 'h_link', 'lek_link', 'przypis', 'B', 'pages', 'tables', 'katex', 'q_pretest', 'q_sekcja', 'q_zamyk', 'sec_short', 'sec_long', 'sec_bad_head', 'sec_no_q', 'egzamin_outside', 'podrecznik_word', 'notatk_word', 'wejsciowk', 'emdash', 'qid_leak', 'todo', 'notatka_left', 'html', 'mermaid', 'pages_out']
print('SUBJ', *keys, sep='\t')
for s in SUBJ:
    R = [r for r in rows if r['subj'] == s]
    print(s, *[sum(r.get(k, 0) or 0 for k in keys)], sep='\t') if False else None
    agg = {k: sum((r.get(k, 0) or 0) for r in R) for k in keys}
    print(f"\n## {s}  chapters={len(R)}")
    print('  ', {k: v for k, v in agg.items()})
    W = agg['words']
    print('   per10k words:', {k: round(10000 * agg[k] / W, 1) for k in ['zapamietaj', 'lancuch', 'pulapka_c', 'pulapka_d', 'analogia', 'poza', 'sprawdz', 'wytlumacz', 'poglebienie', 'rycina', 'h_link', 'B', 'tables', 'roznicowanie', 'algorytm']})
    print('   sent_avg', round(st.mean(r['sent_avg'] for r in R), 1), 'gt25%', round(st.mean(r['sent_gt25'] for r in R), 1), 'gt35%', round(st.mean(r['sent_gt35'] for r in R), 1), 'ty/1k', round(st.mean(r['ty_per_1k'] for r in R), 1), 'dots%para', round(st.mean(r['dots_pct_para'] for r in R), 1))
    sw = sum([r['sec_words'] for r in R], [])
    if sw:
        print('   sec words median', st.median(sw), 'min', min(sw), 'max', max(sw))
    fb = Counter(); sl = Counter()
    for r in R:
        fb.update(r['forbidden']); sl.update(r['slop'])
    print('   forbidden', dict(fb)); print('   slop', dict(sl))
    print('   status', Counter((r['fm_status'], r['fm_recenzja']) for r in R))
    for r in R:
        print(f"    {r['file']:<8} w={r['words']:>6} sec={r['sections']:>2} es={r['esencja_pts']}/{r['esencja_chars']} q={r['q_pretest']}/{r['q_sekcja']}/{r['q_zamyk']} ryc={r['rycina']:>3} B={r['B']:>3} short={r['sec_short']} long={r['sec_long']} badhead={r['sec_bad_head']} noq={r['sec_no_q']} sent={r['sent_avg']} gt25={r['sent_gt25']} egz={r['egzamin_outside']} podr={r['podrecznik_word']} h4={r['h4plus']} pout={r.get('pages_out')}")
