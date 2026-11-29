-- ============================================================
-- BATCH 1/3 : e_farm_2025/1 · stoma-farmakologia
-- Źródło: Egzamin lek-dent farmakologia, I termin 2025
-- Pytania: 1-33 ze 100
-- Author: Claude · Date: 2026-05-19
--
-- Tematy w batchu: FARM-01, FARM-02, FARM-03, FARM-04,
--                  FARM-06, FARM-07, FARM-09, FARM-12,
--                  FARM-16, FARM-17
--
-- UWAGI - FLAGI DO WERYFIKACJI W KLUCZU:
--   Q16 (farm-01-005, dyfuzja ulatwiona)        - dalem D, mozliwe E
--   Q21 (farm-06-001, CA inhibitory)            - dalem A (1,2,4)
--   Q26 (farm-07-001, propranolol w HF/tachy)   - dalem D, pytanie mylace
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label)
VALUES

-- Q1 -> farm-09-001 · FARM-09 (LA - estry vs amidy)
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
 '**Benzokaina** to jedyny *ester* w tym zestawie — pochodna kwasu para-aminobenzoesowego (PABA), metabolizowana przez esterazy osoczowe i częściej alergizująca (PABA jako hapten). Reszta (lidokaina, artikaina, bupiwakaina, mepiwakaina) to **amidy** rozkładane głównie w wątrobie przez CYP — reakcje alergiczne bardzo rzadkie. **Reguła pamięciowa:** amidy mają "i" przed *-kaina* (lid-**i**-kaina, but-**i**-wakaina, art-**i**-kaina, mep-**i**-wakaina) — benzokaina nie ma.',
 'Znieczulenie miejscowe — estry',
 'e_farm_2025/1'),

-- Q2 -> farm-16-001 · FARM-16 (Tyreostatyki - PTU)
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
 '**Wszystkie zdania A–D są prawdziwe** — propylotiouracyl (PTU) to tyreostatyk: blokuje peroksydazę tarczycową (sprzęganie reszt tyrozynowych) **oraz** hamuje obwodową konwersję T4→T3 (to akurat *wyróżnik PTU* względem metimazolu — dlatego wybieramy go w **przełomie tarczycowym** i w I trymestrze ciąży). ADRs w opcji D (GI, hepatotoksyczność, bóle stawów) też się zgadzają. Skoro żadne A–D nie jest fałszywe → poprawna jest **E**.',
 NULL,
 'e_farm_2025/1'),

-- Q3 -> farm-17-001 · FARM-17 (Glukagon w hipoglikemii)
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
 'U **nieprzytomnego** pacjenta z hipoglikemią nie podasz glukozy doustnie (zachłyśnie się), a i.v. nie zawsze masz pod ręką. **Glukagon i.m./s.c.** mobilizuje glikogen wątrobowy → szybki wzrost glikemii w 5–15 min. *Insulina pogłębiłaby śpiączkę*, prednizolon i orlistat nie pomogą w ostrym stanie, kalcytonina obniża wapń — nie ma związku z glikemią.',
 NULL,
 'e_farm_2025/1'),

-- Q4 -> farm-16-002 · FARM-16 (Choroba Addisona)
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
 'Choroba Addisona to **pierwotna** niewydolność kory nadnerczy → braki **kortyzolu** (glikokortykoid) **i aldosteronu** (mineralokortykoid). Dlatego suplementujemy: **hydrokortyzon** (zastępuje kortyzol, dawkowanie cyrkadiane: 2/3 rano, 1/3 popołudniu) **+ fludrokortyzon** (silny mineralokortykoid: retencja Na+/H2O, wydalanie K+). *Lewotyroksyna* to tarczyca, *parathormon* to przytarczyce — nie ta oś endokrynna.',
 NULL,
 'e_farm_2025/1'),

