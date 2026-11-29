-- ============================================================
-- HISTOLOGIA — Batch HISLEK-e2024-1
-- Źródło: LDEK 2024 sesja 1
-- Liczba pytań: 60  (globalne ID 120–179)
-- Numeracja topic-level kontynuowana od batchy 1+2
-- ============================================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id,
  explanation, source_exam, source_code, question_type, is_active
)
VALUES

-- Q120 | HIST-18-013 | Gruczoły wewnątrzwydzielnicze | Oksytocyna — ejekcja mleka
('HIST-18-013', 'HIST-18',
 'Indukuje skurcz komórek mioepitelialnych w gruczole mlekowym, co umożliwia ejekcję mleka:',
 '[{"id":"a","text":"Oksytocyna"},{"id":"b","text":"Wazopresyna"},{"id":"c","text":"ACTH"},{"id":"d","text":"TSH"},{"id":"e","text":"Epinefryna"}]'::jsonb,
 'a',
 $E$**Oksytocyna** to nonapeptyd syntetyzowany w **jądrze przykomorowym** (głównie) i nadwzrokowym podwzgórza, magazynowany w **tylnym płacie przysadki (neurohypophysis)** w ziarnistościach Herringa. Wydzielana w odpowiedzi na **ssanie sutka** (odruch neuroendokrynny) i rozciągnięcie szyjki macicy. Działa na receptory **OTR** (Gq, IP3 → wzrost Ca²⁺) komórek **mioepitelialnych pęcherzyków gruczołu mlekowego** (skurcz → ejekcja mleka) oraz **mięśniówki macicy** (skurcze porodowe). **Wazopresyna (ADH)** to drugi hormon tylnej przysadki — reguluje resorpcję wody. Klinicznie: syntetyczna oksytocyna (Pitocin) używana do indukcji porodu i tamowania krwawienia poporodowego.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-120', 'single_choice', true),

-- Q121 | HIST-14-021 | Układ pokarmowy | Komórki okładzinowe — pompa H⁺/K⁺-ATPaza
('HIST-14-021', 'HIST-14',
 'Pompa jonowa H⁺/K⁺ zlokalizowana w obrębie błony komórkowej mikrokosmków występuje w:',
 '[{"id":"a","text":"Komórkach Panetha"},{"id":"b","text":"Komórkach okładzinowych gruczołów żołądkowych"},{"id":"c","text":"Komórkach głównych gruczołów żołądkowych"},{"id":"d","text":"Komórkach Kulczyckiego"},{"id":"e","text":"A, D"}]'::jsonb,
 'b',
 $E$**Komórki okładzinowe (parietalne, oksyntyczne)** gruczołów żołądkowych właściwych wydzielają **HCl** i **czynnik wewnętrzny Castle'a (IF)**. Charakterystyczna ultrastruktura: **kanaliki wewnątrzkomórkowe** pokryte **mikrokosmkami** z **H⁺/K⁺-ATPazą** w błonie — wydziela H⁺ do światła w zamian za K⁺. W spoczynku ATPaza zmagazynowana w **pęcherzykach tubulowezykularnych**; po stymulacji (**gastryna, histamina, ACh**) fuzja z błoną kanalików → aktywne pompowanie H⁺. Liczne **mitochondria** (energia dla pompy). Klinicznie: **inhibitory pompy protonowej (PPI: omeprazol)** blokują H⁺/K⁺-ATPazę nieodwracalnie — leczenie wrzodów i GERD.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-121', 'single_choice', true),

-- Q122 | HIST-14-022 | Układ pokarmowy | Jelito grube — brak kosmków
('HIST-14-022', 'HIST-14',
 'Brak fałdów okrężnych i kosmków jelitowych dotyczy:',
 '[{"id":"a","text":"Dwunastnicy"},{"id":"b","text":"Jelita krętego"},{"id":"c","text":"Jelita grubego"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'c',
 $E$**Jelito grube** ma **gładką błonę śluzową**: BRAK kosmków, BRAK fałdów okrężnych (plicae circulares Kerckringi). Powierzchnię chłonną zwiększają jedynie **krypty Lieberkühna** — głębokie, proste, gęsto upakowane. Typowe makroskopowe cechy: **taśmy okrężnicy (taeniae coli)**, **haustra coli**, **appendices epiploicae**. Jelito cienkie (dwunastnica, czcze, kręte) — wszystkie mają **fałdy okrężne + kosmki + krypty + mikrokosmki**. Klinicznie: zanik kosmków manifestuje się **celiakią** (jelito cienkie); rozrosty błony śluzowej okrężnicy → polipy gruczolakowate, ryzyko raka.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-122', 'single_choice', true),

-- Q123 | HIST-14-023 | Układ pokarmowy | Wątroba — metabolizm lipofilnych metabolitów
('HIST-14-023', 'HIST-14',
 'Jedynym narządem umożliwiającym usuwanie metabolitów rozpuszczalnych w tłuszczach jest:',
 '[{"id":"a","text":"Skóra"},{"id":"b","text":"Płuca"},{"id":"c","text":"Wątroba"},{"id":"d","text":"Nerki"},{"id":"e","text":"B, D"}]'::jsonb,
 'c',
 $E$**Wątroba** jest jedynym narządem zdolnym do skutecznego **usuwania metabolitów lipofilnych** poprzez ich **biotransformację** do form **hydrofilnych** wydalaných z **żółcią** (do jelita → kał) lub krwią → **moczem** przez nerki. Etapy: **faza I** (modyfikacja funkcjonalna, cytochromy **P450** w SER hepatocytów — hydroksylacja, utlenianie); **faza II** (sprzęganie z **kwasem glukuronowym, siarczanami, glutationem, glicyną**) — produkty wysoko polarne. **Nerki** wydalają tylko substancje **hydrofilne** (filtracja kłębuszkowa nie obejmuje lipofilnych związanych z albuminami). Klinicznie: niewydolność wątroby → kumulacja amoniaku, bilirubiny, leków → encefalopatia wątrobowa, żółtaczka.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-123', 'single_choice', true),

-- Q124 | HIST-14-024 | Układ pokarmowy | Hepatocyty — brak γ-globulin
('HIST-14-024', 'HIST-14',
 'Rolą hepatocytów NIE jest:',
 '[{"id":"a","text":"Udział w metabolizmie hemoglobiny"},{"id":"b","text":"Synteza cholesterolu"},{"id":"c","text":"Synteza γ-globulin"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'c',
 $E$**γ-globuliny (immunoglobuliny, przeciwciała)** są produkowane wyłącznie przez **plazmocyty** (limfocyty B aktywowane w narządach limfatycznych — śledziona, węzły, MALT). Hepatocyty syntetyzują: **albuminę** (główne białko osocza), **α- i β-globuliny** (transferyna, ceruloplazmina, haptoglobina, α1-antytrypsyna), **fibrynogen i czynniki krzepnięcia** (II, VII, IX, X, V, XI — z wyj. VIII), **białka ostrej fazy** (CRP, SAA), **cholesterol i VLDL**. Hepatocyty uczestniczą w **metabolizmie hemoglobiny** — sprzęganie bilirubiny (UGT1A1) i wydzielanie do żółci. Klinicznie: niewydolność wątroby → hipoalbuminemia, koagulopatia, hiperbilirubinemia; γ-globuliny pozostają w normie (lub wzrastają wtórnie).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-124', 'single_choice', true),

-- Q125 | HIST-05-002 | Tkanka łączna | Tkanka galaretowata — pępowina
('HIST-05-002', 'HIST-05',
 'Tkanka galaretowata dojrzała:',
 '[{"id":"a","text":"Buduje błonę podśluzową jelita czczego"},{"id":"b","text":"Buduje pępowinę płodu"},{"id":"c","text":"Stanowi znaczną część błony podśluzowej dwunastnicy"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'b',
 $E$**Tkanka galaretowata (śluzowata, mucoidea)** jest **rodzajem tkanki łącznej zarodkowej** — pozostaje **wyłącznie w pępowinie płodu** jako **galareta Whartona**. Składa się z **fibroblastów** zatopionych w obfitej macierzy bogatej w **kwas hialuronowy** (główny GAG), z niewielką liczbą włókien kolagenowych. Funkcja: **ochrona naczyń pępowinowych** (2 tętnice + 1 żyła) przed uciskiem i skręceniem. U dorosłych obecna śladowo w **miazdze zęba** (tkanka pulpalna młoda). Klinicznie: niedobór galarety Whartona ("chude" pępowiny) koreluje z patologią płodu; zwiększona ilość bywa w cukrzycy ciążowej.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-125', 'single_choice', true),

-- Q126 | HIST-20-009 | Oko i ucho | Komórki falangowe — narząd Cortiego
('HIST-20-009', 'HIST-20',
 'Komórki falangowe są elementami budowy:',
 '[{"id":"a","text":"Nabłonka plemnikotwórczego"},{"id":"b","text":"Soczewki"},{"id":"c","text":"Kory móżdżku"},{"id":"d","text":"Narządu Cortiego"},{"id":"e","text":"Siatkówki"}]'::jsonb,
 'd',
 $E$**Komórki falangowe (Deitersa)** to **komórki podporowe** w **narządzie Cortiego** (na **błonie podstawnej** w **przewodzie ślimakowym**). Otaczają i podtrzymują **komórki włoskowate zewnętrzne (OHC)** — trzy rzędy. Mają długie wypustki cytoplazmatyczne (**phalangeal processes**) sięgające do błony siatkowatej (**membrana reticularis**), gdzie wraz z głowami OHC tworzą sztywną powierzchnię szczytową narządu Cortiego. Inne komórki podporowe: filarowe (zewnętrzne i wewnętrzne — **tunel Cortiego**), Hensena, Klaudiusza, granicy. Klinicznie: utrata OHC → niedosłuch odbiorczy; aminoglikozydy, cisplatyna ototoksyczne dla OHC i komórek podporowych.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-126', 'single_choice', true),

-- Q127 | HIST-14-025 | Układ pokarmowy | Gronko wątrobowe — strefy
('HIST-14-025', 'HIST-14',
 'Wskaż zdanie prawdziwe dotyczące organizacji wątroby:',
 '[{"id":"a","text":"Centrum gronka wątrobowego zajmuje żyła centralna"},{"id":"b","text":"Hepatocyty strefy III uczestniczą intensywnie w syntezie lipidów"},{"id":"c","text":"Hepatocyty strefy I uczestniczą intensywnie w procesie glikolizy"},{"id":"d","text":"Hepatocyty strefy I są ubogie w mitochondria"},{"id":"e","text":"Granice gronka wyznaczają tętnice okołozrazikowe"}]'::jsonb,
 'e',
 $E$**Gronko wątrobowe (acinus Rapparta)** to jednostka czynnościowa wątroby — kształt rombu, w którego **dłuższej osi** leżą dwa **przestrzenie wrotne** (z tętnicą, żyłą wrotną, przewodem żółciowym), a **krótszej** dwie **żyły centralne**. **Granice gronka** wyznaczają najmniejsze **tętnice okołozrazikowe (terminal hepatic arterioles)**. Strefa **I (peryportalna)** — pierwsza dostaje krew bogatą w O₂ → **glukoneogeneza, β-oksydacja, synteza białek**, bogata w mitochondria. Strefa **III (pericentralna)** — najuboższa w O₂, dominuje **glikoliza, lipogeneza, biotransformacja P450**. Klinicznie: martwica strefy III w **niedokrwieniu**; toksyczność paracetamolu → strefa III (najwięcej P450).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-127', 'single_choice', true),

-- Q128 | HIST-15-013 | Układ oddechowy | Nabłonek oskrzeli segmentowych
('HIST-15-013', 'HIST-15',
 'Nabłonek wielorzędowy walcowaty urzęsiony spotykamy w:',
 '[{"id":"a","text":"Pęcherzykach płucnych"},{"id":"b","text":"Błonie śluzowej żołądka"},{"id":"c","text":"Oskrzelikach oddechowych"},{"id":"d","text":"Oskrzelach segmentowych"},{"id":"e","text":"B, C, D"}]'::jsonb,
 'd',
 $E$**Oskrzela segmentowe** (i wszystkie oskrzela większe — główne, płatowe, segmentowe i subsegmentowe) wyścielone są **nabłonkiem wielorzędowym walcowatym migawkowym** — kontynuacja nabłonka oddechowego z tchawicy. W oskrzelikach przewodzących nabłonek staje się **sześcienny migawkowy** z **komórkami Clary**. W **oskrzelikach oddechowych** już występują **pęcherzyki płucne** w ścianie. **Pęcherzyki** mają nabłonek **jednowarstwowy płaski** (pneumocyty I) + pneumocyty II. **Żołądek** to nabłonek **jednowarstwowy walcowaty śluzowy**. Klinicznie: przewlekłe palenie → metaplazja płaskonabłonkowa oskrzeli → predyspozycja do raka płaskonabłonkowego płuca.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-128', 'single_choice', true),

-- Q129 | HIST-06-006 | Tkanka tłuszczowa | Adipocyty — adipokiny, lipoliza (FAŁSZYWE)
('HIST-06-006', 'HIST-06',
 'Wskaż zdanie fałszywe dotyczące tkanki tłuszczowej:',
 '[{"id":"a","text":"Aktywność wydzielnicza adipocytów brunatnych obejmuje produkcję leptyny"},{"id":"b","text":"Noradrenalina aktywuje w tkance tłuszczowej żółtej lipazę hormonozależną"},{"id":"c","text":"Po aktywacji lipazy hormonozależnej, triglicerydy rozkładane są do kwasów tłuszczowych i glicerolu, który pozostaje we krwi niezwiązany z żadnym nośnikiem, a następnie jest wychwytywany przez trzustkę"},{"id":"d","text":"A, C"},{"id":"e","text":"B, C"}]'::jsonb,
 'd',
 $E$Zdanie **A jest fałszywe**: **leptyna** produkowana głównie przez **adipocyty białe (żółte)** — nie brunatne. Brunatne wydzielają inne czynniki (BATokines: FGF21, irisin, neuregulina-4). Zdanie **C jest fałszywe**: po lipolizie glicerol trafia do krwi, ale wędruje do **wątroby** (i częściowo nerek), gdzie wchodzi w **glukoneogenezę** — nie do trzustki. Zdanie **B prawdziwe**: noradrenalina (β-adrenergiczna) podnosi cAMP → fosforylacja i aktywacja **HSL** i **perilipiny** → lipoliza TAG. Klinicznie: ten szlak jest celem leków stosowanych w badaniach nad otyłością (β3-agoniści na BAT).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-129', 'single_choice', true),

-- Q130 | HIST-12-008 | Krew i hemopoeza | Norma leukocytów
('HIST-12-008', 'HIST-12',
 'W 1 µl krwi obwodowej zdrowego człowieka znajduje się:',
 '[{"id":"a","text":"Od 4500 do 11 000 leukocytów"},{"id":"b","text":"Od 1000 do 3000 leukocytów"},{"id":"c","text":"Od 1 000 000 do 5 000 000 leukocytów"},{"id":"d","text":"Od 100 do 800 leukocytów"},{"id":"e","text":"Od 5 000 000 do 9 000 000 leukocytów"}]'::jsonb,
 'a',
 $E$Norma liczby **leukocytów (WBC)** u zdrowego dorosłego: **4500–11 000 / µl** (4,5–11 × 10⁹/L). Erytrocyty (4–5,5 mln/µl) i płytki (150–400 tys./µl) mają inne zakresy. Skład procentowy WBC: neutrofile 50–70%, limfocyty 20–40%, monocyty 2–8%, eozynofile 1–4%, bazofile <1%. Mnemonik: **"Never Let Monkeys Eat Bananas"** (Neu, Lim, Mon, Eos, Baz). Klinicznie: **leukocytoza** >11 000 → infekcje bakteryjne, białaczki; **leukopenia** <4500 → wirusy, cytostatyki, sepsa; **przesunięcie w lewo** (pałeczkowate, mielocyty) = ciężka infekcja.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-130', 'single_choice', true),

-- Q131 | HIST-19-013 | Układ rozrodczy | PSA — marker raka prostaty
('HIST-19-013', 'HIST-19',
 'U 45-letniego pacjenta stwierdzono podwyższony poziom PSA. O czym to może świadczyć:',
 '[{"id":"a","text":"Pacjent cierpi na zaburzenia wydzielania hormonów tarczycy"},{"id":"b","text":"Pacjent może cierpieć na nowotwór prostaty (lub łagodne stany gruczołu krokowego)"},{"id":"c","text":"Prawdopodobnie zniszczeniu uległy komórki Sertolego"},{"id":"d","text":"Prawdopodobnie pacjent cierpi na przewlekłą białaczkę szpikową"},{"id":"e","text":"Może mieć to związek z silnymi żylakami powrózka nasiennego"}]'::jsonb,
 'b',
 $E$**PSA (Prostate-Specific Antigen)** to **glikoproteina serynowa proteaza kallikreinowa** produkowana wyłącznie przez **nabłonek gruczołów krokowych**. Funkcja fizjologiczna: rozpłynnienie żelu nasienia (proteoliza semenogeliny). Podwyższone PSA przy: **rak prostaty** (najczęstsza poważna przyczyna), **łagodny rozrost stercza (BPH)**, **zapalenie prostaty (prostatitis)**, manipulacje (badanie per rectum, biopsja, jazda na rowerze). Normy: <4 ng/ml ogólnie; istotniejsze są **trendy (PSA velocity)** i **stosunek wolny/całkowity PSA** (niski → ryzyko nowotworu). Klinicznie: kluczowy marker w skriningu raka prostaty (kontrowersyjny w populacji ogólnej).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-131', 'single_choice', true),

-- Q132 | HIST-13-005 | Układ odpornościowy | Migdałek gardłowy — nabłonek
('HIST-13-005', 'HIST-13',
 'Usytuowany jest w tylnej ścianie nosogardzieli i pokryty nabłonkiem wielorzędowym walcowatym zaopatrzonym w rzęski:',
 '[{"id":"a","text":"Migdałek podniebienny"},{"id":"b","text":"Migdałek gardłowy"},{"id":"c","text":"Migdałek językowy"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'b',
 $E$**Migdałek gardłowy (tonsilla pharyngealis, "trzeci migdałek", "adenoid")** leży w **tylno-górnej ścianie nosogardzieli**. Jako jedyny z pierścienia Waldeyera pokryty jest **nabłonkiem wielorzędowym walcowatym migawkowym (oddechowym)** — bo nosogardło to przedłużenie jamy nosowej. **Migdałki podniebienny i językowy** pokrywa **wielowarstwowy płaski nierogowaciejący** tworzący **krypty**. **Pierścień Waldeyera**: migdałki (gardłowy, jajowodowe, podniebienne, językowy) — pierwsza linia obrony immunologicznej. Klinicznie: hipertrofia migdałka gardłowego u dzieci → upośledzenie drożności nosa, bezdechy nocne; adenoidektomia.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-132', 'single_choice', true),

-- Q133 | HIST-12-009 | Krew i hemopoeza | Białaczki i MPN
('HIST-12-009', 'HIST-12',
 'Wskaż zdanie prawdziwe dotyczące zaburzeń mieloproliferacyjnych i białaczek:',
 '[{"id":"a","text":"Nieprawidłowa proliferacja komórek macierzystych w szpiku kostnym może powodować szereg zaburzeń mieloproliferacyjnych"},{"id":"b","text":"Białaczki to nowotwory złośliwe spowodowane klonalnym rozrostem prekursorów leukocytów"},{"id":"c","text":"W przebiegu białaczki zwykle dochodzi do uwalniania dużej liczby niedojrzałych komórek do krwi i ogólnego zaburzenia procesu hemopoezy"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$Wszystkie trzy zdania są prawdziwe. **Zespoły mieloproliferacyjne (MPN)** — klonalne choroby HSC: **CML** (BCR-ABL, chromosom Filadelfia), **PV** (JAK2 V617F), **ET**, **PMF**. **Białaczki ostre** (AML, ALL) — agresywny klonalny rozrost niezróżnicowanych blastów; **przewlekłe** (CML, CLL) — wolniejszy przebieg. W szpiku dochodzi do **wyparcia prawidłowej hemopoezy** (niedokrwistość, małopłytkowość, neutropenia mimo wysokiego WBC) i wysiewu niedojrzałych form do krwi obwodowej. Klinicznie: triada objawów ostrej białaczki — niedokrwistość (zmęczenie), małopłytkowość (skazy), neutropenia (infekcje).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-133', 'single_choice', true),

-- Q134 | HIST-12-010 | Krew i hemopoeza | Neutrofilia — przyczyny
('HIST-12-010', 'HIST-12',
 'Neutrofilia może być spowodowana:',
 '[{"id":"a","text":"Intensywnym wysiłkiem fizycznym"},{"id":"b","text":"Podaniem adrenaliny"},{"id":"c","text":"Podaniem aldosteronu"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$**Neutrofilia** (wzrost neutrofili >7000/µl) wynika z: (1) **przesunięcia z puli marginalnej do krążącej** — natychmiastowe, pod wpływem **adrenaliny (β2)**, **kortykosteroidów**, **stresu, wysiłku fizycznego**; (2) **uwolnienia ze szpiku rezerwowego** — w infekcjach bakteryjnych (TNF, IL-1, G-CSF); (3) **wzmożonej granulopezy** — przewlekłe zapalenia, CML. **Aldosteron** to mineralokortykoid regulujący gospodarkę Na⁺/K⁺/wodną — **nie ma wpływu na leukocyty**. Klinicznie: neutrofilia z przesunięciem w lewo + ↑CRP, ↑prokalcytonina → ostre zakażenie bakteryjne; neutrofilia po sterydach — pseudoneutrofilia (mylące w sepsie).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-134', 'single_choice', true),

-- Q135 | HIST-20-010 | Oko i ucho | Tęczówka — zrąb z tkanki łącznej luźnej
('HIST-20-010', 'HIST-20',
 'Zrąb tęczówki buduje:',
 '[{"id":"a","text":"Tkanka łączna zbita o utkaniu regularnym"},{"id":"b","text":"Tkanka łączna zbita o utkaniu nieregularnym"},{"id":"c","text":"Tkanka łączna luźna"},{"id":"d","text":"Nabłonek wielowarstwowy płaski"},{"id":"e","text":"A, D"}]'::jsonb,
 'c',
 $E$**Tęczówka** — przednia część **błony naczyniowej (uvea)** — zbudowana z **tkanki łącznej luźnej** zawierającej fibroblasty, **melanocyty** (decydują o kolorze oczu), naczynia, oraz **m. zwieracz źrenicy** (m. gładki, parasympatyk) i **mięsień rozszerzający źrenicę** (z komórek mioepitelialnych, sympatyk). Warstwy: przednia warstwa nabłonkowo-mezenchymalna, **zrąb**, obie warstwy nabłonkowe (silnie pigmentowane — bariera świetlna). Klinicznie: brak melanocytów → albinizm oczny; mioza (parasympatyk, m. zwieracz) vs mydriaza (sympatyk); pierścień Kaysera-Fleischera na obwodzie tęczówki → choroba Wilsona.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-135', 'single_choice', true),

-- Q136 | HIST-20-011 | Oko i ucho | Warstwa włóknista oka
('HIST-20-011', 'HIST-20',
 'Warstwę włóknistą oka tworzy:',
 '[{"id":"a","text":"Twardówka"},{"id":"b","text":"Rogówka"},{"id":"c","text":"Ciało rzęskowe"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$Gałka oczna ma **3 warstwy**: **włóknista (tunica fibrosa)** — zewnętrzna, mechaniczna ochrona; **naczyniowa (uvea)** — pośrednia; **wewnętrzna (siatkówka)** — receptoryczna. **Warstwa włóknista**: **twardówka (sclera)** — biaława, 5/6 obwodu, kolagen I; **rogówka (cornea)** — przezroczysta, 1/6 obwodu, kolagen I w regularnym układzie. Przejście: **rąbek (limbus)** z **kanałem Schlemma**. **Uvea**: naczyniówka, **ciało rzęskowe** (mięsień, wyrostki produkujące ciecz wodnistą), **tęczówka**. Klinicznie: niebieskie twardówki w **wrodzonej łamliwości kości (OI)** — defekt kolagenu I; jaskra otwartego kąta → upośledzony odpływ przez kanał Schlemma.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-136', 'single_choice', true),

-- Q137 | HIST-19-014 | Układ rozrodczy | Cykl miesiączkowy — owulacja i faza sekrecyjna
('HIST-19-014', 'HIST-19',
 'Owulacja rozpoczyna:',
 '[{"id":"a","text":"Fazę folikularną cyklu (jajnikowego)"},{"id":"b","text":"Fazę proliferacyjną cyklu (macicznego)"},{"id":"c","text":"Fazę sekrecyjną cyklu (macicznego) / lutealną (jajnikową)"},{"id":"d","text":"Fazę złuszczania cyklu"},{"id":"e","text":"A, B"}]'::jsonb,
 'c',
 $E$Cykl miesiączkowy ma dwie osie: **cykl jajnikowy** (folikularna → owulacja → lutealna) i **cykl maciczny** (złuszczania → proliferacyjna → wydzielnicza). **Owulacja** (ok. 14. dnia) zachodzi pod wpływem **piku LH** — pęcherzyk Graafa uwalnia oocyt, a pozostała granulosa+theca interna przekształca się w **ciałko żółte** produkujące **progesteron**. Owulacja **kończy fazę folikularną i rozpoczyna fazę lutealną/sekrecyjną**. Po nieudanej implantacji ciałko żółte zanika → spadek progesteronu → menstruacja. Klinicznie: monitorowanie owulacji — pik LH w moczu, wzrost temperatury bazowej, USG.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-137', 'single_choice', true),

-- Q138 | HIST-19-015 | Układ rozrodczy | Endometrium — nabłonek
('HIST-19-015', 'HIST-19',
 'Endometrium pokrywa nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy płaski"},{"id":"b","text":"Wielowarstwowy płaski rogowaciejący"},{"id":"c","text":"Wielowarstwowy płaski nierogowaciejący"},{"id":"d","text":"Dwuwarstwowy sześcienny"},{"id":"e","text":"Jednowarstwowy walcowaty"}]'::jsonb,
 'e',
 $E$**Endometrium** wyścielone jest **nabłonkiem jednowarstwowym walcowatym** z dwoma głównymi typami komórek: **komórki urzęsione (kinocyliarne)** i **komórki wydzielnicze (sekrecyjne)**. Nabłonek wgłębia się w błonę śluzową, tworząc **gruczoły maciczne** (proste cewkowe). W szyjce macicy nabłonek pozostaje walcowaty (endocervix), na **ujściu zewnętrznym** przechodzi w **wielowarstwowy płaski nierogowaciejący** (ektocervix/pochwa) — **strefa transformacji (SCJ)**, kluczowe miejsce powstawania raka szyjki macicy (HPV). Klinicznie: rak endometrium najczęściej gruczolakorak endometroidalny; na SCJ powstaje rak płaskonabłonkowy szyjki.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-138', 'single_choice', true),

-- Q139 | HIST-19-016 | Układ rozrodczy | Nabłonek jajowodu — brak komórek ziarnistych
('HIST-19-016', 'HIST-19',
 'W nabłonku błony śluzowej jajowodu NIE występują:',
 '[{"id":"a","text":"Komórki ziarniste (granulosa)"},{"id":"b","text":"Komórki urzęsione"},{"id":"c","text":"Komórki wydzielnicze (kołeczkowate)"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'a',
 $E$**Jajowód** wyścielony jest **nabłonkiem jednowarstwowym walcowatym** zawierającym dwa typy komórek: **urzęsione (kinocyliarne)** — biją w stronę macicy (transport oocytu); **wydzielnicze (kołeczkowate, peg cells)** — produkują płyn jajowodowy odżywczy i pomagający w kapacytacji plemników. **Komórki ziarniste (granulosa cells)** to składnik **pęcherzyków jajnikowych** — produkują estrogeny i AMH, nie występują w jajowodzie. Klinicznie: ciąża pozamaciczna jajowodowa (~95% ciąż ektopowych) — implantacja w bańce; nowotwory jajowodu rzadkie (rozważane jako "ognisko" raka jajnika w BRCA).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-139', 'single_choice', true),

-- Q140 | HIST-14-026 | Układ pokarmowy | Czynnik Castle'a — wiązanie B12
('HIST-14-026', 'HIST-14',
 'Czynnik (wewnętrzny) Castle'a w świetle żołądka wiąże:',
 '[{"id":"a","text":"Witaminę B6"},{"id":"b","text":"Witaminę B12"},{"id":"c","text":"Witaminę PP (B3)"},{"id":"d","text":"Witaminę D"},{"id":"e","text":"Witaminę C"}]'::jsonb,
 'b',
 $E$**Czynnik wewnętrzny Castle'a (IF)** to glikoproteina wydzielana przez **komórki okładzinowe (parietalne)** gruczołów żołądkowych. W świetle dwunastnicy wiąże **witaminę B12 (kobalaminę)**. Kompleks **IF-B12** jest wchłaniany w **końcowym odcinku jelita krętego** przez **receptor kubilina-amnionles** na enterocytach. Klinicznie: utrata komórek okładzinowych w **autoimmunologicznym zanikowym zapaleniu żołądka** (anty-IF, anty-H⁺/K⁺-ATPaza) → **niedokrwistość Addisona-Biermera/Megaloblastyczna**; po gastrektomii wymagana suplementacja B12 i.m.; resekcja jelita krętego (Crohn) → niedobór B12.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-140', 'single_choice', true),

-- Q141 | HIST-19-017 | Układ rozrodczy | Drogi wyprowadzające wewnątrzjądrowe
('HIST-19-017', 'HIST-19',
 'Przewody wyprowadzające występujące wewnątrz jądra to:',
 '[{"id":"a","text":"Kanaliki proste (tubuli recti)"},{"id":"b","text":"Sieć jądra (rete testis)"},{"id":"c","text":"Przewodziki odprowadzające jądra (ductuli efferentes)"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$Droga plemników w jądrze: **kanaliki nasienne kręte** → **kanaliki proste** (tubuli recti, krótkie odcinki łączące) → **sieć jądra (rete testis)** w **śródpierściu jądra** — anastomozująca sieć wyścielona nabłonkiem sześciennym → **przewodziki odprowadzające jądra (ductuli efferentes)** opuszczają jądro do głowy najądrza (nabłonek z naprzemiennymi grupami komórek migawkowych i resorpcyjnych). Wszystkie trzy struktury leżą wewnątrz jądra. Klinicznie: niedrożność dróg wyprowadzających (wrodzona w CFTR — agenezja nasieniowodów; pozapalna) → azoospermia obturacyjna (możliwa MESA/TESA).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-141', 'single_choice', true),

-- Q142 | HIST-19-018 | Układ rozrodczy | Cytotrofoblast i bruzdkowanie (FAŁSZYWE)
('HIST-19-018', 'HIST-19',
 'Wskaż zdania fałszywe dotyczące wczesnego rozwoju zarodka:',
 '[{"id":"a","text":"Cytotrofoblast tworzą komórki o obniżonej aktywności mitotycznej"},{"id":"b","text":"Pęcherzyk żółtkowy i pęcherzyk kosmówki to struktury pozazarodkowe"},{"id":"c","text":"Podczas bruzdkowania zarodek nie rośnie, ponieważ faza G2 jest zredukowana do minimum"},{"id":"d","text":"A, C"},{"id":"e","text":"B, C"}]'::jsonb,
 'd',
 $E$Zdanie **A jest fałszywe**: **cytotrofoblast (warstwa Langhansa)** to wewnętrzna, **mitotycznie aktywna** warstwa trofoblastu — rezerwuar komórek macierzystych fuzujących i tworząc **syncytiotrofoblast** (wielojądrzasty, produkuje **β-hCG, hPL, progesteron**). Zdanie **C jest fałszywe**: podczas **bruzdkowania** zarodek nie rośnie objętościowo, ale to wynika z **redukcji fazy G1** (nie G2) — blastomery dzielą się szybko bez wzrostu między podziałami. Zdanie **B prawdziwe**: pęcherzyk żółtkowy (z hipoblastu) i kosmówka (z trofoblastu) to błony pozazarodkowe. Klinicznie: nowotwór z trofoblastu → **zaśniad groniasty, kosmówczak (choriocarcinoma)**.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-142', 'single_choice', true),

-- Q143 | HIST-18-014 | Gruczoły wewnątrzwydzielnicze | PTH — komórki główne przytarczyc
('HIST-18-014', 'HIST-18',
 'Parathormon (PTH) produkowany jest przez:',
 '[{"id":"a","text":"Pinealocyty szyszynki"},{"id":"b","text":"Komórki główne przytarczyc"},{"id":"c","text":"Komórki zasadochłonne (oksyfilne) przytarczyc"},{"id":"d","text":"Tyreocyty"},{"id":"e","text":"B, C"}]'::jsonb,
 'b',
 $E$**Komórki główne (chief cells)** przytarczyc — drobne, jasne, produkują **PTH (parathormon)** — peptyd 84-aminokwasowy. Wydzielanie reguluje **kalciemia** przez **CaSR** — spadek Ca²⁺ → wzrost PTH. Działanie PTH: **kości** (resorpcja przez RANKL/OPG), **nerki** (↑reabsorpcja Ca²⁺ w cewce dalszej, ↓reabsorpcja PO₄³⁻ w cewce bliższej, aktywacja **1α-hydroksylazy** → kalcytriol), **jelita** (pośrednio przez kalcytriol). **Komórki oksyfilne** — duże, eozynofilne, pojawiają się po pokwitaniu, funkcja niepewna. Klinicznie: pierwotna nadczynność (gruczolak) → hiperkalcemia + osteoporoza; wtórna w PChN → osteodystrofia.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-143', 'single_choice', true),

-- Q144 | HIST-19-019 | Układ rozrodczy | Gastrulacja — smuga pierwotna (FAŁSZYWE)
('HIST-19-019', 'HIST-19',
 'Wskaż zdania fałszywe dotyczące gastrulacji:',
 '[{"id":"a","text":"Podczas I etapu gastrulacji powstaje smuga pierwotna w głowowym odcinku zarodka"},{"id":"b","text":"Przedłużenie głowowe zarodka rozciąga się pomiędzy węzłem pierwotnym a wyrostkiem struny grzbietowej"},{"id":"c","text":"Z mezodermy bocznej różnicują się błony surowicze"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'd',
 $E$Zdanie **A jest fałszywe**: **smuga pierwotna** powstaje w **ogonowym (kaudalnym) odcinku** tarczy zarodkowej w 3. tygodniu, wzdłuż osi długiej, kończy się **węzłem pierwotnym (Hensena)** w głowowym końcu smugi. Zdanie **B jest fałszywe**: **przedłużenie głowowe (notochordal process)** rozciąga się **od węzła pierwotnego w kierunku głowowym** (do **błony ustno-gardłowej**) i przekształca się w **strunę grzbietową**. Zdanie **C prawdziwe**: **mezoderma boczna** dzieli się na somatyczną (parietalną) i trzewną (wisceralną) → **błony surowicze (opłucna, otrzewna, osierdzie)**. Klinicznie: zaburzenia gastrulacji → potworniaki krzyżowo-guziczne (resztki smugi pierwotnej).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-144', 'single_choice', true),

-- Q145 | HIST-14-027 | Układ pokarmowy | Nabłonek przełyku
('HIST-14-027', 'HIST-14',
 'Błonę śluzową przełyku człowieka wyściela nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy płaski"},{"id":"b","text":"Dwuwarstwowy sześcienny"},{"id":"c","text":"Jednowarstwowy walcowaty"},{"id":"d","text":"Wielowarstwowy płaski nierogowaciejący"},{"id":"e","text":"Jednowarstwowy sześcienny"}]'::jsonb,
 'd',
 $E$Przełyk wyścielony jest **nabłonkiem wielowarstwowym płaskim nierogowaciejącym** — zapewnia mechaniczną ochronę przed pasażem pokarmu, pozostając uwilgocony (brak warstwy zrogowaciałej). Błona podśluzowa zawiera **gruczoły przełykowe właściwe** (śluzowe). Na granicy z żołądkiem (linia Z) nabłonek przechodzi w **jednowarstwowy walcowaty** żołądka. Klinicznie: **przełyk Barretta** — metaplazja gruczołowa w odpowiedzi na GERD (metaplazja jelitowa z komórkami kubkowymi), stan przedrakowy → **gruczolakorak**; **rak płaskonabłonkowy** preferuje 1/3 środkową przełyku (alkohol, papierosy, gorące napoje).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-145', 'single_choice', true),

-- Q146 | HIST-15-014 | Układ oddechowy | Tchawica — błona podśluzowa, brak chrząstki włóknistej
('HIST-15-014', 'HIST-15',
 'Błona podśluzowa tchawicy NIE zawiera:',
 '[{"id":"a","text":"Chrząstki włóknistej"},{"id":"b","text":"Chrząstki szklistej"},{"id":"c","text":"Gruczołów śluzowo-surowiczych"},{"id":"d","text":"A, C"},{"id":"e","text":"B, C"}]'::jsonb,
 'a',
 $E$**Ściana tchawicy**: **błona śluzowa** (nabłonek wielorzędowy walcowaty migawkowy + blaszka właściwa), **błona podśluzowa** (luźna tkanka łączna z **gruczołami śluzowo-surowiczymi**), **warstwa chrząstkowo-mięśniowa** zawierająca **chrząstkę szklistą** (16–20 pierścieni w kształcie litery C) oraz **mięsień tchawiczy** (gładki) zamykający tylną stronę pierścieni; **przydanka (adventitia)**. **Chrząstka włóknista** w tchawicy **NIE występuje**. Klinicznie: zmiękczenie pierścieni chrzęstnych → **tracheomalacja** (zapadanie się tchawicy w wydechu); guzy oskrzelowo-tchawicze → zwężenia.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-146', 'single_choice', true),

-- Q147 | HIST-15-015 | Układ oddechowy | Oskrzeliki końcowe — nabłonek sześcienny
('HIST-15-015', 'HIST-15',
 'Ściana oskrzelików końcowych zawiera:',
 '[{"id":"a","text":"Płytki tnące (chrzęstne)"},{"id":"b","text":"Gruczoły śluzowo-surowicze"},{"id":"c","text":"Nabłonek jednowarstwowy sześcienny (z komórkami Clary i migawkowymi)"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'c',
 $E$**Oskrzeliki końcowe (bronchioli terminales)** to ostatni odcinek **dróg przewodzących**. Cechy: **brak chrząstki** (płytek tnących), **brak gruczołów śluzowo-surowiczych**, brak lub nieliczne komórki kubkowe. Nabłonek **jednowarstwowy sześcienny migawkowy** z **komórkami Clary (klubkowatymi)** — wydzielają białko **CC16 (uteroglobina)**, surfaktant-like, metabolizują ksenobiotyki (P450). Stosunkowo gruba **warstwa mięśniowa** (skurcz → astma!). Klinicznie: w astmie → skurcz oskrzelików; w POChP (rozedma centroacinarna) → uszkodzenie oskrzelików oddechowych przez palenie.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-147', 'single_choice', true),

-- Q148 | HIST-15-016 | Układ oddechowy | Pneumocyty I — 90% powierzchni
('HIST-15-016', 'HIST-15',
 'Około 90% powierzchni nabłonka pęcherzyków płucnych stanowią:',
 '[{"id":"a","text":"Pneumocyty typu I"},{"id":"b","text":"Pneumocyty typu II"},{"id":"c","text":"Pneumocyty typu III"},{"id":"d","text":"Makrofagi płucne"},{"id":"e","text":"Komórki Kulczyckiego"}]'::jsonb,
 'a',
 $E$**Pneumocyty typu I** — silnie spłaszczone, pokrywają **~90–95% powierzchni pęcherzyków**, mimo że stanowią ~40% liczby komórek pęcherzykowych. Cytoplazma o grubości ~0,2 μm tworzy z błoną podstawną i śródbłonkiem włośniczek **barierę krew–powietrze**. **Nie dzielą się** — uzupełniane przez pneumocyty II (puli macierzystej). **Pneumocyty II** (~60% liczby komórek, ale tylko ~5% powierzchni) — sześcienne, produkują surfaktant. **Makrofagi pęcherzykowe** — fagocytoza. Klinicznie: w **DAD/ARDS** uszkodzenie pneumocytów I → wyciek białek osocza → błony szkliste.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-148', 'single_choice', true),

-- Q149 | HIST-19-020 | Układ rozrodczy | Pęcherzyki pierwotne — brak jamy
('HIST-19-020', 'HIST-19',
 'Pierwotne pęcherzyki jajnikowe NIE zawierają:',
 '[{"id":"a","text":"Oocytu"},{"id":"b","text":"Komórek pęcherzykowych"},{"id":"c","text":"Jamy pęcherzyka (antrum)"},{"id":"d","text":"Wzgórka jajonośnego (cumulus oophorus)"},{"id":"e","text":"C, D"}]'::jsonb,
 'e',
 $E$**Pęcherzyki pierwotne (primary follicles)** zawierają **oocyt I rzędu** otoczony **JEDNĄ WARSTWĄ sześciennych komórek ziarnistych** (granulosa). Brak **jamy pęcherzyka (antrum)** i **wzgórka jajonośnego** — te struktury pojawiają się dopiero w **pęcherzykach trzeciorzędowych (antralnych)** i **dojrzałych (Graafa)**. Sekwencja: **pierwotny spoczynkowy (primordial)** → **pierwotny (primary)** → **wtórny/preantralny** (wielowarstwowy granulosa, zona pellucida, theca tworzona) → **trzeciorzędowy/antralny** (jama, wzgórek jajonośny) → **dojrzały Graafa**. Klinicznie: zliczanie pęcherzyków antralnych (AFC) w USG — ocena rezerwy jajnikowej; **AMH** z komórek ziarnistych — marker rezerwy.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-149', 'single_choice', true),

-- Q150 | HIST-18-015 | Gruczoły wewnątrzwydzielnicze | Kortyzol — warstwa pasmowata
('HIST-18-015', 'HIST-18',
 'Kortyzol produkowany jest przez komórki:',
 '[{"id":"a","text":"Rdzenia nadnerczy"},{"id":"b","text":"Warstwy pasmowatej kory nadnerczy"},{"id":"c","text":"Warstwy kłębuszkowatej kory nadnerczy"},{"id":"d","text":"Podwzgórza"},{"id":"e","text":"Części gruczołowej przysadki mózgowej"}]'::jsonb,
 'b',
 $E$Kora nadnerczy ma 3 warstwy: **kłębuszkowata (zona glomerulosa)** — **aldosteron** (RAA-regulacja); **pasmowata (zona fasciculata)** — **kortyzol** (glikokortykoid, ACTH-zależna); **siatkowata (zona reticularis)** — **androgeny nadnerczowe (DHEA)**. **Rdzeń** — **katecholaminy (adrenalina ~80%)** z komórek chromochłonnych. Mnemonik: **"GFR — Salt, Sugar, Sex"**. Komórki pasmowatej mają **piankowaty** wygląd cytoplazmy (krople lipidowe — magazyn cholesterolu), liczne mitochondria z grzebieniami tubulowezykularnymi (P450scc). Klinicznie: nadmiar kortyzolu → **zespół Cushinga**; niedobór → **choroba Addisona**.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-150', 'single_choice', true),

-- Q151 | HIST-13-006 | Układ odpornościowy | Grasica — zrąb nabłonkowy (TEC)
('HIST-13-006', 'HIST-13',
 'Cechą grasicy jest:',
 '[{"id":"a","text":"Zrąb zbudowany z tkanki nabłonkowej (komórki nabłonkowe siateczki TEC)"},{"id":"b","text":"Zrąb zbudowany z tkanki łącznej siateczkowej"},{"id":"c","text":"Obecność licznych komórek kwasochłonnych (eozynofilów) w korze"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'a',
 $E$**Grasica** wyróżnia się **unikalnym** wśród narządów limfatycznych typem zrębu — **nabłonkowym** (komórki nabłonka siateczki, TEC — thymic epithelial cells), nie łącznotkankowym/retikulinowym jak w pozostałych narządach limfatycznych. TEC z **3. kieszonki gardłowej** (endoderma). Dwa typy: **cTEC** (korowe — **selekcja pozytywna** tymocytów na MHC własnym); **mTEC** (rdzeniowe — eksprymują **AIRE**, selekcja negatywna). Ciałka **Hassala** w rdzeniu — koncentryczne nawarstwiania mTEC. Klinicznie: aplazja grasicy w **DiGeorge (del22q11)** → niedobór T; **myasthenia gravis** — hiperplazja grasicy; mutacje AIRE → **APECED**.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-151', 'single_choice', true),

-- Q152 | HIST-13-007 | Układ odpornościowy | Węzeł chłonny — części, zatoki, zrąb
('HIST-13-007', 'HIST-13',
 'Cechą węzłów chłonnych jest:',
 '[{"id":"a","text":"Obecność części rdzennej i korowej"},{"id":"b","text":"Obecność zatok brzeżnych i promienistych"},{"id":"c","text":"Zrąb zbudowany z tkanki łącznej siateczkowej"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$Wszystkie cechy prawdziwe. **Węzeł chłonny** ma: **korę zewnętrzną** (grudki chłonne z **ośrodkami rozmnażania** — limfocyty B), **korę głęboką (parakortyczną)** (limfocyty T, **HEV**), **rdzeń** (sznury rdzenne — limfocyty B, plazmocyty + zatoki rdzenne). **Zatoki**: **brzeżna (podtorebkowa)** — pod torebką; **promieniste/korowe** — między grudkami; **rdzenne** — w rdzeniu. **Zrąb**: **włókna retikulinowe (kolagen III)** z **komórkami siateczkowymi** (fibroblasty siateczkowate, FDC w grudkach). Klinicznie: limfadenopatia — infekcje (neutrofile w zatokach), chłoniaki (zatarcie architektury), przerzuty (obce komórki w zatokach).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-152', 'single_choice', true),

-- Q153 | HIST-09-010 | Tkanka nerwowa | Rdzeń przedłużony — neuroblasty blaszek brzuszno-bocznych
('HIST-09-010', 'HIST-09',
 'Wskaż zdanie prawdziwe dotyczące rozwoju rdzenia przedłużonego:',
 '[{"id":"a","text":"Neuroblasty w blaszkach brzuszno-bocznych rdzenia przedłużonego rozwijają się w neurony ruchowe"},{"id":"b","text":"Niektóre neuroblasty warstwy płaszczowej blaszek brzuszno-bocznych przemieszczają się do warstwy brzeżnej i tworzą m.in. jądra mostu"},{"id":"c","text":"Warstwa obwodowa (brzeżna) blaszki brzuszno-bocznej tworzy podstawę konarów mózgu"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'e',
 $E$W rdzeniu przedłużonym i pniu mózgu zachowany jest podział **bruzdą graniczną Hisa** na: **blaszki brzuszne (basal plates)** — neurony **ruchowe** (jądra ruchowe n. czaszkowych III–XII); **blaszki grzbietowe (alar plates)** — neurony **czuciowe**. Z warstwy brzeżnej blaszek brzuszno-bocznych tworzą się drogi piramidalne → **podstawa konarów mózgu** (zdanie C prawdziwe). Zdanie B nieprawdziwe — neurony **jąder mostu** pochodzą z **migrujących neuroblastów wargi rombowej (rhombic lip)** — derivat **blaszki grzbietowej**, nie brzuszno-bocznej. Klinicznie: zaburzenia rozwoju pnia mózgu → wrodzone zespoły z porażeniem n. czaszkowych (Möbiusa).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-153', 'single_choice', true),

-- Q154 | HIST-09-011 | Tkanka nerwowa | Rozwój międzymózgowia — blaszki grzbietowe
('HIST-09-011', 'HIST-09',
 'Wskaż zdanie prawdziwe dotyczące rozwoju międzymózgowia (diencephalon):',
 '[{"id":"a","text":"Blaszki grzbietowo-boczne dają początek ścianom bocznym międzymózgowia (wzgórzowi i podwzgórzu)"},{"id":"b","text":"Ogonowa część blaszki grzbietowej daje początek szyszynce"},{"id":"c","text":"Dno międzymózgowia powstaje z ogonowej części blaszki grzbietowej"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'd',
 $E$W **międzymózgowiu (diencephalon)** **bruzda graniczna zanika** i całe ściany rozwijają się z **blaszek grzbietowych** (alar plates). **Ściany boczne** → **wzgórze (thalamus)**, **podwzgórze (hypothalamus)** (oddzielone bruzdą podwzgórzową), **niskowzgórze**, **nadwzgórze (epithalamus)**. **Sklepienie**: ogonowa część grzbietowa → **szyszynka**, splot naczyniówkowy III komory. **Dno** międzymózgowia → wyniosłość pośrodkowa, lejek (do tylnej przysadki). Zdanie C fałszywe — dno nie pochodzi z ogonowej części blaszki grzbietowej, lecz z jej brzusznej części. Zdania A i B prawdziwe. Klinicznie: zaburzenia rozwoju → holoprozencefalia (brak podziału półkul, trisomia 13).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-154', 'single_choice', true),

-- Q155 | HIST-18-016 | Gruczoły wewnątrzwydzielnicze | TSH — ekspozycja na zimno
('HIST-18-016', 'HIST-18',
 'Wydzielanie TSH:',
 '[{"id":"a","text":"Zwiększa się podczas ekspozycji na zimno"},{"id":"b","text":"Zmniejsza się podczas ekspozycji na zimno"},{"id":"c","text":"Zwiększa się pod wpływem ciepła"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'a',
 $E$**Ekspozycja na zimno** indukuje wydzielanie **TRH** z podwzgórza → **TSH** z części przedniej przysadki → wzrost hormonów tarczycy (**T3, T4**) → zwiększenie **BMR** i **termogenezy** (mięśnie + aktywacja UCP1 w BAT). To kluczowy mechanizm **termoregulacji długoterminowej**. Krótkoterminowa odpowiedź na zimno → drżenie mięśniowe + sympatyczna aktywacja BAT. Ciepło → spadek TRH/TSH. Klinicznie: u noworodków pierwsze odsysanie + ekspozycja → szczyt TSH (norma TSH przesiewowy z 3.–5. doby); niedoczynność tarczycy u dorosłych → nietolerancja zimna, hipotermia.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-155', 'single_choice', true),

-- Q156 | HIST-14-028 | Układ pokarmowy | Komórki Ito — cecha wątroby
('HIST-14-028', 'HIST-14',
 'Komórki Ito są cechą charakterystyczną budowy histologicznej:',
 '[{"id":"a","text":"Wątroby"},{"id":"b","text":"Części zewnątrzwydzielniczej trzustki"},{"id":"c","text":"Części wewnątrzwydzielniczej trzustki"},{"id":"d","text":"Miazgi zęba"},{"id":"e","text":"Nabłonka jelita cienkiego"}]'::jsonb,
 'a',
 $E$**Komórki Ito (gwiaździste, lipocyty wątrobowe, HSC)** leżą w **przestrzeni Dissego** wątroby (między hepatocytami a śródbłonkiem zatok). Cechy histologiczne: gwiaździsty kształt, charakterystyczne **krople lipidowe** zawierające **estry retinylu** — magazyn **witaminy A** (~80% witaminy A organizmu). Produkują też włókna retikulinowe macierzy. **W warunkach przewlekłego uszkodzenia wątroby** (alkohol, HCV, NASH) **ulegają aktywacji do miofibroblastów** — tracą krople, eksprymują α-SMA, produkują kolagen I, III → **włóknienie → marskość**. Klinicznie: kluczowa komórka w patogenezie marskości; cel terapii antyfibrotycznych.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-156', 'single_choice', true),

-- Q157 | HIST-14-029 | Układ pokarmowy | Nabłonek dwunastnicy
('HIST-14-029', 'HIST-14',
 'Błonę śluzową dwunastnicy pokrywa nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy płaski"},{"id":"b","text":"Dwuwarstwowy sześcienny"},{"id":"c","text":"Jednowarstwowy walcowaty"},{"id":"d","text":"Wielowarstwowy płaski nierogowaciejący"},{"id":"e","text":"Jednowarstwowy sześcienny"}]'::jsonb,
 'c',
 $E$Dwunastnica, jak całe jelito cienkie, wyścielona jest **nabłonkiem jednowarstwowym walcowatym z rąbkiem szczoteczkowym**. Komórki: **enterocyty**, **komórki kubkowe**, **komórki Panetha** (w dnie krypt), **komórki M**, **komórki enteroendokrynne** (DNES — sekretyna, CCK, GIP, motylina). Patognomoniczna cecha **dwunastnicy**: **gruczoły Brunnera w błonie podśluzowej** — produkują śluz alkaliczny i EGF. **Kosmki dwunastnicze** są szerokie, **liściaste**. Klinicznie: wrzód dwunastnicy (najczęściej opuszka, H. pylori) — ból nocny ustępujący po posiłku; zanik kosmków w celiakii rozpoczyna się od dwunastnicy.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-157', 'single_choice', true),

-- Q158 | HIST-16-006 | Skóra | Warstwa siateczkowata — tkanka łączna zbita nieregularna
('HIST-16-006', 'HIST-16',
 'Warstwa siateczkowa skóry właściwej zbudowana jest z tkanki:',
 '[{"id":"a","text":"Łącznej luźnej"},{"id":"b","text":"Łącznej zbitej (zwartej) o utkaniu nieregularnym"},{"id":"c","text":"Łącznej zbitej o utkaniu regularnym"},{"id":"d","text":"Łącznej siateczkowej"},{"id":"e","text":"A, B"}]'::jsonb,
 'b',
 $E$**Skóra właściwa (dermis)** dzieli się na: **warstwę brodawkowatą (pars papillaris)** — z **tkanki łącznej luźnej**, wpukla się do naskórka, zawiera podbrodawkowaty splot naczyniowy, ciałka Meissnera; **warstwę siateczkowatą (pars reticularis)** — z **tkanki łącznej zbitej o utkaniu nieregularnym**, grube pęczki kolagenu I biegnące w różnych kierunkach + włókna sprężyste, zawiera mieszki włosowe, gruczoły łojowe i potowe, ciałka Vatera-Paciniego. Klinicznie: rozstępy → uszkodzenie warstwy siateczkowatej; **linie napięcia Langera** wynikają z dominującego kierunku włókien kolagenowych.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-158', 'single_choice', true),

-- Q159 | HIST-16-007 | Skóra | Gruczoły potowe — komórki jasne
('HIST-16-007', 'HIST-16',
 'Wodę i elektrolity (głównie jony sodu i chloru) wydzielają:',
 '[{"id":"a","text":"Komórki jasne odcinków wydzielniczych gruczołów potowych"},{"id":"b","text":"Komórki jasne przewodów wyprowadzających gruczołów potowych"},{"id":"c","text":"Komórki ciemne odcinków wydzielniczych gruczołów potowych"},{"id":"d","text":"Komórki ciemne przewodów wyprowadzających gruczołów potowych"},{"id":"e","text":"Komórki mioepitelialne"}]'::jsonb,
 'a',
 $E$**Gruczoły potowe ekrynowe** — część wydzielnicza z trzema typami komórek: **jasne (clear cells)** — liczne **mitochondria**, **kanaliki międzykomórkowe**, wydzielają **wodę i elektrolity (Na⁺, Cl⁻, K⁺)** → **płyn pierwotny izotoniczny**; **ciemne (dark cells)** — z **ziarnami mucynowymi/glikoproteinowymi**; **mioepitelialne** — kurczliwe. **Przewody wyprowadzające** (dwuwarstwowy nabłonek sześcienny) **reabsorbują Na⁺** → ostateczny pot jest **hipotoniczny**. Klinicznie: w **mukowiscydozie** defekt CFTR → niemożność reabsorpcji Cl⁻ w przewodach → wysokie chlorki w pocie (>60 mmol/l) — **test potowy diagnostyczny**.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-159', 'single_choice', true),

-- Q160 | HIST-08-002 | Kości | Osteoblasty — pochodzenie i produkty
('HIST-08-002', 'HIST-08',
 'Osteoblasty:',
 '[{"id":"a","text":"Wywodzą się z mezenchymalnych komórek macierzystych"},{"id":"b","text":"Produkują organiczne składniki macierzy kostnej, zwłaszcza włókna kolagenu typu III"},{"id":"c","text":"Produkują proteoglikany i glikoproteiny macierzy kostnej"},{"id":"d","text":"A, C"},{"id":"e","text":"B, C"}]'::jsonb,
 'd',
 $E$**Osteoblasty** pochodzą z **mezenchymalnych komórek macierzystych (MSC)** szpiku kostnego — różnicowanie pod wpływem **Runx2/Cbfa1**, **Osterix**, **Wnt/β-katenina**, BMP-2. Produkują **osteoid** — macierz organiczną zawierającą **kolagen typu I** (~90%, NIE III!) oraz **proteoglikany** (decoryna, biglikan), **glikoproteiny** (osteokalcyna, osteopontyna, osteonektyna, BSP), **fosfatazę alkaliczną** (umożliwia mineralizację). Mineralizacja przez **pęcherzyki macierzy** zawierające jony Ca²⁺ i fosforany. Mnemonik: **"OsteoBLAST BUDUJE, klast łamie"**. Klinicznie: fosfataza alkaliczna kostna (BAP) — marker tworzenia kości; osteokalcyna — marker aktywności osteoblastów.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-160', 'single_choice', true),

-- Q161 | HIST-08-003 | Kości | Osteoblasty (synteza) vs osteoklasty (resorpcja) — FAŁSZYWE
('HIST-08-003', 'HIST-08',
 'Wskaż zdanie fałszywe dotyczące procesu tworzenia kości:',
 '[{"id":"a","text":"W trakcie syntezy macierzy kostnej i wapnienia OSTEOKLASTY mają postać spolaryzowanych komórek i wykazują cechy ultrastrukturalne typowe dla komórek aktywnie syntetyzujących i wydzielających białka"},{"id":"b","text":"Składniki macierzy wydzielane są na powierzchni komórki znajdującej się w kontakcie z już istniejącą macierzą kostną; powstaje osteoid między warstwą osteoblastów a wcześniej wytworzoną kością"},{"id":"c","text":"Osteoblasty mogą produkować otoczone błoną pęcherzyki macierzy bogate w zasadową fosfatazę"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'a',
 $E$Zdanie A jest fałszywe — to **OSTEOBLASTY**, nie **OSTEOKLASTY**, syntetyzują macierz. **Osteoklasty** to komórki **wielojądrowe** (do 50 jąder), z linii szpikowej (fuzja monocytów/makrofagów), **resorbujące** kość przez **rąbek koronkowy (ruffled border)** w zatoce Howshipa — sekretują H⁺ (V-ATPaza) rozpuszczające hydroksyapatyt + **katepsyna K** trawiąca kolagen. **Osteoblasty** są spolaryzowane, z dużym RER i Golgi, produkują osteoid i pęcherzyki macierzy z fosfatazą zasadową. Klinicznie: **inhibitory osteoklastów** (bisfosfoniany, denosumab anty-RANKL) w osteoporozie; **stymulatory osteoblastów** (teriparatyd PTH 1-34) — terapia anaboliczna.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-161', 'single_choice', true),

-- Q162 | HIST-18-017 | Gruczoły wewnątrzwydzielnicze | Aldosteron — mineralokortykoid
('HIST-18-017', 'HIST-18',
 'Aldosteron należy do:',
 '[{"id":"a","text":"Hormonów tropowych"},{"id":"b","text":"Mineralokortykoidów"},{"id":"c","text":"Glikokortykoidów"},{"id":"d","text":"Hormonów rdzenia nadnerczy"},{"id":"e","text":"A, B"}]'::jsonb,
 'b',
 $E$**Aldosteron** to główny **mineralokortykoid** produkowany w **warstwie kłębkowatej** kory nadnerczy. Działa na **receptor mineralokortykoidowy (MR)** w komórkach cewki dalszej i zbiorczej nerki → wzrost **ENaC** i **Na⁺/K⁺-ATPazy** → **reabsorpcja Na⁺ (+wody) i wydalanie K⁺ i H⁺**. Regulacja: **układ RAA** (renina → ANG II → aldosteron) + **hiperkaliemia** + niewielki wpływ ACTH. **Glikokortykoidy** (kortyzol) z warstwy pasmowatej, **katecholaminy** z rdzenia, **hormony tropowe** z przysadki. Klinicznie: **zespół Conna** (gruczolak/hiperplazja kłębkowatej) → **nadciśnienie + hipokaliemia + alkaloza**; niedobór (Addison) → hiponatremia, hiperkaliemia, kwasica.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-162', 'single_choice', true),

-- Q163 | HIST-19-021 | Układ rozrodczy | Najądrze — komórki główne i macierzyste
('HIST-19-021', 'HIST-19',
 'Wskaż zdanie fałszywe dotyczące nabłonka przewodu najądrza:',
 '[{"id":"a","text":"Przewód najądrza wyścielony jest nabłonkiem wielorzędowym walcowatym"},{"id":"b","text":"Nabłonek przewodu najądrza zawiera m.in. walcowate komórki główne z charakterystycznymi długimi stereociliami"},{"id":"c","text":"Nabłonek przewodu najądrza nie zawiera komórek macierzystych"},{"id":"d","text":"Komórki główne usuwają większość wody i ciałek resztkowych dostających się do najądrza wraz z plemnikami"},{"id":"e","text":"Komórki główne wydzielają substancje znacząco zmieniające skład płynu, w którym zawieszone są plemniki"}]'::jsonb,
 'c',
 $E$Zdanie C jest fałszywe: nabłonek najądrza **ZAWIERA komórki macierzyste** — **komórki podstawne (basal cells)** spoczywające na błonie podstawnej, niesiągające światła kanalika, regenerują nabłonek po uszkodzeniu. Nabłonek: **wielorzędowy walcowaty** z **komórkami głównymi** — **długie stereocilia** (NIE migawki — nieruchome wypustki cytoplazmatyczne) — reabsorpcja wody i ciałek resztkowych, wydzielanie czynników dojrzewania plemników (β-defensyny, GPX5) → plemniki nabywają **ruchliwości i zdolności do zapłodnienia**. Klinicznie: zapalenie najądrza (chlamydia, gonorrhea u młodych; E. coli u starszych) — ból, obrzęk; cysty najądrza częste.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-163', 'single_choice', true),

-- Q164 | HIST-14-030 | Układ pokarmowy | Ślinianka przyuszna — wstawki i przewody prążkowane
('HIST-14-030', 'HIST-14',
 'Wstawki i przewody prążkowane to cecha:',
 '[{"id":"a","text":"Ślinianki przyusznej"},{"id":"b","text":"Przestrzeni Dissego"},{"id":"c","text":"Hepatocytów"},{"id":"d","text":"Błony podśluzowej jelita grubego"},{"id":"e","text":"A, D"}]'::jsonb,
 'a',
 $E$**Ślinianka przyuszna (parotis)** — czysto surowicza, ma rozbudowany system **przewodów wyprowadzających**: **wstawki (intercalated ducts)** — najmniejsze, nabłonek sześcienny, wychodzą z pęcherzyków; **przewody prążkowane (striated ducts)** — nabłonek walcowaty z **prążkowaniem podstawnym** (głębokie wpuklenia błony podstawnej + mitochondria — energia dla reabsorpcji NaCl i sekrecji K⁺, HCO₃⁻); **przewody międzyzrazikowe**; **przewód Stenona** (uchodzi naprzeciw 2. zęba trzonowego górnego). **Trzustka** ma wstawki + komórki centroacinarne, ale **NIE MA** przewodów prążkowanych. Klinicznie: gruczolak wielopostaciowy — najczęstszy guz parotis; świnka (wirus paramyxoviral).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-164', 'single_choice', true),

-- Q165 | HIST-14-031 | Układ pokarmowy | Nabłonek jelita czczego
('HIST-14-031', 'HIST-14',
 'Błona śluzowa jelita czczego wyścielona jest nabłonkiem:',
 '[{"id":"a","text":"Jednowarstwowym walcowatym"},{"id":"b","text":"Jednowarstwowym sześciennym"},{"id":"c","text":"Wielowarstwowym płaskim rogowaciejącym"},{"id":"d","text":"Wielorzędowym walcowatym"},{"id":"e","text":"Brak prawidłowej odpowiedzi"}]'::jsonb,
 'a',
 $E$**Jelito czcze** (jak całe jelito cienkie) wyścielone jest **nabłonkiem jednowarstwowym walcowatym z rąbkiem szczoteczkowym** (mikrokosmkami enterocytów). Charakteryzuje się: **długie i gęste kosmki** (palczaste), **liczne fałdy okrężne** Kerckringi (najwięcej w czczem), **brak gruczołów Brunnera** (te tylko w dwunastnicy), **mało kępek Peyera**. Powierzchnia chłonna zwiększona ~600× przez fałdy + kosmki + mikrokosmki. Skład nabłonka: **enterocyty** (>90%), **komórki kubkowe**, **Panetha**, **enteroendokrynne**, **M nad kępkami Peyera**. Klinicznie: czcze — najbardziej intensywne miejsce wchłaniania; nowotwory rakowiakowate (NET) i adenocarcinoma rzadkie w jelicie cienkim.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-165', 'single_choice', true),

-- Q166 | HIST-13-008 | Układ odpornościowy | Kępki Peyera — jelito kręte
('HIST-13-008', 'HIST-13',
 'Kępki Peyera:',
 '[{"id":"a","text":"To duże skupiska grudek chłonnych"},{"id":"b","text":"Występują licznie w ścianie jelita krętego"},{"id":"c","text":"Występują licznie w migdałkach"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$**Kępki Peyera (Peyer's patches)** to **agregaty grudek chłonnych** (~10–250 grudek) w **blaszce właściwej i podśluzowej** **jelita krętego** (ileum) — szczególnie w jego dystalnej części. Element **MALT/GALT**. Pokryte **FAE (follicle-associated epithelium)** zawierającym **komórki M** — transcytoza antygenów. Inicjacja odpowiedzi IgA. **Migdałki** mają własne grudki chłonne z kryptami — **nie zawierają kępek Peyera**. Klinicznie: kępki Peyera bramą wejścia dla **Salmonella typhi**, prionów (vCJD), poliowirus; w **chorobie Crohna** mogą stanowić punkt początkowy zmian w jelicie krętym.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-166', 'single_choice', true),

-- Q167 | HIST-20-012 | Oko i ucho | Twardówka — kolagen typu I
('HIST-20-012', 'HIST-20',
 'W twardówce oka występuje kolagen typu:',
 '[{"id":"a","text":"I"},{"id":"b","text":"II"},{"id":"c","text":"IV"},{"id":"d","text":"XII"},{"id":"e","text":"C, D"}]'::jsonb,
 'a',
 $E$**Twardówka (sclera)** zbudowana głównie z **kolagenu typu I** (i niewielkich ilości III) — białe, mocne włókna ułożone w **różnych kierunkach** (utkanie nieregularne) zapewniają twardości i mechanicznej ochrony gałce ocznej. Uboga w naczynia i komórki (fibroblasty), nieprzezroczysta dzięki nieuporządkowanemu układowi włókien. **Rogówka** też ma kolagen I, ale w **wyjątkowo regularnym układzie** (równoległe lamelle) → przezroczystość. **Kolagen II** to chrząstka, **IV** błony podstawne, **III** włókna retikulinowe. Klinicznie: niebieskie twardówki w **wrodzonej łamliwości kości (OI)** — defekt COL1A1/A2; **zapalenie twardówki (scleritis)** w RA, GPA.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-167', 'single_choice', true),

-- Q168 | HIST-19-022 | Układ rozrodczy | Szyjka macicy — błona śluzowa nie ulega złuszczaniu
('HIST-19-022', 'HIST-19',
 'Błona śluzowa kanału szyjki macicy:',
 '[{"id":"a","text":"Nie zawiera tętnic spiralnych"},{"id":"b","text":"Nie zmienia w czasie cyklu jajnikowego swojej wynoszącej 2-3 mm grubości"},{"id":"c","text":"Jest złuszczana podczas miesiączki"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$**Endocervix (kanał szyjki macicy)** wyścielony jest **nabłonkiem jednowarstwowym walcowatym śluzowym** z **gruczołami szyjkowymi**. W odróżnieniu od endometrium: NIE zawiera **tętnic spiralnych** (te są tylko w warstwie czynnościowej endometrium), NIE ulega cyklicznym zmianom grubości — **stała 2–3 mm**, NIE ulega **złuszczaniu podczas miesiączki**. Co się zmienia: **właściwości śluzu szyjkowego** — w fazie folikularnej (estrogen) przezroczysty, ciągliwy, "fern-test" pozytywny; w fazie lutealnej (progesteron) gęsty, lepki (bariera dla plemników). Klinicznie: cysty Nabotha — zaczopowane gruczoły endocervix.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-168', 'single_choice', true),

-- Q169 | HIST-15-017 | Układ oddechowy | Surfaktant — pneumocyty II
('HIST-15-017', 'HIST-15',
 'Surfaktant płucny produkowany jest przez:',
 '[{"id":"a","text":"Gruczoły śluzowo-surowicze błony podśluzowej tchawicy"},{"id":"b","text":"Pneumocyty typu I"},{"id":"c","text":"Pneumocyty typu II"},{"id":"d","text":"Pneumocyty typu III"},{"id":"e","text":"Komórki szczoteczkowe nabłonka dróg oddechowych"}]'::jsonb,
 'c',
 $E$**Pneumocyty typu II (komórki ziarniste)** — sześcienne komórki w narożnikach pęcherzyków, ~60% liczby ale ~5% powierzchni. Bogata cytoplazma: **RER, mitochondria, Golgi, ciałka blaszkowate (lamellar bodies)** — magazyn **surfaktantu**. Surfaktant: **fosfolipidy** (głównie **DPPC**, ~70%) + **białka SP**: **SP-A, SP-D** (hydrofilne, immunomodulacja), **SP-B, SP-C** (hydrofobowe — aktywność powierzchniowa). Funkcja: **obniża napięcie powierzchniowe** w pęcherzykach → zapobiega zapadaniu. Pneumocyty II to też **komórki macierzyste** dla pneumocytów I. Klinicznie: niedobór u wcześniaków → **RDS/choroba błon szklistych** — leczenie surfaktantem egzogennym (poractant alfa).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-169', 'single_choice', true),

-- Q170 | HIST-14-032 | Układ pokarmowy | Embriologia przewodu pokarmowego i oddechowego (FAŁSZYWE)
('HIST-14-032', 'HIST-14',
 'Wskaż zdania fałszywe:',
 '[{"id":"a","text":"Nabłonek dróg oddechowych różnicuje się z mezodermy"},{"id":"b","text":"Część brzuszna jelita przedniego różnicuje się podczas embriogenezy w zawiązek przełyku"},{"id":"c","text":"Kanał odbytniczy różnicuje się około 9. tygodnia ciąży"},{"id":"d","text":"B, C"},{"id":"e","text":"A, B"}]'::jsonb,
 'e',
 $E$Zdanie A jest fałszywe: **nabłonek dróg oddechowych** różnicuje się z **ENDODERMY jelita przedniego** — pączek płucny wyrasta z brzusznej ściany jelita przedniego ok. 4. tygodnia. **Mezoderma trzewna** → chrząstki, mięśnie gładkie, tkanka łączna, naczynia dróg oddechowych. Zdanie B jest fałszywe: **brzuszna część jelita przedniego** różnicuje się w **zawiązek dróg oddechowych** — przełyk powstaje z **grzbietowej** części jelita przedniego, oddzielonej **przegrodą tchawiczo-przełykową**. Zdanie C prawdziwe: błona stekowa pęka ~7.–9. tydzień, kanał odbytniczy formuje się z **proktodeum** (ektoderma) + części **jelita tylnego** (endoderma). Klinicznie: zaburzenia przegrody tchawiczo-przełykowej → **przetoki TE** (EA/TEF, 1/3000 noworodków).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-170', 'single_choice', true),

-- Q171 | HIST-11-007 | Układ krążenia | Embriologia — żyła wrotna (FAŁSZYWE)
('HIST-11-007', 'HIST-11',
 'Wskaż zdania fałszywe dotyczące embriologii wątroby i krążenia:',
 '[{"id":"a","text":"Zawiązek wątroby i kanalików żółciowych powstaje około 4. tygodnia ciąży"},{"id":"b","text":"Podczas embriogenezy żyła wrotna powstaje z prawej żyły żółtkowej"},{"id":"c","text":"Krew z sieci układu brzusznego spływa do zatoki żylnej"},{"id":"d","text":"B, C"},{"id":"e","text":"A, C"}]'::jsonb,
 'd',
 $E$Zdanie A prawdziwe — **zawiązek wątroby (diverticulum hepaticum)** wyrasta z brzusznej ściany jelita przedniego ~4. tydzień, wnika w **przegrodę poprzeczną**. Zdanie B fałszywe — **żyła wrotna** powstaje z anastomoz pomiędzy **żyłami żółtkowymi (vitelline veins)** wokół jelita przedniego; z **lewej żyły żółtkowej + środkowej anastomozy**, prawa żyła żółtkowa zanika dystalnie. Zdanie C fałszywe — po wykształceniu wątroby krew z układu wrotnego spływa przez **żyły wątrobowe → żyłę główną dolną → przedsionek prawy** (nie do zatoki żylnej). Klinicznie: wady embriologiczne tych anastomoz → **agenezja żyły wrotnej** (rzadka).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-171', 'single_choice', true),

-- Q172 | HIST-12-011 | Krew i hemopoeza | Szpik kostny — hemopoeza
('HIST-12-011', 'HIST-12',
 'Wskaż zdanie prawdziwe dotyczące histologii szpiku kostnego:',
 '[{"id":"a","text":"W warunkach fizjologicznych produkcja komórek krwi przez szpik kostny jest dostosowana do potrzeb organizmu, z możliwością kilkukrotnego zwiększenia aktywności w bardzo krótkim czasie"},{"id":"b","text":"Szpik kostny znajduje się wewnątrz jam szpikowych kości długich oraz w małych jamkach pomiędzy beleczkami kości gąbczastej"},{"id":"c","text":"Czerwony szpik kostny jest zaangażowany w proces hemopoezy"},{"id":"d","text":"B, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$Wszystkie zdania prawdziwe. **Szpik czerwony** — aktywnie krwiotwórczy, wypełnia kości gąbczastej (mostek, miednica, kręgi, żebra, łopatki, czaszka, **nasada kości udowej**) i jamy kości długich u dzieci. U dorosłych w trzonach kości długich szpik staje się **żółty (adipocyty)** — rezerwa reaktywowana w niedotlenieniu. Hemopoeza ma **dużą rezerwę** — pod wpływem **EPO, G-CSF, TPO** produkcja może wzrosnąć **3–10×**. **Komórki macierzyste HSC** (CD34⁺) w niszy osteoblastycznej i naczyniowej. Klinicznie: biopsja szpiku (talerz biodrowy) — diagnostyka hematologiczna; przeszczep szpiku w białaczkach.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-172', 'single_choice', true),

-- Q173 | HIST-12-012 | Krew i hemopoeza | Erytropoeza — erytropoetyna i synteza hemu (FAŁSZYWE)
('HIST-12-012', 'HIST-12',
 'Wskaż zdanie fałszywe dotyczące erytropoezy:',
 '[{"id":"a","text":"Erytropoeza trwa około tygodnia i obejmuje od trzech do pięciu podziałów komórkowych pomiędzy stadium komórki progenitorowej a etapem uwalniania funkcjonalnych komórek do krążenia"},{"id":"b","text":"Erytropoetyna to czynnik wzrostu wydzielany przez komórki nerek, niezbędny do powstawania erytrocytów"},{"id":"c","text":"Erytropoetyna stymuluje syntezę mRNA lipidowych składników hemoglobiny"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'c',
 $E$Zdanie C jest fałszywe: **hemoglobina** to **białko** — składa się z **globiny** (cztery łańcuchy polipeptydowe) i **hemu** (porfiryna z Fe²⁺ — związek **niebiałkowy, nie lipidowy**). EPO stymuluje syntezę **mRNA łańcuchów globiny** (białkowe) i pośrednio enzymów szlaku biosyntezy hemu. Zdania A i B prawdziwe: erytropoeza trwa ~7 dni z 3–5 podziałami (BFU-E → CFU-E → proerytroblast → erytroblasty → retikulocyt → erytrocyt); **EPO** produkowana przez **fibroblasty kory nerki** (peritubular interstitial cells) w odpowiedzi na hipoksję (HIF-1α/HIF-2α). Klinicznie: rekombinowana EPO (epoetyna) w niedokrwistości PChN i po chemioterapii.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-173', 'single_choice', true),

-- Q174 | HIST-18-018 | Gruczoły wewnątrzwydzielnicze | Hormony trzustki — bez somatotropiny
('HIST-18-018', 'HIST-18',
 'Do hormonów trzustkowych NIE należą:',
 '[{"id":"a","text":"Somatostatyna"},{"id":"b","text":"Somatotropina (GH)"},{"id":"c","text":"Polipeptyd trzustkowy"},{"id":"d","text":"Insulina"},{"id":"e","text":"Glukagon"}]'::jsonb,
 'b',
 $E$**Somatotropina (GH, hormon wzrostu)** to hormon **części przedniej przysadki mózgowej** produkowany przez **somatotropy** (~50% komórek przedniego płata). Trzustka endokrynna (**wyspy Langerhansa**) zawiera: **β (~70%) → insulina + amylina**, **α (~20%) → glukagon**, **δ (~5–10%) → somatostatyna** (trzustkowa, identyczna cząsteczka jak podwzgórzowa), **PP/F (~1–2%) → polipeptyd trzustkowy**, **ε → grelina**. Klinicznie: cukrzyca typu 1 (zniszczenie komórek β); insulinoma → hipoglikemia; glukagonoma → cukrzyca + rumień nekrolityczny; somatostatinoma → cukrzyca, kamica żółciowa, biegunka.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-174', 'single_choice', true),

-- Q175 | HIST-18-019 | Gruczoły wewnątrzwydzielnicze | Niedobór jodu — wole
('HIST-18-019', 'HIST-18',
 'Przewlekły brak jodu w diecie:',
 '[{"id":"a","text":"Hamuje produkcję hormonów tarczycy"},{"id":"b","text":"Wywołuje niedobór TSH"},{"id":"c","text":"Powoduje nadmierny wzrost pęcherzyków tarczycy i jej powiększenie"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$**Jod** niezbędny do syntezy **T3** (3 atomy) i **T4** (4 atomy). Niedobór jodu → upośledzenie syntezy hormonów (zdanie A prawdziwe) → osłabienie ujemnego sprzężenia zwrotnego → **WZROST TSH** (zdanie B fałszywe — TSH rośnie, nie maleje). Podwyższone TSH → stymulacja tyreocytów → **przerost pęcherzyków, hipertrofia i hiperplazja** → **wole (struma) endemiczne** (zdanie C prawdziwe). Klinicznie: **profilaktyka jodowa** (jodowana sól) zwalcza wole endemiczne; **wrodzona hipotyreoza** z niedoboru jodu u matki → **kretynizm** (opóźnienie umysłowe + wzrostu).$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-175', 'single_choice', true),

-- Q176 | HIST-18-020 | Gruczoły wewnątrzwydzielnicze | Receptor TSH — biegun podstawny tyreocytów
('HIST-18-020', 'HIST-18',
 'Receptory dla TSH zlokalizowane są w:',
 '[{"id":"a","text":"Apikalnej (szczytowej) części błony komórkowej tyreocytów"},{"id":"b","text":"Podstawnej (basolateralnej) części błony komórkowej tyreocytów"},{"id":"c","text":"Podstawno-bocznych domenach komórek kory nadnerczy"},{"id":"d","text":"Podstawno-bocznych domenach komórek C"},{"id":"e","text":"Mikrokosmkach komórek chromochłonnych"}]'::jsonb,
 'b',
 $E$**Tyreocyty** są silnie spolaryzowane. **Biegun apikalny** (szczytowy, skierowany do światła pęcherzyka z koloidem): mikrokosmki, **TPO** (tarczycowa peroksydaza), **pendryna** (transport jodu do koloidu). **Biegun podstawny (basolateralny)** (skierowany do naczyń): **receptor TSH (TSHR)** (Gs → cAMP), **NIS (sodium-iodide symporter)** (wychwytuje I⁻ z krwi), **transportery T3/T4** (wydzielanie hormonów do krwi). Klinicznie: **autoprzeciwciała anty-TSHR stymulujące** → **choroba Gravesa-Basedowa** (nadczynność, wytrzeszcz); blokujące → wrodzona hipotyreoza; perchloran i tiocyjan blokują NIS.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-176', 'single_choice', true),

-- Q177 | HIST-19-023 | Układ rozrodczy | Ciałko żółte — gruczoł endokrynny w korze jajnika
('HIST-19-023', 'HIST-19',
 'Ciałko żółte to:',
 '[{"id":"a","text":"Gruczoł endokrynny w korze jajnika"},{"id":"b","text":"Gruczoł egzokrynny w korze jajnika"},{"id":"c","text":"Gruczoł endokrynny w rdzeniu jajnika"},{"id":"d","text":"Gruczoł egzokrynny w rdzeniu jajnika"},{"id":"e","text":"Blizna łącznotkankowa"}]'::jsonb,
 'a',
 $E$**Ciałko żółte (corpus luteum)** powstaje **w korze jajnika** z pęcherzyka Graafa po **owulacji** — **luteinizacja**: komórki **ziarniste (granulosa-lutein cells)** i **osłonki wewnętrznej (theca-lutein cells)** powiększają się, gromadzą **lipidy** i eksprymują enzymy steroidogenezy. Funkcja **endokrynna**: głównie **progesteron** (z granulosa-lutein), **estrogeny** i **inhibina** (z theca-lutein). Dwie sytuacje: **ciałko menstruacyjne** → regresja po ~10 dniach → **blizna (corpus albicans)**; **ciałko ciążowe** — utrzymywane przez **β-hCG** syncytiotrofoblastu do ~10. tygodnia. Klinicznie: niewydolność lutealna → poronienia wczesne; ciało żółte cystyczne → cysta jajnika ustępująca samoistnie.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-177', 'single_choice', true),

-- Q178 | HIST-20-013 | Oko i ucho | Błona Descemeta — rogówka
('HIST-20-013', 'HIST-20',
 'Błona Descemeta:',
 '[{"id":"a","text":"Jest elementem budowy histologicznej twardówki"},{"id":"b","text":"Występuje w powiece"},{"id":"c","text":"Jest cechą soczewki"},{"id":"d","text":"Jest elementem budowy histologicznej rogówki oka"},{"id":"e","text":"Brak prawidłowej odpowiedzi"}]'::jsonb,
 'd',
 $E$**Błona Descemeta** to **gruba błona podstawna śródbłonka rogówki** — leży między **stromą rogówki** a **śródbłonkiem**. Zbudowana z **kolagenu typu IV i VIII**, lamininy. 5 warstw rogówki (od przodu): **nabłonek przedni** (wielowarstwowy płaski nierogowaciejący, ~5 warstw), **warstwa Bowmana** (nie regeneruje!), **stroma** (~90% grubości, keratocyty), **błona Descemeta**, **śródbłonek** (jednowarstwowy płaski, nie dzieli się — utrata komórek → zaburzenie pomp Na⁺/K⁺-ATPazy → obrzęk rogówki). Klinicznie: **pierścień Kaysera-Fleischera** (depozyty miedzi w błonie Descemeta) → **choroba Wilsona**; **dystrofia Fuchsa** → utrata śródbłonka, obrzęk.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-178', 'single_choice', true),

-- Q179 | HIST-07-004 | Chrząstka | Chrząstka włóknista — kolagen I, nie IV (FAŁSZYWE)
('HIST-07-004', 'HIST-07',
 'Wskaż zdanie fałszywe dotyczące chrząstki włóknistej:',
 '[{"id":"a","text":"Chondrocyty chrząstki włóknistej występują pojedynczo"},{"id":"b","text":"Chondrocyty chrząstki włóknistej mogą występować w ułożonych liniowo grupach izogenicznych, produkując kolagen typu IV"},{"id":"c","text":"Wokół chondrocytów chrząstki włóknistej jest zwykle niewiele macierzy"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'b',
 $E$Zdanie B jest fałszywe: chondrocyty chrząstki włóknistej produkują **kolagen typu I** (dominujący, włóknisty) i **typu II** — NIE typu IV (kolagen IV to składnik **błon podstawnych**). Chrząstka włóknista: grube wiązki **włókien kolagenowych typu I** + niewielkie ilości macierzy chrząstkowej (z agrekanem). **Brak ochrzęstnej**. Chondrocyty: **pojedynczo** lub w **liniowo ułożonych grupach izogenicznych** wzdłuż włókien. Lokalizacja: **krążki międzykręgowe** (pierścień włóknisty), **spojenie łonowe**, **łąkotki kolanowe**, **przyczepy ścięgien i więzadeł do kości**. Klinicznie: dyskopatia (przepuklina jądra miażdżystego przez pierścień włóknisty); pęknięcie łąkotki — typowy uraz sportowy.$E$,
 'LDEK 2024 sesja 1', 'HISLEK-e2024-1-179', 'single_choice', true)

ON CONFLICT (id) DO UPDATE SET
  text              = EXCLUDED.text,
  options           = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation       = EXCLUDED.explanation,
  source_exam       = EXCLUDED.source_exam,
  source_code       = EXCLUDED.source_code;

-- ============================================================
-- KROK 2: Aktualizacja question_count
-- ============================================================

UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-05' AND is_active = true) WHERE id = 'HIST-05';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-06' AND is_active = true) WHERE id = 'HIST-06';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-07' AND is_active = true) WHERE id = 'HIST-07';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-08' AND is_active = true) WHERE id = 'HIST-08';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-09' AND is_active = true) WHERE id = 'HIST-09';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-11' AND is_active = true) WHERE id = 'HIST-11';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-12' AND is_active = true) WHERE id = 'HIST-12';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-13' AND is_active = true) WHERE id = 'HIST-13';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-14' AND is_active = true) WHERE id = 'HIST-14';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-15' AND is_active = true) WHERE id = 'HIST-15';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-16' AND is_active = true) WHERE id = 'HIST-16';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-18' AND is_active = true) WHERE id = 'HIST-18';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-19' AND is_active = true) WHERE id = 'HIST-19';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-20' AND is_active = true) WHERE id = 'HIST-20';

-- ============================================================
-- WERYFIKACJA (opcjonalnie)
-- ============================================================

-- SELECT topic_id, COUNT(*) as n FROM questions
-- WHERE id LIKE 'HIST-%' AND is_active = true
-- GROUP BY topic_id ORDER BY topic_id;
