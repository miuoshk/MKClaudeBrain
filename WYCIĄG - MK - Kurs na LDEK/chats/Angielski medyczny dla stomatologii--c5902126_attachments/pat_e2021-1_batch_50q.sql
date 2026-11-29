-- ============================================================
-- BATCH: e2021-1  ·  stoma-patologia  (TRZECI batch patomorfologii)
-- Patomorfologia rok 2 stomatologia — 50 pytań, 7 tematów
-- Author: Claude            Date: 2026-06-11
-- Źródło: PATOMORSTO-e2021-1.txt (egzamin Darka, ID globalne 90-139)
-- source_code = oryginalny NR_LOKALNY (1-50) tego batcha
-- NUMERACJA ID kontynuuje po e2025-1 + e2024-1 (pat-kra od 022, pat-nabl od 015, itd.) - brak kolizji.
-- Walidacja: 50 pyt, numeracja źródła ciągła 1-50, klucz A-E=12/11/10/10/7, 5 opcji/pyt, brak duplikatów opcji.
-- Wyjaśnienia: wyczyszczone z meta-artefaktów (NR11, NR25: usunięto 'autor klucza / skrypt', rozbieżność z kluczem uczelnianym rozwiązana w treści).
-- UWAGA: NR2 i NR33 to treściowo to samo pytanie (leukopenia) z dwóch egzaminów - świadomy duplikat Darka, opcje shufflowane w UI.
-- ============================================================

-- 1) TOPIKI (istnieją; ON CONFLICT tylko odświeża metadane)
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
('pat-nabl-015', 'PAT-NABL',
 'Przykładem nowotworu łagodnego jest:',
 '[
     {"id":"a","text":"Fibroma"},
     {"id":"b","text":"Osteosarcoma"},
     {"id":"c","text":"Chondrosarcoma"},
     {"id":"d","text":"Liposarcoma"},
     {"id":"e","text":"Adenocarcinoma"}
   ]'::jsonb,
 'a',
 '**Fibroma (włókniak)** to nowotwór **łagodny** wywodzący się z tkanki łącznej włóknistej — końcówka **-oma** dodana do nazwy tkanki oznacza zmianę łagodną. Pozostałe opcje to nowotwory złośliwe: **osteosarcoma** (kostniakomięsak) i **chondrosarcoma** (chrzęstniakomięsak) oraz **liposarcoma** (tłuszczakomięsak) to mięsaki z tkanki mezenchymalnej (sufiks **-sarcoma**), a **adenocarcinoma** to złośliwy rak gruczołowy (sufiks **-carcinoma**). Reguła nazewnicza: -oma = łagodny, -sarcoma/-carcinoma = złośliwy.',
 NULL, NULL, 'e2021-1', '1'),
('pat-kra-022', 'PAT-KRA',
 'Zmniejszenie liczby leukocytów we krwi obwodowej nazywamy:',
 '[
     {"id":"a","text":"Leukocytozą"},
     {"id":"b","text":"Limfocytozą"},
     {"id":"c","text":"Eozynofilią"},
     {"id":"d","text":"Leukopenią"},
     {"id":"e","text":"Pancytopenią"}
   ]'::jsonb,
 'd',
 '**Leukopenia** to spadek liczby krwinek białych (**leukocytów**) poniżej normy — przedrostek **leuko-** (krwinka biała) + **-penia** (niedobór). **Leukocytoza** to przeciwieństwo — wzrost leukocytów. **Limfocytoza** i **eozynofilia** oznaczają wzrost odpowiednio limfocytów i granulocytów kwasochłonnych. **Pancytopenia** to obniżenie wszystkich trzech linii komórkowych krwi (krwinek białych, czerwonych i płytek), więc jest pojęciem szerszym niż sama leukopenia.',
 NULL, NULL, 'e2021-1', '2'),
('pat-nien-015', 'PAT-NIEN',
 'Nowotworem łagodnym nie jest:',
 '[
     {"id":"a","text":"Haemangioma"},
     {"id":"b","text":"Leiomyoma"},
     {"id":"c","text":"Rhabdomyoma"},
     {"id":"d","text":"Osteosarcoma"},
     {"id":"e","text":"Meningioma"}
   ]'::jsonb,
 'd',
 '**Osteosarcoma (kostniakomięsak)** to nowotwór **złośliwy** kości — sufiks **-sarcoma** wskazuje na mięsaka wywodzącego się z tkanki mezenchymalnej, produkującego osteoid. Pozostałe to nowotwory łagodne (sufiks **-oma**): **haemangioma** (naczyniak krwionośny), **leiomyoma** (mięśniak gładkokomórkowy), **rhabdomyoma** (mięśniak prążkowanokomórkowy) oraz **meningioma** (oponiak) — ten ostatni wywodzi się z opon i mimo lokalizacji w OUN jest histologicznie łagodny. Reguła: końcówka -oma oznacza zmianę łagodną.',
 NULL, NULL, 'e2021-1', '3'),
('pat-nien-016', 'PAT-NIEN',
 'Kostniakomięsak lokalizuje się najczęściej:',
 '[
     {"id":"a","text":"W czaszce"},
     {"id":"b","text":"W kości ramiennej proksymalnie"},
     {"id":"c","text":"W kości udowej dystalnie"},
     {"id":"d","text":"W miednicy"},
     {"id":"e","text":"W żebrach"}
   ]'::jsonb,
 'c',
 '**Kostniakomięsak (osteosarcoma)** najczęściej rozwija się w okolicy **przynasad kości długich** o najszybszym wzroście, czyli w okolicy stawu kolanowego — **dystalna część kości udowej** oraz proksymalna część kości piszczelowej. Szczyt zachorowań przypada na **2. dekadę życia** (okres intensywnego wzrostu kości). Lokalizacja w czaszce, miednicy czy żebrach jest znacznie rzadsza. Charakterystyczny radiologicznie jest objaw **trójkąta Codmana** i obraz „promieni słonecznych”.',
 NULL, NULL, 'e2021-1', '4'),
('pat-nabl-016', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym jelita grubego u osób dorosłych jest:',
 '[
     {"id":"a","text":"Melanoma"},
     {"id":"b","text":"Lymphoma"},
     {"id":"c","text":"Leiomyosarcoma"},
     {"id":"d","text":"Adenoma"},
     {"id":"e","text":"Adenocarcinoma"}
   ]'::jsonb,
 'e',
 '**Adenocarcinoma (gruczolakorak)** stanowi ok. **95%** nowotworów złośliwych jelita grubego — wywodzi się z nabłonka gruczołowego błony śluzowej, najczęściej w wyniku sekwencji **gruczolak–rak**. **Adenoma** (gruczolak) to zmiana łagodna (stan przedrakowy), nie złośliwa. **Melanoma**, **lymphoma** i **leiomyosarcoma** mogą wystąpić w jelicie, ale są bardzo rzadkie. Główne czynniki ryzyka to dieta ubogoresztkowa, polipy gruczolakowe i predyspozycje genetyczne (FAP, HNPCC).',
 NULL, NULL, 'e2021-1', '5'),
