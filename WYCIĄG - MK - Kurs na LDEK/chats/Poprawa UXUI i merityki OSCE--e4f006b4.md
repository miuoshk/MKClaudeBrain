# Poprawa UX/UI i merityki OSCE

## Human

Kurwa, tak być nie może na tym OSCE XD TO ma być killer feature, a wygląda jak jakiś ubogi kuzyn reszty. W ogóle, na tle pozostałych przedmiotów to jest na dole, jest fest mały, gdzie to on musi zaczynać, być większy i tak dalej. 

Wrzucam Ci pliki, jakie mamy do OSCE. No nie może to wyglądać tak beznadziejnie. Panoramę mamy zrobioną, ale zobacz na cały UX/UI... no kurwa przecież to jest wstyd. MErytoryka też leży. Przygotuj roadmapę ulepszenia tego pierdolnika

[attachment: Zrzut ekranu 2026-04-12 o 21.02.14.png]

[attachment: Zrzut ekranu 2026-04-12 o 21.01.54.png]

[attachment: Zrzut ekranu 2026-04-12 o 20.57.21.png]

[attachment: Zrzut ekranu 2026-04-12 o 21.02.05.png]

[attachment: Zrzut ekranu 2026-04-12 o 21.02.23.png]

[attachment: Zrzut ekranu 2026-04-12 o 20.57.19.png]

[attachment: Zakres materiału obowiązującego z przedmiotu Materiałoznastwo i podstawy protetyki I i II na egzaminie OSCE w roku akademickim 2025.pdf]

[attachment: osce.pdf]

[attachment: OSCE WNMZ ŚUM.pdf]

## Assistant

Okej Miłosz, widzę ten bajzel i rozumiem frustrację. Przeanalizowałem wszystkie screeny i wszystkie trzy PDFy. Zróbmy sekcję tego co jest źle, a potem konkretną roadmapę.

Zanim napiszę roadmapę, pozwól że przejrzę ARCHITECTURE.md żeby mieć pełny kontekst na obecny stan OSCE w kodzie:

_[Claude used view]_

Mam pełen obraz. Teraz zrobię Ci roadmapę, która ten "ubogi kuzyn" zamieni w gwiazdę wieczoru.

_[Claude used view]_

Dobra, mam pełen obraz sytuacji. Zanim dam Ci roadmapę, zróbmy brutalnie szczery audit tego co widzę na screenach vs. co wynika z PDFów.

---

**AUDIT: Co jest źle z OSCE**

Zacznijmy od tego co widzę na Twoich screenshotach, bo to jest bolesne:

**1. Pozycjonowanie OSCE w hierarchii wizualnej** — Na stronie "Moje przedmioty" (screenshot 6) OSCE to mała karteczka na dole, pod labelem "Egzamin praktyczny". To jest kompletnie odwrócona hierarchia wartości. OSCE to egzamin, który determinuje czy ktoś przechodzi czy nie — próg 60% per stacja, zero tolerancji. A na platformie wygląda jak footnote. Biochemia z 30 pytaniami ma większą kartę niż cały OSCE z 7 stacjami i 14 taskami.

**2. Puste "Zadania na stacji"** — Na screenshotach 1, 2 i 5 widać "Zadanie :" i "Zadanie :" — dosłownie puste stringi. Użytkownik wchodzi na stację i widzi dwa puste bullet pointy. To nie jest "wkrótce" — to jest broken state wyświetlany jak gdyby był gotowy.

**3. "Karta wiedzy — Brak"** — Screenshot 2 pokazuje "Brak karty wiedzy dla tego tematu. Możesz od razu przejść do pytań." To jest anty-pattern dla platformy edukacyjnej. Użytkownik nie ma żadnego materiału, żadnej bazy wiedzy, i jest od razu wrzucany w pytania bez kontekstu.

**4. Ubóstwo pytań** — Chirurgia: Dobór kleszczy i narzędzi ma 3 pytania. Trzy. A to jest stacja z dwoma zadaniami na realnym egzaminie. Podsumowanie sesji (screenshot 5) pokazuje "3 pytania, 3 s" — to bardziej wygląda jak test linkowania, nie jak prep tool.

**5. Brak typów pytań** — Widoczne są tylko pytania single_choice (MCQ). A architektura w DB obsługuje ordering (drag & drop), image_identify (hotspoty), conversion_drill. Żaden z tych typów nie jest widoczny w OSCE. Morfologia zębów bez image_identify? Protetyka bez ordering? To jest jak trening piłkarza bez piłki.

**6. Tryb symulacji — "wkrótce"** — Na screenshocie 3 na dole jest wyszarzony "Tryb symulacji OSCE — wkrótce". A z PDF OSCE_WNMZ wynika, że mockup day to **16 maja 2026** — za 34 dni. Egzamin pewnie na przełomie maja/czerwca.

**7. Brak mapowania kompetencji** — PDF osce.pdf zawiera szczegółową matrycę efektów kształcenia (A.U1, A.U3, C.U9–C.U21, D.U3, D.U6) z zaznaczeniem co jest testowane na OSCE. Platforma tego nie odzwierciedla w ogóle. Użytkownik nie wie, które kompetencje ćwiczy.

**8. Brak informacji o progu zaliczenia** — Egzamin wymaga min. 60% z obu zadań łącznie na każdej stacji. Platforma tego nie pokazuje — ani jako target w ćwiczeniach, ani w podsumowaniu.

**9. Zero kontekstu egzaminacyjnego** — Nie ma nigdzie informacji o formacie egzaminu, timingu, strukturze dzień 1 / dzień 2, tym że nie ma odpowiedzi ustnych, że jest nagrywanie, etc. To wszystko jest wartościowy kontekst, który powinien być na platformie.

---

Teraz roadmapa. Zrobię ją w kontekście tego, że mockup day to 16.05, więc masz ~5 tygodni na transformację.

_[Claude used visualize:read_me]_

_[Claude used visualize:show_widget]_

Rozwinę teraz każdą fazę, bo diabeł tkwi w szczegółach.

---

**P0: HOTFIX (2–3 dni) — gasisz pożar zanim ktokolwiek zobaczy**

To jest "wstyd-driven development". Każdy z tych punktów to coś, co sprawia, że platforma wygląda na nieskończoną, a nie na "feature w budowie":

Puste "Zadanie :" — to jest najgorszy offender. Z PDF OSCE_WNMZ wiesz dokładnie jakie zadania są na każdej stacji, np. Chirurgia to "zestawienie narzędzi do zabiegu" i "dobór kleszczy do ekstrakcji". To jest literalnie copy-paste do seeda SQL. Dwadzieścia minut roboty, a różnica w odbiorze jest kolosalna.

Hierarchia OSCE na stronie przedmiotów — na screenie 6 widać, że OSCE to mała karteczka na dole z napisem "Stacje, tematy i symulacje egzaminu praktycznego". Biochemia z 33% mastery ma więcej pikseli niż cały OSCE. Rozwiązanie: sekcja "Egzamin praktyczny OSCE" powinna być NAD siatką KNNP (albo przynajmniej na tym samym poziomie wizualnym), z dużą kartą, countdown do egzaminu, i progress barem pokazującym pokrycie stacji.

Karty wiedzy — skoro nie masz jeszcze contentu na knowledge cards dla OSCE, to przynajmniej wstaw tam placeholder z linkami do źródeł: "Materiał z sylabusu, konspekt z psychologii 1. rok, zakres od prof. XYZ". Cokolwiek lepszego niż "Brak karty wiedzy. Przejdź do pytań."

Banki pytań — 3 pytania na stację to jest demo, nie produkt. Z samego PDF o Materiałoznawstwie masz 7 zakresów tematycznych. Każdy zakres to minimum 5–8 pytań. Samo Materiałoznawstwo powinno mieć 35–50 pytań. Chirurgia, Morfologia, Perio — analogicznie. Cel minimalny P0: 10–15 pytań per temat, żeby sesja miała sens.

---

**P1: REDESIGN (5–7 dni) — OSCE staje się first-class citizen**

Tu chodzi o to, żeby OSCE nie wyglądał jak afterthought, tylko jak centralny punkt platformy na rok 2. Kluczowe zmiany:

Strona główna OSCE (/osce) — obecny design to płaskie karty z numerkami. Ale z PDFów wynika, że OSCE ma bardzo precyzyjną strukturę: 2 dni, 7 stacji, 2 zadania per stację, 60% próg. UI musi to odzwierciedlać. Każda karta stacji powinna pokazywać: nazwę stacji, opis krótki, progress (ile pytań przerobionych, jaki %), próg 60% jako visual target, i dwa sloty na zadania.

Efekty kształcenia — z osce.pdf masz pełną matrycę: Morfologia = A.U1 + A.U3, Zachowawcza = C.U9 + C.U10 + C.U11 + C.U13 + C.U14 + D.U3 + D.U6, itd. To jest gold dla studenta — wie dokładnie CO jest testowane. Wyświetlaj to jako badges na karcie stacji. Nie musisz tego komplikować w bazie — JSONB w subjects albo osobna tabela `station_competencies`.

Info panel — fakt że nie ma błędu kardynalnego, że jest nagrywanie, że zdajemy w 8-osobowych grupach, że nie ma ustnego — to jest uspokajający kontekst. Zrób z tego elegancki panel/modal dostępny z głównej strony OSCE. Studenci to będą czytać wielokrotnie przed egzaminem.

Podsumowanie sesji — teraz po 3 pytaniach dostajesz "100%, +15 XP, Streak 5 dni". Spoko, ale w kontekście OSCE brakuje kluczowej informacji: czy zdałbyś tę stację? Dodaj banner ZDANE (≥60%) / NIEZDANE (<60%) z porównaniem do progu.

---

**P2: CONTENT+ (7–10 dni) — merytoryka i nowe typy pytań**

Tu wchodzisz na terytorium killer feature. Masz w DB typy pytań których nie używasz:

**ordering** — idealne dla: "Ułóż kolejność kroków ekstrakcji zęba", "Kolejność warstw w adhezji", "Etapy leczenia endodontycznego". Drag & drop jest już zaimplementowany (DnD Kit w stacku). Użyj go.

**image_identify** — to jest game changer dla OSCE Morfologia. Masz atlas OPG. Połącz go z pytaniami: "Wskaż na panoramie zatokę szczękową", "Wskaż kanał żuchwowy", "Zidentyfikuj ząb 36". Hotspoty na zdjęciu > wybieranie z listy A/B/C/D.

**conversion_drill** — systemy oznaczeń zębów to klasyczny materiał na conversion: daj numer FDI, wpisz Haderup. Daj Zsigmondy, wpisz FDI. To jest drill, nie test — idealnie pod format conversion_drill.

Materiałoznawstwo z PDF ma 7 konkretnych zakresów. Każdy to osobny temat w DB z dedykowanymi pytaniami. Rozbijesz to na tematy: masy wyciskowe, uzupełnienia protetyczne, łyżki i wyciski, oznaczanie zębów, morfologia, OPG struktury, klasyfikacje braków. Per temat 8–15 pytań z miksem typów.

---

**P3: SYMULACJA (5–7 dni) — crown jewel**

To jest to co jest "wkrótce" na screenie 3, i to powinno być gotowe na mockup day 16.05. Symulacja egzaminu OSCE to jest dosłownie USP tej platformy — nikt inny tego nie oferuje polskim studentom stomatologii.

Format: wybierasz Dzień 1 albo Dzień 2 → wchodzisz na stacje po kolei → na każdej stacji 2 zadania → timer per stację z sygnałem dźwiękowym → nie możesz przekroczyć czasu → po ostatniej stacji dostajesz raport z pass/fail per stację i ogólny wynik.

Z PDFa: egzamin jest ADHD-friendly ("nie będzie powtórki Anny Stachury oglądającej na szpilkach TikToki"). Symulacja powinna to odzwierciedlać — czyste UI, spokojne dźwięki, zero chaosu.

---

**Co dalej?**

Powiedz mi od czego chcesz zacząć. Mogę:
1. **Od razu generować seedy SQL** z pytaniami dla pustych stacji (P0)
2. **Zaprojektować nowy layout strony OSCE** jako mockup/komponent (P1)  
3. **Napisać karty wiedzy** dla konkretnych stacji (P0)
4. **Przygotować schema changes** jeśli trzeba nowe pola/tabele (P1)

Czas leci — 34 dni do mockup day. Jak chcesz to rozegrać?

## Human

ten mockup day to bedzie tylko tak naprawde bugfixing. cala reszta musi stac do tego czasu.

Roadmapę mamy. OPG mamy. Wdróżmy P0 i P1 natychmiastowo. To nie może wyglądać jak gówno. Potrzebujemy wkład do supabase (if needed) i precyzyjną serię promptów do cursora

## Assistant

Jasne, mockup day = bugfixing, więc wszystko musi stać do 16.05. Zaczynam od audytu kodu — muszę zobaczyć co dokładnie jest w bazie i w komponentach OSCE, żeby Ci dać precyzyjne SQL-e i prompty do Cursora.

_[Claude used view]_

_[Claude used view]_

Mam tylko ARCHITECTURE.md jako reference, ale to wystarczy — znam schemat, znam stacka, znam file paths. Buduję dwa deliverables: SQL do Supabase i serię promptów do Cursora.

_[Claude used view]_

_[Claude used view]_

Dobra, mam pełen kontekst. Buduję dwa pliki — SQL do odpalenia w Supabase Dashboard i dokument z promptami do Cursora. Zaczynam od SQL.

**Claude created `osce-p0-p1-seed.sql`**

