-- ============================================================
-- BATCH: e2025-1  ·  stoma-patologia  (PIERWSZY batch — wersja z łamaniem linii)
-- Patomorfologia rok 2 stomatologia — 45 pytań, 7 tematów
-- Author: Claude            Date: 2026-06-11
-- Źródło: PATOMORSTO-e2025-1.txt (egzamin Darka)
-- source_code = oryginalny NR_LOKALNY (1-45)
-- Stemy z wyliczanką złamane na linie: NR6, NR11, NR18 (czytelność w UI).
-- Walidacja: 45 pyt, klucz A-E=9/9/9/9/9, 5 opcji/pyt, brak duplikatów.
-- Flagi merytoryczne (Darek): NR22, NR39.
-- ============================================================

-- 1) TOPIKI
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-KRA', 'stoma-patologia', 'Zaburzenia w krążeniu', 1, 0),
  ('PAT-WST', 'stoma-patologia', 'Zmiany wsteczne', 2, 0),
  ('PAT-POST', 'stoma-patologia', 'Zmiany postępowe', 3, 0),
  ('PAT-PRZED', 'stoma-patologia', 'Zmiany i stany przednowotworowe', 4, 0),
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0),
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0),
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- 2) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES
('pat-kra-001', 'PAT-KRA',
 'Jakich naczyń dotyczy miażdżyca?',
 '[
     {"id":"a","text":"limfatycznych"},
     {"id":"b","text":"żylnych"},
     {"id":"c","text":"tętniczych"},
     {"id":"d","text":"włosowatych"},
     {"id":"e","text":"brak poprawnej odpowiedzi"}
   ]'::jsonb,
 'c',
 '**Miażdżyca (atherosclerosis)** to przewlekła choroba **dużych i średnich tętnic** typu sprężystego i mięśniowego (aorta, t. wieńcowe, mózgowe, kończyn). Istotą jest tworzenie **blaszki miażdżycowej** w **błonie wewnętrznej (intima)** – gromadzenie lipidów, komórek piankowatych i włóknienie. Naczynia żylne, włosowate i limfatyczne nie mają budowy umożliwiającej ten proces. Powikłania: zwężenie światła, **zakrzepica**, zawał, tętniak.',
 NULL, NULL, 'e2025-1', '1'),
('pat-kra-002', 'PAT-KRA',
 'Triada Virchowa:',
 '[
     {"id":"a","text":"1, 6, 7"},
     {"id":"b","text":"1, 4, 5"},
     {"id":"c","text":"1, 3, 7"},
     {"id":"d","text":"2, 4, 6"},
     {"id":"e","text":"1, 2, 3"}
   ]'::jsonb,
 'c',
 '**Triada Virchowa** opisuje trzy czynniki sprzyjające **zakrzepicy**: **zwolnienie/zaburzenie przepływu krwi (perfuzji)**, **nadkrzepliwość** oraz **uszkodzenie śródbłonka (nabłonka naczyniowego)**. Odpowiadają im punkty 1, 3 i 7. Skaza krwotoczna, nadciśnienie i hipowolemia nie wchodzą w skład triady. Współdziałanie tych elementów prowadzi do powstania **zakrzepu** przyściennego lub zamykającego światło naczynia, którego fragment może oderwać się jako materiał zatorowy.',
 NULL, NULL, 'e2025-1', '2'),
('pat-przed-001', 'PAT-PRZED',
 'Nadżerka szyjki macicy:',
 '[
     {"id":"a","text":"zwykle złośliwa"},
     {"id":"b","text":"najczęściej wywołana jest przez zmiany hormonalne"},
     {"id":"c","text":"inaczej kataplazja"},
     {"id":"d","text":"wywołana zakażeniem HPV"},
     {"id":"e","text":"brak poprawnej odpowiedzi"}
   ]'::jsonb,
 'b',
 '**Nadżerka gruczołowa (ectropion)** to zastąpienie nabłonka wielowarstwowego płaskiego tarczy nabłonkiem **gruczołowym kanału szyjki**. Położenie strefy przejściowej zależy od **stanu hormonalnego** i pH pochwy – wzrost **estrogenów**, ciąża i porody przesuwają granicę na tarczę. Jest to forma **metaplazji**, a **nie stan przedrakowy**. Nie jest złośliwa ani wywołana HPV; kataplazja to inne pojęcie (utrata zróżnicowania).',
 NULL, NULL, 'e2025-1', '3'),
('pat-przed-002', 'PAT-PRZED',
 'Nadżerka szyjki macicy:',
 '[
     {"id":"a","text":"rodzaj dysplazji"},
     {"id":"b","text":"najczęściej lokalizuje się w obrębie ujścia zewnętrznego szyjki macicy"},
     {"id":"c","text":"bezpośredni prekursor raka"},
     {"id":"d","text":"nigdy nie występuje u osób aktywnych seksualnie"},
     {"id":"e","text":"brak prawidłowej odpowiedzi"}
   ]'::jsonb,
 'b',
 '**Ectropion (nadżerka gruczołowa)** lokalizuje się w okolicy **ujścia zewnętrznego** szyjki, gdzie tworzy się **strefa przejściowa** między nabłonkiem wielowarstwowym płaskim tarczy a gruczołowym kanału. To **metaplazja**, nie dysplazja, i **nie jest bezpośrednim prekursorem raka** szyjki. Fizjologicznie ulega **epidermizacji** – nabłonek płaski wraca na swoje miejsce, a jedynym śladem bywają **torbielki Nabotha**. Występuje głównie u kobiet w wieku rozrodczym oraz osób aktywnych seksualnie.',
 NULL, NULL, 'e2025-1', '4'),
('pat-kra-003', 'PAT-KRA',
 'Zjawisko, które nie jest przekrwieniem czynnym:',
 '[
     {"id":"a","text":"przekrwienie mięśni na skutek wysiłku"},
     {"id":"b","text":"przekrwienie ściany przewodu pokarmowego po posiłku"},
     {"id":"c","text":"wszystkie są przekrwieniem czynnym"},
     {"id":"d","text":"przekrwienie narządów płciowych na skutek stymulacji"},
     {"id":"e","text":"przekrwienie wątroby w przebiegu chorób krążenia"}
   ]'::jsonb,
 'e',
 '**Przekrwienie czynne (tętnicze)** wynika z **rozszerzenia tętniczek** i zwiększonego napływu krwi – występuje w pracujących mięśniach, przewodzie pokarmowym po posiłku, narządach płciowych przy stymulacji oraz w zapaleniu. **Przekrwienie wątroby w niewydolności krążenia** jest **bierne (zastoinowe)** – wynika z **utrudnionego odpływu** krwi żylnej (wątroba muszkatołowa). Dlatego to ono nie jest przekrwieniem czynnym.',
 NULL, NULL, 'e2025-1', '5'),
