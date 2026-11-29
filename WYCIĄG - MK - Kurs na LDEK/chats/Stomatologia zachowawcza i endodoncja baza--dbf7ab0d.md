# Stomatologia zachowawcza i endodoncja baza

## Assistant

_[Claude used prepare_session]_

## Human

Podpinam folder z bazą ze stomatologii zachowawczej/endodoncji. CO trzeba z tym robić? powrzucać do supabase jako CEM, rozwiązać, posegregować na tematy (część idzie do endodoncji, bo CEM tego nie rozbija, a my już tak), dorobić wyjaśnienia UFO i zweryfikować to i z książką w txt na dysku zarówno z zachowawczej, jak i endodoncji na dysku https://drive.google.com/drive/folders/1eRN5aw6aiKTd1n8n2UiEG1MLMkNaG1AQ?usp=share_link
https://drive.google.com/drive/folders/1eRN5aw6aiKTd1n8n2UiEG1MLMkNaG1AQ?usp=share_link

Część pytań na zachowawczej mamy poskanowane i powrzucane z jakiejs innej ksiazki. wtedy, jesli mamy bardzo taka zbieznosc - to klasyczny dedup i nie powielamy :) daj znac jak bedziesz gotowy do dzialania i czy wszystko jasne

## Assistant

Robię rozpoznanie: folder, Drive, dotychczasowe zasady pipeline'u i stan bazy. Potem wrócę z planem i pytaniami.

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Projects]_

Ważne odkrycie: w bazie już siedzi 475 pytań CEM-ZAC z poprzedniego wsadu (11.10). Sprawdzam, jak wyglądają nowe PDF-y, co jest w bazie z endodoncji i co leży na Drive.

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__read_file_content]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Oba podręczniki są na Drive (zachowawcza rozdz. 1–23 i endodoncja 1–24, txt). Teraz parsuję oba PDF-y i robię szybki szacunek duplikatów względem bazy.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Nawet lepiej, plik ląduje na dysku. Liczę podobieństwo.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystko jasne, jestem gotowy. Zanim ruszę, rozpoznanie zmieniło trochę skalę roboty, więc najpierw liczby, potem 3 decyzje dla Ciebie.

**Co faktycznie jest w folderze**

- **Część 1** (CEM, zmodyfikowana 01.06.2026): 614 pytań, numery 1–619. Brakuje nr 19, 40, 265, 484 i 527.
- **Część 2** (CEM, wersja z 18.12.2023): 145 pytań.
- **W żadnym PDF-ie nie ma klucza odpowiedzi.** Poprzednio klucz był w zeskanowanej książce, teraz musimy wszystko rozwiązać sami.
- W części 1 jest wklejonych 16 rycin, w części 2 jedna.

**Dedup z tym, co już siedzi w bazie (475 × CEM-ZAC z 11.10)**

- Część 1, pytania 1–476: **469 pokrywa się 1:1** z już wgranymi, z tą samą numeracją. Te ze słabszym dopasowaniem (14, 16, 30, 299, 398, 416) to akurat pytania, które sami poprawialiśmy przy OCR albo w treści. To jest ta „inna książka”, czyli dedup i nie dublujemy.
- Część 1, pytania 477–619: **~141 nowych.** Kilkanaście z nich wygląda jak wewnętrzne dublety CEM ze starymi, np. 550≈161, 558≈116, 529≈459.
- Część 2: **praktycznie całość nowa** (145 pytań). 11 ma zbieżność na granicy i sprawdzę je ręcznie.
- Zostaje więc około **280 nowych pytań** do rozwiązania, opisania w UFO, przypisania do tematów i wgrania.

**Źródła i baza**

- Na Drive są oba podręczniki w txt: zachowawcza (rozdziały 1–23) i endodoncja (rozdziały 1–24).
- W bazie są tematy END-01…END-24 (w tej chwili tylko pytania autorskie, 0 CEM) i ZAC-01…ZAC-23.

**Plan**

1. Parsowanie i naprawa formatowania.
2. Dedup z bazą i wewnątrz CEM. Regułę biorę z poprzedniego wsadu: jeśli treść i opcje są identyczne, pomijam; jeśli treść jest ta sama, a dystraktory inne, zostawiam.
3. Rozwiązanie na ślepo przez kilku niezależnych recenzentów, potem konfrontacja z podręcznikiem. Spory klucza wypisuję osobno.
4. Przypisanie tematu według tego, który podręcznik daje główny dowód: rozdział z endodoncji idzie do END-xx, reszta do ZAC-xx.
5. Bloki UFO 3 z cytatami, potem audyt, druga ślepa recenzja i weryfikacja cytatów.
6. SQL w chunkach: `source='cem'`, idempotentny, pilnuje `source_code`, kończy się `refresh_topic_counts`.
7. Wyniki zapisuję na bieżąco do Twojego folderu Zachowawcza.

**Bonus:** sprawdzę, czy ryciny z części 1 odpowiadają 12 pytaniom, które w bazie są wyłączone z powodu ryciny. Jeśli tak, odblokujemy je przy okazji.

**Decyzje, które muszą być Twoje**

- **Klucz:** masz gdzieś klucz do tych dwóch części, np. z książki z odpowiedziami albo od Darka? Jeśli nie, rozwiązujemy sami, tak jak w punkcie 3. Da się to zrobić, ale to najbardziej ryzykowny element całego wsadu.
- **Stare 475 a endodoncja:** czy pytania endo z już wgranego wsadu (głównie ZAC-17 ze 147 pytaniami CEM, plus część z ZAC-15, 16, 19 i 20) też przenosimy do END-xx? Zmieni się tylko `topic_id`, a historia FSRS zostaje, bo jest przypisana do id pytania. Proponuję **tak**, żeby cała pula CEM była podzielona jednakowo.
- **Pytania 40 i 265:** CEM usunął je z bazy 2026, a u nas są aktywne. Proponuję ustawić `is_active=false`, bez kasowania.

Jak odpiszesz, ruszam od razu.

## Human

to jest tak, że w ksiazce byly rozwiazane, tu musisz rozwiazac sam i UFO dorobic sam. tylko widzisz. jak jest spora czesc zrobiona - to je skipujemy. powinno dojsc troche nowych z zacho i w zasadzie caly blok z endo (bo w ksiazce też byly osobno). Natomiast -  rekrutujesz tylko agentow ile trzeba, nie robisz zadnych pilotów, naprawiasz co trzeba, rozwiazujesz spory, nie robisz duplikatów i konczysz wsadem. Nie wyłączamy nic, bazę przerabiamy taką, jaka jest pierwotna i deployujemy. jak cem usunal pytania a my je naprawilismy - to lepiej zostawic :) Czy teraz wszystko jasne? nie startuj zanim nie wyjansimy wszystkiego.

## Assistant

_[Claude used Bash]_

Prawie wszystko jasne. Przy okazji sprawdziłem, gdzie w PDF-ach siedzą ryciny. Poniżej moje rozumienie. Zostały 2 rzeczy do potwierdzenia.

**Jak to rozumiem**

- **Część 1 (zachowawcza):** 469 pytań, które już są w bazie, skipuję. Dochodzi około 141 nowych (477–619). Rozwiązuję je, dopisuję UFO i przypisuję tematy ZAC-xx z dowodami z podręcznika do zachowawczej.
- **Część 2 (145 pytań) to blok endo.** Treść pokrywa się z rozdziałami podręcznika do endodoncji: kostniwo, zmiany wsteczne miazgi, czynniki humoralne, płukanie, rewitalizacja. Całość idzie do END-01…END-24, z dowodami z podręcznika do endo.
- **Stare 475 zostają tak, jak są.** Nie zmieniam tematów i nie ruszam 40 ani 265.
- **Dedup:** to, co już mamy w bazie, skipuję. Wewnątrz nowego materiału:
  - pytanie z tą samą treścią i tymi samymi opcjami co inne pytanie to duplikat, więc wypada;
  - pytanie z tą samą treścią, ale innymi opcjami to osobne pytanie CEM, więc zostaje, bo bazę bierzemy taką, jaka jest.
  - Graniczne przypadki (np. 550≈161, 558≈116, 529≈459 i 11 z części 2) rozstrzygam ręcznie.
