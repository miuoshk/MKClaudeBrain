"""Build a ZENIT-MD note: Markdown -> self-contained HTML (theme toggle) + PDF (jasny, ziemny).
Usage: python3 build_zmd.py <note_dir> <markdown_file>"""
import re, sys, os, asyncio, html as H
import markdown

NOTE_DIR, MD = sys.argv[1], sys.argv[2]
src = open(os.path.join(NOTE_DIR, MD), encoding='utf-8').read()

meta = {}
m = re.match(r'^---\n(.*?)\n---\n', src, re.S)
if m:
    for line in m.group(1).splitlines():
        k, v = line.split(':', 1)
        meta[k.strip()] = v.strip().strip('"')
    src = src[m.end():]
src = re.sub(r'^\s*# .*\n', '', src, count=1)  # H1 goes to the cover

def slug(v, s):
    v = re.sub(r'\[B\]|\(s\. [0-9–]+\)', '', v)
    v = v.lower().translate(str.maketrans('ąćęłńóśźż', 'acelnoszz'))
    return re.sub(r'[^a-z0-9]+', '-', v).strip('-')

body = markdown.markdown(src, extensions=['tables', 'sane_lists', 'toc'],
                         extension_configs={'toc': {'slugify': slug}})

KIND = {'LANCUCH': 'Łańcuch', 'ANALOGIA': 'Analogia', 'ZAPAMIETAJ': 'Zapamiętaj', 'PULAPKA': 'Pułapka',
        'POZA': 'Poza podręcznikiem', 'SPRAWDZ': 'Sprawdź się', 'ODPOWIEDZ': 'Odpowiedź'}

def callout(mm):
    typ, title, inner = mm.group(1), mm.group(2).strip(), mm.group(3)
    label = KIND[typ]
    head = f'<div class="co-k">{label}</div>' + (f'<div class="co-t">{title}</div>' if title else '')
    if typ == 'ODPOWIEDZ':
        return (f'<details class="co odpowiedz" @@OPEN@@><summary><span class="co-k">{label}</span>'
                f'<span class="co-hint">pokaż</span></summary><div class="co-b">{inner}</div></details>')
    return f'<aside class="co {typ.lower()}">{head}<div class="co-b">{inner}</div></aside>'

body = re.sub(r'<blockquote>\s*<p>\[!(' + '|'.join(KIND) + r')\]\s*(.*?)</p>(.*?)</blockquote>',
              callout, body, flags=re.S)
left = re.findall(r'<blockquote>', body)
assert not left, f'{len(left)} blockquote(s) without a ZENIT-MD type'

body = body.replace('[B]', '<span class="b" title="bardzo często pojawiające się pytanie">B</span>')
body = re.sub(r'\(s\. ([0-9]+(?:–[0-9]+)?)\)', r'<span class="pg" title="Olszanecki, t. 1">s.&nbsp;\1</span>', body)

def inline_svg(mm):
    alt, path = mm.group(1), mm.group(2)
    svg = open(os.path.join(NOTE_DIR, path), encoding='utf-8').read()
    return f'<figure class="fig">{svg}<figcaption>{alt}</figcaption></figure>'
body = re.sub(r'<p><img alt="([^"]*)" src="([^"]+\.svg)" ?/?></p>', inline_svg, body)

toc = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', body)
clean = lambda t: re.sub(r'<[^>]+>', '', re.sub(r'<span class="(pg|b)"[^>]*>.*?</span>', '', t)).strip()
toc_html = '<nav class="toc"><div class="toc-h">Spis treści</div><ol>' + ''.join(
    f'<li><a href="#{i}">{clean(t)}</a></li>' for i, t in toc) + '</ol></nav>'

CSS = open(os.path.join(os.path.dirname(__file__), 'zmd.css'), encoding='utf-8').read()

