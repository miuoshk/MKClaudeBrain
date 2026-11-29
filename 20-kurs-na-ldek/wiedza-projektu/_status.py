#!/usr/bin/env python3
"""Przelicza kolumnę Status w README.md lustra: plik istnieje → 'kopia'."""
import os, re
here = os.path.dirname(os.path.abspath(__file__))
readme = os.path.join(here, "README.md")
lines = open(readme, encoding="utf-8").read().split("\n")
cnt = {"kopia": 0, "gdzie indziej": 0, "DO SKOPIOWANIA": 0}
out = []
for l in lines:
    m = re.match(r"^\| (\d+) \| `([^`]+)` \| ([^|]+) \| (.*) \|$", l)
    if m:
        i, p, st, where = m.groups()
        st = st.strip()
        t = ("_root/" + p) if not p.startswith("claude/") else p[len("claude/"):]
        if st != "gdzie indziej":
            st = "kopia" if os.path.exists(os.path.join(here, t)) else "DO SKOPIOWANIA"
            where = f"`{t}`"
        cnt[st] += 1
        l = f"| {i} | `{p}` | {st} | {where} |"
    out.append(l)
txt = "\n".join(out)
txt = re.sub(r"Status: \*\*\d+ skopiowane\*\*, \*\*\d+ są już w innym repo\*\* \(nie dublujemy\), \*\*\d+ do skopiowania\*\*",
             f"Status: **{cnt['kopia']} skopiowane**, **{cnt['gdzie indziej']} są już w innym repo** (nie dublujemy), **{cnt['DO SKOPIOWANIA']} do skopiowania**", txt)
open(readme, "w", encoding="utf-8").write(txt)
print(cnt)
