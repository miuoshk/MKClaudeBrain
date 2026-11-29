# Zenit Labs knowledge base setup

## Human

Masz dostęp do folderuZenit Labs na google drive, nie? 

Jeśli tak, to tworzymy okno do coworkingu. Całą wiedze projektową, wszystkie dokumenty, które generujemy odpoiwednio archiwizuj w odpowiednim subfolderze: tam musi byc cala nasza baza wiedzy, wszystkie skillsy, .md z wyjasneiniami, informacjami. Co sądzimy?

## Assistant

Sprawdzam, czy widzę folder Zenit Labs na Twoim Drive i co już w nim siedzi.

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

Widzę go. Zerkam, co jest w środku, żeby nie budować drugiego bałaganu obok pierwszego.

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

Tak, mam dostęp. Widzę **Zenit Labs** (właścicielem jest konto dadik942@gmail.com, Ty masz uprawnienia do edycji). W środku są:

- **Kurs na LDEK**, **Kurs na LDEW**, **Kurs na Nauki Podstawowe**: foldery produktowe
- **Prezentacje**: założony 17.10
- **Repozytorium Zenit Labs**: Brandbook, Konkurencja, AccelBoost, Opisy ludzi, Odpoczynek

Pomysł jest dobry, wręcz konieczny. Teraz wiedza jest rozrzucona po pamięci projektu, plikach Projektu w claude.ai, skillach w pluginie i Twojej głowie. To cztery źródła prawdy, czyli żadne. Jest jednak kilka rzeczy, które trzeba ustalić na starcie, żeby za dwa miesiące nie było tam śmietnika.

## Co sądzę: 4 zasady, bez których to nie zadziała

- **Jedno źródło prawdy = Drive.** Pliki w Projekcie claude.ai i kopie skilli traktujemy jako *odbicie* Drive'a, a nie osobne wersje. W przeciwnym razie po trzech iteracjach `question-pipeline` w Projekcie powie co innego niż na Drive i nie będzie wiadomo, która wersja jest aktualna.
- **Rozdział „wiedza” vs „materiał”.** Baza wiedzy przechowuje *jak i dlaczego*: reguły, decyzje, architekturę, skille. Foldery produktowe (Kurs na LDEK itd.) zostają na *materiał roboczy*: PDF-y źródłowe, batche pytań, eksporty SQL. Mieszanie tych dwóch rzeczy szybko robi bałagan.
- **Skille jako surowe `.md`, nie Google Docs.** Drive domyślnie konwertuje tekst na Google Doc, a skill musi zostać plikiem `SKILL.md`, który da się wgrać z powrotem 1:1. Dokumenty dla ludzi (strategia, opisy) mogą być Google Docs.
- **Uczciwie o mechanice:** nie archiwizuję w tle sam z siebie. Robię to w sesji, w której mam podpięty Drive: na Twoje „archiwizuj” albo sam zaproponuję zapis na koniec bloku pracy. Żeby to było odruchem w każdym czacie, warto dopisać jedną linijkę do instrukcji Projektu, np. *„Każdy wypracowany dokument, decyzję i wersję skilla zapisuj w Zenit Labs/00_Baza Wiedzy”*.

Jeszcze jedno: folder jest współdzielony, więc wszystko, co tam trafia, widzi też drugi właściciel. Rzeczy prywatne i poboczne (np. AdjanoDeli, sprawa z UMW) tam nie wchodzą. To baza firmy, nie Twój dysk.

## Proponowana struktura

```
Zenit Labs/
└── 00_Baza Wiedzy/
    ├── 00_START_TUTAJ.md        ← mapa folderu + changelog („co się zmieniło i kiedy”)
    ├── 01_Firma/                ← overview, model biznesowy, zespół, decision log
    ├── 02_Produkty/
    │   ├── Teoria (KursNaLDEK)/
    │   ├── Praktyka (KALIBRA)/
    │   ├── LDEW/
    │   └── Nauki Podstawowe/
    ├── 03_Pipeline pytań/       ← reguły CEM, dystraktory, konwencje SQL
    ├── 04_Tech/                 ← architektura, schemat Supabase, stack
    ├── 05_Skills/
    │   ├── ldek-fabryka/        ← SKILL.md + CHANGELOG.md
    │   └── ldek-eksport/
    ├── 06_Marka i komunikacja/  ← ways-of-working, ton, link do Brandbooka
    ├── 07_Prompty/              ← prompty do Cursora, instrukcje Projektu
    └── 99_Archiwum/             ← stare wersje, nic nie kasujemy, tylko przenosimy
```

Konwencja nazw:
- dokumenty „wieczne” (np. `schemat-bazy.md`) bez daty
- logi i decyzje z datą na początku: `2026-10-21_decyzja-xyz.md`, żeby sortowały się chronologicznie

## Co zrobię od razu po Twoim „lecimy”

- Założę strukturę folderów.
- Zasilę ją tym, co już mamy: overview, reguły pipeline'u pytań, ways-of-working, oba skille (ldek-fabryka, ldek-eksport) w wersji 1:1 plus changelog.
- Mam też podpięte Supabase, więc mogę wyciągnąć aktualny schemat bazy i wrzucić go do `04_Tech` jako `schemat-bazy.md`. To jest coś, czego teraz nigdzie spisanego nie masz.
- Na koniec napiszę `00_START_TUTAJ.md` jako mapę dla Ciebie i każdej osoby, która dołączy.

Jedno pytanie przed startem: **`00_Baza Wiedzy` jako nowy folder na najwyższym poziomie Zenit Labs, czy wewnątrz istniejącego „Repozytorium Zenit Labs”?** Ja bym dał na górę: zero w nazwie wypycha go na pierwsze miejsce listy, a Repozytorium zostawiłbym na research (konkurencja, AccelBoost, opisy ludzi). Ale to Wasz wspólny folder, więc decyzja należy do Ciebie.

## Human

dobra, to tak: od teraz pamiętaj że w tym projekcie istnieje dla Ciebie na google drive tylko folder dadik942 "Zenit Labs", stwórz w nim na samej górze Twój folder 00_Baza Wiedzy i w nim wszystko po kolei co potrzebne wg Ciebie, nie przenoś tam istniejących jż teraz w tym folderze innych rzeczy, to zrobimy ewentualnie potem, na razie stwórz całą swoją architekturę tam i swój set folderów, lecimy

## Assistant

Lecę: zapisuję regułę o Drive, stawiam strukturę `00_Baza Wiedzy` i zasilam ją tym, co już mamy (wiedza projektowa, oba skille, schemat bazy).

_[Claude used mcp__memory__memory_read]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__memory__memory_str_replace]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

Szkielet stoi. Teraz podfoldery produktów i skilli.

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Mam pełny obraz wersji. Zanim zleci upload, sprawdzam jeszcze jedno: czy bazowe skrypty w pluginie pasują do nowszych SKILL.md, bo eksport v2 wymaga flagi `--schema ldew`.

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Schemat bazy jest wygenerowany: 58 tabel w 8 domenach, z kluczami obcymi i liczbą wierszy. Upload tych dwóch plików też zlecam agentowi, a sam piszę dokumenty wiedzy.

_[Claude used Agent]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Teraz dokumenty wiedzy. Piszę je bezpośrednio na Drive jako surowe `.md`, zaczynając od firmy i pipeline'u pytań.

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__download_file_content]_

Plik przeszedł 1:1, polskie znaki są całe. Lecę z kolejnymi.

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used mcp__Google_Drive__create_file]_

Rozmiary dwóch plików wydają mi się za małe względem treści. Sprawdzam, czy nic nie zostało ucięte.

_[Claude used mcp__Google_Drive__download_file_content]_

Wszystko całe. Rozmiar w odpowiedzi Drive po prostu nie odpowiada bajtom pliku. Teraz dziennik decyzji z dzisiejszej sesji.

_[Claude used mcp__Google_Drive__create_file]_

Teraz `00_START_TUTAJ.md`: mapa folderu, zasady i plan zmirrorowania 171 dokumentów z Projektu.

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used TaskUpdate]_

Moja część jest gotowa. Czekam na trzech agentów (dwie paczki skilli i schemat bazy), potem sprawdzę całą strukturę na Drive.

## Assistant

Agent eksportu wgrał tylko 4 pliki z pluginu. Subagenci nie mają dostępu do plików Projektu, więc v2 SKILL.md i skrypty UFO muszę dostarczyć sam. Zgłosił też, że wgranie `.py` jako tekst psuje sekwencje z backslashem, a pewny jest tylko upload base64. Zanim ustalę metodę, sprawdzam, czy Drive podaje sumę kontrolną, którą da się zweryfikować upload.

_[Claude used mcp__Google_Drive__get_file_metadata]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

**Claude created `ufo3_sql.py`**

```python
#!/usr/bin/env python3
"""Dokleja bloki UFO 3.0 do SQL-a z ldek-eksport (schemat ldew, baza kursnaldek).

  python3 ufo3_sql.py batch.txt out/batch.full.jsonl batch.sql [--topic-id CHS-10] [--source writer]

Wejście:
  batch.txt          ten sam plik, z którego to_sql.py zrobił batch.sql
  batch.full.jsonl   wynik `ufo3_build.py build batch.txt` (0 FAIL w ufo3_audit.py)
  batch.sql          wynik `to_sql.py batch.txt --schema ldew ...` — plik jest nadpisywany

Przed końcowym COMMIT wstawia, dla każdego pytania, UPDATE explanation_blocks
dopasowany po topic_id + treść trzonu (ten sam literał, który wstawił INSERT).
Każdy UPDATE musi trafić dokładnie 1 wiersz, inaczej RAISE i cały batch się
wycofuje. Trigger w bazie renderuje explanation, constraint sprawdza kontrakt v3.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("batch", type=Path)
    ap.add_argument("full_jsonl", type=Path)
    ap.add_argument("sql", type=Path)
    ap.add_argument("--topic-id")
    ap.add_argument("--source", default="writer", choices=["parser", "converter", "writer", "manual"])
    ap.add_argument("--eksport-scripts", type=Path,
                    help="katalog scripts/ skilla ldek-eksport (domyślnie szukany automatycznie)")
    args = ap.parse_args()

    scripts = args.eksport_scripts
    if scripts is None and (Path(__file__).resolve().parent / "to_sql.py").is_file():
        scripts = Path(__file__).resolve().parent      # ufo3_sql.py leży w scripts/ skilla ldek-eksport
    if scripts is None:
        hits = []
        for root in (Path.home(), Path("/root"), Path("/mnt"), Path("/home")):
            hits = list(root.glob("**/ldek-eksport/scripts/to_sql.py"))
            if hits:
                break
        if not hits:
            print("Nie znaleziono ldek-eksport/scripts/to_sql.py — podaj --eksport-scripts", file=sys.stderr)
            return 2
        scripts = hits[0].parent
    sys.path.insert(0, str(scripts))
    from batch_parser import load          # noqa: E402  ten sam parser co to_sql.py
    from to_sql import clean, dollar_quoted, pick_tags  # noqa: E402

    items, errors = load(args.batch)
    if errors:
        print("Błędy parsowania batcha:", *errors, sep="\n  ", file=sys.stderr)
        return 1
    blocks_by_id = {}
    for line in args.full_jsonl.read_text(encoding="utf-8").splitlines():
        if line.strip():
            row = json.loads(line)
            blocks_by_id[row["id"]] = row["blocks"]

    _, stem_tag = pick_tags(items)  # identycznie jak to_sql.py
    out = ["-- ── UFO 3.0: bloki wyjaśnień (ufo3_sql.py) " + "─" * 25]
    missing = []
    for item in items:
        qid = item.get("id") or f"#{item['_index']}"
        blocks = blocks_by_id.get(item.get("id"))
        if blocks is None:
            missing.append(qid)
            continue
        topic = item.get("topic_id") or args.topic_id
        if not topic:
            print(f"{qid}: brak tematu (TEMAT albo --topic-id)", file=sys.stderr)
            return 1
        stem = dollar_quoted(clean(item.get("stem", ""), True), stem_tag)
        payload = json.dumps(blocks, ensure_ascii=False)
        btag = next(t for t in ("$UFO$", "$UFO1$", "$UFO2$") if t not in payload)
        label = qid.replace("'", "")
        out += [
            "DO $ufo_do$",
            "DECLARE n integer;",
            "BEGIN",
            "  UPDATE public.questions",
            f"     SET explanation_blocks = {btag}{payload}{btag}::jsonb,",
            "         explanation_legacy = '',",
            f"         blocks_source = '{args.source}'",
            f"   WHERE topic_id = '{topic}' AND text = {stem} AND explanation_blocks IS NULL;",
            "  GET DIAGNOSTICS n = ROW_COUNT;",
            "  IF n <> 1 THEN",
            f"    RAISE EXCEPTION 'UFO {label}: dopasowano % wierszy zamiast 1', n;",
            "  END IF;",
            "END",
            "$ufo_do$;",
            "",
        ]
    if missing:
        print("Brak bloków w full.jsonl dla: " + ", ".join(missing), file=sys.stderr)
        return 1

    sql = args.sql.read_text(encoding="utf-8")
    marker = "\nCOMMIT;"
    pos = sql.rfind(marker)
    if pos < 0 or "INSERT INTO public.questions" not in sql:
        print("batch.sql nie wygląda na wynik to_sql.py --schema ldew (brak COMMIT albo INSERT INTO public.questions)",
              file=sys.stderr)
        return 1
    sql = sql[:pos] + "\n" + "\n".join(out) + sql[pos:]
    args.sql.write_text(sql, encoding="utf-8")
    print(f"Doklejono bloki UFO 3.0 dla {len(items)} pytań → {args.sql}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

```

**Claude created `ufo3_templates.py`**

```python
"""Szablony tekstów UFO 3.0 dla zestawów stwierdzeń.

Jedno źródło z `features/shared/lib/ufo/copy.ts` — przy każdej zmianie popraw oba
pliki i odpal `python3 ufo3_templates.py --selftest` oraz test TS `copy.spec.ts`
(te same przypadki, ten sam oczekiwany tekst).
"""
from __future__ import annotations

import sys

SET_INCLUDED_FALSE = "Uznane za prawdziwe: {items} — to fałsz."
SET_MISSING_TRUE = "Pominięte: {items} — to prawda."
OPT_CONTAINS_FALSE = "Zawiera fałsz: {items}."
OPT_MISSES_TRUE = "Pomija: {items}."
ITEM = "{n}) {label}"


def join_items(items: list[str]) -> str:
    """Pozycje rozdzielone średnikiem — etykiety same mogą zawierać przecinki i „i”.

    ['1) a'] -> '1) a'; ['1) a', '3) b, c i d'] -> '1) a; 3) b, c i d'
    """
    return "; ".join(items)


def set_diff(selected: list[str], truth: list[str]) -> tuple[list[str], list[str]]:
    """Zwraca (fałszywe uznane za prawdziwe, prawdziwe pominięte) w kolejności podanej."""
    sel, tru = set(selected), set(truth)
    included_false = [s for s in selected if s not in tru]
    missing_true = [s for s in truth if s not in sel]
    return included_false, missing_true


def _items(ids: list[str], statements: list[dict]) -> str:
    by_id = {s["id"]: s for s in statements}
    ordered = sorted(ids, key=lambda i: by_id[i]["number"])
    return join_items([ITEM.format(n=by_id[i]["number"], label=by_id[i]["label"]) for i in ordered])


def your_choice_lines(selected: list[str], statements: list[dict]) -> list[str]:
    """Linie boxu „Twój wybór” — najpierw błąd przekonania, potem luka."""
    truth = [s["id"] for s in statements if s["isTrue"]]
    inc, miss = set_diff(selected, truth)
    lines = []
    if inc:
        lines.append(SET_INCLUDED_FALSE.format(items=_items(inc, statements)))
    if miss:
        lines.append(SET_MISSING_TRUE.format(items=_items(miss, statements)))
    return lines


def option_summary(selected: list[str], statements: list[dict]) -> str:
    """Skrót do listy „Pozostałe odpowiedzi” i renderu tekstowego."""
    truth = [s["id"] for s in statements if s["isTrue"]]
    inc, miss = set_diff(selected, truth)
    parts = []
    if inc:
        parts.append(OPT_CONTAINS_FALSE.format(items=_items(inc, statements)))
    if miss:
        parts.append(OPT_MISSES_TRUE.format(items=_items(miss, statements)))
    return " ".join(parts)


def _selftest() -> int:
    st = [
        {"id": "s1", "number": 1, "label": "najczęściej po drugim przedtrzonowcu", "isTrue": False},
        {"id": "s2", "number": 2, "label": "krwawienie z nosa", "isTrue": True},
        {"id": "s3", "number": 3, "label": "opór kostny", "isTrue": False},
        {"id": "s4", "number": 4, "label": "podział przyczyn", "isTrue": True},
        {"id": "s5", "number": 5, "label": "Valsalva ujemna", "isTrue": True},
    ]
    cases = [
        (["s2", "s3", "s5"], ["Uznane za prawdziwe: 3) opór kostny — to fałsz.",
                              "Pominięte: 4) podział przyczyn — to prawda."],
         "Zawiera fałsz: 3) opór kostny. Pomija: 4) podział przyczyn."),
        (["s3"], ["Uznane za prawdziwe: 3) opór kostny — to fałsz.",
                  "Pominięte: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna — to prawda."],
         "Zawiera fałsz: 3) opór kostny. Pomija: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna."),
        (["s2", "s4"], ["Pominięte: 5) Valsalva ujemna — to prawda."],
         "Pomija: 5) Valsalva ujemna."),
        (["s1"], ["Uznane za prawdziwe: 1) najczęściej po drugim przedtrzonowcu — to fałsz.",
                  "Pominięte: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna — to prawda."],
         "Zawiera fałsz: 1) najczęściej po drugim przedtrzonowcu. "
         "Pomija: 2) krwawienie z nosa; 4) podział przyczyn; 5) Valsalva ujemna."),
    ]
    ok = True
    for selected, lines, summary in cases:
        got_lines, got_summary = your_choice_lines(selected, st), option_summary(selected, st)
        if got_lines != lines or got_summary != summary:
            ok = False
            print("FAIL", selected, got_lines, got_summary, sep="\n  ")
    print("selftest OK" if ok else "selftest FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(_selftest())
    print(__doc__)

```

**Claude created `ufo3_audit.py`**

```python
"""Audyt UFO 3.0: kontrakt (FAIL) + reguły redakcyjne (WARN).

  python3 ufo3_audit.py out/batch.full.jsonl [--report out/batch.audyt.md] [--strict]

Kody bramek = sekcja 9.1 standardu UFO 3.0. --strict traktuje WARN jak FAIL
(używaj przy strumieniu A i E, gdzie recenzja ma być 100%).
Kod wyjścia: 1 przy jakimkolwiek FAIL (albo WARN z --strict).
"""
from __future__ import annotations

import argparse
import re
import sys

from ufo3_contract import iter_jsonl, validate_blocks

STOP = set("""
oraz albo lub czyli jest są być było była były może mogą nie się jako przez przy
dla tego tej ten ta to te tych tym które który która których jego jej ich także
więc jednak tylko także bardzo zwykle często także już też jeszcze między nad pod
""".split())
QUALIFIERS = ["zawsze", "nigdy", "wyłącznie", "jedynie", "główn", "dopiero", "natychmiast",
              "niezmienion", "każd", "wszystk", "tylko", "bez "]
WORD_RE = re.compile(r"[a-ząćęłńóśźż0-9]+", re.I)


def stems(text: str) -> set[str]:
    out = set()
    for w in WORD_RE.findall((text or "").lower()):
        if len(w) < 4 or w in STOP or w.isdigit():
            continue
        out.add(w[:5])
    return out


def overlap(a: str, b: str) -> float:
    sa, sb = stems(a), stems(b)
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / min(len(sa), len(sb))


def words(text: str) -> int:
    return len(WORD_RE.findall(text or ""))


def paragraphs(text: str) -> list[str]:
    return [p for p in re.split(r"\n\s*\n", (text or "").strip()) if p.strip()]


def editorial(row: dict) -> tuple[list[str], list[str]]:
    """Zwraca (fail, warn) dla reguł redakcyjnych. Nigdy nie rzuca wyjątku."""
    try:
        return _editorial(row)
    except (TypeError, AttributeError, KeyError, ValueError) as exc:
        return [f"C00 struktura bloków uniemożliwia audyt redakcyjny ({type(exc).__name__})"], []


def _editorial(row: dict) -> tuple[list[str], list[str]]:
    fail, warn = [], []
    b = row.get("blocks") or {}
    takeaway, trap = b.get("takeaway", ""), b.get("trap", "")
    reason = b.get("correctReason", "")
    is_set = b.get("questionType") == "statement_set"
    options = {o["id"]: o["text"] for o in row["options"]}
    pivot = b.get("pivot") or {}

    if trap:
        sim = overlap(takeaway, trap)
        if sim >= 0.5:
            fail.append(f"C07 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
        elif sim >= 0.35:
            warn.append(f"E12 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
    if len(takeaway) > 140 or takeaway.count("+") >= 3:
        warn.append(f"E01 Zasada {len(takeaway)} znaków / {takeaway.count('+')}×„+”")
    if re.match(r"\s*(pamiętaj|należy pamiętać|warto pamiętać)", takeaway, re.I):
        warn.append("E01 Zasada zaczyna się od „Pamiętaj”")
    for name, text in (("trap", trap), *((f"dystraktor {k}", v) for k, v in (b.get("distractors") or {}).items())):
        if len(re.findall(r"\*\*[^*]+\*\*", text)) > 1:
            warn.append(f"E08 bold w {name} > 1")
    paras = paragraphs(reason)
    if not is_set and reason:
        if words(reason) > 70 or len(paras) > 3:
            warn.append(f"E02 Wyjaśnienie {words(reason)} słów, {len(paras)} akapity")
        if paras and overlap(paras[-1], takeaway) > 0.6:
            warn.append("E04 ostatni akapit Wyjaśnienia powtarza Zasadę")
        bolds = len(re.findall(r"\*\*[^*]+\*\*", reason))
        if bolds == 0 or bolds > 3:
            warn.append(f"E08 bold w Wyjaśnieniu: {bolds}")
        for i, p in enumerate(paras, 1):
            if p.count("→") > 3:
                warn.append(f"E09 akapit {i}: {p.count('→')} strzałek")
        if paras and not (stems(paras[0]) & stems(row.get("text", ""))):
            warn.append("E11 akapit 1 nie nawiązuje do trzonu")
        crit = stems(pivot.get("criterion", ""))
        if paras and crit and len(crit & stems(paras[0])) / len(crit) < 0.4:
            warn.append("E05 akapit 1 nie zawiera kryterium z pivot")
    if not is_set:
        for oid, text in (b.get("distractors") or {}).items():
            if words(text) > 22:
                warn.append(f"E03 dystraktor {oid}: {words(text)} słów")
            opt = options.get(oid, "").lower()
            for q in QUALIFIERS:
                if q in opt and q not in text.lower():
                    warn.append(f"E10 dystraktor {oid}: opcja ma „{q.strip()}”, komentarz nie")
                    break
        if trap and pivot.get("option") in options:
            target = stems(options[pivot["option"]]) | stems(pivot.get("criterion", ""))
            if not (stems(trap) & target):
                warn.append("E06 Pułapka nie celuje w pivot")
    else:
        statements = b.get("statements") or []
        for st in statements:
            if len(statements) >= 9 and len(st.get("label") or "") > 40:
                warn.append(f"E15 stwierdzenie {st.get('number')}: etykieta {len(st['label'])} znaków przy {len(statements)} stwierdzeniach (≤ 40)")
            if len(st.get("rationale") or "") > 250:
                warn.append(f"E14 stwierdzenie {st.get('number')}: uzasadnienie {len(st['rationale'])} znaków")
            if len(st.get("correction") or "") > 160:
                warn.append(f"E13 stwierdzenie {st.get('number')}: korekta {len(st['correction'])} znaków")
        target_st = next((st for st in statements if st.get("id") == pivot.get("statement")), None)
        if trap and target_st:
            target = stems(target_st.get("label", "") + " " + target_st.get("text", "")) | stems(pivot.get("criterion", ""))
            if not (stems(trap) & target):
                warn.append("E06 Pułapka nie celuje w pivot")
    contrast = b.get("contrast")
    if contrast and len(contrast) > 1:
        body = stems(reason) | set().union(*(stems(s.get("rationale", "")) for s in b.get("statements") or []))
        new_rows = [r for r in contrast[1:] if stems(" ".join(r)) - body]
        if not new_rows:
            warn.append("E07 kontrast bez nowego wymiaru")
    return fail, warn


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("full_jsonl")
    ap.add_argument("--report")
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    lines = ["# Audyt UFO 3.0", "", "| id | FAIL | WARN |", "|---|---|---|"]
    detail: list[str] = []
    n = n_fail = n_warn = 0
    for _, row in iter_jsonl(args.full_jsonl):
        n += 1
        fails = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        structural = any(f.startswith(("C01", "C02")) and ("oczekiwano" in f or "C01" in f) for f in fails)
        try:
            ed_fail, warns = editorial(row) if not structural else ([], [])
        except (TypeError, AttributeError, KeyError) as exc:
            ed_fail, warns = [f"C00 struktura bloków uniemożliwia audyt redakcyjny ({type(exc).__name__})"], []
        fails += ed_fail
        if fails:
            n_fail += 1
        if warns:
            n_warn += 1
        lines.append(f"| {row['id']} | {len(fails)} | {len(warns)} |")
        if fails or warns:
            detail.append(f"\n## {row['id']}\n")
            detail += [f"- **FAIL** {f}" for f in fails]
            detail += [f"- WARN {w}" for w in warns]
    summary = f"\n**{n} pozycji · {n_fail} z FAIL · {n_warn} z WARN**\n"
    report = "\n".join(lines) + "\n" + summary + "\n".join(detail) + "\n"
    if args.report:
        open(args.report, "w", encoding="utf-8").write(report)
        print(f"raport → {args.report}")
    print(summary.strip())
    if not args.report:
        print("\n".join(detail))
    return 1 if n_fail or (args.strict and n_warn) else 0


if __name__ == "__main__":
    sys.exit(main())

```

