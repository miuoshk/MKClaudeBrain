# Generator artboardów: Hasła w Atlasie (Kurs na LDEK). Tokeny z systemu "Kurs na LDEK".
import json, os
ROOT = '/home/claude/hasla-mock/root/project/'
os.makedirs(ROOT, exist_ok=True)
G, P, C, SOFT, LINE = '#002A27', '#0A2322', '#051615', '#163B39', '#1E4541'
INK, MUTED, GOLDINK, GOLD, ONACT = '#E8E0D0', '#A6B9AB', '#D9B45B', '#C9A84C', '#241A05'
BADGE, OK, BAD, SAGE = '#2A3A27', '#7FD6B4', '#F19A90', '#367368'
SERIF = "'DM Serif Display', Georgia, serif"
SANS = "'DM Sans', 'Segoe UI', system-ui, sans-serif"
FONTS = 'https://fonts.googleapis.com/css2?family=DM+Serif+Display&amp;family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&amp;display=swap'
MARK = 'M810.61,809.69l-31.31-35.58c-8.42-9.56-15.78-19.99-21.87-30.98l-2.8-5.06-26.7,57.73.87,1.09c2.3,2.88,4.62,5.64,6.88,8.22l31.33,35.6c49.4,56.15,75.89,126.86,74.6,199.12v.42c-.16,8.61-.31,17.52.12,26.25l.55,51.18c.08,7.54,6.98,13.44,15.71,13.44,6.06,0,11.45-2.96,14.08-7.72l4.91-8.9c6.52-11.83,11.04-24.23,13.44-36.85,7.21-38.01,7.19-75.03-.07-110.04-11.95-57.58-39.53-112.19-79.76-157.92ZM737.31,652.23l60.2,27.24-88.85-182.21-88.84,182.18,60.27-27.23.82,10.68c-.08,40.39-15.31,79.88-42.88,111.2l-31.31,35.58c-40.23,45.73-67.82,100.34-79.76,157.92-7.25,35-7.27,72.03-.07,110.04,2.4,12.62,6.93,25.02,13.45,36.86l4.91,8.89c2.63,4.76,8.02,7.72,14.08,7.72,8.73,0,15.63-5.91,15.71-13.45l.55-51.01c.44-8.91.28-17.82.14-26.44v-.41c-1.3-72.26,25.2-142.97,74.59-199.11l31.33-35.6c35.29-40.11,54.77-90.61,54.85-142.19l.82-10.67ZM708.66,122.15c-323.92,0-586.52,262.59-586.52,586.52s262.59,586.52,586.52,586.52,586.52-262.59,586.52-586.52S1032.58,122.15,708.66,122.15ZM708.66,242.43c33.78,0,61.16,27.38,61.16,61.16s-27.38,61.16-61.16,61.16-61.16-27.38-61.16-61.16,27.38-61.16,61.16-61.16ZM914.93,1135.06c-18.52,28.61-40.14,39.83-60.05,39.83-29.74,0-55.71-24.99-61.96-54.43-9.9-46.29-34.84-207.63-84.26-208.58-49.42.95-74.35,162.29-84.26,208.58-6.25,29.43-32.22,54.43-61.96,54.43-19.93,0-41.54-11.21-60.05-39.83-94.7-146.4-36.7-257.81-47.56-327.17-11.23-71.95-80.73-122.47-77.81-235.44,2.57-96.73,52.79-194.76,170.99-194.76,79.75,0,99.29,37.05,160.65,37.05s80.9-37.05,160.65-37.05c118.21,0,168.42,98.03,170.99,194.76,2.92,112.97-66.58,163.5-77.8,235.44-10.88,69.36,47.12,180.78-47.56,327.17Z'
IC = {
 'grid': '<rect x="3" y="3" width="7" height="9" rx="1"></rect><rect x="14" y="3" width="7" height="5" rx="1"></rect><rect x="14" y="12" width="7" height="9" rx="1"></rect><rect x="3" y="16" width="7" height="5" rx="1"></rect>',
 'book': '<path d="M12 7v14"></path><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"></path>',
 'chart': '<path d="M3 3v16a2 2 0 0 0 2 2h16"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path>',
 'award': '<circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>',
 'gear': '<circle cx="12" cy="12" r="3"></circle><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"></path>',
 'search': '<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path>',
 'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>',
 'left': '<path d="m15 18-6-6 6-6"></path>',
 'right': '<path d="m9 18 6-6-6-6"></path>',
 'arrow': '<path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path>',
 'cards': '<rect x="3" y="7" width="14" height="14" rx="2"></rect><path d="M7 3h12a2 2 0 0 1 2 2v12"></path>',
 'check': '<path d="M20 6 9 17l-5-5"></path>',
 'x': '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
 'list': '<path d="M9 6h12M9 12h12M9 18h12"></path><path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"></path>',
 'menu': '<path d="M4 6h16M4 12h16M4 18h16"></path>',
 'image': '<rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"></path>',
}
def ic(n, s=18, c='currentColor'):
    return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width: %dpx; height: %dpx; flex-shrink: 0">%s</svg>' % (c, s, s, IC[n])