('pat-przed-008', 'PAT-PRZED',
 'Pojawienie się komórek morfologicznie i czynnościowo odmiennych od tkanki macierzystej, jednak w pełni zróżnicowanych morfologicznie i czynnościowo to:',
 '[
     {"id":"a","text":"Metaplazja"},
     {"id":"b","text":"Anaplazja"},
     {"id":"c","text":"Kataplazja"},
     {"id":"d","text":"Hyperplazja"},
     {"id":"e","text":"Dysplazja"}
   ]'::jsonb,
 'a',
 '**Metaplazja** to odwracalne zastąpienie jednego typu dojrzałej, zróżnicowanej tkanki innym dojrzałym typem (np. nabłonek walcowaty → płaski w przełyku Barretta lub odwrotnie). Kluczowe: komórki są **w pełni zróżnicowane**. **Anaplazja** i **kataplazja** oznaczają utratę zróżnicowania (cecha złośliwości). **Hyperplazja** to wzrost liczby komórek bez zmiany ich typu. **Dysplazja** to zaburzenie struktury z atypią — stan przejściowy ku nowotworowi, komórki nie są w pełni prawidłowe.',
 NULL, NULL, 'e2021-1', '6'),
('pat-nabl-017', 'PAT-NABL',
 'Najczęstsza lokalizacja narządowa przerzutów nowotworowych to:',
 '[
     {"id":"a","text":"Wątroba, płuca, skóra"},
     {"id":"b","text":"Wątroba, śledziona, nerki"},
     {"id":"c","text":"Wątroba, płuca, kości"},
     {"id":"d","text":"Skóra, płuca, mózg"},
     {"id":"e","text":"Wątroba, płuca, mózg"}
   ]'::jsonb,
 'c',
 'Najczęstszymi narządami przerzutów drogą krwionośną są **wątroba** i **płuca** — ze względu na bogate unaczynienie i funkcję filtra (układ wrotny → wątroba, krążenie żylne → płuca). **Kości** są kolejną typową lokalizacją, szczególnie dla raka piersi, stercza, płuca, nerki i tarczycy. **Śledziona** jest przerzutowana wyjątkowo rzadko (mimo bogatego unaczynienia). Przerzuty typowo są mnogie i świadczą o IV stopniu zaawansowania (M1 w klasyfikacji TNM).',
 NULL, NULL, 'e2021-1', '7'),
('pat-nien-017', 'PAT-NIEN',
 'Fałszywe stwierdzenie o chłoniaku Hodgkina to:',
 '[
     {"id":"a","text":"Jest to nowotwór złośliwy układu chłonnego"},
     {"id":"b","text":"Synonimem jest chłoniak ziarniczy"},
     {"id":"c","text":"Synonimem jest ziarnica złośliwa"},
     {"id":"d","text":"Wywodzi się z limfocytów B"},
     {"id":"e","text":"Wszystkie odpowiedzi są prawidłowe"}
   ]'::jsonb,
 'e',
 'Wszystkie podane stwierdzenia są **prawdziwe**, więc fałszywym („szukanym”) wyborem jest opcja E negująca ich poprawność. **Chłoniak Hodgkina** (synonimy: **chłoniak ziarniczy**, **ziarnica złośliwa**) to nowotwór złośliwy układu chłonnego, w którym komórki nowotworowe (**Reed-Sternberga**) wywodzą się z **limfocytów B** ośrodków rozmnażania węzła chłonnego. Charakterystyczne jest szerzenie się przez ciągłość do sąsiadujących grup węzłów.',
 NULL, NULL, 'e2021-1', '8'),
('pat-przed-009', 'PAT-PRZED',
 'Termin „dysplazja” oznacza:',
 '[
     {"id":"a","text":"Zespół zmian dotyczących struktury komórek i struktury tkankowej i jest stanem przejściowym między stanem prawidłowym a tkanką nowotworową"},
     {"id":"b","text":"Zmianę histologicznej struktury tkanki na inną, fizjologicznie niewystępującą w danym miejscu"},
     {"id":"c","text":"Nadmierny rozrost warstwy rozrodczej tkanki"},
     {"id":"d","text":"Przedostanie się nieprawidłowych komórek poza błonę podstawną"},
     {"id":"e","text":"Brak prawidłowej odpowiedzi"}
   ]'::jsonb,
 'a',
 '**Dysplazja** to zaburzenie obejmujące zarówno strukturę komórek (atypia: polimorfizm, hiperchromazja jąder, zwiększona liczba mitoz), jak i architekturę tkanki — stanowi **stan przejściowy** między tkanką prawidłową a nowotworem. Opcja B opisuje **metaplazję**, opcja C — **hiperplazję** (rozrost), a opcja D — **inwazję/naciekanie** (przekroczenie błony podstawnej, czyli już raka inwazyjnego). Dysplazja jest najlepszym przykładem stanu przedrakowego.',
 NULL, NULL, 'e2021-1', '9'),
('pat-kra-023', 'PAT-KRA',
 'Do powikłań miażdżycy nie należy:',
 '[
     {"id":"a","text":"Zawał serca"},
     {"id":"b","text":"Zawał mózgu"},
     {"id":"c","text":"Zawał śledziony"},
     {"id":"d","text":"Zawał nerki"},
     {"id":"e","text":"Wszystkie wymienione powyżej schorzenia mogą być powikłaniami miażdżycy"}
   ]'::jsonb,
 'e',
 'Wszystkie wymienione zawały (**serca, mózgu, śledziony, nerki**) mogą być następstwem **miażdżycy** — blaszki miażdżycowe zwężają światło tętnic i są źródłem materiału zakrzepowo-zatorowego prowadzącego do niedokrwienia i martwicy narządów. Dlatego poprawna jest opcja E obejmująca wszystkie. Miażdżyca dotyczy tętnic dużego i średniego kalibru (aorta, t. wieńcowe, mózgowe, nerkowe), a jej powikłaniem jest też tętniak i krytyczne niedokrwienie kończyn.',
 NULL, NULL, 'e2021-1', '10'),
  -- [info] NR11: oryginał Darka miał flagę; rozbieżność z kluczem uczelnianym rozwiązana w wyjaśnieniu
('pat-nabl-018', 'PAT-NABL',
 'Przełyk Barretta predysponuje do następującego nowotworu przełyku:',
 '[
     {"id":"a","text":"Raka gruczołowego"},
     {"id":"b","text":"Raka płaskonabłonkowego"},
     {"id":"c","text":"Raka olbrzymiokomórkowego"},
     {"id":"d","text":"Chłoniaka przełyku"},
     {"id":"e","text":"Do żadnego z powyższych"}
   ]'::jsonb,
 'a',
 '**Przełyk Barretta** to metaplazja gruczołowa — nabłonek wielowarstwowy płaski dolnego przełyku zostaje zastąpiony nabłonkiem **gruczołowym** typu jelitowego w wyniku przewlekłego drażnienia kwasem żołądkowym (GERD). Z tej metaplazji rozwija się **rak gruczołowy (adenocarcinoma)** przełyku — dlatego poprawna jest odpowiedź A. Rak płaskonabłonkowy wiąże się natomiast z paleniem i alkoholem, a nie z metaplazją Barretta.',
 NULL, NULL, 'e2021-1', '11'),
('pat-kra-024', 'PAT-KRA',
 'Najczęstszą przyczyną obrzęku płuc jest:',
 '[
     {"id":"a","text":"Ostra niewydolność prawej komory"},
     {"id":"b","text":"Ostra niewydolność lewej komory"},
     {"id":"c","text":"Zapalenie płuc"},
     {"id":"d","text":"Zatorowość płucna"},
     {"id":"e","text":"Zapalenie opłucnej z wysiękiem"}
   ]'::jsonb,
 'b',
 '**Ostra niewydolność lewej komory** jest najczęstszą przyczyną **obrzęku płuc** (ok. 60% przypadków) — niewydolna lewa komora nie nadąża z przepompowaniem krwi, co powoduje zastój wsteczny w krążeniu płucnym, wzrost ciśnienia w naczyniach włosowatych i przesięk płynu do pęcherzyków. **Niewydolność prawej komory** daje obrzęki obwodowe, nie płucne. Obrzęk płuc objawia się dusznością i różową, pienistą wydzieliną. To stan bezpośredniego zagrożenia życia.',
 NULL, NULL, 'e2021-1', '12'),
