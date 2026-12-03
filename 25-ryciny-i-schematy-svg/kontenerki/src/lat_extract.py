"""Wyciąga etykiety (bloki Optima) z tablicy łacińskiego Nettera i dopasowuje do nich polski OCR z wydania PL.
python3 lat_extract.py <plate> <pl_strona_pdf> <out.json>"""
import fitz,os,sys,json,io,subprocess,re
from PIL import Image,ImageFilter
fitz.TOOLS.mupdf_display_errors(False)
S=os.path.dirname(os.path.abspath(__file__))
plate,plpage,out=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
idx=json.load(open(S+"/lat_idx.json"))
L=fitz.open(os.path.expanduser("~/Downloads/Frank H. Netter - Atlas of Human Anatomy with Latin Terminology-Elsevier Inc. (2019).pdf"))
p=L[idx[str(plate)]-1]
blocks=[]
for b in p.get_text("dict")["blocks"]:
    lines=[]
    for l in b.get("lines",[]):
        sp=[s for s in l["spans"] if s["font"].startswith("Optima") and s["text"].strip()]
        if not sp: continue
        lines.append(dict(t="".join(s["text"] for s in sp).strip(), bbox=[round(v,1) for v in fitz.Rect(sp[0]["bbox"])|fitz.Rect(sp[-1]["bbox"])],
                          size=sp[0]["size"], bold="Bld" in sp[0]["font"], ital="Itl" in sp[0]["font"]))
    if lines:
        r=fitz.Rect(lines[0]["bbox"])
        for x in lines[1:]: r|=fitz.Rect(x["bbox"])
        blocks.append(dict(lines=lines, bbox=[round(v,1) for v in r], lat=" ".join(x["t"] for x in lines)))
# polski OCR
P=fitz.open(os.path.expanduser("~/Downloads/Anatomia/dokumen.pub_netter-atlas-anatomii-czowieka-polskie-mian-7.pdf"))
im=Image.open(io.BytesIO(P.extract_image(P[plpage-1].get_images()[0][0])["image"])).convert("L")
W,H=im.size; k=3
im.resize((W*k,H*k),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,120,2)).save(S+f"/b/log/_pl_{plate}.png")
ocr=json.loads(subprocess.run(["swift",S+"/ocr.swift",S+f"/b/log/_pl_{plate}.png"],capture_output=True,text=True).stdout)
for o in ocr:
    for key in "xywh": o[key]/=k
# dopasowanie: transformacja Latin pt -> PL px (skala + przesunięcie), przeszukanie siatki
cent=[((b["bbox"][0]+b["bbox"][2])/2,(b["bbox"][1]+b["bbox"][3])/2) for b in blocks]
def score(s,dx,dy):
    n=0
    for cx,cy in cent:
        X,Y=cx*s+dx,cy*s+dy
        if any(o["x"]-4<=X<=o["x"]+o["w"]+4 and o["y"]-4<=Y<=o["y"]+o["h"]+4 for o in ocr): n+=1
    return n
best=(0,1,0,0)
for s in [1.30+0.005*i for i in range(9)]:
    for dx in range(-40,41,3):
        for dy in range(-40,41,3):
            v=score(s,dx,dy)
            if v>best[0]: best=(v,s,dx,dy)
_,s,dx,dy=best
for b in blocks:
    x0,y0,x1,y1=b["bbox"]; X0,Y0,X1,Y1=x0*s+dx-6,y0*s+dy-4,x1*s+dx+6,y1*s+dy+4
    cand=[o for o in ocr if X0<=o["x"]+o["w"]/2<=X1 and Y0<=o["y"]+o["h"]/2<=Y1]
    cand.sort(key=lambda o:(round(o["y"]/6),o["x"]))
    b["pl_ocr"]=" ".join(o["t"] for o in cand)
json.dump(dict(plate=plate,page=idx[str(plate)],pl_page=plpage,fit=dict(score=best[0],n=len(blocks),s=s,dx=dx,dy=dy),
               images=[[round(v,1) for v in im_["bbox"]] for im_ in p.get_image_info()],blocks=blocks),open(out,"w"),ensure_ascii=False,indent=1)
print(f"tablica {plate}: bloków {len(blocks)}, dopasowanie {best[0]}/{len(blocks)} (s={s:.3f}, dx={dx}, dy={dy})")
