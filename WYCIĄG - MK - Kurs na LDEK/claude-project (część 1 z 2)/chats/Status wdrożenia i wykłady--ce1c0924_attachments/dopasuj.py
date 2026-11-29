#!/usr/bin/env python3
"""Dobór rycin i schematów do haseł atlasu (reguły, bez LLM).

Użycie: python3 dopasuj.py <repo> [--zapisz]
Wynik: /home/claude/hasla-ryciny/dopasowania.csv (+ kandydaci-odrzuceni.csv); --zapisz wstawia dyrektywy do haseł.
"""
import csv, glob, json, os, re, sys, unicodedata
from collections import defaultdict

REPO = sys.argv[1]
WRITE = "--zapisz" in sys.argv
OUT = "/home/claude/hasla-ryciny"

SUBJECTS = {  # folder haseł -> folder wykładów/rozdziałów
    "periodontologia": "periodontologia", "endodoncja": "endodoncja", "chirurgia-stomatologiczna": "chirurgia",
    "stomatologia-zachowawcza": "zachowawcza", "protetyka": "protetyka", "stomatologia-dziecieca": "dziecieca",
    "ortodoncja": "ortodoncja", "choroby-sluzowki": "bloniaste",
}
IMAGE_TYPES = {"rycinaOznaczenia", "rycina", "rycinaSzeroka", "rtg", "przypadek", "ryciny2", "atlas"}
DIAGRAM_TYPES = {"schemat", "lancuch", "algorytm", "cykl", "kroki", "osCzasu", "skala", "przekroj", "kryteria", "macierz", "roznicowanie"}
PRIO = {"schemat": 0, "own": 1, "cc_by": 2, "quote": 3}
MAX_PER_VISUAL = 3

STOP = set("""a i w we z ze o od do na po pod nad przy przez dla bez oraz lub albo czy jako jak to ten ta te tego tej tych
jest sa sie nie tak tylko ich jego jej co ktory ktora ktore ktorych gdy kiedy u wg wedlug vs czyli niz
miedzy przed za tez juz jeszcze wiec ale gdzie tam".""".split())
# Słowa za ogólne, żeby same niosły dopasowanie.
GENERIC = set("""leczenie leczenia postepowanie postepowania zab zeba zebow zebach zebami diagnostyka diagnoza rozpoznanie
rozpoznania badanie badania objawy objaw przyczyny przyczyna klasyfikacja klasyfikacje podzial typy rodzaje rodzaj
etapy etap zasady zasada wskazania przeciwwskazania powiklania powiklanie metody metoda technika techniki budowa
czynniki czynnik ryzyko pacjent pacjenta pacjentow choroby choroba zmiany zmiana obraz ocena cechy cecha
material materialy srodki srodek leki lek definicja pojecie ogolne ogolna kliniczny kliniczne kliniczna
dziecko dzieci dzieci""".split())


def strip_pl(s):
    s = s.replace("ł", "l").replace("Ł", "L")
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def is_acronym(tok):
    return bool(re.fullmatch(r"[A-ZĄĆĘŁŃÓŚŹŻ][A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźż]*[A-Z0-9ĄĆĘŁŃÓŚŹŻ]", tok)) and sum(c.isupper() for c in tok) >= 2 and len(tok) <= 8


def stem(w):
    if len(w) <= 4:
        return w
    return w[: max(4, min(len(w) - 2, 6))]


def tokens(text):
    """-> (stemy wyrazów treściowych, akronimy dokładnie)."""
    raw = re.findall(r"[0-9A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]+", text)
    stems, acr = [], []
    for t in raw:
        if is_acronym(t):
            acr.append(strip_pl(t))
            continue
        n = strip_pl(t.lower())
        if n in STOP or (len(n) < 3 and not n.isdigit()):
            continue
        stems.append(stem(n))
    return stems, acr


def term_variants(name, aliases):
    out = []
    for t in [name, *aliases]:
        t = str(t).strip()
        if not t:
            continue
        out.append(t)
        core = re.sub(r"\([^)]*\)", "", t).strip()
        core = core.split(":")[0].strip()
        if core and core != t:
            out.append(core)
    return out


