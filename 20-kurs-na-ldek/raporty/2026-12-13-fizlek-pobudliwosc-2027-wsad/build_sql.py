"""SQL wsadu: 40 nowych P/F 2027-2 + 40 m1, wystąpienia, hasła; przestawienie 2027-1 na klucz prowadzących."""
import json

SER = "FIZLEK-k_pobudliwosc_i_miesnie"
BATCH2 = f"{SER}-2027-2"
SRC_EXAM = "FIZJO SUM lek kolokwium zbiorcze (pobudliwość i mięśnie) 2027 nr 2"
EDIT_SRC = "FIZLEK-k1-2027-klucz-prowadzacych-2026-12-13"
GROUPS = [("BN", 1), ("WT12", 11), ("CZ08", 41), ("CZ12", 51)]  # pozycje jak w PDF -2


def lit(v):
    if v is None:
        return "null"
    return "'" + str(v).replace("'", "''") + "'"


def js(v):
    return lit(json.dumps(v, ensure_ascii=False)) + "::jsonb"


def pf_options(q):
    return [{"id": o["id"], "text": o["text"], "is_true": bool(o["is_true"]), "explanation": o["explanation"]} for o in q["options"]]


def m1_explanation(b):
    """Zapas na kolumnę NOT NULL; trigger renderuje właściwe wyjaśnienie z bloków."""
    return b["correctReason"]


def concept_sql(qid, slug):
    return (f"insert into question_concepts (question_id, concept_id, relation, weight, source) "
            f"select {lit(qid)}, c.id, 'transfer', 0.15, 'manual' from concepts c "
            f"where c.slug = {lit(slug)} and c.is_active on conflict do nothing;")


def build_new():
    out = ["-- 40 nowych zestawów P/F (2027-2) + 40 pytań jednokrotnego wyboru (-m1)", "begin;"]
    for code, pos0 in GROUPS:
        data = json.load(open(f"/home/claude/w/out_{code}.json"))
        assert len(data) == 10, code
        for i, q in enumerate(data):
            qid = q["id"]
            out.append(
                "insert into questions (id, topic_id, text, options, correct_option_id, explanation, question_type, source, "
                "source_exam, batch_label, tracks, is_active, explanation_status, blocks_status) values ("
                f"{lit(qid)}, 'FIZLEK-SEM-S1', {lit(q['text'])}, {js(pf_options(q))}, {lit(q['correct_option_id'])}, "
                f"{lit(q['explanation'])}, 'true_false_multi', 'uczelnia', {lit(SRC_EXAM)}, {lit(BATCH2)}, "
                "array['lekarski'], true, 'reviewed', 'none');")
            out.append(f"insert into question_occurrences (question_id, batch_label, series, kind, year, position) values "
                       f"({lit(qid)}, {lit(BATCH2)}, {lit(SER)}, 'kolokwium', 2027, {pos0 + i});")
            out.append(concept_sql(qid, q["concept"]))
            m = q["m1"]
            mid = qid + "-m1"
            opts = [{"id": o["id"], "text": o["text"]} for o in m["options"]]
            out.append(
                "insert into questions (id, topic_id, text, options, correct_option_id, explanation, explanation_blocks, question_type, "
                "source, source_exam, batch_label, tracks, is_active, explanation_status, blocks_status, blocks_source) values ("
                f"{lit(mid)}, 'FIZLEK-S1', {lit(m['text'])}, {js(opts)}, {lit(m['correct_option_id'])}, "
                f"{lit(m1_explanation(m['explanation_blocks']))}, {js(m['explanation_blocks'])}, 'single_choice', 'uczelnia', "
                f"{lit(SRC_EXAM + ' — pytanie jednokrotnego wyboru pochodne z zestawu P/F')}, {lit(BATCH2)}, "
                "array['lekarski'], true, 'reviewed', 'draft', 'writer');")
            out.append(concept_sql(mid, m.get("concept") or q["concept"]))
    out.append("commit;")
    return "\n".join(out)


def build_sr():
    data = json.load(open("/home/claude/w/out_SR.json"))
    out = ["-- 2027-1: przestawienie na klucz prowadzących (log w question_edits przed zmianą)", "begin;"]
    for q in data:
        qid = q["id"]
        if not q.get("pf_unchanged"):
            out.append(
                "insert into question_edits (question_id, editor_role, changes) select id, 'batch', jsonb_build_object("
                f"'source', {lit(EDIT_SRC)}, 'powod', {lit('Klucz prowadzących zajęcia (kartki 2027); spory opisane w wyjaśnieniu')}, "
                "'before', jsonb_build_object('text', text, 'options', options, 'correct_option_id', correct_option_id, 'explanation', explanation)) "
                f"from questions where id = {lit(qid)};")
            out.append(
                f"update questions set text = {lit(q['text'])}, options = {js(pf_options(q))}, correct_option_id = {lit(q['correct_option_id'])}, "
                f"explanation = {lit(q['explanation'])} where id = {lit(qid)};")
        m = q.get("m1")
        if m:
            mid = (qid if qid.endswith("-m1") else qid + "-m1")
            opts = [{"id": o["id"], "text": o["text"]} for o in m["options"]]
            out.append(
                "insert into question_edits (question_id, editor_role, changes) select id, 'batch', jsonb_build_object("
                f"'source', {lit(EDIT_SRC)}, 'powod', {lit('m1 zgodne z kluczem prowadzących i z nauką')}, "
                "'before', jsonb_build_object('text', text, 'options', options, 'correct_option_id', correct_option_id, 'explanation_blocks', explanation_blocks)) "
                f"from questions where id = {lit(mid)};")
            out.append(
                f"update questions set text = {lit(m['text'])}, options = {js(opts)}, correct_option_id = {lit(m['correct_option_id'])}, "
                f"explanation_blocks = {js(m['explanation_blocks'])}, explanation = {lit(m1_explanation(m['explanation_blocks']))}, "
                f"blocks_status = 'draft', blocks_source = 'writer' where id = {lit(mid)};")
    out.append("commit;")
    return "\n".join(out)


if __name__ == "__main__":
    import sys
    which = sys.argv[1]
    sql = build_new() if which == "new" else build_sr()
    open(f"/home/claude/w/wsad_{which}.sql", "w").write(sql)
    print(which, len(sql), sql.count("insert into questions "), sql.count("update questions"))
