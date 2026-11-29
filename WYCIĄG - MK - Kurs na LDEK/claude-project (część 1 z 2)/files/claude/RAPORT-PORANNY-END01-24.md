# RAPORT PORANNY — Endodoncja END-01…END-24

> Taśma zamknięta 2026-08-21. **644 pytania**, 24 rozdziały, 31 agentów turowych w 5 falach.
> Źródło: Arabska-Przedpełska B., Pawlicka H. (red.) — *Współczesna endodoncja w praktyce*, Bestom DENTOnet.pl, 2011, rozdz. 1–24, s. 10–414.
> `batch_label: e_end_2026/1` · `subject_id: ldew-endodoncja` · `product: ldew` · `track: stomatologia`

---

## 1. Co jest gotowe

| Plik | Zawartość |
|---|---|
| `END-01-24-WSZYSTKO.sql` | 644 pytania, 24 transakcje `BEGIN…COMMIT`, self-numbering ID, `ON CONFLICT (id) DO UPDATE`, `UPDATE question_count` po każdym rozdziale + jeden zbiorczy na końcu |
| `END-01-24-ARKUSZ-SLEPY.txt` | 644 pytania bez kluczy — do Twojej walidacji merytorycznej |
| `endodoncja-END-komplet.zip` | `batche-pelne/` (24 pliki źródłowe z kluczami, wyjaśnieniami i blokami `PROJEKT:` z cytatami dowodowymi), `sql-per-rozdzial/` (24 pliki SQL), `rejestr/rejestr-endodoncja.json` (644 odciski palca) |

⚠️ **Tematy `END-01`…`END-24` są już na produkcji** (seed `2026-08-20-ldew-endodoncja-topics.sql` — potwierdza to handover, który wgrałeś na starcie). Nie trzeba ich seedować; SQL wgrywa wyłącznie pytania.

---

## 2. Budżet i rozkład

Sufit gęstości = liczba słów / 110. Wzięte **57% sufitu** — dokładnie ten sam próg, który dał 99,7% w periodontologii i 100% w śluzówce.

| Temat | Pytań | Sufit | % sufitu | T-UZUP | T-ZEST | T-OCEN |
|---|---:|---:|---:|---:|---:|---:|
| END-01 | 28 | 48 | 58% | 11 | 9 | 8 |
| END-02 | 22 | 38 | 58% | 9 | 7 | 6 |
| END-03 | 4 | 7 | 57% | 2 | 1 | 1 |
| END-04 | 21 | 37 | 57% | 8 | 7 | 6 |
| END-05 | 47 | 82 | 57% | 18 | 16 | 13 |
| END-06 | 31 | 54 | 57% | 12 | 10 | 9 |
| END-07 | 28 | 48 | 58% | 11 | 9 | 8 |
| END-08 | 42 | 73 | 58% | 17 | 14 | 11 |
| END-09 | 7 | 12 | 58% | 3 | 2 | 2 |
| END-10 | 51 | 90 | 57% | 19 | 17 | 15 |
| END-11 | 14 | 25 | 56% | 5 | 5 | 4 |
| END-12 | 17 | 30 | 57% | 7 | 5 | 5 |
| END-13 | 101 | 177 | 57% | 39 | 33 | 29 |
| END-14 | 52 | 91 | 57% | 20 | 18 | 14 |
| END-15 | 29 | 51 | 57% | 11 | 10 | 8 |
| END-16 | 37 | 65 | 57% | 15 | 12 | 10 |
| END-17 | 12 | 21 | 57% | 5 | 4 | 3 |
| END-18 | 11 | 19 | 58% | 4 | 4 | 3 |
| END-19 | 15 | 26 | 58% | 6 | 5 | 4 |
| END-20 | 20 | 35 | 57% | 8 | 7 | 5 |
| END-21 | 12 | 21 | 57% | 5 | 4 | 3 |
| END-22 | 9 | 15 | 60% | 3 | 3 | 3 |
| END-23 | 16 | 28 | 57% | 6 | 5 | 5 |
| END-24 | 18 | 31 | 58% | 7 | 6 | 5 |
| **RAZEM** | **644** | **1124** | **57%** | | | |

