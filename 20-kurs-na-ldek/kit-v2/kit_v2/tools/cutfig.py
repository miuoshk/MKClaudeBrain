#!/usr/bin/env python3
"""Wycinanie ryciny ze strony PDF.
  podgląd strony:  cutfig.py view plik.pdf STRONA_PDF out.jpg            (ok. 900 px szer., z siatką co 10%)
  wycięcie:        cutfig.py cut  plik.pdf STRONA_PDF x0 y0 x1 y1 out.jpg [--dpi 300] [--png]
x0,y0,x1,y1 to ułamki szerokości/wysokości strony (0–1) odczytane z podglądu z siatką.
Po wycięciu przycina białe marginesy. Wypisuje rozmiar wyniku w px."""
import sys, subprocess, tempfile, os
from PIL import Image, ImageDraw, ImageChops
def render(pdf, page, dpi):
    d = tempfile.mkdtemp()
    subprocess.run(['pdftoppm', '-r', str(dpi), '-f', str(page), '-l', str(page), '-png', pdf, d + '/p'], check=True)
    f = [x for x in os.listdir(d) if x.endswith('.png')][0]
    return Image.open(os.path.join(d, f)).convert('RGB')
def trim(im, tol=18):
    bg = Image.new('RGB', im.size, im.getpixel((2, 2)))
    diff = ImageChops.difference(im, bg).convert('L').point(lambda v: 255 if v > tol else 0)
    bb = diff.getbbox()
    return im.crop(bb) if bb else im
cmd = sys.argv[1]
if cmd == 'view':
    pdf, page, out = sys.argv[2], int(sys.argv[3]), sys.argv[4]
    im = render(pdf, page, 80); im.thumbnail((900, 1400))
    d = ImageDraw.Draw(im); W, H = im.size
    for i in range(1, 10):
        d.line([(W*i/10, 0), (W*i/10, H)], fill=(230, 60, 60), width=1); d.text((W*i/10 + 2, 2), f'{i/10:.1f}', fill=(200, 0, 0))
        d.line([(0, H*i/10), (W, H*i/10)], fill=(60, 60, 230), width=1); d.text((2, H*i/10 + 2), f'{i/10:.1f}', fill=(0, 0, 200))
    im.save(out, quality=80); print(out, im.size)
elif cmd == 'cut':
    pdf, page = sys.argv[2], int(sys.argv[3]); x0, y0, x1, y1 = map(float, sys.argv[4:8]); out = sys.argv[8]
    dpi = int(sys.argv[sys.argv.index('--dpi') + 1]) if '--dpi' in sys.argv else 300
    im = render(pdf, page, dpi); W, H = im.size
    im = trim(im.crop((int(x0*W), int(y0*H), int(x1*W), int(y1*H))))
    if out.lower().endswith('.png') or '--png' in sys.argv: im.save(out)
    else: im.save(out, quality=90)
    print(out, im.size)
