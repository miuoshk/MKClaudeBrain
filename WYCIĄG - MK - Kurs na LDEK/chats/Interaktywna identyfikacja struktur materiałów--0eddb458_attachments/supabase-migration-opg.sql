-- ============================================================
-- MIGRACJA: Stacja OPG — tabele + RLS + seed
-- Wklej CAŁY ten plik do Supabase SQL Editor i odpal.
-- ============================================================

-- 1. Tabela atlasów (referencja do zdjęcia OPG)
CREATE TABLE IF NOT EXISTS opg_atlas_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL,
  source_attribution TEXT,
  width_px INT,
  height_px INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabela struktur (30 per atlas)
CREATE TABLE IF NOT EXISTS opg_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT NOT NULL REFERENCES opg_atlas_images(atlas_id),
  structure_number INT NOT NULL,
  name_pl TEXT NOT NULL,
  name_pl_normalized TEXT NOT NULL,
  accepted_aliases TEXT[] DEFAULT '{}',
  pos_x_pct NUMERIC(5,2) NOT NULL,
  pos_y_pct NUMERIC(5,2) NOT NULL,
  region TEXT CHECK (region IN ('maxilla', 'mandible', 'tmj', 'soft_tissue', 'nasal', 'other')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_opg_atlas_number
  ON opg_structures(atlas_id, structure_number);

-- 3. RLS — publiczny odczyt dla zalogowanych (jak subjects/topics/questions)
ALTER TABLE opg_atlas_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE opg_structures ENABLE ROW LEVEL SECURITY;

CREATE POLICY "opg_atlas_select" ON opg_atlas_images
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "opg_structures_select" ON opg_structures
  FOR SELECT TO authenticated USING (true);

-- 4. Seed: atlas (referencja do zdjęcia)
INSERT INTO opg_atlas_images (atlas_id, image_url, source_attribution, width_px, height_px)
VALUES (
  'opg_standard_01',
  '/images/opg/opg_standard_01.webp',
  'Atlas radiologii stomatologicznej',
  NULL,
  NULL
)
ON CONFLICT (atlas_id) DO NOTHING;

-- 5. Seed: 30 struktur z zmapowanymi współrzędnymi
INSERT INTO opg_structures (id, atlas_id, structure_number, name_pl, name_pl_normalized, accepted_aliases, pos_x_pct, pos_y_pct, region, created_at)
VALUES
  (gen_random_uuid(), 'opg_standard_01', 1,  'Zęby', 'zeby', '{}', 55.20, 97.23, 'other', now()),
  (gen_random_uuid(), 'opg_standard_01', 2,  'Wyrostek zębodołowy szczęki', 'wyrostek zebodolowy szczeki', '{}', 49.49, 46.93, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 3,  'Część zębodołowa żuchwy', 'czesc zebodolowa zuchwy', '{}', 48.17, 80.05, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 4,  'Jama nosowa', 'jama nosowa', '{}', 45.97, 23.00, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 5,  'Małżowina nosowa dolna', 'malzowina nosowa dolna', '{}', 55.20, 28.22, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 6,  'Przegroda nosa', 'przegroda nosa', '{}', 50.07, 29.14, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 7,  'Kolec nosowy przedni', 'kolec nosowy przedni', '{}', 49.63, 37.42, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 8,  'Podniebienie twarde', 'podniebienie twarde', '{}', 38.07, 38.65, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 9,  'Podniebienie miękkie', 'podniebienie miekkie', '{}', 13.91, 49.69, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 10, 'Powietrze pomiędzy podniebieniem a powierzchnią języka', 'powietrze pomiedzy podniebieniem a powierzchnia jezyka', '{}', 30.01, 40.49, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 11, 'Grzbiet języka', 'grzbiet jezyka', '{}', 74.08, 46.62, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 12, 'Dolny brzeg oczodołu', 'dolny brzeg oczodolu', '{}', 64.42, 21.16, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 13, 'Zatoka szczękowa: ściana przyśrodkowa, dolna, tylno-boczna', 'zatoka szczekowa: sciana przysrodkowa, dolna, tylno-boczna', '{}', 34.41, 31.29, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 14, 'Kość jarzmowa', 'kosc jarzmowa', '{}', 70.28, 26.99, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 15, 'Panewka stawu skroniowo-żuchwowego', 'panewka stawu skroniowo-zuchwowego', '{}', 91.22, 22.08, 'tmj', now()),
  (gen_random_uuid(), 'opg_standard_01', 16, 'Otwór słuchowy zewnętrzny', 'otwor sluchowy zewnetrzny', '{}', 1.46, 17.18, 'tmj', now()),
  (gen_random_uuid(), 'opg_standard_01', 17, 'Płatek ucha', 'platek ucha', '{}', 4.83, 54.60, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 18, 'Tylna ściana nosogardzieli', 'tylna sciana nosogardzieli', '{}', 12.59, 31.59, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 19, 'Więzadło rylcowo-gnykowe, jeżeli jest uwapnione', 'wiezadlo rylcowo-gnykowe, jezeli jest uwapnione', '{}', 94.44, 62.57, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 20, 'Kręgosłup szyjny', 'kregoslup szyjny', '{}', 98.24, 56.13, 'other', now()),
  (gen_random_uuid(), 'opg_standard_01', 21, 'Wyrostek kłykciowy', 'wyrostek klykciowy', '{}', 91.22, 30.67, 'tmj', now()),
  (gen_random_uuid(), 'opg_standard_01', 22, 'Wyrostek dziobiasty', 'wyrostek dziobiasty', '{}', 20.06, 42.02, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 23, 'Gałąź żuchwy', 'galaz zuchwy', '{}', 13.76, 61.34, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 24, 'Kąt żuchwy', 'kat zuchwy', '{}', 10.83, 74.53, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 25, 'Trzon żuchwy', 'trzon zuchwy', '{}', 24.16, 77.60, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 26, 'Otwór żuchwy', 'otwor zuchwy', '{}', 90.04, 61.96, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 27, 'Kanał żuchwy', 'kanal zuchwy', '{}', 79.36, 71.47, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 28, 'Otwór bródkowy', 'otwor brodkowy', '{}', 35.14, 84.96, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 29, 'Otwór językowy', 'otwor jezykowy', '{}', 32.36, 79.44, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 30, 'Kość gnykowa', 'kosc gnykowa', '{}', 18.16, 89.87, 'other', now())
ON CONFLICT (atlas_id, structure_number) DO UPDATE SET
  pos_x_pct = EXCLUDED.pos_x_pct,
  pos_y_pct = EXCLUDED.pos_y_pct,
  region = EXCLUDED.region;
