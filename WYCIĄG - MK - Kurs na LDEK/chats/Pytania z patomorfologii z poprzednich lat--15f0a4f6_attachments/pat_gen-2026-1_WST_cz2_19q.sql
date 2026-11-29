-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-WST (Zmiany wsteczne)
-- CZĘŚĆ 2/2 — 19 nowych pytań (pat-wst-056 … pat-wst-074)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii", rozdz. III (Sonia Adamus)
--   + Sekcja zwłok / charakterystyka ogólna. Pylica (302-369), torbiel naskórkowa (579-592),
--   wielotorbielowate nerki (530-573), wady rozwojowe (1247), podział zwyrodnień, amyloidoza miejscowa.
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (20-38, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 055) → start 056.
-- DOMYKA BRAKI ROZPISKI (Ćw. III): pylica płuc (056-059), torbiel włosowa/naskórkowa (060-062),
--   wole koloidowe guzkowe (074).
-- KRÓTKIE ODPOWIEDZI (1-2 słowa) w części pytań; maksymalna różnorodność typów.
-- POLITYKA: wyjaśnienia bez liter; kombinacje → numery stwierdzeń; poprawna NIGDY najdłuższa.
-- !!! FLAGA WALIDATOR (Kasia/Laura): pat-wst-074 (wole koloidowe) — temat w rozpisce, ale POZA
--     skryptem WST; treść oparta na wiedzy podręcznikowej, prosimy o weryfikację merytoryczną.
-- Walidacja: klucz 4/3/4/4/4, brak sekwencji, poprawna nigdy najdłuższa, zero duplikatów.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-WST', 'stoma-patologia', 'Zmiany wsteczne', 2, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-wst-056', 'PAT-WST',
 'Który pył wdychany jest biologicznie aktywny i silnie stymuluje włóknienie płuc?',
 '[
     {"id":"a","text":"węglowy"},
     {"id":"b","text":"żelazowy"},
     {"id":"c","text":"krzemowy"},
     {"id":"d","text":"wapniowy"},
     {"id":"e","text":"cynowy"}
   ]'::jsonb,
 'c',
 $E$**Pył krzemowy (krzemionka)** jest biologicznie aktywny – pochłaniany przez makrofagi, prowadzi do ich rozpadu, uwolnienia enzymów i **silnej stymulacji włóknienia** z tworzeniem guzków krzemiczych. Pyły takie jak węglowy są w dużej mierze obojętne i gromadzą się bez nasilonej reakcji włóknistej (czysta pylica węglowa). To różnica decydująca o ciężkości pylicy.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-wst-057', 'PAT-WST',
 'Guzek krzemiczy w pylicy w obrazie mikroskopowym zbudowany jest z:',
 '[
     {"id":"a","text":"jednolitej masy złogów amyloidu otoczonej naciekiem limfocytarnym"},
     {"id":"b","text":"centralnej martwicy otoczonej szkliwiejącą tkanką łączną"},
     {"id":"c","text":"wyłącznie nacieku z granulocytów kwasochłonnych bez włóknienia"},
     {"id":"d","text":"dużych komórek tłuszczowych z jądrami zepchniętymi na obwód"},
     {"id":"e","text":"warstwowo ułożonego włóknika z płytkami i krwinkami białymi"}
   ]'::jsonb,
 'b',
 $E$**Guzek krzemiczy** powstaje z rozpadłych makrofagów obładowanych pyłem; ma **centralną martwicę** otoczoną **szkliwiejącą (hialinizującą) tkanką łączną**, układającą się koncentrycznie. Towarzyszy temu pogrubienie przegród międzypęcherzykowych ze złogami pyłu i rozplemem tkanki łącznej. Guzki te są morfologicznym wykładnikiem postępującego włóknienia płuc w pylicy krzemowej.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-wst-058', 'PAT-WST',
 'Zespół Caplana to:',
 '[
     {"id":"a","text":"współistnienie pylicy płuc z reumatoidalnym zapaleniem stawów i czynnikiem reumatoidalnym"},
     {"id":"b","text":"wrodzony niedobór α1-antytrypsyny z rozedmą u podstawy płuc"},
     {"id":"c","text":"odkładanie amyloidu w sercu u osób w podeszłym wieku"},
     {"id":"d","text":"zwłóknienie płuc po długotrwałej dializoterapii nerkozastępczej"},
     {"id":"e","text":"martwica tkanki tłuszczowej w przebiegu zapalenia trzustki"}
   ]'::jsonb,
 'a',
 $E$**Zespół Caplana** to współistnienie **pylicy** (zwykle węglowej) z **reumatoidalnym zapaleniem stawów** i obecnością czynnika reumatoidalnego we krwi; w RTG płuc widoczne są okrągłe zacienienia do 5 cm. Łączy więc chorobę zawodową płuc z chorobą autoimmunologiczną. Pozostałe opisy dotyczą innych jednostek (niedobór α1-antytrypsyny, amyloidoza starcza, amyloidoza dializacyjna, martwica Balsera).$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-wst-059', 'PAT-WST',
 'Czarno-białe wybarwienie miąższu płuc w pylicy węglowo-krzemowej wynika z:',
 '[
     {"id":"a","text":"złogów amyloidu i hemosyderyny"},
     {"id":"b","text":"nagromadzenia pyłu węglowego i zwłóknień"},
     {"id":"c","text":"martwicy serowatej i zwapnień"},
     {"id":"d","text":"stłuszczenia i zastoju żylnego"},
     {"id":"e","text":"wynaczynionej krwi i włóknika"}
   ]'::jsonb,
 'b',
 $E$Makroskopowo płuca w pylicy są szarobiałe z konglomeratami guzków krzemiczych oraz **ogniskowo czarno-białe** – czerń pochodzi z **nagromadzonego pyłu węglowego**, a biel z towarzyszących **zwłóknień**. W miąższu i podopłucnowo widoczne są liczne ogniska włóknienia. Obraz ten odzwierciedla skojarzenie biernego gromadzenia pyłu węglowego z aktywnym, krzemozależnym włóknieniem.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-wst-060', 'PAT-WST',
 'Torbiel naskórkowa (cystis epidermalis) powstaje najczęściej w wyniku:',
 '[
     {"id":"a","text":"odkładania amyloidu w skórze właściwej"},
     {"id":"b","text":"przewlekłego zastoju chłonki w tkance podskórnej"},
     {"id":"c","text":"metaplazji nabłonka gruczołów potowych"},
     {"id":"d","text":"zamknięcia mieszków włosowych lub inkluzji naskórka"},
     {"id":"e","text":"rozplemu naczyń włosowatych skóry"}
   ]'::jsonb,
 'd',
 $E$**Torbiel naskórkowa** powstaje wskutek **zamknięcia mieszków włosowych** lub jako torbiel inkluzyjna z naskórka. Jej ścianę tworzy nabłonek wielowarstwowy płaski, a światło wypełniają masy keratynowe. Klinicznie to przesuwalny guzek pod skórą (twarz, szyja, tułów). Pokrewny **kaszak (atheroma)** powstaje natomiast przez zamknięcie ujścia gruczołów łojowych.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-wst-061', 'PAT-WST',
 'Kaszak (atheroma) powstaje w wyniku zamknięcia ujścia:',
 '[
     {"id":"a","text":"gruczołów łojowych"},
     {"id":"b","text":"gruczołów potowych"},
     {"id":"c","text":"przewodów ślinowych"},
     {"id":"d","text":"naczyń chłonnych"},
     {"id":"e","text":"mieszków włosowych"}
   ]'::jsonb,
 'a',
 $E$**Kaszak (atheroma)** powstaje przez zamknięcie ujścia **gruczołów łojowych**, co prowadzi do gromadzenia kremowej, łojowej treści w zamkniętej jamie. Należy odróżnić go od torbieli naskórkowej, która powstaje wskutek zamknięcia mieszków włosowych lub inkluzji naskórka. Oba tworzą przesuwalne guzki podskórne o podobnym wyglądzie klinicznym.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-wst-062', 'PAT-WST',
 'Pozaskórna lokalizacja torbieli naskórkowej jest zaburzeniem rozwojowym powstającym:',
 '[
     {"id":"a","text":"dopiero w okresie dojrzewania płciowego"},
     {"id":"b","text":"w życiu zarodkowym, między 4. a 8. tygodniem, z zaburzeń rozwoju ektodermy"},
     {"id":"c","text":"w wyniku przewlekłego drażnienia mechanicznego w wieku dorosłym"},
     {"id":"d","text":"w przebiegu przewlekłego procesu zapalnego błon śluzowych"},
     {"id":"e","text":"po urazie z wszczepieniem fragmentów nabłonka w głąb tkanek"}
   ]'::jsonb,
 'b',
 $E$Pozaskórna lokalizacja torbieli naskórkowej jest **rzadkim zaburzeniem rozwojowym** – powstaje **w życiu zarodkowym, między 4. a 8. tygodniem**, na skutek zaburzeń rozwoju **ektodermy**. Tłumaczy to obecność torbieli wyścielonych nabłonkiem skóry w nietypowych, głębokich lokalizacjach. Postać skórna jest natomiast nabyta i wynika z zamknięcia mieszków włosowych.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-wst-063', 'PAT-WST',
 'Które stwierdzenia o zwyrodnieniu wielotorbielowatym nerek są PRAWDZIWE?
