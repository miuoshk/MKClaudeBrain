"""Grupuje linie etykiet w etykiety (linie odstępu < 11.5 pt i zachodzące w poziomie = jedna etykieta)."""
import json,sys
def group(d):
    lines=[]
    for b in d["blocks"]:
        for l in b["lines"]: lines.append(l)
    for i,l in enumerate(lines): l["id"]=i
    used=set(); labels=[]
    order=sorted(lines,key=lambda l:(l["bbox"][1],l["bbox"][0]))
    for l in order:
        if l["id"] in used: continue
        grp=[l]; used.add(l["id"])
        while True:
            last=grp[-1]; nxt=None
            for m in order:
                if m["id"] in used: continue
                dy=m["bbox"][1]-last["bbox"][1]
                ov=min(m["bbox"][2],last["bbox"][2])-max(m["bbox"][0],last["bbox"][0])
                if 0<dy<11.5 and ov>0 and m["bold"]==last["bold"]: nxt=m; break
            if not nxt: break
            grp.append(nxt); used.add(nxt["id"])
        labels.append(dict(ids=[g["id"] for g in grp], lat=" ".join(g["t"] for g in grp)))
    return lines,labels
if __name__=="__main__":
    d=json.load(open(sys.argv[1])); lines,labels=group(d)
    for k,x in enumerate(labels): print(k,x["ids"],x["lat"])
