"""Notatka farmakologii v1 → szkic rozdziału ZENIT-MD v2 (bez przepisywania treści).

python3 convert.py plan                      → plan.json: grupowanie H2 → sekcje (≤ 12), do poprawki ręcznej
python3 convert.py build FARM-03 [...]       → content/farmakologia/podrecznik/FARM-03.md + ryciny

Zasady:
- „Jak się uczyć z tej notatki” wypada (meta o notatce i oznaczeniach, bez treści merytorycznej).
- Sekcja z jednego H2: H2 zostaje, H3 zostają, H4 → pogrubiony akapit.
- Sekcja z kilku H2: nowe H2 (tytuł z planu), dawne H2 → H3, dawne H3/H4 → pogrubiony akapit.
- „(s. N)” z nagłówków → osobna linia pod nagłówkiem (strony sekcji = zakres z nagłówków).
- ![podpis](plik.svg) → ::rycina{id} + wpis w content/ryciny/farmakologia.
- [!ZAPAMIETAJ] na początku sekcji: pierwszy ZAPAMIETAJ z sekcji, jeśli jest; inaczej znacznik TODO dla agenta.
"""
import json, re, shutil, sys, unicodedata
from pathlib import Path

REPO = Path('/home/claude/kursnaldek')
NOTES = REPO / 'content/farmakologia/notatki'
OUT = REPO / 'content/farmakologia/podrecznik'
FIG = REPO / 'content/ryciny/farmakologia'
PLAN = Path('/home/claude/audit/farma/plan.json')

TOPICS = {
    'FARM-01': ['W01a', 'W01b'], 'FARM-02': ['W02'], 'FARM-03': ['W03'], 'FARM-04': ['W04'], 'FARM-05': ['W05'],
    'FARM-06': ['W06'], 'FARM-07': ['W07'], 'FARM-08': ['W08'], 'FARM-09': ['W10'], 'FARM-10': ['W09'],
    'FARM-11': ['W12'], 'FARM-12': ['W11'], 'FARM-13': ['L02'], 'FARM-14': ['L03'], 'FARM-15': ['L04'],
    'FARM-16': ['L05'], 'FARM-17': ['L06'],
}
META_DROP = re.compile(r'^Jak się uczyć', re.I)
KEEP_ALONE = re.compile(r'^(Wielki obraz|Powtórka)', re.I)
PAGES = re.compile(r'\s*\(s\.\s*([0-9–\-, ]+)\)')
MAX_SECTIONS = 12


def note_file(block):
    return next((NOTES / block).glob('*.md'))


def split_front(text):
    m = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    front = {}
    for line in (m.group(1).splitlines() if m else []):
        if ':' in line:
            k, v = line.split(':', 1)
            front[k.strip()] = v.strip()
    return front, text[m.end():] if m else text


def h2_blocks(body):
    """[(tytuł, tekst bez linii H2)], pomija H1."""
    out, cur = [], None
    in_code = False
    for line in body.splitlines(keepends=True):
        if line.startswith('```'):
            in_code = not in_code
        if not in_code and line.startswith('## '):
            cur = [line[3:].strip(), []]
            out.append(cur)
        elif not in_code and line.startswith('# ') and cur is None:
            continue
        elif cur is not None:
            cur[1].append(line)
    return [(t, ''.join(b)) for t, b in out]


def words(t):
    return len(t.split())


def slugify(s):
    s = PAGES.sub('', s).replace('[B]', '')
    s = unicodedata.normalize('NFKD', s.replace('ł', 'l').replace('Ł', 'L'))
    s = ''.join(c for c in s if not unicodedata.combining(c)).lower()
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return '-'.join(s.split('-')[:6])[:60].strip('-') or 'sekcja'


def pages_of(title):
    nums = []
    for m in PAGES.finditer(title):
        for part in re.split(r'[,]', m.group(1)):
            r = [int(x) for x in re.findall(r'\d+', part)]
            nums += r
    return nums


def clean_title(title):
    return re.sub(r'\s+', ' ', PAGES.sub('', title)).strip()


def plan():
    out = {}
    for topic, blocks in TOPICS.items():
        items = []
        for b in blocks:
            _, body = split_front(note_file(b).read_text())
            for i, (t, txt) in enumerate(h2_blocks(body)):
                if META_DROP.match(t):
                    continue
                items.append({'block': b, 'h2': i, 'title': t, 'words': words(txt)})
        groups = [[it] for it in items]
        alone = lambda g: len(g) == 1 and KEEP_ALONE.match(g[0]['title'])
        while len(groups) > MAX_SECTIONS:
            best = None
            for k in range(len(groups) - 1):
                a, b = groups[k], groups[k + 1]
                if alone(a) or alone(b) or a[0]['block'] != b[-1]['block']:
                    continue
                w = sum(x['words'] for x in a + b)
                if best is None or w < best[0]:
                    best = (w, k)
            if best is None:
                break
            k = best[1]
            groups[k:k + 2] = [groups[k] + groups[k + 1]]
        secs = []
        used = set()
        for g in groups:
            title = clean_title(g[0]['title']) if len(g) == 1 else ' · '.join(clean_title(x['title']).replace(' [B]', '') for x in g)
            anchor = slugify(g[0]['title'])
            while anchor in used:
                anchor += '-2'
            used.add(anchor)
            secs.append({'anchor': anchor, 'title': title, 'parts': [[x['block'], x['h2']] for x in g],
                         'words': sum(x['words'] for x in g), 'h2': [x['title'] for x in g]})
        out[topic] = secs
    PLAN.write_text(json.dumps(out, ensure_ascii=False, indent=1))
    for t, s in out.items():
        print(t, len(s), [x['words'] for x in s])


