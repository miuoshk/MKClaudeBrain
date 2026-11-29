#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Parser FARSTO-e2024-1.txt -> SQL INSERT do public.questions (stoma-farmakologia)
- Mapowanie TEMAT_NR (plik, system 19-tematowy) -> topic_id (baza, system 17 + FARM-18)
- Numeracja farm-XX-NNN kontynuowana od stanu bazy (question_count = max ID)
- Flagi: 152, 212 -> wytnij wzmiankę "Autor wskazał..."; 188/192/194 -> SKIP (brak dobrej opcji)
"""
import json, re, sys

SRC = "/mnt/user-data/uploads/FARSTO-e2024-1.txt"
OUT = "/mnt/user-data/outputs/farm_batch_farsto_2024.sql"

# --- mapowanie TEMAT_NR -> topic_id (opcja B) ---
def map_topic(n):
    n = int(n)
    if 1 <= n <= 12:
        return f"FARM-{n:02d}"
    return {14:"FARM-13", 15:"FARM-14", 16:"FARM-15",
            17:"FARM-16", 18:"FARM-17", 19:"FARM-18"}[n]

# --- numeracja startowa (question_count z bazy = max ID, numeracja ciągła) ---
start = {
  "FARM-01":11, "FARM-02":16, "FARM-03":27, "FARM-04":26,
  "FARM-05":13, "FARM-06":19, "FARM-07":8,  "FARM-08":6,
  "FARM-09":13, "FARM-10":4,  "FARM-11":1,  "FARM-12":18,
  "FARM-13":15, "FARM-14":14, "FARM-15":9,  "FARM-16":11,
  "FARM-17":11, "FARM-18":1,
}
counter = dict(start)

SKIP = {"38","42","44"}  # NR_LOKALNY pytań zepsutych (188,192,194 — brak poprawnej pojedynczej opcji)

# --- parsowanie ---
raw = open(SRC, encoding="utf-8").read()
blocks = [b for b in raw.split("\n---\n") if b.strip()]

def parse_block(b):
    d = {}
    lines = b.strip().split("\n")
    i = 0
    while i < len(lines):
        ln = lines[i]
        for key in ("ID","NR_LOKALNY","BATCH","KIERUNEK","TEMAT_NR","TEMAT","PODTEMAT","PYTANIE","A","B","C","D","E","POPRAWNA","FLAGA"):
            pref = key + ": "
            if ln.startswith(pref):
                d[key] = ln[len(pref):].strip()
                break
        if ln.strip() == "WYJAŚNIENIE:":
            # zbierz do końca bloku lub do FLAGA:
            expl = []
            i += 1
            while i < len(lines) and not lines[i].startswith("FLAGA:"):
                expl.append(lines[i])
                i += 1
            d["WYJASNIENIE"] = "\n".join(expl).strip()
            continue
        i += 1
    return d

records = [parse_block(b) for b in blocks]

# --- generowanie SQL ---
def esc_sql(s):  # dla '...' single-quoted (text); apostrofy podwajamy (choć w pliku 0)
    return s.replace("'", "''")

rows = []
skipped = []
topic_counts = {}

for r in records:
    nr = r.get("NR_LOKALNY","")
    if nr in SKIP:
        skipped.append((nr, r.get("ID"), r.get("PYTANIE","")[:60]))
        continue
    topic = map_topic(r["TEMAT_NR"])
    num = counter[topic]; counter[topic] += 1
    qid = f"{topic.lower()}-{num:03d}"
    topic_counts[topic] = topic_counts.get(topic,0)+1

    text = esc_sql(r["PYTANIE"])
    options = [{"id":k.lower(), "text":r[k]} for k in ("A","B","C","D","E") if k in r]
    opts_json = json.dumps(options, ensure_ascii=False).replace("'", "''")
    correct = r["POPRAWNA"].strip().lower()[0]  # bierzemy literę
    subtheme = esc_sql(r.get("PODTEMAT","")) or None

    expl = r.get("WYJASNIENIE","")
    # FIX flag: wytnij wzmiankę "Autor wskazał..." (dla 152, 212)
    if "Autor wskazał" in expl:
        expl = expl.split("Autor wskazał")[0].rstrip()
    if "$E$" in expl:  # awaryjnie, gdyby kolidowało (w pliku brak)
        expl = expl.replace("$E$","$EE$")

    sub_sql = f"'{subtheme}'" if subtheme else "NULL"
    row = f"""('{qid}', '{topic}',
 '{text}',
 '{opts_json}'::jsonb,
 '{correct}',
 $E${expl}$E$,
 {sub_sql}, 'e2024-1', 'FARMA SUM 2024 stomatologia')"""
    rows.append(row)

# --- topics dotknięte (do UPDATE) + FARM-18 nowy ---
touched = sorted(topic_counts.keys())

header = """-- ============================================================
-- BATCH: e2024-1  ·  stoma-farmakologia
-- Źródło: FARMA SUM 2024 stomatologia (FARSTO-e2024-1), 100 pytań
-- Wgrane: 97 (pominięto 3 zepsute: NR 38/42/44 — brak poprawnej pojedynczej opcji)
-- Mapowanie tematów: 1-12 → FARM-01..12; 14→13, 15→14, 16→15, 17→16, 18→17;
--   19 (Toksykologia) → FARM-18 (NOWY temat)
-- Author: Claude
-- ============================================================

-- 0) NOWY TEMAT: FARM-18 Toksykologia (idempotentnie)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count)
VALUES ('FARM-18', 'stoma-farmakologia', 'Toksykologia', 18, 0)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, display_order = EXCLUDED.display_order;

-- 1) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
VALUES

"""

update = """;

-- 2) Przelicz question_count dla dotkniętych tematów
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN ({})
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
""".format(", ".join(f"'{t}'" for t in touched))

with open(OUT,"w",encoding="utf-8") as f:
    f.write(header)
    f.write(",\n\n".join(rows))
    f.write(update)

# --- raport ---
print(f"Wygenerowano: {len(rows)} pytań, pominięto: {len(skipped)}")
print(f"\nRozkład po tematach:")
for t in sorted(topic_counts, key=lambda x:int(x.split('-')[1])):
    print(f"  {t}: +{topic_counts[t]}  (ID {start[t]:03d}–{counter[t]-1:03d})")
print(f"\nPominięte (zepsute):")
for nr,id_,q in skipped:
    print(f"  NR {nr} ({id_}): {q}...")
print(f"\nPlik: {OUT}")
