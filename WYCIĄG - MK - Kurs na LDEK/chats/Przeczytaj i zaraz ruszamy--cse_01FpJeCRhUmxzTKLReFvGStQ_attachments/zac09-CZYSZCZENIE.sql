-- ============================================================
-- CZYSZCZENIE ZAC-09 — usuwa WSZYSTKIE pytania tego tematu z Supabase,
-- żeby zrobić czysty, jednorazowy import wielkiego SQL-a od zera.
--
-- DLACZEGO SIĘ ZDUBLOWAŁO:
-- to_sql.py liczy nowe ID jako "obecny MAX(id) dla tematu + kolejne numery"
-- W MOMENCIE URUCHOMIENIA SQL-a w bazie, a nie w momencie generowania pliku.
-- Każde osobne uruchomienie (tura 1-3, potem poprawione tura 1-3, potem
-- wielki SQL) doklejało NOWĄ porcję ID zamiast nadpisać starą — bo
-- ON CONFLICT (id) łapie tylko identyczne ID, a te za każdym razem
-- wychodziły inne. Efekt: ta sama treść pod wieloma różnymi ID.
--
-- JAK UŻYĆ:
-- 1) Uruchom najpierw sam blok DIAGNOSTYKA (poniżej) i zobacz, ile
--    naprawdę jest wierszy z topic_id = 'ZAC-09'.
-- 2) Jeśli liczba wygląda na rozdmuchaną (powinno być 89) — odpal całość
--    tego pliku. Jest w transakcji (BEGIN...COMMIT), więc jeśli coś
--    wygląda źle po DELETE, możesz zamiast COMMIT dać ROLLBACK.
-- 3) Dopiero POTEM zaimportuj `zac09-CALY-ROZDZIAL-final.sql` — RAZ,
--    jednorazowo. Nie odpalaj już osobnych plików per tura, mamy jeden
--    zbiorczy plik właśnie po to, żeby uniknąć tego bałaganu.
-- ============================================================

-- ── DIAGNOSTYKA (bezpieczne, nic nie zmienia) ──────────────────────
-- Odpal to osobno PRZED czyszczeniem, żeby zobaczyć skalę problemu.
SELECT topic_id, COUNT(*) AS ile, MIN(id) AS pierwsze_id, MAX(id) AS ostatnie_id
  FROM public.questions
 WHERE topic_id = 'ZAC-09'
 GROUP BY topic_id;

-- ── WŁAŚCIWE CZYSZCZENIE ────────────────────────────────────────────
BEGIN;

-- ile usuwamy — zapisz sobie tę liczbę, zanim dasz COMMIT
SELECT COUNT(*) AS do_usuniecia FROM public.questions WHERE topic_id = 'ZAC-09';

DELETE FROM public.questions WHERE topic_id = 'ZAC-09';

-- zeruje licznik w topics, żeby nie został z poprzedniej (zawyżonej) wartości
UPDATE public.topics
   SET question_count = 0
 WHERE id = 'ZAC-09';

-- kontrola: to musi zwrócić 0
SELECT COUNT(*) AS zostalo_po_usunieciu FROM public.questions WHERE topic_id = 'ZAC-09';

-- Jeśli powyższe "zostalo_po_usunieciu" = 0 → wpisz COMMIT;
-- Jeśli coś wygląda źle → wpisz ROLLBACK; i nic się nie zmieni.
COMMIT;

-- ============================================================
-- Po tym: zaimportuj RAZ wyniki/zac09-CALY-ROZDZIAL-final.sql.
-- On sam policzy ID od zera (MAX z pustej tabeli = 0) i wstawi 89 pytań
-- ZAC09-001 ... ZAC09-089. Więcej nic z tego tematu nie odpalaj ponownie
-- bez uprzedniego czyszczenia — inaczej wróci to samo.
-- ============================================================