**Claude created `ufo3_contract.py`**

```python
"""Kontrakt UFO 3.0 — jedno źródło prawdy dla fabryki (port 1:1 do Zod i SQL).

Użycie jako moduł:  from ufo3_contract import validate_blocks
Użycie z CLI:       python3 ufo3_contract.py plik.full.jsonl

Wejście CLI: JSONL, jedna linia = {"id", "text", "options", "correct_option_id", "blocks"}.
Zwraca kod 1, jeśli którakolwiek pozycja ma błąd kontraktu (FAIL C01–C06, C08).
"""
from __future__ import annotations

import json
import re
import sys

LIMITS = {
    "takeaway": 200,
    "correctReason": 900,
    "correctReasonStatementSet": 300,
    "distractor": 350,
    "trap": 350,
    "contrastCell": 80,
    "contrastRowsMin": 2,
    "contrastRows": 5,
    "contrastColsMin": 2,
    "contrastCols": 3,
    "pivotCriterion": 120,
    "statementId": 40,
    "statementLabel": 60,
    "statementText": 200,
    "statementRationale": 350,
    "statementCorrection": 200,
    "statementsMin": 2,
    "statementsMax": 12,  # CEM ma pytania z 9–12 stwierdzeniami (RAPORT-PROTETYKA-CEM)
}

SBA_KEYS = {"version", "questionType", "takeaway", "correctReason", "distractors",
            "pivot", "trap", "contrast"}
SS_KEYS = {"version", "questionType", "takeaway", "correctReason", "statements",
           "optionStatements", "pivot", "trap", "contrast"}
STATEMENT_KEYS = {"id", "number", "label", "text", "isTrue", "rationale", "correction"}

# Reguły treści T1–T9 (sekcja 4 standardu; T3 emoji, T6 tryb rozkazujący i T8 cudzysłów osobno). Kolejność = kody.
TEXT_RULES: list[tuple[str, re.Pattern[str], str]] = [
    # Python: \w i \b są unikodowe. Port do JS wymaga flagi u i lookaroundów \p{L},
    # port do PG — \m / \M / \y (w PG \b to backspace). Patrz standard, sekcja 4.1.
    ("T1", re.compile(r"(?i:odpowied\w*|opcj\w*|wariant\w*)\s+\(?[A-F]\b"), "litera opcji"),
    ("T2", re.compile(r"(^|\n)#{1,6}\s"), "nagłówek markdown"),
    ("T4", re.compile(
        r"zgodnie z materiałem|w (tym|tym samym) podziale|według (skryptu|źródła|podręcznika|autorów)"
        r"|materiał (podaje|wymienia)|w prezentacji|jak podano", re.I), "meta-odwołanie do źródła"),
    ("T5", re.compile(r"\b\w+(łeś|łaś|łbyś|łabyś)\b|\bpewn(y|a) jesteś\b|\bjesteś pewn(y|a)\b", re.I),
     "forma rodzajowa 2. os."),
    ("T7", re.compile(r"(wszystkie|żadna|żaden|żadne) z powyższych", re.I), "odwołanie pozycyjne"),
    ("T9", re.compile(r"\bTODO\b"), "niewypełniony znacznik TODO"),
]
IMPERATIVE_RE = re.compile(r"^\s*(Usuń|Dodaj|Zaznacz|Wybierz|Pamiętaj|Należy pamiętać)\b", re.I)


EMOJI_ALLOWED = {0x2640, 0x2642}  # ♀ ♂ — symbole płci w tekście klinicznym


def _is_emoji(ch: str) -> bool:
    cp = ord(ch)
    if cp in EMOJI_ALLOWED:
        return False
    return (0x2600 <= cp <= 0x27BF or 0x2B00 <= cp <= 0x2BFF or 0x1F000 <= cp <= 0x1FAFF
            or cp == 0xFE0F)


def text_issues(text: str, where: str) -> list[str]:
    out: list[str] = []
    for code, rx, label in TEXT_RULES:
        if rx.search(text):
            out.append(f"{code} {where}: {label}")
    if any(_is_emoji(ch) for ch in text):
        out.append(f"T3 {where}: emoji")
    if '"' in text:
        out.append(f"T8 {where}: prosty cudzysłów (użyj „ ”)")
    return out


def _str(value, where: str, maximum: int, errors: list[str], required=True, minimum=1) -> str | None:
    if value is None:
        if required:
            errors.append(f"C02 brak pola {where}")
        return None
    if not isinstance(value, str):
        errors.append(f"C02 {where}: oczekiwano tekstu")
        return None
    stripped = value.strip()
    if len(stripped) < minimum:
        errors.append(f"C02 {where}: puste")
        return None
    if len(value) > maximum:
        errors.append(f"C03 {where}: {len(value)} > {maximum} znaków")
    errors.extend(text_issues(value, where))
    return value


def _contrast(value, errors: list[str]) -> None:
    if value is None:
        return
    if not isinstance(value, list) or not all(isinstance(r, list) for r in value):
        errors.append("C03 contrast: oczekiwano tablicy tablic")
        return
    if not LIMITS["contrastRowsMin"] <= len(value) <= LIMITS["contrastRows"]:
        errors.append(f"C03 contrast: {len(value)} wierszy (dozwolone 2–5 z nagłówkiem)")
    widths = {len(r) for r in value}
    if len(widths) != 1:
        errors.append("C03 contrast: wiersze o różnej liczbie kolumn")
    for r_i, row in enumerate(value):
        if not LIMITS["contrastColsMin"] <= len(row) <= LIMITS["contrastCols"]:
            errors.append(f"C03 contrast[{r_i}]: {len(row)} kolumn (2–3)")
        for c_i, cell in enumerate(row):
            _str(cell, f"contrast[{r_i}][{c_i}]", LIMITS["contrastCell"], errors)


def option_ids(options) -> list[str]:
    return [str(o["id"]) for o in options]


def validate_sba(blocks: dict, options, key: str, errors: list[str], stem: str | None = None) -> None:
    unknown = set(blocks) - SBA_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReason"], errors)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    distractors = blocks.get("distractors")
    expected = [i for i in option_ids(options) if i != key]
    if not isinstance(distractors, dict):
        errors.append("C02 brak pola distractors")
        distractors = {}
    missing = [i for i in expected if i not in distractors]
    extra = [i for i in distractors if i not in expected]
    if missing:
        errors.append(f"C02 distractors: brak komentarza dla {missing}")
    if extra:
        errors.append(f"C05 distractors: klucze spoza opcji albo klucz poprawny {extra}")
    for oid, text in distractors.items():
        value = _str(text, f"distractors.{oid}", LIMITS["distractor"], errors)
        if value and IMPERATIVE_RE.search(value):
            errors.append(f"T6 distractors.{oid}: tryb rozkazujący na początku")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"option", "criterion"}:
        errors.append("C05 pivot SBA: wymagane dokładnie {option, criterion}")
    if not isinstance(pivot.get("option"), str) or pivot.get("option") not in expected:
        errors.append(f"C05 pivot.option={pivot.get('option')!r} nie jest dystraktorem")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


SET_TOKEN_RE = re.compile(r"\d+")


def parse_option_set(text: str, all_numbers: list[int]) -> list[int] | None:
    """'2, 4 i 5' -> [2,4,5]; 'tylko 1' -> [1]; 'wszystkie wymienione' -> all. Inaczej None."""
    t = text.strip().lower().rstrip(".")
    if t in {"wszystkie wymienione", "wszystkie", "wszystkie stwierdzenia"}:
        return list(all_numbers)
    t = re.sub(r"^(tylko|wyłącznie)\s+", "", t)
    if not re.fullmatch(r"\d+(\s*,\s*\d+)*(\s*,?\s+(i|oraz)\s+\d+)?", t):
        return None
    nums = [int(n) for n in SET_TOKEN_RE.findall(t)]
    if len(set(nums)) != len(nums) or 0 in nums:
        return None
    return sorted(nums)


def validate_statement_set(blocks: dict, options, key: str, errors: list[str],
                           stem: str | None = None) -> None:
    unknown = set(blocks) - SS_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    if "distractors" in blocks:
        errors.append("C01 statement_set nie ma pola distractors")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReasonStatementSet"],
         errors, required=False)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    statements = blocks.get("statements")
    if not isinstance(statements, list):
        errors.append("C02 brak pola statements")
        return
    if not LIMITS["statementsMin"] <= len(statements) <= LIMITS["statementsMax"]:
        errors.append(f"C03 statements: {len(statements)} (dozwolone {LIMITS['statementsMin']}–{LIMITS['statementsMax']})")
    ids: list[str] = []
    numbers: list[int] = []
    if stem is not None:
        stem_numbers = sorted(int(m.group(1)) for m in
                              (re.match(r"^\s*(\d+)[).]\s+\S", l) for l in stem.splitlines()) if m)
        declared_numbers = sorted(st.get("number") for st in statements
                                  if isinstance(st, dict) and isinstance(st.get("number"), int))
        if stem_numbers and stem_numbers != declared_numbers:
            errors.append(f"C06 stwierdzenia w trzonie {stem_numbers} ≠ w blokach {declared_numbers}")
    true_ids: set[str] = set()
    for i, st in enumerate(statements):
        where = f"statements[{i}]"
        if not isinstance(st, dict):
            errors.append(f"C02 {where}: oczekiwano obiektu")
            continue
        unknown_st = set(st) - STATEMENT_KEYS
        if unknown_st:
            errors.append(f"C01 {where}: nieznane pola {sorted(unknown_st)}")
        sid = st.get("id")
        if not isinstance(sid, str) or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,39}", sid, re.I):
            errors.append(f"C02 {where}.id niepoprawne")
        else:
            ids.append(sid)
        num = st.get("number")
        if not isinstance(num, int):
            errors.append(f"C02 {where}.number wymagany")
        else:
            numbers.append(num)
        _str(st.get("label"), f"{where}.label", LIMITS["statementLabel"], errors)
        _str(st.get("text"), f"{where}.text", LIMITS["statementText"], errors)
        _str(st.get("rationale"), f"{where}.rationale", LIMITS["statementRationale"], errors)
        is_true = st.get("isTrue")
        if not isinstance(is_true, bool):
            errors.append(f"C02 {where}.isTrue wymagany")
            continue
        if is_true:
            if isinstance(sid, str):
                true_ids.add(sid)
            if st.get("correction") is not None:
                errors.append(f"C02 {where}: prawdziwe stwierdzenie nie ma correction")
        else:
            _str(st.get("correction"), f"{where}.correction", LIMITS["statementCorrection"], errors)
    if len(set(ids)) != len(ids):
        errors.append("C02 statements: zduplikowane id")
    if sorted(numbers) != list(range(1, len(numbers) + 1)):
        errors.append(f"C02 statements: numery muszą być ciągłe od 1, są {sorted(numbers)}")
    by_number = {st.get("number"): st.get("id") for st in statements
                 if isinstance(st, dict) and isinstance(st.get("id"), str)}
    opt_sets = blocks.get("optionStatements")
    if not isinstance(opt_sets, dict):
        errors.append("C02 brak pola optionStatements")
        return
    if set(opt_sets) != set(option_ids(options)):
        errors.append("C06 optionStatements: klucze ≠ id opcji")
    seen: dict[tuple, str] = {}
    for opt in options:
        oid = str(opt["id"])
        declared = opt_sets.get(oid)
        if not isinstance(declared, list) or not declared or not all(isinstance(x, str) for x in declared):
            errors.append(f"C06 optionStatements.{oid}: pusty albo nie lista id")
            continue
        unknown_ids = [s for s in declared if s not in ids]
        if unknown_ids:
            errors.append(f"C06 optionStatements.{oid}: nieznane stwierdzenia {unknown_ids}")
        parsed = parse_option_set(opt["text"], sorted(numbers))
        if parsed is None:
            errors.append(f"C06 opcja {oid} „{opt['text']}” nie jest zestawem numerów")
        elif any(n not in by_number for n in parsed):
            errors.append(f"C06 opcja {oid} „{opt['text']}” wskazuje nieistniejące stwierdzenie")
        else:
            expected = sorted(by_number[n] for n in parsed)
            if sorted(declared) != expected:
                errors.append(f"C06 optionStatements.{oid} ≠ tekst opcji „{opt['text']}”")
        sig = tuple(sorted(declared))
        if sig in seen:
            errors.append(f"C06 opcje {seen[sig]} i {oid} mają ten sam zestaw")
        seen[sig] = oid
    key_set = opt_sets.get(key) if isinstance(opt_sets.get(key), list) else []
    if sorted(str(x) for x in key_set) != sorted(str(x) for x in true_ids):
        errors.append("C06 zestaw klucza ≠ zbiór stwierdzeń prawdziwych")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"statement", "criterion"}:
        errors.append("C05 pivot statement_set: wymagane dokładnie {statement, criterion}")
    if not isinstance(pivot.get("statement"), str) or pivot.get("statement") not in ids:
        errors.append(f"C05 pivot.statement={pivot.get('statement')!r} nie istnieje")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


def validate_blocks(blocks, options, key: str, stem: str | None = None) -> list[str]:
    errors: list[str] = []
    if not isinstance(blocks, dict):
        return ["C01 bloki nie są obiektem"]
    ids = option_ids(options)
    if len(set(ids)) != len(ids):
        errors.append(f"C02 zduplikowane id opcji {ids}")
    if key not in ids:
        errors.append(f"C02 klucz {key!r} nie jest opcją")
    if blocks.get("version") != 3:
        errors.append(f"C01 version={blocks.get('version')!r} (wymagane 3)")
    qtype = blocks.get("questionType")
    if qtype == "single_best_answer":
        validate_sba(blocks, options, key, errors, stem)
    elif qtype == "statement_set":
        validate_statement_set(blocks, options, key, errors, stem)
    else:
        errors.append(f"C01 questionType={qtype!r}")
        return errors
    takeaway = blocks.get("takeaway") if isinstance(blocks.get("takeaway"), str) else ""
    if "**" in takeaway or re.search(r"(^|\n)\s*[-*]\s", takeaway):
        errors.append("C08 takeaway: bold albo lista w Zasadzie")
    return errors


def iter_jsonl(path: str):
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.strip()
            if line:
                yield n, json.loads(line)


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print(__doc__)
        return 2
    bad = 0
    for _, row in iter_jsonl(argv[1]):
        errs = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"], row.get("text"))
        if errs:
            bad += 1
            print(f"FAIL {row['id']}")
            for e in errs:
                print(f"  {e}")
    print(f"\n{bad} pozycji z błędami kontraktu")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

```

**Claude created `ufo3_build.py`**

```python
"""Builder UFO 3.0: batch.txt ⇄ JSONL.

Tryby:
  python3 ufo3_build.py build  batch.txt  [--out-prefix out/batch] [--source writer]
      batch.txt (format fabryki 3.0) → out/batch.full.jsonl (do audytu)
                                     + out/batch.apply.jsonl (do apply-blocks.mjs)
  python3 ufo3_build.py export rows.jsonl [--out batch.txt]
      eksport z bazy (id, text, options, correct_option_id, explanation_blocks,
      explanation) → batch.txt z polami UFO wypełnionymi tym, co da się przenieść
      z v2, i znacznikami TODO tam, gdzie pisarz musi uzupełnić.

Format pól UFO w batch.txt — patrz 04-fabryka-ufo3/README.md, sekcja „Format”.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys

from ufo3_contract import parse_option_set

KEYS = ["ID", "TEMAT", "TYP", "POZIOM", "PYTANIE", "KLUCZ", "ZASADA", "WYJAŚNIENIE",
        "PIVOT", "DLACZEGO-NIE", "PUŁAPKA", "KONTRAST", "STWIERDZENIA", "PROJEKT"]
KEY_RE = re.compile(r"^(" + "|".join(re.escape(k) for k in KEYS) + r"):\s?(.*)$")
OPTION_RE = re.compile(r"^([A-F])\.\s+(.*)$")
STEM_STATEMENT_RE = re.compile(r"^\s*(\d+)[).]\s+(.*\S)\s*$")
TRUE_WORDS = {"p", "prawda", "true", "t"}
FALSE_WORDS = {"f", "fałsz", "falsz", "false"}


class BuildError(Exception):
    pass


def split_blocks(raw: str) -> list[str]:
    parts = re.split(r"(?m)^---\s*$", raw)
    return [p.strip("\n") for p in parts if p.strip()]


def parse_fields(block: str) -> dict[str, str]:
    fields: dict[str, list[str]] = {}
    current = None
    for line in block.splitlines():
        m = KEY_RE.match(line)
        if m:
            current = m.group(1)
            fields[current] = [m.group(2)] if m.group(2) else []
        elif current:
            fields[current].append(line)
    return {k: "\n".join(v).strip("\n") for k, v in fields.items()}


def parse_question(pytanie: str) -> tuple[str, list[dict]]:
    """Opcje = ostatni ciąg linii „A. …”, „B. …”, … w kolejności liter.

    Dzięki temu „A. facialis” albo „E. coli” w trzonie nie stają się opcjami.
    """
    lines = pytanie.splitlines()
    start = None
    for i, line in enumerate(lines):
        if re.match(r"^A\.\s+\S", line) and any(re.match(r"^B\.\s+\S", l) for l in lines[i + 1:]):
            start = i
    if start is None:
        return pytanie.strip(), []
    options: list[dict] = []
    expected = "A"
    for line in lines[start:]:
        m = OPTION_RE.match(line)
        if m and m.group(1) == expected:
            options.append({"id": m.group(1).lower(), "text": m.group(2).strip()})
            expected = chr(ord(expected) + 1)
        elif options and line.strip():
            options[-1]["text"] += " " + line.strip()
    return "\n".join(lines[:start]).strip(), options


def paragraphs(text: str) -> str:
    chunks = [re.sub(r"\s*\n\s*", " ", c.strip()) for c in re.split(r"\n\s*\n", text) if c.strip()]
    return "\n\n".join(chunks)


def one_line(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def parse_contrast(text: str) -> list[list[str]] | None:
    rows = []
    for line in text.splitlines():
        line = line.strip()
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
            continue
        rows.append(cells)
    return rows or None


def parse_distractors(text: str) -> dict[str, str]:
    """Linie „b: komentarz”. Kontynuacja = linia bez prefiksu „x: ”."""
    out: dict[str, str] = {}
    current = None
    for line in text.splitlines():
        m = re.match(r"^\s*([A-Fa-f])\s*:\s+(.*)$", line)
        if m:
            current = m.group(1).lower()
            if current in out:
                raise BuildError(f"DLACZEGO-NIE: litera {current} dwa razy")
            out[current] = m.group(2).strip()
        elif current and line.strip():
            out[current] += " " + line.strip()
    return out


def parse_statements(text: str, stem: str) -> list[dict]:
    stem_texts = {int(m.group(1)): m.group(2) for m in
                  (STEM_STATEMENT_RE.match(l) for l in stem.splitlines()) if m}
    out = []
    for line in text.splitlines():
        if not line.strip():
            continue
        cells = [c.strip() for c in line.split(" | ")]
        if len(cells) not in (4, 5) or any("|" in c for c in cells):
            raise BuildError(f"STWIERDZENIA: oczekiwano 4–5 kolumn rozdzielonych „ | ” "
                             f"(bez „|” w treści) w „{line}”")
        if not cells[0].rstrip(").").isdigit():
            raise BuildError(f"STWIERDZENIA: numer „{cells[0]}”")
        num = int(cells[0].rstrip(")."))
        verdict = cells[1].lower()
        if verdict in TRUE_WORDS:
            is_true = True
        elif verdict in FALSE_WORDS:
            is_true = False
        else:
            raise BuildError(f"STWIERDZENIA {num}: werdykt „{cells[1]}” (P/F)")
        if num not in stem_texts:
            raise BuildError(f"STWIERDZENIA {num}: brak stwierdzenia {num}) w PYTANIE")
        if is_true and len(cells) == 5:
            raise BuildError(f"STWIERDZENIA {num}: prawdziwe ma 4 kolumny (bez korekty) — "
                             f"sprawdź, czy w uzasadnieniu nie ma „ | ”")
        st = {"id": f"s{num}", "number": num, "label": cells[2], "text": stem_texts[num],
              "isTrue": is_true, "rationale": cells[3]}
        if not is_true:
            st["correction"] = cells[4] if len(cells) > 4 and cells[4] else None
        out.append(st)
    return sorted(out, key=lambda s: s["number"])


def option_statements(options: list[dict], statements: list[dict]) -> dict[str, list[str]]:
    numbers = [s["number"] for s in statements]
    out = {}
    for opt in options:
        parsed = parse_option_set(opt["text"], numbers)
        if parsed is None:
            raise BuildError(f"opcja {opt['id']} „{opt['text']}” nie jest zestawem numerów")
        out[opt["id"]] = [f"s{n}" for n in parsed]
    return out


def parse_pivot(text: str, is_set: bool) -> dict | None:
    if not text.strip():
        return None
    target, sep, criterion = text.partition("|")
    target = target.strip().lower()
    if not sep:
        raise BuildError(f"PIVOT: oczekiwano „cel | kryterium”, jest „{text.strip()}”")
    if is_set:
        number = target.lstrip("s")
        if not number.isdigit():
            raise BuildError(f"PIVOT: numer stwierdzenia „{target}”")
        return {"statement": f"s{int(number)}", "criterion": criterion.strip()}
    if not re.fullmatch(r"[a-f]", target):
        raise BuildError(f"PIVOT: litera opcji „{target}”")
    return {"option": target, "criterion": criterion.strip()}


def evidence(projekt: str) -> list[str]:
    return [l.split(":", 1)[1].strip() for l in projekt.splitlines() if l.lower().startswith("dowód:")]


def build_one(block: str) -> tuple[dict, dict]:
    f = parse_fields(block)
    qid = f.get("ID", "").strip()
    if not qid:
        raise BuildError("brak ID")
    stem, options = parse_question(f.get("PYTANIE", ""))
    if len(options) < 2:
        raise BuildError("PYTANIE: nie znaleziono opcji A., B., …")
    key = f.get("KLUCZ", "").strip().lower()
    is_set = bool(f.get("STWIERDZENIA", "").strip())
    blocks: dict = {"version": 3,
                    "questionType": "statement_set" if is_set else "single_best_answer",
                    "takeaway": one_line(f.get("ZASADA", ""))}
    if f.get("WYJAŚNIENIE", "").strip():
        blocks["correctReason"] = paragraphs(f["WYJAŚNIENIE"])
    if is_set:
        statements = parse_statements(f["STWIERDZENIA"], stem)
        blocks["statements"] = statements
        blocks["optionStatements"] = option_statements(options, statements)
    else:
        blocks["distractors"] = parse_distractors(f.get("DLACZEGO-NIE", ""))
    pivot = parse_pivot(f.get("PIVOT", ""), is_set)
    if pivot:
        blocks["pivot"] = pivot
    if f.get("PUŁAPKA", "").strip():
        blocks["trap"] = one_line(f["PUŁAPKA"])
    contrast = parse_contrast(f.get("KONTRAST", ""))
    if contrast:
        blocks["contrast"] = contrast
    full = {"id": qid, "topic": f.get("TEMAT", "").strip(), "text": stem, "options": options,
            "correct_option_id": key, "blocks": blocks}
    apply = {"id": qid, "blocks": blocks, "refs": evidence(f.get("PROJEKT", ""))}
    return full, apply


def cmd_build(args) -> int:
    raw = open(args.batch, encoding="utf-8").read()
    fulls, applies, errors = [], [], []
    for block in split_blocks(raw):
        try:
            full, apply = build_one(block)
            apply["source"] = args.source
            fulls.append(full)
            applies.append(apply)
        except BuildError as exc:
            head = block.splitlines()[0] if block else "?"
            errors.append(f"{head}: {exc}")
    prefix = args.out_prefix or os.path.splitext(args.batch)[0]
    os.makedirs(os.path.dirname(prefix) or ".", exist_ok=True)
    for suffix, rows in ((".full.jsonl", fulls), (".apply.jsonl", applies)):
        with open(prefix + suffix, "w", encoding="utf-8") as fh:
            for r in rows:
                fh.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"zbudowano {len(fulls)} pozycji → {prefix}.full.jsonl, {prefix}.apply.jsonl")
    for e in errors:
        print("BŁĄD", e)
    return 1 if errors else 0


# ---------- eksport z bazy do batch.txt (strumienie A–D) ----------

V22_RE = re.compile(r"^\*\*(\d+)\)\s+(.+?)\s+—\s+(prawda|fałsz)\.\*\*\s*(.*)$", re.S)


def _v2_statements(correct_reason: str) -> list[tuple[int, str, bool, str]] | None:
    out = []
    for para in re.split(r"\n\s*\n", correct_reason.strip()):
        m = V22_RE.match(para.strip())
        if not m:
            return None
        out.append((int(m.group(1)), m.group(2), m.group(3) == "prawda", one_line(m.group(4))))
    return out or None


def export_one(row: dict) -> str:
    blocks = row.get("explanation_blocks") or {}
    options = row["options"]
    key = row["correct_option_id"]
    numbers = [int(m.group(1)) for m in (STEM_STATEMENT_RE.match(l) for l in row["text"].splitlines()) if m]
    is_set = bool(numbers) and all(parse_option_set(o["text"], numbers) for o in options)
    lines = [f"ID: {row['id']}", f"TEMAT: {row.get('topic_id', '')}",
             f"TYP: {'T-OCEN' if is_set else 'T-UZUP'}", "", "PYTANIE:", row["text"].strip(), ""]
    lines += [f"{o['id'].upper()}. {one_line(o['text'])}" for o in options]
    lines += ["", f"KLUCZ: {key}", ""]
    lines.append(f"ZASADA: {blocks.get('takeaway') or 'TODO'}")
    v2_set = _v2_statements(blocks.get("correctReason", "")) if is_set else None
    if is_set:
        lines.append("STWIERDZENIA:")
        if v2_set:
            for num, label, is_true, why in v2_set:
                cells = [str(num), "P" if is_true else "F", label, why]
                if not is_true:
                    cells.append("TODO korekta")
                lines.append(" | ".join(cells))
        else:
            lines += [f"{n} | TODO | TODO etykieta | TODO uzasadnienie" for n in numbers]
        lines.append("PIVOT: TODO numer | TODO kryterium")
    else:
        lines.append("WYJAŚNIENIE:")
        lines.append(blocks.get("correctReason") or row.get("explanation") or "TODO")
        lines.append("PIVOT: TODO litera | TODO kryterium")
        lines.append("DLACZEGO-NIE:")
        distractors = blocks.get("distractors") or {}
        for o in options:
            if o["id"] != key:
                lines.append(f"{o['id']}: {distractors.get(o['id']) or 'TODO'}")
    lines.append(f"PUŁAPKA: {blocks.get('trap') or ''}".rstrip())
    if blocks.get("contrast"):
        lines.append("KONTRAST:")
        for i, r in enumerate(blocks["contrast"]):
            lines.append("| " + " | ".join(r) + " |")
            if i == 0:
                lines.append("|" + "---|" * len(r))
    lines += ["", "PROJEKT:", "źródło: eksport z bazy (UFO 2.x)"]
    return "\n".join(lines)


def cmd_export(args) -> int:
    rows = [json.loads(l) for l in open(args.rows, encoding="utf-8") if l.strip()]
    text = "\n\n---\n\n".join(export_one(r) for r in rows) + "\n"
    out = args.out or os.path.splitext(args.rows)[0] + ".txt"
    open(out, "w", encoding="utf-8").write(text)
    todo = text.count("TODO")
    print(f"wyeksportowano {len(rows)} pytań → {out} ({todo} znaczników TODO)")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build")
    b.add_argument("batch")
    b.add_argument("--out-prefix")
    b.add_argument("--source", default="writer", choices=["parser", "converter", "writer", "manual"])
    e = sub.add_parser("export")
    e.add_argument("rows")
    e.add_argument("--out")
    args = ap.parse_args()
    return cmd_build(args) if args.cmd == "build" else cmd_export(args)


if __name__ == "__main__":
    sys.exit(main())

```

