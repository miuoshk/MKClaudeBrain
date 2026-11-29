-- 1. Jakiego typu jest kolumna, czy ma default, jakie jeszcze NOT NULL bez defaultu czyhają
SELECT column_name, data_type, udt_name, is_nullable, column_default
  FROM information_schema.columns
 WHERE table_schema = 'public' AND table_name = 'questions'
   AND is_nullable = 'NO'
 ORDER BY ordinal_position;

-- 2. Jakie wartości reserve_bucket już są w bazie i ile pytań w każdej
SELECT reserve_bucket, COUNT(*) AS pytan
  FROM public.questions
 GROUP BY reserve_bucket
 ORDER BY pytan DESC;

-- 3. Jak to wygląda w przedmiotach, które już wgrałeś (perio i śluzówka)
SELECT LEFT(topic_id, 3) AS przedmiot, reserve_bucket, COUNT(*) AS pytan
  FROM public.questions
 GROUP BY 1, 2
 ORDER BY 1, 3 DESC;
