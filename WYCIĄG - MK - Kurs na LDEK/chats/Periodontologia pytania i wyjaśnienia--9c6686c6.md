# Periodontologia pytania i wyjaśnienia

## Human

Zadanie: przeaudytuj pytania z perdiodonologii na Kursie na LDEK, następnie dorób do nich wyjaśnienia zgodnie z najnowszym standardem UFO. Książka będca podstawą leży w folderze Zenit Labs, periodonotlogia -> txt. na txt bedzie ci pracowac się szybcije. zanim zaczniesz - potiwerdz, ze masz dostęp do wszystkiego.

## Assistant

Sprawdzam po kolei: bazę pytań w Supabase, standard UFO i dostęp do folderu z książką.

_[Claude used mcp__memory__memory_read]_

_[Claude used ToolSearch]_

_[Claude used enable__mcp__remote-devices__computer]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used mcp__Supabase__execute_sql]_

## Human

ksiazka do perio jest na dysku google w folderze zenit labs kurs na ldew peridonologia

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__get_file_metadata]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__read_file_content]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Projects]_

Wszystko mam, możemy startować. Nic jeszcze nie ruszałem, tylko czytałem.

**Książka (Twój Dysk Google → Książki → Periodontologia → `.txt`)**
- Jest wszystkie 16 rozdziałów jako `*_CZYSTY_TEKST.txt`, od 1 (anatomia i fizjologia przyzębia) do 16 (związek z chorobami ogólnymi).
- Plus „Wykaz rozdziałów”. Numeracja rozdziałów zgadza się 1:1 z tematami w bazie.

**Baza (Supabase „Kurs na LDEK”, przedmiot `ldew-periodontologia`)**
- To jest **383 pytania** w tematach PER-01 do PER-16, wszystkie aktywne.
- `question_count` zgadza się z faktyczną liczbą wierszy w każdym temacie.
- Wszystkie mają `source='own'`. Żadne nie ma `explanation_blocks`, czyli **0 w UFO 3.0**. Każde ma tylko starą prozę.
- W praktyce to nie jest konwersja. Konwerter legacy nie może dodawać faktów, więc wyszłyby same TODO. To będzie przepisanie przez pisarza ze źródłem: dowody z książki, PIVOT i komentarz do każdego dystraktora. Tak samo jak przy protetyce.

**Standard i narzędzia (projekt)**
- `UFO-3.0-STANDARD.md` w wersji **3.0.2** (09.10) to najnowsza wersja w projekcie.
- Mam karty `KARTA-AGENTA-PRZEPISYWANIE`, `PISARZ-NOWE-PYTANIA` i `RECENZJA-SLEPA`.
- Skrypty `ufo3_contract / build / audit / templates / sql` też są.
- Są też stare raporty z produkcji perio (`RAPORT-PORANNY-PER02-06`, `PER07-16`, `STAN-PER01`). Przejrzę je przed audytem, żeby znać znane miny.

**Plan, temat po temacie**
1. **Audyt merytoryczny pytań** na tle rozdziału:
   - czy klucz jest poprawny,
   - czy twierdzenie nie jest mocniejsze niż w książce,
   - dystraktory,
   - CEM-owe zakazy (najdłuższa poprawna, meta-odwołania, „wszystkie powyższe”).
   - Błędny klucz poprawiam w pytaniu. Nie dopisuję w wyjaśnieniu formułek typu „klucz mówi X”.
2. **Wyjaśnienia UFO 3.0**: ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE albo STWIERDZENIA, a PUŁAPKA i KONTRAST tylko tam, gdzie są potrzebne. Do tego co najmniej jeden `dowód:` z rozdziału na pytanie.
3. `ufo3_build` i `ufo3_audit`, aż będzie 0 FAIL.
4. Ślepa recenzja w osobnym agencie.
5. Wynik to raport z audytu plus SQL, w którym bloki wchodzą przez `apply_explanation_blocks` ze statusem draft, a stara proza zostaje w `explanation_legacy`. **Do bazy nic nie zapisuję bez Twojego OK.**

Dwie rzeczy do potwierdzenia przed startem:
- **Zakres poprawek:** jeśli audyt znajdzie błędny klucz albo kiepski dystraktor, mam od razu przygotować poprawkę treści pytania (osobny SQL do zatwierdzenia), czy tylko to zgłosić?
- **Kolejność:** proponuję zacząć od PER-01 jako pilota (30 pytań). Pokażę Ci wynik i po Twojej akceptacji jadę z resztą partiami. Pasuje?

## Human

żadnego pilota. zarekrutuj tylu agentów, ile potrzeba by skonczyc to sprawnie i ruszaj z tematem by wypchnac to wszystko

## Assistant

Ruszam bez pilota: rozkładam 16 tematów na równoległych agentów-pisarzy, potem ślepa recenzja i wsad do bazy. Najpierw składam warsztat (skrypty, książka, eksport pytań), żeby agenci dostali gotowe paczki.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used Bash]_

_[Claude used Bash]_

Sztuczka działa, rozmiary zgadzają się co do bajta z Dyskiem. Dociągam pozostałe 7 rozdziałów.

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used Bash]_

Książka w komplecie (16/16, rozmiary co do bajta). Teraz skrypty i standard.

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Teraz eksport 383 pytań z bazy (jednym zapytaniem, żeby wynik poszedł prosto na dysk).

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `scal_body.py`**

```python
#!/usr/bin/env python3
"""Scala bloki UFO z praca/<p>.body.txt z nagłówkami eksportu.

  python3 narzedzia/scal_body.py <p>          # np. per-05

Wejście: kolejka/<p>.jsonl (+ opcjonalnie praca/<p>.fix.jsonl z poprawkami treści),
praca/<p>.body.txt (sekcje „=== <id>” z polami od ZASADA/WYJAŚNIENIE do końca PROJEKT).
Wyjście: praca/<p>.txt. ID, PYTANIE, opcje i KLUCZ pochodzą wyłącznie z eksportu
(po nałożeniu poprawek z .fix.jsonl, jeśli są). Pytania bez sekcji w body są pomijane.

Format praca/<p>.fix.jsonl (jedna linia = jedno pytanie, tylko zmieniane pola):
  {"id": "per-05-007", "text": "...", "options": [{"id":"a","text":"..."},...],
   "correct_option_id": "b", "powod": "krótko: co było źle i cytat [s.N]"}
"""
import json, os, re, subprocess, sys, tempfile

p = sys.argv[1]
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.dirname(here)
rows = [json.loads(l) for l in open(f"{root}/kolejka/{p}.jsonl", encoding="utf-8") if l.strip()]
fixp = f"{root}/praca/{p}.fix.jsonl"
fixed = []
if os.path.exists(fixp):
    fixes = {}
    for l in open(fixp, encoding="utf-8"):
        if l.strip():
            f = json.loads(l); fixes[f["id"]] = f
    for r in rows:
        f = fixes.get(r["id"])
        if f:
            for k in ("text", "options", "correct_option_id"):
                if k in f: r[k] = f[k]
            fixed.append(r["id"])
    unknown = [k for k in fixes if k not in {r["id"] for r in rows}]
    if unknown: sys.exit(f"BŁĄD: fix.jsonl z nieznanym ID: {unknown}")
src = tempfile.mktemp(suffix=".jsonl")
with open(src, "w", encoding="utf-8") as g:
    for r in rows: g.write(json.dumps(r, ensure_ascii=False) + "\n")
tmp = tempfile.mktemp(suffix=".txt")
subprocess.run([sys.executable, f"{root}/fabryka/scripts/ufo3_build.py", "export", src, "--out", tmp],
               check=True, capture_output=True)
heads, order = {}, []
for blk in open(tmp, encoding="utf-8").read().split("\n---\n"):
    m = re.search(r"^ID:\s*(\S+)", blk, re.M)
    if not m: continue
    k = re.search(r"^KLUCZ:.*$", blk, re.M)
    heads[m.group(1)] = blk[:k.end()].strip("\n")
    order.append(m.group(1))
body = {}
for sec in re.split(r"^=== ", open(f"{root}/praca/{p}.body.txt", encoding="utf-8").read(), flags=re.M):
    sec = sec.strip("\n")
    if not sec: continue
    qid, _, rest = sec.partition("\n")
    body[qid.strip()] = rest.strip("\n")
unknown = [q for q in body if q not in heads]
if unknown: sys.exit(f"BŁĄD: sekcje body z nieznanym ID: {unknown}")
out, skipped = [], []
for q in order:
    if q in body: out.append(heads[q] + "\n\n" + body[q] + "\n")
    else: skipped.append(q)
open(f"{root}/praca/{p}.txt", "w", encoding="utf-8").write("\n---\n\n".join(out))
print(f"scalono {len(out)} pytań → praca/{p}.txt; z poprawioną treścią: {fixed or '—'}; pominięte (brak w body): {skipped or '—'}")

```

Kalibruję pipeline na dwóch pytaniach, zanim puszczę agentów.

**Claude created `test.body.txt`**

```
=== per-05-001
ZASADA: Sonda WHO: kulka 0,5 mm, odcinek jasny 3 mm i czarny 2 mm; sonda co 1 mm mierzy dodatkowo dziąsło właściwe i recesje.
WYJAŚNIENIE:
Wyróżnikiem sondy WHO jest **kulka 0,5 mm** i wyskalowanie **3 mm jasny, 2 mm czarny**, dalej co 3 mm. Pomiar szerokości dziąsła właściwego i recesji to dodatkowa możliwość sondy kalibrowanej co 1 mm, a nie cecha WHO.

Obie sondy stosuje się z tą samą siłą **0,25 N**, więc siła nacisku ich nie różnicuje.
PIVOT: b | pomiar dziąsła właściwego i recesji to cecha sondy kalibrowanej co 1 mm
DLACZEGO-NIE:
a: Siła nie różnicuje sond: periodontologiczną stosuje się z naciskiem 0,25 N, a nie mniejszą siłą 0,1 N.
b: Dodatkowy pomiar dziąsła właściwego i recesji umożliwia właśnie sonda kalibrowana co 1 mm, a nie sonda WHO.
c: Podziałka jednostajna z odczytem w milimetrach to cecha sondy kalibrowanej co 1 mm; sonda WHO ma odcinki 3 i 2 mm.
d: Tworzywo sztuczne lub grafit to sondy do tkanek wokół wszczepów, a nie cecha sondy WHO.
PUŁAPKA: Sonda WHO służy do kodów przesiewowych, sonda co 1 mm do dokładnych pomiarów; cecha pomiaru milimetrowego wskazuje na sondę kalibrowaną.

PROJEKT:
dowód: [s.54] „sondy periodontologicznej WHO zakończonej kulką 0,5 mm i wyskalowanej następująco: pierwszy odcinek jest jasny i posiada długość 3 mm, następny jest czarny o długości 2 mm”
dowód: [s.54] „Sondą kalibrowaną co 1 mm (► ryc. 5.1B) można dodatkowo zmierzyć szerokość strefy dziąsła właściwego oraz ustalić obecność i wymiary recesji dziąsłowych”
dowód: [s.55] „Sondę periodontologiczną używa się z siłą nacisku 0,25 N”
dowód: [s.55] „stan tkanek okołowszczepowych bada się sondami plastikowymi lub grafitowymi, aby uniknąć zarysowania”

=== per-05-002
WYJAŚNIENIE:
Prawdziwe są kody 3 i 4; fałszywe dotyczą średnicy kulki, długości czarnego odcinka i przeznaczenia sondy.
ZASADA: Kody sondy WHO: 3 — kieszonki 3,5–5,5 mm, 4 — co najmniej 6 mm; kulka 0,5 mm, odcinki 3 mm jasny i 2 mm czarny.
STWIERDZENIA:
1 | F | kulka o średnicy 1 mm | Sonda WHO kończy się kulką o średnicy 0,5 mm. | Sondę WHO zakończono kulką o średnicy 0,5 mm.
2 | P | kod 3: kieszonki 3,5–5,5 mm | Kod 3 oznacza obecność kieszonek od 3,5 do 5,5 mm.
3 | F | czarny odcinek długości 3 mm | Odcinek jasny ma 3 mm, a czarny 2 mm. | Czarny odcinek ma długość 2 mm.
4 | F | sonda do zabiegów chirurgicznych | Sondę WHO stworzono do badań epidemiologicznych, zwłaszcza CPITN i PSR. | Sondę WHO opracowano do badań epidemiologicznych.
5 | P | kod 4: kieszonki co najmniej 6 mm | Kod 4 oznacza kieszonki o głębokości co najmniej 6 mm.
PIVOT: 3 | czarny odcinek 2 mm, jasny 3 mm
PUŁAPKA:

PROJEKT:
dowód: [s.54] „3 – obecność kieszonek od 3,5 do 5,5 mm, 4 – obecność kieszonek co najmniej 6 mm”
dowód: [s.54] „pierwszy odcinek jest jasny i posiada długość 3 mm, następny jest czarny o długości 2 mm”
dowód: [s.54] „Sondę WHO stworzono do badań epidemiologicznych, zwłaszcza do badania wskaźnika CPITN”
uwaga: Pułapka pominięta — tylko Zasada od drugiej strony

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `KARTA-AGENTA-PERIO.md`**

```markdown
# Karta agenta — periodontologia LDEW: audyt pytań + wyjaśnienia UFO 3.0

