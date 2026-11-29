#!/usr/bin/env python3
"""Bramka treści PED-own (zasada minimalnej ingerencji), przed verify/build/audit.

  python3 tools/check_tresc.py <p>        # praca/<p>.txt vs kolejka/<p>.jsonl

FAIL (blokuje):
  K5 zmiana trzonu/opcji bez wiersza „zmiana-treści: <było> → <jest> — powód” w PROJEKT
  K7 zmiana litery/treści klucza bez wiersza „korekta: klucz X → Y — powód”
  K6 liczba opcji ≠ 5, duplikat opcji, klucz spoza opcji, pytanie z kolejki pominięte, ID spoza kolejki
  K4 odwołanie pozycyjne („powyższe/poniższe”) — opcje są tasowane, to błąd zapisu
  K9 wymagany wiersz „uwaga: Kx — …” dla wady formy (lista niżej) nie istnieje
Wady formy — tylko raport (wiersz „uwaga: Kx — …” w PROJEKT), poprawka tylko gdy podpowiada klucz:
  K1 klucz najdłuższy albo ex aequo najdłuższy (znaki)
  K2 opcja „żadne z wymienionych”
  K3 klucz „wszystkie wymienione”
  K8 meta-odwołanie do materiału w treści („zgodnie z materiałem”, „według autora”, „podręcznik”…)
INFO (bez blokady): W1 klucz > 1,2 × średnia dystraktorów, W2 klucz jedyny bez absolutu,
  W4 zestaw: klucz = stwierdzenia z ≥ 3 opcji, W5 absoluty tylko w fałszywych stwierdzeniach.
"""
import json, os, re, sys, statistics, collections
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_build import split_blocks, parse_fields, parse_question
from ufo3_contract import parse_option_set

