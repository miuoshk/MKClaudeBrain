"""Sprawdza wyjście pisarza.
  python3 check_writer.py work/w1_out.jsonl
Łączy z work/cem2.jsonl (trzon, opcje), waliduje kontrakt UFO v3 + audyt redakcyjny,
sprawdza dowody i spójność stwierdzeń z trzonem. Zapisuje work/<plik>.full.jsonl.
"""
import json, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from ufo3_contract import validate_blocks
from ufo3_audit import editorial

BASE = {json.loads(l)['code']: json.loads(l) for l in open('/home/claude/orto/work/cem2.jsonl')}
TOPICS = {f'ORT-{i:02d}' for i in range(1, 13)}

def main(path):
    rows = [json.loads(l) for l in open(path) if l.strip()]
    full_path = path.replace('.jsonl', '.full.jsonl')
    n_fail = n_warn = 0
    seen = set()
    with open(full_path, 'w') as fh:
        for w in rows:
            code = w.get('code')
            probs, warns = [], []
            if code not in BASE:
                print('FAIL', code, 'nieznany kod'); n_fail += 1; continue
            if code in seen:
                probs.append('duplikat kodu w pliku')
            seen.add(code)
            b = BASE[code]
            key = w.get('key')
            if w.get('topic') not in TOPICS:
                probs.append(f"temat {w.get('topic')!r}")
            blocks = w.get('blocks')
            probs += validate_blocks(blocks, b['options'], key, b['text'])
            ef, ew = editorial({'id': code, 'text': b['text'], 'options': b['options'], 'blocks': blocks or {}})
            probs += ef; warns += ew
            ev = w.get('evidence') or []
            good = [e for e in ev if isinstance(e, dict) and len((e.get('quote') or '').split()) >= 8 and e.get('file')]
            if not good:
                probs.append('brak dowodu (≥1 cytat ≥ 8 słów z plikiem)')
            if isinstance(blocks, dict) and blocks.get('questionType') == 'statement_set':
                stem_st = {int(m.group(1)): m.group(2) for m in (re.match(r'^(\d+)\) (.*)$', l) for l in b['text'].split('\n')) if m}
                for st in blocks.get('statements') or []:
                    t = stem_st.get(st.get('number'))
                    if t is not None and st.get('text') != t and len(t) <= 200:
                        probs.append(f"stwierdzenie {st.get('number')}: text ≠ trzon (skopiuj dosłownie)")
            if probs: n_fail += 1
            if warns: n_warn += 1
            if probs or warns:
                print(f'## {code}')
                for p in probs: print('  FAIL', p)
                for x in warns: print('  WARN', x)
            fh.write(json.dumps({'id': code, 'topic': w.get('topic'), 'text': b['text'], 'options': b['options'],
                                 'correct_option_id': key, 'blocks': blocks}, ensure_ascii=False) + '\n')
    print(f'\n{len(rows)} pozycji · {n_fail} z FAIL · {n_warn} z WARN → {full_path}')
    return 1 if n_fail else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))
