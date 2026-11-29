#!/usr/bin/env python3
"""Dokleja bloki UFO 3.0 do SQL-a z ldek-eksport (schemat ldew, baza kursnaldek).

  python3 ufo3_sql.py batch.txt out/batch.full.jsonl batch.sql [--topic-id CHS-10] [--source writer]

Wejście:
  batch.txt          ten sam plik, z którego to_sql.py zrobił batch.sql
  batch.full.jsonl   wynik `ufo3_build.py build batch.txt` (0 FAIL w ufo3_audit.py)
  batch.sql          wynik `to_sql.py batch.txt --schema ldew ...` — plik jest nadpisywany

Przed końcowym COMMIT wstawia, dla każdego pytania, UPDATE explanation_blocks
dopasowany po topic_id + treść trzonu (ten sam literał, który wstawił INSERT).
Każdy UPDATE musi trafić dokładnie 1 wiersz, inaczej RAISE i cały batch się
wycofuje. Trigger w bazie renderuje explanation, constraint sprawdza kontrakt v3.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("batch", type=Path)
    ap.add_argument("full_jsonl", type=Path)
    ap.add_argument("sql", type=Path)
    ap.add_argument("--topic-id")
    ap.add_argument("--source", default="writer", choices=["parser", "converter", "writer", "manual"])
    ap.add_argument("--eksport-scripts", type=Path,
                    help="katalog scripts/ skilla ldek-eksport (domyślnie szukany automatycznie)")
    args = ap.parse_args()

    scripts = args.eksport_scripts
    if scripts is None and (Path(__file__).resolve().parent / "to_sql.py").is_file():
        scripts = Path(__file__).resolve().parent      # ufo3_sql.py leży w scripts/ skilla ldek-eksport
    if scripts is None:
        hits = []
        for root in (Path.home(), Path("/root"), Path("/mnt"), Path("/home")):
            hits = list(root.glob("**/ldek-eksport/scripts/to_sql.py"))
            if hits:
                break
        if not hits:
            print("Nie znaleziono ldek-eksport/scripts/to_sql.py — podaj --eksport-scripts", file=sys.stderr)
            return 2
        scripts = hits[0].parent
    sys.path.insert(0, str(scripts))
    from batch_parser import load          # noqa: E402  ten sam parser co to_sql.py
    from to_sql import clean, dollar_quoted, pick_tags  # noqa: E402

    items, errors = load(args.batch)
    if errors:
        print("Błędy parsowania batcha:", *errors, sep="\n  ", file=sys.stderr)
        return 1
    blocks_by_id = {}
    for line in args.full_jsonl.read_text(encoding="utf-8").splitlines():
        if line.strip():
            row = json.loads(line)
            blocks_by_id[row["id"]] = row["blocks"]

    _, stem_tag = pick_tags(items)  # identycznie jak to_sql.py
    out = ["-- ── UFO 3.0: bloki wyjaśnień (ufo3_sql.py) " + "─" * 25]
    missing = []
    for item in items:
        qid = item.get("id") or f"#{item['_index']}"
        blocks = blocks_by_id.get(item.get("id"))
        if blocks is None:
            missing.append(qid)
            continue
        topic = item.get("topic_id") or args.topic_id
        if not topic:
            print(f"{qid}: brak tematu (TEMAT albo --topic-id)", file=sys.stderr)
            return 1
        stem = dollar_quoted(clean(item.get("stem", ""), True), stem_tag)
        payload = json.dumps(blocks, ensure_ascii=False)
        btag = next(t for t in ("$UFO$", "$UFO1$", "$UFO2$") if t not in payload)
        label = qid.replace("'", "")
        out += [
            "DO $ufo_do$",
            "DECLARE n integer;",
            "BEGIN",
            "  UPDATE public.questions",
            f"     SET explanation_blocks = {btag}{payload}{btag}::jsonb,",
            "         explanation_legacy = '',",
            f"         blocks_source = '{args.source}'",
            f"   WHERE topic_id = '{topic}' AND text = {stem} AND explanation_blocks IS NULL;",
            "  GET DIAGNOSTICS n = ROW_COUNT;",
            "  IF n <> 1 THEN",
            f"    RAISE EXCEPTION 'UFO {label}: dopasowano % wierszy zamiast 1', n;",
            "  END IF;",
            "END",
            "$ufo_do$;",
            "",
        ]
    if missing:
        print("Brak bloków w full.jsonl dla: " + ", ".join(missing), file=sys.stderr)
        return 1

    sql = args.sql.read_text(encoding="utf-8")
    marker = "\nCOMMIT;"
    pos = sql.rfind(marker)
    if pos < 0 or "INSERT INTO public.questions" not in sql:
        print("batch.sql nie wygląda na wynik to_sql.py --schema ldew (brak COMMIT albo INSERT INTO public.questions)",
              file=sys.stderr)
        return 1
    sql = sql[:pos] + "\n" + "\n".join(out) + sql[pos:]
    args.sql.write_text(sql, encoding="utf-8")
    print(f"Doklejono bloki UFO 3.0 dla {len(items)} pytań → {args.sql}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
