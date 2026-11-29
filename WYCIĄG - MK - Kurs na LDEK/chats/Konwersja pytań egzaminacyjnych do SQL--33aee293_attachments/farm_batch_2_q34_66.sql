-- ============================================================
-- BATCH: e_farm_2025/1  ·  stoma-farmakologia
-- Pytania: 34-66 z egzaminu FARMA SUM 2025 lek-dent I termin
-- Topics dotknięte: FARM-02, 03, 04, 06, 09, 10, 12, 13, 14, 15
-- Author: Claude                Date: 2026-05-19
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
VALUES

-- ====================== FARM-02 (1 pytanie) ======================

('farm-02-006', 'FARM-02',
 'Lodoksamid jest stosowany:',
 '[
   {"id":"a","text":"w profilaktyce napadów duszności w astmie o niewielkim nasileniu"},
   {"id":"b","text":"długotrwale jako lek pomocniczy w ciężkiej astmie"},
   {"id":"c","text":"w atopowym zapaleniu skóry i zapaleniu zatok z obecnością polipów"},
   {"id":"d","text":"w zespołach charakteryzujących się hipereozynofilią, takich jak zespół Churga–Strauss lub eozynofilowe zapalenie przełyku"},
   {"id":"e","text":"w alergicznym zapaleniu spojówki bądź rogówki oka"}
 ]'::jsonb,
 'e',
 '**Lodoksamid** — *stabilizator komórek tucznych* (podobny do kromoglikanu i nedokromilu) → hamuje degranulację mastocytów → blokuje uwalnianie histaminy i leukotrienów. Stosowany **miejscowo do worka spojówkowego** w *alergicznym zapaleniu spojówki i rogówki*, szczególnie w **VKC** (vernal keratoconjunctivitis) i AKC. Astma — to tradycyjnie domena kromoglikanu/nedokromilu; lodoksamid jest *okulistyczny*.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-03 (3 pytania) ======================

('farm-03-004', 'FARM-03',
 'Działanie niepożądane związane z hamowaniem wyłącznie COX-1 przez NLPZ to:',
 '[
   {"id":"a","text":"Uszkodzenie śluzówki żołądka"},
   {"id":"b","text":"Tendencja do zakrzepicy"},
   {"id":"c","text":"Zatrzymanie sodu i wody"},
   {"id":"d","text":"Upośledzenie owulacji"},
   {"id":"e","text":"Upośledzenie skurczów macicy"}
 ]'::jsonb,
 'a',
 '**COX-1** to enzym *konstytutywny* produkujący prostaglandyny **gastroprotekcyjne** (PGE2, PGI2) w błonie śluzowej żołądka — pobudzają wydzielanie śluzu i HCO3-, hamują HCl. Hamowanie COX-1 → ↓ śluzu i ↓ HCO3- → **wrzody, krwawienia z GI**. *Tendencja do zakrzepicy* (B) to efekt selektywnej blokady **COX-2** (koksyby! → ↓ PGI2 śródbłonkowej przy zachowanej TXA2 płytek). Retencja Na+/H2O — efekt obu COX w nerkach.',
 'NLPZ — COX-1/COX-2',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-005', 'FARM-03',
 'Przyjmowane przez pacjenta duże dawki NLPZ mogą:',
 '[
   {"id":"a","text":"Nasilać hiperglikemizujące działanie pochodnych sulfonylomocznika"},
   {"id":"b","text":"Nasilać działanie diuretyków pętlowych"},
   {"id":"c","text":"Zmniejszać skuteczność terapeutyczną inhibitorów ACE oraz β-adrenolityków"},
   {"id":"d","text":"Zmniejszają ryzyko drgawek w trakcie terapii fluorochinolonami"},
   {"id":"e","text":"Zmniejszają ryzyko krwawień w trakcie terapii antykoagulantami"}
 ]'::jsonb,
 'c',
 'NLPZ hamują syntezę nerkowych prostaglandyn rozszerzających **tętniczkę doprowadzającą** kłębuszka (PGE2, PGI2) → ↓ przepływu nerkowego → retencja Na+ i H2O → **wzrost RR**. To **antagonizuje** ACEI, sartany, β-blokery i diuretyki (osłabia ich efekt hipotensyjny). Dodatkowo NLPZ **nasilają** krwawienia z antykoagulantami (E fałsz), zwiększają hipoglikemizujące działanie sulfonylomoczników (A fałsz — kierunek odwrotny) i **obniżają** próg drgawkowy z fluorochinolonami (D fałsz).',
 'NLPZ — COX-1/COX-2',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-03-006', 'FARM-03',
 'Mielosupresja z agranulocytozą może być spowodowana długotrwałym stosowaniem:',
 '[
   {"id":"a","text":"Paracetamolu"},
   {"id":"b","text":"Ibuprofenu"},
   {"id":"c","text":"Celekoksybu"},
   {"id":"d","text":"Metamizolu"},
   {"id":"e","text":"Ketoprofenu"}
 ]'::jsonb,
 'd',
 '**Metamizol** (pyralginum) — pochodna *pirazolonu*, klasyczny powód **agranulocytozy** (idiosynkratyczna reakcja immunologiczna, ryzyko ~1:1000–1:10 000). Z tego powodu **wycofany w USA, UK i Skandynawii**; w Polsce wciąż dostępny (OTC). Inne agranulocytogenne klasycznie kojarzone: **klozapina** (psychiatria), **karbimazol/PTU** (tyreostatyki), **kotrimoksazol**. Paracetamol i ibuprofen takich efektów hematologicznych nie dają.',
 'NLPZ — COX-1/COX-2',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-04 (4 pytania) ======================

