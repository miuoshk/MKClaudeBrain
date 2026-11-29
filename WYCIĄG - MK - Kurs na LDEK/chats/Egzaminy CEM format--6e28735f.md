# Egzaminy CEM format

## Human

W jakim formacie chcesz dostać pytania z poprzednich egzaminów CEM?  Będziemy puszczać crawlera i parsera na poprzednie egzaminy

[attachment: IMG_6568.PNG]

## Assistant

_[Claude used mcp__memory__memory_read]_

**JSONL, jedno pytanie = jedna linia, plik na sesję.** Parser ma zbierać surowe dane bez upiększania. Normalizację (małe litery a–e, cudzysłowy typograficzne, ID z topic_id, SQL) robię ja w eksporcie. Zasada: crawler zbiera, ja czyszczę. Jak parser zacznie „poprawiać”, zgubimy oryginał, a pytania CEM mają iść na stronę w niezmienionej formie.

## Struktura paczki

```
cem_ldek/
├── manifest.json              ← lista sesji, liczba pytań, data crawla, wersja parsera
├── LDEK_2026_jesien.jsonl
├── LDEK_2026_wiosna.jsonl
├── ...
└── img/
    └── LDEK_2026_jesien_q087_1.png
```

## Rekord (na przykładzie tego pytania ze screena)

```json
{
  "source_id": "CEM-LDEK-2026J-001",
  "exam": "LDEK",
  "session_year": 2026,
  "session_season": "jesien",
  "question_no": 1,
  "subject_raw": null,
  "url": "https://cem.edu.pl/...",
  "scraped_at": "2026-10-22T02:30:00+02:00",

  "stem": "Który zestaw czynników kwalifikuje pacjenta do grupy o największym ryzyku próchnicy?",
  "stem_html": "<p>Który zestaw ...</p>",
  "options": {
    "A": "API 28%, GBI 10%, ślina 1,2 ml/min.",
    "B": "PUW = średnia krajowa, brak aktywnych ognisk, GBI 5%.",
    "C": "PUW 0, API 0%, ślina 1,1 ml/min.",
    "D": "jedna aktywna plama próchnicowa, API 20%.",
    "E": "2 nowe ubytki/rok, ślina 0,4 ml/min."
  },
  "options_html": { "A": "...", "B": "...", "C": "...", "D": "...", "E": "..." },
  "correct_raw": "E",
  "status": "ok",

  "stats": {
    "pct": { "A": 3.3, "B": 0.3, "C": 0.2, "D": 1.9, "E": 94.2 },
    "difficulty_index": 0.919,
    "discrimination_index": null,
    "point_biserial": null,
    "extra_columns": {}
  },

  "currency_comments": [],
  "images": [],
  "raw_block_html": "<div>...cały blok pytania...</div>"
}
```

## Co musi wiedzieć osoba pisząca parser

- **Tekst 1:1.** Bez trimowania kropek, bez zmiany cudzysłowów i bez poprawiania literówek. Zostaje „PUW = średnia krajowa”, a nie „PUW równe średniej”.
- **Wersje `_html` obok tekstu.** Indeksy dolne i górne (Ca²⁺, H₂O), kursywy w nazwach bakterii, tabele w treści. Plain text to zjada, a ja z HTML-a odtworzę markdown pod RichContent.
- **`raw_block_html` zawsze.** Jak parser coś źle wytnie, przeparsuję offline i nie trzeba będzie drugi raz crawlować CEM.
- **Tabela statystyk dynamicznie.** Na Twoim screenie jest ucięta. Za „Wskaźnikiem trudności” są jeszcze kolumny z gwiazdkami: moc dyskryminacyjna (*) i korelacja punktowo-dwuseryjna (**). Parser ma czytać nagłówki, a nie liczyć kolumny na sztywno. Nieznana kolumna trafia do `extra_columns`, nie przepada.
- **Liczby jako float z kropką.** `94.2`, a nie `"94,2"`. Brak wartości to `null`, nigdy `0`.
- **„Komentarze o aktualności” to złoto.** Tam CEM i ludzie piszą, że klucz jest nieaktualny po zmianie wytycznych. Zbieramy całą listę: tekst, data i autor, jeśli są. Pytanie idzie na stronę w oryginale, ale ja muszę wiedzieć, które klucze są podejrzane.
- **Obrazki** pobieramy lokalnie i zapisujemy w `images` jako `{ "src_url", "local_path", "sha256", "where": "stem" | "option_C" }`. Linki z CEM mogą kiedyś umrzeć.
- **`status`**: `ok` / `uniewaznione` / `brak_klucza` / `wiele_kluczy`. Unieważnione pytania też zbieramy, nie skipujemy. Wtedy `correct_raw` to `null` albo tablica.
- **`subject_raw`**, jeśli CEM gdzieś pokazuje dziedzinę. Jeśli nie, `null`, a przypisanie do przedmiotów zrobię po zakresach numerów pytań.

