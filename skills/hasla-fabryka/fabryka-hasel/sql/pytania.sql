-- Fabryka haseł: zapytania do banku pytań (Supabase, tylko odczyt).
-- Podmień :TEMAT na kod tematu, np. 'PER-08', a :PRZEDMIOT na subject_id, np. 'ldew-periodontologia'.

-- 0. Tematy przedmiotu (żeby potwierdzić kod i nazwę tematu przed startem).
select * from topics where subject_id = :PRZEDMIOT order by id;

-- 1. Lista pytań tematu do pliku _pytania.json (wynik zapisz dokładnie tak, jak wróci).
select json_agg(json_build_object('id', id, 'cem', source_exam is not null) order by id)
from questions
where topic_id = :TEMAT and is_active;

-- 2. Treść i wyjaśnienia do wyciągu „Pytania z banku" w briefie piszących.
--    Z tego robisz 1–3 zdania na pytanie: sedno i pułapka. Nie wklejaj całych wyjaśnień.
--    Pola source_exam nie przenoś do żadnego pliku z treścią.
select id,
       source_exam is not null                              as cem,
       left(text, 300)                                      as tresc,
       explanation_blocks->>'takeaway'                      as sedno,
       explanation_blocks->>'trap'                          as pulapka,
       left(explanation_blocks->>'correctReason', 400)      as dlaczego
from questions
where topic_id = :TEMAT and is_active
order by id;

-- 3. Kontrola po zakończeniu: ile pytań ma temat (ma się zgadzać z _pytania.json).
select count(*) filter (where source_exam is not null) as cem, count(*) as razem
from questions
where topic_id = :TEMAT and is_active;
