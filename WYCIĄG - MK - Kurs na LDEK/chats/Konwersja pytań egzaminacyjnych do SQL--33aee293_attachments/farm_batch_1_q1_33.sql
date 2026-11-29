-- ============================================================
-- BATCH: e_farm_2025/1  ·  stoma-farmakologia
-- Pytania: 1-33 z egzaminu FARMA SUM 2025 lek-dent I termin
-- Topics dotknięte: FARM-01, 02, 03, 04, 06, 07, 09, 12, 16, 17
-- Author: Claude                Date: 2026-05-19
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
VALUES

-- ====================== FARM-01 (5 pytań) ======================

('farm-01-001', 'FARM-01',
 'W przypadku receptorów o konstytutywnej aktywności ligand, który powoduje przesunięcie stanu równowagi w kierunku stanu nieaktywnego nazywamy:',
 '[
   {"id":"a","text":"częściowym agonistą"},
   {"id":"b","text":"częściowym antagonistą"},
   {"id":"c","text":"ago-antagonistą"},
   {"id":"d","text":"odwrotnym agonistą"},
   {"id":"e","text":"odwrotnym antagonistą"}
 ]'::jsonb,
 'd',
 'Niektóre receptory mają **aktywność konstytutywną** — generują sygnał nawet bez ligandu (np. receptory H1, kannabinoidowe CB1). *Odwrotny agonista* (ang. **inverse agonist**) wiąże się i przesuwa równowagę w stan **nieaktywny** → sygnał spada **poniżej** poziomu spoczynkowego. *Antagonista* neutralny tylko blokuje miejsce wiązania bez zmiany aktywności bazowej.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-01-002', 'FARM-01',
 'Odwrażliwienie obserwowane po krótkim czasie po kilkukrotnym podaniu leku to:',
 '[
   {"id":"a","text":"tolerancja"},
   {"id":"b","text":"anafilaksja"},
   {"id":"c","text":"tachyreakcja"},
   {"id":"d","text":"tachyfilaksja"},
   {"id":"e","text":"idiosynkrazja"}
 ]'::jsonb,
 'd',
 '**Tachyfilaksja** = bardzo szybki spadek odpowiedzi po kolejnych dawkach (minuty–godziny), zwykle przez wyczerpanie zapasów neuroprzekaźnika (np. efedryna → wyczerpanie magazynów noradrenaliny) lub internalizację receptora. *Tolerancja* rozwija się długoterminowo (dni–tygodnie), *idiosynkrazja* to nieprzewidywalna reakcja genetyczna, *anafilaksja* — IgE-zależna nadwrażliwość.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-01-003', 'FARM-01',
 'Do receptorów sprzężonych z białkami G nie zaliczymy:',
 '[
   {"id":"a","text":"Receptorów adrenergicznych"},
   {"id":"b","text":"Receptorów histaminowych"},
   {"id":"c","text":"Receptorów muskarynowych"},
   {"id":"d","text":"Receptorów dopaminowych"},
   {"id":"e","text":"Receptorów nikotynowych"}
 ]'::jsonb,
 'e',
 'Receptor **nikotynowy** (nAChR) to **kanał jonowy bramkowany ligandem** (jonotropowy) — po związaniu ACh natychmiast wpływają jony Na+/K+, depolaryzacja w milisekundach. *Muskarynowy*, *adrenergiczny*, *histaminowy* i *dopaminowy* to klasyczne **GPCR** (białka G → wtórne przekaźniki cAMP, IP3, DAG, działanie wolniejsze ale dłuższe). Reguła pamięciowa: **szybko = jonotropowy, wolno i długo = metabotropowy**.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-01-004', 'FARM-01',
 'Do czynników mających wpływ na dystrybucję leku nie zaliczymy:',
 '[
   {"id":"a","text":"Stopnia ukrwienia tkanek i narządów"},
   {"id":"b","text":"Wielkości cząsteczki leku"},
   {"id":"c","text":"Stopnia wiązania leku substancji terapeutycznej z białkami osocza"},
   {"id":"d","text":"Rozpuszczalności leku"},
   {"id":"e","text":"Wszystkie wymienione czynniki mogą mieć wpływ na dystrybucję leku"}
 ]'::jsonb,
 'e',
 'Dystrybucja leku zależy od **kilku czynników jednocześnie**: ukrwienia narządu (szybciej do mózgu/wątroby/nerek, wolniej do mięśni i tłuszczu), rozmiaru i lipofilności cząsteczki (małe lipofilne łatwo przez błony), oraz wiązania z białkami osocza (albumina trzyma lek w krwi — tylko frakcja wolna działa). Wszystkie wymienione → odp. **E**.',
 'Dystrybucja i wiązanie z białkami',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-01-005', 'FARM-01',
 'Prawdą jest, że dyfuzja ułatwiona:',
 '[
   {"id":"a","text":"Zachodzi zgodnie z gradientem stężeń, nie wymaga specyficznego układu transportującego substancję leczniczą, a także nie wymaga nakładu energii"},
   {"id":"b","text":"Zachodzi wbrew gradientowi stężeń, może być hamowana przez związki o zbliżonej strukturze chemicznej"},
   {"id":"c","text":"Zachodzi zgodnie z gradientem stężeń, wymaga działania inhibitorów ATP-azy"},
   {"id":"d","text":"Zachodzi zgodnie z gradientem stężeń, lecz nie wymaga nakładu energii"},
   {"id":"e","text":"Brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'c',
 '**Uwaga — pytanie merytorycznie wątpliwe.** Klucz wskazuje C, ale opis *„wymaga inhibitorów ATPazy"* jest niezgodny z definicją dyfuzji ułatwionej. Faktycznie dyfuzja ułatwiona przebiega **zgodnie z gradientem stężeń**, **wymaga białek transportowych** (selektywność → można hamować analogami strukturalnymi) i **nie wymaga ATP**. Najbliżej prawdy z dostępnych opcji byłaby D, ale na egzaminie zaznacz C — taka jest oficjalna odpowiedź.',
 'Farmakokinetyka — wchłanianie',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-02 (5 pytań) ======================

('farm-02-001', 'FARM-02',
 'W leczeniu migreny zastosujesz: 1. sumatryptan 2. przeciwciało przeciw peptydowi CGRP 3. przeciwciało przeciw IL-6 4. ubrogepant 5. sakubitryl. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"1, 2, 3, 4"},
   {"id":"c","text":"tylko 2"},
   {"id":"d","text":"1, 3, 4, 5"},
   {"id":"e","text":"1, 2, 3, 4, 5"}
 ]'::jsonb,
 'a',
 'Trzy współczesne strategie w migrenie: **tryptany** (agoniści 5-HT1B/D — *sumatryptan*, *zolmitryptan*), **gepanty** = antagoniści receptora CGRP (*ubrogepant*, *rimegepant*) i **anty-CGRP** mAb (*erenumab*, *fremanezumab*, *galkanezumab*, *eptinezumab*) — profilaktyka. *Sakubitryl* to inhibitor neprylizyny w HF; *anty-IL6* (tocilizumab) — RZS i olbrzymiokomórkowe zapalenie tętnic. Stąd 1+2+4.',
 'Serotonina i tryptany',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-02-002', 'FARM-02',
 'Do leków przeciwhistaminowych I generacji nie zaliczamy:',
 '[
   {"id":"a","text":"Hydroksyzyny"},
   {"id":"b","text":"Dimenhydrynatu"},
   {"id":"c","text":"Ketotyfenu"},
   {"id":"d","text":"Feksofenadyny"},
   {"id":"e","text":"Prometazyny"}
 ]'::jsonb,
 'd',
 'Podział antyhistaminików H1: **I generacja** (hydroksyzyna, dimenhydrynat, prometazyna, klemastyna, difenhydramina, ketotyfen) — *przechodzą barierę krew-mózg* → sedacja + działanie cholinolityczne (suchość w ustach!). **II generacja** (feksofenadyna, loratadyna, cetyryzyna, desloratadyna, bilastyna) — *nie przechodzą BBB* → bez sedacji, bezpieczne dla kierowców. **Feksofenadyna = II generacja**.',
 'Histamina i leki przeciwhistaminowe',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-02-003', 'FARM-02',
 'Do agonistów receptora 5-HT1 zaliczamy:',
 '[
   {"id":"a","text":"Flibanserynę"},
   {"id":"b","text":"Difenhydraminę"},
   {"id":"c","text":"Metoklopramid"},
   {"id":"d","text":"Ondansetron"},
   {"id":"e","text":"Cyzapryd"}
 ]'::jsonb,
 'a',
 '*Flibanseryna* (lek na HSDD — *hypoactive sexual desire disorder* u kobiet) — **agonista 5-HT1A** + antagonista 5-HT2A. *Difenhydramina* = H1-bloker, *metoklopramid i cyzapryd* = prokinetyki (5-HT4 agoniści + D2 antagoniści), *ondansetron* = antagonista **5-HT3** (przeciwwymiotny). Innym znanym agonistą 5-HT1 (B/D) jest sumatryptan w migrenie.',
 'Serotonina i tryptany',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-02-004', 'FARM-02',
 'Eikozanoidem stosowanym do utrzymania drożności przewodu tętniczego Botalla po porodzie jest:',
 '[
   {"id":"a","text":"Dinoproston"},
   {"id":"b","text":"Mizoprostol"},
   {"id":"c","text":"Selekspag"},
   {"id":"d","text":"Alprostadyl"},
   {"id":"e","text":"Metamizol"}
 ]'::jsonb,
 'd',
 '**Alprostadyl** = syntetyczna *prostaglandyna E1* — rozkurcza mm. gładkie przewodu tętniczego Botalla → utrzymuje drożność u noworodków z **przewodozależnymi wadami serca** (np. transpozycja wielkich naczyń) do czasu operacji. Drugie wskazanie: zaburzenia wzwodu (iniekcje do ciał jamistych). *Dinoproston* (PGE2) i *mizoprostol* (analog PGE1) — położnictwo (indukcja porodu, poronienie); *selekspag* — agonista IP w PAH.',
 'Prostaglandyny',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-02-005', 'FARM-02',
 'Które z poniższych leków są antagonistami receptora 5-HT3 stosowanymi jako leki przeciwwymiotne?',
 '[
   {"id":"a","text":"Pizotyfen, metysergid, cyproheptadyna"},
   {"id":"b","text":"Ondansetron, granisetron, metoklopramid"},
   {"id":"c","text":"Diazepam, hydroksyzyna, buspiron"},
   {"id":"d","text":"Kwas walproinowy, karbamazepina, ondansetron"},
   {"id":"e","text":"Granisetron, hydroksyzyna, sumatrypan"}
 ]'::jsonb,
 'b',
 '**Setrony** (antagoniści **5-HT3**): *ondansetron*, *granisetron*, *palonosetron*, *tropisetron*, *dolasetron* — przeciwwymiotnie w chemioterapii (CINV) i PONV. *Metoklopramid* podstawowo działa jako antagonista D2 + agonista 5-HT4, ale w **wysokich dawkach** (CINV) hamuje też 5-HT3 — dlatego klucz włącza go do tej grupy. *Pizotyfen/cyproheptadyna* — antagoniści 5-HT2; *sumatryptan* — agonista 5-HT1B/D (migrena).',
 'Setrony (antagoniści 5-HT3)',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-03 (3 pytania) ======================

