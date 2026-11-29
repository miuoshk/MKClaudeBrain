import re

path = "robocze/zac10-t4-batch01.txt"
with open(path, encoding="utf-8") as f:
    content = f.read()

swaps = {
    "ZAC10-056": "c",
}

blocks = content.split("\n---\n")
for block in blocks:
    m = re.search(r"^ID: (ZAC10-\d+)", block)
    if not m or m.group(1) not in swaps:
        continue
    qid = m.group(1)
    target = swaps[qid]
    lines = block.split("\n")
    print("BEFORE option A:", [l for l in lines if l.startswith("A. ")])
    print("BEFORE option", target.upper()+":", [l for l in lines if l.startswith(target.upper()+". ")])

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
    print("opt_a_idx", opt_a_idx, "opt_x_idx", opt_x_idx)
    print("opt_a", opt_a)
    print("opt_x", opt_x)

    lines[opt_a_idx] = "A. " + opt_x
    lines[opt_x_idx] = target.upper() + ". " + opt_a

    print("AFTER line[opt_a_idx]:", lines[opt_a_idx])
    print("AFTER line[opt_x_idx]:", lines[opt_x_idx])

    new_block = "\n".join(lines)
    print("new_block contains new A line?", "A. laktoferryna" in new_block)
