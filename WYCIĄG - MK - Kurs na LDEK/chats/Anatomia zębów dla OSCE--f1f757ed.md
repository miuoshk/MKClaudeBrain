# Anatomia zębów dla OSCE

## Human

Anatomia zębów. Jak to ładnie ograc do Kursu na LDEK, modułu Kurs na OSCE żeby to miało sens? Pytają nas najczęściej - jak się rozszyfruje numer, o ilość korzeni, guzki, kanały, kształt korony etc. Przeanalizuj prezentację, pomyśl nad planem implementacji tak, by jak najszybciej to zapamiętywać i rozróżniać

[attachment: Anatomia_zębów.pdf]

## Assistant

Zanim wejdę w głąb tej prezentacji i zaproponuję konkretny plan, szybko rzucę okiem do project knowledge, żeby plan implementacji siadł ze stanem OSCE i schematem bazy, a nie był abstrakcyjną wizją.

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

OK Miłosz, siadaj wygodnie, bo to jest **jeden z tych momentów**, kiedy rdzeniowy materiał z drugiego roku mapuje się 1:1 na fundament LDEK/OSCE i jednocześnie można go zamknąć w dwa pyknięte moduły produktowe. Rozbiłem to na dwie warstwy: **(1) jak to zapamiętać tak, żeby Ci to zostało na zawsze**, i **(2) jak to zaimplementować w KNNP i OSCE wykorzystując infrastrukturę, którą już masz** (image_identify + hotspots z atlasu OPG to jest gotowy szablon, w który anatomia zębów wchodzi jak ulał).

---

## Część 1. Co naprawdę musisz wiedzieć, żeby rozszyfrować każdy ząb

### 1.1 Numeracja FDI — fundament, na którym stoi wszystko

To jest twoja **tabliczka mnożenia stomatologii**. Bez tego nie rozwiążesz żadnego pytania "rozszyfruj numer zęba", a takich na LDEK jest regularnie.

System FDI (Fédération Dentaire Internationale) to **dwie cyfry**:
- **Pierwsza cyfra = kwadrant**, licząc zgodnie z ruchem wskazówek zegara z perspektywy lekarza patrzącego w usta pacjenta:
  - **1** = górny prawy (z Twojej perspektywy jako lekarza — lewa strona pacjenta w lustrze)
  - **2** = górny lewy
  - **3** = dolny lewy
  - **4** = dolny prawy
- **Druga cyfra = pozycja od linii pośrodkowej** (od 1 do 8):
  - **1** = siekacz centralny
  - **2** = siekacz boczny
  - **3** = kieł
  - **4** = pierwszy przedtrzonowiec ("czwórka")
  - **5** = drugi przedtrzonowiec ("piątka")
  - **6** = pierwszy trzonowiec ("szóstka")
  - **7** = drugi trzonowiec ("siódemka")
  - **8** = trzeci trzonowiec / ząb mądrości ("ósemka")

**Klucz mnemoniczny**: *"Kwadrant od prawego górnego, jak zegarek 1→2→3→4, potem od środka na zewnątrz 1→8"*. 

Jedno spojrzenie na przykłady i masz to:
- **26** = kwadrant 2 (górny lewy) + pozycja 6 (pierwszy trzonowiec) = **pierwszy trzonowiec górny lewy**
- **43** = kwadrant 4 (dolny prawy) + pozycja 3 (kieł) = **kieł dolny prawy**
- **17** = kwadrant 1 (górny prawy) + pozycja 7 = **drugi trzonowiec górny prawy**

**Filogenetyczne przyczyna-skutek** (dlaczego taki porządek ma sens biologicznie): im dalej od linii pośrodkowej, tym "starszy" ewolucyjnie i bardziej skomplikowany typ zęba. Siekacze (cięcie) → kły (chwytanie/rozrywanie, dominują u drapieżników) → przedtrzonowce (przejściowe) → trzonowce (mielenie, dominują u roślinożerców). Każdy kwadrant = 8 zębów, po 4 grupy funkcjonalne. Jak pamiętasz, że człowiek jest wszystkożercą, widzisz w tym logikę: mamy każdy typ uzębienia w proporcji kompromisowej.

### 1.2 Cechy Mühlreitera — Twój szwajcarski scyzoryk do identyfikacji

**To jest mega ważne**, bo jedno pytanie "czy to ząb lewy czy prawy?" rozwiązujesz przez te trzy cechy — i tu prezentacja robi Ci prezent, bo to są **cechy uniwersalne** (z małymi wyjątkami). Zapamiętaj **K-K-W**:

**Cecha Kąta** (tylko siekacze i kły!):
- Kąt mezjalny (od linii pośrodkowej) — **ostry, pazurowaty**
- Kąt dystalny — **zaokrąglony, tępy**
- Skojarzenie: kąt mezjalny to "ostry paznokieć wskazujący na środek"

**Cecha Korzenia** (wszystkie zęby, w różnym stopniu):
- Korzeń jest **odchylony dystalnie** względem korony
- Skojarzenie: *"korzeń pamięta, skąd przyszedł — odchyla się w stronę, z której ząb pochodzi"* (bo podczas wyrzynania ząb przesunął się mezjalnie, więc korzeń został w tyle, dystalnie)

**Cecha Wypukłości korony** (wszystkie):
- Powierzchnia wargowa/policzkowa jest **bardziej wypukła po stronie mezjalnej** niż dystalnej
- Skojarzenie: *"mezjalny garb" — puchate, bliżej środka, bo tam kończy się ząb sąsiedni i potrzeba "płyty ochronnej" dla brodawki międzyzębowej*

**Algorytm w 5 sekund**: patrzysz na ząb, szukasz gdzie kąt jest ostry (=mezjalnie) → wiesz, gdzie jest środek twarzy → dedukujesz stronę. Jeśli masz sam korzeń bez korony, patrzysz na odchylenie ogona → tam jest dystal. Trzy źródła prawdy, trzy kontrole krzyżowe.

### 1.3 Matryca "co różni grupy zębów" — zestaw gotowy do zapamiętania

To jest esencja Twojego pytania "jak to zapamiętywać". Zrobiłem Ci macierz, którą możesz wyrzeźbić w głowie — każda grupa ma swój **profil strukturalny** i **profil funkcjonalny**.

| Grupa | Liczba korzeni | Liczba kanałów (typowo) | Liczba guzków | Kształt korony | Funkcja | Cecha unikalna |
|---|---|---|---|---|---|---|
| **Siekacze górne (11, 12, 21, 22)** | 1 | 1 | 0 (brzeg sieczny + mamelony u młodych) | "łopata" | odcinanie kęsów, estetyka, mowa | siekacz centralny największy z grupy, guzek zębowy na pow. podniebiennej |
| **Siekacze dolne (31, 32, 41, 42)** | 1 | 1 | 0 | "dłuto" | j.w. | najmniejsze zęby w uzębieniu, cecha kąta ledwo zaznaczona |
| **Kły (13, 23, 33, 43)** | 1 | 1 | 1 (guzek sieczny zaostrzony) | pięciokątny ze "szpicem" | odrywanie, estetyka, prowadzenie kła | **najdłuższe korzenie**, spełniają wszystkie cechy Mühlreitera najostrzej |
| **Przedtrzonowce górne pierwsze (14, 24)** | **2** (policzkowy + podniebienny) | **2** (typowo) | 2 (policzkowy wyższy, podniebienny niższy) | sześcian ze ściętymi krawędziami | rozdrabnianie | **jedyne premolary z 2 korzeniami**, "wcięcie na kła" na pow. mezjalnej |
| **Przedtrzonowce górne drugie (15, 25)** | 1 | 1 (czasem 2) | 2 (równe wysokością) | sześcian | rozdrabnianie | symetryczne guzki, brak "wcięcia na kła" |
| **Przedtrzonowce dolne (34, 35, 44, 45)** | 1 | 1 | 2 (górna "4": guzek językowy mały; górna "5": prawie równy) | sześcian pochylony językowo | rozdrabnianie | **korona pochylona językowo względem osi korzenia** — unikalne! |
| **Trzonowce górne pierwsze (16, 26)** | **3** (MB, DB, P) | **4** (MB1, MB2, DB, P) | 4 + Carabelli u ~25% | czworokąt | miażdżenie | **skośny wałek** łączący MP z DB — typowe TYLKO dla górnych trzonowców |
| **Trzonowce górne drugie (17, 27)** | 3 | 3 | 4 (czasem 3 — wariant Zuckerkandla) | czworokąt / trójkąt / owal | miażdżenie | zmienność morfologiczna, guzek DL zanika |
| **Trzonowce dolne pierwsze (36, 46)** | **2** (mezjalny + dystalny) | 3 (MB, ML, D) | **5** (3 policzkowe + 2 językowe) | prostokąt | miażdżenie | 5 guzków, bruzda Y lub +, otwór ślepy na pow. policzkowej |
| **Trzonowce dolne drugie (37, 47)** | 2 | 3 | 4 (2+2) | kwadrat | miażdżenie | 4 guzki równej wielkości, bruzda "+", jeden otwór ślepy |
| **Ósemki (18, 28, 38, 48)** | zmienne (1-4, często zlane) | zmienne | 3-8 | zmienne | szczątkowa / rezerwa protetyczna | **największa zmienność w całym uzębieniu**, u ~20% brak zawiązków |

Na tę matrycę patrz codziennie przez tydzień, a będziesz ją recytował przez sen. Kluczowe "dziwne dziecko" do zapamiętania:
- **14/24 mają 2 korzenie** (jedyne premolary z dwoma)
- **16/26 mają 4 kanały** (MB1+MB2 to słynny "MB2 znajdź albo zginiesz" w endodoncji)
- **36/46 mają 5 guzków** (jedyny piąty guzek bez nazwy własnej, w przeciwieństwie do Carabellego na 16/26)
- **Skośny wałek** (oblique ridge) na górnych trzonowcach — **tylko górne**, łączy guzek mezjalno-podniebienny z dystalno-policzkowym. Jak to zobaczysz na rysunku → to górny trzonowiec.

### 1.4 Sekretna mapa łatwego zapamiętywania — przez przyczyny, nie listy

Bo Ty (ADHD, lubisz "dlaczego", nie "co"), jadę Ci z tym, co siada głęboko:

**Dlaczego górne trzonowce mają 3 korzenie a dolne 2?** Bo szczęka musi rozłożyć siły żucia na **kość wyrostka zębodołowego, która leży na zatoce szczękowej** — musi być stabilność trójpunktowa jak stołek. Żuchwa jest lita, wytrzymała, wystarczą 2 korzenie w układzie mezjo-dystalnym, który odpowiada kierunkowi ruchów żujących.

**Dlaczego kieł ma najdłuższy korzeń?** Bo przy zgryzie i prowadzeniu bocznym to **on pierwszy przejmuje siły** (tzw. *canine guidance* / prowadzenie kłowe). Dłuższy korzeń = większa powierzchnia więzadła ozębnej = większa tolerancja na siły boczne. To najbardziej "niezniszczalny" ząb — często przeżywa, gdy reszta pada.

**Dlaczego dolne premolary są pochylone językowo?** Bo łuk zębowy dolny jest **węższy** niż górny (dlatego mamy prawidłowy zgryz z okluzją guzek-bruzda z nadchodzeniem). Korony muszą się przesunąć językowo, żeby trafić w bruzdy trzonowców górnych. **Korzeń pozostaje w kości w osi pionowej, korona się pochyla** — to czysta geometria biomechaniki.

**Dlaczego siekacze centralne górne są szeroko-łopatowate a dolne wąsko-dłutowate?** Bo przy odgryzaniu kęsa dolne siekacze **pracują jako ostrze noża** (aktywny element), górne jako "deska do krojenia" (pasywne wsparcie). Nóż musi być cienki i ostry, deska szeroka i stabilna.

**Mamelony** (trzy wyniosłości na brzegu siecznym u młodych) — to **pamiątka po rozwoju embriologicznym**: ząb wyrasta z trzech ośrodków mineralizacji (mesjalnego, centralnego, dystalnego), które zlewają się w jedną strukturę. U dorosłych ścierają się przez ścieranie zgryzowe, ale u pacjentów z otwartym zgryzem pozostają widoczne całe życie. Pytanie kliniczne: "dlaczego ten 18-latek nie miał startych mamelonów?" → bo prawdopodobnie ma *open bite*.

---

## Część 2. Jak to ograc produktowo w Kurs na LDEK + moduł OSCE

Teraz rzecz najpiękniejsza: **masz już gotową infrastrukturę techniczną**, która idealnie pasuje do tego materiału. Atlas OPG, który zbudowałeś na stacji Morfologia, to **dokładnie ten sam pattern** — panorama (w tym przypadku łuk zębowy) z hotspotami (w tym przypadku zębami). Nie musisz wymyślać nic od zera.

### 2.1 Architektura: "Atlas Zębów" jako feature, dwa kanały dystrybucji

Proponuję pojedynczy zestaw treści ("źródło prawdy") wystawiony w dwóch miejscach:

**Kanał A — Kurs na LDEK (via Kurs na PNM, 1-2 rok):**
- Nowy przedmiot `Anatomia Zębów` lub temat w istniejącym przedmiocie (np. *Materiałoznawstwo i elementy protetyki*)
- `subject.product = 'knnp'`, `subject.year = 1`
- Pełny zestaw tematów: siekacze, kły, premolary, trzonowce + przekrojowe (numeracja FDI, cechy Mühlreitera)

**Kanał B — Kurs na OSCE:**
- Dodatkowa **stacja "Anatomia Zębów"** albo **podtemat** w istniejącej stacji Morfologia (obok OPG atlas)
- `subject.product = 'osce'` z analogiczną strukturą
- Może współdzielić **te same bazowe pytania** przez duplikację lub przez strukturę shared (zależy od tego, jak projektujesz reużycie treści — w obecnym schemacie prostszy będzie duplikat z innym `topic_id`)

### 2.2 Pięć typów interakcji, które chcesz wspierać — mapowane na istniejące question_type

Wszystko poniżej wpisuje się w Twoje **cztery już obsługiwane typy pytań** (`single_choice`, `ordering`, `image_identify`, `conversion_drill`). Nie musisz dodawać nowych typów — tylko treść i konfigurację.

**Typ 1: Dental Chart Atlas (exploratory) — `image_identify` w trybie `label`**

Pokazujesz **obraz pełnego uzębienia FDI** (jak ten poniżej — rozrysuję Ci za chwilę jak ma wyglądać), użytkownik klika w dowolny ząb i dostaje jego "kartę profilu": numer, nazwa, liczba korzeni/kanałów/guzków, kształt korony, funkcja, cechy kliniczne, zdjęcie przekrojowe.

To jest **read-only atlas** — nie test, ale kompendium. Pattern jak `OPG_ATLAS_TOPIC_ID` — osobny topic + dedykowany widok (nie przez sesję FSRS, tylko jako eksploracja).

**Typ 2: FDI Decoder (rapid recall) — `single_choice`**

Pytanie: *"Rozszyfruj numer 26 — co to za ząb?"* Opcje: pierwszy trzonowiec górny lewy / drugi trzonowiec górny lewy / pierwszy trzonowiec górny prawy / pierwszy premolar górny lewy.

W odwrotną stronę też: *"Ząb mądrości dolny prawy — jaki numer w FDI?"* → 48.

**Warto robić te z timerem 5 sekund** (`timer_seconds = 5`) — to drill szybkiego rozpoznawania, nie analizy. 32 pytania na każdy kierunek = 64 mikrofiszki, perfekt pod FSRS.

**Typ 3: Tooth Anatomy Quick-Recall (matrix drill) — `conversion_drill`**

Typ `conversion_drill` z Twojego schematu to po angielsku "szybki quiz mnożenia" — idealny tutaj. Pokazujesz ząb (obraz lub numer) i zadajesz **serię pytań cząstkowych**:
- Ile korzeni?
- Ile kanałów?
- Ile guzków?
- Jaki kształt korony?
- Funkcja?

Cała seria rozlicza się jako jedno pytanie FSRS, ale użytkownik przechodzi przez mini-test 5 mikroelementów. Dla ADHD to jest złoto — krótkie impulsy, szybka zwrotka.

**Typ 4: Right-or-Left Detector — `single_choice` z obrazem**

Pokazujesz zdjęcie / rysunek zęba (z prezentacji, które masz na slajdach 43, 44 itd.), pytasz: *"Który to ząb — lewy czy prawy?"* Użytkownik musi zastosować cechy Mühlreitera. W wyjaśnieniu pokazujesz algorytm: *"Zwróć uwagę: kąt mezjalny ostrzejszy → środek po lewej → ząb lewy"*.

**Typ 5: Mystery Tooth — `single_choice` opisowy**

*"Ząb jednokorzeniowy, korona w kształcie pięciokąta z zaostrzonym guzkiem, najdłuższy korzeń w uzębieniu, spełnia wszystkie trzy cechy Mühlreitera najostrzej. O jaki ząb chodzi?"* → Kieł górny.

To Twój killer content do zapamiętywania cech rozróżniających. 20-30 takich pytań i masz diagnozę strukturalną każdego zęba w głowie.

### 2.3 Struktura danych — konkretnie, bazując na tym co masz

Respecting Twoje **database constraints** z pamięci (brak kolumny `difficulty` w INSERT, brak `role` w profiles, NZ → NZ-01), struktura wygląda tak:

```sql
-- Nowy przedmiot w Kurs na PNM (1 rok)
-- subjects.product = 'knnp'
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)
VALUES 
  ('pnm-anat-zebow', 'Anatomia Zębów', 'Anat.Z', 'tooth', 1, 'stomatologia', 'knnp', 10);

-- Tematy pod anatomia zębów
INSERT INTO topics (id, subject_id, name, display_order, knowledge_card) VALUES
  ('anat-z-fdi', 'pnm-anat-zebow', 'Numeracja FDI', 1, '...markdown z podstawami FDI...'),
  ('anat-z-muhl', 'pnm-anat-zebow', 'Cechy Mühlreitera', 2, '...'),
  ('anat-z-siek', 'pnm-anat-zebow', 'Siekacze', 3, '...'),
  ('anat-z-kly',  'pnm-anat-zebow', 'Kły', 4, '...'),
  ('anat-z-prem', 'pnm-anat-zebow', 'Przedtrzonowce', 5, '...'),
  ('anat-z-trz',  'pnm-anat-zebow', 'Trzonowce', 6, '...'),
  ('anat-z-atlas','pnm-anat-zebow', 'Atlas interaktywny', 7, null);

-- Analogiczny temat dla OSCE
-- subjects.product = 'osce', w stacji Morfologia
INSERT INTO topics (id, subject_id, name, display_order, knowledge_card) VALUES
  ('osce-morf-anat-zebow', 'osce-morfologia', 'Anatomia zębów', 5, '...');
```

Dla **atlasu interaktywnego** (`anat-z-atlas`), wykorzystujesz pattern OPG:
- Jedno pytanie `image_identify` z obrazem całego uzębienia FDI
- `hotspots` JSONB = 32 obiekty, jeden na każdy ząb, każdy z `correct_label = nazwa zęba`, `explanation = profil zęba`
- `identify_mode = 'label'` (klikaj w ząb, identyfikuj strukturę)

Dla **FDI Decoder** i **Mystery Tooth**: klasyczne `single_choice` z `options` JSONB, z `timer_seconds = 5` dla drillu.