-- Q5 -> farm-03-001 · FARM-03 (Kolchicyna)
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
 'Kolchicyna hamuje *polimeryzację tubuliny* → blokuje migrację neutrofili → działa przeciwzapalnie. Jej miejsce w terapii: **ostra dna moczanowa**, profilaktyka napadów dny, **idiopatyczne/nawrotowe zapalenie osierdzia**, gorączka śródziemnomorska (FMF). **NIE jest** używana w **RZS** (tam metotreksat, sulfasalazyna, biologiczne anty-TNF). *Najczęstszy ADR* to biegunka (sygnał przedawkowania), w cięższych przypadkach mielosupresja i miopatia.',
 'Leki na dnę moczanową',
 'e_farm_2025/1'),

-- Q6 -> farm-03-002 · FARM-03 (Lesynurad)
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
 '**Lesynurad** = inhibitor transportera moczanów **URAT1** w cewce proksymalnej → blokuje wchłanianie zwrotne kwasu moczowego → ↑ jego wydalanie z moczem. To lek **urykozuryczny** (jak probenecyd), stosowany w przewlekłej terapii dny w połączeniu z allopurynolem/febuksostatem. *Inhibitor oksydazy ksantynowej* to allopurynol/febuksostat (zmniejszają *produkcję* moczanu), a *analog oksydazy moczanowej* to rasburykaza/peglotykaza (enzymatycznie *rozkładają* kwas moczowy do alantoiny).',
 'Leki na dnę moczanową',
 'e_farm_2025/1'),

-- Q7 -> farm-03-003 · FARM-03 (Leki na dnę)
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
 'Wszystkie trzy w opcji A są lekami z dny: **kolchicyna** (ostry napad, profilaktyka napadów), **allopurynol** (inhibitor oksydazy ksantynowej, terapia przewlekła, 1. linia), **rasburykaza** (rekombinowana oksydaza moczanowa — głównie w hiperurykemii zespołu rozpadu guza, ale formalnie tak). Pozostałe zestawy zawierają intruzów: *sulfasalazyna* (RZS/IBD), *chlorochina* (malaria/SLE), *tocilizumab* (anty-IL6, RZS), *cyklosporyna* (immunosupresja).',
 'Leki na dnę moczanową',
 'e_farm_2025/1'),

-- Q8 -> farm-02-001 · FARM-02 (Migrena)
('farm-02-001', 'FARM-02',
 'W leczeniu migreny zastosujesz: 1) sumatryptan; 2) przeciwciało przeciw peptydowi CGRP; 3) przeciwciało przeciw IL-6; 4) ubrogepant; 5) sakubitryl. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"1, 2, 3, 4"},
   {"id":"c","text":"tylko 2"},
   {"id":"d","text":"1, 3, 4, 5"},
   {"id":"e","text":"1, 2, 3, 4, 5"}
 ]'::jsonb,
 'a',
 'W migrenie używamy: **tryptanów** (sumatryptan = agonista 5-HT1B/D — *abortive*), **antagonistów CGRP** w dwóch wariantach: przeciwciała (erenumab, fremanezumab, galkanezumab — *prewencja*) oraz **gepanty** (ubrogepant, rimegepant — abortive + prewencja). *Anty-IL-6* (tocilizumab) służy do RZS, *sakubitryl* to ARNI w HF — nie mają zastosowania w migrenie. Stąd 1, 2, 4.',
 'Serotonina i tryptany',
 'e_farm_2025/1'),

-- Q9 -> farm-01-001 · FARM-01 (Odwrotny agonista)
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
 '**Konstytutywna aktywność receptora** = receptor ma pewną aktywność *bez liganda* (równowaga: część cząsteczek aktywnych ↔ część nieaktywnych). **Agonista** przesuwa równowagę w stronę aktywną; **antagonista neutralny** blokuje wiązanie, nie zmienia równowagi; **odwrotny agonista** (*inverse agonist*) wiąże się i przesuwa w stronę **nieaktywną** → zmniejsza aktywność *bazową*. Klasyczne przykłady: niektóre β-blokery, leki przeciwhistaminowe H1.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/1'),

