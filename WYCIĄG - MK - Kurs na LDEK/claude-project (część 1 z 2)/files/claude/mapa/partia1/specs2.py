# Partia 1b: mózg (L2, złożenie 2 przekrojów) + synapsy DA / 5-HT / GABA (L3, baza syn13b + ikony Servier)
import json
_A=json.load(open('/home/claude/atlas/py/d_final.json'))
_N={}
for _l in _A['leki']:
    for _x in _l['cele']: _N[_x['cel']]=_N.get(_x['cel'],0)+1
def C(s):  # tylko cele z >=1 lekiem (filtry @ zostają)
    return ' '.join(c for c in s.split() if '@' in c or _N.get(c,0)>0)
# ---------- MÓZG ----------
SAG=dict(k='s',n='brainsag',x=175,y=30,w=380)
COR=dict(k='c',n='braincor',x=585,y=62,w=350)
MOZG=dict(id='mozg',poziom=2,pref='mz',vb='0 0 1120 450',kscale=1.6,minpx=0.5,pieces=[SAG,COR],hotspots=[
 dict(id='kora',cel=C('receptor-nmda receptor-ampa receptor-kainowy receptor-5ht2a receptor-d4 receptor-cb1 kanal-k-dwuporowy kanal-k-kcnq gsk-3beta monofosfataza-inozytolu receptor-sigma'),
      nazwa='kora mózgu',otworz='synapsa-gaba',shapes=[dict(p='s',fill='rgb(92.939758%, 92')],
      lbl=dict(x=160,y=70,anchor='end',title='kora mózgu',sub='glutaminian · GABA ›',w=150)),
 dict(id='podwzgorze',cel=C('receptor-h1@oun receptor-mt1 receptor-mt2 receptor-ox1 receptor-ox2 cox-2 receptor-mc4 receptor-mc3 receptor-leptynowy receptor-nk3 receptor-glp1 receptor-5ht2c'),
      nazwa='podwzgórze: sen i czuwanie, gorączka, łaknienie',shapes=[dict(p='s',idx=(8,))],
      lbl=dict(x=160,y=200,anchor='end',title='podwzgórze',sub='sen · gorączka · łaknienie',w=150)),
 dict(id='przysadka',cel=C('receptor-gnrh receptor-sst receptor-trh receptor-ghrh receptor-crh receptor-greliny receptor-d2@agonisci'),
      nazwa='przysadka',shapes=[dict(p='s',idx=(17,104,105,178))],
      lbl=dict(x=160,y=290,anchor='end',title='przysadka',sub='receptory GnRH · SST · D₂',w=150)),
 dict(id='pien',cel=C('receptor-mu-opioidowy@oun receptor-kappa-opioidowy receptor-delta-opioidowy proces-osrodek-kaszlu receptor-imidazolinowy-i1 receptor-alfa2 receptor-5ht3 receptor-nk1 receptor-amylinowy kanal-ca-typu-n receptor-gaba-b proces-osrodkowe-zmniejszenie-napiecia-miesni'),
      nazwa='pień mózgu i rdzeń kręgowy: ból, wymioty, kaszel, napięcie mięśni',otworz='synapsa-serotoninergiczna',shapes=[dict(p='s',idx=(16,))],
      lbl=dict(x=160,y=385,anchor='end',title='pień i rdzeń',sub='opioidy · wymioty · 5-HT ›',w=150)),
 dict(id='jadra-podstawy',cel=C('receptor-d2 receptor-d1 receptor-d3 receptor-a2a receptor-m1@oun receptor-nikotynowy-alfa4beta2'),
      nazwa='jądra podstawy i istota czarna (układ pozapiramidowy, nagroda)',otworz='synapsa-dopaminergiczna',
      shapes=[dict(p='c',idx=(12,23,19,30,20,31,21,32,16,27,17,28))],a=(822,230),
      lbl=dict(x=955,y=150,anchor='start',title='jądra podstawy',sub='dopamina · ACh ›',w=150)),
 dict(id='wzgorze',cel=C('kanal-ca-typu-t'),nazwa='wzgórze (pętla wzgórzowo-korowa)',
      shapes=[dict(p='c',idx=(6,7,13,14,15,24,25,26))],
      lbl=dict(x=955,y=240,anchor='start',title='wzgórze',sub='Ca²⁺ typu T · etosuksymid',w=150)),
 dict(id='hipokamp',cel=C('ache@oun amyloid-beta'),nazwa='hipokamp: pamięć (choroba Alzheimera)',
      shapes=[dict(p='c',idx=(22,33))],
      lbl=dict(x=955,y=335,anchor='start',title='hipokamp',sub='pamięć · AChE',w=150)),
])
# ---------- SYNAPSY ----------
# baza syn13b: współrzędne kawałka (px,py) -> kompozycja
K=380/237.2; OX,OY=220,-80
def P(px,py): return OX+(px-345)*K, OY+(py-112.6)*K
VB_ICON={'enz5':(113.5,162.6),'enz10':(62.8,71.6),'mito1':(210.9,110.6),'rec30':(48.4,40.4),'rec35':(42.4,39.1),'rec45':(47.9,110.9),'carr7':(90.5,97.6),'carr12':(103.4,93.6),'chan7':(71.9,105.5),'chan8':(60.9,101.9)}
def ico(k,n,cx,cy,w,**kw):  # środek i szerokość we współrzędnych kompozycji
    vw,vh=VB_ICON[n]; h=vh*w/vw
    return dict(k=k,n=n,x=round(cx-w/2,1),y=round(cy-h/2,1),w=round(w,1),**kw)
