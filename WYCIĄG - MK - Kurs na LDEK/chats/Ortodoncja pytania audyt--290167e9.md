# Ortodoncja pytania audyt

## Human

Zadanie: przeaudytuj pytania z ortodoncji AUTORSKIE na Kursie na LDEK, następnie dorób do nich wyjaśnienia zgodnie z najnowszym standardem UFO. Książka będca podstawą leży w folderze Zenit Labs na Google Drive, ortodoncja -> txt. na txt bedzie ci pracowac się szybcije. zanim zaczniesz - potiwerdz, ze masz dostęp do wszystkiego. Uwaga - pytania mogą być nie w naszym standardzie, tj. najbardziej skomplikowana odpowiedz poprawna i tak dalej. wazne jest, bys umial to wychwycic i naprawic.

## Assistant

Sprawdzam dostępy: Drive (książka), Supabase (pytania autorskie z ortodoncji) i nasz standard UFO.

_[Claude used mcp__memory__memory_read]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used Projects]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__get_file_metadata]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__get_file_metadata]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__read_file_content]_

_[Claude used mcp__Supabase__execute_sql]_

Mam dostęp do wszystkiego, czego potrzebuję. Szczegóły:

**Książka (Drive)**
- Ścieżka: Zenit Labs → Kurs na LDEW → Książki → Ortodoncja → `.txt`
- Komplet rozdziałów 2–13, każdy rozdział pasuje do jednego tematu: ORT-01 = rozdz. 2 (Rozwój i wzrost twarzy) … ORT-12 = rozdz. 13 (Wady uwarunkowane genetycznie). Rozdziały 4, 7 i 9 są też pocięte na części, co przyda się agentom.
- Przeczytałem próbnie rozdz. 5, tekst jest czysty.

**Baza (Supabase, Kurs na LDEK)**
- 759 aktywnych pytań ORT-01–12, wszystkie `source = own`, wszystkie bez bloków UFO (`blocks_status = none`), stare wyjaśnienia prozą (średnio ok. 540 znaków).
- Najwięcej pytań jest w ORT-03 (211), ORT-06 (179) i ORT-08 (97). Najmniej w ORT-04 (13).
- Mam uprawnienia do zapisu, więc treść pytań i bloki mogę poprawić bezpośrednio.

**Standard**
- UFO 3.0.2 z projektu (`claude/UFO-3.0-STANDARD.md`), razem z kartą przepisywania i kartą korektora z protetyki. Na tym samym schemacie poprawiliśmy 1 033 pytania z protetyki.

**Pierwszy rzut oka na jakość (szybkie zapytania, jeszcze nie audyt)**
- **28 pytań**, w których poprawna odpowiedź jest jedyną najdłuższą opcją. To twarde naruszenie żelaznej zasady.
- **139 pytań**, w których klucz remisuje z najdłuższą opcją. Każde trzeba obejrzeć.
- **9 pytań** z kluczem „wszystkie…”. To bias, który model łapie o +16 pp.
- **Ok. 250 pytań wygląda na zestawieniowe** (numerowane stwierdzenia i zestawy), a w bazie stoją jako zwykłe SBA. W UFO 3.0 muszą iść jako `statement_set`. To liczba z wyrażenia regularnego, w audycie ją doprecyzuję.
- Rozkład kluczy jest równy (a 161, b 157, c 152, d 147, e 142), więc ten problem odpada.

**Dwie rzeczy, które warto wiedzieć przed startem**
1. **W txt nie ma znaczników stron `[s.N]`.** Standard wymaga `dowód: [s.N] „cytat”`. Jako lokalizatora użyję numeru podrozdziału, np. `[§5.3]`, z dosłownym cytatem. `verify_source.py` sprawdza i tak cytat w tekście, więc kontrola nic nie traci.
2. **Nie mam podpiętego folderu na Twoim Macu.** Zgodnie z naszą zasadą wyniki pośrednie zapisuję na bieżąco do Zenit Labs → 00_Baza Wiedzy. Jeśli wolisz lokalnie, dodaj folder przez „+” → „Add folder”.

**Plan (bez pilotażu, jak ustaliliśmy)**
1. Ściągam 759 pytań i robię pełny audyt mechaniczny: najdłuższa poprawna, remisy, „wszystkie wymienione”, zestawieniowe udające SBA, meta-odwołania, odwołania pozycyjne i rozkład kluczy w każdym temacie.
2. Agenci dostają po jednym temacie i rozdział z txt. Każdy z nich:
   - sprawdza merytorycznie klucz,
   - naprawia trzon i opcje (skraca klucz, wydłuża dystraktory, przerabia zestawieniowe na `statement_set`),
   - pisze bloki UFO 3.0.2 z dowodami.
3. Ślepa recenzja co najmniej 10% pytań, a potem przejście utwardzające, czyli sprawdzenie siły twierdzeń względem książki.
4. Wsad w transakcji: najpierw dry-run, potem UPDATE treści i `explanation_blocks`. Legacy zostaje w `explanation_legacy`. Pytania, których kluczy nie da się obronić książką, idą do osobnej listy, a nie do bazy.

Daj znać „jedziemy” albo zmień lokalizator czy miejsce zapisu, i startuję.

## Human

wszystko jasne. ruszaj. na rano chce miec gotowe wszystko i zupdate'owane

## Assistant

Ruszam: najpierw ściągam pytania, rozdziały i narzędzia UFO do workspace'u, potem audyt i agenci.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__get_publishable_keys]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `05_klasyfikacja.txt`**

