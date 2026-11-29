"""Liczniki P3 (README obok): stan przed/po każdym kroku, per przedmiot.

Użycie: python3 scripts/podrecznik/latki/licz.py [--json] [--lista glos|zrodlo|url|akt]
Liczy w content/*/podrecznik/*.md (rozdziały). Reguły są tu, żeby „przed” i „po” liczyły to samo.

- page_line: akapit złożony tylko z „(s. N)” (= W-PAGE-LINE walidatora)
- page_heading: „(s. N)” albo „s. N–M” w nagłówku #/##/###
- akt_*: ramki :::aktualizacja; „mieszane” = ramka z ≥ 2 akapitami, z których co najmniej jeden
  nie ma śladu nowszego źródła (lista do ręcznego rozdzielenia); „czyste” = reszta
- glos: zdanie z nazwiskiem autora książki bazowej + czasownikiem relacji albo „według/wg X”,
  „autor(zy/ka) …”, „w książce/w podręczniku X”; poza :::pulapka, klasyfikacjami i metodami
  („klasyfikacja X”, „metoda X”, „wskaźnik X”, „test X”, „zespół X”, „objaw X”, „kąt X” itp.)
- zrodlo: :przypis[…] z etykietą „źródło”
- url_prose: surowe http(s):// poza :przypis[…] i poza frontmatterem
- dostep_prose: „(dostęp …)” / „dostęp:” poza :przypis[…]
- pubmed: linki pubmed.ncbi.nlm.nih.gov (do zamiany na DOI)
- rycina_ksiazki: „rycina/ryc. 12.3”, „rys. 4-2”, „w książce”, „z książki”
"""
import collections, glob, json, re, sys

AUTHORS = (r"Olczak|Karłowsk\w*|Górsk\w*|Rahnam\w*|Jańczuk\w*|Arabsk\w*|Pawlick\w*|Majewsk\w*|Spiechowicz\w*|"
           r"Hargreaves\w*|Cohen\w*|Lindhe\w*|Bańkowsk\w*|Lippincott\w*|Harper\w*|Proffit\w*|McDonald\w*|"
           r"Rosenstiel\w*|Neville\w*|Kaczmarek\w*|Szczepańsk\w*|Olszaneck\w*|Graber\w*|Newman\w*|Carranza\w*|"
           r"Shillingburg\w*|Zarb\w*|Kurnatowsk\w*|Torabinejad\w*|Walton\w*|Okeson\w*|Kryst\w*|Wierzbick\w*|"
           r"Szpringer\w*|Wochna\w*|Marciniak\w*|Bartkowsk\w*|Kleinrok\w*|Hupp\w*|Peterson\w*|Fonseca\w*|"
           r"Masztalerz\w*|Goldberg\w*|Pinkham\w*|Welbury\w*|Cameron\w*|Koch\w*|Andreasen\w*|Pashley\w*|"
           r"Mjör\w*|Summitt\w*|Sturdevant\w*|Roberson\w*")
VERBS = (r"poda\w*|pokazuj\w*|pokaza\w*|opisuj\w*|opisa\w*|wymienia\w*|wymieni\w*|zaleca\w*|wyróżnia\w*|"
         r"definiuj\w*|uważa\w*|twierdz\w*|podkreśla\w*|zwraca\w* uwagę|proponuj\w*|dziel\w*|omawia\w*|"
         r"przytacza\w*|cytuj\w*|zestawia\w*|przedstawia\w*|wskazuj\w*|zaznacza\w*|pisz\w*|nazywa\w*|"
         r"stwierdza\w*|ostrzega\w*|przypomina\w*|zauważa\w*|dodaje\w*|uznaje\w*|traktuj\w*|ujmuj\w*|rozróżnia\w*")
EPONYM = r"(klasyfikac\w*|metod\w*|wskaźnik\w*|test\w*|zesp[oó]ł\w*|objaw\w*|kąt\w*|lini\w*|technik\w*|skal\w*|podział\w*|reguł\w*|prawo|zasad\w*|szyn\w*|aparat\w*|płaszczyzn\w*|punkt\w*|krzyw\w*|kryteri\w*)"
GLOS = re.compile(
    rf"\b({AUTHORS})\b[^.!?\n]{{0,60}}?\b({VERBS})\b"
    rf"|\b({VERBS})\b[^.!?\n]{{0,25}}\b({AUTHORS})\b"
    rf"|\b(według|wg|za)\s+(\w+\s+)?({AUTHORS})\b"
    rf"|\bautor(zy|ka|ki|ów|zy podręcznika)?\b\s+(\w+\s+){{0,3}}({VERBS})"
    rf"|\bw (książce|podręczniku) ({AUTHORS})",
    re.I)
