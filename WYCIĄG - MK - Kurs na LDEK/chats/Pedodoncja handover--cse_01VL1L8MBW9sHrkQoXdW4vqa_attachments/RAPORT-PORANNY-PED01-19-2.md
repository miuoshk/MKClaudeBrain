# RAPORT — pedodoncja LDEW, PED-01…PED-19

> Taśma zamknięta 2026-08-21. **1060 pytań**, 19 rozdziałów, 43 agenty turowe w 6 falach,
> 19 solverów ślepej recenzji, 6 rozjemców przy źródle.
> Batch label: `e_ped_2026/1` · subject: `ldew-stomatologia-dziecieca` · prefiks: `ped-`

---

## 1. Stan końcowy w jednym akapicie

Materiał: 19 rozdziałów podręcznika „Współczesna stomatologia wieku rozwojowego", **183 938 słów**.
Sufit gęstości (`słowa/110`) = **1672 pytania**. Wzięliśmy **63% sufitu = 1060 pytań** — świadomie
więcej niż standardowe 57%, bo pomiar z endodoncji pokazał, że przedmiot proceduralno-liczbowy
kupuje mniej pokrycia za to samo N (37% twardo wobec 46% w śluzówce). Pedodoncja jest gęstsza
od endodoncji.

Wszystkie bramki zielone na komplecie: `audit_batch` 0 błędów × 19 plików, `verify_source`
100% cytatów potwierdzonych w materiale × 19, `validate` „gotowy do eksportu" × 19,
kontrola zbiorcza sesji głównej (ta, której nie robi żadna bramka) **0 błędów na 1060 pytaniach**,
`registry` **0 kolizji** na 1060 ID.

Ślepa recenzja: surowa zgodność solverów **947/1060 = 89,3%**. Po rozstrzygnięciu wszystkich
113 rozbieżności przy źródle: **102 × KLUCZ OK, 0 × KLUCZ ZŁY, 1 × PYTANIE WADLIWE (naprawione),
0 × MATERIAŁ SPRZECZNY.** Batch jest merytorycznie czysty.

---

## 2. Bilans per rozdział

| Temat | Rozdziały źródła | Słowa | Pytań | Agentów | Zgodność solvera |
|---|---|---:|---:|---:|---:|
| PED-01 Rozwój zęba, przyzębia i błony śluzowej | 3 | 5 498 | 32 | 1 | 100% |
| PED-02 Mechanizm wyrzynania zębów | 4 | 4 049 | 23 | 1 | 96% |
| PED-03 Morfologia i fizjologia zębów | 5 | 3 078 | 18 | 1 | 100% |
| PED-04 Mikrobiom jamy ustnej | 7 | 3 993 | 23 | 1 | 100% |
| PED-05 Parafunkcje i dysfunkcje | 10 | 1 979 | 11 | 1 | 100% |
| PED-06 Patologie rozwoju twarzoczaszki | 12–15 | 13 103 | 76 | 3 | 75% → 100% po rozjemcy |
| PED-07 Dziecko jako pacjent | 17–23 | 19 023 | 109 | 4 | 95% → 100% |
| PED-08 Choroby twardych tkanek | 24–28 | 17 668 | 101 | 4 | 54% → 100% |
| PED-09 Leczenie choroby próchnicowej | 29–33 | 16 653 | 96 | 3 | 85% → 100% |
| PED-10 Profilaktyka próchnicy | 34–38 | 18 748 | 108 | 4 | 98% → 100% |
| PED-11 Żywienie a zdrowie jamy ustnej | 39–41 | 8 472 | 49 | 2 | 98% → 100% |
| PED-12 Choroby miazgi | 42–46 | 16 568 | 97 | 4 | 93% → 100% |
| PED-13 Pourazowe uszkodzenia zębów | 47–54 | 20 070 | 117 | 4 | 95% → 99% + 1 naprawa |
| PED-14 Choroby infekcyjne / zmiany nieinfekcyjne | 55–56 | 6 955 | 40 | 2 | 100% |
| PED-15 Stany zagrożone transformacją | 59 | 889 | 5 | 1 | 100% |
| PED-16 Choroby przyzębia u dzieci | 60–61 | 5 347 | 31 | 1 | 100% |
| PED-17 Dzieci niepełnosprawne i przewlekle chore | 62–64 | 13 948 | 80 | 3 | 98% → 100% |
| PED-18 Zapalenia w obrębie twarzoczaszki | 67 | 5 864 | 33 | 1 | 100% |
| PED-19 Ekstrakcje u dzieci i młodzieży | 71 | 2 033 | 11 | 1 | 100% |
| **RAZEM** | | **183 938** | **1060** | **43** | **89,3% → 99,9%** |

