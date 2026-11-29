"""Arkusze do dokładnego przeglądu: 2 × 3 slajdy na arkusz (rev-N.jpg). Użycie: python3 review.py <katalog z s-NN.png>"""
import glob, os, sys
from PIL import Image, ImageDraw, ImageFont
d = sys.argv[1]
files = sorted(glob.glob(os.path.join(d, 's-*.png')))
for f in glob.glob(os.path.join(d, 'rev-*.jpg')): os.remove(f)
COLS, ROWS, TW, PAD, LAB = 2, 3, 990, 10, 30
font = ImageFont.truetype(os.path.join(os.path.dirname(__file__), '..', 'fonts', 'HankenGrotesk-ExtraBold.ttf'), 22)
per = COLS * ROWS
for si in range(0, len(files), per):
    chunk = files[si:si + per]; th = round(TW * 9 / 16)
    sheet = Image.new('RGB', (PAD + COLS * (TW + PAD), PAD + ROWS * (th + LAB + PAD)), '#FFFFFF')
    dr = ImageDraw.Draw(sheet)
    for i, f in enumerate(chunk):
        im = Image.open(f).convert('RGB').resize((TW, th), Image.LANCZOS)
        x = PAD + (i % COLS) * (TW + PAD); y = PAD + (i // COLS) * (th + LAB + PAD)
        dr.text((x, y), f'{si + i + 1}', fill='#173A2A', font=font); sheet.paste(im, (x, y + LAB))
        dr.rectangle([x, y + LAB, x + TW - 1, y + LAB + th - 1], outline='#CFDBD1')
    sheet.save(os.path.join(d, f'rev-{si // per + 1:02d}.jpg'), quality=90)