-- Q10 -> farm-01-002 · FARM-01 (Tachyfilaksja)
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
 '**Tachyfilaksja** = *szybkie* (gr. *tachy* — szybko, *phylaxis* — obrona) zmniejszenie odpowiedzi na lek po kilku dawkach podanych blisko siebie (minuty/godziny). Klasyczny przykład: **efedryna, amfetaminy** — szybkie wyczerpanie zapasów noradrenaliny w pęcherzykach presynaptycznych. *Tolerancja* to wolniejszy proces (dni/tygodnie), *anafilaksja* to reakcja IgE, *idiosynkrazja* to genetycznie uwarunkowana nietypowa reakcja, *tachyreakcja* to dystraktor.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/1'),

-- Q11 -> farm-16-003 · FARM-16 (GKS - ADRs)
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
 'Długotrwała steroidoterapia to klasyczny pakiet ADRs: **cukrzyca posteroidowa** (insulinooporność), **osteoporoza**, **jatrogenny zespół Cushinga** (twarz księżycowata, bawole karkowe, rozstępy, otyłość centralna), **upośledzone gojenie ran**, immunosupresja i — co kluczowe tutaj — **NADCIŚNIENIE tętnicze** (efekt mineralokortykoidowy: retencja Na+/H2O). *Niedociśnienia* GKS NIE powodują — to objaw odwrotny, *choroby Addisona* (niedobór kortyzolu).',
 NULL,
 'e_farm_2025/1'),

-- Q12 -> farm-16-004 · FARM-16 (GKS - wskazania)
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
 'GKS są wskazane w chorobach **autoimmunologicznych i zapalnych** (RZS, IBD: Crohn, WZJG, astma, anafilaksja) oraz w **niedoborze** endogennego kortyzolu (**choroba Addisona** — substytucja hydrokortyzonem + fludrokortyzonem). **Zespół Cushinga** to *nadmiar* GKS endogennych (guz przysadki/nadnerczy/ektopia ACTH) — leczy się go **zmniejszeniem** GKS (jeśli jatrogenny) lub *operacyjnie* (źródło hormonalne). Dawanie GKS w Cushingu byłoby strzałem w stopę.',
 NULL,
 'e_farm_2025/1'),

-- Q13 -> farm-16-005 · FARM-16 (Kabergolina)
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
 '**Kabergolina** to **agonista receptora D2** o długim działaniu — dopamina fizjologicznie *hamuje* wydzielanie prolaktyny z laktotropów przysadki przedniej (**PIF** = prolactin inhibiting factor = dopamina). Pobudzając D2 → wyłączamy źródło hiperprolaktynemii → kurczy się prolactinoma i normalizuje cykl/libido. *Antagoniści D2* (metoklopramid, neuroleptyki) działają odwrotnie — *podnoszą* prolaktynę i powodują mlekotok jako ADR.',
 NULL,
 'e_farm_2025/1'),

-- Q14 -> farm-01-003 · FARM-01 (Receptory - nikotynowy nie GPCR)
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
 '**Receptor nikotynowy ACh** to receptor **jonotropowy** — kanał jonowy bramkowany ligandem (po związaniu ACh napływa Na+ i K+, depolaryzacja w milisekundach). Reszta wymienionych (adrenergiczne α/β, histaminowe H1–H4, muskarynowe M1–M5, dopaminowe D1–D5) to klasyczne **GPCR** (metabotropowe, sprzężone z białkami G — α, β, γ). **Reguła:** receptory "szybkie" (msek) to *jonotropowe*, "wolne" (sek–min) to *GPCR/jądrowe*.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/1'),

