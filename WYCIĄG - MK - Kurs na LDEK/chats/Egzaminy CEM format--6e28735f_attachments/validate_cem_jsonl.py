#!/usr/bin/env python3
"""Walidator plików JSONL z crawla CEM (LDEK/LEK).
Użycie:  python3 validate_cem_jsonl.py LDEK_2026_jesien.jsonl [kolejne.jsonl ...]
Kod wyjścia 1, jeśli są błędy blokujące (ERR). Ostrzeżenia (WARN) nie blokują.
"""
import json, re, sys, collections

REQ = ["source_id", "exam", "session_year", "session_season", "question_no", "url",
       "scraped_at", "stem", "stem_html", "options", "options_html", "correct_raw",
       "status", "stats", "currency_comments", "images", "raw_block_html"]
LETTERS = list("ABCDE")


def check(path):
    errs, warns = [], []
    E = lambda n, m: errs.append(f"[ERR ] Q{n}: {m}")
    W = lambda n, m: warns.append(f"[WARN] Q{n}: {m}")
    rows = []
    for i, line in enumerate(open(path, encoding="utf-8"), 1):
        if not line.strip():
            continue
        try:
            rows.append(json.loads(line))
        except Exception as ex:
            errs.append(f"[ERR ] linia {i}: niepoprawny JSON ({ex})")
    nos = [r.get("question_no") for r in rows]
    dup = [k for k, v in collections.Counter(nos).items() if v > 1]
    if dup:
        errs.append(f"[ERR ] zduplikowane numery: {dup}")
    if nos:
        miss = sorted(set(range(1, max(nos) + 1)) - set(nos))
        if miss:
            warns.append(f"[WARN] dziury w numeracji: {miss}")

    for r in rows:
        n = r.get("question_no", "?")
        for k in REQ:
            if k not in r:
                E(n, f"brak pola {k}")
        raw = r.get("raw_block_html", "")
        opts = r.get("options", {})
        if sorted(opts) != LETTERS:
            W(n, f"opcje {sorted(opts)} zamiast A–E")
        # 1) <br> zjedzony w plain text -> sklejone punkty "...:1) ...;2) ..."
        for lab, t, h in [("stem", r.get("stem", ""), r.get("stem_html", ""))] + \
                [(k, opts.get(k, ""), r.get("options_html", {}).get(k, "")) for k in opts]:
            if re.search(r"<br\s*/?>", h, re.I) and "\n" not in t:
                E(n, f"{lab}: <br> w HTML, brak \\n w tekście (sklejone punkty)")
            if " " in t or "&emsp;" in t:
                E(n, f"{lab}: śmieciowe spacje &emsp;/U+2003 w tekście")
            if re.search(r"&[a-z]+;|&#\d+;", t):
                E(n, f"{lab}: niezdekodowana encja HTML")
            if re.search(r"<sup>|<sub>", h, re.I) and t == re.sub(r"<[^>]+>", "", h):
                W(n, f"{lab}: indeks górny/dolny spłaszczony w tekście (np. F- zamiast F⁻)")
        # 2) obrazki
        imgs_raw = re.findall(r"<img[^>]+src=\"([^\"]+)\"", raw, re.I)
        if len(imgs_raw) != len(r.get("images", [])):
            E(n, f"{len(imgs_raw)} <img> w raw_block_html, a w images: {len(r.get('images', []))} -> {imgs_raw}")
        # 3) klucz zgodny z surowym HTML
        m = re.search(r"Prawidłowa odpowiedź to:\s*([A-E])\s*</p>", raw)
        if r.get("status") == "ok":
            if r.get("correct_raw") not in LETTERS:
                E(n, f"status ok, ale correct_raw={r.get('correct_raw')!r}")
            elif m and m.group(1) != r["correct_raw"]:
                E(n, f"klucz {r['correct_raw']} ≠ HTML {m.group(1)}")
        # 4) statystyki
        s = r.get("stats") or {}
        p = s.get("pct") or {}
        if sorted(p) != LETTERS:
            E(n, f"pct ma klucze {sorted(p)}")
        elif abs(sum(v or 0 for v in p.values()) - 100) > 0.5:
            W(n, f"suma pct = {sum(v or 0 for v in p.values()):.1f}")
        for k in ("difficulty_index", "discrimination_index"):
            if not isinstance(s.get(k), (int, float)):
                W(n, f"{k} = {s.get(k)!r}")
        rp = s.get("rpbi")
        if not (isinstance(rp, dict) and sorted(rp) == LETTERS):
            E(n, "brak stats.rpbi {A..E} (RPBI jest per opcja, nie jedna liczba)")
        # 5) metadane CEM
        if "cem_question_id" not in r:
            W(n, "brak cem_question_id (hidden input id1 w formularzu komentarza)")
        # 6) sygnały merytoryczne (nie błąd parsera, tylko flaga dla recenzji)
        key = r.get("correct_raw")
        if key in p and p and max(p, key=p.get) != key:
            W(n, f"klucz {key} ({p[key]}%) nie jest najczęstszą odpowiedzią ({max(p, key=p.get)} {max(p.values())}%)")
        if isinstance(rp, dict) and key in rp and rp[key] is not None and rp[key] <= 0:
            W(n, f"RPBI klucza {key} = {rp[key]} ≤ 0 -> podejrzany klucz / pytanie do recenzji")
    return rows, errs, warns


if __name__ == "__main__":
    bad = False
    for path in sys.argv[1:]:
        rows, errs, warns = check(path)
        print(f"\n=== {path}: {len(rows)} pytań, {len(errs)} ERR, {len(warns)} WARN")
        for x in errs + warns:
            print(x)
        bad |= bool(errs)
    sys.exit(1 if bad else 0)