```
5. Klasyfikacja stosunków zębowo-zgryzowo-szkieletowych

Irena Karłowska

5.1. Klasyfikacja Angle’a

Klasyfikacja Angle’a opisana w 1899 roku oparta jest na założeniu, że
pierwsze stałe zęby trzonowe górne mają niezmienną pozycję w stosunku do
podstawy kostnej i stanowią klucz do oceny okluzji. Dlatego autor ten
uważał, że zmiana we wzajemnym ułożeniu pierwszych zębów trzonowych
górnych i dolnych jest odbiciem dysproporcji w położeniu szczęk. Angle
opisał trzy klasy: I, II i III.

Klasa I. Guzek policzkowy przedni pierwszego górnego zęba trzonowego
wpada w przednią policzkową bruzdę międzyguzkową pierwszego zęba
trzonowego dolnego. Wzajemne przednio-tylne ustawienie podstaw szczęk
jest harmonijne. Nieprawidłowe ustawienie zębów może być zlokalizowane w
przedniej części łuków zębowych. Według oceny innych autorów klasa ta
cechuje tzw. zgryz neutralny.

Klasa II. Guzek policzkowy przedni pierwszego zęba trzonowego górnego
wpada w przestrzeń pomiędzy drugim zębem przedtrzonowym a pierwszym
zębem trzonowym dolnym. Tendencją do II klasy nazywa się stan, w którym
guzek policzkowy górny pierwszego zęba trzonowego górnego pokrywa
pierwszy guzek policzkowy zęba trzonowego dolnego. W pierwszym przypadku
dolny łuk zębowy jest cofnięty w stosunku do górnego o szerokość guzka,
w przypadku drugim o połowę tej szerokości.

W zależności od ułożenia zębów siecznych wyróżnia się w drugiej klasie
dwie grupy: • Grupa I. Zęby sieczne górne są ustawione prawidłowo lub są
wychylone, co wpływa na zwiększenie nagryzu poziomego. • Grupa II. Zęby
sieczne górne są przechylone. Zęby sieczne boczne mogą być wychylone i
dowargowo obrócone. Nagryz pionowy zębów siecznych bywa pogłębiony, a
nagryz poziomy normalny lub zmniejszony.

Klasa III. Guzek policzkowy przedni pierwszego zęba trzonowego górnego
wpada w bruzdę między drugim a trzecim policzkowym guzkiem pierwszego
zęba trzonowego dolnego. Dolny łuk zębowy jest ustawiony do przodu w
stosunku do górnego o szerokość guzka lub jego połowy w przypadku
tendencji do III klasy. Zęby sieczne dolne ustawione są przed górnymi, a
nagryz poziomy jest ujemny.

Klasyfikacja Angle’a staje się zawodna w takich przypadkach, w których z
powodu braku zawiązka drugiego zęba przedtrzonowego lub wczesnej utraty
zęba mlecznego pierwszy ząb trzonowy stały przewędrował do przodu,
ustawiając się w pozornej klasie, niebędącej rzeczywistym odbiciem jego
uprzedniej pozycji w stosunku do bazy kostnej. Aby ustalić rzeczywistą
klasę Angle’a, należy podczas analizy modeli przeprowadzić rekonstrukcję
położenia pierwszych zębów trzonowych.

Klasyfikacja powyższa, mimo wprowadzenia przez Andrewsa poprawek i
sześciu kluczy prawidłowego zgryzu, jest nadal powszechnie stosowana na
świecie. Według Grabera żadna klasyfikacja nie zastąpiła klasyfikacji
Angle’a w odniesieniu do przednio-tylnych relacji szczęk.

Uzupełnieniem jej stało się ustalenie wzajemnego położenia kłów stałych.

5.2. Klasyfikacja ustawienia kłów

Klasyfikacja ustawienia kłów przedstawia się następująco: • I klasa
kłowa – kieł górny wpada w zagłębienie utworzone na styku kła dolnego i
pierwszego zęba przedtrzonowego. • II klasa kłowa – oś długa kła górnego
rzutuje na miejsce styku kła dolnego z zębem siecznym bocznym. W
przypadku kiedy kieł górny ustawiony jest do przodu o mniej niż
szerokość kła dolnego, można to odpowiednio określić jako 1/2 czy 1/4 II
klasy kłowej. • III klasa kłowa – kieł górny wpada w zagłębienie
utworzone na styku pierwszego i drugiego zęba przedtrzonowego. Podobnie
jak w klasie II mniejsze zmiany można określić ułamkiem danego
przemieszczenia, np. 1/2 czy 3/4 III klasy kłowej.

5.3. Wzajemne ustawienie zębów siecznych (nagryz pionowy i poziomy)

Nagryz pionowy (overbite) – określa pionowe relacje zębów siecznych. Za
prawidłową jego głębokość uważa się przykrywanie zębów siecznych dolnych
przez górne w 1/3 ich wysokości. Niektórzy autorzy uznają też za normę,
jako wyraz zmian ewolucyjnych, przykrywanie zębów siecznych dolnych
przez górne w 1/2 ich wysokości. W zgryzach głębokich dochodzi do
różnego stopnia zwiększenia nagryzu pionowego. Jest on mierzony od rzutu
brzegu zęba siecznego przyśrodkowego górnego na ścianę wargową zęba
siecznego dolnego i stąd do brzegu siecznego tego zęba.

W zgryzach otwartych występuje zjawisko odwrotne. Zęby sieczne dolne nie
dochodzą do górnych, obserwuje się różnej wielkości szparę niedogryzową,
nazywaną także ujemnym nagryzem pionowym. Postacią pośrednią jest
kontakt brzegów zębów siecznych dolnych z brzegami górnych. Przy
zachowaniu prawidłowego zaguzkowania w bokach zgryz ten, zwany prostym,
uważany jest za prawidłowy. Należy jednak pamiętać, że osiągnięcia
zgryzu prostego w leczeniu przodozgryzów czy zgryzów otwartych nie można
uznać za wyleczenie, ponieważ grozi ono nawrotem nieprawidłowości.

Nagryz poziomy (overjet) – określa przednio-tylną relację zębów
siecznych, mierzony jest w zwarciu łuków zębowych od ściany wargowej
zęba siecznego dolnego do brzegu siecznego zęba przyśrodkowego górnego.
Wady z grupy tyłozgryzów cechuje różnego stopnia powiększenie nagryzu
poziomego. Wady z grupy przodozgryzów cechuje nagryz poziomy ujemny
(zwany także nagryzem odwrotnym) – mianem tym określa się różne formy
ustawienia zębów siecznych dolnych przed górnymi.

Zwarcie centralne, zwane też naturalnym, stanowi zakończenie swobodnego
ruchu przywodzenia żuchwy. Cechuje je maksymalne zaguzkowanie zębów i
największe zbliżenie podstawy żuchwy do podstawy szczęki.

Zgryz jest pojęciem dynamicznym obejmującym różne wzajemne relacje
żuchwy w stosunku do szczęki.

5.4. Klasyfikacja przednio-tylnego położenia części kostnych szczęk
(klasy szkieletowe)

W I klasie szkieletowej szczęka jest nieznacznie wysunięta przed żuchwę.
W klasie II żuchwa w stosunku do szczęki jest cofnięta, a wysunięta w
klasie III.

Większość badaczy w ustalaniu klasy szkieletowej opiera się na pomiarach
teleradiologicznych, a w nich na wielkości kąta ANB. Tak więc rozmiar
kąta ANB wynoszący od 0 do 4° wskazuje na I klasę szkieletową, rozmiar
powyżej 4° na II, a poniżej 0° na III klasę. W klasach II i III
występują różne stopnie nasilenia zmian. Wielkość dysproporcji w obrębie
danej klasy jest określana jako mała, średnia i duża.

```

_[Claude used TaskUpdate]_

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

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Regex matched the boundary mention first; using the last opening tag.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `check_tresc.py`**

