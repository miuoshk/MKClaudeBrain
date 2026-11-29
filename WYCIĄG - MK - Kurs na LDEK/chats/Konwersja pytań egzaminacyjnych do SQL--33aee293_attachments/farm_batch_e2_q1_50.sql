-- ============================================================
-- BATCH: e_farm_2025/2  ·  stoma-farmakologia
-- Pytania z egzaminu FARMA SUM 2025 lek-dent II termin
-- 33 unikalne pytania (po wyrzuceniu 9 bez treści + 7 duplikatów
-- z I terminu)
-- Topics dotknięte: FARM-01, 02, 03, 04, 05, 06, 07, 09, 12, 13, 14, 15, 17
-- Author: Claude                Date: 2026-05-19
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
VALUES

-- ====================== FARM-01 (2 pytania) ======================

('farm-01-006', 'FARM-01',
 'Receptory metabotropowe to receptory:',
 '[
   {"id":"a","text":"związane z kanałami jonowymi"},
   {"id":"b","text":"wewnątrzkomórkowe"},
   {"id":"c","text":"związane z białkami G i układem wtórnych przekaźników"},
   {"id":"d","text":"związane z układem kinaz tyrozynowych"},
   {"id":"e","text":"związane z zstępującymi szlakami rdzeniowymi"}
 ]'::jsonb,
 'c',
 '**Receptory metabotropowe** = **GPCR** (G Protein-Coupled Receptors) → po związaniu ligandu uruchamiają kaskadę **wtórnych przekaźników** (cAMP, IP3, DAG, Ca2+). Działanie wolniejsze (sekundy–minuty) ale dłuższe niż **jonotropowych** (A — kanały bramkowane ligandem: nAChR, GABA-A, NMDA → milisekundy). *Wewnątrzkomórkowe/jądrowe* (B) — receptory sterydowe, tarczycowe, wit. D. *Kinazy tyrozynowe* (D) — RTK (insulina, czynniki wzrostu). Klasyczne metabotropowe: muskarynowe, adrenergiczne, dopaminowe, histaminowe, serotoninowe (większość), opioidowe.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-01-007', 'FARM-01',
 'Antagonistę którego działania można znieść poprzez zwiększenie stężenia agonisty nazywamy:',
 '[
   {"id":"a","text":"niekompetencyjnym"},
   {"id":"b","text":"allosterycznym"},
   {"id":"c","text":"kompetycyjnym"},
   {"id":"d","text":"farmakologicznym"},
   {"id":"e","text":"farmaceutycznym"}
 ]'::jsonb,
 'c',
 '**Antagonista kompetycyjny** wiąże się **odwracalnie** w to samo miejsce co agonista → wynik zależy od stosunku stężeń. Stąd ↑ stężenia agonisty **wypiera** antagonistę → przywraca odpowiedź. Na wykresie dawka-odpowiedź: **przesunięcie krzywej w prawo, Emax bez zmian**. *Antagonista niekompetencyjny* (A) — wiąże się gdzieś indziej lub kowalencyjnie → **↓ Emax** (nie da się pokonać stężeniem). *Allosteryczny* (B) — modyfikuje powinowactwo/skuteczność z innego miejsca wiązania. *Farmakologiczny* (D) — odwrotne efekty fizjologiczne (np. histamina vs. omeprazol). *Farmaceutyczny* (E) — chemiczna inaktywacja in vitro.',
 'Receptory i mechanizmy działania',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-02 (3 pytania) ======================

('farm-02-009', 'FARM-02',
 'Do leków antyhistaminowych I generacji zaliczamy:',
 '[
   {"id":"a","text":"antazolina, cetyryzyna, klemastyna"},
   {"id":"b","text":"prometazyna, ketotifen, rupatadyna"},
   {"id":"c","text":"hydroksyzyna, dimenhydrynat, loratadyna"},
   {"id":"d","text":"feksofenadyna, azelastyna, cetyryzyna"},
   {"id":"e","text":"difehydramina, klemastyna, loratadyna"}
 ]'::jsonb,
 'a',
 '**Uwaga — w kluczu jest błąd merytoryczny.** Opcja A miesza I generację (*antazolina*, *klemastyna*) z **II generacją (cetyryzyna)** — wewnętrzna sprzeczność z pytaniem 47 tego samego egzaminu, gdzie cetyryzyna trafia poprawnie do II gen. **I generacja**: antazolina, klemastyna, prometazyna, difenhydramina, dimenhydrynat, hydroksyzyna, ketotyfen — *przechodzą BBB* → **sedacja + działanie antycholinergiczne** (kserostomia, retencja moczu, zaburzenia akomodacji). **II generacja**: cetyryzyna, loratadyna, feksofenadyna — bez sedacji. Na egzaminie zaznacz A zgodnie z kluczem.',
 'Histamina i leki przeciwhistaminowe',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-02-010', 'FARM-02',
 'Do leków antyhistaminowych II generacji zaliczamy:',
 '[
   {"id":"a","text":"antazolina, cetyryzyna, klemastyna"},
   {"id":"b","text":"prometazyna, ketotifen, rupatadyna"},
   {"id":"c","text":"hydroksyzyna, dimenhydrynat, loratadyna"},
   {"id":"d","text":"feksofenadyna, azelastyna, cetyryzyna"},
   {"id":"e","text":"difehydramina, klemastyna, loratadyna"}
 ]'::jsonb,
 'd',
 '**II generacja antyhistaminowych**: *cetyryzyna*, *lewocetyryzyna*, *loratadyna*, *desloratadyna*, *feksofenadyna*, *azelastyna* (donosowo + krople do oczu), *rupatadyna*, *bilastyna* — **nie przechodzą BBB** → bez sedacji, bez działania antycholinergicznego, długi t½ (1×/dobę). Preferowane w przewlekłej alergii (sezonowy/całoroczny nieżyt nosa, pokrzywka). *Antazolina, klemastyna, prometazyna, hydroksyzyna, dimenhydrynat, difenhydramina, ketotyfen* — **I generacja** (sedacja, NoP cholinolityczne, krótszy t½).',
 'Histamina i leki przeciwhistaminowe',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-02-011', 'FARM-02',
 'Ondansetron wywołuje swoje działanie farmakologiczne poprzez wpływ:',
 '[
   {"id":"a","text":"agonistyczny na receptory 5-HT3"},
   {"id":"b","text":"agonistyczny na receptory 5-HT4"},
   {"id":"c","text":"antagonistyczny na receptory 5-HT3"},
   {"id":"d","text":"antagonistyczny na receptory 5-HT3 i agonistyczny na receptory 5-HT4"},
   {"id":"e","text":"agonistyczny na receptory 5-HT3 i 5-HT4"}
 ]'::jsonb,
 'c',
 '**Ondansetron** i inne **setrony** (granisetron, palonosetron, tropisetron, dolasetron) — **antagoniści receptora 5-HT3** w *area postrema* (chemoreceptor trigger zone, CTZ) i w nerwie błędnym jelita → silnie przeciwwymiotne. Główne wskazania: **CINV** (chemotherapy-induced), **PONV** (post-operative), **RINV** (radiotherapy-induced). NoP: bóle głowy, zaparcia, **wydłużenie QTc** (uwaga — torsade de pointes!). *5-HT4-agoniści* (prukalopryd, mosapryd, cyzapryd wycofany) — **prokinetyki** GI (osobna grupa).',
 'Setrony (antagoniści 5-HT3)',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-03 (3 pytania) ======================

