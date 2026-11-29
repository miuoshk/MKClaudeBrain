#!/usr/bin/env python3
"""Harvester rycin Kurs na LDEK. Stan w harvest.db (SQLite), wznawialny.

Użycie:
  harvest.py init ZAMOWIENIE-KEJSY.csv        – wczytaj pozycje (idempotentnie)
  harvest.py next-batch [N]                    – pokaż N pozycji bez statusu (kolejność A/B/C, przedmioty)
  harvest.py set-queries <id> "q1" "q2" ...    – zapisz zapytania EN (szukaj_en)
  harvest.py search <id>                       – szukaj kandydatów, pobierz do 5, zrób contact sheet
  harvest.py decide <id> <cand_no|-> <trafnosc> "uzasadnienie" ["zmiany"]
  harvest.py crop <id> <cand_no> x0 y0 x1 y1   – wytnij panel / kadruj (ułamki 0–1)
  harvest.py export OUTDIR                     – WYNIKI-KEJSY.csv, KANDYDACI.csv, RAPORT-HARVEST.md, kejsy/
  harvest.py stats
"""
import csv, hashlib, io, json, os, re, sqlite3, sys, time, urllib.parse
import xml.etree.ElementTree as ET
import requests
from PIL import Image, ImageDraw, ImageFont

BASE = os.path.dirname(os.path.abspath(__file__))
DB = os.path.join(BASE, "harvest.db")
FILES = os.path.join(BASE, "files")
SHEETS = os.path.join(BASE, "sheets")
UA = "KursNaLDEK-harvester/1.0 (https://kursnaldek.pl)"
S = requests.Session(); S.headers["User-Agent"] = UA

PRIO = {"A": 0, "B": 1, "C": 2}
PRZEDMIOTY = ["zachowawcza", "endodoncja", "dziecieca", "chirurgia", "protetyka", "perio",
              "blona", "ortodoncja"]
OK_LIC = {"cc0", "pd", "cc-by", "cc-by-sa"}
BAD_CAPTION = re.compile(r"reprinted with permission|adapted from|courtesy of|©|\(c\)\s*\d{4}|"
                         r"all rights reserved|generated (with|by) (ai|midjourney|dall|stable diffusion)|"
                         r"ai[- ]generated|midjourney|dall[- ]?e|stable diffusion", re.I)
MAX_CAND = 5

# ---------------------------------------------------------------- db
def db():
    c = sqlite3.connect(DB); c.row_factory = sqlite3.Row
    c.executescript("""
    CREATE TABLE IF NOT EXISTS poz(id TEXT PRIMARY KEY, przedmiot TEXT, priorytet TEXT, raw TEXT,
        szukaj_en TEXT, status TEXT, trafnosc INT, wybrany INT, uzasadnienie TEXT, zmiany TEXT,
        plan_b TEXT, plik TEXT, ts REAL);
    CREATE TABLE IF NOT EXISTS kand(id INTEGER PRIMARY KEY AUTOINCREMENT, poz TEXT, nr INT,
        zrodlo TEXT, url_strony TEXT, url_pliku TEXT, licencja TEXT, licencja_url TEXT, autor TEXT,
        tytul TEXT, doi TEXT, pmcid TEXT, podpis TEXT, szer INT, wys INT, sha256 TEXT, sciezka TEXT,
        trafnosc INT, uwagi TEXT, UNIQUE(poz, url_pliku));
    CREATE TABLE IF NOT EXISTS qlog(key TEXT PRIMARY KEY, resp TEXT, ts REAL);
    CREATE TABLE IF NOT EXISTS odrzut(poz TEXT, url TEXT, powod TEXT);
    CREATE TABLE IF NOT EXISTS problem(ts REAL, txt TEXT);
    """)
    return c

def problem(c, txt):
    c.execute("INSERT INTO problem VALUES(?,?)", (time.time(), txt)); c.commit()

# ---------------------------------------------------------------- http z cache, limitem i backoffem
_last = {}
def _throttle(host):
    dt = time.time() - _last.get(host, 0)
    if dt < 0.35: time.sleep(0.35 - dt)
    _last[host] = time.time()

