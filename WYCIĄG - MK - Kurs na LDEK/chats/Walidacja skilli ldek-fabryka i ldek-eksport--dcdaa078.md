# Walidacja skilli ldek-fabryka i ldek-eksport

## Human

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

## Assistant

Sprawdzam oba skille: lokalizacja, sumy kontrolne, znaczniki wersji i pełna ścieżka testowa.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

One physical copy (the /mnt path is a symlink). Now the version markers, and a look at what differs in the fabryka SKILL.md.

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `b.txt`**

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
uwaga: konwersja SBA v2.2 („Usuń/dodaj”) → statement_set; poprawiona Zasada (Valsalva)

```

_[Claude used Bash]_

Nie mogę napisać „ZGODNE”. Wszystkie skrypty i referencje mają sumy zgodne ze wzorcem, ale brakuje jednego pliku (`wzorce-ufo3.txt`), a bez niego punkt 4 nie dał się przeprowadzić tak, jak go opisałeś. Nic nie poprawiałem i nic nie trafiło do bazy.

## 1. Źródło

Na dysku jest jedna fizyczna kopia każdego skilla. Właśnie tę czytam:

- `/root/.claude/skills/synced/85800014-…_995b5add-…/ldek-fabryka/SKILL.md`
- `/root/.claude/skills/synced/85800014-…_995b5add-…/ldek-eksport/SKILL.md`

Ścieżka `/mnt/skills/plugins/ldek-*` z opisu skilli to symlink do tego samego katalogu, więc to nie jest druga kopia. Twój `find` jej nie wypisał, bo bez flagi `-L` nie wchodzi w symlinki. Starej wersji z pluginu obok nowej nie ma.

## 2. Sumy kontrolne

**ldek-fabryka**

| plik | md5 | status |
|---|---|---|
| SKILL.md | 06e9d0404f0e083ad58b36f44440d150 | **RÓŻNY** (wyjaśnienie niżej) |
| references/audyt.md | 1027df8f… | OK |
| references/dystraktory.md | e1b34e82… | OK |
| references/styl-cem.md | 7b911fb1… | OK |
| references/ufo3/STANDARD-UFO-3.0.md | b2dcb99f… | OK |
| references/ufo3/wzorce-ufo3.txt | — | **BRAK** |
| scripts/apply_plan.py | 440442d9… | OK |
| scripts/audit_batch.py | 37955d30… | OK |
| scripts/blind_review.py | e1e1c58a… | OK |
| scripts/coverage.py | bc00f7db… | OK |
| scripts/plan_batch.py | 49d0b698… | OK |
| scripts/prep_source.py | a93cad53… | OK |
| scripts/registry.py | af2d4144… | OK |
| scripts/ufo3_audit.py | cfd0cd27… | OK |
| scripts/ufo3_build.py | 73969a2c… | OK |
| scripts/ufo3_contract.py | ecb6d0f6… | OK |
| scripts/ufo3_sql.py | e838273b… | OK |
| scripts/ufo3_templates.py | 36b557f2… | OK |
| scripts/verify_source.py | 2d9ad41c… | OK |
| scripts/zest_builder.py | 36522b8d… | OK |

**ldek-eksport**: wszystkie 10 plików OK, żadnego brakującego ani nadmiarowego.

**Skąd różnica w SKILL.md fabryki.** W zainstalowanej kopii wartość `description:` we frontmatterze jest owinięta w cudzysłowy `"…"`, co daje 46 741 B zamiast 46 739 B. Kiedy zdejmę te dwa znaki, md5 wychodzi dokładnie **29ce3aa221db1ca0cd51fd26087217c5**, czyli wzorzec. Treść jest więc identyczna bajt w bajt, a cudzysłowy najpewniej dodała platforma, kiedy przepisywała YAML przy synchronizacji. Na działanie skilla nie ma to wpływu, ale formalnie suma się nie zgadza.

## 3. Znaczniki wersji

- Fabryka v4: jest `## Pakiet UFO 3.0` (linia 54) i jest `## Changelog v4 — UFO 3.0 (2026-10-09)` (linia 838). ✅
- Eksport v2: jest `### 2a. Batch UFO 3.0 — bloki wyjaśnień…` (linia 60). ✅
- Standard: jest `**Wersja:** 3.0.2 · **Data:** 2026-10-09`. ✅

## 4. Test ścieżki

Pliku `wzorce-ufo3.txt` nie ma nigdzie: ani w skillu, ani na dysku, ani w projekcie. W projekcie najbliżej jest `claude/ufo3/wzorce/poprawki-chs-ufo3.txt` z 2026-10-08, z tymi samymi trzema pytaniami (chs-10-014, chs-11-011, chs-11-027). Jego md5 to `4f2f188f…`, a nie `ee5d3d7a…`, więc to inny plik. Puściłem na nim całą ścieżkę jako zamiennik, ale **wyniki nie są miarodajne dla wzorca**:

| krok | wynik |
|---|---|
| `ufo3_templates.py --selftest` | `selftest OK` ✅ (nie zależy od pliku) |
| `ufo3_build.py build` | zbudowano 3 pozycje ✅ |
| `ufo3_audit.py` | 3 pozycje, 0 FAIL, 0 WARN ✅ |
| `validate.py --topic-id CHS-11` | 2 błędy: `chs-11-027: brak bloku WYJAŚNIENIE`, `puste wyjaśnienie` ❌ |
| `to_sql.py` | przerwany, ten sam błąd parsowania ❌ |
| `ufo3_sql.py` | przerwany, ten sam błąd ❌ |
| `grep -c 'DO $ufo_do$'` | brak `out/b.sql` |
| `audit_batch.py` (fabryka) | **2 linie z „BŁĄD”**: brak WYJAŚNIENIE w chs-11-027 oraz brak `prawda:` w PROJEKT |

Błędy wynikają ze starego pliku, nie ze skryptów. SKILL.md v4 wymaga w zestawach pola `WYJAŚNIENIE:` (jedno zdanie) i wiersza `prawda:`, a plik z 10-08 powstał przed tą regułą. Najpewniej `wzorce-ufo3.txt` to właśnie jego wersja poprawiona pod v4. Same skrypty są zgodne z sumami wzorca, więc po dograniu właściwego pliku ścieżka powinna przejść. Potwierdzić to może jednak dopiero test na nim.

## 5. Werdykt

Rozbieżności:
- **BRAK** `ldek-fabryka/references/ufo3/wzorce-ufo3.txt`. Przez to punkt 4 jest niewykonany na wzorcu, a SKILL.md fabryki odsyła do nieistniejącego pliku (linie 61, 491, 741).
- **RÓŻNY** `ldek-fabryka/SKILL.md`. Jedyna różnica to cudzysłowy wokół `description:`, które dodała platforma. Treść jest zgodna z 29ce3aa2… po ich zdjęciu.

Jeśli dogrannasz `wzorce-ufo3.txt` do skilla (albo wrzucisz go tu jako załącznik), powtórzę punkt 4 na właściwym pliku.

[attachment: b.txt]

## Human

Wgrałem nową wersję fabryki. Powtórz punkty 2 i 4 walidacji. Dla SKILL.md fabryki wzorcowe md5 po synchronizacji platformy to 06e9d0404f0e083ad58b36f44440d150 (cudzysłowy wokół description).]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie 4 aliasy prowadzą do tej samej kopii. Teraz test ścieżki na właściwym pliku wzorców.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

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
