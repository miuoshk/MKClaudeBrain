import json,re,sys
sys.path.insert(0,'.')
from tkanki import tissues
SV='/home/claude/mapa/svg/'
A=json.load(open('/home/claude/atlas/py/d_final.json'))
CEL={c['id']:c for c in A['cele']}; LEK={l['id']:l for l in A['leki']}
TK=json.load(open('tkanki.json')) if __import__('os').path.exists('tkanki.json') else tissues()
ATTR='Ilustracja bazowa: <a href="https://smart.servier.com" target="_blank" rel="noopener">Servier Medical Art</a> (Servier), licencja <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Zmiany: wycięcie, kompozycja, warstwy interaktywne i podpisy.'
NODES=[
 dict(id='cialo',poziom=1,rodzice=[],tytul='Człowiek',krotko='Człowiek',svg='cialo.svg',
      intro=dict(h='Gdzie w ciele działa lek?',p='Kliknij narząd, żeby zobaczyć cele molekularne i leki, które w nie trafiają. Narządy ze strzałką › mają kolejny poziom: przekrój narządu, a potem komórkę lub synapsę.',lancuch='Ciało → narząd → tkanka lub komórka → cel molekularny (receptor, enzym, kanał, transporter) → lek. Ten sam cel w kilku narządach = działanie lecznicze w jednym i niepożądane w drugim.'),
      quiz='W którym narządzie działa {lek}?'),
 dict(id='serce',poziom=2,rodzice=['cialo'],tytul='Serce · układ przewodzący',krotko='Serce',svg='serce.svg',
      intro=dict(h='Rozrusznik, przewodzenie, skurcz',p='Kliknij węzeł SA, węzeł AV, pęczek Hisa albo mięsień. Każdy obszar zbiera kilka celów z atlasu: kanały, receptory i pompę.',lancuch='Węzeł SA (prąd If, HCN) nadaje rytm → węzeł AV (kanały Ca²⁺ typu L) opóźnia przewodzenie → pęczek Hisa i włókna Purkinjego (szybki Na⁺) → kardiomiocyty: Ca²⁺ wyzwala skurcz, K⁺ repolaryzuje. Leki przeciwarytmiczne celują w kolejne ogniwa.'),
      quiz='Gdzie w sercu działa {lek}?'),
 dict(id='nefron',poziom=2,rodzice=['cialo'],tytul='Nerka · nefron',krotko='Nefron',svg='nefron.svg',
      intro=dict(h='Gdzie działają leki moczopędne?',p='Kliknij odcinek nefronu, żeby zobaczyć jego transportery i leki.',lancuch='Im wcześniej w nefronie lek blokuje wchłanianie Na⁺, tym więcej sodu dociera dalej, ale późniejsze odcinki część odzyskują. Pętlowe (NKCC2) działają najsilniej, tiazydy (NCC) słabiej, oszczędzające potas (ENaC, MR) najsłabiej, ale chronią K⁺.'),
      quiz='W którym odcinku nefronu działa {lek}?'),
 dict(id='jama-ustna',poziom=2,rodzice=['cialo'],tytul='Jama ustna',krotko='Jama ustna',svg='jama-ustna.svg',
      intro=dict(h='Leki oczami stomatologa',p='Kliknij strukturę jamy ustnej. Zęby otwierają przekrój zęba z tkankami.',lancuch='Śluzówka: suchość (działanie antycholinergiczne) → próchnica i kandydoza. Dziąsła: polekowy przerost. Wargi: opryszczka (HSV). Język: zaburzenia smaku. Ślinianki dojdą w kolejnej partii.'),
      quiz='Gdzie w jamie ustnej widać działanie lub skutek uboczny: {lek}?'),
 dict(id='zab',poziom=3,rodzice=['jama-ustna'],tytul='Ząb w przekroju',krotko='Ząb',svg='zab.svg',
      intro=dict(h='Tkanki zęba i leki',p='Kliknij tkankę zęba, żeby zobaczyć leki, które ją zmieniają, i co z tego wynika przy fotelu.',lancuch='Szkliwo: fluor. Zębina: tetracykliny (przebarwienia). Miazga i nerw: znieczulenie miejscowe (NaV). Dziąsło i ozębna: polekowy przerost. Kość wyrostka: MRONJ. Naczynia: krwawienie po ekstrakcji.'),
      quiz='Gdzie w zębie działa lub szkodzi {lek}?'),
 dict(id='synapsa-adrenergiczna',poziom=3,rodzice=['cialo','serce'],tytul='Synapsa adrenergiczna',krotko='Synapsa adrenergiczna',svg='synapsa-adrenergiczna.svg',
      intro=dict(h='Gdzie celują leki układu współczulnego?',p='Kliknij element synapsy: enzym, transporter albo receptor. Zobaczysz leki, które w niego trafiają.',lancuch='Synteza (tyrozyna → DOPA → dopamina → NA) → pęcherzyk (VMAT2) → uwalnianie → receptory α i β → koniec działania: wychwyt (NET) i rozkład (MAO, COMT).'),
      quiz='Gdzie w synapsie działa {lek}?'),
 dict(id='patogeny',poziom=2,rodzice=['cialo'],tytul='Drobnoustroje i pasożyty',krotko='Patogeny',svg='patogeny.svg',
      intro=dict(h='W co celują leki przeciwdrobnoustrojowe?',p='Kliknij drobnoustrój. Bakteria i HIV ze strzałką › mają przekrój ze strukturami, w które trafiają leki.',lancuch='Toksyczność wybiórcza: lek trafia w strukturę, której człowiek nie ma (ściana peptydoglikanowa, rybosom 70S, ergosterol, odwrotna transkryptaza) albo która jest wyraźnie inna (DHFR bakterii, β-tubulina robaków). Im bardziej cel podobny do ludzkiego, tym więcej działań niepożądanych.'),
      quiz='Na jaki drobnoustrój działa {lek}?'),
 dict(id='bakteria',poziom=3,rodzice=['patogeny'],tytul='Bakteria w przekroju',krotko='Bakteria',svg='bakteria.svg',
      intro=dict(h='Gdzie trafiają antybiotyki?',p='Kliknij strukturę bakterii: ścianę, błonę, cytoplazmę, rybosomy albo nukleoid.',lancuch='Ściana (β-laktamy, glikopeptydy) → błona (polimyksyny, daptomycyna) → cytoplazma: foliany (sulfonamidy + trimetoprim) → rybosom 30S (aminoglikozydy, tetracykliny) i 50S (makrolidy, linkozamidy, linezolid) → DNA: gyraza i topoizomeraza IV (fluorochinolony), polimeraza RNA (ryfampicyna).'),
      quiz='W którą strukturę bakterii trafia {lek}?'),
 dict(id='hiv',poziom=3,rodzice=['patogeny'],tytul='Wirion HIV',krotko='HIV',svg='hiv.svg',
      intro=dict(h='Cykl HIV i leki',p='Kliknij element wirionu, żeby zobaczyć leki blokujące ten etap.',lancuch='Przyłączenie (gp120 → CD4 + CCR5: marawirok) → fuzja (gp41: enfuwirtyd) → odwrotna transkrypcja (NRTI, NNRTI) → integracja (INSTI) → dojrzewanie (inhibitory proteazy) i kapsyd (lenakapawir).'),
      quiz='Który etap cyklu HIV blokuje {lek}?'),
 dict(id='mozg',poziom=2,rodzice=['cialo'],tytul='Mózg · przekroje',krotko='Mózg',svg='mozg.svg',
      intro=dict(h='Gdzie w OUN działa lek?',p='Lewy obraz: przekrój strzałkowy (kora, podwzgórze, przysadka, pień i rdzeń). Prawy: przekrój czołowy (jądra podstawy, wzgórze, hipokamp). Obszary ze strzałką › otwierają synapsę.',lancuch='Ten sam receptor w różnych miejscach daje różne efekty: D₂ w prążkowiu (objawy pozapiramidowe), w układzie mezolimbicznym (działanie przeciwpsychotyczne), w przysadce (hiperprolaktynemia) i w strefie chemowrażliwej (działanie przeciwwymiotne).'),
      quiz='W której części mózgu działa {lek}?'),
 dict(id='synapsa-dopaminergiczna',poziom=3,rodzice=['mozg'],tytul='Synapsa dopaminergiczna',krotko='Synapsa DA',svg='synapsa-dopaminergiczna.svg',
      intro=dict(h='Choroba Parkinsona, psychozy, ADHD',p='Kliknij enzym, transporter albo receptor synapsy dopaminergicznej.',lancuch='Tyrozyna → L-DOPA (hydroksylaza tyrozyny) → dopamina (dekarboksylaza DOPA) → pęcherzyk (VMAT2) → receptory D₁ i D₂ → koniec działania: wychwyt (DAT), rozkład (MAO-B, COMT). Parkinson: dodajemy DA (lewodopa + karbidopa) lub hamujemy jej rozkład. Psychoza: blokujemy D₂.'),
      quiz='Gdzie w synapsie dopaminergicznej działa {lek}?'),
 dict(id='synapsa-serotoninergiczna',poziom=3,rodzice=['mozg'],tytul='Synapsa serotoninergiczna',krotko='Synapsa 5-HT',svg='synapsa-serotoninergiczna.svg',
      intro=dict(h='Depresja, lęk, wymioty',p='Kliknij element synapsy serotoninergicznej.',lancuch='Tryptofan → 5-HTP (hydroksylaza tryptofanu) → serotonina (AADC) → pęcherzyk (VMAT2) → receptory 5-HT (5-HT₃ to kanał jonowy, reszta to GPCR) → koniec działania: wychwyt (SERT, cel SSRI) i rozkład (MAO-A). SSRI + IMAO = ryzyko zespołu serotoninowego.'),
      quiz='Gdzie w synapsie serotoninergicznej działa {lek}?'),
 dict(id='synapsa-gaba',poziom=3,rodzice=['mozg'],tytul='Synapsa GABA-ergiczna',krotko='Synapsa GABA',svg='synapsa-gaba.svg',
      intro=dict(h='Padaczka, lęk, sen, znieczulenie',p='Kliknij kanał, transporter, enzym albo receptor. Tu są też cele leków przeciwpadaczkowych na zakończeniu presynaptycznym.',lancuch='Glutaminian → GABA (GAD) → pęcherzyk (SV2A: lewetyracetam) → receptor GABA-A (kanał Cl⁻: benzodiazepiny ↑częstość, barbiturany ↑czas otwarcia) i GABA-B (baklofen) → koniec: wychwyt (GAT-1: tiagabina), rozkład (transaminaza GABA: wigabatryna). Presynaptycznie hamujemy pobudzenie: kanał Na⁺ i Ca²⁺ (α₂δ).'),
      quiz='Gdzie w synapsie GABA-ergicznej działa {lek}?'),
]
def hsmeta(nid,svg):
    out=[];k=0
    def fix(m):
        nonlocal k
        g=m.group(0)
        if ' id="' not in g: g=g.replace('<g ',f'<g id="{nid}-hs-{k}" ',1)
        k+=1; return g
    svg=re.sub(r'<g class="hs[^"]*"[^>]*>',fix,svg)
    for g in re.findall(r'<g [^>]*class="hs[^"]*"[^>]*>|<g class="hs[^"]*"[^>]*>',svg):
        a=lambda n:(re.search(n+r'="([^"]*)"',g) or [None,None])[1]
        out.append(dict(id=a('id'),n=a('data-nazwa'),c=(a('data-cel') or '').split(),t=a('data-typ'),o=a('data-otworz'),org=a('data-org')))
    return svg,out