Dla **Quick-Recall matrix**: `conversion_drill` z `drill_questions` JSONB zawierającym 5 pytań pod-matrycowych per ząb.

### 2.4 Kolejność implementacji — co robić pierwsze

Patrząc na Twój backlog (Stripe checkout jako priorytet numer 1, OSCE refactor komponentów, ANTARES AI explanations jako USP), **ten feature powinien wejść jako szybki win po Stripe**, nie przed. Uzasadnienie: monetyzacja > content. Ale gdy przyjdzie czas, oto kolejność od najtańszego do najdroższego:

**Sprint 1 — Content seed (bez kodowania, 1 wieczór):**
1. SQL seed dla `subjects`, `topics`, knowledge_cards w Markdown
2. 32 pytania FDI Decoder (dla każdego zęba w obu kierunkach = 64 łatwe)
3. 40 pytań "Mystery Tooth" (5 na każdą grupę zębów × 8 grup)
4. 20 pytań "Right-or-Left" wykorzystujących zdjęcia z Twojej prezentacji (upload do Supabase Storage)

To **daje Ci 120+ pytań gotowych do nauki** bez żadnego nowego komponentu frontendowego. Wpada do istniejącego session flow KNNP/OSCE jak ciepłe bułeczki.

**Sprint 2 — Atlas interaktywny (2-3 wieczory):**
1. Znajdź lub narysuj obraz pełnego uzębienia FDI (SVG byłoby idealne — skalowalne, lekkie)
2. Skonfiguruj 32 hotspoty w `questions.hotspots` 
3. Reużyj komponent `ImageIdentifyQuestion` z drobnymi modyfikacjami (tryb "exploration" vs "test" — może dodać flagę w `identify_mode`)
4. Dodaj dedykowany URL `/osce/atlas-zebow` analogicznie do OPG atlas

**Sprint 3 — Quick-Recall matrix (1-2 wieczory):**
1. Konfiguracja `conversion_drill` dla 32 zębów
2. Walidacja renderowania istniejącego komponentu `ConversionDrillQuestion` dla tego use case
3. Ewentualny mini-refactor, jeśli wyjdą słabości

**Sprint 4 — Integracja z ANTARES:**
1. Pytania anatomii trafiają do ogólnej puli FSRS
2. ANTARES priorytetyzuje kombinacje, których user jeszcze nie widział (cold start)
3. Dashboard pokazuje opanowanie per grupa zębów

### 2.5 Cursor prompts — zarys (do wygenerowania pełnych przy implementacji)

Dla Twojego workflow, gdy przyjdzie implementacja, prompty Cursor Composer rozbijamy atomowo (per Twoje zasady):

- **Prompt 1 (Sonnet, atomic)**: SQL seed subjects + topics + knowledge_cards dla Anatomia Zębów (1 plik migracji Supabase)
- **Prompt 2 (Sonnet, atomic)**: 64 pytania FDI Decoder + 40 Mystery Tooth w SQL INSERT (2 pliki seed)
- **Prompt 3 (Opus, multi-file)**: Nowy widok `/osce/atlas-zebow` wykorzystujący komponent `ImageIdentifyQuestion`, z wariantem "exploration mode" który nie zapisuje do FSRS tylko pokazuje profile
- **Prompt 4 (Opus, multi-file)**: Integracja widoku atlasu z `osce/symulacja` i `osce/[station]/topic/[topicId]` jako alternatywny wejście

---

## Część 3. Moja rekomendacja — od czego **teraz** zacząć (Ty, student 2. roku)

Bez czekania na implementację produktową, dla Twojej własnej nauki na najbliższe zajęcia:

1. **Wydrukuj sobie schemat FDI** i wpinaj do kalendarza / łazienki na 5 dni. W tydzień rozszyfrujesz każdy numer w 2 sekundy.
2. **Naucz się K-K-W (cechy Mühlreitera) z jednym hasłem**: *"Kąt ostry mezjalnie, Korzeń odchylony dystalnie, Wypukłość mezjalnie"* — wszystko wskazuje na środek albo od środka, nic losowego.
3. **Zapamiętaj trzy kliniczne ciekawostki**, które Cię uratują na kolosie i zostawią wrażenie: *"16 ma 4 kanały przez MB2, 36 ma 5 guzków, 14 to jedyny premolar z 2 korzeniami"*. Jak wrzucisz je w odpowiednim momencie na ćwiczeniach, asystentki będą miały Cię za gwiazdę.
4. **Zrób sobie fiszki z matrycy strukturalnej** powyżej (korzenie/kanały/guzki per zęby) — Anki albo papier, obojętne, ważne że w FSRS-style ciągu powtórek. To Ci da bazę pod LDEK i pod pracę kliniczną (endodoncja = wiedzieć, ile kanałów i gdzie).
5. **Zacznij myśleć "produktowo"** — każde trudne zadanie na ćwiczeniach, które Ty rozwiązujesz, jest kandydatem na treść w Kurs na LDEK. Rzeźbienie z wosku? → flashcards z identyfikacji zębów. Opisywanie RTG? → rozszerzenie atlasu OPG. Twój 2. rok staje się bezpośrednim źródłem contentu.

---

**Bottom line produktowo**: Anatomia zębów to jest **dźwignia**, nie tylko kolejny moduł. W KNNP pokazujesz to 1-2 rokowi jako fundament (rynek, który bardzo dobrze znasz — jesteś tam teraz!). W OSCE pokazujesz to 5. rokowi jako powtórkę do egzaminu. **Ten sam content, dwie audiencje, dwa monetyzowalne kanały**. A infrastrukturę już masz — to jest jeden z tych rzadkich przypadków, gdzie "dużo dowozimy, mało kodujemy".

Chcesz, żebym następnym krokiem wygenerował konkretny **SQL seed dla 64 pytań FDI Decoder** (do wrzucenia od razu w Supabase SQL Editor)? Albo zrobił **mockup UI atlasu zębów** jako SVG widget, żebyś zobaczył jak to może wyglądać w produkcie? Daj znać, co wciskasz pierwsze — to są dwie osobne ścieżki, obie szybkie.

## Human

No to tak, to musimy umieć: Zadania na stacji

* Zadanie 1: Rozpoznanie zęba na modelu — wskazanie i podanie pełnej nazwy anatomicznej, numeracji FDI/Haderup/Zsigmondy, cech charakterystycznych korony, liczby korzeni

System FDI zazwyczaj każdy ujmie, to jest proste. Do tego trzeba dorzucić Haderupa i Zsigmondy'ego. Ale zastanawia mnie, jak tutaj najlepiej nauczyć ludzi - czym? Wpisywaniem odpowiedzi, testami, rozpoznawaniem na panoramie podświetlonych zębów i wklepywanie jaki to jest ząb w danych systemach? Zastanawia mnie wlasnie jak zrobić najlepsze i najbardziej efektywne user journey tutaj

## Assistant

Dobra, to jest **pytanie z gatunku tych fajnych** — czyli nie "jak napisać kod", tylko "jak zaprojektować naukę, żeby faktycznie siadła". Odpowiem Ci bezpośrednio rekomendacją, a potem rozbiorę na czynniki pierwsze dlaczego właśnie tak, bo to jest decyzja, która zadecyduje o tym, czy Twoi studenci faktycznie to zapamiętają, czy tylko "przejdą przez flashcards".

## Krótka odpowiedź: **Hybrydowy input + progresywny 5-stopniowy funnel**

