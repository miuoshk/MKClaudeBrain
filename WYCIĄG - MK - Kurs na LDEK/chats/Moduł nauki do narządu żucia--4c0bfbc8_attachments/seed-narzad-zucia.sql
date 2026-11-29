-- ============================================
-- SEED: Anatomia i Fizjologia Narządu Żucia
-- Przedmiot: rok 2, stomatologia, KNNP
-- Uruchom w Supabase SQL Editor (idempotentnie)
-- ============================================

-- 1. Przedmiot
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order)
VALUES (
  'stoma-narzad-zucia',
  'Anatomia i Fizjologia Narządu Żucia',
  'Narząd Żucia',
  'scan-face',
  2,
  'stomatologia',
  'knnp',
  13
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  short_name = EXCLUDED.short_name,
  icon_name = EXCLUDED.icon_name,
  year = EXCLUDED.year,
  track = EXCLUDED.track,
  product = EXCLUDED.product,
  display_order = EXCLUDED.display_order;

-- 2. Tematy (7 bloków tematycznych)
INSERT INTO topics (id, subject_id, name, display_order, question_count) VALUES
  ('NZ-01', 'stoma-narzad-zucia', 'Budowa i funkcja narządu żucia — układ kostny i mięśniowy głowy, szyi, obręczy barkowej', 1, 0),
  ('NZ-02', 'stoma-narzad-zucia', 'Staw skroniowo-żuchwowy — budowa, biomechanika, metody badania',                         2, 0),
  ('NZ-03', 'stoma-narzad-zucia', 'Rozwój zgryzu i wyrzynanie zębów — zęby mleczne, stałe, fenomen Godona',                 3, 0),
  ('NZ-04', 'stoma-narzad-zucia', 'Okluzja i artykulacja — normy fizjologiczne, diagram Poselta',                            4, 0),
  ('NZ-05', 'stoma-narzad-zucia', 'Fizjologia przyzębia i błony śluzowej — reakcja miazgi na bodźce',                        5, 0),
  ('NZ-06', 'stoma-narzad-zucia', 'Neurofizjologia głowy i szyi — łuk odruchu, cykl odruchowy, receptory',                   6, 0),
  ('NZ-07', 'stoma-narzad-zucia', 'Funkcje układu stomatognatycznego — żucie, oddychanie, połykanie',                        7, 0)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  display_order = EXCLUDED.display_order,
  question_count = EXCLUDED.question_count;

-- 3. Weryfikacja
SELECT s.short_name, t.id, t.name, t.display_order
FROM topics t
JOIN subjects s ON s.id = t.subject_id
WHERE s.id = 'stoma-narzad-zucia'
ORDER BY t.display_order;
