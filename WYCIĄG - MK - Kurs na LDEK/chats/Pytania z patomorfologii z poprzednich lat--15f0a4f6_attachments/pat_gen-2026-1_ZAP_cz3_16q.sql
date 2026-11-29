-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-ZAP (Zapalenia)
-- CZĘŚĆ 3/3 — 16 nowych pytań (pat-zap-083 … pat-zap-098)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. XII (Kiczmer) — zapalenia swoiste i z autoagresji.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (35-50, kontynuacja cz.1-2).
-- NUMERACJA ID kontynuuje po cz.2 (max 082) → start 083.
-- Świeże aspekty (baza mocna w gruźlicy 001/007/013/022/034/037/041, sarkoid. 018/041, autoimmun.):
--   budowa ziarniniaka (komórka nabłonkowata=makrofag, Langhansa-układ jąder), ognisko/zespół Ghona,
--   gruźlica pierwotna/popierwotna, SARKOIDOZA (ziarniniaki bez martwicy, lokalizacja), tolerancja,
--   HLA-B27/DR4, mimikra antygenowa.
-- TYP: opcje zbiorcze (083, 086, 093) + dystraktory o jeden niuans (Ghona, pierwotna/wtórna, gruźlica/sarkoid.).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- DOMKNIĘCIE DZIAŁU PAT-ZAP I CAŁEGO PROJEKTU GENERACJI.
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

('pat-zap-083', 'PAT-ZAP',
 'Stałymi elementami ziarniniaka w zapaleniu swoistym są:
A. komórki nabłonkowate
B. komórki olbrzymie wielojądrowe (Langhansa)
C. limfocyty w otoczeniu',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Ziarniniak swoisty zawiera wszystkie wymienione elementy: **komórki nabłonkowate** (A), **komórki olbrzymie wielojądrowe Langhansa** (B) oraz **limfocyty w otoczeniu** (C). W niektórych ziarniniakach obecna jest dodatkowo martwica (np. serowata w gruźlicy). Taki swoisty układ komórek pozwala na podstawie obrazu morfologicznego ustalić przyczynę choroby. To kombinacja tych komórek definiuje ziarninę swoistą.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-zap-084', 'PAT-ZAP',
 'Komórka nabłonkowata, charakterystyczna dla ziarniniaków, to w rzeczywistości:',
 '[
     {"id":"a","text":"pobudzony makrofag przypominający komórki nabłonka płaskiego"},
     {"id":"b","text":"komórka nabłonka gruczołowego"},
     {"id":"c","text":"zmieniony nowotworowo keratynocyt"},
     {"id":"d","text":"dojrzały granulocyt obojętnochłonny"},
     {"id":"e","text":"komórka tuczna wypełniona histaminą"}
   ]'::jsonb,
 'a',
 $E$Komórka nabłonkowata to w rzeczywistości **pobudzony makrofag**, który morfologicznie **przypomina komórki nabłonka płaskiego** – stąd jego nazwa, choć nie ma pochodzenia nabłonkowego. Komórki te skupiają się w centrum ziarniniaka i odpowiadają za jego charakterystyczny obraz. Powstają z monocytów/makrofagów aktywowanych przez antygen. Nazwa „nabłonkowata” odnosi się wyłącznie do podobieństwa morfologicznego.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-zap-085', 'PAT-ZAP',
 'Komórka olbrzymia Langhansa charakteryzuje się tym, że jej liczne jądra są ułożone:',
 '[
     {"id":"a","text":"wianuszkowato (podkowiasto) na obwodzie komórki"},
     {"id":"b","text":"pojedynczo i centralnie"},
     {"id":"c","text":"w postaci jednego dużego jądra dwupłatowego"},
     {"id":"d","text":"chaotycznie w całej cytoplazmie bez układu"},
     {"id":"e","text":"zepchnięte na obwód przez kroplę tłuszczu"}
   ]'::jsonb,
 'a',
 $E$Komórka olbrzymia Langhansa to komórka wielojądrowa o obfitej cytoplazmie, której liczne jądra ułożone są **wianuszkowato (podkowiasto) na obwodzie komórki**. Jest stałym elementem ziarniniaków swoistych (m.in. gruźliczych i sarkoidalnych). Powstaje z fuzji pobudzonych makrofagów. Charakterystyczny obwodowy układ jąder odróżnia ją od innych komórek olbrzymich (np. typu ciała obcego z jądrami rozproszonymi).$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-zap-086', 'PAT-ZAP',
 'Które z poniższych są przykładami zapaleń swoistych (ziarniniakowych)?
