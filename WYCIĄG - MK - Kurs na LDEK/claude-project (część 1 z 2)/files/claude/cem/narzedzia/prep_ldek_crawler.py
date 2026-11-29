import json, glob, re, html, os, sys
SRC = "/mnt/user-data/uploads/Ldeki i LDEPy/cem_ldek_tools/cem_ldek"
SUP = str.maketrans("0123456789+-−()", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁽⁾")
SUB = str.maketrans("0123456789+-()", "₀₁₂₃₄₅₆₇₈₉₊₋₍₎")

def html_to_text(h):
    if h is None: return ""
    h = re.sub(r'<sup>(.*?)</sup>', lambda m: (re.sub('<[^>]+>','',m.group(1)).translate(SUP) if re.fullmatch(r'[0-9+\-−()]+', re.sub('<[^>]+>','',m.group(1))) else '^'+re.sub('<[^>]+>','',m.group(1))), h, flags=re.S|re.I)
    h = re.sub(r'<sub>(.*?)</sub>', lambda m: (re.sub('<[^>]+>','',m.group(1)).translate(SUB) if re.fullmatch(r'[0-9+\-()]+', re.sub('<[^>]+>','',m.group(1))) else '_'+re.sub('<[^>]+>','',m.group(1))), h, flags=re.S|re.I)
    h = re.sub(r'<br\s*/?>', '\n', h, flags=re.I)
    h = re.sub(r'</p>\s*<p[^>]*>', '\n', h, flags=re.I)
    h = re.sub(r'<img[^>]*>', '', h, flags=re.I)
    h = re.sub(r'<[^>]+>', '', h)
    t = html.unescape(h)
    t = t.replace(' ', ' ').replace('\xa0', ' ').replace('​','')
    t = re.sub(r'[ \t]+', ' ', t)
    t = '\n'.join(l.strip() for l in t.split('\n'))
    t = re.sub(r'\n{3,}', '\n\n', t).strip()
    return t

POT = re.compile(r'\s*Prawidłowa odpowiedź to\s*:?\s*$', re.I)

def clean_stem(r):
    t = html_to_text(r.get('stem_html') or r.get('stem'))
    t = POT.sub('', t).rstrip()
    lines = t.split('\n')
    out=[]; first_item=True
    for l in lines:
        if re.match(r'^\d+\)\s', l):
            l = re.sub(r'[;,]\s*$', '', l)
            l = re.sub(r'\.\s*$', '', l) if not re.search(r'\b(?:np|itp|itd|tzw|ok|r|godz|min|mg|ml)\.$', l) else l
            if first_item and out and out[-1] != '':
                out.append('')
            first_item=False
        out.append(l)
    return '\n'.join(out).strip()

def clean_opt(s):
    t = html_to_text(s)
    t = re.sub(r'\s*\.\s*$', '', t) if not re.search(r'\b(?:np|itp|itd|tzw|ok)\.$', t) else t
    return t.strip()

sessions=[]; items_all={}
for f in sorted(glob.glob(SRC+'/LDEK_*.jsonl')):
    name = os.path.basename(f)[:-6]
    rows=[json.loads(l) for l in open(f)]
    y=rows[0]['session_year']; s=rows[0]['session_season']
    items=[]
    for r in sorted(rows, key=lambda r:r['question_no']):
        opts = r.get('options_html') or r['options']
        key = (r.get('correct_raw') or '').strip().upper()
        voided = key not in list('ABCDE')
        comments=[]
        for c in r.get('currency_comments') or []:
            for part in re.split(r'(?=Uwaga \d+:)', re.sub(r'\s+',' ', c.get('text') or '').strip()):
                part=part.strip()
                if part: comments.append(part)
        st = r.get('stats') or {}
        items.append({
            'number': r['question_no'],
            'text': clean_stem(r),
            'options': [{'id': k.lower(), 'text': clean_opt(opts[k])} for k in sorted(opts)],
            'correct_option_id': None if voided else key.lower(),
            'is_voided': voided,
            'cem_question_id': str(r.get('cem_question_id') or ''),
            'stats': {'pct': {k.lower(): v for k,v in (st.get('pct') or {}).items()},
                      'rpbi': {k.lower(): v for k,v in ((st.get('rpbi') or (st.get('extra_columns') or {}).get('rpbi')) or {}).items()},
                      'difficulty_index': st.get('difficulty_index'),
                      'discrimination_index': st.get('discrimination_index')},
            'comments': comments,
            'images': [i.get('local_path') for i in r.get('images') or []],
        })
    sessions.append({'name':name,'year':y,'season':s,'cem_sesja':rows[0]['cem_sesja']})
    items_all[name]=items
json.dump({'sessions':sessions,'items':items_all}, open('ldek_clean.json','w'), ensure_ascii=False)
print(len(sessions), sum(len(v) for v in items_all.values()))
it = items_all['LDEK_2025_jesien'][0]; print(json.dumps(it, ensure_ascii=False, indent=1)[:1500])
print(sum(1 for v in items_all.values() for i in v if i['is_voided']), 'uniewaznionych')
print(sum(1 for v in items_all.values() for i in v if i['images']), 'z obrazkami')