Masz jeden temat (PER-NN) z bazy Kurs na LDEK (`ldew-periodontologia`). Robisz dwie rzeczy:
1. **Audyt merytoryczny i formalny każdego pytania** wobec podręcznika.
2. **Wyjaśnienia w standardzie UFO 3.0** (pełne v3, ze źródłem, bez TODO).

Pracujesz sam, bez nadzoru. Nie masz dostępu do bazy i nie próbujesz go zdobyć. Oddajesz pliki.
Katalog roboczy: `/home/claude/perio` (dalej `$P`). Ścieżki względem niego. Pliki tymczasowe tylko
w `scratch/<twoja-nazwa>/`. Nie dotykasz plików innych tematów ani skryptów w `fabryka/`.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — **przeczytaj CAŁY przed startem** | `STANDARD-UFO-3.0.md` |
| Wzorce gotowych bloków (SBA i zestaw) — przeczytaj | `wzorce/wzorce-ufo3.txt`, `praca/test.txt` (per-05-001, per-05-002 — kalibracja, przeszły audyt `--strict`, walidator bazy i verify_source) |
| Źródło: Górska R. (red.), Periodontologia. Podręcznik dla studentów i do LDEK, wyd. 3.1 (2022) | `zrodla/` — rozdział N = temat PER-NN (plik zaczyna się od `N_`), znaczniki stron `[s.NNN]` |
| Twoje pytania (z bazy, z dotychczasowym wyjaśnieniem prozą w polu `explanation`) | `kolejka/per-NN.jsonl` |
| Skrypty | `narzedzia/scal_body.py`, `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |

## Część 1 — audyt pytania (przed pisaniem bloków)

Dla każdego pytania, zanim przeczytasz stare wyjaśnienie: rozwiąż je sam, potem sprawdź w książce
(grep w swoim rozdziale, potem w całym `zrodla/`). Oceń:

- **A1 Klucz poprawny i jedyny obronny** wobec książki? Czy inna opcja też się broni?
- **A2 Stwierdzenia w zestawach** — każde P/F jednoznaczne klinicznie, nie „według jednego podziału”?
- **A3 Siła twierdzeń** w trzonie i opcjach zgodna ze źródłem (opcja-klucz mówi „zawsze”, a książka „zwykle” → wada)?
- **A4 Wady formalne:** literówki, niejednoznaczny trzon, odwołanie do ryciny, para lustrzana (dystraktor = klucz z zamienionymi stronami),
  meta-odwołania do źródła, „wszystkie/żadne z powyższych”, **klucz SBA najdłuższą opcją (liczone w znakach, ściśle dłuższy)** — żelazna reguła,
  dwie opcje o tej samej treści, opcja zestawu identyczna z inną.
- Wstępny skan: kluczem najdłuższym są dziś `per-04-009, per-07-020, per-07-023, per-08-017, per-08-018, per-09-016, per-10-021, per-11-005, per-11-006, per-13-002`.
  Przy SBA napraw (skróć klucz albo wydłuż dystraktor merytorycznie — nie watą). Przy zestawach długość wynika z liczby numerów — zostaw, odnotuj `uwaga:`.

**Decyzja przy wadzie** (obowiązuje od 10.2026: pytanie ma być poprawne dziś, wyjaśnienie nie lawiruje „klucz mówi X, ale…”):
- Wada naprawialna (zły klucz, sporne stwierdzenie, literówka, najdłuższy klucz, dwuznaczność) → **poprawiasz treść** w
  `praca/per-NN.fix.jsonl` (jedna linia JSON na pytanie, tylko zmieniane pola: `text`, `options` jako pełna tablica
  `[{"id":"a","text":"..."},…]`, `correct_option_id`, plus `"powod"`: co było źle + cytat `[s.N]`). Bloki piszesz pod
  poprawioną wersję — `scal_body.py` sam nakłada poprawki na nagłówki. Zasady poprawek:
  - zmieniasz minimum; zachowujesz styl CEM i formę pytania (typ, liczba opcji, numeracja stwierdzeń);
  - klucz nigdy najdłuższy (znaki); dystraktory wiarygodne, nie wata; zero „wszystkie/żadne z powyższych” (dozwolone „wszystkie wymienione”);
  - w zestawach: opcje = zestawy numerów, zestaw klucza = dokładnie stwierdzenia prawdziwe, zestawy unikalne;
    jeśli zmieniasz prawdziwość stwierdzenia, przelicz klucz i sprawdź, czy któryś dystraktor nie stał się kluczem;
  - typograficzne cudzysłowy „ ”, nigdy prosty `"` w treści.
- Pytanie nienaprawialne (do wyrzucenia albo napisania od nowa) → nie piszesz bloków, wpis do `praca/KONFLIKTY-per-NN.txt`
  (ID + 1–3 zdania + cytat). Ma to być rzadkość.
- Każdą poprawkę i każdy konflikt odnotuj też w PROJEKT pytania (`treść: <wada> | poprawka: <co zmieniono>`).

## Część 2 — bloki UFO 3.0 (tryb: konwerter ze źródłem)

Stare wyjaśnienie (pole `explanation` w `kolejka/per-NN.jsonl`) to proza. Robisz z niej pełne v3. **Masz książkę**, więc
brakujące elementy (komentarz do dystraktora, korekta fałszywego stwierdzenia, kryterium PIVOT) dopisujesz ze źródła.

Reguła faktów:
- Fakt ze starego wyjaśnienia, trzonu albo opcji — wolno użyć, o ile zgadza się z książką.
- Fakt nowy — tylko z cytatem w PROJEKT: `dowód: [s.NNN] „dosłowny fragment z książki”` (≥ 8 słów, przepisany dosłownie z `zrodla/`,
  strona = ostatni znacznik `[s.N]` nad fragmentem). Jedna myśl = jeden wiersz = jeden cudzysłów.
- **Każde pytanie ma ≥ 1 `dowód:`** potwierdzający klucz albo rozstrzygające stwierdzenie.
- Stare wyjaśnienie sprzeczne z książką → nie przenosisz, piszesz zgodnie z książką, `korekta-legacy: <co było> → <co jest> [s.N]`.
- Brak pokrycia w książce dla rzeczy koniecznej → `wiedza-ogólna: <czego dotyczy>` (NIE `dowód:`). Oszczędnie.
- **Siła twierdzenia = siła źródła.** Książka mówi „może/często/zwykle/zaleca się” → blok nie mówi „zawsze/wyklucza/jedyny/konieczna” i nie stawia `→` jak przy pewnym skutku.
- **Opinia albo jedno badanie ≠ reguła.** Odsetki z jednego badania, autorskie podziały → „w badaniach…”, „opisuje się…”, nigdy prawo ogólne w Zasadzie.

Bloki piszesz do `praca/per-NN.body.txt`, sekcja na pytanie (w kawałkach po 6–10 pytań):

```
=== per-NN-00X
ZASADA: …                         (SBA: ZASADA, potem WYJAŚNIENIE:)
WYJAŚNIENIE:
…
PIVOT: litera | kryterium
DLACZEGO-NIE:
a: …                              (każda opcja poza kluczem)
PUŁAPKA: …                        (albo pusty „PUŁAPKA:”)
KONTRAST: …                       (opcjonalnie, format jak w standardzie/wzorcach)

PROJEKT:
dowód: [s.NN] „…”
```

Zestawy (`STWIERDZENIA`) — jak `praca/test.txt`, per-05-002: najpierw `WYJAŚNIENIE:` (jedno zdanie spinające ≤ 300 znaków, w tej
samej linii co po dwukropku albo w następnej), `ZASADA:`, potem `n | P/F | etykieta | uzasadnienie | korekta` (korekta obowiązkowa dla F,
zakazana dla P; etykieta rzeczownikowa ≤ 60 znaków, ≤ 40 przy 9+ stwierdzeniach; bez znaku `|` w treści), `PIVOT: numer | kryterium`.

Na każde pytanie:
- rozwiąż sam → najsilniejszy dystraktor = PIVOT;
- SBA: ZASADA (fiszka ≤ 140 znaków, bez boldów, bez wyliczanki 4+ z „+”), WYJAŚNIENIE (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów, 1–3 boldy; ostatni akapit nie powtarza Zasady),
  DLACZEGO-NIE dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, jedno zdanie, zachowaj kwalifikator opcji i obal zdanie z nim);
- pytania z przeczeniem („nie jest”, „z wyjątkiem”, „fałszywe”): kluczem jest jedyne zdanie fałszywe; komentarze do pozostałych mówią, dlaczego są prawdziwe („Trafne: …”); akapit 1 obala klucz;
- PUŁAPKA tylko jako heurystyka przenośna celująca w PIVOT; inaczej puste pole i `uwaga: Pułapka pominięta — <powód>` (realnie ~60% pytań ma Pułapkę);
- KONTRAST tylko z nowym wymiarem spoza Wyjaśnienia;
- E10: kwalifikator z opcji (zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero, natychmiast, niezmienion-, każd-, wszystk-, tylko, „bez ”) musi wystąpić w komentarzu do niej;
- E04/E05: akapit 1 zawiera słowa z kryterium PIVOT; ostatni akapit nie powtarza Zasady.

## Zakazy (audyt część łapie, resztę pilnujesz sam)

- T1–T9: litery opcji w treści („odpowiedź B”), `#`, emoji, meta-odwołania („zgodnie z materiałem”, „według podręcznika/autorów”, „w tym podziale”, „jak podano”),
  -łeś/-łaś, tryb rozkazujący na początku komentarza, „wszystkie/żadne z powyższych”, prosty cudzysłów `"`, `TODO`.
- Zero nazwisk autorów i słów „podręcznik”, „książka”, „Górska”, „źródło”, „materiał”, „rozdział” w blokach. Cytaty i strony tylko w PROJEKT.
- Zero fraz: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.
- Typowa cecha nie udaje bezwyjątkowej. Strzałka `→` tylko dla przyczynowości (max 3 w akapicie).

## Bramki (po każdym kawałku i na końcu)

```
python3 narzedzia/scal_body.py per-NN
python3 fabryka/scripts/verify_source.py praca/per-NN.txt --source zrodla/        # 0 niepotwierdzonych
python3 fabryka/scripts/ufo3_build.py build praca/per-NN.txt --out-prefix out/per-NN --source writer
python3 fabryka/scripts/ufo3_audit.py out/per-NN.full.jsonl --strict --report out/per-NN.audyt.md
```
- Cel: **0 FAIL, 0 niepotwierdzonych cytatów**, WARN ≤ 10% pytań; każdy zostawiony WARN uzasadniony w PROJEKT (`uwaga: E0x — …`).
- Ostrzeżenia verify_source o stronie typu „faktycznie [2.1]” to artefakt nagłówków — ignoruj, jeśli `[s.N]` zgadza się z ostatnim znacznikiem nad cytatem.
- Samokontrola na końcu: wylosuj 5 pytań, przeczytaj każde zdanie bloków i sprawdź pokrycie (trzon / opcje / stare wyjaśnienie / dowód).

## Raport

Na końcu zapisz `raporty/per-NN.md`:
- tabela: pytań | v3 pełne | poprawki treści (fix) | konflikty | z WARN | korekty-legacy | wiedza ogólna;
- lista poprawek treści: ID — co było źle (1 zdanie) — co zmieniono — cytat;
- lista konfliktów i sporów klucza;
- systemowe wady puli (powtarzalne błędy pytań albo starych wyjaśnień).

Zwróć (≤ 200 słów): tabelę, ID poprawionych pytań z jednym zdaniem każde, konflikty, 3 najczęstsze WARN, problemy systemowe.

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Agenci (16, po jednym na temat) ruszyli. W tym czasie przygotowuję kanał do wsadu, bo 383 bloki to ~1,5 MB JSON-a i nie przepchnę ich ręcznie przez zapytania.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__get_publishable_keys]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used ScheduleWakeup]_

Wszystkie 16 agentów pracuje w tle, po jednym na temat PER-01…PER-16. Każdy robi audyt pytań na tle rozdziału, przygotowuje poprawki treści i pisze bloki UFO 3.0 do 0 FAIL w audycie. Gdy skończą, odezwę się z wynikami. Potem idzie ślepa recenzja i wsad do bazy.

[attachment: KARTA-AGENTA-PERIO.md]

## Assistant

PER-15 gotowe (12/12, 0 FAIL / 0 WARN, 2 poprawki treści). Czekam na pozostałe 15 tematów.

## Assistant

PER-12 gotowe. Odnotowuję jedno do recenzji: per-12-011 przejmuje z książki, że Treponema denticola należy do bakterii czarnopigmentowych. To jest błąd merytoryczny, poprawię go na etapie recenzji.

## Assistant

PER-13 gotowe: 14/14, 6 poprawek treści. Dwie z nich to zamiana „żadne z wymienionych” na zestaw. Czekam na resztę.

## Assistant

PER-06 gotowe (16/16, 5 poprawek). Gotowe są już 4 tematy z 16.

## Assistant

Startuję ślepą recenzję tematów, które już są gotowe, równolegle do pracy pozostałych.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `KARTA-RECENZENTA-PERIO.md`**

