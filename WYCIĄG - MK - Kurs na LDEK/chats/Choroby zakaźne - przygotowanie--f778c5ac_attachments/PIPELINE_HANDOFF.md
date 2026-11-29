# Pipeline SQL batchy egzaminacyjnych — handoff dla chorób zakaźnych

> Dokument operacyjny dla Claude'a w nowej sesji. Miłosz przekazuje Ci pałeczkę po sesji, w której zrobiłem 20 batchy farmakologii (~1530 unikalnych pytań). Tu masz wszystko, czego potrzebujesz — pipeline, regex, pułapki, checklisty autoweryfikacji.

---

## TL;DR

Konwertujesz pliki egzaminacyjne SUM w gotowym formacie pośrednim (np. `ZAKSTO-eYYYY-T.txt`) na batche SQL INSERT do `public.questions` w Supabase. Każdy batch to ~50–100 pytań. Format docelowy ten sam co dla farmy (Miłosz potwierdził).

**Co już masz ustalone z Miłoszem (NIE pytaj o to ponownie):**
- Prefix ID w bazie: **`zaksto-XX-NNN`** (lowercase, 3 cyfry)
- Topici i ich mapowanie z TEMAT_NR pliku — **Miłosz Ci to przekaże** wraz z pierwszym plikiem. Trzymaj się tego co da; jeśli w pliku pojawi się TEMAT_NR spoza jego mapowania, **zapytaj go** zamiast strzelać.
- `subject_id` to zakaźne (Miłosz poda konkretną wartość, np. `stoma-zakazne` lub coś analogicznego — sprawdź w jego pierwszej wiadomości / zrzucie z tabeli `topics`)

---

## Komunikacja z Miłoszem — styl

- **Polski, "Ty", profanity OK.** Krótkie odpowiedzi, lead with concrete recommendation. Nie pytaj wielokrotnie — jedna decyzja, czeka na akceptację/korektę.
- **Nie proponuj raportów pokrycia/analityki** — "student widzi w panelu". Skupiasz się tylko na produkcji batchy.
- Po każdym batchu krótkie podsumowanie: rozkład per topic, co naprawione, co pominięte i czemu.
- Jak wykryjesz subtelność (rozjazd schematu, sprzeczność, zepsute pytanie), **zatrzymaj się i przedstaw decyzję z konkretną rekomendacją** — to jest docenione.
- Nie potwierdzaj "ok, robię" — od razu rób.

---

## Format pliku źródłowego

Bloki rozdzielone `\n---\n`:

```
ID: ZAKSTO-eYYYY-T-NNN          (wewnętrzne, NIE trafia do bazy)
NR_LOKALNY: NN                  (1..100; używasz do SKIP i dedup)
BATCH: eYYYY-T
KIERUNEK: STO/LEK
TEMAT_NR: N                     (mapujesz na ZAKAZ-XX wg ustaleń Miłosza)
TEMAT: nazwa działu
PODTEMAT: tekst                 → subtheme_label w bazie
PYTANIE: jednoliniowy text      → text w bazie
A: ... B: ... C: ... D: ... E: ...   → options JSONB
POPRAWNA: A-E                   → correct_option_id (lowercase)
WYJAŚNIENIE:
(multiline markdown, do napotkania "FLAGA:" lub końca bloku)
FLAGA: weryfikacja merytoryczna  (opcjonalnie)
```

---

## Format docelowy SQL

**Kolumny w `questions`:** `id, topic_id, text, options, correct_option_id, explanation, subtheme_label, batch_label, source_exam`

⚠️ **Pułapki dokumentacji:**
- `subtheme_label` i `batch_label` NIE są w `ARCHITECTURE.md`/`SUPABASE.md`, ale **istnieją w bazie** (potwierdzone przez Miłosza, dokumentacja jest nieaktualna).
- `difficulty` jest w dokumentacji, ale **została usunięta z bazy** (Miłosz potwierdził). **NIE wstawiaj `difficulty`.**