def get(c, url, params=None, kind="json", cache=True):
    key = url + "?" + urllib.parse.urlencode(sorted((params or {}).items()))
    if cache and kind != "bin":
        r = c.execute("SELECT resp FROM qlog WHERE key=?", (key,)).fetchone()
        if r: return json.loads(r[0]) if kind == "json" else r[0]
    host = urllib.parse.urlparse(url).netloc
    for att in range(3):
        _throttle(host)
        try:
            r = S.get(url, params=params, timeout=40)
            if r.status_code in (429, 500, 502, 503, 504):
                time.sleep(int(r.headers.get("Retry-After", 0) or 0) or 4 * (att + 1) ** 2); continue
            if r.status_code == 404: return None
            r.raise_for_status()
            if kind == "bin": return r.content
            out = r.json() if kind == "json" else r.text
            if cache:
                c.execute("INSERT OR REPLACE INTO qlog VALUES(?,?,?)",
                          (key, json.dumps(out) if kind == "json" else out, time.time())); c.commit()
            return out
        except requests.RequestException as e:
            time.sleep(3 * (att + 1))
            err = e
    problem(c, f"3 porażki: {host} {url[:120]}")
    raise SourceDown(host)

class SourceDown(Exception): pass

# ---------------------------------------------------------------- normalizacja licencji
def norm_lic(s):
    if not s: return None
    s = s.lower().replace("_", "-").replace(" ", "-")
    if "nc" in s.split("-") or "-nc" in s or "nd" in s.split("-") or "-nd" in s: return None
    if s.startswith("cc0") or "publicdomain/zero" in s or s == "cc-zero": return "cc0"
    if s in ("pd", "public-domain", "pdm") or "publicdomain/mark" in s or s.startswith("pd-"): return "pd"
    if "by-sa" in s: return "cc-by-sa"
    if re.search(r"(^|[-/])by($|[-/0-9.])", s) or s in ("cc-by", "ccby"): return "cc-by"
    return None

# ---------------------------------------------------------------- źródło 1: Europe PMC + PMC S3
def src_pmc(c, q, need):
    query = f'({q}) AND (LICENSE:"CC-BY" OR LICENSE:"CC0" OR LICENSE:"CC-BY-SA") AND HAS_FT:Y AND OPEN_ACCESS:Y'
    js = get(c, "https://www.ebi.ac.uk/europepmc/webservices/rest/search",
             {"query": query, "format": "json", "pageSize": 15, "resultType": "lite"})
    out = []
    for r in (js or {}).get("resultList", {}).get("result", []):
        pmcid = r.get("pmcid")
        if not pmcid: continue
        meta = pmc_s3(c, pmcid)
        if not meta: continue
        lic = norm_lic(meta.get("license_code"))
        if lic not in OK_LIC: continue
        caps = pmc_captions(c, pmcid)
        for murl in meta.get("media_urls", []) or []:
            if not re.search(r"\.(jpe?g|png|gif|tiff?)$", murl, re.I): continue
            stem = os.path.splitext(os.path.basename(murl))[0]
            cap = match_caption(caps, stem)
            out.append(dict(zrodlo="PMC", url_strony=f"https://pmc.ncbi.nlm.nih.gov/articles/{pmcid}/",
                            url_pliku=murl, licencja=lic, licencja_url=meta.get("license_url") or "",
                            autor=r.get("authorString", ""), tytul=r.get("title", ""),
                            doi=r.get("doi", ""), pmcid=pmcid, podpis=cap))
    return out

def pmc_s3(c, pmcid):
    lst = get(c, "https://pmc-oa-opendata.s3.amazonaws.com/", {"list-type": "2", "prefix": pmcid + "."}, kind="text")
    if not lst: return None
    vers = re.findall(r"<Key>(%s\.\d+)/%s\.\d+\.json</Key>" % (pmcid, pmcid), lst)
    if not vers: return None
    v = sorted(vers, key=lambda x: int(x.split(".")[-1]))[-1]
    return get(c, f"https://pmc-oa-opendata.s3.amazonaws.com/{v}/{v}.json")