**Rozkład kluczy:** a=142 · b=136 · c=129 · d=123 · e=114 (a 22,0% → e 17,7%).
Lekkie przechylenie w stronę początku alfabetu, mieszczące się w normie — CEM też nie rozkłada kluczy idealnie równo. Do rozważenia przy drugim passie.

**Typy:** T-UZUP 251 (39%) · T-ZEST 213 (33%) · T-OCEN 180 (28%).

---

## 3. Bramki — wszystkie zdane

| Bramka | Wynik |
|---|---|
| `audit_batch.py` | **0 błędów twardych** we wszystkich 24 rozdziałach |
| `verify_source.py` | **1114/1114 cytatów potwierdzonych, 0 rozjazdów stron** |
| `validate.py` | 24/24 „Batch technicznie gotowy do eksportu" |
| Kontrola struktury `PROJEKT:` | 644/644 bloków: 5 linii A–E, dokładnie jedna `KLUCZ`, zgodna z polem `KLUCZ:` |
| Ręczny grep na kwantyfikatory absolutne | **0** unikalnych wystąpień w pojedynczej opcji |
| Ręczny grep na regułę zero | **0** odwołań do materiału |
| Spójność T-ZEST | 213/213 — opcja-klucz zgadza się liczbowo z maską `prawda:`, **0 duplikatów zbioru** między opcjami |
| `registry.py check` | **0 kolizji** na 644 pytaniach (to potwierdza, że podział rozdziałów na agentów po zakresach stron nie wyprodukował duplikatów) |

Jedyne ostrzeżenie: w sześciu rozdziałach dzielonych między agentów (`END-05, 08, 10, 13, 14, 16`) powtarzają się maski prawdy między pytaniami T-ZEST. To artefakt scalania — każdy agent unikał kolizji w swojej części, kolizje powstały dopiero na styku. Ryzyko praktycznie zerowe: powtórzona maska nie oznacza powtórzonej litery klucza, bo kolejność opcji jest inna w każdym pytaniu.

---

## 4. Ślepa recenzja — 95,3% w pierwszym podejściu, 100% po rozstrzygnięciu

31 solverów **haiku** (model słabszy od piszącego — mocniejszy po cichu naprawia wadliwe pytanie i przepuszcza bubla). Każdy dostał DOKŁADNIE dwa pliki: swój arkusz i swój materiał.

**Wynik: 614/644 = 95,3%.** Cztery rozdziały poniżej progu STOP 90%: END-13A (58,8%), END-09 (85,7%), END-05B (87,0%), END-22 (88,9%).

Puszczono na nie **drugiego, niezależnego solvera haiku** z wymogiem uzasadnienia przy każdej odpowiedzi:

- **END-09** → 7/7. Solver 1 był po prostu niedbały.
- **END-05B** → 21/23, przy czym oba jego błędy to pytania, które solver 1 trafił. Każde pytanie ma co najmniej jednego solvera zgodnego z kluczem.
- **END-13A** → też 58,8%, ale **uzasadnienia solvera 2 cytowały strony s.105, s.142, s.151–156, s.162–168, s.170–175, s.427–432, których w tym materiale NIE MA** (rozdział 13 to s.214–260). Solverzy halucynowali lokalizacje.
- **END-22** → 8/9, ten sam sporny punkt.

**Rozstrzygnięcie 11 pytań, w których obaj solverzy rozeszli się z kluczem, przy źródle: 11 × KLUCZ OK, 0 × KLUCZ ZŁY, 0 × PYTANIE WADLIWE.**
Każdy klucz ma dosłowne pokrycie w materiale. Przykłady:

