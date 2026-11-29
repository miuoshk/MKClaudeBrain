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
POSITION_NUMBERS = (1, 2, 3, 4, 5)

# --- frazy zakazane -------------------------------------------------------

BANNED_PATTERNS = [
    # Tylko tryb rozkazujący — „zaznaczony”, „zaznaczona” to zwykłe przymiotniki.
    (r"\bzaznacz(?:my|cie)?\b(?!\w)", "„Zaznacz” — zero wystąpień w korpusie CEM; użyj „Wskaż” lub urwanego trzonu"),
    (r"\bNIE\b", "negacja kapitalizowana — CEM nigdy nie kapitalizuje; użyj „nie”"),
    (r"\bNIGDY\b", "negacja kapitalizowana"),
    (r"wszystkie\s+(?:z\s+)?(?:powyższ|poniższ)\w*", "odniesienie pozycyjne — opcje są tasowane; użyj „wszystkie wymienione”"),
    (r"żadn\w*\s+(?:z\s+)?(?:powyższ|poniższ)\w*", "odniesienie pozycyjne — opcje są tasowane"),
    (r"(?:powyższ|poniższ)\w*\s+(?:odpowiedz|opcj|wariant)\w*", "odniesienie pozycyjne w opcjach"),
]

SOURCE_VOICE = [
    # "wg materiału", "według podręcznika"
    r"(?:wg|według)\s+(?:skryptu|materiału|prezentacji|podręcznika|tekstu|źródła|wykładu|rozdziału|opracowania|autorów)",
    # "zgodnie z materiałem", "zgodnie z treścią rozdziału"
    r"zgodn\w+\s+z\s+(?:materiał\w*|tekst\w*|źródł\w*|skryptem|podręcznik\w*|prezentacj\w*|rozdział\w*|wykład\w*|opracowani\w*|tabel\w*|rycin\w*|rysunk\w*|wykres\w*|schemat\w*|treści\w*\s+(?:materiału|rozdziału|tekstu))",
    # „materiał wymaga/zaleca, by…" — konstrukcja normatywna odsyłająca do tekstu
    r"\b(?:materiał|tekst|źródł\w*|rozdział|podręcznik|autor\w*)\s+(?:wprost\s+|nie\s+)*(?:wymaga|zaleca|nakazuje|dopuszcza|przewiduje)\s*,?\s*(?:by|żeby|aby|iż|że)",
    # "według tabeli", "na podstawie tabeli 4.1"
    r"(?:wg|według|na\s+podstawie)\s+(?:tabel\w*|rycin\w*|rysunk\w*|wykres\w*|schemat\w*)",
    # "w materiale/tekście/źródle ..." — dowolny czasownik po lokalizacji
    r"\bw\s+(?:skrypcie|materiale|prezentacji|podręczniku|tekście|źródle|wykładzie|rozdziale|opracowaniu)\b",
    # "materiał wymienia/podaje/przypisuje/opisuje/zalicza/wyróżnia/określa/potwierdza/nie opisuje..."
    r"\bmateriał\w*\s+(?:wprost\s+|jednoznacznie\s+|wyraźnie\s+|nie\s+|również\s+|też\s+|natomiast\s+|wszak\s+|to\s+|je\s+|go\s+|ich\s+|w\s+ogóle\s+)*"
    r"(?:wymienia|podaje|przypisuje|opisuje|zalicza|wyróżnia|określa|potwierdza|wskazuje|twierdzi|stwierdza|mówi|zawiera|obejmuje|precyzuje|rozróżnia|dzieli|klasyfikuje|omawia|nazywa|traktuje|uznaje|odnosi|zastrzega|zaznacza|podkreśla|odnotowuje|sugeruje|zakłada|wiąże|wylicza|przedstawia|informuje|akcentuje|rozstrzyga)",
    # to samo dla: tekst / źródło / rozdział / podręcznik / skrypt / autorzy / tabela
    r"\b(?:tekst|źródł\w*|rozdział|podręcznik|skrypt|autor\w*|tabela|tabeli)\s+(?:wprost\s+|jednoznacznie\s+|wyraźnie\s+|nie\s+)*"
    r"(?:wymienia|wymieniają|podaje|podają|przypisuje|przypisują|opisuje|opisują|zalicza|zaliczają|wyróżnia|wyróżniają|określa|określają|potwierdza|potwierdzają|wskazuje|wskazują|twierdzi|twierdzą|stwierdza|stwierdzają)",
    # "wymieniony/opisany/podany w materiale", "potwierdzone w materiale"
    r"(?:wymienion|opisan|podan|potwierdzon|przytoczon|wskazan|zawart|przedstawion|ujęt|zamieszczon|omówion|określon)\w*\s+"
    r"(?:wprost\s+|jednoznacznie\s+|wyraźnie\s+)*w\s+(?:materiale|tekście|źródle|skrypcie|podręczniku|prezentacji|rozdziale|tabeli|opracowaniu)",
    # "jak wynika z materiału"
    r"(?:jak\s+)?(?:wynika|podano|napisano|czytamy)\s+z?\s*(?:materiału|tekstu|prezentacji|skryptu|źródła|rozdziału|podręcznika)",
    r"na\s+podstawie\s+(?:udostępnion|załączon|przytoczon|omawian|analizowan|niniejsz)\w*",
    r"(?:przytoczon|omawian|analizowan|niniejsz|powyższ|załączon|udostępnion)\w*\s+(?:fragment\w*|materia\w*|tekst\w*|źród\w*|rozdzia\w*)",
    # "w tym samym akapicie/zdaniu/fragmencie/podrozdziale" — zdradza pochodzenie z tekstu
    r"w\s+t(?:ym|ej)\s+sam\w+\s+(?:akapicie|zdaniu|fragmencie|podrozdziale|rozdziale|części\s+materiału|tabeli)",
    r"w\s+(?:poprzedni|kolejn|następn|wcześniejsz|dalsz)\w+\s+(?:akapicie|podrozdziale|rozdziale|fragmencie|części)",
    # "materiał źródłowy", "tekst źródłowy"
    r"(?:materia|tekst|dokument)\w*\s+źródłow\w+",
    # osierocone „wprost wymienione/potwierdzone/opisane" — pozostałość po usuniętym
    # podmiocie („materiał wprost wymienia…"); wciąż czyta się jak odesłanie do tekstu
    r"\bwprost\s+(?:wymienion|potwierdzon|opisan|podan|wskazan|zastrzeżon|przypisan|wyliczon|zalicz)\w*",
    r"\b(?:jest|są|było|były)\s+wprost\s+(?:wymienion|potwierdzon|opisan|podan|wskazan|zapisan|zawart)\w*",
]