('pat-kra-025', 'PAT-KRA',
 'Przekrwienie bierne jest wynikiem:',
 '[
     {"id":"a","text":"Zwiększonego dopływu krwi do narządu"},
     {"id":"b","text":"Utrudnienia odpływu krwi z narządu"},
     {"id":"c","text":"Zwiększenia przepuszczalności naczyń w przekrwionym obszarze"},
     {"id":"d","text":"Może wystąpić przy zwiększonym zapotrzebowaniu tlenu w narządzie"},
     {"id":"e","text":"Prawidłowe A i D"}
   ]'::jsonb,
 'b',
 '**Przekrwienie bierne (zastoinowe)** wynika z **utrudnionego odpływu krwi żylnej** z narządu — krew zalega, narząd staje się sinawy (zwiększona ilość odtlenowanej hemoglobiny). Przykładem jest „wątroba muszkatołowa” w niewydolności prawokomorowej. Opcje A i D opisują **przekrwienie czynne (tętnicze)**, które wynika ze zwiększonego napływu krwi tętniczej (np. w zapaleniu, przy wysiłku) i daje żywoczerwony kolor. To kluczowe rozróżnienie między dwoma typami przekrwienia.',
 NULL, NULL, 'e2021-1', '13'),
('pat-kra-026', 'PAT-KRA',
 'Zwolnienie przepływu krwi w naczyniach, uszkodzenie śródbłonka lub ściany naczynia oraz nieprawidłowości w składzie krwi obwodowej to składowe triady:',
 '[
     {"id":"a","text":"Hassala"},
     {"id":"b","text":"Virchowa"},
     {"id":"c","text":"Balsera"},
     {"id":"d","text":"Langhansa"},
     {"id":"e","text":"Babińskiego"}
   ]'::jsonb,
 'b',
 '**Triada Virchowa** opisuje trzy czynniki sprzyjające powstaniu **zakrzepicy**: zwolnienie/zaburzenie przepływu krwi (zastój), uszkodzenie śródbłonka oraz nadkrzepliwość (zaburzenia składu krwi). Wystarczy jeden z nich, by zwiększyć ryzyko zakrzepu. Pozostałe nazwiska to dystraktory: ciałka **Hassala** (grasica), komórki **Langhansa** (ziarniniaki), objaw **Babińskiego** (neurologia). Triada Virchowa to podstawa zrozumienia patogenezy zakrzepicy żył głębokich i zatorowości.',
 NULL, NULL, 'e2021-1', '14'),
('pat-wst-011', 'PAT-WST',
 '49-letni mężczyzna przeszedł zawał mięśnia sercowego spowodowany nagłym zamknięciem światła lewej tętnicy wieńcowej zstępującej. Ten typ martwicy mięśnia sercowego jest:',
 '[
     {"id":"a","text":"Martwicą woskową"},
     {"id":"b","text":"Martwicą włóknikową"},
     {"id":"c","text":"Martwicą skrzepową"},
     {"id":"d","text":"Martwicą serowatą"},
     {"id":"e","text":"Martwicą rozpływną"}
   ]'::jsonb,
 'c',
 'W zawale mięśnia sercowego (i w zawałach wszystkich narządów **poza mózgiem**) występuje **martwica skrzepowa (denaturacyjna)** — niedokrwienie powoduje denaturację białek, zarys komórek pozostaje początkowo zachowany. **Martwica rozpływna** dotyczy mózgu (bogatego w lipidy, ubogiego w białko). **Martwica serowata** jest typowa dla gruźlicy, **woskowa (Zenkera)** — dla mięśni szkieletowych (np. w durze), a **włóknikowata** — dla ścian naczyń w nadciśnieniu i chorobach z autoagresji.',
 NULL, NULL, 'e2021-1', '15'),
('pat-wst-012', 'PAT-WST',
 'Amyloidoza to choroba, która należy do:',
 '[
     {"id":"a","text":"Nowotworów łagodnych"},
     {"id":"b","text":"Nowotworów złośliwych"},
     {"id":"c","text":"Zmian wstecznych o charakterze torbieli"},
     {"id":"d","text":"Zmian wstecznych o charakterze zwyrodnień białkowych"},
     {"id":"e","text":"Zmian postępowych"}
   ]'::jsonb,
 'd',
 '**Amyloidoza** to **zwyrodnienie białkowe** — pozakomórkowe odkładanie się nieprawidłowego, nierozpuszczalnego białka **amyloidu** o strukturze beta-harmonijki. Należy do **zmian wstecznych** (zwyrodnień). Amyloid barwi się czerwienią Kongo i daje charakterystyczną **jabłkowozieloną dwójłomność** w świetle spolaryzowanym. Odkłada się w nerkach, sercu, wątrobie, śledzionie, prowadząc do ich niewydolności. To nie nowotwór ani zmiana postępowa, lecz patologiczne gromadzenie białka.',
 NULL, NULL, 'e2021-1', '16'),
('pat-wst-013', 'PAT-WST',
 'Po kilku tygodniach unieruchomienia kończyny dolnej w gipsie doszło do zmniejszenia obwodu uda. Opisane zjawisko to przykład:',
 '[
     {"id":"a","text":"Aplazji"},
     {"id":"b","text":"Hipoplazji"},
     {"id":"c","text":"Przerostu"},
     {"id":"d","text":"Zaniku"},
     {"id":"e","text":"Rozrostu"}
   ]'::jsonb,
 'd',
 '**Zanik (atrofia)** to zmniejszenie objętości tkanki/narządu uprzednio prawidłowo wykształconego, na skutek zmniejszenia rozmiaru i/lub liczby komórek. Tu jest to **zanik z nieczynności** (brak obciążenia mięśni unieruchomionych w gipsie). **Aplazja** to brak rozwoju narządu, **hipoplazja** — niedorozwój (narząd nigdy nie osiągnął prawidłowej wielkości). **Przerost** i **rozrost** to zmiany postępowe (zwiększenie masy). Kluczowe: zanik dotyczy tkanki wcześniej prawidłowo rozwiniętej.',
 NULL, NULL, 'e2021-1', '17'),
('pat-nabl-019', 'PAT-NABL',
 'Rak płaskonabłonkowy płuca lokalizuje się najczęściej:',
 '[
     {"id":"a","text":"Przywnękowo"},
     {"id":"b","text":"Obwodowo"},
     {"id":"c","text":"W płatach szczytowych"},
     {"id":"d","text":"W płatach dolnych"},
     {"id":"e","text":"W tkance śródmiąższowej płuca"}
   ]'::jsonb,
 'a',
 '**Rak płaskonabłonkowy płuca** rozwija się typowo **centralnie/przywnękowo** — z nabłonka dużych oskrzeli, na podłożu metaplazji płaskonabłonkowej wywołanej dymem tytoniowym. Jest silnie związany z **paleniem papierosów**. Może dawać objaw rozpadu z jamą oraz zespoły paranowotworowe (hiperkalcemia – PTHrP). W przeciwieństwie do niego **gruczolakorak** lokalizuje się **obwodowo**. To klasyczne rozróżnienie lokalizacji raków płuca często sprawdzane na egzaminach.',
 NULL, NULL, 'e2021-1', '18'),
