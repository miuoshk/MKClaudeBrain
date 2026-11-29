-- ============================================================
-- SEED: przedmiot + tematy ortodoncji · ldew-ortodoncja
-- Uruchom RAZ, przed pierwszym batchem pytań.
-- Nazwy tematów PODMIEŃ na rzeczywiste rozdziały podręcznika.
-- ============================================================

BEGIN;

-- 1. Przedmiot (jeśli jeszcze nie istnieje)
INSERT INTO public.subjects (id, name, track, product, year, icon_name)
VALUES ('ldew-ortodoncja', 'Ortodoncja', 'stomatologia', 'ldew', 1, 'smile')
ON CONFLICT (id) DO UPDATE
  SET name = EXCLUDED.name;

-- 2. Tematy.
--    UWAGA: nazwa ma opisywać to, co w temacie NAPRAWDĘ jest. Jeśli jeden temat
--    zbiera kilka rozdziałów o różnej treści, nazwij go opisowo albo rozbij na dwa —
--    w pedodoncji temat nazwany „Wybrane patologie rozwoju twarzoczaszki" mieścił
--    cztery rozdziały i tylko ćwierć jego zawartości pasowała do nazwy.
INSERT INTO public.topics (id, subject_id, display_order, name, question_count)
VALUES
  ('ORT-01', 'ldew-ortodoncja',  1, 'PODMIEŃ — nazwa rozdziału 1',  0),
  ('ORT-02', 'ldew-ortodoncja',  2, 'PODMIEŃ — nazwa rozdziału 2',  0),
  ('ORT-03', 'ldew-ortodoncja',  3, 'PODMIEŃ — nazwa rozdziału 3',  0),
  ('ORT-04', 'ldew-ortodoncja',  4, 'PODMIEŃ — nazwa rozdziału 4',  0),
  ('ORT-05', 'ldew-ortodoncja',  5, 'PODMIEŃ — nazwa rozdziału 5',  0),
  ('ORT-06', 'ldew-ortodoncja',  6, 'PODMIEŃ — nazwa rozdziału 6',  0),
  ('ORT-07', 'ldew-ortodoncja',  7, 'PODMIEŃ — nazwa rozdziału 7',  0),
  ('ORT-08', 'ldew-ortodoncja',  8, 'PODMIEŃ — nazwa rozdziału 8',  0),
  ('ORT-09', 'ldew-ortodoncja',  9, 'PODMIEŃ — nazwa rozdziału 9',  0),
  ('ORT-10', 'ldew-ortodoncja', 10, 'PODMIEŃ — nazwa rozdziału 10', 0),
  ('ORT-11', 'ldew-ortodoncja', 11, 'PODMIEŃ — nazwa rozdziału 11', 0),
  ('ORT-12', 'ldew-ortodoncja', 12, 'PODMIEŃ — nazwa rozdziału 12', 0)
  -- dopisz kolejne wiersze wg liczby rozdziałów
ON CONFLICT (id) DO UPDATE
  SET name          = EXCLUDED.name,
      display_order = EXCLUDED.display_order,
      subject_id    = EXCLUDED.subject_id;

COMMIT;

-- 3. Kontrola
SELECT t.id, t.display_order, t.name, t.question_count
  FROM public.topics t
 WHERE t.subject_id = 'ldew-ortodoncja'
 ORDER BY t.display_order;

-- ============================================================
-- ROLLBACK (tylko tematy, gdy nie ma jeszcze pytań)
-- ============================================================
-- DELETE FROM public.topics
--  WHERE subject_id = 'ldew-ortodoncja' AND id LIKE 'ORT-%';
--
-- Jeśli w tematach są już pytania, najpierw:
-- DELETE FROM public.questions WHERE topic_id LIKE 'ORT-%';
