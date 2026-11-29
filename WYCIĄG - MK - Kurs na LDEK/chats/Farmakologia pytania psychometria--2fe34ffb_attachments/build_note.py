"""Build a themed note: Markdown -> self-contained HTML (theme toggle) + PDF (light and earthy).
Usage: python3 build_note.py <note_dir> <markdown_file>"""
import re, sys, os, asyncio, html as H
import markdown

NOTE_DIR, MD = sys.argv[1], sys.argv[2]
src = open(os.path.join(NOTE_DIR, MD), encoding='utf-8').read()

# front matter
meta = {}
m = re.match(r'^---\n(.*?)\n---\n', src, re.S)
if m:
    for line in m.group(1).splitlines():
        k, v = line.split(':', 1)
        meta[k.strip()] = v.strip().strip('"')
    src = src[m.end():]
# drop the H1 + subtitle line (rendered in the title card instead)
src = re.sub(r'^# .*\n\n\*\*.*\*\*\n', '', src.lstrip(), count=1)

body = markdown.markdown(src, extensions=['tables', 'attr_list', 'md_in_html', 'sane_lists', 'toc'],
                         extension_configs={'toc': {'slugify': lambda v, s: re.sub(r'[^a-z0-9]+', '-', v.lower()).strip('-')}})

# callouts: blockquote whose first <strong> names the kind
def callout(mm):
    inner = mm.group(1)
    head = re.search(r'<strong>(.*?)</strong>', inner)
    t = (head.group(1) if head else '').lower()
    if t.startswith('łańcuch'):
        kind = 'chain'
    elif t.startswith('poza podręcznikiem'):
        kind = 'extra'
    elif t.startswith('pułapka') or t.startswith('pytani') or t.startswith('ciekawostka') or t.startswith('do zapamiętania'):
        kind = 'trap'
    else:
        kind = 'note'
    return f'<aside class="co {kind}">{inner}</aside>'
body = re.sub(r'<blockquote>\s*(.*?)\s*</blockquote>', callout, body, flags=re.S)

# page refs `[s. 47]` -> styled chip
body = re.sub(r'<code>\[s\. ([0-9–\-]+)\]</code>', r'<span class="pg">s.&nbsp;\1</span>', body)

# inline SVG figures so CSS variables recolour them
def inline_svg(mm):
    alt, path = mm.group(2), mm.group(1)
    svg = open(os.path.join(NOTE_DIR, path), encoding='utf-8').read()
    return f'<figure class="fig">{svg}<figcaption>{alt}</figcaption></figure>'
body = re.sub(r'<p><img alt="([^"]*)" src="([^"]+\.svg)" ?/?></p>', lambda mm: inline_svg(type('x', (), {'group': lambda self, i: (mm.group(2), mm.group(1))[i - 1]})()), body)

# table of contents from h2
toc = re.findall(r'<h2 id="([^"]+)">(.*?)</h2>', body)
toc_html = '<nav class="toc"><div class="toc-h">Spis treści</div><ol>' + ''.join(
    f'<li><a href="#{i}">{re.sub(r"<[^>]+>", "", t)}</a></li>' for i, t in toc) + '</ol></nav>'

CSS = open(os.path.join(os.path.dirname(__file__), 'note.css'), encoding='utf-8').read()

def page(theme, for_print):
    toggle = '' if for_print else '''<div class="toggle" role="group" aria-label="Motyw">
<button data-t="jasny" aria-pressed="true">Jasny</button><button data-t="ziemny" aria-pressed="false">Ziemny</button></div>'''
    script = '' if for_print else '''<script>
(function(){var r=document.documentElement,b=document.querySelectorAll('.toggle button');
function set(t){r.setAttribute('data-theme',t);b.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.t===t)});
try{localStorage.setItem('zenit-note-theme',t)}catch(e){}}
var s=null;try{s=localStorage.getItem('zenit-note-theme')}catch(e){}
if(s)set(s);b.forEach(function(x){x.addEventListener('click',function(){set(x.dataset.t)})});})();
</script>'''
    title = H.escape(meta.get('tytul', ''))
    return f'''<!doctype html>
<html lang="pl" data-theme="{theme}" class="{'print' if for_print else 'screen'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title><style>{CSS}</style></head>
<body>
{toggle}
<main>
<header class="cover">
  <div class="kicker">Farmakologia · {H.escape(meta.get('blok', ''))}</div>
  <h1>{title}</h1>
  <div class="src">{H.escape(meta.get('zrodlo', ''))}</div>
  <div class="ver">Notatka ZENIT LABS · wersja {H.escape(meta.get('wersja', ''))}</div>
</header>
{toc_html}
<article>{body}</article>
</main>
{script}
</body></html>'''

base = os.path.splitext(MD)[0]
open(os.path.join(NOTE_DIR, base + '.html'), 'w', encoding='utf-8').write(page('jasny', False))

async def pdfs():
    from playwright.async_api import async_playwright
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        for theme in ['jasny', 'ziemny']:
            tmp = os.path.join(NOTE_DIR, f'.{base}_{theme}.html')
            open(tmp, 'w', encoding='utf-8').write(page(theme, True))
            pg = await b.new_page()
            await pg.goto('file://' + os.path.abspath(tmp))
            await pg.wait_for_timeout(400)
            ink = '#5B6B78' if theme == 'jasny' else '#B9AC93'
            foot = (f'<div style="width:100%;font:8.5px Carlito,sans-serif;color:{ink};padding:0 16mm;display:flex;justify-content:space-between">'
                    f'<span>ZENIT LABS · kursnaldek.pl</span><span>{H.escape(meta.get("tytul",""))} · <span class="pageNumber"></span>/<span class="totalPages"></span></span></div>')
            await pg.pdf(path=os.path.join(NOTE_DIR, f'{base}_{theme}.pdf'), format='A4', print_background=True,
                         display_header_footer=True, header_template='<div></div>', footer_template=foot,
                         margin={'top': '14mm', 'bottom': '16mm', 'left': '0mm', 'right': '0mm'})
            await pg.close(); os.remove(tmp)
        await b.close()
asyncio.run(pdfs())
print('built', base)
