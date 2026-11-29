#!/usr/bin/env python3
"""Harvester rycin (kejsy) Kurs na LDEK. Stan: harvest.db (SQLite), wznawialny.

  init CSV                         wczytaj ZAMOWIENIE-KEJSY.csv (idempotentnie)
  queue [N] [--noq]                kolejne pozycje bez statusu (A→B→C, przedmioty wg wytycznych §9)
  setq FILE.json                   {"id": ["q1","q2",...], ...} → szukaj_en
  worker [N_THREADS]               szuka dla pozycji z szukaj_en i bez searched; pobiera do 5 kandydatów
  sheet OUT.jpg id1 id2 id3        arkusz kontaktowy kilku pozycji (wiersz = pozycja)
  show id                          kandydaci + podpisy
  decide FILE.json                 [{"id","best":nr|null,"traf":n,"why":"","zmiany":"","uwagi":"",
                                     "plan_b":"","rank":[[nr,traf],...],"crop":[nr,x0,y0,x1,y1,"opis"]}]
  export OUTDIR                    WYNIKI-KEJSY.csv, KANDYDACI.csv, RAPORT-HARVEST.md, kejsy/<przedmiot>/
  restore WYNIKI.csv KANDYDACI.csv odtwórz stan po resecie kontenera
  stats
"""
import csv, hashlib, io, json, os, re, sqlite3, sys, threading, time, urllib.parse
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
import requests
from PIL import Image, ImageDraw, ImageFont

BASE = os.path.dirname(os.path.abspath(__file__))
DB = os.path.join(BASE, "harvest.db")
FILES = os.path.join(BASE, "files")
UA = "KursNaLDEK-harvester/1.0 (https://kursnaldek.pl)"
TODAY = time.strftime("%Y-%m-%d")

PRIO = {"A": 0, "B": 1, "C": 2}
SUBJ = [("zachowawcza", "zachowawcza"), ("endodoncja", "endodoncja"), ("dziecięca", "dziecieca"),
        ("chirurgia", "chirurgia"), ("protetyka", "protetyka"), ("periodontologia", "periodontologia"),
        ("błony śluzowej", "blona-sluzowa"), ("ortodoncja", "ortodoncja")]
OK_LIC = {"cc0", "pd", "cc-by", "cc-by-sa"}
BAD_CAPTION = re.compile(r"reprinted (with|by) permission|with permission from|adapted from|modified from|"
                         r"courtesy of|©|copyright|all rights reserved|ai[- ]generated|generated (with|by) ai|"
                         r"midjourney|dall[- ]?e|stable diffusion|reproduced (with|by) permission|"
                         r"reproduced from|taken from", re.I)
NOISE = re.compile(r"flow ?chart|prisma|forest plot|funnel plot|graph|histogram|kaplan|bar chart|"
                   r"\btable\b|questionnaire|schematic|diagram|algorithm|workflow|box ?plot|"
                   r"heat ?map|roc curve|scatter|statistical|illustration of the study|search strategy|confidence interval|"
                   r"estimates?\b|\bscores?\b|percentage|mean values|distribution of|comparison of the|"
                   r"regression|correlation|network|pathway|mechanism|model of|timeline|trends?\b|"
                   r"bibliometric|meta-analysis|risk of bias|kappa|\bmean\b|±|\bsd\b|n ?= ?\d|tensile|strength|"
                   r"in vitro|specimens?\b|samples?\b|experimental|3d-printed|printed model|software|measurement of|"
                   r"prevalence|frequenc|\broc\b|\bauc\b|proportion|plasma|concentration|levels? of|stratified|odds|"
                   r"participants|respondents|survey|cohort|model performance|accuracy|decision tree|framework|"
                   r"overview of|summary of|management of .* patients", re.I)
GOOD = re.compile(r"clinical|intraoral|intra-oral|photograph|view|appearance|presentation|radiograph|panoramic|"
                  r"periapical|orthopantomogram|cbct|showing|note|arrow|preoperative|pre-operative|"
                  r"postoperative|examination|lesion|case", re.I)
MAX_CAND = 5

# ---------------------------------------------------------------- db
_tl = threading.local()
def db():
    c = getattr(_tl, "c", None)
    if c: return c
    c = sqlite3.connect(DB, timeout=60, check_same_thread=False); c.row_factory = sqlite3.Row
    c.execute("PRAGMA journal_mode=WAL")
    c.executescript("""
    CREATE TABLE IF NOT EXISTS poz(id TEXT PRIMARY KEY, przedmiot TEXT, priorytet TEXT, raw TEXT,
        szukaj_en TEXT, searched INT DEFAULT 0, status TEXT, trafnosc INT, wybrany INT, uzasadnienie TEXT,
        zmiany TEXT, uwagi TEXT, plan_b TEXT, ts REAL);
    CREATE TABLE IF NOT EXISTS kand(id INTEGER PRIMARY KEY AUTOINCREMENT, poz TEXT, nr INT,
        zrodlo TEXT, url_strony TEXT, url_pliku TEXT, licencja TEXT, licencja_txt TEXT, licencja_url TEXT,
        autor TEXT, tytul TEXT, doi TEXT, pmcid TEXT, podpis TEXT, szer INT, wys INT, sha256 TEXT,
        sciezka TEXT, sciezka_kadr TEXT, trafnosc INT, uwagi TEXT, UNIQUE(poz, url_pliku));
    CREATE TABLE IF NOT EXISTS qlog(key TEXT PRIMARY KEY, resp TEXT, ts REAL);
    CREATE TABLE IF NOT EXISTS odrzut(poz TEXT, url TEXT, powod TEXT);
    CREATE TABLE IF NOT EXISTS problem(ts REAL, txt TEXT);
    """)
    _tl.c = c
    return c

def problem(txt):
    c = db(); c.execute("INSERT INTO problem VALUES(?,?)", (time.time(), txt)); c.commit()