('farm-03-015', 'FARM-03',
 'Do grupy czystych agonistów receptora opioidowego nie należy:',
 '[
   {"id":"a","text":"morfina"},
   {"id":"b","text":"petydyna"},
   {"id":"c","text":"fentanyl"},
   {"id":"d","text":"loperamid"},
   {"id":"e","text":"buprenorfina"}
 ]'::jsonb,
 'e',
 '**Buprenorfina** to **częściowy agonista µ** + antagonista κ → **mieszany agonista/antagonista**, **NIE czysty**. Stąd ma „sufit" efektu oddechowego (bezpieczniejsza w przedawkowaniu) ale słabszą analgezję maksymalną niż czyste agonisty. *Suboxone* (buprenorfina + nalokson) — terapia uzależnień od opioidów. **Czyści agoniści µ**: *morfina*, *petydyna*, *fentanyl*, *metadon*, *oksykodon*, *hydromorfon*, *kodeina* (prolek), *loperamid* (obwodowy w jelicie, nie przechodzi BBB). Inne mieszane: *nalbufina*, *pentazocyna*, *butorfanol*.',
 'Opioidy silne',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-03-016', 'FARM-03',
 'Agonistą receptorów opioidowych będących także inhibitorem wychwytu zwrotnego noradrenaliny i serotoniny jest:',
 '[
   {"id":"a","text":"morfina"},
   {"id":"b","text":"oksykodon"},
   {"id":"c","text":"tramadol"},
   {"id":"d","text":"kodeina"},
   {"id":"e","text":"petydyna"}
 ]'::jsonb,
 'c',
 '**Tramadol** — opioid słaby z **podwójnym mechanizmem**: (1) **częściowy agonista receptora µ** (silniejszy efekt daje jego metabolit M1 → wymaga aktywacji przez **CYP2D6** — uwaga u *poor metabolizers*!); (2) **inhibitor wychwytu zwrotnego noradrenaliny i serotoniny** (jak SNRI). Stąd skuteczny też w **bólu neuropatycznym**, ale ryzyko **zespołu serotoninowego** przy łączeniu z SSRI/SNRI/IMAO/tryptanami i **drgawek** (↓ próg drgawkowy). *Tapentadol* — podobny mechanizm: silniejszy µ + NRI, bez serotoniny (mniej interakcji). *Morfina, oksykodon, fentanyl, petydyna* — czyści µ; *kodeina* — prolek (CYP2D6 → morfina).',
 'Opioidy słabe (tramadol, kodeina)',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-03-017', 'FARM-03',
 'Lekami z grupy NLPZ które działają w podobnym stopniu na COX-1 i COX-2 są:',
 '[
   {"id":"a","text":"ketoprofen, ibuprofen, naproksen"},
   {"id":"b","text":"meloksykam, deksketoprofen, flurbiprofen"},
   {"id":"c","text":"diklofenak, piroksykam, kwas tolfenamowy"},
   {"id":"d","text":"acemetacyna, indometacyna, tolmetyna"},
   {"id":"e","text":"naproksen, ibuprofen, indometacyna"}
 ]'::jsonb,
 'c',
 '**NLPZ klasyfikujemy po selektywności COX**: (1) **bardziej COX-1 preferentialne**: ASA, ibuprofen, naproksen, ketoprofen, indometacyna; (2) **niespecyficzne (COX-1 ≈ COX-2)**: *diklofenak*, *piroksykam*, *kwas tolfenamowy* (klucz C), kwas mefenamowy; (3) **bardziej COX-2 preferentialne**: meloksykam, nimesulid, nabumeton, etodolak; (4) **selektywne COX-2 (koksyby)**: celekoksyb, etorykoksyb, parekoksyb. *Acemetacyna* (prolek indometacyny) i *tolmetyna* — bardziej COX-1. Klucz jest dyskusyjny (różne źródła klasyfikują nieco inaczej), ale **C jest najlepszym wyborem** w tym zestawie.',
 'NLPZ — COX-1/COX-2',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-04 (3 pytania) ======================