('pat-post-001', 'PAT-POST',
 'Rychłozrost dotyczy ran:
1. niezakażonych,
2. operacyjnych,
3. kłutych,
4. ciętych,
5. rąbanych,
6. kąsanych. Wskaż właściwe:',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"1, 3, 6"},
     {"id":"c","text":"2, 4, 5"},
     {"id":"d","text":"wszystkich wymienionych ran"},
     {"id":"e","text":"rany u człowieka nigdy nie goją się przez rychłozrost"}
   ]'::jsonb,
 'a',
 '**Rychłozrost (gojenie per primam)** dotyczy ran **niewielkich, nieskażonych, o przylegających brzegach** – typowo **ciętych** i **zaopatrzonych chirurgicznie (operacyjnych)**. Dochodzi do nacieku neutrofili, migracji i proliferacji naskórka oraz odkładania kolagenu z powstaniem minimalnej, linijnej blizny. Rany rozległe, zakażone, kąsane czy rąbane goją się przez **ziarninowanie (per secundam)** z obkurczaniem rany przez miofibroblasty. Prawidłowy zestaw to 1, 2, 4.',
 NULL, NULL, 'e2025-1', '6'),
('pat-zap-001', 'PAT-ZAP',
 'Ziarniniaki z martwicą serowatą powstają w przebiegu:',
 '[
     {"id":"a","text":"kiły"},
     {"id":"b","text":"gruźlicy"},
     {"id":"c","text":"sarkoidozy"},
     {"id":"d","text":"hemosyderozy"},
     {"id":"e","text":"amyloidozy"}
   ]'::jsonb,
 'b',
 '**Martwica serowata (caseosa)** w obrębie ziarniniaka jest charakterystyczna dla **gruźlicy** – ziarniniak gruźliczy (gruzełek) zawiera komórki nabłonkowate, **komórki olbrzymie Langhansa** i serowaciejące, bezpostaciowe centrum. W **sarkoidozie** ziarniniaki są **nieserowaciejące**. Kiła daje kilaki z odmienną martwicą, a hemosyderoza i amyloidoza to zmiany wsteczne ze spichrzaniem barwnika lub białka, nie zaś procesy ziarniniakowe przebiegające z serowaceniem tkanki.',
 NULL, NULL, 'e2025-1', '7'),
('pat-nabl-001', 'PAT-NABL',
 'Najważniejszy podział raków płuc to:',
 '[
     {"id":"a","text":"raki drobnokomórkowe i raki niedrobnokomórkowe"},
     {"id":"b","text":"gruczolaki i gruczolakoraki"},
     {"id":"c","text":"gruczolaki i raki płaskonabłonkowe"},
     {"id":"d","text":"raki płaskonabłonkowe i raki podstawnokomórkowe"},
     {"id":"e","text":"żadne z powyższych"}
   ]'::jsonb,
 'a',
 'Klinicznie najważniejszy jest podział na **raka drobnokomórkowego (SCLC)** i **raki niedrobnokomórkowe (NSCLC)** – decyduje on o sposobie leczenia i rokowaniu. **SCLC** jest bardzo agresywny, wcześnie daje przerzuty i leczony jest głównie chemio- i radioterapią, nie operacyjnie. **NSCLC** (płaskonabłonkowy, gruczolakorak, wielkokomórkowy) bywa kwalifikowany do resekcji. Gruczolaki to nowotwory łagodne i nie stanowią osi tego klasyfikacyjnego podziału klinicznego.',
 NULL, NULL, 'e2025-1', '8'),
('pat-nien-001', 'PAT-NIEN',
 'Mięsak to:',
 '[
     {"id":"a","text":"łagodny nowotwór tkanek miękkich"},
     {"id":"b","text":"złośliwy nowotwór wywodzący się wyłącznie z tkanek miękkich"},
     {"id":"c","text":"złośliwy nowotwór przerzutujący najczęściej za pośrednictwem układu chłonnego"},
     {"id":"d","text":"złośliwy nowotwór przerzutujący najczęściej za pośrednictwem układu krwionośnego"},
     {"id":"e","text":"złośliwy nowotwór występujący wyłącznie u osób dorosłych"}
   ]'::jsonb,
 'd',
 '**Mięsak (sarcoma)** to **złośliwy** nowotwór pochodzenia **mezenchymalnego**, który przerzutuje przede wszystkim **drogą krwionośną (hematogenną)** – typowo do **płuc**. Odróżnia go to od raków, szerzących się głównie drogą **chłonną** do węzłów. Mięsaki wywodzą się z tkanek miękkich i szkieletowych (nie wyłącznie miękkich) i mogą występować w **każdym wieku**, także u dzieci. Złośliwy charakter wyklucza opcję mówiącą o nowotworze łagodnym tkanek miękkich.',
 NULL, NULL, 'e2025-1', '9'),
('pat-nabl-002', 'PAT-NABL',
 'Nowotwór, który powstaje z 3 listków zarodkowych to:',
 '[
     {"id":"a","text":"rozrodczak"},
     {"id":"b","text":"nasieniak"},
     {"id":"c","text":"kosmówczak"},
     {"id":"d","text":"potworniak"},
     {"id":"e","text":"rak zarodkowy"}
   ]'::jsonb,
 'd',
 '**Potworniak (teratoma)** wywodzi się z komórek germinalnych i zawiera tkanki pochodzące z **wszystkich trzech listków zarodkowych** (ektoderma, mezoderma, entoderma) – np. nabłonek, chrząstkę, gruczoły, zęby, włosy. Może być **dojrzały (łagodny)** lub **niedojrzały (złośliwy)**. Nasieniak i rozrodczak to jednorodne nowotwory germinalne, kosmówczak różnicuje się w kierunku trofoblastu, a rak zarodkowy jest niezróżnicowany.',
 NULL, NULL, 'e2025-1', '10'),
('pat-przed-003', 'PAT-PRZED',
 'Leukoplakia:
1) to stan przednowotworowy, z którego zawsze rozwija się nowotwór,
2) dotyczy nabłonka paraepidermoidalnego w miejscu nietypowym,
3) charakteryzuje się obecnością białych plam na błonach śluzowych,
4) to stan przedrakowy, z którego rozwija się nowotwór tylko wtedy, kiedy towarzyszy mu dysplazja. Wybierz prawidłową odpowiedź:',
 '[
     {"id":"a","text":"1, 2, 3"},
     {"id":"b","text":"żadne z powyższych zdań nie jest prawdziwe"},
     {"id":"c","text":"3, 4"},
     {"id":"d","text":"2, 3"},
     {"id":"e","text":"2, 3, 4"}
   ]'::jsonb,
 'e',
 '**Leukoplakia** to klinicznie **białe plamy** na błonie śluzowej (nieusuwalne przez potarcie), będące rogowaceniem nabłonka **paraepidermoidalnego** w nietypowej lokalizacji. Jest **stanem przedrakowym**, lecz transformacja nowotworowa zachodzi **nie zawsze** – ryzyko rośnie głównie przy współistniejącej **dysplazji** nabłonka. Prawdziwe są zatem zdania 2, 3 i 4, natomiast zdanie 1 (rozwój nowotworu zawsze) jest fałszywe. Prawidłowy zestaw odpowiedzi to 2, 3, 4.',
 NULL, NULL, 'e2025-1', '11'),