('farm-03-001', 'FARM-03',
 'Wskaż nieprawidłową odpowiedź dotyczącą kolchicyny:',
 '[
   {"id":"a","text":"jest stosowana w leczeniu reumatoidalnego zapalenia stawów"},
   {"id":"b","text":"jest stosowana w leczeniu dny moczanowej"},
   {"id":"c","text":"jest stosowana w leczeniu zapalenia osierdzia"},
   {"id":"d","text":"najczęstszym działaniem niepożądanym jest biegunka"},
   {"id":"e","text":"do działań niepożądanych zaliczamy uszkodzenie szpiku"}
 ]'::jsonb,
 'a',
 'Kolchicyna **hamuje polimeryzację tubuliny** → blokuje migrację neutrofilów do kryształów moczanu (**dna moczanowa**), używana też w zapaleniu osierdzia (zespół Dresslera, nawrotowe pericarditis) i rodzinnej gorączce śródziemnomorskiej. W **RZS się jej nie stosuje** — tam działają DMARDy (metotreksat, biologiki). Najczęstszy NoP: *biegunka*; rzadziej, ale poważniej — **mielosupresja** i miopatia.',
 'Leki na dnę moczanową',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-002', 'FARM-03',
 'Lesynurad to:',
 '[
   {"id":"a","text":"analog oksydazy moczanowej"},
   {"id":"b","text":"inhibitor transportera moczanów URAT1"},
   {"id":"c","text":"inhibitor oksydazy ksantynowej"},
   {"id":"d","text":"aktywator transportera moczanów URAT1"},
   {"id":"e","text":"aktywator oksydazy ksantynowej"}
 ]'::jsonb,
 'b',
 '**Lesynurad** blokuje transporter **URAT1** w cewce proksymalnej nerki — moczany nie wracają z moczu pierwotnego do krwi → **urikozuria** ↑, urykemia ↓. Stosowany **dołącznie** z inhibitorem oksydazy ksantynowej (allopurynol/febuksostat), nigdy w monoterapii. *Probenecyd* i *benzbromaron* mają ten sam mechanizm. **Allopurynol/febuksostat** to inhibitory **oksydazy ksantynowej** — całkiem inny szlak.',
 'Leki na dnę moczanową',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-003', 'FARM-03',
 'Leki stosowane w leczeniu dny moczanowej to:',
 '[
   {"id":"a","text":"kolchicyna, allopurynol, rasburykaza"},
   {"id":"b","text":"kolchicyna, peglotykaza, sulfasalazyna"},
   {"id":"c","text":"febuksostat, chlorochina, allopurynol"},
   {"id":"d","text":"allopurynol, lesynurad, tocilizumab"},
   {"id":"e","text":"lesynurad, kolchicyna, cyklosporyna"}
 ]'::jsonb,
 'a',
 '**Trzy strategie w dnie moczanowej:** (1) przeciwzapalna w ostrym napadzie — *kolchicyna*, NLPZ, GKS; (2) ↓ syntezy moczanu — *allopurynol*, *febuksostat* (inhibitory oksydazy ksantynowej); (3) ↑ rozpadu moczanu — *rasburykaza* (rekombinowana urikaza), *peglotykaza*. *Sulfasalazyna*, *chlorochina*, *tocilizumab*, *cyklosporyna* to leki RZS — nie dny.',
 'Leki na dnę moczanową',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-04 (4 pytania) ======================

