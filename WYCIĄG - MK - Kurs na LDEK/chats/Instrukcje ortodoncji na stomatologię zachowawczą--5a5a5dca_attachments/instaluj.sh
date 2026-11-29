#!/bin/bash
# instaluj.sh — przygotowanie fabryki pytań na macOS
# Uruchom:  bash instaluj.sh

set -u
ZIELONY='\033[0;32m'; ZOLTY='\033[0;33m'; CZERWONY='\033[0;31m'; X='\033[0m'
ok()   { echo -e "${ZIELONY}✓${X} $1"; }
uwaga(){ echo -e "${ZOLTY}!${X} $1"; }
blad() { echo -e "${CZERWONY}✗${X} $1"; }

echo "════════════════════════════════════════════════════"
echo "  FABRYKA PYTAŃ LDEK — instalacja na macOS"
echo "════════════════════════════════════════════════════"
echo

# ── 1. System ────────────────────────────────────────
VER=$(sw_vers -productVersion 2>/dev/null || echo "0")
MAJOR=${VER%%.*}
if [ "$MAJOR" -ge 13 ] 2>/dev/null; then
  ok "macOS $VER"
else
  uwaga "macOS $VER — Claude Code wymaga 13.0+ (fabryka.py zadziała i tak)"
fi

ARCH=$(uname -m)
ok "procesor: $ARCH"

# ── 2. Python ────────────────────────────────────────
if command -v python3 >/dev/null 2>&1; then
  PYV=$(python3 -c 'import sys; print(f"{sys.version_info.major}.{sys.version_info.minor}")')
  PYOK=$(python3 -c 'import sys; print(1 if sys.version_info >= (3,9) else 0)')
  if [ "$PYOK" = "1" ]; then
    ok "Python $PYV"
  else
    blad "Python $PYV za stary — potrzebny 3.9+"
    echo "    Zainstaluj:  brew install python@3.12"
    exit 1
  fi
else
  blad "Brak python3"
  echo "    Zainstaluj Homebrew, potem: brew install python@3.12"
  echo "    Homebrew: /bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
  exit 1
fi

# ── 3. Środowisko wirtualne ──────────────────────────
echo
if [ ! -d ".venv" ]; then
  echo "Tworzę środowisko wirtualne..."
  python3 -m venv .venv || { blad "Nie udało się utworzyć .venv"; exit 1; }
fi
# shellcheck disable=SC1091
source .venv/bin/activate
ok "środowisko wirtualne .venv"

echo "Instaluję zależności..."
pip install --quiet --upgrade pip
pip install --quiet anthropic pglast && ok "anthropic + pglast" \
  || { blad "Instalacja pakietów nie powiodła się"; exit 1; }

# ── 4. Katalogi ──────────────────────────────────────
echo
mkdir -p materialy robocze wyniki rejestr
ok "katalogi: materialy/ robocze/ wyniki/ rejestr/"

# ── 5. Test bramek (lokalnie, bez API) ───────────────
echo
echo "Test bramek lokalnych..."
if [ -f "materialy/zac04.txt" ]; then
  if python3 skills/ldek-fabryka/scripts/prep_source.py materialy/zac04.txt 2>&1 | grep -q "nadaje się"; then
    ok "prep_source działa"
  else
    uwaga "prep_source zwrócił nietypowy wynik"
  fi
fi
if python3 skills/ldek-fabryka/scripts/plan_batch.py 6 --seed TEST >/dev/null 2>&1; then
  ok "plan_batch działa"
else
  blad "plan_batch nie działa"
fi
python3 -c "import pglast" 2>/dev/null && ok "pglast (walidacja SQL)" || uwaga "pglast niedostępny"

# ── 6. Klucz API ─────────────────────────────────────
echo
if [ -n "${ANTHROPIC_API_KEY:-}" ]; then
  ok "ANTHROPIC_API_KEY ustawiony"
  echo
  uwaga "UWAGA: gdy ta zmienna jest ustawiona, Claude Code przy starcie zapyta"
  echo "    o zatwierdzenie klucza zamiast użyć Twojej subskrypcji Pro/Max."
  echo "    Zalecenie: NIE trzymaj jej w ~/.zshrc — ustawiaj tylko na czas pracy:"
  echo "      source .env-fabryka"
else
  uwaga "Brak ANTHROPIC_API_KEY — potrzebny tylko do komend 'pisz' i 'recenzja'"
  echo
  echo "    1. Wejdź na https://console.anthropic.com → Settings → API keys"
  echo "    2. Utwórz klucz i doładuj konto (starczy \$5 na kilka rozdziałów)"
  echo "    3. Zapisz go w pliku .env-fabryka w tym katalogu:"
  echo
  echo "         echo 'export ANTHROPIC_API_KEY=\"sk-ant-...\"' > .env-fabryka"
  echo "         chmod 600 .env-fabryka"
  echo
  echo "    Potem przed każdą sesją:  source .env-fabryka"
fi

# ── 7. Claude Code ───────────────────────────────────
echo
if command -v claude >/dev/null 2>&1; then
  ok "Claude Code: $(claude --version 2>/dev/null | head -1)"
else
  uwaga "Claude Code niezainstalowany (opcjonalny, ale bardzo pomocny)"
  echo "    Instalacja:  curl -fsSL https://claude.ai/install.sh | bash"
  echo "    albo:        brew install --cask claude-code"
  echo "    Wymaga planu Pro/Max/Team/Enterprise lub konta Console."
fi

# ── 8. Gitignore ─────────────────────────────────────
if [ ! -f ".gitignore" ]; then
  cat > .gitignore << 'EOF'
.venv/
.env-fabryka
robocze/
__pycache__/
*.pyc
EOF
  ok "utworzono .gitignore (chroni klucz i pliki robocze)"
fi

echo
echo "════════════════════════════════════════════════════"
echo "  GOTOWE"
echo "════════════════════════════════════════════════════"
echo
echo "Przy każdej nowej sesji terminala:"
echo "    cd $(pwd)"
echo "    source .venv/bin/activate"
echo "    source .env-fabryka          # tylko gdy będziesz wołać API"
echo
echo "Pierwsza tura:"
echo "    python3 fabryka.py prep materialy/twoj-material.txt"
echo "    python3 fabryka.py plan ZAC-06 --n 30"
echo
echo "Pełna instrukcja: dokumentacja/START-NA-MACU.md"
