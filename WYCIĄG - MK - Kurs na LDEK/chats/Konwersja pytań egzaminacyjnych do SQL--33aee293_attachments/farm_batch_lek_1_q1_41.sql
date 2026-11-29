-- ============================================================
-- BATCH: e_farm_lek_2025/1  ·  stoma-farmakologia
-- Pytania z egzaminu FARMA SUM 2025 LEKARSKI I termin (pyt. 1-41)
-- 37 unikalnych pytań (po wyrzuceniu duplikatów z lek-dent I termin)
-- Pominięto: Q11, 12, 14, 15 (duplikaty z lek-dent farm-06-004,
--   farm-07-001, farm-12-003, farm-02-006)
-- Topics dotknięte: FARM-01, 02, 03, 04, 06, 07, 08, 10, 12, 14, 16, 17
-- Author: Claude                Date: 2026-05-19
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
VALUES

-- ====================== FARM-01 (2 pytania) ======================

('farm-01-008', 'FARM-01',
 'Zdolność leku do aktywacji szlaku transdukcji sygnału w wyniku połączenia leku z receptorem to:',
 '[
   {"id":"a","text":"Powinowactwo"},
   {"id":"b","text":"Właściwość typowa dla agonistów"},
   {"id":"c","text":"Aktywność wewnętrzna"},
   {"id":"d","text":"Prawidłowe odpowiedzi A, B i C"},
   {"id":"e","text":"Prawidłowe odpowiedzi B i C"}
 ]'::jsonb,
 'e',
 '**Powinowactwo** (*affinity*, Kd/Ki) — jak silnie lek wiąże się z receptorem; właściwość **każdego liganda** (agonisty, antagonisty, modulatora). **Aktywność wewnętrzna** (*intrinsic activity*, *efficacy*) — czy lek po związaniu **aktywuje** szlak transdukcji sygnału; to cecha **agonistów** (pełnych IA=1, częściowych 0<IA<1), ale **NIE antagonistów** (IA=0). Stąd zdolność do aktywacji szlaku to jednocześnie *aktywność wewnętrzna* (C) **i** *cecha agonistów* (B) → odp. **E**. Powinowactwo (A) jest niezbędne do wiązania, ale samo nie wystarczy do aktywacji.',
 'Receptory i mechanizmy działania',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-01-009', 'FARM-01',
 'Zdolność do hamowania konstytutywnej aktywności receptorów to cecha:',
 '[
   {"id":"a","text":"Agonistów"},
   {"id":"b","text":"Odwrotnych agonistów"},
   {"id":"c","text":"Częściowych agonistów"},
   {"id":"d","text":"Antagonistów"},
   {"id":"e","text":"Prawidłowe odpowiedzi B i D"}
 ]'::jsonb,
 'b',
 '**Odwrotny agonista** (*inverse agonist*) wiąże się z receptorem o **konstytutywnej aktywności** (aktywnym nawet bez ligandu, np. H1, CB1, niektóre receptory serotoninowe) i przesuwa go w stan **nieaktywny** → spadek sygnału **poniżej** poziomu spoczynkowego. *Antagonista neutralny* (D) tylko blokuje miejsce wiązania, nie zmienia bazowej aktywności konstytutywnej — **stąd D nie pasuje**. Klasyczne odwrotne agonisty: niektóre antyhistaminy H1 (cetyryzyna, loratadyna), β-blokery (propranolol), β-karboliny na GABA-A.',
 'Receptory i mechanizmy działania',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-02 (4 pytania) ======================

