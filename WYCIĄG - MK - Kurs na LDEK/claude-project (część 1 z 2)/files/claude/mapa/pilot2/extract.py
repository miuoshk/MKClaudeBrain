"""Wycina ilustrację ze slajdu Servier (bez tła, tytułu, podpisów i logo) do SVG.
Użycie: python3 extract.py plik.pptx nr_slajdu nazwa"""
import sys, copy, subprocess, re, os
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE
src, idx, name = sys.argv[1], int(sys.argv[2]), sys.argv[3]
p = Presentation(src)
s = p.slides[idx-1]
keep = []
for sh in s.shapes:
    if sh.is_placeholder or sh.shape_type == MSO_SHAPE_TYPE.TEXT_BOX: continue
    if sh.has_text_frame and sh.text_frame.text.strip() and sh.shape_type != MSO_SHAPE_TYPE.GROUP: continue
    if sh.shape_type == MSO_SHAPE_TYPE.LINE: continue          # linie odnośników do podpisów
    if sh.shape_type != MSO_SHAPE_TYPE.GROUP and min(sh.width, sh.height) < 100000: continue  # strzałki, klamry
    if len(sys.argv) > 4 and sh.left > p.slide_width*float(sys.argv[4]): continue  # tylko lewa część slajdu
    if sh.shape_type == MSO_SHAPE_TYPE.PICTURE and sh.top > p.slide_height*0.85: continue  # logo
    keep.append(sh)
x0=min(sh.left for sh in keep); y0=min(sh.top for sh in keep)
x1=max(sh.left+sh.width for sh in keep); y1=max(sh.top+sh.height for sh in keep)
q = Presentation(); q.slide_width, q.slide_height = p.slide_width, p.slide_height
ns = q.slides.add_slide(q.slide_layouts[6])
tree = ns.shapes._spTree
for sh in keep:
    el = copy.deepcopy(sh._element)
    # obrazy w grupach: przenieś relacje
    for blip in el.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}blip'):
        rid = blip.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed')
        if rid:
            part = s.part.related_part(rid)
            nrid = ns.part.relate_to(part, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image')
            blip.set('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed', nrid)
    tree.append(el)
os.makedirs('ex', exist_ok=True)
q.save(f'ex/{name}.pptx')
subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir','ex',f'ex/{name}.pptx'],capture_output=True,timeout=200)
subprocess.run(['pdftocairo','-svg',f'ex/{name}.pdf',f'ex/{name}.raw.svg'],check=True)
svg = open(f'ex/{name}.raw.svg').read()
k = 72/914400  # EMU -> pt
pad = 6
vb = f'{x0*k-pad:.1f} {y0*k-pad:.1f} {(x1-x0)*k+2*pad:.1f} {(y1-y0)*k+2*pad:.1f}'
svg = re.sub(r'<svg([^>]*?)width="[^"]*" height="[^"]*" viewBox="[^"]*"', lambda m: f'<svg{m.group(1)}viewBox="{vb}"', svg, count=1)
open(f'ex/{name}.svg','w').write(svg)
print(name, 'shapes', len(keep), 'viewBox', vb, 'bytes', len(svg))