```markdown
# Karta recenzenta — ślepa recenzja periodontologii (UFO 3.0)

Recenzujesz jeden temat PER-NN po pierwszym przejściu pisarza. Nie widzisz PROJEKT ani PIVOT pisarza.
Katalog: `/home/claude/perio`. **Nie wolno Ci otwierać** `praca/`, `out/`, `raporty/`, `kolejka/`
przed zakończeniem etapu 1. Pliki tymczasowe tylko w `scratch/<twoja-nazwa>/`. Nie edytujesz plików pisarza.

## Etap 1 — rozwiązanie na ślepo

Plik: `slepa/per-NN.arkusz.md` (pytania bez klucza, już w wersji po poprawkach treści).
Rozwiąż każde pytanie, korzystając ze źródła `zrodla/N_*.txt` (rozdział = numer tematu; w razie potrzeby całe `zrodla/`).
Zapisz `slepa/per-NN.odp.txt` w formacie z arkusza: `ID | litera | pewność(1-5) | uwaga | najsilniejszy dystraktor (litera albo numer stwierdzenia)`.
W uwadze: DWIE / BRAK / NIEJASNE / SPRZECZNE, jak w instrukcji arkusza.

## Etap 2 — recenzja bloków

Dopiero teraz otwórz `slepa/per-NN.bloki.jsonl` (bloki bez pivot, z `correct_option_id`) oraz `STANDARD-UFO-3.0.md` (sekcje 1, 3, 6, 9.2).
Dla każdego pytania odpowiedz na 9 pytań kontrolnych, **ze źródłem otwartym obok** (sprawdzasz w książce, nie z pamięci):
1. Czy klucz jest jedyną obronną odpowiedzią? (porównaj z Twoją odpowiedzią z etapu 1)
2. Twój najsilniejszy dystraktor — czy akapit 1 Wyjaśnienia (SBA) albo rationale (zestaw) go odcina?
3. Czy któryś blok można usunąć bez straty?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka pomaga w innym pytaniu z tematu, czy powtarza Zasadę?
6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie jej fałszywy element, z kwalifikatorem?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności, nazewnictwo CEM) albo **sprzeczne z aktualną wiedzą**, nawet jeśli książka tak pisze (np. błąd druku, przestarzała systematyka)?
9. Czy któreś zdanie mówi mocniej niż książka („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku tylko częstym) albo nie ma pokrycia w książce?

Zarzut zgłaszaj tylko, gdy jest konkretny i sprawdzony w książce. Nie zgłaszaj kwestii gustu.

## Wynik

`slepa/per-NN.recenzja.md`:
- tabela `id | moja odp. | klucz | zgodność | zarzuty (numer pytania kontrolnego: ≤ 20 słów, z [s.N] gdy dotyczy książki)`; pytania bez zarzutów: „OK”;
- pod tabelą: **lista zarzutów krytycznych** (1, 6, 8, 9) z propozycją poprawki (konkretne nowe brzmienie zdania/opcji);
- odsetek pytań, gdzie Twój najsilniejszy dystraktor ≠ ten, który odcina akapit 1.

Zwróć (≤ 150 słów): liczba pytań, zgodność kluczy, liczba zarzutów krytycznych z ID, ewentualne pytania do zmiany treści.

```

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Agent]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `gen_push_sql.py`**

```python
#!/usr/bin/env python3
"""Generuje jeden plik SQL na temat: poprawki treści (fix.jsonl) + wsad bloków v3, w jednej transakcji.

  python3 narzedzia/gen_push_sql.py per-05   → push/per-05.sql

Kolejność w bloku DO: (1) dla każdego pytania z fix.jsonl wpis do question_edits (before/after)
i UPDATE text/options/correct_option_id; (2) apply_explanation_blocks(batch,'writer',false).
Każde odrzucenie (not_found / invalid_blocks) → RAISE → cała transakcja tematu się wycofuje.
"""
import json, os, sys

p = sys.argv[1]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
apply_rows = [json.loads(l) for l in open(f"{root}/out/{p}.apply.jsonl", encoding="utf-8") if l.strip()]
batch = [{"id": r["id"], "blocks": r["blocks"], "refs": r.get("refs", [])} for r in apply_rows]
fixes = []
fp = f"{root}/praca/{p}.fix.jsonl"
if os.path.exists(fp):
    for l in open(fp, encoding="utf-8"):
        if l.strip():
            f = json.loads(l)
            fixes.append({k: f[k] for k in ("id", "text", "options", "correct_option_id", "powod") if k in f})
ids = {r["id"] for r in batch}
missing = [f["id"] for f in fixes if f["id"] not in ids]
if missing: sys.exit(f"BŁĄD: poprawki bez bloków: {missing}")
for s in (json.dumps(batch, ensure_ascii=False), json.dumps(fixes, ensure_ascii=False)):
    if "$UFO$" in s: sys.exit("BŁĄD: znacznik $UFO$ w treści")
fix_json = json.dumps(fixes, ensure_ascii=False)
batch_json = json.dumps(batch, ensure_ascii=False)
sql = f"""DO $do$
DECLARE
  f jsonb; r jsonb; res jsonb; n int := 0;
BEGIN
  FOR f IN SELECT value FROM jsonb_array_elements($UFO${fix_json}$UFO$::jsonb) LOOP
    INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes)
    SELECT q.id, NULL, 'batch', NULL, jsonb_build_object(
      'content', jsonb_build_object(
        'before', jsonb_build_object('text', q.text, 'options', q.options, 'correct_option_id', q.correct_option_id),
        'after', jsonb_build_object('text', coalesce(f->>'text', q.text), 'options', coalesce(f->'options', q.options),
                                    'correct_option_id', coalesce(f->>'correct_option_id', q.correct_option_id))),
      'reason', f->>'powod', 'source', 'audyt-perio-2026-10')
    FROM public.questions q WHERE q.id = f->>'id';
    UPDATE public.questions q SET
      text = coalesce(f->>'text', q.text),
      options = coalesce(f->'options', q.options),
      correct_option_id = coalesce(f->>'correct_option_id', q.correct_option_id)
    WHERE q.id = f->>'id';
    IF NOT FOUND THEN RAISE EXCEPTION 'fix: brak pytania %', f->>'id'; END IF;
  END LOOP;
  res := public.apply_explanation_blocks($UFO${batch_json}$UFO$::jsonb, 'writer', false);
  FOR r IN SELECT value FROM jsonb_array_elements(res->'results') LOOP
    IF r->>'status' <> 'applied' THEN RAISE EXCEPTION 'blocks: % %', r->>'id', r->>'reason'; END IF;
    n := n + 1;
  END LOOP;
  IF n <> {len(batch)} THEN RAISE EXCEPTION 'blocks: applied % of {len(batch)}', n; END IF;
END
$do$;
"""
os.makedirs(f"{root}/push", exist_ok=True)
open(f"{root}/push/{p}.sql", "w", encoding="utf-8").write(sql)
print(f"push/{p}.sql: {len(fixes)} poprawek treści, {len(batch)} bloków, {len(sql)} znaków")

```

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

Czekam na recenzje PER-02 i PER-09 oraz na poprawki, które jeszcze trwają.

[attachment: KARTA-RECENZENTA-PERIO.md]

## Assistant

_[Claude used SendMessage]_

_[Claude used SendMessage]_

Dziewięć tematów jest po recenzji i poprawkach. Sprawdzam je niezależnie (przebudowa, audyt, verify_source) i generuję wsad SQL.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Audyt i wyjaśnienia UFO 3.0 są gotowe dla wszystkich 383 pytań z periodontologii. W bazie jest na razie 88 z nich (5 tematów). Pozostałych 295 nie wgrałem: zabezpieczenie zablokowało część zapisów do produkcyjnej bazy i czeka na Twoje wyraźne potwierdzenie.

**Stan bazy**
- **Wgrane i sprawdzone:** PER-03, 06, 10, 12, 13, czyli 88 pytań ze statusem draft. Poprawki treści są zalogowane w `question_edits`, stare wyjaśnienia zachowały się w `explanation_legacy`, cofnięcie jest możliwe. Pobrałem te pytania z bazy i porównałem z plikami lokalnymi: 86 zgadza się co do znaku. W 2 pytaniach z PER-12 (005 i 009) twarda spacja przed „°C” zamieniła się na zwykłą spację. Treść jest ta sama.
- **Czeka na Twoje OK:** PER-01, 02, 04, 05, 07, 08, 09, 11, 14, 15, 16, razem 295 pytań. Pliki SQL są gotowe w `push/`. Każdy temat idzie w jednej transakcji, więc przy jakimkolwiek odrzuceniu cały temat się wycofuje. Napisz „wgrywaj resztę”, a dokończę i sprawdzę tak samo.

**Jak to przebiegło**
- Pisało 16 agentów, po jednym na temat, a każdy temat dodatkowo przeszedł przez osobnego ślepego recenzenta. Recenzent najpierw rozwiązywał pytania bez klucza, dopiero potem oceniał bloki z książką obok. Zgodność z kluczem wyszła 383/383.
- Wszystkie zarzuty z recenzji wróciły do autorów i każdy został przyjęty albo odrzucony z uzasadnieniem.
- Wynik końcowy: 0 FAIL i 0 WARN w audycie `--strict`, ok. 1900 cytatów sprawdzonych z książką i 0 niepotwierdzonych. Kontrola formalna też czysta: klucz nigdy nie jest najdłuższą opcją, nie ma „żadne z wymienionych” ani prostych cudzysłowów.

**Co wyszło w audycie pytań**
- Treść poprawiona w 124 pytaniach. Klucz zmienił literę tylko w jednym: per-08-017, gdzie opcje dostały nową kolejność.
- Najczęstsze wady:
  - **pary lustrzane:** dystraktor był kluczem z zamienionymi stronami;
  - **dwie obronne odpowiedzi:** dystraktor też dawał się obronić;
  - **wynik jednego badania podany jak reguła;**
  - **klucz najdłuższą opcją:** 10 pytań;
  - **„żadne z wymienionych” w zestawach.**
- Poprawiłem też miejsca, gdzie książka jest nieaktualna albo błędna, zgodnie z zasadą „pytanie ma być poprawne dziś”:
  - T. denticola była podana jako bakteria czarnopigmentowa;
  - archeony były nazwane bakteriami;
  - protezę kazano przechowywać na sucho;
  - HbA1c 6,5% było „normą” u chorego, a to próg rozpoznania cukrzycy;
  - przy periimplantitis reakcję na ciało obce podawano jako główną przyczynę;
  - przy EHI 5 i błonach resorbowalnych były nieaktualne informacje.
- Stare wyjaśnienia prawie wszędzie dopisywały mechanizmy, których w książce nie ma, i mówiły mocniej niż ona. Tych zdań nie przeniosłem do nowych bloków.

**Do Twojej decyzji albo recenzji klinicznej**
- **Plik rozdziału 8 na Dysku jest podrzucony.** Ma wklejony fałszywy podrozdział o metaamfetaminie w leczeniu przyzębia (badania „na bezdomnych narkomanach w Michigen”), do tego „Czeczeńskich naukowców” i „Donos 1960”. Żadne pytanie ani blok się na tym nie opiera, sprawdzili to autor i recenzent. Plik trzeba podmienić, zanim ktoś zrobi z niego kolejne pytania. Warto ustalić z Darkiem, skąd się to wzięło.
- 60 wierszy `wiedza-ogólna` i 8 sporów klucza o niskiej sile czeka na walidatora klinicznego. Wszystkie są w raportach.
- per-03-012 zostało przebudowane od podstaw: stary klucz o cukrzycy i periimplantitis był niezgodny z konsensusem 2017.

Pliki są w `/home/claude/perio`:
- `raporty/per-NN.md`: raport tematu z sekcją „Po recenzji”
- `slepa/per-NN.recenzja.md`: ślepe recenzje
- `push/per-NN.sql`: wsady do bazy

## Human

spushuj wszystko na supabase

## Assistant

Wgrywam pozostałe 11 tematów (295 pytań), po jednym agencie na temat. Każdy temat idzie w osobnej transakcji, a potem sprawdzę je w bazie co do znaku.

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

Ruszyło wgrywanie pozostałych 11 tematów (295 pytań). Każdy temat idzie w osobnej transakcji, więc błąd w jednym nie psuje pozostałych. Gdy agenci skończą, porównam każde pytanie w bazie co do znaku z plikami lokalnymi i dam Ci wynik.

## Assistant

PER-15 wgrane. Czekam na pozostałe 10.

## Assistant

Agentowi od PER-04 przerwano wysyłanie zapytania w trakcie przepisywania, więc do bazy nic z tego tematu nie trafiło. Poczekam na pozostałe tematy i potem zajmę się PER-04 osobno.

## Assistant

PER-14 wgrane (20/20). Czekam na resztę.

## Assistant

PER-05 wgrane. Czekam na resztę, a potem sprawdzę wszystko sumami kontrolnymi.

## Assistant

PER-01 wgrane. Każdy wiersz zweryfikuję sumą kontrolną, gdy skończą pozostali agenci.

## Assistant

PER-07 wgrane. Czekam na resztę.

## Assistant

PER-09 wgrane. Czekam na resztę.

## Assistant

PER-11 wgrane. Zostały PER-02, 08 i 16, a do tego PER-04 do ponowienia.

## Assistant

PER-16 też przerwało w połowie przepisywania. Wygląda na to, że problemem jest długość wyjścia, a nie sama treść. Gdy skończą PER-02 i PER-08, podzielę PER-04 i PER-16 na mniejsze partie.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

Czekam na pozostałe 5 części, potem weryfikacja md5 całości.

_[Claude used Bash]_

Remaining: PER-04 cz.2, PER-16 cz.2–4. Czekam.

## Assistant



## Assistant

PER-04 komplet. Zostały PER-16 cz. 2–4.

## Assistant

Czekam na PER-16 cz. 3 i 4.

## Assistant

Został tylko PER-16 cz. 3.

## Assistant

