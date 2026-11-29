-- ============================================================
-- BATCH: e_zac_2026/5 · ZAC-09
-- 3 pytania · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ZAC-09 (3 pytania) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ZAC-09'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Oceń poprawność stwierdzeń dotyczących skuteczności i charakteru
zapobiegania próchnicy zębów:

1) Jednym z kierunków zapobiegania próchnicy jest całkowite usunięcie węglowodanów z diety pacjenta.
2) Próchnica jest chorobą o jednolitej aktywności i jednakowym stopniu ryzyka u wszystkich pacjentów.
3) Dzięki właściwemu programowi profilaktycznemu próchnicę udaje się całkowicie wyeliminować u każdego pacjenta.
4) Zapobieganie próchnicy nie może być w pełni skuteczne, tak jak zapobieganie większości chorób zakaźnych.
5) Profilaktykę próchnicy określa się jako „zapobieganie małymi krokami”, polegające na równoczesnym stosowaniu wszystkich dostępnych sposobów.$S$, $S$[{"id": "a", "text": "1, 2, 4 i 5"}, {"id": "b", "text": "4 i 5"}, {"id": "c", "text": "2, 4 i 5"}, {"id": "d", "text": "3 i 4"}, {"id": "e", "text": "1 i 5"}]$S$, 'b', $E$Zapobieganie próchnicy nie może być **w pełni skuteczne**, podobnie jak
zapobieganie większości chorób zakaźnych, dlatego określa się je jako
**zapobieganie małymi krokami** — równoczesne stosowanie wszystkich
dostępnych sposobów, które tylko osłabiają atak próchnicy. Nieprawdą jest,
że kierunkiem zapobiegania jest całkowite usunięcie węglowodanów z diety —
w praktyce jest to niemożliwe do osiągnięcia. Nieprawdą jest też, że
próchnica ma jednolitą aktywność i ryzyko u wszystkich pacjentów, ani że
udaje się ją całkowicie wyeliminować — jest chorobą wieloprzyczynową o
zmiennej aktywności, którą można co najwyżej uczynić „kontrolowaną”.$E$),
    (2, $S$Który z poniższych elementów nie wchodzi w skład zapobiegania próchnicy
osobniczego?$S$, $S$[{"id": "a", "text": "dbanie o higienę uzębienia i jamy ustnej"}, {"id": "b", "text": "stosowanie odpowiedniej diety"}, {"id": "c", "text": "fluorowanie wody pitnej lub produktów masowego użytku"}, {"id": "d", "text": "stosowanie preparatów fluorkowych w postaci tabletek lub aplikacji miejscowej"}, {"id": "e", "text": "stosowanie laków szczelinowych jako jednego z elementów czynnego zaangażowania pacjenta w utrzymanie zdrowia jamy ustnej"}]$S$, 'c', $E$Zapobieganie osobnicze polega na dbaniu o **higienę** jamy ustnej,
stosowaniu odpowiedniej **diety**, stosowaniu **preparatów fluorkowych**
(tabletki, metody kontaktowe) oraz stosowaniu **laków szczelinowych**. Jest
to metoda profilaktyki czynnej, wymagająca współdziałania samej
zainteresowanej osoby. Fluorowanie wody pitnej lub produktów masowego
użytku nie należy do tego zestawu — jest to natomiast sposób realizacji
zapobiegania **zbiorowego** (masowego), a nie osobniczego.$E$),
    (3, $S$U pacjenta wdrożono program profilaktyczny dostosowany do aktywności
procesu próchnicowego oraz indywidualnego stopnia ryzyka próchnicy. Jaki
efekt można dzięki temu uzyskać?$S$, $S$[{"id": "a", "text": "uczynienie z próchnicy choroby „kontrolowanej” pod względem aktywności, bez pełnego wyeliminowania jej przyczyn"}, {"id": "b", "text": "całkowite wyeliminowanie próchnicy u pacjenta, podobnie jak w przypadku chorób zakaźnych poddających się szczepieniu"}, {"id": "c", "text": "zredukowanie liczby wymaganych wizyt kontrolnych do zera"}, {"id": "d", "text": "wyeliminowanie konieczności stosowania jakichkolwiek metod profilaktyki domowej"}, {"id": "e", "text": "trwałe zablokowanie rozwoju próchnicy bez konieczności dalszej kontroli stopnia ryzyka"}]$S$, 'a', $E$Zastosowanie programu profilaktycznego dostosowanego do **aktywności** i
**stopnia ryzyka** próchnicy pozwala na uczynienie z niej choroby
„**kontrolowanej**” pod względem aktywności, a nie na jej całkowite
wyeliminowanie. Nieprawdą jest, że efektem jest całkowita eliminacja
próchnicy porównywalna do szczepienia przeciw chorobom zakaźnym —
zapobieganie próchnicy jest wręcz mniej skuteczne niż zapobieganie
większości chorób zakaźnych. Program taki nie zwalnia też pacjenta z
dalszych wizyt kontrolnych ani z profilaktyki domowej, a ryzyko próchnicy
wymaga stałego monitorowania, a nie jednorazowego, trwałego zablokowania.$E$)
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   question_type, batch_label)
SELECT
  'zac-09-' || LPAD((baza.n + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, 3, '0'),
  'ZAC-09',
  nowe.stem,
  nowe.opts::jsonb,
  nowe.klucz,
  nowe.expl,
  'single_choice',
  'e_zac_2026/5'
FROM nowe CROSS JOIN baza
ON CONFLICT (id) DO UPDATE SET
  text              = EXCLUDED.text,
  options           = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation       = EXCLUDED.explanation;

-- ── synchronizacja licznika (obowiązkowa) ───────────────────────────
UPDATE public.topics t
   SET question_count = COALESCE(sub.cnt, 0)
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id IN ('ZAC-09')
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;
