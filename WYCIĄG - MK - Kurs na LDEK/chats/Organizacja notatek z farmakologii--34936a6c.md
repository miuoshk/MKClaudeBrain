# Organizacja notatek z farmakologii

## Human

Tu są rozpiski z farmakologiii na semestr zimowy i letni. Stwórz mi z nich listę tematyczną po kolei, wywal jakieś pisanie recept i zaliczenia koncowe

[attachment: ROZPISKA.pdf]

[attachment: ROZPISKA II SEM.pdf]

## Assistant

Siemka Miłosz! Lecimy z czystą listą tematyczną – bez recept i kolokwiów, sama mięcha merytoryczna. Numeracja ciągła przez cały rok, żebyś miał obraz całości:

**SEMESTR ZIMOWY**

1. Farmakologia – definicja i rodzaje leków. Farmakodynamika. Farmakokinetyka. Działania niepożądane leków. Interakcje leków
2. Farmakologia autakoidów: autakoidy aminowe, peptydowe, purynowe, gazowe i lipidowe
3. Niesteroidowe leki przeciwzapalne, farmakoterapia RZS i dny moczanowej. Opioidowe leki przeciwbólowe
4. Leki autonomicznego układu nerwowego
5. Farmakologia płytek krwi, leki wpływające na krzepliwość krwi. Leki w leczeniu niedokrwistości
6. Leki moczopędne. Farmakologia układu krążenia cz. I – leczenie nadciśnienia tętniczego i płucnego
7. Farmakologia układu krążenia cz. II – niewydolność serca, dławica piersiowa, ostry zespół wieńcowy, leki antyarytmiczne i hipolipemizujące
8. Leki psychotropowe: przeciwdepresyjne, anksjolityczne, neuroleptyczne. Psychoanaleptyki i psychodysleptyki
9. Leki obwodowego i ośrodkowego układu nerwowego – środki znieczulające miejscowo, leki miorelaksacyjne, środki znieczulenia ogólnego, leki uspokajające i nasenne
10. Leki przeciwpadaczkowe, leczenie zespołów otępiennych i choroby Parkinsona
11. Witaminy, biopierwiastki i inne suplementy diety

**SEMESTR LETNI**

12. Leki stosowane w chorobach układu oddechowego: leki wykrztuśne, przeciwkaszlowe, stosowane w astmie i POChP
13. Leki używane w zwalczaniu infekcji: farmakobiologia infekcji bakteryjnych, środki odkażające, leki przeciwbakteryjne
14. Leki przeciwwirusowe, przeciwgrzybicze oraz stosowane w zakażeniach pierwotniakami i robakami. Farmakologia w medycynie podróży
15. Leki układu pokarmowego
16. Hormony podwzgórza i przysadki, hormony tarczycy, hormony kory nadnerczy, hormony płciowe
17. Hormony oraz leki wpływające na metabolizm wapnia. Homeostaza węglowodanowa. Leczenie i zapobieganie otyłości

---

17 tematów na cały rok – dla porównania z biochemią to wręcz humanitarny grafik 😄 Daj znać, czy chcesz, żebym Ci to wrzucił w jakiś plan nauki (np. z FSRS-em pod ADHD, blokami przyczynowo-skutkowymi), zrobił mapę zależności między tematami, czy może chcesz to mieć jako pliczek do wydruku/Notion.

## Human

zbij to w jedno i przygotuj jako listę tematów do supabase

## Assistant

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

Subject `stoma-farmakologia` już masz w bazie (rok 3, KNNP), więc lecę tylko z topikami. Trzymam Twoją konwencję `FARM-01..FARM-17`, ciągłą numerację przez oba semestry, idempotentny upsert.

```sql
-- ============================================
-- Tematy: Farmakologia (III rok stomatologii)
-- subject_id: stoma-farmakologia
-- ============================================

INSERT INTO topics (id, subject_id, name, display_order, question_count) VALUES
  ('FARM-01', 'stoma-farmakologia', 'Farmakodynamika, farmakokinetyka i interakcje leków', 1, 0),
  ('FARM-02', 'stoma-farmakologia', 'Autakoidy (aminowe, peptydowe, purynowe, gazowe, lipidowe)', 2, 0),
  ('FARM-03', 'stoma-farmakologia', 'NLPZ, leczenie RZS i dny moczanowej. Opioidowe leki przeciwbólowe', 3, 0),
  ('FARM-04', 'stoma-farmakologia', 'Leki autonomicznego układu nerwowego', 4, 0),
  ('FARM-05', 'stoma-farmakologia', 'Płytki krwi, leki przeciwkrzepliwe, leczenie niedokrwistości', 5, 0),
  ('FARM-06', 'stoma-farmakologia', 'Leki moczopędne. Układ krążenia cz. I – nadciśnienie tętnicze i płucne', 6, 0),
  ('FARM-07', 'stoma-farmakologia', 'Układ krążenia cz. II – HF, dławica, OZW, antyarytmiczne, hipolipemizujące', 7, 0),
  ('FARM-08', 'stoma-farmakologia', 'Leki psychotropowe – przeciwdepresyjne, anksjolityczne, neuroleptyczne', 8, 0),
  ('FARM-09', 'stoma-farmakologia', 'OUN i obwodowy UN – znieczulenie miejscowe i ogólne, miorelaksacja, leki nasenne', 9, 0),
  ('FARM-10', 'stoma-farmakologia', 'Leki przeciwpadaczkowe, zespoły otępienne, choroba Parkinsona', 10, 0),
  ('FARM-11', 'stoma-farmakologia', 'Witaminy, biopierwiastki i suplementy diety', 11, 0),
  ('FARM-12', 'stoma-farmakologia', 'Układ oddechowy – wykrztuśne, przeciwkaszlowe, astma, POChP', 12, 0),
  ('FARM-13', 'stoma-farmakologia', 'Leki przeciwbakteryjne i środki odkażające. Farmakobiologia infekcji', 13, 0),
  ('FARM-14', 'stoma-farmakologia', 'Leki przeciwwirusowe, przeciwgrzybicze i przeciwpasożytnicze. Medycyna podróży', 14, 0),
  ('FARM-15', 'stoma-farmakologia', 'Leki układu pokarmowego', 15, 0),
  ('FARM-16', 'stoma-farmakologia', 'Hormony – podwzgórze, przysadka, tarczyca, kora nadnerczy, hormony płciowe', 16, 0),
  ('FARM-17', 'stoma-farmakologia', 'Metabolizm wapnia, homeostaza węglowodanowa, leczenie otyłości', 17, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id = EXCLUDED.subject_id,
  name = EXCLUDED.name,
  display_order = EXCLUDED.display_order;
```

Po dodaniu pytań do tych tematów pamiętaj o synchronizacji licznika:

```sql
UPDATE topics t SET question_count = (
  SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id AND q.is_active = true
) WHERE t.subject_id = 'stoma-farmakologia';
```

Wklejasz w Supabase SQL Editor, runujesz i jedziesz dalej. Daj znać jak chcesz, żebym do tego dorzucił `knowledge_card` (markdown intro do każdego tematu) – wtedy mamy gotową bazę pod OSCE-style sesje z preambułą.