A. gruźlica i kiła (bakteryjne)
B. kryptokokoza (grzybicze)
C. sarkoidoza (o nieznanym charakterze)',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są zapaleniami swoistymi (ziarniniakowymi): **gruźlica i kiła** – bakteryjne (A), **kryptokokoza** – grzybicze (B) oraz **sarkoidoza** – o nieznanym charakterze (C). Do bakteryjnych należą też choroba kociego pazura i trąd, a do pasożytniczych schistosomatoza. Wspólną cechą jest tworzenie ziarniny swoistej. Różnorodna etiologia daje podobny obraz ziarniniakowy.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-zap-087', 'PAT-ZAP',
 'Gruźlica, wywoływana przez Mycobacterium tuberculosis, w większości przypadków (90–95%) lokalizuje się w:',
 '[
     {"id":"a","text":"płucach, opłucnej i węzłach chłonnych tej okolicy"},
     {"id":"b","text":"wyłącznie w nerkach i drogach moczowych"},
     {"id":"c","text":"wyłącznie w kościach i stawach"},
     {"id":"d","text":"wyłącznie w skórze i tkance podskórnej"},
     {"id":"e","text":"wyłącznie w ośrodkowym układzie nerwowym"}
   ]'::jsonb,
 'a',
 $E$Gruźlica w 90–95% przypadków lokalizuje się w **płucach, opłucnej oraz węzłach chłonnych tej okolicy** – wynika to z wziewnej drogi zakażenia prątkiem. Pozostałe lokalizacje (nerki, kości, OUN, skóra) są rzadsze i wiążą się zwykle z rozsiewem. Źródłem zakażenia są chorzy wydalający prątki podczas kaszlu. Płucna lokalizacja jest zdecydowanie dominująca.$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-zap-088', 'PAT-ZAP',
 'Czym różni się ognisko Ghona od zespołu Ghona w gruźlicy pierwotnej?',
 '[
     {"id":"a","text":"ognisko Ghona to pierwotne ognisko w płucu, a zespół Ghona to ognisko pierwotne wraz z zajętymi węzłami chłonnymi"},
     {"id":"b","text":"ognisko Ghona obejmuje węzły chłonne, a zespół Ghona tylko miąższ płuca"},
     {"id":"c","text":"oba terminy oznaczają wyłącznie zmiany w opłucnej"},
     {"id":"d","text":"ognisko Ghona dotyczy nerek, a zespół Ghona wątroby"},
     {"id":"e","text":"oba terminy oznaczają to samo i są synonimami"}
   ]'::jsonb,
 'a',
 $E$**Ognisko Ghona** to pierwotne ognisko gruźlicze w miąższu płuca, natomiast **zespół Ghona** to ognisko pierwotne **wraz z zajętymi okolicznymi węzłami chłonnymi**. Oba pojęcia dotyczą gruźlicy pierwotnej (zachorowania bezpośrednio po zakażeniu). Zespół Ghona obrazuje szerzenie się procesu do regionalnych węzłów. Różnica polega na obecności komponentu węzłowego.$E$,
 NULL, NULL, 'gen-2026-1', '40'),

