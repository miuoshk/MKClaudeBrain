import re

path = "robocze/zac10-t4-batch01.txt"
with open(path, encoding="utf-8") as f:
    content = f.read()

# 055 already done in a prior (buggy) run; do the remaining 15 here.
swaps = {
    "ZAC10-056": "c",
    "ZAC10-058": "d",
    "ZAC10-059": "e",
    "ZAC10-060": "b",
    "ZAC10-061": "c",
    "ZAC10-062": "d",
    "ZAC10-063": "e",
    "ZAC10-069": "b",
    "ZAC10-070": "c",
    "ZAC10-071": "d",
    "ZAC10-073": "b",
    "ZAC10-075": "c",
    "ZAC10-079": "e",
    "ZAC10-081": "b",
    "ZAC10-082": "d",
}

blocks = content.split("\n---\n")
out_blocks = []
done = []
for block in blocks:
    m = re.search(r"ID: (ZAC10-\d+)", block)
    if not m or m.group(1) not in swaps:
        out_blocks.append(block)
        continue
    qid = m.group(1)
    target = swaps[qid]
    lines = block.split("\n")
    opt_a = opt_x = None
    proj_a_idx = proj_x_idx = None
    opt_a_idx = opt_x_idx = None
    for i, line in enumerate(lines):
        mo = re.match(r"^A\. (.*)$", line)
        mx = re.match(r"^" + target.upper() + r"\. (.*)$", line)
        if mo:
            opt_a = mo.group(1)
            opt_a_idx = i
        if mx:
            opt_x = mx.group(1)
            opt_x_idx = i
        mpa = re.match(r"^A: (.*)$", line)
        mpx = re.match(r"^" + target.upper() + r": (.*)$", line)
        if mpa:
            proj_a_idx = i
        if mpx:
            proj_x_idx = i
    assert opt_a is not None and opt_x is not None, (qid, "opt")
    assert proj_a_idx is not None and proj_x_idx is not None, (qid, "proj")

    lines[opt_a_idx] = "A. " + opt_x
    lines[opt_x_idx] = target.upper() + ". " + opt_a

    pa_line = lines[proj_a_idx]
    px_line = lines[proj_x_idx]
    pa_rest = re.match(r"^A: (.*)$", pa_line).group(1)
    px_rest = re.match(r"^" + target.upper() + r": (.*)$", px_line).group(1)
    lines[proj_a_idx] = "A: " + px_rest
    lines[proj_x_idx] = target.upper() + ": " + pa_rest

    changed_klucz = False
    for i, line in enumerate(lines):
        if line.strip() == "KLUCZ: a":
            lines[i] = "KLUCZ: " + target
            changed_klucz = True
            break
    assert changed_klucz, (qid, "klucz")

    out_blocks.append("\n".join(lines))
    done.append(qid)

new_content = "\n---\n".join(out_blocks)
with open(path, "w", encoding="utf-8") as f:
    f.write(new_content)

print("done, swapped:", len(done), done)