SYN=dict(k='b',n='syn13b',x=OX,y=OY,w=380)
VES=dict(p='b',fill='rgb(68.626404%'); FUS=dict(p='b',fill='rgb(25.097656%')
def syn(nid,pref,icons,hotspots):
    return dict(id=nid,poziom=3,pref=pref,vb='0 0 880 470',kscale=1.6,minpx=0.5,pieces=[SYN]+icons,hotspots=hotspots)
L=lambda x,y,t,s,a: dict(x=x,y=y,anchor=a,title=t,sub=s,w=170)
LX,RX=205,675
SYN_DA=syn('synapsa-dopaminergiczna','sd',[
  ico('th','enz5',338,148,24), ico('dd','enz10',336,196,25), ico('vm','carr12',458,64,21),
  ico('mao','mito1',505,142,54), ico('dat','carr7',528,262,26), ico('au','rec35',557,226,24,rot=90),
  ico('d1','rec30',335,270,30), ico('d2','rec35',470,268,28), ico('ct','enz10',437,383,29)],[
 dict(id='th',cel=C('hydroksylaza-tyrozyny'),nazwa='hydroksylaza tyrozyny (tyrozyna → L-DOPA)',shapes=[dict(p='th',all=True)],lbl=L(LX,95,'hydroksylaza tyrozyny','tyrozyna → L-DOPA','end')),
 dict(id='ddc',cel=C('dekarboksylaza-aminokwasow-aromatycznych'),nazwa='dekarboksylaza DOPA (L-DOPA → dopamina)',shapes=[dict(p='dd',all=True)],lbl=L(LX,175,'dekarboksylaza DOPA','karbidopa · benserazyd','end')),
 dict(id='auto',cel=C('receptor-d2'),nazwa='autoreceptor D₂ (presynaptyczny)',shapes=[dict(p='au',all=True)],lbl=L(RX,190,'autoreceptor D₂','hamuje uwalnianie DA','start')),
 dict(id='d1',cel=C('receptor-d1'),nazwa='receptor D₁ (postsynaptyczny)',shapes=[dict(p='d1',all=True)],lbl=L(LX,285,'receptor D₁','Gs → ↑cAMP','end')),
 dict(id='comt',cel=C('comt'),nazwa='COMT (rozkład dopaminy i lewodopy)',shapes=[dict(p='ct',all=True)],lbl=L(LX,405,'COMT','entakapon · opikapon','end')),
 dict(id='vmat2',cel=C('vmat2'),nazwa='pęcherzyki z VMAT2',shapes=[VES,FUS,dict(p='vm',all=True)],lbl=L(RX,55,'VMAT2','tetrabenazyna · rezerpina','start')),
 dict(id='mao',cel=C('mao-b'),nazwa='MAO-B (mitochondrium)',shapes=[dict(p='mao',all=True)],lbl=L(RX,120,'MAO-B','selegilina · rasagilina (głównie glej)','start')),
 dict(id='dat',cel=C('dat'),nazwa='DAT (wychwyt zwrotny dopaminy)',shapes=[dict(p='dat',all=True)],lbl=L(RX,260,'DAT','kokaina · metylofenidat · bupropion','start')),
 dict(id='d2',cel=C('receptor-d2 receptor-d3'),nazwa='receptory D₂ i D₃ (postsynaptyczne)',shapes=[dict(p='d2',all=True)],lbl=L(RX,335,'receptory D₂ / D₃','neuroleptyki · agoniści DA','start')),
])
SYN_5HT=syn('synapsa-serotoninergiczna','ss',[
  ico('tph','enz5',338,148,24), ico('dd','enz10',336,196,25), ico('vm','carr12',458,64,21),
  ico('mao','mito1',505,142,54), ico('sert','carr7',528,262,26), ico('au','rec35',557,226,24,rot=90),
  ico('r2','rec30',335,270,30), ico('r3','chan7',418,272,24), ico('r1','rec35',485,268,28)],[
 dict(id='tph',cel=C('hydroksylaza-tryptofanu'),nazwa='hydroksylaza tryptofanu (tryptofan → 5-HTP)',shapes=[dict(p='tph',all=True)],lbl=L(LX,95,'hydroksylaza tryptofanu','telotrystat (rakowiak)','end')),
 dict(id='ddc',cel=C('dekarboksylaza-aminokwasow-aromatycznych'),nazwa='dekarboksylaza L-aminokwasów aromatycznych (5-HTP → 5-HT)',shapes=[dict(p='dd',all=True)],lbl=L(LX,175,'dekarboksylaza (AADC)','5-HTP → serotonina','end')),
 dict(id='auto',cel=C('receptor-5ht1a'),nazwa='autoreceptor 5-HT₁A',shapes=[dict(p='au',all=True)],lbl=L(RX,190,'autoreceptor 5-HT₁A','jądra szwu · buspiron','start')),
 dict(id='r2',cel=C('receptor-5ht2a receptor-5ht2c'),nazwa='receptory 5-HT₂A i 5-HT₂C',shapes=[dict(p='r2',all=True)],lbl=L(LX,270,'5-HT₂A / 5-HT₂C','atypowe neuroleptyki','end')),
 dict(id='vmat2',cel=C('vmat2'),nazwa='pęcherzyki z VMAT2',shapes=[VES,FUS,dict(p='vm',all=True)],lbl=L(RX,55,'VMAT2','pęcherzyk','start')),
 dict(id='mao',cel=C('mao-a'),nazwa='MAO-A (mitochondrium)',shapes=[dict(p='mao',all=True)],lbl=L(RX,120,'MAO-A','moklobemid','start')),
 dict(id='sert',cel=C('sert'),nazwa='SERT (wychwyt zwrotny serotoniny)',shapes=[dict(p='sert',all=True)],lbl=L(RX,260,'SERT','SSRI · SNRI · TLPD','start')),
 dict(id='r1',cel=C('receptor-5ht1a receptor-5ht4 receptor-5ht7'),nazwa='receptory 5-HT₁A, 5-HT₄, 5-HT₇ (postsynaptyczne)',shapes=[dict(p='r1',all=True)],lbl=L(RX,335,'5-HT₁A / 5-HT₄ / 5-HT₇','postsynaptyczne','start')),
 dict(id='r3',cel=C('receptor-5ht3'),nazwa='receptor 5-HT₃ (kanał jonowy)',shapes=[dict(p='r3',all=True)],lbl=L(LX,365,'receptor 5-HT₃','setrony (wymioty)','end')),
])
SYN_GABA=syn('synapsa-gaba','sg',[
  ico('gad','enz5',338,148,24), ico('nav','chan8',421,22,18,rot=90), ico('vm','carr12',458,64,21),
  ico('gt','mito1',505,142,54), ico('gat','carr7',528,262,26), ico('gb','rec35',557,226,24,rot=90),
  ico('ca','chan7',326,238,16,rot=40), ico('ga','chan7',430,272,26), ico('gb2','rec35',495,268,28)],[
 dict(id='gad',cel=C('dekarboksylaza-kwasu-glutaminowego'),nazwa='dekarboksylaza kwasu glutaminowego (glutaminian → GABA)',shapes=[dict(p='gad',all=True)],lbl=L(LX,150,'GAD','glutaminian → GABA','end')),
 dict(id='nav',cel=C('kanal-na-bramkowany-napieciem@osrodkowe'),nazwa='kanał Na⁺ bramkowany napięciem (leki przeciwpadaczkowe i inne ośrodkowe)',shapes=[dict(p='nav',all=True)],lbl=L(LX,60,'kanał Na⁺','karbamazepina · lamotrygina','end')),
 dict(id='ca',cel=C('kanal-ca-alfa2-delta kanal-ca-aktywowany-wysokim-napieciem'),nazwa='kanał Ca²⁺ zakończenia presynaptycznego (podjednostka α₂δ)',shapes=[dict(p='ca',all=True)],lbl=L(LX,240,'kanał Ca²⁺ (α₂δ)','gabapentyna · pregabalina','end')),
 dict(id='gabab',cel=C('receptor-gaba-b'),nazwa='receptor GABA-B (presynaptyczny i postsynaptyczny)',shapes=[dict(p='gb',all=True),dict(p='gb2',all=True)],a=(557,226),lbl=L(RX,190,'receptor GABA-B','pre- i postsynaptyczny · baklofen','start')),
 dict(id='sv2a',cel=C('sv2a'),nazwa='pęcherzyki synaptyczne (SV2A)',shapes=[VES,FUS,dict(p='vm',all=True)],lbl=L(RX,55,'pęcherzyk · SV2A','lewetyracetam · briwaracetam','start')),
 dict(id='gabat',cel=C('transaminaza-gaba'),nazwa='transaminaza GABA (mitochondrium)',shapes=[dict(p='gt',all=True)],lbl=L(RX,120,'transaminaza GABA','wigabatryna · kwas walproinowy','start')),
 dict(id='gat',cel=C('gat-1'),nazwa='GAT-1 (wychwyt zwrotny GABA)',shapes=[dict(p='gat',all=True)],lbl=L(RX,260,'GAT-1','tiagabina','start')),
 dict(id='gabaa',cel=C('receptor-gaba-a'),nazwa='receptor GABA-A (kanał Cl⁻)',shapes=[dict(p='ga',all=True)],lbl=L(LX,330,'receptor GABA-A','benzodiazepiny · barbiturany · leki „Z”','end')),
])