```python
#!/usr/bin/env python3
"""Bramka treści pytań ORT (nasz standard), uruchamiana przed verify/build/audit.

  python3 tools/check_tresc.py <p>        # praca/<p>.txt vs kolejka/<p>.jsonl

FAIL (blokuje):
  K1 klucz najdłuższy albo ex aequo najdłuższy (liczba znaków)
  K2 opcja „żadne z wymienionych” (kontrakt UFO jej nie parsuje) albo inne nieparsowalne
     opcje w pytaniu zestawieniowym
  K3 klucz „wszystkie wymienione”
  K4 odwołania pozycyjne („powyższe”), „Zaznacz”, przeczenie wersalikami
  K5 zmiana trzonu/opcji/klucza bez wiersza „zmiana-treści:” w PROJEKT
  K6 duplikat opcji, liczba opcji ≠ 5, brak pytania z kolejki (i nie ma go w KONFLIKTY)
WARN:
  W1 SBA: klucz > 1,2 × średnia długość dystraktorów
  W2 klucz jedyną opcją bez kwalifikatora absolutnego, gdy ≥ 2 dystraktory go mają
  W3 zmieniona litera klucza
"""
import json, os, re, sys, statistics, collections
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_build import split_blocks, parse_fields, parse_question
from ufo3_contract import parse_option_set

p = sys.argv[1]
orig = {r["id"]: r for r in (json.loads(l) for l in open(f"{ROOT}/kolejka/{p}.jsonl", encoding="utf-8") if l.strip())}
raw = open(f"{ROOT}/praca/{p}.txt", encoding="utf-8").read()
konf_ids = set()
for fn in os.listdir(f"{ROOT}/praca"):
    if fn.startswith("KONFLIKTY") and p in fn:
        konf_ids |= set(re.findall(r"ort-\d\d-\d\d\d", open(f"{ROOT}/praca/{fn}", encoding="utf-8").read()))
STMT = re.compile(r"^\s*(\d+)[).]\s+\S")
ABS = re.compile(r"\b(zawsze|nigdy|wyłącznie|jedyn\w*|tylko|każd\w*|całkowici\w*|wyklucza|bezwzględn\w*|natychmiast)\b", re.I)
norm = lambda s: re.sub(r"\s+", " ", s.strip())
fails, warns, seen, keys = [], [], set(), collections.Counter()
for blk in split_blocks(raw):
    f = parse_fields(blk)
    qid = f.get("ID", "").strip()
    if not qid:
        continue
    seen.add(qid)
    stem, opts = parse_question(f.get("PYTANIE", ""))
    key = f.get("KLUCZ", "").strip().lower()
    keys[key] += 1
    projekt = f.get("PROJEKT", "")
    F = lambda c, m: fails.append(f"{qid} {c} {m}")
    W = lambda c, m: warns.append(f"{qid} {c} {m}")
    if len(opts) != 5 or len({norm(o['text']).lower() for o in opts}) != len(opts):
        F("K6", "liczba opcji ≠ 5 albo duplikat opcji")
    ids = [o["id"] for o in opts]
    if key not in ids:
        F("K6", "klucz spoza opcji"); continue
    L = {o["id"]: len(norm(o["text"])) for o in opts}
    dl = [v for k, v in L.items() if k != key]
    if L[key] >= max(dl):
        F("K1", f"klucz {L[key]} zn. ≥ najdłuższy dystraktor {max(dl)} zn.")
    nums = [int(m.group(0).strip().rstrip(').').strip()) for m in (STMT.match(l) for l in stem.splitlines()) if m]
    nums = [int(re.match(r"\s*(\d+)", l).group(1)) for l in stem.splitlines() if STMT.match(l)]
    ktext = [o["text"] for o in opts if o["id"] == key][0]
    for o in opts:
        if re.match(r"\s*żadn", o["text"], re.I):
            F("K2", f"opcja „{o['text']}”")
    if nums:
        bad = [o["text"] for o in opts if parse_option_set(o["text"], nums) is None]
        if bad and not any(re.match(r"\s*żadn", b, re.I) for b in bad):
            F("K2", f"nieparsowalne opcje zestawu: {bad}")
        sets = [tuple(parse_option_set(o['text'], nums) or ()) for o in opts]
        if len(set(sets)) != len(sets):
            F("K6", "dwie opcje dają ten sam zestaw")
    if re.match(r"\s*wszystkie", ktext, re.I):
        F("K3", "klucz „wszystkie wymienione”")
    alltxt = stem + " " + " ".join(o["text"] for o in opts)
    if re.search(r"powyższ|poniższ", alltxt, re.I) or re.search(r"\bZaznacz", alltxt) or re.search(r"\b(NIE|NIEPRAWDZIW\w*|FAŁSZYW\w*|BŁĘDN\w*|WYJĄTKIEM)\b", alltxt):
        F("K4", "odwołanie pozycyjne / Zaznacz / wersaliki")
    o = orig.get(qid)
    if not o:
        F("K6", "ID spoza kolejki")
    else:
        changed = []
        if norm(o["text"]) != norm(stem): changed.append("trzon")
        oo = {x["id"]: norm(x["text"]) for x in o["options"]}
        if any(oo.get(x["id"]) != norm(x["text"]) for x in opts): changed.append("opcje")
        if o["correct_option_id"] != key:
            changed.append("klucz"); W("W3", f"litera klucza {o['correct_option_id']} → {key}")
        if changed and not re.search(r"(?m)^zmiana-treści:", projekt):
            F("K5", f"zmienione {changed} bez wiersza zmiana-treści:")
    if not nums:
        if L[key] > 1.2 * statistics.mean(dl):
            W("W1", f"klucz {L[key]} zn. vs średnia dystraktorów {statistics.mean(dl):.0f}")
        dabs = sum(bool(ABS.search(o["text"])) for o in opts if o["id"] != key)
        if dabs >= 2 and not ABS.search(ktext):
            W("W2", f"{dabs} dystraktory z kwalifikatorem absolutnym, klucz bez")
missing = [q for q in orig if q not in seen and q not in konf_ids]
for q in missing:
    fails.append(f"{q} K6 brak w praca/{p}.txt i w KONFLIKTY")
n = sum(keys.values())
print(f"check_tresc {p}: pytań {n}, FAIL {len(fails)}, WARN {len(warns)}")
print("rozkład kluczy:", {k: f"{v} ({100*v/n:.0f}%)" for k, v in sorted(keys.items())} if n else "-")
for x in fails: print("  FAIL", x)
for x in warns: print("  WARN", x)
sys.exit(1 if fails else 0)

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `KARTA-ORT.md`**

```markdown
# Karta agenta — ortodoncja (pytania autorskie) → audyt treści + UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii pytań z ortodoncji (baza Kurs na LDEK).
Nie łączysz się z bazą, z Drive ani z siecią. Wszystko masz na dysku. Oddajesz pliki.

Katalog: `/home/claude/ort` (dalej `$O`). Ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków UFO | `ref/wzorce-ufo3.txt` |
| Styl CEM i dystraktory — przeczytaj przed startem | `ref/styl-cem.md`, `ref/dystraktory.md` |
| Pytania partii (id, trzon, opcje, klucz, stare wyjaśnienie) | `kolejka/<p>.jsonl` |
| Książka (Karłowska, Propedeutyka ortodoncji), czysty tekst z numeracją podrozdziałów | `src/` |
| Skrypty | `tools/check_tresc.py`, `tools/verify_source.py`, `tools/ufo3_build.py`, `tools/ufo3_audit.py` |

Rozdział ↔ temat: ORT-01 = `src/02_*`, ORT-02 = `03_*`, ORT-03 = `04_badanie_P1..P4`, ORT-04 = `05_*`,
ORT-05 = `06_*`, ORT-06 = `07_aparaty_P1..P5`, ORT-07 = `08_*`, ORT-08 = `09_metody_P1..P4`,
ORT-09 = `10_*`, ORT-10 = `11_*`, ORT-11 = `12_*`, ORT-12 = `13_*`. Szukaj `grep -n` najpierw
w rozdziale tematu, potem w całym `src/`. Tekst to OCR: bywają sklejone słowa i śmieci w tabelach.

## Twoje zadanie — dwie warstwy

To pytania AUTORSKIE (nasze, nie z CEM), więc wolno i trzeba poprawiać ich treść.
Pisał je inny model i nie zawsze trzymał nasz standard. Najpierw naprawiasz pytanie,
potem piszesz do niego bloki UFO.

### Warstwa 1 — audyt i naprawa treści (nasz standard)

Dla każdego pytania, ZANIM przeczytasz stare wyjaśnienie: rozwiąż je sam, potem sprawdź w książce.

1. **Klucz merytorycznie poprawny i jedyny obronny** według książki. Zły klucz → popraw klucz
   albo treść opcji tak, żeby pytanie było prawdziwe dziś. Dwie obronne opcje → przerób słabszą
   na jednoznacznie fałszywą. Pytania nie da się uratować (np. książka nic nie mówi i nie ma
   pewnej wiedzy ogólnej) → `praca/KONFLIKTY-<p>.txt` (ID + 1–3 zdania + cytat) i pomijasz je
   w `praca/<p>.txt`.
2. **ŻELAZNA ZASADA: klucz NIGDY nie jest najdłuższą opcją**, także ex aequo (liczą się znaki).
   Klucz ma być krótszy niż co najmniej jeden dystraktor; w SBA najlepiej w środku stawki.
   Naprawa: skróć klucz (bez utraty prawdy) albo wydłuż 1–2 dystraktory o wiarygodną, fałszywą
   treść w rejestrze CEM. Długi, złożony, „mądrze brzmiący” dystraktor to zamierzona pułapka —
   tak ma być. Zero wypełniaczy typu „w każdym przypadku klinicznym”.
3. **Inne zdradzające wzorce** (model rozpoznaje klucz bez wiedzy):
   - klucz to jedyna opcja wyważona/ostrożna („może”, „zwykle”), a dystraktory są absolutne
     („zawsze”, „nigdy”, „wyłącznie”) → daj kwalifikatory także części dystraktorów albo zdejmij
     je, tak by forma nie zdradzała prawdy;
   - klucz najbardziej szczegółowy / jedyny z uzasadnieniem w środku, para lustrzana
     (dwie opcje odwrócone względem siebie, z których jedna to klucz), jedyna opcja gramatycznie
     pasująca do trzonu, powtórzenie słowa z trzonu tylko w kluczu;
   - w zestawach: każdy zły zestaw ma upadać z innego powodu (różne „trucizny”, reguła M5);
     klucz nie może być jedynym zestawem zawierającym stwierdzenie, które pojawia się
     w większości opcji, ani „środkiem” wszystkich zestawów.
4. **Pytania zestawieniowe** („Oceń poprawność stwierdzeń…”, stwierdzenia `1)`–`n)`, opcje to zestawy):
   - opcje wyłącznie w formatach: `1, 2 i 4`, `tylko 3`, `wszystkie wymienione`;
   - **zakaz opcji „żadne z wymienionych”** — kontrakt UFO jej nie obsługuje. Zamień ją na inny
     zestaw. Jeśli była KLUCZEM (wszystkie stwierdzenia fałszywe), przepisz 1–2 stwierdzenia
     na prawdziwe (z książki) i ustaw klucz na ten zestaw;
   - **zakaz klucza „wszystkie wymienione”** (zawsze najdłuższy). Przepisz 1–2 stwierdzenia na
     wiarygodnie fałszywe (zamiana pojęć, odwrócony kierunek, zła liczba/okres), klucz = zestaw
     prawdziwych. „wszystkie wymienione” jako dystraktor — wolno;
   - żadne dwie opcje nie dają tego samego zestawu; klucz = dokładnie zbiór prawdziwych.
