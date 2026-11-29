-- ============================================================
-- BATCH: e_farm_lek_2025/2  ·  stoma-farmakologia
-- Pytania z egzaminu FARMA SUM 2025 LEKARSKI I termin (pyt. 48 + 51-100)
-- 36 unikalnych pytań po wyrzuceniu:
--   - duplikatów z lek-dent (Q59-67, Q76, Q78-80, Q66)
--   - Q77 (skip — niezgodność klucza z farm-13-004)
--   - Q88 (duplikat farm-05-009)
--   - Q58 (wewnętrzny duplikat farm-17-007 z batcha 1)
-- Topics dotknięte: FARM-01, 02, 03, 04, 05, 06, 08, 09, 13, 14, 15, 16, 17
-- Author: Claude                Date: 2026-05-19
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
VALUES

-- ====================== FARM-01 (1 pytanie) ======================

('farm-01-010', 'FARM-01',
 'Parametr NNT (number needed to treat):',
 '[
   {"id":"a","text":"Odzwierciedla efekt terapeutyczny daje interwencji bądź leku"},
   {"id":"b","text":"Wskazuje ilu pacjentów musi być poddanych danej terapii, aby uniknąć jednego niekorzystnego zdarzenia np. zgonu"},
   {"id":"c","text":"Wskazuje ilu pacjentów musi być poddanych danej terapii, aby wystąpiło jedno dodatkowe działanie niepożądane"},
   {"id":"d","text":"A i B"},
   {"id":"e","text":"A i C"}
 ]'::jsonb,
 'd',
 '**NNT (Number Needed to Treat)** — wskaźnik medycyny opartej na faktach (EBM): *ile pacjentów trzeba leczyć*, aby zapobiec **jednemu** niekorzystnemu zdarzeniu (zgon, udar, zawał, hospitalizacja). **Wzór: NNT = 1/ARR** (ARR = bezwzględna redukcja ryzyka). Im niższy NNT, tym skuteczniejszy lek (NNT=1 — wszyscy mają korzyść; NNT=200 — trzeba leczyć 200 osób żeby pomóc jednej). Odzwierciedla **efekt terapeutyczny** (A) **i ilu pacjentów leczyć** (B). Analogiczny wskaźnik dla NoP: **NNH (Number Needed to Harm)** — opcja C. Stąd A + B = D.',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-02 (1 pytanie) ======================

('farm-02-016', 'FARM-02',
 'Zaznacz zdanie fałszywe:',
 '[
   {"id":"a","text":"Antagoniści receptorów histaminowych H2 powinno się stosować w pojedynczej dawce na noc"},
   {"id":"b","text":"Omeprazol blokując wydzielanie kwasu solnego stymulowane pokarmem, a także wydzielanie pepsyny"},
   {"id":"c","text":"Lansoprazol hamuje aktywność pompy protonowej, nasila także procesy gojenia śluzówki żołądka"},
   {"id":"d","text":"Baklofen jest stosowany w leczeniu refluksu przełyku, ze względu na pobudzanie receptorów GABAB"},
   {"id":"e","text":"Mizoprostol jest analogiem prostaglandyny I₂"}
 ]'::jsonb,
 'e',
 '**Fałsz**: *Mizoprostol* jest analogiem **PGE1**, nie PGI2 (prostacykliny). **Mizoprostol** (Cytotec): (1) **gastroprotekcja** — ochrona błony śluzowej żołądka przy długoterminowych NLPZ (↑ wydzielania śluzu i HCO3-, ↓ HCl); (2) **położnictwo** — indukcja porodu, terminacja ciąży (z mifepristonem), poporodowe krwawienia maciczne. **Analogi PGI2 (prostacykliny)**: *epoprostenol*, *iloprost*, *treprostinil*, *selekspag* (agonista IP) — w **nadciśnieniu płucnym** (wazodylatacja, antyagregacja). Pozostałe A-D prawdziwe: H2-blokery działają najsilniej w nocy (dawka wieczorna); PPI hamują wydzielanie HCl + pepsynogenu; baklofen przez GABA-B obniża relaksację LES (↓ refluksu).',
 'Prostaglandyny',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-03 (4 pytania) ======================

('farm-03-023', 'FARM-03',
 'U pacjentów z astmą aspirynową przeciwwskazane jest stosowanie:',
 '[
   {"id":"a","text":"Kwasu acetylosalicylowego"},
   {"id":"b","text":"Indometacyna"},
   {"id":"c","text":"Paracetamolu"},
   {"id":"d","text":"Prawidłowe odpowiedzi A i B"},
   {"id":"e","text":"Prawidłowe odpowiedzi A, B i C"}
 ]'::jsonb,
 'd',
 '**Astma aspirynowa** (AERD — *Aspirin-Exacerbated Respiratory Disease*) = **triada Samtera**: polipy nosa + astma + nadwrażliwość na NLPZ. **Mechanizm**: hamowanie COX-1 → ↓ PGE2 (gastro-/bronchoprotekcyjna) + przesunięcie kwasu arachidonowego ku szlakowi **5-LOX** → ↑ leukotrienów cysteinylowych (LTC4, LTD4, LTE4) → silny skurcz oskrzeli + obrzęk śluzówki. **PRZECIWWSKAZANE wszystkie NLPZ COX-1**: *ASA*, *ibuprofen*, *naproksen*, **indometacyna**, ketoprofen. **Względnie bezpieczne**: *paracetamol* (słaba inhibicja COX-1, do 1000 mg), *koksyby* (selektywne COX-2 — celekoksyb, etorykoksyb). Stąd D = A + B. Leczenie: antagoniści leukotrienów (montelukast), ICS, w razie konieczności *desensytyzacja ASA*.',
 'NLPZ — COX-1/COX-2',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-03-024', 'FARM-03',
 'Do inhibitorów oksydazy ksantynowej należy:',
 '[
   {"id":"a","text":"Febuksostat"},
   {"id":"b","text":"Lesinurad"},
   {"id":"c","text":"Rasburykaza"},
   {"id":"d","text":"Prawidłowe odpowiedzi A i C"},
   {"id":"e","text":"Prawidłowe odpowiedzi A, B i C"}
 ]'::jsonb,
 'a',
 '**Inhibitory oksydazy ksantynowej (XO)**: (A) **febuksostat** (Adenuric) — *selektywny niepurynowy* inhibitor, ↓ kwasu moczowego silniej niż allopurynol (uwaga: kontrowersyjne ryzyko CV w trial CARES); **allopurynol** — *purynowy*, klasyczny, prolek aktywowany do *oksypurynolu*. Mechanizm: hipoksantyna → ksantyna → kwas moczowy (blokowane na ostatnich krokach) → ↓ syntezy kwasu moczowego → profilaktyka napadów dny i TLS. *Lesynurad* (B) — inhibitor **URAT1** (urikozurycznik, ↑ wydalania, nie ↓ syntezy). *Rasburykaza* (C) — rekombinowana **urikaza** (oksydaza moczanowa) → rozkłada *istniejący* kwas moczowy do allantoiny. Klucz wskazuje tylko **A** (jedynie febuksostat z opcji to inhibitor XO).',
 'Allopurynol i febuksostat',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-03-025', 'FARM-03',
 'Lekiem hamującym działanie interleukiny 6 (IL–6) jest:',
 '[
   {"id":"a","text":"Tocylizumab"},
   {"id":"b","text":"Anakinra"},
   {"id":"c","text":"Sarilumab"},
   {"id":"d","text":"Prawidłowe odpowiedzi A i C"},
   {"id":"e","text":"Prawidłowe odpowiedzi A, B i C"}
 ]'::jsonb,
 'd',
 '**Anty-IL6 biologiki** (interleukina-6 — kluczowa cytokina prozapalna w RZS, sepsie, GCA, COVID): **tocilizumab** (Actemra/RoActemra — humanizowane anty-IL6R, najczęściej używane), **sarilumab** (Kevzara — ludzkie anty-IL6R), *siltuksymab* (Sylvant — anty-IL6 *bezpośrednio*, w chorobie Castlemana). Wskazania: **RZS oporny na anti-TNF**, **olbrzymiokomórkowe zapalenie tętnic (GCA)**, **CRS** (cytokine release syndrome po terapii CAR-T), **COVID-19 ciężki** (REMAP-CAP). NoP: ↑ ryzyka zakażeń (TB, grzybice), **perforacja jelit** (PRZW w divertikulitis!), hepatotoksyczność, hiperlipidemia, neutropenia. *Anakinra* (B) — anty-IL1R (nie IL6!). Stąd A + C → odp. D.',
 'Biologiczne DMARDy',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-03-026', 'FARM-03',
 'Dla receptorów opioidowych nalokson jest:',
 '[
   {"id":"a","text":"agonistą pełnym"},
   {"id":"b","text":"agonistą częściowym"},
   {"id":"c","text":"odwrotnym agonistą"},
   {"id":"d","text":"odwrotnym antagonistą"},
   {"id":"e","text":"antagonistą"}
 ]'::jsonb,
 'e',
 '**Nalokson** (Narcan) — **czysty antagonista** receptorów opioidowych µ (oraz κ, δ), bez aktywności wewnętrznej. Wiąże się odwracalnie i szybko **wypiera agonistów** (morfinę, fentanyl, heroinę) → **natychmiastowe odwrócenie przedawkowania** opioidowego. Podawanie i.v./i.m./donosowo (spray Narcan, dostępny OTC w USA). **Krótki t½ (30–60 min)** → wymaga repetycji przy długodziałających opioidach (metadon, fentanyl) — pacjent może powtórnie zapaść w depresję oddechową! NoP: **ostry zespół odstawienia** u uzależnionych (tachykardia, HTN, drgawki, agresja, wymioty). *Naltrekson* — analog o dłuższym t½ (terapia uzależnień p.o.). *Nalmefen* — pochodna w uzależnieniu od alkoholu. *Odwrotny agonista* (C) — coś innego (działa na receptory z aktywnością konstytutywną).',
 'Antagoniści opioidowi',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-04 (6 pytań) ======================

