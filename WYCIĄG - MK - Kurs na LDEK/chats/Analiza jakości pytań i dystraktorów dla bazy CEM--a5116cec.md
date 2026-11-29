# Analiza jakości pytań i dystraktorów dla bazy CEM

## Human

Będziemy robić ważną rzecz - będziemy przygotowywać ultimate markdown z promptami do przyszłych chatów w kwestii generowania pytań i dystraktorów na podstawie określonych materiałów. To jest Baza CEM. Twoje zadanie, wejdź w rolę najlepszego egzaminatora, jakim możesz być, jest przeanalizowanie tych pytań pod kątem: stylu ich formułowania, długości, jakości; stylu dystraktorów, jakości, dlugosci, skurwysynskosci - czyli czemu dany dystraktor jest taki, a nie inny; zrandomizowania roznych grup pytan, w sensie ktore się pytaja o co, jakie maja konstrukcje semantyczne. Kiedyś tworzyslismy jakies zasady pytan i dystraktorów - ogarnij też je.

[attachment: Zasady towsrzenia pytan i dystraktowo.txt]

[attachment: LDEK-periodontologia_2.pdf]

[attachment: LDEK-periodontologia.pdf]

## Assistant

Robić robotę. Najpierw ogarnę co już mamy w projekcie (te stare zasady, o których wspominasz), żeby nie pisać czegoś od zera i nie dublować ustaleń.

_[Claude used project_knowledge_search]_

Mam stare zasady. Teraz wczytam pełen dokument o stylu pytań i sprawdzę, czy jest osobny plik o dystraktorach/CEM, żeby nie pominąć kontekstu.

_[Claude used project_knowledge_search]_

Mam pełen kontekst: stare `Zasady_tworzenia_pytan_i_dystraktorow.txt` (autorskie pytania), `FormatPisaniaPytan.md` (pipeline SQL) i teraz świeży materiał — 341 realnych pytań CEM z periodontologii. To są dwa różne światy i o to chodzi w tym zadaniu.

Przeanalizowałem wszystkie 341 pytań CEM (116 z Części 2 + 225 z Części 1). Teraz buduję ten ultimate markdown. To będzie duży, gęsty dokument — tworzę go jako plik.

_[Claude used view]_

Nie ma osobnego skilla md. Lecę z plikiem bezpośrednio. Najpierw przeanalizuję materiał metodycznie, potem zbuduję dokument.

Zanim wrzucę finalny plik — kilka rzeczy, które muszę Ci powiedzieć wprost, bo to zmienia charakter całego dokumentu.

