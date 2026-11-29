import re,sys,collections
s=open(sys.argv[1]).read()
paths=re.findall(r'<path ([^>]*)/>',s)
C=collections.OrderedDict()
for i,p in enumerate(paths):
    f=re.search(r' fill="([^"]+)"',' '+p); st=re.search(r'stroke="([^"]+)"',p)
    d=re.search(r' d="([^"]+)"',' '+p).group(1)
    nums=list(map(float,re.findall(r'-?\d+\.?\d*',d)))
    xs=nums[0::2]; ys=nums[1::2]
    key=(f.group(1) if f else 'none')+(' S' if st else '')
    bb=(min(xs),min(ys),max(xs),max(ys))
    C.setdefault(key,[]).append((i,bb))
for k,v in C.items():
    x0=min(b[0] for _,b in v);y0=min(b[1] for _,b in v);x1=max(b[2] for _,b in v);y1=max(b[3] for _,b in v)
    print(f'{len(v):4d} {k[:60]:60s} bbox {x0:.0f},{y0:.0f}-{x1:.0f},{y1:.0f} idx {v[0][0]}..{v[-1][0]}')