('farm-02-012', 'FARM-02',
 'Proszę wskazać zestaw, w którym zostały ujęte jedynie leki będące antagonistami receptorów histaminowych H1 drugiej generacji:',
 '[
   {"id":"a","text":"hydroksyzyna, cetyryzyna, feksofenadyna"},
   {"id":"b","text":"cetyryzyna, feksofenadyna, bilastyna"},
   {"id":"c","text":"feksofenadyna, bilastyna, antazolina"},
   {"id":"d","text":"bilastyna, antazolina, lewocetyryzyna"},
   {"id":"e","text":"antazolina, lewocetyryzyna, difenhydramina"}
 ]'::jsonb,
 'b',
 '**II generacja antyhistaminowych H1**: *cetyryzyna*, *lewocetyryzyna*, *loratadyna*, *desloratadyna*, *feksofenadyna*, *bilastyna*, *rupatadyna*, *azelastyna* (donosowo/oczne) — **nie przechodzą BBB** → bez sedacji, bez działania antycholinergicznego, długi t½ (1×/dobę). **I generacja**: *antazolina*, *hydroksyzyna*, *klemastyna*, *prometazyna*, *difenhydramina*, *dimenhydrynat*, *ketotyfen* — *sedacja* + suchość w ustach + retencja moczu. Tylko opcja B (cetyryzyna + feksofenadyna + bilastyna) zawiera **3 leki II gen** — w pozostałych miesza się z I gen.',
 'Histamina i leki przeciwhistaminowe',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-02-013', 'FARM-02',
 'Cyproheptadyna jest antagonistą receptorów:',
 '[
   {"id":"a","text":"5-HT1A"},
   {"id":"b","text":"5-HT1B/D"},
   {"id":"c","text":"5-HT2"},
   {"id":"d","text":"5-HT3"},
   {"id":"e","text":"5-HT4"}
 ]'::jsonb,
 'c',
 '**Cyproheptadyna** — antagonista **5-HT2** + antagonista H1 + lekkie działanie antycholinergiczne. Wskazania: **zespół serotoninowy** (klasyczna odtrutka!), profilaktyka migreny u dzieci, zespół karcinoidu (kontrola objawów), poprawa apetytu (np. w kacheksji — *off-label*). NoP: sedacja, **↑ masy ciała** (jeden z najsilniejszych w tej kwestii), suchość w ustach, antycholinergiczne. Inne anty-5-HT2: *pizotyfen* (profilaktyka migreny), *metysergid* (migrena, dziś rzadko — włóknienie zaotrzewnowe). *Sumatryptan* (B) — agonista 5-HT1B/D; *ondansetron* (D) — antagonista 5-HT3.',
 'Serotonina i tryptany',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-02-014', 'FARM-02',
 'Lekami stosowanymi w profilaktyce i leczeniu wymiotów spowodowanych chemioterapią należą serotonin, czyli:',
 '[
   {"id":"a","text":"agoniści receptorów metabotropowych 5-HT1B/D"},
   {"id":"b","text":"agoniści receptorów jonotropowych 5-HT1B/D"},
   {"id":"c","text":"antagoniści receptorów metabotropowych 5-HT3"},
   {"id":"d","text":"antagoniści receptorów jonotropowych 5-HT3"},
   {"id":"e","text":"antagoniści receptorów metabotropowych 5-HT3"}
 ]'::jsonb,
 'd',
 '**Receptor 5-HT3 jest jonotropowy** — *kanał jonowy bramkowany ligandem*, w przeciwieństwie do pozostałych typów 5-HT (1, 2, 4, 5, 6, 7), które są **metabotropowe (GPCR)**. Po związaniu serotoniny napływa Na+/K+ → szybka depolaryzacja (ms). **Setrony** (*ondansetron*, *granisetron*, *palonosetron*, *tropisetron*, *dolasetron*) — antagoniści tego jonotropowego receptora w *area postrema* (CTZ) i w nerwie błędnym jelita → przeciwwymiotnie w **CINV** (chemotherapy-induced) i **PONV** (post-operative). Tryptany (5-HT1B/D) — *agoniści metabotropowych* (migrena).',
 'Setrony (antagoniści 5-HT3)',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-02-015', 'FARM-02',
 'W leczeniu wymiotów w przebiegu leczenia przeciwnowotworowego zastosowanie mają:',
 '[
   {"id":"a","text":"Antagoniści receptora 5-HT3"},
   {"id":"b","text":"Glikokortykosteroidy"},
   {"id":"c","text":"Antagoniści receptora NK1"},
   {"id":"d","text":"Antagoniści receptora dopaminowego"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'e',
 '**Profilaktyka CINV** (*chemotherapy-induced nausea/vomiting*) wymaga **wielolekowego schematu**, bo wymioty mają złożoną patofizjologię: (A) **setrony** (ondansetron, palonosetron) — wczesna faza (pierwsze 24 h); (B) **GKS** (deksametazon) — wzmacniają efekt setronów + ↓ obrzęku okołoneuronalnego w CTZ; (C) **antagoniści NK1** (aprepitant, fosaprepitant, rolapitant) — blokują substancję P → szczególnie skuteczne w **opóźnionej fazie** (>24 h po chemii); (D) **antagoniści D2** (metoklopramid, prochlorperazyna, olanzapina off-label) — alternatywa/dodatek. Standard dla *wysokoemetogennej chemii* (cisplatyna): **potrójna terapia** setron + deksametazon + aprepitant ± olanzapina.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-03 (5 pytań) ======================

('farm-03-018', 'FARM-03',
 'Zastosowanie w zapobieganiu i leczeniu zespołu rozpadu nowotworu ma:',
 '[
   {"id":"a","text":"Hydroksyzyna"},
   {"id":"b","text":"Kwas acetylosalicylowy"},
   {"id":"c","text":"Kolchicyna"},
   {"id":"d","text":"Allopurynol"},
   {"id":"e","text":"Niwolumab"}
 ]'::jsonb,
 'd',
 '**Zespół rozpadu nowotworu (TLS, tumor lysis syndrome)** — masowa śmierć komórek nowotworowych po chemioterapii (zwłaszcza w nowotworach hematologicznych: ostre białaczki, chłoniak Burkitta) → uwolnienie wewnątrzkomórkowych K+, fosforanu, kwasów nukleinowych → **hiperkaliemia, hiperfosfatemia, hiperurykemia, hipokalcemia** → AKI (krystaluria moczanowa w cewkach). **Profilaktyka**: *allopurynol* (inhibitor oksydazy ksantynowej → ↓ syntezy kw. moczowego) p.o. przed chemią + nawodnienie + alkalizacja moczu. **W ciężkich** (bardzo wysoka urikemia, nowotwory hematologiczne wysokiego ryzyka): **rasburykaza** (rekombinowana urikaza, rozkłada *już istniejący* kwas moczowy do allantoiny — działa szybciej).',
 'Allopurynol i febuksostat',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-03-019', 'FARM-03',
 'Do opioidów znajdujących się na II stopniu drabiny analgetycznej WHO należy:',
 '[
   {"id":"a","text":"Metadon"},
   {"id":"b","text":"Dihydrokodeina"},
   {"id":"c","text":"Buprenorfina"},
   {"id":"d","text":"Fentanyl"},
   {"id":"e","text":"Brak poprawnej odpowiedzi"}
 ]'::jsonb,
 'b',
 '**Drabina analgetyczna WHO** (trzy stopnie wprowadzone w 1986 dla bólu nowotworowego, dziś też dla ogólnego): **I stopień** — *NLPZ* i *paracetamol* (ból łagodny); **II stopień — opioidy słabe**: *kodeina*, **dihydrokodeina (DHC)**, *tramadol*, *tapentadol* — często w skojarzeniu z NLPZ (ból umiarkowany); **III stopień — opioidy silne**: *morfina*, *oksykodon*, *fentanyl*, *hydromorfon*, *metadon*, *buprenorfina*, *petydyna* (ból ciężki). **Dihydrokodeina** — pochodna kodeiny, działanie 1.5–2× silniejsze niż kodeina, **bez konieczności aktywacji przez CYP2D6** (zaleta u *poor metabolizers*, gdzie kodeina nie zadziała).',
 'Opioidy słabe (tramadol, kodeina)',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-03-020', 'FARM-03',
 'Do opioidów znajdujących się na III stopniu drabiny analgetycznej WHO należy:',
 '[
   {"id":"a","text":"Metadon"},
   {"id":"b","text":"Dihydrokodeina"},
   {"id":"c","text":"Buprenorfina"},
   {"id":"d","text":"Tramadol"},
   {"id":"e","text":"Prawidłowe odpowiedzi A i C"}
 ]'::jsonb,
 'e',
 '**III stopień drabiny WHO** (opioidy silne — ból ciężki): *morfina* (lek odniesienia), *oksykodon*, *fentanyl* (TTS plaster lub i.v.), *hydromorfon*, **metadon** (długi t½ ~24 h, dodatkowo antagonista NMDA — ból neuropatyczny + terapia uzależnień), **buprenorfina** (częściowy agonista µ + antagonista κ — plaster TTS), *petydyna* (krótko działająca, dziś rzadziej). *Dihydrokodeina* (B) i *tramadol* (D) — **II stopień** (opioidy słabe). Stąd A (metadon) + C (buprenorfina) → odp. E.',
 'Opioidy silne',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-03-021', 'FARM-03',
 'Proszę wskazać lek biologiczny stosowany w leczeniu RZS, który nie jest inhibitorem TNF-alfa:',
 '[
   {"id":"a","text":"Anakinra"},
   {"id":"b","text":"Rylonacept"},
   {"id":"c","text":"Adalimumab"},
   {"id":"d","text":"Prawidłowe odpowiedzi A i B"},
   {"id":"e","text":"Prawidłowe odpowiedzi A, B i C"}
 ]'::jsonb,
 'd',
 '**Anti-TNF-α biologiki** w RZS: *infliksymab* (chimeryczne mAb), *adalimumab* (ludzkie mAb), *golimumab*, *certolizumab pegol* (PEG-Fab), *etanercept* (receptor solubilny TNF-R2-Fc). **Anti-IL-1 biologiki** (*nie* TNF!): **anakinra** (rekombinowany antagonista IL-1R — IL-1Ra), **rylonacept** (IL-1 trap — fuzja Fc z domenami receptora IL-1), **kanakinumab** (anty-IL-1β mAb). Te ostatnie stosowane w zespołach autozapalnych (*CAPS*, *FMF*, dna oporna), chorobie Stilla dorosłych, w RZS rzadziej. *Adalimumab* (C) — anty-TNF, więc *odpada* z odpowiedzi. Stąd A + B → odp. D.',
 'Biologiczne DMARDy',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-03-022', 'FARM-03',
 'Wybierz prawidłowy zestaw. W leczeniu reumatoidalnego zapalenia stawów leki należą do grup:',
 '[
   {"id":"a","text":"zmniejszających objawy choroby np. metotreksat"},
   {"id":"b","text":"modyfikujących przebieg choroby syntetycznych np. metotreksat"},
   {"id":"c","text":"modyfikujących przebieg choroby celowanych np. hydroksychlorochina"},
   {"id":"d","text":"modyfikujących przebieg choroby biologicznych np. sulfasalazyna"},
   {"id":"e","text":"modyfikujących przebieg choroby syntetycznych np. metyloprednizolon"}
 ]'::jsonb,
 'b',
 '**Klasyfikacja DMARDs** (*Disease-Modifying Anti-Rheumatic Drugs*): **(1) csDMARDs** (*conventional synthetic*) — *metotreksat* (1. linia w RZS!), *sulfasalazyna*, *leflunomid*, *hydroksychlorochina*; **(2) bDMARDs** (*biological*) — anty-TNF (infliksymab, adalimumab), anty-IL6 (tocilizumab), anty-CD20 (rytuksymab), abatacept (CTLA4-Ig); **(3) tsDMARDs** (*targeted synthetic* / *celowane syntetyczne*) — JAK-inhibitory (*tofacytynib*, *barycytynib*, *upadacytynib*). **Metotreksat** to **csDMARD** → odp. B. Pozostałe błędne: hydroksychlorochina to csDMARD, *nie* celowany (C błąd); sulfasalazyna to klasyczna, *nie* biologiczna (D błąd); metyloprednizolon to **GKS**, nie DMARD (E błąd).',
 'DMARDy konwencjonalne',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-04 (1 pytanie) ======================