('pat-przed-004', 'PAT-PRZED',
 'Wskaż zdanie prawdziwe:',
 '[
     {"id":"a","text":"gruczolaki to nowotwory złośliwe występujące w różnych lokalizacjach organizmu"},
     {"id":"b","text":"polip makroskopowo nie wskazuje charakteru zmiany (łagodna/złośliwa)"},
     {"id":"c","text":"guz jest zawsze strukturą nowotworową"},
     {"id":"d","text":"nowotwór to patologiczny zespół komórek, który jest kontrolowany przez organizm"},
     {"id":"e","text":"wszystkie powyższe zdania są fałszywe"}
   ]'::jsonb,
 'b',
 '**Polip** to makroskopowy opis **uszypułowanej lub siedzącej zmiany** wystającej do światła narządu – sam wygląd **nie przesądza** o charakterze łagodnym czy złośliwym; rozstrzyga dopiero badanie histopatologiczne. **Gruczolak** jest nowotworem **łagodnym** (nie złośliwym). **Guz** to każda masa, niekoniecznie nowotworowa (np. zapalna czy torbielowata). Nowotwór charakteryzuje natomiast rozrost **niekontrolowany**, wymykający się regulacji ze strony ustroju.',
 NULL, NULL, 'e2025-1', '12'),
('pat-nabl-003', 'PAT-NABL',
 'Nowotwór, który powoduje najwięcej zgonów w Polsce, niezależnie od płci, to:',
 '[
     {"id":"a","text":"rak piersi"},
     {"id":"b","text":"rak szyjki macicy"},
     {"id":"c","text":"nasieniak"},
     {"id":"d","text":"rak jelita grubego"},
     {"id":"e","text":"rak płuca"}
   ]'::jsonb,
 'e',
 '**Rak płuca** jest **najczęstszą przyczyną zgonów nowotworowych** w Polsce **łącznie u obu płci**, co wiąże się przede wszystkim z **paleniem tytoniu**. Dominuje histologicznie rak **niedrobnokomórkowy**, a rokowanie jest złe z powodu późnego rozpoznania i wczesnych przerzutów. Rak piersi i jelita grubego dają mniej zgonów ogółem, rak szyjki macicy jest dziś rzadszą przyczyną dzięki profilaktyce, a nasieniak cechuje się bardzo dobrym rokowaniem.',
 NULL, NULL, 'e2025-1', '13'),
('pat-kra-004', 'PAT-KRA',
 'Najczęstszą konsekwencją ogniska krwotocznego w mózgu jest:',
 '[
     {"id":"a","text":"powstanie blizny łącznotkankowej"},
     {"id":"b","text":"brak konsekwencji - cofnięcie się zmian bez pozostawienia śladu"},
     {"id":"c","text":"powstanie jamy pourazowej, pokrwotocznej"},
     {"id":"d","text":"powstanie krwiaka mózgu"},
     {"id":"e","text":"powstanie siniaka mózgu"}
   ]'::jsonb,
 'c',
 'W **OUN** dochodzi do **martwicy rozpływnej (malacja)** – tkanka nerwowa jest uboga w zrąb łącznotkankowy, więc **nie tworzy blizny łącznotkankowej** jak inne narządy. Po resorpcji ogniska krwotocznego przez makrofagi pozostaje **jama (torbiel) pourazowa/pokrwotoczna** otoczona rozplemem gleju (glioza). Zmiana nie cofa się bez śladu, a krwiak to wcześniejsza faza – świeży, ograniczony zbiornik krwi, a nie trwała konsekwencja zejściowa procesu.',
 NULL, NULL, 'e2025-1', '14'),
('pat-zap-002', 'PAT-ZAP',
 'Zmniejszenie liczby leukocytów we krwi obwodowej nazywamy:',
 '[
     {"id":"a","text":"leukocytozą"},
     {"id":"b","text":"limfocytozą"},
     {"id":"c","text":"eozynofilią"},
     {"id":"d","text":"leukopenią"},
     {"id":"e","text":"pancytopenią"}
   ]'::jsonb,
 'd',
 '**Leukopenia** to **zmniejszenie liczby krwinek białych** we krwi obwodowej. **Leukocytoza** oznacza przeciwnie ich wzrost (np. w ostrym zapaleniu bakteryjnym), **limfocytoza** – wzrost limfocytów (zwykle infekcje wirusowe), a **eozynofilia** – wzrost granulocytów kwasochłonnych (alergie, choroby pasożytnicze). **Pancytopenia** to jednoczesny spadek wszystkich linii: krwinek białych, czerwonych i płytek. Opisane zjawisko dotyczy wyłącznie spadku samych leukocytów.',
 NULL, NULL, 'e2025-1', '15'),
('pat-nabl-004', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym jelita grubego u osób dorosłych jest:',
 '[
     {"id":"a","text":"melanoma"},
     {"id":"b","text":"lymphoma"},
     {"id":"c","text":"leimyosarcoma"},
     {"id":"d","text":"adenoma"},
     {"id":"e","text":"adenocarcinoma"}
   ]'::jsonb,
 'e',
 'Najczęstszym **złośliwym** nowotworem jelita grubego jest **gruczolakorak (adenocarcinoma)**, wywodzący się z nabłonka gruczołowego błony śluzowej, najczęściej na podłożu **gruczolaka** w sekwencji **gruczolak–rak**. **Adenoma** jest zmianą **łagodną**, będącą prekursorem, lecz nie nowotworem złośliwym. Czerniak (melanoma), chłoniak (lymphoma) i mięśniakomięsak gładkokomórkowy (leiomyosarcoma) w tej lokalizacji są rzadkie. Adenocarcinoma odpowiada większości przypadków.',
 NULL, NULL, 'e2025-1', '16'),
('pat-post-002', 'PAT-POST',
 'Pojawienie się komórek morfologicznie i czynnościowo odmiennych od tkanki macierzystej, jednak w pełni zróżnicowanych morfologicznie i czynnościowo to:',
 '[
     {"id":"a","text":"metaplazja"},
     {"id":"b","text":"anaplazja"},
     {"id":"c","text":"kataplazja"},
     {"id":"d","text":"hiperplazja"},
     {"id":"e","text":"dysplazja"}
   ]'::jsonb,
 'a',
 '**Metaplazja** to zastąpienie jednej **dojrzałej, zróżnicowanej** tkanki przez inną dojrzałą tkankę, odmienną od macierzystej (np. **przełyk Barretta** – nabłonek płaski zastąpiony gruczołowym; metaplazja płaskonabłonkowa oskrzeli u palaczy). **Anaplazja** i **kataplazja** to utrata zróżnicowania (cecha złośliwości), **dysplazja** to zaburzenie dojrzewania z atypią, a **hiperplazja** to wzrost liczby komórek. Kluczowe: pełne zróżnicowanie.',
 NULL, NULL, 'e2025-1', '17'),