## Walidacja po stronie crawlera (zanim mi to wyśle)

- Każde pytanie ma dokładnie 5 opcji A–E. Inna liczba to flaga, nie crash.
- `correct_raw` należy do A–E albo `status` ≠ `ok`.
- Suma `pct` wynosi 100 ± 0.5.
- Brak dziur w numeracji (1…200) w obrębie sesji. Dziury idą do manifestu jako `missing: [...]`.
- `manifest.json`: liczba pytań per sesja, liczba flag, wersja parsera i commit hash.

## Higiena crawla

- Throttle około 1 request na 1–2 s, sensowny User-Agent, sprawdzony robots.txt. Bank jest publiczny, ale ban IP o 3 w nocy to słaby plan.
- Cache surowego HTML na dysku (`cache/{url_hash}.html`). Re-run parsera nie powinien dotykać serwera CEM.

Jak dostanę pierwszą sesję (nawet 10 pytań na próbę), od razu sprawdzę, czy wszystko się parsuje, i dopiszę konwerter JSONL → SQL zgodny z naszymi konwencjami (lowercase a–e, self-numbering CTE, `ON CONFLICT` bez ruszania `is_active`, `UPDATE question_count` na końcu). Statystyki CEM proponuję trzymać w osobnej kolumnie JSONB albo tabeli `question_stats_cem`. Przydadzą się później ANTARES-owi do kalibracji trudności, więc szkoda je spłaszczać.

## Human

sprawdz, czy to o to chodzi

[attachment: LDEK_2026_jesien.jsonl]

## Assistant

_[Claude used prepare_session]_

Sprawdzam plik pod kątem formatu, który ustaliliśmy.

_[Claude used Bash]_

Struktura wygląda dobrze. Teraz pełna walidacja i sprawdzenie tabeli statystyk w surowym HTML-u.

_[Claude used Bash]_

Tabela ma 12 kolumn, a nie 7. RPBI jest liczone dla każdej opcji osobno, co trzeba uwzględnić. Teraz pełna walidacja wszystkich 200 rekordów:

_[Claude used Bash]_

Różnice HTML ↔ tekst są oczekiwane (formatowanie). Sprawdzam, czy nic nie ginie przy konwersji i czy klucz zgadza się z surowym HTML-em:

_[Claude used Bash]_

_[Claude used Bash]_

Znalazłem problem z `<br>`. Sprawdzam jeszcze obrazki, bo Q165 wygląda na pytanie z rycinką:

_[Claude used Bash]_

Mam pełny obraz. Na koniec piszę walidator, który crawler może puszczać na każdej sesji przed wysłaniem:

**Claude created `validate_cem_jsonl.py`**

