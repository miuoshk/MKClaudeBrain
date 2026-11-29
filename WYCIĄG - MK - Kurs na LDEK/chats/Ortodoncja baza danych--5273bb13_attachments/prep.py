import json, re, unicodedata
rows = [json.loads(l) for l in open('/home/claude/orto/work/cem.jsonl')]

def fix(s):
    s = s.replace('́', '').replace('Schӧnherra', 'Schönherra')
    s = re.sub(r' +:', ':', s)
    return s

T = {}
def put(topic, nums, part=1):
    for n in nums:
        T[(part, n)] = topic
put('ORT-01', [3,17,21,30,31,34,36,51,57,58,63,73,74,94,99,107,128,157,181,212,213,228,233,244,83])
put('ORT-01', [5], part=2)
put('ORT-04', [14,102,103,114,48])
put('ORT-02', [4,7,70,71,79,93,104,108,123,129,135,142,165,178,191,204,207,223,239,242,66,229])
put('ORT-02', [8], part=2)
put('ORT-07', [1,18,20,43,194])
put('ORT-07', [10], part=2)
put('ORT-03', [19,45,52,55,56,61,65,67,68,72,75,76,77,78,80,82,98,100,109,110,118,119,125,126,141,149,150,161,162,166,169,172,177,179,186,188,195,206,220,221,230,245])
put('ORT-03', [3,9], part=2)
put('ORT-05', [11,37,39,40,41,53,60,62,84,85,86,91,92,96,97,112,113,120,136,138,144,146,160,189,199,200,211,219,222,224,234,243,246,247])
put('ORT-05', [2,7], part=2)
put('ORT-11', [12,35,111,190])
put('ORT-12', [22,24,44,49,50,64,87,156,183,192,193,241])
put('ORT-06', [5,6,8,16,23,25,26,28,29,32,33,38,42,46,47,54,69,81,88,90,105,115,116,122,124,131,132,137,139,140,143,145,148,151,152,153,154,158,159,163,164,167,170,173,175,182,184,196,197,202,205,214,215,217,226,231,235,240,171,95,121,134,216,147])
put('ORT-06', [1,4,6], part=2)
put('ORT-08', [9,10,13,15,27,59,89,101,106,117,127,130,133,155,168,174,176,180,185,187,198,201,203,208,209,210,218,225,227,232])
put('ORT-09', [236,237])
put('ORT-10', [238])

out = []
for r in rows:
    r['text'] = fix(r['text'])
    for o in r['options']:
        o['text'] = fix(o['text'])
    if r['code'] == 'CEM-ORT1-127':
        r['text'] = ('Technika Edgewise wyróżnia 5 faz leczenia wg Hasunda:\n\n1) faza niwelacji\n2) faza kontrakcji\n'
                     '3) faza retencji\n4) faza wyrównania\n5) faza prowadzenia\n\nWskaż prawidłową kolejność tych faz:')
        for o in r['options']:
            nums = re.findall(r'\d', o['text']); o['text'] = ', '.join(nums)
        r['kind'] = 'order'
    r['topic'] = T.get((r['part'], r['num']))
    r['image'] = r['code'] == 'CEM-ORT1-056'
    r.pop('raw', None)
    out.append(r)
missing = [r['code'] for r in out if not r['topic']]
print('bez tematu:', missing)
from collections import Counter
print(Counter(r['topic'] for r in out))
with open('/home/claude/orto/work/cem2.jsonl', 'w') as f:
    for r in out:
        f.write(json.dumps(r, ensure_ascii=False) + '\n')
