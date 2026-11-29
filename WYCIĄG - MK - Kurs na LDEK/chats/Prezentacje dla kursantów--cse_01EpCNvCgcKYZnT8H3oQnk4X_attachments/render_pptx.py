# -*- coding: utf-8 -*-
"""Renderer storyboard.json → .pptx  (16:9, 15 archetypów layoutu)."""
import json, os, sys, math
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
PNG = os.path.join(ROOT, "png")

W, H = 13.333, 7.5

C = dict(
    ink="0F1B2D", inksoft="3A4A61", paper="FAF8F4", surface="ECE6DC", line="C9C1B4",
    teal="0F8B8D", teald="0A6265", teall="D3EAEA",
    orange="E36414", orangel="FBE3D2",
    violet="6D5BD0", violetl="E4E0F8",
    gold="C99A2E", goldl="F7EBCF",
    red="C42E2E", redl="F8DCDC",
    green="2E7D5B", greenl="D8EDE3",
    muted="7C8AA0", white="FFFFFF",
)
ACCENT = {"teal": ("teal", "teall"), "orange": ("orange", "orangel"),
          "violet": ("violet", "violetl"), "gold": ("gold", "goldl"),
          "red": ("red", "redl"), "green": ("green", "greenl"),
          "ink": ("ink", "surface")}

SANS = "Calibri"
SERIF = "Cambria"


def rgb(k):
    return RGBColor.from_string(C.get(k, k))


# ───────────────────────────────────────────────────────── prymitywy
def bg(slide, color="paper"):
    s = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(W), Inches(H))
    s.fill.solid(); s.fill.fore_color.rgb = rgb(color); s.line.fill.background()
    s.shadow.inherit = False
    return s


def box(slide, x, y, w, h, fill=None, line=None, lw=1.0, rounded=0.0, shadow=False):
    shp = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE,
        Inches(x), Inches(y), Inches(w), Inches(h))
    if rounded:
        try:
            shp.adjustments[0] = min(0.5, rounded / min(w, h))
        except Exception:
            pass
    if fill:
        shp.fill.solid(); shp.fill.fore_color.rgb = rgb(fill)
    else:
        shp.fill.background()
    if line:
        shp.line.color.rgb = rgb(line); shp.line.width = Pt(lw)
    else:
        shp.line.fill.background()
    shp.shadow.inherit = False
    return shp


def text(slide, x, y, w, h, content, size=16, color="ink", bold=False, font=SANS,
         align="l", anchor="t", spacing=1.0, space_after=0, caps=False, ls=None,
         italic=False):
    """content: str  albo  lista (str, dict-nadpisań) dla runów w jednym akapicie."""
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = {"t": MSO_ANCHOR.TOP, "m": MSO_ANCHOR.MIDDLE,
                          "b": MSO_ANCHOR.BOTTOM}[anchor]
    paras = content if isinstance(content, list) else [content]
    for i, p in enumerate(paras):
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        para.alignment = {"l": PP_ALIGN.LEFT, "c": PP_ALIGN.CENTER,
                          "r": PP_ALIGN.RIGHT, "j": PP_ALIGN.JUSTIFY}[align]
        para.line_spacing = spacing
        para.space_after = Pt(space_after)
        if isinstance(p, tuple):
            body, ov = p
        else:
            body, ov = p, {}
        r = para.add_run()
        r.text = body.upper() if (caps or ov.get("caps")) else body
        f = r.font
        f.size = Pt(ov.get("size", size))
        f.bold = ov.get("bold", bold)
        f.italic = ov.get("italic", italic)
        f.name = ov.get("font", font)
        f.color.rgb = rgb(ov.get("color", color))
    return tb


def pic(slide, name, x, y, w, h):
    """Wpasowuje obraz w prostokąt z zachowaniem proporcji (contain)."""
    from PIL import Image
    p = os.path.join(PNG, name.replace(".svg", ".png"))
    iw, ih = Image.open(p).size
    ar = iw / ih
    bw, bh = w, h
    if bw / bh > ar:
        nh, nw = bh, bh * ar
    else:
        nw, nh = bw, bw / ar
    slide.shapes.add_picture(p, Inches(x + (w - nw) / 2), Inches(y + (h - nh) / 2),
                             Inches(nw), Inches(nh))


