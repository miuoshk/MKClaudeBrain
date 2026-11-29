import numpy as np, glob, os, random, sys, math
from PIL import Image, ImageDraw
from scipy import ndimage as nd
seed=int(sys.argv[1]) if len(sys.argv)>1 else 7
random.seed(seed); np.random.seed(seed)
W=H=4000
M=320
K=4   # mnożnik liczby elementów względem kafla 2000
SC=0.85  # skala elementów
TOOLS=('chir-','perio-','zach-narz','prot-artyk')
cats={'bot':[],'dent':[],'tool':[]}
for f in sorted(glob.glob('el/*.png')):
    n=os.path.basename(f); m=Image.open(f)
    k='bot' if (n[0].isdigit() or n.startswith('tom')) else ('tool' if n.startswith(TOOLS) else 'dent')
    a=np.array(m)/255.
    isbot=(n[0].isdigit() or n.startswith('tom'))
    if isbot and not n.endswith('__0.png'): continue          # bez wyciętych detali kwiatów (wyglądały jak owady)
    if any(b in n for b in ('pinus_sylvestris__0','carica','kleszcze__0','kleszcze__1','dzwignie','strzykawka','stoma-zeby-szereg','pedo-zeby-mleczne')): continue
    if 'erythroxylon' in n: cats['bot'].append((n,m))        # krasnodrzew x2
    cats[k].append((n,m))
ink=np.zeros((H,W),np.float32); sil=np.zeros((H,W),np.float32); occ=np.zeros((H,W),bool)
def wrap_op(dst,src,x,y,op):
    h,w=src.shape
    for dx in (0,-W,W):
        for dy in (0,-H,H):
            X,Y=x+dx,y+dy; x0,y0=max(X,0),max(Y,0); x1,y1=min(X+w,W),min(Y+h,H)
            if x1>x0 and y1>y0: dst[y0:y1,x0:x1]=op(dst[y0:y1,x0:x1],src[y0-Y:y1-Y,x0-X:x1-X])
def wrap_get(A,x,y,h,w):
    return A[(np.arange(y,y+h)%H)[:,None],(np.arange(x,x+w)%W)[None,:]]
def place(m,target,maxov,tries=60):
    for _ in range(tries):
        s=target/max(m.size)
        mm=m.resize((max(2,int(m.size[0]*s)),max(2,int(m.size[1]*s))),Image.LANCZOS)
        if random.random()<0.5: mm=mm.transpose(Image.FLIP_LEFT_RIGHT)
        mm=mm.rotate(random.uniform(0,360),expand=True,resample=Image.BICUBIC)
        a=np.array(mm).astype(np.float32)/255
        it=max(2,int(target/60))
        so=nd.binary_fill_holes(nd.binary_closing(np.pad(a>0.25,it),iterations=it))[it:-it,it:-it]
        so=nd.binary_dilation(so,iterations=2)
        h,w=a.shape; x,y=random.randrange(W),random.randrange(H)
        if (wrap_get(occ,x,y,h,w)&so).sum()/max(so.sum(),1)>maxov: continue
        wrap_op(ink,a,x,y,np.maximum); wrap_op(sil,so.astype(np.float32),x,y,np.maximum)
        wrap_op(occ,nd.binary_dilation(so,iterations=max(3,int(target/45))),x,y,np.logical_or)
        return True
    return False
def pick():
    r=random.random()
    k='bot' if r<0.5 else ('dent' if r<0.97 else 'tool')
    if k=='dent' and random.random()<0.55: return k,random.choice([e for e in cats['dent'] if 'zab-pojedynczy' in e[0]])
    return k,random.choice(cats[k])

S=2
vine=Image.new('L',((W+2*M)*S,(H+2*M)*S),0); dr=ImageDraw.Draw(vine)
def _draw(pts,fn):
    sx=math.floor(pts[0][0]/W)*W; sy=math.floor(pts[0][1]/H)*H
    c=[((x-sx+M)*S,(y-sy+M)*S) for x,y in pts]
    for ox in (-W*S,0,W*S):
        for oy in (-H*S,0,H*S): fn([(x+ox,y+oy) for x,y in c])