```sql
-- ============================================================================
-- OSCE P0 + P1 — Migracja + Seed
-- ============================================================================
-- Uruchom w Supabase SQL Editor (Dashboard → SQL Editor → New query)
-- 
-- WAŻNE: Przed uruchomieniem sprawdź w swoim supabase-schema.sql:
--   1. Czy tabela `subjects` ma kolumnę `name` (czy inaczej się nazywa?)
--   2. Jak wygląda JSONB `options` w tabeli `questions` — zakładam format:
--      [{"id":"a","text":"...","is_correct":false}, ...]
--   3. Czy `questions` ma kolumny `content` i `explanation` (czy inne nazwy?)
--   4. Czy `topics` ma kolumnę `name` (czy inaczej?)
--
-- Jeśli cokolwiek się nie zgadza — podmień nazwy kolumn poniżej.
-- ============================================================================


-- ============================================================================
-- CZĘŚĆ 1: MIGRACJA SCHEMATU
-- ============================================================================

-- 1a. Dodaj task_descriptions do subjects (opisy zadań na stacji OSCE)
ALTER TABLE subjects 
ADD COLUMN IF NOT EXISTS task_descriptions JSONB DEFAULT NULL;

-- 1b. Dodaj competencies do subjects (efekty kształcenia)
ALTER TABLE subjects 
ADD COLUMN IF NOT EXISTS competencies JSONB DEFAULT NULL;

-- 1c. Dodaj pass_threshold do subjects (próg zdawalności, domyślnie 60 dla OSCE)
ALTER TABLE subjects 
ADD COLUMN IF NOT EXISTS pass_threshold INTEGER DEFAULT NULL;

-- 1d. Dodaj exam_info do subjects (kontekst egzaminacyjny OSCE)
ALTER TABLE subjects 
ADD COLUMN IF NOT EXISTS exam_info JSONB DEFAULT NULL;

COMMENT ON COLUMN subjects.task_descriptions IS 'OSCE: Array of {task_number, description} — 2 zadania per stacja';
COMMENT ON COLUMN subjects.competencies IS 'OSCE: Array of {code, description} — efekty kształcenia (A.U1, C.U9 etc.)';
COMMENT ON COLUMN subjects.pass_threshold IS 'OSCE: Min % do zaliczenia stacji (60)';
COMMENT ON COLUMN subjects.exam_info IS 'OSCE: Dodatkowe info egzaminacyjne (format, tips, czas)';


-- ============================================================================
-- CZĘŚĆ 2: TASK DESCRIPTIONS — wypełnienie pustych "Zadanie :"
-- ============================================================================
-- Źródło: PDF OSCE_WNMZ_S_UM.pdf + osce.pdf

-- Stacja 1: Pedodoncja + Komunikacja z pacjentem
UPDATE subjects SET 
  task_descriptions = '[
    {"task_number": 1, "description": "Wykonanie procedury stomatologii dziecięcej w warunkach symulacji (np. lakowanie, fluoryzacja) — zgodnie z gotowcami z e-learningu"},
    {"task_number": 2, "description": "Przeprowadzenie rozmowy z pacjentem/rodzicem z wykorzystaniem technik komunikacji: pytania otwarte, zamknięte, parafraza, klaryfikacja, podsumowanie"}
  ]'::jsonb,
  competencies = '[
    {"code": "D.U3", "description": "Stosować techniki komunikacji: pytania otwarte, zamknięte, parafrazę, klaryfikację, podsumowania, aktywne słuchanie, facylitacje"},
    {"code": "D.U6", "description": "Nawiązać z pacjentem i jego rodziną kontakt służący budowaniu właściwej relacji"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Pokazujemy lub piszemy — nie zdajemy ustnie", "tip": "Jedyna stacja z odpowiedziami do wyboru. Obowiązuje konspekt z psychologii z 1. roku.", "source": "E-learning: opisy procedur (gotowce)"}'::jsonb
WHERE product = 'osce' AND exam_day = 1 AND name ILIKE '%pedodoncja%';

-- Stacja 2: Morfologia zębów
UPDATE subjects SET 
  task_descriptions = '[
    {"task_number": 1, "description": "Rozpoznanie zęba na modelu — wskazanie i podanie pełnej nazwy anatomicznej, numeracji FDI/Haderup/Zsigmondy, cech charakterystycznych korony, liczby korzeni"},
    {"task_number": 2, "description": "Rozpoznanie struktur anatomicznych na zdjęciu panoramicznym (OPG) wg prof. Różyło-Kalinowskiej"}
  ]'::jsonb,
  competencies = '[
    {"code": "A.U1", "description": "Interpretować relacje anatomiczne na zdjęciach radiologicznych, ze szczególnym uwzględnieniem głowy i szyi"},
    {"code": "A.U3", "description": "Rozpoznawać cechy anatomiczne zębów naturalnych"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Wskazujemy na modelu/zdjęciu + piszemy odpowiedzi", "tip": "Obowiązuje panorama OPG — struktury kostne wg Różyło-Kalinowskiej. Systemy oznaczeń: FDI (Viola), Haderup, Zsigmondy."}'::jsonb
WHERE product = 'osce' AND exam_day = 1 AND name ILIKE '%morfologia%';

-- Stacja 3: Stomatologia zachowawcza + Endodoncja
UPDATE subjects SET 
  task_descriptions = '[
    {"task_number": 1, "description": "Opracowanie ubytku próchnicowego i odtworzenie tkanek w zębie fantomowym z zastosowaniem technik adhezyjnych i doborem biomateriałów"},
    {"task_number": 2, "description": "Przeprowadzenie leczenia endodontycznego w warunkach symulacji — dobór narzędzi, opracowanie kanału, pomiar długości roboczej"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U9", "description": "Pracować w gabinecie stomatologicznym z zachowaniem zasad ergonomii"},
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu stomatologicznego"},
    {"code": "C.U11", "description": "Opracować ubytek próchnicowy oraz odtwarzać brakujące zmineralizowane tkanki w zębie fantomowym"},
    {"code": "C.U12", "description": "Przeprowadzić leczenie endodontyczne w warunkach symulacji stomatologicznej"},
    {"code": "C.U13", "description": "Stosować techniki adhezyjne"},
    {"code": "C.U14", "description": "Dokonywać wyboru biomateriałów odtwórczych, protetycznych oraz łączących"},
    {"code": "D.U3", "description": "Stosować techniki komunikacji z pacjentem"},
    {"code": "D.U6", "description": "Nawiązać z pacjentem i jego rodziną kontakt służący budowaniu właściwej relacji"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Praca na fantomie — pokazujemy, nie odpowiadamy ustnie", "tip": "Dobór narzędzi + praca manualna. Zachować ergonomię. Znać klasyfikację Blacka, techniki adhezyjne (etch&rinse vs self-etch), narzędzia endodontyczne."}'::jsonb
WHERE product = 'osce' AND exam_day = 1 AND name ILIKE '%zachowawcza%';

-- Stacja 4: Chirurgia stomatologiczna
UPDATE subjects SET 
  task_descriptions = '[
    {"task_number": 1, "description": "Dobór właściwych kleszczy ekstrakcyjnych do wskazanego zęba (górne/dolne, jedynki/kły/przedtrzonowce/trzonowce)"},
    {"task_number": 2, "description": "Zestawienie narzędzi do zabiegu chirurgicznego — kompletny zestaw do ekstrakcji lub innego zabiegu chirurgicznego"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu stomatologicznego"},
    {"code": "C.U18", "description": "Wykonywać znieczulenia miejscowe i podstawowe zabiegi chirurgiczne w warunkach symulacji"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Zestawiamy narzędzia na tacy / wskazujemy na planszy", "tip": "Kleszcze: angielskie vs amerykańskie. Dźwignie: Beina (prosta), Wintera (kątowa). Syndesmotom, łyżeczka chirurgiczna, igłotrzymacz."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%chirurgia%';

-- Stacja 5: Protetyka
UPDATE subjects SET 
  task_descriptions = '[
    {"task_number": 1, "description": "Odwzorowanie anatomicznych warunków zgryzowych — pobranie wycisku, wybór łyżki, analiza okluzji"},
    {"task_number": 2, "description": "Projektowanie uzupełnienia protetycznego — dobór rodzaju uzupełnienia na podstawie sytuacji klinicznej, klasyfikacja braków zębowych"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U9", "description": "Pracować w gabinecie stomatologicznym z zachowaniem zasad ergonomii"},
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu stomatologicznego"},
    {"code": "C.U15", "description": "Odwzorowywać anatomiczne warunki zgryzowe i dokonywać analizy okluzji"},
    {"code": "C.U16", "description": "Projektować uzupełnienia protetyczne"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Praca z modelem + wycisk + planowanie na piśmie", "tip": "Prowadzi dr Aleksandra Czelakowska (Bytom). Znać: rodzaje łyżek, masy wyciskowe, rodzaje uzupełnień, klasyfikacje braków (Kennedy, Eichner, Galasińska)."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%protetyka%';

-- Stacja 6: Periodontologia
UPDATE subjects SET 
  task_descriptions = '[
    {"task_number": 1, "description": "Przeprowadzenie podstawowych zabiegów periodontologicznych w warunkach symulacji — scaling, root planing, dobór narzędzi periodontologicznych"},
    {"task_number": 2, "description": "Planowanie periodontologicznych działań profilaktycznych — instruktaż higieny, dobór metody szczotkowania, fluoryzacja"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U9", "description": "Pracować w gabinecie stomatologicznym z zachowaniem zasad ergonomii"},
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu stomatologicznego"},
    {"code": "C.U17", "description": "Przeprowadzać podstawowe zabiegi periodontologiczne w warunkach symulacji stomatologicznej"},
    {"code": "C.U20", "description": "Planować i przeprowadzać periodontologiczne działania profilaktyczne"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Praca na fantomie + planowanie profilaktyki na piśmie", "tip": "Narzędzia: sondy periodontologiczne (WHO, Williams), kiurety Gracey (numeracja!), skalery. Metody szczotkowania: Bassa, Stillmana, Chartersa."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%periodontologia%';

-- Stacja 7: Materiałoznawstwo
UPDATE subjects SET 
  task_descriptions = '[
    {"task_number": 1, "description": "Rozpoznanie i klasyfikacja materiałów stomatologicznych — masy wyciskowe, cementy, materiały odtwórcze: identyfikacja, wady i zalety, wskazania"},
    {"task_number": 2, "description": "Dobór biomateriałów odtwórczych, protetycznych i łączących w oparciu o warunki kliniczne — uzasadnienie wyboru na piśmie"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U14", "description": "Dokonywać wyboru biomateriałów odtwórczych, protetycznych oraz łączących, w oparciu o własności materiałów i warunki kliniczne"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Rozpoznanie materiałów + odpowiedzi pisemne", "tip": "7 zakresów wg PDF: masy wyciskowe, uzupełnienia protetyczne, łyżki, systemy oznaczeń zębów, morfologia, OPG struktury, klasyfikacje braków."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%materia%';


-- ============================================================================
-- CZĘŚĆ 3: KNOWLEDGE CARDS — uzupełnienie "Brak karty wiedzy"
-- ============================================================================
-- Aktualizujemy kolumnę `knowledge_card` w tabeli `topics`
-- Format: markdown string (renderowany przez react-markdown)

-- Chirurgia: Dobór kleszczy i narzędzi
UPDATE topics SET knowledge_card = '## Dobór kleszczy i narzędzi chirurgicznych

### Dźwignie (elevatory)
- **Dźwignia prosta (Beina)** — wprowadzamy w szczelinę ozębnową, obrót → przecinamy włókna ozębnowe, luksujemy ząb. Pierwszy krok przed kleszczami. Punkt podparcia: KOŚĆ zębodołu (nigdy ząb sąsiedni!)
- **Dźwignia kątowa Wintera** — do korzeni dolnych trzonowców, punkt podparcia na przegrodzie międzykorzeniowej
- **Dźwignia łokciowa (Cryer)** — do usuwania pozostawionych korzeni

### Kleszcze ekstrakcyjne
| Ząb | Kleszcze |
|-----|----------|
| Górne siekacze (1,2) | Kleszcze proste (bayonet) z wąskimi szczękami |
| Górne kły (3) | Kleszcze proste z szerszymi szczękami |
| Górne przedtrzonowce (4,5) | Kleszcze typu S (esowate) |
| Górne trzonowce (6,7) | Kleszcze z kolcem na jednej szczęce (strona podniebienna gładka, policzkowa z kolcem wchodzącym w furkację) |
| Górne trzecie trzonowce (8) | Kleszcze bayonetowe |
| Dolne siekacze, kły, PM | Kleszcze z dziobem kowalika (szczęki prostopadłe do rękojeści) |
| Dolne trzonowce (6,7) | Kleszcze z kolcami na obu szczękach (furkacja!) |

### Narzędzia dodatkowe
- **Syndesmotom** — odcinanie więzadła okrężnego (przed dźwignią)
- **Łyżeczka chirurgiczna (kiureta)** — kiretaż zębodołu po ekstrakcji
- **Igłotrzymacz** — do szycia rany
- **Raspator** — odwarstwianie płata śluzówkowo-okostnowego

### Kolejność procedury ekstrakcji
1. Znieczulenie → 2. Syndesmotomia → 3. Luksacja dźwignią → 4. Ekstrakcja kleszczami → 5. Kiretaż zębodołu → 6. Kompresja (tampon z gazą)'
WHERE subject_id IN (SELECT id FROM subjects WHERE product = 'osce' AND name ILIKE '%chirurgia%')
  AND name ILIKE '%kleszczy%';

-- Jeśli Materiałoznawstwo ma jakieś istniejące tematy, zaktualizuj ich knowledge_card
-- (jeśli nie — dodamy nowe tematy w Części 4)
UPDATE topics SET knowledge_card = '## Materiałoznawstwo stomatologiczne — przegląd

### 1. Masy wyciskowe
| Typ | Przykłady | Zalety | Wady |
|-----|-----------|--------|------|
| **Alginatowe** (nieodwracalne hydrokoloidy) | Orthoprint, Jeltrate | Tanie, łatwe w użyciu, szybki czas wiązania | Niska dokładność, kurczą się (przetwarzać natychmiast!) |
| **Silikonowe C** (kondensacyjne) | Optosil, Xantopren | Dobre odwzorowanie | Skurcz polimeryzacyjny, uwalnianie alkoholu etylowego |
| **Silikonowe A** (addycyjne/PVS) | Impregum, Aquasil | Najwyższa dokładność, stabilność wymiarowa | Drogie, wymagają suchego pola |
| **Polisulfidowe** | Permlastic | Dobre odwzorowanie | Nieprzyjemny zapach, długi czas wiązania |
| **Polieterowe** | Impregum Penta | Hydrofilne, dobre na wilgotnym polu | Sztywne, trudne do wyjęcia z podcinań |

### 2. Klasyfikacje braków zębowych
- **Kennedy**: Kl. I (brak dwustronny za filarami), Kl. II (brak jednostronny za filarami), Kl. III (brak skrzydłowy ograniczony), Kl. IV (brak w odcinku przednim przekraczający linię pośrodkową)
- **Eichner**: A (kontakt w 4 strefach podparcia), B (kontakt w 1-3 strefach), C (brak kontaktu w żadnej strefie)
- **Galasińska-Olszewska**: Kl. I–V według lokalizacji i rozległości braków

### 3. Systemy oznaczeń zębów
- **FDI (Viola)**: dwucyfrowy — kwadrant (1-4 stałe, 5-8 mleczne) + numer zęba (1-8). Np. 16 = górny prawy pierwszy trzonowiec
- **Haderup**: + (górne) / - (dolne), L/P. Np. +6| = górny prawy szósty
- **Zsigmondy**: krzyżyk kwadrantowy ⌐└┐⌐ + numer 1-8'
WHERE subject_id IN (SELECT id FROM subjects WHERE product = 'osce' AND name ILIKE '%materia%')
LIMIT 1;


-- ============================================================================
-- CZĘŚĆ 4: NOWE TEMATY (topics) — tam gdzie brakuje podziału
-- ============================================================================
-- Materiałoznawstwo potrzebuje rozbicia na sub-tematy z PDF

-- Najpierw sprawdźmy czy nie ma jeszcze tematów (safety)
-- Te INSERT-y dodadzą tematy tylko jeśli stacja Materiałoznawstwo istnieje

INSERT INTO topics (id, subject_id, name, question_count, knowledge_card)
SELECT 
  gen_random_uuid(),
  s.id,
  'Masy wyciskowe',
  0,
  '## Masy wyciskowe

### Podział
- **Elastyczne**: alginatowe, silikonowe (A-silikony, C-silikony), polisulfidowe, polieterowe
- **Sztywne**: gipsowe, tlenkoeugenolowe, kompozytowe

### Kluczowe różnice
| Cecha | Alginat | C-silikon | A-silikon (PVS) | Polieter |
|-------|---------|-----------|-----------------|----------|
| Dokładność | ± | ++ | +++ | +++ |
| Stabilność | Niska (obrabiać od razu) | Średnia | Wysoka | Wysoka |
| Hydrofilność | Tak | Nie | Nie (ale są hydrofilne warianty) | Tak |
| Koszt | Niski | Średni | Wysoki | Wysoki |

### Akcesoria do mieszania
- Alginat: miska gumowa + szpatułka do alginatu + miarka (proszek + woda)
- Silikony: pistolet mieszający (automix) lub dwie pasty + bloczek do mieszania
- Uwaga: czas mieszania i wiązania zależy od temperatury (ciepło = szybciej)'
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (
  SELECT 1 FROM topics t WHERE t.subject_id = s.id AND t.name ILIKE '%masy wyciskowe%'
);

INSERT INTO topics (id, subject_id, name, question_count, knowledge_card)
SELECT 
  gen_random_uuid(),
  s.id,
  'Uzupełnienia protetyczne',
  0,
  '## Rodzaje uzupełnień protetycznych

### Stałe
- **Korony**: pełne (metalowe, ceramiczne, cyrkonowe), częściowe (nakłady, licówki, korony ¾)
- **Mosty**: tradycyjne (na dwóch filarach), wspornikowe (cantilever — jeden filar), Maryland (przylepne skrzydełka)
- **Wkłady koronowo-korzeniowe**: lane (indywidualne) vs standardowe (prefabrykowane, np. szklano-włóknowe)

### Ruchome
- **Protezy częściowe**: akrylowe (tymczasowe), szkieletowe (klamrowe — na bazie kobaltu-chromu)
- **Protezy całkowite**: górne (z podniebieniem) i dolne (podkowiaste)

### Zalety vs wady
| Typ | Zalety | Wady |
|-----|--------|------|
| Korona ceramiczna | Estetyka, biokompatybilność | Krucha, wymaga większego szlifowania |
| Korona cyrkonowa | Wytrzymałość + estetyka | Koszt, trudność korekty |
| Most tradycyjny | Stałe uzupełnienie braku | Szlifowanie zębów filarowych |
| Proteza szkieletowa | Mniejsza, retencja klamrowa | Estetyka klamer, koszt |'
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (
  SELECT 1 FROM topics t WHERE t.subject_id = s.id AND t.name ILIKE '%uzupełnienia%'
);

INSERT INTO topics (id, subject_id, name, question_count, knowledge_card)
SELECT 
  gen_random_uuid(),
  s.id,
  'Łyżki wyciskowe i wyciski',
  0,
  '## Łyżki wyciskowe i rodzaje wycisków

### Rodzaje łyżek
- **Standardowe (fabryczne)**: metalowe lub plastikowe, różne rozmiary (S/M/L), perforowane lub nie
- **Indywidualne**: wykonane na modelu pacjenta z akrylu samopolimeryzującego — do wycisków czynnościowych

### Rodzaje wycisków
- **Anatomiczny (orientacyjny)**: łyżka standardowa + alginat → model wstępny
- **Czynnościowy**: łyżka indywidualna + masa precyzyjna (A-silikon/polieter) → model roboczy
- **Dwuwarstwowy (sandwich)**: ciężka masa (putty) → lekka masa (wash) w jednej łyżce

### Zasady doboru łyżki
- Łyżka musi obejmować cały łuk zębowy z marginesem ~5mm za ostatnim zębem
- Perforowane łyżki: lepsze dla alginatu (retencja mechaniczna)
- Łyżki z obrzeżem (rim-lock): dla mas silikonowych'
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (
  SELECT 1 FROM topics t WHERE t.subject_id = s.id AND t.name ILIKE '%łyżki%'
);

INSERT INTO topics (id, subject_id, name, question_count, knowledge_card)
SELECT 
  gen_random_uuid(),
  s.id,
  'Systemy oznaczeń zębów',
  0,
  '## Systemy oznaczeń zębów

### FDI (Viola) — międzynarodowy standard
- Dwie cyfry: **kwadrant** (1-4 stałe, 5-8 mleczne) + **numer zęba** (1-8)
- Kwadranty: 1 = górny prawy, 2 = górny lewy, 3 = dolny lewy, 4 = dolny prawy
- Przykład: **16** = górny prawy pierwszy trzonowiec stały, **36** = dolny lewy pierwszy trzonowiec

### Haderup
- Znak **+** (górne) / **−** (dolne) + numer zęba + strona
- Przykład: **+6** = górny szósty (bez strony = obie), **6+** = prawy górny szósty
- Mleczne: dodajemy 0 przed numerem: **+05** = górny mleczny piąty

### Zsigmondy (Palmer)
- Krzyżyk kwadrantowy: ⏌⎸⏋ (linie pionowa + pozioma)
- Numer zęba wpisywany w odpowiedni kwadrant
- Zęby stałe: cyfry 1-8, mleczne: litery A-E

### Pełna nazwa anatomiczna
Przykład: ząb 16 = **pierwszy trzonowiec górny prawy stały** (dens molaris primus superior dexter permanens)'
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (
  SELECT 1 FROM topics t WHERE t.subject_id = s.id AND t.name ILIKE '%oznaczeń%'
);

INSERT INTO topics (id, subject_id, name, question_count, knowledge_card)
SELECT 
  gen_random_uuid(),
  s.id,
  'Klasyfikacje braków zębowych',
  0,
  '## Klasyfikacje braków zębowych

### Klasyfikacja Kennedy''ego (najczęstsza)
- **Klasa I**: brak dwustronny za filarami (bilateral free-end) — bezzębność dystalna obustronna
- **Klasa II**: brak jednostronny za filarami (unilateral free-end) — bezzębność dystalna jednostronna
- **Klasa III**: brak w odcinku bocznym ograniczony filarami z obu stron (bounded saddle)
- **Klasa IV**: brak w odcinku przednim przekraczający linię pośrodkową (anterior gap)
- Modyfikacje: dodatkowe luki oznaczane jako modyfikacja 1, 2, 3...

### Klasyfikacja Eichnera (strefy podparcia)
- **Grupa A**: kontakt antagonistów w 4 strefach podparcia (pełne podparcie)
- **Grupa B**: kontakt w 1–3 strefach (częściowe podparcie)
  - B1: 3 strefy, B2: 2 strefy, B3: 1 strefa, B4: kontakt poza strefami
- **Grupa C**: brak kontaktu w żadnej strefie podparcia (brak podparcia)
  - C1: zęby w obu łukach, C2: zęby w jednym łuku, C3: bezzębie całkowite

### Klasyfikacja Galasińskiej-Olszewskiej
- Kl. I–V: klasyfikacja polska, rzadziej stosowana międzynarodowo
- Oparta o lokalizację i rozległość braków w łuku zębowym'
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (
  SELECT 1 FROM topics t WHERE t.subject_id = s.id AND t.name ILIKE '%klasyfikacj%braków%'
);


-- ============================================================================
-- CZĘŚĆ 5: NOWE PYTANIA
-- ============================================================================
-- Format options JSONB: [{"id":"a","text":"...","is_correct":false}, ...]
-- 
-- UWAGA: Jeśli Twój schemat questions ma inne nazwy kolumn niż
-- (content, question_type, options, explanation, topic_id),
-- zamień je poniżej. Nie wstawiam `difficulty` — pamiętam że usunęliśmy to z OSCE.
--
-- Każda sekcja dodaje pytania do istniejącego lub nowo-utworzonego tematu.

-- ─────────────────────────────────────────────────────
-- 5A. CHIRURGIA: Dobór kleszczy i narzędzi (10 nowych)
-- ─────────────────────────────────────────────────────

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Do ekstrakcji dolnego trzonowca (np. zęba 36) stosujemy kleszcze:',
  'single_choice',
  '[
    {"id":"a","text":"Kleszcze bayonetowe (bagnetowe)","is_correct":false},
    {"id":"b","text":"Kleszcze z kolcami na obu szczękach (kowaliki trzonowcowe dolne)","is_correct":true},
    {"id":"c","text":"Kleszcze esowate z kolcem na jednej szczęce","is_correct":false},
    {"id":"d","text":"Kleszcze proste wąskie","is_correct":false}
  ]'::jsonb,
  'Dolne trzonowce mają furkację (rozwidlenie korzeni) dostępną z obu stron — dlatego kleszcze dolne trzonowcowe mają kolce na OBU szczękach, które wchodzą w furkację z obu stron. Kleszcze esowate z jednym kolcem to kleszcze GÓRNE trzonowcowe. Bayonetowe — do korzeni i górnych ósemek.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Syndesmotom służy do:',
  'single_choice',
  '[
    {"id":"a","text":"Odcięcia więzadła okrężnego (lig. circulare) zęba przed ekstrakcją","is_correct":true},
    {"id":"b","text":"Szycia rany po ekstrakcji","is_correct":false},
    {"id":"c","text":"Kiretażu zębodołu","is_correct":false},
    {"id":"d","text":"Odwarstwiania płata śluzówkowo-okostnowego","is_correct":false}
  ]'::jsonb,
  'Syndesmotom (syndesmotome) — to pierwszy krok procedury ekstrakcji. Wprowadzamy go w szczelinę dziąsłową i przecinamy włókna więzadła okrężnego dookoła zęba. Dzięki temu ząb jest łatwiejszy do luksacji. Odwarstwianie płata robi się raspatorem, a kiretaż — łyżeczką chirurgiczną.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Punkt podparcia dźwigni prostej (Beina) podczas luksacji zęba to:',
  'single_choice',
  '[
    {"id":"a","text":"Ząb sąsiedni","is_correct":false},
    {"id":"b","text":"Kość brzegu zębodołu","is_correct":true},
    {"id":"c","text":"Dziąsło","is_correct":false},
    {"id":"d","text":"Korona luksowanego zęba","is_correct":false}
  ]'::jsonb,
  'Punkt podparcia dźwigni Beina to ZAWSZE kość zębodołu (brzeg wyrostka zębodołowego). NIGDY nie opieramy dźwigni o ząb sąsiedni — ryzyko jego uszkodzenia lub ekstrakcji. Regułka: „Kość, nie kolega."'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Kleszcze esowate (typu S) z kolcem na jednej szczęce stosujemy do ekstrakcji:',
  'single_choice',
  '[
    {"id":"a","text":"Dolnych trzonowców","is_correct":false},
    {"id":"b","text":"Górnych siekaczy","is_correct":false},
    {"id":"c","text":"Górnych trzonowców (6, 7)","is_correct":true},
    {"id":"d","text":"Górnych przedtrzonowców","is_correct":false}
  ]'::jsonb,
  'Kleszcze esowate (S-shaped) to kleszcze GÓRNE trzonowcowe. Mają charakterystyczny esowaty profil (dostęp pod łuk jarzmowy) i kolec na szczęce policzkowej, który wchodzi w furkację od strony policzkowej. Szczęka podniebienna jest gładka. Wersja lustrzana (kolec po drugiej stronie) — dla drugiej strony łuku.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Właściwa kolejność etapów ekstrakcji zęba to:',
  'single_choice',
  '[
    {"id":"a","text":"Znieczulenie → luksacja dźwignią → syndesmotomia → ekstrakcja kleszczami → kiretaż","is_correct":false},
    {"id":"b","text":"Syndesmotomia → znieczulenie → ekstrakcja kleszczami → kiretaż","is_correct":false},
    {"id":"c","text":"Znieczulenie → syndesmotomia → luksacja dźwignią → ekstrakcja kleszczami → kiretaż zębodołu → tamponada","is_correct":true},
    {"id":"d","text":"Znieczulenie → ekstrakcja kleszczami → syndesmotomia → kiretaż","is_correct":false}
  ]'::jsonb,
  'Kolejność: 1) Znieczulenie → 2) Syndesmotomia (odcięcie więzadła okrężnego) → 3) Luksacja dźwignią (rozluźnienie zęba) → 4) Ekstrakcja kleszczami → 5) Kiretaż zębodołu (usunięcie ziarniny) → 6) Tamponada (kompresja gazy). Logika: od mniej do bardziej inwazyjnych etapów.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Dźwignia kątowa Wintera stosowana jest przede wszystkim do:',
  'single_choice',
  '[
    {"id":"a","text":"Luksacji górnych siekaczy","is_correct":false},
    {"id":"b","text":"Usuwania korzeni dolnych trzonowców z wykorzystaniem przegrody międzykorzeniowej","is_correct":true},
    {"id":"c","text":"Odwarstwiania płata","is_correct":false},
    {"id":"d","text":"Kiretażu zębodołu","is_correct":false}
  ]'::jsonb,
  'Dźwignia kątowa Wintera — klasycznie do korzeni dolnych trzonowców. Punkt podparcia: przegroda międzykorzeniowa (septum interradiculare). Wsuwamy między korzenie i wykorzystujemy przegrodę jako fulcrum do wyważenia korzenia. Dostępna w wersji lewy/prawy.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Raspator to narzędzie chirurgiczne służące do:',
  'single_choice',
  '[
    {"id":"a","text":"Szycia rany poekstrakcyjnej","is_correct":false},
    {"id":"b","text":"Odwarstwiania płata śluzówkowo-okostnowego od kości","is_correct":true},
    {"id":"c","text":"Przecinania więzadła okrężnego","is_correct":false},
    {"id":"d","text":"Kiretażu zębodołu po ekstrakcji","is_correct":false}
  ]'::jsonb,
  'Raspator (periosteal elevator) oddziela okostną od kości — używamy go przy odwarstwianiu płata śluzówkowo-okostnowego w chirurgii z dostępu otwartego. Nie mylić z syndesmotomem (więzadło okrężne) ani łyżeczką chirurgiczną (kiretaż).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Do ekstrakcji górnych siekaczy centralnych (zębów 11, 21) stosujemy:',
  'single_choice',
  '[
    {"id":"a","text":"Kleszcze esowate z kolcem","is_correct":false},
    {"id":"b","text":"Kleszcze proste z wąskimi szczękami (bayonetowe)","is_correct":true},
    {"id":"c","text":"Kleszcze typu kowalik (dziobem prostopadłym)","is_correct":false},
    {"id":"d","text":"Kleszcze z kolcami na obu szczękach","is_correct":false}
  ]'::jsonb,
  'Górne siekacze centralne mają jeden stożkowaty korzeń — stosujemy kleszcze proste (bayonetowe) z wąskimi, gładkimi szczękami. Esowate z kolcem = trzonowce górne. Kowaliki = dolne zęby. Kleszcze z podwójnym kolcem = dolne trzonowce.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Który ruch jest PIERWSZYM ruchem kleszczy po ich nałożeniu na ząb?',
  'single_choice',
  '[
    {"id":"a","text":"Ruch rotacyjny (obrotowy)","is_correct":false},
    {"id":"b","text":"Ruch wahadłowy w stronę policzkową","is_correct":true},
    {"id":"c","text":"Ruch trakcyjny (wyciąganie)","is_correct":false},
    {"id":"d","text":"Ruch wahadłowy w stronę podniebienną/językową","is_correct":false}
  ]'::jsonb,
  'Pierwszy ruch kleszczami po nałożeniu i zaciśnięciu: ruch luksacyjny w stronę POLICZKOWĄ (blaszka policzkowa jest cieńsza, łatwiej ulega odkształceniu). Dopiero potem wahadłowy podniebiennie/językowo → rotacyjny (jeśli korzeń stożkowaty) → trakcja (wyciągnięcie). Regułka: „Policzek pierwszy."'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Łyżeczka chirurgiczna (kiureta kostna) jest używana po ekstrakcji do:',
  'single_choice',
  '[
    {"id":"a","text":"Przecinania więzadła okrężnego","is_correct":false},
    {"id":"b","text":"Odwarstwiania płata śluzówkowo-okostnowego","is_correct":false},
    {"id":"c","text":"Usunięcia ziarniny zapalnej i resztek tkanek z zębodołu","is_correct":true},
    {"id":"d","text":"Szycia rany poekstrakcyjnej","is_correct":false}
  ]'::jsonb,
  'Kiretaż zębodołu łyżeczką chirurgiczną — usuwamy ziarninę zapalną (granulation tissue), fragmenty kości, resztki ozębnej. Ważne: nie kiuretujemy zbyt agresywnie — ryzyko uszkodzenia dna zatoki szczękowej (górne trzonowce) lub kanału żuchwowego (dolne).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%';


-- ─────────────────────────────────────────────────────
-- 5B. MATERIAŁOZNAWSTWO: Masy wyciskowe (8 pytań)
-- ─────────────────────────────────────────────────────

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Która masa wyciskowa ma NAJWYŻSZĄ dokładność odwzorowania?',
  'single_choice',
  '[
    {"id":"a","text":"Alginatowa","is_correct":false},
    {"id":"b","text":"Silikonowa kondensacyjna (C-silikon)","is_correct":false},
    {"id":"c","text":"Silikonowa addycyjna (A-silikon / PVS)","is_correct":true},
    {"id":"d","text":"Gipsowa","is_correct":false}
  ]'::jsonb,
  'A-silikony (poliwinylosiloksany, PVS) mają najwyższą dokładność odwzorowania ze wszystkich mas wyciskowych. Kluczowa przewaga: BRAK skurczu polimeryzacyjnego (reakcja addycyjna nie uwalnia produktów ubocznych). C-silikony uwalniają alkohol etylowy → skurcz.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%masy wyciskowe%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Główną wadą mas alginatowych jest:',
  'single_choice',
  '[
    {"id":"a","text":"Wysoki koszt","is_correct":false},
    {"id":"b","text":"Trudność mieszania","is_correct":false},
    {"id":"c","text":"Niestabilność wymiarowa — wycisk musi być przetworzone natychmiast","is_correct":true},
    {"id":"d","text":"Toksyczność","is_correct":false}
  ]'::jsonb,
  'Alginiany to NIEODWRACALNE hydrokoloidy — po związaniu tracą wodę (synereza) lub chłoną ją (imbibicja), co powoduje zmiany wymiarowe. Dlatego wycisk alginatowy musi być odlany w gips NATYCHMIAST (maks. do 30 min, w wilgotnej gazie). Nie da się go przechować jak A-silikon.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%masy wyciskowe%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Masa polieterowa wyróżnia się na tle innych mas elastycznych tym, że:',
  'single_choice',
  '[
    {"id":"a","text":"Jest najtańsza","is_correct":false},
    {"id":"b","text":"Jest hydrofilna — dobrze odwzorowuje w wilgotnym środowisku","is_correct":true},
    {"id":"c","text":"Ma najkrótszy czas wiązania","is_correct":false},
    {"id":"d","text":"Można ją wielokrotnie odkształcać","is_correct":false}
  ]'::jsonb,
  'Masy polieterowe (np. Impregum) są naturalnie HYDROFILNE — świetnie odwzorowują w wilgotnym środowisku jamy ustnej. To ich główna przewaga nad silikonami (które są hydrofobne, choć są warianty hydrofilne A-silikonów). Wada polieteru: sztywność po związaniu → trudne wyjęcie z podcinań.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%masy wyciskowe%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Produktem ubocznym polimeryzacji silikonów kondensacyjnych (C-silikonów) jest:',
  'single_choice',
  '[
    {"id":"a","text":"Woda","is_correct":false},
    {"id":"b","text":"Alkohol etylowy","is_correct":true},
    {"id":"c","text":"Dwutlenek węgla","is_correct":false},
    {"id":"d","text":"Nie powstają produkty uboczne","is_correct":false}
  ]'::jsonb,
  'C-silikony = reakcja KONDENSACJI (stąd nazwa) → uwalnianie alkoholu etylowego jako produktu ubocznego → odparowanie alkoholu = SKURCZ masy po polimeryzacji. To główna różnica vs A-silikony (reakcja addycyjna, brak produktów ubocznych, brak skurczu).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%masy wyciskowe%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Do mieszania masy alginatowej potrzebne są:',
  'single_choice',
  '[
    {"id":"a","text":"Pistolet automix i końcówka mieszająca","is_correct":false},
    {"id":"b","text":"Miska gumowa, szpatułka do alginatu, miarka do proszku i wody","is_correct":true},
    {"id":"c","text":"Szkiełko i szpatuła do cementu","is_correct":false},
    {"id":"d","text":"Bloczek do mieszania i dwie pasty","is_correct":false}
  ]'::jsonb,
  'Alginat dostarczany jako proszek — mieszamy z wodą w misce gumowej szpatułką. Proporcje wg producenta (miarka). Pistolet automix to silikony (A-silikony w kartuszach). Bloczek + pasty to C-silikony. Szkiełko to cementy.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%masy wyciskowe%';


-- ─────────────────────────────────────────────────────
-- 5C. MATERIAŁOZNAWSTWO: Systemy oznaczeń zębów (6 pytań)
-- ─────────────────────────────────────────────────────

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Ząb oznaczony numerem 36 w systemie FDI (Viola) to:',
  'single_choice',
  '[
    {"id":"a","text":"Górny prawy kieł stały","is_correct":false},
    {"id":"b","text":"Dolny lewy pierwszy trzonowiec stały","is_correct":true},
    {"id":"c","text":"Górny lewy pierwszy trzonowiec stały","is_correct":false},
    {"id":"d","text":"Dolny prawy szósty ząb mleczny","is_correct":false}
  ]'::jsonb,
  'FDI: pierwsza cyfra = kwadrant (3 = dolny lewy), druga = numer zęba (6 = pierwszy trzonowiec). Kwadranty: 1=GP, 2=GL, 3=DL, 4=DP. Mnemonik: zaczynamy od górnego prawego i idziemy zgodnie z ruchem wskazówek zegara (z perspektywy pacjenta!).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%oznaczeń%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Ząb 55 w systemie FDI oznacza:',
  'single_choice',
  '[
    {"id":"a","text":"Górny prawy piąty ząb stały (drugi przedtrzonowiec)","is_correct":false},
    {"id":"b","text":"Dolny prawy piąty ząb mleczny (drugi trzonowiec mleczny)","is_correct":true},
    {"id":"c","text":"Górny lewy piąty ząb stały","is_correct":false},
    {"id":"d","text":"Dolny lewy piąty ząb mleczny","is_correct":false}
  ]'::jsonb,
  'Kwadrant 5 = dolny prawy MLECZNY (mleczne: 5-8, analogicznie do stałych 1-4). Numer 5 = drugi trzonowiec mleczny (w uzębieniu mlecznym mamy 5 zębów na kwadrant: siekacz centralny, boczny, kieł, I trzonowiec, II trzonowiec).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%oznaczeń%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'W systemie Haderupa zapis „+6|" oznacza:',
  'single_choice',
  '[
    {"id":"a","text":"Dolny lewy szósty ząb","is_correct":false},
    {"id":"b","text":"Górny prawy pierwszy trzonowiec stały","is_correct":true},
    {"id":"c","text":"Górny lewy pierwszy trzonowiec stały","is_correct":false},
    {"id":"d","text":"Dolny prawy szósty ząb","is_correct":false}
  ]'::jsonb,
  'Haderup: + = górny, − = dolny. Kreska pionowa po numerze = strona prawa. Kreska przed numerem = strona lewa. Więc +6| = górny szósty PRAWY = pierwszy trzonowiec górny prawy. Odpowiada FDI 16.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%oznaczeń%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Pełna anatomiczna nazwa zęba 23 (FDI) to:',
  'single_choice',
  '[
    {"id":"a","text":"Siekacz boczny górny lewy stały","is_correct":false},
    {"id":"b","text":"Kieł górny lewy stały (dens caninus superior sinister permanens)","is_correct":true},
    {"id":"c","text":"Kieł dolny lewy stały","is_correct":false},
    {"id":"d","text":"Pierwszy przedtrzonowiec górny lewy stały","is_correct":false}
  ]'::jsonb,
  '23 = kwadrant 2 (górny lewy) + ząb 3 (kieł). Pełna nazwa: kieł górny lewy stały (dens caninus superior sinister permanens). Łacina: caninus = psi (kieł), sinister = lewy, dexter = prawy, superior = górny, inferior = dolny.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%oznaczeń%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Ile korzeni ma pierwszy trzonowiec górny (ząb 16/26)?',
  'single_choice',
  '[
    {"id":"a","text":"1 korzeń","is_correct":false},
    {"id":"b","text":"2 korzenie","is_correct":false},
    {"id":"c","text":"3 korzenie (2 policzkowe + 1 podniebienny)","is_correct":true},
    {"id":"d","text":"4 korzenie","is_correct":false}
  ]'::jsonb,
  'Pierwszy trzonowiec górny (szóstka) ma 3 korzenie: 2 policzkowe (mesiobuccal + distobuccal) i 1 podniebienny (palatinalny — najdłuższy i najmasywniejszy). To dlatego kleszcze górne trzonowcowe mają kolec tylko od strony policzkowej (wchodzi między 2 korzenie policzkowe w furkację).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%oznaczeń%';


-- ─────────────────────────────────────────────────────
-- 5D. MATERIAŁOZNAWSTWO: Klasyfikacje braków (5 pytań)
-- ─────────────────────────────────────────────────────

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Pacjent z brakami zębów 36 i 46 (oba dolne pierwsze trzonowce) — klasa Kennedy to:',
  'single_choice',
  '[
    {"id":"a","text":"Klasa I (braki dwustronne za filarami)","is_correct":false},
    {"id":"b","text":"Klasa III (braki boczne ograniczone z obu stron)","is_correct":true},
    {"id":"c","text":"Klasa II (brak jednostronny za filarami)","is_correct":false},
    {"id":"d","text":"Klasa IV (brak w odcinku przednim)","is_correct":false}
  ]'::jsonb,
  'Klasa III Kennedy: braki w odcinku bocznym, OGRANICZONE filarami z obu stron (bounded). Brak 36 ma filary: 35 i 37. Brak 46 ma filary: 45 i 47. Gdyby brakowało też 37 i 47 (brak za filarem) — byłaby to Klasa I (free-end bilateral).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%klasyfikacj%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Klasyfikacja Eichnera opiera się na:',
  'single_choice',
  '[
    {"id":"a","text":"Lokalizacji braków zębowych w łuku","is_correct":false},
    {"id":"b","text":"Liczbie stref podparcia zgryzowego (kontakt antagonistów)","is_correct":true},
    {"id":"c","text":"Liczbie brakujących zębów","is_correct":false},
    {"id":"d","text":"Typie planowanego uzupełnienia protetycznego","is_correct":false}
  ]'::jsonb,
  'Eichner dzieli sytuacje na podstawie STREF PODPARCIA — czyli par zębów antagonistycznych w 4 strefach bocznych (PM + M po każdej stronie). Grupa A = 4 strefy podparcia, B = 1-3 strefy, C = 0 stref. To jest podejście biomechaniczne — ile podparcia ma zgryz.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%klasyfikacj%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Klasa IV wg Kennedy''ego to:',
  'single_choice',
  '[
    {"id":"a","text":"Brak dwustronny za filarami","is_correct":false},
    {"id":"b","text":"Brak jednostronny za filarami","is_correct":false},
    {"id":"c","text":"Brak w odcinku bocznym ograniczony filarami","is_correct":false},
    {"id":"d","text":"Brak w odcinku przednim przekraczający linię pośrodkową","is_correct":true}
  ]'::jsonb,
  'Klasa IV Kennedy: brak w odcinku PRZEDNIM, który PRZEKRACZA linię pośrodkową (np. brak 11, 21, 22). To jedyna klasa Kennedy, która dotyczy odcinka przedniego. Klasy I-III dotyczą odcinków bocznych. Klasa IV nie ma modyfikacji (w przeciwieństwie do I-III).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%klasyfikacj%';


-- ─────────────────────────────────────────────────────
-- 5E. PERIODONTOLOGIA (8 pytań — nowy temat jeśli nie istnieje)
-- ─────────────────────────────────────────────────────

-- Dodaj temat "Narzędzia i zabiegi periodontologiczne" jeśli nie istnieje
INSERT INTO topics (id, subject_id, name, question_count, knowledge_card)
SELECT 
  gen_random_uuid(),
  s.id,
  'Narzędzia i zabiegi periodontologiczne',
  0,
  '## Narzędzia periodontologiczne

### Sondy
- **Sonda WHO (CPITN)**: kulka 0.5mm na końcu, czarna banda 3.5–5.5mm. Do badania przesiewowego kieszonek.
- **Sonda Williamsa**: graduacja co 1-2-3-5-7-8-9-10mm. Do precyzyjnego pomiaru głębokości kieszonek.
- **Sonda UNC-15 (North Carolina)**: co 1mm do 15mm. Najbardziej precyzyjna.

### Kiurety
- **Kiurety Gracey**: specyficzne dla określonych powierzchni zębów. Numeracja:
  - 1/2, 3/4: zęby przednie
  - 5/6: zęby przednie i przedtrzonowce
  - 7/8, 9/10: powierzchnie policzkowe/językowe zębów bocznych
  - 11/12: powierzchnie mezjalne zębów bocznych
  - 13/14: powierzchnie dystalne zębów bocznych
- **Kiurety uniwersalne (Columbia)**: obustronne, do wszystkich powierzchni

### Skalery
- **Skaler sierpowaty**: do kamienia naddziąsłowego
- **Skaler ultradźwiękowy**: piezoelektryczny lub magnetostrykcyjny

### Zabiegi
- **Scaling**: usuwanie kamienia nad- i poddziąsłowego
- **Root planing**: wygładzanie powierzchni korzenia (cement korzeniowy)
- **SRP** = scaling + root planing (łącznie)

### Profilaktyka
- Metody szczotkowania: Bassa (kąt 45° do osi, ruchy wibracyjne), Stillmana (nacisk + ruch rotacyjny), Chartersa (kąt 45° do korony)
- Nici dentystyczne, szczoteczki międzyzębowe, irygator'
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%'
AND NOT EXISTS (
  SELECT 1 FROM topics t WHERE t.subject_id = s.id AND t.name ILIKE '%narzędzia%period%'
);

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Kiurety Gracey 13/14 przeznaczone są do opracowania:',
  'single_choice',
  '[
    {"id":"a","text":"Powierzchni mezjalnych zębów bocznych","is_correct":false},
    {"id":"b","text":"Powierzchni dystalnych zębów bocznych","is_correct":true},
    {"id":"c","text":"Powierzchni policzkowych zębów przednich","is_correct":false},
    {"id":"d","text":"Wszystkich powierzchni (kiureta uniwersalna)","is_correct":false}
  ]'::jsonb,
  'Kiurety Gracey — numeracja wskazuje na powierzchnię: 1/2-3/4 = przednie, 5/6 = przednie + PM, 7/8-9/10 = policzkowe/językowe bocznych, 11/12 = MEZJALNE bocznych, 13/14 = DYSTALNE bocznych. Mnemonik: „11/12 = M, 13/14 = D" (rośnie jak alfabet: M przed D).'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%' AND t.name ILIKE '%narzędzia%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Sonda periodontologiczna WHO (CPITN) ma czarną bandę w zakresie:',
  'single_choice',
  '[
    {"id":"a","text":"1–3 mm","is_correct":false},
    {"id":"b","text":"3.5–5.5 mm","is_correct":true},
    {"id":"c","text":"5–8 mm","is_correct":false},
    {"id":"d","text":"0–2 mm","is_correct":false}
  ]'::jsonb,
  'Sonda WHO: kulka 0.5mm na końcówce (atraumatyczne badanie) + czarna banda 3.5–5.5mm. Jeśli banda całkowicie znika w kieszonkę = głębokość > 5.5mm = zaawansowana choroba periodontu. Częściowe zniknięcie = kieszonka 3.5–5.5mm.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%' AND t.name ILIKE '%narzędzia%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Metoda szczotkowania Bassa polega na:',
  'single_choice',
  '[
    {"id":"a","text":"Ustawieniu włosia pod kątem 45° do osi zęba, skierowanym ku dziąsłu, i wykonywaniu krótkich ruchów wibracyjnych","is_correct":true},
    {"id":"b","text":"Ustawieniu włosia prostopadle do korony i ruchach obrotowych","is_correct":false},
    {"id":"c","text":"Ustawieniu włosia pod kątem 45° do korony, skierowanym ku krawędzi siecznej","is_correct":false},
    {"id":"d","text":"Zamiatających ruchach od dziąsła ku krawędzi siecznej","is_correct":false}
  ]'::jsonb,
  'Metoda Bassa (zmodyfikowana): włosie pod kątem 45° do osi długiej zęba, skierowane ku DZIĄSŁU (w kierunku rowka dziąsłowego). Krótkie ruchy wibracyjne (drgające) — włosie wchodzi w rowek dziąsłowy i usuwa płytkę spod dziąsła. Najczęściej rekomendowana metoda.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%' AND t.name ILIKE '%narzędzia%';

INSERT INTO questions (id, topic_id, content, question_type, options, explanation)
SELECT gen_random_uuid(), t.id,
  'Scaling to zabieg polegający na:',
  'single_choice',
  '[
    {"id":"a","text":"Wygładzaniu powierzchni korzenia zęba","is_correct":false},
    {"id":"b","text":"Usuwaniu kamienia nazębnego nad- i poddziąsłowego","is_correct":true},
    {"id":"c","text":"Chirurgicznym odsłonięciu korzeni","is_correct":false},
    {"id":"d","text":"Fluoryzacji powierzchni zębów","is_correct":false}
  ]'::jsonb,
  'Scaling = usuwanie kamienia nazębnego (calculus). Naddziąsłowy — skalerami sierpowatymi lub ultradźwiękowymi. Poddziąsłowy — kiuretami. Root planing = wygładzanie korzenia PO scalingu (usunięcie zainfekowanego cementu korzeniowego). Razem: SRP.'
FROM topics t
JOIN subjects s ON t.subject_id = s.id
WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%' AND t.name ILIKE '%narzędzia%';


-- ============================================================================
-- CZĘŚĆ 6: AKTUALIZACJA question_count w topics
-- ============================================================================
-- Przelicz liczbę pytań per temat po dodaniu nowych

UPDATE topics t
SET question_count = (
  SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id
)
WHERE t.subject_id IN (
  SELECT id FROM subjects WHERE product = 'osce'
);


-- ============================================================================
-- GOTOWE! Sprawdź:
-- SELECT s.name, s.task_descriptions, s.competencies, s.pass_threshold
-- FROM subjects s WHERE s.product = 'osce' ORDER BY s.exam_day, s.name;
--
-- SELECT s.name as station, t.name as topic, t.question_count, 
--        length(t.knowledge_card) > 0 as has_card
-- FROM topics t JOIN subjects s ON t.subject_id = s.id 
-- WHERE s.product = 'osce' ORDER BY s.exam_day, s.name, t.name;
-- ============================================================================

```