('pat-zap-089', 'PAT-ZAP',
 'Zachorowanie na gruźlicę bezpośrednio po zakażeniu prątkiem określa się jako gruźlicę:',
 '[
     {"id":"a","text":"pierwotną"},
     {"id":"b","text":"popierwotną (wtórną)"},
     {"id":"c","text":"prosówkową"},
     {"id":"d","text":"pozapłucną"},
     {"id":"e","text":"jamistą"}
   ]'::jsonb,
 'a',
 $E$Zachorowanie bezpośrednio po zakażeniu nazywamy gruźlicą **pierwotną**, natomiast pozostałe przypadki (reaktywacja lub ponowne zakażenie) stanowią gruźlicę popierwotną (wtórną). Samo zakażenie prątkiem nie jest równoznaczne z zachorowaniem. Rozróżnienie pierwotna/popierwotna odnosi się do momentu rozwoju choroby względem zakażenia, a nie do jej lokalizacji czy nasilenia.$E$,
 NULL, NULL, 'gen-2026-1', '41'),

('pat-zap-090', 'PAT-ZAP',
 'Gruźlica prosówkowa (uogólniona) powstaje wskutek:',
 '[
     {"id":"a","text":"rozsiewu prątków drogą krwionośną do wielu narządów"},
     {"id":"b","text":"wyłącznie miejscowego szerzenia się w obrębie jednego płata płuca"},
     {"id":"c","text":"reakcji autoimmunologicznej przeciw mielinie"},
     {"id":"d","text":"przewlekłego niedoboru jodu"},
     {"id":"e","text":"zaburzeń gospodarki lipidowej"}
   ]'::jsonb,
 'a',
 $E$Gruźlica prosówkowa powstaje wskutek **rozsiewu prątków drogą krwionośną do wielu narządów**, dając obraz gruźlicy uogólnionej. Może zajmować m.in. OUN, narząd wzroku, śledzionę, wątrobę i nerki. Nazwa „prosówkowa” pochodzi od drobnych, licznych ziarniniaków przypominających ziarna prosa. Rozsiew krwiopochodny odróżnia ją od postaci ograniczonych miejscowo.$E$,
 NULL, NULL, 'gen-2026-1', '42'),

('pat-zap-091', 'PAT-ZAP',
 'W ziarniniaku gruźliczym (gruzełku) martwica serowata zlokalizowana jest typowo:',
 '[
     {"id":"a","text":"centralnie, a obwodowo leżą komórki nabłonkowate, Langhansa i limfocyty"},
     {"id":"b","text":"obwodowo, a w centrum znajdują się wyłącznie adipocyty"},
     {"id":"c","text":"równomiernie w całym ziarniniaku bez układu warstwowego"},
     {"id":"d","text":"wyłącznie w ścianie naczyń krwionośnych"},
     {"id":"e","text":"poza ziarniniakiem, w prawidłowym miąższu"}
   ]'::jsonb,
 'a',
 $E$W gruzełku martwica serowata leży typowo **centralnie**, a **obwodowo rozmieszczone są komórki nabłonkowate, komórki olbrzymie Langhansa oraz limfocyty**. Poza terenem gruzełka widoczne bywają cechy zapalenia wysiękowego. Taki warstwowy układ – martwica w środku, komórki na obwodzie – jest charakterystyczny. Centralna martwica serowata odróżnia ziarniniak gruźliczy od sarkoidalnego.$E$,
 NULL, NULL, 'gen-2026-1', '43'),