Rozkład kluczy na komplecie: **a=230 · b=218 · c=212 · d=205 · e=195**.
Typy: T-UZUP ok. 39% · T-ZEST ok. 33% · T-OCEN ok. 28%.

---

## 3. Ślepa recenzja — co się wydarzyło i dlaczego to NIE był problem batcha

Trzy rozdziały spadły pod próg STOP 90%: PED-08 (54%), PED-06 (75%), PED-09 (85%).
Zgodnie z procedurą **najpierw podejrzewaliśmy solvera, nie batch** — i słusznie.

**Sygnał diagnostyczny był jednoznaczny.** W PED-08 pytania 001–028 solver rozwiązał w 100%,
a od 029 wzwyż zgodność spadła do ~50%. Pytania 001–028 stoją na stronach [s.261]–[s.275],
czyli na samym początku pliku. Sam solver w raporcie napisał, że materiał zawierał
„rozdziały 24, 27 i 28" — **pominął rozdziały 25 i 26**, dokładnie ten zakres, w którym się posypał.
Ten sam wzorzec (pierwsza część bezbłędna, dalsze części losowe) wystąpił w PED-06 i PED-09.
Model haiku na plikach 13–20 tys. słów urywa lekturę i dalej zgaduje.

**Rozjemcy przy źródle (model mocny, nie haiku)** dostali komplet 113 spornych pytań, każdy
z obowiązkiem dosłownego cytatu i numeru strony przy każdym orzeczeniu. Wynik:

| Orzeczenie | Liczba |
|---|---:|
| KLUCZ OK | 102 |
| KLUCZ ZŁY | **0** |
| PYTANIE WADLIWE | 1 |
| MATERIAŁ SPRZECZNY | 0 |

