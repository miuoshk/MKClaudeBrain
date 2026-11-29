#!/usr/bin/env python3
"""Odtwarza po stronie Pythona hash wiersza liczony w Postgresie:
  md5(text || '|' || options::text || '|' || correct_option_id || '|' || explanation_blocks::text
      || '|' || topic_id || '|' || disable_option_shuffle::text)
oraz hash zbiorczy md5(string_agg(rowhash, ',' ORDER BY source_code)).
jsonb::text: klucze sortowane (najpierw długość, potem bajty), separatory ", " i ": ".
"""
import json, hashlib, sys


def pg_str(s):
    out = ['"']
    for ch in s:
        o = ord(ch)
        if ch == '"': out.append('\\"')
        elif ch == '\\': out.append('\\\\')
        elif ch == '\n': out.append('\\n')
        elif ch == '\r': out.append('\\r')
        elif ch == '\t': out.append('\\t')
        elif ch == '\b': out.append('\\b')
        elif ch == '\f': out.append('\\f')
        elif o < 0x20: out.append('\\u%04x' % o)
        else: out.append(ch)
    out.append('"')
    return ''.join(out)


def pg_json(v):
    if isinstance(v, dict):
        keys = sorted(v, key=lambda k: (len(k.encode()), k.encode()))
        return '{' + ', '.join(pg_str(k) + ': ' + pg_json(v[k]) for k in keys) + '}'
    if isinstance(v, list):
        return '[' + ', '.join(pg_json(x) for x in v) + ']'
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if v is None:
        return 'null'
    if isinstance(v, str):
        return pg_str(v)
    return json.dumps(v)


def rowhash(r):
    s = '|'.join([r['text'], pg_json(r['options']), r['correct_option_id'], pg_json(r['blocks']), r['topic'],
                  'true' if r['disable_option_shuffle'] else 'false'])
    return hashlib.md5(s.encode()).hexdigest()


if __name__ == '__main__':
    rows = [json.loads(l) for l in open(sys.argv[1] if len(sys.argv) > 1 else 'wsad/final.jsonl', encoding='utf-8')]
    hs = {r['source_code']: rowhash(r) for r in rows}
    json.dump(hs, open('wsad/rowhash.json', 'w'))
    agg = hashlib.md5(','.join(hs[k] for k in sorted(hs)).encode()).hexdigest()
    print('wierszy', len(hs), 'hash zbiorczy', agg)
