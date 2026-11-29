#!/usr/bin/env python3
"""Bramka treści pytań ORT (nasz standard), uruchamiana przed verify/build/audit.

  python3 tools/check_tresc.py <p>        # praca/<p>.txt vs kolejka/<p>.jsonl

FAIL (blokuje):
  K1 klucz najdłuższy albo ex aequo najdłuższy (liczba znaków)
  K2 opcja „żadne z wymienionych” (kontrakt UFO jej nie parsuje) albo inne nieparsowalne
     opcje w pytaniu zestawieniowym
  K3 klucz „wszystkie wymienione”
  K4 odwołania pozycyjne („powyższe”), „Zaznacz”, przeczenie wersalikami
  K5 zmiana trzonu/opcji/klucza bez wiersza „zmiana-treści:” w PROJEKT
  K6 duplikat opcji, liczba opcji ≠ 5, brak pytania z kolejki (i nie ma go w KONFLIKTY)
WARN:
  W1 SBA: klucz > 1,2 × średnia długość dystraktorów
  W2 klucz jedyną opcją bez kwalifikatora absolutnego, gdy ≥ 2 dystraktory go mają
  W3 zmieniona litera klucza
  W5 zestaw: kwalifikatory absolutne tylko w fałszywych stwierdzeniach (≥ 2)
  W4 zestaw: klucz = stwierdzenia obecne w większości opcji (do trafienia bez wiedzy)
"""
import json, os, re, sys, statistics, collections
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_build import split_blocks, parse_fields, parse_question
from ufo3_contract import parse_option_set

p = sys.argv[1]
orig = {r["id"]: r for r in (json.loads(l) for l in open(f"{ROOT}/kolejka/{p}.jsonl", encoding="utf-8") if l.strip())}
raw = open(f"{ROOT}/praca/{p}.txt", encoding="utf-8").read()
konf_ids = set()
for fn in os.listdir(f"{ROOT}/praca"):
    if fn.startswith("KONFLIKTY") and p in fn:
        konf_ids |= set(re.findall(r"ort-\d\d-\d\d\d", open(f"{ROOT}/praca/{fn}", encoding="utf-8").read()))
STMT = re.compile(r"^\s*(\d+)[).]\s+\S")
ABS = re.compile(r"\b(zawsze|nigdy|wyłącznie|jedyn\w*|tylko|każd\w*|całkowici\w*|wyklucza|bezwzględn\w*|natychmiast)\b", re.I)
norm = lambda s: re.sub(r"\s+", " ", s.strip())
fails, warns, seen, keys = [], [], set(), collections.Counter()
for blk in split_blocks(raw):
    f = parse_fields(blk)
    qid = f.get("ID", "").strip()
    if not qid:
        continue
    seen.add(qid)
    stem, opts = parse_question(f.get("PYTANIE", ""))
    key = f.get("KLUCZ", "").strip().lower()
    keys[key] += 1
    projekt = f.get("PROJEKT", "")
    F = lambda c, m: fails.append(f"{qid} {c} {m}")
    W = lambda c, m: warns.append(f"{qid} {c} {m}")
    if len(opts) != 5 or len({norm(o['text']).lower() for o in opts}) != len(opts):
        F("K6", "liczba opcji ≠ 5 albo duplikat opcji")
    ids = [o["id"] for o in opts]
    if key not in ids:
        F("K6", "klucz spoza opcji"); continue
    L = {o["id"]: len(norm(o["text"])) for o in opts}
    dl = [v for k, v in L.items() if k != key]
    if L[key] >= max(dl):
        F("K1", f"klucz {L[key]} zn. ≥ najdłuższy dystraktor {max(dl)} zn.")
    nums = [int(re.match(r"\s*(\d+)", l).group(1)) for l in stem.splitlines() if STMT.match(l)]
    ktext = [o["text"] for o in opts if o["id"] == key][0]
    for o in opts:
        if re.match(r"\s*żadn", o["text"], re.I):
            F("K2", f"opcja „{o['text']}”")
    if nums:
        bad = [o["text"] for o in opts if parse_option_set(o["text"], nums) is None]
        if bad and not any(re.match(r"\s*żadn", b, re.I) for b in bad):
            F("K2", f"nieparsowalne opcje zestawu: {bad}")
        sets = [tuple(parse_option_set(o['text'], nums) or ()) for o in opts]
        if len(set(sets)) != len(sets):
            F("K6", "dwie opcje dają ten sam zestaw")
        kset = set(parse_option_set(ktext, nums) or ())
        cnt = collections.Counter(n for st in sets for n in st)
        maj = {n for n, c in cnt.items() if c >= 3}
        stmts = {int(re.match(r"\s*(\d+)", l).group(1)): l for l in stem.splitlines() if STMT.match(l)}
        abs_false = [n for n, l in stmts.items() if ABS.search(l) and n not in kset]
        abs_true = [n for n, l in stmts.items() if ABS.search(l) and n in kset]
        if len(abs_false) >= 2 and not abs_true:
            W("W5", f"kwalifikatory absolutne tylko w fałszywych stwierdzeniach {abs_false}")
        if kset and maj == kset:
            W("W4", "klucz = zestaw stwierdzeń występujących w ≥ 3 opcjach (heurystyka częstości)")
    if re.match(r"\s*wszystkie", ktext, re.I):
        F("K3", "klucz „wszystkie wymienione”")
    alltxt = stem + " " + " ".join(o["text"] for o in opts)
    if re.search(r"powyższ|poniższ", alltxt, re.I) or re.search(r"\bZaznacz", alltxt) or re.search(r"\b(NIE|NIEPRAWDZIW\w*|FAŁSZYW\w*|BŁĘDN\w*|WYJĄTKIEM)\b", alltxt):
        F("K4", "odwołanie pozycyjne / Zaznacz / wersaliki")
    o = orig.get(qid)
    if not o:
        F("K6", "ID spoza kolejki")
    else:
        changed = []
        if norm(o["text"]) != norm(stem): changed.append("trzon")
        oo = {x["id"]: norm(x["text"]) for x in o["options"]}
        if any(oo.get(x["id"]) != norm(x["text"]) for x in opts): changed.append("opcje")
        if o["correct_option_id"] != key:
            changed.append("klucz"); W("W3", f"litera klucza {o['correct_option_id']} → {key}")
        if changed and not re.search(r"(?m)^zmiana-treści:", projekt):
            F("K5", f"zmienione {changed} bez wiersza zmiana-treści:")
    if not nums:
        if L[key] > 1.2 * statistics.mean(dl):
            W("W1", f"klucz {L[key]} zn. vs średnia dystraktorów {statistics.mean(dl):.0f}")
        dabs = sum(bool(ABS.search(o["text"])) for o in opts if o["id"] != key)
        if dabs >= 2 and not ABS.search(ktext):
            W("W2", f"{dabs} dystraktory z kwalifikatorem absolutnym, klucz bez")
missing = [q for q in orig if q not in seen and q not in konf_ids]
for q in missing:
    fails.append(f"{q} K6 brak w praca/{p}.txt i w KONFLIKTY")
n = sum(keys.values())
print(f"check_tresc {p}: pytań {n}, FAIL {len(fails)}, WARN {len(warns)}")
print("rozkład kluczy:", {k: f"{v} ({100*v/n:.0f}%)" for k, v in sorted(keys.items())} if n else "-")
for x in fails: print("  FAIL", x)
for x in warns: print("  WARN", x)
sys.exit(1 if fails else 0)
