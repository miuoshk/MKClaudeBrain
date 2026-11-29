#!/bin/bash
# Podpina MKClaudeBrain do wspólnego ~/.claude na Macu.
# Działa dla WSZYSTKICH kont Claude Desktop / Claude Code na tym koncie macOS
# (instancja "Claude" i "Claude — konto 2" czytają ten sam ~/.claude).
#
# Co robi:
#   1. klonuje repo do ~/MKClaudeBrain (albo robi git pull, jeśli już jest)
#   2. kopia zapasowa zmienianych plików -> ~/.claude/backups/mozg-<data>/
#   3. ~/.claude/CLAUDE.md importuje ~/MKClaudeBrain/CLAUDE.md (@import)
#   4. ~/.claude/skills/{ldek-fabryka,ldek-eksport,hasla-fabryka} -> symlinki do repo
#   5. hook SessionStart w ~/.claude/settings.json: ciche git pull na starcie sesji Code
#   6. szuka na dysku skryptów pipeline'u, których brakuje w repo (tylko raport)
#
# Uruchom:  bash ~/MKClaudeBrain/onboarding/podepnij-mozg.sh
#      albo bash ~/Applications/Claude-konto2-kit/podepnij-mozg.sh
# Bezpieczne do ponownego uruchomienia (idempotentne).
set -u
export LC_ALL=en_US.UTF-8

BRAIN="$HOME/MKClaudeBrain"
REPO="miuoshk/MKClaudeBrain"
C="$HOME/.claude"
STAMP="$(date +%Y%m%d-%H%M%S)"
BK="$C/backups/mozg-$STAMP"
SKILLS="ldek-fabryka ldek-eksport hasla-fabryka"
REPORT_DIR="$HOME/Applications/Claude-konto2-kit"
mkdir -p "$REPORT_DIR"
exec > >(tee "$REPORT_DIR/mozg-report.txt") 2>&1
ok(){ printf '  [OK]   %s\n' "$*"; }
bad(){ printf '  [FAIL] %s\n' "$*"; }
info(){ printf '  [i]    %s\n' "$*"; }
say(){ printf '\n=== %s ===\n' "$*"; }
echo "podepnij-mozg  $STAMP"

# ------------------------------------------------------------ 1. repo
say "1. Repo ~/MKClaudeBrain"
if ! xcode-select -p >/dev/null 2>&1; then
  bad "Brak narzędzi deweloperskich (git). Uruchom: xcode-select --install, potem ten skrypt ponownie."; exit 1
fi
if [ -d "$BRAIN/.git" ]; then
  GIT_TERMINAL_PROMPT=0 git -C "$BRAIN" pull --ff-only -q && ok "git pull ($(git -C "$BRAIN" log -1 --format='%h %s'))" || bad "git pull nie przeszedł (lokalne zmiany albo brak logowania do GitHuba)"
else
  if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
    gh repo clone "$REPO" "$BRAIN" -- -q && ok "sklonowano przez gh"
  else
    git clone -q "https://github.com/$REPO.git" "$BRAIN" && ok "sklonowano przez git (https)"
  fi
  [ -d "$BRAIN/.git" ] || { bad "Klon się nie udał. Zaloguj git do GitHuba (np. brew install gh && gh auth login) i uruchom ponownie."; exit 2; }
fi
info "gałąź: $(git -C "$BRAIN" rev-parse --abbrev-ref HEAD), commit: $(git -C "$BRAIN" log -1 --format='%h %ad' --date=short)"

# ------------------------------------------------------------ 2. kopie
say "2. Kopia zapasowa -> $BK"
mkdir -p "$BK" "$C/skills"
for f in CLAUDE.md settings.json; do [ -e "$C/$f" ] && cp -p "$C/$f" "$BK/" && ok "~/.claude/$f"; done
[ -d "$C/skills" ] && ls -la "$C/skills" > "$BK/skills-listing.txt" && ok "lista ~/.claude/skills"

# ------------------------------------------------------------ 3. CLAUDE.md
say "3. ~/.claude/CLAUDE.md -> import mózgu"
MARK="@~/MKClaudeBrain/CLAUDE.md"
if [ -f "$C/CLAUDE.md" ] && grep -qF "$MARK" "$C/CLAUDE.md"; then
  info "import już jest"
else
  [ -f "$C/CLAUDE.md" ] && printf '\n' >> "$C/CLAUDE.md"
  cat >> "$C/CLAUDE.md" <<'EOB'