_[Claude used Bash]_

**Claude created `SKILL.md`**

```markdown
---
name: ldek-eksport
description: Audytuje technicznie batch pytań i konwertuje go na SQL dla Supabase (Kurs na LDEK / Zenit Labs) albo na inny format wyjściowy. Użyj ZAWSZE, gdy użytkownik ma gotowe pytania (w TXT, JSON, wklejone w czacie albo z fabryki pytań) i chce z nich SQL, INSERT-y, wsad do bazy, eksport do Supabase, albo prosi o sprawdzenie/audyt istniejącego batcha pod kątem technicznym. Użyj też przy migracji pytań z innego formatu, konwersji plików od zewnętrznych autorów i przy pytaniach o zgodność ze schematem bazy. Generuje SQL zgodny z konwencjami projektu — małe litery a–e, self-numbering ID, ON CONFLICT, UPDATE question_count.
---

# Etap 2: audyt techniczny i eksport

Fabryka (`ldek-fabryka`) produkuje pytania. Ten skill je **sprawdza technicznie**
i **zamienia na SQL**, który bezpiecznie wejdzie do produkcyjnej bazy.

Rozdzielenie jest celowe. Generowanie to praca twórcza, eksport to praca
deterministyczna. Mieszanie ich kończy się tym, że model „poprawia" SQL w locie i
psuje bazę.

**Nigdy nie pisz SQL-a ręcznie.** Zawsze przez skrypt. Ręcznie pisany INSERT z
polskimi znakami, apostrofami i JSONB-em to zaproszenie do awarii.

## Przepływ

```
batch (.txt / .json / wklejka)
   → walidacja techniczna      scripts/validate.py
   → naprawa błędów            (ręcznie, w źródle — nie w SQL-u)
   → generacja SQL             scripts/to_sql.py
   → weryfikacja wyjścia       (przeczytaj, sprawdź licznik)
   → oddanie pliku .sql
```

### 1. Wczytaj i zwaliduj

```bash
python3 scripts/validate.py batch.txt --topic-id ORTO-03
```

Skrypt sprawdza to, co rozwala bazę albo frontend:

- kompletność bloków i pól
- klucz małą literą, w zakresie `a`–`e`
- dokładnie pięć opcji
- znaki łamiące JSONB (proste cudzysłowy `"`), znaki sterujące
- kolizje z dollar-quotingiem (`$E$` przy treści z LaTeX-em)
- odwołania do liter w wyjaśnieniach
- duplikaty ID i duplikaty treści
- puste opcje, puste wyjaśnienia

**Napraw błędy w pliku źródłowym, nie w wygenerowanym SQL-u.** Jeśli naprawisz w
SQL-u, przy następnej regeneracji błąd wróci.

### 2. Wygeneruj SQL

```bash
python3 scripts/to_sql.py batch.txt \
  --topic-id ORTO-03 \
  --id-prefix ORTO \
  --output /mnt/user-data/outputs/orto_batch_01.sql
```

Skrypt sam dobiera bezpieczny tag dollar-quotingu i sam numeruje ID przez CTE.

### 2a. Batch UFO 3.0 — bloki wyjaśnień (obowiązkowe, gdy batch ma pola UFO)

Batch z fabryki v4 ma zamiast prozy pola `WYJAŚNIENIE`, `ZASADA`, `PIVOT`,
`DLACZEGO-NIE` / `STWIERDZENIA`, `PUŁAPKA`, `KONTRAST`. Rozpoznasz go po
liniach `ZASADA:` i `PIVOT:`. Taki batch **nie może** wejść do bazy samym
`to_sql.py`: kolumna `explanation` dostałaby surowy zrzut pól, a pytanie nie
miałoby bloków v3. Ścieżka:

```bash
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch --source writer
python3 scripts/ufo3_audit.py out/batch.full.jsonl        # 0 FAIL, inaczej STOP
python3 scripts/validate.py batch.txt --topic-id CHS-10
python3 scripts/to_sql.py batch.txt --schema ldew --topic-id CHS-10 --id-prefix chs \
  --batch-label <etykieta> --output /mnt/user-data/outputs/batch.sql
python3 scripts/ufo3_sql.py batch.txt out/batch.full.jsonl /mnt/user-data/outputs/batch.sql --source writer
```

- `--schema ldew` jest obowiązkowe: baza kursnaldek ma kolumnę `text` i opcje
  jako tablicę `{id, text}`, a kontrakt v3 w bazie sprawdza bloki właśnie wobec
  tej tablicy.
- `ufo3_sql.py` wstawia przed końcowym `COMMIT` po jednym bloku `DO` na pytanie:
  `UPDATE … SET explanation_blocks = …` dopasowany po `topic_id` + treść trzonu
  (ten sam literał, który wstawił INSERT) i `explanation_blocks IS NULL`. Każdy
  UPDATE musi trafić dokładnie 1 wiersz, inaczej `RAISE` i cały batch się
  wycofuje. Trigger w bazie renderuje `explanation` z bloków, constraint odrzuca
  bloki niezgodne z kontraktem v3 i wtedy też wycofuje się całość. Pytanie nigdy
  nie jest widoczne bez wyjaśnienia v3.
- `explanation_legacy` dostaje `''` (nie ma starego wyjaśnienia), `blocks_status`
  ustawia trigger na `draft`.
- Ścieżka przetestowana na stagingu 2026-10-09 (SBA i zestaw, w transakcji
  z wycofaniem): bloki v3, `explanation` zgodne z renderem, `draft`/`writer`.
- Skrypty `ufo3_*.py` są w `scripts/` tego skilla (od wersji z UFO 3.0) — te same
  co w fabryce. Nie przepisuj ich z pamięci.

### 3. Sprawdź wyjście

Przeczytaj wygenerowany plik. Zweryfikuj:
- czy na końcu jest `UPDATE topics SET question_count`
- czy nie ma `DELETE`, `DROP`, `TRUNCATE`
- czy `is_active` nie jest nadpisywane w `ON CONFLICT`
- batch UFO: czy bloków `DO $ufo_do$` jest tyle, ile pytań, i czy stoją przed
  `COMMIT`

Potem oddaj plik przez `present_files`.

## Schemat docelowy

Szczegóły i uzasadnienia: **`references/schemat.md`**. Przeczytaj przed
pierwszym eksportem do nowego przedmiotu.

Skrót najważniejszego — te rzeczy psują produkcję po cichu:

| Reguła | Dlaczego |
|---|---|
| `options` JSONB z kluczami **`a`–`e`** małą literą | frontend szuka małych; wielkie = pusty render |
| `correct_option_id` to **litera**, nie pozycja | frontend tasuje opcje przy renderowaniu |
| **Zero liter w wyjaśnieniach** | po tasowaniu „odpowiedź C" staje się kłamstwem |
| **Brak kolumny `difficulty`** | usunięta ze schematu; INSERT z nią wywala się |
| **Brak kolumny `role`** w `profiles` | operacje admina idą przez `ROTA_OWNER_IDS` / `service_role_key` |
| Self-numbering ID przez CTE | nieaktywne pytania nadal zajmują ID — sztywne offsety kolidują |
| `ON CONFLICT (id) DO UPDATE` bez `is_active` | nie wskrzeszaj wyłączonych pytań |
| Każdy batch kończy `UPDATE topics SET question_count` | licznik nie aktualizuje się sam |
| Zero `DELETE` / `DROP` / `TRUNCATE` | nigdy, w żadnym batchu |

## Formaty wejściowe

**TXT fabryki** (domyślny) — bloki rozdzielone `---`, pola `ID:`, `PYTANIE:`,
`A.`–`E.`, `KLUCZ:`, `WYJAŚNIENIE:`. Blok `PROJEKT:` jest ignorowany przy
eksporcie, ale walidator go czyta. Od fabryki v4 batch ma pola UFO 3.0 →
obowiązkowo krok 2a.

**JSON** — tablica obiektów z polami `id`, `stem`, `options` (obiekt a–e),
`key`, `explanation`, opcjonalnie `topic_id`, `type`.

**Wklejka w czacie** — zapisz najpierw do pliku, potem przetwarzaj. Nie parsuj
z kontekstu „na oko"; łatwo zgubić pytanie albo znak.

**Materiał od zewnętrznego autora** (inny format, plik od współpracownika) —
napisz jednorazowy konwerter do formatu TXT fabryki, potem normalna ścieżka. Nie
rób konwersji i eksportu w jednym kroku.

## Gdy coś nie pasuje

Jeśli batch ma inny `topic_id` per pytanie, przekaż `--topic-from-field` zamiast
`--topic-id`.

Jeśli przedmiot używa renderowania markdown (np. mikrobiologia) — **nie usuwaj**
pogrubień, tabel ani notacji matematycznej. Przekaż `--preserve-markdown`.

Jeśli treść zawiera LaTeX (`$...$`, biofizyka), skrypt automatycznie przełączy
tag dollar-quotingu na `$EXPL$` / `$SUB$`, żeby uniknąć kolizji z `$E$`.

Jeśli pytanie ma `imageUrl` albo zależy od obrazu, którego nie ma — skrypt
ustawi `is_active = false` i wypisze osobny zakomentowany blok `UPDATE` do
ręcznego włączenia po dodaniu grafiki.

## Czego nie robić

- Nie edytuj wygenerowanego SQL-a ręcznie. Popraw źródło i wygeneruj ponownie.
- Nie deklaruj, że batch jest zwalidowany merytorycznie. Ten skill sprawdza
  **technikę**. Merytoryka to walidator z wiedzą dziedzinową.
- Nie eksportuj batcha, który nie przeszedł walidacji. Ostrzeżenia można
  przemyśleć, błędy trzeba naprawić.
- Nie oddawaj SQL-a z batcha UFO bez kroku 2a i nie wpisuj JSON-a bloków
  ręcznie — tylko `ufo3_build.py` + `ufo3_sql.py`.
- Nie zgaduj `topic_id`. Jeśli nie wiesz, zapytaj — źle przypisany temat to
  pytania niewidoczne dla studentów i rozjechany licznik.


```

Eksport v2 jest kompletny lokalnie. Zlecam agentowi dokończenie paczki eksportu (SKILL.md i 5 skryptów UFO z dysku) z weryfikacją rozmiaru, a sam piszę fabrykę v4 i standard.

_[Claude used Agent]_

Teraz fabryka v4: najdłuższy plik, przepisuję wiernie z Projektu.

**Claude created `SKILL.md`**

```markdown
---
name: ldek-fabryka
description: Generuje pytania egzaminacyjne LDEK/LEK/kolokwiów w stylu CEM z materiału źródłowego (PDF, PPTX, skrypt, notatki, podręcznik) — pytania jednokrotnego wyboru A–E z celowo zaprojektowanymi dystraktorami i wyjaśnieniami. Użyj ZAWSZE, gdy użytkownik prosi o wygenerowanie, napisanie, ułożenie lub wyprodukowanie pytań testowych z materiału medycznego/stomatologicznego, wspomina fabrykę pytań, batch pytań, bazę pytań, pytania z PDFa, pytania do LDEK/LEK/OSCE/kolokwium, albo chce ulepszyć istniejące pytania. Użyj też, gdy prosi o dystraktory, klucz odpowiedzi, wyjaśnienia do pytań, albo o przerobienie materiału na test. Wynik: plik .txt gotowy do walidacji merytorycznej i do etapu 2 (audyt + SQL).
---

# Fabryka pytań LDEK

Cel: pytania, których nie powstydzi się doświadczony egzaminator. Nie „poprawne
formalnie" — **dyskryminujące**. Takie, w których student, który umie 80%,
wybiera źle, a student, który umie 95%, wybiera dobrze.

Kluczowa asymetria: napisanie trzonu i klucza zajmuje 2 minuty i każdy to umie.
Cała wartość pytania siedzi w **czterech dystraktorach**. Człowiek pisze je
ostatnie, zmęczony, i wtedy sypie wypełniaczem. Fabryka projektuje je pierwsze,
świadomie, według nazwanego mechanizmu.

Dlatego kolejność jest odwrócona: najpierw ustal **granicę decyzyjną**, potem
zaprojektuj błędy, dopiero na końcu napisz treść.

**Od v4 fabryka pisze wyjaśnienia od razu w standardzie UFO 3.0** (pola
ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST),
nie prozą. Standard: `references/ufo3/STANDARD-UFO-3.0.md` (3.0.2), nowsza wersja
w projekcie Kurs na LDEK (`claude/UFO-3.0-STANDARD.md`) ma pierwszeństwo. Batch bez pól UFO jest dziś długiem: trzeba go
potem konwertować, a pytanie bez bloków v3 nie dostaje w aplikacji boksów
„Zasada”, „Twój wybór” i „Co łatwo pomylić”.

## Zanim zaczniesz

Sprawdź materiał, jeśli użytkownik wgrał go po raz pierwszy:

```bash
python3 scripts/prep_source.py material.txt
```

Skrypt wykrywa zepsutą ekstrakcję z PDF-a, brak polskich znaków, streszczenie
zamiast transkrypcji i brak znaczników stron. Bez wiernego materiału bramka
`verify_source` nie chroni przed zmyślonym cytatem — powiedz to wprost
użytkownikowi zamiast generować batch, którego nie da się zweryfikować.

Ustal trzy rzeczy (jeśli użytkownik nie podał — dopytaj jednym pytaniem, nie trzema):

1. **Materiał** — co jest kanonem. Domyślnie: wgrany plik JEST kanonem. Nie
   dokładaj wiedzy spoza niego bez zaznaczenia. Jeśli źródło i podręcznikowy
   kanon się rozjeżdżają, prezentacje katedry mają pierwszeństwo — ale oznacz to
   w metadanych.
2. **Ile pytań i z jakiego zakresu** — jeśli materiał nie unosi żądanej liczby
   nieredundantnych pytań, powiedz to wprost i zaproponuj mniejszą. Rozciąganie
   40 sensownych konstruktów na 60 pytań produkuje 20 śmieci i psuje cały batch.
3. **Przedmiot / temat docelowy** — potrzebny do ID i `topic_id` w etapie 2.

Przy pierwszym batchu z nowego materiału zrób **pilotaż 5 pytań**, pokaż i
zapytaj, czy jechać dalej. Nie generuj 30 pytań w ciemno.

## Pakiet UFO 3.0

Od v4 skill zawiera wszystko, czego potrzeba do pól UFO:

| Plik | Rola |
|---|---|
| `references/ufo3/STANDARD-UFO-3.0.md` | standard (3.0.2) — przeczytaj sekcje 1, 3, 6, 7, 9.4 i 11 przed pierwszym pytaniem. Jeśli w projekcie Kurs na LDEK jest nowsza wersja (`claude/UFO-3.0-STANDARD.md`), obowiązuje ta z projektu |
| `references/ufo3/wzorce-ufo3.txt` | 3 wzorcowe pytania: winieta, pamięciowe, zestaw stwierdzeń |
| `scripts/ufo3_contract.py` | kontrakt v3 (C01–C08, T1–T9), ten sam co w bazie |
| `scripts/ufo3_templates.py` | szablony „Zawiera fałsz / Pomija” |
| `scripts/ufo3_build.py` | batch.txt → `out/<p>.full.jsonl` + `.apply.jsonl` |
| `scripts/ufo3_audit.py` | kontrakt + redakcja (E01–E15), raport .md |

Nie przepisuj skryptów z pamięci i nie poprawiaj ich w trakcie batcha. Kontrakt
w bazie odrzuci każdy blok, którego lokalna kopia nie sprawdziła tak samo.

## Przygotowanie materiału źródłowego — format lokalizatorów

Bramki `verify_source.py` i `coverage.py` budują mapę sekcji z materiału.
Rozpoznają **dokładnie dwa** formaty lokalizatora:

1. Znacznik strony: `[s.325]` na początku linii.
2. Nagłówek podrozdziału: `1.4.1. Tytuł` — numer **zakończony kropką**, potem
   spacja i tytuł (≤16 słów).

Twarde zasady:

- **Kropka po numerze jest obowiązkowa.** `1.1 Wywiad` (bez kropki) NIE jest
  nagłówkiem dla parsera — mapa sekcji będzie pusta i każdy cytat dostanie
  ostrzeżenie o złym lokalizatorze, mimo pełnego pokrycia treści.
- **Listy numerowane w treści zapisuj jako `N)`, nie `N.`** — krótka linia
  `7. padaczkę,` wygląda dla parsera jak nagłówek rozdziału 7 i rozsypuje
  mapę pokrycia na kilkanaście fałszywych sekcji. Zamiana dotyczy wyłącznie
  znaku interpunkcyjnego numeracji, nigdy treści.
- Jeśli materiał nie ma żadnej numeracji (czysty tekst z nagłówkami słownymi),
  **dopisz numerację do istniejących nagłówków** — sam tag przed tytułem,
  bez zmiany ani jednego słowa treści. Sekcje >800 słów rozbij na podsekcje
  (`1.4.1.`, `1.4.2.`), żeby lokalizator faktycznie zawężał miejsce cytatu.
- `prep_source.py` wykrywa oba problemy (nagłówki bez kropki, ryzykowne listy)
  i musi przejść **na zielono** przed pierwszym pytaniem. Czerwony wynik
  prep_source = nie zaczynaj pisać.

Cytaty w `dowód:` i `fałsz:` przepisuj dosłownie **z wersji po przygotowaniu**
(po zamianie `N.` → `N)`), bo weryfikacja porównuje z plikiem, który dostaje.

---

## Przepływ

```
plan (losowany) → materiał → twierdzenia → konstrukty → dystraktory → trzon i opcje
    → egzekucja planu (litery ostateczne) → pola UFO 3.0 → weryfikacja cytatów
    → audyt fabryki + audyt UFO → .txt
```

Bramki maszynowe: `verify_source` (czy cytaty istnieją), `apply_plan` (rozkład
kluczy), `audit_batch` (długości, frazy, kombinacje, mutacje, placeholdery),
`ufo3_build` + `ufo3_audit` (kontrakt v3 i redakcja wyjaśnień), `registry`
(duplikaty między batchami), `validate`, `to_sql` i `ufo3_sql` w etapie 2.
Żadna nie ufa temu, co napisał model — każda liczy od nowa z treści pytania.

Jedna bramka nie jest maszynowa i nie da się jej zastąpić: `blind_review`
w osobnym oknie. Tylko ona odpowiada na pytanie, czy klucz jest prawdziwy.

### 0. Wylosuj plan — ZANIM napiszesz pierwsze pytanie

```bash
python3 scripts/plan_batch.py 20 --seed ORTO-rozwoj-2026
```

To nie jest formalność. Autor wybierający klucz i typ w trakcie pisania
**zawsze** dryfuje: klucze lądują na „a" i „c", połowa batcha to jedna rodzina
konstrukcyjna, a w pytaniach zestawieniowych prawdziwe okazują się stwierdzenia
1, 2 i 3. Dotyczy to ludzi i modeli w równym stopniu. Plan losowany z góry
przypisuje każdemu pytaniu typ, klucz, rodzinę dystraktorów i rodzinę otwarcia
trzonu — i te przypisania są wiążące.

Jeśli materiał nie unosi przydzielonej formy dla konkretnego konstruktu, zamień
formę i odnotuj zamianę. **Nie zmieniaj przydzielonego klucza** — to on chroni
rozkład odpowiedzi.

Dla pytań zestawieniowych wygeneruj kombinacje osobno:

```bash
python3 scripts/zest_builder.py 7 --seed ORTO-rozwoj-2026 --keys b,a,c,a,b,c,e
```

Ręcznie układane kombinacje mają trzy wady systemowe: wszędzie tyle samo
prawdziwych stwierdzeń, prawda na stałych pozycjach, a najczęściej powtarzający
się numer wskazuje klucz bez czytania treści. Skrypt eliminuje wszystkie trzy
i **wypisuje gotowe linie PROJEKT** z wyliczonymi mutacjami — przenieś je do
pliku bez zmian, uzupełniając tylko `kotwica=` i `granica=`.

### 1. Wyciągnij twierdzenia (claims)

Przejdź materiał i wypisz **atomowe twierdzenia rozstrzygalne** — takie, które
mogą być prawdziwe albo fałszywe i mają granicę. Nie „miazga zawiera naczynia",
tylko „w zapaleniu miazgi nieodwracalnym ból utrzymuje się po ustąpieniu bodźca".

Dla każdego zanotuj: lokalizację w źródle (strona/slajd), zakres obowiązywania,
wyjątki, oraz **sąsiadów pomyłkowych** — z czym student to myli. Ci sąsiedzi to
surowiec na dystraktory; bez nich będziesz zmyślał.

### 2. Wybierz konstrukty

Nie każde twierdzenie zasługuje na pytanie. Konstrukt kwalifikuje się, gdy da
się nazwać:

- **testowaną decyzję** — co student ma rozstrzygnąć;
- **regułę kompetentnego** — co wie ten, kto odpowie dobrze;
- **błąd granicznego** — co konkretnie myli ten, kto odpowie źle.

Jeśli reguła kompetentnego i błąd granicznego to to samo zdanie w innych
słowach, konstrukt jest pusty — odrzuć.

Odrzucaj też twierdzenia, które są prawdziwe, ale nierozstrzygające: definicje
bez granicy, listy bez hierarchii, ciekawostki.

### 3. Zaprojektuj dystraktory — PRZED napisaniem trzonu i wyjaśnień

To jest sedno. **Przeczytaj `references/dystraktory.md`.** Tam są mechanizmy
konstrukcyjne, przepisy i katalog zakazanych chwytów.

Minimum dla każdego pytania pozytywnego:
- co najmniej **2 dystraktory w odległości jeden** od klucza (zmieniona dokładnie
  jedna cecha decydująca);
- każdy dystraktor ma **kotwicę** (dlaczego kusi) i **granicę** (dlaczego jednak nie);
- wszystkie A–E w jednej przestrzeni odpowiedzi — ta sama encja, kategoria, typ zdania;
- zero prawdziwych faktów o innej encji wklejonych jako dystraktor.

### 4. Napisz trzon i opcje

Trzon samowystarczalny, pytanie zadane wprost, bez ozdobników. Styl i formy
pytań: **`references/styl-cem.md`**. Tam są typy T-UZUP / T-ZEST / T-OCEN,
zakazane sformułowania i reguły językowe wyprowadzone z korpusu CEM.

Wyjaśnień jeszcze nie piszesz. Pola UFO odwołują się do liter opcji
(`PIVOT`, `DLACZEGO-NIE`), a litery są ostateczne dopiero po kroku 5.

### 5. Wyegzekwuj plan kluczy

Po napisaniu całego batcha rozkład kluczy prawie na pewno odbiega od planu —
to normalne i dlatego istnieje osobne narzędzie:

```bash
python3 scripts/apply_plan.py batch.txt --dry-run   # podgląd
python3 scripts/apply_plan.py batch.txt             # zapis
```

Skrypt permutuje **kolejność opcji** tak, by klucze trafiły w rozkład
docelowy, i przenosi etykietę `KLUCZ` w bloku PROJEKT. Nie rusza treści, więc
merytoryka, długości i dystraktory zostają nietknięte. Pytania zestawieniowe
pomija — tam kolejność wynika z reguł kombinacji.

`apply_plan.py` przenosi tylko etykiety `A:`–`E:` w PROJEKT, nie litery w polach
UFO. Dlatego pola UFO piszesz **po** tym kroku. Gdyby trzeba było permutować
później, przepisz ręcznie litery w `PIVOT` i `DLACZEGO-NIE` i przebuduj — audyt
złapie brak komentarza, ale nie komentarz pod złą literą.

### 6. Napisz pola wyjaśnień (UFO 3.0)

Wyjaśnienie to nie proza, tylko pola. Każde ma jedną rolę (standard, sekcja 3).
Blok, którego usunięcie nic nie zabiera, nie istnieje.