```python
#!/usr/bin/env python3
"""Walidator plików JSONL z crawla CEM (LDEK/LEK).
Użycie:  python3 validate_cem_jsonl.py LDEK_2026_jesien.jsonl [kolejne.jsonl ...]
Kod wyjścia 1, jeśli są błędy blokujące (ERR). Ostrzeżenia (WARN) nie blokują.
"""
import json, re, sys, collections

REQ = ["source_id", "exam", "session_year", "session_season", "question_no", "url",
       "scraped_at", "stem", "stem_html", "options", "options_html", "correct_raw",
       "status", "stats", "currency_comments", "images", "raw_block_html"]
LETTERS = list("ABCDE")


def check(path):
    errs, warns = [], []
    E = lambda n, m: errs.append(f"[ERR ] Q{n}: {m}")
    W = lambda n, m: warns.append(f"[WARN] Q{n}: {m}")
    rows = []
    for i, line in enumerate(open(path, encoding="utf-8"), 1):
        if not line.strip():
            continue
        try:
            rows.append(json.loads(line))
        except Exception as ex:
            errs.append(f"[ERR ] linia {i}: niepoprawny JSON ({ex})")
    nos = [r.get("question_no") for r in rows]
    dup = [k for k, v in collections.Counter(nos).items() if v > 1]
    if dup:
        errs.append(f"[ERR ] zduplikowane numery: {dup}")
    if nos:
        miss = sorted(set(range(1, max(nos) + 1)) - set(nos))
        if miss:
            warns.append(f"[WARN] dziury w numeracji: {miss}")

    for r in rows:
        n = r.get("question_no", "?")
        for k in REQ:
            if k not in r:
                E(n, f"brak pola {k}")
        raw = r.get("raw_block_html", "")
        opts = r.get("options", {})
        if sorted(opts) != LETTERS:
            W(n, f"opcje {sorted(opts)} zamiast A–E")
        # 1) <br> zjedzony w plain text -> sklejone punkty "...:1) ...;2) ..."
        for lab, t, h in [("stem", r.get("stem", ""), r.get("stem_html", ""))] + \
                [(k, opts.get(k, ""), r.get("options_html", {}).get(k, "")) for k in opts]:
            if re.search(r"<br\s*/?>", h, re.I) and "\n" not in t:
                E(n, f"{lab}: <br> w HTML, brak \\n w tekście (sklejone punkty)")
            if " " in t or "&emsp;" in t:
                E(n, f"{lab}: śmieciowe spacje &emsp;/U+2003 w tekście")
            if re.search(r"&[a-z]+;|&#\d+;", t):
                E(n, f"{lab}: niezdekodowana encja HTML")
            if re.search(r"<sup>|<sub>", h, re.I) and t == re.sub(r"<[^>]+>", "", h):
                W(n, f"{lab}: indeks górny/dolny spłaszczony w tekście (np. F- zamiast F⁻)")
        # 2) obrazki
        imgs_raw = re.findall(r"<img[^>]+src=\"([^\"]+)\"", raw, re.I)
        if len(imgs_raw) != len(r.get("images", [])):
            E(n, f"{len(imgs_raw)} <img> w raw_block_html, a w images: {len(r.get('images', []))} -> {imgs_raw}")
        # 3) klucz zgodny z surowym HTML
        m = re.search(r"Prawidłowa odpowiedź to:\s*([A-E])\s*</p>", raw)
        if r.get("status") == "ok":
            if r.get("correct_raw") not in LETTERS:
                E(n, f"status ok, ale correct_raw={r.get('correct_raw')!r}")
            elif m and m.group(1) != r["correct_raw"]:
                E(n, f"klucz {r['correct_raw']} ≠ HTML {m.group(1)}")
        # 4) statystyki
        s = r.get("stats") or {}
        p = s.get("pct") or {}
        if sorted(p) != LETTERS:
            E(n, f"pct ma klucze {sorted(p)}")
        elif abs(sum(v or 0 for v in p.values()) - 100) > 0.5:
            W(n, f"suma pct = {sum(v or 0 for v in p.values()):.1f}")
        for k in ("difficulty_index", "discrimination_index"):
            if not isinstance(s.get(k), (int, float)):
                W(n, f"{k} = {s.get(k)!r}")
        rp = s.get("rpbi")
        if not (isinstance(rp, dict) and sorted(rp) == LETTERS):
            E(n, "brak stats.rpbi {A..E} (RPBI jest per opcja, nie jedna liczba)")
        # 5) metadane CEM
        if "cem_question_id" not in r:
            W(n, "brak cem_question_id (hidden input id1 w formularzu komentarza)")
        # 6) sygnały merytoryczne (nie błąd parsera, tylko flaga dla recenzji)
        key = r.get("correct_raw")
        if key in p and p and max(p, key=p.get) != key:
            W(n, f"klucz {key} ({p[key]}%) nie jest najczęstszą odpowiedzią ({max(p, key=p.get)} {max(p.values())}%)")
        if isinstance(rp, dict) and key in rp and rp[key] is not None and rp[key] <= 0:
            W(n, f"RPBI klucza {key} = {rp[key]} ≤ 0 -> podejrzany klucz / pytanie do recenzji")
    return rows, errs, warns


if __name__ == "__main__":
    bad = False
    for path in sys.argv[1:]:
        rows, errs, warns = check(path)
        print(f"\n=== {path}: {len(rows)} pytań, {len(errs)} ERR, {len(warns)} WARN")
        for x in errs + warns:
            print(x)
        bad |= bool(errs)
    sys.exit(1 if bad else 0)

```

