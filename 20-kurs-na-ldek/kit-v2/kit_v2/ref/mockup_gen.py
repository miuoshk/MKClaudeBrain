import json, os, datetime

ROOT = '/home/claude/mock/root/project'
os.makedirs(ROOT, exist_ok=True)

F_REG = '/_blob/57b96964fd9a39af6e0295a3f3805e63'
F_SEMI = '/_blob/167614f2ca0514b944cf12d21844cf6d'
F_XB = '/_blob/77010b5b54bb330b2084a4f3565c7351'
SZALWIA = '/_blob/cabaef50b1c1f4dbf5f2b03a6b05dc8f'
LUK_KREM = '/_blob/31a60c8d38912fa2da640707ed18b601'
ZNAK = '/_blob/0683af571bd06686e47e0b6c6ffab00b'
PRZEROST = '/_blob/df3cd895ab3b7fb56f1e08d9d7c94944'
ROPIEN = '/_blob/fa1f83e61138756d4bed1ddbb174ec22'

BUT, ZIE, KREM, KOSC, BUR = '#173A2A', '#2F5A33', '#EFE4C6', '#F7F3E8', '#E9A53A'
SZRON, MGLA, POROST, MECH, LAS = '#E4ECE5', '#CFDBD1', '#AFC2B3', '#5E7F6A', '#4A6E52'
SUNK, BEZ = '#F1ECDD', '#EDE6D6'
FONT = "'Hanken Grotesk', Arial, sans-serif"

HELMET = f"""<helmet>
<style>
body{{margin:0}}
@font-face{{font-family:'Hanken Grotesk';font-weight:400;src:url({F_REG}) format('truetype')}}
@font-face{{font-family:'Hanken Grotesk';font-weight:600;src:url({F_SEMI}) format('truetype')}}
@font-face{{font-family:'Hanken Grotesk';font-weight:800;src:url({F_XB}) format('truetype')}}
</style>
</helmet>"""

SCRIPT = """<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1280,"height":720}}'>
class Component extends DCLogic {
renderVals() {
return {};
}
}
</script>"""


def page(title, body):
    return f"""<!doctype html>
<html lang="pl">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
{HELMET}
{body}
</x-dc>
{SCRIPT}
</body>
</html>
"""


DOT = f'<span role="img" aria-label="Bardzo często pytane" style="display: inline-block; width: 14px; height: 14px; border-radius: 999px; background: {BUR}; flex: none; margin-top: 10px"></span>'
NODOT = '<span aria-hidden="true" style="display: inline-block; width: 14px; height: 14px; border-radius: 999px; background: #DCE4DD; flex: none; margin-top: 10px"></span>'


def bullet(text, dot=False, size=24):
    return f'<li style="display: flex; gap: 16px; align-items: flex-start; font-size: {size}px; line-height: 1.35">{DOT if dot else NODOT}<span>{text}</span></li>'


def bullets(items, size=24, gap=18):
    lis = '\n'.join(bullet(t, d, size) for t, d in items)
    return f'<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: {gap}px">\n{lis}\n</ul>'


def pill(text, bg=SZRON, fg=LAS):
    return f'<span style="display: inline-block; padding: 6px 14px; border-radius: 999px; background: {bg}; color: {fg}; font-size: 15px; font-weight: 600; letter-spacing: 0.02em">{text}</span>'


def slide(n, section, title, inner, tag=''):
    return f"""<div style="width: 1280px; height: 720px; box-sizing: border-box; background: {KOSC}; color: {BUT}; font-family: {FONT}; padding: 44px 64px 0 64px; display: flex; flex-direction: column">
<div style="display: flex; justify-content: space-between; align-items: center; height: 30px">
<div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {LAS}">{section}</div>
<div>{tag}</div>
</div>
<h1 style="margin: 10px 0 0 0; font-size: 44px; line-height: 1.1; font-weight: 800; letter-spacing: -0.03em">{title}</h1>
<div style="flex: 1; min-height: 0; margin-top: 28px; display: flex; gap: 32px">
{inner}
</div>
<div style="height: 56px; display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: {LAS}">
<div style="display: flex; align-items: center; gap: 10px"><img src="{ZNAK}" alt="" aria-hidden="true" style="height: 24px; width: auto"><span style="font-weight: 800; letter-spacing: -0.01em; color: {BUT}">Kurs na LDEK</span><span aria-hidden="true" style="color: {POROST}">·</span><span>Periodontologia</span></div>
<div style="font-weight: 800; font-variant-numeric: tabular-nums">{n:02d}</div>
</div>
</div>"""