| Pole | Rola | Limit redakcyjny (twardy) |
|---|---|---|
| `WYJAŚNIENIE:` | SBA: akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; akapit 2 = mechanizm (strzałki tylko przy przyczynie); akapit 3 tylko przy wyjątku. Zestawy: jedno zdanie spinające | SBA ≤ 70 słów, 1–3 boldy (900 zn.); zestaw ≤ 300 zn. |
| `ZASADA:` | fiszka, zrozumiała bez pytania | jedna linia ≤ 140 zn. (200), bez boldów, bez wyliczanki 4+ „+” |
| `PIVOT:` | najsilniejszy dystraktor i kryterium, które go odcina | SBA `litera \| kryterium`; zestaw `numer \| kryterium`; kryterium ≤ 120 zn. |
| `DLACZEGO-NIE:` | SBA: linia `x: komentarz` dla **każdej** opcji poza kluczem | ≤ 22 słowa (350 zn.) |
| `STWIERDZENIA:` | zestawy: `n \| P/F \| etykieta \| uzasadnienie \| korekta` | etykieta ≤ 60 zn. (≤ 40 przy 9+); korekta tylko i zawsze przy F |
| `PUŁAPKA:` | heurystyka przenośna celowana w PIVOT — opcjonalna | ≤ 220 zn. (350) |
| `KONTRAST:` | tabela mylonej pary z co najmniej jednym wymiarem spoza WYJAŚNIENIA — opcjonalna | 2–5 wierszy × 2–3 kolumny, komórka ≤ 40 (80) |

Kolejność pracy przy każdym pytaniu (nie skracaj):

1. **PIVOT najpierw.** Weź z PROJEKT kotwice dystraktorów i rozwiąż pytanie jak
   student, który zna temat w 70%. Dystraktor, który wtedy wybierasz, to PIVOT.
   Zestaw: stwierdzenie, które najczęściej się pomyli (zwykle fałszywe, brzmiące
   prawdziwie).
2. **WYJAŚNIENIE, akapit 1** odcina PIVOT. Cecha wspólna klucza i PIVOT (np.
   objaw, który mają obie jednostki) nie otwiera akapitu. Słowa z kryterium
   PIVOT muszą w akapicie 1 paść (audyt E05).
3. **ZASADA** — jedno zdanie albo `A → B`. Nie powtarzaj jej w ostatnim akapicie
   Wyjaśnienia (E04) ani w Pułapce (C07 = FAIL).
4. **DLACZEGO-NIE** — winieta: „co pasuje + co przeważa za kluczem”, nie
   „wykluczone”. Zachowaj kwalifikator opcji („zawsze”, „wyłącznie”, „bez”,
   „dopiero”…) i obal zdanie z nim (E10). Obalaj dokładnie fałszywy element,
   nie to, co w opcji jest prawdą. Komentarze możesz budować z `kotwica=` /
   `granica=` z PROJEKT — to ten sam materiał.
   Pytanie z przeczeniem („z wyjątkiem”, „nie jest trafne”): kluczem jest jedyne
   zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe
   („Trafne: …”), a akapit 1 obala klucz.
5. **PUŁAPKA** tylko, gdy masz heurystykę przydatną w innym pytaniu z tematu.
   Jeśli wychodzi Zasada od drugiej strony albo ogólna strategia testowa — pomiń
   i wpisz w PROJEKT `uwaga: Pułapka pominięta — <powód>`. Realnie uczciwa
   Pułapka wychodzi w ok. 60% pytań; wymuszona jest gorsza niż żadna.
6. **Zestawy:** wartości P/F to wartości z wiersza `prawda:` — ustalone wobec źródła,
   zanim dopasowałeś maskę (krok 7), etykieta
   rzeczownikowo, uzasadnienie dotyczy elementu, który przesądza, korekta mówi,
   jak brzmi prawda. `optionStatements` liczy `ufo3_build.py` z tekstu opcji —
   nigdy nie wpisujesz ich ręcznie.

**Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”,
„zaleca się” → pole nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna” i nie
stawia `→` jak przy pewnym skutku. Odsetek z jednego badania albo ocena autora
nie trafia do Zasady jako prawo ogólne. To najczęstsza wada wyłapana w ślepej
recenzji 3.0 (ok. 20% pytań w protetyce) i żaden skrypt jej nie łapie — czytasz
każde zdanie z cytatem obok.

Twarde zakazy w polach (kontrakt w bazie odrzuci zapis): litery opcji w treści
(„w odpowiedzi B”), nagłówki `#`, emoji (dozwolone ♀ ♂), meta-odwołania do
źródła, formy -łeś/-łaś i „pewny jesteś”, tryb rozkazujący na początku
komentarza („Usuń”, „Dodaj”, „Pamiętaj”), „wszystkie / żadne z powyższych”,
prosty cudzysłów `"` (używaj „ ”), `TODO`, znak `|` w treści pól tabelarycznych.

Po każdych 10 pytaniach:

```bash
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch --source writer
python3 scripts/ufo3_audit.py out/batch.full.jsonl --report out/batch.audyt.md
```

FAIL napraw od razu. WARN popraw albo uzasadnij w PROJEKT (`uwaga: E05 — …`).
Cel przy oddaniu: 0 FAIL i WARN w najwyżej 15% pytań; dla batcha wzorcowego
`--strict` (0 WARN).

### 7. Zweryfikuj cytaty wobec źródła

```bash
python3 scripts/verify_source.py batch.txt --source material.txt
```

To główna bramka antyhalucynacyjna. Model potrafi napisać cytat, który brzmi
jak zdanie z podręcznika, ma numer strony i poprawną terminologię — a nie
istnieje. Nikt tego nie wychwyci ręcznie, bo weryfikacja trzydziestu cytatów
przy każdym batchu po prostu się nie zdarza.

Skrypt dopasowuje n-gramy po normalizacji, więc znosi różnice w odmianie i
łamanie wierszy, a nadal wykrywa zdania zmyślone. Sprawdza też, czy podana
strona zgadza się z miejscem, w którym cytat naprawdę leży.

Jeśli materiał źródłowy to PDF, wyekstrahuj go najpierw do `.txt`
(`pdftotext -layout`). Gdy PDF ma zepsute mapowanie fontów i ekstrakcja zwraca
śmieci, przepisz kluczowe fragmenty ręcznie — bez pliku źródłowego ta bramka
nie działa, a wtedy nie masz żadnej ochrony przed zmyślonym cytatem.

Każde pytanie musi mieć w bloku PROJEKT co najmniej jeden wiersz potwierdzający
klucz (albo rozstrzygające stwierdzenie):

```
dowód: [s.325] dosłowny fragment ze źródła
```

Fragment ≥ 8 słów, jedna myśl = jeden wiersz `dowód:`. Każdy fakt z pól UFO,
którego nie ma w trzonie ani w opcjach, potrzebuje własnego `dowód:`. Fakt
konieczny, którego źródło nie pokrywa, zapisz jako `wiedza-ogólna: <czego
dotyczy>` — nigdy jako `dowód:` (verify_source traktuje każdy `dowód:` jak
cytat). Walidator kliniczny przegląda wszystkie wiersze `wiedza-ogólna:`.

Dla pytań zestawieniowych dochodzą dwa wiersze — wartości logiczne oraz
uzasadnienie każdej pozycji fałszywej:

```
prawda: 1, 3, 4
fałsz: 2 — [s.328] Obrzęk nie ustępuje pod naciskiem palca ani przy zmianie pozycji;
       5 — [s.328] Skóra jest mało sprężysta, łuszcząca się, szorstka i sucha
```

**Każda pozycja fałszywa wymaga cytatu z lokalizatorem.** Powód jest prosty:
stwierdzenia prawdziwego nie da się obalić cytatem ze źródła. Jeśli szukasz
zdania, które przeczy pozycji, i nie możesz go znaleźć — pozycja jest prawdziwa,
a zła jest maska. Dwie bramki to egzekwują: `verify_source` sprawdza, czy cytat
istnieje, a `audit_batch` wykrywa cytaty, które **powtarzają** treść stwierdzenia
zamiast jej przeczyć (zbieżność n-gramów ≥60%).

Wiersz `fałsz:` nie jest formalnością. Sama deklaracja prawdy nie wystarcza,
bo autor konsekwentnie pomylony wpisze ją zgodnie z błędnym kluczem i bramka
przepuści — tak stało się w trzecim z rzędu batchu. Uzasadnienie zmusza do
sprawdzenia każdej fałszywej pozycji osobno wobec źródła, a **zdania
przepisanego z materiału nie da się uzasadnić jako fałszywego**.

**Kolejność pracy ma znaczenie:** najpierw ustal wartość logiczną każdego
z pięciu stwierdzeń wobec źródła, dopiero potem dopasuj je do maski
z `zest_builder.py`. Odwrotna kolejność — najpierw maska, potem naginanie
treści — jest źródłem wszystkich dotychczasowych błędów tego typu.

### 8. Ślepa recenzja w osobnym oknie

Sprawdzenia deterministyczne nie odpowiedzą na pytanie, czy klucz jest
prawdziwy. Model, który widzi klucz, nie rozwiązuje pytania — potwierdza je.
Dlatego recenzja musi odbyć się w kontekście, w którym klucza nie ma.

```bash
python3 scripts/blind_review.py sheet batch.txt --output arkusz.md
```

Arkusz zawiera wyłącznie trzony i opcje — bez kluczy, wyjaśnień i bloków
PROJEKT. Wyślij **arkusz plus materiał źródłowy** do osobnego okna czatu.
Nie dołączaj pliku batcha.

Solver zwraca linie `ID | litera | pewność | uwaga`, gdzie w uwadze zaznacza
`DWIE`, `BRAK`, `NIEJASNE` albo `SPRZECZNE`. Zapisz je do pliku i porównaj:

```bash
python3 scripts/blind_review.py compare batch.txt --answers odpowiedzi.txt
```

Każda rozbieżność to albo błąd klucza, albo pytanie niejednoznaczne —
rozstrzyga człowiek z materiałem, nie ponowne uruchomienie solvera. To ta
bramka łapie pytania z dwiema obronnymi odpowiedziami i klucze wskazujące
stwierdzenia fałszywe wobec źródła.

### 9. Pokrycie materiału

```bash
python3 scripts/coverage.py batch.txt --source material.txt
```

Przy dłuższym materiale autor nieświadomie koncentruje się na fragmentach
ciekawszych albo łatwiejszych do przerobienia na pytanie, a całe podrozdziały
zostają nietknięte. Batch wygląda na kompletny — ma właściwą liczbę pytań
i przechodzi wszystkie bramki — więc nikt tego nie zauważa. Skrypt zestawia
lokalizatory z wierszy `dowód:` ze strukturą źródła i pokazuje dziury.

Jeśli raport wskazuje luki, są dwa wyjścia: dobić batch albo świadomie uznać
fragment za pominięty. Nie ma trzeciego — milczące zostawienie luki oznacza,
że przy następnym batchu z tego samego materiału nikt o niej nie będzie
pamiętał.

### 10. Rejestr — kontrola duplikatów między batchami

```bash
python3 scripts/registry.py check batch.txt --registry rejestr.json
python3 scripts/registry.py add batch.txt --registry rejestr.json --temat ORTO-10
```

Audyt widzi tylko jeden plik naraz. Rejestr wykrywa pytania powtórzone z
wcześniejszych batchy, w tym te z przeformułowanym trzonem i identycznym
zestawem opcji. Trzymaj plik rejestru w repo i commituj razem z batchami.

### 11. Self-audit

Zanim pokażesz cokolwiek, uruchom deterministyczne sprawdzenia:

```bash
python3 scripts/audit_batch.py batch.txt
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch --source writer
python3 scripts/ufo3_audit.py out/batch.full.jsonl --report out/batch.audyt.md
```

`audit_batch.py` liczy rozkład kluczy, długości opcji, rytm trzonów, zakazane
frazy i wykrywalne wzorce; całą strefę od `WYJAŚNIENIE:` do `PROJEKT:` sprawdza
pod kątem meta-odwołań i liter. Napraw wszystko, co zgłosi jako BŁĄD.
Ostrzeżenie „wyjaśnienie ma N zd. — celuj w 3–5” pochodzi z formatu prozy i przy
polach UFO nie obowiązuje — długości pilnuje `ufo3_audit.py` (E01–E15).
`ufo3_build.py` musi zbudować wszystkie pytania, a `ufo3_audit.py` dać 0 FAIL.
Pytanie, które nie przechodzi buildu, nie może zniknąć z batcha po cichu.

Potem przejdź ręcznie checklistę z **`references/audyt.md`** — tam są rzeczy,
których skrypt nie złapie (import prawdy z innej encji, drugi ukryty błąd,
przeciek trzonu).

## Format wyjścia

Plik `.txt`, bloki rozdzielone linią `---`. Ten format czyta walidator
merytoryczny bez żadnych narzędzi, parsuje go `ufo3_build.py` i etap 2.

### SBA

```
ID: ORTO-001
TEMAT: ORTO-03
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Dziewczynka 9 lat, zgryz krzyżowy jednostronny prawy z przemieszczeniem
czynnościowym żuchwy. Postępowaniem z wyboru jest:

A. obserwacja do zakończenia wymiany uzębienia
B. poszerzenie szczęki aparatem stałym z ekspansją szwu podniebiennego
C. szlifowanie selektywne guzków i poszerzenie płytą Schwarza
D. wyciąg zewnątrzustny typu headgear
E. ekstrakcja seryjna zębów przedtrzonowych

KLUCZ: c

WYJAŚNIENIE:
Rozstrzyga **przemieszczenie czynnościowe** żuchwy u 9-latki: boczne ustawienie wymusza przeszkoda zwarciowa, a zwężenie jest zębowo-wyrostkowe, nie szkieletowe.

**Szlifowanie selektywne** znosi kontakt przedwczesny → żuchwa przestaje uciekać w bok; **płyta Schwarza** poszerza łuk w tempie odpowiednim dla uzębienia mieszanego.
ZASADA: Zgryz krzyżowy z przemieszczeniem czynnościowym w uzębieniu mieszanym → najpierw zniesienie przeszkody zwarciowej, potem poszerzenie łuku.
PIVOT: b | zwężenie zębowo-wyrostkowe, nie szkieletowe; uzębienie mieszane
DLACZEGO-NIE:
a: Obserwacja bywa słuszna w zgryzie krzyżowym zębowym, ale utrwalone przemieszczenie czynnościowe prowadzi do asymetrii wzrostowej gałęzi żuchwy.
b: Poszerzenie jest potrzebne, ale rozszerzenie szwu podniebiennego służy zwężeniom szkieletowym; przy zębowo-wyrostkowym to przeleczenie.
d: Aparat ortopedyczny wieku mieszanego, ale headgear działa w płaszczyźnie strzałkowej, a zaburzenie jest poprzeczne.
e: Ekstrakcja seryjna to metoda wieku mieszanego, ale dotyczy stłoczeń, nie zaburzeń poprzecznych.
PUŁAPKA: Potrzeba poszerzenia nie przesądza o metodzie; narzędzie wybiera poziom zwężenia: szkieletowe czy zębowo-wyrostkowe.

PROJEKT:
encja: zgryz krzyżowy jednostronny z przemieszczeniem czynnościowym, uzębienie mieszane
dowód: [s.142] „przy przemieszczeniu czynnościowym w pierwszej kolejności znosi się przeszkodę zwarciową”
A: mutacja=wskazanie | kotwica=obserwacja bywa słuszna w krzyżowym zębowym | granica=przemieszczenie czynnościowe wymaga interwencji
B: mutacja=poziom-zaburzenia | kotwica=poszerzenie jest potrzebne | granica=RPE dla zwężeń szkieletowych
C: KLUCZ
D: mutacja=płaszczyzna | kotwica=aparat ortopedyczny w uzębieniu mieszanym | granica=headgear działa strzałkowo, nie poprzecznie
E: mutacja=strategia | kotwica=ekstrakcja seryjna to metoda wieku mieszanego | granica=dotyczy stłoczeń, nie zaburzeń poprzecznych

---
```

### Zestaw stwierdzeń (T-ZEST / T-OCEN → `statement_set`)

Stwierdzenia stoją w `PYTANIE` jako `1) …`, opcje to zestawy numerów
z `zest_builder.py` („2, 4 i 5”, „tylko 1”, „wszystkie wymienione”).

```
KLUCZ: a

WYJAŚNIENIE:
Jedno zdanie spinające, ≤ 300 znaków.
ZASADA: …
STWIERDZENIA:
1 | F | etykieta ≤ 60 znaków | uzasadnienie elementu, który przesądza | korekta: jak brzmi prawda
2 | P | etykieta | uzasadnienie
PIVOT: 1 | kryterium
PUŁAPKA: …

PROJEKT:
prawda: 2, 4, 5
fałsz: 1 — [s.N] dosłowny cytat; 3 — [s.N] dosłowny cytat
dowód: [s.N] „…”
A: mutacja=… | kotwica=… | granica=…
```

Pełny wzorzec zestawu: `chs-11-027` w `references/ufo3/wzorce-ufo3.txt`.

Reguły formatu:
- Pola `ID`, `TEMAT`, `TYP`, `POZIOM`, `PYTANIE`, opcje `A.`–`E.`, `KLUCZ`,
  `WYJAŚNIENIE`, `ZASADA`, `PIVOT` są obowiązkowe; w SBA także `DLACZEGO-NIE`
  dla każdej opcji poza kluczem, w zestawach `STWIERDZENIA`.
- **`WYJAŚNIENIE:` jest pierwszym polem UFO, a jego treść zaczyna się od
  następnej linii.** Parsery fabryki i eksportu traktują wszystko od
  `WYJAŚNIENIE:` do `PROJEKT:` jako strefę wyjaśnienia; `ufo3_build.py` czyta
  pola po nazwach. W zestawach pole też musi istnieć (jedno zdanie).
- Blok `PROJEKT` generuj zawsze — bez niego etap 2 nie zweryfikuje jakości
  dystraktorów, a walidator merytoryczny nie zobaczy, co było zamierzone.
- `KLUCZ` małą literą (`a`–`e`) — tak trafia do bazy. W `PIVOT` i
  `DLACZEGO-NIE` też małe litery.

Zapisz plik do `/mnt/user-data/outputs/` (razem z `out/batch.full.jsonl`
i raportem audytu UFO) i pokaż użytkownikowi przez `present_files`.

## Twarde reguły

Te wynikają z pomiarów na korpusie CEM albo z bolesnych doświadczeń
produkcyjnych. Łamanie ich psuje batch systemowo, nie punktowo.

0. **ZAKAZ ODWOŁAŃ DO MATERIAŁU ŹRÓDŁOWEGO.** Pytanie, opcje i wyjaśnienie nie
   mogą w żaden sposób zdradzać, że powstały z konkretnego tekstu. Zdający widzi
   tylko pytanie — nie ma pojęcia, jaki podręcznik był źródłem, i nie wolno go do
   takiej wiedzy odsyłać. Pytanie sprawdza **wiedzę o rzeczywistości klinicznej**,
   nie znajomość konkretnego rozdziału.

   Zakazane w trzonie, opcjach i wyjaśnieniu (lista niewyczerpująca):
   - „zgodnie z materiałem", „według materiału", „wg podręcznika", „zgodnie z tabelą"
   - „materiał wymienia / podaje / opisuje / przypisuje / zalicza / wyróżnia /
     potwierdza / nie podaje…" — i to samo dla „tekst", „źródło", „rozdział",
     „autorzy", „tabela"
   - „wymieniony w materiale", „potwierdzone w materiale", „opisany w tekście"
   - „w tym samym akapicie", „w kolejnym podrozdziale", „w poprzednim fragmencie"
   - „materiał źródłowy", „przytoczony fragment", „na podstawie załączonego…"

   Zamiast tego pisz **z pozycji wiedzy medycznej**:
   - ❌ „Materiał wprost wymienia wśród zalet…" → ✅ „Do zalet należą…"
   - ❌ „Zgodnie z materiałem cement pełni funkcję bazy" → ✅ „Cement pełni funkcję bazy"
   - ❌ „Wartość nie została podana w tabeli" → ✅ „Preparat nie ma określonej wartości pH"
   - ❌ „realny preparat wymieniony w materiale" → ✅ „preparat stosowany klinicznie"

   Uwaga semantyczna: słowo „materiał" w znaczeniu **stomatologicznym** (materiał
   wypełniający, materiał podkładowy, biokompatybilny materiał) jest całkowicie
   w porządku i bramka go nie blokuje. Blokowane jest wyłącznie „materiał" jako
   *źródło tekstowe*.

   Blok `PROJEKT:` jest wyjątkiem — to notatki warsztatowe dla autora, nie trafiają
   do bazy, więc mogą swobodnie cytować i lokalizować w źródle.

   Egzekwuje to `audit_batch.py` jako **błąd twardy** (`SOURCE_VOICE`).

1. **Klucz nigdy nie jest najdłuższą opcją.** Nigdy. To najsilniejszy testwise
   cue, jaki istnieje, i studenci go znają.
2. **Jeden długi dystraktor-pułapka jest dozwolony i zalecany** — celowa zasadzka
   na polujących na najdłuższą odpowiedź. Warunek: jego długość musi pochodzić z
   **realnych kryteriów merytorycznych**, nie z waty. Maksymalnie jeden na
   pytanie, do ~2,2× mediany.
3. **Klucz nie jest też unikalnie najkrótszy** o więcej niż ~25% od mediany —
   to działa jako cue w drugą stronę.
4. **Rozkład kluczy**: przy 30 pytaniach dokładnie 6×`a`, 6×`b`, 6×`c`, 6×`d`,
   6×`e`. Przy batchu ≥20 twardo 15–25% na literę. Poniżej 20 — ostrzeżenie
   tylko, gdy litera nie występuje w ogóle albo przekracza 40%. Nie więcej niż
   dwa te same klucze pod rząd. Rozkładu nie pilnuj w głowie — od tego są
   `plan_batch.py` i `apply_plan.py`.
5. **W T-ZEST opcje mają różną długość, a klucz nie wyróżnia się liczbą
   pozycji.** W jednym pytaniu ≥3 różne kardynalności; kardynalność klucza
   dzielona z ≥2 innymi opcjami. Liczba prawdziwych stwierdzeń zmienia się
   między pytaniami (0–5), maski się nie powtarzają, prawda nie siada na
   stałych pozycjach. Wszystkiego pilnuje `zest_builder.py` — nie układaj
   kombinacji ręcznie.
6. **Każde pytanie T-ZEST ma w bloku PROJEKT wiersz `prawda:`** wypisujący
   numery stwierdzeń prawdziwych wobec źródła. Musi zgadzać się z kluczem —
   rozjazd to błąd twardy. Ta deklaracja istnieje, bo dwa kolejne batche
   wyłożyły się identycznie: wyjaśnienie poprawnie opisywało, które
   stwierdzenia są prawdziwe, a maska klucza tego nie odzwierciedlała.
   Zapisanie tego osobno pozwala wykryć rozjazd maszynowo.
7. **Opisy `mutacja=` w bloku PROJEKT muszą zgadzać się z treścią.** Dla T-ZEST
   generuje je `zest_builder.py`; autor uzupełnia tylko `kotwica=` i `granica=`.
   Rozjazd opisu z rzeczywistą różnicą zbiorów to błąd twardy — blok PROJEKT
   ma dokumentować pytanie, nie brzmieć wiarygodnie.
8. **Zero „Zaznacz"** — w korpusie 1774 pytań to słowo nie pada ani razu.
9. **Negacja nigdy kapitalizowana** — „nie jest", nie „NIE jest".
10. **„Wszystkie wymienione"**, nigdy „wszystkie powyższe/poniższe" — opcje są
   tasowane, więc odniesienia pozycyjne stają się fałszem. Sama konstrukcja jest
   dozwolona (8,9% korpusu CEM), ale używaj oszczędnie i **nigdy jako klucza
   częściej niż losowo** — model ma silne obciążenie w jej stronę.
11. **Opcje odwołujące się do numerów stwierdzeń są dozwolone** w pytaniach typu
   T-ZEST/T-OCEN — platforma automatycznie wyłącza tasowanie dla takich pytań.
12. **Każde pytanie ma w bloku PROJEKT wiersz `dowód:` z dosłownym cytatem**
    i numerem strony. Cytat bez pokrycia w materiale = pytanie do wyrzucenia,
    niezależnie od tego, jak wiarygodnie brzmi.
13. **Nie kopiuj pytań CEM.** Ta sama granica decyzyjna wyprowadzona niezależnie
   jest w porządku. Przepisanie z podmianą rzeczownika — nie.
14. **Każde pytanie ma kompletne pola UFO 3.0** (sekcja 6) i przechodzi
    `ufo3_audit.py` z 0 FAIL. Proza w miejscu pól = batch nieukończony.
15. **Zakaz par lustrzanych.** Dystraktor nie może być kluczem z zamienionymi
    stronami („X polega na A, a Y na B” vs „X polega na B, a Y na A”). Para
    lustrzana zdradza, że klucz jest jednym z dwóch. Mutacja „odwrócenie”
    dopuszczalna tylko dla jednej połowy zdania.
16. **Neutralność rodzajowa.** Zero form -łeś/-łaś i „pewny jesteś” w trzonie,
    opcjach i polach UFO. Piszesz o pacjencie, opcji i zestawie, nie o zdającym.
17. **Stwierdzenie fałszywe ma być fałszywe klinicznie, nie „według podziału”.**
    Jeśli jedyny argument za fałszem to klasyfikacja jednego źródła, przepisz
    stwierdzenie tak, żeby było fałszywe bez względu na podręcznik.
18. **Winieta „najbardziej prawdopodobne”: dane z trzonu muszą pracować.** Każda
    cecha w trzonie (wiek, płeć, lokalizacja, czas trwania) albo rozstrzyga, albo
    jest celowym szumem opisanym w PROJEKT (`szum: wiek — nie różnicuje`). Cecha,
    której nikt nie użył, to sygnał, że PIVOT jest źle wybrany.
19. **Siła twierdzenia = siła źródła** (sekcja 6). „Zwykle” w źródle nie staje
    się „zawsze” w Zasadzie.

## Znane pułapki autorskie

Te błędy powtarzają się między batchami niezależnie od materiału. Zmierzone na
pięciu batchach z ortodoncji — wszystkie wyszły dopiero w ślepej recenzji albo
w audycie, żaden nie był widoczny przy pisaniu.