('farm-04-019', 'FARM-04',
 'Który z poniższych leków nie ma zastosowania w leczeniu nadciśnienia tętniczego w okresie ciąży:',
 '[
   {"id":"a","text":"Metyldopa"},
   {"id":"b","text":"Nifedypina"},
   {"id":"c","text":"Labetalol"},
   {"id":"d","text":"Ramipryl"},
   {"id":"e","text":"Dihydralazyna"}
 ]'::jsonb,
 'd',
 '**HTN w ciąży — leki BEZPIECZNE**: *metyldopa* (1. linia, najlepsze dane historyczne), *labetalol* (α+β bloker, też 1. linia), *nifedypina* o przedłużonym uwalnianiu (DHP CCB), *hydralazyna*/*dihydralazyna* i.v. (rzucawka). **PRZECIWWSKAZANE w ciąży**: **ACEI** (*ramipryl*, *kaptopryl*, *enalapryl*, *peryndopryl*) i **sartany** — *teratogenne*, uszkodzenie nerek płodu w II/III trymestrze → **oligohydramnion**, hipoplazja czaszki, *renin-angiotensin system blockade syndrome*. Dodatkowo unikać: *atenolol* (IUGR — opóźnienie wzrostu wewnątrzmacicznego), *tiazydy* (↓ objętości krwi krytyczna dla łożyska), *aliskiren*. Stąd D = ramipryl.',
 'Sympatykolityki ośrodkowe',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-06 (4 pytania) ======================

('farm-06-013', 'FARM-06',
 'Diuretykiem, który nie jest stosowany w leczeniu nadciśnienia tętniczego jest:',
 '[
   {"id":"a","text":"Spironolakton"},
   {"id":"b","text":"Acetazolamid"},
   {"id":"c","text":"Indapamid"},
   {"id":"d","text":"Torasemid"},
   {"id":"e","text":"Hydrochlorotiazyd"}
 ]'::jsonb,
 'b',
 '**Acetazolamid** — inhibitor anhydrazy węglanowej (CA) w cewce proksymalnej, słaby diuretyk, **NIE jest używany w HTN** (krótki efekt diuretyczny + kwasica metaboliczna jako NoP). Główne wskazania acetazolamidu: *jaskra* (zwłaszcza ostry napad zamykającego się kąta), *choroba wysokogórska* (profilaktyka), *alkaloza metaboliczna*, niektóre padaczki (rzadziej dziś). **W leczeniu HTN używamy**: *tiazydy* (HCTZ, indapamid, chlortalidon — C, E), *pętlowe* (torasemid, furosemid — D, zwłaszcza przy współistniejącej HF i obrzękach), *oszczędzające K+* (spironolakton, eplerenon — A, w opornym HTN lub aldosteronizmie pierwotnym).',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-06-014', 'FARM-06',
 'Wskaż niezalecaną kombinację leków hipotensyjnych:',
 '[
   {"id":"a","text":"Diuretyki tiazydowe + inhibitory konwertazy angiotensyny"},
   {"id":"b","text":"Bloker kanału wapniowego + inhibitor konwertazy angiotensyny"},
   {"id":"c","text":"Inhibitor konwertazy angiotensyny + antagonista receptora angiotensynowego"},
   {"id":"d","text":"Bloker kanału wapniowego + antagonista receptora angiotensynowego"},
   {"id":"e","text":"Diuretyki tiazydowe + antagonista receptora angiotensynowego"}
 ]'::jsonb,
 'c',
 '**ACEI + ARB (sartan)** — **NIEZALECANA** kombinacja. Obie blokują kaskadę RAA → *addytywna hiperkaliemia, ↓ GFR/AKI, hipotensja* **bez korzyści klinicznych**. Badania **ONTARGET** (telmisartan + ramipryl) i **ALTITUDE** (aliskiren + ACEI/ARB) udowodniły: *więcej szkody niż pożytku*. FDA i ESC obecnie **odradzają** to skojarzenie u większości pacjentów (wyjątek: niektóre proteinurie, ostrożnie). Pozostałe kombinacje (A, B, D, E) to **klasyka** w wytycznych HTN — ACEI/ARB + CCB + tiazyd to tzw. *triada antyhipertensyjna* zalecana w opornym HTN.',
 'ACEI',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-06-015', 'FARM-06',
 'Ginekomastia jest charakterystycznym działaniem niepożądanym:',
 '[
   {"id":"a","text":"Losartanu"},
   {"id":"b","text":"Metoprololu"},
   {"id":"c","text":"Amlodypiny"},
   {"id":"d","text":"Furosemidu"},
   {"id":"e","text":"Spironolaktonu"}
 ]'::jsonb,
 'e',
 '**Spironolakton** — *nieselektywny* antagonista MR (aldosteronu) — wiąże też **receptory androgenowe i progesteronowe** → klasyczne **NoP hormonalne**: **ginekomastia** u mężczyzn (~5–10%, dawkozależnie, częstsza przy >100 mg/dobę), zaburzenia miesiączkowania u kobiet, ↓ libido, impotencja. **Eplerenon** to *selektywny* MR antagonist — **nie wywołuje** tych efektów hormonalnych (zaleta u mężczyzn — minus: droższy, krótszy t½). Klasyczna ginekomastia polekowa też z: *digoksyny*, *cymetydyny* (H2-bloker, anty-androgenny), *finasterydu*, *flutamidu*, *PI w HIV*, niektórych SSRI. Pozostałe leki z opcji nie powodują ginekomastii.',
 'Diuretyki oszczędzające potas',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-06-016', 'FARM-06',
 'Lekiem stosowanym w terapii nowotworów, szczególnie predysponującym do wystąpienia nadciśnienia płucnego jest:',
 '[
   {"id":"a","text":"Dasatynib"},
   {"id":"b","text":"Cyklofosfamid"},
   {"id":"c","text":"Doksorubicyna"},
   {"id":"d","text":"Trastuzumab"},
   {"id":"e","text":"Bewacyzymab"}
 ]'::jsonb,
 'a',
 '**Dasatynib** — inhibitor kinazy tyrozynowej BCR-ABL (II generacji TKI) w **CML** (białaczka mieloidalna przewlekła) i Ph+ ALL. **Specyficzne NoP**: **tętnicze nadciśnienie płucne (PAH)** — odwracalne po odstawieniu, ale wymaga monitorowania (echo serca przed terapią + co 3–6 mies.), **wysięk opłucnowy** (~25% pacjentów, zwłaszcza starszych), mielosupresja, hepatotoksyczność, ↑ QTc. *Cyklofosfamid* — alkilujący, kardio-/urotoksyczny (krwotoczne zapalenie pęcherza); *doksorubicyna* — kardiotoks. kumulacyjna (zapalenie mięśnia sercowego); *trastuzumab* (anty-HER2) — kardiotoks. (↓ LVEF); *bewacyzumab* (anty-VEGF) — HTN systemowe, krwawienia, perforacje GI.',
 'Leki na nadciśnienie płucne',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-07 (2 pytania) ======================