- **END13-004** — solverzy uznali stwierdzenie o kierunku pracy wiertła za prawdziwe; źródło mówi odwrotnie: *„kierując wiertło od strony dna komory w kierunku sklepienia"* [s.216].
- **END13-009** — solverzy przyjęli, że kanał opracowuje się najwięcej przy wierzchołku; źródło: *„kanał opracowuje się jak najmniej w okolicy otworu fizjologicznego, a jak najwięcej przy ujściu kanałowym"* [s.218].
- **END13-011** — solverzy przypisali metodę tradycyjną Roane'owi; źródło: *„Metoda tradycyjna została opisana przez Inglea w 1961 roku"* [s.219], a Roane 1985 to balanced forces [s.224].
- **END13-025** — trzon jest negatywny („nie należy do korzyści step-back"), a klucz to zaleta **step-down**: *„Zaletą zaś techniki »step-down« jest… zmniejszone ryzyko skrócenia długości opracowanego kanału"* [s.224].
- **END22-003** — klucz opisuje ubytek periodontologiczny: *„głęboka, szeroka, w kształcie litery V, kieszonka sięgająca do wierzchołka"* [s.386]; solverzy wybrali cechę zmiany endodontycznej z drugiej strony różnicowania.

**Wprowadzona poprawka (1 pytanie, klucz bez zmian):** w END13-025 dystraktor E przeredagowano z „niż w technice tradycyjnej" na „niż w metodzie klasycznego opracowania kanałów" — żeby synonim ze źródła był jawny. Bramki po poprawce przebiegły ponownie: 0 błędów, 192/192 cytatów.

**Wniosek: żadne pytanie nie zostało odrzucone.** 644/644 kluczy obronionych przy źródle.

---

## 5. Anomalie materiału źródłowego — 60+ zgłoszeń

Transkrypcja nie ma kontroli jakości. Agenci turowi mają obowiązek nie budować pytań na fragmentach sprzecznych z wiedzą medyczną. Najpoważniejsze:

**Błędy o rząd wielkości (stożkowatość):**
- [s.229] *„Na 1 mm długości ProFile .04 rozszerza się o 0,4 mm, ProFile .06 o 0,6 mm"* — poprawnie 0,04 i 0,06 mm. To samo na [s.169] dla pilników GT. **Sprzeczne z definicją podaną dwie strony wcześniej w tym samym rozdziale.**
- [s.227] *„stożkowatość… od wartości 0,02% do 0,10%"* — pomylona jednostka, chodzi o 2–10%.

**Medycznie fałszywe:**
- [s.234] *„Roztwór 1% niszczy wszystkie drobnoustroje w kanałach zakażonych"* — NaOCl nie eliminuje wszystkich drobnoustrojów (m.in. *E. faecalis* w biofilmie), a zdanie przeczy dalszemu akapitowi.
- [s.238] *„Chlorheksydyna… zmienia ich pole magnetyczne"* — chodzi o ładunek elektryczny powierzchni.
- [s.398] osteoblastom przypisano niszczenie powierzchni korzenia — to funkcja osteoklastów, sprzeczne z sąsiednim zdaniem.
- [s.25 rozdz. 1] funkcję resorpcyjną ozębnej przypisano osteoblastom zamiast osteoklastom.
- [s.44] IL-13 wymieniona jako cytokina prozapalna (to cytokina Th2) — prawdopodobnie uszkodzony OCR zapisu „IL-1β".
- [s.145] *„niewielką ilość – około 3–4 ml"* przy wkłuciu do kanału przysiecznego — ponad dwie karpule pod błonę śluzową podniebienia; realnie 0,3–0,4 ml, zgubiony przecinek.
- [s.142] chlorheksydyna 0,02% do odkażania błony śluzowej — o rząd wielkości za mało (standard 0,2%).
- [s.129] *„U 9 na 20 osób myśl o dentyście wywołuje panikę"* (45%) — dentofobia to ok. 3–5%.
- [s.293] *„Nadwrażliwość pojawia się zawsze, gdy co najmniej 14 kanalików zębinowych zostanie otwarta"* — bez sensu liczbowo i gramatycznie.

**Sprzeczności wewnętrzne:** stężenie EDTA raz 15%, raz 15–17%, raz 17% (rozdz. 13); wskazania Ultrafilu na [s.286] („zarówno szerokie, wąskie i zakrzywione") kontra lista wad na tej samej stronie („tylko do kanałów szerokich"); H₂O₂ z NaOCl polecane na [s.235] i odradzane na [s.242]; szkło-jonomer jako bariera raz odradzany, raz zalecany (rozdz. 19); „najłagodniejsza postać" użyte dwa razy o różnych jednostkach (rozdz. 5).

**Przestarzałe wobec dzisiejszej wiedzy** (zostawione świadomie, bo to treść podręcznikowa, ale bez budowania na nich kluczy zalecających): schematy antybiotykoterapii i lista wskazań do profilaktyki zapalenia wsierdzia [s.300–301] — znacznie szersza niż obowiązujące wytyczne; pochodne fenolu, formaldehyd i pasty poliantybiotykowe jako wkładki dokanałowe [s.245–247]; amalgamat do zamykania perforacji.

**Nie znaleziono niczego rangi przypadku „Metaamfetamina" z PER-08** — czyli zmyślonej podsekcji odwrotnej do prawdy. Ten podręcznik jest wyraźnie lepiej przepisany niż transkrypcja periodontologii.

---

## 6. Czego w materiale NIE MA — agenci nie zmyślali

Kilka zagadnień, które wpisałem agentom jako „rdzeń egzaminacyjny", w tym podręczniku po prostu nie występuje. Agenci to zgłosili zamiast dopisywać wiedzę spoza źródła:

- **END-09**: brak powiększeń ×2,5/×3,5/×16/×25, kątów deklinacji lup, odległości roboczych i głębi ostrości w liczbach.
- **END-11**: brak numerów klamer (8A, 12A, W8A), grubości płatków w mm i średnic otworów.
- **END-12**: **nie ma metody Bregmana** — są tylko metoda dodawania Ingle'a i Nicholsa oraz metoda proporcji.
- **END-17**: brak podziału perforacji na nad-/poddziąsłowe i w furkacji, brak stopnia, schodka, transportacji, rozedmy podskórnej i wypadku z podchlorynem.
- **END-18**: brak odsetków powodzenia reendo i czasów działania rozpuszczalników.
- **END-21**: brak proporcji długości wkładu do długości korzenia (jest tylko „przynajmniej długość korony klinicznej" i „nie mniej niż 4–5 mm od wierzchołka") oraz wysokości ferrule.
- **END-24**: brak kąta ścięcia wierzchołka w stopniach (jest „prostopadle lub z nieznacznym zukośnieniem przedsionkowym").
- **END-22**: materiał używa terminu „kanały komorowo-ozębnowe", nie „miazgowo-ozębnowe"; brak kanalików zębinowych jako drogi komunikacji.

To są **luki podręcznika, nie luki batcha.** Jeśli LDEW pyta o te rzeczy, trzeba je dołożyć z innego źródła.

---

## 7. Bugi skryptów — potwierdzone w tej turze

**Naprawiony w materiale (nie w skrypcie):**
1. **`rozbroj_material.py` nie rozbrajał nagłówków głębszych niż 3-poziomowe** (`5.1.4.1. Tytuł`). `verify_source.load_source` brał je za numer strony i nadpisywał ostatni `[s.NNN]`. Efekt: 34 fałszywe „rozjazdy stron" w fali 1. Po rozszerzeniu wzorca na `^\d+(\.\d+){1,5}\.\s` i przepuszczeniu przez wszystkie 24 pliki (127 nagłówków) **wszystkie fałszywe rozjazdy zniknęły, a fala 1 zwalidowała się wstecznie na 208/208 cytatów.** Poprawka do wpisania do `narzedzia/rozbroj_material.py` na stałe.
   Resztka: rozbrojenie nie obejmuje wierszy **spisu treści**, więc `coverage.py` produkuje fantomowe „podrozdziały" o zerowym pokryciu. Nieszkodliwe dla cytatów — psuje tylko procenty `coverage.py`.

**Nowe, zgłoszone, nienaprawione:**
2. **`audit_batch.py::check_design` nie sprawdza obecności linii `X: KLUCZ` w bloku PROJEKT** — pętla pomija literę klucza (`if letter == key: continue`), więc pytanie z tylko czterema liniami A–E przechodzi audyt bez śladu. Złapali to ręcznie agenci END-22 (1 pytanie) i END-23 (4 pytania). **Moja kontrola zbiorcza potwierdza, że w finalnych plikach wszystkie 644 bloki są kompletne** — ale bramka tego nie chroni.
3. **`audit_batch.py::count_sentences`** maskuje kropkę po liczebniku (`(?<=\d)\.(?=\s)`) i przez to zjada kropkę kończącą zdanie, które kończy się liczbą. Wyjaśnienie o czterech zdaniach kończących się „…rozmiarem 20." liczy jako dwa. W przedmiocie tak liczbowym jak endodoncja trafia to na wielu agentów — obejście: kończyć zdania słowem.
4. **`audit_batch.py::check_truth_declaration`** traktuje słowo **„zestaw"** jako wykręt niezależnie od kontekstu. Blokowało dosłowne cytaty ze źródła: „zestaw Masseranna" (END-18), „Zestaw ten składa się z narzędzi…" (END-14B).
5. **`audit_batch.py`** mierzy długość opcji raz w słowach, raz w znakach, a komunikat nie mówi, która metryka zadziałała.
6. **`zest_builder.py` — strumień losowy zależy od CAŁEGO łańcucha `--masks`,** nie od pojedynczego slotu. Potwierdziło to niezależnie **dwunastu** agentów. Skutek praktyczny: nie da się punktowo poprawić jednej maski — trzeba dobierać cały łańcuch przed napisaniem pierwszego pytania T-ZEST. Kilku agentów musiało przeszukać setki permutacji (END-14A: 1584).
7. **`zest_builder.py` nie kontroluje saturacji pozycji.** Łańcuch przechodzący bramkę opcji potrafi umieścić tę samą pozycję wśród prawdziwych w 7 z 9 pytań, co `audit_batch.py` zgłasza jako BŁĄD. Wykrywane dopiero po napisaniu pytań. Generator powinien odrzucać takie łańcuchy sam.
8. **Arytmetyczna sprzeczność przy dużych N:** przy 11 slotach T-ZEST reguła „każda pozycja 1–5 prawdziwa w ≥2 pytaniach i żadna w większości" wymusza niemal wyłącznie maski dwuelementowe — a przy nich generator masowo produkuje „żadne z wymienionych".
9. **`check_absolutes` dla polskich znaków** — potwierdzony po raz kolejny (`normalize()` zdejmuje ogonki z tekstu, wzorzec ich nie zdejmuje). Działają tylko „zawsze", „nigdy", „jedynie", „wszystk*". Wyjątek: agent END-12 zaobserwował trafienie na „wszystkich" — bo ta forma nie ma diakrytyków.
10. **`coverage.py`** liczy strony wyłącznie z wierszy `dowód:`, ignorując `fałsz:`, i zawsze dla całego pliku materiału. Przy pracy na części rozdziału jego procent jest strukturalnie nieosiągalny. **Nie gonić za jego liczbami.**
11. **Kolizja środowiskowa:** katalog scratchpad jest współdzielony między agentami tej samej fali — agent END-14A miał nadpisany plik pomocniczy `q.py` przez innego agenta. Pliki robocze nazywać z prefiksem rozdziału.

---

## 8. Co dalej

1. **Twoja walidacja merytoryczna** na `END-01-24-ARKUSZ-SLEPY.txt`. To jedyny krok, którego nie da się zautomatyzować.
2. Po walidacji: wgranie `END-01-24-WSZYSTKO.sql` na produkcję. SQL jest idempotentny (`ON CONFLICT DO UPDATE`), więc powtórne wgranie nie duplikuje.
3. Kasowanie arkusza z Projektu po walidacji — odtwarza się jedną komendą `blind_review.py sheet`.
4. **Drugi pass** (opcjonalny): sufit dopuszcza jeszcze 480 pytań (644 z 1124). Celować w kategorie, które systematycznie wypadają: dane liczbowe i epidemiologiczne, listy leków, druga połowa protokołów, klasyfikacje „administracyjne", leczenie poza lekiem I rzutu. W endodoncji doszłaby jeszcze jedna kategoria: **parametry maszynowe** (obroty, momenty, limity użyć), które agenci konsekwentnie wypisywali w „faktach nietkniętych".
5. **Poprawka `rozbroj_material.py`** — wzorzec `^\d+(\.\d+){1,5}\.\s` zamiast `^\d+\.\d+(\.\d+)?\.\s`, plus objęcie wierszy spisu treści.

---

## 9. Stan banku po tej turze

| Przedmiot | Tematy | Pytań | Walidacja człowieka |
|---|---|---:|---|
| Periodontologia | PER-01…16 | 383 | 99,7% |
| Choroby błony śluzowej | SLU-01…14 | 232 | 100% |
| **Endodoncja** | **END-01…24** | **644** | **czeka na Ciebie** |
| Zachowawcza (starsze) | ZAC-10, 15, 16, 17 | — | — |

**Razem: 1259 pytań w trzech zamkniętych przedmiotach.**