-- Q15 -> farm-01-004 · FARM-01 (Dystrybucja)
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
 'Na **dystrybucję leku** wpływa wszystko z wymienionej listy: *ukrwienie tkanek* (mózg/wątroba/nerki dostają lek szybko, kości i tkanka tłuszczowa wolno), *wielkość cząsteczki* (mała przenika łatwiej przez błony), *wiązanie z albuminami* (frakcja związana jest funkcjonalnie "uwięziona" w naczyniu, nie dyfunduje), *rozpuszczalność* (lipofilowe → CNS i tłuszcz; hydrofilowe → osocze i przestrzeń pozakomórkowa). Stąd parametr **Vd** (objętość dystrybucji) zależy od wszystkich tych czynników.',
 'Dystrybucja i wiązanie z białkami',
 'e_farm_2025/1'),

-- Q16 -> farm-01-005 · FARM-01 (Dyfuzja ułatwiona) [FLAGA]
('farm-01-005', 'FARM-01',
 'Prawdą jest, że dyfuzja ułatwiona:',
 '[
   {"id":"a","text":"Zachodzi zgodnie z gradientem stężeń, nie wymaga specyficznego układu transportującego substancję leczniczą, a także nie wymaga nakładu energii"},
   {"id":"b","text":"Zachodzi wbrew gradientowi stężeń, może być hamowana przez związki o zbliżonej strukturze chemicznej"},
   {"id":"c","text":"Zachodzi zgodnie z gradientem stężeń, wymaga działania inhibitorów ATP-azy"},
   {"id":"d","text":"Zachodzi zgodnie z gradientem stężeń, lecz nie wymaga nakładu energii"},
   {"id":"e","text":"Brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'd',
 '**Dyfuzja ułatwiona** = zgodnie z gradientem stężeń, **bez nakładu energii**, ale przez **specyficzne białko transportowe** (np. GLUT dla glukozy, OCT dla kationów organicznych) — które *można hamować* związkami o zbliżonej strukturze (kompetycja). Opcja A błędna (mówi że nie wymaga nośnika — to dyfuzja **prosta**), B błędna (wbrew gradientowi = transport *aktywny*), C nonsens, **D** najbliżej prawdy (zgodnie z gradientem + bez energii) choć pomija nośnik. *⚠ Pytanie dwuznaczne — sprawdź w kluczu czy nie E.*',
 'Farmakokinetyka — wchłanianie',
 'e_farm_2025/1'),

-- Q17 -> farm-02-002 · FARM-02 (Antyhistaminowe I gen)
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
 '**Feksofenadyna** to lek przeciwhistaminowy **II generacji** (właściwie III — aktywny metabolit terfenadyny, która została wycofana ze względu na *torsades de pointes*) — nie przechodzi przez barierę krew–mózg → **brak sedacji** i **brak efektu antycholinergicznego**. *Hydroksyzyna, dimenhydrynat, prometazyna, ketotyfen* to klasyczne **I generacja** (sedacja, antycholinergiczne — kserostomia!). **Stomatologicznie:** hydroksyzyna bywa premedykacją anksjolityczną, ale daje suchość w jamie ustnej.',
 'Histamina i leki przeciwhistaminowe',
 'e_farm_2025/1'),

-- Q18 -> farm-02-003 · FARM-02 (Flibanseryna)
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
 '**Flibanseryna** to agonista **5-HT1A** + antagonista 5-HT2A — w USA zarejestrowana na *hypoactive sexual desire disorder* u kobiet w okresie premenopauzalnym (FDA 2015). *Difenhydramina* (H1 antagonista), *metoklopramid* (D2 antagonista), *ondansetron* (5-HT3 antagonista), *cyzapryd* (5-HT4 agonista) — żaden nie celuje w 5-HT1. **Reguła:** klasyczni agoniści 5-HT1B/D to *tryptany* (sumatryptan, ryzatryptan) używane w migrenie — ale ich tu w opcjach nie ma.',
 'Serotonina i tryptany',
 'e_farm_2025/1'),