('farm-04-005', 'FARM-04',
 'Prawdą jest, iż leki β-adrenolityczne:',
 '[
   {"id":"a","text":"Powodują wzrost frakcji VLDL cholesterolu"},
   {"id":"b","text":"Powodują wzrost frakcji LDL cholesterolu"},
   {"id":"c","text":"Powodują wzrost frakcji HDL cholesterolu"},
   {"id":"d","text":"Powodują spadek frakcji LDL cholesterolu"},
   {"id":"e","text":"Powodują spadek histaminy"}
 ]'::jsonb,
 'a',
 '**β-blokery** (zwłaszcza nieselektywne jak propranolol) niekorzystnie zmieniają profil lipidowy: ↑ trójglicerydów (frakcji **VLDL**), ↓ HDL, LDL ~neutralnie. Mechanizm: blokada β2 hamuje lipazę lipoproteinową (LPL) → upośledzony katabolizm VLDL. **β1-selektywne** (bisoprolol, nebiwolol, metoprolol) — efekt znacznie słabszy, dlatego preferowane u pacjentów z dyslipidemią i cukrzycą. Karwedilol (α+β) — neutralny lub korzystny.',
 'β-blokery nieselektywne',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-006', 'FARM-04',
 'Wskaż zestaw selektywnych antagonistów receptora α₁:',
 '[
   {"id":"a","text":"Prazosyna, urapidyl, klonidyna"},
   {"id":"b","text":"Metoklopramid, metoprolol, metyldopa"},
   {"id":"c","text":"Klonidyna, metyldopa, guanetydyna"},
   {"id":"d","text":"Terazosyna, urapidyl, alfuzosyna"},
   {"id":"e","text":"Ergotamina, dihydroergotamina, dihydroergokryptyna"}
 ]'::jsonb,
 'd',
 '**Selektywne α1-blokery** mają sufiks *-azosyna/-osyna*: prazosyna, terazosyna, doksazosyna, alfuzosyna, tamsulosyna (najbardziej α1A-selektywna → BPH), silodosyna. **Urapidyl** to α1-bloker + agonista 5-HT1A (kryzy nadciśnieniowe i.v.). W A klonidyna *psuje* zestaw (α2 ośrodkowy, nie α1). C to sympatykolityki ośrodkowe/presynaptyczne; E — ergotaminy (α-blokery częściowe w migrenie). Nieselektywne α-blokery: *fentolamina*, *fenoksybenzamina* (przełomy guza chromochłonnego).',
 'α-blokery',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-007', 'FARM-04',
 'Lekiem stosowanym w leczeniu samoistnej hipotoni ortostatycznej jest:',
 '[
   {"id":"a","text":"Ergotamina"},
   {"id":"b","text":"Dihydroergotamina"},
   {"id":"c","text":"Klonidyna"},
   {"id":"d","text":"Midodryna"},
   {"id":"e","text":"Mirabegron"}
 ]'::jsonb,
 'd',
 '**Midodryna** — prolek aktywowany do *dezglimidodryny*, agonista **α1** → wazokonstrykcja tętniczek i żył → ↑ RR w pozycji stojącej. Lek z wyboru w *samoistnej hipotonii ortostatycznej* (POTS, neurogenna hipotonia, dysautonomia). *Klonidyna* działa odwrotnie (α2 ośrodkowy → ↓ RR); *ergotaminy* — α-blokery częściowe (migrena); *mirabegron* — β3-agonista w nadreaktywnym pęcherzu.',
 'Agoniści adrenergiczni α',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-04-008', 'FARM-04',
 'Które z wymienionych leków działają poprzez receptor β₃:',
 '[
   {"id":"a","text":"Mirtazapina, Newirapina"},
   {"id":"b","text":"Mirabegron, Dantrolen"},
   {"id":"c","text":"Nebiwolol, Mirabegron"},
   {"id":"d","text":"Celiprolol, Karwedilol"},
   {"id":"e","text":"Metoklopramid, Mianseryna"}
 ]'::jsonb,
 'c',
 '**Mirabegron** — pełny agonista **β3** w mięśniu wypieracza pęcherza → rozkurcz → lek na *nadreaktywny pęcherz moczowy*. **Nebiwolol** — β1-selektywny bloker z dodatkowym **agonistycznym działaniem na β3** w śródbłonku → uwalnianie **NO** → wazodylatacja (unikalny profil hemodynamiczny wśród β-blokerów). *Karwedilol* — α+β blokada (HF), *celiprolol* — β1-selektywny, *dantrolen* — RyR1 mięśniowy (hipertermia złośliwa), *mirtazapina* — atypowy antydepresant (α2, 5-HT2/3).',
 'β-blokery selektywne',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-06 (1 pytanie) ======================