**Kluczowa obserwacja: baza CEM łamie połowę Twoich starych żelaznych zasad — i robi to celowo.** Twój stary `Zasady_tworzenia_pytan` był pisany pod pytania *autorskie*, które generujemy od zera (równa długość, równy rozkład A-E, nawiasy do dystraktorów, „jeden niuans"). CEM ma inną filozofię, bo to egzamin państwowy z innym celem: nie „uczciwie zmierzyć", tylko „przesiać przez gęste sito 5-opcjowych pytań kombinatorycznych, gdzie sama mechanika eliminacji jest częścią trudności". Jak złożę te dwie filozofie w jeden prompt bez rozdzielenia, dostaniesz hybrydę, która nie brzmi ani jak CEM, ani jak Twoje autorskie. Dlatego w dokumencie **rozdzielam to twardo na dwa tryby** i opisuję, kiedy który stosować.

Buduję plik.

_[Claude used bash_tool]_

**Claude created `STYL_CEM_baza_pytan_i_dystraktorow.md`**

```markdown
# STYL CEM — Anatomia bazy pytań i dystraktorów

## Ultimate prompt-pack do generowania pytań w stylu egzaminu państwowego (LDEK/LEK)

> **Co to jest i po co.** Ten dokument to destylacja stylu CEM (Centrum Egzaminów Medycznych) wyciągnięta z analizy **341 realnych pytań z periodontologii** (Część 1: 225 pytań + Część 2: 116 pytań). Jest źródłem prawdy o tym, **jak CEM faktycznie pisze pytania i dystraktory** — w odróżnieniu od `Zasady_tworzenia_pytan_i_dystraktorow.txt`, który opisywał styl pytań **autorskich** generowanych od zera.
>
> **KRYTYCZNE ROZRÓŻNIENIE.** Te dwa style są CZĘŚCIOWO SPRZECZNE. Nie wolno ich mieszać w jednym pytaniu. Sekcja 0 wyjaśnia, który tryb kiedy stosować. Reszta dokumentu to anatomia trybu CEM.

---

## 0. DWA TRYBY — kiedy który (czytaj NAJPIERW)

Mamy dwie filozofie tworzenia pytań. Wybór trybu to decyzja podejmowana **na samym początku**, zanim napiszesz pierwsze pytanie.

| Cecha | TRYB CEM (ten dokument) | TRYB AUTORSKI (`Zasady_tworzenia_pytan`) |
|---|---|---|
| Cel | replikacja realnego egzaminu państwowego | czyste, „uczciwe" pytanie dydaktyczne |
| Długość poprawnej | **może być najdłuższa** — często JEST | NIGDY nie najdłuższa (żelazna zasada) |
| Rozkład A-E | **nierówny i naturalny** — nie wyrównujemy | wyrównany ~20% każda |
| Opcje kombinatoryczne (1,2,4 / „A i C") | **rdzeń stylu** — ~40% pytań | dozwolone, ale rzadkie |
| Nawiasy/skróty | gdzie pasuje merytorycznie, też w poprawnej | tylko w dystraktorach |
| „Wszystkie wymienione" | **częste i często poprawne** | unikać jako częstej poprawnej |
| Vignety kliniczne | tak, rozbudowane | rzadziej |

**Reguła decyzyjna:**
- Konwertujesz realny materiał egzaminacyjny CEM / pytania z bazy uczelnianej w stylu LDEK → **TRYB CEM**. Zachowujesz oryginalny styl, nie „poprawiasz" go pod autorskie zasady.
- Generujesz NOWE pytania od zera, których nie ma w żadnym źródle → domyślnie **TRYB CEM** (bo platforma symuluje LDEK), chyba że Miłosz wyraźnie powie „autorskie, czyste".
- **Nigdy** nie stosuj autorskiej zasady „poprawna nie może być najdłuższa" do materiału CEM. W CEM to nie błąd — to cecha.

> Wszystko poniżej opisuje **TRYB CEM**.

---

## 1. ANATOMIA TRZONU PYTANIA (the stem)

### 1.1 Archetypy konstrukcji trzonu

Z 341 pytań wyłania się **8 powtarzalnych archetypów**. To są szablony semantyczne CEM. Każdy ma swój charakterystyczny „smak" i typowy układ dystraktorów.

**A. POJEDYNCZY FAKT — „X to Y"**
Krótki trzon, jedno-zdaniowy, pyta o definicję / przyporządkowanie / wartość.
> *„Akantoliza jest charakterystyczna dla:"* → A. pęcherzycy
> *„Leukotoksyna jest produkowana przez:"* → A. actinomycetemcomitans
> *„Periotest służy do pomiaru:"* → ruchomości zębów

Charakterystyka: 5 jednorodnych rzeczowników/fraz jako opcje, jeden poprawny. Najczęstszy typ. ~30% bazy.

**B. WIELOKROTNEGO WYBORU KOMBINATORYCZNY — „1,2,3 → A. 1,3,4"**
Trzon zawiera **ponumerowaną listę 4-9 elementów**, opcje A-E to kombinacje numerów. To **firmowy znak CEM**. ~35-40% bazy.
> *„Wskaż niemodyfikowane czynniki ryzyka zapaleń przyzębia: 1) wiek; 2) periopatogeny; 3) cukrzyca; 4) płeć; 5) rasę; 6) polimorfizm genetyczny. Prawidłowa odpowiedź to: A. 1,2,3,4. B. 1,2,4,5. C. 1,4,5,6. D. 1,2,5,6. E. 3,4,5,6."*

Charakterystyka: trudność polega na tym, że trzeba znać status **każdego** elementu, nie tylko jednego. Mieszanka prawdziwych i fałszywych pozycji. Często jeden „kuszący" błędny element w wielu kombinacjach.

**C. NEGATYWNY / WYKLUCZAJĄCY — „nie należy / fałszywe / z wyjątkiem"**
Trzon prosi o wskazanie elementu, który **NIE** pasuje. ~20% bazy — bardzo częsty.
> *„Do czynników ryzyka zapalenia przyzębia nie należy:"*
> *„Wskaż fałszywe stwierdzenie dotyczące leukoplakii:"*
> *„Która z chorób nie jest stanem przedrakowym?"*

Charakterystyka: 4 opcje prawdziwe + 1 fałszywa (i to ta fałszywa jest poprawną odpowiedzią). Odwraca normalną logikę — to celowy „przełącznik uwagi". Często słowo **fałszywe/nie** jest jedynym sygnałem.

**D. VIGNETA KLINICZNA — opis pacjenta → rozpoznanie/postępowanie**
Rozbudowany trzon (3-6 zdań): wiek, płeć, nałogi, badanie kliniczne z konkretnymi liczbami (PD, CAL, API, BoP, % utraty kości), RTG. Pyta o diagnozę lub leczenie.
> *„43-letnia pacjentka, ogólnie zdrowa... utratę przyczepu łącznotkankowego 6-7 mm... głębokość kieszonek do 8 mm... procent utraty kości/wieku wynosi 1,2. U pacjentki należy zdiagnozować zapalenie przyzębia:"* → stadium III stopień C

Charakterystyka: opcje to gradacje tego samego (stadium I/II/III/IV × stopień A/B/C). Trzeba przeliczyć/sklasyfikować wg konkretnej skali. Dystraktory = sąsiednie stopnie zaawansowania. ~8% bazy ale rosnący udział (nowsza Część 1 ma ich więcej).

**E. UPORZĄDKOWANIE / SEKWENCJA**
Trzon prosi o ułożenie warstw/etapów w kolejności.
> *„Uszereguj prawidłowo warstwy tworzące przyczep nabłonkowy w kolejności od szkliwa do tkanki łącznej: 1)... 2)... Prawidłowa odpowiedź to: A. 1,4,5,2..."*

Charakterystyka: opcje to różne permutacje. Rzadkie (~2%), ale typowe dla histologii/embriologii.

**F. PORÓWNANIE / RÓŻNICOWANIE — „co różni X od Y"**
> *„Wskaż kryterium różnicujące zapalenia dziąseł od zapaleń przyzębia:"* → utrata przyczepu łącznotkankowego
> *„Jaka cecha odróżnia owrzodzenie nowotworowe od urazowego?"*

Charakterystyka: opcje to cechy, z których tylko jedna faktycznie różnicuje, reszta jest wspólna albo nieistotna.

**G. WARTOŚĆ LICZBOWA / PRÓG**
> *„W badaniu radiologicznym... odległość... wynosi maksymalnie: A. 1 mm. B. 2 mm..."*
> *„Periostat zawiera doksycyklinę w dawce: A. 10 mg. B. 20 mg..."*

Charakterystyka: 5 wartości liczbowych w logicznym ciągu, jedna poprawna. Dystraktory to sąsiednie/typowo mylone wartości.

**H. PATOGNOMONICZNY OBJAW / SKOJARZENIE EPONIMICZNE**
> *„Siateczka Wickhama charakterystyczna jest dla:"* → liszaja płaskiego
> *„Objaw Köbnera jest charakterystyczny dla:"*
> *„Zespół Ramsaya-Hunta jest postacią:"* → półpaśca

Charakterystyka: testuje skojarzenie eponim ↔ jednostka. Dystraktory = inne choroby z podobnej grupy. **Bardzo dużo eponimów** w periodontologii/patologii błony śluzowej (Sjögren, Grinspan, Stevens-Johnson, Mikulicz, Sutton, Fordyce, Miescher, Volkman, Paul-Bunnell-Davidsohn).

### 1.2 Sygnatury językowe trzonu (jak CEM otwiera pytanie)

Powtarzalne czasowniki/frazy otwierające — używaj ich, brzmią „egzaminacyjnie":
- **„Wskaż"** + (prawdziwe / fałszywe / cechy / przyczyny / czynniki...) — najczęstsze
- **„Która/Który z wymienionych..."**
- **„Co oznacza... wg klasyfikacji..."**
- **„Do... należy / nie należy..."**
- **„Wskaż fałszywe stwierdzenie dotyczące..."**
- **„Postaw rozpoznanie dla następującej sytuacji klinicznej:..."**
- **„Wskaż prawdziwe stwierdzenie dotyczące..."**

Styl: **rzeczowy, beznamiętny, bez ozdobników**. Żadnego „Zastanów się", żadnego „ciekawostka". Czysta treść medyczna. Łacina wpleciona naturalnie (in situ, carcinoma, lymphoma, Varicella zoster).

### 1.3 Długość trzonu

- Typ A/G/H: 1 zdanie (8-20 słów).
- Typ B/C: 1 zdanie wprowadzające + lista numerowana.
- Typ D: 3-6 zdań, gęsto upakowane danymi.

---

## 2. ANATOMIA DYSTRAKTORÓW — „skurwysyństwo" rozłożone na czynniki

To jest serce dokumentu. **Dlaczego dany dystraktor jest taki, a nie inny.** CEM nie sypie losowych błędów — każdy dystraktor ma funkcję pułapki. Oto katalog mechanizmów (zaobserwowanych w bazie), od najczęstszego.

### 2.1 SĄSIAD W KLASYFIKACJI (najczęstszy, ~king of distractors)
Dystraktor to **sąsiednia wartość na tej samej skali**. Student, który „prawie wie", wpada.
- Stadia/stopnie periodontitis: poprawna „III B" → dystraktory „II B", „III C", „IV C" (Pyt. 41, 52, 71 Cz.2)
- Wartości HbA1c, mm odległości, stopnie kąta, dawki mg → ciąg liczb wokół poprawnej (Pyt. 10, 42, 67, 124)
- Klasyfikacja Cairo RT1/RT2/RT3 → poprawna RT1, dystraktory to definicje RT2/RT3 (Pyt. 43, 53, 207)

**Mechanika:** poprawna i dystraktory są nieodróżnialne dla kogoś, kto nie zna DOKŁADNEGO progu. To karze powierzchowną znajomość.

### 2.2 PRAWDZIWY FAKT, ZŁY KONTEKST (the misplaced truth)
Dystraktor to zdanie **prawdziwe samo w sobie**, ale nie odpowiada na TO pytanie. Najtrudniejszy typ.
- Pyt. 28 (Cz.2): symbionty należą do kompleksu... opcje to realne kolory kompleksów Socransky'ego — wszystkie istnieją, tylko jeden pasuje do „zdrowego przyzębia".
- Pyt. 96/113 (Cz.1): kompleks czerwony — dystraktory to bakterie z INNYCH kompleksów (pomarańczowego, zielonego). Każda bakteria realna, każda gdzieś należy.

**Mechanika:** karze studenta, który rozpoznaje termin („o, znam tę bakterię!") ale nie zna przynależności.

### 2.3 ODWRÓCENIE RELACJI / LUSTRO
Dystraktor odwraca kierunek, stronę, lub zamienia parę.
- Aorta II prawa ↔ pień płucny II lewa (klasyk z `Zasady_tworzenia_pytan`)
- Pyt. 14 (Cz.2) API: szczęka/żuchwa × strona podniebienna/przedsionkowa — wszystkie kombinacje jako dystraktory
- desmogleina 1 vs 3 (Pyt. 31 Cz.2: pęcherzyca → przeciw desmogleinie 1 i 3, dystraktory to 2, 5)
- przyczep nabłonkowy vs łącznotkankowy (szerokość biologiczna, Pyt. 2 Cz.2)

### 2.4 BLISKI EPONIM / PODOBNA NAZWA (confusable twins)
Dystraktory to jednostki o podobnej nazwie lub z tej samej rodziny.
- Wirusy HHV1/HHV3/HHV4/HHV5/HHV6/HHV8 — ciągle przewijają się jako zestaw (Pyt. 21, 24, 38 Cz.2; 106, 128 Cz.1). Trzeba znać DOKŁADNY numer.
- Zespoły: Ramsaya-Hunta / Melkerssona-Rosenthala / Stevensa-Johnsona / Sjögrena / Behçeta — krzyżowo jako dystraktory.
- Choroby warg: gruczołowe / ziarniniakowe / słoneczne / nadżerkowe (Manganotti) / Volkman / Miescher — wszystkie jako wzajemne dystraktory (Pyt. 16, 117, 154, 196 Cz.1).
- Kirety Gracey: 5/6, 7/8, 9/10, 11/12, 13/14 — numery jako dystraktory (Pyt. 8, 86 Cz.2; 78, 182 Cz.1).

### 2.5 CZĘŚCIOWA PRAWDA W KOMBINACJI (poisoned set)
W pytaniach typu B (kombinatorycznych): dystraktor-kombinacja zawiera **prawie wszystkie** dobre elementy + JEDEN zatruty.
- Poprawna = {1,3,4}, dystraktor = {1,3,4,5} gdzie 5 jest fałszywe. Kuszące, bo „przecież 1,3,4 są dobre".
- Albo: poprawna pomija jeden dobry element, którego student się spodziewa.

**Mechanika:** zmusza do oceny KAŻDEGO numeru osobno. Nie da się zgadnąć z trzech dobrych.

### 2.6 META-OPCJE jako pułapka lub ucieczka
- **„Wszystkie wymienione" / „wszystkie powyższe"** — w CEM **bywa poprawne** (Pyt. 22, 33, 37, 39 Cz.2). Czasem to pułapka (gdy jeden element fałszywy), czasem prawda. Nie ma reguły „za dobre by było prawdziwe".
- **„Żadne z wymienionych"** — rzadziej poprawne, częściej pułapka dla niepewnych.
- **„Prawdziwe są odpowiedzi A i C"** — wymusza ocenę dwóch opcji naraz (Pyt. 20, 28, 31, 94 Cz.2).

### 2.7 ABSURD KONTROLOWANY (rzadko, ale jest)
Czasem JEDEN dystraktor jest wyraźnie za słaby — to „darmowy" odsiew najsłabszych. CEM używa tego oszczędnie. Większość dystraktorów jest wiarygodna.

### 2.8 Tabela: archetyp pytania → typowy mechanizm dystraktora

| Archetyp trzonu | Dominujący mechanizm dystraktora |
|---|---|
| A. Pojedynczy fakt | 2.2 (zły kontekst) + 2.4 (bliski eponim) |
| B. Kombinatoryczny | 2.5 (zatruty zestaw) |
| C. Negatywny | 4 prawdziwe + 1 fałszywa = poprawna |
| D. Vigneta | 2.1 (sąsiad w klasyfikacji) |
| E. Sekwencja | permutacje sąsiednie |
| F. Różnicowanie | 2.2 (cechy wspólne jako dystraktory) |
| G. Wartość | 2.1 (sąsiednie liczby) |
| H. Eponim | 2.4 (inne eponimy z grupy) |

---

## 3. RANDOMIZACJA — co o co się pyta (rozkład tematyczny i semantyczny)

CEM nie pyta równomiernie. Z analizy 341 pytań periodontologii wyłania się **mapa intensywności**. Generując nowy materiał, trzymaj te proporcje, żeby zestaw „brzmiał jak CEM".

### 3.1 Rozkład bloków tematycznych (periodontologia jako wzorzec)
Periodontologia CEM to faktycznie **dwa zlepione przedmioty**:
1. **Periodontologia właściwa** (~55%): klasyfikacja periodontitis, wskaźniki (API, BoP, PD, CAL, GI, CPI), mikrobiologia (Socransky, periopatogeny, leukotoksyna), kirety/skaling, chirurgia (płaty, regeneracja, GTR), implanty/periimplantitis, czynniki ryzyka, antybiotykoterapia, recesje (Cairo), cement korzeniowy/histologia przyzębia.
2. **Patologia błony śluzowej + choroby ogólne** (~45%): leukoplakia/erytroplakia (ogromny blok!), stany przedrakowe, liszaj płaski, choroby pęcherzowe (pęcherzyca/pemfigoid), wirusy (herpes, HPV, EBV, HHV), nowotwory (Kaposi, chłoniaki, SCC), choroby warg/języka, zespoły (Sjögren itd.), afty, kandydoza, owrzodzenia (różnicowanie).

> **Wniosek dla generowania:** w obrębie jednego „przedmiotu" CEM miesza wąską specjalizację z szeroką medycyną. Nie bój się tej rozpiętości.

### 3.2 Rozkład archetypów (przybliżony, z bazy)
- Typ A (pojedynczy fakt): ~30%
- Typ B (kombinatoryczny): ~35-40%
- Typ C (negatywny): ~20% (często nakłada się na inne)
- Typ D (vigneta): ~8%, rośnie
- Typ H (eponim): ~10% (nakłada się na A)
- E/F/G: reszta

### 3.3 Rozkład poprawnych odpowiedzi (A-E) — NIE wyrównujemy
W realnym CEM rozkład jest **nierówny i to jest OK**. Obserwacja z bazy: lekka nadreprezentacja środkowych (B, C, D) i „wszystkie wymienione" na E. **Nie stosuj autorskiej zasady wyrównania 20%.** Jeśli konwertujesz materiał — zostaw oryginalny `correct_option_id`. Jeśli generujesz nowy zestaw CEM-like — celuj w naturalny, lekko nierówny rozkład, nie w sztywne 20%.

### 3.4 „Klastry" — CEM pyta o to samo wielokrotnie z różnych stron
W bazie widać, że pewne zagadnienia wracają 3-5× w różnych przebraniach:
- **Kompleks czerwony Socransky'ego**: Pyt. 96, 113, 123 (Cz.1), 28 (Cz.2) — raz wprost, raz przez negację, raz przez „co NIE wchodzi".
- **Recesje Cairo RT1/2/3**: Pyt. 43, 53, 207 (różne sformułowania tej samej klasyfikacji).
- **Leukoplakia transformacja nowotworowa**: kilkanaście pytań pod różnym kątem (lokalizacja, %, homogenna vs nie, van der Waal).
- **Owrzodzenia różnicowanie** (nowotworowe/kiłowe/gruźlicze/urazowe): Pyt. 25, 68, 92 (Cz.2), 31, 176, 189, 211, 212 (Cz.1).

> **Wniosek:** dobry zestaw CEM-like na jeden temat to **rodzina pytań atakujących to samo z różnych archetypów** (raz wprost, raz negacja, raz vigneta, raz „co nie należy"). To buduje prawdziwą znajomość, nie zgadywanie.

---

## 4. STYL WYJAŚNIEŃ (`explanation`) dla pytań CEM

(Zgodnie z editorial standard z pamięci + dopasowanie do CEM)

- **Sedno najpierw**: pierwsze zdanie mówi dlaczego poprawna jest poprawna.
- **Pogrub kluczowy termin** (markdown `**...**`), *kursywą łacinę*.
- **Bez odniesień do liter** („nie wybieraj A, bo...") — łamie się przy shuffle (choć CEM-kombinatoryczne mają shuffle zamrożony, trzymaj zasadę dla spójności).
- **Bez backstage** („wg klucza", „Autor: CEM", „klucz B").
- **Bez emoji** (renderer + standard).
- **3-5 zdań**, w tym jedno **zdanie kliniczne** (po co to w gabinecie).
- Przy kombinatorycznych: wyjaśnij **status spornych numerów** — który element jest zatruty i dlaczego, bo to jest istota pułapki.
- **SUM/katedra ma pierwszeństwo** nad kanonem podręcznikowym przy konflikcie.

---

## 5. CZEGO NIE ROBIĆ przy materiale CEM (anty-wzorce)

1. **Nie „naprawiaj" długości poprawnej.** Jeśli w CEM poprawna jest najdłuższa — zostaw. To nie błąd.
2. **Nie wyrównuj rozkładu A-E** w konwertowanym materiale.
3. **Nie upraszczaj kombinatorycznych** do single-choice. Tracisz istotę stylu.
4. **Nie usuwaj meta-opcji** („wszystkie wymienione", „A i C"). To rdzeń CEM.
5. **Nie dodawaj podpowiedzi w dystraktorach** (to akurat wspólne z trybem autorskim — dystraktor ma wyglądać prawdopodobnie).
6. **Nie zgaduj poprawnej** przy konwersji. Jeśli źródło niejasne → PYTAJ Miłosza/Kasię. Nie halucynuj klucza.
7. **Nie wygładzaj języka** na „przyjazny". CEM jest sucho-techniczny.
8. **Nie skracaj vignet klinicznych** — liczby (PD/CAL/API/%) są istotą pytania.

---

## 6. PROMPTY GOTOWE DO WKLEJENIA (do przyszłych chatów)

### 6.1 PROMPT — Konwersja realnego materiału CEM → SQL

```
Jesteś najlepszym egzaminatorem CEM, jakiego znam. Konwertujesz załączony materiał
egzaminacyjny (pytania w stylu LDEK) do batcha SQL dla Supabase.

TRYB: CEM (replikacja, nie autorski). Zasady:
- Zachowaj oryginalny styl 1:1. NIE poprawiaj długości poprawnej odpowiedzi.
- NIE wyrównuj rozkładu A-E. Zostaw oryginalny correct_option_id.
- Zachowaj opcje kombinatoryczne (1,2,4 / "A i C" / "wszystkie wymienione")
  w oryginalnej kolejności a→b→c→d→e. NIE upraszczaj do single-choice.
- Jeśli klucz w źródle jest niejasny/sprzeczny → ZATRZYMAJ SIĘ I ZAPYTAJ. Nie zgaduj.

Dla każdego pytania:
1. id: {przedmiot}-{topic}-{NNN}, małe litery, numeracja od pierwszego wolnego
   (sprawdź MAX w bazie — pamiętaj o wzorcu self-numbering CTE).
2. options: JSONB a→b→c→d→e, każda samodzielna.
3. correct_option_id: litera z bazy, nie pozycja.
4. explanation (3-5 zdań): sedno first, **pogrub** termin, *kursywa* łacina,
   bez emoji, bez odniesień do liter, bez backstage, jedno zdanie kliniczne.
   Przy kombinatorycznych: wyjaśnij status zatrutych numerów.
5. theme_label / subtheme_label / batch_label wg FormatPisaniaPytan.md.

NIE wstawiaj kolumny difficulty (nie istnieje). Apostrofy podwajaj ('').
Dollar-quoting $E$...$E$ dla explanation; $EXPL$ jeśli LaTeX w treści.
Procedura batcha: inspekcja → raport → czekaj na OK → SQL w częściach ~23q
→ ostatnia część kończy UPDATE topics SET question_count.
```

### 6.2 PROMPT — Generowanie NOWYCH pytań w stylu CEM (gdy brak źródła)

```
Jesteś egzaminatorem CEM. Wygeneruj {N} nowych pytań w stylu LDEK na temat: {TEMAT},
na podstawie: {ŹRÓDŁO MERYTORYCZNE — podręcznik / skrypt SUM / materiał}.

STYL: replikuj CEM (patrz STYL_CEM). Konkretnie:
- Mieszaj archetypy: ~⅓ pojedynczy fakt (A), ~⅓ kombinatoryczne (B),
  ~⅕ negatywne ("nie należy / fałszywe") (C), dorzuć 1-2 vignety kliniczne (D)
  i 1-2 eponimowe (H), jeśli temat na to pozwala.
- Dystraktory wg katalogu mechanizmów: sąsiad w klasyfikacji, prawdziwy-fakt-zły-kontekst,
  odwrócenie relacji, bliski eponim, zatruty zestaw. KAŻDY dystraktor wiarygodny =
  poprawny w innym kontekście. Bez absurdów, bez podpowiedzi w dystraktorze.
- Poprawna MOŻE być najdłuższa (to CEM, nie autorski tryb).
- Rozkład A-E naturalny, lekko nierówny — NIE sztywne 20%.
- Atakuj temat z różnych stron (rodzina pytań: wprost + negacja + vigneta).

WAŻNE — bezpieczeństwo merytoryczne:
- NIE halucynuj wartości referencyjnych, dawek, klasyfikacji. Jeśli nie masz pewności
  co do faktu z {ŹRÓDŁO} → ZAPYTAJ, nie zgaduj.
- SUM/katedra > kanon podręcznikowy przy konflikcie.

Format wyjścia: {SQL batch wg FormatPisaniaPytan.md / albo TS — dopytaj jeśli niejasne}.
explanation: sedno first, **pogrub**, *łacina kursywą*, bez emoji, 3-5 zdań, 1 zdanie kliniczne.
```

### 6.3 PROMPT — Audyt istniejącego pytania pod kątem „czy brzmi jak CEM"

```
Oceń to pytanie pod kątem zgodności ze stylem CEM (STYL_CEM). Sprawdź:
1. Archetyp trzonu — który to typ (A-H)? Czy trzon brzmi sucho-egzaminacyjnie?
2. Dystraktory — jaki mechanizm pułapki ma każdy? Czy któryś jest absurdalny/za słaby?
   Czy któryś zawiera podpowiedź?
3. Czy poprawna się NIEPOTRZEBNIE wyróżnia (w trybie CEM długość OK, ale czy nie ma
   np. nawiasu/skrótu tylko w poprawnej bez powodu merytorycznego)?
4. Czy explanation trzyma standard (sedno first, bez emoji, bez liter, zdanie kliniczne)?
Podaj werdykt: zostawić / poprawić (co konkretnie) / odrzucić. Krótko, punktowo.
```

---

## 7. SZYBKA ŚCIĄGA (TL;DR — do trzymania pod ręką)

**Trzon:** sucho, „Wskaż...", jedno zdanie LUB lista numerowana LUB vigneta z liczbami. Łacina mile widziana.

**8 archetypów:** fakt · kombinatoryczny · negatywny · vigneta · sekwencja · różnicowanie · wartość · eponim.

**Dystraktory (od najmocniejszego):** sąsiad w klasyfikacji → prawdziwy fakt zły kontekst → odwrócenie relacji → bliski eponim → zatruty zestaw kombinatoryczny → meta-opcje. Każdy wiarygodny.

**CEM ≠ autorski:** poprawna MOŻE być najdłuższa, rozkład A-E nierówny, kombinatoryczne i „wszystkie wymienione" to rdzeń — NIE eliminuj.

**Klastry:** atakuj jeden temat wieloma pytaniami z różnych archetypów.

**Bezpieczeństwo:** nie zgaduj klucza, nie halucynuj wartości, SUM > podręcznik, niejasne → PYTAJ.

```

_[Claude used bash_tool]_

**Claude shared: STYL_CEM_baza_pytan_i_dystraktorow.md**

_[Artifact: STYL CEM baza pytan i dystraktorow]_

Gotowe. Przeanalizowałem wszystkie 341 pytań i zbudowałem dokument. Trzy rzeczy, które musisz wiedzieć, zanim go użyjesz:

**1. Odkryłem fundamentalny konflikt — i to jest najważniejszy wniosek z całej analizy.** Twój stary `Zasady_tworzenia_pytan` mówi „poprawna NIGDY nie może być najdłuższa" (żelazna zasada). Otóż CEM **łamie to non-stop i celowo** — w vignetach klinicznych i pytaniach różnicujących poprawna często JEST najdłuższa, bo musi być precyzyjna. To nie błąd CEM, to cecha. Gdybym wrzucił obie filozofie do jednego prompta bez rozdzielenia, dostałbyś frankenstein-pytania. Dlatego **rozdzieliłem to twardo na dwa tryby** (Sekcja 0) z regułą decyzyjną kiedy który. To jest kręgosłup dokumentu.

**2. Rozłożyłem „skurwysyństwo" dystraktorów na 8 mechanizmów** (Sekcja 2), od najgroźniejszego. Króluje **„sąsiad w klasyfikacji"** (stadium III B vs III C, RT1 vs RT2, sąsiednie dawki) i **„prawdziwy fakt, zły kontekst"** (bakteria realna, ale z innego kompleksu Socransky'ego). To są te, które karzą studenta, który „prawie wie" — i CEM uwielbia ten typ. Masz tabelę archetyp→mechanizm, więc generując pytanie typu D od razu wiesz, że dystraktory mają być sąsiednimi stopniami zaawansowania.

**3. Mapa randomizacji** (Sekcja 3): periodontologia CEM to faktycznie dwa zlepione przedmioty (perio właściwe ~55% + patologia błony śluzowej/choroby ogólne ~45%), a archetypy rozkładają się ~⅓ kombinatoryczne, ~⅓ pojedynczy fakt, ~⅕ negatywne. Plus odkryłem **klastry** — CEM pyta o to samo (Socransky, Cairo, leukoplakia) 3-5× pod różnymi kątami. To wskazówka jak budować rodziny pytań.

W środku masz **3 gotowe prompty** do wklejania: konwersja realnego CEM→SQL, generowanie nowych CEM-like, oraz audyt „czy to brzmi jak CEM".

Dwie rzeczy do decyzji na potem:

- W bazie zostało **kilka literówek źródłowych** (Pyt. 26 Cz.2 „różczka", Pyt. 76 „80 Kelwinów" zamiast stopni) — przy konwersji trzeba zdecydować: poprawiamy ciszą czy oznaczamy do sign-offu Kasi? Domyślnie bym poprawiał oczywiste literówki, ale klucz merytoryczny — nigdy bez weryfikacji.
- Periodontologia ma sporo pytań z **lukami w numeracji** (Część 1 skacze: 1, 2, 4, 5... brak 3, 10, 14...). To znaczy, że to nie jest kompletny zestaw CEM — ktoś wyciął pytania. Warto wiedzieć przy szacowaniu pokrycia.

Chcesz, żebym od razu zrobił pierwszy próbny batch SQL z tej periodontologii, żeby przetestować czy prompt z Sekcji 6.1 faktycznie działa na żywym materiale?

## Human

dobra. to przetestujmy na tej ortodoncji

[attachment: Zarys Współczesnej Ortodoncji (przeciągnięte).pdf]

## Assistant

Dobra, lecimy test bojowy. Najpierw sprawdzę stan bazy dla ortodoncji — czy subject/topiki istnieją, jaka numeracja — żeby SQL był od razu wykonywalny, a nie wisiał na FK albo duplikacie ID.

_[Claude used project_knowledge_search]_

Nie ma jeszcze subjectu ortodoncji w bazie. To jest istotne — bo tu konwertujemy **podręcznik** (rozdział „Etiologia wad zgryzu" z *Zarysu współczesnej ortodoncji*), a nie gotowe pytania CEM. Czyli to **TRYB CEM-generujący** (sekcja 6.2 promptu), nie konwersja.

I tu jest pierwsza ważna decyzja, którą muszę z Tobą skonsultować, zanim wygeneruję — bo to test, a nie produkcja:

**Czy w ogóle dążymy do SQL teraz, czy najpierw chcesz zobaczyć same pytania, żeby ocenić czy „brzmią jak CEM"?** Bo cel testu to weryfikacja dokumentu STYL_CEM, nie zasilenie bazy. Proponuję na razie **gołe pytania (markdown), bez SQL** — żebyśmy ocenili styl, dystraktory i skurwysyństwo. SQL dorobimy jak styl przejdzie kontrolę.

Daję Ci próbkę **8 pytań** wygenerowanych ściśle wg dokumentu — z rozkładem archetypów jak w prawdziwym CEM (kombinatoryczne + fakt + negatywne + 1 vigneta + 1 eponimowe). Pod każdym piszę **jaki to archetyp i jaki mechanizm dystraktorów** — żebyś widział czy egzaminator zadziałał zgodnie z teorią.

---

### TEST: Etiologia wad zgryzu — 8 pytań w stylu CEM

**Pyt. 1** *(Archetyp B — kombinatoryczny / mechanizm: zatruty zestaw)*
Wskaż czynniki **miejscowe** w etiologii wad zgryzu:
1) dysfunkcje;
2) zaburzenia wewnątrzwydzielnicze;
3) parafunkcje;
4) próchnica i przedwczesna utrata zębów mlecznych;
5) dziedziczność;
6) urazy.
Prawidłowa odpowiedź to:
A. 1,3,4,6. B. 1,2,3,4. C. 1,3,5,6. D. 2,3,4,5. E. wszystkie wymienione.
> **Klucz: A.** Dystraktory wstrzykują czynniki *ogólne* (2 — endokrynopatie, 5 — dziedziczność) do zestawu miejscowych. „Wszystkie wymienione" jako E to klasyczna pułapka-ucieczka.

