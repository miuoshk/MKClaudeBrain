-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-PRZED (Zmiany i stany przednowotworowe)
-- CZĘŚĆ 2/2 — 16 nowych pytań (pat-przed-040 … pat-przed-055)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. V (Adamus / Drozdzowska).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (17-32, kontynuacja cz.1 1-16).
-- NUMERACJA ID kontynuuje po cz.1 (024-039) → start 040.
-- Materiał (rozdz. V): zmiana vs stan przednowotworowy, CIN/dysplazja szyjki, rak in situ,
--   gruczolak jelita grubego (typy, cechy ryzyka, FAP), znamię barwnikowe (brzeżne/złożone/skórne,
--   dysplastyczne->czerniak), leukoplakia.
-- TYP: dużo OPCJI ZBIORCZYCH (d="A i B", e="wszystkie") z pułapką — jedno subtelnie błędne
--   stwierdzenie wywala "wszystkie". UWAGA: platforma KNNP NIE tasuje takich opcji (odwołują się
--   do liter) — opcje pozycyjne, w wyjaśnieniu można odwoływać się do liter.
-- Dystraktory częściowo o jeden niuans (1/3 vs 2/3 grubości, błona podstawna przerwana/nieprzerwana,
--   lokalizacja komórek znamieniowych).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-PRZED', 'stoma-patologia', 'Zmiany i stany przednowotworowe', 4, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-przed-040', 'PAT-PRZED',
 'Czym różni się zmiana przednowotworowa od stanu przednowotworowego?',
 '[
     {"id":"a","text":"zmiana to klinicznie/histopatologicznie nieprawidłowa tkanka, a stan to choroba nienowotworowa predysponująca do nowotworu"},
     {"id":"b","text":"zmiana to choroba ogólnoustrojowa, a stan to pojedyncze ognisko w tkance"},
     {"id":"c","text":"oba terminy oznaczają dokładnie to samo i są stosowane zamiennie"},
     {"id":"d","text":"zmiana zawsze jest złośliwa, a stan zawsze łagodny"},
     {"id":"e","text":"zmiana dotyczy tylko nabłonka, a stan tylko tkanki łącznej"}
   ]'::jsonb,
 'a',
 $E$**Zmiana przednowotworowa (przedrakowa)** to stwierdzona klinicznie lub histopatologicznie **miejscowo nieprawidłowa tkanka**, z której może rozwinąć się nowotwór. **Stan przednowotworowy** to natomiast **choroba nienowotworowa predysponująca** do nowotworu złośliwego (np. przewlekłe zapalenie). Różnica jest więc między konkretną tkankową nieprawidłowością a ogólną chorobą zwiększającą ryzyko.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-przed-041', 'PAT-PRZED',
 'Które z poniższych są ZMIANAMI przednowotworowymi (przedrakowymi)?
A. dysplazja nabłonka
B. gruczolak jelita grubego
C. przełyk Barretta',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'd',
 $E$Zmianami przednowotworowymi są **A (dysplazja nabłonka)** i **B (gruczolak jelita grubego)** – obie to konkretne, nieprawidłowe tkanki. **C (przełyk Barretta) to STAN przednowotworowy**, czyli choroba (metaplazja na tle refluksu) predysponująca do gruczolakoraka, a nie sama zmiana tkankowa. Dlatego pełna pula „wszystkie” jest pułapką – Barrett wypada z kategorii zmian. To klasyczne rozróżnienie zmiana vs stan.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-przed-042', 'PAT-PRZED',
 'Które z poniższych są STANAMI przednowotworowymi (chorobami predysponującymi)?
