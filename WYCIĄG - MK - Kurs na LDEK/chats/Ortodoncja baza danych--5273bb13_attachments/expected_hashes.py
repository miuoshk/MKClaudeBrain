"""Oczekiwane md5 (text, options::text, blocks::text) w kanonicznej postaci jsonb Postgresa."""
import json, hashlib

def canon(v):
    if isinstance(v, dict):
        ks = sorted(v, key=lambda k: (len(k.encode()), k.encode()))
        return '{' + ', '.join(json.dumps(k, ensure_ascii=False) + ': ' + canon(v[k]) for k in ks) + '}'
    if isinstance(v, list):
        return '[' + ', '.join(canon(x) for x in v) + ']'
    return json.dumps(v, ensure_ascii=False)

md5 = lambda s: hashlib.md5(s.encode()).hexdigest()
BASE = {json.loads(l)['code']: json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')}
out = {}
for l in open('/home/claude/orto/work/final.jsonl'):
    r = json.loads(l); b = BASE[r['code']]
    out[r['code']] = {'topic': r['topic'], 'key': r['key'], 't': md5(b['text']), 'o': md5(canon(b['options'])),
                      'j': md5(canon(r['blocks'])), 'dis': b['disable_option_shuffle']}
json.dump(out, open('/home/claude/orto/work/expected.json', 'w'), ensure_ascii=False)
print(len(out))