-- Q19 -> farm-02-004 · FARM-02 (Alprostadyl)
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
 '**Alprostadyl = prostaglandyna E1 (PGE1)** → rozkurcza mięśnie gładkie **przewodu tętniczego Botalla** (*ductus arteriosus*), utrzymując krążenie systemowo–płucne u noworodków z wadami **przewodozależnymi** (np. transpozycja wielkich pni, atrezja zastawki płucnej) do czasu operacji kardiochirurgicznej. *Dinoproston* (PGE2) → indukcja porodu, *mizoprostol* (PGE1 analog) → osłona żołądka/aborcja farmakologiczna, *selekspag* → agonista IP w PAH, *metamizol* → analgetyk pirazolonowy (nie eikozanoid).',
 'Prostaglandyny',
 'e_farm_2025/1'),

-- Q20 -> farm-02-005 · FARM-02 (Setrony)
('farm-02-005', 'FARM-02',
 'Które z poniższych leków są antagonistami receptora 5-HT3 stosowanymi jako leki przeciwwymiotne?',
 '[
   {"id":"a","text":"Pizotyfen, metysergid, cyproheptadyna"},
   {"id":"b","text":"Ondansetron, granisetron, metoklopramid"},
   {"id":"c","text":"Diazepam, hydroksyzyna, buspiron"},
   {"id":"d","text":"Kwas walproinowy, karbamazepina, ondansetron"},
   {"id":"e","text":"Granisetron, hydroksyzyna, sumatryptan"}
 ]'::jsonb,
 'b',
 '**Setrony** (antagoniści **5-HT3**) to klasa leków przeciwwymiotnych: **ondansetron**, **granisetron**, palonosetron, tropisetron, dolasetron — blokują 5-HT3 w *area postrema* (CTZ) i w aferentnych włóknach n. błędnego w jelicie. Sprawdzają się w wymiotach po chemioterapii (cisplatyna), radioterapii i pooperacyjnych. **Metoklopramid** klasyfikujemy głównie jako antagonistę **D2** + w *wysokich dawkach* także 5-HT3 — dlatego zestaw B jest poprawny.',
 'Setrony (antagoniści 5-HT3)',
 'e_farm_2025/1'),

-- Q21 -> farm-06-001 · FARM-06 (CA inhibitory) [FLAGA]
('farm-06-001', 'FARM-06',
 'Inhibitory anhydrazy węglanowej: 1) obniżają pH osocza; 2) zwiększają wydalanie jonów HCO3-; 3) zmniejszają wydalanie jonów Na+; 4) zmniejszają wydalanie jonów Mg2+. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"2, 4"},
   {"id":"d","text":"1, 3"},
   {"id":"e","text":"1, 2, 3, 4"}
 ]'::jsonb,
 'a',
 '**Inhibitory anhydrazy węglanowej** (acetazolamid) blokują reabsorpcję HCO3- w cewce proksymalnej → mocz alkaliczny, surowica zakwaszona (**kwasica metaboliczna hiperchloremiczna** → spadek pH osocza, pkt 1 ✓). Zwiększają wydalanie HCO3-, Na+, K+ i fosforanów (pkt 2 ✓; pkt 3 *fałszywy* — Na+ JEST wydalany, działają jak słabe diuretyki). *Zmniejszają wydalanie Mg2+* (pkt 4 ✓, rzadko cytowane w polskich podręcznikach). *⚠ Sprawdź klucz — pytanie nietypowe.*',
 NULL,
 'e_farm_2025/1'),

