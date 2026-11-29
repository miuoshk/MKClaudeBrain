# HANDOVER — fabryka pytań LDEW · stan na 2026-08-21

> **Endodoncja ZAMKNIĘTA.** Następny przedmiot: do wyboru przez Miłosza.
> Karta agenta endodoncji: `claude/KARTA-AGENTA-END.md` (najnowsza, zawiera poprawki z tury END).
> Postawienie środowiska: `claude/SETUP-FABRYKA.sh`. Normalizator: `claude/rozbroj_material.py` — **WYMAGA POPRAWKI, patrz §5.1**.

## 1. Co jest zamknięte

| Przedmiot | Tematy | Pytań | Audyt | Cytaty | Ślepa recenzja | Walidacja człowieka |
|---|---|---:|---|---|---|---|
| **Periodontologia** (`ldew-periodontologia`) | PER-01…16 | **383** | 0/0 | 822/822 | — | **99,7%** |
| **Choroby błony śluzowej** (`ldew-choroby-sluzowki`) | SLU-01…14 | **232** | 0/0 | 402/402 | 98,7% | **100%** |
| **Endodoncja** (`ldew-endodoncja`) | END-01…24 | **644** | 0/0 | 1114/1114 | 95,3% → 100% po rozstrzygnięciu | **czeka** |
| Zachowawcza (starsze) | ZAC-10, 15, 16, 17 | — | — | — | — | — |

**Bank: 1259 pytań w trzech przedmiotach.**

Rejestry w Projekcie: `claude/rejestr-endodoncja.json` (644). Rejestry perio (383) i śluzówki (232) skasowane z Projektu z braku miejsca — leżą na MacBooku Miłosza w `Downloads/fabryka-ldek/`.

Endodoncja, pliki: `claude/end01…end24-CALY-ROZDZIAL-final.txt` (24 pliki, wersje SCALONE), raport `claude/RAPORT-PORANNY-END01-24.md`. SQL i arkusz ślepy dostarczone do rozmowy, **nie do Projektu** (limit miejsca).

## 2. Środowisko

`/root/fabryka-ldek/` — `materialy/ robocze/ wyniki/ rejestr/ bin/ dokumentacja/ narzedzia/`. `bin/` to symlinki do 12 skryptów ze skills `ldek-fabryka` i `ldek-eksport`. **ZAKAZ dotykania `/root/.claude/skills/`** — read-only cache.

## 3. Przepis, który zadziałał trzeci raz z rzędu

1. Rozdziały jako `materialy/xxxNN.txt`, kopie `.ORYGINAL.txt`.
2. **Rozbrojenie materiału** (`rozbroj_material.py` + poprawka z §5.1), potem `prep_source.py`.
3. **Budżet z gęstości:** `wc -w`/110 = sufit, brać **57%**. Trzeci raz z rzędu bez pudła.
4. **Rozdziały powyżej ~32 pytań DZIELIĆ między agentów po ZAKRESACH STRON**, nie po podrozdziałach. Zakres stron jest jednoznaczny i rozłączny; w endodoncji dało to **0 kolizji w rejestrze na 644 pytaniach** przy 6 rozdziałach dzielonych na 2–3 agentów. Podział wyliczać z kumulacji słów na stronę, nie na oko.
   - ID muszą być ciągłe przez cały rozdział: część A `END13-001…034`, część B `END13-035…067`, część C `END13-068…101`.
   - Części piszą do `endNNa/b/c-CALY-ROZDZIAL-final.txt`; scala sesja główna.
   - **Arkusz ślepy generuje sesja główna PO scaleniu**, agenci części go nie robią.
5. Fale po 6–7 agentów. Po każdej fali: kasować `endNN-WIP.txt` z Projektu (limit 2 mln tokenów!).
6. Bramki zbiorczo → `registry.py check` + `add` → solverzy **haiku** → rozstrzygnięcie rozbieżności → `to_sql.py` → scalony SQL → raport.

**Próg STOP: zgodność solvera < 90% w rozdziale.**

## 4. Ślepa recenzja — jak czytać wynik (lekcja z END-13A)