('pat-zap-003', 'PAT-ZAP',
 'Połącz w pary:
1) komórki Reed-Sternberg,
2) choroba Hashimoto,
3) martwica Balsera,
4) komórki olbrzymie Langhansa;
I. martwica tkanki tłuszczowej,
II. ziarnica złośliwa,
III. gruźlica,
IV. wole limfocytarne. Wybierz prawidłowy zestaw odpowiedzi:',
 '[
     {"id":"a","text":"1-I; 2-II; 3-III; 4-IV"},
     {"id":"b","text":"1-III; 2-II; 3-I; 4-IV"},
     {"id":"c","text":"1-II; 2-IV; 3-I; 4-III"},
     {"id":"d","text":"1-IV; 2-II; 3-III; 4-I"},
     {"id":"e","text":"1-III; 2-IV; 3-I; 4-II"}
   ]'::jsonb,
 'c',
 '**Komórki Reed-Sternberg** są diagnostyczne dla **ziarnicy złośliwej (chłoniak Hodgkina)** – para **1-II**. **Choroba Hashimoto** to **wole limfocytarne**, czyli autoimmunologiczne zapalenie tarczycy – **2-IV**. **Martwica Balsera** odpowiada **martwicy tkanki tłuszczowej** w ostrym zapaleniu trzustki – **3-I**. **Komórki olbrzymie Langhansa** wskazują na **gruźlicę** – **4-III**. Prawidłowe przyporządkowanie wszystkich par to zatem: 1-II; 2-IV; 3-I; 4-III, czyli odpowiedź C.',
 NULL, NULL, 'e2025-1', '18'),
('pat-wst-001', 'PAT-WST',
 'Amyloidoza to choroba, która:',
 '[
     {"id":"a","text":"może towarzyszyć nowotworom złośliwym lub przewlekłym zapaleniom"},
     {"id":"b","text":"wiąże się z odkładaniem eozynochłonnych włókien kolagenowych"},
     {"id":"c","text":"jest jednostką należącą do zmian zapalnych"},
     {"id":"d","text":"wiąże się z powiększeniem narządów, dlatego należy do zmian postępowych"},
     {"id":"e","text":"występuje u osób starszych, jako konsekwencja niewydolności serca"}
   ]'::jsonb,
 'a',
 '**Amyloidoza (skrobiawica)** polega na pozakomórkowym odkładaniu **patologicznego białka amyloidu** o budowie **harmonijki β**. Postać **wtórna (AA)** powstaje w przebiegu **przewlekłych zapaleń** i niektórych **nowotworów** (np. szpiczak – postać AL). Amyloid nie jest kolagenem; barwi się czerwienią Kongo. Zalicza się do **zmian wstecznych (spichrzaniowych)**, nie zapalnych ani postępowych – powiększenie narządu wynika z odkładania, nie z rozrostu.',
 NULL, NULL, 'e2025-1', '19'),
('pat-przed-005', 'PAT-PRZED',
 'Koliocytoza (koilocytosis) to:',
 '[
     {"id":"a","text":"prawidłowe, lecz nadmierne rogowacenie; warstwa rogowa jest znacznie pogrubiała"},
     {"id":"b","text":"cechy cytologiczne komórek świadczące o infekcji wirusem brodawczaka ludzkiego (HPV): okołojądrowa wakuolizacja, zbita chromatyna i pomarszczona błona jądrowa"},
     {"id":"c","text":"ścieńczenie warstwy rogowej"},
     {"id":"d","text":"wzmożone, nieprawidłowe i niepełne rogowacenie z zachowanymi jądrami w warstwie rogowej"},
     {"id":"e","text":"żadna z powyższych"}
   ]'::jsonb,
 'b',
 '**Koilocytoza** to zespół zmian cytologicznych świadczących o zakażeniu **wirusem brodawczaka ludzkiego (HPV)**. **Koilocyty** mają charakterystyczną **okołojądrową wakuolizację** (jasne halo), **gęstą, zbitą chromatynę** oraz **pomarszczoną błonę jądrową**, nierzadko z anizokariozą i dwujądrowością. Wykrywa się je w cytologii i biopsji szyjki macicy. Pozostałe opcje opisują zaburzenia rogowacenia – hiperkeratozę, atrofię i parakeratozę – bez związku z infekcją HPV.',
 NULL, NULL, 'e2025-1', '20'),
('pat-post-003', 'PAT-POST',
 'Hyperthrophia to:',
 '[
     {"id":"a","text":"powiększenie narządu lub tkanki wskutek powiększenia jego komórek przy niezmienionej ich ilości"},
     {"id":"b","text":"powiększenie narządu lub tkanki wskutek wzrostu ilości jego komórek"},
     {"id":"c","text":"odtworzenie pierwotnej postaci zniszczonych części ustroju, czyli całkowity powrót tkanek do stanu poprzedniego anatomicznie i czynnościowo"},
     {"id":"d","text":"zastąpienie ubytku tkankowego przez bliznę łącznotkankową"},
     {"id":"e","text":"pojawienie się komórek morfologicznie i czynnościowo niezróżnicowanych"}
   ]'::jsonb,
 'a',
 '**Przerost (hypertrophia)** to powiększenie narządu wskutek **zwiększenia objętości (rozmiaru) komórek** przy **niezmienionej ich liczbie**. Typowo dotyczy tkanek o ograniczonej zdolności podziału, np. **mięśnia sercowego w nadciśnieniu** lub mięśni szkieletowych przy wysiłku. Wzrost liczby komórek to **rozrost (hyperplazja)**, powrót do stanu wyjściowego to **odrost (regeneracja)**, a brak zróżnicowania – cecha anaplazji.',
 NULL, NULL, 'e2025-1', '21'),
  -- [FLAGA: weryfikacja merytoryczna] oryginalny NR22
('pat-nabl-005', 'PAT-NABL',
 'Najczęstszy łagodny nowotwór piersi u kobiet w wieku rozrodczym to:',
 '[
     {"id":"a","text":"breast carcinoma"},
     {"id":"b","text":"haemangioma"},
     {"id":"c","text":"leiomyoma"},
     {"id":"d","text":"lipoma"},
     {"id":"e","text":"brak prawidłowej odpowiedzi"}
   ]'::jsonb,
 'e',
 'Najczęstszym **łagodnym** nowotworem piersi u kobiet w wieku rozrodczym jest **gruczolakowłókniak (fibroadenoma)** – nowotwór **włóknisto-nabłonkowy**, dobrze odgraniczony, ruchomy, hormonozależny. Autor klucza wskazał **leiomyoma (C)**, jednak mięśniak gładkokomórkowy piersi jest rzadkością i nie jest tu poprawny; carcinoma jest natomiast nowotworem złośliwym. Ponieważ **fibroadenoma nie figuruje wśród opcji**, prawidłowa jest odpowiedź **E – brak prawidłowej odpowiedzi**.',
 NULL, NULL, 'e2025-1', '22'),