5. **Styl CEM:** bez „Zaznacz”, przeczenie małymi literami („nie jest”, „z wyjątkiem”),
   zero „powyższe/poniższe”, zero meta-odwołań („zgodnie z materiałem”, „według autora”),
   wszystkie opcje pasują gramatycznie do trzonu, terminologia z książki.
6. **Litera klucza:** zostaw tę samą literę, chyba że naprawa tego wymaga (wtedy odnotuj).
   Rozkład kluczy w partii ma zostać ~20% na literę.
7. **Każda zmiana treści** (trzon, opcja, klucz) → w PROJEKT wiersz
   `zmiana-treści: <co zmienione> — <dlaczego> [x.y]`. Bez tego bramka K5 odrzuca pytanie.
   Nie zmieniaj treści „dla urody” — tylko gdy jest wada.

### Warstwa 2 — bloki UFO 3.0.2 (piszesz do OSTATECZNEJ treści pytania)

Zgodnie ze standardem (sekcje 1, 3, 6, 9.4). Skrót:
- SBA: `ZASADA`, `WYJAŚNIENIE` (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów;
  1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla KAŻDEJ opcji poza kluczem
  (≤ 22 słowa, zachowaj kwalifikator opcji: zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero,
  natychmiast, każd-, wszystk-, tylko, „bez ”), `PUŁAPKA` tylko gdy jest heurystyka przenośna,
  `KONTRAST` tylko z nowym wymiarem.
- Pytania z przeczeniem: klucz = jedyne zdanie fałszywe; komentarze do pozostałych: „Trafne: …”.
- Zestawy: `STWIERDZENIA:` wiersz na stwierdzenie `n | P/F | etykieta | uzasadnienie | korekta`
  (korekta tylko dla F; etykieta rzeczownikowa ≤ 60 zn.; bez znaku `|` w treści), `PIVOT: numer | kryterium`,
  `WYJAŚNIENIE:` jedno zdanie spinające ≤ 300 zn. (pole musi istnieć).
- Siła twierdzenia = siła źródła. Opinia/jedno badanie ≠ reguła. Strzałka `→` tylko przyczynowo.
- Zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział” w blokach.
  Cytaty tylko w PROJEKT. Zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"`.

### PROJEKT (nie trafia do bazy, to ślad dowodowy)

- **co najmniej jeden** `dowód: [x.y] „dosłowny fragment ≥ 8 słów z src/”` na pytanie, potwierdzający
  klucz albo rozstrzygające stwierdzenie; lokalizator = numer podrozdziału, pod którym fragment leży
  (np. `[4.3.2]`), bez „s.” i bez „§”. Jedna myśl = jeden wiersz = jeden fragment w „…”. Przepisuj
  dosłownie z pliku (także literówki OCR), najlepiej kopiując z wyniku `grep`.
- `wiedza-ogólna: <czego dotyczy>` — fakt konieczny, którego książka nie pokrywa (oszczędnie).
- `zmiana-treści: …`, `korekta-legacy: <co było> → <co jest> [x.y]`, `spór-klucza: …`, `uwaga: …`.

## Format pliku `praca/<p>.txt`

Najpierw `python3 tools/ufo3_build.py export kolejka/<p>.jsonl --out scratch/<p>.export.txt` — to
gotowy szkielet z nagłówkami (ID, TEMAT, TYP, PYTANIE z opcjami `A.`–`E.`, KLUCZ). Na jego podstawie
piszesz `praca/<p>.txt`: bloki oddzielone linią `---`, w każdym:

```
ID: ort-03-012
TEMAT: ORT-03
TYP: T-UZUP | T-OCEN | T-ZEST

PYTANIE:
<trzon; w zestawach stwierdzenia w osobnych liniach „1) …”>

A. …
B. …
C. …
D. …
E. …

KLUCZ: c

ZASADA: …
WYJAŚNIENIE:
…
PIVOT: …
DLACZEGO-NIE:            (SBA)
a: …
STWIERDZENIA:            (zestaw, zamiast DLACZEGO-NIE)
1 | P | … | …
PUŁAPKA: …               (albo puste „PUŁAPKA:”)
KONTRAST:                (opcjonalnie, tabela | … |)

PROJEKT:
dowód: [4.3.2] „…”
```

Pisz plik w kawałkach po 6–10 pytań (Write pierwszy kawałek, potem dopisuj `cat >> … <<'KONIEC'`).
Pliki tymczasowe tylko w `scratch/<p>/`. Nie dotykasz cudzych partii, nie edytujesz skryptów.

## Bramki (po całej partii; poprawiaj aż przejdą)

```
python3 tools/check_tresc.py <p>                                              # 0 FAIL (treść)
python3 tools/verify_source.py praca/<p>.txt --source src/                    # 0 niepotwierdzonych
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer   # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md       # 0 FAIL
```
- check_tresc WARN (W1/W2) rozpatrz: popraw albo uzasadnij w PROJEKT `uwaga: W1 — …`.
- verify_source: ostrzeżenia o sekcji („faktycznie [x.y]”) popraw na właściwy lokalizator.
- audyt UFO: 0 FAIL obowiązkowo; WARN poprawiaj, cel ≤ 15% pytań z WARN, resztę uzasadnij `uwaga: E0x — …`.
- Samokontrola na końcu: wylosuj 6 pytań, przeczytaj każde zdanie bloków i każdą zmienioną opcję
  obok dowodu. Zdanie bez pokrycia → popraw.

## Raport

Dopisz wiersz do `raporty/<p>.md`:
`partia | pytań | v3 | konflikty | zmienione treści (ile) | w tym klucz merytorycznie zły | K1 naprawione | żadne/wszystkie przerobione | z WARN UFO | wiedza ogólna | uwagi`
oraz listę `ID — zmiana treści w 1 zdaniu` dla każdego zmienionego pytania.

Na koniec zwróć ≤ 200 słów: liczby z wiersza raportu, konflikty (ID + 1 zdanie),
3 najczęstsze wady treści, jeśli coś jest problemem systemowym — napisz.

```

_[Claude used TaskUpdate]_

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

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Bash]_

**Claude created `make_apply_sql.py`**

```python
#!/usr/bin/env python3
"""Generuje SQL wsadu ORT: treść (gdy zmieniona) + explanation_blocks v3, z wpisem do question_edits.

  python3 tools/make_apply_sql.py out/*.full.jsonl --chunk 12 --outdir sql/

Każdy plik sql/NNN.sql to jedna transakcja (BEGIN … COMMIT) dla ≤ chunk pytań.
UPDATE dotyka tylko aktywnego pytania o danym ID; constraint questions_explanation_blocks_chk
odrzuca bloki niezgodne z kontraktem → cała transakcja się wycofuje.
Na końcu każdego pliku SELECT zwraca liczbę zaktualizowanych wierszy.
"""
import argparse, json, os, re, secrets, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
orig = {r["id"]: r for r in json.load(open(f"{ROOT}/data/ort_all.json", encoding="utf-8"))}
SRC = "ort-audyt-ufo3-2026-10-22"


def dq(s: str) -> str:
    while True:
        tag = "$o" + secrets.token_hex(3) + "$"
        if tag not in s:
            return f"{tag}{s}{tag}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--chunk", type=int, default=12)
    ap.add_argument("--outdir", default=f"{ROOT}/sql")
    ap.add_argument("--only", help="plik z listą ID (jeden na linię)")
    a = ap.parse_args()
    only = set(open(a.only).read().split()) if a.only else None
    rows = []
    for fn in a.files:
        for l in open(fn, encoding="utf-8"):
            if l.strip():
                r = json.loads(l)
                if only is None or r["id"] in only:
                    rows.append(r)
    os.makedirs(a.outdir, exist_ok=True)
    for f in os.listdir(a.outdir):
        if f.endswith(".sql"):
            os.remove(os.path.join(a.outdir, f))
    manifest = []
    for i in range(0, len(rows), a.chunk):
        part = rows[i:i + a.chunk]
        out = ["BEGIN;"]
        for r in part:
            o = orig[r["id"]]
            opts = [{"id": x["id"], "text": x["text"]} for x in r["options"]]
            changed = (o["text"].strip() != r["text"].strip()
                       or [(x["id"], x["text"].strip()) for x in o["options"]] != [(x["id"], x["text"].strip()) for x in opts]
                       or o["correct_option_id"] != r["correct_option_id"])
            after = {"text": r["text"], "options": opts, "correct_option_id": r["correct_option_id"]}
            blocks = json.dumps(r["blocks"], ensure_ascii=False)
            content = (f"jsonb_build_object('before', jsonb_build_object('text', q.text, 'options', q.options, "
                       f"'correct_option_id', q.correct_option_id), 'after', {dq(json.dumps(after, ensure_ascii=False))}::jsonb)"
                       if changed else "NULL")
            out.append(
                "INSERT INTO public.question_edits (question_id, editor_id, editor_role, report_id, changes)\n"
                f"SELECT q.id, NULL, 'batch', NULL, jsonb_build_object('content', {content}, "
                f"'explanation_blocks', jsonb_build_object('before', q.explanation_blocks, 'after', {dq(blocks)}::jsonb), "
                f"'source', '{SRC}') FROM public.questions q WHERE q.id = '{r['id']}' AND q.is_active;")
            sets = []
            if changed:
                sets += [f"text = {dq(r['text'])}", f"options = {dq(json.dumps(opts, ensure_ascii=False))}::jsonb",
                         f"correct_option_id = '{r['correct_option_id']}'"]
            sets += [f"explanation_blocks = {dq(blocks)}::jsonb", "blocks_source = 'writer'", "blocks_status = 'draft'"]
            out.append(f"UPDATE public.questions SET {', '.join(sets)} WHERE id = '{r['id']}' AND is_active;")
            manifest.append((r["id"], changed))
        ids = ", ".join(f"'{r['id']}'" for r in part)
        out.append("COMMIT;")
        out.append(f"SELECT count(*) AS ok FROM public.questions WHERE id IN ({ids}) AND blocks_source = 'writer' "
                   f"AND explanation_blocks->>'version' = '3' AND blocks_updated_at > now() - interval '10 minutes';")
        fn = os.path.join(a.outdir, f"{i // a.chunk + 1:03d}.sql")
        open(fn, "w", encoding="utf-8").write("\n".join(out) + "\n")
    print(f"{len(rows)} pytań, z czego zmieniona treść: {sum(c for _, c in manifest)}; plików: {(len(rows) + a.chunk - 1) // a.chunk} → {a.outdir}")
    json.dump(manifest, open(os.path.join(a.outdir, "manifest.json"), "w"))