def page(theme, for_print):
    toggle = '' if for_print else '''<div class="toggle" role="group" aria-label="Motyw">
<button data-t="jasny" aria-pressed="true">Jasny</button><button data-t="ziemny" aria-pressed="false">Ziemny</button></div>'''
    script = '' if for_print else '''<script>
(function(){var r=document.documentElement,b=document.querySelectorAll('.toggle button');
function set(t){r.setAttribute('data-theme',t);b.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.t===t)});
try{localStorage.setItem('zenit-note-theme',t)}catch(e){}}
var s=null;try{s=localStorage.getItem('zenit-note-theme')}catch(e){}
if(s)set(s);b.forEach(function(x){x.addEventListener('click',function(){set(x.dataset.t)})});
document.querySelectorAll('details.odpowiedz').forEach(function(d){d.addEventListener('toggle',function(){
d.querySelector('.co-hint').textContent=d.open?'ukryj':'pokaż'})});})();
</script>'''
    title = H.escape(meta.get('tytul', ''))
    b = body.replace('@@OPEN@@', 'open' if for_print else '')
    return f'''<!doctype html>
<html lang="pl" data-theme="{theme}" class="{'print' if for_print else 'screen'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><style>{CSS}</style></head>
<body>
{toggle}
<main>
<header class="cover">
  <div class="kicker">{H.escape(meta.get('przedmiot', '').capitalize())} · {H.escape(meta.get('blok', ''))} · {H.escape(meta.get('podtytul', ''))}</div>
  <h1>{title}</h1>
  <div class="src">{H.escape(meta.get('zrodlo', ''))}, s. {H.escape(meta.get('strony', ''))}</div>
  <div class="ver">Notatka ZENIT LABS · wersja {H.escape(meta.get('wersja', ''))} · {H.escape(meta.get('data', ''))}</div>
</header>
{toc_html}
<article>{b}</article>
</main>
{script}
</body></html>'''

base = os.path.splitext(MD)[0]
open(os.path.join(NOTE_DIR, base + '.html'), 'w', encoding='utf-8').write(page('jasny', False))

BG = {'jasny': (0xF4, 0xF1, 0xEA), 'ziemny': (0x24, 0x1E, 0x18)}

def underlay(path, rgb):
    import io
    from pypdf import PdfReader, PdfWriter
    from reportlab.pdfgen import canvas
    r = PdfReader(path); w = PdfWriter()
    for pg in r.pages:
        W, Hh = float(pg.mediabox.width), float(pg.mediabox.height)
        buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(W, Hh))
        c.setFillColorRGB(*[v / 255 for v in rgb]); c.rect(0, 0, W, Hh, stroke=0, fill=1); c.save()
        bg = PdfReader(io.BytesIO(buf.getvalue())).pages[0]
        bg.merge_page(pg); w.add_page(bg)
    w.add_metadata({'/Title': meta.get('tytul', ''), '/Author': 'ZENIT LABS'})
    w.write(path)

async def pdfs():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        br = await p.chromium.launch(args=['--no-sandbox'])
        for theme in ['jasny', 'ziemny']:
            tmp = os.path.join(NOTE_DIR, f'.{base}_{theme}.html')
            open(tmp, 'w', encoding='utf-8').write(page(theme, True))
            pg = await br.new_page()
            await pg.goto('file://' + os.path.abspath(tmp))
            await pg.wait_for_timeout(400)
            ink = '#5B6B78' if theme == 'jasny' else '#B9AC93'
            foot = (f'<div style="width:100%;font:8.5px Carlito,sans-serif;color:{ink};padding:0 16mm;display:flex;justify-content:space-between">'
                    f'<span>ZENIT LABS · kursnaldek.pl</span><span>{H.escape(meta.get("tytul",""))} · <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>')
            await pg.pdf(path=os.path.join(NOTE_DIR, f'{base}_{theme}.pdf'), format='A4', print_background=True,
                         display_header_footer=True, header_template='<div></div>', footer_template=foot,
                         margin={'top': '14mm', 'bottom': '16mm', 'left': '0mm', 'right': '0mm'})
            await pg.close(); os.remove(tmp)
            underlay(os.path.join(NOTE_DIR, f'{base}_{theme}.pdf'), BG[theme])
        await br.close()
if '--no-pdf' not in sys.argv:
    asyncio.run(pdfs())
print('built', base)
