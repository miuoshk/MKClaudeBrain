-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NABL (Nowotwory nabłonkowe)
-- CZĘŚĆ 1/3 — 15 nowych pytań (pat-nabl-053 … pat-nabl-067)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VI+VII (raki nabłonkowe).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-15).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-NABL max = 052) → start 053.
-- Świeże pole (baza ma 52q, gł. definicje/BCC/szkliwiak-fałsz): MIKROSKOPIA — brodawczak (zrąb+nabłonek),
--   gruczolakotorbielak jajnika, BCC (palisada), rak płaskonabłonkowy (perły rogowe), szkliwiak (mikro).
-- STOMATOLOGICZNE: rak płaskonabłonkowy jamy ustnej (warga dolna), szkliwiak (mikro, żuchwa zatrzonowcowo).
-- TYP: opcje zbiorcze z pułapką (065, 066) + dystraktory o jeden niuans (brodawki prawdziwe/rzekome,
--   brodawczak/rak urotelialny). UWAGA: pytania pozycyjne (A i B / wszystkie) NIE tasowane przez KNNP.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nabl-053', 'PAT-NABL',
 'Jaką budowę mikroskopową ma brodawczak skóry?',
 '[
     {"id":"a","text":"gniazda komórek bazaloidnych z palisadą na obwodzie"},
     {"id":"b","text":"łącznotkankowy zrąb pokryty dookoła nabłonkiem wielowarstwowym płaskim rogowaciejącym"},
     {"id":"c","text":"cewki gruczołowe wypełnione śluzem z komórkami sygnetowatymi"},
     {"id":"d","text":"lite pola drobnych komórek z hiperchromatycznymi jądrami i licznymi mitozami"},
     {"id":"e","text":"torbielowate przestrzenie wyścielone nabłonkiem surowiczym"}
   ]'::jsonb,
 'b',
 $E$**Brodawczak skóry** to łagodny nowotwór naskórka o wzroście egzofitycznym – mikroskopowo tworzy go **łącznotkankowy zrąb pokryty dookoła nabłonkiem wielowarstwowym płaskim rogowaciejącym**. Brak atypii i naciekania odróżnia go od raka. Gniazda bazaloidne to obraz raka podstawnokomórkowego, a struktury gruczołowe czy torbielowate – innych nowotworów.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-nabl-054', 'PAT-NABL',
 'Gruczolakotorbielak (cystadenoma) to:',
 '[
     {"id":"a","text":"łagodny nowotwór, odmiana gruczolaka o budowie torbielowatej"},
     {"id":"b","text":"złośliwy nowotwór nabłonka gruczołowego z naciekaniem podścieliska"},
     {"id":"c","text":"miejscowo złośliwy nowotwór wywodzący się z warstwy podstawnej"},
     {"id":"d","text":"nowotwór nienabłonkowy wywodzący się z tkanki tłuszczowej"},
     {"id":"e","text":"zmiana nienowotworowa o charakterze zaburzenia rozwojowego"}
   ]'::jsonb,
 'a',
 $E$**Gruczolakotorbielak** to **łagodny nowotwór, odmiana gruczolaka o budowie torbielowatej** – tworzy torbielowate przestrzenie wyścielone nabłonkiem o różnym pochodzeniu (surowiczym, śluzowym, endometrialnym). Najczęściej powstaje w jajniku. Jest łagodny, więc nie nacieka ani nie przerzutuje, w odróżnieniu od jego złośliwego odpowiednika – torbielakogruczolakoraka (cystadenocarcinoma).$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-nabl-055', 'PAT-NABL',
 'Brodawki prawdziwe w gruczolakotorbielaku brodawkowatym (cystadenoma papillare) różnią się od brodawek rzekomych tym, że:',
 '[
     {"id":"a","text":"posiadają rdzeń łącznotkankowy pokryty nabłonkiem, a rzekome to jedynie nawarstwienia nabłonka"},
     {"id":"b","text":"są zbudowane wyłącznie z nawarstwionego nabłonka bez rdzenia łącznotkankowego"},
     {"id":"c","text":"zawsze zawierają ogniska martwicy serowatej w środku"},
     {"id":"d","text":"występują tylko w nowotworach złośliwych z przerzutami"},
     {"id":"e","text":"składają się wyłącznie z mas keratyny i złuszczonego nabłonka"}
   ]'::jsonb,
 'a',
 $E$**Brodawki prawdziwe** to łącznotkankowe wypustki uwypuklające się ze ściany torbieli, **pokryte nabłonkiem** – mają więc rdzeń zrębowy. **Brodawki rzekome** powstają jedynie z nawarstwień nabłonka, bez własnego rdzenia łącznotkankowego. Obecność brodawek prawdziwych definiuje gruczolakotorbielaka brodawkowatego. Niuans tkwi w obecności bądź braku łącznotkankowego rdzenia.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-nabl-056', 'PAT-NABL',
 'Która cecha odróżnia brodawczaka nabłonka przejściowego (urotelialnego) od raka urotelialnego?',
 '[
     {"id":"a","text":"zachowana prawidłowa polaryzacja komórek, brak atypii, nie ulega transformacji złośliwej"},
     {"id":"b","text":"liczne mitozy we wszystkich warstwach i wyraźna atypia jądrowa"},
     {"id":"c","text":"przekroczenie błony podstawnej z naciekaniem mięśniówki pęcherza"},
     {"id":"d","text":"obecność ponad dwudziestu warstw atypowych komórek nabłonka"},
     {"id":"e","text":"stała obecność przerzutów do okolicznych węzłów chłonnych"}
   ]'::jsonb,
 'a',
 $E$**Brodawczak urotelialny** ma **zachowaną prawidłową polaryzację komórek, brak atypii i nie ulega transformacji złośliwej** – układ i cechy cytologiczne nie różnią się od prawidłowej błony śluzowej dróg moczowych, a liczba warstw jest prawidłowa (poniżej 7). Może dawać nawroty po usunięciu, lecz pozostaje łagodny. Atypia, liczne mitozy i naciekanie to cechy raka urotelialnego.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-nabl-057', 'PAT-NABL',
 'Charakterystyczną cechą mikroskopową raka podstawnokomórkowego skóry jest:',
 '[
     {"id":"a","text":"obecność perełek rogowych w centrum gniazd nabłonkowych"},
     {"id":"b","text":"palisadowaty układ komórek na obwodzie gniazd bazaloidnych"},
     {"id":"c","text":"komórki sygnetowate pływające w jeziorach śluzu"},
     {"id":"d","text":"struktury brodawkowate z rdzeniem łącznotkankowym"},
     {"id":"e","text":"obfita keratynizacja z mostkami międzykomórkowymi"}
   ]'::jsonb,
 'b',
 $E$Cechą charakterystyczną raka podstawnokomórkowego jest **palisadowaty układ komórek na obwodzie gniazd** zbudowanych z komórek bazaloidnych (przypominających warstwę podstawną – małe, skąpa cytoplazma, duże ciemne jądro). Często towarzyszy mu szczelina retrakcyjna wokół gniazd. Perły rogowe i mostki międzykomórkowe to cechy raka płaskonabłonkowego, a komórki sygnetowate – raka śluzowego.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-nabl-058', 'PAT-NABL',
 'Rak podstawnokomórkowy skóry wywodzi się z:',
 '[
     {"id":"a","text":"warstwy podstawnej naskórka lub mieszków włosowych"},
     {"id":"b","text":"melanocytów warstwy podstawnej naskórka"},
     {"id":"c","text":"komórek gruczołów potowych skóry"},
     {"id":"d","text":"komórek śródbłonka naczyń skórnych"},
     {"id":"e","text":"komórek tucznych skóry właściwej"}
   ]'::jsonb,
 'a',
 $E$Rak podstawnokomórkowy wywodzi się z **warstwy podstawnej naskórka lub mieszków włosowych** – stąd komórki nowotworu przypominają komórki bazalne. Makroskopowo to perłowa grudka z poszerzonymi naczyniami (teleangiektazjami), mogąca ulegać owrzodzeniu. Wywodzenie z melanocytów dotyczy czerniaka, a nie BCC – to ważne rozróżnienie histogenetyczne.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-nabl-059', 'PAT-NABL',
 'Czym są „perły rogowe” widoczne w raku płaskonabłonkowym?',
 '[
     {"id":"a","text":"koncentryczne zwijki z mas rogowych w centrum gniazd nabłonkowych"},
     {"id":"b","text":"koncentryczne zwapnienia w podścielisku guza (ciałka piaszczakowate)"},
     {"id":"c","text":"złogi amyloidu otoczone naciekiem zapalnym"},
     {"id":"d","text":"gniazda komórek bazaloidnych z palisadą obwodową"},
     {"id":"e","text":"torbielowate przestrzenie wypełnione śluzem"}
   ]'::jsonb,
 'a',
 $E$**Perły rogowe** to **koncentryczne zwijki z mas rogowych w centrum gniazd nabłonkowych** – wyraz rogowacenia w raku płaskonabłonkowym rogowaciejącym. Towarzyszą im mostki międzykomórkowe i gniazda naśladujące nabłonek płaski we włóknistym (desmoplastycznym) zrębie. Ciałka piaszczakowate (zwapnienia) to natomiast cecha raka brodawkowatego tarczycy czy niektórych raków jajnika.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-nabl-060', 'PAT-NABL',
 'Najczęstszą lokalizacją raka płaskonabłonkowego jamy ustnej jest:',
 '[
     {"id":"a","text":"warga dolna, następnie dno jamy ustnej i boczne brzegi języka"},
     {"id":"b","text":"podniebienie twarde i wyrostek zębodołowy szczęki"},
     {"id":"c","text":"grzbiet języka i błona śluzowa policzków"},
     {"id":"d","text":"migdałki podniebienne i tylna ściana gardła"},
     {"id":"e","text":"dziąsło żuchwy w okolicy siekaczy"}
   ]'::jsonb,
 'a',
 $E$Rak płaskonabłonkowy jamy ustnej najczęściej obejmuje **wargę dolną, następnie dno jamy ustnej i boczne brzegi języka**. Dla wargi dolnej kluczowym czynnikiem ryzyka jest ekspozycja na słońce, a dla pozostałych lokalizacji – tytoń i alkohol. Rozwija się na podłożu dysplazji, najczęściej w ogniskach leukoplakii i erytroplakii. To dominujący histologicznie nowotwór złośliwy jamy ustnej.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-nabl-061', 'PAT-NABL',
 'Rak płaskonabłonkowy płuca rozwija się typowo w wyniku sekwencji:',
 '[
     {"id":"a","text":"metaplazja płaskonabłonkowa → dysplazja nabłonka metaplastycznego → rak płaskonabłonkowy"},
     {"id":"a2","text":"placeholder"},
     {"id":"c","text":"stłuszczenie → włóknienie → rak gruczołowy obwodowy"},
     {"id":"d","text":"zapalenie ziarniniakowe → martwica serowata → rak drobnokomórkowy"},
     {"id":"e","text":"przekrwienie bierne → obrzęk → rak wielkokomórkowy"}
   ]'::jsonb,
 'a',
 $E$Rak płaskonabłonkowy płuca, silnie związany z paleniem tytoniu, rozwija się przez sekwencję: **metaplazja płaskonabłonkowa → dysplazja nabłonka metaplastycznego → rak płaskonabłonkowy**. Lokalizuje się centralnie, przywnękowo (duże oskrzela). Sekwencja ta odzwierciedla stopniową progresję od zmiany odwracalnej do nowotworu złośliwego pod wpływem dymu tytoniowego.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-nabl-062', 'PAT-NABL',
 'Charakterystyczną cechą mikroskopową szkliwiaka jest:',
 '[
     {"id":"a","text":"palisadowaty układ komórek walcowatych na obwodzie gniazd z jądrami położonymi przyśrodkowo (odwrócona polaryzacja)"},
     {"id":"b","text":"jednolite pola komórek z podścieliskiem limfocytarnym i przegrodami włóknistymi"},
     {"id":"c","text":"obfite struktury gruczołowe wypełnione koloidem i ciałkami piaszczakowatymi"},
     {"id":"d","text":"warstwy komórek płaskich z licznymi perłami rogowymi"},
     {"id":"e","text":"sieć naczyń włosowatych wyścielonych atypowym śródbłonkiem"}
   ]'::jsonb,
 'a',
 $E$Cechą charakterystyczną szkliwiaka jest **palisadowaty układ walcowatych komórek na obwodzie gniazd, z jądrami położonymi przyśrodkowo – tzw. odwrócona polaryzacja**. Centralnie gniazda zawierają luźno ułożone komórki gwiazdkowate, a podścielisko jest włókniste lub śluzowe. Ten obraz przypomina narząd szkliwotwórczy, z którego nowotwór się wywodzi. Podścielisko limfocytarne to cecha nasieniaka, a koloid – raka tarczycy.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-nabl-063', 'PAT-NABL',
 'Które stwierdzenia o szkliwiaku (ameloblastoma) są PRAWDZIWE?
