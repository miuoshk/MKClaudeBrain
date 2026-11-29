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
