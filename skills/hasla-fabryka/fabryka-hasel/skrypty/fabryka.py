#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Fabryka haseł Kurs na LDEK: bramki jakości dla jednego tematu.

Użycie (katalog = folder tematu z plikami <id>.md i <id>.karty.jsonl):
  python3 fabryka.py waliduj  <katalog> [--strony 53-65]
  python3 fabryka.py karty    <katalog | plik.karty.jsonl ...>
  python3 fabryka.py stan     <katalog>            # zapisuje <katalog>/_stan.md
  python3 fabryka.py zatwierdz <katalog> [--pomin id,id] [--kto Claude] [--data RRRR-MM-DD] [--strony 53-65]
  python3 fabryka.py paczka   <katalog> <plik.zip>
  python3 fabryka.py rozpakuj <plik.zip> <katalog-docelowy>   # nadpisuje w miejscu, niczego nie kasuje

Opcjonalny plik <katalog>/_pytania.json: [{"id": "per-05-001", "cem": false}, ...]
(wszystkie aktywne pytania tematu). Z nim walidator sprawdza istnienie pytań,
pokrycie tematu i zgodność znacznika B.

Tylko biblioteka standardowa. Kod wyjścia 1 przy błędach.
"""
import sys, os, re, json, glob, zipfile, datetime, unicodedata, collections

TYPY = {'wskaznik', 'pomiar', 'klasyfikacja', 'objaw', 'struktura', 'pojecie', 'narzedzie', 'badanie',
        'algorytm', 'jednostka', 'zabieg', 'material', 'lek', 'eponim'}
RELACJE = {'roznicuj', 'para', 'leczenie', 'powiklanie', 'klasyfikacja', 'czesc', 'zob'}
RAMKI = {'ZAPAMIETAJ', 'LANCUCH', 'ANALOGIA', 'PULAPKA', 'POZA', 'SPRAWDZ', 'ODPOWIEDZ'}
RAMKI_WYMAGANE = ['ZAPAMIETAJ', 'PULAPKA', 'SPRAWDZ', 'ODPOWIEDZ']
TYPY_KART = {'formatka', 'lek', 'wymien', 'lancuch', 'porownanie'}
POLA = ['id', 'nazwa', 'aliasy', 'przedmiot', 'temat', 'typ', 'B', 'strony', 'poza_podrecznikiem',
        'pytania', 'pytania_glowne', 'karty', 'status', 'wersja']
WYPELNIACZE = ['warto zauważyć', 'warto podkreślić', 'należy pamiętać, że', 'nie da się ukryć',
               'w dzisiejszych czasach', 'podsumowując,', 'kluczowe jest to, że']
UWAGI = '## Uwagi redakcyjne'

# ---------- frontmatter (podzbiór YAML używany w hasłach) ----------

def _split_inline(s):
    """Dzieli 'a, "b, c", d' po przecinkach poza cudzysłowami."""
    out, cur, q = [], '', None
    for ch in s:
        if q:
            if ch == q: q = None
            else: cur += ch
        elif ch in '"\'':
            q = ch
        elif ch == ',':
            out.append(cur.strip()); cur = ''
        else:
            cur += ch
    if cur.strip() or out: out.append(cur.strip())
    return [x for x in out if x != '']

def _scalar(v):
    v = v.strip()
    if len(v) >= 2 and v[0] == v[-1] and v[0] in '"\'': return v[1:-1]
    return v

def czytaj_haslo(path):
    raw = open(path, encoding='utf-8').read()
    if not raw.startswith('---\n') or '\n---\n' not in raw[4:]:
        raise ValueError('brak frontmattera')
    fm_txt, body = raw[4:].split('\n---\n', 1)
    fm, key = collections.OrderedDict(), None
    for line in fm_txt.split('\n'):
        if not line.strip(): continue
        m = re.match(r'^([A-Za-z_]+):\s*(.*)$', line)
        if m:
            key, val = m.group(1), m.group(2).strip()
            if val == '': fm[key] = []
            elif val.startswith('['):
                if not val.endswith(']'): raise ValueError('niezamknięta lista w polu ' + key)
                fm[key] = _split_inline(val[1:-1])
            else: fm[key] = _scalar(val)
            continue
        m = re.match(r'^\s+-\s*\{(.*)\}\s*$', line)
        if m and key is not None and isinstance(fm.get(key), list):
            d = {}
            for part in _split_inline(m.group(1)):
                if ':' in part:
                    k, v = part.split(':', 1); d[k.strip()] = _scalar(v)
            fm[key].append(d); continue
        raise ValueError('nieczytelny wiersz frontmattera: ' + line)
    return fm, body, raw

def publikowane(body):
    return body.split(UWAGI)[0]

# ---------- sprawdzarka kart: port features/flashcards/lib/matchAnswer.ts ----------

def normalize_pl(s):
    s = s.replace('ł', 'l').replace('Ł', 'L')
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(ch for ch in s if not unicodedata.category(ch).startswith('M'))
    s = s.lower()
    s = re.sub("[′’‘`´]", "'", s)
    s = re.sub('[–—−‑]', '-', s)
    s = s.replace('×', 'x')
    s = re.sub(r'(?<=\d),(?=\d)', '.', s)
    return re.sub(r'\s+', ' ', s)

def compact_pl(n):
    return re.sub('[^0-9a-zα-ω]', '', n)

_NUMERIC = re.compile(r'^[\d.\-/: %x]+$')
_ALPHA = re.compile('^[a-zα-ω]+$')

def phrase_hits(answer_norm, answer_compact, raw):
    leading = bool(re.match(r'^\s', raw))
    p = normalize_pl(raw).strip()
    if not p: return False
    short_alpha = len(p) <= 3 and bool(_ALPHA.match(p))
    numeric = bool(_NUMERIC.match(p))
    pat = re.escape(p)
    if leading or short_alpha: pat = '(?<![0-9a-zα-ω])' + pat
    if short_alpha and leading: pat = pat + '(?![a-zα-ω])'
    if numeric: pat = '(?<![0-9.])' + pat + '(?![0-9])'
    if re.search(pat, answer_norm): return True
    cp = compact_pl(p)
    long_enough = len(cp) >= 4 or (len(cp) == 3 and re.search(r'\d', cp) and re.search('[a-z]', cp))
    if leading or short_alpha or numeric or not long_enough: return False
    return cp in answer_compact

def match_answer(answer, front, keywords):
    n = normalize_pl(answer); c = compact_pl(n)
    fn = normalize_pl(front); fc = compact_pl(fn)
    matched = [any(phrase_hits(n, c, ph) for ph in g) for g in keywords]
    in_front = [any(phrase_hits(fn, fc, ph) for ph in g) for g in keywords]
    scored = [i for i in range(len(keywords)) if not in_front[i]]
    if not scored:
        in_front = [False] * len(keywords); scored = list(range(len(keywords)))
    hits = sum(1 for i in scored if matched[i])
    return {'matched': matched, 'inFront': in_front, 'scored': len(scored), 'hits': hits}

def czytaj_karty(paths):
    cards = []
    for p in paths:
        for nr, line in enumerate(open(p, encoding='utf-8'), 1):
            if not line.strip(): continue
            try: c = json.loads(line)
            except Exception as e:
                cards.append(({'id': '?%s:%d' % (os.path.basename(p), nr)}, p, 'niepoprawny JSON: %s' % e)); continue
            cards.append((c, p, None))
    return cards

def sprawdz_karte(c, temat=None):
    errs = []
    for k in ['id', 'blok', 'temat', 'typ', 'czestosc', 'przod', 'tyl', 'kluczowe']:
        if k not in c: errs.append('brak pola ' + k)
    if errs: return errs, []
    if c['typ'] not in TYPY_KART: errs.append('typ ' + str(c['typ']))
    if c['czestosc'] not in ('B', ''): errs.append('czestosc')
    if not 5 <= len(c['przod']) <= 600: errs.append('długość przodu')
    if not 1 <= len(c['tyl']) <= 12: errs.append('liczba punktów tyłu')
    if not 1 <= len(c['kluczowe']) <= 16: errs.append('liczba grup')
    if temat:
        if c['temat'] != temat or c['blok'] != temat: errs.append('blok/temat inny niż ' + temat)
        if not re.match('^' + re.escape(temat.lower()) + r'-k\d{3}$', c['id']): errs.append('id karty niezgodne ze wzorem')
    r = match_answer('\n'.join(c['tyl']), c['przod'], c['kluczowe'])
    miss = [c['kluczowe'][i] for i, m in enumerate(r['matched']) if not m]
    front = [c['kluczowe'][i] for i, f in enumerate(r['inFront']) if f]
    if miss: errs.append('grupa nie trafia w tył: ' + json.dumps(miss, ensure_ascii=False))
    if front: errs.append('grupa występuje w przodzie: ' + json.dumps(front, ensure_ascii=False))
    if match_answer('nie wiem', c['przod'], c['kluczowe'])['hits'] > 0: errs.append('odpowiedź „nie wiem" zalicza grupę')
    return errs, r

def cmd_karty(args):
    paths = []
    for a in args:
        paths += sorted(glob.glob(os.path.join(a, '*.karty.jsonl'))) if os.path.isdir(a) else [a]
    bad = 0; cards = czytaj_karty(paths); seen = set()
    for c, p, err in cards:
        errs = [err] if err else sprawdz_karte(c)[0]
        if c.get('id') in seen: errs.append('zdublowany identyfikator')
        seen.add(c.get('id'))
        if errs: bad += 1; print('BŁĄD', c.get('id'), '|', ' | '.join(errs))
    print('kart %d, z błędami %d' % (len(cards), bad))
    return 1 if bad else 0

# ---------- walidacja tematu ----------

def waliduj(katalog, strony=None):
    E, W = [], []   # błędy, ostrzeżenia
    # hasła mają nazwy małymi literami; pliki robocze zaczynają się od '_' albo wielkiej litery
    files = sorted(f for f in glob.glob(os.path.join(katalog, '*.md')) if re.match(r'^[a-z]', os.path.basename(f)))
    H = {}
    for f in files:
        name = os.path.basename(f)
        try: fm, body, raw = czytaj_haslo(f)
        except Exception as e:
            E.append((name, str(e))); continue
        H[name[:-3]] = (fm, body, raw)
    card_paths = sorted(glob.glob(os.path.join(katalog, '*.karty.jsonl')))
    cards = {}
    tematy = collections.Counter(fm.get('temat') for fm, _, _ in H.values())
    temat = tematy.most_common(1)[0][0] if tematy else None
    for c, p, err in czytaj_karty(card_paths):
        name = os.path.basename(p)
        if err: E.append((name, err)); continue
        if c.get('id') in cards: E.append((name, 'zdublowana karta ' + str(c.get('id'))))
        cards[c.get('id')] = p
        for e in sprawdz_karte(c, temat)[0]: E.append((name, '%s: %s' % (c.get('id'), e)))
    pyt = None
    pp = os.path.join(katalog, '_pytania.json')
    if os.path.exists(pp):
        pyt = {q['id']: bool(q.get('cem')) for q in json.load(open(pp, encoding='utf-8'))}
    lo, hi = (None, None)
    if strony: lo, hi = [int(x) for x in strony.split('-')]
    used_cards, main, attached, aliasy = set(), collections.Counter(), set(), collections.defaultdict(list)
    for hid, (fm, body, raw) in H.items():
        n = hid + '.md'
        for k in POLA:
            if k not in fm: E.append((n, 'brak pola ' + k))
        if fm.get('id') != hid: E.append((n, 'id różne od nazwy pliku'))
        if not re.match(r'^[a-z]{2,4}-[a-z0-9-]{1,56}$', hid): E.append((n, 'id niezgodne ze wzorem'))
        if re.search(r'-\d\d-\d\d\d$', hid) or re.search(r'-k\d+$', hid): E.append((n, 'id wygląda jak pytanie albo karta'))
        t = str(fm.get('temat', ''))
        # fizjologia lekarska (03.12.2026): tematy FIZLEK-* mają hasła phys-lek-* (prefiks przedmiotu phys- w aplikacji)
        # biofizyka (07.12.2026): tematy BIOF-* mają hasła bfz-* (entryPrefix w scripts/hasla/lib/subjects.ts)
        pref = 'phys-lek-' if t.startswith('FIZLEK-') else ('bfz-' if t.startswith('BIOF-') else t.split('-')[0].lower() + '-')
        if t and not hid.startswith(pref): E.append((n, 'prefiks id niezgodny z tematem'))
        if fm.get('temat') != temat: E.append((n, 'inny temat niż reszta katalogu'))
        if fm.get('typ') not in TYPY: E.append((n, 'typ spoza listy: %s' % fm.get('typ')))
        for b in ['B', 'poza_podrecznikiem']:
            if fm.get(b) not in ('true', 'false'): E.append((n, 'pole %s nie jest true/false' % b))
        if fm.get('status') not in ('szkic', 'zatwierdzone'): E.append((n, 'status spoza listy'))
        if fm.get('status') == 'zatwierdzone':
            for k in ['zatwierdzil', 'zatwierdzono', 'podstawa']:
                if not fm.get(k): E.append((n, 'zatwierdzone bez pola ' + k))
        for a in fm.get('aliasy') or []:
            if len(a) < 2 or re.match(r'^[\d\s]+$', a): W.append((n, 'podejrzany alias „%s" (przecinek bez cudzysłowu?)' % a))
            aliasy[normalize_pl(a).strip()].append(hid)
        for l in fm.get('powiazane') or []:
            if not isinstance(l, dict) or 'id' not in l: E.append((n, 'nieczytelne powiązanie')); continue
            if l.get('relacja') not in RELACJE: E.append((n, 'relacja spoza listy: %s' % l.get('relacja')))
            if l['id'] == hid: E.append((n, 'powiązanie do samego siebie'))
            elif l['id'] not in H: W.append((n, 'powiązanie do nieistniejącego hasła ' + l['id']))
        qs, pg = fm.get('pytania') or [], fm.get('pytania_glowne') or []
        for q in pg:
            if q not in qs: E.append((n, 'pytanie główne spoza pola pytania: ' + q))
            main[q] += 1
        for q in qs:
            attached.add(q)
            if pyt is not None and q not in pyt: W.append((n, 'pytanie spoza tematu albo nieistniejące: ' + q))
        if pyt is not None:
            cem = any(pyt.get(q) for q in qs)
            if fm.get('B') == 'true' and not cem: W.append((n, 'B: true, a hasło nie ma pytania egzaminacyjnego'))
            if fm.get('B') == 'false' and any(pyt.get(q) for q in pg): W.append((n, 'B: false, a hasło jest główne dla pytania egzaminacyjnego'))
        for k in fm.get('karty') or []:
            used_cards.add(k)
            if k not in cards: E.append((n, 'karta nie istnieje: ' + k))
        pub = publikowane(body)
        first = pub.lstrip().split('\n', 1)[0]
        if not first.startswith('> [!ZAPAMIETAJ]'): E.append((n, 'pierwszą ramką nie jest ZAPAMIETAJ'))
        for r in re.findall(r'\[!([A-Z]+)', pub):
            if r not in RAMKI: E.append((n, 'nieznana ramka ' + r))
        for r in RAMKI_WYMAGANE:
            if '[!%s]' % r not in pub: E.append((n, 'brak ramki ' + r))
        if fm.get('poza_podrecznikiem') == 'true' and '[!POZA]' not in pub: E.append((n, 'hasło spoza podręcznika bez ramki POZA'))
        if '## Źródła' not in pub: E.append((n, 'brak sekcji Źródła przed uwagami redakcyjnymi'))
        if UWAGI not in body: E.append((n, 'brak sekcji Uwagi redakcyjne'))
        if lo is not None:
            for pg_ in re.findall(r'\(s\. (\d+)', pub):
                if not lo <= int(pg_) <= hi: E.append((n, 'strona %s poza zakresem %d-%d' % (pg_, lo, hi)))
        if re.search('[\U0001F300-\U0001FAFF☀-➿]', pub): E.append((n, 'emoji w treści'))
        if re.search(r'\bCEM\b|LDEK 20\d\d|LEK 20\d\d|sesj[aiię] (wiosenn|jesienn)', pub): E.append((n, 'oznaczenie egzaminu albo sesji w treści publikowanej'))
        for w in WYPELNIACZE:
            if w in pub.lower(): W.append((n, 'wypełniacz: „%s"' % w))
        if len(re.findall(r' — ', pub)) > 2: W.append((n, 'myślniki wtrąceń'))
        if fm.get('status') == 'zatwierdzone' and re.search(r'z pamięci|do sprawdzenia przez', body.split(UWAGI)[-1]):
            W.append((n, 'zatwierdzone, a uwagi mówią o treści niesprawdzonej'))
    for q, c in main.items():
        if c > 1: E.append(('(temat)', 'pytanie %s ma %d haseł głównych' % (q, c)))
    for k in sorted(set(cards) - used_cards): E.append((os.path.basename(cards[k]), 'karta %s niewskazana przez żadne hasło' % k))
    for a, hs in aliasy.items():
        if len(set(hs)) > 1: W.append(('(temat)', 'alias „%s" w kilku hasłach: %s' % (a, ', '.join(sorted(set(hs))))))
    if pyt is not None:
        for q in sorted(set(pyt) - attached): W.append(('(lustro)', 'pytanie tematu bez hasła: ' + q))
        for q in sorted(set(pyt) & attached - set(main)): W.append(('(lustro)', 'pytanie bez hasła głównego: ' + q))
    return H, cards, pyt, E, W

def cmd_waliduj(args):
    katalog = args[0]; strony = _opt(args, '--strony')
    H, cards, pyt, E, W = waliduj(katalog, strony)
    for n, m in E: print('BŁĄD      ', n, '|', m)
    for n, m in W: print('ostrzeżenie', n, '|', m)
    st = collections.Counter(fm.get('status') for fm, _, _ in H.values())
    print('haseł %d (zatwierdzone %d, szkic %d), kart %d, błędów %d, ostrzeżeń %d' % (
        len(H), st['zatwierdzone'], st['szkic'], len(cards), len(E), len(W)))
    return 1 if E else 0

# ---------- stan tematu ----------

def cmd_stan(args):
    katalog = args[0]
    H, cards, pyt, E, W = waliduj(katalog)
    st = collections.Counter(fm.get('status') for fm, _, _ in H.values())
    out = ['# Stan tematu (%s)' % datetime.date.today().isoformat(), '',
           '%d haseł, %d kart. Zatwierdzone: %d. Szkic: %d. Błędów walidacji: %d.' % (len(H), len(cards), st['zatwierdzone'], st['szkic'], len(E)), '',
           '| Hasło | Nazwa | Typ | s. | Pyt. | Karty | Często pytane | Spoza podręcznika | Status |', '|---|---|---|---|---:|---:|---|---|---|']
    for hid, (fm, _, _) in sorted(H.items()):
        out.append('| %s | %s | %s | %s | %d | %d | %s | %s | %s |' % (hid, fm.get('nazwa', ''), fm.get('typ', ''), fm.get('strony', ''),
                   len(fm.get('pytania') or []), len(fm.get('karty') or []), 'tak' if fm.get('B') == 'true' else '',
                   'tak' if fm.get('poza_podrecznikiem') == 'true' else '', fm.get('status', '')))
    out += ['', '## Lustro', '', '| Hasło | Pytania (główne pogrubione) |', '|---|---|']
    zero = []
    for hid, (fm, _, _) in sorted(H.items(), key=lambda kv: -len(kv[1][0].get('pytania') or [])):
        qs, pg = fm.get('pytania') or [], fm.get('pytania_glowne') or []
        if qs: out.append('| %s | %s |' % (hid, ', '.join('**%s**' % q if q in pg else q for q in qs)))
        else: zero.append(hid)
    out += ['', '**Hasła bez pytania (%d):** %s' % (len(zero), ', '.join(zero) or 'brak')]
    if pyt is not None:
        att = set(q for fm, _, _ in H.values() for q in (fm.get('pytania') or []))
        brak = sorted(set(pyt) - att)
        out += ['', '**Pytania tematu bez hasła (%d z %d):** %s' % (len(brak), len(pyt), ', '.join(brak) or 'brak')]
    else:
        out += ['', 'Brak pliku `_pytania.json`, więc pokrycia pytań nie sprawdzono.']
    if W:
        out += ['', '## Ostrzeżenia walidatora', ''] + ['- %s: %s' % (n, m) for n, m in W]
    open(os.path.join(katalog, '_stan.md'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    print('zapisano', os.path.join(katalog, '_stan.md'))
    return 0

# ---------- zatwierdzanie ----------

def cmd_zatwierdz(args):
    katalog = args[0]
    pomin = set((_opt(args, '--pomin') or '').split(',')) - {''}
    kto = _opt(args, '--kto') or 'Claude'
    data = _opt(args, '--data') or datetime.date.today().isoformat()
    zrodlo = _opt(args, '--zrodlo') or 'podręcznik bazowy'
    H, cards, pyt, E, W = waliduj(katalog, _opt(args, '--strony'))
    if E:
        for n, m in E: print('BŁĄD', n, '|', m)
        print('Walidacja nie przeszła. Niczego nie zatwierdzono.'); return 1
    n_ok = 0
    for hid, (fm, body, raw) in sorted(H.items()):
        if fm.get('status') != 'szkic' or hid in pomin: continue
        m = re.search(r'^status: szkic\nwersja: "[^"]*"$', raw, re.M)
        if not m: print('pomijam (nietypowy koniec frontmattera):', hid); continue
        podst = ('piśmiennictwo (hasło spoza podręcznika); kryteria potwierdzone w co najmniej dwóch niezależnych źródłach'
                 if fm.get('poza_podrecznikiem') == 'true' else '%s; dodatki spoza podręcznika sprawdzone w piśmiennictwie' % zrodlo)
        blok = 'status: zatwierdzone\nzatwierdzil: %s\nzatwierdzono: "%s"\npodstawa: "%s"\nwersja: "1.0"' % (kto, data, podst)
        open(os.path.join(katalog, hid + '.md'), 'w', encoding='utf-8').write(raw.replace(m.group(0), blok))
        n_ok += 1
    print('zatwierdzono %d, pominięto %d' % (n_ok, len(pomin & set(H))))
    return 0

# ---------- przenoszenie ----------

def cmd_paczka(args):
    katalog, out = args[0], args[1]
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
        for root, _, fs in os.walk(katalog):
            for f in sorted(fs):
                p = os.path.join(root, f)
                z.write(p, os.path.relpath(p, os.path.dirname(os.path.abspath(katalog))))
    print('zapisano', out); return 0

def cmd_rozpakuj(args):
    zp, dest = args[0], args[1]
    z = zipfile.ZipFile(zp); n = 0
    for m in z.infolist():
        if m.is_dir(): continue
        target = os.path.join(dest, m.filename)
        if not os.path.abspath(target).startswith(os.path.abspath(dest) + os.sep): raise SystemExit('ścieżka poza katalogiem: ' + m.filename)
        os.makedirs(os.path.dirname(target), exist_ok=True)
        with open(target, 'wb') as f: f.write(z.read(m))   # nadpisanie w miejscu, bez kasowania
        n += 1
    zle = [m.filename for m in z.infolist() if not m.is_dir() and open(os.path.join(dest, m.filename), 'rb').read() != z.read(m)]
    print('zapisano %d plików, niezgodnych %d' % (n, len(zle))); return 1 if zle else 0

def _opt(args, name):
    return args[args.index(name) + 1] if name in args and args.index(name) + 1 < len(args) else None

if __name__ == '__main__':
    cmds = {'waliduj': cmd_waliduj, 'karty': cmd_karty, 'stan': cmd_stan, 'zatwierdz': cmd_zatwierdz,
            'paczka': cmd_paczka, 'rozpakuj': cmd_rozpakuj}
    if len(sys.argv) < 3 or sys.argv[1] not in cmds:
        print(__doc__); sys.exit(2)
    sys.exit(cmds[sys.argv[1]](sys.argv[2:]))