def rule(slide, x, y, w, color, h=0.035):
    box(slide, x, y, w, h, fill=color, rounded=h / 2)


def kicker(slide, x, y, txt_, color, w=8.0):
    text(slide, x, y, w, 0.28, txt_, 10.5, color, True, SANS, caps=True)


def title(slide, x, y, w, txt_, size=32, color="ink", font=SERIF, h=1.2):
    text(slide, x, y, w, h, txt_.split("\n"), size, color, True, font, spacing=0.98)


def footnote(slide, txt_, color="muted", y=6.82, x=0.75, w=11.83, size=10.5):
    text(slide, x, y, w, 0.5, txt_, size, color, False, SANS, spacing=1.15)


def pagenum(slide, n, total, accent):
    text(slide, 12.0, 6.95, 0.9, 0.3, f"{n:02d}", 11, accent, True, SANS, align="r")


def est_lines(s, width_in, size):
    """Prymitywne oszacowanie liczby linii."""
    cpl = max(8, int(width_in * 72 / (size * 0.50)))
    n = 0
    for part in s.split("\n"):
        n += max(1, math.ceil(len(part) / cpl))
    return n


def autosize(s, width_in, height_in, base, minimum=9, lh=1.25):
    sz = base
    while sz > minimum:
        if est_lines(s, width_in, sz) * sz * lh / 72.0 <= height_in:
            break
        sz -= 0.5
    return sz


# ───────────────────────────────────────────────────────── layouty
def L_cover(s, d, i, n):
    bg(s, "ink")
    box(s, 0, 0, 4.6, H, fill="teald")
    box(s, 4.6, 0, 0.06, H, fill="teal")
    text(s, 0.85, 1.05, 3.4, 0.3, d["kicker"], 11, "teall", True, SANS, caps=True)
    text(s, 0.85, 1.6, 3.5, 3.0, ["Kurs", "na LDEK"], 34, "white", True, SERIF, spacing=0.95)
    box(s, 0.85, 4.5, 1.4, 0.045, fill="teall")
    text(s, 0.85, 4.9, 3.3, 1.0, d["meta"], 11.5, "teall", False, SANS, spacing=1.3)
    title(s, 5.6, 1.9, 7.2, d["title"], 46, "white", SERIF, h=2.4)
    box(s, 5.6, 4.55, 1.8, 0.05, fill="teal")
    text(s, 5.6, 4.95, 7.0, 1.0, d["subtitle"], 16, "teall", False, SANS, spacing=1.35)


def L_chapter(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 5.2, H, fill=a)
    text(s, 0.8, 1.25, 3.8, 1.6, d["num"], 76, "white", True, SERIF)
    box(s, 0.82, 2.75, 1.3, 0.05, fill="white")
    title(s, 0.8, 3.15, 4.0, d["title"], 30, "white", SERIF, h=2.2)
    text(s, 6.1, 1.35, 6.5, 0.3, "W TEJ SEKCJI", 10.5, a, True, SANS, caps=True)
    y = 1.95
    for it in d["items"]:
        box(s, 6.1, y + 0.09, 0.16, 0.16, fill=a, rounded=0.08)
        text(s, 6.5, y, 6.1, 0.5, it, 15.5, "ink", False, SANS, spacing=1.15)
        y += 0.62
    if d.get("foot"):
        box(s, 6.1, y + 0.15, 6.4, 0.02, fill="line")
        text(s, 6.1, y + 0.4, 6.4, 0.6, d["foot"], 11, "muted", False, SANS, spacing=1.2)
    pagenum(s, i, n, "white")


