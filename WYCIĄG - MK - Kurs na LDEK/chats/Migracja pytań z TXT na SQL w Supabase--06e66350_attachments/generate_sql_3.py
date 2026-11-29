#!/usr/bin/env python3
"""
Konwerter pytań ANAT-e2024-1 z TXT na SQL dla Supabase (Kurs na LDEK).

Batch 3 — Termin I 23/24, 93 pytania (ID 196-288).
- markdown w wyjaśnieniach zostaje
- numeracja kontynuuje od stanu po batchu 2
- batch_label = e_anat_2024/1
- wszystkie pytania mają 5 opcji (dystraktorów nie dorabiamy)
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2024-1.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2024-1_batch.sql")

# =============================================================================
# 1) MAPOWANIE pytanie_source_id -> (topic_id, theme_label, subtheme_label)
# =============================================================================
MAPPING = {
    "196": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Torebka wewnętrzna"),
    "197": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Koło Willisa"),
    "198": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Zatoki żylne mózgu"),
    "199": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot ramienny"),
    "200": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw mięśniowo-skórny"),
    "201": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw łokciowy"),
    "202": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw płciowo-udowy"),
    "203": ("ANA-KON", "Układ ruchu kończyn",      "Mięśnie przywodzące uda"),
    "204": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw strzałkowy"),
    "205": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komora boczna"),
    "206": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Rdzeń przedłużony"),
    "207": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Most"),
    "208": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Móżdżek"),
    "209": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Móżdżek"),
    "210": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Śródmózgowie"),
    "211": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Nadwzgórze"),
    "212": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Kora limbiczna"),
    "213": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Ciało migdałowate"),
    "214": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie żwaczowe"),
    "215": ("ANA-TUL", "Układ ruchu tułowia",      "Mięśnie grzbietu"),
    "216": ("ANA-TUL", "Układ oddechowy",          "Przepona"),
    "217": ("ANA-TUL", "Układ ruchu tułowia",      "Pochewka m. prostego brzucha"),
    "218": ("ANA-TUL", "Układ ruchu tułowia",      "Kanał pachwinowy"),
    "219": ("ANA-TRZ", "Układ moczowo-płciowy",    "Kanał pachwinowy"),
    "220": ("ANA-NAC", "Topografia głowy i szyi",  "Powięzie szyi"),
    "221": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie żwaczowe"),
    "222": ("ANA-KON", "Topografia kończyn",       "Jama pachowa"),
    "223": ("ANA-KON", "Układ ruchu kończyn",      "Mięsień trójgłowy ramienia"),
    "224": ("ANA-TUL", "Układ ruchu tułowia",      "Kręg szczytowy (C1)"),
    "225": ("ANA-TUL", "Układ ruchu tułowia",      "Kręgosłup"),
    "226": ("ANA-TUL", "Układ ruchu tułowia",      "Klatka piersiowa"),
    "227": ("ANA-TUL", "Układ ruchu tułowia",      "Mostek"),
    "228": ("ANA-KON", "Układ ruchu kończyn",      "Kości ręki"),
    "229": ("ANA-KON", "Układ ruchu kończyn",      "Staw ramienny"),
    "230": ("ANA-KON", "Układ ruchu kończyn",      "Staw łokciowy"),
    "231": ("ANA-KON", "Układ ruchu kończyn",      "Staw Choparta"),
    "232": ("ANA-CZA", "Układ ruchu głowy i szyi", "Szwy czaszki"),
    "233": ("ANA-CZA", "Układ ruchu głowy i szyi", "Kość klinowa"),
    "234": ("ANA-CZA", "Topografia głowy i szyi",  "Oczodół"),
    "235": ("ANA-CZA", "Topografia głowy i szyi",  "Komórki sitowe"),
    "236": ("ANA-CZA", "Topografia głowy i szyi",  "Otwory podstawy czaszki"),
    "237": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw bloczkowy (IV)"),
    "238": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw szczękowy (V2)"),
    "239": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Jądra nerwów czaszkowych"),
    "240": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw przedsionkowo-ślimakowy (VIII)"),
    "241": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Pień mózgu — nerwy czaszkowe"),
    "242": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "243": ("ANA-OBW", "Obwodowy układ nerwowy",   "Układ przywspółczulny"),
    "244": ("ANA-CZA", "Topografia głowy i szyi",  "Jama bębenkowa"),
    "245": ("ANA-TRZ", "Układ pokarmowy",          "Sieć mniejsza"),
    "246": ("ANA-TRZ", "Układ pokarmowy",          "Torba sieciowa"),
    "247": ("ANA-TUL", "Topografia tułowia",       "Śródpiersie tylne"),
    "248": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięsień skrzydłowy boczny"),
    "249": ("ANA-KON", "Układ ruchu kończyn",      "Mięsień dwugłowy uda"),
    "250": ("ANA-KON", "Topografia kończyn",       "Dół podkolanowy"),
    "251": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "252": ("ANA-CZA", "Topografia głowy i szyi",  "Oczodół"),
    "253": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica szyjna wewnętrzna"),
    "254": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Tętnica podstawna"),
    "255": ("ANA-NAC", "Topografia głowy i szyi",  "Pień tarczowo-szyjny"),
    "256": ("ANA-KON", "Układ krążenia",           "Łuki dłoniowe"),
    "257": ("ANA-KON", "Układ krążenia",           "Łuki dłoniowe"),
    "258": ("ANA-NAC", "Topografia głowy i szyi",  "Kąt żylny"),
    "259": ("ANA-KON", "Topografia kończyn",       "Żyła odpromieniowa"),
    "260": ("ANA-KON", "Układ krążenia",           "Żyła odpiszczelowa"),
    "261": ("ANA-TRZ", "Układ krążenia",           "Szkielet serca"),
    "262": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komora trzecia"),
    "263": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "264": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "265": ("ANA-TRZ", "Układ moczowo-płciowy",    "Powrózek nasienny"),
    "266": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nasieniowód"),
    "267": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "268": ("ANA-TRZ", "Układ moczowo-płciowy",    "Jajowód"),
    "269": ("ANA-TRZ", "Układ moczowo-płciowy",    "Macica"),
    "270": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa żeńska"),
    "271": ("ANA-TRZ", "Układ krążenia",           "Krążenie płodowe"),
    "272": ("ANA-TRZ", "Układ pokarmowy",          "Krezka jelita cienkiego"),
    "273": ("ANA-TRZ", "Układ pokarmowy",          "Wątroba"),
    "274": ("ANA-TRZ", "Układ pokarmowy",          "Drogi żółciowe"),
    "275": ("ANA-TRZ", "Układ pokarmowy",          "Wątroba"),
    "276": ("ANA-TRZ", "Układ pokarmowy",          "Trzustka"),
    "277": ("ANA-TRZ", "Układ pokarmowy",          "Dwunastnica"),
    "278": ("ANA-CZA", "Topografia głowy i szyi",  "Jama nosowa"),
    "279": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "280": ("ANA-TRZ", "Układ oddechowy",          "Korzeń płuca"),
    "281": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "282": ("ANA-KON", "Topografia kończyn",       "Kanał nadgarstka"),
    "283": ("ANA-KON", "Topografia kończyn",       "Gęsia stopka"),
    "284": ("ANA-KON", "Topografia kończyn",       "Kanał udowy"),
    "285": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka przyuszna"),
    "286": ("ANA-TRZ", "Układ pokarmowy",          "Przełyk"),
    "287": ("ANA-KON", "Topografia kończyn",       "Kanał przywodzicieli"),
    "288": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
}

# =============================================================================
# 2) OFFSETY NUMERACJI — stan PO batchu 2
# =============================================================================
# Batch 1 + Batch 2: CZA=16, MIE=5, NAC=12, NER=17, JAM=1, OUN=22, OBW=20, KON=27, TUL=15, TRZ=60
START_OFFSETS = {
    "ANA-CZA": 16,
    "ANA-MIE": 5,
    "ANA-NAC": 12,
    "ANA-NER": 17,
    "ANA-JAM": 1,
    "ANA-OUN": 22,
    "ANA-OBW": 20,
    "ANA-KON": 27,
    "ANA-TUL": 15,
    "ANA-TRZ": 60,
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
        lines = block.split("\n")
        options = []
        wyjasnienie_lines = []
        flaga = ""
        in_wyjasnienie = False

        for line in lines:
            if line.startswith("ID:"):
                q["src_id"] = line[3:].strip().split("-")[-1]
            elif line.startswith("BATCH:") or line.startswith("TEMAT_NR:") \
                    or line.startswith("TEMAT:") or line.startswith("PODTEMAT:"):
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
    sql.append("-- BATCH: e_anat_2024/1  ·  stoma-anatomia")
    sql.append("-- Source: ANAT-e2024-1.txt (Egzamin Anatomia, Termin I 23/24, UMS Zabrze)")
    sql.append("-- Date:   2026-05-17")
    sql.append("-- Count:  93 pytania (ID ANAT-e2024-1-196 do 288)")
    sql.append("-- Format: explanation z markdown (bold/italic/listy)")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")

    sql.append("-- ============================================================")
    sql.append("-- A) Safety net: upewnij sie ze 5 dodatkowych topikow istnieja")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES")
    sql.append("  ('ANA-OUN', 'stoma-anatomia', 'Ośrodkowy układ nerwowy',     6, 0),")
    sql.append("  ('ANA-OBW', 'stoma-anatomia', 'Nerwy obwodowe i sploty',     7, 0),")
    sql.append("  ('ANA-KON', 'stoma-anatomia', 'Anatomia kończyn',            8, 0),")
    sql.append("  ('ANA-TUL', 'stoma-anatomia', 'Anatomia tułowia',            9, 0),")
    sql.append("  ('ANA-TRZ', 'stoma-anatomia', 'Trzewia (serce, płuca, jelita, układ moczowo-płciowy)', 10, 0)")
    sql.append("ON CONFLICT (id) DO NOTHING;")
    sql.append("")

    sql.append("-- ============================================================")
    sql.append("-- B) Pytania (93 sztuk)")
    sql.append("-- ============================================================")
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

        text_clean = q["text"]
        expl_clean = q["explanation_raw"]
        opts_clean = [{"id": o["id"], "text": o["text"]} for o in q["options"]]
        opts_json = json.dumps(opts_clean, ensure_ascii=False)

        source_exam = "Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)"
        source_code = f"ANAT-e2024-1-{src_id}"
        batch_label = "e_anat_2024/1"

        row = (
            f"('{new_id}', '{topic_id}',\n"
            f" '{esc(text_clean)}',\n"
            f" '{esc(opts_json)}'::jsonb,\n"
            f" '{q['correct']}',\n"
            f" '{esc(expl_clean)}',\n"
            f" '{esc(source_exam)}', '{source_code}',\n"
            f" '{esc(theme_label)}', '{esc(subtheme_label)}', '{batch_label}')"
        )
        rows.append(row)

    sql.append(",\n\n".join(rows))
    sql.append(";")
    sql.append("")

    sql.append("-- ============================================================")
    sql.append("-- C) Synchronizacja question_count dla wszystkich 10 topikow")
    sql.append("-- ============================================================")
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
    sql.append("-- DODANE W TYM BATCHU PER TOPIC")
    sql.append("-- ============================================================")
    for topic in sorted(added_per_topic.keys()):
        added = added_per_topic[topic]
        total_after = counters[topic]
        sql.append(f"--   {topic}: +{added:>2} (po batchu 3: {total_after:>3})")
    total_added = sum(added_per_topic.values())
    total_all = sum(counters.values())
    sql.append(f"--   RAZEM:  +{total_added:>2} (laczne po batchach 1+2+3: {total_all:>3})")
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
            print(f"!!! {q['src_id']}: {len(q['options'])} opcji (oczekiwano 5)")

    new_ids, added_per_topic, counters = assign_new_ids()
    sql = generate_sql(questions, new_ids, added_per_topic, counters)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(sql, encoding="utf-8")
    print(f"\nZapisano: {OUT}")
    print(f"Rozmiar: {OUT.stat().st_size:,} B")
    print(f"\nDodano w batchu 3:")
    for topic in sorted(added_per_topic.keys()):
        print(f"  {topic}: +{added_per_topic[topic]:>2} (lacznie po batchu 3: {counters[topic]:>3})")
    print(f"  RAZEM: +{sum(added_per_topic.values())} (lacznie: {sum(counters.values())})")


if __name__ == "__main__":
    main()
