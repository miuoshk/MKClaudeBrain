#!/usr/bin/env python3
"""
Konwerter pytań ANAT-e2025-1 z TXT na SQL dla Supabase (Kurs na LDEK).

Operacje:
1. Parsuje plik TXT (rekordy separowane '---')
2. Mapuje każde pytanie do topic_id (z rozszerzonych 10 topików stoma-anatomia)
3. Dorabia 5tą opcję (E) tam gdzie w źródle są tylko 4 opcje
4. Czyści markdown z wyjaśnień (** *)
5. Eskejpuje apostrofy (' -> '')
6. Generuje SQL: DODANIE 5 nowych topików + 95 INSERTów do questions + UPDATE question_count
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2025-1.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2025-1_batch.sql")

# =============================================================================
# 1) MAPOWANIE pytanie_source_id -> (topic_id, theme_label, subtheme_label)
# =============================================================================
# topic_id z 10 topików (5 starych + 5 nowych dodanych w preambule SQL)
# theme_label DOKŁADNIE z 12-elementowej kontrolowanej listy
# subtheme_label = krótka fraza z wielkiej litery

MAPPING = {
    "001": ("ANA-TRZ", "Układ pokarmowy",          "Przełyk"),
    "002": ("ANA-KON", "Topografia kończyn",       "Żyła odłokciowa"),
    "003": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica szyjna wewnętrzna"),
    "004": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Drogi piramidowe"),
    "005": ("ANA-TRZ", "Układ krążenia",           "Zastawki serca"),
    "006": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw zasłonowy"),
    "007": ("ANA-TRZ", "Układ krążenia",           "Aorta"),
    "008": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięśnie krtani"),
    "009": ("ANA-JAM", "Układ pokarmowy",          "Ślinianka przyuszna"),
    "010": ("ANA-NER", "Obwodowy układ nerwowy",   "Zwoje przywspółczulne głowy"),
    "011": ("ANA-TRZ", "Układ pokarmowy",          "Pęcherzyk żółciowy"),
    "012": ("ANA-TRZ", "Układ pokarmowy",          "Drogi żółciowe"),
    "013": ("ANA-KON", "Topografia kończyn",       "Trójkąt udowy"),
    "014": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw twarzowy (VII)"),
    "015": ("ANA-KON", "Układ krążenia",           "Łuki dłoniowe"),
    "016": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Podwzgórze"),
    "017": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięsień skrzydłowy boczny"),
    "018": ("ANA-CZA", "Układ ruchu głowy i szyi", "Kość skroniowa"),
    "019": ("ANA-KON", "Układ krążenia",           "Żyła odpiszczelowa"),
    "020": ("ANA-NAC", "Topografia głowy i szyi",  "Kąt żylny"),
    "021": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Hipokamp"),
    "022": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Opony mózgowia"),
    "023": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot szyjny"),
    "024": ("ANA-TUL", "Układ ruchu tułowia",      "Powłoki brzucha"),
    "025": ("ANA-TUL", "Układ ruchu tułowia",      "Kręgosłup szyjny"),
    "026": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw przedsionkowo-ślimakowy (VIII)"),
    "027": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw językowo-gardłowy (IX)"),
    "028": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Sierp mózgu"),
    "029": ("ANA-NAC", "Topografia głowy i szyi",  "Tarczyca"),
    "030": ("ANA-TRZ", "Układ krążenia",           "Przegroda międzykomorowa"),
    "031": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Koło Willisa"),
    "032": ("ANA-TUL", "Układ ruchu tułowia",      "Mostek"),
    "033": ("ANA-KON", "Układ ruchu kończyn",      "Staw promieniowo-nadgarstkowy"),
    "034": ("ANA-CZA", "Układ ruchu głowy i szyi", "Szwy czaszki"),
    "035": ("ANA-TUL", "Układ oddechowy",          "Przepona"),
    "036": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięsień skrzydłowy boczny"),
    "037": ("ANA-OBW", "Obwodowy układ nerwowy",   "Splot ramienny"),
    "038": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw mięśniowo-skórny"),
    "039": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw łokciowy"),
    "040": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw płciowo-udowy"),
    "041": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komora boczna"),
    "042": ("ANA-NAC", "Układ krążenia",           "Pień tarczowo-szyjny"),
    "043": ("ANA-TRZ", "Układ oddechowy",          "Tchawica"),
    "044": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Śródmózgowie"),
    "045": ("ANA-OBW", "Obwodowy układ nerwowy",   "Układ przywspółczulny"),
    "046": ("ANA-CZA", "Topografia głowy i szyi",  "Jama bębenkowa"),
    "047": ("ANA-TRZ", "Układ pokarmowy",          "Sieć mniejsza"),
    "048": ("ANA-TRZ", "Układ pokarmowy",          "Torba sieciowa"),
    "049": ("ANA-TUL", "Topografia tułowia",       "Śródpiersie tylne"),
    "050": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Komora trzecia"),
    "051": ("ANA-KON", "Układ ruchu kończyn",      "Mięśnie przedramienia"),
    "052": ("ANA-KON", "Topografia kończyn",       "Dół łokciowy"),
    "053": ("ANA-TRZ", "Układ pokarmowy",          "Krezka jelita cienkiego"),
    "054": ("ANA-TRZ", "Układ oddechowy",          "Opłucna"),
    "055": ("ANA-TRZ", "Układ pokarmowy",          "Trzustka"),
    "056": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "057": ("ANA-TRZ", "Układ moczowo-płciowy",    "Moczowód"),
    "058": ("ANA-TRZ", "Układ moczowo-płciowy",    "Powrózek nasienny"),
    "059": ("ANA-TRZ", "Układ moczowo-płciowy",    "Najądrze"),
    "060": ("ANA-TRZ", "Układ moczowo-płciowy",    "Prącie"),
    "061": ("ANA-TRZ", "Układ moczowo-płciowy",    "Jajowód"),
    "062": ("ANA-TRZ", "Układ moczowo-płciowy",    "Macica"),
    "063": ("ANA-NAC", "Topografia głowy i szyi",  "Mięśnie pochyłe"),
    "064": ("ANA-TRZ", "Układ pokarmowy",          "Odbytnica"),
    "065": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Ciało migdałowate"),
    "066": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Torebka wewnętrzna"),
    "067": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Tętnica podstawna"),
    "068": ("ANA-OBW", "Obwodowy układ nerwowy",   "Nerw strzałkowy"),
    "069": ("ANA-MIE", "Układ ruchu głowy i szyi", "Mięsień skrzydłowy przyśrodkowy"),
    "070": ("ANA-KON", "Układ ruchu kończyn",      "Mięsień dwugłowy uda"),
    "071": ("ANA-KON", "Topografia kończyn",       "Dół podkolanowy"),
    "072": ("ANA-TRZ", "Układ krążenia",           "Węzeł przedsionkowo-komorowy"),
    "073": ("ANA-CZA", "Topografia głowy i szyi",  "Oczodół"),
    "074": ("ANA-CZA", "Topografia głowy i szyi",  "Kanał wzrokowy"),
    "075": ("ANA-CZA", "Topografia głowy i szyi",  "Drogi łzowe"),
    "076": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Jądra nerwów czaszkowych"),
    "077": ("ANA-TRZ", "Układ moczowo-płciowy",    "Cewka moczowa męska"),
    "078": ("ANA-TRZ", "Układ moczowo-płciowy",    "Nerka"),
    "079": ("ANA-KON", "Topografia kończyn",       "Gęsia stopka"),
    "080": ("ANA-CZA", "Topografia głowy i szyi",  "Jama nosowa"),
    "081": ("ANA-TRZ", "Układ pokarmowy",          "Wątroba"),
    "082": ("ANA-TRZ", "Układ pokarmowy",          "Dwunastnica"),
    "083": ("ANA-TRZ", "Układ pokarmowy",          "Krążenie płodowe"),
    "084": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw trójdzielny (V)"),
    "085": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw bloczkowy (IV)"),
    "086": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Móżdżek"),
    "087": ("ANA-NER", "Obwodowy układ nerwowy",   "Nerw trójdzielny (V)"),
    "088": ("ANA-KON", "Układ ruchu kończyn",      "Staw biodrowy"),
    "089": ("ANA-KON", "Układ ruchu kończyn",      "Staw łokciowy"),
    "090": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Nadwzgórze"),
    "091": ("ANA-OUN", "Ośrodkowy układ nerwowy",  "Most"),
    "092": ("ANA-TRZ", "Układ moczowo-płciowy",    "Kanał pachwinowy"),
    "093": ("ANA-NAC", "Topografia głowy i szyi",  "Tętnica szyjna zewnętrzna"),
    "094": ("ANA-CZA", "Układ ruchu głowy i szyi", "Kość klinowa"),
    "095": ("ANA-TUL", "Układ ruchu tułowia",      "Kanał pachwinowy"),
}

# =============================================================================
# 2) DORABIANE DYSTRAKTORY (E) dla pytań z 4 opcjami
# =============================================================================
EXTRA_E = {
    "001": "Tylko dolne jest czynnościowe, górne i środkowe — anatomiczne",
    "002": "Żyły pośrodkowej łokcia",
    "005": "Wcięcia szyjnego mostka",
    "006": "Nerwu kulszowego",
    "014": "Brak objawów — unerwienie kompensowane obustronnie",
    "032": "Na granicy mostka z obojczykiem",
    "033": "Z kości łódeczkowatej, księżycowatej i grochowatej",
    "064": "Wszystkie trzy odchodzą z tętnicy biodrowej wewnętrznej",
    "088": "Płaski",
    "090": "Wzgórza właściwego",
}

# =============================================================================
# 3) NUMERACJA wewnętrzna per topic
# =============================================================================
# Idziemy po kolei (001..095) i numerujemy w obrębie każdego topiku.
def assign_new_ids():
    counters = {}
    new_ids = {}
    for src_id in sorted(MAPPING.keys()):
        topic_id, _, _ = MAPPING[src_id]
        counters[topic_id] = counters.get(topic_id, 0) + 1
        suffix = topic_id.split("-")[1].lower()  # CZA -> cza
        new_ids[src_id] = f"ana-{suffix}-{counters[topic_id]:03d}"
    return new_ids, counters


# =============================================================================
# 4) CZYSZCZENIE WYJASNIEN Z MARKDOWNU
# =============================================================================
def clean_explanation(text: str) -> str:
    """Usuwa **bold**, *italic*, listy z myślnikami przerabia na prozę."""
    # Usuń **bold** (najpierw bo wewnątrz mogą być *italic*)
    text = re.sub(r'\*\*(.+?)\*\*', r'\1', text)
    # Usuń *italic* (łacińskie nazwy)
    text = re.sub(r'\*(.+?)\*', r'\1', text)
    # Listy z myślnikami na początku linii -> zamień na separatory zdaniowe
    # ALE tylko gdy jest blok listy (linie zaczynające się od "- ")
    lines = text.split("\n")
    converted_lines = []
    in_list = False
    list_buffer = []
    for line in lines:
        if line.strip().startswith("- "):
            in_list = True
            list_buffer.append(line.strip()[2:])  # usuń "- "
        else:
            if in_list:
                # Wypłaszcz listę do jednej prozy
                converted_lines.append("; ".join(list_buffer) + ".")
                list_buffer = []
                in_list = False
            converted_lines.append(line)
    if list_buffer:
        converted_lines.append("; ".join(list_buffer) + ".")
    text = "\n".join(converted_lines)
    # Zamień wielokrotne spacje na pojedynczą i zlej w jeden akapit
    text = re.sub(r'\s+', ' ', text).strip()
    return text


# =============================================================================
# 5) ESKEJP DLA SQL
# =============================================================================
def esc(s: str) -> str:
    """Apostrofy ' -> '' dla SQL."""
    return s.replace("'", "''")