# odwołania do liter w wyjaśnieniu — opcje są tasowane, więc to zawsze błąd
LETTER_REF = re.compile(
    r"(?i:odpowied\w+|opcj\w+|wariant\w*|podpunk\w*|dystraktor\w*|stwierdzeni\w+|twierdzeni\w+|zdani\w+)\s+[A-E]\b"
    r"|\b[A-E]\)\s"
    r"|(?i:punkt)\s+[A-E]\b",
    re.UNICODE,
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
        item: dict = {"_index": index, "options": {}, "design": {}, "_block": block}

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

        truth = re.search(r"^prawda:\s*(.*)$", block, re.MULTILINE | re.IGNORECASE)
        if truth:
            payload = truth.group(1).strip()
            item["truth"] = (set() if normalize(payload) in ("", "zadne", "brak")
                             else {int(n) for n in re.findall(r"\b([1-5])\b", payload)})

        false_line = re.search(r"^fałsz:\s*(.+)$", block, re.MULTILINE | re.IGNORECASE)
        if false_line:
            claims = {}
            for chunk in re.split(r"\s*;\s*", false_line.group(1)):
                hit = re.match(r"\s*([1-5])\s*[—–-]\s*(.+)$", chunk.strip())
                if hit:
                    claims[int(hit.group(1))] = hit.group(2).strip()
            item["false_claims"] = claims

        statements = re.findall(r"^\s*(\d)\)\s*(.+)$", block, re.MULTILINE)
        if statements:
            item["statements"] = {int(n): t.strip() for n, t in statements}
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

    # W pytaniach kombinatorycznych długość napisu nie niesie informacji
    # o treści — „wszystkie wymienione” jest z definicji najdłuższe, a
    # „tylko 3” najkrótsze. Cue długościowy tu nie działa.
    if item.get("statements"):
        joined = " ".join(options.values())
        if re.fullmatch(r"[\s\d,i]*|.*(?:wszystkie wymienione|żadne z wymienionych|tylko).*",
                        normalize(joined), re.DOTALL):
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
    zones = (("trzon", stem),
             ("opcje", "\n".join(item.get("options", {}).values())),
             ("wyjaśnienie", explanation))
    for zone_name, zone_text in zones:
        if not zone_text:
            continue
        norm_zone = normalize(zone_text)
        for pattern in SOURCE_VOICE:
            hit = re.search(normalize(pattern), norm_zone, re.IGNORECASE)
            if hit:
                issues.append((
                    "BŁĄD",
                    f"{zone_name}: odwołanie do materiału źródłowego („{hit.group(0).strip()}”) — "
                    f"zdający nie zna źródła, pytanie ma sprawdzać wiedzę, nie znajomość tekstu",
                ))
                break

    if explanation and LETTER_REF.search(explanation):
        found = LETTER_REF.search(explanation).group(0)
        issues.append(("BŁĄD", f"wyjaśnienie odwołuje się do litery („{found.strip()}”) — opcje są tasowane, litera staje się fałszem"))

    if re.search(r"klucz\s+to|dla\s+walidatora|uwaga\s+dla\s+", normalize(explanation), re.IGNORECASE):
        issues.append(("BŁĄD", "notatka warsztatowa w wyjaśnieniu"))

    return issues


def count_sentences(text: str) -> int:
    """Liczy zdania, nie myląc kropki po liczebniku porządkowym z końcem zdania.

    W polskim „między 4. a 5. rokiem życia" ma trzy kropki i zero końców zdań,
    więc naiwny podział po kropce zawyża wynik nawet dwukrotnie.
    """
    masked = re.sub(r"(?<=\d)\.(?=\s)", "\x00", text)          # 4. rokiem
    masked = re.sub(r"\b([a-zA-Ząćęłńóśźż])\.(?=\s)", lambda m: m.group(1) + "\x00", masked)
    parts = re.split(r"(?<=[.!?])\s+", masked)
    return len([p for p in parts if len(p.replace("\x00", ".").strip()) > 12])


def check_explanation(item: dict) -> list[tuple[str, str]]:
    issues = []
    text = item.get("explanation", "")
    if not text:
        return issues
    count = count_sentences(text.strip())
    if count < 3 or count > 6:
        issues.append(("OSTRZEŻENIE", f"wyjaśnienie ma {count} zd. — celuj w 3–5"))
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
        normalized_text = normalize(text)
        if "zadne z wymienionych" in normalized_text:
            parsed[letter] = set()
            continue
        if "wszystkie wymienione" in normalized_text:
            parsed[letter] = {1, 2, 3, 4, 5}
            continue
        if "/" in text:      # ułamki, np. „2/3 szerokości” — nie kombinacje
            continue
        nums = re.findall(r"\b([1-5])\b", text)
        stripped = re.sub(r"[1-5,\si]|tylko", "", text, flags=re.IGNORECASE)
        if nums and len(stripped) <= 2:
            parsed[letter] = {int(n) for n in nums}
    if len(parsed) != 5:
        return issues  # nie jest to pytanie kombinatoryczne

    if not item.get("statements"):
        issues.append(("BŁĄD", "opcje to kombinacje numerów, ale brak numerowanych stwierdzeń 1)–5)"))

    # trzon bez numerowanych stwierdzeń — te są osobną częścią pytania
    lead = re.split(r"\n\s*\d\)\s", item.get("stem", ""))[0].strip()
    if not normalize(lead).startswith("ocen poprawnosc"):
        issues.append(("BŁĄD", "trzon T-ZEST musi zaczynać się od „Oceń poprawność stwierdzeń”"))
    if not lead.endswith(":"):
        issues.append(("BŁĄD", "trzon T-ZEST musi kończyć się dwukropkiem"))
    for wrapper in ("zgodne z prawda", "trafny zestaw", "prawidlowa kombinacj",
                    "za prawdziwe nalezy", "poprawny zestaw", "prawidlowy uklad"):
        if wrapper in normalize(" ".join(options.values())):
            issues.append(("BŁĄD", f"zakazana obudowa w opcjach („{wrapper}…”) — dozwolone tylko numery"))
            break

    for letter, text in options.items():
        nums = [int(n) for n in re.findall(r"\b([1-5])\b", text)]
        if nums != sorted(nums):
            issues.append(("BŁĄD", f"opcja {letter.upper()}: numery nie rosnąco"))

    sizes = [len(s) for s in parsed.values()]
    key_size = len(parsed[item["key"]]) if item.get("key") in parsed else None
    # „Wszystkie wymienione” i „żadne z wymienionych” są jedynymi zbiorami swojej
    # wielkości, więc wymóg dwóch opcji o tej samej kardynalności jest dla nich
    # niespełnialny. Zastępuje go sąsiedztwo — tak samo jak w zest_builder.py.
    if key_size is not None:
        if key_size in (0, 5):
            neighbours_by_size = sum(1 for x in sizes if abs(x - key_size) == 1)
            if neighbours_by_size < 2:
                issues.append((
                    "BŁĄD",
                    f"klucz obejmuje {key_size} pozycji i tylko {neighbours_by_size} opcje "
                    f"leżą obok pod względem długości — klucz odstaje skokowo od zestawu"
                ))
        elif sizes.count(key_size) < 3:
            issues.append((
                "BŁĄD",
                f"kardynalność klucza ({key_size} poz.) dzielona z {sizes.count(key_size) - 1} "
                f"opcjami — samo policzenie pozycji zawęża wybór; wymagane ≥2"
            ))
    if len(set(sizes)) < 3:
        issues.append((
            "OSTRZEŻENIE",
            f"tylko {len(set(sizes))} różne długości opcji {sorted(set(sizes))} — "
            f"prawdziwe arkusze mieszają „1 i 3”, „2, 4 i 5”, „wszystkie wymienione”"
        ))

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
        # Przy zmiennych długościach opcji sąsiad różni się o jeden element
        # (dodanie lub usunięcie) albo o podmianę — czyli różnicą symetryczną ≤2.
        neighbours = sum(1 for l, s in parsed.items()
                         if l != key and 0 < len(s ^ parsed[key]) <= 2)
        if neighbours < 3:
            issues.append(("BŁĄD", f"tylko {neighbours} kombinacje leżą blisko klucza "
                                   f"(różnica ≤2 pozycji) — wymagane ≥3"))

    return issues


def check_mutation_reality(item: dict) -> list[tuple[str, str]]:
    """Porównuje deklarowaną mutację z faktyczną różnicą zbiorów.

    Bez tej bramki blok PROJEKT staje się osobną warstwą tekstu, która brzmi
    wiarygodnie i nie ma związku z pytaniem. W pomiarze na batchu ortodontycznym
    15 z 20 deklaracji „podmiana pozycji X na Y” było fałszywych — wszystkie
    powstały przez ręczne przepisywanie po zmianie kombinacji.
    """
    issues = []
    options, key, design = item.get("options", {}), item.get("key"), item.get("design", {})
    if len(options) != 5 or key not in options or not design:
        return issues

    parsed: dict[str, frozenset[int]] = {}
    for letter, text in options.items():
        normalized_text = normalize(text)
        if "zadne z wymienionych" in normalized_text:
            parsed[letter] = frozenset()
            continue
        if "wszystkie wymienione" in normalized_text:
            parsed[letter] = frozenset({1, 2, 3, 4, 5})
            continue
        if "/" in text:
            continue
        stripped = re.sub(r"[1-5,\si]|tylko", "", text, flags=re.IGNORECASE)
        numbers = re.findall(r"\b([1-5])\b", text)
        if numbers and len(stripped) <= 2:
            parsed[letter] = frozenset(int(n) for n in numbers)
    if len(parsed) != 5:
        return issues  # nie jest to pytanie kombinatoryczne

    key_mask = parsed[key]
    for letter in LETTERS:
        if letter == key:
            continue
        text = design.get(letter, "")
        swap = re.search(r"podmiana pozycji ([\d,\s]+?) na ([\d,\s]+?)(?:\s*\||$)", text)
        drop = re.search(r"usunięcie pozycji ([\d,\s]+?)(?:\s*\||$)", text)
        add = re.search(r"dodanie pozycji ([\d,\s]+?)(?:\s*\||$)", text)
        if swap:
            stated_out = [int(x) for x in re.findall(r"\d", swap.group(1))]
            stated_in = [int(x) for x in re.findall(r"\d", swap.group(2))]
        elif drop:
            stated_out = [int(x) for x in re.findall(r"\d", drop.group(1))]
            stated_in = []
        elif add:
            stated_out = []
            stated_in = [int(x) for x in re.findall(r"\d", add.group(1))]
        else:
            continue
        real_out = sorted(key_mask - parsed[letter])
        real_in = sorted(parsed[letter] - key_mask)
        if sorted(stated_out) != real_out or sorted(stated_in) != real_in:
            issues.append((
                "BŁĄD",
                f"PROJEKT {letter.upper()}: deklaruje podmianę "
                f"{'/'.join(map(str, stated_out)) or '—'}→{'/'.join(map(str, stated_in)) or '—'}, "
                f"faktycznie {'/'.join(map(str, real_out)) or '—'}→"
                f"{'/'.join(map(str, real_in)) or '—'} — opis niezgodny z treścią"
            ))
    return issues


def check_truth_declaration(item: dict) -> list[tuple[str, str]]:
    """Wymusza jawną deklarację, które stwierdzenia T-ZEST są prawdziwe.

    Dwa kolejne batche wyłożyły się w ten sam sposób: klucz wskazywał zestaw
    niezgodny z wartościami logicznymi stwierdzeń, mimo że autor w wyjaśnieniu
    poprawnie opisywał, które są prawdziwe. Wiedza była — nie trafiała tylko do
    maski. Deklaracja `prawda: 1,3,4` w bloku PROJEKT zmusza do zapisania jej
    osobno, a wtedy rozjazd z kluczem daje się wykryć maszynowo.
    """
    issues = []
    options, key, design = item.get("options", {}), item.get("key"), item.get("design", {})
    if not item.get("statements") or len(options) != 5 or key not in options:
        return issues

    key_text = normalize(options[key])
    if "zadne z wymienionych" in key_text:
        key_mask = set()
    elif "wszystkie wymienione" in key_text:
        key_mask = {1, 2, 3, 4, 5}
    else:
        stripped = re.sub(r"[1-5,\si]|tylko", "", options[key], flags=re.IGNORECASE)
        if len(stripped) > 2:
            return issues
        key_mask = {int(n) for n in re.findall(r"\b([1-5])\b", options[key])}

    false_claims = item.get("false_claims")
    declared = item.get("truth")
    if declared is None:
        issues.append((
            "BŁĄD",
            "brak wiersza „prawda:” w bloku PROJEKT — dla pytań zestawieniowych "
            "trzeba wypisać, które stwierdzenia są prawdziwe wobec źródła"
        ))
        return issues

    if declared != key_mask:
        issues.append((
            "BŁĄD",
            f"klucz wskazuje {sorted(key_mask) or 'zbiór pusty'}, a jako prawdziwe "
            f"zadeklarowano {sorted(declared) or 'zbiór pusty'} — maska nie odpowiada "
            f"wartościom logicznym stwierdzeń"
        ))
        return issues

    # Sama deklaracja prawdy nie wystarcza: autor konsekwentnie pomylony wpisze
    # ją zgodnie z błędnym kluczem i bramka przepuści. Wymóg uzasadnienia KAŻDEJ
    # fałszywej pozycji zmusza do sprawdzenia jej osobno wobec źródła — a zdania
    # przepisanego z materiału nie da się uzasadnić jako fałszywego.
    expected_false = set(POSITION_NUMBERS) - declared
    if false_claims is None:
        if expected_false:
            issues.append((
                "BŁĄD",
                f"brak wiersza „fałsz:” — pozycje {sorted(expected_false)} uznano za "
                f"fałszywe, ale nie podano dla nich uzasadnienia"
            ))
        return issues

    missing = expected_false - set(false_claims)
    if missing:
        issues.append((
            "BŁĄD",
            f"pozycje {sorted(missing)} są fałszywe wg deklaracji, ale nie mają "
            f"uzasadnienia w wierszu „fałsz:”"
        ))
    extra = set(false_claims) - expected_false
    if extra:
        issues.append((
            "BŁĄD",
            f"pozycje {sorted(extra)} uzasadniono jako fałszywe, choć według "
            f"wiersza „prawda:” są prawdziwe"
        ))
    # Autor przyłapany na złej masce chętnie pisze wykręt zamiast ją poprawić:
    # „ta pozycja jest prawdziwa, ale nie należy do zestawu”. To nie jest
    # uzasadnienie fałszywości — to przyznanie, że maska jest zła.
    # Reguła jest strukturalna, nie słownikowa: uzasadnienie fałszywości musi
    # mówić o RZECZYWISTOŚCI („kąt ulega zwiększeniu"), a nie o konstrukcji
    # pytania („nie należy do zestawu"). Każde odwołanie do zestawu, maski czy
    # samego pytania oznacza, że autor przyznaje prawdziwość stwierdzenia
    # i próbuje ją obejść — a wtedy zła jest maska, nie stwierdzenie.
    EVASIONS = ("zestaw", "maska", "maski", "w tym pytaniu", "w tym zestawieniu",
                "wymieniona osobno", "wymienioną osobno", "wymienione osobno",
                "jest prawdziwa", "jest prawdziwe", "jest prawdziwy",
                "prawdziwa w tresci", "prawdziwe w tresci",
                "zgodne ze zrodlem", "zgodny ze zrodlem", "wynika ze zrodla",
                "przypisano go blednie", "opis dotyczy",
                # Przekierowanie do innej kategorii zamiast zaprzeczenia faktu:
                # „dotyczy budowy, nie mechanizmu” nie mówi, że stwierdzenie jest
                # nieprawdziwe — mówi, że pytanie jest o czymś innym. To wykręt.
                "dotyczy budowy", "dotyczy konstrukcji", "dotyczy opisu",
                "dotyczy oddzialywania", "dotyczy zmian szkieletowych",
                "dotyczy odcinka przedniego", "dotyczy grupy", "dotyczy kategorii",
                "opisano zgodnie", "opisany zgodnie", "opisana zgodnie",
                "opisano poprawnie", "opisany poprawnie", "jest trafne",
                "nie warunkow", "nie mechanizmu", "nie budowy", "nie konstrukcji")
    for number, reason in sorted(false_claims.items()):
        normalized_reason = normalize(reason)
        hit = next((e for e in EVASIONS if e in normalized_reason), None)
        if hit:
            issues.append((
                "BŁĄD",
                f"uzasadnienie fałszywości pozycji {number} zawiera wykręt („{hit}”) — "
                f"jeśli stwierdzenie jest prawdziwe wobec źródła, to maska jest zła, "
                f"a nie stwierdzenie do wyłączenia z zestawu"
            ))
            continue
        # Cytat, który POWTARZA treść stwierdzenia, nie obala go — potwierdza.
        # To wykrywalne: liczymy pokrycie n-gramów stwierdzenia w cytacie.
        statement = item.get("statements", {}).get(number)
        quoted = re.search(r"\[(?:s\.\s*)?[\d.]+\]\s*(.+)$", reason)
        if statement and quoted:
            words = normalize(statement).split()
            grams = {tuple(words[i:i + 3]) for i in range(len(words) - 2)} or {tuple(words)}
            qw = normalize(quoted.group(1)).split()
            qgrams = {tuple(qw[i:i + 3]) for i in range(len(qw) - 2)}
            overlap = len(grams & qgrams) / max(len(grams), 1)
            # Wysokie pokrycie n-gramów bywa też cechą DOBREGO, precyzyjnego
            # obalenia: „jednoczynnikowa” → „wieloczynnikowa” różni się jednym
            # słowem, ale to słowo odwraca sens całego zdania. Odróżniamy to od
            # prawdziwego powtórzenia, sprawdzając zbiór słów: jeśli cytat i
            # stwierdzenie różnią się choćby jednym słowem spoza standardowych
            # spójników, prawdopodobnie to obalenie, nie powtórzenie.
            stopwords = {"w", "z", "do", "na", "i", "a", "o", "u", "się",
                         "jako", "jest", "są", "to", "nie", "że", "który",
                         "która", "które", "dla", "po", "od", "przy", "lub"}
            word_diff = (set(words) ^ set(qw)) - stopwords
            if overlap >= 0.6 and not word_diff:
                issues.append((
                    "BŁĄD",
                    f"cytat uzasadniający fałszywość pozycji {number} powtarza jej treść "
                    f"({overlap:.0%} zbieżności) — potwierdza stwierdzenie zamiast mu "
                    f"przeczyć, więc pozycja jest prawdziwa i maska jest zła"
                ))
                continue
        if "[" not in reason:
            issues.append((
                "OSTRZEŻENIE",
                f"uzasadnienie fałszywości pozycji {number} nie zawiera cytatu ze "
                f"źródła — dopisz [lokalizator] i dosłowny fragment, wtedy "
                f"verify_source sprawdzi, czy zdanie faktycznie przeczy stwierdzeniu"
            ))
        if len(reason.split()) < 3:
            issues.append((
                "OSTRZEŻENIE",
                f"uzasadnienie fałszywości pozycji {number} („{reason}”) jest zbyt "
                f"ogólne, by potwierdzić je wobec źródła"
            ))
    return issues


def check_design(item: dict) -> list[tuple[str, str]]:
    issues = []
    design, key = item.get("design", {}), item.get("key")
    if not design:
        return [("OSTRZEŻENIE", "brak bloku PROJEKT — etap 2 nie zweryfikuje jakości dystraktorów")]
    # Reguła 12 ze SKILL.md: KAŻDE pytanie ma wiersz dowód: z dosłownym cytatem.
    # Dotąd egzekwowana tylko dla T-ZEST (przez prawda:/fałsz:) — T-UZUP i T-OCEN
    # przechodziły bez cytatu, więc verify_source nie miał czego sprawdzić
    # i bramka antyhalucynacyjna obejmowała ~1/3 batcha.
    raw_block = item.get("_block", "")
    if not re.search(r"^dowód:\s*\[", raw_block, re.MULTILINE | re.IGNORECASE):
        issues.append((
            "BŁĄD",
            "brak wiersza „dowód:” z lokalizatorem — bez cytatu verify_source "
            "nie weryfikuje tego pytania i klucz może być zmyślony"
        ))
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
                continue
            value = line.split(token, 1)[1].split("|")[0].strip()
            # Placeholder przechodził dotąd bez śladu — a pusty opis dystraktora
            # znaczy, że nikt go nie zaprojektował, tylko dopisał do kompletu.
            if not value or value in {"…", "...", "-", "—", "?", "TODO", "do uzupełnienia"}:
                issues.append((
                    "BŁĄD",
                    f"PROJEKT {letter.upper()}: „{token}” niewypełnione — dystraktor "
                    f"bez nazwanej kotwicy i granicy to wypełniacz, nie zaprojektowana opcja"
                ))
            elif token != "mutacja=" and len(value.split()) < 2:
                issues.append((
                    "OSTRZEŻENIE",
                    f"PROJEKT {letter.upper()}: „{token}{value}” to jedno słowo — kotwica "
                    f"i granica wymagają zdania, nie etykiety"
                ))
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
        elif n >= 5:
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

    # kardynalność i saturacja pozycji w T-ZEST
    zest = []
    for q in questions:
        if not q.get("statements") or q.get("key") not in q.get("options", {}):
            continue
        text = q["options"][q["key"]]
        stripped = re.sub(r"[1-5,\si]", "", text, flags=re.IGNORECASE)
        if len(stripped) <= 2:
            zest.append(frozenset(int(x) for x in re.findall(r"\b([1-5])\b", text)))
    if len(zest) >= 4:
        cards = Counter(len(m) for m in zest)
        if len(cards) == 1:
            only = next(iter(cards))
            issues.append(("BŁĄD", f"we wszystkich {len(zest)} pytaniach T-ZEST prawdziwych jest po {only} stwierdzeń — student liczy pozycje zamiast czytać treść; użyj zest_builder.py"))
        saturation = Counter(n for m in zest for n in m)
        mean = sum(len(m) for m in zest) / 5
        for n in range(1, 6):
            if abs(saturation[n] - mean) > max(1.5, 0.35 * mean):
                issues.append(("BŁĄD", f"pozycja {n} jest prawdziwa w {saturation[n]}/{len(zest)} pytań T-ZEST (średnia {mean:.1f}) — wzorzec wykrywalny bez wiedzy"))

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
        found += check_mutation_reality(item)
        found += check_truth_declaration(item)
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