# Wspólne instrukcje dla wszystkich kont Claude na tym Macu

Źródło prawdy: repo `miuoshk/MKClaudeBrain`, sklonowane w `~/MKClaudeBrain`.
Nie edytuj zasad tutaj. Zmiany rób w repo i commituj.

@~/MKClaudeBrain/CLAUDE.md

- Wszystkie ścieżki w mózgu (np. `20-kurs-na-ldek/CLAUDE.md`, `90-decyzje/DECISIONS.md`) są względne do `~/MKClaudeBrain`.
- Przed pracą w danej domenie przeczytaj jej `~/MKClaudeBrain/<folder>/CLAUDE.md`.
- "Zaktualizuj mózg" = edytuj pliki w `~/MKClaudeBrain`, potem zaproponuj commit i push.
EOB
  ok "dopisano import"
fi

# ------------------------------------------------------------ 4. skille
say "4. Skille -> symlinki do repo"
for s in $SKILLS; do
  SRC="$BRAIN/skills/$s"; DST="$C/skills/$s"
  [ -f "$SRC/SKILL.md" ] || { bad "$s: brak $SRC/SKILL.md"; continue; }
  if [ -L "$DST" ]; then rm "$DST"
  elif [ -e "$DST" ]; then mv "$DST" "$BK/skill-$s" && info "$s: stara kopia przeniesiona do backupu"; fi
  ln -s "$SRC" "$DST" && ok "$s -> $SRC"
done

# ------------------------------------------------------------ 5. hook auto-pull
say "5. Hook SessionStart: git pull mózgu"
SETTINGS="$C/settings.json" osascript -l JavaScript <<'EOJ'
ObjC.import('Foundation');
var p = $.NSProcessInfo.processInfo.environment.objectForKey('SETTINGS').js;
var s = {};
if ($.NSFileManager.defaultManager.fileExistsAtPath(p)) {
  var raw = $.NSString.stringWithContentsOfFileEncodingError(p, $.NSUTF8StringEncoding, null).js;
  if (raw && raw.trim()) s = JSON.parse(raw);
}
s.hooks = s.hooks || {};
s.hooks.SessionStart = s.hooks.SessionStart || [];
var out;
if (JSON.stringify(s.hooks.SessionStart).indexOf('MKClaudeBrain') >= 0) {
  out = '  [i]    hook już jest';
} else {
  s.hooks.SessionStart.push({matcher: 'startup', hooks: [{type: 'command',
    command: 'GIT_TERMINAL_PROMPT=0 git -C "$HOME/MKClaudeBrain" pull --ff-only -q >/dev/null 2>&1 || true',
    timeout: 20}]});
  $.NSString.alloc.initWithUTF8String(JSON.stringify(s, null, 2) + '\n')
    .writeToFileAtomicallyEncodingError(p, true, $.NSUTF8StringEncoding, null);
  out = '  [OK]   hook dodany';
}
out;
EOJ
plutil -lint -s "$C/settings.json" 2>/dev/null; python3 -c "import json,sys;json.load(open(sys.argv[1]))" "$C/settings.json" 2>/dev/null && ok "settings.json poprawny JSON" || info "nie sprawdzono JSON (brak python3), kopia w backupie"

# ------------------------------------------------------------ 6. brakujące skrypty
say "6. Skrypty pipeline'u, których nie ma w repo (Spotlight)"
for f in make_update_sql.py fabryka.py skan_meta_odwolan.py extract.mjs generate.mjs; do
  HITS=$(mdfind -name "$f" 2>/dev/null | grep -v -E '/MKClaudeBrain/|/\.Trash/|/Library/' | head -5)
  if [ -n "$HITS" ]; then echo "  [znaleziono] $f:"; echo "$HITS" | sed 's/^/           /'; else echo "  [brak]       $f"; fi
done

# ------------------------------------------------------------ 7. kontrola
say "7. Kontrola"
ls -la "$C/skills" | sed 's/^/  /'
for s in $SKILLS; do [ -f "$C/skills/$s/SKILL.md" ] && ok "$s: SKILL.md czytelny przez symlink" || bad "$s: symlink nie działa"; done
grep -qF "$MARK" "$C/CLAUDE.md" && ok "~/.claude/CLAUDE.md importuje mózg"
[ -f "$BRAIN/CLAUDE.md" ] && ok "cel importu istnieje: $BRAIN/CLAUDE.md"
say "KONIEC"
