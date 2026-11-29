#!/usr/bin/env python3
"""parsed/*.jsonl -> base/all.jsonl (konwencja bazy: trzon + stwierdzenia w liniach, opcje a–e bez kropek)."""
import json, re, glob

SUBJ = {'ZPU': 'zdrowie publiczne', 'MRA': 'medycyna ratunkowa', 'ORZ': 'orzecznictwo', 'BIO': 'bioetyka i prawo medyczne'}
ABBR = re.compile(r'(\b(itp|itd|np|tzw|r|ok|in|św|al|tj|ust|pkt|art|zm|cyt|godz|mies|tyg|wg|m\.in)\.|\.\.\.)$', re.I)
IMAGES = {'CEM-MRA1-015': 'mra-000.jpg', 'CEM-MRA1-028': 'mra-001.jpg', 'CEM-MRA1-049': 'mra-002.jpg'}


def fix_quotes(s):
    # "abc" -> „abc”
    out, open_ = [], True
    for ch in s:
        if ch == '"':
            out.append('„' if open_ else '”'); open_ = not open_
        else:
            out.append(ch)
    return ''.join(out)


def resplit(opts):
    if len(opts) == 5:
        return opts
    joined = ' '.join(f"{k.upper()}. {v}" for k, v in sorted(opts.items()))
    parts = re.split(r'(?:^|\s)([A-E])\.\s', ' ' + joined)
    o = {parts[i].lower(): parts[i + 1].strip() for i in range(1, len(parts), 2)}
    assert list(o) == list('abcde'), o
    return o


def fmt_set(t):
    s = t.strip().rstrip('.').strip()
    m = re.fullmatch(r'(tylko\s+)?(\d+(?:\s*,\s*\d+)*)', s)
    if not m:
        return None
    nums = [n.strip() for n in m.group(2).split(',')]
    if m.group(1):
        return 'tylko ' + ', '.join(nums) if len(nums) == 1 else None
    if len(nums) == 1:
        return 'tylko ' + nums[0]
    return ', '.join(nums[:-1]) + ' i ' + nums[-1]


def clean_opt(t):
    t = fix_quotes(re.sub(r'\s+', ' ', t).strip())
    fs = fmt_set(t)
    if fs:
        return fs, True
    if t.lower().rstrip('.') in ('wszystkie wymienione', 'wszystkie wymienione odpowiedzi są prawidłowe'):
        return t.rstrip('.'), True
    if t.endswith('.') and not ABBR.search(t):
        t = t[:-1]
    return t, False


rows = []
for f in sorted(glob.glob('/home/claude/parsed/*.jsonl')):
    for l in open(f, encoding='utf-8'):
        r = json.loads(l)
        r['options'] = resplit(r['options'])
        stem_lines = [fix_quotes(s) for s in r['stem_lines']]
        intro, stmts = [], []
        for s in stem_lines:
            if re.match(r'^\d+\)\s', s):
                stmts.append(s)
            elif stmts:
                stmts[-1] += ' ' + s  # kontynuacja po stwierdzeniach (rzadkie)
            else:
                intro.append(s)
        text = ' '.join(intro)
        if stmts:
            text += '\n\n' + '\n'.join(stmts)
        opts, sets = [], []
        for k in 'abcde':
            t, is_set = clean_opt(r['options'][k])
            opts.append({'id': k, 'text': t})
            sets.append(is_set)
        is_ss = bool(stmts) and all(sets)
        alltext = ' '.join(o['text'] for o in opts).lower()
        no_shuffle = bool(re.search(r'wszystk|żadn|\b[a-e] i [a-e]\b|odpowiedzi [a-e]\b|\b[A-E]\s*(i|oraz)\s*[A-E]\b', alltext + ' ' + ' '.join(o['text'] for o in opts)))
        subj = r['code'].split('-')[1][:3]
        rows.append({'code': r['code'], 'subject': subj, 'text': text, 'options': opts,
                     'statement_set_candidate': is_ss, 'disable_option_shuffle': no_shuffle,
                     'image': IMAGES.get(r['code'])})

with open('/home/claude/base/all.jsonl', 'w', encoding='utf-8') as o:
    for r in rows:
        o.write(json.dumps(r, ensure_ascii=False) + '\n')
from collections import Counter
print(len(rows), Counter(r['subject'] for r in rows), 'SS', sum(r['statement_set_candidate'] for r in rows),
      'noshuffle', sum(r['disable_option_shuffle'] for r in rows))
