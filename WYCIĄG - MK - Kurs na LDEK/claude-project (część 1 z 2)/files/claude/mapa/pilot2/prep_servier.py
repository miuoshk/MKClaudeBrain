"""Servier SVG (z extract.py) -> schemat wg KONTRAKTU SVG v1.1.
Baza: oryginalna grafika (kolory Servier dopuszczone tylko w #base).
Hotspoty: klony wybranych ścieżek bazy (idealne dopasowanie kształtu), bez kolorów — styl z tokenów CSS."""
import re

def P(x): return f'{x:g}'

def load(path):
    s = open(path).read()
    paths = re.findall(r'<path ([^>]*)/>', s)
    return s, paths

def pick(paths, idx=(), fill=None, stroke=None):
    out = []
    for i, p in enumerate(paths):
        f = re.search(r'(?:^| )fill="([^"]+)"', p); st = re.search(r'stroke="([^"]+)"', p)
        if i in idx or (fill and f and f.group(1).startswith(fill)) or (stroke and st and st.group(1).startswith(stroke)):
            out.append(p)
    return out

def clone(p, widen=3.0):
    is_stroke = 'stroke="' in p and re.search(r'(?:^| )fill="none"', p)
    a = re.sub(r'\s(fill|stroke|fill-opacity|stroke-opacity|stroke-linecap|stroke-linejoin|stroke-miterlimit)="[^"]*"', '', ' ' + p).strip()
    if is_stroke:
        a = re.sub(r'stroke-width="([^"]+)"', lambda m: f'stroke-width="{float(m.group(1))*widen:.2f}"', a)
        return f'<path class="ov-s" {a}/>'
    return f'<path class="ov-f" {a}/>'

def base(s, pref):
    s = re.sub(r'<\?xml[^>]*>\s*', '', s)
    inner = re.search(r'<svg[^>]*>(.*)</svg>', s, re.S).group(1)
    inner = re.sub(r'<defs>\s*<clipPath id="clip-0">.*?</clipPath>\s*</defs>\s*<g clip-path="url\(#clip-0\)">.*?</g>', '', inner, count=1, flags=re.S)
    inner = re.sub(r'id="([^"]+)"', lambda m: f'id="{pref}-{m.group(1)}"', inner)
    inner = re.sub(r'url\(#([^)]+)\)', lambda m: f'url(#{pref}-{m.group(1)})', inner)
    return inner

def rnd(s):
    return re.sub(r'(\d+\.\d{2})\d+', r'\1', s)

def build(spec):
    """spec: dict(src, pref, schemat, poziom, vb, hotspots=[dict(cel, typ, nazwa, shapes=[...], lbl=dict(x,y,anchor,title,sub), a=(x,y))])"""
    s, paths = load(spec['src'])
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{spec["vb"]}" data-schemat="{spec["schemat"]}" data-poziom="{spec["poziom"]}" data-wersja="1.1" data-baza="servier" data-atrybucja="Servier Medical Art, CC BY 4.0">']
    if spec.get('round'):
        x, y, w, h, r = spec['round']; cid = spec['pref'] + '-rr'
        out.append(f'<defs><clipPath id="{cid}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/></clipPath></defs>')
        out.append(f'<g id="base" pointer-events="none"><g clip-path="url(#{cid})">' + base(s, spec['pref']) + '</g></g>')
    else:
        out.append('<g id="base" pointer-events="none">' + base(s, spec['pref']) + '</g>')
    out.append('<g id="hotspots">')
    clip = (f'<g clip-path="url(#{spec["pref"]}-rr)">', '</g>') if spec.get('round') else ('', '')
    for h in spec['hotspots']:
        shapes = []
        for sel in h['shapes']:
            shapes += [clone(p, sel.get('widen', 3.0)) for p in pick(paths, **{k: v for k, v in sel.items() if k != 'widen'})]
        L = h['lbl']; w = L.get('w', 140)
        x0 = L['x'] - (w if L['anchor'] == 'end' else w / 2 if L['anchor'] == 'middle' else 0)
        hit = f'<rect class="ov-l" x="{P(x0-6)}" y="{P(L["y"]-17)}" width="{P(w+12)}" height="{P(39 if L.get("sub") else 24)}" rx="6"/>'
        typ = f' data-typ="{h["typ"]}"' if h.get('typ') else ''
        out.append(f'<g class="hs ov" data-cel="{h["cel"]}"{typ} data-nazwa="{h["nazwa"]}" tabindex="0" role="button" aria-label="{h["nazwa"]}">{clip[0]}{"".join(shapes)}{clip[1]}{hit}</g>')
    out.append('</g>')
    out.append('<g id="labels" pointer-events="none">')
    for h in spec['hotspots']:
        L = h['lbl']; ax, ay = h['a']
        lx = L['x'] + (6 if L['anchor'] == 'end' else -6 if L['anchor'] == 'start' else 0)
        ly = L['y'] - 4 if L['anchor'] != 'middle' else L['y'] + (22 if L.get('sub') else 8)
        if L['anchor'] == 'middle':
            out.append(f'<path class="ldr" d="M{P(L["x"])} {P(ly)} L{P(ax)} {P(ay)}"/>')
        else:
            out.append(f'<path class="ldr" d="M{P(lx)} {P(ly)} L{P(ax)} {P(ay)}"/>')
        out.append(f'<circle class="anc" cx="{P(ax)}" cy="{P(ay)}" r="3.6"/>')
        out.append(f'<text x="{P(L["x"])}" y="{P(L["y"])}" text-anchor="{L["anchor"]}" class="t-lbl">{L["title"]}</text>')
        if L.get('sub'):
            out.append(f'<text x="{P(L["x"])}" y="{P(L["y"]+18)}" text-anchor="{L["anchor"]}" class="t-sub">{L["sub"]}</text>')
    out.append('</g><g id="pins"></g></svg>')
    return rnd('\n'.join(out))
