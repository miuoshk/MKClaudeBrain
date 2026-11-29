-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-ZAP (Zapalenia)
-- CZĘŚĆ 1/3 — 17 nowych pytań (pat-zap-049 … pat-zap-065)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. X-XII (Chrabańska) — zapalenie ogólne, ropne.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-17).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-ZAP max = 048) → start 049.
-- Świeże pole (baza 48q, gł. gruźlica/promienica/autoimmun): ZAPALENIE OGÓLNE (podział Lubarscha,
--   typy wysięku, ropień/ropowica/ropniak), ropne zap. opon, zap. wyrostka.
-- TYP: opcje zbiorcze (051, 055, 064) + dystraktory o jeden niuans (ropień/ropowica, ostre/przewlekłe).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-zap-049', 'PAT-ZAP',
 'Zapalenie (inflammatio) jako proces patomorfologiczny stanowi łącznie zespół:',
 '[
     {"id":"a","text":"zaburzeń w krążeniu, zmian wstecznych i zmian postępowych"},
     {"id":"b","text":"wyłącznie zaburzeń w krążeniu krwi"},
     {"id":"c","text":"wyłącznie zmian nowotworowych"},
     {"id":"d","text":"wyłącznie wad rozwojowych"},
     {"id":"e","text":"wyłącznie zaburzeń hormonalnych"}
   ]'::jsonb,
 'a',
 $E$Zapalenie to reakcja tkanki i całego ustroju na szkodliwy bodziec, stanowiąca łącznie **zespół zaburzeń w krążeniu, zmian wstecznych i zmian postępowych**. Te trzy komponenty współwystępują w różnych proporcjach, co jest podstawą podziału patomorfologicznego. Trwa od zadziałania bodźca do wyzdrowienia i naprawy uszkodzeń. To wieloskładnikowy proces, a nie pojedyncze zjawisko.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-zap-050', 'PAT-ZAP',
 'Podział patomorfologiczny zapaleń według Lubarscha (zależnie od dominujących zmian) wyróżnia zapalenia:',
 '[
     {"id":"a","text":"uszkadzające, wysiękowe i wytwórcze"},
     {"id":"b","text":"ostre, podostre i przewlekłe"},
     {"id":"c","text":"fizyczne, chemiczne i biologiczne"},
     {"id":"d","text":"surowicze, włóknikowe i ropne"},
     {"id":"e","text":"swoiste i nieswoiste"}
   ]'::jsonb,
 'a',
 $E$Podział Lubarscha opiera się na tym, które zmiany przeważają, i wyróżnia zapalenia **uszkadzające** (dominują zmiany wsteczne), **wysiękowe** (dominują zaburzenia w krążeniu) oraz **wytwórcze** (dominują zmiany postępowe). Podział na ostre/podostre/przewlekłe jest kliniczny, a na fizyczne/chemiczne/biologiczne – etiologiczny. To rozróżnienie kryteriów jest częstą pułapką.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-zap-051', 'PAT-ZAP',
 'Które z poniższych należą do zapaleń WYSIĘKOWYCH (wg rodzaju wysięku)?