All parts done. Now verify md5 against DB.

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Parsowanie trafiło w escapowane `\\n` — poprawiam.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: DO-RECENZJI-KLINICZNEJ.md**

Cała periodontologia jest już w Supabase: 383 pytania z 16 tematów. Wszystkie mają wyjaśnienia w standardzie UFO 3.0 i wszystkie są na razie w statusie roboczym (draft).

**Zgodność z tym, co przygotowałem**
- **15 z 16 tematów** zgadza się z wersją lokalną co do znaku: treść, opcje, klucz i bloki wyjaśnień.
- **PER-12** ma dwie drobne różnice w pytaniach 005 i 009. Przy wgrywaniu twarda spacja zamieniła się w zwykłą. Treść jest ta sama, więc tego nie poprawiałem.
- **Stare wyjaśnienia nie zniknęły.** Każde z 383 pytań ma pierwotny tekst zachowany w osobnym polu.
- **124 pytania miały poprawioną treść.** Każda zmiana ma w historii edycji zapis „przed i po” razem z powodem, a żadna nie weszła dwa razy.
- **Klucz zmieniłem tylko w jednym pytaniu: per-08-017.**

**Do zrobienia po Twojej stronie**
- **Recenzja kliniczna.** Przygotowałem listę 63 pozycji w pliku DO-RECENZJI-KLINICZNEJ.md, a kopia leży też w projekcie. Są tam dwie grupy:
  - **6 spornych kluczy:** per-01-012, per-03-015, per-04-026, per-05-005, per-08-020 i per-11-016. Klucze są obronne, ale warto na nie spojrzeć. Najbardziej per-05-005: według oryginalnej skali Langego wynik API 22% mógłby bronić opcji d.
  - **57 faktów spoza podręcznika.** Nie ma do nich cytatu z książki, są oparte na wiedzy ogólnej.
- **Publikacja.** Pytania są w statusie roboczym, więc trzeba je zatwierdzić, żeby nowe wyjaśnienia stały się oficjalne.
- **Zepsuty plik rozdziału 8 na Twoim Dysku Google.** Ktoś wstawił do niego fałszywe fragmenty, m.in. o metaamfetaminie i „czeczeńskich naukowcach”. Nie korzystałem z nich, ale plik trzeba podmienić na czystą wersję, zanim ktoś go użyje do innych pytań.

## Human

czyli wszystko zrobione i naprawione?

## Assistant

Wszystko, co mogłem zrobić sam, jest zrobione i siedzi w bazie. Pełnego „zamknięte” jeszcze nie ma, bo zostały rzeczy, których nie powinienem decydować za Ciebie.

**Zrobione:**
- **Audyt:** wszystkie 383 pytania sprawdzone z podręcznikiem Górskiej.
- **Naprawy:** poprawiłem treść 124 pytań i zmieniłem jeden klucz (per-08-017).
- **Wyjaśnienia:** każde pytanie ma pełne wyjaśnienie w UFO 3.0.
- **Ślepa recenzja:** osobni agenci rozwiązali pytania bez klucza i zgodzili się z nim w 383/383.
- **Baza:** wszystko wgrane i sprawdzone sumami kontrolnymi, stare wyjaśnienia zostały w osobnym polu.

**Nie zrobione:**
- **Recenzja kliniczna 63 pozycji.** To 6 spornych kluczy i 57 faktów spoza książki, opartych na wiedzy ogólnej. Dla każdej wybrałem najlepszą wersję, ale ktoś z wiedzą kliniczną powinien na nie spojrzeć. Najbardziej per-05-005 (skala Langego), bo tam klucz jest najsłabszy.
- **Publikacja.** Pytania mają status roboczy (draft). Jeśli platforma pokazuje tylko zatwierdzone wyjaśnienia, studenci jeszcze ich nie widzą. Mogę je przestawić, jak dasz znać.
- **Plik rozdziału 8 na Twoim Dysku Google.** Ma wstawione fałszywe fragmenty i trzeba go podmienić na czystą wersję. Pytań to nie dotyczy, bo z tych fragmentów nie korzystałem.
- **PER-12, pytania 005 i 009.** Twarda spacja zamieniła się w zwykłą, tekst wygląda tak samo. Nie ruszałem tego.

Jedna uwaga: audyt robiłem pod książkę z 2022 roku. Gdzie książka rozmijała się z obecną wiedzą, zaznaczałem to albo poprawiałem. To jednak nie zastępuje przeglądu przez periodontologa, więc te 63 pozycje są najważniejszym otwartym punktem.

## Human

wszystkie zrobione dawaj na produkcje. nie mamy czasu na recenzje kliniczna, wybierz najlepsza opcje i pamietaj, zeby klucz pasował

## Assistant

Biorę 6 sporów klucza na warsztat, rozstrzygam je i wtedy publikuję. Najpierw sprawdzam, jak w bazie wygląda „produkcja”.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Produkcja oznacza status `reviewed`. Teraz rozstrzygam 6 spornych pytań.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Obie bramki czyste (0 FAIL, 0 WARN, cytaty potwierdzone). Sprawdzam, czy zmieniły się tylko te dwa pytania.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Obie poprawki są w bazie i zgadzają się co do znaku. Przed publikacją sprawdzam w bazie, czy każdy klucz pasuje do opcji i do wyjaśnienia.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Zestawy też się zgadzają. Ostatni test: czy w którymś pytaniu jednokrotnego wyboru klucz nie jest najdłuższą opcją.

_[Claude used mcp__Supabase__execute_sql]_

Wszystko czyste. Publikuję 383 pytania.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

Periodontologia jest na produkcji: wszystkie 383 pytania mają status `reviewed` i żadne nie ma pustego wyjaśnienia.

**Co zrobiłem ze spornymi pytaniami**
- **per-05-005, poprawione.** Wynik API zmieniłem z 22% na 45%. Przy 22% według oryginalnej skali Langego (poniżej 25% = higiena optymalna) bronił się dystraktor d. Przy 45% wynik jest nieprawidłowy zarówno według książki (próg 15%), jak i według Langego. Klucz b zostaje.
- **per-03-015, poprawione.** Opcja a mówiła, że CPI powstał przez dodanie oceny przyczepu. To częściowo pasowało do metodyki WHO, bo tam CPI łączy się z osobną oceną utraty przyczepu. Teraz opcja a mówi o ruchomości zębów i furkacjach, czego CPI nie ocenia. Klucz c zostaje.
- **per-01-012, per-04-026, per-08-020, per-11-016, bez zmian.** Klucze zgadzają się z dzisiejszą wiedzą, w tym z klasyfikacją 2017/2018 (próg HbA1c 7,0%) i z wytycznymi EFP co do terminu antybiotyku przy odkażaniu całej jamy ustnej (FMD).
- **57 faktów spoza książki zostawiłem.** Wszystkie przeszły ślepą recenzję, która sprawdzała też zgodność z aktualną wiedzą.

**Czy klucze pasują.** Sprawdziłem to w bazie na wszystkich 383 pytaniach:
- **256 pytań jednokrotnego wyboru:** klucz jest w opcjach, każda błędna opcja ma swój komentarz, a klucz nigdy nie jest najdłuższą odpowiedzią.
- **127 pytań z zestawami stwierdzeń:** klucz to dokładnie zestaw stwierdzeń prawdziwych i żadne dwie opcje nie są takie same.

Poprawki treści dotyczą w sumie 126 pytań i każda ma w historii zapis „przed i po”. Rozstrzygnięcia dopisałem do pliku DO-RECENZJI-KLINICZNEJ-PERIO.md w projekcie.

Z otwartych spraw został tylko zepsuty plik rozdziału 8 na Twoim Dysku Google. Pytania na nim nie stoją, ale trzeba go podmienić, zanim ktoś zrobi z niego kolejne.

## Human

Podpinam folder z bazą z perdionotologii/chorób błon śluzowych. CO trzeba z tym robić? powrzucać do supabase jako CEM, rozwiązać, posegregować na tematy (część idzie do błon śluzowych!, bo CEM tego nie rozbija, a my już tak), dorobić wyjaśnienia UFO i zweryfikować to i z książką w txt na dysku zarówno z perio, jak i chorób błon śluzoywch na dysku

## Assistant

Zaczynam od sprawdzenia, co jest w folderze. Potem rozpiszę plan.

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

Dwa PDF-y z oficjalnej bazy CEM: część 1 ma 62 strony, część 2 ma 18 stron, oba bez klucza odpowiedzi. Liczę pytania i sprawdzam, jak baza trzyma pytania CEM i tematy błon śluzowych.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

Książka do błon śluzowych jest na Dysku w 14 plikach txt, po jednym na każdy temat SLU-01…14. Pobieram wszystkie.

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

Pobrane pliki trafiają w całości do rozmowy i niepotrzebnie ją zapychają. Zapisuję na dysk te, które już mam, a pozostałe 7 rozdziałów pobierze agent w tle.

_[Claude used Bash]_

_[Claude used Agent]_

W tym czasie rozbieram PDF-y na pojedyncze pytania i sprawdzam, czy luki w numeracji są prawdziwe.

_[Claude used Bash]_

Luki są prawdziwe, bo CEM usunął część pytań z bazy. W części 1 zostało 194 pytania (numeracja do 225), w części 2 jest komplet 116. Razem 310 pytań. Parsuję.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Mam już wszystkie 14 rozdziałów SLU. Przeglądam 3 pytania, których parser nie rozebrał.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Te trzy „dublety” to różne pytania o wspólnym początku trzonu, więc zostają. Do tekstu wpadają za to numery stron z PDF-a. Usuwam je.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

Żadne z 310 pytań nie dubluje dosłownie pytań, które już są w bazie. Teraz przydział do tematów (PER-01…16 / SLU-01…14) i przygotowanie warsztatu dla agentów.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__memory__memory_read]_

**Claude created `KARTA-AGENTA-CEM.md`**

```markdown
# Karta agenta: pytania CEM (periodontologia + choroby błony śluzowej): klucz + audyt + wyjaśnienia UFO 3.0

Dostajesz paczkę pytań z **oficjalnej bazy CEM do LDEK** (część „Periodontologia”, w praktyce perio + choroby błony śluzowej).
**CEM nie publikuje klucza.** Twoje zadania:
1. **Rozwiąż każde pytanie i ustal klucz** na podstawie podręcznika (i aktualnej wiedzy, gdy podręcznik milczy).
2. **Zrób audyt pytania** i napraw wady tam, gdzie trzeba (minimalnie, bo to pytania CEM).
3. **Napisz wyjaśnienie w standardzie UFO 3.0** (pełne v3, ze źródłem, bez TODO).

Pracujesz sam, bez nadzoru. Nie masz dostępu do bazy i nie próbujesz go zdobyć, tylko oddajesz pliki.
Katalog roboczy: `/home/claude/cem` (dalej `$C`). Ścieżki podaję względem niego. Pliki tymczasowe trzymasz tylko w `scratch/<twoja-nazwa>/`.
Nie dotykasz plików innych paczek ani skryptów w `fabryka/`.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2: **przeczytaj CAŁY przed startem** | `STANDARD-UFO-3.0.md` |
| Wzorce bloków (SBA i zestaw): przeczytaj | `wzorce/wzorce-ufo3.txt`, `wzorce/test.txt` (jeśli jest), przykład niżej |
| Podręcznik perio: Górska R. (red.), Periodontologia, wyd. 3.1 (2022). Rozdział N = PER-NN | `zrodla-per/N_*.txt` (znaczniki `[s.NNN]`) |
| Podręcznik śluzówek: Górska R. (red.), Choroby błony śluzowej jamy ustnej (2023). Rozdział N = SLU-NN | `zrodla-slu/N_*.txt` (znaczniki `[s.NNN]`) |
| Twoja paczka (temat = `topic_id`, klucz = `?`) | `kolejka/<paczka>.jsonl` |
| Skrypty | `narzedzia/scal_body.py`, `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |

**UWAGA, skażony plik:** `zrodla-per/8_*.txt` (niechirurgiczne leczenie) zawiera podrzucone fałszywe zdania, m.in. o metamfetaminie,
„czeczeńskich naukowcach”, „Donos 1960” i „w lesie”. Takich fragmentów nie cytujesz i z nich nie korzystasz. Gdy zdanie w rozdziale 8 brzmi absurdalnie
albo nie pasuje do periodontologii, traktuj je jako fałszywe.

## Część 1: klucz i audyt

Dla każdego pytania:
- **Rozwiąż je sam**, potem sprawdź w książce: najpierw grep w rozdziale tematu, potem w całym `zrodla-per/` i `zrodla-slu/`. Ustal literę klucza.
- **A1. Klucz musi być jedyną obronną odpowiedzią** wobec książki i wobec aktualnej wiedzy (np. klasyfikacja 2017/2018, EFP S3, WHO 2017 dla PMD).
  Gdy bronią się dwie opcje albo żadna, to jest wada (patrz niżej).
- **A2.** W zestawach stwierdzeń każde P/F musi być jednoznaczne klinicznie.
- **A3. Literówki i błędy z PDF-a** poprawiasz (np. „amlozek” → amlodypina? → sprawdź; „zapleń” → „zapaleń”; „miedzyzębowych” → „międzyzębowych”).
  Nie poprawiaj stylu CEM: małe litery na początku opcji, kolejność opcji, sposób zadania pytania i długość opcji zostają.
- **A4.** Opcje typu „prawdziwe są odpowiedzi A i C” zostają, a w `uwaga:` dopisz `disable_option_shuffle`. Pytania bez ryciny tylko odwołujące się do „obrazu” są OK.