('farm-04-020', 'FARM-04',
 'Do charakterystycznych objawów zatrucia substancjami o działaniu cholinergicznym nie należy:',
 '[
   {"id":"a","text":"Ślinotok"},
   {"id":"b","text":"Łzawienie"},
   {"id":"c","text":"Skurcze przewodu pokarmowego"},
   {"id":"d","text":"Tachykardia"},
   {"id":"e","text":"Nietrzymanie moczu"}
 ]'::jsonb,
 'd',
 '**Zatrucie cholinergiczne** (po inhibitorach AChE — *pestycydy organofosforowe i karbaminiany*, leki w Alzheimerze w przedawkowaniu, grzyby muskarynowe). Klasyczny zespół **SLUDGE/BBB**: **S**alivation (ślinotok — A), **L**acrimation (łzawienie — B), **U**rination (nietrzymanie moczu — E), **D**efecation, **G**I distress (skurcze GI — C, wymioty, biegunka), **E**mesis + **B**radycardia, **B**ronchospasm, **B**ronchorrhea. Plus zwężenie źrenic (mioza), wzmożona potliwość. **TACHYKARDIA** (D) — *nie pasuje* — w zatruciu cholinergicznym jest **bradykardia** (pobudzenie M2 serca przez nerw błędny). **Antidotum**: *atropina* (M-bloker) + *pralidoksym* (PAM, reaktywuje AChE w zatruciu organofosforanami, jeśli podany szybko — w pierwszych godzinach).',
 'Parasympatykomimetyki',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-04-021', 'FARM-04',
 'W zapobieganiu nawrotom krwawienia z żylaków przełyku zastosowanie mają:',
 '[
   {"id":"a","text":"Nieselektywne β-blokery"},
   {"id":"b","text":"Antagoniści receptora aldosteronowego"},
   {"id":"c","text":"Inhibitory konwertazy angiotensyny"},
   {"id":"d","text":"Sartany"},
   {"id":"e","text":"Niedihydropirydynowe blokery kanałów wapniowych"}
 ]'::jsonb,
 'a',
 '**Nieselektywne β-blokery** (*propranolol*, *nadolol*, *karwedilol* — α+β) — **profilaktyka pierwotna i wtórna krwawienia z żylaków przełyku** u pacjentów z marskością wątroby i nadciśnieniem wrotnym. **Mechanizm**: blokada **β1** → ↓ rzutu serca; blokada **β2** trzewnych naczyń → *wazokonstrykcja krezki* → ↓ napływu wrotnego → **↓ ciśnienia wrotnego**. **Selektywne β1-blokery NIE są tu skuteczne** — brak efektu β2-vasokonstrykcyjnego. Cel HVPG (gradient ciśnienia wrotnego) <12 mmHg lub ↓ o 20%. Inne metody profilaktyki: *opaski elastyczne endoskopowe* (EVL), TIPS przy nawrotach. Pozostałe leki z opcji (MRA, ACEI, ARB, CCB) **nie obniżają** istotnie ciśnienia wrotnego — niektóre używane w marskości z innych powodów (spironolakton na wodobrzusze).',
 'β-blokery nieselektywne',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-04-022', 'FARM-04',
 'Ślinotok, łzawienie, nietrzymanie moczu, wymioty i bradykardia mogą wystąpić w przypadku zatrucia:',
 '[
   {"id":"a","text":"Meskaliną"},
   {"id":"b","text":"Skopolaminą"},
   {"id":"c","text":"Kokainą"},
   {"id":"d","text":"Muskaryną"},
   {"id":"e","text":"Morfiną"}
 ]'::jsonb,
 'd',
 '**Zatrucie muskaryną** — toksyną grzybów *Inocybe* (włóknolist), *Clitocybe* (lejkówka). Muskaryna to **agonista receptorów M** → zespół cholinergiczny **SLUDGE/BBB**: **ślinotok**, **łzawienie**, **nietrzymanie moczu**, defekacja, **wymioty**, skurcze GI + **bradykardia** (M2 serca), bronchospasm, bronchorrhea, mioza. Początek 15–120 min od spożycia. **Antidotum**: *atropina* (M-bloker), wsparcie objawowe. *Meskalina* (A) — psychodelik z pejotlu, agonista 5-HT2A (halucynacje, ↑ HR, ↑ RR — *przeciwne* objawy!). *Skopolamina* (B) — antycholinergik (zespół przeciwny — *toxidrome antycholinergiczny*!). *Kokaina* (C) — sympatykomimetyk (tachykardia, mydriaza, HTN, hipertermia). *Morfina* (E) — opioid (mioza, depresja oddechowa, ale brak ślinotoku/łzawienia).',
 'Parasympatykomimetyki',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-04-023', 'FARM-04',
 'Do leków β-adrenolitycznych posiadających działanie naczyniorozszerzające należy:',
 '[
   {"id":"a","text":"Karwedilol"},
   {"id":"b","text":"Nebiwolol"},
   {"id":"c","text":"Metoprolol"},
   {"id":"d","text":"Prawidłowa odpowiedź A i B"},
   {"id":"e","text":"Prawidłowa odpowiedź B i C"}
 ]'::jsonb,
 'd',
 '**β-blokery z działaniem naczyniorozszerzającym**: (A) **karwedilol** — *α1-bloker + nieselektywny β-bloker* → wazodylatacja przez blokadę α1 + ↓ HR/kurczliwości; preferowany w **HFrEF** (badania COMET, COPERNICUS — przeżywalność). (B) **nebiwolol** — *β1-selektywny + agonistyczne działanie na β3* śródbłonka → ↑ uwalniania **NO** → wazodylatacja (unikalny mechanizm!). **Labetalol** (poza opcjami) — α+β jak karwedilol (kryzy nadciśnieniowe, HTN w ciąży). *Metoprolol* (C) — *czysty β1-selektywny*, bez efektu rozszerzającego naczynia (stąd nie pasuje). Stąd A + B → odp. D.',
 'β-blokery selektywne',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-04-024', 'FARM-04',
 'Do leków sympatykomimetycznych pobudzających głównie receptory β należy:',
 '[
   {"id":"a","text":"Adrenalina"},
   {"id":"b","text":"Noradrenalina"},
   {"id":"c","text":"Izoprenalina"},
   {"id":"d","text":"Dobutamina"},
   {"id":"e","text":"Prawidłowa odpowiedź C i D"}
 ]'::jsonb,
 'e',
 '**Sympatykomimetyki głównie β-adrenergiczne**: (C) **izoprenalina** (= izoproterenol) — *czysty agonista β1 + β2* (nieselektywny, **brak działania α**!) — historycznie w bradyarytmiach, dziś rzadziej (zastąpiona przez atropinę/stymulację); (D) **dobutamina** — *głównie β1* z minimalnym β2 i α1 → inotrop bez silnej wazokonstrykcji → idealny we **wstrząsie kardiogennym** i ostrej HF. *Adrenalina* (A) — pełna stymulacja α + β; *noradrenalina* (B) — *głównie α*, mało β (1. linia w sepsie!). Stąd C + D → odp. E. Inne β-agoniści: *salbutamol* (β2, astma), *terbutalina* (β2, tokoliza historyczna), *salmeterol*/*formoterol* (LABA).',
 'Agoniści adrenergiczni β',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-04-025', 'FARM-04',
 'Do objawów zatrucia atropiną nie należy:',
 '[
   {"id":"a","text":"Zaczerwienienie skóry"},
   {"id":"b","text":"Podwyższenie temperatury ciała"},
   {"id":"c","text":"Pobudzenie psychoruchowe"},
   {"id":"d","text":"Zwężenie źrenic"},
   {"id":"e","text":"Sucha skóra"}
 ]'::jsonb,
 'd',
 '**Zatrucie atropiną** (antycholinergik, M-bloker) — *toxidrome antycholinergiczny*, **przeciwny** do cholinergicznego: (A) **zaczerwienienie skóry** (rozszerzenie naczyń skórnych przez brak chłodzenia potem — *red as a beet*); (B) **hipertermia** (*hot as a hare* — brak parowania); (C) **pobudzenie/halucynacje/delirium** (*mad as a hatter*); (E) **sucha skóra/błony śluzowe** (*dry as a bone* — kserostomia, istotna stomatologicznie!); plus **mydriaza** (*blind as a bat* — blokada M3 mięśnia rzęskowego), retencja moczu, tachykardia. **ZWĘŻENIE źrenic = mioza** (D) — to **PRZECIWNY** objaw, charakterystyczny dla zatruć opioidami lub cholinergicznych. **Antidotum**: *fizostygmina* (inhibitor AChE *przechodzący BBB*, w przeciwieństwie do neostygminy).',
 'Antagoniści muskarynowi',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-05 (3 pytania) ======================

