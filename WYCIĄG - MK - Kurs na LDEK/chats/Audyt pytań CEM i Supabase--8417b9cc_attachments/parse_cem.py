#!/usr/bin/env python3
"""CEM chirurgia PDF (pdftotext) -> cem/cem_raw.jsonl w konwencji bazy CEM.

Konwencja (jak PED/ORT CEM): stwierdzenia "1) ..." w trzonie (bez średników na końcu),
bez linii "Prawidłowa odpowiedź to:", opcje a–e bez kropki końcowej,
zestawy "1,2,3" -> "1, 2 i 3". Treść poza tym bez zmian.
"""
import json, re, sys

def clean_lines(path):
    t = open(path, encoding="utf-8").read().replace("\f", "\n")
    out = []
    for l in t.splitlines():
        s = l.strip()
        if re.fullmatch(r"\d{1,3}", s):
            continue
        out.append(s)
    return out

def split_questions(lines, start_re):
    qs, cur = [], None
    for l in lines:
        m = re.match(start_re, l)
        if m:
            if cur: qs.append(cur)
            cur = {"num": int(m.group(1)), "lines": []}
            rest = l[m.end():].strip()
            if rest: cur["lines"].append(rest)
        elif cur is not None:
            cur["lines"].append(l)
    if cur: qs.append(cur)
    return qs

OPT_SPLIT = re.compile(r"(?:(?<=^)|(?<=\s))([A-E])\.\s")

def fmt_set(txt):
    t = txt.strip().rstrip(".").strip()
    if re.fullmatch(r"\d+(\s*,\s*\d+)*", t):
        nums = [n.strip() for n in t.split(",")]
        if len(nums) == 1:
            return f"tylko {nums[0]}"
        return ", ".join(nums[:-1]) + " i " + nums[-1]
    return None

def parse_q(q, part):
    body = [l for l in q["lines"]]
    # znajdź początek opcji: pierwsza linia zaczynająca się od "A. "
    idx = None
    for i, l in enumerate(body):
        if re.match(r"^A\.\s", l):
            idx = i
    # ostatnie "A." które ma po sobie B.
    cand = [i for i, l in enumerate(body) if re.match(r"^A\.\s", l)]
    idx = None
    for i in cand:
        rest = " ".join(body[i:])
        if re.search(r"(^|\s)B\.\s", rest):
            idx = i
            break
    if idx is None:
        raise ValueError(f"{part}-{q['num']}: brak opcji")
    stem_lines = [l for l in body[:idx] if l]
    opt_text = " ".join(l for l in body[idx:] if l)
    # rozbij po A. B. C. D. E. w kolejności
    opts, pos = [], 0
    letters = "ABCDE"
    starts = []
    search_from = 0
    for L in letters:
        m = re.compile(r"(?:^|\s)" + L + r"\.\s").search(opt_text, search_from)
        if not m:
            raise ValueError(f"{part}-{q['num']}: brak opcji {L}")
        starts.append((L, m.start(), m.end()))
        search_from = m.end()
    for k, (L, s, e) in enumerate(starts):
        end = starts[k + 1][1] if k + 1 < len(starts) else len(opt_text)
        opts.append(opt_text[e:end].strip())
    # trzon: scal linie, stwierdzenia osobno
    stem_parts, stmts = [], []
    for l in stem_lines:
        if re.match(r"^Prawidłowa odpowiedź to:?$", l):
            continue
        m = re.match(r"^(\d+)\)\s*(.*)$", l)
        if m:
            stmts.append([int(m.group(1)), m.group(2)])
        elif stmts:
            stmts[-1][1] += " " + l
        else:
            stem_parts.append(l)
    stem = " ".join(stem_parts)
    stem = re.sub(r"\s+", " ", stem).strip()
    # dehyphenate "skrzydłowo- podniebiennej" -> zostawiamy jak w PDF (pdftotext non-layout już skleja)
    lines = [stem]
    for n, s in stmts:
        s = re.sub(r"\s+", " ", s).strip()
        s = re.sub(r"[;.,]+$", "", s)
        lines.append(f"{n}) {s}")
    is_set = bool(stmts)
    out_opts = []
    for L, o in zip("abcde", opts):
        o = re.sub(r"\s+", " ", o).strip()
        o = re.sub(r";\.$", "", o)
        o = re.sub(r"\.$", "", o).strip()
        if is_set:
            f = fmt_set(o)
            if f: o = f
        out_opts.append({"id": L, "text": o})
    return {"part": part, "num": q["num"], "text": "\n".join(lines), "options": out_opts,
            "is_set": is_set, "raw": "\n".join(q["lines"])}

def main():
    rows = []
    for path, part, rx in (("cem/c1.txt", 1, r"^Pytanie nr (\d+)\s*$"), ("cem/c2.txt", 2, r"^Nr (\d+)\.\s*")):
        lines = clean_lines(path)
        for q in split_questions(lines, rx):
            try:
                rows.append(parse_q(q, part))
            except ValueError as e:
                print("BŁĄD", e)
    for r in rows:
        r["source_code"] = f"CEM-CHS{r['part']}-{r['num']:03d}"
    with open("cem/cem_raw.jsonl", "w", encoding="utf-8") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
    for part in (1, 2):
        nums = [r["num"] for r in rows if r["part"] == part]
        miss = sorted(set(range(1, max(nums) + 1)) - set(nums))
        dup = sorted({n for n in nums if nums.count(n) > 1})
        print(f"część {part}: {len(nums)} pytań, max {max(nums)}, luki {miss}, duplikaty {dup}")

main()