('pat-post-004', 'PAT-POST',
 'Rozrost to:',
 '[
     {"id":"a","text":"powiększenie narządu lub tkanki wskutek powiększenia jego komórek przy niezmienionej ich ilości"},
     {"id":"b","text":"powiększenie narządu lub tkanki wskutek wzrostu ilości jego komórek"},
     {"id":"c","text":"odtworzenie pierwotnej postaci zniszczonych części ustroju, czyli całkowity powrót tkanek do stanu poprzedniego anatomicznie i czynnościowo"},
     {"id":"d","text":"zastąpienie ubytku tkankowego przez bliznę łącznotkankową"},
     {"id":"e","text":"pojawienie się komórek morfologicznie i czynnościowo niezróżnicowanych"}
   ]'::jsonb,
 'b',
 '**Rozrost (hyperplasia)** to powiększenie narządu w następstwie **wzrostu liczby komórek**, zachodzące w tkankach zdolnych do podziału, zwykle pod wpływem bodźca hormonalnego lub czynnościowego. Klinicznie istotny dotyczy **stercza** u mężczyzn oraz **endometrium** i **piersi** u kobiet (stymulacja estrogenowa). Powiększenie objętości komórek bez wzrostu ich liczby to **przerost**, całkowite odtworzenie tkanki – **odrost**, a zastąpienie ubytku blizną – **naprawa**.',
 NULL, NULL, 'e2025-1', '23'),
('pat-nien-002', 'PAT-NIEN',
 'Neurofibroma:',
 '[
     {"id":"a","text":"jest łagodnym nowotworem włókien nerwowych osiowych, lemocytów i tkanki łącznej"},
     {"id":"b","text":"nie może być usunięty bez przerwania ciągłości zajętego nerwu"},
     {"id":"c","text":"makroskopowo często widoczne są niezbyt duże mnogie guzki w powłokach koloru „kawy z mlekiem”"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"A, B i C"}
   ]'::jsonb,
 'e',
 '**Nerwiakowłókniak (neurofibroma)** to **łagodny** nowotwór osłonek nerwów, zbudowany z **lemocytów (komórek Schwanna)**, włókien osiowych i tkanki łącznej; komórki nowotworu wnikają między włókna nerwowe, dlatego **nie da się go usunąć bez przerwania ciągłości nerwu**. W **nerwiakowłókniakowatości typu 1 (NF1)** występują **mnogie guzki** skórne oraz plamy **cafe-au-lait** („kawy z mlekiem”). Wszystkie zdania A, B i C są zatem prawdziwe, co odpowiada odpowiedzi E.',
 NULL, NULL, 'e2025-1', '24'),
('pat-nien-003', 'PAT-NIEN',
 'Przez pojęcie “mięsak - sarcoma” należy rozumieć:',
 '[
     {"id":"a","text":"każdy nowotwór złośliwy"},
     {"id":"b","text":"nowotwory złośliwe i zmiany prawdopodobnie wywodzące się z tkanki łącznej"},
     {"id":"c","text":"nowotwór złośliwy wywodzący się z tkanki mięśniowej szkieletowej"},
     {"id":"d","text":"nowotwór złośliwy wywodzący się z tkanki mezenchymalnej (tkanek miękkich i szkieletowych)"},
     {"id":"e","text":"nowotwór łagodny z tkanki mięśniowej i gładkiej"}
   ]'::jsonb,
 'd',
 '**Mięsak (sarcoma)** to **złośliwy** nowotwór wywodzący się z **tkanki mezenchymalnej** – tkanek miękkich (tłuszczowa, włóknista, mięśniowa, naczyniowa) oraz szkieletowych (kość, chrząstka). Nie każdy nowotwór złośliwy jest mięsakiem – **raki** pochodzą z nabłonka. Nie ogranicza się też do mięśni szkieletowych ani nie jest zmianą łagodną. Cechuje go szybki, naciekający wzrost i przerzutowanie głównie **drogą krwionośną**, najczęściej do płuc.',
 NULL, NULL, 'e2025-1', '25'),
('pat-nien-004', 'PAT-NIEN',
 'Fałszywe stwierdzenie na temat chłoniaków to:',
 '[
     {"id":"a","text":"chłoniaki to nowotwory złośliwe układu chłonnego"},
     {"id":"b","text":"chłoniaki dzielą się na nieziarnicze i ziarniczego (ziarnica złośliwa)"},
     {"id":"c","text":"chłoniak to nowotwór łagodny układu chłonnego"},
     {"id":"d","text":"chłoniaki nie są nienowotworowymi zmianami rozrostowymi układu chłonnego"},
     {"id":"e","text":"chłoniak ziarniczy to chłoniak Hodgkina"}
   ]'::jsonb,
 'c',
 '**Chłoniaki (lymphoma)** to **złośliwe** nowotwory układu chłonnego, dzielone na **nieziarnicze (NHL)** oraz **ziarniczego (chłoniak Hodgkina, ziarnica złośliwa)** z diagnostycznymi komórkami Reed-Sternberg. Stwierdzenie, że chłoniak jest nowotworem **łagodnym**, jest **fałszywe** – to typowe nowotwory złośliwe, będące rozrostem o charakterze nowotworowym. Pozostałe zdania (A, B, D, E) prawidłowo opisują ich naturę, podział oraz nazewnictwo kliniczne.',
 NULL, NULL, 'e2025-1', '26'),
('pat-nien-005', 'PAT-NIEN',
 'Pojęcie Lipoma oznacza:',
 '[
     {"id":"a","text":"nowotwór złośliwy tkanki tłuszczowej"},
     {"id":"b","text":"nowotwór łagodny tkanki tłuszczowej"},
     {"id":"c","text":"zmianę odczynową z tkanki tłuszczowej"},
     {"id":"d","text":"nowotwór łagodny z tkanki włóknistej"},
     {"id":"e","text":"nowotwór łagodny tkanki naczyniowej"}
   ]'::jsonb,
 'b',
 '**Tłuszczak (lipoma)** to najczęstszy **łagodny** nowotwór tkanek miękkich, wywodzący się z **dojrzałej tkanki tłuszczowej**. Jest dobrze odgraniczony, miękki, otorebkowany, rośnie powoli i nie daje przerzutów. Jego złośliwym odpowiednikiem jest **tłuszczakomięsak (liposarcoma)**. Nowotwór łagodny tkanki włóknistej to **włókniak (fibroma)**, a tkanki naczyniowej – **naczyniak (haemangioma)**; pojęcie lipoma odnosi się wyłącznie do tkanki tłuszczowej.',
 NULL, NULL, 'e2025-1', '27'),
('pat-post-005', 'PAT-POST',
 'Odrost (regeneratio) to:',
 '[
     {"id":"a","text":"powiększenie narządu lub tkanki wskutek powiększenia jego komórek przy niezmienionej ich ilości"},
     {"id":"b","text":"powiększenie narządu lub tkanki wskutek wzrostu ilości jego komórek"},
     {"id":"c","text":"odtworzenie pierwotnej postaci zniszczonych, zużytych części ustroju, czyli całkowity powrót tkanek do stanu poprzedniego anatomicznie i czynnościowo"},
     {"id":"d","text":"zastąpienie ubytku tkankowego przez bliznę łącznotkankową"},
     {"id":"e","text":"pojawienie się komórek morfologicznie i czynnościowo niezróżnicowanych"}
   ]'::jsonb,
 'c',
 '**Odrost (regeneratio)** to **całkowite odtworzenie** zniszczonej tkanki – powrót do stanu wyjściowego pod względem **budowy i funkcji**, możliwy w tkankach o dużej zdolności podziału (nabłonek jelita, niewielki fragment wątroby). Gdy tkanka ma małą zdolność odnowy lub jest jej pozbawiona, ubytek wypełnia młoda tkanka łączna i blizna – to **naprawa (reparatio)**. Wzrost liczby komórek to rozrost, a powiększenie ich objętości – przerost.',
 NULL, NULL, 'e2025-1', '28'),