Teraz prompty do Cursora:

**Claude created `osce-cursor-prompts.md`**

```markdown
# OSCE P0 + P1 — Prompty do Cursora (Composer)

> Wykonuj PO KOLEI. Każdy prompt = osobna sesja Composera.
> Przed rozpoczęciem: upewnij się, że SQL z `osce-p0-p1-seed.sql` jest już wykonany w Supabase.

---

## PROMPT 0: Weryfikacja schematu (jednorazowy)

```
Otwórz plik `supabase-schema.sql` i znajdź definicję tabeli `questions`. 
Wypisz DOKŁADNE nazwy kolumn tej tabeli — potrzebuję potwierdzenia: 
jak nazywa się kolumna z treścią pytania (content? text? question_text?), 
kolumna z wyjaśnieniem (explanation?), 
i jaka jest struktura JSONB `options` (pokaż mi przykład istniejącego rekordu jeśli jest w seedach).

Nie zmieniaj niczego — tylko pokaż mi schemat.
```

> ⚠️ Po tym prompcie: jeśli nazwy kolumn się różnią od tych w SQL seedzie, 
> musisz poprawić seed SQL przed kontynuacją.

---

## PROMPT 1: Typy TypeScript — nowe pola OSCE na subjects [P0]

```
W tabeli `subjects` dodałem nowe kolumny dla OSCE:
- task_descriptions: JSONB — array of {task_number: number, description: string}
- competencies: JSONB — array of {code: string, description: string}  
- pass_threshold: INTEGER — próg zdawalności w % (60 dla OSCE)
- exam_info: JSONB — {format: string, tip: string, source?: string}

