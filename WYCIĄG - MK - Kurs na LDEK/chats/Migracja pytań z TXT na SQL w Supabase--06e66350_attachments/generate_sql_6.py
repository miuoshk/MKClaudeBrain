#!/usr/bin/env python3
"""
Konwerter pytań ANAT-e2023-2 z TXT na SQL.
Batch 6 — Termin II 22/23, 94 pytania (ID 479-572).
batch_label = e_anat_2023/2
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2023-2.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2023-2_batch.sql")

MAPPING = {
    "479": ("ANA-TRZ", "Układ pokarmowy",          "Torba sieciowa"),
    "480": ("ANA-TRZ", "Układ pokarmowy",          "Dwunastnica"),
    "481": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw językowo-gardłowy (IX)"),
    "482": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerwy międzyżebrowe"),
    "483": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "484": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica szczękowa"),
    "485": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
    "486": ("ANA-KON", "Układ krążenia",           "Żyła odstrzałkowa"),
    "487": ("ANA-TUL", "Topografia tułowia",       "Żyła nieparzysta"),
    "488": ("ANA-KON", "Topografia kończyn",       "Jama pachowa"),
    "489": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw promieniowy"),
    "490": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moszna"),
    "491": ("ANA-NAC", "Topografia głowy i szyi",  "Trójkąty szyi"),
    "492": ("ANA-TUL", "Topografia tułowia",       "Miednica"),
    "493": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw mięśniowo-skórny"),
    "494": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Embriologia OUN"),
    "495": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "496": ("ANA-TRZ", "Układ moczowo-płciowy",    "Wzgórek nasienny"),
    "497": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa żeńska"),
    "498": ("ANA-KON", "Układ ruchu kończyn",      "Stawy stopy"),
    "499": ("ANA-KON", "Układ ruchu kończyn",      "Kolec biodrowy"),
    "500": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw zasłonowy"),
    "501": ("ANA-NER", "Obwodowy układ nerwowy",   "Zwój skrzydłowo-podniebienny"),
    "502": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot lędźwiowy"),
    "503": ("ANA-TRZ", "Układ krążenia",           "Żyła główna dolna"),
    "504": ("ANA-TUL", "Układ oddechowy",          "Przepona"),
    "505": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komora trzecia"),
    "506": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka przyuszna"),
    "507": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerwy podeszwowe"),
    "508": ("ANA-TRZ", "Układ krążenia",           "Osierdzie"),
    "509": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw błędny (X)"),
    "510": ("ANA-TRZ", "Układ krążenia",           "Krążenie płodowe"),
    "511": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "512": ("ANA-TUL", "Topografia tułowia",       "Sutek (gruczoł piersiowy)"),
    "513": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "514": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw krtaniowy wsteczny"),
    "515": ("ANA-NAC", "Topografia głowy i szyi",  "Granice szyi"),
    "516": ("ANA-CZA", "Układ ruchu głowy i szyi", "Kość skroniowa"),
    "517": ("ANA-TRZ", "Układ pokarmowy",          "Aorta brzuszna"),
    "518": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "519": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw szczękowy (V2)"),
    "520": ("ANA-TRZ", "Układ krążenia",           "Krążenie płodowe"),
    "521": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Zatoki żylne mózgu"),
    "522": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Zatoki żylne mózgu"),
    "523": ("ANA-CZA", "Topografia głowy i szyi",  "Otwory podstawy czaszki"),
    "524": ("ANA-TUL", "Topografia tułowia",       "Miednica"),
    "525": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw błędny (X)"),
    "526": ("ANA-KON", "Układ ruchu kończyn",      "Staw ramienny"),
    "527": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "528": ("ANA-TRZ", "Układ oddechowy",          "Tętnice płucne"),
    "529": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "530": ("ANA-KON", "Układ ruchu kończyn",      "Mięsień trójgłowy ramienia"),
    "531": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Drogi rdzeniowo-móżdżkowe"),
    "532": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "533": ("ANA-TRZ", "Układ moczowo-płciowy",    "Jajnik"),
    "534": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "535": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Rdzeń kręgowy"),
    "536": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Jądra podstawne"),
    "537": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "538": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot szyjny"),
    "539": ("ANA-KON", "Topografia kończyn",       "Tętnica podkolanowa"),
    "540": ("ANA-KON", "Układ ruchu kończyn",      "Kości ręki"),
    "541": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "542": ("ANA-KON", "Topografia kończyn",       "Kanał kostki przyśrodkowej"),
    "543": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "544": ("ANA-KON", "Układ krążenia",           "Łuki dłoniowe"),
    "545": ("ANA-TRZ", "Układ moczowo-płciowy",    "Jajowód"),
    "546": ("ANA-TRZ", "Układ oddechowy",          "Wnęka płuca"),
    "547": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "548": ("ANA-CZA", "Układ ruchu głowy i szyi", "Podniebienie kostne"),
    "549": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "550": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka podżuchwowa"),
    "551": ("ANA-NAC", "Topografia głowy i szyi",  "Mięśnie pochyłe"),
    "552": ("ANA-TUL", "Topografia tułowia",       "Przewód piersiowy"),
    "553": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "554": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot trzewny"),
    "555": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Śródmózgowie"),
    "556": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "557": ("ANA-NER", "Obwodowy układ nerwowy",   "Mięsień dwubrzuścowy"),
    "558": ("ANA-TRZ", "Układ krążenia",           "Ściana serca"),
    "559": ("ANA-MIE", "Układ ruchu głowy i szyi", "Chrząstki krtani"),
    "560": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica tarczowa"),
    "561": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Opony rdzenia kręgowego"),
    "562": ("ANA-CZA", "Układ ruchu głowy i szyi", "Szwy czaszki"),
    "563": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "564": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot ramienny"),
    "565": ("ANA-TRZ", "Układ oddechowy",          "Tchawica"),
    "566": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Drogi wstępujące"),
    "567": ("ANA-KON", "Układ ruchu kończyn",      "Staw łokciowy"),
    "568": ("ANA-NAC", "Topografia głowy i szyi",  "Przytarczyce"),
    "569": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Most"),
    "570": ("ANA-TRZ", "Układ krążenia",           "Tętnice wieńcowe"),
    "571": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw przeponowy"),
    "572": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw twarzowy (VII)"),
}

# Stan PO batchu 5
START_OFFSETS = {
    "ANA-CZA": 34,
    "ANA-MIE": 14,
    "ANA-NAC": 28,
    "ANA-NER": 35,
    "ANA-JAM": 6,
    "ANA-OUN": 60,
    "ANA-OBW": 45,
    "ANA-KON": 67,
    "ANA-TUL": 38,
    "ANA-TRZ": 151,
}


def assign_new_ids():
    counters = dict(START_OFFSETS)
    new_ids = {}
    added_per_topic = {t: 0 for t in START_OFFSETS}
    for src_id in sorted(MAPPING.keys()):
        topic_id, _, _ = MAPPING[src_id]
        counters[topic_id] += 1
        added_per_topic[topic_id] += 1
        suffix = topic_id.split("-")[1].lower()
        new_ids[src_id] = f"ana-{suffix}-{counters[topic_id]:03d}"
    return new_ids, added_per_topic, counters


def parse_questions(content: str) -> list:
    blocks = content.split("\n---\n")
    questions = []
    for block in blocks:
        block = block.strip()
        if not block or "RAPORT" in block.upper():
            continue
        # Fix preambuły
        if not block.startswith("ID:"):
            m = re.search(r"^ID:\s*ANAT", block, re.MULTILINE)
            if m:
                block = block[m.start():]
            else:
                continue

        q = {}
        options = []
        wyjasnienie_lines = []
        flaga = ""
        in_wyjasnienie = False
        for line in block.split("\n"):
            if line.startswith("ID:"):
                q["src_id"] = line[3:].strip().split("-")[-1]
            elif line.startswith(("BATCH:", "TEMAT_NR:", "TEMAT:", "PODTEMAT:")):
                pass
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
                flaga = line[len("FLAGA:"):].strip()
            else:
                if in_wyjasnienie:
                    wyjasnienie_lines.append(line)
        q["options"] = options
        q["explanation_raw"] = "\n".join(wyjasnienie_lines).rstrip()
        q["flaga"] = flaga
        if "src_id" in q and "text" in q:
            questions.append(q)
    return questions


def esc(s: str) -> str:
    return s.replace("'", "''")


def generate_sql(questions, new_ids, added_per_topic, counters):
    sql = []
    sql.append("-- ============================================================")
    sql.append("-- BATCH: e_anat_2023/2  ·  stoma-anatomia")
    sql.append("-- Source: ANAT-e2023-2.txt (Termin II 22/23, UMS Zabrze)")
    sql.append("-- Date:   2026-05-17")
    sql.append("-- Count:  94 pytania (ID ANAT-e2023-2-479 do 572)")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")
    sql.append("INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES")
    sql.append("  ('ANA-OUN', 'stoma-anatomia', 'Ośrodkowy układ nerwowy',     6, 0),")
    sql.append("  ('ANA-OBW', 'stoma-anatomia', 'Nerwy obwodowe i sploty',     7, 0),")
    sql.append("  ('ANA-KON', 'stoma-anatomia', 'Anatomia kończyn',            8, 0),")
    sql.append("  ('ANA-TUL', 'stoma-anatomia', 'Anatomia tułowia',            9, 0),")
    sql.append("  ('ANA-TRZ', 'stoma-anatomia', 'Trzewia (serce, płuca, jelita, układ moczowo-płciowy)', 10, 0)")
    sql.append("ON CONFLICT (id) DO NOTHING;")
    sql.append("")
    sql.append("INSERT INTO public.questions")
    sql.append("  (id, topic_id, text, options, correct_option_id, explanation,")
    sql.append("   source_exam, source_code, theme_label, subtheme_label, batch_label)")
    sql.append("VALUES")
    sql.append("")

    rows = []
    for q in questions:
        src_id = q["src_id"]
        if src_id not in MAPPING:
            print(f"!!! BRAK MAPOWANIA dla {src_id}")
            continue
        topic_id, theme_label, subtheme_label = MAPPING[src_id]
        new_id = new_ids[src_id]
        opts_json = json.dumps(
            [{"id": o["id"], "text": o["text"]} for o in q["options"]],
            ensure_ascii=False
        )
        source_exam = "Egzamin Anatomia, Termin II 22/23 (UMS Zabrze)"
        source_code = f"ANAT-e2023-2-{src_id}"
        batch_label = "e_anat_2023/2"
        row = (
            f"('{new_id}', '{topic_id}',\n"
            f" '{esc(q['text'])}',\n"
            f" '{esc(opts_json)}'::jsonb,\n"
            f" '{q['correct']}',\n"
            f" '{esc(q['explanation_raw'])}',\n"
            f" '{esc(source_exam)}', '{source_code}',\n"
            f" '{esc(theme_label)}', '{esc(subtheme_label)}', '{batch_label}')"
        )
        rows.append(row)

    sql.append(",\n\n".join(rows))
    sql.append(";")
    sql.append("")
    sql.append("UPDATE public.topics t")
    sql.append("   SET question_count = sub.cnt")
    sql.append("  FROM (")
    sql.append("    SELECT topic_id, COUNT(*) AS cnt")
    sql.append("      FROM public.questions")
    sql.append("     WHERE topic_id IN ('ANA-CZA','ANA-MIE','ANA-NAC','ANA-NER','ANA-JAM',")
    sql.append("                        'ANA-OUN','ANA-OBW','ANA-KON','ANA-TUL','ANA-TRZ')")
    sql.append("     GROUP BY topic_id")
    sql.append("  ) sub")
    sql.append(" WHERE t.id = sub.topic_id;")
    sql.append("")
    sql.append("COMMIT;")
    sql.append("")
    sql.append("-- ============================================================")
    sql.append("-- DODANE W BATCHU 6")
    sql.append("-- ============================================================")
    for topic in sorted(added_per_topic.keys()):
        sql.append(f"--   {topic}: +{added_per_topic[topic]:>2} (po batchu 6: {counters[topic]:>3})")
    sql.append(f"--   RAZEM:  +{sum(added_per_topic.values()):>2} (laczne po 6 batchach: {sum(counters.values()):>3})")
    sql.append("")
    return "\n".join(sql)


def main():
    content = SRC.read_text(encoding="utf-8")
    questions = parse_questions(content)
    print(f"Sparsowano: {len(questions)} pytan")

    src_ids = {q["src_id"] for q in questions}
    map_ids = set(MAPPING.keys())
    if src_ids - map_ids:
        print(f"!!! BRAK MAPOWANIA: {sorted(src_ids - map_ids)}")
    if map_ids - src_ids:
        print(f"!!! BRAK PYTANIA dla MAPOWANIA: {sorted(map_ids - src_ids)}")

    for q in questions:
        if len(q["options"]) != 5:
            print(f"!!! {q['src_id']}: {len(q['options'])} opcji")

    new_ids, added_per_topic, counters = assign_new_ids()
    sql = generate_sql(questions, new_ids, added_per_topic, counters)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(sql, encoding="utf-8")
    print(f"\nZapisano: {OUT}")
    print(f"Rozmiar: {OUT.stat().st_size:,} B")
    print(f"\nDodano w batchu 6:")
    for topic in sorted(added_per_topic.keys()):
        print(f"  {topic}: +{added_per_topic[topic]:>2} (lacznie: {counters[topic]:>3})")
    print(f"  RAZEM: +{sum(added_per_topic.values())} (lacznie: {sum(counters.values())})")


if __name__ == "__main__":
    main()
