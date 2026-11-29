# Komponenty makiet (HTML) dla dokumentu "Podręcznik Kurs na LDEK"
import itertools
_ids = itertools.count(1)
LOGO = open('/home/claude/podr/logo.svg').read()

def logo(size=28, bg='#173A2A'):
    i = next(_ids)
    s = LOGO.replace('kchir', 'lg%d' % i).replace('{{c.side}}', bg)
    return s.replace('width="28" height="28"', 'width="%d" height="%d"' % (size, size))

def wordmark(bg='#173A2A', muted='#9DB2A3', size=28):
    return ('<div style="display:flex;align-items:center;gap:6px">' + logo(size, bg) +
            '<div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:%.1fpx;line-height:.8;color:%s">Kurs na</span>'
            '<span style="font-size:%.1fpx;font-weight:800;line-height:.75;letter-spacing:-.02em;color:#EFE4C6">LDEK</span></div></div>') % (size * .42, muted, size * .6)

ICON = {
    'pulpit': '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    'book': '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    'podr': '<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',
    'sesja': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'cem': '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    'stat': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    'admin': '<path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/>',
}
def icon(name, color, size=18, sw=2):
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round">%s</svg>' % (size, size, color, sw, ICON[name])

LIGHT = dict(bg='#F7F3E8', surface='#FFFFFF', soft='#EDE6D6', chip='#F1ECDD', line='#CFDBD1', ink='#173A2A', muted='#4A6E52', muted2='#6B7D70',
             primary='#2F5A33', okBg='#E4ECE5', ok='#2F5A33', bad='#8F2F22', badBg='#F3D9D2', side='#173A2A', sideLine='rgba(239,228,198,.10)',
             sideText='#AFC2B3', sideMuted='#9DB2A3', sideActive='#2F5A33', header='#FFFFFF', input='#F1ECDD', hero='#2F5A33', heroText='#D5E0D7', track='#CFDBD1', hl='#FBF0D6')
DARK = dict(bg='#173A2A', surface='#1D4332', soft='#19392A', chip='#19392A', line='#34563D', ink='#EFE4C6', muted='#D6D9BF', muted2='#B3BA97',
            primary='#4A6E52', okBg='#2E5434', ok='#B9C09E', bad='#F2B9AC', badBg='#3A2A22', side='#12301F', sideLine='#34563D',
            sideText='#D6D9BF', sideMuted='#B3BA97', sideActive='rgba(239,228,198,.08)', header='#12301F', input='#19392A', hero='#2A5231', heroText='#D6D9BF', track='#34563D', hl='rgba(233,165,58,.18)')
C = LIGHT

def theme(dark=False):
    global C
    C = DARK if dark else LIGHT

def eb(t, color=None):  # eyebrow
    return '<p class="eb" style="color:%s">%s</p>' % (color or C['muted'], t)

def box(inner, extra='', pad='20px 22px', bg=None, border=True, radius=22):
    return '<div style="background:%s;%sborder-radius:%dpx;padding:%s;display:flex;flex-direction:column;gap:12px;%s">%s</div>' % (
        bg or C['surface'], ('border:1px solid %s;' % C['line']) if border else '', radius, pad, extra, inner)

def hero(text, label='Zapamiętaj', size=17):
    return '<div style="background:%s;border-radius:18px;padding:16px 20px;display:flex;flex-direction:column;gap:6px">%s<p style="margin:0;font-size:%dpx;line-height:1.5;font-weight:700;color:#EFE4C6">%s</p></div>' % (
        C['hero'], eb(label, C['heroText']) if label else '', size, text)

def pill(t, on=False, small=False):
    h = 28 if small else 32
    if on:
        return '<span class="pl" style="height:%dpx;background:%s;color:#EFE4C6;font-weight:700">%s</span>' % (h, C['primary'], t)
    return '<span class="pl" style="height:%dpx;color:%s;font-weight:500">%s</span>' % (h, C['muted'], t)

