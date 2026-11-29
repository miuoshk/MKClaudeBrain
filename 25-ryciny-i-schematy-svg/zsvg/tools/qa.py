"""QA rycin: render (jasny + ciemny) do PNG + automatyczna kontrola geometrii.
Użycie: python3 qa.py plik1.svg [plik2.svg ...]  -> plikN.png (jasny, biała plansza), plikN.ciemny.png, raport na stdout.
v2 (marka 1.0): font Hanken Grotesk z tools/fonts; drugi pomiar z Arialem daje ostrzeżenia '~ UWAGA'.
Kontrole (prawdziwe bboxy z Chromium):
  - tekst wychodzi poza viewBox
  - tekst nachodzi na inny tekst
  - tekst przecina krawędź pudełka/pigułki (częściowo w środku, częściowo poza)
  - pudełka (nie strefy) nachodzą na siebie
Wynik 'OK' = brak problemów geometrycznych. Wzrokowa kontrola PNG nadal obowiązkowa (strzałki, sens).
"""
import sys, asyncio, os, json, base64
from playwright.async_api import async_playwright

# motyw ciemny marki 1.0 (tokeny Kurs na LDEK: butelka, krem, porost)
CIEMNY = ('--d-box:#204A37;--d-box-line:#456A4D;--d-post:#EFE4C6;--d-post-ink:#173A2A;--d-line:#EFE4C6;--d-enz:#2A5231;--d-enz-line:#AFC2B3;--d-prod:#3A3A26;--d-prod-line:#C9B37F;'
          '--d-drug:#552B24;--d-drug-line:#F0A08C;--d-zone:#19392A;--d-ink:#EFE4C6;--d-ink-2:#D6D9BF;')

# Hanken Grotesk (OFL) wczytany lokalnie z tools/fonts, żeby render i pomiar były jak w aplikacji
_F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fonts')
_UR = {'hanken-grotesk-latin-wght-normal.woff2': 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
       'hanken-grotesk-latin-ext-wght-normal.woff2': 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'}
FONTFACE = ''.join("@font-face{font-family:'Hanken Grotesk';font-weight:100 900;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"
                   % (base64.b64encode(open(os.path.join(_F, n), 'rb').read()).decode(), r) for n, r in _UR.items())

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
            # jasny = biała plansza ryciny (token paper), ciemny = karta ciemnego motywu (surface-card #204A37), jak plansza w aplikacji
            for theme, bg, style in [('jasny', '#FFFFFF', ''), ('ciemny', '#204A37', CIEMNY)]:
                html = (f'<html><head><style>{FONTFACE}</style></head><body style="margin:0;padding:10px;background:{bg};width:880px">'
                        f'<div style="{style}">{svg}</div></body></html>')
                await pg.set_content(html)
                await pg.evaluate('document.fonts.ready')
                await pg.wait_for_timeout(150)
                out = f[:-4] + ('.png' if theme == 'jasny' else '.ciemny.png')
                await pg.locator('svg').first.screenshot(path=out)
                if theme == 'jasny':
                    probs = await pg.evaluate(JS)
                    # drugi pomiar: przeglądarka bez fontu marki (Arial/Helvetica) -> tylko ostrzeżenia
                    await pg.add_style_tag(content='svg text{font-family:Arial,Helvetica,sans-serif!important}')
                    warn = [w for w in await pg.evaluate(JS) if w not in probs]
                    print(('OK  ' if not probs else 'BŁĘDY ') + os.path.basename(f))
                    for x in probs:
                        print('   - ' + x)
                    for x in warn:
                        print('   ~ UWAGA (Arial zamiast Hanken): ' + x)
                    allok &= not probs
        await b.close()
        sys.exit(0 if allok else 1)

asyncio.run(main(sys.argv[1:]))
