#!/usr/bin/env python3
"""
Batch 7 — ANAT-e2022-1, Termin I 21/22, 99 pytań (ID 573-671).
batch_label = e_anat_2022/1
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2022-1.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2022-1_batch.sql")

MAPPING = {
    "573": ("ANA-TUL", "Topografia tułowia",       "Klatka piersiowa"),
    "574": ("ANA-TRZ", "Układ pokarmowy",          "Dwunastnica"),
    "575": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
    "576": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Móżdżek"),
    "577": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw strzałkowy"),
    "578": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "579": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot sercowy"),
    "580": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "581": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Dół równoległoboczny"),
    "582": ("ANA-TRZ", "Układ krążenia",           "Aorta brzuszna"),
    "583": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Embriologia OUN"),
    "584": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "585": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "586": ("ANA-TRZ", "Układ moczowo-płciowy",    "Pęcherz moczowy"),
    "587": ("ANA-TRZ", "Układ krążenia",           "Tętnice wieńcowe"),
    "588": ("ANA-KON", "Topografia kończyn",       "Tętnica udowa"),
    "589": ("ANA-TRZ", "Układ pokarmowy",          "Wątroba"),
    "590": ("ANA-TRZ", "Układ oddechowy",          "Tchawica"),
    "591": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "592": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Móżdżek"),
    "593": ("ANA-KON", "Układ ruchu kończyn",      "Staw skokowy"),
    "594": ("ANA-TRZ", "Układ oddechowy",          "Wnęka płuca"),
    "595": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "596": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw mięśniowo-skórny"),
    "597": ("ANA-TRZ", "Układ moczowo-płciowy",    "Tętnica biodrowa wewnętrzna"),
    "598": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
    "599": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "600": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "601": ("ANA-CZA", "Topografia głowy i szyi",  "Jama nosowa"),
    "602": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw podjęzykowy (XII)"),
    "603": ("ANA-KON", "Topografia kończyn",       "Gęsia stopka"),
    "604": ("ANA-OBW", "Obwodowy układ nerwowy",   "Pętla szyjna"),
    "605": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Kora ruchowa"),
    "606": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "607": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw językowy"),
    "608": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw krtaniowy górny"),
    "609": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerwy międzyżebrowe"),
    "610": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw przeponowy"),
    "611": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerwy gałkoruchowe (III, IV, VI)"),
    "612": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Opony rdzenia kręgowego"),
    "613": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "614": ("ANA-TRZ", "Układ krążenia",           "Serce - topografia"),
    "615": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komórki nerwowe"),
    "616": ("ANA-TUL", "Topografia tułowia",       "Jama brzuszna"),
    "617": ("ANA-KON", "Topografia kończyn",       "Kanał kostki przyśrodkowej"),
    "618": ("ANA-CZA", "Topografia głowy i szyi",  "Jama nosowa"),
    "619": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Drogi wstępujące"),
    "620": ("ANA-CZA", "Topografia głowy i szyi",  "Otwory podstawy czaszki"),
    "621": ("ANA-TUL", "Układ oddechowy",          "Przepona"),
    "622": ("ANA-TRZ", "Układ pokarmowy",          "Przełyk"),
    "623": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Rdzeń kręgowy"),
    "624": ("ANA-TRZ", "Układ oddechowy",          "Tchawica"),
    "625": ("ANA-TRZ", "Układ krążenia",           "Serce - topografia"),
    "626": ("ANA-TUL", "Topografia tułowia",       "Miednica"),
    "627": ("ANA-NAC", "Topografia głowy i szyi",  "Mięsień dwubrzuścowy"),
    "628": ("ANA-TRZ", "Układ krążenia",           "Serce - topografia"),
    "629": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Sklepienie (fornix)"),
    "630": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka podżuchwowa"),
    "631": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka przyuszna"),
    "632": ("ANA-JAM", "Topografia głowy i szyi",  "Ślinianka przyuszna"),
    "633": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot szyjny"),
    "634": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot trzewny"),
    "635": ("ANA-TRZ", "Układ krążenia",           "Żyła główna dolna"),
    "636": ("ANA-MIE", "Układ ruchu głowy i szyi", "Chrząstki i stawy krtani"),
    "637": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "638": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica tarczowa"),
    "639": ("ANA-KON", "Układ krążenia",           "Tętnice ręki"),
    "640": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica kręgowa"),
    "641": ("ANA-TRZ", "Układ oddechowy",          "Tętnice płucne"),
    "642": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica szyjna wspólna"),
    "643": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Dół równoległoboczny"),
    "644": ("ANA-KON", "Topografia kończyn",       "Jama pachowa"),
    "645": ("ANA-TRZ", "Układ krążenia",           "Krążenie wrotne"),
    "646": ("ANA-NAC", "Topografia głowy i szyi",  "Krtań — unaczynienie"),
    "647": ("ANA-OBW", "Obwodowy układ nerwowy",   "Układ przywspółczulny"),
    "648": ("ANA-KON", "Topografia kończyn",       "Bark"),
    "649": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "650": ("ANA-NAC", "Topografia głowy i szyi",  "Trójkąty szyi"),
    "651": ("ANA-CZA", "Topografia głowy i szyi",  "Zatoki przynosowe"),
    "652": ("ANA-TRZ", "Układ pokarmowy",          "Odbytnica"),
    "653": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw promieniowy"),
    "654": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw twarzowy (VII)"),
    "655": ("ANA-NAC", "Topografia głowy i szyi",  "Mięśnie pochyłe"),
    "656": ("ANA-TRZ", "Układ oddechowy",          "Tętnice oskrzelowe"),
    "657": ("ANA-TUL", "Topografia tułowia",       "Węzły chłonne"),
    "658": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "659": ("ANA-KON", "Układ krążenia",           "Żyła odstrzałkowa"),
    "660": ("ANA-MIE", "Układ ruchu głowy i szyi", "Chrząstki krtani"),
    "661": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Śródmózgowie"),
    "662": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot sercowy"),
    "663": ("ANA-TRZ", "Układ oddechowy",          "Płuca - topografia"),
    "664": ("ANA-NER", "Obwodowy układ nerwowy",   "Zwój skrzydłowo-podniebienny"),
    "665": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Rdzeń kręgowy"),
    "666": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "667": ("ANA-TUL", "Topografia tułowia",       "Żyła nieparzysta"),
    "668": ("ANA-KON", "Układ krążenia",           "Żyła odstrzałkowa"),
    "669": ("ANA-NAC", "Topografia głowy i szyi",  "Żyła szyjna zewnętrzna"),
    "670": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Żyły mózgu"),
    "671": ("ANA-TRZ", "Układ krążenia",           "Aorta"),
}

# Stan PO batchu 6
START_OFFSETS = {
    "ANA-CZA": 38, "ANA-MIE": 17, "ANA-NAC": 34, "ANA-NER": 42, "ANA-JAM": 8,
    "ANA-OUN": 71, "ANA-OBW": 56, "ANA-KON": 79, "ANA-TUL": 44, "ANA-TRZ": 183,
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


def parse_questions(content):
    blocks = content.split("\n---\n")
    questions = []
    for block in blocks:
        block = block.strip()
        if not block or "RAPORT" in block.upper(): continue
        if not block.startswith("ID:"):
            m = re.search(r"^ID:\s*ANAT", block, re.MULTILINE)
            if m: block = block[m.start():]
            else: continue
        q = {}
        options = []
        wyjasnienie_lines = []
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
                if rest: wyjasnienie_lines.append(rest)
            elif line.startswith("FLAGA:"):
                in_wyjasnienie = False
            else:
                if in_wyjasnienie: wyjasnienie_lines.append(line)
        q["options"] = options
        q["explanation_raw"] = "\n".join(wyjasnienie_lines).rstrip()
        if "src_id" in q and "text" in q:
            questions.append(q)
    return questions


def esc(s): return s.replace("'", "''")


def generate_sql(questions, new_ids, added_per_topic, counters):
    sql = []
    sql.append("-- ============================================================")
    sql.append("-- BATCH: e_anat_2022/1  ·  stoma-anatomia")
    sql.append("-- Source: ANAT-e2022-1.txt (Termin I 21/22, UMS Zabrze)")
    sql.append("-- Date:   2026-05-17")
    sql.append("-- Count:  99 pytan (ID ANAT-e2022-1-573 do 671)")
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
        topic_id, theme, subtheme = MAPPING[src_id]
        new_id = new_ids[src_id]
        opts_json = json.dumps([{"id": o["id"], "text": o["text"]} for o in q["options"]], ensure_ascii=False)
        row = (
            f"('{new_id}', '{topic_id}',\n"
            f" '{esc(q['text'])}',\n"
            f" '{esc(opts_json)}'::jsonb,\n"
            f" '{q['correct']}',\n"
            f" '{esc(q['explanation_raw'])}',\n"
            f" 'Egzamin Anatomia, Termin I 21/22 (UMS Zabrze)', 'ANAT-e2022-1-{src_id}',\n"
            f" '{esc(theme)}', '{esc(subtheme)}', 'e_anat_2022/1')"
        )
        rows.append(row)
    sql.append(",\n\n".join(rows))
    sql.append(";")
    sql.append("")
    sql.append("UPDATE public.topics t")
    sql.append("   SET question_count = sub.cnt")
    sql.append("  FROM (")
    sql.append("    SELECT topic_id, COUNT(*) AS cnt FROM public.questions")
    sql.append("     WHERE topic_id IN ('ANA-CZA','ANA-MIE','ANA-NAC','ANA-NER','ANA-JAM',")
    sql.append("                        'ANA-OUN','ANA-OBW','ANA-KON','ANA-TUL','ANA-TRZ')")
    sql.append("     GROUP BY topic_id) sub")
    sql.append(" WHERE t.id = sub.topic_id;")
    sql.append("")
    sql.append("COMMIT;")
    sql.append("")
    sql.append("-- DODANE W BATCHU 7")
    for topic in sorted(added_per_topic.keys()):
        sql.append(f"--   {topic}: +{added_per_topic[topic]:>2} (po batchu 7: {counters[topic]:>3})")
    sql.append(f"--   RAZEM:  +{sum(added_per_topic.values()):>2} (laczne po 7 batchach: {sum(counters.values()):>3})")
    return "\n".join(sql)


def main():
    content = SRC.read_text(encoding="utf-8")
    questions = parse_questions(content)
    print(f"Sparsowano: {len(questions)} pytan")

    src_ids = {q["src_id"] for q in questions}
    if src_ids - set(MAPPING): print(f"!!! BRAK MAPOWANIA: {sorted(src_ids - set(MAPPING))}")
    if set(MAPPING) - src_ids: print(f"!!! BRAK PYTANIA: {sorted(set(MAPPING) - src_ids)}")
    for q in questions:
        if len(q["options"]) != 5:
            print(f"!!! {q['src_id']}: {len(q['options'])} opcji")

    new_ids, added, counters = assign_new_ids()
    sql = generate_sql(questions, new_ids, added, counters)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(sql, encoding="utf-8")
    print(f"\nZapisano: {OUT}")
    print(f"Rozmiar: {OUT.stat().st_size:,} B")
    print(f"\nDodano w batchu 7:")
    for topic in sorted(added.keys()):
        print(f"  {topic}: +{added[topic]:>2} (lacznie: {counters[topic]:>3})")
    print(f"  RAZEM: +{sum(added.values())} (lacznie: {sum(counters.values())})")


if __name__ == "__main__":
    main()
