"""Partia 07.12: render wszystkich + katalog w repo + PLAN.csv. python3 -I b/finalize2.py [--render] [--repo]"""
import sys, os, json, shutil, subprocess, re
B = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(B)
REPO = "/Users/miuoshk/Documents/Cursor/kursnaldek-ana-ryciny3"
OUTDIR = os.path.expanduser("~/ryciny-anatomia-pl")
LATPDF = "Frank H. Netter - Atlas of Human Anatomy with Latin Terminology-Elsevier Inc. (2019).pdf"
NOTE = "; polskie nazwy: opracowanie własne"
man = [e for e in json.load(open(B + "/manifest.json")) if e["id"] != "pilot59"]
meta = {l.split("\t")[0]: l.rstrip("\n").split("\t")[1:] for l in open(S + "/../meta.tsv")}
def render_all():
    rep = {}
    for e in man:
        r = subprocess.run(["python3", "-I", B + "/render_one.py", e["id"]], capture_output=True, text=True, cwd=S)
        line = (r.stdout.strip().splitlines() or ["{}"])[-1]
        try: rep[e["id"]] = json.loads(line)
        except Exception: rep[e["id"]] = {"blad": (r.stderr or r.stdout)[-400:]}
        print(e["id"], json.dumps(rep[e["id"]], ensure_ascii=False)[:160], flush=True)
    json.dump(rep, open(B + "/report2.json", "w"), ensure_ascii=False, indent=1); return rep
def repo(rep):
    os.makedirs(OUTDIR, exist_ok=True); kdir = f"{REPO}/docs/anatomia/ryciny/kontenerki"
    plan = []
    for e in man:
        i = e["id"]; r = rep[i]; haslo, opis = meta[i]
        assert "blad" not in r and not r.get("missing"), (i, r)
        shutil.copy(f"{B}/out/{i}.png", f"{OUTDIR}/{i}.png")
        if e["src"] == "netter":
            t = e["tablica"]; shutil.copy(f"{B}/lab/p{t}.json", f"{kdir}/netter-p{t}.json")
            poz = f"Netter F.H., Atlas of Human Anatomy: Latin Terminology, wyd. 7, tabl. {t}{NOTE}"
            z = {"pozycja": poz, "pdf": LATPDF, "strona_pdf": e["lat_page"], "bbox": r["crop_pt"], "dpi": 300, "haslo": haslo, "polskie_nazwy": f"docs/anatomia/ryciny/kontenerki/netter-p{t}.json"}
            src, nr, page = "Netter", t, e["lat_page"]
        else:
            shutil.copy(f"{B}/boch/{i}.labels.json", f"{kdir}/{i}.json")
            poz = f"Bochenek A., Reicher M., Anatomia człowieka, t. IV, wyd. VI, ryc. {e['ryc']}{NOTE}"
            z = {"pozycja": poz, "pdf": "Bochenek T4- Ośrodkowy Układ Nerwowy.pdf", "strona_pdf": e["crop"]["page"], "bbox": e["crop"]["bbox"], "dpi": 300, "haslo": haslo, "polskie_nazwy": f"docs/anatomia/ryciny/kontenerki/{i}.json"}
            src, nr, page = "Bochenek", e["ryc"], e["crop"]["page"]
        j = {"id": i, "plik": f"{i}.png", "opis": opis, "alt": opis, "podpis": poz, "pinezki": [], "nakladki": [], "licencja": "quote", "status": "draft", "zrodlo": z, "zamowienie": {"kategoria": "anatomia"}}
        open(f"{REPO}/content/ryciny/anatomia/{i}.json", "w").write(json.dumps(j, ensure_ascii=False, indent=2) + "\n")
        md = open(f"{REPO}/content/anatomia/podrecznik/{e['rozdzial']}.md").read()
        head = md[:md.index(f'::rycina{{id="{i}"}}')]
        sek = re.findall(r"::::sekcja\{#([a-z0-9-]+)", head)[-1]
        plan.append(";".join([i, e["rozdzial"], sek, haslo, src, str(nr), str(page), opis, f"Podsekcja „{e['podsekcja']}” bez ryciny (dopełnienie 07.12.2026)"]))
    p = f"{REPO}/docs/anatomia/ryciny/PLAN.csv"; old = open(p).read().rstrip("\n").split("\n")
    ids = {l.split(";")[0] for l in plan}; old = [l for l in old if l.split(";")[0] not in ids]
    open(p, "w").write("\n".join(old + plan) + "\n"); print("repo OK", len(man))
if __name__ == "__main__":
    rep = render_all() if "--render" in sys.argv else json.load(open(B + "/report2.json"))
    if "--repo" in sys.argv: repo(rep)