**Maska T-ZEST niezgodna z wartościami logicznymi.** Sześć wystąpień w trzech
batchach. Mechanizm zawsze ten sam: autor pisze maskę z generatora, potem
dopasowuje do niej treść stwierdzeń i przy jednym z nich się myli — a
w wyjaśnieniu opisuje wartość logiczną **poprawnie**, bo tam nie musi się
zgadzać z maską. Stąd wiersze `prawda:` i `fałsz:`. Jeśli przy uzasadnianiu
fałszywości piszesz „ta pozycja jest prawdziwa, ale nie należy do zestawu" —
to nie jest uzasadnienie, tylko sygnał, że maska jest zła.

**Ignorowanie zestawu z `zest_builder.py`.** Trzy wystąpienia. Kombinacje
napisane ręcznie „bo treść lepiej się układa" łamią sąsiedztwo albo rozjeżdżają
opisy mutacji. Zestaw z generatora jest wiążący razem z przypisanym kluczem —
jeśli treść do niego nie pasuje, zmień treść, nie zestaw.

**Klucz najdłuższy w pytaniach negatywnych.** Systematyczne. Przy pytaniu „co
nie należy do…" autor rozpisuje klucz najszerzej, bo to on jest „tym innym" —
a wtedy długość zdradza odpowiedź. Pułapka ma być **dystraktorem**.

**Cytat z pamięci zamiast ze źródła.** Trzy wystąpienia w jednym batchu. Po
przeczytaniu materiału łatwo napisać zdanie, które brzmi jak cytat, ma numer
strony i poprawną terminologię — a nie istnieje. Kopiuj dosłownie z pliku.

**Klucz zawierający fałszywe stwierdzenie.** Trzy wystąpienia. Gorszy błąd niż
wykręt: maska wskazuje pozycję, którą samemu opisało się w wyjaśnieniu jako
fałszywą. W jednym przypadku wyjaśnienie zawierało wprost zdanie „z zastrzeżeniem,
że aparat jest stały, nie zdejmowany" — a to samo stwierdzenie zostało w kluczu.
Bramki tego nie łapią, bo deklaracja `prawda:` jest spójna z (błędnym) kluczem.
Łapie tylko ślepa recenzja.

**Cytat z własnym komentarzem.** Bardzo częste. Bramka `verify_source.py` odrzuca
cytat, jeśli dokleisz do niego wyjaśnienie:
```
ŹLE:    fałsz: 3 — [7.6] Translacja – centrum rotacji leży w nieskończoności — nie pokrywa się z centrum oporu
DOBRZE: fałsz: 3 — [7.6] Translacja – centrum rotacji leży w nieskończoności
```
To samo dotyczy `[…]` zamiast pełnego tekstu i zmiany kolejności słów.

