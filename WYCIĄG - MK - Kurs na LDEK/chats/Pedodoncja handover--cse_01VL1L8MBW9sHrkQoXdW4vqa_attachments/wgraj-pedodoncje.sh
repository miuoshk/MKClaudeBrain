#!/usr/bin/env bash
# ============================================================
# Wgrywanie 1060 pytań pedodoncji do Supabase.
#
#   ./wgraj-pedodoncje.sh "postgresql://postgres.xxx:HASLO@host:5432/postgres"
#
# Skrypt sam sprawdza schemat, sam wybiera wariant SQL i sam weryfikuje wynik.
# Nic nie kasuje. Przy niepustych tematach PED-% zatrzymuje się i pyta.
# ============================================================
set -euo pipefail

CONN="${1:-}"
if [[ -z "$CONN" ]]; then
  echo "Użycie: $0 \"postgresql://postgres.PROJEKT:HASLO@HOST:5432/postgres\"" >&2
  echo "Connection string: Supabase → Project Settings → Database → Connection string → URI" >&2
  exit 1
fi

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PSQL=(psql "$CONN" -v ON_ERROR_STOP=1 -qtAX)

echo "── 0. Test połączenia ─────────────────────────────────────"
"${PSQL[@]}" -c "select 'polaczono z ' || current_database() || ' jako ' || current_user;"

echo
echo "── 1. Kolumny NOT NULL bez defaultu w public.questions ────"
"${PSQL[@]}" -F' | ' -c "
  select column_name, data_type, coalesce(column_default,'(brak defaultu)')
    from information_schema.columns
   where table_schema='public' and table_name='questions' and is_nullable='NO'
   order by ordinal_position;"

HAS_BUCKET=$("${PSQL[@]}" -c "
  select count(*) from information_schema.columns
   where table_schema='public' and table_name='questions'
     and column_name='reserve_bucket' and is_nullable='NO' and column_default is null;")

# kolumny NOT NULL bez defaultu, których nasz wsad NIE wypełnia
NIEZNANE=$("${PSQL[@]}" -c "
  select coalesce(string_agg(column_name, ', '), '')
    from information_schema.columns
   where table_schema='public' and table_name='questions'
     and is_nullable='NO' and column_default is null
     and column_name not in ('id','topic_id','text','options','correct_option_id',
                             'explanation','question_type','batch_label','reserve_bucket');")

if [[ -n "$NIEZNANE" ]]; then
  echo
  echo "!! STOP: w questions są kolumny NOT NULL bez defaultu, których wsad nie wypełnia:"
  echo "   $NIEZNANE"
  echo "   Import by padł. Odezwij się — dopiszę je do wsadu."
  exit 1
fi

if [[ "$HAS_BUCKET" == "1" ]]; then
  PLIK="$DIR/PEDODONCJA-KOMPLET-z-bucket.sql"
  echo "→ reserve_bucket: JEST (NOT NULL, bez defaultu) — wariant Z bucket"
else
  PLIK="$DIR/PEDODONCJA-KOMPLET-bez-bucket.sql"
  echo "→ reserve_bucket: nie wymaga wypełnienia — wariant BEZ bucket"
fi
[[ -f "$PLIK" ]] || { echo "!! Brak pliku: $PLIK" >&2; exit 1; }
echo "   plik: $(basename "$PLIK") ($(du -h "$PLIK" | cut -f1))"

echo
echo "── 2. Stan tematów PED-% przed importem ───────────────────"
"${PSQL[@]}" -F' | ' -c "
  select t.id, t.question_count as licznik,
         (select count(*) from public.questions q where q.topic_id=t.id) as realnie
    from public.topics t where t.id like 'PED-%' order by t.display_order;"

BRAKUJE=$("${PSQL[@]}" -c "
  select 19 - count(*) from public.topics where id like 'PED-%';")
if [[ "$BRAKUJE" != "0" ]]; then
  echo
  echo "!! STOP: brakuje $BRAKUJE tematów PED-01…PED-19 w public.topics."
  echo "   Najpierw seed tematów (scripts/2026-08-21-ldew-pedodoncja-topics.sql)."
  exit 1
fi

ISTNIEJACE=$("${PSQL[@]}" -c "select count(*) from public.questions where topic_id like 'PED-%';")
if [[ "$ISTNIEJACE" != "0" ]]; then
  echo
  echo "!! UWAGA: w tematach PED-% jest już $ISTNIEJACE pytań."
  echo "   Ten wsad ma ID przypisane na sztywno (ped-01-001…), więc NADPISZE"
  echo "   pytania o tych samych ID (ON CONFLICT DO UPDATE)."
  read -r -p "   Kontynuować mimo to? [wpisz TAK]: " ODP
  [[ "$ODP" == "TAK" ]] || { echo "   Przerwane."; exit 1; }
fi

echo
echo "── 3. Import ──────────────────────────────────────────────"
echo "   1060 pytań, 19 transakcji (jedna na temat). Chwilę to potrwa."
psql "$CONN" -v ON_ERROR_STOP=1 -f "$PLIK"

echo
echo "── 4. Kontrola po imporcie ────────────────────────────────"
"${PSQL[@]}" -F' | ' -c "
  select q.topic_id,
         count(*) as pytan,
         t.question_count as licznik,
         count(*) filter (where jsonb_array_length(q.options) <> 5)                as zle_opcje,
         count(*) filter (where q.correct_option_id not in ('a','b','c','d','e'))  as zle_klucze,
         count(*) filter (where q.question_type <> 'single_choice')                as zly_typ,
         count(*) filter (where coalesce(q.explanation,'') = '')                   as bez_wyjasnienia
    from public.questions q
    join public.topics t on t.id = q.topic_id
   where q.topic_id like 'PED-%'
   group by q.topic_id, t.question_count
   order by q.topic_id;"

echo
"${PSQL[@]}" -F' | ' -c "
  select 'RAZEM' as x, count(*) as pytan,
         count(*) filter (where jsonb_array_length(options) <> 5
                             or correct_option_id not in ('a','b','c','d','e')) as bledy
    from public.questions where topic_id like 'PED-%';"

echo
echo "Oczekiwane: 1060 pytań, kolumna bledy = 0."
echo "Rozkład per temat: 32 23 18 23 11 76 109 101 96 108 49 97 117 40 5 31 80 33 11"