('farm-06-005', 'FARM-06',
 'Diuretykiem oszczędzającym potas, który działa poprzez blokowanie kanału sodowego ENaC jest:',
 '[
   {"id":"a","text":"Spironolakton"},
   {"id":"b","text":"Amiloryd"},
   {"id":"c","text":"Indapamid"},
   {"id":"d","text":"Mannitol"},
   {"id":"e","text":"Koniwaptan"}
 ]'::jsonb,
 'b',
 '**Dwie podgrupy diuretyków oszczędzających potas:** (1) bezpośrednie blokery **ENaC** w cewce zbiorczej kortykalnej — *amiloryd*, *triamteren*; (2) antagoniści **receptora MR (aldosteronu)** — *spironolakton*, *eplerenon*. Efekt końcowy podobny (↓ reabsorpcji Na+ → ↓ wydzielania K+ → hiperkaliemia jako NoP), ale mechanizm różny. *Indapamid* — tiazyd; *mannitol* — osmotyczny; *koniwaptan* — antagonista wazopresyny V1A/V2 (hiponatremia).',
 'Diuretyki oszczędzające potas',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-09 (6 pytań) ======================

('farm-09-002', 'FARM-09',
 'Lekiem używanym w leczeniu stanów spastyczności mięśni działającym bezpośrednio w komórkach mięśniowych jest:',
 '[
   {"id":"a","text":"baklofen"},
   {"id":"b","text":"dantrolen"},
   {"id":"c","text":"tolperyzon"},
   {"id":"d","text":"tyzanidyna"},
   {"id":"e","text":"metokarbamol"}
 ]'::jsonb,
 'b',
 '**Dantrolen** blokuje **receptor rianodynowy RyR1** w siateczce sarkoplazmatycznej mięśni szkieletowych → blokada uwalniania Ca2+ → mięsień się rozkurcza. Wskazania: **hipertermia złośliwa** (powikłanie sukcynylocholiny i wziewnych anestetyków halogenowych — lek ratujący życie!), zespół neuroleptyczny złośliwy, ciężka spastyczność (po udarze, w SM). Inne miorelaksanty z listy działają **ośrodkowo**: *baklofen* (GABA-B), *tyzanidyna* (α2), *tolperyzon*, *metokarbamol*.',
 'Hipertermia złośliwa',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-09-003', 'FARM-09',
 'Wskaż zdanie fałszywe dotyczące leków miejscowo znieczulających:',
 '[
   {"id":"a","text":"dodanie NaHCO₃ do roztworu środka miejscowo znieczulającego przyspiesza wystąpienie znieczulenia"},
   {"id":"b","text":"kilkakrotne podanie leku w tę samą okolicę powoduje zanik jego działania"},
   {"id":"c","text":"podgrzanie preparatu do temperatury ciała obniża nieco jego pKa i przyspiesza działanie"},
   {"id":"d","text":"dodatek środka obkurczającego naczynia wydłuża działanie środka znieczulającego miejscowo"},
   {"id":"e","text":"hiperkaliemia, hipokalcemia oraz hipermagnezemia osłabiają działanie tych leków"}
 ]'::jsonb,
 'e',
 'E jest **fałszywe** — w rzeczywistości **hiperkaliemia** (depolaryzuje błonę → więcej kanałów Na+ w stanie inaktywowanym, bardziej wrażliwych na LA), **hipokalcemia** (destabilizuje błonę → łatwiejszy przepływ Na+) i **hipermagnezemia** — wszystkie **nasilają** działanie LA. Prawdziwe: **NaHCO3** alkalizuje roztwór → więcej formy niezjonizowanej, przenikalnej przez błonę (A). **Tachyfilaksja** po wielokrotnym podaniu w to samo miejsce (B). Podgrzanie ↓ pKa → ↑ formy niezjonizowanej (C). **Wazokonstryktor** (adrenalina) ↓ wchłaniania → wydłuża działanie i ↓ toksyczność (D).',
 'Znieczulenie miejscowe — amidy',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-09-004', 'FARM-09',
 'Do środków znieczulających miejscowo typu estrowego nie należy:',
 '[
   {"id":"a","text":"Prokaina"},
   {"id":"b","text":"Tetrakaina"},
   {"id":"c","text":"Benzokaina"},
   {"id":"d","text":"Lidokaina"},
   {"id":"e","text":"Wszystkie odpowiedzi prawidłowe"}
 ]'::jsonb,
 'd',
 '**Lidokaina** to **amid** (ma „i" przed „-kaina"!) — najpopularniejszy LA w stomatologii i medycynie. **Estry**: *prokaina*, *tetrakaina*, *benzokaina*, *chloroprokaina*, *kokaina* — metabolizowane przez **esterazy osoczowe** (krócej działają), częściej alergizują (metabolit PABA = hapten). **W stomatologii dziś używa się prawie wyłącznie amidów** (lidokaina, artikaina, mepiwakaina, bupiwakaina, ropiwakaina).',
 'Znieczulenie miejscowe — amidy',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-09-005', 'FARM-09',
 'Lekiem zwiotczającym, który wykazuje powinowactwo do receptorów nikotynowych, lecz nie posiada aktywności wewnętrznej nie jest:',
 '[
   {"id":"a","text":"Pankuronium"},
   {"id":"b","text":"Suksametonium"},
   {"id":"c","text":"Cisatrakurium"},
   {"id":"d","text":"Wekuronium"},
   {"id":"e","text":"Miwakurium"}
 ]'::jsonb,
 'b',
 'Definicja „powinowactwo bez aktywności wewnętrznej" = **antagonista kompetycyjny** = **niedepolaryzujący miorelaksant** (pankuronium, wekuronium, rokuronium, atrakurium, cisatrakurium, miwakurium). **Suksametonium (= sukcynylocholina)** to **depolaryzujący** miorelaksant = **agonista** nAChR (długi otwarty stan kanału) → najpierw fascykulacje, potem porażenie. Klasyk do szybkiej intubacji. NoP: *hipertermia złośliwa*, *hiperkaliemia*, bóle mięśni, ↑ ciśnienia śródgałkowego.',
 'Niedepolaryzujące miorelaksanty',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-09-006', 'FARM-09',
 'Wskaż zdanie prawdziwe dotyczące propofolu:',
 '[
   {"id":"a","text":"Jest anestetykiem ogólnym ze silnym działaniem przeciwbólowym"},
   {"id":"b","text":"Jego metabolizm wątrobowy jest bardzo wolny co sprawia, że może kumulować się w organizmie"},
   {"id":"c","text":"Jest stosowany wziewnie"},
   {"id":"d","text":"Jest stosowany do indukcji znieczulenia, lecz nie może być stosowany do podtrzymania znieczulenia"},
   {"id":"e","text":"Brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'e',
 '**Wszystkie A–D fałszywe**: (A) propofol ma **słabe** działanie przeciwbólowe — łączy się go z opioidami; (B) **szybki** metabolizm wątrobowy + duża objętość dystrybucji → **nie kumuluje się**, szybkie wybudzenie (zaleta!); (C) podawany **i.v.** (emulsja w intralipidzie — białe „mleko"), nie wziewnie; (D) stosowany **zarówno do indukcji jak i podtrzymania** anestezji (**TIVA** — *Total Intravenous Anesthesia*). NoP: hipotensja, ból w miejscu wstrzyknięcia, *zespół infuzji propofolu* (PRIS — kwasica, rabdomioliza) przy długich infuzjach.',
 'Propofol',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-09-007', 'FARM-09',
 'Do halogenowych anestetyków wziewnych nie zaliczymy:',
 '[
   {"id":"a","text":"Tiopentalu"},
   {"id":"b","text":"Halotanu"},
   {"id":"c","text":"Izofluranu"},
   {"id":"d","text":"Sewofuranu"},
   {"id":"e","text":"Wszystkie wymienione środki należą do wziewnych anestetyków pochodnych chlorowcowych"}
 ]'::jsonb,
 'a',
 '**Tiopental** — *barbituran ultrakrótko działający*, podawany **i.v.** do indukcji znieczulenia (historycznie, dziś wyparty przez propofol). **Nie jest** halogenowy ani wziewny. **Halogenowe wziewne anestetyki**: *halotan* (historyczny), *izofluran*, *enfluran*, *sewofluran*, *desfluran* — pochodne etylowo-metylowo-eterowe z atomami F/Cl/Br. Plus **podtlenek azotu (N2O)** — wziewny, ale **nie halogenowy** (w stomatologii do sedacji wziewnej).',
 'Wziewne anestetyki',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-10 (1 pytanie) ======================

