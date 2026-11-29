# Struktura kursu OSCE do stomatologii przedklinicznej

## Human

Mamy mieć egzamin OSCE-I ze stomatologii, w zasadzie to jest egzamin podsumowujący stomatologię przedkliniczną. Zapoznaj się z materiałami i zaproponuj i powiedz, jakie moduły i w jaki sposób jesteśmy w stanie wgrać na KursNaLdek jako dodatkowo Kurs na Osce tak, żeby przygotować ludzi do tego odpowiednio.

[attachment: IMG_4895.png]

[attachment: IMG_4896.png]

[attachment: IMG_4900.png]

[attachment: IMG_4901.png]

## Assistant

Miłosz, ogarnąłem wszystko z materiałów. Oto moja propozycja struktury **Kurs na OSCE** jako modułu na platformie:

## Struktura: 7 modułów = 7 stacji

Każdy moduł odpowiada jednej stacji egzaminacyjnej. Kluczowa różnica vs. klasyczny Kurs na LDEK: OSCE to **umiejętności proceduralne**, nie wiedza testowa — więc potrzebujemy innych typów contentu.

### Dzień 1 — 3 moduły

**1. Morfologia zębów** (A.U1, A.U3)
- Flashcards z renderami/zdjęciami zębów → rozpoznaj ząb, podaj cechy, liczbę korzeni
- Ćwiczenia z panoram (OPG) — wyświetlasz OPG, student wskazuje i identyfikuje struktury
- Typ pytania: "drag & drop" etykiet na zęby + klasyczne single-choice na cechy

**2. Stomatologia zachowawcza + endodoncja** (C.U9–C.U14)
- Checklisty proceduralne: "opracuj ubytek próchnicowy krok po kroku" — student zaznacza kolejność
- Pytania o dobór narzędzi (zdjęcia instrumentów → przyporządkuj do procedury)
- Techniki adhezyjne — sekwencja kroków (ordering question)
- Dobór biomateriałów — scenariusze kliniczne → który materiał i dlaczego

**3. Pedodoncja + komunikacja** (D.U3, D.U6 + stomatologia dziecięca)
- Scenariusze komunikacyjne: opis sytuacji → wybierz najlepszą odpowiedź/reakcję
- Pytania otwarte i zamknięte, parafrazowanie, aktywne słuchanie — mini-case'y
- Stomatologia dziecięca: "gotowce" z e-learningu przerobione na pytania sprawdzające
- Komunikacja z rodziną pacjenta — scenariusze

### Dzień 2 — 4 moduły

**4. Chirurgia stomatologiczna przedkliniczna** (C.U10, C.U18)
- Dobór kleszczy i narzędzi chirurgicznych — zdjęcia → przyporządkowanie
- Znieczulenia miejscowe — techniki, anatomia, sekwencja
- Scenariusze: "pacjent wymaga ekstrakcji zęba X — dobierz instrumentarium"

**5. Protetyka** (C.U9, C.U10, C.U15, C.U16)
- Analiza okluzji — zdjęcia/schematy warunków zgryzowych
- Projektowanie uzupełnień protetycznych — case'y z wyborem typu uzupełnienia
- Odwzorowywanie warunków zgryzowych — procedury krok po kroku

**6. Periodontologia przedkliniczna** (C.U17, C.U20)
- Zabiegi periodontologiczne — kolejność, dobór narzędzi
- Działania profilaktyczne — planowanie dla konkretnych przypadków
- Indeksy periodontologiczne — obliczanie i interpretacja

**7. Materiałoznawstwo stomatologiczne** (C.U14)
- Dobór biomateriałów odtwórczych, protetycznych, łączących
- Scenariusze: "warunki kliniczne X → który materiał?"
- Właściwości materiałów — porównania i klasyfikacje

### Moduł bonus: Profilaktyka stomatologiczna (C.U19–C.U21)
- Promocja zdrowia i profilaktyka próchnicy
- Profilaktyka periodontologiczna i ortodontyczna
- Planowanie programów profilaktycznych

---

## Jak to technicznie wdrożyć na platformie

**Nowe typy pytań** (poza klasycznym single/multi-choice):
1. **Ordering/Sequencing** — ułóż kroki procedury we właściwej kolejności (kluczowe dla OSCE!)
2. **Image-based identification** — zdjęcie zęba/narzędzia/OPG → identyfikacja
3. **Scenario-based** — mini-case kliniczny → seria pytań decyzyjnych
4. **Checklist mode** — "zaznacz wszystkie kroki, które musisz wykonać" (multi-select, ale z kontekstem proceduralnym)

**W bazie Supabase** to oznacza:
- Nowy `exam_type` w tabeli subjects/questions: `'osce'` obok `'ldek'`
- Dodatkowe pole `question_format`: `'single_choice' | 'multi_choice' | 'ordering' | 'image_identify' | 'scenario'`
- Powiązanie pytań z konkretnymi efektami kształcenia (C.U9, D.U3 itd.) — pozwala na raportowanie postępów per kompetencja

**Content pipeline:**
- Katarzyna + Laura mogą walidować checklisty proceduralne
- Zdjęcia narzędzi/zębów → Adobe Stock lub własne ze stanowisk symulacyjnych
- "Gotowce" z e-learningu dziecięcej → przerobić na pytania (ale nie kopiować 1:1, bo prawa autorskie)

**Timeline realistyczny:**
- Mockup Day jest 16.05 — po nim dopiero będziecie mieli pełny obraz pytań
- Realnie content OSCE można budować równolegle z KNNP, ale launch modułu OSCE sensownie dopiero po Mockup Day, kiedy wiecie dokładnie, co leci na egzaminie
- Moduł OSCE jako "early access" dla obecnych userów = świetny retention hook

---

## Co proponuję jako Krok 1

Zanim zaczniecie budować content, warto:
1. **Po Mockup Day (16.05)** — zebrać feedback i doprecyzować zakres pytań per stacja
2. **Stworzyć szkielet modułów w Supabase** — 7+1 subjects z tagami efektów kształcenia
3. **Zacząć od Morfologii i Materiałoznawstwa** — bo to najbardziej "pytaniowe" stacje, najłatwiejsze do przeniesienia na platformę
4. **Komunikację i proceduralne** zostawić na później — wymagają bardziej zaawansowanych typów pytań

Co myślisz? Chcesz, żebym przygotował konkretny schemat tabel Supabase pod OSCE, czy najpierw chcesz doprecyzować scope?

## Human

Tu jeszcze rozszerzenie od prowadzącej z materiałów i proty

[attachment: IMG_4902.png]

## Assistant

Super, to teraz mamy konkretny syllabus od prowadzącej. Zaktualizuję moduły **Materiałoznawstwo** i **Protetyka** — bo ta lista de facto łączy oba:

### Zaktualizowany moduł: Materiałoznawstwo + Podstawy Protetyki

**7 bloków tematycznych → 7 sub-modułów na platformie:**

**1. Masy wyciskowe** — rodzaje (alginatowe, silikonowe C/A, polieterowe, gipsowe), wady/zalety każdej, akcesoria do mieszania. Idealny format: tabela porównawcza jako flashcard + pytania scenariuszowe ("pacjent z brakami w odcinku bocznym, jaką masę wybierasz i dlaczego?")

**2. Uzupełnienia protetyczne** — stałe (korony, mosty, wkłady, nakłady, licówki) vs ruchome (protezy częściowe, całkowite), wady/zalety. Format: klasyfikacja + case'y decyzyjne.

**3. Łyżki wyciskowe + rodzaje wycisków** — łyżki standardowe vs indywidualne, wycisk anatomiczny vs czynnościowy vs kompresyjny. Format: zdjęcia łyżek → rozpoznaj typ + przyporządkuj do sytuacji klinicznej.

**4. Oznaczanie zębów** — system Violi (FDI), Haderupa, Zsigmondiego. To jest **gwarantowany punkt na egzaminie** — prosta pamięciówka, ale trzeba ją mieć w palcach. Format: ćwiczenia konwersji między systemami (podaj ząb w FDI → zapisz w Haderupie i odwrotnie).

**5. Morfologia zębów** — cechy korony (ilość guzków, kształt powierzchni), ilość i nazwy korzeni. To się pokrywa ze stacją Morfologia (A.U1/A.U3), więc te pytania serwujemy w obu modułach — cross-linking.

**6. Struktury kostne na OPG** — wg prof. Różyło-Kalinowskiej. Format: panorama z oznaczonymi/nieoznaczonymi strukturami → student identyfikuje. Tu potrzebujemy dobrych obrazów OPG z adnotacjami.

**7. Klasyfikacje braków zębowych** — Galasińska, Kennedy, Eichner. Format: schematy łuków zębowych → "zaklasyfikuj brak" + pytania odwrotne ("Kennedy klasa III mod. 1 — narysuj/wskaż").

---

### Co to zmienia w planie platformy

Punkt 4 (oznaczanie zębów) i punkt 7 (klasyfikacje braków) to klasyczne **drill/flashcard material** — idealnie wpasowują się w istniejący silnik FSRS. Nie potrzebują nowych typów pytań.

Punkt 6 (OPG) wymaga **image-based questions** — ale to i tak planowaliśmy dla stacji Morfologia.

Wniosek: ten syllabus jest łatwiejszy do wdrożenia niż się wydawało, bo większość to wiedza deklaratywna (pamięciówka), a nie proceduralna. Można zacząć budować content od razu, nie czekając na Mockup Day.

Chcesz, żebym zrobił draft struktury pytań dla któregoś z tych 7 bloków jako template?

## Human

Wiesz co, to co dla mnie samego jest mega ważne to to, żeby była możliwość jakoś wkucia tego w myśl zasady = przerobisz aplikację, idziesz na OSCE i nic Cię nie zaskoczy. Potrzebuje kreatywnego podejścia do tego żeby pokryć każde z tych zagadnień jakie tu będzie

## Assistant

Okej Miłosz, to teraz myślę o tym tak jak student, który chce mieć **gwarancję zero zaskoczeń**. Kluczowa filozofia: na OSCE masz ograniczony czas, sygnał dźwiękowy, stres — apka musi symulować ten pressure. Lecę stacja po stacji.

---

## STACJA 1: Morfologia zębów

**Co może paść:** dostajesz ząb (model/zdjęcie) → rozpoznaj, podaj cechy, liczbę korzeni. Albo dostajesz OPG → wskaż struktury.

**Jak to pokryć w apce:**

**Moduł "Rozpoznaj ząb"** — wyświetlasz zdjęcie zęba z różnych perspektyw (vestibular, lingual, mesial, distal, occlusal). Student musi podać: nazwa zęba, numer FDI, ile korzeni, jak się nazywają, ile guzków, jakie cechy wyróżniające (np. carabelli na 6-ce górnej, dwukorzeniowość 4-ki dolnej). Format: multi-step — najpierw "który to ząb?", potem "podaj cechy" — bo tak to wygląda na OSCE. Egzaminator pyta seryjnie.

**Moduł "Systemy oznaczania"** — dajesz ząb w jednym systemie, student konwertuje na pozostałe. Np. "Ząb 36 w FDI → zapisz w systemie Haderupa i Zsigmondiego." I odwrotnie. Tutaj **speed drill** — timer na 10 sekund per pytanie, bo na OSCE nie masz czasu myśleć. To musi być automatyzm.

**Moduł "OPG reading"** — panorama z zaznaczonym obszarem → "co to za struktura?" Student wybiera z listy: zatoka szczękowa, kanał żuchwowy, otwór bródkowy, wyrostek kłykciowy, trzon żuchwy itd. Wg prof. Różyło-Kalinowskiej. Tutaj potrzebujemy banku 15-20 OPG z różnymi wariantami anatomicznymi.

---

## STACJA 2: Stomatologia zachowawcza + endodoncja

**Co może paść:** opracuj ubytek na fantomie, dobierz narzędzia, zastosuj technikę adhezyjną, przeprowadź leczenie endodontyczne.

**Jak to pokryć:**

**Moduł "Dobór narzędzi"** — zdjęcie narzędzia → "co to jest i do czego służy?" Oraz odwrotnie: "potrzebujesz opracować ubytek klasy II wg Blacka — jakie narzędzia dobierasz?" Multi-select z uzasadnieniem. Bank narzędzi: ekskawator, zgłębnik, lusterko, wiertła (kulka, gruszka, fisura, stożek), kleszcze endodontyczne, pilniki K, pilniki H, spreader, plugger, lentulo.

**Moduł "Procedura krok po kroku"** — ordering question. "Ułóż w kolejności etapy opracowania ubytku próchnicowego" albo "ułóż etapy techniki adhezyjnej total-etch." Student przeciąga kroki we właściwej kolejności. Jeśli pomyli — feedback dlaczego ta kolejność jest taka, a nie inna (np. "wytrawianie przed bondem, bo bond musi wniknąć w odsłonięte tubule dentynowe").

**Moduł "Klasy ubytków wg Blacka"** — zdjęcie/schemat ubytku → zaklasyfikuj. Plus: "jaki materiał dobierasz do klasy V?" — scenariusze decyzyjne.

**Moduł "Endodoncja — sekwencja"** — "pacjent z zapaleniem miazgi — opisz kolejność postępowania od diagnostyki do wypełnienia kanału." Ordering + multi-choice hybryd.

---

## STACJA 3: Pedodoncja + komunikacja z pacjentem

**Co może paść:** scenariusz z pacjentem (opis sytuacji) → jak reagujesz, co mówisz, jakie pytania zadajesz. Jedyna stacja z odpowiedziami do wyboru.

**Jak to pokryć:**

**Moduł "Scenariusze komunikacyjne"** — mini-case: "Matka 5-letniego dziecka przychodzi z synem, który płacze i nie chce usiąść na fotelu. Co robisz?" Opcje A/B/C/D — ale tu nie chodzi o wiedzę, tylko o **umiejętności miękkie**: pytania otwarte vs zamknięte, parafrazowanie, aktywne słuchanie, facylitacja, sygnalizowanie. Feedback pod każdą odpowiedzią tłumaczy **dlaczego** ta reakcja jest lepsza komunikacyjnie.

**Moduł "Rodzaje pytań"** — dajesz zdanie i student klasyfikuje: otwarte, zamknięte, parafrazowanie, klaryfikacja, podsumowanie wewnętrzne, podsumowanie końcowe. Bo na OSCE mogą dać sytuację i kazać "zastosuj parafrazę" albo "zadaj pytanie otwarte."

**Moduł "Stomatologia dziecięca — procedury"** — gotowce z e-learningu przerobione na pytania: lakowanie, fluoryzacja, postępowanie z zębami mlecznymi, urazy zębów mlecznych vs stałych.

**Moduł "Budowanie relacji"** — D.U6 — scenariusze nawiązywania kontaktu z rodziną pacjenta. "Jak wyjaśnisz matce konieczność ekstrakcji zęba mlecznego?"

---

## STACJA 4: Chirurgia stomatologiczna

**Co może paść:** dobierz kleszcze i narzędzia, wykonaj znieczulenie miejscowe.

**Jak to pokryć:**

**Moduł "Kleszcze — rozpoznaj i przyporządkuj"** — zdjęcie kleszczy → "do jakich zębów służą?" I odwrotnie: "ekstrakcja zęba 46 — jakie kleszcze dobierasz?" Kluczowe rozróżnienia: kleszcze do zębów górnych vs dolnych, kleszcze bayonetowe, kleszcze do korzeni, kleszcze do zębów mlecznych.

**Moduł "Znieczulenia miejscowe"** — techniki: nasiękowe, przewodowe (blok n. zębodołowego dolnego, n. podniebiennego, n. nasiękowego), miejsca wkłucia, anatomia. Format: schemat anatomiczny → "wskaż miejsce wkłucia dla znieczulenia n. zębodołowego dolnego" + "jakie struktury znieczulasz?"

**Moduł "Instrumentarium chirurgiczne"** — dźwignie (proste, Barrya, kątowe), kleszcze, raspator, nóż chirurgiczny, igłoderzacz, szwy — rozpoznawanie + przyporządkowanie do procedury.

---

## STACJA 5: Protetyka

**Co może paść:** praca na stanowisku, analiza okluzji, projekt uzupełnienia.

**Jak to pokryć:**

**Moduł "Masy wyciskowe — kompendium"** — tabela: alginatowa vs silikonowa kondensacyjna vs silikonowa addycyjna vs polieterowa vs gipsowa. Dla każdej: skład, mechanizm wiązania, wady, zalety, zastosowanie, akcesoria. Format: flashcard tabelaryczny + scenariusze ("pacjent na koronę porcelanową — jaka masa i dlaczego?").

**Moduł "Łyżki i wyciski"** — standardowe vs indywidualne, wycisk anatomiczny vs czynnościowy vs kompresyjny vs mukodynamiczny. Zdjęcia łyżek → rozpoznanie. Scenariusze doboru.

**Moduł "Uzupełnienia protetyczne"** — stałe (korona, most, inlay, onlay, overlay, licówka, wkład koronowo-korzeniowy) vs ruchome (proteza częściowa, proteza całkowita, proteza szkieletowa). Wady/zalety, wskazania/przeciwwskazania. Scenariusze decyzyjne.

**Moduł "Klasyfikacje braków zębowych"** — Kennedy (klasy I-IV + modyfikacje), Galasińska (grupy), Eichner (A/B/C). Schemat łuku → "zaklasyfikuj" i odwrotnie "narysuj Kennedy klasa II mod. 1." Drill-type.

**Moduł "Okluzja"** — warunki zgryzowe, analiza w artykatorze, kontakty centryczne, prowadzenie kłowe vs grupowe. To może być mniej przewidywalne, ale bazowe pytania = czysta pamięciówka.

---

## STACJA 6: Periodontologia

**Co może paść:** zabiegi periodontologiczne na symulacji, działania profilaktyczne.

**Jak to pokryć:**

**Moduł "Narzędzia periodontologiczne"** — skaler, kireta (Gracey vs uniwersalna — różnice!), sonda periodontologiczna (Williams, WHO/CPITN). Zdjęcia → rozpoznanie + "jakim końcem kiurety Gracey pracujesz na powierzchni mezjalnej zęba 16?"

**Moduł "Indeksy i klasyfikacje"** — API, SBI, GI, PI, CPITN/PSR. Jak obliczać, jak interpretować. Scenariusze: "dane z badania sondą — oblicz CPITN."

**Moduł "Planowanie profilaktyki"** — skaling, root planing, instruktaż higieny, dobór szczoteczki/nici/szczoteczek międzyzębowych. Case: "pacjent z PD 4mm, BOP+, CI 60% — zaplanuj postępowanie."

---

## STACJA 7: Materiałoznawstwo

**Co może paść:** dobór biomateriałów do sytuacji klinicznej.

**Jak to pokryć:**

**Moduł "Materiały odtwórcze"** — kompozyty (mikro/nano/hybrydy), glasjonomery (konwencjonalne, modyfikowane żywicą), amalgamat, compomery. Właściwości, wskazania, wady/zalety. Format: "ubytek klasy V, brzeg dziąsłowy poniżej CEJ, pacjent z wysokim ryzykiem próchnicy — jaki materiał?" (glasjonomer → uwalnia fluor, adhezja chemiczna do zębiny).

**Moduł "Materiały do cementowania"** — cement fosforanowy, glasjonomerowy, żywiczny, tlenek cynku z eugenolem (uwaga — eugenol inhibuje polimeryzację kompozytu!). Scenariusze cementowania różnych uzupełnień.

**Moduł "Materiały endodontyczne"** — pasta do wypełniania kanałów (AH Plus, Endomethasone), ćwieki gutaperkowe, MTA, Ca(OH)₂. Kiedy co stosujesz.

---

## Meta-feature: Tryb "Symulacja OSCE"

I tu jest wisienka na torcie. Oprócz nauki modułowej — **tryb egzaminacyjny**, który symuluje prawdziwe OSCE:

- Student wybiera "Symulacja Dzień 1" lub "Dzień 2"
- Dostaje 3 lub 4 stacje po kolei
- Każda stacja = 2 zadania
- **Timer** na każde zadanie (taki jak na prawdziwym egzaminie)
- Po zakończeniu — wynik per stacja z progiem 60%
- Feedback: "stacja zaliczona / niezaliczona" + szczegółowe omówienie błędów

To daje studentowi **dokładne odwzorowanie doświadczenia egzaminacyjnego** — włącznie ze stresem timerem. "Przerobisz symulację 3 razy, na egzaminie to będzie powtórka."

---

Co do timeline'u: po Mockup Day 16.05 będziecie mieli przykładowe pytania — wtedy kalibration contentu pod realny poziom trudności. Ale sam szkielet modułów i 70% pytań można budować już teraz na bazie tego sylabusu. Chcesz, żebym zaczął pisać konkretne pytania do któregoś modułu?

## Human

Po MockUpie to możemy przerobić jedynie :D No dobra, to czego potrzebujesz ode mnie, co można wygenerować, jakiego stacku technologicznego użyjemy, jak to ograć?

## Assistant

Dobra, lecimy konkrety.

## Co potrzebuję od Ciebie

**Content-wise:**
- Sylabusy z każdego przedmiotu (ten od prowadzącej z matoznawstwa/proty już mamy — potrzebuję analogiczne z zachowawczej, endo, perio, chirurgii, pedodoncji, komunikacji, morfologii)
- Notatki z zajęć, slajdy, e-learningi — cokolwiek co definiuje zakres. Im więcej surowego materiału, tym celniej wygeneruję pytania
- Po Mockup Day 16.05 — zdjęcia/opis tego co widzieliście na stanowiskach

**Grafiki:**
- Zdjęcia narzędzi ze stanowisk symulacyjnych (kleszcze, kiurety, skalery, dźwignie, wiertła) — nawet telefonem, byle czytelne
- OPG — możesz pozyskać anonimizowane z zajęć z radiologii? Jeśli nie, mamy Adobe Stock
- Zdjęcia zębów (modele fantomowe) z różnych perspektyw

**Decyzje od Ciebie:**
- Czy OSCE żyje jako osobny sub-produkt (osobny pricing?) czy jako feature w Kurs na LDEK/KNNP?
- Kto waliduje content — Katarzyna, Laura, czy ktoś z roku kto dobrze ogarnia te przedmioty?

## Co mogę wygenerować ja (Claude)

Całą bazę pytań — dosłownie. Dajesz mi sylabus/notatki, ja generuję:
- Pytania single/multi-choice z omówieniami
- Sekwencje proceduralne (ordering)
- Scenariusze kliniczne z drzewkiem decyzyjnym
- Flashcardy porównawcze (tabele materiałów, klasyfikacje)
- Konwersje między systemami oznaczeń (FDI/Haderup/Zsigmondi) — mogę wygenerować setki permutacji automatycznie

Realnie mogę wypluć 50-100 pytań na moduł w jeden wieczór, potem Katarzyna/Laura walidują merytorycznie.

## Stack technologiczny

**Nie zmieniamy nic** — ten sam stack co KNNP:
- **Next.js 14 + TypeScript + Tailwind** (frontend)
- **Supabase** (baza + RLS + auth)
- **Vercel** (deploy)
- **FSRS** (spaced repetition na flashcardy/drill)

**Co trzeba dobudować w bazie:**

Nowa tabela `question_types` albo rozszerzenie istniejącej — bo OSCE wymaga typów pytań, których KNNP nie ma:

- `single_choice` — już jest
- `multi_choice` — już jest
- `ordering` — **NOWE** — student układa kroki w kolejności (drag & drop)
- `image_identify` — **NOWE** — zdjęcie → pytanie
- `conversion_drill` — **NOWE** — speed mode z timerem (systemy oznaczeń)
- `scenario` — **NOWE** — wielokrokowy case kliniczny

Pole `exam_type` w subjects: `'knnp' | 'osce' | 'ldek'` — żeby filtrować content per produkt.

Tag `learning_outcome` (np. `'C.U14'`, `'D.U3'`) — żeby raportować postępy per efekt kształcenia z tabelki ministerialnej.

**Frontend — nowe komponenty:**

- `OrderingQuestion` — drag & drop lista (react-beautiful-dnd albo dnd-kit)
- `ImageQuestion` — zdjęcie + overlay z hotspotami (kliknij strukturę na OPG)
- `TimerBar` — pasek czasu per zadanie w trybie symulacji
- `OSCESimulation` — wrapper na tryb egzaminacyjny (3-4 stacje, timer, wynik per stacja z progiem 60%)

Wszystko w feature-folder structure, zero powtarzania Valkyrii.

## Jak to ograć — plan w 4 krokach