('farm-05-010', 'FARM-05',
 'Podczas leczenia doustnymi preparatami żelaza: 1. wyrównanie niedoborów powinno trwać maksymalnie 3 tygodnie 2. próba na krew utajoną w kale może wyjść fałszywie dodatnio 3. najczęstsze reakcje niepożądane to reakcje alergiczne 4. stosuje się wodorotlenek żelazowy 5. monitoruje się stężenie żelaza w surowicy co 7 dni. Prawidłowe odpowiedzi:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"1, 2, 3, 4"},
   {"id":"c","text":"tylko 2"},
   {"id":"d","text":"1, 3, 4, 5"},
   {"id":"e","text":"wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'c',
 'Sprawdźmy: **(1) fałsz** — leczenie żelazem trwa **3–6 miesięcy** (po normalizacji Hb kontynuować ~3 mies. dla uzupełnienia magazynów ferrytyny), nie 3 tygodnie. **(2) prawda** — żelazo p.o. zaciemnia stolec (czarne, smolisto wyglądające) → **fałszywie dodatni test na krew utajoną**! Klinicznie istotne — odstawić Fe 3 dni przed badaniem. **(3) fałsz** — najczęstsze NoP to **GI** (nudności, zaparcia, bóle brzucha, biegunki — często powodują odstawienie!), *nie alergiczne*. **(4) fałsz** — używa się **soli żelaza dwuwartościowego (Fe2+)**: *siarczan*, *fumaran*, *glukonian* (lepsze wchłanianie niż Fe3+ wodorotlenek). **(5) fałsz** — monitoruje się **Hb + ferrytynę** co 2–4 tygodnie, nie żelazo w surowicy co 7 dni. Stąd **tylko 2** → C.',
 'Żelazo',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-05-011', 'FARM-05',
 'Do leków przeciwpłytkowych nie należy:',
 '[
   {"id":"a","text":"Eptyfibatyd"},
   {"id":"b","text":"Klopidogrel"},
   {"id":"c","text":"Kwas acetylosalicylowy"},
   {"id":"d","text":"Prasugrel"},
   {"id":"e","text":"Biwalirudyna"}
 ]'::jsonb,
 'e',
 '**Biwalirudyna** (Angiomax) — bezpośredni inhibitor **trombiny (IIa)** podawany **i.v.**, alternatywa heparyny w PCI u pacjentów z *HIT* (heparyno-indukowana trombocytopenia) lub jako antykoagulant standardowy w niektórych protokołach PCI. To **antykoagulant**, **NIE lek przeciwpłytkowy**. **Leki przeciwpłytkowe (antyagreganty)**: (A) **eptyfibatyd** — antagonista **GP IIb/IIIa** i.v.; (B) **klopidogrel** — inhibitor **P2Y12** (tienopirydyna, prolek wymagający CYP2C19!); (C) **ASA** — nieodwracalny inhibitor COX-1 płytek → ↓ TXA2; (D) **prasugrel** — tienopirydyna nowsza, prolek aktywowany szybciej i bardziej przewidywalnie, silniejszy niż klopidogrel. Inne antykoagulanty bezpośrednie IIa: *argatroban*, *lepirudyna*, *dabigatran* (DOAC p.o.).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-05-012', 'FARM-05',
 'Działanie przeciwkrzepliwe heparyny niefrakcjonowanej można odwrócić podając:',
 '[
   {"id":"a","text":"Kwas foliowy"},
   {"id":"b","text":"Acetylocysteinę"},
   {"id":"c","text":"Siarczan protaminy"},
   {"id":"d","text":"Koncentrat aktywowanych czynników zespołu protrombiny"},
   {"id":"e","text":"Idarucyzumab"}
 ]'::jsonb,
 'c',
 '**Siarczan protaminy** — białko zasadowe (pierwotnie izolowane z mleczek rybich!) → wiąże się elektrostatycznie z kwaśną cząsteczką **heparyny niefrakcjonowanej (UFH)** → kompleks nieaktywny → **całkowite odwrócenie** antykoagulacji. **Dawkowanie**: ~1 mg protaminy na 100 j heparyny podanej w ostatniej godzinie. Działa też częściowo na **LMWH** (~60% odwrócenia anty-Xa), **nie działa** na *fondaparynuks* ani DOAC. **NoP**: anafilaksja (uwaga: alergia na ryby, mężczyźni po wazektomii → mogą mieć przeciwciała anty-protaminowe!), hipotensja przy szybkim wlewie i.v., bradykardia. Inne odtrutki: *idarucyzumab* (E) — Fab anty-dabigatran; *andeksanet alfa* — odwrócenie DOAC Xa (apiksaban, rywaroksaban); *witamina K* — VKA; *PCC/Kcentra* (D) — pilne odwrócenie VKA przy krwawieniu.',
 'Odwracanie antykoagulacji',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-06 (2 pytania) ======================