('farm-10-001', 'FARM-10',
 'Wskazaniem do stosowania amantadyny jest: 1. profilaktyka oraz leczenie grypy A 2. leczenie objawów występujących w chorobie Parkinsona 3. terapia bólu (jako koanalgetyk) 4. zwalczanie pozapiramidowych działań niepożądanych neuroleptyków. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"2, 4"},
   {"id":"d","text":"1, 2, 3"},
   {"id":"e","text":"1, 2, 3, 4"}
 ]'::jsonb,
 'e',
 '**Amantadyna** to lek o **4 mechanizmach i wskazaniach**: (1) **grypa A** — blokuje białko M2 wirusa (kanał protonowy uniemożliwiający uncoating); (2) **choroba Parkinsona** — uwalnia dopaminę z presynaps + lekki antagonizm NMDA → łagodzi sztywność, drżenia, **dyskinezy polewodopowe**; (3) **koanalgetyk** w bólu neuropatycznym (antagonizm NMDA); (4) **EPS po neuroleptykach** — działanie dopaminergiczne kompensuje blokadę D2 (dystonia, parkinsonizm polekowy). Wszystkie 4 prawda.',
 'Agoniści dopaminy',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-12 (7 pytań) ======================

('farm-12-003', 'FARM-12',
 'Przeciwciało monoklonalne przeciwko IL-5, które po jednorazowym dożylnym podaniu wywołuje znaczące obniżenie odsetka eozynofilów we krwi krążącej i w płucach pacjentów z astmą oskrzelową na okres kilku tygodni to:',
 '[
   {"id":"a","text":"mepolizumab"},
   {"id":"b","text":"omalizumab"},
   {"id":"c","text":"montelukast"},
   {"id":"d","text":"zyleuton"},
   {"id":"e","text":"pitrakinra"}
 ]'::jsonb,
 'a',
 '**Mepolizumab** — humanizowane przeciwciało monoklonalne **anty-IL-5** → blokuje aktywację i przeżycie eozynofilów → ↓ eozynofilii we krwi i tkankach. Wskazania: *ciężka astma eozynofilowa*, *EGPA* (Churg-Strauss), zespół hipereozynofilowy. *Reslizumab* i *benralizumab* (anty-IL5Rα) — podobne. *Omalizumab* — anty-**IgE** (astma alergiczna); *montelukast* — antagonista CysLT1; *zyleuton* — inhibitor 5-LOX; *dupilumab* — anty-IL4Rα.',
 'Biologiczne w astmie',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-12-004', 'FARM-12',
 'Do leków o działaniu przeciwzapalnym stosowanych w leczeniu astmy nie należy:',
 '[
   {"id":"a","text":"roflumilast"},
   {"id":"b","text":"formoterol"},
   {"id":"c","text":"flutykazon"},
   {"id":"d","text":"nedokromil"},
   {"id":"e","text":"zyleuton"}
 ]'::jsonb,
 'b',
 '**Formoterol** = **LABA** (długo działający β2-agonista) → **rozszerza oskrzela**, **nie ma działania przeciwzapalnego**. Pozostałe to przeciwzapalne: *roflumilast* (PDE4-inhibitor, główne wskazanie POChP), *flutykazon* (ICS — kortykosteroid wziewny), *nedokromil* (stabilizator komórek tucznych), *zyleuton* (inhibitor 5-LOX → ↓ syntezy leukotrienów). W astmie LABA **zawsze** w skojarzeniu z ICS (monoterapia ↑ śmiertelność — patrz pytanie 29).',
 'LABA',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-12-005', 'FARM-12',
 'Do leków wykrztuśnych zwiększających objętość wydzieliny w drogach oddechowych należy:',
 '[
   {"id":"a","text":"Ambroksol"},
   {"id":"b","text":"Dekstran"},
   {"id":"c","text":"Dekstrometorfan"},
   {"id":"d","text":"Gwajafenezyna"},
   {"id":"e","text":"Brak prawidłowej odpowiedzi"}
 ]'::jsonb,
 'd',
 '**Gwajafenezyna** — klasyczny **ekspektorant**: pobudza wydzielanie wodnistego śluzu (przez nerw błędny) → ↑ objętości i ↓ lepkości plwociny → łatwiej odkrztusić. *Ambroksol* — **mukolityk** (rozluźnia gęsty śluz przez ↓ wiązań dwusiarczkowych mukopolisacharydów + ↑ surfaktantu) — inna grupa działania. *Dekstrometorfan* — przeciwkaszlowy (ośrodkowy NMDA-antagonista). *Dekstran* — płyn osoczozastępczy (objętość krwi, nie plwociny).',
 'Wykrztuśne — mukolityki',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-12-006', 'FARM-12',
 'Do leków przeciwkaszlowych o działaniu centralnym nie zaliczymy:',
 '[
   {"id":"a","text":"Kodeiny"},
   {"id":"b","text":"Butamiratu"},
   {"id":"c","text":"Dekstrometorfanu"},
   {"id":"d","text":"Lewodropropizyny"},
   {"id":"e","text":"Folkodeiny"}
 ]'::jsonb,
 'd',
 '**Centralne przeciwkaszlowe** (działają w ośrodku kaszlu rdzenia przedłużonego): *kodeina*, *folkodeina* — **opioidowe** (uzależniające); *dekstrometorfan* — NMDA-antagonista + sigma-agonista (popularny OTC, w wysokich dawkach halucynogenny); *butamirat* — niereopioidowy, bezpieczny. **Lewodropropizyna** — **obwodowy** mechanizm (modulacja receptorów kaszlowych w drogach oddechowych, blokada uwalniania neuropeptydów), jak *benzonatat* i *moguisteina*.',
 'Przeciwkaszlowe nieopioidowe',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-12-007', 'FARM-12',
 'Do leków rozszerzających oskrzela o ultra długim okresie działania należą:',
 '[
   {"id":"a","text":"Tiotropium i indakaterol"},
   {"id":"b","text":"Ipratropium i formoterol"},
   {"id":"c","text":"Indakaterol i olodaterol"},
   {"id":"d","text":"Olodaterol i salmeterol"},
   {"id":"e","text":"Tiotropium i salmeterol"}
 ]'::jsonb,
 'c',
 '**Ultra-długo działające β2-agoniści (U-LABA, ≥24 h, dawkowanie 1×/dobę)**: *indakaterol*, *olodaterol*, *wilanterol*. **LABA (12 h, 2×/dobę)**: *salmeterol*, *formoterol*. *Tiotropium*, *umeklidynium*, *glikopironium* — **LAMA** (długo działające antagoniści muskarynowi, *też* 24 h, ale to inna klasa). W ciężkim POChP standard: **LAMA + U-LABA** (np. tiotropium + olodaterol) lub triple LAMA+LABA+ICS.',
 'LABA',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-12-008', 'FARM-12',
 'Lekiem stosowanym w leczeniu POChP, który działa poprzez hamowanie fosfodiesterazy typu 4 jest:',
 '[
   {"id":"a","text":"Moguisteina"},
   {"id":"b","text":"Roflumilast"},
   {"id":"c","text":"Mepolizumab"},
   {"id":"d","text":"Salmeterol"},
   {"id":"e","text":"Tiotropium"}
 ]'::jsonb,
 'b',
 '**Roflumilast** — selektywny inhibitor **fosfodiesterazy typu 4 (PDE4)** → ↑ cAMP w komórkach zapalnych (neutrofile, eozynofile, makrofagi) → **przeciwzapalnie** w ciężkim POChP z fenotypem zaostrzeń i przewlekłym bronchitis. Doustnie 1×/dobę. NoP: nudności, biegunka, **↓ masy ciała**, zaburzenia psychiczne (depresja — przeciwwskazanie!). *Teofilina* też hamuje PDE, ale **niesektywnie** (wszystkie izoenzymy → więcej NoP). Pozostałe leki z listy działają inaczej: *salmeterol* — LABA, *tiotropium* — LAMA, *mepolizumab* — anty-IL5.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-12-009', 'FARM-12',
 'Do działań niepożądanych, które mogą wystąpić podczas stosowania wziewnie glikokortykosteroidów zaliczymy: 1. Kandydozę jamy ustnej 2. Paradoksalny skurcz oskrzeli 3. Nadczynność kory nadnerczy 4. Osteoporozę 5. Zahamowanie wzrostu. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 4"},
   {"id":"b","text":"1, 3"},
   {"id":"c","text":"2, 4, 5"},
   {"id":"d","text":"1, 2, 4, 5"},
   {"id":"e","text":"1, 2, 3, 4, 5"}
 ]'::jsonb,
 'd',
 '**ICS** mają NoP **lokalne** i **systemowe**. *Lokalne*: **kandydoza jamy ustnej** (1) — płukanie ust po inhalacji minimalizuje! Istotne **stomatologicznie**, chrypka/afonia, **paradoksalny skurcz oskrzeli** (2). *Systemowe* (przy wyższych dawkach lub długim leczeniu): **osteoporoza** (4), **zahamowanie wzrostu u dzieci** (5) — zwykle łagodne (~1 cm finalnego wzrostu), zaćma, ścieńczenie skóry, łatwiejsze siniaki. **Nadczynność** kory nadnerczy (3) — **nie**, raczej **niedoczynność** przy supresji osi HPA. Stąd 1+2+4+5.',
 'ICS',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-13 (4 pytania) ======================

