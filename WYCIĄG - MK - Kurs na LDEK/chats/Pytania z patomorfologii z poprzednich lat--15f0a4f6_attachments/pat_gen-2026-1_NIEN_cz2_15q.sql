-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NIEN (Nowotwory nienabłonkowe)
-- CZĘŚĆ 2/3 — 15 nowych pytań (pat-nien-070 … pat-nien-084)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VIII+IX (czerniak, naczyniak).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (16-30, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 069) → start 070.
-- Świeże pole: CZERNIAK (brak w bazie NIEN) — histogeneza, fazy wzrostu, Breslow/Clark, ABCD,
--   postacie, czerniak błon śluzowych (STOMATOLOGICZNE) + naczyniak (włośniczkowy/jamisty).
-- TYP: opcje zbiorcze (077, 078) + dystraktory o jeden niuans (radialna/wertykalna, Breslow/Clark,
--   włośniczkowy/jamisty, amelanotyczny).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nien-070', 'PAT-NIEN',
 'Czerniak złośliwy (melanoma malignum) jest nowotworem różnicującym się w kierunku:',
 '[
     {"id":"a","text":"melanocytów"},
     {"id":"b","text":"keratynocytów warstwy podstawnej"},
     {"id":"c","text":"fibroblastów skóry właściwej"},
     {"id":"d","text":"komórek śródbłonka naczyń"},
     {"id":"e","text":"komórek tucznych"}
   ]'::jsonb,
 'a',
 $E$Czerniak złośliwy różnicuje się w kierunku **melanocytów** – komórek produkujących melaninę. Jest jednym z najbardziej agresywnych nowotworów człowieka: choć rzadszy niż raki podstawno- i płaskonabłonkowy skóry, wiąże się z większym ryzykiem zgonu. Komórki mogą zawierać melaninę lub być bezbarwnikowe (amelanotyczne). Różnicowanie melanocytarne jest tu cechą definiującą.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-nien-071', 'PAT-NIEN',
 'Najważniejszym czynnikiem ryzyka rozwoju czerniaka złośliwego skóry jest:',
 '[
     {"id":"a","text":"nadmierna ekspozycja na promieniowanie słoneczne (szczególnie UVB)"},
     {"id":"b","text":"przewlekłe palenie tytoniu"},
     {"id":"c","text":"zakażenie wirusem HPV typu 16"},
     {"id":"d","text":"dieta bogata w tłuszcze nasycone"},
     {"id":"e","text":"przewlekły kontakt z azbestem"}
   ]'::jsonb,
 'a',
 $E$Najważniejszym czynnikiem ryzyka czerniaka jest **nadmierna ekspozycja na promieniowanie słoneczne, szczególnie UVB** – zwłaszcza sporadyczna, intensywna ekspozycja w dzieciństwie u osób o jasnej karnacji. Istotne są też rodzinny zespół znamion dysplastycznych, Xeroderma pigmentosum i duża liczba znamion. HPV, azbest czy dym tytoniowy wiążą się z innymi nowotworami.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-nien-072', 'PAT-NIEN',
 'Czym różni się faza wzrostu radialnego (poziomego) od wertykalnego (pionowego) w czerniaku?',
 '[
     {"id":"a","text":"w fazie radialnej komórki rosną w naskórku i powierzchownej skórze właściwej bez zdolności do przerzutów, a w wertykalnej przekraczają błonę podstawną i naciekają podścielisko, mogąc dawać przerzuty"},
     {"id":"b","text":"w fazie radialnej komórki natychmiast dają przerzuty odległe, a w wertykalnej pozostają w naskórku"},
     {"id":"c","text":"obie fazy oznaczają wyłącznie wzrost in situ bez naciekania"},
     {"id":"d","text":"faza radialna dotyczy tylko błon śluzowych, a wertykalna tylko skóry"},
     {"id":"e","text":"obie fazy są równoznaczne i nie różnią się rokowaniem"}
   ]'::jsonb,
 'a',
 $E$W **fazie radialnej (poziomej)** komórki czerniaka rosną horyzontalnie w naskórku (in situ) i powierzchownej skórze właściwej, **nie mając jeszcze zdolności do destrukcyjnej inwazji i przerzutów** – możliwa jest nawet regresja. W **fazie wertykalnej (pionowej)**, pojawiającej się średnio po 1–2 latach, komórki **przekraczają błonę podstawną, naciekają podścielisko i mogą dawać przerzuty**. To przejście do fazy pionowej decyduje o złośliwym potencjale.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-nien-073', 'PAT-NIEN',
 'Czerniak guzkowy różni się od pozostałych postaci tym, że:',
 '[
     {"id":"a","text":"nie wykazuje fazy wzrostu poziomego – od początku rośnie pionowo, naciekając podścielisko"},
     {"id":"b","text":"rośnie wyłącznie poziomo i nigdy nie nacieka skóry właściwej"},
     {"id":"c","text":"występuje tylko pod paznokciami dłoni i stóp"},
     {"id":"d","text":"jest zmianą całkowicie łagodną, niezdolną do przerzutów"},
     {"id":"e","text":"zawsze pozostaje czerniakiem in situ"}
   ]'::jsonb,
 'a',
 $E$Czerniak guzkowy **nie wykazuje fazy wzrostu poziomego – od początku rośnie pionowo (wertykalnie), naciekając podścielisko**. Rośnie szybko, może pojawić się w każdej lokalizacji i przybiera postać niebiesko-czarno-brązowego guzka, często z owrzodzeniem. Brak fazy radialnej oznacza wczesny potencjał przerzutowy. Wzrost wyłącznie pod paznokciami cechuje natomiast postać akralną.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-nien-074', 'PAT-NIEN',
 'Czerniak akralny rozwija się typowo w lokalizacji:',
 '[
     {"id":"a","text":"na dłoniach i podeszwach, głównie pod paznokciami"},
     {"id":"b","text":"na owłosionej skórze głowy"},
     {"id":"c","text":"na błonie śluzowej żołądka"},
     {"id":"d","text":"w obrębie gałki ocznej"},
     {"id":"e","text":"w oponach mózgowych"}
   ]'::jsonb,
 'a',
 $E$Czerniak akralny rozwija się **na dłoniach i podeszwach, głównie pod paznokciami**, na podłożu plam soczewicowatych. Mimo powolnego powiększania, wcześnie niż plama soczewicowata złośliwa wchodzi w fazę wzrostu wertykalnego i może dawać przerzuty. Lokalizacja akralna bywa trudna diagnostycznie i rokuje gorzej. Gałka oczna i opony to odrębne, rzadsze lokalizacje czerniaka.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-nien-075', 'PAT-NIEN',
 'Skala Breslowa, najważniejszy czynnik prognostyczny w czerniaku, opiera się na:',
 '[
     {"id":"a","text":"pomiarze grubości nacieku nowotworowego w milimetrach"},
     {"id":"b","text":"liczbie zajętych regionalnych węzłów chłonnych"},
     {"id":"c","text":"ocenie odsetka komórek bezbarwnikowych"},
     {"id":"d","text":"liczbie mnogich ognisk na skórze"},
     {"id":"e","text":"obecności receptorów estrogenowych"}
   ]'::jsonb,
 'a',
 $E$Skala Breslowa opiera się na **pomiarze największej grubości nacieku nowotworowego w milimetrach** – od powierzchni warstwy ziarnistej naskórka w głąb. Czerniaki dzieli się na zmiany o małym (< 0,76 mm), pośrednim (0,76–1,5 mm) i dużym (> 1,5 mm) ryzyku przerzutów i zgonu. Głębokość naciekania jest najważniejszym czynnikiem prognostycznym, ważniejszym niż skala Clarka.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-nien-076', 'PAT-NIEN',
 'Czym różni się skala Breslowa od skali Clarka w ocenie czerniaka?',
 '[
     {"id":"a","text":"Breslow mierzy grubość nacieku w milimetrach, a Clark ocenia głębokość inwazji względem histologicznych warstw skóry"},
     {"id":"b","text":"Breslow ocenia warstwy skóry, a Clark mierzy grubość w milimetrach"},
     {"id":"c","text":"obie skale mierzą wyłącznie średnicę zmiany na powierzchni"},
     {"id":"d","text":"obie skale oceniają liczbę przerzutów do węzłów chłonnych"},
     {"id":"e","text":"obie skale dotyczą tylko czerniaka błon śluzowych"}
   ]'::jsonb,
 'a',
 $E$**Skala Breslowa mierzy grubość nacieku nowotworowego w milimetrach**, natomiast **skala Clarka ocenia głębokość inwazji względem histologicznych warstw skóry** (pięć stopni; stopnie I–II odpowiadają zwykle wzrostowi radialnemu). Skala Clarka ma mniejszą wartość rokowniczą niż Breslowa. Niuans tkwi w jednostce: milimetry grubości kontra anatomiczne warstwy skóry.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-nien-077', 'PAT-NIEN',
 'Reguła „ABCD” oceny znamienia pod kątem czerniaka obejmuje cechy:
A. asymetria (asymmetry)
B. nieregularne granice (borders)
C. zróżnicowanie barwy (color) i powiększająca się średnica (diameter)',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Reguła „ABCD” obejmuje wszystkie wymienione cechy: **asymetrię** zmiany (A), **nieregularne, nieostre granice** (B) oraz **zróżnicowanie barwy i powiększającą się średnicę** (zwłaszcza > 5–6 mm) (C). Są to najważniejsze cechy kliniczne przemawiające za rozwojem czerniaka w znamieniu barwnikowym. Bywa rozszerzana o „E” (ewolucja zmiany w czasie). Ułatwia wczesne wykrycie czerniaka.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-nien-078', 'PAT-NIEN',
 'Które stwierdzenia o czynnikach prognostycznych w czerniaku są PRAWDZIWE?
A. głębokość naciekania jest najważniejszym czynnikiem rokowniczym
B. owrzodzenie na powierzchni zmiany pogarsza rokowanie
C. naciek limfocytarny w obrębie guza rosnącego wertykalnie jest czynnikiem korzystnym',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko A i B"},
     {"id":"c","text":"tylko B i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: **głębokość naciekania** to najważniejszy czynnik rokowniczy (A), **owrzodzenie** pogarsza rokowanie (B), a **naciek limfocytarny** w guzie rosnącym wertykalnie jest czynnikiem korzystnym (C). Do czynników niekorzystnych należą też cechy regresji, duży indeks mitotyczny i angioinwazja, a lepiej rokują kobiety. Głębokość pozostaje osią oceny rokowania.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-nien-079', 'PAT-NIEN',
 'Czerniak błon śluzowych jamy ustnej charakteryzuje się tym, że:',
 '[
     {"id":"a","text":"rokuje niepomyślnie i może mieć postać bezbarwnikową (amelanotyczną)"},
     {"id":"b","text":"jest zmianą całkowicie łagodną o doskonałym rokowaniu"},
     {"id":"c","text":"nigdy nie występuje w postaci bezbarwnikowej"},
     {"id":"d","text":"zawsze ustępuje samoistnie bez leczenia"},
     {"id":"e","text":"wywodzi się z keratynocytów nabłonka wielowarstwowego płaskiego"}
   ]'::jsonb,
 'a',
 $E$Czerniak błon śluzowych jamy ustnej **rokuje niepomyślnie i może mieć postać bezbarwnikową (amelanotyczną)** – wywodzi się z rozsianych w błonie śluzowej prekursorowych komórek melanocytarnych. Postać bezbarwnikowa bywa trudna do rozpoznania, co opóźnia diagnozę. W diagnostyce różnicowej trzeba uwzględnić czerniaka przerzutowego. Ma to istotne znaczenie w praktyce stomatologicznej.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-nien-080', 'PAT-NIEN',
 'Czerniaki skóry powstają najczęściej:',
 '[
     {"id":"a","text":"de novo, w skórze uprzednio niezmienionej"},
     {"id":"b","text":"wyłącznie na podłożu znamion błękitnych bogatokomórkowych"},
     {"id":"c","text":"wyłącznie w bliznach pooparzeniowych"},
     {"id":"d","text":"wyłącznie na podłożu kaszaków skóry"},
     {"id":"e","text":"wyłącznie w obrębie naczyniaków jamistych"}
   ]'::jsonb,
 'a',
 $E$Czerniaki powstają najczęściej **de novo, w skórze uprzednio niezmienionej**, rzadziej w znamionach dysplastycznych, wrodzonych i niektórych nabytych (z komponentem brzeżnym), a bardzo rzadko w znamionach błękitnych bogatokomórkowych. Oznacza to, że brak istniejącego znamienia nie wyklucza czerniaka. Większość zmian nie ma więc rozpoznawalnej zmiany poprzedzającej.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-nien-081', 'PAT-NIEN',
 'Naczyniak (haemangioma) to:',
 '[
     {"id":"a","text":"łagodny nowotwór naczyń krwionośnych, dzielony na postać włośniczkową i jamistą"},
     {"id":"b","text":"złośliwy nowotwór śródbłonka dający wczesne przerzuty"},
     {"id":"c","text":"łagodny nowotwór mięśni gładkich naczyń"},
     {"id":"d","text":"złośliwy nowotwór melanocytów ściany naczyń"},
     {"id":"e","text":"nowotwór neuroendokrynny produkujący aminy naczynioruchowe"}
   ]'::jsonb,
 'a',
 $E$Naczyniak to **łagodny nowotwór naczyń krwionośnych**, tradycyjnie dzielony na postać **włośniczkową (prostą)** – z drobnych naczyń – oraz **jamistą** – z szerokich kanałów naczyniowych wyścielonych śródbłonkiem. Częstą postacią kliniczną jest naczyniak młodzieńczy. Liczne naczyniaki skórne mogą wymagać badania wątroby w celu wykluczenia naczyniaka tego narządu.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-nien-082', 'PAT-NIEN',
 'Czym różni się naczyniak włośniczkowy od jamistego?',
 '[
     {"id":"a","text":"włośniczkowy zbudowany jest z drobnych naczyń, a jamisty z szerokich kanałów naczyniowych"},
     {"id":"b","text":"włośniczkowy zbudowany jest z szerokich kanałów, a jamisty z drobnych naczyń"},
     {"id":"c","text":"oba zbudowane są wyłącznie z mięśniówki gładkiej bez śródbłonka"},
     {"id":"d","text":"oba są złośliwymi nowotworami śródbłonka"},
     {"id":"e","text":"różnią się jedynie lokalizacją, a nie budową naczyń"}
   ]'::jsonb,
 'a',
 $E$Naczyniak **włośniczkowy (prosty)** zbudowany jest z **drobnych naczyń**, natomiast **jamisty** – z **szerokich kanałów naczyniowych wyścielonych śródbłonkiem**. W naczyniaku młodzieńczym obie postacie mogą reprezentować różne fazy jego rozwoju. Niuans tkwi w kalibrze naczyń: wąskie włośniczki kontra szerokie przestrzenie jamiste. Oba są zmianami łagodnymi.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-nien-083', 'PAT-NIEN',
 'Czerniak szerzący się powierzchownie – najczęstsza postać czerniaka – w obrazie mikroskopowym cechuje się:',
 '[
     {"id":"a","text":"obecnością atypowych melanocytów na całej grubości naskórka (rozrost pagetoidalny)"},
     {"id":"b","text":"melanocytami wyłącznie w warstwie podstawnej, bez wnikania wyżej"},
     {"id":"c","text":"całkowitym brakiem komórek barwnikowych w naskórku"},
     {"id":"d","text":"obecnością perełek rogowych w centrum gniazd"},
     {"id":"e","text":"chondrocytami w jamkach chrzęstnych"}
   ]'::jsonb,
 'a',
 $E$Czerniak szerzący się powierzchownie – najczęstsza postać – mikroskopowo cechuje **obecność atypowych melanocytów nie tylko na granicy skórno-naskórkowej, ale na całej grubości naskórka (rozrost pagetoidalny)**. Szybciej niż plama soczewicowata złośliwa przechodzi w czerniaka inwazyjnego. Lokalizuje się głównie na tułowiu i kończynach. Migracja transepidermalna melanocytów jest cechą charakterystyczną.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-nien-084', 'PAT-NIEN',
 'Czerniak amelanotyczny (bezbarwnikowy) to postać, która:',
 '[
     {"id":"a","text":"nie zawiera melaniny, przez co bywa trudna do rozpoznania"},
     {"id":"b","text":"zawiera szczególnie dużo melaniny, co ułatwia rozpoznanie"},
     {"id":"c","text":"jest zawsze zmianą łagodną bez ryzyka przerzutów"},
     {"id":"d","text":"występuje wyłącznie u dzieci do 2. roku życia"},
     {"id":"e","text":"wywodzi się z komórek tucznych skóry"}
   ]'::jsonb,
 'a',
 $E$Czerniak amelanotyczny (bezbarwnikowy) **nie zawiera melaniny, przez co bywa trudny do rozpoznania** – brak typowego brunatnego zabarwienia może sugerować zmianę łagodną lub inny nowotwór, co opóźnia diagnozę. Mimo braku barwnika pozostaje agresywnym, złośliwym nowotworem melanocytarnym. Postacie bezbarwnikowe spotyka się zarówno w skórze, jak i w błonach śluzowych.$E$,
 NULL, NULL, 'gen-2026-1', '30');

-- PRZELICZ LICZNIK PAT-NIEN (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NIEN' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
