# Partia 2: żołądek, jelito, wątroba, hepatocyt, krzepnięcie, ściana naczynia, płuca
from specs2 import C
EX='/home/claude/servier/ex/'
L=lambda x,y,t,s,a,w=170: dict(x=x,y=y,anchor=a,title=t,sub=s,w=w)
# ---------- ŻOŁĄDEK (L2, Digestive 15) ----------
ZOL=dict(id='zoladek',src=EX+'stomwall.svg',pref='zo',poziom=2,vb='0 75 990 450',opt=1.2,minpx=0.5,hotspots=[
 dict(id='powierzchnia',cel=C('proces-zobojetnianie-hcl proces-oslona-sluzowki proces-bariera-ochronna-sluzowki proces-napiecie-powierzchniowe-gazow'),
      nazwa='nabłonek powierzchniowy i światło żołądka',shapes=[dict(box=(185,85,310,300),fill='rgb(84.70459%, 92.9')],
      lbl=L(175,130,'powierzchnia śluzówki','leki zobojętniające · sukralfat','end')),
 dict(id='sluzowa',cel=C('receptor-ep@mizoprostol cox-1@-paracetamol+metamizol+kwasy-omega-3+ikozapent-etylu'),nazwa='komórka śluzowa: śluz i wodorowęglany (ochrona przez prostaglandyny)',
      shapes=[dict(idx=(687,688))],lbl=L(815,115,'komórka śluzowa','PGE₂ · mizoprostol · NLPZ (COX-1)','start',190)),
 dict(id='okladzinowa',cel=C('receptor-h2 receptor-m3@atropina+butylobromek-hioscyny receptor-m1@pirenzepina receptor-ep3'),nazwa='komórka okładzinowa: receptory pobudzające i hamujące wydzielanie HCl',
      shapes=[dict(idx=(496,))],a=(620,318),lbl=L(815,380,'komórka okładzinowa','H₂ · M₃ · M₁ · EP₃','start',190)),
 dict(id='pompa',cel=C('pompa-protonowa'),nazwa='kanaliki wydzielnicze z pompą protonową (H⁺/K⁺-ATPaza)',
      shapes=[dict(idx=(497,))],a=(525.2,286.3),lbl=L(815,250,'pompa protonowa','IPP · wonoprazan','start',190)),
 dict(id='glowna',cel=C('lipaza-trzustkowa'),nazwa='komórka główna: pepsynogen i lipaza żołądkowa',
      shapes=[dict(idx=(941,942))],lbl=L(175,390,'komórka główna','pepsynogen · lipaza żołądkowa','end')),
])
# ---------- JELITO (L2, Digestive 26 + 16) ----------
JEL=dict(id='jelito',poziom=2,pref='je',vb='0 0 900 440',kscale=1.3,minpx=0.5,pieces=[
  dict(k='v',n='villi',x=180,y=18,w=378),dict(k='t',n='perist',x=595,y=70,w=105)],hotspots=[
 dict(id='swiatlo',cel=C('proces-osmoza-w-swietle-jelita proces-adsorpcja-w-swietle-jelita proces-wiazanie-kwasow-zolciowych lipaza-trzustkowa proces-napiecie-powierzchniowe-gazow proces-detoksykacja-amoniaku@laktuloza+laktitol proces-amebobojcze-swiatlo-jelita proces-wiazanie-fosforanow proces-wiazanie-potasu-w-jelicie proces-zwiekszenie-masy-stolca proces-zmiekczanie-mas-kalowych proces-substytucja-enzymow-trawiennych'),
      nazwa='światło jelita: leki działające miejscowo',shapes=[dict(p='v',fill='rgb(99.214172%, 92.9')],
      lbl=L(170,50,'światło jelita','osmotyczne · wiążące · orlistat','end')),
 dict(id='rabek',cel=C('alfa-glukozydaza enkefalinaza npc1l1 sglt1 ibat nhe3 cftr@krofelemer kanal-clc-2 cyklaza-guanylanowa-c'),
      nazwa='rąbek szczoteczkowy: enzymy i transportery błony szczytowej',shapes=[dict(p='v',fill='rgb(99.214172%, 95.6'),dict(p='v',fill='rgb(98.429871%, 88.6')],a=(224.3,121.9),
      lbl=L(170,140,'rąbek szczoteczkowy','akarboza · ezetymib · racekadotryl','end')),
 dict(id='enterocyt',cel=C('mtp cyp3a4 glikoproteina-p proces-wchlanianie-zelaza proces-wchlanianie-miedzi receptor-vdr@-kalcypotriol+takalcytol proces-podaz-wapnia receptor-pxr receptor-fxr receptor-glp2'),
      nazwa='enterocyt: wchłanianie i metabolizm pierwszego przejścia',shapes=[dict(p='v',fill='rgb(98.03772%, 85.0')],a=(212,247),
      lbl=L(170,240,'enterocyt','CYP3A4 · P-gp · wchłanianie','end')),
 dict(id='blaszka',cel=C('receptor-glikokortykosteroidowy@-fludrokortyzon+mifepryston+wamorolon nf-kb proces-przeciwzapalne-5-asa tnf-alfa@-benzydamina+pentoksyfilina+etanercept integryna-alfa4beta7 il-23 il-12 proces-synteza-puryn@azatiopryna+merkaptopuryna jak1@tofacytynib+upadacytynib'),
      nazwa='blaszka właściwa: zapalenie (nieswoiste zapalenia jelit)',shapes=[dict(p='v',fill='rgb(71.37146%, 67.0')],a=(225.3,334.6),
      lbl=L(170,370,'blaszka właściwa','5-ASA · GKS · anty-TNF','end')),
 dict(id='motoryka',cel=C('receptor-m3@atropina+butylobromek-hioscyny+betanechol receptor-mu-opioidowy@-bupropion-z-naltreksonem+samidorfan+tianeptyna+olicerydyna receptor-delta-opioidowy receptor-5ht4 receptor-5ht3@-mirtazapina+wortioksetyna receptor-motylinowy receptor-d2@metoklopramid+domperydon+itopryd pde4@drotaweryna pde@papaweryna kanal-na-bramkowany-napieciem@mebeweryna proces-draznienie-sluzowki-jelita receptor-sst'),
      nazwa='mięśniówka i sploty śródścienne: perystaltyka',shapes=[dict(p='t',box=(200,100,400,500),all=True,minwh=20)],a=(606,150),
      lbl=L(715,120,'perystaltyka','M₃ · μ · 5-HT₄ · przeczyszczające','start',120)),
])
# ---------- WĄTROBA (L2, Digestive 18) ----------
WAT=dict(id='watroba',src=EX+'lobule.svg',pref='wa',poziom=2,vb='170 85 620 400',opt=1.4,minpx=0.5,hotspots=[
 dict(id='hepatocyty',cel=C('cyp3a4 cyp2d6 cyp2c9 cyp2c19 cyp1a2 cyp2e1 udp-glukuronylotransferaza'),otworz='hepatocyt',
      nazwa='hepatocyty (płytki wątrobowe)',shapes=[dict(fill='rgb(85.881042%, 79.6')],
      lbl=L(330,140,'hepatocyty','metabolizm leków (CYP) ›','end',150)),
 dict(id='zatoki',cel=C('ntcp proces-detoksykacja-amoniaku@ornityna+fenylomaslan-glicerolu'),nazwa='zatoki i żyła wrotna: krew z jelit (efekt pierwszego przejścia)',
      shapes=[dict(fill='rgb(0%, 55.2'),dict(fill='rgb(0%, 65.8')],a=(494,243),
      lbl=L(632,250,'zatoki · żyła wrotna','ornityna (amoniak) · NTCP','start',160)),
 dict(id='zolc',cel=C('proces-wydzielanie-cholesterolu-do-zolci receptor-fxr'),nazwa='drogi żółciowe',
      shapes=[dict(idx=(49,78)),dict(fill='rgb(32.156372%, 67.4')],
      lbl=L(632,400,'drogi żółciowe','kwas ursodeoksycholowy · FXR','start',160)),
])
# ---------- HEPATOCYT (L3, Intracellular-components 16) ----------
RER=['rgb(73.724365%, 34.11','rgb(96.076965%, 89.41','rgb(65.881348%, 17.6']
HEP=dict(id='hepatocyt',src=EX+'cell.svg',pref='hc',poziom=3,vb='20 80 900 470',opt=1.4,minpx=0.5,hotspots=[
 dict(id='cytoplazma',cel=C('proces-synteza-glutationu proces-detoksykacja-napqi proces-odtwarzanie-glutationu liaza-atp-cytrynianowa oksydaza-ksantynowa'),
      nazwa='cytoplazma: glutation, NAPQI, enzymy',shapes=[dict(idx=(6,))],
      lbl=L(245,110,'cytoplazma','glutation · NAPQI (paracetamol)','end')),
 dict(id='blona',cel=C('receptor-insulinowy proces-sygnalizacja-insulinowa receptor-glukagonowy pcsk9 ntcp receptor-ifnar@-interferon-beta receptor-il-6 receptor-gh glikoproteina-p'),
      nazwa='błona komórkowa: receptory hormonów i receptor LDL',shapes=[dict(fill='rgb(100%, 98.03772%, 55.68')],a=(313.8,176.0),
      lbl=L(245,470,'błona komórkowa','insulina · glukagon · PCSK9','end')),
 dict(id='jadro',cel=C('receptor-ppar-alfa@-muraglitazar+tezaglitazar receptor-hormonow-tarczycy receptor-pxr receptor-fxr'),nazwa='jądro: receptory jądrowe',
      shapes=[dict(idx=(447,448,457))],lbl=L(245,250,'jądro','PPAR-α (fibraty) · TR · PXR','end')),
 dict(id='ser',cel=C('cyp3a4 cyp2d6 cyp2c9 cyp2c19 cyp1a2 cyp2e1 udp-glukuronylotransferaza hmg-coa-reduktaza dejodynaza'),
      nazwa='siateczka gładka: CYP450, UGT, reduktaza HMG-CoA',shapes=[dict(box=(445,205,500,300),fill=f) for f in RER],
      lbl=L(720,190,'siateczka gładka','CYP · UGT · statyny','start')),
 dict(id='rer',cel=C('vkorc1 gamma-glutamylokarboksylaza proces-karboksylacja-gamma apob-100 mtp proces-wydzielanie-vldl dgat2'),
      nazwa='siateczka szorstka: synteza białek (czynniki krzepnięcia, apoB)',shapes=[dict(box=(300,300,500,400),fill=f) for f in RER]+[dict(box=(320,250,385,335),fill=f) for f in RER],
      lbl=L(245,370,'siateczka szorstka','VKORC1 (warfaryna) · apoB','end')),
 dict(id='mito',cel=C('ampk dehydrogenaza-aldehydowa karboksylazy-biotynozalezne proces-synteza-hemu dehydrogenaza-pirogronianowa dehydrogenazy-nad'),nazwa='mitochondria: energetyka komórki',
      shapes=[dict(fill='rgb(80.783081%, 87.4')],lbl=L(720,300,'mitochondria','metformina · tiamina · nikotynamid','start')),
])
# ---------- KRZEPNIĘCIE (L2, Blood-immunology 29, panel 3) ----------
P3=(580,145,805,395)
KRZ=dict(id='krzepniecie',src=EX+'koag.svg',pref='kr',poziom=2,vb='380 120 640 290',opt=1.2,minpx=0.5,round=(582,148,220,245,8),hotspots=[
 dict(id='sciana',cel=C('proces-hemostaza-naczyniowa czynnik-von-willebranda receptor-v2@-tolwaptan+koniwaptan'),nazwa='ściana naczynia i śródbłonek',
      shapes=[dict(box=P3,fill='rgb(89.4104%, 19.99')],a=(740,308),lbl=L(815,300,'ściana naczynia','etamsylat · desmopresyna (vWF)','start',180)),
 dict(id='erytrocyty',cel=C('proces-synteza-hemoglobiny proces-synteza-hemu syntaza-metioniny proces-metabolizm-jednoweglowy receptor-epo'),
      nazwa='erytrocyty i erytropoeza (niedokrwistości)',shapes=[dict(box=P3,fill='rgb(74.508667%, 7.84'),dict(box=P3,fill='rgb(77.645874%, 21.5')],a=(728,344),
      lbl=L(815,370,'erytrocyty','żelazo · B₁₂ · kwas foliowy · EPO','start',180)),
 dict(id='skrzep',cel=C('trombina czynnik-xa antytrombina proces-tenaza plazminogen plazmina proces-neutralizacja-antykoagulantu proces-uzupelnienie-czynnikow-ii-vii-ix-x'),
      nazwa='skrzep: kaskada krzepnięcia i fibrynoliza',shapes=[dict(idx=(637,))],
      lbl=L(570,170,'skrzep (włóknik)','heparyny · NOAC · fibrynolityki','end',180)),
 dict(id='plytki',cel=C('receptor-p2y12 receptor-gp-iib-iiia cox-1@kwas-acetylosalicylowy syntaza-tromboksanu receptor-par-1 pde3@cylostazol pde@dipirydamol ent1 receptor-ip receptor-tp'),
      nazwa='płytki krwi: agregacja',shapes=[dict(box=P3,fill='rgb(82.351685%, 92.1')],
      lbl=L(570,290,'płytki krwi','ASA · P2Y₁₂ · GP IIb/IIIa','end',180)),
])
# ---------- ŚCIANA NACZYNIA (L2, Arteries-physiology 13, panel prawy) ----------
PR=(480,100,812,490)
NAC=dict(id='sciana-naczynia',src=EX+'tunics.svg',pref='na',poziom=2,vb='290 95 720 400',opt=1.2,minpx=0.5,round=(486,102,322,388,8),hotspots=[
 dict(id='przydanka',cel=C('proces-uwalnianie-noradrenaliny'),otworz='synapsa-adrenergiczna',nazwa='przydanka: włókna współczulne',
      shapes=[dict(idx=(3,4,5))],lbl=L(825,430,'przydanka','nerwy współczulne ›','start',150)),
 dict(id='media',cel=C('kanal-ca-typu-l@-propafenon kanal-k-atp@minoksydyl+nikorandyl+lewozymendan cyklaza-guanylanowa-rozpuszczalna pde5 pde3@-teofilina pde@-teofilina+aminofilina+doksofilina receptor-alfa1@fenylefryna+noradrenalina+adrenalina+adrenalina-w-znieczuleniu-miejscowym+midodryna+ksylometazolina+nafazolina+oksymetazolina+prazosyna+doksazosyna+terazosyna+urapidyl+fentolamina+fenoksybenzamina+karwedylol+labetalol receptor-at1 receptor-eta receptor-ip receptor-ep@-mizoprostol+dinoproston receptor-tp receptor-v1a receptor-5ht1b receptor-cgrp receptor-a2a@-istradefilina+preladenant+tozadenant proces-bezposredni-rozkurcz-naczyn receptor-npr-a'),
      nazwa='błona środkowa: mięśnie gładkie (skurcz i rozkurcz)',shapes=[dict(idx=(1072,1073,1074))],
      lbl=L(475,270,'mięśnie gładkie','Ca²⁺ L · NO/sGC · AT₁ · ETA','end',175)),
 dict(id='intima',cel=C('lp-pla2 mtor'),nazwa='błona wewnętrzna: miażdżyca i restenoza',
      shapes=[dict(box=PR,fill='rgb(25.489807%, 49.4')],a=(600,160),lbl=L(475,200,'błona wewnętrzna','miażdżyca · stenty (mTOR)','end',175)),
 dict(id='srodblonek',cel=C('ace receptor-etb nos receptor-b2 kalikreina neprylizyna receptor-vegfr proces-ochrona-srodblonka proces-przepuszczalnosc-mikrokrazenia receptor-h1@histamina'),
      nazwa='śródbłonek: NO, bradykinina, ACE',shapes=[dict(box=PR,fill='rgb(87.057495%, 48.6'),dict(box=PR,fill='rgb(71.37146%, 30.1'),dict(box=PR,fill='rgb(54.901123%, 19.9')],
      lbl=L(475,130,'śródbłonek','ACE · bradykinina · NO','end',175)),
])
def ring(cx,cy,r1x,r1y,r2x,r2y):
    E=lambda rx,ry:f'M{cx-rx:.1f} {cy:.1f}a{rx:.1f} {ry:.1f} 0 1 0 {2*rx:.1f} 0a{rx:.1f} {ry:.1f} 0 1 0 {-2*rx:.1f} 0Z'
    return dict(raw=f'<path class="ov-f" fill-rule="evenodd" d="{E(r1x,r1y)} {E(r2x,r2y)}"/>')