('farm-13-001', 'FARM-13',
 'Lekiem z grupy pochodnych nitrofuranu stosowanym w leczeniu niepowikłanych zakażeń gruczołu krokowego oraz zakażeń dróg moczowych jest:',
 '[
   {"id":"a","text":"nifuroksazyd"},
   {"id":"b","text":"fuzafungina"},
   {"id":"c","text":"furazydyna"},
   {"id":"d","text":"furazolidon"},
   {"id":"e","text":"fosfomycyna"}
 ]'::jsonb,
 'c',
 '**Furazydyna** (i analog **nitrofurantoina**) — pochodne **5-nitrofuranu** koncentrujące się w moczu → *niepowikłane zakażenia dolnych dróg moczowych* i prostaty (E. coli, Staphylococcus saprophyticus). *Nifuroksazyd* — nitrofuran do zakażeń **jelitowych** (wchłania się minimalnie, działa lokalnie). *Furazolidon* — historycznie pierwotniaki/Helicobacter. *Fuzafungina* — wziewny antybiotyk (wycofany 2016 — anafilaksja). *Fosfomycyna* — inhibitor MurA, pojedyncza dawka 3 g w UTI (inny mechanizm).',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-13-002', 'FARM-13',
 'Lekiem z grupy sulfonamidów stosowanym do worka spojówkowego jest:',
 '[
   {"id":"a","text":"sulfacetamid"},
   {"id":"b","text":"sulfadiazyna"},
   {"id":"c","text":"sulfametoksazol"},
   {"id":"d","text":"sulfasalazyna"},
   {"id":"e","text":"sulfadoksyna"}
 ]'::jsonb,
 'a',
 '**Sulfacetamid** — sulfonamid o **dobrej rozpuszczalności w neutralnym pH** (nie wytrąca się w łzach) → idealny do podania **do worka spojówkowego** (krople 10–30%, np. *Sulfacyl*). Pozostałe sulfonamidy: *sulfametoksazol* + trimetoprim = **kotrimoksazol** ogólnoustrojowo (UTI, PJP, biegunki), *sulfasalazyna* — IBD (rozkład w jelicie do 5-ASA + sulfapirydyna), *sulfadiazyna* — toksoplazmoza, *sulfadoksyna* + pirymetamina — malaria.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-13-003', 'FARM-13',
 'Do leków o działaniu oto- i nefrotoksycznym należy: 1. klarytromycyna 2. gentamycyna 3. wankomycyna 4. chloramfenikol. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"2, 3"},
   {"id":"d","text":"1, 2, 3"},
   {"id":"e","text":"1, 2, 3, 4"}
 ]'::jsonb,
 'c',
 'Klasyka **ototoksyczności i nefrotoksyczności**: **aminoglikozydy** (gentamycyna, amikacyna, tobramycyna, streptomycyna) — akumulacja w komórkach włosowych ucha wewnętrznego i nabłonku cewek proksymalnych nerki (mechanizm: agregacja w lizosomach). **Wankomycyna** — mniejszy ale realny efekt (uwaga: *red man syndrome* to **inny** problem, niealergiczny pseudoalergiczny). *Klarytromycyna* — głównie hepatotoksyczność i ↑ QTc. *Chloramfenikol* — **zespół szarego dziecka** (krążeniowy u noworodków) i anemia aplastyczna.',
 'Aminoglikozydy',
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-13-004', 'FARM-13',
 'Do leków wywołujących reakcję disulfiramową należy: 1. metronidazol 2. cefoperazon 3. amoksycylina 4. kotrymoksazol. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"1, 2"},
   {"id":"d","text":"1, 2, 3"},
   {"id":"e","text":"1, 2, 3, 4"}
 ]'::jsonb,
 'd',
 '**Uwaga — klucz nieprecyzyjny merytorycznie.** Klasyka leków **disulfiramopodobnych** (po alkoholu — czerwienienie, tachykardia, hipotensja, nudności, wymioty): **metronidazol** i tynidazol (hamują dehydrogenazę aldehydową → kumulacja aldehydu octowego), **cefoperazon** i inne cefalosporyny z grupą **N-MTT** (cefamandol, cefotetan, cefmenoksym). **Amoksycylina** klasycznie **nie powoduje** reakcji disulfiramowej — to nieprecyzyjne, choć niektóre polskie podręczniki ostrzegają z ostrożności. *Kotrimoksazol* — rzadkie doniesienia, niepewne. Na egzaminie idź z kluczem D.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-14 (4 pytania) ======================

