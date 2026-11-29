import re,sys,json
sys.path.insert(0,'/home/claude/servier')
from compose import piece,tf,optim
from hsel import sel
def rnd1(s): return re.sub(r' d="([^"]+)"',lambda m:' d="'+re.sub(r'(\d+)\.(\d)\d*',lambda k:k.group(1)+('.'+k.group(2) if k.group(2)!='0' else ''),m.group(1))+'"',s)
P=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
M=json.load(open('/home/claude/mapa/organy_cele.json'))
A=json.load(open('/home/claude/atlas/py/d_final.json'))
drugs={}
for l in A['leki']:
    for x in l['cele']: drugs.setdefault(x['cel'],set()).add(l['id'])
def nd(o): return len(set().union(*[drugs.get(c,set()) for c in M[o]])) if M[o] else 0
# piece layout: (name,x,y,w)
LAY=[('o3',271,60,218),('aorta',356,228,48),('colon',336,354,88),('smallint',350,378,60),('uterus',357,426,46),
 ('urinary',330,330,100),('pancreas',362,336,62),('spleen',424,300,20),('liver',314,290,84),('stomach',384,296,50),
 ('lungs',322,198,116),('heart',366,232,46),('thyroid',370,168,20),('brain',350,74,60),('femur',334,468,40),('muscle',446,250,20)]
T={}
base=[]
for n,x,y,w in LAY:
    vb,inner=piece(n)
    if n=='o3': inner=''.join(re.findall(r'<path [^>]*fill="rgb\(69[^>]*/>',inner))
    (0); t,h=tf(vb,x,y,w); T[n]=(t,vb,x,y,w,h)
    base.append(f'<g transform="{t}">{optim(inner,w/vb[2])}</g>')
# medaliony: (id, cx, cy, r, pieces[(name, w)])
MED=[('oko',95,110,40,[('eye',64)]),('jama-ustna',95,262,40,[('mouth',40)]),
     ('krew',665,110,40,[('rbc',38),('plt',30)]),('odpornosc',665,262,40,[('lymph',46)]),('patogeny',665,600,40,[('bact',56)]),('nadnercza',95,414,40,[('adrenal',44)])]
for mid,cx,cy,r,ps in MED:
    dash=''
    base.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#ffffff" stroke="#9fb3a9" stroke-width="1.5"{dash}/>')
    if len(ps)==1:
        n,w=ps[0]; vb,inner=piece(n); h=vb[3]*w/vb[2]; t,_=tf(vb,cx-w/2,cy-h/2,w); T[n]=(t,vb,cx-w/2,cy-h/2,w,h); base.append(f'<g transform="{t}">{optim(inner,w/vb[2])}</g>')
    else:
        (n1,w1),(n2,w2)=ps; 
        for n,w,dx,dy in ((n1,w1,-8,-6),(n2,w2,12,12)):
            vb,inner=piece(n); h=vb[3]*w/vb[2]; t,_=tf(vb,cx+dx-w/2,cy+dy-h/2,w); T[n]=(t,vb,0,0,w,h); base.append(f'<g transform="{t}">{optim(inner,w/vb[2])}</g>')
def clone(a):
    a=re.sub(r'\s(fill|stroke|fill-opacity|stroke-opacity|stroke-linecap|stroke-linejoin|stroke-miterlimit|fill-rule|clip-rule)="[^"]*"','',' '+a).strip()
    return f'<path class="ov-f" {a}/>'
def shapes(n,frac=.5,box=None):
    t=T[n][0]; k=T[n][4]/T[n][1][2]; return f'<g transform="{t}">'+optim(''.join(clone(p[0]) for p in sel(n,frac,box)),k)+'</g>'
def med(mid):
    m=[x for x in MED if x[0]==mid][0]; return f'<path class="ov-f" d="M{m[1]-m[3]} {m[2]}a{m[3]} {m[3]} 0 1 0 {2*m[3]} 0a{m[3]} {m[3]} 0 1 0 {-2*m[3]} 0Z"/>'