def card(inner, flex='1', pad=32, extra=''):
    return f'<div style="flex: {flex}; min-width: 0; box-sizing: border-box; background: #FFFFFF; border: 1px solid {MGLA}; border-radius: 22px; padding: {pad}px; {extra}">{inner}</div>'


files = {}

# 01 okładka
cover_items = [
    'Klasyfikacja 2017: przyzębie i tkanki wokół implantów',
    'Stadium i stopień zapalenia przyzębia',
    'Badanie kliniczne i diagnostyka obrazowa',
    'Kontrola płytki i profilaktyka',
]
cover_lis = '\n'.join(
    f'<li style="display: flex; gap: 16px; align-items: flex-start; font-size: 26px; line-height: 1.3"><span aria-hidden="true" style="display: inline-block; width: 10px; height: 10px; border-radius: 999px; background: {MECH}; flex: none; margin-top: 12px"></span><span>{t}</span></li>'
    for t in cover_items)
files['Main.dc.html'] = ('Okładka', page('Okładka', f"""<div style="width: 1280px; height: 720px; box-sizing: border-box; background: {BUT}; color: {KREM}; font-family: {FONT}; position: relative; overflow: hidden">
<img src="{SZALWIA}" alt="" aria-hidden="true" style="position: absolute; right: -20px; top: -60px; height: 860px; width: auto; opacity: 0.8">
<div style="position: absolute; left: 72px; top: 150px; width: 700px; display: flex; flex-direction: column; gap: 40px">
<h1 style="margin: 0; font-size: 84px; line-height: 1; font-weight: 800; letter-spacing: -0.03em">Periodontologia</h1>
<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px; color: #D9E2DA">
{cover_lis}
</ul>
</div>
<div style="position: absolute; left: 72px; bottom: 56px; display: flex; align-items: center; gap: 14px">
<img src="{LUK_KREM}" alt="" aria-hidden="true" style="height: 44px; width: auto">
<span style="font-size: 26px; font-weight: 800; letter-spacing: -0.02em">Kurs na LDEK</span>
</div>
</div>"""))

# 02 skróty i oznaczenia
abbr = [
    ('PD', 'głębokość kieszonki przy sondowaniu', 'probing depth'),
    ('CAL', 'kliniczna utrata przyczepu', 'clinical attachment loss'),
    ('BoP', 'krwawienie przy sondowaniu', 'bleeding on probing'),
    ('RBL', 'utrata kości widoczna w RTG', 'radiographic bone loss'),
    ('CEJ', 'połączenie szkliwno-cementowe', 'cemento-enamel junction'),
    ('HbA1c', 'hemoglobina glikowana', 'wskaźnik wyrównania cukrzycy'),
]
rows = '\n'.join(
    f'<div style="display: flex; align-items: baseline; gap: 20px; padding: 11px 0; border-bottom: 1px solid #E2E6DE"><div style="width: 96px; flex: none; font-size: 26px; font-weight: 800">{a}</div><div style="font-size: 22px">{b}</div><div style="margin-left: auto; font-size: 16px; color: {LAS}">{c}</div></div>'
    for a, b, c in abbr)
