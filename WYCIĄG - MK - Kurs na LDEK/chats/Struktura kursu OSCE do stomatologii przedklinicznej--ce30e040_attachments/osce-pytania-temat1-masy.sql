-- ============================================
-- TEMAT 1: MASY WYCISKOWE
-- 10 pytań × 5 opcji (A-E)
-- ============================================

INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, question_type, difficulty, learning_outcome) VALUES

-- ────────────────────────────────────────
-- Q1 — Dobór masy do sytuacji klinicznej
-- ────────────────────────────────────────
('osce-masy-001', 'osce-prot-masy',
'Pacjent wymaga wykonania wycisku ostatecznego pod koronę pełnoceramiczną na ząb 21. Która masa wyciskowa będzie NAJLEPSZA?',
'[
  {"id": "a", "text": "Masa alginatowa (hydrokoloid nieodwracalny)"},
  {"id": "b", "text": "Masa silikonowa kondensacyjna (typ C)"},
  {"id": "c", "text": "Masa silikonowa addycyjna (typ A, PVS)"},
  {"id": "d", "text": "Masa polieterowa"},
  {"id": "e", "text": "Masa tlenkowo-cynkowo-eugenolowa (ZnO-eugenol)"}
]',
'c',
'**Korona pełnoceramiczna = precyzja na poziomie mikronów** → potrzebujesz masy z **minimalnym skurczem wymiarowym**.

**Silikon A (poliaddycyjny)** to złoty standard:
- Reakcja poliaddycji → **brak produktu ubocznego** → **~0% skurczu**
- Stabilność wymiarowa → można odlać model nawet po tygodniu
- Technika dwuwarstwowa (putty + wash) daje świetne detale

**Dlaczego nie pozostałe?**
- **(A) Alginian** — skurcz + trzeba odlać w 10-15 min → tylko wyciski orientacyjne
- **(B) Silikon C** — uwalnia etanol → **skurcz ~0.5%** → za dużo na koronę
- **(D) Polieter** — dokładny i hydrofilowy, ALE bardzo **sztywny po związaniu** → trudno wyjąć przy zachowanych zębach z podcięciami. Dopuszczalny, ale nie optymalny
- **(E) ZnO-eugenol** — masa sztywna, krucha, stosowana do wycisków czynnościowych w **bezzębiu** → zupełnie inna kategoria

**Schemat decyzji:**
Korona/most → silikon A (lub polieter)
Proteza orientacyjna → alginian
Bezzębie czynnościowy → ZnO-eugenol lub silikon w łyżce indywidualnej',
'single_choice', 'srednie', 'C.U14'),

-- ────────────────────────────────────────
-- Q2 — Mechanizm chemiczny
-- ────────────────────────────────────────
('osce-masy-002', 'osce-prot-masy',
'Dlaczego masa silikonowa kondensacyjna (typ C) wykazuje skurcz po związaniu, a masa silikonowa addycyjna (typ A) nie?',
'[
  {"id": "a", "text": "Silikon C uwalnia alkohol etylowy jako produkt uboczny polikondensacji — jego odparowanie powoduje skurcz. Silikon A nie wytwarza produktu ubocznego."},
  {"id": "b", "text": "Silikon C zawiera więcej wypełniacza krzemionkowego, który absorbuje wodę i następnie ją traci, powodując kurczenie"},
  {"id": "c", "text": "Silikon C wymaga wyższej temperatury do polimeryzacji, co po schłodzeniu powoduje skurcz termiczny"},
  {"id": "d", "text": "Silikon C wiąże wolniej, przez co więcej wody ze śliny wnika w masę i potem odparowuje"},
  {"id": "e", "text": "Silikon C zawiera katalizator platynowy, który po reakcji destabilizuje strukturę polimeru"}
]',
'a',
'To jest **kluczowa różnica** między dwoma typami silikonów — i ulubione pytanie egzaminatorów:

**Silikon C → POLIkondensacja:**
grupy –OH + grupy alkoksysilanowe → wiązanie **Si–O–Si** + **alkohol etylowy** (CH₃CH₂OH)
Ten alkohol to produkt uboczny → **ucieka z masy** (odparowuje) → masa **traci objętość** → **skurcz do ~0.5%**

**Silikon A → POLIaddycja:**
grupy winylowe (–CH=CH₂) + grupy Si–H → wiązanie **Si–CH₂–CH₂–Si**
**Zero produktu ubocznego** → zero ucieczki → **zero skurczu**

