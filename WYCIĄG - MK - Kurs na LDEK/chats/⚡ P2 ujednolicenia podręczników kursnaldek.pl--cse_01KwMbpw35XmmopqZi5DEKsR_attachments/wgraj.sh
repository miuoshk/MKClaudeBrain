#!/usr/bin/env bash
# Farmakologia → baza produkcyjna.
#   export DATABASE_URL='postgresql://postgres.<ref>:<HASŁO>@aws-0-<region>.pooler.supabase.com:5432/postgres'
#   ./wgraj.sh        # wszystkie pliki 01…16
#   ./wgraj.sh 07     # od pliku 07 (po błędzie: wznów od pliku, który padł)
# Connection string: Supabase → Project Settings → Database → Connection string → „Session pooler”.
# Każdy plik to jedna transakcja: błąd = nic z tego pliku nie wchodzi, skrypt staje.
set -euo pipefail
cd "$(dirname "$0")"
: "${DATABASE_URL:?ustaw DATABASE_URL (connection string z Supabase)}"
command -v psql >/dev/null || { echo "brak psql: macOS → brew install libpq && brew link --force libpq; Ubuntu → sudo apt install postgresql-client"; exit 1; }
start="${1:-01}"
for f in [0-9][0-9].sql; do
  [[ "${f%.sql}" < "$start" ]] && continue
  echo "→ $f ($(du -h "$f" | cut -f1))"
  psql "$DATABASE_URL" -X -q -v ON_ERROR_STOP=1 -f "$f" > /dev/null
  echo "  ok"
done
echo "Sprawdzenie (oczekiwane: 19 | 0 | 1196 | 2835):"
psql "$DATABASE_URL" -X -A -t -c "
select 'rozdziały opublikowane: ' || count(*) from notes where subject_id='farmakologia' and kind='chapter' and status='published'
union all select 'notatki v1 opublikowane: ' || count(*) from notes where subject_id='farmakologia' and kind='note' and is_published
union all select 'hasła farmy: ' || count(*) from concepts where subject_id='farmakologia' and source='entry' and is_active
union all select 'fiszki farmy aktywne: ' || count(*) from flashcards where subject_id='farmakologia' and is_active;"
