"""Budowa węzła mapy wg KONTRAKTU SVG v1.1 z ilustracji Servier (ex/*.svg z ex2.py).
Selektory kształtów: idx=(..), fill='rgb(..', stroke='rgb(..', combine=(i,j,..) -> jedna ścieżka evenodd.
Kotwice: automatycznie w najgłębszym widocznym punkcie kształtu (raster + transformata odległości), chyba że podano a=(x,y)."""
import re, asyncio, json
import numpy as np
from scipy import ndimage
from playwright.async_api import async_playwright
P=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
def load(path):
    s=open(path).read(); return s, re.findall(r'<path ([^>]*)/>', s)
def strip(p):
    return re.sub(r'\s(fill|stroke|fill-opacity|stroke-opacity|stroke-linecap|stroke-linejoin|stroke-miterlimit|fill-rule|clip-rule|stroke-width|stroke-dasharray)="[^"]*"','',' '+p).strip()
def pick(paths, idx=(), fill=None, stroke=None):
    out=[]
    for i,p in enumerate(paths):
        f=re.search(r'(?:^| )fill="([^"]+)"',' '+p); st=re.search(r'stroke="([^"]+)"',p)
        if i in idx or (fill and f and f.group(1).startswith(fill)) or (stroke and st and st.group(1).startswith(stroke)): out.append((i,p))
    return out
def resolve(src, sel):
    """box=(x0,y0,x1,y1) [+ fill=/stroke=/all=True/minwh=] -> idx wg ex/<n>.bbox.json (środek ścieżki w ramce)"""
    if 'box' not in sel: return sel
    B=json.load(open(src.replace('.svg','.bbox.json'))); x0,y0,x1,y1=sel['box']; mw=sel.get('minwh',0)
    ids=[]
    for i,x,y,w,h,f in B:
        cx,cy=x+w/2,y+h/2
        if not(x0<=cx<=x1 and y0<=cy<=y1) or max(w,h)<mw or w>900: continue
        if sel.get('fill') and not f.startswith(sel['fill']): continue
        if sel.get('all') and (not f or f=='none'): continue
        if sel.get('notfill') and any(f.startswith(z) for z in sel['notfill']): continue
        ids.append(i)
    return dict(idx=tuple(ids),**({'widen':sel['widen']} if 'widen' in sel else {}))
def shapes_of(paths, sels):
    out=[]
    for sel in sels:
        if 'poly' in sel:
            out.append('<path class="ov-f" d="M'+' L'.join(f'{x} {y}' for x,y in sel['poly'])+' Z"/>'); continue
        if 'rect' in sel:
            x,y,w,h=sel['rect']; out.append(f'<path class="ov-f" d="M{x} {y}h{w}v{h}h{-w}Z"/>'); continue
        if 'combine' in sel:
            ds=[re.search(r' d="([^"]+)"',' '+paths[i]).group(1) for i in sel['combine']]
            tr=re.search(r'transform="[^"]*"',paths[sel['combine'][0]]); tr=' '+tr.group(0) if tr else ''
            out.append(f'<path class="ov-f" fill-rule="evenodd" d="{" ".join(ds)}"{tr}/>')
            continue
        widen=sel.get('widen',3.0)
        for i,p in pick(paths, **{k:v for k,v in sel.items() if k!='widen'}):
            is_stroke='stroke="' in p and re.search(r'(?:^| )fill="none"',' '+p)
            a=strip(p)
            if is_stroke:
                w=re.search(r'stroke-width="([^"]+)"',p); w=float(w.group(1)) if w else 1
                out.append(f'<path class="ov-s" stroke-width="{w*widen:.2f}" {a}/>')
            else: out.append(f'<path class="ov-f" {a}/>')
    return out
def base(s, pref):
    s=re.sub(r'<\?xml[^>]*>\s*','',s)
    inner=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    inner=re.sub(r'<defs>\s*<clipPath id="clip-0">.*?</clipPath>\s*</defs>\s*<g clip-path="url\(#clip-0\)">.*?</g>','',inner,count=1,flags=re.S)
    inner=re.sub(r'id="([^"]+)"',lambda m:f'id="{pref}-{m.group(1)}"',inner)
    inner=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{pref}-{m.group(1)})',inner)
    inner=re.sub(r'xlink:href="#([^"]+)"',lambda m:f'xlink:href="#{pref}-{m.group(1)}"',inner)
    return inner
def rnd(s): return re.sub(r'(\d+\.\d{2})\d+',r'\1',s)
async def anchors(svgtxt, vb, n, scale=4):
    """zwraca listę (x,y) najgłębszego widocznego punktu każdego hotspotu"""
    x0,y0,w,h=vb; W,H=int(w*scale),int(h*scale)
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':W,'height':H})
        masks=[]
        for i in range(n):
            css=f'body{{margin:0}}svg{{width:{W}px;height:{H}px;display:block}}#base,#labels,#pins,.ov-l{{display:none}}.hs{{visibility:hidden}}.hs:nth-child({i+1}) .ov-f,.hs:nth-child({i+1}) .ov-s{{visibility:visible;fill:#000;stroke:#000}}.ov-f{{stroke:none}}.ov-s{{fill:none}}'
            await pg.set_content(f'<style>{css}</style>{svgtxt}')
            buf=await pg.screenshot(type='png')
            from PIL import Image; import io
            a=np.array(Image.open(io.BytesIO(buf)).convert('L'))<128; masks.append(a)
        await b.close()
    out=[]
    for i,m in enumerate(masks):
        vis=m.copy()
        for j in range(i+1,n): vis&=~masks[j]
        if not vis.any(): vis=m
        dt=ndimage.distance_transform_edt(vis); yy,xx=np.unravel_index(np.argmax(dt),dt.shape)
        out.append((x0+xx/scale, y0+yy/scale, dt.max()/scale))
    return out