('farm-06-017', 'FARM-06',
 'Do leków działających bezpośrednio na oś renina–angiotensyna–aldosteron nie należy:',
 '[
   {"id":"a","text":"Aliskiren"},
   {"id":"b","text":"Kaptopryl"},
   {"id":"c","text":"Eptyfibatyd"},
   {"id":"d","text":"Eplerenon"},
   {"id":"e","text":"Losartan"}
 ]'::jsonb,
 'c',
 '**Leki działające bezpośrednio na oś RAA**: (A) **aliskiren** — bezpośredni inhibitor reniny (najwyższy poziom kaskady); (B) **kaptopryl** — ACEI (inhibitor konwertazy angiotensyny); (D) **eplerenon** — antagonista MR aldosteronu (najniższy poziom); (E) **losartan** — sartan/ARB (antagonista receptora AT1 dla ang II). **Eptyfibatyd** (C) — antagonista **GP IIb/IIIa** na płytkach → **antyagregant**, *nie ma związku z RAA*. Inne leki RAA: *spironolakton* (nieselektywny MR), *ramipryl*, *enalapryl*, *peryndopryl* (ACEI), *walsartan*, *telmisartan*, *kandesartan* (sartany), *finerenon* (nowy niesteroidowy MRA — nefroprotekcyjny w cukrzycowej chorobie nerek), *sakubitryl* (z walsartanem = **ARNI**).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-06-018', 'FARM-06',
 'Do wskazań do stosowania inhibitorów konwertazy angiotensyny nie należy:',
 '[
   {"id":"a","text":"Nadciśnienie tętnicze"},
   {"id":"b","text":"Przewlekła niewydolność serca"},
   {"id":"c","text":"Przebyta zawał serca"},
   {"id":"d","text":"Obrzęk naczynioruchowy"},
   {"id":"e","text":"Nefropatia cukrzycowa"}
 ]'::jsonb,
 'd',
 '**Wskazania ACEI**: (A) **HTN** — 1. linia razem z CCB, tiazydami, sartanami; (B) **HFrEF** — *1. linia* (poprawa przeżycia w klasycznych badaniach SOLVD, CONSENSUS); (C) **po zawale serca** (zwłaszcza z dysfunkcją LV — *Ramipril* w trial AIRE!) — poprawa remodelingu LV; (E) **nefropatia cukrzycowa/proteinuria** — efekt nefroprotekcyjny (ACEI/ARB pierwszy wybór). **Obrzęk naczynioruchowy** (D) — to **PRZECIWWSKAZANIE BEZWZGLĘDNE** do ACEI, *nie wskazanie!* Mechanizm obrzęku: ↑ bradykininy (ACE też ją degraduje) → naczynia rozszerzone + przepuszczalność. Częściej u Afroamerykanów (~5×), kobiet. **Uwaga stomatologiczna**: obrzęk obejmuje wargi, język, krtań — może komplikować zabiegi! Jeśli ACEI-indukowany — przejście na *sartany* (mniejsze ryzyko).',
 'ACEI',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-08 (3 pytania) ======================

('farm-08-003', 'FARM-08',
 'Które z poniższych stwierdzeń dotyczących olanzapiny jest fałszywe:',
 '[
   {"id":"a","text":"Należy do neuroleptyków atypowych"},
   {"id":"b","text":"Ma zastosowanie w leczeniu schizofrenii"},
   {"id":"c","text":"Może prowadzić do rozwoju zespołu metabolicznego"},
   {"id":"d","text":"Charakteryzuje się selektywnym działaniem na receptory dopaminowe D₂"},
   {"id":"e","text":"Wiąże się z niewielkimi objawami ubocznymi pozapiramidowymi"}
 ]'::jsonb,
 'd',
 '**Olanzapina** (Zyprexa) — atypowy neuroleptyk II generacji. **Fałszywe D**: olanzapina **NIE jest selektywna dla D2** — to *antagonista wielu receptorów* (*multi-acting receptor targeted agent*, MARTA): **D2, D3, D4, 5-HT2A/2C, H1, M1-5, α1**. Selektywne D2 to klasyczne neuroleptyki (haloperidol, flupentyksol). Pozostałe **prawdziwe**: (A) atypowy ✓; (B) leczenie schizofrenii, ChAD, ostrej manii, dodatkowo CINV ✓; (C) **zespół metaboliczny** — przyrost masy, dyslipidemia, insulinooporność — *najgorzej z atypowych* razem z klozapiną; (E) niewielkie EPS (zaleta atypowych — mniej D2 prążkowia). **Lybalvi** (olanzapina + samidorfan) — łagodzi przyrost masy. NoP: **sedacja, kserostomia (stomatolog!)**, ginekomastia, agranulocytoza (rzadko).',
 'Neuroleptyki atypowe',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-08-004', 'FARM-08',
 'Pochodną amfetaminy, stosowaną u dzieci z ADHD jest:',
 '[
   {"id":"a","text":"Klonidyna"},
   {"id":"b","text":"Metylofenidat"},
   {"id":"c","text":"Naltrekson"},
   {"id":"d","text":"Baklofen"},
   {"id":"e","text":"Paroksetyna"}
 ]'::jsonb,
 'b',
 '**Metylofenidat** (Ritalin, Concerta, Medikinet) — pochodna **amfetaminy**, *inhibitor wychwytu zwrotnego dopaminy i noradrenaliny* (DAT/NET) → ↑ DA + NE w korze przedczołowej → poprawa uwagi, kontroli impulsów, koncentracji. **1. linia w ADHD** u dzieci ≥6 r.ż. i dorosłych. NoP: bezsenność (nie podawać po południu!), ↓ apetytu, ↑ HR i RR (uwaga z chorobami serca!), tiki, *paradoksalne uspokojenie u ADHD*. Klasyfikowany jako **substancja psychotropowa** (recepta Rpw, kontrolowana!). Alternatywy: *amfetamina/lisdeksamfetamina* (też stymulanty); *atomoksetyna* (czysty NRI, **nieuzależniający** — bez kontrolowanej recepty); *guanfacyna* (Intuniv) i *klonidyna* — α2-agoniści (preparaty ER w ADHD jako adjuwant lub monoterapia). *Klonidyna* (A) — używana w ADHD, ale jako α2-agonista, *nie amfetamina*. *Naltrekson*, *baklofen*, *paroksetyna* — inne wskazania.',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-08-005', 'FARM-08',
 'Hemodializa nie powinna być stosowana w zatruciach:',
 '[
   {"id":"a","text":"Metanolem"},
   {"id":"b","text":"Glikolem etylenowym"},
   {"id":"c","text":"Węglanem flu"},
   {"id":"d","text":"Kwasem walproinowym"},
   {"id":"e","text":"Diazepamem"}
 ]'::jsonb,
 'e',
 '**Hemodializa skuteczna w zatruciach** lekami spełniającymi 3 kryteria (*reguła ISTE*): mała cząsteczka, hydrofilność, niska Vd, niski stopień wiązania z białkami. (A) **metanol** — toksyczne metabolity (formaldehyd, kw. mrówkowy) — *odtrutka: fomepizol/etanol + dializa*; (B) **glikol etylenowy** — metabolity (glikoaldehyd → kw. szczawiowy) — *to samo postępowanie*; (C) **lit (węglan litu)** — wąski indeks terapeutyczny, mała cząsteczka łatwo dializowana, podstawowa metoda w ciężkim zatruciu (litemia >4 mmol/l); (D) **kwas walproinowy** w masywnym przedawkowaniu. **Diazepam (E)** — **NIE dializowalny**: bardzo lipofilny + **99% wiązania z białkami osocza** (albumina) + **duża Vd** → frakcja wolna w krwi minimalna. **Odtrutka**: *flumazenil* (antagonista BZD), ale ostrożnie u uzależnionych — może wywołać drgawki!',
 'Benzodiazepiny',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-09 (2 pytania) ======================