1. nerki są znacznie powiększone
2. obraz kory i rdzenia jest zatarty przez liczne torbiele
3. torbiele wyściela nabłonek sześcienny lub płaski
4. typowo towarzyszą torbiele wątroby i tętniaki wewnątrzczaszkowe',
 '[
     {"id":"a","text":"tylko 1 i 3"},
     {"id":"b","text":"tylko 2 i 4"},
     {"id":"c","text":"wszystkie cztery"},
     {"id":"d","text":"tylko 1, 2 i 3"},
     {"id":"e","text":"tylko 3 i 4"}
   ]'::jsonb,
 'c',
 $E$Prawdziwe są **wszystkie cztery** stwierdzenia. W zwyrodnieniu wielotorbielowatym nerki są znacznie powiększone (1), a kora i rdzeń zatarte przez liczne torbiele wypełnione płynem (2). Torbiele wyściela nabłonek sześcienny lub płaski (3), a chorobie często towarzyszą torbiele wątroby i trzustki oraz tętniaki wewnątrzczaszkowe (4) – te ostatnie wymagają poszerzenia diagnostyki. Pomiędzy torbielami widać stwardnienie, zanik kanalików i włóknienie śródmiąższowe.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-wst-064', 'PAT-WST',
 'Torbiele w zwyrodnieniu wielotorbielowatym nerek wyściela nabłonek:',
 '[
     {"id":"a","text":"wielowarstwowy płaski rogowaciejący"},
     {"id":"b","text":"przejściowy wielowarstwowy (urotelium)"},
     {"id":"c","text":"gruczołowy walcowaty z rąbkiem szczoteczkowym"},
     {"id":"d","text":"sześcienny lub płaski"},
     {"id":"e","text":"migawkowy wielorzędowy"}
   ]'::jsonb,
 'd',
 $E$Torbiele w zwyrodnieniu wielotorbielowatym nerek są wyścielone **nabłonkiem sześciennym lub płaskim**, co odpowiada spłaszczeniu nabłonka kanalikowego pod wpływem ciśnienia płynu. Pozostałe typy nabłonków są charakterystyczne dla innych lokalizacji (skóra, drogi moczowe, jelito, drogi oddechowe). Obecność wyściółki nabłonkowej czyni te struktury torbielami prawdziwymi.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-wst-065', 'PAT-WST',
 'Większość dużych wad rozwojowych powstaje głównie:',
 '[
     {"id":"a","text":"w pierwszych 8 tygodniach życia płodowego"},
     {"id":"b","text":"dopiero w III trymestrze ciąży"},
     {"id":"c","text":"w trakcie samego porodu"},
     {"id":"d","text":"w pierwszym roku życia dziecka"},
     {"id":"e","text":"w okresie dojrzewania"}
   ]'::jsonb,
 'a',
 $E$Wady rozwojowe powstają głównie **w pierwszych 8 tygodniach życia płodowego** – to okres najintensywniejszej organogenezy, gdy narządy są najbardziej wrażliwe na czynniki genetyczne i środowiskowe. Ok. 3% noworodków wykazuje duże wady, odpowiedzialne za około 25% zgonów okołoporodowych. Są to defekty strukturalne obecne od urodzenia.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-wst-066', 'PAT-WST',
 'Całkowity brak narządu wraz z brakiem jego zawiązka to:',
 '[
     {"id":"a","text":"hypoplazja"},
     {"id":"b","text":"agenezja"},
     {"id":"c","text":"atrofia"},
     {"id":"d","text":"aplazja"},
     {"id":"e","text":"dysplazja"}
   ]'::jsonb,
 'b',
 $E$**Agenezja** oznacza całkowity brak narządu wraz z brakiem jego zawiązka – narząd „nie osiąga celu” już na etapie zawiązywania. **Aplazja** to obecność zawiązka bez wykształcenia właściwego narządu, a **hypoplazja** – niedorozwój narządu do zbyt małych rozmiarów. Wszystkie należą do zaburzeń rozwojowych typu „nieosiągnięcie celu”, w odróżnieniu od zaniku (atrofii), który dotyczy narządu już prawidłowo rozwiniętego.$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-wst-067', 'PAT-WST',
 'Efekt politropowy w powstawaniu wad rozwojowych oznacza, że:',
 '[
     {"id":"a","text":"jedno pierwotne zaburzenie wyzwala kaskadę kolejnych następstw"},
     {"id":"b","text":"czynnik sprawczy oddziałuje na kilka narządów będących jednocześnie w krytycznych punktach rozwoju"},
     {"id":"c","text":"wada dotyczy zawsze tylko jednego, pojedynczego narządu"},
     {"id":"d","text":"wada ujawnia się dopiero w wieku dorosłym pacjenta"},
     {"id":"e","text":"czynnik działa wyłącznie po zakończeniu organogenezy"}
   ]'::jsonb,
 'e',
 $E$**Efekt politropowy** polega na tym, że **czynnik sprawczy oddziałuje równocześnie na kilka narządów**, które w danym momencie znajdują się w krytycznych punktach rozwoju – stąd mnogie, niezależne wady. Różni się od **efektu monotypowego**, w którym pojedyncze pierwotne zaburzenie wyzwala kaskadę kolejnych następstw. Rozróżnienie to pomaga zrozumieć, czemu jeden czynnik teratogenny daje różne zespoły wad.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-wst-068', 'PAT-WST',
 'Zaznacz zestaw odpowiadający PRAWIDŁOWEMU podziałowi zwyrodnień według gromadzącej się substancji:
1. tłuszczowe
2. węglowodanowe
3. białkowe
4. wodne
5. mineralne',
 '[
     {"id":"a","text":"tylko 1, 2 i 5"},
     {"id":"b","text":"tylko 3, 4 i 5"},
     {"id":"c","text":"wszystkie pięć"},
     {"id":"d","text":"tylko 1, 3 i 4"},
     {"id":"e","text":"tylko 2 i 5"}
   ]'::jsonb,
 'c',
 $E$Zwyrodnienia dzieli się według gromadzącej się substancji na **tłuszczowe, węglowodanowe, białkowe, wodne i mineralne** – prawidłowe są więc wszystkie pięć kategorii. Zwyrodnienie to stan, w którym w komórkach lub macierzy pojawiają się substancje fizjologicznie tam nieobecne bądź dochodzi do nieprawidłowego składu chemicznego tkanki. Klasyfikacja ta porządkuje różne procesy spichrzania i odkładania.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-wst-069', 'PAT-WST',
 'Martwica woskowa stanowi szczególną postać martwicy:',
 '[
     {"id":"a","text":"rozpływnej"},
     {"id":"b","text":"galaretowatej"},
     {"id":"c","text":"krwotocznej"},
     {"id":"d","text":"skrzepowej"},
     {"id":"e","text":"zgorzelinowej"}
   ]'::jsonb,
 'd',
 $E$**Martwica woskowa** to – obok serowatej i enzymatycznej tkanki tłuszczowej Balsera – szczególna postać martwicy **skrzepowej (denaturacyjnej)**. Powstaje przy przewadze denaturacji białek nad ich rozpuszczaniem. Martwica rozpływna jest jej przeciwieństwem (przewaga autolizy i heterolizy), typowym dla zawału mózgu i zmian ropnych.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-wst-070', 'PAT-WST',
 'W skrobiawicy wątroby złogi amyloidu odkładają się najpierw w:',
 '[
     {"id":"a","text":"przestrzeniach Dissego, prowadząc do ucisku i atrofii hepatocytów"},
     {"id":"b","text":"świetle przewodów żółciowych wewnątrzwątrobowych"},
     {"id":"c","text":"jądrach komórkowych hepatocytów strefy środkowej"},
     {"id":"d","text":"wyłącznie w torebce łącznotkankowej narządu"},
     {"id":"e","text":"świetle żył środkowych zrazików wątrobowych"}
   ]'::jsonb,
 'a',
 $E$W skrobiawicy wątroby złogi amyloidu zajmują najpierw **przestrzenie Dissego** (między hepatocytami a śródbłonkiem zatok), co przez ucisk prowadzi do **atrofii hepatocytów**. Następnie obejmują śródbłonek naczyń i przestrzenie wrotne. Makroskopowo narząd jest powiększony o masie większej niż objętość, na przekroju szary, woskowy i suchy. To tłumaczy stopniowe upośledzenie czynności wątroby w zaawansowanej skrobiawicy.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-wst-071', 'PAT-WST',
 'Amyloidoza miejscowa (narządowa) typowo tworzy pojedynczy guz amyloidowy m.in. w:',
 '[
     {"id":"a","text":"kłębuszkach obu nerek jednocześnie"},
     {"id":"b","text":"szpiku kostnym kości długich"},
     {"id":"c","text":"języku, tarczycy, płucu lub oczodole"},
     {"id":"d","text":"ścianie wszystkich dużych tętnic"},
     {"id":"e","text":"obrębie mięśnia sercowego osób starszych"}
   ]'::jsonb,
 'e',
 $E$**Amyloidoza miejscowa (narządowa)** tworzy **pojedynczy guz amyloidowy** w lokalizacji ponadprzeponowej – m.in. w **języku, tarczycy, płucu, oczodole** czy ścianie klatki piersiowej. Lokalizacja w języku ma znaczenie w praktyce stomatologicznej (makroglosja amyloidowa). Różni się to od amyloidozy wtórnej (nerki), starczej (serce) czy dializacyjnej (układ kostno-stawowy), które dają rozsiane, a nie guzowate złogi.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-wst-072', 'PAT-WST',
 'Stłuszczenie wątroby może być w obrębie zrazika zlokalizowane jako:',
 '[
     {"id":"a","text":"okołocentralne, okołowrotne lub rozsiane"},
     {"id":"b","text":"wyłącznie ściśle okołonaczyniowe"},
     {"id":"c","text":"jedynie podtorebkowe i brzeżne"},
     {"id":"d","text":"tylko w obrębie przewodów żółciowych"},
     {"id":"e","text":"wyłącznie wewnątrzjądrowe hepatocytów"}
   ]'::jsonb,
 'c',
 $E$Stłuszczenie wątroby może być zlokalizowane **okołocentralnie, okołowrotnie lub rozsiane (strefowe, ogniskowe)** – rozmieszczenie zależy od etiologii i lokalnych warunków metabolicznych oraz utlenowania. Ma znaczenie kliniczne, gdy obejmuje ponad połowę narządu. W obrazie makroskopowym wątroba jest wówczas powiększona i żółtawa, z zatarciem budowy zrazikowej.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-wst-073', 'PAT-WST',
 'Rozedma zastępcza (kompensacyjna) płuca to:',
 '[
     {"id":"a","text":"rozdęcie zdrowego miąższu w odpowiedzi na utratę części narządu, np. po usunięciu płata"},
     {"id":"b","text":"rozerwanie ścian pęcherzyków przy wtłoczeniu powietrza pod wysokim ciśnieniem"},
     {"id":"c","text":"samoistna obturacyjna rozedma górnych płatów u palaczy tytoniu"},
     {"id":"d","text":"rozdęcie miąższu za zwężeniem oskrzela przez guz lub ciało obce"},
     {"id":"e","text":"zanik prosty płuca związany z wiekiem podeszłym"}
   ]'::jsonb,
 'a',
 $E$**Rozedma zastępcza (kompensacyjna)** to zmiana **adaptacyjna zdrowego płuca**, które rozdyma się w odpowiedzi na **utratę struktury narządu** – np. po usunięciu płata lub całego płuca. Różni się od rozedmy śródmiąższowej (wtłoczenie powietrza pod ciśnieniem), starczej (zanik prosty), pierwotnej obturacyjnej (palacze) czy zatorowej (uwięzienie powietrza za przeszkodą). Jest mechanizmem wyrównawczym, nie pierwotnie destrukcyjnym.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-wst-074', 'PAT-WST',
 'Wole koloidowe guzkowe (struma colloides nodosa) charakteryzuje się przede wszystkim:',
 '[
     {"id":"a","text":"naciekiem limfocytarnym niszczącym pęcherzyki tarczycy"},
     {"id":"b","text":"nagromadzeniem koloidu w nierównomiernie powiększonych pęcherzykach tarczycy"},
     {"id":"c","text":"rozsianym utkaniem raka brodawkowatego tarczycy"},
     {"id":"d","text":"ziarniniakami z komórek olbrzymich wokół koloidu"},
     {"id":"e","text":"rozległą martwicą serowatą miąższu tarczycy"}
   ]'::jsonb,
 'b',
 $E$**Wole koloidowe guzkowe** cechuje **nagromadzenie koloidu** w nierównomiernie powiększonych pęcherzykach tarczycy, z wytworzeniem guzków o różnej wielkości; pęcherzyki są rozdęte, a nabłonek spłaszczony. Stan ten zwykle przebiega bez nadczynności (eutyreoza) i wiąże się m.in. z niedoborem jodu. Naciek limfocytarny jest typowy dla zapalenia Hashimoto, a martwica serowata czy ziarniniaki – dla zmian zapalnych swoistych.$E$,
 NULL, NULL, 'gen-2026-1', '38');

-- PRZELICZ LICZNIK PAT-WST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-WST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