def demote(txt, merged):
    lines, in_code = [], False
    for line in txt.splitlines(keepends=True):
        if line.startswith('```'):
            in_code = not in_code
        if not in_code and re.match(r'^#{3,6} ', line):
            level = len(line) - len(line.lstrip('#'))
            text = line.lstrip('#').strip()
            if level == 3 and not merged:
                lines.append(line)
            else:
                lines.append(f'**{text}**\n')
        else:
            lines.append(line)
    return ''.join(lines)


def figures(txt, topic, block, figs):
    def rep(m):
        cap, fname = m.group(1), m.group(2)
        src = NOTES / block / fname
        fid = f"{topic.lower()}-{slugify(Path(fname).stem)}"
        figs.append((fid, src, cap))
        return f'::rycina{{id="{fid}" tryb="podpisy"}}'
    return re.sub(r'^!\[([^\]]*)\]\(([^)]+\.svg)\)\s*$', rep, txt, flags=re.M)


def build(topic):
    secs = json.loads(PLAN.read_text())[topic]
    blocks = TOPICS[topic]
    parsed, fronts = {}, {}
    for b in blocks:
        front, body = split_front(note_file(b).read_text())
        fronts[b] = front
        parsed[b] = h2_blocks(body)
    figs, all_pages, parts_md = [], [], []
    for s in secs:
        merged = len(s['parts']) > 1
        pieces, pages = [], []
        for b, i in s['parts']:
            t, txt = parsed[b][i]
            pg = pages_of(t)
            pages += pg
            txt = figures(demote(txt, merged), topic, b, figs).strip('\n')
            pg_line = ''.join(m.group(0).strip() + ' ' for m in PAGES.finditer(t)).strip()
            if merged:
                pieces.append(f'### {clean_title(t)}\n\n' + (pg_line + '\n\n' if pg_line else '') + txt)
            else:
                pieces.append((pg_line + '\n\n' if pg_line else '') + txt)
        all_pages += pages
        body = '\n\n'.join(pieces)
        zap = re.search(r'^> \[!ZAPAMIETAJ\][^\n]*\n(?:>[^\n]*\n)+', body + '\n', re.M)
        head = zap.group(0).rstrip('\n') if zap else '> [!ZAPAMIETAJ]\n> TODO-ZAPAMIETAJ'
        strony = f' strony="{min(pages)}–{max(pages)}"' if pages else ''
        parts_md.append(f'::::sekcja{{#{s["anchor"]} waga=2{strony} hasla=""}}\n## {s["title"]}\n\n{head}\n\n{body}\n\n::pytanie{{id="TODO" rola="sekcja"}}\n::::\n')
    f0 = fronts[blocks[0]]
    title = f0.get('tytul', topic).strip('"')
    pages_all = f'{min(all_pages)}–{max(all_pages)}' if all_pages else ''
    zr = '; '.join(fronts[b].get('zrodlo', '').strip('"') for b in blocks)
    md = f'''---
id: farm-{topic.lower()}
temat: {topic}
przedmiot: farmakologia
tytul: "{title}"
slug: {slugify(title)}
wersja: 1.0.0
status: draft
recenzja: auto
recenzent: null
zrodlo: "{zr}"
strony: "{pages_all}"
tagi: []
przekierowania: []
---

# {title}

:::esencja
- TODO-ESENCJA
:::

''' + '\n'.join(parts_md)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{topic}.md').write_text(md)
    FIG.mkdir(parents=True, exist_ok=True)
    for fid, src, cap in figs:
        shutil.copy(src, FIG / f'{fid}.svg')
        (FIG / f'{fid}.json').write_text(json.dumps({
            'id': fid, 'plik': f'{fid}.svg', 'opis': cap, 'alt': cap, 'podpis': cap, 'pinezki': [], 'nakladki': [],
            'licencja': 'own', 'status': 'draft',
            'zrodlo': {'narzedzie': f'notatka farmakologii {src.parent.name} (v1)', 'merytorycznie': 'Olszanecki R. i wsp., Farmakologia, PZWL 2023'},
            'zamowienie': {'kategoria': 'schemat'}}, ensure_ascii=False, indent=2) + '\n')
    print(topic, len(secs), 'sekcji,', len(figs), 'rycin,', words(md), 'słów')


if __name__ == '__main__':
    if sys.argv[1] == 'plan':
        plan()
    else:
        for t in sys.argv[2:]:
            build(t)