('farm-09-011', 'FARM-09',
 'Wskaż zdanie prawdziwe dotyczące anestetyków wziewnych:',
 '[
   {"id":"a","text":"im większy współczynnik podziału olej/gaz, tym mniejsza siła działania leku"},
   {"id":"b","text":"im wyższy współczynnik podziału olej/gaz, tym wyższe minimalne stężenie pęcherzykowe (MAC) wymagane do uzyskania znieczulenia"},
   {"id":"c","text":"podtlenek azotu, który ma MAC = 1,01 atmosfery, może być używany jako jedyny lek w mieszaninie oddechowej w uzyskiwaniu znieczulenia ogólnego"},
   {"id":"d","text":"anestetyki z niskim współczynnikiem podziału krew/gaz indukują znieczulenie szybciej, niż te z wysokim"},
   {"id":"e","text":"współczynnik podziału olej/gaz ma znikomy wpływ na siłę działania anestetyków"}
 ]'::jsonb,
 'd',
 'Dwa kluczowe parametry anestetyków wziewnych: **(1) Współczynnik podziału krew/gaz (λ)** — *rozpuszczalność w krwi*. **Niski λ → mało rozpuszcza się we krwi → szybkie osiągnięcie ciśnienia cząstkowego w mózgu = SZYBKA INDUKCJA i WYBUDZANIE**. Przykłady: *desfluran* (0.45), *N2O* (0.47), *sewofluran* (0.65); wolniejsze: *izofluran* (1.4), *halotan* (2.3). Stąd **D prawda**. **(2) Współczynnik olej/gaz** — *lipofilność, siła działania*. **Wyższy olej/gaz → niższe MAC → silniejszy lek** (więc A, B, E błędne). **MAC** = stężenie pęcherzykowe powodujące brak reakcji ruchowej u 50% pacjentów. C błąd — *N2O ma MAC ~105%* (nie 1.01) → praktycznie niemożliwe użycie jako *jedynego* anestetyku (uzyskać sam MAC byłoby nie do osiągnięcia w mieszaninie z O2).',
 'Wziewne anestetyki',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-09-012', 'FARM-09',
 'Wskaż zdanie prawdziwe dotyczące etomidatu:',
 '[
   {"id":"a","text":"jest to długo działający anestetyk, wywołujący szybką indukcję znieczulenia"},
   {"id":"b","text":"nie wywołuje on depresyjnego wpływu na czynność serca i układu oddechowego"},
   {"id":"c","text":"powoduje niepamięć następczą"},
   {"id":"d","text":"wykazuje korzystne własności przeciwlękowe"},
   {"id":"e","text":"wywołuje efekt miorelaksacyjny, dzięki któremu można zastosować mniej związków zwiotczających mięśnie"}
 ]'::jsonb,
 'b',
 '**Etomidat** (Hypnomidate) — *krótkodziałający* anestetyk i.v. imidazolowy, agonista GABA-A. **Główna zaleta**: **minimalny wpływ depresyjny na układ sercowo-naczyniowy i oddechowy** → idealny u pacjentów **niestabilnych hemodynamicznie** (wstrząs, OZW, podeszły wiek, ciężka HF). Stąd B. *Krótki t½* (A błąd — to *krótkodziałający*, nie długo), używany do **indukcji** (nie podtrzymania). **NoP**: **supresja kory nadnerczy** (hamuje 11β-hydroksylazę → ↓ kortyzolu — **BEZWZGLĘDNE PRZW w sepsie**!), *mioklonie* podczas indukcji (~30%), ból w miejscu wstrzyknięcia, nudności/wymioty pooperacyjne. **Brak**: niepamięci następczej (C błąd), właściwości przeciwlękowych (D błąd — to BZD), efektu miorelaksacyjnego (E błąd — wręcz mioklonie!).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-13 (2 pytania) ======================

('farm-13-013', 'FARM-13',
 'Do działań niepożądanych daptomycyny zaliczymy: 1. Osutkę 2. Zapalenie żyły w miejscu podania 3. Niedokrwistość 4. Spadek ciśnienia tętniczego 5. Świąd skóry. Prawidłowe odpowiedzi:',
 '[
   {"id":"a","text":"1, 2, 5"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"1, 4, 5"},
   {"id":"d","text":"1, 3, 4, 5"},
   {"id":"e","text":"1, 2, 3, 4, 5"}
 ]'::jsonb,
 'e',
 '**Daptomycyna** (Cubicin) — *cykliczny lipopeptyd* o unikalnym mechanizmie: wbija się w błonę komórkową bakterii Gram(+) → depolaryzacja → śmierć komórki (działa też na **nieaktywne, niedzielące się** bakterie — zaleta!). **Wskazania**: ciężkie zakażenia Gram(+) — *MRSA bakteriemia/IE*, *VRE*, infekcje skóry i tkanek miękkich. **NIE działa w zapaleniu płuc** — *surfaktant pęcherzykowy inaktywuje* daptomycynę! NoP: (1) **osutka**, (2) zapalenie żyły w m. podania, (3) **anemia/trombocytopenia**, (4) hipotensja, (5) świąd — wszystkie 1-5 → odp. **E**. Plus **ważne**: **miopatia z ↑ CK** → monitorować CK co tydzień, odstawić jeśli >5× ULN, **PRZW łączenie ze statynami**! Rzadkie ale poważne: **eozynofilowe zapalenie płuc** (uwaga!).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-13-014', 'FARM-13',
 'Który spośród wymienionych leków nie jest stosowany jako lek przeciwbakteryjny podczas biegunki:',
 '[
   {"id":"a","text":"Nifuroksazyd"},
   {"id":"b","text":"Ryfaksymina"},
   {"id":"c","text":"Cyprofloksacyna"},
   {"id":"d","text":"Furazydyna"},
   {"id":"e","text":"Azytromycyna"}
 ]'::jsonb,
 'd',
 '**Furazydyna** — pochodna nitrofuranu, **koncentruje się w moczu** (jak nitrofurantoina) → stosowana w **zakażeniach układu moczowego** (UTI, zwłaszcza niepowikłane zapalenie pęcherza). **NIE działa systemowo i NIE jest skuteczna w biegunce**. **Leki przeciwbakteryjne stosowane w biegunce**: (A) **nifuroksazyd** — nitrofuran *niewchłaniający się*, działa lokalnie w jelicie (E. coli enterotoksyczna, Salmonella, Shigella); (B) **ryfaksymina** — minimalnie wchłaniana, lokalna w jelicie, w **biegunce podróżnych** (1. linia w wielu protokołach), *encefalopatii wątrobowej*, *IBS-D*; (C) **cyprofloksacyna** — fluorochinolon w *Shigella*, *Salmonella*, *Campylobacter* (rosnąca oporność!); (E) **azytromycyna** — makrolid w *Campylobacter* (1. wybór w podróżach do Azji ze wzg. oporności na chinolony), *cholera*.',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-14 (2 pytania) ======================