('pat-nabl-020', 'PAT-NABL',
 'Rak jelita grubego najczęściej przerzutuje do:',
 '[
     {"id":"a","text":"Płuc"},
     {"id":"b","text":"Krezki"},
     {"id":"c","text":"Wątroby"},
     {"id":"d","text":"Kości"},
     {"id":"e","text":"OUN"}
   ]'::jsonb,
 'c',
 '**Rak jelita grubego** przerzutuje najczęściej do **wątroby** drogą **żyły wrotnej** — krew żylna z jelita spływa układem wrotnym bezpośrednio do wątroby, która jest pierwszym filtrem dla komórek nowotworowych. Dopiero w dalszej kolejności pojawiają się przerzuty do płuc. Wyjątkiem jest rak dolnej części odbytnicy, który drogą żył odbytniczych dolnych może omijać wątrobę i dawać przerzuty do płuc. Wątroba to klasyczna pierwsza lokalizacja przerzutów raka kolorektalnego.',
 NULL, NULL, 'e2021-1', '19'),
('pat-nabl-021', 'PAT-NABL',
 'Najczęstszy typ histologiczny raka nerki to rak:',
 '[
     {"id":"a","text":"Podstawnokomórkowy"},
     {"id":"b","text":"Brodawkowaty"},
     {"id":"c","text":"Gruczołowy"},
     {"id":"d","text":"Jasnokomórkowy"},
     {"id":"e","text":"Urotelialny"}
   ]'::jsonb,
 'd',
 '**Rak jasnokomórkowy nerki (clear cell RCC)** stanowi ok. **70–80%** raków nerkowokomórkowych — wywodzi się z nabłonka **cewek krętych bliższych**, a jego komórki mają jasną, „pustą” cytoplazmę bogatą w lipidy i glikogen. Wiąże się z mutacją genu **VHL**. **Rak brodawkowaty** i chromofobny są rzadsze. **Rak urotelialny** dotyczy układu kielichowo-miedniczkowego (nie miąższu nerki). **Rak podstawnokomórkowy** to nowotwór skóry — dystraktor spoza tematu.',
 NULL, NULL, 'e2021-1', '20'),
('pat-kra-027', 'PAT-KRA',
 'Najczęstszą przyczyną zawału mięśnia sercowego jest:',
 '[
     {"id":"a","text":"Zator powietrzny"},
     {"id":"b","text":"Zator tłuszczowy"},
     {"id":"c","text":"Zator związany ze zmianami miażdżycowymi"},
     {"id":"d","text":"Skrzep biały"},
     {"id":"e","text":"Zakrzep czerwony"}
   ]'::jsonb,
 'c',
 'Najczęstszą przyczyną **zawału serca** jest **zakrzepica na podłożu miażdżycy** tętnic wieńcowych — pęknięcie niestabilnej blaszki miażdżycowej powoduje aktywację płytek i wytworzenie zakrzepu zamykającego światło naczynia, co prowadzi do niedokrwienia i martwicy skrzepowej mięśnia. **Zator powietrzny** i **tłuszczowy** to rzadkie mechanizmy w innych kontekstach (urazy, złamania). **Skrzep biały** (płytkowy) i **czerwony** (fibrynowo-erytrocytarny) to składowe zakrzepu, nie samodzielne przyczyny zawału.',
 NULL, NULL, 'e2021-1', '21'),
('pat-nien-018', 'PAT-NIEN',
 'Siatkówczaka kojarzymy z mutacją w genie:',
 '[
     {"id":"a","text":"PTEN"},
     {"id":"b","text":"RET"},
     {"id":"c","text":"RAS"},
     {"id":"d","text":"RB"},
     {"id":"e","text":"TP53"}
   ]'::jsonb,
 'd',
 '**Siatkówczak (retinoblastoma)** wiąże się z mutacją **antyonkogenu RB1** zlokalizowanego na chromosomie **13**. Gen RB koduje białko kontrolujące przejście cyklu komórkowego G1→S; jego inaktywacja (obu alleli – „two-hit” Knudsona) prowadzi do niekontrolowanej proliferacji. **TP53** to inny supresor („strażnik genomu”), **RET** kojarzymy z MEN2/rakiem rdzeniastym tarczycy, **RAS** to onkogen, a **PTEN** — supresor związany m.in. z zespołem Cowden. RB1 to klasyczny przykład antyonkogenu.',
 NULL, NULL, 'e2021-1', '22'),
('pat-kra-028', 'PAT-KRA',
 'Zator powstały w wyniku wędrówki czopa przeciwnie do prądu krwi to:',
 '[
     {"id":"a","text":"Zator wsteczny"},
     {"id":"b","text":"Zator prosty"},
     {"id":"c","text":"Zator skrzyżowany"},
     {"id":"d","text":"Zator tętniczy"},
     {"id":"e","text":"Zator septyczny"}
   ]'::jsonb,
 'a',
 '**Zator wsteczny (retrogradacyjny)** powstaje, gdy materiał zatorowy przemieszcza się **przeciwnie do kierunku przepływu krwi** — np. pod wpływem grawitacji lub gwałtownego wzrostu ciśnienia w jamie brzusznej (kaszel, parcie) w układzie żył bezzastawkowych. **Zator skrzyżowany (paradoksalny)** to przejście materiału z układu żylnego do tętniczego przez przeciek (np. drożny otwór owalny). **Zator septyczny** zawiera materiał zakaźny. Zator wsteczny to nietypowy kierunek wędrówki czopa.',
 NULL, NULL, 'e2021-1', '23'),
('pat-nien-019', 'PAT-NIEN',
 'Komórki Reed-Sternberga to komórki charakterystyczne dla:',
 '[
     {"id":"a","text":"Zapalenia tarczycy Hashimoto"},
     {"id":"b","text":"Gruźlicy"},
     {"id":"c","text":"Chłoniaka Hodgkina/ziarniczego"},
     {"id":"d","text":"Białaczki"},
     {"id":"e","text":"Chłoniaka nieziarniczego"}
   ]'::jsonb,
 'c',
 '**Komórki Reed-Sternberga** to nowotworowe komórki diagnostyczne dla **chłoniaka Hodgkina (ziarniczego)** — duże, dwu- lub wielojądrowe, z wyraźnymi jąderkami otoczonymi przejaśnieniem („sowie oczko”). Wywodzą się z limfocytów B ośrodków rozmnażania. W **gruźlicy** charakterystyczne są komórki Langhansa, w **Hashimoto** — naciek limfocytarny z grudkami chłonnymi. Chłoniaki **nieziarnicze** i **białaczki** nie zawierają komórek R-S. To patognomoniczny marker ziarnicy złośliwej.',
 NULL, NULL, 'e2021-1', '24'),
  -- [info] NR25: oryginał Darka miał flagę; rozbieżność z kluczem uczelnianym rozwiązana w wyjaśnieniu
('pat-zap-011', 'PAT-ZAP',
 'Komórka olbrzymia występująca w ziarniniakach posiada:',
 '[
     {"id":"a","text":"Liczne jądra"},
     {"id":"b","text":"Pojedyncze jądro z wieloma jąderkami"},
     {"id":"c","text":"Ciała tłuszczowe"},
     {"id":"d","text":"Liczne mitochondria"},
     {"id":"e","text":"Prawidłowe B i D"}
   ]'::jsonb,
 'a',
 'Komórka olbrzymia ziarniniaka (**komórka Langhansa**) to komórka **wielojądrowa** — powstaje z fuzji pobudzonych makrofagów i cechuje się obfitą cytoplazmą z **licznymi jądrami** ułożonymi „wianuszkowato” na obwodzie. To właśnie liczne jądra są jej cechą charakterystyczną. Opcje o pojedynczym jądrze, ciałach tłuszczowych czy licznych mitochondriach nie opisują tej komórki.',
 NULL, NULL, 'e2021-1', '25'),