**Mnemonik:** **C** = **C**ondensation = **C**o ucieka (alkohol) = **C**urczy się. **A** = **A**ddition = **A**ll stays (nic nie ucieka) = **A**ccurate (dokładna).

Katalizator Pt **(E)** to właśnie cecha silikonu **A**, nie C — kolejna pułapka!',
'single_choice', 'trudne', 'C.U14'),

-- ────────────────────────────────────────
-- Q3 — Czas odlewania
-- ────────────────────────────────────────
('osce-masy-003', 'osce-prot-masy',
'W ciągu jakiego czasu należy odlać model gipsowy po wykonaniu wycisku masą alginatową?',
'[
  {"id": "a", "text": "Natychmiast, w ciągu 10-15 minut"},
  {"id": "b", "text": "W ciągu 1 godziny"},
  {"id": "c", "text": "W ciągu 4 godzin, przechowując wycisk w wilgotnej serwecie"},
  {"id": "d", "text": "W ciągu 24 godzin — alginian jest stabilny, jeśli przechowywany w wodzie"},
  {"id": "e", "text": "Czas nie ma znaczenia — alginian po związaniu zachowuje wymiary bezterminowo"}
]',
'a',
'**Alginian = hydrokoloid = żel PEŁEN WODY** → natychmiast po wyjęciu z ust zaczynają się dwa procesy:

**1. Synereza** — żel spontanicznie „wypaca" wodę → masa **kurczy się**
**2. Imbibicja** — jeśli zanurzysz w wodzie, masa **puchnie** (chłonie wodę)

Oba procesy = **zniekształcenie wycisku**. Dlatego: **odlej gips w 10-15 minut!**

**Porównanie — kiedy odlać model:**
- Alginian → **10-15 min** (krytyczne!)
- Silikon C → **30-60 min** (skurcz wolniejszy, ale jest)
- Silikon A → **nawet tydzień** (brak skurczu)
- Polieter → **kilka dni** (stabilny)

Opcja **(C)** to klasyczna pułapka — wilgotna serweta SPOWALNIA synerezę, ale jej nie eliminuje. Opcja **(D)** — zanurzenie w wodzie → imbibicja → wycisk puchnie i jest bezużyteczny.',
'single_choice', 'latwe', 'C.U14'),

-- ────────────────────────────────────────
-- Q4 — Akcesoria do mieszania
-- ────────────────────────────────────────
('osce-masy-004', 'osce-prot-masy',
'Jakie akcesoria są potrzebne do prawidłowego przygotowania masy alginatowej?',
'[
  {"id": "a", "text": "Pistolet automix z końcówką mieszającą jednorazową"},
  {"id": "b", "text": "Miarka na proszek, cylinder miarowy na wodę, gumowa misa, szpatułka do mieszania"},
  {"id": "c", "text": "Szklana płytka, szpatułka metalowa i papierowy bloczek do mieszania"},
  {"id": "d", "text": "Dwie tuby (baza + katalizator) i końcówka mieszająca"},
  {"id": "e", "text": "Lampa polimeryzacyjna, aplikator i wyciągarka do łyżek"}
]',
'b',
'**Alginian = proszek + woda** → potrzebujesz:

**1. Miarka** (fabrycznie dołączona) → odmierzasz proszek
**2. Cylinder miarowy** → odmierzasz wodę (proporcje są na opakowaniu!)
**3. Gumowa misa** → wsypujesz proszek, wlewasz wodę
**4. Szpatułka** → mieszasz **30-45 sekund**, energicznie dociskając masę do ścianek misy (eliminujesz pęcherzyki powietrza!)

**Co pasuje do czego? Mini-ściąga:**
| Masa | Akcesoria |
|------|-----------|
| Alginian | miarka + cylinder + gumowa misa + szpatułka |
| Silikon C | szpatułka + szklana płytka lub bloczek |
| Silikon A | pistolet automix LUB ręcznie dwie pasty |
| Polieter | pistolet automix (np. Pentamix) |

**(A)** = silikon A lub polieter. **(C)** = silikon C lub cement. **(D)** = silikon A (dwie tuby). **(E)** = kompozyty (lampa polimeryzacyjna to zupełnie inny świat).',
'single_choice', 'latwe', 'C.U14'),