for N in NODES:
    s=open(SV+N['svg']).read()
    s,N['hs']=hsmeta(N['id'],s); N['_svg']=s
    N['atrybucja']=ATTR if 'data-baza="servier"' in s else 'Ilustracja własna (schemat ZENIT).'
# dane celów
need=set()
for N in NODES:
    for h in N['hs']: need|=set(h['c'])
D={}
drugs_of={}
for l in A['leki']:
    for x in l['cele']: drugs_of.setdefault(x['cel'],[]).append((l['id'],x['dzialanie']))
for c in sorted(need):
    if c.startswith('tk-'):
        t=TK.get(c); D[c]={'n':t['n'],'e':t['e'],'tk':1,'d':[[i,''] for i in t['leki'] if i in LEK]} if t else None
    elif '@' in c:
        base,f=c.split('@');t=CEL.get(base)
        OBW={'feksofenadyna','cetyryzyna','lewocetyryzyna','loratadyna','desloratadyna','bilastyna','rupatadyna','lewokabastyna','azelastyna','olopatadyna','ketotifen','epinastyna',
             'ipratropium','tiotropium','glikopironium','rewefenacyna','aklidynium','umeklidynium','trospium','butylobromek-hioscyny','oksytropium',
             'loperamid','metylnaltrekson','naloksegol','alwimopan','eluksadolina',
             'neostygmina','pirydostygmina','edrofonium','ambenonium','itopryd','pralidoksym','obidoksym','distygmina'}
        FL={'antyarytmiczne':lambda l,a:re.search(r'arytm|rytmu',l['grupa']+' '+' '.join(l['wskazania']),re.I),
            'osrodkowe':lambda l,a:re.search(r'padacz|neuroprotek|przeciwspast',l['grupa'],re.I),
            'oun':lambda l,a:l['id'] not in OBW,
            'agonisci':lambda l,a:'agonist' in (a or '')}
        FN={'antyarytmiczne':'leki przeciwarytmiczne','osrodkowe':'leki przeciwpadaczkowe i inne ośrodkowe','oun':'działanie w OUN','agonisci':'agoniści'}
        if f not in FL:
            FL[f]=lambda l,a,f=f:l['id'] in f.split('+'); FN[f]='cel: '+', '.join(LEK[i]['nazwa'] for i in f.split('+') if i in LEK)
        D[c]={'n':t['nazwa']+f' ({FN[f]})','e':t.get('efekt',''),'l':t.get('lokalizacja',''),'d':[[i,a] for i,a in drugs_of.get(base,[]) if FL[f](LEK[i],a)]} if t else None
    else:
        t=CEL.get(c)
        D[c]={'n':t['nazwa'],'e':t.get('efekt',''),'l':t.get('lokalizacja',''),'d':[[i,a] for i,a in drugs_of.get(c,[])]} if t else None