A. wywodzi się z resztek nabłonkowych narządu szkliwotwórczego
B. mimo charakteru zębopochodnego nie tworzy szkliwa ani zębiny
C. jest prawie zawsze miejscowo złośliwy, ze skłonnością do nawrotów',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B i C"},
     {"id":"c","text":"tylko A i C"},
     {"id":"d","text":"wszystkie: A, B i C"},
     {"id":"e","text":"żadne z nich"}
   ]'::jsonb,
 'd',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: szkliwiak wywodzi się z resztek nabłonkowych narządu szkliwotwórczego (A), mimo charakteru zębopochodnego **nie tworzy szkliwa, zębiny ani struktur kostnych** (B) i jest prawie zawsze **miejscowo złośliwy**, z powolnym wzrostem rozprężająco-naciekającym i nawrotami po wycięciu (ok. 20%) (C). To najczęstszy nabłonkowy nowotwór zębopochodny. Rzadki wariant WHO może dawać przerzuty.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-nabl-064', 'PAT-NABL',
 'Szkliwiak rozwija się najczęściej w obrębie:',
 '[
     {"id":"a","text":"żuchwy, głównie w okolicy zatrzonowcowej"},
     {"id":"b","text":"szczęki, w okolicy zatoki szczękowej"},
     {"id":"c","text":"podniebienia miękkiego"},
     {"id":"d","text":"wyrostka kłykciowego stawu skroniowo-żuchwowego"},
     {"id":"e","text":"kości jarzmowej"}
   ]'::jsonb,
 'a',
 $E$Szkliwiak częściej rozwija się w **żuchwie niż w szczęce, głównie w okolicy zatrzonowcowej** (za trzonowcami). Dotyczy zwykle osób w 3.–5. dekadzie życia, bez predylekcji płciowej. Radiologicznie daje jedno- lub wieloogniskowe przejaśnienie i obszar lityczny kości. Lokalizacja w żuchwie i powolny, rozprężający wzrost są typowe dla tego nowotworu.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-nabl-065', 'PAT-NABL',
 'Które stwierdzenia o gruczolakotorbielaku są PRAWDZIWE?