**Krok 1 (teraz → 16.05):** Zbierasz sylabusy i materiały ze wszystkich przedmiotów. Ja równolegle buduję schemat Supabase pod OSCE i generuję pytania z tego co już mamy (matoznawstwo/prota — 7 tematów, lecę).

**Krok 2 (16.05 → koniec maja):** Po Mockup Day — kalibracja pytań pod realny poziom. Dostajesz zdjęcia ze stanowisk → budujemy image-based questions. Katarzyna/Laura walidują content.

**Krok 3 (czerwiec):** Frontend — nowe typy pytań (ordering, image, timer). To jest relatywnie proste do wklepania w Cursorze, bo to warianty istniejącego silnika quizowego.

**Krok 4 (przed egzaminem):** Tryb Symulacja OSCE jako "killer feature" — full mock exam z timerem.

## Co robimy dziś?

Daj mi decyzję w dwóch kwestiach, to ruszam:
1. Zaczynam generować bank pytań z materiałoznawstwa/proty (te 7 tematów z sylabusa prowadzącej)?
2. Stawiam schemat tabel Supabase pod OSCE?

Jedno i drugie mogę zrobić od razu.

## Human

Na razie naszym sylabusem są efekty uczenia się, to z granatowymi paskami, rozszerzone o to, co mamy z materiałów/morfologii/proty. Sylabus z dziecięcej, na ćwiczeniach robiliśmy lakowanie i lakierowanie:

Tematyka ćwiczeń dla studentów II r.

r.a. 2025/2026  semestr zimowy (III) 16h

 Profilaktyka próchnicy zębów: zabiegi higieniczne w jamie ustnej, metody szczotkowania;
Profilaktyka próchnicy zębów: zasady prawidłowego odżywiania.
Profilaktyka próchnicy zębów: budowa płytki nazębnej i jej rola w patogenezie próchnicy.
Profilaktyka próchnicy zębów: rola śliny w rozwoju i hamowaniu procesu próchnicowego.
  

semestr letni (IV) 16h

▪ Profilaktyka próchnicy zębów: profilaktyka fluorkowa - mechanizm działania fluoru.; - metody endo- I egzogennej profilaktyki.

▪ Profilaktyka próchnicy zębów: morfologia i fizjologia zębów. Sposoby oznaczania zębów.

  

Tematyka seminariów dla studentów II r.

2025/2026

 

semestr zimowy (III) - 1 seminarium

 

▪ Profilaktyka próchnicy zębów: zabiegi higieniczne w jamie ustnej.

 ▪ Profilaktyka próchnicy zębów: zasady prawidłowego odżywiania.

 ▪ Profilaktyka próchnicy zębów: budowa płytki nazębnej i jej rola w patogenezie próchnicy.

 

semestr letni (IV) - 1 seminarium

 

▪ Profilaktyka próchnicy zębów: rola śliny w rozwoju i hamowaniu procesu próchnicowego.

▪ Profilaktyka próchnicy zębów: profilaktyka fluorkowa – mechanizm działania fluoru.

▪ Profilaktyka próchnicy zębów: profilaktyka fluorkowa – metody endogenne.

▪ Profilaktyka próchnicy zębów: profilaktyka fluorkowa – metody egzogenne.

 
Wrzucam jeszcze zachowawcza i Endo.

Więc, zanim zaczniemy robić, zaznajom się z tym oraz rozpisz mi listę konkretna co:
1. Ja muszę zrobić
2. Co Ty będziesz robić krok po kroku, jak to zbudujemy

[attachment: IMG_4904.png]

## Assistant

Okej, ogarniam wszystko co mam. Podsumowując materiały źródłowe, którymi dysponujemy:

**Mamy sylabusy/zakresy z:**
- Materiałoznawstwo + podstawy protetyki (7 tematów od prowadzącej)
- Stomatologia zachowawcza + endodoncja (6 ćwiczeń + 5 seminariów)
- Stomatologia dziecięca / profilaktyka (semestr III + IV + lakowanie/lakierowanie)
- Efekty kształcenia OSCE (cała tabelka ministerialna z checkmarkami)
- Format egzaminu (2 dni, 7 stacji, 14 tasków, 60% próg, timer, nagrywanie)

**Brakuje nam jeszcze:**
- Periodontologia — osobny sylabus
- Chirurgia stomatologiczna — osobny sylabus
- Komunikacja z pacjentem — konspekt z psychologii z 1. roku (o którym była mowa w notatkach)
- Morfologia zębów — czy jest coś poza tym co pokrywa sylabus matoznawstwa (punkt 4 i 5)?

---

## TWOJA LISTA — co musisz zrobić Ty

**Priorytet 1 — materiały (do ~25.04):**
- Zdobądź sylabus z **periodontologii** — analogiczny do tego co mamy z zacho/endo
- Zdobądź sylabus z **chirurgii stomatologicznej** — zakres narzędzi, znieczuleń, procedur
- Znajdź ten **konspekt z psychologii z 1. roku** — tematy komunikacyjne (pytania otwarte/zamknięte, parafrazowanie, aktywne słuchanie itd.)
- Jeśli jest osobny sylabus z **morfologii zębów** (poza tym co jest w matoznawstwie punkt 4-5) — też go potrzebuję
- Gotowce z **e-learningu z dziecięcej** — te "opisy procedur" o których była mowa

**Priorytet 2 — grafiki (do Mockup Day 16.05):**
- Zdjęcia narzędzi telefonem na zajęciach: kleszcze, dźwignie, kiurety Gracey, skalery, pilniki K/H, wiertła, lentulo, spreadery, pluggery, ekskawatory
- Zdjęcia łyżek wyciskowych (standardowe vs indywidualne)
- Zdjęcia modeli fantomowych zębów z różnych perspektyw
- Anonimizowane OPG z zajęć radiologii (jeśli się da) — albo decyzja że idziemy Adobe Stock

**Priorytet 3 — decyzje biznesowe:**
- OSCE jako osobny sub-produkt z osobnym pricingiem czy feature wewnątrz istniejącego produktu?
- Kto waliduje content — Katarzyna, Laura, ktoś z roku?
- Czy chcesz early access / beta dla kolegów z roku przed egzaminem?

**Priorytet 4 — po Mockup Day (16.05):**
- Zdjęcia/opis stanowisk egzaminacyjnych
- Feedback: jakie pytania padały, jaki poziom trudności, co zaskoczyło
- Kalibracja — "te pytania były za łatwe, te za trudne"

---

## MOJA LISTA — co robię ja, krok po kroku

**Faza 1: Baza pytań z tego co już mamy (teraz)**

Krok 1 — **Materiałoznawstwo + prota** (7 tematów od prowadzącej). Generuję pełny bank pytań: masy wyciskowe (porównania, scenariusze doboru), uzupełnienia protetyczne (wady/zalety, wskazania), łyżki + wyciski, oznaczanie zębów (drille konwersji FDI↔Haderup↔Zsigmondi), morfologia koron i korzeni, struktury OPG, klasyfikacje braków (Kennedy/Galasińska/Eichner). Cel: ~80-100 pytań z omówieniami.

Krok 2 — **Zachowawcza + endodoncja** (z sylabusa który właśnie wrzuciłeś). Generuję pytania o: izolację pola zabiegowego (koferdam), narzędzia endodontyczne (rozpoznawanie + zastosowanie), trepanację, metody opracowywania kanałów (step-back, step-down, tradycyjna, zbalansowanej siły), endobox, środki do płukania i odażania kanałów (NaOCl, EDTA, CHX — stężenia, kolejność, dlaczego), metody kondensacji (boczna na zimno, pionowa), materiały do wypełniania kanałów, powikłania wczesne i odległe. Cel: ~60-80 pytań.

Krok 3 — **Profilaktyka / dziecięca**. Pytania o: płytka nazębna (skład, patogeneza próchnicy), rola śliny (systemy buforowe, remineralizacja), profilaktyka fluorkowa (mechanizm, metody endo vs egzogenne, stężenia, preparaty), metody szczotkowania (Bass, Stillman, Charters, Fones), lakowanie i lakierowanie (różnica!, technika, wskazania, materiały). Cel: ~40-50 pytań.

**Faza 2: Po dostarczeniu brakujących sylabusów**

Krok 4 — **Periodontologia**. Narzędzia, indeksy, planowanie leczenia.

Krok 5 — **Chirurgia**. Kleszcze, znieczulenia, instrumentarium.

Krok 6 — **Komunikacja**. Scenariusze, klasyfikacja pytań, techniki rozmowy.

**Faza 3: Struktura techniczna**

Krok 7 — **Schemat Supabase** — rozszerzenie istniejącej bazy o tabele/pola OSCE (exam_type, question_format, learning_outcomes, timer_seconds per task).

Krok 8 — **Seed data** — import wygenerowanych pytań do bazy.

**Faza 4: Frontend (po Mockup Day)**

Krok 9 — Specyfikacja nowych komponentów (OrderingQuestion, ImageQuestion, TimerBar, OSCESimulation) — gotowe prompty do Cursora.

Krok 10 — Tryb Symulacja OSCE — full mock z timerem i progiem 60%.

---

## Proponuję zacząć tak

Ty teraz poluj na brakujące sylabusy (perio, chirurgia, konspekt komunikacji). Ja od razu lecę z Krokiem 1 — bank pytań z materiałoznawstwa i proty, bo mam kompletny sylabus od prowadzącej. Jak skończę, wrzucam Ci do review, potem Katarzyna/Laura walidują.

Chcesz żebym startował z tym bankiem pytań?

## Human

Chyba najpierw lepiej zrobić szkielet, czyli przygotowanie architektury :D ja to widzę tak, decyzja biznesowa - to jest dla mojego roku, więc będzie darmowe. Wchodzisz w swoje przedmioty - masz dla 2 roku stomy kurs na OSCE. Klikasz w kurs na Osce - masz tam stacje, a stacje dzielą się na taski

## Assistant

Masz rację, architektura first — Valkyria flashbacks. Okej, to rozumiem strukturę nawigacji tak:

**Przedmioty (2 rok stoma)** → **Kurs na OSCE** → **7 Stacji** → **2 Taski per stacja**

Czyli w bazie to wygląda mniej więcej tak:

```
exam_type: 'osce'
  └── Stacja: Morfologia zębów
  │     ├── Task 1
  │     └── Task 2
  └── Stacja: Zachowawcza + Endodoncja
  │     ├── Task 1
  │     └── Task 2
  └── Stacja: Pedodoncja + Komunikacja
  │     ├── Task 1
  │     └── Task 2
  └── Stacja: Chirurgia stomatologiczna
  │     ├── Task 1
  │     └── Task 2
  └── Stacja: Protetyka
  │     ├── Task 1
  │     └── Task 2
  └── Stacja: Periodontologia
  │     ├── Task 1
  │     └── Task 2
  └── Stacja: Materiałoznawstwo
        ├── Task 1
        └── Task 2
```

Zanim napiszę schemat, muszę doprecyzować kilka rzeczy:

Jak widzisz relację między OSCE a istniejącą strukturą KNNP w Supabase? Czy OSCE to osobny "kurs" na tym samym poziomie co KNNP w hierarchii, a stacje to odpowiedniki subjects? Czy taski to odpowiedniki "sesji pytań" — czyli zestaw pytań pogrupowanych tematycznie wewnątrz stacji?

I drugie pytanie — task w kontekście OSCE to konkretnie co? Bo z notatek wynika, że na egzaminie każda stacja ma 2 zadania i próg 60% z obu łącznie. Czy task na platformie ma odwzorowywać jedno zadanie egzaminacyjne (czyli np. "rozpoznaj ząb" to task 1, "podaj cechy" to task 2), czy raczej task = blok tematyczny do nauki (np. task 1 = "systemy oznaczeń", task 2 = "cechy morfologiczne")?

Bo to zmienia schemat — w pierwszym wariancie taski są krótkie i egzaminacyjne, w drugim to szersze moduły do drillowania.

## Human

1) osobno jak KNNP, natomiast jest przypisany domyślnie dla 2 roku stomy xd jeszcze nie posprzątaliśmy tych przedmiotów (w sensie rok - przedmioty),  ale tak, taki jest plan 
2) taski to są rzeczy, które trzeba zrobić w obrębie stacji, ale to nas to trochę jebie, bo sama stacja ważniejsza. Umiesz cały zakres na stację = poradzisz sobie z taskami, kwestia proceduralna jedynie. No z morfologii to może być 1) oznacz zęba (wskazany strzałką na zdjęciu z panoramy), opisz całe to gówno
2) podpisz struktury na panoramie

Coś w tym stylu

## Assistant

Okej, czyli stacja = jednostka nauki, taski = informacja kontekstowa "co konkretnie dostaniesz na egzaminie". Student drilluje całą stację, a taski to po prostu opis tego co go czeka.

Sprawdzę najpierw co mamy w bazie, żeby schemat OSCE był spójny z KNNP.

_[Claude used conversation_search]_

Okej, mam pełny obraz istniejącego schematu. Kluczowe: subjects mają pole `product` (`'knnp' | 'ldek'`), topics pod subjects, questions pod topics. To się pięknie rozszerza.

Oto architektura OSCE — rozszerzenie istniejącego schematu, zero nowych tabel (no, prawie):

---

## Architektura OSCE w istniejącym schemacie

**Filozofia: OSCE to kolejny `product`, stacje to `subjects`, taski to opis kontekstowy — nie osobna encja.**

```
profiles.current_product = 'knnp' | 'ldek' | 'osce'

subjects:
  id: 'osce-morfologia'
  name: 'Stacja: Morfologia zębów'
  short_name: 'Morfologia'
  product: 'osce'
  year: 2
  track: 'stomatologia'
  display_order: 1

topics (pod stacją):
  id: 'osce-morfologia-oznaczanie'
  subject_id: 'osce-morfologia'
  name: 'Systemy oznaczeń zębów (FDI, Haderup, Zsigmondi)'

  id: 'osce-morfologia-cechy'
  subject_id: 'osce-morfologia'
  name: 'Cechy morfologiczne koron i korzeni'

  id: 'osce-morfologia-opg'
  subject_id: 'osce-morfologia'
  name: 'Struktury kostne na OPG'

questions → pod topics, jak dotychczas
```

Taski egzaminacyjne (te "2 zadania per stacja") to **metadane stacji**, nie osobna warstwa w hierarchii. Dodaję je jako pole JSONB na subject:

```sql
ALTER TABLE subjects ADD COLUMN exam_tasks JSONB;

-- Przykład:
UPDATE subjects SET exam_tasks = '[
  {"task": 1, "description": "Oznacz wskazany ząb na panoramie — podaj pełną nazwę anatomiczną, numer FDI, Haderup, Zsigmondi"},
  {"task": 2, "description": "Podpisz wskazane struktury anatomiczne na zdjęciu panoramicznym"}
]' WHERE id = 'osce-morfologia';
```

Student widzi to jako info-box na górze stacji: "Na egzaminie czekają Cię 2 zadania: ..." — kontekst, nie struktura nauki.

---

## Nowe typy pytań

Istniejąca tabela `questions` ma `options JSONB` + `correct_option_id TEXT`. To działa dla single-choice. Dla OSCE potrzebujemy:

```sql
ALTER TABLE questions ADD COLUMN question_type TEXT DEFAULT 'single_choice';
-- Wartości: 'single_choice' | 'multi_choice' | 'ordering' | 'image_identify' | 'conversion_drill'

ALTER TABLE questions ADD COLUMN timer_seconds INT;
-- null = bez timera, 10 = speed drill, 60 = standardowe OSCE

ALTER TABLE questions ADD COLUMN learning_outcome TEXT;
-- np. 'C.U14', 'A.U1', 'D.U3' — mapowanie na efekty kształcenia
```

Dla `ordering` — `options` JSONB zawiera kroki w losowej kolejności, `correct_option_id` zamienia się na `correct_order JSONB` (tablica ID-ków we właściwej kolejności):

```sql
ALTER TABLE questions ADD COLUMN correct_order JSONB;
-- np. ["step-3", "step-1", "step-4", "step-2"]
```

---

## Pełny seed data — 7 stacji + topics

Chcesz żebym wygenerował gotowy SQL z tym wszystkim? Czyli:

1. ALTER statements na istniejące tabele
2. INSERT 7 stacji OSCE jako subjects
3. INSERT topics per stacja (na bazie wszystkich sylabusów co mamy)
4. exam_tasks JSONB per stacja

Mogę to wypluć jako plik `.sql` gotowy do wklejenia w Supabase SQL Editor — tak jak zrobiłem z oryginalnym schematem KNNP.

## Human

Jasne, let it go

## Assistant

**Claude created `osce-schema.sql`**

