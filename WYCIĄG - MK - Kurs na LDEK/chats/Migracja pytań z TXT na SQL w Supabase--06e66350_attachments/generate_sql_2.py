#!/usr/bin/env python3
"""
Konwerter pytań ANAT-e2025-2 z TXT na SQL dla Supabase (Kurs na LDEK).

Różnice vs batch 1:
- markdown w wyjaśnieniach ZOSTAJE (bold, italic, listy)
- numeracja kontynuuje od stanu po batchu 1
- batch_label = e_anat_2025/2
- topiki już istnieją (nie tworzymy), ale dla idempotentności
  zostawiamy ON CONFLICT DO NOTHING jako safety net
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2025-2.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2025-2_batch.sql")

# =============================================================================
# 1) MAPOWANIE pytanie_source_id -> (topic_id, theme_label, subtheme_label)
# =============================================================================
MAPPING = {
    "096": ("ANA-TRZ", "Układ krążenia",           "Szkielet serca"),
    "097": ("ANA-TRZ", "Układ krążenia",           "Układ bodźcoprzewodzący"),
    "098": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Przegroda przezroczysta"),
    "099": ("ANA-TRZ", "Układ krążenia",           "Zastawki serca"),
    "100": ("ANA-KON", "Układ krążenia",           "Żyła odstrzałkowa"),
    "101": ("ANA-NAC", "Topografia głowy i szyi",  "Żyła twarzowa"),
    "102": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot szyjny"),
    "103": ("ANA-TRZ", "Układ pokarmowy",          "Wyrostek robaczkowy"),
    "104": ("ANA-TRZ", "Układ moczowo-płciowy",    "Żyły jądrowe"),
    "105": ("ANA-CZA", "Topografia głowy i szyi",  "Dół skrzydłowo-podniebienny"),
    "106": ("ANA-TRZ", "Układ pokarmowy",          "Torba sieciowa"),
    "107": ("ANA-KON", "Topografia kończyn",       "Kanał kostki przyśrodkowej"),
    "108": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa żeńska"),
    "109": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw trójdzielny (V)"),
    "110": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw trójdzielny (V)"),
    "111": ("ANA-TUL", "Układ oddechowy",          "Przepona"),
    "112": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot przełykowy"),
    "113": ("ANA-CZA", "Układ ruchu głowy i szyi", "Kość klinowa"),
    "114": ("ANA-CZA", "Topografia głowy i szyi",  "Jama nosowa"),
    "115": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot lędźwiowy"),
    "116": ("ANA-TUL", "Topografia tułowia",       "Żyła nieparzysta"),
    "117": ("ANA-KON", "Topografia kończyn",       "Żyły powierzchowne ramienia"),
    "118": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Zatoki żylne mózgu"),
    "119": ("ANA-CZA", "Topografia głowy i szyi",  "Drogi łzowe"),
    "120": ("ANA-TRZ", "Układ krążenia",           "Krążenie płodowe"),
    "121": ("ANA-KON", "Układ ruchu kończyn",      "Staw biodrowy"),
    "122": ("ANA-KON", "Układ ruchu kończyn",      "Staw łokciowy"),
    "123": ("ANA-CZA", "Układ ruchu głowy i szyi", "Szwy czaszki"),
    "124": ("ANA-CZA", "Układ ruchu głowy i szyi", "Kość skroniowa"),
    "125": ("ANA-CZA", "Układ ruchu głowy i szyi", "Podniebienie kostne"),
    "126": ("ANA-TUL", "Układ ruchu tułowia",      "Miednica"),
    "127": ("ANA-TUL", "Układ ruchu tułowia",      "Spojenie łonowe"),
    "128": ("ANA-TUL", "Układ ruchu tułowia",      "Pochewka m. prostego brzucha"),
    "129": ("ANA-TUL", "Układ ruchu tułowia",      "Kanał pachwinowy"),
    "130": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
    "131": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerwy pośladkowe"),
    "132": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "133": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw błędny (X)"),
    "134": ("ANA-KON", "Topografia kończyn",       "Kanał nadgarstka"),
    "135": ("ANA-KON", "Topografia kończyn",       "Dół łokciowy"),
    "136": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "137": ("ANA-NAC", "Topografia głowy i szyi",  "Tarczyca"),
    "138": ("ANA-KON", "Układ krążenia",           "Tętnice ręki"),
    "139": ("ANA-TRZ", "Układ krążenia",           "Tętnica piersiowa wewnętrzna"),
    "140": ("ANA-TRZ", "Układ oddechowy",          "Tętnice płucne"),
    "141": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica szczękowa"),
    "142": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Most"),
    "143": ("ANA-NAC", "Topografia głowy i szyi",  "Mięśnie pochyłe"),
    "144": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nadnercza"),
    "145": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "146": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Kora ruchowa"),
    "147": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "148": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw językowo-gardłowy (IX)"),
    "149": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw krtaniowy wsteczny"),
    "150": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerwy międzyżebrowe"),
    "151": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw przeponowy"),
    "152": ("ANA-NER", "Obwodowy układ nerwowy",   "Zwój uszny"),
    "153": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Opony rdzenia kręgowego"),
    "154": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "155": ("ANA-TRZ", "Układ krążenia",           "Przedsionek prawy"),
    "156": ("ANA-KON", "Układ ruchu kończyn",      "Mięsień dwugłowy uda"),
    "157": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "158": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "159": ("ANA-TRZ", "Układ moczowo-płciowy",    "Wzgórek nasienny"),
    "160": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "161": ("ANA-KON", "Układ ruchu kończyn",      "Kości stopy"),
    "162": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw promieniowy"),
    "163": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw zasłonowy"),
    "164": ("ANA-NAC", "Topografia głowy i szyi",  "Trójkąt tętnicy szyjnej"),
    "165": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw łokciowy"),
    "166": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "167": ("ANA-NER", "Obwodowy układ nerwowy",   "Splot bębenkowy"),
    "168": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "169": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "170": ("ANA-TRZ", "Układ krążenia",           "Żyły serca"),
    "171": ("ANA-KON", "Topografia kończyn",       "Tętnica podkolanowa"),
    "172": ("ANA-TUL", "Topografia tułowia",       "Przewód piersiowy"),
    "173": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "174": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw dodatkowy (XI)"),
    "175": ("ANA-TUL", "Układ ruchu tułowia",      "Kręgosłup"),
    "176": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw promieniowy"),
    "177": ("ANA-TRZ", "Układ oddechowy",          "Wnęka płuca"),
    "178": ("ANA-TRZ", "Układ krążenia",           "Osierdzie"),
    "179": ("ANA-KON", "Układ ruchu kończyn",      "Mięsień trójgłowy ramienia"),
    "180": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "181": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw podjęzykowy (XII)"),
    "182": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Śródmózgowie"),
    "183": ("ANA-TRZ", "Układ pokarmowy",          "Jelito grube"),
    "184": ("ANA-NER", "Obwodowy układ nerwowy",   "Zwój skrzydłowo-podniebienny"),
    "185": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "186": ("ANA-TRZ", "Układ moczowo-płciowy",    "Powrózek nasienny"),
    "187": ("ANA-KON", "Topografia kończyn",       "Dół podkolanowy"),
    "188": ("ANA-TRZ", "Układ moczowo-płciowy",    "Kanał pachwinowy"),
    "189": ("ANA-CZA", "Topografia głowy i szyi",  "Zatoki przynosowe"),
    "190": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica szczękowa"),
    "191": ("ANA-TUL", "Topografia tułowia",       "Śródpiersie"),
    "192": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw szczękowy (V2)"),
    "193": ("ANA-TRZ", "Układ pokarmowy",          "Żołądek"),
    "194": ("ANA-KON", "Układ ruchu kończyn",      "Mięśnie tylne uda"),
    "195": ("ANA-OBW", "Obwodowy układ nerwowy",   "Pętla szyjna"),
}

# =============================================================================
# 2) OFFSETY NUMERACJI — kontynuujemy od stanu PO batchu 1
# =============================================================================
# Batch 1 zakończył (z poprzedniego generatora):
# CZA=8, MIE=4, NAC=6, NER=7, JAM=1, OUN=16, OBW=8, KON=12, TUL=6, TRZ=27
START_OFFSETS = {
    "ANA-CZA": 8,
    "ANA-MIE": 4,
    "ANA-NAC": 6,
    "ANA-NER": 7,
    "ANA-JAM": 1,
    "ANA-OUN": 16,
    "ANA-OBW": 8,
    "ANA-KON": 12,
    "ANA-TUL": 6,
    "ANA-TRZ": 27,
}


def assign_new_ids():
    """Numeruj kontynuując od offsetów po batchu 1."""
    counters = dict(START_OFFSETS)  # kopia
    new_ids = {}
    added_per_topic = {t: 0 for t in START_OFFSETS}
    for src_id in sorted(MAPPING.keys()):
        topic_id, _, _ = MAPPING[src_id]
        counters[topic_id] += 1
        added_per_topic[topic_id] += 1
        suffix = topic_id.split("-")[1].lower()
        new_ids[src_id] = f"ana-{suffix}-{counters[topic_id]:03d}"
    return new_ids, added_per_topic, counters


# =============================================================================
# 3) PARSER PLIKU TXT (taki sam jak w batchu 1)
# =============================================================================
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


# =============================================================================
# 4) ESKEJP DLA SQL — tylko apostrofy. Markdown ZOSTAJE.
# =============================================================================
def esc(s: str) -> str:
    return s.replace("'", "''")


# =============================================================================
# 5) GENERATOR SQL
# =============================================================================
def generate_sql(questions: list, new_ids: dict, added_per_topic: dict, counters: dict) -> str:
    sql = []

    sql.append("-- ============================================================")
    sql.append("-- BATCH: e_anat_2025/2  ·  stoma-anatomia")
    sql.append("-- Source: Termin_2_2025_-_klucz_docx.pdf (Termin II 24/25, UMS Zabrze)")
    sql.append("-- Date:   2026-05-17")
    sql.append("-- Count:  100 pytan (ID ANAT-e2025-2-096 do 195)")
    sql.append("-- Format: explanation z markdown (bold/italic/listy) — renderer obsluguje")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")

    # Topiki juz istnieja (z batcha 1). Safety net na wypadek czystej bazy.
    sql.append("-- ============================================================")
    sql.append("-- A) Safety net: upewnij sie ze 5 nowych topikow z batcha 1 istnieja")
    sql.append("--    (idempotentnie — jesli sa, nic sie nie wydarzy)")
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
    sql.append("-- B) Pytania (100 sztuk)")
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

        # Markdown ZOSTAJE — tylko escape apostrofów
        text_clean = q["text"]
        expl_clean = q["explanation_raw"]

        # Opcje — bez czyszczenia markdownu (gdyby się trafił)
        opts_clean = [{"id": o["id"], "text": o["text"]} for o in q["options"]]
        opts_json = json.dumps(opts_clean, ensure_ascii=False)

        source_exam = "Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)"
        source_code = f"ANAT-e2025-2-{src_id}"
        batch_label = "e_anat_2025/2"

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
        sql.append(f"--   {topic}: +{added:>2} (po batchu 2: {total_after:>3})")
    total_added = sum(added_per_topic.values())
    total_all = sum(counters.values())
    sql.append(f"--   RAZEM:  +{total_added:>2} (laczne po batchach 1+2: {total_all:>3})")
    sql.append("")

    return "\n".join(sql)


# =============================================================================
# MAIN
# =============================================================================
def main():
    content = SRC.read_text(encoding="utf-8")
    questions = parse_questions(content)
    print(f"Sparsowano: {len(questions)} pytan")

    # Sanity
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
    print(f"\nDodano w batchu 2:")
    for topic in sorted(added_per_topic.keys()):
        print(f"  {topic}: +{added_per_topic[topic]:>2} (lacznie po batchu 2: {counters[topic]:>3})")
    print(f"  RAZEM: +{sum(added_per_topic.values())} (lacznie: {sum(counters.values())})")


if __name__ == "__main__":
    main()