A. jest nowotworem łagodnym
B. tworzy torbielowate przestrzenie wyścielone nabłonkiem
C. najczęściej powstaje w jajniku',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie trzy stwierdzenia są prawdziwe: gruczolakotorbielak jest nowotworem **łagodnym** (A), tworzy **torbielowate przestrzenie wyścielone nabłonkiem** o różnym pochodzeniu (B) i najczęściej powstaje w **jajniku** (C). Jest odmianą gruczolaka o budowie torbielowatej. Jego złośliwy odpowiednik to torbielakogruczolakorak, który nacieka i przerzutuje.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-nabl-066', 'PAT-NABL',
 'Które cechy mikroskopowe są typowe dla raka płaskonabłonkowego?
A. gniazda nabłonka naśladujące nabłonek płaski w desmoplastycznym zrębie
B. perły rogowe i mostki międzykomórkowe
C. komórki sygnetowate z jądrem zepchniętym przez śluz',
 '[
     {"id":"a","text":"tylko C"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i B"},
     {"id":"d","text":"A i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'c',
 $E$Dla raka płaskonabłonkowego typowe są **A** (gniazda nabłonka naśladujące nabłonek płaski we włóknistym, desmoplastycznym zrębie) oraz **B** (perły rogowe i mostki międzykomórkowe). **C jest błędne** – komórki sygnetowate z jądrem zepchniętym przez śluz to cecha raka gruczołowego śluzowego, a nie płaskonabłonkowego. Dlatego „wszystkie” jest pułapką: jedno błędne stwierdzenie ją wyklucza.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-nabl-067', 'PAT-NABL',
 'Czym różni się rak (carcinoma) od gruczolakoraka (adenocarcinoma) pod względem histogenezy?',
 '[
     {"id":"a","text":"rak wywodzi się z nabłonka pokrywającego, a gruczolakorak z nabłonka gruczołowego"},
     {"id":"b","text":"rak wywodzi się z nabłonka gruczołowego, a gruczolakorak z nabłonka pokrywającego"},
     {"id":"c","text":"rak wywodzi się z tkanki łącznej, a gruczolakorak z mięśniówki"},
     {"id":"d","text":"oba wywodzą się z tkanki nerwowej i różnią się tylko lokalizacją"},
     {"id":"e","text":"oba są nowotworami łagodnymi różniącymi się wielkością"}
   ]'::jsonb,
 'a',
 $E$**Rak (carcinoma)** wywodzi się z **nabłonka pokrywającego**, natomiast **gruczolakorak (adenocarcinoma)** – z **nabłonka gruczołowego**. Oba są złośliwymi nowotworami nabłonkowymi, ale różni je tkanka wyjściowa, co przekłada się na obraz mikroskopowy (gniazda płaskie vs struktury gruczołowe). Nowotwory tkanki łącznej to mięsaki, a nie raki – „rak” nie jest pojęciem uniwersalnym dla każdego nowotworu złośliwego.$E$,
 NULL, NULL, 'gen-2026-1', '15');

-- PRZELICZ LICZNIK PAT-NABL (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NABL' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