legend = f"""<div style="display: flex; flex-direction: column; gap: 26px">
<div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {LAS}">Oznaczenia</div>
<div style="display: flex; gap: 16px; align-items: flex-start"><span role="img" aria-label="złota kropka" style="width: 18px; height: 18px; border-radius: 999px; background: {BUR}; flex: none; margin-top: 6px"></span><div style="font-size: 20px; line-height: 1.35">Zagadnienie bardzo często pytane na egzaminie</div></div>
<div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start">{pill('Aktualizacja')}<div style="font-size: 20px; line-height: 1.35">Stan wiedzy nowszy niż w podręczniku</div></div>
<div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start">{pill('Rozszerzenie', BEZ, BUT)}<div style="font-size: 20px; line-height: 1.35">Materiał dodatkowy, do samodzielnej nauki</div></div>
<div style="display: flex; flex-direction: column; gap: 8px; align-items: flex-start">{pill('Przypadek kliniczny', BUT, KREM)}<div style="font-size: 20px; line-height: 1.35">Zdjęcie i opis, omówienie na następnym slajdzie</div></div>
</div>"""
files['S02-oznaczenia.dc.html'] = ('Skróty i oznaczenia', page('Skróty i oznaczenia', slide(
    2, 'Zanim zaczniemy', 'Skróty i oznaczenia w tym wykładzie',
    card(f'<div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {LAS}; margin-bottom: 8px">Skróty</div>{rows}', '1.7', 28) + card(legend, '1', 28))))

# 03 treść + siatka kuleczek
dots = ''.join(
    f'<circle cx="{18 + (i % 10) * 34}" cy="{18 + (i // 10) * 34}" r="12" fill="{ZIE if i < 10 else "#DCE4DD"}"></circle>'
    for i in range(100))
grid = f"""<div style="display: flex; flex-direction: column; gap: 20px; align-items: flex-start">
<svg viewBox="0 0 342 342" width="342" height="342" role="img" aria-label="Siatka 100 kuleczek, 10 wypełnionych">{dots}</svg>
<div style="font-size: 20px; line-height: 1.35">Krwawi <span style="font-weight: 800">10 ze 100</span> sondowanych miejsc: to już zapalenie dziąseł.</div>
</div>"""
pts3 = bullets([
    ('<span style="font-weight: 800">Zdrowie:</span> BoP poniżej 10% i PD do 3 mm', True),
    ('<span style="font-weight: 800">Zapalenie dziąseł:</span> BoP od 10% w górę, PD nadal do 3 mm', True),
    ('Zlokalizowane: 10–30% miejsc. Uogólnione: ponad 30%', False),
    ('Po leczeniu zapalenia przyzębia stan jest stabilny przy PD do 4 mm i bez miejsc ≥4 mm z krwawieniem', False),
])
files['S03-prog-bop.dc.html'] = ('Treść i siatka kuleczek', page('Zdrowie czy zapalenie dziąseł', slide(
    3, 'A · Diagnostyka i klasyfikacja', 'Zdrowie czy zapalenie dziąseł: próg 10% BoP',
    card(grid, '0 0 406px', 32) + card(pts3, '1', 36), pill('Aktualizacja · Chapple i wsp. 2018'))))

# 04 duża rycina
pts4 = bullets([
    ('Trzy grupy leków: <span style="font-weight: 800">fenytoina</span>, blokery kanału wapniowego (<span style="font-weight: 800">nifedypina</span>), <span style="font-weight: 800">cyklosporyna</span>', True),
    ('Częściej odcinek przedni i młodszy wiek, po około 3 miesiącach leczenia', False),
    ('Płytka nasila przerost: higiena i skaling zmniejszają objętość', False),
    ('Zmiana leku tylko z lekarzem prowadzącym', False),
], size=22, gap=16)
fig = f"""<figure style="margin: 0; flex: 0 0 660px; display: flex; flex-direction: column; gap: 12px">
<img src="{PRZEROST}" alt="Powiększenie dziąseł wywołane przez leki" style="width: 660px; height: 470px; object-fit: cover; border-radius: 22px; border: 1px solid {MGLA}">
<figcaption style="font-size: 15px; color: {LAS}">Górska R. (red.), Periodontologia, 2022, ryc. 4.5</figcaption>
</figure>"""
files['S04-rycina.dc.html'] = ('Duża rycina', page('Powiększenie dziąseł polekowe', slide(
    4, 'A · Diagnostyka i klasyfikacja', 'Powiększenie dziąseł polekowe', fig + card(pts4, '1', 30))))

# 05 schemat
RB, RS = '#F3D9D2', '#8F2F22'
PB, PS = SZRON, MECH
KB, KS = '#F6F1E1', '#C9B37F'


