-- ============================================================
-- BATCH: e_farm_2025/1  ·  stoma-farmakologia
-- Pytania: 67-100 z egzaminu FARMA SUM 2025 lek-dent I termin
-- Topics dotknięte: FARM-02, 03, 04, 05, 06, 13, 14, 15, 17
-- Author: Claude                Date: 2026-05-19
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
VALUES

-- ====================== FARM-02 (2 pytania) ======================

('farm-02-007', 'FARM-02',
 'Agonistą receptora 5-HT₁B/D, który może być stosowany w celu przerwania migreny jest:',
 '[
   {"id":"a","text":"Metoklopramid"},
   {"id":"b","text":"Tropisetron"},
   {"id":"c","text":"Cyzapryd"},
   {"id":"d","text":"Sumatryptan"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'd',
 '**Sumatryptan** i inne **tryptany** (*zolmitryptan*, *eletriptan*, *ryzatryptan*, *naratryptan*) — agoniści **5-HT1B/D** → zwężają patologicznie poszerzone tętnice oponowe + hamują uwalnianie peptydów zapalnych (CGRP, substancja P) z neuronów n. V → przerywają napad migreny. **Przeciwwskazania**: ChNS, niekontrolowane HTN (wazokonstrykcja też w naczyniach wieńcowych!), ciąża, łączenie z IMAO. *Metoklopramid* — D2-antagonista (działa też w migrenie przeciwwymiotnie); *tropisetron* — 5-HT3-antagonista; *cyzapryd* — 5-HT4-agonista (wycofany — torsade de pointes).',
 'Serotonina i tryptany',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-02-008', 'FARM-02',
 'Antagonistą receptorów neurokininowych typu 1 jest:',
 '[
   {"id":"a","text":"Meklizyna"},
   {"id":"b","text":"Droperydol"},
   {"id":"c","text":"Amisulpryd"},
   {"id":"d","text":"Aprepitant"},
   {"id":"e","text":"Ondansetron"}
 ]'::jsonb,
 'd',
 '**Aprepitant** — antagonista receptora **NK1** (neurokininowego typu 1) — blokuje wiązanie *substancji P* w ośrodku wymiotów (*area postrema*) → silne działanie przeciwwymiotne, zwłaszcza w **CINV** (*chemotherapy-induced nausea/vomiting*) i w **opóźnionej fazie** wymiotów (>24 h po chemii). Często łączony z setronem + deksametazonem (potrójny schemat). *Fosaprepitant* — i.v. prolek. Pozostałe leki też przeciwwymiotne, ale innymi mechanizmami: *meklizyna* — H1-bloker (kinetozy), *droperydol*/*amisulpryd* — D2-antagoniści, *ondansetron* — 5-HT3-antagonista.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-03 (8 pytań) ======================

('farm-03-007', 'FARM-03',
 'Do antagonistów receptorów opioidowych μ stosowanych w leczeniu zespołu jelita drażliwego przebiegającego z zaparciami oraz zaparć w czasie stosowania opioidów należy:',
 '[
   {"id":"a","text":"alwimopan"},
   {"id":"b","text":"trimebutyna"},
   {"id":"c","text":"loperamid"},
   {"id":"d","text":"drotaweryna"},
   {"id":"e","text":"nalokson"}
 ]'::jsonb,
 'a',
 '**Alwimopan** — **obwodowy** antagonista receptorów opioidowych µ w jelicie, **nie przechodzi BBB** → blokuje działanie opioidów na motorykę GI, **nie znosi analgezji** ośrodkowej. Wskazania: *pooperacyjna niedrożność jelit (POI)*, *zaparcia indukowane opioidami (OIC)*. Podobne leki: *metylonaltrekson*, *naloksegol*, *naldemedyna*. *Nalokson* — antagonista **ośrodkowy** (i.v., znosi też analgezję → przedawkowanie); *loperamid* — agonista µ w jelicie (przeciwbiegunkowy, *odwrotne* działanie); *trimebutyna* — modulator motoryki; *drotaweryna* — spazmolityk.',
 'Antagoniści opioidowi',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-008', 'FARM-03',
 'Do mieszanych agonistów/antagonistów receptorów opioidowych zaliczymy:',
 '[
   {"id":"a","text":"Dihydrokodeinę"},
   {"id":"b","text":"Petydynę"},
   {"id":"c","text":"Buprenorfinę"},
   {"id":"d","text":"Loperamid"},
   {"id":"e","text":"Metadon"}
 ]'::jsonb,
 'c',
 '**Buprenorfina** — **częściowy agonista µ** + antagonista κ → analgezja słabsza niż czysta morfina, ale z **„sufitem"** efektu oddechowego (bezpieczniejsza w przedawkowaniu). Plaster TTS (*Transtec*) w bólach przewlekłych nowotworowych i nienowotworowych. *Suboxone* (buprenorfina + nalokson) — terapia uzależnień od opioidów. Inne mieszane klasycznie: *nalbufina*, *pentazocyna*, *butorfanol*. *Dihydrokodeina*/*petydyna*/*metadon* — czyste agoniści µ; *loperamid* — obwodowy agonista µ tylko w jelicie (nie przechodzi BBB).',
 'Opioidy silne',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-009', 'FARM-03',
 'Do efektów działania opioidów nie zaliczymy:',
 '[
   {"id":"a","text":"Nudności i wymiotów spowodowanych podrażnieniem dna żołądka"},
   {"id":"b","text":"Zwiększonego napięcia mięśniówki gładkiej jelit"},
   {"id":"c","text":"Zwiększenia napięcia zwieraczy dróg moczowych"},
   {"id":"d","text":"Depresji ośrodka oddechowego"},
   {"id":"e","text":"Zwiększenia wydzielania hormonu luteinizującego"}
 ]'::jsonb,
 'e',
 'Opioidy działają wieloraka: nudności/wymioty (przez chemorecepcyjną strefę spustową CTZ — A prawda), **zaparcia** (↑ napięcia mm gładkich jelit + ↑ napięcia zwieraczy — B, C prawda, klasyczne!), **depresja oddechowa** (główna przyczyna zgonów w przedawkowaniu — D prawda). **Hormonalnie opioidy HAMUJĄ** GnRH → ↓ LH/FSH → **hipogonadyzm**, spadek libido, hiperprolaktynemia, zaburzenia miesiączkowania (długotrwała terapia). Stąd E (wzrost LH) **fałsz** — w rzeczywistości jest **spadek**.',
 'Opioidy silne',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-010', 'FARM-03',
 'Lekiem, który można stosować do modyfikacji przebiegu reumatoidalnego zapalenia stawów poprzez zahamowanie prozapalnego działania TNF-alfa jest:',
 '[
   {"id":"a","text":"Metotreksat"},
   {"id":"b","text":"Sulfasalazyna"},
   {"id":"c","text":"Anakinra"},
   {"id":"d","text":"Abatacept"},
   {"id":"e","text":"Certolizumab"}
 ]'::jsonb,
 'e',
 '**Certolizumab pegol** — pegylowany fragment Fab przeciwciała **anty-TNF-α** (jak *infliksymab*, *adalimumab*, *golimumab* oraz *etanercept* — receptor solubilny TNF-R2-Fc). Wskazania: RZS, ZZSK, łuszczyca, choroba Leśniowskiego-Crohna, WZJG. **Pegylacja** → długi t½ + **nie przechodzi przez łożysko** (bezpieczna w ciąży!). Pozostałe leki też modyfikują RZS, ale innymi mechanizmami: *metotreksat* — antymetabolit (anty-DHFR), *sulfasalazyna* — klasyczny DMARD, *anakinra* — anty-IL1R, *abatacept* — CTLA4-Ig (blokuje kostymulację T).',
 'Biologiczne DMARDy',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-011', 'FARM-03',
 'Lekiem stosowanym w przewlekłej terapii dny moczanowej w celu nasilenia rozkładu kwasu moczowego jest:',
 '[
   {"id":"a","text":"Peglotykaza"},
   {"id":"b","text":"Kolchicyna"},
   {"id":"c","text":"Allopurynol"},
   {"id":"d","text":"Probenecyd"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'a',
 '**Peglotykaza** — pegylowana **rekombinowana urikaza** (enzym oksydaza moczanowa, którego **brak u ludzi** — straciliśmy go ewolucyjnie!) → katalizuje przekształcenie kwasu moczowego w łatwo wydalaną **allantoinę** (= „rozkład" kwasu moczowego). Stosowana **dożylnie** w **ciężkiej dnie opornej** na klasyczne leczenie (tofusy, masywna hiperurykemia). *Rasburykaza* — niepegylowana urikaza (zespół rozpadu nowotworu). *Allopurynol*/*febuksostat* — inhibitory **oksydazy ksantynowej** (↓ syntezy kwasu moczowego). *Probenecyd* — urikozurycznik (↑ wydalania). *Kolchicyna* — przeciwzapalna w napadzie.',
 'Leki na dnę moczanową',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-012', 'FARM-03',
 'Do działań niepożądanych terapii paracetamolem zaliczyć można:',
 '[
   {"id":"a","text":"Uszkodzenie wątroby"},
   {"id":"b","text":"Rumień skóry i zaczerwienienie"},
   {"id":"c","text":"Nudności i wymioty"},
   {"id":"d","text":"Niedokrwistość"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'e',
 '**Paracetamol w dawkach terapeutycznych jest bardzo bezpieczny** (stąd jest OTC i lekiem 1. rzutu u dzieci, ciężarnych, w stomatologii). Ale: (A) **hepatotoksyczność** — główne zagrożenie przy przedawkowaniu (>4 g/dobę u dorosłego, mniej u alkoholików; mechanizm: powstaje NAPQI → wyczerpanie glutationu → martwica). Odtrutka: **N-acetylocysteina**. (B) reakcje skórne — zwykle łagodne, rzadko **SJS/TEN** (Stevens-Johnson, toxic epidermal necrolysis). (C) GI — mniejsze niż przy NLPZ (to zaleta w gastropatii i przy antykoagulantach). (D) niedokrwistość hemolityczna — rzadko, zwłaszcza u G6PD. Stąd wszystkie A–D → odp. E.',
 'Paracetamol',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-013', 'FARM-03',
 'Lekiem blokującym działanie czynnika TNF-α nie jest:',
 '[
   {"id":"a","text":"Azatiopryna"},
   {"id":"b","text":"Infliximab"},
   {"id":"c","text":"Golimumab"},
   {"id":"d","text":"Ustekinumab"},
   {"id":"e","text":"Prawidłowe odpowiedzi A i D"}
 ]'::jsonb,
 'e',
 '**Klasyczne anty-TNF-α**: *infliksymab* (chimeryczne mAb), *adalimumab* (ludzkie mAb), *golimumab* (ludzkie mAb), *certolizumab pegol* (PEG-Fab), *etanercept* (receptor solubilny TNF-R2-Fc). **Azatiopryna** — **antymetabolit** (analog 6-merkaptopuryny → blokuje syntezę DNA → ↓ proliferacji limfocytów), klasyczny immunosupresant, **nie anty-TNF**. **Ustekinumab** — przeciwciało **anty-IL-12/23** (podjednostka p40), używane w łuszczycy, ZZSK, IBD. Stąd A + D → odp. E.',
 'Biologiczne DMARDy',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-014', 'FARM-03',
 'Przeciwwskazaniem do stosowania kwasu acetylosalicylowego nie jest:',
 '[
   {"id":"a","text":"Niewydolność wątroby i nerek"},
   {"id":"b","text":"Choroba wrzodowa żołądka i dwunastnicy"},
   {"id":"c","text":"Zaburzenia równowagi kwasowo-zasadowej"},
   {"id":"d","text":"Zdiagnozowanie polipów w nosie"},
   {"id":"e","text":"Wszystkie wymienione mogą stanowić przeciwwskazanie do stosowania kwasu acetylosalicylowego"}
 ]'::jsonb,
 'e',
 'ASA ma **długą listę przeciwwskazań**: (A) ciężka niewydolność wątroby (metabolizm) i nerek (NSAID-nefropatia + akumulacja); (B) **czynna choroba wrzodowa** (COX-1 → uszkodzenie śluzówki); (C) zaburzenia kwasowo-zasadowej (zatrucie ASA → kwasica metaboliczna + alkaloza oddechowa); (D) **polipy nosa** — element *triady Samtera* (astma + polipy + nadwrażliwość na NLPZ — **uwaga w stomatologii**!). Plus skazy krwotoczne, dzieci <12 r.ż. (**zespół Reye''a**), zaawansowana ciąża, dna moczanowa. Wszystkie A–D → odp. E.',
 'Salicylany',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-04 (7 pytań) ======================