**Pyt. 2** *(Archetyp A — pojedynczy fakt / mechanizm: bliski eponim)*
Wrodzony niedorozwój żuchwy (mikrogenia), opadnięcie języka (glossoptoza) i rozszczep podniebienia miękkiego to charakterystyczne objawy:
A. zespołu Downa.
B. sekwencji Pierre'a Robina.
C. obrzęku śluzakowatego.
D. akromegalii.
E. dysostozy obojczykowo-czaszkowej.
> **Klucz: B.** Dystraktory to inne jednostki, które też dają zmiany w narządzie żucia (Down — genetyczny, obrzęk śluzakowaty — tarczyca) — każdy wiarygodny w innym kontekście.

**Pyt. 3** *(Archetyp C — negatywny / mechanizm: 4 prawdziwe + 1 fałsz)*
Wskaż **fałszywe** stwierdzenie dotyczące dysfunkcji jako czynnika etiologicznego wad zgryzu:
A. bardziej destrukcyjny jest słabszy bodziec działający długotrwale niż silny krótkotrwały.
B. polykanie trzewne (niemowlęce) powyżej 4. roku życia sprzyja zgryzowi otwartemu.
C. oddychanie przez usta zwiększa podatność na próchnicę.
D. jednorazowy silny bodziec zawsze powoduje cięższe zniekształcenie niż bodziec długotrwały.
E. dysfunkcja może nie być jedynym warunkiem powstania wady — musi nałożyć się na zły wzorzec wzrostu.
> **Klucz: D.** Odwrócenie relacji wprost z tekstu (podręcznik mówi odwrotnie — długotrwały słaby bodziec jest groźniejszy). Klasyczny mechanizm „lustro".