('farm-04-001', 'FARM-04',
 'Lek nieswoiście blokujący receptory α1-adrenergiczne podawany zapobiegawczo i leczniczo w przełomach nadciśnieniowych w przebiegu guza chromochłonnego nadnerczy w okresie okołoperacyjnym to:',
 '[
   {"id":"a","text":"terazosyna"},
   {"id":"b","text":"fentolamina"},
   {"id":"c","text":"urapidyl"},
   {"id":"d","text":"klonidyna"},
   {"id":"e","text":"moksonidyna"}
 ]'::jsonb,
 'b',
 '**Fentolamina** = *nieselektywny* antagonista α1 i α2 — krótki t½, podawana **i.v.** w przełomach guza chromochłonnego (*pheochromocytoma*) i przy wynaczynieniu noradrenaliny czy adrenaliny. *Fenoksybenzamina* też nieselektywna, ale używana **przewlekle przedoperacyjnie** (długi t½, wiązanie kowalencyjne). *Terazosyna*/*doksazosyna* — selektywne α1 (BPH, HTN); *klonidyna*/*moksonidyna* — agoniści α2 ośrodkowych.',
 'α-blokery',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-002', 'FARM-04',
 'Działanie przeciwnadciśnieniowe metyldopy jest związane ze stymulacją ośrodkowych receptorów:',
 '[
   {"id":"a","text":"α₁"},
   {"id":"b","text":"α₂"},
   {"id":"c","text":"β₁"},
   {"id":"d","text":"β₂"},
   {"id":"e","text":"brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'b',
 '**Metyldopa** to prekursor — w neuronach przekształca się w **α-metylo-noradrenalinę**, fałszywy neuroprzekaźnik, który jest agonistą **α2** ośrodkowych w pniu mózgu. Pobudzenie presynaptycznych α2 → ↓ wyrzutu noradrenaliny → ↓ napięcia współczulnego → ↓ RR. **Lek z wyboru w nadciśnieniu w ciąży** (bezpieczna). *Klonidyna* działa identycznie, ale częściej daje rebound po odstawieniu.',
 'Sympatykolityki ośrodkowe',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-003', 'FARM-04',
 'Działaniem niepożądanym antagonistów receptorów muskarynowych nie jest:',
 '[
   {"id":"a","text":"suchość w jamie ustnej"},
   {"id":"b","text":"zaburzenia akomodacji"},
   {"id":"c","text":"bóle głowy"},
   {"id":"d","text":"bradykardia"},
   {"id":"e","text":"retencja moczu"}
 ]'::jsonb,
 'd',
 'Blokada **M2** w sercu znosi działanie nerwu błędnego (parasympatyczne) → **tachykardia**, nigdy bradykardia. Klasyczna *atropina* w bradykardii zatokowej działa właśnie tak. Pozostałe to typowy zespół antycholinergiczny: *suchość w ustach* (M3 ślinianek — istotne stomatologicznie!), *zaburzenia akomodacji* (M3 mięśnia rzęskowego), *retencja moczu* (M3 wypieracza), bóle głowy. Mnemotechniczna reguła angielska: **dry as a bone, hot as a hare, red as a beet, blind as a bat, mad as a hatter**.',
 'Antagoniści muskarynowi',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-004', 'FARM-04',
 'Przeciwwskazaniem do leków cholinomimetycznych nie jest:',
 '[
   {"id":"a","text":"astma oskrzelowa"},
   {"id":"b","text":"jaskra z zamkniętym kątem przesączania"},
   {"id":"c","text":"czynna choroba wrzodowa żołądka"},
   {"id":"d","text":"ciężkie niedociśnienie"},
   {"id":"e","text":"nadczynność tarczycy"}
 ]'::jsonb,
 'b',
 'Cholinomimetyki (np. *pilokarpina*) **zwężają źrenicę** → poszerzają kąt przesączania → są **lekiem leczącym** jaskrę z zamkniętym kątem, więc nie są przeciwwskazaniem. Pozostałe to klasyczne przeciwwskazania: *astma* (skurcz oskrzeli przez M3), *choroba wrzodowa* (↑ wydzielanie HCl przez M1/M3), *bradykardia/hipotensja* (M2), *nadczynność tarczycy* (potencjalizacja efektów krążeniowych).',
 'Parasympatykomimetyki',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-06 (4 pytania) ======================

