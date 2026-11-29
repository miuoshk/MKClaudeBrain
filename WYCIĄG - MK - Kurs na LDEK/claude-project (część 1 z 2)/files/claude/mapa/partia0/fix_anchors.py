"""Przenosi kotwice (circle.anc) leżące poza widocznym kształtem hotspotu do najgłębszego widocznego punktu."""
import re,sys,asyncio,io
import numpy as np
from scipy import ndimage
from PIL import Image
from playwright.async_api import async_playwright
P=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
async def masks(svg,vb,n,scale):
    x0,y0,w,h=vb;W,H=int(w*scale),int(h*scale);out=[]
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':W,'height':H})
        for i in range(n):
            css=f'body{{margin:0}}svg{{width:{W}px;height:{H}px;display:block}}#base,#labels,#pins,.ov-l{{display:none}}.hs{{visibility:hidden}}#hotspots>.hs:nth-of-type({i+1}) .ov-f,#hotspots>.hs:nth-of-type({i+1}) .ov-s{{visibility:visible;fill:#000;stroke:#000}}.ov-f{{stroke:none}}.ov-s{{fill:none}}#hotspots>.hs:nth-of-type({i+1}) :not(.ov-f):not(.ov-s):not(g){{display:none}}'
            await pg.set_content(f'<style>{css}</style>{svg}');buf=await pg.screenshot(type='png')
            out.append(np.array(Image.open(io.BytesIO(buf)).convert('L'))<128)
        await b.close()
    return out
def fix(path,scale=3,only_bad=True):
    s=open(path).read();vb=[float(v) for v in re.search(r'viewBox="([^"]+)"',s).group(1).split()]
    hs=re.findall(r'<g [^>]*class="hs[^"]*"[^>]*>',s)
    ids=[(re.search(r' id="([^"]+)"',g) or [None,None])[1] for g in hs]
    M=asyncio.run(masks(s,vb,len(hs),scale))
    lab=re.search(r'<g id="labels"[^>]*>(.*?)</g>',s,re.S)
    L=lab.group(1)
    ancs=list(re.finditer(r'<circle class="anc"[^>]*/>',L))
    use_ids=any('data-hs=' in a.group(0) for a in ancs)
    moved=[]
    newL=L
    for k,hid in enumerate(ids):
        vis=M[k].copy()
        for j in range(k+1,len(ids)): vis&=~M[j]
        if not vis.any(): vis=M[k]
        if use_ids: a=[x for x in ancs if f'data-hs="{hid}"' in x.group(0)]
        else: a=[ancs[k]] if k<len(ancs) else []
        if not a: continue
        a=a[0].group(0); cx=float(re.search(r'cx="([^"]+)"',a).group(1)); cy=float(re.search(r'cy="([^"]+)"',a).group(1))
        px=int((cx-vb[0])*scale); py=int((cy-vb[1])*scale)
        inside=0<=py<vis.shape[0] and 0<=px<vis.shape[1] and vis[max(0,py-1):py+2,max(0,px-1):px+2].all()
        if inside and only_bad: continue
        dt=ndimage.distance_transform_edt(vis);
        # najbliższy głęboki punkt: ważymy głębokość i odległość od starej kotwicy
        yy,xx=np.mgrid[0:dt.shape[0],0:dt.shape[1]]
        score=np.where(dt>=min(dt.max(),4*scale),-np.hypot(xx-px,yy-py),-1e9)
        iy,ix=np.unravel_index(np.argmax(score),score.shape)
        nx,ny=vb[0]+ix/scale,vb[1]+iy/scale
        na=re.sub(r'cx="[^"]+"',f'cx="{P(nx)}"',a);na=re.sub(r'cy="[^"]+"',f'cy="{P(ny)}"',na)
        # linia prowadząca kończy się w starym punkcie kotwicy
        newL=newL.replace(a,na,1)
        newL=re.sub(r'(<path class="ldr" d="M[^"]*?L)'+re.escape(P(cx))+r'\s+'+re.escape(P(cy))+'"',lambda m:m.group(1)+f'{P(nx)} {P(ny)}"',newL,count=1)
        newL=re.sub(r'(<path class="ldr" d="M[^"]*?L)'+re.escape(f'{cx:g}')+r'\s+'+re.escape(f'{cy:g}')+'"',lambda m:m.group(1)+f'{P(nx)} {P(ny)}"',newL,count=1)
        moved.append((hid,(cx,cy),(round(nx,1),round(ny,1))))
    s=s.replace(L,newL,1);open(path,'w').write(s);return moved
if __name__=='__main__':
    for f in sys.argv[1:]: print(f,fix(f))