**Konwencje:**
- `id`: `zaksto-XX-NNN` (lowercase prefix, dwie cyfry tematu, trzy cyfry numeru)
- `topic_id`: format `ZAKAZ-XX` lub jaki Miłosz poda (uppercase)
- `correct_option_id`: pojedyncza litera lowercase
- `options`: JSONB `[{"id":"a","text":"..."},...]` — lowercase id, 5 opcji
- W STO i LEK tego samego przedmiotu **może być wspólna pula topiców** (tak było z farmy — sprawdź zrzut z `topics`, na pewno jest tam już ustawione)

---

## ⚠️ KRYTYCZNE — self-numbering ID

**Nie polegaj na `question_count` z tabeli `topics`.** Licznik liczy tylko `is_active=true`, a ID są zajmowane też przez nieaktywne pytania. Pierwsza próba w mojej sesji rozwaliła się kolizją `farm-02-016 already exists` mimo że licznik mówił 15.

**Generuj SQL tak, żeby sam liczył max numer z bazy:**

```sql
WITH new_rows (seq, topic_id, qtext, opts, correct, expl, subtheme) AS (
  VALUES
    (1, 'ZAKAZ-01', 'tekst pytania'::text, '[{"id":"a","text":"..."}]'::jsonb, 'd'::text, $E$wyjaśnienie$E$::text, 'subtheme'::text),
    (2, 'ZAKAZ-01', '...', '...'::jsonb, 'b', $E$...$E$, '...'),
    ...
),
maxes AS (
  SELECT topic_id,
         COALESCE(MAX( (regexp_match(id, '([0-9]+)$'))[1]::int ), 0) AS mx
    FROM public.questions
   WHERE topic_id IN ('ZAKAZ-01','ZAKAZ-02', ...)  -- tylko dotknięte tematy
   GROUP BY topic_id
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
SELECT
  LOWER(n.topic_id) || '-' || LPAD(
    (COALESCE(m.mx,0) + ROW_NUMBER() OVER (PARTITION BY n.topic_id ORDER BY n.seq))::text, 3, '0'),
  n.topic_id, n.qtext, n.opts, n.correct, n.expl,
  n.subtheme, 'eYYYY-T', 'NAZWA EGZAMINU SUM YYYY'
FROM new_rows n
LEFT JOIN maxes m ON m.topic_id = n.topic_id;
```

**Uwagi:**
- Rzutowania typów (`::text`, `::jsonb`) tylko w **pierwszym** wierszu VALUES — reszta dziedziczy.
- `LOWER(n.topic_id)` w generowaniu ID, żeby było `zaksto-01-NNN` a nie `ZAKAZ-01-NNN`. **Sprawdź u Miłosza, czy ID ma być `zaksto-XX-NNN` czy `zakaz-XX-NNN`** — zależy od relacji prefix ID vs prefix topic_id. (W farmie ID było `farm-XX-NNN` a topic `FARM-XX`, czyli ID = lowercase topic.)
- Odporne na nieaktywne pytania, dziury, nieświeży licznik. **Używaj zawsze tego wzorca.**

**Po INSERT-cie zawsze `UPDATE question_count`:**

```sql
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN (lista_dotkniętych)
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
```

**Jeśli batch tworzy nowy topic** — INSERT idzie na **początku** pliku, idempotentnie:

```sql
INSERT INTO public.topics (id, subject_id, name, display_order, question_count)
VALUES ('ZAKAZ-XX', 'stoma-zakazne', 'Nazwa tematu', NN, 0)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, display_order = EXCLUDED.display_order;
```

---

## Escapowanie

- `text` (PYTANIE) i `subtheme_label`: single-quoted, apostrofy podwajane: `.replace("'", "''")`
- `options`: `json.dumps(opts, ensure_ascii=False).replace("'", "''")` → `'[...]'::jsonb`
- `explanation`: **dollar-quoting `$E$...$E$`** — apostrofy bez escapowania, markdown przechodzi czysto, polskie znaki OK. Guard:
  ```python
  if "$E$" in expl: expl = expl.replace("$E$", "$EE$")
  ```
  W praktyce zero kolizji w 20 plikach, ale guard zostawiaj.