('farm-06-001', 'FARM-06',
 'Inhibitory anhydrazy węglanowej: 1. obniżają pH osocza 2. zwiększają wydalanie jonów HCO₃⁻ 3. zmniejszają wydalanie jonów Na⁺ 4. zmniejszają wydalanie jonów Mg²⁺. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"2, 4"},
   {"id":"d","text":"1, 3"},
   {"id":"e","text":"1, 2, 3, 4"}
 ]'::jsonb,
 'a',
 '*Acetazolamid* hamuje **anhydrazę węglanową** w cewce proksymalnej → spada reabsorpcja HCO3- → ↑ wydalanie HCO3- (1: alkaliczny mocz, **kwasica metaboliczna** osocza = ↓ pH) + ↑ wydalanie Na+ i wody. Dodatkowo retencja Mg2+ (4: zmniejszone wydalanie). Punkt 3 fałszywy — Na+ wydala się **bardziej**, nie mniej. Stąd 1+2+4.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-06-002', 'FARM-06',
 'Obrzęk mózgu, jaska oraz niewydolność nerek to wskazania do zastosowania:',
 '[
   {"id":"a","text":"mannitolu"},
   {"id":"b","text":"acetazolamidu"},
   {"id":"c","text":"furosemidu"},
   {"id":"d","text":"hydrochlorotiazydu"},
   {"id":"e","text":"amilorydu"}
 ]'::jsonb,
 'a',
 '**Mannitol** — diuretyk osmotyczny i.v., niewchłaniany w cewce → ciągnie za sobą wodę. Wskazania: ↓ ciśnienia śródczaszkowego (**obrzęk mózgu**), ↓ ciśnienia wewnątrzgałkowego (**jaskra**), profilaktyka ostrej martwicy cewek nerkowych (rabdomioliza, nefropatia kontrastowa). **Przeciwwskazany** u pacjentów z istniejącą anurią lub niewydolnością serca (przeładowanie krążenia → obrzęk płuc).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-06-003', 'FARM-06',
 'Lek stosowany pozajelitowo w rzucawce, który działa bezpośrednio na mięśnie gładkie naczyń krwionośnych, wywołując ich rozkurcz to:',
 '[
   {"id":"a","text":"fenoldopam"},
   {"id":"b","text":"hydralazyna"},
   {"id":"c","text":"urapidyl"},
   {"id":"d","text":"nitrogliceryna"},
   {"id":"e","text":"nitroprusydek sodu"}
 ]'::jsonb,
 'b',
 '**Hydralazyna** — bezpośredni *wazodylatator tętniczy* (mechanizm nie do końca poznany, ale chodzi o ↑ NO/cGMP w mm gładkich tętniczek). Lek z wyboru pozajelitowo w **rzucawce ciężarnych** i nadciśnieniu w ciąży (razem z metyldopą i labetalolem). *Fenoldopam* — agonista D1 (kryzy nadciśnieniowe); *nitroprusydek sodu* działa przez NO, ale w ciąży niepreferowany (ryzyko toksyczności cyjankowej dla płodu).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-06-004', 'FARM-06',
 'Do leków przeciwwskazanych w tachyarytmiach i niewydolności serca należy:',
 '[
   {"id":"a","text":"eplerenon"},
   {"id":"b","text":"amlodypina"},
   {"id":"c","text":"rozuwastatyna"},
   {"id":"d","text":"propranolol"},
   {"id":"e","text":"brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'b',
 '**Dihydropirydyny** (amlodypina, nifedypina) rozszerzają tętniczki → **odruchowa tachykardia** → mogą nasilać tachyarytmię. W HF DHP nie są zalecane rutynowo (amlodypina jest *neutralna* w HFrEF — można dodać dla HTN, ale nie leczy HF). *Eplerenon* (MRA) i *propranolol* (β-bloker) — wręcz **stosowane** w HF; rozuwastatyna bez wpływu na rytm i HF. Niedihydropirydyny (werapamil, diltiazem) są wyraźniej przeciwwskazane w HFrEF (ujemnie inotropowe).',
 'CCB dihydropirydynowe',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-07 (3 pytania) ======================

('farm-07-001', 'FARM-07',
 'Jako alternatywa dla zastosowania inhibitorów konwertazy angiotensyny (ACEI), w leczeniu niewydolności serca znalazło zastosowanie połączenie antagonisty receptora dla angiotensyny II z inhibitorem neprylizyny (ARNI). Przykładem takiego połączenia lekowego jest:',
 '[
   {"id":"a","text":"ramipryl + tolwaptan"},
   {"id":"b","text":"sotagliflozyna + lizynopryl"},
   {"id":"c","text":"walsartan + sakubitryl"},
   {"id":"d","text":"telmisartan + spironolakton"},
   {"id":"e","text":"kaptopryl + walsartan"}
 ]'::jsonb,
 'c',
 '**ARNI** (*Angiotensin Receptor + Neprilysin Inhibitor*) = **sakubitryl + walsartan** (preparat **Entresto**). Sakubitryl hamuje **neprylizynę** → ↑ peptydów natriuretycznych (BNP, ANP) → wazodylatacja + diureza + ↓ remodelingu; walsartan blokuje AT1. **Nie wolno łączyć z ACEI** — ryzyko obrzęku naczynioruchowego (36 h washout). Lek pierwszego rzutu w HFrEF razem z β-blokerem, MRA i SGLT2-i (tzw. *4 pillars of HF*).',
 'Leki na niewydolność serca',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-07-002', 'FARM-07',
 'Fibraty powodują:',
 '[
   {"id":"a","text":"zmniejszenie triglicerydów w osoczu krwi"},
   {"id":"b","text":"zmniejszenie stężenia cholesterolu frakcji LDL"},
   {"id":"c","text":"wzrost stężenia cholesterolu frakcji HDL"},
   {"id":"d","text":"zmniejszenie frakcji VLDL cholesterolu"},
   {"id":"e","text":"wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'e',
 '**Fibraty** (*fenofibrat*, *gemfibrozyl*) — agoniści **PPAR-α** → indukują **lipazę lipoproteinową** → ↓ trójglicerydy (TG o 30–50%, główny efekt), ↓ VLDL (substrat LPL), ↑ HDL o 10–15%, niewielkie ↓ LDL. Najgroźniejszy NoP: **miopatia/rabdomioliza** (zwłaszcza *gemfibrozyl + statyna* — interakcja przez OATP1B1). Wskazanie: hipertriglicerydemia (TG >500 mg/dl → ryzyko zapalenia trzustki).',
 'Fibraty',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-07-003', 'FARM-07',
 'Przeciwwskazaniem do zastosowania beta-blokerów nie jest:',
 '[
   {"id":"a","text":"Bradykardia"},
   {"id":"b","text":"Hipotensja"},
   {"id":"c","text":"choroba niedokrwienna serca"},
   {"id":"d","text":"blok przedsionkowo-komorowy II lub III stopnia"},
   {"id":"e","text":"astma"}
 ]'::jsonb,
 'c',
 'β-blokery są **lekiem pierwszego rzutu w stabilnej chorobie niedokrwiennej** (ChNS) — ↓ HR, ↓ kurczliwości → ↓ zapotrzebowania mięśnia sercowego na O2. Klasyczne przeciwwskazania: **bradykardia** (≤50/min), **hipotensja** (RR <90/60), **blok AV II/III°** (efekt przewodzeniowy), **astma** (selektywne β1 jak bisoprolol można w POChP, w niestabilnej astmie zwykle unika się wszystkich). Stąd ChNS **nie jest** przeciwwskazaniem — przeciwnie, jest wskazaniem.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-09 (1 pytanie) ======================

('farm-09-001', 'FARM-09',
 'Do środków znieczulających miejscowo typu amidowego nie należy:',
 '[
   {"id":"a","text":"Artykaina"},
   {"id":"b","text":"Lidokaina"},
   {"id":"c","text":"Bupiwakaina"},
   {"id":"d","text":"Mepiwakaina"},
   {"id":"e","text":"Benzokaina"}
 ]'::jsonb,
 'e',
 '**Reguła pamięciowa:** amidy mają literę **„i"** przed „-kaina" — l**i**dokaina, art**i**kaina, mep**i**wakaina, bup**i**wakaina, prokaina ← chwila, prokaina **nie ma „i"** — to ester. **Benzokaina** też ester. Estry metabolizują **esterazy osoczowe** → krócej działają i częściej alergizują (metabolit PABA = hapten). Amidy idą przez **CYP wątroby** → w stomatologii **standardem są amidy** (lidokaina, artikaina).',
 'Znieczulenie miejscowe — estry',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-12 (2 pytania) ======================

('farm-12-001', 'FARM-12',
 'W celu przeciwdziałania desensytyzacji receptorów β2 i zapobieżenia nadmiernej śmiertelności u chorych z astmą oskrzelową powinno stosować się:',
 '[
   {"id":"a","text":"ultradługo działającego agonistę receptorów β2 w monoterapii"},
   {"id":"b","text":"długo działającego agonistę receptorów β2 w monoterapii"},
   {"id":"c","text":"krótko działającego agonistę receptorów β2 w połączeniu z glikokortykosteroidem"},
   {"id":"d","text":"glikokortykosteroid w monoterapii"},
   {"id":"e","text":"krótko działającego agonistę receptorów β2 w monoterapii"}
 ]'::jsonb,
 'b',
 '**Uwaga — pytanie klinicznie wątpliwe.** Klucz wskazuje B (LABA w monoterapii), ale współczesne wytyczne **GINA** mówią **odwrotnie**: LABA solo w astmie **zwiększa śmiertelność** (badanie *SMART* dla salmeterolu, FDA *black box*). Standardem jest **ICS + LABA** w jednym inhalatorze (np. budesonid + formoterol — strategia *MART*). Pytanie prawdopodobnie pomylono lub bazuje na bardzo nietypowej interpretacji — na egzaminie zaznacz B, ale klinicznie zawsze **ICS jako podstawa**.',
 'LABA',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-12-002', 'FARM-12',
 'Lekiem przeciwkaszlowym działającym ośrodkowo jest:',
 '[
   {"id":"a","text":"benzonatat"},
   {"id":"b","text":"moguisteina"},
   {"id":"c","text":"lewodropropizyna"},
   {"id":"d","text":"butamirat"},
   {"id":"e","text":"brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'd',
 '**Butamirat** — niereopioidowy lek przeciwkaszlowy działający **centralnie** (hamuje ośrodek kaszlu w rdzeniu przedłużonym, bez ryzyka uzależnienia w przeciwieństwie do *kodeiny* i *folkodeiny*). *Benzonatat* (USA), *lewodropropizyna* i *moguisteina* — działają **obwodowo** (znieczulają lub modulują receptory kaszlowe w drogach oddechowych). Schemat skuteczności: **opioidy > butamirat ≈ obwodowe**.',
 'Przeciwkaszlowe nieopioidowe',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-16 (5 pytań) ======================

('farm-16-001', 'FARM-16',
 'Wskaż zdanie fałszywe dotyczące propylotiouracylu:',
 '[
   {"id":"a","text":"Należy do leków tyreostatycznych"},
   {"id":"b","text":"Hamuje obwodową konwersję T4 do T3"},
   {"id":"c","text":"Hamuje sprzęganie reszt tyrozynowych w cząsteczce tyreoglobuliny"},
   {"id":"d","text":"Może wywoływać podrażnienie przewodu pokarmowego, zapalenie wątroby oraz bóle stawów"},
   {"id":"e","text":"Brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'e',
 '**PTU faktycznie robi wszystko z A–D**: jest tyreostatykiem (A), hamuje peroksydazę tarczycową TPO → blokuje sprzęganie tyrozyn w tyreoglobulinie (C, mechanizm wspólny z metimazolem), dodatkowo **hamuje obwodową dejodynazę** D1 → blokuje konwersję T4→T3 (B — **to odróżnia PTU od metimazolu**) i daje hepatotoksyczność, GI, bóle stawów (D — *FDA black box* dla hepatotoksyczności u dzieci). Wszystkie A–D prawdziwe → fałszywego brak → odp. **E**.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-16-002', 'FARM-16',
 'Farmakoterapia pierwotnej niewydolności nadnerczy zwanej chorobą Addisona oparta jest na suplementacji:',
 '[
   {"id":"a","text":"Lewotyroksyny"},
   {"id":"b","text":"Parathormonu"},
   {"id":"c","text":"Hydrokortyzonu"},
   {"id":"d","text":"Fludrokortyzonu"},
   {"id":"e","text":"Prawidłowe odpowiedzi to C i D"}
 ]'::jsonb,
 'e',
 'W chorobie Addisona (pierwotna niewydolność nadnerczy) brakuje **obu klas hormonów kory**: glikokortykosteroidów i mineralokortykoidów (a często też androgenów nadnerczowych). *Hydrokortyzon* zastępuje **kortyzol** (oś GKS), *fludrokortyzon* — **aldosteron** (retencja sodu, wody, K+/H+ wydalanie). W kryzie nadnerczowej i.v. hydrokortyzon w stresowej dawce. Stąd **C + D** → odp. **E**.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-16-003', 'FARM-16',
 'Do działań niepożądanych podczas długotrwałego leczenia glikokortykosteroidami nie zaliczamy:',
 '[
   {"id":"a","text":"Cukrzycę"},
   {"id":"b","text":"Osteoporozę"},
   {"id":"c","text":"Jatrogenny zespół Cushinga"},
   {"id":"d","text":"Upośledzenie gojenia się ran"},
   {"id":"e","text":"Niedociśnienia tętniczego"}
 ]'::jsonb,
 'e',
 'Długotrwała sterydoterapia daje pełen obraz **jatrogennego Cushinga**: hiperglikemia/cukrzyca, osteoporoza, upośledzone gojenie ran, atrofia skóry, miopatia, zaćma. Mineralokortykoidowy efekt GKS (zwłaszcza prednizon, hydrokortyzon) **zatrzymuje Na+ i wodę** → **nadciśnienie**, **nie** hipotensja. Stomatologicznie: ryzyko **zahamowania osi HPA** → przed dużymi zabiegami trzeba doliczyć dawkę stresową.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-16-004', 'FARM-16',
 'Wskazaniem do stosowania glikokortykosteroidów nie jest:',
 '[
   {"id":"a","text":"Choroba Leśniowskiego-Crohna"},
   {"id":"b","text":"Reumatoidalne zapalenie stawów"},
   {"id":"c","text":"Wrzodziejące zapalenie jelita grubego"},
   {"id":"d","text":"Zespół Cushinga"},
   {"id":"e","text":"Choroba Addisona"}
 ]'::jsonb,
 'd',
 'GKS leczą choroby **zapalne i autoimmunologiczne** (Crohn, WZJG, RZS, astma, łuszczyca) oraz **substytuują niedobór** w chorobie Addisona. **Zespół Cushinga** to stan **nadmiaru** GKS (endogennego z guza ACTH/nadnerczy lub jatrogenny po terapii) — podawanie ich z zewnątrz pogłębiłoby chorobę. Logika: nigdy nie *dolewa* się hormonu w jego nadmiarze.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-16-005', 'FARM-16',
 'Kabergolina stosowana jest w terapii guza przysadki wydzielającego prolaktynę poprzez:',
 '[
   {"id":"a","text":"Antagonizm względem receptorów serotoninergicznych typu 3"},
   {"id":"b","text":"Pobudzanie receptorów dopaminergicznych typu 2"},
   {"id":"c","text":"Pobudzanie receptorów muskarynowych"},
   {"id":"d","text":"Antagonizm względem receptorów opioidowych"},
   {"id":"e","text":"Brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'b',
 'Prolaktyna jest **tonicznie hamowana** przez dopaminę z podwzgórza (PIF = *prolactin inhibiting factor*) działającą na receptor **D2** komórek laktotropowych przysadki. *Kabergolina* (i *bromokryptyna*) — **agonista D2** → tłumi wydzielanie prolaktyny i kurczy prolaktynoma. Te same leki używamy w **chorobie Parkinsona** (pobudzanie D2 prążkowia). Kabergolina ma długi t½ → dawka 1–2 ×/tydzień, w przeciwieństwie do bromokryptyny.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-17 (1 pytanie) ======================

('farm-17-001', 'FARM-17',
 'W przypadku wystąpienia nagłej hipoglikemii u nieprzytomnej osoby wskazane jest podanie:',
 '[
   {"id":"a","text":"Prednizolonu"},
   {"id":"b","text":"Orlistatu"},
   {"id":"c","text":"Insuliny"},
   {"id":"d","text":"Glukagonu"},
   {"id":"e","text":"Kalcytoniny"}
 ]'::jsonb,
 'd',
 'U **nieprzytomnego** pacjenta z hipoglikemią **nie można podać doustnej glukozy** — ryzyko aspiracji. Stąd **glukagon i.m./s.c.** (preparat *GlucaGen HypoKit*) — uwalnia glukozę z **glikogenu wątroby** (glikogenoliza) → wzrost glikemii w 10–15 min. Alternatywnie i.v. 40% glukoza w warunkach szpitalnych. *Insulina* by tylko **pogłębiła** hipoglikemię (klasyczna pułapka egzaminacyjna), *prednizolon* i *kalcytonina* w tym kontekście nie mają sensu. Uwaga: glukagon nie zadziała przy wyczerpanych zapasach glikogenu (głodzenie, alkoholicy, dzieci).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin');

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
             'FARM-06', 'FARM-07', 'FARM-09', 'FARM-12',
             'FARM-16', 'FARM-17'
           )
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