def dot(): return '<span role="img" aria-label="często pytane" style="width: 10px; height: 10px; border-radius: 999px; background: %s; flex-shrink: 0; display: inline-block"></span>' % GOLD
def eyebrow(t, mt=0): return '<div style="font-size: 11px; line-height: 16px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: %s; margin-top: %dpx">%s</div>' % (GOLDINK, mt, t)
def chip(t, bg=SOFT, col=INK): return '<span style="display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 10px; border-radius: 6px; background: %s; color: %s; font-size: 13px; line-height: 20px; white-space: nowrap">%s</span>' % (bg, col, t)
def kbd(t): return '<span style="display: inline-flex; align-items: center; height: 22px; padding: 0 7px; border: 1px solid %s; border-radius: 6px; font-size: 12px; line-height: 16px; color: %s; white-space: nowrap">%s</span>' % (LINE, MUTED, t)
def btn(t, primary=False, icon=None, w=None):
    st = 'display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 44px; padding: 0 18px; border-radius: 10px; font-family: inherit; font-size: 14px; line-height: 20px; font-weight: 600; cursor: pointer; white-space: nowrap; '
    st += ('background: %s; color: %s; border: 1px solid %s' % (GOLD, ONACT, GOLD)) if primary else ('background: transparent; color: %s; border: 1px solid %s' % (INK, LINE))
    if w: st += '; width: %s' % w
    return '<button type="button" style="%s">%s%s</button>' % (st, ic(icon, 16) if icon else '', t)

def nav(active='Moje przedmioty'):
    items = [('grid', 'Pulpit'), ('book', 'Moje przedmioty'), ('chart', 'Statystyki'), ('award', 'Osiągnięcia'), ('gear', 'Ustawienia')]
    h = '<nav aria-label="Nawigacja główna" style="width: 260px; flex-shrink: 0; box-sizing: border-box; background: %s; border-right: 1px solid %s; display: flex; flex-direction: column">' % (C, LINE)
    h += '<div style="height: 52px; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; gap: 10px; border-bottom: 1px solid %s"><svg role="img" aria-label="Kurs na LDEK" viewBox="122.14 122.14 1173.04 1173.04" fill="%s" style="width: 26px; height: 26px; flex-shrink: 0"><path d="%s"></path></svg><span style="font-family: %s; font-size: 17px; line-height: 20px; color: #FFFFFF">Kurs na <span style="color: %s">LDEK</span></span></div>' % (LINE, GOLD, MARK, SERIF, GOLDINK)
    h += '<div style="padding: 16px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid %s"><div aria-hidden="true" style="width: 36px; height: 36px; border-radius: 999px; background: %s; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; color: %s">MK</div><div style="display: flex; flex-direction: column"><span style="font-size: 15px; line-height: 22px">Miłosz Krysiak</span><span style="font-size: 13px; line-height: 20px; color: %s">Rok 3 · Stomatologia</span></div></div>' % (LINE, SOFT, GOLDINK, MUTED)
    h += '<div style="padding: 16px 10px; display: flex; flex-direction: column; gap: 4px">'
    for i, t in items:
        on = t == active
        h += '<a href="#" style="height: 44px; box-sizing: border-box; padding: 0 12px; border-radius: 10px; display: flex; align-items: center; gap: 12px; font-size: 15px; line-height: 22px; color: %s; background: %s">%s<span>%s</span></a>' % (GOLDINK if on else MUTED, 'rgba(201,168,76,0.12)' if on else 'transparent', ic(i, 19), t)
    return h + '</div></nav>'

def topbar(crumbs):
    h = '<header style="height: 52px; flex-shrink: 0; box-sizing: border-box; padding: 0 28px; display: flex; align-items: center; gap: 12px; background: %s; border-bottom: 1px solid %s">' % (C, LINE)
    h += '<button type="button" aria-label="Wstecz" style="width: 44px; height: 44px; margin-left: -12px; background: transparent; border: 0; color: %s; display: flex; align-items: center; justify-content: center; cursor: pointer">%s</button>' % (MUTED, ic('left', 18))
    h += '<nav aria-label="Okruszki" style="display: flex; align-items: center; gap: 8px; font-size: 15px; line-height: 22px; color: %s">' % MUTED
    for k, c in enumerate(crumbs):
        if k: h += ic('right', 14)
        h += '<a href="#" style="color: %s">%s</a>' % (INK if k == len(crumbs) - 1 else MUTED, c)
    h += '</nav><div style="flex: 1"></div>'
    h += '<button type="button" style="width: 236px; height: 36px; box-sizing: border-box; padding: 0 10px 0 12px; display: flex; align-items: center; gap: 8px; background: %s; border: 1px solid %s; border-radius: 10px; color: %s; font-family: inherit; font-size: 14px; line-height: 20px; cursor: pointer">%s<span style="flex: 1; text-align: left">Szukaj hasła, leku…</span>%s</button>' % (P, LINE, MUTED, ic('search', 16), kbd('Ctrl+K'))
    h += '<button type="button" aria-label="Powiadomienia" style="width: 44px; height: 44px; background: transparent; border: 0; color: %s; display: flex; align-items: center; justify-content: center; cursor: pointer">%s</button></header>' % (MUTED, ic('bell', 18))
    return h

def hub(active='Atlas'):
    h = '<h1 style="margin: 0; font-family: %s; font-weight: 400; font-size: 32px; line-height: 38px">Periodontologia</h1>' % SERIF
    h += '<div role="tablist" style="display: flex; gap: 28px; margin-top: 14px; border-bottom: 1px solid %s">' % LINE
    for t in ['Karty do nauki', 'Atlas', 'Notatki', 'Testy']:
        on = t == active
        h += '<a href="#" role="tab" aria-selected="%s" style="height: 44px; box-sizing: border-box; display: flex; align-items: center; font-size: 15px; line-height: 22px; color: %s; border-bottom: 2px solid %s">%s</a>' % ('true' if on else 'false', INK if on else MUTED, GOLD if on else 'transparent', t)
    return h + '</div>'