A. przełyk Barretta
B. wrzodziejące zapalenie jelita grubego
C. przewlekłe zapalenie pęcherzyka żółciowego z kamicą',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy są **stanami przednowotworowymi**: przełyk Barretta (A) predysponuje do gruczolakoraka przełyku, wrzodziejące zapalenie jelita grubego (B) – do gruczolakoraka jelita, a przewlekłe zapalenie pęcherzyka z kamicą (C) – do gruczolakoraka pęcherzyka żółciowego. Każde z nich to przewlekła choroba nienowotworowa zwiększająca ryzyko. Tu „wszystkie” jest poprawne, w odróżnieniu od pytania o zmiany przednowotworowe.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-przed-043', 'PAT-PRZED',
 'Gruczolakowatość rodzinna jelita grubego (FAP) wiąże się z ryzykiem rozwoju gruczolakoraka jelita grubego wynoszącym:',
 '[
     {"id":"a","text":"około 5%"},
     {"id":"b","text":"około 20%"},
     {"id":"c","text":"około 50%"},
     {"id":"d","text":"100%"},
     {"id":"e","text":"poniżej 1%"}
   ]'::jsonb,
 'd',
 $E$Gruczolakowatość rodzinna jelita grubego (FAP) prowadzi do gruczolakoraka jelita grubego w **100%** przypadków – stąd bezwzględne wskazania do nadzoru i profilaktycznej kolektomii. To skrajny przykład zmiany przednowotworowej o niemal pewnej progresji, wynikającej z mnogich gruczolaków obarczonych dysplazją. Wysokość tego ryzyka odróżnia FAP od pojedynczych, sporadycznych gruczolaków.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-przed-044', 'PAT-PRZED',
 'Dysplazja MAŁEGO stopnia w nabłonku wielowarstwowym płaskim oznacza, że zmiany zajmują:',
 '[
     {"id":"a","text":"do 1/3 grubości nabłonka"},
     {"id":"b","text":"do 2/3 grubości nabłonka"},
     {"id":"c","text":"ponad 2/3 grubości, ale nie całą"},
     {"id":"d","text":"całą grubość nabłonka"},
     {"id":"e","text":"nabłonek wraz z przekroczeniem błony podstawnej"}
   ]'::jsonb,
 'a',
 $E$**Dysplazja małego stopnia** zajmuje zmiany **do 1/3 grubości nabłonka**. Stopień średni sięga do 2/3, duży – ponad 2/3, ale nie całej grubości, a zajęcie całej grubości przy nieprzerwanej błonie podstawnej to **rak in situ**. Przekroczenie błony podstawnej oznacza już raka inwazyjnego. Pilnuj progu „1/3 – 2/3 – pełna grubość”, bo to oś całej klasyfikacji.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-przed-045', 'PAT-PRZED',
 'Rak in situ (przedinwazyjny) charakteryzuje się tym, że atypowe komórki zajmują:',
 '[
     {"id":"a","text":"do 1/3 grubości nabłonka, z zachowaną błoną podstawną"},
     {"id":"b","text":"całą grubość nabłonka, ale błona podstawna pozostaje nieprzerwana"},
     {"id":"c","text":"całą grubość nabłonka z przerwaniem błony podstawnej i naciekaniem podścieliska"},
     {"id":"d","text":"wyłącznie podścielisko poniżej błony podstawnej"},
     {"id":"e","text":"jedynie powierzchowną warstwę rogową nabłonka"}
   ]'::jsonb,
 'b',
 $E$**Rak in situ (przedinwazyjny)** to zajęcie atypowymi komórkami **całej grubości nabłonka przy NIEPRZERWANEJ błonie podstawnej** – brak naciekania podścieliska. Decydujący niuans odróżniający go od raka inwazyjnego to właśnie integralność błony podstawnej: jej przerwanie i naciekanie podścieliska oznacza już raka naciekającego. To granica między zmianą przedinwazyjną a inwazją.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-przed-046', 'PAT-PRZED',
 'Wskaż PRAWIDŁOWE przyporządkowania w klasyfikacji CIN:
A. dysplazja małego stopnia = CIN 1 = LSIL
B. dysplazja dużego stopnia = CIN 3 = HSIL
C. rak in situ = CIN 1 = LSIL',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'd',
 $E$Prawidłowe są **A** (dysplazja małego stopnia = CIN 1 = LSIL) i **B** (dysplazja dużego stopnia = CIN 3 = HSIL). **C jest błędne** – rak in situ odpowiada CIN 3 i HSIL, a nie CIN 1/LSIL. To właśnie jedno błędne przyporządkowanie wyklucza odpowiedź „wszystkie”. Pamiętaj: LSIL to zmiany małego stopnia, a HSIL obejmuje CIN 2, CIN 3 i raka in situ.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-przed-047', 'PAT-PRZED',
 'Które stwierdzenia o CIN są PRAWDZIWE?