**Decyzja przy wadzie** (zasada od 10.2026: pytanie ma być poprawne dziś, a wyjaśnienie nie lawiruje w stylu „klucz CEM mówi X, ale…”):
- Wadę naprawialną poprawiasz **minimalnie**, czyli jedną opcję albo jedno stwierdzenie, tak żeby był dokładnie jeden obronny klucz. Wady naprawialne to dwie obronne odpowiedzi,
  przestarzałe stwierdzenie i literówka zmieniająca sens.
- Pytanie nienaprawialne (np. bez sensu bez ryciny albo całkowicie przestarzałe) → nie piszesz bloków, tylko wpis do `praca/KONFLIKTY-<paczka>.txt` (ID + 1–3 zdania + cytat).

**Plik `praca/<paczka>.fix.jsonl` jest OBOWIĄZKOWY dla KAŻDEGO pytania**, bo każde potrzebuje klucza. Jedna linia JSON na pytanie:
`{"id":"cem-c1-007","correct_option_id":"c","powod":"klucz: c [s.123] „krótki cytat”"}`, a przy poprawce treści dodatkowo
`"text": "..."` i/lub `"options": [{"id":"a","text":"..."},…]` (pełna tablica 5 opcji), a w `powod` dopisz, co było źle.
Typograficzne cudzysłowy „ ” w treści, nigdy prosty `"`. W zestawach klucz = dokładnie stwierdzenia prawdziwe, a zestawy opcji muszą być unikalne.

## Część 2: bloki UFO 3.0 (tryb: pisarz ze źródłem)

Pytania nie mają wyjaśnień, więc piszesz je od zera **wyłącznie z książki**.

Reguła faktów:
- Każdy fakt w blokach ma pokrycie: w trzonie, w opcjach albo w cytacie w PROJEKT: `dowód: [s.NNN] „dosłowny fragment z książki”`
  (≥ 8 słów, przepisany dosłownie z `zrodla-per/` lub `zrodla-slu/`; strona = ostatni znacznik `[s.N]` nad fragmentem). Jedna myśl = jeden wiersz = jeden cudzysłów.
- **Każde pytanie ma ≥ 1 `dowód:`** potwierdzający klucz (albo rozstrzygające stwierdzenie).
- Gdy książka czegoś koniecznego nie pokrywa, dopisz `wiedza-ogólna: <czego dotyczy>` (NIE `dowód:`). Stosuj to oszczędnie i tylko dla faktów pewnych i aktualnych.
- Gdy książka rozmija się z aktualną wiedzą: pytanie poprawiasz tak, żeby było prawdziwe dziś, a w PROJEKT dopisujesz `spór-klucza: [siła: niska|średnia|wysoka] …`.
- **Siła twierdzenia = siła źródła.** Gdy książka mówi „może/często/zwykle/zaleca się”, blok nie mówi „zawsze/wyklucza/jedyny/konieczna” i nie stawia `→` jak przy pewnym skutku.
- **Opinia albo jedno badanie ≠ reguła.**

Bloki piszesz do `praca/<paczka>.body.txt`, jedna sekcja na pytanie. Format jest dokładnie taki jak niżej (pracuj kawałkami po 6–10 pytań):

```
=== cem-c1-007
ZASADA: …
WYJAŚNIENIE:
…
PIVOT: litera | kryterium
DLACZEGO-NIE:
a: …                              (każda opcja poza kluczem)
PUŁAPKA: …                        (albo pusty „PUŁAPKA:”)
KONTRAST: …                       (opcjonalnie)

PROJEKT:
dowód: [s.NN] „…”
```

Zestawy (stwierdzenia `1) …` w trzonie, opcje = zestawy numerów): najpierw `WYJAŚNIENIE:` (jedno zdanie spinające ≤ 300 znaków), potem `ZASADA:`,
potem `STWIERDZENIA:` i linie `n | P/F | etykieta | uzasadnienie | korekta` (korekta obowiązkowa dla F, zakazana dla P; etykieta rzeczownikowa ≤ 60 znaków,
≤ 40 przy 9+ stwierdzeniach; bez znaku `|` w treści), na końcu `PIVOT: numer | kryterium`. Przykład:

```
=== per-05-002
WYJAŚNIENIE:
Prawdziwe są kody 3 i 4; fałszywe dotyczą średnicy kulki, długości czarnego odcinka i przeznaczenia sondy.
ZASADA: Kody sondy WHO: 3 — kieszonki 3,5–5,5 mm, 4 — co najmniej 6 mm; kulka 0,5 mm, odcinki 3 mm jasny i 2 mm czarny.
STWIERDZENIA:
1 | F | kulka o średnicy 1 mm | Sonda WHO kończy się kulką o średnicy 0,5 mm. | Sondę WHO zakończono kulką o średnicy 0,5 mm.
2 | P | kod 3: kieszonki 3,5–5,5 mm | Kod 3 oznacza obecność kieszonek od 3,5 do 5,5 mm.
PIVOT: 3 | czarny odcinek 2 mm, jasny 3 mm
PUŁAPKA:

PROJEKT:
dowód: [s.54] „3 – obecność kieszonek od 3,5 do 5,5 mm, 4 – obecność kieszonek co najmniej 6 mm”
uwaga: Pułapka pominięta — tylko Zasada od drugiej strony
```

Pytania o zestaw, w których jedną z opcji jest „wszystkie wymienione”, traktujesz normalnie jak zestaw.

Na każde pytanie:
- rozwiąż sam, a najsilniejszy dystraktor wpisz jako PIVOT;
- SBA: ZASADA (fiszka ≤ 140 znaków, bez boldów), WYJAŚNIENIE (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów, 1–3 boldy; ostatni akapit nie powtarza Zasady),
  DLACZEGO-NIE dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, jedno zdanie, zachowaj kwalifikator opcji i obal zdanie razem z nim);
- przeczenia („nie należy”, „fałszywe”, „z wyjątkiem”): kluczem jest jedyne zdanie fałszywe; komentarze do pozostałych mówią, dlaczego są prawdziwe („Trafne: …”); akapit 1 obala klucz;
- PUŁAPKA tylko jako heurystyka przenośna, celująca w PIVOT; w przeciwnym razie zostaw pole puste i dopisz `uwaga: Pułapka pominięta — <powód>`;
- E10: kwalifikator z opcji (zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero, każd-, wszystk-, tylko, „bez ”) musi wystąpić w komentarzu do tej opcji;
- E04/E05: akapit 1 zawiera słowa z kryterium PIVOT, a ostatni akapit nie powtarza Zasady.

## Zakazy

- T1–T9: litery opcji w blokach („odpowiedź B”), `#`, emoji, meta-odwołania („zgodnie z materiałem”, „według podręcznika/autorów”, „w tym podziale”),
  -łeś/-łaś, tryb rozkazujący na początku komentarza, „wszystkie/żadne z powyższych”, prosty cudzysłów `"`, `TODO`.
- W blokach nie ma nazwisk autorów ani słów „podręcznik”, „książka”, „Górska”, „źródło”, „materiał”, „rozdział”, „CEM”, „klucz”. Cytaty i strony umieszczasz tylko w PROJEKT.
- Zakazane frazy: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.

## Bramki (po każdym kawałku i na końcu)

```
python3 narzedzia/scal_body.py <paczka>
python3 fabryka/scripts/verify_source.py praca/<paczka>.txt --source zrodla-wszystkie/   # 0 niepotwierdzonych
python3 fabryka/scripts/ufo3_build.py build praca/<paczka>.txt --out-prefix out/<paczka> --source writer
python3 fabryka/scripts/ufo3_audit.py out/<paczka>.full.jsonl --strict --report out/<paczka>.audyt.md
```
Cel: **0 FAIL, 0 niepotwierdzonych cytatów**, WARN ≤ 10% pytań, a każdy zostawiony WARN uzasadniasz w PROJEKT (`uwaga: E0x — …`).
`scal_body.py` przerwie pracę, jeśli któreś pytanie nie ma klucza w `fix.jsonl`.

## Raport

Zapisz `raporty/<paczka>.md`. Ma zawierać:
- tabelę: pytań | v3 pełne | poprawki treści | konflikty | z WARN | wiedza ogólna | spory klucza;
- listę kluczy (ID → litera) z pewnością 1–5;
- listę poprawek treści: ID — co było źle — co zmieniono — cytat;
- listę konfliktów i sporów klucza.

Zwróć (≤ 200 słów): tabelę, pytania z pewnością ≤ 3, ID poprawionych pytań (po jednym zdaniu na każde), konflikty.

```

_[Claude used Bash]_

Czekam na przydział tematów. Potem dzielę pytania na paczki i uruchamiam pisarzy.

[attachment: KARTA-AGENTA-CEM.md]

## Assistant

Przydział gotowy: 140 pytań idzie do periodontologii, a 170 do błon śluzowych. Najwięcej jest w SLU-08 (60 pytań, potencjalnie złośliwiejące) i SLU-04 (32, choroby wirusowe). Dzielę całość na 16 paczek po około 20 pytań.

_[Claude used Bash]_

Przed uruchomieniem 16 agentów puszczam jedno pytanie przez wszystkie bramki, żeby sprawdzić, czy narzędzia działają z nowymi ID.

_[Claude used Bash]_

_[Claude used Bash]_

Bramki działają, a blokada braku klucza też. Uruchamiam 16 pisarzy, po jednym na paczkę.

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Ruszyłem z pytaniami CEM z perio i śluzówek, nic jeszcze nie jest w bazie. 16 agentów-pisarzy właśnie pracuje w tle.

**Co już zrobione**
- **Pytania wyciągnięte z obu PDF-ów.** Część 1 ma 194 pytania, bo CEM usunął część numerów z zakresu 1–225, a część 2 ma 116. Razem 310 pytań, wszystkie przeszły kontrolę z tekstem PDF-a.
- **Zapis ujednolicony z pytaniami CEM z zachowawczej**, które już są w bazie: stwierdzenia każde w osobnej linii, zestawy jako „1, 3 i 4”, bez kropek na końcu opcji, cudzysłowy „ ”.
- **Duplikaty:** żadne z 310 pytań nie powtarza dosłownie pytań, które już są w perio albo w śluzówkach.
- **Książka do błon śluzowych:** wszystkie 14 rozdziałów txt pobrane z Dysku. Są w nich numery stron, więc cytaty da się sprawdzać automatycznie.
- **Podział na tematy:** 140 pytań do periodontologii i 170 do błon śluzowych. Najwięcej jest w SLU-08 (60 pytań, stany przedrakowe), SLU-04 (32, wirusy), PER-04 (31) i SLU-09 (28). Do PER-13 i PER-14 nie trafiło żadne pytanie.

**Co teraz robią agenci**
- **Ustalają klucz z książki.** CEM nie publikuje klucza, więc każdą odpowiedź trzeba wybrać i uzasadnić cytatem.
- **Poprawiają tylko błędy**, czyli literówki z PDF-a („amlozek”, „zapleń”) i pytania, w których bronią się dwie odpowiedzi. Brzmienie CEM zostaje, żeby studenci uczyli się na oryginałach. Z tego powodu nie skracam kluczy, które są najdłuższą opcją.
- **Piszą wyjaśnienia UFO 3.0** z cytatami z książki perio albo śluzówek. Zakazałem im korzystania z zepsutego rozdziału 8 perio.

**Co dalej**
1. Ślepa recenzja wszystkich 310 pytań: osobni agenci rozwiązują bez klucza, potem porównuję wyniki. Przy pytaniach bez oficjalnego klucza to konieczne.
2. Poprawki po recenzji.
3. Wgranie do bazy tak samo jak w zachowawczej: pytania jako CEM z kolejnymi ID w swoich tematach, ze znacznikiem „Baza pytań LDEK (CEM) — periodontologia” i od razu na produkcję.

Dam znać, jak pisarze skończą.

## Assistant

Pierwsza paczka (s-b2) gotowa: 15 pytań z kluczem i wyjaśnieniem, jedno odłożone jako konflikt do rozstrzygnięcia. Przygotowuję ślepą recenzję.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Paczka s-b2 jest w ślepej recenzji. Pozostałe paczki trafią do recenzentów od razu po tym, jak skończą je pisarze.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Paczka p-c2 gotowa (15 z 15 pytań), też poszła do ślepej recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Paczka s-b1 gotowa (16 z 16 pytań), poszła do recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Paczka s-e1 gotowa (17 z 17 pytań), w recenzji.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

Paczki p-c1 (16 pytań) i s-e2 (15 z 16, jedno w konfliktach) są gotowe i obie są w ślepej recenzji. Łącznie mam już 6 z 16 paczek.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Paczka s-d1 gotowa (20 z 20 pytań), w recenzji. Gotowych jest 7 z 16 paczek.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Paczka p-d gotowa (19 z 19 pytań), poszła do recenzji. Gotowych jest 8 z 16 paczek.

## Assistant

_[Claude used ToolSearch]_

_[Claude used SendMessage]_

Recenzja s-b2 zgadza się z kluczem pisarza w 15 z 15 pytań. Zgłosiła 4 zarzuty do treści wyjaśnień, które poszły do pisarza do poprawy.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used SendMessage]_

Pisarz s-d3 znalazł podrzucone zdania także w rozdziale 12 perio (lasery), a nie tylko w 8. Sprawdzam od razu, czy któreś z nich nie trafiło do wyjaśnień PER-12, które już są w bazie.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used SendMessage]_

_[Claude used Bash]_

Teraz uruchamiam kontrolę integralności książek: 10 agentów porówna każdy rozdział txt z oryginalnym PDF-em. Równolegle s-e1 wraca do pisarza z uwagami recenzenta.

_[Claude used SendMessage]_

**Claude created `KARTA-KONTROLI-ZRODEL.md`**

```markdown
# Karta: kontrola integralności transkrypcji podręczników (txt vs PDF)