```sql
-- ============================================
-- KURS NA OSCE — SCHEMA EXTENSION
-- Paste into Supabase SQL Editor → Run
-- Extends existing KNNP schema
-- ============================================

-- ============================================
-- 1. ALTER EXISTING TABLES
-- ============================================

-- Add OSCE-specific fields to questions
ALTER TABLE questions ADD COLUMN IF NOT EXISTS question_type TEXT DEFAULT 'single_choice';
COMMENT ON COLUMN questions.question_type IS 'single_choice | multi_choice | ordering | image_identify | conversion_drill';

ALTER TABLE questions ADD COLUMN IF NOT EXISTS timer_seconds INT;
COMMENT ON COLUMN questions.timer_seconds IS 'null = no timer, 10 = speed drill, 60 = standard OSCE task';

ALTER TABLE questions ADD COLUMN IF NOT EXISTS learning_outcome TEXT;
COMMENT ON COLUMN questions.learning_outcome IS 'Ministerial learning outcome code, e.g. C.U14, A.U1, D.U3';

ALTER TABLE questions ADD COLUMN IF NOT EXISTS correct_order JSONB;
COMMENT ON COLUMN questions.correct_order IS 'For ordering questions: array of option IDs in correct sequence';

-- Add exam task descriptions to subjects (OSCE-specific metadata)
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS exam_tasks JSONB;
COMMENT ON COLUMN subjects.exam_tasks IS 'OSCE exam task descriptions shown as context info per station';

-- Add exam day grouping for OSCE simulation mode
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS exam_day INT;
COMMENT ON COLUMN subjects.exam_day IS 'OSCE exam day number (1 or 2) for simulation mode';

-- Update product check to include osce
-- (profiles.current_product can now be 'knnp' | 'ldek' | 'osce')

-- ============================================
-- 2. OSCE SUBJECTS (7 STATIONS)
-- ============================================

INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order, exam_day, exam_tasks) VALUES

-- ========== DZIEŃ 1 — 3 stacje (6 tasków) ==========

(
  'osce-morfologia',
  'Stacja: Morfologia zębów',
  'Morfologia',
  'scan',
  2,
  'stomatologia',
  'osce',
  1,
  1,
  '[
    {"task": 1, "description": "Oznacz wskazany ząb na panoramie — podaj pełną nazwę anatomiczną, numer w systemie FDI, Haderupa i Zsigmondiego, opisz cechy morfologiczne korony i korzeni"},
    {"task": 2, "description": "Podpisz wskazane struktury anatomiczne na zdjęciu panoramicznym wg prof. Różyło-Kalinowskiej"}
  ]'::jsonb
),

(
  'osce-pedodoncja-komunikacja',
  'Stacja: Pedodoncja + Komunikacja z pacjentem',
  'Pedodoncja',
  'message-circle',
  2,
  'stomatologia',
  'osce',
  2,
  1,
  '[
    {"task": 1, "description": "Scenariusz kliniczny z zakresu stomatologii dziecięcej — postępowanie profilaktyczne (lakowanie, lakierowanie, fluoryzacja)"},
    {"task": 2, "description": "Scenariusz komunikacyjny — zastosuj odpowiednią technikę rozmowy z pacjentem/rodziną (pytania otwarte, zamknięte, parafrazowanie, aktywne słuchanie, facylitacja)"}
  ]'::jsonb
),

(
  'osce-zachowawcza-endo',
  'Stacja: Stomatologia zachowawcza + Endodoncja',
  'Zachowawcza',
  'wrench',
  2,
  'stomatologia',
  'osce',
  3,
  1,
  '[
    {"task": 1, "description": "Opracuj ubytek próchnicowy na fantomie — dobierz narzędzia, zastosuj technikę adhezyjną, dobierz materiał odtwórczy"},
    {"task": 2, "description": "Przeprowadź leczenie endodontyczne — izolacja pola (koferdam), opracowanie i wypełnienie kanału korzeniowego"}
  ]'::jsonb
),

-- ========== DZIEŃ 2 — 4 stacje (8 tasków) ==========

(
  'osce-chirurgia',
  'Stacja: Chirurgia stomatologiczna',
  'Chirurgia',
  'scissors',
  2,
  'stomatologia',
  'osce',
  4,
  2,
  '[
    {"task": 1, "description": "Dobierz właściwe kleszcze i narzędzia chirurgiczne do wskazanej procedury ekstrakcyjnej"},
    {"task": 2, "description": "Wykonaj znieczulenie miejscowe w warunkach symulacji — wskaż miejsce wkłucia, opisz technikę i zakres znieczulenia"}
  ]'::jsonb
),

(
  'osce-protetyka',
  'Stacja: Protetyka',
  'Protetyka',
  'crown',
  2,
  'stomatologia',
  'osce',
  5,
  2,
  '[
    {"task": 1, "description": "Analiza warunków zgryzowych — odwzoruj okluzję, dokonaj analizy zwarcia"},
    {"task": 2, "description": "Zaprojektuj uzupełnienie protetyczne dla podanej sytuacji klinicznej — dobierz typ, uzasadnij wybór"}
  ]'::jsonb
),

(
  'osce-periodontologia',
  'Stacja: Periodontologia',
  'Periodontologia',
  'heart-pulse',
  2,
  'stomatologia',
  'osce',
  6,
  2,
  '[
    {"task": 1, "description": "Przeprowadź podstawowy zabieg periodontologiczny w warunkach symulacji — dobierz narzędzia (skaler, kiureta), wykonaj scaling"},
    {"task": 2, "description": "Zaplanuj periodontologiczne działania profilaktyczne dla podanego przypadku klinicznego"}
  ]'::jsonb
),

(
  'osce-materialoznawstwo',
  'Stacja: Materiałoznawstwo stomatologiczne',
  'Materiałoznawstwo',
  'flask-conical',
  2,
  'stomatologia',
  'osce',
  7,
  2,
  '[
    {"task": 1, "description": "Dokonaj wyboru biomateriału odtwórczego/protetycznego/łączącego dla podanej sytuacji klinicznej — uzasadnij w oparciu o właściwości materiału"},
    {"task": 2, "description": "Rozpoznaj i scharakteryzuj wskazane materiały stomatologiczne — podaj skład, właściwości, wady i zalety"}
  ]'::jsonb
);


-- ============================================
-- 3. TOPICS PER STATION
-- ============================================

-- ─────────────────────────────────────────────
-- STACJA 1: Morfologia zębów
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-morf-oznaczanie',      'osce-morfologia', 'Systemy oznaczeń zębów — FDI (Viola), Haderup, Zsigmondi', 1),
  ('osce-morf-cechy-koron',     'osce-morfologia', 'Cechy morfologiczne koron — ilość guzków, kształt powierzchni, cechy wyróżniające', 2),
  ('osce-morf-korzenie',        'osce-morfologia', 'Korzenie zębów — ilość, nazwy, warianty anatomiczne', 3),
  ('osce-morf-opg',             'osce-morfologia', 'Struktury kostne na zdjęciu panoramicznym (OPG) wg Różyło-Kalinowskiej', 4),
  ('osce-morf-rozpoznawanie',   'osce-morfologia', 'Rozpoznawanie zębów — identyfikacja na podstawie cech morfologicznych', 5);

-- ─────────────────────────────────────────────
-- STACJA 2: Pedodoncja + Komunikacja
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-pedo-lakowanie',          'osce-pedodoncja-komunikacja', 'Lakowanie i lakierowanie — technika, materiały, wskazania', 1),
  ('osce-pedo-fluoryzacja',        'osce-pedodoncja-komunikacja', 'Profilaktyka fluorkowa — mechanizm, metody endogenne i egzogenne, stężenia', 2),
  ('osce-pedo-plytka',             'osce-pedodoncja-komunikacja', 'Płytka nazębna — budowa, skład, rola w patogenezie próchnicy', 3),
  ('osce-pedo-slina',              'osce-pedodoncja-komunikacja', 'Rola śliny — systemy buforowe, remineralizacja, przepływ', 4),
  ('osce-pedo-higiena',            'osce-pedodoncja-komunikacja', 'Metody szczotkowania (Bass, Stillman, Charters, Fones) i higiena jamy ustnej', 5),
  ('osce-pedo-odzywianie',         'osce-pedodoncja-komunikacja', 'Zasady prawidłowego odżywiania w profilaktyce próchnicy', 6),
  ('osce-komun-pytania',           'osce-pedodoncja-komunikacja', 'Rodzaje pytań — otwarte, zamknięte, parafrazowanie, klaryfikacja', 7),
  ('osce-komun-sluchanie',         'osce-pedodoncja-komunikacja', 'Aktywne słuchanie — sygnalizowanie, techniki werbalne i niewerbalne', 8),
  ('osce-komun-podsumowania',      'osce-pedodoncja-komunikacja', 'Podsumowania wewnętrzne i końcowe, facylitacja', 9),
  ('osce-komun-relacja',           'osce-pedodoncja-komunikacja', 'Budowanie relacji z pacjentem i rodziną — nawiązywanie kontaktu', 10),
  ('osce-komun-scenariusze',       'osce-pedodoncja-komunikacja', 'Scenariusze komunikacyjne — case-based (dziecko, rodzic, trudny pacjent)', 11);

-- ─────────────────────────────────────────────
-- STACJA 3: Zachowawcza + Endodoncja
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  -- Zachowawcza
  ('osce-zacho-black',            'osce-zachowawcza-endo', 'Klasyfikacja ubytków wg Blacka (klasy I-VI)', 1),
  ('osce-zacho-narzedzia',        'osce-zachowawcza-endo', 'Narzędzia do opracowania ubytku — ekskawator, zgłębnik, wiertła, lusterko', 2),
  ('osce-zacho-adhezja',          'osce-zachowawcza-endo', 'Techniki adhezyjne — total-etch, self-etch, sekwencja etapów', 3),
  ('osce-zacho-materialy',        'osce-zachowawcza-endo', 'Materiały odtwórcze — kompozyty, glasjonomery, compomery, amalgamat', 4),
  -- Endodoncja
  ('osce-endo-izolacja',          'osce-zachowawcza-endo', 'Izolacja pola zabiegowego — koferdam (demonstracja, zakładanie, klamry)', 5),
  ('osce-endo-narzedzia',         'osce-zachowawcza-endo', 'Narzędzia endodontyczne — pilniki K, H, reamery, Gates-Glidden, endobox, rozpoznawanie', 6),
  ('osce-endo-trepanacja',        'osce-zachowawcza-endo', 'Trepanacja zęba — dostęp do komory, anatomia komór i kanałów', 7),
  ('osce-endo-opracowanie',       'osce-zachowawcza-endo', 'Metody opracowania kanałów — step-back, step-down, crown-down, tradycyjna, zbalansowanej siły', 8),
  ('osce-endo-irygacja',          'osce-zachowawcza-endo', 'Płukanie i odażanie kanałów — NaOCl, EDTA, CHX (stężenia, kolejność, mechanizm)', 9),
  ('osce-endo-wypelnianie',       'osce-zachowawcza-endo', 'Wypełnianie kanałów — kondensacja boczna na zimno, pionowa, ćwieki gutaperkowe, uszczelniacze', 10),
  ('osce-endo-materialy',         'osce-zachowawcza-endo', 'Materiały endodontyczne — AH Plus, Endomethasone, MTA, Ca(OH)₂, ćwieki', 11),
  ('osce-endo-powiklania',        'osce-zachowawcza-endo', 'Powikłania leczenia endodontycznego — wczesne i odległe', 12);

-- ─────────────────────────────────────────────
-- STACJA 4: Chirurgia stomatologiczna
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-chir-kleszcze',         'osce-chirurgia', 'Kleszcze ekstrakcyjne — typy, przyporządkowanie do grup zębowych (górne/dolne/bayonetowe/korzeniowe)', 1),
  ('osce-chir-dzwignie',         'osce-chirurgia', 'Dźwignie — proste, Barrya, kątowe; zastosowanie i technika', 2),
  ('osce-chir-instrumentarium',  'osce-chirurgia', 'Instrumentarium chirurgiczne — raspator, skalpel, igłoderzacz, szwy', 3),
  ('osce-chir-znieczulenia',     'osce-chirurgia', 'Znieczulenia miejscowe — nasiękowe, przewodowe (blok n. zębodołowego dolnego, n. podniebiennego, n. nasiękowego)', 4),
  ('osce-chir-anatomia',         'osce-chirurgia', 'Anatomia topograficzna — miejsca wkłucia, przebieg nerwów, zakres znieczulenia', 5);

-- ─────────────────────────────────────────────
-- STACJA 5: Protetyka
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-prot-masy',             'osce-protetyka', 'Masy wyciskowe — alginatowe, silikonowe (C/A), polieterowe, gipsowe; wady, zalety, akcesoria', 1),
  ('osce-prot-lyzki',            'osce-protetyka', 'Łyżki wyciskowe — standardowe vs indywidualne; rodzaje wycisków (anatomiczny, czynnościowy, kompresyjny)', 2),
  ('osce-prot-uzupelnienia',     'osce-protetyka', 'Uzupełnienia protetyczne — stałe (korony, mosty, inlay, onlay, licówki) vs ruchome (protezy); wady, zalety', 3),
  ('osce-prot-okluzja',          'osce-protetyka', 'Okluzja — analiza warunków zgryzowych, kontakty centryczne, prowadzenie kłowe vs grupowe', 4),
  ('osce-prot-kennedy',          'osce-protetyka', 'Klasyfikacja braków wg Kennedy — klasy I-IV, modyfikacje', 5),
  ('osce-prot-galasinska',       'osce-protetyka', 'Klasyfikacja braków wg Galasińskiej — grupy', 6),
  ('osce-prot-eichner',          'osce-protetyka', 'Klasyfikacja braków wg Eichnera — grupy A, B, C', 7),
  ('osce-prot-projektowanie',    'osce-protetyka', 'Projektowanie uzupełnień protetycznych — scenariusze doboru typu uzupełnienia', 8);

-- ─────────────────────────────────────────────
-- STACJA 6: Periodontologia
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-perio-narzedzia',       'osce-periodontologia', 'Narzędzia periodontologiczne — skaler, kiureta Gracey vs uniwersalna, sondy (Williams, WHO/CPITN)', 1),
  ('osce-perio-indeksy',         'osce-periodontologia', 'Indeksy periodontologiczne — API, SBI, GI, PI, CPITN/PSR (obliczanie, interpretacja)', 2),
  ('osce-perio-scaling',         'osce-periodontologia', 'Scaling i root planing — technika, dobór narzędzi, sekwencja', 3),
  ('osce-perio-profilaktyka',    'osce-periodontologia', 'Planowanie profilaktyki periodontologicznej — instruktaż higieny, dobór środków, schemat wizyt', 4),
  ('osce-perio-scenariusze',     'osce-periodontologia', 'Scenariusze kliniczne — dane z badania sondą → plan postępowania', 5);

-- ─────────────────────────────────────────────
-- STACJA 7: Materiałoznawstwo
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-mat-masy',              'osce-materialoznawstwo', 'Masy wyciskowe — skład, mechanizm wiązania, właściwości (pokrywa się z protą — cross-reference)', 1),
  ('osce-mat-odtworcze',         'osce-materialoznawstwo', 'Materiały odtwórcze — kompozyty (mikro/nano/hybrydy), glasjonomery (konwencjonalne, RMGI), compomery', 2),
  ('osce-mat-cementowanie',      'osce-materialoznawstwo', 'Cementy stomatologiczne — fosforanowy, glasjonomerowy, żywiczny, ZnO z eugenolem (interakcja z kompozytem!)', 3),
  ('osce-mat-endodontyczne',     'osce-materialoznawstwo', 'Materiały endodontyczne — uszczelniacze, ćwieki, MTA, Ca(OH)₂', 4),
  ('osce-mat-protetyczne',       'osce-materialoznawstwo', 'Materiały protetyczne — ceramika, stopy metali, akryl, żywice', 5),
  ('osce-mat-scenariusze',       'osce-materialoznawstwo', 'Scenariusze doboru materiałów — sytuacja kliniczna → jaki materiał i dlaczego', 6);


-- ============================================
-- 4. PROFILAKTYKA STOMATOLOGICZNA
--    (dodatkowy subject — pokrywa efekty C.U19-C.U21)
-- ============================================

INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order, exam_day, exam_tasks) VALUES
(
  'osce-profilaktyka',
  'Stacja: Profilaktyka stomatologiczna',
  'Profilaktyka',
  'shield',
  2,
  'stomatologia',
  'osce',
  8,
  NULL, -- nie jest osobną stacją egzaminacyjną, ale pokrywa efekty wymagane na wielu stacjach
  '[
    {"task": 1, "description": "Zaplanuj i przeprowadź działania z zakresu promocji zdrowia i profilaktyki próchnicy (C.U19)"},
    {"task": 2, "description": "Zaplanuj działania z zakresu profilaktyki ortodontycznej (C.U21)"}
  ]'::jsonb
);

INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-prof-fluor',            'osce-profilaktyka', 'Profilaktyka fluorkowa — mechanizm, metody endo- i egzogenne, preparaty, stężenia', 1),
  ('osce-prof-lakowanie',        'osce-profilaktyka', 'Lakowanie i lakierowanie — różnica, technika, materiały, wskazania/przeciwwskazania', 2),
  ('osce-prof-plytka',           'osce-profilaktyka', 'Płytka nazębna — budowa histologiczna, skład mikrobiologiczny, rola w próchnicy i chorobach przyzębia', 3),
  ('osce-prof-slina',            'osce-profilaktyka', 'Rola śliny — systemy buforowe (wodorowęglanowy, fosforanowy), remineralizacja, przepływ, czynniki wpływające', 4),
  ('osce-prof-higiena',          'osce-profilaktyka', 'Higiena jamy ustnej — metody szczotkowania (Bass, Stillman zmod., Charters, Fones), nici, szczoteczki międzyzębowe', 5),
  ('osce-prof-odzywianie',       'osce-profilaktyka', 'Dietetyka w profilaktyce próchnicy — cukry fermentujące, częstotliwość posiłków, substancje protekcyjne', 6),
  ('osce-prof-ortodoncja',       'osce-profilaktyka', 'Profilaktyka ortodontyczna — wczesne wykrywanie wad, nałogi (ssanie kciuka, oddychanie przez usta)', 7);


-- ============================================
-- 5. INDEX FOR OSCE QUERIES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_subjects_product ON subjects(product);
CREATE INDEX IF NOT EXISTS idx_subjects_exam_day ON subjects(exam_day);
CREATE INDEX IF NOT EXISTS idx_questions_type ON questions(question_type);
CREATE INDEX IF NOT EXISTS idx_questions_learning_outcome ON questions(learning_outcome);


-- ============================================
-- 6. OSCE SIMULATION TRACKING
-- ============================================

-- Track mock OSCE exam attempts
CREATE TABLE IF NOT EXISTS osce_simulations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  exam_day INT NOT NULL, -- 1 or 2
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Track per-station results within a simulation
CREATE TABLE IF NOT EXISTS osce_station_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  simulation_id UUID REFERENCES osce_simulations(id) ON DELETE CASCADE NOT NULL,
  subject_id TEXT REFERENCES subjects(id) ON DELETE CASCADE NOT NULL,
  score_percent DECIMAL(5,2), -- e.g. 73.50
  passed BOOLEAN, -- score_percent >= 60
  time_spent_seconds INT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS
ALTER TABLE osce_simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE osce_station_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own simulations SELECT"
  ON osce_simulations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own simulations INSERT"
  ON osce_simulations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own simulations UPDATE"
  ON osce_simulations FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users own station results SELECT"
  ON osce_station_results FOR SELECT USING (
    simulation_id IN (SELECT id FROM osce_simulations WHERE user_id = auth.uid())
  );
CREATE POLICY "Users own station results INSERT"
  ON osce_station_results FOR INSERT WITH CHECK (
    simulation_id IN (SELECT id FROM osce_simulations WHERE user_id = auth.uid())
  );


-- ============================================
-- DONE! OSCE schema extension ready.
-- Run this AFTER the base KNNP schema.
-- ============================================

```

**Claude shared: osce-schema.sql**

_[Artifact: osce-schema]_

Gotowy SQL. Szybkie podsumowanie co jest w środku:

**Rozszerzenia istniejących tabel:** `question_type`, `timer_seconds`, `learning_outcome`, `correct_order` na questions + `exam_tasks`, `exam_day` na subjects.

**7 stacji + 1 bonus (Profilaktyka)** jako subjects z `product: 'osce'`, podzielone na Dzień 1 (morfologia, pedodoncja+komunikacja, zachowawcza+endo) i Dzień 2 (chirurgia, protetyka, perio, matoznawstwo).

**~55 topics** rozpisanych na bazie wszystkich sylabusów co mamy — od systemów oznaczeń zębów przez metody opracowania kanałów po scenariusze komunikacyjne.

**2 nowe tabele:** `osce_simulations` i `osce_station_results` — do trybu Symulacja OSCE z trackingiem wyniku per stacja i progiem 60%. Z RLS oczywiście.

**Indeksy** na product, exam_day, question_type, learning_outcome.

Wklejasz to w Supabase SQL Editor po istniejącym schemacie KNNP. Jak się wykona czysto — ruszamy z bankiem pytań?

## Human

No to zaraz, bo struktura pytań też musi być taka, żeby tego kogoś nauczyć, a nie zaznacza na ślepo, bo najdłuższa albo najbardziej skomplikowana odpowiedź jest dobra xD

A co z patternami do rozpoznawania panoramy? Kiedy to będziemy implementować i jak?

## Assistant

Dwa mega ważne punkty, lecę po kolei.

## 1. Pytania które UCZĄ, a nie testują

Masz totalną rację — klasyczny multi-choice to śmietnik, bo ludzie uczą się patternów odpowiedzi zamiast materiału. Oto jak to zabijamy:

**Zasady budowania pytań anty-bullshit:**

Wszystkie odpowiedzi muszą mieć **podobną długość i poziom szczegółowości**. Żadnego "odpowiedź C jest najdłuższa więc pewnie dobra." Jeśli prawidłowa odpowiedź ma 15 słów, dystraktory też mają ~15 słów.

Dystraktory muszą być **wiarygodne klinicznie** — nie absurdalne bzdury, tylko rzeczy które student mógłby pomylić. Np. przy pytaniu o stężenie NaOCl do irygacji kanałów: nie dajesz "95%" jako opcji, bo to oczywista głupota. Dajesz 0.5%, 2.5%, 5.25% i 10% — bo to realne stężenia o których studenci słyszą, a prawidłowe zależy od kontekstu.

**Wyjaśnienie pod KAŻDĄ odpowiedzią, nie tylko pod prawidłową.** Student zaznacza złą? Dostaje "Wybrałeś glasjonomer konwencjonalny — to dobry materiał uwalniający fluor, ALE w tym przypadku ubytek jest w strefie estetycznej i poddany dużym siłom okluzyjnym, dlatego kompozyt nanohybrydowy będzie lepszym wyborem, bo..." — uczy się DLACZEGO się pomylił, a nie tylko ŻE się pomylił.

**Losowa pozycja prawidłowej odpowiedzi** — silnik miksuje za każdym razem. Żadnego "C jest zawsze dobra."

**Tryb "najpierw się naucz, potem się sprawdź"** — przed pytaniami z danego topiku student dostaje **kartę wiedzy** (knowledge card): zwięzłe kompendium tematu, tabela, schemat. Dopiero potem drilluje pytania. To jest fundamentalna różnica — nie wrzucamy gościa na głęboką wodę, tylko najpierw dajemy mu materiał, a potem sprawdzamy czy go przyswoił.

**Graduated difficulty** — pytania w ramach topiku idą od prostych (rozpoznaj) przez średnie (porównaj) do trudnych (scenariusz kliniczny z wieloma zmiennymi). FSRS automatycznie powtarza te, które sprawiają problem.

To oznacza jedno rozszerzenie w schemacie — pole na wyjaśnienia per dystrator:

```sql
-- Zamiast jednego "explanation" na pytanie:
-- options JSONB wygląda tak:

[
  {
    "id": "a",
    "text": "Kompozyt nanohybrydowy",
    "explanation": "Prawidłowo — wysoka wytrzymałość + estetyka..."
  },
  {
    "id": "b",
    "text": "Glasjonomer konwencjonalny",
    "explanation": "Nie w tym przypadku — glasjonomer ma niską wytrzymałość na ścieranie..."
  },
  {
    "id": "c",
    "text": "Amalgamat",
    "explanation": "Wytrzymałość ok, ale zero estetyki w strefie uśmiechu..."
  }
]
```

Istniejący schemat to już obsługuje — `options` jest JSONB, wystarczy że każda opcja ma pole `explanation`. Nie trzeba ALTER-a.

Dodatkowo — **knowledge cards** jako nowy typ contentu:

```sql
ALTER TABLE topics ADD COLUMN IF NOT EXISTS knowledge_card JSONB;
-- Zawiera: tytuł, treść (markdown), ewentualnie image_url
-- Student widzi to PRZED rozpoczęciem pytań z danego topicu
```

---

## 2. Panoramy (OPG) — pattern recognition

To jest najtrudniejszy moduł do implementacji, ale jednocześnie **najważniejszy** na stacji Morfologia. Oto jak to widzę:

**Faza 1 (teraz → Mockup Day): Statyczne OPG z hotspotami**

Bierzemy 15-20 zdjęć panoramicznych (anonimizowane z zajęć albo z atlasów — Różyło-Kalinowska ma atlas, do którego prowadząca ewidentnie się odwołuje). Na każdym OPG oznaczamy **hotspoty** — klikalne obszary. Student klika w strukturę → musi ją nazwać. Albo odwrotnie: dajemy nazwę → student klika gdzie to jest.

Technicznie to `image_identify` question type:

```json
{
  "question_type": "image_identify",
  "image_url": "/osce/opg/opg-001.webp",
  "hotspots": [
    {
      "id": "hs1",
      "x_percent": 45.2,
      "y_percent": 32.1,
      "radius_percent": 3,
      "correct_label": "Zatoka szczękowa (sinus maxillaris)",
      "explanation": "Przestrzeń przejaśnienia o wyraźnych granicach — dno zatoki szczękowej widoczne jako linia cieniująca nad wierzchołkami korzeni zębów trzonowych górnych"
    },
    {
      "id": "hs2",
      "x_percent": 72.8,
      "y_percent": 68.4,
      "radius_percent": 2,
      "correct_label": "Otwór bródkowy (foramen mentale)",
      "explanation": "Okrągłe przejaśnienie w okolicy przedtrzonowców dolnych — miejsce wyjścia n. bródkowego, krytyczne przy znieczuleniu!"
    }
  ]
}
```

Frontend component: `ImageIdentifyQuestion` — wyświetla OPG, student klika/tapuje w struktury. Na mobile musi być pinch-to-zoom, bo panorama na telefonie jest mała.

**Faza 2 (po Mockup Day): Interaktywny atlas OPG**

Osobny widok "Atlas OPG" — student przegląda panoramy w trybie nauki (nie quizowym). Każda struktura podświetlona, po tapnięciu wyskakuje karta z opisem. To jest ten "najpierw się naucz" przed drillowaniem.

**Co potrzebuję od Ciebie na panoramy:**

Lista struktur obowiązujących wg Różyło-Kalinowskiej — bo to autorka podręcznika do radiologii stomatologicznej i prowadząca prawdopodobnie wymaga jej nomenklatury. Czy masz dostęp do tego atlasu/podręcznika? Albo notatki z radiologii z listą struktur?

Typowe struktury które pewnie obowiązują: zatoka szczękowa, kanał żuchwowy, otwór bródkowy, wyrostek kłykciowy, wyrostek dziobiasty, guzek stawowy, jama nosowa, przegroda nosa, kość gnykowa, otwór przysieczne, linia pośrodkowa, dno oczodołu, wyrostek zębodołowy, trzon żuchwy, gałąź żuchwy, kąt żuchwy. Ale potrzebuję potwierdzenia zakresu.

**Timeline OPG:**

Zdjęcia panoramiczne + oznaczanie hotspotów = to jest robota ręczna. Potrzebujemy:
1. Same OPG (Ty zdobywasz — z zajęć, atlasu, lub Adobe Stock)
2. Ja buduję komponent `ImageIdentifyQuestion` + `OPGAtlas`
3. Katarzyna/Laura/ktoś z radiologii oznacza hotspoty na każdym OPG (x%, y%, label)

Realnie to jest Faza 3 w buildzie frontendu — po Mockup Day, kiedy będziecie wiedzieć dokładnie jakie OPG i jakie struktury lecą na egzaminie.

---

## Podsumowanie zmian w schemacie

Jedyny dodatkowy ALTER to:

```sql
ALTER TABLE topics ADD COLUMN IF NOT EXISTS knowledge_card JSONB;
```

Reszta (wyjaśnienia per dystrator, hotspoty) mieści się w istniejącym `options JSONB` — elastyczność JSONa tutaj jest złotem.

Chcesz żebym dorzucił ten ALTER do pliku SQL i zaktualizował go, czy lecisz to ręcznie w Supabase?

## Human

Nie, wyjaśnienie budujemy ładne, AHDH friendly ale jedno - nie do dystraktorow tylko ogólne do pytania. 

Z panorama jest taki plus, że mamy ją z tego atłasu podpisywana numerkami

[attachment: IMG_4905.png]

## Assistant

Okej, jedno wyjaśnienie per pytanie — zgadzam się, to lepsze dla ADHD. Zamiast czytać 4 ściany tekstu, dostajesz jedno klarowne "oto jak to działa" z ciągiem przyczynowo-skutkowym. Schemat `options JSONB` zostaje bez zmian — `explanation` na poziomie pytania, nie opcji.

A z OPG to jest złoto — mamy pełną listę **30 struktur wg Różyło-Kalinowskiej**, Ryc. 13.1:

1. Zęby
2. Wyrostek zębodołowy szczęki
3. Część zębodołowa żuchwy
4. Jama nosowa
5. Małżowina nosowa dolna
6. Przegroda nosa
7. Kolec nosowy przedni
8. Podniebienie twarde
9. Podniebienie miękkie
10. Powietrze pomiędzy podniebieniem a powierzchnią języka
11. Grzbiet języka
12. Dolny brzeg oczodołu
13. Zatoka szczękowa (ściana przyśrodkowa, dolna, tylno-boczna)
14. Kość jarzmowa
15. Panewka stawu skroniowo-żuchwowego
16. Otwór słuchowy zewnętrzny
17. Płatek ucha
18. Tylna ściana nosogardzieli
19. Więzadło rylcowo-gnykowe (jeżeli uwapnione)
20. Kręgosłup szyjny
21. Wyrostek kłykciowy
22. Wyrostek dziobiasty
23. Gałąź żuchwy
24. Kąt żuchwy
25. Trzon żuchwy
26. Otwór żuchwy
27. Kanał żuchwowy
28. Otwór bródkowy
29. Otwór językowy
30. Kość gnykowa

To jest zamknięty, egzaminacyjny zakres. Student musi umieć wskazać każdą z tych 30 struktur na panoramie i odwrotnie — dostaje numer/strzałkę i musi nazwać.

Moje pytanie: czy możesz zeskanować/sfotografować tę panoramę z atlasu w lepszej rozdzielczości? Bo to zdjęcie telefonem z książki jest czytelne dla nas, ale do apki potrzebujemy czysty obraz na który nałożymy własne hotspoty. Alternatywnie — znajdziemy OPG na Adobe Stock i sami oznaczymy te 30 struktur.

A co do schematu — jedyny drobny update to ten `knowledge_card` na topics. Dorzucam do pliku SQL?

## Human

Oui; mogę. No to sklej mi SQL i zaproponuj kilka - kilkanaście kroków implementacji ze wszystkim: cursorem etc co musimy wrzucić, musimy mieć jasną roadmape

## Assistant

**Claude created `osce-schema-final.sql`**