A. surowicze i włóknikowe
B. ropne i krwotoczne
C. zgorzelinowe',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są zapaleniami wysiękowymi według rodzaju wysięku: **surowicze i włóknikowe** (A), **ropne i krwotoczne** (B) oraz **zgorzelinowe** (C). Podział ten zależy od charakteru płynu wysiękowego gromadzącego się w tkance. Każdy typ wysięku ma odmienny obraz morfologiczny i znaczenie kliniczne. To pełna lista pięciu klasycznych typów wysięku.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-zap-052', 'PAT-ZAP',
 'Ropień (abscessus) to:',
 '[
     {"id":"a","text":"głębokie, ograniczone ropne zapalenie z miejscowym nagromadzeniem ropy w jamie powstałej przez rozpad tkanek"},
     {"id":"b","text":"głębokie, rozlane ropne zapalenie szerzące się w tkankach"},
     {"id":"c","text":"powierzchowne, ograniczone nagromadzenie ropy w naturalnej jamie ciała"},
     {"id":"d","text":"powierzchowny, rozlany wyciek ropy z błony śluzowej"},
     {"id":"e","text":"jałowe nagromadzenie płynu surowiczego w tkance"}
   ]'::jsonb,
 'a',
 $E$**Ropień (abscessus)** to **głębokie, ograniczone ropne zapalenie** z miejscowym nagromadzeniem ropy w jamie powstałej wskutek rozpadu (martwicy rozpływnej) tkanek. Różni się od **ropowicy (phlegmone)** – głębokiego, rozlanego zapalenia ropnego szerzącego się w tkankach. Powierzchowne, ograniczone nagromadzenie ropy w naturalnej jamie ciała to ropniak (empyema). Kluczowe jest rozróżnienie: ograniczony vs rozlany, głęboki vs powierzchowny.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-zap-053', 'PAT-ZAP',
 'Ropowica (phlegmone), w odróżnieniu od ropnia, jest zapaleniem ropnym:',
 '[
     {"id":"a","text":"głębokim i rozlanym, szerzącym się w tkankach bez wyraźnego odgraniczenia"},
     {"id":"b","text":"głębokim, lecz ściśle ograniczonym torebką"},
     {"id":"c","text":"powierzchownym i ograniczonym do naturalnej jamy ciała"},
     {"id":"d","text":"jałowym, bez udziału drobnoustrojów"},
     {"id":"e","text":"dotyczącym wyłącznie błon surowiczych"}
   ]'::jsonb,
 'a',
 $E$**Ropowica (phlegmone)** to zapalenie ropne **głębokie i rozlane, szerzące się w tkankach bez wyraźnego odgraniczenia** – w przeciwieństwie do ropnia, który jest ograniczony. Brak otorbienia sprzyja szybkiemu rozprzestrzenianiu się procesu. Powierzchowne, ograniczone nagromadzenie ropy w jamie ciała to ropniak. Niuans tkwi w słowie „rozlane” kontra „ograniczone”.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-zap-054', 'PAT-ZAP',
 'Przyporządkuj postaci zapalenia ropnego — które przyporządkowanie jest PRAWIDŁOWE?