-- Q22 -> farm-06-002 · FARM-06 (Mannitol)
('farm-06-002', 'FARM-06',
 'Obrzęk mózgu, jaskra oraz niewydolność nerek to wskazania do zastosowania:',
 '[
   {"id":"a","text":"mannitolu"},
   {"id":"b","text":"acetazolamidu"},
   {"id":"c","text":"furosemidu"},
   {"id":"d","text":"hydrochlorotiazydu"},
   {"id":"e","text":"amilorydu"}
 ]'::jsonb,
 'a',
 '**Mannitol** = osmotycznie aktywny cukier — "ciągnie" wodę do światła naczyń i kanalików nerkowych (działa głównie w cewce proksymalnej i pętli Henlego). Trzy klasyczne wskazania: **obrzęk mózgu** (odwodnienie tkanki przez BBB — uraz czaszkowo-mózgowy, udar), **napad jaskry** (obniżenie ciśnienia śródgałkowego), **AKI w fazie oligurycznej** (utrzymanie diurezy i filtracji). Furosemid w obrzęku mózgu bywa dodatkiem, ale mannitol działa szybciej i bez tak silnego wpływu na elektrolity.',
 NULL,
 'e_farm_2025/1'),

-- Q23 -> farm-04-001 · FARM-04 (Fentolamina)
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
 '**Fentolamina** to nieselektywny antagonista **α1 + α2**, krótkodziałający i.v. — idealna w **przełomie nadciśnieniowym przy pheochromocytomie** okołooperacyjnie (guz nagle wyrzuca katecholaminy → fentolamina blokuje natychmiastowy efekt). Standardowo: *fenoksybenzamina* (długodziałająca) używana przewlekle *przed* operacją do α-blokady, *fentolamina* (krótkodziałająca) **doraźnie** śródoperacyjnie. *Terazosyna, urapidyl, prazosyna* to selektywne α1; *klonidyna, moksonidyna* to ośrodkowi α2-**agoniści** (nie antagoniści).',
 'α-blokery',
 'e_farm_2025/1'),

-- Q24 -> farm-06-003 · FARM-06 (Hydralazyna w rzucawce)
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
 '**Hydralazyna** to bezpośredni rozszerzacz **tętniczek** (mechanizm nie do końca jasny — prawdopodobnie przez wzrost NO/cGMP w komórkach mięśniowych gładkich) — lek z wyboru w **rzucawce i ciężkim nadciśnieniu ciążowym** (i.v./i.m.). *Bezpieczna w ciąży*. *Nitroprusydek sodu* przeciwwskazany w ciąży (cyjanek toksyczny dla płodu), *nitrogliceryna* działa głównie na żyły, *urapidyl* to α1-bloker, *fenoldopam* to D1-agonista (rzadko w PL).',
 NULL,
 'e_farm_2025/1'),

