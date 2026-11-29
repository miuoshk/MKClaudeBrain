# -*- coding: utf-8 -*-
"""Wspólny język wizualny dla schematów SVG w decku 'Aparaty ortodontyczne'."""

INK      = "#0F1B2D"
INK_SOFT = "#3A4A61"
PAPER    = "#FAF8F4"
SURFACE  = "#ECE6DC"
LINE     = "#C9C1B4"
TEAL     = "#0F8B8D"
TEAL_D   = "#0A6265"
TEAL_L   = "#D3EAEA"
ORANGE   = "#E36414"
ORANGE_L = "#FBE3D2"
VIOLET   = "#6D5BD0"
VIOLET_L = "#E4E0F8"
GOLD     = "#C99A2E"
GOLD_L   = "#F7EBCF"
RED      = "#C42E2E"
RED_L    = "#F8DCDC"
GREEN    = "#2E7D5B"
GREEN_L  = "#D8EDE3"
MUTED    = "#7C8AA0"
BONE     = "#E7DCC7"
BONE_D   = "#CBBB9C"
ENAMEL   = "#FDFCF8"
DENTIN   = "#F0E6D2"

SANS = "Calibri, Carlito, 'Trebuchet MS', sans-serif"
SERIF = "Cambria, Caladea, Georgia, serif"


def head(w, h, bg=None):
    b = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" font-family="{SANS}">'
            f'<defs>{_defs()}</defs>{b}')


def _defs():
    out = []
    for name, col in [("ink", INK), ("teal", TEAL), ("orange", ORANGE),
                      ("violet", VIOLET), ("red", RED), ("green", GREEN),
                      ("muted", MUTED), ("gold", GOLD)]:
        out.append(
            f'<marker id="ar-{name}" viewBox="0 0 10 10" refX="9" refY="5" '
            f'markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
            f'<path d="M0,0 L10,5 L0,10 z" fill="{col}"/></marker>')
        out.append(
            f'<marker id="dot-{name}" viewBox="0 0 10 10" refX="5" refY="5" '
            f'markerWidth="4" markerHeight="4"><circle cx="5" cy="5" r="5" fill="{col}"/></marker>')
    return "".join(out)


def tail():
    return "</svg>"


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def txt(x, y, s, size=17, fill=INK, weight="400", anchor="start",
        family=None, style="normal", ls="0", opacity=1):
    fam = family or SANS
    return (f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" '
            f'font-weight="{weight}" text-anchor="{anchor}" font-family="{fam}" '
            f'font-style="{style}" letter-spacing="{ls}" opacity="{opacity}">{esc(s)}</text>')


def wrap(x, y, s, size=16, fill=INK_SOFT, width=40, lh=1.35, weight="400",
         anchor="start", family=None):
    """Prymitywne zawijanie po liczbie znaków."""
    words, lines, cur = s.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if len(t) > width and cur:
            lines.append(cur); cur = w
        else:
            cur = t
    if cur:
        lines.append(cur)
    out = []
    for i, ln in enumerate(lines):
        out.append(txt(x, y + i * size * lh, ln, size, fill, weight, anchor, family))
    return "".join(out), len(lines) * size * lh


def rect(x, y, w, h, fill="none", stroke="none", rx=0, sw=1.5, dash=None, op=1):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" '
            f'stroke="{stroke}" stroke-width="{sw}" opacity="{op}"{d}/>')


def circ(cx, cy, r, fill="none", stroke="none", sw=1.5, dash=None, op=1):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" stroke="{stroke}" '
            f'stroke-width="{sw}" opacity="{op}"{d}/>')


def line(x1, y1, x2, y2, stroke=LINE, sw=1.5, dash=None, cap="round", op=1):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" '
            f'stroke-width="{sw}" stroke-linecap="{cap}" opacity="{op}"{d}/>')


def path(d, fill="none", stroke="none", sw=1.5, dash=None, cap="round", join="round", op=1):
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" '
            f'stroke-linecap="{cap}" stroke-linejoin="{join}" opacity="{op}"{da}/>')


def arrow(x1, y1, x2, y2, col=INK, sw=2.6, dash=None, marker="ar"):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    key = {INK: "ink", TEAL: "teal", ORANGE: "orange", VIOLET: "violet",
           RED: "red", GREEN: "green", MUTED: "muted", GOLD: "gold"}.get(col, "ink")
    return (f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{col}" '
            f'stroke-width="{sw}" stroke-linecap="round" '
            f'marker-end="url(#{marker}-{key})"{d}/>')


def curve(d, col=INK, sw=2.6, dash=None, arrowhead=True):
    key = {INK: "ink", TEAL: "teal", ORANGE: "orange", VIOLET: "violet",
           RED: "red", GREEN: "green", MUTED: "muted", GOLD: "gold"}.get(col, "ink")
    m = f' marker-end="url(#ar-{key})"' if arrowhead else ""
    da = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{sw}" '
            f'stroke-linecap="round"{m}{da}/>')


