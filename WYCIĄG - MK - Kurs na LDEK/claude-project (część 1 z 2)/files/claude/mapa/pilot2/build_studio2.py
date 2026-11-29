import json, re, sys
sys.path.insert(0, '.')
from prep_servier import build
from specs import SERCE, NEFRON, ZAB
from build_data import targets, tissues
ATTR = 'Ilustracja bazowa: <a href="https://smart.servier.com" target="_blank" rel="noopener">Servier Medical Art</a>, licencja <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Zmiany: wycięcie fragmentu, warstwy interaktywne i podpisy.'
syn = open('/home/claude/mapa/pilot/synapsa-adrenergiczna.svg').read()
svgs = {'serce': build(SERCE), 'nefron': build(NEFRON), 'zab': build(ZAB)}
for k, v in svgs.items(): open(k + '.svg', 'w').write(v)
SCH = [
 dict(id='synapsa', t='Synapsa adrenergiczna', poziom=3, svg=syn, attr='', q='Gdzie działa {lek}?',
      intro=dict(h='Gdzie celują leki układu współczulnego?', p='Kliknij element synapsy: enzym, transporter albo receptor. Zobaczysz leki, które w niego trafiają.',
                 hint='Synteza (tyrozyna → DOPA → dopamina → NA) → pęcherzyk (VMAT2) → uwalnianie → receptory α i β → koniec działania: wychwyt (NET) i rozkład (MAO, COMT).')),
 dict(id='serce', t='Serce · układ przewodzący', poziom=2, svg=svgs['serce'], attr=ATTR, q='Gdzie w sercu działa {lek}?',
      intro=dict(h='Rozrusznik, przewodzenie, skurcz', p='Kliknij węzeł SA, węzeł AV, pęczek Hisa albo mięsień. Każdy obszar zbiera kilka celów z atlasu: kanały, receptory i pompę.',
                 hint='Łańcuch: węzeł SA (prąd If, HCN) nadaje rytm → węzeł AV (kanały Ca²⁺ typu L) opóźnia przewodzenie → pęczek Hisa i włókna Purkinjego (szybki Na⁺) → kardiomiocyty: Ca²⁺ wyzwala skurcz, K⁺ repolaryzuje. Leki przeciwarytmiczne celują w kolejne ogniwa.')),
 dict(id='nefron', t='Nefron · diuretyki', poziom=2, svg=svgs['nefron'], attr=ATTR, q='W którym odcinku nefronu działa {lek}?',
      intro=dict(h='Gdzie działają leki moczopędne?', p='Kliknij odcinek nefronu, żeby zobaczyć jego transportery i leki.',
                 hint='Im wcześniej w nefronie lek blokuje wchłanianie Na⁺, tym więcej sodu dociera dalej, ale późniejsze odcinki część odzyskują. Pętlowe (NKCC2) działają najsilniej, tiazydy (NCC) słabiej, oszczędzające potas (ENaC, MR) najsłabiej, ale chronią K⁺.')),
 dict(id='zab', t='Ząb i przyzębie · stomatologia', poziom=2, svg=svgs['zab'], attr=ATTR, q='Gdzie w jamie ustnej widać działanie lub skutek uboczny: {lek}?',
      intro=dict(h='Leki oczami stomatologa', p='Soczewka stomatologiczna atlasu: kliknij tkankę, żeby zobaczyć leki, które ją zmieniają, i co z tego wynika przy fotelu.',
                 hint='Szkliwo i zębina: fluor, tetracykliny. Dziąsło: polekowy przerost. Kość: MRONJ. Miazga i nerw: znieczulenie. Naczynia: krwawienie po ekstrakcji. Ślina: suchość i kandydoza.')),
]
need = set()
for s in SCH:
    for m in re.finditer(r'data-cel="([^"]+)"', s['svg']): need |= set(m.group(1).split())
D = targets(sorted(c for c in need if not c.startswith('tk-')))
D.update(tissues())
t = open('studio2_template.html').read()
js = open('studio2.js').read()
dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
html = t.replace('__DATA__', dump(D)).replace('__SCH__', dump(SCH)).replace('__JS__', js)
html = html.replace('<div class="sub">FARMAKOLOGIA · PILOT · KONTRAKT SVG v1</div>', '<div class="sub">FARMAKOLOGIA · PILOT · KONTRAKT SVG v1.1 · BAZA SERVIER</div>')
open('studio_map.html', 'w').write(html)
print(len(html), {k: len(v['d']) for k, v in D.items()})