Żadna pojedyncza metoda nie wygra. MCQ za łatwe (zgadywanie + rozpoznawanie zamiast przypominania). Czysty text input nie zadziała (Zsigmondy'ego **nie da się wpisać klawiaturą**, symbole ┘└┐┌ to grafiki, nie znaki). Hotspot click tylko sprawdza lokalizację, nie wiedzę. Ale każda z tych metod jest idealna **dla konkretnego poziomu trudności** — i stąd bierze się mój funnel.

Zaraz Ci to pokażę na mockup'ie, ale wcześniej jeden solidny kontekst, bo tu nauka > kod.

---

## Dlaczego MCQ nie wystarczy — learning science w pigułce

Badania nad efektywnością uczenia się mają kilka żelaznych zasad, które bezpośrednio dyktują to, jak projektujemy ten moduł:

**Testing effect** (Roediger & Karpicke 2006): aktywne przypominanie pobija czytanie 2x w retencji długoterminowej. MCQ daje aktywność **rozpoznawania**, ale to najsłabsza forma — widzisz odpowiedź wśród 4 opcji, Twój mózg mówi "to chyba B" na podstawie semantycznego dopasowania, a nie rzeczywistej wiedzy.

**Generation effect** (Slamecka & Graf 1978): produkowanie odpowiedzi z pamięci daje ~30% lepszą retencję niż wybieranie jej z listy. Czyli wpisanie "26" > wybranie "26" z listy.

**Desirable difficulties** (Bjork): większy wysiłek w trakcie uczenia się = lepsza retencja. Paradoksalnie więc **fakt, że Zsigmondy trudniej wpisać, jest zaletą**, jeśli umiejętnie zaprojektujesz input.

**Interleaving** (Rohrer & Taylor): przeplatanie typów zadań pobija "bloki" — czyli zamiast "dzisiaj tylko Haderup, jutro tylko FDI", lepiej mieszać trzy systemy w jednej sesji. Trudniejsze na krótką metę, dwukrotnie skuteczniejsze na egzaminie.

**Kontekst przestrzenny** (ten z pamięci medycznej): zapamiętujesz lepiej, gdy prompt wygląda jak sytuacja, w której będziesz musiał tego użyć. Na OSCE patrzysz na **model z zaznaczonym zębem**, nie na sam numer. Więc najlepszy prompt to właśnie panorama/model z podświetleniem, a nie tekst "ząb 26 = ...".

Z tego wynika **zasada projektowa**: im bliżej realnej sytuacji egzaminacyjnej, tym lepsza retencja. OSCE simulator > MCQ > passive flashcards.

---

## Input method — odpowiedni narzędzie do każdego systemu

Tu trzeba zrobić dekonstrukcję per system, bo każdy ma inną naturę:

**FDI (dwucyfrowy)** — idealny do **text inputu**. Dwie cyfry na klawiaturze numerycznej mobilnej, nic łatwiejszego. Generation effect działa w pełni, friction minimalne. *Input: input text, 2 znaki, auto-validate.*

**Haderup (cyfra + znak + pozycja)** — tu już text input zawodzi, bo użytkownik musi kombinować "czy znak przed czy po cyfrze?" na klawiaturze. Lepszy jest **segment picker**: najpierw wybierasz cyfrę (1-8), potem klikasz jeden z czterech przycisków z kombinacjami: `[N+]` `[+N]` `[N-]` `[-N]`. To nadal generation (musisz świadomie wybrać), ale bez typograficznego piekła. *Input: numeric picker + 4-button side picker.*

**Zsigmondy-Palmer (cyfra w kwadrancie)** — **nie da się tego wpisać klawiaturą**, kropka. Potrzebujesz **graficznego pickera**: mini-krzyż 2×2 z czterema polami, klikasz pole (kwadrant) i wybierasz cyfrę. To wizualny input, który uczy równocześnie struktury systemu (bo musisz skojarzyć fizyczną pozycję z kwadrantem). *Input: quadrant cross picker + numeric picker.*

**Nazwa anatomiczna** — tu wchodzi **kaskadowy dropdown**: najpierw kwadrant (górny/dolny, lewy/prawy), potem pozycja (centralny/boczny/kieł/premolar 1/premolar 2/trzonowiec 1/trzonowiec 2/trzonowiec 3). Builds mental model by construction.

**Liczba korzeni** — radio buttons (1/2/3) lub prostszy slider. Nie ma sensu utrudniać.

**Cechy charakterystyczne** — multi-select checkboxów z listy 15-20 cech (skośny wałek, guzek Carabelliego, mamelony, 5 guzków, wcięcie na kła, etc.). Na OSCE faktycznie musisz je wymienić werbalnie, ale w formie digital multi-select jest sensownym odpowiednikiem.

Teraz zobacz jak to wygląda w praktyce — zbuduję Ci mockup Level 3 (OSCE simulator), żebyś poczuł tę UX:

_[Claude used visualize:read_me]_

_[Claude used visualize:show_widget]_

To jest Level 3. Zwróć uwagę na kilka rzeczy, które się tam dzieją:

- **FDI to jedyne pole z text input** — bo to jedyne, co się sensownie wpisuje palcem na mobilce. Dwie cyfry, koniec.
- **Haderup ma dwuetapowy input**: cyfra + jeden z czterech przycisków ze wszystkimi wariantami znak/pozycja. User nie musi pamiętać, czy "+ idzie przed czy po" — widzi obie opcje i klika właściwą. *Aktywny wybór = generation effect, brak friction klawiaturowego.*
- **Zsigmondy to wizualny krzyż** 2×2 (gp=górny prawy, gl=górny lewy, dp=dolny prawy, dl=dolny lewy) + osobne pole na cyfrę. Wynik składa się sam (└6). *Uczy struktury systemu przez wybieranie pozycji przestrzennej.*
- **Panorama pokazuje kontekst** — widzisz zaznaczony ząb w łuku, ale bez numerów. To prompt symulujący realną sytuację OSCE, gdzie patrzysz na model i musisz rozpoznać pozycję z układu sąsiadów.
- **Cechy jako chipy multi-select** — szybciej niż wpisywanie, ale nadal wymaga rozpoznania, że *"to ma skośny wałek, ale nie ma mamelonów"* — czyli świadomej decyzji.

Teraz rozwijam Ci to w pełny user journey, od zera do mastery.

---

## Pełny 5-stopniowy funnel — od eksploracji do OSCE-grade mastery

Każdy poziom ma inną funkcję pedagogiczną i inny typ interakcji. Cała progresja jest zaprojektowana tak, żeby **wysiłek poznawczy rósł stopniowo**, a student nie uderzał w ścianę na starcie ani nie nudził się na końcu.

### Level 1 · Atlas Eksploracyjny (recognition + encoding)

**Cel pedagogiczny**: Zbudować model mentalny. Użytkownik ma **zobaczyć i poczuć** strukturę uzębienia, zanim zacznie cokolwiek testować.

**Interakcja**: Pełna panorama (górna + dolna szczęka) z hotspotami na wszystkich 32 zębach. Klikasz ząb → side panel pokazuje kartę profilu z **wszystkimi trzema systemami równocześnie** (FDI: 26, Haderup: +6, Zsigmondy: └6, nazwa anatomiczna, liczba korzeni, kanałów, guzków, kluczowe cechy, funkcja). Brak testu, brak punktów, brak presji.

**Gamifikacja**: Progress bar *"odkryto 14/32 zębów"*. Osiągnięcie za 100% eksploracji (odznaka "Kartograf Uzębienia"). To jest *low-stakes onboarding*, który wprowadza strukturę bez stresu.

**Mapping techniczny**: Komponent `ImageIdentifyQuestion` w trybie eksploracyjnym — dokładnie ten sam pattern co Twój OPG atlas, tylko z innym obrazem i innymi hotspotami. Zero nowego kodu silnikowego, tylko treść + ewentualnie dodatkowa flaga *"exploration_mode"* w `identify_mode`, która wyłącza tryb testowy.

### Level 2 · Konwerter Systemów (cued recall, niskie stawki)

**Cel pedagogiczny**: Zbudować **mapę między systemami numeracji**. Gdy student opanuje FDI, dostaje proste zadania *"Ząb 26 w Haderup to...?"* albo *"└6 w FDI to...?"* — i uczy się konwersji bez kontekstu klinicznego.

**Interakcja**: Pojedyncze pytanie MCQ (4 opcje) lub segment picker. Pytania **mieszane we wszystkich kierunkach** (FDI→Haderup, Haderup→Zsigmondy, nazwa→FDI, etc.) — to jest interleaving w akcji. Timer 10 sekund na pytanie — desirable difficulty, buduje szybkość reakcji.

**Liczba pytań**: 32 zęby × 6 kierunków konwersji = 192 mikrofiszki. W FSRS to jest przyjemna porcja, która w ciągu 2-3 tygodni przy 10 min/dzień zostaje trwale zakodowana.

**Mapping techniczny**: `single_choice` z `timer_seconds: 10`. Żadnego nowego komponentu — leci w istniejącym `TopicSession`. Treść w SQL seed.

### Level 3 · Ślepa Panorama (pełny recall, OSCE simulator)

**To jest to, co zobaczyłeś na mockupie wyżej.** 

**Cel pedagogiczny**: Dokładne odwzorowanie stacji egzaminacyjnej. User dostaje panoramę z zaznaczonym zębem i musi wypełnić **cały formularz identyfikacji**: FDI, Haderup, Zsigmondy, nazwa anatomiczna, liczba korzeni, cechy charakterystyczne. Dokładnie to, co Jakub Egzaminator zada Ci na stacji.

**Interakcja**: Formularz jak na mockupie. Timer 60-90 sekund na ząb. Scoring: każde pole osobno (pełne punkty za komplet, częściowe za braki). Immediate feedback po submit z rozbiciem co poprawnie, co nie + miniaturowa karta wiedzy *"dlaczego"*.

**Trudność**: Highest na całej platformie. Multi-element recall = maksymalny wysiłek poznawczy = największy retention gain (Bjork's *desirable difficulties*).

**Mapping techniczny**: **To jest nowy typ pytania** — nazwijmy go `tooth_identification`. Wymaga nowego komponentu `ToothIdentificationQuestion` + schema rozszerzenia `questions`:

```sql
-- Dodaj do istniejącej tabeli questions:
ALTER TABLE questions ADD COLUMN IF NOT EXISTS tooth_answer JSONB;

-- Struktura tooth_answer:
-- {
--   "toothId": "26",
--   "correct": {
--     "fdi": "26",
--     "haderup": "+6",
--     "zsigmondy": "lower_left_quadrant:6",
--     "nameKey": "gorny_lewy_trzonowiec_pierwszy",
--     "rootsCount": 3,
--     "canalsCount": 4,
--     "features": ["oblique_ridge", "carabelli_cusp", "four_cusps_plus_one"]
--   },
--   "scoring": { "fdi": 2, "haderup": 2, "zsigmondy": 2, "name": 3, "roots": 2, "features": 4 }
-- }
```

`question_type = 'tooth_identification'`, obraz panoramy w `image_url`, `hotspots` zawiera **jeden hotspot** identyfikujący zaznaczony ząb (dla logiki podświetlenia). Komponent `ToothIdentificationQuestion` renderuje panoramę, formularz i handluje walidację.

### Level 4 · Model Photo OSCE (wyższy realism)

**Cel pedagogiczny**: Transfer z abstrakcji (schematycznej panoramy) do rzeczywistości (zdjęcia modelu lub pojedynczego zęba).

**Interakcja**: Zamiast schematu dostajesz **zdjęcie modelu 3D** (albo real-life zęba wyekstrahowanego/na modelu), widoczne 3-4 widoki (wargowy, językowy, mezjalny, żujący — tak jak w prezentacji, slajd 43 *"Ząb 13"*). Ten sam formularz co Level 3, ale prompt bliższy realnej sytuacji OSCE.

**Trudność**: Szczyt. Musisz zastosować cechy Mühlreitera, żeby określić stronę, i **rozpoznać grupę zęba z samych cech anatomicznych** bez wskazówki pozycyjnej.

**Mapping techniczny**: Ten sam komponent co Level 3, tylko inny `image_url` i brak hotspotu (user nie wie, gdzie ząb "był" w łuku, tylko co to za ząb jako obiekt). Zdjęcia modeli z Twojej prezentacji albo ze studium patologii/muzeum — kluczowe, żeby były różne ujęcia tego samego zęba.

### Level 5 · Speed Drill (maintenance)

**Cel pedagogiczny**: Utrzymanie automatyzmu. Po opanowaniu Levels 1-4, FSRS przypomina co jakiś czas — ale zamiast zmuszać do pełnego OSCE flow, robisz **5-sekundowe flashcardy** w trybie drill.

**Interakcja**: *"Ile kanałów w zębie 36?"* — 3 przyciski (2/3/4) → klik → następne. *"└3 w FDI = ?"* → 4 opcje MCQ → klik. Timer 5s. 30 pytań w 3 minuty. Perfekt pod wagon z domu na uczelnię.

**Mapping techniczny**: Tryb specjalny `rapid_drill` w istniejącym komponencie sesyjnym, który renderuje pytania z obniżonym timerem i uproszczonym UI. Sum integruje się z FSRS jak zwykłe powtórki.

---

## Progresja funnela — matematyka retencji

Teraz dlaczego kolejność jest ważna. Student, który **zaczyna od Level 3** (full OSCE form) bez Level 1 (atlas), nie ma modelu mentalnego — walczy z wszystkim jednocześnie i frustracja go odrzuci. Student, który **zostanie na Level 1** przez tydzień, ma iluzję wiedzy (*"znam przecież, widziałem"*), ale nie zdaje OSCE.

Progresja: **eksploracja → konwersja systemów → OSCE simulator → real-model identification → maintenance**. Każdy następny level opiera się na kompetencjach zbudowanych w poprzednim. System ANTARES może monitorować opanowanie per poziom i *odblokowywać* kolejne (lub rekomendować, co grać), co daje efekt gry RPG.

**Kwantyfikacja celu**: Student powinien osiągnąć **80% poprawności na Level 3 w mniej niż 90 sekund per ząb** = gotów do OSCE z tej kompetencji. To jest Twój *exam readiness score* dla tego tematu.

---

## Co do samego pytania "jak najefektywniej się uczyć" — rekomendacja **formy inputu**

Po rozbiciu na poziomy, odpowiedź na Twoje pytanie z pierwszej linii staje się klarowna. **Żadna pojedyncza metoda nie wygra**, ale **kombinacja strukturalna jest optymalna**:

| Faza nauki | Najefektywniejszy input | Dlaczego |
|---|---|---|
| **Eksploracja** (Level 1) | Hotspot click + info panel | Zero friction, budowa modelu mentalnego, recognition jest OK na tym etapie |
| **Konsolidacja** (Level 2) | MCQ z segment pickerami | Aktywny wybór (generation), ale z listy opcji (obniża entry barrier) |
| **Mastery** (Level 3-4) | Structured multi-field form | Full recall wszystkich komponentów, najbliżej realnej sytuacji OSCE |
| **Maintenance** (Level 5) | Rapid MCQ / quick pickers | Automatyzm nie wymaga pełnego recall, tylko szybkie rozpoznawanie |

**Kluczowa rada metodyczna**: **NIGDY nie rób pojedynczej metody dla wszystkich faz**. Typowy błąd edu-tech to *"robimy wszystko MCQ bo łatwo punktować"* → student zdaje testy, ale na OSCE się wywraca, bo nigdy nie musiał **produkować** odpowiedzi, tylko ją rozpoznawać.

---

## Co zbudować najpierw — rekomendacja implementacyjna

Patrząc przez pryzmat Twoich priorytetów (Stripe checkout > reszta), gdy przyjdzie czas na ten moduł, kolejność spritów:

**Sprint 1 (1 wieczór — tylko content, bez kodu)**: Seed do Level 1 (atlas) — obraz panoramy + 32 hotspoty z profilami zębów. Wpada w istniejący `ImageIdentifyQuestion`, zero nowego kodu. **Daje Ci od razu demo-ready feature** do pokazania inwestorom i na AccelBoost.

**Sprint 2 (1-2 wieczory — content-heavy)**: Level 2 (konwerter systemów) — 192 pytania w SQL, wszystkie `single_choice` z timerem. Żadnego nowego komponentu. Demo w standardowym flow sesyjnym.

**Sprint 3 (3-4 wieczory — nowy komponent)**: Level 3 (OSCE simulator). To jest inwestycja kodowa: nowy `question_type = 'tooth_identification'`, nowy komponent `ToothIdentificationQuestion`, nowa logika scoringu wielopolowego, rozszerzenie schema. Ale **to jest killer feature** — dokładne odwzorowanie egzaminu, nic takiego konkurencja nie ma.

**Sprint 4 (treść)**: Level 4 — tu zbierasz zdjęcia modeli zębów (albo użyj tych z Twojej prezentacji na slajdach 43, 44) i dodajesz jako alternatywne promptów do tego samego komponentu z Level 3.

**Sprint 5 (minor)**: Level 5 (speed drill) — tryb ekspresowy w już istniejącym komponencie sesyjnym. Drobna modyfikacja konfiguracji timer_seconds + UI simplification.

---

## Jeden krytyczny ruch, który zrobi różnicę

Zanim zaczniesz kodować cokolwiek z Level 3-5, **zrób content seed dla Level 1+2 w ten weekend**. To jest 64 profile zębów + 192 proste MCQ = ~256 pytań, które wpadną w Twoją obecną infrastrukturę **bez jednej linijki nowego TypeScriptu**. 

Dlaczego to jest kluczowe:
1. Daje Ci **demo-ready feature** od razu
2. Używa się tego **od pierwszego roku** — czyli masz content relevantny dla KNNP (Twój 2. rok to dokładnie ten poziom!)
3. Generuje **early data** o tym, na czym studenci się wywalają — zanim zainwestujesz w Level 3, wiesz, jakie cechy zębów są problematyczne, jak długo user siedzi nad każdym pytaniem, które systemy numeracji są trudniejsze
4. **Możesz sam tego używać** na swoich ćwiczeniach na ŚUM — dog-fooding w czystej postaci, najlepsze badania UX robisz na sobie

Gdy dojdzie do Sprintu 3 (OSCE simulator), będziesz już wiedział, co dokładnie student musi umieć, bo zobaczysz w analytics gdzie są blokady.

---

**TL;DR rekomendacji**: 
- Nie MCQ-only. Nie czysty text-input-only. **Hybrydowy multi-field form dla mastery level, adaptowany input per system numeracji** (FDI text, Haderup 4-button picker, Zsigmondy grid picker 2×2).
- **5-stopniowy progresywny funnel**: Atlas → Konwerter → OSCE Simulator → Model Photo → Speed Drill.
- **Zacznij od content**, nie od kodu — Levels 1-2 wpadają w Twoją obecną infrastrukturę zero-shot. Level 3 to pojedyncza inwestycja kodowa, która odblokuje Level 4 za free.

Chcesz, żebym następnym krokiem rozpisał **konkretny SQL seed** dla Level 1 (atlas — 32 hotspoty z profilami) albo napisał **Cursor prompt** dla komponentu `ToothIdentificationQuestion` z Level 3? Obie ścieżki są gotowe do odpalenia, zależy, czy masz chęć najpierw załatwić content (Level 1), czy od razu projektujesz killer feature (Level 3).

## Human

to wiesz co - potrzebuję najpierw tabelki kompleksowej mniej więcje tak, jak już próbowałeś wcześniej, potrzebujemy jeszcze ilości guzków, cechy anatomiczne korony, kształt bruzdy może?

## Assistant

_[Claude used project_knowledge_search]_

Dobra, mam kontekst Twojej bazy. Teraz do sedna — kompleksowa tabelka, która Ci siądzie zarówno do **nauki osobistej**, jak i do **seedowania contentu** w module. Zrobiłem ją tak, żeby była jednocześnie *look-up reference* (gdy potrzebujesz sprawdzić "ile kanałów ma 14") i *learning matrix* (gdy uczysz się cech rozróżniających).

Zacznę od tabelki, potem pod nią dorzucę **skojarzenia i wzorce**, które sprawią, że zamiast 32 osobnych wierszy zobaczysz 8 grup z regularnościami. Bo 32 fakty = niemożliwe do zapamiętania, ale 8 grup + modyfikatory = robota na weekend.

---

## Kompleksowa tabela anatomii zębów stałych

Legenda skrótów (żeby tabela nie puchła):
- **FDI** / **Haderup** / **Zsigmondy** — trzy systemy numeracji
- **K-1/K-2/K-3** = 1/2/3 korzenie
- **Kn** = liczba kanałów typowa (± warianty)
- **G** = liczba guzków na powierzchni żującej (dla siekaczy brak, piszę *brzeg sieczny*)
- **Mühl 3/3** = spełnia wszystkie 3 cechy Mühlreitera; *ledwo* = cechy zaznaczone minimalnie

### Szczęka (górne) — kwadranty 1 i 2

| Ząb | FDI | Haderup | Zsigmondy | Nazwa | Korzenie | Kanały | Guzki | Kształt korony | Bruzdy / wzór | Cechy unikalne |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 11 | 1+ | ⌐1 | siekacz centralny górny prawy | 1 | 1 | *brzeg sieczny* + 3 mamelony u młodych | łopata (szeroki, trapezowaty) | — | największy z siekaczy, guzek zębowy z listewkami brzeżnymi na pow. podniebiennej |
| 2 | 12 | 2+ | ⌐2 | siekacz boczny górny prawy | 1 | 1 | *brzeg sieczny* pochylony dystalnie | smuklejsza łopata | — | listewki brzeżne w kształcie **Y** + *foramen caecum* (otwór ślepy) |
| 3 | 13 | 3+ | ⌐3 | kieł górny prawy | 1 | 1 | **1 guzek sieczny** zaostrzony | pięciokąt z wyraźnym szpicem | — | **najdłuższy korzeń w uzębieniu**, Mühl 3/3 najostrzej, 3 wałki na pow. podniebiennej |
| 4 | 14 | 4+ | ⌐4 | pierwszy przedtrzonowiec górny prawy | **2** (policzkowy + podniebienny) | **2** | 2 (policzkowy wyższy + podniebienny niższy) | sześcian ze ściętymi krawędziami | pojedyncza bruzda przednio-tylna | **jedyny premolar z 2 korzeniami**, "wcięcie na kła" na pow. mezjalnej |
| 5 | 15 | 5+ | ⌐5 | drugi przedtrzonowiec górny prawy | 1 (czasem 2) | 1 (czasem 2) | 2 (równe wysokością) | symetryczny sześcian | pojedyncza bruzda przednio-tylna | symetria guzków, brak "wcięcia na kła", owalna pow. żująca |
| 6 | 16 | 6+ | ⌐6 | pierwszy trzonowiec górny prawy | **3** (MB, DB, P) | **4** (MB1 + **MB2** + DB + P) | **4 + Carabelli u ~25%** | romboidalny / czworokątny | **bruzda w kształcie H** | **skośny wałek** (oblique ridge) łączy MP z DB — *tylko górne!* |
| 7 | 17 | 7+ | ⌐7 | drugi trzonowiec górny prawy | 3 | 3 (czasem 4) | 3-4 (wariant Zuckerkandla) | czworokąt / trójkąt / owal (3 odmiany) | bruzda H spłaszczona | zanikający guzek DL, większa zmienność niż 16 |
| 8 | 18 | 8+ | ⌐8 | ząb mądrości górny prawy | zmienne (1-3, często zlane) | zmienne | **3-8** | nieregularny, często szczątkowy | promieniste bruzdy | najbardziej nieprzewidywalny ząb, ~20% populacji bez zawiązka |
| 1 | 21 | 1+ | 1¬ | siekacz centralny górny lewy | 1 | 1 | *brzeg sieczny* + mamelony | łopata | — | lustro 11 |
| 2 | 22 | 2+ | 2¬ | siekacz boczny górny lewy | 1 | 1 | *brzeg sieczny* | smuklejsza łopata | — | lustro 12 |
| 3 | 23 | 3+ | 3¬ | kieł górny lewy | 1 | 1 | 1 | pięciokąt | — | lustro 13 |
| 4 | 24 | 4+ | 4¬ | pierwszy przedtrzonowiec górny lewy | 2 | 2 | 2 | sześcian | bruzda przednio-tylna | lustro 14, 2 korzenie |
| 5 | 25 | 5+ | 5¬ | drugi przedtrzonowiec górny lewy | 1 | 1 | 2 | sześcian | bruzda przednio-tylna | lustro 15 |
| 6 | 26 | 6+ | 6¬ | pierwszy trzonowiec górny lewy | 3 | 4 | 4 + Carabelli | czworokąt | H | lustro 16, **skośny wałek + MB2** |
| 7 | 27 | 7+ | 7¬ | drugi trzonowiec górny lewy | 3 | 3 | 3-4 | zmienny | H spłaszczona | lustro 17 |
| 8 | 28 | 8+ | 8¬ | ząb mądrości górny lewy | zmienne | zmienne | 3-8 | nieregularny | promieniste | lustro 18 |

### Żuchwa (dolne) — kwadranty 3 i 4

| Ząb | FDI | Haderup | Zsigmondy | Nazwa | Korzenie | Kanały | Guzki | Kształt korony | Bruzdy / wzór | Cechy unikalne |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 31 | 1− | 1⌐ | siekacz centralny dolny lewy | 1 | 1 (czasem 2) | *brzeg sieczny* prosty | dłuto (wąski, symetryczny) | — | **najmniejszy ząb w uzębieniu**, Mühl *ledwo* |
| 2 | 32 | 2− | 2⌐ | siekacz boczny dolny lewy | 1 | 1 (czasem 2) | *brzeg sieczny* lekko skośny | dłuto | — | nieco większy od 31, cecha kąta 2-3° |
| 3 | 33 | 3− | 3⌐ | kieł dolny lewy | 1 | 1 | 1 | pięciokąt smuklejszy | — | korzeń krótszy od 13, bardziej spłaszczony bocznie, guzek pow. językowej słaby |
| 4 | 34 | 4− | 4⌐ | pierwszy przedtrzonowiec dolny lewy | 1 | 1 | **2 (duży policzkowy + mały językowy)** | skośny sześcian — spad językowy | bruzda przednio-tylna skrócona | **korona pochylona językowo**, najmniejszy premolar, guzek językowy niemal szczątkowy |
| 5 | 35 | 5− | 5⌐ | drugi przedtrzonowiec dolny lewy | 1 | 1 | 2 (równe) lub **3** (1 policzkowy + 2 językowe) | sześcian pochylony językowo | bruzda **Y** (3 guzki) lub **+** (2 guzki) | korona też pochylona językowo, guzek językowy rozwinięty |
| 6 | 36 | 6− | 6⌐ | pierwszy trzonowiec dolny lewy | **2** (mezjalny + dystalny) | **3** (MB + ML + D) | **5** (3 policzkowe + 2 językowe) | prostokąt wydłużony mezjo-dystalnie | **bruzda Y5** (klasyczna) lub +5 | **jedyny ząb z 5 guzkami bez nazwy własnej**, otwór ślepy na pow. policzkowej |
| 7 | 37 | 7− | 7⌐ | drugi trzonowiec dolny lewy | 2 | 3 | **4** (2+2, równe) | kwadratowy | **bruzda +** (krzyż) | 4 guzki równe, jedna bruzda otworu ślepego na policzkowej |
| 8 | 38 | 8− | 8⌐ | ząb mądrości dolny lewy | 2 (często zlane) | 2-3 | 4-5 | nieregularny | zmienne | radix entomolaris (dodatkowy korzeń językowy) u ~3-5% populacji kaukaskiej, >30% azjatyckiej |
| 1 | 41 | 1− | ⌐1 | siekacz centralny dolny prawy | 1 | 1 | *brzeg sieczny* | dłuto | — | lustro 31 |
| 2 | 42 | 2− | ⌐2 | siekacz boczny dolny prawy | 1 | 1 | *brzeg sieczny* | dłuto | — | lustro 32 |
| 3 | 43 | 3− | ⌐3 | kieł dolny prawy | 1 | 1 | 1 | pięciokąt | — | lustro 33 |
| 4 | 44 | 4− | ⌐4 | pierwszy przedtrzonowiec dolny prawy | 1 | 1 | 2 | skośny | bruzda skrócona | lustro 34 |
| 5 | 45 | 5− | ⌐5 | drugi przedtrzonowiec dolny prawy | 1 | 1 | 2 lub 3 | sześcian | Y lub + | lustro 35 |
| 6 | 46 | 6− | ⌐6 | pierwszy trzonowiec dolny prawy | 2 | 3 | 5 | prostokąt | Y5 / +5 | lustro 36 |
| 7 | 47 | 7− | ⌐7 | drugi trzonowiec dolny prawy | 2 | 3 | 4 | kwadrat | + | lustro 47 |
| 8 | 48 | 8− | ⌐8 | ząb mądrości dolny prawy | 2 | 2-3 | 4-5 | nieregularny | zmienne | lustro 38, radix entomolaris |

**Uwaga o symbolach Zsigmondy**: system używa kątownika rozcinającego jamę ustną na 4 kwadranty z perspektywy lekarza. Symbole `⌐` `¬` `⌐` (z kropką nad cyfrą to górne, pod = dolne, w prawo od cyfry = strona lewa pacjenta, w lewo = prawa). W tabeli używam uproszczenia tekstowego bo prawdziwe symbole to Unicode box-drawing characters (└ ┐ ┘ ┌) — w digital produkcie najlepiej renderować to jako grafiki SVG, nie tekst.

---

## Skojarzenia i wzorce — żeby to się zapamiętało

Tabela powyżej to **referencja**. Poniżej **motor zapamiętywania** — bo 32 zęby to dużo, ale jak zobaczysz, że to 8 grup × 4 kwadranty + zasady symetrii, robi się banalnie.

### Zasada 1 — Diagonalna symetria: każdy ząb ma 3 "bliźniaków"

Ząb 16 (pierwszy górny lewy trzonowiec) ma **trzy lustrzane odbicia**: 26 (lustro strzałkowe), 46 (lustro poziome), 36 (lustro obrotowe). Jeśli znasz anatomię jednego zęba z każdej grupy, znasz wszystkie 32. Czyli **faktycznie uczysz się 8 zębów**, nie 32.

Mnemonika: *"Uczę się prawej dolnej połowy, reszta leci sama"*.

### Zasada 2 — Wzór korzeni rośnie "w piramidzie"

Idąc od siekacza (1) do trzonowca (8), liczba korzeni rośnie w regularny sposób:

**Górne (szczęka)**: 1 → 1 → 1 → **2** → 1 → **3** → 3 → zmienne  
**Dolne (żuchwa)**: 1 → 1 → 1 → 1 → 1 → **2** → 2 → zmienne

Skojarzenie: *"Górne zawsze mają więcej korzeni niż dolne, bo szczęka musi się oprzeć o zatokę szczękową — potrzebuje stołka 3-nogiego"*. Dolne siedzą w litej żuchwie, wystarczą 2 korzenie.

**Wyjątek-killer (zapamiętaj): 14/24 ma 2 korzenie.** To jedyny premolar z 2 korzeniami w całym uzębieniu. Dlaczego? Bo anatomicznie "naśladuje" górny trzonowiec — ewolucyjny artefakt. Możesz to powiedzieć asystentowi na pytanie o ciekawostkę i dostaniesz dobre oko.

### Zasada 3 — Liczba kanałów = liczba korzeni + "wyjątki endodontyczne"

Reguła kciuka: kanałów tyle co korzeni. **Dwa wyjątki:**
- **16/26 mają 4 kanały** (bo korzeń MB ma 2 kanały — MB1 i MB2). To jest *słynny "MB2 endodoncji"* — jeśli endodontysta nie znajdzie MB2, leczenie kanałowe zawodzi. Statystyki: MB2 występuje u ~60-80% górnych pierwszych trzonowców, ale jest często pomijany.
- **36/46 mają 3 kanały mimo 2 korzeni** (korzeń mezjalny ma 2 kanały — MB i ML). Analogiczna logika: 2 korzenie, 3 kanały.

Skojarzenie: *"Mezjalny korzeń zawsze ma większą szansę na 2 kanały, bo szerszy i bardziej spłaszczony"*.

### Zasada 4 — Guzki: od zera do pięciu

| Ząb | Guzki | Wzór |
|---|---|---|
| Siekacze | 0 (brzeg sieczny) | nic |
| Kły | 1 | szpic |
| Premolary | 2 | policzkowy + językowy/podniebienny |
| Trzonowce górne 16, 26 | 4 (+Carabelli u 25%) | kwadrat |
| Trzonowce górne 17, 27 | 3-4 | wariant |
| Trzonowce dolne 36, 46 | **5** | 3 policzkowe + 2 językowe |
| Trzonowce dolne 37, 47 | 4 | 2 policzkowe + 2 językowe |

Mnemonika funkcjonalna: *"Przednie tną (brzeg sieczny), kły rozrywają (1 szpic), premolary przechodzą (2 guzki), trzonowce miażdżą (4-5 guzków dla maksymalnej powierzchni)"*. Kształt służy funkcji.

**Carabelli** to guzek dodatkowy na powierzchni podniebiennej guzka mezjalno-podniebiennego **tylko górnego pierwszego trzonowca (16/26)**. Występuje u ~25-60% populacji (zależnie od etniczności — u Europejczyków częściej). Nazwany od Georga Carabelliego, węgierskiego dentysty z XIX wieku. Pytanie typu "wymień anatomiczne warianty" na ustnym — to jest Twój trump card.

### Zasada 5 — Bruzdy: 3 podstawowe wzory

Bruzdy (rowki oddzielające guzki) tworzą **charakterystyczne litery/kształty** na powierzchni żującej, które pozwalają od jednego rzutu oka rozpoznać ząb:

- **Bruzda H** (litera H, dwie pionowe + jedna pozioma): **pierwszy trzonowiec górny** (16/26). Kluczowy element identyfikacji.
- **Bruzda Y** (trójramienna, ramię idzie w różnych kierunkach): **pierwszy trzonowiec dolny z 5 guzkami** (Y5). Zanikająca ewolucyjnie — starsi autorzy piszą, że u neandertalczyków była dominująca.
- **Bruzda +** (krzyż): **drugi trzonowiec dolny** (37/47) z 4 guzkami. Regularna, symetryczna.
- **Bruzda przednio-tylna** (jeden rowek mezjo-dystalny): premolary. Różni się długością — krótka w 34, dłuższa w 35.

Skojarzenie: *"Górne trzonowce mówią H (jak HIGH), dolne pierwsze mówią Y lub +, dolne drugie zawsze +"*.

### Zasada 6 — Skośny wałek = "górny trzonowiec" bez wątpliwości

**Oblique ridge** (skośny wałek szkliwny) łączący **guzek mezjalno-podniebienny** z **guzkiem dystalno-policzkowym** — występuje **TYLKO na górnych trzonowcach** (16, 26, 17, 27, rzadziej 18/28). Jak to zobaczysz na przekroju → natychmiast wiesz, że to górny trzonowiec.

To jest tak charakterystyczne, że na OSCE jeśli wskazujesz na skośny wałek, egzaminator wie, że umiesz. Mnemonika: *"Górne trzonowce mają skośny wałek jak most między dwoma guzkami"*.

### Zasada 7 — Cechy Mühlreitera: gradacja jasności

Cechy Mühlreitera (K-K-W: **K**ąt mezjalny ostry, **K**orzeń odchylony dystalnie, **W**ypukłość mezjalnie) spełnia każda grupa, ale **z różną jasnością**:

- **Kły** — spełniają wszystkie 3 cechy najostrzej (dlatego najłatwiej powiedzieć, czy to lewy czy prawy)
- **Siekacze górne** — wyraźne, szczególnie cecha kąta
- **Siekacze dolne** — cechy ledwo zaznaczone, trudno odróżnić lewy od prawego bez dokładnej obserwacji
- **Premolary** — umiarkowane
- **Trzonowce** — cecha kąta nie dotyczy (to nie siekacze ani kły), cecha wypukłości umiarkowana, cecha korzenia wyraźna

Na OSCE najłatwiej określisz stronę kła → od niego trenuj.

### Zasada 8 — Dolne premolary są pochylone językowo (tylko one!)

Charakterystyczna cecha **34, 35, 44, 45**: korona pochyla się językowo względem osi korzenia. Jeśli patrzysz na wyekstrahowany premolar i widzisz, że korona jest "przekrzywiona" w jedną stronę — to jest dolny. Logika biomechaniczna: łuk dolny jest węższy niż górny, korony muszą "nadgonić" żeby trafić w bruzdy górnych trzonowców przy okluzji.

---

## Mini-protokół identyfikacji na OSCE (gdy masz ząb w ręku/na modelu)

Gdy widzisz nieznany ząb, jedź algorytmem:

1. **Górny czy dolny?** — liczba korzeni (3=górny trzonowiec, 2 rozstawione=dolny trzonowiec, 2 policzkowo-podniebiennie=górny pierwszy premolar), kształt korony (łopata = górny siekacz, dłuto = dolny siekacz).
2. **Która grupa?** — patrz na liczbę guzków (0 = siekacz, 1 = kieł, 2 = premolar, 4-5 = trzonowiec).
3. **Który z grupy?** — pierwszy trzonowiec górny ma skośny wałek i H, dolny ma 5 guzków i Y. Cechy unikalne z tabeli.
4. **Lewy czy prawy?** — cechy Mühlreitera, kąt mezjalny zaostrzony wskazuje środek, korzeń odchyla się dystalnie. Dla trzonowców: guzek dystalno-policzkowy jest zawsze mniejszy od mezjalno-policzkowego, co wskazuje stronę dystalną.
5. **Numer FDI** → **konwersja na Haderup i Zsigmondy** (3 systemy = 3 zapis).

---

**Bottom line**: Ta tabelka + 8 zasad powyżej to jest **twój lean dataset** do stworzenia Levels 1-5 w module OSCE, **i jednocześnie Twoje przygotowanie na kolosa z anatomii zębów na 2. roku ŚUM**. Dwa w jednym. 

Chcesz, żebym następnym krokiem rozpisał to w **SQL seed** (32 profile zębów + pytania FDI Decoder + Mystery Tooth) gotowe do wrzucenia w Supabase? Albo wolisz najpierw sam to przeczytać na spokojnie i przećwiczyć na pojedynczym zębie, żeby czuć, czy system skojarzeń siada?

## Human

najpierw to ja się sam chcę nauczyć :D Więc chcę tabelkę, z którą będę mogł współpracowac, idk czy to jest word czy excel - Potrzebujemy tak: GrupaLiczba korzeniLiczba kanałów (typowo)Liczba guzkówKształt koronyKształtBruzdFunkcjaCecha unikalna,

## Assistant

 Jasne, robimy to w Excelu — to jest stricte *look-up table* do powtórki, a Excel daje Ci w bonusie filtrowanie (np. "pokaż mi tylko zęby z 3 korzeniami"), sortowanie i osobny arkusz do self-testu, gdzie możesz zakrywać kolumny. Word byłby tylko do druku. Excel zjada dwa cele jednym strzałem.

Wjeżdżam ze skillem, bo to jest arkusz z formatowaniem i drugim arkuszem pomocniczym, więc nie chcę Ci zrobić byle czego.

_[Claude used view]_

_[Claude used view]_

OK, mam wszystkie ważne rzeczy. Projekt arkusza: **3 zakładki** — główna referencyjna tabela, arkusz self-test z ukrytymi kolumnami do nauki, oraz mini-legenda z zasadami-mnemonikami. Lecę kodować.

**Claude created `generate_anatomia_zebow.py`**

```python
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

wb = Workbook()

# ============================================================
# SHEET 1: Główna tabela referencyjna
# ============================================================
ws = wb.active
ws.title = "Anatomia zębów"

COLOR_SIEKACZE = "E6F1FB"
COLOR_KLY = "FAEEDA"
COLOR_PREMOLARY = "EAF3DE"
COLOR_TRZONOWCE = "EEEDFE"
COLOR_OSMKI = "F1EFE8"

COLOR_HEADER = "051615"
COLOR_HEADER_TEXT = "FFFFFF"
COLOR_GOLD = "C9A84C"

COLOR_SZCZEKA = "FBEAF0"
COLOR_ZUCHWA = "E1F5EE"

thin = Side(border_style="thin", color="B4B2A9")
border_all = Border(left=thin, right=thin, top=thin, bottom=thin)

headers = [
    "FDI",
    "Haderup",
    "Zsigmondy",
    "Łuk",
    "Grupa",
    "Nazwa pełna",
    "Strona",
    "Korzenie",
    "Kanały (typ.)",
    "Guzki",
    "Kształt korony",
    "Kształt bruzd",
    "Funkcja",
    "Cecha unikalna",
]

for col_idx, header in enumerate(headers, start=1):
    cell = ws.cell(row=1, column=col_idx, value=header)
    cell.font = Font(name="Arial", bold=True, size=11, color=COLOR_HEADER_TEXT)
    cell.fill = PatternFill("solid", start_color=COLOR_HEADER)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border_all

data = [
    # ====== SZCZĘKA PRAWA (kwadrant 1) ======
    ("11", "1+", "⌐1", "szczęka", "siekacze", "siekacz centralny górny prawy", "prawa",
     "1", "1", "brzeg sieczny + 3 mamelony u młodych",
     "łopata — szeroki, trapezowaty, wypukła pow. wargowa",
     "brak (brzeg sieczny)",
     "odcinanie kęsów, estetyka, mowa",
     "największy z siekaczy; guzek zębowy z listewkami brzeżnymi na pow. podniebiennej"),

    ("12", "2+", "⌐2", "szczęka", "siekacze", "siekacz boczny górny prawy", "prawa",
     "1", "1", "brzeg sieczny pochylony dystalnie",
     "smuklejsza łopata, brzeg sieczny ukośny",
     "brak",
     "odcinanie kęsów, estetyka, mowa",
     "listewki brzeżne w kształcie Y + foramen caecum (otwór ślepy) przy guzku"),

    ("13", "3+", "⌐3", "szczęka", "kły", "kieł górny prawy", "prawa",
     "1", "1", "1 guzek sieczny zaostrzony",
     "pięciokąt z wyraźnym szpicem, mocne wypukłości",
     "brak",
     "odrywanie, estetyka, prowadzenie kła",
     "NAJDŁUŻSZY KORZEŃ w uzębieniu; Mühlreiter 3/3 najostrzej; 3 wałki na pow. podniebiennej"),

    ("14", "4+", "⌐4", "szczęka", "premolary", "pierwszy przedtrzonowiec górny prawy", "prawa",
     "2 (policzkowy + podniebienny)", "2",
     "2 (guzek policzkowy wyższy, podniebienny niższy)",
     "sześcian ze ściętymi krawędziami, trapezoidalna pow. żująca",
     "pojedyncza bruzda przednio-tylna",
     "rozdrabnianie",
     "JEDYNY PREMOLAR Z 2 KORZENIAMI; wcięcie 'na kła' na pow. mezjalnej"),

    ("15", "5+", "⌐5", "szczęka", "premolary", "drugi przedtrzonowiec górny prawy", "prawa",
     "1 (czasem 2)", "1 (czasem 2)",
     "2 guzki równe wysokością",
     "symetryczny sześcian, owalna pow. żująca",
     "pojedyncza bruzda przednio-tylna",
     "rozdrabnianie",
     "symetria guzków; BRAK wcięcia na kła (odróżnia od 14)"),

    ("16", "6+", "⌐6", "szczęka", "trzonowce", "pierwszy trzonowiec górny prawy", "prawa",
     "3 (MB + DB + P)", "4 (MB1 + MB2 + DB + P)",
     "4 + guzek Carabellego u ~25%",
     "romboidalny / czworokątny",
     "litera H (dwie pionowe + jedna pozioma)",
     "miażdżenie",
     "SKOŚNY WAŁEK łączy guzek MP z DB (tylko górne trzonowce!); słynny kanał MB2"),

    ("17", "7+", "⌐7", "szczęka", "trzonowce", "drugi trzonowiec górny prawy", "prawa",
     "3", "3 (czasem 4)",
     "3-4 (3 odmiany wg Zuckerkandla)",
     "czworokąt / trójkąt / owal — 3 warianty morfologiczne",
     "H spłaszczona lub trójkątna",
     "miażdżenie",
     "zanikający guzek dystalno-językowy; większa zmienność niż 16"),

    ("18", "8+", "⌐8", "szczęka", "ósemki", "ząb mądrości górny prawy", "prawa",
     "zmienne (1-3, często zlane)", "zmienne",
     "3-8 (ogromna zmienność)",
     "nieregularny, często szczątkowy 'soplowaty'",
     "promieniste bruzdy zbiegające się centralnie",
     "szczątkowa / rezerwa protetyczna",
     "NAJWIĘKSZA ZMIENNOŚĆ w uzębieniu; ~20% populacji bez zawiązka"),

    # ====== SZCZĘKA LEWA (kwadrant 2) ======
    ("21", "1+", "1¬", "szczęka", "siekacze", "siekacz centralny górny lewy", "lewa",
     "1", "1", "brzeg sieczny + mamelony",
     "łopata",
     "brak",
     "odcinanie kęsów, estetyka, mowa",
     "lustrzane odbicie 11"),

    ("22", "2+", "2¬", "szczęka", "siekacze", "siekacz boczny górny lewy", "lewa",
     "1", "1", "brzeg sieczny",
     "smuklejsza łopata",
     "brak",
     "odcinanie kęsów, estetyka, mowa",
     "lustrzane odbicie 12; listewki Y + foramen caecum"),

    ("23", "3+", "3¬", "szczęka", "kły", "kieł górny lewy", "lewa",
     "1", "1", "1",
     "pięciokąt",
     "brak",
     "odrywanie, estetyka, prowadzenie kła",
     "lustrzane odbicie 13"),

    ("24", "4+", "4¬", "szczęka", "premolary", "pierwszy przedtrzonowiec górny lewy", "lewa",
     "2", "2", "2",
     "sześcian",
     "bruzda przednio-tylna",
     "rozdrabnianie",
     "lustrzane odbicie 14; 2 korzenie"),

    ("25", "5+", "5¬", "szczęka", "premolary", "drugi przedtrzonowiec górny lewy", "lewa",
     "1", "1", "2",
     "sześcian symetryczny",
     "bruzda przednio-tylna",
     "rozdrabnianie",
     "lustrzane odbicie 15"),

    ("26", "6+", "6¬", "szczęka", "trzonowce", "pierwszy trzonowiec górny lewy", "lewa",
     "3", "4", "4 + Carabelli",
     "czworokątny",
     "litera H",
     "miażdżenie",
     "lustrzane odbicie 16; skośny wałek + MB2"),

    ("27", "7+", "7¬", "szczęka", "trzonowce", "drugi trzonowiec górny lewy", "lewa",
     "3", "3", "3-4",
     "zmienny",
     "H spłaszczona",
     "miażdżenie",
     "lustrzane odbicie 17"),

    ("28", "8+", "8¬", "szczęka", "ósemki", "ząb mądrości górny lewy", "lewa",
     "zmienne", "zmienne", "3-8",
     "nieregularny",
     "promieniste",
     "szczątkowa",
     "lustrzane odbicie 18"),

    # ====== ŻUCHWA LEWA (kwadrant 3) ======
    ("31", "1-", "1⌐", "żuchwa", "siekacze", "siekacz centralny dolny lewy", "lewa",
     "1", "1 (czasem 2)",
     "brzeg sieczny prosty, prostopadły do osi",
     "dłuto — wąski, symetryczny",
     "brak",
     "odcinanie kęsów, mowa",
     "NAJMNIEJSZY ZĄB W UZĘBIENIU; cechy Mühlreitera ledwo zaznaczone"),

    ("32", "2-", "2⌐", "żuchwa", "siekacze", "siekacz boczny dolny lewy", "lewa",
     "1", "1 (czasem 2)",
     "brzeg sieczny lekko skośny (2-3°)",
     "dłuto",
     "brak",
     "odcinanie kęsów, mowa",
     "nieco większy od 31; cecha kąta dyskretna"),

    ("33", "3-", "3⌐", "żuchwa", "kły", "kieł dolny lewy", "lewa",
     "1", "1", "1",
     "pięciokąt smuklejszy niż górny",
     "brak",
     "odrywanie, estetyka",
     "korzeń krótszy od 13, bardziej spłaszczony bocznie; guzek pow. językowej słabo rozwinięty"),

    ("34", "4-", "4⌐", "żuchwa", "premolary", "pierwszy przedtrzonowiec dolny lewy", "lewa",
     "1", "1",
     "2 (DUŻY policzkowy + MAŁY językowy)",
     "skośny sześcian — spad językowy",
     "bruzda przednio-tylna skrócona",
     "rozdrabnianie",
     "KORONA POCHYLONA JĘZYKOWO; najmniejszy premolar; guzek językowy prawie szczątkowy"),

    ("35", "5-", "5⌐", "żuchwa", "premolary", "drugi przedtrzonowiec dolny lewy", "lewa",
     "1", "1",
     "2 (równe) lub 3 (1 policzkowy + 2 językowe)",
     "sześcian pochylony językowo",
     "Y (przy 3 guzkach) lub + (przy 2 guzkach)",
     "rozdrabnianie",
     "korona też pochylona językowo; guzek językowy w pełni rozwinięty"),

    ("36", "6-", "6⌐", "żuchwa", "trzonowce", "pierwszy trzonowiec dolny lewy", "lewa",
     "2 (mezjalny + dystalny)", "3 (MB + ML + D)",
     "5 (3 policzkowe + 2 językowe)",
     "prostokąt wydłużony mezjo-dystalnie",
     "Y5 (klasyczna) lub +5",
     "miażdżenie",
     "JEDYNY ZĄB Z 5 GUZKAMI BEZ NAZWY WŁASNEJ; otwór ślepy na pow. policzkowej"),

    ("37", "7-", "7⌐", "żuchwa", "trzonowce", "drugi trzonowiec dolny lewy", "lewa",
     "2", "3",
     "4 (2 policzkowe + 2 językowe, równe)",
     "kwadratowy",
     "krzyż (+)",
     "miażdżenie",
     "4 równe guzki; jedna bruzda z otworem ślepym na policzkowej"),

    ("38", "8-", "8⌐", "żuchwa", "ósemki", "ząb mądrości dolny lewy", "lewa",
     "2 (często zlane)", "2-3",
     "4-5",
     "nieregularny",
     "zmienne",
     "szczątkowa",
     "radix entomolaris (dodatkowy korzeń językowy) u ~3-5% Europejczyków, >30% Azjatów"),

    # ====== ŻUCHWA PRAWA (kwadrant 4) ======
    ("41", "1-", "⌐1", "żuchwa", "siekacze", "siekacz centralny dolny prawy", "prawa",
     "1", "1", "brzeg sieczny",
     "dłuto",
     "brak",
     "odcinanie kęsów, mowa",
     "lustrzane odbicie 31; najmniejszy ząb"),

    ("42", "2-", "⌐2", "żuchwa", "siekacze", "siekacz boczny dolny prawy", "prawa",
     "1", "1", "brzeg sieczny",
     "dłuto",
     "brak",
     "odcinanie kęsów, mowa",
     "lustrzane odbicie 32"),

    ("43", "3-", "⌐3", "żuchwa", "kły", "kieł dolny prawy", "prawa",
     "1", "1", "1",
     "pięciokąt",
     "brak",
     "odrywanie, estetyka",
     "lustrzane odbicie 33"),

    ("44", "4-", "⌐4", "żuchwa", "premolary", "pierwszy przedtrzonowiec dolny prawy", "prawa",
     "1", "1", "2",
     "skośny sześcian",
     "bruzda skrócona",
     "rozdrabnianie",
     "lustrzane odbicie 34; korona pochylona językowo"),

    ("45", "5-", "⌐5", "żuchwa", "premolary", "drugi przedtrzonowiec dolny prawy", "prawa",
     "1", "1", "2 lub 3",
     "sześcian",
     "Y lub +",
     "rozdrabnianie",
     "lustrzane odbicie 35"),

    ("46", "6-", "⌐6", "żuchwa", "trzonowce", "pierwszy trzonowiec dolny prawy", "prawa",
     "2", "3", "5",
     "prostokąt",
     "Y5 / +5",
     "miażdżenie",
     "lustrzane odbicie 36; 5 guzków; otwór ślepy na policzkowej"),

    ("47", "7-", "⌐7", "żuchwa", "trzonowce", "drugi trzonowiec dolny prawy", "prawa",
     "2", "3", "4",
     "kwadrat",
     "krzyż (+)",
     "miażdżenie",
     "lustrzane odbicie 37"),

    ("48", "8-", "⌐8", "żuchwa", "ósemki", "ząb mądrości dolny prawy", "prawa",
     "2", "2-3", "4-5",
     "nieregularny",
     "zmienne",
     "szczątkowa",
     "lustrzane odbicie 38; radix entomolaris"),
]

group_colors = {
    "siekacze": COLOR_SIEKACZE,
    "kły": COLOR_KLY,
    "premolary": COLOR_PREMOLARY,
    "trzonowce": COLOR_TRZONOWCE,
    "ósemki": COLOR_OSMKI,
}

for row_idx, row in enumerate(data, start=2):
    group = row[4]
    fill_color = group_colors.get(group, "FFFFFF")
    for col_idx, value in enumerate(row, start=1):
        cell = ws.cell(row=row_idx, column=col_idx, value=value)
        cell.font = Font(name="Arial", size=10)
        cell.fill = PatternFill("solid", start_color=fill_color)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        if col_idx in (1, 2, 3):
            cell.font = Font(name="Arial", size=10, bold=True)
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)

column_widths = {
    "A": 7,
    "B": 9,
    "C": 10,
    "D": 9,
    "E": 11,
    "F": 32,
    "G": 8,
    "H": 18,
    "I": 18,
    "J": 32,
    "K": 32,
    "L": 28,
    "M": 22,
    "N": 48,
}
for col_letter, width in column_widths.items():
    ws.column_dimensions[col_letter].width = width

ws.freeze_panes = "A2"
ws.auto_filter.ref = f"A1:{get_column_letter(len(headers))}{len(data)+1}"

ws.row_dimensions[1].height = 32
for r in range(2, len(data) + 2):
    ws.row_dimensions[r].height = 56

# ============================================================
# SHEET 2: Self-test (do zakrywania kolumn)
# ============================================================
ws2 = wb.create_sheet("Self-test")

ws2.cell(row=1, column=1, value="Instrukcja").font = Font(name="Arial", bold=True, size=12, color=COLOR_HEADER_TEXT)
ws2.cell(row=1, column=1).fill = PatternFill("solid", start_color=COLOR_HEADER)
ws2.merge_cells("A1:H1")
ws2.cell(row=1, column=1).alignment = Alignment(horizontal="center", vertical="center")
ws2.row_dimensions[1].height = 22

instrukcja = (
    "Tryb nauki: ukryj kolumny C-H (kliknij prawym na nagłówek kolumny → 'Ukryj'), zostaw tylko numer FDI i spróbuj "
    "odpowiedzieć z pamięci na każde pole. Potem odkryj kolumny i sprawdź. Alternatywnie: ukryj samą kolumnę F (nazwa) "
    "i spróbuj odszyfrować numer FDI na nazwę anatomiczną. Działa też w drugą stronę: ukryj A-C i spróbuj zapisać "
    "numer we wszystkich trzech systemach na podstawie nazwy zęba."
)
ws2.cell(row=2, column=1, value=instrukcja).font = Font(name="Arial", size=10, italic=True)
ws2.cell(row=2, column=1).alignment = Alignment(wrap_text=True, vertical="top")
ws2.merge_cells("A2:H2")
ws2.row_dimensions[2].height = 56

test_headers = ["FDI", "Haderup", "Zsigmondy", "Nazwa", "Korzenie", "Kanały", "Guzki", "Cecha unikalna"]
for col_idx, header in enumerate(test_headers, start=1):
    cell = ws2.cell(row=3, column=col_idx, value=header)
    cell.font = Font(name="Arial", bold=True, size=11, color=COLOR_HEADER_TEXT)
    cell.fill = PatternFill("solid", start_color=COLOR_HEADER)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border_all
ws2.row_dimensions[3].height = 24

# Self-test ciągnie dane formułami z arkusza głównego — pozwala modyfikować główny bez dublowania
for row_idx in range(2, 34):
    target_row = row_idx + 2  # offset bo nagłówek self-test jest w wierszu 3
    ws2.cell(row=target_row, column=1, value=f"='Anatomia zębów'!A{row_idx}")
    ws2.cell(row=target_row, column=2, value=f"='Anatomia zębów'!B{row_idx}")
    ws2.cell(row=target_row, column=3, value=f"='Anatomia zębów'!C{row_idx}")
    ws2.cell(row=target_row, column=4, value=f"='Anatomia zębów'!F{row_idx}")
    ws2.cell(row=target_row, column=5, value=f"='Anatomia zębów'!H{row_idx}")
    ws2.cell(row=target_row, column=6, value=f"='Anatomia zębów'!I{row_idx}")
    ws2.cell(row=target_row, column=7, value=f"='Anatomia zębów'!J{row_idx}")
    ws2.cell(row=target_row, column=8, value=f"='Anatomia zębów'!N{row_idx}")

    group_name = data[row_idx - 2][4]
    fill_color = group_colors.get(group_name, "FFFFFF")
    for col_idx in range(1, 9):
        cell = ws2.cell(row=target_row, column=col_idx)
        cell.font = Font(name="Arial", size=10)
        cell.fill = PatternFill("solid", start_color=fill_color)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        if col_idx in (1, 2, 3):
            cell.font = Font(name="Arial", size=10, bold=True)
            cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    ws2.row_dimensions[target_row].height = 42

test_widths = {
    "A": 8,
    "B": 10,
    "C": 11,
    "D": 34,
    "E": 20,
    "F": 18,
    "G": 32,
    "H": 50,
}
for col_letter, width in test_widths.items():
    ws2.column_dimensions[col_letter].width = width

ws2.freeze_panes = "A4"

# ============================================================
# SHEET 3: Mnemoniki i zasady
# ============================================================
ws3 = wb.create_sheet("Mnemoniki")

ws3.cell(row=1, column=1, value="8 zasad zapamiętywania anatomii zębów").font = Font(
    name="Arial", bold=True, size=14, color="FFFFFF"
)
ws3.cell(row=1, column=1).fill = PatternFill("solid", start_color=COLOR_HEADER)
ws3.merge_cells("A1:C1")
ws3.cell(row=1, column=1).alignment = Alignment(horizontal="center", vertical="center")
ws3.row_dimensions[1].height = 30

zasady = [
    ("1. Symetria diagonalna",
     "Każdy ząb ma 3 lustrzane bliźniaki — 16 = 26 = 36 = 46 pod względem strukturalnym. Uczysz się 8 zębów prawej dolnej połowy, reszta leci sama przez symetrię.",
     "Mnemonika: 'Uczę się prawej dolnej, reszta leci sama'"),

    ("2. Piramida korzeni",
     "Górne (szczęka): 1→1→1→2→1→3→3→zmienne. Dolne (żuchwa): 1→1→1→1→1→2→2→zmienne. Górne mają więcej korzeni (stołek trójnożny oparty o zatokę szczękową), dolne siedzą w litej żuchwie na 2 korzeniach.",
     "Wyjątek KILLER: 14/24 ma 2 korzenie — jedyny taki premolar"),

    ("3. Kanały = korzenie + wyjątki endo",
     "Reguła kciuka: tyle kanałów co korzeni. Dwa wyjątki: 16/26 mają 4 kanały (MB1+MB2+DB+P) — słynny 'MB2 endodoncji'. 36/46 mają 3 kanały mimo 2 korzeni (korzeń mezjalny ma 2 kanały).",
     "Mezjalny korzeń prawie zawsze ma większą szansę na 2 kanały"),

    ("4. Guzki od 0 do 5",
     "Siekacze — 0 (brzeg sieczny). Kły — 1 (szpic). Premolary — 2. Trzonowce górne 16/26 — 4 + Carabelli u 25%. Trzonowce górne 17/27 — 3-4. Trzonowce dolne 36/46 — 5. Trzonowce dolne 37/47 — 4.",
     "Funkcja dyktuje kształt: 'przednie tną, kły rozrywają, premolary przechodzą, trzonowce miażdżą'"),

    ("5. Bruzdy = 3 wzory",
     "H (dwie pionowe + jedna pozioma) — pierwszy trzonowiec górny (16/26). Y5 (trójramienna) — pierwszy trzonowiec dolny z 5 guzkami. Krzyż + — drugi trzonowiec dolny (37/47) z 4 guzkami.",
     "Mnemonika: 'Górne trzonowce mówią H, dolne pierwsze Y lub +, dolne drugie zawsze +'"),

    ("6. Skośny wałek = górny trzonowiec",
     "Oblique ridge łączący guzek mezjalno-podniebienny z dystalno-policzkowym występuje TYLKO na górnych trzonowcach (16, 26, 17, 27). Widzisz go → natychmiast wiesz, że to ząb szczęki.",
     "Na OSCE wskaż skośny wałek — egzaminator wie, że umiesz"),

    ("7. Cechy Mühlreitera (K-K-W)",
     "Kąt mezjalny ostry + Korzeń odchylony dystalnie + Wypukłość mezjalnie. Spełnia każdy ząb, ale z różną jasnością: kły — 3/3 najostrzej, siekacze górne — wyraźnie, siekacze dolne — ledwo, trzonowce — cecha korzenia wyraźna.",
     "Dla identyfikacji strony zacznij od kła, tam cechy są najostrzejsze"),

    ("8. Dolne premolary pochylone językowo",
     "TYLKO 34, 35, 44, 45 mają koronę pochyloną językowo względem osi korzenia. Łuk dolny jest węższy niż górny, więc korony dolnych muszą 'nadgonić' aby trafić w bruzdy górnych trzonowców przy okluzji.",
     "Widzisz przekrzywiony premolar → to dolny"),
]

header_names = ["Zasada", "Opis", "Skojarzenie / mnemonika"]
for col_idx, name in enumerate(header_names, start=1):
    cell = ws3.cell(row=2, column=col_idx, value=name)
    cell.font = Font(name="Arial", bold=True, size=11, color=COLOR_HEADER_TEXT)
    cell.fill = PatternFill("solid", start_color=COLOR_HEADER)
    cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
    cell.border = border_all
ws3.row_dimensions[2].height = 24

for row_idx, (tytul, opis, skojarzenie) in enumerate(zasady, start=3):
    ws3.cell(row=row_idx, column=1, value=tytul).font = Font(name="Arial", bold=True, size=11, color="854F0B")
    ws3.cell(row=row_idx, column=2, value=opis).font = Font(name="Arial", size=10)
    ws3.cell(row=row_idx, column=3, value=skojarzenie).font = Font(name="Arial", size=10, italic=True, color="0F6E56")
    for col_idx in range(1, 4):
        cell = ws3.cell(row=row_idx, column=col_idx)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        cell.fill = PatternFill("solid", start_color="FAEEDA" if row_idx % 2 == 0 else "FFFFFF")
    ws3.row_dimensions[row_idx].height = 72

# Sekcja — protokół identyfikacji na OSCE
start_row = 3 + len(zasady) + 2
ws3.cell(row=start_row, column=1, value="Protokół identyfikacji zęba na OSCE (5 kroków)").font = Font(
    name="Arial", bold=True, size=13, color="FFFFFF"
)
ws3.cell(row=start_row, column=1).fill = PatternFill("solid", start_color=COLOR_HEADER)
ws3.merge_cells(start_row=start_row, start_column=1, end_row=start_row, end_column=3)
ws3.cell(row=start_row, column=1).alignment = Alignment(horizontal="center", vertical="center")
ws3.row_dimensions[start_row].height = 28

kroki = [
    ("Krok 1 — górny czy dolny?",
     "Liczba korzeni: 3 = górny trzonowiec; 2 rozstawione mezjo-dystalnie = dolny trzonowiec; 2 policzkowo-podniebiennie = górny pierwszy premolar (14/24). Kształt korony: łopata = górny siekacz, dłuto = dolny siekacz."),
    ("Krok 2 — która grupa?",
     "Patrz na liczbę guzków: 0 = siekacz, 1 = kieł, 2 = premolar, 4-5 = trzonowiec. Kształt korony potwierdza: klin → siekacz, szpic → kieł, sześcian → premolar/trzonowiec."),
    ("Krok 3 — który z grupy?",
     "Pierwszy trzonowiec górny — skośny wałek + bruzda H. Pierwszy trzonowiec dolny — 5 guzków + bruzda Y5. Kieł górny — najdłuższy korzeń. Zastosuj cechę unikalną z tabeli."),
    ("Krok 4 — lewy czy prawy?",
     "Cechy Mühlreitera: kąt mezjalny ostry wskazuje linię pośrodkową. Korzeń odchylony dystalnie wskazuje kierunek 'od środka'. Dla trzonowców: guzek DB jest zawsze mniejszy od MB."),
    ("Krok 5 — numer FDI + konwersja",
     "Zapisz FDI (kwadrant + pozycja). Konwertuj na Haderup (cyfra + znak kwadrantu: + górne, - dolne, znak po cyfrze = prawa, przed cyfrą = lewa). Konwertuj na Zsigmondy (cyfra + kątownik kwadrantu)."),
]
for idx, (nazwa_kroku, opis) in enumerate(kroki, start=start_row + 1):
    ws3.cell(row=idx, column=1, value=nazwa_kroku).font = Font(name="Arial", bold=True, size=11)
    ws3.cell(row=idx, column=2, value=opis).font = Font(name="Arial", size=10)
    ws3.merge_cells(start_row=idx, start_column=2, end_row=idx, end_column=3)
    for col_idx in (1, 2):
        cell = ws3.cell(row=idx, column=col_idx)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        cell.border = border_all
        cell.fill = PatternFill("solid", start_color="F1EFE8")
    ws3.row_dimensions[idx].height = 54

ws3.column_dimensions["A"].width = 28
ws3.column_dimensions["B"].width = 60
ws3.column_dimensions["C"].width = 40

wb.save("/home/claude/anatomia_zebow.xlsx")
print("done")

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Zero błędów w 256 formułach — formuły w arkuszu self-test ciągną dane z głównej tabeli, czyli jak coś poprawisz w zakładce "Anatomia zębów", samoczynnie zaktualizuje się w zakładce "Self-test". Przenoszę do outputów.

_[Claude used bash_tool]_

**Claude shared: anatomia_zebow.xlsx**

_[Artifact: anatomia zebow]_

Gotowe. Trzy zakładki:

**Anatomia zębów** — główna referencja, wszystkie 32 zęby z 14 kolumnami (FDI / Haderup / Zsigmondy / łuk / grupa / nazwa / strona / korzenie / kanały / guzki / kształt korony / kształt bruzd / funkcja / cecha unikalna). Kolorowanie per grupa: siekacze niebieski, kły bursztyn, premolary zielony, trzonowce fiolet, ósemki szary. Filtrowanie włączone — kliknij strzałkę w nagłówku kolumny "Korzenie" i np. pokaż tylko zęby z 3 korzeniami albo kolumnę "Łuk" żeby zobaczyć samą szczękę. Nagłówek zamrożony — przewijasz w dół, kolumny zostają widoczne.

**Self-test** — ten sam dataset, ale z formułami ciągnącymi z głównej zakładki (czyli jak coś poprawisz w "Anatomia zębów", tutaj samo się zaktualizuje). Kolumny: FDI, Haderup, Zsigmondy, Nazwa, Korzenie, Kanały, Guzki, Cecha unikalna. **Protokół nauki**: klikasz prawym na literę kolumny (np. D "Nazwa") → "Ukryj" → próbujesz z pamięci odpowiedzieć na każdy ząb tylko po numerze. Odkrywasz z powrotem ("Pokaż"), sprawdzasz. W drugą stronę: ukrywasz A-C, próbujesz zapisać wszystkie trzy numeracje patrząc tylko na nazwę zęba.

**Mnemoniki** — osiem zasad zapamiętywania (symetria diagonalna, piramida korzeni, reguła kanałów z dwoma wyjątkami endo, guzki 0→5, trzy wzory bruzd, skośny wałek jako marker górnych trzonowców, K-K-W Mühlreitera, pochylenie językowe dolnych premolarów) + 5-krokowy protokół identyfikacji zęba na OSCE.

Mały hack, który Ci się przyda: w zakładce głównej możesz sobie zrobić **mini-quiz filtrowaniem** — filtr "Cecha unikalna zawiera 'skośny'" pokaże Ci wszystkie 4 górne trzonowce. Filtr "Kanały = 4" wyskoczy tylko 16 i 26. Filtr "Korzenie = 2" da Ci 14, 24, 36, 37, 38, 46, 47, 48. Idealne pod szybkie sprawdzanie regularności, gdy Ci się coś nie klei.

Jak usiądziesz z tym w weekend, daj znać co Ci się **nie klei** albo które rzeczy wydają się przesadnie szczegółowe (np. "nie obchodzi mnie `foramen caecum` na siekaczach bocznych"), to dopasujemy pod Twój realny koloks na ŚUM. Pamiętam też, że OSCE na ŚUM ma konkretny zakres — jak masz sylabus z przedmiotu, wrzuć go, to przytnę tabelę do dokładnie tego, co Ci zadadzą.

## Human

ok, ale teraz zrób to dla mnie. rozbijmy to miedzy nami na czynniki pierwsze. de facto musze umiec ile? 14 zebow? bo prawa i lewa strona jest taka sama. więc zrób mi taka tabelke elegancka do worda do nauki

## Assistant

 Jasne — dokładnie tak, 16 zębów w każdym łuku, ale **lewa i prawa to lustro**, więc uczysz się **16 unikalnych typów**: 8 w szczęce + 8 w żuchwie. Jak opanujesz kwadrant górny prawy i dolny prawy, reszta leci sama przez symetrię.

Zaraz zrobię Ci elegancki Word do nauki. Zaglądam do skilla, żeby to wyszło naprawdę profesjonalnie — tabele w Wordzie mają swoje haczyki z formatowaniem.

_[Claude used view]_

Mam wszystko, czego potrzebuję. Lecę z Wordem — landscape, 16 zębów, czytelna tabela z kolorami per grupa.

**Claude created `generate_word.js`**

```javascript
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, PageOrientation, BorderStyle, WidthType,
  ShadingType, VerticalAlign,
} = require('docx');

// Kolory per grupa zębów (jasne, żeby druk był czytelny)
const COLOR_SIEKACZE = "E6F1FB";   // jasny niebieski
const COLOR_KLY = "FAEEDA";         // jasny bursztyn
const COLOR_PREMOLARY = "EAF3DE";   // jasna zieleń
const COLOR_TRZONOWCE = "EEEDFE";   // jasny fiolet
const COLOR_OSMKI = "F1EFE8";       // jasny szary

const COLOR_HEADER_BG = "051615";
const COLOR_HEADER_TEXT = "FFFFFF";
const COLOR_GOLD = "C9A84C";
const COLOR_SZCZEKA_HEADER = "FBEAF0";
const COLOR_ZUCHWA_HEADER = "E1F5EE";

const border = { style: BorderStyle.SINGLE, size: 4, color: "9B9B9B" };
const borders = { top: border, bottom: border, left: border, right: border };

// Dane: 16 unikalnych zębów (8 szczęka + 8 żuchwa, bez duplikowania lewej strony)
const zeby = [
  // ===== SZCZĘKA =====
  {
    fdi: "11 / 21",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny + 3 mamelony u młodych)",
    kshtaltKorony: "łopata — szeroki, trapezowaty, wypukła pow. wargowa",
    ksztaltBruzd: "brak (tylko brzeg sieczny)",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cechaUnikalna: "NAJWIĘKSZY z siekaczy; guzek zębowy z listewkami brzeżnymi na pow. podniebiennej",
  },
  {
    fdi: "12 / 22",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny pochylony dystalnie)",
    kshtaltKorony: "smuklejsza łopata, brzeg sieczny ukośny",
    ksztaltBruzd: "brak",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cechaUnikalna: "Listewki brzeżne w kształcie Y + foramen caecum (otwór ślepy) przy guzku",
  },
  {
    fdi: "13 / 23",
    grupa: "kły",
    color: COLOR_KLY,
    nazwa: "Kieł górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1 (guzek sieczny zaostrzony)",
    kshtaltKorony: "pięciokąt z wyraźnym szpicem, mocne wypukłości",
    ksztaltBruzd: "brak",
    funkcja: "odrywanie, estetyka, prowadzenie kła przy ruchach bocznych",
    cechaUnikalna: "NAJDŁUŻSZY KORZEŃ W UZĘBIENIU; Mühlreiter 3/3 najostrzej; 3 wałki na pow. podniebiennej",
  },
  {
    fdi: "14 / 24",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Pierwszy przedtrzonowiec górny („czwórka górna")",
    korzenie: "2 (policzkowy + podniebienny)",
    kanaly: "2",
    guzki: "2 (policzkowy WYŻSZY, podniebienny niższy)",
    kshtaltKorony: "sześcian ze ściętymi krawędziami, trapezoidalna pow. żująca",
    ksztaltBruzd: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie, kosmetyka (kształtuje zarys policzków)",
    cechaUnikalna: "JEDYNY PREMOLAR Z 2 KORZENIAMI; „wcięcie na kła" (nerkowate) na pow. mezjalnej",
  },
  {
    fdi: "15 / 25",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Drugi przedtrzonowiec górny („piątka górna")",
    korzenie: "1 (czasem 2)",
    kanaly: "1 (czasem 2)",
    guzki: "2 równe wysokością",
    kshtaltKorony: "symetryczny sześcian, owalna pow. żująca",
    ksztaltBruzd: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie",
    cechaUnikalna: "Symetria guzków; BRAK „wcięcia na kła" (odróżnia od 14)",
  },
  {
    fdi: "16 / 26",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Pierwszy trzonowiec górny („szóstka górna")",
    korzenie: "3 (policzkowo-mezjalny MB, policzkowo-dystalny DB, podniebienny P)",
    kanaly: "4 (MB1 + MB2 + DB + P)",
    guzki: "4 + guzek Carabellego u ~25% populacji",
    kshtaltKorony: "romboidalny / czworokątny",
    ksztaltBruzd: "litera H (dwie pionowe + jedna pozioma)",
    funkcja: "miażdżenie pokarmu, główny filar okluzji",
    cechaUnikalna: "SKOŚNY WAŁEK (oblique ridge) łączy guzek MP z DB — TYLKO górne trzonowce! Słynny kanał MB2 kluczowy w endodoncji",
  },
  {
    fdi: "17 / 27",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Drugi trzonowiec górny („siódemka górna")",
    korzenie: "3",
    kanaly: "3 (czasem 4)",
    guzki: "3-4 (trzy warianty wg Zuckerkandla)",
    kshtaltKorony: "czworokąt / trójkąt / owal — 3 warianty morfologiczne",
    ksztaltBruzd: "H spłaszczona lub trójkątna",
    funkcja: "miażdżenie",
    cechaUnikalna: "Zanikający guzek dystalno-językowy; większa zmienność kształtu niż 16",
  },
  {
    fdi: "18 / 28",
    grupa: "ósemki",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości górny",
    korzenie: "zmienne (1-3, często zlane)",
    kanaly: "zmienne",
    guzki: "3-8 (ogromna zmienność)",
    kshtaltKorony: "nieregularny, często szczątkowy „soplowaty"",
    ksztaltBruzd: "promieniste bruzdy zbiegające się centralnie",
    funkcja: "szczątkowa / rezerwa protetyczna",
    cechaUnikalna: "NAJWIĘKSZA ZMIENNOŚĆ w całym uzębieniu; ~20% populacji bez zawiązka",
  },
  // ===== ŻUCHWA =====
  {
    fdi: "31 / 41",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny prosty, prostopadły do osi)",
    kshtaltKorony: "dłuto — wąski, symetryczny",
    ksztaltBruzd: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cechaUnikalna: "NAJMNIEJSZY ZĄB W CAŁYM UZĘBIENIU; cechy Mühlreitera ledwo zaznaczone",
  },
  {
    fdi: "32 / 42",
    grupa: "siekacze",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny lekko skośny, 2-3°)",
    kshtaltKorony: "dłuto",
    ksztaltBruzd: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cechaUnikalna: "Nieco większy od 31; cecha kąta dyskretna (2-3°)",
  },
  {
    fdi: "33 / 43",
    grupa: "kły",
    color: COLOR_KLY,
    nazwa: "Kieł dolny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1",
    kshtaltKorony: "pięciokąt smuklejszy niż górny",
    ksztaltBruzd: "brak",
    funkcja: "odrywanie, estetyka",
    cechaUnikalna: "Korzeń KRÓTSZY od 13, bardziej spłaszczony bocznie; guzek pow. językowej słabo rozwinięty",
  },
  {
    fdi: "34 / 44",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Pierwszy przedtrzonowiec dolny („czwórka dolna")",
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (DUŻY policzkowy + MAŁY, prawie szczątkowy językowy)",
    kshtaltKorony: "skośny sześcian — spad językowy, pow. żująca okrągła",
    ksztaltBruzd: "bruzda przednio-tylna skrócona",
    funkcja: "rozdrabnianie",
    cechaUnikalna: "KORONA POCHYLONA JĘZYKOWO (szczyt guzka policzkowego leży na osi korzenia); NAJMNIEJSZY premolar",
  },
  {
    fdi: "35 / 45",
    grupa: "premolary",
    color: COLOR_PREMOLARY,
    nazwa: "Drugi przedtrzonowiec dolny („piątka dolna")",
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (równe) lub 3 (1 policzkowy + 2 językowe)",
    kshtaltKorony: "sześcian pochylony językowo, masywniejszy od 34",
    ksztaltBruzd: "Y (przy 3 guzkach) lub + (przy 2 guzkach)",
    funkcja: "rozdrabnianie",
    cechaUnikalna: "Korona też pochylona językowo; guzek językowy w pełni rozwinięty (odróżnia od 34)",
  },
  {
    fdi: "36 / 46",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Pierwszy trzonowiec dolny („szóstka dolna")",
    korzenie: "2 (mezjalny + dystalny)",
    kanaly: "3 (MB + ML + D) — mezjalny korzeń ma 2 kanały",
    guzki: "5 (3 policzkowe + 2 językowe)",
    kshtaltKorony: "prostokąt wydłużony mezjo-dystalnie",
    ksztaltBruzd: "Y5 (klasyczna, trójramienna) lub +5",
    funkcja: "miażdżenie pokarmu, główny filar okluzji żuchwy",
    cechaUnikalna: "JEDYNY ZĄB Z 5 GUZKAMI bez nazwy własnej (pierwszy zęba mlecznego!); otwór ślepy na pow. policzkowej",
  },
  {
    fdi: "37 / 47",
    grupa: "trzonowce",
    color: COLOR_TRZONOWCE,
    nazwa: "Drugi trzonowiec dolny („siódemka dolna")",
    korzenie: "2",
    kanaly: "3",
    guzki: "4 (2 policzkowe + 2 językowe, równe)",
    kshtaltKorony: "kwadratowy",
    ksztaltBruzd: "krzyż (+)",
    funkcja: "miażdżenie",
    cechaUnikalna: "4 równe guzki (w przeciwieństwie do 36 z 5); jedna bruzda z otworem ślepym na policzkowej",
  },
  {
    fdi: "38 / 48",
    grupa: "ósemki",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości dolny",
    korzenie: "2 (często zlane)",
    kanaly: "2-3",
    guzki: "4-5",
    kshtaltKorony: "nieregularny",
    ksztaltBruzd: "zmienne",
    funkcja: "szczątkowa",
    cechaUnikalna: "Radix entomolaris (dodatkowy korzeń językowy) u ~3-5% Europejczyków, >30% Azjatów",
  },
];

// Pomocnicze: cela nagłówkowa
function headerCell(text, widthDxa) {
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    shading: { fill: COLOR_HEADER_BG, type: ShadingType.CLEAR, color: "auto" },
    borders,
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text, bold: true, color: COLOR_HEADER_TEXT, size: 18, font: "Arial" }),
        ],
      }),
    ],
  });
}

