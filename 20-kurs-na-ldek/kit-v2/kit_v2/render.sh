#!/bin/bash
# Render PPTX → PDF → PNG każdego slajdu + arkusze przeglądowe 4 × 3.
# Użycie: bash render.sh out/Plik.pptx   →  render/Plik.pdf, render/Plik/s-NN.png, render/Plik/sheet-N.jpg
# Cały render idzie pod blokadą /tmp/render.lock (kilka renderów naraz na 2 CPU kończy się timeoutami LibreOffice).
set -euo pipefail
[ $# -ge 1 ] || { echo "Użycie: bash render.sh <plik.pptx>"; exit 2; }
PPTX=$(realpath "$1")
[ -f "$PPTX" ] || { echo "Brak pliku: $PPTX"; exit 2; }
NAME=$(basename "$PPTX" .pptx)
ROOT=$(dirname "$(dirname "$PPTX")")/render
DIR="$ROOT/$NAME"
KIT=$(dirname "$(realpath "$0")")
[ "$(fc-list | grep -ci "Hanken Grotesk" || true)" -gt 0 ] || echo "UWAGA: brak fontu Hanken Grotesk w systemie – render podstawi inny krój (cp $KIT/fonts/*.ttf ~/.fonts && fc-cache -f)"
mkdir -p "$ROOT"
(
  flock 9
  rm -rf "$DIR"; mkdir -p "$DIR"
  TMP=$(mktemp -d)
  cp "$PPTX" "$TMP/in.pptx"
  timeout 600 soffice --headless --convert-to pdf --outdir "$TMP" "$TMP/in.pptx" >/dev/null 2>&1 || true
  [ -f "$TMP/in.pdf" ] || { echo "LibreOffice nie utworzył PDF"; rm -rf "$TMP"; exit 1; }
  mv "$TMP/in.pdf" "$ROOT/$NAME.pdf"
  rm -rf "$TMP"
  pdftoppm -r 120 -png "$ROOT/$NAME.pdf" "$DIR/s"
  python3 "$KIT/lib/sheets.py" "$DIR"
) 9>/tmp/render.lock
echo "render: $ROOT/$NAME.pdf, $DIR/s-NN.png, $DIR/sheet-N.jpg"