('farm-14-012', 'FARM-14',
 'Do inhibitorów reduktazy dihydrofolianu zaliczymy:',
 '[
   {"id":"a","text":"Metronidazol"},
   {"id":"b","text":"Lumefantrynę"},
   {"id":"c","text":"Proguanil"},
   {"id":"d","text":"Meflochinę"},
   {"id":"e","text":"Kaspofunginę"}
 ]'::jsonb,
 'c',
 '**Proguanil** — *prolek* metabolizowany przez **CYP2C19** do **cykloguanilu**, *inhibitor reduktazy dihydrofolianu (DHFR)* zarodźca malarii (*Plasmodium*) → blokuje syntezę kwasu folinowego → ↓ tymidylanu i nukleotydów purynowych → śmierć pasożyta. Używany w **profilaktyce malarii**: z atowakwonem = **Malarone** (codziennie, tylko 1 tydzień po powrocie z obszaru endemicznego — wygodne!). *Metronidazol* (A) — działa przez generowanie wolnych rodników (Trichomonas, ameba, Giardia, beztlenowce); *lumefantryna* (B) — partner artemisininy w ACT (artemether+lumefantryna = *Coartem*); *meflochina* (D) — schizontocyd krwinkowy, NoP psychiatryczne; *kaspofungina* (E) — echinokandyna antyfungalna. **Inne inhibitory DHFR**: *trimetoprim* (bakterie, w SMX), *pirymetamina* (toxo + malaria), *metotreksat* (DHFR ssaczy — RZS, nowotwory).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-14-013', 'FARM-14',
 'W leczeniu toksoplazmozy i leiszmaniozy stosuje się połączenie:',
 '[
   {"id":"a","text":"Sulfadiazyny z pirymetaminą"},
   {"id":"b","text":"Sulfametoksazolu z trimetoprymem"},
   {"id":"c","text":"Sulfadoksyny z pirymetaminą"},
   {"id":"d","text":"Sulfametoksazolu z iklaprymem"},
   {"id":"e","text":"Sulfadiazyny z kwasem folinowym"}
 ]'::jsonb,
 'a',
 '**Toksoplazmoza** (*Toxoplasma gondii*) — wrodzona lub u immunoosłabionych (np. AIDS — *toxo mózgu*). **Leczenie 1. linii**: **sulfadiazyna + pirymetamina** — oba *inhibitory szlaku folianów* u pasożyta. **Sulfa** blokuje syntazę dihydropteroinową (PABA → kw. dihydropteroinowy); **pirymetamina** blokuje DHFR (dihydrofolian → tetrahydrofolian) → *podwójna blokada* syntezy folianów → ↓ syntezy DNA pasożyta. **Obowiązkowo dodać kwas folinowy (leukoworyna)** dla ochrony ludzkiego szpiku kostnego — pirymetamina szkodzi też ludzkiej DHFR. **Leiszmanioza**: dawniej *pentamidyna*, *antymon (stiboglukonian)*, dziś **liposomalna amfoterycyna B** (1. wybór trzewnej formy) lub *miltefosyna* (jedyna doustna!). Sulfa+pirymetamina kiedyś też w leiszmaniozie. Stąd A. *Sulfa+TMP* (B = kotrimoksazol) — drugi wybór w toxo u HIV. *Sulfadoksyna+pirymetamina* (C, *Fansidar*) — malaria. *Sulfa+kw. folinowy* (E) — niekomplet (brak pirymetaminy).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-15 (4 pytania) ======================