('farm-07-006', 'FARM-07',
 'Wskaż błędne zestawienie leku z jego zastosowaniem:',
 '[
   {"id":"a","text":"propafenon – umiarkowanie migotania przedsionków"},
   {"id":"b","text":"propranolol – utrzymanie rytmu zatokowego"},
   {"id":"c","text":"werapamil – kontrola rytmu komór w utrwalonym migotaniu przedsionków"},
   {"id":"d","text":"fenytoina – leczenie zagrażających życiu zaburzeń rytmu serca wywołanych glikozydami naparstnicy"},
   {"id":"e","text":"digoksyna – leczenie tachyarytmii komorowych i nadkomorowych"}
 ]'::jsonb,
 'e',
 '**Digoksyna** jest stosowana w **tachyarytmiach NADKOMOROWYCH**, zwłaszcza w *migotaniu/trzepotaniu przedsionków* — *kontrola częstości komór* przez efekt wagomimetyczny na węzeł AV. **NIE jest używana w arytmiach KOMOROWYCH** — paradoksalnie sama może je wywołać przy przedawkowaniu (TdP, *bigeminia komorowa*, częstoskurcz dwukierunkowy). Pozostałe **prawdziwe**: *propafenon* (klasa Ic) — kardiowersja farmakologiczna AF („pill in the pocket"); *propranolol* (β-bloker, klasa II) — utrzymanie rytmu zatokowego po kardiowersji; *werapamil* (klasa IV, CCB niedihydropirydynowy) — kontrola HR w utrwalonym AF; *fenytoina* — historyczna w arytmiach indukowanych digoksyną.',
 'Antyarytmiczne klasa I',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-07-007', 'FARM-07',
 'Lekiem działającym inotropowo dodatnio jest:',
 '[
   {"id":"a","text":"Dobutamina"},
   {"id":"b","text":"Lewozymendan"},
   {"id":"c","text":"Dopamina"},
   {"id":"d","text":"Adrenalina"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'e',
 '**Leki inotropowo dodatnie** (zwiększające siłę skurczu mięśnia sercowego) — głównie w *wstrząsie kardiogennym* i ostrej HF: (A) **dobutamina** — β1-agonista, klasyczny inotrop bez wazokonstrykcji; (B) **lewosymendan** — **sensytyzer Ca2+** (zwiększa wrażliwość troponiny C bez ↑ wewnątrzkomórkowego Ca2+ → mniej arytmogenny) + otwiera kanały KATP (wazodylatacja); (C) **dopamina** — w niskich dawkach β1+ (inotrop), w wyższych α1+ (presor); (D) **adrenalina** — pełna stymulacja α + β (inotrop + presor). Plus *milrynon* (inhibitor PDE3 → ↑ cAMP), *digoksyna* (wolniejszy inotrop +). Stąd wszystkie A–D → odp. E.',
 'Leki na niewydolność serca',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-08 (2 pytania) ======================

('farm-08-001', 'FARM-08',
 'Antagonista receptorów opioidowych stosowany w skojarzeniu z olanzapiną, który znosi jej niekorzystne efekty metaboliczne to:',
 '[
   {"id":"a","text":"difenoksylat"},
   {"id":"b","text":"buprenorfina"},
   {"id":"c","text":"sufentanyl"},
   {"id":"d","text":"natrekson"},
   {"id":"e","text":"samidorfan"}
 ]'::jsonb,
 'e',
 '**Samidorfan** — antagonista receptorów opioidowych µ z dobrą penetracją do OUN. **W połączeniu z olanzapiną** (preparat **Lybalvi** — olanzapina + samidorfan, FDA 2021) → łagodzi **przyrost masy ciała** wywołany olanzapiną (jedno z najgorszych NoP atypowych neuroleptyków). Mechanizm: blokada µ moduluje aktywność szlaku dopaminowego mezolimbicznego → ↓ nagrody związane z jedzeniem. *Naltrekson* (D) — antagonista opioidowy w uzależnieniach od opioidów i alkoholu (w „natrekson" — literówka w opcji). *Difenoksylat* (A) — opioid przeciwbiegunkowy (z atropiną — *Lomotil*); *buprenorfina* (B) — częściowy agonista µ; *sufentanyl* (C) — silny opioid anestezjologiczny.',
 'Neuroleptyki atypowe',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-08-002', 'FARM-08',
 'Wskaż zdanie fałszywe dotyczące benzodiazepin:',
 '[
   {"id":"a","text":"tłuste posiłki spożywane w trakcie leczenia benzodiazepinami mogą nasilić ich działanie"},
   {"id":"b","text":"benzodiazepiny wydłużają sen płytki (faza 1 i 2), a skracają sen głęboki (faza 3 i 4) oraz fazę REM"},
   {"id":"c","text":"uzależnienie od benzodiazepin może mieć charakter psychiczny, jak i fizyczny"},
   {"id":"d","text":"w odróżnieniu od barbituranów benzodiazepiny nie indukują enzymów mikrosomalnych, tolerancja na ich działanie rozwija się więc wolniej"},
   {"id":"e","text":"proces glukuronidacji"}
 ]'::jsonb,
 'e',
 '**Pytanie ucięte w PDF** — opcja E jest niepełna („proces glukuronidacji"), prawdopodobnie pełna brzmiała: „BZD są metabolizowane *wyłącznie* przez glukuronidację" — to byłoby **fałszywe**, bo większość BZD wymaga **fazy I (CYP3A4, CYP2C19)** przed sprzężeniem. **Tylko niektóre BZD** (lorazepam, oksazepam, temazepam — *LOT*) idą **prosto przez glukuronidację** (faza II) → bezpieczniejsze w niewydolności wątroby. Pozostałe A–D **prawdziwe**: (A) tłuste posiłki ↑ wchłanianie lipofilnych BZD; (B) BZD skracają sen głęboki (NREM 3–4) i REM, wydłużają płytki; (C) uzależnienie fizyczne + psychiczne (objaw odstawienia: drgawki!); (D) brak indukcji CYP (w przeciwieństwie do barbituranów, dlatego BZD są dziś preferowane).',
 'Benzodiazepiny',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-10 (2 pytania) ======================