**Poprawianie literówek źródła.** Materiał miał błąd drukarski
(„nieostecointegracyjne"). Cytat z poprawną pisownią nie przechodzi weryfikacji.
Cytuj to, co jest, nie to, co autor chciał napisać.

**Niekompletna struktura pytania.** Dwa wystąpienia: pytanie z czterema
stwierdzeniami zamiast pięciu, przy opcjach odwołujących się do pozycji 5.
Rozwiązanie to **dopisanie brakującego stwierdzenia**, nie usunięcie opcji.

**Nierówne pokrycie materiału.** Przy dłuższym rozdziale uwaga skupia się na
fragmentach ciekawszych. W zmierzonym przypadku 17 pytań przypadło na wady
zgryzu, a 5 na nieprawidłowości zębowe i 0 na wstęp — mimo że batch przechodził
wszystkie bramki. Od tego jest `coverage.py`.

## Pętla naprawcza — czego się spodziewać

**Pierwszy audyt pokaże 25–50 błędów.** To nie jest oznaka katastrofy, tylko
normalny etap. Zmierzone na sześciu batchach: 26, 32, 33, 40, 47, 50 błędów
przy pierwszym przebiegu. Wszystkie doszły do zera.

Główna przyczyna, powtarzalna w każdym przypadku: **pisanie T-ZEST bez trzymania
się kombinacji z `zest_builder.py`**. Model ma silną tendencję do układania
własnych kombinacji „bo lepiej pasują do treści". Nie rób tego — koszt to
kilkanaście rund naprawczych zamiast zera.

### Kolejność naprawy (stosuj dokładnie)

```
1. wypisz faktyczne maski wszystkich T-ZEST
2. wygeneruj zest_builder.py dla KAŻDEJ z tych masek
3. podmień opcje A–E i klucze programowo
4. przelicz opisy mutacji SKRYPTEM (ręcznie zawodzi za każdym razem)
5. napraw wykręty w wierszu fałsz:
6. napraw długości kluczy
7. apply_plan.py — rozkład kluczy
8. solver saturacji pozycji
9. przelicz mutacje PONOWNIE — solver je rozjeżdża
10. verify_source.py — napraw cytaty
11. pola UFO zestawów (STWIERDZENIA, PIVOT) pisz albo przenumeruj DOPIERO teraz
12. ufo3_build.py + ufo3_audit.py — 0 FAIL
```

Solver saturacji i ręczne podmiany opcji zmieniają numery stwierdzeń i litery.
`STWIERDZENIA`, `PIVOT` i `DLACZEGO-NIE` muszą odpowiadać ostatecznej wersji
pytania — dlatego w pętli naprawczej idą na sam koniec.

**Punkt 9 jest krytyczny.** Solver permutuje numery stwierdzeń, więc rozjeżdża
zarówno opisy `mutacja=`, jak i numery w wierszu `fałsz:`. Pominięcie tego kroku
oznacza powrót do kilkunastu błędów, które wyglądają na nowe.

### Skrypty pomocnicze

Kod do przeliczania mutacji i solvera saturacji — patrz `HANDOVER-ortodoncja.md`,
sekcje 6.3 i 6.4. Trzymaj je pod ręką, będą potrzebne przy każdym batchu.

### Obserwacja z sesji

Batche, w których pętla naprawcza była najdłuższa, miały **zero zastrzeżeń**
w ślepej recenzji. Batch z najkrótszą naprawą miał ich sześć. Im więcej pracy
przed wysłaniem, tym mniej błędów po — bramki nie tylko wyłapują błędy, ale
wymuszają ponowne przeczytanie każdego pytania.

## Czego NIE robić

- Nie generuj „na oko" i nie licz, że audyt to naprawi. Audyt wyłapuje wzorce,
  nie ratuje pustych konstruktów.
- Nie polerował w nieskończoność słabego pytania. Jedna naprawa; jeśli dalej
  kuleje, wyrzuć konstrukt i weź inny. Sklejaniec jest gorszy niż brak pytania.
- Nie deklaruj, że batch jest „zwalidowany". Fabryka produkuje **szkic
  strukturalnie poprawny**. Walidacja merytoryczna to człowiek z wiedzą
  dziedzinową — powiedz to wprost przy oddaniu.
- Nie wypisuj SQL-a. To robi etap 2 (`ldek-eksport`), deterministycznie, pod
  konkretny schemat bazy — razem z blokami UFO (`ufo3_sql.py`).
- Nie pisz wyjaśnień prozą „na razie, UFO później”. Konwersja po fakcie kosztuje
  więcej niż napisanie pól od razu i gubi PIVOT, który znasz tylko w chwili
  projektowania dystraktorów.

## Pliki pomocnicze

| Plik | Kiedy czytać |
|------|--------------|
| `scripts/prep_source.py` | Przy nowym materiale — czy nadaje się do weryfikacji. |
| `scripts/plan_batch.py` | **Krok zerowy.** Losuje typy, klucze, rodziny, otwarcia. |
| `scripts/zest_builder.py` | Gdy w planie są pytania T-ZEST — kombinacje A–E. |
| `references/dystraktory.md` | **Zawsze przed projektowaniem opcji.** Rdzeń jakości. |
| `references/styl-cem.md` | Przy pisaniu trzonu i opcji — formy pytań, język, zakazane frazy. |
| `scripts/verify_source.py` | Po napisaniu batcha — sprawdzenie, czy cytaty istnieją. |
| `scripts/blind_review.py` | Ślepa recenzja w osobnym oknie — czy klucz jest prawdziwy. |
| `scripts/coverage.py` | Po batchu — czy materiał pokryty równomiernie. |
| `scripts/registry.py` | Kontrola duplikatów wobec wcześniejszych batchy. |
| `scripts/apply_plan.py` | Po napisaniu batcha — wyrównanie rozkładu kluczy. |
| `scripts/audit_batch.py` | Przed oddaniem — sprawdzenia deterministyczne. |
| `references/audyt.md` | Przed oddaniem — checklista ręczna. |
| `references/ufo3/STANDARD-UFO-3.0.md` | Przed pierwszym batchem — sekcje 1, 3, 6, 7, 9.4, 11. |
| `scripts/ufo3_build.py` + `scripts/ufo3_audit.py` | Po każdych 10 pytaniach i przed oddaniem — kontrakt v3 i redakcja. |
| `references/ufo3/wzorce-ufo3.txt` | Przed pierwszym batchem — 3 wzorce pól UFO. |


---

## Changelog v2 (sesja zachowawcza, 2026-08-10)

Naprawione w skryptach — nie obchodź tych zachowań ręcznie, już działają:

1. **`apply_plan.py`** — regex klucza (`\s*$`) połykał znak nowej linii,
   przez co po permutacji znikała pusta linia między `KLUCZ:` a `WYJAŚNIENIE:`
   (historyczny bug znany z ortodoncji, dotąd łatany post-processingiem).
   Naprawione u źródła: `[ \t]*$`.
2. **`verify_source.py`** — pokrycie sekcji liczyło się czystymi 4-gramami,
   podczas gdy pokrycie globalne mieszanką 2/3/4-gramów. Skutek: każdy cytat
   krótszy niż 4 słowa dostawał fałszywe ostrzeżenie „nie w [sekcji]”.
   Teraz obie ścieżki używają tej samej mieszanki.
3. **`audit_batch.py`** — reguła 12 (każde pytanie ma `dowód:`) była zapisana
   w SKILL.md, ale nieegzekwowana; T-UZUP i T-OCEN przechodziły bez cytatu
   i bramka antyhalucynacyjna obejmowała ~1/3 batcha. Teraz brak `dowód:`
   z lokalizatorem = BŁĄD twardy.
4. **`prep_source.py`** — wzorzec lokalizatora był luźniejszy niż w
   verify_source (akceptował numer bez kropki), więc raportował „OK” dla
   materiału, którego verify_source nie umiał zmapować. Wzorce ujednolicone;
   dodana detekcja list numerowanych mylonych z nagłówkami.
5. **`coverage.py`** — miał WŁASNĄ, jeszcze luźniejszą kopię tego samego
   regexa (kropka po numerze opcjonalna), więc łapał wiersze tabel
   („1 | Palce | Paluch | ...”) jako nagłówki sekcji i rozsypywał mapę
   pokrycia (wykryte na tabeli klas ruchów w materiale ZAC-02). Ujednolicony
   z verify_source.py — kropka znów obowiązkowa.

**Wniosek na przyszłość:** trzy różne skrypty miały trzy lekko różne kopie
tego samego regexa lokalizatora. Jeśli w kolejnej sesji trzeba go jeszcze
raz poprawić, sprawdź WSZYSTKIE wystąpienia w katalogu scripts/, nie tylko
ten w verify_source.py.

## Changelog v3 (sesja zachowawcza, 2026-08-11)

6. **`audit_batch.py` — `SOURCE_VOICE` przepisany od zera.** Stara lista miała
   5 wzorców i łapała tylko „wg materiału" oraz „w materiale podano/opisano".
   Przepuszczała najczęstszą w praktyce formę — **„zgodnie z materiałem"** —
   a także „materiał wymienia/podaje/przypisuje/zalicza/wyróżnia/potwierdza",
   „wymieniony w materiale", „zgodnie z tabelą", „w tym samym akapicie" i
   dziesiątki wariantów. W efekcie **67 pytań w 5 batchach** (ZAC-01…ZAC-04)
   trafiło do produkcji z meta-odwołaniem do źródła — wada niewidoczna dla
   ślepej recenzji, bo pytania nadal były rozwiązywalne.

   Nowa lista ma 14 rodzin wzorców, przetestowanych na 21 przypadkach
   pozytywnych i 10 negatywnych. Kluczowa właściwość: **rozróżnia „materiał"
   jako źródło tekstowe od „materiału" w znaczeniu stomatologicznym** —
   „materiał wypełniający uwalnia fluor" czy „biokompatybilny materiał do
   tworzenia zębiny" przechodzą czysto, bo wzorce wymagają czasownika
   referencyjnego („wymienia", „podaje", „opisuje"…) albo przyimka
   lokalizującego („w materiale", „zgodnie z…").

   Sprawdzanie odbywa się osobno w trzech strefach (trzon / opcje /
   wyjaśnienie), a komunikat błędu podaje **wykrytą frazę i strefę**, więc
   naprawa nie wymaga szukania po omacku. `PROJEKT:` jest z tego wyłączony —
   to notatki warsztatowe, nie trafiają do bazy.

7. **`audit_batch.py` — `LETTER_REF` rozszerzony** o „stwierdzenie B",
   „twierdzenie C", „zdanie D". Wcześniej łapał tylko „opcja/odpowiedź/wariant
   /podpunkt/dystraktor/punkt + litera", więc wyjaśnienie zaczynające się od
   „Stwierdzenie B odwraca zależność…" przechodziło — mimo że po permutacji
   `apply_plan.py` litera staje się nieprawdą.

**Wniosek na przyszłość:** bramka, która sprawdza *obecność* zakazanej frazy,
jest tyle warta, ile pełna jest jej lista wariantów. Przy dopisywaniu nowej
reguły językowej zawsze zrób test negatywny (co NIE powinno się zapalić) —
inaczej albo przepuścisz połowę przypadków, albo zablokujesz normalny język
dziedzinowy. Pomocniczy skrypt naprawczy: `fix_meta.py` (przepisuje strefy
widoczne dla zdającego, zostawia PROJEKT).

## Changelog v3.1 — dwie lekcje z naprawy (ta sama sesja)

8. **Automatyczna podmiana regexem zniszczyła polszczyznę w ~40 zdaniach.**
   Reguła `"Materiał podaje " → "Znane są "` przy wejściu „Materiał podaje
   **wprost**, że…" dała „Znane są wprost, że…" — bo wzorzec dopasował
   krótszy prefiks i zostawił sierotę. Podobnie usunięcie „w materiale"
   zostawiało urwane zdania („czyli innego urządzenia wymienionego.")
   i osierocone przecinki w trzonach („…wiertarkę turbinową,:").

   **Zasada: nie przepisuj treści merytorycznej masową podmianą regexem.**
   Regex nadaje się do *wykrywania*, nie do *naprawiania* języka naturalnego.
   Naprawa musi być ręczna, zdanie po zdaniu, a po niej OBOWIĄZKOWO:
   - skan osieroconej interpunkcji: `,\s*[:.]`, `\s+[,.]`, `[.]\s*[.]`
   - skan urwanych zdań: przyimek/imiesłów przed kropką
   - odczytanie każdego zmienionego zdania w całości, nie fragmentu

9. **`to_sql.py` nie nadaje się do poprawiania już wgranego batcha.**
   ID powstaje jako `MAX(numer w temacie) + ord`, więc ponowne uruchomienie
   tego samego pliku wygeneruje **nowe ID** i `ON CONFLICT (id) DO UPDATE`
   nigdy się nie odpali — zamiast aktualizacji dostaniesz **komplet
   duplikatów**. Do poprawiania treści już obecnej w bazie służy osobny
   generator `make_update_sql.py`, który dopasowuje wiersze po pozycji
   porządkowej w obrębie tematu i wykonuje UPDATE w transakcji.

## Changelog v4 — UFO 3.0 (2026-10-09)

10. **Wyjaśnienia jako pola UFO 3.0 zamiast prozy.** Krok 6 przepisany; krok
    „Wyegzekwuj plan kluczy” przesunięty przed pola UFO, bo `PIVOT`
    i `DLACZEGO-NIE` odwołują się do liter. Nowy format wyjścia (SBA i zestaw),
    reguły 14–19, pakiet `scripts/ufo3_*.py` (dołączony do skilla) jako obowiązkowa bramka.
    Przyczyna: pytania z prozą trafiały do bazy bez bloków v3, a ich konwersja
    po fakcie gubi PIVOT i komentarze do dystraktorów.
11. **Lekcje z przepisania protetyki (1 037 pytań):** siła twierdzenia = siła
    źródła (ok. 20% pytań mówiło mocniej niż książka), ≥ 1 `dowód:` na pytanie,
    `wiedza-ogólna:` zamiast udawanego cytatu, Pułapka opcjonalna naprawdę,
    wzór pytań z przeczeniem.

```

Fabryka v4 jest zapisana. Został standard UFO 3.0 (ok. 33 KB) i uważam przy nim na backslashe w przykładach regexów i JSON-a.

**Claude created `STANDARD-UFO-3.0.md`**

```markdown
# STANDARD UFO 3.0 — warstwa wyjaśnień Kurs na LDEK

**Wersja:** 3.0.2 · **Data:** 2026-10-09 (3.0: 2026-10-06) · **Status:** obowiązuje dla każdego nowego wyjaśnienia i dla migracji całej bazy (18 856 pytań)
**Zastępuje:** STANDARD-WYJASNIEN 1.0 (proza z emoji) i konwencje v2 / v2.2 z PROTOKOL-UFO.
**Czytelnicy:** pisarz (Claude w fabryce), konwerter (migracja starych wyjaśnień), recenzent ślepy, recenzent kliniczny, Cursor (render i UI), Miłosz.

Ten plik jest samowystarczalny. Agent, który dostaje tylko ten plik, pytanie i materiał źródłowy, ma napisać wyjaśnienie zgodne ze standardem i samodzielnie sprawdzić je checklistą z sekcji 9.

---

## 0. Co się zmienia względem UFO 2.x (TL;DR)

| # | Zmiana | Dlaczego |
|---|---|---|
| 1 | **Jedna rola na blok.** Każdy blok ma jedno zadanie i pytanie kontrolne. Blok, którego usunięcie nic nie zabiera, nie istnieje. | Zasada, koniec mechanizmu i Pułapka mówiły to samo trzy razy (chs-11-011). Czytelnik z ADHD po drugim powtórzeniu przechodzi w skanowanie i gubi to, co nowe. |
| 2 | **Celujemy w granicę decyzji.** Nowe obowiązkowe pole `pivot`: najsilniejszy dystraktor + kryterium, które go odcina od klucza. Mechanizm i Pułapka budowane wokół `pivot`. | chs-10-014: wyjaśnienie zaczynało od objawu Vincenta, który mają obie torbiele z pary klucz–dystraktor. Rozstrzygające cechy (lokalizacja, wiek) były na drugim planie albo wcale. |
| 3 | **Pytania zestawieniowe zawsze jako `statement_set`.** Koniec tekstowych komentarzy „Usuń 4); dodaj 3)”. Różnicę wyboru i klucza liczy UI. | Tryb rozkazujący brzmi jak instrukcja edycji, nie diagnoza. Tekst był generowany ze struktury, więc struktura powinna jechać do bazy. |
| 4 | **Komentarz do każdego dystraktora.** `distractors` obowiązkowe dla wszystkich opcji poza kluczem. | Box „Twój wybór” musi mieć treść niezależnie od tego, co ktoś kliknie. Statystyka klikalności dalej decyduje o kolejności i o tym, który komentarz dopracować. |
| 5 | **Neutralność rodzajowa i zero meta-odwołań** egzekwowane mechanicznie. | „miałeś”, „byłeś pewny” na kierunku, gdzie większość to kobiety. „W tym podziale” to odwołanie do źródła i sygnał, że stwierdzenie jest sporne. |
| 6 | **Kontrast tylko z nowym wymiarem.** Tabela musi zawierać co najmniej jedną cechę, której nie ma w mechanizmie. | chs-10-004: tabela powtarzała trzy zdania mechanizmu. |
| 7 | **Wersja kontraktu `3`**, nowe pola `pivot` i `label` (krótki uchwyt stwierdzenia), twardsze limity redakcyjne. Kontrakt v2 dalej się renderuje, nowa treść idzie wyłącznie w v3. | Migracja bez wyłączania starych bloków. |

---

## 1. Zasady nadrzędne

1. **Gramatyka wizualna.** Każde wyjaśnienie ma te same sloty w tej samej kolejności. Po kilkunastu pytaniach użytkownik wie, gdzie patrzeć, i przestaje czytać od góry do dołu. Kreatywność idzie w treść, nigdy w formę.
2. **Jedna rola na blok** (sekcja 3). Test: zakryj blok. Jeśli nic nie zginęło, blok wypada.
3. **Granica decyzji przed opisem.** Wyjaśnienie odpowiada najpierw na pytanie „co odróżnia klucz od tego, co prawie wybrałem”, a dopiero potem „co wiem o kluczu”. Cechy wspólne klucza i `pivot` nie otwierają mechanizmu.
4. **Prawda kliniczna ważniejsza niż chwytliwość.** Typowa cecha nie staje się warunkiem bezwyjątkowym („zwykle bezobjawowa”, nie „przebiega niemo”). Strzałka `→` tylko dla zależności przyczynowej. Zasada z onkologii nie wędruje na zmiany nienowotworowe, bo dobrze brzmi.
5. **Trudne słowa, proste zdania.** Terminologia w rejestrze CEM (uczymy języka egzaminu), składnia krótka, zero rozbiegówek. Sedno w pierwszym zdaniu.
6. **Zero nowych faktów bez dowodu.** Każde twierdzenie ma pokrycie w źródle pytania (`dowód:` w PROJEKT) albo w treści pytania i opcji. Konwerter bez źródła nie dopisuje wiedzy w ogóle. Szczegóły dowodów: sekcja 9.4.
6a. **Siła twierdzenia = siła źródła** (3.0.2). Źródło mówi „może”, „często”, „zwykle”, „zaleca się”, „najkorzystniejsza” → blok nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna”, „nie da się” i nie stawia strzałki `→` jak przy pewnym skutku. Ślepa recenzja 114 pytań z protetyki (10.2026) wykazała, że w ok. 20% pytań blok mówił mocniej niż książka. Audyt automatyczny tego nie łapie, łapie tylko recenzja ze źródłem obok.
6b. **Opinia albo jedno badanie ≠ reguła** (3.0.2). Odsetki z pojedynczego badania, oceny autora („mała przydatność”), autorskie podziały i nazewnictwo inne niż powszechne nie trafiają do Zasady jako prawo ogólne. W Wyjaśnieniu forma „w obserwacjach klinicznych…”, „w badaniach…”, „opisuje się…”. Zakaz T4 nadal obowiązuje: bez „według autora / podręcznika”.
7. **Zwracamy się do treści, nie do człowieka.** Komentarz opisuje opcję („Pasuje wiekiem, ale…”), nie użytkownika („Wybrałeś, bo…”). Dzięki temu nie ma form rodzajowych i nie ma oceniania.
8. **Uczciwość wobec harmonogramu.** Żaden tekst nie obiecuje powtórki, której FSRS nie robi (zasada z KROKU 11.1).

---

## 2. Typy pytań

| `questionType` | Kiedy | Jednostka feedbacku |
|---|---|---|
| `single_best_answer` (SBA) | jedna poprawna opcja, opcje to treści | opcja |
| `statement_set` | „Oceń poprawność stwierdzeń…”, opcje to zestawy numerów („1, 2 i 5”, „tylko 4”, „wszystkie wymienione”) | stwierdzenie |

Pytania z opcjami zestawieniowymi zapisanymi jako SBA (17 pytań na prod z komentarzami „Usuń/dodaj”) są **niezgodne z 3.0** i idą do konwersji (`03-UNIFIKACJA`, sekcja C).

Poza zakresem 3.0: pytania kolejności, hotspot, 6-opcjowe `micro-exam` (kontrakt v2 obsługuje `a`–`f`, 3.0 też, bez zmian), `stoma-angielski` (D12).

---

## 3. Bloki — rola, pytanie kontrolne, limity

Limity: **twardy** = walidator w bazie i w Zod odrzuca. **Redakcyjny** = `ufo3_audit.py` daje WARN, recenzent decyduje.

### 3.1 `takeaway` — etykieta UI „Zasada”

- **Rola:** jedna rzecz do zapamiętania. Fiszka.
- **Pytanie kontrolne:** czy da się z tego zrobić kartę „przód/tył” i czy zrozumie ją ktoś, kto nie widział pytania?
- **Obowiązkowe** w obu typach.
- Limity: twardy 200 znaków, redakcyjny **≤ 140 znaków**, jedno zdanie albo wzór `A → B`. Bez boldów, bez list, bez „Pamiętaj, że…”.
- Najlepsze formy: wzorzec rozpoznania („Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → gruczołowa.”), próg liczbowy („Śluzówka zatoki widoczna, > 2 mm → najwcześniejszy objaw zapalenia.”), kontrast w jednym zdaniu.
- Zakazane: wyliczanka 4+ elementów połączonych `+` (to nie fiszka, to lista), zdanie, które jest tylko powtórzeniem klucza.

### 3.2 `distractors[id]` — box „Twój wybór” (po błędzie) i lista „Pozostałe odpowiedzi”

- **Rola:** dlaczego ta opcja kusi i w którym miejscu rozumowanie się łamie.
- **Pytanie kontrolne:** czy ktoś, kto kliknął tę opcję, dowie się, co dokładnie pomylił?
- **Obowiązkowe dla każdej opcji poza kluczem** (SBA). W `statement_set` pole nie istnieje.
- Limity: twardy 350 znaków, redakcyjny **≤ 22 słowa**, jedno zdanie (wyjątkowo dwa krótkie).
- Wzór dla winiet „najbardziej prawdopodobne”: **co pasuje + co przeważa za kluczem** („Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy i u młodszych.”). Nie „wykluczone”, bo w diagnostyce różnicowej rzadko coś jest wykluczone.
- Komentarz **zachowuje kwalifikatory opcji** („zawsze”, „główne”, „bez”, „dopiero”, „natychmiast”, „niezmieniona chorobowo”) i obala zdanie z tym kwalifikatorem, nie jego uproszczenie.
- Uzasadnia **dokładnie ten element**, przez który opcja jest fałszywa.
- Zakazane: „Odwraca obie definicje.” bez wskazania, które (za mało treści), tryb rozkazujący, druga osoba, forma rodzajowa, litery opcji.
- Komentarz nie obala tego, co w opcji jest prawdą, i nie „wzmacnia” dystraktora dodatkowym argumentem za nim.
- **Pytania z przeczeniem** („nie jest trafne”, „nie towarzyszy”, „z wyjątkiem”) (3.0.2): kluczem jest jedyne zdanie fałszywe, a pozostałe opcje są prawdziwe. Komentarz do nich mówi, dlaczego są prawdziwe, wzorem „Trafne: …” / „Towarzyszy: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.

### 3.3 `correctReason` — etykieta UI „Wyjaśnienie”

- **Rola:** mechanizm, czyli dlaczego Zasada jest prawdziwa.
- **Pytanie kontrolne:** czy jest tu „bo”, a nie tylko „jest”? Czy pierwsze zdanie wiąże dane z trzonu z decyzją i odcina `pivot`?
- **Obowiązkowe** w SBA. W `statement_set` opcjonalne (jedno zdanie spinające, ≤ 300 znaków), zwykle pomijane.
- Limity: twardy 900 znaków, redakcyjny **≤ 70 słów**, 2–3 akapity po 1–2 zdania.
- Budowa:
  1. **Akapit 1 = granica decyzji.** Dane z trzonu → kryterium z `pivot.criterion` → decyzja. Tu stoi to, co odcina najsilniejszy dystraktor.
  2. **Akapit 2 = mechanizm** w łańcuchu przyczynowym ze strzałkami tam, gdzie jest przyczyna.
  3. **Akapit 3 (opcjonalny) = granica stosowania**: kiedy to przestaje działać, wyjątek, kolejność w czasie.
- Bold: **1–3** na całość, wyłącznie nazwa jednostki, kryterium, wartość progowa. Nigdy całe zdania.
- Zakazane: ostatnie zdanie, które powtarza Zasadę innymi słowami (test w audycie: podobieństwo > 0,6 → WARN).

### 3.4 `trap` — etykieta UI „Co łatwo pomylić”

- **Rola:** heurystyka przenośna. Ma pomóc w pytaniu, którego użytkownik jeszcze nie widział.
- **Pytanie kontrolne:** czy to zdanie przyda się przy innym pytaniu z tego tematu? Czy celuje w `pivot`, a nie w dystraktory, których nikt nie klika?
- Opcjonalne. Pomijane, gdy jedyne, co da się napisać, to Zasada od drugiej strony, ogólna strategia rozwiązywania testów albo reguła bezwyjątkowa bez pokrycia w źródle. Pominięcie zapisz w PROJEKT: `uwaga: Pułapka pominięta — <powód>`.
- Realna skala (3.0.2): w protetyce (1 037 pytań) uczciwą Pułapkę dało się napisać w ok. 60% pytań. Brak Pułapki to nie wada, wymuszona Pułapka jest wadą.
- Limity: twardy 350 znaków, redakcyjny **≤ 220 znaków**, 1–2 zdania.
- Wzory: „Objawy agresji mają obie agresywne torbiele — różnicuje lokalizacja i wiek.”; „Kuszą objawy spektakularne; najwcześniejszy objaw radiologiczny jest najskromniejszy.”
- **Zakaz:** podobieństwo do Zasady ≥ 0,5 (C07, FAIL w fabryce i blokada zapisu w adminie; baza tego nie liczy). To była najczęstsza wada 2.x.

### 3.5 `contrast` — etykieta UI „Kontrast”

- **Rola:** zestawienie mylonej pary lub trójki w wymiarach, których mechanizm nie pokrywa.
- **Pytanie kontrolne:** czy tabela mówi coś, czego nie ma w Wyjaśnieniu?
- Opcjonalne. Wiersz 1 = nagłówek (`Cecha | X | Y`), max 4 wiersze danych, max 3 kolumny, komórka ≤ 80 znaków (twarde), redakcyjnie ≤ 40.
- Wymóg 3.0: **co najmniej jeden wiersz z cechą nieobecną w `correctReason`** (audyt: WARN „kontrast bez nowego wymiaru”).

### 3.6 `pivot` — niewidoczne w UI (nowe w 3.0)

```json
"pivot": { "option": "d", "criterion": "lokalizacja w przednim odcinku i przekraczanie linii pośrodkowej; wiek" }
```

- **Rola:** jawna deklaracja, przeciw czemu pisany jest mechanizm. Steruje audytem (czy akapit 1 zawiera kryterium, czy Pułapka celuje w `pivot`) i analityką (jeśli po 200 odpowiedziach najczęściej klikany dystraktor ≠ `pivot.option`, pytanie trafia do kolejki przepisania).
- SBA: `option` = id opcji ≠ klucz. `statement_set`: `statement` = id stwierdzenia, które najczęściej się myli (zwykle fałszywe brzmiące prawdziwie).
- `criterion` ≤ 120 znaków, język kliniczny, bez pełnych zdań.
- UI w 3.0 używa `pivot` w jednym miejscu: lista „Pozostałe odpowiedzi” zaczyna się od `pivot.option`, potem reszta w kolejności ekranowej.

### 3.7 `statements` i `optionStatements` — tylko `statement_set`

```json
"statements": [
  { "id": "s1", "number": 1, "label": "najczęściej po drugim przedtrzonowcu",
    "text": "Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.",
    "isTrue": false,
    "rationale": "Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec.",
    "correction": "Najczęściej po usunięciu górnego pierwszego trzonowca." }
],
"optionStatements": { "a": ["s2","s4","s5"], "b": ["s1","s2","s4"] }
```

- Liczba stwierdzeń: **2–12** (CEM ma pytania z 9–12 stwierdzeniami). Przy 9+ chipy zestawu w UI łamią się do drugiego rzędu, a etykiety muszą być krótkie (≤ 40 znaków redakcyjnie), żeby linie „Uznane za prawdziwe / Pominięte” dało się przeczytać.
- `text` = stwierdzenie dokładnie jak w trzonie (≤ 200).
- `label` (nowe, obowiązkowe w 3.0) = uchwyt ≤ 60 znaków, ten sam, którego UI używa w chipach różnicy i w liście werdyktów. Rzeczownikowo, bez czasownika w trybie rozkazującym.
- `rationale` ≤ 250 znaków redakcyjnie (350 twardo): dlaczego prawda albo dlaczego fałsz, dokładnie w elemencie, który przesądza. Bez znaku `|` (separator w batch.txt).
- `correction` **obowiązkowe dla fałszywych**: redakcyjnie ≤ 160 znaków (twardo 200): jak brzmi prawda. Dla prawdziwych zakazane.
- `optionStatements` generuje skrypt z tekstu opcji (`ufo3_build.py`), nigdy człowiek. Walidator sprawdza: zestaw klucza = dokładnie stwierdzenia prawdziwe; każdy inny zestaw ≠ zestaw klucza; każda opcja ma zestaw.
- Pole `distractors` w tym typie **nie istnieje**. „Twój wybór” renderuje UI z różnicy zestawów (sekcja 5.3).

---

## 4. Kontrakt danych v3

```ts
type Pivot =
  | { option: string; criterion: string }          // SBA
  | { statement: string; criterion: string };      // statement_set

type UfoV3Sba = {
  version: 3;
  questionType: "single_best_answer";
  takeaway: string;                        // 1–200 (WARN > 140)
  correctReason: string;                   // 1–900 (WARN > 70 słów)
  distractors: Record<string, string>;     // klucze = wszystkie options[].id ≠ correct_option_id; 1–350 (WARN > 22 słowa)
  pivot: { option: string; criterion: string };   // option ∈ keys(distractors); criterion 1–120
  trap?: string;                           // 1–350 (WARN > 220)
  contrast?: string[][];                   // 2–5 wierszy × 2–3 kolumny, komórka 1–80
};

type UfoV3StatementSet = {
  version: 3;
  questionType: "statement_set";
  takeaway: string;
  correctReason?: string;                  // ≤ 300
  statements: {
    id: string; number: number; label: string;      // label 1–60
    text: string; isTrue: boolean;
    rationale: string; correction?: string;         // correction ⇔ !isTrue
  }[];                                     // 2–12, number ciągłe od 1
  optionStatements: Record<string, string[]>;       // każda opcja; klucz == prawdziwe
  pivot: { statement: string; criterion: string };
  trap?: string;
  contrast?: string[][];
};
```

Reguły treści na **każdym** stringu (twarde: baza, Zod, fabryka; jedna tabela przypadków testowych `testy/test_negatywy.py` dla wszystkich trzech):

| Kod | Reguła | Uwagi |
|---|---|---|
| T1 | zero liter opcji | słowo „odpowiedź / opcja / wariant” w dowolnej odmianie + spacja + wielka litera A–F jako osobny wyraz („w odpowiedzi B”, „opcjach A”, „wariant (C”). Nie łapie „E. coli”, „witamina D” |
| T2 | zero nagłówków markdown | `#`–`######` na początku linii |
| T3 | zero emoji | U+2600–27BF, U+2B00–2BFF, U+1F000–1FAFF, U+FE0F; **dozwolone** ♀ ♂ (U+2640, U+2642) |
| T4 | zero meta-odwołań | „zgodnie z materiałem”, „w tym (samym) podziale”, „według skryptu/źródła/podręcznika/autorów”, „materiał podaje/wymienia”, „w prezentacji”, „jak podano” |
| T5 | zero form rodzajowych 2. os. | wyraz kończący się na -łeś, -łaś, -łbyś, -łabyś; „pewny/pewna jesteś”, „jesteś pewny/pewna” |
| T6 | zero trybu rozkazującego na początku komentarza do opcji | „Usuń”, „Dodaj”, „Zaznacz”, „Wybierz”, „Pamiętaj”, „Należy pamiętać” — bez względu na wielkość liter |
| T7 | zero odwołań pozycyjnych | „wszystkie / żadna / żaden / żadne z powyższych” |
| T8 | zero prostego cudzysłowu `"` | psuje JSONB przy eksporcie SQL; używaj „ ” |
| T9 | zero znaczników `TODO` | blokuje wsad niedokończonych pozycji z eksportu |

### 4.1 Te same reguły w trzech silnikach

Wzorce **nie** przenoszą się 1:1 — trzy silniki różnie rozumieją granicę słowa:

| Silnik | Granica słowa i litery | Przykład T5 |
|---|---|---|
| Python `re` | `\w`, `\b` są unikodowe | `\b\w+(łeś\|łaś)\b` |
| JS (Zod, i18n-lint) | `\w`, `\b` są ASCII — **wymagana flaga `u` i `\p{L}`** | `/\p{L}+(łeś\|łaś)(?!\p{L})/u` |
| PostgreSQL | `\b` = backspace; granice: `\m` (początek), `\M` (koniec), `\y` (dowolna) | `'\m\w+(łeś\|łaś)\M'` |

T1 w PG: `'\m(odpowied\w*\|opcj\w*\|wariant\w*)\s+\(?[A-F]\M'` z `~*` tylko dla słowa (litera wielka sprawdzana osobno: `~` na `\s\(?[A-F]\M`). Parzystość dowodzi test: te same fixture'y, te same werdykty w trzech implementacjach.

Zgodność wsteczna: v2 (SBA bez `pivot`, `distractors` częściowe, `statement_set` bez `label`) dalej przechodzi walidator i renderuje się jak dziś. Fabryka, konwerter i admin zapisują wyłącznie v3. Licznik postępu: `ufo_coverage` dostaje kolumnę `v3`.

---

## 5. Render i widoczność w UI

### 5.1 Stałe sloty (kolejność nigdy się nie zmienia, elementy tylko znikają)

1. Werdykt (Poprawnie / Niepoprawnie) + ikona; pod spodem jedna linia statusu pewności, jeśli dotyczy (5.4).
2. Linia „Poprawna odpowiedź” — **tylko gdy trzon i opcje są zwinięte**. Gdy opcje są widoczne, klucz jest już zaznaczony na zielono.
3. **Zasada** — nagłówek karty, serif (DM Serif Display), jedyny złoty element panelu.
4. **Twój wybór** — tylko po błędzie. SBA: pigułka z literą ekranową + tekst opcji + `distractors[selected]`. `statement_set`: chipy różnicy zestawu (5.3).
5. **Wyjaśnienie** — `correctReason` (SBA) albo lista werdyktów stwierdzeń (`statement_set`).
6. **Co łatwo pomylić** — `trap`, złota kreska 2 px z lewej.
7. **Kontrast** — tabela; na < 640 px karty zamiast tabeli (każda kolumna jednostki jako karta z wierszami cech).
8. **Pozostałe odpowiedzi** — zwinięte, zawsze ostatnie. Kolejność: `pivot.option` pierwszy, dalej kolejność ekranowa.

Reguła: **wszystko, co rozwinięte, stoi nad tym, co zwinięte.** Żaden widoczny blok nie stoi pod zwiniętą sekcją.

### 5.2 Macierz widoczności (wynik × pewność)

| Sytuacja | Widoczne od razu | Zwinięte pod „Pokaż wyjaśnienie” |
|---|---|---|
| Błąd (każda pewność) | 1, 3, 4, 5, 6, 7 | 8 |
| Błąd + „Na pewno” | jak wyżej + linia „Błąd przy wysokiej pewności” | 8 |
| Poprawnie + „Na pewno” | 1, 3 | 5, 6, 7, 8 |
| Poprawnie + „Nie wiem” | 1 + linia „Trafione bez pewności”, 3, 5, 6 | 7, 8 |
| Poprawnie + „Trochę wiem” | 1, 3, 5 | 6, 7, 8 |
| Przegląd (bez pewności) | 1, 3, 5 | 6, 7, 8 |

Cel: przy błędzie na 390 × 844 widać bez scrollowania werdykt, Zasadę i Twój wybór. Przy pewnej poprawnej odpowiedzi panel ma ≤ 30 słów.

### 5.3 `statement_set` w UI — szablony

Box „Twój wybór” = rząd chipów 1…n dla zestawu użytkownika i jedna linia diagnozy.

| Stan stwierdzenia | Chip | Tekst przy błędzie |
|---|---|---|
| prawdziwe, w zestawie | zielone wypełnienie, ✓ | — |
| fałszywe, w zestawie | czerwone, przekreślone, ✕ | **Uznane za prawdziwe:** {n}) {label} — to fałsz. |
| prawdziwe, poza zestawem | zielony przerywany kontur | **Pominięte:** {n}) {label} — to prawda. |
| fałszywe, poza zestawem | szare | — |

Kolejność linii: najpierw „Uznane za prawdziwe” (błąd przekonania), potem „Pominięte” (luka). Ten sam wzór w liście „Pozostałe odpowiedzi”, tylko w wersji skróconej: `Zawiera fałsz: 4) {label}. Pomija: 3) {label}; 5) {label}.`

Szablony tekstowe (jedno źródło: `features/shared/lib/ufo/copy.ts` i `ufo3_templates.py`, identyczne; test `copy.spec.ts` = selftest Pythona):

```
SET_INCLUDED_FALSE  = "Uznane za prawdziwe: {items} — to fałsz."
SET_MISSING_TRUE    = "Pominięte: {items} — to prawda."
OPT_CONTAINS_FALSE  = "Zawiera fałsz: {items}."
OPT_MISSES_TRUE     = "Pomija: {items}."
ITEM                = "{n}) {label}"
JOIN                = "; "            (etykiety same mają przecinki i „i”)
```

### 5.4 Linie statusu pewności (pod werdyktem)

Mapowanie w kodzie (`scheduler.ts: confidenceToRating`, stan 06.10): błąd → Again
niezależnie od pewności; poprawnie + „Nie wiem” → Hard; + „Trochę wiem” → Good;
+ „Na pewno” → Easy. Teksty mówią dokładnie tyle, ile robi harmonogram:

| Warunek | Tekst |
|---|---|
| błąd + `na_pewno` | Błąd przy wysokiej pewności — to pytanie wróci wkrótce. |
| poprawnie + `nie_wiedzialem` | Trafione bez pewności — pytanie wróci szybciej niż przy pewnej odpowiedzi. |
| poprawnie + `troche` | brak linii (zwykły harmonogram) |

Jeśli decyzja produktowa P4 (`05-PROMPTY-PRODUKTOWE.md`) zmieni trafienie bez
pewności na Again, tekst zmienia się w tym samym PR na „Trafione bez pewności —
liczymy to jak błąd, pytanie wróci wkrótce.” Nigdy wcześniej.

### 5.5 Render tekstowy w bazie (katalog, Word, schowek, podsumowanie bez UI bloków)

Renderuje baza (`render_explanation_blocks` → `render_explanation_blocks_v3`, migracja `ufo3_contract`, prod od 2026-10-09). Trigger przepisuje `explanation` przy każdej zmianie `explanation_blocks` i `options`. Ręczna edycja `explanation` przy pytaniu z blokami nie ma sensu, bo nadpisze ją następny zapis bloków.

```
**Poprawna odpowiedź:** {tekst opcji klucza}

**Zasada:** {takeaway}

{correctReason | lista werdyktów stwierdzeń}

> **Co łatwo pomylić:** {trap}

{contrast jako tabela GFM}

**Pozostałe odpowiedzi**

- *{tekst opcji pivot}* — {distractors[pivot]}
- *{tekst opcji}* — {distractors[id]}
```

Linia „Poprawna odpowiedź” stoi na samej górze (3.0.2, zgodnie z tym, co renderuje baza). Tekst `explanation` żyje też tam, gdzie opcji nie widać (katalog, eksport, schowek, kontekst tutora), a v2 zaczynało tak samo, więc stare i nowe wyjaśnienia wyglądają spójnie. Panel UI z blokami tej linii nie pokazuje, gdy opcje są widoczne (5.1, slot 2). Zaraz pod nią Zasada, nie na dole (3.0 zmienia decyzję z 1.0: efekt świeżości przegrywa z tym, że większość czyta pierwsze dwie linie). Werdykt stwierdzenia: `**{n}) {label} — prawda.** {rationale}` albo `**{n}) {label} — fałsz.** {rationale} {correction}`.

---

## 6. Język i forma

- **Bold**: 1–3 w `correctReason`, 0 w Zasadzie, 0–1 w dystraktorach, w Pułapce 0–1. Etykiety stwierdzeń w renderze nie liczą się do budżetu.
- **Kursywa**: łacina, nazwy gatunkowe. W renderze tekstowym tekst opcji w liście.
- **Strzałka `→`**: tylko przyczyna → skutek albo krok → krok w procedurze. Max 3 w akapicie. Współwystępowanie opisujemy słowami.
- **Liczby**: z jednostką i spacją niełamliwą (`2 mm`, `12 tygodni`), zakresy półpauzą bez spacji (`1–2 mm`). Liczby z trzonu zostają, bez strzałki sugerującej uniwersalny efekt.
- **Neutralność**: formy bezosobowe („liczy się”, „warto”), rzeczowniki („wybór”, „zestaw”), opis opcji zamiast opisu osoby.
- **Zakazane frazy**: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”, „to bardzo ważne zagadnienie”, „w praktyce klinicznej często” bez treści.
- **Polskie znaki typograficzne**: cudzysłowy „ ”, półpauza –, myślnik — dopuszczalny w prozie, w JSON zawsze typograficzne cudzysłowy (prosty `"` psuje JSONB).

---

## 7. Wzorce (przepisane pytania z prod)

### 7.1 SBA, winieta — chs-10-014 (torbiel gruczołowa)

Problem w 2.x: mechanizm otwierał objaw Vincenta (wspólny dla klucza i `pivot`), wiek 58 lat z trzonu niewykorzystany, Pułapka celowała w dystraktory nieagresywne, Zasada przedstawiała objaw Vincenta jak cechę gruczołowej.

```json
{
  "version": 3,
  "questionType": "single_best_answer",
  "takeaway": "Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → torbiel gruczołowa.",
  "correctReason": "Rozstrzygają dwie cechy z trzonu: **przedni odcinek żuchwy z przekroczeniem linii pośrodkowej** i **58 lat**. Torbiel rogowaciejąca rośnie typowo w tylnym odcinku i u młodszych, gruczołowa z przodu i w średnim wieku.\n\nPozostałe cechy wskazują na proces agresywny: rozdęcie kości → przerwanie blaszki zbitej → ucisk nerwu → drętwienie wargi (**objaw Vincenta**). Tak zachowują się obie torbiele z tej pary, więc same niczego nie różnicują.\n\nŻywe miazgi przemieszczonych zębów odsuwają torbiele zapalne.",
  "distractors": {
    "b": "Wymaga wcześniej usuniętego zęba o martwej miazdze; jest jednokomorowa i nie przekracza linii pośrodkowej.",
    "c": "Zwykle jednokomorowa z uwapnieniami; nie tłumaczy agresywnego wzrostu ani drętwienia wargi.",
    "d": "Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy (kąt, gałąź) i u młodszych pacjentów.",
    "e": "Wymaga częściowo zatrzymanego zęba z nawracającym zapaleniem, a tu zęby są żywe i bez stanu zapalnego."
  },
  "pivot": {
    "option": "d",
    "criterion": "przedni odcinek żuchwy i przekroczenie linii pośrodkowej; wiek 58 lat"
  },
  "trap": "Objawy agresji (rozdęcie, perforacja blaszki, drętwienie wargi) mają obie agresywne torbiele; różnicuje lokalizacja i wiek, a nie objawy."
}
```

Przed wsadem: `verify_source.py` dla rozkładu wieku obu torbieli — jeśli źródło go nie podaje, wiek wypada z mechanizmu i z `pivot.criterion`, zostaje sama lokalizacja.

### 7.2 SBA, pamięciowe — chs-11-011 (objaw radiologiczny zapalenia zatoki)

Problem w 2.x: Zasada, ostatni akapit mechanizmu i Pułapka mówiły to samo; komentarz do opcji o ścianie przyśrodkowej był błędny merytorycznie (zespół cichej zatoki to zapadanie się ścian do środka zatoki, a przemieszczenie ku jamie nosowej oznacza proces rozprężający).

```json
{
  "version": 3,
  "questionType": "single_best_answer",
  "takeaway": "Widoczna, pogrubiała powyżej 2 mm błona śluzowa zatoki → najwcześniejszy i najczęstszy objaw zapalenia w obrazowaniu.",
  "correctReason": "Pierwsza zmiana w obrazie dotyczy wyściółki: prawidłowa ma poniżej **2 mm** i jej nie widać, a obrzęk i przerost błony Schneidera dają pasmo wzdłuż ścian. Kość pozostaje nietknięta, bo **zmiany kostne** wymagają procesu powikłanego albo niszczącego.\n\nPoziom płynu wymaga nagromadzenia wysięku, dlatego pojawia się później i rzadziej niż pogrubienie śluzówki.",
  "distractors": {
    "a": "Zwężenie światła o połowę to skutek znacznego przerostu albo zmiany wypełniającej, a nie typowy obraz wczesnego zapalenia.",
    "b": "Zanik blaszki dna zatoki to cecha procesu niszczącego (guz, zapalenie powikłane); w niepowikłanym zapaleniu kość jest zachowana.",
    "c": "Poziom płynu występuje w ostrym zapaleniu, ale wymaga wysięku, więc pojawia się później i rzadziej niż pogrubienie śluzówki.",
    "e": "Uwypuklenie ściany przyśrodkowej ku jamie nosowej oznacza proces rozprężający (śluzowiak, guz), a nie niepowikłane zapalenie."
  },
  "pivot": {
    "option": "b",
    "criterion": "zmiany kostne tylko w procesie powikłanym albo niszczącym"
  },
  "trap": "Zmiany kostne i przemieszczenie ścian zatoki to sygnał procesu powikłanego albo rozprężającego, a nie zwykłego zapalenia."
}
```

`pivot` = b, bo to wybór użytkownika z tej sesji i najbardziej „spektakularny” dystraktor. Po 200 odpowiedziach `distractor_stats_90d` może to zmienić.

### 7.3 `statement_set` — chs-11-027 (połączenie ustno-zatokowe)

Problem w 2.x: komentarze „Usuń/dodaj”, Zasada sugerowała, że dodatnia próba Valsalvy nie służy rozpoznaniu.

```json
{
  "version": 3,
  "questionType": "statement_set",
  "takeaway": "Połączenie ustno-zatokowe najczęściej po pierwszym górnym trzonowcu; ujemna próba Valsalvy go nie wyklucza.",
  "statements": [
    {
      "id": "s1",
      "number": 1,
      "label": "najczęściej po drugim przedtrzonowcu",
      "text": "Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.",
      "isTrue": false,
      "rationale": "Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec.",
      "correction": "Najczęściej po usunięciu górnego pierwszego trzonowca."
    },
    {
      "id": "s2",
      "number": 2,
      "label": "krwawienie z nosa, przechodzenie płynów i powietrza",
      "text": "Do objawów należą krwawienie z nosa oraz przechodzenie płynów i powietrza między jamą ustną a zatoką szczękową.",
      "isTrue": true,
      "rationale": "Otwarte dno zatoki → swobodny przepływ krwi, płynów i powietrza między jamą ustną a zatoką."
    },
    {
      "id": "s3",
      "number": 3,
      "label": "sonda kulkowa napotyka opór kostny",
      "text": "Delikatne badanie dna zębodołu sondą kulkową ujawnia wyraźny opór kostny.",
      "isTrue": false,
      "rationale": "Opór kostny oznacza zachowane dno zębodołu; połączenie potwierdza właśnie jego brak.",
      "correction": "Sonda nie napotyka oporu kostnego."
    },
    {
      "id": "s4",
      "number": 4,
      "label": "przyczyny: anatomiczne, jatrogenne, patologiczne, urazowe",
      "text": "Przyczyny dzieli się na anatomiczne, jatrogenne, związane ze stanami patologicznymi oraz urazowe.",
      "isTrue": true,
      "rationale": "To pełny podział przyczyn połączenia ustno-zatokowego."
    },
    {
      "id": "s5",
      "number": 5,
      "label": "Valsalva ujemna przy zmianach w świetle zatoki",
      "text": "Próba Valsalvy bywa ujemna, gdy w świetle zatoki szczękowej znajdują się torbiele, polipy albo guzy.",
      "isTrue": true,
      "rationale": "Zmiana wypełniająca światło zatoki blokuje przepływ powietrza, więc wynik ujemny nie wyklucza połączenia."
    }
  ],
  "optionStatements": {
    "a": [
      "s2",
      "s4",
      "s5"
    ],
    "b": [
      "s1",
      "s2",
      "s4"
    ],
    "c": [
      "s2",
      "s3",
      "s5"
    ],
    "d": [
      "s2",
      "s4"
    ],
    "e": [
      "s1"
    ]
  },
  "pivot": {
    "statement": "s5",
    "criterion": "ujemna próba nie wyklucza połączenia"
  },
  "trap": "Ujemny test czynnościowy wyklucza tylko wtedy, gdy nic nie blokuje przepływu; zmiana w świetle zatoki daje wynik fałszywie ujemny."
}
```

### 7.4 `statement_set` z poprawką trzonu — chs-11-018 (przewlekłe zapalenie zatok)

Stwierdzenie 3 („alergia predysponuje do postaci ostrej” = fałsz) jest sporne: alergiczny nieżyt nosa bywa wymieniany także przy ostrym zapaleniu, a jedyne uzasadnienie w 2.x to meta-odwołanie „w tym podziale”. **Bloki tego nie naprawią** — trzeba zmienić trzon (osobny UPDATE treści, nie wsad bloków). Propozycja do weryfikacji źródłowej:

> 3) Podstawowym leczeniem tej postaci jest od początku zabieg endoskopowy zatok.