-- ────────────────────────────────────────
-- Q5 — Wada polieterowej
-- ────────────────────────────────────────
('osce-masy-005', 'osce-prot-masy',
'Masa polieterowa ma istotną wadę kliniczną ograniczającą jej stosowanie u pacjentów z pełnym uzębieniem. Wskaż tę wadę:',
'[
  {"id": "a", "text": "Niska dokładność wymiarowa w porównaniu z silikonami"},
  {"id": "b", "text": "Wysoka sztywność po związaniu — trudność wyjęcia z ust w obecności podcięć"},
  {"id": "c", "text": "Hydrofobowość — nie wiąże prawidłowo w wilgotnym środowisku jamy ustnej"},
  {"id": "d", "text": "Konieczność odlania modelu w ciągu 10 minut, podobnie jak alginian"},
  {"id": "e", "text": "Toksyczność katalizatora platynowego wywołująca reakcje alergiczne błony śluzowej"}
]',
'b',
'Polieter po związaniu jest **najsztywniejszy ze wszystkich elastycznych mas wyciskowych**.

**Problem:** przy zębach naturalnych (wypukłe równiki, stłoczenia, podcięcia) wyjęcie wycisku wymaga **dużej siły** → dyskomfort pacjenta + ryzyko:
- złamania wycisku
- uszkodzenia zębów lub uzupełnień tymczasowych
- zerwania wycisku z łyżki

**Dlatego polieter najlepiej sprawdza się w:**
- bezzębiu (brak podcięć)
- pojedynczych filarach pod korony
- implantologii

**Pułapki w dystraktorach:**
- **(A)** — wręcz odwrotnie, polieter jest **bardzo dokładny**
- **(C)** — polieter jest **hydrofilowy** (to jego ZALETA, nie wada!)
- **(D)** — polieter jest stabilny wymiarowo, można odlać po dniach
- **(E)** — katalizator Pt to cecha silikonu A, nie polieteru',
'single_choice', 'srednie', 'C.U14'),

-- ────────────────────────────────────────
-- Q6 — Hydrofilowość
-- ────────────────────────────────────────
('osce-masy-006', 'osce-prot-masy',
'Która z poniższych mas wyciskowych jest Z NATURY hydrofilowa (bez konieczności dodawania surfaktantów)?',
'[
  {"id": "a", "text": "Masa silikonowa addycyjna (typ A) pierwszej generacji"},
  {"id": "b", "text": "Masa silikonowa kondensacyjna (typ C)"},
  {"id": "c", "text": "Masa polieterowa"},
  {"id": "d", "text": "Masa alginatowa"},
  {"id": "e", "text": "Wszystkie wymienione masy elastyczne są z natury hydrofilowe"}
]',
'c',
'Kluczowe słowo: **z natury** (bez modyfikacji).

**Polieter** jest jedyną masą elastyczną, która jest **naturalnie hydrofilowa** — zawiera polarne grupy eterowe w łańcuchu, które przyciągają wodę. Dlatego:
- dobrze zwilża się śliną
- wiąże nawet w **wilgotnym środowisku**
- lepsza reprodukcja detali w warunkach klinicznych

**A co z resztą?**
- **(A) Silikon A** — z natury **hydrofobowy**! Dopiero nowsze generacje mają dodane **surfaktanty** (substancje powierzchniowo-czynne), które poprawiają zwilżalność → ale to modyfikacja, nie cecha naturalna
- **(B) Silikon C** — również hydrofobowy
- **(D) Alginian** — jest hydrofilowy (to hydrokoloid!), ale pytanie dotyczy mas precyzyjnych, a alginian jest masą orientacyjną. To pułapka — alginian jest hydrofilowy, ale **nie jest to „z natury" w kontekście mas elastomerowych**
- **(E)** — nieprawda, silikony wymagają surfaktantów',
'single_choice', 'trudne', 'C.U14'),

-- ────────────────────────────────────────
-- Q7 — Reakcja wiązania alginianu
-- ────────────────────────────────────────
('osce-masy-007', 'osce-mat-masy',
'Jaką rolę pełni fosforan trójsodowy (Na₃PO₄) dodawany do proszku alginatowego?',
'[
  {"id": "a", "text": "Nadaje masie przyjemny smak i zapach, zwiększając komfort pacjenta"},
  {"id": "b", "text": "Jest regulatorem (opóźniaczem) czasu wiązania — reaguje z jonami Ca²⁺ zanim te zwiążą alginian"},
  {"id": "c", "text": "Służy jako wypełniacz zwiększający wytrzymałość mechaniczną żelu"},
  {"id": "d", "text": "Zapobiega przyleganiu alginianu do błony śluzowej i zębów"},
  {"id": "e", "text": "Inicjuje reakcję żelowania alginianu sodu z wodą"}
]',
'b',
'**Reakcja wiązania alginianu krok po kroku:**