ROWS = [('Krwawienie przy zgłębnikowaniu BoP', 'BoP · Bleeding on Probing', 'wskaźnik', 1, 4), ('Wskaźnik płytki powierzchni stycznych API', 'API · wskaźnik Langego', 'wskaźnik', 1, 5), ('Wskaźnik płytki PCR wg O’Leary’ego', 'PCR · Plaque Control Record', 'wskaźnik', 0, 1), ('Wskaźnik dziąsłowy GI', 'GI · Gingival Index', 'wskaźnik', 0, 3), ('Głębokość sondowania PD', 'PD · PPD · głębokość kieszonki', 'pomiar', 1, 5), ('Kliniczna utrata przyczepu CAL', 'CAL · utrata przyczepu', 'pomiar', 1, 6), ('Kieszonka dziąsłowa (rzekoma)', 'kieszonka rzekoma', 'objaw', 1, 3), ('Kieszonka przyzębna', 'nadzębodołowa · podzębodołowa', 'objaw', 1, 3), ('Klasyfikacja recesji wg Cairo', 'RT1 · RT2 · RT3', 'klasyfikacja', 0, 1)]
TOPICS = [('1', 'Anatomia i fizjologia przyzębia', ''), ('2', 'Etiopatogeneza chorób przyzębia', ''), ('3', 'Epidemiologia', ''), ('4', 'Diagnostyka i klasyfikacja', ''), ('5', 'Kliniczne badanie periodontologiczne', '61'), ('6', 'Diagnostyka obrazowa', ''), ('7', 'Profilaktyka', ''), ('8', 'Leczenie niechirurgiczne', '')]

def atlas_body():
    h = '<div style="padding: 28px 40px 0 40px; display: flex; flex-direction: column">' + hub('Atlas')
    h += '<div style="display: flex; align-items: center; gap: 16px; margin-top: 24px"><div style="flex: 1; height: 44px; box-sizing: border-box; padding: 0 14px; display: flex; align-items: center; gap: 10px; background: %s; border: 1px solid %s; border-radius: 10px; color: %s">%s<label for="q" style="position: absolute; width: 1px; height: 1px; overflow: hidden">Szukaj hasła</label><input id="q" type="text" placeholder="Szukaj hasła w periodontologii: skrót, nazwa, eponim" style="flex: 1; background: transparent; border: 0; outline: 0; color: %s; font-family: inherit; font-size: 15px; line-height: 22px"></div><span style="font-size: 13px; line-height: 20px; color: %s; white-space: nowrap">61 haseł w temacie</span></div>' % (P, LINE, MUTED, ic('search', 17), INK, MUTED)
    h += '<div style="display: flex; gap: 8px; margin-top: 16px; flex-wrap: wrap">'
    for k, t in enumerate(['Wszystkie', 'Wskaźniki', 'Pomiary', 'Klasyfikacje', 'Objawy', 'Narzędzia', 'Pojęcia']):
        h += '<button type="button" aria-pressed="%s" style="height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid %s; background: %s; color: %s; font-family: inherit; font-size: 13px; line-height: 20px; cursor: pointer">%s</button>' % ('true' if k == 0 else 'false', INK if k == 0 else LINE, SOFT if k == 0 else 'transparent', INK if k == 0 else MUTED, t)
    h += '<button type="button" aria-pressed="false" style="height: 34px; padding: 0 14px; border-radius: 999px; border: 1px solid %s; background: transparent; color: %s; font-family: inherit; font-size: 13px; line-height: 20px; cursor: pointer; display: inline-flex; align-items: center; gap: 8px">%sTylko często pytane</button></div>' % (LINE, MUTED, dot())
    h += '<div style="display: flex; gap: 32px; margin-top: 20px">'
    h += '<div style="width: 300px; flex-shrink: 0; display: flex; flex-direction: column; gap: 2px">' + eyebrow('Tematy') + '<div style="height: 8px"></div>'
    for n, t, cnt in TOPICS:
        on = n == '5'
        h += '<a href="#" style="min-height: 44px; box-sizing: border-box; padding: 8px 12px; border-radius: 10px; display: flex; align-items: center; gap: 10px; font-size: 14px; line-height: 20px; background: %s; color: %s"><span style="width: 18px; color: %s; font-variant-numeric: tabular-nums">%s</span><span style="flex: 1">%s</span><span style="font-size: 13px; color: %s">%s</span></a>' % (SOFT if on else 'transparent', INK if on else MUTED, MUTED, n, t, MUTED, cnt)
    h += '</div><div style="flex: 1; display: flex; flex-direction: column">'
    h += '<div style="display: flex; align-items: center; height: 28px; padding: 0 16px; font-size: 13px; line-height: 20px; color: %s"><span style="width: 26px"></span><span style="flex: 1">Hasło</span><span style="width: 130px">Typ</span><span style="width: 96px; text-align: right">Pytania</span><span style="width: 30px"></span></div>' % MUTED
    h += '<div style="border: 1px solid %s; border-radius: 14px; background: %s; overflow: hidden">' % (LINE, P)
    for k, (nm, al, tp, b, q) in enumerate(ROWS):
        h += '<a href="#" style="height: 52px; box-sizing: border-box; padding: 0 16px; display: flex; align-items: center; border-top: %s"><span style="width: 26px; display: flex; align-items: center">%s</span><span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 15px; line-height: 22px; color: %s">%s</span><span style="font-size: 13px; line-height: 18px; color: %s">%s</span></span><span style="width: 130px">%s</span><span style="width: 96px; text-align: right; font-size: 14px; color: %s; font-variant-numeric: tabular-nums">%d</span><span style="width: 30px; display: flex; justify-content: flex-end; color: %s">%s</span></a>' % ('1px solid ' + LINE if k else '0', dot() if b else '', INK, nm, MUTED, al, chip(tp), MUTED, q, MUTED, ic('right', 16))
    return h + '</div></div></div></div>'

