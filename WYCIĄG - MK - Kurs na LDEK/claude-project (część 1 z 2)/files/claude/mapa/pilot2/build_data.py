import json, re
A = json.load(open('/home/claude/atlas_v3.json'))
CEL = {c['id']: c for c in A['cele']}
LEK = {l['id']: l for l in A['leki']}

def targets(ids):
    D = {}
    for c in ids:
        t = CEL.get(c)
        D[c] = {'n': t['nazwa'] if t else None, 'e': t.get('efekt', '') if t else '', 'l': t.get('lokalizacja', '') if t else '', 'd': []}
    for l in A['leki']:
        for x in l.get('cele', []):
            if x['cel'] in D:
                D[x['cel']]['d'].append({'id': l['id'], 'n': l['nazwa'], 'a': x.get('dzialanie', ''), 'B': bool(l.get('B')),
                                         'g': l.get('grupa', ''), 'm': l.get('mechanizm', ''), 'cele': [y['cel'] for y in l.get('cele', [])]})
    for t in D.values():
        t['d'].sort(key=lambda d: (not d['B'], d['n']))
    return D

def st(l): return l.get('stomatologia', '') or ''
def rx(r, excl=()): return [l['id'] for l in A['leki'] if re.search(r, st(l), re.I) and l['id'] not in excl]

LA = ['artykaina', 'lidokaina', 'mepiwakaina', 'prylokaina', 'bupiwakaina', 'lewobupiwakaina', 'ropiwakaina', 'benzokaina', 'tetrakaina',
      'prokaina', 'chloroprokaina', 'kokaina', 'adrenalina-w-znieczuleniu-miejscowym', 'felipresyna']
TETRA = [i for i in LEK if re.search(r'tetracyklin', LEK[i].get('grupa', '') + ' ' + i, re.I) and re.search(r'przebarw|zęb', st(LEK[i]), re.I)]
TK = {
 'tk-szkliwo': ('szkliwo', 'Fluor wbudowuje się w hydroksyapatyt (powstaje fluoroapatyt, mniej rozpuszczalny w kwasach) → profilaktyka próchnicy; nadmiar w okresie mineralizacji → fluoroza. Część środków barwi powierzchnię zęba z zewnątrz (chlorheksydyna).',
                rx(r'fluoroz|przebarwi', excl=set(TETRA) | {'chlorochina', 'hydroksychlorochina'})),
 'tk-zebina': ('zębina', 'Tetracykliny chelatują wapń i wbudowują się w mineralizującą się zębinę (i szkliwo) → trwałe żółto-szare przebarwienia. Dlatego nie u dzieci w okresie mineralizacji zębów i nie w ciąży.', TETRA),
 'tk-miazga': ('miazga i nerw', 'Leki miejscowo znieczulające blokują od wewnątrz kanały sodowe bramkowane napięciem (NaV) we włóknach nerwowych → brak potencjału czynnościowego. W ropniu i ostrym zapaleniu miazgi kwaśne środowisko jonizuje lek (słaba zasada) → słabsze znieczulenie. Wazokonstryktor przedłuża działanie i zmniejsza toksyczność.',
                [i for i in LA if i in LEK]),
 'tk-naczynia': ('naczynia: krwawienie po zabiegu', 'Krwawienie po ekstrakcji nasilają leki przeciwkrzepliwe (VKA, DOAC, heparyny), przeciwpłytkowe, NLPZ i SSRI. Prostą ekstrakcję zwykle wykonuje się bez odstawiania leku, z miejscową hemostazą (kwas traneksamowy).',
                rx(r'krwawien|\bINR\b|krwotok|hemostaz', excl={'mepiwakaina'})),
 'tk-dziaslo': ('dziąsło i przyzębie', 'Polekowy przerost dziąseł: fenytoina, cyklosporyna i blokery kanałów wapniowych (najczęściej nifedypina). Nasila go płytka nazębna, więc podstawą jest higiena i kontrola periodontologiczna.', rx(r'przerost\w* dzi')),
 'tk-kosc': ('kość wyrostka zębodołowego', 'MRONJ: martwica kości szczęk związana z lekami antyresorpcyjnymi (bisfosfoniany, denozumab) i niektórymi innymi lekami. Przed leczeniem sanacja jamy ustnej; zabiegi możliwie mało urazowe.',
             rx(r'martwic\w* (kości|żuchw|szczęk)|MRONJ|\bONJ')),
 'tk-sluzowka': ('błona śluzowa i ślina', 'Działanie antycholinergiczne (cholinolityki, TLPD, leki przeciwhistaminowe I generacji, część neuroleptyków) zmniejsza wydzielanie śliny → suchość, próchnica, kandydoza. Wziewne glikokortykosteroidy sprzyjają kandydozie (płukanie ust po inhalacji).',
                 rx(r'suchoś|kserostom|kandyd|pleśniawk|grzybic|przebarwienia błony śluzowej')),
}
def tissues():
    D = {}
    for k, (n, e, ids) in TK.items():
        ds = []
        for i in dict.fromkeys(ids):
            l = LEK[i]
            ds.append({'id': i, 'n': l['nazwa'], 'a': '', 'B': bool(l.get('B')), 'g': l.get('grupa', ''), 'm': st(l), 'cele': [k]})
        ds.sort(key=lambda d: (not d['B'], d['n']))
        D[k] = {'n': n, 'e': e, 'tk': True, 'd': ds}
    return D
if __name__ == '__main__':
    for k, v in tissues().items(): print(k, len(v['d']), [d['id'] for d in v['d']][:20])
