#!/usr/bin/env bash
# Testy fabryki UFO 3.0. Odpal po każdej zmianie skryptów: bash testy/run_tests.sh
set -u
cd "$(dirname "$0")/../scripts"
OUT="$(mktemp -d)"
fail=0

python3 ufo3_templates.py --selftest || fail=1

python3 ufo3_build.py build ../wzorce/poprawki-chs-ufo3.txt --out-prefix "$OUT/wzorce" >/dev/null || fail=1
if ! python3 ufo3_audit.py "$OUT/wzorce.full.jsonl" --strict >/dev/null; then
  echo "FAIL: wzorce muszą przechodzić audyt --strict"; fail=1
else
  echo "wzorce: audyt --strict OK"
fi

python3 - "$OUT/neg.full.jsonl" <<'PY'
import json, sys
rows = [json.loads(l) for l in open("../testy/v2-z-prod.jsonl")]
with open(sys.argv[1], "w") as f:
    for r in rows:
        b = dict(r["explanation_blocks"]); b["version"] = 3; b["questionType"] = "single_best_answer"
        f.write(json.dumps({"id": r["id"], "text": r["text"], "options": r["options"],
                            "correct_option_id": r["correct_option_id"], "blocks": b}, ensure_ascii=False) + "\n")
PY
report="$(python3 ufo3_audit.py "$OUT/neg.full.jsonl")"
for code in "C07" "T4" "T6" "C02 brak pola pivot"; do
  if ! grep -q "$code" <<<"$report"; then echo "FAIL: negatyw nie złapał $code"; fail=1; fi
done
[ $fail -eq 0 ] && echo "negatywy: C07, T4, T6, C02 złapane"

python3 ufo3_build.py export ../testy/v2-z-prod.jsonl --out "$OUT/export.txt" >/dev/null || fail=1
grep -q "2 | F | Rutynowy antybiotyk doustny" "$OUT/export.txt" || { echo "FAIL: eksport v2.2 → STWIERDZENIA"; fail=1; }

python3 ../testy/test_negatywy.py || fail=1

[ $fail -eq 0 ] && echo "WSZYSTKO OK" || echo "SĄ BŁĘDY"
exit $fail
