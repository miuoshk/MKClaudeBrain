#!/usr/bin/env python3
"""Generator SQL dla importu arkusza CEM. Miniatura importera z KROKU 7."""
import sys, re, json
sys.path.insert(0, "/root/.claude/skills/synced/ldek-eksport/scripts")
from batch_parser import parse_txt, normalize_quotes, strip_controls

SESSION = dict(
    id="ldep-2008-w", product="ldew", short_code="ldep08w",
    label="LDEP wrzesień 2008", ordinal=None, held_on=None, is_published="false",
)
SOURCE_EXAM = "LDEP wrzesień 2008"
BATCH_LABEL = "cem_ldep_2008w/1"
TRACKS = "{stomatologia}"
INBOX = "INBOX--ldew-stomatologia-zachowawcza"
# opcje sa lista numerow stwierdzen -> nie tasujemy
NO_SHUFFLE = {"cem-ldep08w-006", "cem-ldep08w-009", "cem-ldep08w-010"}

raw = open("zach-ldep08w.txt", encoding="utf-8").read()
items, errors = parse_txt(raw)
if errors:
    print("BLEDY:", errors); sys.exit(1)

def clean(text):
    """Normalizacja TRESCI: proste cudzyslowy -> typograficzne, bez znakow sterujacych."""
    return strip_controls(normalize_quotes(text))

def q(tag, text, normalize=True):
    """normalize=False dla juz zserializowanego JSON-a — inaczej normalize_quotes
    zamieni jego wlasne cudzyslowy strukturalne i JSONB sie nie sparsuje."""
    if normalize:
        text = clean(text)
    else:
        text = strip_controls(text)
    assert f"${tag}$" not in text, f"kolizja dollar-quotingu {tag}"
    return f"${tag}${text}${tag}$"

out = ["-- Import arkusza CEM: LDEP wrzesien 2008, stomatologia zachowawcza",
       "-- Wygenerowane skryptem gen_cem_sql.py z zach-ldep08w.txt (walidacja: OK)",
       "-- Pytania trafiaja do POCZEKALNI. Mapowanie na tematy = panel /admin/cem/inbox.",
       "", "BEGIN;", "",
       "-- 1. sesja egzaminacyjna",
       "INSERT INTO public.cem_sessions (id, product, short_code, label, ordinal, held_on, total_questions, is_published)",
       f"VALUES ({q('S', SESSION['id'])}, {q('S', SESSION['product'])}, {q('S', SESSION['short_code'])}, "
       f"{q('S', SESSION['label'])}, NULL, NULL, 0, false)",
       "ON CONFLICT (id) DO UPDATE SET label = EXCLUDED.label;", "",
       "-- 2. poczekalnia przedmiotu (idempotentnie, gdyby seed jeszcze nie wszedl)",
       "INSERT INTO public.topics (id, subject_id, display_order, name, question_count, is_inbox)",
       f"VALUES ({q('S', INBOX)}, $S$ldew-stomatologia-zachowawcza$S$, -1, $S$Do przypisania (CEM)$S$, 0, true)",
       "ON CONFLICT (id) DO UPDATE SET is_inbox = true;", "",
       "-- 3. pytania", ""]

for n, it in enumerate(items, 1):
    # normalizujemy KAZDA WARTOSC osobno, dopiero potem serializujemy
    opts = json.dumps({k: clean(it["options"][k]) for k in "abcde"}, ensure_ascii=False)
    shuffle_off = "true" if it["id"] in NO_SHUFFLE else "false"
    out += [
        "INSERT INTO public.questions",
        "  (id, topic_id, text, options, correct_option_id, explanation, question_type,",
        "   is_active, source, first_seen_session, explanation_status, source_exam, source_code,",
        "   batch_label, tracks, disable_option_shuffle)",
        "VALUES (",
        f"  {q('S', it['id'])}, {q('S', INBOX)},",
        f"  {q('Q', it['stem'])},",
        f"  {q('O', opts, normalize=False)}::jsonb,",
        f"  {q('S', it['key'])},",
        f"  {q('E', it['explanation'])},",
        "  $S$single_choice$S$, true,",
        f"  $S$cem$S$, {q('S', SESSION['id'])}, $S$draft$S$,",
        f"  {q('S', SOURCE_EXAM)}, {q('S', str(n))},",
        f"  {q('S', BATCH_LABEL)}, $S${TRACKS}$S$, {shuffle_off}",
        ")",
        "ON CONFLICT (id) DO UPDATE SET",
        "  text = EXCLUDED.text, options = EXCLUDED.options,",
        "  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;",
        "",
    ]

out += ["-- 4. wystapienia w arkuszu",
        "--    question_number = NULL: ksiazka numeruje pytania W OBREBIE PRZEDMIOTU,",
        "--    a nie wedlug pozycji w oryginalnym arkuszu. Numeru z arkusza nie znamy.",
        "INSERT INTO public.cem_question_occurrences (cem_session_id, question_id, question_number)",
        "SELECT q.first_seen_session, q.id, NULL",
        f"FROM public.questions q WHERE q.batch_label = {q('S', BATCH_LABEL)}",
        "ON CONFLICT DO NOTHING;", "",
        "-- 5. liczniki",
        f"SELECT public.refresh_topic_counts(ARRAY[{q('S', INBOX)}]);",
        "SELECT public.refresh_cem_repeat_counts();", "",
        "COMMIT;"]

open("cem-ldep08w.sql", "w", encoding="utf-8").write("\n".join(out) + "\n")
print(f"wygenerowano cem-ldep08w.sql — {len(items)} pytan")