('farm-04-009', 'FARM-04',
 'Motorykę dróg żółciowych wzmagają m.in. substancje nasilające przekaźnictwo w układzie przywspółczulnym, do których należy:',
 '[
   {"id":"a","text":"pirenzepina"},
   {"id":"b","text":"skopolamina"},
   {"id":"c","text":"pilokarpina"},
   {"id":"d","text":"hymekromon"},
   {"id":"e","text":"kwas deoksycholowy"}
 ]'::jsonb,
 'c',
 '**Pilokarpina** — agonista receptorów **muskarynowych** (głównie M3) → pobudza wydzielanie gruczołów (ślinianek, łzowych, potowych), zwęża źrenicę, zwiększa motorykę GI i **dróg żółciowych**. **Główne wskazania w stomatologii**: *kserostomia* (po radioterapii głowy/szyi, w zespole Sjögrena — bardzo istotne klinicznie!); w okulistyce: *jaskra z zamkniętym kątem*. *Pirenzepina*/*skopolamina* — antycholinergiki (M-blokery, *odwrotne* działanie). *Hymekromon* — spazmolityk dróg żółciowych. *Kwas deoksycholowy* — kwas żółciowy.',
 'Parasympatykomimetyki',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-010', 'FARM-04',
 'Lekiem rozkurczającym mięśnie gładkie przewodu pokarmowego (głównie o przebiegu okrężnym), działającym cholinolitycznie – poprzez blokowanie receptorów M jest:',
 '[
   {"id":"a","text":"domperydon"},
   {"id":"b","text":"muskaryna"},
   {"id":"c","text":"hioscyna"},
   {"id":"d","text":"donepezil"},
   {"id":"e","text":"metoklopramid"}
 ]'::jsonb,
 'c',
 '**Hioscyna** (= skopolamina) — **antagonista receptorów muskarynowych** (M3 → mm. gładkie GI) → **rozkurcz**, zwłaszcza mm. okrężnych. Preparat **butylobromku hioscyny** (*Buscopan, Scopolan*) — kolka jelitowa, dyskomfort GI, kolka żółciowa, dysmenorrhea (działa głównie obwodowo — nie przechodzi BBB jako N-butyl). Czysta skopolamina (transdermalnie) — choroba lokomocyjna. *Domperydon*/*metoklopramid* — antagoniści D2 (prokinetyki — *przeciwne* działanie!); *donepezil* — inhibitor AChE (Alzheimer); *muskaryna* — agonista (działanie odwrotne).',
 'Antagoniści muskarynowi',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-011', 'FARM-04',
 'Przeciwwskazaniem do zastosowania agonisty muskarynowego może być:',
 '[
   {"id":"a","text":"Astma oskrzelowa"},
   {"id":"b","text":"Choroba Parkinsona"},
   {"id":"c","text":"Niedrożność dróg moczowych"},
   {"id":"d","text":"Stany skurczowe przewodu pokarmowego"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'e',
 '**Cholinomimetyki** (pilokarpina, betanechol) pobudzają mm. gładkie wszędzie, gdzie M3: (A) **astma** — skurcz oskrzeli; (B) **Parkinson** — ACh antagonizuje dopaminę w prążkowiu → pogorszenie objawów (dlatego w PD czasem leki **antycholinergiczne**!); (C) **niedrożność dróg moczowych** — skurcz wypieracza pęcherza próbującego przepchać przez zamkniętą cewkę → ryzyko pęknięcia; (D) **stany skurczowe GI** — nasilenie. Dodatkowo: choroba wrzodowa, bradykardia, hipotensja, hipertyreoza. Wszystkie A–D → odp. E.',
 'Parasympatykomimetyki',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-012', 'FARM-04',
 'W odwróceniu pooperacyjnej hipotonii przewodu pokarmowego można zastosować:',
 '[
   {"id":"a","text":"Rywastygminę"},
   {"id":"b","text":"Betanechol"},
   {"id":"c","text":"Pirenzepinę"},
   {"id":"d","text":"Tropikamid"},
   {"id":"e","text":"Sukcynylocholinę"}
 ]'::jsonb,
 'b',
 '**Betanechol** — agonista **muskarynowych** receptorów (selektywnie M3 jelit i pęcherza, *bez efektu nikotynowego*, **niewrażliwy na AChE** → długi t½). Wskazania: *pooperacyjna i poporodowa atonia/hipotonia* przewodu pokarmowego oraz pęcherza moczowego (po cewnikowaniu). *Rywastygmina* — inhibitor AChE (Alzheimer, otępienie w PD), teoretycznie też cholinomimetyczne ale głównie OUN. *Pirenzepina*/*tropikamid* — antagoniści M (działanie odwrotne); *sukcynylocholina* — depolaryzujący miorelaksant (znieczulenie ogólne, nie GI).',
 'Parasympatykomimetyki',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-013', 'FARM-04',
 'Do objawów zatrucia atropiną nie należy:',
 '[
   {"id":"a","text":"Pobudzenie ośrodka termoregulacyjnego"},
   {"id":"b","text":"Poburzenie psychomotoryczne"},
   {"id":"c","text":"Zwiększenie wydzielania gruczołowego"},
   {"id":"d","text":"Rozszerzenie naczyń skórnych"},
   {"id":"e","text":"Rozszerzenie źrenic"}
 ]'::jsonb,
 'c',
 '**Atropina** blokuje receptory **M3** gruczołów → **ZMNIEJSZENIE** (nie zwiększenie) wydzielania ślinianek, potu, śluzu → **kserostomia** = klasyczny NoP istotny **stomatologicznie**! Reszta to typowy *toxidrome antycholinergiczny*: (A) **hipertermia** — brak chłodzenia przez pot („hot as a hare"), (B) pobudzenie, halucynacje, delirium („mad as a hatter"), (D) rozszerzenie naczyń skórnych — kompensacja utraty parowania („red as a beet"), (E) **mydriaza** (blokada M3 mięśnia rzęskowego — „blind as a bat"). Brak wydzielania → „dry as a bone".',
 'Antagoniści muskarynowi',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-014', 'FARM-04',
 'Do działania niepożądanego fenylefryny należy:',
 '[
   {"id":"a","text":"Zanurzenie mikcji"},
   {"id":"b","text":"Niepokój i nerwowość"},
   {"id":"c","text":"Zaburzenia oddychania"},
   {"id":"d","text":"Porażenie akomodacji oka"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'e',
 '**Fenylefryna** — selektywny agonista **α1** (czysty wazokonstryktor, *bez efektów β*) → skurcz naczyń → ↑ RR + bradykardia odruchowa. Wskazania: hipotensja po anestezji (i.v.), miejscowo obkurczenie błony śluzowej nosa (krople), kropla do oka (mydriaza diagnostyczna). NoP: (A) *zaburzenia mikcji* (α1 zwieracza pęcherza); (B) **niepokój/nerwowość** (mimo selektywności minimalny efekt OUN); (C) zaburzenia oddychania (paradoksalne — *przekrwienie zwrotne* po długim stosowaniu donosowym, *rhinitis medicamentosa*); (D) **porażenie akomodacji** (α1 mięśnia rzęskowego oka). Wszystkie A–D → odp. E.',
 'Agoniści adrenergiczni α',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-015', 'FARM-04',
 'Lekiem wskazanym w terapii nadciśnienia tętniczego w ciąży jest:',
 '[
   {"id":"a","text":"Metylodopa"},
   {"id":"b","text":"Propranolol"},
   {"id":"c","text":"Guanetydyna"},
   {"id":"d","text":"Dihydroergotamina"},
   {"id":"e","text":"Izoprenalina"}
 ]'::jsonb,
 'a',
 '**Metyldopa** — agonista **α2** ośrodkowych (przez metabolit α-metylo-noradrenalinę) → ↓ napięcia współczulnego → ↓ RR. **Lek z wyboru w nadciśnieniu ciężarnych** (najdłuższa historia bezpiecznego stosowania, najlepsze dane bezpieczeństwa dla płodu). Alternatywy: *labetalol* (α+β), *nifedypina* o przedłużonym uwalnianiu, *hydralazyna* (i.v. w rzucawce). **Przeciwwskazane w ciąży**: *ACEI, sartany* — teratogenne (uszkodzenie nerek płodu w II i III trymestrze!), *atenolol* (IUGR — opóźnienie wzrostu wewnątrzmacicznego), tiazydy. *Propranolol* — względnie ostrożnie. *Izoprenalina* — β-agonista (tokoliza, nie HTN).',
 'Sympatykolityki ośrodkowe',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-05 (4 pytania) ======================