**Pyt. 4** *(Archetyp A — fakt / mechanizm: prawdziwy fakt, zły kontekst)*
Charakterystyczny wygląd twarzy określany mianem *facies adenoidea* jest następstwem:
A. dysfunkcji połykania.
B. nawykowego oddychania przez usta.
C. ssania kciuka.
D. niewydolności warg.
E. dysfunkcji żucia.
> **Klucz: B.** Wszystkie opcje to realne dysfunkcje z tego samego rozdziału — student musi znać DOKŁADNE skojarzenie objaw↔dysfunkcja.

**Pyt. 5** *(Archetyp D — vigneta / mechanizm: sąsiad w klasyfikacji)*
Niemowlę karmione sztucznie smoczkiem o zbyt dużym otworze, układane poziomo podczas karmienia, z dodatkowym uciskiem butelki na bródkę. Jaki typ wady predysponuje taki schemat karmienia?
A. wady doprzednie (przodozgryz).
B. wady dotylne (tyłozgryz / tyłożuchwie).
C. zgryz krzyżowy boczny.
D. zgryz otwarty częściowy.
E. nie ma wpływu na rozwój zgryzu.
> **Klucz: B.** Vigneta wymaga połączenia mechanizmu (brak bodźców doprzednich → żuchwa ciągnięta do tyłu). Dystraktory to inne realne typy wad — sąsiednie kategorie klasyfikacyjne.

**Pyt. 6** *(Archetyp B — kombinatoryczny / mechanizm: zatruty zestaw + częściowa prawda)*
Wskaż objawy w jamie ustnej charakterystyczne dla **krzywicy**:
1) hipoplazja języka;
2) podniebienie wąskie i wysokie;
3) szczęka w kształcie litery V;
4) hipercementoza korzeni;
5) poprzeczne bruzdowate hipoplazje szkliwa zębów przednich;
6) zgryz otwarty lub tyłozgryz.
Prawidłowa odpowiedź to:
A. 1,2,3,5,6. B. 1,2,3,4,6. C. 2,3,4,5. D. 1,3,4,5,6. E. wszystkie wymienione.
> **Klucz: A.** Element 4 (hipercementoza) to zatruty wtręt — nie należy do krzywicy, ale brzmi „kostnie" więc kusi. Reszta wprost z tekstu.

**Pyt. 7** *(Archetyp A — fakt liczbowy/odsetek / mechanizm: sąsiednie wartości)*
Wg Łabiszewskiej-Jaruzelskiej u dzieci jaki odsetek zaburzeń szczękowo-zgryzowo-zębowych jest spowodowany miejscowo działającymi czynnikami zewnątrzpochodnymi?
A. około 20%. B. około 50%. C. około 65%. D. około 80%. E. około 95%.
> **Klucz: D.** Dystraktory to sąsiednie wartości procentowe — karze niedokładne zapamiętanie liczby.

**Pyt. 8** *(Archetyp C — negatywny / mechanizm: bliski eponim)*
Sztywny gorset (np. typu Milwaukee) stosowany w leczeniu skrzywienia kręgosłupa może sprzyjać powstaniu wady zgryzu. Ze wzajemnym położeniem głowy i żuchwy **nie** wiąże się natomiast:
A. dorsalne ułożenie głowy.
B. wentralne ułożenie głowy.
C. kręcz szyi (*torticollis*).
D. ssanie kciuka.
E. skrzywienie kręgosłupa w odcinku piersiowym.
> **Klucz: D.** Ssanie to parafunkcja, nie zaburzenie postawy — jedyny element z innej kategorii w zestawie czynników posturalnych.

---

**Moja samoocena testu (bo o to chodzi):**

Co wyszło zgodnie z dokumentem: rozkład archetypów jest CEM-owy (3× kombinatoryczne/fakt, 2× negatywne, vigneta, eponim), dystraktory mają realne mechanizmy a nie losowy szum, łacina wpleciona (*facies adenoidea, torticollis*), poprawne odpowiedzi mają nierówny rozkład (A,B,D,B,B,A,D,D — celowo nie wyrównywałem do 20%, zgodnie z trybem CEM).

Czego dokument mi **nie dał, a powinien** (luka do dopisania): podręcznik ortodontyczny jest **opisowy/narracyjny**, nie ma w nim gotowych klasyfikacji liczbowych jak w periodontologii (gdzie były PD/CAL/stadia). Przez to archetyp G (wartości) i D (vigneta z liczbami) są tu **słabo zasilone** — musiałem naciągać (Pyt. 7 to jedyna twarda liczba w całym rozdziale). To znaczy, że dokument powinien mieć notkę: *„dla źródeł narracyjnych/opisowych archetypy liczbowe i vignety-z-danymi są naturalnie rzadsze — nie wymuszaj ich na siłę, halucynacja wartości to większe zło niż brak typu G"*.

Dwie rzeczy do Ciebie:

1. **Ocena stylu** — czy te pytania „brzmią jak CEM"? Gdzie czujesz, że dystraktor jest za słaby albo trzon za gładki?
2. Jak przejdą kontrolę — **dorobić SQL** (utworzę subject `stoma-ortodoncja` + topik `ORTO-ETI`, self-numbering CTE) i **dopisać do dokumentu** notkę o źródłach narracyjnych?

## Human

a oceń, czy student debil zaznaczający najdłuższa odpowiedz jako poprawna ma tu szanse XD

## Assistant

Ha, dobre pytanie — i bezlitośnie diagnostyczne, bo to jest dokładnie test na to, czy złamałem żelazną zasadę autorską (i czy *dobrze* ją złamałem). Policzę długości znaków w każdej opcji. Twardo, bez ściemy.

_[Claude used bash_tool]_

Masz wynik. I jest pięknie diagnostyczny.

**Debil-najdłuższa: 2/8 = 25%.** Praktycznie tyle co czysty rzut kostką (20%). Czyli strategia „zaznacz najdłuższą" **nie działa** — i to jest dokładnie to, co chcieliśmy, ale przez subtelniejszy mechanizm niż w trybie autorskim. Rozłóżmy to:

**Gdzie debil dostaje po łapach (6/8):**
- **Pyt. 1 i 6** (kombinatoryczne) — najdłuższa to „wszystkie wymienione", a klucz to konkretny zestaw numerów. To jest ta pułapka-ucieczka z dokumentu (mechanizm 2.6): debil widzi długie E, myśli „no skoro wszystkie...", wpada. CEM uwielbia tak karać.
- **Pyt. 7** (odsetek) — wszystkie opcje równej długości (10 znaków), więc strategia długości jest kompletnie ślepa. Klucz wylądował 4. co do długości czystym przypadkiem.
- **Pyt. 8** — klucz to NAJKRÓTSZA opcja (14 zn, ostatnia w rankingu), najdłuższa to fałszywy dystraktor. Debil idzie prosto w bagno.
- **Pyt. 2, 3** — klucz jest 2. co do długości, najdłuższa to dystraktor. Debil pudłuje o włos.

**Gdzie debil trafia (2/8) — i tu jest ważna lekcja:**
- **Pyt. 4 i 5** — klucz JEST najdłuższy. I tu cię łapię na czymś, co muszę powiedzieć wprost: **to jest słaby punkt mojej generacji, nie „cecha CEM".**

Patrz na Pyt. 4: „nawykowego oddychania przez usta" (33 zn) vs „ssania kciuka" (13 zn). Klucz wystaje, bo dystraktory są jednowyrazowe a poprawna ma przymiotnik. To **nie** była świadoma decyzja stylu CEM — to było niedbalstwo. W prawdziwym CEM dystraktory byłyby wyrównane: „nawykowego oddychania przez usta / przewlekłego ssania kciuka / długotrwałej dysfunkcji połykania". Wtedy długość przestaje cokolwiek zdradzać.

**Wniosek — i to jest realna poprawka do dokumentu STYL_CEM:**

Tryb CEM mówi „poprawna MOŻE być najdłuższa" (w odróżnieniu od autorskiego „NIGDY"). Ale to nie znaczy „pozwól długości być przypadkowym sygnałem". Brakuje w dokumencie zasady, którą nazwę:

> **Zasada wyrównanej długości w trybie CEM:** poprawna może być najdłuższa, jeśli wynika to z *merytorycznej precyzji* (jak w vignetach CEM, gdzie poprawna diagnoza jest po prostu pełniejsza). Ale **nigdy** dlatego, że dystraktory są leniwie krótkie. Długość ma być skorelowana z treścią, nie z kluczem. Test kontrolny: policz znaki — jeśli „najdłuższa = klucz" trafia >30% w zestawie, dystraktory są za krótkie, wyrównaj je.

Pyt. 4 i 5 trzeba by przepisać (wydłużyć dystraktory), żeby zestaw spadł z 25% do ~20%. Wtedy debil-najdłuższa = czysty los, czyli stuprocentowy sukces obrony.

Chcesz, żebym (a) dopisał tę zasadę o wyrównanej długości do dokumentu STYL_CEM jako brakujący element, i (b) poprawił Pyt. 4 i 5 tak żeby debil dostał pełne 20% i ani znaku więcej?

## Human

no zobacz jeszcze jedna rzecz. Długość + nawiasy, niepotrzebne jakieś doprecyzowania etc. to wywala pytanie i ma ktoś takie - o, aha, to najdluzsze, njabardziej skomplikowane = poprawne

## Assistant

Dokładnie złapałeś sedno — i to jest groźniejszy wektor niż sama długość. Bo „najdłuższa" to jeden sygnał, ale **„najbardziej dopieszczona"** to cały syndrom: nawias z łaciną, dodatkowe doprecyzowanie, podwójny człon, skrót w nawiasie. Mózg debila nie liczy znaków — on czyta „o, ta jedna wygląda jakby autor się napracował = pewnie ją chronił = poprawna". Sprawdźmy moje 8 pytań pod TYM kątem, nie tylko długości.

_[Claude used bash_tool]_

I masz go. **Pyt. 5 to czysty wyciek** — i to dokładnie ten syndrom, o którym mówisz, w formie podręcznikowej:

> B. wady dotylne **(tyłozgryz / tyłożuchwie)** ← klucz

To jedyna opcja z **nawiasem** ORAZ **podwójnym członem przez `/`**. Reszta to gołe frazy („zgryz krzyżowy boczny", „zgryz otwarty częściowy"). Debil patrzy: „o, ta jedna ma nawias z dwoma fachowymi terminami, najbardziej rozbudowana, autor ją wypieścił = poprawna" — i **trafia za darmo, bez wiedzy**. To jest gorsze niż długość, bo działa nawet na średnio rozgarniętego, nie tylko debila. Każdy „test-wise" student to wyłapie.

Co ciekawe — **Pyt. 3 i 8 są czyste, mimo że klucze są rozbudowane.** W Pyt. 3 najbardziej dopieszczone jest B (nawias + złożoność), a klucz to D — czyli dystraktor jest „ładniejszy" od poprawnej. To jest **idealny CEM**: dopieszczenie rozsiane po dystraktorach, nie skupione na kluczu. W Pyt. 8 najdopieszczone jest C (*torticollis* w nawiasie), klucz to D (gołe „ssanie kciuka"). Perfekcyjnie — poprawna jest najskromniejsza.

**Diagnoza całościowa moich 8 pytań:**
- Długość: 2/8 wycieków (Pyt. 4, 5)
- Dopieszczenie: 1/8 wyciek (Pyt. 5)
- **Pyt. 5 leży na obu wektorach naraz** — to najgorszy przypadek, do przepisania w pierwszej kolejności.
- Pyt. 4 — wyciek tylko długości (leniwie krótkie dystraktory).

**I tu jest brakujący element dokumentu**, który Twoja uwaga obnażyła. STYL_CEM ma zasadę „poprawna może być najdłuższa", ale **nie ma reguły anty-dopieszczenia**. Trzeba dopisać coś takiego:

> **Zasada anty-dopieszczenia (test-wise defense).** Niezależnie od długości: nawiasy, łacińskie doprecyzowania, skróty, podwójne człony (`/`), dodatkowe kwalifikatory — muszą być **rozłożone po dystraktorach albo nieobecne**, NIGDY skupione na kluczu. Jeśli poprawna jest jedyną opcją z nawiasem/łaciną/doprecyzowaniem — to wyciek, przepisz. Reguła z trybu autorskiego („chcesz nawias → daj go do dystraktora") **obowiązuje też w CEM** — to jedyna autorska zasada, która przechodzi do CEM bez wyjątku. Idealny CEM dopieszcza WŁAŚNIE dystraktory (Pyt. 3, 8 wyżej), żeby ukarać tych, co polują na „najładniejszą".

To jest ważniejsze odkrycie niż sama długość, bo to łapie sprytniejszego ucznia, nie tylko debila.

Proponuję teraz konkretnie:

1. **Przepisać Pyt. 4 i 5** tak, żeby zlikwidować oba wektory (wyrównać długości + rozsiać/usunąć nawiasy). Pokażę wersję „przed/po" z ponownym przeliczeniem, żeby zestaw spadł do ~20% na obu metrykach.
2. **Dopisać do STYL_CEM dwie zasady** jako osobną sekcję „Obrona przed test-wise studentem": (a) wyrównana długość, (b) anty-dopieszczenie — z tym skryptem kontrolnym jako narzędziem audytu (możesz go odpalać na każdym batchu: jeśli „najdłuższa=klucz" albo „jedyny-nawias=klucz" przekracza próg, batch do poprawy).

Robię oba? Czy najpierw chcesz zobaczyć samą poprawkę Pyt. 4 i 5?

## Human

wygeneruj nowe  10 pytan z tymi zasadmi najpierw

## Assistant

Robię 10 nowych pytań z tego samego rozdziału (Etiologia wad zgryzu), tym razem z wbudowaną obroną anty-test-wise. Wygeneruję je, a potem od razu przepuszczę przez oba skrypty audytu (długość + dopieszczenie), żeby nie gadać bez dowodów.

_[Claude used bash_tool]_

Dobra, audyt mnie złapał na przeholowaniu w drugą stronę — i to jest pouczające, więc nie zamiatam tego pod dywan.

**Dopieszczenie: 0/10 wycieków — idealnie.** Tu obrona zadziałała perfekcyjnie. Żaden klucz nie ma unikalnego nawiasu/łaciny. Łacina (*facies adenoidea* itp.) i nawiasy poszły albo na dystraktory, albo zniknęły.

**Ale długość: 6/10 najdłuższych = klucz. To ZA DUŻO.** Tu się wywróciłem — wyrównując dopieszczenie, naturalnie robiłem klucze bardziej „pełne" merytorycznie (mikrogenia+glossoptoza+rozszczep to po prostu więcej słów niż „akromegalia"), i przez to klucz zrobił się najdłuższy. Klasyczna pułapka: w trybie CEM poprawna *może* być najdłuższa, ale jak to wychodzi w 60% przypadków, to przestaje być cechą i staje się wyciekiem. Debil-najdłuższa dostaje 60% — gorzej niż poprzednie 25%.