('pat-kra-005', 'PAT-KRA',
 'Najczęstszym materiałem zatorowym jest:',
 '[
     {"id":"a","text":"zakrzep"},
     {"id":"b","text":"blaszka miażdżycowa"},
     {"id":"c","text":"skrzep"},
     {"id":"d","text":"płyn owodniowy"},
     {"id":"e","text":"tkanka tłuszczowa"}
   ]'::jsonb,
 'a',
 'Najczęstszym materiałem zatorowym jest **fragment zakrzepu (zatorowość zakrzepowo-zatorowa, thromboembolia)**, oderwany od zakrzepu, np. z **żył głębokich kończyn dolnych**, prowadzący do groźnej **zatorowości płucnej**. **Skrzep** powstaje pośmiertnie i nie jest źródłem zatoru. Materiał miażdżycowy, zator **tłuszczowy** (złamania kości długich), powietrzny czy z **płynu owodniowego** (poród) to rzadsze, szczególne postacie zatorowości naczyniowej.',
 NULL, NULL, 'e2025-1', '29'),
('pat-zap-004', 'PAT-ZAP',
 'Zachłystowe zapalenie płuc ma zwykle charakter:',
 '[
     {"id":"a","text":"płatowy"},
     {"id":"b","text":"odoskrzelowy"},
     {"id":"c","text":"śródmiąższowy"},
     {"id":"d","text":"rozlany"},
     {"id":"e","text":"brak prawidłowej odpowiedzi"}
   ]'::jsonb,
 'b',
 '**Zachłystowe zapalenie płuc (aspiracyjne)** ma najczęściej charakter **odoskrzelowy (bronchopneumonia)** – aspirowana treść i bakterie szerzą się przez **drogi oddechowe**, dając wieloogniskowe nacieki wokół oskrzelików, zwłaszcza w segmentach dolnych. Zapalenie **płatowe** wywołuje typowo dwoinka zapalenia płuc, a **śródmiąższowe** – wirusy i drobnoustroje atypowe. Lokalizacja zmian zależy od pozycji ciała chorego w czasie aspiracji treści.',
 NULL, NULL, 'e2025-1', '30'),
('pat-nabl-006', 'PAT-NABL',
 'Poniższe zdania dotyczące raka podstawnokomórkowego skóry są prawdziwe oprócz:',
 '[
     {"id":"a","text":"najczęściej rozwija się w okolicach narażonych na słońce, szczególnie twarzy"},
     {"id":"b","text":"jest najczęstszym nowotworem miejscowo złośliwym skóry"},
     {"id":"c","text":"klinicznie wyróżnia się postać guzkową i powierzchowną tego nowotworu"},
     {"id":"d","text":"może rozwijać się w miejscach poddanych wcześniej radioterapii"},
     {"id":"e","text":"zlokalizowany na głowie i szyi daje przerzuty naczyniami chłonnymi do węzłów chłonnych szyi"}
   ]'::jsonb,
 'e',
 '**Rak podstawnokomórkowy (BCC)** to **najczęstszy, miejscowo złośliwy** nowotwór skóry – rośnie **naciekająco**, niszcząc okoliczne tkanki, lecz **praktycznie nie daje przerzutów** odległych ani węzłowych. Dlatego fałszywe (poszukiwane) jest zdanie o przerzutach drogą chłonną do węzłów szyi. Rozwija się w okolicach **eksponowanych na UV** (twarz), także w polach po radioterapii, i występuje m.in. w postaci guzkowej i powierzchownej. Pozostałe zdania są prawdziwe.',
 NULL, NULL, 'e2025-1', '31'),
('pat-nabl-007', 'PAT-NABL',
 'Pacjent w podeszłym wieku - zmiana na twarzy, wrzodziejąca, niegojąca się od kilku tygodni o uniesionych brzegach, co podejrzewasz:',
 '[
     {"id":"a","text":"czerniak"},
     {"id":"b","text":"rogowiak kolczystokomórkowy (keratoacanthoma)"},
     {"id":"c","text":"kiła (zmiana pierwotna)"},
     {"id":"d","text":"rak podstawnokomórkowy skóry"},
     {"id":"e","text":"rak kolczystokomórkowy skóry"}
   ]'::jsonb,
 'd',
 'Obraz **przewlekłego owrzodzenia o uniesionych, wałowatych brzegach** na **twarzy** u osoby **w podeszłym wieku** jest typowy dla **raka podstawnokomórkowego (BCC)** – postaci guzkowo-wrzodziejącej (ulcus rodens). Czerniak jest zwykle barwnikowy i szybko progresuje, kiła daje niebolesny twardy wrzód o innym przebiegu, a rak kolczystokomórkowy rośnie szybciej i daje przerzuty. Lokalizacja, wiek i morfologia owrzodzenia najsilniej wskazują na BCC.',
 NULL, NULL, 'e2025-1', '32'),
('pat-kra-006', 'PAT-KRA',
 'Do zawału najczęściej dochodzi z powodu:',
 '[
     {"id":"a","text":"zakrzepu zatoki wieńcowej"},
     {"id":"b","text":"nadciśnienia tętniczego"},
     {"id":"c","text":"zatoru tętnicy płucnej"},
     {"id":"d","text":"miażdżycy naczyń wieńcowych"},
     {"id":"e","text":"zapalenia naczyń wieńcowych"}
   ]'::jsonb,
 'd',
 'Najczęstszą przyczyną **zawału mięśnia sercowego** jest **miażdżyca tętnic wieńcowych** – **pęknięcie blaszki miażdżycowej** z wtórną **zakrzepicą**, która zamyka światło naczynia i prowadzi do niedokrwiennej martwicy mięśnia. Nadciśnienie jest czynnikiem ryzyka miażdżycy, lecz nie bezpośrednią przyczyną; zator tętnicy płucnej wywołuje zawał płuca, a zapalenie naczyń wieńcowych jest rzadkie. Kluczowe pozostaje podłoże miażdżycowo-zakrzepowe.',
 NULL, NULL, 'e2025-1', '33'),