('farm-04-016', 'FARM-04',
 'Do agonistów receptorów muskarynowych zaliczamy:',
 '[
   {"id":"a","text":"karbachol, pilokarpina, pirenzepina"},
   {"id":"b","text":"atropina, muskaryna, betanechol"},
   {"id":"c","text":"latanoprost, pirenzepina, acetylocholina"},
   {"id":"d","text":"betanechol, karbachol, metacholina"},
   {"id":"e","text":"betaksolol, pilokarpina, karbachol"}
 ]'::jsonb,
 'd',
 '**Agoniści M (parasympatykomimetyki)**: *betanechol* (selektywnie M3, oporny na AChE → atonia pęcherza/jelit), *karbachol* (M + N, jaskra topicznie), *metacholina* (M, w *teście prowokacyjnym* astmy — wywołuje skurcz oskrzeli u chorych!), *pilokarpina* (M3 — **kserostomia, jaskra z zamkniętym kątem**), *muskaryna* (toksyna grzybów *Inocybe*/*Clitocybe*), *acetylocholina* (sama — ultrakrótki t½). *Atropina*, *pirenzepina* — **antagoniści M** (działanie odwrotne — w A, B, C wkradają się jako pułapka!). *Latanoprost* — analog PGF2α (jaskra); *betaksolol* — β1-bloker selektywny.',
 'Parasympatykomimetyki',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-04-017', 'FARM-04',
 'Aminą katecholową będącą lekiem z wyboru w przypadku hipotensji w przebiegu wstrząsu septycznego jest:',
 '[
   {"id":"a","text":"dopamina"},
   {"id":"b","text":"dobutamina"},
   {"id":"c","text":"fenylefryna"},
   {"id":"d","text":"noradrenalina"},
   {"id":"e","text":"adrenalina"}
 ]'::jsonb,
 'd',
 '**Noradrenalina** — pierwszy wybór w **wstrząsie septycznym** (*Surviving Sepsis Campaign* — strong recommendation). Głównie **α1** (silna wazokonstrykcja → ↑ MAP) + minimalnie β1 (lekki inotropowy +). Cel: **MAP ≥65 mmHg**. *Adrenalina* — drugi wybór (α1 + β1 + β2 → tachykardia, hiperglikemia, mleczanowa); *wazopresyna* — dodawana jako drugi presor; *dopamina* — wycofana z 1. linii (więcej arytmii w trial SOAP II); *fenylefryna* — czysty α1 (niszowe); *dobutamina* — β1 dla **kardiogennego** wstrząsu (silnie inotropowy +, ale rozszerza naczynia przez β2 → nie monoterapia w sepsie).',
 'Adrenalina i noradrenalina',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-04-018', 'FARM-04',
 'Do kardioselektywnych beta-adrenolityków zaliczamy:',
 '[
   {"id":"a","text":"betaksolol, bisoprolol, metoprolol"},
   {"id":"b","text":"nebivolol, karwedilol, celiprolol"},
   {"id":"c","text":"esmolol, propranolol, sotalol"},
   {"id":"d","text":"acebutolol, betaksolol, pindolol"},
   {"id":"e","text":"nadolol, esmolol, bisoprolol"}
 ]'::jsonb,
 'a',
 '**β1-selektywne („kardioselektywne")**: *bisoprolol*, *metoprolol*, *betaksolol*, *atenolol*, *acebutolol*, *esmolol* (i.v., ultrakrótki — kryzy nadciśnieniowe, intraoperacyjnie), *nebiwolol* (β1 + dodatkowo β3-mediowane uwalnianie NO). **Nieselektywne**: *propranolol*, *nadolol*, *sotalol* (klasa III antyarytmik), *tymolol* (krople do oka). **α + β blokery**: *karwedilol*, *labetalol*. *Pindolol*, *celiprolol*, *acebutolol* — mają **ISA** (wewnętrzną aktywność sympatykomimetyczną — częściowy agonizm). W B/C/D/E mieszają się selektywne i nieselektywne — tylko A jest całkiem β1-selektywne.',
 'β-blokery selektywne',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-05 (5 pytań) ======================

