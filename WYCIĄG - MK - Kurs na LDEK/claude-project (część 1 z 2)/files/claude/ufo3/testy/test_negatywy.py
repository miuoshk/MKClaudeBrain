"""Negatywy kontraktu, audytu i buildu UFO 3.0. Uruchamia run_tests.sh.

Każdy przypadek: mutacja poprawnego wzorca → oczekiwany kod w raporcie.
Te same przypadki mają przejść port Zod (schemaV3.spec.ts) i SQL (ufo3_valid.sql).
"""
from __future__ import annotations

import copy
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPTS = os.path.join(HERE, "..", "scripts")
sys.path.insert(0, SCRIPTS)

from ufo3_audit import editorial  # noqa: E402
from ufo3_build import BuildError, build_one, parse_question  # noqa: E402
from ufo3_contract import parse_option_set, validate_blocks  # noqa: E402

WZORCE = os.path.join(HERE, "..", "wzorce", "poprawki-chs-ufo3.full.jsonl")
rows = {r["id"]: r for r in (json.loads(l) for l in open(WZORCE, encoding="utf-8"))}
SBA, SS = rows["chs-10-014"], rows["chs-11-027"]


def codes(row: dict) -> str:
    errs = validate_blocks(row["blocks"], row["options"], row["correct_option_id"], row.get("text"))
    try:
        fail, warn = editorial(row)
    except Exception as exc:  # audyt nie może się wywrócić
        return " ".join(errs) + f" CRASH {exc!r}"
    return " ".join(errs + fail + warn)


def mut(base: dict, fn) -> dict:
    row = copy.deepcopy(base)
    fn(row["blocks"]) if fn.__code__.co_argcount == 1 else fn(row["blocks"], row)
    return row


CASES = [
    ("T1 litera opcji", SBA, lambda b: b.update(trap="Jak w odpowiedzi B, kusi lokalizacja."), "T1"),
    ("T1 brak FP: E. coli, witamina D", SBA,
     lambda b: b.update(trap="E. coli i witamina D nie mają tu znaczenia; różnicuje lokalizacja i wiek."), "!T1"),
    ("T3 emoji", SBA, lambda b: b.update(trap="Lokalizacja i wiek ⭐ różnicują."), "T3"),
    ("T3 brak FP: ♀", SBA, lambda b: b.update(trap="Lokalizacja i wiek różnicują, także u ♀."), "!T3"),
    ("T4 meta", SBA, lambda b: b["distractors"].update(b="W tym podziale torbiel resztkowa jest jednokomorowa."), "T4"),
    ("T5 -łeś", SBA, lambda b: b.update(trap="Wybrałeś objawy agresji zamiast lokalizacji."), "T5"),
    ("T5 jesteś pewna", SBA, lambda b: b.update(trap="Jeśli jesteś pewna, sprawdź lokalizację."), "T5"),
    ("T6 tryb rozkazujący (mała litera)", SBA, lambda b: b["distractors"].update(b="usuń 2) i dodaj 3)."), "T6"),
    ("T7 pozycyjne", SBA, lambda b: b["distractors"].update(c="Żadne z powyższych nie pasuje."), "T7"),
    ("T8 prosty cudzysłów", SBA, lambda b: b.update(trap='Tzw. "objawy agresji" nie różnicują; lokalizacja i wiek tak.'), "T8"),
    ("T9 TODO", SBA, lambda b: b.update(takeaway="TODO"), "T9"),
    ("C02 brak komentarza do opcji", SBA, lambda b: b["distractors"].pop("c"), "C02 distractors"),
    ("C02 klucz spoza opcji", SBA, lambda b, r: r.update(correct_option_id="x"), "nie jest opcją"),
    ("C03 contrast 1 wiersz", SBA, lambda b: b.update(contrast=[["Cecha", "X", "Y"]]), "C03 contrast"),
    ("C05 pivot na kluczu", SBA, lambda b: b["pivot"].update(option="a"), "C05"),
    ("C05 pivot jako lista", SBA, lambda b: b["pivot"].update(option=["d"]), "C05"),
    ("C07 Zasada = Pułapka", SBA, lambda b: b.update(trap=b["takeaway"]), "C07"),
    ("C08 bold w Zasadzie", SBA, lambda b: b.update(takeaway="**Gruczołowa** z przodu żuchwy."), "C08"),
    ("C02 brak label", SS, lambda b: b["statements"][0].pop("label"), "label"),
    ("C02 correction przy prawdzie", SS, lambda b: b["statements"][1].update(correction="x"), "prawdziwe stwierdzenie"),
    ("C06 zestaw ≠ tekst opcji", SS, lambda b: b["optionStatements"].update(d=["s2", "s5"]), "C06 optionStatements.d"),
    ("C06 nieistniejące stwierdzenie", SS, lambda b, r: r["options"][3].update(text="2 i 6"), "nieistniejące"),
    ("C06 klucz ≠ prawdziwe", SS, lambda b: b["statements"][4].update(isTrue=False, correction="x"), "zestaw klucza"),
    ("C06 trzon ≠ bloki", SS, lambda b, r: r.update(text=r["text"] + "\n6) Dodatkowe stwierdzenie."), "w trzonie"),
    ("C03 12 stwierdzeń dozwolone", SS, lambda b: b["statements"].extend(
        {**b["statements"][0], "id": f"s{n}", "number": n} for n in range(6, 13)), "!C03 statements"),
    ("C03 13 stwierdzeń za dużo", SS, lambda b: b["statements"].extend(
        {**b["statements"][0], "id": f"s{n}", "number": n} for n in range(6, 14)), "C03 statements"),
    ("E15 długa etykieta przy 9+", SS, lambda b: b["statements"].extend(
        {**b["statements"][0], "id": f"s{n}", "number": n, "label": "etykieta stwierdzenia wyraźnie dłuższa niż czterdzieści znaków"}
        for n in range(6, 10)), "E15"),
    ("C00 śmieciowe typy", SBA, lambda b: b.update(takeaway=5, distractors=[1], pivot={"option": ["d"], "criterion": 3}), "C0"),
]