def page(title, w, h, inner, sidebar=True, crumbs=None, top=None):
    root = '<div style="width: %dpx; height: %dpx; position: relative; display: flex; overflow: hidden; background: %s; color: %s; font-family: %s; font-size: 15px; line-height: 24px">' % (w, h, G, INK, SANS)
    root += nav() + '<div style="flex: 1; min-width: 0; display: flex; flex-direction: column">' + (top if top else topbar(crumbs)) + inner + '</div></div>'
    return ('<!doctype html>\n<html lang="pl">\n<head>\n<meta charset="utf-8">\n<title>%s</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n<link rel="stylesheet" href="%s">\n<style>\nbody{margin:0}\na{color:inherit;text-decoration:none}a:hover{color:inherit}\ninput::placeholder{color:#A6B9AB}\n</style>\n</helmet>\n%s\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props=\'{"$preview":{"width":%d,"height":%d}}\'>\nclass Component extends DCLogic {\nrenderVals() {\nreturn {};\n}\n}\n</script>\n</body>\n</html>\n') % (title, FONTS, root, w, h)

def save(name, html): open(ROOT + name, 'w', encoding='utf-8').write(html)

# ---------- 1. Paleta Ctrl+K ----------
def palette():
    def res(nm, meta, sel=False, b=False, right=''):
        return '<a href="#" style="min-height: 56px; box-sizing: border-box; padding: 8px 12px; border-radius: 10px; display: flex; align-items: center; gap: 10px; background: %s"><span style="width: 14px; display: flex; justify-content: center">%s</span><span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 15px; line-height: 22px; color: %s">%s</span><span style="font-size: 13px; line-height: 18px; color: %s">%s</span></span>%s</a>' % (SOFT if sel else 'transparent', dot() if b else '', INK, nm, MUTED, meta, right)
    m = '<div role="dialog" aria-label="Wyszukiwarka" style="position: absolute; left: 280px; top: 96px; width: 880px; background: %s; border: 1px solid %s; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column">' % (P, LINE)
    m += '<div style="height: 60px; box-sizing: border-box; padding: 0 18px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid %s; color: %s">%s<span style="font-size: 18px; line-height: 26px; color: %s">GI</span><span aria-hidden="true" style="width: 1px; height: 22px; background: %s; margin-left: -8px"></span><span style="flex: 1"></span>%s</div>' % (LINE, MUTED, ic('search', 19), INK, GOLDINK, kbd('Esc'))
    m += '<div style="display: flex">'
    m += '<div style="width: 400px; flex-shrink: 0; box-sizing: border-box; padding: 16px 12px; border-right: 1px solid %s; display: flex; flex-direction: column; gap: 4px">' % LINE
    m += '<div style="padding: 0 12px 6px 12px">' + eyebrow('Hasła') + '</div>'
    m += res('Wskaźnik dziąsłowy GI', 'Periodontologia · wskaźnik · skrót: GI', True, False, kbd('Enter'))
    m += '<div style="padding: 14px 12px 6px 12px">' + eyebrow('Powiązane z GI') + '</div>'
    m += res('Krwawienie przy zgłębnikowaniu BoP', 'różnicuj: rozległość zamiast nasilenia', False, True)
    m += res('Wskaźnik płytki PlI', 'para: ci sami autorzy, ocenia płytkę')
    m += res('Wskaźnik krwawienia ze szczeliny SBI', 'różnicuj: stopniuje krwawienie')
    m += '<div style="margin-top: 10px; padding: 10px 12px; font-size: 13px; line-height: 20px; color: %s">Skrót do 2 znaków szuka tylko po aliasach. Od 3 znaków wyszukiwarka sprawdza też nazwy.</div></div>' % MUTED
    m += '<div style="flex: 1; box-sizing: border-box; padding: 20px 24px 24px 24px; display: flex; flex-direction: column">'
    m += eyebrow('Periodontologia · Kliniczne badanie')
    m += '<h2 style="margin: 6px 0 0 0; font-family: %s; font-weight: 400; font-size: 24px; line-height: 30px">Wskaźnik dziąsłowy GI</h2>' % SERIF
    m += '<div style="margin-top: 6px; font-size: 13px; line-height: 20px; color: %s">Gingival Index · wskaźnik Löego i Silnessa</div>' % MUTED
    m += '<p style="margin: 14px 0 0 0; font-size: 15px; line-height: 24px">GI ocenia <strong style="font-weight: 600">nasilenie</strong> zapalenia dziąsła w skali 0–3 na podstawie barwy, obrzęku i krwawienia. Nie mierzy płytki ani utraty przyczepu.</p>'
    m += '<div style="margin-top: 14px; border: 1px solid %s; border-radius: 10px; overflow: hidden; font-size: 14px; line-height: 20px">' % LINE
    for k, (a, b2) in enumerate([('0', 'dziąsło prawidłowe'), ('1', 'łagodne zapalenie, bez krwawienia przy sondowaniu'), ('2', 'umiarkowane zapalenie, krwawi przy sondowaniu'), ('3', 'ciężkie zapalenie, skłonność do krwawienia samoistnego')]):
        m += '<div style="display: flex; gap: 12px; padding: 8px 12px; border-top: %s; background: %s"><span style="width: 16px; color: %s; font-variant-numeric: tabular-nums">%s</span><span style="flex: 1">%s</span></div>' % ('1px solid ' + LINE if k else '0', SOFT if k % 2 else 'transparent', GOLDINK, a, b2)
    m += '</div><div style="margin-top: 12px; display: flex; gap: 8px">%s%s</div>' % (chip('poza podręcznikiem', 'transparent', MUTED).replace('background: transparent', 'background: transparent; border: 1px dashed ' + MUTED), chip('PER-05'))
    m += '<div style="margin-top: 18px; display: flex; gap: 10px">%s%s%s</div></div></div>' % (btn('Otwórz hasło', True, 'arrow'), btn('Karty (3)', False, 'cards'), btn('Pytania (3)', False, 'list'))
    m += '<div style="height: 40px; box-sizing: border-box; padding: 0 18px; display: flex; align-items: center; gap: 18px; border-top: 1px solid %s; font-size: 13px; line-height: 20px; color: %s"><span style="display: inline-flex; align-items: center; gap: 6px">%s wybierz</span><span style="display: inline-flex; align-items: center; gap: 6px">%s otwórz</span><span style="display: inline-flex; align-items: center; gap: 6px">%s zamknij</span></div></div>' % (LINE, MUTED, kbd('↑ ↓'), kbd('Enter'), kbd('Esc'))
    over = '<div aria-hidden="true" style="position: absolute; left: 0; top: 0; width: 1440px; height: 900px; background: rgba(2,12,11,0.74)"></div>'
    html = page('Ctrl+K: wyszukiwanie hasła GI', 1440, 900, atlas_body(), crumbs=['Rok 3', 'Periodontologia', 'Atlas'])
    return html.replace('</div></div>\n</x-dc>', '</div>' + over + m + '</div>\n</x-dc>')