---

## Dedup — schemat działania

Każdy nowy plik porównujesz ze **wszystkimi już wgranymi SQL** w `/mnt/user-data/outputs/`. Klucz normalizacji: `lower(question_text + " " + " ".join(option_texts))`, ze zwężonymi białymi znakami.

**Uniwersalny parser SQL (łapie zarówno format CTE z seq jak i stary direct):**

```python
import re, json, glob

def norm(s):
    return re.sub(r'\s+', ' ', s).strip().lower()

def loadtxt(f):
    d = {}
    for b in open(f, encoding='utf-8').read().split('\n---\n'):
        nr = re.search(r'^NR_LOKALNY: (\d+)', b, re.M)
        q = re.search(r'^PYTANIE: (.+)', b, re.M)
        o = re.findall(r'^[A-E]: (.+)', b, re.M)
        if nr and q:
            d[nr.group(1)] = norm(q.group(1) + ' ' + ' '.join(o))
    return d

pat = re.compile(
    r"\(\s*(?:\d+|'[a-z][a-z0-9_-]*')\s*,\s*'ZAKAZ-\d+'\s*,\s*'(.*?)'\s*,\s*'(\[.*?\])'::jsonb",
    re.S
)
# Dla zakaźnych dostosuj 'ZAKAZ-\d+' do faktycznego prefixu topiców

ref = set()
for f in glob.glob('/mnt/user-data/outputs/*.sql'):
    for m in pat.finditer(open(f, encoding='utf-8').read()):
        qt = m.group(1).replace("''", "'")
        try:
            opts = json.loads(m.group(2))
        except:
            continue
        ref.add(norm(qt + ' ' + ' '.join(o.get('text','') for o in opts)))

q_new = loadtxt('/mnt/user-data/uploads/NOWY_PLIK.txt')
dups = sorted([nr for nr, k in q_new.items() if k in ref], key=int)
print(f'duplikatów: {len(dups)} → {dups}')
```

**Wzorzec ilości duplikatów (z farmy — orientacyjnie):**
- sąsiednie lata: 30–50% duplikatów (uczelnia recyklinguje)
- najstarsze roczniki: 0–5%
- II/III termin tego samego roku vs I termin: 5–20%

---

## Flagi (`FLAGA: weryfikacja merytoryczna`) — POLITYKA DECYZJI

Miłosz dał regułę: **"gdzie flaga że pytanie złe — wypierdalamy flagę z wyjaśnienia i zmieniamy odpowiedź na merytorycznie dobrą"**.

**Per flaga jedna z trzech ścieżek:**

1. **Klucz w pliku jest poprawny merytorycznie** → wgrywasz z tym kluczem, regex wytnie adnotację z wyjaśnienia. (~80% przypadków)
2. **Klucz w pliku BŁĘDNY, ale jedna opcja jest słuszna** → **override w generatorze**: ustawiasz poprawny `correct` + **przepisujesz wyjaśnienie**.
3. **Pytanie zepsute** (brak pojedynczej dobrej opcji — np. poprawne to "C i D" ale brak opcji łączonej, wszystkie opcje błędne, albo dwie równie poprawne) → **SKIP**, NR_LOKALNY trafia do listy SKIP.

**Jak rozpoznać zepsute:**
- "Poprawne A+B+C, ale opcja D=wszystkie zawiera błędne D" → SKIP
- "Dwie równie poprawne opcje, brak opcji łączonej" → SKIP
- "Pytanie szuka fałszywego, ale wszystkie A-D są prawdziwe i nie ma E='wszystkie prawidłowe'" → SKIP
- Autor pliku pisze "pytanie zniekształcone" / "brak opcji" → SKIP

**Każde flagowane pytanie czytasz z opcjami i wyjaśnieniem przed decyzją. Nie zgaduj.**

---

## Adnotacje "Autor pliku" — czyszczenie