('pat-zap-092', 'PAT-ZAP',
 'Ziarniniaki w sarkoidozie, w odróżnieniu od gruźliczych, charakteryzują się:',
 '[
     {"id":"a","text":"brakiem martwicy serowatej (są nieserowaciejące, dobrze odgraniczone)"},
     {"id":"b","text":"obecnością rozległej, centralnej martwicy serowatej"},
     {"id":"c","text":"całkowitym brakiem komórek olbrzymich"},
     {"id":"d","text":"obecnością komórek sygnetowatych"},
     {"id":"e","text":"wyłącznie naciekiem neutrofilowym bez makrofagów"}
   ]'::jsonb,
 'a',
 $E$Ziarniniaki sarkoidalne charakteryzują się **brakiem martwicy serowatej – są nieserowaciejące, dobrze odgraniczone i eozynochłonne**, z tendencją do włóknienia w czasie. To kluczowa cecha różnicująca z gruźlicą, w której martwica serowata jest obecna. Sarkoidoza ma charakter autoimmunologiczny o nieznanej przyczynie. Brak martwicy jest podstawowym kryterium odróżniającym oba ziarniniaki.$E$,
 NULL, NULL, 'gen-2026-1', '44'),

('pat-zap-093', 'PAT-ZAP',
 'Stałymi elementami ziarniniaka sarkoidalnego są:
A. komórki olbrzymie Langhansa
B. komórki nabłonkowate
C. skąpy naciek limfocytarny na obwodzie, bez martwicy serowatej',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione są stałymi elementami ziarniniaka sarkoidalnego: **komórki olbrzymie Langhansa** (analogiczne do gruźliczych) (A), **komórki nabłonkowate** (B) oraz **skąpy naciek limfocytarny na obwodzie przy braku martwicy serowatej** (C). Z czasem ziarniniaki wykazują tendencję do włóknienia. To brak martwicy odróżnia je od gruźliczych. Skąpy naciek limfocytarny jest tu cechą charakterystyczną.$E$,
 NULL, NULL, 'gen-2026-1', '45'),

('pat-zap-094', 'PAT-ZAP',
 'Typową lokalizacją zmian sarkoidalnych w badaniu mikroskopowym preparatu jest:',
 '[
     {"id":"a","text":"węzeł chłonny śródpiersia lub okołooskrzelowy"},
     {"id":"b","text":"błona śluzowa żołądka"},
     {"id":"c","text":"kora nadnerczy"},
     {"id":"d","text":"miazga zęba"},
     {"id":"e","text":"błona maziowa stawu kolanowego"}
   ]'::jsonb,
 'a',
 $E$Typowym preparatem w sarkoidozie jest **węzeł chłonny śródpiersia lub okołooskrzelowy** z ziarniniakami bez martwicy serowatej. Sarkoidoza często zajmuje węzły chłonne wnęk płucnych i śródpiersia, co widoczne jest też radiologicznie. Ziarniniaki mają tendencję do włóknienia w czasie. Lokalizacja śródpiersiowo-wnękowa jest charakterystyczna dla tej choroby.$E$,
 NULL, NULL, 'gen-2026-1', '46'),

('pat-zap-095', 'PAT-ZAP',
 'Zapalenia z autoagresji to choroby, w których:',
 '[
     {"id":"a","text":"dochodzi do reakcji immunologicznej organizmu przeciwko własnym antygenom"},
     {"id":"b","text":"organizm całkowicie traci zdolność do reakcji odpornościowych"},
     {"id":"c","text":"reakcja immunologiczna kieruje się wyłącznie przeciw bakteriom"},
     {"id":"d","text":"dochodzi do niekontrolowanego rozrostu nowotworowego limfocytów"},
     {"id":"e","text":"zaburzona jest wyłącznie produkcja krwinek czerwonych"}
   ]'::jsonb,
 'a',
 $E$Zapalenia z autoagresji to choroby, w których **dochodzi do reakcji immunologicznej organizmu przeciwko własnym antygenom** – mimo prawidłowych mechanizmów tolerancji immunologicznej (centralnej i obwodowej). Podłoże tego procesu nie jest w pełni poznane. Reakcja autoimmunologiczna musi zostać najpierw wzbudzona, np. na podłożu infekcji. To utrata tolerancji wobec własnych antygenów jest istotą tych chorób.$E$,
 NULL, NULL, 'gen-2026-1', '47'),

