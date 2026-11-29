import json,re
d=json.load(open('/home/claude/atlas/py/d_final.json'))
C={c['id']:c for c in d['cele']}; L=d['leki']
ORG={
 'mozg':r'OUN|przysadk|mózg|neuron(?!.*jelit)|kor[aęy] |kory |podwzgórz|prążkow|hipokamp|rdzeń kręg|rdzenia kręg|pień mózgu|móżdż|istot[aey] czarn|synap|wzgórz|ośrod[ek]|astrocyt|glej|bariera krew|jądr[oa] (półleż|ogoniast|pasma)|układ nagrody|szyszyn|zwoj(?!.*jelit)|nerw|włókn[ao] (C|A)|nocycept|rogu? tyln',
 'oko':r'\boko\b|\boka\b|\boczn|gałk|rogówk|siatkówk|tęczówk|ciał[oa] rzęsk|soczewk|spojówk|ciecz wodnist|źrenic|plamk',
 'jama-ustna':r'jam[aiy] ustn|ślin|śluzówk[aiy] (jamy|ust)|dziąs|zęb|język|kubki smak|przyzęb|gardł|migdał',
 'tarczyca':r'tarczyc|przytarczyc',
 'nadnercza':r'nadnercz|chromochłon',
 'pluca':r'oskrzel|rzęsk|płuc|pęcherzyk(?!.*żółc)|drog[ai] oddech|nabłonek oddech|tchawic|pneumocyt|nosa|nosow',
 'serce':r'serc|kardiomiocyt|węz[eł]\w* (zatok|przedsionk|SA|AV)|przedsionk|komor[yae] (serca)?|mięśni[ae]? sercow|Purkinj|pęczek Hisa|mięsień sercowy',
 'naczynia':r'naczy|śródbłon|tętnic|żył|mięśniówk[ai] gładk[aie] naczyń|mięśni[ea] gładki[ce] naczyń|ściana naczyń|osocz|krąże|blaszk',
 'watroba':r'wątrob|hepatocyt|żółc|kanalik[i ]* żółc',
 'zoladek':r'żołąd|okładzinow|komórk[ai] (główn|ECL)|komórki ECL|ECL',
 'trzustka':r'trzustk|komórk[ai] β|komórki beta|wysp',
 'jelito':r'jelit|enterochromafin|enterocyt|okrężnic|kosmk|odbytnic|dwunastnic|krętnic|przewód pokarm|przewodu pokarm|splot[uy]? (jelit|śródścienn)|światł[oa] jelita',
 'nerki':r'nerk|nefron|kanalik|cewk[ai]|pętl[ia] Henl|kłębusz|plamk[ai] gęst|aparat przykłębusz|nadnercz',
 'pecherz':r'pęcherz(?!yk)|wypieracz|cewk[ai] moczow|drog[ai] moczow|prostat|gruczoł krokow',
 'uklad-rozrodczy':r'macic|endometr|jajnik|jądr[ao] |jąder|komórk[ai] (Sertol|Leydig|ziarnist)|gonad|sutek|sutk|piers|łożysk|mięśniówk[ai] macicy|prostat|plemnik|pochw|szyjk',
 'kosc':r'kość|kości|kostn|osteobl|osteokl|osteocyt|chrząstk|staw|szpik|hydroksyapatyt|synowi',
 'miesien':r'mięśni[ea]? szkielet|mięśni szkielet|płytk[ai] nerwowo-mięśn|złącz[ea] nerwowo-mięśn|miocyt(?!.*(naczy|serc|macic))|mięśnie(?! gładk)',
 'skora':r'skór|keratynocyt|naskór|mieszk|gruczoł[y]? potow|melanocyt|łojow',
 'krew':r'płytk[ai] krwi|płytek|erytrocyt|krwink|osocz|szpik|retikulocyt|czynnik[i]? krzep|fibryn|trombin|hemoglobin|megakariocyt|granulocyt|neutrofil',
 'odpornosc':r'limfocyt|komórki odporn|prezentujące antygen|makrofag|monocyt|komórk[ai] (dendryt|tuczn|plazmat|NK)|mastocyt|eozynofil|bazofil|cytokin|immunoglobulin|Ig[EGA]|neutrofil|leukocyt|komórek zapal|komórki zapal|układ odporn|grasic|węzł[y]? chłon|śledzion',
 'patogeny':r'bakteri|gronkowc|G−|periplazm|Giardia|Leishmania|filari|CMV|HSV|wirus|grzyb|pierwotnia|zarodź|prątk|robak|nicien|pasożyt|HIV|HBV|HCV|grypy|SARS|drobnoustr|Gram|toksoplazm|świdrowc|ameb|Plasmodium|Candida|Aspergill|peptydoglikan|rybosom 70S|ergosterol|tasiemc',
}
RX={k:re.compile(v,re.I) for k,v in ORG.items()}
def organs_of(c):
    t=(c.get('lokalizacja') or '')+' || '+c['nazwa']
    out=[k for k,r in RX.items() if r.search(t)]
    if c['rodzaj']=='struktura drobnoustroju' and 'patogeny' not in out: out.append('patogeny')
    return out
M={k:[] for k in ORG}; un=[]
for c in d['cele']:
    o=organs_of(c)
    for k in o: M[k].append(c['id'])
    if not o: un.append(c)
drugs_of={}
for l in L:
    for x in l['cele']: drugs_of.setdefault(x['cel'],set()).add(l['id'])
LB={l['id'] for l in L if l['B']}
for k,v in M.items():
    ds=set().union(*[drugs_of.get(c,set()) for c in v]) if v else set()
    print(f'{k:16s} cele {len(v):3d} leki {len(ds):4d} B {len(ds&LB):3d}')
allB={l['id'] for l in L if l['B'] and l['cele']}
reach=set().union(*[drugs_of.get(c['id'],set()) for c in d['cele'] if organs_of(c)])
print('B z celem',len(allB),'osiągalne',len(allB&reach), 'nieprzypisane cele',len(un))
for c in un[:40]: print('  -',c['id'],'|',c['lokalizacja'][:90])
import os
if os.path.exists('/home/claude/mapa/review/recenzja_B.json'):
    RB=json.load(open('/home/claude/mapa/review/recenzja_B.json'))
    for k,lst in RB.get('usun',{}).items():
        rm={x[0] for x in lst}; M[k]=[c for c in M.get(k,[]) if c not in rm]
    for k,lst in RB.get('dodaj',{}).items():
        for x in lst:
            if x[0] in C and x[0] not in M.setdefault(k,[]): M[k].append(x[0])
    for c,prop in RB.get('bez_narzadu',[]):
        if prop in M and c in C and c not in M[prop]: M[prop].append(c)
M={k:[c for c in v if drugs_of.get(c)] for k,v in M.items()}
json.dump(M,open('organy_cele.json','w'),ensure_ascii=False)
if __name__=='__main__': pass
