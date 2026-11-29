# Ortodoncja baza danych

## Assistant

_[Claude used prepare_session]_

## Human

Podpinam folder z bazą z ortodoncji. CO trzeba z tym robić? powrzucać do supabase jako CEM, rozwiązać, posegregować na tematy, dorobić wyjaśnienia UFO i zweryfikować to i z książką w txt na dysku google z ortodoncji. Jest plik txt dobrze zrobiony i korepondujacy z kazdym rozdzialem. Książka będca podstawą leży w folderze Zenit Labs na Google Drive, ortodoncja -> txt. na txt bedzie ci pracowac się szybcije. zanim zaczniesz - potiwerdz, ze masz dostęp do wszystkiego.

## Assistant

Sprawdzam dostęp do trzech rzeczy: folderu ortocem, książki na Drive i Supabase.

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__get_file_metadata]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Google_Drive__read_file_content]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystko mam, możemy jechać. Poniżej co dokładnie widzę.

**Folder `ortocem` na Twoim kompie** ✅
- `LDEK-ortodoncja.pdf` (Część 1, zmodyfikowana 01.06.2026): 246 pytań, numeracja od 1 do 247. Nr 2 nie ma w samym PDF-ie, to luka w źródle, a nie błąd odczytu.
- `LDEK-ortodoncja_2.pdf` (Część 2, z 18.12.2023): tylko 10 pytań.
- Klucza odpowiedzi nie ma w żadnym z nich, więc wszystko rozwiązuję sam.
- Tekst wyciąga się czysto, OCR nie będzie potrzebny.

