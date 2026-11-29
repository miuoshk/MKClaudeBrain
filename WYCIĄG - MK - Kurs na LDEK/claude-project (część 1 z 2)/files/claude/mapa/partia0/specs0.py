EX='/home/claude/servier/ex/'
ZAB=dict(id='zab',src=EX+'tooth.svg',pref='zb',poziom=3,vb='190 78 580 404',round=(371.9,93.6,216.2,372,16),hotspots=[
 dict(id='kosc',cel='tk-kosc',typ='tkanka',nazwa='kość wyrostka zębodołowego',shapes=[dict(rect=(371.9,190,216.2,276))],maskout=(5,9,425,426,444,445,446,447,448,453,454,455,456,458),
      lbl=dict(x=604,y=340,anchor='start',title='kość wyrostka',sub='MRONJ')),
 dict(id='dziaslo',cel='tk-dziaslo',typ='tkanka',nazwa='dziąsło i ozębna (przyzębie)',shapes=[dict(idx=(9,425,426))],a=(567,187),
      lbl=dict(x=604,y=196,anchor='start',title='dziąsło i ozębna',sub='polekowy przerost')),
 dict(id='zebina',cel='tk-zebina',typ='tkanka',nazwa='zębina',shapes=[dict(idx=(5,))],maskout=(7,437,438),
      lbl=dict(x=352,y=214,anchor='end',title='zębina',sub='tetracykliny')),
 dict(id='szkliwo',cel='tk-szkliwo',typ='tkanka',nazwa='szkliwo',shapes=[dict(idx=(7,))],
      lbl=dict(x=352,y=124,anchor='end',title='szkliwo',sub='fluor')),
 dict(id='miazga',cel='tk-miazga',typ='tkanka',nazwa='miazga i nerw',shapes=[dict(idx=(437,438)),dict(fill='rgb(97.645569%, 79.6')],
      lbl=dict(x=352,y=304,anchor='end',title='miazga i nerw',sub='znieczulenie (NaV)')),
 dict(id='naczynia',cel='tk-naczynia',typ='tkanka',nazwa='naczynia (krwawienie po zabiegu)',shapes=[dict(fill='rgb(96.076965%, 36.07'),dict(fill='rgb(76.469421%, 89.41')],
      lbl=dict(x=352,y=430,anchor='end',title='naczynia',sub='krwawienie po ekstrakcji')),
])
JAMA=dict(id='jama-ustna',src=EX+'jama.svg',pref='ju',poziom=2,vb='170 104 600 390',hotspots=[
 dict(id='sluzowka',cel='tk-sluzowka',typ='tkanka',nazwa='błona śluzowa jamy ustnej',shapes=[dict(idx=(3,))],
      lbl=dict(x=328,y=196,anchor='end',title='błona śluzowa',sub='suchość · kandydoza')),
 dict(id='wargi',cel='proces-wnikanie-hsv polimeraza-dna-wirusowa',nazwa='wargi (opryszczka)',shapes=[dict(fill='rgb(96.076965%, 81')],
      lbl=dict(x=328,y=430,anchor='end',title='wargi',sub='opryszczka (HSV)')),
 dict(id='dziasla',cel='tk-dziaslo',typ='tkanka',nazwa='dziąsła',shapes=[dict(fill='rgb(92.547607%, 64')],
      lbl=dict(x=328,y=124,anchor='end',title='dziąsła',sub='polekowy przerost')),
 dict(id='zeby',cel='proces-mineralizacja-szkliwa',nazwa='zęby',otworz='zab',shapes=[dict(fill='rgb(96.076965%, 97.6')],
      lbl=dict(x=610,y=230,anchor='start',title='zęby',sub='wejdź: ząb w przekroju ›')),
 dict(id='jezyk',cel='tk-jezyk',typ='tkanka',nazwa='język i smak',shapes=[dict(idx=(65,))],
      lbl=dict(x=610,y=380,anchor='start',title='język',sub='zaburzenia smaku')),
])
