#!/usr/bin/env python3
"""
Aktualizacja batcha 1 (ANAT-e2025-1) — przywrócenie markdownu w `explanation`.

Wcześniej generator usuwał ** *  i spłaszczał listy do prozy.
Tu robimy UPDATE z surową treścią wyjaśnień (tak jak w batchu 2).

Output: jedno atomowe UPDATE używające VALUES + JOIN.
"""

import re
import json
from pathlib import Path

SRC = Path("/mnt/user-data/uploads/ANAT-e2025-1.txt")
OUT = Path("/mnt/user-data/outputs/ANAT_e2025-1_explanation_FIX.sql")

# Mapowanie z generate_sql.py — MUSI być identyczne!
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


def assign_new_ids():
    """Identyczna logika jak w generate_sql.py — start od 0 dla każdego topiku."""
    counters = {}
    new_ids = {}
    for src_id in sorted(MAPPING.keys()):
        topic_id, _, _ = MAPPING[src_id]
        counters[topic_id] = counters.get(topic_id, 0) + 1
        suffix = topic_id.split("-")[1].lower()
        new_ids[src_id] = f"ana-{suffix}-{counters[topic_id]:03d}"
    return new_ids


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
        wyjasnienie_lines = []
        in_wyjasnienie = False
        for line in block.split("\n"):
            if line.startswith("ID:"):
                q["src_id"] = line[3:].strip().split("-")[-1]
            elif line.startswith("WYJAŚNIENIE:"):
                in_wyjasnienie = True
                rest = line[len("WYJAŚNIENIE:"):].strip()
                if rest:
                    wyjasnienie_lines.append(rest)
            elif line.startswith("FLAGA:"):
                in_wyjasnienie = False
            elif line.startswith(("ID:", "BATCH:", "TEMAT_NR:", "TEMAT:",
                                  "PODTEMAT:", "PYTANIE:", "POPRAWNA:")) or \
                    re.match(r'^[A-E]:\s', line):
                in_wyjasnienie = False
            else:
                if in_wyjasnienie:
                    wyjasnienie_lines.append(line)
        q["explanation_raw"] = "\n".join(wyjasnienie_lines).rstrip()
        if "src_id" in q:
            questions.append(q)
    return questions


def esc(s: str) -> str:
    return s.replace("'", "''")


def generate_sql(questions: list, new_ids: dict) -> str:
    sql = []
    sql.append("-- ============================================================")
    sql.append("-- FIX: ANAT-e2025-1 — przywrócenie markdown w `explanation`")
    sql.append("-- Wczesniejszy generator usuwal ** *  i splaszczal listy.")
    sql.append("-- Aktualizujemy tylko kolumne `explanation` (treść pytań i opcje")
    sql.append("-- markdownu nie mialy, wiec ich nie ruszamy).")
    sql.append("-- Date: 2026-05-17")
    sql.append("-- Liczba aktualizowanych wierszy: 95")
    sql.append("-- ============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")
    sql.append("UPDATE public.questions q")
    sql.append("   SET explanation = v.new_expl")
    sql.append("  FROM (VALUES")
    sql.append("")

    rows = []
    for q in sorted(questions, key=lambda x: x["src_id"]):
        src_id = q["src_id"]
        if src_id not in new_ids:
            print(f"!!! BRAK new_id dla {src_id}")
            continue
        new_id = new_ids[src_id]
        expl_raw = q["explanation_raw"]
        row = f"    ('{new_id}', '{esc(expl_raw)}')"
        rows.append(row)

    sql.append(",\n".join(rows))
    sql.append("  ) AS v(id, new_expl)")
    sql.append(" WHERE q.id = v.id")
    sql.append("   AND q.batch_label = 'e_anat_2025/1';  -- safety guard")
    sql.append("")

    sql.append("-- Sanity: ile wierszy zostalo zaktualizowanych?")
    sql.append("-- (PostgreSQL pokaze 'UPDATE 95' w wyniku)")
    sql.append("")
    sql.append("COMMIT;")
    sql.append("")
    sql.append("-- ============================================================")
    sql.append("-- WERYFIKACJA — uruchom po COMMIT zeby sprawdzic ze markdown jest:")
    sql.append("-- ============================================================")
    sql.append("-- SELECT id, LEFT(explanation, 120) AS preview")
    sql.append("--   FROM public.questions")
    sql.append("--  WHERE batch_label = 'e_anat_2025/1'")
    sql.append("--    AND explanation LIKE '%**%'")
    sql.append("--  LIMIT 5;")
    sql.append("--")
    sql.append("-- Powinno pokazac 5 wierszy z **bold**.")
    sql.append("")

    return "\n".join(sql)


def main():
    content = SRC.read_text(encoding="utf-8")
    questions = parse_questions(content)
    print(f"Sparsowano: {len(questions)} pytan")

    new_ids = assign_new_ids()

    # Sanity: czy wszystkie src_id maja new_id?
    src_ids = {q["src_id"] for q in questions}
    if src_ids - set(new_ids.keys()):
        print(f"!!! BRAK new_id dla: {sorted(src_ids - set(new_ids.keys()))}")

    # Sanity: ile wyjasnien faktycznie ma markdown?
    md_count = sum(1 for q in questions if "**" in q["explanation_raw"])
    print(f"Wyjasnien z **bold**: {md_count} / {len(questions)}")
    list_count = sum(1 for q in questions
                     if re.search(r'^- ', q["explanation_raw"], re.MULTILINE))
    print(f"Wyjasnien z listami (- ): {list_count} / {len(questions)}")

    sql = generate_sql(questions, new_ids)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(sql, encoding="utf-8")
    print(f"\nZapisano: {OUT}")
    print(f"Rozmiar:  {OUT.stat().st_size:,} B")


if __name__ == "__main__":
    main()