**Książka na Drive** ✅ (Zenit Labs → Książki → Ortodoncja → `.txt`)
- Pliki TXT są dla rozdziałów 2–13. Rozdz. 4, 7 i 9 są dodatkowo pocięte na PARTy. Otworzyłem na próbę rozdz. 5 (Karłowska, klasyfikacja Angle'a) i czyta się dobrze.
- Nie ma TXT dla rozdziału 1. PDF-a rozdz. 1 też nie ma, więc pewnie to wstęp albo historia. Jeśli jakieś pytanie CEM do niego trafi, oznaczę je jako „brak pokrycia w źródle”.

**Supabase („Kurs na LDEK”)** ✅
- Ortodoncja to `ldew-ortodoncja`: 12 tematów `ORT-01…ORT-12`, które pasują 1:1 do rozdziałów 2–13 książki. Jest tam 759 pytań, wszystkie `source='own'`, a CEM-owych jeszcze nie ma ani jednego.
- Zrobię to dokładnie tak, jak było z perio: `source='cem'`, `source_code` w stylu `CEM-ORT1-xxx`, `batch_label` w stylu `cem_ort_ldek_2026/…`, `explanation_blocks` UFO (correctReason / distractors / trap / pivot / takeaway / version), `blocks_source='writer'`, a na końcu UPDATE `question_count`.

**Jak to ogarnę**
1. Parsuję oba PDF-y i scalam je w jeden zbiór. Duplikaty między Częścią 1 a 2 usuwam.
2. Przypisuję każde pytanie do tematu ORT-01…12.
3. Rozwiązuję wszystkie i każdą odpowiedź sprawdzam z TXT konkretnego rozdziału, z cytatem.
4. Dopisuję wyjaśnienia UFO.
5. Robię audyt techniczny i ślepą recenzję w osobnym agencie.
6. Daję Ci raport z pytaniami „do decyzji”: tymi, gdzie książka milczy albo gdzie klucz jest dyskusyjny.
7. Generuję SQL, a do bazy wrzucam go dopiero po Twoim OK.

**Jedna rzecz, o której warto wiedzieć:** część Twoich pytań `own` to parafrazy pytań CEM. Przykład: `ort-06-017` o czepcu z procą bródkową to przerobione CEM nr 6. Planuję wrzucić CEM-y obok, jako osobne rekordy, bo student ma się nauczyć oryginalnego sformułowania. Bliźniaki `own` oznaczę tylko w raporcie i nic w nich nie zmienię. Jeśli wolisz te parafrazy wyłączyć, daj znać.

Mam startować?

## Human

Część tak. Natomiast -  rekrutujesz tylko agentow ile trzeba, nie robisz zadnych pilotów, naprawiasz co trzeba, rozwiazujesz spory i konczysz wsadem. Nie wyłączamy nic, bazę przerabiamy taką, jaka jest pierwotna i deployujemy. Bazę, którą dostałeś to jest baza CEM i ma się pod CEM pozycjonować na stronie (reszta jest autorska). Czy teraz wszystko jasne? nie startuj zanim nie wyjansimy wszystkiego

## Assistant

Zanim odpowiem, sprawdzę jeszcze, jak w bazie siedzą CEM-y z perio i co na stronie decyduje o tym, że pytanie wyświetla się jako CEM.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Jasne, przyjmuję te zasady. Spisuję, jak je rozumiem, i na końcu zostały mi dwie sprawy do Twojej decyzji.

**Jak to rozumiem**
- **Pozycjonowanie CEM.** Wszystkie 256 rekordów dostaje `source='cem'` i `source_exam = 'Baza pytań LDEK (CEM) — ortodoncja'`, tak samo jak perio, protetyka i zachowawcza. Dzięki temu na stronie pokażą się jako CEM, a Twoje 759 pytań `own` zostaje autorskie i nikt ich nie dotyka.
- **Baza zostaje taka, jak w oryginale.** Treść pytań i opcji przepisuję słowo w słowo. Jeśli CEM ma literówkę albo przestarzałe sformułowanie, to tak zostaje. Poprawiam tylko technikę: straight quotes, apostrofy, łamanie linii i odpowiedzi „wszystkie powyższe”.
- **Klucz rozwiązuję sam, według książki.** Jeśli wynik jest niejednoznaczny, rozstrzygam to sam, z cytatem z TXT. Wyjaśnienia piszę czysto, bez formułek typu „klucz mówi X, ale…”. Do Ciebie wraca tylko gotowy wsad, bez listy „do decyzji”.
- **Część 2 (2023, 10 pytań)** wchodzi razem z resztą jako `CEM-ORT2-xx`. Jeśli jakieś pytanie powtarza się dosłownie w Części 1, wstawiam je raz, z kodem z Części 1.
- **Pytania typu „prawdziwe są odpowiedzi A i B”** dostają `disable_option_shuffle=true`. Inaczej po przetasowaniu opcji litery przestałyby się zgadzać.
- **Agenci.** Bez pilota. Kilku piszących równolegle, podzielonych blokami tematów ORT-01…12. Do tego ślepa recenzja w osobnych agentach. Potem naprawiam, rozstrzygam spory, robię audyt techniczny i wrzucam wsad do Supabase.

**Do Twojej decyzji**

1. **Pytanie nr 56 ma obrazek.** To schemat profilu wg Izarda i Schwarza, bez niego pytanie nie ma sensu. Wyciągnę go z PDF-a jako PNG. Nie mam jednak dostępu do Supabase Storage (bucket `question-images`). Przez SQL tego nie wrzucę, a nie chcę tego obchodzić. Dwie opcje:
   - (a) pytanie idzie aktywne razem z resztą, a Ty od razu po deployu wrzucasz PNG przez panel admina. Dam Ci plik i ID. Rekomenduję to.
   - (b) dasz mi inną drogę uploadu.
2. **Rozdział 1 książki nie ma TXT.** Jeśli pytanie dotyczy materiału spoza rozdz. 2–13, np. historii ortodoncji, rozwiązuję je na podstawie wiedzy ogólnej i literatury, bez cytatu z książki. Mam tak zrobić?

Daj znać co do tych dwóch punktów i startuję.

## Human

1. dajesz pytanie, ja recznie przez panel admina wrzucę foto
2. ta, jebać. najwyzej z wiedzy ogolnej, ale watpie zeby z przedmowy cos bylo

## Assistant

Startuję: parsuję oba PDF-y, ściągam TXT książki do roboty i podglądam format bloków UFO z perio.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Mam już cały kontekst: format CEM w bazie (zestawy „1, 2 i 3”, bez „Prawidłowa odpowiedź to:”), kontrakt UFO v3 i triggery. Teraz parsuję pytania.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `parse_cem.py`**

```python
"""Parsuje CEM ortodoncja (cz. 1 i cz. 2) do JSONL w konwencji bazy (jak PER/ZAC)."""
import json, re, sys

def norm_quotes(s):
    # „…” zostają; proste " -> typograficzne; ” cale (0,018”) zostaje bo to U+201D
    out, open_ = [], True
    for ch in s:
        if ch == '"':
            out.append('„' if open_ else '”'); open_ = not open_
        else:
            out.append(ch)
    return ''.join(out)

def clean(s):
    s = re.sub(r'\s+', ' ', s).strip()
    s = s.replace("'", "’")
    return norm_quotes(s)

SET_RE = re.compile(r'^(tylko\s+)?\d+(\s*,\s*\d+)*\.?$', re.I)

def norm_option(t):
    t = clean(t)
    t = re.sub(r'\.$', '', t) if not re.search(r'\b(np|itp|itd|m\. ?ż|r\. ?ż|ok)\.$', t) else t
    m = SET_RE.match(t)
    if m:
        pre = 'tylko ' if t.lower().startswith('tylko') else ''
        nums = re.findall(r'\d+', t)
        if len(nums) == 1:
            return pre + nums[0]
        return pre + ', '.join(nums[:-1]) + ' i ' + nums[-1]
    return t

def split_opts_line(line):
    # "A. 1,5. B. 1,3. C. 3,5." -> lista; tylko gdy linia zaczyna się od markera opcji
    parts = re.split(r'\s+(?=[B-E]\.\s)', line)
    return parts

def parse_block(num, lines, part):
    # lines: surowe linie po nagłówku
    body = []
    for l in lines:
        l = l.rstrip()
        if not l.strip():
            continue
        if re.match(r'^[A-E]\.\s', l.strip()):
            body.extend(split_opts_line(l.strip()))
        else:
            body.append(l.strip())
    # opcje = ostatni ciąg od 'A. '
    start = max(i for i, l in enumerate(body) if l.startswith('A. '))
    stem_lines, opt_lines = body[:start], body[start:]
    opts, exp = [], 'A'
    for l in opt_lines:
        m = re.match(r'^([A-E])\.\s+(.*)$', l)
        if m and m.group(1) == exp:
            opts.append([m.group(1).lower(), m.group(2)]); exp = chr(ord(exp) + 1)
        else:
            opts[-1][1] += ' ' + l
    stem, stmts, had_pa = [], [], False
    for l in stem_lines:
        if re.match(r'^Prawidłowa odpowiedź to:?$', l):
            had_pa = True; continue
        m = re.match(r'^(\d+)\)\s+(.*)$', l)
        if m and (not stmts or int(m.group(1)) == stmts[-1][0] + 1) and (stmts or int(m.group(1)) == 1):
            stmts.append([int(m.group(1)), m.group(2)])
        elif stmts:
            stmts[-1][1] += ' ' + l
        else:
            stem.append(l)
    stem_txt = clean(' '.join(stem))
    st_clean = []
    for n, t in stmts:
        t = clean(t)
        t = re.sub(r'[;.,]$', '', t).strip()
        st_clean.append((n, t))
    text = stem_txt
    if st_clean:
        text += '\n\n' + '\n'.join(f'{n}) {t}' for n, t in st_clean)
    options = [{'id': i, 'text': norm_option(t)} for i, t in opts]
    disable = any(re.search(r'prawdziwe są odpowiedzi|odpowiedzi [A-E]\b|wszystkie wymienione|żadna z|żadne z', o['text'], re.I) for o in options)
    code = f'CEM-ORT{part}-{num:03d}'
    return {'code': code, 'part': part, 'num': num, 'text': text, 'options': options,
            'n_statements': len(st_clean), 'had_prawidlowa': had_pa, 'disable_option_shuffle': disable,
            'raw': '\n'.join(lines).strip()}

def parse_p1(path):
    raw = open(path, encoding='utf-8').read().replace('\f', '\n')
    chunks = re.split(r'(?m)^Pytanie nr (\d+)\s*$', raw)
    out = []
    for i in range(1, len(chunks), 2):
        out.append(parse_block(int(chunks[i]), chunks[i + 1].splitlines(), 1))
    return out

def parse_p2(path):
    raw = open(path, encoding='utf-8').read().replace('\f', '\n')
    chunks = re.split(r'(?m)^Nr (\d+)\.\s+', raw)
    out = []
    for i in range(1, len(chunks), 2):
        out.append(parse_block(int(chunks[i]), chunks[i + 1].splitlines(), 2))
    return out

if __name__ == '__main__':
    rows = parse_p1(sys.argv[1]) + parse_p2(sys.argv[2])
    with open(sys.argv[3], 'w', encoding='utf-8') as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + '\n')
    print(len(rows))

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_list_dir]_

Książki nie da się tanio ściągnąć na dysk (Drive oddaje treść tylko przez kontekst), więc agenci czytają rozdziały bezpośrednio z Drive. Najpierw sam przypisuję pytania do rozdziałów.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `prep.py`**

```python
import json, re, unicodedata
rows = [json.loads(l) for l in open('/home/claude/orto/work/cem.jsonl')]

def fix(s):
    s = s.replace('́', '').replace('Schӧnherra', 'Schönherra')
    s = re.sub(r' +:', ':', s)
    return s

T = {}
def put(topic, nums, part=1):
    for n in nums:
        T[(part, n)] = topic
put('ORT-01', [3,17,21,30,31,34,36,51,57,58,63,73,74,94,99,107,128,157,181,212,213,228,233,244,83])
put('ORT-01', [5], part=2)
put('ORT-04', [14,102,103,114,48])
put('ORT-02', [4,7,70,71,79,93,104,108,123,129,135,142,165,178,191,204,207,223,239,242,66,229])
put('ORT-02', [8], part=2)
put('ORT-07', [1,18,20,43,194])
put('ORT-07', [10], part=2)
put('ORT-03', [19,45,52,55,56,61,65,67,68,72,75,76,77,78,80,82,98,100,109,110,118,119,125,126,141,149,150,161,162,166,169,172,177,179,186,188,195,206,220,221,230,245])
put('ORT-03', [3,9], part=2)
put('ORT-05', [11,37,39,40,41,53,60,62,84,85,86,91,92,96,97,112,113,120,136,138,144,146,160,189,199,200,211,219,222,224,234,243,246,247])
put('ORT-05', [2,7], part=2)
put('ORT-11', [12,35,111,190])
put('ORT-12', [22,24,44,49,50,64,87,156,183,192,193,241])
put('ORT-06', [5,6,8,16,23,25,26,28,29,32,33,38,42,46,47,54,69,81,88,90,105,115,116,122,124,131,132,137,139,140,143,145,148,151,152,153,154,158,159,163,164,167,170,173,175,182,184,196,197,202,205,214,215,217,226,231,235,240,171,95,121,134,216,147])
put('ORT-06', [1,4,6], part=2)
put('ORT-08', [9,10,13,15,27,59,89,101,106,117,127,130,133,155,168,174,176,180,185,187,198,201,203,208,209,210,218,225,227,232])
put('ORT-09', [236,237])
put('ORT-10', [238])

out = []
for r in rows:
    r['text'] = fix(r['text'])
    for o in r['options']:
        o['text'] = fix(o['text'])
    if r['code'] == 'CEM-ORT1-127':
        r['text'] = ('Technika Edgewise wyróżnia 5 faz leczenia wg Hasunda:\n\n1) faza niwelacji\n2) faza kontrakcji\n'
                     '3) faza retencji\n4) faza wyrównania\n5) faza prowadzenia\n\nWskaż prawidłową kolejność tych faz:')
        for o in r['options']:
            nums = re.findall(r'\d', o['text']); o['text'] = ', '.join(nums)
        r['kind'] = 'order'
    r['topic'] = T.get((r['part'], r['num']))
    r['image'] = r['code'] == 'CEM-ORT1-056'
    r.pop('raw', None)
    out.append(r)
missing = [r['code'] for r in out if not r['topic']]
print('bez tematu:', missing)
from collections import Counter
print(Counter(r['topic'] for r in out))
with open('/home/claude/orto/work/cem2.jsonl', 'w') as f:
    for r in out:
        f.write(json.dumps(r, ensure_ascii=False) + '\n')

```

_[Claude used Bash]_

Teraz wrzucam lokalnie walidator kontraktu UFO v3 i audyt (te same skrypty, co w perio i zachowawczej), żeby agenci mogli się nimi sami sprawdzać.

**Claude created `ufo3_contract.py`**

```python
"""Kontrakt UFO 3.0 — kopia 1:1 z projektu (claude/ufo3/scripts/ufo3_contract.py)."""
from __future__ import annotations

import json
import re
import sys

LIMITS = {
    "takeaway": 200,
    "correctReason": 900,
    "correctReasonStatementSet": 300,
    "distractor": 350,
    "trap": 350,
    "contrastCell": 80,
    "contrastRowsMin": 2,
    "contrastRows": 5,
    "contrastColsMin": 2,
    "contrastCols": 3,
    "pivotCriterion": 120,
    "statementId": 40,
    "statementLabel": 60,
    "statementText": 200,
    "statementRationale": 350,
    "statementCorrection": 200,
    "statementsMin": 2,
    "statementsMax": 12,
}

SBA_KEYS = {"version", "questionType", "takeaway", "correctReason", "distractors",
            "pivot", "trap", "contrast"}
SS_KEYS = {"version", "questionType", "takeaway", "correctReason", "statements",
           "optionStatements", "pivot", "trap", "contrast"}
STATEMENT_KEYS = {"id", "number", "label", "text", "isTrue", "rationale", "correction"}

TEXT_RULES = [
    ("T1", re.compile(r"(?i:odpowied\w*|opcj\w*|wariant\w*)\s+\(?[A-F]\b"), "litera opcji"),
    ("T2", re.compile(r"(^|\n)#{1,6}\s"), "nagłówek markdown"),
    ("T4", re.compile(
        r"zgodnie z materiałem|w (tym|tym samym) podziale|według (skryptu|źródła|podręcznika|autorów)"
        r"|materiał (podaje|wymienia)|w prezentacji|jak podano", re.I), "meta-odwołanie do źródła"),
    ("T5", re.compile(r"\b\w+(łeś|łaś|łbyś|łabyś)\b|\bpewn(y|a) jesteś\b|\bjesteś pewn(y|a)\b", re.I),
     "forma rodzajowa 2. os."),
    ("T7", re.compile(r"(wszystkie|żadna|żaden|żadne) z powyższych", re.I), "odwołanie pozycyjne"),
    ("T9", re.compile(r"\bTODO\b"), "niewypełniony znacznik TODO"),
]
IMPERATIVE_RE = re.compile(r"^\s*(Usuń|Dodaj|Zaznacz|Wybierz|Pamiętaj|Należy pamiętać)\b", re.I)
EMOJI_ALLOWED = {0x2640, 0x2642}


def _is_emoji(ch):
    cp = ord(ch)
    if cp in EMOJI_ALLOWED:
        return False
    return (0x2600 <= cp <= 0x27BF or 0x2B00 <= cp <= 0x2BFF or 0x1F000 <= cp <= 0x1FAFF
            or cp == 0xFE0F)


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
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReasonStatementSet"],
         errors, required=False)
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
        stem_numbers = sorted(int(m.group(1)) for m in
                              (re.match(r"^\s*(\d+)[).]\s+\S", l) for l in stem.splitlines()) if m)
        declared = sorted(st.get("number") for st in statements
                          if isinstance(st, dict) and isinstance(st.get("number"), int))
        if stem_numbers and stem_numbers != declared:
            errors.append(f"C06 stwierdzenia w trzonie {stem_numbers} ≠ w blokach {declared}")
    true_ids = set()
    for i, st in enumerate(statements):
        where = f"statements[{i}]"
        if not isinstance(st, dict):
            errors.append(f"C02 {where}: oczekiwano obiektu")
            continue
        unknown_st = set(st) - STATEMENT_KEYS
        if unknown_st:
            errors.append(f"C01 {where}: nieznane pola {sorted(unknown_st)}")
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
    by_number = {st.get("number"): st.get("id") for st in statements
                 if isinstance(st, dict) and isinstance(st.get("id"), str)}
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
        unknown_ids = [s for s in declared if s not in ids]
        if unknown_ids:
            errors.append(f"C06 optionStatements.{oid}: nieznane stwierdzenia {unknown_ids}")
        parsed = parse_option_set(opt["text"], sorted(numbers))
        if parsed is None:
            errors.append(f"C06 opcja {oid} „{opt['text']}” nie jest zestawem numerów")
        elif any(n not in by_number for n in parsed):
            errors.append(f"C06 opcja {oid} „{opt['text']}” wskazuje nieistniejące stwierdzenie")
        else:
            expected = sorted(by_number[n] for n in parsed)
            if sorted(declared) != expected:
                errors.append(f"C06 optionStatements.{oid} ≠ tekst opcji „{opt['text']}”")
        sig = tuple(sorted(declared))
        if sig in seen:
            errors.append(f"C06 opcje {seen[sig]} i {oid} mają ten sam zestaw")
        seen[sig] = oid
    key_set = opt_sets.get(key) if isinstance(opt_sets.get(key), list) else []
    if sorted(str(x) for x in key_set) != sorted(str(x) for x in true_ids):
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
        errors.append(f"C01 version={blocks.get('version')!r} (wymagane 3)")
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