def hsg(hh,pref,sh,k):
    typ=f' data-typ="{hh["typ"]}"' if hh.get('typ') else ''
    ot=f' data-otworz="{hh["otworz"]}"' if hh.get('otworz') else ''
    return f'<g class="hs ov" id="{pref}-hs-{hh["id"]}" data-cel="{hh["cel"]}"{typ}{ot} data-nazwa="{hh["nazwa"]}" tabindex="0" role="button" aria-label="{hh["nazwa"]}">{sh}__LBL{k}__</g>'
def build(spec):
    s,paths=load(spec['src']); pref=spec['pref']; vb=[float(v) for v in spec['vb'].split()]
    head=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{spec["vb"]}" data-schemat="{spec["id"]}" data-poziom="{spec["poziom"]}" data-wersja="1.1" data-baza="servier" data-atrybucja="Servier Medical Art, CC BY 4.0">'
    defs=''; clip=('','')
    if spec.get('round'):
        x,y,w,h,r=spec['round']; cid=pref+'-rr'
        defs=f'<clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/></clipPath>'
        clip=(f'<g clip-path="url(#{cid})">','</g>')
    for hh in spec['hotspots']:
        if hh.get('maskout'):
            mid=f'{pref}-mk-{hh["id"]}'; ms=''.join(f'<path {strip(paths[i])}{chr(32)+re.search(r"fill-rule=.[a-z]+.",paths[i]).group(0) if "fill-rule" in paths[i] else ""} fill="#000"/>' for i in hh['maskout'])
            defs+=f'<mask id="{mid}" maskUnits="userSpaceOnUse" x="{vb[0]}" y="{vb[1]}" width="{vb[2]}" height="{vb[3]}"><rect x="{vb[0]}" y="{vb[1]}" width="{vb[2]}" height="{vb[3]}" fill="#fff"/>{ms}</mask>'
    hs=[]
    for hh in spec['hotspots']:
        sh=''.join(shapes_of(paths, [resolve(spec['src'],x) for x in hh['shapes']]))
        if hh.get('maskout'): sh=f'<g mask="url(#{pref}-mk-{hh["id"]})">{sh}</g>'
        typ=f' data-typ="{hh["typ"]}"' if hh.get('typ') else ''
        ot=f' data-otworz="{hh["otworz"]}"' if hh.get('otworz') else ''
        hs.append(hsg(hh,pref,clip[0]+sh+clip[1],len(hs)))
    bh=base(s,pref)
    if spec.get('opt'):
        import sys; sys.path.insert(0,'/home/claude/servier'); from compose import optim
        bh=optim(bh,spec['opt'],spec.get('minpx',0.6))
    basehtml=f'<g id="base" pointer-events="none">{clip[0]}{bh}{clip[1]}</g>'
    return finish(head,defs,basehtml,hs,spec,pref,vb)
def finish(head,defs,basehtml,hs,spec,pref,vb):
    draft=head+(f'<defs>{defs}</defs>' if defs else '')+basehtml+'<g id="hotspots">'+''.join(hs)+'</g><g id="labels"></g><g id="pins"></g></svg>'
    A=asyncio.run(anchors(draft, vb, len(spec['hotspots'])))
    lbls=[]; rep={}
    for k,hh in enumerate(spec['hotspots']):
        L=hh['lbl']; ax,ay=hh.get('a') or A[k][:2]; hh['_a']=(round(ax,1),round(ay,1)); w=L.get('w',140)
        x0=L['x']-(w if L['anchor']=='end' else w/2 if L['anchor']=='middle' else 0)
        rep[f'__LBL{k}__']=f'<rect class="ov-l" x="{P(x0-6)}" y="{P(L["y"]-17)}" width="{P(w+12)}" height="{39 if L.get("sub") else 24}" rx="6"/>'
        lx=L['x']+(6 if L['anchor']=='end' else -6 if L['anchor']=='start' else 0)
        ly=L['y']-4 if L['anchor']!='middle' else L['y']+(22 if L.get('sub') else 8)
        lbls.append(f'<path class="ldr" d="M{P(lx)} {P(ly)} L{P(ax)} {P(ay)}"/><circle class="anc" data-hs="{pref}-hs-{hh["id"]}" cx="{P(ax)}" cy="{P(ay)}" r="3.6"/>')
        lbls.append(f'<text x="{P(L["x"])}" y="{P(L["y"])}" text-anchor="{L["anchor"]}" class="t-lbl">{L["title"]}</text>')
        if L.get('sub'): lbls.append(f'<text x="{P(L["x"])}" y="{P(L["y"]+18)}" text-anchor="{L["anchor"]}" class="t-sub">{L["sub"]}</text>')
    out=draft.replace('<g id="labels"></g>','<g id="labels" pointer-events="none">'+''.join(lbls)+'</g>')
    for k,v in rep.items(): out=out.replace(k,v)
    return rnd(out)
