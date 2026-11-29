#!/usr/bin/env python3
"""docx → tekst z oznaczeniami formatowania (dla agentów ekstrakcji).

Użycie: python3 dump_marked.py <plik.docx> <wyjście.txt> <katalog_rycin>

Każdy akapit to jedna linia. Numeracja automatyczna Worda jest odtwarzana jako prefiks
`⟦n:1.⟧` / `⟦n:a.⟧`. Fragmenty z formatowaniem są owinięte znacznikami:
  ⟦hl:green⟧…⟦/⟧   podświetlenie (highlight)
  ⟦shd:RRGGBB⟧…⟦/⟧ cieniowanie tła runu/akapitu
  ⟦b⟧ ⟦u⟧ ⟦s⟧       pogrubienie, podkreślenie, przekreślenie
  ⟦c:RRGGBB⟧        kolor czcionki (inny niż czarny/automatyczny)
Ryciny: ⟦IMG:nazwa_pliku⟧ (plik zapisany w katalogu rycin). Tabele: wiersze jako `| a | b |`.
"""
import sys, os, re, zipfile
from docx import Document
from docx.oxml.ns import qn

src, out, imgdir = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(imgdir, exist_ok=True)
doc = Document(src)
base = os.path.splitext(os.path.basename(src))[0]

# --- numeracja ---
numfmt = {}  # (numId, ilvl) -> (fmt, lvlText, start)
try:
    numbering = doc.part.numbering_part.element
    absmap = {}
    for a in numbering.findall(qn('w:abstractNum')):
        aid = a.get(qn('w:abstractNumId'))
        lv = {}
        for l in a.findall(qn('w:lvl')):
            il = int(l.get(qn('w:ilvl')))
            f = l.find(qn('w:numFmt')); t = l.find(qn('w:lvlText')); s = l.find(qn('w:start'))
            lv[il] = (f.get(qn('w:val')) if f is not None else 'decimal', t.get(qn('w:val')) if t is not None else '%1.', int(s.get(qn('w:val'))) if s is not None else 1)
        absmap[aid] = lv
    for n in numbering.findall(qn('w:num')):
        nid = n.get(qn('w:numId'))
        aid = n.find(qn('w:abstractNumId')).get(qn('w:val'))
        for il, v in absmap.get(aid, {}).items():
            numfmt[(nid, il)] = v
except Exception:
    pass
counters = {}

def fmt_num(fmt, n):
    if fmt in ('lowerLetter',): return chr(96 + ((n - 1) % 26 + 1))
    if fmt in ('upperLetter',): return chr(64 + ((n - 1) % 26 + 1))
    if fmt in ('lowerRoman', 'upperRoman'):
        vals = [(10,'x'),(9,'ix'),(5,'v'),(4,'iv'),(1,'i')]; r=''; m=n
        for v,s in vals:
            while m>=v: r+=s; m-=v
        return r.upper() if fmt=='upperRoman' else r
    if fmt == 'bullet': return '•'
    return str(n)

def numbering_prefix(p):
    ppr = p._p.pPr
    if ppr is None or ppr.numPr is None: return ''
    nid = ppr.numPr.numId.val if ppr.numPr.numId is not None else None
    il = ppr.numPr.ilvl.val if ppr.numPr.ilvl is not None else 0
    if nid is None or str(nid) == '0': return ''
    nid = str(nid)
    fmt, text, start = numfmt.get((nid, il), ('decimal', '%1.', 1))
    key = (nid, il)
    counters[key] = counters.get(key, start - 1) + 1
    for k in list(counters):
        if k[0] == nid and k[1] > il: del counters[k]
    lbl = text
    for lv in range(0, 9):
        if f'%{lv+1}' in lbl:
            f2 = numfmt.get((nid, lv), ('decimal', '', 1))[0]
            lbl = lbl.replace(f'%{lv+1}', fmt_num(f2, counters.get((nid, lv), 1)))
    return f'⟦n:{lbl}⟧ '

HL = {'BRIGHT_GREEN':'green','GREEN':'darkgreen','YELLOW':'yellow','RED':'red','CYAN':'cyan','TURQUOISE':'cyan','PINK':'pink','WHITE':'white','GRAY_25':'gray','TEAL':'teal','BLUE':'blue'}

def run_marks(r, pshd):
    m = []
    hl = r.font.highlight_color
    if hl is not None:
        name = str(hl).split(' ')[0]
        m.append('hl:' + HL.get(name, name.lower()))
    rpr = r._r.rPr
    if rpr is not None:
        shd = rpr.find(qn('w:shd'))
        if shd is not None:
            fill = shd.get(qn('w:fill'))
            if fill and fill.lower() not in ('auto', 'ffffff'): m.append('shd:' + fill.upper())
    if pshd and not any(x.startswith('shd') for x in m): m.append('shd:' + pshd)
    if r.bold: m.append('b')
    if r.underline: m.append('u')
    if r.font.strike: m.append('s')
    c = r.font.color
    if c is not None and c.type is not None and c.rgb is not None and str(c.rgb) not in ('000000',):
        m.append('c:' + str(c.rgb))
    return tuple(m)

img_count = [0]
def images_in_run(r):
    outs = []
    for blip in r._r.iter(qn('a:blip')):
        rid = blip.get(qn('r:embed'))
        if not rid: continue
        part = doc.part.related_parts.get(rid)
        if part is None: continue
        img_count[0] += 1
        ext = os.path.splitext(part.partname)[1]
        name = f'{base}-img{img_count[0]:04d}{ext}'
        with open(os.path.join(imgdir, name), 'wb') as f: f.write(part.blob)
        outs.append(f'⟦IMG:{name}⟧')
    return outs

def para_text(p):
    ppr = p._p.pPr; pshd = None
    if ppr is not None:
        s = ppr.find(qn('w:shd'))
        if s is not None:
            fill = s.get(qn('w:fill'))
            if fill and fill.lower() not in ('auto', 'ffffff'): pshd = fill.upper()
    parts = []; cur = None; buf = ''
    def flush():
        nonlocal buf, cur
        if buf:
            if cur and buf.strip(): parts.append('⟦' + ','.join(cur) + '⟧' + buf + '⟦/⟧')
            else: parts.append(buf)
        buf = ''
    for r in p.runs:
        for im in images_in_run(r):
            flush(); parts.append(im)
        t = r.text
        if not t: continue
        mk = run_marks(r, pshd)
        if mk != cur: flush(); cur = mk
        buf += t
    flush()
    return numbering_prefix(p) + ''.join(parts)

lines = []
body = doc.element.body
from docx.table import Table
from docx.text.paragraph import Paragraph
for child in body.iterchildren():
    if child.tag == qn('w:p'):
        lines.append(para_text(Paragraph(child, doc)))
    elif child.tag == qn('w:tbl'):
        t = Table(child, doc)
        for row in t.rows:
            cells = []
            for cell in row.cells:
                cells.append(' / '.join(para_text(p) for p in cell.paragraphs if p.text.strip() or p.runs))
            lines.append('| ' + ' | '.join(cells) + ' |')
with open(out, 'w') as f:
    f.write('\n'.join(l for l in lines))
print(base, len(lines), 'linii,', img_count[0], 'rycin')