def chip(x, y, label, col=TEAL, bg=None, size=14, pad=11, h=26, weight="700"):
    bg = bg or (TEAL_L if col == TEAL else SURFACE)
    w = len(label) * size * 0.56 + pad * 2
    return (rect(x, y, w, h, fill=bg, rx=h / 2) +
            txt(x + w / 2, y + h * 0.69, label, size, col, weight, "middle")), w


def badge(cx, cy, n, col=TEAL, r=15, fg="#FFFFFF"):
    return (circ(cx, cy, r, fill=col) +
            txt(cx, cy + r * 0.36, str(n), r * 1.05, fg, "700", "middle"))


def card(x, y, w, h, title=None, col=TEAL, bg=PAPER, rx=14, bar=5):
    s = rect(x, y, w, h, fill=bg, stroke=LINE, rx=rx, sw=1.2)
    s += path(f"M{x+rx} {y+h} L{x+w-rx} {y+h}", stroke="none")
    s += rect(x, y, bar, h, fill=col, rx=bar / 2)
    if title:
        s += txt(x + 20, y + 30, title, 18, INK, "700")
    return s


# ---------- kształty anatomiczne ----------

def incisor(cx, top, scale=1.0, col=ENAMEL, root_col=DENTIN, stroke=INK_SOFT,
            angle=0, sw=2.0):
    """Ząb sieczny w przekroju: korona + korzeń. top = szczyt korony."""
    s = 1.0 * scale
    crown = (f"M{-16*s},{0} L{16*s},{0} L{14*s},{52*s} "
             f"Q{0},{62*s} {-14*s},{52*s} Z")
    root = (f"M{-14*s},{52*s} Q{-13*s},{110*s} {0},{132*s} "
            f"Q{13*s},{110*s} {14*s},{52*s} Z")
    g = (f'<g transform="translate({cx},{top}) rotate({angle})">'
         f'{path(root, fill=root_col, stroke=stroke, sw=sw)}'
         f'{path(crown, fill=col, stroke=stroke, sw=sw)}'
         f'{line(-14*s, 52*s, 14*s, 52*s, stroke, sw*0.7)}'
         f'</g>')
    return g


def molar(cx, top, scale=1.0, col=ENAMEL, root_col=DENTIN, stroke=INK_SOFT, sw=2.0):
    s = scale
    crown = (f"M{-26*s},{6*s} Q{-20*s},{-6*s} {-12*s},{4*s} Q{0},{-8*s} {12*s},{4*s} "
             f"Q{20*s},{-6*s} {26*s},{6*s} L{24*s},{46*s} L{-24*s},{46*s} Z")
    r1 = f"M{-22*s},{46*s} Q{-24*s},{96*s} {-12*s},{112*s} Q{-6*s},{92*s} {-6*s},{46*s} Z"
    r2 = f"M{22*s},{46*s} Q{24*s},{96*s} {12*s},{112*s} Q{6*s},{92*s} {6*s},{46*s} Z"
    return (f'<g transform="translate({cx},{top})">'
            f'{path(r1, fill=root_col, stroke=stroke, sw=sw)}'
            f'{path(r2, fill=root_col, stroke=stroke, sw=sw)}'
            f'{path(crown, fill=col, stroke=stroke, sw=sw)}'
            f'</g>')


def bone_block(x, y, w, h, col=BONE, stroke=BONE_D, rx=8):
    return rect(x, y, w, h, fill=col, stroke=stroke, rx=rx, sw=1.6)


def caption(x, y, s, size=13, col=MUTED):
    return txt(x, y, s, size, col, "600", "start", SANS, ls="0.06em")


def dim_h(x1, x2, y, label, col=VIOLET, size=13, off=0):
    """Wymiar poziomy ze strzałkami w obie strony."""
    return (line(x1, y - 6, x1, y + 6, col, 1.4) +
            line(x2, y - 6, x2, y + 6, col, 1.4) +
            arrow(x1, y, x2, y, col, 1.6) + arrow(x2, y, x1, y, col, 1.6) +
            txt((x1 + x2) / 2, y - 9 + off, label, size, col, "700", "middle"))


def dim_v(y1, y2, x, label, col=VIOLET, size=13):
    return (line(x - 6, y1, x + 6, y1, col, 1.4) +
            line(x - 6, y2, x + 6, y2, col, 1.4) +
            arrow(x, y1, x, y2, col, 1.6) + arrow(x, y2, x, y1, col, 1.6) +
            f'<g transform="translate({x-10},{(y1+y2)/2}) rotate(-90)">' +
            txt(0, 0, label, size, col, "700", "middle") + '</g>')