def L_figure(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    dark = (i % 7 == 3)
    bg(s, "ink" if dark else "paper")
    tc = "white" if dark else "ink"
    kicker(s, 0.75, 0.5, d["kicker"], al if dark else a)
    title(s, 0.75, 0.82, 11.8, d["title"], 27, tc, SERIF, h=0.75)
    box(s, 0.75, 1.62, 1.1, 0.04, fill=a)
    noteh = 0.95 if d.get("note") else 0.25
    pic(s, d["svg"], 0.75, 1.85, 11.83, H - 1.85 - noteh - 0.35)
    if d.get("note"):
        box(s, 0.75, H - noteh - 0.28, 11.83, noteh - 0.05,
            fill="surface" if not dark else "teald", rounded=0.1)
        box(s, 0.75, H - noteh - 0.28, 0.06, noteh - 0.05, fill=a, rounded=0.03)
        text(s, 1.02, H - noteh - 0.14, 11.4, noteh - 0.3, d["note"], 11.5,
             "inksoft" if not dark else "teall", False, SANS, spacing=1.2)
    pagenum(s, i, n, al if dark else "muted")


def L_trap(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, al)
    box(s, 0, 0, W, 0.14, fill=a)
    kicker(s, 0.75, 0.55, d["kicker"], a)
    title(s, 0.75, 0.87, 11.8, d["title"], 30, "ink", SERIF, h=0.8)
    text(s, 0.75, 1.78, 11.8, 0.6, d["body"], 14.5, "inksoft", False, SANS, spacing=1.25)
    y = 2.55
    cols = len(d["items"])
    cw = (11.83 - 0.3 * (cols - 1)) / cols
    for j, (t, dsc) in enumerate(d["items"]):
        x = 0.75 + j * (cw + 0.3)
        box(s, x, y, cw, 3.35, fill="paper", rounded=0.14)
        box(s, x, y, cw, 0.07, fill=a, rounded=0.035)
        text(s, x + 0.28, y + 0.32, cw - 0.56, 0.7, t, 14, a, True, SANS)
        sz = autosize(dsc, cw - 0.56, 2.1, 13, 9.5)
        text(s, x + 0.28, y + 1.05, cw - 0.56, 2.2, dsc, sz, "inksoft", False, SANS, spacing=1.28)
    if d.get("foot"):
        footnote(s, d["foot"], "ink", y=6.15)
    pagenum(s, i, n, a)


def L_photo(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 6.4, H, fill=al)
    fr = box(s, 0.7, 1.5, 5.0, 4.5, fill="paper", line=a, lw=2.0, rounded=0.16)
    fr.line.dash_style = 4  # dashed
    text(s, 1.05, 2.55, 4.3, 0.4, "MIEJSCE NA RYCINĘ", 11, a, True, SANS, align="c", caps=True)
    box(s, 2.55, 3.15, 1.3, 0.035, fill=a)
    text(s, 1.05, 3.45, 4.3, 1.8, d["placeholder"], 13.5, "inksoft", False, SANS,
         align="c", spacing=1.3)
    text(s, 0.7, 6.15, 5.0, 0.5, "wstaw własne zdjęcie kliniczne / RTG albo rycinę z licencją",
         9.5, "muted", False, SANS, align="c")
    kicker(s, 0.7, 0.62, d["kicker"], a, w=5.0)
    text(s, 0.7, 0.9, 5.0, 0.5, d["title"], 26, "ink", True, SERIF)
    text(s, 6.95, 0.85, 5.6, 1.5, d["lead"], 14.5, "inksoft", False, SANS, spacing=1.28)
    y = 2.55
    for t, dsc in d["points"]:
        box(s, 6.95, y, 5.63, 0.9, fill="surface", rounded=0.1)
        text(s, 7.2, y + 0.13, 5.1, 0.3, t, 12, a, True, SANS, caps=True)
        sz = autosize(dsc, 5.1, 0.45, 12.5, 9.5)
        text(s, 7.2, y + 0.42, 5.1, 0.5, dsc, sz, "ink", False, SANS, spacing=1.15)
        y += 1.0
    pagenum(s, i, n, a)


def L_table(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 26, "ink", SERIF, h=0.7)
    box(s, 0.75, 1.5, 1.1, 0.04, fill=a)

    rows = d["rows"]; heads = d["headers"]
    ncol = len(heads)
    extra_h = 0.0
    if d.get("extra"):
        extra_h = 1.55
    foot_h = 0.65 if d.get("foot") else 0.15
    top = 1.78
    avail = H - top - foot_h - extra_h - 0.2
    hdr_h = 0.46
    rh = (avail - hdr_h) / len(rows)
    # szerokości kolumn: pierwsza szersza gdy nagłówek pusty/etykieta
    if ncol == 2:
        widths = [5.9, 5.93]
    elif ncol == 3:
        widths = [2.7, 4.55, 4.58]
    elif ncol == 4:
        widths = [2.35, 3.35, 2.9, 3.23]
    else:
        widths = [3.4] + [2.11] * (ncol - 1)
    tot = sum(widths); widths = [w * 11.83 / tot for w in widths]

    x = 0.75
    for j, hd in enumerate(heads):
        box(s, x, top, widths[j] - 0.04, hdr_h, fill=a, rounded=0.06)
        text(s, x + 0.16, top + 0.06, widths[j] - 0.36, hdr_h,
             hd.split("\n"), 10.5, "white", True, SANS, spacing=1.05)
        x += widths[j]
    y = top + hdr_h + 0.06
    for r, row in enumerate(rows):
        if r % 2 == 0:
            box(s, 0.75, y, 11.83, rh - 0.05, fill="surface", rounded=0.06)
        x = 0.75
        for j, cell in enumerate(row):
            sz = autosize(cell, widths[j] - 0.36, rh - 0.18, 12.5, 8.0)
            text(s, x + 0.16, y + 0.08, widths[j] - 0.36, rh - 0.1,
                 cell.split("\n"), sz,
                 a if (j == 0 and ncol > 2) else "ink",
                 j == 0 and ncol > 2, SANS, spacing=1.14, anchor="t")
            x += widths[j]
        y += rh
    if d.get("extra"):
        y += 0.08
        text(s, 0.75, y, 11.8, 0.3, d["extra_title"], 10.5, a, True, SANS, caps=True)
        y += 0.32
        cw = (11.83 - 0.24 * 2) / 3
        for j, (t, dsc) in enumerate(d["extra"]):
            x = 0.75 + j * (cw + 0.24)
            box(s, x, y, cw, 0.98, fill="paper", line="line", lw=1.0, rounded=0.1)
            text(s, x + 0.2, y + 0.12, cw - 0.4, 0.3, t, 12, "ink", True, SANS)
            sz = autosize(dsc, cw - 0.4, 0.5, 11, 8.5)
            text(s, x + 0.2, y + 0.4, cw - 0.4, 0.55, dsc, sz, "muted", False, SANS, spacing=1.12)
    if d.get("foot"):
        footnote(s, d["foot"], "inksoft", y=H - 0.62, size=10)
    pagenum(s, i, n, a)


def L_compare(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 26, "ink", SERIF, h=0.7)
    y0 = 1.55
    if d.get("lead"):
        lh = 0.28 * est_lines(d["lead"], 11.6, 13.5)
        text(s, 0.75, y0, 11.83, lh + 0.2, d["lead"], 13.5, "inksoft", False, SANS, spacing=1.28)
        y0 += lh + 0.22
    foot_h = 0.72 if d.get("foot") else 0.2
    cols = d["cols"]; k = len(cols)
    cw = (11.83 - 0.28 * (k - 1)) / k
    ch = H - y0 - foot_h - 0.18
    for j, (name, ck, bullets) in enumerate(cols):
        cc, ccl = ACCENT.get(ck, (ck, "surface"))
        x = 0.75 + j * (cw + 0.28)
        box(s, x, y0, cw, ch, fill="paper", line="line", lw=1.0, rounded=0.16)
        box(s, x, y0, cw, 0.5, fill=cc, rounded=0.16)
        box(s, x, y0 + 0.34, cw, 0.16, fill=cc)
        text(s, x + 0.24, y0 + 0.12, cw - 0.48, 0.34, name, 12.5, "white", True, SANS, caps=True)
        yy = y0 + 0.72
        joined = " ".join(b for b in bullets)
        sz = autosize(joined, cw - 0.66, ch - 1.05, 13, 8.5, lh=1.55)
        for b in bullets:
            ln = est_lines(b, cw - 0.66, sz)
            box(s, x + 0.26, yy + 0.075, 0.1, 0.1, fill=cc, rounded=0.05)
            text(s, x + 0.5, yy - 0.03, cw - 0.76, ln * sz * 1.3 / 72 + 0.2, b,
                 sz, "ink", False, SANS, spacing=1.22)
            yy += ln * sz * 1.32 / 72 + 0.13
    if d.get("foot"):
        box(s, 0.75, H - foot_h - 0.05, 11.83, 0.02, fill="line")
        footnote(s, d["foot"], "inksoft", y=H - foot_h + 0.1, size=10.5)
    pagenum(s, i, n, a)


def L_flow(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "surface")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 27, "ink", SERIF, h=0.7)
    steps = d["steps"]; k = len(steps)
    gap = 0.42
    cw = (11.83 - gap * (k - 1)) / k
    y0, ch = 1.75, 4.1
    for j, (t, tag, dsc) in enumerate(steps):
        x = 0.75 + j * (cw + gap)
        box(s, x, y0, cw, ch, fill="paper", rounded=0.16)
        box(s, x, y0, cw, 0.07, fill=a, rounded=0.035)
        cir = box(s, x + 0.26, y0 + 0.3, 0.46, 0.46, fill=a, rounded=0.23)
        text(s, x + 0.26, y0 + 0.4, 0.46, 0.3, str(j + 1), 15, "white", True, SERIF, align="c")
        text(s, x + 0.26, y0 + 0.95, cw - 0.52, 0.55, t, 14.5, "ink", True, SANS)
        box(s, x + 0.26, y0 + 1.58, min(cw - 0.52, 0.14 + len(tag) * 0.085), 0.3,
            fill=al, rounded=0.15)
        text(s, x + 0.33, y0 + 1.63, cw - 0.6, 0.24, tag, 10.5, a, True, SANS)
        sz = autosize(dsc, cw - 0.52, ch - 2.35, 12.5, 8.5)
        text(s, x + 0.26, y0 + 2.05, cw - 0.52, ch - 2.2, dsc, sz, "inksoft", False, SANS, spacing=1.28)
        if j < k - 1:
            text(s, x + cw + 0.04, y0 + ch / 2 - 0.22, gap - 0.08, 0.4, "▶", 15, a,
                 True, SANS, align="c")
    if d.get("foot"):
        box(s, 0.75, 6.12, 11.83, 0.9, fill="paper", rounded=0.12)
        box(s, 0.75, 6.12, 0.07, 0.9, fill=a, rounded=0.035)
        text(s, 1.05, 6.32, 11.3, 0.6, d["foot"], 11.5, "ink", False, SANS, spacing=1.2)
    pagenum(s, i, n, a)


