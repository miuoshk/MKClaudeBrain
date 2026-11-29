#!/usr/bin/env bash
# ============================================================
# Odtworzenie środowiska fabryki pytań LDEW w świeżym sandboxie.
# Uruchom RAZ na początku nowego okna czatu.  bash SETUP-FABRYKA.sh
# ============================================================
set -e

ROOT=/root/fabryka-ldek
mkdir -p $ROOT/{materialy,robocze,wyniki,rejestr,bin,dokumentacja,narzedzia}

# symlinki do skryptów z obu skills (read-only cache — NIE EDYTOWAĆ)
for f in /root/.claude/skills/synced/ldek-fabryka/scripts/*.py \
         /root/.claude/skills/synced/ldek-eksport/scripts/*.py; do
  [ -e "$f" ] && ln -sf "$f" $ROOT/bin/$(basename "$f")
done

echo "== bin/ =="
ls $ROOT/bin/
echo
echo "Oczekiwane 12 skryptów: apply_plan audit_batch batch_parser blind_review coverage"
echo "plan_batch prep_source registry to_sql validate verify_source zest_builder"
echo
echo "DALEJ:"
echo "1. Pobierz z Projektu 'claude/KARTA-AGENTA-END.md' -> $ROOT/dokumentacja/"
echo "2. Utworz pusty rejestr:"
echo "   python3 -c \"import json;json.dump({'pytania':[]},open('$ROOT/rejestr/rejestr-endodoncja.json','w'),ensure_ascii=False,indent=1)\""
echo "3. Wgraj rozdzialy jako materialy/endNN.txt + kopie endNN.ORYGINAL.txt"
echo "4. Rozbroj material (skrypt ponizej), potem prep_source.py na kazdym"