('pat-zap-012', 'PAT-ZAP',
 'Promienica jest chorobą o etiologii:',
 '[
     {"id":"a","text":"Grzybiczej"},
     {"id":"b","text":"Bakteryjnej"},
     {"id":"c","text":"Wirusowej"},
     {"id":"d","text":"Pasożytniczej"},
     {"id":"e","text":"Nieustalonej"}
   ]'::jsonb,
 'b',
 '**Promienica (actinomycosis)** to przewlekłe zakażenie wywołane przez **bakterię** Gram-dodatnią z rodzaju **Actinomyces** (najczęściej A. israelii) — mimo mylącej nazwy sugerującej grzyba (-myces) jest to bakteria względnie beztlenowa, naturalny składnik flory jamy ustnej. Szerzy się przez ciągłość, tworząc nacieki i przetoki z wydzieliną zawierającą żółte „ziarna siarki” (druzy). Postać szyjno-twarzowa jest najczęstsza. Klasyczna pułapka egzaminacyjna — nazwa sugeruje grzyba, ale to bakteria.',
 NULL, NULL, 'e2021-1', '26'),
('pat-nien-020', 'PAT-NIEN',
 'Przez pojęcie „mięsak – sarcoma” należy rozumieć:',
 '[
     {"id":"a","text":"Każdy nowotwór złośliwy"},
     {"id":"b","text":"Nowotwór złośliwy wywodzący się z tkanki mezenchymalnej (tj. tkanek miękkich i szkieletowych)"},
     {"id":"c","text":"Nowotwór złośliwy wywodzący się z tkanki mięśniowej szkieletowej"},
     {"id":"d","text":"Nowotwory złośliwe i zmiany nowotworopodobne wywodzące się z tkanki łącznej"},
     {"id":"e","text":"Nowotwór łagodny z tkanki mięśniowej gładkiej"}
   ]'::jsonb,
 'b',
 '**Mięsak (sarcoma)** to złośliwy nowotwór pochodzenia **mezenchymalnego** — obejmuje tkanki miękkie (tłuszczowa, włóknista, mięśniowa, naczyniowa) oraz tkanki szkieletowe (kość, chrząstka). Opcja A jest zbyt szeroka (nowotwory nabłonkowe to raki, nie mięsaki). Opcja C zawęża tylko do mięśni szkieletowych (to rhabdomyosarcoma). Mięsaki szerzą się głównie drogą **krwionośną** (w odróżnieniu od raków – limfatyczną), są lite, beżowe, z rozległą martwicą. Najczęstszy mięsak dorosłych to liposarcoma.',
 NULL, NULL, 'e2021-1', '27'),
('pat-kra-029', 'PAT-KRA',
 'Zatory tłuszczowe najczęściej pojawiają się w wyniku:',
 '[
     {"id":"a","text":"Akumulacji tłuszczu w ścianie naczynia"},
     {"id":"b","text":"Przedostania się materiału z wód płodowych podczas porodu"},
     {"id":"c","text":"Hiperlipidemii"},
     {"id":"d","text":"Złamań dużych kości"},
     {"id":"e","text":"Żadna odpowiedź nie jest prawidłowa"}
   ]'::jsonb,
 'd',
 '**Zator tłuszczowy** powstaje najczęściej w wyniku **złamań kości długich** (np. udowej, piszczelowej) lub rozległych urazów tkanki tłuszczowej — szpik kostny i tkanka tłuszczowa uwalniają kropelki tłuszczu do uszkodzonych naczyń żylnych, które docierają do płuc i krążenia. Zespół zatoru tłuszczowego objawia się dusznością, zaburzeniami świadomości i wybroczynami. Opcja B opisuje **zator wodami płodowymi**, opcja A — patogenezę miażdżycy, a hiperlipidemia sama w sobie nie powoduje zatoru.',
 NULL, NULL, 'e2021-1', '28'),
('pat-przed-010', 'PAT-PRZED',
 'Do stanów i zmian przednowotworowych nie należy:',
 '[
     {"id":"a","text":"Gruczolak jelita grubego"},
     {"id":"b","text":"Dysplazja nabłonka tarczy szyjki macicy"},
     {"id":"c","text":"Rak podstawnokomórkowy skóry"},
     {"id":"d","text":"Dysplazja nabłonka jamy ustnej"},
     {"id":"e","text":"Marskość wątroby"}
   ]'::jsonb,
 'c',
 '**Rak podstawnokomórkowy skóry** to już **nowotwór** (miejscowo złośliwy), a nie stan przednowotworowy — dlatego nie należy do tej grupy. Pozostałe to klasyczne stany przedrakowe: **gruczolak jelita grubego** (sekwencja gruczolak–rak), **dysplazja** nabłonka szyjki macicy i jamy ustnej (zmiany przedrakowe) oraz **marskość wątroby** (predysponuje do raka wątrobowokomórkowego). Stan przedrakowy to zmiana zwiększająca ryzyko nowotworu, ale jeszcze nim nie będąca — rak już tym progiem jest.',
 NULL, NULL, 'e2021-1', '29'),
('pat-kra-030', 'PAT-KRA',
 'Najczęstszą konsekwencją ogniska krwotocznego w mózgu jest:',
 '[
     {"id":"a","text":"Powstanie blizny łącznotkankowej"},
     {"id":"b","text":"Brak konsekwencji - cofnięcie się zmian bez pozostawienia śladu"},
     {"id":"c","text":"Powstanie jamy poudarowej, pokrwotocznej"},
     {"id":"d","text":"Powstanie krwiaka mózgu"},
     {"id":"e","text":"Powstanie siniaka mózgu"}
   ]'::jsonb,
 'c',
 'W mózgu zachodzi **martwica rozpływna**, więc po uprzątnięciu mas martwiczych i wynaczynionej krwi przez makrofagi (ok. 3 tygodnie) powstaje **jama poudarowa/pokrwotoczna** wypełniona płynem. W OUN **nie tworzy się blizna łącznotkankowa** (brak fibroblastów typowej tkanki łącznej — zachodzi glejoza). Opcja D i E mylą następstwo (jama) z samym wynaczynieniem. To kluczowa różnica między gojeniem w mózgu a w innych narządach, gdzie powstaje blizna.',
 NULL, NULL, 'e2021-1', '30'),
('pat-post-014', 'PAT-POST',
 'Do zmian postępowych nie zalicza się:',
 '[
     {"id":"a","text":"Odrostu"},
     {"id":"b","text":"Zaniku"},
     {"id":"c","text":"Naprawy"},
     {"id":"d","text":"Rozrostu"},
     {"id":"e","text":"Przerostu"}
   ]'::jsonb,
 'b',
 '**Zanik (atrofia)** to **zmiana wsteczna** — zmniejszenie objętości tkanki, a nie zmiana postępowa. Zmiany postępowe to procesy „zwiększające” masę lub odbudowujące tkankę: **rozrost** (hiperplazja – wzrost liczby komórek), **przerost** (hipertrofia – wzrost rozmiaru komórek), **naprawa** (regeneracja/gojenie) oraz **odrost** (odtworzenie utraconej struktury). Zanik jako jedyny oznacza „cofnięcie się” i należy do zmian wstecznych obok zwyrodnień, martwic i torbieli.',
 NULL, NULL, 'e2021-1', '31'),