def seg(items, active, small=False):
    return '<div style="display:inline-flex;gap:2px;padding:3px;border-radius:999px;border:1px solid %s;background:%s;width:fit-content">%s</div>' % (
        C['line'], C['surface'], ''.join(pill(t, i == active, small) for i, t in enumerate(items)))

def chip(t, kind='n'):
    col = {'n': (C['chip'], C['muted']), 'gold': ('#F6E7C4', '#7A4E0E'), 'ok': ('#E4ECE5', '#2F5A33'), 'vio': ('#E7E1F5', '#4B3A7A'), 'bad': ('#F3D9D2', '#8F2F22')}[kind]
    return '<span class="ch" style="background:%s;color:%s">%s</span>' % (col[0], col[1], t)

def btn(t, primary=True, gold=False):
    if gold:
        return '<span class="bt" style="background:#E9A53A;color:#173A2A;border:0">%s</span>' % t
    if primary:
        return '<span class="bt" style="background:%s;color:#EFE4C6;border:0">%s</span>' % (C['primary'], t)
    return '<span class="bt" style="background:transparent;color:%s;border:1px solid %s;font-weight:600">%s</span>' % (C['ink'], C['line'], t)

def bar(p, color=None, h=6):
    color = color or ('#C2553F' if p < 50 else '#E9A53A' if p < 70 else '#2F5A33')
    return '<span style="display:block;height:%dpx;border-radius:999px;background:%s"><span style="display:block;width:%d%%;height:100%%;border-radius:999px;background:%s"></span></span>' % (h, C['track'], p, color)

def mcol(p):
    return C['track'] if p == 0 else '#C2553F' if p < 50 else '#E9A53A' if p < 70 else '#2F5A33'

def opts(items, correct=None, picked=None, size=15):
    out = []
    for i, t in enumerate(items):
        k = 'idle'
        if picked is not None:
            k = 'ok' if i == correct else 'bad' if i == picked else 'idle'
        b = C['ok'] if k == 'ok' else C['bad'] if k == 'bad' else C['line']
        bg = C['okBg'] if k == 'ok' else C['badBg'] if k == 'bad' else C['surface']
        badge = ('background:%s;color:#fff;border:1px solid %s' % (b, b)) if k != 'idle' else ('color:%s;border:1px solid %s' % (C['muted2'], C['line']))
        note = ('<span style="margin-left:auto;font-size:12px;font-weight:700;color:%s">%s</span>' % (b, 'Poprawna' if k == 'ok' else 'Twój wybór')) if k != 'idle' else ''
        out.append('<div style="display:flex;align-items:center;gap:12px;min-height:42px;padding:6px 12px;border-radius:13px;border:1px solid %s;background:%s;font-size:%dpx;line-height:1.35;font-weight:%d;color:%s"><span style="flex:0 0 24px;height:24px;border-radius:50%%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;%s">%s</span>%s%s</div>' % (
            b, bg, size, 700 if k != 'idle' else 400, C['ink'], badge, 'ABCDE'[i], t, note))
    return ''.join(out)