('farm-05-001', 'FARM-05',
 'Hamowanie agregacji płytek krwi poprzez zablokowanie receptora GP IIb/IIIa dla fibrynogenu osiągniemy poprzez zastosowanie:',
 '[
   {"id":"a","text":"Eprostenolu"},
   {"id":"b","text":"Warapaksaru"},
   {"id":"c","text":"Prasugrelu"},
   {"id":"d","text":"Tyrofibanu"},
   {"id":"e","text":"Kwasy acetylosalicylowego"}
 ]'::jsonb,
 'd',
 '**Tyrofiban**, **eptyfibatyd**, **abciksymab** — **antagoniści receptora GP IIb/IIIa** na płytkach → blokują wiązanie **fibrynogenu** → uniemożliwiają agregację płytek (końcowy, **wspólny** etap niezależny od mechanizmu początkowego — najsilniejsza klasa antyagregantów). Stosowane **i.v.** w **OZW** i podczas PCI (przezskórnej interwencji wieńcowej). *Prasugrel* — inhibitor P2Y12 (jak klopidogrel, tikagrelor); *ASA* — inhibitor COX-1 płytek → ↓ TXA2; *eprostenol* — analog prostacykliny (PAH); *worapaksar* — antagonista PAR-1 trombiny.',
 'ASA i antyagregacyjne',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-05-002', 'FARM-05',
 'Do doustnych leków przeciwkrzepliwych nie należy:',
 '[
   {"id":"a","text":"Warfaryna"},
   {"id":"b","text":"Fondaparynuks"},
   {"id":"c","text":"Rywaroksaban"},
   {"id":"d","text":"Acenokumarol"},
   {"id":"e","text":"Apiksaban"}
 ]'::jsonb,
 'b',
 '**Doustne antykoagulanty**: (A, D) **VKA** = antagoniści wit. K — *warfaryna*, *acenokumarol*, *fenprokumon* (wymagają monitorowania INR); (C, E) **DOAC**: bezpośrednie inhibitory **Xa** (*rywaroksaban*, *apiksaban*, *edoksaban*) i bezpośrednie inhibitory **IIa** (*dabigatran*) — bez konieczności monitorowania. **Fondaparynuks** to **pentasacharyd** (analog części aktywującej antytrombinę z heparyny) podawany **podskórnie (s.c.)**, hamuje Xa przez antytrombinę. **Zaleta**: nie wywołuje *HIT* (heparin-induced thrombocytopenia) — można u pacjentów z HIT.',
 'DOAC — inhibitory Xa',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-05-003', 'FARM-05',
 'Do przeciwwskazania bezwzględnego do stosowania leków przeciwkrzepliwych nie zaliczymy:',
 '[
   {"id":"a","text":"Skazy krwotocznej"},
   {"id":"b","text":"Rozwarstwienia aorty"},
   {"id":"c","text":"Źle kontrolowane nadciśnienie tętnicze"},
   {"id":"d","text":"Objawowe nadciśnienie pierwotne"},
   {"id":"e","text":"Krwawienie z przewodu pokarmowego"}
 ]'::jsonb,
 'd',
 '**Bezwzględne** przeciwwskazania do antykoagulacji: (A) **skaza krwotoczna** (wrodzona lub nabyta); (B) **rozwarstwienie aorty** (uwaga: paradoks — to *zakrzep* w aorcie, ale antykoagulanty pogarszają!); (C) **źle kontrolowane HTN** (RR >180/110 — ryzyko krwotoku mózgu); (E) **czynne krwawienie** z narządów wewnętrznych. **Objawowe nadciśnienie pierwotne** (D) — sformułowanie niejednoznaczne, ale jeśli dobrze kontrolowane farmakologicznie, **nie** jest bezwzględnym przeciwwskazaniem (raczej *względne*). Na egzaminie idź z D.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-05-004', 'FARM-05',
 'Przeciwwskazaniem względnym do leczenia fibrynolitycznego jest:',
 '[
   {"id":"a","text":"Przebyte w ciągu ostatnich 2 miesięcy udar mózgu"},
   {"id":"b","text":"Świeży uraz głowy"},
   {"id":"c","text":"Podejrzenie tętniaka rozwarstwiającego aorty"},
   {"id":"d","text":"Ciąża"},
   {"id":"e","text":"Czynne krwawienia z narządów wewnętrznych"}
 ]'::jsonb,
 'd',
 '**Bezwzględne** przeciwwskazania do fibrynolizy (alteplaza, tenekteplaza, streptokinaza): (A) **przebyty udar w ostatnich 6 mies.** (krwotoczny — *zawsze*; niedokrwienny — ostatnio), (B) **świeży uraz głowy** lub operacja neurochirurgiczna, (C) **podejrzenie rozwarstwienia aorty**, (E) **czynne krwawienie**, guz OUN, malformacja AVM mózgu. **Względne** (ryzyko vs. korzyść): (D) **ciąża i pierwszy tydzień po porodzie**, podeszły wiek >75 r.ż., oporne HTN, urazy/operacje w ostatnich 3 tygodniach, leczenie OAC, owrzodzenia GI, RKO trwająca >10 min.',
 'Leki fibrynolityczne',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-06 (4 pytania) ======================