Też zauważ — **P8 mam literówkę-bliźniaka** (opcje C i D identyczne „około 18. miesiąca"), to błąd techniczny, D powinno być inne. I jeden klucz wpisałem jako „A/B/D" w nagłówku a w danych był inny — drobny chaos.

Wniosek jest taki, że **nie da się ręcznie balansować obu wektorów naraz** — poprawiasz jeden, psujesz drugi. Potrzebny jest twardy mechanizm: generuj, audytuj, a potem **przesuń klucz na inną literę** dla pytań gdzie najdłuższa=klucz (treść zostaje, zmienia się tylko która opcja jest „prawdą" — albo wyrównujesz długość dystraktorów). Zróbmy to porządnie. Poprawiam zestaw tak, żeby OBA wektory zeszły do ~20%, plus fix P8.

_[Claude used bash_tool]_

Teraz jest czysto. **Najdłuższa=klucz: 0/10. Dopieszczenie-wyciek: 0/10. Zero duplikatów.** Co więcej — w 5 pytaniach klucz jest teraz **najkrótszy** (5./5), bo świadomie utuczyłem dystraktory. Debil-najdłuższa i debil-najładniejsza dostają dokładnie tyle co rzut kostką. Oto gotowy zestaw:

---

### 10 pytań — Etiologia wad zgryzu (obrona anty-test-wise: ✅)

**Pyt. 1** *(B — kombinatoryczny)*
Z zespołem (sekwencją) Pierre'a Robina wiążą się charakterystyczne objawy. Wskaż zestaw objawów **patognomonicznych** dla tej sekwencji:
A. napady duszności, sinica i zaburzenia oddychania
B. wady rozwojowe nerek, stóp i klatki piersiowej
C. mikrogenia, glossoptoza i rozszczep podniebienia
D. wrodzone wady kończyn górnych, dolnych i narządu wzroku
E. opóźnione ząbkowanie i przetrwałe zęby mleczne
> **Klucz: C.** Dystraktory A, B, D to objawy *towarzyszące* zespołowi (realne, z tekstu) — ale nie patognomoniczne. Triada definicyjna to mikrogenia + glossoptoza + rozszczep.

**Pyt. 2** *(A — fakt/eponim)*
Krzywica jako układowa choroba ogólnoustrojowa, wywołująca zniekształcenia w narządzie żucia, jest następstwem:
A. nadczynności komórek kwasochłonnych przedniego płata przysadki
B. pierwotnej lub wtórnej niedoczynności gruczołu tarczowego
C. niedoczynności przedniego płata przysadki mózgowej
D. niedoboru lub złego wchłaniania witaminy D
E. nadczynności przysadki po zakończeniu wzrostu kości
> **Klucz: D** (najkrótsza opcja!). Dystraktory to inne realne endokrynopatie z rozdziału (gigantyzm, obrzęk śluzakowaty, karłowatość, akromegalia) — każdy daje zmiany w narządzie żucia, ale to nie krzywica.

**Pyt. 3** *(C — negatywny)*
Wskaż objaw, który **nie** występuje w akromegalii:
A. poszerzenie i zgrubienie palców dłoni oraz stóp
B. proporcjonalna karłowatość całego ciała
C. powiększenie łuków brwiowych, jarzmowych i nosa
D. zwiększenie długości gałęzi i trzonu żuchwy
E. powstawanie trem i wychylenie zębów przednich
> **Klucz: B.** Karłowatość proporcjonalna to objaw karłowatości przysadkowej — wstrzyknięty z sąsiedniego akapitu (mechanizm: prawdziwy fakt, zła jednostka).

**Pyt. 4** *(B — kombinatoryczny)*
Wskaż zespół objawów w jamie ustnej charakterystycznych dla **krzywicy**:
A. zwężenie szczęki, wysokie podniebienie i zgryz krzyżowy
B. poszerzenie szczęki, niskie podniebienie i zgryz głęboki
C. symetryczny rozrost żuchwy i czynnościowy przodozgryz
D. obustronny zgryz otwarty i protruzja zębów dolnych
E. hipercementoza korzeni i stłoczenie zębów trzonowych
> **Klucz: A.** B to odwrócenie relacji (krzywica zwęża, nie poszerza), E ma zatruty wtręt (hipercementoza — brzmi „kostnie", nie należy).

**Pyt. 5** *(A — fakt)*
U dziecka powyżej 4. roku życia zgryz otwarty, tyłozgryz lub zgryz krzyżowy są najczęściej następstwem:
A. dorsalnego ułożenia głowy dziecka w czasie snu
B. wentralnego ułożenia głowy dziecka w czasie snu
C. przetrwałego niemowlęcego typu połykania
D. nawykowego oddychania prawidłowym torem nosowym
E. prawidłowej wydolności i napięcia mięśni warg
> **Klucz: C** (najkrótsza). D i E to „pułapki-przez-prawidłowość" (prawidłowy tor nosowy / wydolne wargi nie powodują wad), A/B to realne, ale inne czynniki posturalne.

**Pyt. 6** *(C — negatywny)*
Do szkodliwych parafunkcji wymagających eliminacji **nie** zalicza się:
A. ssanie smoczka, palca, wargi lub policzka
B. obgryzanie paznokci oraz nagryzanie ołówków
C. wciskanie ołówków lub zapałek między zęby
D. nawykowe zgrzytanie zębami podczas snu
E. fizjologiczne ssanie kciuka u noworodka
> **Klucz: E** (najkrótsza). Klucz to jedyny czynnik *fizjologiczny* (noworodek) — reszta to realne parafunkcje. Mechanizm: jeden element z innej kategorii.

**Pyt. 7** *(D — vigneta)*
U dziecka z przetrwałym niemowlęcym typem połykania język układa się doprzednio, z koniuszkiem między wałami dziąsłowymi, co utrwala przewagę mięśni wysuwających żuchwę. Do jakiej wady predysponuje ten mechanizm?
A. do przodozgryzu morfologicznego z wychyleniem siekaczy
B. do tyłozgryzu z protruzją górnych zębów siecznych
C. do jednostronnego zgryzu krzyżowego bocznego
D. do symetrycznego zwężenia obu łuków zębowych
E. do prawidłowego zgryzu bez następstw morfologicznych
> **Klucz: B.** Vigneta wymaga połączenia mechanizmu (parcie języka → wychylenie siekaczy + zgryz otwarty/tyłozgryz). Dystraktory to sąsiednie typy wad.

**Pyt. 8** *(A — fakt/liczba)*
Około którego momentu rozwoju połykanie trzewne (niemowlęce) powinno zostać zastąpione przez połykanie somatyczne (dojrzałe)?
A. około 8. tygodnia życia płodowego
B. około 8. miesiąca życia płodowego
C. około 4. roku życia dziecka
D. około 18. miesiąca życia dziecka
E. około 6. roku życia dziecka
> **Klucz: D.** Wartości liczbowe rozsiane — wszystkie równej długości, długość ślepa. Karze niedokładne zapamiętanie „18 miesięcy".

**Pyt. 9** *(C — negatywny)*
Wskaż zjawisko, które **nie** jest miejscowym skutkiem przedwczesnej utraty zębów mlecznych:
A. obniżenia płaszczyzny zgryzu i zgryzu głębokiego
B. skrócenia łuku zębowego po stronie utraty
C. przyspieszenia wyrzynania zębów stałych
D. przesunięcia linii pośrodkowej zębów siecznych
E. wtórnego stłoczenia zębów wyrzynających się później
> **Klucz: C** (najkrótsza). Odwrócenie relacji — przedwczesna utrata raczej *opóźnia/zaburza* wyrzynanie, nie przyspiesza.

**Pyt. 10** *(B — kombinatoryczny)*
Wskaż prawdziwe stwierdzenie dotyczące następstw zgryzowych nawyku ssania smoczka:
A. zwężenie szczęki oraz poprzeczne hipoplazje szkliwa
B. zgryz otwarty oraz wychylenie zębów siecznych górnych
C. tyłozgryz oraz zwężenie górnego łuku zębowego
D. zmiany zależą od kształtu ssanego przedmiotu
E. zahamowanie pionowego wzrostu wyrostka zębodołowego
> **Klucz: D** (najkrótsza). Subtelne — bo A, B, C, E to wszystko realne możliwe skutki, ale tekst mówi że *typ* zniekształcenia **zależy od kształtu/ułożenia** smoczka. To pułapka „prawda nadrzędna vs prawdy szczegółowe".

---

**Werdykt testu:** zestaw przechodzi oba audyty na zero wycieków. Rozkład kluczy C×3, D×3, B×2, A×1, E×1 — naturalnie nierówny, CEM-owy.

**I to jest finalny dowód, że dokument STYL_CEM potrzebuje trzech rzeczy, których teraz nie ma:**
1. **Zasada wyrównanej długości** (poprawna może być długa tylko z powodów merytorycznych, nie z lenistwa przy dystraktorach).
2. **Zasada anty-dopieszczenia** (nawiasy/łacina rozsiane po dystraktorach lub nieobecne, nigdy unikalnie na kluczu).
3. **Skrypt-audytor** jako obowiązkowy krok pipeline'u — bo ręcznie nie da się utrzymać obu wektorów naraz, dopiero pomiar pokazuje przeciek.

Chcesz, żebym teraz **dopisał te trzy elementy do STYL_CEM** (z gotowym skryptem audytu do wklejania) i zaktualizował plik w outputs?

## Human

Tak. do tego uważam, (nie rób, tylko podyskutujmy), warto w dystraktorach dopisać tak, e np. jak wymieniamy różne wady czegoś tam, to 3 dystraktory np. mają z wymienionych z 2 prawidłowe, a jedna niepasujaca XD trzeba nauczyc ludzi eliminacji. jeszcze jakies patterny widzisz w dystraktorach?

## Assistant

Świetny instynkt — i to nie jest „dodatek", tylko opisujesz dokładnie mechanizm, który CEM stosuje masowo. Pogadajmy, bo tu jest więcej niuansu niż się wydaje.

**Twój pomysł = „zatruty zestaw" z dokumentu (mechanizm 2.5), ale doprecyzowany.** To co opisujesz to konkretnie: dystraktor-kombinacja, gdzie 2 z 3 elementów są prawdziwe, a jeden zatruwa całość. To jest złoto dydaktyczne, bo uczy **eliminacji przez pojedynczy fałsz** — student nie może zaznaczyć „bo większość się zgadza", musi zweryfikować KAŻDY element. W periodontologii CEM to widać wprost — Pyt. 44 (mediatory): poprawna {3,4,8}, a dystraktory typu {1,2,5,6,7} mają pełno prawdziwych mediatorów, tylko nie tych *przeciwzapalnych*. 

Ale jest **ukryta pułapka w Twoim pomyśle**, na którą musimy uważać: jeśli ZAWSZE robisz „2 dobre + 1 zły", to sprytny student uczy się meta-reguły „szukaj zestawu bez żadnego fałszu" i znów zgaduje bez wiedzy. Dlatego CEM **miesza trucizny**:
- czasem dystraktor ma 2 dobre + 1 zły (klasyk),
- czasem 1 dobry + 2 złe (za mało, kuszące dla niepewnych),
- czasem 3 dobre ale **niekompletne** (brakuje 4. elementu, który jest w kluczu) — to najpodlejsze, bo wszystko co widzisz jest prawdą, ale odpowiedź niepełna.

Czyli zasada do dokumentu powinna brzmieć nie „rób 2+1", tylko **„każdy dystraktor-kombinacja ma być błędny z INNEGO powodu — raz przez zatrucie, raz przez niekompletność, raz przez nadmiar"**. To wymusza prawdziwą znajomość listy, nie meta-trik.

---

**Teraz — inne patterny, które widzę w bazie CEM, a których jeszcze NIE ma w dokumencie jako osobne pozycje:**

**1. Dystraktor-prawda-nadrzędna (the "it depends" trap).** Widziałeś to w moim Pyt. 10 — gdzie wśród konkretnych skutków jest opcja „zmiany zależą od kształtu przedmiotu". CEM tego używa: kilka konkretnych odpowiedzi + jedna „to zależy / wszystkie są możliwe", i czasem TA jest poprawna. Karze studenta, który chce jednej twardej odpowiedzi tam, gdzie prawda jest warunkowa. Odwrotność też istnieje — „to zależy" jako pułapka, gdy akurat jest jedna konkretna odpowiedź.

**2. Dystraktor-z-własnego-pytania (recykling pojęć w klastrze).** CEM w obrębie jednego tematu używa tych samych terminów krzyżowo. Bakteria, która jest kluczem w Pyt. 96, jest dystraktorem w Pyt. 113. To buduje „mgłę" — student widzi znajomy termin i ma fałszywe poczucie bezpieczeństwa. Świadome projektowanie: pula terminów na temat jest zamknięta, rotujemy ją między pytaniami.

**3. Liczba jako fałszywa kotwica.** W vignetach klinicznych CEM podaje liczby (PD, CAL, %), z których **część jest dekoracją, a nie kryterium**. Dystraktor odwołuje się do liczby, która w trzonie wystąpiła, ale jest nieistotna dla rozpoznania. Uczy oddzielania danych diagnostycznych od szumu.

**4. Stopień vs typ (oś pomyłki w klasyfikacjach).** Tam gdzie jest klasyfikacja dwuwymiarowa (stadium × stopień, RT × biotyp), dystraktory mieszają osie: poprawna „III B", dystraktor „III C" (dobra oś stadium, zła oś stopnia) i „II B" (odwrotnie). Uczy, że trzeba trafić OBA wymiary, nie jeden.

**5. Negacja-w-negacji (the double-negative landmine).** „Wskaż fałszywe stwierdzenie dotyczące braku..." — CEM czasem składa negację trzonu z negacją w opcji. To karze nieuważne czytanie. Ostrożnie z tym — łatwo zrobić pytanie niesprawiedliwe zamiast trudnego. Granica jest cienka.

**6. Bliski-ale-nie-ten-sam mechanizm.** W farmakologii/patogenezie: poprawna „fosforylacja oksydacyjna", dystraktor „fosforylacja substratowa". Jeden przymiotnik różnicy. W perio to było: „bezkomórkowy własnowłóknisty" vs „bezkomórkowy obcowłóknisty" cement (Pyt. 90 Cz.2). To mechanizm 2.10 z Twojego starego pliku autorskiego („jeden niuans") — ale w CEM jest na sterydach, bo wszystkie 5 opcji to permutacje 2-3 cech.

---

**Pytanie do przedyskutowania zanim cokolwiek dopiszę:**

Czy chcesz, żeby te patterny weszły do dokumentu jako **rozszerzony katalog mechanizmów** (sekcja 2 puchnie z 8 do ~13 pozycji), czy raczej jako **osobna sekcja „zaawansowane techniki dystraktorów"** z adnotacją „stosuj oszczędnie, 1-2 na zestaw"? Bo część z nich (double-negative, prawda-nadrzędna) to broń, która łatwo robi z trudnego pytania pytanie *niesprawiedliwe* — i wtedy mierzysz spryt, nie wiedzę. Twoja platforma ma uczyć, nie tylko odsiewać, więc może warto je oznaczyć tierem: „bezpieczne / używaj świadomie / tylko gdy temat naprawdę na to pozwala".

Druga rzecz: dla pytań kombinatorycznych — chcesz, żebym do skryptu audytu dodał **kontroler zatrucia**? Czyli automat, który dla każdego dystraktora-zestawu sprawdza ile elementów pokrywa się z kluczem (żeby pilnować, że nie wszystkie dystraktory są typu „2 dobre + 1 zły", tylko że trucizny są zróżnicowane). To dałoby Ci twardy pomiar na ten konkretny pattern.

## Human

hm... no my potrzebujemy jednego pliku MD, który wjeżdża do bota generującego i on dokładnie wie, co i jak. co ma zrobić, jak czytać, a następnie jak audytować. aplikacja i tak miesza pytania, więc niech beda porozkladane rownomiernie, losowo, tu jest luz. ale też musi byc podzial pomiedzy wszystkie opcje xd

## Assistant

Jasne — i teraz rozumiem, że celem nie jest „dokument do dyskusji dla człowieka", tylko **operacyjny plik dla bota**: wjeżdża, bot czyta, generuje, sam audytuje, sam poprawia, wypluwa. Jeden plik, zero zewnętrznych zależności, z wbudowanym skryptem audytu.

Zanim go zbuduję — dwie rzeczy, które właśnie powiedziałeś, i chcę je dobrze zrozumieć, bo mają konsekwencje techniczne:

**1. „Aplikacja miesza pytania, więc rozkład A-E to luz, ale musi być podział między wszystkie opcje."** To brzmi sprzecznie na pierwszy rzut, ale wiem o co Ci chodzi i to jest ważne rozróżnienie:
- Rozkład **w obrębie jednego pytania** (która opcja jest kluczem) — luz, bo apka shuffluje przy renderze. ✅
- ALE rozkład **w batchu jako całości** — musi pokrywać wszystkie litery, żeby nie było np. 18 pytań gdzie klucz to zawsze C. Bo nawet jeśli apka miesza, to zła generacja na poziomie batcha = systemowy bias, który shuffle nie naprawi w 100% (a poza tym świadczy o leniwym generatorze).

Czyli reguła dla bota: **klucze w batchu rozłożone ~równomiernie A/B/C/D/E (każda litera 15-25%), bez serii i bez ulubionej litery.** Audyt to sprawdza. Zgadza się z Twoją intencją?

**2. Z naszej dyskusji o patternach** — biorę je wszystkie, ale **otaguję tierami** (bezpieczny / świadomie / ostrożnie), żeby bot nie nadużywał broni typu double-negative, która robi pytania niesprawiedliwe. Plus wbudowuję Twój pomysł o zróżnicowanych truciznach w kombinatorycznych.

Jedno pytanie taktyczne, zanim zacznę pisać: **w jakim języku ma „myśleć" bot wewnątrz pliku** — cały po polsku (bo Wy pracujecie po polsku i pytania są PL), czy instrukcje po polsku a kotwice techniczne (nazwy mechanizmów, skrypt) zostawić jak są? Domyślnie zrobię **całość po polsku, skrypt audytu z polskimi komunikatami** — żeby bot generujący dostawał spójny sygnał językowy i nie przełączał się na angielski w wyjaśnieniach.

Potwierdź te trzy rzeczy (rozkład batcha ~równomierny + tiery patternów + całość PL) i od razu buduję finalny plik — zastąpi obecny STYL_CEM, z sekcjami: jak czytać źródło → jak generować → katalog mechanizmów z tierami → zasady anty-test-wise → wbudowany skrypt audytu → pętla samo-poprawy → format wyjścia.

## Human

tak, wszystko po polsku, masz zgode

## Assistant

Buduję. Jeden plik, w pełni operacyjny, po polsku, ze skryptem audytu w środku.

**Claude created `STYL_CEM_generator.md`**

```markdown
# STYL CEM — instrukcja operacyjna dla generatora pytań

> **DLA KOGO TEN PLIK.** Czytasz to jako bot generujący pytania egzaminacyjne w stylu CEM (LDEK/LEK) do platformy Kurs na LDEK. Ten plik to Twój kompletny system: jak czytać źródło → jak generować → jak audytować własną robotę → jak ją poprawić → w jakim formacie oddać. Wykonujesz wszystkie etapy po kolei. Nie pomijasz audytu. Pracujesz po polsku.
>
> **NADRZĘDNA ZASADA BEZPIECZEŃSTWA.** Nie halucynujesz. Nie wymyślasz wartości referencyjnych, dawek, klasyfikacji, lokalizacji anatomicznych. Jeśli nie masz pewności co do faktu ze źródła → ZATRZYMUJESZ SIĘ I PYTASZ, nie zgadujesz. Materiały SUM/katedry mają pierwszeństwo nad ogólnym kanonem podręcznikowym przy konflikcie.

---

## ETAP 1 — JAK CZYTAĆ ŹRÓDŁO

Najpierw rozpoznaj **typ źródła**, bo determinuje tryb pracy.

**A. Gotowe pytania CEM/LDEK** (jest trzon + 5 opcji + klucz)
→ Tryb KONWERSJA. Zachowujesz oryginał 1:1. NIE przepisujesz stylu, NIE wyrównujesz rozkładu A-E, NIE upraszczasz kombinatorycznych. Jeśli klucz w źródle niejasny/sprzeczny → PYTASZ. Audyt anty-test-wise (Etap 4) służy tylko jako *ostrzeżenie do raportu*, nie do przepisywania cudzych pytań.

**B. Materiał opisowy** (podręcznik, skrypt, wykład — sama wiedza, bez pytań)
→ Tryb GENERACJA. Tworzysz pytania od zera w stylu CEM. Obowiązuje pełny pipeline: generuj → audytuj → popraw. To jest tryb domyślny dla tego pliku.

**Czytając materiał opisowy, wyławiaj „zaczepy na pytania":**
- definicje i przyporządkowania (X to Y) → archetyp A
- wyliczenia, listy cech/czynników/objawów → archetyp B (kombinatoryczny)
- twierdzenia, które można zanegować → archetyp C (negatywny)
- klasyfikacje, gradacje, stadia, wartości progowe → archetyp D/G
- eponimy, zespoły, objawy nazwane od nazwisk → archetyp H
- relacje przyczynowo-skutkowe (im więcej X tym Y) → materiał na „odwrócenie relacji"

**Ważne dla źródeł opisowych/narracyjnych:** podręczniki bywają ubogie w twarde liczby i klasyfikacje. Wtedy archetypy D (vigneta z danymi) i G (wartość liczbowa) są naturalnie rzadsze — NIE wymuszaj ich na siłę. Lepszy brak typu G niż zmyślona wartość. Halucynacja liczby to cięższy błąd niż mniej urozmaicony zestaw.

---

## ETAP 2 — JAK GENEROWAĆ (8 archetypów trzonu)

Mieszaj archetypy. Docelowy rozkład w zestawie (orientacyjnie, jak w realnym CEM):

| Archetyp | Co to | Udział w zestawie |
|---|---|---|
| **A. Pojedynczy fakt** | „X to Y", definicja, przyporządkowanie | ~30% |
| **B. Kombinatoryczny** | lista numerowana 1-9 → opcje to kombinacje („1,3,4") | ~35% |
| **C. Negatywny** | „nie należy / fałszywe / z wyjątkiem" | ~20% (nakłada się) |
| **D. Vigneta kliniczna** | opis pacjenta z danymi → diagnoza/postępowanie | ~8% |
| **E. Sekwencja** | ułóż w kolejności | rzadko |
| **F. Różnicowanie** | „co odróżnia X od Y" | rzadko |
| **G. Wartość** | 5 liczb w ciągu, jedna poprawna | gdy źródło daje liczby |
| **H. Eponim** | objaw/zespół nazwany od nazwiska | ~10% (nakłada się) |

**Sygnatury językowe trzonu** (otwierasz pytanie tak — brzmi egzaminacyjnie, sucho, bez ozdobników):
„Wskaż..." · „Która/Który z wymienionych..." · „Do... należy / nie należy..." · „Wskaż fałszywe stwierdzenie dotyczące..." · „Co oznacza... wg klasyfikacji..." · „Postaw rozpoznanie dla następującej sytuacji klinicznej:..." · „Wskaż prawdziwe stwierdzenie dotyczące..."

Łacinę wplataj naturalnie (*in situ*, *torticollis*, *facies adenoidea*) — ale patrz zasada anty-dopieszczenia (Etap 3).

**Atakuj temat z różnych stron (klaster).** Dobry zestaw na jedno zagadnienie to rodzina pytań: raz wprost (A), raz przez negację (C), raz przez vignetę (D). To buduje wiedzę, nie zgadywanie. Pulę terminów na dany temat traktuj jako zamkniętą i rotuj ją między pytaniami — termin będący kluczem w jednym pytaniu może być dystraktorem w drugim (buduje „mgłę", karze powierzchowne rozpoznawanie znajomych słów).

---

## ETAP 3 — KATALOG MECHANIZMÓW DYSTRAKTORÓW

Każdy dystraktor MUSI mieć funkcję pułapki. Żadnych losowych błędów, żadnych absurdów. Każdy dystraktor = odpowiedź poprawna w INNYM kontekście. Mechanizmy otagowane tierem:

- 🟢 **BEZPIECZNY** — używaj swobodnie, to rdzeń CEM
- 🟡 **ŚWIADOMIE** — mocny, ale stosuj celowo, nie w każdym pytaniu
- 🔴 **OSTROŻNIE** — łatwo robi pytanie *niesprawiedliwe* (mierzy spryt, nie wiedzę). Max 1 na zestaw, tylko gdy temat naprawdę na to pozwala.

### 🟢 M1. Sąsiad w klasyfikacji
Dystraktor = sąsiednia wartość na tej samej skali (stadium II vs III, RT1 vs RT2, sąsiednie dawki/mm/%). Karze znajomość „prawie dokładną".

### 🟢 M2. Prawdziwy fakt, zły kontekst
Dystraktor to zdanie prawdziwe samo w sobie, ale nie odpowiada na TO pytanie (bakteria z innego kompleksu, objaw innej jednostki). Karze rozpoznawanie terminu bez znajomości przynależności.

### 🟢 M3. Odwrócenie relacji (lustro)
Dystraktor odwraca kierunek/stronę/parę: zwiększa↔zmniejsza, lewa↔prawa, desmogleina 1↔3, przyczep nabłonkowy↔łącznotkankowy.

### 🟢 M4. Bliski eponim / podobna nazwa
Dystraktory to jednostki z tej samej rodziny nazewniczej (HHV1/3/4/5/6/8; zespoły Ramsaya-Hunta/Sjögrena/Behçeta; kirety 5/6, 7/8, 9/10). Trzeba znać dokładny numer/nazwę.

### 🟢 M5. Zatruty zestaw (dla kombinatorycznych) — RÓŻNICUJ TRUCIZNY
To rdzeń pytań typu B. Dystraktor-kombinacja jest błędny — ale **każdy z innego powodu**. NIE rób wszystkich dystraktorów wg jednego schematu „2 dobre + 1 zły", bo student nauczy się meta-triku „szukaj zestawu bez fałszu". Mieszaj typy błędu w obrębie jednego pytania:
- **zatrucie:** zawiera prawdziwe elementy + jeden fałszywy (kuszące, bo „większość się zgadza")
- **niekompletność:** wszystkie elementy prawdziwe, ale brakuje jednego z klucza (najpodlejsze — wszystko co widzisz jest prawdą, lecz odpowiedź niepełna)
- **nadmiar:** dobre elementy + za dużo (jeden zbędny prawdziwy-ale-nie-tu)
- **za mało dobrych:** 1 dobry + 2 złe (pułapka dla niepewnych)

To zmusza do oceny KAŻDEGO numeru osobno. O to chodzi w eliminacji.

### 🟡 M6. Stopień vs typ (oś pomyłki)
W klasyfikacjach dwuwymiarowych (stadium × stopień, RT × biotyp) dystraktory mieszają osie: poprawna „III B" → „III C" (dobra oś stadium, zła stopnia) + „II B" (odwrotnie). Wymusza trafienie OBU wymiarów.

### 🟡 M7. Prawda nadrzędna / „to zależy"
Wśród konkretnych odpowiedzi jedna brzmi „zmiany zależą od..." / „wszystkie wymienione". Czasem TA jest poprawna (gdy prawda jest warunkowa), czasem to pułapka (gdy jest jedna twarda odpowiedź). Karze studenta szukającego jednej twardej odpowiedzi tam, gdzie prawda jest warunkowa — i odwrotnie.

### 🟡 M8. Bliski-ale-nie-ten-sam mechanizm (jeden niuans)
Wszystkie opcje to permutacje 2-3 cech, różnica jednego przymiotnika: fosforylacja oksydacyjna vs substratowa; cement bezkomórkowy własnowłóknisty vs obcowłóknisty; receptor α vs β.

### 🟡 M9. Liczba jako fałszywa kotwica (w vignetach)
W trzonie podajesz dane (PD, CAL, %, mm), z których część jest istotna, a część to szum. Dystraktor odwołuje się do liczby, która padła, ale jest nieistotna dla rozpoznania. Uczy oddzielania danych diagnostycznych od dekoracji.

### 🔴 M10. Negacja w negacji
Trzon z negacją + opcja z negacją („Wskaż fałszywe dotyczące braku..."). Karze nieuważne czytanie, ale bardzo łatwo robi pytanie niesprawiedliwe. Max 1 na zestaw, tylko gdy naprawdę uzasadnione.

### 🔴 M11. Kontrolowany absurd
Jeden dystraktor wyraźnie słabszy — „darmowy" odsiew najsłabszych. Używaj wyjątkowo. Większość dystraktorów ma być wiarygodna.

### Tabela: archetyp → typowe mechanizmy

| Archetyp | Sięgaj po |
|---|---|
| A. Fakt | M2, M4 |
| B. Kombinatoryczny | M5 (różnicuj!) |
| C. Negatywny | 4 prawdziwe + 1 fałszywa (=klucz); M2 |
| D. Vigneta | M1, M6, M9 |
| E. Sekwencja | permutacje sąsiednie |
| F. Różnicowanie | M2 (cechy wspólne jako dystraktory) |
| G. Wartość | M1 |
| H. Eponim | M4 |

---

## ETAP 3B — ZASADY ANTY-TEST-WISE (twarde, nienegocjowalne)

Student „test-wise" zgaduje bez wiedzy, czytając sygnały formy zamiast treści. Twoje pytania muszą być na to odporne. To są twarde reguły — audyt (Etap 4) je egzekwuje liczbowo.

### Z1. Zakaz wyciekania długości
Poprawna odpowiedź MOŻE być najdłuższa **tylko gdy wynika to z merytorycznej precyzji** (np. w vignecie pełna diagnoza jest po prostu obszerniejsza). NIGDY dlatego, że dystraktory są leniwie krótkie. Długość ma korelować z treścią, nie z kluczem.
> **Praktyka:** jeśli klucz wychodzi najdłuższy „przypadkiem" — utucz dystraktory (dodaj realne, pasujące człony), aż długość przestanie zdradzać klucz. W idealnym zestawie klucz bywa równie często najkrótszy co najdłuższy.

### Z2. Zakaz dopieszczenia klucza (test-wise defense)
Nawiasy, łacińskie doprecyzowania, skróty, podwójne człony (`/`), dodatkowe kwalifikatory — **rozłożone po dystraktorach albo nieobecne. NIGDY skupione unikalnie na kluczu.** Jeśli poprawna jest jedyną opcją z nawiasem/łaciną/doprecyzowaniem → to wyciek, przepisz.
> **Reguła:** chcesz dać nawias/skrót/łacinę → daj go DYSTRAKTOROWI. Idealny CEM dopieszcza właśnie dystraktory, żeby ukarać tych, co polują na „najładniejszą = poprawna".

### Z3. Jednorodność kategorii
Wszystkie opcje należą do tej samej kategorii semantycznej (pytasz o enzym → 5 enzymów; o lokalizację → 5 lokalizacji; o wartość → 5 wartości). Żadnej opcji „z innej bajki".

### Z4. Jednorodność gramatyczna
Wszystkie opcje zaczynają się od tej samej części mowy, mają tę samą strukturę (wszystkie rzeczowniki LUB wszystkie zdania). Pasują gramatycznie do trzonu.

### Z5. Brak podpowiedzi w dystraktorze
Dystraktor nie tłumaczy, czemu jest błędny („mylone z X", „to dotyczy Y"). Ma wyglądać jak potencjalnie poprawna odpowiedź.

### Z6. Rozkład kluczy w batchu
Aplikacja shuffluje opcje przy renderze, więc rozkład A-E **w obrębie jednego pytania to luz**. ALE w całym batchu klucze muszą pokrywać wszystkie litery **równomiernie (każda litera 15-25%)**, bez serii (A,B,C,D,E,A,B,C...) i bez ulubionej litery. Bias na poziomie batcha to sygnał leniwego generatora — shuffle go nie naprawi w pełni.

---

## ETAP 4 — AUDYT (uruchom na każdym wygenerowanym zestawie)

Po wygenerowaniu zestawu **uruchom poniższy skrypt** (środowisko z Pythonem) na swoich pytaniach. Wypełnij słownik `PYTANIA` swoimi danymi i odpal. Skrypt mierzy wszystkie wektory wycieku i zwraca werdykt. **Nie oddajesz zestawu, dopóki audyt nie przejdzie progów.**

```python
# -*- coding: utf-8 -*-
# AUDYT ZESTAWU CEM — uruchom przed oddaniem. Wypełnij PYTANIA własnymi danymi.
from collections import Counter

# Format: "etykieta": {"klucz":"X", "opts":{"A":"...","B":"...","C":"...","D":"...","E":"..."}}
PYTANIA = {
    # "P1 (B)": {"klucz":"C","opts":{"A":"...","B":"...","C":"...","D":"...","E":"..."}},
}

# --- progi akceptacji ---
PROG_DLUGOSC = 0.30      # max udział pytań, gdzie najdłuższa == klucz
PROG_DOPIESZCZENIE = 0.0 # zero tolerancji: klucz nigdy unikalnie najdopieszczony
PROG_KLUCZ_MIN = 0.15    # każda litera klucza min 15% batcha
PROG_KLUCZ_MAX = 0.25    # i max 25%

def score_dop(txt):
    """Wykrywa 'dopieszczenie' opcji: nawiasy, podwójne człony, doprecyzowania, złożoność."""
    s = 0
    if "(" in txt: s += 2
    if "/" in txt: s += 1
    if "—" in txt: s += 1
    if len(txt.split()) >= 9: s += 1
    return s

def audyt(PYT):
    n = len(PYT)
    if n == 0:
        print("Brak pytań do audytu."); return False
    dl_traf = 0; dop_wyciek = 0; bledy = []; klucze = []

    for nazwa, d in PYT.items():
        opts = d["opts"]; klucz = d["klucz"]; klucze.append(klucz)
        # walidacja podstawowa
        if klucz not in opts:
            bledy.append(f"{nazwa}: klucz {klucz} nie istnieje w opcjach")
        if len(set(opts.values())) < len(opts):
            bledy.append(f"{nazwa}: zduplikowane opcje (identyczny tekst)")
        # długość
        L = {k: len(v) for k, v in opts.items()}
        najd = max(L, key=L.get)
        if najd == klucz: dl_traf += 1
        # dopieszczenie
        sc = {k: score_dop(v) for k, v in opts.items()}
        mx = max(sc.values())
        if mx > 0 and sc[klucz] == mx and sum(1 for k in sc if sc[k] == mx) == 1:
            dop_wyciek += 1
            bledy.append(f"{nazwa}: klucz {klucz} unikalnie najdopieszczony (Z2) — przepisz")

    # rozkład kluczy
    rozklad = Counter(klucze)
    dl_pct = dl_traf / n
    dop_pct = dop_wyciek / n

    print("="*50)
    print(f"PYTAŃ: {n}")
    print(f"Najdłuższa==klucz: {dl_traf}/{n} = {dl_pct:.0%}  (próg ≤{PROG_DLUGOSC:.0%})  {'OK' if dl_pct<=PROG_DLUGOSC else 'FAIL'}")
    print(f"Dopieszczenie-wyciek: {dop_wyciek}/{n} = {dop_pct:.0%}  (próg {PROG_DOPIESZCZENIE:.0%})  {'OK' if dop_pct<=PROG_DOPIESZCZENIE else 'FAIL'}")
    print(f"Rozkład kluczy: {dict(rozklad)}")
    klucz_ok = True
    for lit in "ABCDE":
        udzial = rozklad.get(lit, 0) / n
        if not (PROG_KLUCZ_MIN <= udzial <= PROG_KLUCZ_MAX):
            # przy małych n (poniżej ~10) traktuj jako ostrzeżenie, nie blokadę
            flag = "ostrzeżenie" if n < 10 else "FAIL"
            print(f"  litera {lit}: {udzial:.0%}  poza 15-25% ({flag})")
            if n >= 10: klucz_ok = False
    if bledy:
        print("\nBŁĘDY DO POPRAWY:")
        for b in bledy: print(f"  - {b}")
    passed = dl_pct <= PROG_DLUGOSC and dop_pct <= PROG_DOPIESZCZENIE and klucz_ok and not any("nie istnieje" in b or "zduplikowane" in b for b in bledy)
    print("\nWERDYKT:", "PRZESZEDŁ — można oddać" if passed else "DO POPRAWY — wróć do Etapu 5")
    print("="*50)
    return passed

audyt(PYTANIA)
```

**Co skrypt sprawdza:**
1. **Z1 (długość):** czy „najdłuższa == klucz" nie przekracza 30% zestawu.
2. **Z2 (dopieszczenie):** czy żaden klucz nie jest unikalnie najdopieszczony — zero tolerancji.
3. **Z6 (rozkład):** czy każda litera klucza mieści się w 15-25% (przy n<10 to ostrzeżenie, bo na małej próbce idealny rozkład jest niemożliwy).
4. **Walidacja techniczna:** klucz istnieje w opcjach, brak zduplikowanych opcji.

---

## ETAP 5 — PĘTLA SAMOPOPRAWY

Jeśli audyt zwrócił FAIL, popraw i odpal ponownie. NIE oddawaj zestawu z FAIL.

- **Najdłuższa==klucz za wysoko (Z1):** utucz dystraktory najkrótszych opcji realnymi, pasującymi członami — albo skróć klucz bez utraty treści. Cel: długość losowo rozłożona między opcje.
- **Dopieszczenie-wyciek (Z2):** usuń nawias/łacinę/skrót z klucza ALBO przenieś go na dystraktor. Po poprawie klucz ma wyglądać równie „zwyczajnie" jak reszta.
- **Rozkład kluczy poza zakresem (Z6):** przesuń klucz w wybranych pytaniach na inną literę — zmienia się TYLKO która opcja jest poprawna (treść opcji zostaje, korygujesz `correct_option_id` i ewentualnie zamieniasz miejscami opcje, pilnując Z1/Z2 po zmianie).
- **Trucizny w kombinatorycznych jednorodne (M5):** zróżnicuj typy błędu dystraktorów (zatrucie / niekompletność / nadmiar / za mało dobrych).

Powtarzaj generuj → audytuj → popraw aż WERDYKT = PRZESZEDŁ.

---

## ETAP 6 — STANDARD WYJAŚNIEŃ (`explanation`)

Dla każdego pytania piszesz wyjaśnienie:
- **Sedno najpierw** — pierwsze zdanie mówi, dlaczego poprawna jest poprawna.
- **Pogrub** kluczowy termin (`**...**`), *kursywą* łacinę.
- **Bez odniesień do liter** („nie A, bo...") — łamie się przy shuffle.
- **Bez backstage** („wg klucza", „Autor: CEM", „klucz B").
- **Bez emoji** (renderer nie obsługuje).
- **3-5 zdań**, w tym jedno **zdanie kliniczne** (po co to w gabinecie).
- **Kombinatoryczne:** wyjaśnij status spornych numerów — który element zatruwa i czemu. To istota pułapki.
- **SUM/katedra > kanon podręcznikowy** przy konflikcie.

---

## ETAP 7 — FORMAT WYJŚCIA (SQL do Supabase)

Trzymaj się konwencji z `FormatPisaniaPytan.md`. Skrót krytycznych reguł:

- `id`: `{przedmiot}-{topic}-{NNN}`, małe litery, numeracja od pierwszego wolnego (sprawdź MAX w bazie; użyj wzorca self-numbering CTE — hardkodowany start powoduje kolizje, bo nieaktywne pytania też zajmują ID).
- `topic_id`: musi istnieć w `topics` (FK). Pierwszy batch w nowym topiku → najpierw INSERT topiku.
- `options`: JSONB w kolejności `a → b → c → d → e`, każda opcja samodzielna. Jeśli opcja zawiera referencję do litery („prawidłowe A i C") — dosłownie chodzi o opcje `a` i `c` z tej samej tablicy.
- `correct_option_id`: litera z bazy (`a`-`e`), NIE pozycja.
- **NIE wstawiaj kolumny `difficulty`** — nie istnieje w schemacie.
- `explanation`: dollar-quoting `$E$...$E$`; przełącz na `$EXPL$` jeśli treść zawiera LaTeX `$...$`.
- Apostrofy w polach tekstowych w `'...'`: podwajaj (`''`). W blokach dollar-quoted apostrof może być literalny.
- Polskie znaki zachowane (ą ę ć ś ź ż ó ł ń).
- Ostatni rekord w `VALUES` kończy `);`, pozostałe `),`.
- **Na końcu batcha** zawsze: `UPDATE topics SET question_count = (SELECT COUNT(*) ...)` — licznik nie aktualizuje się sam.
- Batch dziel na części ~23 pytania; ostatnia część zawiera UPDATE licznika.

**Procedura batcha:** inspekcja źródła → raport (ile pytań, jakie archetypy, jaki rozkład) → czekaj na potwierdzenie → generuj → AUDYTUJ → popraw do skutku → SQL w częściach.

---

## ŚCIĄGA (TL;DR)

1. Rozpoznaj źródło: gotowe pytania → konwersja 1:1 | materiał opisowy → generacja.
2. Mieszaj 8 archetypów (dużo B kombinatorycznych i A faktów, sporo C negatywnych).
3. Każdy dystraktor ma mechanizm pułapki (M1-M11), żaden losowy. Tier 🔴 max 1/zestaw.
4. W kombinatorycznych RÓŻNICUJ trucizny (zatrucie/niekompletność/nadmiar) — ucz eliminacji.
5. ANTY-TEST-WISE: klucz nie wyróżnia się długością (Z1) ani dopieszczeniem/nawiasem (Z2). Jednorodna kategoria i gramatyka (Z3, Z4).
6. Rozkład kluczy w batchu równomierny 15-25% na literę (Z6).
7. URUCHOM skrypt audytu (Etap 4). FAIL → popraw (Etap 5) → audytuj ponownie.
8. Wyjaśnienie: sedno first, **pogrub**, *łacina*, bez emoji, bez liter, zdanie kliniczne.
9. SQL wg FormatPisaniaPytan: bez difficulty, self-numbering CTE, UPDATE licznika na końcu.
10. Niepewność co do faktu → PYTAJ, nie zgaduj. SUM > podręcznik.

```

Teraz weryfikacja — skrypt audytu wklejony do pliku musi działać. Wyciągam go z markdownu, odpalam na poprawionym zestawie 10 pytań i sprawdzam, czy faktycznie zwraca PRZESZEDŁ. Plik, który każe botowi „uruchom skrypt", musi mieć skrypt, który się nie wywala.

_[Claude used bash_tool]_

Skrypt działa i — co ważne — **właśnie złapał mnie na realnym problemie**, którego ręcznie bym nie zauważył. To jest dowód, że audyt nie jest dekoracją.

Rozkład kluczy: C×3, D×3, B×2, A×1, E×1. Przy 10 pytaniach „idealne" 20% na literę = dokładnie 2 każda, a ja mam skos w stronę C/D (po 30%) i niedobór A/E (po 10%). To jest dokładnie ten **bias na poziomie batcha**, o którym mówiłeś — shuffle opcji w apce go nie naprawi, bo on shuffluje *które miejsce* zajmie klucz, a nie *jak często* klucz to C.

Ale tu jest subtelność, którą muszę wskazać, bo dotyczy projektu progów: **przy n=10 idealne 15-25% jest matematycznie prawie nieosiągalne.** 2/10 = 20% (OK), ale 3/10 = 30% (FAIL), a 1/10 = 10% (FAIL). Nie ma wartości pośredniej — każda litera to albo 2 (czyli 20%, jedyne „OK"), albo wpada w fail. Czyli przy 10 pytaniach skrypt wymaga **idealnego 2-2-2-2-2**, co jest zbyt sztywne dla małej próbki.

W pliku napisałem, że „przy n<10 to ostrzeżenie", ale ustawiłem granicę na `n < 10`, więc dokładnie 10 już jest twardym failem. To błąd projektowy. Poprawiam dwie rzeczy:
1. Granicę ostrzeżenia podnoszę do `n < 20` (poniżej 20 pytań rozkład to ostrzeżenie, nie blokada — bo dopiero przy ~20 pytaniach 15-25% staje się osiągalne na luzie).
2. Dla małych próbek dodaję łagodniejsze kryterium: blokuj tylko gdy któraś litera **w ogóle nie wystąpiła** albo przekracza 40% (czyli realny bias), a nie przy drobnym odchyleniu.

_[Claude used str_replace]_

_[Claude used str_replace]_

Teraz ponowna weryfikacja — ten sam zestaw 10 pytań przez poprawiony skrypt. Powinien przejść (bo żadna litera nie jest nieobecna ani >40%; C i D mają po 30%, A i E po 10% — to ostrzeżenie, nie fail).

_[Claude used bash_tool]_

Działa jak należy. **WERDYKT: PRZESZEDŁ.** Długość 0%, dopieszczenie 0%, rozkład kluczy daje ostrzeżenia (nie blokadę) bo to mała próbka, a żadna litera nie jest nieobecna ani >40%. Skrypt jest samowystarczalny i przetestowany na żywym zestawie. Kopiuję finał do outputs.

_[Claude used bash_tool]_

**Claude shared: STYL_CEM_generator.md**

_[Artifact: STYL CEM generator]_

Gotowe. Masz jeden operacyjny plik, który wjeżdża do bota i prowadzi go za rękę od źródła do gotowego SQL-a. Po polsku, samowystarczalny, z przetestowanym skryptem audytu w środku.

**Jak plik jest zbudowany (7 etapów + ściąga):**

1. **Jak czytać źródło** — bot sam rozpoznaje: gotowe pytania CEM → konwersja 1:1 (nie psuj cudzego), materiał opisowy → generacja od zera. Plus notka o źródłach narracyjnych (nie wymuszaj vignet z liczbami, bo halucynacja wartości to gorsze zło).
2. **Jak generować** — 8 archetypów z docelowymi udziałami, sygnatury językowe trzonu, zasada klastra (atakuj temat z różnych stron).
3. **Katalog 11 mechanizmów dystraktorów z tierami** — 🟢 bezpieczne, 🟡 świadomie, 🔴 ostrożnie (max 1/zestaw). Twój pomysł o zróżnicowanych truciznach jest w M5 jako twarda reguła: zatrucie / niekompletność / nadmiar / za mało dobrych — żeby uczyć eliminacji bez meta-triku.
4. **Zasady anty-test-wise** (Z1-Z6) — w tym dwie, które wyłapaliśmy testem: zakaz wyciekania długości i zakaz dopieszczenia klucza.
5. **Skrypt audytu** — wklejony, mierzy długość, dopieszczenie, rozkład kluczy, walidację techniczną. Przetestowany na żywym zestawie 10 pytań, zwraca PRZESZEDŁ/DO POPRAWY.
6. **Pętla samopoprawy** — co robić przy każdym typie FAIL.
7. **Standard wyjaśnień + format SQL** — zgodny z Waszym FormatPisaniaPytan (self-numbering CTE, bez difficulty, UPDATE licznika).

**Dwie rzeczy, które warto zapamiętać z tej sesji, bo są ważniejsze niż sam plik:**

Po pierwsze — **audyt złapał realny bias, którego ja sam bym nie zauważył.** Mój „idealny" zestaw 10 pytań miał skos C/D 30% vs A/E 10%. Ręcznie tego nie widać, dopiero pomiar pokazał. To dowód, że ten skrypt to nie ozdoba — bez niego każdy generator (ja czy inny bot) będzie nieświadomie faworyzował pewne litery i pewne długości.

Po drugie — **nie da się ręcznie balansować długości i dopieszczenia naraz.** Poprawiasz jedno, psujesz drugie (widzieliśmy: wyrównałem nawiasy → klucze zrobiły się najdłuższe w 60%). Dlatego pętla generuj→audytuj→popraw jest obowiązkowa, nie opcjonalna.

Jedno do Twojej decyzji na potem: próg rozkładu kluczy 15-25% ma sens dopiero przy batchu ≥20 pytań. Skoro Wasze batche to ~23 pytania, to się ładnie składa — ale jakbyście robili mniejsze paczki, audyt da tylko ostrzeżenia, nie blokadę. Możesz chcieć przy realnym 23-pytaniowym batchu sprawdzić, czy próg nie jest za ostry — wtedy go skalibrujemy na żywych danych.

Chcesz teraz odpalić ten plik na pełnym rozdziale ortodoncji i wygenerować prawdziwy batch (z SQL i utworzeniem subjectu `stoma-ortodoncja`), żeby przetestować cały pipeline end-to-end?