def sidebar(active='Podręcznik'):
    nav = [('pulpit', 'Pulpit'), ('book', 'Moje przedmioty'), ('podr', 'Podręcznik'), ('sesja', 'Sesja nauki'), ('cem', 'Arkusze CEM'), ('stat', 'Postępy')]
    items = ''
    for ic, t in nav:
        on = t == active
        items += '<div style="display:flex;align-items:center;gap:12px;min-height:40px;padding:0 12px;border-radius:13px;font-size:13.5px;font-weight:%d;color:%s;background:%s">%s%s</div>' % (
            700 if on else 500, '#EFE4C6' if on else C['sideText'], C['sideActive'] if on else 'transparent', icon(ic, '#EFE4C6' if on else C['sideMuted'], 17), t)
    return ('<aside style="width:220px;flex:none;background:%s;display:flex;flex-direction:column">'
            '<div style="height:58px;padding:0 18px;display:flex;align-items:center;border-bottom:1px solid %s">%s</div>'
            '<div style="padding:14px 16px;display:flex;gap:10px;align-items:center;border-bottom:1px solid %s"><span style="width:36px;height:36px;border-radius:50%%;background:#2F5A33;color:#EFE4C6;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800">MK</span><span style="display:flex;flex-direction:column"><span style="font-size:13px;font-weight:700;color:#EFE4C6">Miłosz Krysiak</span><span style="font-size:11.5px;color:%s">LDEK · seria 12 dni</span></span></div>'
            '<nav style="padding:12px 8px;display:flex;flex-direction:column;gap:3px">%s</nav>'
            '<div style="margin:6px 14px;padding:14px;border-radius:13px;border:1px solid %s;display:flex;flex-direction:column;gap:6px"><span class="eb" style="color:%s">Do egzaminu</span><span style="font-size:26px;font-weight:800;color:#EFE4C6;letter-spacing:-.03em">79 dni</span><span style="font-size:11.5px;color:%s">LDEK · sesja zimowa 2027</span></div></aside>') % (
        C['side'], C['sideLine'], wordmark(C['side'], C['sideMuted']), C['sideLine'], C['sideMuted'], items, C['sideLine'], C['sideMuted'], C['sideMuted'])

def searchbar(text='', focus=False, w=440, placeholder='Szukaj: hasło, objaw, „X czy Y”, dawka…'):
    t = ('<span style="font-size:14px;font-weight:600;color:%s">%s<span style="display:inline-block;width:1.5px;height:16px;background:%s;vertical-align:-3px;margin-left:1px"></span></span>' % (C['ink'], text, C['ink'])) if text else '<span style="font-size:13.5px;color:%s">%s</span>' % (C['muted2'], placeholder)
    return '<div style="display:flex;align-items:center;gap:10px;height:40px;width:%dpx;padding:0 10px 0 14px;border-radius:999px;border:2px solid %s;background:%s;box-sizing:border-box">%s<span style="flex:1">%s</span><span style="font-size:10.5px;font-weight:700;color:%s;border:1px solid %s;border-radius:6px;padding:1px 6px">Ctrl K</span></div>' % (
        w, '#E9A53A' if focus else C['line'], C['input'], icon('search', C['muted'], 17, 2.2), t, C['muted'], C['line'])

def header(crumbs, search='', focus=False, right=''):
    cr = ''.join(('<span style="color:%s">›</span>' % C['muted2'] if i else '') + '<span style="color:%s;font-weight:%d">%s</span>' % (C['ink'] if i == len(crumbs) - 1 else C['muted'], 600 if i == len(crumbs) - 1 else 500, c) for i, c in enumerate(crumbs))
    return '<header style="height:58px;flex:none;background:%s;border-bottom:1px solid %s;padding:0 26px;display:flex;align-items:center;justify-content:space-between;gap:16px"><nav style="display:flex;gap:6px;font-size:12.5px;align-items:center">%s</nav>%s<div style="display:flex;gap:8px">%s</div></header>' % (
        C['header'], C['line'], cr, searchbar(search, focus), right or btn('Tryb skupienia', False))

def subnav(active=0):
    return '<div style="padding:12px 26px 0;display:flex;justify-content:space-between;align-items:center">%s<span style="font-size:11.5px;color:%s">%s</span></div>' % (
        seg(['Szukaj', 'Spis treści', 'Rozdział', 'Mapa stomatologii'], active), C['muted2'], 'Chirurgia stomatologiczna · 25 pytań na LDEK')

def app(main, crumbs=('LDEK', 'Chirurgia stomatologiczna', 'Podręcznik'), search='', focus=False, nav=True, sub=None, w=1280, h=780, side=True, overlay='', right=''):
    body = ('<div style="flex:1;min-width:0;display:flex;flex-direction:column;position:relative">' + header(list(crumbs), search, focus, right) +
            (subnav(sub) if sub is not None else '') + '<main style="flex:1;padding:18px 26px 20px;overflow:hidden;display:flex;flex-direction:column;gap:16px">' + main + '</main>' + overlay + '</div>')
    return '<div class="app" style="width:%dpx;height:%dpx;background:%s">%s%s</div>' % (w, h, C['bg'], sidebar() if side else '', body)