('farm-06-006', 'FARM-06',
 'Lekiem stosowanym w terapii objawowej choroby tętnic kończyn dolnych poprzez blokowanie kanałów wapniowych w naczyniach krwionośnych jest:',
 '[
   {"id":"a","text":"Bencyklan"},
   {"id":"b","text":"Diltiazem"},
   {"id":"c","text":"Klonidyna"},
   {"id":"d","text":"Moksydynia"},
   {"id":"e","text":"Brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'a',
 '**Bencyklan** — wazodylatator hamujący **kanały wapniowe typu L** w mm. gładkich naczyń + słabe działanie spazmolityczne. Stosowany w **objawowej terapii choroby tętnic kończyn dolnych** (PAD, chromanie przestankowe) i zaburzeniach krążenia mózgowego. *Diltiazem* — niedihydropirydynowy CCB, ale głównie kardiologicznie (HTN, dławica, kontrola HR), **nie w PAD**. *Klonidyna*/*moksonidyna* — α2 ośrodkowe (nadciśnienie). UWAGA: nowoczesna pierwsza linia w PAD to *cilostazol* (inhibitor PDE3) + statyna + ASA + abstynencja od papierosów + ćwiczenia chodu.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-06-007', 'FARM-06',
 'Lekiem stosowanym w terapii samoistnego nadciśnienia tętniczego poprzez blokowanie reniny jest:',
 '[
   {"id":"a","text":"Spironolakton"},
   {"id":"b","text":"Nezyrytyd"},
   {"id":"c","text":"Furosemid"},
   {"id":"d","text":"Aliskiren"},
   {"id":"e","text":"Eplerenon"}
 ]'::jsonb,
 'd',
 '**Aliskiren** — **bezpośredni inhibitor reniny** → blokuje konwersję angiotensynogenu w angiotensynę I (najwcześniejszy krok kaskady RAA) → ↓ ang I, ↓ ang II, ↓ aldosteronu. Doustny lek na nadciśnienie. **Nie wolno łączyć z ACEI ani ARB** u diabetyków i pacjentów z niewydolnością nerek (badanie *ALTITUDE* — wzrost zdarzeń sercowo-naczyniowych i hiperkaliemii). *Spironolakton/eplerenon* — antagoniści MR (aldosteronu); *furosemid* — diuretyk pętlowy; *nezyrytyd* — rekombinowany BNP (kiedyś w ostrej HF, dziś rzadko, neutralny w trial ASCEND-HF).',
 'Inhibitory reniny',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-06-008', 'FARM-06',
 'Selektywnym antagonistą aldosteronu jest:',
 '[
   {"id":"a","text":"Spironolakton"},
   {"id":"b","text":"Moksodynyna"},
   {"id":"c","text":"Nifedypina"},
   {"id":"d","text":"Dihydralazyna"},
   {"id":"e","text":"Eplerenon"}
 ]'::jsonb,
 'e',
 '**Eplerenon** — **selektywny** antagonista receptora **MR** (mineralokortykoidowego). **Spironolakton** też blokuje MR, ale **nieselektywnie** — wiąże też receptory androgenowe i progesteronowe → klasyczne NoP: **ginekomastia** u mężczyzn (~5–10%), zaburzenia miesiączkowania, impotencja. *Eplerenon* nie ma tych efektów hormonalnych → preferowany u mężczyzn (minus: droższy, krótszy t½). Oba: ↓ RR, ↓ remodelingu w HF (RALES — spironolakton, EPHESUS — eplerenon, obie poprawiały przeżywalność). NoP: **hiperkaliemia** (uwaga przy ACEI/ARB!).',
 'Diuretyki oszczędzające potas',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-06-009', 'FARM-06',
 'Lekiem stosowanym podjęzykowo w leczeniu nagłych wzrostów ciśnienia tętniczego jest:',
 '[
   {"id":"a","text":"Nitroprusydek sodu"},
   {"id":"b","text":"Urapidyl"},
   {"id":"c","text":"Kaptopryl"},
   {"id":"d","text":"Labetalol"},
   {"id":"e","text":"Hydralazyna"}
 ]'::jsonb,
 'c',
 '**Kaptopryl** — najstarszy ACEI, **krótki t½** (4–6 h), **nie jest prolekiem** (sam aktywna substancja, w przeciwieństwie do ramiprilu/enalaprilu wymagających aktywacji wątrobowej) → **dobrze wchłaniany podjęzykowo**, szybki początek działania. Dawka 12.5–25 mg s.l. → ↓ RR w ~15 min — używany w **kryzach nadciśnieniowych pilnych** (*hypertensive urgency*, bez uszkodzenia narządów). W kryzach nagłych (*emergency* — z uszkodzeniem narządów, np. encefalopatia, obrzęk płuc) → leki **i.v.**: *nitroprusydek sodu*, *urapidyl*, *labetalol*. *Hydralazyna* — rzucawka ciężarnych.',
 'ACEI',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-13 (5 pytań) ======================

