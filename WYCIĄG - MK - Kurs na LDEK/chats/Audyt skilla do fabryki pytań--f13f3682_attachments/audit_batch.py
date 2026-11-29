#!/usr/bin/env python3
"""Audyt deterministyczny batcha pytań w formacie TXT fabryki LDEK.

Sprawdza to, co da się sprawdzić maszynowo: rozkład kluczy, długości opcji,
frazy zakazane, rytm trzonów, kompletność bloków, kombinacje T-ZEST.

Nie sprawdza merytoryki. To robi człowiek.

Użycie:
    python3 audit_batch.py batch.txt
    python3 audit_batch.py batch.txt --json          # wynik maszynowy
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path
from statistics import median

LETTERS = ("a", "b", "c", "d", "e")

# --- frazy zakazane -------------------------------------------------------

BANNED_PATTERNS = [
    (r"\bzaznacz\w*\b", "„Zaznacz” — zero wystąpień w korpusie CEM; użyj „Wskaż” lub urwanego trzonu"),
    (r"\bNIE\b", "negacja kapitalizowana — CEM nigdy nie kapitalizuje; użyj „nie”"),
    (r"\bNIGDY\b", "negacja kapitalizowana"),
    (r"wszystkie\s+(?:z\s+)?(?:powyższ|poniższ)\w*", "odniesienie pozycyjne — opcje są tasowane; użyj „wszystkie wymienione”"),
    (r"żadn\w*\s+(?:z\s+)?(?:powyższ|poniższ)\w*", "odniesienie pozycyjne — opcje są tasowane"),
    (r"(?:powyższ|poniższ)\w*\s+(?:odpowiedz|opcj|wariant)\w*", "odniesienie pozycyjne w opcjach"),
]

SOURCE_VOICE = [
    r"(?:wg|według)\s+(?:skryptu|materiału|prezentacji|podręcznika|tekstu|źródła|wykładu)",
    r"w\s+(?:skrypcie|materiale|prezentacji|podręczniku|tekście|źródle|wykładzie)\s+(?:podano|opisano|wskazano|zawarto|przedstawiono)",
    r"(?:jak\s+)?(?:wynika|podano)\s+z\s+(?:materiału|tekstu|prezentacji|skryptu)",
    r"na\s+podstawie\s+(?:udostępnion|załączon|przytoczon)\w*",
    r"(?:przytoczon|omawian|analizowan)\w*\s+(?:fragment|materiał|tekst)",
]

# odwołania do liter w wyjaśnieniu — opcje są tasowane, więc to zawsze błąd
LETTER_REF = re.compile(
    r"(?:odpowiedź|odpowiedzi|opcja|opcji|opcję|wariant|wariancie|wariantu|punkt|punkcie|"
    r"podpunkt|dystraktor)\s+[A-E]\b"
    r"|\b[A-E]\)\s"
    r"|\bpunkt\s+[A-E]\b",
)

# rodziny otwarć trzonu
OPENING_FAMILIES = [
    (r"^któr\w+", "który"),
    (r"^jaki\w*|^jaka\w*|^jakie\w*", "jaki"),
    (r"^wskaż", "wskaż"),
    (r"^oceń", "oceń"),
    (r"^w\s+(?:przypadku|trakcie|czasie|przebiegu)", "w-przypadku"),
    (r"^u\s+(?:pacjent|chor|dziec|kobiet|mężczy)", "u-pacjenta"),
    (r"^(?:pacjent|chory|dziecko|kobieta|mężczyzna|dziewczynka|chłopiec)", "winietka"),
    (r"^do\s+", "do-"),
    (r"^bezpośredni|^najczęst|^typow|^charakterystyczn", "cecha-"),
    (r"^przyczyn|^powikłani|^następstw", "przyczyna-"),
]


def strip_markdown(text: str) -> str:
    return re.sub(r"[*_`#]", "", text)


def word_count(text: str) -> int:
    return len([w for w in re.split(r"\s+", strip_markdown(text).strip()) if w])


def char_count(text: str) -> int:
    return len(strip_markdown(text).strip())


def normalize(text: str) -> str:
    """Fold diacritics for robust pattern matching."""
    decomposed = unicodedata.normalize("NFD", text.lower())
    return "".join(c for c in decomposed if unicodedata.category(c) != "Mn")


# --- parser ---------------------------------------------------------------

def parse_batch(raw: str) -> tuple[list[dict], list[str]]:
    """Rozbija plik na pytania. Zwraca (pytania, błędy_parsowania)."""
    blocks = [b.strip() for b in re.split(r"^---\s*$", raw, flags=re.MULTILINE)]
    blocks = [b for b in blocks if b]
    questions: list[dict] = []
    errors: list[str] = []

    for index, block in enumerate(blocks, 1):
        item: dict = {"_index": index, "options": {}, "design": {}}

        for field in ("ID", "TEMAT", "TYP", "POZIOM"):
            match = re.search(rf"^{field}:\s*(.+)$", block, re.MULTILINE)
            if match:
                item[field.lower()] = match.group(1).strip()

        label = item.get("id") or f"blok {index}"

        stem_match = re.search(
            r"^PYTANIE:\s*\n(.*?)(?=\n\s*[A-E]\.\s)", block, re.MULTILINE | re.DOTALL
        )
        if stem_match:
            item["stem"] = stem_match.group(1).strip()
        else:
            errors.append(f"{label}: brak bloku PYTANIE albo brak opcji po nim")

        for letter in "ABCDE":
            opt = re.search(
                rf"^{letter}\.\s*(.+?)(?=\n\s*[A-E]\.\s|\n\s*KLUCZ:|\Z)",
                block,
                re.MULTILINE | re.DOTALL,
            )
            if opt:
                item["options"][letter.lower()] = " ".join(opt.group(1).split())

        if len(item["options"]) != 5:
            missing = [l for l in "ABCDE" if l.lower() not in item["options"]]
            errors.append(f"{label}: brakuje opcji {', '.join(missing)}")

        key_match = re.search(r"^KLUCZ:\s*([A-Ea-e])\s*$", block, re.MULTILINE)
        if key_match:
            item["key"] = key_match.group(1).lower()
            if key_match.group(1).isupper():
                errors.append(f"{label}: KLUCZ wielką literą — w bazie są małe (a–e)")
        else:
            errors.append(f"{label}: brak poprawnego pola KLUCZ")

        expl = re.search(
            r"^WYJAŚNIENIE:\s*\n(.*?)(?=\n\s*PROJEKT:|\Z)", block, re.MULTILINE | re.DOTALL
        )
        if expl:
            item["explanation"] = expl.group(1).strip()
        else:
            errors.append(f"{label}: brak bloku WYJAŚNIENIE")

        design = re.search(r"^PROJEKT:\s*\n(.*)", block, re.MULTILINE | re.DOTALL)
        if design:
            for line in design.group(1).strip().splitlines():
                dm = re.match(r"^([A-E]):\s*(.+)$", line.strip())
                if dm:
                    item["design"][dm.group(1).lower()] = dm.group(2).strip()

        statements = re.findall(r"^\s*(\d)\)\s*(.+)$", block, re.MULTILINE)
        if statements:
            item["statements"] = {int(n): t.strip() for n, t in statements}

        questions.append(item)

    return questions, errors


# --- sprawdzenia per pytanie ---------------------------------------------

def check_length(item: dict) -> list[tuple[str, str]]:
    """Asymetryczna reguła długości: klucz nigdy najdłuższy, jeden długi
    dystraktor-pułapka dozwolony."""
    issues = []
    options, key = item.get("options", {}), item.get("key")
    if len(options) != 5 or key not in LETTERS:
        return issues

    words = {l: word_count(options[l]) for l in LETTERS}
    chars = {l: char_count(options[l]) for l in LETTERS}
    w_med, c_med = median(words.values()), median(chars.values())
    w_max, c_max = max(words.values()), max(chars.values())

    # 1. klucz najdłuższy — twardy błąd (także przy remisie: nadal jest cue)
    if words[key] == w_max and w_max > w_med:
        tied = [l for l in LETTERS if words[l] == w_max]
        detail = "unikalnie" if len(tied) == 1 else f"ex aequo z {', '.join(sorted(set(tied) - {key})).upper()}"
        issues.append(("BŁĄD", f"klucz jest najdłuższą opcją ({detail}, {w_max} sł. vs mediana {w_med:g}) — najsilniejszy testwise cue"))
    elif chars[key] == c_max and c_max > c_med * 1.15:
        issues.append(("BŁĄD", f"klucz najdłuższy znakowo ({c_max} zn. vs mediana {c_med:g})"))

    # 2. klucz unikalnie najkrótszy — cue odwrotny
    w_min = min(words.values())
    if words[key] == w_min and list(words.values()).count(w_min) == 1:
        if w_med > 0 and (w_med - words[key]) / w_med >= 0.25 and (w_med - words[key]) >= 2:
            issues.append(("OSTRZEŻENIE", f"klucz unikalnie najkrótszy ({words[key]} sł. vs mediana {w_med:g}) — działa jako cue"))

    # 3. długi dystraktor-pułapka: dozwolony jeden, do ~2.2x mediany
    long_traps = [l for l in LETTERS if l != key and w_med > 0 and words[l] / w_med > 1.6]
    if len(long_traps) > 1:
        issues.append(("OSTRZEŻENIE", f"więcej niż jeden bardzo długi dystraktor ({', '.join(sorted(l.upper() for l in long_traps))}) — pułapka ma być jedna"))
    for letter in long_traps:
        if w_med > 0 and words[letter] / w_med > 2.2:
            issues.append(("OSTRZEŻENIE", f"dystraktor {letter.upper()} przekracza 2,2× mediany ({words[letter]} sł.) — sprawdź, czy długość jest merytoryczna, nie z waty"))

    # 4. rozrzut pozostałych (bez celowej pułapki)
    rest = {l: words[l] for l in LETTERS if l not in long_traps}
    if len(rest) >= 4:
        r_med = median(rest.values())
        spread = (max(rest.values()) - min(rest.values())) / max(r_med, 1)
        if spread > 0.9 and (max(rest.values()) - min(rest.values())) >= 5:
            issues.append(("OSTRZEŻENIE", f"duży rozrzut długości pozostałych opcji (×{spread:.1f} mediany)"))

    return issues


def check_banned(item: dict) -> list[tuple[str, str]]:
    issues = []
    stem = item.get("stem", "")
    learner_text = stem + "\n" + "\n".join(item.get("options", {}).values())
    normalized = normalize(learner_text)

    for pattern, message in BANNED_PATTERNS:
        flags = 0 if pattern.startswith(r"\bNIE") or pattern.startswith(r"\bNIGDY") else re.IGNORECASE
        target = learner_text if flags == 0 else normalized
        probe = pattern if flags == 0 else normalize(pattern)
        if re.search(probe, target, flags):
            issues.append(("BŁĄD", message))

    explanation = item.get("explanation", "")
    full = learner_text + "\n" + explanation
    for pattern in SOURCE_VOICE:
        if re.search(normalize(pattern), normalize(full), re.IGNORECASE):
            issues.append(("BŁĄD", "odwołanie do materiału źródłowego w tekście dla zdającego"))
            break

    if explanation and LETTER_REF.search(explanation):
        found = LETTER_REF.search(explanation).group(0)
        issues.append(("BŁĄD", f"wyjaśnienie odwołuje się do litery („{found.strip()}”) — opcje są tasowane, litera staje się fałszem"))

    if re.search(r"klucz\s+to|dla\s+walidatora|uwaga\s+dla\s+", normalize(explanation), re.IGNORECASE):
        issues.append(("BŁĄD", "notatka warsztatowa w wyjaśnieniu"))

    return issues


def check_explanation(item: dict) -> list[tuple[str, str]]:
    issues = []
    text = item.get("explanation", "")
    if not text:
        return issues
    sentences = [s for s in re.split(r"(?<=[.!?])\s+", text.strip()) if len(s) > 12]
    if len(sentences) < 3:
        issues.append(("OSTRZEŻENIE", f"wyjaśnienie ma {len(sentences)} zd. — celuj w 3–5"))
    elif len(sentences) > 6:
        issues.append(("OSTRZEŻENIE", f"wyjaśnienie ma {len(sentences)} zd. — celuj w 3–5"))
    if "**" not in text:
        issues.append(("OSTRZEŻENIE", "brak pogrubień kluczowych terminów"))
    return issues


def check_absolutes(item: dict) -> list[tuple[str, str]]:
    """Unikalny kwantyfikator absolutny w jednej opcji to cue."""
    options = item.get("options", {})
    if len(options) != 5:
        return []
    pattern = r"\b(?:zawsze|nigdy|wyłącznie|jedynie|każd\w+|żadn\w+|wszystk\w+)\b"
    hits = {l: bool(re.search(pattern, normalize(t))) for l, t in options.items()}
    count = sum(hits.values())
    if count == 1:
        letter = [l for l, v in hits.items() if v][0]
        role = "klucz" if letter == item.get("key") else "dystraktor"
        return [("OSTRZEŻENIE", f"kwantyfikator absolutny tylko w jednej opcji ({letter.upper()}, {role}) — cue")]
    return []


def check_combinations(item: dict) -> list[tuple[str, str]]:
    """Reguły dla pytań zestawieniowych T-ZEST."""
    issues = []
    options = item.get("options", {})
    if len(options) != 5:
        return issues

    parsed: dict[str, set[int]] = {}
    for letter, text in options.items():
        nums = re.findall(r"\b([1-5])\b", text)
        stripped = re.sub(r"[1-5,\si]", "", text, flags=re.IGNORECASE)
        if nums and len(stripped) <= 2:
            parsed[letter] = {int(n) for n in nums}
    if len(parsed) != 5:
        return issues  # nie jest to pytanie kombinatoryczne

    if not item.get("statements"):
        issues.append(("BŁĄD", "opcje to kombinacje numerów, ale brak numerowanych stwierdzeń 1)–5)"))

    stem = normalize(item.get("stem", ""))
    if not stem.startswith("ocen poprawnosc"):
        issues.append(("BŁĄD", "trzon T-ZEST musi zaczynać się od „Oceń poprawność stwierdzeń”"))
    if not item.get("stem", "").rstrip().endswith(":"):
        issues.append(("BŁĄD", "trzon T-ZEST musi kończyć się dwukropkiem"))

    for letter, text in options.items():
        nums = [int(n) for n in re.findall(r"\b([1-5])\b", text)]
        if nums != sorted(nums):
            issues.append(("BŁĄD", f"opcja {letter.upper()}: numery nie rosnąco"))

    cards = {len(s) for s in parsed.values()}
    if len(cards) > 1:
        issues.append(("BŁĄD", f"nierówna kardynalność opcji {sorted(cards)} — sama liczba elementów zdradza klucz"))

    if len({frozenset(s) for s in parsed.values()}) < 5:
        issues.append(("BŁĄD", "powtórzona kombinacja w obrębie pytania"))

    freq = Counter(n for s in parsed.values() for n in s)
    for n in range(1, 6):
        if freq[n] == 0:
            issues.append(("BŁĄD", f"stwierdzenie {n} nie występuje w żadnej opcji — nie wpływa na decyzję"))
        elif freq[n] == 5:
            issues.append(("BŁĄD", f"stwierdzenie {n} występuje we wszystkich opcjach — nie wpływa na decyzję"))

    key = item.get("key")
    if key in parsed:
        if freq:
            top = max(freq.values())
            scored = {l: sum(1 for n in s if freq[n] == top) for l, s in parsed.items()}
            best = max(scored.values())
            if scored.get(key) == best and list(scored.values()).count(best) == 1:
                issues.append(("OSTRZEŻENIE", "heurystyka częstościowa jednoznacznie wskazuje klucz — przebuduj kombinacje"))
        neighbours = sum(1 for l, s in parsed.items() if l != key and len(s ^ parsed[key]) == 2)
        if neighbours < 2:
            issues.append(("BŁĄD", f"tylko {neighbours} kombinacje różnią się o jeden element od klucza — wymagane ≥2"))

    return issues


def check_design(item: dict) -> list[tuple[str, str]]:
    issues = []
    design, key = item.get("design", {}), item.get("key")
    if not design:
        return [("OSTRZEŻENIE", "brak bloku PROJEKT — etap 2 nie zweryfikuje jakości dystraktorów")]
    for letter in LETTERS:
        if letter == key:
            continue
        line = design.get(letter, "")
        if not line:
            issues.append(("OSTRZEŻENIE", f"PROJEKT: brak wpisu dla {letter.upper()}"))
            continue
        for token in ("mutacja=", "kotwica=", "granica="):
            if token not in line:
                issues.append(("OSTRZEŻENIE", f"PROJEKT {letter.upper()}: brak „{token}”"))
    return issues


# --- sprawdzenia batcha ---------------------------------------------------

def opening_family(stem: str) -> str:
    first = normalize(stem).lstrip()
    for pattern, name in OPENING_FAMILIES:
        if re.match(normalize(pattern), first):
            return name
    return " ".join(first.split()[:2]) or "inne"


def batch_checks(questions: list[dict]) -> list[tuple[str, str]]:
    issues = []
    n = len(questions)
    keys = [q["key"] for q in questions if q.get("key")]

    if keys:
        counts = Counter(keys)
        if n >= 20:
            for letter in LETTERS:
                share = counts[letter] / len(keys)
                if share < 0.15 or share > 0.25:
                    issues.append(("BŁĄD", f"klucz „{letter}”: {counts[letter]}/{len(keys)} ({share:.0%}) — poza 15–25%"))
            if n == 30 and any(counts[l] != 6 for l in LETTERS):
                issues.append(("OSTRZEŻENIE", f"przy 30 pytaniach celem jest 6/6/6/6/6, jest {'/'.join(str(counts[l]) for l in LETTERS)}"))
        else:
            for letter in LETTERS:
                if counts[letter] == 0:
                    issues.append(("OSTRZEŻENIE", f"klucz „{letter}” nie występuje w batchu"))
                elif counts[letter] / len(keys) > 0.40:
                    issues.append(("OSTRZEŻENIE", f"klucz „{letter}”: {counts[letter]}/{len(keys)} ({counts[letter]/len(keys):.0%}) — powyżej 40%"))

        run, longest, prev = 0, 0, None
        for k in keys:
            run = run + 1 if k == prev else 1
            prev = k
            longest = max(longest, run)
        if longest > 2:
            issues.append(("BŁĄD", f"{longest} identycznych kluczy pod rząd — maksimum to 2"))

    ids = [q.get("id") for q in questions if q.get("id")]
    dupes = [i for i, c in Counter(ids).items() if c > 1]
    if dupes:
        issues.append(("BŁĄD", f"zduplikowane ID: {', '.join(dupes)}"))
    if len(ids) < n:
        issues.append(("BŁĄD", f"{n - len(ids)} pytań bez pola ID"))

    if n >= 10:
        families = Counter(opening_family(q.get("stem", "")) for q in questions)
        if len(families) < 4:
            issues.append(("BŁĄD", f"tylko {len(families)} rodzin otwarć trzonu ({', '.join(families)}) — wymagane ≥4"))
        top, top_n = families.most_common(1)[0]
        if top_n / n > 0.45:
            issues.append(("BŁĄD", f"rodzina otwarć „{top}” to {top_n}/{n} ({top_n/n:.0%}) — limit 45%"))

    # powtórzone maski prawdy w T-ZEST
    masks = [
        frozenset(int(x) for x in re.findall(r"\b([1-5])\b", q["options"][q["key"]]))
        for q in questions
        if q.get("key") and q.get("statements") and q["key"] in q.get("options", {})
    ]
    repeated = [m for m, c in Counter(masks).items() if c > 1 and m]
    if repeated:
        issues.append(("OSTRZEŻENIE", f"{len(repeated)} maska(-i) prawdy powtórzona między pytaniami T-ZEST"))

    # niemal-duplikaty trzonów
    seen: list[tuple[str, set]] = []
    for q in questions:
        tokens = set(normalize(q.get("stem", "")).split())
        if len(tokens) < 5:
            continue
        for other_id, other in seen:
            overlap = len(tokens & other) / max(len(tokens | other), 1)
            if overlap > 0.72:
                issues.append(("OSTRZEŻENIE", f"{q.get('id', '?')} bardzo podobny trzon do {other_id} (pokrycie {overlap:.0%})"))
        seen.append((q.get("id", "?"), tokens))

    return issues


# --- raport ---------------------------------------------------------------

def run(path: Path) -> dict:
    raw = path.read_text(encoding="utf-8")
    questions, parse_errors = parse_batch(raw)

    per_item: dict[str, list[tuple[str, str]]] = {}
    for item in questions:
        found: list[tuple[str, str]] = []
        found += check_length(item)
        found += check_banned(item)
        found += check_explanation(item)
        found += check_absolutes(item)
        found += check_combinations(item)
        found += check_design(item)
        if found:
            per_item[item.get("id") or f"blok {item['_index']}"] = found

    batch = batch_checks(questions)
    for message in parse_errors:
        batch.insert(0, ("BŁĄD", message))

    errors = sum(1 for lvl, _ in batch if lvl == "BŁĄD")
    warnings = sum(1 for lvl, _ in batch if lvl == "OSTRZEŻENIE")
    for found in per_item.values():
        errors += sum(1 for lvl, _ in found if lvl == "BŁĄD")
        warnings += sum(1 for lvl, _ in found if lvl == "OSTRZEŻENIE")

    return {
        "plik": str(path),
        "liczba_pytan": len(questions),
        "rozklad_kluczy": dict(Counter(q["key"] for q in questions if q.get("key"))),
        "bledy": errors,
        "ostrzezenia": warnings,
        "batch": batch,
        "pytania": per_item,
    }


def report(result: dict) -> str:
    lines = [
        f"AUDYT: {result['plik']}",
        f"Pytań: {result['liczba_pytan']}   "
        f"Klucze: {' '.join(f'{k}={v}' for k, v in sorted(result['rozklad_kluczy'].items()))}",
        f"Błędy: {result['bledy']}   Ostrzeżenia: {result['ostrzezenia']}",
        "",
    ]
    if result["batch"]:
        lines.append("── BATCH " + "─" * 60)
        for level, message in result["batch"]:
            lines.append(f"  [{level}] {message}")
        lines.append("")
    if result["pytania"]:
        lines.append("── PYTANIA " + "─" * 58)
        for qid, found in result["pytania"].items():
            lines.append(f"  {qid}")
            for level, message in found:
                lines.append(f"    [{level}] {message}")
        lines.append("")
    if result["bledy"] == 0 and result["ostrzezenia"] == 0:
        lines.append("Brak zastrzeżeń strukturalnych. Merytorykę sprawdza człowiek.")
    elif result["bledy"] == 0:
        lines.append("Brak błędów twardych. Przejrzyj ostrzeżenia — część jest kontekstowa.")
    else:
        lines.append(f"{result['bledy']} błąd(ów) do naprawy przed oddaniem batcha.")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Audyt batcha pytań LDEK (format TXT).")
    parser.add_argument("plik", type=Path)
    parser.add_argument("--json", action="store_true", help="wynik maszynowy")
    args = parser.parse_args()

    if not args.plik.is_file():
        print(f"Nie znaleziono pliku: {args.plik}", file=sys.stderr)
        return 2

    result = run(args.plik)
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(report(result))
    return 1 if result["bledy"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