_[Claude used Bash]_

**Claude shared: validate_cem_jsonl.py**

Tak, kierunek jest dobry i szkielet zgadza się ze specyfikacją. Jest jednak 5 rzeczy do poprawy, zanim parser pójdzie na kolejne sesje. Dwie z nich psują dane, więc bez poprawek nie biorę tego do bazy.

## Co jest dobrze
- Jest 200/200 pytań, numeracja ciągła bez dziur, `source_id` się nie powtarzają.
- Wszystkie pola są na miejscu, każde pytanie ma 5 opcji A–E, a liczby zapisane są jako float z kropką.
- Klucz zgadza się z HTML-em w 200/200 przypadków.
- `raw_block_html` jest zapisany zawsze, dzięki czemu mogłem sprawdzić to wszystko offline.
- HTML zachowuje `<b><u>nie zawiera</u></b>` i kursywy (*amelogenesis imperfecta*, *walking bleach*), więc formatowanie da się odtworzyć.

## Do poprawy

**🔴 1. Pytanie 165: zgubiony obrazek.** W surowym HTML-u jest `<img src=".//obrazki//6_20262_165.jpg">`, a `images: []`. To pytanie o łuk gotycki z rycinką. Bez niej nie da się na nie odpowiedzieć. Parser szuka obrazków chyba tylko w opcjach albo w innym miejscu. Tu `<img>` siedzi między `</p>` treści a pierwszą opcją. Trzeba go pobrać na dysk i dopisać `where: "stem"`.

**🔴 2. Zniknięte przejścia linii w plain tekście (~60 pytań, prawie wszystkie typu „wskaż prawdziwe stwierdzenia”).** Tekst wychodzi taki:
```
...narzędziami ProTaper:1) technika ta dedykowana...;2) narzędzia te...
```
Poprawka: `<br>` zamieniać na `\n` przed usunięciem tagów. Przy okazji trzeba usunąć `&emsp;`. CEM wstawia całe serie tych spacji do wyrównania kolumn i teraz w tekście jest śmietnik z U+2003. Wystarczy je zredukować do zwykłej spacji albo wyciąć przed `\n`.

**🟡 3. Statystyki: mój błąd w specyfikacji.** Tabela ma 12 kolumn, a RPBI jest liczone dla każdej opcji osobno, nie jako jedna liczba. Parser poprawnie wrzucił te wartości do `extra_columns`, ale w formie nieporęcznej (`"RPBI** A": [{raw, value, row}]`). Proszę o:
```json
"stats": { ..., "discrimination_index": 0.131, "rpbi": {"A": -0.289, "B": -0.112, "C": -0.04, "D": -0.021, "E": 0.269} }
```
i usunięcie `point_biserial`. `M.D.*` jest już poprawnie przypisane do `discrimination_index`.

**🟡 4. Brakujące metadane CEM, które leżą w HTML-u:**
- `cem_question_id`: hidden `id1` w formularzu komentarza (np. `261748`). To stały identyfikator pytania po stronie CEM, idealny do deduplikacji przy ponownym crawlu.
- `cem_sesja: "20262"` i `cem_specjalizacja: "3"` z hidden inputów.

**🟡 5. Indeksy górne w plain tekście:** w Q43 jest `ppm F-` zamiast `F⁻`. HTML ma `<sup>`, więc to drobiazg, ale lepiej mapować `<sup>-</sup>` na znaki Unicode (⁻ ⁺ ²) albo zostawić to mnie.

Brakuje też `manifest.json`. Przy jednym pliku to bez znaczenia, ale przy 20 sesjach będzie potrzebny.

## Komentarze o aktualności: wyjaśnione
Puste `currency_comments` nie są błędem. CEM pokazuje tam tylko formularz do wysłania komentarza, nie listę istniejących. Tego źródła po prostu nie ma. Pole może zostać puste, a podejrzane klucze wyłapiemy ze statystyk (niżej).