def seg(p,q,wd):
    w=max(1,int(round(wd*S))); r=wd*S/2
    def f(c):
        dr.line(c,fill=255,width=w); x,y=c[1]; dr.ellipse([x-r,y-r,x+r,y+r],fill=255)
    _draw([tuple(p),tuple(q)],f)
def blob(pts): _draw(pts,lambda c: dr.polygon(c,fill=255))
def dot(p,r): _draw([tuple(p)],lambda c: dr.ellipse([c[0][0]-r*S,c[0][1]-r*S,c[0][0]+r*S,c[0][1]+r*S],fill=255))
def leaf(p,ang,L,wd,vein=True):
    pet=L*0.18; b=(p[0]+math.cos(ang)*pet,p[1]+math.sin(ang)*pet); seg(np.array(p),np.array(b),max(1.6,wd*0.22))
    up=[];dn=[]; bend=random.uniform(-0.25,0.25)
    for t in np.linspace(0,1,22):
        ww=(math.sin(math.pi*t**0.8))*wd; a2=ang+bend*t
        bx=b[0]+math.cos(a2)*L*t; by=b[1]+math.sin(a2)*L*t
        up.append((bx-math.sin(a2)*ww,by+math.cos(a2)*ww)); dn.append((bx+math.sin(a2)*ww,by-math.cos(a2)*ww))
    blob(up+dn[::-1])
    if vein and wd>4:
        mid=[(b[0]+math.cos(ang+bend*t)*L*t,b[1]+math.sin(ang+bend*t)*L*t) for t in np.linspace(0.08,0.8,8)]
        _draw(mid,lambda c: dr.line(c,fill=0,width=max(1,int(wd*0.28*S))))
def spiral(p,ang,sgn,r,wd,step=3):
    p=np.array(p,float)
    for j in range(400):
        ang+=sgn*(step/r); r*=0.975
        q=p+step*np.array([math.cos(ang),math.sin(ang)]); seg(p,q,max(1.8,wd)); p=q; wd*=0.993
        if r<5: break
    dot(p,wd*0.9+1.5)
def stem(p,ang,L,wd0,wd1,curl_every,curl_r,leafy=True,step=4):
    p=np.array(p,float); curv=random.uniform(-0.01,0.01); n=int(L/step); nxt=random.uniform(*curl_every); side=random.choice([-1,1]); acc=0
    for i in range(n):
        t=i/n; curv+=random.uniform(-0.0035,0.0035); curv=max(-0.022,min(0.022,curv)); ang+=curv
        q=p+step*np.array([math.cos(ang),math.sin(ang)]); wd=wd0+(wd1-wd0)*t; seg(p,q,wd); p=q; acc+=step
        if acc>nxt and t<0.9:
            acc=0; nxt=random.uniform(*curl_every); side*=-1
            r=random.random()
            if r<0.55 and curl_r[1]>0:
                a2=ang+side*random.uniform(0.5,0.9); b=p.copy(); w2=wd*0.6
                for k in range(int(random.uniform(8,22))):
                    a2+=side*0.02; q2=b+step*np.array([math.cos(a2),math.sin(a2)]); seg(b,q2,w2); b=q2
                spiral(b,a2,side,random.uniform(*curl_r),w2*0.9)
            elif leafy:
                leaf(p,ang+side*random.uniform(0.5,1.0),random.uniform(22,40)*wd0/7,random.uniform(6,10)*wd0/7)
    spiral(p,ang,1 if curv>=0 else -1,random.uniform(curl_r[0]*1.2,curl_r[1]*1.5+1),wd1)
    return p
def ivy(p,ang,L,wd0,wd1,step=4):
    p=np.array(p,float); curv=random.uniform(-0.01,0.01); n=int(L/step); side=random.choice([-1,1]); acc=0; gap=random.uniform(34,50)
    for i in range(n):
        t=i/n; curv+=random.uniform(-0.003,0.003); curv=max(-0.018,min(0.018,curv)); ang+=curv
        q=p+step*np.array([math.cos(ang),math.sin(ang)]); wd=wd0+(wd1-wd0)*t; seg(p,q,wd); p=q; acc+=step
        if acc>gap:
            acc=0; side*=-1; sz=1-0.5*t
            if random.random()<0.12:
                a2=ang+side*0.7; b=p.copy()
                for k in range(10): a2+=side*0.03; q2=b+step*np.array([math.cos(a2),math.sin(a2)]); seg(b,q2,wd*0.5); b=q2
                spiral(b,a2,side,random.uniform(14,24),wd*0.45)
            else:
                leaf(p,ang+side*random.uniform(0.55,1.05),random.uniform(48,70)*sz,random.uniform(14,20)*sz)
    leaf(p,ang,random.uniform(26,36),random.uniform(8,11))
    return p
