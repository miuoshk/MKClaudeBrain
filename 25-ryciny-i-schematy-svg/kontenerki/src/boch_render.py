"""Rycina Bochenka: łacińskie napisy zamalowane tłem, na ich miejscu polskie kontenerki (styl kont.py).
python3 -I boch_render.py <in.png> <labels.json> <out.png> [px]
labels: [{bbox:[x0,y0,x1,y1] px, pl, anchor?: L/R/T/B (strona linii wskaźnikowej)}]"""
import sys, os, json
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kont

def render(src, lj, out, px=36.0):
    im = Image.open(src).convert("RGB"); Wd, Hd = im.size
    labs = json.load(open(lj)); arr = np.array(im).copy()
    orig = arr.copy(); EXT = int(Wd * 0.12)
    bg = tuple(int(v) for v in np.median(arr.reshape(-1, 3)[arr.reshape(-1, 3).min(axis=1) > 200], axis=0))
    for l in labs:                                   # tekst: całość tłem; obwódka 10 px: tylko jasne piksele (halo JPEG), linie zostają
        x0, y0, x1, y1 = [int(v) for v in l["bbox"]]
        X0, Y0, X1, Y1 = max(0, x0 - 14), max(0, y0 - 10), min(Wd, x1 + 14), min(Hd, y1 + 10)
        reg = arr[Y0:Y1, X0:X1]; reg[reg.min(axis=2) > 190] = bg
        arr[max(0, y0 - 1):y1 + 1, max(0, x0 - 2):x1 + 2] = bg
    im = Image.fromarray(arr)
    placed = []
    def lay(l, s):
        x0, y0, x1, y1 = l["bbox"]; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        a = l.get("anchor") or ("B" if cy < Hd * 0.25 else "T" if cy > Hd * 0.8 else "R" if cx < Wd / 2 else "L")
        p = px * s; hint = max(1, round((y1 - y0) / 47))
        if a == "R": avail = x1 + EXT
        elif a == "L": avail = Wd + EXT - x0
        else: avail = max((x1 - x0) * 1.5, 380)
        avail -= 2 * p * 0.58
        rows = kont.wrap(l["pl"], p, avail)
        bw, bh, _ = kont.box_size(rows, p)
        if a == "R": X1 = x1; X0 = X1 - bw
        elif a == "L": X0 = x0; X1 = X0 + bw
        else: X0 = cx - bw / 2; X1 = X0 + bw
        ly = cy                                      # wiersz, do którego dochodzi linia wskaźnikowa
        if a in "RL":
            sx0, sx1 = (int(x1) + 3, int(x1) + 20) if a == "R" else (max(0, int(x0) - 20), int(x0) - 3)
            st = orig[max(0, int(y0) - 4):int(y1) + 4, sx0:sx1]
            # wiersz linii: czarna kreska w poprzek paska, a tuż nad i pod nią jaśniej (nie ciemna kość)
            dk = (st.max(axis=2) < 90).mean(axis=1) > 0.6
            lt = (st.min(axis=2) > 140).mean(axis=1) > 0.5
            ys = [i for i in np.nonzero(dk)[0] if (i >= 4 and lt[max(0, i - 8):i - 2].any()) or (i + 3 < len(lt) and lt[i + 3:i + 9].any())]
            if len(ys) >= 3: ly = max(0, int(y0) - 4) + float(np.median(ys))
        Y0 = ly - bh / 2
        return dict(r=[X0, Y0, X1, Y0 + bh], rows=rows, px=p, a=a)
    def hit(r, q, g=4):
        return not (r[2] + g < q[0] or q[2] + g < r[0] or r[3] + g < q[1] or q[3] + g < r[1])
    for l in sorted((l for l in labs if l["pl"].strip()), key=lambda l: l["bbox"][1]):
        best = None
        for s in (1, .94, .88, .82):
            g = lay(l, s)
            for dy in (0, -5, 5, -10, 10, -15, 15):
                r = [g["r"][0], g["r"][1] + dy, g["r"][2], g["r"][3] + dy]
                if not any(hit(r, q["r"]) for q in placed):
                    g["r"] = r; best = g; break
            if best: break
        if not best: best = lay(l, .82); best["collide"] = True
        placed.append(best)
    lo = min(0, min(g["r"][0] for g in placed) - 10); hi = max(Wd, max(g["r"][2] for g in placed) + 10)
    top = min(0, min(g["r"][1] for g in placed) - 8); bot = max(Hd, max(g["r"][3] for g in placed) + 8)
    can = Image.new("RGB", (int(hi - lo), int(bot - top)), bg); can.paste(im, (int(-lo), int(-top)))
    for g in placed:
        g["r"] = [g["r"][0] - lo, g["r"][1] - top, g["r"][2] - lo, g["r"][3] - top]
    im = can
    for g in placed:
        al = {"R": "r", "L": "l"}.get(g["a"], "c")
        im = kont.draw(im, g["r"], g["rows"], g["px"], align=al, anchor=g["a"])
    im.convert("RGB").save(out)
    return dict(kolizje=sum(1 for g in placed if g.get("collide")), zawiniete=sum(1 for g in placed if len(g["rows"]) > 1))

if __name__ == "__main__":
    print(render(*sys.argv[1:4], *(float(x) for x in sys.argv[4:5])))