END-13A dał **58,8%** — daleko poniżej progu. Batch okazał się **w 100% poprawny**. Postępowanie, które to ustaliło:

1. **Sprawdź pracowitość solvera, zanim uznasz batch za wadliwy.** Solver END-13A: 34 pytania w 10 wywołaniach narzędzi na materiale 19,5 tys. słów. Dla porównania 13B i 13C: 14 i 22 wywołania, wyniki 100% i 97%. Skrajnie mała liczba wywołań = solver skanował, nie czytał.
2. **Puść drugiego, niezależnego solvera haiku** na ten sam arkusz, tym razem **z wymogiem uzasadnienia i lokalizatora przy każdej odpowiedzi**.
3. **Sprawdź, czy lokalizatory solvera w ogóle istnieją.** Solver 2 cytował s.105, s.142, s.151–156, s.427–432 — a materiał to s.214–260. Halucynacja lokalizacji dyskwalifikuje uzasadnienie.
4. **Tani test systemowy przed ręczną robotą:** czy w każdym T-ZEST opcja-klucz zgadza się liczbowo z maską `prawda:` i czy żadna inna opcja nie ma tego samego zbioru. 213/213 czyste → wada nie jest konstrukcyjna, tylko potencjalnie merytoryczna.
5. **Rozjemca przy źródle.** Osobny agent (model MOCNY, nie haiku), dostaje listę spornych pytań i orzeka w czterech kategoriach: KLUCZ OK / KLUCZ ZŁY / PYTANIE WADLIWE / MATERIAŁ SPRZECZNY, każde orzeczenie z dosłownym cytatem i numerem strony. Wynik: **11 × KLUCZ OK, 0 × cokolwiek innego.**

Zapisz to sobie: **niska zgodność solvera to najpierw hipoteza o solverze, a dopiero potem o batchu.** W historii fabryki solver mylił się już 4 razy w perio i 14 razy w jednym rozdziale endodoncji.

## 4b. POMIAR POKRYCIA ENDODONCJI — zrobiony 2026-08-21, po zamknięciu tury

Audyt na próbie 4 rozdziałów (END-01, END-08, END-13 na próbie 15 z 47 stron, END-20) —
123 z 644 pytań, 1077 faktów testowalnych. Metodyka identyczna jak w audycie śluzówki,
więc liczby SĄ porównywalne.

| | Endodoncja | Śluzówka (tura SLU) |
|---|---:|---:|
| **Testowane twardo** | **37%** | 46% |
| Tylko dystraktor / wyjaśnienie | 30% | 24% |
| Nietknięte | 33% | 30% |
| Ziarnistość | 22 słowa na fakt | 24 słowa na fakt |

**Wniosek metodyczny, ważny dla każdego następnego przedmiotu:**
przy tym samym budżecie 57% sufitu endodoncja wyszła o 9 punktów niżej niż śluzówka.
Powód: **sufit `słowa/110` nie widzi gęstości faktów.** Przedmiot proceduralno-liczbowy
upycha więcej testowalnych twierdzeń w tej samej liczbie słów (sekwencje narzędzi,
stężenia, progi czasowe, listy wskazań), więc to samo N kupuje proporcjonalnie mniej pokrycia.
Rozrzut MIĘDZY rozdziałami jest przy tym większy niż rozrzut między przedmiotami:
END-08 43% twardo, END-13 29%, END-20 **23%**.

