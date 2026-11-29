"""Generuje SQL łatający notes.md przez overlay() z guardami md5 (stare i nowe).
Wejście: JSON [{id, old_md, new_md, set:{kolumna: wartość}}]. Wyjście: pliki SQL <= limit bajtów."""
import difflib, hashlib, json, sys

TAG = '$zq$'


def q(s: str) -> str:
    assert TAG not in s
    return f'{TAG}{s}{TAG}'


def ops(old: str, new: str):
    a = old.splitlines(keepends=True); b = new.splitlines(keepends=True)
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    offs_a = [0]
    for l in a: offs_a.append(offs_a[-1] + len(l))
    res = []
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal': continue
        res.append((offs_a[i1], offs_a[i2] - offs_a[i1], ''.join(b[j1:j2])))
    # weryfikacja lokalna
    v = old
    for start, ln, txt in sorted(res, reverse=True):
        v = v[:start] + txt + v[start + ln:]
    assert v == new, 'lokalny overlay != new'
    return sorted(res, reverse=True)


def lit(v):
    if v is None: return 'null'
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, (int, float)): return str(v)
    if isinstance(v, (list, dict)): return q(json.dumps(v, ensure_ascii=False)) + '::jsonb'
    return q(str(v))


def block(e):
    old, new = e['old_md'], e['new_md']
    m_old = hashlib.md5(old.encode()).hexdigest(); m_new = hashlib.md5(new.encode()).hexdigest()
    lines = [f"select md into v from public.notes where id={q(e['id'])} for update;",
             f"if md5(v) is distinct from '{m_old}' then raise exception 'md5 przed: %', {q(e['id'])}; end if;"]
    for start, ln, txt in ops(old, new):
        lines.append(f"v := overlay(v placing {q(txt)} from {start + 1} for {ln});")
    lines.append(f"if md5(v) <> '{m_new}' then raise exception 'md5 po: %', {q(e['id'])}; end if;")
    sets = ', '.join(f'{k}={lit(v)}' for k, v in e.get('set', {}).items())
    lines.append(f"update public.notes set md=v, updated_at=now(){', ' + sets if sets else ''} where id={q(e['id'])};")
    return '\n'.join(lines)


def main(inp, prefix, limit=110_000):
    entries = json.load(open(inp))
    files, cur = [], []
    def flush():
        if cur:
            sql = 'do ' + '$body$ declare v text; begin\n' + '\n'.join(cur) + '\nend $body$;'
            fn = f'{prefix}-{len(files) + 1:02d}.sql'; open(fn, 'w').write(sql); files.append((fn, len(sql.encode())))
    size = 0
    for e in entries:
        if e['old_md'] == e['new_md']: continue
        b = block(e)
        if size + len(b) > limit and cur: flush(); cur.clear(); size = 0
        cur.append(b); size += len(b)
    flush()
    for fn, n in files: print(fn, n)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 else 110_000)
