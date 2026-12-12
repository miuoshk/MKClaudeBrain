"""Walidator wyjścia autorów: format P/F, m1 (UFO 3.0 jak w bazie), słowa zakazane, klucz prowadzących."""
import json, re, sys

FORBID = [r"\bkolokw", r"\bkatedr", r"\bbaz(a|ie|y|ą)\b", r"dopis", r"zaznaczen", r"według (skryptu|źródła|podręcznika|autorów)",
          r"zgodnie z materiałem", r"w prezentacji", r"jak podano", r"(wszystkie|żadna|żaden|żadne) z powyższych", r"\bTODO\b",
          r"\w+(łeś|łaś|łbyś|łabyś)\b", r"\b(odpowied\w*|opcj\w*|wariant\w*|zdani\w*)\s+\(?[a-eA-E]\)?(\b|$)"]
T1 = re.compile(r"\b([Oo]dpowied\w*|[Oo]pcj\w*|[Ww]ariant\w*)\s+\(?[A-F]\b")

def emoji(s):
    return any(9728 <= ord(c) <= 10175 or 11008 <= ord(c) <= 11263 or 126976 <= ord(c) <= 129791 or ord(c) == 65039 for c in s if ord(c) not in (9792, 9794))

def text_issues(s, where, errs):
    if '"' in s: errs.append(f"{where}: prosty cudzysłów")
    if re.search(r"(^|\n)#{1,6}\s", s): errs.append(f"{where}: nagłówek markdown")
    if emoji(s): errs.append(f"{where}: emoji")
    if T1.search(s): errs.append(f"{where}: odwołanie do litery opcji")
    for p in FORBID:
        if re.search(p, s, re.I): errs.append(f"{where}: zakazane /{p}/")

def strings(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from strings(v)
    elif isinstance(o, list):
        for v in o: yield from strings(v)

def check_m1(m, where, errs):
    opts = m.get("options")
    if not isinstance(opts, list) or [o.get("id") for o in opts] != list("abcde"): errs.append(f"{where}: opcje m1 muszą być a–e"); return
    for o in opts:
        if not o.get("text", "").strip(): errs.append(f"{where}: pusta opcja")
    c = m.get("correct_option_id")
    if c not in "abcde" or len(c or "") != 1: errs.append(f"{where}: correct_option_id"); return
    b = m.get("explanation_blocks") or {}
    allowed = {"version", "questionType", "takeaway", "correctReason", "distractors", "pivot", "trap", "contrast"}
    if set(b) - allowed: errs.append(f"{where}: nadmiarowe klucze {set(b)-allowed}")
    if b.get("version") != 3 or b.get("questionType") != "single_best_answer": errs.append(f"{where}: version/questionType")
    t = b.get("takeaway", "")
    if not t.strip() or len(t) > 200 or "**" in t or re.search(r"(^|\n)\s*[-*]\s", t): errs.append(f"{where}: takeaway ({len(t)})")
    cr = b.get("correctReason", "")
    if not cr.strip() or len(cr) > 900: errs.append(f"{where}: correctReason ({len(cr)})")
    d = b.get("distractors", {})
    if sorted(d) != sorted(set("abcde") - {c}): errs.append(f"{where}: distractors klucze {sorted(d)}")
    for k, v in d.items():
        if not v.strip() or len(v) > 350: errs.append(f"{where}: distractor {k} ({len(v)})")
        if re.match(r"^\s*(usuń|dodaj|zaznacz|wybierz|pamiętaj|należy pamiętać)\b", v, re.I): errs.append(f"{where}: distractor {k} zaczyna się od zakazanego słowa")
    p = b.get("pivot", {})
    if sorted(p) != ["criterion", "option"] or p.get("option") not in d or not p.get("criterion", "").strip() or len(p.get("criterion", "")) > 120:
        errs.append(f"{where}: pivot")
    if "trap" in b and (not b["trap"].strip() or len(b["trap"]) > 350): errs.append(f"{where}: trap ({len(b['trap'])})")
    for s in strings(b): text_issues(s, where + " blocks", errs)
    text_issues(m.get("text", ""), where + " trzon", errs)
    for o in opts: text_issues(o["text"], where + " opcja", errs)
    if not str(m.get("concept", "phys-lek-x")).startswith("phys-lek-"): errs.append(f"{where}: concept")

def main(path):
    data = json.load(open(path))
    keys = {}
    try:
        src = json.load(open("/home/claude/w/nowe40.json"))
        for g in src.values():
            for q in g: keys[q["id"]] = ",".join(q["key_katedra"])
    except Exception:
        pass
    errs = []
    for q in data:
        qid = q.get("id", "?")
        if q.get("pf_unchanged"):
            if q.get("m1"): check_m1(q["m1"], qid + "-m1", errs)
            continue
        opts = q.get("options")
        if not isinstance(opts, list) or [o.get("id") for o in opts] != list("abcde"):
            errs.append(f"{qid}: opcje a–e"); continue
        truth = ",".join(o["id"] for o in opts if o.get("is_true") is True)
        if truth != q.get("correct_option_id"): errs.append(f"{qid}: is_true ≠ correct_option_id")
        if qid in keys and keys[qid] != q.get("correct_option_id"): errs.append(f"{qid}: klucz ≠ key_katedra ({keys[qid]})")
        for o in opts:
            e = o.get("explanation", "")
            if not e.strip(): errs.append(f"{qid}/{o['id']}: brak wyjaśnienia")
            if len(e) > 600: errs.append(f"{qid}/{o['id']}: wyjaśnienie za długie ({len(e)})")
            text_issues(e, f"{qid}/{o['id']}", errs); text_issues(o["text"], f"{qid}/{o['id']} treść", errs)
        ex = q.get("explanation", "")
        if not ex.startswith("**Zasada:**"): errs.append(f"{qid}: explanation ma zaczynać się od **Zasada:**")
        if q.get("dispute") and "**Uwaga do klucza:**" not in ex: errs.append(f"{qid}: spór bez Uwagi do klucza")
        text_issues(ex, qid + " explanation", errs); text_issues(q.get("text", ""), qid + " trzon", errs)
        if not str(q.get("concept", "phys-lek-x")).startswith("phys-lek-"): errs.append(f"{qid}: concept")
        if q.get("m1"): check_m1(q["m1"], qid + "-m1", errs)
        elif "m1" not in q or (q.get("m1") is None and "nowe" in path): pass
    if "out_SR" not in path:
        lets = [q["m1"]["correct_option_id"] for q in data if q.get("m1")]
        if len(lets) != len(data): errs.append("brak m1 przy części zestawów")
    print("\n".join(errs) if errs else f"OK ({len(data)})")

main(sys.argv[1])