def tx(x, y, s, size=20, w=600, fill=BUT, anchor='middle'):
    return f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{anchor}">{s}</text>'


sv = [f'<svg viewBox="0 0 1152 430" width="1152" height="430" role="img" aria-label="Mechanizm polekowego powiększenia dziąseł" style="font-family: {FONT}">',
      f'<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="{BUT}"></path></marker></defs>']
for x, w, lab in [(0, 270, 'LEK'), (290, 520, 'FIBROBLAST DZIĄSŁA'), (830, 322, 'DZIĄSŁO')]:
    sv.append(f'<rect x="{x}" y="0" width="{w}" height="290" rx="22" fill="{SUNK}"></rect>')
    sv.append(tx(x + 22, 34, lab, 14, 700, LAS, 'start').replace('<text ', '<text letter-spacing="1.6" '))
for y, s in [(64, 'fenytoina'), (128, 'nifedypina, amlodypina'), (192, 'cyklosporyna')]:
    sv.append(f'<rect x="18" y="{y}" width="234" height="48" rx="24" fill="{RB}" stroke="{RS}" stroke-width="1.5"></rect>')
    sv.append(tx(135, y + 31, s, 19, 600, RS))
sv.append(f'<path d="M252 152H306" stroke="{BUT}" stroke-width="2" fill="none" marker-end="url(#ar)"></path>')
for x, a, b in [(310, '↓ napływ', 'Ca²⁺'), (478, '↓ aktywność', 'kolagenazy'), (646, '↓ rozkład', 'macierzy')]:
    sv.append(f'<rect x="{x}" y="104" width="146" height="96" rx="14" fill="{PB}" stroke="{PS}" stroke-width="1.5"></rect>')
    sv.append(tx(x + 73, 146, a, 20, 600))
    sv.append(tx(x + 73, 174, b, 20, 600))
sv.append(f'<path d="M456 152H474" stroke="{BUT}" stroke-width="2" fill="none" marker-end="url(#ar)"></path>')
sv.append(f'<path d="M624 152H642" stroke="{BUT}" stroke-width="2" fill="none" marker-end="url(#ar)"></path>')
sv.append(f'<path d="M792 152H812V95H846" stroke="{BUT}" stroke-width="2" fill="none" marker-end="url(#ar)"></path>')
sv.append(f'<rect x="850" y="60" width="282" height="70" rx="14" fill="{KB}" stroke="{KS}" stroke-width="1.5"></rect>')
sv.append(tx(991, 102, 'nagromadzenie kolagenu', 20, 600))
sv.append(f'<path d="M991 130V176" stroke="{BUT}" stroke-width="2" fill="none" marker-end="url(#ar)"></path>')
sv.append(f'<rect x="850" y="180" width="282" height="84" rx="14" fill="{KB}" stroke="{KS}" stroke-width="1.5"></rect>')
sv.append(tx(991, 231, 'powiększenie dziąseł', 24, 800))
# dolny rząd
sv.append(f'<rect x="540" y="350" width="330" height="60" rx="14" fill="#FFFFFF" stroke="{MGLA}" stroke-width="1.5"></rect>')
sv.append(tx(705, 387, 'płytka → stan zapalny', 20, 600))
sv.append(f'<path d="M870 380H991V268" stroke="{BUT}" stroke-width="2" fill="none" marker-end="url(#ar)"></path>')
sv.append(tx(1003, 330, 'nasila', 18, 400, LAS, 'start'))
sv.append(f'<rect x="250" y="356" width="216" height="48" rx="24" fill="{BUT}"></rect>')
sv.append(tx(358, 387, 'higiena i skaling', 19, 600, KREM))
sv.append(f'<path d="M466 380H532M532 366V394" stroke="{BUT}" stroke-width="2.5" fill="none"></path>')
sv.append(f'<rect x="18" y="356" width="200" height="48" rx="24" fill="{BUT}"></rect>')
sv.append(tx(118, 387, 'zmiana leku', 19, 600, KREM))
sv.append(f'<path d="M118 356V304M104 304H132" stroke="{BUT}" stroke-width="2.5" fill="none"></path>')
sv.append('</svg>')


