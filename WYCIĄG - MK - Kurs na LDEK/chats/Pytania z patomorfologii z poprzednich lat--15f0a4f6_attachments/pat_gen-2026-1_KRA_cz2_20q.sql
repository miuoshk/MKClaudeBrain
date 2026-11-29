-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-KRA (Zaburzenia w krążeniu)
-- CZĘŚĆ 2/2 — 20 nowych pytań (pat-kra-072 … pat-kra-091)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii" (red. Drozdzowska, Ziora),
--                      rozdz. II "Zaburzenia w krążeniu" (Drozdzowska, Kiczmer).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (21-40, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 071) → start 072, brak kolizji.
-- POLITYKA: wyjaśnienia BEZ odwołań do liter opcji. W pytaniach kombinacyjnych
--   wyjaśnienia odwołują się do NUMERÓW stwierdzeń 1-6 (stałe w treści, nie tasowane).
-- ZRÓŻNICOWANE TYPY: dokończ zdanie, pytanie wprost, negatywne (NIE należy),
--   kombinacje cyfr (1,3,5), combo-treściowe, "wszystkie wymienione"/"żadne".
-- Dystraktory celowo zróżnicowanej długości (część krótkie hasła, jak u katedry).
-- Walidacja: 20 pyt, 5 opcji/pyt, klucz A-E = 4/4/4/4/4, zero duplikatów z bazą KRA (51) i cz.1 (20).
-- ============================================================