# ---------- 3. Strona hasła ----------
def callout(kind, label, inner):
    st = {'zap': ('background: %s; border: 1px solid %s; border-left: 5px solid %s' % (BADGE, LINE, GOLD)), 'lan': ('background: %s; border: 1px solid %s; border-left: 5px solid %s' % (P, LINE, SAGE)), 'ana': ('background: %s; border: 1px solid %s; border-left: 5px solid %s' % (P, LINE, GOLD)), 'pul': ('background: %s; border: 1px solid %s; border-left: 5px solid %s' % (P, LINE, BAD)), 'poza': ('background: transparent; border: 1px dashed %s' % MUTED), 'spr': ('background: %s; border: 1px solid %s' % (SOFT, LINE))}[kind]
    col = {'zap': GOLDINK, 'lan': INK, 'ana': GOLDINK, 'pul': BAD, 'poza': MUTED, 'spr': INK}[kind]
    return '<section style="%s; border-radius: 10px; padding: 16px 20px; display: flex; flex-direction: column; gap: 8px"><div style="font-size: 13px; line-height: 20px; font-weight: 600; color: %s">%s</div>%s</section>' % (st, col, label, inner)
def h2(t): return '<h2 style="margin: 12px 0 0 0; font-family: %s; font-weight: 400; font-size: 24px; line-height: 30px">%s</h2>' % (SERIF, t)
def ul(items): return '<ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 16px; line-height: 26px">' + ''.join('<li>%s</li>' % i for i in items) + '</ul>'
def B(t): return '<strong style="font-weight: 600">%s</strong>' % t
def L(t): return '<a href="#" style="color: %s; text-decoration: underline; text-underline-offset: 3px">%s</a>' % (GOLDINK, t)