# ---------------------------------------------------------------- http: cache, ≤3 zapytania/s na serwis, backoff
_locks, _last = {}, {}
_glock = threading.Lock()
RATE = {"commons.wikimedia.org": 1.0, "upload.wikimedia.org": 1.5}
def _throttle(host):
    with _glock:
        lk = _locks.setdefault(host, threading.Lock())
    with lk:
        gap = RATE.get(host, 0.34)
        dt = time.time() - _last.get(host, 0)
        if dt < gap: time.sleep(gap - dt)
        _last[host] = time.time()

_sess = threading.local()
def sess():
    s = getattr(_sess, "s", None)
    if not s:
        s = requests.Session(); s.headers["User-Agent"] = UA; _sess.s = s
    return s

class SourceDown(Exception): pass

def get(url, params=None, kind="json", cache=True):
    c = db()
    key = url + "?" + urllib.parse.urlencode(sorted((params or {}).items()))
    if cache and kind != "bin":
        r = c.execute("SELECT resp FROM qlog WHERE key=?", (key,)).fetchone()
        if r: return json.loads(r[0])
    host = urllib.parse.urlparse(url).netloc
    for att in range(3):
        _throttle(host)
        try:
            r = sess().get(url, params=params, timeout=60)
            if r.status_code in (429, 500, 502, 503, 504):
                time.sleep(min(60, int(r.headers.get("Retry-After") or 0) or 5 * (att + 1) ** 2)); continue
            if r.status_code in (403, 404):
                out = None
            else:
                r.raise_for_status()
                if kind == "bin": return r.content
                out = r.json() if kind == "json" else r.text
            if cache:
                c.execute("INSERT OR REPLACE INTO qlog VALUES(?,?,?)", (key, json.dumps(out), time.time())); c.commit()
            return out
        except (requests.RequestException, ValueError):
            time.sleep(4 * (att + 1))
    problem(f"3 porażki: {host}")
    raise SourceDown(host)

# ---------------------------------------------------------------- licencje
def norm_lic(s):
    if not s: return None
    s = s.lower().strip().replace("_", "-").replace(" ", "-")
    toks = re.split(r"[-/.]", s)
    if "nc" in toks or "nd" in toks or "noncommercial" in s or "noderiv" in s: return None
    if "gfdl" in s and "cc" not in s: return None
    if s.startswith("cc0") or "publicdomain/zero" in s or s == "cc-zero": return "cc0"
    if s in ("pd", "public-domain", "pdm", "pd-usgov") or "publicdomain/mark" in s or s.startswith("pd-"): return "pd"
    if "by-sa" in s: return "cc-by-sa"
    if re.search(r"(^|[-/])by($|[-/0-9.])", s) or s in ("cc-by", "ccby", "cc-by-4.0"): return "cc-by"
    return None

def lic_txt(code, url):
    v = re.search(r"/(\d\.\d)", url or "")
    base = {"cc0": "CC0", "pd": "PD", "cc-by": "CC BY", "cc-by-sa": "CC BY-SA"}[code]
    return base + (" " + v.group(1) if v and code in ("cc-by", "cc-by-sa") else "")

# ---------------------------------------------------------------- PMC (Europe PMC REST + PMC Cloud S3)
def s3https(u):
    return re.sub(r"^s3://pmc-oa-opendata/", "https://pmc-oa-opendata.s3.amazonaws.com/", (u or "").split("?")[0])

def pmc_meta(pmcid):
    m = get(f"https://pmc-oa-opendata.s3.amazonaws.com/{pmcid}.1/{pmcid}.1.json")
    if m: return m
    lst = get("https://pmc-oa-opendata.s3.amazonaws.com/", {"list-type": "2", "prefix": pmcid + "."}, kind="text") 
    if lst:  # nowsza wersja?
        vers = re.findall(r"<Key>(%s\.\d+)/%s\.\d+\.json</Key>" % (pmcid, pmcid), lst)
        if vers:
            v = sorted(vers, key=lambda x: int(x.split(".")[-1]))[-1]
            if v != f"{pmcid}.1": m = get(f"https://pmc-oa-opendata.s3.amazonaws.com/{v}/{v}.json") or m
    return m

def article_xml(meta, pmcid):
    xml = get(s3https(meta["xml_url"]), kind="text") if meta.get("xml_url") else None
    if not xml: xml = get(f"https://www.ebi.ac.uk/europepmc/webservices/rest/{pmcid}/fullTextXML", kind="text")
    figs, lic_url, authors = [], "", ""
    if not xml: return figs, lic_url, authors
    try:
        root = ET.fromstring(xml.encode("utf-8"))
    except ET.ParseError:
        return figs, lic_url, authors
    for el in root.iter():
        if el.tag.endswith("license"):
            lic_url = next((v for k, v in el.attrib.items() if k.endswith("href")), "") or lic_url
            if not lic_url:
                for e in el.iter():
                    if e.tag.endswith("license_ref") and e.text: lic_url = e.text.strip()
            if lic_url: break
    names = []
    for ct in root.iter("contrib"):
        if ct.get("contrib-type") == "author":
            sn = ct.find(".//surname"); gn = ct.find(".//given-names")
            if sn is not None: names.append(((gn.text + " ") if gn is not None and gn.text else "") + (sn.text or ""))
    authors = ", ".join(names[:3]) + (" i in." if len(names) > 3 else "")
    for fig in root.iter("fig"):
        hrefs = [next((v for k, v in g.attrib.items() if k.endswith("href")), "") for g in fig.iter("graphic")]
        lab = " ".join("".join(x.itertext()) for x in fig.findall("label"))
        cap = " ".join(" ".join("".join(x.itertext()) for x in fig.findall("caption")).split())
        extra = " ".join("".join(a.itertext()) for a in fig.iter() if a.tag in ("attrib", "permissions", "copyright-statement"))
        figs.append((hrefs, f"{lab} {cap}".strip(), extra.strip()))
    return figs, lic_url, authors

def match_fig(figs, stem):
    for hrefs, cap, extra in figs:
        for h in hrefs:
            hs = os.path.splitext(os.path.basename(h))[0]
            if hs and (hs == stem or stem.startswith(hs) or hs.startswith(stem)):
                return cap, extra
    return None, None