def iter_jsonl(path):
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.strip()
            if line:
                yield n, json.loads(line)

```

**Claude created `ufo3_audit.py`**

```python
"""Audyt UFO 3.0 — kopia z projektu (claude/ufo3/scripts/ufo3_audit.py).
  python3 ufo3_audit.py full.jsonl [--report r.md] [--strict]
"""
from __future__ import annotations
import argparse, re, sys
from ufo3_contract import iter_jsonl, validate_blocks

STOP = set("""
oraz albo lub czyli jest są być było była były może mogą nie się jako przez przy
dla tego tej ten ta to te tych tym które który która których jego jej ich także
więc jednak tylko także bardzo zwykle często także już też jeszcze między nad pod
""".split())
QUALIFIERS = ["zawsze", "nigdy", "wyłącznie", "jedynie", "główn", "dopiero", "natychmiast",
              "niezmienion", "każd", "wszystk", "tylko", "bez "]
WORD_RE = re.compile(r"[a-ząćęłńóśźż0-9]+", re.I)


def stems(text):
    out = set()
    for w in WORD_RE.findall((text or "").lower()):
        if len(w) < 4 or w in STOP or w.isdigit():
            continue
        out.add(w[:5])
    return out


def overlap(a, b):
    sa, sb = stems(a), stems(b)
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / min(len(sa), len(sb))


def words(text):
    return len(WORD_RE.findall(text or ""))


def paragraphs(text):
    return [p for p in re.split(r"\n\s*\n", (text or "").strip()) if p.strip()]


def editorial(row):
    try:
        return _editorial(row)
    except (TypeError, AttributeError, KeyError, ValueError) as exc:
        return [f"C00 struktura bloków ({type(exc).__name__})"], []