- **Robota:** tylu agentów, ilu trzeba, bez pilotów. Rozwiązanie na ślepo, potem podręcznik i rozstrzygnięcie sporów. Dalej UFO, audyt, SQL w chunkach i deploy. Pliki zapisuję na bieżąco do Twojego folderu.

**Do potwierdzenia**

1. **Ryciny, a „nie wyłączamy nic”.** Rycina jest w części 1 przy 16 stronach, a w części 2 przy jednej. Wśród nich są wszystkie 12 starych pytań, które dziś są wyłączone (58, 80, 102, 112, 136, 164, 188, 202, 226, 266, 286, 319). Z nowych tylko 1–2 pytania mają rycinę: 495/496 i jedno z 94–97 w endo. Do Storage nie mam dostępu, więc proponuję tak:
   - wycinam ryciny i zapisuję je w folderze, z nazwą pliku = id pytania;
   - Ty wrzucasz je w adminie (`question-images`);
   - w tym samym wsadzie aktywuję te 12 starych i nowe pytania z ryciną.

   Pasuje? Jedyny warunek: ryciny musisz wgrać przed odpaleniem SQL. Inaczej przez chwilę będą aktywne pytania bez obrazka.
2. **Nowe pytania endo w części 1.** Rozumiem, że trzymamy się podziału z PDF-ów: część 1 idzie do ZAC (łącznie z jej pytaniami o leczenie kanałowe, czyli ZAC-17, jak w poprzednim wsadzie), a część 2 do END. Dobrze rozumiem? Czy endo z części 1 też ma iść do END?

Jak potwierdzisz te dwa punkty, startuję.

## Human

o to to. dokladnie tak z rycinami. endo z 1 czesci moze też? ale nie wiem. czesc druga to jest tylko endo? XD

## Assistant

Sprawdzam to na treści, zamiast zgadywać.

_[Claude used Bash]_

Nie, część 2 to nie jest samo endo, tylko mieszanka. Mniej więcej 2/3 to endodoncja (miazga, kanały, płukanie, rewitalizacja, resorpcja, kostniwo, ankyloza). Około 1/3 to typowa zachowawcza: próchnica i CAMBRA, systemy adhezyjne, fluoroza wg Deana, klasy II, amalgamat, kształt oporowy, NAthoo, PUW. Do tego kilka pytań z pogranicza: szkliwiak, śluzak, znieczulenie, sedacja, mikroskop, LDF.

W części 1 jest podobnie. Spośród ~141 nowych pytań około 60 ma słowa kluczowe z endo, a w starych 475 było to mniej więcej co drugie.

**Proponuję więc temat według treści, nie według tego, z którego PDF-a pochodzi pytanie.** Dla każdego nowego pytania sprawdzam, który podręcznik daje główny dowód:

- dowód z podręcznika do endo (np. rozdz. 13 „Opracowanie kanałów”, 23 „Resorpcja”, 24 „Chirurgia endo”) → END-xx;
- dowód z podręcznika do zachowawczej (np. rozdz. 9 „Zapobieganie próchnicy”, 4 „Materiały”, 14 „Leczenie próchnicy”) → ZAC-xx;
- pytania z pogranicza (szkliwiak, znieczulenie) dostają temat tam, gdzie podręcznik faktycznie to opisuje. Jeśli żaden nie opisuje, decyduje najbliższy temat, a w raporcie oznaczam takie pytanie jako `wiedza-ogólna`.

Jedna konsekwencja: stare 475 zostają tak, jak są, więc pytania endo z poprzedniego wsadu nadal siedzą w ZAC-15/16/17/19/20. Jeśli kiedyś zechcesz to ujednolicić, przygotuję osobny UPDATE `topic_id` (bez zmiany id, z zachowaniem historii FSRS). Teraz go nie ruszam.

Cała reszta zostaje tak, jak ustaliliśmy:

- duplikaty pomijam;
- rozwiązuję sam i sam piszę UFO;
- ślepe rozwiązanie, potem podręcznik i rozstrzygnięcie sporów;
- tylu agentów, ilu trzeba, bez pilotów;
- ryciny wycinam do folderu z nazwą = id, a w tym samym wsadzie aktywuję te 12 starych pytań;
- na końcu SQL w chunkach i raport.

Daj „go”, jeśli podział według treści Ci pasuje, a ruszam.

## Human

w sumie... mądre. ajde. ruszaj

## Assistant

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

Najpierw ściągam konwencje UFO3 i format wsadu z poprzednich partii.

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Mam konwencje z wsadów ORT i PERIO. Przerzucam podręczniki i narzędzia UFO3 do workspace'u w tle, a sam w tym czasie sprawdzam format wiersza CEM w bazie.

_[Claude used Agent]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Konwencje mam. Teraz porządnie parsuję nowe pytania, zanim agent skończy pobieranie.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Parser czysty: 286 pytań, wszystkie z 5 opcjami. Sprawdzam wzrokowo strony z rycinami, bo kilka obrazków wypada przy pytaniach spoza listy 12 wyłączonych.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `verify_src.py`**

```python
#!/usr/bin/env python3
"""Sprawdza cytaty `dowód: [Z04] „…”` / `[E13] „…”` w praca/<p>.txt względem src/zac/ZNN.txt i src/end/ENN.txt.

  python3 tools/verify_src.py praca/z1.txt

Porównanie po normalizacji (małe litery, białe znaki, myślniki/łączniki przy złamaniu wiersza, cudzysłowy).
Wynik: lista niepotwierdzonych cytatów i pytań bez żadnego potwierdzonego dowodu. Kod wyjścia 1, jeśli są.
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def norm(s: str) -> str:
    s = s.lower().replace("\u00ad", "")
    s = re.sub(r"[‐‑‒–—-]\s*\n\s*", "", s)          # przeniesienie wyrazu
    s = re.sub(r"[„”“\"'‚’`«»]", "", s)
    s = re.sub(r"[‐‑‒–—]", "-", s)
    s = re.sub(r"\s+", " ", s)
    return s.strip()


SRC = {}
for f in glob.glob(f"{ROOT}/src/zac/Z*.txt") + glob.glob(f"{ROOT}/src/end/E*.txt"):
    SRC[os.path.basename(f)[:-4]] = norm(open(f, encoding="utf-8").read())

DOW = re.compile(r"^dowód:\s*\[([ZE]\d{2})[^\]]*\]\s*„(.+)”\s*$")


def main(path):
    raw = open(path, encoding="utf-8").read()
    bad, noev, total = [], [], 0
    for block in re.split(r"(?m)^---\s*$", raw):
        m = re.search(r"(?m)^ID:\s*(\S+)", block)
        if not m:
            continue
        qid = m.group(1); ok = 0
        for line in block.splitlines():
            d = DOW.match(line.strip())
            if not d:
                if line.strip().lower().startswith("dowód:"):
                    bad.append((qid, "zły format", line.strip()[:120]))
                continue
            total += 1
            loc, frag = d.group(1), norm(d.group(2))
            if len(frag.split()) < 6:
                bad.append((qid, "za krótki (<6 słów)", frag[:80])); continue
            if loc in SRC and frag in SRC[loc]:
                ok += 1; continue
            other = [k for k, v in SRC.items() if frag in v]
            if other:
                bad.append((qid, f"zły lokalizator {loc} → faktycznie {other[0]}", frag[:80]))
            else:
                bad.append((qid, f"nie znaleziono w {loc}", frag[:100]))
        if ok == 0:
            noev.append(qid)
    print(f"{path}: cytatów {total}, niepotwierdzonych {len(bad)}, pytań bez potwierdzonego dowodu {len(noev)}")
    for b in bad:
        print("  ✗", *b)
    for q in noev:
        print("  BRAK-DOWODU", q)
    return 1 if (bad or noev) else 0