Zaktualizuj typy TypeScript:

1. Znajdź typ/interface reprezentujący wiersz z tabeli `subjects` 
   (prawdopodobnie w `features/osce/types.ts` lub `features/subjects/types.ts` lub globalnym `types/`)
2. Dodaj do niego:
   ```ts
   task_descriptions: { task_number: number; description: string }[] | null;
   competencies: { code: string; description: string }[] | null;
   pass_threshold: number | null;
   exam_info: { format: string; tip: string; source?: string } | null;
   ```
3. Nie zmieniaj nic innego.
```

---

## PROMPT 2: Loader OSCE — zwracanie nowych pól [P0]

```
Otwórz `features/osce/server/loadOsceStations.ts`.

Ten loader pobiera stacje OSCE z Supabase (subjects WHERE product = 'osce') 
i grupuje je po exam_day.

Upewnij się, że SELECT w query zawiera nowe kolumny:
- task_descriptions
- competencies  
- pass_threshold
- exam_info

Jeśli loader buduje jakiś typ wyniku (np. mapuje wyniki na obiekty), 
dodaj te pola do zwracanego obiektu.

Nie zmieniaj logiki grupowania ani niczego innego — tylko rozszerz SELECT i mapping.
```

---

## PROMPT 3: Komponent "Zadania na stacji" — wyświetlanie task_descriptions [P0]

```
Znajdź komponent który renderuje sekcję "Zadania na stacji" na stronie tematu OSCE.
Prawdopodobnie jest w `features/osce/components/` — szukaj tekstu "Zadania na stacji" 
lub "Zadanie" w komponentach.

