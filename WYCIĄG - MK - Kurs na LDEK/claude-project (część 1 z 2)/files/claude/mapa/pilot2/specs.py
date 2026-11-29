EX = '/home/claude/servier/ex/'
YEL = 'rgb(98.42'; ORA = 'rgb(91.37'
SERCE = dict(src=EX+'serce.svg', pref='sr', schemat='serce-uklad-przewodzacy', poziom=2, vb='150 100 650 410', hotspots=[
  dict(cel='kanal-k-repolaryzacji receptor-beta1 na-k-atpaza kanal-ca-typu-l kanal-na-pozny-prad', nazwa='mięsień sercowy (kardiomiocyty)',
       shapes=[dict(idx=(40,))], a=(588, 392), lbl=dict(x=640, y=380, anchor='start', title='mięsień sercowy', sub='β₁ · Na⁺/K⁺-ATPaza · Ca²⁺ L', w=150)),
  dict(cel='kanal-na-bramkowany-napieciem', nazwa='pęczek Hisa i odnogi (układ przewodzący komór)',
       shapes=[dict(stroke=YEL, widen=3), dict(stroke=ORA, widen=3)], a=(452, 340), lbl=dict(x=312, y=420, anchor='end', title='pęczek Hisa, odnogi', sub='Na⁺ (NaV) · klasa I', w=150)),
  dict(cel='kanal-ca-typu-l receptor-a1 receptor-m2 receptor-beta1', nazwa='węzeł przedsionkowo-komorowy (AV)',
       shapes=[dict(idx=(321, 322))], a=(421, 322), lbl=dict(x=312, y=320, anchor='end', title='węzeł AV', sub='Ca²⁺ L · A₁ · M₂ · β₁', w=150)),
  dict(cel='kanal-hcn receptor-beta1 receptor-m2', nazwa='węzeł zatokowo-przedsionkowy (SA)',
       shapes=[dict(idx=(288, 289))], a=(376, 248), lbl=dict(x=312, y=200, anchor='end', title='węzeł SA', sub='If (HCN) · β₁ · M₂', w=150)),
])
NEFRON = dict(src=EX+'nefron.svg', pref='nf', schemat='nefron', poziom=2, vb='-14 104 634 362', hotspots=[
  dict(cel='wegloanhydraza sglt2 urat1', nazwa='cewka proksymalna',
       shapes=[dict(idx=(3,))], a=(212, 246), lbl=dict(x=150, y=262, anchor='end', title='cewka proksymalna', sub='CA · SGLT2 · URAT1', w=150)),
  dict(cel='proces-osmoza-cewkowa', nazwa='kłębuszek nerkowy (filtracja)',
       shapes=[dict(fill='rgb(96.86')], a=(172, 178), lbl=dict(x=150, y=160, anchor='end', title='kłębuszek', sub='filtracja · mannitol', w=150)),
  dict(cel='nkcc2', nazwa='pętla Henlego (gruba część ramienia wstępującego)',
       shapes=[dict(idx=(5,))], a=(300, 430), lbl=dict(x=150, y=410, anchor='end', title='pętla Henlego', sub='NKCC2 · ramię wstępujące', w=150)),
  dict(cel='ncc', nazwa='kanalik dystalny',
       shapes=[dict(idx=(4,))], a=(390, 214), lbl=dict(x=372, y=124, anchor='middle', title='kanalik dystalny', sub='NCC', w=120)),
  dict(cel='enac receptor-mineralokortykoidowy receptor-v2', nazwa='kanalik zbiorczy',
       shapes=[dict(fill='rgb(100%, 92.93')], a=(455, 320), lbl=dict(x=488, y=314, anchor='start', title='kanalik zbiorczy', sub='ENaC · MR · V₂', w=120)),
])
ZAB = dict(src=EX+'zab.svg', pref='zb', schemat='zab-przyzebie', poziom=2, vb='190 78 580 404', round=(371.9, 93.6, 216.2, 372, 16), hotspots=[
  dict(cel='tk-sluzowka', typ='tkanka', nazwa='błona śluzowa i ślina',
       shapes=[dict(idx=(3,))], a=(566, 128), lbl=dict(x=604, y=118, anchor='start', title='śluzówka i ślina', sub='suchość · kandydoza', w=140)),
  dict(cel='tk-kosc', typ='tkanka', nazwa='kość wyrostka zębodołowego',
       shapes=[dict(idx=(4,))], a=(566, 340), lbl=dict(x=604, y=330, anchor='start', title='kość wyrostka', sub='MRONJ', w=140)),
  dict(cel='tk-dziaslo', typ='tkanka', nazwa='dziąsło i przyzębie',
       shapes=[dict(idx=(9, 425, 426))], a=(566, 196), lbl=dict(x=604, y=210, anchor='start', title='dziąsło', sub='polekowy przerost', w=140)),
  dict(cel='tk-zebina', typ='tkanka', nazwa='zębina',
       shapes=[dict(idx=(5, 6, 8))], a=(438, 262), lbl=dict(x=352, y=240, anchor='end', title='zębina', sub='tetracykliny', w=140)),
  dict(cel='tk-szkliwo', typ='tkanka', nazwa='szkliwo',
       shapes=[dict(idx=(7,))], a=(440, 150), lbl=dict(x=352, y=130, anchor='end', title='szkliwo', sub='fluor · przebarwienia', w=140)),
  dict(cel='tk-naczynia', typ='tkanka', nazwa='naczynia (krwawienie po zabiegu)',
       shapes=[dict(fill='rgb(96.07'), dict(fill='rgb(76.46')], a=(408, 446), lbl=dict(x=352, y=430, anchor='end', title='naczynia', sub='krwawienie po ekstrakcji', w=150)),
  dict(cel='tk-miazga', typ='tkanka', nazwa='miazga i nerw',
       shapes=[dict(idx=(437, 438)), dict(fill='rgb(97.64')], a=(437, 330), lbl=dict(x=352, y=330, anchor='end', title='miazga i nerw', sub='znieczulenie (NaV)', w=140)),
])