('farm-10-002', 'FARM-10',
 'Wskazaniem do leczenia skojarzonego strypentolem, klobazamem i walproinianem są:',
 '[
   {"id":"a","text":"napady zgięciowe u niemowląt (zespół Westa)"},
   {"id":"b","text":"ciężkie miokloniczne padaczki niemowląt (zespół Draveta)"},
   {"id":"c","text":"zespoły związane z mutacjami genu CDKL5 (cyclin-dependent kinase-like5)"},
   {"id":"d","text":"padaczki lekooporne oraz napady zgięciowe w zespole Lennoxa–Gastauta"},
   {"id":"e","text":"stany ostre, gdy konieczne jest szybkie przerwanie ataku padaczki"}
 ]'::jsonb,
 'b',
 '**Zespół Draveta** (ciężka miokloniczna padaczka niemowląt) — w 80% przypadków mutacja **SCN1A** (kanał sodowy bramkowany napięciem) → początek napadów <1. r.ż., często wywołane gorączką. **Terapia trójlekowa**: **walproinian + klobazam** (BZD długodziałająca) **+ strypentol** (hamuje GABA-T + dodatkowy wpływ na receptory GABA-A) — wszystkie 3 razem zalecane przez ILAE. Nowsze opcje: *kanabidiol* (Epidiolex), *fenfluramina* (Fintepla). **NIE STOSOWAĆ w Dravet** leków blokujących kanały Na+: *karbamazepina*, *fenytoina*, *lamotrygina*, *oksykarbazepina* — *paradoksalnie nasilają napady*! Zespół Westa (A) — *wigabatryna* + ACTH/sterydy. Lennox-Gastaut (D) — *rufinamid* + walproinian + klobazam.',
 'Leki przeciwpadaczkowe klasyczne',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-10-003', 'FARM-10',
 'Celem stosowania apomorfiny w chorobie Parkinsona jest:',
 '[
   {"id":"a","text":"zniesienie działań niepożądanych lewodopy związanych z jej metabolizmem na obwodzie"},
   {"id":"b","text":"zniesienie sztywności mięśniowej"},
   {"id":"c","text":"zniesienie drżenia spoczynkowego"},
   {"id":"d","text":"zniesienie objawów hipokinezy"},
   {"id":"e","text":"zabieganie wystąpieniu zjawiska off-on związanego ze zmianami wrażliwości komórek na lewodopę"}
 ]'::jsonb,
 'd',
 '**Apomorfina** — *nieselektywny agonista dopaminowy* (D1+D2+D3+D4), pochodna morfiny strukturalnie, ale **bez działania opioidowego** (nie wiąże receptorów µ/κ/δ). Stosowana w *chorobie Parkinsona* jako **„rescue therapy"** dla nagłych epizodów **OFF** (hipokinezji/akinezji) — kiedy lewodopa przestaje działać między dawkami. Podawana **s.c.** (penfill) lub **podjęzykowo** (Kynmobi) → szybki początek 5–15 min. **Główne wskazanie**: szybkie zniesienie hipokinezji w epizodach off. NoP: silne **wymioty** (wymaga premedykacji domperydonem 3 dni wcześniej!), hipotensja ortostatyczna, dyskinezy, halucynacje. Stąd D — najbardziej charakterystyczne.',
 'Agoniści dopaminy',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-12 (7 pytań) ======================