('farm-13-005', 'FARM-13',
 'Lekiem keratolitycznym, który działa utleniająco i może być stosowany w leczeniu trądziku młodzieńczego jest:',
 '[
   {"id":"a","text":"Chloramina"},
   {"id":"b","text":"Jodyna"},
   {"id":"c","text":"Nadtlenek benzoilu"},
   {"id":"d","text":"Nadmanganian potasu"},
   {"id":"e","text":"Aldehyd glutarowy"}
 ]'::jsonb,
 'c',
 '**Nadtlenek benzoilu** — **utleniacz**, działa keratolitycznie (złuszcza warstwę rogową, otwiera ujścia mieszków włosowych) i **przeciwbakteryjnie** (na *Cutibacterium acnes*, dawniej *Propionibacterium acnes*) przez generowanie wolnych rodników → **trądzik młodzieńczy** w stężeniach 2.5–10%. NoP: rumień, świąd, **wybielanie ubrań/włosów/pościeli** (klasyczna pułapka — ostrzec pacjenta!). Pozostałe: *chloramina* — antyseptyk chlorowy; *jodyna* — antyseptyk jodowy; *KMnO4* — utleniacz w ranach moczących; *aldehyd glutarowy* — sterylizacja endoskopów (dezynfekcja wysokiego poziomu).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-13-006', 'FARM-13',
 'Pochodną nitrofuranu stosowaną w leczeniu zakażeń przewodu pokarmowego jest:',
 '[
   {"id":"a","text":"Metronidazol"},
   {"id":"b","text":"Chlorchinaldol"},
   {"id":"c","text":"Trimetoprim"},
   {"id":"d","text":"Penicylina G"},
   {"id":"e","text":"Nifuroksazyd"}
 ]'::jsonb,
 'e',
 '**Nifuroksazyd** — pochodna **5-nitrofuranu** **niewchłaniająca się** z przewodu pokarmowego → działa **lokalnie** w jelicie na bakterie wywołujące biegunkę (E. coli enterotoksyczna, Salmonella, Shigella). Brak wpływu na florę systemową (nie wchłania się!). *Metronidazol* — biegunki z **C. difficile** + pierwotniaki (Giardia, Trichomonas, ameba); *chlorchinaldol* — antyseptyk jelitowy (historyczny); *trimetoprim* — inhibitor reduktazy DHF; *penicylina G* — głównie streptokoki, treponema (kiła) — *nie w zakażeniach jelitowych*.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-13-007', 'FARM-13',
 'Do cefalosporyn II generacji nie należy:',
 '[
   {"id":"a","text":"Cefaklor"},
   {"id":"b","text":"Cefuroksym"},
   {"id":"c","text":"Cefepim"},
   {"id":"d","text":"Cefoksytyna"},
   {"id":"e","text":"Cefmetazol"}
 ]'::jsonb,
 'c',
 '**Cefepim** to **IV generacja** cefalosporyn (jak *cefpirom*) — szerokie spektrum + duża stabilność wobec β-laktamaz (w tym AmpC), aktywny na **Pseudomonas**. **II generacja** to: *cefuroksym* (B), *cefaklor* (A), *cefoksytyna* (D), *cefmetazol* (E) — te dwie ostatnie to *cefamycyny* anatomicznie zbliżone do II gen, dodatkowo działają na beztlenowce. **Reguły generacji**: I (cefazolina, cefaleksyna) — głównie Gram(+); II — rozszerzony Gram(-); III (ceftriakson, cefotaksym) — silne Gram(-) + przenikanie do OUN; IV — i Gram(+) i Gram(-) + Pseudomonas; V (ceftarolina) — MRSA.',
 'Cefalosporyny',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-13-008', 'FARM-13',
 'Do działań niepożądanych aminoglikozydów nie zaliczamy:',
 '[
   {"id":"a","text":"Ototoksyczności"},
   {"id":"b","text":"Uszkodzenia kłębuszków i cewek nerkowych"},
   {"id":"c","text":"Nasilenie blokady nerwowo-mięśniowej"},
   {"id":"d","text":"Zespołu szarego dziecka"},
   {"id":"e","text":"Pokrzywki i zaczerwienień skóry"}
 ]'::jsonb,
 'd',
 '**Klasyczne NoP aminoglikozydów** (gentamycyna, amikacyna, tobramycyna, streptomycyna): (A) **ototoksyczność** — uszkodzenie komórek włosowych ślimaka i przedsionka, **NIEODWRACALNE!**; (B) **nefrotoksyczność** — akumulacja w cewkach proksymalnych, *odwracalna*; (C) **nasilenie bloku nerwowo-mięśniowego** — potencjalizacja miorelaksantów (uwaga w anestezji + w *myasthenia gravis*!); (E) rzadkie alergie skórne. **Zespół szarego dziecka** (cyrkulacyjna zapaść u noworodków) to klasyk **chloramfenikolu** (niedojrzała glukuronidacja → kumulacja).',
 'Aminoglikozydy',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-13-009', 'FARM-13',
 'W leczeniu ciężkiej biegunki wywołanej przez Clostridium difficile zalecane jest zastosowanie:',
 '[
   {"id":"a","text":"Węgla aktywowanego"},
   {"id":"b","text":"Loperamidu"},
   {"id":"c","text":"Wankomycyny"},
   {"id":"d","text":"Metronidazolu"},
   {"id":"e","text":"Prawidłowa odpowiedź C i D"}
 ]'::jsonb,
 'e',
 '**Leczenie zakażenia C. difficile (CDI)**: dziś pierwszy rzut to **fidaksomycyna** (najnowsze wytyczne IDSA 2021) lub **wankomycyna p.o./per rectum** — wankomycyna **doustnie nie wchłania się**, działa lokalnie w jelicie (genialne!). **Metronidazol p.o.** (lub i.v. w ciężkich) — drugi wybór (kiedyś pierwszorzutowy, ale skuteczność niższa). **Loperamid PRZECIWWSKAZANY** w CDI — zatrzymuje toksyny w jelicie → ryzyko *toxic megacolon*! *Węgiel aktywowany* — bezużyteczny. W najcięższych: kolektomia, **FMT** (przeszczep flory bakteryjnej). Stąd C + D → odp. E.',
 'Wankomycyna',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-14 (1 pytanie) ======================