('farm-15-005', 'FARM-15',
 'Do leków hamujących wydzielanie kwasu solnego należą wszystkie poniższe z wyjątkiem:',
 '[
   {"id":"a","text":"Inhibitorów pompy protonowej"},
   {"id":"b","text":"Antagonistów receptorów histaminowych H₂"},
   {"id":"c","text":"Antagonistów receptorów muskarynowych M₁"},
   {"id":"d","text":"Antagonistów receptorów dopaminowych D₂"},
   {"id":"e","text":"Analogów prostaglandyn"}
 ]'::jsonb,
 'd',
 '**Leki hamujące wydzielanie HCl** w żołądku: (A) **PPI** — *nieodwracalna* blokada H+/K+-ATPazy komórek okładzinowych (omeprazol, pantoprazol, lansoprazol — sufiks -prazol); (B) **antagoniści H2** — *blokada receptora H2 histaminowego* na komórkach okładzinowych (cymetydyna, ranitydyna wycofana, famotydyna, nizatydyna); (C) **antagoniści M1 muskarynowi** — *pirenzepina*, *telenzepina* (historyczne — blokowały M1 komórek ECL → ↓ histaminy → ↓ HCl); (E) **analogi prostaglandyn** — *mizoprostol* (PGE1) → ↓ cAMP w komórkach okładzinowych + ↑ wydzielania śluzu/HCO3-. **Antagoniści D2** (D) — to **leki PROKINETYCZNE** (*metoklopramid*, *domperydon*, *itopryd*), pobudzają motorykę GI ale **NIE hamują wydzielania HCl** (działają na splot mięśniowy jelita, nie komórki okładzinowe). Stąd D.',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-15-006', 'FARM-15',
 'Mechanizm działania soraprazanu polega na:',
 '[
   {"id":"a","text":"Niekompetycyjnym i nieodwracalnym blokowaniu pompy protonowej"},
   {"id":"b","text":"Kompetycyjnym i nieodwracalnym blokowaniu pompy protonowej"},
   {"id":"c","text":"Kompetycyjnym i odwracalnym blokowaniu pompy protonowej"},
   {"id":"d","text":"Kompetycyjnym blokowaniu receptorów H2"},
   {"id":"e","text":"Niekompetycyjnym blokowaniu receptorów H2"}
 ]'::jsonb,
 'c',
 '**Soraprazan** — przedstawiciel nowej klasy **P-CAB** (*Potassium-Competitive Acid Blocker*): **kompetycyjnie i odwracalnie** blokuje H+/K+-ATPazę przez konkurencję z K+ o miejsce wiązania. W przeciwieństwie do PPI: (1) **szybki początek działania** — pełen efekt już po 1. dawce (PPI wymagają 3–5 dni); (2) **niezależny od pH żołądka** (PPI muszą się aktywować w kwasie — stąd trzeba je brać na czczo); (3) **długie działanie** — *24 h* po jednej dawce. Inni P-CAB: **wonoprazan** (Vocastat — Japonia, używany w eradykacji *H. pylori*, GERD, refluksowym zapaleniu przełyku). Pozostałe opisy błędne: **PPI** to *niekompetycyjne* (kowalencyjne) i *nieodwracalne* blokery pompy (A, B); **H2-blokery** (D, E) — kompetycyjne, ale na receptor H2, nie pompę protonową.',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-15-007', 'FARM-15',
 'Wybierz zestaw leków działających spazmolitycznie:',
 '[
   {"id":"a","text":"Metoklopramid, Klonidyna, Baklofen"},
   {"id":"b","text":"Atropina, Papaweryna, Loperamid"},
   {"id":"c","text":"Hioscyna, Drotaweryna, Papaweryna"},
   {"id":"d","text":"Neospasmina, Eluksadolina, Olej rycynowy"},
   {"id":"e","text":"Glikozydy oksytantrachinonowe, Drotaweryna, Loperamid"}
 ]'::jsonb,
 'c',
 '**Spazmolityki** (leki rozkurczające mm. gładkie GI / dróg moczowych / żółciowych) — 3 mechanizmy: **(1) Antycholinergiczne (M-blokery)**: *hioscyna butylobromek* (Buscopan, Scopolan), *atropina*, *pirenzepina*. **(2) Bezpośrednie (myotropowe)**: *drotaweryna* (No-Spa — *flagowy spazmolityk w Polsce*) — inhibitor PDE4 mm. gładkich; *papaweryna* — niespecyficzny inhibitor PDE (historyczny); *mebeweryna* — selektywna na jelito. **(3) Inne**: *eluksadolina* (mieszany agonista µ/κ + antagonista δ w IBS-D), *trimebutyna* (modulator opioidowy). Klucz **C** zawiera 3 klasyczne spazmolityki. W pozostałych miesza się z różnymi grupami: *metoklopramid* — prokinetyk (*przeciwne działanie* — ↑ motoryki!); *loperamid* — przeciwbiegunkowy (obwodowy µ-agonista); *olej rycynowy* — *laxativum stymulujące* (też przeciwnie!).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-15-008', 'FARM-15',
 'Leki z wyboru, stosowanym w chorobie Wilsona jest:',
 '[
   {"id":"a","text":"Penicylina"},
   {"id":"b","text":"Penicylamina"},
   {"id":"c","text":"Penicylina V"},
   {"id":"d","text":"Pentaerytrytol"},
   {"id":"e","text":"Pentetynat α-2A"}
 ]'::jsonb,
 'b',
 '**Choroba Wilsona** — autosomalna recesywna, mutacja **ATP7B** → zaburzenie wydalania miedzi z żółcią → akumulacja Cu w wątrobie (marskość), mózgu (objawy psychiczne/ruchowe), rogówce (**pierścień Kaysera-Fleischera** patognomoniczny!). **Leczenie 1. linii**: **D-penicylamina** — chelator miedzi (i innych metali ciężkich: ołów, rtęć, złoto, arsen). Wiąże Cu → kompleks wydalany z moczem. **NoP**: nefropatia (zespół nerczycowy!), pancytopenia, *zespół Stevensa-Johnsona*, **supresja smaku/dysgeuzja** (zaburzenia stomatologiczne!), niedobór wit. B6 (suplementować pirydoksynę), zaostrzenie objawów neurologicznych na początku terapii. **Alternatywy**: *trientine* (chelator), *cynk* (blokuje wchłanianie Cu w jelicie — preferowany w bezobjawowych, dzieci, ciąża), *tetratiomolibdenian*. *Penicylina* (A) — antybiotyk (zupełnie inny!); *Penicylina V* (C) — fenoksymetylopenicylina (antybiotyk p.o.).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-16 (3 pytania) ======================

('farm-16-008', 'FARM-16',
 'Wskaż prawdziwe stwierdzenie dotyczące środków stosowanych w celu czasowego zahamowania owulacji:',
 '[
   {"id":"a","text":"Mechanizmy działania preparatów dwuskładnikowych i jednoskładnikowych są takie same"},
   {"id":"b","text":"Skuteczność preparatów jednoskładnikowych jest wyższa niż dwuskładnikowych"},
   {"id":"c","text":"Preparaty dwuskładnikowe najczęściej stosuje się codziennie, bez przerwy"},
   {"id":"d","text":"Preparaty jednoskładnikowe wywierają działanie zarówno antykoncepcyjne jak i antyimplantacyjne"},
   {"id":"e","text":"Preparaty jednoskładnikowe są przeciwwskazane u kobiet palących po 35 roku życia ze względu na ryzyko powikłań zakrzepowo-zatorowych"}
 ]'::jsonb,
 'd',
 '**Antykoncepcja hormonalna**: **(1) Dwuskładnikowa (COC — combined oral contraceptive)**: estrogen + gestagen. **Główny mechanizm: hamowanie owulacji** przez supresję LH/FSH; dodatkowo zagęszczenie śluzu szyjki i zmiany endometrium. Stosowane 21+7 dni (cykl z przerwą na krwawienie). **(2) Jednoskładnikowa (POP — progestin-only pill, „minitabletka")**: tylko gestagen (dezogestrel, lewonorgestrel). Mechanizm: (a) **zagęszczenie śluzu** szyjki — bariera dla plemników; (b) **zmiana endometrium → działanie antyimplantacyjne** (utrudnia zagnieżdżenie!); (c) niekonsekwentne hamowanie owulacji. Stąd **D prawda**. Pozostałe błędne: A — mechanizmy *różne* (głównie supresja LH vs. lokalne efekty); B — *odwrotnie*, COC skuteczniejsze (PI ~0.3 vs 0.5); C — z przerwą; E — *odwrotnie*, to **DWUSKŁADNIKOWE** są PRZW u palaczek >35 r.ż. (estrogen → ↑ zakrzepicy), POP można!',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-16-009', 'FARM-16',
 'Czystym antagonistą receptorów estrogenowych jest:',
 '[
   {"id":"a","text":"Klomifen"},
   {"id":"b","text":"Ospemifen"},
   {"id":"c","text":"Raloksyfen"},
   {"id":"d","text":"Tamoksyfen"},
   {"id":"e","text":"Fulwestrant"}
 ]'::jsonb,
 'e',
 '**Fulwestrant** (Faslodex) — **czysty antagonista receptora estrogenowego (ER)** klasy **SERD** (*Selective Estrogen Receptor Degrader*): wiąże ER → indukuje **degradację receptora** (nie tylko blokadę). **Brak działania agonistycznego** w żadnej tkance. Stosowany w **HR+ raku piersi po menopauzie**, zwłaszcza w **progresji po inhibitorach aromatazy** (sekwencja: AI → fulwestrant ± CDK4/6 inh). Podawany **i.m. 1×/miesiąc** (długo działa). *Tamoksyfen* (D), *raloksyfen* (C), *klomifen* (A), *ospemifen* (B) — **SERM-y** (*Selective Estrogen Receptor Modulators*) — działają **agonistycznie w jednej tkance, antagonistycznie w innej**: *raloksyfen* (agonista ER w kości → osteoporoza pomeno; antagonista w piersi → prewencja raka); *tamoksyfen* (antagonista ER w piersi; **agonista w endometrium → ryzyko raka endometrium!**); *klomifen* — agonista podwzgórza (↑ FSH/LH → indukcja owulacji w niepłodności).',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-16-010', 'FARM-16',
 'Inhibitorem 5α-reduktazy testosteronu jest:',
 '[
   {"id":"a","text":"Finasteryd"},
   {"id":"b","text":"Cyproteron"},
   {"id":"c","text":"Nilutamid"},
   {"id":"d","text":"Klomifen"},
   {"id":"e","text":"Sermorelinę"}
 ]'::jsonb,
 'a',
 '**Finasteryd** (Propecia 1 mg, Proscar 5 mg) — *inhibitor 5α-reduktazy typu II* → blokuje konwersję **testosteronu → dihydrotestosteron (DHT)** (silniejszy androgen, działa głównie w prostacie, mieszkach włosowych, skórze). **Wskazania**: (1) **łysienie androgenowe** mężczyzn (1 mg/dobę); (2) **łagodny przerost prostaty (BPH)** (5 mg/dobę). **Dutasteryd** (Avodart) — inhibitor 5α-reduktazy *typu I i II* → silniejsza supresja DHT. **NoP**: dysfunkcje seksualne (↓ libido, impotencja, ↓ objętości ejakulatu — ~5-10%, częściowo *trwałe* po odstawieniu — *post-finasteride syndrome*), ginekomastia, depresja. **Redukuje PSA o ~50%** — uwaga przy interpretacji w skriningu raka prostaty! **PRZW**: kobiety w ciąży (teratogenne — *pseudohermafrodytyzm* płodów męskich, anomalie genitaliów). *Cyproteron* (B), *nilutamid* (C), *flutamid*, *bikalutamid* — **antagoniści receptora androgenowego** (rak prostaty); *klomifen* (D) — anty-ER w niepłodności; *sermorelina* — analog GHRH.',
 NULL,
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

