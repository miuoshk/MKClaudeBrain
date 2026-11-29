# Przedmioty LDEK w Supabase

## Human

Podepnij się do supabase i zobacz czy się rozpropagowały przedmioty: Zdrowie publiczne
Medycyna ratunkowa
Orzecznictwo
Bioetyka i prawo medyczne na Kurs na LDEK

## Assistant

Sprawdzam w Supabase, czy te cztery przedmioty są już w bazie Kursu na LDEK.

_[Claude used ToolSearch]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Są. Rzucę jeszcze okiem na całą listę LDEK, żeby sprawdzić kolejność i czy nic się nie gryzie.

_[Claude used mcp__Supabase__execute_sql]_

Tak, wszystkie cztery są w bazie, wpadły dziś ok. 23:18 w jednym wsadzie z resztą przedmiotów LDEK.

| id | Nazwa | short_name | ikona | kolejność |
|---|---|---|---|---|
| `ldek-zdrowie-publiczne` | Zdrowie publiczne | Zd. publiczne | hospital | 9 |
| `ldek-medycyna-ratunkowa` | Medycyna ratunkowa | Med. ratunkowa | heart-rate | 10 |
| `ldek-orzecznictwo` | Orzecznictwo | Orzecznictwo | gavel | 11 |
| `ldek-bioetyka-prawo-medyczne` | Bioetyka i prawo medyczne | Bioetyka i prawo | heart-handshake | 12 |

Wszystkie mają `product='ldek'`, `track='stomatologia'`, `year=1`. Kolejność 1–12 jest ciągła, bez dubli: najpierw 8 przedmiotów klinicznych (zachowawcza → chirurgia), potem te cztery.

Na co uważać:

- **Te przedmioty są na razie pustymi szyldami.** Żaden z 12 przedmiotów LDEK nie ma jeszcze ani jednego topicu ani pytania. Jeśli frontend chowa przedmioty bez topiców albo z `question_count = 0`, na stronie ich nie zobaczysz, choć w bazie są.
- **`year=1` przy LDEK nic nie znaczy.** Wygląda na wartość domyślną skopiowaną z KNNP. Jeśli jakiś filtr w UI używa `year`, LDEK może się pokazać w złym miejscu. Do sprawdzenia przy podpinaniu widoku.

Następny krok to wsad topiców (np. `ZP-01…`, `MR-01…`, `ORZ-01…`, `BIO-01…`) pod te cztery `subject_id`. Mogę go przygotować, jak dasz rozpiskę działów.

## Assistant

_[Claude used prepare_session]_

## Human

podpinam folder z bazą z pytań z CEM. Rozwiązujesz, dodajesz UFO, dajesz tam, gdzie nalezy. szukasz w necie, literatury do tego gowna praktyvznie nie ma

## Assistant

Zaczynam od przejrzenia folderu z bazą i formatu UFO z dokumentów projektu, potem robię plan wsadu.

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

**Claude created `parse_cem.py`**

```python
#!/usr/bin/env python3
"""Parse CEM LDEK PDFs (pdftotext -layout) into JSONL.
Two formats: part 1 "Pytanie nr N" + blank-line separated options; part 2 "Nr N." + indented options.
"""
import re, json, sys, unicodedata

def norm_ws(s):
    s = s.replace(' ', ' ')
    return re.sub(r'[ \t]+', ' ', s).strip()

HEADER_PAT = re.compile(r'(Baza pytań do Lekarsko|^\s*Część \d|^\s*Końcowego\s*$|Zmodyfikowano|^\s*\d+\s*$)')

def clean_lines(txt, title):
    out = []
    for ln in txt.split('\n'):
        if '\f' in ln:
            ln = ln.replace('\f', '')
        if HEADER_PAT.search(ln):
            continue
        if ln.strip() == title:
            continue
        out.append(ln)
    return out

OPT = re.compile(r'^\s*([A-E])\.\s*(.*)$')

def split_body(lines):
    """lines of one question -> stem, options dict"""
    stem, opts, cur = [], {}, None
    for ln in lines:
        m = OPT.match(ln)
        if m and (cur is None and m.group(1) == 'A' or cur is not None and ord(m.group(1)) == ord(cur) + 1):
            cur = m.group(1)
            opts[cur] = [m.group(2)]
            continue
        if cur is None:
            stem.append(ln)
        else:
            if ln.strip():
                opts[cur].append(ln.strip())
    return stem, opts

def join_lines(ls):
    # keep numbered statements on own lines
    res = []
    for ln in ls:
        t = norm_ws(ln)
        if not t:
            continue
        if res and not re.match(r'^(\d+\)|[a-e]\)|Prawidłowa odpowiedź)', t):
            # continuation
            if res[-1].endswith('-') and not res[-1].endswith(' -'):
                res[-1] = res[-1][:-1] + t
            else:
                res[-1] += ' ' + t
        else:
            res.append(t)
    return res

def parse(path, part, prefix):
    txt = open(path, encoding='utf-8').read()
    title = None
    lines = clean_lines(txt, None)
    if part == 1:
        start = re.compile(r'^\s*Pytanie nr (\d+)\s*$')
    else:
        start = re.compile(r'^\s*Nr (\d+)\.\s*(.*)$')
    qs, cur = [], None
    for ln in lines:
        m = start.match(ln)
        if m:
            if cur: qs.append(cur)
            cur = {'num': int(m.group(1)), 'lines': []}
            if part == 2 and m.group(2).strip():
                cur['lines'].append(m.group(2))
            continue
        if cur is not None:
            cur['lines'].append(ln)
    if cur: qs.append(cur)
    out = []
    for q in qs:
        stem, opts = split_body(q['lines'])
        stem_l = join_lines(stem)
        # drop subject title lines that slipped in
        stem_l = [s for s in stem_l if s]
        has_prawid = any(s.startswith('Prawidłowa odpowiedź') for s in stem_l)
        stem_l = [s for s in stem_l if not s.startswith('Prawidłowa odpowiedź')]
        options = {}
        for k, v in opts.items():
            t = norm_ws(' '.join(v))
            t = re.sub(r'(\w)- (\w)', r'\1\2', t) if False else t
            options[k.lower()] = t
        out.append({'code': f'{prefix}-{q["num"]:03d}', 'num': q['num'], 'stem_lines': stem_l,
                    'had_prawidlowa': has_prawid, 'options': options})
    return out

if __name__ == '__main__':
    path, part, prefix, outp = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
    res = parse(path, part, prefix)
    with open(outp, 'w', encoding='utf-8') as f:
        for r in res:
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    nums = [r['num'] for r in res]
    bad = [r['code'] for r in res if len(r['options']) != 5]
    gaps = sorted(set(range(1, max(nums) + 1)) - set(nums))
    dup = sorted({n for n in nums if nums.count(n) > 1})
    print(f'{prefix}: {len(res)} q, max {max(nums)}, gaps {gaps}, dup {dup}, bad-opts {bad}')

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `fetch_acts.py`**

```python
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

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude created `ufo3_contract.py`**

```python
"""Kontrakt UFO 3.0 — kopia robocza z projektu (claude/ufo3/scripts/ufo3_contract.py)."""
from __future__ import annotations

import json
import re
import sys

LIMITS = {
    "takeaway": 200, "correctReason": 900, "correctReasonStatementSet": 300, "distractor": 350,
    "trap": 350, "contrastCell": 80, "contrastRowsMin": 2, "contrastRows": 5, "contrastColsMin": 2,
    "contrastCols": 3, "pivotCriterion": 120, "statementId": 40, "statementLabel": 60,
    "statementText": 200, "statementRationale": 350, "statementCorrection": 200,
    "statementsMin": 2, "statementsMax": 12,
}

SBA_KEYS = {"version", "questionType", "takeaway", "correctReason", "distractors", "pivot", "trap", "contrast"}
SS_KEYS = {"version", "questionType", "takeaway", "correctReason", "statements", "optionStatements", "pivot", "trap", "contrast"}
STATEMENT_KEYS = {"id", "number", "label", "text", "isTrue", "rationale", "correction"}

TEXT_RULES = [
    ("T1", re.compile(r"(?i:odpowied\w*|opcj\w*|wariant\w*)\s+\(?[A-F]\b"), "litera opcji"),
    ("T2", re.compile(r"(^|\n)#{1,6}\s"), "nagłówek markdown"),
    ("T4", re.compile(
        r"zgodnie z materiałem|w (tym|tym samym) podziale|według (skryptu|źródła|podręcznika|autorów)"
        r"|materiał (podaje|wymienia)|w prezentacji|jak podano", re.I), "meta-odwołanie do źródła"),
    ("T5", re.compile(r"\b\w+(łeś|łaś|łbyś|łabyś)\b|\bpewn(y|a) jesteś\b|\bjesteś pewn(y|a)\b", re.I), "forma rodzajowa 2. os."),
    ("T7", re.compile(r"(wszystkie|żadna|żaden|żadne) z powyższych", re.I), "odwołanie pozycyjne"),
    ("T9", re.compile(r"\bTODO\b"), "niewypełniony znacznik TODO"),
]
IMPERATIVE_RE = re.compile(r"^\s*(Usuń|Dodaj|Zaznacz|Wybierz|Pamiętaj|Należy pamiętać)\b", re.I)
EMOJI_ALLOWED = {0x2640, 0x2642}


def _is_emoji(ch):
    cp = ord(ch)
    if cp in EMOJI_ALLOWED:
        return False
    return 0x2600 <= cp <= 0x27BF or 0x2B00 <= cp <= 0x2BFF or 0x1F000 <= cp <= 0x1FAFF or cp == 0xFE0F


def text_issues(text, where):
    out = []
    for code, rx, label in TEXT_RULES:
        if rx.search(text):
            out.append(f"{code} {where}: {label}")
    if any(_is_emoji(ch) for ch in text):
        out.append(f"T3 {where}: emoji")
    if '"' in text:
        out.append(f"T8 {where}: prosty cudzysłów (użyj „ ”)")
    return out


def _str(value, where, maximum, errors, required=True, minimum=1):
    if value is None:
        if required:
            errors.append(f"C02 brak pola {where}")
        return None
    if not isinstance(value, str):
        errors.append(f"C02 {where}: oczekiwano tekstu")
        return None
    if len(value.strip()) < minimum:
        errors.append(f"C02 {where}: puste")
        return None
    if len(value) > maximum:
        errors.append(f"C03 {where}: {len(value)} > {maximum} znaków")
    errors.extend(text_issues(value, where))
    return value


def _contrast(value, errors):
    if value is None:
        return
    if not isinstance(value, list) or not all(isinstance(r, list) for r in value):
        errors.append("C03 contrast: oczekiwano tablicy tablic")
        return
    if not LIMITS["contrastRowsMin"] <= len(value) <= LIMITS["contrastRows"]:
        errors.append(f"C03 contrast: {len(value)} wierszy (dozwolone 2–5 z nagłówkiem)")
    if len({len(r) for r in value}) != 1:
        errors.append("C03 contrast: wiersze o różnej liczbie kolumn")
    for r_i, row in enumerate(value):
        if not LIMITS["contrastColsMin"] <= len(row) <= LIMITS["contrastCols"]:
            errors.append(f"C03 contrast[{r_i}]: {len(row)} kolumn (2–3)")
        for c_i, cell in enumerate(row):
            _str(cell, f"contrast[{r_i}][{c_i}]", LIMITS["contrastCell"], errors)


def option_ids(options):
    return [str(o["id"]) for o in options]


def validate_sba(blocks, options, key, errors, stem=None):
    unknown = set(blocks) - SBA_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReason"], errors)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    distractors = blocks.get("distractors")
    expected = [i for i in option_ids(options) if i != key]
    if not isinstance(distractors, dict):
        errors.append("C02 brak pola distractors")
        distractors = {}
    missing = [i for i in expected if i not in distractors]
    extra = [i for i in distractors if i not in expected]
    if missing:
        errors.append(f"C02 distractors: brak komentarza dla {missing}")
    if extra:
        errors.append(f"C05 distractors: klucze spoza opcji albo klucz poprawny {extra}")
    for oid, text in distractors.items():
        value = _str(text, f"distractors.{oid}", LIMITS["distractor"], errors)
        if value and IMPERATIVE_RE.search(value):
            errors.append(f"T6 distractors.{oid}: tryb rozkazujący na początku")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"option", "criterion"}:
        errors.append("C05 pivot SBA: wymagane dokładnie {option, criterion}")
    if not isinstance(pivot.get("option"), str) or pivot.get("option") not in expected:
        errors.append(f"C05 pivot.option={pivot.get('option')!r} nie jest dystraktorem")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


SET_TOKEN_RE = re.compile(r"\d+")


def parse_option_set(text, all_numbers):
    t = text.strip().lower().rstrip(".")
    if t in {"wszystkie wymienione", "wszystkie", "wszystkie stwierdzenia"}:
        return list(all_numbers)
    t = re.sub(r"^(tylko|wyłącznie)\s+", "", t)
    if not re.fullmatch(r"\d+(\s*,\s*\d+)*(\s*,?\s+(i|oraz)\s+\d+)?", t):
        return None
    nums = [int(n) for n in SET_TOKEN_RE.findall(t)]
    if len(set(nums)) != len(nums) or 0 in nums:
        return None
    return sorted(nums)


def validate_statement_set(blocks, options, key, errors, stem=None):
    unknown = set(blocks) - SS_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    if "distractors" in blocks:
        errors.append("C01 statement_set nie ma pola distractors")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReasonStatementSet"], errors, required=False)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    statements = blocks.get("statements")
    if not isinstance(statements, list):
        errors.append("C02 brak pola statements")
        return
    if not LIMITS["statementsMin"] <= len(statements) <= LIMITS["statementsMax"]:
        errors.append(f"C03 statements: {len(statements)}")
    ids, numbers = [], []
    if stem is not None:
        stem_numbers = sorted(int(m.group(1)) for m in (re.match(r"^\s*(\d+)[).]\s+\S", l) for l in stem.splitlines()) if m)
        declared = sorted(st.get("number") for st in statements if isinstance(st, dict) and isinstance(st.get("number"), int))
        if stem_numbers and stem_numbers != declared:
            errors.append(f"C06 stwierdzenia w trzonie {stem_numbers} ≠ w blokach {declared}")
    true_ids = set()
    for i, st in enumerate(statements):
        where = f"statements[{i}]"
        if not isinstance(st, dict):
            errors.append(f"C02 {where}: oczekiwano obiektu")
            continue
        if set(st) - STATEMENT_KEYS:
            errors.append(f"C01 {where}: nieznane pola {sorted(set(st) - STATEMENT_KEYS)}")
        sid = st.get("id")
        if not isinstance(sid, str) or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,39}", sid, re.I):
            errors.append(f"C02 {where}.id niepoprawne")
        else:
            ids.append(sid)
        num = st.get("number")
        if not isinstance(num, int):
            errors.append(f"C02 {where}.number wymagany")
        else:
            numbers.append(num)
        _str(st.get("label"), f"{where}.label", LIMITS["statementLabel"], errors)
        _str(st.get("text"), f"{where}.text", LIMITS["statementText"], errors)
        _str(st.get("rationale"), f"{where}.rationale", LIMITS["statementRationale"], errors)
        is_true = st.get("isTrue")
        if not isinstance(is_true, bool):
            errors.append(f"C02 {where}.isTrue wymagany")
            continue
        if is_true:
            if isinstance(sid, str):
                true_ids.add(sid)
            if st.get("correction") is not None:
                errors.append(f"C02 {where}: prawdziwe stwierdzenie nie ma correction")
        else:
            _str(st.get("correction"), f"{where}.correction", LIMITS["statementCorrection"], errors)
    if len(set(ids)) != len(ids):
        errors.append("C02 statements: zduplikowane id")
    if sorted(numbers) != list(range(1, len(numbers) + 1)):
        errors.append(f"C02 statements: numery muszą być ciągłe od 1, są {sorted(numbers)}")
    by_number = {st.get("number"): st.get("id") for st in statements if isinstance(st, dict) and isinstance(st.get("id"), str)}
    opt_sets = blocks.get("optionStatements")
    if not isinstance(opt_sets, dict):
        errors.append("C02 brak pola optionStatements")
        return
    if set(opt_sets) != set(option_ids(options)):
        errors.append("C06 optionStatements: klucze ≠ id opcji")
    seen = {}
    for opt in options:
        oid = str(opt["id"])
        declared = opt_sets.get(oid)
        if not isinstance(declared, list) or not declared or not all(isinstance(x, str) for x in declared):
            errors.append(f"C06 optionStatements.{oid}: pusty albo nie lista id")
            continue
        if [s for s in declared if s not in ids]:
            errors.append(f"C06 optionStatements.{oid}: nieznane stwierdzenia")
        parsed = parse_option_set(opt["text"], sorted(numbers))
        if parsed is None:
            errors.append(f"C06 opcja {oid} „{opt['text']}” nie jest zestawem numerów")
        elif any(n not in by_number for n in parsed):
            errors.append(f"C06 opcja {oid} „{opt['text']}” wskazuje nieistniejące stwierdzenie")
        elif sorted(declared) != sorted(by_number[n] for n in parsed):
            errors.append(f"C06 optionStatements.{oid} ≠ tekst opcji „{opt['text']}”")
        sig = tuple(sorted(declared))
        if sig in seen:
            errors.append(f"C06 opcje {seen[sig]} i {oid} mają ten sam zestaw")
        seen[sig] = oid
    key_set = opt_sets.get(key) if isinstance(opt_sets.get(key), list) else []
    if sorted(map(str, key_set)) != sorted(map(str, true_ids)):
        errors.append("C06 zestaw klucza ≠ zbiór stwierdzeń prawdziwych")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"statement", "criterion"}:
        errors.append("C05 pivot statement_set: wymagane dokładnie {statement, criterion}")
    if not isinstance(pivot.get("statement"), str) or pivot.get("statement") not in ids:
        errors.append(f"C05 pivot.statement={pivot.get('statement')!r} nie istnieje")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


def validate_blocks(blocks, options, key, stem=None):
    errors = []
    if not isinstance(blocks, dict):
        return ["C01 bloki nie są obiektem"]
    ids = option_ids(options)
    if len(set(ids)) != len(ids):
        errors.append(f"C02 zduplikowane id opcji {ids}")
    if key not in ids:
        errors.append(f"C02 klucz {key!r} nie jest opcją")
    if blocks.get("version") != 3:
        errors.append(f"C01 version={blocks.get('version')!r}")
    qtype = blocks.get("questionType")
    if qtype == "single_best_answer":
        validate_sba(blocks, options, key, errors, stem)
    elif qtype == "statement_set":
        validate_statement_set(blocks, options, key, errors, stem)
    else:
        errors.append(f"C01 questionType={qtype!r}")
        return errors
    takeaway = blocks.get("takeaway") if isinstance(blocks.get("takeaway"), str) else ""
    if "**" in takeaway or re.search(r"(^|\n)\s*[-*]\s", takeaway):
        errors.append("C08 takeaway: bold albo lista w Zasadzie")
    return errors


def main(argv):
    bad = 0
    for line in open(argv[1], encoding="utf-8"):
        if not line.strip():
            continue
        row = json.loads(line)
        errs = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        if errs:
            bad += 1
            print(f"FAIL {row['id']}")
            for e in errs:
                print(f"  {e}")
    print(f"\n{bad} pozycji z błędami kontraktu")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

```

**Claude created `ufo3_build.py`**

```python
"""Builder UFO 3.0: batch.txt → JSONL (kopia robocza z projektu, tryb build)."""
from __future__ import annotations

import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ufo3_contract import parse_option_set, validate_blocks  # noqa: E402

KEYS = ["ID", "TEMAT", "TYP", "POZIOM", "PYTANIE", "KLUCZ", "ZASADA", "WYJAŚNIENIE",
        "PIVOT", "DLACZEGO-NIE", "PUŁAPKA", "KONTRAST", "STWIERDZENIA", "PROJEKT"]
KEY_RE = re.compile(r"^(" + "|".join(re.escape(k) for k in KEYS) + r"):\s?(.*)$")
OPTION_RE = re.compile(r"^([A-F])\.\s+(.*)$")
STEM_STATEMENT_RE = re.compile(r"^\s*(\d+)[).]\s+(.*\S)\s*$")
TRUE_WORDS = {"p", "prawda", "true", "t"}
FALSE_WORDS = {"f", "fałsz", "falsz", "false"}


class BuildError(Exception):
    pass


def split_blocks(raw):
    return [p.strip("\n") for p in re.split(r"(?m)^---\s*$", raw) if p.strip()]


def parse_fields(block):
    fields, current = {}, None
    for line in block.splitlines():
        m = KEY_RE.match(line)
        if m:
            current = m.group(1)
            fields[current] = [m.group(2)] if m.group(2) else []
        elif current:
            fields[current].append(line)
    return {k: "\n".join(v).strip("\n") for k, v in fields.items()}


def paragraphs(text):
    chunks = [re.sub(r"\s*\n\s*", " ", c.strip()) for c in re.split(r"\n\s*\n", text) if c.strip()]
    return "\n\n".join(chunks)


def one_line(text):
    return re.sub(r"\s+", " ", text).strip()


def parse_contrast(text):
    rows = []
    for line in text.splitlines():
        line = line.strip()
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
            continue
        rows.append(cells)
    return rows or None


def parse_distractors(text):
    out, current = {}, None
    for line in text.splitlines():
        m = re.match(r"^\s*([A-Fa-f])\s*:\s+(.*)$", line)
        if m:
            current = m.group(1).lower()
            if current in out:
                raise BuildError(f"DLACZEGO-NIE: litera {current} dwa razy")
            out[current] = m.group(2).strip()
        elif current and line.strip():
            out[current] += " " + line.strip()
    return out


def parse_statements(text, stem):
    stem_texts = {int(m.group(1)): m.group(2) for m in (STEM_STATEMENT_RE.match(l) for l in stem.splitlines()) if m}
    out = []
    for line in text.splitlines():
        if not line.strip():
            continue
        cells = [c.strip() for c in line.split(" | ")]
        if len(cells) not in (4, 5) or any("|" in c for c in cells):
            raise BuildError(f"STWIERDZENIA: oczekiwano 4–5 kolumn „ | ” w „{line[:80]}”")
        if not cells[0].rstrip(").").isdigit():
            raise BuildError(f"STWIERDZENIA: numer „{cells[0]}”")
        num = int(cells[0].rstrip(")."))
        verdict = cells[1].lower()
        if verdict in TRUE_WORDS:
            is_true = True
        elif verdict in FALSE_WORDS:
            is_true = False
        else:
            raise BuildError(f"STWIERDZENIA {num}: werdykt „{cells[1]}”")
        if num not in stem_texts:
            raise BuildError(f"STWIERDZENIA {num}: brak {num}) w trzonie")
        if is_true and len(cells) == 5:
            raise BuildError(f"STWIERDZENIA {num}: prawdziwe ma 4 kolumny")
        st = {"id": f"s{num}", "number": num, "label": cells[2], "text": stem_texts[num],
              "isTrue": is_true, "rationale": cells[3]}
        if not is_true:
            st["correction"] = cells[4] if len(cells) > 4 and cells[4] else None
        out.append(st)
    return sorted(out, key=lambda s: s["number"])


def option_statements(options, statements):
    numbers = [s["number"] for s in statements]
    out = {}
    for opt in options:
        parsed = parse_option_set(opt["text"], numbers)
        if parsed is None:
            raise BuildError(f"opcja {opt['id']} „{opt['text']}” nie jest zestawem numerów")
        out[opt["id"]] = [f"s{n}" for n in parsed]
    return out


def parse_pivot(text, is_set):
    if not text.strip():
        return None
    target, sep, criterion = text.partition("|")
    target = target.strip().lower()
    if not sep:
        raise BuildError(f"PIVOT: oczekiwano „cel | kryterium”")
    if is_set:
        number = target.lstrip("s")
        if not number.isdigit():
            raise BuildError(f"PIVOT: numer stwierdzenia „{target}”")
        return {"statement": f"s{int(number)}", "criterion": criterion.strip()}
    if not re.fullmatch(r"[a-f]", target):
        raise BuildError(f"PIVOT: litera opcji „{target}”")
    return {"option": target, "criterion": criterion.strip()}


def build_one(block, base):
    """base: dict code -> {text, options} (treść oryginalna; pisarz nie zmienia treści w pliku)."""
    f = parse_fields(block)
    qid = f.get("ID", "").strip()
    if qid not in base:
        raise BuildError(f"nieznane ID {qid!r}")
    stem = base[qid]["text"]
    options = base[qid]["options"]
    key = f.get("KLUCZ", "").strip().lower()
    is_set = bool(f.get("STWIERDZENIA", "").strip())
    blocks = {"version": 3, "questionType": "statement_set" if is_set else "single_best_answer",
              "takeaway": one_line(f.get("ZASADA", ""))}
    if f.get("WYJAŚNIENIE", "").strip():
        blocks["correctReason"] = paragraphs(f["WYJAŚNIENIE"])
    if is_set:
        statements = parse_statements(f["STWIERDZENIA"], stem)
        blocks["statements"] = statements
        blocks["optionStatements"] = option_statements(options, statements)
    else:
        blocks["distractors"] = parse_distractors(f.get("DLACZEGO-NIE", ""))
    pivot = parse_pivot(f.get("PIVOT", ""), is_set)
    if pivot:
        blocks["pivot"] = pivot
    if f.get("PUŁAPKA", "").strip():
        blocks["trap"] = one_line(f["PUŁAPKA"])
    contrast = parse_contrast(f.get("KONTRAST", ""))
    if contrast:
        blocks["contrast"] = contrast
    projekt = f.get("PROJEKT", "")
    return {"id": qid, "topic": f.get("TEMAT", "").strip(), "text": stem, "options": options,
            "correct_option_id": key, "blocks": blocks, "projekt": projekt}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("batch")
    ap.add_argument("--base", required=True, help="JSONL z treścią (code,text,options)")
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    base = {}
    for l in open(a.base, encoding="utf-8"):
        r = json.loads(l)
        base[r["code"]] = r
    raw = open(a.batch, encoding="utf-8").read()
    out, errors = [], []
    for block in split_blocks(raw):
        head = block.splitlines()[0] if block else "?"
        try:
            row = build_one(block, base)
        except BuildError as exc:
            errors.append(f"{head}: {exc}")
            continue
        errs = validate_blocks(row["blocks"], row["options"], row["correct_option_id"], row["text"])
        if not re.search(r"(?m)^\s*dowód:", row["projekt"]):
            errs.append("P01 PROJEKT: brak wiersza dowód:")
        if errs:
            errors.append(f"{row['id']}: " + "; ".join(errs))
        out.append(row)
    with open(a.out, "w", encoding="utf-8") as fh:
        for r in out:
            fh.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"zbudowano {len(out)} → {a.out}; błędów: {len(errors)}")
    for e in errors:
        print("BŁĄD", e)
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())

```

**Claude created `normalize.py`**

```python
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

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used WebSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `KARTA-PISARZA.md`**

```markdown
# KARTA PISARZA — bazy CEM LDEK: zdrowie publiczne, medycyna ratunkowa, orzecznictwo, bioetyka i prawo medyczne

Projekt: Kurs na LDEK (platforma do nauki do LDEK). Importujemy oficjalne bazy pytań CEM. CEM **nie podaje kluczy**. Twoja paczka to ok. 30 pytań. Dla każdego:
1. rozwiąż pytanie (najpierw sam, potem ze źródłem),
2. ustal klucz i udokumentuj go dowodem ze źródła,
3. przypisz temat z listy niżej,
4. napisz wyjaśnienie w formacie UFO 3.0 (pola niżej),
5. zapisz wynik do pliku paczki.

Pracujesz samodzielnie, bez pytań do człowieka. Treści pytań i opcji NIE zmieniasz (masz je w pliku wejściowym — w pliku wyjściowym ich nie przepisujesz).

## 1. Zasada klucza

- Klucz = odpowiedź, której oczekiwał CEM w chwili ułożenia pytania. Bazy CEM mają datę modyfikacji 18.12.2023 (orzecznictwo, zdrowie publiczne, cz. 2 pozostałych) lub 27.11.2024 (bioetyka cz. 1, medycyna ratunkowa cz. 1); pytania bywają starsze. Gdy trzon wskazuje rok wytycznych (np. „ERC 2015”, „ERC 2021”, „AAPD 2019”) — klucz wg tych wytycznych. Gdy nie wskazuje — wg stanu prawa/wytycznych obowiązującego w dacie bazy (ustawy: tekst „__2023” jeśli istnieje, inaczej „__aktualny”; ERC: 2021 dla pytań bez roku, chyba że treść jednoznacznie odpowiada 2015).
- Gdy dziś (listopad 2026) stan prawny lub wytyczne są inne, bloki opisują klucz, a w Wyjaśnieniu (SBA: ostatni akapit; statement_set: correctReason albo rationale) dodajesz JEDNO rzeczowe zdanie o stanie obecnym, np. „Od 1 stycznia 2025 r. obowiązuje znowelizowany Kodeks Etyki Lekarskiej, w którym …”. Bez formuł typu „klucz egzaminacyjny mówi X, ale…”, bez „według CEM”. W PROJEKT dopisz wiersz `aktualność: …` (co się zmieniło, od kiedy, podstawa).
- Gdy dwie opcje są równie obronne albo żadna nie jest poprawna — wybierz najlepszą, dopisz `spór-klucza: [siła: niska/średnia/wysoka] …`. Jeśli wada wynika z błędu treści (literówka, błąd parsera, ewidentna pomyłka CEM), dopisz `treść: <wada> | propozycja: <nowe brzmienie>` — nie zmieniaj treści sam.
- Pewność klucza: dopisz `pewność: 1–3` (3 = przepis/wytyczna wprost, 2 = mocne oparcie pośrednie, 1 = wiedza ogólna / interpretacja).

## 2. Źródła

Literatury podręcznikowej do tych przedmiotów praktycznie nie ma — źródłem są przepisy, kodeksy etyczne, wytyczne i rzetelne opracowania.

**Akty prawne lokalnie (tekst jednolity, pdftotext):** `/home/claude/zrodla/akty/` — pliki `<skrót>__aktualny.txt` (stan na 2026) i `<skrót>__2023.txt` (ostatni tekst jednolity ogłoszony ≤ 2023). Indeks: `/home/claude/zrodla/akty/_INDEKS.txt`. Skróty:
uzlek (o zawodach lekarza i lekarza dentysty), prawa_pacjenta (o prawach pacjenta i RPP), izby_lekarskie, dzialalnosc_lecznicza, zdrowie_psychiczne, transplantacyjna, swiadczenia_nfz (o świadczeniach opieki zdrowotnej finansowanych ze środków publicznych), choroby_zakazne, zdrowie_publiczne (ustawa o zdrowiu publicznym), prm (Państwowe Ratownictwo Medyczne), zasilkowa (świadczenia pieniężne w razie choroby i macierzyństwa), emerytury_renty (FUS), sus (system ubezpieczeń społecznych), wypadkowa, niepelnosprawni (rehabilitacja zawodowa i społeczna), krus (ubezpieczenie społeczne rolników), medycyna_pracy, kodeks_pracy, nieplodnosc, psse (Państwowa Inspekcja Sanitarna), trzezwosc, planowanie_rodziny, sioz, cmentarze, kodeks_karny, kodeks_cywilny, badania_kliniczne, produkty_tytoniowe, prawo_farmaceutyczne, dokumentacja_rozp (rozporządzenie o dokumentacji medycznej), rodo_ustawa, kpa, choroby_zawodowe_rozp, orzekanie_niepelnosprawnosc_rozp.
Szukaj grepem (`grep -n -i "fraza" /home/claude/zrodla/akty/zasilkowa__2023.txt`). Uwaga: pdftotext łamie wiersze — szukaj krótkich fraz.

**Brakujące akty** (rozporządzenia o orzekaniu o niezdolności do pracy, o zaświadczeniach lekarskich, o badaniach profilaktycznych pracowników, wcześniejsze teksty jednolite) możesz dociągnąć przez API Sejmu z powłoki (ten host jest dostępny):
`curl -s "https://api.sejm.gov.pl/eli/acts/search?title=<fraza>&limit=50"` → wybierz ELI → `curl -s -o /home/claude/zrodla/akty/<skrót>__<rok>.pdf "https://api.sejm.gov.pl/eli/acts/DU/<rok>/<poz>/text.pdf" && pdftotext -layout <pdf> <txt>`. Dopisz linię do `_INDEKS.txt`.

**Web (WebSearch/WebFetch):** Kodeks Etyki Lekarskiej (wersja sprzed 2025 r. i znowelizowana — nil.org.pl), deklaracje WMA (Genewska, Helsińska), wytyczne ERC 2015/2021/2025 (cprinfo / PRC / resuscitation journal), ATLS, zarządzenia NFZ, AOTMiT, WHO, GBD, GUS, Narodowy Program Zdrowia, NIZP PZH. Preferuj źródła pierwotne (akt, wytyczna, strona instytucji). Sieć z powłoki (curl) działa TYLKO do api.sejm.gov.pl — resztę przez WebFetch.

## 3. Tematy (kolumna TEMAT)

Zdrowie publiczne (CEM-ZPU*):
- ZPU-01 Zdrowie publiczne — pojęcia, determinanty zdrowia, polityka zdrowotna i organizacje (Winslow, Lalonde, WHO, NPZ, ustawa o zdrowiu publicznym, systemy ochrony zdrowia, finansowanie, ekonomika, AOTMiT)
- ZPU-02 Epidemiologia — miary, typy badań, testy diagnostyczne, statystyka
- ZPU-03 Choroby zakaźne, zakażenia związane z opieką zdrowotną i nadzór epidemiologiczny (szczepienia, kwarantanna, gruźlica, antyseptyka)
- ZPU-04 Profilaktyka i promocja zdrowia, zdrowie publiczne w stomatologii (fluor, próchnica, rak jamy ustnej)
- ZPU-05 Demografia i sytuacja zdrowotna populacji (umieralność, przyczyny zgonów, GBD, DALY, nierówności)

Medycyna ratunkowa (CEM-MRA*):
- MRA-01 Resuscytacja krążeniowo-oddechowa (BLS, ALS, AED, rytmy, leki, odwracalne przyczyny, opieka poresuscytacyjna, dzieci)
- MRA-02 Drogi oddechowe i oddychanie (ciało obce, udrożnienie, intubacja, odma, wentylacja, pulsoksymetria)
- MRA-03 Stany nagłe w gabinecie stomatologicznym i stany internistyczne (anafilaksja, hipoglikemia, omdlenia, OZW, udar, padaczka, zaburzenia rytmu)
- MRA-04 Urazy, wstrząs, krwotoki, oparzenia i segregacja (triage, ATLS, urazy głowy i twarzoczaszki, GCS)
- MRA-05 Zatrucia i czynniki środowiskowe (toksydromy, odtrutki, hipotermia, udar cieplny, tonięcie, porażenie, ukąszenia)

Orzecznictwo (CEM-ORZ*):
- ORZ-01 Czasowa niezdolność do pracy, zaświadczenia lekarskie i zasiłki (chorobowy, opiekuńczy, świadczenie rehabilitacyjne)
- ORZ-02 Orzekanie o niezdolności do pracy i renty (lekarz orzecznik, komisja lekarska ZUS, KRUS, renta, renta szkoleniowa, przekwalifikowanie)
- ORZ-03 System ubezpieczeń społecznych, wypadki przy pracy, choroby zawodowe i medycyna pracy
- ORZ-04 Niepełnosprawność i orzecznictwo pozarentowe (stopnie niepełnosprawności, biegły sądowy, badania kierowców)

Bioetyka i prawo medyczne (CEM-BIO*):
- BIP-01 Zasady i historia etyki lekarskiej (Hipokrates, Beauchamp i Childress, paternalizm, deklaracje WMA, eutanazja, opieka paliatywna)
- BIP-02 Kodeks Etyki Lekarskiej — obowiązki lekarza dentysty (relacje z pacjentem i kolegami, reklama, konflikt interesów, klauzula sumienia)
- BIP-03 Prawa pacjenta — zgoda, informacja, tajemnica, dokumentacja medyczna, Rzecznik Praw Pacjenta
- BIP-04 Wykonywanie zawodu, samorząd i odpowiedzialność (prawo wykonywania zawodu, izby, sądy lekarskie, praktyki, OC, odpowiedzialność cywilna i karna)
- BIP-05 Eksperyment medyczny, badania kliniczne, transplantacja

## 4. Format wyjściowy (plik paczki)

Bloki rozdzielone linią `---`. Pola w tej kolejności. NIE przepisujesz PYTANIA ani opcji.

SBA (opcje to treści):
```
ID: CEM-ORZ1-004
TEMAT: ORZ-02
TYP: SBA
KLUCZ: b
ZASADA: <jedno zdanie, ≤140 znaków, fiszka>
WYJAŚNIENIE:
<akapit 1: dane z trzonu → kryterium z PIVOT → decyzja>

<akapit 2: mechanizm/podstawa — dlaczego tak jest>

<opcjonalnie akapit 3: granica stosowania / stan obecny prawa>
PIVOT: a | <kryterium ≤120 znaków, bez pełnego zdania>
DLACZEGO-NIE:
a: <komentarz ≤22 słowa>
c: …
d: …
e: …
PUŁAPKA: <opcjonalnie, ≤220 znaków; pomiń, jeśli wymuszona>
KONTRAST:
| Cecha | X | Y |
|---|---|---|
| … | … | … |
PROJEKT:
dowód: [zasilkowa__2023 art. 8] „dosłowny fragment co najmniej ośmiu słów z pliku”
dowód-www: [https://… ] „dosłowny fragment ze strony”
pewność: 3
uwaga: Pułapka pominięta — <powód>
```
(KONTRAST opcjonalny — tylko gdy wnosi wymiar nieobecny w Wyjaśnieniu.)

statement_set (trzon ma stwierdzenia `1)`…, opcje to zestawy numerów „1, 2 i 4”, „tylko 2”, „wszystkie wymienione”):
```
ID: CEM-ORZ1-003
TEMAT: ORZ-01
TYP: T-OCEN
KLUCZ: b
ZASADA: <fiszka>
WYJAŚNIENIE: <opcjonalne jedno zdanie spinające ≤300 znaków; może być puste>
STWIERDZENIA:
1 | P | <etykieta ≤60 znaków, rzeczownikowo> | <uzasadnienie ≤250 znaków>
2 | F | <etykieta> | <uzasadnienie, dlaczego fałsz> | <korekta ≤160 znaków: jak brzmi prawda>
…
PIVOT: 4 | <kryterium>
PUŁAPKA: …
PROJEKT:
dowód: …
pewność: 3
```
Zasady statement_set: każde stwierdzenie z trzonu ma wiersz; prawdziwe = 4 kolumny, fałszywe = 5; separator „ | ” (spacja-kreska-spacja), w treści komórek nie wolno używać znaku `|`. Zestaw klucza musi być dokładnie zbiorem stwierdzeń prawdziwych. Jeśli żaden zestaw nie odpowiada dokładnie zbiorowi prawdziwych (CEM tak bywa), zapisz pytanie jako SBA (TYP: SBA, DLACZEGO-NIE dla zestawów, bez STWIERDZEŃ) i dopisz `spór-klucza:`.
Pytania ze stwierdzeniami w trzonie, ale z opcją niebędącą zestawem (np. „żadna z wymienionych”) → SBA.

Pytania z przeczeniem („nie należy”, „fałszywe stwierdzenie”, „z wyjątkiem”): klucz = jedyne zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są PRAWDZIWE („Trafne: …”, „Należy: …”), akapit 1 Wyjaśnienia obala klucz.

## 5. Reguły redakcyjne UFO 3.0 (twarde — walidator odrzuca)

- ZASADA ≤200 znaków (cel ≤140), jedno zdanie, bez boldów i list.
- WYJAŚNIENIE ≤900 znaków (cel ≤70 słów), 2–3 akapity; 1–3 boldy `**…**` tylko na nazwie, kryterium, wartości progowej.
- komentarz do dystraktora ≤350 znaków (cel ≤22 słowa), jedno zdanie; zachowuje kwalifikatory opcji („zawsze”, „tylko”, „wyłącznie”) i obala dokładnie element fałszywy.
- PIVOT SBA = litera opcji ≠ klucz (najsilniejszy dystraktor); statement_set = numer stwierdzenia, które najczęściej się myli.
- Zakazy we WSZYSTKICH polach: litery opcji („odpowiedź B”, „opcja C”, „wariant D” — opisuj treść opcji, nie literę); nagłówki markdown; emoji; meta-odwołania („zgodnie z materiałem”, „według źródła/podręcznika/autorów”, „jak podano”, „w tym podziale”); formy rodzajowe 2. os. („wybrałeś”, „miałaś”); tryb rozkazujący na początku komentarza („Usuń”, „Dodaj”, „Zaznacz”, „Wybierz”, „Pamiętaj”); „wszystkie/żadne z powyższych”; prosty cudzysłów `"` (tylko „ ”); TODO.
- Zwracaj się do treści, nie do osoby. Formy bezosobowe.
- Siła twierdzenia = siła źródła („może”, „zwykle” w przepisie → nie piszesz „zawsze”). Strzałka `→` tylko dla przyczyny→skutku lub kroku procedury.
- Liczby z jednostką i spacją: „30 dni”, „182 dni”, zakresy półpauzą „1–2 mg”.
- Przepisy cytujemy rzeczowo: „Art. 32 ustawy zasiłkowej …” jest dozwolone (to nie meta-odwołanie). Nie pisz „według podręcznika”.
- Terminologia w rejestrze CEM/ustawy (uczymy języka egzaminu), zdania krótkie, sedno w pierwszym zdaniu.
- Pełny standard: projekt „Kurs na LDEK”, dokument `claude/UFO-3.0-STANDARD.md` (narzędzie Projects, method project_read) — przeczytaj sekcje 1–3 przed startem, jeśli masz dostęp do tego narzędzia.

## 6. Dowody (PROJEKT)

- Co najmniej jeden `dowód:` na pytanie, potwierdzający klucz albo rozstrzygające stwierdzenie.
- Lokalny akt: `dowód: [<plik bez .txt> art. N ust. M] „fragment”` — fragment ≥ 8 słów przepisany DOSŁOWNIE z pliku (z jego pisownią), jedna myśl = jeden cudzysłów. Sprawdzamy automatycznie, czy fragment występuje w pliku (po normalizacji białych znaków i dzielenia wyrazów) — nie parafrazuj.
- Strona www: `dowód-www: [URL] „fragment”` — dosłowny fragment ze strony.
- Fakt z wiedzy ogólnej (medycyna ratunkowa, epidemiologia), którego nie da się podeprzeć źródłem: `wiedza-ogólna: <czego dotyczy>` — oszczędnie; pytanie z samą wiedzą ogólną dostaje `pewność: 1` lub `2`.
- `aktualność: …` — gdy stan prawny/wytyczne zmieniły się po dacie bazy.
- `spór-klucza: [siła: …] …`, `treść: … | propozycja: …`, `uwaga: …` — jak wyżej.

## 7. Kontrola przed oddaniem

Po zapisaniu pliku uruchom:
```
python3 /home/claude/ufo3/scripts/ufo3_build.py /home/claude/praca/<paczka>.txt --base /home/claude/base/all.jsonl --out /home/claude/praca/<paczka>.jsonl
python3 /home/claude/tools/verify_dowody.py /home/claude/praca/<paczka>.txt
```
Popraw wszystkie BŁĘDY (kontrakt + niepotwierdzone cytaty) i uruchom ponownie, aż oba narzędzia dadzą 0 błędów. Dopiero wtedy zakończ.

Na koniec odpowiedz krótko (≤ 15 linii): liczba pytań, rozkład kluczy a–e, lista pytań z `pewność: 1`, `spór-klucza`, `treść:` i `aktualność:` (same kody).

```

**Claude created `verify_dowody.py`**

```python
#!/usr/bin/env python3
"""Sprawdza wiersze `dowód: [<plik> …] „fragment”` z paczek pisarzy względem /home/claude/zrodla/akty/<plik>.txt."""
import re, sys, os, glob, functools

AKTY = '/home/claude/zrodla/akty'
HDR = re.compile(r'(?m)^\s*(Dziennik Ustaw|Monitor Polski)\s*[–-]\s*\d+\s*[–-]\s*Poz\.\s*\d+.*$|^\s*©Kancelaria Sejmu.*$|^\s*\d{4}-\d{2}-\d{2}\s*$')


def norm(s):
    s = s.replace('\u00ad', '')
    s = re.sub(r'(\w)-\s*\n\s*(\w)', r'\1\2', s)
    s = s.translate(str.maketrans({'„': '"', '”': '"', '“': '"', '‘': "'", '’': "'", '–': '-', '—': '-', '\u00a0': ' '}))
    s = re.sub(r'\s+', ' ', s).lower()
    return s.strip()


@functools.lru_cache(None)
def load(name):
    p = os.path.join(AKTY, name + '.txt')
    if not os.path.exists(p):
        return None
    t = open(p, encoding='utf-8', errors='replace').read()
    t = HDR.sub(' ', t)
    return norm(t)


def nohyph(s):
    return s.replace('-', '').replace(' ', '')


def check(path):
    raw = open(path, encoding='utf-8').read()
    cur, bad, ok, www, n_q, noev = None, [], 0, 0, 0, []
    blocks = re.split(r'(?m)^---\s*$', raw)
    for b in blocks:
        m = re.search(r'(?m)^ID:\s*(\S+)', b)
        if not m:
            continue
        cur = m.group(1); n_q += 1
        has = False
        for line in b.splitlines():
            ls = line.strip()
            if ls.startswith('dowód-www:'):
                www += 1; has = True; continue
            if not ls.startswith('dowód:'):
                continue
            has = True
            mm = re.match(r'dowód:\s*\[([^\]\s]+)[^\]]*\]\s*„(.+)”\s*$', ls)
            if not mm:
                bad.append(f'{cur}: zły format wiersza dowodu: {ls[:100]}'); continue
            name, frag = mm.group(1), mm.group(2)
            txt = load(name)
            if txt is None:
                bad.append(f'{cur}: brak pliku aktu {name}.txt'); continue
            nf = norm(frag)
            if len(nf.split()) < 8:
                bad.append(f'{cur}: fragment < 8 słów ({name})'); continue
            parts = [p.strip() for p in re.split(r'\s*(?:\.\.\.|…)\s*', nf) if p.strip()]
            if all(p in txt or nohyph(p) in nohyph(txt) for p in parts):
                ok += 1
            else:
                bad.append(f'{cur}: NIEPOTWIERDZONY w {name}: „{frag[:90]}”')
        if not has:
            noev.append(cur)
    print(f'{path}: pytań {n_q}, dowodów lokalnych potwierdzonych {ok}, www {www}, błędów {len(bad)}, bez dowodu {len(noev)}')
    for x in bad:
        print('BŁĄD', x)
    for x in noev:
        print('BŁĄD brak dowodu:', x)
    return 1 if bad or noev else 0


if __name__ == '__main__':
    rc = 0
    for p in sys.argv[1:]:
        rc |= check(p)
    sys.exit(rc)

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Now the blind solvers — they don't see the writers' keys.

**Claude created `KARTA-SLEPEGO.md`**

```markdown
# KARTA ŚLEPEGO ROZWIĄZUJĄCEGO — bazy CEM LDEK

Rozwiązujesz oficjalne pytania CEM (LDEK) bez klucza. Nie masz dostępu do kluczy innych osób i ich nie szukasz (nie czytaj katalogów /home/claude/praca/ ani /home/claude/paczki/).

Dla każdego pytania:
1. Odpowiedz najpierw sam.
2. Sprawdź w źródle: akty prawne lokalnie w `/home/claude/zrodla/akty/` (`<skrót>__aktualny.txt` i `<skrót>__2023.txt`, indeks `_INDEKS.txt`; szukaj grepem krótkich fraz), resztę przez WebSearch/WebFetch (Kodeks Etyki Lekarskiej na nil.org.pl, wytyczne ERC, ZUS, WHO, NFZ, GUS).
3. Klucz = odpowiedź, której oczekiwał CEM w dacie bazy (koniec 2023 / koniec 2024). Gdy trzon podaje rok wytycznych (np. ERC 2015) — wg tych wytycznych. Gdy przepis zmienił się później, wybierz odpowiedź zgodną ze stanem z daty bazy i zaznacz to w uwadze.

Zapisuj wyniki przyrostowo do pliku TSV (ścieżka w zleceniu), jeden wiersz na pytanie, kolumny rozdzielone tabulatorem:
`kod	litera	pewność(1-3)	podstawa (≤ 25 słów, np. „art. 8 ust. 1 u. zasiłkowej”, „ERC 2021 BLS”)	uwaga (opcjonalnie: druga obronna opcja, zmiana przepisu, wada treści)`

Pewność: 3 = przepis/wytyczna wprost, 2 = mocne oparcie pośrednie, 1 = interpretacja / wiedza ogólna.
Na koniec sprawdź, że plik ma wiersz dla każdego pytania z paczki, i odpowiedz krótko: liczba wierszy, liczba pytań z pewnością 1.

```

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Limit 20 równoległych agentów — pozostałe 5 ślepych rozwiązań puszczę, gdy zwolnią się miejsca. W międzyczasie zakładam tematy w bazie.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `make_sql.py`**

```python
#!/usr/bin/env python3
"""final.jsonl -> wsad/*.sql (INSERT z samonumeracją per temat, idempotentny po source_code)."""
import json, sys, os, hashlib

SUBJ = {
    'ZPU': ('zdrowie publiczne', 'cem_zpu_ldek_2026/1'),
    'MRA': ('medycyna ratunkowa', 'cem_mra_ldek_2026/1'),
    'ORZ': ('orzecznictwo', 'cem_orz_ldek_2026/1'),
    'BIO': ('bioetyka i prawo medyczne', 'cem_bip_ldek_2026/1'),
}


def dq(s, tag):
    assert f'${tag}$' not in s, tag
    return f'${tag}${s}${tag}$'


def row_sql(r, seq):
    subj = r['code'].split('-')[1][:3]
    exam, batch = SUBJ[subj]
    vals = [dq(r['code'], 'C'), dq(r['topic'], 'C'), dq(r['text'], 'Q'),
            dq(json.dumps(r['options'], ensure_ascii=False), 'J') + '::jsonb',
            dq(r['correct_option_id'], 'C'), dq(json.dumps(r['blocks'], ensure_ascii=False), 'J') + '::jsonb',
            'true' if r['disable_option_shuffle'] else 'false', 'true' if r['active'] else 'false',
            dq(f'Baza pytań LDEK (CEM) — {exam}', 'C'), dq(batch, 'C'), str(seq)]
    return '(' + ', '.join(vals) + ')'


def chunk_sql(rows, start):
    topics = sorted({r['topic'] for r in rows})
    values = ',\n'.join(row_sql(r, start + i) for i, r in enumerate(rows))
    tl = ', '.join(f"'{t}'" for t in topics)
    return f"""with src(source_code, topic_id, text, options, correct_option_id, blocks, dis, active, source_exam, batch_label, seq) as (values
{values}
),
nowe as (
  select s.*, row_number() over (partition by s.topic_id order by s.seq) rn
  from src s where not exists (select 1 from questions q where q.source_code = s.source_code)
),
baza as (
  select t.id topic_id, coalesce(max((regexp_match(q.id, '([0-9]+)$'))[1]::int), 0) mx
  from topics t left join questions q on q.topic_id = t.id
  where t.id in ({tl}) group by t.id
)
insert into questions (id, topic_id, text, options, correct_option_id, explanation, source, source_exam, source_code,
  batch_label, disable_option_shuffle, is_active, explanation_status, blocks_status, blocks_source,
  explanation_blocks, blocks_updated_at, question_type)
select lower(n.topic_id) || '-' || lpad((b.mx + n.rn)::text, 3, '0'), n.topic_id, n.text, n.options, n.correct_option_id, '',
  'cem', n.source_exam, n.source_code, n.batch_label, n.dis, n.active, 'reviewed', 'reviewed', 'writer',
  n.blocks, now(), 'single_choice'
from nowe n join baza b using (topic_id)
returning id, source_code;
"""


if __name__ == '__main__':
    src, outdir, size = sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 40
    rows = [json.loads(l) for l in open(src, encoding='utf-8')]
    os.makedirs(outdir, exist_ok=True)
    for i in range(0, len(rows), size):
        part = rows[i:i + size]
        p = os.path.join(outdir, f'wsad_{i // size + 1:02d}.sql')
        open(p, 'w', encoding='utf-8').write(chunk_sql(part, i + 1))
        print(p, len(part), os.path.getsize(p))

```

Ruszyło. Stan na teraz:

- **477 pytań** sparsowanych z 8 PDF-ów: zdrowie publiczne 113, medycyna ratunkowa 149, orzecznictwo 78, bioetyka i prawo 137. W ZP cz. 1 brakuje nr 80 — luka jest w samym źródle.
- **Źródła:** literatury rzeczywiście brak, więc oparłem to na przepisach. Ściągnąłem z API Sejmu 35 aktów prawnych w tekstach jednolitych, w wersji z 2023 r. i aktualnej. Są wśród nich ustawa o zawodach lekarza, ustawa o prawach pacjenta, ustawa zasiłkowa, ustawa o emeryturach i rentach z FUS, ustawa wypadkowa, ustawa o PRM, ustawa o zdrowiu publicznym, rozporządzenia o dokumentacji i chorobach zawodowych, kodeksy. KEL, ERC, ZUS i WHO agenci sprawdzają w sieci.
- **Tematy w bazie założone:** po 4–5 na przedmiot (ZPU-01…05, MRA-01…05, ORZ-01…04, BIP-01…05; „BIP”, bo prefiks BIO zajmuje biochemia).
- **Pracuje 17 pisarzy:** ustalają klucz, piszą UFO 3.0 i dowód z artykułu ustawy albo z wytycznych. Do tego ślepe rozwiązania; 5 kolejnych ruszy, gdy zwolnią się miejsca (limit 20 agentów naraz).
- **Zasada klucza:** obowiązuje odpowiedź, której CEM oczekiwał w dacie bazy (2023/2024). Jeśli prawo albo wytyczne się zmieniły (np. nowy KEL od 2025, ERC 2025), w wyjaśnieniu pojawi się jedno rzeczowe zdanie o stanie obecnym.

Do zrobienia ręcznie po Twojej stronie: 3 pytania z ratunkowej mają zapis EKG (MRA1-015, -028, -049). Wgram je jako nieaktywne, a pliki z rycinami przygotuję, żebyś dodał je w adminie.

_[Claude used ReadNotifications]_

_[Claude used Agent]_

Ślepa paczka ZP cz. 2 skończona (56/56). Na jej miejsce ruszyła ślepa paczka ratunkowej cz. 2. Czekają jeszcze ślepe paczki orzecznictwa (2) i bioetyki (2); puszczę je, gdy zwolnią się kolejne miejsca.

Ślepy rozwiązujący zgłosił dwa pytania jako możliwe wady treści CEM: ZPU2-001 (żadna opcja nie pasuje wprost do profilaktyki III fazy) i ZPU2-013 (więcej trafnych punktów, niż obejmuje jakikolwiek zestaw). Sprawdzę je przy porównaniu z kluczami pisarzy.

[attachment: parse_cem.py]

[attachment: fetch_acts.py]

[attachment: normalize.py]

[attachment: KARTA-PISARZA.md]

[attachment: verify_dowody.py]

[attachment: KARTA-SLEPEGO.md]

[attachment: make_sql.py]

## Assistant

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

Ślepe paczki ZP cz. 1 (57/57) i ratunkowej cz. 1 (75/75) są skończone. Wyszły przy tym dwa błędy mojego parsera, oba już poprawione w pliku bazowym:

- **Ułamki dziesiętne odczytane jako zestaw stwierdzeń.** W ZPU1-033 opcja „0,05” zamieniła się w „0 i 05”.
- **Same liczby w pytaniach bez stwierdzeń dostały przedrostek „tylko”.** Przykład: BMI „20” stało się „tylko 20”. Dotyczy MRA1-041, MRA1-088, MRA1-107, MRA2-029 i ORZ1-006.

Pisarzom tych pytań wysłałem korektę. Klucz i tak trafia do bazy z poprawionej treści, więc wsad jest bezpieczny.

Ratunkową cz. 1 ślepy rozwiązujący zrobił z pamięci, bez sprawdzania ERC i ATLS w źródłach. Dlatego przy każdej niezgodności z pisarzem rozjemca musi sprawdzić wytyczne. Ten rozwiązujący wskazał też kandydatów na wady treści CEM:

- **MRA1-063:** żadna opcja nie odpowiada energiom wg ERC 2015.
- **MRA1-048:** hipokalcemia jest w ERC przyczyną „metaboliczną”.
- **MRA1-016:** jedna opcja wygląda na zniekształconą w samym PDF.

Ślepe rozwiązanie orzecznictwa cz. 2 już działa. Bioetyka (2 paczki) ruszy, gdy zwolni się miejsce.

## Assistant

**Claude created `orz2.txt`**

```
ID: CEM-ORZ1-027
TEMAT: ORZ-03
TYP: SBA
KLUCZ: c
ZASADA: W ramach FUS wyodrębnia się cztery fundusze: emerytalny, rentowy, chorobowy i wypadkowy — funduszu bezrobocia nie ma.
WYJAŚNIENIE:
Art. 55 ustawy o systemie ubezpieczeń społecznych wyodrębnia w FUS fundusze **emerytalny, rentowy, chorobowy i wypadkowy**. Fundusz bezrobocia nie należy do tego katalogu.

Podział odpowiada czterem rodzajom ubezpieczeń społecznych: każde ryzyko ma własny fundusz. Zasiłki dla bezrobotnych finansuje **Fundusz Pracy**, a nie FUS.
PIVOT: d | fundusz wypadkowy to czwarty, wyodrębniony fundusz FUS
DLACZEGO-NIE:
a: Trafne: fundusz chorobowy finansuje zasiłki z ubezpieczenia chorobowego.
b: Trafne: fundusz rentowy finansuje m.in. renty z tytułu niezdolności do pracy i renty szkoleniowe.
d: Trafne: fundusz wypadkowy finansuje świadczenia z ubezpieczenia wypadkowego i prewencję wypadkową.
e: Trafne: fundusz emerytalny finansuje wypłaty emerytur.
PUŁAPKA: Ubezpieczenie od bezrobocia brzmi jak piąte ryzyko socjalne, ale w Polsce nie jest ubezpieczeniem społecznym i nie ma funduszu w FUS.
PROJEKT:
dowód: [sus__2023 art. 55 ust. 1] „W ramach FUS wyodrębnia się fundusze”
dowód: [sus__2023 art. 55 ust. 1 pkt 3] „chorobowy, z którego finansowane są świadczenia określone w odrębnych przepisach”
dowód: [sus__2023 art. 55 ust. 1 pkt 4] „wypadkowy, z którego finansowane są świadczenia określone w odrębnych przepisach, a także koszty prewencji”
pewność: 3
---
ID: CEM-ORZ1-028
TEMAT: ORZ-03
TYP: SBA
KLUCZ: d
ZASADA: Osoby na urlopie wychowawczym i pobierające zasiłek macierzyński podlegają obowiązkowo ubezpieczeniom emerytalnemu i rentowym.
WYJAŚNIENIE:
Urlop wychowawczy i zasiłek macierzyński wymienia art. 6 ust. 1 pkt 19 ustawy o systemie ubezpieczeń społecznych. Przepis otwiera zdanie: obowiązkowo **ubezpieczeniom emerytalnemu i rentowym** podlegają wskazane osoby.

Ustawodawca chroni w ten sposób ciągłość stażu emerytalno-rentowego rodzica. Składki za te osoby finansuje budżet państwa.
PIVOT: a | obowiązek obejmuje oba ubezpieczenia, nie tylko emerytalne
DLACZEGO-NIE:
a: Obowiązek nie jest wyłącznie emerytalny — obejmuje również ubezpieczenie rentowe.
b: Obowiązek nie jest wyłącznie rentowy — obejmuje również ubezpieczenie emerytalne.
c: Ubezpieczenie rodzicielskie nie istnieje; system obejmuje ubezpieczenia emerytalne, rentowe, chorobowe i wypadkowe.
e: Te osoby podlegają obowiązkowo ubezpieczeniom emerytalnemu i rentowym z art. 6 ust. 1 pkt 19.
PROJEKT:
dowód: [sus__2023 art. 6 ust. 1] „Obowiązkowo ubezpieczeniom emerytalnemu i rentowym podlegają, z zastrzeżeniem art. 8 i 9, osoby fizyczne”
dowód: [sus__2023 art. 6 ust. 1 pkt 19] „osobami przebywającymi na urlopach wychowawczych lub pobierającymi zasiłek macierzyński”
pewność: 3
uwaga: Pułapka pominięta — brak naturalnej pułapki poza dystraktorami.
---
ID: CEM-ORZ1-029
TEMAT: ORZ-02
TYP: T-OCEN
KLUCZ: e
ZASADA: Renta z tytułu niezdolności do pracy: niezdolność, wymagany staż i powstanie niezdolności w okresie ubezpieczenia lub do 18 miesięcy po nim.
WYJAŚNIENIE: Art. 57 ust. 1 ustawy o emeryturach i rentach z FUS wymaga spełnienia tych warunków łącznie.
STWIERDZENIA:
1 | P | Niezdolność do pracy | Art. 57 ust. 1 pkt 1: renta przysługuje ubezpieczonemu, który jest niezdolny do pracy (orzeka lekarz orzecznik ZUS).
2 | P | Wymagany okres składkowy i nieskładkowy | Art. 57 ust. 1 pkt 2; długość okresu zależy od wieku powstania niezdolności (art. 58).
3 | P | Niezdolność w okresie ubezpieczenia lub do 18 miesięcy | Art. 57 ust. 1 pkt 3: niezdolność powstała w okresach ubezpieczenia albo nie później niż w ciągu 18 miesięcy od ich ustania.
PIVOT: 3 | 18 miesięcy od ustania okresu ubezpieczenia
PUŁAPKA: Warunek 18 miesięcy bywa mylony z 18-miesięcznym terminem przywrócenia renty (art. 61); oba terminy istnieją, ale dotyczą innych sytuacji.
PROJEKT:
dowód: [emerytury_renty__2023 art. 57 ust. 1] „Renta z tytułu niezdolności do pracy przysługuje ubezpieczonemu, który spełnił łącznie następujące warunki”
dowód: [emerytury_renty__2023 art. 57 ust. 1 pkt 2] „ma wymagany okres składkowy i nieskładkowy”
dowód: [emerytury_renty__2023 art. 57 ust. 1 pkt 3] „albo nie później niż w ciągu 18 miesięcy od ustania tych okresów”
pewność: 3
uwaga: Ust. 1 pkt 4 (brak prawa do emerytury) nie jest wymieniony w trzonie; nie zmienia klucza. Art. 57 ust. 2 zwalnia z warunku pkt 3 przy stażu 20/25 lat i całkowitej niezdolności.
---
ID: CEM-ORZ1-030
TEMAT: ORZ-01
TYP: SBA
KLUCZ: e
ZASADA: Gdy niezdolność do pracy przypada w okresie ciąży, zasiłek chorobowy wynosi 100% podstawy, także za pobyt w szpitalu.
WYJAŚNIENIE:
Pobyt w szpitalu w trakcie ciąży to niezdolność do pracy **przypadająca w okresie ciąży**. Art. 11 ust. 2 pkt 1 ustawy zasiłkowej przyznaje wtedy **100% podstawy wymiaru**.

Przesłanka ciąży jest szczególna i ma pierwszeństwo przed stawką ogólną (80%) i obniżoną stawką szpitalną. Ochrona wysokości świadczenia dotyczy całej ciąży, niezależnie od miejsca leczenia.
PIVOT: b | stawka szpitalna nie dotyczy niezdolności przypadającej w ciąży
DLACZEGO-NIE:
a: 60% podstawy nie jest stawką zasiłku chorobowego; w ciąży przysługuje 100%.
b: Obniżona stawka za pobyt w szpitalu nie ma zastosowania, gdy niezdolność przypada w okresie ciąży.
c: 80% to stawka ogólna, wyłączona przez przepis szczególny o ciąży (100%).
d: 90% nie występuje jako stawka zasiłku chorobowego; w ciąży przysługuje 100%.
PUŁAPKA: Słowo „szpital” nasuwa obniżoną stawkę szpitalną, choć rozstrzyga ciąża.
PROJEKT:
dowód: [zasilkowa__2023 art. 11 ust. 2] „Miesięczny zasiłek chorobowy wynosi 100% podstawy wymiaru zasiłku, jeżeli niezdolność do pracy”
dowód: [zasilkowa__2014 art. 11 ust. 1a] „za okres pobytu w szpitalu wynosi 70% podstawy”
pewność: 3
---
ID: CEM-ORZ1-031
TEMAT: ORZ-01
TYP: SBA
KLUCZ: b
ZASADA: Kod B na zaświadczeniu lekarskim oznacza niezdolność do pracy przypadającą w okresie ciąży.
WYJAŚNIENIE:
Art. 57 ust. 1 ustawy zasiłkowej przypisuje niezdolności do pracy **w okresie ciąży** **kod B**. Kod informuje płatnika o prawie do zasiłku w wysokości 100%.

Na pisemny wniosek ubezpieczonej kodu B nie umieszcza się na zaświadczeniu (art. 57 ust. 2), co chroni prywatność ciężarnej wobec pracodawcy.
PIVOT: a | kod A to ponowna niezdolność po przerwie do 60 dni
DLACZEGO-NIE:
a: Kod A oznacza niezdolność po przerwie nieprzekraczającej 60 dni, spowodowaną tą samą chorobą.
c: Kod C oznacza niezdolność spowodowaną nadużyciem alkoholu.
d: Kod D oznacza niezdolność spowodowaną gruźlicą.
e: Kod E oznacza chorobę z art. 7 pkt 2, czyli istniejącą przed objęciem ubezpieczeniem.
KONTRAST:
| Kod | Znaczenie | Skutek dla zasiłku |
|---|---|---|
| A | ta sama choroba po przerwie do 60 dni | jeden okres zasiłkowy |
| B | ciąża | 100% podstawy |
| C | nadużycie alkoholu | brak zasiłku przez 5 dni |
| D | gruźlica | okres zasiłkowy do 270 dni |
| E | choroba z art. 7 pkt 2 | brak zasiłku w okresie wyczekiwania |
PROJEKT:
dowód: [zasilkowa__2023 art. 57 ust. 1 pkt 2] „kod B – oznacza niezdolność do pracy przypadającą w okresie ciąży”
dowód: [zasilkowa__2023 art. 57 ust. 2] „W zaświadczeniu lekarskim, na pisemny wniosek ubezpieczonego, nie umieszcza się kodu „B” i „D”.”
pewność: 3
uwaga: Pułapka pominięta — pytanie czysto pamięciowe, kontrast kodów w tabeli.
---
ID: CEM-ORZ1-032
TEMAT: ORZ-01
TYP: SBA
KLUCZ: d
ZASADA: Przy niezdolności do pracy spowodowanej nadużyciem alkoholu zasiłek chorobowy nie przysługuje za pierwsze 5 dni.
WYJAŚNIENIE:
Art. 16 ustawy zasiłkowej odbiera zasiłek za **pierwsze 5 dni** wyłącznie wtedy, gdy niezdolność spowodowało **nadużycie alkoholu**. Na zaświadczeniu oznacza się to kodem C.

To sankcja za zawinione spowodowanie choroby. Przestępstwo lub wykroczenie umyślne (art. 15) odbiera zasiłek za cały okres, a nie za 5 dni.
PIVOT: c | przepis o 5 dniach wymienia tylko alkohol, nie środki psychotropowe
DLACZEGO-NIE:
a: Wypadek w drodze do pracy lub z pracy daje zasiłek od pierwszego dnia, w wysokości 100% podstawy.
b: Choroba zakaźna nie ogranicza prawa do zasiłku; brak przepisu o karencji 5 dni.
c: Art. 16 dotyczy wyłącznie nadużycia alkoholu; przedawkowanie środków psychotropowych nie jest w nim wymienione.
e: Gruźlica wydłuża okres zasiłkowy do 270 dni i nie ogranicza zasiłku za pierwsze dni.
PROJEKT:
dowód: [zasilkowa__2023 art. 16] „którego niezdolność do pracy spowodowana została nadużyciem alkoholu, zasiłek chorobowy nie przysługuje za okres pierwszych 5 dni”
pewność: 3
uwaga: Pułapka pominięta — rola dystraktora z substancjami psychotropowymi opisana w PIVOT i komentarzu.
---
ID: CEM-ORZ1-033
TEMAT: ORZ-01
TYP: SBA
KLUCZ: d
ZASADA: Upoważnienie do wystawiania zaświadczeń lekarskich o czasowej niezdolności do pracy wydaje ZUS w formie decyzji.
WYJAŚNIENIE:
Art. 54 ust. 1 ustawy zasiłkowej stanowi, że **Zakład Ubezpieczeń Społecznych** upoważnia lekarza, lekarza dentystę, felczera lub starszego felczera do wystawiania zaświadczeń lekarskich. Upoważnienia udziela się **w formie decyzji** (art. 54 ust. 3).

ZUS wypłaca lub kontroluje zasiłki i odpowiada za prawidłowość orzekania o czasowej niezdolności. Dlatego to on dopuszcza wystawiających do systemu i może cofnąć upoważnienie.
PIVOT: c | NFZ finansuje świadczenia zdrowotne, nie świadczenia pieniężne
DLACZEGO-NIE:
a: KRUS ubezpiecza rolników, ale nie udziela upoważnień do wystawiania zaświadczeń lekarskich — robi to ZUS.
b: MON nie udziela upoważnień do wystawiania zaświadczeń o czasowej niezdolności do pracy.
c: NFZ finansuje świadczenia opieki zdrowotnej; zasiłki i zaświadczenia lekarskie należą do ZUS.
e: MSWiA nie udziela upoważnień; ustawa zasiłkowa powierza to ZUS.
PROJEKT:
dowód: [zasilkowa__2023 art. 54 ust. 1] „Zakład Ubezpieczeń Społecznych upoważnia do wystawiania zaświadczeń lekarskich o czasowej niezdol-ności do pracy”
dowód: [zasilkowa__2023 art. 54 ust. 3] „Upoważnienia, o którym mowa w ust. 1, Zakład Ubezpieczeń Społecznych udziela w formie decyzji.”
pewność: 3
uwaga: Pułapka pominięta — brak wiarygodnej pułapki ponad NFZ (w PIVOT).
---
ID: CEM-ORZ1-034
TEMAT: ORZ-01
TYP: SBA
KLUCZ: a
ZASADA: Praca zarobkowa lub wykorzystywanie zwolnienia niezgodnie z celem odbiera zasiłek chorobowy za cały okres zwolnienia.
WYJAŚNIENIE:
Art. 17 ust. 1 ustawy zasiłkowej: ubezpieczony wykonujący pracę zarobkową lub wykorzystujący zwolnienie **niezgodnie z celem** traci zasiłek **za cały okres tego zwolnienia**.

Sankcja jest całościowa, bo nadużycie podważa cel świadczenia, czyli zastąpienie dochodu w czasie leczenia. Okoliczności ustala płatnik lub ZUS w trybie kontroli (art. 68).
PIVOT: d | 5 dni dotyczy nadużycia alkoholu, nie nadużycia zwolnienia
DLACZEGO-NIE:
b: Brak przepisu o utracie zasiłku za pierwsze 2 dni; sankcja obejmuje cały okres zwolnienia.
c: Utrata zasiłku nie jest ograniczona do 3 dni; dotyczy całego okresu zwolnienia.
d: Utrata za pierwsze 5 dni dotyczy niezdolności spowodowanej nadużyciem alkoholu (art. 16), nie nadużycia zwolnienia.
e: Brak przepisu o utracie zasiłku za 7 dni; sankcja obejmuje cały okres zwolnienia.
PUŁAPKA: Liczby dni w dystraktorach przypominają sankcję alkoholową z art. 16; nadużycie zwolnienia karane jest surowiej.
PROJEKT:
dowód: [zasilkowa__2023 art. 17 ust. 1] „traci prawo do zasiłku chorobowego za cały okres tego zwolnienia”
pewność: 3
---
ID: CEM-ORZ1-035
TEMAT: ORZ-01
TYP: SBA
KLUCZ: b
ZASADA: Zaświadczenie o czasowej niezdolności do pracy wystawia się wyłącznie po bezpośrednim badaniu ubezpieczonego lub chorego członka rodziny.
WYJAŚNIENIE:
Orzekanie o czasowej niezdolności do pracy, także o opiece nad chorym członkiem rodziny, następuje **po przeprowadzeniu bezpośredniego badania** stanu zdrowia ubezpieczonego lub chorego członka rodziny (art. 55 ust. 4 pkt 1 ustawy zasiłkowej).

Dokument innego podmiotu nie zastępuje własnej oceny lekarza. Wystawienie zaświadczenia bez badania jest podstawą do cofnięcia upoważnienia przez ZUS (art. 60 ust. 1 pkt 1).
PIVOT: e | karta informacyjna szpitala nie zastępuje badania
DLACZEGO-NIE:
a: Karta z sanatorium to dokument innego podmiotu; zaświadczenie wymaga własnego bezpośredniego badania.
c: Zaświadczenie z pogotowia nie zastępuje bezpośredniego badania przez wystawiającego.
d: Zaświadczenie od specjalisty nie zastępuje bezpośredniego badania przez wystawiającego.
e: Karta informacyjna szpitala nie jest podstawą wystawienia; wymagane jest bezpośrednie badanie.
PROJEKT:
dowód: [zasilkowa__2023 art. 55 ust. 4 pkt 1] „następuje po przeprowadzeniu bezpośredniego badania stanu zdrowia ubezpieczonego lub chorego członka rodziny”
dowód: [orzekanie_czasowa_rozp__2015 § 6 ust. 1] „wystawia się wyłącznie po przeprowadzeniu bezpośredniego badania stanu zdrowia ubezpieczonego lub chorego członka rodziny”
pewność: 3
uwaga: Pułapka pominięta — dystraktory jednorodne.
---

```

[attachment: orz2.txt]

## Assistant

_[Claude used Agent]_

Ślepe orzecznictwo cz. 1 jest skończone (39/39). Wszystkie odpowiedzi sprawdzono w aktach: 37 z pewnością 3, 2 z pewnością 2, żadnej z pewnością 1. Ruszyła ślepa bioetyka cz. 1. Zostaje jeszcze ślepa bioetyka cz. 2, puszczę ją przy następnym wolnym miejscu.

Rozwiązujący zgłosił dwie rzeczy do sprawdzenia przy porównaniu z kluczami pisarzy:

- **ORZ1-025 (dokumenty wiążące przy orzekaniu):** obecne rozporządzenie nie wymienia orzeczeń wojskowych komisji lekarskich ani ustaleń wypadkowych. Klucz B rozwiązujący oparł na założeniu, że wcześniejsze przepisy je obejmowały.
- **ORZ1-015 (druk zaświadczenia):** odpowiedź opiera się na stanie sprzed e-ZLA. Od grudnia 2018 obowiązuje wyłącznie e-ZLA, więc w wyjaśnieniu potrzebne jest zdanie o stanie obecnym.

## Assistant

_[Claude used Agent]_

## Assistant

**Claude created `orz1.txt`**

```
ID: CEM-ORZ1-001
TEMAT: ORZ-01
TYP: SBA
KLUCZ: a
ZASADA: Prawidłowość orzekania o czasowej niezdolności do pracy i wystawiania zwolnień kontrolują lekarze orzecznicy ZUS.
WYJAŚNIENIE:
Trzon pyta o kontrolę orzekania o czasowej niezdolności do pracy i wystawiania zaświadczeń lekarskich. Art. 59 ustawy zasiłkowej powierza ją **lekarzom orzecznikom ZUS**.

Lekarz orzecznik może w tym celu zbadać ubezpieczonego w wyznaczonym miejscu lub w miejscu pobytu, skierować go na badanie specjalistyczne i sprawdzić dokumentację medyczną. Gdy uzna, że ubezpieczony jest zdolny do pracy, zaświadczenie lekarskie traci ważność od dnia wskazanego w orzeczeniu.

Komisja lekarska ZUS działa jako druga instancja (sprzeciw, zarzut wadliwości), a nie jako organ kontroli zwolnień.
PIVOT: b | komisja lekarska ZUS rozpatruje sprzeciwy od orzeczeń, nie kontroluje zwolnień
DLACZEGO-NIE:
b: Komisja lekarska ZUS rozpatruje sprzeciw albo zarzut wadliwości orzeczenia lekarza orzecznika, nie prowadzi bieżącej kontroli zwolnień lekarskich.
c: Konsultanci wojewódzcy opiniują i nadzorują merytorycznie dziedzinę medycyny, nie kontrolują orzekania o niezdolności do pracy dla ZUS.
d: Rzecznik odpowiedzialności zawodowej prowadzi postępowania dyscyplinarne lekarzy, a nie kontrolę zwolnień lekarskich.
e: Sąd lekarski orzeka w sprawach odpowiedzialności zawodowej; kontrola zaświadczeń lekarskich należy do ZUS.
PUŁAPKA: Komisja lekarska ZUS kojarzy się z „wyższą” kontrolą, ale kontrolę zwolnień wykonuje lekarz orzecznik.
PROJEKT:
dowód: [zasilkowa__2023 art. 59 ust. 1–2] „Prawidłowość orzekania o czasowej niezdolności do pracy … Kontrolę wykonują lekarze orzecznicy Zakładu Ubezpieczeń Społecznych”
pewność: 3
---
ID: CEM-ORZ1-002
TEMAT: ORZ-03
TYP: SBA
KLUCZ: a
ZASADA: Ubezpieczony to osoba fizyczna podlegająca chociaż jednemu z ubezpieczeń społecznych (emerytalne, rentowe, chorobowe, wypadkowe).
WYJAŚNIENIE:
Cytowana definicja to słowniczek art. 4 pkt 1 ustawy o systemie ubezpieczeń społecznych: **ubezpieczeni** to osoby fizyczne podlegające chociaż jednemu z ubezpieczeń społecznych.

Ustawa rozróżnia ubezpieczonego (osoba objęta ochroną) i płatnika składek (podmiot obliczający i przekazujący składki, np. pracodawca). ZUS jest instytucją wykonującą zadania ubezpieczeń, a urzędy skarbowe nie należą do systemu ubezpieczeń społecznych.
PIVOT: b | płatnik oblicza i odprowadza składki; ubezpieczony podlega ubezpieczeniu
DLACZEGO-NIE:
b: Płatnik składek to podmiot obliczający, potrącający i przekazujący składki do ZUS, np. pracodawca, a nie osoba objęta ubezpieczeniem.
c: Urząd Skarbowy jest organem administracji podatkowej, nie jest osobą fizyczną ani elementem systemu ubezpieczeń społecznych.
d: Urząd Kontroli Skarbowej był organem kontroli podatkowej, a nie osobą podlegającą ubezpieczeniom.
e: Zakład Ubezpieczeń Społecznych jest państwową jednostką organizacyjną realizującą ubezpieczenia, a nie osobą fizyczną objętą ubezpieczeniem.
PROJEKT:
dowód: [sus__2023 art. 4 pkt 1] „ubezpieczeni – osoby fizyczne podlegające chociaż jednemu z ubezpieczeń społecznych”
pewność: 3
uwaga: Pułapka pominięta — brak realnej pomyłki poza ubezpieczony/płatnik, opisanej w PIVOT.
---
ID: CEM-ORZ1-003
TEMAT: ORZ-01
TYP: T-OCEN
KLUCZ: b
ZASADA: Zasiłek opiekuńczy: chore dziecko do 14 lat i zamknięty żłobek/szkoła do 8 lat – łącznie 60 dni; inny członek rodziny – 14 dni w roku.
WYJAŚNIENIE: Prawdziwe są limit wieku chorego dziecka (do ukończenia 14 lat) i limit 60 dni w roku na opiekę nad dziećmi; zamknięcie placówki dotyczy dzieci do 8 lat, a opieka nad innym członkiem rodziny – 14 dni.
STWIERDZENIA:
1 | P | Chore dziecko do ukończenia 14 lat | Art. 32 ust. 1 pkt 2 ustawy zasiłkowej daje zasiłek na opiekę nad chorym dzieckiem w wieku do ukończenia 14 lat.
2 | F | Zamknięcie placówki – dziecko do 14 lat | Nieprzewidziane zamknięcie żłobka, przedszkola lub szkoły uprawnia do zasiłku tylko przy dziecku w wieku do ukończenia 8 lat. | Przy zamknięciu placówki zasiłek przysługuje na dziecko do ukończenia 8 lat.
3 | F | 30 dni na innego członka rodziny | Limit opieki nad innym chorym członkiem rodziny wynosi 14 dni w roku kalendarzowym, nie 30 dni. | Opieka nad innym członkiem rodziny: najwyżej 14 dni w roku kalendarzowym.
4 | P | 60 dni na chore dziecko | Art. 33 ust. 1 pkt 1 ogranicza zasiłek na opiekę nad dziećmi (chore do 14 lat, zamknięta placówka do 8 lat) do 60 dni w roku kalendarzowym.
PIVOT: 2 | zamknięcie żłobka/szkoły – do 8 lat; choroba dziecka – do 14 lat
PUŁAPKA: Dwa progi wieku w jednym artykule: 8 lat (zamknięcie placówki, choroba niani) i 14 lat (choroba dziecka).
KONTRAST:
| Cecha | Dzieci (art. 32 ust. 1 pkt 1–2) | Inny członek rodziny |
|---|---|---|
| Próg wieku | 8 lat (placówka), 14 lat (choroba) | dzieci powyżej 14 lat i dorośli we wspólnym gospodarstwie |
| Limit w roku | 60 dni | 14 dni (w łącznym limicie 60 dni) |
PROJEKT:
dowód: [zasilkowa__2023 art. 32 ust. 1 pkt 2] „chorym dzieckiem w wieku do ukończenia 14 lat”
dowód: [zasilkowa__2023 art. 32 ust. 1 pkt 1] „dzieckiem w wieku do ukończenia 8 lat w przypadku: … nieprzewidzianego zamknięcia żłobka, klubu dziecięcego, przedszkola lub szkoły”
dowód: [zasilkowa__2023 art. 33 ust. 1] „60 dni w roku kalendarzowym, jeżeli opieka sprawowana jest nad dziećmi”
dowód: [zasilkowa__2023 art. 33 ust. 1 pkt 2] „14 dni w roku kalendarzowym, jeżeli opieka sprawowana jest nad innymi członkami rodziny”
pewność: 3
---
ID: CEM-ORZ1-004
TEMAT: ORZ-02
TYP: SBA
KLUCZ: b
ZASADA: Rentę z tytułu okresowej niezdolności do pracy przyznaje się na okres wskazany w orzeczeniu lekarza orzecznika lub komisji lekarskiej ZUS.
WYJAŚNIENIE:
Trzon dotyczy renty okresowej. Art. 119 ust. 1 ustawy o emeryturach i rentach z FUS nakazuje wydać decyzję na **okres wskazany w orzeczeniu** lekarza orzecznika lub komisji lekarskiej.

Okres ten wynika z rokowania: lekarz orzecznik ustala przewidywany czas niezdolności do pracy, co do zasady nie dłuższy niż 5 lat (art. 13 ust. 2). Ustawa nie zna sztywnych okresów 6, 9 czy 12 miesięcy dla renty okresowej.

Przy trwałej niezdolności do pracy przysługuje renta stała, nie okresowa.
PIVOT: e | okres renty okresowej wynika z orzeczenia, nie ze sztywnego terminu
DLACZEGO-NIE:
a: Trwała niezdolność do pracy daje rentę stałą; renta okresowa dotyczy niezdolności okresowej.
c: Ustawa nie przewiduje stałego 6-miesięcznego okresu renty okresowej; 6 miesięcy to podstawowy okres renty szkoleniowej.
d: Okres 9 miesięcy nie występuje jako okres renty; o długości decyduje orzeczenie lekarskie.
e: Renta okresowa nie ma ustawowego okresu 12 miesięcy; niezdolność orzeka się na czas wynikający z rokowania, do 5 lat.
PUŁAPKA: Sztywne 6 miesięcy dotyczy renty szkoleniowej, nie renty okresowej z tytułu niezdolności do pracy.
PROJEKT:
dowód: [emerytury_renty__2023 art. 119 ust. 1] „Organ rentowy wydaje decyzję o przyznaniu renty z tytułu okresowej niezdolności do pracy na okres wskazany w orzeczeniu lekarza orzecznika lub w orzeczeniu komisji lekarskiej”
dowód: [emerytury_renty__2023 art. 59 ust. 1] „renta okresowa – jeżeli niezdolność do pracy jest okresowa”
pewność: 3
---
ID: CEM-ORZ1-005
TEMAT: ORZ-01
TYP: SBA
KLUCZ: c
ZASADA: Wypadek w drodze do pracy lub z pracy daje prawo do zasiłku chorobowego od pierwszego dnia ubezpieczenia, bez okresu wyczekiwania.
WYJAŚNIENIE:
Trzon pyta o wyjątek od okresu wyczekiwania (30 dni ubezpieczenia obowiązkowego, 90 dni dobrowolnego). Art. 4 ust. 3 ustawy zasiłkowej wymienia **wypadek w drodze do pracy lub z pracy** jako przyczynę prawa do zasiłku od pierwszego dnia.

Pozostałe wyjątki z tego przepisu są podmiotowe: absolwenci zgłoszeni w ciągu 90 dni, osoby z co najmniej 10-letnim okresem ubezpieczenia obowiązkowego, posłowie i senatorowie po kadencji, byli funkcjonariusze Służby Celnej.

Badania dawców, ciąża i gruźlica zmieniają wysokość albo długość zasiłku, nie usuwają okresu wyczekiwania.
PIVOT: a | badania dawców dają zasiłek 100%, ale nie znoszą okresu wyczekiwania
DLACZEGO-NIE:
a: Badania i zabieg u dawcy komórek, tkanek i narządów dają zasiłek w wysokości 100% podstawy, lecz nie są wyjątkiem od okresu wyczekiwania.
b: Ciąża podnosi zasiłek do 100% i wydłuża okres zasiłkowy do 270 dni, ale nie znosi okresu wyczekiwania.
d: Niezdolność spowodowana nadużyciem alkoholu odbiera zasiłek za pierwsze 5 dni, a nie daje go od pierwszego dnia ubezpieczenia.
e: Gruźlica wydłuża okres zasiłkowy do 270 dni, ale nie zwalnia z okresu wyczekiwania.
PUŁAPKA: Art. 11 ust. 2 łączy wypadek w drodze, ciążę i badania dawców w jednej liście (zasiłek 100%), ale bez okresu wyczekiwania jest tylko wypadek w drodze.
KONTRAST:
| Okoliczność | Zasiłek od 1. dnia ubezpieczenia | Zasiłek 100% |
|---|---|---|
| Wypadek w drodze do/z pracy | tak | tak |
| Ciąża | nie | tak |
| Badania/zabieg dawcy | nie | tak |
PROJEKT:
dowód: [zasilkowa__2023 art. 4 ust. 3 pkt 2] „Od pierwszego dnia ubezpieczenia chorobowego prawo do zasiłku chorobowego przysługuje: … jeżeli niezdolność do pracy spowodowana została wypadkiem w drodze do pracy lub z pracy”
dowód: [zasilkowa__2023 art. 11 ust. 2] „Miesięczny zasiłek chorobowy wynosi 100% podstawy wymiaru zasiłku, jeżeli niezdolność do pracy”
pewność: 3
---
ID: CEM-ORZ1-006
TEMAT: ORZ-01
TYP: SBA
KLUCZ: c
ZASADA: Świadczenie rehabilitacyjne przysługuje przez okres niezbędny do odzyskania zdolności do pracy, najdłużej 12 miesięcy.
WYJAŚNIENIE:
Trzon pyta o maksymalny łączny czas świadczenia rehabilitacyjnego. Art. 18 ust. 2 ustawy zasiłkowej: przez okres niezbędny do przywrócenia zdolności do pracy, **nie dłużej niż 12 miesięcy**.

Świadczenie wypełnia lukę po wyczerpaniu zasiłku chorobowego (182 albo 270 dni), gdy leczenie lub rehabilitacja rokują powrót do pracy. Lekarz orzecznik może je przyznać na krótszy okres i potem przedłużyć, ale łącznie bez przekroczenia 12 miesięcy.

Gdy po tym czasie niezdolność trwa, ocenia się prawo do renty z tytułu niezdolności do pracy.
PIVOT: b | 6 miesięcy to typowy pierwszy okres orzeczenia, a granica łączna wynosi 12
DLACZEGO-NIE:
a: Trzy miesiące to okres, w którym świadczenie wynosi 90% podstawy, a nie jego maksymalna długość.
b: Sześć miesięcy bywa okresem pierwszego orzeczenia, ale łączny limit z przedłużeniem wynosi 12 miesięcy.
d: Osiemnaście miesięcy przekracza ustawowy limit 12 miesięcy świadczenia rehabilitacyjnego.
e: Dwadzieścia cztery miesiące to dwukrotność ustawowego limitu świadczenia rehabilitacyjnego.
PUŁAPKA: Liczba „3 miesiące” w art. 19 dotyczy wysokości świadczenia (90%), nie czasu jego trwania.
PROJEKT:
dowód: [zasilkowa__2023 art. 18 ust. 2] „Świadczenie rehabilitacyjne przysługuje przez okres niezbędny do przywrócenia zdolności do pracy, nie dłużej jednak niż przez 12 miesięcy”
pewność: 3
uwaga: Opcje w bazie to same liczby (3, 6, 12, 18, 24); w paczce omyłkowo z przedrostkiem „tylko” — bloki się do niego nie odwołują.
---
ID: CEM-ORZ1-007
TEMAT: ORZ-03
TYP: SBA
KLUCZ: c
ZASADA: Dokształcanie lekarza jako wolontariusza w klinice lub instytucie naukowym (do 1 roku) to okres nieskładkowy w FUS.
WYJAŚNIENIE:
Trzon opisuje wolontariat szkoleniowy lekarza w klinice akademii medycznej lub instytucie naukowym. Art. 7 pkt 10 ustawy o emeryturach i rentach z FUS zalicza go do **okresów nieskładkowych**, w granicach do 1 roku.

Okres nieskładkowy to czas bez opłacania składek, który ustawa mimo to uwzględnia przy ustalaniu prawa do świadczeń i ich wysokości (np. nauka w szkole wyższej, pobieranie zasiłku chorobowego). Okres składkowy wymaga opłacania składek z tytułu zatrudnienia lub innej działalności.
PIVOT: b | brak składek przy wolontariacie → okres nieskładkowy, nie składkowy
DLACZEGO-NIE:
a: Ustawa wprost wymienia ten wolontariat wśród okresów nieskładkowych, więc stanowi on okres nieskładkowy.
b: Wolontariusz nie opłaca składek z tego tytułu, dlatego okres ten jest nieskładkowy, a nie składkowy.
d: Ustawa przewiduje dokształcanie lekarzy w charakterze wolontariusza i przypisuje mu skutki emerytalno-rentowe.
e: Jako okres nieskładkowy wolontariat wlicza się przy ustalaniu prawa do emerytury i renty.
PROJEKT:
dowód: [emerytury_renty__2023 art. 7 pkt 10] „dokształcania zawodowego lekarzy w klinikach akademii medycznych i oddziałach instytutów naukowych w charakterze wolontariusza – w granicach do 1 roku”
dowód: [emerytury_renty__2023 art. 7] „Okresami nieskładkowymi są następujące okresy”
pewność: 3
uwaga: Pułapka pominięta — rozróżnienie składkowy/nieskładkowy ujęte w PIVOT.
---
ID: CEM-ORZ1-008
TEMAT: ORZ-03
TYP: SBA
KLUCZ: b
ZASADA: Składkę na ubezpieczenie wypadkowe pracownika finansuje w całości pracodawca jako płatnik składek.
WYJAŚNIENIE:
Fundusz wypadkowy zasilają składki na ubezpieczenie wypadkowe. Art. 16 ust. 3 ustawy o systemie ubezpieczeń społecznych stanowi, że za pracowników finansują je **w całości płatnicy składek**, czyli pracodawcy.

Stopa składki wypadkowej jest zróżnicowana według zagrożeń zawodowych u danego płatnika, co ma motywować pracodawcę do poprawy bezpieczeństwa pracy. Inaczej niż składka emerytalna i rentowa (dzielone z pracownikiem) i chorobowa (płacona przez pracownika).

Osoby prowadzące pozarolniczą działalność finansują składkę wypadkową same.
PIVOT: c | składki emerytalne i rentowe dzielą obie strony, wypadkową płaci sam pracodawca
DLACZEGO-NIE:
a: Pracownik finansuje sam tylko składkę chorobową; składki wypadkowej z jego wynagrodzenia się nie potrąca.
c: Po połowie z pracownikiem pracodawca finansuje składkę emerytalną, a nie wypadkową, którą pokrywa w całości.
d: PZU jest prywatnym ubezpieczycielem i nie finansuje publicznego ubezpieczenia wypadkowego.
e: KRUS obsługuje ubezpieczenie rolników, a fundusz wypadkowy FUS zasilają składki płatników.
PUŁAPKA: Model „po równo pracownik i pracodawca” dotyczy składki emerytalnej, a nie wypadkowej.
KONTRAST:
| Składka (pracownik) | Kto finansuje |
|---|---|
| Emerytalna | pracownik i pracodawca po połowie |
| Chorobowa | pracownik w całości |
| Wypadkowa | pracodawca w całości |
PROJEKT:
dowód: [sus__2023 art. 16 ust. 3] „Składki na ubezpieczenie wypadkowe osób wymienionych w ust. 1 pkt 1 i 3–10”
dowód: [sus__2023 art. 16 ust. 3] „finansują w całości, z własnych środków, płatnicy składek”
pewność: 2
uwaga: Trzon mówi o „kosztach funduszu”, a przepis o finansowaniu składek; klucz przyjęty dla typowego przypadku pracownika.
---
ID: CEM-ORZ1-009
TEMAT: ORZ-04
TYP: SBA
KLUCZ: b
ZASADA: Znaczny stopień niepełnosprawności nie wyklucza zatrudnienia na przystosowanym stanowisku lub w formie telepracy.
WYJAŚNIENIE:
Osoba ze **znacznym stopniem** niepełnosprawności jest niezdolna do pracy albo zdolna do pracy w warunkach pracy chronionej. Art. 4 ust. 5 ustawy o rehabilitacji pozwala jednak zatrudnić ją u zwykłego pracodawcy, gdy stanowisko jest przystosowane albo praca ma formę **telepracy**.

Znaczny stopień oznacza też niezdolność do samodzielnej egzystencji i potrzebę stałej lub długotrwałej opieki innych osób w pełnieniu ról społecznych. Orzeczenie o niepełnosprawności nie jest orzeczeniem o niezdolności do pracy w rozumieniu ustawy rentowej.
PIVOT: a | znaczny stopień nie zakazuje zatrudnienia (praca chroniona, przystosowane stanowisko, telepraca)
DLACZEGO-NIE:
a: Przepisy dopuszczają zatrudnienie w warunkach pracy chronionej, na przystosowanym stanowisku i w telepracy, więc zakaz pracy nie istnieje.
c: Definicja obejmuje też osoby zdolne do pracy w warunkach chronionych, więc nie zawsze chodzi o niezdolność do pracy.
d: Znaczny stopień z definicji wiąże się z niezdolnością do samodzielnej egzystencji.
e: Znaczny stopień oznacza wymaganie stałej lub długotrwałej opieki i pomocy innych osób w pełnieniu ról społecznych.
PUŁAPKA: Słowo „zawsze” w definicji alternatywnej („niezdolną do pracy albo zdolną w warunkach chronionych”) jest fałszywe.
PROJEKT:
dowód: [niepelnosprawni__2023 art. 4 ust. 5] „nie wyklucza możliwości zatrudnienia tej osoby u pracodawcy niezapewniającego warunków pracy chronionej”
dowód: [niepelnosprawni__2023 art. 4 ust. 5 pkt 2] „zatrudnienia w formie telepracy”  … „przystosowania przez pracodawcę stanowiska pracy do potrzeb osoby niepełnosprawnej”
dowód: [niepelnosprawni__2023 art. 4 ust. 1] „wymagającą, w celu pełnienia ról społecznych, stałej lub długotrwałej opieki i pomocy innych osób w związku z niezdolnością do samodzielnej egzystencji”
pewność: 3

```

[attachment: orz1.txt]

## Assistant

Orzecznictwo cz. 2 skończone: 39 z 39 pytań, każde sprawdzone w lokalnych aktach. Ruszyła ostatnia paczka ślepych rozwiązań, bioetyka cz. 2, więc ślepe rozwiązania obejmują już wszystkie 8 paczek: 6 skończonych, 2 jeszcze trwają. 17 pisarzy nadal pracuje.

Z tej paczki do sprawdzenia przy porównaniu z pisarzami:

- **ORZ2-014 (biegły sądowy):** rozporządzenie nie zakazuje wpisu przy kilku sądach okręgowych. Jeśli CEM zakładał wyłączność, obronna byłaby inna opcja. Pewność 1.
- **ORZ1-054 (ryzyka ubezpieczeniowe):** pytanie teoretyczne bez przepisu. Pewność 1.
- **ORZ1-049 i ORZ1-050:** dotyczą papierowego zwolnienia z kopiami, którego przepis zniknął po wejściu e-ZLA. Klucz według dawnego brzmienia, w wyjaśnieniu zdanie o stanie obecnym.
- **ORZ2-015 (jednooczność u kierowcy kat. B):** dziś okres adaptacji wynosi 6 miesięcy (rozporządzenie z 2022), wcześniej było 12. Opcji „12” wśród odpowiedzi nie ma, więc klucz według stanu obecnego.

## Assistant

_[Claude used Edit]_

[attachment: orz1.txt]

## Assistant

Medycyna ratunkowa cz. 2 sprawdzona na ślepo: 74 z 74 pytań. Ze ślepego rozwiązywania zostały jeszcze dwie paczki bioetyki. 17 pisarzy nadal pracuje.

Pytania z ratunkowej są sprawdzone słabiej niż reszta. Pełne teksty wytycznych ERC 2021 są za paywallem, a ich stara strona przekierowuje na wersję 2025. Obie ślepe paczki z ratunkowej rozwiązano więc z wiedzy o wytycznych, bez porównania z tekstem źródła. Wszędzie tam, gdzie ślepy rozwiązujący nie zgodzi się z pisarzem, rozjemca musi znaleźć konkretne miejsce w ERC: w otwartych streszczeniach, na PubMed albo w polskim tłumaczeniu PRC.

Z tej paczki do sprawdzenia:

- **Druga odpowiedź też obronna:**
  - MRA1-109: replantacja prącia, 6 h czy 24 h
  - MRA2-014: próg hipoglikemii, 50 czy 60 mg/dl (dzisiejszego progu 70 mg/dl nie ma wśród opcji)
  - MRA1-091: zapas tlenu w mózgu
- **Liczby z ERC, których nie potwierdzono w tekście wytycznych:** MRA1-118 (tempo chłodzenia w udarze cieplnym), MRA2-030 (definicja „dziecka”).
- **Możliwe wady treści:**
  - MRA1-093: dawki i ampułki w opcjach
  - MRA1-116: 33°C opisane jako „głęboka” hipotermia, choć to hipotermia łagodna

## Assistant

**Claude created `bio4.txt`**

```
ID: CEM-BIO1-085
TEMAT: BIP-01
TYP: SBA
KLUCZ: a
ZASADA: Model partnerski relacji lekarz–pacjent opiera się na zasadzie szacunku dla autonomii pacjenta.
WYJAŚNIENIE:
Model partnerski zastąpił paternalizm, w którym o leczeniu decydował lekarz. Jego fundamentem jest **szacunek dla autonomii pacjenta**: pacjent współdecyduje, a lekarz informuje i proponuje.

Paternalizm opierał się na zasadzie działania dla dobra pacjenta, ale to lekarz określał, czym to dobro jest. Przesunięcie decyzji na pacjenta wyrażają w prawie świadoma zgoda i prawo do informacji.

Niekrzywdzenie i sprawiedliwość obowiązują w obu modelach, więc nie odróżniają modelu partnerskiego od paternalistycznego.
PIVOT: b | Dobro pacjenta to oś paternalizmu, nie modelu partnerskiego
DLACZEGO-NIE:
b: Działanie dla dobra pacjenta było zasadą przewodnią paternalizmu, w którym dobro określał lekarz bez udziału chorego.
c: Niekrzywdzenie obowiązuje w każdym modelu relacji i nie wyznacza podziału decyzji między lekarza a pacjenta.
d: Sprawiedliwość dotyczy rozdziału świadczeń między pacjentami, nie wewnętrznej relacji lekarz–pacjent.
e: Ostrożność nie należy do czterech zasad bioetyki Beauchampa i Childressa i nie definiuje modelu partnerskiego.
PUŁAPKA: Dobro pacjenta brzmi najbardziej szlachetnie, ale to właśnie ono uzasadniało paternalizm; model partnerski różni się oddaniem decyzji pacjentowi.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 16] „Pacjent ma prawo do wyrażenia zgody na udzielenie określonych świadczeń zdrowotnych lub odmowy takiej zgody”
wiedza-ogólna: cztery zasady bioetyki Beauchampa i Childressa; autonomia jako fundament modelu partnerskiego (informed consent)
pewność: 2
---
ID: CEM-BIO1-086
TEMAT: BIP-02
TYP: SBA
KLUCZ: a
ZASADA: Lekarz powinien starać się uzyskać także zgodę małoletniego, jeśli ten jest zdolny do świadomego jej wyrażenia.
WYJAŚNIENIE:
Kodeks Etyki Lekarskiej nakłada na lekarza powinność **starania się o zgodę małoletniego**, ale tylko wtedy, gdy małoletni jest **zdolny do świadomego wyrażenia zgody**. Ocenę tej zdolności przeprowadza lekarz.

Zgoda przedstawiciela ustawowego pozostaje warunkiem prawnym, a zgoda dziecka jest wyrazem szacunku dla jego rozwijającej się autonomii. Art. 15 ust. 2 KEL nie wiąże tego obowiązku z wiekiem, lecz z rozeznaniem.

Od 1 stycznia 2025 r. obowiązuje znowelizowany Kodeks Etyki Lekarskiej, w którym ta sama powinność (art. 16 ust. 3) odnosi zdolność do zgody do wieku i dojrzałości małoletniego.
PIVOT: d | Warunkiem jest zdolność do świadomej zgody, nie sam fakt małoletniości
DLACZEGO-NIE:
b: KEL wprost wymaga starania się o zgodę małoletniego zdolnego do świadomego jej wyrażenia, więc obowiązek istnieje.
c: Zgoda przedstawiciela ustawowego jest konieczna, ale KEL dodatkowo wymaga starań o zgodę świadomego małoletniego.
d: Obowiązek nie obejmuje każdego małoletniego, tylko takiego, który jest zdolny do świadomego wyrażenia zgody.
e: Lekarz nie decyduje samodzielnie; potrzebna jest zgoda przedstawiciela ustawowego, a w razie jej braku sądu opiekuńczego.
PROJEKT:
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „W przypadku osoby niepełnoletniej, lekarz powinien starać się uzyskać także jej zgodę, o ile jest ona zdolna do świadomego wyrażenia tej zgody.” (KEL 2003, art. 15 ust. 2)
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „W przypadku osoby niepełnoletniej lekarz powinien starać się uzyskać także jej zgodę” (KEL 2025, art. 16 ust. 3)
dowód: [uzlek__2023 art. 32 ust. 2] „Jeżeli pacjent jest małoletni lub niezdolny do świadomego wyrażenia zgody, wymagana jest zgoda jego przedstawiciela ustawowego”
aktualność: od 1.01.2025 r. obowiązuje nowy KEL (uchwała Nadzwyczajnego XVI KZL z 18.05.2024 r.); powinność przeniesiona do art. 16 ust. 3, z oceną zdolności odpowiednio do wieku i dojrzałości — sens klucza bez zmian
pewność: 3
---
ID: CEM-BIO1-087
TEMAT: BIP-03
TYP: SBA
KLUCZ: b
ZASADA: Zabieg o podwyższonym ryzyku u małoletniego 16+ wymaga pisemnej zgody przedstawiciela ustawowego i pisemnej zgody pacjenta.
WYJAŚNIENIE:
Zabieg operacyjny stwarzający **podwyższone ryzyko** wymaga zgody w **formie pisemnej**. U małoletniego zgodę wyraża przedstawiciel ustawowy, a gdy pacjent ukończył **16 lat**, wymagana jest także jego pisemna zgoda.

Art. 34 ustawy o zawodach lekarza i lekarza dentysty tworzy tzw. zgodę kumulatywną: obie zgody są konieczne i obie pisemne. Forma ustna wystarcza przy zwykłych świadczeniach (art. 32), nie przy zabiegach z art. 34.

Sąd opiekuński wchodzi w grę dopiero wtedy, gdy przedstawiciela nie ma, porozumienie jest niemożliwe albo pacjent 16+ sprzeciwia się zabiegowi.
PIVOT: a | Przy podwyższonym ryzyku także zgoda pacjenta 16+ musi być pisemna
DLACZEGO-NIE:
a: Zgoda ustna pacjenta 16+ nie wystarcza, bo art. 34 ust. 4 wymaga jego zgody pisemnej.
c: Zgoda sądu rodzinnego nie jest potrzebna, gdy przedstawiciel ustawowy i pacjent zgadzają się na zabieg.
d: Sama zgoda małoletniego nie wystarcza; konieczna jest też pisemna zgoda przedstawiciela ustawowego.
e: Sama zgoda przedstawiciela nie wystarcza, bo pacjent po ukończeniu 16 lat musi dodatkowo wyrazić zgodę pisemną.
PROJEKT:
dowód: [uzlek__2023 art. 34 ust. 1] „Lekarz może wykonać zabieg operacyjny albo zastosować metodę leczenia lub diagnostyki stwarzającą podwyższone ryzyko dla pacjenta, po uzyskaniu jego pisemnej zgody.”
dowód: [uzlek__2023 art. 34 ust. 3] „wobec pacjenta małoletniego, ubezwłasnowolnionego bądź niezdolnego do świadomego wyrażenia pisemnej zgody, po uzyskaniu zgody jego przedstawiciela ustawowego”
dowód: [uzlek__2023 art. 34 ust. 4] „Jeżeli pacjent ukończył 16 lat, wymagana jest także jego pisemna zgoda.”
pewność: 3
---
ID: CEM-BIO1-088
TEMAT: BIP-05
TYP: SBA
KLUCZ: e
ZASADA: Eksperyment medyczny można rozpocząć wyłącznie po pozytywnej opinii niezależnej komisji bioetycznej o jego projekcie.
WYJAŚNIENIE:
Przed rozpoczęciem eksperymentu medycznego badacz musi uzyskać **pozytywną opinię niezależnej komisji bioetycznej** o projekcie. Art. 29 ust. 1 ustawy o zawodach lekarza i lekarza dentysty nie przewiduje tu udziału ministra ani komisji PAN.

Komisja ocenia projekt w drodze uchwały pod kątem kryteriów etycznych, celowości i wykonalności. Jej opinia nie jest decyzją administracyjną, a od uchwały przysługuje odwołanie do Odwoławczej Komisji Bioetycznej.
PIVOT: c | Opinię wydaje komisja bioetyczna, nie organ administracji rządowej
DLACZEGO-NIE:
a: Komisja Bioetyki przy Prezydium PAN nie opiniuje projektów eksperymentów; ustawa wskazuje komisję bioetyczną.
b: Komisja ds. Etyki w Nauce PAN zajmuje się etyką środowiska naukowego, nie opiniowaniem eksperymentów medycznych.
c: Minister zdrowia powołuje Odwoławczą Komisję Bioetyczną, ale nie wydaje opinii o projekcie eksperymentu.
d: Minister nauki nie ma kompetencji do opiniowania projektów eksperymentów medycznych.
PROJEKT:
dowód: [uzlek__2023 art. 29 ust. 1] „Eksperyment medyczny może być przeprowadzony wyłącznie po wyrażeniu pozytywnej opinii o projekcie przez niezależną komisję bioetyczną.”
pewność: 3
---
ID: CEM-BIO1-089
TEMAT: BIP-03
TYP: SBA
KLUCZ: e
ZASADA: Opiekun faktyczny to osoba sprawująca bez obowiązku ustawowego stałą opiekę nad pacjentem, który jej wymaga.
WYJAŚNIENIE:
Ustawa o prawach pacjenta definiuje **opiekuna faktycznego** jako osobę sprawującą **bez obowiązku ustawowego** stałą opiekę nad pacjentem, który ze względu na wiek, stan zdrowia albo stan psychiczny takiej opieki wymaga.

Kluczowy jest stan faktyczny, nie akt prawny: nikt tej osoby nie wyznacza (ani sąd, ani notariusz, ani pacjent). Opiekun z mocy prawa lub z wyboru sądu to przedstawiciel ustawowy, a osoba wskazana przez pacjenta mieści się w pojęciu osoby bliskiej.
PIVOT: d | Opiekun faktyczny działa bez obowiązku ustawowego, nie z mocy prawa
DLACZEGO-NIE:
a: Notariusz nie wyznacza opiekuna faktycznego; jego status wynika z samego faktu sprawowania stałej opieki.
b: Osoba wyznaczona przez sąd jest opiekunem prawnym lub kuratorem, czyli przedstawicielem ustawowym.
c: Osoba wskazana przez pacjenta do wglądu w dokumentację to osoba upoważniona, a nie opiekun faktyczny.
d: Opieka z mocy prawa cechuje przedstawiciela ustawowego, a opiekun faktyczny działa bez obowiązku ustawowego.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 3 ust. 1 pkt 1] „opiekun faktyczny – osobę sprawującą, bez obowiązku ustawowego, stałą opiekę nad pacjentem, który ze względu na wiek, stan zdrowia albo stan psychiczny opieki takiej wymaga”
pewność: 3
---
ID: CEM-BIO1-090
TEMAT: BIP-02
TYP: SBA
KLUCZ: a
ZASADA: Lekarz leczy zgodnie z aktualną wiedzą medyczną i nie stosuje metod uznanych za szkodliwe, nawet gdy zaleca je wytyczna.
WYJAŚNIENIE:
Gdy wiarygodne dane jednoznacznie wskazują, że zalecana metoda szkodzi, lekarz powinien **leczyć zgodnie z aktualną wiedzą medyczną**, także wbrew nieznowelizowanym wytycznym.

Kodeks Etyki Lekarskiej zakazuje posługiwania się metodami **uznanymi przez naukę za szkodliwe** i każe kierować się skutecznością i bezpieczeństwem chorego. Wytyczne towarzystw naukowych są narzędziem, a nie źródłem obowiązku; ustawa również wiąże lekarza z aktualną wiedzą medyczną.

Od 1 stycznia 2025 r. obowiązuje znowelizowany Kodeks Etyki Lekarskiej, w którym zakaz stosowania metod szkodliwych zawiera art. 6 ust. 2.
PIVOT: b | Wytyczne nie zwalniają z zakazu stosowania metod uznanych za szkodliwe
DLACZEGO-NIE:
b: Trzymanie się wytycznych do czasu nowelizacji oznaczałoby świadome stosowanie metody szkodliwej, czego KEL zabrania.
c: Kierowanie wszystkich takich chorych do ośrodków klinicznych nie jest wymagane; lekarz może sam leczyć zgodnie z aktualną wiedzą.
d: Odmowa leczenia do czasu nowych wytycznych pozbawiałaby chorych pomocy, choć istnieje bezpieczne postępowanie.
e: KEL odnosi się do tej sytuacji, bo wprost zakazuje stosowania metod uznanych przez naukę za szkodliwe.
PROJEKT:
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „Lekarzowi nie wolno posługiwać się metodami uznanymi przez naukę za szkodliwe, bezwartościowe lub nie zweryfikowanymi naukowo.” (KEL 2003, art. 57 ust. 1)
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „Lekarzowi nie wolno posługiwać się metodami niezweryfikowanymi naukowo” (KEL 2025, art. 6 ust. 2)
dowód: [uzlek__2023 art. 4] „Lekarz ma obowiązek wykonywać zawód, zgodnie ze wskazaniami aktualnej wiedzy medycznej”
aktualność: od 1.01.2025 r. nowy KEL — zakaz metod szkodliwych przeniesiony z art. 57 ust. 1 do art. 6 ust. 2; sens klucza bez zmian
pewność: 3
---
ID: CEM-BIO1-091
TEMAT: BIP-03
TYP: T-OCEN
KLUCZ: c
ZASADA: Osoba bliska to m.in. małżonek, krewny do 2. stopnia i powinowaty do 2. stopnia w linii prostej, ale nie szwagier.
WYJAŚNIENIE: Osobami bliskimi są małżonek, dziecko, rodzice i teściowie; rodzeństwo małżonka to powinowaci w linii bocznej, więc definicja ich nie obejmuje.
STWIERDZENIA:
1 | P | Małżonek pacjenta | Małżonek jest wymieniony w definicji osoby bliskiej wprost, jako pierwszy.
2 | P | Dziecko pacjenta | Dziecko to krewny pierwszego stopnia w linii prostej, mieści się w krewnych do drugiego stopnia.
3 | F | Rodzeństwo małżonka (szwagier, szwagierka) | Rodzeństwo małżonka to powinowaci drugiego stopnia, ale w linii bocznej; ustawa obejmuje powinowatych tylko w linii prostej. | Powinowaty do drugiego stopnia jest osobą bliską tylko w linii prostej, np. teść lub pasierb.
4 | P | Teściowa lub teść pacjenta | Rodzice małżonka to powinowaci pierwszego stopnia w linii prostej.
5 | P | Ojciec lub matka pacjenta | Rodzice to krewni pierwszego stopnia w linii prostej.
PIVOT: 3 | Powinowactwo liczy się tylko w linii prostej
PUŁAPKA: Szwagier wydaje się bliższy niż teściowa, ale ustawa obejmuje powinowatych wyłącznie w linii prostej.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 3 ust. 1 pkt 2] „osoba bliska – małżonka, krewnego do drugiego stopnia lub powinowatego do drugiego stopnia w linii prostej, przedstawiciela ustawowego, osobę pozostającą we wspólnym pożyciu lub osobę wskazaną przez pacjenta”
uwaga: brat lub siostra małżonka stają się osobą bliską tylko wtedy, gdy pacjent ich wskaże — trzon pyta o definicję bez wskazania
pewność: 3
---
ID: CEM-BIO1-092
TEMAT: BIP-03
TYP: SBA
KLUCZ: b
ZASADA: W sytuacjach wyjątkowych, przy niepomyślnym rokowaniu i dla dobra pacjenta, lekarz może ograniczyć informację o stanie zdrowia.
WYJAŚNIENIE:
Lekarz może **ograniczyć informację** o stanie zdrowia i rokowaniu w **sytuacjach wyjątkowych**, gdy **rokowanie jest niepomyślne**, a przemawia za tym dobro pacjenta. Decyzja należy do lekarza, bez zgody przełożonego.

Art. 31 ust. 4 ustawy o zawodach lekarza i lekarza dentysty to wyjątek od obowiązku pełnej informacji. Lekarz informuje wtedy przedstawiciela ustawowego lub osobę upoważnioną, a na żądanie pacjenta musi udzielić mu pełnej informacji.
PIVOT: d | Ograniczenie informacji nie wymaga zgody przełożonego
DLACZEGO-NIE:
a: Ustawa nie uzależnia ograniczenia informacji od zgody przełożonego, lecz od wyjątkowej sytuacji i niepomyślnego rokowania.
c: Uprawnienie istnieje wprost w art. 31 ust. 4 ustawy o zawodach lekarza i lekarza dentysty.
d: Przesłanki są trafne, ale dodatkowy wymóg zgody przełożonego nie występuje w przepisie.
e: Przepis dotyczy każdego pacjenta z niepomyślnym rokowaniem, a nie tylko ubezwłasnowolnionych i małoletnich.
PROJEKT:
dowód: [uzlek__2023 art. 31 ust. 4] „W sytuacjach wyjątkowych, jeżeli rokowanie jest niepomyślne dla pacjenta, lekarz może ograniczyć informację o stanie zdrowia i o rokowaniu, jeżeli według oceny lekarza przemawia za tym dobro pacjenta.”
pewność: 3
---

```

[attachment: bio4.txt]

## Assistant

**Claude created `bio5.txt`**

```
ID: CEM-BIO1-113
TEMAT: BIP-04
TYP: SBA
KLUCZ: e
ZASADA: Izba lekarska prowadzi rejestry lekarzy i praktyk lekarskich, ale nie rejestruje techników dentystycznych – to nie są jej członkowie.
WYJAŚNIENIE:
Zadania samorządu lekarzy wylicza **art. 5 ustawy o izbach lekarskich**: informowanie lekarzy o zasadach wykonywania zawodu i etyki (pkt 18), instytucje samopomocowe (pkt 19), rejestr praktyk lekarskich (pkt 11). Okręgowa rada lekarska wykonuje je na mocy art. 25. **Rejestru techników dentystycznych** ustawa nie przewiduje – technik nie jest członkiem izby lekarskiej.

Samorząd zawodowy obejmuje wyłącznie lekarzy i lekarzy dentystów, więc prowadzi rejestry tylko ich i ich praktyk.

Centralny Rejestr Lekarzy prowadzi Naczelna Rada Lekarska (art. 39 ust. 1 pkt 15), a nie izba okręgowa – to również nie jest zadanie okręgowe, choć jest zadaniem samorządu.
PIVOT: b | Centralny Rejestr prowadzi Naczelna Rada Lekarska, ale zasila go dane z okręgowych rejestrów
DLACZEGO-NIE:
a: Należy do zadań izby: art. 5 pkt 18 – informowanie lekarzy o zasadach wykonywania zawodu, etyce i przepisach.
b: To zadanie samorządu, ale wykonuje je Naczelna Rada Lekarska; izba okręgowa prowadzi okręgowy rejestr lekarzy i przekazuje dane do rejestru centralnego.
c: Należy do zadań izby: art. 5 pkt 19 – prowadzenie instytucji samopomocowych i pomocy materialnej dla lekarzy.
d: Należy do zadań izby: okręgowa rada prowadzi rejestr podmiotów wykonujących działalność leczniczą w zakresie praktyk lekarskich.
PUŁAPKA: Słowo „Centralny” sugeruje organ naczelny, co czyni tę opcję równie poprawną jako „nie jest zadaniem izby okręgowej”; rejestr techników jest jednak spoza samorządu w ogóle.
PROJEKT:
dowód: [izby_lekarskie__aktualny art. 5 pkt 11] „prowadzenie rejestrów lekarzy, rejestru podmiotów wykonujących działalność leczniczą w zakresie praktyk lekarskich”
dowód: [izby_lekarskie__aktualny art. 5 pkt 19] „prowadzenie instytucji samopomocowych i innych form pomocy materialnej dla lekarzy i ich rodzin”
dowód: [izby_lekarskie__aktualny art. 39 ust. 1 pkt 15] „prowadzi Centralny Rejestr Lekarzy i Lekarzy Dentystów Rzeczypospolitej Polskiej”
pewność: 2
spór-klucza: [siła: średnia] Centralny Rejestr Lekarzy prowadzi Naczelna Rada Lekarska (art. 39 ust. 1 pkt 15), więc dosłownie także nie jest zadaniem izby okręgowej; wybrano rejestr techników jako jedyny spoza kompetencji samorządu lekarzy w ogóle.
treść: dwie opcje nie są zadaniem izby okręgowej | propozycja: zastąpić opcję o Centralnym Rejestrze „prowadzenie okręgowego rejestru lekarzy i lekarzy dentystów”
---
ID: CEM-BIO1-114
TEMAT: BIP-03
TYP: SBA
KLUCZ: b
ZASADA: Ustawa nakazuje odnotować odmowę konsylium, opinii innego lekarza, obecności osoby bliskiej i odstąpienie od leczenia – odmowy recepty nie.
WYJAŚNIENIE:
Odmowa wystawienia recepty na lek, o który prosi pacjent, to zwykła decyzja terapeutyczna – **żaden przepis nie wymaga jej odnotowania** w dokumentacji. Pozostałe sytuacje mają wprost nałożony obowiązek wpisu.

Art. 6 ust. 5 ustawy o prawach pacjenta obejmuje odmowę konsylium i opinii innego lekarza, art. 21 ust. 2 – odmowę obecności osoby bliskiej (małżonek nią jest), a art. 38 ust. 4 ustawy o zawodach lekarza – odstąpienie od leczenia.
PIVOT: c | Małżonek jest osobą bliską, a odmowę jej obecności odnotowuje się w dokumentacji
DLACZEGO-NIE:
a: Odmowę zasięgnięcia opinii innego lekarza odnotowuje się w dokumentacji medycznej – art. 6 ust. 5 ustawy o prawach pacjenta.
c: Małżonek jest osobą bliską; odmowę jej obecności przy świadczeniu odnotowuje się w dokumentacji (art. 21 ust. 2).
d: Odmowę zwołania konsylium lekarskiego odnotowuje się w dokumentacji medycznej razem z żądaniem pacjenta.
e: Odstąpienie od leczenia lekarz ma obowiązek uzasadnić i odnotować w dokumentacji medycznej (art. 38 ust. 4).
KONTRAST:
| Sytuacja | Podstawa wpisu |
|---|---|
| Odmowa konsylium lub opinii | art. 6 ust. 5 u.p.p. |
| Odmowa obecności osoby bliskiej | art. 21 ust. 2 u.p.p. |
| Odstąpienie od leczenia | art. 38 ust. 4 u.z.l. |
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 6 ust. 5] „Żądanie, o którym mowa w ust. 3, oraz odmowę, o której mowa w ust. 4, odnotowuje się w dokumentacji medycznej.”
dowód: [prawa_pacjenta__2023 art. 21 ust. 2] „ze względu na bezpieczeństwo zdrowotne pacjenta. Odmowę odnotowuje się w dokumentacji medycznej.”
dowód: [uzlek__2023 art. 38 ust. 4] „W przypadku odstąpienia od leczenia lekarz ma obowiązek uzasadnić i odnotować ten fakt w dokumentacji medycznej.”
pewność: 3
uwaga: Pułapka pominięta – trzy przepisy wpisu są równoległe, brak jednej dominującej pomyłki poza pivotem.
---
ID: CEM-BIO1-115
TEMAT: BIP-03
TYP: SBA
KLUCZ: b
ZASADA: Tajemnica lekarska nie obowiązuje, gdy trzeba przekazać niezbędne informacje o pacjencie lekarzowi sądowemu (art. 40 ust. 2 pkt 5).
WYJAŚNIENIE:
**Art. 40 ust. 2 pkt 5** ustawy o zawodach lekarza wprost wyłącza tajemnicę, gdy zachodzi potrzeba przekazania niezbędnych informacji o pacjencie **lekarzowi sądowemu**. Ujawnienie następuje wyłącznie w niezbędnym zakresie (ust. 2a).

Tajemnica jest obowiązkiem związanym z informacją, a nie ze statusem lekarza – trwa po śmierci pacjenta, po przejściu na emeryturę i w czasie przerwy w wykonywaniu zawodu.
PIVOT: c | Tajemnica trwa po śmierci pacjenta; zwolnić może zgoda osoby bliskiej, nie sam fakt śmierci
DLACZEGO-NIE:
a: Informacje ujawnione przez oskarżonego w związku z zarzucanym czynem są typowym przedmiotem tajemnicy, a nie wyjątkiem od niej.
c: Lekarz jest związany tajemnicą również po śmierci pacjenta; zwolnienie wymaga zgody osoby bliskiej, więc nie następuje „zawsze”.
d: Przejście na emeryturę nie znosi obowiązku – dotyczy on informacji uzyskanych w związku z wykonywaniem zawodu.
e: Przerwa w wykonywaniu zawodu nie zwalnia z tajemnicy; obowiązek dotyczy wszystkich informacji uzyskanych wcześniej.
PROJEKT:
dowód: [uzlek__2023 art. 40 ust. 2 pkt 5] „zachodzi potrzeba przekazania niezbędnych informacji o pacjencie lekarzowi sądowemu”
dowód: [uzlek__2023 art. 40 ust. 3] „jest związany tajemnicą również po śmierci pacjenta, chyba że zgodę na ujawnienie tajemnicy wyrazi osoba bliska”
pewność: 3
uwaga: Pułapka pominięta – kwalifikator „zawsze” w trzech dystraktorach jest jawny.
---
ID: CEM-BIO2-001
TEMAT: BIP-02
TYP: SBA
KLUCZ: e
ZASADA: Lekarz może uczestniczyć w badaniach sponsorowanych przez producentów sprzętu, ale nie w badaniach służących promocji tych produktów.
WYJAŚNIENIE:
**Art. 51d Kodeksu Etyki Lekarskiej** dopuszcza udział w badaniach sponsorowanych przez producentów leków lub wyrobów medycznych (sprzętu i wyposażenia), pod warunkiem upewnienia się, że są prowadzone zgodnie z zasadami etyki. Granicą jest **cel promocyjny** badania.

Sponsor finansuje badanie, ale nie może kupować wyniku służącego reklamie – to jest źródło konfliktu interesów.

Od 1 stycznia 2025 r. obowiązuje znowelizowany Kodeks Etyki Lekarskiej, którego art. 57 zakazuje udziału w badaniach, których wyłącznym celem jest promocja produktu.
PIVOT: d | Konflikt interesów nie wyklucza udziału, tylko udział w badaniu promocyjnym
DLACZEGO-NIE:
a: Kodeks wprost dopuszcza udział w badaniach sponsorowanych, więc sam sponsoring nie jest niezgodny z etyką.
b: Ograniczenia istnieją: badanie musi być etyczne i nie może mieć celu promocyjnego.
c: Kategoryczny zakaz jest fałszywy – kodeks reguluje warunki udziału, a nie zabrania go.
d: Ryzyko konfliktu interesów kodeks rozwiązuje warunkiem braku celu promocyjnego, a nie zakazem udziału.
PROJEKT:
dowód-www: [https://nil.org.pl/uploaded_images/1574857770_kodeks-etyki-lekarskiej.pdf] „Lekarz biorący udział w badaniach sponsorowanych przez producentów leków lub wyrobów medycznych (sprzętu i wyposażenia medycznego) musi się upewnić, że badania te są prowadzone zgodnie z zasadami etyki.”
dowód-www: [https://nil.org.pl/uploaded_images/1574857770_kodeks-etyki-lekarskiej.pdf] „Lekarz nie powinien uczestniczyć w badaniach naukowych, których celem jest promocja tych produktów.”
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „Lekarzowi nie wolno uczestniczyć w badaniach naukowych, których wyłącznym celem jest promocja tych produktów.”
pewność: 3
aktualność: KEL znowelizowany (uchwała Nadzwyczajnego XVI KZL z 18.05.2024, obowiązuje od 1.01.2025) – art. 57: zakaz dotyczy badań, których wyłącznym celem jest promocja.
uwaga: Pułapka pominięta – brak dominującego mylącego elementu poza pivotem.
---
ID: CEM-BIO2-002
TEMAT: BIP-01
TYP: SBA
KLUCZ: d
ZASADA: Przyrzeczenie lekarskie zobowiązuje do dochowania tajemnicy lekarskiej nawet po śmierci chorego.
WYJAŚNIENIE:
Fałszywe jest twierdzenie o tajemnicy „do momentu śmierci chorego”. **Przyrzeczenie lekarskie** zobowiązuje do dochowania tajemnicy lekarskiej **nawet po śmierci chorego**.

Ta sama zasada wynika z art. 40 ust. 3 ustawy o zawodach lekarza: lekarz jest związany tajemnicą również po śmierci pacjenta, chyba że zgodę na ujawnienie wyrazi osoba bliska.
PIVOT: e | „Bez żadnych różnic” w przyrzeczeniu oznacza jednakowy standard leczenia każdego chorego
DLACZEGO-NIE:
a: Trafne: przyrzeczenie zawiera zobowiązanie do stałego poszerzania wiedzy lekarskiej.
b: Trafne: lekarz przyrzeka strzec godności stanu lekarskiego i niczym jej nie splamić.
c: Trafne: lekarz przyrzeka przeciwdziałać cierpieniu i zapobiegać chorobom.
e: Trafne: przyrzeczenie nakazuje nieść chorym pomoc bez żadnych różnic, co oznacza jednakowy standard leczenia.
PROJEKT:
dowód-www: [https://nil.org.pl/uploaded_images/1574857770_kodeks-etyki-lekarskiej.pdf] „nie nadużywać ich zaufania i dochować tajemnicy lekarskiej nawet po śmierci chorego;”
dowód-www: [https://nil.org.pl/uploaded_images/1574857770_kodeks-etyki-lekarskiej.pdf] „stale poszerzać swą wiedzę lekarską i podawać do wiadomości świata lekarskiego”
dowód-www: [https://nil.org.pl/uploaded_images/1574857770_kodeks-etyki-lekarskiej.pdf] „chorym nieść pomoc bez żadnych różnic, takich jak: rasa, religia, narodowość,”
dowód: [uzlek__2023 art. 40 ust. 3] „jest związany tajemnicą również po śmierci pacjenta, chyba że zgodę na ujawnienie tajemnicy wyrazi osoba bliska”
pewność: 3
uwaga: Pułapka pominięta – zmiana „nawet po śmierci” na „do momentu śmierci” jest jedynym elementem fałszu.
---
ID: CEM-BIO2-003
TEMAT: BIP-02
TYP: SBA
KLUCZ: a
ZASADA: Najwyższym nakazem etycznym lekarza jest dobro chorego – salus aegroti suprema lex esto (art. 2 ust. 2 KEL).
WYJAŚNIENIE:
**Art. 2 ust. 2 Kodeksu Etyki Lekarskiej**: najwyższym nakazem etycznym lekarza jest **dobro chorego** (salus aegroti suprema lex esto). Mechanizmy rynkowe, naciski społeczne ani wymagania administracyjne nie zwalniają z tej zasady.

Bezpieczeństwo, nieszkodzenie, sprawiedliwość i autonomia to ważne zasady, ale w kodeksie służą dobru chorego, a nie stoją ponad nim. Znowelizowany kodeks z 2025 r. zachował to samo brzmienie art. 2 ust. 2.
PIVOT: d | Primum non nocere to zasada, ale najwyższym nakazem w KEL jest dobro chorego
DLACZEGO-NIE:
b: Bezpieczeństwo pacjenta jest składnikiem jego dobra, ale kodeks nie nazywa go najwyższym nakazem.
c: Sprawiedliwość jest jedną z zasad bioetyki, nie najwyższym nakazem etycznym lekarza.
d: Nieszkodzenie (primum non nocere) to zasada hipokratejska; kodeks jako najwyższy nakaz wskazuje dobro chorego.
e: Autonomia pacjenta wyznacza granice działań lekarza, ale nie jest w kodeksie najwyższym nakazem.
PROJEKT:
dowód-www: [https://nil.org.pl/uploaded_images/1574857770_kodeks-etyki-lekarskiej.pdf] „Najwyższym nakazem etycznym lekarza jest dobro chorego - salus aegroti suprema lex esto.”
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „Najwyższym nakazem etycznym lekarza jest dobro chorego – salus aegroti suprema lex esto.”
pewność: 3
uwaga: Pułapka pominięta – brak elementu ponad pivot.
---
ID: CEM-BIO2-004
TEMAT: BIP-02
TYP: T-OCEN
KLUCZ: c
ZASADA: Lekarz ogranicza czynności medyczne do rzeczywiście potrzebnych pacjentowi, zgodnie z aktualnym stanem wiedzy (art. 6 KEL).
WYJAŚNIENIE: Art. 6 Kodeksu Etyki Lekarskiej łączy swobodę wyboru metody z dwoma ograniczeniami: potrzebą pacjenta i aktualnym stanem wiedzy.
STWIERDZENIA:
1 | F | Zgodność z oczekiwaniami pacjenta | Oczekiwania pacjenta nie są kryterium z art. 6; lekarz nie wykonuje czynności zbędnych tylko dlatego, że pacjent ich chce. | Kryterium to rzeczywista potrzeba pacjenta, a nie jego oczekiwania.
2 | P | Zgodność z aktualnym stanem wiedzy | Art. 6 KEL wprost wymaga, by ograniczenie czynności było zgodne z aktualnym stanem wiedzy.
3 | F | Zalecenia indeksowanych czasopism | Kodeks nie odsyła do publikacji w czasopismach indeksowanych; wymaga zgodności z aktualnym stanem wiedzy. | Miarą jest aktualny stan wiedzy medycznej, nie miejsce publikacji.
4 | P | Czynności rzeczywiście potrzebne pacjentowi | Art. 6 KEL nakazuje ograniczyć czynności medyczne do rzeczywiście potrzebnych choremu.
5 | F | Katalog świadczeń refundowanych | Refundacja nie wyznacza zakresu czynności z punktu widzenia etyki; kodeks jej nie wymienia. | Zakres czynności wyznacza potrzeba pacjenta i stan wiedzy, nie koszyk świadczeń.
PIVOT: 1 | Oczekiwania pacjenta ≠ rzeczywista potrzeba
PROJEKT:
dowód-www: [https://nil.org.pl/uploaded_images/1574857770_kodeks-etyki-lekarskiej.pdf] „Powinien jednak ograniczyć czynności medyczne do rzeczywiście potrzebnych choremu zgodnie z aktualnym stanem wiedzy.”
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „Powinien jednak ograniczyć czynności medyczne do rzeczywiście potrzebnych pacjentowi”
pewność: 3
uwaga: Pułapka pominięta – trzon niemal dosłownie cytuje art. 6.
---

```

[attachment: bio5.txt]

## Assistant

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

**Claude created `compare.py`**

```python
#!/usr/bin/env python3
"""Porównanie kluczy pisarzy (praca/*.jsonl) ze ślepymi (slepe/*.tsv)."""
import json, glob, re, sys
blind = {}
for f in glob.glob('/home/claude/slepe/*.tsv'):
    for l in open(f, encoding='utf-8'):
        c = l.rstrip('\n').split('\t')
        if len(c) >= 2 and c[0].strip():
            code = c[0].strip()
            if not code.startswith('CEM-'):
                code = 'CEM-' + code
            blind[code] = (c[1].strip().lower()[:1], c[2].strip() if len(c) > 2 else '', '\t'.join(c[3:]))
writer = {}
for f in glob.glob('/home/claude/praca/*.jsonl'):
    for l in open(f, encoding='utf-8'):
        r = json.loads(l)
        pew = re.search(r'pewność:\s*(\d)', r.get('projekt', ''))
        writer[r['id']] = (r['correct_option_id'], pew.group(1) if pew else '?', r['topic'])
both = [k for k in writer if k in blind]
dis = [k for k in sorted(both) if writer[k][0] != blind[k][0]]
print(f'pisarz {len(writer)}, ślepy {len(blind)}, wspólne {len(both)}, zgodne {len(both)-len(dis)}, rozbieżne {len(dis)}')
for k in dis:
    print(f'{k}\tpisarz={writer[k][0]}(p{writer[k][1]})\tślepy={blind[k][0]}(p{blind[k][1]})\t{blind[k][2][:160]}')

```

_[Claude used Bash]_

Paczka orzecznictwa cz. 2 jest gotowa: 26 pytań, 0 błędów kontraktu UFO, 48 cytatów potwierdzonych w aktach. Wszystkie pytania z tej paczki mają pewność 3.

W 59 pytaniach są już klucze pisarza i ślepego rozwiązującego i zgadzają się w 59 na 59.

Przy rozsyłaniu korekt parsera pomyliłem kolejność paczek. Poprawki do MRA1-041/-088/-107, MRA2-029 i ORZ1-006 trafiły przez to do sąsiednich pisarzy. Właściwi pisarze dostali już sprostowanie, a sąsiednich poprosiłem, żeby tamte wiadomości zignorowali. Klucz i treść i tak idą do bazy z poprawionego pliku bazowego. Przy scalaniu sprawdzę tylko, czy w tych 5 pytaniach wyjaśnienia nie wspominają słowa „tylko”.

Pisarz wskazał też w orzecznictwie trzy pary pytań, które merytorycznie się powtarzają: 038 i 042, 041 i 046, 033 i 047. To oficjalne pytania CEM, więc wgrywam wszystkie, bez usuwania duplikatów.

[attachment: compare.py]

## Assistant

**Claude created `bio2.txt`**

```
ID: CEM-BIO1-029
TEMAT: BIP-01
TYP: SBA
KLUCZ: c
ZASADA: Deklaracja Genewska WMA (1948, ostatnia zmiana 2017) to współczesna wersja przysięgi Hipokratesa – przyrzeczenie lekarskie.
WYJAŚNIENIE:
Pytanie dotyczy charakteru **Deklaracji Genewskiej** przyjętej przez II Zgromadzenie Ogólne WMA w 1948 r. Jest to tekst przyrzeczenia składanego przez lekarza, czyli **współczesna wersja przysięgi Hipokratesa**.

Deklaracja powstała w odpowiedzi na zbrodnie lekarzy nazistowskich, ale jej treścią nie jest potępienie, lecz pozytywne zobowiązania lekarza: służba ludzkości, dobro pacjenta, poszanowanie autonomii, tajemnica, szacunek dla nauczycieli i kolegów. Rewizja z 2017 r. dodała m.in. autonomię pacjenta i dbałość o własne zdrowie lekarza.
PIVOT: a | kontekst powstania (zbrodnie nazistowskie) a treść dokumentu (przyrzeczenie)
DLACZEGO-NIE:
a: Zbrodnie lekarzy nazistowskich były tłem powstania, ale deklaracja nie jest aktem potępienia, tylko tekstem przyrzeczenia lekarskiego.
b: Deklaracja jest świecka i nie odwołuje się do wartości chrześcijańskich ani żadnej religii.
d: Zasady postępowania lekarza w czasie konfliktu zbrojnego określają odrębne dokumenty WMA, nie Deklaracja Genewska.
e: Deklaracja nie dotyczy szczególnie uchodźców; obejmuje ogólne zobowiązania wobec każdego pacjenta.
PUŁAPKA: Rok 1948 i Norymberga kojarzą się z rozliczeniem zbrodni, lecz z procesu norymberskiego wywodzi się Kodeks Norymberski, a Deklaracja Genewska jest przysięgą.
PROJEKT:
dowód-www: [https://www.wma.net/what-we-do/medical-ethics/declaration-of-geneva/] „builds on the principles of the Hippocratic Oath, and is now known as its modern version”
dowód-www: [https://www.wma.net/what-we-do/medical-ethics/declaration-of-geneva/] „one of the World Medical Association's (WMA) oldest policies adopted by the 2nd General Assembly in Geneva in 1948”
pewność: 3
---
ID: CEM-BIO1-030
TEMAT: BIP-02
TYP: SBA
KLUCZ: e
ZASADA: KEL przyznaje lekarzowi prawo, a nie obowiązek, ujawnienia zauważonych faktów zagrożenia zdrowia lub życia w wyniku łamania praw człowieka.
WYJAŚNIENIE:
Kodeks Etyki Lekarskiej reguluje tę kwestię wprost, ale jako **uprawnienie**: lekarz „ma prawo do ujawnienia” zauważonych faktów zagrożenia zdrowia lub życia w wyniku łamania praw człowieka (art. 27 KEL w brzmieniu sprzed 2025 r.). Nakazu w kodeksie nie ma.

Ujęcie w formie prawa wynika z kolizji z tajemnicą lekarską: o ujawnieniu decyduje lekarz, a jego podstawą powinien być ustawowy wyjątek od tajemnicy (np. art. 40 ust. 2 ustawy o zawodach lekarza i lekarza dentysty).

W znowelizowanym Kodeksie Etyki Lekarskiej obowiązującym od 1 stycznia 2025 r. ten sam przepis (art. 28) nadal ma postać prawa lekarza.
PIVOT: d | „ma prawo” a „ma obowiązek” w przepisie KEL
DLACZEGO-NIE:
a: Kodeks zawiera taką normę wprost, więc nie można twierdzić, że podobnych unormowań brak.
b: Kodeks sam reguluje tę kwestię; stanowiska NIL nie wprowadziły nakazu ujawniania takich faktów.
c: Norma pochodzi z samego kodeksu, a orzecznictwo sądów lekarskich nie przekształciło jej w nakaz.
d: Przepis używa sformułowania „ma prawo”, więc nie formułuje bezpośredniego nakazu ujawnienia.
PUŁAPKA: Intuicja moralna podpowiada obowiązek, ale kodeks celowo przyznaje jedynie uprawnienie, bo ujawnienie narusza tajemnicę lekarską.
PROJEKT:
dowód-www: [https://www.mp.pl/etyka/podstawy_etyki_lekarskiej/137382,kel-koniecznosc-zachowania-tajemnicy-lekarskiej-a-ochrona-praw-czlowieka] „Lekarz ma prawo do ujawnienia zauważonych faktów zagrożenia zdrowia lub życia w wyniku łamania praw człowieka”
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „Lekarz ma prawo do ujawnienia zauważonych faktów zagrożenia zdrowia lub życia”
pewność: 3
---
ID: CEM-BIO1-031
TEMAT: BIP-03
TYP: SBA
KLUCZ: a
ZASADA: Wyniki badań pełnoletniego, świadomego pacjenta można wydać osobie trzeciej, także małżonkowi, tylko na podstawie upoważnienia pacjenta.
WYJAŚNIENIE:
Pacjent ma pełną zdolność do czynności prawnych, więc sam decyduje, komu udostępnia się jego dokumentację. Małżonek otrzyma wyniki tylko jako **osoba upoważniona przez pacjenta**; upoważnienie w postaci oświadczenia pacjenta zamieszcza się w dokumentacji.

Dokumentację udostępnia się pacjentowi, jego przedstawicielowi ustawowemu albo osobie upoważnionej przez pacjenta (art. 26 ust. 1 ustawy o prawach pacjenta). Status osoby bliskiej sam w sobie nie daje uprawnienia za życia pacjenta, a wyniki objęte są tajemnicą (art. 40 ustawy o zawodach lekarza i lekarza dentysty).
PIVOT: b | osoba bliska a osoba upoważniona przez pacjenta
DLACZEGO-NIE:
b: Bycie osobą bliską nie uprawnia do dostępu do dokumentacji żyjącego, świadomego pacjenta; potrzebne jest jego upoważnienie.
c: Wyniki są częścią dokumentacji udostępnianej pacjentowi; podmiot jej nie zatrzymuje z racji własności.
d: Zobowiązanie małżonka do dyskrecji nie zastępuje upoważnienia udzielonego przez pacjenta.
e: Ocena interesu pacjenta przez lekarza nie jest podstawą udostępnienia dokumentacji osobie trzeciej bez upoważnienia.
PUŁAPKA: Osoba bliska zyskuje samodzielne uprawnienia głównie po śmierci pacjenta; za życia decyduje wyłącznie wola pacjenta.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 26 ust. 1] „Podmiot udzielający świadczeń zdrowotnych udostępnia dokumentację medyczną pacjentowi lub jego przedstawicielowi ustawowemu, bądź osobie upoważnionej przez pacjenta.”
dowód: [uzlek__2023 art. 40 ust. 1] „Lekarz ma obowiązek zachowania w tajemnicy informacji związanych z pacjentem, a uzyskanych w związku z wykonywaniem zawodu.”
dowód: [dokumentacja_rozp__2023 § 8 ust. 1 pkt 2] „o upoważnieniu do dostępu do dokumentacji, o którym mowa w art. 26 ust. 1 ustawy”
pewność: 2
uwaga: Ustawa nie wymaga formy pisemnej upoważnienia expressis verbis; oświadczenie zamieszcza się w dokumentacji (papierowo lub przez IKP), stąd pewność 2.
---
ID: CEM-BIO1-032
TEMAT: BIP-04
TYP: SBA
KLUCZ: a
ZASADA: Obowiązek czuwania nad przestrzeganiem zasad etyki lekarskiej przez izby lekarskie wynika z KEL i z ustawy o izbach lekarskich.
WYJAŚNIENIE:
Obowiązek ten ma dwa źródła. **Kodeks Etyki Lekarskiej** (art. 5 w brzmieniu sprzed 2025 r.) stanowi, że izba lekarska jest obowiązana do czuwania nad przestrzeganiem zasad etyki i deontologii lekarskiej. **Ustawa o izbach lekarskich** (art. 5 pkt 1) jako zadanie samorządu wskazuje ustanawianie zasad etyki lekarskiej oraz dbanie o ich przestrzeganie.

Samorząd sam stanowi kodeks etyki (uchwala go Krajowy Zjazd Lekarzy) i egzekwuje go przez rzeczników i sądy lekarskie, a naruszenie zasad etyki jest podstawą odpowiedzialności zawodowej (art. 53 ustawy).
PIVOT: e | ustawa o izbach lekarskich a ustawa o zawodach lekarza i lekarza dentysty
DLACZEGO-NIE:
b: Obowiązek nie opiera się jedynie na tradycji; zapisano go wprost w kodeksie i w ustawie.
c: Obowiązek spoczywa na samym samorządzie; komisje bioetyczne opiniują eksperymenty medyczne, a nie nadzorują etyki zawodowej.
d: Istnieją akty regulujące tę kwestię wprost: kodeks etyki i ustawa o izbach lekarskich.
e: Zadania samorządu w zakresie etyki określa ustawa o izbach lekarskich, a nie ustawa o zawodach lekarza i lekarza dentysty.
PROJEKT:
dowód: [izby_lekarskie__aktualny art. 5 pkt 1] „Zadaniem samorządu lekarzy jest w szczególności: 1) ustanawianie zasad etyki lekarskiej oraz dbanie o ich przestrzeganie”
dowód: [izby_lekarskie__aktualny art. 53] „Członkowie izb lekarskich podlegają odpowiedzialności zawodowej za naruszenie zasad etyki lekarskiej”
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „Izba lekarska jest obowiązana do czuwania nad przestrzeganiem zasad etyki i deontologii lekarskiej”
pewność: 3
uwaga: Pułapka pominięta — brak naturalnego błędu poza konkurencją aktów, opisaną w PIVOT.
---
ID: CEM-BIO1-033
TEMAT: BIP-03
TYP: SBA
KLUCZ: e
ZASADA: Zdarzenie medyczne obejmuje zakażenie, uszkodzenie ciała lub rozstrój zdrowia albo śmierć pacjenta; szkoda w mieniu się do nich nie zalicza.
WYJAŚNIENIE:
Uszkodzenie odzieży jest **szkodą majątkową**, a nie skutkiem dla zdrowia, więc nie jest zdarzeniem medycznym. Ustawa o prawach pacjenta wymienia zamknięty katalog skutków: **zakażenie biologicznym czynnikiem chorobotwórczym, uszkodzenie ciała lub rozstrój zdrowia, śmierć pacjenta**.

Katalog jest powiązany z pozasądowym trybem kompensacji (dawniej wojewódzkie komisje, art. 67a), który dotyczy wyłącznie szkód na osobie. Szkodę w mieniu pacjent dochodzi na zasadach ogólnych Kodeksu cywilnego.

Od 6 września 2023 r. definicja zdarzenia medycznego znajduje się w art. 3 ust. 1 pkt 11 ustawy o prawach pacjenta i obejmuje te same trzy kategorie skutków.
PIVOT: a | zakażenie szpitalne mieści się w katalogu skutków zdarzenia medycznego
DLACZEGO-NIE:
a: Trafne: zakażenie pacjenta biologicznym czynnikiem chorobotwórczym jest pierwszą kategorią zdarzenia medycznego.
b: Trafne: uszkodzenie ciała pacjenta mieści się w ustawowym katalogu zdarzeń medycznych.
c: Trafne: rozstrój zdrowia pacjenta jest wymieniony w definicji obok uszkodzenia ciała.
d: Trafne: śmierć pacjenta jest najcięższą kategorią zdarzenia medycznego.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 67a ust. 1] „Przepisy niniejszego rozdziału stosuje się do zakażenia pacjenta biologicznym czynnikiem chorobotwórczym, uszkodzenia ciała lub rozstroju zdrowia pacjenta albo śmierci pacjenta”
dowód: [prawa_pacjenta__aktualny art. 3 ust. 1 pkt 11] „zdarzenie medyczne – zaistniałe w trakcie udzielania lub w efekcie udzielenia bądź zaniechania udzielenia świadczenia zdrowotnego”
pewność: 3
uwaga: Pułapka pominięta — dystraktory to dosłowne elementy definicji, brak dodatkowej pułapki.
---
ID: CEM-BIO1-034
TEMAT: BIP-02
TYP: SBA
KLUCZ: d
ZASADA: Najwyższym nakazem etycznym lekarza jest dobro chorego – salus aegroti suprema lex esto (art. 2 ust. 2 KEL).
WYJAŚNIENIE:
Kodeks Etyki Lekarskiej w art. 2 ust. 2 stanowi: najwyższym nakazem etycznym lekarza jest **dobro chorego** (salus aegroti suprema lex esto). Działanie dla dobra chorego jest więc kryterium nadrzędnym wobec pozostałych powinności.

Godność zawodu, sumienie, koleżeńskość i przestrzeganie prawa to obowiązki lekarza wyrażone w innych przepisach kodeksu, ale żaden z nich nie ma rangi nakazu najwyższego. Brzmienie art. 2 ust. 2 zachowano w kodeksie znowelizowanym od 1 stycznia 2025 r.
PIVOT: b | sumienie jako granica działań lekarza a dobro chorego jako nakaz najwyższy
DLACZEGO-NIE:
a: Dbanie o godność zawodu to obowiązek z art. 1 kodeksu, ale nie najwyższy nakaz etyczny.
b: Sumienie wyznacza swobodę działań lekarza (art. 4), lecz kodeks nie czyni go najwyższym nakazem.
c: Życzliwość wobec kolegów to norma relacji koleżeńskich, podporządkowana dobru chorego.
e: Kodeks nie stawia bezwzględnego przestrzegania prawa ponad dobrem chorego.
PROJEKT:
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „Najwyższym nakazem etycznym lekarza jest dobro chorego - salus aegroti suprema lex esto.”
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „Najwyższym nakazem etycznym lekarza jest dobro chorego – salus aegroti suprema lex esto.”
pewność: 3
uwaga: Pułapka pominięta — pytanie sprawdza znajomość jednej sentencji.
---
ID: CEM-BIO1-035
TEMAT: BIP-03
TYP: T-OCEN
KLUCZ: c
ZASADA: Pacjent może upoważnić do informacji o swoim zdrowiu dowolną liczbę dowolnych osób i różnicować zakres ich uprawnień, bez uzasadnienia.
WYJAŚNIENIE: Upoważnienie jest swobodnym oświadczeniem woli pacjenta: nie ogranicza go krąg krewnych, liczba osób ani obowiązek uzasadnienia.
STWIERDZENIA:
1 | F | Krąg osób ograniczony do rodziny | Ustawa mówi o udzieleniu informacji „innym osobom” bez zawężenia do małżonka, rodzeństwa czy dzieci. | Pacjent może upoważnić dowolną osobę, także spoza rodziny.
2 | F | Upoważnienie tylko jednej osoby | Ustawa używa liczby mnogiej („innym osobom”) i nie limituje liczby upoważnionych. | Pacjent może upoważnić więcej niż jedną osobę.
3 | P | Dowolna liczba upoważnionych | Prawo pacjenta do zgody na udzielenie informacji innym osobom nie ma limitu liczbowego; w oświadczeniu wskazuje się dane każdej osoby.
4 | F | Obowiązek uzasadnienia upoważnienia | Upoważnienie jest swobodną decyzją pacjenta; przepisy nie wymagają podania motywów. | Pacjent nie musi uzasadniać, dlaczego upoważnia daną osobę.
5 | P | Zróżnicowany zakres informacji | Pacjent może określić zakres ujawnienia tajemnicy (art. 14 ust. 2b ustawy o prawach pacjenta), także odmiennie dla poszczególnych osób.
PIVOT: 1 | potoczne przekonanie, że informację dostaje tylko najbliższa rodzina
PUŁAPKA: Osoba bliska nie ma samodzielnego prawa do informacji o zdrowiu przytomnego, pełnoletniego pacjenta; decyduje upoważnienie, nie pokrewieństwo.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 9 ust. 3] „Pacjent lub jego ustawowy przedstawiciel mają prawo do wyrażenia zgody na udzielenie informacji wymienionych w ust. 2 innym osobom.”
dowód: [prawa_pacjenta__2023 art. 14 ust. 2b] „W sytuacji, o której mowa w ust. 2 pkt 3, zakres ujawnienia tajemnicy może określić pacjent lub jego przedstawiciel ustawowy.”
dowód: [dokumentacja_rozp__2023 § 8 ust. 1 pkt 1] „ze wskazaniem imienia i nazwiska osoby upoważnionej oraz danych umożliwiających kontakt z tą osobą”
pewność: 2
uwaga: Trzon cytuje § 8 rozporządzenia w brzmieniu z 2010 r.; w rozporządzeniu z 2020 r. odpowiednikiem jest § 8 ust. 1 pkt 1.
---
ID: CEM-BIO1-036
TEMAT: BIP-03
TYP: SBA
KLUCZ: b
ZASADA: Ustne pytanie policjanta o stan zdrowia pacjenta nie zwalnia z tajemnicy lekarskiej – lekarz odmawia udzielenia informacji.
WYJAŚNIENIE:
Policjant pyta ustnie, powołując się na polecenie prokuratora. Żadna z przesłanek z **art. 40 ust. 2** ustawy o zawodach lekarza i lekarza dentysty nie zachodzi, więc lekarz **odmawia** z uwagi na tajemnicę lekarską.

Dokumentację udostępnia się prokuraturze w związku z prowadzonym postępowaniem, na jej formalne żądanie skierowane do podmiotu (art. 26 ust. 3 ustawy o prawach pacjenta). Zwolnienie lekarza z tajemnicy w procesie karnym następuje postanowieniem sądu lub prokuratora, a nie na ustną prośbę funkcjonariusza.
PIVOT: e | inicjatywa zwolnienia z tajemnicy należy do organu, nie do lekarza
DLACZEGO-NIE:
a: Ustne żądanie policjanta nie jest ustawowym wyjątkiem od tajemnicy, więc przekazanie informacji ją narusza.
c: Forma pisemna nie zmienia oceny; informacja przekazana policji bez podstawy ustawowej nadal narusza tajemnicę.
d: Lekarz nie ma obowiązku informowania pacjenta o wizycie policjanta; istotą sytuacji jest odmowa ujawnienia danych.
e: Lekarz nie występuje sam o zwolnienie z tajemnicy; to organ prowadzący postępowanie podejmuje odpowiednie kroki procesowe.
PUŁAPKA: Powołanie się na prokuratora nie jest podstawą prawną; liczy się formalne żądanie lub postanowienie organu, nie deklaracja funkcjonariusza.
PROJEKT:
dowód: [uzlek__2023 art. 40 ust. 1] „Lekarz ma obowiązek zachowania w tajemnicy informacji związanych z pacjentem, a uzyskanych w związku z wykonywaniem zawodu.”
dowód: [prawa_pacjenta__2023 art. 26 ust. 3 pkt 3] „ministrowi właściwemu do spraw zdrowia, sądom, w tym sądom dyscyplinarnym, prokuraturom, lekarzom sądowym i rzecznikom odpowiedzialności zawodowej, w związku z prowadzonym postępowaniem”
pewność: 2
---
ID: CEM-BIO1-037
TEMAT: BIP-04
TYP: T-OCEN
KLUCZ: d
ZASADA: Zadośćuczynienie rekompensuje krzywdę niemajątkową: ból i cierpienie po uszkodzeniu ciała oraz zawinione naruszenie praw pacjenta.
WYJAŚNIENIE: Zadośćuczynienie dotyczy krzywdy (szkody niemajątkowej); koszty leczenia i utrata zdolności do pracy to szkoda majątkowa, naprawiana odszkodowaniem i rentą.
STWIERDZENIA:
1 | F | Utrata zdolności do pracy | Utrata zdolności do pracy zarobkowej to szkoda majątkowa, za którą poszkodowany żąda renty (art. 444 § 2 Kodeksu cywilnego). | Za utratę zdolności do pracy przysługuje renta.
2 | P | Cierpienia po uszkodzeniu ciała lub rozstroju zdrowia | Art. 445 § 1 Kodeksu cywilnego pozwala przyznać odpowiednią sumę tytułem zadośćuczynienia za krzywdę przy uszkodzeniu ciała lub rozstroju zdrowia.
3 | F | Koszty leczenia i rehabilitacji | Koszty leczenia to szkoda majątkowa pokrywana odszkodowaniem (art. 444 § 1 Kodeksu cywilnego). | Zwrot kosztów leczenia następuje w ramach odszkodowania.
4 | F | Odmowa dostępu do dokumentacji | Art. 4 ust. 3 ustawy o prawach pacjenta wyłącza zadośćuczynienie za naruszenie prawa dostępu do dokumentacji medycznej. | Za naruszenie prawa dostępu do dokumentacji zadośćuczynienie z art. 4 nie przysługuje.
5 | P | Zawinione naruszenie praw pacjenta | Art. 4 ust. 1 ustawy o prawach pacjenta: przy zawinionym naruszeniu praw pacjenta sąd może przyznać zadośćuczynienie na podstawie art. 448 Kodeksu cywilnego.
PIVOT: 4 | wyłączenie z art. 4 ust. 3 ustawy o prawach pacjenta
PUŁAPKA: Odmowa dostępu do dokumentacji wygląda na typowe naruszenie praw pacjenta, ale ustawa wprost wyłącza za nie zadośćuczynienie.
PROJEKT:
dowód: [kodeks_cywilny__2023 art. 445 § 1] „W wypadkach przewidzianych w artykule poprzedzającym sąd może przyznać poszkodowanemu odpowiednią sumę tytułem zadośćuczynienia pieniężnego za doznaną krzywdę.”
dowód: [prawa_pacjenta__2023 art. 4 ust. 1] „W razie zawinionego naruszenia praw pacjenta sąd może przyznać poszkodowanemu odpowiednią sumę tytułem zadośćuczynienia pieniężnego za doznaną krzywdę”
dowód: [prawa_pacjenta__2023 art. 4 ust. 3 pkt 3] „Przepisu ust. 1 nie stosuje się do zawinionego naruszenia prawa pacjenta do: … dostępu do dokumentacji medycznej dotyczącej jego stanu zdrowia”
dowód: [kodeks_cywilny__2023 art. 444 § 2] „Jeżeli poszkodowany utracił całkowicie lub częściowo zdolność do pracy zarobkowej”
pewność: 3
---
ID: CEM-BIO1-038
TEMAT: BIP-04
TYP: SBA
KLUCZ: a
ZASADA: Lekarz może nie podjąć lub odstąpić od leczenia, chyba że zwłoka grozi utratą życia, ciężkim uszkodzeniem ciała lub ciężkim rozstrojem zdrowia.
WYJAŚNIENIE:
Prawo do odmowy leczenia z art. 38 ust. 1 ustawy o zawodach lekarza i lekarza dentysty ma jeden wyjątek: **przypadek z art. 30**, czyli sytuację, gdy **zwłoka w udzieleniu pomocy** mogłaby spowodować niebezpieczeństwo utraty życia, ciężkiego uszkodzenia ciała lub ciężkiego rozstroju zdrowia.

Odstępując od leczenia, lekarz musi dostatecznie wcześnie uprzedzić pacjenta, wskazać realną możliwość leczenia gdzie indziej i odnotować to w dokumentacji; lekarz zatrudniony potrzebuje ponadto zgody przełożonego.
PIVOT: e | prawo odmowy ma ustawowy wyjątek ze stanu nagłego
DLACZEGO-NIE:
b: Choroba psychiczna pacjenta nie jest ustawowym wyjątkiem; decyduje zagrożenie wynikające ze zwłoki.
c: Nietrzeźwość pacjenta nie wyłącza prawa odmowy, o ile zwłoka nie grozi utratą życia lub ciężkim uszczerbkiem.
d: Pobyt w szpitalu nie jest wyjątkiem; lekarz zatrudniony może odstąpić od leczenia za zgodą przełożonego.
e: Prawo jest ograniczone wyjątkiem z art. 30 ustawy, czyli stanem, w którym zwłoka grozi poważnym uszczerbkiem.
PROJEKT:
dowód: [uzlek__2023 art. 38 ust. 1] „Lekarz może nie podjąć lub odstąpić od leczenia pacjenta, o ile nie zachodzi przypadek, o którym mowa w art. 30”
dowód: [uzlek__2023 art. 30] „Lekarz ma obowiązek udzielać pomocy lekarskiej w każdym przypadku, gdy zwłoka w jej udzieleniu mogłaby spowodować niebezpieczeństwo utraty życia, ciężkiego uszkodzenia ciała lub ciężkiego rozstroju zdrowia.”
pewność: 3
uwaga: Pułapka pominięta — dystraktory są wyraźnie słabsze od klucza.
---

```

[attachment: bio2.txt]

## Assistant

**Claude created `zpu2.txt`**

```
ID: CEM-ZPU1-030
TEMAT: ZPU-05
TYP: SBA
KLUCZ: b
ZASADA: Unia Europejska i Eurostat oceniają sytuację zdrowotną populacji wskaźnikiem lat życia w zdrowiu (HLY, Healthy Life Years).
WYJAŚNIENIE:
Trzon pyta o miernik używany przez **Unię Europejską i Eurostat**. Jest nim **HLY** – oczekiwana liczba lat życia w zdrowiu, czyli bez ograniczeń sprawności. Wydłużenie HLY jest jednym z głównych celów europejskiej polityki zdrowotnej.

HLY łączy dane o umieralności (tablice trwania życia) z danymi o stanie zdrowia z badania EU-SILC, dlatego opisuje nie tylko długość, ale i jakość życia populacji. W Polsce ten sam wskaźnik monitoruje cel strategiczny Narodowego Programu Zdrowia.
PIVOT: c | DALY to miara obciążenia chorobami (GBD, WHO), a nie wskaźnik strukturalny Eurostatu
DLACZEGO-NIE:
a: HDI to wskaźnik rozwoju społeczno-ekonomicznego ONZ (UNDP), łączący dochód, edukację i długość życia, a nie miernik zdrowia UE.
c: DALY służy do szacowania globalnego obciążenia chorobami w badaniach GBD i WHO, a nie jest wskaźnikiem zdrowia populacji w statystyce Eurostatu.
d: QALY to narzędzie ekonomiki zdrowia do oceny efektów interwencji w analizach koszt–użyteczność, a nie wskaźnik stanu zdrowia populacji.
e: PYLL mierzy przedwczesną umieralność i jest stosowany pomocniczo, ale nie jest głównym wskaźnikiem zdrowia przyjętym przez UE i Eurostat.
PUŁAPKA: DALY i HLY łączą umieralność z chorobowością, ale DALY liczy lata utracone (obciążenie chorobami), a HLY lata przeżyte w zdrowiu.
KONTRAST:
| Cecha | HLY | DALY |
|---|---|---|
| Co liczy | lata przeżyte w zdrowiu | lata utracone przez chorobę i zgon |
| Główny użytkownik | Eurostat, UE | WHO, badania GBD |
| Kierunek | im więcej, tym lepiej | im mniej, tym lepiej |
PROJEKT:
dowód: [npz_rozp__2021 cz. XI pkt 1] „Oczekiwana długość życia w zdrowiu (HLY) w rozbiciu na płeć, GUS, Eurostat”
dowód-www: [https://ec.europa.eu/eurostat/cache/metadata/en/hlth_hlye_esms.htm] „An increase in healthy life years is one of the main goals for European health policy.”
pewność: 3
---
ID: CEM-ZPU1-031
TEMAT: ZPU-01
TYP: T-OCEN
KLUCZ: a
ZASADA: Strategia WHO „Zdrowie 21” opiera się na trzech wartościach: zdrowie jako prawo człowieka, równość i solidarność oraz uczestnictwo.
WYJAŚNIENIE: Wszystkie trzy wymienione wartości tworzą etyczny fundament strategii „Zdrowie dla wszystkich w XXI wieku” przyjętej przez Europejski Region WHO w 1998 r.
STWIERDZENIA:
1 | P | Zdrowie jako podstawowe prawo człowieka | Pierwsza wartość „Zdrowia 21”: każdy ma prawo do najwyższego osiągalnego poziomu zdrowia.
2 | P | Równość w zdrowiu i solidarność | Druga wartość: równość w zdrowiu i solidarność w działaniu między krajami, grupami ludności i płciami.
3 | P | Uczestnictwo ludzi, instytucji i społeczności | Trzecia wartość: uczestnictwo i odpowiedzialność osób, grup, społeczności, instytucji i sektorów w rozwoju zdrowia.
PIVOT: 3 | uczestnictwo społeczności to wartość strategii, a nie tylko metoda jej wdrażania
PUŁAPKA: Uczestnictwo społeczności łatwo uznać za narzędzie wdrożenia, a nie wartość; w „Zdrowiu 21” jest ono jedną z trzech wartości podstawowych.
PROJEKT:
dowód: [npz_rozp__2021 cz. I] „jest zwiększenie liczby lat przeżytych w zdrowiu oraz zmniejszenie społecznych nierówności w zdrowiu”
dowód-www: [https://who-sandbox.squiz.cloud/__data/assets/pdf_file/0010/98398/wa540ga199heeng.pdf] „Three basic values form the ethical foundation: health as a fundamental human right; equity in health and solidarity in action between countries, between groups of people within countries”
pewność: 3
uwaga: Dowód lokalny ilustruje wartość równości w zdrowiu przeniesioną do polskiego NPZ; wartości „Zdrowia 21” potwierdza dokument WHO.
---
ID: CEM-ZPU1-032
TEMAT: ZPU-05
TYP: SBA
KLUCZ: d
ZASADA: Nowotwory są wyzwaniem zdrowia publicznego, bo w Polsce rośnie chorobowość i rośnie ich udział w strukturze zgonów.
WYJAŚNIENIE:
Trzon pyta o przyczyny, dla których nowotwory obciążają zdrowie publiczne. Prawdziwe są dwa zjawiska: **rosnąca chorobowość** (więcej osób żyjących z nowotworem) i **rosnący odsetek zgonów** z powodu nowotworów w strukturze umieralności. Zestaw łączący oba zjawiska jest jedynym pełnym.

Mechanizm: starzenie się populacji zwiększa liczbę nowych zachorowań, a lepsza wykrywalność i dłuższe przeżycia zwiększają liczbę chorych. Spadek umieralności z powodu chorób układu krążenia powoduje, że nowotwory zajmują coraz większą część struktury zgonów.
PIVOT: a | chorobowość rośnie, ale pełny obraz obejmuje też wzrost udziału nowotworów w zgonach
DLACZEGO-NIE:
a: Chorobowość rzeczywiście rośnie, lecz to tylko jedno z dwóch prawdziwych zjawisk; pełny zestaw obejmuje też wzrost odsetka zgonów nowotworowych.
b: Zapadalność na nowotwory w Polsce rośnie, a nie maleje, głównie z powodu starzenia się populacji.
c: Wzrost udziału nowotworów w strukturze zgonów jest prawdziwy, ale pomija równie prawdziwy wzrost chorobowości.
e: Populacja Polski się starzeje, a nie odmładza; to właśnie starzenie zwiększa liczbę zachorowań na nowotwory.
PROJEKT:
dowód: [nso__2019 preambuła] „mając na względzie obecny i prognozowany wzrost zachorowań na choroby nowotworowe oraz wynikające z tego skutki w postaci dużej śmiertelności”
pewność: 2
---
ID: CEM-ZPU1-033
TEMAT: ZPU-02
TYP: SBA
KLUCZ: b
ZASADA: Zapadalność = liczba nowych zachorowań / liczba ludności × 100 tys.; 13 przypadków odry w Polsce w 2010 r. daje ok. 0,03/100 tys.
WYJAŚNIENIE:
Trzon podaje **13 nowych zachorowań** w 2010 r. Zapadalność liczy się jako liczbę nowych przypadków podzieloną przez liczbę ludności i pomnożoną przez **100 tys.**: 13 / ok. 38,5 mln × 100 000 ≈ **0,03**.

Liczby z trzonu o okresie przed szczepieniami (do 600/100 tys.) i epidemii z 1998 r. są tłem i nie wchodzą do obliczenia. Wynik rzędu setnych pokazuje skuteczność powszechnych szczepień przeciw odrze.
PIVOT: e | 0,13 powstaje z błędnego dzielenia 13 przez 100 zamiast przez liczbę ludności w setkach tysięcy
DLACZEGO-NIE:
a: Wartość 0,05 odpowiadałaby ok. 19 zachorowaniom na 38,5 mln ludności, a nie 13.
c: Zapadalność 1/100 tys. oznaczałaby ok. 385 zachorowań w skali kraju, czyli wielokrotnie więcej niż 13.
d: Wartość 0,5 wymagałaby ok. 190 zachorowań; to błąd przesunięcia przecinka o jedno miejsce.
e: Wynik 0,13 powstaje z dzielenia 13 przez 100, a nie przez liczbę ludności wyrażoną w setkach tysięcy (ok. 385).
PUŁAPKA: Dane historyczne z trzonu (600/100 tys., epidemia 1998 r.) są dystraktorem; do wzoru wchodzi tylko liczba zachorowań w 2010 r. i liczba ludności.
PROJEKT:
dowód: [npz_rozp__2021 cz. XI pkt 2] „Zapadalność na wybrane choroby zakaźne (HCV, HBV, HIV, NIZP-PZH różyczka, odra, polio)”
wiedza-ogólna: wzór na współczynnik zapadalności; ludność Polski w 2010 r. ok. 38,5 mln (GUS)
pewność: 3
uwaga: Opcje oceniane w poprawionym brzmieniu z bazy (0,05; 0,03; 1; 0,5; 0,13).
---
ID: CEM-ZPU1-034
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: Celem systemu opieki zdrowotnej jest promocja zdrowia, profilaktyka, leczenie i dobra organizacja opieki, a nie emigracja chorych.
WYJAŚNIENIE:
Pytanie z przeczeniem: kluczem jest jedyne zdanie, które nie jest celem systemu. **Emigracja ludności chorej** nie służy zdrowiu populacji i nie mieści się w żadnej funkcji systemu opieki zdrowotnej.

Celem systemu jest poprawa stanu zdrowia ludności przez **promocję zdrowia, profilaktykę, leczenie i rehabilitację**, realizowane w możliwie najlepiej zorganizowany sposób. Pozostałe opcje opisują właśnie te funkcje.
PIVOT: b | realizacja misji opieki zdrowotnej to ogólny, lecz prawdziwy cel systemu
DLACZEGO-NIE:
a: Trafne: zapewnienie świadczeń profilaktycznych i leczniczych to podstawowa funkcja każdego systemu opieki zdrowotnej.
b: Trafne: system istnieje po to, by realizować misję opieki zdrowotnej, czyli poprawiać i chronić zdrowie ludności.
d: Trafne: promocja zdrowia jest celem systemu i ustawowym zadaniem z zakresu zdrowia publicznego.
e: Trafne: organizowanie opieki zdrowotnej w możliwie najlepszy sposób to cel każdego systemu ochrony zdrowia.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2] „monitorowanie i ocenę stanu zdrowia społeczeństwa, zagrożeń zdrowia oraz jakości życia związanej ze zdrowiem”
dowód: [zdrowie_publiczne__2023 art. 2 pkt 3–4] „promocję zdrowia; 3a) kreowanie postaw zdrowotnych i społecznych sprzyjających profilaktyce zachowań ryzykownych”
pewność: 2
uwaga: Pułapka pominięta – dystraktory są oczywiście prawdziwe, brak typowego błędu.
---
ID: CEM-ZPU1-035
TEMAT: ZPU-02
TYP: SBA
KLUCZ: d
ZASADA: Epidemiologia bada występowanie zjawisk zdrowotnych, ich uwarunkowania oraz ocenia skuteczność interwencji.
WYJAŚNIENIE:
Definicja epidemiologii obejmuje trzy elementy: **występowanie** (rozkład) zjawisk zdrowotnych w populacji, ich **uwarunkowania** (determinanty) oraz zastosowanie tej wiedzy do kontroli problemów zdrowotnych, w tym **ocenę skuteczności interwencji**. Tylko zestaw obejmujący wszystkie trzy elementy jest pełny.

Epidemiologia opisowa odpowiada na pytanie „ile i gdzie”, analityczna – „dlaczego”, a eksperymentalna (badania interwencyjne, RCT) – „czy działa”.
PIVOT: e | pominięcie uwarunkowań; epidemiologia analityczna bada właśnie determinanty zdrowia
DLACZEGO-NIE:
a: Ocena występowania to tylko epidemiologia opisowa; definicja obejmuje też uwarunkowania i ocenę interwencji.
b: Ocena uwarunkowań to epidemiologia analityczna, ale bez opisu występowania i oceny interwencji zakres jest niepełny.
c: Ocena skuteczności interwencji to epidemiologia eksperymentalna, jedna z trzech części dziedziny, a nie całość.
e: Zestaw pomija ocenę uwarunkowań zjawisk zdrowotnych, czyli trzon epidemiologii analitycznej.
PROJEKT:
dowód: [choroby_zakazne__2023 art. 2 pkt 8] „wykrywanie zachorowań, czynnika etiologicznego oraz określanie przyczyn, źródeł, rezerwuarów i mechanizmów szerzenia się choroby zakaźnej”
dowód: [zdrowie_publiczne__2023 art. 2 pkt 6] „analizę adekwatności i efektywności udzielanych świadczeń opieki zdrowotnej w odniesieniu do rozpoznanych potrzeb zdrowotnych”
wiedza-ogólna: definicja epidemiologii (Last, Dictionary of Epidemiology)
pewność: 3
uwaga: Pułapka pominięta – struktura „prawdziwe są” wystarcza jako mechanizm pytania.
---
ID: CEM-ZPU1-036
TEMAT: ZPU-02
TYP: SBA
KLUCZ: b
ZASADA: Skutki zdrowotne narażenia na czynniki obecne w środowisku i żywności (np. fluor) bada epidemiologia środowiskowa.
WYJAŚNIENIE:
Trzon opisuje ocenę **skutków zdrowotnych narażenia na fluor** występujący w środowisku (woda) i żywności. Badanie związku między czynnikiem środowiskowym a zdrowiem populacji to przedmiot **epidemiologii środowiskowej**.

Epidemiologia środowiskowa szacuje narażenie (np. stężenie fluorków w wodzie pitnej) i wiąże je ze skutkami – korzystnymi (mniej próchnicy) i niekorzystnymi (fluoroza). Wstęp o stanowisku EAPD jest tłem; kryterium rozstrzyga słowo „środowisko”.
PIVOT: d | epidemiologia kliniczna dotyczy diagnostyki i leczenia chorych, a nie narażenia populacji
DLACZEGO-NIE:
a: Fluor nie jest czynnikiem zakaźnym, więc jego skutków nie bada epidemiologia chorób zakaźnych.
c: Epidemiologia społeczna bada wpływ czynników społeczno-ekonomicznych, np. dochodu i wykształcenia, a nie narażenia na substancje w środowisku.
d: Epidemiologia kliniczna dotyczy diagnostyki, rokowania i leczenia chorych osób, a nie narażenia populacji na czynniki środowiskowe.
e: Epidemiologia sądowa służy wymiarowi sprawiedliwości, np. ustalaniu związku przyczynowego w sporach, a nie ocenie narażenia na fluor.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2 pkt 5] „działania w celu rozpoznawania, eliminowania lub ograniczania zagrożeń i szkód dla zdrowia fizycznego i psychicznego w środowisku zamieszkania”
wiedza-ogólna: podział epidemiologii na dziedziny (środowiskowa, kliniczna, społeczna)
pewność: 2
uwaga: Pułapka pominięta – długi wstęp o EAPD nie tworzy osobnego błędu poza kryterium z PIVOT.
---
ID: CEM-ZPU1-037
TEMAT: ZPU-04
TYP: SBA
KLUCZ: a
ZASADA: Edukacja terapeutyczna to integralna część leczenia, która uczy chorego rozumieć chorobę i żyć z nią możliwie pełnie.
WYJAŚNIENIE:
Trzon wskazuje trzy wyróżniki: adresatem jest **chory**, celem jest życie z chorobą, a działanie stanowi **integralną część leczenia**. Tak WHO (1998) definiuje **edukację terapeutyczną** pacjenta.

Edukacja zdrowotna i promocja zdrowia kierują się do osób zdrowych lub całej populacji i służą zapobieganiu chorobom. Edukacja terapeutyczna zaczyna się po rozpoznaniu, np. w cukrzycy, astmie czy chorobach przyzębia, i ma zwiększyć samodzielność chorego w leczeniu.
PIVOT: b | edukacja zdrowotna adresowana jest do zdrowych i populacji, nie jest częścią leczenia chorego
DLACZEGO-NIE:
b: Edukacja zdrowotna kieruje się do całego społeczeństwa, głównie zdrowych, i nie stanowi integralnej części leczenia chorego.
c: Promocja zdrowia to szerokie działania populacyjne zwiększające kontrolę ludzi nad determinantami zdrowia, a nie element terapii.
d: Zdrowie publiczne to zorganizowane działania społeczeństwa na rzecz zdrowia populacji, a nie nauczanie pojedynczego chorego.
e: Pedagogika zdrowia to dziedzina naukowa o wychowaniu do zdrowia, a nie interwencja będąca częścią leczenia.
PUŁAPKA: Edukacja zdrowotna i terapeutyczna używają podobnych metod; rozstrzyga adresat (chory) i umocowanie w procesie leczenia.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2 pkt 2] „edukację zdrowotną dostosowaną do potrzeb różnych grup społeczeństwa, w szczególności dzieci, młodzieży i osób starszych”
dowód-www: [https://www.unife.it/medicina/infermieristica/studiare/minisiti/metodologie-di-intervento-nella-comunita/infermieristica-di-comunita-ed-educazione-terapeutica/therapeutic-patient-education-who.pdf] „an integral and continuing part of patient care”
pewność: 3
uwaga: Dowód lokalny pokazuje populacyjny charakter edukacji zdrowotnej (kontrast); definicję edukacji terapeutycznej potwierdza raport WHO 1998.
---
ID: CEM-ZPU1-038
TEMAT: ZPU-04
TYP: SBA
KLUCZ: c
ZASADA: Cykl działań zdrowia publicznego zaczyna się od analizy sytuacji zdrowotnej; dopiero potem ustala się cele, strategie i zasoby.
WYJAŚNIENIE:
Metodologia zdrowia publicznego ma stały porządek: **analiza sytuacji** → określenie priorytetów, celów, strategii i metod → uruchomienie zasobów → realizacja → **ewaluacja**. Pierwszym etapem jest więc analiza sytuacji, także w programach zdrowia jamy ustnej.

Bez rozpoznania stanu zdrowia jamy ustnej populacji (np. częstości próchnicy, potrzeb leczniczych) nie da się ustalić realnych celów ani ocenić efektu. Ewaluacja zamyka cykl i staje się nową analizą sytuacji.
PIVOT: b | cele i strategie ustala się na podstawie wcześniejszej analizy sytuacji
DLACZEGO-NIE:
a: Uruchomienie zasobów następuje dopiero po ustaleniu celów i strategii, więc nie otwiera cyklu działań.
b: Cele, strategie i metody wyznacza się na podstawie wyników analizy sytuacji, więc to etap drugi.
d: Realizacja działań wymaga wcześniejszej analizy, celów i zasobów, więc jest etapem późnym.
e: Ewaluacja zamyka cykl i ocenia uzyskane efekty, a nie rozpoczyna działań.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 9 ust. 2] „mając na uwadze stan zdrowia społeczeństwa, skalę występowania czynników ryzyka zdrowotnego i czynników o działaniu ochronnym dla zdrowia”
wiedza-ogólna: cykl planowania w zdrowiu publicznym (analiza sytuacji, cele, zasoby, realizacja, ewaluacja)
pewność: 2
uwaga: Pułapka pominięta – kolejność etapów jest jedynym mechanizmem pytania.
---
ID: CEM-ZPU1-039
TEMAT: ZPU-05
TYP: SBA
KLUCZ: e
ZASADA: Współczynnik umieralności (zgony w populacji na 1000 lub 100 tys.) to podstawowy negatywny miernik stanu zdrowia ludności.
WYJAŚNIENIE:
Współczynnik umieralności odnosi liczbę zgonów do **całej populacji** w danym czasie. Jest najprostszym i najpowszechniej dostępnym **negatywnym miernikiem zdrowia** – mierzy brak zdrowia, a nie zdrowie.

Ciężkość przebiegu choroby opisuje **śmiertelność** (zgony wśród chorych), nie umieralność. Umieralność zależy od wielu czynników jednocześnie: wieku populacji, stylu życia, środowiska i opieki zdrowotnej, dlatego żaden z nich osobno nie jest jej istotą.
PIVOT: a | miarą ciężkości przebiegu choroby jest śmiertelność, czyli zgony wśród chorych
DLACZEGO-NIE:
a: Ciężkość przebiegu choroby mierzy współczynnik śmiertelności (zgony wśród chorych), a umieralność odnosi zgony do całej populacji.
b: Kultura zdrowotna wpływa na umieralność, ale to tylko jeden z wielu determinantów, a nie istota tego współczynnika.
c: Wiedza o zdrowiu jest jednym z wielu czynników wpływających na umieralność, a nie jej definicją.
d: Umieralność tylko częściowo zależy od opieki zdrowotnej, więc nie jest przede wszystkim miarą jej poziomu.
PUŁAPKA: Umieralność i śmiertelność różnią się mianownikiem: cała populacja albo tylko chorzy.
KONTRAST:
| Cecha | Umieralność | Śmiertelność |
|---|---|---|
| Mianownik | cała populacja | chorzy na daną chorobę |
| Co mierzy | negatywny stan zdrowia populacji | ciężkość choroby |
PROJEKT:
dowód: [npz_rozp__2021 cz. XI pkt 1] „Umieralność według przyczyn w rozbiciu na miejsce NIZP-PZH, GUS”
wiedza-ogólna: umieralność jako podstawowy negatywny miernik zdrowia; różnica umieralność–śmiertelność
pewność: 2
---
ID: CEM-ZPU1-040
TEMAT: ZPU-04
TYP: SBA
KLUCZ: a
ZASADA: Fluorkowanie wody pitnej zapobiega powstaniu próchnicy u zdrowych, więc jest profilaktyką pierwotną (pierwszej fazy).
WYJAŚNIENIE:
Fluorkowanie wody działa **przed powstaniem choroby** i obejmuje całą populację, także osoby bez próchnicy. Zapobieganie wystąpieniu choroby u zdrowych to **profilaktyka pierwotna**.

Fluor zwiększa odporność szkliwa na demineralizację i wspiera remineralizację, więc ogranicza ryzyko zachorowania. Profilaktyka wtórna wykrywa chorobę wcześnie (np. przeglądy), trzeciorzędowa ogranicza powikłania już rozwiniętej choroby.
PIVOT: b | profilaktyka wtórna to wczesne wykrycie choroby, a fluorkowanie działa przed jej powstaniem
DLACZEGO-NIE:
b: Profilaktyka wtórna polega na wczesnym wykrywaniu i leczeniu choroby, np. przeglądach, a fluorkowanie działa przed jej powstaniem.
c: Profilaktyka trzeciorzędowa ogranicza powikłania i skutki rozwiniętej choroby, np. leczenie ubytków i protezowanie.
d: Profilaktyka czwartorzędowa chroni pacjenta przed nadmierną medykalizacją i zbędnymi interwencjami, a nie przed próchnicą.
e: Profilaktyka piątego rzędu nie funkcjonuje w klasycznym podziale faz profilaktyki.
PUŁAPKA: Fluor stosowany profesjonalnie u pacjenta z wczesnymi zmianami próchnicowymi bywa elementem leczenia; fluorkowanie wody to zawsze działanie populacyjne przed chorobą.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2 pkt 4–5] „profilaktykę chorób; 5) działania w celu rozpoznawania, eliminowania lub ograniczania zagrożeń”
wiedza-ogólna: fazy profilaktyki; fluorkowanie wody jako profilaktyka pierwotna próchnicy
pewność: 3
---
ID: CEM-ZPU1-041
TEMAT: ZPU-05
TYP: SBA
KLUCZ: d
ZASADA: Ruch wędrówkowy (migracje) ludności obejmuje emigracje i imigracje; zgony należą do ruchu naturalnego.
WYJAŚNIENIE:
W demografii zmiany liczby ludności opisują dwa rodzaje ruchu: **ruch naturalny** (urodzenia, zgony, małżeństwa, rozwody) i **ruch wędrówkowy**, czyli migracje. Migracje zagraniczne to **emigracje i imigracje**, dlatego zestaw łączący oba zjawiska jest pełny.

Saldo migracji wraz z przyrostem naturalnym wyznacza rzeczywisty przyrost ludności. Ruch wędrówkowy obejmuje też migracje wewnętrzne, np. ze wsi do miast.
PIVOT: a | zgony należą do ruchu naturalnego, a nie wędrówkowego
DLACZEGO-NIE:
a: Zgony są elementem ruchu naturalnego ludności, obok urodzeń, a nie ruchu wędrówkowego.
b: Emigracje należą do ruchu wędrówkowego, ale stanowią tylko połowę migracji zagranicznych; brakuje imigracji.
c: Imigracje należą do ruchu wędrówkowego, ale bez emigracji zestaw jest niepełny.
e: Ruch wędrówkowy jest podstawowym pojęciem demografii, obok ruchu naturalnego ludności.
PROJEKT:
dowód: [nsp__2021 załącznik pkt 5] „Migracje wewnętrzne i zagraniczne: 1) okres zamieszkania w obecnej miejscowości”
pewność: 3
uwaga: Pułapka pominięta – rozróżnienie ruchu naturalnego i wędrówkowego ujęto w PIVOT.
---
ID: CEM-ZPU1-042
TEMAT: ZPU-04
TYP: SBA
KLUCZ: d
ZASADA: Zdrowie publiczne dotyczące jamy ustnej to nauka i sztuka zapobiegania chorobom jamy ustnej przez zorganizowane wysiłki społeczeństwa.
WYJAŚNIENIE:
Cytowane zdanie to klasyczna definicja **zdrowia publicznego dotyczącego jamy ustnej** (dental public health). Wyróżnikiem jest formuła **„zorganizowane wysiłki społeczeństwa”**, przeniesiona z definicji zdrowia publicznego C.E.A. Winslowa.

Pacjentem zdrowia publicznego jest społeczność, a nie jednostka. Promocja zdrowia i edukacja zdrowotna są jego narzędziami, a nie całością.
PIVOT: a | promocja zdrowia jest elementem zdrowia publicznego, nie obejmuje zapobiegania i kontroli chorób
DLACZEGO-NIE:
a: Promocja zdrowia jamy ustnej to tylko jedno z narzędzi zdrowia publicznego, a definicja obejmuje też zapobieganie i kontrolę chorób.
b: Edukacja zdrowotna przekazuje wiedzę i kształtuje zachowania, ale nie obejmuje zorganizowanych działań całego społeczeństwa.
c: Wychowanie zdrowotne dotyczy kształtowania postaw jednostek, głównie dzieci, a nie zorganizowanych wysiłków społeczeństwa.
e: Analfabetyzm zdrowotny to brak kompetencji zdrowotnych, a walka z nim jest celem edukacji, nie definicją dziedziny.
PUŁAPKA: Słowo „promowania” w definicji kusi wyborem promocji zdrowia; rozstrzyga zakres „nauka i sztuka zapobiegania” oraz „zorganizowane wysiłki społeczeństwa”.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 3 ust. 1] „Zadania z zakresu zdrowia publicznego realizują, współdziałając ze sobą, organy administracji rządowej”
dowód-www: [https://www.dph.ncdhhs.gov/programs/oral-health/about-nc-oral-health/dental-public-health-your-community] „Dental public health is the science and art of preventing and controlling dental diseases”
pewność: 3
---
ID: CEM-ZPU1-043
TEMAT: ZPU-05
TYP: SBA
KLUCZ: a
ZASADA: DALY to lata życia skorygowane niepełnosprawnością: suma lat utraconych przez przedwczesny zgon i lat przeżytych z chorobą.
WYJAŚNIENIE:
**DALY** (disability-adjusted life years) to lata życia skorygowane o niepełnosprawność. Wskaźnik sumuje **YLL** (lata utracone z powodu przedwczesnego zgonu) i **YLD** (lata przeżyte z niepełnosprawnością); 1 DALY to jeden utracony rok życia w zdrowiu.

DALY jest podstawową miarą globalnego obciążenia chorobami (GBD). Pozwala porównać choroby rzadko zabijające, jak choroby jamy ustnej, z chorobami o wysokiej umieralności.
PIVOT: b | QALY koryguje lata życia o jakość i służy ocenie efektów interwencji
DLACZEGO-NIE:
b: Lata życia skorygowane o jakość to QALY, stosowane w ekonomice zdrowia do oceny efektów interwencji.
c: Lata życia w zdrowiu to HLY, wskaźnik Eurostatu, a nie miara obciążenia chorobami.
d: Przeciętne dalsze trwanie życia w zdrowiu to HALE lub HLY, czyli miara pozytywna, a nie lata utracone.
e: Potencjalne utracone lata życia to PYLL, uwzględniające wyłącznie przedwczesne zgony bez niepełnosprawności.
PUŁAPKA: DALY i QALY różnią się jedną literą: DALY liczy lata utracone przez chorobę, QALY lata zyskane przy uwzględnieniu jakości.
KONTRAST:
| Cecha | DALY | QALY |
|---|---|---|
| Skorygowane o | niepełnosprawność | jakość życia |
| Zastosowanie | obciążenie chorobami (GBD) | ekonomika zdrowia, HTA |
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2 pkt 1] „monitorowanie i ocenę stanu zdrowia społeczeństwa, zagrożeń zdrowia oraz jakości życia”
dowód-www: [https://en.wikipedia.org/wiki/Disability-adjusted_life_year] „One DALY, therefore, is equal to one year of healthy life lost.”
pewność: 3
uwaga: Dowód lokalny osadza miary obciążenia chorobami w zadaniu monitorowania stanu zdrowia; definicję DALY potwierdza źródło www.
---
ID: CEM-ZPU1-044
TEMAT: ZPU-01
TYP: T-OCEN
KLUCZ: d
ZASADA: Szkodliwe czynniki fizyczne w pracy to m.in. hałas, wibracja, promieniowanie elektromagnetyczne i jonizujące.
WYJAŚNIENIE: Czynniki środowiska pracy dzieli się na fizyczne, chemiczne, biologiczne i psychospołeczne; fizyczne to tylko hałas, wibracja oraz oba rodzaje promieniowania.
STWIERDZENIA:
1 | P | Hałas i wibracja | Hałas i drgania mechaniczne to klasyczne czynniki fizyczne środowiska pracy, objęte dyrektywami o czynnikach fizycznych.
2 | F | Monotonna praca wymagająca skupienia | Monotonia i obciążenie uwagi to czynniki psychospołeczne (uciążliwości), a nie fizyczne. | Monotonna praca to czynnik psychospołeczny środowiska pracy.
3 | P | Promieniowanie elektromagnetyczne | Pola i promieniowanie elektromagnetyczne (np. radiowe, mikrofalowe) należą do czynników fizycznych.
4 | F | Praca pod presją czasu (stres) | Stres zawodowy wynika z organizacji pracy i jest czynnikiem psychospołecznym, nie fizycznym. | Praca pod presją czasu to psychospołeczny czynnik ryzyka.
5 | F | Praca zmianowa | Praca zmianowa i dyżury to czynnik organizacyjny zaburzający rytm dobowy, a nie czynnik fizyczny. | Praca zmianowa to czynnik organizacyjny (psychospołeczny).
6 | P | Promieniowanie jonizujące | Promieniowanie jonizujące, np. z aparatów RTG w stomatologii, jest czynnikiem fizycznym, przed którym pracodawca chroni pracowników.
7 | F | Mikroorganizmy roślinne i zwierzęce | Mikroorganizmy to szkodliwe czynniki biologiczne, a nie fizyczne. | Mikroorganizmy roślinne i zwierzęce to czynniki biologiczne.
PIVOT: 7 | mikroorganizmy są czynnikiem biologicznym, choć występują w środowisku pracy obok fizycznych
PUŁAPKA: Stres i praca zmianowa obciążają organizm, ale należą do czynników psychospołecznych i organizacyjnych, nie fizycznych.
PROJEKT:
dowód: [kodeks_pracy__2023 odnośnik 1 pkt 29] „narażenia pracowników na ryzyko spowodowane czynnikami fizycznymi (wibracji) (szesnasta dyrektywa szczegółowa”
dowód: [kodeks_pracy__2023 art. 223 § 1] „Pracodawca jest obowiązany chronić pracowników przed promieniowaniem jonizującym, pochodzącym ze źródeł sztucznych i naturalnych”
dowód: [kodeks_pracy__2023 odnośnik 1 pkt 27] „ochrony pracowników przed ryzykiem związanym z narażeniem na działanie czynników biologicznych w miejscu pracy”
wiedza-ogólna: promieniowanie elektromagnetyczne jako czynnik fizyczny środowiska pracy
pewność: 3
---

```

[attachment: zpu2.txt]

## Assistant

**Claude created `orz3.txt`**

```
ID: CEM-ORZ1-053
TEMAT: ORZ-01
TYP: SBA
KLUCZ: e
ZASADA: W KRUS zasiłek chorobowy trwa do 180 dni, a przy rokowaniu odzyskania zdolności do pracy przedłuża się o dalsze maksymalnie 360 dni.
WYJAŚNIENIE:
Rolnik po 180 dniach zasiłku jest nadal niezdolny do pracy, ale rokuje poprawę. Art. 14 ust. 3 ustawy o ubezpieczeniu społecznym rolników przedłuża wtedy zasiłek chorobowy na okres niezbędny do przywrócenia zdolności do pracy, **nie dłużej niż o dalsze 360 dni**.

W KRUS funkcję świadczenia rehabilitacyjnego pełni przedłużony zasiłek chorobowy. Za okres niezdolności trwającej dłużej niż 180 dni zasiłek wypłaca się na podstawie orzeczenia lekarza rzeczoznawcy KRUS, a nie samego zaświadczenia lekarskiego.
PIVOT: c | 180 dni to podstawowy okres zasiłkowy, nie limit przedłużenia
DLACZEGO-NIE:
a: 60 dni nie jest limitem przedłużenia; art. 14 ust. 3 przewiduje dalsze 360 dni.
b: 120 dni nie ma oparcia w ustawie o ubezpieczeniu społecznym rolników; przedłużenie sięga 360 dni.
c: 180 dni to podstawowy okres zasiłkowy z art. 14 ust. 2, a nie maksymalne przedłużenie.
d: 240 dni nie jest limitem przedłużenia; przepis mówi o dalszych 360 dniach.
PUŁAPKA: Przenoszenie schematu z ustawy zasiłkowej (182 dni zasiłku, potem świadczenie rehabilitacyjne do 12 miesięcy) na KRUS, gdzie przedłuża się sam zasiłek chorobowy.
KONTRAST:
| Cecha | Ubezpieczenie chorobowe w ZUS | Ubezpieczenie rolników w KRUS |
|---|---|---|
| Podstawowy okres zasiłkowy | 182 dni (270 dni przy gruźlicy i w ciąży) | 180 dni |
| Dalsza niezdolność z dobrym rokowaniem | świadczenie rehabilitacyjne do 12 miesięcy | przedłużenie zasiłku chorobowego o maks. 360 dni |
PROJEKT:
dowód: [krus__2023 art. 14 ust. 3] „a w wyniku dalszego leczenia i rehabilitacji rokuje odzyskanie zdolności do pracy, zasiłek chorobowy przedłuża się na okres niezbędny do przywrócenia zdolności do pracy, jednak nie dłużej niż o dalsze 360 dni”
dowód: [krus__2023 art. 14 ust. 2] „Zasiłek chorobowy przysługuje za okres czasowej niezdolności do pracy, jednak nie dłużej niż przez 180 dni”
dowód: [zasilkowa__2023 art. 18 ust. 2] „Świadczenie rehabilitacyjne przysługuje przez okres niezbędny do przywrócenia zdolności do pracy, nie dłużej jednak niż przez 12 miesięcy”
pewność: 3
---
ID: CEM-ORZ1-054
TEMAT: ORZ-03
TYP: SBA
KLUCZ: a
ZASADA: Czasowa niezdolność do pracy jest ryzykiem niestopniowalnym pokrywanym zasiłkiem chorobowym; długotrwała jest stopniowalna i daje rentę.
WYJAŚNIENIE:
Poprawnie zestawione jest tylko ryzyko **czasowej niezdolności do pracy**: ubezpieczony jest niezdolny albo zdolny do pracy, bez stopni, a świadczeniem jest **zasiłek chorobowy** (art. 6 ustawy zasiłkowej).

Długotrwała niezdolność do pracy jest stopniowalna (całkowita albo częściowa, art. 12 ustawy o emeryturach i rentach z FUS) i rodzi prawo do renty. Niezdolność do samodzielnej egzystencji daje dodatek pielęgnacyjny, a starość — emeryturę.
PIVOT: c | długotrwała niezdolność jest stopniowalna i daje rentę, nie jednorazowe odszkodowanie
DLACZEGO-NIE:
b: Niezdolność do samodzielnej egzystencji daje dodatek pielęgnacyjny, a rentę inwalidzką zastąpiła renta z tytułu niezdolności do pracy.
c: Długotrwała niezdolność do pracy jest stopniowalna (całkowita lub częściowa) i rodzi prawo do renty, a nie do jednorazowego odszkodowania.
d: Wypadek komunikacyjny nie jest odrębnym ryzykiem ubezpieczenia społecznego, a renty chorobowej i zasiłku wyrównawczego się z nim nie wiąże.
e: Starość, czyli osiągnięcie wieku emerytalnego, daje prawo do emerytury, a nie do renty.
KONTRAST:
| Cecha | Czasowa niezdolność do pracy | Długotrwała niezdolność do pracy |
|---|---|---|
| Stopniowanie | brak | całkowita albo częściowa |
| Świadczenie | zasiłek chorobowy, potem świadczenie rehabilitacyjne | renta z tytułu niezdolności do pracy |
PROJEKT:
dowód: [zasilkowa__2023 art. 6 ust. 1] „Zasiłek chorobowy przysługuje ubezpieczonemu, który stał się niezdolny do pracy z powodu choroby w czasie trwania ubezpieczenia chorobowego”
dowód: [emerytury_renty__2023 art. 12 ust. 1] „Niezdolną do pracy w rozumieniu ustawy jest osoba, która całkowicie lub częściowo utraciła zdolność do pracy zarobkowej”
dowód: [emerytury_renty__2023 art. 75 ust. 1] „Dodatek pielęgnacyjny przysługuje osobie uprawnionej do emerytury lub renty, jeżeli osoba ta została uznana za całkowicie niezdolną do pracy oraz do samodzielnej egzystencji”
wiedza-ogólna: podział ryzyk ubezpieczeniowych na stopniowalne i niestopniowalne (doktryna prawa ubezpieczeń społecznych)
pewność: 2
---
ID: CEM-ORZ1-055
TEMAT: ORZ-03
TYP: SBA
KLUCZ: b
ZASADA: Dobrowolnie do ubezpieczeń emerytalnego i rentowych przystępują osoby, które nie spełniają warunków objęcia nimi obowiązkowo.
WYJAŚNIENIE:
Art. 7 ustawy o systemie ubezpieczeń społecznych przyznaje prawo do dobrowolnego objęcia ubezpieczeniami emerytalnym i rentowymi osobom, które **nie spełniają warunków do objęcia nimi obowiązkowo**.

Pracownicy, osoby wykonujące pracę nakładczą, członkowie rolniczych spółdzielni produkcyjnych i osoby prowadzące pozarolniczą działalność są wymienieni w art. 6 tej ustawy jako podlegający tym ubezpieczeniom obowiązkowo. Dobrowolność jest więc rozwiązaniem dla osób bez tytułu do ubezpieczenia obowiązkowego.
PIVOT: e | pozarolnicza działalność to tytuł obowiązkowy z art. 6; dobrowolne jest u niej tylko chorobowe
DLACZEGO-NIE:
a: Pracownicy podlegają ubezpieczeniom emerytalnemu i rentowym obowiązkowo (art. 6 ust. 1 pkt 1).
c: Osoby wykonujące pracę nakładczą są objęte ubezpieczeniami emerytalnym i rentowymi obowiązkowo (art. 6 ust. 1 pkt 2).
d: Członkowie rolniczych spółdzielni produkcyjnych podlegają tym ubezpieczeniom obowiązkowo (art. 6 ust. 1 pkt 3).
e: Osoby prowadzące pozarolniczą działalność podlegają ubezpieczeniom emerytalnemu i rentowym obowiązkowo; dobrowolne jest u nich ubezpieczenie chorobowe.
PUŁAPKA: Przedsiębiorca wybiera dobrowolnie ubezpieczenie chorobowe, nie emerytalne i rentowe — stąd mylenie go z grupą ubezpieczonych dobrowolnie.
PROJEKT:
dowód: [sus__2023 art. 7] „Prawo do dobrowolnego objęcia ubezpieczeniami emerytalnym i rentowymi przysługuje osobom, które nie spełniają warunków do objęcia tymi ubezpieczeniami obowiązkowo”
dowód: [sus__2023 art. 6 ust. 1] „Obowiązkowo ubezpieczeniom emerytalnemu i rentowym podlegają, z zastrzeżeniem art. 8 i 9, osoby fizyczne, które na obszarze Rzeczypospolitej Polskiej są: 1) pracownikami, z wyłączeniem prokuratorów; 2) osobami wykonującymi pracę nakładczą”
pewność: 3
---
ID: CEM-ORZ1-056
TEMAT: ORZ-01
TYP: SBA
KLUCZ: b
ZASADA: ZUS przechowuje zaświadczenie lekarskie przez 3 lata, licząc od końca roku kalendarzowego, w którym je wystawiono.
WYJAŚNIENIE:
Zaświadczenia lekarskie o czasowej niezdolności do pracy trafiają do prowadzonego przez ZUS rejestru zaświadczeń. Art. 55b ust. 2 ustawy zasiłkowej nakazuje ZUS przechowywać każde zaświadczenie przez **3 lata**, licząc od końca roku kalendarzowego wystawienia.

Termin biegnie od końca roku, a nie od dnia wystawienia, co ujednolica archiwizację wszystkich zaświadczeń z danego roku.
PIVOT: d | 5 lat — termin spotykany przy innych dokumentach, nie przy zaświadczeniu w rejestrze ZUS
DLACZEGO-NIE:
a: 2 lata to okres krótszy niż ustawowy; art. 55b ust. 2 wskazuje 3 lata od końca roku wystawienia.
c: 4 lata nie występują w art. 55b ustawy zasiłkowej; okres przechowywania wynosi 3 lata.
d: 5 lat to okres dłuższy niż ustawowy; ZUS przechowuje zaświadczenie przez 3 lata.
e: 6 lat nie ma oparcia w ustawie zasiłkowej; obowiązuje okres 3 lat.
PROJEKT:
dowód: [zasilkowa__2023 art. 55b ust. 2] „Zakład Ubezpieczeń Społecznych przechowuje zaświadczenie lekarskie przez okres 3 lat, licząc od końca roku kalendarzowego, w którym je wystawiono”
pewność: 3
---
ID: CEM-ORZ1-057
TEMAT: ORZ-03
TYP: SBA
KLUCZ: d
ZASADA: Renta wypadkowa wynosi co najmniej 80% podstawy przy całkowitej, 60% przy częściowej niezdolności i 100% jako renta szkoleniowa.
WYJAŚNIENIE:
Osoba **całkowicie niezdolna do pracy** wskutek wypadku przy pracy lub choroby zawodowej otrzymuje rentę z ubezpieczenia wypadkowego nie niższą niż **80% podstawy jej wymiaru** (art. 18 ust. 1 pkt 1 ustawy wypadkowej).

Ustawa wypadkowa gwarantuje minimalne procenty podstawy wymiaru, wyższe niż w rencie z FUS, bo szkoda wynika z ryzyka zawodowego. Dla częściowej niezdolności minimum to 60%, a renta szkoleniowa wynosi co najmniej 100% podstawy.
PIVOT: b | 60% to minimum dla osoby częściowo niezdolnej do pracy
DLACZEGO-NIE:
a: 50% podstawy nie występuje w art. 18 ustawy wypadkowej; minimum przy całkowitej niezdolności to 80%.
b: 60% podstawy to minimum dla osoby częściowo, a nie całkowicie niezdolnej do pracy.
c: 70% podstawy nie jest progiem z art. 18; dla całkowitej niezdolności minimum wynosi 80%.
e: 90% podstawy nie występuje w przepisie; próg dla całkowitej niezdolności to 80%, a dla renty szkoleniowej 100%.
PUŁAPKA: Trzon łączy rentę z tytułu niezdolności do pracy z rentą szkoleniową, a ta druga ma osobne minimum 100% — rozstrzyga słowo „całkowicie niezdolnej”.
PROJEKT:
dowód: [wypadkowa__2023 art. 18 ust. 1] „Renta z tytułu niezdolności do pracy i renta szkoleniowa z ubezpieczenia wypadkowego nie może być niższa niż: 1) 80% podstawy jej wymiaru – dla osoby całkowicie niezdolnej do pracy”
pewność: 3
uwaga: Trzon mówi łącznie o rencie z tytułu niezdolności do pracy i rencie szkoleniowej; dla renty szkoleniowej minimum to 100%, klucz wynika z kwalifikatora „całkowicie niezdolnej do pracy”.
---
ID: CEM-ORZ1-058
TEMAT: ORZ-01
TYP: SBA
KLUCZ: a
ZASADA: Zasiłek opiekuńczy na chorego członka rodziny innego niż dziecko przysługuje maksymalnie przez 14 dni w roku kalendarzowym.
WYJAŚNIENIE:
Opieka nad **innym niż dziecko** chorym członkiem rodziny daje zasiłek opiekuńczy najwyżej przez **14 dni w roku kalendarzowym** (art. 33 ust. 1 pkt 2 ustawy zasiłkowej).

Dłuższe limity dotyczą dzieci: 60 dni rocznie na dziecko do 8 lat (np. zamknięcie żłobka lub choroba dziecka) albo chore dziecko do 14 lat oraz 30 dni na chore dziecko w wieku 14–18 lat. Łączny limit na dzieci i innych członków rodziny wynosi 60 dni.
PIVOT: d | 60 dni to limit opieki nad dziećmi, a nie nad dorosłym członkiem rodziny
DLACZEGO-NIE:
b: 20 dni nie występuje w art. 33 ustawy zasiłkowej; dla innych członków rodziny limit wynosi 14 dni.
c: 30 dni dotyczy opieki nad chorym dzieckiem w wieku 14–18 lat, a nie nad innym członkiem rodziny.
d: 60 dni to limit opieki nad dziećmi do 14 lat oraz łączny limit roczny, a nie limit dla innego członka rodziny.
e: 90 dni nie ma oparcia w ustawie zasiłkowej; limit dla innego członka rodziny to 14 dni.
PROJEKT:
dowód: [zasilkowa__2023 art. 33 ust. 1 pkt 2] „14 dni w roku kalendarzowym, jeżeli opieka sprawowana jest nad innymi członkami rodziny”
dowód: [zasilkowa__2023 art. 33 ust. 1 pkt 1] „60 dni w roku kalendarzowym, jeżeli opieka sprawowana jest nad dziećmi, o których mowa w art. 32 ust. 1 pkt 1 i 2”
pewność: 3
---
ID: CEM-ORZ1-059
TEMAT: ORZ-01
TYP: SBA
KLUCZ: b
ZASADA: Na pisemny wniosek ubezpieczonego w zaświadczeniu lekarskim nie umieszcza się kodu B (ciąża) i kodu D (gruźlica).
WYJAŚNIENIE:
Art. 57 ust. 2 ustawy zasiłkowej pozwala ubezpieczonemu złożyć pisemny wniosek o pominięcie dwóch kodów: **kod B** (niezdolność przypadająca w okresie ciąży) i **kod D** (niezdolność spowodowana gruźlicą).

Oba kody chronią dane wrażliwe przed pracodawcą, który widzi zaświadczenie, a nie zmieniają wysokości zasiłku w sposób zależny od płatnika. Kody A (ta sama choroba po przerwie do 60 dni), C (nadużycie alkoholu) i E (przestępstwo lub udział w bójce, art. 7 pkt 2) wpływają na prawo do zasiłku i muszą zostać wpisane.
PIVOT: c | kod A wpływa na okres zasiłkowy, więc nie można go pominąć
DLACZEGO-NIE:
a: Kod A (ta sama choroba po przerwie do 60 dni) i kod C (nadużycie alkoholu) wpływają na prawo do zasiłku i nie podlegają pominięciu.
c: Kod D można pominąć na wniosek, ale kod A, wpływający na okres zasiłkowy, umieszcza się zawsze.
d: Kod D można pominąć na wniosek, ale kod E (niezdolność z art. 7 pkt 2 ustawy zasiłkowej) wpisuje się obowiązkowo.
e: Kod A i kod E decydują o prawie do zasiłku lub jego okresie, więc nie podlegają pominięciu na wniosek.
KONTRAST:
| Kod | Znaczenie | Pominięcie na wniosek |
|---|---|---|
| A, C, E | ta sama choroba po przerwie do 60 dni, alkohol, art. 7 pkt 2 | nie |
| B, D | ciąża, gruźlica | tak |
PROJEKT:
dowód: [zasilkowa__2023 art. 57 ust. 2] „W zaświadczeniu lekarskim, na pisemny wniosek ubezpieczonego, nie umieszcza się kodu „B” i „D”.”
dowód: [zasilkowa__2023 art. 57 ust. 1] „kod B – oznacza niezdolność do pracy przypadającą w okresie ciąży”
dowód: [zasilkowa__2023 art. 57 ust. 1] „kod D – oznacza niezdolność do pracy spowodowaną gruźlicą; 5) kod E – oznacza niezdolność do pracy spowodowaną chorobą, o której mowa w art. 7 pkt 2”
pewność: 3
uwaga: Opcje oznaczają kody literowe zaświadczenia (A–E), nie litery odpowiedzi.
---
ID: CEM-ORZ1-060
TEMAT: ORZ-01
TYP: SBA
KLUCZ: a
ZASADA: Zasiłek chorobowy przysługuje ubezpieczonemu, który stał się niezdolny do pracy z powodu choroby w czasie trwania ubezpieczenia chorobowego.
WYJAŚNIENIE:
Definicję prawa do **zasiłku chorobowego** podaje art. 6 ust. 1 ustawy zasiłkowej: niezdolność do pracy z powodu choroby powstała **w czasie trwania ubezpieczenia chorobowego**.

Pozostałe opcje opisują inne świadczenia tej samej ustawy: świadczenie rehabilitacyjne (po wyczerpaniu zasiłku), zasiłek wyrównawczy (zmniejszona sprawność do pracy), zasiłek macierzyński (urodzenie dziecka) i zasiłek opiekuńczy (opieka nad chorym dzieckiem).
PIVOT: b | to definicja świadczenia rehabilitacyjnego, przysługującego po wyczerpaniu zasiłku
DLACZEGO-NIE:
b: Prawo po wyczerpaniu zasiłku chorobowego przy rokowaniu odzyskania zdolności to świadczenie rehabilitacyjne (art. 18), nie zasiłek chorobowy.
c: Pracownikowi ze zmniejszoną sprawnością do pracy przysługuje zasiłek wyrównawczy, a nie zasiłek chorobowy.
d: Urodzenie dziecka w okresie ubezpieczenia lub urlopu wychowawczego daje zasiłek macierzyński (art. 29).
e: Zwolnienie z pracy na osobistą opiekę nad chorym dzieckiem do 14 lat daje zasiłek opiekuńczy (art. 32).
PROJEKT:
dowód: [zasilkowa__2023 art. 6 ust. 1] „Zasiłek chorobowy przysługuje ubezpieczonemu, który stał się niezdolny do pracy z powodu choroby w czasie trwania ubezpieczenia chorobowego”
dowód: [zasilkowa__2023 art. 18 ust. 1] „Świadczenie rehabilitacyjne przysługuje ubezpieczonemu, który po wyczerpaniu zasiłku chorobowego jest nadal niezdolny do pracy”
pewność: 3
---
ID: CEM-ORZ1-061
TEMAT: ORZ-03
TYP: SBA
KLUCZ: d
ZASADA: Dobrowolne ubezpieczenia emerytalne i rentowe przysługują tylko osobom, które nie spełniają warunków objęcia nimi obowiązkowo.
WYJAŚNIENIE:
Art. 7 ustawy o systemie ubezpieczeń społecznych wiąże prawo do **dobrowolnego** objęcia ubezpieczeniami emerytalnym i rentowymi z brakiem tytułu do **ubezpieczenia obowiązkowego**.

Pracownicy, duchowni i osoby prowadzące pozarolniczą działalność mają tytuł obowiązkowy z art. 6, a osoby na urlopie wychowawczym podlegają tym ubezpieczeniom obowiązkowo na mocy art. 9 ust. 6, jeśli nie mają innego tytułu ani prawa do emerytury lub renty.
PIVOT: e | urlop wychowawczy to tytuł do ubezpieczeń obowiązkowych (art. 9 ust. 6)
DLACZEGO-NIE:
a: Pracownicy podlegają ubezpieczeniom emerytalnemu i rentowym obowiązkowo (art. 6 ust. 1 pkt 1).
b: Duchowni są objęci ubezpieczeniami emerytalnym i rentowymi obowiązkowo (art. 6 ust. 1 pkt 10), a zatrudnieni w szkole także jako pracownicy.
c: Prowadzenie pozarolniczej działalności to tytuł do obowiązkowych ubezpieczeń emerytalnego i rentowych (art. 6 ust. 1 pkt 5).
e: Osoby przebywające na urlopie wychowawczym podlegają ubezpieczeniom emerytalnemu i rentowym obowiązkowo (art. 9 ust. 6).
PUŁAPKA: Urlop wychowawczy kojarzy się z przerwą w zatrudnieniu i dobrowolnością, a ustawa przewiduje tu ubezpieczenie obowiązkowe finansowane z budżetu.
PROJEKT:
dowód: [sus__2023 art. 7] „Prawo do dobrowolnego objęcia ubezpieczeniami emerytalnym i rentowymi przysługuje osobom, które nie spełniają warunków do objęcia tymi ubezpieczeniami obowiązkowo”
dowód: [sus__2023 art. 9 ust. 6] „a także osoby przebywające na urlopach wychowawczych podlegają obowiązkowo ubezpieczeniom emerytalnemu i rentowym”
pewność: 3
---
ID: CEM-ORZ1-062
TEMAT: ORZ-02
TYP: SBA
KLUCZ: a
ZASADA: Niezdolny do pracy w rozumieniu ustawy o FUS to ten, kto utracił zdolność do pracy zarobkowej i nie rokuje jej odzyskania po przekwalifikowaniu.
WYJAŚNIENIE:
Cytat z trzonu to definicja **osoby niezdolnej do pracy** z art. 12 ust. 1 ustawy o emeryturach i rentach z FUS. Kluczowe są trzy elementy: utrata zdolności do pracy zarobkowej, naruszenie sprawności organizmu i **brak rokowania** odzyskania zdolności **po przekwalifikowaniu**.

Stopnie niepełnosprawności (lekki, umiarkowany, znaczny) określa odrębna ustawa o rehabilitacji zawodowej i społecznej; emeryt to osoba uprawniona do świadczenia z tytułu wieku.
PIVOT: c | stopnie niepełnosprawności to inny system orzekania (ustawa o rehabilitacji)
DLACZEGO-NIE:
b: Lekki stopień niepełnosprawności określa ustawa o rehabilitacji zawodowej i społecznej, a nie ustawa o FUS.
c: Umiarkowany stopień niepełnosprawności to kategoria ustawy o rehabilitacji, niezależna od definicji niezdolności do pracy z ustawy o FUS.
d: Średniego stopnia niepełnosprawności nie ma w polskim prawie; stopnie to lekki, umiarkowany i znaczny.
e: Emeryt nabywa prawo do świadczenia z powodu osiągnięcia wieku, a nie utraty zdolności do pracy.
PROJEKT:
dowód: [emerytury_renty__2023 art. 12 ust. 1] „Niezdolną do pracy w rozumieniu ustawy jest osoba, która całkowicie lub częściowo utraciła zdolność do pracy zarobkowej z powodu naruszenia sprawności organizmu i nie rokuje odzyskania zdolności do pracy po przekwalifikowaniu”
dowód: [niepelnosprawni__2023 art. 3 ust. 1] „Ustala się trzy stopnie niepełnosprawności: 1) znaczny; 2) umiarkowany; 3) lekki.”
pewność: 3
---
ID: CEM-ORZ1-063
TEMAT: ORZ-04
TYP: SBA
KLUCZ: b
ZASADA: Dziecko poniżej 16 lat jest niepełnosprawne, gdy naruszenie sprawności trwa przewidywalnie ponad 12 miesięcy i wymaga ponadwiekowej opieki.
WYJAŚNIENIE:
Osobę przed ukończeniem 16 lat zalicza się do niepełnosprawnych (art. 4a ust. 1 ustawy o rehabilitacji zawodowej i społecznej), gdy naruszenie sprawności fizycznej lub psychicznej ma przewidywany okres trwania **powyżej 12 miesięcy** i wymaga opieki lub pomocy **przewyższającej wsparcie potrzebne w danym wieku**.

U dzieci nie orzeka się stopnia niepełnosprawności, tylko samą niepełnosprawność, bo kryterium zdolności do pracy nie ma zastosowania. Orzeczenie wydaje powiatowy zespół do spraw orzekania o niepełnosprawności.
PIVOT: c | 18 miesięcy — próg zawyżony; ustawa wskazuje 12 miesięcy
DLACZEGO-NIE:
a: Osoby przed ukończeniem 16 lat mogą zostać uznane za niepełnosprawne na podstawie art. 4a ustawy o rehabilitacji.
c: Przepis wymaga przewidywanego okresu trwania naruszenia sprawności powyżej 12, a nie 18 miesięcy.
d: Próg 24 miesięcy jest zawyżony; art. 4a mówi o okresie powyżej 12 miesięcy.
e: Jedno ze zdań odtwarza wiernie art. 4a ust. 1 z progiem 12 miesięcy, więc negacja wszystkich odpada.
PROJEKT:
dowód: [niepelnosprawni__2023 art. 4a ust. 1] „Osoby, które nie ukończyły 16 roku życia zaliczane są do osób niepełnosprawnych, jeżeli mają naruszoną sprawność fizyczną lub psychiczną o przewidywanym okresie trwania powyżej 12 miesięcy”
pewność: 3
---
ID: CEM-ORZ2-001
TEMAT: ORZ-01
TYP: SBA
KLUCZ: d
ZASADA: Zaświadczenie lekarskie może zaczynać się po dniu badania najpóźniej 4. dnia po nim — przy dniach wolnych lub w trakcie orzeczonej niezdolności.
WYJAŚNIENIE:
Co do zasady zaświadczenie wystawia się od dnia badania lub od dnia następnego. Wyjątek z § 7 ust. 2 rozporządzenia o trybie orzekania o czasowej niezdolności do pracy dopuszcza początek okresu **nie później niż 4. dnia po dniu badania**.

Wyjątek działa w dwóch sytuacjach: gdy bezpośrednio po dniu badania przypadają **dni wolne od pracy** albo gdy badanie odbywa się w okresie **wcześniej orzeczonej niezdolności** do pracy (kontynuacja zwolnienia).
PIVOT: c | 3. dzień — limit zaniżony o jeden dzień
DLACZEGO-NIE:
a: Badanie w okresie wcześniej orzeczonej niezdolności to jedna z dwóch przesłanek, więc słowo „tylko” jest błędne.
b: Przesłanką są dni wolne od pracy po dniu badania, nie wyłącznie niedziela, i obok niej istnieje druga przesłanka.
c: Granica przypada nie później niż 4. dnia po dniu badania, a nie 3. dnia.
e: Limit wynosi 4 dni, a dni wolne nie są jedyną przesłanką — wystarcza też badanie w trakcie orzeczonej niezdolności.
PUŁAPKA: Mylenie dwóch liczb z § 7: zaświadczenie może zaczynać się do 4. dnia po badaniu, a wstecz obejmować najwyżej 3 dni przed badaniem.
PROJEKT:
dowód: [zla_rozp__2015 § 7 ust. 2] „Zaświadczenie lekarskie może być wystawione na okres rozpoczynający się po dniu badania, nie później jednak niż 4. dnia po dniu badania, jeżeli”
dowód: [zla_rozp__2015 § 7 ust. 2] „bezpośrednio po dniu badania przypadają dni wolne od pracy; 2) badanie jest przeprowadzane w okresie wcześniej orzeczonej czasowej niezdolności do pracy”
dowód: [zla_rozp__2015 § 7 ust. 3] „Okres orzeczonej czasowej niezdolności do pracy może obejmować okres nie dłuższy niż 3 dni poprzedzające dzień, w którym przeprowadzono badanie”
pewność: 3
---
ID: CEM-ORZ2-002
TEMAT: ORZ-03
TYP: SBA
KLUCZ: d
ZASADA: Członków zarządu ZUS (2–4 osoby) powołuje i odwołuje Rada Nadzorcza ZUS na wniosek Prezesa ZUS.
WYJAŚNIENIE:
Zarząd ZUS tworzą Prezes oraz **2–4 członków**. Art. 74 ust. 1 ustawy o systemie ubezpieczeń społecznych powierza ich powoływanie i odwoływanie **Radzie Nadzorczej na wniosek Prezesa Zakładu**.

Podział ról zapewnia równowagę: Prezes dobiera współpracowników, a organ nadzorczy formalnie ich powołuje i może odwołać. Samego Prezesa ZUS powołuje Prezes Rady Ministrów.
PIVOT: a | Rada Nadzorcza powołuje, ale tylko na wniosek Prezesa ZUS
DLACZEGO-NIE:
a: Rada Nadzorcza powołuje członków zarządu, ale nie samodzielnie — wymagany jest wniosek Prezesa ZUS.
b: Prezes ZUS jedynie składa wniosek; powołuje i odwołuje Rada Nadzorcza.
c: Minister właściwy do spraw zabezpieczenia społecznego nie składa wniosku o powołanie członków zarządu, a Prezes ZUS ich nie powołuje.
e: Role są odwrócone: wniosek składa Prezes ZUS, a powołuje Rada Nadzorcza.
PROJEKT:
dowód: [sus__2023 art. 74 ust. 1] „Zarząd Zakładu składa się z Prezesa Zakładu oraz z 2–4 osób, powoływanych i odwoływanych przez Radę Nadzorczą Zakładu, na wniosek Prezesa Zakładu”
pewność: 3
---

```

[attachment: orz3.txt]

## Assistant

**Claude created `mra5.txt`**

```
ID: CEM-MRA2-002
TEMAT: MRA-03
TYP: SBA
KLUCZ: c
ZASADA: Stan przedomdleniowy daje zawroty głowy, nudności, poty i mroczki przed oczami; szczękościsk do tych objawów nie należy.
WYJAŚNIENIE:
Pytanie szuka objawu spoza obrazu **stanu przedomdleniowego**. Szczękościsk (trismus) to przykurcz mięśni żucia, typowy dla tężca, napadu drgawkowego lub stanu zapalnego okolicy zatrzonowcowej, a nie dla przejściowego niedokrwienia mózgu.

Przedomdlenie wynika z nagłego spadku perfuzji mózgowej (zwykle odruch wazowagalny): pobudzenie autonomiczne daje nudności i pocenie się, a niedokrwienie mózgu i siatkówki daje zawroty głowy i mroczki przed oczami.
PIVOT: b | nudności to objaw autonomiczny prodromu wazowagalnego, nie objaw neurologiczny
DLACZEGO-NIE:
a: Trafne: zawroty głowy są najczęstszym objawem prodromalnym wynikającym ze spadku przepływu mózgowego.
b: Trafne: nudności należą do objawów pobudzenia nerwu błędnego poprzedzającego omdlenie.
d: Trafne: pocenie się to typowy objaw autonomiczny w fazie przedomdleniowej.
e: Trafne: mroczki przed oczami wynikają z niedokrwienia siatkówki i kory wzrokowej tuż przed utratą przytomności.
PUŁAPKA: Szczękościsk kojarzy się z gabinetem stomatologicznym, ale jest objawem tężca, drgawek lub zakażenia, a nie prodromu omdlenia.
PROJEKT:
dowód: [kpp_rozp__2023 zał. 1 pkt 5] „Pozycja boczna bezpieczna. Omdlenie. Ocena stanu przytomności. Zasady postępowania w przypadku nagłego zatrzymania podstawowych funkcji życiowych.”
dowód-www: [https://cms.nowaera.pl/data/download/63/df/58eef40b69527ebdff8dc21a6cfe761e63df79abc89942fc194309dd61712c44.pdf/Wytyczne%20resuscytacji%202021%20(1).pdf] „Objawy omdlenia to: zawroty głowy, nudności, pocenie, mroczki przed oczami oraz uczucie utraty przytomności.”
pewność: 3
---
ID: CEM-MRA2-003
TEMAT: MRA-01
TYP: SBA
KLUCZ: c
ZASADA: Osobę z obniżonym poziomem reakcji z przyczyny chorobowej lub urazu niefizycznego, bez wskazań do RKO, układa się w pozycji bocznej ustalonej.
WYJAŚNIENIE:
Poszkodowany nie wymaga oddechów ratowniczych ani uciśnięć klatki piersiowej, ale ma obniżony poziom świadomości z przyczyny innej niż uraz fizyczny. Wytyczne ERC dla takiej osoby zalecają **pozycję boczną ustaloną**.

Ułożenie na boku utrzymuje drożność dróg oddechowych i pozwala na swobodny wypływ treści z jamy ustnej, co zmniejsza ryzyko zachłyśnięcia. Wytyczne nie przypisują tej pozycji konkretnej strony ciała. Wyłączenie urazu fizycznego wynika z ryzyka uszkodzenia kręgosłupa przy obracaniu poszkodowanego.
PIVOT: b | wytyczne nie wskazują strony ciała; lewy bok jest zarezerwowany dla ciężarnej
DLACZEGO-NIE:
a: Pozycja zastana dotyczy głównie urazu z podejrzeniem uszkodzenia kręgosłupa, a tu uraz fizyczny wyłączono.
b: Wytyczne nie wymagają ułożenia na lewym boku; lewostronne ułożenie ma znaczenie u ciężarnej.
d: Bierne uniesienie kończyn dolnych stosuje się we wstrząsie, nie do ochrony dróg oddechowych nieprzytomnego.
e: Pozycja Trendelenburga nie chroni dróg oddechowych i nie jest zalecana w pierwszej pomocy.
PROJEKT:
dowód: [kpp_rozp__2023 zał. 1 pkt 13] „ułożenia poszkodowanych w pozycjach: bocznej ustalonej (i modyfikacje), resuscytacyjnej, przeciwwstrząsowej, półsiedzącej”
dowód-www: [https://certifico.com/component/attachments/download/45824] „For adults and children with a decreased level of responsiveness due to medical illness or non-physical trauma”
dowód-www: [https://cms.nowaera.pl/data/download/63/df/58eef40b69527ebdff8dc21a6cfe761e63df79abc89942fc194309dd61712c44.pdf/Wytyczne%20resuscytacji%202021%20(1).pdf] „wytyczne ERC 2021 nadal zalecają układać w pozycji leżącej na boku.”
pewność: 3
---
ID: CEM-MRA2-004
TEMAT: MRA-02
TYP: SBA
KLUCZ: d
ZASADA: Wentylację ocenia się klinicznie, objętością oddechową, pulsoksymetrią i kapnometrią; USG Doppler służy do oceny przepływu w naczyniach.
WYJAŚNIENIE:
Pytanie szuka metody, która nie ocenia wentylacji. **USG Doppler** mierzy przepływ krwi w naczyniach i sercu, a nie wymianę gazową ani ruch powietrza w drogach oddechowych.

Skuteczność wentylacji ocenia się wieloma metodami: wzrokowo (unoszenie klatki piersiowej, zabarwienie skóry, zachowanie chorego), pomiarem objętości oddechowej, pulsoksymetrią (utlenowanie) i kapnometrią (eliminacja CO2, potwierdzenie położenia rurki).
PIVOT: a | ocena kliniczna wyglądu i zachowania chorego jest pełnoprawną metodą oceny wentylacji
DLACZEGO-NIE:
a: Trafne: unoszenie klatki piersiowej, kolor skóry i zachowanie chorego są podstawą klinicznej oceny wentylacji.
b: Trafne: objętość oddechowa bezpośrednio określa ilość powietrza dostarczanego przy każdym oddechu.
c: Trafne: pulsoksymetria ocenia utlenowanie krwi tętniczej, czyli skutek wentylacji.
e: Trafne: kapnometria mierzy końcowowydechowe CO2 i jest najczulszym wskaźnikiem skuteczności wentylacji.
PROJEKT:
dowód: [kpp_rozp__2023 zał. 1 wyposażenie zk] „z możliwością oceny unoszenia klatki piersiowej w czasie wdechu, oceny objętości oddechowej, oceny liczby oddechów poprawnych”
wiedza-ogólna: USG Doppler jako metoda oceny przepływu naczyniowego
pewność: 2
---
ID: CEM-MRA2-005
TEMAT: MRA-02
TYP: SBA
KLUCZ: b
ZASADA: W manewrze Sellicka uciska się chrząstkę pierścieniowatą, która jako jedyna tworzy pełny pierścień i zaciska przełyk o trzon kręgu.
WYJAŚNIENIE:
Fałszywe jest twierdzenie o ucisku na **chrząstkę tarczowatą**. Manewr Sellicka polega na ucisku **chrząstki pierścieniowatej**, jedynej chrząstki krtani tworzącej zamknięty pierścień, który dociska przełyk do trzonu kręgu C6 i ma ograniczać zarzucanie treści żołądkowej.

Ucisk stosuje się od utraty przytomności do napełnienia mankietu rurki i potwierdzenia jej położenia; jego siłę porównuje się do nacisku na grzbiet nosa wywołującego dyskomfort. Chrząstka tarczowata ma kształt otwartej tarczy i jej ucisk nie zamyka przełyku.
PIVOT: d | ucisk wywiera się dopiero po utracie przytomności, bo u przytomnego wywołuje wymioty
DLACZEGO-NIE:
a: Trafne: punktem ucisku jest chrząstka pierścieniowata, tworząca pełny pierścień.
c: Trafne: siłę ucisku opisuje się jako równą naciskowi na grzbiet nosa wywołującemu dyskomfort.
d: Trafne: chrząstkę uciska się po utracie przytomności, bo wcześniej ucisk prowokuje odruch wymiotny.
e: Trafne: ucisk utrzymuje się do napełnienia mankietu rurki i potwierdzenia jej położenia.
PUŁAPKA: Chrząstka tarczowata jest lepiej wyczuwalna (jabłko Adama), ale nie tworzy pełnego pierścienia i nie zamyka przełyku.
PROJEKT:
dowód: [kpp_rozp__2023 zał. 1 wyposażenie zj] „ruchomy przekrój kręgosłupa w odcinku szyjnym, wejście do krtani i przełyku, nagłośnia”
wiedza-ogólna: technika manewru Sellicka (punkt ucisku, siła, czas utrzymania)
pewność: 2
---
ID: CEM-MRA2-006
TEMAT: MRA-04
TYP: SBA
KLUCZ: e
ZASADA: Wstrząs ma wysoką śmiertelność: ogólny wskaźnik zgonów chorych, u których się rozwinął, przekracza 20% we wszystkich grupach wiekowych.
WYJAŚNIENIE:
Wstrząs to stan ogólnoustrojowej niewydolności krążenia z niedotlenieniem tkanek. Ogólna śmiertelność chorych, u których się rozwinął, wynosi **powyżej 20%** we wszystkich kategoriach wiekowych.

Wysoka śmiertelność wynika z kaskady: hipoperfuzja → metabolizm beztlenowy i kwasica → niewydolność wielonarządowa. Rokowanie zależy od przyczyny (najgorsze we wstrząsie septycznym i kardiogennym) i od czasu do wdrożenia leczenia przyczynowego.
PIVOT: c | 10–15% to wartość zbyt niska dla wstrząsu jako całej grupy chorych
DLACZEGO-NIE:
a: Poniżej 2% to śmiertelność stanów łagodnych, nie ogólnoustrojowej niewydolności krążenia.
b: Przedział 4–6% wielokrotnie zaniża śmiertelność chorych we wstrząsie.
c: Przedział 10–15% zaniża śmiertelność; we wstrząsie septycznym i kardiogennym sięga ona kilkudziesięciu procent.
d: Przedział 16–18% nadal mieści się poniżej rzeczywistego ogólnego wskaźnika przekraczającego 20%.
PROJEKT:
dowód: [kpp_rozp__2023 zał. 1 pkt 8] „Zagrożenie wstrząsem. Przyczyny i objawy wstrząsu. Udzielanie kwalifikowanej pierwszej pomocy poszkodowanym we wstrząsie.”
wiedza-ogólna: ogólna śmiertelność we wstrząsie powyżej 20% (podręczniki medycyny ratunkowej, np. Tintinalli)
pewność: 1
---
ID: CEM-MRA2-007
TEMAT: MRA-03
TYP: SBA
KLUCZ: a
ZASADA: Hipotensja w anafilaksji opornej na adrenalinę domięśniową jest wskazaniem do dożylnej adrenaliny podanej przez doświadczony zespół.
WYJAŚNIENIE:
Hipotensja w ostrej anafilaksji to objaw zagrożenia życia (problem „C”). Lekiem pierwszego rzutu jest **adrenalina**; gdy spadek ciśnienia utrzymuje się mimo dawek domięśniowych, stosuje się ją dożylnie we wlewie pod monitorowaniem.

Adrenalina przez receptory α1 obkurcza naczynia i podnosi ciśnienie, przez β1 zwiększa kurczliwość serca, a przez β2 rozkurcza oskrzela i hamuje uwalnianie mediatorów z komórek tucznych. Żaden inny lek z listy nie działa na wszystkie te elementy jednocześnie.
PIVOT: d | hydrokortyzon działa po kilku godzinach i nie podnosi ciśnienia w ostrej fazie
DLACZEGO-NIE:
b: Dobutamina działa głównie inotropowo przez β1 i może nasilić rozszerzenie naczyń, więc nie koryguje hipotensji anafilaktycznej.
c: Chlorek wapnia stosuje się w hiperkaliemii i zatruciu blokerami kanału wapniowego, nie w anafilaksji.
d: Hydrokortyzon zaczyna działać po kilku godzinach i nie podnosi ciśnienia w ostrej fazie reakcji.
e: Propranolol blokuje receptory β i może nasilić anafilaksję oraz osłabić działanie adrenaliny.
PUŁAPKA: Kortykosteroid kojarzy się z leczeniem alergii, ale w ostrej hipotensji nie działa wystarczająco szybko.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 18] „Podawanie produktów leczniczych drogą dożylną, domięśniową, podskórną, doustną, podjęzykową, wziewną, dotchawiczą”
wiedza-ogólna: dożylna adrenalina w hipotensji anafilaktycznej opornej na leczenie domięśniowe (ERC 2021, Special circumstances)
pewność: 2
---
ID: CEM-MRA2-008
TEMAT: MRA-03
TYP: SBA
KLUCZ: c
ZASADA: Ustąpienie bólu w klatce piersiowej po nitroglicerynie nie jest wiarygodnym testem diagnostycznym choroby wieńcowej.
WYJAŚNIENIE:
Fałszywe jest twierdzenie, że ustąpienie bólu po **nitroglicerynie** jest dobrym testem diagnostycznym. Nitrogliceryna rozkurcza mięśniówkę gładką także przełyku i dróg żółciowych, więc łagodzi też ból pozasercowy, a ból w ostrym zespole wieńcowym bywa na nią oporny.

Dlatego odpowiedź na nitroglicerynę nie odróżnia przyczyn sercowych od pozasercowych. Prawidłowe EKG przy pierwszym kontakcie nie wyklucza niestabilnej dławicy, a u osób starszych i chorych na cukrzycę ból często ma nietypowy przebieg.
PIVOT: a | prawidłowe EKG nie wyklucza niestabilnej dławicy, więc to zdanie jest prawdziwe
DLACZEGO-NIE:
a: Trafne: prawidłowe EKG przy pierwszej wizycie nie wyklucza niestabilnej dławicy piersiowej i wymaga powtarzania badań.
b: Trafne: u części chorych z niestabilną dławicą dominuje duszność, osłabienie lub ból nadbrzusza zamiast bólu w klatce.
d: Trafne: u osób starszych i chorych na cukrzycę ból w klatce piersiowej wywołują głównie częste choroby, w tym choroba wieńcowa.
e: Trafne: u osób starszych i chorych na cukrzycę ból wieńcowy często ma nietypowy obraz z powodu neuropatii.
PUŁAPKA: Kurcz przełyku i kolka żółciowa także ustępują po nitroglicerynie, więc dobra reakcja nie dowodzi niedokrwienia.
PROJEKT:
dowód: [kpp_rozp__2023 zał. 1 pkt 9] „Postępowanie ratownicze w przypadku podejrzenia zawału mięśnia sercowego. Postępowanie ratownicze w przypadku podejrzenia udaru mózgu.”
wiedza-ogólna: brak wartości diagnostycznej odpowiedzi na nitroglicerynę w bólu w klatce piersiowej
pewność: 2
---
ID: CEM-MRA2-009
TEMAT: MRA-03
TYP: T-OCEN
KLUCZ: e
ZASADA: Do naczyniowych przyczyn omdleń należą omdlenia odruchowe (wazowagalne, sytuacyjne, zatokowe, w neuralgii n. IX) i hipotonia z hipowolemii.
WYJAŚNIENIE: Omdlenia dzieli się na sercowe i naczyniowe; do naczyniowych należą wszystkie mechanizmy odruchowe oraz spadek ciśnienia z powodu zmniejszonej objętości krwi krążącej.
STWIERDZENIA:
1 | P | Omdlenie pospolite | Omdlenie wazowagalne to najczęstsze omdlenie odruchowe: rozszerzenie naczyń i bradykardia obniżają przepływ mózgowy.
2 | P | Hipowolemia | Zmniejszona objętość krwi krążącej powoduje hipotonię ortostatyczną i spadek perfuzji mózgu, co zalicza się do przyczyn naczyniowych.
3 | P | Neuralgia nerwu językowo-gardłowego | Napad bólu w neuralgii nerwu IX wyzwala odruch wazowagalny z bradykardią i hipotonią, czyli omdlenie odruchowe.
4 | P | Omdlenie sytuacyjne, np. przy kaszlu | Kaszel, mikcja lub defekacja wyzwalają odruch prowadzący do rozszerzenia naczyń i bradykardii.
5 | P | Nadwrażliwość zatoki tętnicy szyjnej | Ucisk zatoki (ciasny kołnierz, obrót głowy) wywołuje odruchową bradykardię lub rozszerzenie naczyń.
PIVOT: 3 | neuralgia nerwu IX jako wyzwalacz odruchu wazowagalnego, a nie przyczyna neurologiczna
PUŁAPKA: Neuralgia nerwu językowo-gardłowego brzmi jak przyczyna neurologiczna, ale omdlenie wywołuje w niej odruch naczyniowy.
PROJEKT:
dowód: [kpp_rozp__2023 zał. 1 pkt 5] „Pozycja boczna bezpieczna. Omdlenie. Ocena stanu przytomności. Zasady postępowania w przypadku nagłego zatrzymania”
wiedza-ogólna: podział omdleń na sercowe i naczyniowe (odruchowe, ortostatyczne)
spór-klucza: [siła: niska] W klasyfikacji ESC hipowolemia należy do hipotonii ortostatycznej, a nie do omdleń odruchowych; w podziale na sercowe i naczyniowe obie grupy są naczyniowe.
pewność: 2
---
ID: CEM-MRA2-010
TEMAT: MRA-04
TYP: SBA
KLUCZ: a
ZASADA: Najlepszym medium do transportu wybitego zęba jest zrównoważony roztwór soli Hanka, który najdłużej utrzymuje żywotność komórek ozębnej.
WYJAŚNIENIE:
Gdy replantacji nie wykonuje się na SOR, ząb trzeba przewieźć w medium chroniącym komórki więzadła ozębnej. Najlepszym medium jest **zrównoważony roztwór soli Hanka** (np. zestaw EMT Tooth Saver).

Roztwór Hanka ma fizjologiczne pH i osmolalność oraz zawiera glukozę i jony potrzebne komórkom ozębnej, więc utrzymuje ich żywotność przez wiele godzin. Mleko i ślina są tylko rozwiązaniem zastępczym, a czas przechowywania w nich jest krótszy.
PIVOT: c | mleko jest dobrym, ale zastępczym medium, gdy roztwór Hanka jest niedostępny
DLACZEGO-NIE:
b: Zębodół jest najlepszy przy natychmiastowej replantacji na miejscu, ale nie jako medium podczas transportu między ośrodkami.
c: Mleko jest medium zastępczym; krócej niż roztwór Hanka utrzymuje żywotność komórek ozębnej.
d: Sól fizjologiczna nie zawiera składników odżywczych i nadaje się tylko do krótkiego przechowywania.
e: Ślina ma niefizjologiczną osmolalność i florę bakteryjną, więc jest medium ostatniego wyboru.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 27] „Przygotowanie pacjenta do transportu i opieka medyczna podczas transportu.”
dowód-www: [https://cpr.heart.org/en/resuscitation-science/2024-first-aid-guidelines/tables-and-figures/trauma/storage-media-options-for-an-avulsed-tooth] „First choice (highest rate of reimplantation success)”
pewność: 2
---

```

[attachment: mra5.txt]

## Assistant

_[Claude used Edit]_

[attachment: orz3.txt]

## Assistant

_[Claude used Edit]_

[attachment: orz3.txt]

## Assistant

_[Claude used Edit]_

[attachment: orz3.txt]

## Assistant

Paczka orzecznictwa cz. 1 jest gotowa: 26 pytań, 0 błędów, 46 dowodów potwierdzonych w aktach. Pewność 2 dostały 3 pytania (008, 022, 025), żadne nie ma pewności 1.

- **ORZ1-015:** pisarz zaproponował uaktualnienie treści, bo trzon opisuje papierowe druki ZLA, a od 12.2018 obowiązuje e-ZLA. Zostawiam brzmienie CEM zgodnie z zasadą „bazy CEM w oryginale”. Zmiana pójdzie do wyjaśnienia jako zdanie o stanie obecnym.
- **ORZ1-010:** art. 17 ustawy zasiłkowej zmieniono w kwietniu 2026 i zmieni się znów w styczniu 2027. Klucz zostaje bez zmian, wyjaśnienie opisuje nowy stan.
- **ORZ1-025:** klucz B jest jednoznaczny. Część dystraktorów odwołuje się jednak do dokumentów z rozporządzenia z 1997 r., a nie z obecnego, więc trafia na listę do recenzji.

Gotowe są 2 z 17 paczek pisarzy, czyli 52 pytania. Ślepe rozwiązania kończą już tylko dwie paczki bioetyki.

## Assistant

_[Claude used Edit]_

## Assistant

_[Claude used Edit]_

[attachment: orz3.txt]

## Assistant

**Claude created `bio3.txt`**

```
ID: CEM-BIO1-057
TEMAT: BIP-04
TYP: T-OCEN
KLUCZ: c
ZASADA: Odstąpienie od leczenia (art. 38 uzlek): wczesne uprzedzenie, wskazanie innego świadczeniodawcy, zgoda przełożonego w stosunku pracy, wpis w dokumentacji.
WYJAŚNIENIE: Odstąpienie od leczenia jest wykluczone, gdy zachodzi przypadek z **art. 30** uzlek, czyli zwłoka groziłaby utratą życia, ciężkim uszkodzeniem ciała lub ciężkim rozstrojem zdrowia.
STWIERDZENIA:
1 | P | Wczesne uprzedzenie pacjenta lub przedstawiciela | Art. 38 ust. 2 uzlek nakazuje dostatecznie wcześnie uprzedzić pacjenta, jego przedstawiciela ustawowego bądź opiekuna faktycznego.
2 | P | Wskazanie realnej możliwości leczenia gdzie indziej | Ten sam przepis nakazuje wskazać realne możliwości uzyskania świadczenia u innego lekarza lub w podmiocie leczniczym.
3 | F | Konsultacja zamiaru z innym lekarzem | Art. 38 nie przewiduje konsultacji; obowiązek konsultacji z drugim lekarzem należy do świadczeń bez zgody pacjenta (art. 33–35). | Lekarz odstępuje od leczenia bez obowiązku konsultowania tej decyzji z innym lekarzem.
4 | P | Zgoda przełożonego w stosunku pracy lub służbie | Art. 38 ust. 3: lekarz zatrudniony w ramach stosunku pracy lub służby odstępuje od leczenia przy poważnych powodach po uzyskaniu zgody przełożonego.
5 | P | Uzasadnienie i wpis w dokumentacji | Art. 38 ust. 4 nakłada obowiązek uzasadnienia i odnotowania odstąpienia od leczenia w dokumentacji medycznej.
PIVOT: 3 | konsultacja z drugim lekarzem należy do art. 33–35, nie do art. 38
PUŁAPKA: Konsultacja z innym lekarzem brzmi rozsądnie i pojawia się w sąsiednich przepisach, ale art. 38 jej nie wymaga.
PROJEKT:
dowód: [uzlek__2023 art. 38 ust. 2] „lekarz ma obowiązek dostatecznie wcześnie uprzedzić o tym pacjenta lub jego przedstawiciela ustawowego bądź opiekuna faktycznego i wskazać realne możliwości uzyskania tego świadczenia u innego lekarza lub w podmiocie leczniczym”
dowód: [uzlek__2023 art. 38 ust. 3] „Jeżeli lekarz wykonuje swój zawód na podstawie stosunku pracy lub w ramach służby, może nie podjąć lub odstąpić od leczenia, jeżeli istnieją poważne ku temu powody, po uzyskaniu zgody swojego przełożonego”
dowód: [uzlek__2023 art. 38 ust. 4] „W przypadku odstąpienia od leczenia lekarz ma obowiązek uzasadnić i odnotować ten fakt w dokumentacji medycznej”
pewność: 3
---
ID: CEM-BIO1-058
TEMAT: BIP-03
TYP: SBA
KLUCZ: c
ZASADA: Pacjent może żądać, by lekarz zasięgnął opinii innego lekarza lub zwołał konsylium; lekarz może odmówić, gdy uzna żądanie za bezzasadne.
WYJAŚNIENIE:
Pytanie dotyczy prawa pacjenta do świadczeń zdrowotnych. **Art. 6 ust. 3** ustawy o prawach pacjenta daje pacjentowi prawo żądania obu czynności: opinii innego lekarza i zwołania konsylium lekarskiego.

Prawo to nie jest bezwarunkowe w skutku: lekarz może odmówić, jeżeli uzna żądanie za bezzasadne, a żądanie i odmowę odnotowuje się w dokumentacji medycznej. Analogiczne prawo dotyczy opinii innej pielęgniarki lub położnej. Po stronie lekarza odpowiada temu art. 37 uzlek.
PIVOT: d | zakres żądania: opinia innego lekarza i konsylium
DLACZEGO-NIE:
a: Ustawa o prawach pacjenta wprost przyznaje pacjentowi prawo żądania opinii innego lekarza lub zwołania konsylium.
b: Prawo dotyczy zarówno lekarza, jak i pielęgniarki lub położnej, a nie wyłącznie personelu pielęgniarskiego.
d: Żądanie może dotyczyć również zwołania konsylium lekarskiego, nie wyłącznie opinii innego lekarza.
e: Pacjent kieruje żądanie bezpośrednio do lekarza; ustawa nie wymaga wcześniejszego zgłoszenia sprawy Rzecznikowi Praw Pacjenta.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 6 ust. 3] „Pacjent ma prawo żądać, aby udzielający mu świadczeń zdrowotnych: 1) lekarz zasięgnął opinii innego lekarza lub zwołał konsylium lekarskie”
dowód: [prawa_pacjenta__2023 art. 6 ust. 4] „Lekarz może odmówić zwołania konsylium lekarskiego lub zasięgnięcia opinii innego lekarza, jeżeli uzna, że żądanie”
pewność: 3
uwaga: Pułapka pominięta — dystraktory nie zawierają typowego błędu wartego osobnej przestrogi.
---
ID: CEM-BIO1-059
TEMAT: BIP-03
TYP: T-OCEN
KLUCZ: d
ZASADA: Osoba bliska: małżonek, krewny do 2. stopnia, powinowaty do 2. stopnia w linii prostej, przedstawiciel ustawowy, partner, osoba wskazana.
WYJAŚNIENIE: Definicja z **art. 3 ust. 1 pkt 2** ustawy o prawach pacjenta jest zamknięta; uzlek odsyła do niej przy informowaniu o stanie zdrowia pacjenta.
STWIERDZENIA:
1 | P | Małżonek | Małżonek otwiera ustawowy katalog osób bliskich.
2 | P | Osoba pozostająca we wspólnym pożyciu | Partner we wspólnym pożyciu jest osobą bliską bez względu na formalny związek.
3 | F | Każdy krewny i powinowaty do 3. stopnia | Ustawa obejmuje krewnych do drugiego stopnia i powinowatych do drugiego stopnia w linii prostej, nie każdego krewnego lub powinowatego do trzeciego stopnia. | Osobą bliską jest krewny do drugiego stopnia lub powinowaty do drugiego stopnia w linii prostej.
4 | P | Przedstawiciel ustawowy | Przedstawiciel ustawowy pacjenta jest wymieniony w definicji osoby bliskiej.
5 | F | Wyłącznie osoba wskazana | Osoba wskazana przez pacjenta to tylko jedna z kategorii; definicja obejmuje też małżonka, krewnych, powinowatych, przedstawiciela i partnera. | Osoba wskazana przez pacjenta jest jedną z kilku ustawowych kategorii osób bliskich.
PIVOT: 3 | granica stopnia pokrewieństwa i powinowactwa: drugi stopień
PUŁAPKA: Trzeci stopień i linia boczna powinowactwa (np. szwagier) wykraczają poza definicję osoby bliskiej.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 3 ust. 1 pkt 2] „osoba bliska – małżonka, krewnego do drugiego stopnia lub powinowatego do drugiego stopnia w linii prostej, przedstawiciela ustawowego, osobę pozostającą we wspólnym pożyciu lub osobę wskazaną przez pacjenta”
pewność: 3
---
ID: CEM-BIO1-060
TEMAT: BIP-04
TYP: SBA
KLUCZ: d
ZASADA: Sąd lekarski orzeka wyłącznie kary korporacyjne z art. 83 ustawy o izbach lekarskich; kary pozbawienia wolności nie orzeka.
WYJAŚNIENIE:
Pozbawienie wolności jest karą kryminalną, którą orzeka wyłącznie sąd powszechny na podstawie kodeksu karnego. Sąd lekarski orzeka w postępowaniu w przedmiocie odpowiedzialności zawodowej i ma do dyspozycji tylko zamknięty katalog z **art. 83 ust. 1** ustawy o izbach lekarskich.

Katalog obejmuje: upomnienie, naganę, karę pieniężną, zakaz pełnienia funkcji kierowniczych (1–5 lat), ograniczenie zakresu czynności (6 miesięcy – 2 lata), zawieszenie prawa wykonywania zawodu (1–5 lat) i pozbawienie prawa wykonywania zawodu.
PIVOT: c | najsurowsza kara korporacyjna: pozbawienie PWZ
DLACZEGO-NIE:
a: Trafne: upomnienie jest najłagodniejszą karą z katalogu sądu lekarskiego.
b: Trafne: nagana należy do kar, które sąd lekarski może orzec.
c: Trafne: pozbawienie prawa wykonywania zawodu to najsurowsza kara w katalogu sądu lekarskiego.
e: Trafne: kara pieniężna mieści się w katalogu kar orzekanych przez sąd lekarski.
PUŁAPKA: Pozbawienie prawa wykonywania zawodu brzmi jak kara sądu karnego, a jest najsurowszą karą korporacyjną.
PROJEKT:
dowód: [izby_lekarskie__aktualny art. 83 ust. 1] „Sąd lekarski może orzekać następujące kary: 1) upomnienie; 2) nagana; 3) kara pieniężna;”
dowód: [izby_lekarskie__aktualny art. 83 ust. 1 pkt 6] „zawieszenie prawa wykonywania zawodu na okres od roku do pięciu lat”
dowód: [izby_lekarskie__aktualny art. 83 ust. 1 pkt 7] „pozbawienie prawa wykonywania zawodu, o którym mowa w art. 5”
pewność: 3
---
ID: CEM-BIO1-061
TEMAT: BIP-01
TYP: SBA
KLUCZ: b
ZASADA: Deklaracja Helsińska WMA (1964) określa etyczne zasady badań medycznych z udziałem ludzi.
WYJAŚNIENIE:
**Deklaracja Helsińska** przyjęta przez Światowe Stowarzyszenie Lekarzy w Helsinkach w 1964 r. jest podstawowym międzynarodowym dokumentem etyki badań medycznych z udziałem ludzi: świadoma zgoda, ocena ryzyka i korzyści, niezależna komisja etyczna.

Pozostałe tematy mają osobne dokumenty WMA: bazy danych i biobanki (Deklaracja z Tajpej), tortury (Deklaracja Tokijska), stwierdzanie śmierci (Deklaracja z Sydney), strajk głodowy (Deklaracja z Malty).

W październiku 2024 r. WMA ponownie znowelizowała Deklarację Helsińską i zmieniła jej tytuł na zasady badań z udziałem ludzkich uczestników.
PIVOT: a | badania z udziałem ludzi a bazy danych i biobanki
DLACZEGO-NIE:
a: Bazy danych dotyczących zdrowia i biobanki reguluje Deklaracja WMA z Tajpej, nie Deklaracja Helsińska.
c: Udział lekarzy w torturach i poniżającym traktowaniu więźniów dotyczy Deklaracja Tokijska WMA.
d: Stwierdzanie śmierci wiąże się z Deklaracją z Sydney WMA, nie z Deklaracją Helsińską.
e: Postępowanie wobec strajkujących głodowo reguluje Deklaracja WMA z Malty.
PUŁAPKA: Deklaracja z Tajpej o biobankach uzupełnia Deklarację Helsińską i bywa z nią mylona.
PROJEKT:
dowód-www: [https://www.wma.net/policies-post/wma-declaration-of-helsinki/] „WMA Declaration of Helsinki – Ethical Principles for Medical Research Involving Human Participants”
dowód-www: [https://www.wma.net/policies-post/wma-declaration-of-helsinki/] „Adopted by the 18th WMA General Assembly, Helsinki, Finland, June 1964”
pewność: 3
aktualność: 75. Zgromadzenie Ogólne WMA (Helsinki, październik 2024) znowelizowało Deklarację; tytuł mówi o „Human Participants” zamiast „Human Subjects”; zakres przedmiotowy bez zmian.
---
ID: CEM-BIO1-062
TEMAT: BIP-02
TYP: SBA
KLUCZ: d
ZASADA: Zakaz udziału lekarza w pozbawianiu życia, torturach i poniżającym traktowaniu to norma Kodeksu Etyki Lekarskiej (art. 74 KEL).
WYJAŚNIENIE:
Cytowane zdanie to dosłowne brzmienie **art. 74 Kodeksu Etyki Lekarskiej** w wersji obowiązującej do końca 2024 r. Zakaz wywodzi się z Deklaracji Tokijskiej WMA.

Ustawa o zawodach lekarza i lekarza dentysty, ustawa o prawach pacjenta i kodeks karny nie zawierają takiego sformułowania; tortury penalizuje kodeks karny, ale innymi słowami i bez odniesienia do lekarzy.

Od 1 stycznia 2025 r. obowiązuje znowelizowany Kodeks Etyki Lekarskiej, w którym zakaz udziału w torturach i innym okrutnym lub poniżającym traktowaniu zawiera art. 80.
PIVOT: a | źródło normy: kodeks deontologiczny, nie ustawa
DLACZEGO-NIE:
a: Ustawa o zawodach lekarza i lekarza dentysty nie zawiera tego zdania; to norma deontologiczna Kodeksu Etyki Lekarskiej.
b: Ustawa o prawach pacjenta reguluje prawa pacjenta, a nie zakaz udziału lekarza w torturach.
c: Zdanie wynika z Kodeksu Etyki Lekarskiej, więc twierdzenie o braku podstawy w KEL jest błędne.
e: Kodeks karny nie zawiera tego sformułowania; cytat pochodzi z Kodeksu Etyki Lekarskiej.
PROJEKT:
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „Lekarz nie może uczestniczyć w akcie pozbawiania życia, asystować w torturowaniu lub innym poniżającym traktowaniu człowieka.”
dowód-www: [https://nil.org.pl/uploaded_images/1716532642_kel.pdf] „Lekarzowi nie wolno brać udziału w zadawaniu tortur albo wykonywaniu innych okrutnych”
pewność: 3
aktualność: KEL znowelizowany uchwałą NZL (2024), obowiązuje od 1.01.2025; odpowiednikiem dawnego art. 74 jest art. 80 (inne brzmienie, ta sama treść normy).
---
ID: CEM-BIO1-063
TEMAT: BIP-03
TYP: SBA
KLUCZ: c
ZASADA: Pacjent poniżej 16 lat dostaje informację w zakresie i formie potrzebnej do leczenia, a lekarz wysłuchuje jego zdania; pełną informację dostaje przedstawiciel.
WYJAŚNIENIE:
Pacjentka ma **14 lat**, czyli nie ukończyła 16 lat. Pełną informację o stanie zdrowia i zabiegu lekarz przekazuje przedstawicielowi ustawowemu, a małoletniej udziela informacji **w zakresie i formie potrzebnej** do prawidłowego przebiegu leczenia i wysłuchuje jej zdania.

Obowiązek informowania dziecka wynika z ustawy (art. 31 ust. 7 uzlek, art. 9 ust. 7 ustawy o prawach pacjenta) i nie zależy od prośby małoletniej. Granica 16 lat zmienia zakres: od 16. roku życia pacjent ma prawo do pełnej informacji, a jego zgoda jest wymagana obok zgody przedstawiciela.
PIVOT: b | informowanie dziecka z mocy ustawy, bez warunku jego prośby
DLACZEGO-NIE:
a: Małoletnia poniżej 16 lat również ma prawo do informacji, choć w zakresie i formie potrzebnej do leczenia.
b: Obowiązek informowania dziecka nie zależy od jego wyraźnej prośby; przysługuje z mocy ustawy.
d: Usunięcie kamienia to świadczenie zdrowotne wymagające zgody przedstawiciela, więc obowiązek informacyjny nie odpada.
e: Zgodę za 14-latkę wyraża przedstawiciel ustawowy, a nie wyłącznie ona sama; informację dostają oboje.
PROJEKT:
dowód: [uzlek__2023 art. 31 ust. 7] „Pacjentowi, który nie ukończył 16 lat, lekarz udziela informacji w zakresie i formie potrzebnej do prawidłowego przebiegu procesu diagnostycznego lub terapeutycznego i wysłuchuje jego zdania”
dowód: [prawa_pacjenta__2023 art. 9 ust. 7] „Pacjent małoletni, który nie ukończył 16 lat, ma prawo do uzyskania od osoby wykonującej zawód medyczny informacji”
pewność: 3
treść: opcja c zawiera literówkę „małoletnią, w ale w zakresie”; opcja e „wyłączenie” zamiast „wyłącznie” | propozycja: c: „lekarz dentysta informuje oprócz przedstawiciela ustawowego również małoletnią, ale w zakresie i w formie potrzebnej do prawidłowego przebiegu procesu diagnostycznego lub terapeutycznego, i wysłuchuje jej zdania”; e: „lekarz dentysta informuje wyłącznie małoletnią, ponieważ ze względu na niewielką skalę zabiegu wystarczająca jest jej zgoda”
uwaga: Pułapka pominięta — PIVOT pokrywa główny błąd.
---
ID: CEM-BIO1-064
TEMAT: BIP-04
TYP: SBA
KLUCZ: b
ZASADA: Obowiązkowe OC zawiera podmiot wykonujący działalność leczniczą, w tym lekarz w indywidualnej praktyce; pracownika chroni OC pracodawcy.
WYJAŚNIENIE:
Obowiązek zawarcia umowy ubezpieczenia OC ciąży na **podmiocie wykonującym działalność leczniczą**. Lekarz dentysta w indywidualnej praktyce lekarskiej sam jest takim podmiotem, więc art. 18 ust. 1 pkt 5 ustawy o działalności leczniczej wymaga od niego własnej polisy OC.

Lekarz zatrudniony na umowę o pracę, niezależnie od jej rodzaju (na czas nieokreślony, określony, na okres próbny, na zastępstwo), udziela świadczeń w imieniu pracodawcy; szkody pacjentów pokrywa obowiązkowe OC podmiotu leczniczego.
PIVOT: a | forma wykonywania zawodu: działalność lecznicza a stosunek pracy
DLACZEGO-NIE:
a: Umowa na zastępstwo to nadal stosunek pracy; obowiązkowe OC zawiera pracodawca, nie zatrudniony lekarz.
c: Pracownik na czas nieokreślony działa w imieniu pracodawcy, którego obejmuje obowiązkowe OC podmiotu leczniczego.
d: Umowa na czas określony nie tworzy indywidualnego obowiązku OC; ubezpiecza się podmiot wykonujący działalność leczniczą.
e: Okres próbny to stosunek pracy, więc obowiązek OC spoczywa na pracodawcy.
PUŁAPKA: Rodzaj umowy o pracę nie ma znaczenia; liczy się to, czy lekarz sam wykonuje działalność leczniczą.
PROJEKT:
dowód: [dzialalnosc_lecznicza__2023 art. 18 ust. 1] „Lekarz wykonujący działalność leczniczą jako indywidualną praktykę lekarską jest obowiązany spełniać następujące warunki”
dowód: [dzialalnosc_lecznicza__2023 art. 18 ust. 1 pkt 5] „zawrzeć umowę ubezpieczenia odpowiedzialności cywilnej w zakresie określonym w art. 25 ust. 1 pkt 1”
pewność: 3
---
ID: CEM-BIO1-065
TEMAT: BIP-03
TYP: SBA
KLUCZ: d
ZASADA: Prawo do leczenia bólu jest odrębnym prawem pacjenta (art. 20a ustawy o prawach pacjenta), niezależnym od stanu terminalnego.
WYJAŚNIENIE:
**Art. 20a** ustawy o prawach pacjenta wprost stanowi, że pacjent ma prawo do leczenia bólu. Prawo jest samodzielne, nie pośrednie, i nie ogranicza się do stanów terminalnych.

Po stronie podmiotu leczniczego tworzy trzy obowiązki: określenie stopnia natężenia bólu, leczenie bólu i monitorowanie skuteczności tego leczenia. Przepis dotyczy każdego pacjenta, także w gabinecie stomatologicznym.
PIVOT: a | prawo wyrażone wprost w odrębnym przepisie
DLACZEGO-NIE:
a: Prawo do leczenia bólu jest wyrażone wprost w art. 20a, a nie jedynie pośrednio przez prawo do świadczeń.
b: Prawo do leczenia bólu nie ogranicza się do stanów terminalnych i ma własną podstawę w art. 20a.
c: Ustawodawca wypowiada się wprost w ustawie o prawach pacjenta i Rzeczniku Praw Pacjenta.
e: Prawo do leczenia bólu zawiera ustawa o prawach pacjenta, nie ustawa o zawodach lekarza i lekarza dentysty.
PUŁAPKA: Prawo do umierania w spokoju i godności (art. 20) sąsiaduje z art. 20a, ale leczenie bólu przysługuje każdemu pacjentowi.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 20a] „Pacjent ma prawo do leczenia bólu. 2. Podmiot udzielający świadczeń zdrowotnych jest obowiązany podejmować działania polegające na określeniu stopnia natężenia bólu”
pewność: 3
---
ID: CEM-BIO1-066
TEMAT: BIP-03
TYP: SBA
KLUCZ: a
ZASADA: Badanie osoby ubezwłasnowolnionej całkowicie: zgoda przedstawiciela ustawowego, a gdy pacjent ma rozeznanie, dodatkowo jego zgoda.
WYJAŚNIENIE:
Za osobę **ubezwłasnowolnioną całkowicie** zgodę na badanie wyraża przedstawiciel ustawowy. Jeżeli pacjent jest w stanie **z rozeznaniem** wypowiedzieć opinię w sprawie badania, konieczna jest ponadto jego zgoda (art. 32 ust. 4 uzlek).

Ubezwłasnowolnienie odbiera zdolność do czynności prawnych, ale nie odbiera głosu w sprawach własnego ciała. Zgoda pacjenta jest więc warunkowa: zależy od jego faktycznego rozeznania, a nie od życzenia opiekuna.
PIVOT: d | zgoda podwójna: przedstawiciel plus pacjent z rozeznaniem
DLACZEGO-NIE:
b: Zgoda samego pacjenta jest potrzebna tylko wtedy, gdy potrafi z rozeznaniem wypowiedzieć opinię, a nie zawsze.
c: O konieczności zgody pacjenta decyduje jego rozeznanie, nie oczekiwanie opiekuna prawnego.
d: Zgoda opiekuna nie wystarcza wyłącznie, gdy pacjent z rozeznaniem może wypowiedzieć opinię o badaniu.
e: Opiekun faktyczny może zgodzić się na badanie osoby niezdolnej do zgody, ale za ubezwłasnowolnionego całkowicie zgodę wyraża przedstawiciel ustawowy.
PROJEKT:
dowód: [uzlek__2023 art. 32 ust. 4] „W przypadku osoby całkowicie ubezwłasnowolnionej zgodę wyraża przedstawiciel ustawowy tej osoby. Jeżeli osoba taka jest w stanie z rozeznaniem wypowiedzieć opinię w sprawie badania, konieczne jest ponadto uzyskanie zgody tej osoby”
pewność: 3
uwaga: Pułapka pominięta — PIVOT obejmuje główny błąd.
---
ID: CEM-BIO1-067
TEMAT: BIP-02
TYP: SBA
KLUCZ: e
ZASADA: Klauzula sumienia (art. 39 uzlek) przysługuje każdemu lekarzowi, także lekarzowi dentyście, z wyjątkiem przypadków z art. 30.
WYJAŚNIENIE:
**Art. 39** uzlek pozwala lekarzowi powstrzymać się od świadczeń niezgodnych z jego sumieniem. Zgodnie z **art. 3 ust. 1** uzlek pojęcie lekarza bez bliższego określenia obejmuje również lekarza dentystę, więc klauzula sumienia przysługuje także dentystom.

Granice są ustawowe: klauzula nie działa w stanie nagłym z art. 30 (zwłoka grozi utratą życia lub ciężkim uszczerbkiem). Lekarz odnotowuje odmowę w dokumentacji, a w stosunku pracy lub służbie uprzednio powiadamia pisemnie przełożonego.
PIVOT: b | zakres pojęcia „lekarz” w uzlek obejmuje lekarza dentystę
DLACZEGO-NIE:
a: Przepisy wspominają o dentystach pośrednio: art. 3 ust. 1 uzlek rozciąga pojęcie lekarza na lekarza dentystę.
b: Klauzula sumienia z art. 39 uzlek nie dotyczy tylko lekarzy medycyny; obejmuje też lekarzy dentystów.
c: Klauzula przysługuje pielęgniarkom na podstawie innej ustawy, ale lekarzom dentystom także, na podstawie uzlek.
d: Lekarzom dentystom przysługuje klauzula sumienia na podstawie uzlek, więc nie jest ona zastrzeżona dla lekarzy i ratowników.
PROJEKT:
dowód: [uzlek__2023 art. 3 ust. 1] „Ilekroć w przepisach ustawy jest mowa o lekarzu bez bliższego określenia, rozumie się przez to również lekarza dentystę”
dowód: [uzlek__2023 art. 39] „Lekarz może powstrzymać się od wykonania świadczeń zdrowotnych niezgodnych z jego sumieniem, z zastrzeżeniem art. 30”
pewność: 3
uwaga: Pułapka pominięta — dystraktory są jednorodne.
---
ID: CEM-BIO1-068
TEMAT: BIP-05
TYP: T-OCEN
KLUCZ: d
ZASADA: Eksperymentu badawczego nie wolno prowadzić na dziecku poczętym, osobie ubezwłasnowolnionej, żołnierzu i osobie pozbawionej wolności.
WYJAŚNIENIE: Zakazy z **art. 23a ust. 1** uzlek dotyczą eksperymentu badawczego; małoletni i kobiety w ciąży mogą w eksperymentach uczestniczyć pod dodatkowymi warunkami.
STWIERDZENIA:
1 | F | Kobiety w ciąży a eksperyment badawczy | Art. 23a ust. 1 nie wymienia kobiet w ciąży; zakaz obejmuje dziecko poczęte, osobę ubezwłasnowolnioną, żołnierza i osobę pozbawioną wolności. | Kobieta w ciąży nie figuruje w katalogu zakazów eksperymentu badawczego.
2 | F | Kobiety w ciąży a eksperyment leczniczy | Art. 21 ust. 2 dopuszcza udział kobiet ciężarnych w eksperymencie leczniczym, wymagając szczególnie wnikliwej oceny ryzyka dla matki i dziecka poczętego. | Udział kobiety ciężarnej w eksperymencie leczniczym wymaga szczególnie wnikliwej oceny ryzyka.
3 | P | Dziecko poczęte | Art. 23a ust. 1 pkt 1 zabrania eksperymentu badawczego na dziecku poczętym.
4 | F | Małoletni w eksperymencie badawczym | Art. 23a ust. 2 dopuszcza udział małoletniego po łącznym spełnieniu trzech warunków, m.in. braku możliwości przeprowadzenia badania na pełnoletnich. | Małoletni może uczestniczyć w eksperymencie badawczym po łącznym spełnieniu warunków art. 23a ust. 2.
5 | P | Osoba ubezwłasnowolniona | Art. 23a ust. 1 pkt 2 zabrania eksperymentu badawczego na osobie ubezwłasnowolnionej.
PIVOT: 1 | kobieta w ciąży a dziecko poczęte w katalogu zakazów
PUŁAPKA: Zakaz chroni dziecko poczęte, ale nie wymienia kobiety w ciąży; to dwa różne podmioty w przepisie.
PROJEKT:
dowód: [uzlek__2023 art. 23a ust. 1] „Zabrania się przeprowadzania eksperymentu badawczego na: 1) dziecku poczętym; 2) osobie ubezwłasnowolnionej”
dowód: [uzlek__2023 art. 21 ust. 2] „Udział w eksperymencie leczniczym kobiet ciężarnych wymaga szczególnie wnikliwej oceny związanego z tym ryzyka dla matki i dziecka poczętego”
dowód: [uzlek__2023 art. 23a ust. 2] „Udział w eksperymencie badawczym uczestnika będącego osobą małoletnią jest dozwolony po łącznym spełnieniu następujących warunków”
pewność: 3
---
ID: CEM-BIO1-069
TEMAT: BIP-02
TYP: T-OCEN
KLUCZ: b
ZASADA: KEL: lekarz nie wykracza poza swoje umiejętności zawodowe, a gdy zadanie je przewyższa, zwraca się do bardziej kompetentnego kolegi.
WYJAŚNIENIE: **Art. 10 KEL** wiąże granicę działania z umiejętnościami lekarza, a nie z formalną specjalizacją; wyjątek stanowią przypadki nagłe.
STWIERDZENIA:
1 | P | Nieprzekraczanie umiejętności zawodowych | Art. 10 ust. 1 KEL: lekarz nie powinien wykraczać poza swoje umiejętności zawodowe w czynnościach diagnostycznych, zapobiegawczych, leczniczych i orzeczniczych.
2 | F | Granice dziedziny specjalizacji | KEL wiąże granicę z umiejętnościami lekarza, nie z dziedziną specjalizacji; lekarz może działać poza nią w granicach swoich umiejętności. | Granicą działania są umiejętności zawodowe lekarza, nie formalna dziedzina specjalizacji.
3 | P | Zwrócenie się do bardziej kompetentnego kolegi | Art. 10 ust. 2 KEL: gdy zakres czynności przewyższa umiejętności lekarza, powinien on zwrócić się do bardziej kompetentnego kolegi.
4 | F | Każda czynność najpierw pod nadzorem | KEL nie przewiduje takiego obowiązku; lekarz z prawem wykonywania zawodu działa samodzielnie w granicach swoich umiejętności. | Lekarz wykonuje czynności samodzielnie, a pomocy szuka, gdy zadanie przekracza jego umiejętności.
5 | F | Stałe zasięganie opinii starszego kolegi | KEL każe zwrócić się do kolegi, gdy zakres czynności przewyższa umiejętności lekarza, a nie zawsze w miarę możliwości. | Opinii bardziej kompetentnego kolegi zasięga się, gdy zadanie przekracza umiejętności lekarza.
PIVOT: 2 | umiejętności zawodowe a formalna specjalizacja
PUŁAPKA: Specjalizacja i umiejętności to nie to samo; KEL mówi wyłącznie o umiejętnościach.
PROJEKT:
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „Lekarz nie powinien wykraczać poza swoje umiejętności zawodowe”
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „winien się zwrócić do bardziej kompetentnego kolegi”
pewność: 3
uwaga: W KEL obowiązującym od 1.01.2025 art. 10 mówi o „kompetencjach zawodowych” i o zwróceniu się „do innego bardziej kompetentnego lekarza” — treść normy bez zmian, klucz aktualny.
---
ID: CEM-BIO1-070
TEMAT: BIP-03
TYP: SBA
KLUCZ: d
ZASADA: Świadczenie bez zgody jest dopuszczalne, gdy pacjent wymaga niezwłocznej pomocy, nie może wyrazić zgody i brak kontaktu z przedstawicielem.
WYJAŚNIENIE:
Wyjątek od zasady zgody tworzy **art. 33 ust. 1** uzlek: pacjent wymaga **niezwłocznej pomocy lekarskiej**, ze względu na stan zdrowia lub wiek nie może wyrazić zgody, a porozumienie z przedstawicielem ustawowym lub opiekunem faktycznym jest niemożliwe.

Decyzję lekarz w miarę możliwości konsultuje z innym lekarzem i odnotowuje okoliczności w dokumentacji medycznej. Zgody pacjenta nie zastępuje żadna decyzja administracyjna przełożonego, kierownika, konsultanta ani komisji etycznej.
PIVOT: e | źródło uprawnienia: stan pacjenta, nie zgoda instytucji
DLACZEGO-NIE:
a: Zgoda przełożonego nie zastępuje zgody pacjenta; przesłanki działania bez zgody wynikają ze stanu pacjenta.
b: Powiadomienie kierownika placówki nie legalizuje świadczenia udzielonego bez zgody pacjenta.
c: Konsultant wojewódzki nie ma kompetencji do zastępowania zgody pacjenta na świadczenie.
e: Komisja etyczna nie wyraża zgody za pacjenta na świadczenie zdrowotne; zezwolenie zastępcze wydaje sąd opiekuńczy.
PROJEKT:
dowód: [uzlek__2023 art. 33 ust. 1] „Badanie lub udzielenie pacjentowi innego świadczenia zdrowotnego bez jego zgody jest dopuszczalne, jeżeli wymaga on niezwłocznej pomocy lekarskiej, a ze względu na stan zdrowia lub wiek nie może wyrazić zgody”
pewność: 3
uwaga: Pułapka pominięta — dystraktory są jednorodne (zgoda instytucji).

```

[attachment: bio3.txt]

## Assistant

**Claude created `mra4.txt`**

```
ID: CEM-MRA1-091
TEMAT: MRA-01
TYP: SBA
KLUCZ: a
ZASADA: Mózg nie magazynuje tlenu – jego zapas wystarcza na ok. 10 sekund, a nieodwracalne uszkodzenie pojawia się po 4–6 minutach niedotlenienia.
WYJAŚNIENIE:
Mózg zużywa ok. 20% tlenu przy 2% masy ciała i praktycznie nie ma rezerw – **zapas tlenu wystarcza na ok. 10 sekund**. Po tym czasie od ustania przepływu mózgowego dochodzi do utraty przytomności.

Przyczyną jest wysoki metabolizm tlenowy neuronów przy braku magazynów tlenu i glikogenu. Kolejne progi to drgawki i bezdech po kilkudziesięciu sekundach oraz **nieodwracalne uszkodzenie po 4–6 minutach** – stąd nacisk na natychmiastowe uciskanie klatki piersiowej.
PIVOT: c | 4–6 minut to czas do nieodwracalnego uszkodzenia, nie wielkość zapasu tlenu
DLACZEGO-NIE:
b: Po minucie bez przepływu mózgowego zapas tlenu jest dawno wyczerpany, a pacjent jest nieprzytomny od kilkudziesięciu sekund.
c: Przedział 4–6 minut opisuje próg nieodwracalnego uszkodzenia neuronów, a nie czas, na jaki starcza zapas tlenu.
d: 5–10 minut to czas, po którym uszkodzenie mózgu jest już utrwalone, a nie rezerwa tlenowa.
e: 10–20 minut bez krążenia oznacza rozległe, zwykle nieodwracalne uszkodzenie mózgu w normotermii.
PUŁAPKA: Zapas tlenu (sekundy) myli się z czasem do nieodwracalnego uszkodzenia mózgu (4–6 minut).
PROJEKT:
wiedza-ogólna: fizjologia niedotlenienia mózgu – zapas tlenu ok. 10 s, utrata przytomności po ok. 10–15 s, nieodwracalne uszkodzenie po 4–6 min
pewność: 2
---
ID: CEM-MRA1-092
TEMAT: MRA-02
TYP: SBA
KLUCZ: e
ZASADA: Chrapanie oznacza niedrożność przez język, gulgotanie – płyn w drogach oddechowych, świsty – skurcz oskrzeli, stridor – zwężenie krtani.
WYJAŚNIENIE:
Każde z czterech zestawień dźwięku z przyczyną jest poprawne, więc prawidłowa jest opcja obejmująca je wszystkie. Rodzaj dźwięku wskazuje **poziom niedrożności**.

Chrapanie powstaje, gdy nasada języka opada na tylną ścianę gardła. Gulgotanie to przepływ powietrza przez płyn (krew, woda, wymiociny) w gardle. Świsty powstają w zwężonych oskrzelach (astma, skurcz oskrzeli). **Stridor** to dźwięk z zwężonej krtani, np. przy obrzęku lub kurczu krtani.
PIVOT: d | stridor to częściowa niedrożność krtani – zestawienie poprawne, nie jedyne poprawne
DLACZEGO-NIE:
a: Zestawienie chrapania z opadnięciem języka jest poprawne, ale nie jedyne poprawne w tym pytaniu.
b: Gulgotanie przy płynie w drogach oddechowych to poprawne zestawienie, lecz pozostałe także są prawidłowe.
c: Świsty przy astmie są poprawnym zestawieniem, ale równie poprawne są trzy pozostałe pary.
d: Stridor przy częściowej niedrożności krtani jest poprawny, lecz nie wyczerpuje listy prawidłowych zestawień.
PROJEKT:
wiedza-ogólna: dźwięki częściowej niedrożności dróg oddechowych (chrapanie, gulgotanie, świsty, stridor) i ich przyczyny
pewność: 2
---
ID: CEM-MRA1-093
TEMAT: MRA-01
TYP: SBA
KLUCZ: d
ZASADA: Lidokaina w zatrzymaniu krążenia ma miejsce tylko w opornym VF/pVT jako alternatywa amiodaronu, nie w każdym zatrzymaniu akcji serca.
WYJAŚNIENIE:
Błędne jest przypisanie lidokainy do **zatrzymania akcji serca** ogółem. W asystolii i PEA leki antyarytmiczne nie mają zastosowania, a w VF/pVT lekiem pierwszego wyboru po trzeciej defibrylacji jest **amiodaron 300 mg**.

Lidokaina działa na pobudliwość komór, więc ma sens tylko w rytmach komorowych. W wytycznych ERC 2021 lidokaina 100 mg pozostaje alternatywą amiodaronu w opornym VF/pVT. Pozostałe pary wskazanie–lek odpowiadają klasycznym zestawom leków ratunkowych.
PIVOT: a | atropina w objawowej bradykardii to wskazanie trafne mimo nietypowo zapisanej ampułki
DLACZEGO-NIE:
a: Trafne: atropina jest lekiem pierwszego rzutu w objawowej bradykardii, łącznie do 3 mg.
b: Trafne: lidokaina 100 mg (1–1,5 mg/kg) służy do leczenia komorowych zaburzeń rytmu serca.
c: Trafne: werapamil dożylnie przerywa napadowy częstoskurcz nadkomorowy, gdy manewry wagalne i adenozyna zawiodą.
e: Trafne: dopamina lub dobutamina we wlewie wspierają krążenie w objawowej hipotonii.
PUŁAPKA: Ta sama ampułka lidokainy pojawia się dwa razy – błąd tkwi we wskazaniu, nie w dawce.
PROJEKT:
dowód-www: [https://esanum.com/today/posts/erc-guidelines-2021-adult-advanced-life-support] „After the third shock: amiodarone 300 mg or lidocaine 100 mg iv/io.”
wiedza-ogólna: wskazania atropiny, werapamilu, dopaminy/dobutaminy w stanach nagłych
pewność: 2
spór-klucza: [siła: średnia] Lidokaina 100 mg jest dopuszczalna w zatrzymaniu krążenia z VF/pVT, więc zestawienie jest błędne tylko w odniesieniu do zatrzymania akcji serca ogółem; zapis dawki atropiny (2 amp. 10 ml, 1,0 mg/10 ml) jest nietypowy
---
ID: CEM-MRA1-094
TEMAT: MRA-01
TYP: SBA
KLUCZ: e
ZASADA: BLS kupuje czas – przeżycie zatrzymania krążenia zależy od wdrożenia ALS: drożności dróg oddechowych, monitorowania, defibrylacji i leków.
WYJAŚNIENIE:
Pytanie wymienia cztery składowe **zaawansowanych zabiegów resuscytacyjnych (ALS)**: zabezpieczenie dróg oddechowych z wentylacją, monitorowanie i rozpoznanie rytmu, defibrylację z kardiowersją oraz farmakoterapię. Wszystkie razem stanowią ciąg leczenia, więc prawidłowa jest opcja obejmująca każdą z nich.

BLS jedynie podtrzymuje przepływ krwi i natlenienie do czasu leczenia przyczynowego. Przeżycie rośnie, gdy po RKO szybko następuje **defibrylacja** i dalsze postępowanie zaawansowane.
PIVOT: c | defibrylacja jest kluczowa, ale ALS obejmuje też drogi oddechowe, monitorowanie i leki
DLACZEGO-NIE:
a: Zabezpieczenie dróg oddechowych z intubacją jest elementem ALS, ale nie jedynym warunkiem poprawy przeżycia.
b: Monitorowanie i rozpoznanie rytmu to tylko jeden z elementów ALS, bez defibrylacji i leków nie wystarcza.
c: Defibrylacja i kardiowersja to najsilniejszy element ALS, lecz pytanie obejmuje cały zestaw działań zaawansowanych.
d: Leczenie farmakologiczne uzupełnia ALS, ale samo nie zastępuje defibrylacji ani zabezpieczenia dróg oddechowych.
PROJEKT:
dowód-www: [https://www.cprguidelines.eu/assets/guidelines/European-Resuscitation-Council-Guidelines-2021-Ba.pdf] „can be markedly increased if victims receive immediate CPR and a defibrillator is used”
wiedza-ogólna: składowe ALS uzupełniające BLS
pewność: 2
---
ID: CEM-MRA1-095
TEMAT: MRA-03
TYP: SBA
KLUCZ: c
ZASADA: Ciśnienie tętnicze powyżej 200/115 mmHg (ASA IV) wyklucza rutynowe leczenie stomatologiczne i wymaga pilnej konsultacji lekarskiej.
WYJAŚNIENIE:
Ciśnienie **>200/115 mmHg** odpowiada kategorii ASA IV: po ponownym pomiarze po 5 minutach odstępuje się od leczenia rutynowego i kieruje pacjenta na pilną konsultację lekarską.

Stres i ból zabiegu oraz adrenalina w znieczuleniu dodatkowo podnoszą ciśnienie, co grozi udarem, ostrą niewydolnością lewej komory lub zawałem. Pozostałe parametry mieszczą się w zakresach akceptowanych przed zabiegiem.
PIVOT: e | masa ciała nie jest parametrem życiowym wykluczającym leczenie stomatologiczne
DLACZEGO-NIE:
a: Częstość 60–110/min mieści się w zakresie akceptowanym przed leczeniem stomatologicznym.
b: Ciepłota w jamie ustnej 36,1–37,5°C jest prawidłowa i nie stanowi przeciwwskazania.
d: 12–16 oddechów na minutę to prawidłowa częstość oddechów u dorosłego.
e: Masa ciała powyżej 130 kg wymaga dostosowania fotela i sprzętu, ale sama nie jest przeciwwskazaniem do leczenia.
PROJEKT:
dowód-www: [https://www.slideshare.net/HamdiAlaqal/emergencyplanppt] „Recheck BP in 5 minutes  Immediate medical consultation  No routine treatment  Emergency treatment in hospital”
wiedza-ogólna: wytyczne Malameda dotyczące ciśnienia tętniczego i parametrów życiowych przed leczeniem stomatologicznym (ASA IV: >200/115 mmHg)
pewność: 2
---
ID: CEM-MRA1-096
TEMAT: MRA-03
TYP: SBA
KLUCZ: b
ZASADA: W stanie nagłym w gabinecie stomatologicznym obowiązuje schemat P-A-B-C-D: pozycja, drogi oddechowe, oddychanie, krążenie, leczenie ostateczne.
WYJAŚNIENIE:
Postępowanie w gabinecie zaczyna się od **ułożenia pacjenta (P)**, potem kolejno drogi oddechowe (A), oddychanie (B), krążenie (C) i leczenie ostateczne (D). Kolejność 4, 1, 2, 3 i 5 odpowiada temu schematowi.

Pozycja jest pierwsza, bo większość stanów nagłych w fotelu (omdlenie, niedociśnienie) ustępuje po ułożeniu na plecach z uniesionymi nogami. Dalsza ocena A-B-C wykrywa zagrożenia życia w kolejności, w jakiej najszybciej zabijają.
PIVOT: c | po pozycji ocenia się drogi oddechowe i oddech przed krążeniem
DLACZEGO-NIE:
a: Pozycja pacjenta stoi w schemacie na początku, a nie po ocenie krążenia.
c: Ocena oddechu poprzedza ocenę krążenia, więc krążenie przed oddychaniem łamie kolejność A-B-C.
d: Ułożenie pacjenta jest pierwszym krokiem, nie elementem wstawionym między oddychanie a krążenie.
e: Krążenie oceniane przed drogami oddechowymi i oddechem odwraca sekwencję A-B-C po ułożeniu pacjenta.
PROJEKT:
wiedza-ogólna: schemat P-A-B-C-D postępowania w stanach nagłych w gabinecie stomatologicznym (Malamed)
pewność: 2
---
ID: CEM-MRA1-097
TEMAT: MRA-03
TYP: SBA
KLUCZ: c
ZASADA: Maska FFP2 bez zastawki chroni obie strony – zastawka wydechowa chroni tylko użytkownika, bo wydychane powietrze nie jest filtrowane.
WYJAŚNIENIE:
Ochronę **obu stron** zapewnia półmaska filtrująca FFP2 **bez zastawki wydechowej**: filtruje powietrze wdychane przez lekarza i wydychane do otoczenia pacjenta.

Zastawka wydechowa otwiera się przy wydechu i wypuszcza niefiltrowane powietrze, więc nawet FFP3 z zastawką nie chroni pacjenta przed zakażonym lekarzem. Maski chirurgiczne i materiałowe słabo przylegają i nie zatrzymują skutecznie aerozolu.
PIVOT: d | zastawka wydechowa przepuszcza niefiltrowany wydech – chroni tylko noszącego
DLACZEGO-NIE:
a: Maska chirurgiczna nie przylega szczelnie i nie zatrzymuje aerozolu w stopniu porównywalnym z FFP2.
b: Maska materiałowa ma najmniejszą skuteczność filtracji i nie jest środkiem ochrony indywidualnej.
d: FFP2 i FFP3 z zastawką wydechową chronią użytkownika, ale wypuszczają niefiltrowane powietrze wydechowe na pacjenta.
e: FFP1 ma najniższą klasę filtracji półmasek i nie jest zalecana przy procedurach generujących aerozol.
PUŁAPKA: Wyższa klasa (FFP3) kusi, ale zastawka wydechowa wyklucza ochronę pacjenta.
PROJEKT:
wiedza-ogólna: budowa i działanie półmasek filtrujących FFP z zastawką i bez zastawki wydechowej
pewność: 2
---
ID: CEM-MRA1-098
TEMAT: MRA-03
TYP: SBA
KLUCZ: e
ZASADA: Zasada dwójek: supresję kory nadnerczy podejrzewa się przy ≥20 mg kortyzonu dziennie przez ≥2 tygodnie w ciągu ostatnich 2 lat.
WYJAŚNIENIE:
Wszystkie trzy kryteria tworzą **zasadę dwójek** (rule of twos): dawka co najmniej **20 mg kortyzonu** lub równoważnika na dobę, czas leczenia co najmniej **2 tygodnie**, terapia w ciągu ostatnich **2 lat**.

Egzogenne glikokortykosteroidy hamują oś podwzgórze–przysadka–nadnercza. Kora nadnerczy po takim leczeniu może nie odpowiedzieć na stres zabiegu wyrzutem kortyzolu, co grozi przełomem nadnerczowym z hipotonią i wstrząsem.
PIVOT: d | brak trzeciego kryterium – terapii w ciągu ostatnich 2 lat
DLACZEGO-NIE:
a: Dawka 20 mg kortyzonu dziennie to tylko jedno z trzech kryteriów zasady dwójek.
b: Czas terapii co najmniej 2 tygodnie jest kryterium prawdziwym, ale niepełnym.
c: Steroidoterapia w ciągu 2 ostatnich lat to jedno kryterium, uzupełniane dawką i czasem leczenia.
d: Zestaw dawki i czasu leczenia pomija trzecie kryterium – terapię w ciągu ostatnich 2 lat.
PROJEKT:
dowód-www: [https://dimensionsofdentalhygiene.com/?p=4737] „The Rule of Twos states that adrenal suppression may occur if a patient is taking 20 mg of cortisone or its equivalent daily”
pewność: 2
uwaga: Zasada dwójek jest regułą historyczną; współczesne źródła stomatologiczne podważają jej przydatność u chorych z wtórną niewydolnością nadnerczy.
---
ID: CEM-MRA1-099
TEMAT: MRA-01
TYP: SBA
KLUCZ: b
ZASADA: AED zaleca wyładowanie tylko w rytmach do defibrylacji: migotaniu komór i częstoskurczu komorowym bez tętna.
WYJAŚNIENIE:
AED analizuje rytm i zaleca wyładowanie wyłącznie w **migotaniu komór (VF)** lub **częstoskurczu komorowym bez tętna (pVT)**. W pozostałych rytmach komunikat brzmi: wyładowanie niewskazane, kontynuuj RKO.

Defibrylacja depolaryzuje jednocześnie cały mięsień sercowy, co pozwala węzłowi zatokowemu przejąć rytm. W asystolii i PEA nie ma chaotycznej aktywności do przerwania, więc wyładowanie nie przynosi korzyści.
PIVOT: e | w PEA aktywność elektryczna jest zorganizowana – wyładowanie nie jest zalecane
DLACZEGO-NIE:
a: Nie przy każdym zatrzymaniu – w asystolii i PEA AED nie zaleca wyładowania.
c: Blok przedsionkowo-komorowy wymaga stymulacji lub leków, a nie defibrylacji.
d: W asystolii nie ma rytmu do przerwania, więc AED wyładowania nie zaleca.
e: Aktywność elektryczna bez tętna to rytm niedefibrylacyjny – AED poleca kontynuację RKO.
PROJEKT:
dowód-www: [https://www.cprguidelines.eu/assets/guidelines/European-Resuscitation-Council-Guidelines-2021-Ba.pdf] „For other heart rhythms (including asystole and a normal rhythm), no shock is advised.”
pewność: 3
---
ID: CEM-MRA1-100
TEMAT: MRA-01
TYP: SBA
KLUCZ: a
ZASADA: Podczas analizy rytmu przez AED nikt nie dotyka poszkodowanego – ruch i uciskanie zakłócają analizę.
WYJAŚNIENIE:
Komunikat o analizie rytmu oznacza, że **wszyscy odsuwają się i nikt nie dotyka pacjenta**, również ratownik uciskający klatkę piersiową.

Uciskanie i wentylacja wywołują artefakty ruchowe, które mogą zafałszować analizę rytmu. Przerwa w uciśnięciach ma być jak najkrótsza – trwa tylko na czas analizy i ewentualnego wyładowania.
PIVOT: b | uciskanie klatki piersiowej zakłóca analizę rytmu przez AED
DLACZEGO-NIE:
b: Uciskanie klatki piersiowej w czasie analizy wywołuje artefakty ruchowe i jest przerywane na czas analizy.
c: Wentylacja usta-usta to dotykanie pacjenta, więc w czasie analizy również jest przerywana.
d: Wystarczy brak kontaktu z pacjentem – odległość 10 m nie ma uzasadnienia.
e: Analiza trwa kilka sekund, a przerwa w RKO ma być możliwie najkrótsza, nie 2 min.
PROJEKT:
dowód-www: [https://www.cprguidelines.eu/assets/guidelines/European-Resuscitation-Council-Guidelines-2021-Ba.pdf] „Ensure that nobody is touching the victim whilst the AED is analysing the heart rhythm.”
pewność: 3
---

```

[attachment: mra4.txt]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used Bash]_

## Assistant

**Claude created `mra3.txt`**

```
ID: CEM-MRA1-061
TEMAT: MRA-03
TYP: SBA
KLUCZ: c
ZASADA: W ciężkiej anafilaksji lekiem pierwszego rzutu jest adrenalina domięśniowo, podana jak najszybciej.
WYJAŚNIENIE:
Ciężka reakcja anafilaktyczna to zagrażający życiu problem dróg oddechowych, oddychania lub krążenia. Lekiem pierwszego rzutu jest **adrenalina domięśniowo** (u dorosłego 0,5 mg), podana od razu po rozpoznaniu.

Adrenalina przez receptory α1 obkurcza naczynia i zmniejsza obrzęk, przez β1 podnosi rzut serca, a przez β2 rozszerza oskrzela i hamuje uwalnianie mediatorów z komórek tucznych. Glikokortykosteroidy i leki przeciwhistaminowe działają za wolno i nie odwracają wstrząsu.
PIVOT: a | lek ratujący życie w minutach vs lek wspomagający o opóźnionym działaniu
DLACZEGO-NIE:
a: Hydrokortyzon działa po kilku godzinach, nie odwraca wstrząsu ani obrzęku krtani i nie jest lekiem pierwszego rzutu.
b: Cetyryzyna łagodzi wyłącznie objawy skórne, nie wpływa na skurcz oskrzeli ani hipotensję.
d: Nalokson jest odtrutką w zatruciu opioidami i nie ma zastosowania w anafilaksji.
e: Aspiryna nie działa w anafilaksji, a jako NLPZ sama bywa jej wyzwalaczem.
PUŁAPKA: Hydrokortyzon kojarzy się z leczeniem alergii, lecz jest lekiem drugiego rzutu o działaniu opóźnionym o kilka godzin.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 18] „Podawanie produktów leczniczych drogą dożylną, domięśniową, podskórną, doustną, podjęzykową, wziewną”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Sytuacje-szczegolne.pdf] „Gdy podejrzewa się anafilaksję, należy jak najszybciej podać pacjentowi domięśniowo (im) adrenalinę (0,5 mg”
dowód-www: [https://core.ac.uk/download/437482164.pdf] „We suggest against the routine use of corticosteroids to treat anaphylaxis”
pewność: 3
uwaga: Dowód lokalny jedynie kontekstowy (drogi podania leków w medycznych czynnościach ratunkowych); klucz opiera się na wytycznych ERC 2021.
---
ID: CEM-MRA1-062
TEMAT: MRA-02
TYP: SBA
KLUCZ: a
ZASADA: Rękoczyn Esmarcha to wysunięcie żuchwy – bezprzyrządowa metoda udrażniania dróg oddechowych u poszkodowanego urazowego.
WYJAŚNIENIE:
Manewr Esmarcha (wysunięcie żuchwy, jaw thrust) przesuwa żuchwę ku przodowi bez odginania głowy. To metoda **bezprzyrządowa**, stosowana zwłaszcza przy **podejrzeniu urazu kręgosłupa szyjnego**.

Nasada języka i nagłośnia są związane z żuchwą, więc jej wysunięcie odsuwa je od tylnej ściany gardła i otwiera drogi oddechowe. Brak odgięcia głowy ogranicza ruch w odcinku szyjnym, dlatego u pacjenta urazowego ten rękoczyn zastępuje odgięcie głowy i uniesienie żuchwy.
PIVOT: c | sam rękoczyn wysunięcia żuchwy bez odgięcia głowy vs pełny potrójny rękoczyn
DLACZEGO-NIE:
b: Wysunięcie żuchwy wykonuje się rękami, bez sprzętu, więc nie jest to przyrządowa metoda udrażniania dróg oddechowych.
c: U pacjenta urazowego wysunięcie żuchwy wykonuje się bez odginania głowy, aby nie poruszać kręgosłupa szyjnego.
d: Przy zachłyśnięciu ciałem obcym stosuje się kaszel, uderzenia w okolicę międzyłopatkową i uciśnięcia nadbrzusza, nie wysunięcie żuchwy.
e: Zestaw zawiera stwierdzenie o zachłyśnięciu, które jest fałszywe, więc nie może być prawdziwy w całości.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 6] „udrożnienia dróg oddechowych za pomocą rękoczynów udrażniających, – udrożnienia z zastosowaniem rurki ustno-gardłowej”
dowód-www: [https://asa2.silverchair.com/anesthesiology/article/99/6/1463/40814/Who-Invented-the-Jaw-Thrust] „Esmarch is generally regarded as the maneuver's inventor”
dowód-www: [https://servmed.net/file/13022024_3.Udrażnianie dróg oddechowych.pdf] „Rękoczyn ten stosuje się u pacjentów u których podejrzewany urazu kręgosłupa szyjnego”
pewność: 2
spór-klucza: [siła: średnia] W części polskich podręczników „rękoczyn Esmarcha” oznacza potrójny rękoczyn (odgięcie głowy, wysunięcie żuchwy, otwarcie ust), co czyni obronnym stwierdzenie o odgięciu głowy i wysunięciu żuchwy; konstrukcja opcji (para bez-/przyrządowe, zestaw z pierwszym stwierdzeniem) wskazuje jednak na wysunięcie żuchwy u pacjenta urazowego.
uwaga: Pułapka pominięta — wymuszona.
---
ID: CEM-MRA1-063
TEMAT: MRA-01
TYP: SBA
KLUCZ: e
ZASADA: Defibrylacja VF u dorosłych: pierwsze wyładowanie co najmniej 150 J (dwufazowo), kolejne o tej samej lub większej energii, do 360 J.
WYJAŚNIENIE:
Wytyczne ERC 2015 zalecały dla fali dwufazowej **pierwsze wyładowanie co najmniej 150 J**, a kolejne z tą samą lub wyższą energią (150–360 J); przy niepewności co do ustawień – najwyższą energię. Schemat **200–200–360 J** jako jedyny mieści się w tych granicach.

Energia poniżej ok. 150 J często nie depolaryzuje krytycznej masy mięśnia komór, więc nie przerywa migotania. Wzrost energii przy kolejnych próbach zwiększa szansę skutecznej defibrylacji opornego VF.
PIVOT: c | najmniejsza energia pierwszego wyładowania u dorosłego co najmniej 150 J
DLACZEGO-NIE:
a: Energie 20–30 J są właściwe dla defibrylacji wewnętrznej lub małych dzieci, a u dorosłego nie przerywają migotania komór.
b: Wyładowania 50–100 J są za słabe dla dorosłego, ponieważ pierwsze ma mieć co najmniej 150 J.
c: Pierwsze wyładowanie 50 J i drugie 100 J leżą poniżej minimalnych 150 J, mimo zachowanej eskalacji.
d: Stałe 100 J jest poniżej progu 150 J dla dorosłego, więc żadne z wyładowań nie spełnia zaleceń.
PUŁAPKA: Schemat narastającej energii od małych wartości przypomina dawkowanie u dzieci (4 J/kg); u dorosłego już pierwsze wyładowanie ma co najmniej 150 J.
PROJEKT:
dowód: [prm__2023 art. 14 pkt 1] „resuscytację krążeniowo-oddechową, bezprzyrządową i przyrządową, z podaniem tlenu oraz zastosowaniem według wskazań defibrylatora zautomatyzowanego”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/02/rozdz1.pdf] „dla fali dwufazowej rektalinearnej i ściętej wykładniczo wynosi co najmniej 150 J dla pierwszego wyładowania”
pewność: 2
uwaga: Cytat pochodzi z wytycznych 2021, które w zakresie energii defibrylacji powtarzają zalecenie ERC 2015 (≥150 J, eskalacja do 360 J); dowód lokalny kontekstowy.
---
ID: CEM-MRA1-064
TEMAT: MRA-02
TYP: SBA
KLUCZ: d
ZASADA: Saturacja 88–92% to docelowy zakres u chorego z POChP, a nie wskazanie do natychmiastowej intubacji.
WYJAŚNIENIE:
U chorego z **zaostrzeniem POChP** SatO2 90% mieści się w docelowym zakresie **88–92%**, więc nie jest wskazaniem do natychmiastowej intubacji. Leczy się go kontrolowaną tlenoterapią, lekami rozszerzającymi oskrzela i w razie potrzeby wentylacją nieinwazyjną.

Pozostałe stany odbierają choremu zdolność do samodzielnego oddychania lub ochrony dróg oddechowych: NZK, GCS < 9 z utratą odruchów obronnych, niestabilna klatka piersiowa z oddechem paradoksalnym, zatrucie środkiem porażającym mięśnie oddechowe.
PIVOT: c | niewydolność mechaniki oddychania vs akceptowalna saturacja w POChP
DLACZEGO-NIE:
a: Należy: w nagłym zatrzymaniu krążenia zabezpiecza się drogi oddechowe i prowadzi wentylację kontrolowaną.
b: Należy: GCS < 9 oznacza utratę odruchów obronnych i zagrożenie aspiracją, co jest wskazaniem do intubacji.
c: Należy: niestabilna klatka piersiowa daje oddech paradoksalny i niewydolność oddechową wymagającą wentylacji kontrolowanej.
e: Należy: porażenie mięśni oddechowych znosi spontaniczną wentylację, więc konieczna jest intubacja i oddech kontrolowany.
PUŁAPKA: Wartość SatO2 90% wydaje się niska, lecz u chorego z POChP jest celem tlenoterapii, a nie progiem intubacji.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 8] „8. Wykonanie intubacji dotchawiczej w nagłym zatrzymaniu krążenia.”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Sytuacje-szczegolne.pdf] „88–92% dla chorych z przewlekłą obturacyjną chorobą płuc [POChP]”
pewność: 3
---
ID: CEM-MRA1-065
TEMAT: MRA-03
TYP: SBA
KLUCZ: d
ZASADA: Wielomocz, pragnienie, odwodnienie, zapach acetonu i oddech Kussmaula to obraz hiperglikemii z kwasicą ketonową.
WYJAŚNIENIE:
Pragnienie, wielomocz, suchość skóry, hipotonia, **zapach acetonu** i **oddech Kussmaula** z bólem brzucha i wymiotami to typowy obraz **kwasicy ketonowej w hiperglikemii**. Wstępne rozpoznanie to hiperglikemia.

Niedobór insuliny podnosi glikemię, a glukozuria wywołuje diurezę osmotyczną, odwodnienie i hipotonię. Lipoliza daje ciała ketonowe: aceton czuć w oddechu, kwasica metaboliczna wymusza głęboki oddech Kussmaula i podrażnia otrzewną, co daje ból brzucha i wymioty.
PIVOT: a | zapach acetonu i oddech Kussmaula wraz z wielomoczem vs poty, drżenie i splątanie
DLACZEGO-NIE:
a: Hipoglikemia daje poty, drżenie, głód i zaburzenia świadomości, bez wielomoczu, acetonu i oddechu Kussmaula.
b: Ostra niewydolność nerek przebiega zwykle ze skąpomoczem, nie z wielomoczem i zapachem acetonu.
c: Hipokaliemia daje osłabienie mięśni i zaburzenia rytmu, bez odwodnienia z wielomoczem i ketozy.
e: Ostre zapalenie trzustki daje silny ból w nadbrzuszu, ale nie wywołuje wielomoczu, pragnienia ani zapachu acetonu.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 9] „Ogólne informacje dotyczące objawów padaczki, cukrzycy, zawału mięśnia sercowego, udaru mózgu, zatruć.”
dowód-www: [https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-disorders-of-carbohydrate-metabolism/diabetic-ketoacidosis-dka] „may breathe rapidly and deeply to compensate for acidemia (Kussmaul respirations)”
dowód-www: [https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/diabetes-mellitus-and-disorders-of-carbohydrate-metabolism/diabetic-ketoacidosis-dka] „They may also have fruity breath due to exhaled acetone.”
pewność: 3
uwaga: Pułapka pominięta — wymuszona.
---
ID: CEM-MRA1-066
TEMAT: MRA-03
TYP: SBA
KLUCZ: b
ZASADA: Silny, wędrujący ból w klatce piersiowej oporny na opioidy z asymetrią tętna i ciśnienia na kończynach sugeruje rozwarstwienie aorty.
WYJAŚNIENIE:
Nagły, bardzo silny ból w klatce piersiowej, **niereagujący na opioidy**, promieniujący w różnych kierunkach, z **asymetrią tętna i ciśnienia** na kończynach wskazuje na rozwarstwienie aorty.

Krew wnika w błonę środkową aorty i tworzy fałszywy kanał, który przesuwa się wzdłuż naczynia, dlatego ból wędruje. Płat rozwarstwienia zamyka ujścia odgałęzień łuku aorty i tętnic kończyn, co daje różnicę tętna i ciśnienia między stronami.
PIVOT: a | asymetria tętna i ciśnienia na kończynach vs ból zamostkowy bez różnic między stronami
DLACZEGO-NIE:
a: Ból w zawale STEMI zwykle zmniejsza się po opioidach i nie daje asymetrii tętna ani ciśnienia na kończynach.
c: Zator tętnicy płucnej daje duszność, ból opłucnowy i tachykardię, bez różnicy tętna między kończynami.
d: Ból w zapaleniu osierdzia zależy od pozycji i oddechu, a tętno na kończynach pozostaje symetryczne.
e: Ostre zapalenie pęcherzyka żółciowego daje ból w prawym podżebrzu z gorączką, bez asymetrii tętna.
PROJEKT:
dowód: [prm__2023 art. 3 pkt 8] „stan polegający na nagłym lub przewidywanym w krótkim czasie pojawieniu się objawów pogarszania zdrowia”
dowód-www: [https://www.msdmanuals.com/professional/cardiovascular-disorders/diseases-of-the-aorta-and-its-branches/aortic-dissection] „Limb blood pressures may differ, sometimes by > 30 mm Hg; this finding suggests a poor prognosis.”
dowód-www: [https://www.msdmanuals.com/professional/cardiovascular-disorders/diseases-of-the-aorta-and-its-branches/aortic-dissection] „The pain frequently migrates from the original location as the dissection extends along the aorta.”
pewność: 3
uwaga: Pułapka pominięta — wymuszona.
---
ID: CEM-MRA1-067
TEMAT: MRA-01
TYP: SBA
KLUCZ: d
ZASADA: W NZK u ciężarnej w III trymestrze nie układa się jej płasko z uniesionymi nogami; macicę przemieszcza się ręcznie w lewo.
WYJAŚNIENIE:
Ułożenie ciężarnej **płasko na plecach z uniesionymi kończynami** nie należy do postępowania, bo nasila **ucisk aortalno-żylny** przez ciężarną macicę. RKO prowadzi się na twardym podłożu z **ręcznym przemieszczeniem macicy w lewo**.

Od ok. 20. tygodnia macica uciska żyłę główną dolną i aortę, co zmniejsza powrót żylny i skuteczność uciśnięć. Pozostałe elementy BLS i ALS (wezwanie ZRM, uciśnięcia, AED z energią jak u dorosłych) wykonuje się bez zmian.
PIVOT: a | defibrylacja u ciężarnej wykonywana bez zmian vs ułożenie nasilające ucisk aortalno-żylny
DLACZEGO-NIE:
a: Należy: defibrylację u ciężarnej wykonuje się według standardowych zasad, a wyładowanie nie szkodzi płodowi.
b: Należy: uciskanie klatki piersiowej jest podstawą RKO także u kobiety w ciąży.
c: Należy: ręczne przemieszczenie macicy w lewo zmniejsza ucisk żyły głównej dolnej i poprawia powrót żylny.
e: Należy: niezwłoczne wezwanie ZRM umożliwia ALS i szybki transport do ewentualnego cięcia cesarskiego ratującego życie.
PUŁAPKA: Uniesienie kończyn kojarzy się z pozycją przeciwwstrząsową, lecz u ciężarnej w III trymestrze ułożenie na plecach bez przemieszczenia macicy pogarsza krążenie.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 6] „prowadzenia postępowania w ramach resuscytacji krążeniowo-oddechowej u dorosłych, w tym u kobiet ciężarnych”
dowód-www: [https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-guidelines/resuscitation-in-pregnancy/] „Aortocaval compression can be relieved by manual left uterine displacement or left lateral tilt”
dowód-www: [https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-guidelines/resuscitation-in-pregnancy/] „No change to standard ALS”
pewność: 3
---
ID: CEM-MRA1-068
TEMAT: MRA-02
TYP: SBA
KLUCZ: b
ZASADA: Przy łagodnej niedrożności dróg oddechowych ciałem obcym (skuteczny kaszel) pierwszym krokiem jest zachęcanie do kaszlu.
WYJAŚNIENIE:
Łagodna niedrożność oznacza, że chory mówi, oddycha i **kaszle skutecznie**. Pierwszym krokiem jest **zachęcanie do kaszlu** i obserwacja.

Kaszel wytwarza wyższe ciśnienie w drogach oddechowych niż jakikolwiek rękoczyn ratownika. Uderzenia w plecy i uciśnięcia nadbrzusza stosuje się dopiero przy ciężkiej niedrożności (kaszel nieskuteczny), bo same niosą ryzyko urazu i mogą przemieścić ciało obce.
PIVOT: a | skuteczny kaszel vs kaszel nieskuteczny jako próg do uderzeń w plecy
DLACZEGO-NIE:
a: Uderzenia w okolicę międzyłopatkową stosuje się dopiero wtedy, gdy kaszel staje się nieskuteczny.
c: Uciśnięcia nadbrzusza wykonuje się po 5 nieskutecznych uderzeniach w plecy przy ciężkiej niedrożności.
d: Uciskanie klatki piersiowej podejmuje się dopiero, gdy chory z niedrożnością traci przytomność.
e: Pochylenie głową w dół nie jest pierwszym krokiem i nie zastępuje własnego, skutecznego kaszlu chorego.
PUŁAPKA: Uderzenia w plecy są pierwszym rękoczynem przy ciężkiej niedrożności, nie przy łagodnej ze skutecznym kaszlem.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 6] „usunięcia ciała obcego – stałego z dróg oddechowych, ucisku nadbrzusza lub masażu zewnętrznego serca”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/02/rozdz1.pdf] „Należy zachęcać poszkodowanego do kaszlu.”
pewność: 3
---
ID: CEM-MRA1-069
TEMAT: MRA-03
TYP: T-OCEN
KLUCZ: b
ZASADA: Anafilaksja po znieczuleniu: przerwać zabieg, wezwać pomoc, adrenalina 0,5 mg im, tlen, a przy skurczu oskrzeli salbutamol.
WYJAŚNIENIE: Chrypka i uczucie przeszkody w drogach oddechowych z wysypką i tachykardią to anafilaksja zagrażająca życiu, w której liczą się adrenalina domięśniowo i leczenie objawowe.
STWIERDZENIA:
1 | F | Dokończenie zabiegu | Objawy ze strony dróg oddechowych i krążenia oznaczają anafilaksję zagrażającą życiu, więc zabieg przerywa się natychmiast. | Należy przerwać zabieg, wezwać pomoc i rozpocząć leczenie anafilaksji.
2 | P | Adrenalina 0,5 mg im i wezwanie pomocy | Adrenalina 0,5 mg domięśniowo jest lekiem pierwszego rzutu w anafilaksji u dorosłego, podawanym bez zwłoki.
3 | P | Salbutamol w nebulizacji i tlen | Tlen w wysokim przepływie i salbutamol przy skurczu oskrzeli są leczeniem wspomagającym po adrenalinie.
4 | F | Adrenalina 1 mg iv natychmiast | Bolus 1 mg iv to dawka w zatrzymaniu krążenia; u chorego z zachowanym krążeniem grozi groźnymi arytmiami i nadciśnieniem. | Adrenalinę podaje się domięśniowo 0,5 mg; dożylnie tylko w małych, miareczkowanych dawkach.
5 | F | Fenazolina im jako leczenie | Lek przeciwhistaminowy działa wolno, nie odwraca obrzęku krtani ani wstrząsu i nie zastępuje adrenaliny. | Lek przeciwhistaminowy jest co najwyżej leczeniem uzupełniającym po adrenalinie.
PIVOT: 4 | dawka i droga adrenaliny w anafilaksji vs w zatrzymaniu krążenia
PUŁAPKA: Dawka 1 mg dożylnie pochodzi z algorytmu NZK; u chorego z tętnem adrenalinę podaje się domięśniowo.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 18] „Podawanie produktów leczniczych drogą dożylną, domięśniową, podskórną, doustną, podjęzykową, wziewną”
dowód: [uzlek__2023 art. 30] „Lekarz ma obowiązek udzielać pomocy lekarskiej w każdym przypadku, gdy zwłoka w jej udzieleniu mogłaby spowodować niebezpieczeństwo utraty życia”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Sytuacje-szczegolne.pdf] „Gdy podejrzewa się anafilaksję, należy jak najszybciej podać pacjentowi domięśniowo (im) adrenalinę (0,5 mg”
dowód-www: [https://core.ac.uk/download/437482164.pdf] „Beta-2 agonists (such as salbutamol) may be useful as an adjunct treatment for lower respiratory symptoms”
dowód-www: [https://core.ac.uk/download/437482164.pdf] „We suggest that antihistamines are not used as part of the initial emergency treatment for anaphylaxis”
pewność: 3
---
ID: CEM-MRA1-070
TEMAT: MRA-01
TYP: SBA
KLUCZ: c
ZASADA: Świadek bez przeszkolenia medycznego zaczyna uciśnięcia, gdy poszkodowany nie reaguje i nie oddycha prawidłowo – bez badania tętna.
WYJAŚNIENIE:
Nieprofesjonalny świadek rozpoznaje zatrzymanie krążenia po dwóch cechach: poszkodowany **nie reaguje** i **nie oddycha prawidłowo**. Wtedy wzywa pomoc i zaczyna uciśnięcia klatki piersiowej.

Badanie tętna przez osoby bez przeszkolenia jest niewiarygodne i opóźnia RKO, dlatego wytyczne go nie wymagają. Oddech agonalny traktuje się jak brak oddechu.
PIVOT: a | brak prawidłowego oddechu vs badanie tętna niewiarygodne u laika
DLACZEGO-NIE:
a: Badanie tętna na tętnicy szyjnej jest u laika niewiarygodne i opóźnia rozpoczęcie uciśnięć.
b: Tętno na tętnicy udowej jest jeszcze trudniejsze do oceny i nie należy do algorytmu BLS dla świadka.
d: Szerokość źrenic nie jest kryterium rozpoznania NZK i pojawia się z opóźnieniem.
e: Pomiar ciśnienia nie należy do BLS, a chory z zawałem i ciśnieniem 70 mmHg ma zachowane krążenie.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 6] „oceny oddychania – algorytm postępowania u osoby oddychającej i nieoddychającej”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/02/rozdz1.pdf] „RKO należy rozpocząć u każdej osoby, która nie reaguje i nie oddycha lub oddycha nieprawidłowo.”
pewność: 3
uwaga: Pułapka pominięta — wymuszona.
---
ID: CEM-MRA1-071
TEMAT: MRA-02
TYP: SBA
KLUCZ: b
ZASADA: Utrata przytomności jest groźna głównie przez osłabienie odruchów obronnych: zapadanie języka i ryzyko aspiracji.
WYJAŚNIENIE:
Utrata przytomności jest niebezpieczna, bo **osłabia lub znosi odruchy obronne** (kaszlowy, połykowy) i napięcie mięśni gardła.

U nieprzytomnego leżącego na plecach język i nagłośnia opadają i zamykają drogi oddechowe, a treść żołądkowa lub krew mogą zostać zaaspirowane. Dlatego priorytetem jest **udrożnienie dróg oddechowych** i, przy zachowanym oddechu, pozycja boczna bezpieczna.
PIVOT: c | ryzyko niedrożności i aspiracji vs nieuchronne zatrzymanie krążenia
DLACZEGO-NIE:
a: Ocenę ABCDE przeprowadza się także u nieprzytomnego, więc utrudnienie badania nie jest źródłem zagrożenia życia.
c: Utrata przytomności nie prowadzi nieuchronnie do NZK, choć niedrożność dróg oddechowych może je wywołać.
d: Utrudniony kontakt z chorym przeszkadza w wywiadzie, ale sam nie zagraża życiu.
e: Zagrożenie istnieje, bo utrata przytomności znosi odruchy obronne i grozi niedrożnością dróg oddechowych.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 5] „Niebezpieczeństwa wynikające z utraty przytomności u poszkodowanego oraz znaczenie zachowania drożności dróg oddechowych”
dowód-www: [https://www.msdmanuals.com/professional/critical-care-medicine/respiratory-arrest/airway-establishment-and-control] „Deep coma, when the tongue relaxes to occlude the glottis”
wiedza-ogólna: osłabienie odruchów kaszlowego i połykowego u nieprzytomnego
pewność: 2
uwaga: Pułapka pominięta — wymuszona.
---
ID: CEM-MRA1-072
TEMAT: MRA-01
TYP: SBA
KLUCZ: c
ZASADA: AED włącza się i podłącza najszybciej, jak to możliwe, nie przerywając uciśnięć do czasu analizy rytmu.
WYJAŚNIENIE:
AED należy użyć **najszybciej, jak to możliwe** – gdy tylko dotrze na miejsce. Szansa przeżycia VF maleje z każdą minutą zwłoki.

Wczesna defibrylacja jest jedyną skuteczną metodą przerwania migotania komór. Uciśnięcia prowadzi się do momentu analizy rytmu i wznawia natychmiast po wyładowaniu, więc AED uzupełnia RKO, a nie ją zastępuje.
PIVOT: d | wszczepiony ICD wymaga odsunięcia elektrod, nie rezygnacji z AED
DLACZEGO-NIE:
a: Odkładanie defibrylacji o 5 minut obniża przeżywalność; AED podłącza się od razu po jego dostarczeniu.
b: AED nie zastępuje uciśnięć – prowadzi się je do analizy rytmu i wznawia natychmiast po wyładowaniu.
d: U chorego z ICD także używa się AED, odsuwając elektrodę od miejsca wszczepienia urządzenia.
e: AED stosuje się również u dzieci, najlepiej z elektrodami lub trybem pediatrycznym.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 7] „wykonania, w przypadku zatrzymania krążenia, defibrylacji przy użyciu defibrylatora zautomatyzowanego”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/02/rozdz1.pdf] „Gdy tylko dociera AED lub dostępne jest od razu na miejscu zatrzymania krążenia, należy je włączyć.”
pewność: 3
uwaga: Pułapka pominięta — wymuszona.
---
ID: CEM-MRA1-073
TEMAT: MRA-01
TYP: SBA
KLUCZ: c
ZASADA: W NZK u dorosłego jednorazowa dawka adrenaliny to 1 mg iv/io; w VF/pVT podaje się ją po trzeciej defibrylacji.
WYJAŚNIENIE:
Jednorazowa dawka adrenaliny w NZK u dorosłego wynosi **1 mg iv lub io**. W VF/pVT podaje się ją **po trzeciej defibrylacji**, a potem co 3–5 minut.

Adrenalina przez receptory α zwiększa opór obwodowy i ciśnienie rozkurczowe w aorcie, co poprawia przepływ wieńcowy i mózgowy podczas uciśnięć. Mniejsze dawki są za słabe, a większe nie poprawiają przeżycia i nasilają uszkodzenie mięśnia sercowego po ROSC.
PIVOT: b | dawka NZK 1 mg vs dawki ułamkowe stosowane we wstrząsie lub u dzieci
DLACZEGO-NIE:
a: Dawka 0,01 mg to wartość na kilogram masy ciała u dziecka, nie dawka jednorazowa dla dorosłego.
b: Dawka 0,1 mg jest dziesięciokrotnie za mała, by podnieść ciśnienie perfuzji wieńcowej w NZK.
d: Dawka 2 mg przekracza zalecaną jednorazową dawkę i nie poprawia przeżycia.
e: Dawka 3 mg to dawka atropiny z dawnych algorytmów, nie jednorazowa dawka adrenaliny.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 3] „Podjęcie i prowadzenie podstawowej i zaawansowanej resuscytacji krążeniowo-oddechowej zgodnie z aktualną wiedzą medyczną.”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/02/rozdz1.pdf] „należy podać 1 mg adrenaliny iv (io) po trzeciej defibrylacji.”
pewność: 3
uwaga: Pułapka pominięta — wymuszona.
---

```

[attachment: mra3.txt]

## Assistant

**Claude created `bio1.txt`**

```
ID: CEM-BIO1-001
TEMAT: BIP-04
TYP: SBA
KLUCZ: b
ZASADA: Indywidualną praktykę lekarza dentysty kontroluje (wizytuje) samorząd lekarski, czyli okręgowa izba lekarska przez okręgową radę lekarską.
WYJAŚNIENIE:
Praktyka zawodowa jest wpisana do rejestru prowadzonego przez **okręgową radę lekarską**. Kryterium jest proste: wizytację (kontrolę) praktyki wykonuje **organ prowadzący rejestr**, a ten należy do okręgowej izby lekarskiej.

Art. 106 ust. 1 pkt 2 ustawy o działalności leczniczej wskazuje okręgową radę lekarską jako organ rejestrowy dla praktyk lekarskich. Art. 111 tej ustawy uprawnia organ rejestrowy do kontroli, a art. 25 pkt 14 ustawy o izbach lekarskich powierza radzie zarówno rejestr, jak i kontrole.

Wojewoda prowadzi rejestr i kontroluje podmioty lecznicze, a nie praktyki zawodowe.
PIVOT: e | organ rejestrowy praktyk lekarskich: rada okręgowej izby lekarskiej, nie organ administracji samorządowej
DLACZEGO-NIE:
a: Okręgowy rzecznik odpowiedzialności zawodowej prowadzi postępowanie wyjaśniające w sprawach przewinień zawodowych, a nie wizytacje praktyk.
c: Rzecznik Praw Pacjenta prowadzi postępowania w sprawach naruszeń praw pacjentów, a nie wizytuje praktyk lekarskich.
d: Sędzia sądu lekarskiego orzeka w sprawach odpowiedzialności zawodowej i nie wykonuje czynności kontrolnych w gabinetach.
e: Starosta nie prowadzi rejestru praktyk lekarskich; rejestr praktyk prowadzi okręgowa rada lekarska właściwa dla miejsca wykonywania praktyki.
PROJEKT:
dowód: [dzialalnosc_lecznicza__2023 art. 106 ust. 1 pkt 2] „okręgowa rada lekarska właściwa dla miejsca wykonywania praktyki zawodowej lekarza – w odniesieniu do tych praktyk”
dowód: [dzialalnosc_lecznicza__2023 art. 111 ust. 1] „Organ prowadzący rejestr jest uprawniony do kontroli podmiotów wykonujących działalność leczniczą”
dowód: [izby_lekarskie__aktualny art. 25 pkt 14] „prowadzi rejestr podmiotów wykonujących działalność leczniczą w zakresie praktyk lekarskich na zasadach określonych w przepisach o działalności leczniczej oraz wykonuje kontrole na zasadach określonych w przepisach tej ustawy”
pewność: 2
uwaga: Ustawa używa pojęcia kontroli; „wizytacja” to termin z uchwał samorządu (art. 38 pkt 9a ustawy o izbach lekarskich). Organem formalnie jest okręgowa rada lekarska, czyli organ okręgowej izby lekarskiej.
uwaga: Pułapka pominięta — brak wyraźnego błędnego rozumowania poza wyborem innego organu.
---
ID: CEM-BIO1-002
TEMAT: BIP-04
TYP: SBA
KLUCZ: c
ZASADA: Kartę zgonu może wystawić każdy lekarz, także lekarz dentysta, bo ustawa o zawodach lekarza obejmuje pojęciem „lekarz” również dentystę.
WYJAŚNIENIE:
Pytanie dotyczy prawa lekarza do stwierdzenia zgonu i wystawienia karty zgonu. Art. 43 ust. 1 ustawy o zawodach lekarza i lekarza dentysty mówi, że **lekarz może stwierdzić zgon**, a art. 3 ust. 1 tej ustawy rozciąga pojęcie lekarza na **lekarza dentystę**.

Ustawodawca wyłącza dentystę tylko z dwóch czynności: uzależnienia karty zgonu od sekcji zwłok oraz wystawienia karty na podstawie cudzej dokumentacji (art. 43 ust. 2–3). Samo stwierdzenie zgonu i wypełnienie karty pozostaje w jego uprawnieniach.

Od 22 czerwca 2023 r. zgon w trakcie akcji medycznej może ustalić także kierownik zespołu ratownictwa medycznego (art. 11 ust. 1 ustawy o cmentarzach).
PIVOT: a | definicja ustawowa: „lekarz” obejmuje lekarza dentystę; wyłączenia dentysty dotyczą tylko art. 43 ust. 2–3
DLACZEGO-NIE:
a: Dentysta nie jest pozbawiony prawa do karty zgonu; ustawa wyłącza go wyłącznie z wystawiania karty po sekcji lub na podstawie cudzej dokumentacji.
b: Członkowie Wojskowej Izby Lekarskiej są lekarzami w pełnym zakresie uprawnień, w tym do stwierdzania zgonu i wystawiania karty zgonu.
d: Felczerzy nie są lekarzami; dawna ustawa o cmentarzach dopuszczała jedynie oględziny przez inne osoby powołane przez starostę w braku lekarza.
e: Kierownik zespołu ratownictwa uzyskał uprawnienie dopiero w 2023 r. i tylko przy zgonie w trakcie akcji medycznej, więc nie jest to reguła ogólna.
PUŁAPKA: Węższy zakres praktyki dentysty kusi, by odebrać mu uprawnienie, choć ustawa ogranicza je tylko w dwóch wąskich sytuacjach.
PROJEKT:
dowód: [uzlek__2023 art. 43 ust. 1] „Lekarz może stwierdzić zgon na podstawie osobiście wykonanych badań i ustaleń.”
dowód: [uzlek__2023 art. 3 ust. 1] „Ilekroć w przepisach ustawy jest mowa o lekarzu bez bliższego określenia, rozumie się przez to również lekarza dentystę.”
dowód: [uzlek__2023 art. 43 ust. 3] „Lekarz, z wyłączeniem lekarza dentysty, może wystawić kartę zgonu na podstawie dokumentacji badania pośmiertnego”
dowód: [cmentarze__2023 art. 11 ust. 1 pkt 2] „kierownika zespołu ratownictwa medycznego, jeżeli zgon nastąpił w trakcie akcji medycznej”
pewność: 2
spór-klucza: [siła: niska] Od 22.06.2023 kierownik zespołu ratownictwa medycznego ustala zgon w trakcie akcji medycznej, więc opcja o lekarzach i kierujących ZRM jest częściowo trafna; to jednak uprawnienie warunkowe, a trzon pyta o lekarzy.
---
ID: CEM-BIO1-003
TEMAT: BIP-04
TYP: SBA
KLUCZ: c
ZASADA: Zabieg leczniczy bez zgody pacjenta to przestępstwo z art. 192 Kodeksu karnego, ścigane na wniosek pokrzywdzonego.
WYJAŚNIENIE:
Wykonanie zabiegu leczniczego bez zgody pacjenta jest **przestępstwem z art. 192 § 1 Kodeksu karnego** (grzywna, ograniczenie wolności albo pozbawienie wolności do lat 2). Tryb ścigania określa § 2: **na wniosek pokrzywdzonego**.

To przestępstwo wnioskowe: prokurator prowadzi postępowanie z urzędu dopiero po złożeniu wniosku przez pacjenta. Ustawodawca pozostawia pokrzywdzonemu decyzję, czy naruszenie jego autonomii ma trafić przed sąd karny.
PIVOT: d | tryb wnioskowy (art. 192 § 2 k.k.), a nie ściganie z urzędu
DLACZEGO-NIE:
a: Czyn jest typem przestępstwa opisanym w art. 192 § 1 Kodeksu karnego, więc nie pozostaje bezkarny.
b: Oskarżenie prywatne dotyczy m.in. zniewagi czy naruszenia nietykalności; art. 192 przewiduje tryb wnioskowy, w którym oskarża prokurator.
d: Ściganie z urzędu wymagałoby braku zastrzeżenia trybu; art. 192 § 2 wprost uzależnia ściganie od wniosku pokrzywdzonego.
e: Zagrożenie karą pozbawienia wolności do lat 2 przesądza, że to przestępstwo, a nie wykroczenie.
KONTRAST:
| Tryb ścigania | Kto inicjuje | Kto oskarża |
|---|---|---|
| z urzędu | organy ścigania | prokurator |
| na wniosek pokrzywdzonego | wniosek pokrzywdzonego | prokurator |
| z oskarżenia prywatnego | pokrzywdzony | pokrzywdzony |
PROJEKT:
dowód: [kodeks_karny__aktualny art. 192] „Kto wykonuje zabieg leczniczy bez zgody pacjenta, podlega grzywnie, karze ograniczenia wolności albo pozbawienia wolności do lat 2. § 2. Ściganie następuje na wniosek pokrzywdzonego.”
pewność: 3
uwaga: Plik kodeks_karny__2023.txt zawiera Kodeks karny skarbowy (Dz.U. 2023 poz. 654), nie Kodeks karny; użyto tekstu aktualnego — art. 192 k.k. nie zmieniał brzmienia.
uwaga: Pułapka pominięta — kontrast trybów ścigania wyczerpuje temat.
---
ID: CEM-BIO1-004
TEMAT: BIP-03
TYP: SBA
KLUCZ: c
ZASADA: W szpitalach klinicznych obecność studentów w zakresie dydaktycznym nie wymaga ustawowej zgody pacjenta (art. 36 ust. 4 ustawy o zawodach lekarza).
WYJAŚNIENIE:
Co do zasady obecność osób trzecich przy świadczeniu wymaga zgody pacjenta (art. 22 ust. 2 ustawy o prawach pacjenta). Pytanie dotyczy jednak **szpitala klinicznego**, a tu działa **wyłączenie z art. 36 ust. 4** ustawy o zawodach lekarza i lekarza dentysty.

W klinikach i jednostkach kształcących studentów nauk medycznych przepisu art. 22 ust. 2 nie stosuje się w zakresie niezbędnym do celów dydaktycznych. Ustawa nie nakłada więc na lekarza obowiązku uzyskania zgody.

Kodeks Etyki Lekarskiej nadal wymaga zgody pacjenta na udział w demonstracjach dydaktycznych, ale to norma deontologiczna, nie ustawowa.
PIVOT: a | wyjątek kliniczny z art. 36 ust. 4 uzlek uchyla wymóg zgody z art. 22 ust. 2 upp
DLACZEGO-NIE:
a: Ogólny wymóg zgody na obecność innych osób nie obowiązuje w klinikach w zakresie dydaktycznym z mocy art. 36 ust. 4 ustawy o zawodach lekarza.
b: Zgoda kierownika oddziału nie jest przewidziana w ustawie ani jako warunek obecności studentów, ani jako uzupełnienie zgody pacjenta.
d: Regulamin szpitala nie może uchylić obowiązku ustawowego; tu obowiązek nie istnieje z mocy samej ustawy.
e: Przepisy wewnętrzne uczelni nie mają mocy uchylania ustaw; zwolnienie z wymogu zgody wynika wprost z ustawy.
PUŁAPKA: Kodeks Etyki Lekarskiej wymaga zgody na demonstracje dydaktyczne, ale pytanie dotyczy obowiązku ustawowego, a ustawa w klinikach go wyłącza.
PROJEKT:
dowód: [uzlek__2023 art. 36 ust. 4] „w zakresie niezbędnym do celów dydaktycznych nie stosuje się art. 22 ust. 2 ustawy z dnia 6 listopada 2008 r. o prawach pacjenta i Rzeczniku Praw Pacjenta.”
dowód: [prawa_pacjenta__2023 art. 22 ust. 2] „Uczestnictwo, a także obecność innych osób wymaga zgody pacjenta”
dowód-www: [https://dzial-projektow.ignatianum.edu.pl/wp-content/uploads/sites/24/2023/09/1574857770_kodeks-etyki-lekarskiej.pdf] „Wymagane jest uzyskanie zgody pacjenta lub jego przedstawiciela ustawowego”
pewność: 3
---
ID: CEM-BIO1-005
TEMAT: BIP-01
TYP: T-OCEN
KLUCZ: b
ZASADA: Pryncypializm Beauchampa i Childressa to cztery zasady: poszanowanie autonomii, nieszkodzenie, dobroczynność i sprawiedliwość.
WYJAŚNIENIE: Równość nie jest odrębną zasadą tego modelu; mieści się w zasadzie sprawiedliwości jako sprawiedliwy podział świadczeń.
STWIERDZENIA:
1 | P | Poszanowanie autonomii pacjenta | Pierwsza z czterech zasad: pacjent zdolny do decyzji sam rozstrzyga o leczeniu po uzyskaniu informacji.
2 | P | Nieszkodzenie | Zasada non-maleficence: nie wyrządzać pacjentowi krzywdy, unikać szkody przewyższającej korzyść.
3 | F | Równość | Równość nie jest jedną z czterech zasad Beauchampa i Childressa; to element zasady sprawiedliwości. | Czwartą zasadą jest sprawiedliwość, obejmująca równy dostęp i sprawiedliwy podział zasobów.
4 | P | Działanie dla dobra pacjenta | Zasada dobroczynności (beneficence): aktywne działanie na rzecz dobra chorego.
5 | P | Sprawiedliwość | Zasada justice: sprawiedliwy podział korzyści, ryzyka i ograniczonych zasobów.
PIVOT: 3 | równość jako składnik sprawiedliwości, nie samodzielna zasada
PUŁAPKA: Równość brzmi jak oczywista wartość etyczna, ale model czterech zasad zamyka się na autonomii, nieszkodzeniu, dobroczynności i sprawiedliwości.
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Principlism] „state that the following four prima facie principles lie at the core of moral reasoning in health care”
pewność: 3
---
ID: CEM-BIO1-006
TEMAT: BIP-04
TYP: SBA
KLUCZ: b
ZASADA: Od prawomocnego orzeczenia Naczelnego Sądu Lekarskiego kasacja przysługuje do Sądu Najwyższego w terminie 2 miesięcy od doręczenia.
WYJAŚNIENIE:
Orzeczenie Naczelnego Sądu Lekarskiego kończy postępowanie w przedmiocie odpowiedzialności zawodowej i jest prawomocne. Jedynym nadzwyczajnym środkiem zaskarżenia jest **kasacja do Sądu Najwyższego**, wnoszona w terminie **2 miesięcy** od doręczenia.

Art. 95 ust. 1 ustawy o izbach lekarskich przyznaje kasację stronom, ministrowi zdrowia i Prezesowi Naczelnej Rady Lekarskiej. Ukarany lekarz jest stroną, więc może ją wnieść sam, przez obrońcę będącego adwokatem albo radcą prawnym.
PIVOT: a | adresat kasacji (Sąd Najwyższy) a podmioty uprawnione do jej wniesienia (m.in. minister zdrowia)
DLACZEGO-NIE:
a: Minister zdrowia sam może wnieść kasację, ale nie jest organem, do którego się ją składa; rozpoznaje ją Sąd Najwyższy.
c: Prezes Naczelnej Rady Lekarskiej należy do podmiotów uprawnionych do wniesienia kasacji, a nie do organów ją rozpoznających.
d: Trybunał Konstytucyjny bada zgodność aktów normatywnych z Konstytucją i nie rozpoznaje kasacji od orzeczeń sądów lekarskich.
e: Prezydent RP nie rozpoznaje środków zaskarżenia od orzeczeń sądów lekarskich.
PUŁAPKA: Minister zdrowia i Prezes NRL pojawiają się w art. 95 jako uprawnieni do wniesienia kasacji, co myli ich z organem rozpoznającym.
PROJEKT:
dowód: [izby_lekarskie__aktualny art. 95 ust. 1] „Od prawomocnego orzeczenia Naczelnego Sądu Lekarskiego, kończącego postępowanie w przedmiocie odpowiedzialności zawodowej lekarzy, stronom, ministrowi właściwemu do spraw zdrowia i Prezesowi Naczelnej Rady Lekarskiej przysługuje kasacja do Sądu Najwyższego”
pewność: 3
---
ID: CEM-BIO1-007
TEMAT: BIP-03
TYP: SBA
KLUCZ: e
ZASADA: Karta Praw Pacjenta z 1998 r. była komunikatem ministra zdrowia zbierającym przepisy, a nie aktem prawa; dziś prawa pacjenta określa ustawa z 2008 r.
WYJAŚNIENIE:
Karta Praw Pacjenta to opracowanie ministra zdrowia z **1998 r.**, opublikowane jako **komunikat**, które zbierało prawa pacjenta rozproszone w różnych ustawach. Nie była źródłem prawa i nie jest dziś obowiązującym dokumentem.

Prawa pacjenta reguluje obecnie **ustawa z 6 listopada 2008 r. o prawach pacjenta i Rzeczniku Praw Pacjenta**, która nie zawiera żadnej „Karty”. Hasło „Karta Praw Pacjenta” w placówkach oznacza jedynie informacyjne zestawienie przepisów.
PIVOT: b | ustawa o prawach pacjenta z 2008 r. nie zawiera Karty; Karta była odrębnym komunikatem z 1998 r.
DLACZEGO-NIE:
a: Karta nie była aktem normatywnym, lecz zestawieniem istniejących przepisów, więc nie stanowi elementu ustawodawstwa.
b: Ustawa o prawach pacjenta i Rzeczniku Praw Pacjenta reguluje prawa pacjenta samodzielnie i nie zawiera Karty jako swojej części.
c: Ustawa o działalności leczniczej reguluje wykonywanie działalności leczniczej i nie zawiera Karty Praw Pacjenta.
d: Rzecznik Praw Pacjenta chroni prawa pacjentów, ale nie tworzy Karty Praw Pacjenta jako dokumentu prawnego.
PROJEKT:
dowód-www: [https://ojs.tnkul.pl/index.php/rnp/article/download/7648/7635] „zebranych w jednym opracowaniu przez Ministerstwo Zdrowia w 1998 r. i opublikowane w formie komunikatu”
pewność: 2
treść: opcja nazywa Kartę „obwieszczeniem”, choć opublikowano ją jako komunikat | propozycja: „karta była komunikatem Ministra Zdrowia i Opieki Społecznej z 1998 r., który nie jest obecnie źródłem prawa”
uwaga: Pułapka pominięta — byłaby wymuszona.
---
ID: CEM-BIO1-008
TEMAT: BIP-03
TYP: T-OCEN
KLUCZ: c
ZASADA: Ustawa o prawach pacjenta gwarantuje m.in. prawo do informacji, intymności i godności, tajemnicy oraz zgłaszania działań niepożądanych leków.
WYJAŚNIENIE: Wszystkie cztery uprawnienia mają odrębne przepisy w ustawie o prawach pacjenta i Rzeczniku Praw Pacjenta.
STWIERDZENIA:
1 | P | Prawo do informacji o stanie zdrowia | Art. 9 ust. 1 ustawy o prawach pacjenta: pacjent ma prawo do informacji o swoim stanie zdrowia od osoby wykonującej zawód medyczny.
2 | P | Poszanowanie godności i intymności | Art. 20 ust. 1: prawo do poszanowania intymności i godności, w szczególności w czasie udzielania świadczeń.
3 | P | Poufność informacji o leczeniu | Art. 13: prawo do zachowania w tajemnicy informacji związanych z pacjentem przez osoby wykonujące zawód medyczny.
4 | P | Zgłaszanie działania niepożądanego leku | Art. 12a: pacjent może zgłosić działanie niepożądane osobie wykonującej zawód medyczny, Prezesowi URPL lub podmiotowi odpowiedzialnemu.
PIVOT: 4 | zgłaszanie działań niepożądanych leków jako ustawowe prawo pacjenta (rozdział 3a upp)
PUŁAPKA: Zgłaszanie działań niepożądanych kojarzy się z obowiązkiem personelu, a jest też prawem pacjenta z rozdziału 3a ustawy.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 9 ust. 1] „Pacjent ma prawo do informacji o swoim stanie zdrowia.”
dowód: [prawa_pacjenta__2023 art. 20 ust. 1] „Pacjent ma prawo do poszanowania intymności i godności, w szczególności w czasie udzielania mu świadczeń zdrowotnych.”
dowód: [prawa_pacjenta__2023 art. 13] „Pacjent ma prawo do zachowania w tajemnicy przez osoby wykonujące zawód medyczny”
dowód: [prawa_pacjenta__2023 art. 12a] „Pacjent lub jego przedstawiciel ustawowy, lub opiekun faktyczny ma prawo zgłaszania osobom wykonującym zawód medyczny”
pewność: 3
---
ID: CEM-BIO1-009
TEMAT: BIP-04
TYP: SBA
KLUCZ: d
ZASADA: Rejestr Ukaranych Lekarzy i Lekarzy Dentystów RP prowadzi Naczelna Rada Lekarska, podobnie jak Centralny Rejestr Lekarzy.
WYJAŚNIENIE:
Rejestry ogólnokrajowe samorządu lekarskiego prowadzi **Naczelna Rada Lekarska**. Art. 39 ust. 1 pkt 16 ustawy o izbach lekarskich wymienia wprost **Rejestr Ukaranych Lekarzy i Lekarzy Dentystów RP**, a pkt 15 Centralny Rejestr Lekarzy.

Sąd lekarski orzeka karę, ale rejestr jest zadaniem organu wykonawczego samorządu, a nie organu orzekającego.
PIVOT: a | organ orzekający (sąd lekarski) a organ prowadzący rejestr (Naczelna Rada Lekarska)
DLACZEGO-NIE:
a: Naczelny Sąd Lekarski orzeka w sprawach odpowiedzialności zawodowej, ale rejestru ukaranych nie prowadzi.
b: Wojewoda prowadzi rejestr podmiotów leczniczych, a nie rejestr ukaranych lekarzy.
c: Minister Zdrowia nadzoruje samorząd lekarski, lecz rejestr ukaranych jest zadaniem samorządu.
e: Naczelny Rzecznik Odpowiedzialności Zawodowej prowadzi postępowanie wyjaśniające i oskarża, nie prowadzi rejestru ukaranych.
PROJEKT:
dowód: [izby_lekarskie__aktualny art. 39 ust. 1 pkt 16] „prowadzi Rejestr Ukaranych Lekarzy i Lekarzy Dentystów Rzeczypospolitej Polskiej”
pewność: 3
uwaga: Pułapka pominięta — byłaby wymuszona.
---
ID: CEM-BIO1-010
TEMAT: BIP-03
TYP: SBA
KLUCZ: d
ZASADA: Po śmierci pacjenta zgoda jednej osoby bliskiej nie zwalnia z tajemnicy, gdy sprzeciwia się inna osoba bliska; spór rozstrzyga sąd.
WYJAŚNIENIE:
Ojciec zmarłego (krewny I stopnia) i teściowa (powinowata w linii prostej) są **osobami bliskimi**. Zgoda ojca zwolniłaby lekarza z tajemnicy (art. 40 ust. 3), ale **sprzeciw innej osoby bliskiej** blokuje to zwolnienie (ust. 3a). Spór między osobami bliskimi rozstrzyga **sąd** (ust. 3b), więc ujawnienie jest możliwe dopiero po jego zgodzie.

Ustawa chroni tajemnicę także po śmierci pacjenta i nie pozwala lekarzowi wybierać, którą osobę bliską usłuchać.
PIVOT: a | sprzeciw osoby bliskiej blokuje zwolnienie, ale spór między osobami bliskimi rozstrzyga sąd (art. 40 ust. 3b)
DLACZEGO-NIE:
a: Sprzeciw teściowej nie zamyka sprawy definitywnie; w sporze osób bliskich sąd może wyrazić zgodę na ujawnienie tajemnicy.
b: Tajemnica po śmierci pacjenta nie jest bezwzględna; uchyla ją zgoda osoby bliskiej albo zgoda sądu.
c: Zmarły nie musiał zostawić pisemnej zgody; podstawą zwolnienia jest zgoda osoby bliskiej, a przy sporze zgoda sądu.
e: Sprzeciw innej osoby bliskiej wyłącza zwolnienie z tajemnicy, więc ujawnienie wbrew teściowej bez zgody sądu jest niedopuszczalne.
PUŁAPKA: Teściowa wygląda na osobę obcą rodzinie krwi, a jako powinowata w linii prostej jest osobą bliską i jej sprzeciw ma skutek prawny.
PROJEKT:
dowód: [prawa_pacjenta__2023 art. 3 ust. 1 pkt 2] „osoba bliska – małżonka, krewnego do drugiego stopnia lub powinowatego do drugiego stopnia w linii prostej”
dowód: [uzlek__2023 art. 40 ust. 3a] „Zwolnienia z tajemnicy lekarskiej, o którym mowa w ust. 3, nie stosuje się, jeśli ujawnieniu tajemnicy sprzeciwi się inna osoba bliska”
dowód: [uzlek__2023 art. 40 ust. 3b] „o ujawnienie tajemnicy lub o zakres jej ujawnienia, zgodę na ujawnienie tajemnicy wyraża sąd”
dowód: [uzlek__2018 art. 40 ust. 3a] „Zwolnienia z tajemnicy lekarskiej, o którym mowa w ust. 3, nie stosuje się, jeśli ujawnieniu tajemnicy sprzeciwi się inna osoba bliska”
pewność: 2
spór-klucza: [siła: wysoka] W brzmieniu art. 40 sprzed nowelizacji z 2019 r. (tekst jedn. Dz.U. 2018 poz. 617) sprzeciw innej osoby bliskiej po prostu wyłączał ujawnienie, bez drogi sądowej — wtedy trafna była opcja o zakazie z powodu sprzeciwu teściowej. Klucz ustalono wg stanu prawa z daty bazy (ust. 3b, sąd rozstrzyga spór).

```

## Assistant

_[Claude used Edit]_

[attachment: bio1.txt]

## Assistant

**Claude created `mra2.txt`**

```
ID: CEM-MRA1-031
TEMAT: MRA-01
TYP: SBA
KLUCZ: e
ZASADA: Defibrylację wykonuje się w dwóch rytmach zatrzymania krążenia: migotaniu komór i częstoskurczu komorowym bez tętna.
WYJAŚNIENIE:
Wskazaniem do defibrylacji jest zatrzymanie krążenia w **rytmie do defibrylacji**: migotanie komór (VF) i częstoskurcz komorowy bez tętna (pVT). Oba rytmy łączy brak skutecznego rzutu serca przy zachowanej chaotycznej lub szybkiej aktywności komór.

Defibrylacja to niesynchronizowane wyładowanie, które depolaryzuje krytyczną masę mięśnia sercowego i daje szansę na powrót rytmu zatokowego. Migotanie przedsionków u pacjenta z tętnem leczy się farmakologicznie albo **kardiowersją** zsynchronizowaną z załamkiem R, a nie defibrylacją.
PIVOT: d | migotanie przedsionków z tętnem: kardiowersja synchronizowana, nie defibrylacja
DLACZEGO-NIE:
a: Migotanie przedsionków nie zatrzymuje krążenia; przy niestabilności stosuje się kardiowersję zsynchronizowaną, nie defibrylację.
b: Migotanie komór jest wskazaniem, ale pomija drugi rytm do defibrylacji, czyli częstoskurcz komorowy bez tętna.
c: Częstoskurcz komorowy bez tętna jest wskazaniem, ale pomija migotanie komór, najczęstszy rytm do defibrylacji.
d: Łączy migotanie komór z migotaniem przedsionków, które wymaga kardiowersji, a nie defibrylacji.
KONTRAST:
| Cecha | Defibrylacja | Kardiowersja |
|---|---|---|
| Synchronizacja z R | brak | tak |
| Stan pacjenta | zatrzymanie krążenia (VF, pVT) | tętno obecne, niestabilność |
| Przykład | migotanie komór | migotanie przedsionków |
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 9] „Wykonanie defibrylacji manualnej na podstawie oceny zapisu EKG lub oceny zapisu kardiomonitora.”
dowód: [mcr_rozp__2023 zał. 1 pkt 12] „Wykonanie kardiowersji w tachyarytmiach w przypadku pacjentów niestabilnych hemodynamicznie.”
dowód-www: [https://prc.krakow.pl/wp-content/uploads/2025/03/Zabiegi-resuscytacyjne-u-dzieci.pdf] „częstoskurcz komorowy bez tętna (pVT) i migotanie komór (VF)”
dowód-www: [https://prc.krakow.pl/wp-content/uploads/2025/03/Zaawansowane-zabiegi-resuscytacyjne.pdf] „nie do defibrylacji (asystolia i aktywność elektryczna bez tętna”
pewność: 3
uwaga: Pułapka pominięta — dystraktory wystarczająco opisane w komentarzach.
---
ID: CEM-MRA1-032
TEMAT: MRA-04
TYP: SBA
KLUCZ: a
ZASADA: Klasyfikacja wstrząsu krwotocznego wg ATLS opiera się na tętnie, ciśnieniu skurczowym, oddechach, diurezie i świadomości, nie na MAP.
WYJAŚNIENIE:
Tabela klas wstrząsu krwotocznego ATLS ocenia **częstość pracy serca**, ciśnienie skurczowe i ciśnienie tętna, częstość oddechów, diurezę, stan świadomości oraz perfuzję obwodową (nawrót włośniczkowy w starszych wydaniach). **Średnie ciśnienie tętnicze** nie jest parametrem tej klasyfikacji.

Klasyfikacja ma służyć szybkiej ocenie przy łóżku chorego, bez obliczeń: spadek ciśnienia skurczowego pojawia się dopiero w III klasie (utrata ok. 30–40% objętości krwi), więc wcześniej wstrząs zdradzają tachykardia, tachypnoë, zaburzenia świadomości i opóźniony nawrót kapilarny.
PIVOT: b | nawrót włośniczkowy należy do oceny perfuzji w klasyfikacji ATLS
DLACZEGO-NIE:
b: Nawrót włośniczkowy opisuje perfuzję obwodową i w tabeli ATLS wydłuża się wraz z klasą wstrząsu.
c: Częstość oddechów rośnie z klasą wstrząsu i jest jednym z wierszy tabeli ATLS.
d: Czynność serca to pierwszy parametr klasyfikacji; tachykardia pojawia się już w II klasie.
e: Stan świadomości (od lekkiego niepokoju po splątanie i śpiączkę) jest parametrem klasyfikacji ATLS.
PUŁAPKA: Średnie ciśnienie tętnicze bywa celem resuscytacji płynowej na OIT, ale nie służy do klasyfikowania ciężkości wstrząsu urazowego.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 8] „Zagrożenie wstrząsem. Przyczyny i objawy wstrząsu. Udzielanie kwalifikowanej pierwszej pomocy poszkodowanym we wstrząsie.”
dowód-www: [https://mobile.fpnotebook.com/ER/Exam/HmrhgClsfctn.htm] „Delayed Capillary Refill”
dowód-www: [https://mobile.fpnotebook.com/ER/Exam/HmrhgClsfctn.htm] „Prolonged Capillary Refills”
pewność: 2
spór-klucza: [siła: niska] ATLS 10 (2018) zastąpił w tabeli nawrót włośniczkowy deficytem zasad; średnie ciśnienie tętnicze nie występuje w żadnym wydaniu, więc klucz pozostaje jednoznaczny.
---
ID: CEM-MRA1-033
TEMAT: MRA-03
TYP: SBA
KLUCZ: b
ZASADA: Bradykardia u dorosłego to częstość serca poniżej 60/min (w części definicji poniżej 50/min); lekiem pierwszego rzutu jest atropina.
WYJAŚNIENIE:
Bradykardię rozpoznaje się przy częstości rytmu **poniżej 60/min**; część definicji klinicznych przyjmuje próg 50/min, stąd zakres 50–60/min w trzonie.

W bradykardii niestabilnej ERC zaleca **atropinę 500 µg** dożylnie, powtarzaną co 3–5 minut do **dawki całkowitej 3 mg**. Przy braku efektu stosuje się stymulację przezskórną lub adrenalinę we wlewie. Amiodaron i nitrogliceryna nie przyspieszają rytmu serca.
PIVOT: c | maksymalna dawka atropiny w bradykardii: 3 mg, nie 15 mg
DLACZEGO-NIE:
a: Salbutamol jest β2-mimetykiem i przyspiesza rytm serca; przedawkowanie daje tachykardię, nie bradykardię.
c: Atropinę podaje się po 500 µg do łącznej dawki 3 mg; 15 mg to pięciokrotne przekroczenie.
d: Nitrogliceryna łagodzi ból wieńcowy, ale nie leczy bradykardii i grozi hipotensją; lekiem pierwszego rzutu jest atropina.
e: Amiodaron jest lekiem antyarytmicznym zwalniającym przewodzenie; w bradykardii nie stosuje się go nigdy, a nie zawsze.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 11] „Wykonanie przezskórnej elektrostymulacji serca w bradyarytmiach w przypadku pacjentów niestabilnych hemodynamicznie.”
dowód-www: [https://prc.krakow.pl/wp-content/uploads/2025/03/Zaawansowane-zabiegi-resuscytacyjne.pdf] „należy podać 500 μg atropiny dożylnie”
dowód-www: [https://prc.krakow.pl/wp-content/uploads/2025/03/Zaawansowane-zabiegi-resuscytacyjne.pdf] „do całkowitej dawki 3 mg”
wiedza-ogólna: próg definicji bradykardii 60/min (ERC) i 50/min (część definicji klinicznych)
pewność: 3
uwaga: Pułapka pominięta — dawka atropiny opisana w PIVOT.
---
ID: CEM-MRA1-034
TEMAT: MRA-01
TYP: SBA
KLUCZ: e
ZASADA: Rytmy nie do defibrylacji to asystolia i aktywność elektryczna bez tętna (PEA); torsade de pointes bez tętna się defibryluje.
WYJAŚNIENIE:
Algorytm ALS dzieli rytmy zatrzymania krążenia na dwie grupy. **Nie do defibrylacji** są asystolia i czynność elektryczna bez tętna (PEA); postępowanie to RKO i adrenalina 1 mg jak najszybciej.

Defibrylacja działa tylko wtedy, gdy w komorach istnieje chaotyczna lub szybka aktywność elektryczna, którą można przerwać. W asystolii nie ma czego zdepolaryzować, a w PEA problemem jest brak skurczu mechanicznego mimo zorganizowanej aktywności elektrycznej. Torsade de pointes bez tętna to polimorficzny częstoskurcz komorowy, czyli rytm do defibrylacji.
PIVOT: a | asystolia to tylko jeden z dwóch rytmów nie do defibrylacji
DLACZEGO-NIE:
a: Asystolia jest rytmem nie do defibrylacji, ale pomija drugi taki rytm, czyli czynność elektryczną bez tętna.
b: Migotanie komór to podstawowy rytm do defibrylacji.
c: Czynność elektryczna bez tętna jest rytmem nie do defibrylacji, ale pomija asystolię.
d: Torsade de pointes bez tętna to polimorficzny częstoskurcz komorowy, leczony defibrylacją i siarczanem magnezu.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 7] „Defibrylator zautomatyzowany – zasada działania, wskazania i przeciwwskazania do jego użycia.”
dowód-www: [https://prc.krakow.pl/wp-content/uploads/2025/03/Zaawansowane-zabiegi-resuscytacyjne.pdf] „nie do defibrylacji (asystolia i aktywność elektryczna bez tętna”
pewność: 3
uwaga: Pułapka pominięta — torsade de pointes omówiony w komentarzu.
---
ID: CEM-MRA1-035
TEMAT: MRA-03
TYP: SBA
KLUCZ: c
ZASADA: Stan padaczkowy może przebiegać bez drgawek (niedrgawkowy stan padaczkowy) i rozpoznaje się go wtedy na podstawie EEG.
WYJAŚNIENIE:
Twierdzenie, że stanu padaczkowego nie można rozpoznać bez drgawek, jest fałszywe. Klasyfikacja ILAE wyróżnia **stan padaczkowy bez wyraźnych objawów ruchowych** (niedrgawkowy), np. z zaburzeniami świadomości, rozpoznawany w **EEG**.

Pozostałe zdania są trafne: przedłużona czynność napadowa uszkadza neurony, dlatego stan padaczkowy przerywa się pilnie benzodiazepiną (np. diazepam, midazolam). Napad mogą wywołać odstawienie leków o działaniu depresyjnym na OUN oraz ostre uszkodzenia mózgu: uraz, guz, zapalenie.
PIVOT: b | diazepam to benzodiazepina pierwszego rzutu w przerywaniu stanu padaczkowego
DLACZEGO-NIE:
a: Trafne: przedłużony stan padaczkowy prowadzi do śmierci i uszkodzenia neuronów, dlatego wymaga pilnego przerwania.
b: Trafne: benzodiazepina, np. diazepam, jest lekiem pierwszego rzutu w przerywaniu stanu padaczkowego.
d: Trafne: nagłe odstawienie benzodiazepin, a także opioidów i alkoholu, obniża próg drgawkowy i może wywołać stan padaczkowy.
e: Trafne: ostre uszkodzenie mózgu (uraz, guz, zapalenie) może wywołać stan padaczkowy u osoby bez wcześniejszej padaczki.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 9] „Postępowanie z chorym na padaczkę w czasie i po ataku oraz w innych napadach drgawkowych.”
dowód-www: [https://einstein.elsevierpure.com/en/publications/a-definition-and-classification-of-status-epilepticus-report-of-t] „divided into those with prominent motor systems, those without prominent motor systems,”
dowód-www: [https://einstein.elsevierpure.com/en/publications/a-definition-and-classification-of-status-epilepticus-report-of-t] „including neuronal death, neuronal injury, and alteration of neuronal networks”
pewność: 3
uwaga: Pułapka pominięta — przeczenie w trzonie, komentarze wskazują zdania trafne.
---
ID: CEM-MRA1-036
TEMAT: MRA-02
TYP: SBA
KLUCZ: a
ZASADA: Rękoczyn Heimlicha (uciśnięcia nadbrzusza) służy usunięciu ciała obcego z dróg oddechowych u zadławionej osoby przytomnej.
WYJAŚNIENIE:
Rękoczyn Heimlicha to **uciśnięcia nadbrzusza** stosowane przy zadławieniu z nieskutecznym kaszlem, naprzemiennie z 5 uderzeniami w okolicę międzyłopatkową. Cel: usunięcie ciała obcego z dróg oddechowych.

Gwałtowne uciśnięcie nadbrzusza unosi przeponę i podnosi ciśnienie w klatce piersiowej, co działa jak sztuczny kaszel wypychający ciało obce. Nie udrażnia dróg oddechowych przy zapadaniu się języka i nie zabezpiecza przed aspiracją.
PIVOT: b | udrożnienie bezprzyrządowe to odgięcie głowy i uniesienie żuchwy, nie uciśnięcia nadbrzusza
DLACZEGO-NIE:
b: Bezprzyrządowe udrożnienie dróg oddechowych uzyskuje się odgięciem głowy z uniesieniem żuchwy lub wysunięciem żuchwy.
c: Rękoczyn Heimlicha nie ma zastosowania w intubacji; tu pomaga np. ucisk krtani (BURP).
d: Ochronę przed aspiracją zapewnia rurka dotchawicza z mankietem lub pozycja boczna, nie uciśnięcia nadbrzusza.
e: Rękoczyn Heimlicha ma jednoznaczne zastosowanie: usunięcie ciała obcego przy zadławieniu.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 6] „usunięcia ciała obcego – stałego z dróg oddechowych, ucisku nadbrzusza lub masażu zewnętrznego serca,”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Podstawowe-zabiegi-resuscytacyjne.pdf] „do pięciu uciśnięć nadbrzusza”
pewność: 3
uwaga: Pułapka pominięta — pytanie definicyjne.
---
ID: CEM-MRA1-037
TEMAT: MRA-04
TYP: SBA
KLUCZ: e
ZASADA: Reguła dziewiątek: przód tułowia 18%, każda kończyna górna 9% (przód 4,5%), każda kończyna dolna 18%.
WYJAŚNIENIE:
Sumowanie wg **reguły dziewiątek Wallace’a**: przednia powierzchnia tułowia 18%, przednie powierzchnie obu kończyn górnych 2 × 4,5% = 9%, cała prawa kończyna dolna 18%. Razem **45%** powierzchni ciała.

Reguła dzieli ciało dorosłego na obszary po 9% lub ich wielokrotności: głowa 9%, każda kończyna górna 9%, przód i tył tułowia po 18%, każda kończyna dolna 18%, krocze 1%. Tylko połowę wartości liczy się, gdy oparzona jest jedna powierzchnia kończyny.
PIVOT: d | przód kończyn górnych to połowa ich wartości: 2 × 4,5%, nie 2 × 9%
DLACZEGO-NIE:
a: 15% to mniej niż sam przód tułowia (18%); wynik pomija kończyny.
b: 25% odpowiada mniej więcej tułowiu z kończynami górnymi, bez prawej kończyny dolnej (18%).
c: 30% nie uwzględnia całej kończyny dolnej, która sama odpowiada 18% powierzchni ciała.
d: 36% powstaje przy pominięciu przednich powierzchni kończyn górnych (9%) albo zaniżeniu kończyny dolnej do 9%.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 11] „stosowania procedur postępowania w przypadku: oparzeń termicznych, odmrożeń, oparzeń chemicznych,”
dowód-www: [https://www.wl.cm.umk.pl/panel/wp-content/uploads/Oparzenia.pdf] „K. górna (przód i tył)= 9%”
dowód-www: [https://www.wl.cm.umk.pl/panel/wp-content/uploads/Oparzenia.pdf] „K. dolna (przód i tył) = 18%”
dowód-www: [https://www.wl.cm.umk.pl/panel/wp-content/uploads/Oparzenia.pdf] „Klatka piersiowa(przód) = 9%”
pewność: 3
uwaga: Pułapka pominięta — rachunek opisany w Wyjaśnieniu i PIVOT.
---
ID: CEM-MRA1-038
TEMAT: MRA-04
TYP: SBA
KLUCZ: d
ZASADA: Odcinek szyjny chroni się kołnierzem, deską, stabilizatorami bocznymi i wysunięciem żuchwy; rękoczyn Heimlicha służy tylko zadławieniu.
WYJAŚNIENIE:
**Rękoczyn Heimlicha** (uciśnięcia nadbrzusza) służy usuwaniu ciała obcego z dróg oddechowych i nie ma żadnego związku ze stabilizacją kręgosłupa szyjnego.

U ofiary wypadku komunikacyjnego zakłada się uraz kręgosłupa: drogi oddechowe udrażnia się rękoczynem Esmarcha (wysunięcie żuchwy bez odginania głowy), a głowę i szyję unieruchamia kołnierzem ortopedycznym, stabilizatorami bocznymi i deską ortopedyczną z pasami.
PIVOT: a | wysunięcie żuchwy (Esmarch) udrażnia drogi bez odginania głowy, chroniąc kręgosłup
DLACZEGO-NIE:
a: Należy: wysunięcie żuchwy sposobem Esmarcha udrażnia drogi oddechowe bez odginania głowy, więc chroni odcinek szyjny.
b: Należy: kołnierz ortopedyczny (typu Schantza) ogranicza ruchy odcinka szyjnego kręgosłupa.
c: Należy: deska ortopedyczna z pasami unieruchamia cały kręgosłup podczas przenoszenia i transportu.
e: Należy: stabilizatory boczne głowy uzupełniają kołnierz na desce ortopedycznej.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 10] „stabilizacji odcinka szyjnego kręgosłupa za pomocą kołnierza (jeden lub dwóch ratowników),”
dowód: [kpp_rozp__2023 zał. pkt 10] „unieruchamiania poszkodowanego z urazem kręgosłupa z wykorzystaniem dostępnego sprzętu unieruchamiającego”
pewność: 3
uwaga: Pułapka pominięta — przeczenie w trzonie, element obcy oczywisty.
treść: kołnierz Schantza to miękki kołnierz ortopedyczny, w ratownictwie stosuje się kołnierze sztywne | propozycja: kołnierza ortopedycznego
---
ID: CEM-MRA1-039
TEMAT: MRA-01
TYP: SBA
KLUCZ: e
ZASADA: Urazowe zatrzymanie krążenia wywołują hipowolemia, hipoksja, odma prężna, tamponada i ciężki uraz mózgu; NZK z przyczyny medycznej leczy się standardowo.
WYJAŚNIENIE:
Zawał serca nie jest przyczyną **urazowego zatrzymania krążenia**; NZK z przyczyny medycznej (zawał, zaburzenia rytmu), nawet z wtórnym urazem, prowadzi się wg standardowego algorytmu ALS.

Urazowe NZK ma bardzo wysoką śmiertelność, a jego odwracalne przyczyny to hipowolemia z krwotoku, hipoksja (także po ciężkim urazie mózgu), odma prężna i tamponada. Dlatego **leczenie odwracalnych przyczyn**, w tym kontrola krwotoku zewnętrznego, ma pierwszeństwo przed uciśnięciami klatki piersiowej.
PIVOT: b | w urazowym NZK kontrola krwotoku i odwracalnych przyczyn poprzedza uciśnięcia
DLACZEGO-NIE:
a: Trafne: śmiertelność w urazowym zatrzymaniu krążenia jest bardzo wysoka.
b: Trafne: w urazowym NZK kontrola krwotoku i leczenie odwracalnych przyczyn mają pierwszeństwo przed uciśnięciami klatki piersiowej.
c: Trafne: odma prężna to jedna z głównych odwracalnych przyczyn urazowego NZK, leczona odbarczeniem.
d: Trafne: ciężki uraz mózgu prowadzi do bezdechu i hipoksji, a w efekcie do zatrzymania krążenia.
PUŁAPKA: Zawał może spowodować wypadek, ale wtedy uraz jest wtórny i NZK leczy się wg algorytmu ALS, nie protokołu urazowego.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 19 i 22] „Odbarczenie odmy prężnej drogą nakłucia jamy opłucnowej. … Tamowanie krwawień zewnętrznych.”
dowód-www: [https://medycynakatastrof.wl.cm.uj.edu.pl/cm/uploads/2017/07/Sytuacje-szczególne.pdf] „Śmiertelność w zatrzymaniach krążenia spowodowanych urazem jest bardzo wysoka.”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Sytuacje-szczegolne.pdf] „Jednoczasowe leczenie odwracalnych przyczyn ma pierwszeństwo nad uciśnięciami klatki piersiowej.”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Sytuacje-szczegolne.pdf] „W celu kontroli krwotoku należy stosować techniki ucisku zewnętrznego.”
pewność: 2
spór-klucza: [siła: niska] zdanie o rozpoczynaniu RKO od leczenia krwotoków jest uproszczeniem (ERC zaleca jednoczasowe leczenie odwracalnych przyczyn), ale zgodne z kierunkiem wytycznych; zawał jako przyczyna NZK wyklucza rozpoznanie urazowego NZK.
---
ID: CEM-MRA1-040
TEMAT: MRA-03
TYP: SBA
KLUCZ: c
ZASADA: We wstrząsie anafilaktycznym lekiem pierwszego wyboru jest adrenalina domięśniowo 0,5 mg u dorosłego.
WYJAŚNIENIE:
Postępowaniem z wyboru w anafilaksji jest **adrenalina domięśniowo** (dorosły **0,5 mg**, w przednio-boczną część uda), powtarzana po 5 minutach przy braku poprawy.

Adrenalina działa na receptory α (skurcz naczyń, wzrost ciśnienia, zmniejszenie obrzęku) i β (rozkurcz oskrzeli, hamowanie uwalniania mediatorów z komórek tucznych). Pozostałe leki są uzupełniające: płyny wyrównują hipowolemię, salbutamol skurcz oskrzeli, a glikokortykosteroidy i leki przeciwhistaminowe nie ratują życia w ostrej fazie.
PIVOT: a | hydrokortyzon działa po godzinach, adrenalina w minutach
DLACZEGO-NIE:
a: Hydrokortyzon działa po kilku godzinach i nie odwraca wstrząsu; to leczenie wspomagające, nie z wyboru.
b: Leki przeciwhistaminowe łagodzą objawy skórne, ale nie odwracają hipotensji ani skurczu oskrzeli.
d: Salbutamol uzupełnia leczenie skurczu oskrzeli, nie działa na naczynia i nie leczy wstrząsu.
e: Płyny wyrównują względną hipowolemię jako leczenie wspomagające po podaniu adrenaliny.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 31] „Epinephrinum roztwór do wstrzykiwań … Hydrocortisonum roztwór do wstrzykiwań … Clemastinum roztwór do wstrzykiwań”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Sytuacje-szczegolne.pdf] „adrenalinę (0,5 mg – tj. 0,5 ml z ampułki zawierającej 1 mg leku w 1 ml)”
pewność: 3
uwaga: Pułapka pominięta — kolejność leków opisana w Wyjaśnieniu.
---
ID: CEM-MRA1-041
TEMAT: MRA-03
TYP: SBA
KLUCZ: d
ZASADA: Otyłość u dorosłego wg WHO to BMI ≥ 30 kg/m²; nadwaga to BMI 25–29,9 kg/m².
WYJAŚNIENIE:
Wg WHO **otyłość** u dorosłych rozpoznaje się przy BMI **≥ 30 kg/m²**, a nadwagę przy BMI ≥ 25 kg/m².

Klasyfikacja WHO: 18,5–24,9 masa prawidłowa, 25–29,9 nadwaga, 30–34,9 otyłość I stopnia, 35–39,9 otyłość II stopnia, ≥ 40 otyłość III stopnia (olbrzymia). Progi wynikają z gwałtownego wzrostu ryzyka cukrzycy typu 2, chorób sercowo-naczyniowych i zgonu powyżej BMI 30.
PIVOT: e | 40 to próg otyłości III stopnia, nie otyłości w ogóle
DLACZEGO-NIE:
a: BMI 20 mieści się w zakresie masy prawidłowej (18,5–24,9).
b: BMI 24 to górna część masy prawidłowej; nadwaga zaczyna się od 25.
c: BMI 28 oznacza nadwagę (25–29,9), jeszcze nie otyłość.
e: BMI 40 to próg otyłości III stopnia (olbrzymiej), a nie granica rozpoznania otyłości.
PROJEKT:
dowód: [npz_rozp__2021 zał. cz. V] „Wykaz zadań służących realizacji celu operacyjnego 1: Profilaktyka nadwagi i otyłości”
dowód-www: [https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight] „obesity is a BMI greater than or equal to 30”
pewność: 3
uwaga: Pułapka pominięta — pytanie definicyjne.
---
ID: CEM-MRA1-042
TEMAT: MRA-01
TYP: SBA
KLUCZ: e
ZASADA: W BLS u dorosłego bez zabezpieczonych dróg oddechowych stosuje się 30 uciśnięć na 2 oddechy ratownicze.
WYJAŚNIENIE:
U dorosłego bez intubacji ERC zaleca naprzemiennie **30 uciśnięć i 2 oddechy** ratownicze. Uciśnięcia na głębokość 5–6 cm z częstością 100–120/min.

Proporcja 30:2 wydłuża nieprzerwane serie uciśnięć, bo każda przerwa obniża ciśnienie perfuzji wieńcowej, a jego odbudowa trwa kilka uciśnięć. Proporcję 15:2 stosują profesjonaliści u dzieci; po intubacji uciska się bez przerw, wentylując 10 razy na minutę.
PIVOT: d | 15:2 to proporcja pediatryczna dla personelu medycznego, u dorosłych 30:2
DLACZEGO-NIE:
a: Proporcja 5:1 pochodzi z dawnych wytycznych dla dwóch ratowników i nie jest zalecana.
b: Proporcja 5:2 nie występuje w wytycznych ERC dla dorosłych.
c: Proporcja 15:1 nie występuje w wytycznych ERC.
d: Proporcja 15:2 dotyczy RKO u dzieci prowadzonej przez personel medyczny, nie u dorosłych.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 6] „znajomości zasad i parametrów prowadzenia zewnętrznego masażu serca,”
dowód-www: [https://www.prc.krakow.pl/wp-content/uploads/2025/03/Podstawowe-zabiegi-resuscytacyjne.pdf] „po każdych 30 uciśnięciach wykonać dwa oddechy”
pewność: 3
uwaga: Pułapka pominięta — proporcja pediatryczna opisana w PIVOT.
---
ID: CEM-MRA1-043
TEMAT: MRA-05
TYP: SBA
KLUCZ: a
ZASADA: Hipotermię rozpoznaje się, gdy temperatura głęboka ciała spada poniżej 35 °C.
WYJAŚNIENIE:
**Hipotermia przypadkowa** to niezamierzony spadek temperatury głębokiej ciała **poniżej 35 °C**; mierzy się ją w przełyku, odbytnicy lub błonie bębenkowej.

To zaburzenie ogólnoustrojowe, a nie miejscowe uszkodzenie zimnem. Wychłodzenie może wystąpić także przy dodatniej temperaturze otoczenia, np. w zimnej wodzie, przy wietrze, wilgotnym ubraniu lub u osób starszych i nietrzeźwych. Ogrzewanie dobiera się do stopnia hipotermii; w ciężkiej z zatrzymaniem krążenia stosuje się ECLS.
PIVOT: c | hipotermia zależy od utraty ciepła, nie od temperatury powietrza powyżej 5 °C
DLACZEGO-NIE:
b: Odmrożenie to miejscowe uszkodzenie tkanek zimnem; hipotermia jest ogólnoustrojowym spadkiem temperatury głębokiej.
c: Hipotermia występuje także przy temperaturze powyżej 5 °C, np. w wodzie, wietrze lub u osób unieruchomionych.
d: Tlen hiperbaryczny nie jest leczeniem hipotermii; w ciężkiej postaci stosuje się ogrzewanie wewnętrzne lub ECLS.
e: Ogrzewanie o 1 °C na 12 godzin jest zbyt wolne; w praktyce dąży się do wzrostu temperatury o 1–2 °C na godzinę.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 11] „zasad postępowania w przypadku wychłodzenia organizmu (hipotermii), z uwzględnieniem tlenoterapii,”
dowód-www: [https://medycynakatastrof.wl.cm.uj.edu.pl/cm/uploads/2017/07/Sytuacje-szczególne.pdf] „niezamierzony spadek temperatury głębokiej ciała poniżej 35°C”
wiedza-ogólna: tempo ogrzewania chorego w hipotermii
pewność: 3
uwaga: Pułapka pominięta — dystraktory obalone w komentarzach.
---
ID: CEM-MRA1-044
TEMAT: MRA-04
TYP: SBA
KLUCZ: c
ZASADA: Oparzenie II stopnia rozpoznaje się po pęcherzach z płynem surowiczym na zaczerwienionym, bolesnym podłożu.
WYJAŚNIENIE:
Objawem typowym dla **oparzenia II stopnia** są **pęcherze z płynem surowiczym**; uszkodzenie obejmuje naskórek i część skóry właściwej.

Oddzielenie naskórka od skóry właściwej i wysięk osocza z uszkodzonych naczyń tworzą pęcherz. Stopień I to tylko rumień i ból, stopień III to martwica pełnej grubości skóry (twarda, niebolesna), stopień IV obejmuje tkanki głębokie aż do zwęglenia.
PIVOT: a | sam rumień i ból bez pęcherzy to oparzenie I stopnia
DLACZEGO-NIE:
a: Tylko ból i zaczerwienienie, bez pęcherzy, opisują oparzenie I stopnia ograniczone do naskórka.
b: Twarda, napięta, niebolesna skóra to martwica pełnej grubości, czyli oparzenie III stopnia.
d: Zwęglenie tkanek odpowiada oparzeniu IV stopnia obejmującemu mięśnie i kości.
e: Pęcherze z płynem surowiczym są typowym objawem oparzenia II stopnia.
PROJEKT:
dowód: [kpp_rozp__2023 zał. pkt 11] „stosowania procedur postępowania w przypadku: oparzeń termicznych, odmrożeń, oparzeń chemicznych,”
dowód-www: [https://www.wl.cm.umk.pl/panel/wp-content/uploads/Oparzenia.pdf] „pęcherz wypełniony przejrzystym płynem”
pewność: 3
uwaga: Pułapka pominięta — pytanie definicyjne.
---
ID: CEM-MRA1-045
TEMAT: MRA-01
TYP: SBA
KLUCZ: b
ZASADA: W RKO leki podaje się dożylnie, a przy braku dostępu doszpikowo; drogi domięśniowej ani podskórnej się nie stosuje.
WYJAŚNIENIE:
W zatrzymaniu krążenia leki podaje się **dożylnie**, a gdy dostęp żylny się nie udaje, **doszpikowo**. Drogę dotchawiczą dopuszczały dawne wytyczne (do ERC 2005), dlatego jedyny zestaw bez dróg domięśniowej i podskórnej obejmuje dożylną, doszpikową i dotchawiczą.

Przy braku przepływu krwi lek podany domięśniowo lub podskórnie nie dociera do krążenia centralnego. Wchłanianie z drzewa oskrzelowego jest nieprzewidywalne, stąd od ERC 2010 drogi dotchawiczej nie zaleca się.
PIVOT: d | droga domięśniowa nie działa przy braku krążenia
DLACZEGO-NIE:
a: Zestaw pomija drogę doszpikową i zawiera domięśniową, bezużyteczną przy braku przepływu krwi.
c: Zestaw pomija drogę dożylną, podstawową w RKO, i zawiera domięśniową.
d: Droga domięśniowa nie zapewnia wchłaniania leku przy zatrzymanym krążeniu.
e: Droga podskórna nie zapewnia wchłaniania leku przy zatrzymanym krążeniu.
PROJEKT:
dowód: [mcr_rozp__2023 zał. 1 pkt 18] „Podawanie produktów leczniczych drogą dożylną, domięśniową, podskórną, doustną, podjęzykową, wziewną, dotchawiczą, doodbytniczą oraz doszpikową.”
dowód-www: [https://medycynakatastrof.wl.cm.uj.edu.pl/cm/uploads/2017/07/Zaawansowane-zabiegi-resuscytacyjne-u-dzieci.pdf] „Dotchawicza droga podawania leków nie jest już zalecana”
dowód-www: [https://prc.krakow.pl/wp-content/uploads/2025/03/Zaawansowane-zabiegi-resuscytacyjne.pdf] „dostęp doszpikowy (io)”
pewność: 2
spór-klucza: [siła: średnia] wg ERC 2010–2021 prawdziwe są tylko drogi dożylna i doszpikowa; żaden zestaw nie odpowiada temu zbiorowi, wybrano zestaw zgodny z dawnymi wytycznymi.
aktualność: od ERC 2010 (utrzymane w 2015, 2021 i 2025) drogi dotchawiczej nie zaleca się; leki w NZK podaje się iv lub io.
treść: zestaw klucza zawiera drogę dotchawiczą, której wytyczne nie zalecają | propozycja: zastąpić zestaw z drogą dotchawiczą opcją „1 i 2”
---

```

[attachment: mra2.txt]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

Writers finished so far: 11 of 17 paczek (298 pytań). Pisarz i ślepy rozwiązujący zgodni w **290/298 (97%)**; 8 rozbieżności pójdzie do rozjemcy po zakończeniu reszty. Wymieniłem też dwa błędne pliki źródłowe (zamiast Kodeksu karnego 2023 był Kodeks karny skarbowy, zamiast ustawy o świadczeniach — rozporządzenie) i dodałem lokalnie teksty KEL (2025 + zestawienie z wersją 2003), żeby cytaty z KEL dało się sprawdzić dosłownie. Czekam na pozostałe 6 paczek (ZP ×3, ratunkowa ×5 częściowo, bioetyka cz. 1).

## Assistant

_[Claude used Bash]_

Kolejne dwie paczki z ratunkowej są gotowe: cz. 4 (30 pytań) i cz. 5 (29 pytań). W obu jest 0 błędów kontraktu i każde pytanie ma dowód. Gotowych jest 13 z 17 paczek pisarzy. Pracują jeszcze nad dwiema paczkami ZP, dwiema z ratunkowej i jedną z bioetyki, a pisarz bioetyki cz. 3 nanosi ostatnią poprawkę po mojej wiadomości.

Do rozjemcy dochodzą dwa spory z ratunkowej:

- **MRA2-030 (kto to „dziecko” wg ERC 2021):** pisarz wybrał „od narodzin do 18 r.ż.” na podstawie polskiego przekładu PRC. Ślepy rozwiązujący wybrał „od 1 r.ż. do pokwitania”. Według pisarza ta definicja pochodzi z ERC 2010/2015, a trzon pytania wprost wskazuje ERC 2021.
- **MRA2-014 (próg hipoglikemii):** pisarz wybrał 60 mg/dl, ślepy rozwiązujący 50 mg/dl. Obaj mają pewność 1. Jednoznacznego źródła nie ma, więc pytanie i tak trafi na listę do recenzji klinicznej.

Do Twojej wiadomości: część cytatów z wytycznych ERC „sytuacje szczególne” jest po niemiecku, z tłumaczenia w czasopiśmie Notfall & Rettungsmedizin. Angielski oryginał jest za paywallem. Do wyjaśnień te cytaty nie trafiają, służą tylko jako dowód w pliku roboczym.

## Assistant

**Claude created `zpu3.txt`**

```
ID: CEM-ZPU1-059
TEMAT: ZPU-02
TYP: SBA
KLUCZ: c
ZASADA: Licznik współczynnika zapadalności to wyłącznie nowe przypadki choroby, które wystąpiły w badanym okresie.
WYJAŚNIENIE:
**Zapadalność** mierzy, jak często choroba pojawia się w populacji. W liczniku jest **liczba nowych przypadków zachorowań w danym okresie**, w mianowniku populacja narażona na zachorowanie w tym samym okresie.

Licznik obejmuje tylko osoby, u których choroba zaczęła się w przyjętym przedziale czasu. Osoby chorujące wcześniej i nadal chore należą do chorobowości, a zgony do umieralności.
PIVOT: a | wszyscy chorujący (stare i nowe przypadki) to licznik chorobowości
DLACZEGO-NIE:
a: Liczba wszystkich osób chorujących, łącznie z dawnymi przypadkami, to licznik chorobowości, nie zapadalności.
b: Znane przypadki nie są ograniczone do nowych zachorowań ani do okresu obserwacji, więc mieszają chorobowość z zapadalnością.
d: Przypadki asymptomatyczne to tylko część zachorowań; licznik zapadalności obejmuje wszystkie nowe przypadki niezależnie od objawów.
e: Zgony z powodu choroby w danym okresie to licznik współczynnika umieralności, a nie zapadalności.
PUŁAPKA: „Liczba osób chorujących” brzmi jak definicja zapadalności, ale opisuje stan w danej chwili, czyli chorobowość.
KONTRAST:
| Cecha | Zapadalność | Chorobowość |
|---|---|---|
| Licznik | nowe przypadki w okresie | wszystkie istniejące przypadki |
| Co mierzy | ryzyko zachorowania | rozpowszechnienie choroby |
PROJEKT:
dowód: [nso_strategia__2020 rozdz. 1] „Skalę problemu chorób nowotworowych w polskim społeczeństwie określa liczba nowych zachorowań na nowotwory, liczba zgonów wywołanych tymi chorobami, a także liczba osób żyjących z chorobą nowotworową”
dowód-www: [https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html] „The numerator of an incidence proportion or rate consists only of persons whose illness began during the specified interval.”
pewność: 3
---
ID: CEM-ZPU1-060
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: Niski status społeczno-ekonomiczny jest przyczyną nierówności w zdrowiu, także w zakresie próchnicy u dzieci.
WYJAŚNIENIE:
Ubóstwo i małe kompetencje zdrowotne opiekuna to wyznaczniki niskiego **statusu społeczno-ekonomicznego**. Systematyczne różnice w stanie zdrowia między grupami o różnym SSE to **nierówności w zdrowiu**.

Niski SSE ogranicza dostęp do wiedzy, profilaktyki i leczenia, więc grupy uboższe chorują częściej i ciężej. Ustawa o zdrowiu publicznym wymienia ograniczanie nierówności w zdrowiu wynikających z uwarunkowań społeczno-ekonomicznych jako zadanie zdrowia publicznego.
PIVOT: b | transformacja epidemiologiczna to zmiana struktury chorób w populacji, nie skutek ubóstwa jednostek
DLACZEGO-NIE:
a: Transformacja demograficzna to przejście od wysokiej do niskiej rozrodczości i umieralności; nie wynika z niskiego SSE rodzin.
b: Transformacja epidemiologiczna to zmiana dominujących przyczyn chorób i zgonów z zakaźnych na przewlekłe; to proces populacyjny, nie skutek SSE.
d: Globalizacja to proces gospodarczo-społeczny o zasięgu światowym; niski SSE nie jest jej przyczyną.
e: Postęp techniczny nie wynika z ubóstwa ani małych kompetencji zdrowotnych, raczej sprzyja poprawie zdrowia.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 18 pkt 3] „identyfikacji przyczyn nierówności w zdrowiu wynikających z uwarunkowań społeczno-ekonomicznych”
dowód: [zdrowie_publiczne__2023 art. 2 pkt 9] „ograniczanie nierówności w zdrowiu wynikających z uwarunkowań społeczno-ekonomicznych”
pewność: 3
uwaga: Pułapka pominięta — brak dystraktora bliskiego kluczowi.
---
ID: CEM-ZPU1-061
TEMAT: ZPU-02
TYP: SBA
KLUCZ: c
ZASADA: Artefakty w badaniu ankietowym powstają m.in. wtedy, gdy kafeteria odpowiedzi pomija warianty pasujące do sytuacji respondentów.
WYJAŚNIENIE:
**Artefakt** to wynik, który powstaje z wadliwego narzędzia badawczego, a nie z rzeczywistych poglądów respondentów. **Pominięcie wariantów odpowiedzi adekwatnych do sytuacji respondentów** zmusza ich do wyboru odpowiedzi nietrafnej albo do jej pominięcia.

Pozostałe działania z listy służą ograniczaniu błędów: pilotaż wykrywa wadliwe pytania, a weryfikacja wewnętrzna i zewnętrzna sprawdza zgodność deklaracji z zachowaniem.
PIVOT: b | pytania sprawdzające to kontrola rzetelności odpowiedzi, a nie źródło artefaktu
DLACZEGO-NIE:
a: Pilotaż kwestionariusza wykrywa niejasne pytania i brakujące odpowiedzi przed badaniem właściwym, więc zapobiega artefaktom.
b: Dodatkowe pytania sprawdzające to weryfikacja wewnętrzna spójności odpowiedzi; ogranicza artefakty, a ich nie wywołuje.
d: Obserwacja mycia rąk to weryfikacja zewnętrzna deklaracji respondentów; wykrywa rozbieżności, a ich nie tworzy.
e: Precyzyjne założenia badania (cel, hipotezy, dobór próby) zmniejszają ryzyko błędów pomiaru, a nie są ich przyczyną.
PUŁAPKA: Dystraktory opisują poprawne etapy metodologii; artefakt wywołuje tylko wada narzędzia, czyli niepełna kafeteria odpowiedzi.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2 pkt 1] „monitorowanie i ocenę stanu zdrowia społeczeństwa, zagrożeń zdrowia oraz jakości życia związanej ze zdrowiem społeczeństwa”
wiedza-ogólna: metodologia badań sondażowych — artefakt jako błąd wywołany konstrukcją kwestionariusza (niewyczerpująca kafeteria), pilotaż i weryfikacja jako metody kontroli
uwaga: dowód lokalny ma charakter kontekstowy (badanie stanu zdrowia i postaw jako zadanie zdrowia publicznego); klucz opiera się na wiedzy ogólnej z metodologii badań ankietowych.
pewność: 2
---
ID: CEM-ZPU1-062
TEMAT: ZPU-02
TYP: SBA
KLUCZ: a
ZASADA: Chorobowość zależy od zapadalności i czasu trwania choroby: krótki czas trwania obniża chorobowość.
WYJAŚNIENIE:
**Chorobowość** to liczba wszystkich istniejących przypadków w populacji. Zależy od zapadalności i **czasu trwania choroby** (P ≈ I × D). Choroba o krótkim przebiegu szybko opuszcza pulę chorych przez wyzdrowienie lub zgon, więc chorobowość jest niska.

Pozostałe sytuacje z listy zwiększają liczbę istniejących przypadków: długi czas trwania, wydłużenie życia chorych bez wyleczenia, napływ chorych i pełniejsza rejestracja.
PIVOT: c | wydłużenie życia chorych bez wyleczenia utrzymuje ich w puli przypadków, więc chorobowość rośnie
DLACZEGO-NIE:
b: Długi okres trwania choroby wydłuża przebywanie chorych w populacji, więc chorobowość rośnie.
c: Wydłużenie czasu życia chorych bez wyleczenia zwiększa liczbę osób żyjących z chorobą, więc chorobowość rośnie.
d: Imigracja chorych dodaje przypadki do populacji, więc chorobowość rośnie.
e: Raportowanie wszystkich przypadków poprawia wykrywalność i podnosi obserwowaną chorobowość, a nie ją obniża.
PUŁAPKA: Lepsze leczenie przedłużające życie bez wyleczenia paradoksalnie podnosi chorobowość, bo przybywa osób żyjących z chorobą.
KONTRAST:
| Czynnik | Chorobowość rośnie | Chorobowość maleje |
|---|---|---|
| Czas trwania | długi przebieg | krótki przebieg |
| Migracje | napływ chorych, odpływ zdrowych | odpływ chorych, napływ zdrowych |
| Wynik choroby | przeżycie bez wyleczenia | szybki zgon lub wyleczenie |
PROJEKT:
dowód: [nso_strategia__2020 rozdz. 1] „Skalę problemu chorób nowotworowych w polskim społeczeństwie określa liczba nowych zachorowań na nowotwory, liczba zgonów wywołanych tymi chorobami, a także liczba osób żyjących z chorobą nowotworową”
dowód-www: [https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html] „Conversely, low prevalence might indicate low incidence, a rapidly fatal process, or rapid recovery.”
pewność: 3
---
ID: CEM-ZPU1-063
TEMAT: ZPU-04
TYP: SBA
KLUCZ: a
ZASADA: Profilaktyka pierwotna w stomatologii działa przed powstaniem choroby, np. ksylitol, fluor, lakowanie, higiena i dieta.
WYJAŚNIENIE:
**Profilaktyka pierwotna** (I fazy) eliminuje lub ogranicza czynniki ryzyka u osób jeszcze zdrowych. **Ksylitol** w produktach spożywczych zastępuje cukry fermentowalne i hamuje metabolizm bakterii próchnicotwórczych, więc zapobiega powstaniu próchnicy.

Opatrunek leczniczy, odbudowa ubytku i czasowe wypełnienie kanału to leczenie istniejącej choroby (profilaktyka II fazy), a proteza częściowa uzupełnia skutki choroby (III faza).
PIVOT: c | opracowanie i odbudowa ubytku leczy już istniejącą próchnicę
DLACZEGO-NIE:
b: Opatrunek leczniczy na zębie mlecznym to leczenie rozwiniętej próchnicy lub jej powikłań, czyli profilaktyka II fazy.
c: Opracowanie i odbudowa ubytku to leczenie wykrytej próchnicy, które zapobiega jej powikłaniom, czyli profilaktyka II fazy.
d: Czasowe wypełnienie kanału to element leczenia endodontycznego istniejącej choroby miazgi, a nie zapobieganie jej powstaniu.
e: Proteza częściowa przywraca funkcję po utracie zębów, czyli ogranicza skutki choroby: profilaktyka III fazy.
KONTRAST:
| Faza profilaktyki | Cel | Przykład w stomatologii |
|---|---|---|
| I (pierwotna) | zapobieganie powstaniu choroby | ksylitol, fluor, lakowanie, higiena |
| II (wtórna) | wczesne wykrycie i leczenie | badanie, wypełnienie ubytku |
| III | ograniczenie skutków choroby | protetyka, rehabilitacja |
PROJEKT:
dowód: [nso_strategia__2020 rozdz. 2] „Profilaktyka pierwotna nowotworów złośliwych ma na celu ograniczenie lub eliminację czynników ryzyka chorób nowotworowych”
wiedza-ogólna: działanie ksylitolu jako niefermentowalnego zamiennika cukru; podział faz profilaktyki w stomatologii
uwaga: dowód lokalny potwierdza definicję profilaktyki pierwotnej (na przykładzie onkologii); przyporządkowanie przykładów stomatologicznych z wiedzy ogólnej. Pułapka pominięta — wymuszona.
pewność: 2
---
ID: CEM-ZPU1-064
TEMAT: ZPU-03
TYP: SBA
KLUCZ: c
ZASADA: MDR-TB to gruźlica wielolekooporna: oporność co najmniej na izoniazyd i ryfampicynę; XDR-TB to oporność rozszerzona.
WYJAŚNIENIE:
Skrót **MDR-TB** (multidrug-resistant tuberculosis) oznacza **gruźlicę wielolekooporną**, czyli wywołaną prątkami opornymi co najmniej na izoniazyd i ryfampicynę, dwa podstawowe leki przeciwprątkowe.

Taki rozwój oporności wymaga długiego leczenia lekami drugiego rzutu. Rozporządzenie Ministra Zdrowia z 2022 r. o programie pilotażowym leczenia ambulatoryjnego posługuje się skrótem MDR-TB w tym znaczeniu.
PIVOT: b | szeroka (rozszerzona) lekooporność to XDR-TB, nie MDR-TB
DLACZEGO-NIE:
a: MDR nie oznacza metody diagnostycznej; skrót opisuje typ oporności prątków, a nie technikę badania.
b: Szeroka lekooporność (extensively drug-resistant) to XDR-TB, czyli MDR-TB z dodatkową opornością na leki drugiego rzutu.
d: Skrót nie dotyczy izolacji prątków w hodowli; opisuje profil lekooporności szczepu.
e: Mapowanie genetyczne prątków to genotypowanie; MDR odnosi się do oporności na leki, a nie do metody badania DNA.
PUŁAPKA: „Multidrug” tłumaczy się jako „wielolekowa”, a „extensively” jako „szeroka”; MDR i XDR łatwo zamienić.
PROJEKT:
dowód: [mdr_tb_rozp__2022 § 1 i § 2 pkt 3] „Rozporządzenie określa program pilotażowy leczenia gruźlicy wielolekoopornej w warunkach ambulatoryjnych … MDR-TB – gruźlicę wielolekooporną”
wiedza-ogólna: definicja WHO MDR-TB (oporność co najmniej na izoniazyd i ryfampicynę) i XDR-TB
pewność: 3
---
ID: CEM-ZPU1-065
TEMAT: ZPU-04
TYP: SBA
KLUCZ: a
ZASADA: Prewencja wtórna to wczesne wykrycie choroby (badania przesiewowe) i powstrzymanie jej rozwoju.
WYJAŚNIENIE:
**Prewencja wtórna** działa, gdy proces chorobowy już się zaczął, często bezobjawowo. Jej celem jest **powstrzymanie rozwoju choroby przez wczesne wykrycie**, np. w badaniach przesiewowych, i szybkie leczenie.

Zapobieganie skutkom przebytej choroby i nawrotom to prewencja III fazy, a przeciwdziałanie szkodliwym warunkom przed zachorowaniem to prewencja pierwotna.
PIVOT: b | zapobieganie skutkom przebytej choroby i nawrotom to prewencja III fazy
DLACZEGO-NIE:
b: Zapobieganie skutkom przebytej choroby, nawrotom i ponownej hospitalizacji to prewencja III fazy (trzeciorzędowa).
c: Przeciwdziałanie szkodliwym warunkom, zanim wywołają chorobę, to prewencja pierwotna.
d: Wzmacnianie pozytywnego potencjału zdrowia to promocja zdrowia, a nie prewencja wtórna.
e: Współkształtowanie zdrowia i środowiska życia to zadanie promocji zdrowia i polityki zdrowotnej, a nie wczesne wykrywanie choroby.
PUŁAPKA: W potocznym ujęciu „wtórna” kojarzy się z zapobieganiem nawrotom; w klasyfikacji faz to zadanie prewencji III fazy.
PROJEKT:
dowód: [nso_strategia__2020 rozdz. „Cele”] „prewencja wtórna – Poprawa skuteczności profilaktyki wtórnej. Wskazane działania służą podniesieniu skuteczności badań przesiewowych”
pewność: 3
---
ID: CEM-ZPU1-066
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: Preferencje, opinie i postawy społeczności rozpoznaje się badaniami sondażowymi; rejestry i statystyki opisują stan zdrowia.
WYJAŚNIENIE:
Preferencje społeczności to opinie, oczekiwania i postawy ludzi, więc trzeba o nie zapytać samych zainteresowanych. Służą do tego **badania sondażowe** (ankiety, wywiady, badania opinii publicznej).

Rejestry medyczne, chorobowość szpitalna, statystyki zgonów GUS i sprawozdania NFZ to dane obiektywne o stanie zdrowia i działaniu systemu. Pokazują potrzeby zdrowotne, ale nie mówią, czego społeczność oczekuje.
PIVOT: b | sprawozdania NFZ opisują realizację świadczeń, nie oczekiwania mieszkańców
DLACZEGO-NIE:
a: Rejestry medyczne gromadzą dane o rozpoznaniach i leczeniu, czyli o potrzebach zdrowotnych, a nie o preferencjach mieszkańców.
b: Sprawozdania z działalności NFZ opisują finansowanie i liczbę świadczeń, a nie oczekiwania i opinie społeczności.
d: Chorobowość szpitalna opisuje strukturę hospitalizacji, a nie poglądy i preferencje ludności.
e: Statystyki GUS o zgonach mierzą umieralność, a nie preferencje społeczności.
PROJEKT:
dowód: [polityka_seniorzy__2018 rozdz. II.4] „Większość badań opinii publicznej prowadzonych w ostatnich latach wskazuje na deklarowany wysoki szacunek wobec osób”
wiedza-ogólna: badania sondażowe jako metoda rozpoznawania preferencji społeczności w zdrowiu publicznym opartym na dowodach
uwaga: dowód lokalny ilustruje, że sondaż mierzy deklaracje i postawy. Pułapka pominięta — wymuszona.
pewność: 2
---
ID: CEM-ZPU1-067
TEMAT: ZPU-02
TYP: T-OCEN
KLUCZ: d
ZASADA: Chorobowość rośnie, gdy chorzy pozostają w populacji lub ubywa zdrowych; zgony, wyzdrowienia i odpływ chorych ją obniżają.
WYJAŚNIENIE: Chorobowość to odsetek osób żyjących z chorobą; rośnie, gdy rośnie licznik lub maleje mianownik bez utraty chorych.
STWIERDZENIA:
1 | F | Duża śmiertelność chorych | Zgon usuwa chorego z puli istniejących przypadków, więc wysoka śmiertelność chorobowość obniża. | Wysoka liczba zgonów wśród chorych zmniejsza chorobowość.
2 | F | Emigracja chorych | Wyjazd chorych zmniejsza licznik, czyli liczbę istniejących przypadków w populacji. | Emigracja chorych zmniejsza chorobowość.
3 | P | Emigracja zdrowych | Wyjazd osób zdrowych zmniejsza mianownik przy niezmienionej liczbie chorych, więc odsetek chorych rośnie.
4 | F | Wzrost odsetka wyzdrowień | Wyleczeni przestają być przypadkami; częstsze wyzdrowienia skracają czas trwania choroby i obniżają chorobowość. | Zwiększenie wskaźnika wyzdrowień zmniejsza chorobowość.
PIVOT: 3 | odpływ zdrowych zmniejsza mianownik, więc odsetek chorych rośnie
PUŁAPKA: Emigracja chorych i emigracja zdrowych działają przeciwnie: odpływ chorych obniża chorobowość, odpływ zdrowych ją podnosi.
PROJEKT:
dowód: [nso_strategia__2020 rozdz. 1] „Skalę problemu chorób nowotworowych w polskim społeczeństwie określa liczba nowych zachorowań na nowotwory, liczba zgonów wywołanych tymi chorobami, a także liczba osób żyjących z chorobą nowotworową”
dowód-www: [https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html] „Conversely, low prevalence might indicate low incidence, a rapidly fatal process, or rapid recovery.”
wiedza-ogólna: wpływ migracji chorych i zdrowych na chorobowość (klasyczny schemat czynników zwiększających i zmniejszających chorobowość, WHO Basic Epidemiology)
pewność: 3
---
ID: CEM-ZPU1-068
TEMAT: ZPU-05
TYP: SBA
KLUCZ: b
ZASADA: Starzenie się społeczeństwa zwiększa liczbę osób korzystających z opieki medycznej i obciążenie systemu ochrony zdrowia.
WYJAŚNIENIE:
Osoby starsze częściej chorują przewlekle i mają wielochorobowość, więc **starzenie się społeczeństwa** zwiększa **liczbę osób korzystających z opieki medycznej** i koszty świadczeń w ryzyku choroby.

Jednocześnie rośnie współczynnik obciążenia demograficznego osobami starszymi, a liczba osób w wieku produkcyjnym finansujących system maleje.
PIVOT: a | obciążenie demograficzne osobami starszymi przy starzeniu rośnie, a nie maleje
DLACZEGO-NIE:
a: Przy starzeniu się ludności współczynnik obciążenia demograficznego osobami starszymi rośnie, a nie maleje.
c: Starzenie się społeczeństwa wynika m.in. z niskiej dzietności; nie zwiększa współczynnika dzietności.
d: Powszechność i równość dostępu to zasada organizacji systemu, a nie skutek starzenia się, które dostęp raczej utrudnia.
e: Starzenie się społeczeństwa towarzyszy wydłużaniu, a nie skracaniu przeciętnego dalszego trwania życia.
PROJEKT:
dowód: [polityka_seniorzy__2018 rozdz. IV] „Dane te jednoznacznie wskazują na zwiększające się potrzeby w zakresie profilaktyki i ochrony zdrowia”
dowód: [strategia_demograficzna__2022 rozdz. 1] „Współczynnik obciążenia demograficznego osobami starszymi – stosunek liczby osób w wieku poprodukcyjnym do liczby osób w wieku produkcyjnym”
pewność: 3
uwaga: Pułapka pominięta — wymuszona.
---
ID: CEM-ZPU1-069
TEMAT: ZPU-04
TYP: SBA
KLUCZ: b
ZASADA: Profilaktyka III fazy w stomatologii ogranicza skutki przebytej choroby, przede wszystkim przez leczenie protetyczne.
WYJAŚNIENIE:
**Profilaktyka III fazy** zapobiega następstwom i powikłaniom choroby, która już spowodowała uszkodzenie. Po utracie zębów **protetyka** odtwarza funkcję żucia, mowy i estetykę oraz chroni przed wtórnymi zaburzeniami narządu żucia.

Higiena, dieta i fluorowanie wody to profilaktyka pierwotna, a badanie stanu jamy ustnej służy wczesnemu wykryciu choroby, czyli profilaktyce wtórnej.
PIVOT: a | badanie jamy ustnej to wczesne wykrycie choroby, czyli II faza
DLACZEGO-NIE:
a: Badanie stanu jamy ustnej służy wczesnemu wykryciu próchnicy i innych chorób, czyli profilaktyce II fazy.
c: Higiena jamy ustnej zapobiega powstaniu próchnicy i chorób przyzębia, więc to profilaktyka pierwotna.
d: Dbałość o dietę ogranicza czynnik ryzyka próchnicy przed zachorowaniem, czyli profilaktyka pierwotna.
e: Fluorowanie wody to populacyjna metoda profilaktyki pierwotnej, działająca przed powstaniem próchnicy.
PROJEKT:
dowód: [polityka_seniorzy__2018 rozdz. IV] „Kompleksowa rehabilitacja zapobiega skutkom wynikającym z uszkodzenia poszczególnych struktur naszego ciała i zwiększa możliwości funkcjonalne”
wiedza-ogólna: przyporządkowanie protetyki do profilaktyki III fazy w stomatologii
uwaga: dowód lokalny potwierdza istotę profilaktyki III fazy (zapobieganie skutkom uszkodzenia, przywracanie funkcji). Pułapka pominięta — wymuszona.
pewność: 2
---
ID: CEM-ZPU1-070
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: W koncepcji pól zdrowia Lalonde’a styl życia odpowiada za ok. 50% zdrowia, środowisko za ok. 20%, geny za ok. 16–20%, opieka za ok. 10%.
WYJAŚNIENIE:
Według koncepcji pól zdrowia **M. Lalonde’a** (1974) **styl życia** determinuje zdrowie w **ok. 50–53%**. Jest to największy z czterech czynników.

Dalej plasują się środowisko (ok. 20–21%), czynniki biologiczne (ok. 16–20%) i opieka zdrowotna (ok. 7–10%). Wniosek praktyczny: największe efekty daje promocja zdrowia i zmiana zachowań.
PIVOT: b | ok. 20–25% to udział środowiska, nie stylu życia
DLACZEGO-NIE:
a: Do 15% to rząd udziału opieki zdrowotnej (7–10%), najmniejszego z pól zdrowia, a nie stylu życia.
b: Około 20–25% odpowiada udziałowi środowiska; styl życia ma ok. dwukrotnie większy wpływ.
d: Około 70% przekracza udział stylu życia, który wynosi ok. 50–53%.
e: Ponad 80% nie odpowiada żadnemu z pól zdrowia; styl życia to ok. połowa uwarunkowań.
PUŁAPKA: Często myli się udział stylu życia z udziałem środowiska; kolejność: styl życia, środowisko, geny, opieka zdrowotna.
PROJEKT:
dowód: [polityka_seniorzy__2018 rozdz. IV] „Zgodnie z koncepcją Marca Lalonda styl życia determinuje stan zdrowia aż w 50–53%, środowisko – w 20–21%, czynniki genetyczne – w 16–20% i opieka zdrowotna – 7–10%”
pewność: 3
---
ID: CEM-ZPU1-071
TEMAT: ZPU-01
TYP: SBA
KLUCZ: a
ZASADA: W koncepcji Lalonde’a najmniejszy wpływ na zdrowie ma system opieki zdrowotnej (ok. 10%).
WYJAŚNIENIE:
W koncepcji pól zdrowia **M. Lalonde’a** udział czynników jest nierówny. Najmniejszy wpływ ma **system opieki zdrowotnej – ok. 7–10%**.

Styl życia odpowiada za ok. 50–53%, środowisko za ok. 20–21%, a czynniki biologiczne za ok. 16–20%. Stąd wniosek, że inwestycje wyłącznie w leczenie dają mniejszy zysk zdrowotny niż promocja zdrowia.
PIVOT: b | czynniki biologiczne (16–20%) są trzecie, ale wciąż przed opieką zdrowotną
DLACZEGO-NIE:
b: Czynniki biologiczne odpowiadają za ok. 16–20%, czyli wyraźnie więcej niż opieka zdrowotna.
c: Styl życia ma największy wpływ na zdrowie, ok. 50–53%.
d: Środowisko odpowiada za ok. 20–21%, czyli jest drugim co do wagi polem zdrowia.
e: Wpływ pól zdrowia jest zróżnicowany: od ok. 50% (styl życia) do ok. 10% (opieka zdrowotna).
PUŁAPKA: Intuicyjnie leczenie wydaje się najważniejsze dla zdrowia, a w modelu Lalonde’a ma najmniejszy udział.
PROJEKT:
dowód: [polityka_seniorzy__2018 rozdz. IV] „Zgodnie z koncepcją Marca Lalonda styl życia determinuje stan zdrowia aż w 50–53%, środowisko – w 20–21%, czynniki genetyczne – w 16–20% i opieka zdrowotna – 7–10%”
pewność: 3
---
ID: CEM-ZPU1-072
TEMAT: ZPU-02
TYP: SBA
KLUCZ: b
ZASADA: Chorobowość jest wysoka, gdy choroba trwa długo, a chorzy żyją z nią latami bez wyleczenia.
WYJAŚNIENIE:
**Chorobowość** zależy od zapadalności i **czasu trwania choroby**. Choroba o **długim okresie trwania** (np. przewlekła) kumuluje przypadki w populacji, więc przy tej samej zapadalności daje wyższą chorobowość.

Ciężki przebieg z licznymi zgonami, mała liczba nowych przypadków i odpływ chorych zmniejszają liczbę istniejących przypadków.
PIVOT: c | zgony usuwają chorych z puli przypadków, więc ciężki przebieg chorobowość obniża
DLACZEGO-NIE:
a: Krótki okres trwania choroby szybko usuwa chorych z puli przypadków, więc chorobowość maleje.
c: Ciężki przebieg z dużą liczbą zgonów skraca czas trwania choroby i zmniejsza chorobowość.
d: Mała liczba nowych przypadków to niska zapadalność, która obniża chorobowość.
e: Emigracja chorych zmniejsza liczbę istniejących przypadków w populacji, więc chorobowość maleje.
PUŁAPKA: Ciężka choroba wydaje się zwiększać obciążenie, ale wysoka śmiertelność skraca czas trwania i obniża chorobowość.
PROJEKT:
dowód: [nso_strategia__2020 rozdz. 1] „Skalę problemu chorób nowotworowych w polskim społeczeństwie określa liczba nowych zachorowań na nowotwory, liczba zgonów wywołanych tymi chorobami, a także liczba osób żyjących z chorobą nowotworową”
dowód-www: [https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html] „High prevalence of a disease within a population might reflect high incidence or prolonged survival without cure or both.”
pewność: 3
---

```

[attachment: zpu3.txt]

## Assistant

_[Claude used Bash]_

Paczka bioetyki cz. 3 jest gotowa (28 pytań). Cytaty z KEL w niej, w cz. 4 i w cz. 5 sprawdziłem dosłownie z lokalnym tekstem KEL. Z 88 cytatów wszystkie się zgadzają, żaden nie został przekręcony przez pobieranie stron. W cz. 2 automat nie wyłapał żadnego cytatu z KEL, więc sprawdzę ją przy scalaniu.

Pisarze skończyli 14 z 17 paczek. Jeszcze pracują nad trzema paczkami ZP (1, 3, 4), trzema z ratunkowej (1–3) i bioetyką cz. 1.

## Assistant

Bioetyka cz. 2 jest poprawiona. Wszystkie cytaty z KEL w tej paczce sprawdziłem teraz dosłownie z lokalnym tekstem, więc zaległą kontrolę uzupełniłem.

Przy okazji pisarz znalazł prawdziwą zmianę w treści. W BIO1-055 nowy KEL (art. 19) nie zawiera już zakazu sprzeciwu wobec konsultacji. Zostaje tylko obowiązek umożliwienia konsultacji na życzenie pacjenta. Dlatego ostatnie zdanie wyjaśnienia mówi teraz, że ta norma się zmieniła, a nie że się utrzymała.

Gotowych jest 15 z 17 paczek pisarzy. Jeszcze pracują nad zdrowiem publicznym cz. 1, 3 i 4, ratunkową cz. 1–3 i bioetyką cz. 1.

## Assistant

Ratunkowa cz. 3 jest gotowa (30 pytań). Gotowych jest 16 z 17 paczek, w tym wszystkie z orzecznictwa i bioetyki od cz. 2 do cz. 5. Nadal pracują pisarze ZP cz. 1, 3 i 4, ratunkowej cz. 1 i 2 oraz bioetyki cz. 1.

Ta paczka wnosi dwa nowe zgłoszenia wad treści CEM:

- **MRA1-074 (oparzenia):** prawdziwe są stwierdzenia 1, 3 i 5, ale żaden zestaw w opcjach ich nie obejmuje. Zapisałem je jako pytanie jednokrotnego wyboru ze sporem klucza.
- **MRA1-079 (anafilaksja po ukąszeniu):** opcja uznana za klucz dopuszcza dożylny bolus adrenaliny 0,5 mg. To dyskusyjne.

Pisarz cytuje w kilku miejscach Wikipedię i MSD Manual, bo pełne wytyczne ERC są za paywallem. Te pytania mogą trafić na listę do recenzji klinicznej.

## Assistant

Bioetyka cz. 1 jest gotowa (28 pytań, wszystkie 45 cytatów potwierdzone), więc bioetyka i orzecznictwo są skończone w całości. Pisarze pracują jeszcze nad trzema paczkami ZP (1, 3, 4) i dwiema paczkami ratunkowej (1, 2).

W BIO1-010 spór jest oznaczony jako mocny: chodzi o ujawnienie informacji o zmarłym pacjencie przy sprzeciwie osoby bliskiej. W dacie bazy taki spór rozstrzyga sąd, dlatego klucz to D. Ślepy rozwiązujący doszedł do tego samego, niezależnie od pisarza. Pytanie i tak trafi na listę do recenzji.

## Assistant

Ratunkowa cz. 2 jest gotowa: 30 pytań, w tym zapis EKG w MRA1-049 (migotanie komór, klucz to defibrylacja). Gotowe są wszystkie paczki z bioetyki i orzecznictwa oraz ratunkowa cz. 2–5. Zostały 4 paczki: ZP 1, 3 i 4 oraz ratunkowa cz. 1.

Uwagi z tej paczki do raportu:

- **MRA1-045:** od ERC 2010 leków w NZK nie podaje się dotchawiczo. Klucz zostaje według oczekiwań CEM, a w wyjaśnieniu jest zdanie o obecnych wytycznych.
- **MRA1-051 i MRA1-059 (miejsce nakłucia odmy prężnej):** klucz według ERC 2015 i ATLS 9 to II międzyżebrze. W wyjaśnieniu jest dopisek, że ATLS 10 zaleca u dorosłych IV–V międzyżebrze.
- **Cytaty z wytycznych w ratunkowej:** pochodzą głównie z polskich tłumaczeń ERC na stronie PRC. Narzędzie sprawdzające nie potwierdzało ich słowo w słowo, w przeciwieństwie do cytatów z ustaw i KEL. Zaznaczę to w raporcie jako ryzyko.

## Assistant

Zdrowie publiczne cz. 3 jest gotowe: 29 pytań, 0 błędów, wszystkie mają dowód. Gotowych jest 14 z 17 paczek. Zostały jeszcze ZP 1 i 4 oraz ratunkowa cz. 1.

ZPU2-001 obaj, pisarz i ślepy rozwiązujący, uznali za wadę treści CEM. Opis w trzonie pasuje do profilaktyki III fazy, a takiej opcji nie ma. Klucz to „wtórna” jako najbliższa obronna odpowiedź. Pytanie ma pewność 1 i trafi na listę do recenzji.

## Assistant

**Claude created `zpu4.txt`**

```
ID: CEM-ZPU2-006
TEMAT: ZPU-01
TYP: SBA
KLUCZ: b
ZASADA: Narodowy Program Zdrowia to główny dokument strategiczny zdrowia publicznego, określany rozporządzeniem Rady Ministrów.
WYJAŚNIENIE:
Pytanie dotyczy dokumentu nadrzędnego dla całego zdrowia publicznego, a nie programu dla jednej grupy chorób. Takim dokumentem jest **Narodowy Program Zdrowia** (NPZ).

Art. 9 ustawy o zdrowiu publicznym określa NPZ jako dokument ustanawiany w celu realizacji polityki zdrowia publicznego; zawiera on **cel strategiczny** i cele operacyjne na okres nie krótszy niż 5 lat. Programy chorobowe (onkologiczny, kardiologiczny, transplantacyjny) są programami celowymi o węższym zakresie.
PIVOT: a | program jednej grupy chorób vs dokument obejmujący całe zdrowie publiczne
DLACZEGO-NIE:
a: Program zwalczania chorób nowotworowych dotyczy jednej grupy chorób, więc nie jest dokumentem strategicznym całego zdrowia publicznego.
c: Program medycyny transplantacyjnej obejmuje wąską dziedzinę leczenia, a nie całość zdrowia publicznego.
d: Program chorób układu sercowo-naczyniowego jest programem celowym dla jednej grupy schorzeń.
e: Program dotyczący przewlekłych chorób płuc obejmuje jedną grupę chorób, a nie całe zdrowie publiczne.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 9 ust. 1] „jest dokumentem ustanawianym w celu realizacji polityki zdrowia publicznego i opiera się na współdziałaniu organów administracji rządowej”
pewność: 3
uwaga: Pułapka pominięta — dystraktory to oczywiste programy celowe.
---
ID: CEM-ZPU2-007
TEMAT: ZPU-02
TYP: SBA
KLUCZ: c
ZASADA: Współczynnik śmiertelności to odsetek zgonów wśród chorych na daną chorobę, więc mierzy ciężkość jej przebiegu.
WYJAŚNIENIE:
**Współczynnik śmiertelności** odnosi liczbę zgonów z powodu choroby do liczby chorych na tę chorobę. Mianownikiem są chorzy, a nie cała populacja, więc wskaźnik mówi, jak często choroba kończy się zgonem, czyli o **ciężkości przebiegu**.

Negatywną miarą stanu zdrowia całej populacji jest współczynnik umieralności (zgony w przeliczeniu na liczbę ludności). Pomylenie śmiertelności z umieralnością to najczęstszy błąd w tym temacie.
PIVOT: a | mianownik: chorzy (śmiertelność) vs cała populacja (umieralność)
DLACZEGO-NIE:
a: Podstawowym negatywnym miernikiem zdrowia populacji jest umieralność, liczona na całą ludność, a nie na chorych.
b: Lokalną sytuację epidemiologiczną opisują zapadalność i chorobowość, a śmiertelność charakteryzuje samą chorobę.
d: Śmiertelność bywa pośrednio zależna od leczenia, ale z definicji mierzy ciężkość choroby, a nie poziom opieki zdrowotnej.
e: Wartość wskaźnika wynika z przebiegu choroby u chorych, a nie z poziomu wiedzy o zdrowiu w społeczeństwie.
KONTRAST:
| Cecha | Śmiertelność | Umieralność |
|---|---|---|
| Mianownik | chorzy na daną chorobę | cała populacja |
| Co mierzy | ciężkość przebiegu choroby | obciążenie populacji zgonami |
PROJEKT:
dowód-www: [https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section3.html] „The case-fatality rate is the proportion of persons with a particular condition (cases) who die from that condition.”
dowód-www: [https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section3.html] „It is a measure of the severity of the condition.”
pewność: 3
---
ID: CEM-ZPU2-008
TEMAT: ZPU-01
TYP: SBA
KLUCZ: d
ZASADA: Na rzecz indywidualnych osób zdrowie publiczne zapewnia szczepienia, skrining i czynne poradnictwo dla grup wysokiego ryzyka.
WYJAŚNIENIE:
Pytanie oddziela zadania zdrowia publicznego w **wymiarze indywidualnym** od zadań w wymiarze zbiorowym. Do indywidualnych należy objęcie grup wysokiego ryzyka badaniami przesiewowymi i **czynnym poradnictwem**, obok dostępu do szczepień i bezpłatnego leczenia wybranych chorób o znaczeniu społecznym.

Pozostałe zadania dotyczą społeczeństwa jako całości: nadzoru nad środowiskiem i epidemiologią, promocji zdrowia, regulacji prawnych i oceny jakości systemu. Ich adresatem jest populacja, a nie konkretna osoba.
PIVOT: b | adresat działania: osoba z grupy ryzyka vs społeczeństwo jako całość
DLACZEGO-NIE:
a: Identyfikacja i zwalczanie zagrożeń w środowisku, żywności i wodzie chroni całą populację, więc to funkcja zbiorowa.
b: Promocja zdrowia i organizacja współuczestnictwa społeczeństwa to działania skierowane do zbiorowości, a nie do pojedynczych osób.
c: Ocena jakości świadczeń i zagadnienia prawne dotyczą systemu ochrony zdrowia, a nie indywidualnych osób.
e: Nadzór epidemiologiczny i kontrola laboratoryjna chorób zakaźnych chronią społeczeństwo jako całość.
PROJEKT:
dowód-www: [https://termedia.pl/pobierz/bfee40db3f21e19145adfb1ec98c9dde] „Objęcie badaniami skriningowymi i czynnym poradnictwem grup wysokiego ryzyka zachorowania na wybrane choroby o znaczeniu społecznym”
pewność: 2
uwaga: podział zadań na wymiar zbiorowy i indywidualny wg opracowania O. Partyki (Zadania zdrowia publicznego w strukturze systemu opieki zdrowotnej).
---
ID: CEM-ZPU2-009
TEMAT: ZPU-01
TYP: SBA
KLUCZ: a
ZASADA: Działania zdrowia publicznego są zbiorowe: dotyczą determinant zdrowia, na które pojedyncza osoba nie ma wpływu.
WYJAŚNIENIE:
Stwierdzenie fałszywe łączy sprzeczne elementy: działania **indywidualne** i determinanty, które nie poddają się zabiegom jednostki. Zdrowie publiczne to **działania zbiorowe**, organizowane przez społeczeństwo właśnie dlatego, że pojedyncza osoba nie zmieni np. jakości wody, powietrza czy przepisów.

Pozostałe wymiary są trafne: realizacja poza strukturami nastawionymi na zysk, nastawienie na problemy środowiska społecznego, koncentracja na problemach rozpowszechnionych lub ważnych oraz zasada maksymalizacji efektu zdrowotnego przy minimalnym koszcie.
PIVOT: e | maksymalizacja efektu za minimalną cenę brzmi rynkowo, ale jest trafną zasadą efektywności
DLACZEGO-NIE:
b: Trafne: zdrowie publiczne realizują głównie instytucje publiczne i organizacje niedziałające dla zysku.
c: Trafne: świadczenia zdrowia publicznego są nastawione na problemy środowiska społecznego, a nie pojedynczego pacjenta.
d: Trafne: priorytet mają problemy szczególnie rozpowszechnione lub uznane w danym społeczeństwie za szczególnie ważne.
e: Trafne: przy ograniczonych środkach działania zdrowia publicznego podlegają zasadzie efektywności kosztowej przy akceptowanej jakości.
PROJEKT:
dowód-www: [https://www.fph.org.uk/what-is-public-health/] „through the organised efforts of society.”
wiedza-ogólna: wymiary zdrowia publicznego wg C. Włodarczyka (działania zbiorowe, niekomercyjne, nastawione na determinanty niepoddające się działaniom jednostki); tekstu pierwotnego nie odnaleziono online
pewność: 2
---
ID: CEM-ZPU2-010
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: Model Siemaszki to finansowanie wyłącznie z budżetu centralnego i centralne planowanie całej opieki zdrowotnej.
WYJAŚNIENIE:
Finansowanie **wyłącznie z budżetu centralnego** połączone z **centralnym planowaniem** inwestycji i leczenia to cechy **modelu Siemaszki**, stosowanego w ZSRR i krajach bloku wschodniego, w tym w PRL. Placówki są państwowe, a dostęp do świadczeń bezpłatny.

Model Beveridge’a także opiera się na podatkach, ale w narodowej służbie zdrowia część zadań planują i finansują struktury regionalne, a obok działa sektor prywatny. Model Bismarcka finansują obowiązkowe składki ubezpieczeniowe.
PIVOT: a | podatki z pełnym centralnym planowaniem (Siemaszko) vs narodowa służba zdrowia z decentralizacją (Beveridge)
DLACZEGO-NIE:
a: Model Beveridge’a finansuje się z podatków, ale bez pełnego centralnego planowania i z dopuszczeniem sektora prywatnego.
b: Model Bismarcka opiera się na obowiązkowych składkach ubezpieczenia zdrowotnego, a nie na budżecie państwa.
d: Model wolnorynkowy finansują prywatne ubezpieczenia i opłaty pacjentów, bez centralnego planowania.
e: Model oparty na pomocy publicznej finansuje z budżetu tylko opiekę nad najuboższymi, a nie cały system.
KONTRAST:
| Model | Źródło finansowania | Organizacja |
|---|---|---|
| Siemaszki | wyłącznie budżet centralny | centralne planowanie, placówki państwowe |
| Beveridge’a | podatki | narodowa służba zdrowia, część decentralizacji |
| Bismarcka | składki ubezpieczeniowe | kasy chorych, wielu świadczeniodawców |
PROJEKT:
dowód-www: [https://contemporaryeconomy.ug.edu.pl/wp-content/uploads/2014/04/6.Finansowanie-systemu-ochrony-zdrowia_WG_1_2014_ZE.pdf] „Jedynym źródłem finansowania jest budżet państwa, Zakłady Opieki Zdrowotnej są państwowe”
dowód-www: [https://contemporaryeconomy.ug.edu.pl/wp-content/uploads/2014/04/6.Finansowanie-systemu-ochrony-zdrowia_WG_1_2014_ZE.pdf] „silna centralizacja i budżetowe finansowanie”
pewność: 2
---
ID: CEM-ZPU2-011
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: Ustawa o zdrowiu publicznym przewiduje edukację zdrowotną dla różnych grup społeczeństwa, a nie wyłącznie dla grup wysokiego ryzyka.
WYJAŚNIENIE:
Art. 2 pkt 2 ustawy o zdrowiu publicznym obejmuje **edukację zdrowotną dostosowaną do potrzeb różnych grup społeczeństwa**, w szczególności dzieci, młodzieży i osób starszych. Zawężenie do grup wysokiego ryzyka (**wyłącznie**) czyni to brzmienie sprzecznym z ustawą.

Pozostałe zadania art. 2 wymienia niemal dosłownie: monitorowanie stanu zdrowia (pkt 1), działania wobec zagrożeń w środowisku (pkt 5), analiza adekwatności i efektywności świadczeń (pkt 6) oraz ograniczanie nierówności w zdrowiu (pkt 9).
PIVOT: b | ograniczanie nierówności to zadanie ustawowe (art. 2 pkt 9), choć brzmi jak cel polityki społecznej
DLACZEGO-NIE:
a: Należy: monitorowanie i ocena stanu zdrowia społeczeństwa, zagrożeń i jakości życia to zadanie z art. 2 pkt 1.
b: Należy: ograniczanie nierówności w zdrowiu wynikających z uwarunkowań społeczno-ekonomicznych wymienia art. 2 pkt 9.
d: Należy: rozpoznawanie i ograniczanie zagrożeń w środowisku zamieszkania, nauki i pracy to zadanie z art. 2 pkt 5.
e: Należy: analiza adekwatności i efektywności świadczeń wobec potrzeb zdrowotnych to zadanie z art. 2 pkt 6.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2 pkt 2] „edukację zdrowotną dostosowaną do potrzeb różnych grup społeczeństwa, w szczególności dzieci, młodzieży i osób starszych”
dowód: [zdrowie_publiczne__2023 art. 2 pkt 9] „ograniczanie nierówności w zdrowiu wynikających z uwarunkowań społeczno-ekonomicznych”
pewność: 3
---
ID: CEM-ZPU2-012
TEMAT: ZPU-05
TYP: SBA
KLUCZ: a
ZASADA: Struktura progresywna to przewaga osób w wieku przedprodukcyjnym i mały udział osób w wieku poprodukcyjnym.
WYJAŚNIENIE:
Duży udział dzieci i młodzieży przy małym udziale osób starszych oznacza **strukturę progresywną**. Piramida wieku ma szeroką podstawę i wąski wierzchołek, co wynika z wysokiej liczby urodzeń; taka populacja rośnie.

W strukturze regresywnej proporcje są odwrotne: niska rozrodczość daje wąską podstawę i rosnący udział osób w wieku poprodukcyjnym. W strukturze stacjonarnej (zastojowej) udziały kolejnych grup wieku są zbliżone, a piramida przypomina prostokąt.
PIVOT: c | przewaga młodych (progresywna) vs przewaga starszych (regresywna)
DLACZEGO-NIE:
b: Struktura stacjonarna ma wyrównane udziały grup wieku, bez wyraźnej przewagi osób w wieku przedprodukcyjnym.
c: Struktura regresywna oznacza odwrotny układ: mały udział osób w wieku przedprodukcyjnym i duży w poprodukcyjnym.
d: Typ stacjonarno-progresywny opisuje stan przejściowy, a nie wyraźną dominację osób w wieku przedprodukcyjnym.
e: Typ regresywno-progresywny nie opisuje populacji z dominacją młodych i niskim udziałem osób starszych.
KONTRAST:
| Typ | Podstawa piramidy | Udział osób starszych |
|---|---|---|
| progresywny | szeroka, dużo urodzeń | mały |
| stacjonarny | zbliżona do wyższych grup | umiarkowany |
| regresywny | wąska, mało urodzeń | duży |
PROJEKT:
dowód-www: [https://zpe.gov.pl/a/biologiczna-struktura-ludnosci-polski/Dr2yCmsWh] „piramida progresywna, szeroka podstawa, duża liczba urodzeń”
dowód-www: [https://zpe.gov.pl/a/biologiczna-struktura-ludnosci-polski/Dr2yCmsWh] „piramida regresywna, wąska podstawa, niska liczba urodzeń”
pewność: 2
---
ID: CEM-ZPU2-013
TEMAT: ZPU-04
TYP: SBA
KLUCZ: e
ZASADA: Skrining wymaga choroby istotnej dla życia, akceptowanego leczenia, okresu bezobjawowego i częstości uzasadniającej koszty.
WYJAŚNIENIE:
Wszystkie cztery stwierdzenia to kryteria Frame’a i Carlsona: choroba ma **znaczący wpływ na długość lub jakość życia**, istnieją **akceptowane metody leczenia**, występuje okres bezobjawowy, w którym wykrycie i leczenie zmniejsza chorobowość i śmiertelność, a zachorowalność uzasadnia koszty badań. Żadna para nie jest więc pełna.

Para obejmująca wpływ na długość lub jakość życia oraz dostępność leczenia odpowiada dwóm pierwszym, podstawowym kryteriom listy Frame’a i Carlsona. Program przesiewowy wymaga jednak spełnienia wszystkich czterech warunków.
PIVOT: c | okres bezobjawowy i wpływ na życie też są kryteriami; każda para pomija dwa warunki
DLACZEGO-NIE:
a: Okres bezobjawowy i dostępne leczenie są kryteriami skriningu, ale para pomija wpływ choroby na życie i jej częstość.
b: Okres bezobjawowy i wystarczająca zachorowalność są kryteriami, ale para pomija leczenie i znaczenie choroby.
c: Okres bezobjawowy i wpływ na długość lub jakość życia są kryteriami, ale para pomija dostępność leczenia i częstość.
d: Dostępne leczenie i wystarczająca zachorowalność są kryteriami, ale para pomija okres bezobjawowy i znaczenie choroby.
PROJEKT:
dowód-www: [https://cdn.mdedge.com/files/s3fs-public/jfp-archived-issues/1975_volume_2/JFP_1975-08_v2_i4_a-critical-review-of-periodic-health-scr.pdf] „The disease must have a significant effect on quality or quantity of life.”
dowód-www: [https://cdn.mdedge.com/files/s3fs-public/jfp-archived-issues/1975_volume_2/JFP_1975-08_v2_i4_a-critical-review-of-periodic-health-scr.pdf] „Acceptable methods of treatment must be available.”
dowód-www: [https://cdn.mdedge.com/files/s3fs-public/jfp-archived-issues/1975_volume_2/JFP_1975-08_v2_i4_a-critical-review-of-periodic-health-scr.pdf] „The incidence of the condition must be sufficient to justify the cost of screening.”
pewność: 1
spór-klucza: [siła: wysoka] wszystkie cztery stwierdzenia są kryteriami Frame’a i Carlsona (1975), więc każda para jest niepełna; wybrano parę odpowiadającą dwóm pierwszym kryteriom listy (wpływ na życie, akceptowane leczenie), klucz CEM nieznany.
treść: brak zestawu obejmującego wszystkie cztery prawdziwe kryteria | propozycja: zastąpić jeden z zestawów (np. „2 i 3”) zestawem „1, 2, 3 i 4” i uznać go za klucz
---
ID: CEM-ZPU2-014
TEMAT: ZPU-02
TYP: SBA
KLUCZ: a
ZASADA: Randomizacja to losowy przydział uczestników do grupy badanej i kontrolnej.
WYJAŚNIENIE:
**Randomizacja** polega na **losowym** przydziale uczestników do grupy badanej i kontrolnej. O przydziale nie decyduje ani badacz, ani uczestnik, więc znane i nieznane czynniki zakłócające rozkładają się w grupach przypadkowo.

Dobór celowy lub według określonej cechy (wiek, płeć) to dopasowanie (matching) albo dobór warstwowy. Takie metody wyrównują tylko wybrane cechy i nie chronią przed błędem selekcji tak jak losowanie.
PIVOT: c | losowanie vs dobieranie według cechy (dopasowanie)
DLACZEGO-NIE:
b: Celowy dobór oznacza decyzję badacza, czyli dokładnie to, czego randomizacja ma uniknąć.
c: Dobór według danej cechy to dopasowanie (matching); randomizacja przydziela uczestników losowo, bez kryterium cechy.
d: Dobór według wieku to dopasowanie pod względem jednej cechy, a nie losowy przydział.
e: Dobór według płci to dopasowanie pod względem jednej cechy, a nie losowy przydział.
PROJEKT:
dowód: [dpk_rozp__2012 § 6 pkt 4] „przestrzega zasad losowego doboru uczestników badania klinicznego do grupy badanej i kontrolnej”
dowód-www: [https://pacjentwbadaniach.abm.gov.pl/pwb/slownik-i-fq/slownik/129,Randomizacja.pdf] „proces polegający na losowym przydzielaniu uczestników badania do grupy z lekiem badanym lub do grupy kontrolnej”
pewność: 3
---
ID: CEM-ZPU2-015
TEMAT: ZPU-02
TYP: SBA
KLUCZ: a
ZASADA: Rozpowszechnienie krótkich, ostrych chorób najlepiej opisuje zapadalność; chorobowość służy chorobom przewlekłym.
WYJAŚNIENIE:
Choroba ostra o ciężkim przebiegu trwa krótko, bo szybko kończy się wyzdrowieniem albo zgonem. Chorobowość (liczba chorych w danym momencie) zależy od zapadalności i **czasu trwania**, więc dla takich chorób jest niska i zaniża ich znaczenie. Rozpowszechnienie lepiej oddaje **zapadalność**, czyli liczba nowych zachorowań w danym okresie.

Chorobowość stosuje się głównie do chorób przewlekłych o długim czasie trwania. Śmiertelność mierzy ciężkość choroby, a nie jej rozpowszechnienie.
PIVOT: b | chorobowość rośnie z czasem trwania choroby; krótki przebieg ją zaniża
DLACZEGO-NIE:
b: Chorobowość zależy od czasu trwania choroby, więc dla krótkich chorób ostrych jest niska; służy głównie chorobom przewlekłym.
c: Śmiertelność mierzy ciężkość przebiegu wśród chorych, a nie rozpowszechnienie choroby w populacji.
d: Współczynnik zgonów opisuje zgony w populacji, a nie liczbę zachorowań.
e: Umieralność proporcjonalna podaje udział danej przyczyny w ogóle zgonów, a nie rozpowszechnienie choroby.
PROJEKT:
dowód-www: [https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section2.html] „Prevalence rather than incidence is often measured for chronic diseases”
wiedza-ogólna: zależność chorobowości od zapadalności i czasu trwania choroby
pewność: 2
---
ID: CEM-ZPU2-016
TEMAT: ZPU-02
TYP: SBA
KLUCZ: d
ZASADA: Porównanie częstości cechy jakościowej (odsetków) między dwiema grupami wymaga testu chi-kwadrat.
WYJAŚNIENIE:
Próchnica w tym badaniu jest **cechą jakościową** (występuje albo nie), a porównuje się jej **częstość** w dwóch grupach (miasto, wieś). Dane tworzą tabelę 2 × 2, a istotność różnicy odsetków ocenia **test chi-kwadrat**.

Test t-Studenta i ANOVA porównują średnie zmiennej ilościowej, a korelacja Pearsona i Spearmana ocenia związek dwóch zmiennych mierzalnych lub porządkowych, a nie różnicę częstości między grupami.
PIVOT: a | porównanie częstości (chi-kwadrat) vs porównanie średnich (t-Studenta)
DLACZEGO-NIE:
a: Test t-Studenta porównuje średnie zmiennej ilościowej w dwóch grupach, a tu porównuje się odsetki dzieci z próchnicą.
b: Korelacja Pearsona ocenia liniowy związek dwóch zmiennych ilościowych, a nie różnicę częstości między grupami.
c: Korelacja Spearmana ocenia związek dwóch zmiennych porządkowych lub ilościowych, a nie różnicę odsetków.
e: ANOVA porównuje średnie zmiennej ilościowej w co najmniej trzech grupach, a tu porównuje się częstości w dwóch.
PROJEKT:
dowód-www: [https://library.roehampton.ac.uk/statistics/testsforrelationships] „The Chi-Square Test for Independence determines whether there is a relationship (association) between categorical variables.”
wiedza-ogólna: dobór testu statystycznego do typu zmiennej
pewność: 2
---
ID: CEM-ZPU2-017
TEMAT: ZPU-02
TYP: SBA
KLUCZ: c
ZASADA: Zależność między dwiema zmiennymi ilościowymi mierzonymi u tych samych osób ocenia analiza korelacji liniowej.
WYJAŚNIENIE:
BMI i czas trwania znieczulenia w minutach to dwie **zmienne ilościowe** mierzone u tych samych osób. Celem jest poznanie **zależności** między nimi, więc właściwa jest **analiza korelacji liniowej** (współczynnik Pearsona, a przy rozkładzie odbiegającym od normalnego Spearmana).

Testy t-Studenta i ANOVA porównują średnie między grupami, test chi-kwadrat porównuje częstości cech jakościowych, a test Shapiro-Wilka sprawdza tylko normalność rozkładu przed wyborem metody.
PIVOT: e | Shapiro-Wilk to test założeń (normalności), a nie metoda odpowiedzi na pytanie badawcze
DLACZEGO-NIE:
a: Test t-Studenta porównuje średnie dwóch grup, a tu nie ma podziału na grupy, tylko dwie zmienne ciągłe.
b: ANOVA porównuje średnie w kilku grupach i nie ocenia związku między dwiema zmiennymi ilościowymi.
d: Test chi-kwadrat analizuje cechy jakościowe w tabeli liczebności, a BMI i czas znieczulenia są ilościowe.
e: Test Shapiro-Wilka sprawdza jedynie normalność rozkładu i nie mierzy zależności między zmiennymi.
PROJEKT:
dowód-www: [https://library.roehampton.ac.uk/statistics/testsforrelationships] „The two test variables are continuous (interval or ratio).”
wiedza-ogólna: zastosowanie korelacji liniowej do dwóch zmiennych ilościowych
pewność: 3

```

[attachment: zpu4.txt]

## Assistant

**Claude created `mra1.txt`**

```
ID: CEM-MRA1-001
TEMAT: MRA-01
TYP: SBA
KLUCZ: c
ZASADA: Świadek nieprzeszkolony w RKO wzywa pomoc i działa według instrukcji dyspozytora, który prowadzi go przez uciskanie klatki piersiowej.
WYJAŚNIENIE:
Trzon dotyczy osoby **nieprzeszkolonej medycznie**. Według ERC 2015 taką osobę instruuje **dyspozytor medyczny**, który przez telefon prowadzi ją przez RKO ograniczoną do uciśnięć do czasu przyjazdu zespołu. Pierwszym krokiem jest więc wezwanie służb i wykonywanie poleceń dyspozytora.

Mechanizm: laik nie zna techniki, więc samodzielne działanie bywa opóźnione lub nieskuteczne. Telefoniczna instrukcja skraca czas do pierwszych uciśnięć i jednocześnie uruchamia przyjazd zespołu z defibrylatorem. Art. 4 ustawy o PRM nakłada na każdego świadka obowiązek niezwłocznego powiadomienia służb.
PIVOT: a | kto prowadzi laika: dyspozytor przez telefon, a nie samodzielne uciskanie bez wezwania pomocy
DLACZEGO-NIE:
a: Uciskanie jest właściwe, ale laik najpierw wzywa pomoc, a uciska według instrukcji dyspozytora.
b: Oddechy usta-usta przy uciśnięciach zaleca się osobom przeszkolonym; dyspozytor instruuje laika do RKO bez wentylacji.
d: Szukanie AED przed wezwaniem pomocy opóźnia uciśnięcia; AED przynosi druga osoba, gdy jest dostępna.
e: Poszukiwanie osoby przeszkolonej opóźnia wezwanie pomocy i RKO; dyspozytor zastępuje szkolenie na miejscu.
PUŁAPKA: Hasło „natychmiast uciskaj” jest prawdziwe, ale w ERC 2015 u laika nieprzeszkolonego rolę przewodnika pełni dyspozytor — wezwanie służb poprzedza i umożliwia instruowane uciskanie.
PROJEKT:
dowód-www: [https://ercguidelines.elsevierresource.com/node/13] „When a bystander has not been trained in CPR, the emergency medical dispatcher should instruct him or her to give chest-compression-only CPR while awaiting the arrival of professional help.”
dowód: [prm__2023 art. 4] „Kto zauważy osobę lub osoby znajdujące się w stanie nagłego zagrożenia zdrowotnego lub jest świadkiem zdarzenia powodującego taki stan, w miarę posiadanych możliwości i umiejętności ma obowiązek niezwłocznego podjęcia działań zmierzających do skutecznego powiadomienia”
pewność: 2
---
ID: CEM-MRA1-002
TEMAT: MRA-02
TYP: SBA
KLUCZ: e
ZASADA: Częściowa niedrożność górnych dróg oddechowych grozi niedotlenieniem i obrzękiem mózgu, obrzękiem płuc z podciśnienia i NZK.
WYJAŚNIENIE:
Każde z wymienionych powikłań jest następstwem **częściowej niedrożności** górnych dróg oddechowych, więc poprawny jest zestaw obejmujący wszystkie.

Mechanizm: zwężenie dróg → hipoksemia i hiperkapnia → niedotlenienie mózgu i jego obrzęk. Wdech przy zwężonej krtani wytwarza duże ujemne ciśnienie w klatce → **obrzęk płuc z podciśnienia**. Narastająca hipoksja prowadzi do bradykardii i zatrzymania krążenia, a częściowa niedrożność może w każdej chwili przejść w całkowitą.
PIVOT: b | obrzęk płuc z podciśnienia jako powikłanie wdechu przy zwężonych górnych drogach oddechowych
DLACZEGO-NIE:
a: Obrzęk mózgu wynika z hipoksji i hiperkapnii, ale nie jest jedynym powikłaniem niedrożności.
b: Obrzęk płuc z podciśnienia jest realnym powikłaniem, lecz obok niego występują też powikłania mózgowe i NZK.
c: Niedotlenienie mózgu to pierwsze następstwo, ale niedrożność prowadzi także do obrzęku płuc i NZK.
d: NZK jest końcowym skutkiem narastającej hipoksji, ale nie wyczerpuje listy możliwych powikłań.
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Negative_pressure_pulmonary_edema] „is a clinical phenomenon that results from the generation of large negative pressures in the airways”
wiedza-ogólna: hipoksja z niedrożności dróg oddechowych prowadzi do obrzęku mózgu i zatrzymania krążenia
pewność: 2
---
ID: CEM-MRA1-003
TEMAT: MRA-01
TYP: SBA
KLUCZ: d
ZASADA: Diureza świadcząca o wystarczającej perfuzji nerek u dorosłego wynosi co najmniej 0,5 ml/kg/h, czyli około 30 ml/h.
WYJAŚNIENIE:
Pacjent po wyprowadzeniu ze wstrząsu wymaga kontroli diurezy godzinowej. Próg wystarczającej perfuzji nerek to **0,5 ml/kg/h**, co u mężczyzny o masie około 70 kg daje **około 30 ml/h**.

Mechanizm: spadek przepływu nerkowego we wstrząsie → oliguria. Wytyczne ERC 2021 zalecają takie średnie ciśnienie tętnicze, które zapewnia diurezę powyżej 0,5 ml/kg/h. W klasyfikacji krwotoku ATLS diureza powyżej 30 ml/h odpowiada stanowi bez wstrząsu.
PIVOT: c | 0,5 ml/kg/h × 70 kg ≈ 35 ml/h, czyli najbliżej 30 ml/h, a nie 50 ml/h
DLACZEGO-NIE:
a: 100 ml/h to diureza ponad 1,4 ml/kg/h, typowa dla poliurii lub działania diuretyku, nie dla oceny perfuzji.
b: 70 ml/h odpowiada 1 ml/kg/h, czyli wartości wyższej niż próg wystarczającej perfuzji nerek.
c: 50 ml/h mieści się w normie, ale progiem kontrolowanym po wstrząsie jest około 0,5 ml/kg/h, czyli około 30 ml/h.
e: 5 ml/h to niemal bezmocz, typowy dla ciężkiego wstrząsu klasy III–IV.
KONTRAST:
| Klasa krwotoku ATLS | Utrata krwi | Diureza |
|---|---|---|
| I | do 750 ml | powyżej 30 ml/h |
| II | 750–1500 ml | 20–30 ml/h |
| III | 1500–2000 ml | 5–15 ml/h |
PROJEKT:
dowód-www: [https://www.esanum.com/today/posts/the-erc-guidelines-2021-post-resuscitation-care-part-6] „achieve a mean arterial pressure such that adequate urine output is obtained (>0.5 ml kg-1 h-1)”
dowód-www: [https://ccforum.biomedcentral.com/articles/10.1186/cc8943/tables/2] tabela ATLS: klasa I — diureza „>30” ml/h, klasa II — „20–30” ml/h
pewność: 1
spór-klucza: [siła: średnia] Trzon pyta o wartość „około”, bez kryterium; 50 ml/h (ok. 0,7 ml/kg/h, ok. 1200 ml/dobę) też opisuje prawidłową diurezę, a ERC 2015 podawało cel 1 ml/kg/h (ok. 70 ml/h). Wybrano próg 0,5 ml/kg/h (ERC 2021, ATLS).
---
ID: CEM-MRA1-004
TEMAT: MRA-04
TYP: SBA
KLUCZ: c
ZASADA: W segregacji przedszpitalnej czerwony oznacza pomoc natychmiastową, żółty pilną, zielony odroczoną, a czarny zgon.
WYJAŚNIENIE:
Segregacja wstępna dzieli żywych poszkodowanych na trzy grupy: pomoc **natychmiastowa** (czerwony), **pilna** (żółty) i **odroczona** (zielony). Tryb odroczony dotyczy lekko rannych, zwykle chodzących, więc oznacza się go kolorem zielonym.

Kolejność grup wynika z priorytetu leczniczo-transportowego: najpierw zagrożeni utratą życia w ciągu minut, potem wymagający pomocy w ciągu godzin, na końcu ci, u których opóźnienie nie pogorszy rokowania. Czarny oznacza zmarłych lub bez szans przeżycia.
PIVOT: b | kolor żółty to w polskiej nomenklaturze pomoc pilna, a nie odroczona
DLACZEGO-NIE:
a: Czerwony oznacza pomoc natychmiastową, czyli pierwszy priorytet, a nie tryb odroczony.
b: Żółty oznacza pomoc pilną, czyli drugą kolejkę; odroczona to trzecia grupa, oznaczana kolorem zielonym.
d: Czarny oznacza zgon lub brak szans przeżycia, a nie odroczenie pomocy.
e: Niebieski nie należy do podstawowych kolorów segregacji przedszpitalnej START.
PUŁAPKA: Angielskie „delayed” w START odpowiada kolorowi żółtemu; w polskiej nomenklaturze żółty to „pilny”, a „odroczony” to zielony.
PROJEKT:
dowód: [kpp_kurs_rozp__aktualny zał. pkt 12] „z zakwalifikowaniem do poszczególnych grup segregacji (osoby wymagające natychmiastowej pomocy, w drugiej kolejności osoby wymagające pilnej pomocy, a następnie osoby wymagające pomocy odroczonej)”
dowód-www: [https://en.wikipedia.org/wiki/Simple_triage_and_rapid_treatment] kategorie START: czerwony (immediate), żółty (delayed), zielony (walking wounded), czarny (deceased)
pewność: 2
spór-klucza: [siła: średnia] W anglojęzycznym START „delayed” to żółty; klucz zielony przyjęto wg polskiej nomenklatury trzech grup (natychmiastowa, pilna, odroczona).
uwaga: Rozporządzenie o kursie KPP podaje kolejność grup, a nie kolory; przypisanie kolorów to standard szkolenia KPP.
---
ID: CEM-MRA1-005
TEMAT: MRA-03
TYP: SBA
KLUCZ: e
ZASADA: Zakrzepica żył głębokich daje ból, obrzęk, tkliwość, ocieplenie, zasinienie i poszerzenie żył powierzchownych, a nie zaburzenia czucia.
WYJAŚNIENIE:
**Zaburzenie czucia** nie należy do objawów zapalenia (zakrzepicy) żył głębokich. Choroba dotyczy żył, a nie nerwów ani tętnic, więc czucie pozostaje zachowane.

Objawy wynikają z utrudnionego odpływu żylnego: zastój → obrzęk i tkliwość, przekrwienie → ocieplenie i sinawe zabarwienie, przepływ obocznymi drogami → poszerzenie żył powierzchownych. Zaburzenia czucia z bladością i chłodem skóry sugerują raczej ostre niedokrwienie tętnicze.
PIVOT: d | poszerzenie żył powierzchownych jest objawem zakrzepicy, bo krew odpływa drogami obocznymi
DLACZEGO-NIE:
a: Należy: obrzęk i tkliwość uciskowa wynikają z zastoju żylnego i stanu zapalnego.
b: Należy: ból kończyny to częsty objaw zakrzepicy żył głębokich.
c: Należy: zastój i przekrwienie dają ocieplenie oraz sinawe zabarwienie skóry.
d: Należy: żyły powierzchowne poszerzają się, bo przejmują odpływ krwi drogą oboczną.
KONTRAST:
| Cecha | Zakrzepica żył głębokich | Ostre niedokrwienie kończyny |
|---|---|---|
| Skóra | ciepła, zasiniona | blada, chłodna |
| Czucie | zachowane | zaburzone |
| Tętno obwodowe | obecne | brak |
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Deep_vein_thrombosis] „Symptoms can include pain, swelling, redness, and enlarged veins in the affected area, but some DVTs have no symptoms.”
dowód-www: [https://en.wikipedia.org/wiki/Deep_vein_thrombosis] „tenderness, pitting edema” oraz „dilation of surface veins, warmth, discoloration”
pewność: 2
---
ID: CEM-MRA1-006
TEMAT: MRA-03
TYP: SBA
KLUCZ: a
ZASADA: Hipoglikemia pobudza układ współczulny, więc daje tachykardię, a nie bradykardię.
WYJAŚNIENIE:
**Bradykardia** nie jest objawem hipoglikemii. Spadek glikemii uruchamia wyrzut katecholamin, który przyspiesza czynność serca.

Objawy dzielą się na dwie grupy. Adrenergiczne: **tachykardia**, kołatanie serca, wzrost ciśnienia, bladość, poty, drżenie. Neuroglikopeniczne: zaburzenia widzenia, mowy, zachowania i świadomości aż do drgawek i śpiączki.
PIVOT: b | wzrost ciśnienia jest skutkiem wyrzutu katecholamin, tak jak tachykardia
DLACZEGO-NIE:
b: Należy: katecholaminy podnoszą ciśnienie tętnicze, zwłaszcza skurczowe.
c: Należy: zaburzenia widzenia to objaw neuroglikopenii.
d: Należy: zaburzenia mowy wynikają z niedoboru glukozy w mózgu.
e: Należy: bladość skóry powoduje skurcz naczyń skórnych pod wpływem adrenaliny.
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Hypoglycemia] objawy adrenergiczne: „Fast heart rate”, „Pale skin color”; neuroglikopeniczne: „Blurred vision”, „Difficulty speaking or slurred speech”
pewność: 2
---
ID: CEM-MRA1-007
TEMAT: MRA-02
TYP: SBA
KLUCZ: e
ZASADA: Ciało obce w nosie daje jednostronną niedrożność, wyciek śluzowy lub ropny, kichanie i łzawienie.
WYJAŚNIENIE:
Każdy z wymienionych objawów może świadczyć o **ciele obcym w przewodzie nosowym**, więc poprawny jest zestaw obejmujący wszystkie.

Mechanizm: ciało obce mechanicznie zwęża przewód → upośledzona drożność. Drażni błonę śluzową → odruchowe kichanie i łzawienie. Zalegające dłużej wywołuje stan zapalny → wydzielina śluzowa, a potem ropna i cuchnąca. Typowa jest jednostronność objawów u dziecka.
PIVOT: c | jednostronny ropny, cuchnący wyciek u dziecka jako klasyczny znak zalegającego ciała obcego
DLACZEGO-NIE:
a: Upośledzona drożność występuje, ale nie jest jedynym objawem ciała obcego w nosie.
b: Kichanie pojawia się jako odruch z podrażnienia, lecz towarzyszą mu też inne objawy.
c: Wyciek śluzowy lub ropny jest typowy, ale nie wyklucza pozostałych wymienionych objawów.
d: Łzawienie wynika z podrażnienia błony śluzowej, ale nie jest jedynym możliwym objawem.
PROJEKT:
wiedza-ogólna: objawy ciała obcego w przewodzie nosowym (laryngologia dziecięca)
pewność: 2
---
ID: CEM-MRA1-008
TEMAT: MRA-03
TYP: SBA
KLUCZ: e
ZASADA: Krew spływająca po tylnej ścianie gardła pochodzi zwykle z nosa: z polipa krwawiącego, włókniaka młodzieńczego lub raka.
WYJAŚNIENIE:
Krew na **tylnej ścianie gardła** spływa najczęściej z jamy nosowej lub nosogardła. Źródłem może być każda z trzech zmian, więc poprawny jest zestaw obejmujący polipa krwawiącego przegrody, włókniaka młodzieńczego i nowotwór złośliwy nosa i zatok.

Polip krwawiący przegrody to bogato unaczyniona zmiana łagodna. **Włókniak młodzieńczy** nosogardła to łagodny, lecz miejscowo naciekający guz naczyniowy u młodych mężczyzn, objawiający się krwawieniami z nosa. Rak nosa i zatok krwawi z rozpadu guza.
PIVOT: b | włókniak młodzieńczy to łagodny guz naczyniowy, który typowo krwawi do nosa i nosogardła
DLACZEGO-NIE:
a: Polip krwawiący przegrody to możliwe źródło, ale krew może pochodzić też z włókniaka i raka.
b: Włókniak młodzieńczy krwawi, ale nie jest jedynym możliwym źródłem krwi w gardle.
c: Rak nosa i zatok krwawi, ale łagodne zmiany naczyniowe dają ten sam objaw.
d: Zestaw polipa i raka pomija włókniaka młodzieńczego, który typowo krwawi do nosogardła.
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Juvenile_nasopharyngeal_angiofibroma] „It is a benign but locally aggressive vascular tumor of the nasopharynx”
dowód-www: [https://en.wikipedia.org/wiki/Juvenile_nasopharyngeal_angiofibroma] „Clinically, an individual with one may present with nosebleeds, followed by nasal obstruction”
pewność: 2
---
ID: CEM-MRA1-009
TEMAT: MRA-04
TYP: SBA
KLUCZ: c
ZASADA: Paradoksalny ruch oddechowy to objaw wiotkiej klatki piersiowej: wolny fragment zapada się przy wdechu i uwypukla przy wydechu.
WYJAŚNIENIE:
**Paradoksalna ruchomość** oddechowa jest charakterystyczna dla **wiotkiej klatki piersiowej**, czyli złamania co najmniej 2–3 sąsiednich żeber w dwóch miejscach.

Mechanizm: odłamany fragment traci ciągłość ze szkieletem klatki → przy wdechu ujemne ciśnienie wciąga go do środka, a przy wydechu wypycha na zewnątrz. Utrudnia to wentylację, a stłuczenie płuca pod fragmentem nasila hipoksję.
PIVOT: d | odma opłucnowa zmniejsza ruchomość strony chorej, a nie odwraca kierunku ruchu ściany
DLACZEGO-NIE:
a: Tamponada osierdzia daje triadę Becka i tętno paradoksalne, a nie paradoksalny ruch ściany klatki.
b: Zawał serca nie zmienia mechaniki ściany klatki piersiowej.
d: Odma opłucnowa ogranicza ruchomość strony chorej i ścisza szmer, ale nie odwraca ruchu ściany.
e: Pęknięcie przepony może dawać paradoksalny ruch brzucha, ale klasycznym obrazem tego objawu jest wiotka klatka.
PUŁAPKA: Tętno paradoksalne w tamponadzie to spadek ciśnienia skurczowego przy wdechu, a nie ruch ściany klatki — nazwa myląco podobna.
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Flail_chest] „This so-called paradoxical breathing is painful and increases the work involved in breathing.”
pewność: 3
---
ID: CEM-MRA1-010
TEMAT: MRA-03
TYP: SBA
KLUCZ: d
ZASADA: Majaczenie u osób starszych wyzwalają m.in. unieruchomienie, stres środowiskowy i hipoksemia.
WYJAŚNIENIE:
Każdy z wymienionych czynników należy do typowych wyzwalaczy **majaczenia** u osób starszych, więc poprawny jest zestaw obejmujący wszystkie.

Starszy mózg ma małą rezerwę poznawczą. Nawet niewielki stres — hipoksemia, unieruchomienie, zmiana otoczenia w szpitalu, odwodnienie, leki, zakażenie — zaburza neuroprzekaźnictwo i wywołuje ostre zaburzenia świadomości i uwagi.
PIVOT: c | hipoksemia to wyzwalacz somatyczny, a unieruchomienie i stres to czynniki środowiskowe — działają razem
DLACZEGO-NIE:
a: Unieruchomienie wyzwala majaczenie, ale obok stresu środowiskowego i hipoksemii.
b: Stres środowiskowy, np. pobyt w szpitalu, wyzwala majaczenie, ale nie jako jedyny czynnik.
c: Hipoksemia wyzwala majaczenie, ale pozostałe wymienione czynniki również.
e: Każdy z trzech czynników udokumentowano jako wyzwalacz majaczenia, więc negacja jest błędna.
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Delirium] czynniki wyzwalające: „Environmental, psychophysiological stress (as found in acute care settings)”, „Immobilization, use of physical restraints”, „Hypoxia, hypercapnea, anemia”
pewność: 3
---
ID: CEM-MRA1-011
TEMAT: MRA-05
TYP: SBA
KLUCZ: a
ZASADA: Rozszerzone źrenice występują w toksydromie sympatykomimetycznym, cholinolitycznym i w odstawieniu opioidów; opioidy i cholinergiki zwężają źrenice.
WYJAŚNIENIE:
Z wymienionych tylko **zespół odstawienny opioidowy** daje rozszerzenie źrenic. Pozostałe zestawy zawierają toksydrom ze zwężeniem źrenic.

Mechanizm: opioidy pobudzają jądro Edingera-Westphala → szpilkowate źrenice. Ich odstawienie odwraca efekt i wyzwala nadmierną aktywność współczulną → **rozszerzenie źrenic**, łzawienie, ziewanie, gęsia skórka. Zwężenie daje też toksydrom cholinergiczny (pobudzenie receptorów muskarynowych zwieracza źrenicy).
PIVOT: d | opioidy zwężają źrenice; cholinolityki rozszerzają, ale zestaw z opioidem jest błędny
DLACZEGO-NIE:
b: Toksydrom opioidowy daje szpilkowate, zwężone źrenice.
c: Toksydrom cholinergiczny daje zwężenie źrenic przez pobudzenie receptorów muskarynowych.
d: Cholinolityki rozszerzają źrenice, ale opioidy je zwężają, więc zestaw jest błędny.
e: Sympatykomimetyki rozszerzają źrenice, ale toksydrom cholinergiczny je zwęża.
KONTRAST:
| Toksydrom | Źrenice |
|---|---|
| opioidowy, cholinergiczny | zwężone |
| odstawienny opioidowy, cholinolityczny | rozszerzone |
| sympatykomimetyczny | rozszerzone |
PROJEKT:
dowód-www: [https://merckmanuals.com/professional/multimedia/table/common-toxic-syndromes] odstawienie opioidów: „Tachycardia, mild hypertension, mydriasis, diaphoresis, agitation, restlessness, anxiety, hyperreflexia, piloerection”
dowód-www: [https://merckmanuals.com/professional/multimedia/table/common-toxic-syndromes] opioidy: „Hypoventilation, hypotension, miosis, sedation, possibly hypothermia”
dowód-www: [https://geekymedics.com/common-toxidromes/] cholinergiczny: „Miosis”; antycholinergiczny i sympatykomimetyczny: „Mydriasis”
pewność: 3
---
ID: CEM-MRA1-012
TEMAT: MRA-01
TYP: SBA
KLUCZ: d
ZASADA: W resuscytacji niemowląt i dzieci prowadzonej przez personel stosunek uciśnięć do oddechów wynosi 15:2, po 5 oddechach wstępnych.
WYJAŚNIENIE:
U **niemowląt** wytyczne ERC zalecają cykl **15:2** — 15 uciśnięć mostka i 2 oddechy ratownicze, po początkowych 5 oddechach.

Mechanizm: u dzieci zatrzymanie krążenia jest zwykle wtórne do niewydolności oddechowej (hipoksja → bradykardia → NZK), więc wentylacja ma większy udział niż u dorosłych z pierwotnie sercowym NZK, u których stosuje się 30:2. Stosunek 3:1 dotyczy noworodków bezpośrednio po porodzie.
PIVOT: a | 3:1 to stosunek dla noworodka na sali porodowej, a nie dla niemowlęcia
DLACZEGO-NIE:
a: Stosunek 3:1 dotyczy resuscytacji noworodka bezpośrednio po porodzie, nie niemowlęcia.
b: Stosunek 5:1 to dawny schemat, nieobecny w wytycznych ERC 2015 i 2021.
c: Stosunek 5:2 nie występuje w wytycznych resuscytacji niemowląt.
e: Stosunek 30:2 obowiązuje u dorosłych; u niemowląt personel stosuje 15:2.
PROJEKT:
dowód-www: [https://prc.krakow.pl/wp-content/uploads/2025/03/Zabiegi-resuscytacyjne-u-dzieci.pdf] „powinny nastąpić 2 oddechy ratownicze, a następnie należy wykonywać te czynności naprzemiennie (w cyklu 15:2)”
pewność: 3
treść: Opcje zapisane jako godziny po konwersji arkusza (03:01, 05:01, 05:02, 15:02, 30:02:00) | propozycja: 3:1; 5:1; 5:2; 15:2; 30:2
---
ID: CEM-MRA1-013
TEMAT: MRA-03
TYP: SBA
KLUCZ: a
ZASADA: Nieprzytomnemu z hipoglikemią podaje się glukozę dożylnie; gdy brak dostępu żylnego, glukagon domięśniowo.
WYJAŚNIENIE:
Hipoglikemia z **utratą przytomności** wymaga szybkiego dostarczenia glukozy z pominięciem przewodu pokarmowego, bo chory nie połyka. Leczeniem pierwszego rzutu jest **glukoza dożylnie** (np. 10–20% w dawkach frakcjonowanych).

Mechanizm: neurony korzystają niemal wyłącznie z glukozy, więc jej niedobór szybko uszkadza mózg. Glukoza dożylnie przywraca przytomność w ciągu minut. Gdy brak dostępu dożylnego, alternatywą jest glukagon domięśniowo lub podskórnie.
PIVOT: d | mleczan Ringera nie zawiera glukozy, więc nie podnosi glikemii
DLACZEGO-NIE:
b: Hydrokortyzon działa po godzinach i stosuje się go w przełomie nadnerczowym, a nie jako lek pierwszego rzutu w hipoglikemii.
c: Nalokson odwraca zatrucie opioidami; nie wpływa na stężenie glukozy.
d: Mleczan Ringera to krystaloid bez glukozy; uzupełnia objętość, nie glikemię.
e: Deksametazon nie podnosi glikemii doraźnie i nie przywraca przytomności w hipoglikemii.
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Hypoglycemia] „In those with intravenous access, 25 grams of 50% dextrose is commonly administered.”
dowód-www: [https://en.wikipedia.org/wiki/Hypoglycemia] „If the person is unconscious, a glucagon kit may be used to treat severe hypoglycemia.”
pewność: 3
---
ID: CEM-MRA1-014
TEMAT: MRA-04
TYP: SBA
KLUCZ: c
ZASADA: GCS ≤8 pkt oznacza utratę ochrony dróg oddechowych i jest wskazaniem do ich zabezpieczenia, najlepiej intubacją.
WYJAŚNIENIE:
Wynik **7 pkt** w skali Glasgow mieści się w przedziale śpiączki (**GCS ≤8**). Priorytetem na miejscu zdarzenia jest więc zabezpieczenie drożności dróg oddechowych — intubacja dotchawicza lub przyrząd nadgłośniowy.

Mechanizm: głęboko zaburzona świadomość → utrata napięcia mięśni gardła i odruchów obronnych → zapadanie się języka, aspiracja treści, hipoksja i hiperkapnia. U chorego z urazem głowy pogarsza to obrzęk mózgu. Kolejność ABC stawia drogi oddechowe przed dostępem naczyniowym.
PIVOT: a | dostęp żylny jest potrzebny, ale w kolejności ABC drogi oddechowe mają pierwszeństwo
DLACZEGO-NIE:
a: Dostęp żylny jest potrzebny, ale w kolejności ABC ustępuje zabezpieczeniu dróg oddechowych.
b: Dostęp doszpikowy to alternatywa dla żylnego, a nie pierwsza czynność przy GCS 7 pkt.
d: Kołnierz stosuje się przy podejrzeniu urazu kręgosłupa, ale nie rozwiązuje zagrożenia dróg oddechowych.
e: Adrenalina domięśniowo jest lekiem w anafilaksji, nie w zaburzeniach świadomości.
PROJEKT:
dowód-www: [https://www.nbt.nhs.uk/sites/default/files/T16-1C-108%20Traumatic%20Brain%20Injury%20%20%283%29.pdf] „Intubate and ventilate the patient immediately in the following circumstances:” — pierwsza pozycja: „GCS ≤8”
pewność: 3
---
ID: CEM-MRA1-015
TEMAT: MRA-03
TYP: SBA
KLUCZ: d
ZASADA: Miarowy częstoskurcz z szerokimi QRS u przytomnego pacjenta to częstoskurcz komorowy z tętnem, a nie stan zatrzymania krążenia.
WYJAŚNIENIE:
Zapis przedstawia szybki, miarowy rytm z **szerokimi, jednokształtnymi zespołami QRS** — częstoskurcz komorowy. Pacjent jest **przytomny i w kontakcie logicznym**, więc ma zachowany przepływ mózgowy, a zatem tętno.

Rozpoznanie rytmu wymaga połączenia zapisu z oceną kliniczną. Ten sam zapis u chorego nieprzytomnego bez tętna oznacza NZK w mechanizmie VT bez tętna i wymaga defibrylacji. U przytomnego decyzję o leczeniu (kardiowersja albo leki) podejmuje się zależnie od objawów niepokojących.
PIVOT: b | przytomność i kontakt logiczny wykluczają brak tętna, mimo identycznego zapisu VT
DLACZEGO-NIE:
a: Pacjent przytomny w kontakcie logicznym nie jest w stanie nagłego zatrzymania krążenia.
b: VT bez tętna oznacza NZK, a przytomność dowodzi zachowanej perfuzji.
c: Warunek braku tętna jest sprzeczny z trzonem, w którym pacjent jest przytomny.
e: Zespoły QRS w zapisie są szerokie, a nie wąskie.
PROJEKT:
wiedza-ogólna: interpretacja ryciny (miarowy częstoskurcz z szerokimi QRS) i zależność rozpoznania VT z tętnem od stanu klinicznego
dowód-www: [https://www.erc.edu/assets/documents/RESUS-8995-Exec-Summary_copy.pdf] ALS ERC 2021: częstoskurcz z szerokimi QRS u pacjenta z tętnem leczony wg algorytmu tachyarytmii, z oceną objawów niepokojących
pewność: 2
uwaga: Rycina obejrzana — szybki, miarowy rytm z szerokimi, jednokształtnymi QRS w odprowadzeniach II i III.

```

[attachment: mra1.txt]

## Assistant

**Claude created `zpu1.txt`**

```
ID: CEM-ZPU1-001
TEMAT: ZPU-01
TYP: SBA
KLUCZ: d
ZASADA: Maxwell opisał 6 wymiarów jakości opieki: dostępność, trafność (adekwatność do potrzeb), efektywność, równość, akceptowalność i wydajność.
WYJAŚNIENIE:
Dostępność jest jednym z **sześciu wymiarów jakości** Maxwella (1984). Pozostałe pięć to efektywność, wydajność, równość, akceptowanie i trafność (adekwatność do potrzeb) — dokładnie ten pełny zestaw zawiera opcja z pięcioma wymiarami bez akredytacji.

Model Maxwella ocenia jakość z perspektywy całego systemu: czy świadczenie działa (efektywność), ile kosztuje (wydajność), czy jest dostępne i sprawiedliwie rozdzielone (dostępność, równość), czy odpowiada potrzebom populacji (trafność) i czy pacjenci je akceptują.
PIVOT: c | brak trafności (relevance to need) — szósty wymiar Maxwella
DLACZEGO-NIE:
a: Efektywność i wydajność to tylko dwa z pięciu pozostałych wymiarów; brakuje równości, akceptowania i trafności.
b: Lista bez akceptowania i trafności jest niepełna — Maxwell wymienia sześć wymiarów łącznie z dostępnością.
c: Brakuje trafności, czyli adekwatności opieki do potrzeb populacji, która jest odrębnym wymiarem modelu.
e: Akredytacja to narzędzie zewnętrznej oceny jakości placówek, a nie wymiar jakości w modelu Maxwella.
PUŁAPKA: Opcje rosną kumulatywnie; najdłuższa lista kusi kompletnością, ale akredytacja jest metodą zapewnienia jakości, nie jej wymiarem.
PROJEKT:
dowód-www: [https://dx.doi.org/10.1136/qhc.13.4.248] „effectiveness, efficiency, equity, acceptability, appropriateness, and accessibility”
pewność: 3
---
ID: CEM-ZPU1-002
TEMAT: ZPU-01
TYP: SBA
KLUCZ: e
ZASADA: WHO współpracuje z agendami systemu ONZ (FAO, UNESCO, UNICEF); Światowa Organizacja Handlu (WTO) nie należy do systemu ONZ.
WYJAŚNIENIE:
Pytanie z przeczeniem szuka podmiotu spoza systemu ONZ. **WTO** (Światowa Organizacja Handlu) nie jest wyspecjalizowaną agendą ONZ ani częścią systemu Narodów Zjednoczonych — ma z nim tylko porozumienia o współpracy.

WHO jest wyspecjalizowaną agendą ONZ i z mocy swojej Konstytucji współdziała z ONZ oraz innymi organizacjami systemu: FAO (żywienie), UNESCO (edukacja), UNICEF (zdrowie dzieci).
PIVOT: c | UNICEF to fundusz ONZ, nie agenda wyspecjalizowana, ale należy do systemu ONZ
DLACZEGO-NIE:
a: Należy: FAO współpracuje z WHO m.in. w zakresie bezpieczeństwa żywności (Codex Alimentarius).
b: Należy: UNESCO jest wyspecjalizowaną agendą ONZ i współdziała z WHO w edukacji zdrowotnej.
c: Należy: UNICEF realizuje z WHO programy szczepień i zdrowia matki i dziecka.
d: Należy: WHO działa w ramach systemu ONZ i ściśle współpracuje z samą Organizacją Narodów Zjednoczonych.
PROJEKT:
dowód-www: [https://ungeneva.org/en/faqs/why-world-trade-organization-wto-list-united-nations-entities] „WTO is not a United Nations specialized agency and it is not part of the United Nations system,”
pewność: 2
spór-klucza: [siła: niska] skrót WTO bywa też używany dla Światowej Organizacji Turystyki (od 2003 r. agenda ONZ, obecnie UN Tourism); w kontekście pytania chodzi o Światową Organizację Handlu.
---
ID: CEM-ZPU1-003
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: W zapobieganiu urazom w pracy najskuteczniejsze są interwencje technologiczne (inżynieryjne), bo chronią bez udziału zachowania pracownika.
WYJAŚNIENIE:
Najskuteczniejsza jest **interwencja technologiczna** — osłony maszyn, blokady, eliminacja lub zamiana zagrożenia. Działa biernie, niezależnie od uwagi i nawyków pracownika.

W hierarchii środków kontroli zagrożeń eliminacja, substytucja i rozwiązania inżynieryjne stoją wyżej niż środki organizacyjne i ochrony osobiste, bo nie wymagają stałego przestrzegania zasad przez człowieka. Prawo i bodźce ekonomiczne działają pośrednio — wymuszają lub nagradzają wdrażanie rozwiązań technicznych.
PIVOT: d | legislacja działa pośrednio, przez egzekwowanie norm technicznych
DLACZEGO-NIE:
a: Interwencja behawioralna wymaga stałej zmiany zachowania pracownika i daje najsłabszy, nietrwały efekt.
b: Bodźce ekonomiczne tylko zachęcają pracodawcę do działań; same nie usuwają zagrożenia ze stanowiska pracy.
d: Przepisy BHP są ważne, ale chronią dopiero przez wymuszone nimi rozwiązania techniczne i ich egzekwowanie.
e: Pierwsza pomoc ogranicza skutki urazu, który już nastąpił; nie zapobiega jego powstaniu.
PROJEKT:
dowód-www: [https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html] „Elimination, substitution, and engineering controls are more effective”
pewność: 2
spór-klucza: [siła: niska] przegląd systematyczny (Scand J Work Environ Health 2019;45:103–113) wskazuje najmocniejsze dowody dla legislacji i inspekcji; klasyczne ujęcie zdrowia publicznego (pasywna ochrona, hierarchia środków kontroli) — interwencja technologiczna.
---
ID: CEM-ZPU1-004
TEMAT: ZPU-05
TYP: SBA
KLUCZ: a
ZASADA: Ogólny współczynnik umieralności = liczba wszystkich zgonów w okresie / średnia liczba ludności × 1000.
WYJAŚNIENIE:
**Ogólny (surowy) współczynnik umieralności** ma w liczniku liczbę wszystkich zgonów z dowolnej przyczyny w danym okresie (zwykle roku), a w mianowniku średnią liczbę ludności w tym okresie; wynik wyraża się na 1000 osób.

Ograniczenie zgonów do jednej choroby daje współczynnik umieralności swoistej, a nowe zachorowania służą do liczenia zapadalności.
PIVOT: d | średnia liczba ludności to mianownik, nie licznik
DLACZEGO-NIE:
b: Zgony na określoną chorobę tworzą licznik współczynnika umieralności swoistej, nie ogólnej.
c: Nowe przypadki zachorowań to licznik współczynnika zapadalności.
d: Przeciętna liczba osób w populacji stanowi mianownik współczynnika umieralności.
e: Populacja objęta ryzykiem to mianownik miar zapadalności i ryzyka, nie licznik umieralności.
PROJEKT:
wiedza-ogólna: konstrukcja ogólnego współczynnika umieralności (definicja GUS/epidemiologii opisowej)
pewność: 3
---
ID: CEM-ZPU1-005
TEMAT: ZPU-04
TYP: T-OCEN
KLUCZ: b
ZASADA: Promocja zdrowia opiera się na dwóch filarach: edukacji zdrowotnej i prozdrowotnej polityce społecznej.
WYJAŚNIENIE: Promocja zdrowia = edukacja zdrowotna × prozdrowotna polityka (Tones); profilaktyka i leczenie to odrębne obszary działań.
STWIERDZENIA:
1 | P | Edukacja zdrowotna | Kształtuje wiedzę, umiejętności i postawy jednostek; pierwszy filar promocji zdrowia.
2 | F | Medycyna kuratywna | Leczenie dotyczy osób już chorych i należy do opieki medycznej, nie do promocji zdrowia. | Medycyna kuratywna jest obszarem leczenia, nie filarem promocji zdrowia.
3 | P | Prozdrowotna polityka społeczna | Tworzy warunki środowiskowe, prawne i ekonomiczne sprzyjające zdrowiu; drugi filar promocji zdrowia.
4 | F | Lokalna polityka zdrowotna | To jeden z poziomów realizacji prozdrowotnej polityki społecznej, a nie odrębny filar. | Lokalna polityka zdrowotna mieści się w filarze prozdrowotnej polityki społecznej.
5 | F | Medycyna profilaktyczna | Profilaktyka chorób to obszar pokrewny, ale odrębny od promocji zdrowia, ukierunkowany na konkretne choroby. | Medycyna profilaktyczna jest odrębnym obszarem, nie filarem promocji zdrowia.
PIVOT: 5 | profilaktyka chorób ≠ promocja zdrowia (pozytywny potencjał zdrowia)
PUŁAPKA: Profilaktyka i promocja zdrowia często występują razem, ale promocja dotyczy wzmacniania zdrowia całej populacji, a profilaktyka zapobiegania konkretnym chorobom.
PROJEKT:
dowód-www: [https://healthknowledge.org.uk/public-health-textbook/disease-causation-diagnostic/2h-principles-health-promotion/frameworks] „health promotion = Health education X healthy public policy”
pewność: 1
spór-klucza: [siła: średnia] nie znaleziono pierwotnego źródła listy filarów w tym brzmieniu; część opracowań traktuje lokalną politykę zdrowotną i medycynę profilaktyczną jako składowe promocji zdrowia (wtedy 1, 3, 4 i 5). Klucz oparty na dwuskładnikowym modelu Tonesa.
---
ID: CEM-ZPU1-006
TEMAT: ZPU-03
TYP: SBA
KLUCZ: e
ZASADA: W ranach przewlekłych stosuje się nowoczesne antyseptyki (oktenidyna, poliheksanid, chlorheksydyna); etanol, H2O2, rtęć i nitrofural są niezalecane.
WYJAŚNIENIE:
Spośród wymienionych tylko **chlorheksydyna** należy do antyseptyków stosowanych w leczeniu ran przewlekłych — działa szerokospektralnie przy względnie małej toksyczności dla tkanek.

Antyseptyk do rany przewlekłej musi niszczyć drobnoustroje i biofilm, nie uszkadzając ziarniny. Etanol i nadtlenek wodoru są cytotoksyczne i hamują gojenie, związki rtęci są toksyczne, a nitrofural ma wąskie spektrum i działa uczulająco.
PIVOT: b | nadtlenek wodoru jest cytotoksyczny dla ziarniny mimo popularności
DLACZEGO-NIE:
a: Etanol jest cytotoksyczny, bolesny i wysusza ranę; nie stosuje się go na otwarte rany.
b: Nadtlenek wodoru uszkadza fibroblasty i ziarninę, a jego działanie przeciwbakteryjne jest krótkie.
c: Związki rtęciowe są toksyczne ogólnoustrojowo i wycofane z leczenia ran.
d: Nitrofural ma wąskie spektrum, często uczula i nie jest zalecany w nowoczesnym leczeniu ran.
PROJEKT:
dowód-www: [https://servmed.net/file/12012024_5.Postepowanie z raną.pdf] „octenidyna, chlorhexidyna, polihexanidyna, preparaty srebra”
pewność: 2
uwaga: Część aktualnych zaleceń (PTLR 2020) stawia oktenidynę i poliheksanid przed chlorheksydyną; wśród podanych opcji chlorheksydyna pozostaje jedynym antyseptykiem akceptowanym w ranach.
---
ID: CEM-ZPU1-007
TEMAT: ZPU-01
TYP: SBA
KLUCZ: a
ZASADA: Winslow (1920): zdrowie publiczne to nauka i sztuka zapobiegania chorobom, wydłużania życia i promowania zdrowia przez zorganizowany wysiłek społeczności.
WYJAŚNIENIE:
Definicja **Winslowa** (1920) zaczyna się od nauki i sztuki zapobiegania chorobie, wydłużania życia oraz promowania zdrowia i wydajności, a potem wylicza zadania: higienizację środowiska, kontrolę chorób zakaźnych, edukację w zakresie higieny osobistej i organizację usług medycznych i pielęgniarskich.

Krótsza wersja bez wyliczenia zadań to definicja Achesona (1988). Pozostałe sformułowania o zorganizowanym wysiłku społeczeństwa pochodzą z późniejszych definicji WHO i Last.
PIVOT: e | wersja skrócona bez wyliczenia zadań = Acheson 1988
DLACZEGO-NIE:
b: Zorganizowany wysiłek na rzecz ochrony, promowania i przywracania zdrowia to definicja Last (Słownik epidemiologii), nie Winslowa.
c: Akcent na instytucje publiczne i wspólne działanie to definicja WHO (Biuro Regionalne dla Europy), nie Winslowa.
d: Zbiorowe działania dla trwałej poprawy zdrowia populacji to współczesna definicja (Beaglehole), nie Winslowa.
e: Skrócona formuła bez wyliczenia zadań to definicja Achesona z 1988 r.
PUŁAPKA: Definicje Winslowa i Achesona mają ten sam początek; Winslowa rozpoznaje się po wyliczeniu konkretnych zadań (higiena środowiska, choroby zakaźne, usługi medyczne).
PROJEKT:
dowód-www: [https://en.wikipedia.org/wiki/Charles-Edward_Amory_Winslow] „the science and the art of preventing disease, prolonging life, and promoting physical health and efficiency”
pewność: 3
---
ID: CEM-ZPU1-008
TEMAT: ZPU-04
TYP: SBA
KLUCZ: c
ZASADA: Promocja zdrowia (Green i Kreuter) to połączenie działań edukacyjnych i wsparcia środowiskowego sprzyjających zdrowiu.
WYJAŚNIENIE:
Definicja łącząca **działania edukacyjne** ze wsparciem środowiskowym, społecznym, politycznym, ekonomicznym i prawnym to definicja **promocji zdrowia** wg Greena i Kreutera.

Sama edukacja zdrowotna obejmuje tylko pierwszy składnik; promocja dodaje drugi — zmianę warunków życia, które ułatwiają zdrowe wybory.
PIVOT: e | edukacja zdrowotna to tylko część definicji, bez wsparcia środowiskowego
DLACZEGO-NIE:
a: Polityka zdrowotna to działania państwa i samorządów kształtujące system ochrony zdrowia, nie połączenie edukacji ze wsparciem.
b: Zdrowie publiczne to szersza dziedzina — nauka i zorganizowane działania społeczeństwa na rzecz zdrowia populacji.
d: Profilaktyka to zapobieganie konkretnym chorobom i ich skutkom, a nie ogólne wsparcie zachowań prozdrowotnych.
e: Edukacja zdrowotna to tylko komponent edukacyjny; definicja wymaga też wsparcia środowiskowego i politycznego.
PROJEKT:
dowód-www: [https://www.encyclopedia.com/medicine/encyclopedias-almanacs-transcripts-and-maps/health-promotion-and-education] „any combination of educational and environmental supports for actions and conditions of living conducive to health”
pewność: 3
---
ID: CEM-ZPU1-009
TEMAT: ZPU-01
TYP: SBA
KLUCZ: e
ZASADA: Rekomendacja Prezesa AOTMiT w sprawie usunięcia świadczenia z koszyka wynika z oceny technologii medycznej (HTA) obejmującej wszystkie analizy.
WYJAŚNIENIE:
Usunięcie świadczenia z wykazu świadczeń gwarantowanych następuje po **rekomendacji Prezesa AOTMiT**, wydanej na podstawie raportu w sprawie oceny świadczenia — to zastosowanie **oceny technologii medycznej** (HTA).

HTA jest procesem nadrzędnym: raport obejmuje analizę kliniczną (skuteczność i bezpieczeństwo), ekonomiczną, wpływu na budżet i finansowania w innych krajach. Pojedyncze analizy z pozostałych opcji są tylko jego elementami.
PIVOT: c | analiza ekonomiczna to tylko jeden składnik raportu HTA
DLACZEGO-NIE:
a: Analiza bezpieczeństwa jest częścią analizy klinicznej w HTA, a nie samodzielną podstawą rekomendacji.
b: Efektywność kliniczna to jeden element raportu; rekomendacja uwzględnia też koszty i skutki finansowe.
c: Analiza ekonomiczna wchodzi w skład raportu HTA, ale rekomendacja opiera się na całej ocenie.
d: Analiza rozwiązań alternatywnych (komparatorów) jest elementem HTA, nie samodzielnym narzędziem decyzji.
KONTRAST:
| Pojęcie | Zakres |
|---|---|
| Ocena technologii medycznej (HTA) | proces całościowy: klinika, ekonomia, budżet, etyka |
| Analiza ekonomiczna | tylko koszty w relacji do efektów zdrowotnych |
| Analiza kliniczna | skuteczność i bezpieczeństwo |
PROJEKT:
dowód: [swiadczenia_nfz__2023 art. 31e ust. 1a] „Usunięcie danego świadczenia opieki zdrowotnej z wykazu świadczeń gwarantowanych, dokonanie zmiany poziomu lub sposobu finansowania świadczeń gwarantowanych oraz zmiana technologii medycznej następuje po uzyskaniu rekomendacji Prezesa Agencji.”
dowód: [raport_hta_rozp__2014 § 4] „Raport pełny przygotowuje się, dokonując: 1) analizy klinicznej danego świadczenia opieki zdrowotnej,”
pewność: 2
---
ID: CEM-ZPU1-010
TEMAT: ZPU-03
TYP: SBA
KLUCZ: b
ZASADA: Rozwój choroby zakaźnej opisuje triada epidemiologiczna: czynnik chorobotwórczy, gospodarz i środowisko.
WYJAŚNIENIE:
**Triada epidemiologiczna** wyjaśnia powstanie choroby zakaźnej jako wynik interakcji trzech elementów: czynnika chorobotwórczego, podatnego gospodarza i środowiska umożliwiającego ich kontakt.

Zaburzenie równowagi któregokolwiek elementu (zjadliwy patogen, osłabiona odporność, sprzyjające warunki) prowadzi do zachorowania; przerwanie jednego ogniwa jest punktem uchwytu działań zapobiegawczych.
PIVOT: a | transformacja epidemiologiczna opisuje zmianę struktury przyczyn zgonów w populacji
DLACZEGO-NIE:
a: Transformacja epidemiologiczna opisuje przejście od chorób zakaźnych do przewlekłych jako głównych przyczyn zgonów.
c: Transformacja demograficzna opisuje zmiany współczynników urodzeń i zgonów w rozwoju społeczeństw.
d: Mandala zdrowia to ekologiczny model determinant zdrowia człowieka w jego otoczeniu, nie mechanizm zakażenia.
e: Model Lalonde’a dzieli determinanty zdrowia na styl życia, środowisko, biologię i opiekę zdrowotną.
PROJEKT:
wiedza-ogólna: triada epidemiologiczna (agent–host–environment) w epidemiologii chorób zakaźnych
pewność: 3
---
ID: CEM-ZPU1-011
TEMAT: ZPU-03
TYP: SBA
KLUCZ: a
ZASADA: Wirus Zika przenoszą komary z rodzaju Aedes (głównie Aedes aegypti), te same co dengę i chikungunyę.
WYJAŚNIENIE:
Wirus Zika jest przenoszony głównie przez **komary Aedes** (Aedes aegypti, Aedes albopictus).

Możliwe jest też zakażenie drogą płciową, wertykalną (matka → płód, ryzyko małogłowia) i przez przetoczenie krwi, ale wektorem są wyłącznie komary.
PIVOT: e | kleszcze przenoszą inne flawiwirusy (KZM), nie Zika
DLACZEGO-NIE:
b: Muchy nie są wektorem wirusa Zika; przenoszą mechanicznie m.in. bakterie jelitowe.
c: Pchły przenoszą m.in. dżumę i dur endemiczny, nie wirusa Zika.
d: Bąki (ślepaki) mogą przenosić tularemię, ale nie wirusa Zika.
e: Kleszcze przenoszą m.in. wirusa kleszczowego zapalenia mózgu i boreliozę, nie wirusa Zika.
PROJEKT:
dowód-www: [https://www.who.int/news-room/fact-sheets/detail/zika-virus] „Zika virus is primarily transmitted by infected mosquitoes of the Aedes (Stegomyia) genus”
pewność: 3
---
ID: CEM-ZPU1-012
TEMAT: ZPU-03
TYP: SBA
KLUCZ: a
ZASADA: Zakażenie prątkiem gruźlicy przechodzi w chorobę u ok. 5–10% osób w ciągu życia; większość pozostaje w stanie zakażenia utajonego.
WYJAŚNIENIE:
Ryzyko zachorowania po zakażeniu prątkiem gruźlicy w ciągu życia wynosi około **10%** (5–10%), najwięcej w pierwszych 2 latach po zakażeniu.

U pozostałych odporność komórkowa ogranicza prątki do zakażenia utajonego. Ryzyko rośnie znacznie przy zaburzeniach odporności (HIV, leczenie immunosupresyjne, cukrzyca, niedożywienie).
PIVOT: b | 30% to przybliżony odsetek osób zakażonych po bliskim kontakcie, nie zachorowań
DLACZEGO-NIE:
b: Około 30% to raczej odsetek zakażonych wśród bliskich kontaktów, nie ryzyko zachorowania po zakażeniu.
c: Gdyby połowa zakażonych chorowała, zakażenie utajone nie dotyczyłoby ok. ¼ populacji świata.
d: Tak wysokie ryzyko nie dotyczy nawet osób z HIV bez leczenia w skali życia.
e: Zakażenie nie oznacza zachorowania; większość zakażonych pozostaje bez objawów.
PROJEKT:
dowód-www: [https://www.who.int/news-room/fact-sheets/detail/tuberculosis] „About 5–10% of people infected with TB will eventually get symptoms and develop TB disease.”
pewność: 3
---
ID: CEM-ZPU1-013
TEMAT: ZPU-02
TYP: SBA
KLUCZ: e
ZASADA: Najsilniejsze dowody skuteczności interwencji daje badanie eksperymentalne, zwłaszcza randomizowane badanie kliniczne.
WYJAŚNIENIE:
Ocena skuteczności interwencji (płukanie Listerine) wymaga **badania eksperymentalnego** — badacz przydziela interwencję, najlepiej losowo, i porównuje wyniki z grupą kontrolną.

Randomizacja równoważy czynniki zakłócające, więc różnicę w częstości zakażeń można przypisać interwencji. Badania obserwacyjne (kliniczno-kontrolne, kohortowe) wykazują jedynie związek, a in vitro nie odtwarza warunków w organizmie.
PIVOT: c | kohorta obserwuje ekspozycję, ale jej nie przydziela
DLACZEGO-NIE:
a: Badanie in vitro pokazuje działanie na bakterie w hodowli, nie skuteczność kliniczną u ludzi.
b: Badanie kliniczno-kontrolne jest obserwacyjne i retrospektywne; daje słabsze dowody niż eksperyment.
c: W badaniu kohortowym badacz nie przydziela interwencji, więc nie kontroluje czynników zakłócających.
d: Badania analityczne obejmują m.in. kohortowe i kliniczno-kontrolne — to szersza grupa badań obserwacyjnych.
PROJEKT:
wiedza-ogólna: hierarchia dowodów naukowych — badanie eksperymentalne (RCT) powyżej badań obserwacyjnych
pewność: 3
---
ID: CEM-ZPU1-014
TEMAT: ZPU-02
TYP: SBA
KLUCZ: e
ZASADA: Badanie przekrojowe ocenia ekspozycję i stan zdrowia jednocześnie, w jednym punkcie czasu.
WYJAŚNIENIE:
Badacze jednorazowo, na obozie, zebrali dane o ekspozycji (żucie tytoniu, palenie, alkohol) i jednocześnie ocenili błonę śluzową — to **badanie przekrojowe**.

Pomiar ekspozycji i skutku w tym samym czasie pozwala oszacować chorobowość i związek, ale nie ustala kolejności zdarzeń. Brak doboru według choroby wyklucza kliniczno-kontrolne, a brak obserwacji w czasie — kohortowe.
PIVOT: a | dobór uczestników nie zależał od obecności zapalenia błony śluzowej
DLACZEGO-NIE:
a: Badanie kliniczno-kontrolne dobiera chorych i zdrowych, a tu badano całą grupę zawodników bez doboru wg choroby.
b: Badanie kliniczne oznacza przydział interwencji, a badacze jedynie obserwowali zawodników.
c: Kohorta retrospektywna wymaga historycznych danych o ekspozycji i późniejszym wyniku, czego tu nie było.
d: Kohorta prospektywna wymaga obserwacji w czasie, a ocena odbyła się jednorazowo.
PROJEKT:
wiedza-ogólna: klasyfikacja badań epidemiologicznych — badanie przekrojowe
pewność: 3
---
ID: CEM-ZPU1-015
TEMAT: ZPU-01
TYP: SBA
KLUCZ: a
ZASADA: Stanowisko Rady Przejrzystości w sprawie zakwalifikowania świadczenia do koszyka jest elementem oceny technologii medycznej (HTA).
WYJAŚNIENIE:
Kwalifikacja świadczenia jako gwarantowanego wymaga **stanowiska Rady Przejrzystości** i rekomendacji Prezesa AOTMiT opartych na kryteriach ustawowych — to proces **oceny technologii medycznej**.

Kryteria obejmują wpływ na zdrowie, skuteczność kliniczną i bezpieczeństwo, stosunek kosztów do efektów i skutki finansowe dla systemu. Ocena łączy więc wszystkie analizy z pozostałych opcji.
PIVOT: d | koszt-efektywność to tylko jedno z kryteriów art. 31a
DLACZEGO-NIE:
b: Bezpieczeństwo jest jednym z kryteriów; stanowisko opiera się na całej ocenie technologii.
c: Efektywność kliniczna to tylko składnik raportu, obok kryteriów ekonomicznych i finansowych.
d: Stosunek kosztów do efektów to jedno z kryteriów, a nie cały proces kwalifikacji.
e: Porównanie z technologiami alternatywnymi jest elementem HTA, nie odrębną podstawą stanowiska.
PROJEKT:
dowód: [swiadczenia_nfz__2023 art. 31c ust. 6] „Rada Przejrzystości przedstawia stanowisko w sprawie: 1) zakwalifikowania danego świadczenia opieki zdrowotnej jako świadczenia gwarantowanego”
dowód: [swiadczenia_nfz__2023 art. 31a ust. 1] „Podstawą zakwalifikowania świadczenia opieki zdrowotnej jako świadczenia gwarantowanego w zakresie,”
pewność: 2
---
ID: CEM-ZPU1-016
TEMAT: ZPU-03
TYP: SBA
KLUCZ: b
ZASADA: Indeks coli to liczba bakterii grupy coli w 1 dm3 wody; miano coli to najmniejsza objętość wody zawierająca 1 bakterię coli.
WYJAŚNIENIE:
**Indeks coli** wyraża liczbę pałeczek okrężnicy (bakterii grupy coli) w **1 dm3** badanej wody — im wyższy, tym większe zanieczyszczenie kałowe.

Odwrotną miarą jest **miano coli**: najmniejsza objętość wody (cm3), w której wykrywa się co najmniej jedną bakterię coli. Obie miary służą ocenie skażenia wody odchodami.
PIVOT: a | najmniejsza objętość z 1 bakterią to miano coli, nie indeks
DLACZEGO-NIE:
a: Najmniejsza objętość wody z co najmniej 1 bakterią coli to miano coli, odwrotność indeksu.
c: Ogólna liczba bakterii psychrofilnych (22 °C) ocenia ogólne zanieczyszczenie wody, nie skażenie kałowe.
d: Ogólna liczba bakterii mezofilnych (37 °C) to odrębny wskaźnik sanitarny, nie indeks coli.
e: Stosunek bakterii psychrofilnych do mezofilnych ocenia charakter zanieczyszczenia, nie jest indeksem coli.
PROJEKT:
wiedza-ogólna: definicje indeksu coli i miana coli w higienie wody
pewność: 3
uwaga: Ściśle indeks coli dotyczy bakterii grupy coli, nie tylko gatunku Escherichia coli; opcja używa skrótu tradycyjnego dla higieny.
---
ID: CEM-ZPU1-017
TEMAT: ZPU-01
TYP: SBA
KLUCZ: c
ZASADA: ASPHER zrzesza szkoły zdrowia publicznego regionu europejskiego i dba o jakość kształcenia kadr zdrowia publicznego.
WYJAŚNIENIE:
Kształcenie profesjonalistów zdrowia publicznego dla praktyki i badań oraz jakość tego kształcenia to misja **ASPHER** — stowarzyszenia szkół zdrowia publicznego Regionu Europejskiego WHO.

EUPHA zrzesza towarzystwa zdrowia publicznego i skupia się na badaniach i praktyce, nie na szkołach i programach kształcenia.
PIVOT: a | EUPHA to stowarzyszenie towarzystw, nie szkół kształcących kadry
DLACZEGO-NIE:
a: EUPHA zrzesza krajowe towarzystwa zdrowia publicznego i wspiera badania oraz praktykę, a nie kształcenie w szkołach.
b: Traktat z Maastricht wprowadził kompetencję UE w zdrowiu publicznym, ale nie zajmuje się kształceniem kadr.
d: Karta Ottawska to dokument WHO o strategiach promocji zdrowia, nie organizacja edukacyjna.
e: WHO działa globalnie na rzecz zdrowia; kształcenie kadr zdrowia publicznego w Europie to domena ASPHER.
PROJEKT:
dowód-www: [https://aspher.org/aspher-mission-functions-objectives.html] „strengthening education and training of public health professionals for both practice and research”
pewność: 3
---
ID: CEM-ZPU1-018
TEMAT: ZPU-01
TYP: SBA
KLUCZ: a
ZASADA: Prawo do zabezpieczenia społecznego wynika z Konstytucji RP (art. 67), aktów Rady Europy i ustaw o systemie ubezpieczeń społecznych.
WYJAŚNIENIE:
Prawo obywatela do zabezpieczenia społecznego ma **źródło konstytucyjne** (art. 67 Konstytucji RP), jest potwierdzone w aktach Rady Europy (Europejska Karta Społeczna, Europejski Kodeks Zabezpieczenia Społecznego), a zakres i formy określają ustawy.

Zakres i formy zabezpieczenia określają ustawy, w tym ustawa o systemie ubezpieczeń społecznych — dlatego poprawny jest zestaw łączący wszystkie trzy poziomy.
PIVOT: d | prawa człowieka to idea; podstawą roszczeń w Polsce jest Konstytucja i ustawy
DLACZEGO-NIE:
b: Prawo konstytucyjne przysługuje obywatelowi niezależnie od przystąpienia do systemu; ustawa jedynie konkretyzuje świadczenia.
c: Ustawa o ubezpieczeniu zdrowotnym dotyczy świadczeń zdrowotnych, nie całości zabezpieczenia społecznego.
d: Powszechne prawa człowieka są ideą, ale w Polsce prawo wynika z Konstytucji, umów i ustaw.
e: Pomoc społeczna to tylko jeden, uzupełniający element zabezpieczenia społecznego.
PROJEKT:
dowód: [konstytucja__aktualny art. 67 ust. 1] „Obywatel ma prawo do zabezpieczenia społecznego w razie niezdolności do pracy ze względu na chorobę lub inwalidztwo oraz po osiągnięciu wieku emerytalnego.”
pewność: 2
---
ID: CEM-ZPU1-019
TEMAT: ZPU-01
TYP: SBA
KLUCZ: b
ZASADA: Art. 2 ustawy o zdrowiu publicznym: monitorowanie, edukacja, promocja, profilaktyka, zagrożenia środowiskowe, analiza świadczeń, badania i współpraca.
WYJAŚNIENIE:
Art. 2 ustawy o zdrowiu publicznym wymienia m.in. monitorowanie stanu zdrowia, **edukację zdrowotną**, promocję zdrowia, profilaktykę, działania wobec zagrożeń w środowisku, analizę adekwatności świadczeń i badania naukowe ze współpracą międzynarodową — to pozycje 1, 3, 4, 5, 6, 8 i 10.

Nadzór nad zoonozami, polityka wyżywienia i udostępnianie żywności nie są wymienione w art. 2 — należą do zadań Inspekcji Sanitarnej i Weterynaryjnej.
PIVOT: c | budowanie polityki wyżywienia nie jest zadaniem z art. 2
DLACZEGO-NIE:
a: Zestaw zawiera nadzór nad chorobami odzwierzęcymi i politykę wyżywienia, których art. 2 nie wymienia.
c: Zestaw zawiera budowanie polityki wyżywienia i pomija profilaktykę chorób, wymienioną w art. 2.
d: Nadzór nad zoonozami, polityka wyżywienia i udostępnianie żywności nie należą do zadań z art. 2.
e: Większość wymienionych pozycji to zadania z art. 2, więc nie można odrzucić wszystkich.
PROJEKT:
dowód: [zdrowie_publiczne__2023 art. 2 pkt 6] „analizę adekwatności i efektywności udzielanych świadczeń opieki zdrowotnej w odniesieniu do rozpoznanych potrzeb zdrowotnych społeczeństwa”
dowód: [zdrowie_publiczne__2023 art. 2 pkt 5] „działania w celu rozpoznawania, eliminowania lub ograniczania zagrożeń i szkód dla zdrowia fizycznego i psychicznego w środowisku zamieszkania, nauki, pracy i rekreacji”
pewność: 3
uwaga: Tekst z 2023 r. zawiera dodatkowo pkt 3a, 3b i 8–10 (od 2022 r.), które nie zmieniają oceny wymienionych pozycji.
---
ID: CEM-ZPU1-020
TEMAT: ZPU-01
TYP: SBA
KLUCZ: b
ZASADA: W Polsce ze środków publicznych (NFZ) pokrywa się tylko ok. 15% wydatków na leczenie stomatologiczne; resztę płacą pacjenci.
WYJAŚNIENIE:
Ze środków NFZ pokrywa się około **15%** wydatków na świadczenia stomatologiczne; około 85% stanowią prywatne wydatki pacjentów.

Przyczyną jest ograniczony koszyk świadczeń gwarantowanych i niski udział stomatologii w planie finansowym NFZ (ok. 2%), przy dominacji praktyk prywatnych.
PIVOT: c | 25% przecenia udział publiczny w stomatologii
DLACZEGO-NIE:
a: Około 5% to szacunek odsetka usług finansowanych przez państwo w niektórych wypowiedziach, nie udział w wydatkach.
c: Około 25% przecenia publiczny udział; większość leczenia stomatologicznego Polacy finansują sami.
d: Około 35% to wartość znacznie wyższa niż faktyczne finansowanie publiczne stomatologii.
e: Połowa wydatków ze środków publicznych dotyczyłaby systemu z szerokim koszykiem stomatologicznym, czego w Polsce nie ma.
PROJEKT:
wiedza-ogólna: szacunki udziału NFZ w wydatkach na stomatologię (ok. 15–20%); brak jednoznacznego źródła pierwotnego
pewność: 1
spór-klucza: [siła: średnia] dane o prywatnych wydatkach stomatologicznych nie są w Polsce systematycznie zbierane (Br Dent J 2016); szacunki wahają się od ok. 5–7% usług (PTS) do ok. 20% wydatków — wybrano wartość najczęściej podawaną w opracowaniach.
---
ID: CEM-ZPU1-021
TEMAT: ZPU-02
TYP: SBA
KLUCZ: d
ZASADA: W rozkładzie normalnym poniżej średniej minus 1 SD znajduje się ok. 16% obserwacji (68% mieści się w ±1 SD).
WYJAŚNIENIE:
49,5 kg to średnia minus jedno odchylenie standardowe (55 − 5,5). W rozkładzie normalnym w przedziale **±1 SD** mieści się ok. 68% obserwacji, więc poza nim 32%, po połowie z każdej strony — poniżej 49,5 kg jest ok. **16%** kobiet.

Reguła 68–95–99,7 wynika z symetrii krzywej Gaussa.
PIVOT: e | 32% to oba ogony łącznie, a pytanie dotyczy jednego
DLACZEGO-NIE:
a: Około 5% leży poza ±2 SD łącznie (2,5% w jednym ogonie), a tu granica to 1 SD.
b: Wartość 10% nie odpowiada żadnej wielokrotności SD w regule 68–95–99,7.
c: 15% to przybliżenie bez uzasadnienia; dokładny odsetek dla −1 SD to ok. 15,9%, czyli 16%.
e: 32% to suma obu ogonów poza ±1 SD; poniżej średniej minus 1 SD leży tylko połowa.
PROJEKT:
wiedza-ogólna: reguła 68–95–99,7 rozkładu normalnego
pewność: 3
---
ID: CEM-ZPU1-022
TEMAT: ZPU-04
TYP: SBA
KLUCZ: d
ZASADA: Promocja zdrowia to proces umożliwiający ludziom zwiększenie kontroli nad zdrowiem i jego uwarunkowaniami (Karta Ottawska, Karta Bangkocka).
WYJAŚNIENIE:
Wg WHO promocja zdrowia to **proces umożliwiający** jednostkom i społecznościom **zwiększenie kontroli** nad własnym zdrowiem i czynnikami, które je warunkują (Karta Ottawska 1986, Karta Bangkocka 2005).

Termin ukształtował się w latach 70.–80. XX w. (raport Lalonde’a 1974, Karta Ottawska 1986). Promocja zdrowia jest szersza od profilaktyki — wzmacnia potencjał zdrowia, a nie tylko zapobiega chorobom.
PIVOT: e | oddziaływanie na zachowania grupy docelowej to edukacja/profilaktyka, nie definicja promocji
DLACZEGO-NIE:
a: Termin ukształtował się w latach 70. i 80. XX w. (Lalonde 1974, Karta Ottawska 1986), nie w latach 90.
b: Promocja zdrowia nie jest synonimem profilaktyki; profilaktyka zapobiega chorobom, promocja wzmacnia zdrowie.
c: Koncepcja ochrony zdrowia realizowana przez system instytucji i norm to polityka zdrowotna.
e: Zmiana zachowań ryzykownych grupy docelowej to cel profilaktyki i edukacji, a nie definicja promocji zdrowia.
PROJEKT:
wiedza-ogólna: definicja promocji zdrowia WHO (Karta Ottawska 1986; Karta Bangkocka 2005: „process of enabling people to increase control over their health and its determinants”)
pewność: 3
---
ID: CEM-ZPU1-023
TEMAT: ZPU-04
TYP: T-OCEN
KLUCZ: e
ZASADA: Profilaktyka stomatologiczna I i II fazy obejmuje edukację, badania przeglądowe, fluoryzację i wczesne wykrywanie chorób przyzębia.
WYJAŚNIENIE: Profilaktyka pierwszej fazy zapobiega chorobie, a drugiej fazy wykrywa ją wcześnie i leczy — wszystkie pięć działań mieści się w tych fazach.
STWIERDZENIA:
1 | P | Promocja zdrowia jamy ustnej u ciężarnych i matek | Działanie pierwszej fazy: kształtuje nawyki matki i zapobiega wczesnej próchnicy u dziecka.
2 | P | Badania przeglądowe ciężarnych z leczeniem | Wczesne wykrycie i leczenie zmian to profilaktyka drugiej fazy.
3 | P | Edukacja dzieci i młodzieży o higienie i żywieniu | Kształtowanie nawyków higienicznych i żywieniowych to profilaktyka pierwszej fazy.
4 | P | Badania jamy ustnej dzieci i fluorkowanie | Fluorki zapobiegają próchnicy (I faza), a systematyczne badania wykrywają ją wcześnie (II faza).
5 | P | Edukacja o chorobach przyzębia i ich wczesne wykrywanie | Łączy zapobieganie (I faza) z wczesnym rozpoznaniem (II faza).
PIVOT: 2 | leczenie wcześnie wykrytych zmian to wciąż profilaktyka II fazy
PUŁAPKA: Udział zabiegów leczniczych nie wyklucza profilaktyki — wczesne wykrycie i leczenie to definicja profilaktyki drugiej fazy.
PROJEKT:
wiedza-ogólna: fazy profilaktyki w stomatologii (I faza — zapobieganie, II faza — wczesne wykrywanie i leczenie)
pewność: 2
---
ID: CEM-ZPU1-024
TEMAT: ZPU-02
TYP: SBA
KLUCZ: b
ZASADA: Ryzyko względne = ryzyko u eksponowanych / ryzyko u nieeksponowanych = [a/(a+b)] : [c/(c+d)].
WYJAŚNIENIE:
**Ryzyko względne** (RR) to iloraz częstości choroby u eksponowanych i nieeksponowanych: (100 : 1000) : (20 : 500) = 0,10 : 0,04 = **2,5**. Palacze mają 2,5-krotnie większe ryzyko chorób przyzębia.

RR liczy się w badaniach prospektywnych (kohortowych), bo znane są całe grupy narażonych i nienarażonych, więc można wyznaczyć zapadalność.
PIVOT: c | stosunek chorych do zdrowych to szansa, a nie ryzyko → iloraz szans
DLACZEGO-NIE:
a: 100 : 1000 to tylko ryzyko bezwzględne u palaczy, bez porównania z niepalącymi.
c: Dzielenie chorych przez zdrowych daje szanse, więc całe wyrażenie to iloraz szans (OR), nie RR.
d: To również iloraz szans zapisany inaczej (ad/bc), a nie ryzyko względne.
e: Mianownikami są sumy kolumn, co nie odpowiada ryzyku w grupie eksponowanej ani nieeksponowanej.
PROJEKT:
wiedza-ogólna: wzór na ryzyko względne w tabeli 2×2
pewność: 3
---
ID: CEM-ZPU1-025
TEMAT: ZPU-05
TYP: SBA
KLUCZ: e
ZASADA: Współczynnik umieralności niemowląt na 1000 urodzeń żywych jest czułym wskaźnikiem stanu zdrowia oraz sytuacji sanitarnej i ekonomicznej.
WYJAŚNIENIE:
**Współczynnik umieralności niemowląt** (zgony dzieci przed 1. rokiem życia na 1000 urodzeń żywych) szybko reaguje na warunki życia: higienę, żywienie, dostęp do opieki okołoporodowej i poziom zamożności.

Dlatego służy WHO i GUS do porównań stanu zdrowia i rozwoju społeczno-ekonomicznego między krajami i w czasie.
PIVOT: d | śmiertelność dotyczy chorych, umieralność całej populacji niemowląt
DLACZEGO-NIE:
a: Zachorowalność opisuje częstość konkretnych chorób, nie syntetyczny obraz warunków sanitarnych i ekonomicznych.
b: Chorobowość opisuje rozpowszechnienie choroby w danym momencie, nie warunki życia populacji.
c: Śmiertelność to odsetek zgonów wśród chorych na daną chorobę, czyli miara ciężkości choroby.
d: Śmiertelność dotyczy chorych; wskaźnikiem populacyjnym jest umieralność niemowląt na 1000 urodzeń żywych.
PUŁAPKA: Śmiertelność (case fatality) i umieralność (mortality) to różne miary; w języku potocznym bywają mylone.
PROJEKT:
wiedza-ogólna: współczynnik umieralności niemowląt jako wskaźnik stanu zdrowia i rozwoju społeczno-ekonomicznego
pewność: 3
---
ID: CEM-ZPU1-026
TEMAT: ZPU-03
TYP: SBA
KLUCZ: b
ZASADA: Dystans społeczny przecina drogi szerzenia się zakażenia; izolacja i kwarantanna są odrębnymi środkami.
WYJAŚNIENIE:
Zachowanie odległości i ograniczenie kontaktów z osobami o nieznanym statusie działa na **drogi transmisji** — utrudnia przeniesienie kropelkowe i kontaktowe, nie zmieniając źródła ani odporności.

Ustawa o chorobach zakaźnych grupuje działania przeciwepidemiczne wg ogniw łańcucha epidemicznego: źródło zakażenia, drogi szerzenia, osoby podatne.
PIVOT: e | kwarantanna dotyczy osób narażonych, a dystans — całej populacji
DLACZEGO-NIE:
a: Unieszkodliwienie źródła wymaga leczenia lub izolacji chorych, a dystans dotyczy wszystkich osób.
c: Uodpornienie osób wrażliwych zapewniają szczepienia lub przebycie zakażenia, nie dystans.
d: Izolacja to odosobnienie chorych lub podejrzanych o zakażenie, a nie zasada dla ogółu.
e: Kwarantanna to odosobnienie osób zdrowych narażonych na zakażenie, a nie zalecenie dla całej populacji.
PROJEKT:
dowód: [choroby_zakazne__2023 art. 1 pkt 1] „w celu unieszkodliwienia źródeł zakażenia, przecięcia dróg szerzenia się zakażeń i chorób zakaźnych oraz uodpornienia osób podatnych na zakażenie”
pewność: 3
treść: w trzonie „w latach 2019-2020” i „SARS-CoV” | propozycja: „w latach 2020–2022” oraz „SARS-CoV-2”
---
ID: CEM-ZPU1-027
TEMAT: ZPU-03
TYP: SBA
KLUCZ: a
ZASADA: Dekontaminacja przecinająca drogi szerzenia zakażenia jest działaniem przeciwepidemicznym; nadzór i dochodzenie służą rozpoznaniu sytuacji.
WYJAŚNIENIE:
**Dekontaminacja** to proces niszczenia biologicznych czynników chorobotwórczych przez mycie, dezynfekcję i sterylizację. Podjęta w celu przecięcia dróg szerzenia się zakażenia jest **działaniem przeciwepidemicznym**.

Dochodzenie epidemiologiczne i nadzór (indywidualny, ogólny) zbierają i analizują informacje o zakażeniach — nie unieszkodliwiają czynników chorobotwórczych.
PIVOT: b | dochodzenie wykrywa źródło i mechanizm szerzenia, ale go nie przerywa
DLACZEGO-NIE:
b: Dochodzenie epidemiologiczne wykrywa zachorowania i ustala źródła oraz mechanizmy szerzenia, a nie niszczy drobnoustroje.
c: Nadzór epidemiologiczny to obserwacja zakażonych i gromadzenie informacji, nie dekontaminacja.
d: Nadzór indywidualny to obserwacja i badania konkretnej osoby zakażonej lub podejrzanej o zakażenie.
e: Nadzór ogólny to systematyczne gromadzenie i analiza danych o zachorowaniach w populacji.
PROJEKT:
dowód: [choroby_zakazne__2023 art. 2 pkt 6] „dekontaminacja – proces niszczenia biologicznych czynników chorobotwórczych przez mycie, dezynfekcję i sterylizację”
dowód: [choroby_zakazne__2023 art. 2 pkt 8] „dochodzenie epidemiologiczne – wykrywanie zachorowań, czynnika etiologicznego oraz określanie przyczyn, źródeł, rezerwuarów i mechanizmów szerzenia się choroby zakaźnej lub zakażenia”
pewność: 3
---
ID: CEM-ZPU1-028
TEMAT: ZPU-05
TYP: SBA
KLUCZ: b
ZASADA: Rak płuca jest w Polsce najczęstszą przyczyną zgonów nowotworowych u mężczyzn i u kobiet.
WYJAŚNIENIE:
**Rak płuca** jest w Polsce pierwszą przyczyną zgonów z powodu nowotworów złośliwych zarówno u mężczyzn, jak i u kobiet (ok. 1/5 wszystkich zgonów nowotworowych).

Wynika to z dużej zachorowalności związanej z paleniem tytoniu i z późnego rozpoznawania, przy niskim odsetku 5-letnich przeżyć.
PIVOT: a | rak jelita grubego to druga przyczyna zgonów nowotworowych
DLACZEGO-NIE:
a: Rak jelita grubego jest drugą, a nie pierwszą przyczyną zgonów nowotworowych w Polsce.
c: Rak trzustki ma bardzo złe rokowanie, ale ze względu na mniejszą zachorowalność powoduje mniej zgonów niż rak płuca.
d: Umieralność z powodu raka żołądka w Polsce od dekad maleje i jest wyraźnie niższa niż z powodu raka płuca.
e: Rak nerki odpowiada za niewielki odsetek zgonów nowotworowych.
PROJEKT:
dowód-www: [https://pacjent.gov.pl/print/pdf/node/6473] „płuca – 13,7% zachorowań, najczęstsza przyczyna zgonów w wyniku nowotworu”
pewność: 3
---
ID: CEM-ZPU1-029
TEMAT: ZPU-01
TYP: SBA
KLUCZ: b
ZASADA: Koszty niewymierne to ból, cierpienie i straty psychiczne pacjenta; trudno je wycenić w pieniądzu.
WYJAŚNIENIE:
Straty fizyczne i psychiczne wynikające z bezzębia (ból, cierpienie, obniżenie jakości życia i samooceny) to **koszty niewymierne**.

W analizie ekonomicznej wyróżnia się koszty bezpośrednie (medyczne i niemedyczne — zasoby zużyte na leczenie), pośrednie (utrata produktywności) i niewymierne, których nie da się wprost wyrazić w pieniądzu.
PIVOT: c | koszty pośrednie to utrata produktywności, nie cierpienie
DLACZEGO-NIE:
a: Koszty niemedyczne to bezpośrednie wydatki poza leczeniem, np. dojazd i opieka, nie straty psychiczne.
c: Koszty pośrednie to utracona produktywność wskutek choroby (absencja, przedwczesny zgon), nie cierpienie.
d: Koszty bezpośrednie to zasoby zużyte na diagnostykę, leczenie i opiekę, nie ból i cierpienie.
e: Koszty medyczne to wydatki na świadczenia zdrowotne, np. protezy, a nie straty psychiczne.
PROJEKT:
dowód-www: [https://pmc.ncbi.nlm.nih.gov/articles/PMC7856133/] „Intangible costs are a more conceptual cost compound trying to input a cost on pain, suffering”
pewność: 3

```

[attachment: zpu1.txt]

## Assistant

_[Claude used Bash]_

**Claude created `KARTA-ROZJEMCY.md`**

```markdown
# KARTA ROZJEMCY — rozbieżności kluczy, bazy CEM LDEK

Pisarz (z pełnym uzasadnieniem i blokami) i niezależny ślepy rozwiązujący wskazali różne klucze. Rozstrzygasz każdy przypadek ze źródłem w ręku.

Dane: `/home/claude/rozjemca/spory.md` — dla każdego pytania: treść, opcje, klucz i PROJEKT pisarza, klucz i podstawa ślepego.
Źródła: akty lokalnie `/home/claude/zrodla/akty/` (indeks `_INDEKS.txt`, w tym KEL: `kel_zestawienie__2024.txt` = brzmienie KEL 2003 + nowe, `kel__2025.txt`), resztę przez WebSearch/WebFetch (ERC — polskie tłumaczenia PRC, PubMed/PMC; ZUS; WHO).

Zasada klucza: odpowiedź oczekiwana przez CEM w dacie bazy (koniec 2023 / koniec 2024); rok wytycznych podany w trzonie jest wiążący. Gdy żadna opcja nie jest w pełni poprawna — najlepsza dostępna + spór.

Dla każdego pytania zapisz do `/home/claude/rozjemca/werdykty.tsv` (tabulator):
`kod	klucz_końcowy(a-e)	siła_sporu(niska/średnia/wysoka)	uzasadnienie z konkretnym źródłem (≤ 40 słów)	do_recenzji(tak/nie)`

Nie edytuj plików pisarzy ani narzędzi. Na koniec krótko: ile utrzymanych kluczy pisarza, ile zmienionych (kody).

```

Gotowe są paczki zdrowia publicznego cz. 1 i cz. 3. Zostały dwie paczki do napisania: zdrowie publiczne cz. 4 (pisarz ma za sobą 12 z ok. 26 pytań) i ratunkowa cz. 1 (15 z 30).

**Bilans na teraz:**
- **Zgodność kluczy:** w 421 pytaniach pisarz i ślepy rozwiązujący wskazali ten sam klucz w 412, czyli 97,9%. Rozbieżności jest 9.
- **Dowody:** wszystkie cytaty z ustaw i z KEL zgadzają się słowo w słowo z lokalnymi tekstami. Żadne pytanie nie zostało bez dowodu.

**9 rozbieżności, które trafią do rozjemcy:**
- **Bioetyka:** BIO1-044, BIO1-113, BIO2-005, BIO2-010, BIO2-017
- **Ratunkowa:** MRA1-118, MRA2-014, MRA2-030
- **Zdrowie publiczne:** ZPU1-005

Rozjemca dostanie wszystkie spory jednym zbiorem, gdy skończą się dwie ostatnie paczki. Instrukcję dla niego już przygotowałem.

[attachment: KARTA-ROZJEMCY.md]

## Assistant

Zdrowie publiczne cz. 4 jest gotowe: 26 pytań, 0 błędów, każde pytanie ma dowód. Gotowych jest 16 z 17 paczek pisarzy. Brakuje tylko medycyny ratunkowej cz. 1, a po niej ruszy rozjemca.

W tej paczce jest jedna poważna wada treści CEM. W ZPU2-013 wszystkie cztery stwierdzenia to prawdziwe kryteria badań przesiewowych. Opcje zawierają jednak same pary, a zestawu „1, 2, 3 i 4” nie ma. Pisarz wybrał „2 i 4”, ślepy rozwiązujący „1 i 2”. Rozjemca to rozstrzygnie, ale pytanie i tak trafi na listę do recenzji jako wada treści. Pisarz proponuje dopisać zestaw „1, 2, 3 i 4”. Treści CEM nie zmieniam, więc to decyzja dla Ciebie.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie 17 paczek gotowe: **477/477 pytań, 0 błędów kontraktu**. Zgodność pisarz–ślepy **465/477 (97,5%)**. Puszczam rozjemcę na 12 rozbieżności.

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

Gotowe i sprawdzone automatycznie: 477 pytań, klucze rozłożone równo (a 94, b 101, c 99, d 97, e 86), 435 SBA + 42 statement_set. Rozjemca pracuje nad 12 sporami; jeśli zmieni któryś klucz, bloki tego pytania przepiszę przed wsadem.

## Assistant

_[Claude used SendMessage]_

Rozjemca rozstrzygnął wszystkie 12 sporów. W 11 utrzymał klucz pisarza, w 1 go zmienił: w MRA1-118 (udar cieplny, pytanie z przeczeniem) poprawny klucz to A. Polskie tłumaczenie ERC 2021 podaje dosłownie brzmienie opcji B, więc fałszywa jest A (0,5°C/min). Pisarz przepisuje teraz bloki tego jednego pytania.

Na listę do Twojej recenzji trafia 7 pytań:
- BIO1-113, BIO2-017 i ZPU2-013 — wady treści CEM, żadne źródło nie rozstrzyga między opcjami;
- MRA2-014, ZPU1-005 i MRA1-003 — klucz bez mocnego źródła;
- BIO1-044 — spór o zakres przepisu.

Po przepisaniu tego pytania robię wsad.

## Assistant

Building final set and SQL.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Test 1 wiersza OK (trigger wyrenderował wyjaśnienie). Wgrywam resztę — 4 agentów, po jednym przedmiocie (rozłączne tematy, więc bez kolizji numeracji).

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Bash]_

Raport mam już zebrany. Czekam na wgranie danych przez czterech agentów. Ryciny EKG zapisałem w Twoim folderze `Baza pozostale/ryciny_EKG/`.

## Assistant

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

Bioetyka: z 6 plików SQL weszły 2 (50 pytań). Pierwszemu agentowi zabrakło kontekstu, więc pliki puszczam teraz po jednym na agenta: 03 i 04 równolegle, 05 i 06 po nich, żeby numery ID w tych samych tematach się nie zderzyły.

Agenci przepisują SQL ręcznie z pliku, więc mogą w nim przekręcić znak. Dlatego po wgraniu porównam każde z 477 pytań z wersją lokalną: treść, opcje, klucz, wszystkie bloki UFO i flagi. Zapytanie kontrolne jest już gotowe.

## Assistant

Orzecznictwo jest w bazie w całości: 78 z 78 pytań, wszystkie 4 pliki weszły bez błędów. Numeracja w ORZ-01…04 jest ciągła i bez luk.

Agent przepisywał SQL do bazy ręcznie, więc wynik i tak sprawdzę wspólnym zapytaniem kontrolnym po zakończeniu wsadu. Czekam jeszcze na:
- zdrowie publiczne,
- medycynę ratunkową,
- bioetykę, pliki 03–06 (z 6 plików weszły na razie 01 i 02).

## Assistant

Bioetyka, plik 04 wszedł: 25 pytań, BIO1-076…100. Gdy skończy się plik 03, puszczę pliki 05 i 06.

## Assistant

_[Claude used Agent]_

Bioetyka: weszły już 4 z 6 plików, czyli 100 pytań. Pliki 05 i 06 (ostatnie 37 pytań) wgrywa teraz jeden agent, jeden po drugim. Na raport czekają jeszcze wsady zdrowia publicznego i medycyny ratunkowej.

## Assistant

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Zdrowie publiczne jest w bazie w komplecie: 113 pytań. Przy tym wsadzie wyszedł jeden błąd pisarza. Pytanie CEM-ZPU2-024 (wycofanie zgody na udział w badaniu klinicznym) trafiło do tematu bioetyki BIP-05, a powinno być w ZP. Przeniosę je do ZPU-01, gdy skończy się ostatni wsad bioetyki, żeby nie wejść mu w numerację. Nikt jeszcze nie odpowiadał na to pytanie, więc zmiana ID jest bezpieczna.

Zostały dwa wsady: medycyna ratunkowa i ostatnie pliki bioetyki.

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

Bioetyka jest w bazie w komplecie: 137 pytań. Pytanie ZPU2-024 (wycofanie zgody na badanie kliniczne) przeniosłem z tematu bioetyki BIP-05 do ZPU-01 jako zpu-01-038. Przez to w BIP-05 został wolny numer 008. Nie przeszkadza to w działaniu, bo kolejne pytania numerują się od najwyższego numeru w temacie.

Czekam już tylko na wsad medycyny ratunkowej. Potem jednym zapytaniem porównam w bazie wszystkie 477 pytań z wersją lokalną, znak po znaku.

## Assistant

Now verification across all 477 rows.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

0 rozjazdów na 477 pytaniach (treść, opcje, klucz, wszystkie bloki, flagi). Synchronizuję liczniki.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `RAPORT-CEM-ZP-MR-ORZ-BIP.md`**

```markdown
# Bazy CEM LDEK: zdrowie publiczne, medycyna ratunkowa, orzecznictwo, bioetyka i prawo medyczne — raport (2026-11-05)

Supabase `unfcpipxraiyacyzqanh`, przedmioty `ldek-zdrowie-publiczne`, `ldek-medycyna-ratunkowa`, `ldek-orzecznictwo`, `ldek-bioetyka-prawo-medyczne`. `source='cem'`, UFO 3.0 (`blocks_status='reviewed'`, `blocks_source='writer'`).

## 1. Stan w bazie

| Przedmiot | batch_label | source_code | Pytań | Aktywnych |
|---|---|---|---|---|
| Zdrowie publiczne | cem_zpu_ldek_2026/1 | CEM-ZPU1-001…083 (bez 080 — luka w źródle), CEM-ZPU2-001…031 | 113 | 113 |
| Medycyna ratunkowa | cem_mra_ldek_2026/1 | CEM-MRA1-001…119, CEM-MRA2-001…030 | 149 | 146 |
| Orzecznictwo | cem_orz_ldek_2026/1 | CEM-ORZ1-001…063, CEM-ORZ2-001…015 | 78 | 78 |
| Bioetyka i prawo medyczne | cem_bip_ldek_2026/1 | CEM-BIO1-001…115, CEM-BIO2-001…022 | 137 | 137 |
| **Razem** | | | **477** | **474** |

- **Nowe tematy:**
  - ZPU-01 … ZPU-05
  - MRA-01 … MRA-05
  - ORZ-01 … ORZ-04
  - BIP-01 … BIP-05 (prefiks BIO jest zajęty przez biochemię)
- **Liczniki:** `question_count` zsynchronizowany i równy liczbie aktywnych pytań.
- **Kontrola po wsadzie:** dla każdego z 477 wierszy porównałem w Postgresie md5 z:
  - tematu, trzonu, opcji, klucza,
  - zasady, wyjaśnienia, pułapki,
  - komentarzy do dystraktorów i stwierdzeń (uzasadnienie, etykieta, korekta),
  - flag tasowania i aktywności.

  Wynik: **0 rozjazdów** względem plików lokalnych. Wyjaśnienia wyrenderował trigger, żadne pytanie nie zostało bez `explanation`.
- **Typy pytań:** 435 SBA, 42 statement_set.
- **Rozkład kluczy:** a 94, b 101, c 99, d 97, e 86.

## 2. Jak powstały klucze

CEM nie podaje kluczy. Literatury podręcznikowej do tych przedmiotów praktycznie nie ma, więc źródłem były przepisy i wytyczne:

- **Akty prawne** (ok. 70 tekstów jednolitych z API Sejmu, wersje ≤ 2023 i aktualne): ustawa o zawodach lekarza, ustawa o prawach pacjenta, ustawa o izbach lekarskich, ustawa o działalności leczniczej, ustawa zasiłkowa, ustawa o emeryturach i rentach z FUS, ustawa o systemie ubezpieczeń społecznych, ustawa wypadkowa, ustawa o KRUS, ustawa o rehabilitacji osób niepełnosprawnych, ustawa o PRM, ustawa o zdrowiu publicznym, ustawa o chorobach zakaźnych, Kodeks karny, Kodeks cywilny, Kodeks pracy oraz rozporządzenia (dokumentacja medyczna, choroby zawodowe, orzekanie, e-ZLA, biegli, kierowcy, DPK, KPP).
- **KEL:** tekst obowiązujący od 1.01.2025 i zestawienie NRL 3/24/IX z brzmieniem KEL 2003.
- **Wytyczne ERC 2015/2021:** głównie polskie tłumaczenia PRC.
- **Inne:** WHO, NFZ, AOTMiT, NIZP PZH, ZUS.

Proces:

- **17 pisarzy:** klucz, temat i bloki UFO 3.0 z dowodem w PROJEKT. Cytaty z aktów i z KEL (ok. 600) narzędzie potwierdziło dosłownie.
- **8 ślepych rozwiązujących:** pracowali bez dostępu do kluczy pisarzy.
- **Zgodność w 1. rundzie:** **465/477 (97,5%)**.
- **12 rozbieżności rozstrzygnął rozjemca ze źródłem:** 11 kluczy pisarza utrzymał, 1 zmienił: **CEM-MRA1-118 → a** (tłumaczenie PRC ERC 2021 podaje dosłownie brzmienie opcji B, więc fałszywa jest opcja A, 0,5°C/min).

**Zasada klucza:** obowiązuje odpowiedź oczekiwana przez CEM w dacie bazy (18.12.2023 / 27.11.2024). Rok wytycznych podany w trzonie jest wiążący. Jeśli prawo albo wytyczne zmieniły się później, wyjaśnienie zawiera rzeczowe zdanie o stanie obecnym (lista w sekcji 5).

## 3. Zmiany treści względem PDF CEM (tylko błędy techniczne)

| Kod | Zmiana |
|---|---|
| CEM-MRA1-012 | Opcje w PDF zepsute konwersją na format czasu („03:01”, „30:02:00”). Przywrócone proporcje: 3 : 1, 5 : 1, 5 : 2, 15 : 2, 30 : 2. |
| CEM-MRA1-016 | Opcja B: uszkodzony znak „10/`” zamieniony na „10/min”. |
| CEM-ZPU1-024 | Tabela-rycina przepisana na tekst (3 wiersze z liczebnościami). |
| CEM-MRA1-087 | Końcówka trzonu („są czynnikami ryzyka:”) przeniesiona pod listę stwierdzeń. |
| CEM-ORZ1-031 | Opcje to same litery kodów (A–E), więc tasowanie wyłączone. |

## 4. Do zrobienia ręcznie

- **Ryciny EKG** (pytania wgrane jako **nieaktywne**). Po dodaniu ryciny w adminie trzeba je aktywować. Pliki PNG leżą w `Downloads/Baza pozostale/ryciny_EKG/`.
  - CEM-MRA1-015 → **mra-03-006** (częstoskurcz komorowy z tętnem)
  - CEM-MRA1-028 → **mra-01-008** (migotanie komór)
  - CEM-MRA1-049 → **mra-01-015** (migotanie komór z łyżek)

## 5. Do recenzji (człowiek)

**Wady treści CEM, które klucz obchodzi najlepszą dostępną opcją** (treść zostawiona zgodnie z zasadą „CEM w oryginale”; decyzja o ewentualnej zmianie należy do właściciela):

- **CEM-ZPU2-013 (zpu-04-018):** wszystkie 4 stwierdzenia to kryteria skriningu, a opcje to same pary. Klucz e. Propozycja: dodać zestaw „1, 2, 3 i 4”.
- **CEM-BIO1-113 (bip-04-032):** dwie opcje „nie są” zadaniem OIL — rejestr techników dentystycznych i Centralny Rejestr Lekarzy (prowadzi go NRL). Klucz e.
- **CEM-BIO2-017 (bip-03-050):** żadna opcja nie oddaje kryterium z art. 43 ustawy o prawach pacjenta. Klucz a.
- **CEM-BIO2-015 (bip-03-048):** opcje B i C mają identyczne brzmienie (duplikat w źródle).
- **CEM-ZPU2-001 (zpu-04-017):** opis pasuje do profilaktyki III fazy, której nie ma wśród opcji. Klucz: „wtórna”.
- **CEM-MRA1-074 (mra-04-014):** brak zestawu z wszystkimi prawdziwymi stwierdzeniami (1, 3, 5). Zapisane jako SBA.
- **CEM-MRA1-045 (mra-01-013):** klucz zawiera drogę dotchawiczą. Od ERC 2010 leki w NZK podaje się tylko dożylnie lub doszpikowo.
- **Literówki i drobne wady zostawione w treści:**
  - BIO1-007 („obwieszczenie” zamiast komunikatu)
  - BIO1-063 (literówki w opcjach c i e)
  - BIO1-084 (stwierdzenie dłuższe niż 200 znaków, więc pytanie zapisane jako SBA)
  - MRA1-038 (kołnierz Schantza)
  - MRA1-079 (bolus 0,5 mg dożylnie w opcji klucza)
  - MRA1-116 („głęboka” temperatura 33°C)
  - ORZ1-015 (papierowe druki ZLA)
  - ORZ2-011 („wymiary”)
  - ZPU1-026 (SARS-CoV, lata 2019–2020)

**Klucz z pewnością 1 lub spór średni/wysoki:**

- BIO1-010 (bip-03-004): sprzeciw osoby bliskiej, klucz d — sąd (art. 40 ust. 3a–3b u.z.l.). Ślepy rozwiązujący wybrał ten sam klucz.
- BIO1-044 (bip-02-007), BIO1-101, BIO2-005
- MRA1-003 (mra-01-002): diureza „około” — 30 ml/h według ERC 2021, a według ERC 2015 ok. 70 ml/h
- MRA1-004: START, odroczona = zielony w polskiej nomenklaturze
- MRA1-051, MRA1-059: odma prężna; ATLS 10 zaleca IV–V międzyżebrze
- MRA1-062 (rękoczyn Esmarcha)
- MRA1-093
- MRA1-109
- MRA1-114
- MRA1-118 (niska po rozjemcy)
- MRA2-006
- MRA2-014 (mra-03-038): próg hipoglikemii 60 mg/dl, w części podręczników 50 mg/dl
- MRA2-030 (mra-01-040): „dziecko” według ERC 2021 = 0–18 lat
- ORZ2-014: biegły przy kilku sądach okręgowych
- ZPU1-005 (zpu-04-001): filary promocji zdrowia, brak pierwotnego źródła
- ZPU1-020: udział NFZ w wydatkach na stomatologię to szacunek

**Aktualność — klucz według daty bazy, wyjaśnienie opisuje stan obecny:**

- **Nowy KEL od 1.01.2025:**
  - BIO1-012, -030, -043, -044, -045, -052, -062, -086, -090, -094, -096, -107
  - BIO2-001, -005, -013
  - Zmiany merytoryczne: BIO1-055 (art. 19 bez zakazu sprzeciwu wobec konsultacji), BIO1-080 (brak przepisu o towarzystwach), BIO1-081 (art. 71 zamiast zakazu reklamy)
- **Deklaracja Helsińska 2024:** BIO1-061
- **e-ZLA od 1.12.2018:** ORZ1-049, ORZ1-050
- **Art. 17 ustawy zasiłkowej:** ORZ1-010 (zmiany 13.04.2026 i 1.01.2027)
- **Art. 283 Kodeksu pracy:** ORZ2-009 (grzywny od 8.07.2026)
- **Ustawa o badaniach klinicznych 2023:** ZPU2-024
- **Ustawa o zawodach lekarza:** BIO1-026 (próg 13 lat w art. 25)
- **ERC:** MRA1-045 (droga dotchawicza)

## 6. Ryzyka

- **Medycyna ratunkowa:** pełne teksty ERC 2021 są za paywallem.
  - Dowody to głównie fragmenty polskich tłumaczeń PRC i innych stron (WebFetch). Nie potwierdzono ich automatycznie znak w znak, w przeciwieństwie do cytatów z aktów i KEL.
  - Ślepe rozwiązania w MRA częściowo opierały się na wiedzy o wytycznych bez lektury źródła.
- **Zdrowie publiczne:** część pytań (epidemiologia, demografia, modele teoretyczne) stoi na wiedzy ogólnej (`wiedza-ogólna` w PROJEKT), bez jednego kanonicznego źródła.
- **Bloki UFO:** przeszły automatyczne bramki kontraktu (0 FAIL) i dowody. Ślepej recenzji redakcyjnej bloków nie robiono, ślepo sprawdzone są tylko klucze.

## 7. Mapowanie i pliki

`select source_code, id, topic_id, correct_option_id from questions where batch_label in ('cem_zpu_ldek_2026/1','cem_mra_ldek_2026/1','cem_orz_ldek_2026/1','cem_bip_ldek_2026/1') order by source_code;`

Pliki robocze sesji:

- `/home/claude/praca/*.txt` — bloki i PROJEKT z dowodami
- `final/final.jsonl` — wsad
- `slepe/*.tsv` — ślepe rozwiązania
- `rozjemca/werdykty.tsv`
- `zrodla/akty/` — teksty aktów

```

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

Wszystkie 477 pytań CEM z czterech przedmiotów są w bazie z kluczami i wyjaśnieniami UFO 3.0. Aktywnych jest 474; 3 pytania z EKG czekają na ryciny. Po wsadzie porównałem każde pytanie z wersją roboczą: treść, opcje, klucz, wszystkie bloki i flagi zgadzają się w 100%. Liczniki pytań w tematach też są zsynchronizowane.

| Przedmiot | Pytań | Tematy |
|---|---|---|
| Zdrowie publiczne | 113 | ZPU-01…05 |
| Medycyna ratunkowa | 149 (146 aktywnych) | MRA-01…05 |
| Orzecznictwo | 78 | ORZ-01…04 |
| Bioetyka i prawo medyczne | 137 | BIP-01…05 (BIO jest zajęte przez biochemię) |

**Skąd klucze, skoro literatury nie ma:**
- **Źródła:** ok. 70 tekstów jednolitych ustaw i rozporządzeń z API Sejmu, w wersji z daty bazy i aktualnej. Do tego KEL w wersji 2003 i 2025 oraz polskie tłumaczenia wytycznych ERC.
- **Cytaty:** ok. 600 cytatów z ustaw i KEL sprawdziłem automatycznie, słowo w słowo.
- **Kontrola kluczy:** pisarz i niezależny rozwiązujący bez dostępu do kluczy zgodzili się w 465 z 477 pytań (97,5%). 12 sporów rozstrzygnął rozjemca ze źródłem. Zmienił tylko jeden klucz: MRA1-118 na A, bo tłumaczenie ERC 2021 podaje dosłownie brzmienie opcji B.
- **Zasada klucza:** obowiązuje odpowiedź, której CEM oczekiwał w dacie bazy. Jeśli prawo się później zmieniło (nowy KEL od 2025, e-ZLA, nowelizacje ustawy zasiłkowej i Kodeksu pracy), wyjaśnienie ma jedno zdanie o stanie obecnym.

**Do zrobienia po Twojej stronie:**
- **Ryciny EKG:** pytania mra-03-006, mra-01-008 i mra-01-015 są nieaktywne. Pliki PNG leżą w `Baza pozostale/ryciny_EKG/`. Dodaj je w adminie i aktywuj pytania.
- **Wady treści CEM:** zostawiłem oryginał i wybrałem najlepszą dostępną opcję. Jeśli chcesz poprawić treść, to Twoja decyzja:
  - ZPU2-013: brakuje zestawu „1, 2, 3 i 4”.
  - BIO1-113: dwie opcje nie są zadaniem izby okręgowej.
  - BIO2-017: żadna opcja nie oddaje kryterium z ustawy.
  - BIO2-015: dwie opcje mają identyczne brzmienie.
  - ZPU2-001: brak opcji „profilaktyka III fazy”.
  - MRA1-074: brak zestawu ze wszystkimi prawdziwymi stwierdzeniami.

**Najsłabsza jest medycyna ratunkowa.** Pełne teksty ERC 2021 są za paywallem, więc cytatów z wytycznych nie dało się sprawdzić automatycznie tak jak ustaw. Bloki wyjaśnień przeszły bramki kontraktu UFO, ale ślepo sprawdzane były tylko klucze, nie treść wyjaśnień.

W trakcie poprawiłem dwa błędy techniczne w PDF CEM: opcje MRA1-012 zamienione w Excelu na godziny („30:02:00”) i uszkodzony znak w MRA1-016.

Raport z pełną listą do recenzji jest w projekcie jako `claude/RAPORT-CEM-ZP-MR-ORZ-BIP.md`. Archiwum plików roboczych zapisałem w `Baza pozostale/_claude_praca/`.

[attachment: RAPORT-CEM-ZP-MR-ORZ-BIP.md]
