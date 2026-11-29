# RAPORT PORANNY — nocna zmiana PER-02 … PER-06

Data: 2026-08-20, noc z 19 na 20 sierpnia. Taśma autonomiczna, pięć rozdziałów
Górskiej przerobionych równolegle przez pięciu agentów turowych.

## Wynik zbiorczy

| rozdział | pytań | klucze | audyt | cytaty | ślepa recenzja | do rozstrzygnięcia |
|---|---:|---|---|---|---|---|
| PER-02 Etiopatogeneza | 30 | 6/6/6/6/6 | 0 / 0 | 51/51 | **30/30 (100%)** | — |
| PER-03 Epidemiologia | 20 | 4/4/4/4/4 | 0 / 0 | 35/35 | 19/20 (95%) | **PER03-002** |
| PER-04 Diagnostyka + klasyfikacja 2017 | 30 | 6/6/6/6/6 | 0 / 0 | 52/52 | **30/30 (100%)** | — |
| PER-05 Badanie kliniczne | 25 | 5/5/5/5/5 | 0 / 0 | 43/43 | 24/25 (96%) | **PER05-001** |
| PER-06 Diagnostyka obrazowa | 16 | 4/3/3/3/3 | 0 / 0 | 28/28 | **16/16 (100%)** | — |
| **razem** | **121** | | **0 błędów** | **209/209** | **119/121 (98%)** | **2 pytania** |

Próg STOP (<90% zgodności) nie został przekroczony w żadnym rozdziale — taśma
przeszła całość bez zatrzymania.

**Rejestr: zero kolizji.** 121 nowych pytań sprawdzonych narastająco wobec
rejestru (30 z PER-01 → 151). Ani jednego powtórzonego konstruktu, mimo że
PER-04 i PER-05 mocno się pokrywają treścią (stadia, stopnie, CAL, PD, BoP).
**Rejestr NIE został jeszcze dopisany** — czeka na Twoją akceptację.

## Do rozstrzygnięcia przez Ciebie — 2 pytania

### PER03-002 (T-ZEST, CPITN) — klucz `d`, solver `e` + zastrzeżenie BRAK

**Moja diagnoza: klucz jest merytorycznie poprawny, ale pytanie łamie zasadę
„rozwiązywalne z materiału".**

Stwierdzenia 3 i 5 odwołują się do „kodu 3" i „kodu 4". Rozdział 3 wylicza pięć
objawów jako `1)`…`5)` i **nigdzie nie mówi wprost, że pozycja `4)` to kod 3,
a `5)` to kod 4**. Mapowanie pozycja→kod jest standardową wiedzą periodontologiczną
(i jest podane wprost w rozdziale 5, s.54), ale nie da się go wyprowadzić
z samego rozdziału 3. Solver, ograniczony do materiału, słusznie zgłosił BRAK.

Prawda merytoryczna: 1 ✓ (sekstanty bez ósemek), 2 ✗ (potrzebne **dwa** zęby,
nie jeden), 3 ✓, 4 ✓ (najwyższy kod z sekstantu), 5 ✗ (kamień + kieszonka
do 3 mm to kod **2**). Zbiór prawdziwych = 1, 3, 4 = opcja D. Klucz stoi.

**Trzy wyjścia:**
1. **Zostawić** — na LDEK kody CPITN to wiedza standardowa, pytanie jest uczciwe.
2. **Przepisać** stwierdzenia 3 i 5 bez etykiet kodowych (np. przez progi
   głębokości i wygląd czarnego odcinka sondy) — traci się wtedy najbardziej
   egzaminacyjną treść, czyli samo mapowanie kodów.
3. **Przenieść** to pytanie do PER-05, gdzie materiał podaje kody wprost.

Rekomendacja: **1**, ewentualnie **3** przy okazji kolejnej rewizji.

### PER05-001 (T-OCEN, sondy) — klucz `e`, solver `b`, pewność 3 (najniższa ze 121)

**Moja diagnoza: klucz poprawny, dystraktor zadziałał dokładnie tak, jak miał.**