('pat-zap-096', 'PAT-ZAP',
 'Tolerancja centralna, jeden z mechanizmów chroniących przed autoagresją, polega na:',
 '[
     {"id":"a","text":"eliminowaniu limfocytów z receptorem przeciw autoantygenom już na etapie ich dojrzewania w narządach limfatycznych"},
     {"id":"b","text":"indukowaniu anergii dojrzałych limfocytów na obwodzie"},
     {"id":"c","text":"aktywnym hamowaniu limfocytów przez komórki regulatorowe T"},
     {"id":"d","text":"wytwarzaniu przeciwciał przeciw własnym tkankom"},
     {"id":"e","text":"nasilonej produkcji cytokin prozapalnych"}
   ]'::jsonb,
 'a',
 $E$Tolerancja centralna polega na **eliminowaniu limfocytów, które wytworzyły receptor przeciw autoantygenom, już na etapie ich dojrzewania w narządach limfatycznych** (selekcja negatywna). Limfocyty autoreaktywne, które jej unikną, są kontrolowane przez mechanizmy tolerancji obwodowej: anergię, komórki regulatorowe T oraz śmierć indukowaną aktywacją. Tolerancja centralna działa więc wcześnie, w trakcie dojrzewania limfocytów.$E$,
 NULL, NULL, 'gen-2026-1', '48'),

('pat-zap-097', 'PAT-ZAP',
 'Który antygen zgodności tkankowej HLA znacznie zwiększa ryzyko zesztywniającego zapalenia stawów kręgosłupa (ZZSK)?',
 '[
     {"id":"a","text":"HLA-B27"},
     {"id":"b","text":"HLA-DR4"},
     {"id":"c","text":"HLA-DR1"},
     {"id":"d","text":"HLA-DQ2"},
     {"id":"e","text":"HLA-A3"}
   ]'::jsonb,
 'a',
 $E$Ryzyko zesztywniającego zapalenia stawów kręgosłupa (ZZSK) oraz zespołu Reitera znacznie zwiększa **HLA-B27**. Z kolei HLA-DR1 i HLA-DR4 zwiększają prawdopodobieństwo reumatoidalnego zapalenia stawów (RZS). Odpowiedni układ antygenowy podnosi ryzyko choroby autoimmunologicznej, lecz nie przesądza o jej wystąpieniu. Związek HLA-B27 z ZZSK jest jednym z najsilniejszych w medycynie.$E$,
 NULL, NULL, 'gen-2026-1', '49'),

('pat-zap-098', 'PAT-ZAP',
 'Najlepiej poznanym mechanizmem wyzwalającym reakcję autoimmunologiczną, działającym w gorączce reumatycznej, jest:',
 '[
     {"id":"a","text":"mimikra antygenowa (podobieństwo antygenów drobnoustroju do antygenów własnych)"},
     {"id":"b","text":"bezpośrednie zakażenie wirusowe komórek serca"},
     {"id":"c","text":"niedobór dopełniacza"},
     {"id":"d","text":"reakcja alergiczna typu natychmiastowego (IgE)"},
     {"id":"e","text":"mutacja somatyczna w genach immunoglobulin"}
   ]'::jsonb,
 'a',
 $E$Najlepiej poznanym mechanizmem wyzwalającym autoimmunizację jest **mimikra antygenowa** – podobieństwo antygenów drobnoustroju (paciorkowca) do antygenów własnych gospodarza – działająca w gorączce reumatycznej. Przeciwciała skierowane przeciw bakterii reagują krzyżowo z tkankami serca i stawów. Innymi czynnikami są uszkodzenia odsłaniające antygeny wewnątrzkomórkowe. Mimikra tłumaczy poinfekcyjny charakter choroby.$E$,
 NULL, NULL, 'gen-2026-1', '50');

-- PRZELICZ LICZNIK PAT-ZAP (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-ZAP' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
