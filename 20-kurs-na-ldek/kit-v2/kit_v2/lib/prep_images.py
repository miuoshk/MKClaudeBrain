"""Przygotowanie rycin do PPTX: kopia w assets/.cache/ z zaokrąglonym kanałem alfa i obwódką.
pptxgenjs nie maskuje obrazów, więc rogi i obwódkę wypalamy w pliku PNG.
Użycie: python3 prep_images.py zadania.json
zadania.json: [{ "src", "dst", "w" (szerokość docelowa w px), "radius" (px), "border" (hex albo null), "bw" (px) }]
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageOps

SS = 4  # nadpróbkowanie maski (wygładzanie krawędzi)

def rounded_mask(w, h, r, inset=0.0):
    W, H = w * SS, h * SS
    m = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(m)
    i = inset * SS
    rr = max(0.0, (r - inset)) * SS
    d.rounded_rectangle([i, i, W - 1 - i, H - 1 - i], radius=rr, fill=255)
    return m.resize((w, h), Image.LANCZOS)

def prep(job):
    dst = job['dst']
    if os.path.exists(dst):
        return False
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im = Image.open(job['src'])
    im = ImageOps.exif_transpose(im)
    im = im.convert('RGBA')
    w = int(job['w'])
    if w < im.width:
        h = max(1, round(im.height * w / im.width))
        im = im.resize((w, h), Image.LANCZOS)
    w, h = im.size
    r = float(job.get('radius') or 0)
    r = min(r, w / 2, h / 2)
    outer = rounded_mask(w, h, r)
    # przezroczyste piksele źródła (np. PNG z alfą) kładziemy na bieli
    base = Image.new('RGBA', (w, h), (255, 255, 255, 255))
    base.alpha_composite(im)
    if job.get('border'):
        bw = max(1.0, float(job.get('bw') or 1))
        inner = rounded_mask(w, h, r, bw)
        c = job['border']
        col = Image.new('RGBA', (w, h), (int(c[0:2], 16), int(c[2:4], 16), int(c[4:6], 16), 255))
        base = Image.composite(base, col, inner)
    base.putalpha(outer)
    base.save(dst, optimize=True)
    return True

if __name__ == '__main__':
    jobs = json.load(open(sys.argv[1], encoding='utf8'))
    made = 0
    for j in jobs:
        try:
            made += 1 if prep(j) else 0
        except Exception as e:  # noqa
            print(f'BLAD {j.get("src")}: {e}')
            sys.exit(1)
    print(f'obrazy: {len(jobs)} użytych, {made} nowych kopii w .cache')
