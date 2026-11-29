"""Buduje /home/claude/farma/blocks/<NOTA>/material.txt i priorytety.txt."""
import re, os, glob, csv, io, json

BOOK = '/home/claude/audit/book'
OUT = '/home/claude/farma/blocks'
chapters = {}
for f in glob.glob(BOOK + '/*.txt'):
    n = int(os.path.basename(f).split('.')[0])
    chapters[n] = open(f, encoding='utf-8').read().split('\n')

HEAD = re.compile(r'^##\s+(\d+(?:\.\d+)*)\.\s')

def whole(ch):
    return '\n'.join(chapters[ch])

def section(ch, sec):
    L = chapters[ch]
    start = None
    for i, l in enumerate(L):
        m = HEAD.match(l)
        if m and m.group(1) == sec:
            start = i; break
    assert start is not None, (ch, sec)
    end = len(L)
    for j in range(start + 1, len(L)):
        m = HEAD.match(L[j])
        if m and not (m.group(1) + '.').startswith(sec + '.'):
            end = j; break
    page = ''
    for k in range(start, -1, -1):
        mm = re.findall(r'\[s\.\d+\]', L[k])
        if mm:
            page = mm[-1]; break
    return (page + '\n' if page else '') + '\n'.join(L[start:end])

def S(ch, *secs):
    return [(ch, s) for s in secs]

NOTES = {
    'W01a': ('W01', 'FARM-01', 'Farmakologia ogólna I: leki, farmakodynamika, farmakokinetyka, TDM', [1, 2, 35, 43]),
    'W01b': ('W01', 'FARM-01', 'Farmakologia ogólna II: zmienność odpowiedzi, farmakogenetyka, wiek, ciąża, działania niepożądane, interakcje', [36, 37, 38, 39, 40, 41, 42]),
    'W03': ('W03', 'FARM-03', 'NLPZ, leki przeciwbólowe, opioidy, leki przeciwreumatyczne i przeciwdnawe', S(4, '4.8', '4.9', '4.10', '4.11') + S(15, '15.4')),
    'W04': ('W04', 'FARM-04', 'Leki autonomicznego układu nerwowego', [3]),
    'W05': ('W05', 'FARM-05', 'Niedokrwistości, płytki krwi, krzepnięcie', [20, 21, 22]),
    'W06': ('W06', 'FARM-06', 'Diuretyki, leki układu moczowego, blokery kanałów wapniowych, nadciśnienie', [19] + S(24, '24.2', '24.3', '24.4', '24.5')),
    'W07': ('W07', 'FARM-07', 'Niewydolność serca, choroba wieńcowa, arytmie, lipidy', S(24, '24.1', '24.6', '24.7', '24.8', '24.9', '24.10')),
    'W08': ('W08', 'FARM-08', 'Psychofarmakologia: leki przeciwpsychotyczne, przeciwdepresyjne, nasenne, uzależnienia', S(15, '15.2', '15.6', '15.7', '15.13')),
    'W09': ('W09', 'FARM-10', 'Padaczka, choroba Parkinsona, otępienia, choroby neurodegeneracyjne', S(15, '15.3', '15.8', '15.9', '15.10')),
    'W10': ('W10', 'FARM-09', 'Znieczulenie miejscowe i ogólne, leki zwiotczające', S(14, '14.1', '14.2') + S(15, '15.5', '15.11')),
    'W11': ('W11', 'FARM-12', 'Leki układu oddechowego', [17]),
    'W12': ('W12', 'FARM-11', 'Witaminy, biopierwiastki, suplementy', S(49, '49.1', '49.2', '49.3', '49.4')),
    'L02': ('L02', 'FARM-13', 'Antybiotyki, chemioterapeutyki, środki odkażające', [6, 7, 8]),
    'L03': ('L03', 'FARM-14', 'Leki przeciwwirusowe, przeciwgrzybicze, przeciwpierwotniakowe i przeciwrobacze', [9, 10, 11, 12, 13]),
    'L04': ('L04', 'FARM-15', 'Leki układu pokarmowego', [18]),
    'L05': ('L05', 'FARM-16', 'Hormony: podwzgórze, przysadka, tarczyca, nadnercza, hormony płciowe', S(16, '16.1', '16.2', '16.3', '16.4')),
    'L06': ('L06', 'FARM-17', 'Gospodarka wapniowa i kość, cukrzyca, otyłość', S(16, '16.5', '16.6', '16.7')),
}

rows = list(csv.reader(io.open('/mnt/user-data/outputs/zbior_lekow_farmakologia_SUM.csv', encoding='utf-8-sig'), delimiter=';'))
hdr, rows = rows[0], rows[1:]

meta = {}
for key, (blok, topic, title, parts) in NOTES.items():
    d = os.path.join(OUT, key); os.makedirs(d, exist_ok=True)
    txt = []
    for p in parts:
        txt.append(whole(p) if isinstance(p, int) else section(*p))
    mat = '\n\n'.join(txt)
    open(os.path.join(d, 'material.txt'), 'w', encoding='utf-8').write(mat)
    pri = [r for r in rows if r[2] == blok or blok in (r[9] or '').split()]
    pri.sort(key=lambda r: -int(r[4] or 0))
    with open(os.path.join(d, 'priorytety.txt'), 'w', encoding='utf-8') as fh:
        fh.write('lek | poziom | blok główny | pytania egzaminacyjne | jako poprawna odp. | wejściówka (B) | semestralka\n')
        for r in pri:
            fh.write(f'{r[0]} | {r[1]} | {r[2]} | {r[4]} | {r[5]} | {r[7]} | {r[8]}\n')
    pages = re.findall(r'\[s\.(\d+)\]', mat)
    meta[key] = dict(blok=blok, topic=topic, title=title, chars=len(mat), leki=len(pri),
                     strony=f'{pages[0]}–{pages[-1]}' if pages else '')
    print(key, len(mat), len(pri), meta[key]['strony'])
json.dump(meta, open(os.path.join(OUT, 'meta.json'), 'w'), ensure_ascii=False, indent=1)
