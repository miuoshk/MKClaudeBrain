#!/usr/bin/env bash
# Odtwarza staging (ufo-staging, slmeaosqkyqehcicwoja) od zera: czysty schemat public,
# schemat tabel podręcznika skopiowany z produkcji (tylko odczyt), seed katalogu i haseł.
#
# Wymaga psql i dwóch adresów bazy (Dashboard → Project Settings → Database → Connection string):
#   PROD_DB_URL     produkcja, wystarczy rola tylko do odczytu
#   STAGING_DB_URL  staging
# Opcjonalnie: STAGING_SEED_ENTRIES (domyślnie 30) – ile haseł perio wgrać.
set -euo pipefail
cd "$(dirname "$0")/../.."

: "${PROD_DB_URL:?Ustaw PROD_DB_URL}"
: "${STAGING_DB_URL:?Ustaw STAGING_DB_URL}"
case "$STAGING_DB_URL" in *slmeaosqkyqehcicwoja*) ;; *) echo "STAGING_DB_URL nie wskazuje stagingu" >&2; exit 1;; esac
case "$PROD_DB_URL" in *unfcpipxraiyacyzqanh*) ;; *) echo "PROD_DB_URL nie wskazuje produkcji" >&2; exit 1;; esac

tmp="$(mktemp -d)"
echo "1/5 DDL z produkcji (SELECT)"
psql "$PROD_DB_URL" -v ON_ERROR_STOP=1 -At -f scripts/staging/dump-schema.sql > "$tmp/schema.sql"

echo "2/5 czyszczenie public na stagingu"
psql "$STAGING_DB_URL" -v ON_ERROR_STOP=1 -q -f scripts/staging/reset-public.sql

echo "3/5 schemat (funkcje zależne od brakujących tabel są pomijane przez staging-patch)"
psql "$STAGING_DB_URL" -v ON_ERROR_STOP=0 -q -f "$tmp/schema.sql" 2> "$tmp/schema.err" || true
psql "$STAGING_DB_URL" -v ON_ERROR_STOP=1 -q -f scripts/staging/staging-patch.sql
grep -c ERROR "$tmp/schema.err" | xargs -I{} echo "   błędów DDL (oczekiwane: tylko indeksy/triggery pytań): {}"

echo "4/5 seed katalogu"
psql "$STAGING_DB_URL" -v ON_ERROR_STOP=1 -q -f scripts/staging/seed-podrecznik.sql

echo "5/5 hasła perio"
node --import tsx scripts/staging/seed-entries.ts periodontologia "${STAGING_SEED_ENTRIES:-30}" --full \
  | psql "$STAGING_DB_URL" -v ON_ERROR_STOP=1 -q
echo "gotowe; log DDL: $tmp/schema.err"
