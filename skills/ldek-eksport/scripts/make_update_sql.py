#!/usr/bin/env python3
"""Generuje SQL naprawczy: UPDATE istniejących pytań zamiast INSERT nowych.

Problem: to_sql.py nadaje ID przez MAX(numer)+ord, więc ponowne wgranie
tego samego batcha tworzy DUPLIKATY, a ON CONFLICT (id) nigdy się nie odpala.
Ten skrypt dopasowuje wiersze po pozycji porządkowej w obrębie tematu.
"""
import argparse
import sys
from pathlib import Path

# Leży w skills/ldek-eksport/scripts/ obok batch_parser.py i to_sql.py.
sys.path.insert(0, str(Path(__file__).resolve().parent))
from batch_parser import parse_txt  # noqa: E402
from to_sql import clean, dollar_quoted, options_json, pick_tags  # noqa: E402


def build(batch_path: Path, topic_id: str) -> str:
    raw = batch_path.read_text(encoding="utf-8")
    items, errors = parse_txt(raw)
    if errors:
        raise ValueError("Błędy parsowania: " + "; ".join(errors))

    expl_tag, stem_tag = pick_tags(items)

    rows = []
    for i, it in enumerate(items, start=1):
        rows.append(
            f"    ({i}, {dollar_quoted(clean(it['stem']), stem_tag)}, "
            f"{dollar_quoted(options_json(it['options'], True, 'ldew'), stem_tag)}, "
            f"'{it['key']}', {dollar_quoted(clean(it['explanation']), expl_tag)})"
        )

    values_sql = ",\n".join(rows)
    return f"""-- ============================================================
-- NAPRAWA TREŚCI · {topic_id} · {len(items)} pytań
-- UPDATE istniejących wierszy — NIE tworzy duplikatów.
-- Dopasowanie po pozycji porządkowej w obrębie tematu.
-- ============================================================

-- KROK 1 — SPRAWDŹ PRZED URUCHOMIENIEM (powinno zwrócić dokładnie {len(items)}):
--   SELECT count(*) FROM public.questions WHERE topic_id = '{topic_id}';
-- Jeśli liczba się nie zgadza, NIE URUCHAMIAJ dalszej części —
-- oznacza to duplikaty albo inną kolejność i trzeba to wyjaśnić ręcznie.

BEGIN;

WITH istniejace AS (
  SELECT id,
         row_number() OVER (
           ORDER BY (regexp_match(id, '([0-9]+)$'))[1]::int
         ) AS rn
  FROM public.questions
  WHERE topic_id = '{topic_id}'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
{values_sql}
)
UPDATE public.questions q
   SET text              = n.stem,
       options           = n.opts::jsonb,
       correct_option_id = n.klucz,
       explanation       = n.expl
  FROM nowe n
  JOIN istniejace i ON i.rn = n.ord
 WHERE q.id = i.id;

-- KROK 2 — kontrola: ile wierszy zaktualizowano (oczekiwane {len(items)})
-- Jeśli wynik się zgadza:
COMMIT;
-- Jeśli NIE — wykonaj zamiast tego: ROLLBACK;
"""


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Generuje bezpieczny UPDATE istniejących pytań LDEW."
    )
    parser.add_argument("batch", type=Path)
    parser.add_argument("topic_id")
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    if not args.batch.is_file():
        print(f"Nie znaleziono batcha: {args.batch}", file=sys.stderr)
        return 2
    try:
        sql = build(args.batch, args.topic_id)
    except ValueError as exc:
        print(exc, file=sys.stderr)
        return 1
    for forbidden in ("DELETE ", "DROP ", "TRUNCATE ", "ALTER TABLE"):
        if forbidden in sql.upper():
            print(f"Wygenerowany SQL zawiera zakazane {forbidden.strip()}.", file=sys.stderr)
            return 1
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(sql, encoding="utf-8")
    items, _ = parse_txt(args.batch.read_text(encoding="utf-8"))
    print(f"{args.output}: {len(items)} pytań (UPDATE)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