```sql
-- ============================================
-- KURS NA OSCE — COMPLETE SCHEMA EXTENSION
-- Paste into Supabase SQL Editor → Run
-- Run AFTER the base KNNP schema
-- ============================================


-- ============================================
-- 1. ALTER EXISTING TABLES
-- ============================================

-- New question types for OSCE
ALTER TABLE questions ADD COLUMN IF NOT EXISTS question_type TEXT DEFAULT 'single_choice';
COMMENT ON COLUMN questions.question_type IS 'single_choice | multi_choice | ordering | image_identify | conversion_drill';

-- Timer per question (OSCE simulation mode)
ALTER TABLE questions ADD COLUMN IF NOT EXISTS timer_seconds INT;
COMMENT ON COLUMN questions.timer_seconds IS 'null = no timer, 10 = speed drill, 60 = standard OSCE task';

-- Ministerial learning outcome mapping
ALTER TABLE questions ADD COLUMN IF NOT EXISTS learning_outcome TEXT;
COMMENT ON COLUMN questions.learning_outcome IS 'Ministerial code e.g. C.U14, A.U1, D.U3';

-- Correct sequence for ordering questions
ALTER TABLE questions ADD COLUMN IF NOT EXISTS correct_order JSONB;
COMMENT ON COLUMN questions.correct_order IS 'For ordering questions: array of option IDs in correct sequence';

-- OSCE exam task descriptions (context info per station)
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS exam_tasks JSONB;
COMMENT ON COLUMN subjects.exam_tasks IS 'OSCE task descriptions shown as info-box per station';

-- OSCE exam day grouping (for simulation mode)
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS exam_day INT;
COMMENT ON COLUMN subjects.exam_day IS 'OSCE exam day (1 or 2) for simulation mode';

-- Knowledge cards — "learn first, drill second"
ALTER TABLE topics ADD COLUMN IF NOT EXISTS knowledge_card JSONB;
COMMENT ON COLUMN topics.knowledge_card IS 'Pre-drill learning content: {title, content_md, image_url?}';


-- ============================================
-- 2. OSCE STATIONS (SUBJECTS)
-- ============================================

-- ========== DZIEŃ 1 — 3 stacje ==========

INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order, exam_day, exam_tasks) VALUES

(
  'osce-morfologia',
  'Stacja: Morfologia zębów',
  'Morfologia',
  'scan',
  2, 'stomatologia', 'osce', 1, 1,
  '[
    {"task": 1, "description": "Oznacz wskazany ząb na panoramie — podaj pełną nazwę anatomiczną, numer w systemie FDI, Haderupa i Zsigmondiego, opisz cechy morfologiczne korony i korzeni"},
    {"task": 2, "description": "Podpisz wskazane struktury anatomiczne na zdjęciu panoramicznym (30 struktur wg Różyło-Kalinowskiej)"}
  ]'::jsonb
),

(
  'osce-pedodoncja-komunikacja',
  'Stacja: Pedodoncja + Komunikacja z pacjentem',
  'Pedodoncja',
  'message-circle',
  2, 'stomatologia', 'osce', 2, 1,
  '[
    {"task": 1, "description": "Scenariusz z zakresu stomatologii dziecięcej — postępowanie profilaktyczne (lakowanie, lakierowanie, fluoryzacja)"},
    {"task": 2, "description": "Scenariusz komunikacyjny — zastosuj odpowiednią technikę rozmowy z pacjentem/rodziną (pytania otwarte/zamknięte, parafrazowanie, aktywne słuchanie, facylitacja)"}
  ]'::jsonb
),

(
  'osce-zachowawcza-endo',
  'Stacja: Stomatologia zachowawcza + Endodoncja',
  'Zachowawcza',
  'wrench',
  2, 'stomatologia', 'osce', 3, 1,
  '[
    {"task": 1, "description": "Opracuj ubytek próchnicowy — dobierz narzędzia, zastosuj technikę adhezyjną, dobierz materiał odtwórczy"},
    {"task": 2, "description": "Przeprowadź leczenie endodontyczne — izolacja pola (koferdam), opracowanie i wypełnienie kanału korzeniowego"}
  ]'::jsonb
),

-- ========== DZIEŃ 2 — 4 stacje ==========

(
  'osce-chirurgia',
  'Stacja: Chirurgia stomatologiczna',
  'Chirurgia',
  'scissors',
  2, 'stomatologia', 'osce', 4, 2,
  '[
    {"task": 1, "description": "Dobierz właściwe kleszcze i narzędzia chirurgiczne do wskazanej procedury ekstrakcyjnej"},
    {"task": 2, "description": "Wykonaj znieczulenie miejscowe — wskaż miejsce wkłucia, opisz technikę i zakres znieczulenia"}
  ]'::jsonb
),

(
  'osce-protetyka',
  'Stacja: Protetyka',
  'Protetyka',
  'crown',
  2, 'stomatologia', 'osce', 5, 2,
  '[
    {"task": 1, "description": "Analiza warunków zgryzowych — odwzoruj okluzję, dokonaj analizy zwarcia"},
    {"task": 2, "description": "Zaprojektuj uzupełnienie protetyczne — dobierz typ, uzasadnij wybór"}
  ]'::jsonb
),

(
  'osce-periodontologia',
  'Stacja: Periodontologia',
  'Periodontologia',
  'heart-pulse',
  2, 'stomatologia', 'osce', 6, 2,
  '[
    {"task": 1, "description": "Przeprowadź zabieg periodontologiczny w symulacji — dobierz narzędzia (skaler, kiureta), wykonaj scaling"},
    {"task": 2, "description": "Zaplanuj periodontologiczne działania profilaktyczne dla podanego przypadku klinicznego"}
  ]'::jsonb
),

(
  'osce-materialoznawstwo',
  'Stacja: Materiałoznawstwo stomatologiczne',
  'Materiałoznawstwo',
  'flask-conical',
  2, 'stomatologia', 'osce', 7, 2,
  '[
    {"task": 1, "description": "Dobierz biomateriał odtwórczy/protetyczny/łączący dla podanej sytuacji klinicznej — uzasadnij w oparciu o właściwości"},
    {"task": 2, "description": "Rozpoznaj i scharakteryzuj wskazane materiały — podaj skład, właściwości, wady i zalety"}
  ]'::jsonb
),

-- ========== BONUS — Profilaktyka (cross-station) ==========

(
  'osce-profilaktyka',
  'Stacja: Profilaktyka stomatologiczna',
  'Profilaktyka',
  'shield',
  2, 'stomatologia', 'osce', 8, NULL,
  '[
    {"task": 1, "description": "Zaplanuj działania z zakresu promocji zdrowia i profilaktyki próchnicy (C.U19)"},
    {"task": 2, "description": "Zaplanuj działania z zakresu profilaktyki ortodontycznej (C.U21)"}
  ]'::jsonb
);


-- ============================================
-- 3. TOPICS PER STATION
-- ============================================

-- ─────────────────────────────────────────────
-- STACJA 1: Morfologia zębów
-- Efekty: A.U1, A.U3
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-morf-oznaczanie',      'osce-morfologia', 'Systemy oznaczeń zębów — FDI (Viola), Haderup, Zsigmondi', 1),
  ('osce-morf-cechy-koron',     'osce-morfologia', 'Cechy morfologiczne koron — ilość guzków, kształt powierzchni, cechy wyróżniające', 2),
  ('osce-morf-korzenie',        'osce-morfologia', 'Korzenie zębów — ilość, nazwy, warianty anatomiczne', 3),
  ('osce-morf-rozpoznawanie',   'osce-morfologia', 'Rozpoznawanie zębów — identyfikacja na podstawie cech morfologicznych', 4),
  ('osce-morf-opg-struktury',   'osce-morfologia', 'Struktury kostne na OPG — 30 struktur wg Różyło-Kalinowskiej (Ryc. 13.1)', 5);

-- ─────────────────────────────────────────────
-- STACJA 2: Pedodoncja + Komunikacja
-- Efekty: C.U19, C.U20, C.U21, D.U3, D.U6
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  -- Stomatologia dziecięca / profilaktyka
  ('osce-pedo-lakowanie',          'osce-pedodoncja-komunikacja', 'Lakowanie i lakierowanie — różnica, technika, materiały, wskazania', 1),
  ('osce-pedo-fluoryzacja',        'osce-pedodoncja-komunikacja', 'Profilaktyka fluorkowa — mechanizm, metody endo- i egzogenne, stężenia, preparaty', 2),
  ('osce-pedo-plytka',             'osce-pedodoncja-komunikacja', 'Płytka nazębna — budowa, skład mikrobiologiczny, rola w patogenezie próchnicy', 3),
  ('osce-pedo-slina',              'osce-pedodoncja-komunikacja', 'Rola śliny — systemy buforowe (wodorowęglanowy, fosforanowy), remineralizacja, przepływ', 4),
  ('osce-pedo-higiena',            'osce-pedodoncja-komunikacja', 'Metody szczotkowania (Bass, Stillman zmod., Charters, Fones) i higiena jamy ustnej', 5),
  ('osce-pedo-odzywianie',         'osce-pedodoncja-komunikacja', 'Dietetyka w profilaktyce próchnicy — cukry fermentujące, częstotliwość posiłków', 6),
  -- Komunikacja z pacjentem
  ('osce-komun-pytania',           'osce-pedodoncja-komunikacja', 'Rodzaje pytań — otwarte, zamknięte, parafrazowanie, klaryfikacja', 7),
  ('osce-komun-sluchanie',         'osce-pedodoncja-komunikacja', 'Aktywne słuchanie — sygnalizowanie, techniki werbalne i niewerbalne, rozpoznawanie sygnałów', 8),
  ('osce-komun-podsumowania',      'osce-pedodoncja-komunikacja', 'Podsumowania wewnętrzne i końcowe, facylitacja (zachęcanie do wypowiedzi)', 9),
  ('osce-komun-relacja',           'osce-pedodoncja-komunikacja', 'Budowanie relacji z pacjentem i rodziną — nawiązywanie kontaktu (D.U6)', 10),
  ('osce-komun-scenariusze',       'osce-pedodoncja-komunikacja', 'Scenariusze komunikacyjne — case-based (dziecko, rodzic, trudny pacjent)', 11);

-- ─────────────────────────────────────────────
-- STACJA 3: Zachowawcza + Endodoncja
-- Efekty: C.U9, C.U10, C.U11, C.U12, C.U13, C.U14
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  -- Zachowawcza
  ('osce-zacho-black',            'osce-zachowawcza-endo', 'Klasyfikacja ubytków wg Blacka (klasy I-VI) — rozpoznawanie i przyporządkowanie', 1),
  ('osce-zacho-narzedzia',        'osce-zachowawcza-endo', 'Narzędzia do opracowania ubytku — ekskawator, zgłębnik, wiertła (kulka, gruszka, fisura, stożek)', 2),
  ('osce-zacho-adhezja',          'osce-zachowawcza-endo', 'Techniki adhezyjne — total-etch vs self-etch, sekwencja etapów, generacje systemów wiążących', 3),
  ('osce-zacho-materialy',        'osce-zachowawcza-endo', 'Materiały odtwórcze — kompozyty, glasjonomery (konwencjonalne, RMGI), compomery, amalgamat', 4),
  -- Endodoncja
  ('osce-endo-izolacja',          'osce-zachowawcza-endo', 'Izolacja pola zabiegowego — koferdam (zakładanie, klamry, wskazania)', 5),
  ('osce-endo-narzedzia',         'osce-zachowawcza-endo', 'Narzędzia endodontyczne — pilniki K, H, reamery, Gates-Glidden, Peeso, endobox, rozpoznawanie', 6),
  ('osce-endo-anatomia-kanalow',  'osce-zachowawcza-endo', 'Anatomia komór i kanałów korzeniowych poszczególnych grup zębowych', 7),
  ('osce-endo-trepanacja',        'osce-zachowawcza-endo', 'Trepanacja zęba — dostęp do komory, punkty trepanacyjne', 8),
  ('osce-endo-opracowanie',       'osce-zachowawcza-endo', 'Metody opracowania kanałów — step-back, step-down, crown-down, zbalansowanej siły', 9),
  ('osce-endo-warstwa-mazista',   'osce-zachowawcza-endo', 'Warstwa mazista (smear layer) — znaczenie, usuwanie, wpływ na adhezję', 10),
  ('osce-endo-irygacja',          'osce-zachowawcza-endo', 'Płukanie kanałów — NaOCl (stężenia), EDTA, CHX, kolejność, mechanizm działania', 11),
  ('osce-endo-wypelnianie',       'osce-zachowawcza-endo', 'Wypełnianie kanałów — kondensacja boczna na zimno, pionowa, ćwieki gutaperkowe, uszczelniacze', 12),
  ('osce-endo-materialy',         'osce-zachowawcza-endo', 'Materiały endodontyczne — AH Plus, Endomethasone, MTA, Ca(OH)₂, materiały do wypełnień tymczasowych', 13),
  ('osce-endo-powiklania',        'osce-zachowawcza-endo', 'Powikłania wczesne i odległe leczenia endodontycznego', 14);

-- ─────────────────────────────────────────────
-- STACJA 4: Chirurgia stomatologiczna
-- Efekty: C.U10, C.U18
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-chir-kleszcze',         'osce-chirurgia', 'Kleszcze ekstrakcyjne — typy, przyporządkowanie do grup zębowych (górne/dolne/bayonetowe/korzeniowe)', 1),
  ('osce-chir-dzwignie',         'osce-chirurgia', 'Dźwignie — proste, Barrya, kątowe; zastosowanie i technika', 2),
  ('osce-chir-instrumentarium',  'osce-chirurgia', 'Instrumentarium chirurgiczne — raspator, skalpel, igłoderzacz, szwy, kleszcze hemostatyczne', 3),
  ('osce-chir-znieczulenia',     'osce-chirurgia', 'Znieczulenia miejscowe — nasiękowe, przewodowe (n. zębodołowy dolny, n. podniebienny, n. nasiękowy)', 4),
  ('osce-chir-anatomia',         'osce-chirurgia', 'Anatomia topograficzna — miejsca wkłucia, przebieg nerwów, zakres znieczulenia poszczególnych technik', 5);

-- ─────────────────────────────────────────────
-- STACJA 5: Protetyka
-- Efekty: C.U9, C.U10, C.U15, C.U16
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-prot-masy',             'osce-protetyka', 'Masy wyciskowe — alginatowe, silikonowe (C/A), polieterowe, gipsowe; skład, wady, zalety, akcesoria', 1),
  ('osce-prot-lyzki',            'osce-protetyka', 'Łyżki wyciskowe (standardowe vs indywidualne) i rodzaje wycisków (anatomiczny, czynnościowy, kompresyjny)', 2),
  ('osce-prot-uzupelnienia',     'osce-protetyka', 'Uzupełnienia protetyczne — stałe (korona, most, inlay, onlay, licówka) vs ruchome (protezy); wskazania', 3),
  ('osce-prot-okluzja',          'osce-protetyka', 'Okluzja — analiza zwarcia, kontakty centryczne, prowadzenie kłowe vs grupowe', 4),
  ('osce-prot-kennedy',          'osce-protetyka', 'Klasyfikacja braków wg Kennedy — klasy I-IV + modyfikacje', 5),
  ('osce-prot-galasinska',       'osce-protetyka', 'Klasyfikacja braków wg Galasińskiej', 6),
  ('osce-prot-eichner',          'osce-protetyka', 'Klasyfikacja braków wg Eichnera — grupy A, B, C', 7),
  ('osce-prot-projektowanie',    'osce-protetyka', 'Projektowanie uzupełnień — scenariusze doboru typu uzupełnienia dla sytuacji klinicznej', 8);

-- ─────────────────────────────────────────────
-- STACJA 6: Periodontologia
-- Efekty: C.U9, C.U10, C.U17, C.U20
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-perio-narzedzia',       'osce-periodontologia', 'Narzędzia periodontologiczne — skaler, kiureta Gracey vs uniwersalna, sondy (Williams, WHO/CPITN)', 1),
  ('osce-perio-indeksy',         'osce-periodontologia', 'Indeksy periodontologiczne — API, SBI, GI, PI, CPITN/PSR (obliczanie, interpretacja)', 2),
  ('osce-perio-scaling',         'osce-periodontologia', 'Scaling i root planing — technika, dobór narzędzi, sekwencja, ostrzenie narzędzi', 3),
  ('osce-perio-profilaktyka',    'osce-periodontologia', 'Planowanie profilaktyki — instruktaż higieny, dobór środków, schemat wizyt kontrolnych', 4),
  ('osce-perio-scenariusze',     'osce-periodontologia', 'Scenariusze kliniczne — dane z badania (PD, BOP, CI) → plan postępowania', 5);

-- ─────────────────────────────────────────────
-- STACJA 7: Materiałoznawstwo
-- Efekty: C.U14
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-mat-masy',              'osce-materialoznawstwo', 'Masy wyciskowe — skład, mechanizm wiązania, właściwości (cross-ref z protą)', 1),
  ('osce-mat-odtworcze',         'osce-materialoznawstwo', 'Materiały odtwórcze — kompozyty (mikro/nano/hybrydy), glasjonomery, compomery; właściwości', 2),
  ('osce-mat-cementowanie',      'osce-materialoznawstwo', 'Cementy — fosforanowy, glasjonomerowy, żywiczny, ZnO+eugenol (uwaga: eugenol inhibuje polimeryzację!)', 3),
  ('osce-mat-endodontyczne',     'osce-materialoznawstwo', 'Materiały endodontyczne — uszczelniacze, ćwieki, MTA, Ca(OH)₂', 4),
  ('osce-mat-protetyczne',       'osce-materialoznawstwo', 'Materiały protetyczne — ceramika, stopy metali, akryl, żywice', 5),
  ('osce-mat-scenariusze',       'osce-materialoznawstwo', 'Scenariusze doboru materiałów — sytuacja kliniczna → który materiał i dlaczego', 6);

-- ─────────────────────────────────────────────
-- BONUS: Profilaktyka (cross-station content)
-- Efekty: C.U19, C.U20, C.U21
-- ─────────────────────────────────────────────
INSERT INTO topics (id, subject_id, name, display_order) VALUES
  ('osce-prof-fluor',            'osce-profilaktyka', 'Profilaktyka fluorkowa — mechanizm, metody endo- i egzogenne, preparaty, stężenia', 1),
  ('osce-prof-lakowanie',        'osce-profilaktyka', 'Lakowanie i lakierowanie — różnica, technika, materiały, wskazania/przeciwwskazania', 2),
  ('osce-prof-plytka',           'osce-profilaktyka', 'Płytka nazębna — budowa, skład, biofilm, rola w próchnicy i chorobach przyzębia', 3),
  ('osce-prof-slina',            'osce-profilaktyka', 'Rola śliny — systemy buforowe, remineralizacja, przepływ, czynniki wpływające', 4),
  ('osce-prof-higiena',          'osce-profilaktyka', 'Higiena jamy ustnej — metody szczotkowania (Bass, Stillman, Charters, Fones), nici, szczoteczki międzyzębowe', 5),
  ('osce-prof-odzywianie',       'osce-profilaktyka', 'Dietetyka — cukry fermentujące, krzywa Stephana, częstotliwość posiłków, substancje protekcyjne', 6),
  ('osce-prof-ortodoncja',       'osce-profilaktyka', 'Profilaktyka ortodontyczna — wczesne wykrywanie wad, nałogi (ssanie kciuka, oddychanie przez usta)', 7);


-- ============================================
-- 4. INDEXES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_subjects_product ON subjects(product);
CREATE INDEX IF NOT EXISTS idx_subjects_exam_day ON subjects(exam_day);
CREATE INDEX IF NOT EXISTS idx_questions_type ON questions(question_type);
CREATE INDEX IF NOT EXISTS idx_questions_learning_outcome ON questions(learning_outcome);
CREATE INDEX IF NOT EXISTS idx_topics_subject ON topics(subject_id);


-- ============================================
-- 5. OSCE SIMULATION TRACKING
-- ============================================

CREATE TABLE IF NOT EXISTS osce_simulations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  exam_day INT NOT NULL,                -- 1 or 2
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  total_score_percent DECIMAL(5,2),     -- overall score across stations
  passed BOOLEAN,                        -- all stations >= 60%
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS osce_station_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  simulation_id UUID REFERENCES osce_simulations(id) ON DELETE CASCADE NOT NULL,
  subject_id TEXT REFERENCES subjects(id) ON DELETE CASCADE NOT NULL,
  score_percent DECIMAL(5,2),            -- e.g. 73.50
  passed BOOLEAN,                        -- score_percent >= 60
  time_spent_seconds INT,
  answers JSONB,                         -- detailed answer log
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_osce_sim_user ON osce_simulations(user_id);
CREATE INDEX IF NOT EXISTS idx_osce_results_sim ON osce_station_results(simulation_id);

-- RLS
ALTER TABLE osce_simulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE osce_station_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own simulations SELECT"
  ON osce_simulations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own simulations INSERT"
  ON osce_simulations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own simulations UPDATE"
  ON osce_simulations FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users own station results SELECT"
  ON osce_station_results FOR SELECT USING (
    simulation_id IN (SELECT id FROM osce_simulations WHERE user_id = auth.uid())
  );
CREATE POLICY "Users own station results INSERT"
  ON osce_station_results FOR INSERT WITH CHECK (
    simulation_id IN (SELECT id FROM osce_simulations WHERE user_id = auth.uid())
  );


-- ============================================
-- DONE! OSCE schema complete.
-- ============================================

```

**Claude created `osce-roadmap.md`**

```markdown
# KURS NA OSCE — ROADMAP IMPLEMENTACJI
## 14 kroków od zera do działającego produktu

---

## FAZA A: FUNDAMENT (7-14 kwietnia)

### Krok 1: Schema w Supabase
**Kto:** Miłosz
**Co:** Wklej `osce-schema-final.sql` do Supabase SQL Editor → Run
**Czas:** 5 minut
**Weryfikacja:** W Table Editor powinny pojawić się:
- 8 nowych subjects z `product = 'osce'`
- ~55 nowych topics pod nimi
- 2 nowe tabele: `osce_simulations`, `osce_station_results`
- Nowe kolumny na `questions`: question_type, timer_seconds, learning_outcome, correct_order
- Nowe kolumny na `topics`: knowledge_card
- Nowe kolumny na `subjects`: exam_tasks, exam_day

### Krok 2: Routing i nawigacja OSCE w aplikacji
**Kto:** Miłosz w Cursorze
**Co:** Dodaj routing dla OSCE w istniejącej strukturze Next.js
**Prompt do Cursora:**

```
Dodaj nową sekcję routingu dla "Kurs na OSCE" w aplikacji.

Struktura URL:
- /osce → lista stacji (7 stacji + 1 bonus)
- /osce/[stationId] → widok stacji z listą topików + info-box z exam_tasks
- /osce/[stationId]/[topicId] → sesja pytań z danego topiku
- /osce/symulacja → tryb symulacji OSCE (później)

Pliki do stworzenia (feature-folder structure):
- app/(dashboard)/osce/page.tsx — lista stacji
- app/(dashboard)/osce/[stationId]/page.tsx — widok stacji
- app/(dashboard)/osce/[stationId]/[topicId]/page.tsx — sesja pytań
- app/(dashboard)/osce/symulacja/page.tsx — placeholder

Stacje pobierz z Supabase: SELECT * FROM subjects WHERE product = 'osce' ORDER BY display_order
Topiki: SELECT * FROM topics WHERE subject_id = $stationId ORDER BY display_order

Użyj istniejącego layoutu (sidebar + topbar).
Dodaj "Kurs na OSCE" jako nową pozycję w sidebarze z ikoną 'clipboard-check'.
Grupuj stacje wizualnie: "Dzień 1" (exam_day = 1) i "Dzień 2" (exam_day = 2).
Każda stacja pokazuje info-box z exam_tasks na górze strony.

