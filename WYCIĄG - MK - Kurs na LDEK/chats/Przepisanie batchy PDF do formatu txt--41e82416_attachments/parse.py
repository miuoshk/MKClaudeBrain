import re

def parse_czesc1(text, rok):
    # split on "Pytanie nr N"
    blocks = re.split(r'\nPytanie nr (\d+)\n', '\n' + text)
    # blocks[0] is empty/preamble, then pairs of (num, content)
    entries = []
    it = iter(blocks[1:])
    for num, content in zip(it, it):
        entries.append((int(num), content.strip()))
    out = []
    for num, content in entries:
        out.append(format_entry(num, rok, content))
    return out

def parse_czesc2(text, rok):
    blocks = re.split(r'\nNr (\d+)\. ', '\n' + text)
    entries = []
    it = iter(blocks[1:])
    for num, content in zip(it, it):
        entries.append((int(num), content.strip()))
    out = []
    for num, content in entries:
        out.append(format_entry(num, rok, content))
    return out

def format_entry(num, rok, content):
    # find key line
    key_match = re.search(r'Prawidłowa odpowiedź to:\s*\n?(.*)$', content, re.DOTALL)
    klucz = "brak"
    body = content
    if key_match:
        after = key_match.group(1)
        # find a single letter answer possibly like "A." or letter followed by list
        m = re.match(r'\s*([A-E])\.', after.strip())
        if m:
            klucz = m.group(1)
        body = content[:key_match.start()].strip()
    else:
        # maybe answer options already contain no "Prawidłowa odpowiedź to" line,
        # meaning open MCQ without explicit stem sentence - check if content ends with lettered options with no key given
        klucz = "brak"
        body = content.strip()

    # Now, within body, split into question stem and options A-E
    # Find first occurrence of "\nA. " or "A. " marking start of options
    opt_match = re.search(r'\n?A\.\s', body)
    if opt_match:
        stem = body[:opt_match.start()].strip()
        opts_text = body[opt_match.start():].strip()
    else:
        stem = body.strip()
        opts_text = ""

    # normalize whitespace in stem
    stem = re.sub(r'\s*\n\s*', ' ', stem).strip()
    # normalize options text: collapse newlines, keep letter boundaries
    opts_text = re.sub(r'\s*\n\s*', ' ', opts_text).strip()
    # ensure each option starts with "A." "B." etc with a space before letter for readability, split and rejoin
    opts_text = re.sub(r'\s+([B-E])\.\s', r' \1. ', opts_text)

    return f"--- NR: {num} ROK: {rok} PYTANIE: {stem} {opts_text} KLUCZ: {klucz} ---"

with open('/home/claude/work/doc_czesc1_raw.txt', encoding='utf-8') as f:
    t1 = f.read()
with open('/home/claude/work/doc_czesc2_raw.txt', encoding='utf-8') as f:
    t2 = f.read()

out1 = parse_czesc1(t1, 2026)
out2 = parse_czesc2(t2, 2023)

with open('/mnt/user-data/outputs/LDEK_ortodoncja_czesc1_2026.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(out1))

with open('/mnt/user-data/outputs/LDEK_ortodoncja_czesc2_2023.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(out2))

print("Czesc1 count:", len(out1))
print("Czesc2 count:", len(out2))
print(out1[0])
print(out2[0])
