EX='/home/claude/servier/ex/'
KNOB=['rgb(82.743835%, 58','rgb(79.998779%, 47','rgb(76.861572%, 38','rgb(72.155762%, 27','rgb(97.645569%, 94.5','rgb(96.469116%, 91.37','rgb(94.508362%, 86.66','rgb(74.900818%, 31.37','rgb(58.03833%, 2.7']
STEM=['rgb(64.312744%, 76','rgb(56.861877%, 72.9','rgb(40.391541%, 66.66','rgb(15.293884%, 58.43','rgb(48.626709%, 69.01','rgb(0%, 50.195312%, 71']
HIV=dict(id='hiv',src=EX+'hiv2.svg',pref='hv',poziom=3,vb='228 86 604 266',opt=1.6,minpx=0.5,hotspots=[
 dict(id='gp41',cel='gp41-hiv',nazwa='gp41: fuzja otoczki z błoną komórki',shapes=[dict(fill=f) for f in STEM],
      lbl=dict(x=400,y=300,anchor='end',title='gp41',sub='fuzja (enfuwirtyd)')),
 dict(id='gp120',cel='gp120-hiv receptor-ccr5 receptor-cd4',nazwa='gp120: przyłączanie do CD4 i koreceptora CCR5',shapes=[dict(fill=f) for f in KNOB],
      lbl=dict(x=400,y=112,anchor='end',title='gp120',sub='CD4 · CCR5 (marawirok)')),
 dict(id='kapsyd',cel='kapsyd-hiv proteaza-hiv',nazwa='kapsyd (p24) i dojrzewanie wirionu (proteaza)',shapes=[dict(idx=(12,))],a=(561,244),
      lbl=dict(x=664,y=290,anchor='start',title='kapsyd i proteaza',sub='lenakapawir · inhibitory proteazy')),
 dict(id='rna',cel='odwrotna-transkryptaza integraza-hiv',nazwa='RNA wirusa z odwrotną transkryptazą i integrazą',shapes=[dict(idx=(13,14,22,28,21,27))],
      lbl=dict(x=664,y=150,anchor='start',title='RNA, RT i integraza',sub='NRTI · NNRTI · INSTI')),
])
BAKT=dict(id='bakteria',src=EX+'bact2.svg',pref='bk',poziom=3,vb='218 80 742 360',opt=1.4,minpx=0.5,hotspots=[
 dict(id='oslona',cel='sciana-komorkowa-peptydoglikan transpeptydaza-pbp lipid-ii-d-ala-d-ala beta-laktamazy blona-zewnetrzna-lps arabinozylotransferaza proces-synteza-kwasow-mykolowych',
      nazwa='osłona: peptydoglikan (PBP), przestrzeń peryplazmatyczna, błona zewnętrzna G−',shapes=[dict(idx=(8,))],maskout=(26,21,24,25),a=(712,146),
      lbl=dict(x=452,y=118,anchor='end',title='ściana komórkowa',sub='β-laktamy · glikopeptydy · polimyksyny')),
 dict(id='blona',cel='blona-cytoplazmatyczna-bakterii baktoprenol syntaza-atp-pratkow proces-synteza-lipidow-blon-bakterii proces-denaturacja-bialek-blon',
      nazwa='błona cytoplazmatyczna',shapes=[dict(idx=(21,24,25))],
      lbl=dict(x=452,y=330,anchor='end',title='błona cytoplazmatyczna',sub='daptomycyna · bedachilina')),
 dict(id='cytoplazma',cel='syntaza-dihydropteroinianowa reduktaza-dihydrofolianowa transferaza-fosfoenolopirogronianowa racemaza-alaninowa ligaza-d-ala-d-ala proces-kwas-pirazynowy-pratki proces-utlenianie-bialek-dna',
      nazwa='cytoplazma: synteza folianów i prekursorów peptydoglikanu',shapes=[dict(idx=(26,))],a=(589,255),
      lbl=dict(x=452,y=410,anchor='end',title='cytoplazma',sub='foliany · prekursory ściany')),
 dict(id='rybosomy',cel='podjednostka-30s podjednostka-50s czynnik-elongacyjny-ef-g syntetaza-izoleucylo-trna',nazwa='rybosomy 70S (30S + 50S)',
      shapes=[dict(fill='rgb(85.096741%, 0%')],lbl=dict(x=800,y=118,anchor='start',title='rybosomy 70S',sub='30S · 50S')),
 dict(id='dna',cel='gyraza-dna topoizomeraza-iv polimeraza-rna-bakteryjna dna-drobnoustroju proces-uszkodzenie-dna-rodnikami',nazwa='nukleoid (DNA bakterii)',
      shapes=[dict(idx=(47,48))],a=(614,224),lbl=dict(x=800,y=300,anchor='start',title='nukleoid (DNA)',sub='fluorochinolony · ryfampicyna')),
])