-- 1) TOPIK (istnieje; ON CONFLICT odświeża metadane, NIE rusza is_active)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-KRA', 'stoma-patologia', 'Zaburzenia w krążeniu', 1, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- 2) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-kra-072', 'PAT-KRA',
 'Do przyczyn wstrząsu hipowolemicznego NIE należy:',
 '[
     {"id":"a","text":"reakcja anafilaktyczna na podany lek"},
     {"id":"b","text":"masywny krwotok pourazowy"},
     {"id":"c","text":"rozległe oparzenia z utratą osocza"},
     {"id":"d","text":"ciężkie odwodnienie organizmu"},
     {"id":"e","text":"krwotok z żylaków przełyku"}
   ]'::jsonb,
 'a',
 $E$**Wstrząs hipowolemiczny** wynika z bezwzględnego spadku objętości krwi: utraty krwi (krwotok pourazowy, z żylaków), osocza (oparzenia) lub wody (odwodnienie). **Reakcja anafilaktyczna** wywołuje wstrząs **normowolemiczny** – objętość krwi jest zachowana, ale gwałtownie rośnie pojemność łożyska naczyniowego (rozszerzenie naczyń). To właśnie odróżnia oba mechanizmy.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-kra-073', 'PAT-KRA',
 'Który z wymienionych typów wstrząsu zalicza się do normowolemicznych?',
 '[
     {"id":"a","text":"pokrwotoczny"},
     {"id":"b","text":"septyczny"},
     {"id":"c","text":"oparzeniowy"},
     {"id":"d","text":"odwodnieniowy"},
     {"id":"e","text":"hipowolemiczny pourazowy"}
   ]'::jsonb,
 'b',
 $E$Wstrząs **septyczny** należy do **normowolemicznych** – objętość krwi jest prawidłowa, lecz dochodzi do uogólnionego rozszerzenia naczyń i wzrostu przepuszczalności pod wpływem mediatorów zakażenia. Do normowolemicznych zalicza się także wstrząs anafilaktyczny, neurogenny oraz towarzyszący martwicy krwotocznej trzustki. Pozostałe wymienione typy to warianty hipowolemiczne (utrata krwi, osocza lub wody).$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-kra-074', 'PAT-KRA',
 'Istotą wstrząsu, niezależnie od jego typu, jest:',
 '[
     {"id":"a","text":"nagłe zamknięcie światła tętnicy przez materiał zatorowy"},
     {"id":"b","text":"miejscowe gromadzenie hemosyderyny po wynaczynieniu krwi"},
     {"id":"c","text":"dysproporcja między objętością krwi a pojemnością łożyska naczyniowego"},
     {"id":"d","text":"przewlekłe utrudnienie odpływu krwi żylnej z narządu"},
     {"id":"e","text":"odcinkowe poszerzenie ściany tętnicy wrodzone lub nabyte"}
   ]'::jsonb,
 'c',
 $E$**Wstrząs** to zespół zaburzeń ogólnoustrojowych wynikających z **dysproporcji pomiędzy ilością krążącej krwi a pojemnością łożyska naczyniowego**, prowadzącej do niedostatecznej perfuzji tkanek. Dysproporcja ta może powstać przez spadek objętości krwi (hipowolemiczny), rozszerzenie naczyń (normowolemiczny) albo niewydolność pompy sercowej (kardiogenny). Skutkiem jest niedotlenienie narządów i ich uszkodzenie.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-kra-075', 'PAT-KRA',
 'Morfologicznym wykładnikiem wstrząsu w płucu („płuco wstrząsowe”) jest:',
 '[
     {"id":"a","text":"rozedma pęcherzykowa"},
     {"id":"b","text":"płatowe zapalenie włóknikowe"},
     {"id":"c","text":"przewlekłe nadciśnienie płucne"},
     {"id":"d","text":"rozlane uszkodzenie pęcherzyków z błonami szklistymi"},
     {"id":"e","text":"ziarniniaki nieserowaciejące"}
   ]'::jsonb,
 'd',
 $E$„Płuco wstrząsowe” odpowiada **rozlanemu uszkodzeniu pęcherzyków (DAD)** z tworzeniem **błon szklistych** wyściełających ściany pęcherzyków – to morfologiczne podłoże zespołu ostrej niewydolności oddechowej. Analogicznie w nerce wstrząsowej dochodzi do ostrej martwicy cewek. Zmiany te wynikają z głębokiego niedotlenienia tkanek w przebiegu hipoperfuzji.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-kra-076', 'PAT-KRA',
 'Zespół rozsianego wykrzepiania wewnątrznaczyniowego (DIC) charakteryzuje:',
 '[
     {"id":"a","text":"wyłącznie nadmierna skłonność do zakrzepów, bez ryzyka krwawień"},
     {"id":"b","text":"izolowany niedobór płytek bez aktywacji krzepnięcia"},
     {"id":"c","text":"miejscowy zakrzep przyścienny na blaszce miażdżycowej"},
     {"id":"d","text":"odcinkowe poszerzenie aorty z rozwarstwieniem jej ściany"},
     {"id":"e","text":"rozsiane mikrozakrzepy z wtórnym zużyciem czynników krzepnięcia i skazą krwotoczną"}
   ]'::jsonb,
 'e',
 $E$**DIC** to paradoksalne współwystępowanie **rozsianych mikrozakrzepów** w drobnych naczyniach oraz **skazy krwotocznej** – masywna aktywacja krzepnięcia **zużywa** płytki i osoczowe czynniki krzepnięcia (koagulopatia ze zużycia), przez co organizm jednocześnie zakrzepia i krwawi. Towarzyszy ciężkim stanom: sepsie, powikłaniom położniczym, rozległym urazom, nowotworom. To stan bezpośredniego zagrożenia życia.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-kra-077', 'PAT-KRA',
 'Wybroczyny (petechiae) to:',
 '[
     {"id":"a","text":"drobne, punkcikowate krwawienia śródskórne lub śluzówkowe"},
     {"id":"b","text":"rozległe, płaskie podbiegnięcia krwawe (sińce)"},
     {"id":"c","text":"nagromadzenie krwi w jamie ciała"},
     {"id":"d","text":"ucieczka krwi w pełnym składzie na zewnątrz ciała"},
     {"id":"e","text":"brunatne złogi żelaza w makrofagach"}
   ]'::jsonb,
 'a',
 $E$**Wybroczyny (petechiae)** to **drobne, punkcikowate** wynaczynienia w skórze lub błonach śluzowych, typowe dla małopłytkowości i uszkodzenia drobnych naczyń. Większe, płaskie podbiegnięcia to sińce (ecchymoses), a nagromadzenie krwi w jamie ciała to krwiak. Wielkość wynaczynienia jest klinicznym wskaźnikiem rodzaju zaburzenia hemostazy.$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-kra-078', 'PAT-KRA',
 'Smoliste stolce (melaena) świadczą najczęściej o:',
 '[
     {"id":"a","text":"krwawieniu z końcowego odcinka jelita grubego"},
     {"id":"b","text":"krwawieniu z górnego odcinka przewodu pokarmowego"},
     {"id":"c","text":"krwawieniu z dróg moczowych"},
     {"id":"d","text":"krwawieniu z dolnych dróg oddechowych"},
     {"id":"e","text":"krwawieniu z dróg rodnych"}
   ]'::jsonb,
 'b',
 $E$**Melaena** (czarne, smoliste stolce) wskazuje na krwawienie z **górnego odcinka przewodu pokarmowego** (przełyk, żołądek, dwunastnica) – ciemna barwa wynika z przemiany hemoglobiny w hematynę pod wpływem kwasu solnego i enzymów. Jasnoczerwona krew w stolcu sugeruje krwawienie z odcinka dolnego. Klasyczną przyczyną melaeny jest krwawiący wrzód trawienny.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-kra-079', 'PAT-KRA',
 'Krwioplucie (haemoptoe) to wykrztuszanie krwi pochodzącej z:',
 '[
     {"id":"a","text":"żołądka i dwunastnicy"},
     {"id":"b","text":"jamy nosowej i zatok"},
     {"id":"c","text":"dolnych dróg oddechowych"},
     {"id":"d","text":"przełyku i wpustu żołądka"},
     {"id":"e","text":"jamy ustnej i dziąseł"}
   ]'::jsonb,
 'c',
 $E$**Krwioplucie (haemoptoe)** to odkrztuszanie krwi pochodzącej z **dolnych dróg oddechowych** (oskrzela, płuca) – krew jest zwykle jasna, pienista, wykrztuszana z kaszlem. Należy ją odróżnić od krwawych wymiotów (haematemesis) z przewodu pokarmowego oraz krwawienia z nosa (epistaxis). Częste przyczyny to gruźlica, rak płuca i zatorowość płucna.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-kra-080', 'PAT-KRA',
 'Krwotok z nadżarcia powstaje, gdy:',
 '[
     {"id":"a","text":"chorobowo zmieniona ściana naczynia (tętniak, żylak) pęka pod ciśnieniem"},
     {"id":"b","text":"dochodzi do mechanicznego przerwania ciągłości powłok ciała"},
     {"id":"c","text":"krew przenika przez naczynia włosowate w warunkach niedotlenienia"},
     {"id":"d","text":"prawidłową ścianę naczynia uszkadza sąsiadujący proces nowotworowy lub wrzodziejący"},
     {"id":"e","text":"materiał zatorowy zamyka światło tętnicy doprowadzającej krew"}
   ]'::jsonb,
 'd',
 $E$**Krwotok z nadżarcia** zachodzi, gdy **ściana naczynia jest prawidłowa**, ale niszczy ją toczący się w sąsiedztwie proces – **nowotworowy lub zapalno-wrzodziejący** (np. choroba wrzodowa żołądka i dwunastnicy nadżerająca naczynie). Różni się to od krwotoku z **pęknięcia** (ściana już chorobowo zmieniona, np. tętniak) i krwotoku z **przenikania** (na poziomie naczyń włosowatych w niedotlenieniu). Mechanizm nadżarcia tłumaczy groźne krwawienia w chorobie wrzodowej i nowotworach.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-kra-081', 'PAT-KRA',
 'Zaznacz zestaw zawierający wyłącznie PRAWDZIWE stwierdzenia o wstrząsie:
1. wstrząs pokrwotoczny należy do hipowolemicznych
2. wstrząs septyczny jest normowolemiczny
3. wstrząs kardiogenny występuje m.in. w zawale mięśnia sercowego
4. wstrząs anafilaktyczny jest typem hipowolemicznym
5. istotą wstrząsu jest dysproporcja między objętością krwi a pojemnością łożyska',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"2, 3, 4"},
     {"id":"c","text":"1, 4, 5"},
     {"id":"d","text":"2, 4, 5"},
     {"id":"e","text":"1, 2, 3, 5"}
   ]'::jsonb,
 'e',
 $E$Prawdziwe są stwierdzenia **1, 2, 3 i 5**. Wstrząs pokrwotoczny to wariant hipowolemiczny (1), septyczny – normowolemiczny (2), kardiogenny występuje m.in. w zawale serca (3), a istotą każdego wstrząsu jest dysproporcja między objętością krwi a pojemnością łożyska (5). Fałszywe jest stwierdzenie **4** – wstrząs anafilaktyczny jest **normowolemiczny**, nie hipowolemiczny, bo objętość krwi jest zachowana, a rozszerza się łożysko naczyniowe.$E$,
 NULL, NULL, 'gen-2026-1', '30'),

('pat-kra-082', 'PAT-KRA',
 'Zaznacz zestaw zawierający wyłącznie PRAWDZIWE stwierdzenia o zatorach:
1. najczęstszym materiałem zatorowym są zakrzepy
2. zator tłuszczowy powstaje typowo po złamaniach dużych kości
3. zatorowość płucna pochodzi najczęściej z zakrzepów żył kończyn dolnych
4. zator skrzyżowany wymaga szczelnej, prawidłowej przegrody serca
5. zator wsteczny przemieszcza się zgodnie z prądem krwi',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"1, 2, 4"},
     {"id":"c","text":"2, 3, 5"},
     {"id":"d","text":"1, 4, 5"},
     {"id":"e","text":"3, 4, 5"}
   ]'::jsonb,
 'a',
 $E$Prawdziwe są stwierdzenia **1, 2 i 3**: zakrzepy są najczęstszym materiałem zatorowym, zator tłuszczowy wiąże się ze złamaniami dużych kości, a zatorowość płucna pochodzi głównie z zakrzepów żył kończyn dolnych. Fałszywe jest **4** – zator skrzyżowany (paradoksalny) wymaga **ubytku** w przegrodzie (a nie jej szczelności), oraz **5** – zator wsteczny biegnie **przeciwnie** do prądu krwi.$E$,
 NULL, NULL, 'gen-2026-1', '31'),