if __name__ == "__main__":
    sys.exit(max(main(p) for p in sys.argv[1:]))

```

Czekam na pobranie podręczników i narzędzi. Bez nich nie da się zacząć pracy agentów.

_[Claude used Bash]_

Podręczniki są prawie ściągnięte, w tle dochodzą jeszcze narzędzia UFO3. Czekam na nie i potem odpalam agentów.

## Assistant

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Podręczniki są kompletne, 47/47, a rozmiary zgadzają się co do bajta. Narzędzia UFO3 zapisuję sam z projektu.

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

**Claude created `ufo3_build.py`**

```python
"""Builder UFO 3.0: batch.txt → JSONL (tryb build; tryb export z oryginału pominięty).

  python3 ufo3_build.py build  batch.txt  [--out-prefix out/batch] [--source writer]
      → out/batch.full.jsonl (do audytu) + out/batch.apply.jsonl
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


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build")
    b.add_argument("batch")
    b.add_argument("--out-prefix")
    b.add_argument("--source", default="writer", choices=["parser", "converter", "writer", "manual"])
    args = ap.parse_args()
    return cmd_build(args)


if __name__ == "__main__":
    sys.exit(main())

```

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `STANDARD-UFO-3.0.md`**

```markdown
# STANDARD UFO 3.0.2 — wyciąg dla pisarza (Kurs na LDEK)

Pełny standard ma też sekcje o UI i migracji. Tu jest wszystko, czego potrzebuje pisarz bloków.

## 1. Zasady nadrzędne
1. Stałe sloty, ta sama forma zawsze. Kreatywność w treść, nie w formę.
2. Jedna rola na blok. Test: zakryj blok — jeśli nic nie zginęło, blok wypada.
3. Granica decyzji przed opisem: najpierw „co odróżnia klucz od tego, co prawie wybrałem” (pivot), potem „co wiem o kluczu”. Cechy wspólne klucza i pivot nie otwierają wyjaśnienia.
4. Prawda kliniczna ważniejsza niż chwytliwość. Typowa cecha ≠ warunek bezwyjątkowy. Strzałka `→` tylko dla przyczyny→skutku albo krok→krok.
5. Trudne słowa, proste zdania. Terminologia w rejestrze CEM. Sedno w pierwszym zdaniu.
6. Zero nowych faktów bez dowodu (PROJEKT `dowód:`) albo bez pokrycia w treści pytania.
6a. Siła twierdzenia = siła źródła. Źródło mówi „może/często/zwykle/zaleca się” → blok nie mówi „zawsze/wyklucza/jedyny/konieczna”.
6b. Opinia albo jedno badanie ≠ reguła. Odsetki z badań: „w badaniach…”, „opisuje się…”. Bez „według autora/podręcznika”.
7. Komentarz opisuje opcję, nie człowieka („Pasuje wiekiem, ale…”, nigdy „Wybrałeś…”).

## 2. Typy
- `single_best_answer` (SBA): opcje to treści; także pytania o kolejność („1, 2, 3, 4” jako sekwencja), dopasowania („1c, 2b, 3a”), pytania z zestawami, w których szuka się stwierdzeń FAŁSZYWYCH, i opcje typu „odpowiedzi C i D są prawidłowe”.
- `statement_set`: trzon ze stwierdzeniami `1) …`, opcje to zestawy numerów („1, 2 i 5”, „tylko 4”, „wszystkie wymienione”), a klucz = dokładnie zbiór stwierdzeń PRAWDZIWYCH (albo „należących” — np. „wskaż czynniki humoralne”: isTrue = czynnik humoralny). Jeśli pytanie każe wskazać fałszywe stwierdzenia → SBA. Jeśli dwie opcje dają ten sam zestaw albo opcja nie jest zestawem → SBA.

## 3. Bloki
### takeaway — „Zasada”
Jedna rzecz do zapamiętania, fiszka zrozumiała bez pytania. Twardo ≤ 200 zn., redakcyjnie ≤ 140. Jedno zdanie albo `A → B`. Bez boldów, list, „Pamiętaj”. Bez wyliczanki 4+ elementów z `+`. Nie samo powtórzenie klucza.

### distractors — SBA, komentarz do KAŻDEJ opcji poza kluczem
Dlaczego opcja kusi i gdzie rozumowanie się łamie. Redakcyjnie ≤ 22 słowa, jedno zdanie. Zachowaj kwalifikator opcji („zawsze”, „nigdy”, „wyłącznie”, „jedynie”, „główn-”, „dopiero”, „natychmiast”, „każd-”, „wszystk-”, „tylko”, „bez ”) i obal zdanie Z tym kwalifikatorem. Nie obalaj tego, co w opcji prawdziwe. Zakaz trybu rozkazującego, drugiej osoby, liter opcji.
**Pytania z przeczeniem** („fałszywe”, „nie jest”, „z wyjątkiem”, „nie wystąpi”): klucz = jedyne zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe: „Trafne: …” / „Występuje: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.

### correctReason — „Wyjaśnienie” (SBA obowiązkowe)
Twardo ≤ 900 zn., redakcyjnie ≤ 70 słów, 2–3 akapity po 1–2 zdania.
1. Akapit 1 = granica decyzji: dane z trzonu → kryterium z pivot → decyzja. Musi zawierać słowa z `pivot.criterion` i choć jedno słowo treściowe z trzonu.
2. Akapit 2 = mechanizm (łańcuch przyczynowy).
3. Akapit 3 (opcjonalnie) = granica stosowania, wyjątek.
Bold 1–3 na całość: nazwa jednostki, kryterium, wartość progowa. Nigdy całe zdania. Ostatni akapit nie powtarza Zasady.
W statement_set: `WYJAŚNIENIE:` = jedno zdanie spinające ≤ 300 zn. (pole musi istnieć).

### trap — „Co łatwo pomylić” (opcjonalne)
Heurystyka przenośna, celuje w pivot (musi dzielić słowo treściowe z opcją/stwierdzeniem pivot albo z kryterium). ≤ 220 zn. Podobieństwo do Zasady ≥ 0,5 = FAIL (C07), 0,35–0,5 = WARN. Uczciwą Pułapkę da się napisać w ok. 60% pytań; brak to nie wada — wtedy w PROJEKT `uwaga: Pułapka pominięta — <powód>` i puste `PUŁAPKA:`.

### contrast — „Kontrast” (opcjonalne)
Tabela `| Cecha | X | Y |`, nagłówek + max 4 wiersze, 2–3 kolumny, komórka ≤ 80 zn. (redakcyjnie ≤ 40). Musi mieć wiersz z cechą nieobecną w Wyjaśnieniu.

### pivot (niewidoczne)
SBA: `PIVOT: <litera dystraktora> | <kryterium ≤ 120 zn., bez pełnych zdań>` — najsilniejszy dystraktor. statement_set: `PIVOT: <numer stwierdzenia> | <kryterium>` — stwierdzenie, które najczęściej się myli.

### STWIERDZENIA (statement_set)
Wiersz na stwierdzenie: `n | P/F | etykieta | uzasadnienie | korekta`
- etykieta: uchwyt rzeczownikowy ≤ 60 zn. (≤ 40 przy 9+ stwierdzeniach);
- uzasadnienie ≤ 250 zn.: dlaczego prawda/fałsz, dokładnie w elemencie przesądzającym;
- korekta: tylko dla F, obowiązkowa, ≤ 160 zn. — jak brzmi prawda; dla P kolumny nie ma (4 kolumny);
- nigdy znaku `|` w treści komórek.
`optionStatements` liczy skrypt z tekstu opcji.

## 4. Reguły twarde na każdym tekście
T1 zero liter opcji („odpowiedź B”, „opcja C”) · T2 zero nagłówków markdown · T3 zero emoji · T4 zero meta-odwołań („zgodnie z materiałem”, „według podręcznika/autorów/źródła”, „materiał podaje”, „jak podano”, „w tym podziale”) · T5 zero form -łeś/-łaś · T6 zero trybu rozkazującego na początku komentarza · T7 zero „wszystkie/żadne z powyższych” · T8 zero prostego cudzysłowu `"` (tylko „ ”) · T9 zero TODO.
Dodatkowo w blokach: zero słów „książka/podręcznik/źródło/materiał/rozdział”, zero nazwisk autorów podręcznika, zero liter opcji.

## 5. Język
Bold 1–3 w Wyjaśnieniu, 0 w Zasadzie, ≤ 1 w dystraktorze i Pułapce. Kursywa: łacina, nazwy gatunkowe. Liczby z jednostką i spacją (`2 mm`), zakresy półpauzą (`1–2 mm`). Formy bezosobowe. Zakazane: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.

## 6. Dowody w PROJEKT (nie trafia do bazy)
| Wiersz | Reguła |
|---|---|
| `dowód: [Z04] „dosłowny fragment”` / `dowód: [E13] „…”` | ≥ 1 na pytanie, potwierdza klucz albo rozstrzygające stwierdzenie; fragment ≥ 8 słów skopiowany DOSŁOWNIE z pliku (z literówkami OCR); lokalizator = plik rozdziału (Z01–Z23 zachowawcza, E01–E24 endodoncja); jedna myśl = jeden wiersz = jeden cudzysłów „…” |
| `wiedza-ogólna: <czego dotyczy>` | fakt konieczny, którego podręczniki nie pokrywają; oszczędnie; nigdy jako `dowód:` |
| `spór-klucza: [siła: niska/średnia/wysoka] …` | klucz broni się, ale inna opcja też ma oparcie |
| `zmiana-treści: <co> — <dlaczego> [Z..]` | każda zmiana trzonu/opcji/klucza względem CEM |
| `ślepo: <litera>` | Twoja odpowiedź przed sięgnięciem do podręcznika |
| `uwaga: …` | WARN zostawiony świadomie, Pułapka pominięta itp. |

## 7. Wzorzec SBA (fragment)
```
ZASADA: Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → torbiel gruczołowa.
WYJAŚNIENIE:
Rozstrzygają dwie cechy z trzonu: **przedni odcinek żuchwy z przekroczeniem linii pośrodkowej** i **58 lat**. Torbiel rogowaciejąca rośnie typowo w tylnym odcinku i u młodszych, gruczołowa z przodu i w średnim wieku.

Pozostałe cechy wskazują na proces agresywny: rozdęcie kości → przerwanie blaszki zbitej → ucisk nerwu → drętwienie wargi (**objaw Vincenta**). Tak zachowują się obie torbiele z tej pary, więc same niczego nie różnicują.
PIVOT: d | przedni odcinek żuchwy i przekroczenie linii pośrodkowej; wiek 58 lat
DLACZEGO-NIE:
b: Wymaga wcześniej usuniętego zęba o martwej miazdze; jest jednokomorowa i nie przekracza linii pośrodkowej.
c: Zwykle jednokomorowa z uwapnieniami; nie tłumaczy agresywnego wzrostu ani drętwienia wargi.
d: Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy (kąt, gałąź) i u młodszych pacjentów.
e: Wymaga częściowo zatrzymanego zęba z nawracającym zapaleniem, a tu zęby są żywe i bez stanu zapalnego.
PUŁAPKA: Objawy agresji (rozdęcie, perforacja blaszki, drętwienie wargi) mają obie agresywne torbiele; różnicuje lokalizacja i wiek, a nie objawy.
```

## 8. Wzorzec statement_set (fragment)
```
ZASADA: Połączenie ustno-zatokowe najczęściej po pierwszym górnym trzonowcu; ujemna próba Valsalvy go nie wyklucza.
WYJAŚNIENIE:
Prawdziwe są objawy przepływu, podział przyczyn i fałszywie ujemna próba przy zmianie w świetle zatoki.
STWIERDZENIA:
1 | F | najczęściej po drugim przedtrzonowcu | Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec. | Najczęściej po usunięciu górnego pierwszego trzonowca.
2 | P | krwawienie z nosa, przechodzenie płynów i powietrza | Otwarte dno zatoki → swobodny przepływ krwi, płynów i powietrza między jamą ustną a zatoką.
3 | F | sonda kulkowa napotyka opór kostny | Opór kostny oznacza zachowane dno zębodołu; połączenie potwierdza właśnie jego brak. | Sonda nie napotyka oporu kostnego.
PIVOT: 5 | ujemna próba nie wyklucza połączenia
PUŁAPKA: Ujemny test czynnościowy wyklucza tylko wtedy, gdy nic nie blokuje przepływu; zmiana w świetle zatoki daje wynik fałszywie ujemny.
```

## 9. Pytania ślepej recenzji (do samokontroli)
Czy klucz jest jedyną obronną odpowiedzią? Który dystraktor najsilniejszy — czy to pivot? Czy akapit 1 go odcina? Czy któryś blok można usunąć bez straty? Czy Zasada działa jako fiszka? Czy któreś zdanie jest prawdą tylko „w tym źródle”? Czy cecha typowa udaje bezwyjątkową? Czy któreś zdanie mówi mocniej niż źródło?

```

_[Claude used Bash]_

_[Claude used Bash]_

Teraz karta agenta-pisarza.

**Claude created `KARTA-PISARZ-CEM-ZAC.md`**

```markdown
# Karta agenta — baza CEM LDEK „Stomatologia zachowawcza z endodoncją” → klucz + temat + bloki UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii pytań (Kurs na LDEK). Nie łączysz się z bazą, z Drive ani z siecią.
Wszystko masz na dysku. Oddajesz pliki. Katalog roboczy: `/home/claude/zach` (ścieżki względem niego).

## Pliki
| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 (wyciąg) — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md` |
| Lista tematów ↔ pliki rozdziałów | `ref/tematy.md` |
| Szkielet Twojej partii (ID, TYP wstępny, PYTANIE z opcjami) | `scratch/<p>.szkielet.txt` |
| Podręcznik A: Stomatologia zachowawcza, rozdz. 1–23, czysty tekst | `src/zac/Z01.txt … Z23.txt` |
| Podręcznik B: Endodoncja, rozdz. 1–24, czysty tekst | `src/end/E01.txt … E24.txt` |
| Skrypty (nie edytuj) | `tools/ufo3_build.py`, `tools/ufo3_audit.py`, `tools/verify_src.py` |

Tekst podręczników to OCR: bywają sklejone słowa i śmieci. Szukaj `grep -n -i` po kilku wariantach słowa
(rdzeń, liczba, nazwa własna) w OBU podręcznikach: `grep -n -i "rdzeń" src/zac/*.txt src/end/*.txt`.

## Kontekst
To OFICJALNE pytania CEM. CEM nie podaje klucza — Ty go ustalasz. Treść pytania wchodzi do bazy W ORYGINALE.
Ten sam zbiór rozwiązuje niezależnie trzech ślepych recenzentów; rozbieżności rozstrzygam potem ja, więc Twoje
uzasadnienia (dowody) muszą być konkretne.

## Procedura dla każdego pytania
1. **Ślepo:** przeczytaj pytanie i rozwiąż je z własnej wiedzy, ZANIM zajrzysz do podręcznika. Zapisz w PROJEKT `ślepo: <litera>`.
2. **Źródło:** znajdź w podręcznikach fragmenty rozstrzygające klucz (i najsilniejszy dystraktor). Czytaj kontekst wokół trafienia (`sed -n 'X,Yp'`), nie tylko jedną linię.
3. **KLUCZ:** jedna litera a–e. Jeśli podręcznik i wiedza ogólna się rozjeżdżają albo dwie opcje się bronią — wybierz najlepiej udokumentowaną i dopisz `spór-klucza: [siła: niska/średnia/wysoka] …` (1–2 zdania: co przemawia za inną opcją). Każde pytanie MUSI dostać klucz.
4. **TEMAT:** rozdział, w którym leży główny dowód: ZAC-NN (podręcznik A) albo END-NN (podręcznik B), według `ref/tematy.md`.
   Gdy oba podręczniki pokrywają fakt, decyduje ten, który rozstrzyga klucz pełniej. Procedury kanałowe (instrumentarium, opracowanie,
   płukanie, wypełnianie, długość robocza, reendo, chirurgia endo, urazy, rewitalizacja, odbudowa po endo, endo-perio) zwykle END-NN;
   próchnica, materiały do wypełnień, profilaktyka, nadwrażliwość, wady rozwojowe, ergonomia zwykle ZAC-NN. Pytanie spoza obu książek
   (np. znieczulenie, nowotwory) — najbliższy tematycznie rozdział.
5. **TYP:** `T-ZEST` (statement_set) tylko gdy trzon ma stwierdzenia `1)…` i klucz = zbiór stwierdzeń PRAWDZIWYCH/należących. Pytanie
   „wskaż fałszywe stwierdzenia” z zestawami, pytanie o kolejność, o dopasowanie („1c, 2b, 3a”) i wszystko inne → `T-UZUP`/`T-OCEN` (SBA,
   z `DLACZEGO-NIE`). Szkielet ma TYP wstępny „T-ZEST?” — zamień na właściwy.
6. **Treść:** NIE przeredagowujesz pytań CEM i NIE stosujesz reguł długości opcji. Wolno tylko:
   - poprawić oczywistą literówkę/OCR (np. „prawidziwe”, „dysplasio”, brak spacji) → PROJEKT `ocr: <co>`;
   - minimalnie zmienić JEDNĄ opcję albo JEDNO stwierdzenie, gdy bez tego żadna opcja nie jest obronna albo bronią się dwie
     i nie da się wskazać lepszej (pytanie ma być poprawne dziś) → PROJEKT `zmiana-treści: <co było> → <co jest> — <dlaczego> [Z..]`.
   Opcji „wszystkie odpowiedzi są poprawne”, „odpowiedzi C i D…” nie ruszasz (litery w opcjach są dopuszczalne; tasowanie wyłączę).
7. **Bloki UFO** (do ostatecznej treści) — wg standardu: `ZASADA`, `WYJAŚNIENIE` (SBA: ≤ 70 słów, akapit 1 = dane z trzonu → kryterium
   z PIVOT → decyzja, 1–3 boldy; T-ZEST: jedno zdanie ≤ 300 zn.), `PIVOT`, `DLACZEGO-NIE` (SBA, każda opcja poza kluczem, ≤ 22 słowa,
   zachowaj kwalifikatory; pytania z przeczeniem: „Trafne: …”) albo `STWIERDZENIA` (T-ZEST), `PUŁAPKA` (opcjonalnie), `KONTRAST` (opcjonalnie).
   Siła twierdzenia = siła źródła. Zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział” w blokach.
   Zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"`.
8. **PROJEKT:** ≥ 1 `dowód: [Z04] „dosłowny fragment ≥ 8 słów”` (albo `[E13]`) potwierdzający klucz. Kopiuj z wyniku grep, dosłownie,
   jeden fragment z jednej linii/akapitu (bez sklejania kawałków „…”). Fakty spoza książek: `wiedza-ogólna: <czego dotyczy>`.
   Gdy żaden podręcznik nie pokrywa tematu pytania w ogóle: `brak-dowodu: <1 zdanie>` + `wiedza-ogólna: …` (oszczędnie — najpierw
   naprawdę poszukaj w obu książkach).

### Ryciny
`CEM-ZAC-495` → obejrzyj `/home/claude/zach/img/CEM-ZAC-495_p188_0.png`, `CEM-ZAC2-097` → `/home/claude/zach/img/CEM-ZAC2-097_p23_0.png`
(narzędzie Read). Bloki piszesz pod rycinę.

## Format `praca/<p>.txt`
Skopiuj szkielet do `praca/<p>.txt` i wypełniaj (bloki rozdzielone linią `---`):
```
ID: CEM-ZAC-477
TEMAT: END-10
TYP: T-UZUP

PYTANIE:
<trzon bez zmian; stwierdzenia „1) …” w osobnych liniach po pustej linii>

A. …
B. …
C. …
D. …
E. …

KLUCZ: c

ZASADA: …
WYJAŚNIENIE:
…
PIVOT: b | kryterium
DLACZEGO-NIE:
a: …
b: …
PUŁAPKA: …

PROJEKT:
ślepo: c
dowód: [E10] „…”
```
T-ZEST zamiast `DLACZEGO-NIE` ma `STWIERDZENIA:` (`n | P/F | etykieta | uzasadnienie | korekta`), `PIVOT: <numer> | kryterium`.
Pisz plik kawałkami po 6–10 pytań (pierwszy Write, potem dopisuj `cat >> praca/<p>.txt <<'KONIEC'`). Pliki tymczasowe tylko w
`scratch/<p>/`. Nie dotykasz cudzych partii.

## Bramki (po całej partii; poprawiaj, aż przejdą)
```
cd /home/claude/zach/tools
python3 ufo3_build.py build ../praca/<p>.txt --out-prefix ../out/<p> --source writer      # 0 BŁĄD, liczba pozycji = liczba pytań w szkielecie
python3 ufo3_audit.py ../out/<p>.full.jsonl --report ../out/<p>.audyt.md                    # 0 FAIL; WARN ≤ 15% pytań, resztę uzasadnij „uwaga: E0x — …”
python3 verify_src.py ../praca/<p>.txt                                                       # 0 niepotwierdzonych, 0 BRAK-DOWODU
```
Sprawdź też: każde ID ze szkieletu jest w `praca/<p>.txt`, `KLUCZ` ≠ „?”, `TEMAT` ≠ „?”, treść pytań = szkielet (poza logowanymi
`ocr:`/`zmiana-treści:`). Samokontrola na końcu: wylosuj 5 pytań, przeczytaj każde zdanie bloków obok dowodu.

## Raport
`raporty/<p>.md`: wiersz `partia | pytań | T-ZEST | SBA | spór-klucza | zmiana-treści | ocr | brak-dowodu | ślepo≠klucz | WARN`
i listy: `ID — spór-klucza (1 zdanie)`, `ID — zmiana-treści (1 zdanie)`, `ID — ślepo X, klucz Y (dlaczego)`.

Na koniec zwróć ≤ 200 słów: liczby, wszystkie spory klucza (ID + 1 zdanie), zmiany treści, problemy systemowe (np. brak rozdziału).

```

**Claude created `KARTA-SLEPY.md`**

```markdown
# Karta ślepego recenzenta — baza CEM LDEK zachowawcza + endodoncja

Rozwiązujesz pytania egzaminacyjne CEM (stomatologia zachowawcza, endodoncja) BEZ klucza. Twoje odpowiedzi porównam z kluczem
pisarzy; rozbieżności rozstrzygam źródłowo. Pracujesz sam, bez sieci i bazy.

Katalog: `/home/claude/zach`. **Nie otwieraj** katalogów `praca/`, `out/`, `raporty/`, `scratch/`, `kolejka/` ani plików innych
arkuszy — to złamałoby ślepość.

Wolno i trzeba korzystać z podręczników (OCR, czysty tekst):
- `src/zac/Z01–Z23.txt` — Stomatologia zachowawcza (rozdziały 1–23),
- `src/end/E01–E24.txt` — Endodoncja (rozdziały 1–24),
- spis: `ref/tematy.md`. Szukaj `grep -n -i` po kilku wariantach słowa w obu podręcznikach, czytaj kontekst.

Twój arkusz: `slepa/arkusz-<N>.txt`. Przy pytaniu z `[RYCINA: …]` obejrzyj wskazany plik narzędziem Read.

Dla każdego pytania: najpierw odpowiedz z własnej wiedzy, potem sprawdź w podręczniku i ustal ostateczną odpowiedź.
Uważaj na przeczenia („fałszywe”, „nie”, „z wyjątkiem”), pytania o kolejność i zestawy stwierdzeń (zestaw ma zawierać dokładnie
stwierdzenia spełniające polecenie).

Wynik zapisuj na bieżąco (co ~10 pytań dopisuj) do `slepa/odp-<N>.txt`, jedna linia na pytanie:
```
CEM-ZAC-477 | c | 3 | E10: czerwony uchwyt = rozmiar 25 wg ISO, trójkąt = pilnik K
```
Kolumny: kod | litera a–e | pewność 1–3 (3 = pewne ze źródła, 2 = raczej, 1 = zgaduję) | lokalizator rozdziału (Z..|E..|wiedza) + uzasadnienie ≤ 25 słów.
Każde pytanie z arkusza musi mieć linię. Na koniec sprawdź: `grep -c '^CEM' slepa/odp-<N>.txt` = liczba `###` w arkuszu.

Zwróć ≤ 100 słów: liczba odpowiedzi, ile z pewnością 1, pytania, które uważasz za wadliwe (kod + 1 zdanie).

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Wystartowało 8 pisarzy (każdy dostał ~36 pytań, swój podręcznik i bramki) i 3 ślepych recenzentów, którzy rozwiązują wszystkie 286 pytań bez klucza. W tym czasie piszę generator SQL.

**Claude created `make_insert_sql.py`**

```python
#!/usr/bin/env python3
"""Wsad CEM zachowawcza/endodoncja: INSERT nowych pytań + bloki v3 (self-numbering ID per temat).

  python3 tools/make_insert_sql.py out/final.jsonl --chunk 25 --outdir sql/

