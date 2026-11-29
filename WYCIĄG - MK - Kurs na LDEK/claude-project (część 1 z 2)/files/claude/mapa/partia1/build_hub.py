"""Węzeł-hub: siatka medalionów (ilustracje Servier), każdy medalion = hotspot."""
import re,sys,json
sys.path.insert(0,'/home/claude/servier')
import os; os.chdir('/home/claude/servier')
from compose import piece,tf,optim
P=lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')
A=json.load(open('/home/claude/atlas/py/d_final.json'))
drugs={}
for l in A['leki']:
    for x in l['cele']: drugs.setdefault(x['cel'],set()).add(l['id'])
def nd(cs): return len(set().union(*[drugs.get(c,set()) for c in cs])) if cs else 0
def build(nid,poziom,items,cols=3,cw=250,ch=240,r=82,pref='hb'):
    rows=(len(items)+cols-1)//cols; W=cols*cw; H=rows*ch+10
    base=[];hs=[];lb=[]
    for k,it in enumerate(items):
        cx=cw/2+(k%cols)*cw; cy=r+18+(k//cols)*ch
        dash=' stroke-dasharray="5 4"' if it.get('dash') else ''
        base.append(f'<circle cx="{P(cx)}" cy="{P(cy)}" r="{r}" fill="#ffffff" stroke="#9fb3a9" stroke-width="1.5"{dash}/>')
        vb,inner=piece(it['piece'])
        def _wbg(m):
            a=m.group(0)
            if 'fill="rgb(100%, 100%, 100%)"' not in a: return a
            n=list(map(float,re.findall(r'-?\d+\.?\d*',re.search(r' d="([^"]+)"',a).group(1))))
            return '' if len(n)>=4 and (max(n[0::2])-min(n[0::2]))>vb[2]*.9 and (max(n[1::2])-min(n[1::2]))>vb[3]*.9 else a
        inner=re.sub(r'<path [^>]*/>',_wbg,inner); w=it.get('w',r*1.35); h=vb[3]*w/vb[2]
        if h>r*1.5: w=w*r*1.5/h; h=r*1.5
        t,_=tf(vb,cx-w/2+it.get('dx',0),cy-h/2+it.get('dy',0),w)
        base.append(f'<g transform="{t}">{optim(inner,w/vb[2],1.6)}</g>')
        ot=f' data-otworz="{it["otworz"]}"' if it.get('otworz') else ''
        d=f'M{P(cx-r)} {P(cy)}a{r} {r} 0 1 0 {2*r} 0a{r} {r} 0 1 0 {-2*r} 0Z'
        ly=cy+r+24; tw=max(len(it['title'])*8.6,len(it.get('sub',''))*6.6)+8
        hs.append(f'<g class="hs ov" id="{pref}-hs-{it["id"]}" data-cel="{" ".join(it["cel"])}"{ot} data-nazwa="{it["nazwa"]}" tabindex="0" role="button" aria-label="{it["nazwa"]}"><path class="ov-f" d="{d}"/><rect class="ov-l" x="{P(cx-tw/2-6)}" y="{P(ly-17)}" width="{P(tw+12)}" height="39" rx="6"/></g>')
        sub=it.get('sub') or f'{nd(it["cel"])} leków'+(' ›' if it.get('otworz') else '')
        lb.append(f'<text x="{P(cx)}" y="{P(ly)}" text-anchor="middle" class="t-lbl">{it["title"]}</text><text x="{P(cx)}" y="{P(ly+17)}" text-anchor="middle" class="t-sub">{sub}</text>')
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {W} {H}" data-schemat="{nid}" data-poziom="{poziom}" data-wersja="1.1" data-baza="servier" data-atrybucja="Servier Medical Art, CC BY 4.0">'
         +'<g id="base" pointer-events="none">'+'\n'.join(base)+'</g><g id="hotspots">'+''.join(hs)+'</g><g id="labels" pointer-events="none">'+''.join(lb)+'</g><g id="pins"></g></svg>')
    open(f'/home/claude/mapa/svg/{nid}.svg','w').write(svg); return len(svg)