('pat-nabl-022', 'PAT-NABL',
 'Do nowotworów miejscowo złośliwych należy:',
 '[
     {"id":"a","text":"Szkliwiak"},
     {"id":"b","text":"Gruczolakorak"},
     {"id":"c","text":"Rak podstawnokomórkowy skóry"},
     {"id":"d","text":"Rak płaskonabłonkowy skóry"},
     {"id":"e","text":"A i C"}
   ]'::jsonb,
 'e',
 '**Nowotwory miejscowo złośliwe** naciekają i niszczą otoczenie (jak złośliwe), ale praktycznie **nie dają przerzutów**. Należą tu zarówno **szkliwiak (ameloblastoma)** — zębopochodny nowotwór żuchwy, jak i **rak podstawnokomórkowy skóry (BCC)** — stąd poprawna E (A i C). **Gruczolakorak** i **rak płaskonabłonkowy skóry** to nowotwory w pełni złośliwe, dające przerzuty. Inne klasyczne przykłady miejscowo złośliwych to gruczolak wielopostaciowy ślinianki. Klucz różnicujący: naciekanie bez przerzutów.',
 NULL, NULL, 'e2021-1', '32'),
('pat-kra-031', 'PAT-KRA',
 'Zmniejszenie liczby leukocytów we krwi obwodowej nazywamy:',
 '[
     {"id":"a","text":"Leukocytozą"},
     {"id":"b","text":"Limfocytozą"},
     {"id":"c","text":"Eozynofilią"},
     {"id":"d","text":"Leukopenią"},
     {"id":"e","text":"Pancytopenią"}
   ]'::jsonb,
 'd',
 '**Leukopenia** oznacza spadek liczby leukocytów (krwinek białych) poniżej normy — od **leuko-** (biały) + **-penia** (niedobór). **Leukocytoza** to wzrost leukocytów. **Limfocytoza** i **eozynofilia** to wzrost konkretnych subpopulacji (limfocytów, eozynofilów). **Pancytopenia** obejmuje obniżenie wszystkich trzech linii (białokrwinkowej, czerwonokrwinkowej i płytkowej), więc jest szersza niż izolowana leukopenia. Leukopenia zwiększa podatność na zakażenia, zwłaszcza przy neutropenii.',
 NULL, NULL, 'e2021-1', '33'),
('pat-nabl-023', 'PAT-NABL',
 'Wybierz zdanie fałszywie opisujące szkliwiaka:',
 '[
     {"id":"a","text":"Jest to nowotwór zębopochodny"},
     {"id":"b","text":"Rozwija się z przetrwałych elementów narządu szkliwotwórczego"},
     {"id":"c","text":"Lokalizuje się głównie w żuchwie"},
     {"id":"d","text":"Może naciekać otaczające tkanki i dawać wznowy"},
     {"id":"e","text":"Jest to nowotwór łagodny"}
   ]'::jsonb,
 'e',
 'Zdanie fałszywe to E — **szkliwiak (ameloblastoma)** jest nowotworem **miejscowo złośliwym**, a nie łagodnym: nacieka otaczające tkanki i daje wznowy, choć rzadko przerzutuje. Prawdziwe są pozostałe: jest **zębopochodny**, rozwija się z resztek **narządu szkliwotwórczego**, lokalizuje się głównie w **żuchwie** (okolica kąta i trzonu). Mimo nazwy nie tworzy szkliwa ani zębiny. Wymaga radykalnego leczenia chirurgicznego ze względu na skłonność do nawrotów.',
 NULL, NULL, 'e2021-1', '34'),
('pat-zap-013', 'PAT-ZAP',
 'Prosówka to postać gruźlicy, która:',
 '[
     {"id":"a","text":"Zajmuje głównie węzły śródpiersia"},
     {"id":"b","text":"Jest efektem rozsiewu prątków gruźlicy w organizmie"},
     {"id":"c","text":"Ogranicza się do jednego płuca"},
     {"id":"d","text":"Zajmuje typowo krtań i jamę ustną"},
     {"id":"e","text":"W ogóle nie reaguje na leczenie przeciwprątkowe"}
   ]'::jsonb,
 'b',
 '**Gruźlica prosówkowa (uogólniona)** powstaje wskutek **krwiopochodnego rozsiewu prątków** w organizmie, szczególnie u osób z obniżoną odpornością — daje rozsiane drobne ogniska wielkości ziarna prosa (1–2 mm). Może zajmować OUN, narząd wzroku, śledzionę, wątrobę, nerki, układ kostny i jelita, a nie ograniczać się do jednego płuca czy węzłów. Reaguje na leczenie przeciwprątkowe. Nazwa pochodzi od podobieństwa ognisk do ziaren prosa (łac. milium).',
 NULL, NULL, 'e2021-1', '35'),
('pat-przed-011', 'PAT-PRZED',
 'Leukoplakia – wskaż prawidłowe:',
 '[
     {"id":"a","text":"To rogowacenie nabłonka wielowarstwowego płaskiego normalnie nierogowaciejącego"},
     {"id":"b","text":"Pojawia się na błonie śluzowej np. w jamie ustnej"},
     {"id":"c","text":"Jest stanem przednowotworowym, z którego może rozwinąć się rak płaskonabłonkowy np. jamy ustnej"},
     {"id":"d","text":"Prawidłowe odpowiedzi A, B"},
     {"id":"e","text":"Prawidłowe odpowiedzi A, B i C"}
   ]'::jsonb,
 'e',
 'Wszystkie trzy stwierdzenia są prawdziwe, więc poprawna jest E. **Leukoplakia** (rogowacenie białe) to kliniczne określenie białych, dobrze odgraniczonych plam — odpowiada **rogowaceniu nabłonka wielowarstwowego płaskiego** normalnie nierogowaciejącego, pojawia się na **błonach śluzowych** (jama ustna, krtań, srom). Z towarzyszącą **dysplazją** jest **stanem przednowotworowym**, z którego może rozwinąć się **rak płaskonabłonkowy**. Wymaga obserwacji i ewentualnej biopsji.',
 NULL, NULL, 'e2021-1', '36'),
('pat-zap-014', 'PAT-ZAP',
 'Zachłystowe zapalenie płuc ma zwykle charakter:',
 '[
     {"id":"a","text":"Płatowy"},
     {"id":"b","text":"Odoskrzelowy"},
     {"id":"c","text":"Śródmiąższowy"},
     {"id":"d","text":"Rozlany"},
     {"id":"e","text":"Brak prawidłowej odpowiedzi"}
   ]'::jsonb,
 'b',
 '**Zachłystowe zapalenie płuc** ma zwykle charakter **odoskrzelowy (bronchopneumonia)** — zaaspirowana treść (z jamy ustnej, żołądka) z bakteriami beztlenowymi dostaje się drogą oskrzeli, dając wieloogniskowe nacieki wokół oskrzelików, często z tendencją do tworzenia ropni. Lokalizuje się typowo w segmentach zależnych od pozycji ciała. **Zapalenie płatowe** wywołuje głównie pneumokok i obejmuje cały płat. **Śródmiąższowe** jest typowe dla wirusów i atypowych patogenów (Mycoplasma).',
 NULL, NULL, 'e2021-1', '37'),