Spotkane warianty (każdy musisz obsłużyć):
- `Autor wskazał X, ale poprawnie Y`
- `Autor klucza wskazał X`
- `Klucz autora wskazuje/mówi`
- `Autor pliku omyłkowo wskazał D — poprawnie A`
- `Autor w kluczu wskazał E`
- `W pliku źródłowym opcje zostały pomylone z innym pytaniem — dorobiono prawidłowe dystraktory`

**Finalna wersja regex czyszczenia (po wszystkich iteracjach z 20 plików):**

```python
import re

# 1. Wytnij od markera meta do końca wyjaśnienia
_m = re.search(
    r"\s*\*{0,2}\s*(?:Autor\b[^.]{0,40}?wskaz|Klucz autora\b|W pliku źródłowym\b|W oryginale\b)",
    expl
)
if _m:
    expl = expl[:_m.start()]

# 2. Usuń pojedyncze meta-zdania o rekonstrukcji opcji
expl = re.sub(r"\s*[^.]*\bdorobiono\b[^.]*\.", "", expl)

# 3. Usuń osierocone gwiazdki na końcu (po wycięciu **adnotacji**)
expl = re.sub(r"\s*\*+\s*$", "", expl).rstrip()

# 4. Stare warianty FLAGA jako bezpiecznik
expl = re.sub(r"\s*\*\*FLAGA:.*?\*\*", "", expl)
expl = re.sub(r"\s*FLAGA:.*$", "", expl, flags=re.M).rstrip()
```

### ⚠️ Pułapka: adnotacja na POCZĄTKU wyjaśnienia

Regex wycina od markera **do końca** — jeśli adnotacja jest na początku, zniszczy całe wyjaśnienie. W mojej sesji zdarzyło się to 3 razy (NR18 Ebola, NR28 opioidy obwodowe, NR68 aprepitant). **Wszystkie wymagały override** z ręcznie napisanym wyjaśnieniem.

**Jak rozpoznać:** po wycięciu wyjaśnienie zaczyna się małą literą / jest puste / urywa się w połowie zdania. Jeśli wyjaśnienie ma "Autor wskazał..." / "Klucz autora..." **na początku** zdania (przed merytoryką) → override.

---

## Override — jak dodać w generatorze

Po bloku czyszczenia, przed budowaniem rekordu SQL:

```python
if nr == "18":  # FIX dla NR_LOKALNY 18 (krótki opis czego dotyczy)
    correct = "d"
    expl = ("**Tu** pełne nowe wyjaśnienie. Markdown OK, polskie znaki OK, "
            "apostrofy OK (idzie w $E$). Krótko, merytorycznie, bez meta-komentarzy "
            "o autorze pliku.")
```

### ⚠️⚠️ NAJCZĘSTSZY BUG MOJEJ SESJI

**Usuwaj override przy kopiowaniu generatora dla następnego pliku.** NR_LOKALNY 18 w kolejnym egzaminie to **inne pytanie** — override go nadpisze i wgrasz bzdurę. Zdarzyło mi się to raz (override Eboli z 2025-2 omal nie przeciekł do 2025-3).

**Procedura kopiowania generatora:**
1. `cp gen_prev.py gen_new.py`
2. Zmień: SRC, OUT, SKIP, source_exam, batch_label, nagłówek komentarza
3. **USUŃ wszystkie override `if nr == "XX":` z poprzedniego pliku**
4. **DODAJ nowe override dla nowych flag**, jeśli wymagają
5. Uruchom, zweryfikuj sanity (patrz niżej)

---

## Sanity check po każdym batchu — OBOWIĄZKOWE

Po wygenerowaniu **zawsze** uruchamiasz tę checklistę i sprawdzasz wyniki. Jeśli coś nie gra — popraw przed pokazaniem Miłoszowi.

