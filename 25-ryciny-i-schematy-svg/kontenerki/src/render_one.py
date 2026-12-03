"""python3 -I b/render_one.py <id>  -> b/out/<id>.png ; wypisuje JSON z raportem.
Netter: b/ext/p<t>.json + b/lab/p<t>.json ; Bochenek: b/boch/<id>.labels.json"""
import sys, os, json
B = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(B); sys.path.insert(0, S)
import fitz
man = {x["id"]: x for x in json.load(open(B + "/manifest.json"))}
def region_for(e, d):
    f = d["fit"]; s, dx, dy = f["s"], f["dx"], f["dy"]
    fx, fy = 839 / 612, 1077 / 792
    x0, y0, x1, y1 = e["bbox"]
    R = [(x0 * fx - dx) / s, (y0 * fy - dy) / s, (x1 * fx - dx) / s, (y1 * fy - dy) / s]
    cent = [((b["bbox"][0] + b["bbox"][2]) / 2, (b["bbox"][1] + b["bbox"][3]) / 2) for b in d["blocks"]]
    inn = sum(1 for cx, cy in cent if R[0] - 10 <= cx <= R[2] + 10 and R[1] - 10 <= cy <= R[3] + 10)
    return None if inn >= 0.93 * len(cent) else [R[0] - 10, R[1] - 10, R[2] + 10, R[3] + 10]
def main(i):
    e = man[i]; out = f"{B}/out/{i}.png"
    if e["src"] == "netter":
        import lat_render
        pj = f"{B}/ext/p{e['tablica']}.json"; lj = f"{B}/lab/p{e['tablica']}.json"
        d = json.load(open(pj)); reg = region_for(e, d)
        r = lat_render.render(pj, lj, out, reg); r["region"] = reg
    else:
        import boch_render
        r = boch_render.render(os.path.expanduser(f"~/ryciny-anatomia/{i}.png"), f"{B}/boch/{i}.labels.json", out, 27.0)
    r["id"] = i; print(json.dumps(r, ensure_ascii=False, default=str))
if __name__ == "__main__":
    for i in sys.argv[1:]: main(i)