def haslo():
    a = '<article style="width: 740px; flex-shrink: 0; display: flex; flex-direction: column; gap: 20px">'
    a += callout('zap', 'W jednym zdaniu', '<p style="margin: 0; font-size: 16px; line-height: 26px">BoP to %s, które krwawią po delikatnym sondowaniu. Zapis jest zero-jedynkowy, więc wskaźnik mierzy %s zapalenia, a nie jego nasilenie.</p>' % (B('odsetek miejsc'), B('rozległość')))
    a += h2('Jak się bada') + ul(['Sonda wchodzi do kieszonki z siłą około %s.' % B('0,25 N'), 'Bada się %s wokół każdego zęba.' % B('6 punktów'), 'Po wyjęciu sondy czekasz %s i odnotowujesz, czy miejsce krwawi.' % B('10–15 s'), 'Zapis jest %s: krwawi albo nie krwawi.' % B('dychotomiczny'), 'BoP = miejsca krwawiące / wszystkie miejsca badane × 100%.'])
    a += h2('Jak czytać wynik')
    a += '<table style="width: 100%%; border-collapse: separate; border-spacing: 0; border: 1px solid %s; border-radius: 10px; overflow: hidden; font-size: 15px; line-height: 22px"><thead><tr><th scope="col" style="text-align: left; padding: 10px 14px; background: %s; font-weight: 600; width: 140px">BoP</th><th scope="col" style="text-align: left; padding: 10px 14px; background: %s; font-weight: 600">Znaczenie</th></tr></thead><tbody>' % (LINE, SOFT, SOFT)
    for x, y in [('&lt; 10%', 'brak aktywnego stanu zapalnego, zdrowe przyzębie'), ('10–30%', 'postać zlokalizowana'), ('&gt; 30%', 'postać uogólniona')]:
        a += '<tr><td style="padding: 10px 14px; border-top: 1px solid %s; font-variant-numeric: tabular-nums">%s</td><td style="padding: 10px 14px; border-top: 1px solid %s">%s</td></tr>' % (LINE, x, LINE, y)
    a += '</tbody></table>'
    steps = ['biofilm przy brzegu dziąsła', 'zapalenie tkanki łącznej', 'kruche naczynia, ścieńczały nabłonek kieszonki', 'sonda 0,25 N narusza naczynia', 'krew w ciągu 10–15 s']
    ch = '<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px">'
    for k, s in enumerate(steps):
        if k: ch += '<span style="color: %s; display: flex">%s</span>' % (MUTED, ic('arrow', 16))
        ch += '<span style="padding: 6px 12px; border: 1px solid %s; border-radius: 6px; font-size: 14px; line-height: 20px">%s</span>' % (LINE, s)
    a += callout('lan', 'Łańcuch: skąd krew po dotknięciu sondą', ch + '</div>')
    a += callout('ana', 'Analogia: czujki dymu', '<p style="margin: 0; font-size: 16px; line-height: 26px">Każde miejsce pomiarowe to czujka, która umie powiedzieć tylko „dym” albo „czysto”. BoP liczy, ile czujek wyje. Jak duży jest ogień, mówią wskaźniki stopniujące: %s, %s i %s.</p>' % (L('GI'), L('SBI'), L('PBI')))
    a += callout('pul', 'Pułapka', ul(['%s 10–15 s, nie 60 s.' % B('Czas odczytu.'), '%s Wynik poniżej 30% nie oznacza zdrowia. Przedział 10–30% to już postać zlokalizowana.' % B('Dwa progi.'), '%s Pytanie o zasięg zapalenia dziąseł ma odpowiedź „BoP”. %s stopniuje, jak mocno krwawi brodawka.' % (B('Rozległość a nasilenie.'), L('PBI Mühlemanna'))]))
    a += callout('poza', 'Poza podręcznikiem', ul(['Konsensus 2017 odnosi progi 10% i 30% do zapalenia dziąseł: zlokalizowane od 10 do 30%, uogólnione powyżej 30%.', 'U wieloletnich, intensywnych palaczy krwawienie jest słabsze i może maskować chorobę.']))
    q = '<ol style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 16px; line-height: 26px"><li>Pacjent ma 28 zębów, badasz 6 punktów przy każdym. Krwawią 42 miejsca. Ile wynosi BoP i co oznacza?</li><li>Po jakim czasie od wyjęcia sondy odczytujesz krwawienie?</li></ol><div>%s</div>' % btn('Pokaż odpowiedzi')
    a += callout('spr', 'Sprawdź się', q) + '</article>'
    r = '<aside style="width: 320px; flex-shrink: 0; display: flex; flex-direction: column; gap: 20px">'
    r += '<figure style="margin: 0; display: flex; flex-direction: column; gap: 8px"><div style="height: 200px; background: #FFFFFF; border-radius: 14px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; color: #002A27; text-align: center; padding: 0 24px">%s<span style="font-size: 14px; line-height: 20px; color: #002A27">Miejsce na rycinę autorską: 6 punktów pomiarowych wokół zęba</span></div><figcaption style="font-size: 13px; line-height: 20px; color: %s">Rycina do narysowania. W aplikacji stoi na białej planszy.</figcaption></figure>' % (ic('image', 28, '#367368'), MUTED)
    r += '<div style="border: 1px solid %s; border-radius: 14px; background: %s; padding: 20px; display: flex; flex-direction: column; gap: 6px">' % (LINE, P)
    r += '<h3 style="margin: 0 0 6px 0; font-family: %s; font-weight: 400; font-size: 19px; line-height: 26px">Powiązane hasła</h3>' % SERIF
    for lab, items in [('Różnicuj', [('Wskaźnik dziąsłowy GI', 'stopniuje nasilenie'), ('Wskaźnik PBI', 'krwawienie z brodawki, 0–4'), ('Wskaźnik SBI', 'krwawienie ze szczeliny')]), ('Część badania', [('Siła sondowania 0,25 N', ''), ('Miejsca pomiarowe', '4 lub 6 punktów')]), ('Zobacz też', [('Wskaźnik GBI', 'Ainamo i Bay'), ('Algorytmy EFP', 'próg 10%')])]:
        r += eyebrow(lab, 10)
        for nm, d in items:
            r += '<a href="#" style="min-height: 44px; display: flex; align-items: center; gap: 8px; border-top: 1px solid %s"><span style="flex: 1; display: flex; flex-direction: column"><span style="font-size: 15px; line-height: 22px">%s</span>%s</span><span style="color: %s; display: flex">%s</span></a>' % (LINE, nm, ('<span style="font-size: 13px; line-height: 18px; color: %s">%s</span>' % (MUTED, d)) if d else '', MUTED, ic('right', 16))
    r += '</div>'
    r += '<div style="border: 1px solid %s; border-radius: 14px; background: %s; padding: 20px; display: flex; flex-direction: column; gap: 8px; font-size: 14px; line-height: 22px"><h3 style="margin: 0; font-family: %s; font-weight: 400; font-size: 19px; line-height: 26px">Źródło</h3><span>Górska R. (red.), Periodontologia, wyd. 3.1, rozdz. 5</span><span style="display: flex; gap: 8px">%s%s%s</span><span style="color: %s">Sprawdzono z podręcznikiem 13.11.2026</span></div></aside>' % (LINE, P, SERIF, chip('s. 56'), chip('s. 62'), chip('s. 64'), MUTED)
    head = '<div style="display: flex; flex-direction: column; gap: 10px; padding-bottom: 24px; border-bottom: 1px solid %s">' % LINE
    head += eyebrow('Atlas · Kliniczne badanie periodontologiczne')
    head += '<div style="display: flex; align-items: center; gap: 14px">%s<h1 style="margin: 0; font-family: %s; font-weight: 400; font-size: 32px; line-height: 38px">Krwawienie przy zgłębnikowaniu BoP</h1></div>' % (dot(), SERIF)
    head += '<div style="font-size: 15px; line-height: 22px; color: %s">BoP · Bleeding on Probing · krwawienie przy sondowaniu · wskaźnik krwawienia</div>' % MUTED
    head += '<div style="display: flex; align-items: center; gap: 8px; margin-top: 4px">%s%s%s<span style="flex: 1"></span>%s%s</div></div>' % (chip('wskaźnik'), chip('często pytane', BADGE, GOLDINK), chip('s. 56, 62–64'), btn('Pytania (4)', False, 'list'), btn('Karty (2)', True, 'cards'))
    inner = '<div style="padding: 28px 40px 40px 40px; display: flex; flex-direction: column; gap: 24px">' + hub('Atlas') + head + '<div style="display: flex; gap: 40px; align-items: flex-start">' + a + r + '</div></div>'
    return page('Strona hasła: BoP', 1440, 2040, inner, crumbs=['Rok 3', 'Periodontologia', 'Atlas', 'BoP'])