// Pomocnicze: cela danych
function dataCell(text, widthDxa, color, opts = {}) {
  const { bold = false, center = false, size = 18 } = opts;
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    shading: { fill: color, type: ShadingType.CLEAR, color: "auto" },
    borders,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    verticalAlign: VerticalAlign.TOP,
    children: [
      new Paragraph({
        alignment: center ? AlignmentType.CENTER : AlignmentType.LEFT,
        children: [new TextRun({ text, bold, size, font: "Arial" })],
      }),
    ],
  });
}

// Sekcja z separatorem (szczęka / żuchwa)
function separatorRow(text, bgColor, totalWidth, colCount) {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: totalWidth, type: WidthType.DXA },
        columnSpan: colCount,
        shading: { fill: bgColor, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 120, bottom: 120, left: 140, right: 140 },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text, bold: true, size: 22, font: "Arial", color: "2C2C2A" })],
          }),
        ],
      }),
    ],
  });
}

// Landscape US Letter: content width = 15840 - 2*720 = 14400 DXA (przy 0.5" marginesach)
// Skróćmy marginesy do 0.5" żeby tabela się zmieściła komfortowo
const CONTENT_WIDTH = 14400;

// Podział kolumn (suma = 14400)
const colWidths = [
  900,   // FDI
  2400,  // Nazwa
  1200,  // Korzenie
  1200,  // Kanały
  1600,  // Guzki
  2000,  // Kształt korony
  1400,  // Kształt bruzd
  1500,  // Funkcja
  2200,  // Cecha unikalna
];