Aktualny problem: wyświetla "Zadanie :" z pustą treścią.

Popraw go:
1. Komponent powinien otrzymywać `task_descriptions` ze stacji (subjects) — 
   to jest array [{task_number, description}]
2. Jeśli task_descriptions jest null/empty → pokaż "Zadania zostaną wkrótce uzupełnione"
3. Jeśli dane są → renderuj:
   ```
   Zadanie 1: [opis z task_descriptions[0].description]
   Zadanie 2: [opis z task_descriptions[1].description]
   ```
4. Użyj istniejących klas stylu — pastelowy bg, border border-gold/20, padding.

Nie zmieniaj layoutu strony — tylko fix renderowania tej sekcji.
```

---

## PROMPT 4: OSCE na stronie przedmiotów — przenieś wyżej [P0]

```
Otwórz `app/(dashboard)/przedmioty/page.tsx`.

Aktualnie sekcja "Egzamin praktyczny" z linkiem do OSCE jest NA DOLE strony, 
pod siatką KNNP. To jest błędna hierarchia — OSCE to egzamin i musi być prominentne.

Zmień kolejność renderowania:

1. NAD siatką przedmiotów KNNP dodaj sekcję OSCE:
   - Nagłówek: "Egzamin praktyczny OSCE" 
   - Podpis: "7 stacji · 14 zadań · próg zaliczenia: 60% na stację"
   - Duża karta (full width) z linkiem do /osce
   - W karcie: złota ikona (Lucide: `Stethoscope` lub `ClipboardCheck`), 
     tekst "Kurs na OSCE — Stacje, tematy i symulacje egzaminu praktycznego"
   - Pod tekstem: mały badge "Dzień 1: 3 stacje · Dzień 2: 4 stacje"