_k=420/573.2; _B=lambda px,py:(165+(px-193.4)*_k,95+(py-134.4)*_k)
_c=_B(320,269)
# ---------- PŁUCA (L2, Respiratory 7 + 11) ----------
PLU=dict(id='pluca',poziom=2,pref='pl',vb='0 0 1020 400',kscale=1.3,minpx=0.5,pieces=[
  dict(k='b',n='bronch',x=165,y=95,w=420),dict(k='a',n='alv',x=640,y=30,w=210)],hotspots=[
 dict(id='miesniowka',cel=C('receptor-beta2 receptor-m3@ipratropium+oksytropium+tiotropium+aklidynium+glikopironium+umeklidynium+rewefenacyna+atropina+metacholina receptor-cyslt1 pde@teofilina+aminofilina+doksofilina receptor-adenozynowy receptor-a2b'),nazwa='mięśniówka gładka oskrzela',
      shapes=[ring(*_c,109*_k,117*_k,88*_k,93*_k)],a=(_c[0]-72,_c[1]),lbl=L(150,95,'mięśniówka oskrzela','β₂ · M₃ · CysLT₁ · teofilina','end',150)),
 dict(id='nablonek',cel=C('proces-klirens-sluzowo-rzeskowy proces-wiazania-disiarczkowe-sluzu proces-dna-w-wydzielinie proces-aktyna-w-wydzielinie@-alfa-chymotrypsyna proces-uwodnienie-wydzieliny cftr@-krofelemer+bialczan-taniny proces-przewodzenie-we-wloknach-c proces-odruch-zoladkowo-oskrzelowy'),
      nazwa='nabłonek i śluz (transport śluzowo-rzęskowy)',shapes=[ring(*_c,78*_k,82*_k,68*_k,74*_k)],a=(_c[0]-55,_c[1]),
      lbl=L(150,200,'nabłonek i śluz','mukolityki · CFTR · przeciwkaszlowe','end',150)),
 dict(id='zapalenie',cel=C('receptor-glikokortykosteroidowy@-fludrokortyzon+mifepryston+wamorolon il-5 receptor-il-5 ige receptor-il-4-alfa il-13 tslp 5-lox@-mesalazyna pde4@roflumilast proces-degranulacja-mastocytow hdac2 receptor-paf'),
      nazwa='zapalenie oskrzeli (astma, POChP)',shapes=[dict(p='b',idx=(3,))],a=(490,268),
      lbl=L(490,345,'zapalenie (astma)','GKS · anty-IgE · roflumilast','middle',150)),
 dict(id='pecherzyki',cel=C('proces-surfaktant-pecherzykowy proces-sygnalizacja-tgf-beta receptor-pdgfr receptor-fgfr'),nazwa='pęcherzyki płucne i śródmiąższ (włóknienie)',
      shapes=[dict(p='a',box=(358,100,630,500),fill='rgb(98.4'),dict(p='a',box=(358,100,630,500),fill='rgb(99.2'),dict(p='a',box=(358,100,630,500),fill='rgb(98.8')],
      lbl=L(870,90,'pęcherzyki płucne','surfaktant · włóknienie','start',140)),
 dict(id='naczynia',cel=C('receptor-eta@-sparsentan receptor-etb receptor-ip pde5@-awanafil+wardenafil cyklaza-guanylanowa-rozpuszczalna@riocyguat+tlenek-azotu-wziewny proces-sygnalizacja-aktywin'),nazwa='naczynia płucne (nadciśnienie płucne)',
      shapes=[dict(p='a',fill='rgb(95.684814%, 30.1'),dict(p='a',fill='rgb(27.842712%, 51.3')],
      lbl=L(870,300,'naczynia płucne','bozentan · syldenafil · iloprost','start',140)),
])
