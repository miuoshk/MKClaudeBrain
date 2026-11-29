import re, subprocess, json, sys, os
SRC = "/mnt/user-data/uploads/Ldeki i LDEPy/LDEPy poprzednie egzaminy"
HDR = re.compile(r'^\s*(L-DEP|L‐DEP)\b.*$|^\s*(WERSJA\s+I+)?\s*(luty|wrzesień|jesień|wiosna|styczeń|marzec)?\s*\d{4}\s*$|^\s*-\s*\d+\s*-\s*$')
def layout_text(pdf):
    return subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
def segments(line):
    out=[]; 
    for m in re.finditer(r'\S(?:.*?\S)?(?=\s{3,}|$)', line):
        out.append((m.start(), m.group(0)))
    return out
MARK_OPT = re.compile(r'^([A-E])\.\s+(.*)$|^([A-E])\.$')
MARK_LIST = re.compile(r'^(\d{1,2})\)\s*(.*)$')
MARK_LLIST = re.compile(r'^([a-j])\)\s*(.*)$')
LOW='a-ząćęłńóśźż'
def joinw(a, b):
    a=a.strip(); b=b.strip()
    if not a: return b
    if re.search(r'['+LOW+r']-$', a) and re.match(r'['+LOW+r']', b) and not re.search(r'\d-$', a):
        return a[:-1] + b
    return a + ' ' + b
def split_inline(seg_text):
    # "A. stożkowaty. B. wgłobiony." -> kolejne opcje.
    # Nowa opcja: litera dalsza niż bieżąca, poprzedzona kropką/średnikiem/szerokim odstępem
    # (bez spacji: tylko po kropce za małą literą, np. "nadliczbowe.D. hipodoncję").
    # Skrót po przecinku ("P. gingivalis, C. rectus") NIE jest nową opcją.
    parts=[]; start=0; cur=seg_text[0]
    for m in re.finditer(r'(\s*)(?=([A-E])\.\s)', seg_text):
        pos=m.start(); L=m.group(2)
        if pos == 0 or L <= cur: continue
        sp=m.group(1); before=seg_text[:pos]
        if sp == '':
            if not re.search(r'[a-ząćęłńóśźż]\.$', before): continue
        elif not (before.rstrip().endswith(('.', ';', ':')) or len(sp) >= 2):
            continue
        parts.append(seg_text[start:pos].strip()); start=m.end(1); cur=L
    parts.append(seg_text[start:].strip())
    return parts
def parse(pdf):
    txt = layout_text(pdf)
    lines = [l.rstrip() for l in txt.split('\n')]
    # od pierwszego "Nr 1."
    blocks={}; cur=None
    for l in lines:
        if HDR.match(l) and not re.search(r'Nr\s+\d+\.', l): continue
        if re.search(r'Weź teraz drugą kartę|na niej będziesz zaznaczał|od Nr 101 do Nr 200', l): continue
        if re.match(r'^\s*(INSTRUKCJA|Życzymy|Powodzenia)', l): pass
        m = re.match(r'^\s*Nr\s+(\d{1,3})\.\s*(.*)$', l)
        if m:
            cur=int(m.group(1)); blocks.setdefault(cur, []); 
            blocks[cur].append(' '*(len(l)-len(l.lstrip()))+ m.group(2)); continue
        if cur is not None: blocks[cur].append(l)
    res={}
    for n, bl in blocks.items():
        stem=[]; opts={}; items={}; litems={}; tail=[]
        cols=[]  # lista (x, kind, key)
        phase='stem'
        for l in bl:
            if not l.strip(): continue
            segs = segments(l)
            for x, s in segs:
                if re.match(r'^[A-E]\.\s', s): sub = split_inline(s)
                elif re.match(r'^(\d{1,2}|[a-j])\)\s', s): sub = re.split(r'(?<=[;.])\s*(?=(?:\d{1,2}|[a-j])\)\s)|\s+(?=[a-j]\)\s)', s) if re.match(r'^\d', s) else re.split(r'(?<=[;.])\s*(?=(?:\d{1,2}|[a-j])\)\s)', s)
                else: sub = [s]
                for j, t in enumerate(sub):
                    xx = x if j==0 else l.find(t, x)
                    if xx < 0: xx = x + 1 + j
                    mo = MARK_OPT.match(t); ml = MARK_LIST.match(t)
                    if mo:
                        k = mo.group(1) or mo.group(3); opts[k]=(mo.group(2) or '').strip()
                        cols=[c for c in cols if c[1]!='opt' or abs(c[0]-xx)>2] + [(xx,'opt',k)]; phase='opt'
                    elif ml and phase!='opt' and len(t)>0:
                        k=int(ml.group(1)); items[k]=ml.group(2).strip()
                        cols=[c for c in cols if c[1] not in ('list','llist') or abs(c[0]-xx)>2] + [(xx,'list',k)]; phase='list'
                    elif MARK_LLIST.match(t) and phase!='opt':
                        m2=MARK_LLIST.match(t); k=m2.group(1); litems[k]=m2.group(2).strip()
                        cols=[c for c in cols if c[1] not in ('list','llist') or abs(c[0]-xx)>2] + [(xx,'llist',k)]; phase='list'
                    else:
                        if phase=='stem' or not cols:
                            stem.append(t.strip())
                        else:
                            # kontynuacja: najbliższa kolumna na lewo (albo pierwsza)
                            kinds=('opt',) if phase=='opt' else ('list','llist')
                            cand=[c for c in cols if c[1] in kinds and c[0]<=xx+2]
                            if phase=='list' and re.match(r'^(Prawidłowa odpowiedź|Wskaż|Które)', t):
                                tail.append(t.strip()); continue
                            if not cand: cand=[c for c in cols if c[1] in kinds]
                            if phase=='list' and xx < min(c[0] for c in cand)-2 and not tail and False: pass
                            mx=max(c[0] for c in cand)
                            band=[c for c in cand if c[0] >= mx-8]
                            c=band[-1]
                            if c[1]=='opt': opts[c[2]]=joinw(opts[c[2]], t)
                            elif c[1]=='llist': litems[c[2]]=joinw(litems[c[2]], t)
                            else: items[c[2]]=joinw(items[c[2]], t)
        st='';
        for piece in stem: st=joinw(st, piece)
        res[n]={'stem':st,'items':items,'litems':litems,'opts':opts,'tail':' '.join(tail)}
    return res
