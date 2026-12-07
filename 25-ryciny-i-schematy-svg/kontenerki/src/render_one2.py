"""python3 -I b/render_one.py <id> [...] -> b/out/<id>.png ; wypisuje JSON raportu.
Netter: b/ext/p<t>.json + b/lab/p<t>.json (region = None: cała tablica); Bochenek: ~/ryciny-anatomia/<id>.png + b/boch/<id>.labels.json"""
import sys, os, json
B = os.path.dirname(os.path.abspath(__file__)); S = os.path.dirname(B); sys.path.insert(0, S)
man = {x["id"]: x for x in json.load(open(B + "/manifest.json"))}
def main(i):
    e = man[i]; out = f"{B}/out/{i}.png"
    if e["src"] == "netter":
        import lat_render
        r = lat_render.render(f"{B}/ext/p{e['tablica']}.json", f"{B}/lab/p{e['tablica']}.json", out, e.get("region")); r["region"] = e.get("region")
    else:
        import boch_render
        r = boch_render.render(os.path.expanduser(f"~/ryciny-anatomia/{i}.png"), f"{B}/boch/{i}.labels.json", out, 27.0)
    r["id"] = i; print(json.dumps(r, ensure_ascii=False, default=str))
if __name__ == "__main__":
    for i in sys.argv[1:]: main(i)
