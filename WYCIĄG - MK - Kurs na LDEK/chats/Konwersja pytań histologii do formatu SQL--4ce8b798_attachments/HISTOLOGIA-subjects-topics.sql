-- ============================================================
-- HISTOLOGIA — Subject + Topics (wspólny dla obu tracków)
-- Kolejność: ten plik PRZED HISLEK-e2025-1.sql
-- ============================================================

-- ============================================================
-- KROK 0: Subject — jeden wspólny dla stomatologii i lekarskiego
-- ============================================================
-- UWAGA: jeśli kolumna `track` ma constraint NOT NULL,
-- sprawdź czy baza akceptuje NULL lub zmień na odpowiednią wartość.
-- display_order — ustaw zgodnie z istniejącymi subjects w Twoim projekcie.

INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)
VALUES (
  'histologia',
  'Histologia i embriologia',
  'Histologia',
  'microscope',
  1,
  NULL,       -- ← wspólny subject, bez przypisania do jednego tracka
  'knnp',
  99          -- ← tymczasowy, ustaw właściwy po sprawdzeniu kolejności
)
ON CONFLICT (id) DO UPDATE SET
  name         = EXCLUDED.name,
  short_name   = EXCLUDED.short_name,
  icon_name    = EXCLUDED.icon_name;

-- ============================================================
-- KROK 1: Topics (HIST-01 … HIST-21)
-- HIST-21 (Rozwój zęba) — tylko stomatologia (obsłużysz to w UI/filtrach)
-- ============================================================

INSERT INTO topics (id, subject_id, name, display_order, question_count)
VALUES
  ('HIST-01', 'histologia', 'Metody badawcze',                           1,  0),
  ('HIST-02', 'histologia', 'Cytoplazma',                                 2,  0),
  ('HIST-03', 'histologia', 'Jądro komórkowe',                           3,  0),
  ('HIST-04', 'histologia', 'Tkanka nabłonkowa',                         4,  0),
  ('HIST-05', 'histologia', 'Tkanka łączna',                             5,  0),
  ('HIST-06', 'histologia', 'Tkanka tłuszczowa',                         6,  0),
  ('HIST-07', 'histologia', 'Chrząstka',                                  7,  0),
  ('HIST-08', 'histologia', 'Kości',                                      8,  0),
  ('HIST-09', 'histologia', 'Tkanka nerwowa i układ nerwowy',            9,  0),
  ('HIST-10', 'histologia', 'Tkanka mięśniowa',                          10, 0),
  ('HIST-11', 'histologia', 'Układ krążenia',                            11, 0),
  ('HIST-12', 'histologia', 'Krew i hemopoeza',                          12, 0),
  ('HIST-13', 'histologia', 'Układ odpornościowy i narządy limfatyczne', 13, 0),
  ('HIST-14', 'histologia', 'Układ pokarmowy',                           14, 0),
  ('HIST-15', 'histologia', 'Układ oddechowy',                           15, 0),
  ('HIST-16', 'histologia', 'Skóra',                                     16, 0),
  ('HIST-17', 'histologia', 'Układ moczowy',                             17, 0),
  ('HIST-18', 'histologia', 'Gruczoły wewnątrzwydzielnicze',             18, 0),
  ('HIST-19', 'histologia', 'Układ rozrodczy',                           19, 0),
  ('HIST-20', 'histologia', 'Oko i ucho — specjalne narządy zmysłów',   20, 0),
  ('HIST-21', 'histologia', 'Rozwój zęba',                               21, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- ============================================================
-- WERYFIKACJA
-- ============================================================

-- SELECT id, name FROM subjects WHERE id = 'histologia';
-- SELECT id, name, display_order FROM topics WHERE subject_id = 'histologia' ORDER BY display_order;