('pat-nien-021', 'PAT-NIEN',
 'Pojęcie Lipoma oznacza:',
 '[
     {"id":"a","text":"Nowotwór złośliwy tkanki tłuszczowej"},
     {"id":"b","text":"Nowotwór łagodny tkanki tłuszczowej"},
     {"id":"c","text":"Zmianę odczynową z tkanki tłuszczowej"},
     {"id":"d","text":"Nowotwór łagodny tkanki włóknistej"},
     {"id":"e","text":"Nowotwór łagodny tkanki naczyniowej"}
   ]'::jsonb,
 'b',
 '**Lipoma (tłuszczak)** to najczęstszy **łagodny** nowotwór tkanki miękkiej, zbudowany z dojrzałych adipocytów — sufiks **-oma** od tkanki tłuszczowej (lipo-) wskazuje na zmianę łagodną. Jest dobrze odgraniczony, otorebkowany, miękki, ruchomy. Złośliwym odpowiednikiem jest **liposarcoma** (tłuszczakomięsak) — opcja A. Nowotwór łagodny tkanki włóknistej to **fibroma**, a naczyniowej — **haemangioma**. Tłuszczak praktycznie nigdy nie ulega zezłośliwieniu.',
 NULL, NULL, 'e2021-1', '38'),
('pat-post-015', 'PAT-POST',
 'Powiększenie się tkanki lub narządu w następstwie zwiększania się liczby komórek miąższu to:',
 '[
     {"id":"a","text":"Rozrost"},
     {"id":"b","text":"Przerost"},
     {"id":"c","text":"Hyperplazja"},
     {"id":"d","text":"Prawidłowe A i C"},
     {"id":"e","text":"Prawidłowe B i C"}
   ]'::jsonb,
 'd',
 'Powiększenie narządu przez **zwiększenie liczby komórek** to **rozrost**, którego synonimem jest **hyperplazja** — stąd poprawna D (A i C). **Przerost (hipertrofia)** to powiększenie wynikające ze wzrostu **rozmiaru** komórek (bez zmiany ich liczby), np. przerost mięśnia sercowego czy mięśni szkieletowych przy treningu. Oba procesy często współistnieją (np. ciężarna macica). Kluczowe rozróżnienie: rozrost = więcej komórek, przerost = większe komórki.',
 NULL, NULL, 'e2021-1', '39'),
('pat-nabl-024', 'PAT-NABL',
 'Najczęstszy nowotwór złośliwy Polek to:',
 '[
     {"id":"a","text":"Rak piersi"},
     {"id":"b","text":"Rak jajnika"},
     {"id":"c","text":"Rak jelita grubego"},
     {"id":"d","text":"Rak płuca"},
     {"id":"e","text":"Rak szyjki macicy"}
   ]'::jsonb,
 'a',
 '**Rak piersi** jest najczęstszym nowotworem złośliwym u kobiet w Polsce pod względem zachorowalności. Nie jest jednak pierwszą przyczyną zgonów onkologicznych u kobiet — tą jest **rak płuca** (różnica między zachorowalnością a umieralnością). Czynniki ryzyka raka piersi to wiek, czynniki hormonalne, mutacje **BRCA1/BRCA2**, wczesna pierwsza miesiączka i późna menopauza. Badania przesiewowe (mammografia) poprawiają wczesne wykrywanie i rokowanie.',
 NULL, NULL, 'e2021-1', '40'),
('pat-nabl-025', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym mężczyzn w Polsce jest:',
 '[
     {"id":"a","text":"Rak żołądka"},
     {"id":"b","text":"Rak stercza"},
     {"id":"c","text":"Rak jelita grubego"},
     {"id":"d","text":"Chłoniak"},
     {"id":"e","text":"Rak płuca"}
   ]'::jsonb,
 'b',
 '**Rak gruczołu krokowego (stercza)** jest od 2016 r. najczęstszym nowotworem złośliwym u mężczyzn w Polsce pod względem zachorowalności, wyprzedzając raka płuca. Najczęstszy typ histologiczny to **gruczolakorak** wywodzący się ze strefy obwodowej gruczołu. Markerem jest **PSA**. Mimo wysokiej zachorowalności pierwszą przyczyną zgonów onkologicznych u mężczyzn pozostaje **rak płuca** (gorsze rokowanie). Rozrost gruczolakowaty stercza (BPH) nie jest stanem przedrakowym.',
 NULL, NULL, 'e2021-1', '41'),
('pat-nabl-026', 'PAT-NABL',
 'Najczęstszym nowotworem złośliwym będącym przyczyną zgonów z powodów onkologicznych w Polsce jest:',
 '[
     {"id":"a","text":"Rak piersi u kobiet i rak stercza u mężczyzn"},
     {"id":"b","text":"Rak jelita grubego u obu płci"},
     {"id":"c","text":"Rak płuca u obu płci"},
     {"id":"d","text":"Rak piersi u kobiet i rak płuca u mężczyzn"},
     {"id":"e","text":"Rak jajnika u kobiet i rak pęcherza moczowego u mężczyzn"}
   ]'::jsonb,
 'c',
 '**Rak płuca** jest pierwszą przyczyną zgonów onkologicznych u **obu płci** w Polsce — mimo że pod względem zachorowalności u kobiet dominuje rak piersi, a u mężczyzn rak stercza. Wynika to ze złego rokowania raka płuca (późne wykrycie, agresywny przebieg). To klasyczna pułapka: trzeba odróżnić **zachorowalność** (najczęstsze rozpoznania) od **umieralności** (najczęstsze zgony). Główny czynnik ryzyka raka płuca to palenie tytoniu.',
 NULL, NULL, 'e2021-1', '42'),
('pat-zap-015', 'PAT-ZAP',
 'Choroba Hashimoto przebiega najczęściej z:',
 '[
     {"id":"a","text":"Niedoczynnością tarczycy"},
     {"id":"b","text":"Ziarniniakowym uszkodzeniem tarczycy"},
     {"id":"c","text":"Eutyreozą"},
     {"id":"d","text":"Ostrym ropnym zniszczeniem tarczycy"},
     {"id":"e","text":"Prawidłowe A i D"}
   ]'::jsonb,
 'a',
 '**Choroba Hashimoto** (przewlekłe limfocytarne zapalenie tarczycy) to najczęstsza przyczyna **niedoczynności tarczycy** — autoimmunologiczne niszczenie tyreocytów przez naciek limfocytarny prowadzi do stopniowego spadku produkcji hormonów. Obecne są przeciwciała **anty-TPO** i anty-Tg. Nie jest to zapalenie ziarniniakowe (to de Quervain) ani ropne. Histologicznie: naciek limfocytarny z grudkami chłonnymi i komórki oksyfilne Hürthle''a. Predysponuje do chłoniaka i raka brodawkowatego tarczycy.',
 NULL, NULL, 'e2021-1', '43'),
('pat-nabl-027', 'PAT-NABL',
 'Czynniki ryzyka raka płaskonabłonkowego przełyku:',
 '[
     {"id":"a","text":"Palenie papierosów"},
     {"id":"b","text":"Metaplazja jelitowa przełyku"},
     {"id":"c","text":"Nadużywanie alkoholu"},
     {"id":"d","text":"Prawidłowe A i C"},
     {"id":"e","text":"Prawidłowe A, B i C"}
   ]'::jsonb,
 'd',
 'Czynnikami ryzyka **raka płaskonabłonkowego przełyku** są **palenie papierosów** i **nadużywanie alkoholu** (synergistyczne działanie) — stąd poprawna D (A i C). **Metaplazja jelitowa** (przełyk Barretta) jest natomiast czynnikiem ryzyka **gruczolakoraka**, a nie raka płaskonabłonkowego — dlatego opcja E jest błędna. Rak płaskonabłonkowy lokalizuje się typowo w górnej i środkowej części przełyku, a gruczolakorak — w dolnej. Inne czynniki ryzyka SCC to gorące napoje i niedobory żywieniowe.',
 NULL, NULL, 'e2021-1', '44'),