('pat-kra-083', 'PAT-KRA',
 'Najczęstszym powikłaniem zawału mięśnia sercowego są:',
 '[
     {"id":"a","text":"pęknięcie wolnej ściany serca"},
     {"id":"b","text":"zaburzenia rytmu serca"},
     {"id":"c","text":"tętniak pozawałowy"},
     {"id":"d","text":"zespół Dresslera"},
     {"id":"e","text":"zakrzepica przyścienna"}
   ]'::jsonb,
 'b',
 $E$Najczęstszym powikłaniem świeżego zawału serca są **zaburzenia rytmu** (do 75–95% chorych) – wynikają z niestabilności elektrycznej niedokrwionego i martwiczego mięśnia. Pozostałe powikłania (ostra niewydolność lewokomorowa z obrzękiem płuc, zakrzepica przyścienna, wstrząs kardiogenny, pęknięcie ściany z tamponadą, tętniak pozawałowy, zespół Dresslera) są rzadsze. Arytmie odpowiadają za większość wczesnych zgonów.$E$,
 NULL, NULL, 'gen-2026-1', '32'),

('pat-kra-084', 'PAT-KRA',
 'Pęknięcie wolnej ściany serca w obszarze świeżego zawału prowadzi bezpośrednio do:',
 '[
     {"id":"a","text":"obrzęku płuc"},
     {"id":"b","text":"zatorowości płucnej"},
     {"id":"c","text":"tamponady serca"},
     {"id":"d","text":"przerostu lewej komory"},
     {"id":"e","text":"zespołu Dresslera"}
   ]'::jsonb,
 'c',
 $E$Pęknięcie martwiczej ściany serca powoduje wynaczynienie krwi do worka osierdziowego i **tamponadę serca** – nagłe uciśnięcie serca uniemożliwia jego napełnianie, prowadząc do zatrzymania krążenia i zgonu. Powikłanie to dotyczy ok. 4–8% zawałów i jest następstwem osłabienia ściany przez martwicę. Najwyższe ryzyko przypada na pierwsze dni po zawale, gdy trwa uprzątanie martwicy.$E$,
 NULL, NULL, 'gen-2026-1', '33'),

