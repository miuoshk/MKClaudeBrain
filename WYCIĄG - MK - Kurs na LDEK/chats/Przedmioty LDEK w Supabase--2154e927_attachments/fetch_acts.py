#!/usr/bin/env python3
"""Fetch latest consolidated text (and one ~2023 version) of Polish acts via ELI API -> txt."""
import json, sys, subprocess, urllib.parse, urllib.request, os, re

API = 'https://api.sejm.gov.pl/eli'
OUT = '/home/claude/zrodla/akty'
os.makedirs(OUT, exist_ok=True)

def get(url, binary=False):
    with urllib.request.urlopen(url, timeout=60) as r:
        data = r.read()
    return data if binary else json.loads(data)

def search(title, typ=None):
    q = {'title': title, 'limit': 200}
    if typ: q['type'] = typ
    return get(f'{API}/acts/search?' + urllib.parse.urlencode(q))['items']

def pick(title, base_type):
    items = search(title)
    tj = [a for a in items if a['type'] == 'Obwieszczenie' and title.lower() in a['title'].lower()]
    tj.sort(key=lambda a: (a['year'], a['pos']), reverse=True)
    base = [a for a in items if a['type'] == base_type and a['title'].lower().find(title.lower()) in (0, len(a['title'].split(' r. ')[0]) + 4)]
    return tj, base

def download(eli, slug):
    pdf = os.path.join(OUT, slug + '.pdf')
    txt = os.path.join(OUT, slug + '.txt')
    if not os.path.exists(txt):
        data = get(f'{API}/acts/{eli}/text.pdf', binary=True)
        open(pdf, 'wb').write(data)
        subprocess.run(['pdftotext', '-layout', pdf, txt], check=True)
        os.remove(pdf)
    return txt

if __name__ == '__main__':
    spec = json.load(open(sys.argv[1]))
    log = []
    for slug, title, typ in spec:
        try:
            tj, _ = pick(title, typ)
            if not tj:
                log.append(f'{slug}: BRAK tekstu jednolitego dla "{title}"'); continue
            cur = tj[0]
            p = download(cur['ELI'], slug + '__aktualny')
            line = f'{slug}: aktualny {cur["ELI"]} ({cur["title"][:90]}…) status={cur.get("status")}'
            old = [a for a in tj if a['year'] <= 2023]
            if old and old[0]['ELI'] != cur['ELI']:
                download(old[0]['ELI'], slug + '__2023')
                line += f' | 2023: {old[0]["ELI"]}'
            log.append(line)
        except Exception as e:
            log.append(f'{slug}: BŁĄD {e}')
        print(log[-1], flush=True)
    open(os.path.join(OUT, '_INDEKS.txt'), 'a').write('\n'.join(log) + '\n')