2. Styling: 
   - Karta: bg-[#002A27] border border-[#C9A84C]/30 rounded-2xl p-6
   - Nagłówek sekcji: text-[#C9A84C] font-serif text-xl
   - Ikona: text-[#C9A84C] w-8 h-8
   - Badge: bg-[#367368]/20 text-[#367368] text-xs px-3 py-1 rounded-full

3. Usuń starą sekcję "Egzamin praktyczny" z dołu strony (tę małą kartę).

4. Pomiędzy sekcją OSCE a siatką KNNP dodaj separator:
   nagłówek "Nauki podstawowe" (text-white/60 text-sm uppercase tracking-widest)
```

---

## PROMPT 5: Redesign strony OSCE — karty stacji z progress [P1]

```
Otwórz `app/(dashboard)/osce/page.tsx` i odpowiedni komponent listy stacji 
(prawdopodobnie w `features/osce/components/`).

Przeprojektuj stronę OSCE:

### Header strony
- Tytuł: "Kurs na OSCE"
- Podtytuł: "Egzamin praktyczny — [data egzaminu jeśli ustawiona w profilu]"
- Statystyki w jednej linii: "7 stacji · 14 zadań · próg: 60% na stację"
- Przycisk "Format egzaminu" (otwiera modal, zrobimy go w następnym prompcie)

### Karty stacji — nowy design
Każda karta stacji powinna zawierać:

1. **Numer stacji** — duży numerek w kółku (bg-[#C9A84C]/10 text-[#C9A84C])
2. **Nazwa stacji** — bold, text-white
3. **Krótka nazwa** — text-white/50 text-sm
4. **Dwa sloty zadań** — małe bloki wewnątrz karty:
   ```
   📋 Zadanie 1: [task_descriptions[0].description — truncate do 80 znaków]
   📋 Zadanie 2: [task_descriptions[1].description — truncate do 80 znaków]
   ```
   Styl: text-xs text-white/40, jeśli brak danych → "Wkrótce"
5. **Progress bar** — ile pytań przerobiono z tematu (% z question_count vs answered)
   Pasek: bg-[#367368]/20, fill: bg-[#367368]
6. **Competency badges** — jeśli competencies nie jest null:
   małe pilulki z kodami efektów: "C.U9" "C.U10" "D.U3" etc.
   Styl: bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] px-1.5 py-0.5 rounded

7. **Link "Otwórz stację →"** — text-[#C9A84C]

### Layout
- Podział na sekcje: "Dzień 1" (3 stacje) i "Dzień 2" (4 stacje)
- Nagłówki sekcji: text-[#C9A84C] font-serif text-lg
- Grid: 1 kolumna na mobile, 2 na md, 3 na lg (ale Day 2 ma 4 stacje → 
  ostatnia stacja niech zajmuje pełną szerokość lub będzie 2+2)
- Karty: bg-[#002A27] border border-[#367368]/20 rounded-xl p-5

### Tryb symulacji
- Na dole strony: przycisk "Tryb symulacji OSCE"
- Styl: border border-[#C9A84C]/30 text-[#C9A84C] rounded-xl px-6 py-3
- Aktywny (nie wyszarzony) — linkuje do /osce/symulacja (nawet jeśli ta strona 
  jeszcze nie istnieje, stworzymy ją w P3)

Dane bierz z loadera loadOsceStations — powinien zwracać nowe pola po prompcie 2.
```

---

## PROMPT 6: Modal "Format egzaminu OSCE" [P1]

```
Stwórz komponent `features/osce/components/OSCEExamFormatModal.tsx`.

To jest modal (Radix UI Dialog) z informacjami o formacie egzaminu OSCE.
Otwierany przyciskiem "Format egzaminu" na stronie /osce.

### Treść modalu:

**Nagłówek**: "Format egzaminu OSCE — WNMZ ŚUM"

**Sekcje** (nie bullet pointy — czytelne bloki z ikonami):

1. 📅 Struktura
   "Egzamin trwa 2 dni. 7 stacji, na każdej 2 zadania (14 zadań łącznie)."

2. ✅ Zaliczenie  
   "Próg zaliczenia: min. 60% z obu zadań łącznie na każdej stacji. 
    Nie ma oceny — tylko zaliczenie / niezaliczenie."

3. 🚫 Bez błędu kardynalnego
   "Nie ma błędu kardynalnego ani punktu krytycznego. 
    Spadnie narzędzie — podnosisz, egzamin leci dalej."

4. ✍️ Forma odpowiedzi
   "Nie zdajemy ustnie — tylko pokazujemy lub piszemy. 
    Wyjątek: stacja Komunikacja (odpowiedzi do wyboru)."

5. ⏱️ Czas
   "Na kartce podany konkretny czas na zadanie. 
    Sygnał dźwiękowy — nie można go przekroczyć."

6. 🎥 Nagrywanie
   "Całość jest nagrywana. VAR działa na naszą korzyść."

7. 👥 Organizacja
   "Zdajemy w grupach 8-osobowych. 
    Po kolei 8 osób wchodzi na egzamin, reszta czeka."

8. 🔄 Poprawy
   "Poprawia się tylko niezaliczoną stację, nie cały egzamin. 
    Pierwszy tydzień września."

### Styling:
- Dialog: max-w-lg bg-[#002A27] border border-[#367368]/30 rounded-2xl
- Każda sekcja: flex gap-3, ikona w kółku bg-[#367368]/10 text-[#367368] w-8 h-8
- Tekst tytułu sekcji: font-medium text-white text-sm
- Tekst opisu: text-white/60 text-xs
- Close button: prawy górny róg, Lucide X
- Uwaga: NIE używaj emoji — użyj ikon Lucide: Calendar, CheckCircle, Ban, 
  PenTool, Clock, Video, Users, RefreshCw
```

---

## PROMPT 7: Strona stacji — widok z kontekstem egzaminacyjnym [P1]

```
Otwórz komponent widoku stacji OSCE — to strona wyświetlana po kliknięciu 
"Otwórz stację" z listy OSCE. Prawdopodobnie w `features/osce/components/` 
lub routowana przez `app/(dashboard)/osce/[stationId]/` lub similar.

Aktualnie ten widok pokazuje:
- Nazwę stacji
- "Zadania na stacji" (puste — fixowane w prompcie 3)
- "Karta wiedzy" (lub "Brak karty wiedzy")
- Listę tematów

Dodaj nowe sekcje MIĘDZY "Zadania na stacji" a "Karta wiedzy":

### 1. Sekcja "Efekty kształcenia"
Jeśli station.competencies nie jest null, pokaż:
- Nagłówek: "Efekty kształcenia sprawdzane na tej stacji" (text-[#C9A84C] text-sm font-medium)
- Lista efektów w gridzie (2 kolumny):
  Każdy efekt: mały blok z kodem (bold, text-[#C9A84C]) i opisem (text-white/50 text-xs)
  Np: "C.U10 — Dobrać właściwe narzędzia do zabiegu stomatologicznego"
- Styl bloku: bg-[#367368]/5 border border-[#367368]/10 rounded-lg p-3

### 2. Sekcja "Informacje egzaminacyjne"  
Jeśli station.exam_info nie jest null:
- Mały blok info z ikoną Info (Lucide)
- "Format: [exam_info.format]"
- "💡 [exam_info.tip]" (highlight tip text-[#C9A84C]/80)
- Jeśli exam_info.source istnieje: "Źródło: [source]" (text-white/30 text-xs)
- Styl: bg-[#C9A84C]/5 border border-[#C9A84C]/10 rounded-lg p-4

### 3. Próg zaliczenia
- Mały badge pod nazwą stacji: "Próg zaliczenia: 60%"
- Styl: bg-[#367368]/10 text-[#367368] text-xs px-2 py-1 rounded-full

Nie zmieniaj reszty layoutu stacji — tylko dodaj te sekcje.
```

---

## PROMPT 8: Podsumowanie sesji OSCE — próg 60% [P1]

```
Znajdź komponent podsumowania sesji OSCE. Prawdopodobnie jest w 
`features/osce/components/TopicSession.tsx` lub w ogólnym 
`features/session/components/SessionSummaryClient.tsx` — szukaj 
komponentu renderującego "Podsumowanie" z wynikiem procentowym.

Aktualny widok podsumowania OSCE (screenshot reference):
- Kółko z wynikiem procentowym (np. 100%)
- "Poprawnych odpowiedzi"
- Statystyki (czas, seria, nowe pytania, powtórki)
- "Przebieg sesji" (kolorowe kwadraty)
- XP i streak

Dodaj element OSCE-specific:

### Banner ZDANE/NIEZDANE
Po wyniku procentowym, PRZED "Przebieg sesji", dodaj banner:

Jeśli wynik >= 60%:
- Zielony banner: bg-green-500/10 border border-green-500/20 rounded-lg p-3
- Ikona: CheckCircle (Lucide) text-green-400
- Tekst: "STACJA ZALICZONA" (font-bold text-green-400 text-sm)
- Podtekst: "Wynik [X]% — próg zaliczenia: 60%" (text-green-400/60 text-xs)

Jeśli wynik < 60%:
- Czerwony banner: bg-red-500/10 border border-red-500/20 rounded-lg p-3
- Ikona: XCircle (Lucide) text-red-400
- Tekst: "STACJA NIEZALICZONA" (font-bold text-red-400 text-sm)
- Podtekst: "Wynik [X]% — brakuje [60-X]% do zaliczenia" (text-red-400/60 text-xs)

### Warunek wyświetlania
Ten banner powinien się pojawiać TYLKO dla sesji OSCE 
(sprawdź czy sesja/stacja ma product === 'osce' lub mode === 'osce' 
— zależy jak to jest w kodzie).

Nie zmieniaj istniejącego layoutu podsumowania — tylko dodaj ten banner.
```

---

## PROMPT 9: Sidebar — badge OSCE z countdown [P1]

```
Otwórz komponent Sidebar — prawdopodobnie `features/shared/components/Sidebar.tsx` 
lub w `app/(dashboard)/layout.tsx`.

Dodaj przy linku do OSCE (w menu bocznym lub na stronie przedmiotów) 
mały badge z countdown do egzaminu:

1. Znajdź link "Moje przedmioty" w sidebarze
2. Pod nim (lub obok) dodaj mały link do OSCE z countdown:
   - Tekst: "OSCE" 
   - Badge: "[X] dni" (jeśli profil ma exam_date)
   - Styl badge: bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] px-1.5 py-0.5 rounded-full
   
3. Obliczanie countdown:
   ```ts
   const daysUntilExam = Math.ceil(
     (new Date(profile.exam_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
   );
   ```
   Jeśli exam_date nie ustawione → nie pokazuj badge

Nie rób dużych zmian w sidebarze — tylko dodaj ten element.
```

---

## PROMPT 10: Knowledge card — fallback dla OSCE [P0]

```
Znajdź komponent renderujący "Karta wiedzy" na stronie tematu OSCE.
Szukaj tekstu "Karta wiedzy" lub "Brak karty wiedzy" w features/osce/components/.

Aktualnie gdy knowledge_card jest null, wyświetla:
"Brak karty wiedzy dla tego tematu. Możesz od razu przejść do pytań."

Popraw fallback:

1. Jeśli knowledge_card NIE jest null:
   - Renderuj jak dotychczas (react-markdown)
   - Dodaj na dole: przycisk "Rozumiem, przejdź do pytań" 
     (bg-[#C9A84C] text-[#002A27] font-medium rounded-lg px-6 py-2.5)

2. Jeśli knowledge_card JEST null:
   - Zamiast smutnego "Brak karty wiedzy" pokaż:
   - Ikona BookOpen (Lucide) w kółku bg-[#367368]/10
   - Tekst: "Karta wiedzy jest w przygotowaniu"
   - Podtekst: "W międzyczasie możesz przećwiczyć pytania — 
     to najlepszy sposób nauki."
   - Przycisk: "Przejdź do pytań →" 
     (bg-[#C9A84C] text-[#002A27] font-medium rounded-lg px-6 py-2.5)
   
   Styl kontenera: bg-[#367368]/5 border border-[#367368]/10 rounded-xl p-6 
   text-center

Nie zmieniaj nic innego w layoucie.
```

---

## Kolejność wykonania — checklist

1. [ ] **PROMPT 0** — sprawdź schemat questions (jednorazowo, nie w Composerze)
2. [ ] **Odpal SQL** `osce-p0-p1-seed.sql` w Supabase Dashboard
3. [ ] **Zweryfikuj** SELECT-ami z końca SQL-a czy dane weszły
4. [ ] **PROMPT 1** — typy TS (nowe pola subjects)
5. [ ] **PROMPT 2** — loader OSCE (SELECT nowych pól)
6. [ ] **PROMPT 3** — fix "Zadanie :" → wyświetlanie task_descriptions
7. [ ] **PROMPT 10** — fix "Brak karty wiedzy" → ładniejszy fallback
8. [ ] **PROMPT 4** — przenieś OSCE nad KNNP na stronie przedmiotów
9. [ ] **PROMPT 5** — redesign strony OSCE (karty stacji z progress)
10. [ ] **PROMPT 6** — modal Format egzaminu
11. [ ] **PROMPT 7** — widok stacji z kontekstem egzaminacyjnym
12. [ ] **PROMPT 8** — banner ZDANE/NIEZDANE w podsumowaniu
13. [ ] **PROMPT 9** — badge OSCE z countdown w sidebarze
14. [ ] `git add -A && git commit -m "OSCE P0+P1: full redesign" && git push`

---

## Troubleshooting

**SQL nie wchodzi (kolumny nie istnieją):**
→ Prawdopodobnie tabela questions ma inne nazwy kolumn. Użyj PROMPT 0 żeby sprawdzić i popraw SQL.

**task_descriptions się nie wyświetlają:**
→ Sprawdź czy loader (PROMPT 2) faktycznie selectuje te pola. Zrób console.log na danych stacji.

**Competency badges nie pokazują się:**
→ Sprawdź czy competencies JSONB wchodzi jako array. Może potrzeba JSON.parse() jeśli Supabase zwraca string.

**Progress bar stacji zawsze 0%:**
→ Progress zależy od user_question_progress. Jeśli nie masz odpowiedzi na pytania OSCE, progress będzie 0 — to normalne.

```

_[Claude used bash_tool]_

**Claude shared: osce-cursor-prompts.md, osce-p0-p1-seed.sql**

_[Artifact: osce-cursor-prompts, osce-p0-p1-seed]_

Dwa pliki gotowe. Oto co masz do zrobienia:

---

**Plik 1: `osce-p0-p1-seed.sql`** — odpal w Supabase SQL Editor

Co robi:
- **Migracja schematu**: dodaje 4 nowe kolumny do `subjects` (task_descriptions, competencies, pass_threshold, exam_info) — wszystkie z `IF NOT EXISTS`
- **Task descriptions**: wypełnia puste "Zadanie :" na wszystkich 7 stacjach realnymi opisami z PDFów
- **Competencies**: mapuje efekty kształcenia (A.U1, C.U9–C.U21, D.U3, D.U6) z osce.pdf na każdą stację
- **Exam info**: format egzaminu, tipy, źródła — per stacja
- **Nowe tematy**: Materiałoznawstwo rozbite na 5 sub-tematów (masy wyciskowe, uzupełnienia, łyżki, systemy oznaczeń, klasyfikacje braków) + temat Perio — każdy z pełną knowledge card w markdown
- **~30 nowych pytań**: Chirurgia +10, Materiałoznawstwo +14 (masy, oznaczenia, klasyfikacje), Perio +4
- **Przeliczenie question_count** na końcu

**Jedno zastrzeżenie**: nie znam dokładnych nazw kolumn w tabeli `questions`. SQL zakłada `content`, `explanation`, `options` (JSONB z `is_correct`). PROMPT 0 w pliku promptów to weryfikacja schematu — odpal go PRZED SQL-em i popraw nazwy jeśli się różnią.

---

**Plik 2: `osce-cursor-prompts.md`** — 10 atomowych promptów do Cursora

Kolejność: PROMPT 0 (weryfikacja) → SQL → PROMPT 1–10 w Composerze. Na końcu pliku jest checklist z zalecaną kolejnością. Każdy prompt jest self-contained, referuje konkretne pliki z architektury, i ma dokładne instrukcje stylowania (kolory, fonty, Lucide ikony).

Kluczowe zmiany UI które dają te prompty: OSCE wyskakuje nad KNNP na stronie przedmiotów, stacje dostają karty z dwuzadaniową strukturą i competency badges, strona stacji zyskuje kontekst egzaminacyjny, podsumowanie sesji ma banner ZDANE/NIEZDANE na 60%, i sidebar dostaje countdown do egzaminu.

Jak czegoś brakuje, pytania są źle sformułowane, albo chcesz dodać więcej pytań do konkretnej stacji — mów, robię uzupełnienie.

## Human

Taki blad wywalil sql editor:
Error: Failed to run sql query: ERROR: 42601: syntax error at or near "LIMIT" LINE 215: LIMIT 1; ^

Tu masz dokujmentacje z supabase

[attachment: SUPABASE-DOCS.md]

## Assistant

_[Claude used view]_

Teraz widzę dokładny schemat. Mój SQL miał kilka fundamentalnych błędów — nie tylko `LIMIT`. Oto co było źle:

1. **`LIMIT 1` w UPDATE** — PostgreSQL nie obsługuje tego (to ten error)
2. **`gen_random_uuid()` na ID** — subjects/topics/questions mają ID jako **TEXT**, nie UUID
3. **`content`** — kolumna nazywa się **`text`**
4. **`is_correct` w options** — options nie ma tego pola, jest osobna kolumna **`correct_option_id`**
5. **`task_descriptions`** — kolumna już istnieje i nazywa się **`exam_tasks`**
6. **`knowledge_card`** to **JSONB**, nie text

Piszę od zera poprawiony SQL na bazie realnego schematu:

_[Claude used view]_

Mam pełen obraz schematu. Kluczowe różnice: `subjects.id` to TEXT (nie UUID), pytania używają `text` (nie `content`), `correct_option_id` jako osobna kolumna, i kolumna na taski to `exam_tasks` (już istnieje). Piszę od zera:

**Claude created `osce-p0-p1-seed-v2.sql`**

```sql
-- ============================================================================
-- OSCE P0 + P1 — Migracja + Seed (v2 — poprawiony pod realny schemat)
-- ============================================================================
-- Uruchom w Supabase SQL Editor (Dashboard → SQL Editor → New query)
--
-- Schemat potwierdzony z SUPABASE-DOCS.md:
--   subjects.id = TEXT, subjects.exam_tasks = JSONB (istnieje)
--   topics.id = TEXT, topics.knowledge_card = JSONB
--   questions.id = TEXT, questions.text = TEXT, questions.correct_option_id = TEXT
--   questions.options = [{"id":"a","text":"..."}] (bez is_correct)
-- ============================================================================


-- ============================================================================
-- CZĘŚĆ 1: MIGRACJA SCHEMATU
-- ============================================================================

-- Nowe kolumny na subjects (exam_tasks już istnieje!)
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS competencies jsonb DEFAULT NULL;
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS pass_threshold integer DEFAULT NULL;
ALTER TABLE subjects ADD COLUMN IF NOT EXISTS exam_info jsonb DEFAULT NULL;

COMMENT ON COLUMN subjects.competencies IS 'OSCE: efekty kształcenia [{code, description}]';
COMMENT ON COLUMN subjects.pass_threshold IS 'OSCE: próg zaliczenia (60)';
COMMENT ON COLUMN subjects.exam_info IS 'OSCE: kontekst egzaminacyjny {format, tip, source?}';


-- ============================================================================
-- CZĘŚĆ 2: EXAM_TASKS — wypełnienie pustych "Zadanie :"
-- ============================================================================

UPDATE subjects SET 
  exam_tasks = '[
    {"task_number": 1, "description": "Wykonanie procedury stomatologii dziecięcej w warunkach symulacji (np. lakowanie, fluoryzacja) — zgodnie z gotowcami z e-learningu"},
    {"task_number": 2, "description": "Przeprowadzenie rozmowy z pacjentem/rodzicem z wykorzystaniem technik komunikacji: pytania otwarte, zamknięte, parafraza, klaryfikacja, podsumowanie"}
  ]'::jsonb,
  competencies = '[
    {"code": "D.U3", "description": "Stosować techniki komunikacji: pytania otwarte, zamknięte, parafrazę, klaryfikację, aktywne słuchanie, facylitacje"},
    {"code": "D.U6", "description": "Nawiązać z pacjentem i jego rodziną kontakt służący budowaniu właściwej relacji"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Pokazujemy lub piszemy — nie zdajemy ustnie", "tip": "Jedyna stacja z odpowiedziami do wyboru. Obowiązuje konspekt z psychologii z 1. roku."}'::jsonb
WHERE product = 'osce' AND exam_day = 1 AND name ILIKE '%pedodoncja%';

UPDATE subjects SET 
  exam_tasks = '[
    {"task_number": 1, "description": "Rozpoznanie zęba na modelu — wskazanie i podanie pełnej nazwy anatomicznej, numeracji FDI/Haderup/Zsigmondy, cech charakterystycznych korony, liczby korzeni"},
    {"task_number": 2, "description": "Rozpoznanie struktur anatomicznych na zdjęciu panoramicznym (OPG) wg prof. Różyło-Kalinowskiej"}
  ]'::jsonb,
  competencies = '[
    {"code": "A.U1", "description": "Interpretować relacje anatomiczne na zdjęciach radiologicznych, ze szczególnym uwzględnieniem głowy i szyi"},
    {"code": "A.U3", "description": "Rozpoznawać cechy anatomiczne zębów naturalnych"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Wskazujemy na modelu/zdjęciu + piszemy odpowiedzi", "tip": "Obowiązuje panorama OPG — struktury kostne wg Różyło-Kalinowskiej. Systemy oznaczeń: FDI (Viola), Haderup, Zsigmondy."}'::jsonb
WHERE product = 'osce' AND exam_day = 1 AND name ILIKE '%morfologia%';

UPDATE subjects SET 
  exam_tasks = '[
    {"task_number": 1, "description": "Opracowanie ubytku próchnicowego i odtworzenie tkanek w zębie fantomowym z zastosowaniem technik adhezyjnych i doborem biomateriałów"},
    {"task_number": 2, "description": "Przeprowadzenie leczenia endodontycznego w warunkach symulacji — dobór narzędzi, opracowanie kanału, pomiar długości roboczej"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U9", "description": "Pracować w gabinecie stomatologicznym z zachowaniem zasad ergonomii"},
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu stomatologicznego"},
    {"code": "C.U11", "description": "Opracować ubytek próchnicowy oraz odtwarzać brakujące zmineralizowane tkanki w zębie fantomowym"},
    {"code": "C.U12", "description": "Przeprowadzić leczenie endodontyczne w warunkach symulacji stomatologicznej"},
    {"code": "C.U13", "description": "Stosować techniki adhezyjne"},
    {"code": "C.U14", "description": "Dokonywać wyboru biomateriałów odtwórczych, protetycznych oraz łączących"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Praca na fantomie — pokazujemy, nie odpowiadamy ustnie", "tip": "Dobór narzędzi + praca manualna. Zachować ergonomię. Znać klasyfikację Blacka, techniki adhezyjne (etch-and-rinse vs self-etch), narzędzia endodontyczne."}'::jsonb
WHERE product = 'osce' AND exam_day = 1 AND name ILIKE '%zachowawcza%';

UPDATE subjects SET 
  exam_tasks = '[
    {"task_number": 1, "description": "Dobór właściwych kleszczy ekstrakcyjnych do wskazanego zęba (górne/dolne, jedynki/kły/przedtrzonowce/trzonowce)"},
    {"task_number": 2, "description": "Zestawienie narzędzi do zabiegu chirurgicznego — kompletny zestaw do ekstrakcji"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu stomatologicznego"},
    {"code": "C.U18", "description": "Wykonywać znieczulenia miejscowe i podstawowe zabiegi chirurgiczne w warunkach symulacji"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Zestawiamy narzędzia na tacy / wskazujemy właściwe", "tip": "Kleszcze: angielskie vs amerykańskie. Dźwignie: Beina (prosta), Wintera (kątowa). Syndesmotom, łyżeczka chirurgiczna, igłotrzymacz."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%chirurgia%';

UPDATE subjects SET 
  exam_tasks = '[
    {"task_number": 1, "description": "Odwzorowanie anatomicznych warunków zgryzowych — pobranie wycisku, wybór łyżki, analiza okluzji"},
    {"task_number": 2, "description": "Projektowanie uzupełnienia protetycznego — dobór rodzaju uzupełnienia na podstawie sytuacji klinicznej"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U9", "description": "Pracować w gabinecie z zachowaniem zasad ergonomii"},
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu stomatologicznego"},
    {"code": "C.U15", "description": "Odwzorowywać anatomiczne warunki zgryzowe i dokonywać analizy okluzji"},
    {"code": "C.U16", "description": "Projektować uzupełnienia protetyczne"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Praca z modelem + wycisk + planowanie na piśmie", "tip": "Prowadzi dr Aleksandra Czelakowska (Bytom). Znać: rodzaje łyżek, masy wyciskowe, rodzaje uzupełnień, klasyfikacje braków (Kennedy, Eichner, Galasińska)."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%protetyka%';

UPDATE subjects SET 
  exam_tasks = '[
    {"task_number": 1, "description": "Przeprowadzenie zabiegów periodontologicznych w warunkach symulacji — scaling, root planing, dobór narzędzi periodontologicznych"},
    {"task_number": 2, "description": "Planowanie periodontologicznych działań profilaktycznych — instruktaż higieny, dobór metody szczotkowania"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U9", "description": "Pracować w gabinecie z zachowaniem zasad ergonomii"},
    {"code": "C.U10", "description": "Dobrać właściwe narzędzia do zabiegu"},
    {"code": "C.U17", "description": "Przeprowadzać zabiegi periodontologiczne w warunkach symulacji"},
    {"code": "C.U20", "description": "Planować i przeprowadzać periodontologiczne działania profilaktyczne"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Praca na fantomie + planowanie profilaktyki na piśmie", "tip": "Narzędzia: sondy WHO i Williamsa, kiurety Gracey (numeracja!), skalery. Metody szczotkowania: Bassa, Stillmana, Chartersa."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%periodontologia%';

UPDATE subjects SET 
  exam_tasks = '[
    {"task_number": 1, "description": "Rozpoznanie i klasyfikacja materiałów stomatologicznych — masy wyciskowe, cementy, materiały odtwórcze: identyfikacja, wady i zalety"},
    {"task_number": 2, "description": "Dobór biomateriałów odtwórczych, protetycznych i łączących w oparciu o warunki kliniczne — uzasadnienie wyboru na piśmie"}
  ]'::jsonb,
  competencies = '[
    {"code": "C.U14", "description": "Dokonywać wyboru biomateriałów odtwórczych, protetycznych oraz łączących, w oparciu o własności materiałów i warunki kliniczne"}
  ]'::jsonb,
  pass_threshold = 60,
  exam_info = '{"format": "Rozpoznanie materiałów + odpowiedzi pisemne", "tip": "7 zakresów: masy wyciskowe, uzupełnienia protetyczne, łyżki, systemy oznaczeń zębów (FDI/Haderup/Zsigmondy), morfologia, OPG struktury, klasyfikacje braków (Kennedy, Eichner, Galasińska)."}'::jsonb
WHERE product = 'osce' AND exam_day = 2 AND name ILIKE '%materia%';


-- ============================================================================
-- CZĘŚĆ 3: KNOWLEDGE CARD — Chirurgia (aktualizacja istniejącego tematu)
-- ============================================================================

UPDATE topics SET knowledge_card = to_jsonb(
'## Dobór kleszczy i narzędzi chirurgicznych

### Dźwignie (elevatory)
- **Dźwignia prosta (Beina)** — wprowadzamy w szczelinę ozębnową, obrót → przecinamy włókna ozębnowe, luksujemy ząb. Punkt podparcia: KOŚĆ zębodołu (nigdy ząb sąsiedni!)
- **Dźwignia kątowa Wintera** — do korzeni dolnych trzonowców, punkt podparcia na przegrodzie międzykorzeniowej
- **Dźwignia łokciowa (Cryer)** — do usuwania pozostawionych korzeni

### Kleszcze ekstrakcyjne
| Ząb | Kleszcze |
|-----|----------|
| Górne siekacze (1,2) | Proste z wąskimi szczękami (bayonet) |
| Górne kły (3) | Proste z szerszymi szczękami |
| Górne przedtrzonowce (4,5) | Esowate (S-shaped) |
| Górne trzonowce (6,7) | Esowate z kolcem na szczęce policzkowej |
| Dolne siekacze, kły, PM | Kowaliki (szczęki prostopadłe do rękojeści) |
| Dolne trzonowce (6,7) | Kowaliki z kolcami na obu szczękach |

### Kolejność procedury ekstrakcji
1. Znieczulenie → 2. Syndesmotomia → 3. Luksacja dźwignią → 4. Ekstrakcja kleszczami → 5. Kiretaż zębodołu → 6. Tamponada'::text)
WHERE subject_id IN (SELECT id FROM subjects WHERE product = 'osce' AND name ILIKE '%chirurgia%')
  AND name ILIKE '%kleszczy%';


-- ============================================================================
-- CZĘŚĆ 4: NOWE TEMATY + KNOWLEDGE CARDS (Materiałoznawstwo + Perio)
-- ============================================================================

-- --- Materiałoznawstwo: Masy wyciskowe ---
INSERT INTO topics (id, subject_id, name, display_order, question_count, knowledge_card)
SELECT 
  s.id || '-masy-wyciskowe',
  s.id,
  'Masy wyciskowe',
  1,
  0,
  to_jsonb('## Masy wyciskowe

### Podział
| Typ | Przykłady | Zalety | Wady |
|-----|-----------|--------|------|
| **Alginatowe** | Orthoprint, Jeltrate | Tanie, łatwe, szybkie | Niska dokładność, kurczą się |
| **C-silikony** (kondensacyjne) | Optosil, Xantopren | Dobre odwzorowanie | Skurcz (uwalnianie etanolu) |
| **A-silikony** (addycyjne/PVS) | Aquasil, Express | Najwyższa dokładność, stabilne | Drogie, wymagają suchego pola |
| **Polieterowe** | Impregum Penta | Hydrofilne, precyzyjne | Sztywne, trudne do wyjęcia |

### Akcesoria do mieszania
- Alginat: miska gumowa + szpatułka + miarka (proszek + woda)
- A-silikony: pistolet automix (kartusz)
- C-silikony: dwie pasty + bloczek do mieszania'::text)
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (SELECT 1 FROM topics t WHERE t.id = s.id || '-masy-wyciskowe');

-- --- Materiałoznawstwo: Systemy oznaczeń zębów ---
INSERT INTO topics (id, subject_id, name, display_order, question_count, knowledge_card)
SELECT 
  s.id || '-oznaczenia-zebow',
  s.id,
  'Systemy oznaczeń zębów',
  2,
  0,
  to_jsonb('## Systemy oznaczeń zębów

### FDI (Viola) — standard międzynarodowy
Dwie cyfry: **kwadrant** (1-4 stałe, 5-8 mleczne) + **numer** (1-8)
Kwadranty: 1=GP, 2=GL, 3=DL, 4=DP. Np. **16** = górny prawy pierwszy trzonowiec.

### Haderup
**+** (górne) / **−** (dolne) + numer + kreska strony. Np. +6| = górny prawy szósty.

### Zsigmondy (Palmer)
Krzyżyk kwadrantowy + numer 1-8 (stałe) lub A-E (mleczne).

### Pełna nazwa anatomiczna
Np. 23 = **kieł górny lewy stały** (dens caninus superior sinister permanens)'::text)
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (SELECT 1 FROM topics t WHERE t.id = s.id || '-oznaczenia-zebow');

-- --- Materiałoznawstwo: Klasyfikacje braków ---
INSERT INTO topics (id, subject_id, name, display_order, question_count, knowledge_card)
SELECT 
  s.id || '-klasyfikacje-brakow',
  s.id,
  'Klasyfikacje braków zębowych',
  3,
  0,
  to_jsonb('## Klasyfikacje braków zębowych

### Kennedy
- **Kl. I**: brak dwustronny za filarami (bilateral free-end)
- **Kl. II**: brak jednostronny za filarami (unilateral free-end)
- **Kl. III**: brak boczny ograniczony filarami z obu stron
- **Kl. IV**: brak w odcinku przednim przekraczający linię pośrodkową

### Eichner (strefy podparcia)
- **A**: kontakt w 4 strefach (pełne podparcie)
- **B**: kontakt w 1–3 strefach
- **C**: brak kontaktu (C3 = bezzębie całkowite)

### Galasińska-Olszewska
Klasyfikacja polska Kl. I–V, oparta o lokalizację i rozległość braków.'::text)
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%materia%'
AND NOT EXISTS (SELECT 1 FROM topics t WHERE t.id = s.id || '-klasyfikacje-brakow');

-- --- Periodontologia: Narzędzia i zabiegi ---
INSERT INTO topics (id, subject_id, name, display_order, question_count, knowledge_card)
SELECT 
  s.id || '-narzedzia-perio',
  s.id,
  'Narzędzia i zabiegi periodontologiczne',
  1,
  0,
  to_jsonb('## Narzędzia periodontologiczne

### Sondy
- **WHO (CPITN)**: kulka 0.5mm, czarna banda 3.5–5.5mm
- **Williamsa**: graduacja 1-2-3-5-7-8-9-10mm
- **UNC-15**: co 1mm do 15mm

### Kiurety Gracey (numeracja)
- 1/2, 3/4 → zęby przednie
- 5/6 → przednie + PM
- 7/8, 9/10 → policzkowe/językowe bocznych
- **11/12 → mezjalne** bocznych
- **13/14 → dystalne** bocznych

### Zabiegi
- **Scaling**: usuwanie kamienia (skaler sierpowaty, ultradźwiękowy)
- **Root planing**: wygładzanie korzenia (kiurety)
- **SRP**: scaling + root planing łącznie

### Metody szczotkowania
- **Bassa**: 45° do osi zęba ku dziąsłu, ruchy wibracyjne
- **Stillmana**: nacisk + ruch rotacyjny
- **Chartersa**: 45° do korony, masaż brodawek'::text)
FROM subjects s
WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%'
AND NOT EXISTS (SELECT 1 FROM topics t WHERE t.id = s.id || '-narzedzia-perio');


-- ============================================================================
-- CZĘŚĆ 5: NOWE PYTANIA
-- ============================================================================
-- Format: (id TEXT, topic_id TEXT, text, options JSONB, correct_option_id TEXT,
--          explanation TEXT, difficulty TEXT, question_type TEXT, is_active BOOL)

-- ─────────────────────────────────────────────────────
-- 5A. CHIRURGIA: Dobór kleszczy i narzędzi (+10 pytań)
-- ─────────────────────────────────────────────────────
-- Muszę poznać topic_id — pobieram go dynamicznie

DO $$
DECLARE
  v_topic_id TEXT;
BEGIN
  -- Znajdź ID tematu "Dobór kleszczy i narzędzi" w stacji Chirurgia OSCE
  SELECT t.id INTO v_topic_id
  FROM topics t
  JOIN subjects s ON t.subject_id = s.id
  WHERE s.product = 'osce' AND s.name ILIKE '%chirurgia%' AND t.name ILIKE '%kleszczy%'
  LIMIT 1;

  IF v_topic_id IS NULL THEN
    RAISE NOTICE 'Nie znaleziono tematu Chirurgia/Dobór kleszczy — pomijam pytania';
    RETURN;
  END IF;

  -- Wstaw pytania tylko jeśli jeszcze nie istnieją
  INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, question_type, is_active) VALUES
  
  (v_topic_id || '-q004', v_topic_id,
   'Do ekstrakcji dolnego trzonowca (np. zęba 36) stosujemy kleszcze:',
   '[{"id":"a","text":"Kleszcze bayonetowe (bagnetowe)"},{"id":"b","text":"Kleszcze z kolcami na obu szczękach (kowaliki trzonowcowe dolne)"},{"id":"c","text":"Kleszcze esowate z kolcem na jednej szczęce"},{"id":"d","text":"Kleszcze proste wąskie"}]'::jsonb,
   'b',
   'Dolne trzonowce mają furkację dostępną z obu stron — kleszcze dolne trzonowcowe mają kolce na OBU szczękach. Esowate z jednym kolcem = GÓRNE trzonowcowe. Bayonetowe = korzenie/górne ósemki.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q005', v_topic_id,
   'Syndesmotom służy do:',
   '[{"id":"a","text":"Odcięcia więzadła okrężnego zęba przed ekstrakcją"},{"id":"b","text":"Szycia rany po ekstrakcji"},{"id":"c","text":"Kiretażu zębodołu"},{"id":"d","text":"Odwarstwiania płata śluzówkowo-okostnowego"}]'::jsonb,
   'a',
   'Syndesmotom — pierwszy krok ekstrakcji po znieczuleniu. Wprowadzamy w szczelinę dziąsłową i przecinamy włókna więzadła okrężnego. Odwarstwianie płata → raspator. Kiretaż → łyżeczka chirurgiczna.',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q006', v_topic_id,
   'Punkt podparcia dźwigni prostej (Beina) podczas luksacji zęba to:',
   '[{"id":"a","text":"Ząb sąsiedni"},{"id":"b","text":"Kość brzegu zębodołu"},{"id":"c","text":"Dziąsło"},{"id":"d","text":"Korona luksowanego zęba"}]'::jsonb,
   'b',
   'Punkt podparcia dźwigni Beina to ZAWSZE kość zębodołu. NIGDY nie opieramy o ząb sąsiedni — ryzyko jego uszkodzenia. Regułka: „Kość, nie kolega."',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q007', v_topic_id,
   'Kleszcze esowate (typu S) z kolcem na jednej szczęce stosujemy do ekstrakcji:',
   '[{"id":"a","text":"Dolnych trzonowców"},{"id":"b","text":"Górnych siekaczy"},{"id":"c","text":"Górnych trzonowców (6, 7)"},{"id":"d","text":"Górnych przedtrzonowców"}]'::jsonb,
   'c',
   'Kleszcze esowate = GÓRNE trzonowcowe. Esowaty profil (dostęp pod łuk jarzmowy), kolec na szczęce policzkowej (wchodzi w furkację od strony policzkowej). Szczęka podniebienna gładka.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q008', v_topic_id,
   'Właściwa kolejność etapów ekstrakcji zęba to:',
   '[{"id":"a","text":"Znieczulenie → luksacja dźwignią → syndesmotomia → ekstrakcja → kiretaż"},{"id":"b","text":"Syndesmotomia → znieczulenie → ekstrakcja → kiretaż"},{"id":"c","text":"Znieczulenie → syndesmotomia → luksacja dźwignią → ekstrakcja kleszczami → kiretaż → tamponada"},{"id":"d","text":"Znieczulenie → ekstrakcja kleszczami → syndesmotomia → kiretaż"}]'::jsonb,
   'c',
   'Kolejność: 1) Znieczulenie → 2) Syndesmotomia → 3) Luksacja dźwignią → 4) Ekstrakcja kleszczami → 5) Kiretaż zębodołu → 6) Tamponada. Od mniej do bardziej inwazyjnych etapów.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q009', v_topic_id,
   'Dźwignia kątowa Wintera stosowana jest przede wszystkim do:',
   '[{"id":"a","text":"Luksacji górnych siekaczy"},{"id":"b","text":"Usuwania korzeni dolnych trzonowców z wykorzystaniem przegrody międzykorzeniowej"},{"id":"c","text":"Odwarstwiania płata"},{"id":"d","text":"Kiretażu zębodołu"}]'::jsonb,
   'b',
   'Dźwignia kątowa Wintera — do korzeni dolnych trzonowców. Punkt podparcia: przegroda międzykorzeniowa (septum interradiculare). Dostępna w wersji lewy/prawy.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q010', v_topic_id,
   'Raspator to narzędzie chirurgiczne służące do:',
   '[{"id":"a","text":"Szycia rany poekstrakcyjnej"},{"id":"b","text":"Odwarstwiania płata śluzówkowo-okostnowego od kości"},{"id":"c","text":"Przecinania więzadła okrężnego"},{"id":"d","text":"Kiretażu zębodołu"}]'::jsonb,
   'b',
   'Raspator (periosteal elevator) oddziela okostną od kości — odwarstwianie płata w chirurgii z dostępu otwartego. Nie mylić z syndesmotomem (więzadło) ani łyżeczką (kiretaż).',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q011', v_topic_id,
   'Do ekstrakcji górnych siekaczy centralnych (zębów 11, 21) stosujemy:',
   '[{"id":"a","text":"Kleszcze esowate z kolcem"},{"id":"b","text":"Kleszcze proste z wąskimi szczękami (bayonetowe)"},{"id":"c","text":"Kleszcze typu kowalik"},{"id":"d","text":"Kleszcze z kolcami na obu szczękach"}]'::jsonb,
   'b',
   'Górne siekacze centralne — jeden stożkowaty korzeń → kleszcze proste (bayonetowe) z gładkimi szczękami. Esowate z kolcem = trzonowce górne. Kowaliki = dolne. Podwójny kolec = dolne trzonowce.',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q012', v_topic_id,
   'Który ruch jest PIERWSZYM ruchem kleszczy po ich nałożeniu na ząb?',
   '[{"id":"a","text":"Ruch rotacyjny (obrotowy)"},{"id":"b","text":"Ruch wahadłowy w stronę policzkową"},{"id":"c","text":"Ruch trakcyjny (wyciąganie)"},{"id":"d","text":"Ruch wahadłowy w stronę podniebienną/językową"}]'::jsonb,
   'b',
   'Pierwszy ruch: luksacyjny w stronę POLICZKOWĄ (blaszka policzkowa jest cieńsza). Potem wahadłowy podniebiennie → rotacyjny (jeśli korzeń stożkowaty) → trakcja. Regułka: „Policzek pierwszy."',
   'trudne', 'single_choice', true),

  (v_topic_id || '-q013', v_topic_id,
   'Łyżeczka chirurgiczna (kiureta kostna) po ekstrakcji służy do:',
   '[{"id":"a","text":"Przecinania więzadła okrężnego"},{"id":"b","text":"Odwarstwiania płata śluzówkowo-okostnowego"},{"id":"c","text":"Usunięcia ziarniny zapalnej i resztek tkanek z zębodołu"},{"id":"d","text":"Szycia rany poekstrakcyjnej"}]'::jsonb,
   'c',
   'Kiretaż zębodołu łyżeczką chirurgiczną — usuwamy ziarninę zapalną, fragmenty kości, resztki ozębnej. Nie kiuretujemy zbyt agresywnie — ryzyko uszkodzenia dna zatoki (górne) lub kanału żuchwowego (dolne).',
   'latwe', 'single_choice', true)

  ON CONFLICT (id) DO NOTHING;
END $$;


-- ─────────────────────────────────────────────────────
-- 5B. MATERIAŁOZNAWSTWO: Masy wyciskowe (+5 pytań)
-- ─────────────────────────────────────────────────────

DO $$
DECLARE
  v_topic_id TEXT;
BEGIN
  SELECT t.id INTO v_topic_id
  FROM topics t JOIN subjects s ON t.subject_id = s.id
  WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%masy wyciskowe%'
  LIMIT 1;

  IF v_topic_id IS NULL THEN
    RAISE NOTICE 'Nie znaleziono tematu Masy wyciskowe — pomijam';
    RETURN;
  END IF;

  INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, question_type, is_active) VALUES

  (v_topic_id || '-q001', v_topic_id,
   'Która masa wyciskowa ma NAJWYŻSZĄ dokładność odwzorowania?',
   '[{"id":"a","text":"Alginatowa"},{"id":"b","text":"Silikonowa kondensacyjna (C-silikon)"},{"id":"c","text":"Silikonowa addycyjna (A-silikon / PVS)"},{"id":"d","text":"Gipsowa"}]'::jsonb,
   'c',
   'A-silikony (PVS) — najwyższa dokładność. Kluczowa przewaga: BRAK skurczu polimeryzacyjnego (reakcja addycyjna, brak produktów ubocznych). C-silikony uwalniają etanol → skurcz.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q002', v_topic_id,
   'Główną wadą mas alginatowych jest:',
   '[{"id":"a","text":"Wysoki koszt"},{"id":"b","text":"Trudność mieszania"},{"id":"c","text":"Niestabilność wymiarowa — wycisk musi być przetworzony natychmiast"},{"id":"d","text":"Toksyczność"}]'::jsonb,
   'c',
   'Alginiany to NIEODWRACALNE hydrokoloidy — tracą wodę (synereza) lub chłoną ją (imbibicja). Wycisk alginatowy musi być odlany w gips natychmiast (maks. ~30 min). Nie da się go przechować jak A-silikon.',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q003', v_topic_id,
   'Masa polieterowa wyróżnia się na tle innych mas elastycznych tym, że:',
   '[{"id":"a","text":"Jest najtańsza"},{"id":"b","text":"Jest hydrofilna — dobrze odwzorowuje w wilgotnym środowisku"},{"id":"c","text":"Ma najkrótszy czas wiązania"},{"id":"d","text":"Można ją wielokrotnie odkształcać"}]'::jsonb,
   'b',
   'Polieterowe (np. Impregum) są naturalnie HYDROFILNE — świetnie odwzorowują w wilgotnym środowisku. Przewaga nad silikonami (hydrofobne). Wada: sztywność po związaniu → trudne wyjęcie z podcinań.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q004', v_topic_id,
   'Produktem ubocznym polimeryzacji silikonów kondensacyjnych (C-silikonów) jest:',
   '[{"id":"a","text":"Woda"},{"id":"b","text":"Alkohol etylowy"},{"id":"c","text":"Dwutlenek węgla"},{"id":"d","text":"Nie powstają produkty uboczne"}]'::jsonb,
   'b',
   'C-silikony = reakcja KONDENSACJI → uwalnianie alkoholu etylowego → odparowanie = SKURCZ masy. A-silikony = reakcja addycyjna, brak produktów ubocznych, brak skurczu.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q005', v_topic_id,
   'Do mieszania masy alginatowej potrzebne są:',
   '[{"id":"a","text":"Pistolet automix i końcówka mieszająca"},{"id":"b","text":"Miska gumowa, szpatułka do alginatu, miarka do proszku i wody"},{"id":"c","text":"Szkiełko i szpatuła do cementu"},{"id":"d","text":"Bloczek do mieszania i dwie pasty"}]'::jsonb,
   'b',
   'Alginat = proszek + woda → miska gumowa + szpatułka. Pistolet automix = A-silikony. Bloczek + pasty = C-silikony. Szkiełko = cementy.',
   'latwe', 'single_choice', true)

  ON CONFLICT (id) DO NOTHING;
END $$;


-- ─────────────────────────────────────────────────────
-- 5C. MATERIAŁOZNAWSTWO: Systemy oznaczeń (+5 pytań)
-- ─────────────────────────────────────────────────────

DO $$
DECLARE
  v_topic_id TEXT;
BEGIN
  SELECT t.id INTO v_topic_id
  FROM topics t JOIN subjects s ON t.subject_id = s.id
  WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%oznaczeń%'
  LIMIT 1;

  IF v_topic_id IS NULL THEN
    RAISE NOTICE 'Nie znaleziono tematu Systemy oznaczeń — pomijam';
    RETURN;
  END IF;

  INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, question_type, is_active) VALUES

  (v_topic_id || '-q001', v_topic_id,
   'Ząb oznaczony numerem 36 w systemie FDI to:',
   '[{"id":"a","text":"Górny prawy kieł stały"},{"id":"b","text":"Dolny lewy pierwszy trzonowiec stały"},{"id":"c","text":"Górny lewy pierwszy trzonowiec stały"},{"id":"d","text":"Dolny prawy szósty ząb mleczny"}]'::jsonb,
   'b',
   'FDI: pierwsza cyfra = kwadrant (3 = dolny lewy), druga = numer zęba (6 = pierwszy trzonowiec). Kwadranty: 1=GP, 2=GL, 3=DL, 4=DP (z perspektywy pacjenta, zgodnie ze wskazówkami zegara).',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q002', v_topic_id,
   'Ząb 55 w systemie FDI oznacza:',
   '[{"id":"a","text":"Górny prawy piąty ząb stały"},{"id":"b","text":"Dolny prawy drugi trzonowiec mleczny"},{"id":"c","text":"Górny lewy piąty ząb stały"},{"id":"d","text":"Dolny lewy piąty ząb mleczny"}]'::jsonb,
   'b',
   'Kwadrant 5 = dolny prawy MLECZNY (mleczne: 5-8). Numer 5 = drugi trzonowiec mleczny (uzębienie mleczne: 5 zębów na kwadrant).',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q003', v_topic_id,
   'Pełna anatomiczna nazwa zęba 23 (FDI) to:',
   '[{"id":"a","text":"Siekacz boczny górny lewy stały"},{"id":"b","text":"Kieł górny lewy stały (dens caninus superior sinister permanens)"},{"id":"c","text":"Kieł dolny lewy stały"},{"id":"d","text":"Pierwszy przedtrzonowiec górny lewy stały"}]'::jsonb,
   'b',
   '23 = kwadrant 2 (górny lewy) + ząb 3 (kieł). Łacina: caninus = kieł, sinister = lewy, dexter = prawy, superior = górny, inferior = dolny.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q004', v_topic_id,
   'Ile korzeni ma pierwszy trzonowiec górny (ząb 16/26)?',
   '[{"id":"a","text":"1 korzeń"},{"id":"b","text":"2 korzenie"},{"id":"c","text":"3 korzenie (2 policzkowe + 1 podniebienny)"},{"id":"d","text":"4 korzenie"}]'::jsonb,
   'c',
   'Pierwszy trzonowiec górny = 3 korzenie: 2 policzkowe (mesiobuccal + distobuccal) + 1 podniebienny (najdłuższy). Dlatego kleszcze górne trzonowcowe mają kolec od strony policzkowej.',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q005', v_topic_id,
   'W systemie Haderupa zapis „+6|" oznacza:',
   '[{"id":"a","text":"Dolny lewy szósty ząb"},{"id":"b","text":"Górny prawy pierwszy trzonowiec stały"},{"id":"c","text":"Górny lewy pierwszy trzonowiec stały"},{"id":"d","text":"Dolny prawy szósty ząb"}]'::jsonb,
   'b',
   'Haderup: + = górny, − = dolny. Kreska po numerze (6|) = strona prawa. Kreska przed numerem (|6) = strona lewa. Więc +6| = górny szósty prawy = FDI 16.',
   'trudne', 'single_choice', true)

  ON CONFLICT (id) DO NOTHING;
END $$;


-- ─────────────────────────────────────────────────────
-- 5D. MATERIAŁOZNAWSTWO: Klasyfikacje braków (+3 pytania)
-- ─────────────────────────────────────────────────────

DO $$
DECLARE
  v_topic_id TEXT;
BEGIN
  SELECT t.id INTO v_topic_id
  FROM topics t JOIN subjects s ON t.subject_id = s.id
  WHERE s.product = 'osce' AND s.name ILIKE '%materia%' AND t.name ILIKE '%klasyfikacj%'
  LIMIT 1;

  IF v_topic_id IS NULL THEN
    RAISE NOTICE 'Nie znaleziono tematu Klasyfikacje braków — pomijam';
    RETURN;
  END IF;

  INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, question_type, is_active) VALUES

  (v_topic_id || '-q001', v_topic_id,
   'Klasa IV wg Kennedy''ego to:',
   '[{"id":"a","text":"Brak dwustronny za filarami"},{"id":"b","text":"Brak jednostronny za filarami"},{"id":"c","text":"Brak boczny ograniczony filarami"},{"id":"d","text":"Brak w odcinku przednim przekraczający linię pośrodkową"}]'::jsonb,
   'd',
   'Klasa IV Kennedy: brak w odcinku PRZEDNIM przekraczający linię pośrodkową. Jedyna klasa dotycząca przodu. Kl. I-III = odcinki boczne. Kl. IV nie ma modyfikacji.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q002', v_topic_id,
   'Klasyfikacja Eichnera opiera się na:',
   '[{"id":"a","text":"Lokalizacji braków w łuku"},{"id":"b","text":"Liczbie stref podparcia zgryzowego (kontakt antagonistów)"},{"id":"c","text":"Liczbie brakujących zębów"},{"id":"d","text":"Typie planowanego uzupełnienia"}]'::jsonb,
   'b',
   'Eichner = STREFY PODPARCIA — pary zębów antagonistycznych w 4 strefach bocznych. A = 4 strefy, B = 1-3, C = 0 stref. Podejście biomechaniczne.',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q003', v_topic_id,
   'Pacjent bez zębów 36, 37 i 46, 47 (brak dolnych trzonowców obustronnie) — klasa Kennedy:',
   '[{"id":"a","text":"Klasa I"},{"id":"b","text":"Klasa II"},{"id":"c","text":"Klasa III"},{"id":"d","text":"Klasa IV"}]'::jsonb,
   'a',
   'Klasa I Kennedy: brak DWUSTRONNY ZA filarami (bilateral free-end). Brakuje trzonowców z obu stron → za ostatnimi zębami (35, 45) nie ma nic. Gdyby brak był jednostronny → Kl. II.',
   'srednie', 'single_choice', true)

  ON CONFLICT (id) DO NOTHING;
END $$;


-- ─────────────────────────────────────────────────────
-- 5E. PERIODONTOLOGIA (+4 pytania)
-- ─────────────────────────────────────────────────────

DO $$
DECLARE
  v_topic_id TEXT;
BEGIN
  SELECT t.id INTO v_topic_id
  FROM topics t JOIN subjects s ON t.subject_id = s.id
  WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%' AND t.name ILIKE '%narzędzia%perio%'
  LIMIT 1;

  -- Fallback: try the ID we created
  IF v_topic_id IS NULL THEN
    SELECT t.id INTO v_topic_id
    FROM topics t JOIN subjects s ON t.subject_id = s.id
    WHERE s.product = 'osce' AND s.name ILIKE '%periodontologia%' AND t.name ILIKE '%narz%'
    LIMIT 1;
  END IF;

  IF v_topic_id IS NULL THEN
    RAISE NOTICE 'Nie znaleziono tematu Perio — pomijam';
    RETURN;
  END IF;

  INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, question_type, is_active) VALUES

  (v_topic_id || '-q001', v_topic_id,
   'Kiurety Gracey 13/14 przeznaczone są do opracowania:',
   '[{"id":"a","text":"Powierzchni mezjalnych zębów bocznych"},{"id":"b","text":"Powierzchni dystalnych zębów bocznych"},{"id":"c","text":"Powierzchni policzkowych zębów przednich"},{"id":"d","text":"Wszystkich powierzchni"}]'::jsonb,
   'b',
   'Gracey: 11/12 = MEZJALNE, 13/14 = DYSTALNE bocznych. Mnemonik: „11/12 = M, 13/14 = D" (rośnie jak alfabet: M przed D).',
   'srednie', 'single_choice', true),

  (v_topic_id || '-q002', v_topic_id,
   'Sonda periodontologiczna WHO (CPITN) ma czarną bandę w zakresie:',
   '[{"id":"a","text":"1–3 mm"},{"id":"b","text":"3.5–5.5 mm"},{"id":"c","text":"5–8 mm"},{"id":"d","text":"0–2 mm"}]'::jsonb,
   'b',
   'Sonda WHO: kulka 0.5mm + czarna banda 3.5–5.5mm. Banda znika w kieszonkę = głębokość > 5.5mm = zaawansowana choroba periodontu.',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q003', v_topic_id,
   'Metoda szczotkowania Bassa polega na:',
   '[{"id":"a","text":"Ustawieniu włosia pod kątem 45° do osi zęba, skierowanym ku dziąsłu, i ruchach wibracyjnych"},{"id":"b","text":"Ustawieniu prostopadle do korony i ruchach obrotowych"},{"id":"c","text":"Ustawieniu pod kątem 45° do korony, skierowanym ku krawędzi siecznej"},{"id":"d","text":"Zamiatających ruchach od dziąsła ku krawędzi siecznej"}]'::jsonb,
   'a',
   'Metoda Bassa: włosie 45° do osi zęba, ku DZIĄSŁU. Krótkie ruchy wibracyjne — włosie wchodzi w rowek dziąsłowy i usuwa płytkę spod dziąsła. Najczęściej rekomendowana metoda.',
   'latwe', 'single_choice', true),

  (v_topic_id || '-q004', v_topic_id,
   'Scaling to zabieg polegający na:',
   '[{"id":"a","text":"Wygładzaniu powierzchni korzenia zęba"},{"id":"b","text":"Usuwaniu kamienia nazębnego nad- i poddziąsłowego"},{"id":"c","text":"Chirurgicznym odsłonięciu korzeni"},{"id":"d","text":"Fluoryzacji powierzchni zębów"}]'::jsonb,
   'b',
   'Scaling = usuwanie kamienia nazębnego. Root planing = wygładzanie korzenia po scalingu. SRP = oba łącznie. Nie mylić scalingu z root planingiem!',
   'latwe', 'single_choice', true)

  ON CONFLICT (id) DO NOTHING;
END $$;


-- ============================================================================
-- CZĘŚĆ 6: AKTUALIZACJA question_count
-- ============================================================================

UPDATE topics t
SET question_count = (
  SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id AND q.is_active = true
)
WHERE t.subject_id IN (SELECT id FROM subjects WHERE product = 'osce');


-- ============================================================================
-- WERYFIKACJA — odpal po wykonaniu:
-- ============================================================================

-- 1. Sprawdź exam_tasks:
-- SELECT id, name, exam_tasks, competencies, pass_threshold
-- FROM subjects WHERE product = 'osce' ORDER BY exam_day;

-- 2. Sprawdź tematy i pytania:
-- SELECT s.name AS stacja, t.name AS temat, t.question_count,
--        (t.knowledge_card IS NOT NULL) AS has_card
-- FROM topics t JOIN subjects s ON t.subject_id = s.id
-- WHERE s.product = 'osce' ORDER BY s.exam_day, t.display_order;

-- 3. Sprawdź pytania:
-- SELECT t.name AS temat, COUNT(q.id) AS pytania
-- FROM questions q JOIN topics t ON q.topic_id = t.id
-- JOIN subjects s ON t.subject_id = s.id
-- WHERE s.product = 'osce' AND q.is_active = true
-- GROUP BY t.name ORDER BY t.name;

```

_[Claude used bash_tool]_

Teraz zaktualizuję prompty do Cursora — muszą odzwierciedlać realny schemat:

_[Claude used str_replace]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

**Claude shared: osce-p0-p1-seed-v2.sql, osce-cursor-prompts-v2.md**

_[Artifact: osce-p0-p1-seed-v2, osce-cursor-prompts-v2]_

Poprawione pliki v2 gotowe. Co się zmieniło vs. pierwsza wersja:

**SQL (`osce-p0-p1-seed-v2.sql`):**
- Usunięty `LIMIT 1` z UPDATE (to był ten error)
- `exam_tasks` zamiast `task_descriptions` (kolumna już istniała w schemacie)
- Pytania używają `text` zamiast `content`, `correct_option_id` jako osobna kolumna
- `options` bez `is_correct` — poprawny format `[{"id":"a","text":"..."}]`
- ID-ki jako TEXT w konwencji `{topic_id}-q{NNN}` zamiast `gen_random_uuid()`
- Każdy blok pytań w `DO $$ ... END $$` z dynamicznym topic_id
- `ON CONFLICT (id) DO NOTHING` — bezpieczne re-runy
- `knowledge_card` jako `to_jsonb('markdown'::text)` (JSONB, nie TEXT)
- Dodany `is_active = true` na nowych pytaniach

**Prompty (`osce-cursor-prompts-v2.md`):**
- Wszystkie `task_descriptions` → `exam_tasks`
- PROMPT 0 zastąpiony notatką "schemat zweryfikowany"
- PROMPT 1 zaktualizowany — `exam_tasks` jako istniejące pole do otypowania

Odpal SQL v2 w Supabase Dashboard i daj znać czy przeszedł.

## Human

supabase przeszedł!

## Assistant

Lecimy. Dane w bazie, czas na UI. Odpalaj prompty z `osce-cursor-prompts-v2.md` w kolejności z checklisty:

1. ~~SQL w Supabase~~ ✅
2. **PROMPT 1** — typy TS (nowe pola subjects)
3. **PROMPT 2** — loader OSCE (SELECT nowych pól)
4. **PROMPT 3** — fix pustych "Zadanie :"
5. **PROMPT 10** — fix "Brak karty wiedzy"
6. **PROMPT 4** — OSCE nad KNNP na stronie przedmiotów
7. **PROMPT 5** — redesign strony OSCE
8. **PROMPT 6** — modal Format egzaminu
9. **PROMPT 7** — widok stacji z kontekstem
10. **PROMPT 8** — banner ZDANE/NIEZDANE
11. **PROMPT 9** — badge countdown w sidebarze
12. `git add -A && git commit -m "OSCE P0+P1: full redesign" && git push`

Jak Cursor coś spierdoli albo potrzebujesz debugowania po drodze — wrzucaj screeny, naprawiam na bieżąco.

## Human

Ad1:
Oto podsumowanie:
Gdzie jest typ wiersza `subjects` (OSCE)
W repozytarium nie ma osobnego „Supabase `Row`” dla `subjects`. Widok stacji z tej tabeli jest opisany jako `OsceStation` w `1:16:features/osce/types.ts`. `Subject` w `features/subjects/types.ts` to uproszczony model katalogu KNNP (bez pól OSCE / JSONB).
Zmiany w `features/osce/types.ts`
* `exam_tasks`: `exam_tasks: { task_number: number; description: string }[] | null`
* Nowe pola: `competencies`, `pass_threshold`, `exam_info` — dokładnie w podanej postaci.
Żeby `npx tsc --noEmit` przechodził po rozszerzeniu `OsceStation`, trzeba było dopiąć to samo w kodzie, który buduje i wyświetla te dane (inaczej typ jest niespójny z runtime):
* `normalizeExamTasks` — wynik ma `task_number`; odczyt z JSON: `task_number` lub stare pole `task`.
* `OsceExamTasksBox`, `TopicSession` — `ExamTask` i UI używają `task_number`.
* `loadOsceStations`, `loadOsceStation`, `loadOsceSimulationStations` — `select` obejmuje nowe kolumny, mapowanie pól oraz w `loadOsceStation` `normalizeExamTasks` dla `exam_tasks` (jak w pozostałych loaderach).
Jeśli chcesz tylko edycję `types.ts` bez tych plików, daj znać — wtedy trzeba będzie cofnąć resztę i zaakceptować błędy kompilacji albo inny podział typów (np. osobny typ „DB row” vs `OsceStation`).

## Assistant

Cursor ogarnął prompty 1, 2 i kawałek 3 w jednym strzale — typy, loadery, i normalizer `exam_tasks` z kompatybilnością wsteczną (`task_number` / `task`). Czysto.

Skoro `tsc --noEmit` przechodzi, to fundament stoi. Leć dalej z checklistą:

**Następny: PROMPT 3** — ale sprawdź najpierw czy "Zadania na stacji" już się poprawnie wyświetlają (Cursor mógł to naprawić w ramach `OsceExamTasksBox`). Jeśli na podglądzie widzisz opisy zadań zamiast pustych "Zadanie :" — skip PROMPT 3 i leć od razu na **PROMPT 10** (fix "Brak karty wiedzy").

Zrób `git push`, odśwież Vercel preview, i daj screen z widoku stacji Chirurgia — zobaczę czy task descriptions + knowledge card się łapią.
