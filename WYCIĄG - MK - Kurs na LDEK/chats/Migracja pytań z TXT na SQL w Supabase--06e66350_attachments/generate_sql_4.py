#!/usr/bin/env python3
"""
Konwerter pytań ANAT-e2024-2 z TXT na SQL.

Batch 4 — Termin II 23/24, 97 pytań (ID 289-385).
batch_label = e_anat_2024/2
Kontynuacja numeracji od stanu po batchu 3.
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2024-2.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2024-2_batch.sql")

MAPPING = {
    "289": ("ANA-TUL", "Układ ruchu tułowia",      "Miednica"),
    "290": ("ANA-TRZ", "Układ pokarmowy",          "Dwunastnica"),
    "291": ("ANA-TUL", "Układ ruchu tułowia",      "Kanał pachwinowy"),
    "292": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw okoruchowy (III)"),
    "293": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw strzałkowy"),
    "294": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "295": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw błędny (X)"),
    "296": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Jądra nerwów czaszkowych"),
    "297": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komora trzecia"),
    "298": ("ANA-TRZ", "Układ pokarmowy",          "Aorta brzuszna"),
    "299": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Istota biała mózgu"),
    "300": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "301": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "302": ("ANA-TRZ", "Układ krążenia",           "Tętnice wieńcowe"),
    "303": ("ANA-KON", "Topografia kończyn",       "Tętnica podkolanowa"),
    "304": ("ANA-TUL", "Topografia tułowia",       "Śródpiersie tylne"),
    "305": ("ANA-KON", "Układ ruchu kończyn",      "Kości stępu"),
    "306": ("ANA-TUL", "Układ ruchu tułowia",      "Kręgosłup"),
    "307": ("ANA-KON", "Topografia kończyn",       "Dół podkolanowy"),
    "308": ("ANA-TRZ", "Układ moczowo-płciowy",    "Kanał pachwinowy"),
    "309": ("ANA-TUL", "Topografia tułowia",       "Śródpiersie"),
    "310": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw szczękowy (V2)"),
    "311": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw twarzowy (VII)"),
    "312": ("ANA-KON", "Topografia kończyn",       "Kolec biodrowy"),
    "313": ("ANA-NER", "Obwodowy układ nerwowy",   "Mięsień dwubrzuścowy"),
    "314": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Kora ruchowa"),
    "315": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "316": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw krtaniowy wsteczny"),
    "317": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw przeponowy"),
    "318": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw podjęzykowy (XII)"),
    "319": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Opony rdzenia kręgowego"),
    "320": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "321": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "322": ("ANA-TRZ", "Układ pokarmowy",          "Torba sieciowa"),
    "323": ("ANA-KON", "Topografia kończyn",       "Kanał kostki przyśrodkowej"),
    "324": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa żeńska"),
    "325": ("ANA-TRZ", "Układ pokarmowy",          "Jelito grube"),
    "326": ("ANA-CZA", "Topografia głowy i szyi",  "Otwory podstawy czaszki"),
    "327": ("ANA-TUL", "Układ oddechowy",          "Przepona"),
    "328": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Rdzeń kręgowy"),
    "329": ("ANA-CZA", "Topografia głowy i szyi",  "Jama nosowa"),
    "330": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot krzyżowy"),
    "331": ("ANA-TRZ", "Układ krążenia",           "Szkielet serca"),
    "332": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "333": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Przegroda przezroczysta"),
    "334": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka podżuchwowa"),
    "335": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot szyjny"),
    "336": ("ANA-TRZ", "Układ pokarmowy",          "Wyrostek robaczkowy"),
    "337": ("ANA-TRZ", "Układ moczowo-płciowy",    "Żyła nerkowa"),
    "338": ("ANA-MIE", "Układ ruchu głowy i szyi", "Chrząstki i stawy krtani"),
    "339": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "340": ("ANA-NAC", "Topografia głowy i szyi",  "Tarczyca"),
    "341": ("ANA-KON", "Układ krążenia",           "Tętnice ręki"),
    "342": ("ANA-TRZ", "Układ krążenia",           "Tętnica piersiowa wewnętrzna"),
    "343": ("ANA-TRZ", "Układ oddechowy",          "Tętnice płucne"),
    "344": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica twarzowa"),
    "345": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Most"),
    "346": ("ANA-NAC", "Topografia głowy i szyi",  "Mięśnie pochyłe"),
    "347": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nadnercza"),
    "348": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "349": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw promieniowy"),
    "350": ("ANA-TRZ", "Układ oddechowy",          "Wnęka płuca"),
    "351": ("ANA-TRZ", "Układ krążenia",           "Osierdzie"),
    "352": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "353": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Śródmózgowie"),
    "354": ("ANA-NER", "Obwodowy układ nerwowy",   "Zwój rzęskowy"),
    "355": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "356": ("ANA-TUL", "Topografia tułowia",       "Żyła nieparzysta"),
    "357": ("ANA-KON", "Układ krążenia",           "Żyły powierzchowne kończyny dolnej"),
    "358": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Zatoki żylne mózgu"),
    "359": ("ANA-CZA", "Topografia głowy i szyi",  "Zatoki przynosowe"),
    "360": ("ANA-TRZ", "Układ krążenia",           "Krążenie płodowe"),
    "361": ("ANA-KON", "Układ ruchu kończyn",      "Staw biodrowy"),
    "362": ("ANA-KON", "Układ ruchu kończyn",      "Staw łokciowy"),
    "363": ("ANA-CZA", "Układ ruchu głowy i szyi", "Szwy czaszki"),
    "364": ("ANA-CZA", "Układ ruchu głowy i szyi", "Kość skroniowa"),
    "365": ("ANA-CZA", "Układ ruchu głowy i szyi", "Podniebienie kostne"),
    "366": ("ANA-KON", "Układ ruchu kończyn",      "Mięsień dwugłowy uda"),
    "367": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "368": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "369": ("ANA-TRZ", "Układ moczowo-płciowy",    "Wzgórek nasienny"),
    "370": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "371": ("ANA-KON", "Układ ruchu kończyn",      "Szkielet kończyny górnej"),
    "372": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw pośrodkowy"),
    "373": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw zasłonowy"),
    "374": ("ANA-TRZ", "Układ krążenia",           "Krążenie płodowe"),
    "375": ("ANA-TRZ", "Układ oddechowy",          "Segmenty płuca"),
    "376": ("ANA-TRZ", "Układ oddechowy",          "Płuca - rzutowanie"),
    "377": ("ANA-TRZ", "Układ moczowo-płciowy",    "Prącie"),
    "378": ("ANA-TRZ", "Układ moczowo-płciowy",    "Macica"),
    "379": ("ANA-TRZ", "Układ pokarmowy",          "Trzustka"),
    "380": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnice jamy nosowej"),
    "381": ("ANA-TRZ", "Układ oddechowy",          "Oskrzela główne"),
    "382": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "383": ("ANA-TRZ", "Układ moczowo-płciowy",    "Powrózek nasienny"),
    "384": ("ANA-KON", "Układ ruchu kończyn",      "Staw kolanowy"),
    "385": ("ANA-KON", "Topografia kończyn",       "Kanał nadgarstka"),
}

# Stan PO batchu 3
START_OFFSETS = {
    "ANA-CZA": 24,
    "ANA-MIE": 9,
    "ANA-NAC": 16,
    "ANA-NER": 20,
    "ANA-JAM": 2,
    "ANA-OUN": 38,
    "ANA-OBW": 26,
    "ANA-KON": 45,
    "ANA-TUL": 24,
    "ANA-TRZ": 84,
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
        if not block or not block.startswith("ID:"):
            continue
        if "RAPORT" in block.upper():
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
    sql.append("-- BATCH: e_anat_2024/2  ·  stoma-anatomia")
    sql.append("-- Source: ANAT-e2024-2.txt (Egzamin Anatomia, Termin II 23/24, UMS Zabrze)")
    sql.append("-- Date:   2026-05-17")
    sql.append("-- Count:  97 pytan (ID ANAT-e2024-2-289 do 385)")
    sql.append("-- Format: explanation z markdown (bold/italic/listy)")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")
    sql.append("-- A) Safety net na dodatkowe topiki")
    sql.append("INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES")
    sql.append("  ('ANA-OUN', 'stoma-anatomia', 'Ośrodkowy układ nerwowy',     6, 0),")
    sql.append("  ('ANA-OBW', 'stoma-anatomia', 'Nerwy obwodowe i sploty',     7, 0),")
    sql.append("  ('ANA-KON', 'stoma-anatomia', 'Anatomia kończyn',            8, 0),")
    sql.append("  ('ANA-TUL', 'stoma-anatomia', 'Anatomia tułowia',            9, 0),")
    sql.append("  ('ANA-TRZ', 'stoma-anatomia', 'Trzewia (serce, płuca, jelita, układ moczowo-płciowy)', 10, 0)")
    sql.append("ON CONFLICT (id) DO NOTHING;")
    sql.append("")
    sql.append("-- B) Pytania (97 sztuk)")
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
        source_exam = "Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)"
        source_code = f"ANAT-e2024-2-{src_id}"
        batch_label = "e_anat_2024/2"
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
    sql.append("-- C) Synchronizacja question_count")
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
    sql.append("-- DODANE W TYM BATCHU PER TOPIC")
    sql.append("-- ============================================================")
    for topic in sorted(added_per_topic.keys()):
        sql.append(f"--   {topic}: +{added_per_topic[topic]:>2} (po batchu 4: {counters[topic]:>3})")
    sql.append(f"--   RAZEM:  +{sum(added_per_topic.values()):>2} (laczne po 4 batchach: {sum(counters.values()):>3})")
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
    print(f"\nDodano w batchu 4:")
    for topic in sorted(added_per_topic.keys()):
        print(f"  {topic}: +{added_per_topic[topic]:>2} (lacznie: {counters[topic]:>3})")
    print(f"  RAZEM: +{sum(added_per_topic.values())} (lacznie: {sum(counters.values())})")


if __name__ == "__main__":
    main()