main()

```

**Claude created `slepa_prep.py`**

```python
#!/usr/bin/env python3
"""Losuje próbkę do ślepej recenzji i robi arkusze.

  python3 tools/slepa_prep.py --n-groups 5 --frac 0.15

Wejście: out/*.full.jsonl, praca/*.txt. Do próbki zawsze trafiają pytania ze zmienionym kluczem,
potem losowo zmienione treści i reszta, łącznie ok. frac całości.
Wyjście: slepa/g<k>-arkusz.md (bez kluczy i bloków), slepa/g<k>-pelne.txt (pełne bloki z praca/,
bez PIVOT), slepa/g<k>-ids.txt.
"""
import argparse, glob, json, os, random, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_build import split_blocks, parse_fields
ap = argparse.ArgumentParser(); ap.add_argument("--n-groups", type=int, default=5); ap.add_argument("--frac", type=float, default=0.15)
ap.add_argument("--seed", type=int, default=22)
a = ap.parse_args()
random.seed(a.seed)
orig = {r["id"]: r for r in json.load(open(f"{ROOT}/data/ort_all.json", encoding="utf-8"))}
full = {}
for fn in sorted(glob.glob(f"{ROOT}/out/p*.full.jsonl")):
    for l in open(fn, encoding="utf-8"):
        if l.strip():
            r = json.loads(l); full[r["id"]] = r
blocks_txt = {}
for fn in sorted(glob.glob(f"{ROOT}/praca/p*.txt")):
    for b in split_blocks(open(fn, encoding="utf-8").read()):
        m = re.search(r"^ID:\s*(\S+)", b, re.M)
        if m: blocks_txt[m.group(1)] = b
key_changed = [i for i, r in full.items() if r["correct_option_id"] != orig[i]["correct_option_id"]]
content_changed = [i for i, r in full.items() if i not in key_changed and (
    r["text"].strip() != orig[i]["text"].strip() or [x["text"].strip() for x in r["options"]] != [x["text"].strip() for x in orig[i]["options"]])]