('farm-12-011', 'FARM-12',
 'Lekiem stosowanym wziewnie, należącym do grupy glikokortykosteroidów, będącym prolekiem, który musi zostać uczyniony przez esterazy płucne jest:',
 '[
   {"id":"a","text":"Budezonid"},
   {"id":"b","text":"Flutykazon"},
   {"id":"c","text":"Prednizolon"},
   {"id":"d","text":"Cyklezonid"},
   {"id":"e","text":"Beklometazon"}
 ]'::jsonb,
 'd',
 '**Cyklezonid** (*Alvesco*) — wziewny GKS będący **prolekiem**, aktywowany **lokalnie w płucach** przez esterazy oskrzelowe do des-cyklezonidu (aktywny metabolit, 100× silniejszy). Ta lokalna aktywacja → bardzo niski efekt systemowy → mniej supresji HPA, mniej kandydozy jamy ustnej (**ważne stomatologicznie!**), mniej dysfonii. **Idealny ICS pod kątem profilu bezpieczeństwa**, zwłaszcza u dzieci. Pozostałe ICS (budezonid, flutykazon, beklometazon) — aktywne *od razu* → większe NoP lokalne. *Prednizolon* (C) — GKS *doustny/i.v.*, nie wziewny.',
 'ICS',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-12-012', 'FARM-12',
 'Grupą leków stosowanych w astmie, których główny mechanizm działania polega na stabilizacji błony komórkowej mastocytów i hamowaniu przepływu jonów wapnia do wnętrza komórki, co prowadzi do zmniejszenia uwalniania z niej mediatorów zapalnych są:',
 '[
   {"id":"a","text":"Antagoniści receptora leukotrienowego"},
   {"id":"b","text":"Kromony"},
   {"id":"c","text":"Inhibitory fosfodiesterazy typu 4"},
   {"id":"d","text":"Metyloksantyny"},
   {"id":"e","text":"Agoniści receptorów β2-adrenergicznych"}
 ]'::jsonb,
 'b',
 '**Kromony** — *kromoglikan disodowy*, *nedokromil sodu*, **lodoksamid** (miejscowo na oko). Mechanizm: *stabilizują błonę komórek tucznych* przez blokowanie napływu Ca2+ → hamowanie degranulacji → ↓ uwolnienia histaminy, leukotrienów, prostaglandyn, tryptazy. Działanie **wyłącznie profilaktyczne** — musi być stosowane *przed* ekspozycją na alergen, **nie odwraca** istniejącego skurczu! W astmie dziś **wyparte przez ICS** (znacznie skuteczniejsze) — używane głównie w *alergicznym zapaleniu spojówek* (kromoglikan w kroplach, lodoksamid). *Antagoniści leukotrienowi* (A — montelukast) — inhibicja CysLT1. *PDE4 inh* (C — roflumilast) — POChP. *Metyloksantyny* (D — teofilina) — niespecyficzne PDE.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-12-013', 'FARM-12',
 'Lekiem stosowanym w leczeniu samoistnego włóknienia płuc, hamującym proliferację fibroblastów i produkcję czynników prowadzących do włóknienia pod wpływem transformującego czynnika wzrostu β (TGF-β) jest:',
 '[
   {"id":"a","text":"Pirfenidon"},
   {"id":"b","text":"Iwakaftor"},
   {"id":"c","text":"Ataluren"},
   {"id":"d","text":"Omalizumab"},
   {"id":"e","text":"Reslizumab"}
 ]'::jsonb,
 'a',
 '**Pirfenidon** (i drugi lek **nintedanib** — TKI hamujący PDGFR/FGFR/VEGFR) — leki na **idiopatyczne włóknienie płuc (IPF)**. Pirfenidon hamuje **TGF-β** (transformujący czynnik wzrostu β) → ↓ proliferacji fibroblastów + ↓ syntezy kolagenu → **spowolnienie spadku FVC** (objętość forsowna). Nie cofa choroby, ale wydłuża przeżycie i jakość życia. NoP: **fototoksyczność** (silna! — kapelusz + krem z filtrem obowiązkowo), zaburzenia GI, ↑ enzymów wątrobowych. *Iwakaftor* (B) — modulator CFTR (mukowiscydoza). *Ataluren* (C) — read-through stop codons (mukowiscydoza, dystrofia Duchenne''a). *Omalizumab* (D) — anty-IgE (astma). *Reslizumab* (E) — anty-IL5.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-12-014', 'FARM-12',
 'Leki wykrztuśnym, który posiada właściwości rozkładania kwasów nukleinowych jest:',
 '[
   {"id":"a","text":"Dornaza alfa"},
   {"id":"b","text":"Acetylocysteina"},
   {"id":"c","text":"Dekstrometorfan"},
   {"id":"d","text":"Erdosteina"},
   {"id":"e","text":"Bromheksyna"}
 ]'::jsonb,
 'a',
 '**Dornaza alfa** (*Pulmozyme*) — rekombinowana ludzka **DNaza I** (deoksyrybonukleaza), podawana **wziewnie**. Hydrolizuje pozakomórkowe DNA uwalniane z rozpadłych neutrofilów w gęstej, ropnej plwocinie pacjentów z **mukowiscydozą** → ↓ lepkości plwociny → ułatwiony klirens śluzowo-rzęskowy → poprawa FEV1 i ↓ zaostrzeń. 1×/dobę w nebulizatorze. *Acetylocysteina* (NAC) — rozrywa wiązania disiarczkowe -S-S- mukopolisacharydów; *erdosteina* — prolek aktywowany do tioli; *bromheksyna* — mukolityk pierwotny (też metabolizowany do ambroksolu — bardziej znanego pochodnego). *Dekstrometorfan* (C) — *przeciwkaszlowy* (ośrodkowy NMDA-antagonista), nie wykrztuśny.',
 'Wykrztuśne — mukolityki',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-12-015', 'FARM-12',
 'Do ultradługodziałających beta-2 mimetyków należy:',
 '[
   {"id":"a","text":"formoterol"},
   {"id":"b","text":"wilanterol"},
   {"id":"c","text":"salmeterol"},
   {"id":"d","text":"prawidłowe są odpowiedzi A, B i C"},
   {"id":"e","text":"prawidłowe są odpowiedzi B i C"}
 ]'::jsonb,
 'b',
 '**Ultra-długo działający β2-agoniści (U-LABA, ≥24 h, 1×/dobę)**: *indakaterol* (Onbrez), *olodaterol* (Striverdi), **wilanterol** (zawsze w połączeniach: wilanterol+flutykazon = *Relvar*; wilanterol+umeklidynium = *Anoro*; wszystkie 3 = *Trelegy*). **LABA klasyczne (12 h, 2×/dobę)**: *salmeterol* (A) i *formoterol* (C) — **nie U-LABA**. **SABA (4–6 h)**: *salbutamol*, *fenoterol*. Pamiętaj: w astmie LABA **zawsze z ICS** (monoterapia ↑ śmiertelność). W POChP standard: **LAMA + (U)LABA** ± ICS (triple therapy).',
 'LABA',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-12-016', 'FARM-12',
 'Do krótkodziałających leków antycholinergicznych, stosowanych w leczeniu przewlekłej obturacyjnej choroby płuc należy:',
 '[
   {"id":"a","text":"tiotropium"},
   {"id":"b","text":"aklidynium"},
   {"id":"c","text":"ipratropium"},
   {"id":"d","text":"glikopironium"},
   {"id":"e","text":"umeklidynium"}
 ]'::jsonb,
 'c',
 '**Krótko działające antymuskarynowe (SAMA, 4–6 h)**: **ipratropium** (Atrovent), *oksytropium* (rzadziej dziś). Stosowane w *POChP* doraźnie i jako uzupełnienie w napadzie astmy (synergia z SABA — preparat *Berodual* = ipratropium + fenoterol). **Długo działające (LAMA, 24 h)**: *tiotropium* (Spiriva), *umeklidynium* (Incruse), *glikopironium* (Seebri), *aklidynium* (Bretaris — 2×/dobę). **LAMA są standardem podstawowym** w POChP (poprawiają objawy + ↓ zaostrzeń). NoP antycholinergiczne: kserostomia (rzadko w postaci wziewnej — ale stomatologicznie istotne!), retencja moczu, paradoksalna tachykardia.',
 'LAMA',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-12-017', 'FARM-12',
 'Iwafaktor jest stosowany w leczeniu:',
 '[
   {"id":"a","text":"Idiopatycznego włóknienia płuc"},
   {"id":"b","text":"Sarkoidozy"},
   {"id":"c","text":"Astmy"},
   {"id":"d","text":"Mukowiscydozy"},
   {"id":"e","text":"Przewlekłej obturacyjnej choroby płuc"}
 ]'::jsonb,
 'd',
 '**Iwakaftor** (Kalydeco; w pytaniu literówka — *iwafaktor*) — **modulator CFTR** (*Cystic Fibrosis Transmembrane Conductance Regulator*) klasy **potentiator** — zwiększa otwieranie kanału CFTR z mutacjami typu **gating** (głównie G551D, ~5% pacjentów z mukowiscydozą). **Pierwsza w klasie „precyzyjna" terapia** w mukowiscydozie (FDA 2012). Połączenia kombo: *iwakaftor + lumakaftor* (Orkambi — F508del homozygoty), *iwakaftor + tezakaftor + elexakaftor* (**Trikafta/Kaftrio** — przełom! Pomaga ~90% pacjentów z F508del, jednej lub dwóch kopii). Inne wskazania z opcji mają inne leki: IPF — pirfenidon/nintedanib; astma — ICS+LABA; POChP — LAMA±LABA.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-14 (3 pytania) ======================