('farm-14-001', 'FARM-14',
 'Inhibitorem neuraminidazy stosowanym doustnie w profilaktyce oraz leczeniu grypy A i B jest:',
 '[
   {"id":"a","text":"zanamiwir"},
   {"id":"b","text":"baloksawir"},
   {"id":"c","text":"ramiwir"},
   {"id":"d","text":"oseltamiwir"},
   {"id":"e","text":"peramiwir"}
 ]'::jsonb,
 'd',
 '**Oseltamiwir** (Tamiflu) — prolek doustny → kwas oseltamiwiru, **inhibitor neuraminidazy** wirusów grypy A i B → wirion nie odpina się od komórki gospodarza po replikacji → ↓ rozprzestrzeniania. Najskuteczniejszy w **<48 h od początku objawów** (skraca chorobę o ~1 dzień, redukuje powikłania). *Zanamiwir* — **wziewny** inhibitor NA. *Baloksawir* — inhibitor polimerazy (cap-snatching), **pojedyncza dawka p.o.** *Peramiwir* — **i.v.** inhibitor NA dla hospitalizowanych.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-14-002', 'FARM-14',
 'W zakażeniach glistą ludzką stosuje się:',
 '[
   {"id":"a","text":"prazykwantel"},
   {"id":"b","text":"iwermektynę"},
   {"id":"c","text":"niklozamid"},
   {"id":"d","text":"pirantel"},
   {"id":"e","text":"dietylokarbamazynę"}
 ]'::jsonb,
 'd',
 '**Pirantel** — agonista nAChR w złączu nerwowo-mięśniowym nicieni → **depolaryzacja → porażenie spastyczne → wydalenie z kałem**. Działa na *glistę ludzką (Ascaris lumbricoides)*, **owsika (Enterobius vermicularis)**, *tęgoryjca (Ancylostoma)*. *Mebendazol*/*albendazol* też skuteczne w glistnicy (blokują tubulinę → upośledzony wychwyt glukozy). *Prazykwantel* — tasiemce i przywry (*Schistosoma*). *Iwermektyna* — nicienie tkankowe, świerzb, onchocerkoza. *Niklozamid* — tasiemce. *DEC* — filariozy.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-14-003', 'FARM-14',
 'Lek o działaniu podobnym do nikotyny, porażający złącze nerwowo-mięśniowe robaków, który rzadko w dużych dawkach może wywołać efekty podobne do nikotyny u człowieka to:',
 '[
   {"id":"a","text":"lewamizol"},
   {"id":"b","text":"prazykwantel"},
   {"id":"c","text":"mebendazol"},
   {"id":"d","text":"niklozamid"},
   {"id":"e","text":"dietylokarbamazyna"}
 ]'::jsonb,
 'a',
 '**Lewamizol** — agonista **nikotynowych receptorów ACh** w złączu nerwowo-mięśniowym **robaków** (głównie glista, tęgoryjec) → porażenie spastyczne + wydalenie. W bardzo wysokich dawkach u człowieka — efekty *nikotynopodobne* (tachykardia, drżenie, wymioty, agranulocytoza!). Dziś w Europie rzadko (zastąpiony przez albendazol/mebendazol). Historycznie używany też jako **immunomodulator** w RZS i adjuwant w raku jelita grubego.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-14-004', 'FARM-14',
 'Wskaż zdanie prawdziwe dotyczące azolowych leków przeciwgrzybiczych: 1. wykazują szerokie spektrum działania 2. mogą być stosowane ogólnie i miejscowo 3. mogą blokować metabolizm niektórych hormonów 4. hamują aktywność ludzkich enzymów cytochromu p450 i przez to wchodzą w liczne interakcje. Prawidłowe odpowiedzi to:',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"2, 4"},
   {"id":"d","text":"1, 2, 4"},
   {"id":"e","text":"1, 2, 3, 4"}
 ]'::jsonb,
 'e',
 '**Azole** (flukonazol, itrakonazol, worykonazol, posakonazol, izawukonazol, ketokonazol — głównie miejscowo): (1) **szerokie spektrum** — Candida, Aspergillus, dermatofity, Cryptococcus, dimorficzne; (2) **ogólnie i miejscowo** (mikonazol, klotrimazol, ekonazol — miejscowo na skórę/błony śluzowe — istotne w **stomatologii** w kandydozie!); (3) **blokują steroidogenezę** — *ketokonazol* hamuje 17α-hydroksylazę → ↓ kortyzolu i testosteronu (kiedyś stosowany w Cushingu!); (4) **silne inhibitory CYP3A4/CYP2C9** → liczne interakcje (statyny, warfaryna, takrolimus, opioidy). Wszystkie 4 prawda.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

