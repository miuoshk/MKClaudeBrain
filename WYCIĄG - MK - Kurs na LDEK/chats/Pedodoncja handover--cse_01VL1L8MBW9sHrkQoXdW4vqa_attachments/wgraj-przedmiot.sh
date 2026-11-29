#!/usr/bin/env bash
# ============================================================
# Import batcha pytań do Supabase — wersja generyczna.
#
#   ./wgraj-przedmiot.sh "postgresql://user:HASLO@host:5432/postgres" ORT KOMPLET.sql
#
#   $1  connection string (Supabase → Project Settings → Database → URI)
#       BIERZ ADRES Z POOLERA (aws-N-region.pooler.supabase.com), nie db.xxx.supabase.co
#       — ten drugi bywa dostępny tylko po IPv6 i z domowego łącza nie odpowiada.
#   $2  prefiks tematów, np. ORT
#   $3  plik SQL do wgrania
#
# Skrypt sprawdza schemat i stan bazy PRZED importem, robi import, liczy kontrolę PO.
# Nic nie kasuje. Przy niepustych tematach zatrzymuje się i pyta.
# ============================================================
set -euo pipefail

CONN="${1:-}"; TOPIC="${2:-}"; PLIK="${3:-}"
if [[ -z "$CONN" || -z "$TOPIC" || -z "$PLIK" ]]; then
  echo "Użycie: $0 \"postgresql://...\" ORT PLIK.sql" >&2
  exit 1
fi
[[ -f "$PLIK" ]] || { echo "!! Brak pliku: $PLIK" >&2; exit 1; }

PSQL=(psql "$CONN" -v ON_ERROR_STOP=1 -qtAX)

echo "── 0. Test połączenia ─────────────────────────────────────"
"${PSQL[@]}" -c "select 'polaczono z ' || current_database() || ' jako ' || current_user;"

echo
echo "── 1. Schemat public.questions ────────────────────────────"
echo "Kolumny NOT NULL:"
"${PSQL[@]}" -F' | ' -c "
  select column_name, data_type, coalesce(column_default,'(brak defaultu)')
    from information_schema.columns
   where table_schema='public' and table_name='questions' and is_nullable='NO'
   order by ordinal_position;"
echo
echo "Kolumny GENEROWANE / tożsamościowe (do tych NIE WOLNO wstawiać wartości):"
"${PSQL[@]}" -F' | ' -c "
  select column_name, case when is_generated='ALWAYS' then 'GENERATED ALWAYS' else 'IDENTITY' end
    from information_schema.columns
   where table_schema='public' and table_name='questions'
     and (is_generated='ALWAYS' or is_identity='YES')
   order by ordinal_position;"

# Kolumna wymaga wypełnienia TYLKO gdy: NOT NULL + brak defaultu + niegenerowana + nietożsamościowa.
# Kolumna generowana wygląda w information_schema jak zwykła NOT NULL bez defaultu —
# to była realna pułapka przy imporcie pedodoncji (reserve_bucket, content_hash).
NIEZNANE=$("${PSQL[@]}" -c "
  select coalesce(string_agg(column_name, ', '), '')
    from information_schema.columns
   where table_schema='public' and table_name='questions'
     and is_nullable='NO' and column_default is null
     and is_generated <> 'ALWAYS' and is_identity <> 'YES'
     and column_name not in ('id','topic_id','text','options','correct_option_id',
                             'explanation','question_type','batch_label');")
if [[ -n "$NIEZNANE" ]]; then
  echo
  echo "!! STOP: kolumny NOT NULL bez defaultu, których wsad NIE wypełnia:"
  echo "   $NIEZNANE"
  echo "   Import by padł. Trzeba je dopisać do INSERT-a."
  exit 1
fi
echo
echo "→ Wsad wypełnia komplet wymaganych kolumn."

echo
echo "── 2. Stan tematów ${TOPIC}-% przed importem ──────────────"
"${PSQL[@]}" -F' | ' -c "
  select t.id, t.name, t.question_count as licznik,
         (select count(*) from public.questions q where q.topic_id=t.id) as realnie
    from public.topics t where t.id like '${TOPIC}-%' order by t.display_order;"

ILE_TEMATOW=$("${PSQL[@]}" -c "select count(*) from public.topics where id like '${TOPIC}-%';")
if [[ "$ILE_TEMATOW" == "0" ]]; then
  echo
  echo "!! STOP: nie ma ani jednego tematu ${TOPIC}-% w public.topics."
  echo "   Najpierw wgraj seed tematów (SEED-TEMATOW.sql)."
  exit 1
fi
echo "→ Tematów w bazie: $ILE_TEMATOW"

ISTNIEJACE=$("${PSQL[@]}" -c "select count(*) from public.questions where topic_id like '${TOPIC}-%';")
if [[ "$ISTNIEJACE" != "0" ]]; then
  echo
  echo "!! UWAGA: w tematach ${TOPIC}-% jest już $ISTNIEJACE pytań."
  echo "   Wsad ma ID przypisane na sztywno, więc NADPISZE pytania o tych samych ID."
  read -r -p "   Kontynuować? [wpisz TAK]: " ODP
  [[ "$ODP" == "TAK" ]] || { echo "   Przerwane."; exit 1; }
fi

echo
echo "── 3. Import: $(basename "$PLIK") ($(du -h "$PLIK" | cut -f1)) ──"
psql "$CONN" -v ON_ERROR_STOP=1 -f "$PLIK"

echo
echo "── 4. Kontrola po imporcie ────────────────────────────────"
"${PSQL[@]}" -F' | ' -c "
  select q.topic_id,
         count(*) as pytan,
         t.question_count as licznik,
         count(*) filter (where jsonb_array_length(q.options) <> 5)               as zle_opcje,
         count(*) filter (where q.correct_option_id not in ('a','b','c','d','e')) as zle_klucze,
         count(*) filter (where q.question_type <> 'single_choice')               as zly_typ,
         count(*) filter (where coalesce(q.explanation,'') = '')                  as bez_wyjasnienia
    from public.questions q
    join public.topics t on t.id = q.topic_id
   where q.topic_id like '${TOPIC}-%'
   group by q.topic_id, t.question_count
   order by q.topic_id;"

echo
"${PSQL[@]}" -F' | ' -c "
  select 'RAZEM', count(*) as pytan,
         count(*) filter (where jsonb_array_length(options) <> 5
                             or correct_option_id not in ('a','b','c','d','e')) as bledy
    from public.questions where topic_id like '${TOPIC}-%';"

echo
echo "Wszystkie kolumny kontrolne powinny być zerami, a licznik = pytan."
echo
echo "Sprawdź jeszcze explanation_status — w schemacie z 2026-08 ma default 'reviewed',"
echo "czyli świeży batch wchodzi oznaczony jako zrecenzowany, choć walidacji jeszcze nie było:"
"${PSQL[@]}" -F' | ' -c "
  select explanation_status, count(*)
    from public.questions where topic_id like '${TOPIC}-%'
   group by explanation_status;"