def key(bg, st, lab):
    return f'<span style="display: inline-flex; align-items: center; gap: 8px"><span style="width: 18px; height: 18px; border-radius: 5px; background: {bg}; border: 1.5px solid {st}; box-sizing: border-box"></span>{lab}</span>'


legend5 = f'<div style="display: flex; gap: 28px; font-size: 16px; color: {LAS}; margin-top: 10px">{key(RB, RS, "lek")}{key(PB, PS, "proces w komórce")}{key(KB, KS, "skutek")}{key(BUT, BUT, "postępowanie")}<span>kreska z poprzeczką: hamuje</span></div>'
files['S05-schemat.dc.html'] = ('Schemat mechanizmu', page('Jak lek powiększa dziąsło', slide(
    5, 'A · Diagnostyka i klasyfikacja', 'Jak lek powiększa dziąsło',
    f'<div style="flex: 1; display: flex; flex-direction: column">{"".join(sv)}{legend5}</div>', pill('Łańcuch przyczynowy'))))

# 06 tabela
head = ['Kryterium', 'I', 'II', 'III', 'IV']
trs = [
    ('Największa międzyzębowa utrata przyczepu (CAL)', ['1–2 mm', '3–4 mm', '≥5 mm', '≥5 mm'], True),
    ('Utrata kości w RTG (RBL), część dokoronowa korzenia', ['&lt;15%', '15–33%', 'do połowy korzenia i dalej', 'do połowy korzenia i dalej'], False),
    ('Zęby utracone z powodu zapalenia przyzębia', ['0', '0', 'do 4', '5 i więcej'], True),
    ('Największa głębokość kieszonki (PD)', ['≤4 mm', '≤5 mm', '≥6 mm', '≥6 mm'], False),
    ('Typ utraty kości', ['głównie pozioma', 'głównie pozioma', 'pionowa ≥3 mm', 'jak III i złożona rehabilitacja'], False),
]
th = ''.join(f'<th style="text-align: {"left" if i == 0 else "center"}; padding: 12px 16px; font-size: {15 if i == 0 else 24}px; font-weight: {700 if i == 0 else 800}; {"letter-spacing: 0.12em; text-transform: uppercase; color: " + LAS + ";" if i == 0 else ""} background: {SZRON}; width: {"34%" if i == 0 else "16.5%"}">{h}</th>' for i, h in enumerate(head))
body6 = ''
for lab, cells, dot in trs:
    tds = ''.join(f'<td style="text-align: center; padding: 13px 12px; font-size: 20px; border-top: 1px solid #E2E6DE; font-variant-numeric: tabular-nums">{c}</td>' for c in cells)
    mark = f'<span role="img" aria-label="Bardzo często pytane" style="display: inline-block; width: 14px; height: 14px; border-radius: 999px; background: {BUR}; margin-right: 12px"></span>' if dot else '<span aria-hidden="true" style="display: inline-block; width: 14px; margin-right: 12px"></span>'
    body6 += f'<tr><td style="padding: 13px 16px; font-size: 20px; font-weight: 600; border-top: 1px solid #E2E6DE">{mark}{lab}</td>{tds}</tr>'
table = f'<table style="width: 100%; border-collapse: collapse"><thead><tr>{th}</tr></thead><tbody>{body6}</tbody></table>'
note6 = f'<div style="margin-top: 18px; font-size: 20px; line-height: 1.35">Stadium III od IV odróżnia <span style="font-weight: 800">złożoność leczenia</span>, a nie wartość CAL, bo w obu wynosi ona co najmniej 5 mm.</div>'
files['S06-tabela.dc.html'] = ('Tabela', page('Stadium: ciężkość choroby', slide(
    6, 'A · Diagnostyka i klasyfikacja', 'Stadium I–IV: ciężkość choroby',
    f'<div style="flex: 1; display: flex; flex-direction: column">{card(table, "0 0 auto", 0, "overflow: hidden")}{note6}</div>')))

