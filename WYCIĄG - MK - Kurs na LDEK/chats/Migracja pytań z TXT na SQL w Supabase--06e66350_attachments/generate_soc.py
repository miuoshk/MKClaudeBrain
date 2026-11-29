#!/usr/bin/env python3
"""
Konwerter SOCMED-z-1 z TXT na SQL dla Supabase.

Specyfika:
- subject: stoma-socjologia (już istnieje w bazie)
- topic: jeden 'SOC-OG' (Socjologia medycyny — ogólne) — wszystko do jednego wora
- 4 opcje A-D (format źródła)
- markdown w wyjaśnieniach zachowany
- batch_label: e_smed_z1
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/SOCMED-z-1.txt")
OUT = Path("/mnt/user-data/outputs/SOCMED_z-1_batch.sql")


def parse_questions(content: str) -> list:
    """Parser uniwersalny — radzi sobie z preambułą bez '---' przed pierwszym pytaniem."""
    blocks = content.split("\n---\n")
    questions = []
    for block in blocks:
        block = block.strip()
        if not block or "RAPORT" in block.upper():
            continue
        if not block.startswith("ID:"):
            m = re.search(r"^ID:\s*SOCMED", block, re.MULTILINE)
            if m:
                block = block[m.start():]
            else:
                continue

        q = {}
        options = []
        wyjasnienie_lines = []
        in_wyjasnienie = False

        for line in block.split("\n"):
            if line.startswith("ID:"):
                q["src_id"] = line[3:].strip().split("-")[-1]
            elif line.startswith("PYTANIE:"):
                q["text"] = line[len("PYTANIE:"):].strip()
                in_wyjasnienie = False
            elif re.match(r'^[A-E]:\s', line):
                options.append({"id": line[0].lower(), "text": line[2:].strip()})
                in_wyjasnienie = False
            elif line.startswith("POPRAWNA:"):
                q["correct"] = line[len("POPRAWNA:"):].strip().lower()
                in_wyjasnienie = False
            elif line.startswith("WYJAŚNIENIE:"):
                in_wyjasnienie = True
                rest = line[len("WYJAŚNIENIE:"):].strip()
                if rest:
                    wyjasnienie_lines.append(rest)
            elif line.startswith("FLAGA:"):
                in_wyjasnienie = False
            else:
                if in_wyjasnienie:
                    wyjasnienie_lines.append(line)

        q["options"] = options
        q["explanation_raw"] = "\n".join(wyjasnienie_lines).rstrip()
        if "src_id" in q and "text" in q:
            questions.append(q)
    return questions


def esc(s: str) -> str:
    return s.replace("'", "''")


def generate_sql(questions):
    sql = []
    sql.append("-- ============================================================")
    sql.append("-- BATCH: e_smed_z1  ·  stoma-socjologia")
    sql.append("-- Source: SOCMED-z-1.txt (socjo_baza_22_i_23.pdf + socjo_pytania_2.pdf)")
    sql.append("-- Date:   2026-05-17")
    sql.append("-- Count:  64 pytania (ID SOCMED-z-1-001 do 064)")
    sql.append("-- Topic:  SOC-OG (jeden wor, wszystkie pytania razem)")
    sql.append("-- Format: 4 opcje A-D (taki jest format zrodla)")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")
    sql.append("-- ============================================================")
    sql.append("-- A) TOPIK — tworzymy jeden ogolny topik dla calej socjologii")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES")
    sql.append("  ('SOC-OG', 'stoma-socjologia', 'Socjologia medycyny — ogólne', 1, 0)")
    sql.append("ON CONFLICT (id) DO UPDATE SET")
    sql.append("  subject_id    = EXCLUDED.subject_id,")
    sql.append("  name          = EXCLUDED.name,")
    sql.append("  display_order = EXCLUDED.display_order;")
    sql.append("")
    sql.append("-- ============================================================")
    sql.append("-- B) Pytania (64 sztuk)")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("INSERT INTO public.questions")
    sql.append("  (id, topic_id, text, options, correct_option_id, explanation,")
    sql.append("   source_exam, source_code, batch_label)")
    sql.append("VALUES")
    sql.append("")

    rows = []
    for q in questions:
        src_id = q["src_id"]
        new_id = f"soc-og-{int(src_id):03d}"
        opts_json = json.dumps(
            [{"id": o["id"], "text": o["text"]} for o in q["options"]],
            ensure_ascii=False
        )
        source_exam = "Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)"
        source_code = f"SOCMED-z-1-{src_id}"
        batch_label = "e_smed_z1"

        row = (
            f"('{new_id}', 'SOC-OG',\n"
            f" '{esc(q['text'])}',\n"
            f" '{esc(opts_json)}'::jsonb,\n"
            f" '{q['correct']}',\n"
            f" '{esc(q['explanation_raw'])}',\n"
            f" '{esc(source_exam)}', '{source_code}',\n"
            f" '{batch_label}')"
        )
        rows.append(row)

    sql.append(",\n\n".join(rows))
    sql.append(";")
    sql.append("")
    sql.append("-- ============================================================")
    sql.append("-- C) Synchronizacja question_count dla SOC-OG")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("UPDATE public.topics t")
    sql.append("   SET question_count = sub.cnt")
    sql.append("  FROM (")
    sql.append("    SELECT topic_id, COUNT(*) AS cnt")
    sql.append("      FROM public.questions")
    sql.append("     WHERE topic_id = 'SOC-OG'")
    sql.append("     GROUP BY topic_id")
    sql.append("  ) sub")
    sql.append(" WHERE t.id = sub.topic_id;")
    sql.append("")
    sql.append("COMMIT;")
    sql.append("")
    sql.append("-- ============================================================")
    sql.append("-- WERYFIKACJA")
    sql.append("-- ============================================================")
    sql.append("-- SELECT id, question_count FROM public.topics WHERE id = 'SOC-OG';")
    sql.append("-- Powinno pokazac question_count = 64.")
    sql.append("")
    return "\n".join(sql)


def main():
    content = SRC.read_text(encoding="utf-8")
    questions = parse_questions(content)
    print(f"Sparsowano: {len(questions)} pytan")

    # Sanity: ile pytań ma 4 opcje?
    opt_counts = {}
    for q in questions:
        n = len(q["options"])
        opt_counts[n] = opt_counts.get(n, 0) + 1
    print(f"Rozkład opcji: {opt_counts}")

    # Sanity: czy wszystkie correct_option_id matchują jakąś opcję?
    bad = []
    for q in questions:
        opt_ids = {o["id"] for o in q["options"]}
        if q.get("correct") not in opt_ids:
            bad.append((q["src_id"], q.get("correct"), sorted(opt_ids)))
    if bad:
        print(f"!!! Pytania z correct_option_id NIE MATCHUJĄCĄ opcji: {bad}")

    sql = generate_sql(questions)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(sql, encoding="utf-8")
    print(f"\nZapisano: {OUT}")
    print(f"Rozmiar: {OUT.stat().st_size:,} B")


if __name__ == "__main__":
    main()
