#!/usr/bin/env python3
"""
Skan całej bazy `questions` pod kątem meta-odwołań do materiału źródłowego
("w materiale", "zgodnie z materiałem", "materiał wymienia"...) w polach
widocznych dla zdającego: text, options, explanation.

Użycie:
    export SUPABASE_URL="https://xxx.supabase.co"
    export SUPABASE_KEY="service_role_key"   # nie anon key — potrzebny pełny odczyt
    python3 skan_meta_odwolan.py                    # tylko raport
    python3 skan_meta_odwolan.py --schema ldek       # jeśli inny schemat niż public
    python3 skan_meta_odwolan.py --csv wyniki.csv    # zapis do CSV zamiast/obok stdout
"""
import argparse
import csv
import json
import os
import re
import sys

try:
    from supabase import create_client
except ImportError:
    print("Brakuje pakietu: pip install supabase", file=sys.stderr)
    sys.exit(1)


# ── Ta sama lista wzorców co w audit_batch.py (SOURCE_VOICE), przepisana
#    jednym blokiem do użycia poza fabryką pytań. ──────────────────────────
SOURCE_VOICE = [
    r"(?:wg|według)\s+(?:skryptu|materiału|prezentacji|podręcznika|tekstu|źródła|wykładu|rozdziału|opracowania|autorów)",
    r"zgodn\w+\s+z\s+(?:materiał\w*|tekst\w*|źródł\w*|skryptem|podręcznik\w*|prezentacj\w*|rozdział\w*|wykład\w*|opracowani\w*|tabel\w*|rycin\w*|rysunk\w*|wykres\w*|schemat\w*|treści\w*\s+(?:materiału|rozdziału|tekstu))",
    r"(?:wg|według|na\s+podstawie)\s+(?:tabel\w*|rycin\w*|rysunk\w*|wykres\w*|schemat\w*)",
    r"\bmateriał\w*\s+(?:wprost\s+|nie\s+)*(?:wymaga|zaleca|nakazuje|dopuszcza|przewiduje)\s*,?\s*(?:by|żeby|aby|iż|że)",
    r"\bw\s+(?:skrypcie|materiale|prezentacji|podręczniku|tekście|źródle|wykładzie|rozdziale|opracowaniu)\b",
    r"\bmateriał\w*\s+(?:wprost\s+|jednoznacznie\s+|wyraźnie\s+|nie\s+|również\s+|też\s+|natomiast\s+|wszak\s+|to\s+|je\s+|go\s+|ich\s+|w\s+ogóle\s+)*"
    r"(?:wymienia|podaje|przypisuje|opisuje|zalicza|wyróżnia|określa|potwierdza|wskazuje|twierdzi|stwierdza|mówi|zawiera|obejmuje|precyzuje|rozróżnia|dzieli|klasyfikuje|omawia|nazywa|traktuje|uznaje|odnosi|zastrzega|zaznacza|podkreśla|odnotowuje|sugeruje|zakłada|wiąże|wylicza|przedstawia|informuje|akcentuje|rozstrzyga)",
    r"\b(?:tekst|źródł\w*|rozdział|podręcznik|skrypt|autor\w*|tabela|tabeli)\s+(?:wprost\s+|jednoznacznie\s+|wyraźnie\s+|nie\s+)*"
    r"(?:wymienia|wymieniają|podaje|podają|przypisuje|przypisują|opisuje|opisują|zalicza|zaliczają|wyróżnia|wyróżniają|określa|określają|potwierdza|potwierdzają|wskazuje|wskazują|twierdzi|twierdzą|stwierdza|stwierdzają)",
    r"(?:wymienion|opisan|podan|potwierdzon|przytoczon|wskazan|zawart|przedstawion|ujęt|zamieszczon|omówion|określon)\w*\s+"
    r"(?:wprost\s+|jednoznacznie\s+|wyraźnie\s+)*w\s+(?:materiale|tekście|źródle|skrypcie|podręczniku|prezentacji|rozdziale|tabeli|opracowaniu)",
    r"(?:jak\s+)?(?:wynika|podano|napisano|czytamy)\s+z?\s*(?:materiału|tekstu|prezentacji|skryptu|źródła|rozdziału|podręcznika)",
    r"na\s+podstawie\s+(?:udostępnion|załączon|przytoczon|omawian|analizowan|niniejsz)\w*",
    r"(?:przytoczon|omawian|analizowan|niniejsz|powyższ|załączon|udostępnion)\w*\s+(?:fragment\w*|materia\w*|tekst\w*|źród\w*|rozdzia\w*)",
    r"w\s+t(?:ym|ej)\s+sam\w+\s+(?:akapicie|zdaniu|fragmencie|podrozdziale|rozdziale|części\s+materiału|tabeli)",
    r"w\s+(?:poprzedni|kolejn|następn|wcześniejsz|dalsz)\w+\s+(?:akapicie|podrozdziale|rozdziale|fragmencie|części)",
    r"(?:materia|tekst|dokument)\w*\s+źródłow\w+",
    r"\bwprost\s+(?:wymienion|potwierdzon|opisan|podan|wskazan|zastrzeżon|przypisan|wyliczon|zalicz)\w*",
    r"\b(?:jest|są|było|były)\s+wprost\s+(?:wymienion|potwierdzon|opisan|podan|wskazan|zapisan|zawart)\w*",
]