def _editorial(row):
    fail, warn = [], []
    b = row.get("blocks") or {}
    takeaway, trap = b.get("takeaway", ""), b.get("trap", "")
    reason = b.get("correctReason", "")
    is_set = b.get("questionType") == "statement_set"
    options = {o["id"]: o["text"] for o in row["options"]}
    pivot = b.get("pivot") or {}
    if trap:
        sim = overlap(takeaway, trap)
        if sim >= 0.5:
            fail.append(f"C07 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
        elif sim >= 0.35:
            warn.append(f"E12 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
    if len(takeaway) > 140 or takeaway.count("+") >= 3:
        warn.append(f"E01 Zasada {len(takeaway)} znaków / {takeaway.count('+')}×„+”")
    if re.match(r"\s*(pamiętaj|należy pamiętać|warto pamiętać)", takeaway, re.I):
        warn.append("E01 Zasada zaczyna się od „Pamiętaj”")
    for name, text in (("trap", trap), *((f"dystraktor {k}", v) for k, v in (b.get("distractors") or {}).items())):
        if len(re.findall(r"\*\*[^*]+\*\*", text)) > 1:
            warn.append(f"E08 bold w {name} > 1")
    paras = paragraphs(reason)
    if not is_set and reason:
        if words(reason) > 70 or len(paras) > 3:
            warn.append(f"E02 Wyjaśnienie {words(reason)} słów, {len(paras)} akapity")
        if paras and overlap(paras[-1], takeaway) > 0.6:
            warn.append("E04 ostatni akapit Wyjaśnienia powtarza Zasadę")
        bolds = len(re.findall(r"\*\*[^*]+\*\*", reason))
        if bolds == 0 or bolds > 3:
            warn.append(f"E08 bold w Wyjaśnieniu: {bolds}")
        for i, p in enumerate(paras, 1):
            if p.count("→") > 3:
                warn.append(f"E09 akapit {i}: {p.count('→')} strzałek")
        if paras and not (stems(paras[0]) & stems(row.get("text", ""))):
            warn.append("E11 akapit 1 nie nawiązuje do trzonu")
        crit = stems(pivot.get("criterion", ""))
        if paras and crit and len(crit & stems(paras[0])) / len(crit) < 0.4:
            warn.append("E05 akapit 1 nie zawiera kryterium z pivot")
    if not is_set:
        for oid, text in (b.get("distractors") or {}).items():
            if words(text) > 22:
                warn.append(f"E03 dystraktor {oid}: {words(text)} słów")
            opt = options.get(oid, "").lower()
            for q in QUALIFIERS:
                if q in opt and q not in text.lower():
                    warn.append(f"E10 dystraktor {oid}: opcja ma „{q.strip()}”, komentarz nie")
                    break
        if trap and pivot.get("option") in options:
            target = stems(options[pivot["option"]]) | stems(pivot.get("criterion", ""))
            if not (stems(trap) & target):
                warn.append("E06 Pułapka nie celuje w pivot")
    else:
        statements = b.get("statements") or []
        for st in statements:
            if len(statements) >= 9 and len(st.get("label") or "") > 40:
                warn.append(f"E15 stwierdzenie {st.get('number')}: etykieta > 40")
            if len(st.get("rationale") or "") > 250:
                warn.append(f"E14 stwierdzenie {st.get('number')}: uzasadnienie {len(st['rationale'])} znaków")
            if len(st.get("correction") or "") > 160:
                warn.append(f"E13 stwierdzenie {st.get('number')}: korekta {len(st['correction'])} znaków")
        target_st = next((st for st in statements if st.get("id") == pivot.get("statement")), None)
        if trap and target_st:
            target = stems(target_st.get("label", "") + " " + target_st.get("text", "")) | stems(pivot.get("criterion", ""))
            if not (stems(trap) & target):
                warn.append("E06 Pułapka nie celuje w pivot")
    contrast = b.get("contrast")
    if contrast and len(contrast) > 1:
        body = stems(reason) | set().union(*(stems(s.get("rationale", "")) for s in b.get("statements") or []))
        if not [r for r in contrast[1:] if stems(" ".join(r)) - body]:
            warn.append("E07 kontrast bez nowego wymiaru")
    return fail, warn


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("full_jsonl")
    ap.add_argument("--report")
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    detail = []
    n = n_fail = n_warn = 0
    for _, row in iter_jsonl(args.full_jsonl):
        n += 1
        fails = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        ed_fail, warns = editorial(row)
        fails += ed_fail
        n_fail += bool(fails)
        n_warn += bool(warns)
        if fails or warns:
            detail.append(f"\n## {row['id']}")
            detail += [f"- FAIL {f}" for f in fails]
            detail += [f"- WARN {w}" for w in warns]
    summary = f"{n} pozycji · {n_fail} z FAIL · {n_warn} z WARN"
    rep = summary + "\n" + "\n".join(detail) + "\n"
    if args.report:
        open(args.report, "w", encoding="utf-8").write(rep)
    print(rep if not args.report else summary)
    return 1 if n_fail or (args.strict and n_warn) else 0


if __name__ == "__main__":
    sys.exit(main())

```

**Claude created `check_writer.py`**

```python
"""Sprawdza wyjście pisarza.
  python3 check_writer.py work/w1_out.jsonl
Łączy z work/cem2.jsonl (trzon, opcje), waliduje kontrakt UFO v3 + audyt redakcyjny,
sprawdza dowody i spójność stwierdzeń z trzonem. Zapisuje work/<plik>.full.jsonl.
"""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from ufo3_contract import validate_blocks
from ufo3_audit import editorial

BASE = {json.loads(l)['code']: json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')}
TOPICS = {f'ORT-{i:02d}' for i in range(1, 13)}

def main(path):
    rows = [json.loads(l) for l in open(path) if l.strip()]
    full_path = path.replace('.jsonl', '.full.jsonl')
    n_fail = n_warn = 0
    seen = set()
    with open(full_path, 'w') as fh:
        for w in rows:
            code = w.get('code')
            probs, warns = [], []
            if code not in BASE:
                print('FAIL', code, 'nieznany kod'); n_fail += 1; continue
            if code in seen:
                probs.append('duplikat kodu w pliku')
            seen.add(code)
            b = BASE[code]
            key = w.get('key')
            if w.get('topic') not in TOPICS:
                probs.append(f"temat {w.get('topic')!r}")
            blocks = w.get('blocks')
            probs += validate_blocks(blocks, b['options'], key, b['text'])
            ef, ew = editorial({'id': code, 'text': b['text'], 'options': b['options'], 'blocks': blocks or {}})
            probs += ef; warns += ew
            ev = w.get('evidence') or []
            good = [e for e in ev if isinstance(e, dict) and len((e.get('quote') or '').split()) >= 8 and e.get('file')]
            if not good:
                probs.append('brak dowodu (≥1 cytat ≥ 8 słów z plikiem)')
            if isinstance(blocks, dict) and blocks.get('questionType') == 'statement_set':
                stem_st = {int(m.group(1)): m.group(2) for m in (re.match(r'^(\d+)\) (.*)$', l) for l in b['text'].split('\n')) if m}
                for st in blocks.get('statements') or []:
                    t = stem_st.get(st.get('number'))
                    if t is not None and st.get('text') != t and len(t) <= 200:
                        probs.append(f"stwierdzenie {st.get('number')}: text ≠ trzon (skopiuj dosłownie)")
            if probs: n_fail += 1
            if warns: n_warn += 1
            if probs or warns:
                print(f'## {code}')
                for p in probs: print('  FAIL', p)
                for x in warns: print('  WARN', x)
            fh.write(json.dumps({'id': code, 'topic': w.get('topic'), 'text': b['text'], 'options': b['options'],
                                 'correct_option_id': key, 'blocks': blocks}, ensure_ascii=False) + '\n')
    print(f'\n{len(rows)} pozycji · {n_fail} z FAIL · {n_warn} z WARN → {full_path}')
    return 1 if n_fail else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))

```

Teraz dzielę pytania na partie dla pisarzy i ślepych recenzentów.

_[Claude used Bash]_

**Claude created `BRIEF-PISARZ.md`**

```markdown
# Brief: pisarz — CEM ortodoncja (Kurs na LDEK), UFO 3.0

Oficjalna baza pytań CEM do LDEK, ortodoncja (256 pytań). CEM **nie podaje klucza**. Twoja partia:
`/home/claude/orto/work/wN_in.jsonl` (N = Twój numer). Dla każdego pytania:

1. **Rozwiąż** pytanie na podstawie podręcznika (Karłowska, „Zarys współczesnej ortodoncji”, rozdziały w TXT na Google Drive — lista niżej; czytaj narzędziem `mcp__Google_Drive__read_file_content` z podanym fileId). Klucz = odpowiedź, którą broni książka. Jeśli książka milczy → wiedza ogólna/literatura (oznacz w `notes`).
2. **Sprawdź temat** (`topic`, ORT-01…12 = rozdział 2…13). Przypisanie wstępne może być błędne — ustaw temat wg rozdziału, w którym jest odpowiedź.
3. **Napisz bloki UFO 3.0** (`explanation_blocks`, version 3) — reguły niżej.
4. **Podaj dowody**: ≥ 1 dosłowny cytat (≥ 8 słów, przepisany 1:1 z TXT, także z literówkami) z nazwą pliku.

**Treści pytania i opcji NIE zmieniasz** (to baza CEM, wchodzi w oryginale). Nie wolno też sugerować zmian treści — jeśli pytanie jest nieostre, wybierz najlepiej bronioną odpowiedź i opisz spór w `notes` (`spór-klucza: [siła: niska|średnia|wysoka] …`). Bloki piszesz czysto pod wybrany klucz, bez „klucz mówi X, ale…”.

## Rozdziały (fileId na Google Drive)

| temat | rozdział | plik | fileId |
|---|---|---|---|
| ORT-01 | 2. Rozwój i wzrost twarzy | 2. Rozwoj_i_wzrost_twarzy_CZYSTY_TEKST.txt | 18BRaW4RuMN1Q108_PPXcwQay3VB0DWZ5 |
| ORT-02 | 3. Etiologia wad zgryzu | 3. Etiologia_wad_zgryzu_CZYSTY_TEKST.txt | 12Aaq7nZB3KrVq_rp3P62FtflBr_BymlA |
| ORT-03 | 4. Badanie kliniczne i badania pomocnicze | 4. Badanie_kliniczne_PART_1.txt | 1bqlWbJEX6B5T2vocbRsGR4TOJ9aGh3vK |
| ORT-03 | | 4. Badanie_kliniczne_PART_2.txt | 1Y4ZSK3GMHL8fnlWPgQlC3Y_L8I6Bg7vH |
| ORT-03 | | 4. Badanie_kliniczne_PART_3.txt | 127A1ycGht0OQ3MN4mCEcSJ3NwPpyi8Cv |
| ORT-03 | | 4. Badanie_kliniczne_PART_4.txt | 1-c2BrpmcNpslug4QwmkRydVYWg2q-VB5 |
| ORT-04 | 5. Klasyfikacja stosunków zębowo-zgryzowo-szkieletowych | 5. Klasyfikacja_..._CZYSTY_TEKST.txt | 1VpZzbd5z2lXNXOAJBtdaxXDXkuKuOdbl |
| ORT-05 | 6. Diagnostyka wad zgryzu | 6. Diagnostyka_wad_zgryzu_CZYSTY_TEKST.txt | 10bSoXGTmGJ3en6GaoqGMyJRJGbHdlCsR |
| ORT-06 | 7. Aparaty profilaktyczne i lecznicze (całość, 219 KB) | 7. Aparaty_..._CZYSTY_TEKST_CALOSC.txt | 1VzSpjCVeEC-2tNVfNWlCz0c8_SSEMWYW |
| ORT-06 | 7.1–7.2 | PART_1 | 1lXEWwcIQUPTsh4rOIrIj2XYV43XslYWX |
| ORT-06 | 7.3–7.5 | PART_2 | 1dKIXPF2vVj_r4Bi4xyE87ZkX0RtVEJu1 |
| ORT-06 | 7.6–7.8 | PART_3 | 1RXyRgiTAIMCHbtBueMaYqxdCjRpWjUCM |
| ORT-06 | 7.9.1–7.9.8 | PART_4 | 1w0OYIg-ciI6NjdwkcrCekz9T7j3jA_oD |
| ORT-06 | 7.9.9–7.11 | PART_5 | 1M_VLRvxoXSIdxcaD7kSWTKSAtbOtzzvH |
| ORT-07 | 8. Profilaktyka i oświata zdrowotna | 8. Profilaktyka_..._CZYSTY_TEKST.txt | 1xBT5p1g1nj7a6uXqyeMcjwnBs1jdLmpY |
| ORT-08 | 9. Różne metody leczenia | 9. Rozne_metody_leczenia_CZYSTY_TEKST.txt | 1-bgaQ6dIN9cP4PvO_EOtGb1Q-a0EF6pa |
| ORT-09 | 10. Powikłania leczenia ortodontycznego | 10. Powiklania_..._CZYSTY_TEKST.txt | 1QllxiRSv7AUTAi7O2ipmeJU0zzgLDK3a |
| ORT-10 | 11. Współpraca interdyscyplinarna | 11. Wspolpraca_..._CZYSTY_TEKST.txt | 1Yb1dBlbhiueQXp-jubrXWDG8LJddxcvP |
| ORT-11 | 12. Rozszczepy szczęki | 12. Rozszczepy_szczeki_CZYSTY_TEKST.txt | 1P6cI_67F6dkPcmjGgyVAWkqYuNF03mem |
| ORT-12 | 13. Wady uwarunkowane genetycznie | 13. Wady_genetycznie_uwarunkowane_CZYSTY_TEKST.txt | 1DQ-QyI_cOs5T5fyix8SU-acQfm80UqSx |

Rozdziału 1 (wstęp) nie ma w TXT. W `file` dowodu wpisz nazwę pliku (np. „7. PART_3”). Jeśli tekst książki zawiera zdanie wyraźnie absurdalne/niepasujące do kontekstu (w innych przedmiotach na Drive znaleźliśmy podrzucone fałszywe zdania) — nie opieraj na nim klucza, zgłoś w `notes` jako `skażenie: …`.

## Wyjście

Plik `/home/claude/orto/work/wN_out.jsonl`, jedna linia JSON na pytanie, wszystkie pytania z partii:

```json
{"code":"CEM-ORT1-003","topic":"ORT-01","key":"c",
 "blocks":{ ... UFO v3 ... },
 "evidence":[{"file":"2. Rozwoj_i_wzrost_twarzy","quote":"dosłowny fragment co najmniej ośmiu słów z pliku"}],
 "notes":["wiedza-ogólna: …","spór-klucza: [siła: niska] …"]}
```

Po napisaniu: `cd /home/claude/orto/scripts && python3 check_writer.py ../work/wN_out.jsonl` — popraw do **0 FAIL**. WARN-y poprawiaj, gdy to ma sens (E02/E03/E05/E10/E12 zwykle tak). Zapisuj plik przyrostowo (np. co 10 pytań), żeby praca nie przepadła.

Raport końcowy (krótki): liczba pytań, 0 FAIL, lista zmian tematu, lista `spór-klucza` (kod + jedno zdanie), lista `wiedza-ogólna`, `skażenie`.

## Kontrakt bloków UFO v3

Dwa typy:

**`single_best_answer` (SBA)** — opcje to treści (także opcje „prawdziwe są odpowiedzi A i C”, kolejności, oraz pytania „Wskaż fałszywe stwierdzenia: 1)… 5)” z opcjami-zestawami — te ostatnie zawsze jako SBA, bo w statement_set zestaw klucza musi = stwierdzenia prawdziwe).
```json
{"version":3,"questionType":"single_best_answer",
 "takeaway":"Zasada — fiszka, 1 zdanie, ≤140 znaków (twardo 200), bez boldów",
 "correctReason":"Akapit 1: granica decyzji — dane z trzonu → kryterium z pivot → decyzja.\n\nAkapit 2: mechanizm (→ tylko dla przyczyny). ≤70 słów, 1–3 **boldy** (nazwa, kryterium, liczba).",
 "distractors":{"a":"…","b":"…","d":"…","e":"…"},
 "pivot":{"option":"d","criterion":"krótko, ≤120 znaków, bez pełnych zdań"},
 "trap":"opcjonalnie: heurystyka przenośna, ≤220 znaków, NIE powtarza Zasady",
 "contrast":[["Cecha","X","Y"],["…","…","…"]]}
```
- `distractors` dla **każdej** opcji poza kluczem, ≤22 słowa, 1 zdanie: co w opcji kusi + gdzie się łamie. Zachowaj kwalifikatory opcji („zawsze”, „tylko”, „bez”…) i obalaj zdanie z kwalifikatorem.
- Pytania z przeczeniem („fałszywe”, „nie należy”, „nie jest”): kluczem jest zdanie fałszywe; komentarze do pozostałych mówią, dlaczego są prawdziwe („Trafne: …”). Akapit 1 obala klucz.
- `pivot.option` = najsilniejszy dystraktor (≠ klucz).
- `contrast` opcjonalny, 2–5 wierszy × 2–3 kolumny, komórka ≤80 znaków, min. 1 wiersz z cechą spoza correctReason. Zwykle pomijaj.
- `trap` pomijaj, gdy nie da się napisać czegoś nowego (dopisz w notes `uwaga: Pułapka pominięta — powód`).