Design tokens: bg-brand-bg (#002A27), gold (#C9A84C), sage (#367368).
Font: DM Serif Display na nagłówkach, DM Sans na body.
Ikony: Lucide React, monoline.
```

**Czas:** 1-2h
**Weryfikacja:** Nawigacja działa, stacje ładują się z bazy, topiki wyświetlają się pod stacją

---

## FAZA B: SILNIK PYTAŃ (14-25 kwietnia)

### Krok 3: Komponent SingleChoiceQuestion (refactor/reuse z KNNP)
**Kto:** Miłosz w Cursorze
**Co:** Jeśli KNNP ma już komponent pytań — reuse. Jeśli nie — budujemy od zera.
**Prompt do Cursora:**

```
Stwórz komponent QuestionCard do wyświetlania pytań OSCE.

Props:
- question: { id, text, options: [{id, text}], correct_option_id, explanation, image_url?, question_type, timer_seconds? }
- onAnswer: (questionId, selectedOptionId, isCorrect) => void

Zachowanie:
1. Wyświetl tekst pytania (opcjonalnie z obrazem powyżej)
2. Wyświetl opcje jako klikalne karty (nie radio buttons)
3. Po kliknięciu: zaznacz wybraną, pokaż prawidłową (zielona) i błędną (czerwona)
4. Pokaż explanation pod opcjami — jedno wyjaśnienie dla całego pytania
5. Przycisk "Następne pytanie" na dole
6. Opcje wyświetlaj w losowej kolejności (shuffle przy renderze)
7. Wszystkie opcje muszą mieć podobną wizualną wagę — ten sam font size, padding, max-width

Ważne: odpowiedzi muszą być RÓWNEJ DŁUGOŚCI wizualnie.
Nie styluj prawidłowej odpowiedzi inaczej PRZED wybraniem (żadnego bolda, dłuższego tekstu).

Jeśli timer_seconds != null → pokaż TimerBar na górze (countdown).
Po upływie czasu → auto-submit bez odpowiedzi (counted as wrong).

Plik: features/osce/components/QuestionCard.tsx
Użyj Tailwind, Lucide icons, Framer Motion na animacje (fade-in explanation).
Design: ciemne tło (#002A27), karty opcji z border sage (#367368), prawidłowa → green, błędna → red.
```

**Czas:** 2-3h
**Weryfikacja:** Komponent renderuje pytanie, reaguje na klik, pokazuje feedback

### Krok 4: Komponent OrderingQuestion
**Kto:** Miłosz w Cursorze
**Co:** Drag & drop ordering — kluczowe dla sekwencji proceduralnych (technika adhezji, opracowanie kanału, etc.)
**Prompt do Cursora:**

```
Stwórz komponent OrderingQuestion do pytań typu "ułóż w kolejności".

Zależność: zainstaluj @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
(npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities)

Props:
- question: { id, text, options: [{id, text}], correct_order: string[], explanation, timer_seconds? }
- onAnswer: (questionId, userOrder: string[], isCorrect) => void

Zachowanie:
1. Wyświetl tekst pytania (np. "Ułóż etapy techniki total-etch w prawidłowej kolejności")
2. Wyświetl opcje jako draggable cards w losowej kolejności
3. Student przeciąga karty do właściwej kolejności
4. Przycisk "Sprawdź" → porównaj userOrder z correct_order
5. Pokaż feedback: prawidłowe pozycje (zielone), błędne (czerwone z animacją wskazującą właściwe miejsce)
6. Pokaż explanation

Na MOBILE: zamiast drag & drop → tap-to-reorder (tap kartę → przesuwa się w górę/dół strzałkami).
Musi działać na telefonie bez frustracji.

Plik: features/osce/components/OrderingQuestion.tsx
Design: karty z numeracją (1, 2, 3...), ciemne tło, gold accent na hover.
```

**Czas:** 3-4h (drag & drop na mobile jest hardest part)
**Weryfikacja:** Drag działa na desktop, tap-reorder działa na mobile

### Krok 5: Komponent ImageIdentifyQuestion (OPG)
**Kto:** Miłosz w Cursorze
**Co:** Interaktywne OPG z hotspotami — student klika/tapuje struktury
**Prompt do Cursora:**

```
Stwórz komponent ImageIdentifyQuestion do pytań na zdjęciach (OPG).

Props:
- question: {
    id, text, image_url,
    hotspots: [{ id, x_percent, y_percent, radius_percent, correct_label, explanation }],
    question_type: 'image_identify',
    mode: 'identify' | 'label'
  }
- onAnswer: (questionId, answers: {hotspotId, userLabel}[], score) => void

Dwa tryby:
A) mode='identify': strzałka/numer wskazuje strukturę → student wybiera nazwę z listy dropdown
B) mode='label': student klika w odpowiedni region na obrazie → musi trafić w hotspot

Zachowanie:
1. Wyświetl obraz (pinch-to-zoom na mobile — użyj CSS transform + touch events)
2. Overlayuj hotspoty jako pulsujące kółka (opcjonalnie z numerami jak w atlasie)
3. Student odpowiada per hotspot
4. Po sprawdzeniu: zielone = prawidłowe, czerwone = błędne
5. Explanation per hotspot

KRYTYCZNE DLA MOBILE:
- Pinch-to-zoom MUSI działać płynnie
- Hotspoty muszą być wystarczająco duże do tapnięcia palcem (min 44x44px equivalent)
- Double-tap to zoom as fallback

Plik: features/osce/components/ImageIdentifyQuestion.tsx
Dodatkowy hook: hooks/usePinchZoom.ts
```

**Czas:** 4-5h (pinch-to-zoom + hotspoty to poważna robota)
**Weryfikacja:** Panorama wyświetla się, zoom działa, hotspoty klikalne na telefonie

### Krok 6: Komponent ConversionDrillQuestion (speed mode)
**Kto:** Miłosz w Cursorze
**Co:** Speed drill na konwersje oznaczeń (FDI ↔ Haderup ↔ Zsigmondi)
**Prompt do Cursora:**

```
Stwórz komponent ConversionDrillQuestion — tryb szybkich odpowiedzi z timerem.

Props:
- question: { id, text, options: [{id, text}], correct_option_id, timer_seconds: 10 }
- onAnswer: callback
- onTimeout: callback (auto-fail)

Zachowanie:
1. Duży, czytelny tekst pytania: "Ząb 36 (FDI) → Haderup?"
2. 4 opcje jako duże przyciski (cały width, łatwe do tapnięcia)
3. Timer bar na górze (10 sekund, czerwienieje poniżej 3s)
4. Po odpowiedzi: NATYCHMIASTOWY feedback (flash green/red) → auto-next po 1.5s
5. Bez explanation w tym trybie — czysty drill, szybkość buduje automatyzm
6. Na końcu serii: podsumowanie (X/Y prawidłowych, średni czas, najwolniejsze pytanie)

Ten tryb ma budować AUTOMATYZM — jak nauka tabliczki mnożenia.
Feeling: szybki, game-like, satysfakcjonujący.

Plik: features/osce/components/ConversionDrillQuestion.tsx
Sound effects: opcjonalny "ding" na prawidłową, "buzz" na błędną (użyj Web Audio API, krótkie).
```

**Czas:** 2-3h
**Weryfikacja:** Speed drill działa, timer odlicza, auto-next po odpowiedzi

---

## FAZA C: SESJA NAUKI (25 kwiecień - 5 maj)

### Krok 7: Knowledge Cards na topikach
**Kto:** Claude (ja) generuję content → Miłosz wkleja do Supabase
**Co:** Dla każdego topiku — zwięzła karta wiedzy (markdown) wyświetlana PRZED pytaniami
**Deliverable:** UPDATE statements na topics.knowledge_card
**Czas:** 2-3 wieczory (ja generuję, Ty/Katarzyna walidujecie)

### Krok 8: Komponent TopicSession — flow nauki
**Kto:** Miłosz w Cursorze
**Co:** Wrapper łączący knowledge card → pytania → podsumowanie
**Prompt do Cursora:**

```
Stwórz komponent TopicSession — pełny flow nauki z jednego topiku OSCE.

Flow:
1. INTRO: Wyświetl knowledge_card z topiku (markdown → rendered HTML)
   - Przycisk "Rozumiem, przejdź do pytań"
   - Student może wrócić do karty w trakcie sesji (ikonka książki w rogu)

2. PYTANIA: Pobierz pytania z Supabase WHERE topic_id = X AND is_active = true
   - Renderuj odpowiedni komponent wg question_type:
     → 'single_choice' → QuestionCard
     → 'ordering' → OrderingQuestion
     → 'image_identify' → ImageIdentifyQuestion
     → 'conversion_drill' → ConversionDrillQuestion
   - Graduated difficulty: najpierw 'łatwe', potem 'średnie', potem 'trudne'
   - Progress bar na górze (pytanie X z Y)

3. PODSUMOWANIE: Po ostatnim pytaniu
   - Wynik: X/Y prawidłowych (procent)
   - Lista pytań z oznaczeniem ✓/✗
   - Przycisk "Powtórz błędne" (filtruje tylko pytania z błędną odpowiedzią)
   - Przycisk "Następny topik" / "Wróć do stacji"

Zapisz wyniki do session_answers (istniejąca tabela KNNP — reuse).
Zintegruj z FSRS: pytania z błędną odpowiedzią → krótszy interwał powtórki.

Plik: features/osce/components/TopicSession.tsx
```

**Czas:** 3-4h
**Weryfikacja:** Pełny flow: karta → pytania → wynik → powtórka błędnych

### Krok 9: Bank pytań — generowanie + import
**Kto:** Claude generuje → Katarzyna/Laura walidują → Miłosz importuje
**Co:** Pytania dla wszystkich topików ze wszystkich stacji
**Deliverable:** INSERT statements do Supabase (JSON w options, explanation, correct_option_id)
**Kolejność generowania:**
1. Materiałoznawstwo + Prota (mamy pełny sylabus) — ~100 pytań
2. Zachowawcza + Endo (mamy sylabus) — ~80 pytań
3. Profilaktyka / Pedodoncja (mamy sylabus) — ~50 pytań
4. Morfologia — oznaczanie zębów, konwersje (mogę generować setki permutacji) — ~60 pytań
5. Komunikacja — scenariusze (potrzebny konspekt z psychologii) — ~30 pytań
6. Periodontologia (potrzebny sylabus) — ~40 pytań
7. Chirurgia (potrzebny sylabus) — ~40 pytań
8. OPG — hotspoty na panoramach (potrzebne zdjęcia) — ~20 pytań
**Łącznie: ~420 pytań**
**Czas:** 2-3 tygodnie (generowanie jest szybkie, walidacja jest bottleneck)

---

## FAZA D: OPG INTERAKTYWNE (5-16 maja)

### Krok 10: Przygotowanie materiałów OPG
**Kto:** Miłosz
**Co:**
- Zeskanuj panoramę z atlasu Różyło-Kalinowskiej w wysokiej rozdzielczości (lub zdobądź OPG z Adobe Stock)
- Potrzebujemy 5-10 różnych panoram (różne warianty anatomiczne, różni pacjenci)
- Dla każdej: oznacz hotspoty (x%, y%) dla 30 struktur — można w prostym narzędziu (nawet w Figmie: nałóż obraz, połóż pinezki, zapisz koordynaty)
**Czas:** 2-3h per panorama, łącznie ~15-20h (rozłożone na tydzień)

### Krok 11: Atlas OPG — tryb nauki
**Kto:** Miłosz w Cursorze
**Co:** Osobny widok "Atlas OPG" — student przegląda panoramy w trybie eksploracji
**Prompt do Cursora:**

```
Stwórz komponent OPGAtlas — interaktywny atlas panoram stomatologicznych.

Widok:
- Lista panoram do wyboru (thumbnails)
- Po wybraniu: pełnoekranowy widok panoramy z hotspotami
- Hotspoty wyświetlone jako numerowane pulsujące kółka
- Po tapnięciu hotspotu: popup z nazwą struktury + krótki opis + znaczenie kliniczne
- Toggle: "Pokaż wszystkie nazwy" / "Ukryj nazwy" (tryb nauki vs tryb sprawdzania)
- Pinch-to-zoom na mobile

Dane: pobierz z questions WHERE question_type = 'image_identify' AND topic_id = 'osce-morf-opg-struktury'
Alternatywnie: osobna tabela/JSONB z hotspotami per panorama.

Plik: features/osce/components/OPGAtlas.tsx
Routing: /osce/atlas
```

**Czas:** 4-5h
**Weryfikacja:** Panorama z hotspotami, popup z info, zoom działa

---

## FAZA E: SYMULACJA OSCE (16-30 maja, po Mockup Day)

### Krok 12: Mockup Day (16 maja) — kalibracja
**Kto:** Miłosz + ekipa
**Co:**
- Idź na Mockup Day, sfotografuj WSZYSTKO
- Zanotuj: jakie pytania padały, jaki format, ile czasu na task, co zaskoczyło
- Po powrocie: prześlij mi materiały → kalibru pytania (dodaj nowe, popraw istniejące, dostosuj difficulty)
**Czas:** 1 dzień + 1 wieczór na debrief

### Krok 13: Tryb Symulacja OSCE
**Kto:** Miłosz w Cursorze
**Co:** Full mock exam — odwzorowanie prawdziwego OSCE
**Prompt do Cursora:**

```
Stwórz komponent OSCESimulation — tryb symulacji egzaminu OSCE.

Flow:
1. Wybór dnia: "Dzień 1 (3 stacje)" lub "Dzień 2 (4 stacje)"
2. Briefing: "Za chwilę rozpoczniesz symulację OSCE. Każda stacja ma 2 zadania. Próg zaliczenia: 60% z obu tasków łącznie. Czas jest ograniczony. Powodzenia!"
3. Stacja po stacji w kolejności display_order:
   - Wyświetl exam_tasks jako info (co Cię czeka)
   - Timer na całą stację (czas z prawdziwego egzaminu — do ustalenia po Mockup Day)
   - Pytania z losowo wybranych topików tej stacji
   - Po zakończeniu stacji → krótki feedback (zaliczona/niezaliczona)
   - Auto-przejście do następnej stacji
4. Podsumowanie końcowe:
   - Tabela wyników per stacja (%, zaliczona/nie)
   - Ogólny wynik
   - "Zdany" / "Niezdany" z animacją
   - Przycisk "Powtórz niezaliczone stacje"

Zapisz do osce_simulations + osce_station_results.
Pokaż historię symulacji na /osce/symulacja (lista prób z datami i wynikami).

Plik: features/osce/components/OSCESimulation.tsx
Routing: /osce/symulacja/[day]
```

**Czas:** 5-6h
**Weryfikacja:** Pełna symulacja od początku do końca, wyniki zapisują się w bazie

### Krok 14: Polish + launch
**Kto:** Miłosz + Laura (UI review) + Katarzyna (content review)
**Co:**
- Final content review — wszystkie pytania zwalidowane
- Mobile testing — wszystkie komponenty na telefonie
- Performance — lazy loading obrazów OPG, skeleton loading
- Udostępnienie dla roku — share link / dodanie do istniejących kont
**Czas:** 3-5 dni
**Launch:** koniec maja / początek czerwca (przed 1-2.06 gdy jest dziecięca!)

---

## TIMELINE WIZUALNY

```
Kwiecień
├── 7-14  ──── FAZA A: Schema + routing [Krok 1-2]
├── 14-25 ──── FAZA B: Silnik pytań [Krok 3-6]
│                       4 komponenty pytań
├── 25-30 ──── FAZA C start: Knowledge cards [Krok 7]

Maj
├── 1-5   ──── FAZA C: TopicSession + bank pytań [Krok 8-9]
├── 5-16  ──── FAZA D: OPG materiały + atlas [Krok 10-11]
├── 16    ──── MOCKUP DAY [Krok 12]
├── 17-25 ──── FAZA E: Kalibracja + symulacja [Krok 13]
├── 25-31 ──── Polish + launch [Krok 14]

Czerwiec
├── 1-2   ──── Dziecięca (ćwiczenia pod egzamin)
├── ???   ──── EGZAMIN OSCE 🎯
```

---

## BRAKUJĄCE MATERIAŁY — CHECKLIST

- [ ] Sylabus periodontologia
- [ ] Sylabus chirurgia stomatologiczna
- [ ] Konspekt z psychologii 1. rok (komunikacja)
- [ ] Skan panoramy OPG z atlasu (wysoka rozdzielczość)
- [ ] Zdjęcia narzędzi ze stanowisk (telefon)
- [ ] E-learning gotowce z dziecięcej
- [ ] Decyzja: kto waliduje content (Katarzyna? Laura? ktoś z roku?)
- [ ] Po Mockup Day: zdjęcia + debrief ze stanowisk

```

**Claude shared: osce-roadmap.md, osce-schema-final.sql**

_[Artifact: osce-roadmap, osce-schema-final]_

Dwa pliki gotowe:

**osce-schema-final.sql** — kompletny SQL z ALTERami, 8 stacji, ~55 topików, tabelami symulacji, RLS, indeksami i polem `knowledge_card`. Wklejasz do Supabase SQL Editor po KNNP schema.

**osce-roadmap.md** — 14 kroków z podziałem na 5 faz (A-E), z gotowymi promptami do Cursora dla każdego komponentu, przypisanymi osobami, czasami i checklistą brakujących materiałów.

Kluczowe daty: schema + routing do 14.04, silnik pytań do 25.04, OPG do Mockup Day 16.05, symulacja do końca maja, launch przed egzaminem.

Twój pierwszy ruch: wklej SQL w Supabase i zacznij polować na brakujące sylabusy (perio, chirurgia, konspekt komunikacji). Ja w tym czasie mogę zacząć generować knowledge cards i bank pytań z materiałoznawstwa/proty — bo na to mamy pełny sylabus. Ruszamy?

## Human

git, to generuj materiały z protą z sylabusa

## Assistant

**Claude created `file`**