-- ====================== FARM-15 (2 pytania) ======================

('farm-15-001', 'FARM-15',
 'Fototoksyczność, niebieskawe podbarwienie skóry i zaburzenia wchłaniania kwasu foliowego to działania niepożądane, które mogą wystąpić podczas stosowania:',
 '[
   {"id":"a","text":"mesalazyny"},
   {"id":"b","text":"sulfasalazyny"},
   {"id":"c","text":"olsalazyny"},
   {"id":"d","text":"azatiopryny"},
   {"id":"e","text":"balsalazydy"}
 ]'::jsonb,
 'b',
 '**Sulfasalazyna** = *5-ASA + sulfapirydyna* połączone wiązaniem azowym, rozkładane przez bakterie jelitowe. Część **sulfonamidowa (sulfapirydyna)** odpowiada za większość NoP: **fototoksyczność**, **niebieskawe podbarwienie** skóry/moczu/potu/łez, **zaburzenia wchłaniania kwasu foliowego** (suplementacja kwasu foliowego **obowiązkowa**!), agranulocytoza, anemia hemolityczna (G6PD!), oligospermia. *Mesalazyna*, *olsalazyna*, *balsalazyd* — zawierają tylko **5-ASA** (bez sulfapirydyny) → znacznie mniej NoP, ale w zamian niezbyt skuteczne w jelicie cienkim. *Azatiopryna* — analog puryny.',
 NULL,
 'e_farm_2025/1',
 'FARMA SUM 2025 lek-dent I termin'),