A. ropniak (empyema) – powierzchowne, ograniczone (jama ciała)
B. ropień (abscessus) – głębokie, ograniczone
C. ropowica (phlegmone) – głębokie, rozlane',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie przyporządkowania są prawidłowe: **ropniak (empyema)** to zapalenie powierzchowne i ograniczone w naturalnej jamie ciała (A), **ropień (abscessus)** – głębokie i ograniczone (B), a **ropowica (phlegmone)** – głębokie i rozlane (C). Powierzchowne rozlane zapalenie ropne to natomiast ropotok (pyorrhoea). Klasyfikacja opiera się na głębokości i sposobie odgraniczenia procesu ropnego.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-zap-055', 'PAT-ZAP',
 'Do klasycznych objawów (cech) miejscowych zapalenia NIE należy:',
 '[
     {"id":"a","text":"niedokrwistość (anaemia)"},
     {"id":"b","text":"zaczerwienienie (rubor)"},
     {"id":"c","text":"ocieplenie (calor)"},
     {"id":"d","text":"obrzęk (tumor)"},
     {"id":"e","text":"ból (dolor)"}
   ]'::jsonb,
 'a',
 $E$Klasyczne miejscowe cechy zapalenia to **zaczerwienienie (rubor), ocieplenie (calor), obrzęk (tumor), ból (dolor)** oraz upośledzenie funkcji (functio laesa). **Niedokrwistość (anaemia)** nie należy do nich – jest objawem ogólnoustrojowym wielu chorób, nie miejscowym wykładnikiem zapalenia. Cztery pierwsze cechy opisał już Celsus, a piątą dodał Galen.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-zap-056', 'PAT-ZAP',
 'Komórką dominującą w nacieku w OSTRYM zapaleniu jest:',
 '[
     {"id":"a","text":"granulocyt obojętnochłonny (neutrofil)"},
     {"id":"b","text":"limfocyt"},
     {"id":"c","text":"plazmocyt"},
     {"id":"d","text":"makrofag"},
     {"id":"e","text":"komórka tuczna"}
   ]'::jsonb,
 'a',
 $E$W ostrym zapaleniu dominującą komórką nacieku jest **granulocyt obojętnochłonny (neutrofil)** – migruje on jako pierwszy do ogniska zapalnego i odpowiada za fagocytozę oraz tworzenie wysięku ropnego. W zapaleniu przewlekłym przeważają natomiast limfocyty, plazmocyty i makrofagi. Skład komórkowy nacieku jest wskazówką co do czasu trwania procesu.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-zap-057', 'PAT-ZAP',
 'Naciek zapalny złożony głównie z limfocytów, plazmocytów i makrofagów jest charakterystyczny dla zapalenia:',
 '[
     {"id":"a","text":"przewlekłego"},
     {"id":"b","text":"nadostrego"},
     {"id":"c","text":"ostrego ropnego"},
     {"id":"d","text":"ostrego surowiczego"},
     {"id":"e","text":"ostrego krwotocznego"}
   ]'::jsonb,
 'a',
 $E$Naciek z **limfocytów, plazmocytów i makrofagów** jest typowy dla zapalenia **przewlekłego** – odzwierciedla przewagę reakcji komórkowej i procesów naprawczych (włóknienie). W zapaleniu ostrym dominują natomiast neutrofile. Skład nacieku (komórki „przewlekłe” vs neutrofile) pozwala ocenić charakter i czas trwania procesu zapalnego.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-zap-058', 'PAT-ZAP',
 'Ropne zapalenie opon mózgowo-rdzeniowych obejmuje przede wszystkim:',
 '[
     {"id":"a","text":"oponę miękką i pajęczą oraz przestrzeń podpajęczynówkową"},
     {"id":"b","text":"wyłącznie oponę twardą"},
     {"id":"c","text":"wyłącznie istotę białą mózgu"},
     {"id":"d","text":"wyłącznie układ komorowy mózgu"},
     {"id":"e","text":"wyłącznie korę móżdżku"}
   ]'::jsonb,
 'a',
 $E$Ropne zapalenie opon obejmuje przede wszystkim **oponę miękką i pajęczą oraz przestrzeń podpajęczynówkową** – to powierzchowne, ograniczone zapalenie ropne. Gdy proces przechodzi na mózg, mówimy o zapaleniu opon i mózgu. Wysięk ropny może wnikać do układu komorowego. Lokalizacja w oponach miękkich, a nie twardej, jest charakterystyczna.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-zap-059', 'PAT-ZAP',
 'Ropne zapalenie opon mózgowo-rdzeniowych najczęściej powstaje wskutek:',
 '[
     {"id":"a","text":"przeniknięcia drobnoustrojów m.in. z ropnego zapalenia ucha środkowego, zatok lub wyrostka sutkowatego"},
     {"id":"b","text":"przewlekłego niedoboru jodu w diecie"},
     {"id":"c","text":"reakcji autoimmunologicznej przeciw mielinie"},
     {"id":"d","text":"długotrwałej ekspozycji na promieniowanie słoneczne"},
     {"id":"e","text":"zaburzeń gospodarki lipidowej"}
   ]'::jsonb,
 'a',
 $E$Ropne zapalenie opon jest efektem **przeniknięcia drobnoustrojów do płynu mózgowo-rdzeniowego** – m.in. drogą krwiopochodną lub przez ciągłość z **ropnego zapalenia ucha środkowego, zatok przynosowych czy wyrostka sutkowatego**. Stąd znaczenie leczenia tych ognisk pierwotnych. Czynniki autoimmunologiczne czy metaboliczne nie są tu przyczyną. Bliskość anatomiczna ognisk laryngologicznych ma kluczowe znaczenie.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-zap-060', 'PAT-ZAP',
 'Wysięk w ropnym zapaleniu opon mózgowo-rdzeniowych składa się głównie z:',
 '[
     {"id":"a","text":"bardzo licznych obumarłych i żywych granulocytów obojętnochłonnych"},
     {"id":"b","text":"dojrzałych komórek tłuszczowych"},
     {"id":"c","text":"komórek nabłonkowatych i olbrzymich Langhansa"},
     {"id":"d","text":"erytrocytów bez komórek zapalnych"},
     {"id":"e","text":"złogów amyloidu"}
   ]'::jsonb,
 'a',
 $E$Wysięk ropny w zapaleniu opon składa się głównie z **bardzo licznych obumarłych i żywych granulocytów obojętnochłonnych** (neutrofili), gromadzących się w przestrzeni podpajęczynówkowej, zwłaszcza wokół naczyń. Makroskopowo daje to żółtawą treść ropną na oponach miękkich. Komórki nabłonkowate i olbrzymie Langhansa to natomiast cecha zapalenia ziarniniakowego (gruźlica), a nie ropnego.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-zap-061', 'PAT-ZAP',
 'Do groźnych powikłań ropnego zapalenia opon mózgowo-rdzeniowych należą m.in.:',
 '[
     {"id":"a","text":"ropnie mózgu oraz zakrzepica żył opon miękkich"},
     {"id":"b","text":"łagodne wole guzkowe tarczycy"},
     {"id":"c","text":"kamica nerkowa i moczowodowa"},
     {"id":"d","text":"stłuszczenie wątroby"},
     {"id":"e","text":"rozedma zastępcza płuc"}
   ]'::jsonb,
 'a',
 $E$Do groźnych powikłań ropnego zapalenia opon należą **ropnie mózgu** (w przypadkach piorunujących, gdy wysięk wnika do tkanki mózgowej) oraz **zakrzepica żył opon miękkich** (przy zapaleniu ich ścian i zamknięciu światła). Mogą prowadzić do ogniskowych zmian neurologicznych i zawałów. Powikłania te wynikają z bliskości anatomicznej opon, mózgu i naczyń.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-zap-062', 'PAT-ZAP',
 'Najczęstszą przyczyną ostrego zapalenia wyrostka robaczkowego jest:',
 '[
     {"id":"a","text":"niedrożność światła wyrostka, najczęściej przez masy lub kamienie kałowe"},
     {"id":"b","text":"reakcja autoimmunologiczna przeciw błonie śluzowej"},
     {"id":"c","text":"zakażenie wirusem brodawczaka ludzkiego (HPV)"},
     {"id":"d","text":"przewlekły niedobór witaminy C"},
     {"id":"e","text":"metaplazja płaskonabłonkowa nabłonka jelitowego"}
   ]'::jsonb,
 'a',
 $E$Ostre zapalenie wyrostka robaczkowego w większości przypadków wiąże się z **niedrożnością jego światła – najczęściej przez masy lub kamienie kałowe** (rzadziej przerost tkanki limfatycznej, ciało obce). Wzrost ciśnienia i zastój zawartości upośledzają ukrwienie i sprzyjają namnażaniu bakterii. Prowadzi to do ropnego nacieku ściany. Niedrożność światła jest mechanizmem wyjściowym choroby.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-zap-063', 'PAT-ZAP',
 'Aby rozpoznać ostre zapalenie wyrostka robaczkowego w badaniu mikroskopowym, konieczne jest stwierdzenie:',
 '[
     {"id":"a","text":"nacieku z granulocytów obojętnochłonnych w błonie mięśniowej ściany wyrostka"},
     {"id":"b","text":"ziarniniaków z martwicą serowatą"},
     {"id":"c","text":"złogów amyloidu w błonie śluzowej"},
     {"id":"d","text":"metaplazji jelitowej nabłonka"},
     {"id":"e","text":"komórek olbrzymich typu Reed-Sternberga"}
   ]'::jsonb,
 'a',
 $E$Rozpoznanie ostrego zapalenia wyrostka wymaga stwierdzenia **nacieku z granulocytów obojętnochłonnych w błonie mięśniowej (muscularis) ściany wyrostka** – sam wysięk ropny w świetle nie wystarcza. Naciek neutrofilowy obejmujący warstwę mięśniową potwierdza prawdziwe zapalenie ściany. Ziarniniaki czy amyloid dotyczą zupełnie innych procesów. To naciek ściany, a nie treść światła, jest kryterium.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-zap-064', 'PAT-ZAP',
 'Które z poniższych są możliwymi ZEJŚCIAMI (następstwami) zapalenia?