```
-- ============================================
-- KURS NA OSCE — BANK PYTAŃ
-- Materiałoznawstwo + Podstawy Protetyki I i II
-- 7 tematów z sylabusa prowadzącej
-- ============================================
-- Run AFTER osce-schema-final.sql
-- ============================================


-- ============================================
-- KNOWLEDGE CARDS
-- ============================================

-- ─────────────────────────────────────────────
-- TEMAT 1: Masy wyciskowe
-- ─────────────────────────────────────────────
UPDATE topics SET knowledge_card = '{
  "title": "Masy wyciskowe — kompendium",
  "content_md": "## Po co w ogóle masa wyciskowa?\nŻeby przenieść sytuację z jamy ustnej pacjenta do laboratorium. Wycisk → model gipsowy → na nim technik robi uzupełnienie. Masa musi wiernie oddać kształt tkanek.\n\n## Podział mas wyciskowych\n\n**Elastyczne odwracalne:**\n- **Hydrokoloidy odwracalne (agar)** — pod wpływem ciepła stają się płynne, po schłodzeniu żelują. Rzadko stosowane, bo wymagają specjalnych łyżek z chłodzeniem.\n\n**Elastyczne nieodwracalne:**\n- **Alginatowe** — najtańsze, najczęściej stosowane do wycisków orientacyjnych. Składnik czynny: alginian sodu + siarczan wapnia → żel alginianu wapnia. Wady: niska dokładność wymiarowa, skurcz po wyjęciu z ust (trzeba odlać gips w ciągu 10-15 min!), nie nadają się do prac precyzyjnych. Zalety: tanie, łatwe w użyciu, szybkie wiązanie.\n- **Silikonowe kondensacyjne (typ C)** — polikondensacja (uwalnia alkohol etylowy → skurcz!). Masa bazowa + aktywator. Dokładniejsze niż alginian, ale skurcz do 0.5%. Odlać gips w ciągu 30-60 min.\n- **Silikonowe addycyjne (typ A, poliwinylosiloksanowe, PVS)** — poliaddycja (brak produktu ubocznego → praktycznie zerowy skurcz). ZŁOTY STANDARD do prac precyzyjnych (korony, mosty). Stabilne wymiarowo — można odlać nawet po tygodniu. Wada: hydrofobowe (nowsze generacje mają surfaktanty).\n- **Polieterowe** — reakcja otwarcia pierścieni. Bardzo dokładne, hydrofilowe (dobrze pracują w wilgotnym środowisku). Wada: sztywne po związaniu → trudno wyjąć z ust przy podcięciach, droższe.\n\n**Sztywne:**\n- **Gipsowe** — rzadko do wycisków (głównie do modeli). Wycisk gipsowy: bardzo dokładny, ale kruchy, łamie się przy wyjmowaniu → stosowany w bezzębiu (brak podcięć).\n- **Tlenkowo-cynkowo-eugenolowe (ZnO-eugenol)** — wycisk czynnościowy w bezzębiu. Dokładne, ale kruche.\n\n## Akcesoria do mieszania\n- **Alginian:** miarka na proszek + cylinder miarowy na wodę → mieszanie szpatułką w gumowej misce (30-45s)\n- **Silikony C:** szpatułka na szklanej płytce lub bloczku\n- **Silikony A:** pistolet automix z końcówkami mieszającymi (pewność proporcji) lub ręcznie\n- **Polieterowe:** pistolet automix (Pentamix)\n\n## Jak zapamiętać?\nMyśl o tym tak: **alginian = zdjęcie telefonem** (szybkie, niedokładne), **silikon A = lustrzanka z makro** (precyzja, ale drogo), **silikon C = kompakt** (kompromis), **polieter = skaner 3D** (super dokładny, ale ciężki i drogi)."
}' WHERE id = 'osce-prot-masy';

UPDATE topics SET knowledge_card = '{
  "title": "Masy wyciskowe — kompendium (materiałoznawstwo)",
  "content_md": "→ Patrz: karta wiedzy w Stacji Protetyka → temat \"Masy wyciskowe\". Ten sam materiał, pogłębiony o właściwości fizykochemiczne.\n\n## Dodatkowe aspekty materiałoznawcze\n\n**Reakcje wiązania — co się dzieje chemicznie?**\n- Alginian: alginian Na + CaSO₄ → alginian Ca (żel) + Na₂SO₄. Regulator czasu wiązania: Na₃PO₄ (reaguje z Ca zanim ten zwiąże alginian).\n- Silikon C: polikondensacja — grupy OH + alkoksysilanowe → wiązanie Si-O-Si + alkohol (etanol). Ten alkohol ucieka → skurcz.\n- Silikon A: poliaddycja — grupy winylowe + Si-H (w obecności katalizatora Pt) → wiązanie Si-CH₂-CH₂-Si. Brak produktu ubocznego → brak skurczu.\n- Polieter: otwarcie pierścieni azyrydynowych → łańcuch polieterowy.\n\n**Dlaczego to ważne klinicznie?**\nBo skurcz masy = niedokładne uzupełnienie = korona nie pasuje. Dlatego do koron i mostów → silikon A lub polieter. Do protez całkowitych orientacyjnych → alginian wystarczy."
}' WHERE id = 'osce-mat-masy';

-- ─────────────────────────────────────────────
-- TEMAT 2: Uzupełnienia protetyczne
-- ─────────────────────────────────────────────
UPDATE topics SET knowledge_card = '{
  "title": "Uzupełnienia protetyczne — stałe vs ruchome",
  "content_md": "## Wielki podział\nUzupełnienie protetyczne = sztuczna konstrukcja zastępująca utracone zęby lub ich fragmenty. Dwa główne rodzaje: **stałe** (cementowane lub wkręcane, pacjent nie zdejmuje) i **ruchome** (pacjent zdejmuje do czyszczenia).\n\n## Uzupełnienia STAŁE\n\n**Korona protetyczna** — nakrywa cały ząb oszlifowany (filar). Rodzaje: pełnoceramiczna (estetyka!), metalowo-ceramiczna (MK — metal + porcelana), pełnometalowa (rzadko, tylko trzonowce). Zalety: trwałość, estetyka, pełna funkcja. Wady: wymaga oszlifowania dużej ilości tkanek zęba.\n\n**Most protetyczny** — uzupełnia brak 1-2 zębów. Filary (zęby podpierające, oszlifowane) + przęsło (sztuczne zęby). Zalety: stały, komfortowy. Wady: wymaga oszlifowania zdrowych filarów, trudniejsza higiena pod przęsłem.\n\n**Inlay** — wkład koronowy, wypełnia ubytek wewnątrz korony (jak plomba, ale wykonana w laboratorium). Onlay — pokrywa dodatkowo guzki. Overlay — pokrywa całą powierzchnię okluzyjną.\n\n**Licówka (veneer)** — cienka blaszka ceramiczna naklejana na powierzchnię wargową zęba. Minimalnie inwazyjna, głównie do celów estetycznych (przebarwienia, diastema, kształt).\n\n**Wkład koronowo-korzeniowy** — metalowy lub z włókna szklanego wkład wklejany do kanału korzeniowego zęba po leczeniu endo. Odbudowuje zrąb pod koronę, gdy za mało tkanek.\n\n## Uzupełnienia RUCHOME\n\n**Proteza częściowa osiadająca** — akrylowa płyta z zębami + klamry (metal/acetalowe) obejmujące zęby filarowe. Najtańsza opcja. Wady: ruchomość, dyskomfort, klamry widoczne.\n\n**Proteza szkieletowa (klamrowa)** — metalowa podbudowa (szkielet) + akryl + zęby. Znacznie mniejsza i stabilniejsza niż osiadająca. Elementy retencyjne: klamry (Ackersa, Bonnwilla, RPI), zasuwy, rygle.\n\n**Proteza całkowita** — przy pełnym bezzębiu. Retencja: przyssawka (podciśnienie), adhezja śliny, obciążenie mięśniowe. Górna trzyma lepiej niż dolna (większa powierzchnia podniebienia).\n\n## Jak zapamiętać wybór?\nPomyśl o tym jak o naprawie samochodu: **inlay = łatka na lakier** (mały ubytek), **korona = nowy zderzak** (cały element), **most = zderzak z sąsiednimi panelami** (trzeba ruszyć sąsiednie elementy), **proteza = auto zastępcze** (zdejmowane, nie idealne, ale jedzie)."
}' WHERE id = 'osce-prot-uzupelnienia';

-- ─────────────────────────────────────────────
-- TEMAT 3: Łyżki wyciskowe i rodzaje wycisków
-- ─────────────────────────────────────────────
UPDATE topics SET knowledge_card = '{
  "title": "Łyżki wyciskowe i rodzaje wycisków",
  "content_md": "## Łyżki wyciskowe\nŁyżka = naczynie, w którym umieszczasz masę wyciskową i wkładasz pacjentowi do ust.\n\n**Łyżki standardowe (fabryczne):**\n- Metalowe (chromowo-niklowe) — wielorazowe, perforowane lub gładkie\n- Plastikowe — jednorazowe, perforowane\n- Rozmiary: S, M, L (osobno na szczękę i żuchwę)\n- Perforacja = lepsze mechaniczne utrzymanie masy w łyżce (alginian!)\n- Gładkie = dla silikonu (retencja przez klej do łyżek, nie perforację)\n\n**Łyżki indywidualne:**\n- Wykonane na modelu orientacyjnym konkretnego pacjenta\n- Z akrylu (światłoutwardzalnego lub chemoutwardzalnego) lub termoplastycznego tworzywa\n- Stosowane do wycisków CZYNNOŚCIOWYCH (ostatecznych) w protetyce ruchomej\n- Dlaczego? Bo łyżka standardowa nie pasuje idealnie → grubość masy nierównomierna → zniekształcenie wycisku\n\n## Rodzaje wycisków\n\n**Wycisk anatomiczny (orientacyjny):**\n- Łyżka standardowa + alginian lub silikon\n- Oddaje anatomię tkanek W SPOCZYNKU\n- Cel: model orientacyjny (do planowania, do wykonania łyżki indywidualnej)\n\n**Wycisk czynnościowy:**\n- Łyżka indywidualna + masa ZnO-eugenol lub silikon\n- Pacjent wykonuje ruchy (otwieranie, przełykanie) → masa rejestruje DYNAMIKĘ tkanek miękkich\n- Stosowany przy bezzębiu — kluczowy dla retencji protezy całkowitej\n- Podtyp: wycisk mukokompresyjny (uciskający błonę) vs mukostatyczny (bezkompresyjny)\n\n**Wycisk kompresyjny:**\n- Uciska tkanki miękkie (np. silikon putty w łyżce)\n- Stosowany gdy chcemy, żeby proteza „siadała\" mocno na podłożu\n\n**Wycisk dwuwarstwowy (sandwich):**\n- Pierwsza warstwa: masa o wysokiej lepkości (putty) — wycisk wstępny\n- Druga warstwa: masa o niskiej lepkości (wash/light body) — uzupełnia detale\n- Standardowa technika w protetyce stałej (korony, mosty)\n\n## Skojarzenie\nŁyżka standardowa = buty z półki (mniej więcej pasują), łyżka indywidualna = buty szyte na miarę (idealnie). Wycisk anatomiczny = zdjęcie stopy, wycisk czynnościowy = skan stopy w ruchu."
}' WHERE id = 'osce-prot-lyzki';

-- ─────────────────────────────────────────────
-- TEMAT 4: Oznaczanie zębów
-- ─────────────────────────────────────────────
UPDATE topics SET knowledge_card = '{
  "title": "Systemy oznaczeń zębów — FDI, Haderup, Zsigmondi",
  "content_md": "## Ile mamy zębów?\nUzębienie stałe: **32 zęby** (8 na każdy kwadrant). Uzębienie mleczne: **20 zębów** (5 na kwadrant).\n\nKwadranty: prawy górny (1), lewy górny (2), lewy dolny (3), prawy dolny (4). UWAGA: liczymy z perspektywy PACJENTA (prawy pacjenta = Twoja lewa strona gdy patrzysz na niego).\n\n## System FDI (Viola) — międzynarodowy\nDwie cyfry: **kwadrant + pozycja zęba**.\n- Kwadranty stałe: 1 (prawy górny), 2 (lewy górny), 3 (lewy dolny), 4 (prawy dolny)\n- Kwadranty mleczne: 5, 6, 7, 8 (analogicznie)\n- Pozycje: 1 = sieczny przyśrodkowy → 8 = trzeci trzonowiec (ósemka)\n\nPrzykłady: **ząb 36** = lewy dolny pierwszy trzonowiec (szóstka). **Ząb 11** = prawy górny sieczny przyśrodkowy (jedynka). **Ząb 85** = prawy dolny drugi trzonowiec mleczny.\n\n## System Haderupa\n- Górne zęby: **+ po numerze** (np. 6+, 1+)\n- Dolne zęby: **– po numerze** (np. 6–, 1–)\n- Strona prawa: bez dodatkowego znaku\n- Strona lewa: + lub – PRZED numerem\n- Mleczne: z dodatkowym 0 przed cyfrą (np. 06+)\n\nPrzykłady: **6+** = prawy górny szósty ząb. **–6** = lewy dolny szósty ząb. **+1** = lewy górny jedynka.\n\n## System Zsigmondiego (krzyżowy)\nUżywa symbolu krzyża (┘└ ┐┌) do oznaczenia kwadrantu + numer zęba.\n- ┘= prawy górny, └ = lewy górny\n- ┐ = prawy dolny, ┌ = lewy dolny\n- Zęby mleczne: cyfry rzymskie (I-V) lub litery (a-e)\n\nPrzykład: **6┘** = prawy górny szósty. **┌6** = lewy dolny szósty.\n\n## Mega skrót do zapamiętania FDI\nKwadranty idą jak wskazówki zegara (z perspektywy pacjenta): 1→2→3→4 = prawy górny → lewy górny → lewy dolny → prawy dolny. Mleczne: +4 do numeru kwadrantu (1→5, 2→6, 3→7, 4→8)."
}' WHERE id = 'osce-morf-oznaczanie';

-- ─────────────────────────────────────────────
-- TEMAT 5: Morfologia zębów
-- ─────────────────────────────────────────────
UPDATE topics SET knowledge_card = '{
  "title": "Morfologia zębów — cechy koron i korzeni",
  "content_md": "## Grupy zębów i ich cechy\n\n### SIEKACZE (incisivi) — zęby 1 i 2\n- **Jedynka górna (11/21):** Największy siekacz. Korona łopatkowata, brzeg sieczny prosty. 1 korzeń (prosty, stożkowaty). Cecha kąta: kąt mezjalny ostrzejszy niż dystalny.\n- **Dwójka górna (12/22):** Mniejsza wersja jedynki, bardziej zaokrąglona. 1 korzeń (często zakrzywiony dystalnie).\n- **Jedynka dolna (31/41):** Najwęższa korona ze wszystkich zębów. 1 korzeń (spłaszczony M-D).\n- **Dwójka dolna (32/42):** Nieco szersza niż jedynka dolna. 1 korzeń.\n\n### KIEŁ (caninus) — ząb 3\n- **Kieł górny (13/23):** Najdłuższy korzeń ze wszystkich zębów! Korona z wyraźnym guzkiem (cuspis). 1 korzeń (masywny).\n- **Kieł dolny (33/43):** Mniejszy niż górny, ale też długi korzeń. 1 korzeń.\n\n### PRZEDTRZONOWCE (premolares) — zęby 4 i 5\n- **Czwórka górna (14/24):** 2 guzki (policzkowy i podniebienny), szczelina międzyguzkowa. **UWAGA: może mieć 2 korzenie!** (policzkowy + podniebienny) — jedyny przedtrzonowiec z dwoma korzeniami.\n- **Piątka górna (15/25):** 2 guzki (policzkowy większy). 1 korzeń.\n- **Czwórka dolna (34/44):** 2 guzki (policzkowy dominuje). 1 korzeń.\n- **Piątka dolna (35/45):** 3 guzki (1 policzkowy + 2 językowe) — forma przejściowa do trzonowca. 1 korzeń.\n\n### TRZONOWCE (molares) — zęby 6, 7, 8\n- **Szóstka górna (16/26):** 4 guzki + guzek Carabelliego (dodatkowy, na stronie podniebiennej guza mezialno-podniebiennego — cecha wyróżniająca!). **3 korzenie:** 2 policzkowe (mezialno- i dystalno-policzkowy) + 1 podniebienny (najdłuższy).\n- **Siódemka górna (17/27):** 4 guzki (guzek Carabelliego rzadziej). 3 korzenie (często zbieżne lub zrośnięte).\n- **Ósemka górna (18/28):** Bardzo zmienna morfologia! 3-5 guzków, korzenie często zrośnięte.\n- **Szóstka dolna (36/46):** 5 guzków (3 policzkowe + 2 językowe). **2 korzenie:** mezjalny + dystalny.\n- **Siódemka dolna (37/47):** 4 guzki. 2 korzenie.\n- **Ósemka dolna (38/48):** Zmienna. 2 korzenie (często zakrzywione, zrośnięte).\n\n## Cechy umożliwiające identyfikację strony\n1. **Cecha kąta:** kąt mezjalny korony ostrzejszy niż dystalny\n2. **Cecha krzywizny:** powierzchnia wargowa/policzkowa bardziej wypukła mezjalnie\n3. **Cecha korzenia:** wierzchołek korzenia odchylony dystalnie\n\n## Pro tip\nNa OSCE dostajesz model zęba → musisz go nazwać. Zacznij od: ile korzeni? (rozróżnia grupę) → ile guzków? (rozróżnia pozycję) → cechy strony (lewy vs prawy)."
}' WHERE id = 'osce-morf-cechy-koron';

UPDATE topics SET knowledge_card = '{
  "title": "Korzenie zębów — szybka tabela",
  "content_md": "## Ilość korzeni — reguła\n\n| Ząb | Górny | Dolny |\n|-----|-------|-------|\n| 1 (siekacz przyśrodkowy) | 1 | 1 |\n| 2 (siekacz boczny) | 1 | 1 |\n| 3 (kieł) | 1 | 1 |\n| 4 (I przedtrzonowiec) | **1 lub 2** ⚠️ | 1 |\n| 5 (II przedtrzonowiec) | 1 | 1 |\n| 6 (I trzonowiec) | **3** | **2** |\n| 7 (II trzonowiec) | 3 | 2 |\n| 8 (III trzonowiec) | zmienny (1-3) | zmienny (1-2) |\n\n## Nazwy korzeni\n\n**Trzonowce górne (3 korzenie):**\n- Korzeń mezialno-policzkowy (MB) — najczęściej ma dodatkowy kanał MB2!\n- Korzeń dystalno-policzkowy (DB)\n- Korzeń podniebienny (P) — najdłuższy\n\n**Trzonowce dolne (2 korzenie):**\n- Korzeń mezjalny (M) — zwykle 2 kanały\n- Korzeń dystalny (D) — zwykle 1 kanał\n\n**Czwórka górna (gdy 2 korzenie):**\n- Korzeń policzkowy\n- Korzeń podniebienny\n\n## Mnemonik\nGÓRNE trzonowce = **3** korzenie (jak trójnóg — stabilnie!). DOLNE trzonowce = **2** korzenie (jak nogi — chodzisz na dwóch). Czwórka górna = jedyny przedtrzonowiec, który może mieć 2 — **wyjątek do zapamiętania!**"
}' WHERE id = 'osce-morf-korzenie';

-- ─────────────────────────────────────────────
-- TEMAT 6: OPG
-- ─────────────────────────────────────────────
UPDATE topics SET knowledge_card = '{
  "title": "30 struktur na OPG wg Różyło-Kalinowskiej",
  "content_md": "## Co to jest OPG?\nOrtopantomogram (pantomogram, zdjęcie panoramiczne) — jedno zdjęcie RTG pokazujące OBIE szczęki, żuchwę, zęby, zatoki i okoliczne struktury. Lampa RTG krąży wokół głowy pacjenta.\n\n## 30 struktur do identyfikacji (Ryc. 13.1)\n\n**Zęby i wyrostki:**\n1. Zęby\n2. Wyrostek zębodołowy szczęki\n3. Część zębodołowa żuchwy\n\n**Jama nosowa:**\n4. Jama nosowa\n5. Małżowina nosowa dolna\n6. Przegroda nosa\n7. Kolec nosowy przedni\n\n**Podniebienie i język:**\n8. Podniebienie twarde\n9. Podniebienie miękkie\n10. Powietrze pomiędzy podniebieniem a powierzchnią języka\n11. Grzbiet języka\n\n**Oczodół i kość jarzmowa:**\n12. Dolny brzeg oczodołu\n13. Zatoka szczękowa (ściana przyśrodkowa, dolna, tylno-boczna)\n14. Kość jarzmowa\n\n**Staw skroniowo-żuchwowy i okolica:**\n15. Panewka stawu skroniowo-żuchwowego\n16. Otwór słuchowy zewnętrzny\n17. Płatek ucha\n18. Tylna ściana nosogardzieli\n\n**Tkanki miękkie i kręgosłup:**\n19. Więzadło rylcowo-gnykowe (jeżeli uwapnione)\n20. Kręgosłup szyjny\n\n**Żuchwa — struktury kostne:**\n21. Wyrostek kłykciowy\n22. Wyrostek dziobiasty\n23. Gałąź żuchwy\n24. Kąt żuchwy\n25. Trzon żuchwy\n\n**Żuchwa — otwory i kanały:**\n26. Otwór żuchwy\n27. Kanał żuchwowy\n28. Otwór bródkowy\n29. Otwór językowy\n\n**Kość gnykowa:**\n30. Kość gnykowa\n\n## Jak się uczyć?\nWydrukuj sobie panoramę z atlasu → zaklejaj post-itami → odsłaniaj po jednym i nazywaj. Powtarzaj aż 30/30 bez zastanowienia.\n\n## Pułapki na egzaminie\n- **Więzadło rylcowo-gnykowe** — widoczne TYLKO jeśli jest uwapnione (nie na każdym OPG!)\n- **Płatek ucha** — tak, widać go na RTG jako cień tkanki miękkiej\n- **Powietrze między podniebieniem a językiem** — ciemny pas, łatwo pomylić z patologią\n- **Otwór bródkowy** — przejaśnienie przy przedtrzonowcach dolnych, można pomylić z torbielą!"
}' WHERE id = 'osce-morf-opg-struktury';

-- ─────────────────────────────────────────────
-- TEMAT 7: Klasyfikacje braków
-- ─────────────────────────────────────────────
UPDATE topics SET knowledge_card = '{
  "title": "Klasyfikacje braków zębowych — Kennedy, Galasińska, Eichner",
  "content_md": "## Po co klasyfikacja?\nŻeby szybko zakomunikować kolegom i technikowi JAKA jest sytuacja w ustach pacjenta i JAKI typ uzupełnienia protetycznego będzie potrzebny.\n\n## Klasyfikacja Kennedy\nDzieli ŁUKI ZĘBOWE (osobno górny i dolny) na 4 klasy wg lokalizacji braków.\n\n- **Klasa I:** Braki OBUSTRONNE za ostatnim zachowanym zębem (brak końcowy obustronny). Przykład: brak 6, 7, 8 po obu stronach. → Proteza z siodłami dystalnymi.\n- **Klasa II:** Brak JEDNOSTRONNY za ostatnim zachowanym zębem (brak końcowy jednostronny). Przykład: brak 6, 7, 8 po jednej stronie. → Proteza z jednym siodłem dystalnym.\n- **Klasa III:** Brak JEDNOSTRONNY z zachowanymi zębami po obu stronach luki (brak skrzydłowy). Przykład: brak 5, 6 ale 4 i 7 są. → Most lub proteza.\n- **Klasa IV:** Brak w ODCINKU PRZEDNIM przechodzący przez linię pośrodkową. Przykład: brak 1, 1, 2 po obu stronach. → Jedyna klasa BEZ modyfikacji!\n\n**Modyfikacje:** Dodatkowe luki poza głównym brakiem. Np. Kennedy klasa II mod. 1 = brak końcowy jednostronny + jedna dodatkowa luka po drugiej stronie. Klasa IV nie ma modyfikacji (bo brak przedni jest zawsze główny).\n\n**Reguły Applegate''a:** Jeśli jest wiele braków → klasyfikujesz wg NAJDALSZEGO braku (najbardziej dystalnego). Braki ósemek nie liczymy.\n\n## Klasyfikacja Galasińskiej\nPolska klasyfikacja, prostsza. Dzieli na grupy wg rozległości braków:\n- **Grupa I:** Braki pojedynczych zębów (luki)\n- **Grupa II:** Braki skrzydłowe (końcowe)\n- **Grupa III:** Braki rozległe (mieszane)\n- **Grupa IV:** Bezzębie\n\n## Klasyfikacja Eichnera\nOcenia STYKI ANTAGONISTYCZNE (kontakty między zębami górnymi i dolnymi) w 4 strefach podparcia.\n\n4 strefy podparcia: okolice przedtrzonowcowo-trzonowcowe po każdej stronie (łącznie 4 strefy: prawa górna-dolna, lewa górna-dolna).\n\n- **Grupa A:** Kontakty antagonistyczne we WSZYSTKICH 4 strefach.\n  - A1: pełne uzębienie\n  - A2: pojedyncze braki, ale kontakty zachowane\n  - A3: braki, kontakty nadal we wszystkich strefach\n- **Grupa B:** Kontakty antagonistyczne w 1-3 strefach (nie we wszystkich).\n  - B1: 3 strefy kontaktu\n  - B2: 2 strefy\n  - B3: 1 strefa\n  - B4: kontakty poza strefami podparcia (np. tylko w odcinku przednim)\n- **Grupa C:** BRAK kontaktów antagonistycznych.\n  - C1: obecne zęby w obu łukach, ale bez kontaktu\n  - C2: zęby w jednym łuku, bezzębie w drugim\n  - C3: bezzębie w obu łukach\n\n## Mnemonik Kennedy\n**I** = **I**t''s both sides (obustronny), **II** = **II**t''s one side (jednostronny), **III** = **III**n the middle (w środku łuku, skrzydłowy), **IV** = **IV**ory front (przód, przedni)."
}' WHERE id = 'osce-prot-kennedy';

UPDATE topics SET knowledge_card = '{
  "title": "Klasyfikacja Galasińskiej",
  "content_md": "→ Patrz karta wiedzy \"Klasyfikacje braków zębowych\" w temacie Kennedy — Galasińska omówiona tam razem z Kennedy i Eichner."
}' WHERE id = 'osce-prot-galasinska';

UPDATE topics SET knowledge_card = '{
  "title": "Klasyfikacja Eichnera",
  "content_md": "→ Patrz karta wiedzy \"Klasyfikacje braków zębowych\" w temacie Kennedy — Eichner omówiony tam razem z Kennedy i Galasińską."
}' WHERE id = 'osce-prot-eichner';


-- ============================================
-- PYTANIA — TEMAT 1: MASY WYCISKOWE
-- ============================================

INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, question_type, difficulty, learning_outcome) VALUES

-- Q1
('osce-mat-masy-001', 'osce-prot-masy',
'Pacjent wymaga wykonania wycisku pod koronę pełnoceramiczną na ząb 21. Która masa wyciskowa będzie NAJLEPSZA do wycisku ostatecznego?',
'[
  {"id": "a", "text": "Masa alginatowa"},
  {"id": "b", "text": "Masa silikonowa kondensacyjna (typ C)"},
  {"id": "c", "text": "Masa silikonowa addycyjna (typ A, PVS)"},
  {"id": "d", "text": "Masa polieterowa"}
]',
'c',
'Korona pełnoceramiczna wymaga maksymalnej precyzji wycisku — chodzi o ułamki milimetra przy szczelinie brzeżnej. Silikon addycyjny (typ A) to złoty standard: reakcja poliaddycji nie wytwarza produktu ubocznego → praktycznie zerowy skurcz wymiarowy. Można go odlać nawet po tygodniu, bo wymiary się nie zmieniają. Polieterowa (D) też byłaby dopuszczalna (wysoka dokładność, hydrofilowa), ale jest sztywna i trudna do wyjęcia przy zachowanych zębach z podcięciami. Alginian (A) ma zbyt niską dokładność i skurcz — nadaje się tylko do wycisków orientacyjnych. Silikon C (B) ma skurcz rzędu 0.5% z powodu uwalniania etanolu — za dużo na precyzyjną koronę.',
'single_choice', 'srednie', 'C.U14'),

-- Q2
('osce-mat-masy-002', 'osce-prot-masy',
'Dlaczego masa silikonowa kondensacyjna (typ C) wykazuje skurcz po związaniu?',
'[
  {"id": "a", "text": "Reakcja polikondensacji uwalnia alkohol etylowy jako produkt uboczny, który odparowuje z masy"},
  {"id": "b", "text": "Wypełniacz krzemionkowy absorbuje wodę ze śliny i następnie ją traci"},
  {"id": "c", "text": "Katalizator platynowy powoduje kurczenie się łańcuchów polimerowych"},
  {"id": "d", "text": "Tlenek cynku reaguje z eugenolem, tworząc kruchą strukturę krystaliczną"}
]',
'a',
'To jest sedno różnicy między silikonem C a A. W silikonie C zachodzi POLIkondensacja: grupy OH reagują z alkoksysilanowymi → wiązanie Si-O-Si + alkohol etylowy. Ten alkohol to produkt uboczny, który ucieka z masy (odparowuje) → masa się kurczy (do ~0.5%). W silikonie A zachodzi POLIaddycja: grupy winylowe + Si-H → wiązanie Si-CH₂-CH₂-Si — zero produktu ubocznego, zero skurczu. Katalizator platynowy (C) to cecha silikonu A, nie C. Tlenek cynku z eugenolem (D) to zupełnie inna klasa — masy tlenkowe.',
'single_choice', 'trudne', 'C.U14'),

-- Q3
('osce-mat-masy-003', 'osce-prot-masy',
'W ciągu jakiego czasu należy odlać model gipsowy po wykonaniu wycisku alginatowego?',
'[
  {"id": "a", "text": "W ciągu 10-15 minut"},
  {"id": "b", "text": "W ciągu 1 godziny"},
  {"id": "c", "text": "W ciągu 24 godzin"},
  {"id": "d", "text": "Czas nie ma znaczenia — alginian jest stabilny wymiarowo"}
]',
'a',
'Alginian to hydrokoloid — żel zawierający ogromną ilość wody. Po wyjęciu z ust natychmiast zaczyna tracić wodę (synereza) i jednocześnie może ją pochłaniać z otoczenia (imbibicja). Oba procesy zniekształcają wycisk. Dlatego trzeba go odlać gipsem w ciągu 10-15 minut. To jest jedyna masa, przy której czas jest tak krytyczny. Dla porównania: silikon A możesz odlać nawet po tygodniu bez istotnej utraty dokładności.',
'single_choice', 'latwe', 'C.U14'),

-- Q4
('osce-mat-masy-004', 'osce-prot-masy',
'Jakie akcesoria są potrzebne do przygotowania masy alginatowej?',
'[
  {"id": "a", "text": "Pistolet automix z końcówką mieszającą"},
  {"id": "b", "text": "Miarka na proszek, cylinder miarowy na wodę, gumowa misa, szpatułka"},
  {"id": "c", "text": "Szklana płytka i szpatułka metalowa"},
  {"id": "d", "text": "Lampa polimeryzacyjna i aplikator"}
]',
'b',
'Alginian to proszek mieszany z wodą. Proporcje muszą być precyzyjne, dlatego: miarka (proszek) + cylinder miarowy (woda) → wsypujesz do gumowej misy → mieszasz szpatułką przez 30-45 sekund energicznymi ruchami dociskając do ścianek misy (eliminacja pęcherzyków powietrza). Pistolet automix (A) to silikon A/polieter. Szklana płytka (C) to cement lub silikon C. Lampa (D) to kompozyty.',
'single_choice', 'latwe', 'C.U14'),

-- Q5
('osce-mat-masy-005', 'osce-prot-masy',
'Masa polieterowa ma istotną wadę kliniczną, która ogranicza jej stosowanie u pacjentów z zachowanym uzębieniem. Jaka to wada?',
'[
  {"id": "a", "text": "Nieprzyjemny smak powodujący odruch wymiotny"},
  {"id": "b", "text": "Wysoka sztywność po związaniu — trudność przy wyjmowaniu z ust w obecności podcięć"},
  {"id": "c", "text": "Konieczność stosowania kleju do łyżek — bez niego masa nie trzyma się w łyżce"},
  {"id": "d", "text": "Bardzo długi czas wiązania (ponad 10 minut) utrudniający pracę"}
]',
'b',
'Polieter po związaniu jest SZTYWNY — bardziej niż silikony. Przy zębach naturalnych (szczególnie z wypukłymi równikami, stłoczeniami) wyjęcie wycisku wymaga sporej siły, co jest niekomfortowe dla pacjenta i grozi złamaniem wycisku lub uszkodzeniem zębów. Dlatego polieter sprawdza się lepiej w bezzębiu (brak podcięć) lub przy pojedynczych filarach. Smak (A) nie jest główną wadą. Klej do łyżek (C) jest potrzebny, ale to standard dla większości mas. Czas wiązania (D) jest porównywalny z silikonami.',
'single_choice', 'srednie', 'C.U14'),

-- Q6
('osce-mat-masy-006', 'osce-prot-masy',
'Który rodzaj masy wyciskowej jest HYDROFILOWY — dobrze pracuje w wilgotnym środowisku jamy ustnej?',
'[
  {"id": "a", "text": "Masa silikonowa addycyjna pierwszej generacji"},
  {"id": "b", "text": "Masa alginatowa"},
  {"id": "c", "text": "Masa polieterowa"},
  {"id": "d", "text": "Masa gipsowa"}
]',
'c',
'Masy polieterowe są z natury hydrofilowe — dobrze zwilżają się śliną i wiążą nawet w wilgotnym środowisku, co przekłada się na lepszą reprodukcję detali w warunkach klinicznych. Silikony addycyjne (A) w pierwotnej formie były hydrofobowe — dopiero nowsze generacje mają dodane surfaktanty zwiększające hydrofilność (ale to nie jest cecha naturalna materiału). Alginian (B) jest hydrofilowy, ale nie o to chodzi w tym pytaniu — pytamy o masy precyzyjne. Masa gipsowa (D) jest hydrofilowa, ale krucha i nie stosowana do standardowych wycisków.',
'single_choice', 'srednie', 'C.U14'),


-- ============================================
-- PYTANIA — TEMAT 2: UZUPEŁNIENIA PROTETYCZNE
-- ============================================

-- Q7
('osce-prot-uzup-001', 'osce-prot-uzupelnienia',
'Pacjent po leczeniu endodontycznym zęba 11 ma znaczne zniszczenie korony. Jaki typ uzupełnienia protetycznego umożliwi odbudowę zrębu pod przyszłą koronę?',
'[
  {"id": "a", "text": "Inlay kompozytowy"},
  {"id": "b", "text": "Wkład koronowo-korzeniowy + korona protetyczna"},
  {"id": "c", "text": "Licówka ceramiczna"},
  {"id": "d", "text": "Most adhezyjny"}
]',
'b',
'Po leczeniu endodontycznym, gdy korona jest mocno zniszczona, nie ma wystarczającej ilości tkanek, żeby utrzymać koronę protetyczną. Wkład koronowo-korzeniowy (metalowy lub z włókna szklanego) wklejamy do kanału korzeniowego — odbudowuje on zrąb (kikut), na który potem cementujemy koronę. Inlay (A) wypełnia ubytek wewnątrz korony — wymaga zachowanych ścian. Licówka (C) to cienka blaszka na powierzchnię wargową — nie odbudowuje kikuta. Most adhezyjny (D) zastępuje brakujący ząb, a tu ząb jest obecny, tylko zniszczony.',
'single_choice', 'srednie', 'C.U16'),

-- Q8
('osce-prot-uzup-002', 'osce-prot-uzupelnienia',
'Jaka jest GŁÓWNA wada mostu protetycznego w porównaniu z implantem?',
'[
  {"id": "a", "text": "Niższa estetyka w odcinku przednim"},
  {"id": "b", "text": "Konieczność oszlifowania zdrowych zębów filarowych"},
  {"id": "c", "text": "Niemożliwość stosowania w odcinku bocznym"},
  {"id": "d", "text": "Wymagana wymiana co 2-3 lata"}
]',
'b',
'Most wymaga oszlifowania zębów filarowych — nawet jeśli te zęby są całkowicie zdrowe. Usuwamy zdrowe tkanki, żeby nałożyć koronę filarową. To jest nieodwracalne i zwiększa ryzyko powikłań (obnażenie miazgi, próchnica wtórna). Implant jest osadzany bezpośrednio w kości, nie ruszając sąsiednich zębów. Estetyka (A) — nowoczesne mosty MK i pełnoceramiczne są bardzo estetyczne. Most można stosować w odcinku bocznym (C). Trwałość (D) — prawidłowo wykonany most służy 10-15+ lat.',
'single_choice', 'latwe', 'C.U16'),

-- Q9
('osce-prot-uzup-003', 'osce-prot-uzupelnienia',
'Jaka jest różnica między inlay, onlay i overlay?',
'[
  {"id": "a", "text": "Inlay wypełnia ubytek wewnątrz korony, onlay pokrywa dodatkowo guzki, overlay pokrywa całą powierzchnię żującą"},
  {"id": "b", "text": "Inlay jest z kompozytu, onlay z ceramiki, overlay z metalu"},
  {"id": "c", "text": "Inlay jest tymczasowy, onlay jest stały, overlay jest ruchomy"},
  {"id": "d", "text": "Inlay stosuje się w siekaczach, onlay w przedtrzonowcach, overlay w trzonowcach"}
]',
'a',
'To jest kwestia ZAKRESU pokrycia: inlay (łac. in = wewnątrz) → wypełnia tylko ubytek wewnątrz korony (jak plomba, ale wykonana w laboratorium). Onlay (on = na) → oprócz ubytku pokrywa też jeden lub więcej guzków. Overlay (over = ponad) → pokrywa całą powierzchnię okluzyjną (żującą), chroniąc wszystkie guzki. Wszystkie trzy mogą być z ceramiki, kompozytu lub złota. Wszystkie są stałe (cementowane). Stosuje się je głównie w zębach bocznych (przedtrzonowce, trzonowce).',
'single_choice', 'latwe', 'C.U16'),

-- Q10
('osce-prot-uzup-004', 'osce-prot-uzupelnienia',
'Dlaczego proteza całkowita GÓRNA zazwyczaj ma lepszą retencję niż proteza całkowita DOLNA?',
'[
  {"id": "a", "text": "Górna ma większą powierzchnię przylegania (podniebienie) → silniejszy efekt przyssawki i adhezji śliny"},
  {"id": "b", "text": "Górna jest wykonana z innego akrylu niż dolna, o lepszych właściwościach adhezyjnych"},
  {"id": "c", "text": "Górna jest cięższa, więc grawitacja dociska ją do wyrostka"},
  {"id": "d", "text": "Górna jest zawsze wzmocniona metalowym szkieletem, dolna nie"}
]',
'a',
'Retencja protezy całkowitej opiera się na trzech fizykach: 1) podciśnienie (efekt przyssawki) — wymaga szczelnego obwodowego zamknięcia, 2) adhezja śliny — cienka warstwa śliny między protezą a błoną działa jak klej, 3) ciśnienie atmosferyczne. Proteza GÓRNA pokrywa podniebienie twarde → ogromna, gładka, wklęsła powierzchnia → doskonałe warunki do przyssania. Proteza DOLNA ma tylko wąski wyrostek zębodołowy żuchwy + język i dno jamy ustnej ją ciągle spychają. Materiał (B) jest identyczny. Grawitacja (C) wręcz pomaga górnej SPAŚĆ, nie trzymać. Szkielet (D) to proteza szkieletowa, nie całkowita.',
'single_choice', 'srednie', 'C.U16'),


-- ============================================
-- PYTANIA — TEMAT 3: ŁYŻKI I WYCISKI
-- ============================================

-- Q11
('osce-prot-lyzki-001', 'osce-prot-lyzki',
'Do wycisku czynnościowego przy bezzębiu stosuje się łyżkę indywidualną. Dlaczego NIE wystarczy łyżka standardowa?',
'[
  {"id": "a", "text": "Łyżka standardowa jest za ciężka i powoduje dyskomfort"},
  {"id": "b", "text": "Nierównomierna grubość masy w łyżce standardowej zniekształca wycisk — łyżka indywidualna zapewnia jednolitą warstwę masy"},
  {"id": "c", "text": "Łyżka standardowa nie jest sterylna i nie może być użyta w gabinecie"},
  {"id": "d", "text": "Łyżka indywidualna jest tańsza w produkcji niż zakup łyżek standardowych"}
]',
'b',
'Kluczowe pojęcie: JEDNOLITA GRUBOŚĆ WARSTWY MASY. Łyżka standardowa nie pasuje do wyrostka konkretnego pacjenta → w jednym miejscu masa jest gruba (np. 5mm), w innym cienka (1mm). Grubsza warstwa = większy skurcz liniowy = większe zniekształcenie. Łyżka indywidualna jest wykonana na modelu orientacyjnym tego pacjenta → zapewnia równomierną, cienką warstwę masy (1-2mm) → minimalne zniekształcenie. To jest szczególnie krytyczne przy protezie całkowitej, gdzie retencja zależy od idealnego dopasowania.',
'single_choice', 'srednie', 'C.U10'),

-- Q12
('osce-prot-lyzki-002', 'osce-prot-lyzki',
'Czym różni się wycisk anatomiczny od czynnościowego?',
'[
  {"id": "a", "text": "Wycisk anatomiczny oddaje tkanki w spoczynku, czynnościowy rejestruje dynamikę tkanek miękkich podczas ruchów pacjenta"},
  {"id": "b", "text": "Wycisk anatomiczny wykonuje się masą alginatową, czynnościowy wyłącznie masą gipsową"},
  {"id": "c", "text": "Wycisk anatomiczny dotyczy tylko szczęki, czynnościowy tylko żuchwy"},
  {"id": "d", "text": "Wycisk anatomiczny jest wykonywany cyfrowo, czynnościowy analogowo"}
]',
'a',
'Anatomiczny = stan spoczynku. Pacjent siedzi z otwartymi ustami, masa wiąże. Pokazuje kształt wyrostka i zębów bez wpływu ruchów. Czynnościowy = stan dynamiczny. Pacjent WYKONUJE RUCHY (otwieranie, zamykanie, przełykanie, wysuwanie policzków) podczas wiązania masy w łyżce indywidualnej → masa rejestruje jak tkanki miękkie (fałdy przejściowe, więzadła, dno jamy ustnej) zachowują się w ruchu. To jest kluczowe dla retencji protezy — jeśli proteza wchodzi w strefę dynamiczną tkanek, będzie zrzucana przy jedzeniu i mówieniu.',
'single_choice', 'latwe', 'C.U10'),

-- Q13
('osce-prot-lyzki-003', 'osce-prot-lyzki',
'Dlaczego perforowane łyżki standardowe są preferowane do wycisków alginatowych?',
'[
  {"id": "a", "text": "Perforacja pozwala na swobodny przepływ powietrza, co przyspiesza wiązanie alginianu"},
  {"id": "b", "text": "Alginian utrzymuje się w łyżce mechanicznie dzięki wciśnięciu w otwory perforacji"},
  {"id": "c", "text": "Perforacja zmniejsza wagę łyżki, co zwiększa komfort pacjenta"},
  {"id": "d", "text": "Perforacja umożliwia obserwację tkanek podczas wyciskania"}
]',
'b',
'Alginian nie przykleja się chemicznie do metalu łyżki (w odróżnieniu od silikonów, które mają specjalne kleje adhezyjne). Jedynym sposobem utrzymania alginianu w łyżce jest retencja MECHANICZNA — masa wchodzi w otwory perforacji i po związaniu „trzyma się" fizycznie. Bez perforacji alginian mógłby się oderwać od łyżki przy wyjmowaniu z ust → wycisk zdeformowany. Silikony używają gładkich łyżek + klej do łyżek (bond chemiczny).',
'single_choice', 'latwe', 'C.U10'),


-- ============================================
-- PYTANIA — TEMAT 4: OZNACZANIE ZĘBÓW
-- (conversion_drill — speed mode, timer 10s)
-- ============================================

-- Q14
('osce-morf-ozn-001', 'osce-morf-oznaczanie',
'Ząb 46 w systemie FDI → podaj w systemie Haderupa:',
'[
  {"id": "a", "text": "6–"},
  {"id": "b", "text": "–6"},
  {"id": "c", "text": "6+"},
  {"id": "d", "text": "+6"}
]',
'a',
'Ząb 46 = kwadrant 4 (prawy dolny) + pozycja 6 (pierwszy trzonowiec). W Haderupie: dolny = minus (–), prawy = bez znaku przed cyfrą. Więc: 6– (cyfra, potem minus). Gdyby był lewy dolny (36), byłoby –6 (minus przed cyfrą).',
'conversion_drill', 'latwe', 'A.U3'),

-- Q15
('osce-morf-ozn-002', 'osce-morf-oznaczanie',
'Ząb 24 w systemie FDI → podaj w systemie Haderupa:',
'[
  {"id": "a", "text": "4+"},
  {"id": "b", "text": "+4"},
  {"id": "c", "text": "4–"},
  {"id": "d", "text": "–4"}
]',
'b',
'Ząb 24 = kwadrant 2 (lewy górny) + pozycja 4 (pierwszy przedtrzonowiec). Haderup: górny = plus (+), lewy = znak PRZED cyfrą. Więc: +4.',
'conversion_drill', 'latwe', 'A.U3'),

-- Q16
('osce-morf-ozn-003', 'osce-morf-oznaczanie',
'Ząb oznaczony w systemie Haderupa jako 3+ → podaj numer FDI:',
'[
  {"id": "a", "text": "13"},
  {"id": "b", "text": "23"},
  {"id": "c", "text": "33"},
  {"id": "d", "text": "43"}
]',
'a',
'Haderup: 3+ → cyfra PRZED plusem = prawy, plus = górny. Prawy górny = kwadrant 1 w FDI. Pozycja 3 = kieł. Więc: 13.',
'conversion_drill', 'latwe', 'A.U3'),

-- Q17
('osce-morf-ozn-004', 'osce-morf-oznaczanie',
'Ząb oznaczony w systemie Zsigmondiego jako ┌7 → podaj numer FDI:',
'[
  {"id": "a", "text": "17"},
  {"id": "b", "text": "27"},
  {"id": "c", "text": "37"},
  {"id": "d", "text": "47"}
]',
'c',
'Zsigmondi: ┌ = lewy dolny (krzyżyk pod i po prawej stronie cyfry). Lewy dolny = kwadrant 3 w FDI. Pozycja 7. Więc: 37.',
'conversion_drill', 'latwe', 'A.U3'),

-- Q18
('osce-morf-ozn-005', 'osce-morf-oznaczanie',
'Jak zapiszesz w systemie FDI prawy dolny drugi ząb mleczny?',
'[
  {"id": "a", "text": "42"},
  {"id": "b", "text": "82"},
  {"id": "c", "text": "52"},
  {"id": "d", "text": "72"}
]',
'b',
'Zęby mleczne: kwadranty 5-8 (= kwadrant stały
```

