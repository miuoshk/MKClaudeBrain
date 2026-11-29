"""Poprawki po pptxgenjs: kolory motywu (pptxgenjs zostawia paletę Office), nazwy pól, wyrównanie w pionie
i zerowe marginesy w układach, pola obrazu i tabeli, stopka jako prawdziwy placeholder typu ftr (Wstaw → Nagłówek
i stopka działa), język pl-PL, zaokrąglone karty i makieta.
Użycie: python3 fix.py szablon.pptx rejestr-pol.json motyw.json
"""
import json, re, sys, zipfile, shutil, os, tempfile

SRC, REG, MOTYW = sys.argv[1], sys.argv[2], sys.argv[3]
reg = json.load(open(REG, encoding='utf8'))
motyw = json.load(open(MOTYW, encoding='utf8'))
ANCHOR = {'top': 't', 'middle': 'ctr', 'bottom': 'b', 'ctr': 'ctr', 't': 't', 'b': 'b'}
NAZWY = {
    'stopka': 'Stopka', 'etykieta': 'Etykieta sekcji', 'tytul': 'Tytuł', 'podtytul': 'Podtytuł', 'tresc': 'Treść',
    'numer': 'Numer części', 'zdanie': 'Zdanie', 'lewa-naglowek': 'Lewa karta: nagłówek', 'lewa-lista': 'Lewa karta: lista',
    'prawa-naglowek': 'Prawa karta: nagłówek', 'prawa-lista': 'Prawa karta: lista', 'tabela': 'Tabela', 'wykres': 'Wykres',
    'wniosek-naglowek': 'Wniosek: nagłówek', 'wniosek': 'Wniosek', 'makieta': 'Makieta', 'opis': 'Opis', 'cytat': 'Cytat',
    'podpis': 'Podpis', 'kontakt': 'Kontakt', 'karta-naglowek': 'Ciemna karta: nagłówek', 'karta-lista': 'Ciemna karta: lista',
}
for i in range(1, 5):
    NAZWY[f'liczba{i}'] = f'Kafel {i}: liczba'; NAZWY[f'opis{i}'] = f'Kafel {i}: opis'; NAZWY[f'zmiana{i}'] = f'Kafel {i}: zmiana'
FTR_IDX = '11'

tmp = tempfile.mkdtemp()
with zipfile.ZipFile(SRC) as z:
    z.extractall(tmp)

def rd(p): return open(os.path.join(tmp, p), encoding='utf8').read()
def wr(p, s): open(os.path.join(tmp, p), 'w', encoding='utf8').write(s)

SP_RE = re.compile(r'<p:sp>.*?</p:sp>', re.S)
PH_RE = re.compile(r'<p:ph\s+idx="(\d+)"\s+(?:type="(\w+)"\s+)?hasCustomPrompt="1"\s*/>', re.S)
TYP_WG_NAZWY = {'makieta': 'pic', 'tabela': 'tbl'}
PROMPT_WG_NAZWY = {'makieta': 'Wstaw makietę (16:10, dane przykładowe)', 'tabela': 'Wstaw tabelę: nagłówek szron, maks. 7 wierszy i 4 kolumny'}

def set_bodypr(sp, anchor, insets=True):
    def repl(m):
        attrs = m.group(1)
        attrs = re.sub(r'\s(lIns|tIns|rIns|bIns|anchor)="[^"]*"', '', attrs)
        extra = (' lIns="0" tIns="0" rIns="0" bIns="0"' if insets else '') + f' anchor="{anchor}"'
        return f'<a:bodyPr{attrs}{extra}>'
    return re.sub(r'<a:bodyPr([^>]*)>', repl, sp, count=1)

# motyw: paleta i nazwa (pptxgenjs wpisuje paletę Office)
SLOTS = ['dk1', 'lt1', 'dk2', 'lt2', 'accent1', 'accent2', 'accent3', 'accent4', 'accent5', 'accent6', 'hlink', 'folHlink']
tp = 'ppt/theme/theme1.xml'
tx = rd(tp)
nazwa = motyw['name'].replace('&', '&amp;').replace('<', '&lt;').replace('"', '&quot;')
scheme = f'<a:clrScheme name="{nazwa}">' + ''.join(f'<a:{k}><a:srgbClr val="{motyw["colors"][k].upper()}"/></a:{k}>' for k in SLOTS) + '</a:clrScheme>'
tx = re.sub(r'<a:clrScheme\b[\s\S]*?</a:clrScheme>', lambda m: scheme, tx, count=1)
tx = re.sub(r'(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"', lambda m: m.group(1) + nazwa + '"', tx)
wr(tp, tx)

layout_files = sorted(f for f in os.listdir(os.path.join(tmp, 'ppt/slideLayouts')) if f.endswith('.xml'))
layout_by_name = {}
footer_idx_by_layout = {}   # layout file -> original idx of the footer placeholder
ph_names_by_layout = {}     # layout file -> {idx: name}
master_footer_sp = None