('farm-05-005', 'FARM-05',
 'Do antagonistów receptorów Gp IIb/IIIa należą:',
 '[
   {"id":"a","text":"dipirydamol, abcyksymab"},
   {"id":"b","text":"tyklopidyna, prasugrel"},
   {"id":"c","text":"klopidogrel, tikagrelor"},
   {"id":"d","text":"worapaksar, tikagrelor"},
   {"id":"e","text":"eptifibatyd, tyrofiban"}
 ]'::jsonb,
 'e',
 '**Antagoniści GP IIb/IIIa**: *abciksymab* (chimeryczne Fab — pamiętaj że jest w opcji A *razem* z dipirydamolem, dlatego A odpada!), *eptyfibatyd* (cykliczny heptapeptyd), *tirofiban* (małocząsteczkowy niepeptydowy). Blokują **końcowy etap** agregacji płytek (wiązanie fibrynogenu) — najsilniejsza klasa antyagregantów. Wszystkie **i.v.**, używane w PCI/OZW. *Dipirydamol* — inhibitor PDE/adenozyny; *tyklopidyna, klopidogrel, prasugrel, tikagrelor* — inhibitory **P2Y12**; *worapaksar* — antagonista **PAR-1** (receptora trombiny).',
 'ASA i antyagregacyjne',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-05-006', 'FARM-05',
 'Lekiem który hamuje czynność płytek w sposób nieodwracalny jest:',
 '[
   {"id":"a","text":"worapaksar"},
   {"id":"b","text":"kwas acetylosalicylowy"},
   {"id":"c","text":"klopidogrel"},
   {"id":"d","text":"prasugrel"},
   {"id":"e","text":"rywaroksaban"}
 ]'::jsonb,
 'b',
 '**ASA** *kowalencyjnie acetyluje* resztę serynową (Ser530) w aktywnym miejscu **COX-1** płytek → **nieodwracalna** blokada. Ponieważ płytka **nie ma jądra** → nie zsyntetyzuje nowej COX-1 → blokada trwa **całe życie płytki = 7–10 dni**. Stąd ↓ TXA2 → ↓ agregacja. **Klopidogrel i prasugrel** *też* nieodwracalnie wiążą P2Y12 (i są to **proleki**!), ale klucz wybiera B jako najbardziej klasyczny przykład. *Tikagrelor* — **odwracalny** P2Y12; *worapaksar* — odwracalny PAR-1; *rywaroksaban* — odwracalny inhibitor Xa.',
 'ASA i antyagregacyjne',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-05-007', 'FARM-05',
 'W trakcie terapii antagonistami witaminy K (VKA) niezbędna jest kontrola:',
 '[
   {"id":"a","text":"PT"},
   {"id":"b","text":"INR"},
   {"id":"c","text":"APTT"},
   {"id":"d","text":"PCT"},
   {"id":"e","text":"CRP"}
 ]'::jsonb,
 'b',
 '**VKA** (warfaryna, acenokumarol, fenprokumon) hamują reduktazę witaminy K (**VKORC1**) → ↓ aktywnej formy → ↓ γ-karboksylacji czynników **II, VII, IX, X** oraz białek **C i S**. Działanie po 2–4 dniach (musi spaść poziom istniejących czynników). **Monitorowanie: INR** (*International Normalized Ratio*) — wystandaryzowany PT, niezależny od laboratoryjnego odczynnika. Cel: **2.0–3.0** (większość wskazań — VTE, AF), **2.5–3.5** (zastawki mechaniczne, niektóre wady). *APTT* — monitorowanie UFH (heparyny niefrakcjonowanej); *PCT/CRP* — markery zapalenia/sepsy; *sam PT* — niemiarodajny bez normalizacji.',
 'Antagoniści witaminy K',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-05-008', 'FARM-05',
 'Do leków z grupy NOAC zaliczamy:',
 '[
   {"id":"a","text":"rywaroksaban, enoksaparynę"},
   {"id":"b","text":"apiksaban, fondaparynuks"},
   {"id":"c","text":"dabigatran, apiksaban"},
   {"id":"d","text":"warfarynę, fraksiparynę"},
   {"id":"e","text":"acenokumarol, edoksaban"}
 ]'::jsonb,
 'c',
 '**NOAC/DOAC** (*Novel/Direct Oral AntiCoagulants*) — leki **doustne**, bezpośrednie, bez konieczności monitorowania: **inhibitory Xa**: *rywaroksaban*, *apiksaban*, *edoksaban*, *betriksaban* (kończą się na **-ksaban**); **inhibitor IIa (trombiny)**: *dabigatran* (jedyny w tej klasie). Stąd dabigatran + apiksaban → C. *Enoksaparyna, fraksiparyna* (LMWH) i *fondaparynuks* — podawane **s.c., nie doustnie**. *Warfaryna, acenokumarol* — VKA (osobna grupa, doustne ale starsze — wymagają INR).',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-05-009', 'FARM-05',
 'Antagonistą receptorów P2Y12 wykazującym działanie bezpośrednie na ten receptor i niebędący pochodną tienopirydyn jest:',
 '[
   {"id":"a","text":"klopidogrel"},
   {"id":"b","text":"tyklopidyna"},
   {"id":"c","text":"prasugrel"},
   {"id":"d","text":"tikagrelor"},
   {"id":"e","text":"dipirydamol"}
 ]'::jsonb,
 'd',
 '**Tikagrelor** — **bezpośredni**, **odwracalny** antagonista P2Y12, klasa *cyklopentylotriazolopirymidyny* (**nie tienopirydyna!**). Nie wymaga aktywacji metabolicznej (w przeciwieństwie do klopidogrelu i prasugrelu — to **proleki**!) → szybkie działanie (1–2 h), bez problemu polimorfizmów CYP2C19 (klopidogrel zawodzi u poor metabolizerów). **Tienopirydyny** (proleki, nieodwracalne): *tyklopidyna* (historyczna — agranulocytoza), *klopidogrel*, *prasugrel*. **Niepochodne** (bezpośrednie, odwracalne): *tikagrelor* (p.o.), *kangrelor* (i.v.). NoP tikagreloru: **duszność** (przez ↑ adenozyny), bradyarytmie. *Dipirydamol* — inhibitor PDE/adenozyny.',
 'Inhibitory P2Y12',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-06 (3 pytania) ======================