**`statement_set`** — trzon ma stwierdzenia `1) … 5)`, opcje to zestawy („1, 3 i 5”, „tylko 1”, „wszystkie wymienione”), a pytanie pyta o prawdziwe / właściwe / zaliczane elementy:
```json
{"version":3,"questionType":"statement_set",
 "takeaway":"…",
 "statements":[
   {"id":"s1","number":1,"label":"uchwyt ≤60 znaków, rzeczownikowo","text":"DOKŁADNIE jak w trzonie po „1) ”","isTrue":false,
    "rationale":"dlaczego fałsz (≤250)","correction":"jak brzmi prawda (≤160) — tylko dla fałszywych"},
   {"id":"s2","number":2,"label":"…","text":"…","isTrue":true,"rationale":"dlaczego prawda"}],
 "optionStatements":{"a":["s1","s3"],"b":["s2","s3"],"c":["s1","s3","s5"],"d":["s2","s3","s4"],"e":["s2","s3","s5"]},
 "pivot":{"statement":"s4","criterion":"…"},
 "trap":"opcjonalnie"}
```
- `optionStatements` mechanicznie z tekstu opcji; zestaw opcji-klucza musi być dokładnie = stwierdzenia z `isTrue:true`. „isTrue” = stwierdzenie spełnia trzon (np. przy „nie należy używać łuków NiTi: 1)…” isTrue=true znaczy „tak, w tej sytuacji nie należy”).
- `correctReason` w statement_set opcjonalny (≤300), zwykle pomijaj. Brak `distractors`.
- `text` stwierdzenia ≤200 znaków: kopiuj dosłownie z trzonu; tylko gdy oryginał > 200 znaków, skróć z zachowaniem sensu.

## Zakazy (twarde, walidator odrzuca)
T1 litery opcji („odpowiedź B”, „opcja C”, „warianty A i C”) — opisuj treść, nie literę; T2 nagłówki `#`; T3 emoji; T4 meta-odwołania („zgodnie z materiałem”, „według podręcznika/autorów/źródła”, „w tym podziale”, „jak podano”); T5 formy rodzajowe 2. os. (-łeś/-łaś); T6 tryb rozkazujący na początku komentarza („Usuń”, „Dodaj”, „Pamiętaj”); T7 „wszystkie/żadne z powyższych”; T8 prosty cudzysłów `"` (używaj „ ”); T9 „TODO”.

## Styl
- Sedno w pierwszym zdaniu, terminologia CEM, składnia krótka. Zwracaj się do treści, nie do osoby.
- **Siła twierdzenia = siła źródła**: książka mówi „może/często/zwykle” → nie pisz „zawsze/jedyny/wyklucza”.
- Opinia autora albo wynik jednego badania nie staje się prawem ogólnym w Zasadzie.
- Zero nowych faktów bez pokrycia (książka albo powszechna wiedza ortodontyczna — wtedy `wiedza-ogólna:` w notes).
- Liczby z jednostką i spacją (2 mm), zakresy półpauzą (1–2 mm).
- Zakazane frazy: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.
- Kursywa (*…*) dla łaciny.

## Wzorzec SBA (inna dziedzina, dla formy)
```json
{"version":3,"questionType":"single_best_answer",
 "takeaway":"Widoczna, pogrubiała powyżej 2 mm błona śluzowa zatoki → najwcześniejszy i najczęstszy objaw zapalenia w obrazowaniu.",
 "correctReason":"Pierwsza zmiana w obrazie dotyczy wyściółki: prawidłowa ma poniżej **2 mm** i jej nie widać, a obrzęk i przerost błony Schneidera dają pasmo wzdłuż ścian. Kość pozostaje nietknięta, bo **zmiany kostne** wymagają procesu powikłanego albo niszczącego.\n\nPoziom płynu wymaga nagromadzenia wysięku, dlatego pojawia się później i rzadziej niż pogrubienie śluzówki.",
 "distractors":{"a":"Zwężenie światła o połowę to skutek znacznego przerostu albo zmiany wypełniającej, a nie typowy obraz wczesnego zapalenia.",
  "b":"Zanik blaszki dna zatoki to cecha procesu niszczącego (guz, zapalenie powikłane); w niepowikłanym zapaleniu kość jest zachowana.",
  "c":"Poziom płynu występuje w ostrym zapaleniu, ale wymaga wysięku, więc pojawia się później i rzadziej niż pogrubienie śluzówki.",
  "e":"Uwypuklenie ściany przyśrodkowej ku jamie nosowej oznacza proces rozprężający (śluzowiak, guz), a nie niepowikłane zapalenie."},
 "pivot":{"option":"b","criterion":"zmiany kostne tylko w procesie powikłanym albo niszczącym"},
 "trap":"Zmiany kostne i przemieszczenie ścian zatoki to sygnał procesu powikłanego albo rozprężającego, a nie zwykłego zapalenia."}
```

## Pytania specjalne
- `CEM-ORT1-056` ma rycinę (schemat profilu wg Izarda/Schwarza), której nie widzisz. Wybierz klucz wg najbardziej prawdopodobnego schematu z książki, jeśli rozdział 4 opisuje typowy przykład; w przeciwnym razie zaznacz w notes `rycina: klucz wymaga weryfikacji z ryciną`. Bloki pisz tak, żeby opisywały kryteria typów profili (prawdziwe niezależnie od ryciny).
- `CEM-ORT1-127` (kolejność faz) — SBA.

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude created `BRIEF-RECENZENT.md`**

```markdown
# Brief: ślepy recenzent — CEM ortodoncja (Kurs na LDEK)

Oficjalna baza CEM do LDEK z ortodoncji. CEM nie podaje klucza. Równolegle pisarze rozwiązują te same pytania; Ty rozwiązujesz je **niezależnie**, żeby wyłapać błędne klucze.

**Zakaz:** nie otwieraj plików `/home/claude/orto/work/w*_out*.jsonl` ani niczego, co zawiera klucze innych osób. Do etapu 1 korzystasz tylko z pliku partii i z książki.

## Etap 1 — rozwiązanie bez klucza

Partia: `/home/claude/orto/work/rN_blind.jsonl` (code, text, options). Rozwiąż każde pytanie, sprawdzając w podręczniku (Karłowska, „Zarys współczesnej ortodoncji” — rozdziały TXT na Google Drive, czytaj `mcp__Google_Drive__read_file_content`; tabela fileId w `/home/claude/orto/BRIEF-PISARZ.md`, sekcja „Rozdziały”). Gdy książka milczy — wiedza ortodontyczna.

Przy zestawach („1, 3 i 5”) oceń każde stwierdzenie osobno (P/F), potem dobierz zestaw. Jeśli żaden zestaw nie pasuje dokładnie, wskaż najbliższy i zaznacz to.

Wyjście: `/home/claude/orto/work/rN_answers.jsonl`, jedna linia na pytanie:
```json
{"code":"CEM-ORT1-003","key":"c","confidence":"wysoka|średnia|niska","statements":"1P 2F 3P 4F 5P (tylko przy zestawach)","why":"1–2 zdania: rozstrzygający fakt + rozdział/fragment","quote":"dosłowny fragment z książki, jeśli jest (≥ 8 słów)","file":"nazwa pliku"}
```
Zapisuj przyrostowo. Na koniec krótki raport: liczba pytań, ile niskiej pewności (kody), uwagi o pytaniach wadliwych (dwie obronne odpowiedzi, żadna nie pasuje).

Pytanie `CEM-ORT1-056` ma rycinę: `/home/claude/orto/out/img/q56-000.png` (obejrzyj Read).

## Etap 2 (później, na osobne polecenie)
Dostaniesz klucze i bloki pisarzy do weryfikacji. Na razie tylko etap 1.

```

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

