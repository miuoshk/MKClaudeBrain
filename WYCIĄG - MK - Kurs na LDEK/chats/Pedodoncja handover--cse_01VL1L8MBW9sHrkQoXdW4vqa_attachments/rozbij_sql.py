#!/usr/bin/env python3
"""
Przepisuje SQL z to_sql.py na ID DETERMINISTYCZNE i tnie na kawałki mieszczące się
w edytorze SQL Supabase.

    # najpierw to_sql.py na każdy rozdział → wyniki/sql/surowe/ortNN.sql
    python3 narzedzia/rozbij_sql.py ort 35  wyniki/sql/kawalki      # kawałki po 35 pytań
    python3 narzedzia/rozbij_sql.py ort 999 wyniki/sql/per-temat    # jeden plik na temat
    python3 narzedzia/rozbij_sql.py ort 999 wyniki/sql/z-bucket --bucket

PO CO TO ISTNIEJE — dwie wady wyjścia `to_sql.py`:

1. ID powstają jako LPAD(MAX(istniejące) + ROW_NUMBER(), 3, '0'), więc wsad NIE JEST
   idempotentny mimo obecnego w nim ON CONFLICT DO UPDATE. Drugie uruchomienie widzi
   wyższy MAX, tworzy NOWE id, ON CONFLICT nigdy się nie odpala → komplet duplikatów.
   Ten sam mechanizm uniemożliwia pocięcie tematu na kilka plików.
2. Edytor SQL Supabase odmawia przy dużych zapytaniach ("Query is too large").

Ten skrypt nadaje ID na sztywno ({prefix}-NN-001…), przez co wsad jest idempotentny
i kawałkowalny. WARUNEK: tematy muszą być puste — inaczej nadpiszesz cudze pytania.

--bucket dokłada kolumnę reserve_bucket. W schemacie ze stanu 2026-08-22 jest ona
GENEROWANA, więc wariantu z --bucket NIE używaj, dopóki diagnostyka nie pokaże,
że to zwykła kolumna NOT NULL bez defaultu.
"""
import re, os, glob, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)

PREFIX = sys.argv[1].lower()
TOPIC  = PREFIX.upper()
CHUNK  = int(sys.argv[2]) if len(sys.argv) > 2 else 35
OUT    = sys.argv[3] if len(sys.argv) > 3 else f'wyniki/sql/kawalki'
BUCKET = '--bucket' in sys.argv
SRC    = 'wyniki/sql/surowe'

ROW = re.compile(r'^    \((\d+), \$S\$(.*?)\$S\$, \$S\$(.*?)\$S\$, \'([a-e])\', \$E\$(.*?)\$E\$\),?\s*$',
                 re.S | re.M)

pliki = sorted(glob.glob(f'{SRC}/{PREFIX}??.sql'))
if not pliki:
    sys.exit(f'Brak plików {SRC}/{PREFIX}??.sql — najpierw uruchom to_sql.py na każdy rozdział.')

os.makedirs(OUT, exist_ok=True)
razem = 0
for f in pliki:
    nn = re.search(rf'{PREFIX}(\d\d)\.sql$', f).group(1)
    topic = f'{TOPIC}-{nn}'
    src = open(f, encoding='utf-8').read()
    rows = ROW.findall(src)
    assert rows, f'{f}: nie sparsowałem ani jednego pytania'
    assert [int(r[0]) for r in rows] == list(range(1, len(rows) + 1)), f'{f}: dziury w numeracji ord'
    razem += len(rows)

    parts = [rows[i:i + CHUNK] for i in range(0, len(rows), CHUNK)]
    for pi, part in enumerate(parts, 1):
        suffix = '' if len(parts) == 1 else f'-cz{pi}'
        path = f'{OUT}/{PREFIX}{nn}{suffix}.sql'
        last = (pi == len(parts))
        L = ['-- ============================================================',
             f'-- {topic}' + ('' if len(parts) == 1 else f' · część {pi} z {len(parts)}'),
             f'-- {len(part)} pytań · ID deterministyczne · idempotentne (ON CONFLICT DO UPDATE)',
             '-- ============================================================', '', 'BEGIN;', '']
        if BUCKET:
            L += ['WITH kubelek AS (', '  SELECT q.reserve_bucket AS rb', '    FROM public.questions q',
                  '   GROUP BY q.reserve_bucket', '   ORDER BY COUNT(*) DESC', '   LIMIT 1', '),']
        else:
            L += ['WITH']
        L += ['nowe (qid, stem, opts, klucz, expl) AS (', '  VALUES']
        body = []
        for ord_, stem, opts, klucz, expl in part:
            qid = f'{PREFIX}-{nn}-{int(ord_):03d}'
            body.append(f"    ('{qid}', $S${stem}$S$, $S${opts}$S$, '{klucz}', $E${expl}$E$)")
        L.append(',\n'.join(body))
        L += [')', 'INSERT INTO public.questions',
              '  (id, topic_id, text, options, correct_option_id, explanation,',
              '   question_type, batch_label' + (', reserve_bucket)' if BUCKET else ')'),
              'SELECT', '  nowe.qid,', f"  '{topic}',", '  nowe.stem,', '  nowe.opts::jsonb,',
              '  nowe.klucz,', '  nowe.expl,', "  'single_choice',",
              f"  'e_{PREFIX}_2026/1'" + (',' if BUCKET else '')]
        if BUCKET:
            L.append('  kubelek.rb')
        L += ['FROM nowe' + (' CROSS JOIN kubelek' if BUCKET else ''),
              'ON CONFLICT (id) DO UPDATE SET',
              '  topic_id          = EXCLUDED.topic_id,',
              '  text              = EXCLUDED.text,',
              '  options           = EXCLUDED.options,',
              '  correct_option_id = EXCLUDED.correct_option_id,',
              '  explanation       = EXCLUDED.explanation;']
        if last:
            L += ['', 'UPDATE public.topics t', '   SET question_count = COALESCE(sub.cnt, 0)',
                  '  FROM (', '    SELECT topic_id, COUNT(*)::int AS cnt',
                  '      FROM public.questions', f"     WHERE topic_id = '{topic}'",
                  '     GROUP BY topic_id', '  ) sub', ' WHERE t.id = sub.topic_id;']
        L += ['', 'COMMIT;', '']
        open(path, 'w', encoding='utf-8').write('\n'.join(L))

n = len(glob.glob(f'{OUT}/*.sql'))
najw = max((os.path.getsize(p) for p in glob.glob(f'{OUT}/*.sql')), default=0)
print(f'{OUT}: {n} plików · {razem} pytań · największy {najw/1024:.0f} KB')
print('Weryfikacja składni: pip install pglast --break-system-packages, potem')
print(f'  python3 -c "from pglast import parse_sql;import glob;[parse_sql(open(f).read()) for f in glob.glob(\'{OUT}/*.sql\')];print(\'skladnia OK\')"')