def fold(img):
    A=np.array(img.resize((W+2*M,H+2*M),Image.LANCZOS)).astype(np.float32)/255
    return A[M:M+H,M:M+W]
for i in range(9*K):
    ivy((random.uniform(0,W),random.uniform(0,H)),random.uniform(0,6.28),random.uniform(800,1300),random.uniform(9,11),4.5)
for i in range(7*K):
    stem((random.uniform(0,W),random.uniform(0,H)),random.uniform(0,6.28),random.uniform(700,1200),random.uniform(12,15),5.5,(70,130),(24,46))
v_main=fold(vine)
ink=np.maximum(ink,v_main); sil=np.maximum(sil,v_main)
occ|=nd.binary_dilation(v_main>0.3,iterations=4)
print('main vines occ',occ.mean())

# 1) duże
for i in range(30*K):
    k,(n,m)=pick(); t={'bot':(420,600),'dent':(280,420),'tool':(300,420)}[k]
    if any(s in n for s in ('luk','czaszka','mozg','artyk')): t=(260,340)
    place(m,SC*random.uniform(*t),0.10)
# 2) średnie
for i in range(90*K):
    k,(n,m)=pick(); t={'bot':(220,360),'dent':(150,260),'tool':(170,280)}[k]
    place(m,SC*random.uniform(*t),0.10)
print('after mid occ',occ.mean())
# 3) małe pnącza w lukach
vine=Image.new('L',((W+2*M)*S,(H+2*M)*S),0); dr=ImageDraw.Draw(vine)
dist=nd.distance_transform_edt(np.pad(~occ,M,mode='wrap'))[M:M+H,M:M+W]
cand=np.argwhere(dist>34); np.random.shuffle(cand); nv=0; blocked=np.zeros((H,W),bool)
for (y,x) in cand:
    if blocked[y,x] or nv>110*K: continue
    d=dist[y,x]; 
    if random.random()<0.5: ivy((x,y),random.uniform(0,6.28),min(d*3.4,300),6,3)
    else: stem((x,y),random.uniform(0,6.28),min(d*3.2,260),6.5,3.0,(45,80),(12,22))
    blocked[max(0,y-int(d*1.6)):y+int(d*1.6),max(0,x-int(d*1.6)):x+int(d*1.6)]=True; nv+=1
v=fold(vine); print('small vines',nv)
ink=np.maximum(ink,v); sil=np.maximum(sil,v)
occ|=nd.binary_dilation(v>0.2,iterations=8)
# 4) drobne wypełniacze
for i in range(220*K):
    k,(n,m)=pick()
    if k=='tool': continue
    place(m,SC*random.uniform(70,130),0.04,tries=25)
# 5) kropki i kółka w resztkach
fr=nd.distance_transform_edt(np.pad(~occ,M,mode='wrap'))[M:M+H,M:M+W]
dots=Image.new('L',(W+2*M,H+2*M),0); dd=ImageDraw.Draw(dots)
pts=np.argwhere(fr>14); np.random.shuffle(pts); used=np.zeros((H,W),bool)
for y,x in pts[:4000*K]:
    if used[y,x]: continue
    r=random.choice([3,4,5,7])
    for ox in (-W,0,W):
        for oy in (-H,0,H):
            X,Y=x+M+ox,y+M+oy
            if r==7: dd.ellipse([X-r,Y-r,X+r,Y+r],outline=255,width=2); dd.ellipse([X-2,Y-2,X+2,Y+2],fill=255)
            else: dd.ellipse([X-r,Y-r,X+r,Y+r],fill=255)
    used[max(0,y-22):y+22,max(0,x-22):x+22]=True
d=np.array(dots).astype(np.float32)[M:M+H,M:M+W]/255
ink=np.maximum(ink,d); sil=np.maximum(sil,d)
np.save('ink.npy',ink); np.save('sil.npy',sil); print('done', (sil>0.3).mean())