('farm-14-005', 'FARM-14',
 'Do nukleozydowych i nukleotydowych inhibitorów odwrotnej transkryptazy, które stosowane są w leczeniu zakażeń wirusem HIV nie należy:',
 '[
   {"id":"a","text":"Adefowir"},
   {"id":"b","text":"Lamiwudyna"},
   {"id":"c","text":"Zydowudyna"},
   {"id":"d","text":"Tenofowir"},
   {"id":"e","text":"Newirapina"}
 ]'::jsonb,
 'e',
 '**NRTI** (*Nucleoside/Nucleotide Reverse Transcriptase Inhibitors*): *zydowudyna* (AZT — pierwszy lek HIV), *lamiwudyna* (3TC), *emtrycytabina* (FTC), *tenofowir* (TDF/TAF), *abakawir*, *didanozyna* (już niestosowana) — analogi nukleozydów/nukleotydów wbudowywane do DNA wirusa → **terminacja łańcucha**. *Adefowir* — analog nukleotydu (głównie WZW B, formalnie też NRTI). **Newirapina** to **NNRTI** (*Non-Nucleoside* RTI) — wiąże się **alosterycznie** poza miejscem aktywnym RT, **nie wbudowywana** do DNA. NoP newirapiny: ciężkie reakcje skórne (SJS), hepatotoksyczność (FDA black box).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-15 (1 pytanie) ======================