rest = [i for i in full if i not in key_changed and i not in content_changed]
target = round(a.frac * len(full))
sample = list(key_changed)
pool_c = random.sample(content_changed, min(len(content_changed), max(0, (target - len(sample)) * 2 // 3)))
sample += pool_c
sample += random.sample(rest, min(len(rest), max(0, target - len(sample))))
random.shuffle(sample)
os.makedirs(f"{ROOT}/slepa", exist_ok=True)
groups = [sorted(sample[k::a.n_groups]) for k in range(a.n_groups)]
for k, g in enumerate(groups, 1):
    with open(f"{ROOT}/slepa/g{k}-arkusz.md", "w", encoding="utf-8") as f:
        for i in g:
            r = full[i]
            f.write(f"### {i}\n\n{r['text'].strip()}\n\n" + "\n".join(f"{o['id'].upper()}. {o['text']}" for o in r["options"]) + "\n\n")
    with open(f"{ROOT}/slepa/g{k}-pelne.txt", "w", encoding="utf-8") as f:
        for i in g:
            b = re.sub(r"(?m)^PIVOT:.*$\n?", "", blocks_txt[i])
            f.write(b.strip() + "\n\n---\n\n")
    open(f"{ROOT}/slepa/g{k}-ids.txt", "w").write("\n".join(g) + "\n")
print(f"pytań w buildach: {len(full)}; klucz zmieniony: {len(key_changed)}; treść zmieniona: {len(content_changed)}; próbka: {len(sample)} w {a.n_groups} grupach")

```

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko ruszyło. Stan na teraz:

- **Książka** jest już na dysku roboczym: rozdziały 2–13, sprawdzone co do bajta z plikami na Drive.
- **Pytania**: wszystkie 759 ściągnięte z bazy. Kontrolne sumy MD5 zgadzają się 1:1 z bazą.
- **Audyt mechaniczny wykazał:**
  - 28 pytań z najdłuższym kluczem;
  - 61 SBA, w których klucz remisuje długością z najdłuższą opcją;
  - 35 pytań z opcją „żadne z wymienionych”, w tym 8, gdzie to klucz. Kontrakt UFO tej opcji nie obsługuje, więc wszystkie trzeba przerobić;
  - 9 pytań z kluczem „wszystkie wymienione”;
  - 250 pytań zestawieniowych, które w UFO idą jako `statement_set`.
- **Pracuje 15 agentów, każdy na jednej partii.** Każdy najpierw naprawia treść, z dokumentowaną każdą zmianą, a potem pisze bloki UFO 3.0.2 z cytatami z książki.

Potem będzie ślepa recenzja na ok. 15% pytań, przejście utwardzające po wszystkich i wsad do bazy z ponownym eksportem i porównaniem 1:1. Raport dostaniesz rano.

[attachment: KARTA-ORT.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

Czekam na wynik testu wsadu i na pozostałe partie.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Partie p06a i p06c są gotowe, wszystkie bramki przeszły. Dołożyłem do bramki treści nową regułę „heurystyka częstości”. Klucz w zestawach często dało się wyliczyć bez wiedzy, z tego, które stwierdzenia pojawiają się w większości opcji. W oryginałach dotyczyło to 64 z 250 pytań. Przejście utwardzające usunie to w każdym pytaniu. Czekam na resztę partii i na test wsadu.

## Assistant

Partia p04 jest gotowa, wszystkie bramki przeszły. Czekam na pozostałe partie i test wsadu.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

Czekam na wynik powtórnego testu wsadu.

## Assistant

**Claude created `porownaj_po_wsadzie.py`**

```python
#!/usr/bin/env python3
"""Porównuje stan bazy po wsadzie z plikami out/*.full.jsonl (1:1).

  python3 tools/porownaj_po_wsadzie.py <plik-wyniku-execute_sql.txt>

Wynik zapytania musi zawierać jsonb_agg obiektów: id, text, options, correct_option_id,
explanation_blocks, explanation_legacy_present, blocks_status, blocks_source.
"""
import glob, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
raw = open(sys.argv[1], encoding="utf-8").read()
try:
    raw = json.loads(raw)["result"]
except Exception:
    pass
a = raw.index('[{"'); b = raw.rindex("</untrusted-data")
db = {r["id"]: r for r in json.loads(raw[a:b].strip())[0]["rows"]}
want = {}
for fn in sorted(glob.glob(f"{ROOT}/out/p*.full.jsonl")):
    for l in open(fn, encoding="utf-8"):
        if l.strip():
            r = json.loads(l); want[r["id"]] = r
bad = []
for i, w in want.items():
    d = db.get(i)
    if not d:
        bad.append((i, "brak w bazie")); continue
    if d["text"].strip() != w["text"].strip(): bad.append((i, "text"))
    if [(o["id"], o["text"]) for o in d["options"]] != [(o["id"], o["text"]) for o in w["options"]]: bad.append((i, "options"))
    if d["correct_option_id"] != w["correct_option_id"]: bad.append((i, "klucz"))
    if d["explanation_blocks"] != w["blocks"]: bad.append((i, "blocks"))
    if not d.get("legacy_ok"): bad.append((i, "explanation_legacy pusty"))
    if d.get("blocks_source") != "writer": bad.append((i, "blocks_source"))
nowe = [i for i in db if i not in want]
print(f"w plikach: {len(want)}, w bazie (ORT aktywne): {len(db)}, rozjazdy: {len(bad)}, bez bloków z tej sesji: {len(nowe)}")
for x in bad[:80]: print("  ", *x)
if nowe: print("  bez wsadu:", nowe[:40])
open(f"{ROOT}/data/rozjazdy.txt", "w").write("\n".join(i for i, _ in bad) + "\n")

```

Test wsadu przeszedł, choć zakończył się ROLLBACK, więc nic nie zapisał:
- bloki są zgodne z kontraktem w bazie;
- render zaczyna się od „Poprawna odpowiedź”;
- stare wyjaśnienie trafia do `explanation_legacy`;
- zmiana treści zapisuje się w `question_edits`.

Ścieżka zapisu jest gotowa. Czekam na pozostałe partie.

## Assistant

_[Claude used Bash]_

Partia p08b jest gotowa. Do bramki treści doszła kolejna reguła z raportów, W5: kwalifikatory absolutne nie mogą stać tylko w fałszywych stwierdzeniach. W gotowych partiach nie ma już takich przypadków.

Gotowe są 4 partie z 15.

## Assistant

_[Claude used mcp__claude-code-remote__send_later]_

## Assistant

_[Claude used mcp__claude_ai__current_time]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Limit się zresetował. Wznowiłem 11 przerwanych partii. Równolegle 4 gotowe partie, czyli 198 pytań, idą do bazy w 17 transakcjach. Po wsadzie przyjdzie ponowny eksport i porównanie 1:1.

## Assistant

_[Claude used ToolSearch]_

_[Claude used ReadNotifications]_

Przypomnienie dotyczy wznowienia, które już jest zrobione: agenci pracują, a wsad jest w toku. Czekam na wyniki.

## Assistant

Partia p06b jest gotowa: 45 pytań, wszystkie bramki przechodzą. Czekam na pozostałe 10 partii i wynik wsadu.

## Assistant

_[Claude used Bash]_

Partie p01 i p06b są czyste, także w nowych regułach W4 i W5. Gotowe jest 6 partii z 15. Czekam na pozostałe i na wynik wsadu.

## Assistant

Druga połowa wsadu r1 weszła do bazy: 90 pytań. Po zakończeniu pierwszej połowy zrobię pełne porównanie 1:1 z bazą. To wyłapie ewentualne przekłamania przy przepisywaniu SQL.

## Assistant

Partia p07 jest gotowa i przeszła wszystkie bramki. Gotowe jest 7 partii z 15. Czekam na pierwszą połowę wsadu r1 i pozostałe partie.

## Assistant

Partia p06d jest gotowa, wszystkie bramki przeszły. Gotowe jest 8 partii z 15.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

Partia p03c jest gotowa. Klucz ort-03-154 był merytorycznie zły i został naprawiony. Do raportu porannego trafi też uwaga, że książka podaje przestarzałą dawkę promieniowania dla zdjęcia wewnątrzustnego.

Drugi wsad wystartował: 242 pytania z 5 kolejnych partii, w 21 transakcjach.

## Assistant

Partia p03d jest gotowa, więc mam 10 partii z 15. W raporcie porannym zaznaczę ort-03-211 do recenzji klinicznej, bo w tym miejscu tekst z OCR jest pomieszany.

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Wsad partii p01–p10 idzie dalej, wraz z ponowieniem dwóch transakcji, które przekroczyły limit czasu i niczego nie zapisały. Ruszyła ślepa recenzja 71 pytań z 11 gotowych partii, na razie etap solvera.

Przy okazji wyszło, że inna sesja dziś w nocy dodała do tematów ORT 256 pytań CEM, z ID od numeru za naszymi. Naszych pytań to nie dotyka, a weryfikację po wsadzie zawężam do `source = own`.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Solverzy zgodzili się z kluczem we wszystkich 71 z 71 pytań, więc klucze trzymają. W 13 pytaniach solver zgłosił jednak, że forma opcji podpowiada odpowiedź. Recenzenci rozpatrują to teraz razem z blokami.

Partia p03b jest gotowa, więc mam 12 z 15. Trzeci wsad, czyli p03d, p10 i p08a, jest w toku.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p09 jest gotowa i poszła do wsadu r4 razem z p03b. W pracy jest jeszcze partia p03a, recenzenci i wsady r2, r3 oraz ponowienie r1b.

## Assistant

Recenzja g4 jest gotowa. Klucze są dobre: 17 z 17 zgodne z solverem, z jednym wyjątkiem do zawężenia w ort-06-106. W blokach są jednak zarzuty, głównie siła twierdzeń i dowody. To uzasadnia przejście utwardzające po wszystkich partiach. Odpalę je, gdy dojdą pozostałe recenzje.

## Assistant

Wsad r3, część 2, wszedł w całości: 71 pytań. Czekam na resztę.

## Assistant

Wsad r3 jest w całości w bazie, czyli 151 pytań. Czekam na r1b, r2, r4, recenzje g1–g3 i partię p03a.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Recenzja g3 jest gotowa. Klucze są dobre: 18 z 18 zgodne z solverem. Zarzuty dotyczą siły twierdzeń, wzorców formy i dowodów.

Zaktualizowałem kartę korektora o wzorce formy, które wskazali recenzenci. Przejście utwardzające ruszy po recenzjach g1 i g2.

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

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

Przyczyna przekroczeń czasu się wyjaśniła. Narzędzie SQL zawiesza się na apostrofie w literale, na przykład w „Angle'a”. Generator koduje go już przez `chr(39)`, a test na ort-04-001 przechodzi.

Na koniec zrobię uzgodnienie: eksport stanu bazy, porównanie z plikami i ponowny wsad wszystkich pytań, których stan się nie zgadza. Teraz pracuje 14 korektorów w przejściu utwardzającym.

## Assistant

Wsad r4 jest prawie cały. Dwie paczki, 002 i 003, utknęły na apostrofach. Uzgodnienie końcowe wychwyci je razem z resztą.

Czekam na partię p03a i korektorów.

## Assistant

Korekta p08a jest zrobiona: poprawiono 35 z 48 pytań. Najczęściej usuwano lub przeredagowywano Pułapki, przywracano kwalifikatory, czyli siłę twierdzeń, i dopisywano dowody. W 6 pytaniach opcje liczbowe ułożono rosnąco, co zmieniło literę klucza.

Czekam na pozostałych korektorów.

## Assistant

Wsad r2 część 1 też się zakończył. Dwie paczki utknęły na apostrofach i zostaną uzgodnione na końcu. Czekam na korektorów i p03a.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Wszystkie 15 partii przeszło już pierwsze przejście, czyli 759 pytań. Partia p03a też idzie do korektora. Czekam na raporty korektorów, potem robię uzgodnienie z bazą i końcowy wsad.

## Assistant

Korekta p06b jest zrobiona: poprawiono 24 z 45 pytań. Przyjęto 10 uwag recenzji, a 2 odrzucono z uzasadnieniem. Czekam na resztę korektorów.

## Assistant

Korekta p10 jest gotowa: poprawiono 34 z 50 pytań i przyjęto wszystkie uwagi recenzji. Zrobione są 3 korekty z 15.

## Assistant

Korekta p06a jest zrobiona: poprawiono 30 z 45 pytań. Zrobione są 4 korekty z 15.

## Assistant

Korekta p04 jest zrobiona: poprawiono 29 z 60 pytań. Zrobione są 5 korekt z 15.

## Assistant

Korekta p07 jest zrobiona: poprawiono 27 z 45 pytań. Zrobione są 6 korekt z 15.

## Assistant

Korekta p06c jest gotowa: poprawione 16 pytań, w tym klucz ort-06-106 zawężony zgodnie z recenzją. Zrobione są 7 korekt z 15.

## Assistant

Korekta p03b jest gotowa: poprawione 25 z 53 pytań. Zrobione są 8 korekt z 15.

## Assistant

Korekta p09 jest gotowa: poprawione 32 z 62 pytań. Zrobione są 9 korekt z 15.

## Assistant

_[Claude used mcp__claude_ai__current_time]_

**Claude created `statystyki.py`**

```python
#!/usr/bin/env python3
"""Zbiorcze liczby do raportu: orginał vs stan końcowy (out/*.full.jsonl)."""
import glob, json, os, re, sys, collections, statistics
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from ufo3_contract import parse_option_set
orig = {r["id"]: r for r in json.load(open(f"{ROOT}/data/ort_all.json", encoding="utf-8"))}
fin = {}
for fn in sorted(glob.glob(f"{ROOT}/out/p*.full.jsonl")):
    for l in open(fn, encoding="utf-8"):
        if l.strip():
            r = json.loads(l); fin[r["id"]] = r
STMT = re.compile(r"^\s*(\d+)[).]\s+\S")
def stats(rows, keyf, optsf, textf):
    c = collections.Counter()
    for r in rows:
        opts = optsf(r); key = keyf(r)
        L = {o["id"]: len(o["text"].strip()) for o in opts}
        mx = max(v for k, v in L.items() if k != key)
        if L[key] >= mx: c["klucz najdłuższy/ex aequo"] += 1
        kt = [o["text"] for o in opts if o["id"] == key][0]
        if re.match(r"\s*wszystkie", kt, re.I): c["klucz „wszystkie wymienione”"] += 1
        if any(re.match(r"\s*żadn", o["text"], re.I) for o in opts): c["opcja „żadne z wymienionych”"] += 1
        nums = [int(re.match(r"\s*(\d+)", l).group(1)) for l in textf(r).splitlines() if STMT.match(l)]
        if nums:
            c["zestawieniowe"] += 1
            sets = [set(parse_option_set(o["text"], nums) or ()) for o in opts]
            ks = set(parse_option_set(kt, nums) or ())
            cnt = collections.Counter(x for s in sets for x in s)
            if ks and {x for x, v in cnt.items() if v >= 3} == ks: c["zestaw: klucz z heurystyki częstości"] += 1
    return c
a = stats(orig.values(), lambda r: r["correct_option_id"], lambda r: r["options"], lambda r: r["text"])
b = stats(fin.values(), lambda r: r["correct_option_id"], lambda r: r["options"], lambda r: r["text"])
print(f"pytań: oryginał {len(orig)}, stan końcowy {len(fin)}")
for k in sorted(set(a) | set(b)):
    print(f"  {k}: {a.get(k,0)} → {b.get(k,0)}")
ch_text = sum(1 for i, r in fin.items() if r["text"].strip() != orig[i]["text"].strip())
ch_opt = sum(1 for i, r in fin.items() if [o["text"].strip() for o in r["options"]] != [o["text"].strip() for o in orig[i]["options"]])
ch_key = sum(1 for i, r in fin.items() if r["correct_option_id"] != orig[i]["correct_option_id"])
ch_any = sum(1 for i, r in fin.items() if r["text"].strip() != orig[i]["text"].strip() or [o["text"].strip() for o in r["options"]] != [o["text"].strip() for o in orig[i]["options"]] or r["correct_option_id"] != orig[i]["correct_option_id"])
print(f"zmieniona treść: {ch_any} (trzon {ch_text}, opcje {ch_opt}, litera klucza {ch_key})")
types = collections.Counter(r["blocks"]["questionType"] for r in fin.values())
print("typy bloków:", dict(types))
traps = sum(1 for r in fin.values() if r["blocks"].get("trap")); con = sum(1 for r in fin.values() if r["blocks"].get("contrast"))
print(f"z Pułapką: {traps}, z Kontrastem: {con}")
keys = collections.Counter(r["correct_option_id"] for r in fin.values())
print("rozkład kluczy:", {k: f"{v} ({100*v/len(fin):.1f}%)" for k, v in sorted(keys.items())})
missing = [i for i in orig if i not in fin]
print("bez bloków (konflikty / brak):", missing)

```

_[Claude used Bash]_

Wszystkie 759 pytań mają bloki UFO v3. Bez zastrzeżeń dla żadnego pytania. Stan na teraz, przed / po:

- **klucz najdłuższy albo ex aequo najdłuższy:** 167 → 0;
- **klucz „wszystkie wymienione”:** 9 → 0;
- **opcja „żadne z wymienionych”:** 35 → 0;
- **klucz do wyliczenia z częstości stwierdzeń:** 64 → 0.

Treść zmieniło 484 pytania. Kończy się jeszcze 5 korekt, potem uzgodnienie z bazą.

## Assistant

Korekta p01 jest gotowa: poprawione 35 z 55 pytań. Zrobione są 11 korekt z 15.

## Assistant

Korekta p03d jest gotowa: poprawione 30 z 53 pytań. Zrobione są 12 korekt z 15.

## Assistant

Korekta p06d jest gotowa: poprawione 24 z 45 pytań. Druga obronna odpowiedź w ort-06-169 została usunięta. Zrobione są 13 korekt z 15, zostały p03c i p08b.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Kontener się zrestartował, ale pliki przetrwały. Wznowiłem dwie przerwane korekty, p03c i p08b. Równolegle trwa wsad uzgadniający: 406 pytań w 51 transakcjach, czyli wszystko z 13 skorygowanych partii, co jeszcze nie zgadza się z bazą.

## Assistant

Korekta p03c jest gotowa: poprawione 40 z 52 pytań. Czekam na p08b i wsad r5. Potem wgram p03c i p08b razem.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Bash]_

Obie ostatnie korekty są gotowe. W przejściu utwardzającym korektorzy poprawili łącznie 442 z 759 pytań. Ostatni wsad, 101 pytań z p03c i p08b, jest w toku. Po nim zrobię końcowe porównanie 1:1 z bazą.

## Assistant

Część 4 wsadu r5 weszła w całości, czyli 94 pytania. Czekam na części 1–3 i na r6.

## Assistant

Część 2 wsadu r5 przeszła bez błędów. Zostały części 1 i 3 oraz r6.

## Assistant

Część 3 wsadu r5 przeszła bez błędów. Zostały część 1 i r6.

## Assistant

Cały wsad r5, czyli 406 pytań, wszedł do bazy bez błędów. Zostało jeszcze r6, potem końcowe porównanie.

## Assistant

Final 1:1 comparison.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `RAPORT-ORTODONCJA-AUTORSKIE-UFO3.md`**

```markdown
# Ortodoncja, pytania autorskie: audyt treści + UFO 3.0.2 (2026-10-22)

## Stan w bazie (`unfcpipxraiyacyzqanh`, ORT-01…ORT-12, `source = own`)

- 759 z 759 aktywnych pytań autorskich ma bloki UFO v3 (`blocks_source = writer`, `blocks_status = draft`).
- Porównanie po wsadzie 1:1 z plikami: trzon, opcje, klucz i bloki zgadzają się we wszystkich 759. Jedną literówkę po przepisaniu SQL (ort-03-188) poprawiłem ręcznie.
- Stare wyjaśnienia leżą w `explanation_legacy`. Każda zmiana jest w `question_edits` (`source = ort-audyt-ufo3-2026-10-22`): treść przed i po oraz bloki przed i po.
- Konfliktów, czyli pytań wycofanych, jest 0. Każde pytanie dało się naprawić.
- Pytania CEM z ortodoncji (256 szt., inna sesja, ID od numeru za autorskimi) nie były ruszane.

## Co zmieniło się w treści

| Wada (nasz standard) | Przed | Po |
|---|---|---|
| Klucz najdłuższy albo ex aequo najdłuższy | 167 | 0 |
| Klucz „wszystkie wymienione” | 9 | 0 |
| Opcja „żadne z wymienionych” (kontrakt UFO jej nie obsługuje) | 35 | 0 |
| Zestaw: klucz do wyliczenia z częstości stwierdzeń w opcjach | 64 | 0 |
| Zestaw: kwalifikatory absolutne tylko w fałszywych stwierdzeniach | wiele | 0 |

- Treść zmieniona w **520 pytaniach**: trzon 206, opcje 478, litera klucza 96. Litera klucza zmieniała się głównie dlatego, że opcje liczbowe ułożono rosnąco.
- **Klucz merytorycznie zły w 7 pytaniach**, wszystkie poprawione:
  - ort-03-027, ort-03-096, ort-03-097, ort-03-154, ort-03-211;
  - ort-06-064;
  - ort-11-005 (przebudowane na zespół Pataua).
- **Druga obronna odpowiedź w ok. 15 pytaniach**, poprawiona. Przykłady: ort-01-004, 01-028, 04-012, 05-019, 05-020, 06-106, 06-169, 07-009, 07-010, 08-013, 08-017, 08-082.
- **Inne wzorce formy usunięte w całej puli:**
  - opcje liczbowe nie w porządku rosnącym;
  - pary lustrzane;
  - jedyna ostrożna opcja wśród absolutnych;
  - klucz jako suma albo środek dwóch dystraktorów;
  - trzony „W przeciwieństwie do X…” podające odwrotność klucza.
- Rozkład kluczy: a 19,0% · b 21,3% · c 21,3% · d 21,2% · e 17,1%.
- Typy: 509 SBA i 250 `statement_set`. Pułapka jest w 351 pytaniach. Tam, gdzie jej nie ma, powód jest odnotowany w PROJEKT.

## Kontrola jakości

1. **Pisarze (15 partii).** Każda partia przeszła 4 bramki: `check_tresc`, `verify_source` (0 niepotwierdzonych cytatów), `ufo3_build`, `ufo3_audit --strict` (0 FAIL).
2. **Ślepa recenzja 71 pytań (próbka ok. 13%).**
   - Solver bez klucza trafił 71 z 71, więc klucze trzymają.
   - Recenzenci zgłosili ok. 76 zarzutów krytycznych. Najczęstsze: siła twierdzenia ponad książkę, forma zdradzająca klucz, dowód niepokrywający zdania.
3. **Przejście utwardzające po wszystkich 759 pytaniach.** Korektorzy poprawili 442 pytania i przyjęli prawie wszystkie uwagi recenzji. Odrzucone uwagi są z uzasadnieniem w PROJEKT.
4. **Wsad i weryfikacja.** Wsad poszedł w transakcjach po 8–12 pytań. Potem ponowny eksport bazy i porównanie z plikami.

## Do recenzji klinicznej (człowiek)

- **ort-03-211:** wartość 128–133° przeniesiona na kąt międzysieczny. Tekst OCR w tym miejscu jest dwukolumnowy i pomieszany.
- **ort-03-101:** zapis wskaźnika si:SI. W książce jest ten sam błąd zapisu.
- **ort-03-116:** książka podaje dawkę zdjęcia wewnątrzustnego 1,6–9 mSv, co jest przestarzałe (dziś to rząd µSv). Pytanie przeniesiono na równoważnik w dniach narażenia. Inne pytania o dawki warto sprawdzić.
- **ort-03-127:** w książce jest „Moven”, a twórca RVG to Mouyen.
- **ort-08-038:** progi z [9.4] różnią się od progów w [9.5.7].
- **ort-11-005:** treść jest nowa.
- **66 pytań z wierszami `wiedza-ogólna`**, czyli faktami spoza książki. Lista leży w `data/wiedza_ogolna.tsv` w paczce roboczej.

## Wnioski dla fabryki (do wprowadzenia w `ldek-fabryka`)

- Generator robi zestawy z 4 numerami i opcje liczbowe o równej długości, więc K1 wraca seryjnie. Długość opcji trzeba liczyć już przy generowaniu.
- Do bramek dodać:
  - **W4:** klucz = stwierdzenia z ≥ 3 opcji;
  - **W5:** absoluty tylko w fałszu;
  - zakaz „żadne z wymienionych”;
  - opcje liczbowe rosnąco.
  Wszystko to jest w `check_tresc.py` z tej sesji.
- **Pułapka SQL przez MCP:** średnik albo apostrof w literale (np. „Angle'a”) powoduje anulowanie albo timeout `execute_sql`. Generator `make_apply_sql.py` koduje je przez `chr(59)`/`chr(39)`.
- `verify_source.py` czyta listy „1. …” jako nagłówki sekcji, co daje fałszywe ostrzeżenia lokalizatora.

## Otwarte

- `blocks_status = draft` → `reviewed`, kiedy uznasz.
- Recenzja kliniczna listy wyżej.

```

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Wszystkie 759 autorskich pytań z ortodoncji są w bazie z poprawioną treścią i blokami UFO 3.0.2. Po wsadzie zrobiłem ponowny eksport bazy i porównanie 1:1 z plikami: zgadzają się trzon, opcje, klucz i bloki we wszystkich 759. Jedną literówkę, która weszła przy przepisywaniu SQL (ort-03-188), poprawiłem ręcznie. Pytań odłożonych jako konflikt nie ma, każde dało się naprawić.

**Treść (nasz standard, przed → po)**
- Klucz najdłuższy albo ex aequo najdłuższy: 167 → 0.
- Klucz „wszystkie wymienione”: 9 → 0.
- Opcja „żadne z wymienionych”: 35 → 0. Kontrakt UFO tej opcji nie obsługuje.
- Klucz do wyliczenia bez wiedzy, z tego, które stwierdzenia stoją w większości opcji: 64 → 0.
- Treść zmieniona w 520 pytaniach: trzon w 206, opcje w 478, litera klucza w 96. Litera zmieniała się głównie dlatego, że opcje liczbowe ułożono rosnąco. Wcześniej klucz „wybijał się” z kolejności.
- 7 kluczy było merytorycznie złych i zostały poprawione: ort-03-027, 03-096, 03-097, 03-154, 03-211, 06-064, 11-005.
- W około 15 pytaniach była druga obronna odpowiedź i też zostało to poprawione.

**Kontrola jakości**
- Ślepa recenzja 71 pytań, ok. 13% puli: solver bez klucza trafił 71 z 71.
- Recenzenci znaleźli jednak w blokach wady systemowe:
  - zdania mocniejsze niż książka;
  - forma opcji zdradzająca klucz;
  - dowody, które nie pokrywały zdania.
- Dlatego zrobiłem przejście utwardzające po całej puli. Korektorzy poprawili w nim 442 pytania.
- Pytania mają status `draft`. Na `reviewed` przestawię je na Twoje słowo.

**Do Twojej decyzji albo recenzji klinicznej**
- **ort-03-116:** książka podaje dawkę zdjęcia wewnątrzustnego 1,6–9 mSv. To przestarzałe, dziś to rząd µSv. Pytanie przeniosłem na równoważnik w dniach narażenia. Inne pytania o dawki warto sprawdzić.
- **ort-03-211:** zmieniony trzon, w tym miejscu tekst OCR jest pomieszany.
- **ort-03-101:** zapis wskaźnika si:SI, w książce jest ten sam błąd.
- **ort-03-127:** w książce „Moven”, a twórca RVG to Mouyen.
- **ort-08-038:** progi z [9.4] różnią się od progów z [9.5.7].
- **ort-11-005:** pytanie ma nową treść.
- **66 pytań z faktami spoza książki** (wiersze `wiedza-ogólna`). Lista jest w raporcie.

W nocy inna sesja dodała do tematów ORT 256 pytań CEM. Nie ruszałem ich.

W projekcie jest raport `claude/RAPORT-ORTODONCJA-AUTORSKIE-UFO3.md` oraz narzędzia do ponownego użycia: `check_tresc.py` z nowymi regułami i generator SQL, który koduje średniki i apostrofy. To one zawieszały `execute_sql`. Warto przenieść te reguły do `ldek-fabryka`, bo generator pytań produkuje te wady seryjnie.

[attachment: RAPORT-ORTODONCJA-AUTORSKIE-UFO3.md]