-- Q25 -> farm-04-002 · FARM-04 (Metyldopa - α2)
('farm-04-002', 'FARM-04',
 'Działanie przeciwnadciśnieniowe metyldopy jest związane ze stymulacją ośrodkowych receptorów:',
 '[
   {"id":"a","text":"α1"},
   {"id":"b","text":"α2"},
   {"id":"c","text":"β1"},
   {"id":"d","text":"β2"},
   {"id":"e","text":"brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'b',
 '**Metyldopa** wchodzi do neuronu, gdzie ulega przekształceniu w **α-metyl-noradrenalinę** → silny agonista **ośrodkowych α2-receptorów** w jądrze pasma samotnego (sympatykolityk centralny). Aktywacja presynaptycznych α2 obniża napęd współczulny → spadek RR. **Lek z wyboru w nadciśnieniu ciążowym** (kategoria B w klasyfikacji FDA, używana od dekad). Receptory β (β1 serce, β2 oskrzela/macica) nie są jej celem.',
 'Sympatykolityki ośrodkowe',
 'e_farm_2025/1'),

-- Q26 -> farm-07-001 · FARM-07 (Propranolol w HF/tachy) [FLAGA]
('farm-07-001', 'FARM-07',
 'Do leków przeciwwskazanych w tachyarytmiach i niewydolności serca należy:',
 '[
   {"id":"a","text":"eplerenon"},
   {"id":"b","text":"amlodypina"},
   {"id":"c","text":"rozuwastatyna"},
   {"id":"d","text":"propranolol"},
   {"id":"e","text":"brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'd',
 '**Propranolol** to **nieselektywny β-bloker** (blokuje β1 sercowe + β2 oskrzelowe/naczyniowe). W zaawansowanej **niewyrównanej niewydolności serca** ostry propranolol pogłębia dysfunkcję skurczową (silny efekt inotropowo ujemny, brak właściwości wazodylatacyjnych). Stąd klasycznie uznawany za *przeciwwskazany* w HFrEF — odwrotnie niż **bisoprolol, karwedilol, metoprolol succynian, nebiwolol**, które są filarem terapii. *⚠ Pytanie dwuznaczne — w tachyarytmiach β-blokery są zazwyczaj wskazane. Sprawdź klucz.*',
 'Leki na niewydolność serca',
 'e_farm_2025/1'),

-- Q27 -> farm-07-002 · FARM-07 (ARNI)
('farm-07-002', 'FARM-07',
 'Jako alternatywa dla zastosowania inhibitorów konwertazy angiotensyny (ACEI), w leczeniu niewydolności serca znalazło zastosowanie połączenie antagonisty receptora dla angiotensyny II z inhibitorem neprylizyny (ARNI). Przykładem takiego połączenia lekowego jest:',
 '[
   {"id":"a","text":"ramipryl + tolwaptan"},
   {"id":"b","text":"sotagliflozyna + lizynopryl"},
   {"id":"c","text":"walsartan + sakubitryl"},
   {"id":"d","text":"telmisartan + spironolakton"},
   {"id":"e","text":"kaptopryl + walsartan"}
 ]'::jsonb,
 'c',
 '**ARNI** = **A**ngiotensin **R**eceptor + **N**eprilysin **I**nhibitor → połączenie **ARB (walsartan)** z **inhibitorem neprylizyny (sakubitryl)**. Neprylizyna fizjologicznie *rozkłada* peptydy natriuretyczne (BNP, ANP) — jej zahamowanie zwiększa natriurezę i wazodylatację. Preparat **Entresto** (sakubitryl + walsartan) zastąpił ACEI jako lek I rzutu w **HFrEF** wg wytycznych ESC 2021. **Uwaga:** *nie łącz ARNI z ACEI* — ryzyko obrzęku naczynioruchowego (przerwa 36 h przy zamianie).',
 'Leki na niewydolność serca',
 'e_farm_2025/1'),

-- Q28 -> farm-07-003 · FARM-07 (Fibraty)
('farm-07-003', 'FARM-07',
 'Fibraty powodują:',
 '[
   {"id":"a","text":"zmniejszenie triglicerydów w osoczu krwi"},
   {"id":"b","text":"zmniejszenie stężenia cholesterolu frakcji LDL"},
   {"id":"c","text":"wzrost stężenia cholesterolu frakcji HDL"},
   {"id":"d","text":"zmniejszenie frakcji VLDL cholesterolu"},
   {"id":"e","text":"wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'e',
 '**Fibraty** (fenofibrat, gemfibrozyl, bezafibrat) → agoniści **PPAR-α** w wątrobie → ↑lipoproteinowa lipaza, ↑oksydacja kwasów tłuszczowych. Efekty lipidowe: **silnie ↓TG** i **↓VLDL** (do 50%), **↑HDL** (umiarkowanie, 10–20%), **↓LDL** (umiarkowanie, choć u pacjentów z ciężką hipertriglicerydemią LDL może paradoksalnie *wzrosnąć* — bo VLDL → LDL). Standardowa odpowiedź podręcznikowa: **wszystkie efekty się zgadzają**. *Uwaga:* gemfibrozyl + statyna = ↑↑ryzyko rabdomiolizy (interakcja CYP/UGT).',
 'Fibraty',
 'e_farm_2025/1'),

-- Q29 -> farm-12-001 · FARM-12 (Astma - SABA + GKS)
('farm-12-001', 'FARM-12',
 'W celu przeciwdziałania desensytyzacji receptorów β2 i zapobieżenia nadmiernej śmiertelności u chorych z astmą oskrzelową powinno stosować się:',
 '[
   {"id":"a","text":"ultradługo działającego agonistę receptorów β2 w monoterapii"},
   {"id":"b","text":"długo działającego agonistę receptorów β2 w monoterapii"},
   {"id":"c","text":"krótko działającego agonistę receptorów β2 w połączeniu z glikokortykosteroidem"},
   {"id":"d","text":"glikokortykosteroid w monoterapii"},
   {"id":"e","text":"krótko działającego agonistę receptorów β2 w monoterapii"}
 ]'::jsonb,
 'c',
 '**Desensytyzacja β2** = długotrwała stymulacja receptora → fosforylacja + internalizacja → spadek liczby aktywnych receptorów i odpowiedzi bronchodylatacyjnej. **Monoterapia LABA** bez GKS w astmie podnosi śmiertelność (klasyczna meta-analiza **SMART trial** dla salmeterolu). Aktualne wytyczne **GINA**: *zawsze* ICS w astmie ≥ łagodnej; rescue to SABA + ICS lub ICS-formoterol (strategia MART). Z opcji jedyna sensowna terapeutycznie to **SABA + GKS** wziewny.',
 'SABA',
 'e_farm_2025/1'),

-- Q30 -> farm-04-003 · FARM-04 (Antymuskarynowe - ADRs)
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
 'Antagoniści muskarynowi (atropina, ipratropium, oksybutynina, skopolamina) **blokują parasympatyk** → klasyczny zespół "anty-cholinergiczny": **tachykardia** (NIE bradykardia — to byłby efekt *parasympatykomimetyku*!), suchość w jamie ustnej (*kserostomia*), mydriaza + zaburzenia akomodacji, retencja moczu, zaparcia, splątanie/bóle głowy u starszych. **Mnemo "atropinizacja":** *czerwony jak burak, suchy jak pieprz, gorący jak piec, ślepy jak kret, szalony jak kapelusznik*.',
 'Antagoniści muskarynowi',
 'e_farm_2025/1'),