**1.** Alginian Na + CaSO₄ → **alginian Ca (żel)** + Na₂SO₄

Ale problem: ta reakcja jest **za szybka** — bez opóźniacza masa by stężała w 15 sekund, zanim zdążysz ją włożyć pacjentowi do ust!

**2.** Dlatego dodajemy **Na₃PO₄** (fosforan trójsodowy):
Na₃PO₄ + CaSO₄ → **Ca₃(PO₄)₂** + Na₂SO₄

**Fosforan reaguje z wapniem SZYBCIEJ niż alginian** → „kradnie" jony Ca²⁺ → dopóki fosforan się nie zużyje, alginian nie żeluje → masz **czas roboczy ~60-90 sekund** na wymieszanie i włożenie do ust.

Gdy Na₃PO₄ się wyczerpie → CaSO₄ wreszcie reaguje z alginianem → żelowanie → wycisk gotowy.

**Analogia:** Na₃PO₄ to jak **kolejka VIP** w klubie — wapń obsługuje najpierw fosforany, a dopiero potem wpuszcza alginianowców.',
'single_choice', 'trudne', 'C.U14'),

-- ────────────────────────────────────────
-- Q8 — Wycisk dwuwarstwowy
-- ────────────────────────────────────────
('osce-masy-008', 'osce-prot-masy',
'W technice wycisku dwuwarstwowego (sandwich technique) stosowanej przy koronach protetycznych, jaką lepkość mają poszczególne warstwy?',
'[
  {"id": "a", "text": "Pierwsza warstwa: masa o niskiej lepkości (wash), druga warstwa: masa o wysokiej lepkości (putty)"},
  {"id": "b", "text": "Obie warstwy: masa o średniej lepkości (regular body)"},
  {"id": "c", "text": "Pierwsza warstwa: masa o wysokiej lepkości (putty), druga warstwa: masa o niskiej lepkości (wash/light body)"},
  {"id": "d", "text": "Pierwsza warstwa: alginian, druga warstwa: silikon addycyjny"},
  {"id": "e", "text": "Pierwsza warstwa: silikon addycyjny (putty), druga warstwa: polieter (light body)"}
]',
'c',
'**Technika sandwich = dwa kroki, dwie lepkości, jeden cel: precyzja.**

**Krok 1 — Putty (wysoka lepkość):**
Masa gęsta jak plastelina → wciskasz w łyżkę → robisz **wycisk wstępny** (orientacyjny kształt łuku zębowego). Potem wycinasz przestrzeń na drugą warstwę.

**Krok 2 — Wash / Light body (niska lepkość):**
Masa płynna jak miód → aplikujesz strzykawką na oszlifowane filary i do wstępnego wycisku → wciskasz łyżkę z powrotem → wash **wpływa we wszystkie szczeliny i detale** → precyzyjny odcisk.

**Dlaczego nie odwrotnie?**
Putty „trzyma" kształt ogólny (szkielet wycisku), wash dopracowuje detale. Gdybyś zaczął od wash → nie miałbyś sztywnej struktury nośnej → zniekształcenie.

**Dlaczego nie (D)?** Nie mieszamy TYPÓW mas — alginian + silikon mają różne właściwości chemiczne i nie współpracują. Technika sandwich to **zawsze ten sam typ masy** w dwóch lepkościach (zwykle silikon A).',
'single_choice', 'srednie', 'C.U14'),

