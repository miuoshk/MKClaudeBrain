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