```bash
cd /mnt/user-data/outputs

# 1. Liczba rekordów = oczekiwana (NPYTAŃ - SKIP)
grep -cE "^  \([0-9]+, 'ZAKAZ" OUT.sql
# Dostosuj wzorzec do faktycznego prefixu topiców

# 2. Zero resztek adnotacji autora (KRYTYCZNE)
grep -c "Autor wskaz\|Klucz autora\|Autor pliku\|Autor w kluczu\|W pliku źródłowym\|dorobiono\|omyłkowo wskazał" OUT.sql
# MUSI być 0. Jeśli >0 — sprawdź jakie i czemu regex nie złapał, popraw regex.

# 3. Klucze flagowanych pytań — od TEKSTU pytania (nie od opcji, bo opcje mogą być przed kluczem)
grep -A4 "fragment tekstu pytania" OUT.sql | grep -E "^   '[a-e]',"

# 4. Zakończenie (musi być UPDATE question_count)
tail -1 OUT.sql

# 5. Apostrofy — powinny być podwojone w single-quote (text/subtheme)
grep -oE "[a-ząćęłńóśż]+''[a-z]" OUT.sql | sort -u
# Apostrofy w $E$ (wyjaśnienia) NIE są podwojone — to OK

# 6. Override'y nie przeciekły z poprzednich plików
grep -c "fragment unikalnego override z poprzedniego batcha" OUT.sql
# Powinno być 0
```

### Co robić jak coś nie gra

| Problem | Reakcja |
|---|---|
| Resztki adnotacji `Autor/Klucz autora/dorobiono` | Sprawdź dokładnie którą frazę regex przepuścił, rozszerz regex, zregeneruj |
| Klucz flagi nie ten co planowałeś | Sprawdź czy override się odpalił (`grep "if nr ==" gen_*.py`); sprawdź czy nr w SKIP |
| Wyjaśnienie ucięte w połowie zdania / zaczyna się małą literą | Adnotacja była na początku → override |
| Liczba rekordów ≠ oczekiwana | Sprawdź SKIP, sprawdź `grep -c "^ID: " plik.txt` vs wynik generatora |
| `duplicate key violates` przy wgrywaniu | Coś z self-numbering — zweryfikuj że CTE z `regexp_match` działa, że `topic_id IN (...)` zawiera wszystkie dotknięte |
| `column "X" does not exist` | Sprawdź czy nie wstawiasz `difficulty`; sprawdź dokładną nazwę kolumny |

---

## Szablon generatora Python — kościec

