# -*- coding: utf-8 -*-
"""Podgląd do przeglądu merytorycznego — render zgodny z szablonem protokołu."""
from chs03_blocks import BLOCKS, REVIEW
from chs03_questions import Q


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


lines = ["# UFO v2 — CHS-03 Znieczulenie w chirurgii szczękowo-twarzowej (16 pytań)",
         "",
         "Stan: **na stagingu `ufo-staging`, `blocks_status = draft`, `blocks_source = writer`.** "
         "Prod nietknięty. Poniżej dokładnie to, co renderuje baza (bez emoji, etykiety Pułapka/Zasada). "
         "Pozycje „DO PRZEGLĄDU” to twierdzenia dopisane spoza starego wyjaśnienia — po Twoim OK "
         "status idzie na `reviewed`, po korekcie poprawiam i wgrywam ponownie.",
         ""]
for qid in sorted(BLOCKS):
    stem, options, correct = Q[qid]
    lines += [f"---", "", f"## {qid}", "", stem.replace("\n", "  \n"), ""]
    for oid in sorted(options):
        mark = " ✔" if oid == correct else ""
        lines.append(f"- {oid.upper()}. {options[oid]}{mark}")
    lines += ["", "### Render", "", render(BLOCKS[qid], options, correct), ""]
    if REVIEW.get(qid):
        lines += ["### Do przeglądu", ""] + [f"- {r}" for r in REVIEW[qid]] + [""]

open("/mnt/user-data/outputs/UFO-CHS-03-PRZEGLAD.md", "w", encoding="utf-8").write("\n".join(lines))
print("ok", len("\n".join(lines)))