Trzon pyta, czym sonda WHO różni się od sondy kalibrowanej co 1 mm.
Klucz E („kulka 0,5 mm, odcinek jasny 3 mm i czarny 2 mm") jest wprost w materiale.
Solver wybrał B („pozwala **dodatkowo** zmierzyć szerokość strefy dziąsła
właściwego oraz wymiary recesji") — to zdanie ze źródła przepisane niemal
dosłownie, ale z **podmienionym podmiotem**: w materiale ta zdolność należy do
sondy kalibrowanej co 1 mm, nie do WHO.

To jest wzorcowy dystraktor: prawdziwe zdanie ze zmienioną dokładnie jedną cechą
decydującą (mutacja=wskazanie). Słaby model dopasował się do wspólnego wyrażenia
„dodatkowo zmierzyć szerokość strefy dziąsła właściwego" i nie sprawdził, o którą
sondę chodzi. Pewność 3 pokazuje, że sam się wahał.

Rekomendacja: **zostawić bez zmian.**

## Bugi skryptów — trzy potwierdzone, żaden nie naprawiany

### 1. Tytuł rozdziału udaje numer strony (NOWY, potwierdzony niezależnie)

`verify_source.py` i `coverage.py` biorą wiersz tytułu rozdziału
(`2. Etiopatogeneza…`, `6. Diagnostyka obrazowa…`) za lokalizator podrozdziału
i od tego miejsca przypisują tekst do klucza „2" / „6". Skutki: fałszywe
ostrzeżenia „cytat potwierdzony, ale nie w [67] — faktycznie [6]" oraz widmowy
podrozdział zaniżający pokrycie.

**Dwaj agenci znaleźli to niezależnie od siebie, w dwóch różnych rozdziałach.**
Zweryfikowane w sesji głównej: po rozbrojeniu prefiksu „6. " w kopii materiału
PER-06 daje **28/28 cytatów, 0 ostrzeżeń** zamiast 20/28 z 8 ostrzeżeniami.
Dotyczy PER-02 (2 ostrzeżenia) i PER-06 (8 ostrzeżeń). **Żaden cytat nie jest
błędny** — to wyłącznie zła atrybucja strony przez skrypt.

Obejście na przyszłość: w transkrypcji nie zaczynać wiersza tytułu rozdziału
od „N. ".

### 2. `check_absolutes` nie działa dla polskich znaków (potwierdzony ponownie)

Tekst przechodzi przez `normalize()` (zdejmuje ogonki), a wzorzec zachowuje
polskie znaki — więc „wyłącznie", „każd…", „żadn…" nigdy się nie zapalają.
Realnie działa tylko na „zawsze", „nigdy", „wszystk…".

**Agent PER-05 pokazał to na żywo:** dystraktor z „każdy" (PER05-001 C) i
„wszystkich" (PER05-007 D) przeszedł audyt bez uwagi, złapał je dopiero ręczny
grep. Wszyscy agenci robili tę kontrolę ręcznie.

### 3. Kolizja `zest_builder.py` ↔ `audit_batch.py`

Generator produkuje opcję „wszystkie wymienione" dla masek 4/5 i 5/5, a audyt
natychmiast zapala na niej ostrzeżenie o unikalnym kwantyfikatorze absolutnym.
Czyli jedno narzędzie fabryki generuje konstrukcję, którą drugie odrzuca.

Obejścia użyte w tej turze: PER-02 i PER-03 przeszukały przestrzeń masek,
PER-04 i PER-06 przepisały opcję jako równoważne „1, 2, 3, 4 i 5" (ten sam
zbiór, bez kwantyfikatora). **Rekomendacja: to drugie podejście przyjąć jako
standard** i dopisać do karty agenta.

### 4. Drobne (zgłoszone, niekrytyczne)

- `audit_batch.py` nie rozpoznaje końca zdania, gdy przed kropką stoi pojedyncza
  wielka litera („…odpowiada stopniowi C.") — zaniża licznik zdań w wyjaśnieniu.
- `audit_batch.py` mierzy długość opcji w **słowach**, nie w znakach — przy
  krótkich opcjach liczbowych próg „25% poniżej mediany" reaguje bardzo czule.
- `coverage.py` liczy wiersze tabel jako osobne podrozdziały i zaniża pokrycie.

## Uwagi do materiału źródłowego

- **Rozdz. 4** wymagał korekty przed startem: numeracja list (`I.`, `1.1.1.`)
  była brana przez parser za nagłówki najwyższego poziomu. Zamieniona na
  `I)` / `1.1.1)`. Oryginał zachowany jako `materialy/per04.ORYGINAL.txt`,
  treść merytoryczna nietknięta.
- **Rozdz. 5**, dwa artefakty OCR w nazwiskach: „sondy **Nubersa**" (s.58,
  poprawnie **Nabersa**) i „prof. Mariano **Sonza**" (s.62, poprawnie **Sanz**).
  W treści pytań użyto form poprawnych, w cytatach `dowód:` odtworzono zapis
  źródła znak w znak (tego wymaga `verify_source.py`).
- **Rozdz. 6**, tabela 6.3: literówka **w oryginale** — stopień II opisany jako
  „Środkowa **3/1** długości korzenia" zamiast „1/3". Żadne pytanie nie opiera
  się na tej tabeli.
- **Rozdz. 6**, rozbieżność wewnętrzna: dawka zdjęcia zgryzowo-skrzydłowego
  podana w tekście na s.67 jako „ok. 1–2 μSv", a w tabeli 6.1 jako „1–8,3 μSv".
  PER06-010 zbudowano tak, by obie wartości pozostawały prawdziwe.

## Pokrycie faktograficzne

Każdy agent oddał **ręczną listę faktów nietkniętych** (bo `coverage.py` liczy
strony, nie fakty — lekcja z PER-01). Wspólny wzorzec: pominięto masowo
enumeracje bez wartości egzaminacyjnej — tabele z kodami ICD-10 (PER-04),
odsetki badań narodowych poszczególnych krajów (PER-03, 0 pytań z tych danych
mimo limitu 2), listy gatunków bakteryjnych z HOMD (PER-02), podpisy usuniętych
rycin. To były świadome decyzje, nie przeoczenia.

Warte uwagi przy ewentualnej dogrywce:
- **PER-02**: badania Löego 1970–1985 (trzy modele przebiegu), polimorfizmy
  IL-1 wg Kornmana 1997, model IMPEDE, szczegóły tabeli 2.1 (rodziny MMP)
- **PER-03**: zespół metaboliczny (32–80% ryzyka) — jedyny czynnik ryzyka
  całkiem nietknięty; trójpodział czynnik predysponujący / wskaźnik ryzyka /
  prawdziwy czynnik ryzyka odpytany tylko pośrednio
- **PER-04**: trzy grupy wpływu chorób ogólnych, tabela 4.7 (etiologia ropni)
- **PER-05**: cała tabela 5.1, algorytm 4 (hsCRP), badanie okluzji
- **PER-06**: stopniowanie wg Entina jako samodzielne pytanie (pominięte
  świadomie przez literówkę w tabeli 6.3)

## Pliki

Batche (`.txt`), SQL (`.sql`) i arkusze ślepe dla PER-02…PER-06 są w Projekcie
pod `claude/perNN-*`. SQL zbiorczy: `claude/PER-02-06-WSZYSTKO.sql` — pięć bloków
`BEGIN…COMMIT`, self-numbering ID, `ON CONFLICT`, `UPDATE question_count`
po każdym rozdziale. Można puścić w całości i wielokrotnie.

## Następny krok

1. Twoja walidacja merytoryczna 121 pytań (arkusze ślepe w Projekcie).
2. Decyzja w sprawie PER03-002.
3. Po akceptacji: `registry.py add` dla pięciu rozdziałów → rejestr urośnie
   z 30 do 151 wpisów.
4. Kolejna taśma: PER-07 … PER-11 (profilaktyka, leczenie niechirurgiczne
   i chirurgiczne, terapia śluzówkowo-dziąsłowa, implantologia).
