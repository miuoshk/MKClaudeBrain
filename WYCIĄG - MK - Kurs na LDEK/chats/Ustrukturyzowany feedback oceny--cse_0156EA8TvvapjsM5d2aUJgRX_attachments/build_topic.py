# -*- coding: utf-8 -*-
"""Walidator kontraktu v2.1 + budowa JSONL, podglądu i SQL dla jednego tematu.
Użycie: python3 build_topic.py <moduł> <TOPIC_ID> <tytuł>
Moduł eksportuje: BLOCKS, REVIEW, Q (id -> (stem, {opt_id: text}, correct)).
"""
import importlib, json, re, sys

LIMITS = dict(takeaway=200, correctReason=900, distractor=350, trap=350,
              contrast_rows=5, contrast_cols=3, cell=80)
ALLOWED = {"version", "correctReason", "takeaway", "distractors", "trap", "contrast"}
LETTER_RE = re.compile(r"(odpowied[źz]|opcj[aięe]|wariant)\s*[A-F]\b", re.I)
HEADING_RE = re.compile(r"(^|\n)#{1,6}\s")
EMOJI_RE = re.compile("[\U0001F300-\U0001FAFF☀-➿]")
PAREN_LETTER_RE = re.compile(r"\(\s*[A-E]\s*(błędn|poprawn|fałsz|prawd)", re.I)
WARN = []


def texts(b):
    for k in ("correctReason", "takeaway", "trap"):
        if k in b:
            yield k, b[k]
    for k, v in b.get("distractors", {}).items():
        yield f"distractors.{k}", v
    for r, row in enumerate(b.get("contrast", [])):
        for c, cell in enumerate(row):
            yield f"contrast[{r}][{c}]", cell


def validate(qid, b, options, correct):
    errs = []
    if set(b) - ALLOWED:
        errs.append(f"nieznane klucze: {set(b) - ALLOWED}")
    if b.get("version") != 2:
        errs.append("version != 2")
    cr = b.get("correctReason", "").strip()
    if not cr:
        errs.append("correctReason pusty")
    if len(cr) > LIMITS["correctReason"]:
        errs.append(f"correctReason {len(cr)} > {LIMITS['correctReason']}")
    for k in ("takeaway", "trap"):
        if k in b:
            if not b[k].strip():
                errs.append(f"{k} pusty")
            if len(b[k]) > LIMITS[k]:
                errs.append(f"{k} {len(b[k])} > {LIMITS[k]}")
    d = b.get("distractors", {})
    for k, v in d.items():
        if k not in options:
            errs.append(f"dystraktor {k} spoza opcji")
        if k == correct:
            errs.append(f"dystraktor {k} = klucz")
        if not v.strip():
            errs.append(f"dystraktor {k} pusty")
        if len(v) > LIMITS["distractor"]:
            errs.append(f"dystraktor {k} {len(v)} > {LIMITS['distractor']}")
    c = b.get("contrast")
    if c is not None:
        if not (1 <= len(c) <= LIMITS["contrast_rows"]):
            errs.append(f"contrast {len(c)} wierszy")
        for row in c:
            if not (1 <= len(row) <= LIMITS["contrast_cols"]):
                errs.append(f"contrast wiersz {len(row)} kolumn")
            for cell in row:
                if not cell.strip():
                    errs.append("contrast: pusta komórka")
                if len(cell) > LIMITS["cell"]:
                    errs.append(f"contrast komórka {len(cell)} > {LIMITS['cell']}")
        if len({len(r) for r in c}) != 1:
            errs.append("contrast: nierówna liczba kolumn")
    words = lambda s: len(re.findall(r"\S+", s))
    if words(cr) > 80:
        WARN.append(f"{qid}: mechanizm {words(cr)} słów > 80")
    for k, v in d.items():
        if words(v) > 25:
            WARN.append(f"{qid}: dystraktor {k} {words(v)} słów > 25")
    if "takeaway" in b and "\n" in b["takeaway"]:
        errs.append("takeaway wieloliniowy")
    for name, t in texts(b):
        for line in t.split("\n"):
            if re.match(r"^\s*(>|[-*+]\s|\d+[.)]\s|#)", line):
                errs.append(f"{name}: linia zaczyna się od znaku markdown: {line[:30]!r}")
        if LETTER_RE.search(t) or PAREN_LETTER_RE.search(t):
            errs.append(f"{name}: litera opcji")
        if HEADING_RE.search(t):
            errs.append(f"{name}: nagłówek")
        if EMOJI_RE.search(t):
            errs.append(f"{name}: emoji")
        if "Haczyk" in t or "Zapamiętaj" in t:
            errs.append(f"{name}: stara etykieta")
    return errs