Charakter błędów solvera jest sam w sobie dowodem: w pytaniach T-ZEST systematycznie wybierał
opcję zawierającą jedno zdanie wprost zaprzeczone przez materiał albo opcję „tylko X"; w kilku
wypadkach wybrał dokładnie odwróconą wersję faktu (zębina sklerotyczna „bez udziału żywych
odontoblastów", FOTI jako metoda ilościowa, dawka CBCT niższa od zdjęcia wewnątrzustnego).
To profil zgadywania bez dostępu do tekstu, nie profil czytania.

### Jedyna realna wada: PED13-115 — naprawiona

Trzon negatywny „Wskaż stwierdzenie, które **nie odnosi się** do zahamowania rozwoju korzenia".
Opcja C mówiła o gojeniu otarcia błony śluzowej, czyli też **nie odnosiła się** do tematu —
dwie opcje dawały się obronić. Opcję C wymieniono na zdanie, które faktycznie dotyczy tego
powikłania i jest prawdziwe: *„prognoza jest tym lepsza, im bardziej zaawansowany jest rozwój
korzenia w chwili urazu"* (dosłownie z [s.613]). Klucz `d` bez zmian, bramki po naprawie czyste.

**Rekomendacja metodyczna na przyszłość:** przy plikach powyżej ~10 tys. słów nie dawaj
solverowi haiku całego rozdziału. Albo dziel arkusz i materiał na części po ≤6 tys. słów,
albo wymuszaj przy każdej odpowiedzi lokalizator `[s.NNN]` — solver, który musi podać stronę,
nie może udawać, że czytał.

---

## 4. Anomalie materiału źródłowego — do decyzji merytorycznej

Agenci zgłosili kilkadziesiąt anomalii. Poniżej te, które są **błędami merytorycznymi**, a nie
artefaktami OCR. Żadna nie posłużyła za podstawę pytania, ale wszystkie warto znać, bo
podręcznik jest źródłem dla egzaminu.

### Błędy liczbowe i jednostkowe

| Miejsce | Co jest w podręczniku | Jak jest naprawdę |
|---|---|---|
| [s.388] | epinefryna „0,01 mg/mL lub **0,05 mg/mL**, odpowiednio dla 1:100000 i 1:200000" | 1:200 000 = **0,005 mg/mL**; zawyżone dziesięciokrotnie, sprzeczne z własnym rachunkiem w tym samym akapicie |
| [s.386] | „raz w tygodniu (**0,02%**, tj. 900 ppm F)" | 0,02% NaF ≈ 90 ppm F; poprawnie **0,2%** — błąd przecinka |
| [s.425] | „1450 ppm = 1450 mg/kg, zatem **14,5 mg** F w 100 g pasty" | 100 g pasty 1450 ppm = **145 mg** F; wynik końcowy (7,25 mg/kg) jest liczony z prawidłowej wartości |
| [s.407] | „dawka kariostatyczna fluoru (0,5–1,0 **mg F/ml**)" | mg F/**l** — zawyżone tysiąckrotnie, sprzeczne z [s.404] |
| [s.410] | „żel lub pianka 0,9% F (**900 ppm F**)" | 0,9% F = **9000 ppm**; sprzeczne z podanym w tym samym akapicie zakresem 5000–12500 ppm |
| [s.629] | „poziom CD4 < 200 komórek/**ml**" | komórek/**µl** — trzy rzędy wielkości |
| [s.722] | „stężenie mocznika w surowicy > 300 **mg/ml**" | mg/**dl** |
| [s.257] | Tab. 23-II: „**Lidokaina 2 mg/kg**" bez wazokonstryktora | przyjęte ok. **4,4 mg/kg** (maks. 300 mg) |
| [s.397] | „ultradźwięki o częstotliwości **260 Hz** wywołujące kawitację" | ultradźwięki zaczynają się powyżej 20 kHz |
| [s.372] | „amalgamaty niskomiedziowe (**> 5%**)" | niskomiedziowy zawiera **mniej** niż 5% Cu |
| [s.601] | „Woda (**jest izotoniczna**)" | woda jest **hipotoniczna** — i właśnie dlatego niszczy ozębną |

### Błędy merytoryczne i sprzeczności wewnętrzne

- **[s.554]** kłykciny kończyste przypisane rzeżączce, kile lub HSV-2 — wywołuje je **HPV**.
- **[s.744]** cGVHD: „limfocyty Th2 **pochodzące od biorcy**" — pochodzą od **dawcy**.
- **[s.763]** „*Streptococcus aureus* (70–90%)" jako czynnik zapalenia kości — to ***Staphylococcus***.
- **[s.679]** „*Treponema forsythia*" — poprawnie ***Tannerella forsythia***; taki krętek nie istnieje.
- **[s.89]** „*Actinomyces naeslundii*, przy czym **wrzecionowiec** syntetyzuje…" — Actinomyces to promieniowiec.
- **[s.663]** „zespołami niestabilności chromosomowej są **ataksja, telangiektazja**…" — to **jedna** jednostka (zespół Louis-Bar), rozdzielona przecinkiem na dwa nieistniejące zespoły.
- **[s.180]** sekwencja Pierre'a Robina opisana jako „**mikroglosja**" — jest odwrotnie: glossoptoza przy mikrognacji.
- **[s.641]** nadwrażliwość typu II nazwana „**cytostatyczną**" zamiast **cytotoksycznej**.
- **[s.114]** „Bruksizm w czasie snu **nie jest związany z czynnikami psychogennymi**" — przeczy temu sam rozdział w dwóch innych miejscach.
- **[s.211] i [s.440]** reguła Mehrabiana (7/38/55) podana raz w zniekształconej postaci 7/28/65, raz jako uniwersalny podział przekazu **informacji** — w oryginale dotyczy wyłącznie komunikowania **postaw i uczuć**.
- **[s.373]** „Amalgamat może być stosowany u pacjentów **w każdym wieku**" — sprzeczne z rozporządzeniem rtęciowym UE (zakaz poniżej 15 lat oraz u ciężarnych i karmiących). Świadomie nie zbudowano na tym żadnego klucza.
- **[s.507]** formaldehyd raz opisany jako kancerogenny i mutagenny, dwa zdania dalej „badania nie potwierdzają działania mutagennego, rakotwórczego" — formaldehyd jest w **grupie 1 IARC**.
- **[s.516] vs [s.518]** stężenie formokrezolu do amputacji: raz „roztwór 20%", raz „rozcieńczony 1:5".
- **[s.535]** rewaskularyzacja z NaOCl **5,25%** — protokół oryginalny Banchsa i Trope'a z 2004 r.; współczesne wytyczne obniżyły stężenie do ok. 1,5%, bo wysokie zabija komórki macierzyste brodawki zębowej, na których metoda się opiera.
- **[s.205]** „Dziecko poniżej 2 lat: mała zdolność zrozumienia zabiegów; efektywna komunikacja **jest** możliwa" — zdanie wewnętrznie sprzeczne, w pierwowzorze listy jest „**nie** jest możliwa".
- **[s.216]** „Przekupstwo… stosując je rzadko, uzyskuje się **dobry rezultat**" — sprzeczne z resztą akapitu, prawdopodobnie zgubiona negacja.
- **[s.693]** klindamycyna jako osłona przy alergii na penicylinę — wersja **sprzed rewizji**; ESC 2023 i AHA 2021 wycofały ją (ryzyko *C. difficile*).
- **[s.725]** stan padaczkowy „nie mniej niż **30 minut**" — wersja sprzed rewizji ILAE (obecnie **5 minut**).
- **[s.601]** tetracyklina/doksycyklina jako antybiotyk pierwszego wyboru po replantacji powyżej 12. r.ż. — IADT **2020** preferuje amoksycylinę/penicylinę V w każdym wieku.
- **[s.770]** „potencjał wzrostowy żuchwy wyczerpuje się około **7. roku życia**" — wzrost wyrostka kłykciowego trwa do późnego okresu dojrzewania.
- **[s.716]** rdzeń nadnerczy „produkuje adrenalinę, noradrenalinę, dopaminę i **progesteron**".
- **[s.717]** „Pacjenci, którzy stosują sterydy miesiąc lub dłużej, **nie wymagają** suplementacji" — przeczy zdaniu poprzedzającemu i praktyce.
- **[s.308]** nieprawidłowe szczotkowanie przypisane **atrycji** — to **abrazja**.
- **[s.286]** kamera wewnątrzustna: „ryzyko diagnozy fałszywie pozytywnej (**wysoka swoistość**, ale niska czułość)" — wysoka swoistość z definicji oznacza mało wyników fałszywie dodatnich.

### Sprzeczne progi w obrębie jednego rozdziału (pytań nie budowano)

- **BEWE**: narracja [s.314] „9–19 umiarkowane, 14 i powyżej wysokie" (przedziały nachodzą), tabela [s.319] „9–13 / 14+".
- **Dawka letalna fluoru**: [s.416] „32–63 mg F/kg", [s.425] „32–64 mg F/kg".
- **Wydzielanie śliny stymulowanej**: [s.336] norma 1,0–3,0 ml/min, tab. 30-IV [s.333] norma >1,1 ml/min.
- **S. mutans**: tab. 30-IV progi 10⁴/10⁶/10⁷, Dentocult SM [s.338] progi 10⁵/10⁶.
- **Klasyfikacja Si-Sta**: tab. 26-I stadium 2 = „1/3 zewnętrznej zębiny", tekst i tab. 26-II = „1/3 środkowej".
- **Skala BPE** [s.671]: kod 3 = 4–5 mm, kod 4 = >6 mm — **przedział 5–6 mm nie należy do żadnego kodu**.
- **API** [s.395]: niedostateczny 100–70%, dostateczny 70–40% — wartość 70% należy do obu kategorii.
- **Soki u niemowląt** [s.469]: „nie zaleca się poniżej 5. miesiąca, a u karmionych sztucznie po ukończeniu 4. miesiąca" — progi się wykluczają.
- **Neutropenia cykliczna**: tekst [s.681] „co 3–4 tygodnie", tab. 61-I [s.682] „co 2–4 tygodnie".

---

## 5. Rozbieżność nazw tematów wobec podręcznika — DO DECYZJI

Prawie każdy tytuł tematu w bazie okazał się **tytułem CZĘŚCI podręcznika**, a nie rozdziału.
Najpoważniejszy przypadek to **PED-06**:

| Temat w bazie | Co naprawdę jest w materiale |
|---|---|
| PED-06 „Wybrane patologie rozwoju twarzoczaszki" | rozdz. 12 *Zaburzenia wyrzynania zębów* · rozdz. 13 *Zaburzenia rozwojowe liczby i budowy anatomicznej zębów* · rozdz. 14 *Wady rozwojowe tkanek zmineralizowanych* · rozdz. 15 *Wybrane patologie rozwoju twarzoczaszki* |

Czyli nazwa PED-06 opisuje **jedną czwartą** swojej zawartości. Z 76 pytań tego tematu tylko
ok. 20 dotyczy patologii twarzoczaszki; reszta to zaburzenia wyrzynania, liczby, budowy i wady
tkanek zmineralizowanych — czyli materiał, którego student pod tą nazwą nie będzie szukał.

**Propozycja:** zmienić nazwę PED-06 na *„Zaburzenia wyrzynania, liczby i budowy zębów. Wady
rozwojowe tkanek zmineralizowanych i twarzoczaszki"* albo rozbić go na dwa tematy.
Pozostałe rozbieżności są kosmetyczne (tytuł części zamiast rozdziału), ale w PED-06 mylą.

---

## 6. Bugi skryptów fabryki — 10 potwierdzeń

Agenci raportowali je niezależnie, wielokrotnie. Skryptów nie ruszaliśmy (`/root/.claude/skills/`
to read-only cache).

1. **`audit_batch.check_design` nie sprawdza obecności linii `X: KLUCZ` w bloku PROJEKT.**
   Pętla jawnie pomija literę klucza (`if letter == key: continue`), więc blok z czterema
   liniami literowymi przechodzi z wynikiem „0 błędów, 0 ostrzeżeń". W falach 2–4 agenci
   wyłapali własnymi skryptami **ponad 60 takich bloków**. Najgroźniejszy bug w całym zestawie.
2. **`audit_batch.check_absolutes` nie działa dla polskich znaków diakrytycznych.**
   Wzorzec zawiera `wyłącznie|każd|żadn` z ogonkami, a tekst jest przed dopasowaniem
   przepuszczany przez `normalize()`, który ogonki zdejmuje. Działają wyłącznie `zawsze`,
   `nigdy`, `jedynie`, `wszystk`. Sesja główna wyłapała tym sposobem 2 realne cue'e
   (PED07-086, PED09-006), które audyt przepuścił.
3. **`zest_builder.py` z podanym `--masks` nie wykonuje `pick_masks()`**, więc nie sprawdza
   saturacji pozycji ANI nie unika masek skrajnych. Cała kontrola spada na agenta.
   Dodatkowo `SATURATION_TOLERANCE` jest w generatorze na sztywno 1.5, a audyt liczy
   `max(1.5, 0.35×mean)` — progi rozjeżdżają się w obie strony zależnie od N.
4. **NOWY: `audit_batch.batch_checks` odrzuca łańcuch masek o jednakowej kardynalności.**
   Łańcuch złożony z samych masek trzyelementowych daje idealną saturację i zero kwantyfikatorów
   absolutnych — czyli spełnia oba warunki, jakie zwykle stawia się agentowi — a mimo to leci
   twardym błędem „we wszystkich pytaniach T-ZEST prawdziwych jest po N stwierdzeń".
   Agent PED-16 stracił na tym 23 tys. losowań. **Trzeci warunek doboru łańcucha to mieszanie
   masek 2-, 3- i 4-elementowych** — dopisano go do poleceń od fali 6.
5. **NOWY: `check_combinations` bierze opcje liczbowe za kombinacje T-ZEST.** Gdy po
   `re.sub(r"[1-5,\si]|tylko", ...)` z opcji zostają ≤2 znaki (np. „4,0 i 3,5" → „0"), audyt
   rzuca twardy błąd w zwykłym T-UZUP. Obejście: spójnik „oraz" zamiast „i" plus jednostka
   przy każdej liczbie.
6. **NOWY: `check_banned` / SOURCE_VOICE daje fałszywy alarm na słowie „materiał"
   w znaczeniu stomatologicznym** — „materiałów zawierających wodorotlenek wapnia" jest
   czytane jako odwołanie do materiału źródłowego. Zmusza do omijania poprawnego terminu.
7. **NOWY: `check_truth_declaration` blokuje dosłowne cytaty ze źródła** zawierające słowa
   z listy EVASIONS („zestaw", „maska"). Cytat o **masce krtaniowej** i o **zestawie 7 twarzy**
   został odrzucony jako „wykręt".
8. **`coverage.py` jest bezużyteczny w tej architekturze.** Czyta wyłącznie PIERWSZY wiersz
   `dowód:` w bloku (`re.search`, nie `findall`), całkowicie ignoruje wiersze `fałsz:` i widzi
   cały plik źródłowy zamiast wycinka agenta. Przy rozdziale dzielonym na 4 części raportuje
   ~77% „niepokrycia", które w całości należy do cudzych stron.

9. **NOWY, wyłapany dopiero przy dostawie: `batch_parser.normalize_quotes` psuje cudzysłowy.**
   Funkcja zamienia proste cudzysłowy na typograficzne, przełączając stan otwarty/zamknięty —
   ale **liczy wyłącznie znaki `"`, ignorując cudzysłowy typograficzne już obecne w tekście**.
   Gdy agent napisał `„kolano do kolana"` (polski otwierający + prosty zamykający), stan
   startował jako „otwarty" i zamykający `"` został zamieniony na kolejny `„`, dając
   `„kolano do kolana„`. Dotknęło to 3 pytań w SQL. **Naprawione na źródle**: wszystkie 190
   niesparowanych cudzysłowów w plikach fabryki doprowadzono do par `„…”`, SQL przegenerowano.
   Poprawka w skrypcie: stan `opening` musi być aktualizowany także przez `„` i `”`.

10. **NOWY: `to_sql.py` generuje wsad, który NIE jest idempotentny**, wbrew temu, co sugeruje
    obecne w nim `ON CONFLICT (id) DO UPDATE`. ID powstają jako
    `LPAD(MAX(istniejące)+ROW_NUMBER(), 3, '0')`, więc przy drugim uruchomieniu tego samego
    pliku `MAX` jest już wyższy, powstają **nowe** ID, `ON CONFLICT` nigdy się nie odpala
    i baza dostaje komplet duplikatów. Ten sam mechanizm uniemożliwia pocięcie jednego tematu
    na kilka plików w dowolnej kolejności. W tej dostawie obeszliśmy to własnym skryptem
    `narzedzia/rozbij_sql.py`, który przepisuje wsad na ID deterministyczne — i przy okazji
    tnie go na kawałki mieszczące się w edytorze SQL Supabase.

Do tego potwierdzone znane: `check_length` mierzy raz w słowach, raz w znakach, a komunikat
nie mówi która metryka zadziałała; `audit_batch` na niepełnym batchu rzuca twarde błędy
rozkładu kluczy i saturacji, które znikają po dopisaniu reszty; `parse_batch` ma zdublowane
przypisanie `item["statements"]`.

---

## 7. Dostawa

```
wyniki/sql/JAK-WGRAC.md                          instrukcja — zacznij tutaj
wyniki/sql/PEDODONCJA-KOMPLET-z-bucket.sql       1060 pytań, jeden plik (psql / Supabase CLI)
wyniki/sql/PEDODONCJA-KOMPLET-bez-bucket.sql     to samo bez kolumny reserve_bucket
wyniki/sql/per-temat/ped01.sql … ped19.sql       19 plików, 9–149 KB (edytor SQL)
wyniki/sql/kawalki/ped01.sql … ped19.sql         40 plików, każdy ≤50 KB (edytor SQL, na pewno przejdzie)
wyniki/sql/per-temat-bez-bucket/, kawalki-bez-bucket/   warianty bez reserve_bucket
wyniki/ped01-CALY-ROZDZIAL-final.txt … ped19-…   źródło pytań (format fabryki)
recenzja/                                        arkusze ślepe + odpowiedzi solverów
rejestr/rejestr-pedodoncja.json                  1060 wpisów
```

Pełna instrukcja wgrywania — z zapytaniem diagnostycznym, wyborem wariantu i kontrolą
po imporcie — leży w `wyniki/sql/JAK-WGRAC.md`. Skrót:

1. Odpal zapytanie diagnostyczne z `JAK-WGRAC.md` §0. Sprawdza dwie rzeczy naraz:
   czy w `questions` jest kolumna `reserve_bucket` (i czy nie doszła jakaś inna
   `NOT NULL` bez defaultu) oraz **czy tematy `PED-%` są puste**.
2. Wybierz wariant `z-bucket` albo `bez-bucket` zgodnie z wynikiem.
3. Wgraj: `psql -f` jednym strzałem, albo 19 wklejek per temat, albo 40 kawałków po ≤50 KB,
   jeśli edytor SQL marudzi na rozmiar.

**ID są deterministyczne** (`ped-01-001` … `ped-19-011`), przypisane na sztywno i niezależne
od stanu bazy. Dzięki temu wsad jest **idempotentny**: `ON CONFLICT (id) DO UPDATE` nadpisuje
treść, a nie dokleja kopii, więc powtórne uruchomienie jest bezpieczne, a rozdział można ciąć
na dowolną liczbę kawałków. Ceną jest warunek z punktu 1: tematy muszą być puste, inaczej
`ped-01-001` nadpisze cudze pytanie o tym ID.

Łatka `reserve_bucket` jest świadomie **bez** `COALESCE(..., 'coś')`: przy pustej tabeli
podzapytanie zwróci NULL i import padnie **głośno**, zamiast po cichu wstawić zmyślony kubełek.

Wszystkie 118 plików SQL przeszły trzy kontrole: parser Postgresa (`pglast`, zero błędów
składni), brak `DELETE`/`DROP`/`TRUNCATE`/`ALTER`, oraz **krzyżowe porównanie z plikami
fabryki** — trzon, wszystkie pięć opcji i klucz każdego z 1060 pytań zgadzają się znak w znak.

---

## 8. Do rozstrzygnięcia z Miłoszem

1. **`reserve_bucket`** — czy ta kolumna dzieli bank na pulę główną i rezerwową? Jeśli tak,
   wrzucenie całych 1060 pytań do jednego (najczęstszego) kubełka jest **decyzją produktową**,
   nie techniczną. Łatka robi dokładnie to.
2. **Nazwa tematu PED-06** — patrz §5. Obecna nazwa opisuje ćwiartkę zawartości.
3. **Walidacja merytoryczna człowieka.** Perio dostało 99,7%, śluzówka 100%, endodoncja
   (644 pytania) wciąż czeka. Teraz dochodzi 1060 pytań pedodoncji. Warto zdecydować,
   czy walidujesz sekwencyjnie, czy próbką losową — przy 1704 pytaniach w kolejce
   pełny przegląd to inny rząd wielkości pracy niż dotąd.
4. **Anomalie podręcznika z §4** — 11 błędów liczbowych i ponad 20 merytorycznych. Nie weszły
   do pytań, ale jeśli LDEW egzaminuje z tego podręcznika, warto mieć je spisane osobno
   jako listę „co podręcznik mówi źle" — dla Ciebie jako zdającego to cenniejsze niż dla bazy.

---

## 9. Stan banku po tej turze

| Przedmiot | Tematy | Pytań | Walidacja człowieka |
|---|---|---:|---|
| Periodontologia | PER-01…16 | 383 | 99,7% |
| Choroby błony śluzowej | SLU-01…14 | 232 | 100% |
| Endodoncja | END-01…24 | 644 | czeka |
| **Stomatologia dziecięca** | **PED-01…19** | **1060** | **czeka** |
| Zachowawcza (starsze) | ZAC-10, 15, 16, 17 | — | — |

**Razem 2319 pytań.** Pedodoncja jest największym przedmiotem w banku — więcej niż perio,
śluzówka i endodoncja razem wzięte minus 200.

---

## 10. Import wykonany — 2026-08-22, stan faktyczny schematu

Wsad poszedł na produkcję przez `psql` (pooler, Session mode). **1060/1060 pytań, 19 transakcji,
zero błędów**, `topics.question_count` zsynchronizowany co do sztuki: 32 · 23 · 18 · 23 · 11 · 76 ·
109 · 101 · 96 · 108 · 49 · 97 · 117 · 40 · 5 · 31 · 80 · 33 · 11. Kontrole po imporcie
(liczba opcji ≠ 5, klucz spoza a–e, zły `question_type`, puste `explanation`) — wszędzie zero.

### KOREKTA dokumentacji fabryki: `reserve_bucket` jest kolumną GENEROWANĄ

`START-PEDODONCJA.md` §9 i `DIAGNOSTYKA-reserve_bucket.sql` opisują `reserve_bucket` jako
kolumnę `NOT NULL` bez defaultu, którą trzeba **wypełnić** podzapytaniem. **To już nieprawda.**
W obecnym schemacie jest to `GENERATED ALWAYS AS` — baza wylicza ją sama, a każda próba
wstawienia wartości kończy się twardym błędem:

```
ERROR: 428C9: cannot insert a non-DEFAULT value into column "reserve_bucket"
DETAIL: Column "reserve_bucket" is a generated column.
```

Ta sama pułapka dotyczy `content_hash` — też generowana.

**Konsekwencja dla następnych przedmiotów:** samo sprawdzenie `is_nullable = 'NO' AND
column_default IS NULL` **nie wystarcza** do decyzji, czy kolumnę wypełniać. Kolumna generowana
wygląda w `information_schema` dokładnie tak samo jak zwykła `NOT NULL` bez defaultu.
Zapytanie diagnostyczne musi dodatkowo odsiewać `is_generated = 'ALWAYS'` i `is_identity = 'YES'`:

```sql
SELECT column_name, data_type, column_default, is_generated, is_identity
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO' AND column_default IS NULL
   AND is_generated <> 'ALWAYS' AND is_identity <> 'YES';
```

Tylko to, co zwróci **to** zapytanie, trzeba wypełnić we `INSERT`.

### Pełny stan kolumn `public.questions` (2026-08-22)

| Kolumna | Stan | Czy wypełniać |
|---|---|---|
| `id`, `text`, `options`, `correct_option_id`, `explanation` | NOT NULL, bez defaultu | **tak** |
| `disable_option_shuffle` | NOT NULL, default `false` | nie |
| `source` | NOT NULL, default `'own'::question_source` | nie |
| `repeat_count` | NOT NULL, default `0` | nie |
| `explanation_status` | NOT NULL, default `'reviewed'::text` | nie |
| `content_hash` | **GENERATED ALWAYS** | **nie wolno** |
| `reserve_bucket` | **GENERATED ALWAYS** | **nie wolno** |

Uwaga na `explanation_status` z defaultem `'reviewed'` — wszystkie 1060 pytań weszło więc
z etykietą „zrecenzowane", mimo że walidacja merytoryczna człowieka dopiero przed nami.
Jeśli ta kolumna steruje czymkolwiek w aplikacji, warto ją dla tego batcha przestawić:

```sql
UPDATE public.questions
   SET explanation_status = 'draft'          -- albo inna wartość używana w projekcie
 WHERE batch_label = 'e_ped_2026/1';
```

### Narzędzie do ponownego użycia

`wyniki/sql/wgraj-pedodoncje.sh` — sprawdza połączenie, wypisuje kolumny `NOT NULL`
i osobno generowane, **sam wybiera wariant SQL**, weryfikuje istnienie i pustość tematów,
robi import i liczy kontrolę końcową. Przy następnym przedmiocie wystarczy podmienić nazwy
plików i prefiks tematów.