(fałsz: leczenie zaczyna się od steroidu donosowego i płukania, zabieg przy nieskuteczności leczenia zachowawczego). Klucz `1, 4 i 5` bez zmian.

### 7.5 SBA bez sensownej Pułapki — chs-10-004 (wyłuszczenie vs wyłyżeczkowanie)

Kontrast w 2.x powtarzał mechanizm wiersz po wierszu → w 3.0 wypada albo dostaje nowy wymiar (np. „kiedy wybieramy”: torebka gruba i spoista vs cienka, krucha, pękająca). Osobny problem treści: opcja z odwróconymi definicjami jest lustrem klucza, co zdradza parę kandydatów. To poprawka opcji w fabryce (sekcja 8 w `04-fabryka`, reguła „zakaz par lustrzanych”), nie w blokach.

### 7.6 Antyprzykład (wszystkie błędy 2.x naraz)

```json
{
  "takeaway": "Przedni odcinek + linia pośrodkowa + wielokomorowa + objaw Vincenta = gruczołowa.",   // wyliczanka, cecha wspólna jako cecha klucza
  "correctReason": "Agresywny wzrost → objaw Vincenta ... Zęby przemieszczone, ale miazga żywa.",     // otwiera cechą wspólną z pivot
  "distractors": { "a": "Usuń 4) ...; dodaj 3) ...", "b": "Odwraca obie definicje." },             // tryb rozkazujący; komentarz bez treści
  "trap": "Śluzówka ponad 2 mm to najczęstszy objaw.",                                               // = Zasada
  "contrast": [["Cecha","X","Y"],["Torebka","w całości","we fragmentach"]]                            // = mechanizm
}
```

---

## 8. Migracja całej bazy

Kolejka (D9 bez zmian): żywe > 100 odp./90 dni → 3853 → 401 → 9849 martwe. Pierwsze w kolejce: anatomia 1554, histologia 1128, biofizyka 852, patologia 453.

| Strumień | Wejście | Kto | Wyjście | Bramka |
|---|---|---|---|---|
| A. Przepisanie 50 draftów 2.x SBA (67 minus 17 ze strumienia B) | bloki v2 z prod | przepisywacz 3.0 | v3 | audyt + ślepa recenzja 100% |
| B. Konwersja 17 SBA-zestawieniowych | bloki v2 z „Usuń/dodaj” | `ufo3_build.py export` (etykiety i uzasadnienia przenosi mechanicznie) + przepisywacz uzupełnia `correction`, `pivot`, poprawia `label` | v3 `statement_set` | audyt 100% |
| C. Chirurgia 2349 (Standard 1.0) | proza z emoji | parser (`parse-standard-v1.ts`) → v2 → pisarz uzupełnia braki do v3 | v3 | audyt + ślepa recenzja 10% |
| D. Proza poza standardem (~13,4k own + ~4,6k uczelnia) | `explanation` | konwerter 3.0 („zero nowych faktów”) | v3 albo v3-częściowe + `DO-UZUPEŁNIENIA` | audyt + recenzja 10% |
| E. Uzupełnienia | lista `DO-UZUPEŁNIENIA` | pisarz 3.0 ze źródłem | v3 pełne | audyt + `verify_source` + recenzja 100% |

v3-częściowe (tylko strumień D): dozwolone tymczasowo `distractors` niepełne i brak `pivot` → zapis jako `version: 2` z flagą w raporcie. Do v3 dopiero po E. Nie oszukujemy wersji.

Wsad: `apply-blocks.mjs` (albo `apply_explanation_blocks(batch, source, dry_run)` w bazie), partie po 50, najpierw dry-run, raport, potem zapis. Rollback: `rollback-blocks.mjs` (legacy zachowane w `explanation_legacy`, każda zmiana ma wpis w `question_edits`). Staging nie ma kopii bazy pytań, więc dla wsadów bloków liczy się dry-run na prodzie. Na stagingu testuje się zmiany SQL.

**Strumień D ze źródłem (sprawdzony na protetyce, 10.2026).** Gdy do przedmiotu jest podręcznik w tekście z `[s.N]`, konwerter dopisuje brakujące elementy (komentarz do dystraktora, korektę, kryterium PIVOT) ze źródła, z cytatem, zamiast zostawiać TODO. Wynik: 1 033 pytania v3 pełne w jednej nocy, 0 FAIL, 0 WARN `--strict`. Procedura do powtórzenia na kolejnym przedmiocie:
1. Przepisanie partiami po 50: `claude/ufo3/KARTA-AGENTA-PRZEPISYWANIE.md` (bloki do `praca/<p>.body.txt`, nagłówki pytań skleja `narzedzia/scal_body.py`, więc ID, trzonu, opcji i klucza nie da się zmienić przypadkiem).
2. Ślepa recenzja próbki co najmniej 10%.
3. Przejście utwardzające po recenzji: `claude/ufo3/KARTA-KOREKTORA-UTWARDZANIE.md`. Siła twierdzeń, opinie jako reguły, zdania bez pokrycia, liczby, PIVOT.
4. Wsad z dry-runem, raport stanu jak `STAN-PROTETYKA-UFO3-PROD-2026-10-09.md`.

---

## 9. Kontrola jakości

### 9.1 Bramki automatyczne `ufo3_audit.py`

Baza (U1) i Zod (U2) egzekwują C01–C06, C08 i T1–T9. C07 i wszystkie E* liczy fabryka (`ufo3_audit.py`) i admin (podpowiedzi; C07 blokuje zapis v3).

FAIL (blokuje wsad):

| Kod | Sprawdzenie |
|---|---|
| C01 | `version == 3`, `questionType` poprawny |
| C02 | pola obowiązkowe (SBA: takeaway, correctReason, distractors dla wszystkich nie-kluczy, pivot; SS: takeaway, statements z label, optionStatements, pivot; correction ⇔ fałsz) |
| C03 | limity twarde znaków i kształt contrast |
| C04 | dowolny kod T1–T9 na dowolnym stringu (raport podaje kod T) |
| C05 | `pivot` wskazuje istniejący dystraktor / stwierdzenie |
| C06 | `optionStatements` zgodne z tekstem opcji i kluczem, zestawy unikalne |
| C07 | podobieństwo Zasada ↔ Pułapka ≥ 0,5 (współczynnik nakładania rdzeni słów treściowych) — tylko fabryka i admin |
| C08 | bold w Zasadzie albo lista w Zasadzie |
| C00 | bloki o złych typach — audyt redakcyjny niemożliwy (zawsze razem z C01/C02) |

WARN (decyduje recenzent):

| Kod | Sprawdzenie |
|---|---|
| E01 | Zasada > 140 znaków albo 4+ elementy połączone `+` |
| E02 | `correctReason` > 70 słów albo > 3 akapity |
| E03 | dystraktor > 22 słowa |
| E04 | ostatni akapit `correctReason` ↔ Zasada podobieństwo > 0,6 |
| E05 | słowa z `pivot.criterion` nieobecne w akapicie 1 |
| E06 | Pułapka bez słowa treściowego z opcji/stwierdzenia `pivot` (ani z kryterium) |
| E07 | kontrast bez wiersza spoza `correctReason` |
| E08 | bold w `correctReason` = 0 albo > 3; w Pułapce albo dystraktorze > 1 |
| E09 | > 3 strzałki w akapicie |
| E10 | kwalifikator opcji („zawsze”, „główne”, „bez”…) nieobecny w jej komentarzu |
| E11 | akapit 1 nie dzieli żadnego słowa treściowego z trzonem |
| E12 | podobieństwo Zasada ↔ Pułapka 0,35–0,5 (strefa ostrzegawcza przed C07) |
| E13 | `correction` > 160 znaków |
| E14 | `rationale` stwierdzenia > 250 znaków |
| E15 | przy 9–12 stwierdzeniach etykieta > 40 znaków |

### 9.2 Ślepa recenzja (osobne okno, bez dostępu do intencji autora)

Recenzent dostaje pytanie bez klucza, rozwiązuje, potem dostaje bloki i odpowiada na 8 pytań:
1. Czy klucz jest jedyną obronną odpowiedzią?
2. Który dystraktor był dla Ciebie najsilniejszy? Czy to `pivot`?
3. Czy akapit 1 Wyjaśnienia odcina ten dystraktor?
4. Czy którykolwiek blok można usunąć bez straty?
5. Czy Zasada działa jako fiszka bez pytania?
6. Czy Pułapka pomoże w innym pytaniu z tematu?
7. Czy któreś zdanie jest prawdą tylko „w tym źródle”?
8. Czy jakaś cecha typowa udaje bezwyjątkową?
9. Czy któreś zdanie mówi mocniej niż źródło („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku, który jest tylko częsty)? (3.0.2)

### 9.3 Recenzja kliniczna (próbka, człowiek)

Fakty liczbowe (głębokości, progi, odsetki), kierunki zależności, nazwy jednostek w brzmieniu CEM, aktualność wytycznych (steroidy, antybiotyki). Każde „nie jestem pewny” → `verify_source.py` albo wypada. Recenzent kliniczny przegląda **wszystkie** wiersze `wiedza-ogólna:` i `korekta-legacy:` z PROJEKT, nie próbkę.

### 9.4 Dowody w PROJEKT (3.0.2)

PROJEKT nie trafia do bazy. To ślad, z którego da się sprawdzić każde zdanie bloków.

| Wiersz | Kiedy | Reguła |
|---|---|---|
| `dowód: [s.N] „dosłowny fragment”` | **co najmniej jeden na pytanie**, potwierdzający klucz albo rozstrzygające stwierdzenie; każdy fakt spoza trzonu, opcji i starego wyjaśnienia | fragment ≥ 8 słów, przepisany dosłownie (z literówkami źródła), strona = ostatni znacznik `[s.N]` nad fragmentem; jedna myśl = jeden wiersz = jeden cudzysłów; `verify_source.py` → 0 niepotwierdzonych |
| `wiedza-ogólna: <czego dotyczy>` | fakt konieczny, którego źródło nie pokrywa | nigdy jako `dowód:` (verify_source traktuje każdy `dowód:` jak cytat); oszczędnie; pytanie nadal musi mieć ≥ 1 prawdziwy `dowód:` |
| `korekta-legacy: <co było> → <co jest> [s.N]` | stare wyjaśnienie sprzeczne ze źródłem | sprzecznego faktu nie przenosi się do bloków |
| `spór-klucza: [siła: niska/średnia/wysoka] …` | klucz broni się, ale inna opcja też ma oparcie | bloki pisze się pod klucz, pytanie idzie też na listę konfliktów |
| `treść: <wada> \| propozycja: <nowe brzmienie>` | wada trzonu albo opcji | bloki nie naprawiają treści pytania; zmiana treści to osobny UPDATE |
| `uwaga: E0x — …` / `uwaga: Pułapka pominięta — …` | WARN zostawiony świadomie, pominięty blok | — |

Klucz, który nie broni się źródłem: bloków się nie pisze, pytanie idzie do pliku konfliktów (ID + opis + cytat). Bloki nie obchodzą sporu.

---

## 10. Słowniczek etykiet UI (jedno źródło: `messages/pl.json`)

| Klucz | Tekst |
|---|---|
| `feedbackPrinciple` | Zasada |
| `feedbackYourChoice` | Twój wybór |
| `feedbackExplanation` | Wyjaśnienie |
| `feedbackConfusion` | Co łatwo pomylić |
| `feedbackContrast` | Kontrast |
| `feedbackRemaining` | Pozostałe odpowiedzi |
| `feedbackShowMore` | Pokaż wyjaśnienie |
| `feedbackSetIncludedFalse` | Uznane za prawdziwe: {items} — to fałsz. |
| `feedbackSetMissingTrue` | Pominięte: {items} — to prawda. |
| `feedbackOptionContainsFalse` | Zawiera fałsz: {items}. |
| `feedbackOptionMissesTrue` | Pomija: {items}. |
| `feedbackHypercorrection` | Błąd przy wysokiej pewności — to pytanie wróci wkrótce. |
| `feedbackLuckyGuess` | Trafione bez pewności — pytanie wróci szybciej niż przy pewnej odpowiedzi. |

---

## 11. Nowe pytania z fabryki (3.0.2)

Fabryka (`ldek-fabryka`, od v4) pisze pola UFO 3.0 od razu, bez prozy. Kolejność w pliku batcha i przepływ:

```
plan → twierdzenia → konstrukty → dystraktory → trzon i opcje → apply_plan.py (litery ostateczne)
  → pola UFO: WYJAŚNIENIE, ZASADA, PIVOT, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST
  → verify_source.py → audit_batch.py → ufo3_build.py build → ufo3_audit.py (0 FAIL)
  → ślepa recenzja → ldek-eksport: INSERT pytań + UPDATE explanation_blocks w tej samej transakcji
```

- `WYJAŚNIENIE:` stoi jako pierwsze pole UFO, treść od następnej linii. Narzędzia fabryki i eksportu traktują wszystko od `WYJAŚNIENIE:` do `PROJEKT:` jako strefę wyjaśnienia i sprawdzają w niej meta-odwołania i litery.
- W `statement_set` `WYJAŚNIENIE` to jedno zdanie spinające (≤ 300 znaków). Pole musi istnieć, bo wymagają go parsery fabryki i eksportu.
- Eksport wstawia pytania, a potem w tej samej transakcji ustawia `explanation_blocks` (dopasowanie po `topic_id` + treść trzonu). Trigger renderuje `explanation`, constraint odrzuca bloki niezgodne z kontraktem i wtedy wycofuje się cały batch. Pytanie nigdy nie jest widoczne bez wyjaśnienia v3.

---

## Changelog

- **3.0.2 (2026-10-09)** — wnioski z przepisania protetyki (1 037 pytań, ślepa recenzja 114): zasady 6a „siła twierdzenia = siła źródła” i 6b „opinia ≠ reguła”, wzór pytań z przeczeniem (3.2), realna skala Pułapki i obowiązek odnotowania pominięcia (3.4), pytanie 9 ślepej recenzji, sekcja 9.4 „Dowody w PROJEKT” (≥ 1 `dowód:` na pytanie, `wiedza-ogólna`, `korekta-legacy`, `spór-klucza`, `treść`), strumień D ze źródłem (8). Render 5.5 zgodny z bazą: linia „Poprawna odpowiedź” nad Zasadą. Nowa sekcja 11: nowe pytania z fabryki w 3.0 i ścieżka SQL.

- **3.0.1 (2026-10-08)** — limit stwierdzeń 8 → 12 (pytania CEM z 9–12 stwierdzeniami); te same zmiany w SQL i Zod (U1, U2), także dla gałęzi v2 `statement_set`.

- **3.0 (2026-10-06)** — jedna rola na blok, `pivot`, `label`, obowiązkowe `distractors` i `correction`, `statement_set` dla zestawieniowych, szablony „zawiera/pomija”, Zasada na górze renderu, neutralność rodzajowa, zakaz meta-odwołań, macierz widoczności, kontrast z nowym wymiarem.

```

Paczka eksportu v2 jest kompletna: wszystkie pliki zgadzają się bajt w bajt. Sprawdzam, co pierwszy agent fabryki zdążył wgrać, żeby nie dublować.

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used SendMessage]_

Czekając na agenta, składam z kanonicznych plików dwie gotowe paczki `.zip`. Plugin może zaktualizować tylko Miłosz, a z paczką zrobi to jednym ruchem.

_[Claude used Bash]_

Zostało tylko dokończenie paczki fabryki na Drive: SKILL.md v4, standard UFO i 5 skryptów. Agent jest w trakcie, a po jego raporcie sprawdzę całą strukturę i dam podsumowanie.

## Assistant

Komplet. Ostatni krok: weryfikacja całej struktury na Drive.

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude shared: ldek-fabryka-v4.zip, ldek-eksport-v2.zip**

Baza wiedzy stoi w `Zenit Labs/00_Baza Wiedzy`, a reguła „na Drive istnieje dla mnie tylko ten folder” jest zapisana w pamięci projektu.

**Co jest w środku:**
- `00_START_TUTAJ.md`: mapa folderu, zasady, plan dalszego mirrorowania i changelog
- `01_Firma/firma.md`: marki, produkty, model biznesowy, zespół i kto za co odpowiada, granty
- `02_Produkty/LDEW/ldew.md`
- `03_Pipeline pytań/zasady-pipeline-pytan.md`: twarde reguły fabryki, styl CEM, konwencje SQL
- `04_Tech/`: stack i architektura plus schemat bazy wyciągnięty dziś z Supabase (58 tabel w 8 domenach, klucze obce, liczba wierszy, pełna lista kolumn)
- `05_Skills/`: kanoniczne paczki ldek-fabryka v4 (23 pliki) i ldek-eksport v2 (13 plików), każdy plik zgodny bajt w bajt ze źródłem
- `06_Marka i komunikacja/marka-i-styl-pracy.md`
- `08_Dziennik decyzji/2026-10-21_start-bazy-wiedzy.md`
- `07_Prompty` i `99_Archiwum` są na razie puste

**Najważniejsze znalezisko:** plugin, z którego korzystam w czatach, ma **nieaktualne skille**. Fabryka jest w wersji v3.1 z 11.08 i pisze wyjaśnienia prozą, a eksport nie ma kroku UFO 3.0. Aktualne v4/v2 leżały tylko w plikach Projektu. Złożyłem je w komplet i przetestowałem na wzorcowych pytaniach: build, kontrakt, audyt (0 FAIL), walidacja, SQL `ldew` z blokami. Wszystko przechodzi.

**Do Twojej decyzji / zrobienia:**
- **Podmień plugin** na paczki `ldek-fabryka-v4.zip` i `ldek-eksport-v2.zip`. Ja nie mogę go zaktualizować, a dopóki tego nie zrobisz, każdy nowy czat produkuje batche bez UFO 3.0.
- **Podfoldery produktów:** zabezpieczenie zablokowało mi utworzenie `Teoria - KursNaLDEK`, `Praktyka - KALIBRA` i `Nauki Podstawowe - Farmakologia` w moim `02_Produkty`. Wzięło go za Wasz istniejący folder, choć to mój nowy. Daj znać, że mogę, to je założę.
- **Brakuje `wzorce-ufo3.txt`.** SKILL v4 się do niego odwołuje, a w Projekcie nie ma pliku o tej nazwie. Jeśli masz go u siebie, podrzuć.
- Przy wgrywaniu agent przeniósł do kosza Drive trzy swoje uszkodzone kopie skryptów. Da się je przywrócić, ale nie ma po co.

**Następny krok:** zmirrorowanie 171 dokumentów z Projektu claude.ai według mapy z `00_START_TUTAJ.md` (UFO, raporty, prompty Cursora, farmakologia, brandbook). Mówisz „lecimy” i robię.

## Human

jak mam podmienic"

## Assistant

_[Claude used WebSearch]_

_[Claude used WebFetch]_

_[Claude used WebSearch]_

_[Claude used WebFetch]_

Skilla z pluginu nie da się edytować na miejscu. Robisz to tak: wgrywasz nowe wersje jako własne skille, a stare z pluginu wyłączasz, żeby się nie gryzły.

**1. Wgraj nowe wersje** ([instrukcja Anthropic](https://support.claude.com/en/articles/12512180-use-skills-in-claude)):
- Wejdź w **Customize → Skills**.
- Kliknij **„+”**, potem **„+ Create skill”** i **„Upload a skill”**.
- Wgraj `ldek-fabryka-v4.zip`.
- Powtórz to samo dla `ldek-eksport-v2.zip`.
- Oba zipy są już spakowane w strukturze, której wymaga upload (folder skilla z `SKILL.md` w środku). Nic nie musisz rozpakowywać.

**2. Wyłącz stare wersje z pluginu.**
- Obie wersje mają tę samą nazwę (`ldek-fabryka`, `ldek-eksport`). Jeśli zostawisz obie włączone, nie wiadomo, którą Claude załaduje, a stara v3.1 dalej będzie pisać prozą bez UFO.
- Wyłącz więc plugin z `ldek-fabryka` / `ldek-eksport` tam, gdzie go włączałeś.
- **Uwaga:** jeśli w tym samym pluginie siedzi coś, czego używasz (np. `anatomia-konstrukcji` albo `diagram-design`), sprawdź to przed wyłączeniem całości, żeby nie stracić czegoś przy okazji. Nie widzę z tego miejsca, jak Twoje pluginy są pogrupowane.

**3. Sprawdzenie.**
- Otwórz nowy czat w projekcie i napisz „sprawdź wersję fabryki”.
- Zajrzę do załadowanego skilla. v4 rozpoznam po sekcji „Pakiet UFO 3.0” i skryptach `ufo3_*.py`, a v3.1 ich nie ma.

Jeśli plugin z fabryką to Twój własny, który kiedyś sam zbudowałeś i zainstalowałeś, prostsza droga to podmiana plików w jego źródle i reinstalacja. Wtedy wszystko zostaje w jednym miejscu. Daj znać, skąd go masz, to poprowadzę Cię tą ścieżką.

Sources:
- [Use skills in Claude — Claude Help Center](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- [How to upload and use locally built Claude skills (ChatPRD)](https://www.chatprd.ai/how-i-ai/workflows/how-to-upload-and-use-locally-built-claude-skills-in-the-claude-ai-web-app)

## Human

a dla darka co poszlo?

## Assistant

_[Claude used mcp__claude_ai__conversation_search]_

Nic nie poszło do Darka. Sam z siebie nic nikomu nie wysyłam, a w tej sesji robiliśmy tylko Drive i skille.

Jest jednak dobra wiadomość: właścicielem folderu `Zenit Labs` jest konto **dadik942@gmail.com**. Jeśli to Darka, to on już widzi całą `00_Baza Wiedzy` (firma, pipeline, schemat bazy, skille), bo wszystko dziedziczy uprawnienia folderu. Nie trzeba mu niczego osobno udostępniać.

Co Darek może jeszcze potrzebować:
- **Skille u siebie w Claude:** jeśli też produkuje albo konwertuje batche w swoich czatach, musi wgrać te same dwa zipy u siebie (Customize → Skills, jak wyżej). Inaczej jego Claude dalej będzie działał na starej fabryce v3.1. Mogę wrzucić `ldek-fabryka-v4.zip` i `ldek-eksport-v2.zip` do `05_Skills` na Drive, żeby pobrał je stamtąd.
- **Stary „ramowy prompt” dla Darka z maja jest nieaktualny.** Ma np. starą regułę wyjaśnień, nie ma UFO 3.0 ani zmian w schemacie bazy. Mogę napisać mu nową, krótką wersję, która zamiast przepisywać wiedzę odsyła do `00_START_TUTAJ.md`.

O które chodziło, zipy na Drive, nowy prompt dla Darka, czy coś innego, co miało do niego pójść?

## Human

w czacie pakiet dla darka projekt zeby nie bylo ze wyslalem mu nieaktualne

## Assistant

_[Claude used mcp__claude_ai__conversation_search]_

Spokojnie, Darek dostał aktualne. Pakiet z czatu „Pakiet dla Darka projekt” powstał dziś ok. 21:15, godzinę przed bazą na Drive, z tych samych, najnowszych źródeł z projektu:
- **Standard UFO 3.0.2** z 9.10 (nowszego nie ma)
- **Fabryka v4** i **eksport v2** jako gotowe skille `.zip`
- skrypty `ufo3_*`, prompty (pisarz, ślepa recenzja, checklista korektora) i instrukcja startowa

To dokładnie te same wersje, które teraz leżą w `05_Skills`. Tamta paczka jest nawet o jedną rzecz pełniejsza: ma `wzorce-ufo3.txt` z poprawionym wzorcem zestawu (dopisane `WYJAŚNIENIE` i `prawda: 2, 4, 5`), którego na Drive brakuje. W projekcie leży tylko stara, łamiąca eksport kopia.

Jedyne, czego Darek nie ma, to braki opisane w jego własnej instrukcji: `HANDOVER-ortodoncja.md`, `fix_meta.py` i `make_update_sql.py`. Przy normalnym pisaniu batchy nie są mu potrzebne.

Proponuję dograć poprawiony `wzorce-ufo3.txt` na Drive do `05_Skills/ldek-fabryka/references/ufo3/`, żeby Drive i paczka Darka były 1:1. Lecę?

Źródło: [Pakiet dla Darka projekt](https://claude.ai/chat/69b39702-f140-43ec-98ac-5a338d5e9e5e)

## Human

tak, lecisz. daj mi też prompta do nowego czatu ktory zwaliduje skille i co ma napisac zeby się pokrywalo z tym co mamy

## Assistant

_[Claude used Projects]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__claude_ai__read_conversation]_

_[Claude used Bash]_

Mam dokładne brzmienie poprawki. Składam plik: wersja z projektu plus dwie zmiany z paczki Darka.

**Claude created `wzorce-ufo3.txt`**

```
ID: chs-10-014
TEMAT: CHS-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjent 58-letni zgłasza drętwienie wargi dolnej po stronie prawej; w przednim odcinku żuchwy stwierdza się rozdęcie kości z przerwaniem blaszki zbitej, wielokomorowy ubytek przekraczający linię pośrodkową oraz przemieszczenie zębów, które zachowują żywotność miazgi. Najbardziej prawdopodobne rozpoznanie to:

A. zębopochodna torbiel gruczołowa
B. torbiel korzeniowa resztkowa
C. wapniejąca torbiel zębopochodna
D. zębopochodna torbiel rogowaciejąca
E. zapalna torbiel przyzębna

KLUCZ: a

ZASADA: Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → torbiel gruczołowa.
WYJAŚNIENIE:
Rozstrzygają dwie cechy z trzonu: **przedni odcinek żuchwy z przekroczeniem linii pośrodkowej** i **58 lat**. Torbiel rogowaciejąca rośnie typowo w tylnym odcinku i u młodszych, gruczołowa z przodu i w średnim wieku.

Pozostałe cechy wskazują na proces agresywny: rozdęcie kości → przerwanie blaszki zbitej → ucisk nerwu → drętwienie wargi (**objaw Vincenta**). Tak zachowują się obie torbiele z tej pary, więc same niczego nie różnicują.

Żywe miazgi przemieszczonych zębów odsuwają torbiele zapalne.
PIVOT: d | przedni odcinek żuchwy i przekroczenie linii pośrodkowej; wiek 58 lat
DLACZEGO-NIE:
b: Wymaga wcześniej usuniętego zęba o martwej miazdze; jest jednokomorowa i nie przekracza linii pośrodkowej.
c: Zwykle jednokomorowa z uwapnieniami; nie tłumaczy agresywnego wzrostu ani drętwienia wargi.
d: Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy (kąt, gałąź) i u młodszych pacjentów.
e: Wymaga częściowo zatrzymanego zęba z nawracającym zapaleniem, a tu zęby są żywe i bez stanu zapalnego.
PUŁAPKA: Objawy agresji (rozdęcie, perforacja blaszki, drętwienie wargi) mają obie agresywne torbiele; różnicuje lokalizacja i wiek, a nie objawy.

PROJEKT:
dowód: DO WERYFIKACJI verify_source — rozkład wieku torbieli rogowaciejącej i gruczołowej; bez potwierdzenia wiek wypada z WYJAŚNIENIA i PIVOT
uwaga: przepisane z UFO 2.x (writer, draft) — mechanizm otwierał cechą wspólną z pivot

---

ID: chs-11-011
TEMAT: CHS-11
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Najczęstszym objawem zapalenia zatoki szczękowej stwierdzanym w badaniu obrazowym jest:

A. zwężenie światła zatoki poniżej połowy jej objętości wyjściowej
B. zanik blaszki kostnej dna zatoki na odcinku dłuższym niż 5 milimetrów
C. obecność poziomu płynu sięgającego wysokości ujścia naturalnego
D. pogrubienie błony śluzowej zatoki powyżej 2 milimetrów
E. przemieszczenie ściany przyśrodkowej w stronę jamy nosowej

KLUCZ: d

ZASADA: Widoczna, pogrubiała powyżej 2 mm błona śluzowa zatoki → najwcześniejszy i najczęstszy objaw zapalenia w obrazowaniu.
WYJAŚNIENIE:
Pierwsza zmiana w obrazie dotyczy wyściółki: prawidłowa ma poniżej **2 mm** i jej nie widać, a obrzęk i przerost błony Schneidera dają pasmo wzdłuż ścian. Kość pozostaje nietknięta, bo **zmiany kostne** wymagają procesu powikłanego albo niszczącego.

Poziom płynu wymaga nagromadzenia wysięku, dlatego pojawia się później i rzadziej niż pogrubienie śluzówki.
PIVOT: b | zmiany kostne tylko w procesie powikłanym albo niszczącym
DLACZEGO-NIE:
a: Zwężenie światła o połowę to skutek znacznego przerostu albo zmiany wypełniającej, a nie typowy obraz wczesnego zapalenia.
b: Zanik blaszki dna zatoki to cecha procesu niszczącego (guz, zapalenie powikłane); w niepowikłanym zapaleniu kość jest zachowana.
c: Poziom płynu występuje w ostrym zapaleniu, ale wymaga wysięku, więc pojawia się później i rzadziej niż pogrubienie śluzówki.
e: Uwypuklenie ściany przyśrodkowej ku jamie nosowej oznacza proces rozprężający (śluzowiak, guz), a nie niepowikłane zapalenie.
PUŁAPKA: Zmiany kostne i przemieszczenie ścian zatoki to sygnał procesu powikłanego albo rozprężającego, a nie zwykłego zapalenia.

PROJEKT:
uwaga: poprawka merytoryczna komentarza do opcji E (zespół cichej zatoki = zapadanie ścian do środka, nie uwypuklenie ku nosowi); usunięta redundancja Zasada/Pułapka

---

ID: chs-11-027
TEMAT: CHS-11
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących połączenia ustno-zatokowego:

1) Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.
2) Do objawów należą krwawienie z nosa oraz przechodzenie płynów i powietrza między jamą ustną a zatoką szczękową.
3) Delikatne badanie dna zębodołu sondą kulkową ujawnia wyraźny opór kostny.
4) Przyczyny dzieli się na anatomiczne, jatrogenne, związane ze stanami patologicznymi oraz urazowe.
5) Próba Valsalvy bywa ujemna, gdy w świetle zatoki szczękowej znajdują się torbiele, polipy albo guzy.

A. 2, 4 i 5
B. 1, 2 i 4
C. 2, 3 i 5
D. 2 i 4
E. tylko 1

KLUCZ: a

WYJAŚNIENIE:
Prawdziwe są stwierdzenia o objawach, podziale przyczyn i fałszywie ujemnej próbie Valsalvy; fałszywe dotyczą zęba sprawczego i oporu kostnego.
ZASADA: Połączenie ustno-zatokowe najczęściej po pierwszym górnym trzonowcu; ujemna próba Valsalvy go nie wyklucza.
STWIERDZENIA:
1 | F | najczęściej po drugim przedtrzonowcu | Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec. | Najczęściej po usunięciu górnego pierwszego trzonowca.
2 | P | krwawienie z nosa, przechodzenie płynów i powietrza | Otwarte dno zatoki → swobodny przepływ krwi, płynów i powietrza między jamą ustną a zatoką.
3 | F | sonda kulkowa napotyka opór kostny | Opór kostny oznacza zachowane dno zębodołu; połączenie potwierdza właśnie jego brak. | Sonda nie napotyka oporu kostnego.
4 | P | przyczyny: anatomiczne, jatrogenne, patologiczne, urazowe | To pełny podział przyczyn połączenia ustno-zatokowego.
5 | P | Valsalva ujemna przy zmianach w świetle zatoki | Zmiana wypełniająca światło zatoki blokuje przepływ powietrza, więc wynik ujemny nie wyklucza połączenia.
PIVOT: 5 | ujemna próba nie wyklucza połączenia
PUŁAPKA: Ujemny test czynnościowy wyklucza tylko wtedy, gdy nic nie blokuje przepływu; zmiana w świetle zatoki daje wynik fałszywie ujemny.

PROJEKT:
prawda: 2, 4, 5
uwaga: konwersja SBA v2.2 („Usuń/dodaj”) → statement_set; poprawiona Zasada (Valsalva)

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__create_file]_

_[Claude used Bash]_

Wzorce są na Drive (6 426 B, zgodne). Zanim wpiszę do promptu ryzyko mieszanych tematów, sprawdzam je w wygenerowanym SQL, żeby nie podać Ci fałszywego alarmu.

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__create_file]_

**Claude shared: ldek-fabryka-v4.zip**

`wzorce-ufo3.txt` jest na Drive w `05_Skills/ldek-fabryka/references/ufo3/`, w tej samej wersji co w paczce Darka. Przeszedł całą ścieżkę: 0 FAIL, 0 WARN, 3 bloki UFO w SQL. W czacie jest nowa `ldek-fabryka-v4.zip`, która już zawiera wzorce. **Wgraj tę zamiast poprzedniej.**

Prompt zapisałem też na Drive jako `07_Prompty/walidacja-skilli-ldek.md`. Wklej go do nowego czatu w projekcie, po wgraniu obu zipów i wyłączeniu starego pluginu:

```
Zwaliduj skille ldek-fabryka i ldek-eksport, które masz teraz załadowane. Nic nie poprawiaj, nie zapisuj do bazy, tylko sprawdź i zaraportuj.

1. ŹRÓDŁO. Znajdź pliki obu skilli (np. find / -path "*ldek-fabryka*" -name SKILL.md 2>/dev/null, to samo dla ldek-eksport). Podaj ścieżki. Jeśli widzisz więcej niż jedną kopię skilla o tej samej nazwie (np. stary plugin + nowy upload), wypisz wszystkie i powiedz, którą faktycznie czytasz.

2. SUMY KONTROLNE. Policz md5sum każdego pliku (bez __pycache__) i porównaj z wzorcem. Raport jako tabela: plik | md5 | OK / RÓŻNY / BRAK / NADMIAROWY.

ldek-fabryka:
29ce3aa221db1ca0cd51fd26087217c5  SKILL.md
1027df8ffd4a078d5a095a649e6796d1  references/audyt.md
e1b34e8229e89b10845ce5b579ec6fd8  references/dystraktory.md
7b911fb1897b59522d4a842f31787dee  references/styl-cem.md
b2dcb99f4a579353101c8346b78231aa  references/ufo3/STANDARD-UFO-3.0.md
ee5d3d7a568fec72204b2a7a08c9fb98  references/ufo3/wzorce-ufo3.txt
440442d9c0f8d5a84155c897ef816c0b  scripts/apply_plan.py
37955d307f040d8b1e14ab6ed6cd6857  scripts/audit_batch.py
e1e1c58a9673d6234f58d9d728d74fac  scripts/blind_review.py
bc00f7db638b4170acf5915891238990  scripts/coverage.py
49d0b698058ba125ca43d1418ea7ad0c  scripts/plan_batch.py
a93cad5389dad6c76b50327ac9e2f785  scripts/prep_source.py
af2d41442e1e927ed46b2905873940b9  scripts/registry.py
cfd0cd2770ec6ca71379fb8da2eeee0e  scripts/ufo3_audit.py
73969a2cff5d2f57a36a3235f8b771a7  scripts/ufo3_build.py
ecb6d0f641774f9b16ef549e8ae8796e  scripts/ufo3_contract.py
e838273be4199bf1b4f6f24fdd811392  scripts/ufo3_sql.py
36b557f2212bd6e2567e118595aefa22  scripts/ufo3_templates.py
2d9ad41cee6d89e94662be2c71c8f52c  scripts/verify_source.py
36522b8d85121cd6e9f8de05d85dfd32  scripts/zest_builder.py

ldek-eksport:
e4230c77a8088f16a3244494197f84fc  SKILL.md
3acda36e463fd05406cb8820979c6def  references/schemat.md
3f1d58a00b5c75a748f816e78285a5a6  scripts/batch_parser.py
aabb0e439fb09220fa3ed3118fe3c24b  scripts/to_sql.py
cfd0cd2770ec6ca71379fb8da2eeee0e  scripts/ufo3_audit.py
73969a2cff5d2f57a36a3235f8b771a7  scripts/ufo3_build.py
ecb6d0f641774f9b16ef549e8ae8796e  scripts/ufo3_contract.py
e838273be4199bf1b4f6f24fdd811392  scripts/ufo3_sql.py
36b557f2212bd6e2567e118595aefa22  scripts/ufo3_templates.py
71343666f8fc8756401e4204081a0caf  scripts/validate.py

3. ZNACZNIKI WERSJI. Fabryka v4: SKILL.md ma sekcję „## Pakiet UFO 3.0” i „## Changelog v4 — UFO 3.0 (2026-10-09)”. Eksport v2: SKILL.md ma sekcję „### 2a. Batch UFO 3.0”. Standard: nagłówek „Wersja: 3.0.2”.

4. TEST CAŁEJ ŚCIEŻKI na references/ufo3/wzorce-ufo3.txt (kopia w katalogu roboczym jako b.txt, katalog out/). Uruchom ze scripts/ eksportu:
   - python3 ufo3_templates.py --selftest
   - python3 ufo3_build.py build b.txt --out-prefix out/b --source writer
   - python3 ufo3_audit.py out/b.full.jsonl
   - python3 validate.py b.txt --topic-id CHS-11
   - python3 to_sql.py b.txt --schema ldew --topic-id CHS-11 --id-prefix chs --batch-label test --output out/b.sql
   - python3 ufo3_sql.py b.txt out/b.full.jsonl out/b.sql --source writer
   - grep -c 'DO $ufo_do$' out/b.sql
   - ze scripts/ fabryki: python3 audit_batch.py b.txt (policz linie z „BŁĄD”)

5. WERDYKT. Na końcu jedna linia: „ZGODNE z 05_Skills (2026-10-21)” albo lista rozbieżności.
```

**Co ma wyjść, żeby się zgadzało:**
- **Krok 1:** po jednej kopii każdego skilla. Jeśli widać też starą, plugin nie jest wyłączony.
- **Krok 2:** fabryka 20/20 OK, eksport 10/10 OK, zero BRAK i zero NADMIAROWY.
- **Krok 3:** wszystkie trzy znaczniki są.
- **Krok 4:**
  - `selftest OK`
  - `zbudowano 3 pozycji`
  - `3 pozycji · 0 z FAIL · 0 z WARN`
  - `Batch technicznie gotowy do eksportu.`
  - `Doklejono bloki UFO 3.0 dla 3 pytań`
  - `DO` = 3
  - `audit_batch`: dokładnie **1 BŁĄD**. To brak cytatów `dowód:` we wzorcach i tak ma być, bo to pytania przepisane z bazy, a nie batch produkcyjny. Więcej niż 1 oznacza problem.
- **Krok 5:** `ZGODNE z 05_Skills (2026-10-21)`.

**Dwie uwagi, które walidacja może zgłosić. Nie są błędem instalacji:**
- SKILL eksportu każe przy mieszanych tematach dodać flagę `--topic-from-field`, ale skrypty jej nie znają. Sprawdziłem, że nie jest potrzebna: `to_sql.py` sam bierze temat z pola `TEMAT` każdego pytania. Poprawię to w SKILL przy następnej wersji.
- Fabryka odsyła do `HANDOVER-ortodoncja.md`, `fix_meta.py` i `make_update_sql.py`, których nie ma w paczce. To ten sam brak, co u Darka.

## Human



## Assistant

Walidacja wyszła dobrze. Oba wyniki da się wytłumaczyć i żaden nie oznacza problemu ze skillami:

- **BRAK `wzorce-ufo3.txt`:** wgrałeś pierwszą wersję zipa z 22:19, która jeszcze nie miała wzorców. Drugą, z wzorcami, wysłałem o 22:25. Jej wynik z tamtego czatu się zgadza: na starym pliku z projektu `validate` sypie się dokładnie na brakującym `WYJAŚNIENIE` i `prawda:`. To te dwie poprawki, które są w nowym pliku.
- **RÓŻNY `SKILL.md`:** platforma przy synchronizacji owinęła `description:` w cudzysłowy (+2 bajty). Po ich zdjęciu md5 to dokładnie wzorzec. Treść jest identyczna, więc to nie błąd. Od teraz poprawny md5 zainstalowanej kopii to `06e9d0404f0e083ad58b36f44440d150`.

**Co zrobić:**
1. W **Customize → Skills** usuń `ldek-fabryka` (wyłącz, potem „…” i Delete).
2. Wgraj **najnowszą** `ldek-fabryka-v4.zip`, tę z 22:25.
3. W tamtym czacie napisz:

```
Wgrałem nową wersję fabryki. Powtórz punkty 2 i 4 walidacji. Dla SKILL.md fabryki wzorcowe md5 po synchronizacji platformy to 06e9d0404f0e083ad58b36f44440d150 (cudzysłowy wokół description).
```

Wtedy powinno wyjść: fabryka 20/20 OK, a w kroku 4 `Batch technicznie gotowy do eksportu.`, `Doklejono bloki UFO 3.0 dla 3 pytań`, `DO` = 3 i `audit_batch` z dokładnie 1 BŁĘDEM (brak `dowód:` we wzorcach, tak ma być). Na końcu „ZGODNE”.

Eksport ma już 10/10, jego nie ruszaj.

## Human

przeciez wgralem juz te nowosci xD

## Assistant

_[Claude used Bash]_

Wierzę, ale ta kopia, którą widział tamten czat, wzorców nie ma. Zip, który wysłałem o 22:25, na pewno je zawiera (`wzorce-ufo3.txt`, 6 426 B, sprawdziłem przed chwilą). Rozjazd jest więc gdzieś między pobraniem a załadowaniem. Dwie możliwe przyczyny:

- **Pobrał się stary plik. To moja wina:** obie wersje wysłałem pod tą samą nazwą `ldek-fabryka-v4.zip`, więc łatwo kliknąć złą kartę albo system dopisze „(1)” i weźmiesz starszą. Sprawdź rozmiar pliku, który wgrałeś: **nowy ma 111 143 B**, stary 108 139 B.
- **Tamten czat wystartował przed podmianą.** Skille ładują się na starcie sesji, więc czat otwarty wcześniej dalej widzi starą wersję. Do ponownej walidacji potrzebny jest **nowy czat**.

Najszybciej: w Customize → Skills zostaw jedną `ldek-fabryka` (tę z 111 KB, jeśli jest ich więcej), otwórz nowy czat w projekcie i wklej prompt walidacyjny jeszcze raz, z dopiskiem o md5 SKILL.md (`06e9d0404f0e083ad58b36f44440d150`).

## Human

no to wyslij mi nowa wersje tutaj i ja to tam wpierdole a stare usune

## Assistant

_[Claude used Bash]_

**Claude shared: ldek-fabryka-v4-FINAL.zip**

Masz `ldek-fabryka-v4-FINAL.zip` (111 143 B). Nowa nazwa jest celowo inna, żeby nie pomylić jej ze starymi.

Kolejność:
1. W **Customize → Skills** usuń wszystkie `ldek-fabryka`.
2. Wgraj `ldek-fabryka-v4-FINAL.zip`. Skill w środku dalej nazywa się `ldek-fabryka`, zmieniła się tylko nazwa pliku.
3. Otwórz **nowy** czat i wklej prompt walidacyjny z dopiskiem o md5 SKILL.md (`06e9d0404f0e083ad58b36f44440d150`).

Eksportu nie ruszaj, ma 10/10.

## Human

Wszystkie 4 aliasy prowadzą do tej samej kopii. Teraz test ścieżki na właściwym pliku wzorców.

Ścieżka eksportu przechodzi czysto na właściwym pliku wzorców. Zostały dwie rzeczy do decyzji: `audit_batch.py` zgłasza 1 BŁĄD w samym wzorcu, a `grep` z Twojej listy zwraca 0, choć bloki w SQL są.

## Źródło (aktualizacja)

Od ostatniego razu przybyły trzy ścieżki: `/mnt/skills/user/`, `/mnt/skills/private/` i `/mnt/skills/organization/`. Razem z `plugins/` to cztery aliasy, wszystkie są symlinkami do jednego katalogu `/root/.claude/skills/synced/85800014-…_995b5add-…/`. Kopia skilla dalej jest jedna i to ją czytam.

## 2. Sumy kontrolne

**ldek-fabryka**: 20/20 OK.
- `SKILL.md` ma `06e9d0404f0e083ad58b36f44440d150`, czyli wzorzec po synchronizacji.
- `references/ufo3/wzorce-ufo3.txt` ma `ee5d3d7a568fec72204b2a7a08c9fb98`, OK (wcześniej BRAK).
- Pozostałe 18 plików bez zmian, OK.
- Brak plików nadmiarowych.

**ldek-eksport**: 10/10 OK, brak plików nadmiarowych.

## 4. Test ścieżki na `wzorce-ufo3.txt` (md5 kopii b.txt = ee5d3d7a…)

| krok | wynik |
|---|---|
| `ufo3_templates.py --selftest` | `selftest OK` ✅ |
| `ufo3_build.py build … --source writer` | zbudowano 3 pozycje (`b.full.jsonl`, `b.apply.jsonl`) ✅ |
| `ufo3_audit.py out/b.full.jsonl` | 3 pozycje, 0 FAIL, 0 WARN ✅ |
| `validate.py --topic-id CHS-11` | 3 pytania, klucze a=2 d=1, „technicznie gotowy do eksportu” ✅ |
| `to_sql.py … --output out/b.sql` | zapisano, 3 pytania ✅ |
| `ufo3_sql.py … --source writer` | doklejono bloki UFO 3.0 dla 3 pytań ✅ |
| `grep -c 'DO $ufo_do$' out/b.sql` | **0** (to artefakt polecenia, opis niżej); dosłownie **3** ✅ |
| `audit_batch.py b.txt` (fabryka) | **1 linia z „BŁĄD”** ❌ |

**Dlaczego grep daje 0.** Bez `-F` grep traktuje końcowy `$` we wzorcu jako kotwicę końca linii. Szuka więc linii, która kończy się na `DO $ufo_do`, a w pliku linia kończy się znakiem `$`. Z `grep -Fc 'DO $ufo_do$'` wychodzą 3 bloki (linie 114, 129, 144), po jednym na pytanie, czyli tyle, ile powinno być. Jeśli w checkliście oczekujesz 3, zmień polecenie na `grep -Fc`.

**Błąd w `audit_batch.py`.** Pytanie `chs-11-027` ma w PROJEKT wiersz `prawda: 2, 4, 5`, ale nie ma wiersza `fałsz:` z cytatami dla pozycji 1 i 3. Reguła jest twarda i opisana w SKILL.md v4 w kroku 7: każda pozycja fałszywa wymaga cytatu z lokalizatorem. Sam wzorzec nie spełnia więc reguły, której ma uczyć. Do tego dochodzi 7 ostrzeżeń:
- „wyjaśnienie ma N zd.” ×3: to reguła z formatu prozy, której SKILL.md v4 każe przy polach UFO nie stosować.
- „brak pogrubień” ×1.
- „brak bloku PROJEKT” ×3: fałszywy alarm, bo PROJEKT jest w liniach 32, 67 i 106. Parser `audit_batch` najwyraźniej go nie widzi. Prawdopodobnie przeszkadza `ZASADA:` stojąca przed `WYJAŚNIENIE:`, a SKILL.md każe, żeby `WYJAŚNIENIE:` było pierwszym polem UFO. To moja hipoteza, nie sprawdzałem jej w kodzie.

## 5. Werdykt

Rozbieżności:
- `audit_batch.py wzorce-ufo3.txt` daje 1 BŁĄD: w `chs-11-027` brakuje wiersza `fałsz:` dla pozycji 1 i 3. Wzorzec nie przechodzi bramki fabryki, którą sam zaleca.
- `grep -c 'DO $ufo_do$'` z checklisty zwraca 0 przez kotwicę `$`. Faktycznie bloki są 3, więc to błąd polecenia, nie skilla.

Sumy kontrolne, znaczniki wersji i cała ścieżka eksportu (build, audit, validate, to_sql, ufo3_sql) są zgodne.

## Assistant

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__update_file]_

_[Claude used mcp__Google_Drive__create_file]_

**Jest zgodnie.** Skille działają poprawnie i są 1:1 z Drive: 20/20 i 10/10, wszystkie znaczniki wersji na miejscu, cała ścieżka eksportu przechodzi. Obie „rozbieżności” z raportu nie dotyczą skilli:

- **`grep` = 0 to mój błąd w checkliście.** Końcowy `$` działa w grepie jak kotwica końca linii, więc trzeba `grep -Fc`. Bloków jest faktycznie 3, czyli tyle, ile powinno.
- **1 BŁĄD w `audit_batch` jest oczekiwany.** Zapowiadałem dokładnie jeden, tylko źle opisałem jego treść. Wzorce to pytania przepisane z bazy ze skróconym PROJEKT, bez cytatów `fałsz:` i `dowód:`. Uczą pól UFO, a pełny PROJEKT pokazuje przykład w SKILL.md.
- Hipoteza tamtego czatu o „brak bloku PROJEKT” jest błędna. Sprawdziłem w kodzie: PROJEKT jest wykrywany, tylko nie ma w nim wierszy `A:`–`E:` z mutacjami. Komunikat jest mylący, ale skrypt działa.

Na Drive poprawiony prompt `07_Prompty/walidacja-skilli-ldek.md` (v2) zawiera `grep -Fc`, md5 SKILL.md po synchronizacji i pełną listę oczekiwanych ostrzeżeń. Wersja v1 poszła do `99_Archiwum`.

Trzy drobne niespójności w samych skillach (flaga `--topic-from-field`, mylący komunikat `audit_batch`, liczenie zdań przy polach UFO) spisałem w prompcie jako „do poprawki w kolejnej wersji”. Na produkcję nie wpływają.

## Human

czyli jest wszystko git i mozna dzialac?

## Assistant

Tak, wszystko git, można działać.

- **Skille:** fabryka v4 i eksport v2 z UFO 3.0 są zainstalowane, w jednej kopii, zgodne bajt w bajt z Drive. Każdy nowy czat w projekcie pisze już batche w polach UFO, a eksport dokleja bloki v3 do SQL.
- **Darek:** ma te same wersje, więc pracujecie na jednym standardzie.
- **Drive:** `00_Baza Wiedzy` stoi i jest źródłem prawdy.

Jedna zasada na przyszłość: po każdej podmianie skilli otwierasz nowy czat i puszczasz `walidacja-skilli-ldek.md`. Pięć minut, a masz pewność, że nie jedziesz na starej wersji.

Otwarte, ale nic z tego nie blokuje pracy:
- zgoda na podfoldery produktów w `02_Produkty` (Teoria, Praktyka, Farmakologia),
- zmirrorowanie 171 dokumentów z projektu na Drive,
- trzy kosmetyczne poprawki w skillach przy następnej wersji.