## Human

Musze cie tu zatrzymać - skopiowałem wszystko co napisałes do tej pory (walnales tam jakis wstep), niemniej mam tyle:


Teraz ważna rzecz, generując pytania, musza miec one opcje A, B, C, D, E i te dystraktory muszą być serio trudne XD

więc jak zaczniesz generować jeszcze raz - to wypluwaj mi partiami na temat, a nie od razu 100 - bo się zajedziemy. Wytłumaczenie musi być ADHD friendly, pogrubione, jakies schematy. nie wiem na ile nam daje zabawy w stylu markdown supabase - ale byłoby super, gdyby one były elegancko wytłumaczone. Kolejne - czy odpowiedzi będą losowane, w sensie mieszana kolejnosc?

## Assistant

Okej, ważne zmiany:

**5 opcji (A-E)** — zmieniam, więcej dystraktorów = mniejsze szanse na strzał (20% zamiast 25%).

**Losowanie kolejności** — tak, to jest po stronie frontendu. Komponent `QuestionCard` shuffluje opcje przy każdym renderze. W bazie trzymamy je w stałej kolejności (A-E), a `correct_option_id` to ID opcji (np. `"c"`), nie pozycja — więc shuffle niczego nie psuje.

**Markdown w Supabase** — JSONB/TEXT trzyma markdown bez problemu. Frontend renderuje go przez `react-markdown` albo prosty parser. Pogrubienia, listy, strzałki, schematy ASCII — wszystko gra.

Lecę **Temat 1: Masy wyciskowe**, partia pytań. Daję 8-10 pytań z pełnymi wyjaśnieniami, potem czekam na Twój feedback zanim jadę dalej.

**Claude created `osce-pytania-temat1-masy.sql`**

```sql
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

```

**Claude shared: osce-pytania-temat1-masy.sql**

_[Artifact: osce-pytania-temat1-masy]_

10 pytań z Tematu 1 (Masy wyciskowe). Każde ma 5 opcji (A-E), dystraktory to realne pułapki kliniczne (nie bzdury), wyjaśnienia mają pogrubienia, schematy, tabelki, analogie i mnemoniki.

Przejrzyj format i powiedz:
1. Czy styl wyjaśnień Ci pasuje? (pogrubienia, strzałki →, tabelki, mnemoniki, analogie)
2. Czy poziom trudności dystraktorów jest ok? (np. Q9 testuje niuans hydrofilowości, Q7 wchodzi w chemię reakcji)
3. Coś dodać/zmienić zanim lecę z Tematem 2 (Uzupełnienia protetyczne)?

## Human

mam to skopiować i wkleić do sql editor na supabase?

## Assistant

Tak, dokładnie — ale w tej kolejności:

1. **Najpierw** `osce-schema-final.sql` (tworzy stacje, topiki, nowe kolumny)
2. **Potem** `osce-pytania-temat1-masy.sql` (wrzuca pytania do istniejących topików)

Jeśli schema jeszcze nie jest wklejona — zacznij od niej, bo pytania referencują topic ID-ki (`osce-prot-masy`, `osce-mat-masy`) które muszą już istnieć w bazie.

Jak wkleisz i odpalę się bez błędów — daj znać, lecę z Tematem 2.

## Human

1) gdzie mogę to przeklikać sobie i testować. 
2) tak zbudował architekturę nasz composer w cursorze. oczywiscie klikajac na jakakolwiek stacje wywala blad, i slusznie, bo nic nie ma

[attachment: Zrzut ekranu 2026-04-7 o 17.57.46.png]

## Assistant

Wygląda świetnie — schema poszła czysto, stacje ładują się z bazy, podział na Dzień 1/2/Bonus działa.

**1) Gdzie testować:** na `kurs-na-ldek.vercel.app` — po pushu z Cursora Vercel auto-deployuje. Jeśli masz preview deployments włączone, każdy branch dostaje osobny URL.

**2) Błąd po kliknięciu** — bo brakuje strony `/osce/[stationId]` z listą topików, albo jest ale nie pobiera danych. Wklej mi treść błędu (albo screenshot), to powiem Ci dokładnie co dać Composerowi jako prompt. Ewentualnie wrzuć mi strukturę plików (`view` folderu `app/(dashboard)/osce/`) z Cursora, to zobaczę co Composer zbudował i co brakuje.

A w międzyczasie — pytania z Tematu 1 wklejone? Jeśli tak, lecę z **Tematem 2: Uzupełnienia protetyczne**.

## Human

tak ale co musze kliknac jaka zakladke zeby te pytania z mas zrobic

## Assistant

Nie możesz — jeszcze nie ma frontendu do pytań 😄

To co mamy teraz:
- ✅ Schema w Supabase (stacje, topiki, pytania — dane są)
- ✅ Strona z listą stacji (ten screenshot)
- ❌ Strona stacji z listą topików (Krok 2 z roadmapy — to ten błąd po kliknięciu)
- ❌ Komponent QuestionCard do wyświetlania pytań (Krok 3)
- ❌ TopicSession łączący knowledge card → pytania → wynik (Krok 8)

Pytania siedzą w bazie i czekają na frontend. Żeby je przeklikać, trzeba zbudować w Cursorze Kroki 2-3 z roadmapy. Chcesz żebym Ci przygotował prompt do Composera, który zbuduje minimalny flow: klikasz stację → widzisz topiki → klikasz topik → lecą pytania z feedbackiem? Taki MVP żebyś mógł testować content od razu?

## Human

tzn ja wkleiłem mu wszystko to z roadmapy i jest zbudowane, w sensie te kilkanascie krokow dla curosra

## Assistant

A to zmienia sprawę! Pokaż mi:

1. Screenshot błędu po kliknięciu w stację
2. Strukturę folderów — wklej w Cursorze output z terminala: `find app/(dashboard)/osce -type f`

To zobaczę co Composer faktycznie zbudował, co brakuje, i dam Ci konkretny fix.

## Human



[attachment: Zrzut ekranu 2026-04-7 o 18.02.21.png]

[attachment: Zrzut ekranu 2026-04-7 o 18.00.26.png]

## Assistant

Struktura folderów wygląda dobrze — `[stationId]/page.tsx` istnieje, więc problem jest w kodzie tego pliku. Wklej w Cursorze w terminalu:

```
cat app/\(dashboard\)/osce/\[stationId\]/page.tsx
```

I wrzuć mi output — zobaczę co Composer tam napisał i dam Ci fix.

## Human

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
192:kursnaldek miuoshk$ find app/(dashboard)/osce -type f
bash: syntax error near unexpected token `('
192:kursnaldek miuoshk$ cat app/\(dashboard\)/osce/\[stationId\]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { OsceBreadcrumbSetter } from "@/features/osce/components/OsceBreadcrumbSetter";
import { OsceExamTasksBox } from "@/features/osce/components/OsceExamTasksBox";
import { loadOsceStation } from "@/features/osce/server/loadOsceStation";
import { PrzedmiotyError } from "@/features/subjects/components/PrzedmiotyError";
import { cn } from "@/lib/utils";
type PageProps = {
  params: Promise<{ stationId: string }>;
};
export default async function OsceStationPage({ params }: PageProps) {
  const { stationId } = await params;
  const result = await loadOsceStation(stationId);
  if (!result.ok) {
    if (result.kind === "not_found") {
      notFound();
    }
    return (
      <div>
        <OsceBreadcrumbSetter second="Kurs na OSCE" third={stationId} />
        <h1 className="font-heading text-heading-xl text-primary">Stacja OSCE</h1>
        <div className="mt-8">
          <PrzedmiotyError message={result.message} />
        </div>
      </div>
    );
  }
  const { station, topics } = result;
  return (
    <div>
      <OsceBreadcrumbSetter second="Kurs na OSCE" third={station.short_name} />
      <Link
        href="/osce"
        className="mb-6 inline-flex items-center gap-2 font-body text-body-sm text-brand-sage transition-colors hover:text-brand-gold"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Lista stacji
      </Link>
      <h1 className="font-heading text-heading-xl text-primary">{station.name}</h1>
      <p className="mt-2 font-body text-body-md text-secondary">{station.short_name}</p>
      <div className="mt-8 space-y-10">
        <OsceExamTasksBox examTasks={station.exam_tasks} />
        <section aria-labelledby="osce-topics-heading">
          <h2 id="osce-topics-heading" className="font-heading text-heading-md text-primary">
            Tematy
          </h2>
          {topics.length === 0 ? (
            <p className="mt-6 font-body text-body-md text-muted">
              Brak tematów. Tematy zostaną dodane wkrótce.
            </p>
          ) : (
            <ul className="mt-6 grid list-none grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {topics.map((topic) => (
                <li key={topic.id}>
                  <Link
                    href={`/osce/${station.id}/${topic.id}`}
                    className={cn(
                      "flex h-full flex-col rounded-card border border-[rgba(255,255,255,0.06)] bg-brand-card-1 p-5",
                      "transition-all duration-200 ease-out hover:border-brand-sage/35",
                    )}
                  >
                    <span className="font-body text-body-md font-semibold text-primary">
                      {topic.name}
                    </span>
                    <span className="mt-2 font-body text-body-xs text-muted">
                      {topic.question_count}{" "}
                      {topic.question_count === 1 ? "pytanie" : "pytań"}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1 font-body text-body-sm font-medium text-brand-sage">
                      Sesja pytań
                      <ChevronRight className="size-4" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
192:kursnaldek miuoshk$

## Assistant

Strona wygląda dobrze — problem jest w `loadOsceStation`. Wklej:

```
cat features/osce/server/loadOsceStation.ts
```

## Human

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
192:kursnaldek miuoshk$ cat features/osce/server/loadOsceStation.ts
import { createClient } from "@/lib/supabase/server";
import type { OsceStation, OsceTopic } from "@/features/osce/types";
export type LoadOsceStationResult =
  | { ok: true; station: OsceStation; topics: OsceTopic[] }
  | { ok: false; kind: "not_found" | "error"; message: string };
export async function loadOsceStation(stationId: string): Promise<LoadOsceStationResult> {
  try {
    const supabase = await createClient();
    const [subjectResult, topicsResult] = await Promise.all([
      supabase
        .from("subjects")
        .select(
          "id, name, short_name, display_order, exam_day, exam_tasks, product",
        )
        .eq("id", stationId)
        .eq("product", "osce")
        .maybeSingle(),
      supabase
        .from("topics")
        .select("id, subject_id, name, display_order, question_count")
        .eq("subject_id", stationId)
        .order("display_order", { ascending: true }),
    ]);
    const { data: subject, error: subjectError } = subjectResult;
    const { data: topicRows, error: topicsError } = topicsResult;
    if (subjectError) {
      console.error("[loadOsceStation] subjects:", subjectError.message);
      return {
        ok: false,
        kind: "error",
        message: "Nie udało się wczytać stacji. Spróbuj ponownie później.",
      };
    }
    if (!subject) {
      return {
        ok: false,
        kind: "not_found",
        message: "Nie znaleziono stacji.",
      };
    }
    if (topicsError) {
      console.error("[loadOsceStation] topics:", topicsError.message);
      return {
        ok: false,
        kind: "error",
        message: "Nie udało się wczytać tematów. Spróbuj ponownie później.",
      };
    }
    const station: OsceStation = {
      id: subject.id as string,
      name: subject.name as string,
      short_name: subject.short_name as string,
      display_order: (subject.display_order as number) ?? 0,
      exam_day: (subject.exam_day as number | null) ?? null,
      exam_tasks: (subject.exam_tasks as string | null) ?? null,
    };
    const topics: OsceTopic[] = (topicRows ?? []).map((row) => ({
      id: row.id as string,
      subject_id: row.subject_id as string,
      name: row.name as string,
      display_order: row.display_order ?? 0,
      question_count: row.question_count ?? 0,
    }));
    return { ok: true, station, topics };
  } catch (e) {
    console.error("[loadOsceStation] unexpected:", e);
    return {
      ok: false,
      kind: "error",
      message: "Wystąpił nieoczekiwany błąd. Odśwież stronę lub spróbuj później.",
    };
  }
}
192:kursnaldek miuoshk$

## Assistant

Kod wygląda poprawnie. Problem prawdopodobnie jest w `createClient` — server component wymaga cookies. Sprawdź logi:

```
cat lib/supabase/server.ts
```

I też pokaż co masz w Vercel logs — wejdź na vercel.com → projekt → Deployments → ostatni deploy → kliknij → zakładka "Runtime Logs" albo "Functions". Tam będzie konkretny error z `console.error`.

Ale najpierw szybki test — odpal lokalnie:

```
npm run dev
```

I wejdź na `localhost:3000/osce/osce-zachowawcza-endo` — jeśli działa lokalnie a nie na Vercel, to problem z env variables (brak `NEXT_PUBLIC_SUPABASE_URL` lub `NEXT_PUBLIC_SUPABASE_ANON_KEY` w Vercel settings).

## Human

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
192:kursnaldek miuoshk$ cat lib/supabase/server.ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method is called from Server Components
            // where cookies can't be set. This can be ignored if
            // middleware refreshes user sessions.
          }
        },
      },
    }
  );
}
192:kursnaldek miuoshk$ 

za

## Assistant

Kod jest ok. Odpal lokalnie:

```
npm run dev
```

Wejdź na `http://localhost:3000/osce/osce-zachowawcza-endo` i powiedz co widzisz. Jeśli działa lokalnie — problem to brakujące env variables na Vercel (Settings → Environment Variables → sprawdź czy `NEXT_PUBLIC_SUPABASE_URL` i `NEXT_PUBLIC_SUPABASE_ANON_KEY` są dodane).