Agenci pracują (7 pisarzy + 3 ślepych recenzentów równolegle). W tym czasie przygotowuję generator SQL i sprawdzam, jak liczone są `content_hash` i `reserve_bucket`.

_[Claude used Mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `build_sql.py`**

```python
"""final.jsonl → out/sql/chunkNN.sql (idempotentne INSERT-y CEM ortodoncja).
Konwencje jak CEM PER/ZAC: source='cem', self-numbering ort-NN-NNN, strażnik po source_code,
content_hash = md5(lower(alnum(text))), reserve_bucket = abs(hashtext(id)) % 100,
bloki v3 → trigger renderuje explanation; constraint waliduje kontrakt.
"""
import json, os, sys

BASE = {json.loads(l)['code']: json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')}
SOURCE_EXAM = 'Baza pytań LDEK (CEM) — ortodoncja'
BATCH = 'cem_ort_ldek_2026/1'
CHUNK = int(sys.argv[2]) if len(sys.argv) > 2 else 25


def dq(s, tag):
    assert f'${tag}$' not in s, tag
    return f'${tag}${s}${tag}$'


def main(final_path):
    rows = [json.loads(l) for l in open(final_path) if l.strip()]
    rows.sort(key=lambda r: (BASE[r['code']]['part'], BASE[r['code']]['num']))
    os.makedirs('/home/claude/orto/out/sql', exist_ok=True)
    chunks = [rows[i:i + CHUNK] for i in range(0, len(rows), CHUNK)]
    for ci, chunk in enumerate(chunks, 1):
        vals = []
        for seq, r in enumerate(chunk, 1):
            b = BASE[r['code']]
            opts = json.dumps(b['options'], ensure_ascii=False)
            blocks = json.dumps(r['blocks'], ensure_ascii=False)
            vals.append('(' + ', '.join([
                str(seq), f"'{r['topic']}'", f"'{r['code']}'", dq(b['text'], 'T'),
                dq(opts, 'O') + '::jsonb', f"'{r['key']}'", dq(blocks, 'J') + '::jsonb',
                'true' if r.get('disable_option_shuffle', b['disable_option_shuffle']) else 'false',
            ]) + ')')
        topics = sorted({r['topic'] for r in chunk})
        sql = f"""-- CEM ortodoncja, chunk {ci}/{len(chunks)} ({len(chunk)} pytań)
WITH src(seq, topic_id, source_code, text, options, key, blocks, dis) AS (
VALUES
{(','+chr(10)).join(vals)}
),
todo AS (
  SELECT s.* FROM src s
  WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = s.source_code)
),
base AS (
  SELECT topic_id, COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS mx
  FROM public.questions WHERE topic_id IN ({', '.join(f"'{t}'" for t in topics)})
  GROUP BY topic_id
),
numbered AS (
  SELECT t.*, 'ort-' || lower(substr(t.topic_id, 5)) || '-' ||
         lpad((COALESCE(b.mx, 0) + ROW_NUMBER() OVER (PARTITION BY t.topic_id ORDER BY t.seq))::text, 3, '0') AS qid
  FROM todo t LEFT JOIN base b USING (topic_id)
)
INSERT INTO public.questions (
  id, topic_id, text, options, correct_option_id, explanation, explanation_blocks,
  source, source_exam, source_code, batch_label, is_active, disable_option_shuffle,
  question_type, explanation_status, blocks_status, blocks_source, content_hash, reserve_bucket
)
SELECT qid, topic_id, text, options, key, '', blocks,
  'cem', '{SOURCE_EXAM}', source_code, '{BATCH}', true, dis,
  'single_choice', 'reviewed', 'reviewed', 'writer',
  md5(lower(regexp_replace(text, '[^[:alnum:]]+', '', 'g'))), abs(hashtext(qid)) % 100
FROM numbered
RETURNING id, source_code;
"""
        open(f'/home/claude/orto/out/sql/chunk{ci:02d}.sql', 'w').write(sql)
    print(f'{len(rows)} pytań → {len(chunks)} chunków')


if __name__ == '__main__':
    main(sys.argv[1])

```

Generator SQL gotowy (idempotentny, self-numbering, hash i bucket liczone tak jak w reszcie bazy). Czekam na pisarzy i recenzentów.

_[Claude used ScheduleWakeup]_

Pracuje 7 pisarzy i 3 ślepych recenzentów, wszyscy równolegle. Pisarze rozwiązują pytania z książką i piszą bloki UFO 3.0, a recenzenci niezależnie rozwiązują te same 256 pytań bez wglądu w klucze. Gdy skończą, porównam klucze, rozstrzygnę rozbieżności, odpalę audyt i wrzucę wsad do bazy.

[attachment: BRIEF-PISARZ.md]

[attachment: BRIEF-RECENZENT.md]

## Assistant

R3 skończył. Czekam na resztę.

## Assistant

R2 skończył. Czekam dalej.

## Assistant

_[Claude used Bash]_

Wszyscy trzej ślepi recenzenci skończyli, a część rozdziałów jest już na dysku, więc cytaty sprawdzę automatycznie. Czekam na pisarzy.

## Assistant

Pisarz 6 skończył (0 FAIL). Czekam na pozostałych.

## Assistant

Pisarz 7 skończył (0 FAIL, 23 pytania przeniesione do ORT-06/09). Czekam na W1–W5.

## Assistant

**Claude created `compare.py`**

```python
import json, glob
W = {}
for f in glob.glob('/home/claude/orto/work/w?_out.jsonl'):
    for l in open(f):
        if l.strip():
            r = json.loads(l); W[r['code']] = r
R = {}
for f in glob.glob('/home/claude/orto/work/r?_answers.jsonl'):
    for l in open(f):
        if l.strip():
            r = json.loads(l); R[r['code']] = r
base = [json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')]
agree = dis = miss = 0
out = []
for b in base:
    c = b['code']
    w, r = W.get(c), R.get(c)
    if not w or not r:
        miss += 1; continue
    if w['key'] == r['key']:
        agree += 1
    else:
        dis += 1
        out.append({'code': c, 'writer': w['key'], 'reviewer': r['key'], 'conf': r.get('confidence'),
                    'r_why': r.get('why'), 'r_st': r.get('statements'),
                    'w_notes': [n for n in w.get('notes', []) if 'spór' in n]})
print(f'zgodne {agree}, rozbieżne {dis}, brak {miss}')
json.dump(out, open('/home/claude/orto/work/disputes.json', 'w'), ensure_ascii=False, indent=1)
for d in out:
    print(d['code'], 'W', d['writer'], 'R', d['reviewer'], d['conf'], '|', (d['r_why'] or '')[:160])

```

_[Claude used Bash]_

Na razie 140 z 142 kluczy zgadza się ze ślepą recenzją. Czekam na W1–W4.

## Assistant

W1 skończył. Zostali W2, W3 i W4.

## Assistant

W2 skończył. Zostali W3 i W4.

## Assistant

_[Claude used Bash]_

Zostaje W4. W międzyczasie biorę się za rozbieżności.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used WebSearch]_

_[Claude used WebFetch]_

_[Claude used WebFetch]_

_[Claude used WebSearch]_

_[Claude used WebFetch]_

_[Claude used Bash]_

**Claude created `fixes.py`**