# ---------- 4. Pytanie z hasłami ----------
def pytanie():
    top = '<header style="height: 52px; flex-shrink: 0; box-sizing: border-box; padding: 0 28px; display: flex; align-items: center; gap: 16px; background: %s; border-bottom: 1px solid %s"><button type="button" aria-label="Menu" style="width: 44px; height: 44px; margin-left: -12px; background: transparent; border: 0; color: %s; display: flex; align-items: center; justify-content: center; cursor: pointer">%s</button><span style="font-size: 15px; line-height: 22px">Periodontologia</span><div style="flex: 1; display: flex; justify-content: center; gap: 10px">' % (C, LINE, MUTED, ic('menu', 18))
    for i in range(1, 11):
        top += '<span style="width: 28px; height: 28px; border-radius: 999px; border: 1px solid %s; display: flex; align-items: center; justify-content: center; font-size: 12px; color: %s; background: %s">%s</span>' % (BAD if i == 1 else LINE, BAD if i == 1 else MUTED, 'transparent', ic('x', 13) if i == 1 else str(i))
    top += '</div><button type="button" aria-label="Zamknij sesję" style="width: 44px; height: 44px; margin-right: -12px; background: transparent; border: 0; color: %s; display: flex; align-items: center; justify-content: center; cursor: pointer">%s</button></header>' % (MUTED, ic('x', 18))
    c = '<div style="flex: 1; min-width: 0; padding: 24px 32px 0 40px; display: flex; flex-direction: column; gap: 12px">'
    c += '<p style="margin: 0 0 4px 0; font-size: 17px; line-height: 27px">Który z niżej wymienionych wskaźników periodontologicznych służy ocenie rozległości stanu zapalnego dziąseł?</p>'
    for k, t in [('A', 'CPI'), ('B', 'wskaźnik PI'), ('C', 'wskaźnik krwawienia z brodawek wg Mühlemanna'), ('D', 'BoP'), ('E', 'Periotest')]:
        col = BAD if k == 'C' else OK if k == 'D' else LINE
        tag = ''
        if k == 'C': tag = '<span style="display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: %s">%s Twoja odpowiedź</span>' % (BAD, ic('x', 14))
        if k == 'D': tag = '<span style="display: inline-flex; align-items: center; gap: 6px; font-size: 13px; color: %s">%s Poprawna</span>' % (OK, ic('check', 14))
        c += '<div style="min-height: 48px; box-sizing: border-box; padding: 8px 16px; border: 1px solid %s; border-radius: 10px; background: %s; display: flex; align-items: center; gap: 14px"><span style="width: 28px; height: 28px; border-radius: 999px; border: 1px solid %s; display: flex; align-items: center; justify-content: center; font-size: 13px; color: %s">%s</span><span style="flex: 1; font-size: 16px; line-height: 24px">%s</span>%s</div>' % (col, P, col, col if k in 'CD' else MUTED, k, t, tag)
    c += '<section style="margin-top: 8px; border: 1px solid %s; border-radius: 14px; background: %s; padding: 18px 22px; display: flex; flex-direction: column; gap: 10px">' % (LINE, P)
    c += '<div style="font-family: %s; font-size: 19px; line-height: 26px; color: %s">Zasada</div>' % (SERIF, GOLDINK)
    c += '<p style="margin: 0; font-family: %s; font-size: 19px; line-height: 27px">BoP: krwawienie tak/nie w 6 punktach wokół zęba, wynik jako odsetek miejsc mierzy rozległość zapalenia dziąseł.</p>' % SERIF
    c += '<div style="display: flex; align-items: center; gap: 8px; margin-top: 4px; padding-top: 12px; border-top: 1px solid %s"><span style="font-size: 13px; line-height: 20px; color: %s; margin-right: 4px">Hasła z tego pytania</span>' % (LINE, MUTED)
    for k, (t, b) in enumerate([('BoP', 1), ('PBI', 0), ('GI', 0)]):
        c += '<button type="button" aria-pressed="%s" style="height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid %s; background: %s; color: %s; font-family: inherit; font-size: 14px; line-height: 20px; font-weight: 600; display: inline-flex; align-items: center; gap: 8px; cursor: pointer">%s%s</button>' % ('true' if k == 0 else 'false', INK if k == 0 else LINE, SOFT if k == 0 else 'transparent', INK, dot() if b else '', t)
    c += '</div></section><div style="flex: 1"></div>'
    c += '<div style="padding: 14px 0 18px 0"><button type="button" style="width: 100%%; height: 52px; border-radius: 10px; border: 1px solid %s; background: %s; color: %s; font-family: inherit; font-size: 16px; line-height: 22px; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 12px; cursor: pointer">Dalej<span style="display: inline-flex; align-items: center; height: 22px; padding: 0 7px; border: 1px solid %s; border-radius: 6px; font-size: 12px">Enter</span></button></div></div>' % (GOLD, GOLD, ONACT, ONACT)
    d = '<aside aria-label="Podgląd hasła" style="width: 400px; flex-shrink: 0; box-sizing: border-box; background: %s; border-left: 1px solid %s; padding: 22px 24px; display: flex; flex-direction: column; gap: 12px">' % (P, LINE)
    d += '<div style="display: flex; align-items: center; justify-content: space-between">%s<button type="button" aria-label="Zamknij podgląd" style="width: 44px; height: 44px; margin: -12px -12px -12px 0; background: transparent; border: 0; color: %s; display: flex; align-items: center; justify-content: center; cursor: pointer">%s</button></div>' % (eyebrow('Hasło · Kliniczne badanie'), MUTED, ic('x', 16))
    d += '<div style="display: flex; align-items: center; gap: 10px">%s<h2 style="margin: 0; font-family: %s; font-weight: 400; font-size: 24px; line-height: 30px">Krwawienie przy zgłębnikowaniu BoP</h2></div>' % (dot(), SERIF)
    d += '<p style="margin: 0; font-size: 15px; line-height: 24px">BoP to %s, które krwawią po delikatnym sondowaniu. Mierzy %s zapalenia, a nie jego nasilenie.</p>' % (B('odsetek miejsc'), B('rozległość'))
    d += '<div style="border: 1px solid %s; border-radius: 10px; overflow: hidden; font-size: 14px; line-height: 20px">' % LINE
    for k, (x, y) in enumerate([('&lt; 10%', 'zdrowe przyzębie'), ('10–30%', 'postać zlokalizowana'), ('&gt; 30%', 'postać uogólniona')]):
        d += '<div style="display: flex; gap: 12px; padding: 8px 12px; border-top: %s; background: %s"><span style="width: 64px; font-variant-numeric: tabular-nums">%s</span><span style="flex: 1">%s</span></div>' % ('1px solid ' + LINE if k else '0', SOFT if k % 2 else 'transparent', x, y)
    d += '</div>'
    d += '<section style="background: %s; border: 1px solid %s; border-left: 5px solid %s; border-radius: 10px; padding: 12px 16px; display: flex; flex-direction: column; gap: 4px"><div style="font-size: 13px; line-height: 20px; font-weight: 600; color: %s">Pułapka z tego pytania</div><p style="margin: 0; font-size: 14px; line-height: 22px">Wskaźnik Mühlemanna stopniuje, jak mocno krwawi brodawka. To miara nasilenia, nie zasięgu.</p></section>' % (G, LINE, BAD, BAD)
    d += '<div style="flex: 1"></div><div style="display: flex; gap: 10px">%s%s</div>' % (btn('Otwórz hasło', False, 'arrow'), btn('Karty (2)', False, 'cards'))
    d += '<span style="font-size: 13px; line-height: 20px; color: %s">Górska, wyd. 3.1, s. 56</span></aside>' % MUTED
    return page('Wyjaśnienie pytania z hasłami', 1440, 900, '<div style="flex: 1; min-height: 0; display: flex">' + c + d + '</div>', top=top)

