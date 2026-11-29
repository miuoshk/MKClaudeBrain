"""python3 bbox.py name -> ex/name.bbox.json: [idx,x,y,w,h,fill] w układzie viewBox kawałka"""
import re,sys,json,asyncio
from playwright.async_api import async_playwright
n=sys.argv[1]; s=open(f'ex/{n}.svg').read()
k=[0]
def tag(m):
    i=k[0];k[0]+=1; return m.group(0).replace('<path ',f'<path data-i="{i}" ',1)
s=re.sub(r'<path [^>]*/>',tag,s)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.set_content(s)
        r=await pg.evaluate("""()=>{const sv=document.querySelector('svg');const inv=sv.getScreenCTM().inverse();
          return [...document.querySelectorAll('path[data-i]')].map(p=>{const r=p.getBoundingClientRect();
          const a=new DOMPoint(r.left,r.top).matrixTransform(inv),c=new DOMPoint(r.right,r.bottom).matrixTransform(inv);
          return [+p.dataset.i,+a.x.toFixed(1),+a.y.toFixed(1),+(c.x-a.x).toFixed(1),+(c.y-a.y).toFixed(1),p.getAttribute('fill')||'']})}""")
        await b.close()
    json.dump(r,open(f'ex/{n}.bbox.json','w'))
    print(n,len(r))
asyncio.run(main())