def L_quiz(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "ink")
    box(s, 0, 0, W, 0.14, fill=a)
    kicker(s, 0.9, 0.62, d["kicker"], al)
    sz = autosize(d["question"], 11.4, 1.7, 22, 15)
    text(s, 0.9, 1.05, 11.5, 1.9, d["question"], sz, "white", True, SERIF, spacing=1.2)
    y = 3.15
    for letter, opt in d["options"]:
        box(s, 0.9, y, 11.53, 0.66, fill="inksoft", rounded=0.1)
        box(s, 0.9, y, 0.62, 0.66, fill=a, rounded=0.1)
        text(s, 0.9, y + 0.16, 0.62, 0.34, letter, 15, "white", True, SERIF, align="c")
        osz = autosize(opt, 10.5, 0.42, 14, 10)
        text(s, 1.72, y + 0.17, 10.5, 0.42, opt, osz, "white", False, SANS)
        y += 0.76
    pagenum(s, i, n, al)


def L_answer(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0.75, 0.5, 2.0, 1.6, fill="green", rounded=0.16)
    text(s, 0.75, 0.72, 2.0, 0.9, d["correct"], 52, "white", True, SERIF, align="c")
    text(s, 0.75, 1.62, 2.0, 0.3, "POPRAWNA", 10, "greenl", True, SANS, align="c", caps=True)
    text(s, 3.1, 0.55, 9.4, 0.5, "DLACZEGO", 11, "green", True, SANS, caps=True)
    sz = autosize(d["explanation"], 9.3, 1.4, 14.5, 11)
    text(s, 3.1, 0.9, 9.4, 1.5, d["explanation"], sz, "ink", False, SANS, spacing=1.3)
    text(s, 0.75, 2.35, 11.8, 0.3, "DLACZEGO NIE POZOSTAŁE", 11, a, True, SANS, caps=True)
    box(s, 0.75, 2.68, 11.83, 0.02, fill="line")
    y = 2.85
    ds = d["distractors"]
    rh = (H - 0.45 - y) / len(ds)
    for letter, why in ds:
        box(s, 0.75, y, 0.5, 0.5, fill="surface", rounded=0.1)
        text(s, 0.75, y + 0.1, 0.5, 0.3, letter, 15, "muted", True, SERIF, align="c")
        wsz = autosize(why, 11.0, rh - 0.2, 13, 9.5)
        text(s, 1.42, y + 0.06, 11.1, rh - 0.15, why, wsz, "inksoft", False, SANS, spacing=1.24)
        y += rh
    pagenum(s, i, n, a)