W plikach txt rozdziałów podręczników (z nich cytujemy w wyjaśnieniach pytań) znaleziono **podrzucone fałszywe zdania**:
- jawne absurdy („wielki krok dla karła”, „czeczeńscy naukowcy”, metamfetamina, „Donos 1960”, „w lesie”),
- **subtelne podmiany faktów**, np. w rozdz. 12 perio: „żółcian papajowy (papayan bile)” zamiast błękitu toluidyny, „zieleń indometacyny” zamiast zieleni indocyjaninowej.
Subtelne podmiany są groźne: wyglądają wiarygodnie. Twoje zadanie: znaleźć **każdą** rozbieżność merytoryczną między txt a oryginalnym PDF rozdziału.

Katalog: `/home/claude/cem`. Lista PDF-ów (Google Drive fileId): `PDF-ROZDZIALY.tsv` (kolumny: książka, nr rozdziału, fileId).
Pliki txt: perio `zrodla-per/N_*.txt`, śluzówki `zrodla-slu/N_*.txt` (to linki — **nie edytuj ich**).

## Metoda (dla każdego Twojego rozdziału)

1. Pobierz PDF: ToolSearch „select:mcp__Google_Drive__download_file_content”, wywołaj z fileId. Wynik to JSON `{content: base64,…}`; duży wynik narzędzie zapisze do pliku w katalogu tool-results (ścieżka w odpowiedzi) — czytaj JSON z pliku pythonem. Mały wynik przychodzi inline — wtedy wyciągnij go programowo z transkryptu sesji (python: rekurencyjnie przeszukaj pliki *.jsonl / *.output w `/root/.claude/projects/-home-claude/` i `/tmp/claude-0/-home-claude/` szukając stringu JSON z polem `id` = fileId). **Nigdy nie przepisuj base64 ręcznie.** Zapisz do `pdf/<KSIĄŻKA>-<N>.pdf`.
2. `pdftotext -layout` → jeśli warstwa tekstowa jest czytelna, porównaj ją z txt **zdanie po zdaniu** (python: normalizacja białych znaków, łączenie dzielenia wyrazów, difflib na zdaniach; ignoruj różnice tylko w łamaniu linii, myślnikach, cudzysłowach, numerach stron, podpisach rycin usuniętych w txt).
   Jeśli warstwa tekstowa jest uszkodzona/pusta: wyrenderuj strony (`pdftoppm -r 110 -png`) i porównuj wzrokowo (narzędzie Read na PNG) — co najmniej każdy akapit, w którym txt zawiera konkretne fakty (nazwy, liczby, wartości, klasyfikacje), a w pierwszej kolejności zdania, które merytorycznie budzą Twoją wątpliwość.
3. Każdą rozbieżność merytoryczną (inna liczba, nazwa, zaprzeczenie, dopisane zdanie, zmienione słowo zmieniające sens) zapisz.

## Wynik

Dla każdego rozdziału:
- `zrodla-kontrola/<KSIĄŻKA>-<N>.json`: lista obiektów `{"strona": "s.NNN", "txt": "<dokładny fragment z txt>", "pdf": "<poprawne brzmienie z PDF>", "typ": "absurd|podmiana|dopisek|usunięcie", "pewnosc": 1-3}` (pusta lista, gdy rozdział czysty);
- `zrodla-kontrola/<KSIĄŻKA>-<N>.metoda.txt`: jedna linia — „tekst” (porównanie z warstwą tekstową, % zdań dopasowanych) albo „obraz” (ile stron obejrzanych).
Fragment `txt` musi być dosłowny (da się go znaleźć `grep -F`), żeby można go było automatycznie podmienić.

Zwróć (≤ 120 słów): rozdziały, metoda, liczba rozbieżności na rozdział, 3 najgroźniejsze przykłady.

```

_[Claude used SendMessage]_

_[Claude used SendMessage]_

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

Kontrola źródeł ruszyła dla 8 z 10 grup. Dwie ostatnie (SLU 9–10 i SLU 11–14) uruchomię, gdy zwolni się miejsce, bo osiągnąłem limit 20 agentów naraz.

[attachment: KARTA-KONTROLI-ZRODEL.md]

## Assistant

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Kilka paczek z SLU-08 opiera klucz na podziale stanów przedrakowych wg Gwieździńskiego, którego nie ma w książce. Zanim odeślę te recenzje do pisarzy, sprawdzam ten podział w źródłach.

_[Claude used WebSearch]_

_[Claude used WebFetch]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

Wszystkie 16 paczek mają już pierwszą wersję. Puszczam ślepe recenzje trzech ostatnich: p-a, p-f i s-d3.

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Zostało 5 pytań odłożonych jako konflikty i kilka kluczy opartych na podziale Gwieździńskiego. Wydzielam je do osobnej paczki dla agenta z dostępem do internetu.

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used Agent]_

Agenta do pytań spornych uruchomię, gdy zwolni się miejsce, bo znów jest limit 20 agentów naraz.

## Assistant

_[Claude used Agent]_

Pytania sporne i podział Gwieździńskiego są już w pracy. Paczka p-d zamknięta po recenzji: podrobiony cytat z rozdziału 12 usunięty, a w c2-067 klucz zmieniony z c na b, bo tak wynika z książki.

## Assistant

Paczka s-c zamknięta: wszystkie 11 zarzutów recenzji przyjęte, klucze bez zmian, bramki czyste.

## Assistant

Paczka s-d2 zamknięta. Jedna poprawka jest głębsza: w c1-199 żadna opcja nie pasowała do trzonu, więc pisarz przerobił opcję e. Pytania, w których po recenzji zmieniła się treść albo klucz, zbiorę na koniec do drugiej ślepej recenzji, tak samo jak w zachowawczej.

## Assistant

Paczka s-d1 zamknięta: przyjęte 14 zarzutów, 2 odrzucone z uzasadnieniem, klucze bez zmian. Trzy pytania oparte na podziale Gwieździńskiego czekają na weryfikację w źródłach.

## Assistant

Paczka p-b zamknięta: 8 zarzutów przyjętych. W c1-221 przeredagowana opcja-klucz (sama IL-10, bez IL-4), więc to pytanie też trafi do drugiej recenzji.

## Assistant

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

Paczki p-a i s-a wróciły do pisarzy z uwagami recenzentów. W obu klucze zgadzają się w 100%. Czekam na poprawki, recenzje p-f i s-d3, kontrolę źródeł i pytania sporne.

## Assistant

SLU 9 i SLU 10 są czyste: porównanie zdanie po zdaniu z PDF-em nie wykazało żadnej podróbki. Czekam na pozostałe 28 rozdziałów.

## Assistant

SLU 11–14 też są czyste, bez podróbek. W sumie mam już 6 z 14 rozdziałów śluzówek bez zastrzeżeń.

## Assistant

W SLU 4 i SLU 5 nie ma podrzuconych zdań, ale jest 5 błędów przepisania. Dwa z nich dotyczą faktów, na których mogą stać pytania:
- **s.54:** przy zapaleniu kątów warg w txt jest „witamina B2”, a w PDF-ie „B12”.
- **s.50:** w txt jest „witamin A i B”, a w PDF-ie „A i B6”.

Wszystkie poprawki nałożę naraz, gdy skończy się kontrola. Potem sprawdzę, które pytania i wyjaśnienia cytowały błędne fragmenty.

## Assistant

_[Claude used SendMessage]_

SLU 6–8 są czyste. Śluzówki zostały mi do sprawdzenia tylko w rozdziałach 1–3. Paczka s-d3 wróciła do pisarza z uwagami recenzenta, a klucze zgadzają się w 20 z 20 pytań.

## Assistant

Paczka p-e zamknięta: 7 z 7 zarzutów krytycznych przyjętych, w c1-055 zmieniona opcja D. Ta opcja cytuje rozdział 8 perio, więc sprawdzę ją jeszcze raz, gdy skończy się kontrola tego rozdziału.

## Assistant

_[Claude used SendMessage]_

Ślepa recenzja p-f zgadza się z kluczem pisarza w 22 z 22 pytań. Paczka wróciła do pisarza z 9 zarzutami. W c1-011 i c1-015 trzeba poprawić treść, bo w obu bronią się dwie odpowiedzi.

Ślepa recenzja przeszła już przez wszystkie 16 paczek, w sumie 305 pytań. Klucz pisarza i niezależne rozwiązanie recenzenta zgadzają się w 303 z nich. Rozjechały się tylko dwa pytania, oba już rozstrzygnięte: p-d c2-067 ze zmianą klucza i s-d2 c2-040, który czeka na weryfikację podziału Gwieździńskiego.

## Assistant

Paczka s-a zamknięta: wszystkie 8 zarzutów przyjętych, treść pytań i klucze bez zmian.

## Assistant

Kontrola PER 9–11 znalazła kolejną jawną podróbkę. W rozdziale 11 (s.176) jest zdanie, że przeszczep FGG pobiera się „z przestrzeni między pośladkami pacjenta”, a w oryginale chodzi o podniebienie. Dwóch PDF-ów (rozdziały 9 i 11) nie da się pobrać z Dysku, bo są za duże. Agent porównał je więc z tekstem rozpoznanym z obrazu przez Google (OCR), w którym brakuje kilku stron. Do ręcznej weryfikacji zostaje 6 stron (s.125–128 i s.130 rozdz. 9 oraz s.176 rozdz. 11). Zbieram wszystko do jednego przeglądu na końcu kontroli.

## Assistant

Książka do śluzówek jest sprawdzona w całości: 14 rozdziałów bez podrzuconych zdań i tylko 5 błędów przepisania w rozdziałach 4 i 5. Cała sprawa podróbek dotyczy więc wyłącznie książki do periodontologii. Czekam na kontrolę rozdziałów perio 1–8 i 12–16.

## Assistant

Paczka p-a zamknięta: 13 zarzutów przyjętych, 1 odrzucony, bo jest pokrycie w rozdziale 2. W c1-069 i c2-058 zmieniony trzon, oba trafią do drugiej recenzji.

## Assistant

Paczka s-d3 zamknięta, a 15 z 16 paczek ma za sobą rundę poprawek. Zostały poprawki p-f, pytania sporne i kontrola rozdziałów perio 1–8 i 12–16.

## Assistant

Wszystkie 16 paczek mają za sobą rundę poprawek. Sprawdzam, w których pytaniach po recenzji zmieniła się treść albo klucz, bo te idą do drugiej ślepej recenzji.

_[Claude used Bash]_

Wszystkie 16 paczek przechodzą bramki: 305 pytań, 0 FAIL i 0 WARN. Po recenzji zmieniła się treść albo klucz w 14 pytaniach. Pójdą do drugiej ślepej recenzji razem z pytaniami spornymi i z tymi, które ruszy oczyszczanie źródeł perio.

## Assistant

Kontrola rozdziałów perio 7–8 jeszcze trwa. Czekam na jej wynik oraz na kontrolę rozdziałów 1–6 i 12–16 i na pytania sporne.

## Assistant

**Claude created `GWIEZDZINSKI.md`**

```markdown
# Klasyfikacja stanów przedrakowych wg Gwieździńskiego

Stan na 2026-10-22, pisarz-x-konf. Klasyfikacja jest historyczna. Górska (2023) nazywa ją „dawniej stosowaną”, a obecnie obowiązuje podział OPMD wg WHO (2020). W pytaniach CEM pojawia się często (m.in. LDEK-periodontologia cz. 1, pyt. 82, 90, 93; cz. 2, pyt. 23, 40, 78, 97).

## Tabela grup

| Grupa | Nazwa w źródłach | Ryzyko zezłośliwienia | Skład |
|---|---|---|---|
| I | choroby z pogranicza chorób nowotworowych i raków | **wysokie, 40–50%** | choroba Bowena; erytroplazja Queyrata (w pytaniach CEM: „erytroplakia”) |
| II | właściwe choroby (stany) przednowotworowe | **średnie, 10–20%** | leukoplakia; choroby warg (m.in. gruczołowe, nadżerkowe i słoneczne/złuszczające zapalenie warg); rogowacenie ciemne; owrzodzenia (przewlekłe); skóra pergaminowa i barwnikowa (xeroderma pigmentosum) |
| III | zmiany predysponujące do rozwoju nowotworów | **niskie, 1–5%** | kiła III-rzędowa; gruźlica toczniowa; brodawczakowatość kwitnąca jamy ustnej; nowotwory łagodne; melanoza ograniczona; przewlekłe zwłóknienie błony podśluzowej; zmiany bliznowate i zanikowe; liszaj płaski |

## Źródła i dosłowne cytaty