# =============================================================================
# 6) PARSER PLIKU TXT
# =============================================================================
def parse_questions(content: str) -> list:
    """Zwraca listę dictów z polami: src_id, text, options (list of dict), correct, explanation."""
    # Pomiń preambułę (linie zaczynające się od #) — po pierwszym '---' są rekordy
    # Pomiń raport końcowy
    blocks = content.split("\n---\n")
    questions = []
    for block in blocks:
        block = block.strip()
        if not block or not block.startswith("ID:"):
            continue
        if "RAPORT" in block:
            continue

        # Parsuj pola
        q = {}
        lines = block.split("\n")

        # Najpierw zbieramy pola jednolinijkowe i identyfikujemy gdzie zaczyna się WYJASNIENIE
        i = 0
        options = []
        wyjasnienie_lines = []
        flaga = ""
        in_wyjasnienie = False
        in_flaga = False

        while i < len(lines):
            line = lines[i]
            if line.startswith("ID:"):
                q["src_id"] = line[3:].strip().split("-")[-1]  # ANAT-e2025-1-001 -> 001
            elif line.startswith("BATCH:"):
                pass  # ignorujemy, wszystko idzie do e_anat_2025/1
            elif line.startswith("TEMAT_NR:") or line.startswith("TEMAT:") or line.startswith("PODTEMAT:"):
                pass  # ignorujemy — używamy własnego mapowania
            elif line.startswith("PYTANIE:"):
                q["text"] = line[len("PYTANIE:"):].strip()
            elif re.match(r'^[A-E]:\s', line):
                opt_id = line[0].lower()
                opt_text = line[2:].strip()
                options.append({"id": opt_id, "text": opt_text})
            elif line.startswith("POPRAWNA:"):
                q["correct"] = line[len("POPRAWNA:"):].strip().lower()
            elif line.startswith("WYJAŚNIENIE:"):
                in_wyjasnienie = True
                in_flaga = False
                rest = line[len("WYJAŚNIENIE:"):].strip()
                if rest:
                    wyjasnienie_lines.append(rest)
            elif line.startswith("FLAGA:"):
                in_wyjasnienie = False
                in_flaga = True
                flaga = line[len("FLAGA:"):].strip()
            else:
                if in_wyjasnienie:
                    wyjasnienie_lines.append(line)
                # ignorujemy puste linie po flaga
            i += 1

        q["options"] = options
        q["explanation_raw"] = "\n".join(wyjasnienie_lines).strip()
        q["flaga"] = flaga
        if "src_id" in q and "text" in q:
            questions.append(q)
    return questions