const headerRow = new TableRow({
  tableHeader: true,
  children: [
    headerCell("FDI", colWidths[0]),
    headerCell("Nazwa zęba", colWidths[1]),
    headerCell("Korzenie", colWidths[2]),
    headerCell("Kanały", colWidths[3]),
    headerCell("Guzki", colWidths[4]),
    headerCell("Kształt korony", colWidths[5]),
    headerCell("Kształt bruzd", colWidths[6]),
    headerCell("Funkcja", colWidths[7]),
    headerCell("Cecha unikalna", colWidths[8]),
  ],
});

const rows = [headerRow];

// Separator szczęki
rows.push(separatorRow("SZCZĘKA — górny łuk", COLOR_SZCZEKA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(0, 8).forEach((z) => {
  rows.push(
    new TableRow({
      children: [
        dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
        dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
        dataCell(z.korzenie, colWidths[2], z.color),
        dataCell(z.kanaly, colWidths[3], z.color),
        dataCell(z.guzki, colWidths[4], z.color),
        dataCell(z.kshtaltKorony, colWidths[5], z.color),
        dataCell(z.ksztaltBruzd, colWidths[6], z.color),
        dataCell(z.funkcja, colWidths[7], z.color),
        dataCell(z.cechaUnikalna, colWidths[8], z.color),
      ],
    })
  );
});

// Separator żuchwy
rows.push(separatorRow("ŻUCHWA — dolny łuk", COLOR_ZUCHWA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(8).forEach((z) => {
  rows.push(
    new TableRow({
      children: [
        dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
        dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
        dataCell(z.korzenie, colWidths[2], z.color),
        dataCell(z.kanaly, colWidths[3], z.color),
        dataCell(z.guzki, colWidths[4], z.color),
        dataCell(z.kshtaltKorony, colWidths[5], z.color),
        dataCell(z.ksztaltBruzd, colWidths[6], z.color),
        dataCell(z.funkcja, colWidths[7], z.color),
        dataCell(z.cechaUnikalna, colWidths[8], z.color),
      ],
    })
  );
});

const mainTable = new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: colWidths,
  rows,
});

// Legenda kolorów — mini tabela
const legendWidths = [2500, 11900];
const legendRows = [
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_SIEKACZE, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Siekacze (1-2)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Jednokorzeniowe, brzeg sieczny, funkcja: cięcie pokarmu", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_KLY, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Kły (3)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Najdłuższy korzeń w uzębieniu, 1 guzek sieczny zaostrzony, funkcja: rozrywanie", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_PREMOLARY, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Premolary (4-5)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Przejściowe między kłem a trzonowcem, 2 guzki (policzkowy + językowy/podniebienny), funkcja: rozdrabnianie", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_TRZONOWCE, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Trzonowce (6-7)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Wielokorzeniowe (górne 3, dolne 2), 4-5 guzków, duża powierzchnia żująca, funkcja: miażdżenie", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
  new TableRow({
    children: [
      new TableCell({
        width: { size: legendWidths[0], type: WidthType.DXA },
        shading: { fill: COLOR_OSMKI, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Ósemki (8)", bold: true, size: 18, font: "Arial" })] })],
      }),
      new TableCell({
        width: { size: legendWidths[1], type: WidthType.DXA },
        borders,
        margins: { top: 60, bottom: 60, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: "Zęby mądrości, największa zmienność morfologiczna w całym uzębieniu, funkcja szczątkowa", size: 18, font: "Arial" })] })],
      }),
    ],
  }),
];