for lf in layout_files:
    p = f'ppt/slideLayouts/{lf}'
    x = rd(p)
    name = re.search(r'<p:cSld name="([^"]*)"', x).group(1)
    layout_by_name[name] = lf
    fields = {str(f['idx']): f for f in reg.get(name, [])}
    ph_names_by_layout[lf] = {}
    def fix_sp(m):
        global master_footer_sp
        sp = m.group(0)
        ph = PH_RE.search(sp)
        if not ph:
            return sp
        idx, typ = ph.group(1), ph.group(2)
        f = fields.get(idx)
        if not f:
            return sp
        nice = NAZWY.get(f['name'], f['name'])
        sp = re.sub(r'<p:cNvPr id="(\d+)" name="[^"]*">', rf'<p:cNvPr id="\1" name="{nice}">', sp, count=1)
        sp = sp.replace('<p:cNvSpPr/>', '<p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>', 1)
        if f['name'] in TYP_WG_NAZWY:   # pole obrazu albo tabeli (pptxgenjs zapisał je bez typu)
            typ = TYP_WG_NAZWY[f['name']]
            sp = PH_RE.sub(f'<p:ph type="{typ}" sz="quarter" idx="{idx}"/>', sp, count=1)
            if typ == 'pic':
                sp = sp.replace('<a:prstGeom prst="rect"><a:avLst></a:avLst></a:prstGeom>', '<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 4441"/></a:avLst></a:prstGeom>', 1)
            sp = re.sub(r'<a:p>.*?</a:p>', f'<a:p><a:r><a:rPr lang="pl-PL" sz="1800"/><a:t>{PROMPT_WG_NAZWY[f["name"]]}</a:t></a:r></a:p>', sp, count=1, flags=re.S)
            ph_names_by_layout[lf][idx] = nice
            return sp
        sp = set_bodypr(sp, ANCHOR.get(f['valign'], 't'), insets=(typ != 'chart'))
        if f['name'] == 'stopka':
            footer_idx_by_layout[lf] = idx
            sp = PH_RE.sub(f'<p:ph type="ftr" sz="quarter" idx="{FTR_IDX}"/>', sp, count=1)
            if master_footer_sp is None and 'zenit · temat pokazu' == f['prompt']:
                master_footer_sp = sp
        else:
            sp = PH_RE.sub(f'<p:ph idx="{idx}" type="{typ}" hasCustomPrompt="1"/>', sp, count=1)
        ph_names_by_layout[lf][idx] = nice
        return sp
    x = SP_RE.sub(fix_sp, x)
    # karty i kafle w układach: pptxgenjs zapisuje je jako zwykłe prostokąty — zaokrąglij (22 px)
    def zaokraglij(m):
        sp = m.group(0)
        nm = re.search(r'<p:cNvPr id="\d+" name="([^"]*)"', sp)
        if '<p:ph' in sp or not nm or not re.match(r'(Karta|Kafel|Ramka)', nm.group(1)): return sp
        ext = re.search(r'<a:ext cx="(\d+)" cy="(\d+)"/>', sp)
        if not ext: return sp
        adj = round(22 / 144 * 914400 / min(int(ext.group(1)), int(ext.group(2))) * 100000)
        return re.sub(r'<a:prstGeom prst="rect"><a:avLst>.*?</a:avLst></a:prstGeom>', f'<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val {adj}"/></a:avLst></a:prstGeom>', sp, count=1, flags=re.S)
    x = SP_RE.sub(zaokraglij, x)
    x = x.replace('lang="en-US"', 'lang="pl-PL"')
    wr(p, x)

# wzorzec: dodaj placeholder stopki (żeby okno Nagłówek i stopka widziało stopkę)
mp = 'ppt/slideMasters/slideMaster1.xml'
mx = rd(mp)
if master_footer_sp and 'type="ftr"' not in mx:
    sp = master_footer_sp.replace('name="Stopka"', 'name="Stopka"')
    mx = mx.replace('</p:spTree>', sp + '</p:spTree>', 1)
mx = mx.replace('lang="en-US"', 'lang="pl-PL"')
wr(mp, mx)

