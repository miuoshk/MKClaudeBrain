"""Przestawia mapę ciała i atlas na identyfikację Kurs na LDEK.
Chrome (nagłówek, panel, przyciski) idzie za motywem: aplikacji (ciemna zieleń) albo jasny (krem).
Plansza z ryciną (--d-*) jest zawsze biała, niezależnie od motywu (zasada z prezentacji: rycina = białe tło).
Fonty: DM Serif Display (tytuły, tylko 400) + DM Sans (reszta; DM Mono wycofane)."""
import re, sys

FONTS = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display'
         '&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap">')

FONT_VARS = ('--f-disp:"DM Serif Display",Georgia,"Times New Roman",serif;\n'
             '  --f-body:"DM Sans","Segoe UI",system-ui,sans-serif;\n'
             '  --f-mono:"DM Sans","Segoe UI",system-ui,sans-serif;\n')

# chrome — jasny (krem, jak jasne slajdy) i aplikacji (ciemna zieleń)
LIGHT = ('--bg:#F4F0E8; --panel:#FFFFFF; --ink:#002A27; --muted:#5E776E; --line:#DDD5C4; --soft:#ECE6D8;\n'
         '  --accent:#002A27; --accent-ink:#F4F0E8; --link:#2B6157; --gold:#C9A84C;\n'
         '  --ok:#2E6B4F; --bad:#A8432A; --warn:#8A6A1C; --b:#7A5C14; --b-bg:#F3E7C4;\n')
DARK = ('--bg:#002A27; --panel:#0A2322; --ink:#E8E0D0; --muted:#A6B9AB; --line:#1E4541; --soft:#163B39;\n'
        '  --accent:#C9A84C; --accent-ink:#241A05; --link:#D9B45B; --gold:#C9A84C;\n'
        '  --ok:#7FD6B4; --bad:#F19A90; --warn:#EED9A0; --b:#D9B45B; --b-bg:#2A3A27;\n')

# plansza z ryciną — stała, biała
PLATE = ('--d-bg:#FFFFFF; --d-ink:#002A27; --d-ink2:#367368; --d-cap:#647E75;\n'
         '  --d-cell:#E4EEEA; --d-cell-hi:#F2F7F5; --d-cell2:#F1E6D6; --d-cell2-hi:#F8F1E6;\n'
         '  --d-mem:#9DB5AB; --d-ves:#EFDDA9; --d-ves-hi:#F8EED3; --d-ves-line:#B08E3A;\n'
         '  --d-na:#D9663F; --d-na-line:#A8432A; --d-mito:#E8D7EE; --d-mito-line:#9A74AD;\n'
         '  --d-enz:#367368; --d-trans:#0F7B84; --d-rec-a1:#B03A2E; --d-rec-a2:#8A3A6B; --d-rec-b:#1F5F8B; --d-rec-b2:#5A7FB0;\n'
         '  --d-inhib:#8A3A6B; --d-hit:#C9A84C; --d-hit-line:#8A6A1C; --d-on:#FFFFFF;\n')

# atlas: kolory rodzajów celów i działań zostają semantyczne; tylko „stoma” na sage
ATLAS_LIGHT_EXTRA = '  --stoma:#E4EEEA; --stoma-line:#367368;\n'
ATLAS_DARK_EXTRA = '  --stoma:#0F3A35; --stoma-line:#367368;\n'

THEME_JS = ('<script>try{var t=localStorage.getItem("kn-theme");document.documentElement.dataset.theme=t||"dark"}'
            'catch(e){document.documentElement.dataset.theme="dark"}</script>\n')

BRAND_CSS = """
/* identyfikacja Kurs na LDEK */
body{font-feature-settings:"tnum" 0;-webkit-font-smoothing:antialiased;font-synthesis:none}
h1{letter-spacing:0}
.eyebrow{font:600 .68rem var(--f-body);letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.themeb{border:1px solid var(--line);background:var(--panel);border-radius:999px;padding:6px 12px;cursor:pointer;font-size:.85rem;color:var(--muted)}
.themeb:hover{color:var(--ink);border-color:var(--gold)}
:root[data-theme="dark"] header,:root[data-theme="dark"] .top{border-bottom-color:var(--line)}
"""

def fix_disp_weights(s):
    # DM Serif Display ma tylko 400 — bez sztucznego pogrubienia
    return re.sub(r'font:\s*(\d{3})\s+([^;{}]*var\(--f-disp\))', r'font:400 \2', s)

