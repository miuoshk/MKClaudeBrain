-- ============================================================
-- HISTOLOGIA — Batch HISLEK-e2025-2
-- Źródło: LDEK 2025 sesja 2
-- Liczba pytań: 59  (globalne ID 61–119)
-- Numeracja topic-level kontynuowana od batcha 1
-- ============================================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id,
  explanation, source_exam, source_code, question_type, is_active
)
VALUES

-- Q61 | HIST-19-009 | Układ rozrodczy | Endometrium — maksymalna grubość
('HIST-19-009', 'HIST-19',
 'W jakiej fazie endometrium osiąga największą grubość:',
 '[{"id":"a","text":"Proliferacyjnej (folikularnej)"},{"id":"b","text":"Wydzielniczej (lutealnej)"},{"id":"c","text":"Złuszczania (menstruacyjnej)"},{"id":"d","text":"Niedokrwiennej"},{"id":"e","text":"Proliferacyjnej późnej (przedowulacyjnej)"}]'::jsonb,
 'b',
 $E$**Endometrium** osiąga maksymalną grubość (**5–7 mm**) w **fazie wydzielniczej (lutealnej)** pod wpływem **progesteronu** z ciałka żółtego. Faza proliferacyjna kończy się grubością ~3–5 mm, faza złuszczania to złuszczona warstwa czynnościowa. W fazie wydzielniczej gruczoły stają się **kręte (piłowate)**, wypełnione **glikogenem i mucynami**, podścielisko jest **obrzęknięte**, **tętnice spiralne** wydłużone. Klinicznie: ocena grubości endometrium w USG — w fazie sekrecyjnej >7 mm wskazuje na przygotowanie do implantacji; u kobiet po menopauzie >5 mm wymaga diagnostyki onkologicznej.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-61', 'single_choice', true),

-- Q62 | HIST-18-006 | Gruczoły wewnątrzwydzielnicze | Oś przysadka–nadnercza — ACTH
('HIST-18-006', 'HIST-18',
 'Jaki hormon przysadki wpływa na wydzielanie hormonów kory nadnerczy:',
 '[{"id":"a","text":"TSH"},{"id":"b","text":"FSH"},{"id":"c","text":"ACTH"},{"id":"d","text":"LH"},{"id":"e","text":"GH"}]'::jsonb,
 'c',
 $E$**ACTH (kortykotropina, adrenokortykotropina)** wydzielany przez **komórki kortykotropowe** części przedniej przysadki (z prohormonu **POMC**) działa głównie na **warstwę pasmowatą** kory nadnerczy → wzrost wydzielania **kortyzolu**, w mniejszym stopniu na warstwę siatkowatą (DHEA). **Warstwa kłębkowata (aldosteron)** regulowana głównie przez **RAA i K⁺**, słabo przez ACTH. Wydzielanie ACTH kontrolowane przez **CRH** podwzgórza i **ujemne sprzężenie zwrotne** kortyzolu. Klinicznie: nadmiar ACTH z gruczolaka przysadki → **choroba Cushinga**; niedobór → wtórna niedoczynność nadnerczy.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-62', 'single_choice', true),

-- Q63 | HIST-19-010 | Układ rozrodczy | Pochodne przewodu Wolffa
('HIST-19-010', 'HIST-19',
 'Co powstaje z przewodu śródnercza (Wolffa) u mężczyzn:',
 '[{"id":"a","text":"Jajowód, macica i górna część pochwy"},{"id":"b","text":"Najądrze, nasieniowód, pęcherzyk nasienny i przewód wytryskowy"},{"id":"c","text":"Cewka moczowa i pęcherz moczowy"},{"id":"d","text":"Gruczoł krokowy i gruczoły opuszkowo-cewkowe"},{"id":"e","text":"Jądro i osłonka pochwowa jądra"}]'::jsonb,
 'b',
 $E$**Przewód śródnerczowy (Wolffa)** u płci męskiej pod wpływem **testosteronu** z **komórek Leydiga** rozwija się w: **przewodziki odprowadzające jądra** (z resztek śródnercza), **przewód najądrza, nasieniowód, pęcherzyk nasienny** i **przewód wytryskowy**. U kobiet zanika (resztki: torbiele Gartnera w ścianie pochwy). **Przewód przyśródnerczowy (Müllera)** daje u kobiet **jajowody, macicę, górną 1/3 pochwy**; u mężczyzn zanika pod wpływem **AMH** z komórek Sertolego (resztki: hydatyda Morgagniego, łagiewka sterczowa). Klinicznie: zespół niewrażliwości na androgeny → fenotyp żeński z zanikiem obu przewodów.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-63', 'single_choice', true),

-- Q64 | HIST-15-005 | Układ oddechowy | Embriologia — nagłośnia
('HIST-15-005', 'HIST-15',
 'Wskaż fałszywe stwierdzenie dotyczące embriologii układu oddechowego:',
 '[{"id":"a","text":"Pączek płucny wyrasta z brzusznej ściany jelita przedniego ok. 4. tygodnia"},{"id":"b","text":"Nagłośnia powstaje z łuku skrzelowego III i IV"},{"id":"c","text":"Pneumocyty typu II zaczynają produkować surfaktant ok. 24.–26. tygodnia ciąży"},{"id":"d","text":"Endoderma pączka płucnego daje nabłonek oskrzeli i pęcherzyków"},{"id":"e","text":"Mezoderma trzewna otaczająca pączek płucny daje chrząstki, mięśnie gładkie i tkankę łączną"}]'::jsonb,
 'b',
 $E$**Nagłośnia** powstaje z **wyniosłości nadnagłośniowej (hypobranchial eminence)** — głównie pochodnej **łuku gardłowego IV** (nie III). Z III łuku powstają m.in. dolna część kości gnykowej i unerwienie nerwem IX. Pączek płucny wyrasta ok. **4. tygodnia** z **brzusznej ściany jelita przedniego**, endoderma daje **nabłonek** dróg oddechowych, mezoderma trzewna → **chrząstki, mięśnie gładkie, tkanka łączna, naczynia**. Surfaktant pojawia się w fazie pęcherzykowej (~24.–26. tydz., wystarczająco od ~35. tygodnia). Klinicznie: nieprawidłowe rozdzielenie jelita przedniego → **przetoki tchawiczo-przełykowe**.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-64', 'single_choice', true),

-- Q65 | HIST-09-005 | Tkanka nerwowa | Bariera krew–mózg — składowe
('HIST-09-005', 'HIST-09',
 'Co buduje głównie barierę krew–mózg:',
 '[{"id":"a","text":"Pia mater i pajęczynówka"},{"id":"b","text":"Stopki astrocytów i błona graniczna podstawna"},{"id":"c","text":"Śródbłonek włośniczek z ciasnymi połączeniami międzykomórkowymi"},{"id":"d","text":"Mikroglej rezydentny otaczający naczynia"},{"id":"e","text":"Splot naczyniówkowy komór mózgu"}]'::jsonb,
 'c',
 $E$**Bariera krew–mózg (BBB)** tworzona głównie przez **śródbłonek włośniczek mózgowych typu ciągłego** z **wyjątkowo szczelnymi połączeniami zonula occludens** (claudin-5, occludin), brakiem fenestracji i minimalną pinocytozą. Wspierają ją: **błona podstawna**, **perycyty** i **stopki astrocytów** (kontrolują otoczenie, indukują BBB). Łącznie tworzą **jednostkę neurowaskularną**. Brak BBB w **narządach okołokomorowych** (CVO — szyszynka, neurohypofiza, area postrema, OVLT). Klinicznie: BBB przepuszcza związki lipofilne, glukozę (GLUT1), aminokwasy (LAT1) — utrudnia podawanie wielu leków; uszkodzenie BBB → SM, glejaki, zapalenia mózgu.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-65', 'single_choice', true),

-- Q66 | HIST-19-011 | Układ rozrodczy | Bariera krew–jądro
('HIST-19-011', 'HIST-19',
 'Wskaż prawdziwe twierdzenie o barierze krew–jądro:',
 '[{"id":"a","text":"Jest tworzona przez śródbłonek włośniczek śródmiąższu jądra"},{"id":"b","text":"Jest najbardziej szczelną fizyczną barierą krew–tkanka u ssaków"},{"id":"c","text":"Umożliwia swobodny transport białek osocza do światła kanalika nasiennego"},{"id":"d","text":"Jest tworzona głównie przez komórki Leydiga"},{"id":"e","text":"Zanika podczas spermatogenezy u dorosłych mężczyzn"}]'::jsonb,
 'b',
 $E$**Bariera krew–jądro** zbudowana jest z **połączeń zonula occludens** między sąsiadującymi **komórkami Sertolego** w dolnej części kanalika nasiennego — dzieli przedział na **podstawny** (spermatogonia, leptoten) i **przyświatłowy** (spermatocyty I rzędu, plemniki). Zawiera białka **claudin-11, occludin, ZO-1** — uznawana za **najszczelniejszą barierę krew–tkanka u ssaków**. Funkcja: izolacja **antygenów haploidalnych komórek** rozrodczych od układu immunologicznego i utrzymanie unikalnego mikrośrodowiska (wysokie stężenie ABP, testosteronu). Klinicznie: pęknięcie bariery (uraz, vasektomia, infekcja) → **przeciwciała przeciwplemnikowe** → niepłodność immunologiczna.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-66', 'single_choice', true),

-- Q67 | HIST-10-003 | Tkanka mięśniowa | Wrzeciono nerwowo-mięśniowe
('HIST-10-003', 'HIST-10',
 'Wskaż prawdziwe twierdzenie dotyczące wrzeciona nerwowo-mięśniowego:',
 '[{"id":"a","text":"Jest niewrażliwe na rozciąganie i pełni funkcję wyłącznie ruchową"},{"id":"b","text":"Stanowi receptor czuciowy odpowiadający na rozciąganie mięśnia"},{"id":"c","text":"Składa się wyłącznie z włókien ekstrafuzalnych"},{"id":"d","text":"Jest unerwione tylko przez włókna ruchowe α"},{"id":"e","text":"Występuje wyłącznie w mięśniu sercowym"}]'::jsonb,
 'b',
 $E$**Wrzeciono nerwowo-mięśniowe** to **mechanoreceptor proprioceptywny** w mięśniach szkieletowych — wrażliwe na **rozciąganie**. Zbudowane z **włókien intrafuzalnych** (z jądrami workowatymi *nuclear bag* i łańcuszkowymi *nuclear chain*) w otoczce łącznotkankowej, leżą **równolegle** do włókien ekstrafuzalnych. Unerwienie: **czuciowe Ia** (zakończenia pierścieniowo-spiralne) i **II** (kwiatowate), **ruchowe γ** (regulacja czułości). **Narządy ścięgniste Golgiego** w połączeniach mięśniowo-ścięgnistych odbierają **napięcie** (włókna Ib). Klinicznie: odruch ścięgnisty (kolanowy) wykorzystuje wrzeciona — łuk monosynaptyczny Ia → α-motoneuron.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-67', 'single_choice', true),

-- Q68 | HIST-06-004 | Tkanka tłuszczowa | Leptyna — działanie centralne
('HIST-06-004', 'HIST-06',
 'Leptyna wydzielana przez adipocyty żółte działa głównie na:',
 '[{"id":"a","text":"Trzustkę endokrynną"},{"id":"b","text":"Wątrobę"},{"id":"c","text":"Podwzgórze"},{"id":"d","text":"Korę nadnerczy"},{"id":"e","text":"Mięśnie szkieletowe"}]'::jsonb,
 'c',
 $E$**Leptyna** to **adipokina** wydzielana przez **adipocyty białe** proporcjonalnie do masy tkanki tłuszczowej. Działa na **podwzgórze** (jądro łukowate) → hamowanie neuronów **NPY/AgRP** (oreksygenicznych) i pobudzanie **POMC/CART** (anoreksygenicznych) → **uczucie sytości**, wzrost wydatku energetycznego. Pełni też funkcję sygnału neuroendokrynnego (puberta, oś gonadotropowa). Mnemonik: **"leptos" = chudy** po grecku. Klinicznie: mutacje genu leptyny → wczesna otyłość patologiczna; w typowej otyłości występuje **leptynooporność** (mimo wysokich stężeń efekt sytości upośledzony).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-68', 'single_choice', true),

-- Q69 | HIST-14-011 | Układ pokarmowy | HCO₃⁻ w soku trzustkowym
('HIST-14-011', 'HIST-14',
 'Główna rola jonów HCO₃⁻ w soku trzustkowym to:',
 '[{"id":"a","text":"Aktywacja trypsynogenu"},{"id":"b","text":"Alkalizacja kwaśnej treści żołądkowej w dwunastnicy"},{"id":"c","text":"Emulgowanie tłuszczów"},{"id":"d","text":"Buforowanie krwi wrotnej"},{"id":"e","text":"Pobudzanie skurczu pęcherzyka żółciowego"}]'::jsonb,
 'b',
 $E$**Wodorowęglany** w soku trzustkowym wydzielane są przez **komórki przewodów wstawkowych** (w tym **komórki centroacinarne**) i **przewodów wewnątrzzrazikowych** pod kontrolą **sekretyny** (uwalnianej z komórek S dwunastnicy w odpowiedzi na kwaśne pH). Funkcja: **neutralizacja kwaśnej treści** żołądkowej (HCl) po wpłynięciu do dwunastnicy — utrzymanie optymalnego pH (~8) dla **enzymów trzustkowych**. Klinicznie: niedobór HCO₃⁻ w **mukowiscydozie** (defekt CFTR w przewodach) → zatkanie kwaśnym, gęstym sokiem → niewydolność trzustki.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-69', 'single_choice', true),

-- Q70 | HIST-15-006 | Układ oddechowy | Pneumocyty I — bariera krew–powietrze
('HIST-15-006', 'HIST-15',
 'Pneumocyty typu I (komórki pęcherzykowe I rzędu) charakteryzują się tym, że:',
 '[{"id":"a","text":"Produkują surfaktant i magazynują go w ciałkach blaszkowatych"},{"id":"b","text":"Są sześcienne i bogate w mitochondria oraz RER"},{"id":"c","text":"Mają zdolność fagocytozy cząstek pyłu"},{"id":"d","text":"Są płaskie, silnie spłaszczone i ułatwiają wymianę gazową"},{"id":"e","text":"Stanowią pulę komórek macierzystych nabłonka pęcherzykowego"}]'::jsonb,
 'd',
 $E$**Pneumocyty typu I** są **bardzo spłaszczone** (cytoplazma ~0,2 μm grubości), pokrywają **~95% powierzchni pęcherzyków**. Tworzą wraz z **błoną podstawną** i **śródbłonkiem włośniczek** **barierę krew–powietrze** o minimalnej grubości — optymalizacja dyfuzji O₂ i CO₂. Połączone z sąsiadami **zonula occludens**. **Surfaktant** produkują pneumocyty typu II, które są też **pulą macierzystą**. **Makrofagi pęcherzykowe** fagocytują cząstki. Klinicznie: uszkodzenie pneumocytów I → wyciek białek osocza → błony szkliste w **DAD/ARDS**.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-70', 'single_choice', true),

-- Q71 | HIST-15-007 | Układ oddechowy | Pneumocyty II — surfaktant
('HIST-15-007', 'HIST-15',
 'Surfaktant pęcherzykowy produkowany jest przez:',
 '[{"id":"a","text":"Pneumocyty typu I"},{"id":"b","text":"Pneumocyty typu II"},{"id":"c","text":"Makrofagi pęcherzykowe"},{"id":"d","text":"Komórki Clary oskrzelików"},{"id":"e","text":"Komórki kubkowe oskrzeli"}]'::jsonb,
 'b',
 $E$**Pneumocyty typu II (komórki ziarniste, surfaktantotwórcze)** to komórki **sześcienne**, zwykle leżące w narożnikach pęcherzyków, bogate w **mitochondria**, **RER**, **aparat Golgiego** i charakterystyczne **ciałka blaszkowate (lamellar bodies)** — magazyny **surfaktantu**. Składniki surfaktantu: **DPPC** (główny), inne fosfolipidy + białka **SP-A, SP-B, SP-C, SP-D**. Stanowią ok. 60% liczby komórek pęcherzykowych (5% powierzchni). Pełnią też funkcję **macierzystą** — różnicują się w typ I po uszkodzeniu. Klinicznie: niedobór surfaktantu u wcześniaków → **RDS** (zespół błon szklistych); deksametazon podawany matce indukuje produkcję surfaktantu.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-71', 'single_choice', true),

-- Q72 | HIST-20-006 | Oko i ucho | Endolimfa — błędnik błoniasty
('HIST-20-006', 'HIST-20',
 'Zaburzenia składu endolimfy najprawdopodobniej wskazują na patologię:',
 '[{"id":"a","text":"Błędnika kostnego"},{"id":"b","text":"Trąbki słuchowej"},{"id":"c","text":"Ucha środkowego"},{"id":"d","text":"Błędnika błoniastego"},{"id":"e","text":"Nerwu twarzowego"}]'::jsonb,
 'd',
 $E$**Endolimfa** wypełnia **przewody błędnika błoniastego** (przewód ślimakowy, przewody półkoliste, łagiewka, woreczek). Skład **wyjątkowy**: wysokie **K⁺** (~150 mmol/l), niskie **Na⁺** (~1 mmol/l) — przypomina płyn wewnątrzkomórkowy. Generowana przez **prążek naczyniowy** w **ścianie zewnętrznej przewodu ślimakowego** i **komórki ciemne** plamek. Wokół błędnika błoniastego krąży **perilimfa** (skład jak ECF, wysoki Na⁺) w błędniku kostnym. Klinicznie: nadmiar endolimfy → **choroba Ménière** (napadowe zawroty głowy, szumy, postępujący niedosłuch).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-72', 'single_choice', true),

-- Q73 | HIST-14-012 | Układ pokarmowy | Nabłonek przełyku
('HIST-14-012', 'HIST-14',
 'Błonę śluzową przełyku pokrywa nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy walcowaty"},{"id":"b","text":"Wielorzędowy walcowaty migawkowy"},{"id":"c","text":"Wielowarstwowy płaski nierogowaciejący"},{"id":"d","text":"Wielowarstwowy płaski rogowaciejący"},{"id":"e","text":"Przejściowy"}]'::jsonb,
 'c',
 $E$Przełyk wyścielony jest **nabłonkiem wielowarstwowym płaskim nierogowaciejącym** — zapewnia odporność mechaniczną na pasaż pokarmu, pozostając uwilgocony (brak warstwy zrogowaciałej). Na **przejściu przełykowo-żołądkowym (linia Z)** następuje gwałtowna zmiana w **jednowarstwowy walcowaty** nabłonek żołądka. Klinicznie: **przełyk Barretta** — metaplazja jelitowa w dolnym przełyku (nabłonek walcowaty z komórkami kubkowymi) jako reakcja na przewlekły GERD; stan przedrakowy → ryzyko **gruczolakoraka**. Rak płaskonabłonkowy preferuje 1/3 środkową przełyku.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-73', 'single_choice', true),

-- Q74 | HIST-20-007 | Oko i ucho | Nabłonek spojówki
('HIST-20-007', 'HIST-20',
 'Spojówka pokryta jest nabłonkiem:',
 '[{"id":"a","text":"Wielowarstwowym płaskim rogowaciejącym"},{"id":"b","text":"Jednowarstwowym płaskim z mikrokosmkami"},{"id":"c","text":"Wielowarstwowym walcowatym/sześciennym z komórkami kubkowymi"},{"id":"d","text":"Wielorzędowym walcowatym migawkowym"},{"id":"e","text":"Przejściowym"}]'::jsonb,
 'c',
 $E$**Spojówka (conjunctiva)** wyścielona jest **nabłonkiem wielowarstwowym walcowatym/sześciennym** zawierającym **komórki kubkowe** — produkują **mucynowy składnik filmu łzowego** (warstwa wewnętrzna). Najwięcej komórek kubkowych w **załamku spojówki**. W okolicy granicy rogówkowo-spojówkowej (limbus) nabłonek przechodzi w **wielowarstwowy płaski nierogowaciejący rogówki**. Klinicznie: niedobór komórek kubkowych w **zespole suchego oka**, **niedoborze witaminy A** (kseroftalmia z plamami Bitota); OSSN — neoplazja powierzchniowa oka.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-74', 'single_choice', true),

-- Q75 | HIST-14-013 | Układ pokarmowy | Nabłonek jelita grubego
('HIST-14-013', 'HIST-14',
 'Błonę śluzową jelita grubego pokrywa nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy walcowaty"},{"id":"b","text":"Jednowarstwowy sześcienny"},{"id":"c","text":"Wielowarstwowy płaski"},{"id":"d","text":"Wielorzędowy walcowaty migawkowy"},{"id":"e","text":"Wielowarstwowy walcowaty z mikrokosmkami"}]'::jsonb,
 'a',
 $E$**Jelito grube** wyścielone jest **nabłonkiem jednowarstwowym walcowatym** z dwoma głównymi typami komórek: **kolonocytami** (z **mikrokosmkami** — wchłanianie wody i elektrolitów) oraz licznymi **komórkami kubkowymi** (więcej niż w jelicie cienkim). **Brak kosmków** (gładka powierzchnia z kryptami **Lieberkühna**), brak komórek Panetha (z wyjątkiem kątnicy/wstępnicy). **Anus** — przejście w **wielowarstwowy płaski**. Klinicznie: rak okrężnicy zwykle gruczolakorak z komórek nabłonka krypt; kolonoskopia z usuwaniem polipów gruczolakowatych — profilaktyka.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-75', 'single_choice', true),

-- Q76 | HIST-18-007 | Gruczoły wewnątrzwydzielnicze | Kalcytonina
('HIST-18-007', 'HIST-18',
 'Główną funkcją kalcytoniny jest:',
 '[{"id":"a","text":"Zwiększanie stężenia Ca²⁺ we krwi przez aktywację osteoklastów"},{"id":"b","text":"Obniżanie stężenia Ca²⁺ we krwi przez hamowanie osteoklastów"},{"id":"c","text":"Zwiększanie reabsorpcji fosforanów w nerkach"},{"id":"d","text":"Pobudzanie wchłaniania wapnia w jelicie"},{"id":"e","text":"Aktywacja witaminy D w nerkach"}]'::jsonb,
 'b',
 $E$**Kalcytonina** produkowana jest przez **komórki C (przypęcherzykowe, parafolikularne)** **tarczycy** (pochodzenie z grzebienia nerwowego, migrują z ciał ultimobranchialnych). Wydzielanie pobudza **hiperkalcemia**. Działanie: **obniża stężenie Ca²⁺ i fosforanów** we krwi przez **hamowanie osteoklastów** (zmniejszenie resorpcji kości) i zwiększenie wydalania nerkowego. Antagonista **PTH**. U człowieka rola fizjologiczna minimalna — wycięcie tarczycy nie powoduje hiperkalcemii. Klinicznie: marker **raka rdzeniastego tarczycy** (z komórek C); stosowana w leczeniu hiperkalcemii i osteoporozy.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-76', 'single_choice', true),

-- Q77 | HIST-20-008 | Oko i ucho | Rogówka — błona Descemeta
('HIST-20-008', 'HIST-20',
 'Błona Descemeta to:',
 '[{"id":"a","text":"Najbardziej powierzchowna warstwa rogówki"},{"id":"b","text":"Błona podstawna nabłonka spojówki"},{"id":"c","text":"Błona podstawna śródbłonka rogówki"},{"id":"d","text":"Element soczewki oka"},{"id":"e","text":"Warstwa pigmentowa siatkówki"}]'::jsonb,
 'c',
 $E$**Rogówka** ma 5 warstw (od przodu): **nabłonek przedni** (wielowarstwowy płaski nierogowaciejący), **warstwa Bowmana** (zmodyfikowana błona podstawna), **istota właściwa (stroma)** — ~90% grubości, **błona Descemeta** (gruba błona podstawna **śródbłonka rogówki**, kolagen typu IV i VIII), **śródbłonek rogówki** (jednowarstwowy płaski, niereplikujący). Śródbłonek aktywnie usuwa wodę z istoty właściwej — utrzymuje **przezroczystość**. Klinicznie: pierścień **Kaysera-Fleischera** (depozyty miedzi w błonie Descemeta) → **choroba Wilsona**; uszkodzenie śródbłonka → obrzęk rogówki, utrata przezroczystości (dystrofia Fuchsa).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-77', 'single_choice', true),

-- Q78 | HIST-15-008 | Układ oddechowy | Oskrzela płatowe — nabłonek
('HIST-15-008', 'HIST-15',
 'Oskrzela płatowe wyścielone są nabłonkiem:',
 '[{"id":"a","text":"Wielowarstwowym płaskim nierogowaciejącym"},{"id":"b","text":"Wielorzędowym walcowatym migawkowym"},{"id":"c","text":"Jednowarstwowym sześciennym"},{"id":"d","text":"Jednowarstwowym płaskim"},{"id":"e","text":"Przejściowym"}]'::jsonb,
 'b',
 $E$Drzewo oskrzelowe od tchawicy do oskrzelików ma **nabłonek wielorzędowy walcowaty migawkowy** (klasyczny **nabłonek oddechowy**): komórki **migawkowe**, **kubkowe**, **podstawne** (macierzyste), **szczoteczkowe**, **DNES (Kulczyckiego)**. Wraz ze spadkiem kalibru: wysokość maleje, liczba komórek kubkowych spada, pojawiają się **komórki Clary** (oskrzeliki). W oskrzelikach końcowych nabłonek staje się **sześcienny migawkowy z komórkami Clary**, w oskrzelikach oddechowych przerywają go pęcherzyki. Klinicznie: w przewlekłym zapaleniu oskrzeli (POChP) **metaplazja płaskonabłonkowa** + hiperplazja komórek kubkowych → utrudniony klirens.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-78', 'single_choice', true),

-- Q79 | HIST-14-014 | Układ pokarmowy | Komórki Ito — aktywacja do miofibroblastów
('HIST-14-014', 'HIST-14',
 'Które komórki w wątrobie przekształcają się w miofibroblasty po przewlekłym uszkodzeniu:',
 '[{"id":"a","text":"Hepatocyty strefy III"},{"id":"b","text":"Komórki Browicza-Kupffera"},{"id":"c","text":"Komórki Ito (gwiaździste, HSC)"},{"id":"d","text":"Komórki śródbłonka zatok"},{"id":"e","text":"Cholangiocyty"}]'::jsonb,
 'c',
 $E$**Komórki Ito (gwiaździste, HSC — hepatic stellate cells)** w warunkach fizjologicznych magazynują **witaminę A** w kroplach lipidowych, leżą w **przestrzeni Dissego**. Pod wpływem **uszkodzenia hepatocytów** (alkohol, HCV, NASH, autoimmunologiczne zapalenie) — przez sygnały **TGF-β, PDGF** z komórek Kupffera i hepatocytów — ulegają **aktywacji do miofibroblastów**: tracą krople witaminy A, eksprymują **α-SMA**, produkują **kolagen typu I i III** → **włóknienie wątroby → marskość**. Klinicznie: HSC to **kluczowa komórka w patogenezie marskości**; cele terapii antyfibrotycznych (inhibitory TGF-β, LOXL2).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-79', 'single_choice', true),

-- Q80 | HIST-14-015 | Układ pokarmowy | Nabłonek żołądka
('HIST-14-015', 'HIST-14',
 'Błonę śluzową żołądka pokrywa nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy walcowaty (powierzchniowo-śluzowy)"},{"id":"b","text":"Wielowarstwowy płaski nierogowaciejący"},{"id":"c","text":"Wielorzędowy walcowaty z komórkami kubkowymi"},{"id":"d","text":"Jednowarstwowy płaski"},{"id":"e","text":"Przejściowy"}]'::jsonb,
 'a',
 $E$**Żołądek** wyścielony jest **nabłonkiem jednowarstwowym walcowatym śluzowym powierzchniowym** — wszystkie komórki nabłonka powierzchni i dołeczków żołądkowych wydzielają **gęsty śluz neutralny**, tworzący **barierę śluzowo-wodorowęglanową** chroniącą przed HCl. **Gruczoły żołądkowe właściwe** (trzon, dno) zawierają: komórki **okładzinowe** (HCl, czynnik wewnętrzny Castle), **główne** (pepsynogen, lipaza), **szyjki śluzowe**, **DNES** (gastryna w odźwierniku z komórek G, somatostatyna z D). Klinicznie: zanikowe zapalenie żołądka z niedoborem komórek okładzinowych → **niedokrwistość megaloblastyczna** (brak IF → brak wchłaniania B12).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-80', 'single_choice', true),

-- Q81 | HIST-04-002 | Tkanka nabłonkowa | Wydzielanie holokrynowe
('HIST-04-002', 'HIST-04',
 'Na czym polega wydzielanie holokrynowe:',
 '[{"id":"a","text":"Egzocytoza pęcherzyków przez wierzchołek komórki bez jej uszkadzania"},{"id":"b","text":"Odpączkowanie wierzchołka cytoplazmy wraz z produktem"},{"id":"c","text":"Komórka gromadzi produkt, ulega degeneracji i staje się wydzieliną"},{"id":"d","text":"Transport pinocytotyczny produktu przez błonę podstawno-boczną"},{"id":"e","text":"Wydzielanie do krwi bez przewodu wyprowadzającego"}]'::jsonb,
 'c',
 $E$**Wydzielanie holokrynowe**: komórka **gromadzi produkt**, **ulega apoptozie/degeneracji**, **rozpada się i sama staje się wydzieliną** (wraz z błonami komórkowymi i organellami). Klasyczny przykład: **gruczoły łojowe (sebaceous glands)** — sebocyty wypełniają się **łojem** i ulegają rozpadowi. Replacement przez komórki macierzyste warstwy podstawnej. Inne przykłady: **gruczoły tarczkowe Meiboma** powiek. Mnemonik: **"holo = whole cell"**. Klinicznie: zaczopowanie gruczołów łojowych → zaskórniki → **trądzik** (Cutibacterium acnes); zapalenie gruczołów Meiboma → jęczmień, gradówka.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-81', 'single_choice', true),

-- Q82 | HIST-16-005 | Skóra | Komórki Merkla — mechanorecepcja
('HIST-16-005', 'HIST-16',
 'Komórki receptorowe naskórka kontaktujące się z zakończeniami nerwowymi i odbierające ucisk to:',
 '[{"id":"a","text":"Komórki Langerhansa"},{"id":"b","text":"Melanocyty"},{"id":"c","text":"Komórki Merkla"},{"id":"d","text":"Keratynocyty warstwy ziarnistej"},{"id":"e","text":"Komórki łojowe"}]'::jsonb,
 'c',
 $E$**Komórki Merkla** leżą w **warstwie podstawnej naskórka**, najliczniej w **opuszkach palców**, **wargach**, **mieszkach włosowych**. Tworzą **dyski Merkla** z **rozszerzonym aferentnym zakończeniem nerwowym** (włókna Aβ) — **wolno adaptujące się mechanoreceptory SA-I** odbierające **ucisk i statyczne odkształcenia skóry**. Zawierają **ziarna neuroendokrynne** (marker: **CK20**, synaptofizyna, chromogranina). **Komórki Langerhansa** — APC pochodzenia szpikowego (warstwa kolczysta), **melanocyty** — barwnik. Klinicznie: nowotwór **carcinoma Merkla** — agresywny rak skóry związany z wirusem MCPyV.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-82', 'single_choice', true),

-- Q83 | HIST-12-003 | Krew i hemopoeza | Norma leukocytów
('HIST-12-003', 'HIST-12',
 'Norma liczby leukocytów we krwi obwodowej u zdrowego dorosłego wynosi:',
 '[{"id":"a","text":"500–2000 / µl"},{"id":"b","text":"1500–4000 / µl"},{"id":"c","text":"4500–11 000 / µl"},{"id":"d","text":"15 000–25 000 / µl"},{"id":"e","text":"100 000–300 000 / µl"}]'::jsonb,
 'c',
 $E$**Liczba leukocytów (WBC)** u zdrowego dorosłego: **4500–11 000 / µl** (4,5–11 × 10⁹/L). Skład: **neutrofile** 50–70%, **limfocyty** 20–40%, **monocyty** 2–8%, **eozynofile** 1–4%, **bazofile** <1%. U noworodków wartości wyższe (do ~25 000), u dzieci dominują **limfocyty** (do ~6. r.ż.). Mnemonik szyku rozmazu: **"Never Let Monkeys Eat Bananas"** — Neu, Lim, Mon, Eos, Baz. Klinicznie: **leukocytoza** >11 000 (infekcje, białaczki); **leukopenia** <4500 (wirusy, cytostatyki, sepsa); **przesunięcie w lewo** = pojawienie się niedojrzałych form w ciężkich zakażeniach.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-83', 'single_choice', true),

-- Q84 | HIST-10-004 | Tkanka mięśniowa | Dystrofina — kompleks DGC
('HIST-10-004', 'HIST-10',
 'Dystrofina w komórkach mięśniowych pełni funkcję:',
 '[{"id":"a","text":"Tworzenia połączenia między miofilamentami a sarkolemą i macierzą zewnątrzkomórkową"},{"id":"b","text":"Pompowania jonów wapnia do siateczki sarkoplazmatycznej"},{"id":"c","text":"Hydrolizy ATP w główkach miozyny"},{"id":"d","text":"Wiązania kalmoduliny w skurczu mięśni gładkich"},{"id":"e","text":"Tworzenia kompleksu inicjującego skurcz wraz z tropomiozyną"}]'::jsonb,
 'a',
 $E$**Dystrofina** (~427 kDa) łączy się jednym końcem z **aktyną sarkomeru** (od strony cytoplazmy), drugim z **kompleksem dystroglikan-sarkoglikan (DGC)** w sarkolemie, który dalej wiąże **lamininę-2** **błony podstawnej**. Tworzy mostek **cytoszkielet–sarkolema–macierz pozakomórkowa**, stabilizujący mechanicznie błonę miocytu podczas skurczu. Klinicznie: mutacje **DMD** (chromosom X) → **dystrofia Duchenne** (brak dystrofiny, ciężka miopatia, śmierć ok. 20. r.ż.) lub **dystrofia Beckera** (forma skrócona, łagodniejsza). Marker: **CK** wysoka w surowicy; biopsja mięśniowa z immunohistochemią dystrofiny — diagnostyczna.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-84', 'single_choice', true),

-- Q85 | HIST-10-005 | Tkanka mięśniowa | Sarkomer — definicja
('HIST-10-005', 'HIST-10',
 'Sarkomer to:',
 '[{"id":"a","text":"Odcinek miofibryli zawarty między dwiema sąsiednimi liniami Z"},{"id":"b","text":"Region jasnego prążka I miofibryli"},{"id":"c","text":"Linia łącząca filamenty grube w środku prążka A"},{"id":"d","text":"Cienki filament aktynowy włókna mięśniowego"},{"id":"e","text":"Otoczka łącznotkankowa pojedynczego włókna mięśniowego"}]'::jsonb,
 'a',
 $E$**Sarkomer** to **podstawowa jednostka czynnościowa miofibryli** — odcinek między dwiema sąsiednimi **liniami Z** (zawiera **prążki I po obu stronach** + pełny **prążek A** w środku z **prążkiem H** i **linią M**). Długość spoczynkowa ~2,2 μm. Filamenty grube (**miozyna**) zakotwiczone w **linii M**, cienkie (**aktyna**) w **liniach Z** wraz z α-aktyniną, **titin** rozciąga się od linii Z do linii M (sprężystość bierna), **nebulin** prowadzi filamenty cienkie. Mnemonik: **"prążki A jak ciemne (Anizotropowe), I jak jasne (Izotropowe)"**. Klinicznie: mutacje białek sarkomeru → kardiomiopatie (np. β-miozyna ciężkiego łańcucha → HCM).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-85', 'single_choice', true),

-- Q86 | HIST-10-006 | Tkanka mięśniowa | Prążkowanie — podstawa
('HIST-10-006', 'HIST-10',
 'Poprzeczne prążkowanie włókien mięśni szkieletowych wynika z:',
 '[{"id":"a","text":"Spiralnego ułożenia mitochondriów wzdłuż włókna"},{"id":"b","text":"Naprzemiennego ułożenia prążków A (ciemnych) i I (jasnych) w sarkomerach"},{"id":"c","text":"Obecności kanalików T w sarkolemie"},{"id":"d","text":"Lokalizacji jąder na obwodzie włókna"},{"id":"e","text":"Czerwonego zabarwienia mioglobiny"}]'::jsonb,
 'b',
 $E$**Poprzeczne prążkowanie** wynika z **regularnego, naprzemiennego ułożenia** w sarkomerze: **prążków A** (ciemnych, **A**nizotropowych — filamenty grube miozyny + nakładanie aktyny) oraz **prążków I** (jasnych, **I**zotropowych — same filamenty cienkie aktyny). W środku prążka A leży **prążek H** (tylko miozyna), a w nim **linia M**. W środku prążka I — **linia Z**. Wszystkie miofibryle w jednym włóknie są **w fazie** → prążki widoczne na całym przekroju. Mięsień gładki nie ma sarkomerów → brak prążkowania. Klinicznie: brak prążkowania w **biopsji mięśnia** w ciężkich dystrofiach z rozpadem sarkomerów.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-86', 'single_choice', true),

-- Q87 | HIST-12-004 | Krew i hemopoeza | Eozynofile — funkcje
('HIST-12-004', 'HIST-12',
 'Główna funkcja granulocytów kwasochłonnych (eozynofilów) to:',
 '[{"id":"a","text":"Fagocytoza bakterii ropotwórczych"},{"id":"b","text":"Prezentacja antygenów limfocytom T"},{"id":"c","text":"Zabijanie pasożytów i modulacja reakcji alergicznych"},{"id":"d","text":"Produkcja przeciwciał klasy IgM"},{"id":"e","text":"Regeneracja kości"}]'::jsonb,
 'c',
 $E$**Eozynofile** mają **dwupłatkowe jądro**, liczne **ziarna kwasochłonne** zawierające **MBP (major basic protein)**, **ECP, EDN, EPO**. Główne funkcje: **niszczenie pasożytów wielokomórkowych** (helminty — toksyczność przez MBP) i **modulacja reakcji alergicznych** (rola w astmie, eozynofilowym zapaleniu jelit, EGPA). Receptory dla **IgE** — związane z odpowiedzią Th2. Wzrost we krwi: **eozynofilia** (>500/µl). Klinicznie: **PEACE** — Parazytozy, Eozynofilia idiopatyczna, Alergie, Choroby tkanki łącznej (Churg-Strauss), Egzogenne (leki).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-87', 'single_choice', true),

-- Q88 | HIST-09-006 | Tkanka nerwowa | Skład PMR
('HIST-09-006', 'HIST-09',
 'Które komórki prawidłowo występują w płynie mózgowo-rdzeniowym (PMR):',
 '[{"id":"a","text":"Granulocyty obojętnochłonne (do 50/µl)"},{"id":"b","text":"Limfocyty (niewielka liczba, do ~5/µl)"},{"id":"c","text":"Erytrocyty (do 1000/µl)"},{"id":"d","text":"Eozynofile (do 10/µl)"},{"id":"e","text":"Komórki nabłonka oddechowego"}]'::jsonb,
 'b',
 $E$**Prawidłowy PMR** dorosłego zawiera **0–5 limfocytów/µl**, brak granulocytów, brak erytrocytów. Płyn jest **przejrzysty, bezbarwny**. Skład: białko 15–45 mg/dl, glukoza ~2/3 stężenia we krwi. Produkowany przez **splot naczyniówkowy** (~500 ml/dobę, objętość ~150 ml), wchłaniany w **ziarnistościach Pacchioniego**. Klinicznie: pleocytoza limfocytarna → **wirusowe ZOMR**, kiła, gruźlica; neutrofilowa + niska glukoza + wysokie białko → **bakteryjne ZOMR**; krew → SAH; eozynofile → pasożyty.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-88', 'single_choice', true),

-- Q89 | HIST-11-004 | Układ krążenia | Naczynia włosowate okienkowe
('HIST-11-004', 'HIST-11',
 'Naczynia włosowate typu okienkowego (porowate) charakteryzują się tym, że:',
 '[{"id":"a","text":"Mają ciągły śródbłonek, są typowe dla bariery krew–mózg"},{"id":"b","text":"Mają nieciągły śródbłonek z dużymi przerwami i występują głównie w wątrobie"},{"id":"c","text":"Mają w cytoplazmie śródbłonka fenestracje ułatwiające szybką wymianę substancji"},{"id":"d","text":"Pozbawione są błony podstawnej"},{"id":"e","text":"Są typowe dla mięśnia szkieletowego i pełnią funkcję wymiany gazowej"}]'::jsonb,
 'c',
 $E$**Naczynia włosowate okienkowe (fenestrated)** mają w cytoplazmie śródbłonka **okienka (fenestracje)** o średnicy ~60–80 nm — zwykle pokryte cienką **przeponą (diaphragm)**. Błona podstawna **ciągła**. Lokalizacja: **kłębuszek nerkowy** (bez przepony), **gruczoły dokrewne** (przysadka, tarczyca, nadnercza), **kosmki jelitowe**, **splot naczyniówkowy**. **Naczynia ciągłe** — mózg, mięśnie, skóra. **Naczynia zatokowe (nieciągłe)** — wątroba, szpik, śledziona; szerokie przerwy, brak ciągłej błony podstawnej. Klinicznie: fenestracje pozwalają na filtrację w nerkach; utrata fenestracji w cukrzycy → mikroangiopatia.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-89', 'single_choice', true),

-- Q90 | HIST-17-004 | Układ moczowy | Plamka gęsta — macula densa
('HIST-17-004', 'HIST-17',
 'Plamka gęsta (macula densa) zbudowana jest z:',
 '[{"id":"a","text":"Komórek śródbłonka tętniczki doprowadzającej kłębuszka"},{"id":"b","text":"Komórek mięśniowych ściany tętniczki odprowadzającej"},{"id":"c","text":"Wyspecjalizowanych komórek nabłonkowych cewki dalszej (DCT) nerki"},{"id":"d","text":"Komórek mezangium kłębuszkowego"},{"id":"e","text":"Podocytów warstwy trzewnej torebki Bowmana"}]'::jsonb,
 'c',
 $E$**Plamka gęsta** to wyspecjalizowany obszar **ściany cewki dystalnej krętej** w miejscu jej kontaktu z **biegunem naczyniowym własnego kłębuszka**. Komórki są **wąskie, wysokie, z gęsto upakowanymi jądrami**. Funkcja: **chemoreceptor stężenia NaCl** w cewce — przy spadku NaCl wysyła sygnał do **komórek przykłębuszkowych (JG)** ściany tętniczki doprowadzającej → wydzielanie **reniny**. Składowa **kompleksu przykłębuszkowego (JGA)** wraz z komórkami JG i **komórkami Lacis (mezangium zewnętrzne)**. Klinicznie: hiperaktywacja JGA w zwężeniu tętnicy nerkowej → wtórne nadciśnienie reninozależne.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-90', 'single_choice', true),

-- Q91 | HIST-13-003 | Układ odpornościowy | Czerwona miazga śledziony
('HIST-13-003', 'HIST-13',
 'Co zachodzi w czerwonej miazdze śledziony:',
 '[{"id":"a","text":"Wytwarzanie limfocytów T w grasiczo-zależnych obszarach"},{"id":"b","text":"Produkcja przeciwciał IgM przez plazmocyty"},{"id":"c","text":"Hemopoeza erytrocytów u dorosłego"},{"id":"d","text":"Niszczenie zużytych erytrocytów przez makrofagi"},{"id":"e","text":"Produkcja insuliny i glukagonu"}]'::jsonb,
 'd',
 $E$**Czerwona miazga (pulpa czerwona)** śledziony zawiera **sznury Billrotha** (sieć retikulinowa z makrofagami, plazmocytami, limfocytami) i **zatoki żylne** (specjalny śródbłonek "deskowy" z przerwami). Krew wpływa przez **krążenie otwarte** — erytrocyty muszą się przeciskać przez **szczeliny w ścianie zatok**. Stare, sztywne erytrocyty (po ~120 dniach) nie odkształcają się → zostają **sfagocytowane** przez makrofagi (recykling **hemu** → bilirubina). Funkcja: filtracja krwi, magazyn płytek (~1/3 puli). Klinicznie: po **splenektomii** w rozmazie pojawiają się **ciałka Howell-Jolly'ego**, tarczowate erytrocyty.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-91', 'single_choice', true),

-- Q92 | HIST-17-005 | Układ moczowy | Nabłonek moczowodu
('HIST-17-005', 'HIST-17',
 'Błonę śluzową moczowodu wyściela nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy walcowaty"},{"id":"b","text":"Wielowarstwowy płaski rogowaciejący"},{"id":"c","text":"Przejściowy (urotelium)"},{"id":"d","text":"Wielorzędowy walcowaty migawkowy"},{"id":"e","text":"Jednowarstwowy sześcienny"}]'::jsonb,
 'c',
 $E$**Moczowód** wyścielony jest **nabłonkiem przejściowym (urotelium)** — typowym dla **dróg moczowych** od kielichów nerkowych przez moczowód, pęcherz, do cewki proksymalnej. Charakteryzuje go **plastyczność** — w stanie rozkurczu (pusty pęcherz) wygląda wielowarstwowo z **komórkami baldaszkowatymi (umbrella cells)** na powierzchni, w stanie rozciągnięcia spłaszcza się. Powierzchnia komórek baldaszkowatych pokryta **uroplakinami** — zapewniają nieprzepuszczalność dla moczu. Klinicznie: rak urotelialny (najczęstszy nowotwór pęcherza — dym, aniliny, fenacetyna) — od brodawkowatego do inwazyjnego.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-92', 'single_choice', true),

-- Q93 | HIST-06-005 | Tkanka tłuszczowa | Lipaza hormonowrażliwa — insulina
('HIST-06-005', 'HIST-06',
 'Lipazę hormonowrażliwą (HSL) adipocytów hamuje:',
 '[{"id":"a","text":"Glukagon"},{"id":"b","text":"Adrenalina"},{"id":"c","text":"ACTH"},{"id":"d","text":"Insulina"},{"id":"e","text":"Hormon wzrostu (GH)"}]'::jsonb,
 'd',
 $E$**Lipaza hormonowrażliwa (HSL)** katalizuje **lipolizę** trójglicerydów. **Aktywowana** przez hormony podnoszące cAMP: **adrenalina, noradrenalina, glukagon, ACTH, GH**. **Hamowana** przez **insulinę** — aktywuje fosfodiesterazę PDE3B → spadek cAMP → defosforylacja i inaktywacja HSL. Insulina dodatkowo aktywuje **LPL** (lipoproteinową) i stymuluje lipogenezę → magazynowanie energii. Klinicznie: w **cukrzycy typu 1** brak insuliny → niekontrolowana lipoliza → wzrost FFA → **ketogeneza** → kwasica ketonowa (DKA).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-93', 'single_choice', true),

-- Q94 | HIST-19-012 | Układ rozrodczy | Faza wydzielnicza — gruczoły piłowate
('HIST-19-012', 'HIST-19',
 'W fazie sekrecyjnej endometrium pod wpływem progesteronu obserwujemy:',
 '[{"id":"a","text":"Zanik gruczołów i ich linearyzację"},{"id":"b","text":"Pojawienie się gruczołów krętych (piłowatych) wypełnionych glikogenem"},{"id":"c","text":"Rozwój nabłonka wielowarstwowego płaskiego"},{"id":"d","text":"Migrację neutrofili i złuszczanie warstwy czynnościowej"},{"id":"e","text":"Skurcz tętnic spiralnych i niedokrwienie"}]'::jsonb,
 'b',
 $E$**Faza wydzielnicza (lutealna)** pod dominacją **progesteronu** z **ciałka żółtego**: gruczoły endometrium stają się **kręte, piłowate (saw-tooth)**, **rozdęte**, wypełnione **wydzieliną bogatą w glikogen, lipidy, mucyny** — przygotowanie do odżywiania blastocysty. Komórki nabłonka mają **wakuole podjądrowe** (glikogen — znak wczesnej fazy lutealnej). Podścielisko ulega **obrzękowi** i pod koniec fazy **decydualizacji**. **Tętnice spiralne** wydłużone, ciasno zwinięte. Klinicznie: kryteria datacji endometrium Noyes — biopsja w fazie lutealnej pozwala określić dzień cyklu (diagnostyka niepłodności).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-94', 'single_choice', true),

-- Q95 | HIST-15-009 | Układ oddechowy | Skład nabłonka tchawicy
('HIST-15-009', 'HIST-15',
 'W nabłonku tchawicy występują przede wszystkim komórki:',
 '[{"id":"a","text":"Migawkowe, kubkowe, podstawne, szczoteczkowe i DNES"},{"id":"b","text":"Pneumocyty I i II oraz makrofagi pęcherzykowe"},{"id":"c","text":"Płaskie nierogowaciejące z melanocytami"},{"id":"d","text":"Komórki Clary, Hassala i mioepitelialne"},{"id":"e","text":"Sertolego, Leydiga i centroacinarne"}]'::jsonb,
 'a',
 $E$**Nabłonek tchawicy** to klasyczny **nabłonek oddechowy** (wielorzędowy walcowaty migawkowy) z **pięcioma głównymi typami komórek**: **migawkowe** (~80% komórek powierzchniowych, klirens śluzowo-rzęskowy), **kubkowe** (śluz), **podstawne** (komórki macierzyste, nie sięgają światła — stąd "wielorzędowy" wygląd), **szczoteczkowe** (chemo/mechanoreceptory) oraz **DNES (Kulczyckiego, K)** — neuroendokrynne (serotonina, kalcytonina, bombezyna). Klinicznie: utrata komórek migawkowych w paleniu → upośledzony klirens; rakowiak oskrzelowy z komórek DNES.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-95', 'single_choice', true),

-- Q96 | HIST-18-008 | Gruczoły wewnątrzwydzielnicze | Szyszynka — melatonina
('HIST-18-008', 'HIST-18',
 'Główna funkcja szyszynki polega na:',
 '[{"id":"a","text":"Wydzielaniu hormonu tyreotropowego TRH"},{"id":"b","text":"Regulacji rytmów dobowych przez wydzielanie melatoniny"},{"id":"c","text":"Produkcji hormonu antydiuretycznego"},{"id":"d","text":"Wytwarzaniu kalcytoniny"},{"id":"e","text":"Magazynowaniu jonów wapnia"}]'::jsonb,
 'b',
 $E$**Szyszynka (corpus pineale)** zawiera **pinealocyty** (produkują **melatoninę** z **serotoniny** — kluczowe enzymy: NAT i HIOMT) i **komórki glejowe**. Wydzielanie sterowane przez **jądro nadskrzyżowaniowe (SCN)** podwzgórza → unerwienie sympatyczne przez **zwoje szyjne górne** (informacja o świetle z siatkówki przez trakt siatkówkowo-podwzgórzowy). Melatonina osiąga **szczyt w nocy** (~02:00–04:00) → regulacja **rytmu dobowego**, snu. Charakterystyczna histologicznie: **piasek mózgowy (corpora arenacea)** — depozyty wapnia widoczne radiologicznie po 17. r.ż. Klinicznie: szyszyniak (pinealoma) → zespół Parinauda.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-96', 'single_choice', true),

-- Q97 | HIST-14-016 | Układ pokarmowy | Kolonocyty — wchłanianie
('HIST-14-016', 'HIST-14',
 'Główną funkcją kolonocytów jest:',
 '[{"id":"a","text":"Synteza enzymów trawiennych"},{"id":"b","text":"Produkcja kwasów żółciowych"},{"id":"c","text":"Wchłanianie wody i elektrolitów"},{"id":"d","text":"Wydzielanie hormonów inkretynowych GLP-1"},{"id":"e","text":"Fagocytoza bakterii światła jelita"}]'::jsonb,
 'c',
 $E$**Kolonocyty** — komórki walcowate nabłonka jelita grubego z **krótkimi mikrokosmkami**. Główna funkcja: **wchłanianie wody (~1,5 L/dobę)** i **elektrolitów (Na⁺, Cl⁻)** z treści jelitowej. Wchłanianie **krótkołańcuchowych kwasów tłuszczowych (SCFA — maślan, propionian, octan)** produkowanych przez mikrobiotę — **maślan** to główne źródło energii dla kolonocytów. Klinicznie: defekty wchłaniania wody → **biegunki sekrecyjne** (cholera — toksyna aktywuje cAMP/CFTR → wydzielanie Cl⁻ + woda); deficyt maślanu → kolitis (postulat w UC).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-97', 'single_choice', true),

-- Q98 | HIST-14-017 | Układ pokarmowy | Język — układ mięśni
('HIST-14-017', 'HIST-14',
 'Duża ruchomość języka wynika z:',
 '[{"id":"a","text":"Obecności pojedynczej warstwy mięśni gładkich"},{"id":"b","text":"Mięśni szkieletowych ułożonych w trzech wzajemnie prostopadłych płaszczyznach"},{"id":"c","text":"Tkanki łącznej luźnej między włóknami"},{"id":"d","text":"Obecności chrząstki sprężystej w trzonie języka"},{"id":"e","text":"Splotu mięśniowego mięśniówki jelitowej"}]'::jsonb,
 'b',
 $E$**Język** zbudowany jest z **mięśni szkieletowych poprzecznie prążkowanych** (unerwienie **n. XII** dla mięśni wewnętrznych). Mięśnie wewnętrzne języka biegną w **trzech wzajemnie prostopadłych płaszczyznach**: **podłużne** (górne i dolne), **poprzeczne** i **pionowe** — umożliwiają zmianę kształtu we wszystkich kierunkach. Mięśnie zewnętrzne (rylcowo-, gnykowo-, bródkowo-, podniebienno-językowy) zmieniają **położenie** języka. Powierzchnia grzbietowa pokryta **brodawkami** (nitkowate, grzybowate, okolone, liściaste — z **kubkami smakowymi**). Klinicznie: uszkodzenie n. XII → zbaczanie języka w stronę porażoną przy wysuwaniu.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-98', 'single_choice', true),

-- Q99 | HIST-18-009 | Gruczoły wewnątrzwydzielnicze | Pepsyna — NIE trzustka
('HIST-18-009', 'HIST-18',
 'Który hormon NIE jest produkowany przez trzustkę:',
 '[{"id":"a","text":"Insulina"},{"id":"b","text":"Glukagon"},{"id":"c","text":"Somatostatyna"},{"id":"d","text":"Pepsyna"},{"id":"e","text":"Polipeptyd trzustkowy"}]'::jsonb,
 'd',
 $E$**Pepsyna** to **enzym proteolityczny** (proteaza aspartylowa) **żołądka** — wydzielana jako **pepsynogen** przez **komórki główne (zymogenne)** gruczołów żołądkowych właściwych, aktywowana w niskim pH przez HCl z **komórek okładzinowych**. Trzustka wydziela endokrynnie z **wysp Langerhansa**: **β → insulina**, **α → glukagon**, **δ → somatostatyna**, **PP/F → polipeptyd trzustkowy**, **ε → grelina**. Egzokrynnie: enzymy trawienne (trypsyna, chymotrypsyna, lipaza, α-amylaza) i wodorowęglany. Klinicznie: niedobór pepsyny w **achlorhydrii** (zanikowe zapalenie żołądka).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-99', 'single_choice', true),

-- Q100 | HIST-18-010 | Gruczoły wewnątrzwydzielnicze | Oś podwzgórze–przysadka gruczołowa
('HIST-18-010', 'HIST-18',
 'Czynność przysadki gruczołowej (płata przedniego) jest regulowana przez:',
 '[{"id":"a","text":"Bezpośrednie unerwienie z nerwu wzrokowego"},{"id":"b","text":"Peptydowe hormony uwalniające/hamujące z podwzgórza dostarczane układem wrotnym"},{"id":"c","text":"Hormony wątrobowe transportowane z krwią"},{"id":"d","text":"Lokalne autoregulacyjne sygnały śródbłonkowe"},{"id":"e","text":"Wyłącznie sprzężenie zwrotne hormonów obwodowych"}]'::jsonb,
 'b',
 $E$**Przysadka gruczołowa (adenohypophysis)** regulowana jest przez **liberyny** i **statyny** — peptydowe hormony podwzgórza wydzielane przez neurony **wyniosłości pośrodkowej** do **pierwszej sieci kapilarnej** układu **wrotnego przysadki**, które płyną żyłami wrotnymi do **drugiej sieci kapilarnej** w części przedniej. Liberyny: **CRH** (→ACTH), **TRH** (→TSH, PRL), **GHRH** (→GH), **GnRH** (→LH, FSH); statyny: **somatostatyna** (↓GH), **dopamina** (↓PRL). **Tylna przysadka** — wypustki neuronów jąder podwzgórza; wydziela **ADH** i **oksytocynę**. Klinicznie: uszkodzenie szypuły przysadki → **hiperprolaktynemia** (utrata hamowania dopaminą).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-100', 'single_choice', true),

-- Q101 | HIST-15-010 | Układ oddechowy | Pęcherzyki — pory Kohna (FAŁSZYWE)
('HIST-15-010', 'HIST-15',
 'Wskaż FAŁSZYWE stwierdzenie dotyczące pęcherzyków płucnych:',
 '[{"id":"a","text":"Pneumocyty I tworzą barierę krew–powietrze"},{"id":"b","text":"Pneumocyty II produkują surfaktant i są pulą macierzystą"},{"id":"c","text":"Pęcherzyki sąsiednie komunikują się porami Kohna"},{"id":"d","text":"Po porodzie wszystkie pęcherzyki rozprężają się w pierwszych godzinach życia i pozostają stale otwarte"},{"id":"e","text":"Makrofagi pęcherzykowe pochodzą z monocytów krwi"}]'::jsonb,
 'd',
 $E$W ciągu **pierwszych dni życia** stopniowo rozprężają się **kolejne pęcherzyki** — nie wszystkie naraz w pierwszych godzinach. Pęcherzyki **podlegają rozprężaniu i częściowemu zapadaniu** podczas oddychania (bez surfaktantu zapadałyby się). **Pneumocyty I** (~95% powierzchni) tworzą barierę krew–powietrze, **pneumocyty II** produkują surfaktant i są **macierzyste**. **Pory Kohna** — otwory między sąsiadującymi pęcherzykami: wyrównują ciśnienie, umożliwiają **wentylację oboczną**. **Makrofagi pęcherzykowe** — CD68⁺, monocytarne. Klinicznie: u wcześniaków z RDS — wiele pęcherzyków pozostaje zapadniętych (niedodma).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-101', 'single_choice', true),

-- Q102 | HIST-14-018 | Układ pokarmowy | Brodawki okolone — gruczoły von Ebnera
('HIST-14-018', 'HIST-14',
 'Do rowka otaczającego brodawkę okoloną języka uchodzą:',
 '[{"id":"a","text":"Gruczoły ślinowe podjęzykowe"},{"id":"b","text":"Gruczoły von Ebnera (surowicze)"},{"id":"c","text":"Gruczoły Brunnera"},{"id":"d","text":"Przewody ślinianki przyusznej (Stenona)"},{"id":"e","text":"Gruczoły gardłowe Lubarscha"}]'::jsonb,
 'b',
 $E$**Brodawki okolone (vallate, papillae circumvallatae)** — 7–12 największych brodawek języka, ułożone w kształt litery **V** przed bruzdą graniczną. Każdą otacza **rowek (fossa)**, do którego uchodzą **gruczoły surowicze von Ebnera** — wypłukują rowek, dostarczając "świeżych" cząstek smakowych do **kubków smakowych** umieszczonych na **bocznych ścianach** brodawki. Zawierają **lipazę językową**. Inne brodawki: **nitkowate** (najliczniejsze, mechaniczne, bez kubków), **grzybowate** (z kubkami), **liściaste** (boczne powierzchnie języka). Klinicznie: zanik brodawek nitkowatych w niedoborze B12 → "wygładzony język" (atrofic glossitis Hunter).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-102', 'single_choice', true),

-- Q103 | HIST-14-019 | Układ pokarmowy | Hepatocyty — glukoneogeneza
('HIST-14-019', 'HIST-14',
 'Pacjent z zaawansowaną marskością wątroby ma nocne epizody hipoglikemii. Najbardziej prawdopodobny mechanizm to:',
 '[{"id":"a","text":"Nadmierna produkcja insuliny przez komórki β wysp trzustkowych"},{"id":"b","text":"Upośledzenie glukoneogenezy z powodu spadku funkcji hepatocytów"},{"id":"c","text":"Zwiększone wchłanianie glukozy w jelicie"},{"id":"d","text":"Hiperaktywacja wątrobowej fosforylazy glikogenowej"},{"id":"e","text":"Wzmożone wydzielanie glukagonu z komórek α"}]'::jsonb,
 'b',
 $E$**Hepatocyty** są głównym (poza nerkami) miejscem **glukoneogenezy** — syntezy glukozy de novo z mleczanu, glicerolu, aminokwasów (głównie alaniny). W marskości masa funkcjonalna hepatocytów drastycznie spada → **upośledzenie glukoneogenezy** + zubożenie magazynów **glikogenu**. W nocy, gdy nie ma dopływu glukozy z jelita, organizm zależy od **glikogenolizy** (pierwsze ~12 h) i **glukoneogenezy** (dalej) — oba szlaki zaburzone → **hipoglikemia poranna**. Klinicznie: hipoglikemia w marskości to zły rokowniczo znak (dekompensacja); konieczne nocne posiłki/węglowodany złożone.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-103', 'single_choice', true),

-- Q104 | HIST-15-011 | Układ oddechowy | Embriologia płuc — etapy (FAŁSZYWE)
('HIST-15-011', 'HIST-15',
 'Wskaż FAŁSZYWE stwierdzenie dotyczące embriologii układu oddechowego:',
 '[{"id":"a","text":"Pączek płucny wyrasta z brzusznej części jelita przedniego ok. 4. tygodnia"},{"id":"b","text":"Etap rzekomogruczołowy trwa od ~5. do ~17. tygodnia ciąży"},{"id":"c","text":"Płód nie ma szans na samodzielne przeżycie poza macicą przed ukończonym 28. tygodniem ciąży"},{"id":"d","text":"Surfaktant wykrywany jest u płodu od ~24.–26. tygodnia ciąży"},{"id":"e","text":"Faza pęcherzykowa rozwoju trwa od końca życia płodowego do ~8. roku życia"}]'::jsonb,
 'c',
 $E$**Granica przeżywalności** to obecnie **22.–24. tydzień** ciąży (nie 28. tydzień) przy intensywnej opiece neonatologicznej. Etapy rozwoju płuc: **zarodkowy** (4.–5. tydz.), **rzekomogruczołowy** (5.–17. tydz. — formowanie drzewa oskrzelowego), **kanalikowy** (16.–25. tydz. — oskrzeliki oddechowe, pneumocyty, naczynia), **woreczkowy/sakularny** (24.–38. tydz. — pierwsze pęcherzyki, surfaktant), **pęcherzykowy** (36. tydz. – 8. r.ż.). Surfaktant zaczyna być produkowany od ~24.–26. tygodnia, wystarczające ilości od ~35. tygodnia. Klinicznie: stosunek **L/S (lecytyna/sfingomielina)** w płynie owodniowym — ocena dojrzałości płuc; deksametazon antenatalnie indukuje surfaktant.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-104', 'single_choice', true),

-- Q105 | HIST-05-001 | Tkanka łączna | Błona podstawna — FAŁSZYWE
('HIST-05-001', 'HIST-05',
 'Wskaż FAŁSZYWE stwierdzenie dotyczące błony podstawnej:',
 '[{"id":"a","text":"Składa się z blaszki jasnej (lamina lucida) i ciemnej (lamina densa)"},{"id":"b","text":"Zawiera kolagen typu IV, lamininę, perlekan i nidogen"},{"id":"c","text":"Wydziela kolageny włókniste typu I i III do tkanki łącznej"},{"id":"d","text":"Pełni funkcję filtracyjną w kłębuszku nerkowym"},{"id":"e","text":"Jest produkowana przez komórki nabłonkowe i mezenchymalne"}]'::jsonb,
 'c',
 $E$**Błona podstawna NIE wydziela** kolagenów typu I i III — to **kolageny włókniste tkanki łącznej** produkowane przez **fibroblasty**. Sama błona podstawna to **produkt komórek nabłonkowych** (i mezenchymalnych, mięśniowych, śródbłonka, komórek Schwanna). Skład: **kolagen typu IV** (sieć), **laminina** (krzyżyk, główne białko), **perlekan** (HSPG — ujemny ładunek), **nidogen/entaktyna** (mostek między kolagenem IV a lamininą). Ultrastruktura: **lamina lucida** (jasna) + **lamina densa** (ciemna). Funkcje: rusztowanie, filtracja, polaryzacja komórek. Klinicznie: defekty kolagenu IV → **zespół Alporta** (nefropatia + głuchota); pęcherzyca → przeciwciała przeciw składnikom BM.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-105', 'single_choice', true),

-- Q106 | HIST-11-005 | Układ krążenia | Tętnica mięśniowa — błona wewnętrzna
('HIST-11-005', 'HIST-11',
 'Błona wewnętrzna (tunica intima) tętnicy mięśniowej zawiera:',
 '[{"id":"a","text":"Śródbłonek, blaszkę właściwą i wyraźnie wykształconą błonę sprężystą wewnętrzną"},{"id":"b","text":"Tylko śródbłonek bez błony sprężystej"},{"id":"c","text":"Wielowarstwowy nabłonek i błonę podstawną"},{"id":"d","text":"Mięśnie gładkie ułożone okrężnie"},{"id":"e","text":"Mezotelium i przestrzeń podnasierdziową"}]'::jsonb,
 'a',
 $E$**Tętnica mięśniowa (dystrybucyjna, średnia)** ma 3 warstwy: **błona wewnętrzna (intima)** — **śródbłonek** + cienka **blaszka właściwa** + **wyraźna błona sprężysta wewnętrzna** (membrana elastica interna, falista w preparatach); **błona środkowa (media)** — gruba, **mięśnie gładkie okrężne** (40 i więcej warstw); **błona zewnętrzna (adventitia)** z **błoną sprężystą zewnętrzną** + tkanka łączna z naczyniami odżywczymi (vasa vasorum) i nerwami. Klinicznie: miażdżyca rozpoczyna się w intimie (płytki ateromatyczne); rozwarstwienie aorty — pęknięcie intimy + media.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-106', 'single_choice', true),

-- Q107 | HIST-11-006 | Układ krążenia | Tętnica mięśniowa — funkcja dystrybucyjna
('HIST-11-006', 'HIST-11',
 'Główna funkcja tętnicy mięśniowej polega na:',
 '[{"id":"a","text":"Magazynowaniu krwi i sprężystym odrzucie podczas rozkurczu"},{"id":"b","text":"Wymianie gazowej między krwią a tkankami"},{"id":"c","text":"Dystrybucji krwi do narządów i regulacji jej przepływu przez zmianę kalibru"},{"id":"d","text":"Filtracji osocza i powstawaniu chłonki"},{"id":"e","text":"Powrocie krwi do serca dzięki zastawkom żylnym"}]'::jsonb,
 'c',
 $E$**Tętnice mięśniowe (dystrybucyjne)** — np. t. promieniowa, łokciowa, udowa — pełnią funkcję **dystrybucji krwi do narządów** i **regulacji przepływu regionalnego** przez **zmianę kalibru** (kontrakcja/relaksacja **mięśni gładkich błony środkowej**) pod wpływem sygnałów autonomicznych (sympatyk — α1 kontrakcja, β2 rozkurcz), miejscowych (NO, prostacyklina) i metabolicznych. **Tętnice sprężyste** — duże (aorta, carotis) — magazynują krew dzięki blaszkom sprężystym → ciągły przepływ między skurczami. Klinicznie: skurcz tętnic mięśniowych → choroba Raynauda; zwężenie miażdżycowe → niedokrwienie kończyn dolnych.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-107', 'single_choice', true),

-- Q108 | HIST-09-007 | Tkanka nerwowa | Splot naczyniówkowy — produkcja PMR
('HIST-09-007', 'HIST-09',
 'Główna funkcja splotu naczyniówkowego komór mózgu polega na:',
 '[{"id":"a","text":"Filtracji metabolitów z PMR do krwi"},{"id":"b","text":"Produkcji płynu mózgowo-rdzeniowego z osocza"},{"id":"c","text":"Wytwarzaniu mieliny w OUN"},{"id":"d","text":"Fagocytozie patogenów wewnątrzmózgowych"},{"id":"e","text":"Syntezie neuroprzekaźników GABA-ergicznych"}]'::jsonb,
 'b',
 $E$**Splot naczyniówkowy (plexus choroideus)** leży w **komorach mózgu** (najwięcej w komorach bocznych, też w III i IV). Zbudowany z: **włośniczek okienkowych** pokrytych od światła komory **wyspecjalizowanymi ependymocytami** (sześcienne, z mikrokosmkami, połączone **zonula occludens** → **bariera krew–PMR**). Aktywnie wydzielają **PMR** (~500 ml/dobę) — głównie wymiana Na⁺/H⁺, sekrecja Cl⁻ i HCO₃⁻ + woda przez akwaporyny. Białka PMR < 1% osocza. Wchłanianie w **ziarnistościach Pacchioniego**. Klinicznie: nowotwór splotu (papilloma choroideum) → wodogłowie z nadprodukcji PMR.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-108', 'single_choice', true),

-- Q109 | HIST-12-005 | Krew i hemopoeza | Hemoglobina — transport gazów odwracalny
('HIST-12-005', 'HIST-12',
 'Hemoglobina w erytrocytach:',
 '[{"id":"a","text":"Transportuje O₂ i CO₂ odwracalnie"},{"id":"b","text":"Wiąże O₂ nieodwracalnie po pierwszej ekspozycji"},{"id":"c","text":"Jest produkowana w wątrobie i transportowana do erytrocytów"},{"id":"d","text":"Wiąże tylko O₂ i nie ma roli w transporcie CO₂"},{"id":"e","text":"Występuje w jądrze erytrocytu"}]'::jsonb,
 'a',
 $E$**Hemoglobina** wiąże **O₂** odwracalnie poprzez **hem (żelazo Fe²⁺)** — krzywa dysocjacji esowata (kooperatywność; modulacja przez **pH, pCO₂, 2,3-BPG, temperaturę** — efekt Bohra). **CO₂** transportowane w trzech formach: **~70% jako HCO₃⁻** w osoczu (po działaniu anhydrazy węglanowej w erytrocycie), **~23% jako karbaminohemoglobina** (związana z resztami **aminowymi globiny** — odwracalnie), **~7% rozpuszczone**. **CO** wiąże hem ~250× silniej niż O₂ → zatrucie. Klinicznie: zatrucie CO — leczenie tlenem 100% lub hiperbarycznym; methemoglobinemia (Fe³⁺) → leczenie błękitem metylenowym.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-109', 'single_choice', true),

-- Q110 | HIST-09-008 | Tkanka nerwowa | Astrocyty — funkcja
('HIST-09-008', 'HIST-09',
 'Funkcje astrocytów obejmują przede wszystkim:',
 '[{"id":"a","text":"Wytwarzanie mieliny w OUN"},{"id":"b","text":"Fagocytozę debris i prezentację antygenów"},{"id":"c","text":"Wyściółkę komór mózgu"},{"id":"d","text":"Regulację mikrośrodowiska neuronów i udział w barierze krew–mózg"},{"id":"e","text":"Przewodzenie impulsów elektrycznych do rdzenia kręgowego"}]'::jsonb,
 'd',
 $E$**Astrocyty** to **najliczniejsze komórki glejowe OUN**. Funkcje: **stopki naczyniowe** otaczają włośniczki — **indukują i wzmacniają BBB**; **buforowanie K⁺** (K⁺ siphoning); **wychwyt neuroprzekaźników** (glutaminian → glutamina przez **GLT-1, GLAST**); **odżywianie neuronów** (mleczan przez MCT); **glejoza reaktywna** po uszkodzeniu (blizna glejowa, ekspresja **GFAP**). **Mielina OUN** → oligodendrocyty; **fagocytoza** → mikroglej; **wyściółka komór** → ependymocyty. Klinicznie: GFAP — marker astrocytów; glejaki (glioblastoma multiforme) wywodzą się z astrocytów.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-110', 'single_choice', true),

-- Q111 | HIST-18-011 | Gruczoły wewnątrzwydzielnicze | Komórki kortykotropowe przysadki
('HIST-18-011', 'HIST-18',
 'Komórki przysadki gruczołowej działające na korę nadnerczy to:',
 '[{"id":"a","text":"Tyreotropy"},{"id":"b","text":"Somatotropy"},{"id":"c","text":"Gonadotropy"},{"id":"d","text":"Laktotropy"},{"id":"e","text":"Kortykotropy"}]'::jsonb,
 'e',
 $E$**Kortykotropy** (komórki kortykotropowe) części przedniej przysadki produkują **POMC (proopiomelanokortynę)** → proteolizie do **ACTH** (kortykotropina), **β-LPH**, **MSH**, **β-endorfin**. ACTH działa na **warstwę pasmowatą i siatkowatą** kory nadnerczy → kortyzol i androgeny. Inne komórki przedniego płata: **somatotropy** (GH, ~50% komórek), **laktotropy** (PRL), **tyreotropy** (TSH), **gonadotropy** (FSH, LH). Kortykotropy barwią się **bazofilnie** (PAS+). Klinicznie: gruczolak kortykotropowy → **choroba Cushinga** (~70% endogennego hiperkortyzolizmu); ektopowa produkcja ACTH (rak drobnokomórkowy płuca) → zespół Cushinga z hipokaliemią i alkalozą.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-111', 'single_choice', true),

-- Q112 | HIST-18-012 | Gruczoły wewnątrzwydzielnicze | Laktotropy — prolaktyna
('HIST-18-012', 'HIST-18',
 'Laktotropy przysadki gruczołowej produkują:',
 '[{"id":"a","text":"TSH"},{"id":"b","text":"Prolaktynę"},{"id":"c","text":"FSH i LH"},{"id":"d","text":"Hormon wzrostu"},{"id":"e","text":"ADH"}]'::jsonb,
 'b',
 $E$**Laktotropy (komórki laktotropowe, mammotropy)** wydzielają **prolaktynę (PRL)** — stymulującą **laktogenezę** w gruczole mlekowym oraz hamującą **GnRH/LH/FSH** (laktacyjna amenorrhea). Liczba laktotropów dramatycznie rośnie w **ciąży** (hiperplazja). Wydzielanie pod kontrolą **tonicznie hamującą** przez **dopaminę** (PIH) — przerwanie szypuły przysadki → hiperprolaktynemia. **ADH** (wazopresyna) — produkowany w jądrze nadwzrokowym, magazynowany w **tylnym płacie**. Klinicznie: prolaktynoma → najczęstszy guz przysadki; objawy: mlekotok, brak miesiączki, niepłodność (kobiety), ginekomastia (mężczyźni); leczenie agonistami dopaminy (kabergolina, bromokryptyna).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-112', 'single_choice', true),

-- Q113 | HIST-15-012 | Układ oddechowy | Bariera krew–powietrze — skład
('HIST-15-012', 'HIST-15',
 'Barierę krew–powietrze tworzą głównie:',
 '[{"id":"a","text":"Pneumocyty typu II i kanaliki Lamberta"},{"id":"b","text":"Pneumocyty typu I, błona podstawna i śródbłonek włośniczek"},{"id":"c","text":"Makrofagi pęcherzykowe i komórki Clary"},{"id":"d","text":"Komórki kubkowe i mucyna powierzchowna"},{"id":"e","text":"Pneumocyty typu II i monocyty"}]'::jsonb,
 'b',
 $E$**Bariera krew–powietrze (blood-air barrier)** to **najcieńsza struktura organizmu** umożliwiająca dyfuzję gazów. Składa się z: **bardzo spłaszczonej cytoplazmy pneumocytu typu I**, **stopionych błon podstawnych** (pneumocytu I i śródbłonka), **cytoplazmy komórki śródbłonka okienkowego włośniczki pęcherzykowej**. Łączna grubość **0,2–0,5 μm**, powierzchnia bariery ~70 m² u dorosłego. **Surfaktant** pokrywa od strony światła pęcherzyka. Klinicznie: pogrubienie bariery w **śródmiąższowych chorobach płuc** (IPF, sarkoidoza) → upośledzenie DLCO; obrzęk śródmiąższowy/pęcherzykowy w niewydolności serca → hipoksemia.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-113', 'single_choice', true),

-- Q114 | HIST-12-006 | Krew i hemopoeza | Hemoglobina — struktura tetrameryczna
('HIST-12-006', 'HIST-12',
 'Hemoglobina jest:',
 '[{"id":"a","text":"Białkiem monomerycznym wiążącym wyłącznie tlen"},{"id":"b","text":"Tetramerycznym białkiem wiążącym O₂ i CO₂"},{"id":"c","text":"Enzymem proteolitycznym aktywnym w niskim pH"},{"id":"d","text":"Glikoproteiną błonową erytrocytu"},{"id":"e","text":"Białkiem transportującym jony żelaza w surowicy"}]'::jsonb,
 'b',
 $E$**Hemoglobina (Hb)** to **tetramer** złożony z **4 łańcuchów globinowych** — u dorosłego dominuje **HbA (2α + 2β)**, ~97%. Każdy łańcuch ma **grupę hemową** z **żelazem Fe²⁺**, odwracalnie wiążącą **O₂**. Łańcuchy współpracują allosterycznie (kooperatywność) — krzywa esowata, regulacja przez **pH, CO₂, 2,3-BPG, temperaturę**. **CO₂** transportowany też jako **karbaminohemoglobina** (~23% — wiązanie z resztami NH₂ globiny). Inne typy: **HbA2 (α₂δ₂, ~2,5%)**, **HbF (α₂γ₂)** — większe powinowactwo do O₂. **Transferyna** transportuje **Fe³⁺** w surowicy. Klinicznie: HbS → niedokrwistość sierpowatokrwinkowa; HbF utrzymujący się łagodzi przebieg talasemii.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-114', 'single_choice', true),

-- Q115 | HIST-17-006 | Układ moczowy | Komórki Lacis — mezangium zewnątrzkłębuszkowe
('HIST-17-006', 'HIST-17',
 'Komórki Lacis (Goormaghtigha, mezangium zewnątrzkłębuszkowego):',
 '[{"id":"a","text":"Produkują kalcytriol (1,25-(OH)₂-D₃)"},{"id":"b","text":"Filtrują osocze do przestrzeni Bowmana"},{"id":"c","text":"Wydzielają reninę bezpośrednio do moczu pierwotnego"},{"id":"d","text":"Mają zdolność kurczenia się i regulują światło tętniczek doprowadzającej i odprowadzającej"},{"id":"e","text":"Tworzą śródbłonek włośniczek kłębuszka"}]'::jsonb,
 'd',
 $E$**Komórki Lacis (Goormaghtigha, mezangium zewnątrzkłębuszkowe)** stanowią trzeci element **kompleksu przykłębuszkowego (JGA)** — leżą **między plamką gęstą a tętniczkami** na biegunie naczyniowym kłębuszka. Mają zdolność **kurczenia się**, regulują przepływ przez **tętniczki kłębuszka** oraz uczestniczą w przekazywaniu sygnałów między **plamką gęstą** a **komórkami JG** (wydzielającymi reninę). Stanowią pulę komórek macierzystych dla **mezangium kłębuszkowego (wewnętrznego)**. **Renina** produkowana przez komórki JG, **erytropoetyna** przez fibroblasty kory, **kalcytriol** przez kanalik bliższy. Klinicznie: sprzężenie kanalikowo-kłębuszkowe (TGF — tubuloglomerular feedback) zachodzi z udziałem komórek Lacis.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-115', 'single_choice', true),

-- Q116 | HIST-09-009 | Tkanka nerwowa | Warstwy cewy nerwowej — FAŁSZYWE
('HIST-09-009', 'HIST-09',
 'Wskaż zdanie FAŁSZYWE dotyczące rozwoju rdzenia kręgowego z cewy nerwowej:',
 '[{"id":"a","text":"Ogonowa część cewy nerwowej rozwija się w rdzeń kręgowy"},{"id":"b","text":"Komórki neuroepithelium intensywnie się dzielą tworząc warstwę macierzystą"},{"id":"c","text":"Warstwa płaszczowa daje istotę szarą rdzenia"},{"id":"d","text":"Warstwa brzeżna (marginalna) tworzy istotę białą rdzenia"},{"id":"e","text":"Warstwa brzeżna zawiera ciała neuronów ruchowych rogów przednich"}]'::jsonb,
 'e',
 $E$**Cewa nerwowa** ma 3 warstwy: **warstwa komorowa/neuroepithelium** (macierz, intensywne podziały); **warstwa płaszczowa (mantle)** — zawiera **ciała neuronów** → **istota szara** rdzenia (po stronie brzusznej rogi ruchowe, po stronie grzbietowej rogi czuciowe); **warstwa brzeżna (marginalna)** — zawiera **wyłącznie wypustki neuronów (aksony) + komórki glejowe**, **NIE zawiera ciał komórek** → **istota biała** rdzenia po mielinizacji. Klinicznie: rozszczep kręgosłupa z meningomyelocele wynika z niedomknięcia tylnego neuroporu; cewa nerwowa zamyka się 25.–28. dnia.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-116', 'single_choice', true),

-- Q117 | HIST-12-007 | Krew i hemopoeza | Zrąb szpiku — mikrośrodowisko
('HIST-12-007', 'HIST-12',
 'U pacjenta z niedokrwistością biopsja szpiku ujawnia liczne prawidłowe komórki krwiotwórcze, ale nieprawidłowo zbudowany zrąb (siateczkowy). Co najprawdopodobniej jest zaburzone:',
 '[{"id":"a","text":"Sieć włókien retikulinowych i mikrośrodowisko hemopoetyczne wytwarzane przez fibroblasty/komórki podścieliska"},{"id":"b","text":"Produkcja erytropoetyny przez nerki"},{"id":"c","text":"Wchłanianie żelaza w jelicie cienkim"},{"id":"d","text":"Synteza globiny w erytroblastach"},{"id":"e","text":"Aktywność osteoklastów resorbujących beleczki kostne"}]'::jsonb,
 'a',
 $E$**Zrąb (stroma) szpiku** to **mikrośrodowisko hemopoetyczne (HSC niche)** zbudowane z: sieci **włókien retikulinowych (kolagen typu III)**, komórek podścieliska (fibroblasty siateczkowate, **CXCL12-abundant reticular cells**), **adipocytów**, **komórek śródbłonka zatok**, **osteoblastów**. Produkuje czynniki regulatorowe (**SCF, CXCL12/SDF-1, IL-7**) niezbędne do utrzymania **HSC** i ich różnicowania. Gdy zrąb jest nieprawidłowy — mimo obecności komórek krwiotwórczych — hemopoeza zawodzi (typowe dla mielofibrozy, MDS, niedokrwistości aplastycznych). Klinicznie: w **mielofibrozie pierwotnej** zrąb zastąpiony tkanką włóknistą → hemopoeza pozaszpikowa w wątrobie i śledzionie (hepatosplenomegalia, leukoerytroblastoza).$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-117', 'single_choice', true),

-- Q118 | HIST-13-004 | Układ odpornościowy | Ciałka Howell-Jolly — splenektomia
('HIST-13-004', 'HIST-13',
 'U pacjenta po splenektomii w rozmazie krwi obwodowej widać ciałka Howell-Jolly w erytrocytach. Jaki mechanizm został utracony:',
 '[{"id":"a","text":"Wytwarzanie erytropoetyny przez fibroblasty kory nerki"},{"id":"b","text":"Filtracja erytrocytów przez krążenie otwarte śledziony i fagocytoza przez makrofagi sznurów Billrotha"},{"id":"c","text":"Synteza hemu w erytroblastach szpiku kostnego"},{"id":"d","text":"Wytwarzanie czynnika wewnętrznego Castle w żołądku"},{"id":"e","text":"Transport żelaza przez transferynę"}]'::jsonb,
 'b',
 $E$**Ciałka Howell-Jolly** to resztki **jąder erytroblastów** (fragmenty DNA) w erytrocytach po niepełnym wyrzuceniu jądra. W zdrowej śledzionie usuwane podczas przejścia przez **krążenie otwarte**: krew wpływa do **sznurów Billrotha**, gdzie **makrofagi** rozpoznają nieprawidłowe komórki — albo fagocytują cały erytrocyt, albo **"odgryzają"** ciałka (proces **pitting**). Po **splenektomii** ta funkcja zanika → ciałka pozostają. Inne objawy hipo/asplenii: ciałka Heinza, akantocyty, **podatność na infekcje bakteriami otoczkowymi** (Strep. pneumoniae, H. influenzae, N. meningitidis — **OPSI**) — szczepienia ochronne i profilaktyczna antybiotykoterapia.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-118', 'single_choice', true),

-- Q119 | HIST-14-020 | Układ pokarmowy | Komórki kubkowe — wydzielanie śluzu
('HIST-14-020', 'HIST-14',
 'Funkcja komórek kubkowych w jelicie polega na:',
 '[{"id":"a","text":"Wchłanianiu glukozy i aminokwasów"},{"id":"b","text":"Produkcji enzymów trawiennych"},{"id":"c","text":"Wydzielaniu śluzu nawilżającego i chroniącego nabłonek"},{"id":"d","text":"Fagocytozie bakterii światła jelita"},{"id":"e","text":"Prezentacji antygenów w kępkach Peyera"}]'::jsonb,
 'c',
 $E$**Komórki kubkowe (goblet cells)** produkują **śluz (mucyny)** — głównie **MUC2** w jelicie. Mają charakterystyczny kształt **kielicha**: zwężona część podstawna (jądro, RER, Golgi) i poszerzona część szczytowa **wypełniona ziarnami mucynowymi** wydzielanymi merokrynowo. Śluz tworzy **dwuwarstwową barierę** w okrężnicy (gęstsza wewnętrzna sterylna + luźniejsza zewnętrzna kolonizowana przez mikrobiotę). **Komórki M** prezentują antygeny, **komórki Panetha** dają defensyny, **enterocyty** wchłaniają. Liczba komórek kubkowych rośnie dystalnie. Klinicznie: utrata komórek kubkowych w **kolitis (UC)** → przerwanie bariery śluzowej → translokacja bakterii i nasilenie zapalenia.$E$,
 'LDEK 2025 sesja 2', 'HISLEK-e2025-2-119', 'single_choice', true)

ON CONFLICT (id) DO UPDATE SET
  text              = EXCLUDED.text,
  options           = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation       = EXCLUDED.explanation,
  source_exam       = EXCLUDED.source_exam,
  source_code       = EXCLUDED.source_code;

-- ============================================================
-- KROK 2: Aktualizacja question_count
-- (uruchom OSOBNO po wklejeniu pytań)
-- ============================================================

UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-04' AND is_active = true) WHERE id = 'HIST-04';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-05' AND is_active = true) WHERE id = 'HIST-05';
UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-06' AND is_active = true) WHERE id = 'HIST-06';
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