('farm-06-010', 'FARM-06',
 'Wskaż osoczowe inhibitory konwertazy angiotensyny (ACEI):',
 '[
   {"id":"a","text":"kaptopryl, chinapryl"},
   {"id":"b","text":"enalapryl, ramipryl"},
   {"id":"c","text":"fosinopryl, cylazapryl"},
   {"id":"d","text":"kaptopryl, enalapryl"},
   {"id":"e","text":"ramipryl, chinapryl"}
 ]'::jsonb,
 'd',
 '**ACEI** mają sufiks **-pryl**: *kaptopryl* (prototyp, krótki t½ — podjęzykowo w kryzach!), *enalapryl* (prolek → enalaprilat), *ramipryl*, *lizynopryl*, *peryndopryl*, *fosinopryl*, *cylazapryl*, *chinapryl*, *benazepryl*. **Uwaga: wszystkie opcje A–E zawierają same ACEI** — klucz wybiera D prawdopodobnie jako pierwszych historycznie i najczęściej omawianych przedstawicieli w farmacji uczelnianej. Mechanizm: blokada ACE → ↓ ang II + ↑ bradykininy (stąd suchy kaszel — 10–20%!) + ↑ ryzyko **obrzęku naczynioruchowego** (ważne stomatologicznie — może komplikować zabiegi w okolicy ust i krtani!).',
 'ACEI',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-06-011', 'FARM-06',
 'Przeciwwskazania do stosowania inhibitorów konwertazy angiotensyny obejmują:',
 '[
   {"id":"a","text":"ciążę"},
   {"id":"b","text":"jednostronne zwężenie tętnicy nerkowej"},
   {"id":"c","text":"obustronne zwężenie tętnic nerkowych"},
   {"id":"d","text":"A i B prawidłowe"},
   {"id":"e","text":"A i C prawidłowe"}
 ]'::jsonb,
 'e',
 '**Bezwzględne przeciwwskazania do ACEI**: (A) **ciąża** — teratogenne (oligohydramnion, uszkodzenie nerek płodu w II/III trymestrze, hipoplazja czaszki); (C) **obustronne zwężenie tt. nerkowych** lub jednostronne na **jedynej czynnej nerce** — ACEI blokują napięcie ang II w tętniczce odprowadzającej (krytycznie potrzebne przy zwężeniu doprowadzającej) → utrata GFR, AKI; obrzęk naczynioruchowy w wywiadzie. **Jednostronne** zwężenie (B) przy zdrowej drugiej nerce — **względne**, nie bezwzględne. Stąd A + C → odp. E. *Względne*: hiperkaliemia >5.5, eGFR <30, kaszel po ACEI (przejście na ARB).',
 'ACEI',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-06-012', 'FARM-06',
 'Lekami wpływającymi na hamowanie działania symportera NKCC są:',
 '[
   {"id":"a","text":"diuretyki osmotyczne"},
   {"id":"b","text":"diuretyki tiazydowe"},
   {"id":"c","text":"diuretyki pętlowe"},
   {"id":"d","text":"diuretyki oszczędzające potas"},
   {"id":"e","text":"antagoniści aldosteronu"}
 ]'::jsonb,
 'c',
 '**Symporter Na+/K+/2Cl- (NKCC2)** w grubym ramieniu wstępującej **pętli Henlego** — reabsorbuje 25% Na+ z moczu pierwotnego (najwięcej ze wszystkich segmentów!). **Diuretyki pętlowe** (*furosemid*, *torasemid*, *bumetanid*, *kwas etakrynowy*) blokują NKCC2 → masywna diureza + utrata K+, Mg2+, Ca2+. **Najsilniejsze diuretyki**, działają nawet przy eGFR <30. Wskazania: HF, obrzęki nerczycowe, hiperkalcemia, obrzęk płuc i.v. NoP: hipokaliemia, hipomagnezemia, hiperurykemia, **ototoksyczność** (zwłaszcza kwas etakrynowy lub w skojarzeniu z aminoglikozydami!). *Tiazydy* — blokują **NCC** w cewce dystalnej; *oszczędzające K+* — ENaC (amiloryd) lub MR (spironolakton).',
 'Diuretyki pętlowe',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-07 (2 pytania) ======================

('farm-07-004', 'FARM-07',
 'Glikozydy naparstnicy wywołują działanie:',
 '[
   {"id":"a","text":"chronotropowo -, inotropowo -, dromotropowo +"},
   {"id":"b","text":"chronotropowo +, inotropowo +, batmotropowo +"},
   {"id":"c","text":"chronotropowo -, inotropowo +, batmotropowo +"},
   {"id":"d","text":"chronotropowo -, inotropowo +, dromotropowo +"},
   {"id":"e","text":"chronotropowo +, inotropowo +, batmotropowo +"}
 ]'::jsonb,
 'c',
 '**Digoksyna** (i historyczna *digitoksyna*) — glikozyd nasercowy. Mechanizm: blokuje **Na+/K+-ATPazę** kardiomiocytów → ↑ Na+ wewnątrz → spada gradient dla wymiennika Na+/Ca2+ → ↑ Ca2+ wewnątrz → **wzmocnienie skurczu (inotropowo +)**. Działanie wagomimetyczne (na n. X) na węzeł SA → **↓ HR (chronotropowo -)** + na węzeł AV → **↓ przewodzenia (dromotropowo -)**. **Batmotropowo +** = ↑ pobudliwości komórek mięśniowych → skłonność do **arytmii** (wąski indeks terapeutyczny!). Stąd C. **Antidotum**: Fab anty-digoksyna (*Digibind*). NoP: nudności, **widzenie na żółto (xanthopsia)**, arytmie, hiperkaliemia w zatruciu ostrym.',
 'Glikozydy naparstnicy',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-07-005', 'FARM-07',
 'Lekiem hipolipemizującym będącym inhibitorem enzymu reduktazy HMG-CoA jest:',
 '[
   {"id":"a","text":"gemfibrozyl"},
   {"id":"b","text":"pitawastatyna"},
   {"id":"c","text":"cholestyramina"},
   {"id":"d","text":"kwas nikotynowy"},
   {"id":"e","text":"mipomersen"}
 ]'::jsonb,
 'b',
 '**Statyny** (sufiks **-statyna**) — inhibitory **reduktazy HMG-CoA**, enzymu szybkości szlaku syntezy cholesterolu w wątrobie → ↓ cholesterolu wewnątrzkomórkowego → ↑ ekspresji **receptorów LDL** → ↑ wychwytu LDL z krwi → ↓ LDL-C o 20–55%. Klasa: *atorwastatyna*, *rosuwastatyna* (najsilniejsze), *simwastatyna*, *prawastatyna*, *fluwastatyna*, *pitawastatyna*, *lowastatyna*. NoP: **miopatia/rabdomioliza**, ↑ ALT, ↑ ryzyka nowej cukrzycy. *Gemfibrozyl* — fibrat (PPAR-α, ↓ TG); *cholestyramina* — żywica wiążąca kw. żółciowe; *kwas nikotynowy* — niacyna (↑ HDL); *mipomersen* — anty-apoB-100 (rzadko, FH).',
 'Statyny',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-09 (3 pytania) ======================