# Odwołania do liter opcji, które stają się fałszem po tasowaniu (jeśli
# baza kiedykolwiek tasowała/tasuje opcje przy prezentacji).
LETTER_REF = re.compile(
    r"(?i:odpowied\w+|opcj\w+|wariant\w*|podpunk\w*|dystraktor\w*|stwierdzeni\w+|twierdzeni\w+|zdani\w+)\s+[A-E]\b"
    r"|\b[A-E]\)\s"
    r"|(?i:punkt)\s+[A-E]\b",
    re.UNICODE,
)


def normalize(s: str) -> str:
    """Ujednolica cudzysłowy/myślniki, żeby wzorce łapały obie wersje typografii."""
    if not s:
        return ""
    return (
        s.replace(""", '"').replace(""", '"')
        .replace("'", "'").replace("'", "'")
        .replace("–", "-").replace("—", "-")
    )


COMPILED = [re.compile(p, re.IGNORECASE | re.UNICODE) for p in SOURCE_VOICE]


def scan_text(label: str, text) -> list[tuple[str, str, str]]:
    """Zwraca listę (pole, typ_trafienia, dopasowana_fraza) dla danego tekstu."""
    hits = []
    if text is None:
        return hits
    if isinstance(text, (dict, list)):
        text = json.dumps(text, ensure_ascii=False)
    text = str(text)
    norm = normalize(text)
    for pat in COMPILED:
        m = pat.search(norm)
        if m:
            hits.append((label, "SOURCE_VOICE", m.group(0).strip()))
            break  # jedno trafienie na pole wystarczy do zgłoszenia
    m2 = LETTER_REF.search(norm)
    if m2:
        hits.append((label, "LETTER_REF", m2.group(0).strip()))
    return hits


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--table", default="questions", help="nazwa tabeli (domyślnie: questions)")
    ap.add_argument("--csv", default=None, help="ścieżka do pliku CSV z wynikami")
    ap.add_argument("--topic-prefix", default=None,
                     help="filtruj tylko topic_id zaczynające się od podanego prefiksu, np. ORT")
    ap.add_argument("--page-size", type=int, default=1000)
    args = ap.parse_args()

    url = os.environ.get("SUPABASE_URL")
    key = os.environ.get("SUPABASE_KEY")
    if not url or not key:
        print("Ustaw SUPABASE_URL i SUPABASE_KEY (service_role) w zmiennych środowiskowych.",
              file=sys.stderr)
        sys.exit(1)

    sb = create_client(url, key)

    all_rows = []
    offset = 0
    while True:
        q = sb.table(args.table).select("id, topic_id, text, options, explanation")
        if args.topic_prefix:
            q = q.like("topic_id", f"{args.topic_prefix}%")
        resp = q.range(offset, offset + args.page_size - 1).execute()
        batch = resp.data
        if not batch:
            break
        all_rows.extend(batch)
        if len(batch) < args.page_size:
            break
        offset += args.page_size

    print(f"Pobrano {len(all_rows)} pytań" +
          (f" (topic_id LIKE '{args.topic_prefix}%')" if args.topic_prefix else "") + ".")

    results = []
    for row in all_rows:
        row_hits = []
        row_hits += scan_text("text", row.get("text"))
        row_hits += scan_text("options", row.get("options"))
        row_hits += scan_text("explanation", row.get("explanation"))
        if row_hits:
            for field, kind, phrase in row_hits:
                results.append({
                    "id": row.get("id"),
                    "topic_id": row.get("topic_id"),
                    "field": field,
                    "kind": kind,
                    "phrase": phrase,
                })

    print(f"\nZnaleziono {len(results)} trafień w {len({r['id'] for r in results})} pytaniach.\n")

    by_topic = {}
    for r in results:
        by_topic.setdefault(r["topic_id"], 0)
        by_topic[r["topic_id"]] += 1
    for topic, n in sorted(by_topic.items(), key=lambda x: -x[1]):
        print(f"  {topic}: {n} trafień")

    print()
    for r in results:
        print(f"[{r['topic_id']}] {r['id']} · {r['field']} · {r['kind']} · „{r['phrase']}”")

    if args.csv:
        with open(args.csv, "w", newline="", encoding="utf-8") as f:
            w = csv.DictWriter(f, fieldnames=["id", "topic_id", "field", "kind", "phrase"])
            w.writeheader()
            w.writerows(results)
        print(f"\nZapisano CSV: {args.csv}")


if __name__ == "__main__":
    main()