('farm-15-002', 'FARM-15',
 'Aminokwas zwiększający usuwanie amoniaku z organizmu, stosowany w stanie przedśpiączkowym i czasie śpiączki wątrobowej to:',
 '[
   {"id":"a","text":"ornityna"},
   {"id":"b","text":"orlistat"},
   {"id":"c","text":"sylimaryna"},
   {"id":"d","text":"tymonacyk"},
   {"id":"e","text":"metionina"}
 ]'::jsonb,
 'a',
 '**Ornityna** (jako *L-ornityna L-asparaginian*, LOLA) — aminokwas wchodzący w **cykl mocznikowy** w wątrobie → ↑ usuwania amoniaku w postaci mocznika (zmniejszenie hiperamonemii — głównego sprawcy encefalopatii wątrobowej). Stosowana w *encefalopatii wątrobowej* (stan przedśpiączkowy i śpiączka wątrobowa) razem z **laktulozą** (↓ pH jelita → wiązanie NH3 do NH4+) i **ryfaksyminą** (↓ bakterii ureazododatnich w jelicie). *Orlistat* — inhibitor lipazy (otyłość). *Sylimaryna* — hepatoprotekcja (dyskusyjna). *Metionina* — odtrutka na zatrucie paracetamolem (alternatywa NAC).',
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
             'FARM-02', 'FARM-03', 'FARM-04', 'FARM-06',
             'FARM-09', 'FARM-10', 'FARM-12', 'FARM-13',
             'FARM-14', 'FARM-15'
           )
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
