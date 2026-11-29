-- ============================================================
-- HISTOLOGIA — Batch HISLEK-e2024-2
-- Źródło: LDEK 2024 sesja 2
-- Liczba pytań: 60  (globalne ID 180–239)
-- Numeracja topic-level kontynuowana od batchy 1+2+3
-- UWAGA: 22 pytania są powtórkami z poprzednich batchy
--        (identyczne klucze, wzbogacone wyjaśnienia)
-- ============================================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id,
  explanation, source_exam, source_code, question_type, is_active
)
VALUES

-- Q180 | HIST-19-024 | Układ rozrodczy | Cytotrofoblast i bruzdkowanie (FAŁSZYWE) [powtórka ID 142]
('HIST-19-024', 'HIST-19',
 'Wskaż zdania fałszywe dotyczące wczesnego rozwoju zarodka:',
 '[{"id":"a","text":"Cytotrofoblast tworzą komórki o obniżonej aktywności mitotycznej"},{"id":"b","text":"Pęcherzyk żółtkowy i pęcherzyk kosmówki to struktury pozazarodkowe"},{"id":"c","text":"Podczas bruzdkowania zarodek nie rośnie, ponieważ faza G2 jest zredukowana do minimum"},{"id":"d","text":"A, C"},{"id":"e","text":"B, C"}]'::jsonb,
 'd',
 $E$Zdanie **A fałszywe**: **cytotrofoblast (Langhansa)** to **wewnętrzna, mitotycznie aktywna** warstwa trofoblastu — rezerwuar komórek macierzystych zasilających **syncytiotrofoblast** przez fuzję (syncytiotrofoblast = wielojądrzasty, produkuje **β-hCG, hPL, progesteron**). Zdanie **C fałszywe**: w bruzdkowaniu zarodek nie rośnie objętościowo, ale wynika to z **redukcji fazy G1** (nie G2) — szybkie cykle bez wzrostu komórek między podziałami → coraz mniejsze blastomery. Zdanie **B prawdziwe**: pęcherzyk żółtkowy (z hipoblastu) i kosmówka (z trofoblastu) są **strukturami pozazarodkowymi**. Klinicznie: zaśniad gronoiasty — patologiczna proliferacja trofoblastu; kosmówczak (choriocarcinoma) — wysoce złośliwy nowotwór syncytiotrofoblastu (β-hCG bardzo wysokie).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-180', 'single_choice', true),

-- Q181 | HIST-19-025 | Układ rozrodczy | Gastrulacja (FAŁSZYWE) [powtórka ID 144]
('HIST-19-025', 'HIST-19',
 'Wskaż zdania fałszywe dotyczące gastrulacji:',
 '[{"id":"a","text":"Podczas I etapu gastrulacji powstaje smuga pierwotna w głowowym odcinku zarodka"},{"id":"b","text":"Przedłużenie głowowe zarodka rozciąga się pomiędzy węzłem pierwotnym a wyrostkiem struny grzbietowej"},{"id":"c","text":"Z mezodermy bocznej różnicują się błony surowicze"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'd',
 $E$Zdanie **A fałszywe**: **smuga pierwotna** powstaje w **OGONOWYM** odcinku tarczy zarodkowej w 3. tygodniu — wzdłuż osi długiej, z **węzłem Hensena** na głowowym końcu smugi. Zdanie **B fałszywe**: **przedłużenie głowowe (notochordal process)** wydłuża się **od węzła pierwotnego w kierunku głowowym** do **błony ustno-gardłowej** i przekształca się w **strunę grzbietową** (etapy tego samego procesu). Zdanie **C prawdziwe**: **mezoderma boczna** różnicuje się w **somatopleurę i splanchnopleurę** → tworzą **błony surowicze** (opłucna, otrzewna, osierdzie). Mnemonik: **"3 listki, 3. tydzień, 3 typy mezodermy"** (osiowa→struna, przyosiowa→somity, pośrednia→nerki/gonady, boczna→błony surowicze). Klinicznie: zaburzenia gastrulacji → potworniaki krzyżowo-guziczne (resztki smugi pierwotnej).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-181', 'single_choice', true),

-- Q182 | HIST-07-005 | Chrząstka | Chrząstka włóknista — kolagen I [powtórka ID 179]
('HIST-07-005', 'HIST-07',
 'Wskaż zdanie fałszywe dotyczące chrząstki włóknistej:',
 '[{"id":"a","text":"Chondrocyty chrząstki włóknistej występują pojedynczo"},{"id":"b","text":"Chondrocyty chrząstki włóknistej mogą występować w ułożonych liniowo grupach izogenicznych, produkując kolagen typu IV"},{"id":"c","text":"Wokół chondrocytów chrząstki włóknistej jest zwykle niewiele macierzy"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'b',
 $E$Zdanie B fałszywe: chondrocyty chrząstki włóknistej produkują **kolagen typu I** (dominujący) i **typu II** — **NIE typu IV** (kolagen IV to składnik **błon podstawnych**). Chrząstka włóknista — "hybryda" tkanki łącznej zbitej i chrząstki: grube wiązki **kolagenu I** + niewielkie ilości macierzy z **agrekanem**. **Brak ochrzęstnej**. Chondrocyty: **pojedynczo** lub w **liniowo ułożonych grupach izogenicznych** wzdłuż włókien. Lokalizacja: **krążki międzykręgowe** (pierścień włóknisty), **spojenie łonowe**, **łąkotki kolanowe**, **przyczepy ścięgien do kości** (entezy). Klinicznie: **dyskopatia** — pęknięcie pierścienia włóknistego, przepuklina jądra miażdżystego; **uszkodzenie łąkotki** (test McMurraya, leczenie artroskopowe).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-182', 'single_choice', true),

-- Q183 | HIST-08-004 | Kości | Osteoblasty vs osteoklasty (FAŁSZYWE) [powtórka ID 161]
('HIST-08-004', 'HIST-08',
 'Wskaż zdanie fałszywe dotyczące tworzenia kości:',
 '[{"id":"a","text":"W trakcie syntezy macierzy kostnej osteoklasty mają postać spolaryzowanych komórek z cechami komórek aktywnie syntetyzujących i wydzielających białka"},{"id":"b","text":"Składniki macierzy wydzielane są na powierzchni komórki znajdującej się w kontakcie z już istniejącą macierzą; powstaje osteoid między warstwą osteoblastów a wcześniej wytworzoną kością"},{"id":"c","text":"Osteoblasty produkują otoczone błoną pęcherzyki macierzy bogate w zasadową fosfatazę i inne enzymy zwiększające miejscowe stężenie jonów fosforanowych"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'a',
 $E$Zdanie A fałszywe: macierz kostną syntetyzują **OSTEOBLASTY**, NIE osteoklasty. **Osteoklasty** to **wielojądrowe** komórki (do 50 jąder) pochodzenia **monocytarnego** (fuzja prekursorów pod wpływem M-CSF i RANKL) — **resorbują kość** w **zatoce Howshipa** za pomocą **rąbka koronkowego (ruffled border)**: V-ATPaza wydziela H⁺ (rozpuszcza hydroksyapatyt), **katepsyna K** trawi kolagen. **Osteoblasty** — sześcienne, spolaryzowane, syntetyzują **osteoid** (kolagen I + osteokalcyna, osteopontyna, BSP, osteonektyna; fosfataza zasadowa) i indukują mineralizację przez **pęcherzyki macierzy (matrix vesicles)**. Klinicznie: **bisfosfoniany** indukują apoptozę osteoklastów; **denosumab** anty-RANKL blokuje różnicowanie osteoklastów; **teriparatyd PTH 1-34** → anaboliczna terapia osteoblastów.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-183', 'single_choice', true),

-- Q184 | HIST-19-026 | Układ rozrodczy | Najądrze — nabłonek [powtórka ID 163]
('HIST-19-026', 'HIST-19',
 'Wskaż zdanie fałszywe dotyczące nabłonka przewodu najądrza:',
 '[{"id":"a","text":"Przewód najądrza wyścielony jest nabłonkiem wielorzędowym walcowatym"},{"id":"b","text":"Nabłonek przewodu najądrza zawiera m.in. walcowate komórki główne z charakterystycznymi długimi stereociliami"},{"id":"c","text":"Nabłonek przewodu najądrza nie zawiera komórek macierzystych"},{"id":"d","text":"Komórki główne usuwają większość wody i ciałek resztkowych dostających się do najądrza wraz z plemnikami"},{"id":"e","text":"Komórki główne wydzielają substancje znacząco zmieniające skład płynu, w którym zawieszone są plemniki"}]'::jsonb,
 'c',
 $E$Zdanie C fałszywe: nabłonek najądrza **ZAWIERA komórki macierzyste** — **komórki podstawne (basal cells)** spoczywające na błonie podstawnej, niesiągające światła, regenerujące nabłonek po uszkodzeniu. Nabłonek **wielorzędowy walcowaty** z **komórkami głównymi (principal cells)** mającymi **długie stereocilia** (do 25 µm — nieruchome wypustki aktynowe, NIE rzęski). Funkcje komórek głównych: reabsorpcja wody i ciał resztkowych (Reste der Cytoplasma) z resztek cytoplazmy plemników, wydzielanie czynników dojrzewania (glikoproteiny, β-defensyny, GPX5) → **dojrzewanie plemników** (nabywanie ruchliwości i zdolności do zapłodnienia). Klinicznie: zapalenie najądrza (epididymitis) — u młodych (15-35 lat) najczęściej **chlamydia/gonorrhea**, u starszych E. coli.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-184', 'single_choice', true),

-- Q185 | HIST-18-021 | Gruczoły wewnątrzwydzielnicze | Niedobór jodu — wole [powtórka ID 175]
('HIST-18-021', 'HIST-18',
 'Przewlekły brak jodu w diecie:',
 '[{"id":"a","text":"Hamuje produkcję hormonów tarczycy"},{"id":"b","text":"Wywołuje niedobór TSH"},{"id":"c","text":"Powoduje nadmierny wzrost pęcherzyków tarczycy i jej powiększenie"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$Niedobór jodu blokuje syntezę **T3 i T4** (jod niezbędny — T4: 4 atomy, T3: 3 atomy) → zdanie **A prawdziwe**. Spadek hormonów tarczycy znosi ujemne sprzężenie zwrotne → **WZROST TSH** (zdanie **B fałszywe**). Wysokie TSH → **przerost pęcherzyków** i hiperplazja tyreocytów → **wole endemiczne (struma)** (zdanie **C prawdziwe**). Synteza hormonów: I⁻ wychwytywany przez **NIS** (basolateralnie), utleniany przez **TPO** w koloidzie, jodyzacja reszt tyrozyny tyreoglobuliny → MIT/DIT → łączenie (MIT+DIT=T3, DIT+DIT=T4). Mnemonik: **"TRH ↑ → TSH ↑ → wole, ale T3/T4 niskie"**. Klinicznie: profilaktyka jodowa (sól jodowana, suplementacja w ciąży) wyeliminowała wole endemiczne w Polsce; ciąża + niedobór jodu → **kretynizm endemiczny** (opóźnienie umysłowe, niskorosłość).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-185', 'single_choice', true),

-- Q186 | HIST-18-022 | Gruczoły wewnątrzwydzielnicze | Receptor TSH — biegun podstawny [powtórka ID 176]
('HIST-18-022', 'HIST-18',
 'Receptory dla TSH zlokalizowane są w:',
 '[{"id":"a","text":"Apikalnej (szczytowej) części błony komórkowej tyreocytów"},{"id":"b","text":"Podstawnej (basolateralnej) części błony komórkowej tyreocytów"},{"id":"c","text":"Podstawno-bocznych domenach komórek kory nadnerczy"},{"id":"d","text":"Podstawno-bocznych domenach komórek C"},{"id":"e","text":"Mikrokosmkach komórek chromochłonnych"}]'::jsonb,
 'b',
 $E$**Tyreocyty** — silnie spolaryzowane. **Biegun apikalny** (do koloidu): mikrokosmki, **TPO (tarczycowa peroksydaza)**, **pendryna** (Cl⁻/I⁻), **DUOX** (H₂O₂) — jodyzacja tyreoglobuliny. **Biegun basolateralny** (od strony krwi): **TSHR** (Gs → cAMP → PKA + też Gq), **NIS (Na⁺/I⁻ symporter)** wychwytujący I⁻ z osocza, **transportery T3/T4 (MCT8)** wydzielające hormony do krwi. TSH wiążąc TSHR pobudza wszystkie etapy: wychwyt jodu, organifikację, sprzęganie, endocytozę koloidu, proteolizę tyreoglobuliny, sekrecję hormonów. Klinicznie: **autoprzeciwciała stymulujące anty-TSHR (TRAb)** → **choroba Gravesa-Basedowa** (nadczynność, wytrzeszcz, obrzęk przedgoleniowy); blokujące → wrodzona/atroficzna hipotyreoza.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-186', 'single_choice', true),

-- Q187 | HIST-18-023 | Gruczoły wewnątrzwydzielnicze | TSH — ekspozycja na zimno [powtórka ID 155]
('HIST-18-023', 'HIST-18',
 'Wydzielanie TSH:',
 '[{"id":"a","text":"Zwiększa się podczas ekspozycji na zimno"},{"id":"b","text":"Zmniejsza się podczas ekspozycji na zimno"},{"id":"c","text":"Zwiększa się pod wpływem ciepła"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'a',
 $E$**Ekspozycja na zimno** aktywuje neurony **TRH** w **jądrze przykomorowym podwzgórza** → **TRH → TSH ↑ → T3/T4 ↑** → wzrost **BMR** i termogenezy (mięśnie + UCP1 w BAT). To kluczowy mechanizm **termoregulacji długoterminowej**. Krótkotrwała odpowiedź na zimno → drżenie + aktywacja sympatyczna BAT (przez β3-adrenergiczne). Ciepło → hamowanie TRH/TSH. U noworodków pierwszy szczyt TSH po porodzie w pierwszych godzinach; norma TSH przesiewowy z **3.–5. doby**. Klinicznie: **niedoczynność tarczycy** → nietolerancja zimna, hipotermia; diagnoza wrodzonej hipotyreozy musi być szybka — niedobór hormonów upośledza rozwój OUN nieodwracalnie.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-187', 'single_choice', true),

-- Q188 | HIST-16-008 | Skóra | Komórki jasne gruczołów potowych [powtórka ID 159]
('HIST-16-008', 'HIST-16',
 'Wodę i elektrolity (głównie jony sodu i chloru) wydzielają:',
 '[{"id":"a","text":"Komórki jasne odcinków wydzielniczych gruczołów potowych"},{"id":"b","text":"Komórki jasne przewodów wyprowadzających gruczołów potowych"},{"id":"c","text":"Komórki ciemne odcinków wydzielniczych gruczołów potowych"},{"id":"d","text":"Komórki ciemne przewodów wyprowadzających gruczołów potowych"},{"id":"e","text":"Komórki mioepitelialne"}]'::jsonb,
 'a',
 $E$**Gruczoły potowe ekrynowe** — część wydzielnicza z trzema typami komórek: **jasne (clear cells)** — bogate w **mitochondria** i **kanaliki międzykomórkowe**, wydzielają **wodę i elektrolity (Na⁺, Cl⁻, K⁺)** → **płyn pierwotny izotoniczny**; **ciemne (dark cells, mucinowe)** — z ziarnami sialomucyn; **mioepitelialne** — kurczliwe, ekspulsja potu. **Przewody wyprowadzające** (dwuwarstwowy nabłonek sześcienny) **reabsorbują Na⁺** (ENaC) → pot ostateczny **hipotoniczny** (Na⁺ ~30 mmol/l). Aktywacja: sympatyk **cholinergiczny** (większość gruczołów ekrynowych). Klinicznie: **test potowy** w **mukowiscydozie** — defekt CFTR upośledza reabsorpcję Cl⁻ w przewodach → wysokie chlorki w pocie (>60 mmol/l, norma <40).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-188', 'single_choice', true),

-- Q189 | HIST-14-033 | Układ pokarmowy | Komórki okładzinowe — pompa H⁺/K⁺ [powtórka ID 121]
('HIST-14-033', 'HIST-14',
 'Pompa jonowa H⁺/K⁺ zlokalizowana w obrębie błony komórkowej mikrokosmków występuje w:',
 '[{"id":"a","text":"Komórkach Panetha"},{"id":"b","text":"Komórkach okładzinowych gruczołów żołądkowych"},{"id":"c","text":"Komórkach głównych gruczołów żołądkowych"},{"id":"d","text":"Komórkach Kulczyckiego"},{"id":"e","text":"A, D"}]'::jsonb,
 'b',
 $E$**Komórki okładzinowe (parietalne, oksyntyczne)** w gruczołach żołądkowych właściwych wydzielają **HCl** i **czynnik wewnętrzny Castle'a (IF)**. Charakterystyczna ultrastruktura: **kanaliki wewnątrzkomórkowe** pokryte **mikrokosmkami** z **H⁺/K⁺-ATPazą** wydzielającą H⁺ w zamian za K⁺. W spoczynku ATPaza w **pęcherzykach tubulowezykularnych**; po stymulacji (gastryna, histamina H2, ACh M3) fuzja z błoną → aktywne pompowanie. Liczne **mitochondria** (energia dla pompy). Inne komórki: **Panetha** (defensyny, lizozym — w jelicie cienkim), **główne** (pepsynogen, lipaza), **Kulczyckiego** (DNES — neuroendokrynne). Klinicznie: **PPI (omeprazol, esomeprazol)** blokują nieodwracalnie H⁺/K⁺-ATPazę — leczenie GERD, wrzodów, eradykacja H. pylori.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-189', 'single_choice', true),

-- Q190 | HIST-14-034 | Układ pokarmowy | Wątroba — metabolizm lipofilny [powtórka ID 123]
('HIST-14-034', 'HIST-14',
 'Jedynym narządem umożliwiającym usuwanie metabolitów rozpuszczalnych w tłuszczach jest:',
 '[{"id":"a","text":"Skóra"},{"id":"b","text":"Płuca"},{"id":"c","text":"Wątroba"},{"id":"d","text":"Nerki"},{"id":"e","text":"B, D"}]'::jsonb,
 'c',
 $E$**Wątroba** jedynym narządem zdolnym do **usuwania metabolitów lipofilnych** przez **biotransformację**: **faza I** (cytochromy **P450** w SER hepatocytów — hydroksylacja, dealkilacja, utlenianie) zwiększa polarność; **faza II** (sprzęganie z **kwasem glukuronowym [UGT], siarczanami [SULT], glutationem [GST], glicyną**) produkuje hydrofilne koniugaty wydalane z **żółcią** lub **moczem**. Nerki same nie usuwają substancji lipofilnych (nie filtrują związanych z albuminami). **Strefa III hepatocytów** (pericentralna) — najbogatsza w P450 → największa biotransformacja + wrażliwość na toksyczność (paracetamol). Klinicznie: niewydolność wątroby → kumulacja amoniaku, bilirubiny, leków → encefalopatia, żółtaczka.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-190', 'single_choice', true),

-- Q191 | HIST-14-035 | Układ pokarmowy | Hepatocyty — brak γ-globulin [powtórka ID 124]
('HIST-14-035', 'HIST-14',
 'Rolą hepatocytów NIE jest:',
 '[{"id":"a","text":"Udział w metabolizmie hemoglobiny"},{"id":"b","text":"Synteza cholesterolu"},{"id":"c","text":"Synteza γ-globulin"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'c',
 $E$**γ-globuliny (immunoglobuliny, przeciwciała)** produkowane wyłącznie przez **plazmocyty** (limfocyty B aktywowane w narządach limfatycznych obwodowych). Hepatocyty syntetyzują: **albuminę** (~60% białek surowicy), **α- i β-globuliny** (transferyna, ceruloplazmina, haptoglobina, α1-antytrypsyna, fibrynogen, białka ostrej fazy), **czynniki krzepnięcia** (II, VII, IX, X, V, XI; z wyj. VIII), **angiotensynogen, TBG, IGF-1, lipoproteiny VLDL, cholesterol**. Hepatocyty uczestniczą w **metabolizmie hemoglobiny** — konwersja bilirubiny niesprzężonej → sprzężonej (UGT1A1) → wydalanie z żółcią. Klinicznie: w niewydolności wątroby → **hipoalbuminemia + koagulopatia + hiperbilirubinemia**; γ-globuliny mogą **wzrastać** wtórnie (poliklonalna hipergammaglobulinemia w przewlekłym zapaleniu).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-191', 'single_choice', true),

-- Q192 | HIST-20-014 | Oko i ucho | Twardówka — kolagen I [powtórka ID 167]
('HIST-20-014', 'HIST-20',
 'W twardówce oka występuje kolagen typu:',
 '[{"id":"a","text":"I"},{"id":"b","text":"II"},{"id":"c","text":"IV"},{"id":"d","text":"XII"},{"id":"e","text":"C, D"}]'::jsonb,
 'a',
 $E$**Twardówka (sclera)** zbudowana z **kolagenu typu I** (głównie) + niewielkich ilości III, V — białe, mocne włókna ułożone **nieregularnie** (wytrzymałość mechaniczna) → **nieprzezroczysta** dzięki nieuporządkowanemu układowi i mieszaniu z proteoglikanami. **Rogówka** też zawiera kolagen I (i V), ale w **wyjątkowo regularnym układzie** (równoległe lamelle pod różnymi kątami, jednolita średnica fibryli) → **przezroczystość**. Typy kolagenu: **I** — kości, ścięgna, skóra, twardówka, rogówka, dentyna; **II** — chrząstka; **III** — włókna retikulinowe; **IV** — błony podstawne; **XII** — FACIT, wspomagający. Klinicznie: **niebieskie twardówki w OI** — defekt **COL1A1/COL1A2**, cieńsza twardówka prześwituje naczyniówkę; **scleritis** w RZS, GPA, polychondritis.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-192', 'single_choice', true),

-- Q193 | HIST-19-027 | Układ rozrodczy | Endocervix — bez tętnic spiralnych [powtórka ID 168]
('HIST-19-027', 'HIST-19',
 'Błona śluzowa kanału szyjki macicy:',
 '[{"id":"a","text":"Nie zawiera tętnic spiralnych"},{"id":"b","text":"Nie zmienia w czasie cyklu jajnikowego swojej wynoszącej 2-3 mm grubości"},{"id":"c","text":"Jest złuszczana podczas miesiączki"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$**Endocervix** wyścielony **nabłonkiem jednowarstwowym walcowatym śluzowym** z **gruczołami szyjkowymi**. **Tętnice spiralne** są tylko w **warstwie czynnościowej endometrium** trzonu — szyjka unaczyniona tętnicami prostopadłymi, **nie spiralnymi**. Grubość błony śluzowej szyjki **NIE zmienia się cyklicznie** — pozostaje ~2-3 mm, NIE ulega **złuszczaniu** podczas miesiączki. Co zmienia się cyklicznie: **właściwości śluzu szyjkowego** — faza folikularna (estrogen): śluz **rzadki, przezroczysty, ciągliwy, "fern test" +** (ułatwia transport plemników); faza lutealna (progesteron): gęsty, lepki, nieprzezroczysty (bariera). Klinicznie: cysty Nabotha — zaczopowane gruczoły endocervix; rak szyjki zaczyna się w strefie transformacji (SCJ).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-193', 'single_choice', true),

-- Q194 | HIST-14-036 | Układ pokarmowy | Gronko wątrobowe (acinus Rapparta) [powtórka ID 127]
('HIST-14-036', 'HIST-14',
 'Wskaż zdanie prawdziwe dotyczące organizacji wątroby:',
 '[{"id":"a","text":"Centrum gronka wątrobowego zajmuje żyła centralna"},{"id":"b","text":"Hepatocyty strefy III uczestniczą intensywnie w syntezie lipidów"},{"id":"c","text":"Hepatocyty strefy I uczestniczą intensywnie w procesie glikolizy"},{"id":"d","text":"Hepatocyty strefy I są ubogie w mitochondria"},{"id":"e","text":"Granice gronka wyznaczają tętnice okołozrazikowe"}]'::jsonb,
 'e',
 $E$**Gronko wątrobowe Rapparta** — funkcjonalna jednostka wątroby. Kształt rombu: **dłuższa oś** między dwiema **przestrzeniami wrotnymi (trójkątami Glissona)**, krótsza między dwiema **żyłami centralnymi**. **Granice gronka wyznaczają tętnice okołozrazikowe (terminal hepatic arterioles)**. **Strefa I (peryportalna)** — pierwsza dostaje krew bogatą w O₂ → **glukoneogeneza, β-oksydacja, synteza białek, urea cycle**, **bogata w mitochondria**. **Strefa III (pericentralna)** — najuboższa w O₂ → **glikoliza, lipogeneza, biotransformacja P450, ketogeneza**. Mnemonik: **"I = aerobowa (peryferia), III = anaerobowa (centralna)"**. Klinicznie: martwica strefy III w niedokrwieniu; toksyczność paracetamolu → strefa III (najwięcej P450).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-194', 'single_choice', true),

-- Q195 | HIST-06-007 | Tkanka tłuszczowa | Adipocyty — leptyna, lipoliza (FAŁSZYWE) [powtórka ID 129]
('HIST-06-007', 'HIST-06',
 'Wskaż zdanie fałszywe dotyczące tkanki tłuszczowej:',
 '[{"id":"a","text":"Aktywność wydzielnicza adipocytów brunatnych obejmuje produkcję leptyny"},{"id":"b","text":"Noradrenalina aktywuje w tkance tłuszczowej żółtej lipazę hormonozależną"},{"id":"c","text":"Po aktywacji lipazy hormonozależnej triglicerydy rozkładane są do kwasów tłuszczowych i glicerolu, który pozostaje we krwi niezwiązany z żadnym nośnikiem i jest wychwytywany przez trzustkę"},{"id":"d","text":"A, C"},{"id":"e","text":"B, C"}]'::jsonb,
 'd',
 $E$Zdanie **A fałszywe**: **leptyna** produkowana **głównie przez adipocyty BIAŁE (żółte)** — nie brunatne. Brunatne wydzielają **BATokines**: **FGF21, irisin, neuregulina-4**. Zdanie **C fałszywe**: po lipolizie glicerol (hydrofilny, nie wymaga nośnika) trafia do **WĄTROBY** (i nerek), gdzie wchodzi w **glukoneogenezę** (glicerokinaza → DHAP → glukoza); **nie do trzustki**. Zdanie **B prawdziwe**: **noradrenalina** (β-adrenergiczne) → cAMP ↑ → **PKA** fosforyluje **HSL** i **perilipinę** → **lipoliza**. Klinicznie: w cukrzycy typu 1 brak insuliny → niekontrolowana lipoliza → ↑FFA → **ketogeneza** → kwasica ketonowa (DKA).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-195', 'single_choice', true),

-- Q196 | HIST-13-009 | Układ odpornościowy | Węzeł chłonny — kora/rdzeń, zatoki [powtórka ID 152]
('HIST-13-009', 'HIST-13',
 'Cechą węzłów chłonnych jest:',
 '[{"id":"a","text":"Obecność części rdzennej i korowej"},{"id":"b","text":"Obecność zatok brzeżnych i promienistych"},{"id":"c","text":"Zrąb zbudowany z tkanki łącznej siateczkowej"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$Wszystkie cechy prawdziwe. **Węzeł chłonny**: **kora zewnętrzna** (grudki chłonne — B, **grudki pierwotne** bez ośrodka, **wtórne** z **ośrodkiem rozmnażania Flemminga** — affinity maturation), **strefa parakortykalna** (T, **HEV** — diapedeza limfocytów), **rdzeń** (sznury rdzenne — B, plazmocyty, makrofagi + zatoki rdzenne). **Zatoki**: **brzeżna (podtorebkowa)** (zbiera chłonkę z naczyń doprowadzających), **promieniste/korowe** (między grudkami), **rdzenne** (do naczynia wyprowadzającego we wnęce). **Zrąb**: **włókna retikulinowe (kolagen III)** z **komórkami siateczkowymi** (FRC w parakortyksie; FDC w grudkach). Klinicznie: limfadenopatia (infekcje, autoimmunologia, nowotwory); zatarcie architektury w chłoniakach (Hodgkin: komórki Reed-Sternberg).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-196', 'single_choice', true),

-- Q197 | HIST-09-012 | Tkanka nerwowa | Rdzeń przedłużony — blaszki brzuszno-boczne [powtórka ID 153]
('HIST-09-012', 'HIST-09',
 'Wskaż zdanie prawdziwe dotyczące rozwoju rdzenia przedłużonego:',
 '[{"id":"a","text":"Neuroblasty w blaszkach brzuszno-bocznych rdzenia przedłużonego rozwijają się w neurony ruchowe"},{"id":"b","text":"Niektóre neuroblasty warstwy płaszczowej blaszek brzuszno-bocznych przemieszczają się do warstwy brzeżnej i tworzą m.in. jądra mostu"},{"id":"c","text":"Warstwa obwodowa (brzeżna) blaszki brzuszno-bocznej tworzy podstawę konarów mózgu"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'e',
 $E$Pień mózgu zachowuje organizację z rdzenia kręgowego — podział **bruzdą graniczną Hisa**: **blaszki brzuszne (basal plates)** → **jądra ruchowe** nerwów czaszkowych (III, IV, VI, VII, IX, X, XI, XII oraz autonomiczne parasympatyczne); **blaszki grzbietowe (alar plates)** → **jądra czuciowe** (pasma samotnego, przedsionkowe, ślimakowe, czuciowe V). Zdanie A prawdziwe — neurony ruchowe z blaszek brzusznych. Zdanie **B fałszywe**: **jądra mostu** pochodzą z **blaszek grzbietowych** — neurony migrują z **wargi rombowej (rhombic lip)**. Zdanie C prawdziwe — **warstwa brzeżna** (aksony) tworzy m.in. **podstawę konarów mózgu** (drogi piramidowe). Klinicznie: zaburzenia → zespół **Möbiusa** (wrodzone porażenie VI i VII), **Arnold-Chiari**.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-197', 'single_choice', true),

-- Q198 | HIST-09-013 | Tkanka nerwowa | Rozwój międzymózgowia [powtórka ID 154]
('HIST-09-013', 'HIST-09',
 'Wskaż zdanie prawdziwe dotyczące rozwoju międzymózgowia (diencephalon):',
 '[{"id":"a","text":"Blaszki grzbietowo-boczne dają początek ścianom bocznym międzymózgowia"},{"id":"b","text":"Ogonowa część blaszki grzbietowej daje początek szyszynce"},{"id":"c","text":"Dno międzymózgowia powstaje z ogonowej części blaszki grzbietowej"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'd',
 $E$W **międzymózgowiu (diencephalon)** **bruzda graniczna zanika**, a ściany rozwijają się z **blaszek grzbietowych (alar plates)**. **Ściany boczne** → **wzgórze (thalamus)**, **podwzgórze (hypothalamus)** (oddzielone bruzdą podwzgórzową), **niskowzgórze (subthalamus)**, **nadwzgórze (epithalamus)**. Ogonowo-grzbietowo → **szyszynka (corpus pineale)** + splot naczyniówkowy III komory. **Dno** → wyniosłość pośrodkowa, lejek (do tylnej przysadki). Zdanie **C fałszywe**: dno nie pochodzi z "ogonowej" części blaszki grzbietowej — z jej brzusznej części/neuroektodermy lejka. Zdania A i B prawdziwe. Klinicznie: **holoprozencefalia** (brak podziału półkul, najczęściej trisomia 13) → wady międzymózgowia.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-198', 'single_choice', true),

-- Q199 | HIST-14-037 | Układ pokarmowy | Embriologia oddechowa i pokarmowa (FAŁSZYWE) [powtórka ID 170]
('HIST-14-037', 'HIST-14',
 'Wskaż zdania fałszywe:',
 '[{"id":"a","text":"Nabłonek dróg oddechowych różnicuje się z mezodermy"},{"id":"b","text":"Część brzuszna jelita przedniego różnicuje się podczas embriogenezy w zawiązek przełyku"},{"id":"c","text":"Kanał odbytniczy różnicuje się około 9. tygodnia ciąży"},{"id":"d","text":"B, C"},{"id":"e","text":"A, B"}]'::jsonb,
 'e',
 $E$Zdanie **A fałszywe**: nabłonek dróg oddechowych różnicuje się z **ENDODERMY** (nie mezodermy) jelita przedniego — pączek płucny wyrasta brzusznie z foregut ~4. tydzień. **Mezoderma trzewna otaczająca** → chrząstki, mięśnie gładkie, naczynia, tkanka łączna. Zdanie **B fałszywe**: **brzuszna część jelita przedniego** → **zawiązek dróg oddechowych (laryngotracheal diverticulum)**, NIE przełyku. **Przełyk** z **grzbietowej** części jelita przedniego, oddzielonej **przegrodą tchawiczo-przełykową (TE septum)**. Zdanie **C prawdziwe**: kanał odbytniczy z **proktodeum (ektoderma)** + **jelita tylnego** (endoderma) — błona stekowa pęka ~7.-9. tydzień, połączenie = **linia grzebieniowa (pectinate line)**. Klinicznie: **EA/TEF** (atrezja przełyku z przetoką TE), 1/3000 noworodków.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-199', 'single_choice', true),

-- Q200 | HIST-13-010 | Układ odpornościowy | Migdałek gardłowy — nabłonek [powtórka ID 132]
('HIST-13-010', 'HIST-13',
 'Usytuowany jest w tylnej ścianie nosogardzieli i pokryty nabłonkiem wielorzędowym walcowatym zaopatrzonym w rzęski:',
 '[{"id":"a","text":"Migdałek podniebienny"},{"id":"b","text":"Migdałek gardłowy (adenoid)"},{"id":"c","text":"Migdałek językowy"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'b',
 $E$**Migdałek gardłowy (tonsilla pharyngealis, "trzeci migdałek", adenoid)** leży w **tylno-górnej ścianie nosogardzieli**. Jako jedyny z **pierścienia Waldeyera** pokryty jest **nabłonkiem wielorzędowym walcowatym migawkowym (oddechowym)** — bo nosogardło to przedłużenie jamy nosowej. **Migdałki podniebienne i językowe** pokrywa **wielowarstwowy płaski nierogowaciejący** tworzący **krypty**. **Pierścień Waldeyera** = migdałki (gardłowy, jajowodowe, podniebienne, językowy) — pierwsza linia obrony immunologicznej. Klinicznie: **hipertrofia adenoidu** → upośledzenie drożności nosa, bezdechy nocne, nawracające zapalenia ucha (blokada ujścia trąbki Eustachiusza) → **adenoidektomia**.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-200', 'single_choice', true),

-- Q201 | HIST-12-013 | Krew i hemopoeza | Neutrofilia — przyczyny [powtórka ID 134]
('HIST-12-013', 'HIST-12',
 'Neutrofilia może być spowodowana:',
 '[{"id":"a","text":"Intensywnym wysiłkiem fizycznym"},{"id":"b","text":"Podaniem adrenaliny"},{"id":"c","text":"Podaniem aldosteronu"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'd',
 $E$**Neutrofilia** (>7000 neutrofili/µl) wynika z: **(1) demarginacja** — przesunięcie z puli marginalnej do krążącej: **adrenalina** (β2), **kortykosteroidy** (znoszą E-selektynę), **stres, wysiłek fizyczny** → pseudoneutrofilia (minuty); **(2) uwolnienie ze szpiku rezerwowego** — kortykosteroidy, **G-CSF**, IL-1, TNF; w infekcjach bakteryjnych (godziny–dni); **(3) wzmożona granulopeza** — przewlekłe zapalenia, CML (tygodnie). **Aldosteron** to mineralokortykoid regulujący gospodarkę Na⁺/K⁺/wodną — **nie wpływa na leukocyty**. Klinicznie: neutrofilia z **przesunięciem w lewo** + ↑CRP/PCT → ostre zakażenie bakteryjne; neutrofilia >50 000 → **reakcja białaczkowa** vs CML (LAP score, BCR-ABL).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-201', 'single_choice', true),

-- Q202 | HIST-18-024 | Gruczoły wewnątrzwydzielnicze | Warstwa pasmowata — glikokortykoidy
('HIST-18-024', 'HIST-18',
 'Warstwa pasmowata kory nadnerczy produkuje:',
 '[{"id":"a","text":"Mineralokortykoidy"},{"id":"b","text":"Testosteron"},{"id":"c","text":"Androgeny"},{"id":"d","text":"Estrogeny"},{"id":"e","text":"Glikokortykoidy"}]'::jsonb,
 'e',
 $E$**Warstwa pasmowata (zona fasciculata)** — najszersza, między kłębuszkowatą (powierzchowną) a siatkowatą (głęboką). Komórki w **pionowych sznurach** z **piankowatym wyglądem cytoplazmy** ("spongiocyty") — bogate w **krople lipidowe** (estry cholesterolu, substrat steroidogenezy). Liczne **mitochondria** z grzebieniami tubulowezykularnymi (P450scc, CYP11B1). Produkuje **glikokortykoidy** — głównie **kortyzol**. Synteza pod kontrolą **ACTH** (CRH z podwzgórza). Działanie kortyzolu: ↑glukoneogeneza, insulinooporność, katabolizm białek, lipoliza, **immunosupresja** (hamowanie cytokin, apoptoza limfocytów), działanie przeciwzapalne (indukcja lipokortyny → inhibicja PLA2). Mnemonik: **"GFR — Sól (G), Cukier (F), Seks (R)"**. Klinicznie: **zespół Cushinga** (nadmiar kortyzolu); **Addison** → hipokortyzolizm + hipoaldosteronizm.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-202', 'single_choice', true),

-- Q203 | HIST-18-025 | Gruczoły wewnątrzwydzielnicze | Tarczyca — zrąb z tkanki łącznej luźnej (NIE)
('HIST-18-025', 'HIST-18',
 'Cechą tarczycy NIE jest:',
 '[{"id":"a","text":"Zrąb zbudowany z tkanki łącznej zwartej regularnej"},{"id":"b","text":"Obecność komórek produkujących kalcytoninę"},{"id":"c","text":"Obecność koloidu w pęcherzykach"},{"id":"d","text":"Pęcherzykowa budowa"},{"id":"e","text":"C, D"}]'::jsonb,
 'a',
 $E$**Zrąb tarczycy** zbudowany z **tkanki łącznej LUŹNEJ** (nie zwartej regularnej!): torebka z tkanki łącznej zbitej wysyła **przegrody** dzielące miąższ na zraziki; między pęcherzykami bogata sieć **włośniczek okienkowych** (szybka wymiana hormonów). Cechy prawdziwe: **pęcherzykowa budowa** (jednostka funkcjonalna — tyreocyty otaczające koloid); **koloid** w świetle (tyreoglobulina, zapas hormonów, różowawy w HE, PAS+); **komórki C/parafolikularne** (z grzebienia nerwowego, produkują **kalcytoninę**). **Tkanka łączna zwarta regularna** to **ścięgna i więzadła** (kolagen I równolegle). Klinicznie: rak rdzeniasty tarczycy (z komórek C) — kalcytonina jako marker, często rodzinny w **MEN2A i MEN2B** (mutacja RET); rak brodawkowaty — najczęstszy, dobre rokowanie.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-203', 'single_choice', true),

-- Q204 | HIST-12-014 | Krew i hemopoeza | Trombocyty — hialomer i granulomer
('HIST-12-014', 'HIST-12',
 'Hialomer i granulomer to cechy:',
 '[{"id":"a","text":"Trombocytów (płytek krwi)"},{"id":"b","text":"Eozynofili"},{"id":"c","text":"Retikulocytów"},{"id":"d","text":"Komórek Kulczyckiego"},{"id":"e","text":"B, D"}]'::jsonb,
 'a',
 $E$**Trombocyty (płytki krwi)** — bezjądrowe fragmenty cytoplazmy z megakariocytów (trombopoeza). Średnica 2-4 µm, żyją ~10 dni. Pod mikroskopem: **hialomer** (peryferyjny, jasny) — **mikrotubule w pierścieniu** (utrzymują kształt dyskowaty), **OCS (kanaliki otwarte)** i **DTS (kanaliki gęste, magazyn Ca²⁺)**; **granulomer** (centralny, ciemny, ziarnisty) — **ziarna α** (PDGF, fibrynogen, vWF, fibronektyna, czynnik V, P-selektyna) i **ziarna δ (gęste)** (ADP, ATP, serotonina, Ca²⁺, polifosforany). Aktywacja: zmiana dyskoidalny→sferyczny z **pseudopodiami** + degranulacja. Norma: 150-400 tys./µl. Klinicznie: **małopłytkowość** <150 tys. → ryzyko krwawień; defekty ziaren δ → **zespół Hermansky-Pudlak**; ziaren α → **gray platelet syndrome**.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-204', 'single_choice', true),

-- Q205 | HIST-07-006 | Chrząstka | Agrekan — główny proteoglikan chrząstki szklistej
('HIST-07-006', 'HIST-07',
 'Najczęściej występujący proteoglikan chrząstki szklistej to:',
 '[{"id":"a","text":"Perlekan"},{"id":"b","text":"Dekoryna"},{"id":"c","text":"Agrekan"},{"id":"d","text":"Kwas sialowy"},{"id":"e","text":"Siarczan heparanu"}]'::jsonb,
 'c',
 $E$**Agrekan (aggrecan)** to **główny proteoglikan macierzy chrząstki szklistej** (i włóknistej) — ogromna cząsteczka (~250 kDa rdzeń białkowy) niosąca **>100 łańcuchów siarczanu chondroityny** i **siarczanu keratanu**. Wiąże się z **kwasem hialuronowym** przez **białka łączące** → megakompleksy wypełniające macierz. Silnie ujemnie naładowane GAG przyciągają **wodę** (~70-80% masy chrząstki) → tkanka **odporna na kompresję**. Inne proteoglikany: **perlekan** — błony podstawne (siarczan heparanu); **dekoryna** — skóra i ścięgna, reguluje fibrylogenezę kolagenu; **biglikan** — kości; **wersican** — tkanka łączna luźna. Kolagen II + agrekan = "rusztowanie" chrząstki szklistej. Klinicznie: w **osteoarthritis** utrata agrekanu (degradacja przez **ADAMTS-4, -5**) → zmniejszenie zawartości wody → zmiękczenie chrząstki → erozja → ból.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-205', 'single_choice', true),

-- Q206 | HIST-09-014 | Tkanka nerwowa | Śródnerwie (endoneurium)
('HIST-09-014', 'HIST-09',
 'Śródnerwie (endoneurium):',
 '[{"id":"a","text":"Jest cienką warstwą tkanki łącznej otaczającą bezpośrednio komórki Schwanna w obwodowym układzie nerwowym"},{"id":"b","text":"Zawiera bardzo dużą ilość nieporowatych naczyń włosowatych"},{"id":"c","text":"Zawiera dużo włókien siateczkowych"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'e',
 $E$Nerw obwodowy ma **trzy warstwy łącznotkankowe**: **epineurium (nanerwie)** — otacza cały nerw, zawiera **vasa nervorum**; **perineurium (onerwie)** — warstwa komórek perineuralnych z **zonula occludens** otaczających każdy **pęczek** → **bariera nerw-krew**; **endoneurium (śródnerwie)** — najcieńsza, **tkanka łączna luźna** otaczająca **bezpośrednio włókna nerwowe (akson + komórki Schwanna)** z dużą ilością **włókien retikulinowych** (kolagen III). **Naczynia włosowate śródnerwia są ciągłe (nieporowate)** — analog BBB. Zdanie B nieprecyzyjne — naczynia obecne, ale rzadkie; zdanie A i C prawdziwe. Klinicznie: **neuropatia cukrzycowa** — uszkodzenie naczyń śródnerwia (mikroangiopatia); **GBS** — atak na mielinę; **polineuropatia** z PChN, paraproteinemii.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-206', 'single_choice', true),

-- Q207 | HIST-18-026 | Gruczoły wewnątrzwydzielnicze | Rdzeń nadnerczy — katecholaminy
('HIST-18-026', 'HIST-18',
 'Adrenalina i noradrenalina to hormony:',
 '[{"id":"a","text":"Rdzenia nadnerczy"},{"id":"b","text":"Tarczycy"},{"id":"c","text":"Produkowane przez komórki główne przytarczyc"},{"id":"d","text":"Produkowane przez komórki oksyfilne przytarczyc"},{"id":"e","text":"C, D"}]'::jsonb,
 'a',
 $E$**Rdzeń nadnerczy** (~10% masy gruczołu) zawiera **komórki chromochłonne** — zmodyfikowane **neurony pozazwojowe sympatyczne** z grzebienia nerwowego. "Chromochłonne" od barwienia solami chromu (utlenione katecholaminy → brunatny kolor). Produkują **katecholaminy**: **adrenalina ~80%** i **noradrenalina ~20%**, w ziarnach chromaffinowych razem z **chromograninami, enkefalinami, ATP**. Synteza: tyrozyna → DOPA → dopamina → noradrenalina → **adrenalina** (enzym PNMT indukowany przez **kortyzol** z kory). Innerwacja: **przedzwojowe włókna sympatyczne cholinergiczne** (ACh przez nikotynowe → uwolnienie katecholamin do krwi). Klinicznie: **pheochromocytoma** (guz z komórek chromaffinowych, dziedziczny w MEN2, VHL) — napadowe nadciśnienie, kołatania, poty (triada Menarda); diagnostyka: metoksykatecholaminy w moczu/osoczu.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-207', 'single_choice', true),

-- Q208 | HIST-15-018 | Układ oddechowy | Oskrzela segmentowe — nabłonek oddechowy
('HIST-15-018', 'HIST-15',
 'Nabłonek pokrywający błonę śluzową oskrzeli segmentowych to nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy płaski"},{"id":"b","text":"Wielowarstwowy płaski"},{"id":"c","text":"Wielorzędowy walcowaty urzęsiony (migawkowy)"},{"id":"d","text":"Dwuwarstwowy sześcienny"},{"id":"e","text":"Dwuwarstwowy walcowaty"}]'::jsonb,
 'c',
 $E$**Oskrzela segmentowe** (i wszystkie oskrzela: główne, płatowe, segmentowe, subsegmentowe) wyścielone **nabłonkiem wielorzędowym walcowatym migawkowym** = klasycznym **nabłonkiem oddechowym**. Komórki: **migawkowe** (~80% — klirens śluzowo-rzęskowy), **kubkowe** (śluz; maleje liczba wraz ze spadkiem kalibru), **podstawne** (macierzyste, nie sięgają światła), **szczoteczkowe** (chemoreceptory), **DNES/Kulczyckiego** (neuroendokrynne). Wraz ze zwężaniem dróg: w **oskrzelikach** → **jednowarstwowy walcowaty migawkowy z komórkami Clary**; w **oskrzelikach końcowych** → **sześcienny migawkowy** (bez kubkowych, bez chrząstki, bez gruczołów). Klinicznie: w **POChP** metaplazja płaskonabłonkowa + hiperplazja komórek kubkowych → upośledzenie klirensu, kaszel z odkrztuszaniem.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-208', 'single_choice', true),

-- Q209 | HIST-08-005 | Kości | Osteokalcyna — wiązanie wapnia
('HIST-08-005', 'HIST-08',
 'Osteokalcyna wiąże:',
 '[{"id":"a","text":"Jony sodu"},{"id":"b","text":"Jony wodoru"},{"id":"c","text":"Jony wapnia"},{"id":"d","text":"Jony wodorowęglanowe"},{"id":"e","text":"C, D"}]'::jsonb,
 'c',
 $E$**Osteokalcyna (OCN, BGP — bone gamma-carboxyglutamic acid protein)** to małe białko (49 aa) niekolagenowe macierzy kostnej. Produkowane przez **dojrzałe osteoblasty i osteocyty**, jej synteza wymaga **witaminy K** (kofaktor karboksylazy γ-glutamylowej → **reszty γ-karboksyglutaminianowe (Gla)**). **Reszty Gla** mają wysokie powinowactwo do **jonów wapnia (Ca²⁺)** → wiążą Ca²⁺ i hydroksyapatyt → integralna część macierzy. Osteokalcyna we krwi — marker **aktywności osteoblastów** (wzrost: choroba Pageta, hiperparatyreoza; spadek: warfaryna, glikokortykoidy). Odkryto też działanie hormonalne: regulacja metabolizmu glukozy (stymulacja insuliny, wrażliwości tkanek) i płodności męskiej (komórki Leydiga). Klinicznie: marker obrotu kostnego w osteoporozie.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-209', 'single_choice', true),

-- Q210 | HIST-10-007 | Tkanka mięśniowa | Mięśnie gładkie — brak kanalików T
('HIST-10-007', 'HIST-10',
 'Kanaliki T w komórkach mięśniowych gładkich:',
 '[{"id":"a","text":"Zajmują środek diad na granicy prążków A/I"},{"id":"b","text":"Zajmują środek triad na granicy prążków A/I"},{"id":"c","text":"Są obecne w triadach, na wysokości prążków Z"},{"id":"d","text":"Są obecne w diadach na wysokości prążków Z"},{"id":"e","text":"Nie występują"}]'::jsonb,
 'e',
 $E$**Mięsień gładki NIE MA kanalików T** — komórki wrzecionowate są **małe** (~200 µm × 5-10 µm), nie potrzebują głębokiej dystrybucji sygnału depolaryzacji. Zamiast tego mają liczne **kaweolae** — wpuklenia sarkolemy bogate w kaweoliny, służące jako "mini-rezerwuary" Ca²⁺ i miejsca sygnalizacji. **Triady** (kanalik T + 2 cysterny SR) — **mięśnie szkieletowe**, na granicy **prążków A/I** (u ludzi na poziomie linii Z). **Diady** (kanalik T + 1 cysterna SR) — **mięsień sercowy**, na poziomie **linii Z**. Mięsień gładki: skurcz przez **Ca²⁺ z zewnątrz** (kanały L-type) + **SR** (IP3R) → Ca²⁺ + kalmodulina → **MLCK** → fosforylacja MLC → skurcz. Klinicznie: antagoniści Ca²⁺ (amlodipina) — relaksacja mięśni gładkich naczyń; inhibitory MLCK.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-210', 'single_choice', true),

-- Q211 | HIST-09-015 | Tkanka nerwowa | Ependymocyty — wyściółka komór mózgu
('HIST-09-015', 'HIST-09',
 'Wypełnione płynem mózgowo-rdzeniowym komory mózgu i kanał środkowy rdzenia kręgowego wyściełają:',
 '[{"id":"a","text":"Synowiocyty"},{"id":"b","text":"Ependymocyty"},{"id":"c","text":"Komórki mikrogleju"},{"id":"d","text":"Astrocyty włókniste"},{"id":"e","text":"A, D"}]'::jsonb,
 'b',
 $E$**Ependymocyty** — komórki glejowe neuroektodermalnego pochodzenia wyściełające **system komorowy mózgu** (komory boczne, III, IV) i **kanał środkowy rdzenia kręgowego**. Morfologia: **sześcienne/walcowate**, ze **szczytowymi mikrokosmkami** + **rzęskami** (do 40/komórkę) — biją w kierunku rdzenia kręgowego, ułatwiając cyrkulację PMR. Połączone **zonula adherens** (nie occludens). W **splocie naczyniówkowym** wyspecjalizowane ependymocyty z **zonula occludens** → **bariera krew-PMR** i aktywne wydzielanie PMR. **Tanycyty** — wyspecjalizowane ependymocyty dna III komory (glikemioreceptory). **Synowiocyty** — komórki błony maziowej stawów. Klinicznie: **wodogłowie** — niedrożność akweduktu Sylwiusza lub nadprodukcja PMR (papilloma splotu); **ependymoma** — nowotwór z ependymocytów (najczęściej IV komora u dzieci).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-211', 'single_choice', true),

-- Q212 | HIST-19-028 | Układ rozrodczy | Nabłonek jajowodu
('HIST-19-028', 'HIST-19',
 'Nabłonek błony śluzowej jajowodu to:',
 '[{"id":"a","text":"Nabłonek dwuwarstwowy walcowaty"},{"id":"b","text":"Nabłonek jednowarstwowy walcowaty"},{"id":"c","text":"Nabłonek jednowarstwowy płaski"},{"id":"d","text":"Nabłonek wielowarstwowy płaski rogowaciejący"},{"id":"e","text":"Nabłonek dwuwarstwowy sześcienny"}]'::jsonb,
 'b',
 $E$**Jajowód** wyścielony **nabłonkiem jednowarstwowym walcowatym** z dwoma typami komórek: **urzęsione (rzęskowe, kinocyliarne)** — dominują w **bańce**, ruch rzęsek **w stronę macicy** (transport zapłodnionego oocytu, ~7-dniowa podróż); **wydzielnicze (sekrecyjne, kołeczkowate, peg cells)** — produkują **płyn jajowodowy** odżywczy (glikoproteiny, mucyny, OVGP1, elektrolity, glukoza), ułatwiają też **kapacytację plemników**. Stosunek komórek urzęsione:wydzielnicze zmienia się cyklicznie: estrogen → więcej urzęsionych; progesteron → więcej wydzielniczych. Błona śluzowa jajowodu **fałdowana** (szczególnie w bańce — fałdy palczaste, labiryntowate). Klinicznie: **ciąża pozamaciczna jajowodowa** (~95% ciąż ektopowych, najczęściej bańka); **PID** → bliznowate uszkodzenie nabłonka → niepłodność.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-212', 'single_choice', true),

-- Q213 | HIST-08-006 | Kości | Kostnienie błoniaste — kości czaszki i szczęki
('HIST-08-006', 'HIST-08',
 'Wskaż zdanie prawdziwe dotyczące kostnienia kości czaszki i szczęki:',
 '[{"id":"a","text":"Kości czaszki i szczęki powstają początkowo na drodze kostnienia na podłożu chrzęstnym, w którym osteoblasty różnicują się bezpośrednio z komórek progenitorowych obecnych w błonach skondensowanej mezenchymy"},{"id":"b","text":"Kości czaszki i szczęki powstają początkowo na drodze kostnienia na podłożu błoniastym, w którym osteoblasty różnicują się bezpośrednio z komórek progenitorowych obecnych w błonach skondensowanej mezenchymy"},{"id":"c","text":"Kości czaszki i szczęki powstają początkowo na drodze kostnienia na podłożu błoniastym, w którym chondroklasty różnicują się bezpośrednio z komórek progenitorowych obecnych w błonach skondensowanej mezenchymy"},{"id":"d","text":"Kości czaszki i szczęki powstają początkowo na drodze kostnienia na podłożu błoniastym, w którym osteoblasty różnicują się bezpośrednio z komórek progenitorowych obecnych w błonach skondensowanej ektodermy"},{"id":"e","text":"Kości czaszki i szczęki powstają początkowo na drodze kostnienia na podłożu chrzęstnym, w którym osteoblasty różnicują się bezpośrednio z komórek progenitorowych obecnych w błonach skondensowanej endodermy"}]'::jsonb,
 'b',
 $E$Dwa typy **kostnienia**: **błoniaste (intramembranous)** — bez pośrednictwa chrząstki, komórki progenitorowe **skondensowanej mezenchymy** różnicują się **bezpośrednio w osteoblasty** → osteoid → mineralizacja. Dotyczy: **kości sklepienia czaszki** (czołowa, ciemieniowa, łuska potylicznej i skroniowej), **kości twarzy** (szczęka, żuchwa, jarzmowa), **obojczyk** (częściowo). **Kostnienie chrzęstne (endochondralne)** — przez wzorzec chrzęstny; dotyczy: **kości długich**, kości podstawy czaszki, kręgów. Etapy kostnienia błoniastego: kondensacja mezenchymy → różnicowanie osteoblastów → osteoid → mineralizacja → beleczki pierwotne → przebudowa. **Ciemiączka** — niezarosłe miejsca między płatami (przednie/duże zarasta do ~18 m.ż.). Klinicznie: **dysplazja obojczykowo-czaszkowa (CCD, mutacja RUNX2)** — zaburzenia kości tworzonych błoniasto; **achondroplazja (FGFR3)** — zaburzenie kostnienia chrzęstnego.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-213', 'single_choice', true),

-- Q214 | HIST-20-015 | Oko i ucho | Jama bębenkowa — nabłonek sześcienny
('HIST-20-015', 'HIST-20',
 'Jamę bębenkową wyściela nabłonek:',
 '[{"id":"a","text":"Dwuwarstwowy walcowaty"},{"id":"b","text":"Jednowarstwowy walcowaty"},{"id":"c","text":"Jednowarstwowy płaski"},{"id":"d","text":"Jednowarstwowy sześcienny"},{"id":"e","text":"Dwuwarstwowy sześcienny"}]'::jsonb,
 'd',
 $E$**Jama bębenkowa (cavum tympani)** — środkowa część ucha środkowego, zawiera **kosteczki słuchowe** (młoteczek, kowadełko, strzemiączko), m. napinacz błony bębenkowej, m. strzemiączkowy. Wyścielona **nabłonkiem jednowarstwowym sześciennym** (w częściach przejściowych może być spłaszczony do płaskiego, a w okolicy ujścia trąbki Eustachiusza → **walcowaty migawkowy**). Nabłonek na cienkiej blaszce właściwej zrośniętej z **okostną kości skroniowej** (śluzówka okostna). Z jamy bębenkowej do nosogardła prowadzi **trąbka Eustachiusza** (wyrównywanie ciśnienia) — wyścielona **wielorzędowym walcowatym migawkowym**, z **chrząstką sprężystą** w bocznej ścianie. Klinicznie: **ostre zapalenie ucha środkowego** — szczególnie u dzieci (krótka, pozioma trąbka); **perlak** → wrastanie nabłonka płaskiego do ucha środkowego, erozja kosteczek.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-214', 'single_choice', true),

-- Q215 | HIST-19-029 | Układ rozrodczy | Ciałko żółte — komórki paraluteinowe
('HIST-19-029', 'HIST-19',
 'Komórki paraluteinowe ciałka żółtego wydzielają:',
 '[{"id":"a","text":"Progesteron"},{"id":"b","text":"Estrogeny"},{"id":"c","text":"TSH"},{"id":"d","text":"A, B"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'a',
 $E$**Ciałko żółte (corpus luteum)** zawiera **dwa typy komórek luteinowych**: **komórki ziarniste-luteinowe (granulosa-lutein)** — większe, ~80% objętości, z granulosa pęcherzyka → głównie **progesteron** (z LDL-cholesterolu przez StAR, P450scc, 3βHSD); **komórki osłonkowo-luteinowe (theca-lutein, paraluteinowe)** — mniejsze, z theca interna, leżą na obwodzie i w przegrodach → **androstendion i progesteron** (mniej niż granulosa-lutein). Estrogeny w cyklu produkowane w pęcherzykach przedowulacyjnych (system **2-komórek-2-gonadotropin**: LH→theca→androgeny→granulosa→FSH→aromataza→estrogeny). W luteum dominuje **progesteron** (kluczowy dla utrzymania ciąży). Klinicznie: **niewydolność lutealna (LPD)** → niedobór progesteronu → poronienia wczesne, niepłodność.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-215', 'single_choice', true),

-- Q216 | HIST-20-016 | Oko i ucho | Trąbka Eustachiusza — chrząstka sprężysta
('HIST-20-016', 'HIST-20',
 'W trąbce Eustachiusza obecna jest:',
 '[{"id":"a","text":"Chrząstka szklista"},{"id":"b","text":"Chrząstka sprężysta"},{"id":"c","text":"Chrząstka włóknista"},{"id":"d","text":"Tkanka kostna drobnowłóknista"},{"id":"e","text":"Tkanka kostna grubowłóknista"}]'::jsonb,
 'b',
 $E$**Trąbka Eustachiusza (tuba auditiva)** łączy **jamę bębenkową** z **nosogardłem** (~3-4 cm). Funkcja: **wyrównywanie ciśnień** po obu stronach błony bębenkowej, drenaż wydzieliny, ochrona przed cofaniem treści z gardła. Anatomicznie: 1/3 bliższa (koścista) + 2/3 dalsza (chrzęstno-błoniasta). **Chrząstka sprężysta** w bocznej ścianie części chrzęstnej — daje elastyczność, umożliwia rozwarcie. Wyścielona **nabłonkiem wielorzędowym walcowatym migawkowym** (oddechowym, kontynuacja z nosogardła). Skurcz **m. napinacza podniebienia (V3)** i **m. dźwigacza podniebienia (X)** otwiera światło. Inne lokalizacje chrząstki sprężystej: **małżowina uszna, nagłośnia, chrząstki nalewkowate i klinowate krtani**. Mnemonik: **"słuch i głos — sprężyste"**. Klinicznie: dysfunkcja trąbki → wysiękowe zapalenie ucha (OME); drenaż wentylacyjny u dzieci.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-216', 'single_choice', true),

-- Q217 | HIST-20-017 | Oko i ucho | Tarczka powieki — gruczoły Meiboma
('HIST-20-017', 'HIST-20',
 'W tarczce powieki obecne są gruczoły:',
 '[{"id":"a","text":"Meiboma (tarczkowe)"},{"id":"b","text":"Mejona (fabrykowane)"},{"id":"c","text":"Mallona (fabrykowane)"},{"id":"d","text":"Majonna (fabrykowane)"},{"id":"e","text":"Zonna (fabrykowane)"}]'::jsonb,
 'a',
 $E$**Gruczoły Meiboma (tarczkowe, glandulae tarsales)** — duże, rozgałęzione **holokrynowe** gruczoły **łojowe zmodyfikowane** osadzone w **tarczce (tarsus)** górnej i dolnej powieki (płytka zbitej tkanki łącznej nadająca powiekom kształt). Uchodzą **przewodem na brzegu powieki, za rzęsami**. Produkują **mejbum** — lipidową wydzielinę tworzącą **warstwę zewnętrzną (lipidową) filmu łzowego** (3 warstwy: lipidowa Meiboma → wodna gruczołów Mola/łzowy → mucynowa komórek kubkowych spojówki). Funkcja: **opóźnianie parowania łez**. Inne gruczoły powieki: **gruczoły Molla** (apokrynowe potowe przy brzegu powieki) i **gruczoły Zeissa** (małe łojowe przy mieszkach rzęs). Klinicznie: zapalenie gruczołu Meiboma → **gradówka (chalazion)** — guzek przewlekły; zapalenie gruczołu Zeissa/Mola → **jęczmień (hordeolum)** — ostry, bolesny; **dysfunkcja MGD** → najczęstsza przyczyna **zespołu suchego oka**.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-217', 'single_choice', true),

-- Q218 | HIST-20-018 | Oko i ucho | Narząd Cortiego — komórki włoskowate
('HIST-20-018', 'HIST-20',
 'Wskaż zdanie prawdziwe dotyczące narządu Cortiego:',
 '[{"id":"a","text":"Narząd spiralny (Cortiego) to miejsce, w którym wykrywane są drgania dźwiękowe o różnej częstotliwości"},{"id":"b","text":"Narząd Cortiego zbudowany jest z komórek włoskowatych i innych komórek nabłonkowych spoczywających na błonie podstawnej"},{"id":"c","text":"Komórki włoskowate narządu Cortiego wyposażone są w precyzyjnie rozmieszczone w kształcie litery V pęczki sztywnych stereociliów, przy czym w trakcie rozwoju każda z nich traci pojedyncze, duże kinocilium"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$Wszystkie zdania prawdziwe. **Narząd Cortiego (organum spirale)** leży na **błonie podstawnej** w **przewodzie ślimakowym** (scala media, endolimfa). Funkcja: **transdukcja dźwięku tonotopowo** (różne częstotliwości → różne miejsca błony podstawnej: wysokie u podstawy ślimaka, niskie u szczytu — **mapa von Békésy**). Składowe: **3-4 rzędy zewnętrznych komórek włoskowatych (OHC, ~12 000)** + **1 rząd wewnętrznych (IHC, ~3500)**; komórki podporowe: filarowe (tworzą **tunel Cortiego**), **falangowe (Deitersa)**, Hensena, Klaudiusza. OHC mają **pęczki stereociliów w kształcie V** (3 rzędy o malejącej wysokości) z białkami **tip-link** i **prestin** w błonie (electromotile response — wzmocnienie sygnału). **Kinocylium** istnieje podczas rozwoju, ale **u dorosłych zanika**. IHC — właściwe mechanotransduktory (sygnał aferentny do n. VIII). Klinicznie: aminoglikozydy, cisplatyna, hałas → uszkodzenie OHC (baza ślimaka — wysokie częstotliwości → tinnitus i niedosłuch na wysokich częstotliwościach).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-218', 'single_choice', true),

-- Q219 | HIST-13-011 | Układ odpornościowy | Śledziona — krążenie zamknięte i otwarte
('HIST-13-011', 'HIST-13',
 'Krążenie zamknięte oraz otwarte to cecha:',
 '[{"id":"a","text":"Śledziony"},{"id":"b","text":"Węzła chłonnego"},{"id":"c","text":"Grasicy"},{"id":"d","text":"Żołądka"},{"id":"e","text":"Prostaty"}]'::jsonb,
 'a',
 $E$**Śledziona** ma unikalne **dwojakie krążenie**: tętnica śledzionowa → tętnice beleczkowe → **tętnice środkowe** (otoczone **PALS** z limfocytami T, biała miazga) → **tętniczki pędzlowe** → kapilary → dwa warianty: **(1) zamknięte krążenie** — kapilary uchodzą bezpośrednio do **zatok żylnych** (szybkie, ~10%); **(2) otwarte krążenie** — kapilary do **sznurów Billrotha** → krew przez **szczeliny w ścianie zatoki** (wolniejsze, ~90%; tu filtracja erytrocytów i fagocytoza starych przez makrofagi). Zatoki żylne → żyły miazgowe → beleczkowe → żyła śledzionowa → żyła wrotna. Funkcja: filtracja (otwarte) + recykling Fe. Klinicznie: **splenektomia** → ciałka Howell-Jolly, akantocyty, podatność na **OPSI** (bakterie otoczkowe — Strep. pneumoniae, Hib, meningokoki); profilaktyka: szczepienia + antybiotyki.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-219', 'single_choice', true),

-- Q220 | HIST-17-007 | Układ moczowy | Cewka sterczowa — nabłonek przejściowy
('HIST-17-007', 'HIST-17',
 'Część sterczową cewki moczowej wyściela:',
 '[{"id":"a","text":"Nabłonek dwuwarstwowy walcowaty"},{"id":"b","text":"Nabłonek jednowarstwowy walcowaty"},{"id":"c","text":"Nabłonek przejściowy (urotelium)"},{"id":"d","text":"Nabłonek jednowarstwowy sześcienny"},{"id":"e","text":"Nabłonek dwuwarstwowy sześcienny"}]'::jsonb,
 'c',
 $E$Cewka męska ma 3 części: **sterczowa** (~3 cm, przez stercz; uchodzą przewody wytryskowe i gruczołów sterczowych) — **nabłonek przejściowy (urotelium)**, kontynuacja z pęcherza; **błoniasta** (~1-2 cm, przez przeponę moczowo-płciową) — **wielorzędowy walcowaty** lub stratyfikowany walcowaty; **gąbczasta** (~15 cm, prącie) — **wielowarstwowy walcowaty** lub stratyfikowany walcowaty z fragmentami sześciennego; **ujście zewnętrzne** — **wielowarstwowy płaski nierogowaciejący**. Urotelium: **plastyczność** — komórki baldaszkowate (umbrella cells) z **uroplakinami** w błonie → bariera nieprzepuszczalna dla moczu. Klinicznie: **rak urotelialny pęcherza** — może rozprzestrzeniać się na cewkę sterczową; **BPH** → zwężenie cewki sterczowej → utrudnienie odpływu moczu.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-220', 'single_choice', true),

-- Q221 | HIST-20-019 | Oko i ucho | Tęczówka — melanocyty, m. zwieracz i rozwieracz
('HIST-20-019', 'HIST-20',
 'Zrąb tęczówki zawiera:',
 '[{"id":"a","text":"Melanocyty"},{"id":"b","text":"Włókna mięśniówki gładkiej tworzące mięsień zwieracz źrenicy"},{"id":"c","text":"Komórki mioepitelialne tworzące mięsień rozwieracz źrenicy"},{"id":"d","text":"B, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$**Tęczówka** — przednia część **błony naczyniowej (uvea)** — **zrąb tkanki łącznej luźnej** zawierający: **melanocyty** (decydują o barwie oczu — niebieskie/zielone/brązowe; różnice rasowe to liczba i typ melanosomów), **fibroblasty, naczynia**, **m. zwieracz źrenicy (m. sphincter pupillae)** — pierścień **mięśniówki gładkiej** wokół źrenicy, **unerwienie parasympatyczne (M3)** od n. III → **mioza** (zwężenie); **mięsień rozwieracz źrenicy (m. dilator pupillae)** — z **komórek mioepitelialnych** (neuroektodermalne — wyjątek!), promieniście ułożone, **unerwienie sympatyczne (α1)** → **mydriaza** (rozszerzenie). **Tylne dwie warstwy** = silnie pigmentowany nabłonek (bariera świetlna). Klinicznie: **anizokoria** → ważny znak neurologiczny; uszkodzenie n. III (tętniak t. tylno-łączącej) → szeroka niereagująca źrenica; **zespół Hornera** → zwężenie + opadnięcie powieki + anhidroza.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-221', 'single_choice', true),

-- Q222 | HIST-16-009 | Skóra | Komórki naskórka — keratynocyty + APC + receptoryczne
('HIST-16-009', 'HIST-16',
 'Komórki występujące w obrębie naskórka to:',
 '[{"id":"a","text":"Keratynocyty"},{"id":"b","text":"Komórki Langerhansa"},{"id":"c","text":"Komórki Merkla"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'e',
 $E$Naskórek (epidermis) — wielowarstwowy płaski rogowaciejący — zawiera **4 typy komórek**: **keratynocyty (~85-90%)** — główne komórki strukturalne, keratynizacja w 4-5 warstwach (podstawna → kolczysta → ziarnista → rogowa); **melanocyty (~5%, warstwa podstawna)** — produkcja melaniny, grzebień nerwowy; **komórki Langerhansa (~2-5%, warstwa kolczysta)** — **APC dendrytyczne** ze szpiku, MHC II, **ziarna Birbecka** (rakieta tenisowa), alergie kontaktowe; **komórki Merkla (~1%, warstwa podstawna)** — **mechanoreceptory SA-I** (dyski Merkla, włókna Aβ — ucisk i statyczne dotyky, najliczniejsze w opuszkach palców, wargach). Klinicznie: **carcinoma Merkla** (wirus MCPyV, agresywny); **LCH** (histiocytoza komórek Langerhansa); **czerniak (melanoma)** — z melanocytów; **SCC** — z keratynocytów.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-222', 'single_choice', true),

-- Q223 | HIST-16-010 | Skóra | Cykl włosa — fazy anagen, katagen, telogen
('HIST-16-010', 'HIST-16',
 'Krótki okres zahamowania wzrostu i regresji cebulki włosowej to:',
 '[{"id":"a","text":"Katagen"},{"id":"b","text":"Anagen"},{"id":"c","text":"Telogen"},{"id":"d","text":"Mitogen"},{"id":"e","text":"Malogen"}]'::jsonb,
 'a',
 $E$**Cykl włosa** ma 3 fazy: **(1) anagen** (wzrost, **2-7 lat** dla głowy, **80-90% włosów**) — aktywna mitoza komórek macierzy cebulki, wzrost ~1 cm/miesiąc; **(2) katagen** (przejściowa, **~2-3 tygodnie, 1-3% włosów**) — **regresja cebulki**, zahamowanie podziałów, **apoptoza** dolnej części mieszka, brodawka skórna oddziela się, cebulka przesuwa się ku górze; **(3) telogen** (spoczynek, **~3 miesiące, 10-15% włosów**) — włos jako "kolba" (club hair), wypada gdy nowy anagen go wypycha. Mnemonik: **"Anagen Aktywny, Katagen Krótki regres, Telogen Trwa spoczynek"**. Klinicznie: **łysienie androgenowe** — skrócenie fazy anagen + miniaturyzacja mieszków (DHT-zależne, leczenie finasterydem/minoksydilem); **telogen effluvium** — masowe wypadanie 2-3 miesiące po stresie/porodzie/chemii; **alopecia areata** — autoimmunologiczne, T-zależne.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-223', 'single_choice', true),

-- Q224 | HIST-17-008 | Układ moczowy | Aparat przykłębuszkowy (JGA) — plamka gęsta + komórki JG
('HIST-17-008', 'HIST-17',
 'Wskaż zdanie prawdziwe dotyczące aparatu przykłębuszkowego:',
 '[{"id":"a","text":"Niskie komórki nabłonkowe plamki gęstej oraz sąsiadujące z nimi wyspecjalizowane komórki mięśniowe gładkie w ścianie tętniczki doprowadzającej zwane komórkami przykłębuszkowymi, które wydzielają reninę, tworzą aparat przykłębuszkowy"},{"id":"b","text":"Niskie komórki nabłonkowe plamki gęstej oraz komórki mięśniowe gładkie w ścianie tętniczki doprowadzającej zwane komórkami przykłębuszkowymi, które wydzielają angiotensynę, tworzą aparat przykłębuszkowy"},{"id":"c","text":"Wysokie komórki nabłonkowe plamki gęstej oraz wyspecjalizowane komórki mięśniowe gładkie w ścianie tętniczki doprowadzającej zwane komórkami przykłębuszkowymi, które wydzielają reninę, tworzą aparat przykłębuszkowy"},{"id":"d","text":"Wysokie komórki nabłonkowe plamki jasnej oraz wyspecjalizowane komórki mięśniowe prążkowane w ścianie tętniczki odprowadzającej zwane komórkami przykłębuszkowymi, które wydzielają reninę"},{"id":"e","text":"Wysokie komórki nabłonkowe plamki gęstej oraz komórki mięśniowe gładkie w ścianie tętniczki odprowadzającej, które wydzielają angiotensynogen, tworzą aparat przykłębuszkowy"}]'::jsonb,
 'c',
 $E$**Aparat przykłębuszkowy (JGA)** na **biegunie naczyniowym** kłębuszka. Trzy elementy: **(1) plamka gęsta (macula densa)** — **WYSOKIE, wąskie komórki nabłonkowe** cewki dystalnej (gęsto upakowane jądra); **chemoreceptor NaCl** (sensor TGF); **(2) Komórki JG (ziarniste)** — zmodyfikowane **komórki mięśniówki gładkiej tętniczki DOPROWADZAJĄCEJ**, zawierają **ziarna z reniną**; wydzielają **reninę** przy: spadku NaCl (sygnał z plamki gęstej), spadku RR (baroreceptor), stymulacji β1; **(3) Komórki Lacis** — między plamką a tętniczkami. **Renina** → tnie **angiotensynogen** → ANG I → **ACE** (płuca) → **ANG II** → wazokonstrykcja + aldosteron. Klinicznie: **inhibitory ACE** (ramipril) i **ARB** (losartan) → nadciśnienie, niewydolność serca, nefroprotekcja; **zwężenie tętnicy nerkowej** → wtórny hiperaldosteronizm.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-224', 'single_choice', true),

-- Q225 | HIST-14-038 | Układ pokarmowy | Nabłonek jelita krętego
('HIST-14-038', 'HIST-14',
 'Błonę śluzową jelita krętego wyściela:',
 '[{"id":"a","text":"Nabłonek dwuwarstwowy walcowaty"},{"id":"b","text":"Nabłonek jednowarstwowy walcowaty"},{"id":"c","text":"Nabłonek jednowarstwowy płaski"},{"id":"d","text":"Nabłonek jednowarstwowy sześcienny"},{"id":"e","text":"Nabłonek dwuwarstwowy sześcienny"}]'::jsonb,
 'b',
 $E$**Jelito kręte (ileum)** — jak całe jelito cienkie — wyścielone **nabłonkiem jednowarstwowym walcowatym z rąbkiem szczoteczkowym**. Cechy charakterystyczne ileum: **najkrótsze kosmki** (palczaste, krótsze niż w czczem), **liczne komórki kubkowe**, **liczne kępki Peyera** w blaszce właściwej + podśluzówce z **komórkami M** w **FAE**. Końcowe ~50-100 cm: **wchłanianie IF-B12** (receptor kubilina-amnionles) + **reabsorpcja kwasów żółciowych** (~95% recyrkulacji EHC). Klinicznie: resekcja ileum (choroba Crohna) → **niedobór B12** (anemia megaloblastyczna) + **zaburzenia wchłaniania tłuszczów** (utrata kwasów żółciowych) + **biegunka chologenna** (kwasy żółciowe drażnią okrężnicę, leczenie cholestyraminą); **Salmonella typhi** — wnika przez komórki M kępek Peyera (dur brzuszny).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-225', 'single_choice', true),

-- Q226 | HIST-11-008 | Układ krążenia | Sinusoidy — szpik, wątroba, śledziona
('HIST-11-008', 'HIST-11',
 'Naczynia włosowate zatokowe (sinusoidy) występują w:',
 '[{"id":"a","text":"Szpiku kostnym"},{"id":"b","text":"Wątrobie"},{"id":"c","text":"Śledzionie"},{"id":"d","text":"A, B, C"},{"id":"e","text":"Brak prawidłowej odpowiedzi"}]'::jsonb,
 'd',
 $E$**Sinusoidy (capillaries sinusoidei, zatokowe)** — specjalny typ naczyń włosowatych: **szerokie światło** (10-30 µm vs 5-10 µm klasycznych), **nieciągły śródbłonek** z dużymi przerwami (50-200 nm — pozwalają na przejście komórek krwi), **nieciągła błona podstawna** (lub jej brak). Lokalizacja: **wątroba** (między beleczkami hepatocytów, z makrofagami Kupffera w świetle, otoczone **przestrzenią Dissego** z komórkami Ito; śródbłonek ma też **fenestracje** w sitokowatych plakach), **śledziona** (zatoki żylne czerwonej miazgi z **deskowym śródbłonkiem** — przerwy pozwalają na filtrację erytrocytów), **szpik kostny** (zatoki szpikowe — miejsce uwalniania dojrzałych komórek krwi). Mnemonik: **"Wątroba, Śledziona, Szpik — WSZ — szerokie naczynia"**. Klinicznie: **angiosarcoma wątroby** (śródbłonek sinusoidów, związany z tlenkiem toru, chlorkiem winylu); w **mielofibrozie** zatoki szpiku zastąpione tkanką włóknistą → hemopoeza pozaszpikowa.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-226', 'single_choice', true),

-- Q227 | HIST-15-019 | Układ oddechowy | Surfaktant — pneumocyty II [powtórka ID 169]
('HIST-15-019', 'HIST-15',
 'Surfaktant płucny produkowany jest przez:',
 '[{"id":"a","text":"Makrofagi płucne"},{"id":"b","text":"Pneumocyty typu I"},{"id":"c","text":"Pneumocyty typu II"},{"id":"d","text":"Pneumocyty typu III"},{"id":"e","text":"Komórki Kulczyckiego"}]'::jsonb,
 'c',
 $E$**Pneumocyty typu II (komórki ziarniste)** — sześcienne komórki w narożnikach pęcherzyków, ~60% liczby ale ~5% powierzchni. Cytoplazma: liczne mitochondria, dobrze rozwinięty RER i Golgi, charakterystyczne **ciałka blaszkowate (lamellar bodies)** — magazyny **surfaktantu**. Skład surfaktantu: **fosfolipidy ~85%** (głównie **DPPC**, fosfatydylocholina, fosfatydyloglicerol) + **białka SP**: **SP-A i SP-D** (hydrofilne kolektyny — immunomodulacja, opsoniny; rozpoznają PAMPs), **SP-B i SP-C** (hydrofobowe — niezbędne do aktywności powierzchniowej) + **cholesterol ~5%**. Wydzielanie egzocytozą; recykling — wychwytywany ponownie przez pneumocyty II (~90%). Pneumocyty II to też **komórki macierzyste** (różnicują w typ I po uszkodzeniu). Klinicznie: **RDS noworodków** — niedobór (<35 tydz.), leczenie surfaktantem egzogennym; **deksametazon** 24-48h przed porodem przedwczesnym indukuje surfaktant; **alveolar proteinosis** — defekt GM-CSF → akumulacja surfaktantu.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-227', 'single_choice', true),

-- Q228 | HIST-13-012 | Układ odpornościowy | Czerwona miazga śledziony — recykling erytrocytów [powtórka ID 91]
('HIST-13-012', 'HIST-13',
 'Filtruje krew i usuwa uszkodzone erytrocyty, biorąc udział w recyrkulacji żelaza z hemoglobiny:',
 '[{"id":"a","text":"Miazga biała śledziony"},{"id":"b","text":"Miazga czerwona śledziony"},{"id":"c","text":"Kora węzła chłonnego"},{"id":"d","text":"Rdzeń węzła chłonnego"},{"id":"e","text":"Grasica"}]'::jsonb,
 'b',
 $E$**Miazga czerwona (pulpa rubra)** (~75% objętości śledziony) — **sznury Billrotha** (sieć retikulinowa z makrofagami, plazmocytami, limfocytami) i **zatoki żylne** z **deskowym śródbłonkiem** (szczeliny ~3 µm). Funkcje: **(1) filtracja krwi** w **otwartym krążeniu** (krew do sznurów → wnika do zatok przez szczeliny); **(2) niszczenie starych erytrocytów** (po ~120 dniach — sztywne, nie przechodzą przez szczeliny → **fagocytoza przez makrofagi**); **(3) recykling Fe** — hem rozkładany: bilirubina (do wątroby) + żelazo (ferrytyna → transferyna → nowe erytroblasty); **(4) magazyn płytek** (~1/3 puli). **Miazga biała** = funkcja immunologiczna (PALS, grudki chłonne). Klinicznie: splenomegalia (hemolizy, białaczki, malaria, leiszmanioza, zastoinowa — marskość wątroby); hipersplenizm → cytopenia.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-228', 'single_choice', true),

-- Q229 | HIST-14-039 | Układ pokarmowy | Komórki Ito — charakterystyczne dla wątroby [powtórka ID 156]
('HIST-14-039', 'HIST-14',
 'Komórki Ito są charakterystyczne dla struktury:',
 '[{"id":"a","text":"Trzustki"},{"id":"b","text":"Wątroby"},{"id":"c","text":"Śledziony"},{"id":"d","text":"Węzła chłonnego"},{"id":"e","text":"A, B"}]'::jsonb,
 'b',
 $E$**Komórki Ito (gwiaździste, lipocyty wątrobowe, HSC)** — **charakterystyczne wyłącznie dla wątroby**. Lokalizacja: **przestrzeń Dissego** (perisinusoidalna, między hepatocytami a śródbłonkiem zatok). Kształt gwiaździsty z wypustkami obejmującymi zatoki. Ultrastruktura: **krople lipidowe z estrami retinylu** — magazyn **witaminy A** (~80% zasobów organizmu). Fizjologicznie: magazyn witamin A, D, E, K + małe ilości włókien retikulinowych. **Po uszkodzeniu hepatocytów** (alkohol, HCV, HBV, NASH, TGF-β, PDGF, leptyna) → **aktywacja do miofibroblastów**: tracą krople witaminy A, eksprymują **α-SMA**, produkują **kolagen I i III** → **włóknienie wątroby → marskość**. Klinicznie: **HSC kluczowa komórka w patogenezie marskości** niezależnie od przyczyny; cel terapii antyfibrotycznych (inhibitory TGF-β, LOXL2).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-229', 'single_choice', true),

-- Q230 | HIST-14-040 | Układ pokarmowy | Nabłonek kosmków dwunastnicy
('HIST-14-040', 'HIST-14',
 'Kosmki błony śluzowej dwunastnicy pokrywa:',
 '[{"id":"a","text":"Nabłonek dwuwarstwowy walcowaty"},{"id":"b","text":"Nabłonek jednowarstwowy walcowaty"},{"id":"c","text":"Nabłonek jednowarstwowy płaski"},{"id":"d","text":"Nabłonek jednowarstwowy sześcienny"},{"id":"e","text":"Nabłonek dwuwarstwowy sześcienny"}]'::jsonb,
 'b',
 $E$**Kosmki dwunastnicze** (jak w całym jelicie cienkim) pokryte **nabłonkiem jednowarstwowym walcowatym z rąbkiem szczoteczkowym**. Kosmki **dwunastnicze**: liściaste/szerokie, krótsze niż w jelicie czczem (najdłuższe palczaste — w czczem). Skład komórkowy: **enterocyty** (>90% — wchłanianie; opuszka: żelazo, Ca²⁺, kwas foliowy, glukoza), **komórki kubkowe** (śluz), **Panetha** (dno krypt), **komórki enteroendokrynne DNES**: **komórki S** (sekretyna → wodorowęglany trzustki), **komórki I** (CCK → skurcz pęcherzyka, enzymy trzustkowe), **komórki K** (GIP → inkretyna). Cecha patognomiczna dwunastnicy: **gruczoły Brunnera w podśluzówce** (śluz alkaliczny, EGF). Klinicznie: **wrzód dwunastnicy** (opuszka, H. pylori) — ból nocny, ulga po posiłku; zanik kosmków w **celiakii** — biopsja z dwunastnicy, niedobór transg.-2 IgA.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-230', 'single_choice', true),

-- Q231 | HIST-04-003 | Tkanka nabłonkowa | Stereocilia — modyfikowane mikrokosmki
('HIST-04-003', 'HIST-04',
 'Stereocilia (stereowłoski):',
 '[{"id":"a","text":"Przypominają mikrokosmki"},{"id":"b","text":"Posiadają rzędy mikrofilamentów wraz z białkami towarzyszącymi miozynie"},{"id":"c","text":"Mają podobną średnicę oraz połączenia z siateczką graniczną komórki jak rzęski"},{"id":"d","text":"A, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'a',
 $E$**Stereocilia** to **wydłużone, zmodyfikowane mikrokosmki** — pomimo nazwy, **NIE są rzęskami (cilia)**: bez mikrotubul ani aksonemy 9+2, są **nieruchome**, **oparte na rdzeniu aktynowym** (jak mikrokosmki; do **25 µm w najądrzu**, **5-8 µm w komórkach włoskowatych ucha**). Białka strukturalne: **F-aktyna** (krzyżowo połączona fimbryną, espiną), miozyny niekonwencjonalne (myoVIIa, myoIc) jako motory transportujące wewnątrz stereociliów (NIE kurczliwe jak miozyna II). Funkcja: **w najądrzu** — zwiększają powierzchnię chłonną (reabsorpcja wody, wydzielanie czynników dojrzewania plemników); **w uchu wewnętrznym** — **mechanotransdukcja** (kanały TMC1/2 → depolaryzacja komórki włoskowatej). Pęczki: **3 rzędy o stopniowanej wysokości** połączone **tip-link** (kadheryny CDH23, PCDH15). Klinicznie: mutacje tip-link białek → **zespół Ushera** (wrodzona głuchota + barwnikowe zwyrodnienie siatkówki); aminoglikozydy → uszkodzenie komórek włoskowatych.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-231', 'single_choice', true),

-- Q232 | HIST-05-003 | Tkanka łączna | Peptydazy prokolagenowe — zewnątrzkomórkowe
('HIST-05-003', 'HIST-05',
 'Peptydazy prokolagenowe (prokolagenazy N- i C-) to enzymy:',
 '[{"id":"a","text":"Obecne w fibrocytach"},{"id":"b","text":"Obecne w plazmocytach"},{"id":"c","text":"Zewnątrzkomórkowe"},{"id":"d","text":"Biorące udział w powstawaniu włókien sprężystych"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'c',
 $E$Synteza kolagenu przebiega etapami **wewnątrz- i zewnątrzkomórkowymi**. **Wewnątrz fibroblasta**: translacja w RER → **preprokolagen** → odcięcie sygnału → **prokolagen α** (hydroksylacja prolylo- i lizylohydroksylazy — wymaga **witaminy C**; glikozylacja) → **potrójna helisa prokolagenu** z **propeptydami N- i C-końcowymi** → wydzielenie. **Zewnątrz**: **prokolagenazy N- i C-** (peptydazy prokolagenowe = **ADAMTS-2, BMP-1**) **odcinają propeptydy** → **tropokolagen** → spontaniczna polimeryzacja w **fibryle** (wiązania krzyżowe przez **lizylooksydazę**, wymaga Cu²⁺, wit. C) → **włókna kolagenowe**. **Włókna sprężyste** = z **elastyny** (NIE kolagenu) — sieciowane lizylooksydazą na **desmozyny/izodesmozyny** + mikrofibryle fibryliny. Klinicznie: **zespół Ehlersa-Danlosa typ VII (dermatosparaksja)** — mutacje ADAMTS-2 → wadliwe fibryle; **szkorbut** (niedobór wit. C) → wadliwy kolagen → krwawienia dziąseł, słabe gojenie.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-232', 'single_choice', true),

-- Q233 | HIST-18-027 | Gruczoły wewnątrzwydzielnicze | TRH — produkcja w podwzgórzu
('HIST-18-027', 'HIST-18',
 'Hormon uwalniający tyreotropinę (TRH) jest produkowany przez:',
 '[{"id":"a","text":"Przysadkę mózgową"},{"id":"b","text":"Podwzgórze"},{"id":"c","text":"Szyszynkę"},{"id":"d","text":"Tarczycę"},{"id":"e","text":"A, D"}]'::jsonb,
 'b',
 $E$**TRH (thyrotropin-releasing hormone, tyreoliberyna)** to **tripeptyd** (pyroGlu-His-Pro-NH2) produkowany przez **neurony jądra przykomorowego (PVN) podwzgórza** → wydzielany do **pierwszej sieci kapilarnej układu wrotnego przysadki** w **wyniosłości pośrodkowej** → przez **żyły wrotne długie** → wiąże TRHR na **tyreotropach** → uwalnianie **TSH** (i też **PRL** — TRH stymuluje laktotropy). Oś podwzgórze-przysadka-tarczyca regulowana **ujemnym sprzężeniem zwrotnym** od T3/T4 (głównie na poziomie przysadki). Inne liberyny: **CRH** (→ACTH), **GHRH** (→GH), **GnRH** (→LH, FSH); statyny: **somatostatyna** (↓GH), **dopamina** (↓PRL). Klinicznie: **TRH-test** — diagnostyka różnicowa hipotyreozy pierwotnej (TSH ↑↑ po TRH) vs centralnej (słaba odpowiedź); rzadkie nowotwory podwzgórza produkujące TRH → wtórna nadczynność tarczycy.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-233', 'single_choice', true),

-- Q234 | HIST-18-028 | Gruczoły wewnątrzwydzielnicze | Wyspy Langerhansa — brak somatotropiny [powtórka ID 174]
('HIST-18-028', 'HIST-18',
 'Komórki wysp Langerhansa NIE wydzielają:',
 '[{"id":"a","text":"Insuliny"},{"id":"b","text":"Somatostatyny"},{"id":"c","text":"Somatotropiny (GH)"},{"id":"d","text":"Glukagonu"},{"id":"e","text":"A, D"}]'::jsonb,
 'c',
 $E$**Wyspy Langerhansa** trzustki zawierają: **β (~70%, centrum) → insulina + amylina (IAPP)**; **α (~20%, obwód) → glukagon**; **δ (~5-10%) → somatostatyna** (parakrynnie hamuje insulinę, glukagon); **PP/F (~1-2%) → polipeptyd trzustkowy**; **ε (rzadko) → grelina**. Wszystkie hormony **peptydowe**. **Somatotropina (GH)** to hormon **przysadki gruczołowej** — produkowany przez **somatotropy** (~50% komórek przedniego płata); regulacja: GHRH (+) i somatostatyna podwzgórzowa (-). Działanie GH: pośrednio przez **IGF-1** (wątroba) — wzrost kości, mięśni; bezpośrednio: lipoliza, hiperglikemia, insulinooporność. Klinicznie: cukrzyca typu 1 (autoimmunologiczne niszczenie β); **insulinoma** (z β) → triada Whipple; **glukagonoma** (α) → cukrzyca + rumień nekrolityczny; **somatostatinoma** (δ) → cukrzyca, kamica, biegunka.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-234', 'single_choice', true),

-- Q235 | HIST-18-029 | Gruczoły wewnątrzwydzielnicze | Glikokortykoidy — metabolizm + immunosupresja
('HIST-18-029', 'HIST-18',
 'Wpływają na metabolizm węglowodanów i tłumią aktywność komórek immunologicznych:',
 '[{"id":"a","text":"Glikokortykoidy"},{"id":"b","text":"Mineralokortykoidy"},{"id":"c","text":"Słabe androgeny"},{"id":"d","text":"Somatotropina"},{"id":"e","text":"C, D"}]'::jsonb,
 'a',
 $E$**Glikokortykoidy** (głównie **kortyzol** z **warstwy pasmowatej**) mają wielokierunkowe działanie: **(1) metabolizm węglowodanów**: ↑glukoneogeneza wątrobowa, ↑rozkład glikogenu, ↓wychwyt glukozy przez tkanki (insulinooporność) → hiperglikemia; **(2) białka**: katabolizm mięśni → atrofia; **(3) tłuszcze**: lipoliza kończyn + lipogeneza centralna → redystrybucja; **(4) IMMUNOSUPRESJA**: hamowanie IL-1, IL-2, TNF; indukcja apoptozy limfocytów T (zwłaszcza CD4+); ↓eozynofile i limfocyty, ↑neutrofile (demarginacja); **(5) działanie przeciwzapalne**: indukcja **lipokortyny** → inhibicja **PLA2** → spadek prostaglandyn i leukotrienów; **(6) inne**: utrzymanie ciśnienia (permisywne dla katecholamin), ↑osteoporoza, surfaktant u płodu. **Mineralokortykoidy** → tylko gospodarka Na⁺/K⁺. Klinicznie: terapia sterydami → choroby autoimmunologiczne, alergie, transplantacje; skutki uboczne: cukrzyca, osteoporoza, infekcje, Cushing jatrogenny.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-235', 'single_choice', true),

-- Q236 | HIST-17-009 | Układ moczowy | Pętla Henlego — bierna reabsorpcja w ramieniu cienkim
('HIST-17-009', 'HIST-17',
 'Bierna reabsorpcja jonów sodu i chloru to fizjologiczna rola:',
 '[{"id":"a","text":"Części grubej ramienia wstępującego pętli Henlego"},{"id":"b","text":"Części cienkiej ramion pętli Henlego (ramię wstępujące cienkie)"},{"id":"c","text":"Komórek głównych kanalików zbiorczych"},{"id":"d","text":"Komórek wstawkowych kanalików dalszych"},{"id":"e","text":"B, D"}]'::jsonb,
 'b',
 $E$**Pętla Henlego** w wytwarzaniu **gradientu osmolarnego** rdzenia nerki. Składowe: **ramię zstępujące cienkie** (nabłonek płaski, **przepuszczalne dla wody, nieprzepuszczalne dla soli** → woda wypływa, mocz zagęszcza się); **ramię wstępujące cienkie** (nabłonek płaski, **nieprzepuszczalne dla wody, ale Na⁺ i Cl⁻ biernie wypływają** wzdłuż gradientu wytworzonego przez ramię grube); **ramię wstępujące grube** (nabłonek sześcienny, **aktywna reabsorpcja Na⁺-K⁺-2Cl⁻** przez kotransporter NKCC2 — **cel diuretyków pętlowych: furosemid**; mocz staje się hipotoniczny). **Komórki główne** kanalików zbiorczych: ENaC + AQP2 (Na⁺ + woda, aldosteron + ADH); **komórki wstawkowe** A: H⁺-ATPaza (kwasowo-zasadowa). Klinicznie: **furosemid, torasemid** — inhibicja NKCC2 → silna diureza, utrata K⁺, Mg²⁺, Ca²⁺; **tiazydy** — kanalik dystalny (NCC); **spironolakton** — oszczędzający K⁺.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-236', 'single_choice', true),

-- Q237 | HIST-16-011 | Skóra | Gruczoły łojowe — wydzielanie holokrynowe
('HIST-16-011', 'HIST-16',
 'Gruczołem holokrynowym jest:',
 '[{"id":"a","text":"Gruczoł mlekowy"},{"id":"b","text":"Gruczoły Cowpera"},{"id":"c","text":"Gruczoł łojowy"},{"id":"d","text":"Gruczoły potowe"},{"id":"e","text":"A, B"}]'::jsonb,
 'c',
 $E$Trzy typy wydzielania: **(1) merokrynowe (ekrynowe)** — egzocytoza, komórka nienaruszona (ślinianki, trzustka, gruczoły potowe ekrynowe, **gruczoły Cowpera**); **(2) apokrynowe** — odpączkowanie szczytu cytoplazmy (**gruczoł mlekowy** — składnik tłuszczowy; **gruczoły potowe apokrynowe** pachowo-pachwinowe; gruczoły gruczołu krokowego); **(3) holokrynowe** — komórka gromadzi produkt, **ulega degeneracji/apoptozie i całkowicie staje się wydzieliną** (zastępowana przez nowe z warstwy podstawnej). Klasyczne przykłady: **gruczoły łojowe** (sebocyty produkują **łój — sebum**: trójglicerydy, woski, skwalen), **gruczoły tarczkowe Meiboma** powiek. Mnemonik: **"holo = whole (cała) komórka"**. Klinicznie: **trądzik (acne vulgaris)** — nadprodukcja łoju (androgeny) + hiperkeratoza ujścia → zaczopowanie → **Cutibacterium acnes** → zapalenie; leczenie: retinoidy (izotretynoina — zmniejsza gruczoły łojowe), antybiotyki, antyandrogeny.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-237', 'single_choice', true),

-- Q238 | HIST-12-015 | Krew i hemopoeza | Eozynofilia w pasożytozach
('HIST-12-015', 'HIST-12',
 'Podczas zakażenia pasożytniczego we krwi wzrasta ilość:',
 '[{"id":"a","text":"Granulocytów kwasochłonnych (eozynofilów)"},{"id":"b","text":"Megakarioblastów"},{"id":"c","text":"Erytrocytów"},{"id":"d","text":"Komórek NK"},{"id":"e","text":"Neutrofili"}]'::jsonb,
 'a',
 $E$**Eozynofile** są kluczowymi komórkami **obrony przeciwpasożytniczej** — szczególnie wobec **helmintów** (Schistosoma, Strongyloides, Trichinella, Ascaris, Ankylostoma). Mechanizm: opsonizacja pasożyta IgE lub IgG → eozynofile wiążą Fc → **degranulacja**: **MBP (major basic protein)** — toksyczna dla naskórka pasożyta, **ECP, EDN, EPX, EPO**. Również efektory **alergii** (astma, atopowe ZS, EGPA — Churg-Strauss). Norma: 1-4% leukocytów (~100-400/µl); **eozynofilia** = >500/µl. Mnemonik: **"robaki nie pierwotniaki"** dla eozynofilii (pierwotniaki, np. malaria NIE dają eozynofilii). Klinicznie: hipereozynofilia >1500/µl przez >6 mies. → **zespół hipereozynofilowy (HES)**, uszkodzenie serca, płuc, nerwów; **mepolizumab** (anty-IL-5) — leczenie ciężkiej astmy eozynofilowej i EGPA.$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-238', 'single_choice', true),

-- Q239 | HIST-15-020 | Układ oddechowy | Oskrzeliki końcowe — nabłonek sześcienny
('HIST-15-020', 'HIST-15',
 'Nabłonek jednowarstwowy sześcienny występuje w:',
 '[{"id":"a","text":"Oskrzelikach końcowych"},{"id":"b","text":"Oskrzelach płatowych"},{"id":"c","text":"Oskrzelach segmentowych"},{"id":"d","text":"B, C"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'a',
 $E$Drzewo oskrzelowe zmienia się z kalibrem: **tchawica + oskrzela duże** → wielorzędowy walcowaty migawkowy; **oskrzela mniejsze** → wielorzędowy/jednowarstwowy walcowaty migawkowy; **oskrzeliki przewodzące** → jednowarstwowy walcowaty/sześcienny z **komórkami Clary**; **oskrzeliki końcowe (bronchioli terminales)** — ostatni odcinek przewodzący: **jednowarstwowy SZEŚCIENNY MIGAWKOWY z komórkami Clary** (bez kubkowych, bez chrząstki, bez gruczołów, z grubą warstwą mięśni gładkich); **oskrzeliki oddechowe** → sześcienny z pęcherzykami w ścianie; **pęcherzyki** → płaski (pneumocyty I) + sześcienny (II). **Komórki Clary/klubkowate (club cells)** — niemigawkowe, wydzielają **CC16 (uteroglobina)** — białko antyzapalne; metabolizują ksenobiotyki (P450); są **macierzyste** dla regeneracji. Klinicznie: **rozedma centroacinarna** (centrolobularna) w POChP — uszkodzenie oskrzelików oddechowych (palenie); **bronchiolitis obliterans** — po transplantacji płuc (odrzucanie przewlekłe).$E$,
 'LDEK 2024 sesja 2', 'HISLEK-e2024-2-239', 'single_choice', true)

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

UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-04' AND is_active = true) WHERE id = 'HIST-04';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-05' AND is_active = true) WHERE id = 'HIST-05';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-06' AND is_active = true) WHERE id = 'HIST-06';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-07' AND is_active = true) WHERE id = 'HIST-07';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-08' AND is_active = true) WHERE id = 'HIST-08';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-09' AND is_active = true) WHERE id = 'HIST-09';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-10' AND is_active = true) WHERE id = 'HIST-10';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-11' AND is_active = true) WHERE id = 'HIST-11';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-12' AND is_active = true) WHERE id = 'HIST-12';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-13' AND is_active = true) WHERE id = 'HIST-13';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-14' AND is_active = true) WHERE id = 'HIST-14';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-15' AND is_active = true) WHERE id = 'HIST-15';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-16' AND is_active = true) WHERE id = 'HIST-16';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-17' AND is_active = true) WHERE id = 'HIST-17';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-18' AND is_active = true) WHERE id = 'HIST-18';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-19' AND is_active = true) WHERE id = 'HIST-19';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-20' AND is_active = true) WHERE id = 'HIST-20';

-- ============================================================
-- WERYFIKACJA (opcjonalnie)
-- ============================================================

-- SELECT topic_id, COUNT(*) as n FROM questions
-- WHERE id LIKE 'HIST-%' AND is_active = true
-- GROUP BY topic_id ORDER BY topic_id;
