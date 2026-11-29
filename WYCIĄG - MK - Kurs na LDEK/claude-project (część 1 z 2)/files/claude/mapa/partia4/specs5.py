# Partia 4: nadnercza, układ rozrodczy, tarczyca, ślinianki
from specs4 import C,W,X,J,L,EX
# ---------- NADNERCZA (Endocrinology 7: przekrój kory i rdzenia) ----------
XR=(353,579)
band=lambda y0,y1: dict(rect=(XR[0],y0,XR[1]-XR[0],y1-y0))
NAD=dict(id='nadnercza',src=EX+'adrenal7.svg',pref='nd',poziom=2,vb='120 140 620 330',opt=1.2,minpx=0.5,hotspots=[
 dict(id='klebkowata',cel=C('cyp11b2 receptor-at1'),nazwa='warstwa kłębkowata: aldosteron',shapes=[band(192,239)],a=(413,207.6),
      lbl=L(345,190,'warstwa kłębkowata','aldosteron · sartany (AT₁)','end',170)),
 dict(id='pasmowata',cel=C('cyp11b1 cyp11a1 3-beta-hsd receptor-mc2'),nazwa='warstwa pasmowata: kortyzol',shapes=[band(239,331)],
      lbl=L(345,285,'warstwa pasmowata','kortyzol · metyrapon · aminoglutetymid','end',170)),
 dict(id='siatkowata',cel=C('cyp17a1'),nazwa='warstwa siatkowata: androgeny nadnerczowe',shapes=[band(331,369)],a=(415.9,348.5),
      lbl=L(345,350,'warstwa siatkowata','androgeny · abirateron (CYP17)','end',170)),
 dict(id='rdzen',cel=C(J('hydroksylaza-tyrozyny',X('receptor-nn','galantamina'))),nazwa='rdzeń nadnercza: adrenalina i noradrenalina',shapes=[band(369,428)],a=(435.6,404.9),
      lbl=L(345,420,'rdzeń','katecholaminy · metyrozyna','end',170)),
])
# ---------- UKŁAD ROZRODCZY (Reproduction 4 + Endocrinology 4 + Reproduction 3) ----------
UR=dict(id='uklad-rozrodczy',poziom=2,pref='ur',vb='0 0 1290 430',kscale=1.6,minpx=0.5,pieces=[
  dict(k='u',n='uterus',x=215,y=30,w=400),dict(k='b',n='breast',x=650,y=20,w=175),dict(k='m',n='male',x=860,y=20,w=200)],hotspots=[
 dict(id='jajnik',cel=C('aromataza receptor-fsh receptor-lh'),nazwa='jajnik: pęcherzyki, synteza estrogenów (aromataza)',
      shapes=[dict(p='u',fill='rgb(98.429871%, 88.2')],lbl=L(205,120,'jajnik','aromataza · FSH/LH','end',190)),
 dict(id='endometrium',cel=C(J('receptor-progesteronowy',X('receptor-estrogenowy','fulwestrant','elacestrant','raloksyfen','bazedoksyfen','arzoksyfen','lazofoksyfen','klomifen','izoflawony-sojowe','estrogeny-htz'))),nazwa='endometrium: receptory estrogenowe i progesteronowe',
      shapes=[dict(p='u',fill='rgb(57.254028%, 0%')],lbl=L(205,230,'endometrium','progestageny · uliprystal · tamoksyfen','end',190)),
 dict(id='miometrium',cel=C(J('receptor-oksytocynowy',W('receptor-ep','dinoproston','mizoprostol'),W('receptor-fp','dinoprost','karboprost'),W('receptor-beta2','fenoterol','salbutamol','terbutalina'))),nazwa='mięśniówka macicy: skurcz i tokoliza',
      shapes=[dict(p='u',fill='rgb(90.586853%, 71.7')],a=(200+15+(430-260)*0.909,30+(300-136)*0.909),lbl=L(205,340,'mięśniówka macicy','oksytocyna · atosiban · prostaglandyny','end',190)),
 dict(id='piers',cel=C(J(W('receptor-estrogenowy','tamoksyfen','fulwestrant','raloksyfen','elacestrant'),'aromataza')),nazwa='gruczoł piersiowy: rak hormonozależny',
      shapes=[dict(p='b',fill='rgb(98.822021%, 92.5'),dict(p='b',fill='rgb(99.606323%, 90.1')],a=(762,187.6),lbl=L(737,375,'pierś','tamoksyfen · fulwestrant · inhibitory aromatazy','middle',230)),
 dict(id='prostata',cel=C(J('5-alfa-reduktaza',W('receptor-alfa1','tamsulozyna','alfuzosyna','doksazosyna','terazosyna','silodosyna'),W('receptor-androgenowy','bikalutamid','flutamid','nilutamid','enzalutamid','apalutamid','darolutamid','cyproteron'),W('receptor-gnrh','leuprorelina','gozerelina','tryptorelina','histrelina','degareliks','relugoliks'))),
      nazwa='gruczoł krokowy: przerost i rak prostaty',shapes=[dict(p='m',fill='rgb(86.273193%, 47.0')],lbl=L(1070,140,'prostata','finasteryd · tamsulozyna · bikalutamid','start',210)),
 dict(id='jadro',cel=C(J('cyp17a1',W('receptor-androgenowy','testosteron','mesterolon'),'receptor-lh')),nazwa='jądro: testosteron',
      shapes=[dict(p='m',fill='rgb(95.292664%, 83.9')],lbl=L(1070,330,'jądro','testosteron · abirateron (CYP17)','start',210)),
])
# ---------- TARCZYCA (Endocrinology 5, widok tylny z przytarczycami) ----------
TAR=dict(id='tarczyca',src=EX+'thyroidp.svg',pref='ta',poziom=2,vb='330 175 500 175',opt=1.4,minpx=0.5,hotspots=[
 dict(id='tyreocyt',cel=C(J('tyreoperoksydaza nis proces-synteza-hormonow-tarczycy proces-uwalnianie-hormonow-tarczycy receptor-tsh dejodynaza')),nazwa='tarczyca: pęcherzyki i tyreocyty (synteza T₄ i T₃)',
      shapes=[dict(fill='rgb(98.429871%, 72.5')],lbl=L(485,215,'tarczyca (tyreocyty)','tiamazol · PTU · jod · ¹³¹I','end',170)),
 dict(id='przytarczyce',cel=C('receptor-casr'),nazwa='przytarczyce: parathormon (CaSR)',
      shapes=[dict(fill='rgb(99.606323%, 88.2'),dict(fill='rgb(98.822021%, 58.8')],lbl=L(665,300,'przytarczyce','cynakalcet (CaSR)','start',150)),
])
# ---------- ŚLINIANKI (Digestive 10) ----------
SLI=dict(id='slinianki',src=EX+'saliv.svg',pref='sl',poziom=3,vb='60 100 670 390',opt=1.4,minpx=0.5,hotspots=[
 dict(id='slinianki',cel=C(J(X('receptor-m3','klozapina','tropikamid','cyklopentolat','acetylocholina','metacholina','muskaryna','karbachol'),'snap-25')),nazwa='ślinianki: wydzielanie śliny (M₃); suchość jamy ustnej po lekach cholinolitycznych',
      shapes=[dict(fill='rgb(89.4104%, 59.6')],lbl=L(285,300,'ślinianki','pilokarpina ↑ · cholinolityki ↓ (suchość)','end',170)),
])
