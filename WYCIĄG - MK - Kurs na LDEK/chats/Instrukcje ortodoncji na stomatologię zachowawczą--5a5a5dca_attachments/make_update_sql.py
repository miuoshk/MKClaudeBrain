#!/usr/bin/env python3
"""Generuje SQL naprawczy: UPDATE istniejących pytań zamiast INSERT nowych.

Problem: to_sql.py nadaje ID przez MAX(numer)+ord, więc ponowne wgranie
tego samego batcha tworzy DUPLIKATY, a ON CONFLICT (id) nigdy się nie odpala.
Ten skrypt dopasowuje wiersze po pozycji porządkowej w obrębie tematu.
"""
import json
import sys

sys.path.insert(0, "/home/claude/build-v2/ldek-eksport/scripts")
from batch_parser import parse_batch  # noqa: E402


def esc(s: str) -> str:
    return s.replace("$S$", "").replace("$E$", "")


def main(batch_path: str, topic_id: str, out_path: str) -> None:
    raw = open(batch_path, encoding="utf-8").read()
    items, errors = parse_batch(raw)
    if errors:
        print("BŁĘDY PARSOWANIA:", errors)
        sys.exit(1)

    rows = []
    for i, it in enumerate(items, start=1):
        opts = [{"id": k, "text": v} for k, v in sorted(it["options"].items())]
        rows.append(
            f"    ({i}, $S${esc(it['stem'])}$S$, "
            f"$S${esc(json.dumps(opts, ensure_ascii=False))}$S$, "
            f"'{it['key']}', $E${esc(it['explanation'])}$E$)"
        )

    sql = f"""-- ============================================================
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
{",\n".join(rows)}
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
    open(out_path, "w", encoding="utf-8").write(sql)
    print(f"{out_path}: {len(items)} pytań (UPDATE)")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3])