EPON = re.compile(rf"\b{EPONYM}\s+(\w+\s+){{0,2}}({AUTHORS})\b", re.I)
SENT = re.compile(r"[^.!?\n]*[.!?]?")
NEW_SRC = re.compile(r"https?://|doi|PMID|:przypis\[|\b(IADT|AAPD|EAPD|EFP|WHO|ESC|EULAR|ILAE|EHRA|AAOMS|FDA|EMA|ChPL|Cochrane|NICE|ADA)\b|wytyczn|zalecen\w* (z )?20\d\d|metaanaliz|przegląd systematyczn|\b20[12]\d\b", re.I)
PRZYPIS = re.compile(r":przypis\[[^\]]*\](\{[^}]*\})?")


def strip_fm(md):
    return re.sub(r"\A---\n.*?\n---\n", "", md, flags=re.S)


def blocks(md, name):
    return re.finditer(rf"^:::{name}(\{{[^}}\n]*\}})?[^\n]*\n(.*?)\n:::[ \t]*$", md, re.S | re.M)


def count(md):
    c = collections.Counter(); lists = collections.defaultdict(list)
    body = strip_fm(md)
    paras = re.split(r"\n\s*\n", body)
    c["page_line"] = sum(1 for p in paras if re.fullmatch(r"\(s\.\s*\d+(?:\s*[–-]\s*\d+)?(?:[,;]\s*\d+(?:\s*[–-]\s*\d+)?)*\)", p.strip()))
    c["page_heading"] = len(re.findall(r"^#{1,4} .*(\(s\.\s*\d|\bs\.\s*\d+\s*[–-]\s*\d+)", body, re.M))
    for m in blocks(body, "aktualizacja"):
        ps = [p for p in re.split(r"\n\s*\n", m.group(2)) if p.strip()]
        plain = [p for p in ps if not NEW_SRC.search(p)]
        mixed = len(ps) >= 2 and len(plain) >= 1
        c["akt_all"] += 1; c["akt_mixed" if mixed else "akt_clean"] += 1
        if mixed: lists["akt"].append(m.group(1) or "")
    no_trap = re.sub(r"^:::pulapka.*?^:::[ \t]*$", "", body, flags=re.S | re.M)
    prose = PRZYPIS.sub("", no_trap)
    for s in SENT.findall(prose):
        if GLOS.search(s) and not EPON.search(s) and not s.lstrip().startswith(("|", "#", "!", ":::")):
            c["glos"] += 1; lists["glos"].append(s.strip()[:200])
    for m in PRZYPIS.finditer(body):
        if re.match(r":przypis\[\s*źródło", m.group(0), re.I):
            c["zrodlo"] += 1; lists["zrodlo"].append(m.group(0)[:160])
    nofn = PRZYPIS.sub("", body)
    for l in nofn.split("\n"):
        if re.search(r"https?://", l) and not l.startswith("!["):
            c["url_prose"] += 1; lists["url"].append(l.strip()[:160])
    c["dostep_prose"] = len(re.findall(r"\(dostęp|\bdostęp:", nofn, re.I))
    c["pubmed"] = len(re.findall(r"pubmed\.ncbi\.nlm\.nih\.gov", body))
    c["rycina_ksiazki"] = len(re.findall(r"\b(rycin\w*|ryc\.|rys\.|rysun\w*)\s*\d+[.-]\d+|\b[wz] książk\w*", body, re.I))
    return c, lists


if __name__ == "__main__":
    tot = collections.defaultdict(collections.Counter); allists = collections.defaultdict(list)
    for f in sorted(glob.glob("content/*/podrecznik/*.md")):
        subj = f.split("/")[1]
        c, l = count(open(f).read())
        tot[subj].update(c); tot["RAZEM"].update(c)
        for k, v in l.items(): allists[k] += [f"{f.split('/')[-1][:-3]}: {x}" for x in v]
    if "--lista" in sys.argv:
        print("\n".join(allists[sys.argv[sys.argv.index("--lista") + 1]])); sys.exit()
    keys = ["page_line", "page_heading", "akt_all", "akt_mixed", "akt_clean", "glos", "zrodlo", "url_prose", "dostep_prose", "pubmed", "rycina_ksiazki"]
    if "--json" in sys.argv:
        print(json.dumps({s: {k: tot[s][k] for k in keys} for s in tot}, ensure_ascii=False)); sys.exit()
    print("przedmiot".ljust(18) + "".join(k[:12].rjust(13) for k in keys))
    for s in sorted(tot, key=lambda x: (x == "RAZEM", x)):
        print(s.ljust(18) + "".join(str(tot[s][k]).rjust(13) for k in keys))