save('Main.dc.html', palette())
save('Atlas.dc.html', page('Atlas przedmiotu: indeks haseł', 1440, 900, atlas_body(), crumbs=['Rok 3', 'Periodontologia', 'Atlas']))
save('Haslo.dc.html', haslo())
save('Pytanie.dc.html', pytanie())
canvas = {"v": 3, "createdOnFiles": {"v": 1, "at": "2026-11-13T01:25:00Z"}, "title": "Kurs na LDEK: Hasła w Atlasie, mockupy", "launch": {"view": "canvas"}, "pages": [],
 "boards": {"Main.dc.html": {"x": 0, "y": 0, "w": 1440, "h": 900, "title": "1. Ctrl+K: wpisujesz GI"}, "Haslo.dc.html": {"x": 1520, "y": 0, "w": 1440, "h": 2040, "title": "2. Strona hasła"}, "Atlas.dc.html": {"x": 0, "y": 1020, "w": 1440, "h": 900, "title": "3. Atlas przedmiotu: indeks haseł"}, "Pytanie.dc.html": {"x": 3040, "y": 0, "w": 1440, "h": 900, "title": "4. Wyjaśnienie pytania: hasła pod Zasadą"}},
 "order": ["Main.dc.html", "Haslo.dc.html", "Atlas.dc.html", "Pytanie.dc.html"],
 "notes": {"tytul": {"x": 0, "y": -300, "text": "Hasła w Atlasie", "kind": "title1", "maxW": 4480}},
 "designSystems": [{"title": "Kurs na LDEK", "namespace": "kurs-na-ldek", "artifact": "https://claude.ai/artifact/88fehjM845vW114RJwz3nJ", "version": None, "copiedAt": "2026-11-13T01:25:00Z"}]}
json.dump(canvas, open(ROOT + 'canvas.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', {f: os.path.getsize(ROOT + f) for f in sorted(os.listdir(ROOT))})