def fmt(q):
    t = re.sub(r'\s+',' ', q['stem']).strip()
    t = re.sub(r'(\w)- (\w)', r'\1-\2', t)
    if q['items']:
        its=[f"{k}) {re.sub(r'[;,.]\s*$','',re.sub(r'\s+',' ',v)).strip()}" for k,v in sorted(q['items'].items())]
        t = t + '\n\n' + '\n'.join(its)
        if q.get('litems'):
            t += '\n\n' + '\n'.join(f"{k}) {re.sub(r'[;,.]\s*$','',re.sub(r'\s+',' ',v)).strip()}" for k,v in sorted(q['litems'].items()))
        tail = re.sub(r'\s*Prawidłowa odpowiedź to\s*:?\s*$','',q['tail'],flags=re.I).strip()
        if tail: t += '\n\n' + tail
    opts=[{'id':k.lower(),'text':re.sub(r'\s*\.\s*$','',re.sub(r'\s*Weź teraz drugą kartę.*$','',re.sub(r'\s+',' ',v))).strip()} for k,v in sorted(q['opts'].items())]
    return t, opts
def keys(pdf):
    txt=subprocess.run(['pdftotext','-layout',pdf,'-'],capture_output=True,text=True).stdout
    k={}
    for l in txt.split('\n'):
        toks=l.split()
        # pary (nr, odp) albo trójki (nr, odp, nrII)
        i=0
        while i < len(toks)-1:
            if toks[i].isdigit() and re.fullmatch(r'[A-EX]', toks[i+1]):
                k[int(toks[i])]=toks[i+1]; i+=3 if (i+2<len(toks) and toks[i+2].isdigit() and 'II' in txt[:400]) else 2
            else: i+=1
    return k
if __name__=='__main__':
    allres={}
    for code in ['08D2','09D1','09D2','10D1','10D2','11D1','11D2','12D1','12D2']:
        q=parse(os.path.join(SRC,code+'.pdf')); k=keys(os.path.join(SRC,code+'_klucz.pdf'))
        bad=[n for n in range(1,201) if n not in q or len(q[n]['opts'])!=5]
        lists=[n for n in q if q[n]['items'] and sorted(q[n]['items'])!=list(range(1,max(q[n]['items'])+1))]
        print(code, 'pytan', len(q), 'klucz', len(k), 'zle_opcje', bad[:15], len(bad), 'dziury_w_listach', lists[:10], len(lists), 'X', [n for n,v in k.items() if v=='X'])
        allres[code]={'q':{n:dict(zip(('text','options'),fmt(v))) for n,v in q.items()},'k':k}
    json.dump(allres, open('ldep_raw.json','w'), ensure_ascii=False)