-- ====================== FARM-17 (3 pytania) ======================

('farm-17-008', 'FARM-17',
 'Wskaż nieprawdziwe stwierdzenie dotyczące bisfosfonianów:',
 '[
   {"id":"a","text":"Wskazane są w leczeniu osteoporozy"},
   {"id":"b","text":"Wskazane są w leczeniu hiperkalcemii wywołanej osteolitycznymi przerzutami do kości"},
   {"id":"c","text":"Doustne bisfosfoniany powinny być stosowane na czczo"},
   {"id":"d","text":"Lek należy obficie popić wodą, w celu uniknięcia owrzodzeń przełyku"},
   {"id":"e","text":"Najsilniejsze działanie wykazuje kwas etydronowy"}
 ]'::jsonb,
 'e',
 '**Bisfosfoniany** hamują **osteoklasty** (przez interferencję ze szlakiem mewalonianowym lub indukcję apoptozy) → ↓ resorpcji kości. Klasy o **rosnącej sile działania**: **(1) bez azotu** (*non-nitrogen*) — *kwas etydronowy*, *klodronian*, *tiludronian* — **najsłabsze**, historyczne; **(2) aminobisfosfoniany (z azotem, znacznie silniejsze)**: *alendronian*, *ryzedronian*, *ibandronian* (p.o.); *pamidronian*, *zoledronian* (i.v., **najsilniejsze**). Stąd **E = FAŁSZ** — etydronowy to *najsłabszy*, nie najsilniejszy. Pozostałe prawda: A — osteoporoza ✓; B — hiperkalcemia w przerzutach osteolitycznych (rak piersi, prostaty, szpiczak) ✓; C, D — protokół p.o. (na czczo z dużą szklanką wody, *pozostać pionowo 30 min* — minimalizuje **owrzodzenia przełyku**). **STOMATOLOGIA**: ryzyko **MRONJ** (martwica kości szczęk po ekstrakcji) — **kluczowe NoP w stomie**! Bisfosfoniany kumulują się w kościach na lata.',
 'Bisfosfoniany',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-17-009', 'FARM-17',
 'Który lek wywołuje wzrost masy ciała:',
 '[
   {"id":"a","text":"Liraglutyd"},
   {"id":"b","text":"Bupropion"},
   {"id":"c","text":"Metformina"},
   {"id":"d","text":"Gliklazyd"},
   {"id":"e","text":"Wszystkie z wymienionych obniżają masę ciała"}
 ]'::jsonb,
 'd',
 '**Wzrost masy ciała** jako NoP — kluczowa różnica między lekami przeciwcukrzycowymi: **↑ masy ciała**: (D) **gliklazyd** (sulfonylomocznik) — stymuluje wydzielanie insuliny niezależnie od glikemii → częste **hipoglikemie** → napady jedzenia + sama insulina jest anaboliczna. Też ↑ masy: **insulina**, **TZD (pioglitazon)** (retencja płynów + lipogeneza). **Neutralne lub ↓ masy**: (A) **liraglutyd** (GLP-1 agonist) — ↓ łaknienia, opóźnione opróżnianie żołądka, ↓ insuliny posiłkowej → utrata ~5–8% masy; (B) **bupropion** (NDRI) — atypowy antydepresant, ↓ masy lub neutralny (w *Contrave* z naltreksonem); (C) **metformina** — biguanid, neutralna lub lekko ↓ masy; **SGLT2-inhibitory** (glifloziny) — utrata glukozy z moczem → ↓ masy ~2–4 kg; **akarboza** — lekko ↓. Klinicznie: w T2DM preferuj leki *↓ masy* (GLP-1, SGLT2-i) zamiast *↑ masy* (sulfonyl, TZD, insulina).',
 'Sulfonylomoczniki',
 'e_farm_lek_2025/2',
 'FARMA SUM 2025 lekarski I termin'),

('farm-17-010', 'FARM-17',
 'Lekiem stosowanym w leczeniu otyłości uwarunkowanej genetycznie jest:',
 '[
   {"id":"a","text":"Naltrekson"},
   {"id":"b","text":"Setmelanotyd"},
   {"id":"c","text":"Akarboza"},
   {"id":"d","text":"Donepezyl"},
   {"id":"e","text":"Anakinra"}
 ]'::jsonb,
 'b',
 '**Setmelanotyd** (Imcivree) — **agonista MC4R** (*melanokortyny-4 receptora*) w podwzgórzu, zatwierdzony przez FDA (2020) dla **rzadkich, genetycznie uwarunkowanych otyłości** spowodowanych mutacjami w szlaku leptyna-melanokortyna: **POMC** (proopiomelanokortyna), **LEPR** (leptin receptor), **PCSK1**, **zespół Bardeta-Biedla (BBS)**, **zespół Alström**. Mechanizm: aktywuje szlak MC4R (zwykle dysfunkcyjny u tych pacjentów) → ↓ łaknienia → utrata masy ciała (10–20%!). Podawany **s.c. 1×/dobę**. **NoP charakterystyczne**: **hiperpigmentacja skóry** (przez wpływ na MC1R w melanocytach), reakcje w miejscu wstrzyknięcia, priapizm u mężczyzn. *Naltrekson* (A) — antagonista µ, w otyłości jako *Contrave* z bupropionem (ogólna otyłość, nie genetyczna); *akarboza* (C) — inhibitor α-glukozydazy (cukrzyca); *donepezyl* (D) — AChE-i (Alzheimer); *anakinra* (E) — anty-IL1R (zespoły autozapalne).',
 NULL,
 'e_farm_lek_2025/2',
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
             'FARM-05', 'FARM-06', 'FARM-08', 'FARM-09',
             'FARM-13', 'FARM-14', 'FARM-15', 'FARM-16',
             'FARM-17'
           )
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
