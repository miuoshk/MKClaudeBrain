-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-POST (Zmiany postępowe)
-- CZĘŚĆ 2/2 — 14 nowych pytań (pat-post-050 … pat-post-063)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. IV (Kiczmer, Drozdzowska).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (15-28, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 049) → start 050.
-- Domyka rozpiskę Ćw. IV: miażdżyca (patogeneza, budowa blaszki, powikłania).
-- KOMBINACJE CYFR: czyste numerki (np. "1, 3, 5"), bez "tylko"/"wszystkie" — jak u katedry.
-- Dystraktory częściowo o jeden niuans (regeneracja/naprawa, hiperortokeratoza/parakeratoza).
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- Walidacja: klucz ~równy, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-POST', 'stoma-patologia', 'Zmiany postępowe', 3, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-post-050', 'PAT-POST',
 'Miażdżyca dotyczy typowo:',
 '[
     {"id":"a","text":"tętnic średniego i dużego kalibru, jak aorta i jej odgałęzienia"},
     {"id":"b","text":"wyłącznie naczyń włosowatych narządów miąższowych"},
     {"id":"c","text":"drobnych żył kończyn dolnych i splotów żylnych"},
     {"id":"d","text":"naczyń chłonnych i węzłów chłonnych krezki"},
     {"id":"e","text":"zatok żylnych opony twardej mózgu"}
   ]'::jsonb,
 'a',
 $E$Miażdżyca to choroba **tętnic średniego i dużego kalibru** – dotyczy aorty i jej odgałęzień (aorta brzuszna i piersiowa, tętnice biodrowe, wieńcowe, szyjne, koło tętnicze mózgu, tętnice kończyn). Naczynia żylne, włosowate i chłonne nie mają budowy umożliwiającej tworzenie blaszki. U różnych osób zajęcie może być jedno- lub wielonaczyniowe.$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-post-051', 'PAT-POST',
 'Komórki piankowate (foam cells) w blaszce miażdżycowej powstają z:',
 '[
     {"id":"a","text":"fibroblastów produkujących nadmiar kolagenu"},
     {"id":"b","text":"makrofagów przeładowanych pochłoniętymi lipoproteinami"},
     {"id":"c","text":"komórek śródbłonka złuszczonych do światła naczynia"},
     {"id":"d","text":"limfocytów T naciekających przydankę tętnicy"},
     {"id":"e","text":"płytek krwi agregujących na powierzchni blaszki"}
   ]'::jsonb,
 'b',
 $E$**Komórki piankowate** powstają z **makrofagów przeładowanych pochłoniętymi lipoproteinami** – po nadmiernym nagromadzeniu lipidów makrofagi obumierają, a ich zawartość współtworzy rdzeń blaszki. Fibroblasty, śródbłonek, limfocyty i płytki uczestniczą w patogenezie, ale to obładowane lipidami makrofagi dają charakterystyczny „piankowaty” wygląd cytoplazmy. Są kluczowym elementem mikroskopowym blaszki.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-post-052', 'PAT-POST',
 'Podstawą patogenezy miażdżycy, zapoczątkowującą cały proces, jest:',
 '[
     {"id":"a","text":"pierwotne uwapnienie błony środkowej tętnicy"},
     {"id":"b","text":"przerost mięśniówki gładkiej przydanki naczynia"},
     {"id":"c","text":"zaburzenie czynności (dysfunkcja) śródbłonka naczyniowego"},
     {"id":"d","text":"wrodzony brak błony sprężystej wewnętrznej"},
     {"id":"e","text":"zakrzep żylny w naczyniach odżywczych ściany"}
   ]'::jsonb,
 'c',
 $E$Podstawą patogenezy miażdżycy jest **dysfunkcja śródbłonka** – wywołana zaburzeniami lipidowymi i czynnikami ryzyka, zwiększa przepuszczalność ściany, adhezję komórek odpornościowych i agregację płytek. To ona umożliwia odkładanie lipoprotein, naciek zapalny i proliferację mięśniówki. Uwapnienie i zakrzepy pojawiają się później, jako następstwa, a nie przyczyna procesu.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-post-053', 'PAT-POST',
 'Dojrzała blaszka miażdżycowa w obrazie mikroskopowym zbudowana jest z:',
 '[
     {"id":"a","text":"włóknistej czapeczki kolagenowej pokrywającej martwiczo-lipidowy rdzeń"},
     {"id":"b","text":"jednolitej masy złogów amyloidu w błonie wewnętrznej"},
     {"id":"c","text":"ziarniniaków z komórek nabłonkowatych i olbrzymich"},
     {"id":"d","text":"warstwowo ułożonego włóknika z płytkami i erytrocytami"},
     {"id":"e","text":"cieni komórek tłuszczowych z mydłami wapniowymi"}
   ]'::jsonb,
 'a',
 $E$Dojrzała blaszka miażdżycowa ma **włóknistą czapeczkę kolagenową** pokrywającą **martwiczo-lipidowy rdzeń** złożony z mas kaszowatych (peroksydowane lipidy, cholesterol, piankowate makrofagi). Towarzyszą jej włókna kolagenowe i sprężyste oraz ciała tłuszczowe śród- i zewnątrzkomórkowe. Pęknięcie czapeczki odsłania rdzeń i wyzwala zakrzepicę – mechanizm ostrych incydentów naczyniowych.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-post-054', 'PAT-POST',
 'Do najszybszej progresji zmian miażdżycowych dochodzi w miejscach, gdzie przepływ krwi jest:',
 '[
     {"id":"a","text":"laminarny i równomierny"},
     {"id":"b","text":"turbulentny (zaburzony)"},
     {"id":"c","text":"całkowicie zatrzymany"},
     {"id":"d","text":"wsteczny i pulsacyjny"},
     {"id":"e","text":"wolny i jednostajny"}
   ]'::jsonb,
 'b',
 $E$Zmiany miażdżycowe postępują najszybciej tam, gdzie przepływ jest **turbulentny (zaburzony)** – np. w rozwidleniach i zakrętach tętnic, gdzie siły ścinające uszkadzają śródbłonek. Przepływ laminarny działa ochronnie na śródbłonek. To tłumaczy predylekcję blaszek do rozgałęzień aorty i tętnic szyjnych.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-post-055', 'PAT-POST',
 'Wskaż zestaw obejmujący wyłącznie KONSEKWENCJE miażdżycy:
1. niedokrwienie tkanek z zanikiem lub zawałem
2. tętniak na tle miażdżycowym, np. aorty brzusznej
3. zakrzepy tętnicze będące źródłem zatorów
4. przekrwienie bierne wątroby typu muszkatołowego
5. uogólniony obrzęk limfatyczny kończyn',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"2, 3, 5"},
     {"id":"c","text":"1, 2, 3"},
     {"id":"d","text":"3, 4, 5"},
     {"id":"e","text":"1, 4, 5"}
   ]'::jsonb,
 'c',
 $E$Konsekwencjami miażdżycy są: **niedokrwienie z zanikiem lub zawałem** (1), **tętniaki** na tle miażdżycowym, np. aorty brzusznej (2) oraz **zakrzepy tętnicze** dające zatory w nerce czy śledzionie (3). Przekrwienie bierne wątroby (4) wynika z niewydolności prawokomorowej, a obrzęk limfatyczny (5) z zaburzeń odpływu chłonki – żadne z nich nie jest następstwem miażdżycy.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-post-056', 'PAT-POST',
 'Pęknięcie lub uszkodzenie śródbłonka pokrywającego blaszkę miażdżycową prowadzi bezpośrednio do:',
 '[
     {"id":"a","text":"cofnięcia się i całkowitego zaniku blaszki"},
     {"id":"b","text":"przekształcenia blaszki w prawidłową ścianę tętnicy"},
     {"id":"c","text":"odsłonięcia rdzenia i powstania zakrzepu na blaszce"},
     {"id":"d","text":"metaplazji śródbłonka w nabłonek gruczołowy"},
     {"id":"e","text":"powstania rozległej martwicy serowatej ściany"}
   ]'::jsonb,
 'c',
 $E$Uszkodzenie śródbłonka nad blaszką **odsłania jej materiał (rdzeń)**, który w kontakcie z krwią aktywuje mechanizmy hemostazy i prowadzi do **powstania zakrzepu** na blaszce. To kluczowy mechanizm ostrych zespołów wieńcowych i udarów. Blaszka nie cofa się ani nie przekształca w prawidłową ścianę – przeciwnie, zakrzep może gwałtownie zamknąć światło naczynia.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-post-057', 'PAT-POST',
 'Podłożem rozrostu nabłonka w kłykcinach kończystych jest zakażenie wirusem:',
 '[
     {"id":"a","text":"HPV, najczęściej typami 6 i 11"},
     {"id":"b","text":"HPV, najczęściej typami 16 i 18"},
     {"id":"c","text":"opryszczki HSV typu 2"},
     {"id":"d","text":"cytomegalii (CMV)"},
     {"id":"e","text":"Epsteina-Barr (EBV)"}
   ]'::jsonb,
 'a',
 $E$Kłykciny kończyste to łagodny brodawkowaty rozrost nabłonka wywołany **HPV, najczęściej typami 6 i 11** (niskoonkogenne) – przenoszony głównie drogą płciową. Typy 16 i 18 są wysokoonkogenne i wiążą się z rakiem szyjki macicy, nie z kłykcinami. To częsta pułapka: te same wirusy, inne typy o odmiennym potencjale onkogennym.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-post-058', 'PAT-POST',
 'Koilocyt, charakterystyczny dla zakażenia HPV, to komórka nabłonka, w której:',
 '[
     {"id":"a","text":"jądro o pomarszczonej błonie (rodzynkowate) otacza jasna, przejaśniona cytoplazma"},
     {"id":"b","text":"jądro jest powiększone, hiperchromatyczne i centralnie położone, bez przejaśnienia"},
     {"id":"c","text":"cytoplazma wypełniona jest dużą kroplą tłuszczu spychającą jądro na obwód"},
     {"id":"d","text":"widoczne są wewnątrzjądrowe wtręty wirusa pod mikroskopem świetlnym"},
     {"id":"e","text":"jądro uległo całkowitej kariolizie z zanikiem barwliwości"}
   ]'::jsonb,
 'a',
 $E$**Koilocyt** to komórka pośrednio świadcząca o infekcji HPV: ma **jądro o pomarszczonej błonie jądrowej przypominające rodzynkę**, otoczone **jasną, przejaśnioną cytoplazmą**. Sam wirus nie jest widoczny w mikroskopie świetlnym – rozpoznajemy go po tych zmianach cytopatycznych. Koilocytoza jest klasycznym wykładnikiem zakażenia HPV w nabłonku.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-post-059', 'PAT-POST',
 'Czym różni się hiperortokeratoza od parakeratozy?',
 '[
     {"id":"a","text":"hiperortokeratoza to nadmierne, ale pełne rogowacenie, a parakeratoza to rogowacenie niepełne"},
     {"id":"b","text":"hiperortokeratoza to rogowacenie niepełne, a parakeratoza to rogowacenie pełne i nadmierne"},
     {"id":"c","text":"obie oznaczają całkowity brak warstwy rogowej naskórka"},
     {"id":"d","text":"hiperortokeratoza dotyczy tylko błon śluzowych, a parakeratoza tylko skóry"},
     {"id":"e","text":"obie są synonimami opisującymi to samo zjawisko rogowacenia"}
   ]'::jsonb,
 'a',
 $E$**Hiperortokeratoza** to **nadmierne, ale pełne (prawidłowe) rogowacenie** – warstwa rogowa jest pogrubiała, lecz bezjądrzasta. **Parakeratoza** to **rogowacenie niepełne**, w którym w warstwie rogowej zachowane są resztkowe jądra komórkowe. Oba zaburzenia widać na powierzchni nabłonka m.in. w kłykcinach. Niuans tkwi w słowie „pełne” kontra „niepełne”.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-post-060', 'PAT-POST',
 'Czym różni się odrost (regeneratio) od naprawy (reparatio)?',
 '[
     {"id":"a","text":"odrost to zupełny powrót tkanki do stanu wyjściowego, a naprawa to wypełnienie ubytku ziarniną i blizną"},
     {"id":"b","text":"odrost prowadzi do powstania blizny, a naprawa odtwarza pierwotną budowę i funkcję"},
     {"id":"c","text":"oba procesy zawsze kończą się rozległym bliznowaceniem narządu"},
     {"id":"d","text":"odrost dotyczy tylko tkanki łącznej, a naprawa wyłącznie nabłonka"},
     {"id":"e","text":"oba oznaczają to samo i są stosowane zamiennie"}
   ]'::jsonb,
 'a',
 $E$**Odrost (regeneratio)** to **zupełny powrót tkanki do stanu wyjściowego** pod względem budowy i funkcji – możliwy w tkankach o dużej zdolności odnowy (nabłonek jelita, fragment wątroby). **Naprawa (reparatio)** zachodzi, gdy tkanka ma małą zdolność odnowy lub jest jej pozbawiona – ubytek wypełnia młoda tkanka łączna (ziarnina), tworząc **bliznę**. Kierunek różnicy: regeneracja odtwarza, naprawa zastępuje.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-post-061', 'PAT-POST',
 'Uszkodzenia narządów miąższowych (np. wątroby w przewlekłym procesie) goją się typowo przez:',
 '[
     {"id":"a","text":"włóknienie z odkładaniem kolagenu"},
     {"id":"b","text":"pełną regenerację bez śladu"},
     {"id":"c","text":"metaplazję płaskonabłonkową"},
     {"id":"d","text":"rychłozrost pierwotny"},
     {"id":"e","text":"rozrost gruczołowy"}
   ]'::jsonb,
 'a',
 $E$Uszkodzenia narządów miąższowych goją się typowo przez **włóknienie** – odkładanie kolagenu w obrębie uszkodzenia. W przewlekłym uszkodzeniu z długotrwałą reakcją zapalną włóknienie może upośledzić czynność narządu (np. marskość wątroby). Pełna regeneracja jest możliwa tylko przy niewielkich uszkodzeniach tkanek o dużej zdolności odnowy.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-post-062', 'PAT-POST',
 'Przerost mięśniówki ściany pęcherza moczowego u starszego mężczyzny jest najczęściej wtórny do:',
 '[
     {"id":"a","text":"podpęcherzowej przeszkody w odpływie moczu wskutek rozrostu stercza"},
     {"id":"b","text":"przewlekłego zapalenia błony śluzowej pęcherza"},
     {"id":"c","text":"metaplazji gruczołowej nabłonka przejściowego"},
     {"id":"d","text":"długotrwałej stymulacji estrogenami tkanki mięśniowej"},
     {"id":"e","text":"zaniku mięśniówki z bezczynności narządu"}
   ]'::jsonb,
 'a',
 $E$Przerost mięśniówki pęcherza jest następstwem **podpęcherzowej przeszkody w odpływie moczu**, jaką stanowi **rozrośnięty gruczoł krokowy** – mięsień wypieracza pracuje przeciw oporowi i powiększa objętość swoich komórek (przerost roboczy). To klasyczny przykład przerostu wyrównawczego czynnościowego. Mechanizm łączy rozrost stercza z wtórnymi zmianami w pęcherzu.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-post-063', 'PAT-POST',
 'Wskaż zestaw obejmujący wyłącznie PRAWDZIWE stwierdzenia o metaplazji:
1. polega na zastąpieniu jednego dojrzałego nabłonka innym dojrzałym nabłonkiem
2. przykładem jest metaplazja jelitowa w błonie śluzowej żołądka
3. przykładem jest przełyk Barretta na tle choroby refluksowej
4. oznacza pojawienie się komórek niezróżnicowanych, nieprzypominających tkanki macierzystej',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 4"},
     {"id":"d","text":"1, 3, 4"},
     {"id":"e","text":"1, 4"}
   ]'::jsonb,
 'a',
 $E$Prawdziwe są stwierdzenia **1, 2 i 3**: metaplazja to zastąpienie jednego **dojrzałego** nabłonka innym dojrzałym (1), czego przykładami są metaplazja jelitowa w żołądku (2) i przełyk Barretta na tle refluksu (3). Fałszywe jest **4** – opis komórek niezróżnicowanych, nieprzypominających tkanki macierzystej, dotyczy **anaplazji**, a nie metaplazji. To pułapka różnicująca zaburzenia dojrzewania.$E$,
 NULL, NULL, 'gen-2026-1', '28');

-- PRZELICZ LICZNIK PAT-POST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-POST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
