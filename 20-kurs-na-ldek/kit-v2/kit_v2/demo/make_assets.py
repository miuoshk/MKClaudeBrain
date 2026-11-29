"""Plansze demonstracyjne do demo kit_v2 (neutralne obrazy zastępcze o realistycznych rozdzielczościach).
Użycie: python3 make_assets.py   → assets/*.jpg, *.png
"""
import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'assets')
os.makedirs(OUT, exist_ok=True)
FONT = os.path.join(HERE, '..', 'fonts', 'HankenGrotesk-SemiBold.ttf')

def board(name, w, h, kind='klin', label='', marks=None):
    pal = {
        'klin': ('#D9CFC0', '#C4B6A2', '#8B7B66', '#5F5346'),
        'rtg': ('#1E2428', '#39434A', '#8E9AA3', '#C9D2D8'),
        'ryc': ('#FBF9F3', '#E4DFD2', '#7A8B7F', '#3F5347'),
    }[kind]
    bg, mid, line, text = pal
    im = Image.new('RGB', (w, h), bg)
    d = ImageDraw.Draw(im)
    m = round(min(w, h) * 0.08)
    # kształty kontrolne: widać proporcje, kadr i zaokrąglenie rogów
    d.rounded_rectangle([m, m, w - m, h - m], radius=m, outline=mid, width=max(3, w // 400))
    r = round(min(w, h) * 0.30)
    d.ellipse([w / 2 - r, h / 2 - r, w / 2 + r, h / 2 + r], fill=mid)
    r2 = round(r * 0.55)
    d.ellipse([w / 2 - r2, h / 2 - r2, w / 2 + r2, h / 2 + r2], outline=line, width=max(3, w // 400))
    d.line([m, h / 2, w - m, h / 2], fill=line, width=max(2, w // 700))
    d.line([w / 2, m, w / 2, h - m], fill=line, width=max(2, w // 700))
    f = ImageFont.truetype(FONT, max(22, w // 34))
    t = f'{label}  ·  {w} × {h}'
    tw = d.textlength(t, font=f)
    d.rounded_rectangle([w / 2 - tw / 2 - 24, h - m - f.size * 2.4, w / 2 + tw / 2 + 24, h - m - f.size * 0.7], radius=12, fill=bg)
    d.text((w / 2 - tw / 2, h - m - f.size * 2.1), t, fill=text, font=f)
    for (x, y) in (marks or []):
        px, py, a = x * w, y * h, max(10, w // 90)
        d.line([px - a, py, px + a, py], fill=text, width=max(3, w // 400))
        d.line([px, py - a, px, py + a], fill=text, width=max(3, w // 400))
    path = os.path.join(OUT, name)
    if name.endswith('.jpg'):
        im.save(path, quality=88)
    else:
        im.save(path, optimize=True)

board('klin-1.jpg', 1800, 1350, 'klin', 'zdjęcie kliniczne')
board('klin-2.jpg', 1800, 1200, 'klin', 'zdjęcie kliniczne')
board('klin-3.jpg', 1600, 1200, 'klin', 'zdjęcie kliniczne')
board('klin-pion.jpg', 1200, 1500, 'klin', 'zdjęcie pionowe')
board('klin-szer.jpg', 2400, 1200, 'klin', 'zdjęcie szerokie')
board('rtg-1.png', 1500, 1150, 'rtg', 'RTG zębowe')
board('rtg-2.png', 1200, 1500, 'rtg', 'RTG zębowe')
board('rtg-pano.png', 2600, 1150, 'rtg', 'RTG pantomograficzne')
board('ryc-anat.png', 1500, 1500, 'ryc', 'rycina', marks=[(0.50, 0.20), (0.30, 0.32), (0.50, 0.50), (0.42, 0.72), (0.58, 0.90)])
board('ryc-przekroj.png', 1100, 1500, 'ryc', 'rycina')
for i in range(1, 7):
    board(f'atlas-{i}.jpg', 1100, 825, 'klin', f'obraz {i}')
for i in range(1, 5):
    board(f'krok-{i}.jpg', 1000, 750, 'ryc' if i % 2 else 'klin', f'krok {i}')
print('plansze demonstracyjne:', len(os.listdir(OUT)))
