#!/usr/bin/env python3
"""Generuje SQL dla Supabase z batcha pytań.

Konwencje projektu Kurs na LDEK:
  - options JSONB z kluczami a-e (małe litery)
  - correct_option_id to litera, nie pozycja
  - brak kolumny difficulty
  - self-numbering ID przez CTE (nieaktywne pytania zajmują ID)
  - ON CONFLICT (id) DO UPDATE bez nadpisywania is_active
  - batch kończy się UPDATE topics SET question_count
  - dollar-quoting z automatycznym doborem tagu (kolizja z LaTeX)
  - zero DELETE / DROP / TRUNCATE

Użycie:
    python3 to_sql.py batch.txt --topic-id ORTO-03 --id-prefix ORTO \
        --output out.sql
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

from batch_parser import (
    LETTERS,
    load,
    needs_safe_tag,
    normalize_quotes,
    strip_controls,
)

DEFAULT_TYPE = "single_choice"


def plural(n: int) -> str:
    """Polska odmiana rzeczownika „pytanie” po liczebniku."""
    if n == 1:
        return "pytanie"
    if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14:
        return "pytania"
    return "pytań"


def pick_tags(items: list[dict]) -> tuple[str, str]:
    """Dobiera bezpieczne tagi dollar-quotingu.

    $E$ koliduje z notacją LaTeX ($E$ = energia w biofizyce), więc gdy w treści
    jest '$', przechodzimy na $EXPL$ / $SUB$.
    """
    if needs_safe_tag(items):
        return "$EXPL$", "$SUB$"
    return "$E$", "$S$"


def clean(text: str, preserve_markdown: bool = True) -> str:
    text = strip_controls(text)
    text = normalize_quotes(text)
    if not preserve_markdown:
        text = text.replace("**", "").replace("*", "")
    return text.strip()


def dollar_quoted(text: str, tag: str) -> str:
    """Zabezpiecza przed kolizją tagu z treścią."""
    if tag in text:
        for candidate in ("$Q1$", "$Q2$", "$Q3$", "$SAFE$"):
            if candidate not in text:
                tag = candidate
                break
        else:
            raise ValueError("Nie znaleziono bezpiecznego tagu dollar-quotingu.")
    return f"{tag}{text}{tag}"


def options_json(options: dict[str, str], preserve_markdown: bool, style: str) -> str:
    """Dwa formaty JSONB w zależności od schematu.

    knnp  → obiekt  {"a": "treść", ...}
    ldew  → tablica [{"id": "a", "text": "treść"}, ...]
    """
    if style == "ldew":
        payload = [{"id": letter, "text": clean(options[letter], preserve_markdown)}
                   for letter in LETTERS]
    else:
        payload = {letter: clean(options[letter], preserve_markdown) for letter in LETTERS}
    return json.dumps(payload, ensure_ascii=False, sort_keys=(style != "ldew"))


def build_ldew_sql(items, topic_id, id_prefix, preserve_markdown, batch_label, id_width):
    """Schemat LDEW: kolumna text, options jako tablica, batch_label, bez is_active."""
    expl_tag, stem_tag = pick_tags(items)
    by_topic: dict[str, list[dict]] = {}
    for item in items:
        target = item.get("topic_id") or topic_id
        if not target:
            raise ValueError(f"Pytanie {item.get('id') or item['_index']} nie ma tematu.")
        by_topic.setdefault(target, []).append(item)

    label = f"'{batch_label}'" if batch_label else "NULL"
    lines = [
        "-- ============================================================",
        f"-- BATCH: {batch_label or '(bez etykiety)'} · {', '.join(sorted(by_topic))}",
        f"-- {len(items)} {plural(len(items))} · wygenerowane przez ldek-eksport",
        "-- ============================================================",
        "",
        "BEGIN;",
        "",
    ]

    for target, group in sorted(by_topic.items()):
        number = target.split("-")[-1]
        lines.append(f"-- ── {target} ({len(group)} {plural(len(group))}) " + "─" * 34)
        lines.append("WITH baza AS (")
        lines.append("  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n")
        lines.append("  FROM public.questions")
        lines.append(f"  WHERE topic_id = '{target}'")
        lines.append("),")
        lines.append("nowe (ord, stem, opts, klucz, expl) AS (")
        lines.append("  VALUES")
        rows = []
        for order, item in enumerate(group, 1):
            stem = dollar_quoted(clean(item.get("stem", ""), preserve_markdown), stem_tag)
            expl = dollar_quoted(clean(item.get("explanation", ""), preserve_markdown), expl_tag)
            opts = dollar_quoted(
                options_json(item.get("options", {}), preserve_markdown, "ldew"), stem_tag)
            rows.append(f"    ({order}, {stem}, {opts}, '{item.get('key', '')}', {expl})")
        lines.append(",\n".join(rows))
        lines.append(")")
        lines.append("INSERT INTO public.questions")
        lines.append("  (id, topic_id, text, options, correct_option_id, explanation,")
        lines.append("   question_type, batch_label)")
        lines.append("SELECT")
        lines.append(f"  '{id_prefix}-{number}-' || "
                     f"LPAD((baza.n + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, {id_width}, '0'),")
        lines.append(f"  '{target}',")
        lines.append("  nowe.stem,")
        lines.append("  nowe.opts::jsonb,")
        lines.append("  nowe.klucz,")
        lines.append("  nowe.expl,")
        lines.append("  'single_choice',")
        lines.append(f"  {label}")
        lines.append("FROM nowe CROSS JOIN baza")
        lines.append("ON CONFLICT (id) DO UPDATE SET")
        lines.append("  text              = EXCLUDED.text,")
        lines.append("  options           = EXCLUDED.options,")
        lines.append("  correct_option_id = EXCLUDED.correct_option_id,")
        lines.append("  explanation       = EXCLUDED.explanation;")
        lines.append("")

    topic_list = ", ".join(f"'{t}'" for t in sorted(by_topic))
    lines += [
        "-- ── synchronizacja licznika (obowiązkowa) " + "─" * 27,
        "UPDATE public.topics t",
        "   SET question_count = COALESCE(sub.cnt, 0)",
        "  FROM (",
        "    SELECT topic_id, COUNT(*)::int AS cnt",
        "      FROM public.questions",
        f"     WHERE topic_id IN ({topic_list})",
        "     GROUP BY topic_id",
        "  ) sub",
        " WHERE t.id = sub.topic_id;",
        "",
        "COMMIT;",
        "",
    ]
    return "\n".join(lines), []


def build_sql(
    items: list[dict],
    topic_id: str | None,
    id_prefix: str,
    question_type: str,
    preserve_markdown: bool,
    id_width: int,
) -> tuple[str, list[str]]:
    expl_tag, stem_tag = pick_tags(items)

    by_topic: dict[str, list[dict]] = {}
    for item in items:
        target = item.get("topic_id") or topic_id
        if not target:
            raise ValueError(f"Pytanie {item.get('id') or item['_index']} nie ma tematu.")
        by_topic.setdefault(target, []).append(item)

    lines: list[str] = [
        "-- Wygenerowane przez ldek-eksport/to_sql.py",
        f"-- {len(items)} {plural(len(items))} · tematy: {', '.join(sorted(by_topic))}",
        "-- Konwencje: opcje a-e, correct_option_id = litera, brak difficulty,",
        "-- ON CONFLICT bez nadpisywania is_active, licznik synchronizowany na końcu.",
        "",
        "BEGIN;",
        "",
    ]
    inactive: list[str] = []

    for target, group in sorted(by_topic.items()):
        lines.append(f"-- ── {target} ({len(group)} {plural(len(group))}) " + "─" * 40)
        lines.append("WITH baza AS (")
        lines.append("  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n")
        lines.append("  FROM questions")
        lines.append(f"  WHERE topic_id = '{target}'")
        lines.append("),")
        lines.append("nowe (ord, stem, opts, klucz, expl, aktywne) AS (")
        lines.append("  VALUES")

        rows: list[str] = []
        for order, item in enumerate(group, 1):
            stem = dollar_quoted(clean(item.get("stem", ""), preserve_markdown), stem_tag)
            expl = dollar_quoted(clean(item.get("explanation", ""), preserve_markdown), expl_tag)
            opts = dollar_quoted(
                options_json(item.get("options", {}), preserve_markdown, "knnp"), stem_tag)
            key = item.get("key", "")
            active = "false" if item.get("needs_image") else "true"
            if active == "false":
                inactive.append(item.get("id") or f"{target}#{order}")
            rows.append(f"    ({order}, {stem}, {opts}, '{key}', {expl}, {active})")

        lines.append(",\n".join(rows))
        lines.append(")")
        lines.append("INSERT INTO questions")
        lines.append("  (id, topic_id, question_text, options, correct_option_id,")
        lines.append("   explanation, question_type, is_active)")
        lines.append("SELECT")
        lines.append(
            f"  '{id_prefix}-' || LPAD((baza.n + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, {id_width}, '0'),"
        )
        lines.append(f"  '{target}',")
        lines.append("  nowe.stem,")
        lines.append("  nowe.opts::jsonb,")
        lines.append("  nowe.klucz,")
        lines.append("  nowe.expl,")
        lines.append(f"  '{question_type}',")
        lines.append("  nowe.aktywne")
        lines.append("FROM nowe CROSS JOIN baza")
        lines.append("ON CONFLICT (id) DO UPDATE SET")
        lines.append("  question_text     = EXCLUDED.question_text,")
        lines.append("  options           = EXCLUDED.options,")
        lines.append("  correct_option_id = EXCLUDED.correct_option_id,")
        lines.append("  explanation       = EXCLUDED.explanation;")
        lines.append("  -- uwaga: is_active celowo NIE jest nadpisywane")
        lines.append("")

    topic_list = ", ".join(f"'{t}'" for t in sorted(by_topic))
    lines += [
        "-- ── synchronizacja licznika (obowiązkowa) " + "─" * 27,
        "UPDATE topics",
        "SET question_count = (",
        "  SELECT COUNT(*) FROM questions",
        "  WHERE questions.topic_id = topics.id AND questions.is_active = true",
        ")",
        f"WHERE id IN ({topic_list});",
        "",
        "COMMIT;",
        "",
    ]

    if inactive:
        lines += [
            "-- ── pytania zależne od grafiki " + "─" * 38,
            "-- Wstawione z is_active = false. Odkomentuj po wgraniu obrazów:",
            "--",
            "-- UPDATE questions SET is_active = true",
            f"-- WHERE id IN (/* {', '.join(inactive)} */);",
            "-- Pamiętaj o ponownym UPDATE topics SET question_count.",
            "",
        ]

    return "\n".join(lines), inactive


def main() -> int:
    parser = argparse.ArgumentParser(description="Batch pytań → SQL dla Supabase.")
    parser.add_argument("plik", type=Path)
    parser.add_argument("--topic-id", help="topic_id dla pytań bez własnego TEMAT")
    parser.add_argument("--id-prefix", help="prefiks ID; domyślnie z topic_id")
    parser.add_argument("--question-type", default=DEFAULT_TYPE)
    parser.add_argument("--id-width", type=int, default=3)
    parser.add_argument("--preserve-markdown", action="store_true", default=True)
    parser.add_argument("--strip-markdown", dest="preserve_markdown", action="store_false")
    parser.add_argument("--schema", choices=["knnp", "ldew"], default="knnp",
                        help="ldew: kolumna text, options jako tablica, batch_label")
    parser.add_argument("--batch-label", default="")
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()

    if not args.plik.is_file():
        print(f"Nie znaleziono pliku: {args.plik}", file=sys.stderr)
        return 2

    items, parse_errors = load(args.plik)
    if parse_errors:
        print("Batch ma błędy parsowania — uruchom najpierw validate.py:", file=sys.stderr)
        for message in parse_errors:
            print(f"  {message}", file=sys.stderr)
        return 1
    if not items:
        print("Batch nie zawiera pytań.", file=sys.stderr)
        return 1

    prefix = args.id_prefix or (args.topic_id or items[0].get("topic_id", "Q")).split("-")[0]

    try:
        if args.schema == "ldew":
            sql, inactive = build_ldew_sql(
                items, args.topic_id, prefix, args.preserve_markdown,
                args.batch_label, args.id_width)
        else:
                sql, inactive = build_sql(
                items,
                args.topic_id,
                prefix,
                args.question_type,
                args.preserve_markdown,
                args.id_width,
            )
    except ValueError as exc:
        print(f"Błąd generowania: {exc}", file=sys.stderr)
        return 1

    for forbidden in ("DELETE ", "DROP ", "TRUNCATE "):
        if forbidden in sql.upper():
            print(f"Wygenerowany SQL zawiera {forbidden.strip()} — przerwano.", file=sys.stderr)
            return 1

    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(sql, encoding="utf-8")
        print(f"Zapisano: {args.output}")
        print(f"Pytań: {len(items)}" + (f" · nieaktywnych (grafika): {len(inactive)}" if inactive else ""))
    else:
        print(sql)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