def src_pmc(q):
    query = f'({q}) AND (LICENSE:"CC-BY" OR LICENSE:"CC0" OR LICENSE:"CC-BY-SA") AND HAS_FT:Y AND OPEN_ACCESS:Y'
    js = get("https://www.ebi.ac.uk/europepmc/webservices/rest/search",
             {"query": query, "format": "json", "pageSize": 8, "resultType": "lite"})
    out = []
    GEN = {"with", "from", "clinical", "case", "report", "dental", "oral", "teeth", "tooth", "radiograph", "view",
           "technique", "patient", "treatment", "after", "before", "image", "images", "photo"}
    qt = [t for t in re.findall(r"[a-z]{4,}", q.lower()) if t not in GEN]
    for r in (js or {}).get("resultList", {}).get("result", []):
        pmcid = r.get("pmcid")
        if not pmcid: continue
        tit = (r.get("title") or "").lower()
        if qt and not any(t[:6] in tit for t in qt): continue  # tytuł bez kluczowego terminu: pomijamy bez zapytań do S3
        meta = pmc_meta(pmcid)
        if not meta or meta.get("is_retracted"): continue
        lic = norm_lic(meta.get("license_code"))
        if lic not in OK_LIC: continue
        figs, lic_url, authors = article_xml(meta, pmcid)
        if lic_url and re.search(r"by-nc|by-nd|/nc|/nd|noncommercial|noderiv", lic_url.lower()): continue
        if lic_url and norm_lic(lic_url): lic = norm_lic(lic_url)
        for murl in meta.get("media_urls", []) or []:
            murl = s3https(murl)
            if not re.search(r"\.(jpe?g|png|gif|tiff?|webp)$", murl, re.I): continue
            stem = os.path.splitext(os.path.basename(murl))[0]
            cap, extra = match_fig(figs, stem)
            if cap is None: continue  # nie rycina (wzór, tabela, okładka) albo brak podpisu
            out.append(dict(zrodlo="PMC", url_strony=f"https://pmc.ncbi.nlm.nih.gov/articles/{pmcid}/",
                            url_pliku=murl, licencja=lic, licencja_url=lic_url, autor=authors or r.get("authorString", ""),
                            tytul=r.get("title", ""), doi=r.get("doi", "") or meta.get("doi") or "", pmcid=pmcid,
                            podpis=cap, extra=extra, journal=r.get("journalTitle", "")))
    return out

# ---------------------------------------------------------------- Wikimedia Commons
def src_commons(q):
    js = get("https://commons.wikimedia.org/w/api.php",
             {"action": "query", "format": "json", "generator": "search", "gsrsearch": q + " filetype:bitmap",
              "gsrnamespace": 6, "gsrlimit": 15, "prop": "imageinfo|categories", "cllimit": 50,
              "iiprop": "url|size|extmetadata|mime"})
    out = []
    for p in ((js or {}).get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {}) or {}
        g = lambda k: " ".join(re.sub("<[^>]+>", " ", str((em.get(k, {}) or {}).get("value", "") or "")).split())
        cats = " ".join(x.get("title", "") for x in p.get("categories", []) or []) + " " + g("Categories")
        if re.search(r"ai[- ]generated|midjourney|dall-e|stable diffusion", cats, re.I): continue
        if re.search(r"FindID|medieval|roman |figurine|fossil|dinosaur|archaeolog|museum|painting|oil on canvas|"
                     r"species|holotype|cetacean|snail|gastropod|guitar|pedal|cathedral|church|building|"
                     r"insect|bird|fish|reptile|flower|plant|mosasaur|dentary", (p.get("title", "") + " " + g("ImageDescription")[:400] + " " + cats), re.I):
            continue
        lic = norm_lic(g("LicenseShortName")) or norm_lic(g("LicenseUrl"))
        if lic not in OK_LIC: continue
        out.append(dict(zrodlo="Wikimedia Commons", url_strony=ii.get("descriptionurl", ""),
                        url_pliku=ii.get("url", ""), licencja=lic, licencja_url=g("LicenseUrl"),
                        autor=g("Artist") or g("Credit"), tytul=p.get("title", "").replace("File:", ""),
                        doi="", pmcid="", podpis=(g("ImageDescription"))[:900],
                        extra=g("Credit") + " " + g("Restrictions") + " " + g("Copyrighted"),
                        szer=ii.get("width"), wys=ii.get("height")))
    return out

# ---------------------------------------------------------------- Openverse (wyszukiwarka) → potwierdzenie w Commons
def src_openverse(q):
    js = get("https://api.openverse.org/v1/images/", {"q": q, "license_type": "commercial,modification", "page_size": 20})
    out = []
    for r in (js or {}).get("results", []):
        if (r.get("source") or "").lower() != "wikimedia": continue  # tylko tam potwierdzamy licencję u źródła
        t = re.sub(r"^File:", "", r.get("title") or "")
        land = r.get("foreign_landing_url", "")
        m = re.search(r"File:([^?#]+)", land)
        if not m: continue
        js2 = get("https://commons.wikimedia.org/w/api.php",
                  {"action": "query", "format": "json", "titles": "File:" + urllib.parse.unquote(m.group(1)),
                   "prop": "imageinfo|categories", "iiprop": "url|size|extmetadata|mime"})
        for p in ((js2 or {}).get("query", {}).get("pages", {}) or {}).values():
            ii = (p.get("imageinfo") or [{}])[0]; em = ii.get("extmetadata", {}) or {}
            g = lambda k: " ".join(re.sub("<[^>]+>", " ", str((em.get(k, {}) or {}).get("value", "") or "")).split())
            lic = norm_lic(g("LicenseShortName")) or norm_lic(g("LicenseUrl"))
            if lic not in OK_LIC: continue
            out.append(dict(zrodlo="Wikimedia Commons (via Openverse)", url_strony=ii.get("descriptionurl", land),
                            url_pliku=ii.get("url", ""), licencja=lic, licencja_url=g("LicenseUrl"),
                            autor=g("Artist") or g("Credit"), tytul=t, doi="", pmcid="",
                            podpis=g("ImageDescription")[:900], extra=g("Credit"),
                            szer=ii.get("width"), wys=ii.get("height")))
    return out