def match(entry_terms, title):
    """Najlepsze dopasowanie terminu hasła do tytułu wizualu: (wynik 0–1, termin, opis) albo None."""
    t_stems, t_acr = tokens(title)
    if not t_stems and not t_acr:
        return None
    tset, aset = set(t_stems), set(t_acr)
    best = None
    for term in entry_terms:
        s, a = tokens(term)
        if not s and not a:
            continue
        if any(x not in aset for x in a):
            continue
        if any(x not in tset for x in s):
            continue
        content = [x for x in s if x not in GENERIC]
        # termin z samych słów ogólnych nie wystarcza; pojedyncze słowo musi być długie i nieogólne
        if not a and not content:
            continue
        if not a and len(s) == 1 and len(term) < 6:
            continue
        # specyficzność: jaka część tytułu to termin
        cover = (len(set(s)) + len(set(a))) / max(1, len(tset) + len(aset))
        strength = min(1.0, 0.45 + 0.55 * cover + (0.1 if a else 0) + (0.05 * (len(content) - 1) if len(content) > 1 else 0))
        why = f"„{term}” w tytule"
        if best is None or strength > best[0]:
            best = (round(strength, 3), term, why)
    return best


def read_front(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None, text
    fm = {}
    for line in m.group(1).split("\n"):
        mm = re.match(r"^(\w+):\s*(.*)$", line)
        if mm:
            fm[mm.group(1)] = mm.group(2).strip()
    return fm, text[m.end():]


def parse_list(v):
    v = v.strip()
    if v.startswith("[") and v.endswith("]"):
        items = re.findall(r'"([^"]*)"|\'([^\']*)\'|([^,\[\]]+)', v[1:-1])
        return [next(x for x in it if x).strip() for it in items if any(it) and next(x for x in it if x).strip()]
    return []


def unq(v):
    v = v.strip()
    return v[1:-1] if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'" else v


# ---------- katalog wizualiów ----------
lectures = {}
for f in glob.glob(f"{REPO}/content/_schematy/[A-Z]*.json"):
    d = json.load(open(f))
    lectures[d["wyklad"]] = d
fig_map = json.load(open(f"{REPO}/content/_schematy/_ryciny.json"))
db = {f["id"]: f for f in json.load(open(f"{OUT}/figures-db.json"))}

# obraz -> (blok, podpis obrazu w bloku)
img_block = {}
for w, d in lectures.items():
    for b in d["blocks"]:
        data = b.get("data", {})
        subs = []
        if data.get("img"):
            subs.append((data["img"], ""))
        for key in ("imgs", "steps"):
            for it in data.get(key, []) or []:
                if isinstance(it, dict) and it.get("img"):
                    subs.append((it["img"], " ".join(x for x in (it.get("h", ""), it.get("t", "")) if isinstance(x, str))))
        for img, label in subs:
            img_block.setdefault((w, b["czesc"], img), (b, label))

visuals = {}  # klucz -> dict


def schema_ok(b):
    if b["type"] in IMAGE_TYPES:
        imgs = b["data"].get("images") or {}
        return bool(imgs) and all(imgs.values())
    imgs = b["data"].get("images") or {}
    return all(imgs.values())


def add_schema(w, b, origin):
    key = f"S:{w}/{b['czesc']}/{b['id']}"
    if key not in visuals:
        visuals[key] = {"key": key, "kind": "schemat", "directive": f'::schemat{{wyklad="{w}" czesc="{b["czesc"]}" blok="{b["id"]}"}}',
                        "title": b.get("title", ""), "label": "", "type": b["type"], "prio": PRIO["schemat"] if b["type"] not in IMAGE_TYPES else PRIO["own"],
                        "clinical": b["type"] in IMAGE_TYPES, "origin": origin}
    return key


fig_json = {}
for f in glob.glob(f"{REPO}/content/ryciny/*/*.json"):
    d = json.load(open(f))
    if isinstance(d, dict) and d.get("id"):
        fig_json[d["id"]] = d


def add_figure(fid):
    key = f"R:{fid}"
    if key in visuals:
        return key
    if fid in fig_map:
        w, cz, bid = fig_map[fid].split("/")
        b = next((x for x in lectures.get(w, {}).get("blocks", []) if x["id"] == bid and x["czesc"] == cz), None)
        if not b or not schema_ok(b):
            return None
        return add_schema(w, b, "rycina-schemat")
    d = fig_json.get(fid)
    row = db.get(fid)
    if d:
        lic = d.get("licencja")
        if lic not in ("own", "cc_by", "unlicensed", "quote"):
            return None
        lic = "quote" if lic == "unlicensed" else lic
        z = d.get("zrodlo") or {}
        hit = img_block.get((z.get("wyklad"), z.get("blok"), z.get("plik_zrodlowy")))
        title, label, btype = (hit[0].get("title", ""), hit[1], hit[0]["type"]) if hit else ("", "", "")
    elif row and row.get("status") == "published":
        lic = row.get("license")
        title, label, btype = row.get("caption") or "", row.get("alt") or "", ""
    else:
        return None
    if not title:
        return None
    visuals[key] = {"key": key, "kind": "rycina", "directive": f'::rycina{{id="{fid}"}}', "title": title, "label": label,
                    "type": btype or "rycina", "prio": PRIO.get(lic, 3), "lic": lic, "clinical": True, "origin": "rycina"}
    return key


# ---------- hasła ----------
entries = []
for hf, lf in SUBJECTS.items():
    lmap = json.load(open(f"{REPO}/content/{lf}/wyklad/MAP.json"))
    # dom hasła: sekcje rozdziałów
    dom = defaultdict(set)
    for ch in glob.glob(f"{REPO}/content/{lf}/podrecznik/*.md"):
        cur = None
        for line in open(ch):
            m = re.match(r'^::::sekcja\{#([a-z0-9-]+)[^}]*?hasla="([^"]*)"', line)
            if m:
                cur = [s.strip() for s in m.group(2).split(",") if s.strip()]
                continue
            if re.match(r"^::::\s*$", line):
                cur = None
                continue
            if cur:
                for fid in re.findall(r'::rycina\{id="([^"]+)"', line):
                    k = add_figure(fid)
                    if k:
                        for s in cur:
                            dom[s].add(k)
    # bloki wykładu tematu
    topic_vis = defaultdict(set)
    for temat, parts in lmap.items():
        for p in parts:
            w, cz = p.split("#")
            for b in lectures.get(w, {}).get("blocks", []):
                if b["czesc"] != cz:
                    continue
                if b["type"] in DIAGRAM_TYPES and schema_ok(b):
                    topic_vis[temat].add(add_schema(w, b, "wyklad"))
                # obrazy z bloków tematu (przez pliki rycin)
        for fid, d in fig_json.items():
            z = d.get("zrodlo") or {}
            if f'{z.get("wyklad")}#{z.get("blok")}' in parts and fid.split("-")[0] in ("slu", "chir", "ped", "endo", "ort", "per", "pro", "zach", "perio", "prot"):
                k = add_figure(fid)
                if k:
                    topic_vis[temat].add(k)
    for path in sorted(glob.glob(f"{REPO}/content/{hf}/hasla/*/*.md")):
        if os.path.basename(path).startswith("_"):
            continue
        text = open(path).read()
        fm, body = read_front(text)
        if not fm or fm.get("status") != "zatwierdzone":
            continue
        eid = fm["id"]
        name = unq(fm.get("nazwa", ""))
        aliases = parse_list(fm.get("aliasy", "[]"))
        temat = fm.get("temat")
        cands = dom.get(eid, set()) | topic_vis.get(temat, set())
        entries.append({"id": eid, "subject": hf, "path": path, "name": name, "aliases": aliases, "temat": temat,
                        "cands": cands, "dom": dom.get(eid, set())})

# ---------- dopasowanie ----------
scored = []  # (entry, visual, score, term, why)
for e in entries:
    terms = term_variants(e["name"], e["aliases"])
    for k in e["cands"]:
        v = visuals[k]
        text = v["title"] + ((" — " + v["label"]) if v["label"] else "")
        best = None
        for t in [v["title"], v["label"]]:
            if not t:
                continue
            r = match(terms, t)
            if r and (best is None or r[0] > best[0]):
                best = (r[0], r[1], r[2] + (" (podpis obrazu)" if t is v["label"] else ""))
        if best:
            sc = best[0] + (0.05 if k in e["dom"] else 0)
            scored.append([e, v, round(min(sc, 1.0), 3), best[1], best[2] + (", sekcja hasła" if k in e["dom"] else ", wykład tematu")])

THRESH = float(os.environ.get("PROG", "0.6"))
scored = [s for s in scored if s[2] >= THRESH]
# wizual: najwyżej 3 hasła o najwyższym wyniku
by_vis = defaultdict(list)
for s in scored:
    by_vis[s[1]["key"]].append(s)
keep = []
for k, lst in by_vis.items():
    lst.sort(key=lambda s: -s[2])
    keep += lst[:MAX_PER_VISUAL]
# hasło: 1 wizual (2: schemat + zdjęcie kliniczne, oba silne)
by_entry = defaultdict(list)
for s in keep:
    by_entry[s[0]["id"]].append(s)
final = []
for eid, lst in by_entry.items():
    lst.sort(key=lambda s: (-s[2], s[1]["prio"], s[1]["key"]))
    pick = [lst[0]]
    if lst[0][2] >= 0.8:
        other = next((s for s in lst[1:] if s[2] >= 0.8 and s[1]["clinical"] != lst[0][1]["clinical"]
                      and (s[1]["kind"] == "schemat" and not s[1]["clinical"] or lst[0][1]["kind"] == "schemat" and not lst[0][1]["clinical"])), None)
        if other:
            pick.append(other)
    final += pick

os.makedirs(OUT, exist_ok=True)
with open(f"{OUT}/dopasowania.csv", "w", newline="") as fh:
    w = csv.writer(fh)
    w.writerow(["haslo", "przedmiot", "nazwa_hasla", "wizual", "typ", "licencja", "tytul_wizualu", "wynik", "dlaczego"])
    for e, v, sc, term, why in sorted(final, key=lambda s: (s[0]["subject"], s[0]["id"])):
        typ = "schemat" if v["kind"] == "schemat" and not v["clinical"] else ("schemat-rycina" if v["kind"] == "schemat" else "rycina")
        w.writerow([e["id"], e["subject"], e["name"], v["directive"], f'{typ}/{v["type"]}', v.get("lic", "own" if v["kind"] == "schemat" else ""),
                    v["title"] + (f' [{v["label"]}]' if v["label"] else ""), sc, why])

counts = defaultdict(int)
for e in {s[0]["id"]: s[0] for s in final}.values():
    counts[e["subject"]] += 1
tot = defaultdict(int)
for e in entries:
    tot[e["subject"]] += 1
print("haseł:", len(entries), "wizualiów:", len(visuals), "par:", len(scored), "wybranych:", len(final))
for k in SUBJECTS:
    print(f"  {k}: {counts[k]}/{tot[k]}")


# ---------- wstawianie ----------
def insert(text, lines):
    head, sep, rest = text.partition("\n## Uwagi redakcyjne")
    m = re.match(r"^(---\n.*?\n---\n)", head, re.S)
    fm, body = m.group(1), head[m.end():]
    L = body.split("\n")
    pos = None
    najw = next((i for i, l in enumerate(L) if re.match(r"^## Najważniejsze", l)), None)
    if najw is not None:
        j = najw + 1
        while j < len(L) and not re.match(r"^(## |> \[!)", L[j]):
            j += 1
        pos = j
    else:
        i = 0
        while i < len(L) and not L[i].strip():
            i += 1
        while i < len(L) and L[i].strip():
            i += 1
        pos = i
    # cofnij za puste linie
    while pos > 0 and not L[pos - 1].strip():
        pos -= 1
    src = next((i for i, l in enumerate(L) if l.strip() == "## Źródła"), len(L))
    assert pos <= src, "wstawienie za Źródłami"
    block = [""] + [x for ln in lines for x in (ln, "")]
    after = L[pos:]
    while after and not after[0].strip():
        after.pop(0)
    L = L[:pos] + block + after
    return fm + "\n".join(L) + sep + rest


if WRITE:
    per = defaultdict(list)
    for e, v, *_ in final:
        per[e["path"]].append(v["directive"])
    for path, dirs in per.items():
        t = open(path).read()
        if "::schemat{" in t or "::rycina{" in t:
            continue
        # schemat przed zdjęciem
        dirs.sort(key=lambda d: 0 if d.startswith("::schemat") else 1)
        open(path, "w").write(insert(t, dirs))
    print("zapisano", len(per), "haseł")