```python
#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, re, sys

SRC = "/mnt/user-data/uploads/ZAKSTO-eYYYY-T.txt"
OUT = "/mnt/user-data/outputs/zaksto_batch_eYYYY_T.sql"

# === MAPOWANIE TEMAT_NR → topic_id ===
# Miłosz Ci poda dla zakaźnych. Jeśli plik ma TEMAT_NR spoza mapowania, zapytaj.
def map_topic(n):
    n = int(n)
    # PRZYKŁAD — Miłosz da konkretne mapowanie
    return f"ZAKAZ-{n:02d}"

# === SKIP — duplikaty z dedup + zepsute flagi ===
SKIP = {"NR1", "NR2"}  # uzupełnij z dedup i analizy flag

# === Numeracja startowa NIE jest potrzebna ===
# Self-numbering CTE liczy max z bazy. Nie musisz nic hardcodować.

# === PARSER ===
raw = open(SRC, encoding="utf-8").read()
blocks = [b for b in raw.split("\n---\n") if b.strip()]

def parse_block(b):
    d = {}
    lines = b.strip().split("\n")
    i = 0
    while i < len(lines):
        ln = lines[i]
        for key in ("ID","NR_LOKALNY","BATCH","KIERUNEK","TEMAT_NR","TEMAT",
                    "PODTEMAT","PYTANIE","A","B","C","D","E","POPRAWNA","FLAGA"):
            pref = key + ": "
            if ln.startswith(pref):
                d[key] = ln[len(pref):].strip()
                break
        if ln.strip() == "WYJAŚNIENIE:":
            expl = []
            i += 1
            while i < len(lines) and not lines[i].startswith("FLAGA:"):
                expl.append(lines[i])
                i += 1
            d["WYJASNIENIE"] = "\n".join(expl).strip()
            continue
        i += 1
    return d

records = [parse_block(b) for b in blocks]

def esc_sql(s):
    return s.replace("'", "''")

rows = []
skipped = []
topic_counts = {}
seq = 0

for r in records:
    nr = r.get("NR_LOKALNY","")
    if nr in SKIP:
        skipped.append((nr, r.get("ID"), r.get("PYTANIE","")[:60]))
        continue
    topic = map_topic(r["TEMAT_NR"])
    topic_counts[topic] = topic_counts.get(topic, 0) + 1
    seq += 1

    text = esc_sql(r["PYTANIE"])
    options = [{"id": k.lower(), "text": r[k]} for k in ("A","B","C","D","E") if k in r]
    opts_json = json.dumps(options, ensure_ascii=False).replace("'", "''")
    correct = r["POPRAWNA"].strip().lower()[0]
    subtheme = esc_sql(r.get("PODTEMAT","")) or None

    expl = r.get("WYJASNIENIE","")
    # --- czyszczenie adnotacji ---
    _m = re.search(
        r"\s*\*{0,2}\s*(?:Autor\b[^.]{0,40}?wskaz|Klucz autora\b|W pliku źródłowym\b|W oryginale\b)",
        expl
    )
    if _m:
        expl = expl[:_m.start()]
    expl = re.sub(r"\s*[^.]*\bdorobiono\b[^.]*\.", "", expl)
    expl = re.sub(r"\s*\*+\s*$", "", expl).rstrip()
    expl = re.sub(r"\s*\*\*FLAGA:.*?\*\*", "", expl)
    expl = re.sub(r"\s*FLAGA:.*$", "", expl, flags=re.M).rstrip()
    if "$E$" in expl:
        expl = expl.replace("$E$", "$EE$")

    # --- OVERRIDES (per plik, USUWAJ przy kopiowaniu generatora!) ---
    # if nr == "XX":
    #     correct = "x"
    #     expl = "Nowe wyjaśnienie..."

    sub_sql = f"'{subtheme}'" if subtheme else "NULL"
    row = f"""  ({seq}, '{topic}',
   '{text}',
   '{opts_json}'::jsonb,
   '{correct}',
   $E${expl}$E$,
   {sub_sql})"""
    rows.append(row)

touched = sorted(topic_counts.keys(), key=lambda x: int(x.split('-')[1]))
touched_in = ", ".join(f"'{t}'" for t in touched)

# === HEADER + CTE + UPDATE ===
header = """-- ============================================================
-- BATCH: eYYYY-T  ·  stoma-zakazne
-- Źródło: NAZWA EGZAMINU SUM YYYY (PLIK.txt), N pytań
-- Wgrane: X (uzasadnienie skipów)
-- ============================================================

-- (opcjonalnie: INSERT topiców jeśli batch tworzy nowe — patrz wyżej)

WITH new_rows (seq, topic_id, qtext, opts, correct, expl, subtheme) AS (
 VALUES
"""

middle = """
),
maxes AS (
  SELECT topic_id,
         COALESCE(MAX( (regexp_match(id, '([0-9]+)$'))[1]::int ), 0) AS mx
    FROM public.questions
   WHERE topic_id IN ({intopics})
   GROUP BY topic_id
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
SELECT
  LOWER(n.topic_id) || '-' || LPAD(
    (COALESCE(m.mx,0) + ROW_NUMBER() OVER (PARTITION BY n.topic_id ORDER BY n.seq))::text, 3, '0'),
  n.topic_id, n.qtext, n.opts, n.correct, n.expl,
  n.subtheme, 'eYYYY-T', 'NAZWA EGZAMINU SUM YYYY'
FROM new_rows n
LEFT JOIN maxes m ON m.topic_id = n.topic_id;
""".format(intopics=touched_in)

update = """
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN ({intopics})
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
""".format(intopics=touched_in)

with open(OUT, "w", encoding="utf-8") as f:
    f.write(header)
    f.write(",\n".join(rows))
    f.write(middle)
    f.write(update)

# raport
print(f"Wygenerowano: {len(rows)}, pominięto: {len(skipped)}")
for t in touched:
    print(f"  {t}: +{topic_counts[t]}")
for nr, id_, q in skipped:
    print(f"  SKIP NR {nr}: {q[:60]}...")
print(f"\nPlik: {OUT}")
```