-- Q31 -> farm-04-004 · FARM-04 (Cholinomimetyki - jaskra)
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
 '**Jaskra z zamkniętym kątem** to **WSKAZANIE** do cholinomimetyków (np. pilokarpina miejscowo) — pobudzenie M3 w mięśniu źrenicznym powoduje *miozę* → poszerzenie kąta przesączania → poprawa odpływu cieczy wodnistej → spadek IOP. Klasyczne **PRZECIWWSKAZANIA** cholinomimetyków: **astma** (skurcz oskrzeli), **choroba wrzodowa** (↑HCl), **bradykardia/ciężka hipotensja**, niedrożność jelit/dróg moczowych. *Nadczynność tarczycy* wymieniana jako względne PW (ryzyko arytmii).',
 'Parasympatykomimetyki',
 'e_farm_2025/1'),

-- Q32 -> farm-04-005 · FARM-04 (β-blokery - IHD nie jest PW)
('farm-04-005', 'FARM-04',
 'Przeciwwskazaniem do zastosowania beta-blokerów nie jest:',
 '[
   {"id":"a","text":"Bradykardia"},
   {"id":"b","text":"Hipotensja"},
   {"id":"c","text":"choroba niedokrwienna serca"},
   {"id":"d","text":"blok przedsionkowo-komorowy II lub III stopnia"},
   {"id":"e","text":"astma"}
 ]'::jsonb,
 'c',
 '**Choroba niedokrwienna serca (IHD)** to klasyczne **WSKAZANIE** do β-blokerów — ↓ zapotrzebowanie tlenowe mięśnia sercowego przez ↓HR, ↓ kurczliwość, ↓RR; po zawale serca β-blokery redukują śmi