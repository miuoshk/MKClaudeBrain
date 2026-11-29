"""Arkusze przeglądowe 4 × 3 z numerami slajdów. Użycie: python3 sheets.py <katalog z s-NN.png>"""
import glob, os, sys
from PIL import Image, ImageDraw, ImageFont

d = sys.argv[1]
files = sorted(glob.glob(os.path.join(d, 's-*.png')))
COLS, ROWS, TW, PAD, LAB = 4, 3, 640, 16, 34
font = None
for p in [os.path.expanduser('~/.fonts/HankenGrotesk-ExtraBold.ttf'), os.path.join(os.path.dirname(__file__), '..', 'fonts', 'HankenGrotesk-ExtraBold.ttf')]:
    if os.path.exists(p):
        font = ImageFont.truetype(p, 24); break
font = font or ImageFont.load_default()
per = COLS * ROWS
for si in range(0, len(files), per):
    chunk = files[si:si + per]
    th = round(TW * 9 / 16)
    W = PAD + COLS * (TW + PAD); H = PAD + ROWS * (th + LAB + PAD)
    sheet = Image.new('RGB', (W, H), '#FFFFFF')
    dr = ImageDraw.Draw(sheet)
    for i, f in enumerate(chunk):
        im = Image.open(f).convert('RGB').resize((TW, th), Image.LANCZOS)
        x = PAD + (i % COLS) * (TW + PAD); y = PAD + (i // COLS) * (th + LAB + PAD)
        dr.text((x, y), f'{si + i + 1}', fill='#173A2A', font=font)
        sheet.paste(im, (x, y + LAB))
        dr.rectangle([x, y + LAB, x + TW - 1, y + LAB + th - 1], outline='#CFDBD1')
    sheet.save(os.path.join(d, f'sheet-{si // per + 1}.jpg'), quality=88)
print(f'{len(files)} slajdów, {(len(files) + per - 1) // per} arkuszy')