# 07 przypadek
case = f"""<div style="display: flex; flex-direction: column; gap: 16px; font-size: 22px; line-height: 1.4">
<div>Mężczyzna, 54 lata, w leczeniu podtrzymującym po zapaleniu przyzębia.</div>
<div>Od dwóch dni ból i obrzęk dziąsła w odcinku przednim szczęki.</div>
<div>Ząb jest rozchwiany, a z kieszonki wydobywa się ropa.</div>
<div style="margin-top: 8px; font-size: 16px; color: {LAS}">Przykład dydaktyczny. Rozpoznanie i omówienie na następnym slajdzie.</div>
</div>"""
fig7 = f"""<figure style="margin: 0; flex: 0 0 740px; display: flex; flex-direction: column; gap: 12px">
<img src="{ROPIEN}" alt="Obraz kliniczny i zdjęcie RTG" style="width: 740px; height: 351px; object-fit: cover; border-radius: 22px; border: 1px solid {MGLA}">
<figcaption style="font-size: 15px; color: {LAS}">Obraz kliniczny i zdjęcie RTG. Górska R. (red.), Periodontologia, 2022, ryc. 4.13</figcaption>
</figure>"""
files['S07-przypadek.dc.html'] = ('Przypadek kliniczny', page('Przypadek kliniczny', slide(
    7, 'A · Diagnostyka i klasyfikacja', 'Bolesne uwypuklenie dziąsła', fig7 + card(case, '1', 30), pill('Przypadek kliniczny', BUT, KREM))))

# 08 omówienie
colA = f'<div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {LAS}; margin-bottom: 14px">U pacjenta z zapaleniem przyzębia</div>' + bullets([
    ('zaostrzenie choroby', False), ('po skalingu: złogi wciśnięte w głąb kieszonki', False), ('po antybiotyku ogólnym', False)], 21, 12)
colB = f'<div style="font-size: 13px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: {LAS}; margin-bottom: 14px">Bez zapalenia przyzębia</div>' + bullets([
    ('ciało obce w kieszonce, np. łuska popcornu albo nić', False), ('zmiany korzenia', False)], 21, 12)
top8 = card(bullets([('<span style="font-weight: 800">Ostry stan:</span> ból, obrzęk, ruchomość zęba, ropa z kieszonki', True)], 24), '0 0 auto', 26)
callout = f'<div style="box-sizing: border-box; background: {BUT}; color: {KREM}; border-radius: 22px; padding: 22px 30px; font-size: 22px; line-height: 1.35">Ropień przyzębny to <span style="font-weight: 800">najczęstsza przyczyna utraty zębów</span> w leczeniu podtrzymującym.</div>'
files['S08-omowienie.dc.html'] = ('Omówienie przypadku', page('Rozpoznanie: ropień przyzębny', slide(
    8, 'A · Diagnostyka i klasyfikacja', 'Rozpoznanie: ropień przyzębny',
    f'<div style="flex: 1; display: flex; flex-direction: column; gap: 20px">{top8}<div style="display: flex; gap: 20px">{card(colA, "1", 26)}{card(colB, "1", 26)}</div>{callout}</div>',
    pill('Omówienie przypadku', BUT, KREM))))

for name, (_, html) in files.items():
    open(os.path.join(ROOT, name), 'w').write(html)

order = list(files.keys())
boards = {}
for i, name in enumerate(order):
    boards[name] = {'x': (i % 4) * 1360, 'y': (i // 4) * 840, 'w': 1280, 'h': 720, 'title': f'{i + 1:02d} · {files[name][0]}'}
canvas = {
    'v': 3,
    'createdOnFiles': {'v': 1, 'at': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')},
    'title': 'Mockup prezentacji · Kurs na LDEK · Periodontologia',
    'launch': {'view': 'canvas'},
    'pages': [],
    'boards': boards,
    'order': order,
    'notes': {'naglowek': {'x': 0, 'y': -300, 'text': 'Mockup prezentacji · Kurs na LDEK', 'kind': 'title1', 'maxW': 5360}},
    'designSystems': [],
}
json.dump(canvas, open(os.path.join(ROOT, 'canvas.json'), 'w'), ensure_ascii=False, indent=1)
print(order, [len(files[n][1]) for n in order])