## Bonus: podejrzane klucze w tej sesji
Statystyki od razu pokazały pytania do merytorycznego sprawdzenia przed wrzuceniem na stronę:
- **Q19**: klucz D wybrało 8,4% zdających, a 87,1% wybrało B
- **Q110**: klucz B ma 5,3%, a A ma 90,9%
- **Q9, Q80, Q187**: RPBI klucza ≤ 0, czyli lepsi zdający częściej wybierali inną odpowiedź. To klasyczny objaw złego albo nieaktualnego klucza.
- Kolejne 10 pytań, w których klucz nie jest najczęstszą odpowiedzią (Q54, 78, 101, 121, 122, 167, 186, 188, 189). To może być po prostu trudne pytanie, ale warto je przejrzeć.

Q110 z 90,9% na jedną odpowiedź przeciwko kluczowi wygląda na pytanie, które CEM mogło unieważnić po egzaminie. Pytania z tej listy, które wejdą na stronę jako oryginał CEM, powinny dostać od nas komentarz w wyjaśnieniu.

Dołączam `validate_cem_jsonl.py`. Ten plik obecnie zwraca 259 ERR, a po poprawkach 1–4 powinien zwracać 0 ERR i tylko ostrzeżenia merytoryczne. Niech crawler puszcza go na każdej sesji przed wysłaniem. Wtedy dostanę 10 pytań próbnych po poprawce i od razu odpalam konwerter do SQL.

[attachment: validate_cem_jsonl.py]

## Human

jak cos - to ten obrazek co tam byl z tym gotyckim to mam xd

## Assistant

Super, to Q165 z tej sesji jest uratowane. Wrzuć go tutaj albo do paczki jako `img/LDEK_2026_jesien_q165_1.jpg`. Podepnę go ręcznie i dopiszę w rekordzie `images` z `where: "stem"` i sha256.

Ale parser i tak trzeba poprawić. W tej sesji obrazek był jeden, a w starszych sesjach LDEK pytań z rycinami jest sporo: RTG, zdjęcia kliniczne, łuki gotyckie, cefalometria. Ręczne łatanie każdego by nas zabiło. Poprawka jest prosta: szukać `<img>` w całym bloku pytania, a nie tylko w opcjach, i pobierać z URL-a `https://cem.edu.pl/pytcem/obrazki/{plik}`.

Z nazwy `6_20262_165.jpg` widać, że CEM trzyma pliki w schemacie `{specjalizacja?}_{sesja}_{nr_pytania}.jpg`. Po poprawce walidator od razu wyłapie każde pytanie, w którym `<img>` jest w HTML-u, a nie trafiło do `images`.

## Human

to napisz mi co wkleic do bota poprawiajacego parsera

## Assistant

Gotowiec do wklejenia. Bot nie zna naszej rozmowy, więc wszystko jest w środku. Razem z promptem wrzuć mu `validate_cem_jsonl.py`.

````
Poprawiasz parser crawla pytań CEM (cem.edu.pl, LDEK). Wynik: JSONL, jedno pytanie na linię, plik na sesję. Przeanalizowałem wyjście dla LDEK jesień 2026 (200 pytań). Struktura i klucze są OK, ale jest 5 błędów do naprawy. NIE zmieniaj niczego poza poniższymi punktami. Tekst pytań ma zostać 1:1 (żadnego poprawiania literówek, cudzysłowów ani interpunkcji).

## 1. [KRYTYCZNE] Obrazki nie są wyłapywane
W Q165 surowy HTML zawiera:
  ...strzały:</p><img src=".//obrazki//6_20262_165.jpg"><br><br /><p><b>A.</b> ...
a pole `images` jest puste. Obrazek leży między treścią a opcjami, poza <p>.
Poprawka:
- szukaj <img> w CAŁYM bloku pytania (div.marginesy), nie tylko w <p> treści/opcji
- normalizuj src: ".//obrazki//X.jpg" → https://cem.edu.pl/pytcem/obrazki/X.jpg
- pobierz plik do img/{plik_sesji}_q{NNN}_{k}.{ext} (np. img/LDEK_2026_jesien_q165_1.jpg)
- przypisz `where`: "stem", jeśli <img> stoi przed pierwszą opcją; "option_X", jeśli wewnątrz opcji X
- rekord: {"src_url": "...", "local_path": "img/...", "sha256": "...", "where": "stem"}
- jeśli pobranie się nie uda, nadal dopisz wpis z "local_path": null i "error": "<opis>". Nigdy nie pomijaj po cichu.

## 2. [KRYTYCZNE] Plain text zjada przejścia linii i zostawia śmieciowe spacje
Obecnie w pytaniach z wyliczanką (~60 pytań):
  "...ProTaper:1) technika ta...;2) narzędzia te..."
