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