def L_bignumber(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 5.9, H, fill=a)
    text(s, 0.8, 0.75, 4.6, 0.4, d["kicker"], 10.5, "white", True, SANS, caps=True)
    vsz = 150 if len(d["value"]) <= 4 else 110
    text(s, 0.8, 1.75, 4.9, 2.4, d["value"], vsz, "white", True, SERIF, spacing=0.9)
    box(s, 0.82, 4.35, 1.4, 0.05, fill="white")
    text(s, 0.8, 4.7, 4.7, 1.4, d["label"], 17, "white", False, SANS, spacing=1.28)
    sz = autosize(d["body"], 6.6, 2.4, 15, 11)
    text(s, 6.5, 0.95, 6.1, 2.6, d["body"], sz, "ink", False, SANS, spacing=1.35)
    y = 3.95
    for k, v in d["side"]:
        box(s, 6.5, y, 1.65, 0.5, fill=al, rounded=0.1)
        text(s, 6.5, y + 0.11, 1.65, 0.3, k, 13, a, True, SERIF, align="c")
        text(s, 8.35, y + 0.1, 4.25, 0.4, v, 12.5, "inksoft", False, SANS, spacing=1.15)
        y += 0.66
    pagenum(s, i, n, "muted")


def L_list(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    tint = (i % 5 == 0)
    bg(s, "surface" if tint else "paper")
    kicker(s, 0.75, 0.48, d["kicker"], a)
    title(s, 0.75, 0.78, 11.8, d["title"], 27, "ink", SERIF, h=0.7)
    y0 = 1.58
    if d.get("lead"):
        lh = 0.26 * est_lines(d["lead"], 11.6, 13.5)
        text(s, 0.75, y0, 11.83, lh + 0.2, d["lead"], 13.5, "inksoft", False, SANS, spacing=1.28)
        y0 += lh + 0.25
    foot_h = 0.62 if d.get("foot") else 0.15
    avail = H - y0 - foot_h - 0.15
    if d.get("numbered"):
        items = d["numbered"]
        k = len(items); half = (k + 1) // 2
        rh = min(0.52, avail / half)
        for j, it in enumerate(items):
            col = j // half
            row = j % half
            x = 0.75 + col * 6.05
            y = y0 + row * rh
            box(s, x, y, 0.42, 0.42, fill=a, rounded=0.21)
            text(s, x, y + 0.09, 0.42, 0.28, str(j + 1), 13, "white", True, SERIF, align="c")
            text(s, x + 0.58, y + 0.06, 5.2, 0.42, it, 13.5, "ink", False, SANS, spacing=1.1)
        pagenum(s, i, n, a)
        if d.get("foot"):
            box(s, 0.75, H - foot_h - 0.08, 11.83, 0.02, fill="line")
            footnote(s, d["foot"], "ink", y=H - foot_h + 0.08, size=11)
        return
    items = d["items"]
    k = len(items)
    two = k >= 5
    cols = 2 if two else 1
    per = math.ceil(k / cols)
    cw = (11.83 - 0.32) / cols
    rh = avail / per
    for j, (t, dsc) in enumerate(items):
        col = j // per; row = j % per
        x = 0.75 + col * (cw + 0.32)
        y = y0 + row * rh
        box(s, x, y, cw, rh - 0.12, fill="paper" if tint else "surface", rounded=0.12)
        box(s, x, y, 0.06, rh - 0.12, fill=a, rounded=0.03)
        text(s, x + 0.26, y + 0.11, cw - 0.5, 0.3, t, 12.5, a, True, SANS)
        sz = autosize(dsc, cw - 0.5, rh - 0.62, 12.5, 8.0)
        text(s, x + 0.26, y + 0.42, cw - 0.5, rh - 0.55, dsc, sz, "ink", False, SANS, spacing=1.2)
    if d.get("foot"):
        box(s, 0.75, H - foot_h - 0.08, 11.83, 0.02, fill="line")
        footnote(s, d["foot"], "inksoft", y=H - foot_h + 0.08, size=10.5)
    pagenum(s, i, n, a)


def L_mnemonic(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, al)
    kicker(s, 0.75, 0.5, d["kicker"], a)
    title(s, 0.75, 0.82, 11.8, d["title"], 30, "ink", SERIF, h=0.7)
    text(s, 0.75, 1.62, 11.83, 0.6, d["lead"], 13.5, "inksoft", False, SANS, spacing=1.28)
    y = 2.42
    rh = (H - y - 0.75) / len(d["items"])
    for code, hook, dsc in d["items"]:
        box(s, 0.75, y, 11.83, rh - 0.14, fill="paper", rounded=0.14)
        box(s, 0.75, y, 1.45, rh - 0.14, fill=a, rounded=0.14)
        box(s, 1.6, y, 0.6, rh - 0.14, fill=a)
        text(s, 0.75, y + (rh - 0.14) / 2 - 0.22, 1.45, 0.44, code, 24, "white", True, SERIF, align="c")
        text(s, 2.45, y + 0.16, 3.3, 0.5, hook, 14, a, True, SERIF, italic=True)
        sz = autosize(dsc, 6.6, rh - 0.4, 13, 9.5)
        text(s, 5.95, y + 0.14, 6.5, rh - 0.3, dsc, sz, "ink", False, SANS, spacing=1.22)
        y += rh
    if d.get("foot"):
        footnote(s, d["foot"], "ink", y=H - 0.6, size=11)
    pagenum(s, i, n, a)


def L_definition(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, W, 2.75, fill=a)
    kicker(s, 0.75, 0.55, d["kicker"], al)
    text(s, 0.75, 0.92, 11.8, 0.8, d["term"], 46, "white", True, SERIF)
    sz = autosize(d["body"], 11.5, 1.0, 15, 11.5)
    text(s, 0.75, 1.8, 11.83, 1.0, d["body"], sz, "white", False, SANS, spacing=1.3)
    y = 3.1
    for f, dsc in d["formulas"]:
        box(s, 0.75, y, 11.83, 0.78, fill="surface", rounded=0.12)
        text(s, 1.05, y + 0.19, 4.3, 0.44, f, 19, a, True, SERIF)
        text(s, 5.7, y + 0.24, 6.6, 0.4, dsc, 12.5, "inksoft", False, SANS, spacing=1.1)
        y += 0.9
    if d.get("foot"):
        footnote(s, d["foot"], "ink", y=H - 0.72, size=11.5)
    pagenum(s, i, n, a)


def L_split(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "paper")
    box(s, 0, 0, 4.35, H, fill=al)
    kicker(s, 0.7, 0.62, d["kicker"], a, w=3.2)
    text(s, 0.7, 0.95, 3.4, 2.0, d["title"], 27, "ink", True, SERIF, spacing=0.98)
    box(s, 0.72, 2.95, 1.1, 0.045, fill=a)
    lsz = autosize(d["lead"], 3.3, 3.0, 13.5, 10)
    text(s, 0.7, 3.3, 3.4, 3.3, d["lead"], lsz, "inksoft", False, SANS, spacing=1.35)
    items = d["points"]
    y0 = 0.62
    foot_h = 0.72 if d.get("foot") else 0.2
    avail = H - y0 - foot_h - 0.15
    rh = avail / len(items)
    for t, dsc in items:
        box(s, 4.85, y0, 7.73, rh - 0.13, fill="surface", rounded=0.12)
        text(s, 5.1, y0 + 0.1, 7.2, 0.3, t, 12, a, True, SANS, caps=True)
        sz = autosize(dsc, 7.2, rh - 0.58, 12.5, 8.0)
        text(s, 5.1, y0 + 0.42, 7.2, rh - 0.5, dsc, sz, "ink", False, SANS, spacing=1.2)
        y0 += rh
    if d.get("foot"):
        box(s, 4.85, H - foot_h, 7.73, 0.02, fill="line")
        footnote(s, d["foot"], "inksoft", y=H - foot_h + 0.14, x=4.85, w=7.73, size=10.5)
    pagenum(s, i, n, a)


def L_takehome(s, d, i, n):
    a, al = ACCENT[d["accent"]]
    bg(s, "ink")
    kicker(s, 0.75, 0.55, d["kicker"], al)
    title(s, 0.75, 0.88, 11.8, d["title"], 32, "white", SERIF, h=0.75)
    y = 1.95
    rh = 0.86
    for j, (t, dsc) in enumerate(d["points"]):
        box(s, 0.75, y, 11.83, rh - 0.1, fill="inksoft", rounded=0.12)
        box(s, 0.75, y, 0.9, rh - 0.1, fill=a, rounded=0.12)
        box(s, 1.2, y, 0.45, rh - 0.1, fill=a)
        text(s, 0.75, y + 0.16, 0.9, 0.45, str(j + 1), 22, "white", True, SERIF, align="c")
        text(s, 1.95, y + 0.1, 10.4, 0.3, t, 14, al, True, SANS)
        sz = autosize(dsc, 10.3, rh - 0.5, 12.5, 9)
        text(s, 1.95, y + 0.4, 10.4, rh - 0.45, dsc, sz, "white", False, SANS, spacing=1.2)
        y += rh
    if d.get("foot"):
        footnote(s, d["foot"], "muted", y=H - 0.55, size=10)
    pagenum(s, i, n, al)


LAYOUTS = {"cover": L_cover, "chapter": L_chapter, "figure": L_figure, "trap": L_trap,
           "photo": L_photo, "table": L_table, "compare": L_compare, "flow": L_flow,
           "quiz": L_quiz, "answer": L_answer, "bignumber": L_bignumber, "list": L_list,
           "mnemonic": L_mnemonic, "definition": L_definition, "split": L_split,
           "takehome": L_takehome}


def build(sb, out):
    prs = Presentation()
    prs.slide_width, prs.slide_height = Inches(W), Inches(H)
    blank = prs.slide_layouts[6]
    slides = sb["slides"]
    for i, d in enumerate(slides, 1):
        s = prs.slides.add_slide(blank)
        LAYOUTS[d["type"]](s, d, i, len(slides))
    prs.save(out)
    return len(slides)


if __name__ == "__main__":
    sb = json.load(open(os.path.join(ROOT, "storyboard.json"), encoding="utf-8"))
    out = os.path.join(ROOT, "Aparaty-ortodontyczne-rozdzial-7.pptx")
    k = build(sb, out)
    print(f"PPTX: {k} slajdów → {out}")