def pmc_captions(c, pmcid):
    try:
        xml = get(c, f"https://www.ebi.ac.uk/europepmc/webservices/rest/{pmcid}/fullTextXML", kind="text")
    except SourceDown:
        return []
    if not xml: return []
    caps = []
    try:
        root = ET.fromstring(xml.encode() if isinstance(xml, str) else xml)
        for fig in root.iter("fig"):
            g = fig.find(".//graphic")
            href = ""
            if g is not None:
                href = next((v for k, v in g.attrib.items() if k.endswith("href")), "")
            lab = "".join(fig.find("label").itertext()) if fig.find("label") is not None else ""
            cap = " ".join("".join(fig.find("caption").itertext()).split()) if fig.find("caption") is not None else ""
            attrib = " ".join("".join(a.itertext()) for a in fig.iter("attrib"))
            perm = " ".join("".join(a.itertext()) for a in fig.iter("permissions"))
            caps.append((href, f"{lab} {cap} {attrib} {perm}".strip()))
    except ET.ParseError:
        pass
    return caps

def match_caption(caps, stem):
    for href, cap in caps:
        if href and (os.path.splitext(href)[0] == stem or stem.endswith(os.path.splitext(href)[0])):
            return cap
    return ""

# ---------------------------------------------------------------- źródło 2: Wikimedia Commons
def src_commons(c, q, need):
    js = get(c, "https://commons.wikimedia.org/w/api.php",
             {"action": "query", "format": "json", "generator": "search", "gsrsearch": q + " filetype:bitmap",
              "gsrnamespace": 6, "gsrlimit": 20, "prop": "imageinfo",
              "iiprop": "url|size|extmetadata|mime", "iiurlwidth": 400})
    out = []
    for p in ((js or {}).get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        g = lambda k: re.sub("<[^>]+>", "", (em.get(k, {}) or {}).get("value", "") or "").strip()
        lic = norm_lic(g("LicenseShortName")) or norm_lic(g("License"))
        if lic not in OK_LIC: continue
        out.append(dict(zrodlo="Wikimedia Commons", url_strony=ii.get("descriptionurl", ""),
                        url_pliku=ii.get("url", ""), licencja=lic, licencja_url=g("LicenseUrl"),
                        autor=g("Artist") or g("Credit"), tytul=p.get("title", ""), doi="", pmcid="",
                        podpis=(g("ImageDescription") + " " + g("Credit") + " " + g("Restrictions")).strip(),
                        szer=ii.get("width"), wys=ii.get("height"), thumb=ii.get("thumburl")))
    return out

# ---------------------------------------------------------------- źródło 3: Openverse (tylko wyszukiwarka)
def src_openverse(c, q, need):
    js = get(c, "https://api.openverse.org/v1/images/",
             {"q": q, "license_type": "commercial,modification", "page_size": 20})
    out = []
    for r in (js or {}).get("results", []):
        src = (r.get("source") or "").lower()
        if src in ("wikimedia",):  # potwierdzane przez Commons bezpośrednio
            continue
        if src not in ("flickr",):  # tylko źródła, gdzie licencję potwierdzamy u źródła
            continue
        lic = norm_lic(f"cc-{r.get('license')}" if r.get("license") not in ("cc0", "pdm") else r.get("license"))
        if lic not in OK_LIC: continue
        out.append(dict(zrodlo="Openverse/" + src, url_strony=r.get("foreign_landing_url", ""),
                        url_pliku=r.get("url", ""), licencja=lic, licencja_url=r.get("license_url", ""),
                        autor=r.get("creator", ""), tytul=r.get("title", ""), doi="", pmcid="",
                        podpis=r.get("attribution", ""), szer=r.get("width"), wys=r.get("height"),
                        niepotwierdzona=True))
    return out

SOURCES = [("pmc", src_pmc), ("commons", src_commons), ("openverse", src_openverse)]

# ---------------------------------------------------------------- pobieranie i filtry
def min_res(raw):
    v = (raw.get("min_rozdzielczosc") or "").lower()
    m = re.findall(r"\d+", v)
    if len(m) >= 2: return int(m[0]), int(m[1])
    if len(m) == 1: return int(m[0]), 0
    return 800, 0

def fetch_candidate(c, pid, cand, minw, minh):
    if not cand.get("url_pliku") or not cand.get("autor") and cand["licencja"] != "pd":
        return "brak autora lub URL"
    if cand.get("niepotwierdzona"):
        return "licencja niepotwierdzona u źródła"
    if BAD_CAPTION.search(cand.get("podpis", "") or ""):
        return "podpis: zastrzeżenie praw/adaptacja/AI"
    if cand.get("szer") and cand.get("wys") and (cand["szer"] < minw or cand["wys"] < minh):
        return f"rozdzielczość {cand['szer']}x{cand['wys']}"
    try:
        data = get(c, cand["url_pliku"], kind="bin")
    except SourceDown:
        return "pobranie nieudane"
    if not data: return "pobranie nieudane"
    try:
        im = Image.open(io.BytesIO(data)); im.load()
    except Exception:
        return "nieczytelny plik"
    w, h = im.size
    if w < minw or h < minh: return f"rozdzielczość {w}x{h}"
    sha = hashlib.sha256(data).hexdigest()
    if c.execute("SELECT 1 FROM kand WHERE poz=? AND sha256=?", (pid, sha)).fetchone():
        return "duplikat"
    os.makedirs(os.path.join(FILES, pid), exist_ok=True)
    ext = {"JPEG": "jpg", "PNG": "png", "GIF": "png", "TIFF": "png"}.get(im.format, "jpg")
    nr = (c.execute("SELECT COALESCE(MAX(nr),0) FROM kand WHERE poz=?", (pid,)).fetchone()[0]) + 1
    path = os.path.join(FILES, pid, f"c{nr}.{ext}")
    strip_save(im, path)
    c.execute("""INSERT OR IGNORE INTO kand(poz,nr,zrodlo,url_strony,url_pliku,licencja,licencja_url,autor,
                 tytul,doi,pmcid,podpis,szer,wys,sha256,sciezka) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
              (pid, nr, cand["zrodlo"], cand["url_strony"], cand["url_pliku"], cand["licencja"],
               cand.get("licencja_url", ""), cand.get("autor", ""), cand.get("tytul", ""), cand.get("doi", ""),
               cand.get("pmcid", ""), cand.get("podpis", ""), w, h, sha, path))
    c.commit()
    return None

def strip_save(im, path):
    """Zapis bez EXIF/metadanych (nowy obraz z samych pikseli)."""
    if im.mode in ("P", "LA", "RGBA") and path.endswith(".jpg"): im = im.convert("RGB")
    if im.mode not in ("RGB", "L", "RGBA"): im = im.convert("RGB")
    clean = Image.new(im.mode, im.size); clean.putdata(list(im.getdata())) if im.size[0] * im.size[1] < 4e6 else None
    if im.size[0] * im.size[1] >= 4e6: clean = im.copy(); clean.info = {}
    clean.save(path, quality=92) if path.endswith(".jpg") else clean.save(path)

def search(c, pid):
    row = c.execute("SELECT * FROM poz WHERE id=?", (pid,)).fetchone()
    raw = json.loads(row["raw"]); qs = json.loads(row["szukaj_en"] or "[]")
    if not qs: sys.exit(f"{pid}: brak szukaj_en")
    minw, minh = min_res(raw)
    have = lambda: c.execute("SELECT COUNT(*) FROM kand WHERE poz=?", (pid,)).fetchone()[0]
    for sname, fn in SOURCES:
        for q in qs:
            if have() >= MAX_CAND: break
            try:
                cands = fn(c, q, MAX_CAND - have())
            except SourceDown as e:
                problem(c, f"{pid}: źródło {sname} niedostępne ({e})"); break
            for cand in cands:
                if have() >= MAX_CAND: break
                if c.execute("SELECT 1 FROM kand WHERE poz=? AND url_pliku=?", (pid, cand["url_pliku"])).fetchone():
                    continue
                why = fetch_candidate(c, pid, cand, minw, minh)
                if why: c.execute("INSERT INTO odrzut VALUES(?,?,?)", (pid, cand.get("url_pliku"), why))
            c.commit()
        if have() >= MAX_CAND: break
    sheet = contact_sheet(c, pid)
    print(json.dumps({"id": pid, "kandydaci": have(), "sheet": sheet}, ensure_ascii=False))
    for k in c.execute("SELECT nr,zrodlo,licencja,szer,wys,podpis,tytul FROM kand WHERE poz=? ORDER BY nr", (pid,)):
        print(f"#{k['nr']} {k['zrodlo']} {k['licencja']} {k['szer']}x{k['wys']} | {k['tytul'][:80]}\n   {(k['podpis'] or '')[:400]}")

def contact_sheet(c, pid):
    ks = c.execute("SELECT nr,sciezka FROM kand WHERE poz=? ORDER BY nr", (pid,)).fetchall()
    if not ks: return None
    T = 420; cols = min(3, len(ks)); rows = (len(ks) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (T + 10) + 10, rows * (T + 40) + 10), "white")
    d = ImageDraw.Draw(sheet)
    try: f = ImageFont.truetype("DejaVuSans-Bold.ttf", 26)
    except OSError: f = ImageFont.load_default()
    for i, k in enumerate(ks):
        im = Image.open(k["sciezka"]).convert("RGB"); im.thumbnail((T, T))
        x = 10 + (i % cols) * (T + 10); y = 10 + (i // cols) * (T + 40)
        sheet.paste(im, (x, y + 34)); d.text((x, y), f"#{k['nr']}", fill="red", font=f)
    os.makedirs(SHEETS, exist_ok=True)
    p = os.path.join(SHEETS, f"{pid}.jpg"); sheet.save(p, quality=85); return p

# ---------------------------------------------------------------- decyzje
def decide(c, pid, nr, traf, why, zmiany=""):
    traf = int(traf)
    if nr == "-" or traf <= 2:
        c.execute("UPDATE poz SET status='brak',trafnosc=?,wybrany=NULL,uzasadnienie=?,plan_b='slot ukryty',ts=? WHERE id=?",
                  (traf if nr != "-" else None, why, time.time(), pid))
    else:
        st = "wybrane-auto" if traf >= 4 else "kandydat"
        c.execute("UPDATE poz SET status=?,trafnosc=?,wybrany=?,uzasadnienie=?,zmiany=?,plan_b=NULL,ts=? WHERE id=?",
                  (st, traf, int(nr), why, zmiany, time.time(), pid))
        c.execute("UPDATE kand SET trafnosc=? WHERE poz=? AND nr=?", (traf, pid, int(nr)))
    c.commit()

def rate(c, pid, nr, traf, uwagi=""):
    c.execute("UPDATE kand SET trafnosc=?, uwagi=? WHERE poz=? AND nr=?", (int(traf), uwagi, pid, int(nr))); c.commit()

def crop(c, pid, nr, x0, y0, x1, y1, opis):
    k = c.execute("SELECT * FROM kand WHERE poz=? AND nr=?", (pid, int(nr))).fetchone()
    im = Image.open(k["sciezka"]); w, h = im.size
    box = (int(float(x0) * w), int(float(y0) * h), int(float(x1) * w), int(float(y1) * h))
    out = im.crop(box); base, ext = os.path.splitext(k["sciezka"])
    p = f"{base}-crop{ext}"; strip_save(out, p)
    c.execute("UPDATE kand SET sciezka=?, szer=?, wys=?, uwagi=COALESCE(uwagi,'')||? WHERE id=?",
              (p, out.size[0], out.size[1], f" [kadr {box}: {opis}]", k["id"])); c.commit()
    print(p, out.size)

# ---------------------------------------------------------------- init / kolejka
def subj_key(p):
    p = (p or "").lower()
    for i, s in enumerate(PRZEDMIOTY):
        if s[:5] in p: return i
    return 99

def init(c, path):
    with open(path, newline="", encoding="utf-8-sig") as f:
        rd = csv.DictReader(f)
        n = 0
        for r in rd:
            c.execute("INSERT OR IGNORE INTO poz(id,przedmiot,priorytet,raw) VALUES(?,?,?,?)",
                      (r["id"], r.get("przedmiot", ""), (r.get("priorytet") or "C").strip().upper()[:1],
                       json.dumps(r, ensure_ascii=False))); n += 1
    c.commit(); print("wczytano", n, "kolumny:", rd.fieldnames)

def queue(c, n=40):
    rows = c.execute("SELECT id,przedmiot,priorytet,raw,szukaj_en FROM poz WHERE status IS NULL").fetchall()
    rows.sort(key=lambda r: (PRIO.get(r["priorytet"], 3), subj_key(r["przedmiot"]), r["id"]))
    return rows[:n]

def stats(c):
    for r in c.execute("SELECT przedmiot, COALESCE(status,'—') s, COUNT(*) n FROM poz GROUP BY 1,2 ORDER BY 1,2"):
        print(r["przedmiot"], r["s"], r["n"])

# ---------------------------------------------------------------- eksport
META = ["status", "trafnosc", "zrodlo", "url_strony", "url_pliku", "licencja", "licencja_url", "autor",
        "tytul", "doi", "pmcid", "podpis_oryginalny", "szer", "wys", "sha256", "plik", "zmiany",
        "uzasadnienie", "plan_b", "szukaj_en", "atrybucja"]

def attribution(k):
    lic = {"cc0": "CC0", "pd": "domena publiczna", "cc-by": "CC BY", "cc-by-sa": "CC BY-SA"}[k["licencja"]]
    t = k["tytul"] or ""
    return f"{k['autor']}, „{t}”, {k['zrodlo']}, {lic}" + (f", doi:{k['doi']}" if k["doi"] else "")

def export(c, outdir):
    import shutil
    os.makedirs(outdir, exist_ok=True)
    rows = c.execute("SELECT * FROM poz").fetchall()
    base_cols = list(json.loads(rows[0]["raw"]).keys()) if rows else []
    with open(os.path.join(outdir, "WYNIKI-KEJSY.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(base_cols + META)
        for r in rows:
            raw = json.loads(r["raw"]); k = None
            if r["wybrany"]:
                k = c.execute("SELECT * FROM kand WHERE poz=? AND nr=?", (r["id"], r["wybrany"])).fetchone()
            plik = ""
            if k and r["status"] in ("wybrane-auto", "kandydat"):
                ext = os.path.splitext(k["sciezka"])[1]
                sub = re.sub(r"[^a-z0-9_-]", "", (r["przedmiot"] or "inne").lower()) or "inne"
                plik = f"kejsy/{sub}/{r['id']}{ext}"
                os.makedirs(os.path.join(outdir, "kejsy", sub), exist_ok=True)
                shutil.copy(k["sciezka"], os.path.join(outdir, plik))
            meta = [r["status"] or "", r["trafnosc"] or ""]
            if k:
                meta += [k["zrodlo"], k["url_strony"], k["url_pliku"], k["licencja"], k["licencja_url"],
                         k["autor"], k["tytul"], k["doi"], k["pmcid"], k["podpis"], k["szer"], k["wys"],
                         k["sha256"], plik]
            else:
                meta += [""] * 14
            meta += [r["zmiany"] or "", r["uzasadnienie"] or "", r["plan_b"] or "",
                     " | ".join(json.loads(r["szukaj_en"] or "[]")), attribution(k) if k else ""]
            w.writerow([raw.get(cn, "") for cn in base_cols] + meta)
    with open(os.path.join(outdir, "KANDYDACI.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        cols = ["poz", "nr", "zrodlo", "url_strony", "url_pliku", "licencja", "licencja_url", "autor", "tytul",
                "doi", "pmcid", "podpis", "szer", "wys", "sha256", "trafnosc", "uwagi"]
        w.writerow(cols)
        for k in c.execute("""SELECT k.* FROM kand k JOIN poz p ON p.id=k.poz
                              WHERE p.wybrany IS NULL OR k.nr<>p.wybrany ORDER BY k.poz,k.nr"""):
            w.writerow([k[cn] for cn in cols])
    report(c, os.path.join(outdir, "RAPORT-HARVEST.md"))

def report(c, path):
    L = ["# Raport harvestu rycin (kejsy)", "", f"Stan: {time.strftime('%Y-%m-%d %H:%M')}", "",
         "## Liczniki", "", "| Przedmiot | wybrane-auto | kandydat | brak | bez statusu | razem |", "|---|---|---|---|---|---|"]
    tot = {}
    for r in c.execute("SELECT przedmiot FROM poz GROUP BY 1 ORDER BY 1").fetchall():
        p = r[0]; cnt = {s: c.execute("SELECT COUNT(*) FROM poz WHERE przedmiot=? AND status IS ?", (p, s)).fetchone()[0]
                          for s in ("wybrane-auto", "kandydat", "brak", None)}
        n = sum(cnt.values())
        L.append(f"| {p} | {cnt['wybrane-auto']} | {cnt['kandydat']} | {cnt['brak']} | {cnt[None]} | {n} |")
        for s, v in cnt.items(): tot[s] = tot.get(s, 0) + v
    L.append(f"| **razem** | {tot.get('wybrane-auto',0)} | {tot.get('kandydat',0)} | {tot.get('brak',0)} | {tot.get(None,0)} | {sum(tot.values())} |")
    L += ["", "## Brak – priorytet A", ""]
    for r in c.execute("SELECT id,przedmiot,uzasadnienie FROM poz WHERE status='brak' AND priorytet='A' ORDER BY przedmiot,id"):
        L.append(f"- {r['id']} ({r['przedmiot']}): {r['uzasadnienie']}")
    L += ["", "## Przypadki wątpliwe (trafność 3 – do decyzji)", ""]
    for r in c.execute("SELECT id,przedmiot,uzasadnienie FROM poz WHERE status='kandydat' ORDER BY przedmiot,id"):
        L.append(f"- {r['id']} ({r['przedmiot']}): {r['uzasadnienie']}")
    L += ["", "## Problemy techniczne", ""]
    for r in c.execute("SELECT txt, COUNT(*) n FROM problem GROUP BY txt ORDER BY n DESC LIMIT 40"):
        L.append(f"- {r['txt']} (×{r['n']})")
    open(path, "w", encoding="utf-8").write("\n".join(L) + "\n")

# ---------------------------------------------------------------- CLI
if __name__ == "__main__":
    c = db(); a = sys.argv[1:]
    cmd = a[0] if a else "stats"
    if cmd == "init": init(c, a[1])
    elif cmd == "next-batch":
        for r in queue(c, int(a[1]) if len(a) > 1 else 40):
            print(json.dumps({"id": r["id"], "przedmiot": r["przedmiot"], "prio": r["priorytet"],
                              **{k: v for k, v in json.loads(r["raw"]).items() if k not in ("id", "przedmiot")},
                              "szukaj_en": json.loads(r["szukaj_en"] or "[]")}, ensure_ascii=False))
    elif cmd == "set-queries":
        c.execute("UPDATE poz SET szukaj_en=? WHERE id=?", (json.dumps(a[2:], ensure_ascii=False), a[1])); c.commit()
    elif cmd == "search": search(c, a[1])
    elif cmd == "rate": rate(c, a[1], a[2], a[3], a[4] if len(a) > 4 else "")
    elif cmd == "decide": decide(c, a[1], a[2], a[3], a[4], a[5] if len(a) > 5 else "")
    elif cmd == "crop": crop(c, a[1], a[2], *a[3:7], a[7] if len(a) > 7 else "")
    elif cmd == "export": export(c, a[1])
    else: stats(c)
