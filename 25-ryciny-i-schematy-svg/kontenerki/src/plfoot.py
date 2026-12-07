import sys,json,subprocess,re
from PIL import Image
pages=open("pl_pages.txt").read().split("\n")
def plate_of(n):
    im=Image.open(pages[n-1]).convert("L"); W,H=im.size
    im.crop((0,int(H*0.93),W,H)).resize((W*3,int(H*0.07)*3)).save(f"k/b/log/_foot.png")
    o=json.loads(subprocess.run(["swift","k/ocr.swift","k/b/log/_foot.png"],capture_output=True,text=True).stdout or "[]")
    t=" ".join(x["t"] for x in o); m=re.search(r'Tablica\s*(\d+)',t)
    return (int(m.group(1)) if m else None), t
if __name__=="__main__":
    for n in map(int,sys.argv[1:]): print(n, plate_of(n))
