# Partia 3: trzustka (wyspa), płytka nerwowo-mięśniowa, skóra, odporność, oko, staw i kość
import json
from specs2 import C
EX='/home/claude/servier/ex/'
_A=json.load(open('/home/claude/atlas/py/d_final.json')); _L={l['id'] for l in _A['leki']}
def W(cel,*ids):   # tylko te leki (pomija nieistniejące)
    k=[i for i in ids if i in _L]; return f"{cel}@{'+'.join(k)}" if k else ''
def X(cel,*ids):   # bez tych leków
    k=[i for i in ids if i in _L]; return f"{cel}@-{'+'.join(k)}" if k else cel
J=lambda *a:' '.join(x for x in a if x)
L=lambda x,y,t,s,a,w=170: dict(x=x,y=y,anchor=a,title=t,sub=s,w=w)
ANTYTNF=('adalimumab','infliksymab','etanercept','certolizumab','golimumab')
GRX=('fludrokortyzon','mifepryston','wamorolon')
# ---------- TRZUSTKA: wyspa Langerhansa (Endocrinology 12) ----------
KATP=('diazoksyd','acetoheksamid','chlorpropamid','glibenklamid','gliklazyd','glikwidon','glimepiryd','glipizyd','tolazamid','tolbutamid','nateglinid','repaglinid')
TRZ=dict(id='trzustka',src=EX+'islet.svg',pref='tr',poziom=2,vb='300 200 680 268',opt=1.4,minpx=0.5,hotspots=[
 dict(id='egzokrynna',cel=C(J('lipaza-trzustkowa trypsyna',X('proces-substytucja-enzymow-trawiennych','laktaza'),X('cftr','krofelemer'))),nazwa='część zewnątrzwydzielnicza: pęcherzyki i przewody',
      shapes=[dict(fill='rgb(99.214172%, 77.6'),dict(fill='rgb(99.606323%, 68.2')],a=(715,304.6),lbl=L(800,250,'pęcherzyki trzustki','enzymy trawienne · orlistat','start')),
 dict(id='beta',cel=C(J(W('kanal-k-atp',*KATP),'receptor-glp1 receptor-gip receptor-sst')),nazwa='wyspa Langerhansa: komórki β (wydzielanie insuliny)',
      shapes=[dict(fill='rgb(98.429871%, 72.5')],a=(658.9,371.6),lbl=L(565,250,'komórki β','sulfonylomoczniki · glinidy · analogi GLP-1','end',230)),
 dict(id='naczynia',cel=C('dpp-4'),nazwa='naczynia wyspy: DPP-4 rozkłada GLP-1 i GIP',
      shapes=[dict(fill='rgb(96.861267%, 51.7')],a=(658.9,331.4),lbl=L(565,410,'naczynia wyspy','gliptyny (DPP-4)','end')),
])
# ---------- PŁYTKA NERWOWO-MIĘŚNIOWA (Neural-cells 20) ----------
NK=760/380.5; NP=lambda px,py:(60+(px-284)*NK,40+(py-122)*NK)
NMJ=dict(id='plytka-nm',poziom=2,pref='nm',vb='0 0 900 760',kscale=1.6,minpx=0.5,pieces=[dict(k='j',n='nmj2',x=60,y=40,w=760)],hotspots=[
 dict(id='miesien',cel=C(J('kanal-ryr1','receptor-insulinowy')),nazwa='włókno mięśnia szkieletowego (siateczka sarkoplazmatyczna, RyR1)',
      shapes=[dict(p='j',box=(284,300,665,450),fill='rgb(95.684814%, 64.7')],lbl=L(440,725,'włókno mięśniowe','dantrolen (RyR1) · insulina','middle',220)),
 dict(id='zakonczenie',cel=C(J('snap-25 synaptobrewina-vamp',W('kanal-k-bramkowany-napieciem','amifamprydyna'))),nazwa='zakończenie nerwu ruchowego',
      shapes=[dict(p='j',box=(380,122,580,290),all=True,minwh=25)],a=NP(420,170),lbl=L(70,80,'zakończenie nerwowe','toksyna botulinowa · amifamprydyna','start',230)),
 dict(id='pecherzyki',cel=C('synaptobrewina-vamp'),nazwa='pęcherzyki z acetylocholiną',
      shapes=[dict(p='j',box=(380,122,580,300),fill='rgb(52.548218%, 71.3')],a=(437.7,270),lbl=L(70,170,'pęcherzyki ACh','toksyna botulinowa B','start',230)),
 dict(id='szczelina',cel=C(J(X('ache','donepezyl','galantamina','rywastygmina','takryna','itopryd','ekotiopat'))),nazwa='szczelina synaptyczna: acetylocholinoesteraza',
      shapes=[dict(p='j',box=(380,262,640,340),fill='rgb(94.116211%, 1.17')],lbl=L(70,260,'szczelina (AChE)','neostygmina · edrofonium','start',230)),
 dict(id='nm',cel=C('receptor-nm proces-enkapsulacja-leku-zwiotczajacego'),nazwa='receptory nikotynowe Nm w fałdach błony postsynaptycznej',
      shapes=[dict(p='j',fill='rgb(99.214172%, 44.3',widen=4)],a=NP(455,300),lbl=L(880,330,'receptor Nm','rokuronium · sukcynylocholina · sugammadeks','end',230)),
])
# ---------- SKÓRA (Blood-immunology 29, panel 1 + bazofil jako mastocyt) ----------
SK=lambda px,py:(230+(px-158)*1.5,20+(py-145)*1.5)
PB=(150,140,385,395)
SKORA=dict(id='skora',poziom=2,pref='sk',vb='0 0 900 420',kscale=1.6,minpx=0.5,pieces=[
  dict(k='s',n='koag',x=230-(158-157.9)*1.5,y=20-(145-101.5)*1.5,w=644.6*1.5,clip=(158,145,224,250)),
  dict(k='m',n='baso',x=SK(250,292)[0]-27,y=SK(250,292)[1]-27,w=54)],hotspots=[
 dict(id='skora-wlasciwa',cel=C(J(W('receptor-glikokortykosteroidowy','hydrokortyzon','betametazon','mometazon','flutykazon','triamcynolon','metyloprednizolon','deksametazon','prednizolon','klobetazol'),W('pde4','apremilast'),'il-23 il-12 il-17a',X('receptor-il-4-alfa','pitrakinra'),'il-13',X('receptor-trpv1','paracetamol'),'dekarboksylaza-ornityny')),
      nazwa='skóra właściwa: zapalenie (łuszczyca, AZS), zakończenia czuciowe',shapes=[dict(p='s',idx=(4,3))],a=SK(185,300),lbl=L(215,230,'skóra właściwa','GKS miejscowe · IL-17/IL-23 · IL-4/13','end',180)),
 dict(id='naskorek',cel=C(J('receptor-rar',W('receptor-vdr','kalcypotriol','takalcytol'),'receptor-mc1 kinaza-braf',X('proces-denaturacja-bialek-blon','metenamina','jodyna','powidon-jodowany','podchloryn-sodu','chloramina'),'proces-utlenianie-bialek-dna')),
      nazwa='naskórek: keratynocyty, melanocyty, antyseptyka',shapes=[dict(p='s',idx=(8,5,6,10,11))],lbl=L(215,70,'naskórek','retinoidy · kalcypotriol · antyseptyki','end',180)),
 dict(id='naczynia',cel=C('receptor-hca2 receptor-dp1'),nazwa='naczynia skóry: zaczerwienienie po kwasie nikotynowym',
      shapes=[dict(p='s',idx=(13,17,18,19))],lbl=L(590,300,'naczynia skóry','kwas nikotynowy (zaczerwienienie)','start',170)),
 dict(id='podskorna',cel=C(J(W('receptor-ppar-gamma','pioglitazon','rozyglitazon'),'receptor-insulinowy')),nazwa='tkanka podskórna: adipocyty',
      shapes=[dict(p='s',idx=(59,62))],lbl=L(590,380,'tkanka podskórna','pioglitazon (PPAR-γ) · insulina s.c.','start',170)),
 dict(id='mastocyt',cel=C('receptor-h1@antyhistaminowe proces-degranulacja-mastocytow'),nazwa='mastocyt: histamina (pokrzywka, alergia)',
      shapes=[dict(p='m',all=True)],lbl=L(590,215,'mastocyt','leki przeciwhistaminowe H₁','start',170)),
])
# ---------- ODPORNOŚĆ (komórki krwi i układu immunologicznego) ----------
def cell(k,n,cx,cy,w):
    import re
    s=open(EX+n+'.svg').read(); vw,vh=[float(v) for v in re.search(r'viewBox="([^"]+)"',s).group(1).split()[2:]]
    h=vh*w/vw; return dict(k=k,n=n,x=cx-w/2,y=cy-h/2,w=w)
