"""Węzeł złożony z kilku ilustracji Servier (np. mózg: przekrój strzałkowy + czołowy; synapsa: baza + ikony
receptorów/transporterów/enzymów). Kontrakt SVG v1.1 jak nodebuild.build; kotwice i podpisy przez nodebuild.finish.
spec: id, poziom, vb, pref, pieces=[dict(k=klucz, n=plik ex/, x,y,w, flip, rot, opt=True)],
hotspots=[dict(id,cel,nazwa,typ?,otworz?,shapes=[dict(p=klucz, idx=/fill=/stroke=/all=True) | dict(ell=(cx,cy,rx,ry)) | dict(rect=(x,y,w,h))], lbl, a?)]"""
import re, sys
sys.path.insert(0,'/home/claude/servier'); sys.path.insert(0,'/home/claude/mapa/build')
from compose import tf, optim
import nodebuild as NB
EX='/home/claude/servier/ex/'
FULL=lambda p: re.search(r'd="M 0 0\.\d+ L 9[56]\d\.\d+ 0\.\d+ L 9[56]\d',p) is not None
def piece(name, inst):
    s=open(EX+name+'.svg').read()
    vb=[float(x) for x in re.search(r'viewBox="([^"]+)"',s).group(1).split()]
    inner=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    inner=re.sub(r'<defs>\s*<clipPath id="clip-0">.*?</clipPath>\s*</defs>\s*<g clip-path="url\(#clip-0\)">.*?</g>','',inner,count=1,flags=re.S)
    inner=re.sub(r'<path [^>]*/>',lambda m:'' if FULL(m.group(0)) else m.group(0),inner)
    inner=re.sub(r'id="([^"]+)"',lambda m:f'id="{inst}-{m.group(1)}"',inner)
    inner=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{inst}-{m.group(1)})',inner)
    inner=re.sub(r'xlink:href="#([^"]+)"',lambda m:f'xlink:href="#{inst}-{m.group(1)}"',inner)
    return vb,inner
def build(spec):
    pref=spec['pref']; vb=[float(v) for v in spec['vb'].split()]
    head=f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="{spec["vb"]}" data-schemat="{spec["id"]}" data-poziom="{spec["poziom"]}" data-wersja="1.1" data-baza="servier" data-atrybucja="Servier Medical Art, CC BY 4.0">'
    T={}; base=[]
    for P in spec['pieces']:
        inst=f'{pref}{P["k"]}'
        pvb,inner=piece(P['n'],inst)
        t,h=tf(pvb,P['x'],P['y'],P['w'],P.get('flip',False),P.get('rot',0))
        k=P['w']/pvb[2]
        if P.get('opt',True): inner=optim(inner,k*spec.get('kscale',1),spec.get('minpx',0.6))
        T[P['k']]=(t,NB.load(EX+P['n']+'.svg')[1],inst)
        if P.get('clip'):
            cx,cy,cw,ch=P['clip']; cid=f'{inst}-clip'
            base.append(f'<clipPath id="{cid}"><rect x="{cx}" y="{cy}" width="{cw}" height="{ch}"/></clipPath><g transform="{t}" clip-path="url(#{cid})">{inner}</g>')
        else: base.append(f'<g transform="{t}">{inner}</g>')
    basehtml='<g id="base" pointer-events="none">'+''.join(base)+spec.get('extra_base','')+'</g>'
    hs=[]
    for hh in spec['hotspots']:
        sh=''
        for sel in hh['shapes']:
            if 'ell' in sel:
                cx,cy,rx,ry=sel['ell']; sh+=f'<ellipse class="ov-f" cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}"/>'; continue
            if 'rect' in sel:
                x,y,w,h=sel['rect']; sh+=f'<path class="ov-f" d="M{x} {y}h{w}v{h}h{-w}Z"/>'; continue
            if 'raw' in sel: sh+=sel['raw']; continue
            if 'poly' in sel and 'p' not in sel:
                sh+=''.join(NB.shapes_of([],[sel])); continue
            t,paths,inst=T[sel['p']]
            if 'box' in sel:
                sel=dict(p=sel['p'],**NB.resolve(EX+[P for P in spec['pieces'] if P['k']==sel['p']][0]['n']+'.svg',{k:v for k,v in sel.items() if k!='p'}))
            if sel.get('all'):
                ids=tuple(i for i,p in enumerate(paths) if re.search(r'(?:^| )fill="(?!none)',' '+p) and not FULL(p))
                sub=dict(idx=ids)
            else: sub={k:v for k,v in sel.items() if k!='p'}
            inner=''.join(NB.shapes_of(paths,[sub]))
            inner=re.sub(r'url\(#([^)]+)\)',lambda m:f'url(#{inst}-{m.group(1)})',inner)
            sh+=f'<g transform="{t}">{inner}</g>'
        hs.append(NB.hsg(hh,pref,sh,len(hs)))
    return NB.finish(head,'',basehtml,hs,spec,pref,vb)