def common(s):
    s = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?[^"]*">', FONTS, s, count=1)
    s = fix_disp_weights(s)
    return s

def tokens_block(light, dark, extra_l='', extra_d='', plate=True):
    p = PLATE if plate else ''
    return (':root{\n  ' + light + extra_l + '  ' + FONT_VARS + ('  ' + p if p else '') + '  color-scheme:light;\n}\n'
            '@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){\n  ' + dark + extra_d + '  color-scheme:dark}}\n'
            ':root[data-theme="dark"]{\n  ' + dark + extra_d + '  color-scheme:dark}\n')

def patch_map(path):
    s = open(path, encoding='utf-8').read()
    s = common(s)
    # zastąp blok :root … :root[data-theme="dark"]{…} (do komentarza o podglądzie Studio)
    s = re.sub(r':root\{.*?(?=/\* podgląd motywu)', tokens_block(LIGHT, DARK), s, count=1, flags=re.S)
    # obrys podświetlenia ciemniejszym złotem (kontrast na bieli)
    s = s.replace('.hs.ov .ov-f{fill:var(--d-hit);fill-opacity:0;stroke:var(--d-hit);',
                  '.hs.ov .ov-f{fill:var(--d-hit);fill-opacity:0;stroke:var(--d-hit-line);')
    s = s.replace('.hs.ov.hit .ov-f{fill:var(--d-hit);fill-opacity:.42;stroke:var(--d-hit);',
                  '.hs.ov.hit .ov-f{fill:var(--d-hit);fill-opacity:.42;stroke:var(--d-hit-line);')
    s = s.replace('.crumbs button{border:0;background:none;padding:2px 6px;border-radius:4px;cursor:pointer;color:var(--accent);',
                  '.crumbs button{border:0;background:none;padding:2px 6px;border-radius:4px;cursor:pointer;color:var(--link);')
    s = s.replace('.schem button[aria-pressed="true"]{border-color:var(--accent);color:var(--accent);',
                  '.schem button[aria-pressed="true"]{border-color:var(--gold);color:var(--ink);')
    s = s.replace('.btn{border:1px solid var(--accent);color:var(--accent);', '.btn{border:1px solid var(--gold);color:var(--ink);')
    s = s.replace('.btn:hover{background:var(--accent);color:var(--accent-ink)}', '.btn:hover{background:var(--gold);color:#241A05}')
    s = s.replace('.chip.B{border-color:var(--b);color:var(--b)}', '.chip.B{border-color:var(--gold);color:var(--b)}')
    s = s.replace('.place:hover{border-color:var(--accent)}', '.place:hover{border-color:var(--gold)}')
    s = s.replace('#stage .err{padding:24px;color:var(--ink-2,#555)}', '#stage .err{padding:24px;color:var(--d-ink2)}')
    # stała rama planszy (biała karta z ryciną w ciemnym chrome)
    s = s.replace('.stage{position:relative;touch-action:none;cursor:grab;background:var(--d-bg)}',
                  '.stage{position:relative;touch-action:none;cursor:grab;background:var(--d-bg);color:var(--d-ink)}')
    s = s.replace('</style><style>', BRAND_CSS + '</style><style>', 1)
    s = s.replace('<div><h1>Mapa ciała</h1><div class="sub" id="stat">FARMAKOLOGIA · MAPA CIAŁA</div></div>',
                  '<div><div class="eyebrow">Kurs na LDEK · Farmakologia</div><h1>Mapa ciała</h1><div class="sub" id="stat">FARMAKOLOGIA · MAPA CIAŁA</div></div>')
    s = s.replace('    <button data-m="studio" aria-pressed="false">Studio</button>\n  </div>',
                  '    <button data-m="studio" aria-pressed="false">Studio</button>\n  </div>\n'
                  '  <button class="themeb" id="themeb" type="button" aria-label="Przełącz motyw">Motyw jasny</button>')
    s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + THEME_JS, 1)
    s = s.replace('__JS__', THEME_TOGGLE + '__JS__')
    open(path, 'w', encoding='utf-8').write(s)

THEME_TOGGLE = """<script>(function(){const b=document.getElementById('themeb');if(!b)return;
const lab=()=>{b.textContent=document.documentElement.dataset.theme==='light'?'Motyw aplikacji':'Motyw jasny'};lab();
b.addEventListener('click',()=>{const r=document.documentElement;r.dataset.theme=r.dataset.theme==='light'?'dark':'light';
try{localStorage.setItem('kn-theme',r.dataset.theme)}catch(e){}lab()})})();</script>
"""

def patch_atlas(head):
    s = open(head, encoding='utf-8').read()
    s = common(s)
    m = re.search(r':root\{.*?--t-gpcr:[^\n]*\n\s*(--a-ago:[^\n]*)\n', s, re.S)
    tl = re.search(r'(--t-gpcr:[^\n]*)\n', s).group(1); al = m.group(1)
    dm = re.search(r'@media \(prefers-color-scheme: dark\)\{:root:not\(\[data-theme="light"\]\)\{.*?(--t-gpcr:[^\n]*)\n\s*(--a-ago:[^\n]*)\n', s, re.S)
    td, ad = dm.group(1), dm.group(2)
    blk = tokens_block(LIGHT, DARK, '  ' + tl + '\n  ' + al + '\n' + ATLAS_LIGHT_EXTRA + '  --r:6px;\n',
                       '  ' + td + '\n  ' + ad + '\n' + ATLAS_DARK_EXTRA, plate=False)
    s = re.sub(r':root\{.*?:root\[data-theme="dark"\]\{.*?\}\n', blk, s, count=1, flags=re.S)
    s = s.replace('.letter{font:400 1.2rem var(--f-disp);color:var(--accent);', '.letter{font:400 1.3rem var(--f-disp);color:var(--gold);')
    s = s.replace('.tog input{accent-color:var(--b)}', '.tog input{accent-color:var(--gold)}')
    s = s.replace('</style>', BRAND_CSS + '</style>', 1)
    s = THEME_JS + s
    s = s.replace('<div class="brand">\n    <h1>Atlas celów i leków</h1>\n    <span class="stats" id="stats"></span>',
                  '<div class="brand">\n    <div style="flex-basis:100%" class="eyebrow">Kurs na LDEK · Farmakologia</div>\n    <h1>Atlas celów i leków</h1>\n    <span class="stats" id="stats"></span>\n    <button class="themeb" id="themeb" type="button" aria-label="Przełącz motyw" style="margin-left:auto">Motyw jasny</button>')
    s = s.rstrip('\n') + '\n' + THEME_TOGGLE
    open(head, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    kind, path = sys.argv[1], sys.argv[2]
    {'map': patch_map, 'atlas': patch_atlas}[kind](path)
    print('ok', kind, path)