Wejście: JSONL z polami id(=source_code), topic, text, options, correct_option_id, blocks, active(bool).
Każdy plik sql/NNN.sql = jedno zapytanie INSERT … SELECT (idempotentne: strażnik po source_code).
ID = <prefiks tematu z bazy><MAX+ROW_NUMBER, 3 cyfry>. Trigger renderuje explanation i liczy question_count.
"""
import argparse, json, os, re, secrets

SOURCE_EXAM = "Baza pytań LDEK (CEM) — stomatologia zachowawcza"
BATCH = "cem_zac_ldek_2026/2"


def dq(s: str) -> str:
    while True:
        tag = "$q" + secrets.token_hex(3) + "$"
        if tag not in s:
            return f"{tag}{s}{tag}"


def tq(s: str) -> str:
    # bez średników/backslashy/apostrofów w literałach (narzędzie SQL tnie po średniku)
    assert "¤" not in s and "¦" not in s and "¨" not in s
    if ";" not in s and "\\" not in s and "'" not in s:
        return dq(s)
    enc = s.replace(";", "¤").replace(chr(92), "¦").replace("'", "¨")
    return f"replace(replace(replace({dq(enc)}, '¤', chr(59)), '¦', chr(92)), '¨', chr(39))"


def jq(obj) -> str:
    return f"({tq(json.dumps(obj, ensure_ascii=False))})::jsonb"


def no_shuffle(options) -> bool:
    return any(re.search(r"odpowied|wszystkie|żadn|powyższ|poniższ", o["text"], re.I) for o in options)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("jsonl")
    ap.add_argument("--chunk", type=int, default=25)
    ap.add_argument("--outdir", default="sql")
    a = ap.parse_args()
    rows = [json.loads(l) for l in open(a.jsonl, encoding="utf-8") if l.strip()]
    os.makedirs(a.outdir, exist_ok=True)
    for f in os.listdir(a.outdir):
        if f.endswith(".sql"):
            os.remove(os.path.join(a.outdir, f))
    seq = 0
    files = []
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        vals = []
        for r in part:
            seq += 1
            opts = [{"id": o["id"], "text": o["text"]} for o in r["options"]]
            vals.append(
                f"({seq}, '{r['topic']}', '{r['id']}', {tq(r['text'])}, {jq(opts)}, '{r['correct_option_id']}', "
                f"{jq(r['blocks'])}, {'true' if no_shuffle(opts) else 'false'}, {'true' if r.get('active', True) else 'false'})")
        sql = (
            "WITH src(seq, topic_id, source_code, text, options, key, blocks, noshuf, active) AS (VALUES\n  "
            + ",\n  ".join(vals) + "\n),\n"
            "todo AS (SELECT s.* FROM src s WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = s.source_code)),\n"
            "base AS (SELECT t.topic_id,\n"
            "  (SELECT regexp_replace(q.id, '[0-9]+$', '') FROM public.questions q WHERE q.topic_id = t.topic_id ORDER BY q.created_at LIMIT 1) AS pref,\n"
            "  (SELECT COALESCE(MAX((regexp_match(q.id, '([0-9]+)$'))[1]::int), 0) FROM public.questions q WHERE q.topic_id = t.topic_id) AS mx\n"
            "  FROM (SELECT DISTINCT topic_id FROM todo) t),\n"
            "num AS (SELECT d.*, b.pref || lpad((b.mx + ROW_NUMBER() OVER (PARTITION BY d.topic_id ORDER BY d.seq))::text, 3, '0') AS new_id\n"
            "  FROM todo d JOIN base b USING (topic_id))\n"
            "INSERT INTO public.questions (id, topic_id, text, options, correct_option_id, source_exam, source_code, batch_label, source,\n"
            "  is_active, question_type, disable_option_shuffle, explanation_blocks, blocks_source, blocks_status, blocks_updated_at, explanation_status)\n"
            f"SELECT new_id, topic_id, text, options, key, '{SOURCE_EXAM}', source_code, '{BATCH}', 'cem'::question_source,\n"
            "  active, 'single_choice', noshuf, blocks, 'writer', 'reviewed', now(), 'reviewed' FROM num\n"
            "RETURNING source_code, id")
        fn = os.path.join(a.outdir, f"{i // a.chunk + 1:02d}.sql")
        open(fn, "w", encoding="utf-8").write(sql + "\n")
        files.append(fn)
    print(f"{len(rows)} pytań → {len(files)} plików w {a.outdir}")


main()

```

Generator SQL jest gotowy: wsad idempotentny, każdy temat numerowany od swojego maksimum, a pytania z ryciną wchodzą wyłączone, dopóki nie wgrasz obrazka. Czekam na pisarzy i recenzentów.

[attachment: KARTA-PISARZ-CEM-ZAC.md]

[attachment: KARTA-SLEPY.md]

## Assistant

Recenzent 1 skończył: 96/96. Zanotowałem jego uwagi do etapu rozstrzygania. Czekam na resztę.

## Assistant

Recenzent 3 też skończył: 95/95. Notuję jego uwagi do etapu rozstrzygania. Czekam na resztę.

## Assistant

Recenzent 2 trafił na mój błąd parsera: w CEM-ZAC-582 opcję liczbową „0,25” zamieniłem na zestaw „0, 2 i 5”. Sprawdzam, gdzie jeszcze to wystąpiło.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

Poprawione u źródła, a pisarz partii z3 dostał korektę. Wszyscy trzej recenzenci skończyli (286/286). Czekam na pisarzy.

## Assistant

Partia e2 gotowa (36/36, bramki zielone). Przygotowuję skrypt porównujący klucze pisarzy z odpowiedziami ślepych recenzentów i od razu sprawdzam nim e2.

_[Claude used Bash]_

Skrypt działa. Rozbieżności z pytaniami w trakcie pisania (z „?”) to jeszcze nieuzupełnione bloki, więc porównanie zrobię na komplecie, gdy skończą wszyscy pisarze.

## Assistant

Partia z2 też jest gotowa: 35/35 pytań, bramki zielone. Pytania 527 nie ma w PDF-ie CEM (luka w numeracji), a nie w szkielecie. Czekam na pozostałych pisarzy.

## Assistant

Partia e3 też gotowa: 36/36 pytań, bramki zielone. CEM-ZAC2-077 (PUW) wymaga minimalnej poprawki treści, bo inaczej broni się kilka opcji. Zajmę się tym przy rozstrzyganiu sporów. Zostały 4 partie.

## Assistant

_[Claude used Bash]_

Znaki łączące (ì, ẁ) występują tylko w 3 pytaniach z części 2 (e1). Usunę je przy składaniu wsadu. Czekam na z1, z3, z4 i e4.

## Assistant

Partia z3 jest gotowa (35/35, bramki zielone). Zostały z1, z4 i e4.

## Assistant

Partia z4 jest gotowa (35/35). W 594 zmiana opcji na „wszystkie wymienione” budzi moje wątpliwości, więc sprawdzę ją osobiście przy rozstrzyganiu. Czekam jeszcze na z1 i e4.

## Assistant

Partia z1 jest gotowa (36/36). Czekam już tylko na e4.

## Assistant

Wszyscy pisarze skończyli. Porównuję klucze z odpowiedziami ślepych recenzentów.

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

Zgodność wyszła na 270 z 286 (94%). Rozbieżności i pytania oznaczone jako wadliwe rozstrzygam sam. Najpierw biorę treść, klucz i dowody.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

**Claude created `zloz.py`**

```python
#!/usr/bin/env python3
"""Składa out/*.full.jsonl → out/final.jsonl, kontrola treści vs oryginał CEM i spójności."""
import glob, json, re, sys, unicodedata, collections
sys.path.insert(0, '/home/claude/zach/tools')
from ufo3_contract import validate_blocks

R = '/home/claude/zach'
orig = {i['code']: i for i in json.load(open(f'{R}/work/items_raw.json'))}
praca = {}
for f in glob.glob(f'{R}/praca/*.txt'):
    for b in re.split(r'(?m)^---\s*$', open(f).read()):
        m = re.search(r'(?m)^ID:\s*(\S+)', b)
        if m: praca[m.group(1)] = b

def clean(s):
    s = unicodedata.normalize('NFC', s)
    s = re.sub(r'[̀-ͯ]', '', unicodedata.normalize('NFD', s))
    return unicodedata.normalize('NFC', s).replace('"', '”')

def deep(o):
    if isinstance(o, str): return clean(o)
    if isinstance(o, list): return [deep(x) for x in o]
    if isinstance(o, dict): return {k: deep(v) for k, v in o.items()}
    return o

NOIMG = {'CEM-ZAC-495', 'CEM-ZAC2-097'}
rows = []; problems = []
for f in sorted(glob.glob(f'{R}/out/[ze][0-9].full.jsonl')):
    for l in open(f):
        r = json.loads(l)
        r = deep(r)
        o = orig.get(r['id'])
        if not o: problems.append(f"{r['id']}: brak w oryginale"); continue
        if not re.fullmatch(r'(ZAC-(0[1-9]|1\d|2[0-3])|END-(0[1-9]|1\d|2[0-4]))', r['topic']):
            problems.append(f"{r['id']}: zły temat {r['topic']}")
        errs = validate_blocks(r['blocks'], r['options'], r['correct_option_id'], r['text'])
        if errs: problems.append(f"{r['id']}: kontrakt {errs[:2]}")
        b = praca.get(r['id'], '')
        logged = bool(re.search(r'(?m)^(zmiana-treści|ocr):', b))
        def n(s): return re.sub(r'\s+', ' ', clean(s)).strip()
        diffs = []
        if n(o['text']) != n(r['text']): diffs.append('trzon')
        for a, c in zip(o['options'], r['options']):
            if n(a['text']) != n(c['text']): diffs.append('opcja ' + a['id'])
        if diffs and not logged: problems.append(f"{r['id']}: NIELOGOWANA zmiana {diffs}")
        r['changed'] = diffs
        r['active'] = r['id'] not in NOIMG
        rows.append(r)
ids = [r['id'] for r in rows]
missing = sorted(set(orig) - set(ids)); dup = [k for k, v in collections.Counter(ids).items() if v > 1]
rows.sort(key=lambda r: (r['id'].startswith('CEM-ZAC2'), r['id']))
with open(f'{R}/out/final.jsonl', 'w') as fh:
    for r in rows: fh.write(json.dumps(r, ensure_ascii=False) + '\n')
print(f"pytań {len(rows)}, brak {missing}, duble {dup}, zmienione treści {sum(1 for r in rows if r['changed'])}")
print('klucze:', collections.Counter(r['correct_option_id'] for r in rows))
print('typy:', collections.Counter(r['blocks']['questionType'] for r in rows))
print('ZAC/END:', collections.Counter(r['topic'][:3] for r in rows))
for p in problems: print('PROBLEM', p)

```

_[Claude used Bash]_

Złożenie przechodzi: 286 pytań, 0 braków, 0 dubli, każda zmiana treści zalogowana (36, z czego większość to poprawki OCR). Podział tematów: 181 ZAC i 105 END. Czekam, aż korektor skończy.

## Assistant

Teraz druga ślepa runda na pytaniach ze zmienioną treścią. Po zmianie treści pytanie musi się bronić od nowa.

_[Claude used Bash]_

_[Claude used Agent]_

W tym czasie generuję SQL i robię próbę na sucho: pierwszy chunk w transakcji z wycofaniem.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Próba na sucho złapała mój błąd: funkcja czyszcząca znaki łączące usuwała też polskie znaki diakrytyczne (ą→a, ś→s). Do bazy nic nie poszło. Poprawiam.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Czysto: 0 wierszy, licznik wrócił do 31. Czekam na wynik drugiej ślepej rundy.

## Assistant

_[Claude used Bash]_

Druga runda: 13/13 zgodne z kluczem. Trzy pytania (562, 2-059, 2-075) zostają na liście do recenzji klinicznej ze sporem średnim. Składam wsad końcowy.

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

Raport gotowy. Kopiuję wsad, ryciny i raport do Twojego folderu Zachowawcza.

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Wsad gotowy: 286 nowych pytań CEM z kluczem, tematem i wyjaśnieniem UFO 3.0. Do bazy jeszcze nie poszedł — 4 pliki SQL musisz odpalić w SQL Editorze. Sam ich nie wgrałem, bo 750 KB SQL przez moje narzędzie oznaczałoby przepisywanie całej treści pytań z ryzykiem literówek, a wklejony plik wchodzi 1:1. Na jednym chunku zrobiłem próbę z wycofaniem: bloki przeszły walidację, wyjaśnienia się wyrenderowały, liczniki się przeliczyły, ID się nadały.

**Co weszło**
- **Część 1:** 469 pytań z numerami 1–476 jest już w bazie z wsadu ze skanu, więc je pominąłem. Nowych jest 141 (nr 477–619). Numeracja `CEM-ZAC-NNN` ciągnie się dalej od tamtego wsadu.
- **Część 2:** 145 pytań (`CEM-ZAC2-NNN`). Po dedupie żadne nie odpadło: pytania podobne do już wgranych mają inne opcje, a w nowym zbiorze dubli nie ma.
- **Tematy według treści:** 181 do ZAC, 105 do END.
- **Kontrole:** każdy cytat w dowodach znaleziony dosłownie w podręczniku, wszystkie wyjaśnienia przechodzą audyt UFO bez błędów i ostrzeżeń.

**Jak rozwiązane**
- 8 pisarzy ustaliło klucze z podręcznikiem, a 3 ślepych recenzentów niezależnie rozwiązało wszystkie 286 bez klucza. Zgodność: 270/286 (94%).
- 16 rozbieżności rozstrzygnąłem na tekście podręczników. Zmieniłem 4 klucze: 2-059, 2-075, 2-140 i 562.
- W 2 pytaniach CEM bez poprawki broniło się kilka odpowiedzi, więc minimalnie zmieniłem treść:
  - **2-077:** w oryginale cztery opcje pasowały do trzonu, więc przeredagowałem trzon. Nowy klucz to e.
  - **2-137:** stwierdzenie 5 przeczyło Z16, więc je skróciłem.
- Wszystkie pytania ze zmienioną treścią albo kluczem przeszły drugą ślepą rundę: 13/13 zgodne.
- Klucz z wiedzy ogólnej mają 3 pytania, w których to ja zmieniłem klucz i które słabo się bronią: 562 (Geristore), 2-059 i 2-075. 45 sporów o średniej i wysokiej sile jest w raporcie, do przejrzenia przez klinicystę.
- 13 pytań w ogóle nie ma pokrycia w obu podręcznikach (np. klasyfikacja Żarowa, LAST, guzy zębopochodne). Ich klucze stoją na wiedzy ogólnej i są wypisane w raporcie.

**Kolejność dla Ciebie**
1. W SQL Editorze odpal po kolei pliki `01` → `04`. Każdy zwraca listę `source_code` i nadane `id`. Ponowne uruchomienie niczego nie zdubluje.
2. Wgraj ryciny z `wsad/ryciny/` w adminie (`question-images`). Pliki mają nazwy według id w bazie:
   - 12 to ryciny do starych pytań, które dziś są wyłączone;
   - 3 są opcjonalne, do pytań już aktywnych (095, 151, 427);
   - 2 to ryciny do nowych pytań: `NOWE-CEM-ZAC-495` i `NOWE-CEM-ZAC2-097`. Te wchodzą wyłączone, a ich id zobaczysz w wyniku pliku z wsadem.
3. Odpal `05-AKTYWACJA-RYCIN-po-wgraniu.sql`. Włącza tylko pytania, które mają już wgraną rycinę, więc nic nie zaświeci się bez obrazka.

Daj znać, jak wsad wejdzie — sprawdzę go w bazie pole po polu i wyślę Ci mapowanie CEM → id.

Wszystko jest w Twoim folderze **Zachowawcza/wsad**: 5 plików SQL, raport, partie z dowodami, `final-286.jsonl` i ryciny. Raport zapisałem też w projekcie jako `claude/RAPORT-ZACH-ENDO-CEM-2.md`.

## Human

jak skonczysz to wlacz wszystkie ryciny i daj mi ich id z supabase zebym wiedzial czego szukac. a czemu poza tym ty nie mozesz zrobic sql wsadu?

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Chunk 1/15 wszedł (20 pytań). Zanim pójdę dalej, sprawdzam metodę weryfikacji md5 na tej partii.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Weryfikacja działa: 20/20 zgodne co do bajta z plikiem źródłowym. Lecę z kolejnymi chunkami.

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Wgrane 40 z 286. Lecę dalej.

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Wgrane 60 z 286. Lecę dalej.

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Wgrane 80 z 286.

_[Claude used Read]_

_[Claude used Read]_

Pytanie 570 wymaga poprawki przed wgraniem: parser skleił listę a)–d) ze stwierdzeniem 4. Sprawdzam, czy ten błąd występuje też gdzie indziej.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Now verify all 286 via md5.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Now the aggregate check, the 12 image activations, and the image ID list in one go.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Projects]_

Wsad poszedł: **286/286 pytań jest w bazie i wszystkie są aktywne**. Każdy wiersz (treść, opcje, klucz, wyjaśnienie, temat) sprawdziłem sumą kontrolną z plikiem lokalnym i zgadza się 1:1. 12 starych pytań z rycinami też włączyłem, czyli wszystkie pytania z rycinami są teraz aktywne.

**ID do wyszukania w adminie** (pliki w `wsad/ryciny/` mają już nazwy = ID):

| ID w Supabase | Kod CEM |
|---|---|
| zac-19-042 | 058 |
| zac-17-17-224 | 080 |
| zac-19-046 | 102 |
| zac-19-049 | 112 |
| zac-14-14-219 | 136 |
| zac-17-17-246 | 164 |
| zac-14-14-224 | 188 |
| zac-17-17-259 | 202 |
| zac-14-14-229 | 226 |
| zac-17-17-278 | 266 |
| zac-23-051 | 286 |
| zac-17-17-298 | 319 |
| **end-10-052** | 495 (nowe, długość L1) |
| **zac-18-045** | ZAC2-097 (nowe, klamry) |

Opcjonalnie, bo te pytania działają bez obrazka: zac-17-17-229 (095), zac-14-14-221 (151), zac-17-17-336 (427).

Ważna rzecz: dopóki nie wgrasz obrazków, te pytania wiszą aktywne bez ryciny. Przy 495 i ZAC2-097 student zobaczy „na zdjęciach poniżej”, a zdjęć nie będzie. Dobrze byłoby więc dograć je niedługo.

Co do „czemu nie SQL”: mogłem i tak to zrobiłem, przez połączenie z Supabase w 15 porcjach. Wcześniej celowo dawałem Ci pliki do SQL Editora, bo cały wsad to ok. 700 KB tekstu i każdą porcję muszę przepisać przez siebie. Szybszy skrót, czyli wysłanie danych do bazy prosto z mojego środowiska przez tymczasową funkcję, został zablokowany przez uprawnienia. Zostałem więc przy porcjach.

Kontrola sum wyłapała jeszcze jeden błąd: w ZAC2-083 (MIH) zniknęły punktory skopiowane z PDF. Poprawiłem to na czystą listę „•” w bazie i w plikach.

W Twoim folderze `wsad`:
- `RYCINY-ID.md` z tą tabelą;
- zaktualizowany `final-286.jsonl`;
- dopisane wdrożenie w raporcie (w projekcie też).

Stare pliki SQL przeniosłem do `_stare_sql/`. Nie odpalaj ich: są sprzed poprawek, a wsad i tak już jest w bazie.

## Assistant