```python
"""Poprawki po porównaniu ze ślepą recenzją — nadpisuje pozycje w w?_out.jsonl."""
import json, glob

FIX = {}

FIX['CEM-ORT1-213'] = {
 'key': 'c',
 'blocks': {"version": 3, "questionType": "single_best_answer",
  "takeaway": "Rezerwa boczna: ok. 1,5 mm na stronę w szczęce i ok. 2,5 mm na stronę w żuchwie — dolna jest większa.",
  "correctReason": "Rezerwa boczna to nadmiar szerokości kła i trzonowców mlecznych nad ich następcami. W żuchwie drugi trzonowiec mleczny jest wyraźnie szerszy od drugiego przedtrzonowca, dlatego rezerwa dolna (ok. **2,5 mm** na stronę) przewyższa górną (ok. **1,5 mm**).\n\nPo wypadnięciu drugiego trzonowca mlecznego pierwszy trzonowiec stały szybko przesuwa się doprzednio i zajmuje ten nadmiar.",
  "distractors": {
   "a": "Odwraca proporcję: w szczęce rezerwa jest mniejsza niż w żuchwie, a 2 mm zawyża wartość górną.",
   "b": "Przypisuje szczęce większą wartość niż żuchwie, a to dolne zęby mleczne mają większy nadmiar szerokości.",
   "d": "Większa rezerwa w szczęce niż w żuchwie odwraca zależność wynikającą z szerokości dolnych trzonowców mlecznych.",
   "e": "Kierunek jest trafny (żuchwa większa), ale 2 mm na stronę zaniża rezerwę w żuchwie."},
  "pivot": {"option": "e", "criterion": "żuchwa ok. 2,5 mm, szczęka ok. 1,5 mm na stronę"},
  "trap": "Szlifowanie mezjalnych ścian drugich trzonowców mlecznych pozwala oddać rezerwę kłom i przedtrzonowcom, zanim zajmie ją pierwszy trzonowiec stały."},
 'evidence': [{"file": "9. Rozne_metody_leczenia", "quote": "Górne zęby trzonowe mleczne szersze są od stałych następców o około 1 mm, dolne zęby trzonowe mleczne szersze są od dolnych zębów przedtrzonowych o około 1,5 mm."}],
 'notes': ["temat: ORT-01 → ORT-08 (rozdz. 9.2, wolna przestrzeń).",
           "wiedza-ogólna: wartości rezerwy bocznej 1,5 mm (szczęka) i 2,5 mm (żuchwa) na stronę — Proffit; książka podaje tylko różnice szerokości trzonowców mlecznych.",
           "rozstrzygnięcie: klucz zmieniony z e na c po ślepej recenzji (Proffit: Mx 1,5 mm, Md 2,5 mm na kwadrant)."]}

FIX['CEM-ORT1-055'] = {
 'key': 'b',
 'blocks': {"version": 3, "questionType": "statement_set",
  "takeaway": "W ortodoncji stosuje się trzy gipsy: modelowy (typ 2), odlewowy (typ 3) i syntetyczny (typ 4); wyciskowego nie.",
  "statements": [
   {"id": "s1", "number": 1, "label": "gips wyciskowy (typ 1)", "text": "gips wyciskowy - typu 1", "isTrue": False,
    "rationale": "Wyciski w ortodoncji pobiera się masami alginatowymi lub silikonowymi; gips wyciskowy nie służy do modeli ani podstaw.",
    "correction": "Gipsu wyciskowego w ortodoncji się nie stosuje."},
   {"id": "s2", "number": 2, "label": "gips modelowy (typ 2)", "text": "gips modelowy - typu 2", "isTrue": True,
    "rationale": "Gips modelowy służy do osadzania modeli w artykulatorze i wykonywania podstaw modeli."},
   {"id": "s3", "number": 3, "label": "gips odlewowy (typ 3)", "text": "gips odlewowy - typu 3", "isTrue": True,
    "rationale": "Gips odlewowy, w tym jego odmiana ortodontyczna, jest podstawowym materiałem modeli diagnostycznych."},
   {"id": "s4", "number": 4, "label": "gips odlewowy wzmocniony (typ 4)", "text": "gips odlewowy o zwiększonej wytrzymałości i małej ekspansji - typu 4", "isTrue": False,
    "rationale": "Typ 4 reprezentuje w ortodoncji gips syntetyczny; odlewowy o zwiększonej wytrzymałości i małej ekspansji to gips protetyczny do modeli roboczych.",
    "correction": "Z gipsów typu 4 w ortodoncji stosuje się gips syntetyczny."},
   {"id": "s5", "number": 5, "label": "gips syntetyczny (typ 4)", "text": "gips syntetyczny - typu 4", "isTrue": True,
    "rationale": "Gips syntetyczny daje twarde, dokładne i odporne na ścieranie modele, gdy potrzebna jest większa trwałość."}],
  "optionStatements": {"a": ["s1", "s2", "s3", "s4"], "b": ["s2", "s3", "s5"], "c": ["s2", "s3", "s4"], "d": ["s1", "s3"], "e": ["s1", "s2", "s3", "s4", "s5"]},
  "pivot": {"statement": "s4", "criterion": "typ 4 w ortodoncji to gips syntetyczny, nie protetyczny odlewowy"},
  "trap": "Gips do modeli ortodontycznych ocenia się po trwałości i odporności na ścieranie; gips wyciskowy zawsze odpada, bo nie jest materiałem modelowym."},
 'evidence': [{"file": "4. Badanie_kliniczne_PART_2", "quote": "Modele gipsowe powinny być uprzednio odpowiednio opracowane. Podstawy modelu górnego oraz dolnego powinny być równoległe do płaszczyzny poziomej."}],
 'notes': ["wiedza-ogólna: rodzaje gipsów stosowanych w ortodoncji (modelowy, odlewowy, syntetyczny) — materiałoznawstwo; książka nie omawia typów gipsu.",
           "rozstrzygnięcie: klucz zmieniony z c na b po ślepej recenzji — spójność z CEM-ORT1-126 (modelowy, odlewowy, syntetyczny).",
           "spór-klucza: [siła: średnia] stw. 4 opisuje typ 4 wg ISO, więc pełny zestaw 2, 3, 4 i 5 byłby obronny, ale go nie ma; klucz wg zestawu gipsów ortodontycznych."]}

FIX['CEM-ORT1-126'] = {
 'key': 'e',
 'blocks': {"version": 3, "questionType": "single_best_answer",
  "takeaway": "Gipsy ortodontyczne to modelowy (podstawy, artykulator), odlewowy (modele diagnostyczne) i syntetyczny (modele trwałe).",
  "correctReason": "W pracowni ortodontycznej gips **modelowy** służy do podstaw i osadzania modeli, **odlewowy** z odmianą ortodontyczną do modeli diagnostycznych, a syntetyczny do modeli twardych i odpornych na ścieranie.\n\nGips wyciskowy odpada, bo wyciski pobiera się masami alginatowymi lub silikonowymi.",
  "distractors": {
   "a": "Zawiera gips wyciskowy, który nie służy do modeli, i nieistniejący typ odlewowy o zmniejszonej wytrzymałości.",
   "b": "Gips wyciskowy nie należy do gipsów ortodontycznych, a zestaw pomija gips odlewowy, z którego wykonuje się modele.",
   "c": "Klasyfikacja nie zna gipsu odlewowego o zmniejszonej wytrzymałości i dużej ekspansji; zestaw pomija też gips syntetyczny.",
   "d": "Gips wyciskowy nie jest materiałem modelowym, a zestaw pomija gips modelowy potrzebny do podstaw."},
  "pivot": {"option": "c", "criterion": "brak typu odlewowego o zmniejszonej wytrzymałości; brak gipsu syntetycznego"},
  "trap": "Opis typu gipsu warto sprawdzić z klasyfikacją: wzmocnione gipsy odlewowe mają zawsze zwiększoną, a nie zmniejszoną wytrzymałość."},
 'evidence': [{"file": "4. Badanie_kliniczne_PART_2", "quote": "Modele gipsowe powinny być uprzednio odpowiednio opracowane. Podstawy modelu górnego oraz dolnego powinny być równoległe do płaszczyzny poziomej."}],
 'notes': ["wiedza-ogólna: rodzaje gipsów stosowanych w ortodoncji — materiałoznawstwo; książka ich nie omawia.",
           "rozstrzygnięcie: klucz zmieniony z c na e po ślepej recenzji — opcja c zawiera typ gipsu, którego nie ma w klasyfikacji."]}

ADD_EVIDENCE = {
 'CEM-ORT1-109': {"file": "9. Rozne_metody_leczenia", "quote": "Wskaźnik Popovicha opiera się na pomiarze szerokości czterech zębów siecznych dolnych."},
}

for f in glob.glob('/home/claude/orto/work/w?_out.jsonl'):
    rows = [json.loads(l) for l in open(f) if l.strip()]
    changed = False
    for r in rows:
        if r['code'] in FIX:
            r.update(FIX[r['code']]); changed = True
        if r['code'] in ADD_EVIDENCE:
            if ADD_EVIDENCE[r['code']] not in r['evidence']:
                r['evidence'].append(ADD_EVIDENCE[r['code']]); changed = True
    if changed:
        with open(f, 'w') as fh:
            for r in rows:
                fh.write(json.dumps(r, ensure_ascii=False) + '\n')
        print('poprawiono', f)

```

_[Claude used Bash]_

Rozbieżności rozstrzygnięte i poprawione, a w1 i w3 przechodzą bez FAIL. Recenzenci R1 i R3 mają już komplet bloków swoich grup, więc odpalam u nich etap 2: weryfikację bloków z książką.

**Claude created `BRIEF-RECENZENT-ETAP2.md`**