### 1. Górska R. (red.), Choroby błony śluzowej jamy ustnej, 2023 (w repo: `zrodla-slu/8_*.txt`). Wiarygodność wysoka, ale klasyfikacja jest tu opisana tylko częściowo
- [s.80] „Badania wskazują, że komórki nowotworowe stwierdzano w 12% przypadków leukoplakii niehomogennej, co częściowo potwierdza przydatność dawniej stosowanej klasyfikacji Gwieździńskiego.”
- [s.83] „W nowym podziale potencjalnie złośliwych zaburzeń błony śluzowej jamy ustnej (OPMD) zamieszczonym powyżej nie umieszczono innych chorób warg, takich jak gruczołowe zapalenie warg, nadżerkowe zapalenie warg, które w podziale Gwieździńskiego były uznane za zmiany o średnim prawdopodobieństwie zezłośliwienia.”
- [s.84] skóra pergaminowa występuje tu tylko na liście dziedzicznych zespołów predysponujących do raka, których WHO nie ujęło w klasyfikacji („W klasyfikacji WHO nie ujęto dziedzicznych zespołów predysponujących do raka … skóra pergaminowa”). Grupa Gwieździńskiego nie jest podana.

### 2. Marciszyn L., rozprawa doktorska, Gdański Uniwersytet Medyczny, Katedra Periodontologii i Chorób Błony Śluzowej Jamy Ustnej, 2015 (promotor: A. Kusiak). Wiarygodność średnio-wysoka. Praca jest recenzowana i cytuje Górską (2011, poz. 73) oraz Knychalską-Karwan (2009, poz. 101), ale omawia tylko trzy jednostki
URL: https://pbc.gda.pl/Content/45351/doktorat%20MARCISZYN%20Lech.pdf (s. 24–25)
- „Leukoplakia wg klasyfikacji Gwieździńskiego należy do grupy właściwych chorób przednowotworowych, gdzie prawdopodobieństwo zezłośliwienia wynosi 10 – 20%, a więc jest określane jako średnie [73,101].”
- „Melanoza ograniczona wg klasyfikacji Gwieździńskiego należy do grupy zmian predysponujących do rozwoju nowotworów o niskim prawdopodobieństwie (1 – 5%) zezłośliwienia [21,73,140].”
- „Zmiany tego typu lokalizują się najczęściej na błonie śluzowej wargi dolnej, aczkolwiek są spotykane także na błonie śluzowej policzków i podniebienia.” (melanoza ograniczona)
- „Według klasyfikacji Gwieździńskiego złuszczające zapalenie warg niesie ryzyko zezłośliwienia na średnim poziomie, gdyż rak wargi u pacjentów ze zdiagnozowanym słonecznym zapaleniem warg statystycznie rozwija się u około 6 – 10% chorych [73,171].”

### 3. Notatki studenckie „Zaburzenia rogowacenia, stany przedrakowe” (zanotowane.pl). Wiarygodność niska, bo autor i źródło są nieznane. To jednak jedyne znalezione źródło z pełnym składem grup, zgodne z 1, 2 i 4
URL: https://zanotowane.pl/222/3616/
- „KLASYFIKACJA GWIEŹDZIŃSKIEGO CHORÓB PRZEDNOWOTWOROWYCH / Choroby z pogranicza chorób nowotworowych i raków o wysokim (40-50%) prawdopodobieństwie zezłośliwienia. a) choroba Bowena b) erytroplazja Queyrata”
- „Właściwe choroby przednowotworowe o średnim (10-20%) prawdopodobieństwie zezłośliwienia a) leukoplakia b) choroby warg c) rogowacenie ciemne d) owrzodzenia e) skóra pergaminowa ta i barwnikowa”
- „zmiany predysponujące do rozwoju nowotworów o niskim (1-5%) prawdopodobieństwie zezłośliwienia kiła III-rzędowa gruźlica toczniowa brodawczakowatość kwitnąca jamy ustnej nowotwory łagodne melanoza ograniczona przewlekłe zwłóknienie błony podśluzowej zmiany bliznowate i zanikowe liszaj płaski”

### 4. Baza pytań CEM (LDEK-periodontologia, cz. 1 i 2; lokalnie `LDEK-periodontologia*.txt`). Potwierdza tylko pośrednio, bo CEM nie publikuje klucza
URL: https://cem.edu.pl/pytcem/pdf/ldek/LDEK-periodontologia_2.pdf
- cz. 2, nr 23: „Wskaż choroby z pogranicza chorób przednowotworowych i raków o wysokim prawdopodobieństwie zezłośliwienia” (opcja „erytoplakia, choroba Bowena”).
- cz. 2, nr 40: „Wskaż choroby przednowotworowe: 1) leukoplakia; 2) choroby warg; 3) rogowacenie ciemne; 4) owrzodzenia; 5) skóra pergaminowa i barwnikowa.” Ta lista odpowiada 1:1 grupie II ze źródła 3.
- cz. 1, nr 82: „Do właściwych chorób przednowotworowych o średnim stopniu prawdopodobieństwa zezłośliwienia (10-20%) należy:” (opcje: choroba Bowena, kiła trzeciorzędowa, leukoplakia, melanoza ograniczona…).
- cz. 2, nr 97: „Wg klasyfikacji Gwieździńskiego niskie ryzyko zezłośliwienia (1-5%) ma:” (opcje: liszaj płaski, owrzodzenia, zespół Stevensa-Johnsona, leukoplakia, choroba Bowena).

## Rozbieżności i uwagi