---

## RLS — co Miłosz klika w Supabase

Supabase pokazuje ostrzeżenie "creates a table without RLS" przy każdym INSERT do public.*. To **fałszywy alarm** (nie tworzymy tabel). Miłosz klika **"Run without RLS"** — bezpieczne, bo nasze SQL nie zmienia polityk RLS, tylko wstawia dane.

**Czego NIE klikać:** "Run and enable RLS" — włączyłoby RLS bez polityk SELECT → aplikacja straciłaby dostęp do pytań (deny-by-default).

Jak Miłosz wklei error po RLS — to zawsze coś innego niż samo ostrzeżenie. Czytaj treść erroru, najczęściej kolizja ID albo brakująca kolumna.

---

## Workflow per batch — checklist

1. **Analiza pliku** — bashem: liczba pytań, zakres ID, rozkład TEMAT_NR, liczba flag, liczba apostrofów
2. **Dedup** — Python parsuje wszystkie SQL z outputs, porównuje z nowym plikiem, lista duplikatów (NR_LOKALNY)
3. **Doczytanie flag** — każda flagowana z opcjami i wyjaśnieniem, decyzja: zostaw / override / SKIP
4. **TEMAT_NR spoza mapowania?** — zapytaj Miłosza
5. **Generator** — skopiuj poprzedni, zmień SRC/OUT/SKIP/source/batch, **USUŃ stare override'y**, dodaj nowe jeśli trzeba
6. **Uruchom generator** — sprawdź raport (liczba rekordów per topic, lista skipów)
7. **Sanity check bashem** — checklista wyżej (rekordy, resztki adnotacji, klucze flag, zakończenie, apostrofy, brak override'ów z poprzednich)
8. **`present_files`** na wygenerowany SQL
9. **Krótkie podsumowanie po polsku** — rozkład per topic, co naprawione, co skipnięte i czemu
10. **Czekaj na "poszło" / next batch**

---

## Anti-patterns (rzeczy które popsułem w sesji — nie powtarzaj)

❌ **Nie wstawiaj `difficulty`** mimo że jest w dokumentacji  
❌ **Nie ufaj `question_count`** jako max ID — używaj self-numbering CTE  
❌ **Nie ślepo `grep -B5 "tekst"` żeby znaleźć klucz** — opcje są PRZED kluczem w rekordzie SQL, możesz złapać klucz sąsiada. Lepiej `grep -A4 "fragment tekstu pytania"`  
❌ **Nie zostawiaj override'ów przy kopiowaniu generatora** — to najczęstszy bug  
❌ **Nie wycinaj wyjaśnienia od adnotacji do końca, jeśli adnotacja jest na POCZĄTKU** — zniszczysz wyjaśnienie, potrzebny override  
❌ **Nie wgrywaj zepsutych pytań** z arbitralnie wybraną "lepszą" opcją — student dostanie błąd  
❌ **Nie proponuj raportów pokrycia** — Miłosz nie chce  
❌ **Nie dopytuj wielokrotnie** — jedna decyzja, czeka na akceptację  

✅ **Sanity check po KAŻDYM batchu, bez wyjątku**  
✅ **Override z przepisanym wyjaśnieniem dla adnotacji w środku/na początku**  
✅ **Dedup względem CAŁEJ bazy SQL outputs, nie tylko sąsiednich plików**  
✅ **Lead with concrete recommendation, jedna decyzja, czekam na akceptację**

---

## Powodzenia 🦠

Pipeline z farmy działa 1:1 na zakaźnych po podmianie prefixu i mapowania tematów. Jak coś jest niejasne — pytaj Miłosza konkretnie, nie ogólnikowo. Jak Ci uda się wpaść w rytm "analiza → dedup → flagi → generator → sanity → present", batche pójdą jak z masła.