('farm-09-008', 'FARM-09',
 'Anestetykiem dożylnym będącym przedstawicielem barbituranów jest:',
 '[
   {"id":"a","text":"propofol"},
   {"id":"b","text":"tiopental"},
   {"id":"c","text":"etomidat"},
   {"id":"d","text":"ketamina"},
   {"id":"e","text":"midazolam"}
 ]'::jsonb,
 'b',
 '**Tiopental** — **barbituran ultrakrótko działający** podawany **i.v.** do indukcji znieczulenia → szybkie wnikanie do mózgu (lipofilność) → niemal natychmiastowy efekt; krótki dzięki **redystrybucji** do tkanek o mniejszym przepływie (nie dzięki metabolizmowi!). Dziś **wyparty przez propofol**, ale wciąż używany w niektórych krajach. NoP: hipotensja, depresja oddechowa, paradoksalne pobudzenie u dzieci. **Bezwzględne PRZW: porfiria** (indukuje syntezę porfiryn → ostry napad). *Propofol* — pochodna fenolowa; *etomidat* — imidazolowy (kardiostabilny, ale supresja kory nadnerczy!); *ketamina* — antagonista NMDA + **silne działanie przeciwbólowe** (zalety!); *midazolam* — benzodiazepina.',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-09-009', 'FARM-09',
 'Do objawów zatrucia lidokainą należą:',
 '[
   {"id":"a","text":"niepokój, mrowienie wokół ust, szum w uszach, metaliczny smak w ustach"},
   {"id":"b","text":"drżenie mięśniowe, podwójne widzenie"},
   {"id":"c","text":"zaburzenia świadomości, drgawki"},
   {"id":"d","text":"hipotensja, bradykardia"},
   {"id":"e","text":"wszystkie powyższe"}
 ]'::jsonb,
 'e',
 '**Toksyczność systemowa LA — LAST** (*Local Anesthetic Systemic Toxicity*) rozwija się stopniowo po przekroczeniu dawki lub przy donaczyniowym podaniu: (A) **wczesne** — niepokój, **mrowienie wokół ust** (perioralne!), *metaliczny smak*, szum w uszach, dyzartria; (B) **progresja** — drżenie mięśniowe, podwójne widzenie, oczopląs; (C) **ciężkie OUN** — zaburzenia świadomości, **drgawki uogólnione**; (D) **kardiotoksyczność** — hipotensja, bradykardia, arytmie, **zatrzymanie krążenia**. **Odtrutka**: 20% emulsja lipidowa (*lipid rescue* — bolus 1.5 ml/kg + wlew). Stomatologicznie: max dawka lidokainy z adrenaliną **7 mg/kg** (max 500 mg dorosły); bez adrenaliny — 4.4 mg/kg.',
 'Lidokaina',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-09-010', 'FARM-09',
 'Czas działania środka znieczulającego miejscowo zależy od:',
 '[
   {"id":"a","text":"lipofilności leku"},
   {"id":"b","text":"stopnia unaczynienia tkanki"},
   {"id":"c","text":"dodatku środka obkurczającego naczynia"},
   {"id":"d","text":"B i C"},
   {"id":"e","text":"wszystkie wymienione"}
 ]'::jsonb,
 'e',
 '**Czas działania LA zależy od trzech głównych czynników**: (A) **lipofilność** leku — bardziej lipofilne (bupiwakaina, etidokaina) → silniejsze wiązanie z białkami błonowymi → **dłuższe działanie**; (B) **unaczynienie tkanki** — im więcej naczyń, tym szybsze wchłanianie do krwi → krótsze działanie miejscowe (np. śluzówka jamy ustnej vs. okolica skóry pleców); (C) **wazokonstryktor** (adrenalina 1:100 000 lub 1:200 000) → ↓ wchłaniania → wydłuża działanie + ↓ toksyczność systemową + lepsza hemostaza. Stąd wszystkie A–C → odp. E. *pKa* wpływa na **początek** (nie czas) działania (im niższe, więcej formy niezjonizowanej → szybciej).',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-12 (1 pytanie) ======================

('farm-12-010', 'FARM-12',
 'Do grupy leków rozszerzających oskrzela nie należą:',
 '[
   {"id":"a","text":"agoniści receptorów β₂-adrenergicznych"},
   {"id":"b","text":"glikokortykosteroidy"},
   {"id":"c","text":"antagoniści receptorów muskarynowych"},
   {"id":"d","text":"inhibitory fosfodiesterazy typu 4B"},
   {"id":"e","text":"metyloksantyny"}
 ]'::jsonb,
 'b',
 '**Bronchodilatatory** (leki rozszerzające oskrzela): (A) **β2-agoniści** — SABA (salbutamol, fenoterol), LABA (formoterol, salmeterol), U-LABA (indakaterol, olodaterol); (C) **antymuskarynowe** — SAMA (ipratropium), LAMA (tiotropium, umeklidynium, glikopironium); (D) **inhibitory PDE4** (roflumilast — głównie przeciwzapalny w POChP, ale też lekko rozszerza); (E) **metyloksantyny** (teofilina, aminofilina — niespecyficzne inhibitory PDE + antagoniści adenozyny). **Glikokortykosteroidy (B)** działają **przeciwzapalnie** (↓ obrzęku, ↓ ekspresji IgE, ↓ napływu eozynofilów), **NIE rozszerzają oskrzeli bezpośrednio** — choć ich efekt poprawia ekspresję β2 i ułatwia działanie bronchodilatatorów.',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-13 (3 pytania) ======================