('pat-przed-006', 'PAT-PRZED',
 'Naciekanie nowotworu to:',
 '[
     {"id":"a","text":"sposób w jaki przerzutują niektóre nowotwory"},
     {"id":"b","text":"sposób w jaki wzrasta nowotwór, powodując niszczenie okolicznych tkanek"},
     {"id":"c","text":"pojawienie się ognisk nowotworowych niesąsiadujących bezpośrednio z danym nowotworem"},
     {"id":"d","text":"rozrost nowotworu w obrębie torebki bez przekraczania jej granic"},
     {"id":"e","text":"wytwarzanie nowych naczyń krwionośnych przez guz"}
   ]'::jsonb,
 'b',
 '**Naciekanie (inwazja)** to typowy dla nowotworów **złośliwych** sposób wzrostu polegający na **wnikaniu komórek w okoliczne tkanki i ich niszczeniu**, bez wyraźnej granicy i bez torebki. Jest wyrazem **miejscowej złośliwości** guza. Powstawanie odległych ognisk to **przerzutowanie (metastasis)**, wzrost w obrębie zachowanej torebki cechuje guzy **łagodne (rozprężający)**, a tworzenie nowych naczyń przez guz to **angiogeneza** – zjawisko odrębne.',
 NULL, NULL, 'e2025-1', '34'),
('pat-kra-007', 'PAT-KRA',
 'Zakrzep:',
 '[
     {"id":"a","text":"jest gładki i połyskujący"},
     {"id":"b","text":"powstaje za życia wewnątrznaczyniowo i po śmierci pozanaczyniowo"},
     {"id":"c","text":"powstaje tylko w żywym organizmie oraz jest kruchy i matowy"},
     {"id":"d","text":"powstaje wyłącznie pośmiertnie w świetle naczyń"},
     {"id":"e","text":"nie jest związany z aktywacją płytek krwi"}
   ]'::jsonb,
 'c',
 '**Zakrzep (thrombus)** powstaje **wewnątrznaczyniowo, za życia (przyżyciowo)**, z udziałem aktywacji **płytek krwi** i kaskady krzepnięcia (triada Virchowa). Jest **suchy, kruchy, matowy** i ściśle przylega do ściany naczynia. Odróżnia go to od **skrzepu pośmiertnego**, który jest **gładki, połyskujący, elastyczny** i niezwiązany ze ścianą naczynia. Aktywacja płytek jest dla powstania zakrzepu kluczowa, dlatego pozostałe opcje opisu są błędne.',
 NULL, NULL, 'e2025-1', '35'),
('pat-wst-002', 'PAT-WST',
 'Najczęstszą przyczyną martwicy Balsera jest:',
 '[
     {"id":"a","text":"ostre zapalenie trzustki"},
     {"id":"b","text":"niedokrwienie kończyny dolnej"},
     {"id":"c","text":"mechaniczny uraz tkanki podskórnej"},
     {"id":"d","text":"przewlekłe zapalenie wątroby"},
     {"id":"e","text":"zakażenie gronkowcowe skóry"}
   ]'::jsonb,
 'a',
 '**Martwica Balsera** to **martwica tkanki tłuszczowej (enzymatyczna)**, której najczęstszą przyczyną jest **ostre zapalenie trzustki**. Uwolnione enzymy trzustkowe (lipaza) trawią tłuszcz, a wolne kwasy tłuszczowe łączą się z wapniem, tworząc **ogniska saponifikacji** (białawożółte plamy). Niedokrwienie daje martwicę skrzepową, uraz – martwicę tłuszczową urazową, a zakażenie gronkowcowe – ropną; przyczyna trzustkowa jest najczęstsza.',
 NULL, NULL, 'e2025-1', '36'),
('pat-post-006', 'PAT-POST',
 'Podstawowym objawem rozrostu gruczołu krokowego jest/są:',
 '[
     {"id":"a","text":"krwiomocz makroskopowy"},
     {"id":"b","text":"ból okolicy lędźwiowej"},
     {"id":"c","text":"zaparcia"},
     {"id":"d","text":"zaburzenia mikcji"},
     {"id":"e","text":"nietrzymanie stolca"}
   ]'::jsonb,
 'd',
 '**Rozrost gruczołu krokowego (rozrost gruczołowo-mięśniowy stercza)** powoduje przede wszystkim **zaburzenia mikcji** – objawy z dolnych dróg moczowych: utrudnione rozpoczęcie mikcji, słaby strumień, częstomocz, naglące parcia i zaleganie moczu. Wynika to z ucisku rozrośniętej strefy przejściowej na **cewkę sterczową**. Rozrost dotyczy strefy przejściowej i **nie jest stanem przedrakowym** stercza. Krwiomocz czy ból to objawy nietypowe.',
 NULL, NULL, 'e2025-1', '37'),
('pat-nabl-008', 'PAT-NABL',
 'Objawami gruczolakoraka jelita grubego są:',
 '[
     {"id":"a","text":"zawsze masywny krwotok z odbytu w początkowym stadium"},
     {"id":"b","text":"wyłącznie objawy ogólne bez zmian rytmu wypróżnień"},
     {"id":"c","text":"żółtaczka mechaniczna jako pierwszy objaw"},
     {"id":"d","text":"wodobrzusze niezależnie od lokalizacji guza"},
     {"id":"e","text":"prawa połowa (początkowa) - niedokrwistość; lewa połowa (końcowa) - zaburzenia defekacji"}
   ]'::jsonb,
 'e',
 'Objawy **gruczolakoraka jelita grubego** zależą od jego lokalizacji. Guzy **prawej połowy** (kątnica, wstępnica) rosną w szerokim świetle i długo pozostają nieme – dają **przewlekłe, utajone krwawienie i niedokrwistość** z niedoboru żelaza. Guzy **lewej połowy** (zstępnica, esica) zwężają wąskie światło, powodując **zaburzenia defekacji** (zmiana rytmu, stolce ołówkowate) i objawy niedrożności. Stąd zależny od strony, dwojaki obraz kliniczny choroby.',
 NULL, NULL, 'e2025-1', '38'),
  -- [FLAGA: weryfikacja merytoryczna] oryginalny NR39
('pat-nien-006', 'PAT-NIEN',
 'Najczęstszy nowotwór złośliwy u dzieci:',
 '[
     {"id":"a","text":"kostniakomięsak (osteosarcoma)"},
     {"id":"b","text":"nerwiak zarodkowy (neuroblastoma)"},
     {"id":"c","text":"białaczka (ostra białaczka limfoblastyczna)"},
     {"id":"d","text":"chłoniak Hodgkina"},
     {"id":"e","text":"siatkówczak (retinoblastoma)"}
   ]'::jsonb,
 'c',
 'Najczęstszym nowotworem złośliwym wieku dziecięcego są **białaczki**, głównie **ostra białaczka limfoblastyczna (ALL)**, stanowiące około **1/3** wszystkich nowotworów u dzieci; kolejne pod względem częstości są guzy **ośrodkowego układu nerwowego**. Autor wskazał **kostniakomięsak (osteosarcoma)** – jest on najczęstszym pierwotnym **złośliwym nowotworem kości**, lecz nie najczęstszym nowotworem dzieci ogółem. Dlatego pozostawiono go jako wiarygodny dystraktor.',
 NULL, NULL, 'e2025-1', '39'),