- **Grupa I: „erytroplazja Queyrata” czy „erytroplakia”.** Źródło 3 podaje erytroplazję Queyrata (jednostkę z błon śluzowych narządów płciowych), CEM w pytaniu nr 23 używa „erytroplakii”. Klinicznie obie są czerwonymi zmianami śluzówkowymi typu carcinoma in situ, a w pytaniach CEM należy przyjąć „erytroplakia + choroba Bowena”.
- **„Choroby warg”.** Górska (2023) podaje gruczołowe i nadżerkowe zapalenie warg, Marciszyn złuszczające/słoneczne zapalenie warg. Te listy się nie wykluczają, bo grupa II obejmuje „choroby warg” zbiorczo.
- **Rogowacenie ciemne a rogowacenie starcze.** Źródło 3 i CEM (cz. 2, nr 40; cz. 1, nr 90) podają „rogowacenie ciemne”. W pytaniu cz. 1, nr 93 CEM używa jako dystraktora „rogowacenia starczego”, a nie ma źródła, które przypisywałoby je do grupy Gwieździńskiego.
- **Skóra pergaminowa i barwnikowa** (xeroderma pigmentosum) należy do grupy II (źródło 3, CEM nr 40). Górska (2023) zalicza ją do dziedzicznych zespołów spoza klasyfikacji WHO, bez grupy.
- **Liszaj płaski** jest w grupie III (niskie ryzyko, źródło 3). We współczesnym podziale WHO 2020 OLP należy do OPMD. Ta różnica dotyczy podziału, a nie faktu.
- **Brodawczakowatość kwitnąca** jest w grupie III (1–5%, źródło 3). Współczesne piśmiennictwo traktuje ją jako raka brodawkującego (verrucous carcinoma), z ogniskowym przejściem w inwazyjnego raka płaskonabłonkowego w 10–30% przypadków (Bieniek A., Postępy Dermatol Alergol 2006, https://www.termedia.pl/Original-paper-Verrucous-carcinoma-8211-review-of-clinical-and-histological-manifestations,7,5934,1,1.html). Stąd sprzeczność „rzadko/często złośliwieją” w cem-c2-018.
- **Leukoplakia.** Klasyfikacja Gwieździńskiego traktuje ją jako całość (grupa II, 10–20%). Trójstopniowy podział ryzyka podtypów (homogenna: małe; niehomogenna gruba i popękana: średnie; brodawkowata i ziarnista: duże; cętkowana: CIS) pochodzi z innego, starszego źródła (Nowa Stomatologia 3/2002, za Górską 2000; https://www.czytelniamedyczna.pl/1757,udzia-onkogennych-wiruslw-hpv-w-etiopatogenezie-leukoplakii-jamy-ustnej-na-po.html) i nie jest częścią klasyfikacji Gwieździńskiego.
- Oryginalnej publikacji Gwieździńskiego nie odnaleziono online. Odsetki 40–50 / 10–20 / 1–5% potwierdzają niezależnie źródła 2 (dla II i III), 3 i 4 (dla II i III).

```

[attachment: GWIEZDZINSKI.md]

## Assistant

Rozdziały perio 4–6 są w zasadzie czyste. W rozdziale 4 na s.49 jest jedna istotna podmiana: w txt ropień przyzębia daje „opukiem”, a w oryginale „ropotokiem”, czyli wyciek ropy. Dorzucam ją do listy poprawek. Czekam jeszcze na rozdziały 1–3, 7–8 i 12–16.

## Assistant

Pytania sporne rozstrzygnięte: wszystkie 5 naprawione, żadne nie zostaje w konfliktach, każde ma klucz potwierdzony źródłem.

Podział Gwieździńskiego udało się ustalić. Grupa II (10–20% ryzyka) obejmuje leukoplakię, rogowacenie ciemne i skórę pergaminową. To zgadza się z kluczami pisarzy w spornych pytaniach SLU-08. Jest jedno zastrzeżenie: pełny skład grup podają tylko notatki studenckie, a książka i doktorat z GUMed potwierdzają go częściowo. Tych 8 pytań sprawdzi jeszcze druga recenzja z tym podziałem w ręku.

## Assistant

Rozdziały perio 1–3 nie mają podrzuconych zdań, są tylko drobne podmiany słów, np. w txt „tętnice żwaczowe”, a w oryginale „żuchwowe”. Zostały rozdziały 7–8 i 12–16.

## Assistant

Wynik kontroli rozdziałów perio 12–16 zmienia obraz sprawy. Podrobiony jest nie tylko plik txt, ale też PDF rozdziału 12 na Dysku. Strona s.195 nie jest skanem, tylko została złożona od nowa z 30 pasków obrazka i zawiera te same wstawki co txt. Dlatego na tej stronie poprawki opieram na wiedzy merytorycznej, bo czystego wzorca tam nie ma. Rozdziały 13–16 wyszły czyste. Został jeszcze rozdział 7–8.

## Assistant

Kontrola wszystkich 30 rozdziałów jest zakończona. Rozdział 7–8 potwierdził to, co wyszło przy rozdziale 12: podróbki siedzą w samych PDF-ach na Dysku. Strony s.76, s.116 i s.120 przerobiono na grafikę i zmieniono w nich tekst. Przykłady: „metaamfetamina” w miejscu metforminy, „Donos 1960” w miejscu Donos 2020, „Owsiak 2020” w miejscu Suvan 2020. Zbieram wszystkie znaleziska w jedną listę.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Cytaty też trafiają do bazy (w polu refs), więc błędne brzmienia trzeba poprawić i tam. Nakładam poprawki na źródła.

_[Claude used Bash]_

Rekonstrukcję akapitu o metforminie napisał agent, w oryginale jej nie ma. Zamiast niej wstawiam znacznik usunięcia, żeby nikt nie zacytował zmyślonej treści jako książki.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie trzy tematy perio przechodzą bramki. Wgrywam do bazy 6 poprawionych pytań perio.

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Fakty o odrze i śwince w blokach są poprawne. Teraz druga ślepa recenzja: 14 pytań zmienionych po recenzji, 5 pytań spornych i 8 pytań opartych na podziale Gwieździńskiego.

_[Claude used Bash]_

Wychodzi 26 pytań, bo jedno jest w obu grupach. To najbardziej ryzykowna część, więc daję je dwóm niezależnym recenzentom.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `gen_cem_sql.py`**

```python
#!/usr/bin/env python3
"""Wsad CEM (perio + śluzówki) do Supabase, w kawałkach.

  python3 narzedzia/gen_cem_sql.py --start '{"PER-01":30,...}' [--chunk 12]

Wejście: out/<paczka>.full.jsonl + out/<paczka>.apply.jsonl dla wszystkich paczek (bez r2),
         praca/<paczka>.txt (dla disable_option_shuffle z PROJEKT).
Każdy kawałek = jeden blok DO:
  1) INSERT pytań (source='cem', ID samonumerowane w temacie od start+1, idempotentnie po source_code),
  2) apply_explanation_blocks(...,'writer',false) — walidacja i zapis bloków v3 + refs,
  3) blocks_status='reviewed'.
Mapowanie nr CEM → id zapisuje do push/cem-mapa.tsv.
"""
import json, glob, os, re, sys, argparse
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument('--start', required=True); ap.add_argument('--chunk', type=int, default=12)
a = ap.parse_args(); start = json.loads(a.start)
packs = sorted(os.path.basename(f)[:-11] for f in glob.glob(f'{root}/out/*.full.jsonl') if not os.path.basename(f).startswith(('r2', 'test', 'zz')))
full, apply, shuffle_off = {}, {}, set()
for p in packs:
    for l in open(f'{root}/out/{p}.full.jsonl'): r = json.loads(l); full[r['id']] = r
    for l in open(f'{root}/out/{p}.apply.jsonl'): r = json.loads(l); apply[r['id']] = r
    for blk in open(f'{root}/praca/{p}.txt').read().split('\n---\n'):
        m = re.search(r'^ID:\s*(\S+)', blk, re.M)
        if m and 'disable_option_shuffle' in blk: shuffle_off.add(m.group(1))
# opcje z odwołaniem do liter też wyłączają tasowanie
for i, r in full.items():
    if any(re.search(r'\b[A-E] i [A-E]\b|odpowiedzi [A-E]', o['text']) for o in r['options']): shuffle_off.add(i)
ids = sorted(full, key=lambda i: (full[i]['topic'], i))
cnt = dict(start); rows = []
for i in ids:
    r = full[i]; t = r['topic']; cnt[t] += 1
    czesc, nr = re.match(r'cem-(c[12])-(\d+)', i).groups()
    new_id = f"{t.lower()}-{cnt[t]:03d}"
    rows.append({'cem': i, 'id': new_id, 'topic': t, 'text': r['text'], 'options': r['options'], 'key': r['correct_option_id'],
                 'code': f"CEM-PER{czesc[1]}-{int(nr):03d}", 'shuffle_off': i in shuffle_off,
                 'blocks': apply[i]['blocks'], 'refs': apply[i].get('refs', [])})
for s in (json.dumps(rows, ensure_ascii=False),):
    if '$Q$' in s or '$B$' in s: sys.exit('znacznik dolarowy w treści')
os.makedirs(f'{root}/push', exist_ok=True)
with open(f'{root}/push/cem-mapa.tsv', 'w') as g:
    for r in rows: g.write(f"{r['cem']}\t{r['code']}\t{r['id']}\t{r['topic']}\t{r['key']}\n")
def chunk_sql(rs):
    q = [{'id': r['id'], 'topic_id': r['topic'], 'text': r['text'], 'options': r['options'], 'correct_option_id': r['key'],
          'source_code': r['code'], 'disable_option_shuffle': r['shuffle_off']} for r in rs]
    b = [{'id': r['id'], 'blocks': r['blocks'], 'refs': r['refs']} for r in rs]
    qj = json.dumps(q, ensure_ascii=False); bj = json.dumps(b, ensure_ascii=False)
    return f"""DO $do$
DECLARE res jsonb; r jsonb; n int := 0; ins int;
BEGIN
  INSERT INTO public.questions (id, topic_id, text, options, correct_option_id, source, source_exam, source_code, batch_label,
    question_type, explanation_status, is_active, disable_option_shuffle, content_hash, reserve_bucket)
  SELECT x->>'id', x->>'topic_id', x->>'text', x->'options', x->>'correct_option_id', 'cem',
    'Baza pytań LDEK (CEM) — periodontologia', x->>'source_code', 'cem_per_ldek_2026/1',
    'single_choice', 'reviewed', true, (x->>'disable_option_shuffle')::boolean,
    md5(lower(regexp_replace(x->>'text','[^[:alnum:]]+','','g'))), (abs(hashtext(x->>'id')::bigint) % 100)::smallint
  FROM jsonb_array_elements($Q${qj}$Q$::jsonb) x
  WHERE NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.source_code = x->>'source_code')
    AND NOT EXISTS (SELECT 1 FROM public.questions q WHERE q.id = x->>'id');
  GET DIAGNOSTICS ins = ROW_COUNT;
  IF ins <> {len(rs)} THEN RAISE EXCEPTION 'insert: wstawiono % z {len(rs)} (konflikt ID lub source_code)', ins; END IF;
  res := public.apply_explanation_blocks($B${bj}$B$::jsonb, 'writer', false);
  FOR r IN SELECT value FROM jsonb_array_elements(res->'results') LOOP
    IF r->>'status' <> 'applied' THEN RAISE EXCEPTION 'blocks: % %', r->>'id', r->>'reason'; END IF;
    n := n + 1;
  END LOOP;
  IF n <> {len(rs)} THEN RAISE EXCEPTION 'blocks: applied % of {len(rs)}', n; END IF;
  UPDATE public.questions SET blocks_status = 'reviewed', blocks_source = 'writer'
   WHERE source_code IN (SELECT x->>'source_code' FROM jsonb_array_elements($Q${qj}$Q$::jsonb) x);
END
$do$;
"""
for f in glob.glob(f'{root}/push/cem-*.sql'): os.remove(f)
for k, s in enumerate(range(0, len(rows), a.chunk), 1):
    open(f'{root}/push/cem-{k:02d}.sql', 'w').write(chunk_sql(rows[s:s + a.chunk]))
print(len(rows), 'pytań,', -(-len(rows) // a.chunk), 'kawałków; wyłączone tasowanie:', sorted(r['cem'] for r in rows if r['shuffle_off']))
from collections import Counter; print(Counter(r['topic'] for r in rows))

```

_[Claude used Bash]_

Generator działa: wychodzi 310 pytań w 28 tematach, a w 8 pytaniach wyłączone tasowanie opcji, bo odwołują się do liter. Wsad potnę na kawałki po 8 pytań, tak jak przy PER-04, i wygeneruję go dopiero po drugiej recenzji.

## Assistant

Recenzent A zgadza się z kluczem w 25 z 26 pytań. Jedyna rozbieżność to c2-017 (melanoza ograniczona, warga dolna czy podniebienie). Czekam na recenzenta B, potem zbiorę poprawki z obu recenzji naraz.

## Assistant

Recenzent B zgadza się z kluczami w 26 z 26 pytań, recenzent A w 25 z 26. Obaj zgłaszają te same błędy w wyjaśnieniach: c1-082, c2-078 i c1-093 przy Gwieździńskim oraz c1-042 bez źródła liczb. Poprawki z obu recenzji przekazuję jednemu agentowi.

_[Claude used Agent]_

Korektor nanosi poprawki po drugiej recenzji. Kiedy skończy, przebuduję wszystkie paczki, wygeneruję wsad i wgram go do bazy.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Offsety bez zmian. Generuję SQL.

_[Claude used Bash]_

_[Claude used Bash]_

Odpalam push: 19 agentów na pierwszą falę (kawałki 01–19), potem resztę.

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

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Kolumny `content_hash` i `reserve_bucket` liczy sama baza, więc wyrzuciłem je z INSERT-u. Każdy kawałek to jedna transakcja, więc nieudane próby niczego nie zapisały. Czekam, aż skończą pozostali agenci. Potem przebuduję pliki i puszczę je jeszcze raz.

## Assistant



## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Monitor]_

Czekam na pozostałych agentów od pushu. Każdy kawałek pada na tym samym INSERT-cie, więc do bazy nic nie trafia. Kiedy skończą, przebuduję pliki z poprawionym generatorem.

## Assistant

Ten agent też nic nie zapisał. Czekam na resztę.

## Assistant

Czekam na pozostałych.

## Assistant

Czekam na pozostałe 5 agentów.

## Assistant

Czekam na 17–20, 21–24, 29–32 i 33–36.

## Assistant

Czekam na 21–24, 29–32 i 33–36.

## Assistant

Czekam na 29–32 i 33–36.

## Assistant

Czekam już tylko na 33–36.

## Assistant

_[Claude used Bash]_

Najpierw sam puszczam jeden kawałek, żeby sprawdzić cały ciąg i porównanie hashy.

_[Claude used Bash]_

_[Claude used Read]_

Końcowy UPDATE powtarza cały JSON pytań, czyli niepotrzebnie podwaja tekst, który agent musi przepisać. Zamieniam go na listę ID.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Przeszło. Sprawdzam hashe tego kawałka względem lokalnych.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Hashe zgadzają się co do bajtu, więc mam szczelną kontrolę tego, co agenci przepiszą. Puszczam pozostałe 38 kawałków: 19 agentów po 2 pliki.

_[Claude used Bash]_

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Czekam na 19 agentów. W międzyczasie przygotowuję zapytanie kontrolne, które zwróci tylko rozjazdy.

_[Claude used Bash]_

_[Claude used Bash]_

Kontrola gotowa. Czekam, aż agenci skończą.

## Assistant

Kawałki 03 i 04 weszły. Czekam na pozostałe.

## Assistant

Kawałki 01–04 i 39 są w bazie. Czekam na resztę.

## Assistant

Kawałki 09 i 10 też weszły. Czekam na resztę.

## Assistant

13 i 14 OK. Czekam na resztę.

## Assistant

07 i 08 OK. Czekam na resztę.

## Assistant

15 i 16 OK. Czekam dalej.

## Assistant

05 i 06 OK. Czekam na pozostałe.

## Assistant

01–16 i 39 są w bazie. Czekam na 17–38.

## Assistant

17 i 18 OK. Czekam na 19–38.

## Assistant

23 i 24 OK. Czekam na resztę.

## Assistant

27 i 28 OK. Czekam na resztę.

## Assistant

21 i 22 OK. Brakuje jeszcze 19–20, 25–26 i 29–38.

## Assistant

19 i 20 OK. Zostały 25–26 i 29–38.

## Assistant

25 i 26 weszły. W slu-07-019 jest literówka przy przepisywaniu. Złapie ją kontrola hashy i poprawię to na końcu. Czekam na 29–38.

## Assistant

29 i 30 OK. Czekam na 31–38.

## Assistant

31 i 32 OK. Czekam na 33–38.

## Assistant

33 i 34 OK. Czekam na 35–38.

## Assistant

37 i 38 OK. Został tylko agent od 35–36.

## Assistant

Wszystkie kawałki zgłoszone jako OK. Odpalam kontrolę hashy wszystkich 310 pytań.

_[Claude used mcp__Supabase__execute_sql]_

308 z 310 zgadza się co do bajtu. Sprawdzam, czym różnią się te dwa.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Dwie literówki z przepisywania („podstawowej” zamiast „podstawnej” oraz „wieloczynnową”). Poprawiam punktowo.

_[Claude used mcp__Supabase__execute_sql]_

Oba hashe pasują już do lokalnych. Teraz kontrola końcowa i liczniki tematów.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Trzy pary pytań w CEM mają identyczny trzon. Sprawdzam, czy to pełne duplikaty.

_[Claude used mcp__Supabase__execute_sql]_

Wszystko w bazie jest spójne. Te 3 pary to różne pytania o tym samym trzonie, a nie duplikaty. Zbieram dane do raportu.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

Gotowe: baza CEM z periodontologii jest na produkcji. To 310 pytań, wszystkie z kluczami, rozdzielone na tematy i z wyjaśnieniami UFO 3.0.

**Co jest w bazie**
- 194 pytania z części 1 i 116 z części 2, oznaczone jako CEM z kodami CEM-PER1/PER2-NNN. Wszystkie mają status zrecenzowanych, a wyjaśnienia się wyrenderowały.
- **Podział:** 141 pytań poszło do periodontologii, 169 do błon śluzowych. Najwięcej trafiło do SLU-08 (60), SLU-04 (32), PER-04 (31), SLU-09 (28) i PER-08 (26). Liczniki tematów są przeliczone i zgadzają się ze stanem bazy.
- Sprawdziłem po wgraniu każde pytanie: treść, opcje, klucz i wyjaśnienie są identyczne z wersją przygotowaną u mnie. Agenci przepisujący SQL zrobili dwie literówki (w per-01-033 i slu-07-019), obie poprawiłem.
- 8 pytań ma wyłączone tasowanie odpowiedzi, bo opcje odwołują się do liter (np. „A i C”).
- 3 pary pytań mają identyczny trzon, ale różne opcje i klucze, więc to osobne pytania.

**Klucze i treść**
- Klucze ustaliliśmy sami, bo CEM ich nie podaje. W ślepej recenzji 303 z 305 kluczy zgodziły się z rozwiązaniem recenzenta.
- Po recenzji zmieniłem jeden klucz: CEM-PER2-067 z c na b, zgodnie z książką.
- Część pytań przeszła drugą rundę u dwóch niezależnych recenzentów (26 pytań). Jeden zgodził się co do wszystkich, drugi co do 25.
- W 114 pytaniach poprawiliśmy treść względem CEM, żeby były poprawne dziś i miały jedną dobrą odpowiedź. Chodzi o doprecyzowany trzon albo opcje, aktualną nomenklaturę i literówki.
- 23 pytania mają w notatkach opisany spór o klucz. Najsłabiej udokumentowane są te o stanach przedrakowych wg Gwieździńskiego, bo to źródło opiera się głównie na notatkach studenckich.

**Do zrobienia po Twojej stronie**
- **Pliki PDF z periodontologią na Dysku są sfałszowane.** Fałszywe zdania siedzą w samych PDF-ach, nie tylko w txt. Dotyczy to rozdziału 7 (s. 76), 8 (s. 108, 116, 120), 11 (s. 176) i 12 (s. 195).
  - Przykład: w rozdziale 12 jest „żółcian papajowy” zamiast błękitu toluidyny i „zieleń indometacyny” zamiast zieleni indocyjaninowej.
  - Właściciel tych plików to dadik942.
  - Do wyjaśnień użyłem poprawionych txt, ale same pliki na Dysku trzeba podmienić na czyste.
- Przy okazji poprawiłem w bazie 6 starych pytań z perio, które cytowały te sfałszowane fragmenty.
- Rozdziały 13–15 perio sprawdziłem tylko przez angielski OCR.

Raport ze sporami o klucze i pełnym przypisaniem numer CEM → ID pytania zapisałem w projekcie jako `claude/RAPORT-PERIO-SLU-CEM.md`.

## Human

czyli wszystko weszlo?

## Assistant

Tak, weszło wszystko:

- **W bazie:** 310 na 310 pytań. Każde ma klucz i wyjaśnienie UFO 3.0 i jest aktywne na produkcji.
- **Kontrola po wgraniu:**
  - Porównałem każde pytanie z wersją przygotowaną u mnie: treść, opcje, klucz i wyjaśnienie.
  - Przy przepisywaniu SQL agenci wprowadzili 2 literówki, w per-01-033 i slu-07-019. Obie poprawiłem, teraz zgadza się 310 na 310.
- **Tematy:** liczniki pytań są przeliczone i zgadzają się z faktyczną liczbą pytań.

Po Twojej stronie zostaje jedno: podmienić na Dysku sfałszowane PDF-y z periodontologią (rozdziały 7, 8, 11 i 12).