# slajdy: nazwy pól, stopka ftr, język, zaokrąglona makieta
slide_files = sorted(f for f in os.listdir(os.path.join(tmp, 'ppt/slides')) if f.endswith('.xml'))
for sf in slide_files:
    p = f'ppt/slides/{sf}'
    x = rd(p)
    rels = rd(f'ppt/slides/_rels/{sf}.rels')
    lf = re.search(r'slideLayouts/(slideLayout\d+\.xml)', rels).group(1)
    names = ph_names_by_layout.get(lf, {})
    fidx = footer_idx_by_layout.get(lf)
    def fix_sp(m):
        sp = m.group(0)
        ph = PH_RE.search(sp)
        if not ph:
            return sp
        idx, typ = ph.group(1), ph.group(2)
        nice = names.get(idx)
        if typ is None:   # puste pole obrazu/tabeli, które pptxgenjs kopiuje na slajd
            return ''
        if typ == 'pic':
            return PH_RE.sub(f'<p:ph type="pic" sz="quarter" idx="{idx}"/>', sp, count=1)
        if nice:
            sp = re.sub(r'<p:cNvPr id="(\d+)" name="[^"]*">', rf'<p:cNvPr id="\1" name="{nice}">', sp, count=1)
        sp = sp.replace('<p:cNvSpPr/>', '<p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr>', 1)
        if fidx and idx == fidx:
            sp = PH_RE.sub(f'<p:ph type="ftr" sz="quarter" idx="{FTR_IDX}"/>', sp, count=1)
        else:
            sp = PH_RE.sub(f'<p:ph idx="{idx}" type="{typ}"/>', sp, count=1)
        return sp
    x = SP_RE.sub(fix_sp, x)
    # obraz w polu makiety i wykres w polu wykresu: czyste odwołania do pól układu
    x = re.sub(r'<p:ph\s+idx="(\d+)"\s+type="chart"\s+hasCustomPrompt="1"\s*/>', r'<p:ph type="chart" sz="quarter" idx="\1"/>', x)
    x = re.sub(r'(<p:pic>(?:(?!</p:pic>).)*?)<p:ph\s+idx="(\d+)"\s+hasCustomPrompt="1"\s*/>', r'\1<p:ph type="pic" sz="quarter" idx="\2"/>', x, flags=re.S)
    # tabela: pptxgenjs nie wiąże tabeli z polem układu — zwiąż, jeśli układ ma pole tbl
    tbl_idx = next((i for i, n in names.items() if n == 'Tabela'), None)
    if tbl_idx and '<a:tbl>' in x and 'type="tbl"' not in x:
        x = x.replace('<p:nvPr><p:extLst>', f'<p:nvPr><p:ph type="tbl" sz="quarter" idx="{tbl_idx}"/><p:extLst>', 1)
    # slajd z bursztynową kropką nowego wątku: etykieta przesunięta o 36 px w prawo
    if 'Kropka nowego wątku' in x:
        def shift(m):
            sp = m.group(0)
            if 'name="Etykieta sekcji"' not in sp: return sp
            def xf(mm):
                off, ext = int(mm.group(1)), int(mm.group(2))
                d = 36 * 9525
                return f'<a:off x="{off + d}" y="{mm.group(3)}"/><a:ext cx="{ext - d}" cy="{mm.group(4)}"/>'
            return re.sub(r'<a:off x="(\d+)" y="(\d+)"/><a:ext cx="(\d+)" cy="(\d+)"/>', lambda mm: xf(type('M', (), {'group': lambda self, i: [None, mm.group(1), mm.group(3), mm.group(2), mm.group(4)][i]})()), sp, count=1)
        x = SP_RE.sub(shift, x)
    # obraz w polu makiety: zaokrąglone rogi 22 px
    if 'makieta-oblozenie' in x or 'Makieta ekranu' in x:
        x = re.sub(r'(<p:pic>(?:(?!</p:pic>).)*?Makieta ekranu(?:(?!</p:pic>).)*?)<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>',
                   r'\1<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 4441"/></a:avLst></a:prstGeom>', x, flags=re.S)
    x = x.replace('lang="en-US"', 'lang="pl-PL"')
    wr(p, x)

# ścieżki w descr obrazów (alt text) — zostaw tylko nazwę pliku; kontrola kolorów; poprawka osi wykresu
for root, _, files in os.walk(os.path.join(tmp, 'ppt')):
    for f in files:
        if not f.endswith('.xml'): continue
        p = os.path.join(root, f); s = open(p, encoding='utf8').read()
        s2 = re.sub(r'descr="[^"]*/([^"/]+)"', r'descr="\1"', s)
        bad = re.search(r'<a:srgbClr val="((?![0-9A-Fa-f]{6}")[^"]*)"', s2)
        if bad:
            raise SystemExit(f'{f}: srgbClr val="{bad.group(1)}" to nie kolor hex — w build.js kolor ze schematu trafił do opcji, która bierze tylko hex')
        s2 = s2.replace('<c:crossesAt val="autoZero"/>', '<c:crosses val="autoZero"/>')
        if s2 != s: open(p, 'w', encoding='utf8').write(s2)

out = SRC
os.remove(out)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    # [Content_Types].xml first
    z.write(os.path.join(tmp, '[Content_Types].xml'), '[Content_Types].xml')
    for root, _, files in os.walk(tmp):
        for f in files:
            full = os.path.join(root, f); arc = os.path.relpath(full, tmp)
            if arc == '[Content_Types].xml': continue
            z.write(full, arc)
shutil.rmtree(tmp)
print('stopki:', footer_idx_by_layout)
print('układy:', list(layout_by_name))
