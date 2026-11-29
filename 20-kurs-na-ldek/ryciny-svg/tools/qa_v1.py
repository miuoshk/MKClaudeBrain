"""QA rycin: render (jasny + ziemny) do PNG + automatyczna kontrola geometrii.
Użycie: python3 qa.py plik1.svg [plik2.svg ...]  -> plikN.png (jasny), plikN.ziemny.png, raport na stdout.
Kontrole (prawdziwe bboxy z Chromium):
  - tekst wychodzi poza viewBox
  - tekst nachodzi na inny tekst
  - tekst przecina krawędź pudełka/pigułki (częściowo w środku, częściowo poza)
  - pudełka (nie strefy) nachodzą na siebie
Wynik 'OK' = brak problemów geometrycznych. Wzrokowa kontrola PNG nadal obowiązkowa (strzałki, sens).
"""
import sys, asyncio, os, json
from playwright.async_api import async_playwright

ZIEMNY = ('--d-box:#2E261F;--d-line:#CDBB98;--d-enz:#2C3A33;--d-enz-line:#8DB3A0;--d-prod:#3A3122;--d-prod-line:#E3C77A;'
          '--d-drug:#43291F;--d-drug-line:#E09A72;--d-zone:#2A231C;--d-ink:#EAE0CC;--d-ink-2:#BFB29A;')

JS = r"""() => {
const svg = document.querySelector('svg'); const out = [];
const vb = svg.viewBox.baseVal; const ctm = svg.getScreenCTM(); const k = ctm.a;
const R = el => { const b = el.getBoundingClientRect(); return {x:(b.left-ctm.e)/k, y:(b.top-ctm.f)/k, w:b.width/k, h:b.height/k}; };
const texts = [...svg.querySelectorAll('text')].map(t => ({el:t, s:t.textContent, b:R(t)}));
const rects = [...svg.querySelectorAll('rect')].filter(r => !r.classList.contains('zone') && !r.classList.contains('zl'))
   .map(r => ({x:+r.getAttribute('x'), y:+r.getAttribute('y'), w:+r.getAttribute('width'), h:+r.getAttribute('height'), c:r.getAttribute('class')}));
const inter = (a,b) => Math.max(0, Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x)) * Math.max(0, Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y));
const shrink = (b, dx, dy) => ({x:b.x+dx, y:b.y+dy, w:b.w-2*dx, h:b.h-2*dy});
for (const t of texts) {
  const b = shrink(t.b, 0.5, 2.5);
  if (b.x < vb.x-0.5 || b.y < vb.y-0.5 || b.x+b.w > vb.x+vb.width+0.5 || b.y+b.h > vb.y+vb.height+0.5)
    out.push(`POZA KADREM: "${t.s}"`);
  for (const r of rects) {
    const a = inter(b, r), full = b.w*b.h;
    if (a > 1 && a < full - 1) out.push(`TEKST PRZECINA KRAWĘDŹ ${r.c} (${r.x},${r.y},${r.w}x${r.h}): "${t.s}"`);
  }
}
for (let i=0;i<texts.length;i++) for (let j=i+1;j<texts.length;j++) {
  const a = inter(shrink(texts[i].b,0.5,2.5), shrink(texts[j].b,0.5,2.5));
  if (a > 2) out.push(`NAKŁADANIE TEKSTÓW: "${texts[i].s}" × "${texts[j].s}"`);
}
const strokes = [...svg.querySelectorAll('line, path')].filter(e => /\b(ln|lb|ld|lbd)\b/.test(e.getAttribute('class')||''));
for (const e of strokes) {
  const L = e.getTotalLength(); const hit = new Set();
  for (let s=0; s<=L; s+=2) { const p = e.getPointAtLength(s);
    for (const t of texts) { const b = shrink(t.b, 1, 3);
      if (p.x>b.x && p.x<b.x+b.w && p.y>b.y && p.y<b.y+b.h) hit.add(t.s); } }
  for (const s of hit) out.push(`LINIA PRZECINA TEKST: "${s}"`);
  const hitR = new Set();
  for (let s=0; s<=L; s+=2) { const p = e.getPointAtLength(s);
    for (const r of rects) { const q = shrink(r, 4, 4);
      if (p.x>q.x && p.x<q.x+q.w && p.y>q.y && p.y<q.y+q.h) hitR.add(`${r.c}(${r.x},${r.y})`); } }
  for (const s of hitR) out.push(`LINIA WCHODZI W PUDEŁKO ${s}`);
}
for (let i=0;i<rects.length;i++) for (let j=i+1;j<rects.length;j++) {
  const A=rects[i], B=rects[j]; const a = inter(A,B);
  const contained = (P,Q) => P.x>=Q.x && P.y>=Q.y && P.x+P.w<=Q.x+Q.w && P.y+P.h<=Q.y+Q.h;
  if (a > 2 && !contained(A,B) && !contained(B,A)) out.push(`NAKŁADANIE PUDEŁEK: ${A.c}(${A.x},${A.y}) × ${B.c}(${B.x},${B.y})`);
}
return out;
}"""


async def main(files):
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        pg = await b.new_page(viewport={'width': 900, 'height': 700}, device_scale_factor=1.6)
        allok = True
        for f in files:
            f = os.path.abspath(f)
            svg = open(f, encoding='utf-8').read()
            for theme, bg, style in [('jasny', '#F4F1EA', ''), ('ziemny', '#241E18', ZIEMNY)]:
                html = (f'<html><body style="margin:0;padding:10px;background:{bg};width:880px">'
                        f'<div style="{style}">{svg}</div></body></html>')
                await pg.set_content(html)
                await pg.wait_for_timeout(150)
                out = f[:-4] + ('.png' if theme == 'jasny' else '.ziemny.png')
                await pg.locator('svg').first.screenshot(path=out)
                if theme == 'jasny':
                    probs = await pg.evaluate(JS)
                    print(('OK  ' if not probs else 'BŁĘDY ') + os.path.basename(f))
                    for x in probs:
                        print('   - ' + x)
                    allok &= not probs
        await b.close()
        sys.exit(0 if allok else 1)

asyncio.run(main(sys.argv[1:]))