R1,R2=110,320
ODP=dict(id='odpornosc',poziom=2,pref='od',vb='0 0 900 440',kscale=1.6,minpx=0.5,pieces=[
  cell('h','hsc',150,R1,95),cell('n','neutro',450,R1,100),cell('m','macro',750,R1,95),
  cell('t','tcell',150,R2,95),cell('b','bcell',450,R2,90),cell('d','dendr',750,R2,105)],hotspots=[
 dict(id='szpik',cel=C(J('receptor-cxcr4 bcr-abl',X('jak2','tofacytynib'),'receptor-tpo receptor-gm-csf')),nazwa='komórka macierzysta szpiku (krwiotworzenie)',
      shapes=[dict(p='h',all=True)],lbl=L(150,R1+78,'komórka macierzysta','pleryksafor · imatynib (BCR-ABL) · ruksolitynib','middle',190)),
 dict(id='neutrofil',cel=C(J('receptor-g-csf',W('tubulina','kolchicyna'))),nazwa='neutrofil',
      shapes=[dict(p='n',all=True)],lbl=L(450,R1+78,'neutrofil','filgrastym (G-CSF) · kolchicyna','middle',190)),
 dict(id='makrofag',cel=C(J(W('tnf-alfa',*ANTYTNF),'receptor-il-1 il-1 receptor-il-6 il-12 il-23 inflamasom-nlrp3 proces-zakwaszanie-lizosomow proces-aktywacja-makrofagow')),
      nazwa='makrofag: cytokiny zapalne',shapes=[dict(p='m',all=True)],lbl=L(750,R1+78,'makrofag','anty-TNF · anakinra (IL-1) · IL-6','middle',190)),
 dict(id='limfocyt-t',cel=C(J('kalcyneuryna',X('mtor','zotarolimus','umirolimus'),'cd3 cd25 cd52 pd-1 ctla-4 integryna-alfa4 receptor-s1p1',X('impdh','rybawiryna'),'dhodh proces-synteza-puryn transformylaza-aicar jak1 jak3 proces-aktywacja-limfocytow',W('receptor-glikokortykosteroidowy','prednizon','prednizolon','metyloprednizolon','deksametazon','hydrokortyzon'))),
      nazwa='limfocyt T: aktywacja i migracja',shapes=[dict(p='t',all=True)],lbl=L(150,R2+72,'limfocyt T','cyklosporyna · natalizumab · anty-PD-1','middle',200)),
 dict(id='limfocyt-b',cel=C('cd20 receptor-fcrn kinaza-syk cereblon'),nazwa='limfocyt B i komórka plazmatyczna',
      shapes=[dict(p='b',all=True)],lbl=L(450,R2+72,'limfocyt B','rytuksymab (CD20)','middle',190)),
 dict(id='dendrytyczna',cel=C('receptor-tlr7 cd80-cd86'),nazwa='komórka dendrytyczna: prezentacja antygenu',
      shapes=[dict(p='d',all=True)],lbl=L(750,R2+72,'komórka dendrytyczna','imikwimod (TLR7) · abatacept','middle',190)),
])
# ---------- OKO (Ophthalmology 5) ----------
OKO=dict(id='oko',poziom=2,pref='ok',vb='0 0 1060 440',kscale=1.6,minpx=0.5,pieces=[
  dict(k='e',n='eyesag',x=20,y=50,w=330),dict(k='g',n='glauc',x=410,y=30,w=440)],hotspots=[
 dict(id='siatkowka',cel=C(J('proces-cykl-wzrokowy vegf-a kanal-hcn pde5 mrna-ie2-cmv')),nazwa='siatkówka',
      shapes=[dict(p='e',fill='rgb(93.72406%, 70.5')],a=(318,205),lbl=L(300,400,'siatkówka','anty-VEGF (AMD) · retinol · iwabradyna','middle',230)),
 dict(id='rzeskowe',cel=C(J(W('receptor-beta1','tymolol','betaksolol','karteolol','lewobunolol'),W('receptor-beta2','tymolol','karteolol','lewobunolol'),W('receptor-alfa2','brymonidyna','apraklonidyna'),X('wegloanhydraza','topiramat','zonisamid','mafenid'))),
      nazwa='ciało rzęskowe: wytwarzanie cieczy wodnistej',shapes=[dict(p='g',fill='rgb(64.312744%, 12.9')],lbl=L(870,340,'ciało rzęskowe','β-blokery · brymonidyna · dorzolamid','start',180)),
 dict(id='teczowka',cel=C(J(W('receptor-m3','tropikamid','atropina','cyklopentolat','homatropina','pilokarpina','hioscyna'),W('receptor-alfa1','fenylefryna'))),nazwa='tęczówka: zwieracz (M₃) i rozwieracz (α₁) źrenicy',
      shapes=[dict(p='g',fill='rgb(49.411011%, 74.1'),dict(p='g',fill='rgb(32.940674%, 68.2')],lbl=L(870,110,'tęczówka i źrenica','tropikamid · atropina · fenylefryna','start',180)),
 dict(id='odplyw',cel=C(J(X('receptor-fp','dinoprost','karboprost'),'receptor-ep2 rock',W('receptor-m3','pilokarpina','karbachol'))),nazwa='przepływ i odpływ cieczy wodnistej (kąt przesączania)',
      shapes=[dict(p='g',fill='rgb(11.372375%, 73.3')],a=(534.8,185),lbl=L(870,225,'odpływ cieczy','latanoprost · pilokarpina','start',180)),
])
# ---------- STAW I KOŚĆ (Bones 29: staw zdrowy + RZS) ----------
k=180/164.6
SB=lambda px,py:(200+(px-188.4)*k,40+(py-121.2)*k)
STAW=dict(id='kosc',poziom=2,pref='ko',vb='0 0 900 440',kscale=1.6,minpx=0.5,pieces=[
  dict(k='n',n='jointn',x=200,y=40,w=180),dict(k='r',n='jointra',x=510,y=40,w=174.6*k)],hotspots=[
 dict(id='resorpcja',cel=C(J('syntaza-pirofosforanu-farnezylu hydroksyapatyt rankl receptor-kalcytoniny proces-resorpcja-kosci',W('receptor-estrogenowy','raloksyfen','bazedoksyfen'))),
      nazwa='kość: resorpcja (osteoklasty)',shapes=[dict(p='n',box=(180,100,360,262),fill='rgb(100%, 92.5')],lbl=L(190,90,'kość: resorpcja','bisfosfoniany · denozumab (MRONJ!)','end',180)),
 dict(id='tworzenie',cel=C(J('receptor-pth1 sklerostyna proces-tworzenie-kosci',X('receptor-vdr','kalcypotriol','takalcytol'),'fosfataza-alkaliczna fgf-23 proces-podaz-wapnia hydroksylaza-prolilowa')),
      nazwa='kość: tworzenie (osteoblasty)',shapes=[dict(p='n',box=(180,262,360,440),fill='rgb(100%, 92.5')],lbl=L(190,390,'kość: tworzenie','teryparatyd · romosozumab · wit. D','end',180)),
 dict(id='chrzastka',cel=C('metaloproteinazy-macierzy receptor-npr-b'),nazwa='chrząstka stawowa',
      shapes=[dict(p='n',fill='rgb(69.018555%, 81.5')],lbl=L(190,200,'chrząstka','doksycyklina (MMP) · wosorytyd','end',180)),
 dict(id='jama',cel=C(J(W('tubulina','kolchicyna'),W('il-1','kanakinumab'),'oksydaza-ksantynowa proces-rozklad-kwasu-moczowego',W('receptor-glikokortykosteroidowy','triamcynolon','metyloprednizolon','betametazon','deksametazon'))),nazwa='jama stawowa: kryształy moczanu (dna)',
      shapes=[dict(p='n',fill='rgb(72.940063%, 39.6')],a=(311,214),lbl=L(190,290,'jama stawowa (dna)','kolchicyna · allopurynol · GKS dostawowo','end',180)),
 dict(id='rzs',cel=C(J(W('tnf-alfa',*ANTYTNF),'receptor-il-1 receptor-il-6 cd80-cd86',W('cd20','rytuksymab'),'transformylaza-aicar',W('dhodh','leflunomid'),'jak1',X('jak2','tofacytynib','ruksolitynib'),'jak3',W('cox-2','ibuprofen','naproksen','diklofenak','ketoprofen','meloksykam','celekoksyb','etorykoksyb'),W('proces-zakwaszanie-lizosomow','hydroksychlorochina','chlorochina'),W('nf-kb','sulfasalazyna'))),
      nazwa='błona maziowa w RZS (łuszczka zapalna)',shapes=[dict(p='r',fill=f) for f in ('rgb(76.469421%, 31.7','rgb(90.194702%, 58.0','rgb(70.979309%, 5.09')],
      a=(654,208.6),lbl=L(715,200,'RZS: błona maziowa','NLPZ · metotreksat · anty-TNF · JAK','start',180)),
])
