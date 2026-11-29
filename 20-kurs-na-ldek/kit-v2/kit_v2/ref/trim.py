# Przycina ryciny: ramki i jasne marginesy. użycie: python3 tools/trim.py wejscie.png wyjscie.jpg
import sys
from PIL import Image
import numpy as np
def trim(path, out):
    im=Image.open(path).convert('RGB'); g=np.asarray(im).astype(int).mean(axis=2); H,W=g.shape
    def cut(n, get):
        c=0; seen=None
        for i in range(min(60,n//4)):
            v=get(i)
            if (v<200).mean()>0.45: seen=i
            elif (v>215).mean()>0.9 and seen is not None: c=seen+1
        return c
    t=cut(H,lambda i:g[i,:]); b=cut(H,lambda i:g[H-1-i,:]); l=cut(W,lambda i:g[:,i]); r=cut(W,lambda i:g[:,W-1-i])
    g2=g[t:H-b,l:W-r]
    rows=np.where((g2<225).mean(axis=1)>0.01)[0]; cols=np.where((g2<225).mean(axis=0)>0.01)[0]
    y0,y1,x0,x1=rows[0],rows[-1]+1,cols[0],cols[-1]+1; p=6
    im.crop((l+max(0,x0-p),t+max(0,y0-p),l+min(g2.shape[1],x1+p),t+min(g2.shape[0],y1+p))).save(out,quality=88)
trim(sys.argv[1], sys.argv[2])