**Rozkład jest silnie zależny od typu rozdziału:**
- rozdziały opisowo-anatomiczne (END-01) — 43% twardo, mało miękkiego, resztę stanowi drobiazg histologiczny;
- rozdziały farmakologiczno-sprzętowe (END-08) — 47% twardo, ale **szybko się nasycają**: po ~16 pytaniach zostają już tylko nazwy handlowe i nazwiska autorów badań;
- rozdziały przeglądowo-badawcze (END-13 blok „warstwa mazista") — **19% twardo**, batch bierze wnioski kliniczne i zostawia całą morfologię, chemię i przegląd badań;
- rozdziały protokolarne (END-20) — **23% twardo przy 49% miękkiego**, czyli połowa faktów leży w batchu wyłącznie jako dystraktor.

**Najtańszy zysk w drugim passie to NIE nowe fakty, tylko promocja MIĘKKIE → TWARDE.**
W END-20 tylko 14 z 39 progów czasowo-wiekowych jest testowanych twardo, a reszta siedzi
w dystraktorach. Przepisanie tych samych faktów na klucz nie wymaga nowego materiału
i nie grozi trywializacją.

**Sufit trywializacji, oszacowany per rozdział przez audytorów:**
END-01 +12 · END-08 +16 (dalej TRYWIALIZACJA) · END-13 +50 (powyżej TRYWIALIZACJA) · END-20 +17.
Średnia ważona: **+50% obecnego N**, czyli drugi pass ~300 pytań i ~950 łącznie (85% sufitu gęstości).
Powyżej tego progu materiał schodzi do nazw handlowych, nazwisk i powiększeń mikroskopowych.

**Gdzie NIE dobijać:** END-09, END-10, END-11 (sprzętowe — dominują nazwy handlowe, które
i tak się starzeją), END-08 powyżej +16.


## 5. Bugi skryptów

### 5.1 DO NAPRAWIENIA W PIERWSZEJ KOLEJNOŚCI

**`rozbroj_material.py` nie rozbraja nagłówków głębszych niż 3-poziomowe.** Wzorzec `^\d+\.\d+(\.\d+)?\.\s` nie łapie `5.1.4.1. Tytuł`, a `verify_source.load_source` bierze taki nagłówek za numer strony i nadpisuje ostatni `[s.NNN]`. Efekt: 34 fałszywe „rozjazdy stron" w pierwszej fali endodoncji, cztery raporty agentów zmarnowane na diagnozę.

Poprawka (przetestowana na 24 plikach, 127 nagłówków, wszystkie fałszywe rozjazdy zniknęły):
```python
elif i >= 12 and re.match(r'^\d+(?:\.\d+){1,5}\.\s', ln):
    lines[i] = re.sub(r'^(\d+(?:\.\d+){1,5})\.\s', r'\1) ', ln); zmian += 1
```
Uruchamiać **przed pierwszą falą**, na wszystkich rozdziałach naraz. Zostaje resztka: rozbrojenie nie obejmuje wierszy **spisu treści**, przez co `coverage.py` produkuje fantomowe podrozdziały. Nieszkodliwe dla cytatów.

### 5.1b `to_sql.py` NIE ZNA KOLUMNY `reserve_bucket` — blokuje import (2026-08-21)

Przy wgrywaniu endodoncji produkcja odrzuciła pierwszy wiersz:
```
ERROR: 23502: null value in column "reserve_bucket" of relation "questions"
violates not-null constraint
```
Schemat `public.questions` urósł od czasu tury śluzówki: doszła kolumna **`reserve_bucket`
z `NOT NULL` i BEZ defaultu**, a `to_sql.py` ze skilla `ldek-eksport` jej nie wypełnia.
To nie jest wada batcha — to rozjazd skryptu ze schematem. Import jest w transakcji,
więc nic się nie wgrało, baza została nietknięta.

**Obejście zastosowane w turze END** (wersja 2 pliku `END-01-24-WSZYSTKO.sql`) — dopisanie
kolumny do `INSERT` i odziedziczenie najczęstszej wartości już obecnej w tabeli, zamiast
zgadywania nazwy kubełka:
```sql
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   question_type, batch_label, reserve_bucket)
SELECT
  ..., 'single_choice', 'e_end_2026/1',
  (SELECT q.reserve_bucket
     FROM public.questions q
    GROUP BY q.reserve_bucket
    ORDER BY COUNT(*) DESC
    LIMIT 1)
FROM nowe CROSS JOIN baza
```
Świadomie BEZ `COALESCE(..., 'jakas_wartosc')`: gdyby tabela była pusta, podzapytanie
zwróci NULL i import padnie GŁOŚNO, zamiast po cichu wstawić zmyślony kubełek.

**Zanim wgrasz nowy przedmiot, odpal to raz** (`wyniki/DIAGNOSTYKA-reserve_bucket.sql`) —
punkt 1 wypisuje WSZYSTKIE kolumny `NOT NULL` bez defaultu, więc wyłapiesz komplet min
w jednym strzale, a nie po jednym błędzie na wgranie:
```sql
SELECT column_name, data_type, udt_name, is_nullable, column_default
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions' AND is_nullable = 'NO'
 ORDER BY ordinal_position;
```

**Do rozstrzygnięcia z Miłoszem:** czy `reserve_bucket` dzieli bank na pulę główną
i rezerwową (np. pod symulacje egzaminu). Jeśli tak, wrzucenie wszystkich 644 pytań
do jednego kubełka jest decyzją produktową, nie techniczną, i trzeba je rozdzielić
świadomie — najprościej `UPDATE` po imporcie na wybranym podzbiorze `batch_label`.

**Do naprawy w skillu `ldek-eksport`:** `to_sql.py` powinien albo czytać listę kolumn
`NOT NULL` ze schematu, albo mieć parametr `--extra-cols "reserve_bucket=..."`.
Inaczej ten sam błąd wróci przy każdym następnym przedmiocie.

### 5.2 Potwierdzone, nienaprawione (13 pozycji)

1. `audit_batch.py::check_absolutes` nie działa dla polskich znaków. Ręczny grep obowiązkowy.
2. `audit_batch.py::check_length` — ta sama klasa błędu.
3. **`audit_batch.py::check_design` NIE sprawdza obecności linii `X: KLUCZ` w bloku PROJEKT** (pętla pomija literę klucza). Pytanie z czterema liniami A–E przechodzi audyt bez śladu. Złapali to ręcznie agenci END-22 i END-23 (5 pytań łącznie). **Kontrola zbiorcza sesji głównej jest obowiązkowa.**
4. `audit_batch.py::count_sentences` zjada kropkę kończącą zdanie, które kończy się liczbą. W przedmiocie liczbowym trafia w wielu agentów. Obejście: kończyć zdania wyjaśnienia słowem.
5. `audit_batch.py::check_truth_declaration` traktuje słowo **„zestaw"** jako wykręt niezależnie od kontekstu — blokuje dosłowne cytaty ze źródła.
6. `audit_batch.py` mierzy długość opcji raz w słowach, raz w znakach; komunikat nie mówi, która metryka zadziałała.
7. `audit_batch.py` fałszywie alarmuje o „odwołaniu do materiału" na frazie **„w opracowaniu"** — a to podstawowy termin endodontyczny. Agenci obchodzili przez „kształtowanie kanału", „preparacja", „instrumentacja". Uwaga: wzorzec wymaga konstrukcji „w opracowaniu / wg opracowania", więc „opracowanie kanału" w mianowniku przechodzi.
8. `audit_batch.py` fałszywie alarmuje przy materiale histopatologicznym — pisać „wycinek"/„bioptat".
9. `coverage.py` liczy strony tylko z wierszy `dowód:`, ignoruje `fałsz:`, i zawsze dla całego pliku materiału. **Nie gonić za jego liczbami.**
10. **`zest_builder.py`: strumień losowy zależy od CAŁEGO łańcucha `--masks`**, nie od pojedynczego slotu. Potwierdziło niezależnie 12 agentów. **Dobierać cały łańcuch ZANIM napisze się pierwsze pytanie T-ZEST.** Kilku agentów przeszukało setki permutacji (END-14A: 1584).
11. `zest_builder.py` nie kontroluje saturacji pozycji — łańcuch przechodzący bramkę opcji potrafi dać BŁĄD audytu. Wykrywane dopiero po napisaniu pytań.
12. Przy N ≥ 30 (11 slotów T-ZEST) reguła saturacji wymusza niemal same maski dwuelementowe, a przy nich generator masowo produkuje „żadne z wymienionych". Sprzeczność arytmetyczna, nie do obejścia bez zmiany reguły.
13. `apply_plan.py` — **NIE UŻYWAĆ.**

### 5.3 Środowisko
Katalog scratchpad jest **współdzielony między agentami tej samej fali** — agent END-14A miał nadpisany plik `q.py` przez innego agenta. Pliki robocze nazywać z prefiksem rozdziału.

## 6. Lekcje metodyczne

1. **`verify_source.py` sprawdza, czy cytat JEST w materiale — nie czy materiał mówi prawdę.** W endodoncji agenci zgłosili 60+ anomalii, w tym błędy o rząd wielkości w stożkowatości (.06 „rozszerza się o 0,6 mm na 1 mm" — poprawnie 0,06), 3–4 ml środka znieczulającego pod błonę śluzową podniebienia (realnie 0,3–0,4), chlorheksydynę „zmieniającą pole magnetyczne", osteoblasty niszczące korzeń. Agent MUSI pytać siebie, czy zdanie jest zgodne z wiedzą medyczną.
2. **Zawsze czytaj uzasadnienie solvera przed uznaniem pytania za wadliwe** — patrz §4.
3. **Progi liczbowe neguj przez zmianę kryterium, nie przez zmianę wartości.**
4. **Dystraktor wydłużony ozdobnikiem staje się cue'em.** Wydłużać wolno tylko realną treścią.
5. **Ślepa recenzja słabszym modelem (haiku), nie mocniejszym.**
6. **Sandbox jest ulotny** — zapis do Projektu po każdej porcji.
7. **Wpisz agentom wprost, czego w materiale ma NIE BYĆ zmyślane.** W endodoncji ośmiu agentów zgłosiło, że zagadnienia wpisane w polecenie („metoda Bregmana", kąt ścięcia wierzchołka w stopniach, numery klamer koferdamu, proporcje wkładu do korzenia) w podręczniku **nie występują**. Zamiast zmyślać — odnotowali. To jest zachowanie pożądane i trzeba je nagradzać w poleceniu.

## 7. Limit rozmiaru Projektu — WAŻNE

Twardy limit **2 000 000 tokenów**. Osiągnięty w turze SLU i **ponownie w turze END**. Zwolniono miejsce kasując: 14 finali śluzówki i oba stare rejestry (wszystkie leżą na MacBooku Miłosza), a potem 13 plików częściowych endodoncji po scaleniu.

**Zasady:**
- `WIP` kasować zaraz po zapisaniu finalnego (po każdej fali).
- Arkusze ślepe **nigdy** do Projektu — odtwarzają się jedną komendą.
- Pliki częściowe (`endNNa`, `endNNb`) kasować po scaleniu.
- Duże SQL-e dostarczać przez `SendUserFile`, nie do Projektu.
- **Przed startem nowego przedmiotu sprawdzić `project_info` → `knowledge_size`.** Przy 1,5 mln z 2 mln nie ma miejsca na 600 pytań.

## 8. Otwarte

1. **Poprawki bugów z §5 nie trafiły do skills na poziomie konta** — sandboxowe kopie są read-only. Priorytet: §5.1 (`rozbroj_material.py`) i §5.2 pkt 3 (`check_design`).
2. **Walidacja merytoryczna endodoncji przez Miłosza** — 644 pytania, arkusz dostarczony do rozmowy 2026-08-21.
3. **Bridge do MacBooka rozłączył się przy dostawie** — pliki endodoncji poszły tylko do rozmowy, nie na dysk. Do skopiowania ręcznie do `Downloads/fabryka-ldek/03-endodoncja-END/`.
4. **Drugi pass endodoncji** — sufit dopuszcza jeszcze 480 pytań (644 z 1124). Kategorie systematycznie omijane: dane liczbowe i epidemiologiczne, listy leków, druga połowa protokołów, klasyfikacje administracyjne, leczenie poza lekiem I rzutu, a w endodoncji dodatkowo **parametry maszynowe** (obroty, momenty, limity użyć) — agenci konsekwentnie wypisywali je w „faktach nietkniętych".
5. **Drugi pass śluzówki** — ~120–150 pytań, szczegóły w poprzednim handoverze.
6. **ZAC-01…ZAC-10** — historia rejestru (270 wpisów) nieodnaleziona.
7. **Rozkład kluczy w endodoncji** przechylony ku początkowi alfabetu: a=142 (22,0%) → e=114 (17,7%). Do wyrównania przy drugim passie.
8. **`narzedzia/bramka_progi.py`** żyje tylko na MacBooku Miłosza; pułapki podzbioru sprawdzane ręcznie przez agentów.