const legendTable = new Table({
  width: { size: 14400, type: WidthType.DXA },
  columnWidths: legendWidths,
  rows: legendRows,
});

// Sekcja: 7 zasad zapamiętywania
const zasadyData = [
  {
    title: "1. Symetria diagonalna",
    body: "Lewa i prawa strona to lustrzane odbicia — uczysz się 8 zębów szczęki + 8 żuchwy = 16 unikalnych typów, a nie 32. Mnemonika: „Uczę się jednego kwadrantu, reszta leci sama".",
  },
  {
    title: "2. Piramida korzeni",
    body: "Górne: 1-1-1-2-1-3-3-zmienne. Dolne: 1-1-1-1-1-2-2-zmienne. Górne mają więcej korzeni (stołek trójnożny oparty o zatokę szczękową). KILLER-wyjątek: 14/24 to jedyny premolar z 2 korzeniami.",
  },
  {
    title: "3. Kanały = korzenie + wyjątki endo",
    body: "Reguła kciuka: tyle kanałów co korzeni. Dwa wyjątki: 16/26 mają 4 kanały (słynny MB2). 36/46 mają 3 kanały mimo 2 korzeni (korzeń mezjalny ma 2 kanały).",
  },
  {
    title: "4. Guzki rosną z funkcją",
    body: "Siekacze — 0 (brzeg sieczny). Kły — 1 (szpic). Premolary — 2. Trzonowce górne — 4 (+Carabelli u 16/26). Trzonowce dolne pierwsze — 5 (unikat!), dolne drugie — 4. „Przednie tną, kły rozrywają, premolary przechodzą, trzonowce miażdżą".",
  },
  {
    title: "5. Bruzdy jak litery",
    body: "H — pierwszy trzonowiec górny (16/26). Y5 — pierwszy trzonowiec dolny z 5 guzkami (36/46). Krzyż + — drugi trzonowiec dolny (37/47). Mnemonika: „Górne mówią H, dolne pierwsze Y lub +, dolne drugie zawsze +".",
  },
  {
    title: "6. Skośny wałek = górny trzonowiec",
    body: "Oblique ridge łączący guzek mezjalno-podniebienny z dystalno-policzkowym występuje TYLKO na górnych trzonowcach. Widzisz go → 100% ząb szczęki.",
  },
  {
    title: "7. Cechy Mühlreitera (K-K-W)",
    body: "Kąt mezjalny ostry + Korzeń odchylony dystalnie + Wypukłość mezjalnie. Najostrzej spełniają kły (zacznij od nich przy ćwiczeniu rozpoznawania strony). Siekacze dolne — cechy ledwo zaznaczone.",
  },
];