('farm-15-003', 'FARM-15',
 'Do działań niepożądanych podczas terapii aminosalicylanami nie zaliczymy:',
 '[
   {"id":"a","text":"Przebarwień skóry"},
   {"id":"b","text":"Fototoksyczności"},
   {"id":"c","text":"Obniżonej temperatury ciała"},
   {"id":"d","text":"Zaburzeń wchłaniania"},
   {"id":"e","text":"Zapalenia nerek i trzustki"}
 ]'::jsonb,
 'c',
 '**Aminosalicylany** (mesalazyna, sulfasalazyna, olsalazyna, balsalazyd) w IBD mają NoP głównie pochodzące z części **sulfonamidowej** (najwięcej w sulfasalazynie): (A) **przebarwienia** skóry/moczu/potu (niebieskawe); (B) **fototoksyczność** — typowa dla sulfonamidów; (D) **zaburzenia wchłaniania kwasu foliowego** (suplementacja obowiązkowa!); (E) **śródmiąższowe zapalenie nerek**, **zapalenie trzustki** — rzadkie ale poważne. **Hipotermia** (C) — **nie**; zwykle wręcz odwrotnie, mogą dawać **gorączkę polekową** (drug fever).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-17 (2 pytania) ======================

('farm-17-002', 'FARM-17',
 'Lekiem stosowanym w terapii cukrzycy typu 2, który blokuje α-glukozydazę jest:',
 '[
   {"id":"a","text":"Akarboza"},
   {"id":"b","text":"Pioglitazon"},
   {"id":"c","text":"Miglitol"},
   {"id":"d","text":"Tezaglitazar"},
   {"id":"e","text":"Prawidłowa odpowiedź A i C"}
 ]'::jsonb,
 'e',
 '**Akarboza** i **miglitol** — kompetycyjne inhibitory **α-glukozydaz** w rąbku szczoteczkowym jelita cienkiego → opóźniają trawienie i wchłanianie wielocukrów → ↓ poposiłkowa glikemia (głównie). Słabe leki (HbA1c ↓ tylko 0.5–0.8%), używane raczej jako dodatek. **Brak hipoglikemii** w monoterapii — to zaleta! Najczęstsze NoP: **wzdęcia, biegunki, gazy** (niestrawione cukry → fermentacja w okrężnicy). *Pioglitazon* — agonista PPAR-γ; *tezaglitazar* — podwójny PPAR-α/γ (wycofany). Stąd A + C → odp. E.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-17-003', 'FARM-17',
 'Pioglitazon należy do grupy:',
 '[
   {"id":"a","text":"Inhibitorów α-glukozydazy"},
   {"id":"b","text":"Antagonistów receptorów dopaminergicznych"},
   {"id":"c","text":"Inhibitory kotransportera sodowo-glukozowego typu 2"},
   {"id":"d","text":"Inhibitor glukagonopodobnego peptydu"},
   {"id":"e","text":"Agonistów receptorów PPAR-γ"}
 ]'::jsonb,
 'e',
 '**Pioglitazon** (i historyczny *rozyglitazon*, *troglitazon* — wycofany za hepatotoksyczność) = **TZD** (tiazolidinediony) — agoniści **jądrowego receptora PPAR-γ** → transkrypcja genów zwiększających wrażliwość na insulinę w tkance tłuszczowej, mięśniach, wątrobie. ↓ HbA1c o ~1%, **brak hipoglikemii** w monoterapii. NoP: **retencja płynów** (HF — *bezwzględne przeciwwskazanie*!), ↑ masy ciała (paradoksalnie u diabetyków), ↑ ryzyka złamań kości u kobiet, kontrowersyjne ↑ ryzyka raka pęcherza. *Inh. α-glukozydazy* — akarboza/miglitol; *SGLT2-i* — glifloziny; *GLP-1 agoniści* — semaglutyd, liraglutyd (nie *inhibitory* — to różnica vs. opcja D).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin');

-- OSTATNI rekord w VALUES kończy się );  — nie przecinkiem!

-- ============================================================
-- PO WSZYSTKICH INSERTACH — przelicz licznik dla wszystkich
-- dotkniętych tematów (cumulative dla całego egzaminu — 
-- 100 pytań po 3 batchach)
-- ============================================================

UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN (
             'FARM-01', 'FARM-02', 'FARM-03', 'FARM-04',
             'FARM-05', 'FARM-06', 'FARM-07', 'FARM-09',
             'FARM-10', 'FARM-12', 'FARM-13', 'FARM-14',
             'FARM-15', 'FARM-16', 'FARM-17'
           )
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