('farm-13-010', 'FARM-13',
 'Fluorochinolonem wykazującym największą aktywność przeciwko Pseudomonas aeruginosa jest:',
 '[
   {"id":"a","text":"lewofloksacyna"},
   {"id":"b","text":"ofloksacyna"},
   {"id":"c","text":"moksyfloksacyna"},
   {"id":"d","text":"cyprofloksacyna"},
   {"id":"e","text":"enoksacyna"}
 ]'::jsonb,
 'd',
 '**Cyprofloksacyna** — fluorochinolon **II generacji** z **najsilniejszym działaniem na Pseudomonas aeruginosa** wśród klasycznych chinolonów (i jeden z niewielu doustnych anti-Pseudomonas!). *Lewofloksacyna* — III generacja, dobre Gram(+) (S. pneumoniae), słabsze P. aeruginosa. *Moksyfloksacyna* — IV generacja, świetna na **beztlenowce i atypowe**, ale **NIE działa** na Pseudomonas + nie używać w UTI (nie koncentruje się w moczu!). **Reguła pamięciowa**: na Pseudomonas idzie ta na **C-** (cypro). NoP fluorochinolonów: **tendinopatie** (zerwanie ścięgna Achillesa, FDA black box!), ↑ QTc, dysglikemia, neuropatia.',
 'Fluorochinolony',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-13-011', 'FARM-13',
 'Wskaż penicylinę przeciwgronkowcową:',
 '[
   {"id":"a","text":"penicylina G"},
   {"id":"b","text":"kloksacylina"},
   {"id":"c","text":"amoksycylina"},
   {"id":"d","text":"ampicylina"},
   {"id":"e","text":"piperacylina"}
 ]'::jsonb,
 'b',
 '**Penicyliny izoksazolilowe** (kloksacylina, *dikloksacylina*, *flukloksacylina*, *oksacylina*, *nafcylina*) — **oporne na β-laktamazę gronkowca** → leki z wyboru w zakażeniach **MSSA** (*methicillin-sensitive S. aureus*). **Nie działają na MRSA** (oporność przez PBP2a → wankomycyna, linezolid, daptomycyna, ceftarolina). *Penicylina G (benzylopenicylina)* — streptokoki, treponema (kiła), beztlenowce jamy ustnej — ale **wrażliwa** na β-laktamazę. *Amoksycylina/ampicylina* (aminopenicyliny) — szersze spektrum Gram(-), ale też wrażliwe (chyba że z kwasem klawulanowym). *Piperacylina* — ureidopenicylina, anti-Pseudomonas (zwykle z tazobaktamem).',
 'Penicyliny',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-13-012', 'FARM-13',
 'Wankomycyna jest przedstawicielem:',
 '[
   {"id":"a","text":"glikopeptydów"},
   {"id":"b","text":"monobaktamów"},
   {"id":"c","text":"aminoglikozydów"},
   {"id":"d","text":"azalidów"},
   {"id":"e","text":"ketolidów"}
 ]'::jsonb,
 'a',
 '**Wankomycyna** (i *teikoplanina*, *dalbawancyna*, *telawancyna*, *oritawancyna*) — **glikopeptydy**, wiążą się z **D-Ala-D-Ala** prekursora peptydoglikanu → blokują transglikozylację i krzyżowe sieciowanie ściany Gram(+). Kluczowe wskazania: **MRSA, MRSE, Enterokoki, C. difficile** (doustnie — nie wchłania się!). NoP: **oto- + nefrotoksyczność** (mniejsze niż aminoglikozydy), **red man syndrome** (uwolnienie histaminy przy szybkim wlewie — *niealergiczne*!). Oporność VRE = zamiana D-Ala-D-Ala na **D-Ala-D-Lac**. *Monobaktamy* — aztreonam (tylko Gram-); *aminoglikozydy* — gentamycyna itp.; *azalidy* — azytromycyna; *ketolidy* — telitromycyna (wycofany).',
 'Wankomycyna',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-14 (3 pytania) ======================

('farm-14-006', 'FARM-14',
 'Wskaż lek będący inhibitorem wejścia, stosowanym w leczeniu infekcji wirusem HIV:',
 '[
   {"id":"a","text":"emtrycytabina"},
   {"id":"b","text":"tenofowir"},
   {"id":"c","text":"enfuwirtyd"},
   {"id":"d","text":"zydowudyna"},
   {"id":"e","text":"atazanawir"}
 ]'::jsonb,
 'c',
 '**Enfuwirtyd (T-20)** — **inhibitor fuzji**, syntetyczny peptyd 36-aminokwasowy wiążący się z gp41 wirusa HIV → zapobiega zmianie konformacyjnej koniecznej do **fuzji** błony wirusa z komórką → wirus nie wchodzi. Podawany **podskórnie 2×/dobę** (peptyd nie ma postaci p.o.) — lek rezerwowy w wielolekoopornym HIV. Inne **inhibitory wejścia**: *marawirok* (antagonista koreceptora **CCR5** — wymaga testu tropizmu!), *ibalizumab* (anty-CD4 mAb), *fostemsawir* (inhibitor przyczepiania gp120). *Emtrycytabina*, *tenofowir*, *zydowudyna* — NRTI; *atazanawir* — PI.',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-14-007', 'FARM-14',
 'Wskaż lek należący do grupy inhibitorów proteazy, stosowanym w leczeniu infekcji wirusem HIV:',
 '[
   {"id":"a","text":"emtrycytabina"},
   {"id":"b","text":"tenofowir"},
   {"id":"c","text":"enfuwirtyd"},
   {"id":"d","text":"zidowudyna"},
   {"id":"e","text":"atazanawir"}
 ]'::jsonb,
 'e',
 '**Atazanawir** — **inhibitor proteazy HIV** (sufiks **-nawir** = nazwa rodziny PI). Blokuje cięcie poliprotein *gag-pol* przez proteazę wirusa → wirion nie dojrzewa, jest **niezakaźny**. Charakterystyka atazanawiru: dawkowanie **1×/dobę**, mniej dyslipidemii niż starsze PI, ale **hiperbilirubinemia** (przypomina zespół Gilberta — żółtaczka bez hepatotoksyczności). Wzmacniany *rytonawirem* lub *kobicystatem* (boostery przez CYP3A4). Inne PI: *darunawir* (najnowszy, najlepsza bariera oporności), *lopinawir/rytonawir*, *rytonawir* (sam tylko jako booster). *Emtrycytabina, tenofowir, zydowudyna* — NRTI; *enfuwirtyd* — inhibitor fuzji.',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