('pat-kra-085', 'PAT-KRA',
 'Makrofagi rozpoczynające uprzątanie martwicy (początek organizacji zawału) pojawiają się w mięśniu sercowym typowo:',
 '[
     {"id":"a","text":"w 1. godzinie"},
     {"id":"b","text":"w 1.–6. godzinie"},
     {"id":"c","text":"w 12.–24. godzinie"},
     {"id":"d","text":"w 4.–7. dobie"},
     {"id":"e","text":"dopiero w 7. tygodniu"}
   ]'::jsonb,
 'd',
 $E$Ewolucja zawału serca przebiega w czasie: do 1. godziny zmiany są odwracalne, w 1.–6. godzinie widać falisty przebieg i utratę prążkowania kardiomiocytów, w 12.–24. godzinie pojawiają się **neutrofile**, a w **4.–7. dobie wkraczają makrofagi** rozpoczynające organizację. Następnie powstaje tkanka ziarninowa, a po kilku tygodniach – blizna pozawałowa. Znajomość tej osi czasu pozwala datować zawał w badaniu histopatologicznym.$E$,
 NULL, NULL, 'gen-2026-1', '34'),

('pat-kra-086', 'PAT-KRA',
 'Najczęstsza lokalizacja zawału mięśnia sercowego (40–50% przypadków) odpowiada obszarowi zaopatrywanemu przez:',
 '[
     {"id":"a","text":"prawą tętnicę wieńcową"},
     {"id":"b","text":"gałąź okalającą lewej tętnicy wieńcowej"},
     {"id":"c","text":"tętnicę zatokowo-przedsionkową"},
     {"id":"d","text":"tylną tętnicę zstępującą"},
     {"id":"e","text":"gałąź międzykomorową przednią (zstępującą przednią lewą)"}
   ]'::jsonb,
 'e',
 $E$Najczęściej (40–50%) zawał obejmuje obszar **gałęzi międzykomorowej przedniej (LAD)** – ścianę przednią i koniuszek lewej komory. Prawa tętnica wieńcowa odpowiada za ok. 30–40% zawałów (ściana tylna, tylna część przegrody), a gałąź okalająca za 15–20% (ściana boczna). Zawały lokalizują się prawie zawsze w **lewej komorze**. Dominacja LAD wynika z dużego obszaru unaczynienia i częstej w niej miażdżycy.$E$,
 NULL, NULL, 'gen-2026-1', '35'),

('pat-kra-087', 'PAT-KRA',
 'Które stwierdzenie o tętniaku pozawałowym serca jest prawdziwe?',
 '[
     {"id":"a","text":"jest źródłem materiału zatorowego i może pęknąć, powodując tamponadę"},
     {"id":"b","text":"goi się samoistnie bez żadnych następstw klinicznych"},
     {"id":"c","text":"powstaje wyłącznie u dzieci z wrodzonymi wadami serca"},
     {"id":"d","text":"jest wczesnym powikłaniem pojawiającym się w pierwszej godzinie zawału"},
     {"id":"e","text":"dotyczy wyłącznie prawego przedsionka serca"}
   ]'::jsonb,
 'a',
 $E$**Tętniak pozawałowy** to **późne** powikłanie zawału – w miejscu blizny ściana serca uwypukla się, tworząc zastoiskowy worek. Jest **źródłem materiału zatorowego** (zalegająca krew sprzyja zakrzepom przyściennym) i **może pęknąć**, prowadząc do tamponady i zgonu. Powstaje w bliźnie lewej komory u dorosłych, nie jest wadą wrodzoną ani powikłaniem wczesnym.$E$,
 NULL, NULL, 'gen-2026-1', '36'),

('pat-kra-088', 'PAT-KRA',
 'Masywna zatorowość płucna prowadzi bezpośrednio do:',
 '[
     {"id":"a","text":"przerostu i przeciążenia lewej komory"},
     {"id":"b","text":"nagłego przeciążenia i rozdęcia prawej komory (ostre serce płucne)"},
     {"id":"c","text":"przewlekłego zastoju żylnego w wątrobie"},
     {"id":"d","text":"obrzęku kończyn dolnych z włóknieniem skóry"},
     {"id":"e","text":"powolnego włóknienia miąższu płuc"}
   ]'::jsonb,
 'b',
 $E$Zaczopowanie tętnic płucnych przez materiał zatorowy gwałtownie zwiększa opór w krążeniu płucnym, co powoduje **nagłe przeciążenie i rozdęcie prawej komory (ostre serce płucne)** z utratą jej czynności skurczowej. Skutkiem może być wstrząs i nagły zgon. Materiał pochodzi najczęściej z zakrzepów żył głębokich kończyn dolnych – to najgroźniejsze klinicznie powikłanie zatorowe.$E$,
 NULL, NULL, 'gen-2026-1', '37'),