def render(b, options, correct):
    out = [f"**Poprawna odpowiedź:** {options[correct]}", "", b["correctReason"]]
    d = b.get("distractors", {})
    if d:
        out += ["", "**Dlaczego nie pozostałe?**", ""]
        for oid in sorted(options):
            if oid in d:
                out.append(f"- *{options[oid]}* — {d[oid]}")
    if b.get("contrast"):
        c = b["contrast"]
        out += ["", "| " + " | ".join(c[0]) + " |", "| " + " | ".join("---" for _ in c[0]) + " |"]
        out += ["| " + " | ".join(r) + " |" for r in c[1:]]
    if b.get("trap"):
        out += ["", f"> **Pułapka:** {b['trap']}"]
    if b.get("takeaway"):
        out += ["", f"> **Zasada:** {b['takeaway']}"]
    return "\n".join(out)


def main(modname, topic, title):
    m = importlib.import_module(modname)
    ok = True
    rows = []
    stats = dict(n=0, takeaway=0, trap=0, contrast=0, distractors=0)
    for qid in sorted(m.BLOCKS):
        b = m.BLOCKS[qid]
        stem, options, correct = m.Q[qid]
        errs = validate(qid, b, options, correct)
        if errs:
            ok = False
            print(f"FAIL {qid}: " + "; ".join(errs))
        stats["n"] += 1
        stats["takeaway"] += "takeaway" in b
        stats["trap"] += "trap" in b
        stats["contrast"] += "contrast" in b
        stats["distractors"] += len(b.get("distractors", {}))
        rows.append({"id": qid, "source": "writer", "blocks": b,
                     "refs": ["explanation_legacy (Standard 1.0)", "trzon pytania"] +
                             [f"DO PRZEGLĄDU: {r}" for r in m.REVIEW.get(qid, [])]})
    missing = set(m.Q) - set(m.BLOCKS)
    if missing:
        ok = False
        print("BRAK BLOKÓW:", sorted(missing))
    slug = topic.lower()
    with open(f"{slug}-ufo.jsonl", "w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    batch = json.dumps(rows, ensure_ascii=False)
    sql = f"""-- UFO v2.1 — {topic} {title} ({len(rows)} pytań)
-- Wklej w Supabase SQL Editor (prod) i uruchom w całości. Legacy nietknięte, rollback na dole.

SELECT (public.apply_explanation_blocks(
$ufo${batch}$ufo$::jsonb,
'writer',
false
)) - 'results' AS summary;

SELECT id, blocks_status, blocks_source,
       explanation_blocks ? 'takeaway' AS zasada, explanation_blocks ? 'trap' AS pulapka,
       explanation_blocks ? 'contrast' AS kontrast,
       (SELECT count(*) FROM jsonb_object_keys(explanation_blocks->'distractors')) AS dystraktory,
       length(explanation) AS len, explanation_legacy IS NOT NULL AS legacy_ok,
       explanation ~ '[✅⚠💡]' AS emoji_w_render
FROM questions WHERE topic_id = '{topic}' ORDER BY id;

-- ROLLBACK (odkomentuj tylko w razie potrzeby):
-- SELECT public.rollback_explanation_blocks(ARRAY(SELECT id FROM questions WHERE topic_id = '{topic}'));
"""
    open(f"/mnt/user-data/outputs/UFO-{topic}-APPLY.sql", "w", encoding="utf-8").write(sql)
    open(f"{slug}-dryrun.sql", "w", encoding="utf-8").write(
        "SELECT (SELECT jsonb_agg(r->>'status') FROM jsonb_array_elements(x->'results') r) AS statuses, "
        "(SELECT jsonb_agg(jsonb_build_object('id', r->>'id', 'reason', r->>'reason')) FROM jsonb_array_elements(x->'results') r WHERE r->>'status'='rejected') AS rejected "
        f"FROM (SELECT public.apply_explanation_blocks($ufo${batch}$ufo$::jsonb, 'writer', true) AS x) s;")
    lines = [f"# UFO v2.1 — {topic} {title} ({len(rows)} pytań)", "",
             "Poniżej dokładnie to, co renderuje baza. „DO PRZEGLĄDU” = twierdzenia spoza starego wyjaśnienia.", ""]
    for qid in sorted(m.BLOCKS):
        stem, options, correct = m.Q[qid]
        lines += ["---", "", f"## {qid}", "", stem.replace("\n", "  \n"), ""]
        for oid in sorted(options):
            lines.append(f"- {oid.upper()}. {options[oid]}{' ✔' if oid == correct else ''}")
        lines += ["", "### Render", "", render(m.BLOCKS[qid], options, correct), ""]
        if m.REVIEW.get(qid):
            lines += ["### Do przeglądu", ""] + [f"- {r}" for r in m.REVIEW[qid]] + [""]
    open(f"/mnt/user-data/outputs/UFO-{topic}-PRZEGLAD.md", "w", encoding="utf-8").write("\n".join(lines))
    for w in WARN:
        print("WARN", w)
    print("PASS" if ok else "ERRORS", stats)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1], sys.argv[2], sys.argv[3]))