const zasadyContent = [];
zasadyData.forEach((z) => {
  zasadyContent.push(
    new Paragraph({
      spacing: { before: 180, after: 60 },
      children: [new TextRun({ text: z.title, bold: true, size: 22, font: "Arial", color: "854F0B" })],
    })
  );
  zasadyContent.push(
    new Paragraph({
      spacing: { after: 120 },
      children: [new TextRun({ text: z.body, size: 20, font: "Arial" })],
    })
  );
});

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 },
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 },
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: {
            width: 12240,
            height: 15840,
            orientation: PageOrientation.LANDSCAPE,
          },
          margin: { top: 720, right: 720, bottom: 720, left: 720 },
        },
      },
      children: [
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Anatomia zębów stałych — 16 typów do opanowania", bold: true })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 240 },
          children: [
            new TextRun({
              text: "Kurs materiałoznawstwa i protetyki I · ŚUM Zabrze",
              italics: true,
              size: 20,
              color: "5F5E5A",
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          spacing: { after: 200 },
          children: [
            new TextRun({
              text: "Lewa i prawa strona łuku to lustrzane odbicia — nie uczysz się 32 zębów, tylko 16 unikalnych typów. Kolory tabeli grupują zęby funkcjonalnie (patrz legenda pod tabelą). Numer FDI w formacie „11 / 21" oznacza, że ten sam ząb występuje po obu stronach łuku górnego; analogicznie „31 / 41" dla łuku dolnego.",
              size: 20,
              font: "Arial",
            }),
          ],
        }),
        mainTable,
        new Paragraph({ spacing: { before: 240, after: 0 }, children: [new TextRun({ text: "" })] }),
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: "Legenda kolorów — grupy funkcjonalne" })],
        }),
        legendTable,
        new Paragraph({ spacing: { before: 240, after: 0 }, children: [new TextRun({ text: "" })] }),
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          children: [new TextRun({ text: "7 zasad zapamiętywania (zamiast kucia 16 wierszy)" })],
        }),
        ...zasadyContent,
        new Paragraph({
          spacing: { before: 240, after: 60 },
          children: [new TextRun({ text: "Protokół identyfikacji na ćwiczeniach / OSCE", bold: true, size: 24, font: "Arial", color: "051615" })],
        }),
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: "Gdy trzymasz w ręku nieznany ząb, jedź algorytmem:", size: 20, font: "Arial" })],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 1 — górny czy dolny? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Liczba korzeni (3 = górny trzonowiec; 2 rozstawione mezjo-dystalnie = dolny trzonowiec; 2 policzkowo-podniebiennie = górny pierwszy premolar). Kształt korony (łopata → górny siekacz, dłuto → dolny siekacz).", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 2 — która grupa? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Liczba guzków: 0 = siekacz, 1 = kieł, 2 = premolar, 4-5 = trzonowiec.", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 3 — który z grupy? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Cecha unikalna z tabeli: skośny wałek + H = 16/26; 5 guzków + Y = 36/46; najdłuższy korzeń = kieł górny.", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 4 — lewy czy prawy? ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "Cechy Mühlreitera: kąt mezjalny ostry wskazuje linię pośrodkową, korzeń odchylony dystalnie.", size: 20, font: "Arial" }),
          ],
        }),
        new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: "Krok 5 — numer w trzech systemach. ", bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: "FDI (2 cyfry) → Haderup (cyfra + znak kwadrantu: + górne, − dolne; znak po cyfrze = prawa, przed = lewa) → Zsigmondy (cyfra + kątownik kwadrantu).", size: 20, font: "Arial" }),
          ],
        }),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("/home/claude/anatomia_zebow.docx", buffer);
  console.log("done");
});

```

_[Claude used bash_tool]_

Escape'owanie cudzysłowów w stringach JS — trzeba zmienić cudzysłowy typograficzne wewnątrz tekstu na takie, które nie konfliktują ze stringami. Poprawiam.

_[Claude used bash_tool]_

sed nie zadziałał bo wzorzec nie pasował. Poprawię ręcznie przez str_replace.

_[Claude used str_replace]_

_[Claude used view]_

Łał, sed jednak zrobił robotę — cudzysłowy już są typograficzne. Błąd musi być gdzie indziej. Sprawdzam dokładnie.

_[Claude used bash_tool]_

OK, w output błędu widzę, że tekst zawiera `„czwórka górna\")` — czyli backslash-quote zamyka string po `górna`, a potem `)` to już problem. sed pokazał dobrze co JEST w pliku, ale tam w środku zamiast typograficznych cudzysłowów wewnątrz tekstu, został backslash-quote. Muszę wywalić te cudzysłowy w ogóle.

_[Claude used bash_tool]_

Regex nie dopasował. Inny szablon niż myślałem. Sprawdźmy dokładnie po bajtach co tam jest.

_[Claude used bash_tool]_

Teraz widzę: w linii jest `„czwórka górna\")` — czyli `\"` to faktycznie ucieczka do `"` (ale w JSie po `górna` mamy `\"` czyli **zamknięcie stringa**, potem `)` poza stringiem czyli błąd). Muszę to naprawić na typograficzny **prawy** cudzysłów `”`, który nie koliduje z JSem.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Teraz jasne. W linii mamy: `"Pierwszy przedtrzonowiec górny („czwórka górna")"` — string JS rozpoczyna się cudzysłowem ord=34, potem tekst, potem `„` (ord=8222, to po prostu znak), potem `czwórka górna`, potem `"` (ord=34) który **zamyka string**, potem `)` i `"` — a to jest błąd. Problem: jest tylko jedna strona typograficznego cudzysłowa (`„` na początku) i zwykły `"` na końcu, co zamyka string. Rozwiązanie: zamienić zwykły `"` przed `)` na `”`.

_[Claude used bash_tool]_

Analogiczny problem w innych miejscach. Jadę z jednym przejściem przez cały plik naprawiającym wszystkie takie pary.

_[Claude used bash_tool]_

Za dużo podmienił — teraz zamknął cały string typograficznym cudzysłowem, psując wszystko. Muszę zacząć od nowa z czystego pliku.

_[Claude used bash_tool]_

**Claude created `generate_word.js`**

```javascript
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, PageOrientation, BorderStyle, WidthType,
  ShadingType, VerticalAlign,
} = require('docx');

const COLOR_SIEKACZE = "E6F1FB";
const COLOR_KLY = "FAEEDA";
const COLOR_PREMOLARY = "EAF3DE";
const COLOR_TRZONOWCE = "EEEDFE";
const COLOR_OSMKI = "F1EFE8";

const COLOR_HEADER_BG = "051615";
const COLOR_HEADER_TEXT = "FFFFFF";
const COLOR_SZCZEKA_HEADER = "FBEAF0";
const COLOR_ZUCHWA_HEADER = "E1F5EE";

const border = { style: BorderStyle.SINGLE, size: 4, color: "9B9B9B" };
const borders = { top: border, bottom: border, left: border, right: border };

// Pomocnicze stałe dla cudzysłowów typograficznych (robimy je z ord żeby uniknąć problemów z parsingiem)
const LQ = String.fromCharCode(8222);  // „
const RQ = String.fromCharCode(8221);  // ”

const zeby = [
  {
    fdi: "11 / 21",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny + 3 mamelony u młodych)",
    korona: "łopata — szeroki, trapezowaty, wypukła pow. wargowa",
    bruzdy: "brak (tylko brzeg sieczny)",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cecha: "NAJWIĘKSZY z siekaczy; guzek zębowy z listewkami brzeżnymi na pow. podniebiennej",
  },
  {
    fdi: "12 / 22",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "0 (brzeg sieczny pochylony dystalnie)",
    korona: "smuklejsza łopata, brzeg sieczny ukośny",
    bruzdy: "brak",
    funkcja: "odcinanie kęsów, estetyka, mowa",
    cecha: "Listewki brzeżne w kształcie Y + foramen caecum (otwór ślepy) przy guzku",
  },
  {
    fdi: "13 / 23",
    color: COLOR_KLY,
    nazwa: "Kieł górny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1 (guzek sieczny zaostrzony)",
    korona: "pięciokąt z wyraźnym szpicem, mocne wypukłości",
    bruzdy: "brak",
    funkcja: "odrywanie, estetyka, prowadzenie kła przy ruchach bocznych",
    cecha: "NAJDŁUŻSZY KORZEŃ W UZĘBIENIU; Mühlreiter 3/3 najostrzej; 3 wałki na pow. podniebiennej",
  },
  {
    fdi: "14 / 24",
    color: COLOR_PREMOLARY,
    nazwa: `Pierwszy przedtrzonowiec górny (${LQ}czwórka górna${RQ})`,
    korzenie: "2 (policzkowy + podniebienny)",
    kanaly: "2",
    guzki: "2 (policzkowy WYŻSZY, podniebienny niższy)",
    korona: "sześcian ze ściętymi krawędziami, trapezoidalna pow. żująca",
    bruzdy: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie, kosmetyka (kształtuje zarys policzków)",
    cecha: `JEDYNY PREMOLAR Z 2 KORZENIAMI; ${LQ}wcięcie na kła${RQ} (nerkowate) na pow. mezjalnej`,
  },
  {
    fdi: "15 / 25",
    color: COLOR_PREMOLARY,
    nazwa: `Drugi przedtrzonowiec górny (${LQ}piątka górna${RQ})`,
    korzenie: "1 (czasem 2)",
    kanaly: "1 (czasem 2)",
    guzki: "2 równe wysokością",
    korona: "symetryczny sześcian, owalna pow. żująca",
    bruzdy: "pojedyncza bruzda przednio-tylna",
    funkcja: "rozdrabnianie",
    cecha: `Symetria guzków; BRAK ${LQ}wcięcia na kła${RQ} (odróżnia od 14)`,
  },
  {
    fdi: "16 / 26",
    color: COLOR_TRZONOWCE,
    nazwa: `Pierwszy trzonowiec górny (${LQ}szóstka górna${RQ})`,
    korzenie: "3 (policzkowo-mezjalny MB, policzkowo-dystalny DB, podniebienny P)",
    kanaly: "4 (MB1 + MB2 + DB + P)",
    guzki: "4 + guzek Carabellego u ~25% populacji",
    korona: "romboidalny / czworokątny",
    bruzdy: "litera H (dwie pionowe + jedna pozioma)",
    funkcja: "miażdżenie pokarmu, główny filar okluzji",
    cecha: "SKOŚNY WAŁEK (oblique ridge) łączy guzek MP z DB — TYLKO górne trzonowce! Słynny kanał MB2 kluczowy w endodoncji",
  },
  {
    fdi: "17 / 27",
    color: COLOR_TRZONOWCE,
    nazwa: `Drugi trzonowiec górny (${LQ}siódemka górna${RQ})`,
    korzenie: "3",
    kanaly: "3 (czasem 4)",
    guzki: "3-4 (trzy warianty wg Zuckerkandla)",
    korona: "czworokąt / trójkąt / owal — 3 warianty morfologiczne",
    bruzdy: "H spłaszczona lub trójkątna",
    funkcja: "miażdżenie",
    cecha: "Zanikający guzek dystalno-językowy; większa zmienność kształtu niż 16",
  },
  {
    fdi: "18 / 28",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości górny",
    korzenie: "zmienne (1-3, często zlane)",
    kanaly: "zmienne",
    guzki: "3-8 (ogromna zmienność)",
    korona: `nieregularny, często szczątkowy ${LQ}soplowaty${RQ}`,
    bruzdy: "promieniste bruzdy zbiegające się centralnie",
    funkcja: "szczątkowa / rezerwa protetyczna",
    cecha: "NAJWIĘKSZA ZMIENNOŚĆ w całym uzębieniu; ~20% populacji bez zawiązka",
  },
  {
    fdi: "31 / 41",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz centralny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny prosty, prostopadły do osi)",
    korona: "dłuto — wąski, symetryczny",
    bruzdy: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cecha: "NAJMNIEJSZY ZĄB W CAŁYM UZĘBIENIU; cechy Mühlreitera ledwo zaznaczone",
  },
  {
    fdi: "32 / 42",
    color: COLOR_SIEKACZE,
    nazwa: "Siekacz boczny dolny",
    korzenie: "1",
    kanaly: "1 (czasem 2)",
    guzki: "0 (brzeg sieczny lekko skośny, 2-3 stopnie)",
    korona: "dłuto",
    bruzdy: "brak",
    funkcja: "odcinanie kęsów, mowa",
    cecha: "Nieco większy od 31; cecha kąta dyskretna (2-3 stopnie)",
  },
  {
    fdi: "33 / 43",
    color: COLOR_KLY,
    nazwa: "Kieł dolny",
    korzenie: "1",
    kanaly: "1",
    guzki: "1",
    korona: "pięciokąt smuklejszy niż górny",
    bruzdy: "brak",
    funkcja: "odrywanie, estetyka",
    cecha: "Korzeń KRÓTSZY od 13, bardziej spłaszczony bocznie; guzek pow. językowej słabo rozwinięty",
  },
  {
    fdi: "34 / 44",
    color: COLOR_PREMOLARY,
    nazwa: `Pierwszy przedtrzonowiec dolny (${LQ}czwórka dolna${RQ})`,
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (DUŻY policzkowy + MAŁY, prawie szczątkowy językowy)",
    korona: "skośny sześcian — spad językowy, pow. żująca okrągła",
    bruzdy: "bruzda przednio-tylna skrócona",
    funkcja: "rozdrabnianie",
    cecha: "KORONA POCHYLONA JĘZYKOWO (szczyt guzka policzkowego leży na osi korzenia); NAJMNIEJSZY premolar",
  },
  {
    fdi: "35 / 45",
    color: COLOR_PREMOLARY,
    nazwa: `Drugi przedtrzonowiec dolny (${LQ}piątka dolna${RQ})`,
    korzenie: "1",
    kanaly: "1",
    guzki: "2 (równe) lub 3 (1 policzkowy + 2 językowe)",
    korona: "sześcian pochylony językowo, masywniejszy od 34",
    bruzdy: "Y (przy 3 guzkach) lub + (przy 2 guzkach)",
    funkcja: "rozdrabnianie",
    cecha: "Korona też pochylona językowo; guzek językowy w pełni rozwinięty (odróżnia od 34)",
  },
  {
    fdi: "36 / 46",
    color: COLOR_TRZONOWCE,
    nazwa: `Pierwszy trzonowiec dolny (${LQ}szóstka dolna${RQ})`,
    korzenie: "2 (mezjalny + dystalny)",
    kanaly: "3 (MB + ML + D) — mezjalny korzeń ma 2 kanały",
    guzki: "5 (3 policzkowe + 2 językowe)",
    korona: "prostokąt wydłużony mezjo-dystalnie",
    bruzdy: "Y5 (klasyczna, trójramienna) lub +5",
    funkcja: "miażdżenie pokarmu, główny filar okluzji żuchwy",
    cecha: "JEDYNY ZĄB Z 5 GUZKAMI bez nazwy własnej; otwór ślepy na pow. policzkowej",
  },
  {
    fdi: "37 / 47",
    color: COLOR_TRZONOWCE,
    nazwa: `Drugi trzonowiec dolny (${LQ}siódemka dolna${RQ})`,
    korzenie: "2",
    kanaly: "3",
    guzki: "4 (2 policzkowe + 2 językowe, równe)",
    korona: "kwadratowy",
    bruzdy: "krzyż (+)",
    funkcja: "miażdżenie",
    cecha: "4 równe guzki (w przeciwieństwie do 36 z 5); jedna bruzda z otworem ślepym na policzkowej",
  },
  {
    fdi: "38 / 48",
    color: COLOR_OSMKI,
    nazwa: "Ząb mądrości dolny",
    korzenie: "2 (często zlane)",
    kanaly: "2-3",
    guzki: "4-5",
    korona: "nieregularny",
    bruzdy: "zmienne",
    funkcja: "szczątkowa",
    cecha: "Radix entomolaris (dodatkowy korzeń językowy) u ~3-5% Europejczyków, >30% Azjatów",
  },
];

function headerCell(text, widthDxa) {
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    shading: { fill: COLOR_HEADER_BG, type: ShadingType.CLEAR, color: "auto" },
    borders,
    margins: { top: 100, bottom: 100, left: 120, right: 120 },
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text, bold: true, color: COLOR_HEADER_TEXT, size: 18, font: "Arial" })],
      }),
    ],
  });
}

function dataCell(text, widthDxa, color, opts = {}) {
  const { bold = false, center = false, size = 18 } = opts;
  return new TableCell({
    width: { size: widthDxa, type: WidthType.DXA },
    shading: { fill: color, type: ShadingType.CLEAR, color: "auto" },
    borders,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    verticalAlign: VerticalAlign.TOP,
    children: [
      new Paragraph({
        alignment: center ? AlignmentType.CENTER : AlignmentType.LEFT,
        children: [new TextRun({ text, bold, size, font: "Arial" })],
      }),
    ],
  });
}

function separatorRow(text, bgColor, totalWidth, colCount) {
  return new TableRow({
    children: [
      new TableCell({
        width: { size: totalWidth, type: WidthType.DXA },
        columnSpan: colCount,
        shading: { fill: bgColor, type: ShadingType.CLEAR, color: "auto" },
        borders,
        margins: { top: 120, bottom: 120, left: 140, right: 140 },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text, bold: true, size: 22, font: "Arial", color: "2C2C2A" })],
          }),
        ],
      }),
    ],
  });
}

const CONTENT_WIDTH = 14400;
const colWidths = [900, 2400, 1200, 1200, 1600, 2000, 1400, 1500, 2200];

const headerRow = new TableRow({
  tableHeader: true,
  children: [
    headerCell("FDI", colWidths[0]),
    headerCell("Nazwa zęba", colWidths[1]),
    headerCell("Korzenie", colWidths[2]),
    headerCell("Kanały", colWidths[3]),
    headerCell("Guzki", colWidths[4]),
    headerCell("Kształt korony", colWidths[5]),
    headerCell("Kształt bruzd", colWidths[6]),
    headerCell("Funkcja", colWidths[7]),
    headerCell("Cecha unikalna", colWidths[8]),
  ],
});

const rows = [headerRow];
rows.push(separatorRow("SZCZĘKA — górny łuk (kwadranty 1 i 2)", COLOR_SZCZEKA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(0, 8).forEach((z) => {
  rows.push(new TableRow({
    children: [
      dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
      dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
      dataCell(z.korzenie, colWidths[2], z.color),
      dataCell(z.kanaly, colWidths[3], z.color),
      dataCell(z.guzki, colWidths[4], z.color),
      dataCell(z.korona, colWidths[5], z.color),
      dataCell(z.bruzdy, colWidths[6], z.color),
      dataCell(z.funkcja, colWidths[7], z.color),
      dataCell(z.cecha, colWidths[8], z.color),
    ],
  }));
});

rows.push(separatorRow("ŻUCHWA — dolny łuk (kwadranty 3 i 4)", COLOR_ZUCHWA_HEADER, CONTENT_WIDTH, 9));

zeby.slice(8).forEach((z) => {
  rows.push(new TableRow({
    children: [
      dataCell(z.fdi, colWidths[0], z.color, { bold: true, center: true, size: 20 }),
      dataCell(z.nazwa, colWidths[1], z.color, { bold: true }),
      dataCell(z.korzenie, colWidths[2], z.color),
      dataCell(z.kanaly, colWidths[3], z.color),
      dataCell(z.guzki, colWidths[4], z.color),
      dataCell(z.korona, colWidths[5], z.color),
      dataCell(z.bruzdy, colWidths[6], z.color),
      dataCell(z.funkcja, colWidths[7], z.color),
      dataCell(z.cecha, colWidths[8], z.color),
    ],
  }));
});

const mainTable = new Table({
  width: { size: CONTENT_WIDTH, type: WidthType.DXA },
  columnWidths: colWidths,
  rows,
});

// Legenda
const legendWidths = [2500, 11900];
const legendData = [
  { color: COLOR_SIEKACZE, name: "Siekacze (1-2)", desc: "Jednokorzeniowe, brzeg sieczny (brak guzków), funkcja: cięcie pokarmu" },
  { color: COLOR_KLY, name: "Kły (3)", desc: "Najdłuższy korzeń w uzębieniu, 1 guzek sieczny zaostrzony, funkcja: rozrywanie" },
  { color: COLOR_PREMOLARY, name: "Premolary (4-5)", desc: "Przejściowe między kłem a trzonowcem, 2 guzki (policzkowy + językowy/podniebienny), funkcja: rozdrabnianie" },
  { color: COLOR_TRZONOWCE, name: "Trzonowce (6-7)", desc: "Wielokorzeniowe (górne 3, dolne 2), 4-5 guzków, duża powierzchnia żująca, funkcja: miażdżenie" },
  { color: COLOR_OSMKI, name: "Ósemki (8)", desc: "Zęby mądrości, największa zmienność morfologiczna w całym uzębieniu, funkcja szczątkowa" },
];

const legendRows = legendData.map((l) => new TableRow({
  children: [
    new TableCell({
      width: { size: legendWidths[0], type: WidthType.DXA },
      shading: { fill: l.color, type: ShadingType.CLEAR, color: "auto" },
      borders,
      margins: { top: 60, bottom: 60, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: l.name, bold: true, size: 18, font: "Arial" })] })],
    }),
    new TableCell({
      width: { size: legendWidths[1], type: WidthType.DXA },
      borders,
      margins: { top: 60, bottom: 60, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: l.desc, size: 18, font: "Arial" })] })],
    }),
  ],
}));

const legendTable = new Table({
  width: { size: 14400, type: WidthType.DXA },
  columnWidths: legendWidths,
  rows: legendRows,
});

const zasadyData = [
  {
    t: "1. Symetria diagonalna",
    b: "Lewa i prawa strona to lustrzane odbicia — uczysz się 8 zębów szczęki + 8 żuchwy = 16 unikalnych typów, a nie 32. Mnemonika: uczę się jednego kwadrantu, reszta leci sama.",
  },
  {
    t: "2. Piramida korzeni",
    b: "Górne: 1-1-1-2-1-3-3-zmienne. Dolne: 1-1-1-1-1-2-2-zmienne. Górne mają więcej korzeni (stołek trójnożny oparty o zatokę szczękową). KILLER-wyjątek: 14/24 to jedyny premolar z 2 korzeniami.",
  },
  {
    t: "3. Kanały = korzenie + wyjątki endo",
    b: "Reguła kciuka: tyle kanałów co korzeni. Dwa wyjątki: 16/26 mają 4 kanały (słynny MB2). 36/46 mają 3 kanały mimo 2 korzeni (korzeń mezjalny ma 2 kanały).",
  },
  {
    t: "4. Guzki rosną z funkcją",
    b: "Siekacze — 0 (brzeg sieczny). Kły — 1 (szpic). Premolary — 2. Trzonowce górne — 4 (+Carabelli u 16/26). Trzonowce dolne pierwsze — 5 (unikat!), dolne drugie — 4. Przednie tną, kły rozrywają, premolary przechodzą, trzonowce miażdżą.",
  },
  {
    t: "5. Bruzdy jak litery",
    b: "H — pierwszy trzonowiec górny (16/26). Y5 — pierwszy trzonowiec dolny z 5 guzkami (36/46). Krzyż + — drugi trzonowiec dolny (37/47). Mnemonika: górne mówią H, dolne pierwsze Y lub +, dolne drugie zawsze +.",
  },
  {
    t: "6. Skośny wałek = górny trzonowiec",
    b: "Oblique ridge łączący guzek mezjalno-podniebienny z dystalno-policzkowym występuje TYLKO na górnych trzonowcach. Widzisz go → 100% ząb szczęki.",
  },
  {
    t: "7. Cechy Mühlreitera (K-K-W)",
    b: "Kąt mezjalny ostry + Korzeń odchylony dystalnie + Wypukłość mezjalnie. Najostrzej spełniają kły (zacznij od nich przy ćwiczeniu rozpoznawania strony). Siekacze dolne — cechy ledwo zaznaczone.",
  },
];

const zasadyParagraphs = [];
zasadyData.forEach((z) => {
  zasadyParagraphs.push(new Paragraph({
    spacing: { before: 180, after: 60 },
    children: [new TextRun({ text: z.t, bold: true, size: 22, font: "Arial", color: "854F0B" })],
  }));
  zasadyParagraphs.push(new Paragraph({
    spacing: { after: 120 },
    children: [new TextRun({ text: z.b, size: 20, font: "Arial" })],
  }));
});

const protokol = [
  { k: "Krok 1 — górny czy dolny? ", o: "Liczba korzeni (3 = górny trzonowiec; 2 rozstawione mezjo-dystalnie = dolny trzonowiec; 2 policzkowo-podniebiennie = górny pierwszy premolar). Kształt korony (łopata → górny siekacz, dłuto → dolny siekacz)." },
  { k: "Krok 2 — która grupa? ", o: "Liczba guzków: 0 = siekacz, 1 = kieł, 2 = premolar, 4-5 = trzonowiec." },
  { k: "Krok 3 — który z grupy? ", o: "Cecha unikalna z tabeli: skośny wałek + H = 16/26; 5 guzków + Y = 36/46; najdłuższy korzeń = kieł górny." },
  { k: "Krok 4 — lewy czy prawy? ", o: "Cechy Mühlreitera: kąt mezjalny ostry wskazuje linię pośrodkową, korzeń odchylony dystalnie." },
  { k: "Krok 5 — numer w trzech systemach. ", o: "FDI (2 cyfry) → Haderup (cyfra + znak kwadrantu: + górne, − dolne; znak po cyfrze = prawa, przed = lewa) → Zsigmondy (cyfra + kątownik kwadrantu)." },
];

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 240, after: 240 }, outlineLevel: 0 },
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "051615" },
        paragraph: { spacing: { before: 300, after: 150 }, outlineLevel: 1 },
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 12240, height: 15840, orientation: PageOrientation.LANDSCAPE },
          margin: { top: 720, right: 720, bottom: 720, left: 720 },
        },
      },
      children: [
        new Paragraph({
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Anatomia zębów stałych — 16 typów do opanowania", bold: true })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 240 },
          children: [new TextRun({
            text: "Materiałoznawstwo i elementy protetyki I · ŚUM Zabrze",
            italics: true, size: 20, color: "5F5E5A", font: "Arial",
          })],
        }),
        new Paragraph({
          spacing: { after: 200 },
          children: [new TextRun({
            text: `Lewa i prawa strona łuku to lustrzane odbicia — nie uczysz się 32 zębów, tylko 16 unikalnych typów. Kolory tabeli grupują zęby funkcjonalnie (patrz legenda pod tabelą). Numer FDI w formacie ${LQ}11 / 21${RQ} oznacza, że ten sam ząb występuje po obu stronach łuku górnego; analogicznie ${LQ}31 / 41${RQ} dla łuku dolnego.`,
            size: 20, font: "Arial",
          })],
        }),
        mainTable,
        new Paragraph({ spacing: { before: 240 }, children: [new TextRun("")] }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "Legenda kolorów — grupy funkcjonalne" })] }),
        legendTable,
        new Paragraph({ spacing: { before: 240 }, children: [new TextRun("")] }),
        new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: "7 zasad zapamiętywania (zamiast kucia 16 wierszy)" })] }),
        ...zasadyParagraphs,
        new Paragraph({
          spacing: { before: 240, after: 60 },
          children: [new TextRun({ text: "Protokół identyfikacji na ćwiczeniach / OSCE", bold: true, size: 24, font: "Arial", color: "051615" })],
        }),
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: "Gdy trzymasz w ręku nieznany ząb, jedź algorytmem:", size: 20, font: "Arial" })],
        }),
        ...protokol.map((p) => new Paragraph({
          spacing: { after: 60 },
          children: [
            new TextRun({ text: p.k, bold: true, size: 20, font: "Arial" }),
            new TextRun({ text: p.o, size: 20, font: "Arial" }),
          ],
        })),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("/home/claude/anatomia_zebow.docx", buffer);
  console.log("done");
});

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Walidacja czysta. Konwertuję do PDF i sprawdzam wizualnie pierwszą stronę, bo Worda warto obejrzeć, żeby potwierdzić że tabela mieści się na landscape.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used view]_

Wygląda **dokładnie jak trzeba**. Tabela jest czytelna, kolory dobrze rozróżniają grupy (siekacze niebieskie, kły bursztyn, premolary zielone, trzonowce fiolet, ósemka szara), banner szczęki jest różowy i wyraźnie oddziela sekcje. Polskie znaki i cudzysłowy typograficzne przechodzą bez problemu. Landscape mieści wszystkie 9 kolumn bez ucinania.

Przerzucam plik na output.

## Human

Continue

## Assistant

_[Claude used view]_

Druga strona też wygląda jak trzeba — banner żuchwy w zielonym, kolory grup zachowane, cecha unikalna czytelna. Nagłówek tabeli powtarza się na nowej stronie (dzięki `tableHeader: true`), co jest istotne przy druku. Szybkie sprawdzenie reszty.

_[Claude used view]_

Legenda i zasady wyglądają elegancko. Czwartą stronę też na wszelki wypadek zerknę, ale wszystko wygląda na gotowe do druku. Przerzucam na output.

_[Claude used bash_tool]_

**Claude shared: anatomia_zebow.docx**

_[Artifact: anatomia zebow]_

Gotowe. Word w orientacji poziomej (landscape, żeby 9 kolumn miało miejsce oddychać), 16 unikalnych typów zębów w tabeli — po 8 w szczęce i żuchwie, z FDI w formacie `11 / 21` przypominającym, że to ten sam ząb po obu stronach łuku.

**Co jest w pliku:**
- **Główna tabela** — 16 wierszy, kolumny: FDI · Nazwa · Korzenie · Kanały · Guzki · Kształt korony · Kształt bruzd · Funkcja · Cecha unikalna. Kolory per grupa funkcjonalna (siekacze niebieski, kły bursztyn, premolary zielony, trzonowce fiolet, ósemki szary). Bannery "SZCZĘKA" (różowy) i "ŻUCHWA" (zielony) wizualnie rozdzielają łuki. Nagłówek tabeli automatycznie powtarza się na każdej stronie przy druku.
- **Legenda kolorów** — skrócony opis każdej grupy, żebyś miał w jednym miejscu logikę funkcjonalną.
- **7 zasad zapamiętywania** — zamiast kucia 16 wierszy na pamięć, masz *wzorce* (piramida korzeni, reguła kanałów z wyjątkami endo, guzki 0→5, bruzdy jak litery H/Y/+, skośny wałek jako marker górnych trzonowców, K-K-W Mühlreitera).
- **Protokół identyfikacji na 5 kroków** — gdy weźmiesz ząb w rękę na ćwiczeniach lub OSCE.

**Jak z tego wyciągnąć maksimum:**

1. **Drukuj dwustronnie** — tabela to 2-3 strony landscape, zasady i protokół na ostatnich stronach. Całość leci do segregatora i masz przy sobie.
2. **Zacznij od zasad, nie od kucia tabeli**. Przeczytaj 7 zasad, one robią 80% roboty. Tabela to tylko miejsce, gdzie weryfikujesz "OK, czy 16 faktycznie ma 4 kanały?".
3. **Protokół 5 kroków przećwicz na 3-4 zębach z Twojej prezentacji** (masz tam konkretne rysunki dla 13, 43, 14, 15, 44, 45, 16, 17, 18, 36, 37, 38). Z tabelą w ręku, patrzysz na rysunek, przechodzisz przez kroki. Po 5 zębach złapiesz flow.
4. **Kuj kły jako pierwsze** — one spełniają wszystkie cechy Mühlreitera najostrzej, więc na nich najłatwiej wyćwiczyć *"lewy czy prawy"*. Jak opanujesz kły, trudniejsze siekacze dolne (gdzie cechy ledwo są) pójdą łatwiej przez analogię.

Jak zaczniesz się uczyć i coś Ci się nie skleja — daj znać konkretną rzecz (np. *"wieczorem patrzę na przekroje i nie umiem odróżnić 14 od 15"*), to zrobię Ci dedykowaną kartę porównawczą dla tej pary zębów. Dla egzaminu nie ma sensu uczyć się *wszystkiego* z tą samą intensywnością — wyłap 3-4 "trudne pary", które Ci się mylą, i zrobimy na nich focus.

## Human

krotko: przedtrzonowce w kolejnosci wielkosci: zarowno gorne jak i dolne razem

## Assistant

 Od najmniejszego do największego:

**34/44 < 35/45 < 15/25 < 14/24**

Czyli: dolna czwórka → dolna piątka → górna piątka → górna czwórka.

Zasada: **dolne mniejsze niż górne**, a w szczęce **14 większa od 15** (bo 14 ma 2 korzenie i większy wymiar policzkowo-podniebienny), w żuchwie odwrotnie — **35 większa od 34** (bo 35 ma w pełni rozwinięty guzek językowy, a 34 prawie szczątkowy).

## Human

potrzebuje sciage - robimy tylko jedna polowe z danego łuku, czyli 1 i 3, np ząb 12 i 33. Ściąga do worda, bez żadnych enterów, boldowana nazwa zęba, a nastepnie tekstem skrótowo: ilośći korzeni i kanałów w formacie np kk1-1 dla zęba 11 (bo ma 1 kanal i korzen), potem guzki, kształt korony, kształt bruzdy

## Assistant

**Claude created `generate_sciaga.js`**

```javascript
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun,
  HeadingLevel, AlignmentType, PageOrientation,
} = require('docx');