A. powrót do stanu prawidłowego
B. uformowanie ropnia
C. zdrowienie przez włóknienie i wytworzenie blizny',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są możliwymi zejściami zapalenia: **powrót do stanu prawidłowego** (A), **uformowanie ropnia** (B) oraz **zdrowienie przez włóknienie i wytworzenie blizny** (C). Wynik zależy od rozległości uszkodzenia i zdolności regeneracyjnej tkanki. Włóknienie pojawia się tam, gdzie pełna regeneracja jest niemożliwa. To spektrum następstw obejmuje zarówno powrót do normy, jak i trwałe uszkodzenie.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-zap-065', 'PAT-ZAP',
 'Podział ETIOLOGICZNY zapaleń wyróżnia zapalenia:',
 '[
     {"id":"a","text":"fizyczne, chemiczne i biologiczne"},
     {"id":"b","text":"ostre, podostre i przewlekłe"},
     {"id":"c","text":"uszkadzające, wysiękowe i wytwórcze"},
     {"id":"d","text":"surowicze, włóknikowe i ropne"},
     {"id":"e","text":"swoiste i nieswoiste"}
   ]'::jsonb,
 'a',
 $E$Podział etiologiczny zapaleń wyróżnia zapalenia **fizyczne, chemiczne i biologiczne** (te ostatnie najczęściej wywołane przez bakterie, wirusy, grzyby). Podział na ostre/podostre/przewlekłe jest kliniczny, na uszkadzające/wysiękowe/wytwórcze – patomorfologiczny (Lubarscha), a na surowicze/włóknikowe/ropne – wg rodzaju wysięku. Rozróżnianie kryteriów podziału to częsta pułapka egzaminacyjna.$E$,
 NULL, NULL, 'gen-2026-1', '17');

-- PRZELICZ LICZNIK PAT-ZAP (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-ZAP' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
