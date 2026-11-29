"""Zamiana 'podręcznik' (zewnętrzna książka) na autora. Tryb: propose (wypisuje propozycje) / apply.
Nadpisania ręczne: overrides.json {"plik:linia": "nowa linia"}.
"""
import re, sys, json

MODE = sys.argv[1]
data = json.load(open('/home/claude/czysta-ch/podr.json'))
try:
    OVR = json.load(open('/home/claude/czysta-ch/overrides.json'))
except FileNotFoundError:
    OVR = {}

AUT = {
    'chir': dict(N='Rahnama', G='Rahnamy', D='Rahnamie', A='Rahnamę', I='Rahnamą', L='Rahnamie'),
    'orto': dict(N='Karłowska', G='Karłowskiej', D='Karłowskiej', A='Karłowską', I='Karłowską', L='Karłowskiej'),
}
KS = {'': 'książka', 'a': 'książki', 'u': 'książce', 'iem': 'książką', 'owi': 'książce'}
PL = {'i': 'opracowania', 'ów': 'opracowań', 'ach': 'opracowaniach', 'ami': 'opracowaniami', 'om': 'opracowaniom'}
PROT = [r'\[!POZA\] Poza podr[eę]cznikiem', r'Zarys współczesnej ortodoncji\. Podręcznik dla studentów i lekarzy dentystów']
ACC_PREV = {'przez', 'na', 'za', 'o', 'koryguje', 'poprawia', 'cytuje', 'uzupełnia', 'przytacza', 'zastępuje', 'aktualizuje'}


def cap(s, like):
    return s[0].upper() + s[1:] if like[0].isupper() else s


def transform(line, a):
    flags = []
    holds = {}
    for i, p in enumerate(PROT):
        for m in re.finditer(p, line):
            k = f'\x00{i}{len(holds)}\x00'
            holds[k] = m.group(0)
            line = line.replace(m.group(0), k, 1)

    def named(m):
        flags.append('NAZW')
        return cap(KS[m.group(2) or ''], m.group(1) + 'x')
    line = re.sub(r'\b([Pp])odręcznik(a|u|iem|owi)?(?=\s+(?:[A-ZŁŚŻ][a-ząćęłńóśźż\-]+(?:a|ego|iego|ów|y|i|e)\b))', named, line)

    def plural(m):
        flags.append('MN')
        return cap(PL[m.group(2)], m.group(1) + 'x')
    line = re.sub(r'\b([Pp])odręcznik(i|ów|ach|ami|om)\b', plural, line)

    def adj(m):
        flags.append('PRZYM')
        return m.group(0)
    line = re.sub(r'\b[Pp]odręcznikow\w+', adj, line)

    B = r'(?:\s+bazow(?:y|ego|ym|emu))?'
    line = re.sub(r'\b([Ww])edług podręcznika' + B + r'\b', lambda m: m.group(1) + 'edług ' + a['G'], line)
    line = re.sub(r'\b([Ww]) podręczniku' + B + r'\b', lambda m: cap('u', m.group(1)) + ' ' + a['G'], line)
    line = re.sub(r'\b([Ss])poza podręcznika' + B + r'\b', lambda m: (flags.append('SPOZA'), m.group(1) + 'poza książki ' + a['G'])[1], line)
    line = re.sub(r'\b([Zz]) podręcznikiem' + B + r'\b', lambda m: m.group(1) + ' ' + a['I'], line)
    line = re.sub(r'\b([Zz]) podręcznika' + B + r'\b', lambda m: (flags.append('Z'), cap('u', m.group(1)) + ' ' + a['G'])[1], line)
    line = re.sub(r'\b([Dd]o|[Oo]d) podręcznika' + B + r'\b', lambda m: (flags.append('DO/OD'), m.group(1) + ' ' + a['G'])[1], line)
    line = re.sub(r'\b[Pp]odręcznikowi\b', lambda m: (flags.append('CELOWNIK'), a['D'])[1], line)
    line = re.sub(r'\b[Pp]odręcznikiem' + B + r'\b', lambda m: (flags.append('NARZ'), a['I'])[1], line)
    line = re.sub(r'\b[Pp]odręcznika' + B + r'\b', lambda m: a['G'], line)
    line = re.sub(r'\b[Pp]odręczniku' + B + r'\b', lambda m: (flags.append('MIEJSC'), a['L'])[1], line)

    def nom(m):
        prev = line[:m.start()].split()
        pw = re.sub(r'\W', '', prev[-1]).lower() if prev else ''
        if pw in ACC_PREV:
            flags.append('BIERNIK?')
            return a['A']
        return a['N']
    line = re.sub(r'\b[Pp]odręcznik' + r'(?:\s+bazowy)?\b', nom, line)
    for k, v in holds.items():
        line = line.replace(k, v)
    return line, flags


res = []
for o in data:
    a = AUT['orto' if o['f'].startswith('ortodoncja') else 'chir']
    new, fl = transform(o['t'], a)
    key = f"{o['f']}:{o['n']}"
    if key in OVR:
        new, fl = OVR[key], ['RECZNIE']
    res.append((o, new, fl))

if MODE == 'propose':
    for o, new, fl in res:
        # wycinki wokół zmian
        old = o['t']
        import difflib
        sm = difflib.SequenceMatcher(None, old, new, autojunk=False)
        parts = []
        for tag, i1, i2, j1, j2 in sm.get_opcodes():
            if tag != 'equal':
                parts.append(f"…{new[max(0,j1-45):j2+35]}…")
        print(f"{o['f']}:{o['n']} [{','.join(fl)}] " + ' ‖ '.join(parts))
elif MODE == 'apply':
    files = {}
    for o, new, fl in res:
        files.setdefault(o['f'], []).append((o, new))
    for f, items in files.items():
        lines = open(f, encoding='utf-8').read().split('\n')
        for o, new in items:
            assert lines[o['n'] - 1] == o['t'], (f, o['n'])
            lines[o['n'] - 1] = new
        open(f, 'w', encoding='utf-8').write('\n'.join(lines))
    print('zastosowano', len(res), 'linii w', len(files), 'plikach')