A. jest stanem przedrakowym dla raka szyjki macicy
B. wyprzedza powstanie raka o około 5–10 lat
C. jego rozwojowi sprzyja zakażenie HPV, głównie typami 16 i 18',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko A i B"},
     {"id":"c","text":"tylko B i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: CIN jest stanem przedrakowym raka szyjki macicy (A), wyprzedza jego powstanie o około 5–10 lat (B), a jego rozwojowi sprzyja HPV, głównie typy 16 i 18 (C). To okno czasowe 5–10 lat jest podstawą skuteczności badań przesiewowych (cytologia, test HPV). Wykrycie i leczenie CIN przerywa progresję do raka inwazyjnego.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-przed-048', 'PAT-PRZED',
 'Gruczolaki jelita grubego dzieli się histopatologicznie na:',
 '[
     {"id":"a","text":"cewkowe, kosmkowe i cewkowo-kosmkowe"},
     {"id":"b","text":"płaskonabłonkowe, gruczołowe i mieszane"},
     {"id":"c","text":"surowicze, śluzowe i endometrioidalne"},
     {"id":"d","text":"włókniste, tłuszczowe i naczyniowe"},
     {"id":"e","text":"brodawkowate, lite i drobnokomórkowe"}
   ]'::jsonb,
 'a',
 $E$Gruczolaki jelita grubego dzieli się histopatologicznie na **cewkowe, kosmkowe i cewkowo-kosmkowe** – podział oparty na architekturze utkania gruczołowego. To typ kosmkowy wiąże się z najwyższym ryzykiem przemiany w gruczolakoraka. Pozostałe nazwy odnoszą się do innych nowotworów (np. jajnika, tkanek miękkich) i nie dotyczą gruczolaków jelita.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-przed-049', 'PAT-PRZED',
 'Które cechy gruczolaka jelita grubego ZDECYDOWANIE zwiększają ryzyko rozwoju gruczolakoraka?