SOURCES = [("pmc", src_pmc), ("commons", src_commons), ("openverse", src_openverse)]

# ---------------------------------------------------------------- filtry, pobieranie
def min_res(raw):
    v = (raw.get("min_rozdzielczosc") or "").lower()
    n = int((re.findall(r"\d[\d ]*", v) or ["1200"])[0].replace(" ", ""))
    return ("w" if "szer" in v else "long"), n

def res_ok(w, h, rule):
    kind, n = rule
    return (w >= n) if kind == "w" else (max(w, h) >= n)

def strip_save(im, path):
    if path.endswith(".jpg") and im.mode not in ("RGB", "L"): im = im.convert("RGB")
    if im.mode not in ("RGB", "L", "RGBA"): im = im.convert("RGB")
    clean = im.copy(); clean.info = {}
    if path.endswith(".jpg"): clean.save(path, quality=94, subsampling=0)
    else: clean.save(path, optimize=True)

def fetch_candidate(pid, cand, rule, allow_low=False):
    c = db()
    if not cand.get("url_pliku") or not cand.get("url_strony"): return "brak URL"
    if not (cand.get("autor") or "").strip(): return "brak autora"
    txt = (cand.get("podpis") or "") + " " + (cand.get("extra") or "")
    if BAD_CAPTION.search(txt): return "podpis: zastrzeżenie praw/adaptacja/AI"
    low_rule = (rule[0], rule[1] // 2)
    if cand.get("szer") and cand.get("wys") and not res_ok(cand["szer"], cand["wys"], low_rule if allow_low else rule):
        return f"rozdzielczość {cand['szer']}x{cand['wys']}"
    if "upload.wikimedia.org" in cand["url_pliku"]:
        # IP chmury dostaje 429 od Wikimedia: plik pobierze Mac (pending → ingest)
        nr = c.execute("SELECT COALESCE(MAX(nr),0) FROM kand WHERE poz=?", (pid,)).fetchone()[0] + 1
        c.execute("""INSERT OR IGNORE INTO kand(poz,nr,zrodlo,url_strony,url_pliku,licencja,licencja_txt,licencja_url,
                 autor,tytul,doi,pmcid,podpis,szer,wys,sha256,sciezka,uwagi) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
              (pid, nr, cand["zrodlo"], cand["url_strony"], cand["url_pliku"].split("?")[0], cand["licencja"],
               lic_txt(cand["licencja"], cand.get("licencja_url")), cand.get("licencja_url", ""),
               cand.get("autor", "")[:400], cand.get("tytul", ""), "", "", cand.get("podpis", ""),
               cand.get("szer"), cand.get("wys"), None, "", "pending"))
        c.commit(); return None
    try:
        data = get(cand["url_pliku"], kind="bin")
    except SourceDown:
        return "pobranie nieudane"
    if not data: return "pobranie nieudane"
    try:
        im = Image.open(io.BytesIO(data)); im.load()
    except Exception:
        return "nieczytelny plik"
    w, h = im.size
    low = not res_ok(w, h, rule)
    if low and not (allow_low and res_ok(w, h, low_rule)): return f"rozdzielczość {w}x{h}"
    sha = hashlib.sha256(data).hexdigest()
    if c.execute("SELECT 1 FROM kand WHERE poz=? AND sha256=?", (pid, sha)).fetchone(): return "duplikat"
    os.makedirs(os.path.join(FILES, pid), exist_ok=True)
    fmt = (im.format or "").upper()
    ext = "png" if fmt in ("PNG", "GIF", "TIFF") or (fmt == "WEBP" and im.mode in ("RGBA", "LA", "P")) else "jpg"
    nr = c.execute("SELECT COALESCE(MAX(nr),0) FROM kand WHERE poz=?", (pid,)).fetchone()[0] + 1
    path = os.path.join(FILES, pid, f"c{nr}.{ext}")
    strip_save(im, path)
    c.execute("""INSERT OR IGNORE INTO kand(poz,nr,zrodlo,url_strony,url_pliku,licencja,licencja_txt,licencja_url,
                 autor,tytul,doi,pmcid,podpis,szer,wys,sha256,sciezka,uwagi) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
              (pid, nr, cand["zrodlo"], cand["url_strony"], cand["url_pliku"], cand["licencja"],
               lic_txt(cand["licencja"], cand.get("licencja_url")), cand.get("licencja_url", ""),
               cand.get("autor", "")[:400], cand.get("tytul", ""), cand.get("doi", ""), cand.get("pmcid", ""),
               cand.get("podpis", ""), w, h, sha, path,
               f"poniżej min. rozdzielczości ({w}x{h}), brak lepszego" if low else None))
    c.commit()
    return None

def search(pid, only=None, maxc=None):
    global MAX_CAND
    if maxc: MAX_CAND = maxc
    c = db()
    row = c.execute("SELECT * FROM poz WHERE id=?", (pid,)).fetchone()
    raw = json.loads(row["raw"]); qs = json.loads(row["szukaj_en"] or "[]")
    rule = min_res(raw)
    want_micro = bool(re.search(r"SEM|mikroskop|histolog|preparat|rozmaz", raw.get("co_ma_byc_widac", "") + raw.get("kontekst_dydaktyczny", "")[:300]))
    want_rtg = raw.get("typ") == "RTG" or bool(re.search(r"RTG|pantomogram|CBCT|zdjęci[ea] zębow|skrzydłowo", raw.get("co_ma_byc_widac", "") + raw.get("widok", "")))
    HISTO = re.compile(r"hematoxylin|h&e|immunohisto|stain(ed|ing)?\b|magnification|×\s?\d|\bx\d{2,}|cytolog|smear|micrograph|histopath", re.I)
    IMAG = re.compile(r"\bct\b|computed tomography|mri|magnetic resonance|ultrasound|ultrasonograph|pet/ct|echocardio", re.I)
    have = lambda: c.execute("SELECT COUNT(*) FROM kand WHERE poz=?", (pid,)).fetchone()[0]
    seen = set(); lowpool = []
    for sname, fn in SOURCES:
        if only and sname not in only: continue
        if have() >= MAX_CAND: break
        pool = []
        for q in qs:
            try:
                got = fn(q)
                if not got and len(q.split()) > 3: got = fn(" ".join(q.split()[:3]))
                pool += [(q, x) for x in got]
            except SourceDown as e:
                problem(f"{pid}: źródło {sname} niedostępne"); break
        terms = set(t for q in qs for t in re.findall(r"[a-z]{4,}", q.lower())) - {"with", "oral", "dental", "case", "tooth", "teeth", "report"}
        def score(cd):
            cap = (cd.get("podpis", "") or "").lower(); tit = (cd.get("tytul", "") or "").lower()
            s = 2 * sum(t in cap for t in terms) + sum(t in tit for t in terms)
            if NOISE.search(cap): s -= 6
            if not want_micro and HISTO.search(cap): s -= 6
            if not want_rtg and IMAG.search(cap): s -= 4
            if GOOD.search(cap): s += 1
            if re.search(r"case report|case series", tit): s += 1
            return s
        pool = [x for _, x in pool if x["url_pliku"] not in seen and not seen.add(x["url_pliku"])]
        if sname != "pmc":  # Commons szumi: wymagaj ≥2 trafionych terminów w tytule/opisie
            need = min(2, len(terms))
            pool = [x for x in pool if sum(t in ((x.get("podpis") or "") + " " + (x.get("tytul") or "")).lower() for t in terms) >= need]
        pool.sort(key=score, reverse=True)
        per_art = {}
        for k in c.execute("SELECT url_strony FROM kand WHERE poz=?", (pid,)): per_art[k[0]] = per_art.get(k[0], 0) + 1
        for cand in [x for x in pool if score(x) > 0][:20]:
            if have() >= MAX_CAND: break
            if per_art.get(cand["url_strony"], 0) >= 2: continue
            if c.execute("SELECT 1 FROM kand WHERE poz=? AND url_pliku=?", (pid, cand["url_pliku"])).fetchone(): continue
            why = fetch_candidate(pid, cand, rule)
            if not why: per_art[cand["url_strony"]] = per_art.get(cand["url_strony"], 0) + 1
            if why:
                c.execute("INSERT INTO odrzut VALUES(?,?,?)", (pid, cand.get("url_pliku"), why)); c.commit()
                if why.startswith("rozdzielczość"): lowpool.append((score(cand), cand))
    lowpool.sort(key=lambda x: x[0], reverse=True)
    for _, cand in lowpool:
        if have() >= MAX_CAND: break
        fetch_candidate(pid, cand, rule, allow_low=True)
    c.execute("UPDATE poz SET searched=1 WHERE id=?", (pid,)); c.commit()
    return pid, have()

def worker(n=4):
    c = db()
    ids = [r[0] for r in c.execute("SELECT id FROM poz WHERE szukaj_en IS NOT NULL AND searched=0 AND status IS NULL")]
    ids.sort(key=lambda i: order_key(c.execute("SELECT * FROM poz WHERE id=?", (i,)).fetchone()))
    done = 0
    with ThreadPoolExecutor(n) as ex:
        for pid, k in ex.map(lambda i: _safe_search(i), ids):
            done += 1
            print(f"{time.strftime('%H:%M:%S')} {done}/{len(ids)} {pid} kand={k}", flush=True)

def _safe_search(pid):
    try:
        return search(pid)
    except Exception as e:
        problem(f"{pid}: błąd {type(e).__name__}: {str(e)[:120]}")
        return pid, -1

# ---------------------------------------------------------------- arkusze i przegląd
def font(sz):
    try: return ImageFont.truetype("DejaVuSans-Bold.ttf", sz)
    except OSError: return ImageFont.load_default()

def ingest(d):
    """Pliki pobrane na Macu: <kand_id>.bin → kontrola, zapis bez EXIF."""
    c = db(); n = bad = 0
    for k in c.execute("SELECT * FROM kand WHERE uwagi='pending'").fetchall():
        p = os.path.join(d, f"{k['id']}.bin")
        if not os.path.exists(p): continue
        data = open(p, "rb").read()
        raw = json.loads(c.execute("SELECT raw FROM poz WHERE id=?", (k["poz"],)).fetchone()[0]); rule = min_res(raw)
        why = None
        try:
            im = Image.open(io.BytesIO(data)); im.load(); w, h = im.size
        except Exception:
            why = "nieczytelny plik"
        if not why and not res_ok(w, h, (rule[0], rule[1] // 2)): why = f"rozdzielczość {w}x{h}"
        sha = hashlib.sha256(data).hexdigest()
        if not why and c.execute("SELECT 1 FROM kand WHERE poz=? AND sha256=?", (k["poz"], sha)).fetchone(): why = "duplikat"
        if why:
            c.execute("DELETE FROM kand WHERE id=?", (k["id"],)); c.execute("INSERT INTO odrzut VALUES(?,?,?)", (k["poz"], k["url_pliku"], why)); bad += 1
        else:
            os.makedirs(os.path.join(FILES, k["poz"]), exist_ok=True)
            fmt = (im.format or "").upper(); ext = "png" if fmt in ("PNG", "GIF", "TIFF") else "jpg"
            path = os.path.join(FILES, k["poz"], f"c{k['nr']}.{ext}"); strip_save(im, path)
            note = None if res_ok(w, h, rule) else f"poniżej min. rozdzielczości ({w}x{h}), brak lepszego"
            c.execute("UPDATE kand SET sciezka=?, sha256=?, szer=?, wys=?, uwagi=? WHERE id=?", (path, sha, w, h, note, k["id"])); n += 1
    c.commit(); print(f"ingest: {n} ok, {bad} odrzuconych")

def fetch_pending(limit=40):
    """Pobiera zaległe pliki Commons z chmury, wolno; przerywa przy pierwszym 429."""
    c = db(); tmp = os.path.join(BASE, "tmp_pending"); os.makedirs(tmp, exist_ok=True); n = 0
    for k in c.execute("SELECT id,url_pliku FROM kand WHERE uwagi='pending' LIMIT ?", (limit,)).fetchall():
        time.sleep(5)
        try:
            r = sess().get(k[1], timeout=60)
        except requests.RequestException:
            continue
        if r.status_code == 429:
            problem("Wikimedia upload: 429 z IP chmury (pliki Commons czekają)"); break
        if r.status_code != 200: continue
        open(os.path.join(tmp, f"{k[0]}.bin"), "wb").write(r.content); n += 1
    ingest(tmp); print("pobrano", n)

def pending():
    c = db()
    print(json.dumps([[k[0], k[1]] for k in c.execute("SELECT id,url_pliku FROM kand WHERE uwagi='pending'")]))

def sheet(out, ids, T=300):
    c = db(); rows = []
    for pid in ids:
        ks = c.execute("SELECT nr,sciezka FROM kand WHERE poz=? AND sciezka<>'' ORDER BY nr", (pid,)).fetchall()
        rows.append((pid, ks))
    W = 5 * (T + 8) + 8; H = sum(T + 40 for _ in rows) + 8
    im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im); y = 4
    for pid, ks in rows:
        d.text((8, y), pid, fill="black", font=font(22))
        for i, k in enumerate(ks):
            t = Image.open(k["sciezka"]).convert("RGB"); t.thumbnail((T, T))
            x = 8 + i * (T + 8)
            im.paste(t, (x, y + 32)); d.text((x + 4, y + 34), f"#{k['nr']}", fill="red", font=font(26))
        if not ks: d.text((8, y + 60), "(brak kandydatów)", fill="gray", font=font(20))
        y += T + 40
    im.save(out, quality=82); print(out)

def show(pid):
    c = db(); r = c.execute("SELECT * FROM poz WHERE id=?", (pid,)).fetchone(); raw = json.loads(r["raw"])
    print(f"== {pid} [{r['priorytet']}] {raw['typ']} | {raw['co_ma_byc_widac']}\n   widok: {raw['widok'][:70]}\n   kontekst: {raw['kontekst_dydaktyczny'][:220]}")
    for k in c.execute("SELECT * FROM kand WHERE poz=? ORDER BY nr", (pid,)):
        print(f"  #{k['nr']} {k['zrodlo']} {k['licencja_txt']} {k['szer']}x{k['wys']} | {k['tytul'][:90]}\n     {(k['podpis'] or '')[:330]}")
    rej = c.execute("SELECT powod,COUNT(*) n FROM odrzut WHERE poz=? GROUP BY 1", (pid,)).fetchall()
    if rej: print("   odrzucone:", ", ".join(f"{x['powod']}×{x['n']}" for x in rej))

def trim_white(im):
    g = im.convert("L"); w, h = g.size; px = g.load()
    col = lambda x: sum(px[x, y] < 232 for y in range(0, h, 3)) > 0.2 * h / 3
    row = lambda y: sum(px[x, y] < 232 for x in range(0, w, 3)) > 0.2 * w / 3
    xs = [x for x in range(w) if col(x)]; ys = [y for y in range(h) if row(y)]
    if not xs or not ys: return im
    return im.crop((xs[0], ys[0], xs[-1] + 1, ys[-1] + 1))

def do_crop(pid, nr, x0, y0, x1, y1, opis):
    c = db(); k = c.execute("SELECT * FROM kand WHERE poz=? AND nr=?", (pid, int(nr))).fetchone()
    im = Image.open(k["sciezka"]); w, h = im.size
    out = trim_white(im.crop((int(float(x0) * w), int(float(y0) * h), int(float(x1) * w), int(float(y1) * h))))
    base, ext = os.path.splitext(k["sciezka"]); p = f"{base}-kadr{ext}"; strip_save(out, p)
    c.execute("UPDATE kand SET sciezka_kadr=?, uwagi=TRIM(COALESCE(uwagi,'')||' '||?) WHERE id=?",
              (p, f"kadr: {opis} ({out.size[0]}x{out.size[1]})", k["id"])); c.commit()
    return p, out.size

def decide(path):
    c = db()
    for d in json.load(open(path)):
        pid = d["id"]
        for nr, t in d.get("rank", []):
            c.execute("UPDATE kand SET trafnosc=? WHERE poz=? AND nr=?", (t, pid, nr))
        best, traf = d.get("best"), d.get("traf")
        if d.get("crop"):
            _, size = do_crop(pid, *d["crop"])
            raw = json.loads(c.execute("SELECT raw FROM poz WHERE id=?", (pid,)).fetchone()[0])
            kind, n = min_res(raw)
            if traf and traf >= 4 and max(size) < n // 2:
                traf = 3; d["uwagi"] = (d.get("uwagi", "") + f"; po kadrze tylko {size[0]}x{size[1]} px, obniżono do 3").strip("; ")
        if not best or (traf or 0) <= 2:
            st, best = "brak", None
        else:
            st = "wybrane-auto" if traf >= 4 else "kandydat"
            c.execute("UPDATE kand SET trafnosc=? WHERE poz=? AND nr=?", (traf, pid, best))
        c.execute("""UPDATE poz SET status=?,trafnosc=?,wybrany=?,uzasadnienie=?,zmiany=?,uwagi=?,plan_b=?,ts=?
                     WHERE id=?""", (st, traf if best else None, best, d.get("why", ""), d.get("zmiany", ""),
                                     d.get("uwagi", ""), d.get("plan_b") or ("slot ukryty" if st == "brak" else ""),
                                     time.time(), pid))
    c.commit()

# ---------------------------------------------------------------- kolejka
def subj_slug(p):
    p = (p or "").lower()
    for i, (k, slug) in enumerate(SUBJ):
        if k in p: return i, slug
    return 99, "inne"

def order_key(r):
    return (PRIO.get(r["priorytet"], 3), subj_slug(r["przedmiot"])[0], r["id"])

def init(path):
    c = db()
    with open(path, newline="", encoding="utf-8-sig") as f:
        rd = csv.DictReader(f); n = 0
        for r in rd:
            c.execute("INSERT OR IGNORE INTO poz(id,przedmiot,priorytet,raw) VALUES(?,?,?,?)",
                      (r["id"], r["przedmiot"], (r["priorytet"] or "C").strip().upper()[:1], json.dumps(r, ensure_ascii=False)))
            n += 1
    c.commit(); json.dump(rd.fieldnames, open(os.path.join(BASE, "columns.json"), "w")); print("wczytano", n)

def queue(n, noq):
    c = db()
    q = "SELECT * FROM poz WHERE status IS NULL" + (" AND szukaj_en IS NULL" if noq else "")
    rows = sorted(c.execute(q).fetchall(), key=order_key)[:n]
    for r in rows:
        raw = json.loads(r["raw"])
        print(f"{r['id']}\t{r['priorytet']}\t{raw['typ']}\t{raw['co_ma_byc_widac']}\t|| {raw['kontekst_dydaktyczny'][:160]}")

def setq(path):
    c = db()
    for k, v in json.load(open(path)).items():
        c.execute("UPDATE poz SET szukaj_en=? WHERE id=?", (json.dumps(v, ensure_ascii=False), k))
    c.commit()

def stats():
    c = db()
    for r in c.execute("""SELECT priorytet, COALESCE(status,CASE WHEN searched=1 THEN 'do-oceny' WHEN szukaj_en IS NOT NULL
                          THEN 'w-kolejce' ELSE '—' END) s, COUNT(*) n FROM poz GROUP BY 1,2 ORDER BY 1,2"""):
        print(r["priorytet"], r["s"], r["n"])

# ---------------------------------------------------------------- eksport (kolumny jak ZAMOWIENIE-KEJSY.csv)
def kand_fields(k, pid, ext, traf, zmiany, uwagi, slug):
    zm = "; ".join(x for x in [zmiany, "usunięto EXIF"] if x)
    return {"url_obrazu": k["url_pliku"], "url_strony": k["url_strony"], "autor": k["autor"],
            "tytul_zrodla": k["tytul"], "doi": k["doi"], "licencja": k["licencja_txt"],
            "url_licencji": k["licencja_url"] or {"cc0": "https://creativecommons.org/publicdomain/zero/1.0/"}.get(k["licencja"], ""),
            "data_pobrania": TODAY, "zmiany": zm, "plik": f"{pid}{ext}", "sha256": k["sha256"],
            "szer_px": k["szer"], "wys_px": k["wys"], "trafnosc_1_5": traf or k["trafnosc"] or "",
            "recenzent": "harvester (Claude) – do zatwierdzenia",
            "uwagi": " | ".join(x for x in [uwagi, f"źródło: {k['zrodlo']}", f"podpis: {(k['podpis'] or '')[:300]}"] if x)}

def export(outdir):
    import shutil
    c = db(); cols = json.load(open(os.path.join(BASE, "columns.json")))
    os.makedirs(outdir, exist_ok=True)
    rows = sorted(c.execute("SELECT * FROM poz").fetchall(), key=order_key)
    copied = []
    with open(os.path.join(outdir, "WYNIKI-KEJSY.csv"), "w", newline="", encoding="utf-8") as f, \
         open(os.path.join(outdir, "KANDYDACI.csv"), "w", newline="", encoding="utf-8") as g:
        w = csv.DictWriter(f, cols); w.writeheader()
        kc = ["id", "przedmiot", "priorytet", "nr", "zrodlo", "trafnosc", "licencja", "url_obrazu", "url_strony",
              "autor", "tytul_zrodla", "doi", "url_licencji", "szer_px", "wys_px", "sha256", "podpis", "uwagi"]
        kw = csv.DictWriter(g, kc); kw.writeheader()
        for r in rows:
            raw = json.loads(r["raw"]); slug = subj_slug(r["przedmiot"])[1]
            out = dict(raw); out["szukaj_en"] = "; ".join(json.loads(r["szukaj_en"] or "[]"))
            out["status"] = r["status"] or raw.get("status", "")
            out["plan_b"] = r["plan_b"] or ""
            if r["wybrany"]:
                k = c.execute("SELECT * FROM kand WHERE poz=? AND nr=?", (r["id"], r["wybrany"])).fetchone()
                src = k["sciezka_kadr"] or k["sciezka"]; ext = os.path.splitext(src)[1]
                dest = os.path.join(outdir, "kejsy", slug, r["id"] + ext); os.makedirs(os.path.dirname(dest), exist_ok=True)
                if not os.path.exists(dest) or os.path.getmtime(dest) < os.path.getmtime(src):
                    shutil.copy(src, dest); copied.append(dest)
                zm = "; ".join(x for x in ["kadr" if k["sciezka_kadr"] else "", r["zmiany"] or ""] if x)
                out.update(kand_fields(k, r["id"], ext, r["trafnosc"], zm, " ".join(x for x in [r["uwagi"] or "", r["uzasadnienie"] or ""] if x), slug))
                out["kandydat"] = 1
            elif r["status"] == "brak":
                out["uwagi"] = r["uzasadnienie"] or ""
                if r["uwagi"]: out["uwagi"] += " | " + r["uwagi"]
            w.writerow({k2: out.get(k2, "") for k2 in cols})
            for k in c.execute("SELECT * FROM kand WHERE poz=? AND (? IS NULL OR nr<>?) ORDER BY COALESCE(trafnosc,0) DESC, nr",
                               (r["id"], r["wybrany"], r["wybrany"])):
                if r["status"] is None: continue
                kw.writerow({"id": r["id"], "przedmiot": r["przedmiot"], "priorytet": r["priorytet"], "nr": k["nr"],
                             "zrodlo": k["zrodlo"], "trafnosc": k["trafnosc"] or "", "licencja": k["licencja_txt"],
                             "url_obrazu": k["url_pliku"], "url_strony": k["url_strony"], "autor": k["autor"],
                             "tytul_zrodla": k["tytul"], "doi": k["doi"], "url_licencji": k["licencja_url"],
                             "szer_px": k["szer"], "wys_px": k["wys"], "sha256": k["sha256"],
                             "podpis": (k["podpis"] or "")[:400], "uwagi": k["uwagi"] or ""})
    report(os.path.join(outdir, "RAPORT-HARVEST.md"))
    json.dump(copied, open(os.path.join(outdir, ".nowe_pliki.json"), "w"))
    print(f"eksport: {len(copied)} nowych plików")

def report(path):
    c = db()
    L = ["# Raport harvestu: zdjęcia kliniczne, RTG, zabiegi", "", f"Stan: {time.strftime('%Y-%m-%d %H:%M')}", "",
         "Statusy: `wybrane-auto` (trafność 4–5), `kandydat` (3, do decyzji), `brak` (plan B), puste = jeszcze nie oceniono.", "",
         "## Liczniki", "", "| Przedmiot | wybrane-auto | kandydat | brak | bez statusu | razem |", "|---|---:|---:|---:|---:|---:|"]
    tot = {}
    subj = sorted({r[0] for r in c.execute("SELECT przedmiot FROM poz")}, key=lambda p: subj_slug(p)[0])
    for p in subj:
        cnt = {s: c.execute("SELECT COUNT(*) FROM poz WHERE przedmiot=? AND status IS ?", (p, s)).fetchone()[0]
               for s in ("wybrane-auto", "kandydat", "brak", None)}
        L.append(f"| {p} | {cnt['wybrane-auto']} | {cnt['kandydat']} | {cnt['brak']} | {cnt[None]} | {sum(cnt.values())} |")
        for s, v in cnt.items(): tot[s] = tot.get(s, 0) + v
    L.append(f"| **razem** | {tot['wybrane-auto']} | {tot['kandydat']} | {tot['brak']} | {tot[None]} | {sum(tot.values())} |")
    for pr in "ABC":
        L += ["", f"Priorytet {pr}: " + ", ".join(f"{s or 'bez statusu'} {n}" for s, n in
              c.execute("SELECT status, COUNT(*) FROM poz WHERE priorytet=? GROUP BY 1", (pr,)).fetchall())]
    L += ["", "## Brak – priorytet A (do decyzji o planie B)", ""]
    for r in sorted(c.execute("SELECT * FROM poz WHERE status='brak' AND priorytet='A'").fetchall(), key=order_key):
        L.append(f"- `{r['id']}` {json.loads(r['raw'])['co_ma_byc_widac'][:90]} → {r['uzasadnienie']} (plan B: {r['plan_b']})")
    com = sorted(c.execute("SELECT * FROM poz WHERE plan_b LIKE '%Commons%' OR uwagi LIKE '%Commons%'").fetchall(), key=order_key)
    L += ["", f"## Commons – do pobrania ręcznie ({len(com)})", "",
          "Pliki z Wikimedia Commons z dobrą licencją, których nie dało się pobrać z chmury (HTTP 429). Pobrać ręcznie z commons.wikimedia.org, sprawdzić licencję i autora na stronie pliku.", ""]
    for r in com:
        src = r["plan_b"] if (r["plan_b"] or "").find("Commons") >= 0 else r["uwagi"]
        L.append(f"- `{r['id']}` [{r['priorytet']}, {r['status']}] {src}")
    L += ["", "## Przypadki wątpliwe", "", "Trafność 3 (status `kandydat`) i decyzje z uwagą:", ""]
    for r in sorted(c.execute("SELECT * FROM poz WHERE status='kandydat' OR (uwagi IS NOT NULL AND uwagi<>'' AND status<>'brak')").fetchall(), key=order_key):
        L.append(f"- `{r['id']}` [{r['status']}, {r['trafnosc']}] {r['uzasadnienie'] or ''} {('– ' + r['uwagi']) if r['uwagi'] else ''}")
    L += ["", "## Problemy techniczne", ""]
    for r in c.execute("SELECT txt, COUNT(*) n FROM problem GROUP BY txt ORDER BY n DESC LIMIT 30"):
        L.append(f"- {r['txt']} (×{r['n']})")
    rej = c.execute("SELECT powod, COUNT(*) n FROM odrzut GROUP BY 1 ORDER BY n DESC LIMIT 12").fetchall()
    L += ["", "## Odrzuty automatyczne (kandydaci odfiltrowani przed oceną)", ""] + [f"- {r['powod']}: {r['n']}" for r in rej]
    open(path, "w", encoding="utf-8").write("\n".join(L) + "\n")

if __name__ == "__main__":
    a = sys.argv[1:]; cmd = a[0] if a else "stats"
    if cmd == "init": init(a[1])
    elif cmd == "queue": queue(int(a[1]) if len(a) > 1 else 40, "--noq" in a)
    elif cmd == "setq": setq(a[1])
    elif cmd == "worker": worker(int(a[1]) if len(a) > 1 else 4)
    elif cmd == "search": print(search(a[1]))
    elif cmd == "retry":  # retry id "q1" "q2" ...: Commons/Openverse, do 10 kandydatów
        c = db()
        if len(a) > 2: c.execute("UPDATE poz SET szukaj_en=? WHERE id=?", (json.dumps(a[2:]), a[1])); c.commit()
        print(search(a[1], only=("commons", "openverse"), maxc=10))
    elif cmd == "sheet": sheet(a[1], a[2:])
    elif cmd == "show":
        for i in a[1:]: show(i)
    elif cmd == "decide": decide(a[1])
    elif cmd == "pending": pending()
    elif cmd == "fetch-pending": fetch_pending()
    elif cmd == "ingest": ingest(a[1])
    elif cmd == "export": export(a[1])
    else: stats()