('farm-14-009', 'FARM-14',
 'Do swoistych inhibitorów polimerazy RNA NS5A, stosowanych w leczeniu przewlekłego WZW typu C, należy:',
 '[
   {"id":"a","text":"Elbaswir"},
   {"id":"b","text":"Dasabuwir"},
   {"id":"c","text":"Daklataswir"},
   {"id":"d","text":"Prawidłowe odpowiedzi A i C"},
   {"id":"e","text":"Prawidłowe odpowiedzi A, B i C"}
 ]'::jsonb,
 'd',
 '**Bezpośrednie leki przeciwwirusowe (DAA — Direct-Acting Antivirals)** zrewolucjonizowały leczenie HCV — *wyleczenie* w 8–12 tygodni, **SVR >95%**. Trzy klasy: **(1) Inhibitory NS5A** (białko multifunkcyjne w replikacji) — sufiks **-aswir**: *daklataswir*, *elbaswir*, *ledipaswir*, *ombitaswir*, *welpataswir*, *pibrentaswir*. **(2) Inhibitory NS3/4A (proteaza)** — sufiks **-prewir**: *glecaprewir*, *grazoprewir*, *boceprewir*, *telaprewir*. **(3) Inhibitory NS5B (RNA polimeraza zależna od RNA)** — *sofosbuwir* (nukleotydowy), **dasabuwir** (nienukleotydowy — opcja B!). Stąd A + C → odp. D.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-14-010', 'FARM-14',
 'Przedstawicielem echinokandyn jest:',
 '[
   {"id":"a","text":"Terbinafina"},
   {"id":"b","text":"Naftyfina"},
   {"id":"c","text":"Anidulafungina"},
   {"id":"d","text":"Gryzeofulwina"},
   {"id":"e","text":"Cyklopiroks"}
 ]'::jsonb,
 'c',
 '**Echinokandyny** (*anidulafungina*, *kaspofungina*, *mikafungina*, *rezafungina*) — hamują syntezę **β-(1,3)-D-glukanu** ściany komórkowej grzybów (enzym 1,3-β-D-glukan synthase, niewystępujący u ssaków). Spektrum: **Candida** (wszystkie szczepy, w tym oporne na azole *C. auris*, *C. glabrata*!), **Aspergillus** (jako drugi wybór po worykonazolu). Brak oporności krzyżowej z azolami/polienami. **Tylko i.v.**, 1×/dobę. Bardzo bezpieczne — mały wpływ na CYP, minimalna nefro-/hepatotoks. *Terbinafina*/*naftyfina* — *alliloaminy* (hamują epoksydazę skwalenową — grzybice skóry/paznokci); *gryzeofulwina* — interferencja z mikrotubulami; *cyklopiroks* — chelacja Fe/Al + ↓ aktywności katalazy.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-14-011', 'FARM-14',
 'Inhibitorem grzybiczej syntetazy leucylo-tRNA jest:',
 '[
   {"id":"a","text":"Gryzeofulwina"},
   {"id":"b","text":"Tawaborol"},
   {"id":"c","text":"Cyklopiroks"},
   {"id":"d","text":"Naftyfina"},
   {"id":"e","text":"Tolnaftat"}
 ]'::jsonb,
 'b',
 '**Tawaborol** (*Kerydin*) — pierwszy w klasie **boranowy** inhibitor **grzybiczej syntetazy leucylo-tRNA (LeuRS)** → zaburzenia syntezy białek grzybów → śmierć komórki. Stosowany **miejscowo** (lakier do paznokci 5%) w grzybicy paznokci (*onychomycosis*) — zaleta: lepsza penetracja przez płytkę paznokciową niż starsze leki miejscowe (cyklopiroks). Pozostałe antyfungale działają inaczej: *gryzeofulwina* — interferencja z mikrotubulami (mitoza grzybów, doustnie w dermatofitozach); *cyklopiroks* — chelacja Fe i Al, ↓ aktywności katalazy; *naftyfina* — alliloamina, hamuje epoksydazę skwalenową; *tolnaftat* — tiokarbaminian (synteza ergosterolu).',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-16 (2 pytania) ======================