A. typ kosmkowy
B. dysplazja dużego stopnia (high grade)
C. średnica powyżej 1 cm',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko C"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy cechy zdecydowanie zwiększają ryzyko gruczolakoraka: **typ kosmkowy** (A), **dysplazja dużego stopnia / high grade** (B) oraz **średnica powyżej 1 cm** (C). Im więcej tych cech współwystępuje, tym pilniejsze usunięcie zmiany. Gruczolak cewkowy, low grade i mały niesie ryzyko najmniejsze – stąd znaczenie dokładnego opisu histopatologicznego polipa.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-przed-050', 'PAT-PRZED',
 'Które znamię barwnikowe zwiększa ryzyko rozwoju czerniaka złośliwego?',
 '[
     {"id":"a","text":"znamię barwnikowe dysplastyczne (atypowe)"},
     {"id":"b","text":"każde zwykłe znamię barwnikowe skórne"},
     {"id":"c","text":"wyłącznie znamię barwnikowe brzeżne (junctional)"},
     {"id":"d","text":"wyłącznie znamię barwnikowe złożone"},
     {"id":"e","text":"żadne znamię nie wiąże się z ryzykiem czerniaka"}
   ]'::jsonb,
 'a',
 $E$Ryzyko czerniaka złośliwego zwiększa **tylko znamię barwnikowe dysplastyczne (atypowe)** – występujące sporadycznie lub rodzinnie. Zwykłe znamiona barwnikowe (brzeżne, złożone, skórne) są bardzo powszechne i w większości **nie** są stanami przednowotworowymi. To częsta pułapka: „znamię” brzmi groźnie, ale onkologiczne znaczenie ma jedynie postać dysplastyczna.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-przed-051', 'PAT-PRZED',
 'W znamieniu barwnikowym brzeżnym (junctional) komórki znamieniowe lokalizują się:',
 '[
     {"id":"a","text":"tylko w naskórku, przy błonie podstawnej"},
     {"id":"b","text":"zarówno w naskórku, jak i w skórze właściwej"},
     {"id":"c","text":"wyłącznie w skórze właściwej"},
     {"id":"d","text":"w tkance podskórnej i powięzi"},
     {"id":"e","text":"w ścianach naczyń skórnych"}
   ]'::jsonb,
 'a',
 $E$W znamieniu **brzeżnym (junctional, środnaskórkowym)** grupy komórek znamieniowych leżą **tylko w naskórku, przy błonie podstawnej**. Gdy schodzą również do skóry właściwej, mówimy o znamieniu **złożonym**, a gdy są wyłącznie w skórze właściwej – o znamieniu **skórnym**. Podział opiera się więc na głębokości lokalizacji gniazd komórek melanocytarnych.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-przed-052', 'PAT-PRZED',
 'Znamię barwnikowe złożone (compositus) różni się od skórnego tym, że komórki znamieniowe leżą:',
 '[
     {"id":"a","text":"wyłącznie w skórze właściwej, bez udziału naskórka"},
     {"id":"b","text":"zarówno w naskórku przy błonie podstawnej, jak i w skórze właściwej"},
     {"id":"c","text":"tylko w naskórku, nie schodząc do skóry właściwej"},
     {"id":"d","text":"jedynie w tkance tłuszczowej podskórnej"},
     {"id":"e","text":"w obrębie mieszków włosowych i gruczołów łojowych"}
   ]'::jsonb,
 'b',
 $E$Znamię **złożone (compositus)** ma komórki znamieniowe **i w naskórku przy błonie podstawnej, i w skórze właściwej** – łączy więc cechy znamienia brzeżnego i skórnego. Znamię **skórne** ma je wyłącznie w skórze właściwej, a brzeżne – tylko w naskórku. Niuans tkwi w jednoczesnym zajęciu obu warstw, co odróżnia złożone od pozostałych dwóch typów.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-przed-053', 'PAT-PRZED',
 'Dysplazja jest definiowana jako:',
 '[
     {"id":"a","text":"stan pośredni między tkanką prawidłową a nowotworową, z zaburzeniem struktury i dojrzewania komórek"},
     {"id":"b","text":"zupełny powrót tkanki do stanu prawidłowego po uszkodzeniu"},
     {"id":"c","text":"łagodny, odwracalny rozrost dojrzałych, w pełni zróżnicowanych komórek"},
     {"id":"d","text":"obecność przerzutów odległych nowotworu złośliwego"},
     {"id":"e","text":"zastąpienie jednego dojrzałego nabłonka innym dojrzałym nabłonkiem"}
   ]'::jsonb,
 'a',
 $E$**Dysplazja** to **stan pośredni między tkanką prawidłową a nowotworową**, z zaburzeniem struktury tkanki oraz różnicowania i dojrzewania komórek. W istocie należy już do zmian nowotworowych i jest stanem przedrakowym. Nie należy jej mylić z metaplazją (zastąpienie jednego dojrzałego nabłonka innym) ani z regeneracją (powrót do stanu prawidłowego).$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-przed-054', 'PAT-PRZED',
 'Leukoplakia (rogowacenie białe) jest przede wszystkim:',
 '[
     {"id":"a","text":"terminem klinicznym oznaczającym białą, dobrze odgraniczoną plamę na błonie śluzowej"},
     {"id":"b","text":"swoistym rozpoznaniem histopatologicznym raka płaskonabłonkowego"},
     {"id":"c","text":"rodzajem łagodnego nowotworu naczyniowego błony śluzowej"},
     {"id":"d","text":"ostrym bakteryjnym zapaleniem błony śluzowej jamy ustnej"},
     {"id":"e","text":"wrodzoną wadą rozwojową nabłonka jamy ustnej"}
   ]'::jsonb,
 'a',
 $E$**Leukoplakia** to **termin kliniczny** oznaczający białą, dobrze odgraniczoną plamę na błonie śluzowej (m.in. jamy ustnej), której nie da się zetrzeć ani przypisać innej chorobie. Sama w sobie nie jest rozpoznaniem histopatologicznym – dopiero badanie mikroskopowe ujawnia, czy towarzyszy jej dysplazja decydująca o ryzyku. Leukoplakia z dysplazją ma istotne znaczenie w onkologii jamy ustnej.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-przed-055', 'PAT-PRZED',
 'Które stwierdzenia o gruczolaku jelita grubego są PRAWDZIWE?
A. jest nowotworem łagodnym wywodzącym się z nabłonka gruczołowego
B. zawiera stałą obecność dysplazji w nabłonku
C. jest zmianą przedrakową dla gruczolakoraka jelita grubego',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko A i C"},
     {"id":"c","text":"tylko B i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: gruczolak jelita grubego to nowotwór **łagodny** z nabłonka gruczołowego (A), zawiera **stałą obecność dysplazji** w nabłonku (B) i właśnie dlatego jest **zmianą przedrakową** dla gruczolakoraka jelita (C). To stała dysplazja czyni go zmianą o realnym potencjale progresji, mimo łagodnego charakteru wyjściowego. Stąd zasadność usuwania polipów gruczolakowych podczas kolonoskopii.$E$,
 NULL, NULL, 'gen-2026-1', '32');

-- PRZELICZ LICZNIK PAT-PRZED (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-PRZED' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
