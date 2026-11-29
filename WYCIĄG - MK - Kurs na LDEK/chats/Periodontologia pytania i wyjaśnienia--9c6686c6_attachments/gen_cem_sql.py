#!/usr/bin/env python3
"""Wsad CEM (perio + śluzówki) do Supabase, w kawałkach.

  python3 narzedzia/gen_cem_sql.py --start '{"PER-01":30,...}' [--chunk 12]

Wejście: out/<paczka>.full.jsonl + out/<paczka>.apply.jsonl dla wszystkich paczek (bez r2),
         praca/<paczka>.txt (dla disable_option_shuffle z PROJEKT).
Każdy kawałek = jeden blok DO:
  1) INSERT pytań (source='cem', ID samonumerowane w temacie od start+1, idempotentnie po source_code),
  2) apply_explanation_blocks(...,'writer',false) — walidacja i zapis bloków v3 + refs,
  3) blocks_status='reviewed'.
Mapowanie nr CEM → id zapisuje do push/cem-mapa.tsv.
"""
import json, glob, os, re, sys, argparse
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument('--start', required=True); ap.add_argument('--chunk', type=int, default=12)
a = ap.parse_args(); start = json.loads(a.start)
packs = sorted(os.path.basename(f)[:-11] for f in glob.glob(f'{root}/out/*.full.jsonl') if not os.path.basename(f).startswith(('r2', 'test', 'zz')))
full, apply, shuffle_off = {}, {}, set()
for p in packs:
    for l in open(f'{root}/out/{p}.full.jsonl'): r = json.loads(l); full[r['id']] = r
    for l in open(f'{root}/out/{p}.apply.jsonl'): r = json.loads(l); apply[r['id']] = r
    for blk in open(f'{root}/praca/{p}.txt').read().split('\n---\n'):
        m = re.search(r'^ID:\s*(\S+)', blk, re.M)
        if m and 'disable_option_shuffle' in blk: shuffle_off.add(m.group(1))
# opcje z odwołaniem do liter też wyłączają tasowanie
for i, r in full.items():
    if any(re.search(r'\b[A-E] i [A-E]\b|odpowiedzi [A-E]', o['text']) for o in r['options']): shuffle_off.add(i)
ids = sorted(full, key=lambda i: (full[i]['topic'], i))
cnt = dict(start); rows = []
for i in ids:
    r = full[i]; t = r['topic']; cnt[t] += 1
    czesc, nr = re.match(r'cem-(c[12])-(\d+)', i).groups()
    new_id = f"{t.lower()}-{cnt[t]:03d}"
    rows.append({'cem': i, 'id': new_id, 'topic': t, 'text': r['text'], 'options': r['options'], 'key': r['correct_option_id'],
                 'code': f"CEM-PER{czesc[1]}-{int(nr):03d}", 'shuffle_off': i in shuffle_off,
                 'blocks': apply[i]['blocks'], 'refs': apply[i].get('refs', [])})
for s in (json.dumps(rows, ensure_ascii=False),):
    if '$Q$' in s or '$B$' in s: sys.exit('znacznik dolarowy w treści')
os.makedirs(f'{root}/push', exist_ok=True)
with open(f'{root}/push/cem-mapa.tsv', 'w') as g:
    for r in rows: g.write(f"{r['cem']}\t{r['code']}\t{r['id']}\t{r['topic']}\t{r['key']}\n")
def chunk_sql(rs):
    q = [{'id': r['id'], 'topic_id': r['topic'], 'text': r['text'], 'options': r['options'], 'correct_option_id': r['key'],
          'source_code': r['code'], 'disable_option_shuffle': r['shuffle_off']} for r in rs]
    b = [{'id': r['id'], 'blocks': r['blocks'], 'refs': r['refs']} for r in rs]
    qj = json.dumps(q, ensure_ascii=False); bj = json.dumps(b, ensure_ascii=False)
    return f"""DO $do$
DECLARE res jsonb; r jsonb; n int := 0; ins int;
BEGIN
  INSERT INTO public.questions (id, topic_id, text, options, correct_option_id, source, source_exam, source_code, batch_label,
    question_type, explanation_status, is_active, disable_option_shuffle, content_hash, reserve_bucket)
  SELECT x->>'id', x->>'topic_id', x->>'text', x->'options', x->>'correct_option_id', 'cem',
    'Baza pytań LDEK (CEM) — periodontologia', x->>'source_code', 'cem_per_ldek_2026/1',
    'single_choice', 'reviewed', true, (x->>'disable_option_shuffle')::boolean,
    md5(lower(regexp_replace(x->>'text','[^[:alnum:]]+','','g'))), (abs(hashtext(x->>'id')::bigint) % 100)::smallint
  FROM jsonb_array_elements($Q${qj}$Q$::jsonb) x
  WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = x->>'source_code')
    AND NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.id = x->>'id');
  GET DIAGNOSTICS ins = ROW_COUNT;
  IF ins <> {len(rs)} THEN RAISE EXCEPTION 'insert: wstawiono % z {len(rs)} (konflikt ID lub source_code)', ins; END IF;
  res := public.apply_explanation_blocks($B${bj}$B$::jsonb, 'writer', false);
  FOR r IN SELECT value FROM jsonb_array_elements(res->'results') LOOP
    IF r->>'status' <> 'applied' THEN RAISE EXCEPTION 'blocks: % %', r->>'id', r->>'reason'; END IF;
    n := n + 1;
  END LOOP;
  IF n <> {len(rs)} THEN RAISE EXCEPTION 'blocks: applied % of {len(rs)}', n; END IF;
  UPDATE public.questions SET blocks_status = 'reviewed', blocks_source = 'writer'
   WHERE source_code IN (SELECT x->>'source_code' FROM jsonb_array_elements($Q${qj}$Q$::jsonb) x);
END
$do$;
"""
for f in glob.glob(f'{root}/push/cem-*.sql'): os.remove(f)
for k, s in enumerate(range(0, len(rows), a.chunk), 1):
    open(f'{root}/push/cem-{k:02d}.sql', 'w').write(chunk_sql(rows[s:s + a.chunk]))
print(len(rows), 'pytań,', -(-len(rows) // a.chunk), 'kawałków; wyłączone tasowanie:', sorted(r['cem'] for r in rows if r['shuffle_off']))
from collections import Counter; print(Counter(r['topic'] for r in rows))