('farm-14-008', 'FARM-14',
 'Lekiem o budowie polienowej, stosowanym w leczeniu infekcji grzybiczych, cechującym się bardzo licznymi działaniami niepożądanymi w postaci nefro- i hepatotoksyczności jest:',
 '[
   {"id":"a","text":"flucytozyna"},
   {"id":"b","text":"amfoterycyna B"},
   {"id":"c","text":"flukonazol"},
   {"id":"d","text":"kaspofungina"},
   {"id":"e","text":"terbinafina"}
 ]'::jsonb,
 'b',
 '**Amfoterycyna B** — **polien** (wiele wiązań podwójnych w pierścieniu), wiąże *ergosterol* błony grzybów → tworzy **pory** → wyciek K+ i Mg2+, śmierć komórki. **Szerokie spektrum**: Candida (wszystkie szczepy!), Aspergillus, Cryptococcus, dymorficzne, Leishmania (poza grzybami!). **Liczne NoP** (przezwisko *„amphoterrible"*): (1) **nefrotoksyczność** — kumulacyjna, dawkozależna; (2) **gorączka, dreszcze, hipotensja** podczas infuzji (mediatory zapalne); (3) **hipokaliemia, hipomagnezemia**; (4) hepatotoksyczność. Stąd preferowane są **formy liposomalne** (*AmBisome*) — mniej NoP. *Flukonazol* — azol; *kaspofungina* — echinokandyna (β-1,3-glukan); *terbinafina* — alliloamina; *flucytozyna* — antymetabolit.',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-15 (1 pytanie) ======================

('farm-15-004', 'FARM-15',
 'Wskaż prawidłowe zdanie dot. inhibitorów pompy protonowej:',
 '[
   {"id":"a","text":"przedstawicielem tej grupy leków jest cymetydyna"},
   {"id":"b","text":"cechują się bardzo nasilonymi działaniami niepożądanymi"},
   {"id":"c","text":"wywołują natychmiastowy efekt zobojętniający kwas solny"},
   {"id":"d","text":"są stosowane w leczeniu zespołu Zollingera-Ellisona"},
   {"id":"e","text":"nie mogą być stosowane drogą dożylną"}
 ]'::jsonb,
 'd',
 '**PPI** (omeprazol, pantoprazol, lansoprazol, ezomeprazol, rabeprazol — sufiks **-prazol**) — *proleki* aktywowane w kwaśnym pH komórek okładzinowych → **nieodwracalnie** wiążą **H+/K+-ATPazę** → ↓ wydzielania HCl o 95–99%. **Zespół Zollingera-Ellisona** (*gastrinoma* — guz wydzielający gastrynę → masywne wydzielanie HCl → mnogie wrzody + biegunki sekrecyjne) — wskazanie do **wysokodawkowych PPI**. *Cymetydyna* (A) to **H2-bloker**, nie PPI; (B) PPI mają **mało** NoP, są bardzo bezpieczne; (C) efekt jest **opóźniony** (pełny po kilku dniach — wymaga odnowy ATPazy); (E) są **dostępne i.v.** (np. omeprazol, pantoprazol w krwawiących wrzodach). NoP długotrwale: ↓ wchłaniania B12, ↑ ryzyka *C. difficile*, złamań osteoporotycznych.',
 NULL,
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin'),

-- ====================== FARM-17 (1 pytanie) ======================

('farm-17-004', 'FARM-17',
 'Wskaż szybko działający analog insulinowy:',
 '[
   {"id":"a","text":"insulina lispro"},
   {"id":"b","text":"insulina glarginowa"},
   {"id":"c","text":"insulina degludec"},
   {"id":"d","text":"insulina detemir"},
   {"id":"e","text":"insulina izofanowa"}
 ]'::jsonb,
 'a',
 '**Szybkodziałające analogi insuliny**: *lispro* (LysPro), *aspart*, *glulizyna* — zmodyfikowane sekwencje aminokwasowe zapobiegające agregacji w heksamery → **szybkie wchłanianie z s.c.** (początek ~15 min, szczyt 1 h, czas 3–4 h). Stosowane do **bolusów posiłkowych** w schemacie *basal-bolus*. **Ultraszybkie**: *faster aspart* (Fiasp), *ultra rapid lispro* (Lyumjev) — początek ~5 min. **Długodziałające analogi (bezszczytowe, 24+ h)**: *glargina* (Lantus, Toujeo), *detemir* (Levemir), *degludec* (Tresiba — najdłuższe ~42 h). *Insulina izofanowa (NPH)* — pośrednia, klasyczna **biosyntetyczna ludzka** (**nie analog!**) — z protaminą jako retardatem.',
 'Insuliny',
 'e_farm_2025/2',
 'FARMA SUM 2025 lek-dent II termin');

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
             'FARM-05', 'FARM-06', 'FARM-07', 'FARM-09',
             'FARM-12', 'FARM-13', 'FARM-14', 'FARM-15',
             'FARM-17'
           )
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