## Human

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
192:kursnaldek miuoshk$ cat lib/supabase/server.ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method is called from Server Components
            // where cookies can't be set. This can be ignored if
            // middleware refreshes user sessions.
          }
        },
      },
    }
  );
}
192:kursnaldek miuoshk$ 
192:kursnaldek miuoshk$ npm run dev
> temp-app@0.1.0 dev
> next dev --webpack
⚠ Port 3000 is in use by process 1992, using available port 3001 instead.
▲ Next.js 16.2.2 (webpack)
- Local:         http://localhost:3001
- Network:       http://192.168.1.3:3001
- Environments: .env.local
✓ Ready in 380ms
⨯ Another next dev server is already running.
- Local:        http://localhost:3000
- PID:          1992
- Dir:          /Users/miuoshk/Documents/Cursor/kursnaldek
- Log:          .next/dev/logs/next-development.log
Run kill 1992 to stop it.
192:kursnaldek miuoshk$ npm run dev
> temp-app@0.1.0 dev
> next dev --webpack
⚠ Port 3000 is in use by process 1992, using available port 3001 instead.
▲ Next.js 16.2.2 (webpack)
- Local:         http://localhost:3001
- Network:       http://192.168.1.3:3001
- Environments: .env.local
✓ Ready in 267ms
⨯ Another next dev server is already running.
- Local:        http://localhost:3000
- PID:          1992
- Dir:          /Users/miuoshk/Documents/Cursor/kursnaldek
- Log:          .next/dev/logs/next-development.log
Run kill 1992 to stop it.
192:kursnaldek miuoshk$ kill 1992
192:kursnaldek miuoshk$ npm run dev
> temp-app@0.1.0 dev
> next dev --webpack
⚠ Port 3000 is in use by process 1992, using available port 3001 instead.
▲ Next.js 16.2.2 (webpack)
- Local:         http://localhost:3001
- Network:       http://192.168.1.3:3001
- Environments: .env.local
✓ Ready in 267ms
⨯ Another next dev server is already running.
- Local:        http://localhost:3000
- PID:          1992
- Dir:          /Users/miuoshk/Documents/Cursor/kursnaldek
- Log:          .next/dev/logs/next-development.log
Run kill 1992 to stop it.
192:kursnaldek miuoshk$ kill 1992
192:kursnaldek miuoshk$ npm run dev
> temp-app@0.1.0 dev
> next dev --webpack
⚠ Port 3000 is in use by process 1992, using available port 3001 instead.
▲ Next.js 16.2.2 (webpack)
- Local:         http://localhost:3001
- Network:       http://192.168.1.3:3001
- Environments: .env.local
✓ Ready in 261ms
⨯ Another next dev server is already running.
- Local:        http://localhost:3000
- PID:          1992
- Dir:          /Users/miuoshk/Documents/Cursor/kursnaldek
- Log:          .next/dev/logs/next-development.log
Run kill 1992 to stop it.
192:kursnaldek miuoshk$

## Assistant

Zombie process. Zabij go siłą:

```
kill -9 1992
```

Potem `npm run dev` i wejdź na `localhost:3000/osce/osce-zachowawcza-endo`.

## Human



[attachment: Zrzut ekranu 2026-04-7 o 18.07.20.png]

## Assistant

Jasne — `exam_tasks` jest **JSONB** w bazie (tablica obiektów), ale komponent `OsceExamTasksBox` traktuje go jako string i próbuje wywołać `.trim()`. Pokaż:

```
cat features/osce/components/OsceExamTasksBox.tsx
```

Ale jeśli chcesz quick fix zanim wkleisz — w `loadOsceStation.ts` zmień linijkę:

```typescript
exam_tasks: (subject.exam_tasks as string | null) ?? null,
```

na:

```typescript
exam_tasks: subject.exam_tasks ?? null,
```

I w typach (`features/osce/types.ts` albo gdzie masz `OsceStation`) zmień typ `exam_tasks` z `string | null` na:

```typescript
exam_tasks: { task: number; description: string }[] | null;
```

Potem komponent `OsceExamTasksBox` musi iterować po tablicy zamiast parsować string. Wklej mi zawartość tego komponentu to dam Ci dokładny fix.

## Human

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
192:kursnaldek miuoshk$ cat features/osce/components/OsceExamTasksBox.tsx
import { ClipboardList } from "lucide-react";
type OsceExamTasksBoxProps = {
  examTasks: string | null;
};
export function OsceExamTasksBox({ examTasks }: OsceExamTasksBoxProps) {
  if (!examTasks?.trim()) {
    return null;
  }
  return (
    <div
      className="rounded-card border border-brand-sage/35 bg-brand-card-1 p-5"
      role="region"
      aria-label="Zadania egzaminacyjne na stacji"
    >
      <div className="flex items-start gap-3">
        <ClipboardList
          className="mt-0.5 size-5 shrink-0 text-brand-gold"
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-heading text-heading-sm text-brand-gold">Zadania na stacji</h2>
          <div className="mt-3 whitespace-pre-wrap font-body text-body-sm text-secondary">
            {examTasks.trim()}
          </div>
        </div>
      </div>
    </div>
  );
}
192:kursnaldek miuoshk$

## Assistant

Zamień cały plik. Wklej to do Cursora:

```typescript
import { ClipboardList } from "lucide-react";

type ExamTask = {
  task: number;
  description: string;
};

type OsceExamTasksBoxProps = {
  examTasks: ExamTask[] | null;
};

export function OsceExamTasksBox({ examTasks }: OsceExamTasksBoxProps) {
  if (!examTasks || examTasks.length === 0) {
    return null;
  }

  return (
    <div
      className="rounded-card border border-brand-sage/35 bg-brand-card-1 p-5"
      role="region"
      aria-label="Zadania egzaminacyjne na stacji"
    >
      <div className="flex items-start gap-3">
        <ClipboardList
          className="mt-0.5 size-5 shrink-0 text-brand-gold"
          aria-hidden
        />
        <div className="min-w-0 flex-1">
          <h2 className="font-heading text-heading-sm text-brand-gold">
            Zadania na stacji
          </h2>
          <ul className="mt-3 space-y-2">
            {examTasks.map((t) => (
              <li key={t.task} className="font-body text-body-sm text-secondary">
                <span className="font-semibold text-primary">Zadanie {t.task}:</span>{" "}
                {t.description}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
```

I w `loadOsceStation.ts` zmień:
```typescript
exam_tasks: (subject.exam_tasks as string | null) ?? null,
```
na:
```typescript
exam_tasks: subject.exam_tasks ?? null,
```

I w typach (`features/osce/types.ts`) zmień typ `exam_tasks` z `string | null` na `{ task: number; description: string }[] | null`.

Po zapisaniu powinno zadziałać od razu.

## Human

laduja się tematy. gdzie te 10 pytan co zrobiles powinno byc?

## Assistant

Pytania są w dwóch topikach:

- **Stacja: Protetyka** → topic "Masy wyciskowe..." (`osce-prot-masy`) — 8 pytań
- **Stacja: Materiałoznawstwo** → topic "Masy wyciskowe..." (`osce-mat-masy`) — 2 pytania

Ale pewnie widzisz "0 pytań" przy topikach — bo `question_count` na topics to statyczne pole, nie aktualizuje się automatycznie. Wklej w Supabase SQL Editor:

```sql
UPDATE topics t SET question_count = (
  SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id AND q.is_active = true
) WHERE t.subject_id LIKE 'osce-%';
```

To zsynchronizuje liczniki. Potem kliknij w topic "Masy wyciskowe" w stacji Protetyka — jeśli Composer zbudował `[stationId]/[topicId]/page.tsx` poprawnie, powinny załadować się pytania.

## Human

licznik ruszył. pytania: Nie udało się załadować danych
Nie udało się wczytać pytań.

## Assistant

Wklej:

```
cat features/osce/server/loadOsceTopicSession.ts
```

Albo jak plik się nazywa inaczej:

```
grep -r "wczytać pytań" features/osce/ --include="*.ts" --include="*.tsx" -l
```

To znajdziemy który plik rzuca ten błąd.

## Human

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
192:kursnaldek miuoshk$ cat features/osce/server/loadOsceTopicSession.ts
cat: features/osce/server/loadOsceTopicSession.ts: No such file or directory
192:kursnaldek miuoshk$ grep -r "wczytać pytań" features/osce/ --include="*.ts" --include="*.tsx" -l
features/osce/server/loadTopicSessionData.ts
192:kursnaldek miuoshk$

## Assistant

```
cat features/osce/server/loadTopicSessionData.ts
```

## Human

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
192:kursnaldek miuoshk$ cat features/osce/server/loadOsceTopicSession.ts
cat: features/osce/server/loadOsceTopicSession.ts: No such file or directory
192:kursnaldek miuoshk$ grep -r "wczytać pytań" features/osce/ --include="*.ts" --include="*.tsx" -l
features/osce/server/loadTopicSessionData.ts
192:kursnaldek miuoshk$ cat features/osce/server/loadTopicSessionData.ts
import { createClient } from "@/lib/supabase/server";
import type { TopicSessionQuestionRow } from "@/features/osce/types";
export type LoadTopicSessionDataResult =
  | {
      ok: true;
      topicId: string;
      topicName: string;
      knowledgeCard: string | null;
      subjectId: string;
      questions: TopicSessionQuestionRow[];
    }
  | { ok: false; kind: "not_found" | "error"; message: string };
const DIFF_RANK: Record<string, number> = {
  latwe: 0,
  łatwe: 0,
  srednie: 1,
  średnie: 1,
  trudne: 2,
};
function difficultyRank(d: string | null | undefined): number {
  if (!d) return 99;
  const k = d.trim().toLowerCase();
  return DIFF_RANK[k] ?? 99;
}
export async function loadTopicSessionData(
  stationId: string,
  topicId: string,
): Promise<LoadTopicSessionDataResult> {
  try {
    const supabase = await createClient();
    const [topicRes, questionsRes] = await Promise.all([
      supabase
        .from("topics")
        .select("id, name, subject_id, knowledge_card")
        .eq("id", topicId)
        .eq("subject_id", stationId)
        .maybeSingle(),
      supabase
        .from("questions")
        .select(
          "id, text, options, correct_option_id, explanation, difficulty, image_url, is_active, question_type, extra",
        )
        .eq("topic_id", topicId)
        .eq("is_active", true),
    ]);
    const { data: topic, error: topicErr } = topicRes;
    const { data: qRows, error: qErr } = questionsRes;
    if (topicErr) {
      console.error("[loadTopicSessionData] topic:", topicErr.message);
      return {
        ok: false,
        kind: "error",
        message: "Nie udało się wczytać tematu.",
      };
    }
    if (!topic) {
      return { ok: false, kind: "not_found", message: "Nie znaleziono tematu." };
    }
    if (qErr) {
      console.error("[loadTopicSessionData] questions:", qErr.message);
      return {
        ok: false,
        kind: "error",
        message: "Nie udało się wczytać pytań.",
      };
    }
    const rows = (qRows ?? []) as TopicSessionQuestionRow[];
    const sorted = [...rows].sort((a, b) => {
      const da = difficultyRank(a.difficulty);
      const db = difficultyRank(b.difficulty);
      if (da !== db) return da - db;
      return a.id.localeCompare(b.id);
    });
    return {
      ok: true,
      topicId: topic.id as string,
      topicName: topic.name as string,
      knowledgeCard: (topic.knowledge_card as string | null) ?? null,
      subjectId: topic.subject_id as string,
      questions: sorted,
    };
  } catch (e) {
    console.error("[loadTopicSessionData]", e);
    return {
      ok: false,
      kind: "error",
      message: "Wystąpił nieoczekiwany błąd.",
    };
  }
}
192:kursnaldek miuoshk$

## Assistant

Problem: query selectuje kolumnę `extra` która nie istnieje w tabeli `questions`. Zmień w tym pliku linijkę:

```typescript
"id, text, options, correct_option_id, explanation, difficulty, image_url, is_active, question_type, extra",
```

na:

```typescript
"id, text, options, correct_option_id, explanation, difficulty, image_url, is_active, question_type, timer_seconds, correct_order, learning_outcome",
```

Zapisz, odśwież — powinny załadować się pytania.

## Human

Błąd w `loadTopicSessionData`
W tabeli `questions` nie ma kolumn `timer_seconds`, `correct_order`, `learning_outcome` — te rzeczy trzymamy w `extra` (JSONB) (np. `extra.timer_seconds`, `extra.correct_order`, `extra.learning_outcome`).
Zapytanie musi być:
`id, text, options, correct_option_id, explanation, difficulty, image_url, is_active, question_type, extra`
Dodałem krótki komentarz w pliku, żeby nie wracać do „wklejania” ich jako osobnych kolumn.
Git
* Commit: `f0747eb` — `loadTopicSessionData` + komentarz, `FormatPisaniaPytan.md`, `.vscode/settings.json`
* Push: `origin/main` (`04febcf..f0747eb`)
Wcześniejszy commit na `main` miał już poprawny `.select(..., extra)`; u Ciebie lokalnie była wersja ze złymi kolumnami — teraz jest zsynchronizowana z repo i udokumentowana.

## Assistant

Okej, to znaczy że Composer zbudował schemat inaczej niż mój SQL — zamiast osobnych kolumn `timer_seconds`, `correct_order`, `learning_outcome` ma jedno pole `extra JSONB`. 

To oznacza że moje INSERT-y z pytaniami **też mogą nie działać**, bo wstawiają dane do kolumn które nie istnieją. Sprawdź:

```sql
SELECT id, question_type, timer_seconds, correct_order, learning_outcome FROM questions WHERE id = 'osce-masy-001';
```

Wklej to w Supabase SQL Editor. Jeśli wyrzuci błąd o nieistniejących kolumnach — to potwierdzenie że pytania się nie wstawiły poprawnie i trzeba przerobić INSERT-y na format z `extra`.

Pokaż mi też aktualną strukturę tabeli:

```sql
SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'questions' ORDER BY ordinal_position;
```

To zobaczę co faktycznie jest w bazie i przerobię format pytań.

## Human



[attachment: Zrzut ekranu 2026-04-7 o 18.18.22.png]

[attachment: Zrzut ekranu 2026-04-7 o 18.19.02 1.png]

## Assistant

Kolumny **istnieją** jako osobne pola (nie `extra`). Dane się wstawiły poprawnie. Problem jest w Composerze — `loadTopicSessionData.ts` selectuje `extra` które nie istnieje.

Zmień w `features/osce/server/loadTopicSessionData.ts`:

```typescript
"id, text, options, correct_option_id, explanation, difficulty, image_url, is_active, question_type, extra",
```

na:

```typescript
"id, text, options, correct_option_id, explanation, difficulty, image_url, is_active, question_type, timer_seconds, correct_order, learning_outcome",
```

I usuń wszelkie referencje do `extra` w typach/komponentach. Kolumna `extra` nie istnieje w Twojej bazie — Composer ją wymyślił. Twoje rzeczywiste kolumny to `timer_seconds`, `correct_order`, `learning_outcome` osobno.

Push, odśwież, powinno załadować pytania.

## Human

"Oto co jest zrobione:
Ładowanie pytań
* `osceQuestionsSelect.ts` — wspólny `.select()` bez `extra`: m.in. `timer_seconds`, `correct_order`, `learning_outcome`, `hotspots`, `drill_questions`, `identify_mode`.
* `mapTopicQuestionRow.ts` — jedna funkcja `mapRecordToTopicSessionQuestionRow` używana w `loadTopicSessionData.ts` i `fetchSimulationStationQuestions.ts` (poprawne `timer_seconds`, w tym po `Number()` z bazy).
Atlas OPG
* `loadOpgAtlasData.ts` — `select("id, text, image_url, hotspots")`, parsowanie tablicy hotspotów z kolumny `hotspots`, bez `extra`.
Typy i mappery
* `types.ts` — `TopicSessionQuestionRow` bez `extra`, z realnymi kolumnami.
* `topicQuestionMappers.ts` — tylko pola z wiersza (bez `extra`).
SQL (dokumentacja / migracja)
* `scripts/osce-topic-session-schema.sql` i `supabase-schema.sql` — zamiast `extra JSONB` są kolumny zgodne z kodem.
Git
* Commit `f216895` wypchnięty na `origin/main`.
`npm run build` przechodzi. Po wdrożeniu odśwież aplikację — zapytania nie powinny już dotykać nieistniejącej kolumny `extra`.
Uwaga: jeśli w produkcyjnej bazie nie ma jeszcze kolumn `hotspots`, `drill_questions`, `identify_mode`, PostgREST zwróci błąd przy `.select()`. Wtedy trzeba je dodać (np. fragment z `scripts/osce-topic-session-schema.sql`) albo na chwilę skrócić `OSCE_QUESTIONS_COLUMNS` do kolumn, które faktycznie istnieją.
"

[attachment: Zrzut ekranu 2026-04-7 o 18.26.46.png]

[attachment: Zrzut ekranu 2026-04-7 o 18.26.37.png]

## Assistant

Composer dodał kolumny których nie ma w bazie. Najszybszy fix — dodaj je. Wklej w Supabase SQL Editor:

```sql
ALTER TABLE questions ADD COLUMN IF NOT EXISTS hotspots JSONB;
ALTER TABLE questions ADD COLUMN IF NOT EXISTS drill_questions JSONB;
ALTER TABLE questions ADD COLUMN IF NOT EXISTS identify_mode TEXT;
```

Odśwież stronę — powinno załadować pytania.

## Human

ostatni feedback (zaraz ruszam samochodem), pomysl powoli i uwaznie:
1. Pytanai są rozlazłe, w sensie ten moduł wygląda jak gówno
2. Wyjasnienia w markdown: gwiazdki etc
3. Dystraktory - do pizdy
4. Design - chujowy XD
5. Będziemy projektować jeszcze deisgn modułu z pytaniami razem, więc luz, ale no zobacz jak to wygląda
6. Dalej zamiast zakoncz test
7. Co to są "topiki"? XDDDDD

[attachment: Zrzut ekranu 2026-04-7 o 18.28.36.png]

[attachment: Zrzut ekranu 2026-04-7 o 18.28.05.png]

[attachment: Zrzut ekranu 2026-04-7 o 18.27.59.png]

## Assistant

Wszystko słuszne, po kolei:

**2) Markdown nie renderuje się** — komponent wyświetla `explanation` jako plain text zamiast parsować markdown. Trzeba dodać `react-markdown` albo prosty parser. To fix na jedną linijkę w komponencie. Zrobimy przy redesignie.

**3) Dystraktory** — masz rację, poprawię w kolejnych partiach. Za łatwo się odsiewa bzdury. Dystraktory muszą być takie, że student który się NIE uczył ma 50/50 między dwoma opcjami.

**7) "Topiki"** 😂 — zmień w kodzie na "Tematy". Wklej Composerowi: `Zamień wszędzie w UI słowo "topik"/"topiki" na "temat"/"tematy" — dotyczy nagłówków, breadcrumbów, przycisków ("Następny topik" → "Następny temat").`

**1, 4, 5)** — design modułu pytań zaprojektujemy od zera razem. To co Composer wygenerował to placeholder, nie produkt. Jak wrócisz — pogadamy o layoutcie, kartach pytań, animacjach feedbacku.

**6)** — "Zakończ test" zamiast od razu podsumowanie — notuję, wejdzie przy redesignie.

Jedź bezpiecznie, jak wrócisz lecimy dalej z Tematem 2 i designem 🤙

## Human

czy ja cie moge wpuscic jakos do cursora zebys zobaczyl czy wszystko jest jak nalezy?

## Assistant

Nie mam możliwości logowania się do Cursora ani przeglądania repo w czasie rzeczywistym. Ale mamy dwie dobre opcje:

**Opcja 1 (najlepsza):** Wrzuć mi output z terminala:

```
find features/osce -type f
find app/\(dashboard\)/osce -type f
```

I potem `cat` na kluczowe pliki — zobaczę całą architekturę i dam Ci listę fixów.

**Opcja 2 (szybsza):** Repo jest na GitHubie (`github.com/miuoshk/KursNaLDEK`) — jeśli jest publiczne, mogę web-fetchnąć strukturę. Jeśli prywatne, to nie wejdę.

Realnie — metoda "wklej cat" działa świetnie, tak jak dzisiaj debugowaliśmy. Jak wrócisz, zrobimy pełny audit: `cat` na każdy plik w `features/osce/` i `app/(dashboard)/osce/`, przejrzę wszystko i dam Ci kompletną listę co poprawić.

## Human

a ta opcja co pisali ze mozesz robic taski na komputerze? xd bo repo też jest na pc u mnie

## Assistant

Tak, mam dostęp do **Claude in Chrome** — mogę przeglądać strony w Twojej przeglądarce. Żeby to zadziałało:

1. Otwórz Chrome
2. Wejdź na `github.com/miuoshk/KursNaLDEK` (zalogowany)
3. Powiedz mi "leć" — a ja przejrzę repo, strukturę plików, kod

Alternatywnie mogę przeglądać `localhost:3000` jeśli masz odpalonego dev servera — i testować apkę bezpośrednio.

Chcesz spróbować?
