"""Końcowy render wszystkich rycin + aktualizacja katalogu w repo.
python3 -I b/finalize.py [--render] [--repo]"""
import sys, os, json, shutil, subprocess
B = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(B)
REPO = "/Users/miuoshk/Documents/Cursor/kursnaldek-ryciny-ana"
OUTDIR = os.path.expanduser("~/ryciny-anatomia-pl")
LATPDF = "Frank H. Netter - Atlas of Human Anatomy with Latin Terminology-Elsevier Inc. (2019).pdf"
NOTE = "; polskie nazwy: opracowanie własne"
man = [e for e in json.load(open(B + "/manifest.json"))
       if os.path.exists(f"{REPO}/content/ryciny/anatomia/{e['id']}.json") and not (e["src"] == "bochenek" and json.load(open(f"{B}/boch/{e['id']}.labels.json")) == [])]   # rycina bez łaciny zostaje bez zmian

def render_all():
    rep = {}
    for e in man:
        r = subprocess.run(["python3", "-I", B + "/render_one.py", e["id"]], capture_output=True, text=True, cwd=S)
        line = (r.stdout.strip().splitlines() or ["{}"])[-1]
        try: rep[e["id"]] = json.loads(line)
        except Exception: rep[e["id"]] = {"blad": (r.stderr or r.stdout)[-400:]}
        print(e["id"], json.dumps(rep[e["id"]], ensure_ascii=False)[:200], flush=True)
    json.dump(rep, open(B + "/report.json", "w"), ensure_ascii=False, indent=1)
    return rep

def repo(rep):
    os.makedirs(OUTDIR, exist_ok=True)
    kdir = f"{REPO}/docs/anatomia/ryciny/kontenerki"; os.makedirs(kdir, exist_ok=True)
    for e in man:
        i = e["id"]; r = rep[i]
        assert "blad" not in r and not r.get("missing"), (i, r)
        shutil.copy(f"{B}/out/{i}.png", f"{OUTDIR}/{i}.png")
        jp = f"{REPO}/content/ryciny/anatomia/{i}.json"; j = json.load(open(jp)); z = j["zrodlo"]
        if e["src"] == "netter":
            t = e["tablica"]
            shutil.copy(f"{B}/lab/p{t}.json", f"{kdir}/netter-p{t}.json")
            poz = f"Netter F.H., Atlas of Human Anatomy: Latin Terminology, wyd. 7, tabl. {t}{NOTE}"
            j["podpis"] = poz; z["pozycja"] = poz; z["pdf"] = LATPDF; z["strona_pdf"] = e["lat_page"]
            z["bbox"] = r["crop_pt"]; z["dpi"] = 300
            z["polskie_nazwy"] = f"docs/anatomia/ryciny/kontenerki/netter-p{t}.json"
        else:
            shutil.copy(f"{B}/boch/{i}.labels.json", f"{kdir}/{i}.json")
            if NOTE not in j["podpis"]: j["podpis"] += NOTE
            if NOTE not in z["pozycja"]: z["pozycja"] += NOTE
            z["polskie_nazwy"] = f"docs/anatomia/ryciny/kontenerki/{i}.json"
        open(jp, "w").write(json.dumps(j, ensure_ascii=False, indent=2) + "\n")
    print("repo OK", len(man))

if __name__ == "__main__":
    rep = render_all() if "--render" in sys.argv else json.load(open(B + "/report.json"))
    if "--repo" in sys.argv: repo(rep)
