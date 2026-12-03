"""Render tablicy łacińskiego Nettera z polskimi etykietami w kontenerkach.
python3 lat_render.py <plate.json> <labels.json> <out.png>"""
import fitz,os,sys,json
from PIL import Image,ImageDraw,ImageFont
fitz.TOOLS.mupdf_display_errors(False)
S=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,S)
from lat_group import group
import kont
DPI=300; Z=DPI/72
FONT="/System/Library/Fonts/Avenir.ttc"; REG,BOLD=11,4
INK=(23,58,42); EDGE=(201,211,203); FILL=(255,255,255)
SCALE=0.86     # polski tekst nieco mniejszy niż łaciński (dłuższe nazwy)
def layout(lab,lines,art,page_w,scale,arr=None,compact=False,split=False):
    ls=[lines[i] for i in lab["ids"]]
    r=fitz.Rect(ls[0]["bbox"])
    for x in ls[1:]: r|=fitz.Rect(x["bbox"])
    size=ls[0]["size"]*scale; bold=ls[0]["bold"]
    wt=650 if bold else 500; f=kont.font(size*Z,wt)
    cx=(r.x0+r.x1)/2; cy=(r.y0+r.y1)/2
    side=None; led=False
    if arr is not None:                      # kierunek z linii wskaźnikowej: przy której krawędzi dochodzi ciemna linia
        import numpy as np
        def dark(x0,y0,x1,y1):
            a=arr[max(0,int(y0*Z)):max(0,int(y1*Z)),max(0,int(x0*Z)):max(0,int(x1*Z))]
            return int((a.max(axis=2)<120).sum()) if a.size else 0
        hit={"L":dark(r.x0-3.5,r.y0+1,r.x0-0.4,r.y1-1),"R":dark(r.x1+0.4,r.y0+1,r.x1+3.5,r.y1-1),
             "T":dark(r.x0+1,r.y0-3.5,r.x1-1,r.y0-0.4),"B":dark(r.x0+1,r.y1+0.4,r.x1-1,r.y1+3.5)}
        k=max(hit,key=hit.get)
        if hit[k]<6:                                 # linia kończy się dalej od tekstu: szerszy pas (tylko boki)
            hit2={"L":dark(r.x0-7,r.y0+1,r.x0-0.4,r.y1-1),"R":dark(r.x1+0.4,r.y0+1,r.x1+7,r.y1-1)}
            k2=max(hit2,key=hit2.get)
            if hit2[k2]>=8 and hit2[k2]>=3*max(1,min(hit2.values())): k,hit=k2,hit2
        if hit[k]>=6: side={"L":"r","R":"l","T":"b","B":"t"}[k]; led=True
    inx = art.x0+8 < cx < art.x1-8
    if side: pass
    elif inx and cy < art.y0: side="t"          # nad rysunkiem: rośnie w górę
    elif inx and cy > art.y1: side="b"        # pod rysunkiem: rośnie w dół
    elif inx: side="c"
    else: side = "l" if cx < (art.x0+art.x1)/2 else "r"
    pad_x,pad_y=size*0.58,size*0.2
    avail = (r.x1-6) if side=="l" else (page_w-6-r.x0) if side=="r" else (max(r.width*2.0,90) if side in "tb" else max(r.width*1.9,80))
    avail = avail*Z-2*pad_x*Z
    words=lab["pl"].split(); rows=[]; cur=""
    full=f.getlength(lab["pl"])
    if "|" in lab["pl"]: full=-1                     # jawne łamanie wiersza: „…|…”
    if split and len(words)>1: avail=min(avail,full/2*1.15)     # wymuś 2 wąskie linie (sąsiad w tym samym wierszu)
    if full<0: rows=[x.strip() for x in lab["pl"].split("|") if x.strip()]
    elif full<=avail: rows=[lab["pl"]]
    else:
        import math
        n=math.ceil(full/avail); avail=min(avail, full/n*1.12)   # równe linie
        for w in words:
            t=(cur+" "+w).strip()
            if cur and f.getlength(t)>avail: rows.append(cur); cur=w
            else: cur=t
        rows.append(cur)
    bw,bh,_=kont.box_size(rows,size*Z,wt,bold,compact); W=bw/Z; H=bh/Z
    dotx=None
    if side=="l": X1=r.x1; X0=X1-W
    elif side=="r": X0=r.x0; X1=X0+W
    else:
        X0=cx-W/2; X1=X0+W
        if arr is not None:                              # punkt styku linii z napisem: kropka tam; krótszy polski przesuwany, by go przykryć
            import numpy as np
            cols=[]
            for ya,yb in (((r.y1+0.4,r.y1+3.5),(r.y0-3.5,r.y0-0.4)) if side!="b" else ((r.y0-3.5,r.y0-0.4),(r.y1+0.4,r.y1+3.5))):
                st=arr[max(0,int(ya*Z)):int(yb*Z),max(0,int((r.x0-1)*Z)):int((r.x1+1)*Z)]
                if st.size:
                    c=np.nonzero((st.max(axis=2)<120).any(axis=0))[0]
                    if len(c)>=2: cols.append(r.x0-1+float(np.median(c))/Z)
            if cols:
                lx=cols[0]; dotx=lx
                if lx<X0+2: X0=lx-2; X1=X0+W
                elif lx>X1-2: X1=lx+2; X0=X1-W
    if side=="t": Y1=r.y1+pad_y; Y0=Y1-H
    elif side=="b": Y0=r.y0-pad_y; Y1=Y0+H
    else:
        if side in "lr" and arr is not None and len(ls)>1:     # wielowierszowa łacina: środek na wierszu, do którego dochodzi linia
            import numpy as np
            xa,xb=(r.x1+0.4,r.x1+4) if side=="l" else (r.x0-4,r.x0-0.4)
            st=arr[int(r.y0*Z):int(r.y1*Z),max(0,int(xa*Z)):int(xb*Z)]
            ys=np.nonzero((st.max(axis=2)<120).any(axis=1))[0] if st.size else []
            if len(ys)>=2: cy=r.y0+float(np.median(ys))/Z
        Y0=cy-H/2; Y1=Y0+H
    return dict(rect=fitz.Rect(X0,Y0,X1,Y1),rows=rows,side=side,px=size*Z,bold=bold,compact=compact,split=split,dotx=dotx,led=led or dotx is not None)