def run() -> int:
    bad = 0
    for name, base, fn, expect in CASES:
        report = codes(mut(base, fn))
        if "CRASH" in report:
            ok = False
        elif expect.startswith("!"):
            ok = expect[1:] not in report
        else:
            ok = expect in report
        if not ok:
            bad += 1
            print(f"FAIL {name}: oczekiwano {expect!r}, raport: {report[:300]}")
    # parser: „A. facialis” / „E. coli” w trzonie nie są opcjami
    stem, opts = parse_question("Zakażenie E. coli u pacjenta.\nA. facialis bywa uszkodzona.\n\n"
                                "A. jeden\nB. dwa\nC. trzy\nD. cztery\nE. coli w opcji")
    if [o["id"] for o in opts] != list("abcde") or "A. facialis" not in stem:
        bad += 1
        print("FAIL parse_question: opcje z trzonu", opts)
    # zestawy: formy opcji
    for text, want in [("2, 4, i 5", [2, 4, 5]), ("tylko 3", [3]), ("1 oraz 2", [1, 2]),
                       ("wszystkie wymienione", [1, 2, 3, 4, 5]), ("0 i 1", None)]:
        if parse_option_set(text, [1, 2, 3, 4, 5]) != want:
            bad += 1
            print(f"FAIL parse_option_set({text!r})")
    # build: znaczniki TODO i „|” w treści dają BuildError, nie wyjątek
    block = open(os.path.join(HERE, "..", "wzorce", "poprawki-chs-ufo3.txt"), encoding="utf-8").read().split("\n---\n")[2]
    for broken, why in [(block.replace("PIVOT: 5 |", "PIVOT: TODO numer |"), "PIVOT TODO"),
                        (block.replace("To pełny podział", "To pełny | podział"), "| w treści")]:
        try:
            build_one(broken)
            bad += 1
            print(f"FAIL build bez błędu: {why}")
        except BuildError:
            pass
    # eksport → build: statement_set z TODO nie przechodzi buildu, SBA z TODO pada w audycie (T9)
    tmp = tempfile.mkdtemp()
    out_txt = os.path.join(tmp, "e.txt")
    subprocess.run([sys.executable, os.path.join(SCRIPTS, "ufo3_build.py"), "export",
                    os.path.join(HERE, "v2-z-prod.jsonl"), "--out", out_txt], check=True, capture_output=True)
    res = subprocess.run([sys.executable, os.path.join(SCRIPTS, "ufo3_build.py"), "build", out_txt,
                          "--out-prefix", os.path.join(tmp, "e")], capture_output=True, text=True)
    if res.returncode == 0 or "Traceback" in res.stderr:
        bad += 1
        print("FAIL eksport→build: oczekiwano kontrolowanego błędu", res.stdout, res.stderr[-300:])
    # TODO, który przeszedł build (pole tekstowe), zatrzymuje partię w audycie (T9)
    todo_block = block.replace(block.split("ZASADA: ", 1)[1].split("\n", 1)[0], "TODO")
    todo_txt = os.path.join(tmp, "todo.txt")
    open(todo_txt, "w", encoding="utf-8").write(todo_block)
    subprocess.run([sys.executable, os.path.join(SCRIPTS, "ufo3_build.py"), "build", todo_txt,
                    "--out-prefix", os.path.join(tmp, "todo")], check=True, capture_output=True)
    aud = subprocess.run([sys.executable, os.path.join(SCRIPTS, "ufo3_audit.py"), os.path.join(tmp, "todo.full.jsonl")],
                         capture_output=True, text=True)
    if "T9" not in aud.stdout or aud.returncode == 0:
        bad += 1
        print("FAIL audyt: TODO nie zatrzymał partii", aud.stdout[-400:])
    print(f"negatywy: {len(CASES)} przypadków kontraktu/audytu + parser + build — {'OK' if not bad else f'{bad} błędów'}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(run())
