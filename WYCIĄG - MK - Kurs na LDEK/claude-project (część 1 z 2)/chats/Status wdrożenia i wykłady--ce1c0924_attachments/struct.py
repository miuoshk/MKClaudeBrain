"""Strukturalne czyszczenie haseł: id pytań w części publicznej, Źródła, linia w Uwagach.
Użycie: python3 struct.py [--write] <katalog_hasel>...
"""
import re, sys, glob, collections

WRITE = '--write' in sys.argv
roots = [a for a in sys.argv[1:] if not a.startswith('--')]
ED = '## Uwagi redakcyjne (nie do publikacji)'
QID = r'(?:cem-[a-z]\d{2}s\d-\d{3}|[a-z]{2,4}-\d{2}-\d{3})'
IDS = QID + r'(?:(?:,\s*|\s+i\s+|\s+oraz\s+)' + QID + r')*'
QID_RE = re.compile(r'\b' + QID + r'\b')

# nawiasy z wyjaśnieniami
PAREN = re.compile(r'\s?\((?:z\s+)?(?:wyjaśnie(?:nie|nia|ń)|według wyjaśnie(?:nia|ń))\s+(?:pytania|pytań)(?:\s+z\s+puli|\s+puli)?(?:[\s:]+' + IDS + r')?\)')
PREFIX = re.compile(r'Z wyjaśnień pytań \(' + IDS + r'\):\s*')

stats = collections.Counter()
report = []

BOOKS = [
    (re.compile(r'^- Rahnama M\. \(red\.\), Chirurgia stomatologiczna i szczękowo-twarzowa(?:, (t\. [0-9–]+))?,'),
     lambda m: '- Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, ' + (m.group(1) + ', ' if m.group(1) else '') + 'PZWL Wydawnictwo Lekarskie, Warszawa 2024.'),
    (re.compile(r'^- Karłowska I\. \(red\.(?: nauk\.)?\), Zarys współczesnej ortodoncji'),
     lambda m: '- Karłowska I. (red.), Zarys współczesnej ortodoncji. Podręcznik dla studentów i lekarzy dentystów, PZWL, Warszawa 2016.'),
]


def clean_other_source(l):
    """Pozycja inna niż książka bazowa: bez stron, bez adnotacji redakcyjnych."""
    o = l
    l = re.sub(r',?\s*(?:za|według)\s+blok(?:iem|ami)\s+(?:aktualizacji|pogłębienia|aktualizacji i pogłębienia)(?:\s+rozdziału)?(?:\s*\(s\.[^)]*\))?', '', l)
    l = re.sub(r'\s*\((?:przytoczone w rozdziale|link z rozdziału|cytowane w rozdziale|za rozdziałem)[^)]*\)', '', l)
    l = re.sub(r',?\s*\bs\.\s*[0-9–\-, ]+(?=[.;)]|$)', '', l)
    l = re.sub(r'\s*\(s\.\s*[0-9–\-, ]+\)', '', l)
    l = re.sub(r'\s+', ' ', l).rstrip()
    l = re.sub(r'[,;]\s*\.$', '.', l)
    if not l.endswith('.'):
        l += '.'
    return l


def process(path):
    t = open(path, encoding='utf-8').read()
    orig = t
    assert t.startswith('---\n')
    end = t.index('\n---\n', 4) + 5
    fm, body = t[:end], t[end:]
    if ED in body:
        pub, ed = body.split(ED, 1)
        ed = ED + ed
    else:
        pub, ed = body, ''
    ids = []

    # Źródła
    if '\n## Źródła\n' in '\n' + pub:
        pre, src = pub.split('## Źródła\n', 1)
        lines = src.split('\n')
        out = []
        seen = set()
        tail = []
        for i, l in enumerate(lines):
            s = l.strip()
            if not s:
                continue
            if not s.startswith('- '):
                # nie-lista: koniec sekcji Źródeł? zachowaj resztę bez zmian
                tail = lines[i:]
                break
            if s.startswith('- Wyjaśnienia pytań') or s.startswith('- Wyjaśnienie pytania'):
                ids += QID_RE.findall(s); stats['zrodla_wyjasnienia'] += 1; continue
            if s.startswith('- Rozdział podręcznika Kurs na LDEK'):
                stats['zrodla_rozdzial'] += 1; continue
            new = None
            for rx, fn in BOOKS:
                m = rx.match(s)
                if m:
                    new = fn(m); break
            if new is None:
                s2 = re.sub(r'\.?\s*Rozdział podręcznika Kurs na LDEK.*$', '', s)
                new = clean_other_source(s2)
            if new != s:
                stats['zrodla_linie_zmienione'] += 1
            if QID_RE.search(new):
                report.append(f'QID w zrodle: {path}: {new}')
            if new not in seen:
                seen.add(new); out.append(new)
            else:
                stats['zrodla_duplikaty'] += 1
        # kolejność: książki bazowe najpierw
        out.sort(key=lambda x: 0 if x.startswith(('- Rahnama', '- Karłowska')) else 1)
        newsrc = '\n' + '\n'.join(out) + '\n\n'
        if tail:
            newsrc += '\n'.join(tail).strip('\n') + '\n\n'
            report.append(f'TAIL w Źródłach: {path}')
        pub = pre + '## Źródła\n' + newsrc
    else:
        report.append(f'brak Źródeł: {path}')

    # nawiasy w treści
    def rep(m):
        ids.extend(QID_RE.findall(m.group(0)))
        stats['nawiasy'] += 1
        return ''
    pub = PAREN.sub(rep, pub)
    pub = PREFIX.sub(lambda m: (ids.extend(QID_RE.findall(m.group(0))), stats.__setitem__('prefiksy', stats['prefiksy'] + 1), '')[2], pub)
    # nagłówki
    pub, n = re.subn(r'^## Z wyjaśnień pytań\s*$', '## Uzupełnienia', pub, flags=re.M); stats['naglowki'] += n
    # sprzątanie: ". ." / " ." / "( " itp.
    pub = re.sub(r' +([.,;:])', r'\1', pub)
    # wielka litera po usunięciu prefiksu
    pub = re.sub(r'^([a-ząćęłńóśźż])', lambda m: m.group(1), pub, flags=re.M)

    if ids:
        uniq = []
        for i in ids:
            if i not in uniq:
                uniq.append(i)
        line = '- Fakty z wyjaśnień pytań: ' + ', '.join(uniq) + '.'
        if not ed:
            ed = ED + '\n\n'
        if '- Fakty z wyjaśnień pytań:' not in ed:
            ed = ed.rstrip('\n') + '\n' + line + '\n'
    body2 = pub + ed
    new = fm + body2
    if new != orig:
        stats['pliki_zmienione'] += 1
        if WRITE:
            open(path, 'w', encoding='utf-8').write(new)


for r in roots:
    for f in sorted(glob.glob(r + '/**/*.md', recursive=True)):
        if f.endswith('_lista.md'):
            continue
        process(f)
print(dict(stats))
print('\n'.join(report))