('farm-16-006', 'FARM-16',
 'Lekiem stosowanym w celu zapobieżenia zajściu w ciążę, pozbawionym działania wczesnoporonnego, którego mechanizm działania polega na zahamowaniu lub opóźnieniu owulacji, jest:',
 '[
   {"id":"a","text":"uliprystal"},
   {"id":"b","text":"mifepryston"},
   {"id":"c","text":"mizoprostol"},
   {"id":"d","text":"lewonorgestrel"},
   {"id":"e","text":"brak poprawnej odpowiedzi"}
 ]'::jsonb,
 'a',
 '**Uliprystal** (UPA, *EllaOne*) — *selektywny modulator receptora progesteronowego* (**SPRM**). Mechanizm: **opóźnia/hamuje owulację** przez modulację receptora PR w przysadce → zaburzenie szczytu LH. **Skuteczny do 120 h (5 dni) po stosunku**, działa nawet **blisko piku LH** (różnica wobec lewonorgestrelu, który jest wtedy bezskuteczny). **Brak działania wczesnoporonnego** (nie wpływa na zagnieżdżenie istniejącej ciąży). *Lewonorgestrel* (D, *Escapelle*) — antykoncepcja awaryjna do 72 h, opóźnia/hamuje owulację. *Mifepryston* (B, RU-486) i *mizoprostol* (C, PGE1) — leki **aborcyjne** (przerwanie istniejącej ciąży), **nie** antykoncepcja.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-16-007', 'FARM-16',
 'W leczeniu uzupełniającym i paliatywnym zaawansowanego raka sutka stosuje się:',
 '[
   {"id":"a","text":"kompleksy platyny"},
   {"id":"b","text":"analogi puryn"},
   {"id":"c","text":"pochodne epipodofilotoksyny"},
   {"id":"d","text":"inhibitory aromatazy"},
   {"id":"e","text":"pochodne kampotecyny"}
 ]'::jsonb,
 'd',
 '**Inhibitory aromatazy (AI)**: *anastrozol* (Arimidex), *letrozol* (Femara), *eksemestan* (Aromasin) — blokują **aromatazę** (CYP19A1, enzym konwersji androgenów do estrogenów na obwodzie, głównie w tk. tłuszczowej). Stosowane w **HR+ raku piersi u kobiet po menopauzie** (przed menopauzą jajniki są głównym źródłem estrogenów — AI niewystarczające, trzeba *tamoksyfen* lub *GnRH-analog + AI*). **NoP**: bóle stawowo-mięśniowe, **osteoporoza** (↓ estrogenów → ↑ resorpcji kości), suchość pochwy, ↑ cholesterolu. Pozostałe leki też w onkologii ogólnie, ale nie pierwszorzutowe w HR+ raku sutka: *platyna* (cisplatyna) — alkilujący; *etopozyd* — top. II inhibitor; *irynotekan/topotekan* — top. I inhibitor.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-17 (3 pytania) ======================

('farm-17-005', 'FARM-17',
 'Lek przeciwwymiotny, będący inhibitorem wychwytu zwrotnego dopaminy oraz noradrenaliny, który podawany w połączeniu z naltreksonem może być stosowany w leczeniu otyłości to:',
 '[
   {"id":"a","text":"zonisamid"},
   {"id":"b","text":"fentermina"},
   {"id":"c","text":"metformina"},
   {"id":"d","text":"bupropion"},
   {"id":"e","text":"orlistat"}
 ]'::jsonb,
 'd',
 '**Bupropion** — atypowy antydepresant, *inhibitor wychwytu zwrotnego dopaminy i noradrenaliny* (**NDRI**). Wskazania: (1) **depresja** (alternatywa SSRI — *nie powoduje* dysfunkcji seksualnych ani ↑ masy ciała), (2) **odzwyczajanie od nikotyny** (*Zyban*), (3) **otyłość w połączeniu z naltreksonem** → preparat **Contrave/Mysimba** — kombinacja działa na *ośrodek nagrody* w mózgu (↓ łaknienia, mniej napadów objadania). NoP: **drgawki** (↓ próg drgawkowy — PRZW w padaczce, anorexii, bulimii!), insomnia, suchość w ustach. *Zonisamid* (A) — przeciwpadaczkowy (off-label w otyłości); *fentermina* (B) — sympatykomimetyk anorektyczny; *metformina* (C) — biguanid (cukrzyca); *orlistat* (E) — inhibitor lipazy GI.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-17-006', 'FARM-17',
 'Przeciwciało monoklonalne skierowane przeciwko molekule CD3, obecnej na limfocytach T, którego jednorazowe zastosowanie opóźnia rozwój cukrzycy typu 1 to:',
 '[
   {"id":"a","text":"teplizumab"},
   {"id":"b","text":"omalizumab"},
   {"id":"c","text":"paliwizumab"},
   {"id":"d","text":"natalizumab"},
   {"id":"e","text":"reslizumab"}
 ]'::jsonb,
 'a',
 '**Teplizumab** (Tzield) — humanizowane przeciwciało **anty-CD3** (przeciw receptorowi limfocytów T) zatwierdzone przez FDA (listopad 2022) jako **pierwszy lek modyfikujący przebieg cukrzycy typu 1**. Jednorazowy cykl **14-dniowy i.v.** **opóźnia rozwój klinicznej T1DM** o ~2–3 lata u pacjentów w stadium 2 (już mają autoprzeciwciała + dysglikemię, ale jeszcze nie hiperglikemię). Mechanizm: indukuje *anergię/tolerancję* limfocytów T autoreaktywnych → ↓ niszczenia komórek β trzustki. NoP: limfopenia przejściowa, wysypka, ↑ enzymów wątrobowych, ryzyko zakażeń. *Omalizumab* — anty-IgE (astma); *paliwizumab* — anty-RSV; *natalizumab* — anty-α4-integryna (MS); *reslizumab* — anty-IL5.',
 NULL,
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin'),

('farm-17-007', 'FARM-17',
 'Tirzepatyd stosowany w leczeniu cukrzycy typu 2 należy do grupy:',
 '[
   {"id":"a","text":"analogów glukagonopodobnego peptydu (GLP-1)"},
   {"id":"b","text":"inhibitorów kotransportera sodowo-glukozowego typu 2 (SGLT2)"},
   {"id":"c","text":"inhibitorów dipeptydylopeptydazy IV (DPP-IV)"},
   {"id":"d","text":"podwójnych agonistów receptora GIP i GLP-1"},
   {"id":"e","text":"podwójnych agonistów receptorów PPAR-α oraz PPAR-γ"}
 ]'::jsonb,
 'd',
 '**Tirzepatyd** (Mounjaro w cukrzycy / Zepbound w otyłości) — pierwszy **podwójny agonista GIP + GLP-1** (*twincretin*, FDA 2022). Mechanizm synergiczny: **GLP-1** — ↑ wydzielania insuliny zależnej od glikemii, ↓ glukagonu, opóźnione opróżnianie żołądka, ↓ łaknienia (jak semaglutyd); **GIP** — wzmacnia GLP-1 + lipoliza w tkance tłuszczowej. **Efekt**: HbA1c ↓ 2.0–2.5%, **utrata masy ~20–22%** w T2DM (najwięcej spośród wszystkich leków na cukrzycę i otyłość!). Podawany s.c. 1×/tydzień. NoP: GI (nudności, wymioty), opóźnione opróżnianie żołądka — *uwaga: NPO przed sedacją/anestezją w stomatologii i chirurgii*! **Retatrutyd** (w badaniach III fazy) — *potrójny* agonista GIP+GLP-1+glukagon.',
 'Agoniści GLP-1',
 'e_farm_lek_2025/1',
 'FARMA SUM 2025 lekarski I termin');

-- OSTATNI rekord w VALUES kończy się );  — nie przecinkiem!

-- ============================================================
-- PO WSZYSTKICH INSERTACH — przelicz licznik dla wszystkich
-- dotkniętych tematów
-- ============================================================

UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN (
             'FARM-01', 'FARM-02', 'FARM-03', 'FARM-04',
             'FARM-06', 'FARM-07', 'FARM-08', 'FARM-10',
             'FARM-12', 'FARM-14', 'FARM-16', 'FARM-17'
           )
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