BAKT=['arabinozylotransferaza','baktoprenol','beta-laktamazy','blona-cytoplazmatyczna-bakterii','blona-zewnetrzna-lps','czynnik-elongacyjny-ef-g','gyraza-dna','ligaza-d-ala-d-ala','lipid-ii-d-ala-d-ala','podjednostka-30s','podjednostka-50s','polimeraza-rna-bakteryjna','proces-kwas-pirazynowy-pratki','proces-synteza-kwasow-mykolowych','proces-synteza-lipidow-blon-bakterii','sciana-komorkowa-peptydoglikan','syntaza-atp-pratkow','syntaza-dihydropteroinianowa','reduktaza-dihydrofolianowa','syntetaza-izoleucylo-trna','topoizomeraza-iv','transferaza-fosfoenolopirogronianowa','transpeptydaza-pbp','racemaza-alaninowa','dna-drobnoustroju','proces-uszkodzenie-dna-rodnikami','proces-denaturacja-bialek-blon','proces-utlenianie-bialek-dna']
HIV=['gp120-hiv','gp41-hiv','kapsyd-hiv','odwrotna-transkryptaza','integraza-hiv','proteaza-hiv','receptor-ccr5']
ITEMS=[
 dict(id='bakteria',piece='bact2',title='bakterie',nazwa='bakteria (ściana, błony, rybosom, DNA)',cel=BAKT,otworz='bakteria',w=125),
 dict(id='hiv',piece='hiv3',title='HIV',nazwa='HIV (wirion w przekroju)',cel=HIV,otworz='hiv'),
 dict(id='grypa',piece='flu3',title='wirus grypy',nazwa='wirus grypy',cel=['neuraminidaza','kanal-m2','endonukleaza-pa-grypy']),
 dict(id='koronawirusy',piece='sars2',title='SARS-CoV-2 i wirusy RNA',nazwa='SARS-CoV-2 i inne wirusy RNA (RSV, Ebola, pikornawirusy)',cel=['bialko-s-sars-cov-2','polimeraza-rna-wirusowa','proteaza-mpro-sars-cov-2','bialko-f-rsv','glikoproteina-ebola','vp1-pikornawirusow','impdh']),
 dict(id='herpes',piece='hsv1',title='herpeswirusy',nazwa='herpeswirusy (HSV, VZV, CMV) i inne wirusy DNA',cel=['polimeraza-dna-wirusowa','proces-wnikanie-hsv','kinaza-ul97','terminaza-cmv','mrna-ie2-cmv','vp37-ortopokswirusa']),
 dict(id='hepatotropowe',piece='hep3',title='HBV i HCV',nazwa='wirusy zapalenia wątroby (HBV, HCV)',cel=['polimeraza-dna-hbv','ns3-4a-proteaza','ns5a','ns5b']),
 dict(id='grzyby',piece='candida',title='grzyby',nazwa='grzyby (Candida, Aspergillus, dermatofity)',cel=['14-alfa-demetylaza','epoksydaza-skwalenowa','ergosterol-blona','syntaza-beta-glukanu','syntaza-tymidylanowa@flucytozyna','syntetaza-leucylo-trna','proces-transport-substratow-grzyba','beta-tubulina']),
 dict(id='pierwotniaki',piece='plasmo',title='pierwotniaki',nazwa='pierwotniaki (zarodziec, pełzak, Giardia, świdrowce)',cel=['cytochrom-bc1-zarodzca','dekarboksylaza-ornityny','oksydoreduktaza-pirogronian-ferredoksyna','proces-detoksykacja-hemu','proces-redukcja-grupy-nitro','proces-replikacja-dna-pierwotniaka','proces-rodniki-z-nadtlenku','proces-synteza-fosfolipidow-pasozyta','proces-grupy-tiolowe-pasozyta','proces-wiazanie-bialek-swidrowca','proces-amebobojcze-swiatlo-jelita','reduktaza-dihydrofolianowa','dna-drobnoustroju']),
 dict(id='robaki',piece='ascaris',title='robaki',nazwa='robaki (nicienie, tasiemce, przywry)',cel=['beta-tubulina','cholinesteraza-robaka','kanal-ca-pokrywy-robaka','kanal-cl-bramkowany-glutaminianem','proces-fosforylacja-oksydacyjna-robaka','proces-odsloniecie-filarii','receptor-gaba-robakow','receptor-nikotynowy-nicieni']),
]
if __name__=='__main__':
    C={c['id'] for c in A['cele']}
    for it in ITEMS:
        bad=[c for c in it['cel'] if c not in C]
        if bad: print('BRAK',it['id'],bad)
    print(build('patogeny',2,ITEMS,pref='pg'))
