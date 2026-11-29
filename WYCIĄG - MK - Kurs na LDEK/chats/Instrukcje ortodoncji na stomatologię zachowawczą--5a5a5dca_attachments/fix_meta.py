#!/usr/bin/env python3
"""Usuwa meta-odwołania do materiału źródłowego ze stref widocznych dla zdającego.
PROJEKT: (notatki warsztatowe) pozostaje nietknięty — nie trafia do bazy."""
import re
import sys

# (wzorzec, zamiennik) — stosowane po kolei, tylko w trzonie/opcjach/wyjaśnieniu
SUBS = [
    # --- pełne frazy wprowadzające ---
    (r"Materiał wprost wymienia wśród ", "Do "),
    (r"Materiał wprost wymienia go też wśród ", "Stosuje się go też wśród "),
    (r"Materiał wprost wymienia ", "Wymienia się "),
    (r"Materiał wprost przypisuje ", "Przypisuje się "),
    (r"Materiał wprost podaje ", "Znane są "),
    (r"Materiał wprost potwierdza ", "Prawdziwe są również "),
    (r"Materiał wprost zalicza ", "Zalicza się "),
    (r"Materiał wprost wskazuje ", "Wskazuje się "),
    (r"Materiał wprost stwierdza, że ", "Prawdą jest, że "),
    (r"Materiał wyróżnia ", "Wyróżnia się "),
    (r"Materiał opisuje ", "Opisuje się "),
    (r"Materiał podaje, że ", "Prawdą jest, że "),
    (r"Materiał podaje ", "Znane są "),
    (r"Materiał wymienia ", "Wymienia się "),
    (r"Materiał zalicza ", "Zalicza się "),
    (r"Materiał nie wiąże ", "Nie wiąże się "),
    (r"Materiał nie twierdzi, że ", "Nieprawdą jest, że "),
    (r"Materiał nie opisuje ", "Nie opisuje się "),
    (r"Materiał nie podaje nazwisk", "Nie ustalono nazwisk"),
    (r"Materiał nie przypisuje ", "Nie przypisuje się "),

    # --- w środku zdania (mała litera) ---
    (r"materiał wprost wymienia ", "wymienia się "),
    (r"materiał wprost podaje ", "znane są "),
    (r"materiał wprost przypisuje ", "przypisuje się "),
    (r"materiał wprost potwierdza ", "prawdziwe są "),
    (r"materiał wprost zalicza ", "zalicza się "),
    (r"materiał wprost wskazuje ", "wskazuje się "),
    (r"materiał wymienia ", "wymienia się "),
    (r"materiał opisuje ", "opisuje się "),
    (r"materiał podaje ", "znane są "),
    (r"materiał przypisuje ", "przypisuje się "),
    (r"materiał zalicza ", "zalicza się "),
    (r"materiał wyróżnia ", "wyróżnia się "),
    (r"materiał wskazuje ", "wskazuje się "),
    (r"materiał nie opisuje ", "nie opisano "),
    (r"materiał nie podaje ", "nie podano "),
    (r"materiał nie twierdzi", "nie twierdzi się"),
    (r"materiał w ogóle nie podaje ", "nie podano "),

    # --- "zgodnie z materiałem" / "zgodnie z tabelą" ---
    (r",\s*zgodnie z materiałem,\s*", ", "),
    (r"\s*,\s*zgodnie z tabelą w materiale,\s*", ", "),
    (r"zgodnie z materiałem\s+", ""),
    (r"zgodnie z materiałem", ""),
    (r"zgodnie z tabelą w materiale", ""),
    (r"Zgodnie z tabelą preparatów", "Wśród preparatów"),

    # --- "w materiale" jako lokalizacja ---
    (r"wprost wymienionych w materiale:\s*", "następujących: "),
    (r"wymienionych w materiale", "opisywanych"),
    (r"wymieniony w materiale", "stosowany"),
    (r"wymienione w materiale", "opisywane"),
    (r"opisanego w materiale ", "opisywanego "),
    (r"przywołaną w materiale jedynie jako porównanie", "przywołaną jedynie jako porównanie"),
    (r"nie mają w materiale opisanego ", "nie mają opisanego "),
    (r"nie są w materiale wymienione ", "nie są wymieniane "),
    (r"przypisane w materiale ", "przypisane "),
    (r"jest w materiale wymieniony ", "należy "),
    (r"potwierdzone w materiale", "potwierdzone"),
    (r"opisane w materiale", "opisywane"),
    (r"podane w materiale", "podawane"),
    (r"zawarte w materiale", "opisywane"),
    (r"w materiale wprowadzenia ", "wprowadzenia "),
    (r"\s*w materiale\b", ""),

    # --- odwołania do struktury tekstu ---
    (r"opisanego w kolejnym podrozdziale", "o zbliżonym zastosowaniu"),
    (r"opisanego we wcześniejszym podrozdziale", "o zbliżonym zastosowaniu"),
    (r"opisanym w bezpośrednim sąsiedztwie", "pokrewnym"),
    (r"w tym samym akapicie", ""),
    (r"w tym samym zdaniu", ""),
    (r"w tym samym fragmencie", ""),
]


def clean_visible(block: str) -> tuple[str, int]:
    """Czyści tylko część przed PROJEKT:."""
    if "PROJEKT:" in block:
        visible, projekt = block.split("PROJEKT:", 1)
        projekt = "PROJEKT:" + projekt
    else:
        visible, projekt = block, ""

    n = 0
    for pat, repl in SUBS:
        visible, k = re.subn(pat, repl, visible)
        n += k

    # sprzątanie po usunięciach: podwójne spacje, spacja przed przecinkiem/kropką
    visible = re.sub(r"[ \t]{2,}", " ", visible)
    visible = re.sub(r"\s+([,.;:])", r"\1", visible)
    visible = re.sub(r",\s*,", ",", visible)
    return visible + projekt, n


def main(path: str) -> None:
    raw = open(path, encoding="utf-8").read()
    blocks = raw.split("\n---\n")
    out, total = [], 0
    for b in blocks:
        cleaned, n = clean_visible(b)
        total += n
        out.append(cleaned)
    open(path, "w", encoding="utf-8").write("\n---\n".join(out))
    print(f"{path}: {total} zamian")


if __name__ == "__main__":
    for p in sys.argv[1:]:
        main(p)