# hotspoty: id, nazwa, shapes-html, anchor, label(x,y,anchor), otworz
HS=[
 ('skora','skóra i tkanka podskórna',shapes('o3',.5),(296,420),(258,470,'end'),'skora'),
 ('naczynia','naczynia krwionośne',shapes('aorta',.5),(380,326),(502,300,'start'),'sciana-naczynia'),
 ('jelito','jelito cienkie i grube',shapes('colon',.5)+shapes('smallint',.5),(380,402),(258,412,'end'),'jelito'),
 ('uklad-rozrodczy','macica i jajniki',shapes('uterus',.5),(380,440),(502,444,'start'),'uklad-rozrodczy'),
 ('nerki','nerki',shapes('urinary',.5,(190,85,390,190)),(346,348),(258,352,'end'),'nefron'),
 ('pecherz','pęcherz moczowy',shapes('urinary',.5,(190,290,390,420)),(380,458),(502,490,'start'),None),
 ('trzustka','trzustka',shapes('pancreas',.5),(396,352),(502,374,'start'),'trzustka'),
 ('odpornosc','układ odpornościowy (śledziona, limfocyty)',shapes('spleen',.5)+med('odpornosc'),(665,262),(665,320,'middle'),'odpornosc'),
 ('watroba','wątroba',shapes('liver',.5),(338,318),(258,316,'end'),'watroba'),
 ('zoladek','żołądek',shapes('stomach',.5),(414,320),(502,338,'start'),'zoladek'),
 ('pluca','płuca i oskrzela',shapes('lungs',.5),(342,250),(258,246,'end'),'pluca'),
 ('serce','serce',shapes('heart',.5),(392,268),(502,256,'start'),'serce'),
 ('tarczyca','tarczyca',shapes('thyroid',.5),(380,178),(258,182,'end'),'tarczyca'),
 ('mozg','mózg i OUN',shapes('brain',.5),(378,92),(258,104,'end'),'mozg'),
 ('kosc','kości',shapes('femur',.5),(345,520),(258,540,'end'),'kosc'),
 ('miesien','mięśnie szkieletowe',shapes('muscle',.5),(456,272),(502,212,'start'),'plytka-nm'),
 ('oko','oko',med('oko'),(95,110),(95,168,'middle'),'oko'),
 ('jama-ustna','jama ustna',med('jama-ustna'),(95,262),(95,320,'middle'),'jama-ustna'),
 ('krew','krew i krzepnięcie',med('krew'),(665,110),(665,168,'middle'),'krzepniecie'),
 ('patogeny','drobnoustroje (patogeny)',med('patogeny'),(665,600),(665,658,'middle'),'patogeny'),
 ('nadnercza','nadnercza',med('nadnercza'),(95,414),(95,472,'middle'),'nadnercza'),
]
TITLE={'nadnercza':'nadnercza','skora':'skóra','naczynia':'naczynia','jelito':'jelito','uklad-rozrodczy':'macica i jajniki','nerki':'nerki','pecherz':'pęcherz','trzustka':'trzustka','odpornosc':'odporność',
 'watroba':'wątroba','zoladek':'żołądek','pluca':'płuca','serce':'serce','tarczyca':'tarczyca','mozg':'mózg','kosc':'kości','miesien':'mięśnie','oko':'oko','jama-ustna':'jama ustna','krew':'krew','patogeny':'patogeny'}
out=['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="36 50 690 790" data-schemat="cialo" data-poziom="1" data-wersja="1.1" data-baza="servier" data-atrybucja="Servier Medical Art, CC BY 4.0">',
     '<g id="base" pointer-events="none">'+'\n'.join(base)+'</g>','<g id="hotspots">']
lbl=['<g id="labels" pointer-events="none">']
for hid,nazwa,sh,(ax,ay),(lx,ly,an),ot in HS:
    w=max(len(TITLE[hid])*8.2,len(f'{nd(hid)} leków ›')*6.6)+4
    x0=lx-(w if an=='end' else w/2 if an=='middle' else 0)
    hit=f'<rect class="ov-l" x="{P(x0-6)}" y="{P(ly-17)}" width="{P(w+12)}" height="39" rx="6"/>'
    o=f' data-otworz="{ot}"' if ot else ''
    out.append(f'<g class="hs ov" id="hs-{hid}" data-org="{hid}" data-cel="{" ".join(M[hid])}"{o} data-nazwa="{nazwa}" tabindex="0" role="button" aria-label="{nazwa}">{sh}{hit}</g>')
    if an=='middle':
        pass
    else:
        sx=lx+(6 if an=='end' else -6)
        lbl.append(f'<path class="ldr" d="M{P(sx)} {P(ly-4)} L{P(ax)} {P(ay)}"/><circle class="anc" data-hs="hs-{hid}" cx="{P(ax)}" cy="{P(ay)}" r="3.4"/>')
    lbl.append(f'<text x="{P(lx)}" y="{P(ly)}" text-anchor="{an}" class="t-lbl">{TITLE[hid]}</text><text x="{P(lx)}" y="{P(ly+17)}" text-anchor="{an}" class="t-sub">{nd(hid)} leków{" ›" if ot else ""}</text>')
out.append('</g>'); out+=lbl; out.append('</g><g id="pins"></g></svg>')
svg=rnd1('\n'.join(out))
open('/home/claude/mapa/svg/cialo.svg','w').write(svg); print(len(svg))