-- ────────────────────────────────────────
-- Q9 — Porównanie mas — tabela mentalna
-- ────────────────────────────────────────
('osce-masy-009', 'osce-mat-masy',
'Który z poniższych opisów NIEPRAWIDŁOWO charakteryzuje daną masę wyciskową?',
'[
  {"id": "a", "text": "Alginian — elastyczna nieodwracalna, tania, szybko traci wymiary po wyjęciu z ust"},
  {"id": "b", "text": "Silikon C — elastyczna nieodwracalna, skurcz z powodu uwalniania etanolu, dokładniejsza niż alginian"},
  {"id": "c", "text": "Silikon A — elastyczna nieodwracalna, reakcja poliaddycji, praktycznie zerowy skurcz, hydrofilowa z natury"},
  {"id": "d", "text": "Polieter — elastyczna nieodwracalna, bardzo dokładna, hydrofilowa, sztywna po związaniu"},
  {"id": "e", "text": "Masa gipsowa — sztywna, dokładna, krucha, stosowana głównie w bezzębiu"}
]',
'c',
'**Opcja C zawiera BŁĄD:** silikon A jest z natury **hydrofobowy**, nie hydrofilowy!

Dopiero nowsze generacje silikonów A mają dodane **surfaktanty** (substancje powierzchniowo-czynne), które poprawiają zwilżalność. Ale **z natury** (bez modyfikacji) silikon A jest hydrofobowy — to łańcuch polisiloksanowy, niepolarna cząsteczka.

**Prawidłowy opis silikonu A:**
„Elastyczna nieodwracalna, reakcja poliaddycji, praktycznie zerowy skurcz, **hydrofobowa z natury (nowsze generacje z surfaktantami)**"

Naturalnie hydrofilowa jest **masa polieterowa** (opcja D) — i ten opis jest prawidłowy.

**To pytanie testuje, czy student mechanicznie zapamiętał „silikon A = najlepszy" bez zrozumienia niuansów.** Silikon A jest najlepszy pod względem dokładności wymiarowej, ale NIE pod względem hydrofilowości — w tym jednym aspekcie polieter go bije.',
'single_choice', 'trudne', 'C.U14'),

-- ────────────────────────────────────────
-- Q10 — Scenariusz kliniczny złożony
-- ────────────────────────────────────────
('osce-masy-010', 'osce-prot-masy',
'Pacjent bezzębny wymaga wykonania wycisku czynnościowego żuchwy pod protezę całkowitą. Jaką masę wyciskową i jaki typ łyżki zastosujesz?',
'[
  {"id": "a", "text": "Masa alginatowa w łyżce standardowej perforowanej"},
  {"id": "b", "text": "Masa silikonowa addycyjna (putty) w łyżce standardowej gładkiej"},
  {"id": "c", "text": "Masa tlenkowo-cynkowo-eugenolowa (ZnO-eugenol) lub silikon A (light body) w łyżce indywidualnej"},
  {"id": "d", "text": "Masa polieterowa (heavy body) w łyżce standardowej perforowanej"},
  {"id": "e", "text": "Masa gipsowa w łyżce indywidualnej metalowej perforowanej"}
]',
'c',
'**Wycisk czynnościowy = dynamika tkanek miękkich = łyżka indywidualna + masa precyzyjna o niskiej lepkości.**

Rozbijmy to na czynniki:

**1. Dlaczego łyżka INDYWIDUALNA?**
Wykonana na modelu orientacyjnym tego pacjenta → pasuje idealnie → **równomierna, cienka warstwa masy** → minimalne zniekształcenie → wierny obraz tkanek.

**2. Dlaczego ZnO-eugenol lub silikon A (light body)?**
- ZnO-eugenol: klasyka w bezzębiu, dokładna, ale krucha (w bezzębiu brak podcięć → nie łamie się)
- Silikon A light body: nowoczesna alternatywa, bardziej wytrzymały
- Obie masy mają **niską lepkość** → płynna masa rejestruje dynamikę tkanek gdy pacjent wykonuje ruchy (otwieranie, przełykanie)

**3. Dlaczego pacjent RUSZAJA się podczas wycisku?**
Bo proteza całkowita musi działać W RUCHU — jeśli brzeg protezy wchodzi w strefę ruchomych fałdów przejściowych → proteza będzie spadać przy jedzeniu i mówieniu.

**(A)** — alginian + łyżka standardowa = wycisk **anatomiczny** (orientacyjny), nie czynnościowy!
**(B)** — putty jest za gęsty → nie rejestruje dynamiki
**(D)** — heavy body w łyżce standardowej to wycisk nieprecyzyjny
**(E)** — gips jest dokładny, ale archaiczny i łamliwy',
'single_choice', 'trudne', 'C.U14');


-- ============================================
-- DONE — Temat 1: Masy wyciskowe (10 pytań)
-- ============================================