('pat-zap-005', 'PAT-ZAP',
 'Najczęstsza postać promienicy to:',
 '[
     {"id":"a","text":"szyjno-twarzowa"},
     {"id":"b","text":"brzuszna"},
     {"id":"c","text":"płucna"},
     {"id":"d","text":"mózgowa"},
     {"id":"e","text":"skórna kończyn"}
   ]'::jsonb,
 'a',
 'Najczęstszą postacią **promienicy (actinomycosis)** jest postać **szyjno-twarzowa** (tzw. „twarda szczęka”), wywoływana przez beztlenową bakterię **Actinomyces israelii** bytującą w jamie ustnej. Szerzy się **przez ciągłość**, tworząc twarde nacieki, ropnie i **przetoki**, z których wydobywa się wydzielina z **druzami** (żółtawe ziarna). Postać brzuszna wiąże się z uszkodzeniem jelita (okolica wyrostka), a płucna z aspiracją – obie występują znacznie rzadziej.',
 NULL, NULL, 'e2025-1', '40'),
('pat-post-007', 'PAT-POST',
 'Marskość wątroby to stan związany z:',
 '[
     {"id":"a","text":"nasilonym przekrwieniem biernym bez zmian w utkaniu"},
     {"id":"b","text":"odkładaniem amyloidu w miąższu"},
     {"id":"c","text":"rozrostem nowotworowym hepatocytów"},
     {"id":"d","text":"włóknieniem struktury narządu z guzkami regeneracyjnymi"},
     {"id":"e","text":"stłuszczeniem prostym bez przebudowy"}
   ]'::jsonb,
 'd',
 '**Marskość wątroby (cirrhosis)** to nieodwracalna **przebudowa** narządu: rozległe **włóknienie** z tworzeniem **guzków regeneracyjnych** otoczonych pasmami tkanki łącznej. Prowadzi do **nadciśnienia wrotnego** i niewydolności wątroby oraz istotnie zwiększa ryzyko **raka wątrobowokomórkowego**. Samo przekrwienie bierne, stłuszczenie proste czy odkładanie amyloidu to odrębne zmiany, w których nie dochodzi do tej charakterystycznej guzkowej przebudowy zrębu narządu.',
 NULL, NULL, 'e2025-1', '41'),
('pat-kra-008', 'PAT-KRA',
 'Obrzęk płuc i kończyn dolnych wynikają z:',
 '[
     {"id":"a","text":"obu z niewydolności lewokomorowej"},
     {"id":"b","text":"obu z niewydolności prawokomorowej"},
     {"id":"c","text":"obrzęk płuc - prawokomorowa; obrzęk kończyn - lewokomorowa"},
     {"id":"d","text":"obu wyłącznie z hipoalbuminemii"},
     {"id":"e","text":"obrzęk płuc - niewydolność lewokomorowa; obrzęk kończyn - prawokomorowa"}
   ]'::jsonb,
 'e',
 '**Obrzęk płuc** wynika z **niewydolności lewokomorowej** – zastój cofa się do krążenia płucnego, podnosząc ciśnienie hydrostatyczne w naczyniach włosowatych pęcherzyków i powodując przesięk do światła. **Obrzęki kończyn dolnych** (oraz zastój w krążeniu dużym) są skutkiem **niewydolności prawokomorowej**. W niewydolności całego serca występują oba mechanizmy. Hipoalbuminemia daje obrzęki uogólnione innym torem – przez spadek ciśnienia onkotycznego osocza.',
 NULL, NULL, 'e2025-1', '42'),
('pat-wst-003', 'PAT-WST',
 'Do zmian wstecznych należą:',
 '[
     {"id":"a","text":"martwica i zanik"},
     {"id":"b","text":"przerost i rozrost"},
     {"id":"c","text":"regeneracja i naprawa"},
     {"id":"d","text":"metaplazja i hiperplazja"},
     {"id":"e","text":"ziarninowanie i bliznowacenie"}
   ]'::jsonb,
 'a',
 '**Zmiany wsteczne (regresywne)** to procesy prowadzące do **upośledzenia funkcji oraz utraty substancji** komórek i tkanek – należą do nich m.in. **martwica**, **zanik (atrofia)**, a także zwyrodnienia i spichrzania (np. amyloidoza). **Przerost, rozrost, regeneracja, naprawa, metaplazja** oraz **ziarninowanie i bliznowacenie** zalicza się natomiast do **zmian postępowych (rozplemowych)**. Jedynym zestawem opisującym zmiany wsteczne jest zatem martwica i zanik.',
 NULL, NULL, 'e2025-1', '43'),
('pat-wst-004', 'PAT-WST',
 'Cechą charakterystyczną torbieli prawdziwej jest:',
 '[
     {"id":"a","text":"brak ściany łącznotkankowej"},
     {"id":"b","text":"zawsze charakter nowotworowy"},
     {"id":"c","text":"wypełnienie wyłącznie krwią"},
     {"id":"d","text":"wyścielenie nabłonkiem od strony światła"},
     {"id":"e","text":"brak wyściółki nabłonkowej"}
   ]'::jsonb,
 'd',
 '**Torbiel prawdziwa (cystis)** to zamknięta przestrzeń, której ściana od strony światła jest **wysłana nabłonkiem**. Odróżnia ją to od **torbieli rzekomej (pseudocystis)**, pozbawionej wyściółki nabłonkowej – jamę ogranicza wówczas tkanka łączna lub zmieniony, otaczający miąższ. Torbiel nie musi mieć charakteru nowotworowego ani być wypełniona krwią; zawiera zwykle płyn, śluz lub treść wydzielniczą. Kluczową cechą różnicującą pozostaje obecność wyściółki nabłonkowej.',
 NULL, NULL, 'e2025-1', '44'),
('pat-post-008', 'PAT-POST',
 'Rozrost endometrium macicy:',
 '[
     {"id":"a","text":"zawsze prowadzi do raka błony śluzowej macicy"},
     {"id":"b","text":"jest wynikiem niedoboru estrogenów"},
     {"id":"c","text":"dzielimy go na rozrost z atypią i bez atypii"},
     {"id":"d","text":"nigdy nie współistnieje z atypią komórkową"},
     {"id":"e","text":"dotyczy wyłącznie kobiet po menopauzie bez znaczenia klinicznego"}
   ]'::jsonb,
 'c',
 '**Rozrost endometrium** wynika z **przewlekłej, niezrównoważonej stymulacji estrogenami** (np. cykle bezowulacyjne, otyłość, terapia estrogenowa) i dzieli się na postać **bez atypii** oraz **z atypią** (rozrost atypowy). Postać **atypowa** wiąże się z istotnie wyższym ryzykiem progresji do **raka endometrium** i traktowana jest jako stan przednowotworowy. Rozrost **nie zawsze** prowadzi jednak do raka i może występować także u kobiet w wieku rozrodczym.',
 NULL, NULL, 'e2025-1', '45');

-- 3) PRZELICZ LICZNIKI
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions WHERE topic_id IN ('PAT-KRA', 'PAT-WST', 'PAT-POST', 'PAT-PRZED', 'PAT-NABL', 'PAT-NIEN', 'PAT-ZAP') GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