('pat-zap-016', 'PAT-ZAP',
 'Do objawów podstawowych zapalenia nie należy:',
 '[
     {"id":"a","text":"Anemia"},
     {"id":"b","text":"Zaczerwienienie (rubor)"},
     {"id":"c","text":"Ocieplenie (calor)"},
     {"id":"d","text":"Ból (dolor)"},
     {"id":"e","text":"Obrzęk (tumor)"}
   ]'::jsonb,
 'a',
 '**Anemia (niedokrwistość)** nie należy do podstawowych miejscowych objawów zapalenia. Klasyczne objawy zapalenia (cechy Celsusa-Galena) to: **rubor** (zaczerwienienie), **calor** (ocieplenie), **dolor** (ból), **tumor** (obrzęk) oraz piąta cecha **functio laesa** (upośledzenie funkcji). Wynikają one z rozszerzenia naczyń, zwiększonej przepuszczalności i wysięku. Anemia może być wynikiem przewlekłego zapalenia (niedokrwistość chorób przewlekłych), ale nie jest jego miejscowym objawem podstawowym.',
 NULL, NULL, 'e2021-1', '45'),
('pat-nien-022', 'PAT-NIEN',
 'Pojęcie "Hibernoma" oznacza:',
 '[
     {"id":"a","text":"Nowotwór złośliwy tkanki tłuszczowej brunatnej"},
     {"id":"b","text":"Nowotwór łagodny tkanki tłuszczowej brunatnej"},
     {"id":"c","text":"Zmianę odczynową tkanki tłuszczowej"},
     {"id":"d","text":"Nowotwór łagodny tkanki włóknistej"},
     {"id":"e","text":"Nowotwór łagodny tkanki naczyniowej"}
   ]'::jsonb,
 'b',
 '**Hibernoma** to rzadki **łagodny** nowotwór wywodzący się z **brunatnej tkanki tłuszczowej** (ang. brown fat) — nazwa pochodzi od skojarzenia z tkanką tłuszczową zwierząt zapadających w sen zimowy (hibernację). Sufiks **-oma** wskazuje na zmianę łagodną. Komórki mają charakterystyczną wielowodniczkową, ziarnistą cytoplazmę bogatą w mitochondria. Zwykłym tłuszczakiem (z tłuszczu żółtego) jest lipoma. Hibernoma jest dobrze odgraniczona, nie daje przerzutów i ma doskonałe rokowanie.',
 NULL, NULL, 'e2021-1', '46'),
('pat-nabl-028', 'PAT-NABL',
 'Rak jest to:',
 '[
     {"id":"a","text":"Nowotwór łagodny tkanki nabłonkowej"},
     {"id":"b","text":"Nowotwór złośliwy tkanki mezenchymalnej"},
     {"id":"c","text":"Każdy nowotwór złośliwy niezależnie od pochodzenia"},
     {"id":"d","text":"Nowotwór złośliwy tkanki mięśniowej"},
     {"id":"e","text":"Nowotwór złośliwy tkanki nabłonkowej"}
   ]'::jsonb,
 'e',
 '**Rak (carcinoma)** to nowotwór **złośliwy** wywodzący się z tkanki **nabłonkowej** — pokrywającej (np. naskórek, nabłonek dróg oddechowych) lub gruczołowej. Złośliwy nowotwór tkanki **mezenchymalnej** to **mięsak (sarcoma)** — opcja B. Nie każdy nowotwór złośliwy jest rakiem (opcja C błędna — chłoniaki, białaczki, mięsaki to też nowotwory złośliwe, ale nie raki). Raki szerzą się głównie drogą **limfatyczną**, mięsaki — krwionośną. To podstawowe rozróżnienie onkologiczne.',
 NULL, NULL, 'e2021-1', '47'),
('pat-zap-017', 'PAT-ZAP',
 'Zdanie fałszywie opisujące zapalenie swoiste to:',
 '[
     {"id":"a","text":"Synonimem zapalenia swoistego jest zapalenie ziarniniakowe"},
     {"id":"b","text":"Do zapaleń swoistych należą między innymi gruźlica i sarkoidoza"},
     {"id":"c","text":"Synonimem zapalenia swoistego jest zapalenie z autoagresji"},
     {"id":"d","text":"W zapaleniach swoistych występują ziarniniaki"},
     {"id":"e","text":"W ziarniniakach występują komórki olbrzymie"}
   ]'::jsonb,
 'c',
 'Zdanie fałszywe to C — **zapalenie swoiste** NIE jest tożsame z zapaleniem z autoagresji. Zapalenie swoiste (**ziarniniakowe**) to takie, w którym obraz morfologiczny pozwala ustalić przyczynę; charakteryzuje się obecnością **ziarniniaków** zawierających komórki olbrzymie (Langhansa). Należą tu **gruźlica** i **sarkoidoza**. Zapalenie z autoagresji (np. Hashimoto) to odrębna kategoria oparta na mechanizmie autoimmunologicznym. Pozostałe stwierdzenia (A, B, D, E) są prawdziwe.',
 NULL, NULL, 'e2021-1', '48'),
('pat-zap-018', 'PAT-ZAP',
 'Do zapaleń ziarniniakowych należy:',
 '[
     {"id":"a","text":"Gruźlica i sarkoidoza"},
     {"id":"b","text":"Zapalenie płatowe płuc"},
     {"id":"c","text":"Zachłystowe zapalenie płuc"},
     {"id":"d","text":"Ostre ropne zapalenie wyrostka robaczkowego"},
     {"id":"e","text":"Zapalenie odoskrzelowe płuc"}
   ]'::jsonb,
 'a',
 'Do zapaleń **ziarniniakowych (swoistych)** należą **gruźlica** i **sarkoidoza** — oba przebiegają z tworzeniem ziarniniaków zawierających komórki nabłonkowate, limfocyty i komórki olbrzymie Langhansa. Różnica: w gruźlicy obecna jest **martwica serowata**, w sarkoidozie jej brak. Pozostałe opcje to zapalenia **wysiękowe** (płatowe, odoskrzelowe, zachłystowe zapalenie płuc) lub ropne (wyrostek), które nie tworzą ziarniniaków. Inne zapalenia ziarniniakowe to kiła, trąd, choroba kociego pazura.',
 NULL, NULL, 'e2021-1', '49'),
('pat-zap-019', 'PAT-ZAP',
 'Przykładem zapalenia z autoagresji jest:',
 '[
     {"id":"a","text":"Zapalenie tarczycy Hashimoto"},
     {"id":"b","text":"Gruźlica"},
     {"id":"c","text":"Sarkoidoza"},
     {"id":"d","text":"Zapalenie płatowe płuc"},
     {"id":"e","text":"Promienica"}
   ]'::jsonb,
 'a',
 '**Zapalenie tarczycy Hashimoto** to klasyczny przykład zapalenia **z autoagresji (autoimmunologicznego)** — układ odpornościowy wytwarza przeciwciała (anty-TPO, anty-Tg) i nacieka tarczycę limfocytami, niszcząc tyreocyty i prowadząc do niedoczynności. **Gruźlica** i **sarkoidoza** to zapalenia ziarniniakowe (swoiste), **zapalenie płatowe płuc** — wysiękowe (pneumokokowe), a **promienica** — bakteryjne (Actinomyces). Zapalenia z autoagresji wynikają z utraty tolerancji immunologicznej wobec własnych antygenów.',
 NULL, NULL, 'e2021-1', '50');

-- 3) PRZELICZ LICZNIKI (e2025-1 + e2024-1 + e2021-1)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions WHERE topic_id IN ('PAT-KRA', 'PAT-WST', 'PAT-POST', 'PAT-PRZED', 'PAT-NABL', 'PAT-NIEN', 'PAT-ZAP') GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
