"""Wspólny styl kontenerków z polskimi nazwami (Netter łaciński i Bochenek).
Hanken Grotesk (font marki), krem + szałwia, miękki cień, kropka kotwicy od strony linii wskaźnikowej."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FONT = "/Library/Fonts/HankenGrotesk-VariableFont_wght.ttf"
INK = (0, 42, 39)            # --color-brand-bg
FILL = (253, 251, 246)       # ciepła biel
EDGE = (54, 115, 104)        # --color-brand-sage
CREAM = (247, 242, 231)      # --color-ink
SS = 4                       # nadpróbkowanie (gładkie krawędzie)

_cache = {}
def font(px, weight=500):
    k = (round(px), weight)
    if k not in _cache:
        f = ImageFont.truetype(FONT, max(6, round(px)))
        f.set_variation_by_axes([weight])
        _cache[k] = f
    return _cache[k]

def measure(rows, px, weight=500):
    f = font(px * SS, weight)                     # mierzone w rozdzielczości rysowania (bez błędu zaokrąglenia)
    return max(f.getlength(t) for t in rows) / SS

def wrap(text, px, avail, weight=500, rows_hint=None):
    """Jedna linia, jeśli się mieści; inaczej równe linie (albo tyle linii, ile miał oryginał)."""
    import math
    f = font(px, weight); full = f.getlength(text)
    if full <= avail:
        return [text]
    n = max(math.ceil(full / max(avail, 1)), rows_hint or 1)
    target = min(avail, full / n * 1.12)
    while True:
        rows, cur = [], ""
        for w in text.split():
            t = (cur + " " + w).strip()
            if cur and f.getlength(t) > target: rows.append(cur); cur = w
            else: cur = t
        rows.append(cur)
        if len(rows) <= n or target >= avail: return rows
        target = min(avail, target * 1.08)

def box_size(rows, px, weight=500, heading=False, compact=False):
    """(szer., wys.) kontenerka w pikselach + parametry."""
    tw = measure(rows, px, weight)
    lh = px * (1.08 if compact else 1.2)
    padx = px * (0.6 if heading else (0.45 if compact else 0.58)); pady = px * (0.08 if compact else 0.2)
    return tw + 2 * padx, lh * len(rows) + 2 * pady, dict(lh=lh, padx=padx, pady=pady)

def draw(im, rect, rows, px, align="c", anchor=None, heading=False, weight=None, compact=False, anchor_at=None):
    """im: RGB/RGBA PIL; rect: (x0,y0,x1,y1) w px; align: l/r/c (wyrównanie tekstu);
    anchor: 'L','R','T','B' albo None: strona, z której dochodzi linia wskaźnikowa (kropka)."""
    weight = weight or (650 if heading else 500)
    x0, y0, x1, y1 = rect
    W, H = x1 - x0, y1 - y0
    _, _, p = box_size(rows, px, weight, heading, compact)
    m = round(px * 0.9)                              # margines na cień i kropkę
    pw, ph = int(W + 2 * m) + 2, int(H + 2 * m) + 2
    big = Image.new("RGBA", (pw * SS, ph * SS), (0, 0, 0, 0))
    # cień
    sh = Image.new("RGBA", big.size, (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    rad = min(H / 2, px * 0.62)
    off = px * 0.07
    sd.rounded_rectangle([m * SS, (m + off) * SS, (m + W) * SS, (m + H + off) * SS], radius=rad * SS, fill=INK + (46,))
    sh = sh.filter(ImageFilter.GaussianBlur(px * 0.16 * SS))
    big = Image.alpha_composite(big, sh)
    d = ImageDraw.Draw(big)
    ew = max(1, round(px * 0.045 * SS))
    if heading:
        d.rounded_rectangle([m * SS, m * SS, (m + W) * SS, (m + H) * SS], radius=rad * SS, fill=INK + (255,))
    else:
        d.rounded_rectangle([m * SS, m * SS, (m + W) * SS, (m + H) * SS], radius=rad * SS,
                            fill=FILL + (250,), outline=EDGE + (120,), width=ew)
    # kropka kotwicy
    if anchor and not heading:
        r = px * 0.17
        cx, cy = {"L": (m, m + H / 2), "R": (m + W, m + H / 2), "T": (m + W / 2, m), "B": (m + W / 2, m + H)}[anchor]
        if anchor_at is not None and anchor in "TB":   # kropka tam, gdzie dochodzi linia
            cx = min(max(m + anchor_at - x0, m + rad), m + W - rad)
        d.ellipse([(cx - r) * SS, (cy - r) * SS, (cx + r) * SS, (cy + r) * SS], fill=EDGE + (255,), outline=FILL + (255,), width=max(1, round(px * 0.06 * SS)))
    # tekst
    f = font(px * SS, weight)
    col = CREAM if heading else INK
    asc, desc = f.getmetrics()
    for k, t in enumerate(rows):
        w = f.getlength(t)
        nudge = px * 0.12 if (anchor and not heading) else 0      # tekst odsunięty od kropki kotwicy
        if align == "l": tx = (m + p["padx"] + (nudge if anchor == "L" else 0)) * SS
        elif align == "r": tx = (m + W - p["padx"] - (nudge if anchor == "R" else 0)) * SS - w
        else: tx = (m + W / 2) * SS - w / 2
        cyl = (m + p["pady"] + k * p["lh"] + p["lh"] / 2) * SS     # środek linii
        d.text((tx, cyl), t, font=f, fill=col + (255,), anchor="lm")
    small = big.resize((pw, ph), Image.LANCZOS)
    base = im.convert("RGBA") if im.mode != "RGBA" else im
    base.alpha_composite(small, (int(round(x0 - m)), int(round(y0 - m))))
    return base