def render(pj,lj,out,region=None):
    d=json.load(open(pj)); labels=json.load(open(lj)); lines,_=group(d)
    L=fitz.open(os.path.expanduser("~/Downloads/Frank H. Netter - Atlas of Human Anatomy with Latin Terminology-Elsevier Inc. (2019).pdf"))
    p=L[d["page"]-1]; page_w=p.rect.width
    for l in lines: p.add_redact_annot(fitz.Rect(l["bbox"]))
    for b in p.get_text("dict")["blocks"]:          # nagłówek, „See also”, stopka (nie-Optima na marginesach)
        for l in b.get("lines",[]):
            for sp in l["spans"]:
                if sp["text"].strip() and not sp["font"].startswith("Optima") and (sp["bbox"][1]<66 or sp["bbox"][1]>752):
                    p.add_redact_annot(fitz.Rect(sp["bbox"]))
    p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE)
    pix=p.get_pixmap(dpi=DPI); im=Image.frombytes("RGB",(pix.width,pix.height),pix.samples); dr=ImageDraw.Draw(im)
    imgs=[fitz.Rect(b) for b in d["images"] if (b[2]-b[0])>60]
    art=imgs[0] if imgs else p.rect
    for b in imgs[1:]: art|=b
    for dw in p.get_drawings():                       # grafika wektorowa poza rastrem (np. górne rysunki tablicy 93)
        rr_=dw["rect"]
        if rr_.width<page_w*0.9 and rr_.y0>64 and rr_.y1<752 and not rr_.is_empty: art|=rr_
    art&=fitz.Rect(0,64,page_w,752)                  # bez nagłówka i stopki strony (obrazy bywają większe od strony)
    covered={i for x in labels for i in x["ids"]}
    missing=[l["id"] for l in lines if l["id"] not in covered]
    if region:
        R=fitz.Rect(region)
        def inside(i):
            b=fitz.Rect(lines[i]["bbox"]); return R.contains(fitz.Point((b.x0+b.x1)/2,(b.y0+b.y1)/2))
        labels=[x for x in labels if all(inside(i) for i in x["ids"])]
        missing=[i for i in missing if inside(i)]
        art=art&(R+(-4,-4,4,4))
    import numpy as np
    arr=np.array(im)
    placed=[]
    def lrect(x):
        r=fitz.Rect(lines[x["ids"][0]]["bbox"])
        for i in x["ids"][1:]: r|=fitz.Rect(lines[i]["bbox"])
        return r
    live=[x for x in labels if x["pl"].strip()]
    LR={id(x):lrect(x) for x in live}
    def dense(x):                                  # gęsta kolumna: sąsiednia etykieta bliżej niż ~11,5 pt w pionie i zachodząca w poziomie
        r=LR[id(x)]+(-2,-2.6,2,2.6)
        return any(y is not x and r.intersects(LR[id(y)]) for y in live)
    NORMAL=((SCALE,False),(SCALE*0.94,False),(SCALE,True),(SCALE*0.94,True),(SCALE*0.88,True),(SCALE*0.82,True),(SCALE*0.94,True,True),(SCALE*0.82,True,True),(SCALE*0.78,True))
    DENSE=((SCALE,True),(SCALE*0.94,True),(SCALE*0.88,True),(SCALE*0.82,True),(SCALE*0.88,True,True),(SCALE*0.78,True),(SCALE*0.78,True,True))
    def hits(rr,others): return [q for q in others if (rr+(-0.8,-0.6,0.8,0.6)).intersects(q["rect"])]
    def place(lab,others):
        for att in (DENSE if dense(lab) else NORMAL):
            scale,cp=att[0],att[1]; g=layout(lab,lines,art,page_w,scale,arr,cp,len(att)>2)
            mv=[(0,dy) for dy in (0,-1.5,1.5,-3,3,-4.5,4.5)]
            if g["side"] in "ctb": mv+=[(dx,dy) for dx in (-4,4,-8,8) for dy in (0,-1.5,1.5,-3,3)]
            elif g["side"]=="l": mv+=[(dx,dy) for dx in (-3,-6) for dy in (0,-1.5,1.5,-3,3)]   # od rysunku, linia wskaźnikowa się nie przerywa w rysunku
            elif g["side"]=="r": mv+=[(dx,dy) for dx in (3,6) for dy in (0,-1.5,1.5,-3,3)]
            for dx,dy in mv:
                rr=g["rect"]+(dx,dy,dx,dy)
                if not hits(rr,others):
                    g["rect0"]=g["rect"].x0; g["rect"]=rr; g["lab"]=lab; return g
        return None
    def fallback(lab):
        g=layout(lab,lines,art,page_w,SCALE*0.78,arr,True); g["collide"]=True; g["rect0"]=g["rect"].x0; g["lab"]=lab; return g
    for lab in sorted(labels,key=lambda x:min(lines[i]["bbox"][1] for i in x["ids"])):
        if not lab["pl"].strip(): continue          # pusty = tylko usunąć (np. odsyłacz do innej tablicy)
        best=place(lab,placed)
        if not best:                                 # naprawa: zdejmij kolidujących sąsiadów, ułóż tę etykietę pierwszą, potem ich
            fb=fallback(lab); nb=hits(fb["rect"],placed)
            rest=[q for q in placed if q not in nb]
            g=place(lab,rest)
            if g:
                ok=[g]; 
                for q in nb:
                    q2=place(q["lab"],rest+ok)
                    if not q2: ok=None; break
                    ok.append(q2)
                if ok: placed[:]=rest+ok[1:]; best=g
        if not best: best=fallback(lab)
        placed.append(best)
    box=fitz.Rect(art)
    for g in placed:
        rr=g["rect"]; box|=rr
    for g in placed:
        rr=g["rect"]
        anc={"l":"R","r":"L","t":"B","b":"T"}.get(g["side"]) if g.get("led") else None   # kropka tylko przy wykrytej linii
        im=kont.draw(im,(rr.x0*Z,rr.y0*Z,rr.x1*Z,rr.y1*Z),g["rows"],g["px"],align=g["side"] if g["side"] in "lr" else "c",anchor=anc,heading=g["bold"],compact=g.get("compact",False),anchor_at=g["dotx"]*Z if g.get("dotx") is not None else None)
    m=5; box&=p.rect
    crop=im.crop((max(0,round((box.x0-m)*Z)),max(0,round((box.y0-m)*Z)),min(im.width,round((box.x1+m)*Z)),min(im.height,round((box.y1+m)*Z))))
    crop.convert('RGB').save(out)
    return dict(crop_pt=[round(max(0,box.x0-m),1),round(max(0,box.y0-m),1),round(box.x1+m,1),round(box.y1+m,1)],missing=missing,size=crop.size, kolizje=sum(1 for g in placed if g.get("collide")),kolizje_gdzie=[(g["rows"],[round(v) for v in g["rect"]]) for g in placed if g.get("collide")], zawiniete=sum(1 for g in placed if len(g["rows"])>1))
if __name__=="__main__":
    print(render(*sys.argv[1:4],json.loads(sys.argv[4]) if len(sys.argv)>4 else None))
