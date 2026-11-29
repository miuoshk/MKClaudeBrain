#!/usr/bin/env python3
"""
Konwerter pytań ANAT-e2023-1 z TXT na SQL.

Batch 5 — Termin I 22/23, 93 pytania (ID 386-478).
batch_label = e_anat_2023/1
Naprawiony parser - radzi sobie z preambułą bez '---' przed pierwszym pytaniem.
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2023-1.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2023-1_batch.sql")

MAPPING = {
    "386": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komora trzecia"),
    "387": ("ANA-NAC", "Topografia głowy i szyi",  "Granice szyi"),
    "388": ("ANA-TRZ", "Układ pokarmowy",          "Drogi żółciowe"),
    "389": ("ANA-TUL", "Topografia tułowia",       "Miednica"),
    "390": ("ANA-TRZ", "Układ pokarmowy",          "Wątroba"),
    "391": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
    "392": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "393": ("ANA-TRZ", "Układ pokarmowy",          "Odbytnica"),
    "394": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Drogi rdzeniowo-móżdżkowe"),
    "395": ("ANA-KON", "Układ ruchu kończyn",      "Staw Choparta"),
    "396": ("ANA-TUL", "Topografia tułowia",       "Przewód piersiowy"),
    "397": ("ANA-TRZ", "Układ moczowo-płciowy",    "Pęcherz moczowy"),
    "398": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw twarzowy (VII)"),
    "399": ("ANA-TRZ", "Układ moczowo-płciowy",    "Przepona moczowo-płciowa"),
    "400": ("ANA-TRZ", "Układ oddechowy",          "Korzeń płuca"),
    "401": ("ANA-NAC", "Topografia głowy i szyi",  "Tarczyca"),
    "402": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot sercowy"),
    "403": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "404": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "405": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Drogi rdzeniowo-móżdżkowe"),
    "406": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "407": ("ANA-TRZ", "Układ krążenia",           "Aorta brzuszna"),
    "408": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw promieniowy"),
    "409": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Embriologia OUN"),
    "410": ("ANA-TRZ", "Układ krążenia",           "Tętnice wieńcowe"),
    "411": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "412": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "413": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "414": ("ANA-NER", "Obwodowy układ nerwowy",   "Mięśnie ucha środkowego"),
    "415": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "416": ("ANA-NER", "Obwodowy układ nerwowy",   "Mięśnie nadgnykowe"),
    "417": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Kora ruchowa"),
    "418": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw językowy"),
    "419": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "420": ("ANA-NAC", "Topografia głowy i szyi",  "Trójkąt podżuchwowy"),
    "421": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "422": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Opony rdzenia kręgowego"),
    "423": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw strzałkowy"),
    "424": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot szyjny"),
    "425": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "426": ("ANA-KON", "Układ ruchu kończyn",      "Mięśnie obręczy biodrowej"),
    "427": ("ANA-CZA", "Topografia głowy i szyi",  "Gałka oczna"),
    "428": ("ANA-OBW", "Obwodowy układ nerwowy",   "Układ przywspółczulny"),
    "429": ("ANA-KON", "Topografia kończyn",       "Kanał kostki przyśrodkowej"),
    "430": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
    "431": ("ANA-CZA", "Topografia głowy i szyi",  "Otwory podstawy czaszki"),
    "432": ("ANA-TUL", "Topografia tułowia",       "Przepona"),
    "433": ("ANA-TRZ", "Układ pokarmowy",          "Przełyk"),
    "434": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Rdzeń kręgowy"),
    "435": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerwy gałkoruchowe (III, IV, VI)"),
    "436": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw przeponowy"),
    "437": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw krtaniowy górny"),
    "438": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot krzyżowy"),
    "439": ("ANA-TRZ", "Układ krążenia",           "Tętnice wieńcowe"),
    "440": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Sklepienie (fornix)"),
    "441": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka podżuchwowa"),
    "442": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka przyuszna"),
    "443": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka przyuszna"),
    "444": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot trzewny"),
    "445": ("ANA-TRZ", "Układ krążenia",           "Żyła główna dolna"),
    "446": ("ANA-MIE", "Układ ruchu głowy i szyi", "Chrząstki i stawy krtani"),
    "447": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "448": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica tarczowa"),
    "449": ("ANA-KON", "Układ krążenia",           "Łuki dłoniowe"),
    "450": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica kręgowa"),
    "451": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Dół równoległoboczny"),
    "452": ("ANA-CZA", "Topografia głowy i szyi",  "Siodło tureckie"),
    "453": ("ANA-TRZ", "Układ moczowo-płciowy",    "Tętnica biodrowa wewnętrzna"),
    "454": ("ANA-TUL", "Topografia tułowia",       "Sutek (gruczoł piersiowy)"),
    "455": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw szczękowy (V2)"),
    "456": ("ANA-TUL", "Topografia tułowia",       "Przewód piersiowy"),
    "457": ("ANA-TUL", "Topografia tułowia",       "Miednica"),
    "458": ("ANA-NAC", "Topografia głowy i szyi",  "Trójkąty szyi"),
    "459": ("ANA-CZA", "Topografia głowy i szyi",  "Zatoki przynosowe"),
    "460": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "461": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw promieniowy"),
    "462": ("ANA-MIE", "Układ ruchu głowy i szyi", "Chrząstki krtani"),
    "463": ("ANA-NAC", "Topografia głowy i szyi",  "Mięśnie pochyłe"),
    "464": ("ANA-TRZ", "Układ oddechowy",          "Tętnice oskrzelowe"),
    "465": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Drogi wstępujące"),
    "466": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "467": ("ANA-KON", "Układ krążenia",           "Żyła odpiszczelowa"),
    "468": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Śródmózgowie"),
    "469": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot sercowy"),
    "470": ("ANA-KON", "Topografia kończyn",       "Tętnica podkolanowa"),
    "471": ("ANA-TUL", "Topografia tułowia",       "Żyła nieparzysta"),
    "472": ("ANA-NER", "Obwodowy układ nerwowy",   "Zwój skrzydłowo-podniebienny"),
    "473": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerwy międzyżebrowe"),
    "474": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "475": ("ANA-KON", "Układ krążenia",           "Żyła odpiszczelowa"),
    "476": ("ANA-NAC", "Topografia głowy i szyi",  "Żyła szyjna wewnętrzna"),
    "477": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Zatoki żylne mózgu"),
    "478": ("ANA-TRZ", "Układ krążenia",           "Aorta"),
}

# Stan PO batchu 4
START_OFFSETS = {
    "ANA-CZA": 30,
    "ANA-MIE": 10,
    "ANA-NAC": 20,
    "ANA-NER": 27,
    "ANA-JAM": 3,
    "ANA-OUN": 48,
    "ANA-OBW": 34,
    "ANA-KON": 58,
    "ANA-TUL": 31,
    "ANA-TRZ": 124,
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
    """NAPRAWIONY parser - radzi sobie z preambułą bez '---' przed pierwszym pytaniem."""
    blocks = content.split("\n---\n")
    questions = []
    for block in blocks:
        block = block.strip()
        if not block:
            continue
        if "RAPORT" in block.upper():
            continue
        # FIX: jeśli blok nie zaczyna się od ID:, znajdź pierwsze "ID: ANAT" w środku
        # i obetnij preambułę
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
    sql.append("-- BATCH: e_anat_2023/1  ·  stoma-anatomia")
    sql.append("-- Source: ANAT-e2023-1.txt (Termin I 22/23, UMS Zabrze)")
    sql.append("-- Date:   2026-05-17")
    sql.append("-- Count:  93 pytania (ID ANAT-e2023-1-386 do 478)")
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
        source_exam = "Egzamin Anatomia, Termin I 22/23 (UMS Zabrze)"
        source_code = f"ANAT-e2023-1-{src_id}"
        batch_label = "e_anat_2023/1"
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
    sql.append("-- DODANE W BATCHU 5")
    sql.append("-- ============================================================")
    for topic in sorted(added_per_topic.keys()):
        sql.append(f"--   {topic}: +{added_per_topic[topic]:>2} (po batchu 5: {counters[topic]:>3})")
    sql.append(f"--   RAZEM:  +{sum(added_per_topic.values()):>2} (laczne po 5 batchach: {sum(counters.values()):>3})")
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
    print(f"\nDodano w batchu 5:")
    for topic in sorted(added_per_topic.keys()):
        print(f"  {topic}: +{added_per_topic[topic]:>2} (lacznie: {counters[topic]:>3})")
    print(f"  RAZEM: +{sum(added_per_topic.values())} (lacznie: {sum(counters.values())})")


if __name__ == "__main__":
    main()