('pat-kra-089', 'PAT-KRA',
 'Obrzęk płuc hydrostatyczny powstaje wskutek:',
 '[
     {"id":"a","text":"uszkodzenia bariery pęcherzykowo-włośniczkowej przez toksyny"},
     {"id":"b","text":"znacznego spadku stężenia albumin osocza"},
     {"id":"c","text":"wzrostu ciśnienia w naczyniach płucnych, najczęściej w niewydolności lewokomorowej"},
     {"id":"d","text":"upośledzenia odpływu chłonki z miąższu płuc"},
     {"id":"e","text":"rozlanego nacieku zapalnego ścian pęcherzyków"}
   ]'::jsonb,
 'c',
 $E$**Obrzęk płuc hydrostatyczny** wynika ze **wzrostu ciśnienia hydrostatycznego** w naczyniach płucnych, najczęściej w przebiegu **ostrej niewydolności lewokomorowej** – krew cofa się do krążenia płucnego, a płyn przesiąka do pęcherzyków. Wariant **niehydrostatyczny** powstaje wskutek uszkodzenia bariery pęcherzykowo-włośniczkowej (toksyny, zapalenie). Obrzęk płuc jest stanem bezpośredniego zagrożenia życia.$E$,
 NULL, NULL, 'gen-2026-1', '38'),

('pat-kra-090', 'PAT-KRA',
 'Zaznacz zestaw zawierający wyłącznie PRAWIDŁOWE przyporządkowania:
1. zakrzepy żylne → zatorowość płucna
2. zakrzepy tętnicze → zatory mózgu, nerki, śledziony
3. zatorowość płucna → najczęściej z zakrzepów żył kończyn dolnych
4. zakrzepy żylne → zatory tętnic krążenia dużego
5. zator owodniowy → po złamaniu kości udowej',
 '[
     {"id":"a","text":"1, 4, 5"},
     {"id":"b","text":"2, 3, 4"},
     {"id":"c","text":"3, 4, 5"},
     {"id":"d","text":"1, 2, 3"},
     {"id":"e","text":"1, 2, 5"}
   ]'::jsonb,
 'd',
 $E$Prawidłowe są przyporządkowania **1, 2 i 3**: zakrzepy żylne dają zatorowość płucną, zakrzepy tętnicze – zatory narządów krążenia dużego (mózg, nerka, śledziona, jelito), a zatorowość płucna pochodzi najczęściej z żył kończyn dolnych. Fałszywe jest **4** (zakrzepy żylne nie zamykają bezpośrednio tętnic krążenia dużego – to wymaga zatoru skrzyżowanego) oraz **5** (zator owodniowy występuje po porodzie, nie po złamaniu – to mechanizm zatoru tłuszczowego).$E$,
 NULL, NULL, 'gen-2026-1', '39'),

('pat-kra-091', 'PAT-KRA',
 'Która cecha przemawia za skrzepem (powstałym pośmiertnie), a nie za zakrzepem?',
 '[
     {"id":"a","text":"ścisłe przyleganie do uszkodzonej ściany naczynia"},
     {"id":"b","text":"krucha, matowa, nieregularna powierzchnia"},
     {"id":"c","text":"warstwowa budowa z liniami Zahna"},
     {"id":"d","text":"powstanie wyłącznie w żywym organizmie"},
     {"id":"e","text":"gładka, lśniąca powierzchnia i brak przytwierdzenia do ściany"}
   ]'::jsonb,
 'e',
 $E$**Skrzep** (cruor) jest elastyczny, **lśniący, gładki** i **nieprzytwierdzony** do ściany – łatwo go usunąć, a ściana naczynia pod nim jest nieuszkodzona. **Zakrzep** przeciwnie: przylega ściśle do uszkodzonej ściany, jest kruchy, matowy, o nieregularnej powierzchni, ma budowę warstwową (linie Zahna) i powstaje **zawsze za życia**. Różnicowanie obu ma kluczowe znaczenie w badaniu autopsyjnym.$E$,
 NULL, NULL, 'gen-2026-1', '40');

-- 3) PRZELICZ LICZNIK PAT-KRA (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-KRA' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