# =============================================================================
# 7) GENERATOR SQL
# =============================================================================
def generate_sql(questions: list, new_ids: dict, counters: dict) -> str:
    sql = []

    # --- Header
    sql.append("-- ============================================================")
    sql.append("-- BATCH: e_anat_2025/1  ·  stoma-anatomia")
    sql.append("-- Source: Termin_1.docx (Egzamin Anatomia, Termin I 24/25, UMS Zabrze)")
    sql.append("-- Date:   2026-05-16")
    sql.append("-- Topics: 10 (5 starych + 5 dodanych: ANA-OUN, ANA-OBW, ANA-KON, ANA-TUL, ANA-TRZ)")
    sql.append("-- Count:  95 pytan")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")

    # --- A) ROZSZERZENIE TOPIKOW (idempotentnie)
    sql.append("-- ============================================================")
    sql.append("-- A) Rozszerzenie listy topikow w stoma-anatomia o 5 nowych")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES")
    sql.append("  ('ANA-OUN', 'stoma-anatomia', 'Osrodkowy uklad nerwowy',     6, 0),")
    sql.append("  ('ANA-OBW', 'stoma-anatomia', 'Nerwy obwodowe i sploty',     7, 0),")
    sql.append("  ('ANA-KON', 'stoma-anatomia', 'Anatomia konczyn',            8, 0),")
    sql.append("  ('ANA-TUL', 'stoma-anatomia', 'Anatomia tulowia',            9, 0),")
    sql.append("  ('ANA-TRZ', 'stoma-anatomia', 'Trzewia (serce, pluca, jelita, narzady moczowo-plciowe)', 10, 0)")
    sql.append("ON CONFLICT (id) DO UPDATE SET")
    sql.append("  name          = EXCLUDED.name,")
    sql.append("  display_order = EXCLUDED.display_order;")
    sql.append("")

    # --- B) INSERT PYTAŃ
    sql.append("-- ============================================================")
    sql.append("-- B) Pytania (95 sztuk)")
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

        # Opcje — dorób E jeśli brak
        options = list(q["options"])
        existing_ids = {o["id"] for o in options}
        if "e" not in existing_ids and src_id in EXTRA_E:
            options.append({"id": "e", "text": EXTRA_E[src_id]})

        # Czyść markdown
        text_clean = clean_explanation(q["text"])
        expl_clean = clean_explanation(q["explanation_raw"])

        # Czyść też opcje (markdown)
        opts_clean = []
        for o in options:
            opts_clean.append({"id": o["id"], "text": clean_explanation(o["text"])})

        # Buduj JSON dla options
        opts_json = json.dumps(opts_clean, ensure_ascii=False)

        # Source info
        source_exam = "Egzamin Anatomia, Termin I 24/25 (UMS Zabrze)"
        source_code = f"ANAT-e2025-1-{src_id}"
        batch_label = "e_anat_2025/1"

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

    # Składamy z poprawnymi przecinkami/średnikami
    sql.append(",\n\n".join(rows))
    sql.append(";")
    sql.append("")

    # --- C) UPDATE question_count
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

    # Stare topiki bez nowych pytań trzeba zerowo zaktualizować — ale UPDATE wyżej je pominie.
    # Bezpieczniej: explicit reset gdzie brak pytań -> COALESCE
    sql.append("-- (Topiki bez pytan w tym batchu zostana z dotychczasowym licznikiem;")
    sql.append("--  jesli chcesz HARD-RESET, odkomentuj:)")
    sql.append("-- UPDATE public.topics SET question_count = 0")
    sql.append("--  WHERE subject_id = 'stoma-anatomia'")
    sql.append("--    AND id NOT IN (SELECT DISTINCT topic_id FROM public.questions WHERE topic_id LIKE 'ANA-%');")
    sql.append("")

    sql.append("COMMIT;")
    sql.append("")

    # Summary jako komentarz na koncu
    sql.append("-- ============================================================")
    sql.append("-- PODZIAL PYTAN PER TOPIC")
    sql.append("-- ============================================================")
    for topic in sorted(counters.keys()):
        sql.append(f"--   {topic}: {counters[topic]:>3} pytan")
    total = sum(counters.values())
    sql.append(f"--   RAZEM:    {total:>3}")
    sql.append("")

    return "\n".join(sql)


