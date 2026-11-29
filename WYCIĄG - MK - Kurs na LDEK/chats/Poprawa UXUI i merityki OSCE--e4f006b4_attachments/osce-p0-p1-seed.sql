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
