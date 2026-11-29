import re,json,sys
sys.path.insert(0,'/home/claude/mapa/tools')
def piece(name):
    s=open(f'ex/{name}.svg').read()
    vb=[float(x) for x in re.search(r'viewBox="([^"]+)"',s).group(1).split()]
    inner=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    inner=re.sub(r'<defs>\s*<clipPath id="clip-0">.*?</clipPath>\s*</defs>\s*<g clip-path="url\(#clip-0\)">.*?</g>','',inner,count=1,flags=re.S)
    inner=re.sub(r'id="([^"]+)"',lambda m:f'id="{name}-{m.group(1)}"',inner)
    inner=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{name}-{m.group(1)})',inner)
    inner=re.sub(r'xlink:href="#([^"]+)"',lambda m:f'xlink:href="#{name}-{m.group(1)}"',inner)
    return vb,inner
def tf(vb,x,y,w,flip=False,rot=0):
    k=w/vb[2]; h=vb[3]*k
    t=f'translate({x:.2f} {y:.2f})'
    if rot: t+=f' rotate({rot} {w/2:.2f} {h/2:.2f})'
    if flip: t+=f' translate({w:.2f} 0) scale(-1 1)'
    t+=f' scale({k:.4f}) translate({-vb[0]:.2f} {-vb[1]:.2f})'
    return t,h

def optim(inner,k):
    dec=0 if k<0.4 else 1
    def num(m):
        v=float(m.group(0)); r=round(v,dec)
        return (f'{r:.{dec}f}'.rstrip('0').rstrip('.') if dec else str(int(r))) if r!=0 else '0'
    def dfix(m):
        d=m.group(1)
        nums=list(map(float,re.findall(r'-?\d+\.?\d*',d)))
        if len(nums)>=4:
            xs=nums[0::2]; ys=nums[1::2]
            if (max(xs)-min(xs))*k<0.7 and (max(ys)-min(ys))*k<0.7: return ' d="" data-drop="1"'
        d=re.sub(r'-?\d+\.\d+|-?\d+',num,d)
        d=re.sub(r'\s*([MLCZQHV])\s*',r'\1',d); d=re.sub(r'\s+',' ',d).strip()
        return f' d="{d}"'
    def sw(m):
        a=m.group(0)
        if 'fill="none"' in a:
            w=re.search(r'stroke-width="([\d.]+)"',a); t=re.search(r'matrix\(([-\d.]+)',a)
            ww=float(w.group(1)) if w else 1; tt=abs(float(t.group(1))) if t else 1
            if ww*tt*k<0.22: return ''
        return a
    inner=re.sub(r'<path [^>]*/>',sw,inner)
    inner=re.sub(r' d="([^"]+)"',dfix,inner)
    inner=re.sub(r'<path[^>]*data-drop="1"[^>]*/>','',inner)
    inner=re.sub(r' (fill|stroke)-opacity="1"','',inner)
    inner=re.sub(r' fill-rule="nonzero"','',inner)
    return inner