def phone(inner, h=800):
    return ('<div class="phone" style="width:390px;height:%dpx;background:%s"><div style="height:44px;display:flex;justify-content:space-between;align-items:center;padding:0 22px;font-size:13px;font-weight:700;color:%s"><span>9:41</span><span>●●● ▮</span></div>%s</div>') % (h, C['bg'], C['ink'], inner)

# rycina żuchwy
HS = [
    ('lingula', 428, 222, 'Języczek żuchwy', 412, 196, 'end'),
    ('foramen', 446, 238, 'Otwór żuchwy', 466, 264, 'start'),
    ('ian', 458, 120, 'N. zębodołowy dolny', 474, 112, 'start'),
    ('lingual', 420, 150, 'N. językowy', 404, 136, 'end'),
    ('buccal', 372, 186, 'N. policzkowy', 356, 170, 'end'),
    ('parotid', 572, 230, 'Ślinianka przyuszna i n. VII', 572, 318, 'middle'),
    ('occl', 140, 208, 'Płaszczyzna zgryzu', 70, 196, 'start'),
]
MAND = ('<path d="M560 150 Q610 160 612 215 Q610 280 565 300 Q535 300 528 260 L530 170 Q540 150 560 150 Z" fill="#F6E7C4" stroke="#C9A96A" stroke-width="1.5"/>'
        '<path d="M548 190 q14 8 30 4 M550 225 q18 6 34 0 M548 258 q14 -2 26 -10" fill="none" stroke="#B7791F" stroke-width="1.6" stroke-dasharray="3 3"/>'
        '<path d="M40 268 Q42 252 60 250 L362 250 L366 92 Q368 58 378 52 L392 54 Q404 70 410 98 Q430 118 456 110 Q476 98 488 64 Q494 46 512 46 Q530 48 530 66 L522 132 L514 320 Q508 360 474 372 L80 372 Q46 368 40 340 Z" fill="#EFE6D2" stroke="#173A2A" stroke-width="2.2" stroke-linejoin="round"/>'
        '<g fill="#FFFFFF" stroke="#173A2A" stroke-width="1.6"><rect x="62" y="214" width="40" height="40" rx="10"/><rect x="106" y="212" width="42" height="42" rx="10"/><rect x="152" y="210" width="50" height="44" rx="12"/><rect x="206" y="208" width="54" height="46" rx="12"/><rect x="264" y="208" width="56" height="46" rx="12"/></g>'
        '<line x1="30" y1="208" x2="540" y2="208" stroke="#4A6E52" stroke-width="1.4" stroke-dasharray="6 5"/>'
        '<ellipse cx="434" cy="205" rx="40" ry="66" fill="#2F5A33" fill-opacity="0.07" stroke="#2F5A33" stroke-opacity="0.25" stroke-dasharray="4 4"/>'
        '<ellipse cx="444" cy="236" rx="11" ry="15" fill="#173A2A"/><path d="M420 236 L436 214 L440 238 Z" fill="#D9CBA8" stroke="#173A2A" stroke-width="1.5" stroke-linejoin="round"/>'
        '<path d="M470 20 Q462 120 446 228" fill="none" stroke="#E9A53A" stroke-width="4" stroke-linecap="round"/>'
        '<path d="M444 244 Q420 300 300 318 Q180 330 110 324" fill="none" stroke="#E9A53A" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/>'
        '<path d="M490 20 Q470 110 420 150 Q370 200 330 290" fill="none" stroke="#2F5A33" stroke-width="3.4" stroke-linecap="round"/>'
        '<path d="M436 20 Q420 120 374 182 Q340 214 296 230" fill="none" stroke="#8F2F22" stroke-width="2.6" stroke-linecap="round"/>'
        '<text x="626" y="392" text-anchor="end" font-family="Hanken Grotesk" font-size="11" font-weight="700" fill="#173A2A" fill-opacity="0.35">© Kurs na LDEK · rycina własna</text>')