D={k:v for k,v in D.items() if v is not None}
for v in D.values():
    m={}
    for i,a in v['d']:
        if i in m:
            if a and a not in m[i].split(' / '): m[i]=(m[i]+' / '+a).strip(' /')
        else: m[i]=a
    v['d']=[[i,a] for i,a in m.items()]
    v['d'].sort(key=lambda x:(not LEK[x[0]]['B'],LEK[x[0]]['nazwa']))
used={i for v in D.values() for i,_ in v['d']}
LK={i:{'n':LEK[i]['nazwa'],'g':LEK[i]['grupa'],'m':LEK[i]['mechanizm'],'B':1 if LEK[i]['B'] else 0,'c':[x['cel'] for x in LEK[i]['cele']]} for i in sorted(used)}
# statystyki pokrycia całego atlasu (do Studio)
allB=[l['id'] for l in A['leki'] if l['B'] and l['cele']]
pinned=set(c for c in need if not c.startswith('tk-'))
tkdrugs={i for k,v in D.items() if v.get('tk') for i,_ in v['d']}
COV={'cele_atlas':len(A['cele']),'cele_przypiete':len(pinned & set(CEL)),'B_wszystkie':len(allB),
     'B_osiagalne':len([i for i in allB if any(x['cel'] in pinned for x in LEK[i]['cele']) or i in tkdrugs]),
     'B_bez_miejsca':sorted([(c, CEL[c]['nazwa'], len([i for i,_ in drugs_of.get(c,[]) if LEK[i]['B']])) for c in CEL if c not in pinned],key=lambda x:-x[2])[:60]}
