#!/usr/bin/env python3
"""
Krzyżowa weryfikacja wygenerowanego SQL wobec plików fabryki.
Uruchom PRZED oddaniem wsadu — w pedodoncji wyłapało realny bug psujący cudzysłowy.

    pip install pglast --break-system-packages
    python3 narzedzia/weryfikuj_sql.py ort wyniki/sql/kawalki

Sprawdza:
  · składnię każdego pliku prawdziwym parserem Postgresa (pglast)
  · brak DELETE / DROP / TRUNCATE / ALTER
  · komplet i unikalność ID, ciągłość numeracji w każdym temacie
  · zgodność znak w znak trzonu, pięciu opcji i klucza z plikiem fabryki
"""
import glob, re, json, sys, collections

prefix = (sys.argv[1] if len(sys.argv) > 1 else 'ort').lower()
katalog = sys.argv[2] if len(sys.argv) > 2 else 'wyniki/sql/kawalki'

try:
    from pglast import parse_sql
    from pglast.parser import ParseError
except ImportError:
    sys.exit('Brak pglast. Zainstaluj: pip install pglast --break-system-packages')

ROW = re.compile(rf"\('({prefix}-(\d\d)-(\d{{3}}))', \$S\$(.*?)\$S\$, \$S\$(.*?)\$S\$, '([a-e])', \$E\$(.*?)\$E\$\)", re.S)

txt = {}
for f in sorted(glob.glob(f'wyniki/{prefix}??-CALY-ROZDZIAL-final.txt')):
    nn = re.search(rf'{prefix}(\d\d)-', f).group(1)
    for blk in open(f, encoding='utf-8').read().split('\n---'):
        m = re.search(r'^ID:\s*\w+-(\d{3})', blk, re.M)
        if not m:
            continue
        body = blk.split('PROJEKT:')[0]
        txt[f'{prefix}-{nn}-{m.group(1)}'] = dict(
            stem=body.split('PYTANIE:')[1].split('\nA.')[0].strip(),
            opts=re.findall(r'^([A-E])\.\s+(.+)$', body, re.M),
            key=re.search(r'^KLUCZ:\s*([a-e])\s*$', blk, re.M).group(1))

err, ids = [], []
pliki = sorted(glob.glob(f'{katalog}/*.sql'))
if not pliki:
    sys.exit(f'Brak plików w {katalog}')

for f in pliki:
    t = open(f, encoding='utf-8').read()
    try:
        parse_sql(t)
    except ParseError as e:
        err.append(f'{f}: SKŁADNIA — {e}')
    for kw in ('DELETE', 'DROP', 'TRUNCATE', 'ALTER'):
        if re.search(r'\b' + kw + r'\b', t):
            err.append(f'{f}: zawiera {kw}')
    if t.count('BEGIN;') != 1 or t.count('COMMIT;') != 1:
        err.append(f'{f}: transakcja niekompletna')
    for qid, nn, num, stem, opts, key, expl in ROW.findall(t):
        ids.append(qid)
        if qid not in txt:
            err.append(f'{qid}: brak odpowiednika w pliku fabryki')
            continue
        tq = txt[qid]
        if key != tq['key']:
            err.append(f'{qid}: klucz SQL={key} vs fabryka={tq["key"]}')
        o = json.loads(opts)
        if [x['id'] for x in o] != list('abcde'):
            err.append(f'{qid}: złe id opcji w JSON')
        for x, (L, ot) in zip(o, tq['opts']):
            if x['text'].strip() != ot.strip():
                err.append(f'{qid}/{L}: treść opcji się różni')
        if stem.strip() != tq['stem'].strip():
            err.append(f'{qid}: trzon się różni')

dup = [k for k, v in collections.Counter(ids).items() if v > 1]
per = collections.Counter(i.rsplit('-', 1)[0] for i in ids)
for t6, n in sorted(per.items()):
    nry = sorted(int(i.rsplit('-', 1)[1]) for i in ids if i.startswith(t6 + '-'))
    if nry != list(range(1, n + 1)):
        err.append(f'{t6}: numeracja nieciągła')

brak = set(txt) - set(ids)
if brak:
    err.append(f'{len(brak)} pytań z plików fabryki NIE trafiło do SQL: {sorted(brak)[:5]}')

print(f'{katalog}: {len(pliki)} plików · {len(ids)} pytań w SQL · '
      f'{len(txt)} w plikach fabryki · duplikaty {len(dup)}')
print('Błędy:', len(err))
for e in err[:30]:
    print('  ', e)
if not err:
    print('Wsad zgodny z plikami fabryki, składnia poprawna.')