NEEDLE = {
    'ok': '<line x1="40" y1="120" x2="424" y2="200" stroke="#173A2A" stroke-width="3" stroke-linecap="round"/><circle cx="424" cy="200" r="7" fill="#E9A53A" stroke="#173A2A" stroke-width="2"/>',
    'back': '<line x1="40" y1="120" x2="556" y2="214" stroke="#8F2F22" stroke-width="3" stroke-linecap="round"/><circle cx="556" cy="214" r="9" fill="#F3D9D2" stroke="#8F2F22" stroke-width="2.4"/>',
    'low': '<line x1="40" y1="190" x2="424" y2="276" stroke="#8F2F22" stroke-width="3" stroke-linecap="round"/><circle cx="424" cy="276" r="9" fill="#F3D9D2" stroke="#8F2F22" stroke-width="2.4"/>',
    None: ''
}
def figure(width=600, mode='podpisy', needle='ok', sel=None, solved=0, quiz_wrong=None):
    h = width * 400 / 640
    out = '<div style="position:relative;width:%dpx;height:%dpx;border-radius:12px;overflow:hidden;background:#FBF8F0;flex:none"><svg viewBox="0 0 640 400" style="position:absolute;inset:0;width:100%%;height:100%%">%s%s</svg>' % (width, h, MAND, NEEDLE[needle])
    for i, (hid, x, y, lab, lx, ly, a) in enumerate(HS):
        on = (sel == hid) or (mode == 'quiz' and i < solved)
        wrong = quiz_wrong == hid
        bgc = '#E9A53A' if on else ('#F3D9D2' if wrong else '#FFFFFF')
        num = '' if mode == 'quiz' else str(i + 1)
        out += '<span style="position:absolute;left:%.2f%%;top:%.2f%%;transform:translate(-50%%,-50%%);width:22px;height:22px;border-radius:50%%;border:2px solid #173A2A;background:%s;color:#173A2A;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.18)">%s</span>' % (x / 6.4, y / 4, bgc, num)
        show = mode == 'podpisy' or (mode == 'odkrywaj' and sel == hid) or (mode == 'quiz' and i < solved)
        if show:
            tx = {'end': 'translate(-100%,-50%)', 'middle': 'translate(-50%,-50%)', 'start': 'translate(0,-50%)'}[a]
            out += '<span style="position:absolute;left:%.2f%%;top:%.2f%%;transform:%s;padding:2px 7px;border-radius:7px;background:rgba(255,255,255,.93);border:1px solid #CFDBD1;color:#173A2A;font-size:%.1fpx;font-weight:700;white-space:nowrap">%s</span>' % (lx / 6.4, ly / 4, tx, max(9.5, width / 52), lab)
    return out + '</div>'

def dots(n):
    return '<span style="color:#E9A53A;font-weight:800;letter-spacing:2px">%s</span>' % ('●' * n)

def toast(t):
    return '<div style="position:absolute;left:50%%;bottom:22px;transform:translateX(-50%%);background:#173A2A;color:#EFE4C6;padding:12px 20px;border-radius:999px;font-size:13.5px;font-weight:600;box-shadow:0 12px 30px rgba(0,0,0,.25);white-space:nowrap">%s</div>' % t

def note(t, kind='gold'):
    col = {'gold': ('#E9A53A', C['soft']), 'bad': (C['bad'], C['badBg']), 'ok': (C['primary'], C['okBg'])}[kind]
    return '<div style="border-left:4px solid %s;background:%s;border-radius:0 14px 14px 0;padding:12px 16px;font-size:14.5px;line-height:1.55;color:%s">%s</div>' % (col[0], col[1], C['ink'], t)

def term(t):
    return '<span style="font-weight:700;text-decoration:underline;text-decoration-color:#E9A53A;text-decoration-thickness:2px;text-underline-offset:4px">%s</span>' % t