Poprawka w konwersji HTML → tekst (dotyczy tylko pól `stem` i `options`, NIE `*_html` ani `raw_block_html`):
- <br>, <br/>, <br /> → "\n" PRZED usunięciem tagów
- &emsp; / U+2003 (CEM wstawia ich serie do wyrównania kolumn) → usuń; ciągi białych znaków wewnątrz linii zwiń do jednej spacji; usuń spacje na końcach linii
- <sup>X</sup> → odpowiednik Unicode, jeśli istnieje (⁻ ⁺ ⁰-⁹), np. "F<sup>-</sup>" → "F⁻"; <sub>X</sub> → ₀-₉. Gdy nie ma odpowiednika, zostaw sam X.
- dekoduj wszystkie encje HTML
Oczekiwany wynik:
  "...ProTaper:\n1) technika ta dedykowana jest...;\n2) narzędzia te występują..."
Fraza "Prawidłowa odpowiedź to:" na końcu treści pytań wielokrotnych (T-ZEST) jest częścią ORYGINALNEJ treści CEM. ZOSTAW ją.

## 3. Statystyki: RPBI jest per opcja
Tabela statystyk ma 12 kolumn:
  Procent odp. A–E | Wskaźnik trudności | M.D.* | RPBI** A | RPBI B | RPBI C | RPBI D | RPBI E
Docelowo:
  "stats": {
    "pct": {"A": 3.3, "B": 0.3, "C": 0.2, "D": 1.9, "E": 94.2},
    "difficulty_index": 0.919,
    "discrimination_index": 0.131,
    "rpbi": {"A": -0.289, "B": -0.112, "C": -0.04, "D": -0.021, "E": 0.269},
    "extra_columns": {}
  }
- usuń pole `point_biserial`
- RPBI nie trafia już do extra_columns. Tam lądują tylko NIEZNANE kolumny (nagłówki czytaj dynamicznie, nie po indeksach)
- brak wartości → null, nigdy 0

## 4. Brakujące metadane CEM (są w hidden inputach bloku)
Dodaj do rekordu, jako stringi:
- "cem_question_id": value z <input type="hidden" name="id1" ...> (np. "261748"). Uwaga: name to "id" + numer pytania na stronie, szukaj po wzorcu name="id\d+" w formularzu komentarza
- "cem_sesja": value z name="sesja" (np. "20262")
- "cem_specjalizacja": value z name="specjalizacja" (np. "3")

## 5. manifest.json w katalogu wyjściowym
{
  "parser_version": "...", "commit": "...", "crawled_at": "ISO8601",
  "sessions": [
    {"file": "LDEK_2026_jesien.jsonl", "exam": "LDEK", "year": 2026, "season": "jesien",
     "cem_sesja": "20262", "questions": 200, "missing": [], "images": 1,
     "images_failed": 0, "validator_errors": 0, "validator_warnings": 15}
  ]
}

## Nie ruszaj
- `raw_block_html`, `stem_html`, `options_html`: bez zmian (surowe)
- `currency_comments` może zostać [] (CEM pokazuje tylko formularz, nie listę komentarzy)
- `subject_raw` = null (CEM nie podaje dziedziny)
- cache surowego HTML na dysku i throttle 1–2 s na request

## Kryterium akceptacji
Uruchom dołączony walidator na każdym wygenerowanym pliku:
  python3 validate_cem_jsonl.py out/*.jsonl
Wymagane: 0 ERR. WARN-y typu "klucz X nie jest najczęstszą odpowiedzią" / "RPBI klucza ≤ 0" są merytoryczne, nie są błędem parsera i mają zostać (to flagi do recenzji).
Kontrola punktowa po poprawce, LDEK jesień 2026:
- Q165: images ma 1 wpis, where="stem", plik istnieje na dysku
- Q21: stem zawiera "\n1)" i "\n2)"
- Q57: brak U+2003 w stem
- Q43: stem kończy się "2500 ppm F⁻?"
- Q1: stats.rpbi.E == 0.269, cem_question_id == "261748"
Najpierw puść poprawiony parser na samej sesji jesień 2026 i pokaż wynik walidatora. Dopiero potem crawl pozostałych sesji.
````

Po poprawce podeślij mi nowy plik jesień 2026, to zrobię z niego pierwszy SQL i sprawdzimy cały pipeline od crawla do bazy.
