"""P3 krok 1: samotne „(s. N)” na koniec poprzedniego tekstu (README obok).

Użycie: python3 scripts/podrecznik/latki/strony.py [pliki.md …]   (domyślnie wszystkie rozdziały)
Reguły:
- cel = najbliższa wcześniejsza linia tekstu (akapit, punkt listy, linia cytatu „>”) w tej samej sekcji;
  tabele, dyrektywy (::rycina, ::algorytm, :pytanie…) i puste linie przeskakuje;
- przez nagłówek (#) nie przechodzi; zamkniętą ramkę (:::…:::) przeskakuje w całości (strona nie wchodzi
  do ramki, z której nie pochodzi); dojście do otwarcia własnej ramki = koniec szukania w tył;
- bez celu z tyłu: pierwsza linia tekstu dalej (do nagłówka); bez niej linia zostaje (raport);
- wstawia „ (s. N)” przed końcową interpunkcją; gdy cel już kończy się „(s. …)”, scala strony w jeden
  nawias (bez powtórzeń).
"""
import glob, re, sys

PAGE = r"\d+(?:\s*[–-]\s*\d+)?"
LONE = re.compile(rf"^(>\s*)?\(s\.\s*({PAGE}(?:[,;]\s*{PAGE})*)\)\s*$")
TAIL = re.compile(rf"\s*\(s\.\s*({PAGE}(?:[,;]\s*{PAGE})*)\)(?P<p>[.!?:;]?)(?P<e>[*_\"”’)]*)\s*$")
OPEN = re.compile(r"^\s*:::+[a-zA-Ząćęłńóśźż-]+")
CLOSE = re.compile(r"^\s*:::+\s*$")


def is_text(l):
    s = l.strip()
    if not s or s.startswith(("|", "#", "::", ":pytanie", "$$", "```", "![", "<", "---")):
        return False
    if LONE.match(s):
        return False
    s2 = re.sub(r"^>\s*", "", s)
    return bool(s2) and not s2.startswith(("|", "::", "$$", "```"))


def merge_pages(old, new):
    parts = [p.strip() for p in re.split(r"[,;]", old) if p.strip()]
    for p in [p.strip() for p in re.split(r"[,;]", new) if p.strip()]:
        if p not in parts:
            parts.append(p)
    return ", ".join(parts)


def attach(line, pages):
    m = TAIL.search(line)
    if m:
        merged = merge_pages(m.group(1), pages)
        return line[: m.start()] + f" (s. {merged})" + m.group("p") + m.group("e")
    m = re.search(r"(?P<p>[.!?:;])(?P<e>[*_\"”’)]*)\s*$", line)
    if m and not line.rstrip().endswith(("**:", ":**")):
        return line[: m.start()] + f" (s. {pages})" + m.group("p") + m.group("e")
    return line.rstrip() + f" (s. {pages})"


def fix(md):
    L = md.split("\n")
    fm_end = L.index("---", 1) if L and L[0] == "---" else -1
    drop, left = set(), []
    for i, raw in enumerate(L):
        if i <= fm_end:
            continue
        m = LONE.match(raw.strip())
        if not m:
            continue
        pages = re.sub(r"\s*([–-])\s*", r"\1", m.group(2))
        target, j, depth = None, i - 1, 0
        while j > fm_end:
            s = L[j]
            if s.startswith("#"):
                break
            if CLOSE.match(s):
                depth += 1
            elif OPEN.match(s):
                if depth == 0:
                    break
                depth -= 1
            elif depth == 0 and j not in drop and is_text(s):
                target = j
                break
            j -= 1
        if target is None:
            j = i + 1
            while j < len(L) and not L[j].startswith("#") and not OPEN.match(L[j]) and not CLOSE.match(L[j]):
                if is_text(L[j]):
                    k = j
                    while k + 1 < len(L) and L[k + 1].strip() and is_text(L[k + 1]) and not re.match(r"\s*([-*]|\d+\.)\s", L[k + 1]):
                        k += 1
                    target = k
                    break
                j += 1
        if target is None:
            left.append(i + 1)
            continue
        L[target] = attach(L[target], pages)
        drop.add(i)
    out = []
    for i, l in enumerate(L):
        if i in drop:
            # usuń też jedną pustą linię, żeby nie zostały dwie puste z rzędu
            if out and out[-1].strip() == "" and i + 1 < len(L) and L[i + 1].strip() == "":
                continue
            continue
        out.append(l)
    res = "\n".join(out)
    res = re.sub(r"\n{3,}", "\n\n", res)
    return res, len(drop), left


if __name__ == "__main__":
    files = sys.argv[1:] or sorted(glob.glob("content/*/podrecznik/*.md"))
    tot = 0
    for f in files:
        md = open(f).read()
        new, n, left = fix(md)
        if n:
            open(f, "w").write(new)
        tot += n
        if left:
            print(f"{f}: zostały linie {left}")
    print("przeniesione:", tot)