p = sys.argv[1]
orig = {r["id"]: r for r in (json.loads(l) for l in open(f"{ROOT}/kolejka/{p}.jsonl", encoding="utf-8") if l.strip())}
raw = open(f"{ROOT}/praca/{p}.txt", encoding="utf-8").read()
STMT = re.compile(r"^\s*(\d+)[).]\s+\S")
ABS = re.compile(r"\b(zawsze|nigdy|wyłącznie|jedyn\w*|tylko|każd\w*|całkowici\w*|wyklucza|bezwzględn\w*|natychmiast)\b", re.I)
META = re.compile(r"zgodnie z materiałem|według (autor\w*|podręcznika|źródła|skryptu)|podręcznik\w*|w (tym )?rozdziale|materiał (podaje|wymienia)", re.I)
norm = lambda s: re.sub(r"\s+", " ", s.strip())
fails, warns, info, seen, keys = [], [], [], set(), collections.Counter()
form_cnt = collections.Counter()
for blk in split_blocks(raw):
    f = parse_fields(blk)
    qid = f.get("ID", "").strip()
    if not qid:
        continue
    if qid in seen:
        fails.append(f"{qid} K6 ID dwa razy w pliku")
    seen.add(qid)
    stem, opts = parse_question(f.get("PYTANIE", ""))
    key = f.get("KLUCZ", "").strip().lower()
    keys[key] += 1
    projekt = f.get("PROJEKT", "")
    F = lambda c, m: fails.append(f"{qid} {c} {m}")
    I = lambda c, m: info.append(f"{qid} {c} {m}")
    def need(code, msg):
        form_cnt[code] += 1
        if not re.search(rf"(?mi)^uwaga:\s*{code}\b", projekt):
            F("K9", f"{code} ({msg}) bez wiersza „uwaga: {code} — …”")
    if len(opts) != 5 or len({norm(o['text']).lower() for o in opts}) != len(opts):
        F("K6", "liczba opcji ≠ 5 albo duplikat opcji")
    ids = [o["id"] for o in opts]
    if key not in ids:
        F("K6", "klucz spoza opcji"); continue
    L = {o["id"]: len(norm(o["text"])) for o in opts}
    dl = [v for k, v in L.items() if k != key]
    ktext = [o["text"] for o in opts if o["id"] == key][0]
    if dl and L[key] >= max(dl):
        need("K1", f"klucz {L[key]} zn. ≥ najdłuższy dystraktor {max(dl)} zn.")
    if any(re.match(r"\s*żadn", o["text"], re.I) for o in opts):
        need("K2", "opcja „żadne z wymienionych”")
    if re.match(r"\s*wszystkie", ktext, re.I):
        need("K3", "klucz „wszystkie wymienione”")
    alltxt = stem + " " + " ".join(o["text"] for o in opts)
    if META.search(alltxt):
        need("K8", "meta-odwołanie do materiału")
    if re.search(r"powyższ|poniższ", alltxt, re.I):
        F("K4", "odwołanie pozycyjne (opcje są tasowane)")
    nums = [int(re.match(r"\s*(\d+)", l).group(1)) for l in stem.splitlines() if STMT.match(l)]
    if nums and all(parse_option_set(o["text"], nums) is not None for o in opts):
        sets = [tuple(parse_option_set(o['text'], nums)) for o in opts]
        if len(set(sets)) != len(sets):
            F("K6", "dwie opcje dają ten sam zestaw")
        kset = set(parse_option_set(ktext, nums))
        cnt = collections.Counter(n for st in sets for n in st)
        maj = {n for n, c in cnt.items() if c >= 3}
        stmts = {int(re.match(r"\s*(\d+)", l).group(1)): l for l in stem.splitlines() if STMT.match(l)}
        abs_false = [n for n, l in stmts.items() if ABS.search(l) and n not in kset]
        abs_true = [n for n, l in stmts.items() if ABS.search(l) and n in kset]
        if len(abs_false) >= 2 and not abs_true:
            I("W5", f"absoluty tylko w fałszywych stwierdzeniach {abs_false}")
        if kset and maj == kset:
            I("W4", "klucz = stwierdzenia z ≥ 3 opcji")
    elif not nums:
        if dl and L[key] > 1.2 * statistics.mean(dl):
            I("W1", f"klucz {L[key]} zn. vs średnia {statistics.mean(dl):.0f}")
        dabs = sum(bool(ABS.search(o["text"])) for o in opts if o["id"] != key)
        if dabs >= 2 and not ABS.search(ktext):
            I("W2", f"{dabs} dystraktory z absolutem, klucz bez")
    o = orig.get(qid)
    if not o:
        F("K6", "ID spoza kolejki")
        continue
    if o["topic_id"] != f.get("TEMAT", "").strip():
        F("K6", f"TEMAT {f.get('TEMAT','').strip()} ≠ {o['topic_id']} (zmiana tematu niedozwolona)")
    changed = []
    if norm(o["text"]) != norm(stem): changed.append("trzon")
    oo = {x["id"]: norm(x["text"]) for x in o["options"]}
    if any(oo.get(x["id"]) != norm(x["text"]) for x in opts if x["id"] != key): changed.append("opcje")
    key_changed = o["correct_option_id"] != key or oo.get(key) != norm(ktext)
    if (changed or key_changed) and not re.search(r"(?m)^zmiana-treści:\s*\S.*→.*—", projekt) and not (key_changed and not changed and re.search(r"(?m)^korekta:", projekt)):
        if changed:
            F("K5", f"zmienione {changed} bez wiersza „zmiana-treści: <było> → <jest> — powód”")
    if o["correct_option_id"] != key and not re.search(r"(?m)^korekta:\s*klucz\s+[a-e]\s*→\s*[a-e]\s*—", projekt, re.I):
        F("K7", f"litera klucza {o['correct_option_id']} → {key} bez „korekta: klucz X → Y — powód”")
    elif o["correct_option_id"] == key and oo.get(key) != norm(ktext) and not re.search(r"(?m)^(korekta|zmiana-treści):", projekt):
        F("K7", "zmieniona treść opcji-klucza bez wiersza korekta:/zmiana-treści:")
    if changed or key_changed:
        I("ZM", f"zmiana: {changed + (['klucz'] if key_changed else [])}")
missing = [q for q in orig if q not in seen]
for q in missing:
    fails.append(f"{q} K6 brak w praca/{p}.txt")
n = sum(keys.values())
print(f"check_tresc {p}: pytań {n}/{len(orig)}, FAIL {len(fails)}, INFO {len(info)}; wady formy (raport): {dict(form_cnt)}")
print("rozkład kluczy:", {k: f"{v} ({100*v/n:.0f}%)" for k, v in sorted(keys.items())} if n else "-")
for x in fails: print("  FAIL", x)
for x in info: print("  INFO", x)
sys.exit(1 if fails else 0)