COV['B_bez_miejsca']=[x for x in COV['B_bez_miejsca'] if x[2]>0]
deep=set(c for N in NODES if N['poziom']>1 for h in N['hs'] for c in h['c'])
COV['B_glebiej']=len([i for i in allB if any(i in [x for x,_ in D.get(c,{'d':[]})['d']] for c in deep)])
mapa={'wersja':'1.1','wezly':[{k:v for k,v in N.items() if not k.startswith('_') and k!='hs'}|{'svg':'svg/'+N['svg']} for N in NODES],'tkanki':TK}
json.dump(mapa,open('/home/claude/mapa/mapa.json','w'),ensure_ascii=False,indent=1)
dump=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
NJ=[{k:v for k,v in N.items() if k not in ('_svg',)} for N in NODES]
SVGS={N['id']:N['_svg'] for N in NODES}
t=open('mapa_template.html').read(); js=open('mapa.js').read()
html=t.replace('__DATA__',dump(D)).replace('__LEK__',dump(LK)).replace('__NODES__',dump(NJ)).replace('__COV__',dump(COV)).replace('__SVGS__',dump(SVGS)).replace('__JS__',js)
open('/home/claude/mapa/mapa_ciala.html','w').write(html)
print(len(html),'cele',len([k for k in D if not k.startswith('tk-')]),'tkanki',len([k for k in D if k.startswith('tk-')]),'leki',len(LK),COV['B_osiagalne'],'/',COV['B_wszystkie'])