# =============================================================================
# MAIN
# =============================================================================
def main():
    content = SRC.read_text(encoding="utf-8")
    questions = parse_questions(content)
    print(f"Sparsowano: {len(questions)} pytan")

    # Sanity check — sprawdz czy wszystkie maja mapowanie
    src_ids = {q["src_id"] for q in questions}
    map_ids = set(MAPPING.keys())
    missing_map = src_ids - map_ids
    missing_q = map_ids - src_ids
    if missing_map:
        print(f"!!! BRAK MAPOWANIA dla: {sorted(missing_map)}")
    if missing_q:
        print(f"!!! BRAK PYTANIA w pliku dla mapowania: {sorted(missing_q)}")

    # Sanity check — dystraktory potrzebne czy nie
    for q in questions:
        if len(q["options"]) < 5 and q["src_id"] not in EXTRA_E:
            print(f"!!! {q['src_id']}: tylko {len(q['options'])} opcji, BRAK extra_E!")
        if len(q["options"]) == 5 and q["src_id"] in EXTRA_E:
            print(f"!!! {q['src_id']}: juz 5 opcji, ale extra_E nadmiarowe")

    new_ids, counters = assign_new_ids()
    sql = generate_sql(questions, new_ids, counters)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(sql, encoding="utf-8")
    print(f"\nZapisano: {OUT}")
    print(f"Rozmiar: {OUT.stat().st_size:,} B")
    print(f"\nPodzial pytan per topic:")
    for topic in sorted(counters.keys()):
        print(f"  {topic}: {counters[topic]:>3}")
    print(f"  RAZEM:    {sum(counters.values()):>3}")


if __name__ == "__main__":
    main()