```markdown
# Etap 2 — weryfikacja bloków UFO pisarzy (CEM ortodoncja)

Twoje odpowiedzi z etapu 1 zostały porównane z kluczami pisarzy; rozbieżności już rozstrzygnięto. Teraz sprawdzasz **bloki wyjaśnień** dla pytań ze swojej partii (te same kody co w `rN_blind.jsonl`). Bloki są w plikach pisarzy:
- R1 → `w1_out.jsonl`, `w2_out.jsonl`, `w7_out.jsonl`
- R2 → `w3_out.jsonl`, `w4_out.jsonl`
- R3 → `w5_out.jsonl`, `w6_out.jsonl`
(katalog `/home/claude/orto/work/`). Kontrakt i styl: `/home/claude/orto/BRIEF-PISARZ.md`.

Lokalne kopie części rozdziałów: `/home/claude/orto/book/` (ch2, ch4_1–4, ch7, ch9, ch11). Pozostałe czytaj z Drive.

## Co sprawdzasz w każdym pytaniu
1. Klucz zgodny z Twoją oceną i książką? (Jeśli nie — patrz niżej.)
2. Czy któreś zdanie bloków jest merytorycznie błędne albo sprzeczne z książką?
3. Czy któreś zdanie mówi mocniej niż źródło („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku tylko częstym)?
4. Czy komentarz do dystraktora trafia dokładnie w element, przez który opcja jest fałszywa (albo — w pytaniach z przeczeniem — prawdziwa)? Przy statement_set: czy werdykty P/F stwierdzeń są poprawne, a `correction` brzmi jak prawda?
5. Czy cytat w `evidence` istnieje dosłownie w książce (sprawdź `grep` w lokalnych kopiach, gdy plik jest na dysku)?
6. Zakazy z briefu (litery opcji, meta-odwołania, -łeś/-łaś, prosty cudzysłów).

## Jak poprawiasz
- Poprawiaj **bezpośrednio** w plikach pisarzy ze swojej listy (edytuj tylko swoje kody; zapisz plik w całości, zachowując pozostałe linie bez zmian — najlepiej skryptem Python: wczytaj JSONL, zmień obiekt, zapisz).
- **Treści pytania i opcji nie ruszasz** (nie ma ich w tych plikach).
- Zmiana **klucza** tylko wtedy, gdy książka (cytat) albo jednoznaczna wiedza przesądza; przepisz wtedy całe bloki pod nowy klucz i dodaj w `notes` „rozstrzygnięcie: …”.
- Po poprawkach: `cd /home/claude/orto/scripts && python3 check_writer.py ../work/wX_out.jsonl` → 0 FAIL dla każdego pliku.
- Każdą zmianę zaloguj w `/home/claude/orto/work/rN_review.jsonl`: `{"code":…,"severity":"krytyczny|istotny|drobny","what":"co było źle → co zmieniono"}` (krytyczny = klucz albo fakt błędny, istotny = zdanie mocniejsze niż źródło / zły komentarz dystraktora, drobny = styl).

Raport końcowy: liczba sprawdzonych, liczba zmian wg wagi, lista zmian kluczy (kod: stary → nowy, powód), 0 FAIL w plikach.

```

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used TaskUpdate]_

Recenzenci R1 i R3 weryfikują bloki. Czekam na pisarza W4, potem R2.

[attachment: BRIEF-RECENZENT-ETAP2.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

Пока R2 работает — wait, keep Polish. Testuję szablon SQL na sucho (transakcja z wycofaniem) na 2 pytaniach.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Obie kolumny są generowane przez bazę, więc usuwam je z INSERT-a.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Test na sucho przeszedł: trigger wyrenderował wyjaśnienie, constraint przyjął bloki v3, ID wyszło `ort-06-180`, a transakcja została wycofana. R3 skończył etap 2 (11 poprawek, bez zmian kluczy). Czekam na R1 i R2.

## Assistant

R1 skończył etap 2 (12 poprawek, bez zmian kluczy, 048 = b potwierdzone z rozdziału 6.2). Zostaje R2.

## Assistant

Recenzja zakończona: zero błędów krytycznych, 30 poprawek siły twierdzeń i stylu, wszystkie spory rozstrzygnięte. Scalam całość i robię audyt końcowy.

_[Claude used Bash]_

Komplet 256/256, 0 FAIL, rozkład kluczy równy (a 46, b 58, c 56, d 53, e 43). Wszystkie 293 cytaty z rozdziałów, które mamy na dysku, zgadzają się dosłownie. Buduję SQL.

_[Claude used Bash]_

**Claude created `expected_hashes.py`**

```python
"""Oczekiwane md5 (text, options::text, blocks::text) w kanonicznej postaci jsonb Postgresa."""
import json, hashlib

def canon(v):
    if isinstance(v, dict):
        ks = sorted(v, key=lambda k: (len(k.encode()), k.encode()))
        return '{' + ', '.join(json.dumps(k, ensure_ascii=False) + ': ' + canon(v[k]) for k in ks) + '}'
    if isinstance(v, list):
        return '[' + ', '.join(canon(x) for x in v) + ']'
    return json.dumps(v, ensure_ascii=False)

md5 = lambda s: hashlib.md5(s.encode()).hexdigest()
BASE = {json.loads(l)['code']: json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')}
out = {}
for l in open('/home/claude/orto/work/final.jsonl'):
    r = json.loads(l); b = BASE[r['code']]
    out[r['code']] = {'topic': r['topic'], 'key': r['key'], 't': md5(b['text']), 'o': md5(canon(b['options'])),
                      'j': md5(canon(r['blocks'])), 'dis': b['disable_option_shuffle']}
json.dump(out, open('/home/claude/orto/work/expected.json', 'w'), ensure_ascii=False)
print(len(out))

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Hashe kanoniczne zgadzają się z bazą, więc po wsadzie zweryfikuję każde pole każdego wiersza. Odpalam deploy 22 chunków.

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

Deploy w toku. W międzyczasie zbieram spory kluczy i notatki do raportu.

_[Claude used Bash]_

Czekam na wynik deployu.

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

W bazie jest już 60 z 256 pytań, deploy idzie dalej. Czekam na jego koniec, potem weryfikacja hashy.

## Assistant

Sprawdzam to sam, niezależnie: hashe każdego pola, render wyjaśnień i liczniki tematów.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Zgodność 256/256 co do bajtu (hash zbiorczy identyczny). Sprawdzam jeszcze liczniki tematów i pobieram mapowanie ID.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

Wszystkie 256 pytań CEM z ortodoncji są w bazie, aktywne i oznaczone jako CEM, tak jak perio i zachowawcza. Twoje 759 pytań autorskich zostało nietknięte.

**Co weszło**
- **Liczba:** 246 pytań z części 1 i 10 z części 2. Pytania nr 2 nie ma w samym PDF-ie CEM.
- **Treść:** pytania i opcje są w oryginale. Zmieniłem tylko zapis: zestawy mają postać „1, 2 i 3”, usunąłem „Prawidłowa odpowiedź to:” i końcowe kropki w opcjach, tak jak w innych bazach CEM.
- **Tematy:** pytania przypisane do ORT-01…12 według rozdziału, w którym jest odpowiedź. Najwięcej ma ORT-06 (aparaty, 90), bo biomechanika, Headgear, miniimplanty i retencja są w rozdziale 7, nie w 9.
- **Wyjaśnienia:** każde pytanie ma bloki UFO 3.0, z czego 186 to pytania jednokrotnego wyboru, a 70 zestawy stwierdzeń. Liczniki pytań w tematach przeliczyły się same.

**Jak sprawdzałem klucze**
- **Ślepa recenzja:** 7 agentów rozwiązywało pytania z książką, a 3 osobne rozwiązywały je, nie widząc kluczy. Zgodność wyszła 249/256.
- **7 rozbieżności rozstrzygniętych:**
  - 213 zmieniona na c: rezerwa boczna wynosi 1,5 mm w szczęce i 2,5 mm w żuchwie (Proffit).
  - 055 zmieniona na b i 126 na e: gipsy ortodontyczne to modelowy, odlewowy i syntetyczny, a oba pytania muszą być ze sobą spójne.
  - 109 = d: wskaźnik Popovicha jest opisany w rozdziale 9.
  - 220 = b: materiały Zakładu Ortodoncji WUM podają szansę 2/3.
  - 048 = b i 199 = a: potwierdzone w rozdziale 6.
- **Weryfikacja wyjaśnień z książką:** zero błędów krytycznych, 30 poprawek. Głównie złagodziłem zdania, które mówiły mocniej niż książka.
- **Cytaty:** 293 cytaty z rozdziałów, które mam lokalnie, sprawdziłem skryptem i wszystkie są dosłowne. Pozostałe 145 (rozdziały 3, 5, 6, 8, 10, 12, 13) recenzenci porównali tylko wzrokowo.
- **Kontrola po wgraniu:** treść, opcje, klucz, wyjaśnienia i temat każdego pytania zgadzają się z plikami co do bajtu, we wszystkich 256.

**Do zrobienia ręcznie:** rycina do pytania 56 (ID w bazie: `ort-03-217`). Plik `CEM-ORT1-056_rycina.png` leży w Twoim folderze `ortocem`, wrzuć go przez panel admina. Pytanie jest już aktywne. Klucz c (profil transfrontalny, szczękowy skośny do tyłu) ustalili z ryciny niezależnie pisarz i recenzent.

**Najsłabszy klucz to 070.** Stem mówi o połykaniu „somatycznym”, a stwierdzenia 2–4 opisują połykanie trzewne prawie słowo w słowo za książką. Zostawiłem klucz d według dosłownej treści pytania. Jeśli CEM ma tam literówkę, poprawny byłby zestaw 2, 3 i 4. Ta i 12 innych spornych pozycji są wymienione w raporcie z sekcją do ewentualnej recenzji klinicznej.

**W książce na Drive są sprzeczności, choć żaden klucz na nich nie stoi:**
- Rozdział 7.6 nazywa miniimplant zakotwieniem zewnątrzustnym, a 7.7 wewnątrzustnym.
- Rozdział 13 zalicza sekwencję Pierre'a Robina do czynników wewnętrznych, a rozdział 3 do zewnątrzpochodnych.
- W rozdziale 6 jest zdublowany akapit o zgryzach otwartych.

Raport z pełnym mapowaniem kod CEM → ID w bazie zapisałem w projekcie jako `claude/RAPORT-ORTODONCJA-CEM.md`, a kopię w folderze `ortocem`.

Źródła:
- [Zakład Ortodoncji WUM – Prawidłowy rozwój zgryzu (sem. 2)](https://ortodoncja.wum.edu.pl/sites/ortodoncja.wum.edu.pl/files/2025-06/sem_2_-_prawidlowy_rozwoj_zgryzu.doc)
- [Columbia University – The Developing Occlusion (leeway space)](https://www1.columbia.edu/itc/hs/dental/d7710/client_edit/developing_occlusion_slides_files/v3_outline_expanded.htm)
