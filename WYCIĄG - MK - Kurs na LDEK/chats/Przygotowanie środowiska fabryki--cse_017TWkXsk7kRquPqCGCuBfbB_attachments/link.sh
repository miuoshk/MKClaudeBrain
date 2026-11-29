#!/usr/bin/env bash
# Odtwarza dowiązania do skryptów skilli ldek-fabryka i ldek-eksport.
# Uruchom raz na start sesji:  bash bin/link.sh
set -euo pipefail
cd "$(dirname "$0")/.."

found=0
for root in \
  "${LDEK_SKILLS:-}" \
  "$HOME/.claude/skills/synced" \
  "/root/.claude/skills/synced" \
  "$HOME/.claude/skills"
do
  [ -n "$root" ] || continue
  [ -d "$root/ldek-fabryka/scripts" ] || continue
  for s in "$root"/ldek-fabryka/scripts/*.py "$root"/ldek-eksport/scripts/*.py; do
    [ -f "$s" ] || continue
    ln -sf "$s" "bin/$(basename "$s")"
    found=$((found+1))
  done
  break
done

if [ "$found" -eq 0 ]; then
  echo "Nie znalazłem skryptów skilli. Ustaw LDEK_SKILLS na katalog nadrzędny" >&2
  echo "zawierający ldek-fabryka/scripts i ldek-eksport/scripts." >&2
  exit 1
fi

echo "bin/: $found dowiązań gotowych"
