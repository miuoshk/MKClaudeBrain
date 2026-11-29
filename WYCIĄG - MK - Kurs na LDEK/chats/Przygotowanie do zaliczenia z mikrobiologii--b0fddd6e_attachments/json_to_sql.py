#!/usr/bin/env python3
"""Czysty generator: JSON -> SQL. Bez konfliktów escape."""
import json
import sys

HEADER_TEMPLATE = """-- ============================================================
-- BATCH: {batch_label} ({tag})
-- IDs:   {first_id} ... {last_id}
-- Topic: MJU-ZAL (Zaliczenie calosciowe) -- JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Zrodlo: Egzamin MJU 2019 (pytania {src_range})
--
-- UWAGI WALIDATORSKIE:
--   * mju-zal-118 (zr. Q18): w zrodle literowka "actinomycemetemcomitans"
--     -- poprawione na "actinomycetemcomitans".
--   * Drobne literowki nazewnicze poprawione po cichu.
-- ============================================================

"""

def escape_sql(s):
    return s.replace("'", "''")

def generate(json_files, output_path, batch_label, tag, src_range):
    questions = []
    for jf in json_files:
        with open(jf) as f:
            data = json.load(f)
            questions.extend(data["questions"])

    parts = [HEADER_TEMPLATE.format(
        batch_label=batch_label,
        tag=tag,
        first_id=questions[0]["id"],
        last_id=questions[-1]["id"],
        src_range=src_range,
    )]
    parts.append("INSERT INTO public.questions\n")
    parts.append("  (id, topic_id, text, options, correct_option_id, explanation,\n")
    parts.append("   batch_label)\nVALUES\n\n")

    for i, q in enumerate(questions):
        opts_json = json.dumps(
            [{"id": letter, "text": txt} for letter, txt in zip("abcde", q["options"])],
            ensure_ascii=False,
            indent=2,
        )
        opts_indented = "\n   ".join(opts_json.split("\n"))
        ending = ";" if i == len(questions) - 1 else ","
        record = (
            f"('{q['id']}', 'MJU-ZAL',\n"
            f" '{escape_sql(q['text'])}',\n"
            f" '{opts_indented}'::jsonb,\n"
            f" '{q['correct']}',\n"
            f" '{escape_sql(q['explanation'])}',\n"
            f" '{batch_label}'){ending}\n\n"
        )
        parts.append(record)

    parts.append(
        "-- AKTUALIZACJA LICZNIKA QUESTION_COUNT\n"
        "UPDATE public.topics t\n"
        "   SET question_count = sub.cnt\n"
        "  FROM (\n"
        "    SELECT topic_id, COUNT(*) AS cnt\n"
        "      FROM public.questions\n"
        "     WHERE topic_id = 'MJU-ZAL'\n"
        "       AND is_active = true\n"
        "     GROUP BY topic_id\n"
        "  ) sub\n"
        " WHERE t.id = sub.topic_id;\n\n"
        f"-- KONIEC BATCHA: {batch_label} ({tag})\n"
        f"-- {len(questions)} pytan\n"
    )

    sql = "".join(parts)
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(sql)
    return sql, len(questions)


if __name__ == "__main__":
    sql, n = generate(
        ["/home/claude/q2019_part1.json", "/home/claude/q2019_part2.json"],
        "/home/claude/mju_zal_batch_003A.sql",
        "e_mju_zal_2019",
        "A -- pytania 1-25 ze zrodla",
        "1-25",
    )
    print(f"Pytan: {n}, znakow: {len(sql)}, linii: {sql.count(chr(10))}")