// Format: nazwa (numer) — bold, potem: kk[korzenie]-[kanały], guzki, kształt korony, kształt bruzdy
const zeby = [
  { nazwa: "Siekacz centralny górny", nr: "11", kk: "kk1-1", guzki: "brzeg sieczny + 3 mamelony u młodych", korona: "łopata, wypukła pow. wargowa", bruzda: "brak" },
  { nazwa: "Siekacz boczny górny", nr: "12", kk: "kk1-1", guzki: "brzeg sieczny ukośny", korona: "smuklejsza łopata", bruzda: "brak; listewki brzeżne w kształcie Y + foramen caecum" },
  { nazwa: "Kieł górny", nr: "13", kk: "kk1-1", guzki: "1 guzek sieczny zaostrzony", korona: "pięciokąt z wyraźnym szpicem", bruzda: "brak; 3 wałki na pow. podniebiennej" },
  { nazwa: "Pierwszy przedtrzonowiec górny", nr: "14", kk: "kk2-2", guzki: "2 (policzkowy WYŻSZY, podniebienny niższy)", korona: "sześcian, trapezoidalna pow. żująca, wcięcie na kła mezjalnie", bruzda: "pojedyncza przednio-tylna" },
  { nazwa: "Drugi przedtrzonowiec górny", nr: "15", kk: "kk1-1", guzki: "2 równe wysokością", korona: "symetryczny sześcian, owalna pow. żująca, bez wcięcia na kła", bruzda: "pojedyncza przednio-tylna" },
  { nazwa: "Pierwszy trzonowiec górny", nr: "16", kk: "kk3-4 (MB1+MB2+DB+P)", guzki: "4 + guzek Carabellego u ~25%", korona: "romboidalny/czworokątny, SKOŚNY WAŁEK MP-DB", bruzda: "litera H" },
  { nazwa: "Drugi trzonowiec górny", nr: "17", kk: "kk3-3 (czasem 4)", guzki: "3-4 wg Zuckerkandla", korona: "czworokąt/trójkąt/owal — 3 warianty", bruzda: "H spłaszczona lub trójkątna" },
  { nazwa: "Ząb mądrości górny", nr: "18", kk: "kk1-3 zmienne, często zlane", guzki: "3-8 ogromna zmienność", korona: "nieregularny, soplowaty", bruzda: "promieniste, zbiegające się centralnie" },
  { nazwa: "Siekacz centralny dolny", nr: "31", kk: "kk1-1 (czasem 2 kanały)", guzki: "brzeg sieczny prosty, prostopadły do osi", korona: "dłuto — NAJMNIEJSZY ząb w uzębieniu", bruzda: "brak" },
  { nazwa: "Siekacz boczny dolny", nr: "32", kk: "kk1-1 (czasem 2 kanały)", guzki: "brzeg sieczny lekko skośny 2-3°", korona: "dłuto, nieco większy od 31", bruzda: "brak" },
  { nazwa: "Kieł dolny", nr: "33", kk: "kk1-1", guzki: "1 guzek", korona: "pięciokąt smuklejszy niż górny, korzeń krótszy od 13", bruzda: "brak" },
  { nazwa: "Pierwszy przedtrzonowiec dolny", nr: "34", kk: "kk1-1", guzki: "2 (DUŻY policzkowy + MAŁY prawie szczątkowy językowy)", korona: "skośny sześcian — spad językowy, NAJMNIEJSZY premolar, korona pochylona językowo", bruzda: "przednio-tylna skrócona" },
  { nazwa: "Drugi przedtrzonowiec dolny", nr: "35", kk: "kk1-1", guzki: "2 równe lub 3 (1 policzkowy + 2 językowe)", korona: "sześcian pochylony językowo, masywniejszy od 34, guzek językowy w pełni rozwinięty", bruzda: "Y (przy 3 guzkach) lub + (przy 2)" },
  { nazwa: "Pierwszy trzonowiec dolny", nr: "36", kk: "kk2-3 (MB+ML+D, korzeń mezjalny ma 2 kanały)", guzki: "5 (3 policzkowe + 2 językowe) — JEDYNY z 5 guzkami", korona: "prostokąt wydłużony mezjo-dystalnie, otwór ślepy na pow. policzkowej", bruzda: "Y5 klasyczna lub +5" },
  { nazwa: "Drugi trzonowiec dolny", nr: "37", kk: "kk2-3", guzki: "4 (2 policzkowe + 2 językowe, równe)", korona: "kwadratowy", bruzda: "krzyż +" },
  { nazwa: "Ząb mądrości dolny", nr: "38", kk: "kk2-zmienne, często zlane", guzki: "4-5", korona: "nieregularny; radix entomolaris u ~3-5% Europejczyków", bruzda: "zmienne" },
];

const paragraphs = zeby.map((z) => new Paragraph({
  spacing: { before: 0, after: 60, line: 240 },
  children: [
    new TextRun({ text: `${z.nazwa} (${z.nr})`, bold: true, size: 20, font: "Arial" }),
    new TextRun({ text: ` — ${z.kk}; ${z.guzki}; ${z.korona}; bruzdy: ${z.bruzda}.`, size: 20, font: "Arial" }),
  ],
}));

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 }, // A4 portret
          margin: { top: 720, right: 720, bottom: 720, left: 720 }, // 0.5" marginesy
        },
      },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: "Ściąga: anatomia zębów — kwadranty 1 (górny prawy) i 3 (dolny lewy)", bold: true, size: 22, font: "Arial" })],
        }),
        ...paragraphs,
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("/home/claude/sciaga_zeby.docx", buffer);
  console.log("done");
});

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Mieści się na jednej stronie (jeden preview = jedna strona PDF). Sprawdzam wygląd.

_[Claude used view]_

Wszystko mieści się na jednej stronie A4, 16 zębów, nazwa wytłuszczona, dane ciurkiem w formacie który zamówiłeś. Przenoszę.

_[Claude used bash_tool]_

**Claude shared: sciaga_zeby.docx**

_[Artifact: sciaga zeby]_

16 zębów, jedna strona A4, format: **nazwa (nr)** — kk[korzenie]-[kanały]; guzki; kształt korony; bruzdy. Gęsto, bez pustych linii.
