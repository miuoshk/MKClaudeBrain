-- ============================================================
-- HISTOLOGIA — Batch HISLEK-e2025-1
-- Źródło: LDEK 2025 sesja 1
-- Liczba pytań: 60
-- Tematy: HIST-04, 06–20 (bez 01–03, 05, 21)
-- UWAGA: subject_id w topics do uzupełnienia po potwierdzeniu
-- ============================================================

-- ============================================================
-- KROK 1: INSERT pytań
-- ============================================================

INSERT INTO questions (
  id, topic_id, text, options, correct_option_id,
  explanation, source_exam, source_code, question_type, is_active
)
VALUES

-- Q01 | HIST-15 | Układ oddechowy | Nabłonek tchawicy
('HIST-15-001', 'HIST-15',
 'Błonę śluzową tchawicy pokrywa nabłonek:',
 '[{"id":"a","text":"Jednowarstwowy sześcienny"},{"id":"b","text":"Wielorzędowy walcowaty migawkowy"},{"id":"c","text":"Jednowarstwowy walcowaty"},{"id":"d","text":"Wielowarstwowy płaski nierogowaciejący"},{"id":"e","text":"Wielowarstwowy płaski rogowaciejący"}]'::jsonb,
 'b',
 $E$Tchawica wyścielona jest **nabłonkiem wielorzędowym walcowatym migawkowym** (tzw. **nabłonek oddechowy**, *epithelium pseudostratificatum*). Zawiera **komórki migawkowe**, **kubkowe**, **podstawne**, **szczoteczkowe** i pojedyncze **komórki neuroendokrynne (DNES/Kulczyckiego)**. Migawki bijące w kierunku gardła odpowiadają za **klirens śluzowo-rzęskowy** — usuwanie cząstek pyłu i drobnoustrojów. Klinicznie: w **dyskinezie rzęsek (zespół Kartagenera)** klirens jest upośledzony, co prowadzi do nawracających infekcji dróg oddechowych.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-1', 'single_choice', true),

-- Q02 | HIST-19 | Układ rozrodczy | Histologia jądra — typy komórek
('HIST-19-001', 'HIST-19',
 'Cechą jądra nie jest:',
 '[{"id":"a","text":"Obecność komórek Leydiga"},{"id":"b","text":"Obecność komórek Sertolego"},{"id":"c","text":"Obecność komórek szczoteczkowych"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'c',
 $E$W jądrze występują **komórki Leydiga** (śródmiąższowe, produkują **testosteron**) oraz **komórki Sertolego** (podporowe w kanalikach nasiennych, tworzą **barierę krew–jądro**, wydzielają **ABP**, **inhibinę**, **AMH**). **Komórki szczoteczkowe (brush cells)** to chemoreceptory **dróg oddechowych** i przewodu pokarmowego — w jądrze ich nie ma. Mnemonik: **"LeSert w jądrze, szczotka w płucach"**. Klinicznie: nowotwory z komórek Leydiga wywołują przedwczesne dojrzewanie lub feminizację.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-2', 'single_choice', true),

-- Q03 | HIST-12 | Krew i hemopoeza | Trombocyty — ultrastruktura
('HIST-12-001', 'HIST-12',
 'System kanalików otwartych i gęstych to cecha:',
 '[{"id":"a","text":"Limfocytów"},{"id":"b","text":"Trombocytów"},{"id":"c","text":"Monocytów"},{"id":"d","text":"Retikulocytów"},{"id":"e","text":"Erytrocytów"}]'::jsonb,
 'b',
 $E$**Trombocyty (płytki krwi)** posiadają dwa charakterystyczne systemy kanalikowe: **OCS (open canalicular system)** — kanaliki otwarte komunikujące się z powierzchnią, umożliwiające szybkie uwolnienie zawartości ziaren przy aktywacji, oraz **DTS (dense tubular system)** — kanaliki gęste, pochodne siateczki śródplazmatycznej gładkiej, magazyn **Ca²⁺**. Płytki zawierają też **ziarna α** (PDGF, fibrynogen, vWF) i **ziarna δ/gęste** (ADP, ATP, serotonina). Klinicznie: defekty ziaren δ → **zespół Hermansky-Pudlak**, skaza krwotoczna.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-3', 'single_choice', true),

-- Q04 | HIST-06 | Tkanka tłuszczowa | Termogenina — adipocyty brunatne
('HIST-06-001', 'HIST-06',
 'Białko termogenina jest obecne w:',
 '[{"id":"a","text":"Adipocytach żółtych"},{"id":"b","text":"Adipocytach brunatnych"},{"id":"c","text":"Osteocytach"},{"id":"d","text":"Chondrocytach"},{"id":"e","text":"Osteoklastach"}]'::jsonb,
 'b',
 $E$**Termogenina (UCP1, uncoupling protein 1)** to białko **wewnętrznej błony mitochondrialnej adipocytów brunatnych**. Rozprzęga ona łańcuch oddechowy od syntezy ATP — energia gradientu protonowego jest rozpraszana w postaci **ciepła (termogeneza bezdrżeniowa)**. Adipocyty brunatne mają **liczne mitochondria** (stąd brązowy kolor cytochromów) i **wiele drobnych kropli lipidowych** (multilokularne). Klinicznie: kluczowe u noworodków dla utrzymania temperatury; lokalizacja głównie międzyłopatkowo, okołonerkowo, wokół dużych naczyń.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-4', 'single_choice', true),

-- Q05 | HIST-07 | Chrząstka | Regulacja wzrostu chrząstki szklistej
('HIST-07-001', 'HIST-07',
 'Główny regulator wzrostu chrząstki szklistej to:',
 '[{"id":"a","text":"Chondronektyna"},{"id":"b","text":"Agrekan"},{"id":"c","text":"Somatotropina"},{"id":"d","text":"Somatostatyna"},{"id":"e","text":"Prolaktyna"}]'::jsonb,
 'c',
 $E$**Somatotropina (GH, hormon wzrostu)** z **przysadki** stymuluje wzrost chrząstki za pośrednictwem **IGF-1** (somatomedyny C) produkowanej w wątrobie i lokalnie w chrząstce. IGF-1 pobudza proliferację **chondrocytów** w **strefie rozrostu chrząstki nasadowej**, napędzając wzrost kości na długość. **Chondronektyna** to białko adhezyjne macierzy, **agrekan** to proteoglikan macierzy — komponenty strukturalne, nie regulatory. Klinicznie: niedobór GH → karłowatość przysadkowa; nadmiar przed zamknięciem nasad → **gigantyzm**.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-5', 'single_choice', true),

-- Q06 | HIST-18 | Gruczoły wewnątrzwydzielnicze | Rdzeń nadnerczy — komórki chromochłonne
('HIST-18-001', 'HIST-18',
 'Komórki chromochłonne będą obecne w:',
 '[{"id":"a","text":"Czerwonej miazdze śledziony"},{"id":"b","text":"Rdzeniu nadnerczy"},{"id":"c","text":"Korze nadnerczy"},{"id":"d","text":"Miazdze białej śledziony"},{"id":"e","text":"Węzłach chłonnych"}]'::jsonb,
 'b',
 $E$**Komórki chromochłonne** (zmodyfikowane neurony pozazwojowe układu współczulnego) tworzą **rdzeń nadnerczy** i produkują **katecholaminy**: **adrenalinę** (ok. 80%) i **noradrenalinę** (ok. 20%). Nazwa "chromochłonne" pochodzi od barwienia solami chromu — utlenione katecholaminy dają brunatny kolor. Mnemonik: **"chrom = katecholaminy"**. Klinicznie: nowotwór z tych komórek to **pheochromocytoma** — powoduje napadowe nadciśnienie, kołatania, poty (klasyczna triada Menarda).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-6', 'single_choice', true),

-- Q07 | HIST-15 | Układ oddechowy | Budowa oskrzelików
('HIST-15-002', 'HIST-15',
 'Oskrzeliki charakteryzują się:',
 '[{"id":"a","text":"Brakiem komórek nabłonkowych"},{"id":"b","text":"Brakiem błony podstawnej"},{"id":"c","text":"Obecnością chrząstki szklistej"},{"id":"d","text":"Brakiem chrząstki i gruczołów"},{"id":"e","text":"Brakiem warstwy mięśniowej"}]'::jsonb,
 'd',
 $E$**Oskrzeliki** (*bronchioli*) to drogi oddechowe o średnicy <1 mm — **nie zawierają chrząstki ani gruczołów surowiczo-śluzowych** (które są jeszcze w oskrzelach). Ściana składa się z nabłonka (przechodzącego z walcowatego migawkowego w **sześcienny migawkowy** z **komórkami Clary/maczugowatymi**) oraz **stosunkowo grubej warstwy mięśni gładkich** — stąd ich rola w skurczu w astmie. Klinicznie: brak chrząstki = oskrzeliki **zapadają się** przy wydechu u chorych z **POChP/rozedmą**.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-7', 'single_choice', true),

-- Q08 | HIST-15 | Układ oddechowy | Surfaktant pęcherzykowy
('HIST-15-003', 'HIST-15',
 'Surfaktant płucny:',
 '[{"id":"a","text":"Zwiększa napięcie powierzchniowe pęcherzyków"},{"id":"b","text":"Jest białkiem transportującym jony sodowe"},{"id":"c","text":"Jest inhibitorem fagocytozy"},{"id":"d","text":"Zmniejsza napięcie powierzchniowe i zapobiega zapadaniu się pęcherzyków"},{"id":"e","text":"Jest wydzielany tylko w odpowiedzi na hipoksję"}]'::jsonb,
 'd',
 $E$**Surfaktant** to lipidowo-białkowa wydzielina **pneumocytów typu II** (komórki ziarniste, magazynowany w **ciałkach blaszkowatych**). Główny składnik to **dipalmitylofosfatydylocholina (DPPC)**, plus białka **SP-A, SP-B, SP-C, SP-D**. **Obniża napięcie powierzchniowe** na granicy powietrze–ciecz w pęcherzykach, zapobiegając ich zapadnięciu (atelektazji) przy wydechu. Klinicznie: niedobór u wcześniaków → **zespół zaburzeń oddychania noworodka (RDS, choroba błon szklistych)** — leczenie egzogennym surfaktantem.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-8', 'single_choice', true),

-- Q09 | HIST-10 | Tkanka mięśniowa | Włókna mięśniowe typu I
('HIST-10-001', 'HIST-10',
 'Cechy powolnych, tlenowych włókien mięśniowych to:',
 '[{"id":"a","text":"Jasna barwa, dużo glikogenu, niewiele mitochondriów"},{"id":"b","text":"Czerwona barwa, mało miozyny, szybkie skurcze"},{"id":"c","text":"Czerwona barwa, dużo miozyny, ubogie unaczynienie"},{"id":"d","text":"Czerwona barwa, bogata sieć naczyń włosowatych, obecność mioglobiny"},{"id":"e","text":"Biała barwa, duża ilość mitochondriów, szybka glikoliza"}]'::jsonb,
 'd',
 $E$**Włókna typu I** (powolne, tlenowe, "czerwone") cechuje: bogata sieć **naczyń włosowatych**, duża zawartość **mioglobiny** (stąd czerwona barwa), **liczne mitochondria**, metabolizm **oksydacyjny**, **odporność na zmęczenie**. Skurcz wolny, ale długotrwały — dominują w mięśniach posturalnych (np. **m. płaszczkowaty**). Mnemonik: **"jedna powolna oksydacja"** (I = slow oxidative). Klinicznie: trening wytrzymałościowy zwiększa udział włókien typu I; biegacze maratońscy mają ich nadmiar.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-9', 'single_choice', true),

-- Q10 | HIST-10 | Tkanka mięśniowa | Włókna IIB — zmęczenie
('HIST-10-002', 'HIST-10',
 'Dlaczego szybkie glikolityczne włókna mięśniowe są podatne na zmęczenie:',
 '[{"id":"a","text":"Z powodu nadmiaru mitochondriów i zbyt intensywnej glikolizy"},{"id":"b","text":"Ponieważ beztlenowa glikoliza powoduje nagromadzenie kwasu mlekowego"},{"id":"c","text":"Z powodu rozkładu miozyny w wyniku intensywnego wysiłku"},{"id":"d","text":"Ponieważ są zbyt bogato unaczynione"},{"id":"e","text":"Z powodu zwiększonej zawartości mioglobiny, która ogranicza ATP"}]'::jsonb,
 'b',
 $E$**Włókna typu IIB/IIX** (szybkie, glikolityczne, "białe") mają **mało mitochondriów**, **ubogie unaczynienie** i mało **mioglobiny** — energię czerpią z **beztlenowej glikolizy**. Produktem końcowym jest **mleczan**, którego nagromadzenie obniża pH miocytu, hamuje **fosfofruktokinazę** i upośledza skurcz → **szybkie zmęczenie**. Skurcz jest silny i szybki, ale krótkotrwały. Klinicznie: dominują u sprinterów i sztangistów; trening siłowy zwiększa ich przekrój (hipertrofia).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-10', 'single_choice', true),

-- Q11 | HIST-20 | Oko i ucho | Kanały jonowe stereociliów — grzebienie bańkowe
('HIST-20-001', 'HIST-20',
 'Pacjent z zaburzoną funkcją kanałów jonowych w stereociliach komórek włoskowatych wykazuje trudności z utrzymaniem równowagi. Która z poniższych sytuacji najprawdopodobniej występuje w jego grzebieniach bańkowych:',
 '[{"id":"a","text":"Neuroprzekaźnik jest stale uwalniany niezależnie od ruchu stereociliów"},{"id":"b","text":"Osklepek traci integralność i przestaje pełnić funkcję czuciową"},{"id":"c","text":"Ruch endolimfy nie powoduje zmiany napięcia mechanicznego w stereociliach"},{"id":"d","text":"Komórki podporowe rozrastają się, wypierając komórki zmysłowe"},{"id":"e","text":"A, B"}]'::jsonb,
 'c',
 $E$W **grzebieniach bańkowych** stereocilia komórek włoskowatych są zatopione w galaretowatym **osklepku (cupula)**. Ruch endolimfy odgina osklepek → mechaniczne wychylenie stereociliów → otwarcie **kanałów mechanowrażliwych** (tip-link, kanały TMC1/TMC2) → depolaryzacja i uwolnienie **glutaminianu**. Przy uszkodzonych kanałach mechanotransdukcja zawodzi: **napięcie mechaniczne nie przekłada się na sygnał elektryczny**. Klinicznie: mutacje TMC1, USH2A → wrodzona głuchota i zaburzenia równowagi (zespół Ushera).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-11', 'single_choice', true),

-- Q12 | HIST-14 | Układ pokarmowy | Nabłonek jelita czczego
('HIST-14-001', 'HIST-14',
 'Nabłonek pokrywający kosmki jelita czczego to:',
 '[{"id":"a","text":"Nabłonek jednowarstwowy sześcienny"},{"id":"b","text":"Nabłonek wielowarstwowy płaski rogowaciejący"},{"id":"c","text":"Nabłonek jednowarstwowy walcowaty"},{"id":"d","text":"Nabłonek przejściowy"},{"id":"e","text":"Nabłonek jednowarstwowy płaski z rzęskami"}]'::jsonb,
 'c',
 $E$Jelito cienkie (w tym **jelito czcze**) wyścielone jest **nabłonkiem jednowarstwowym walcowatym** z **rąbkiem szczoteczkowym** (mikrokosmki na **enterocytach**). Zawiera **enterocyty**, **komórki kubkowe** (śluz), **komórki Panetha** (lizozym, defensyny — w dnie krypt), **komórki M** (nad kępkami Peyera), **komórki enteroendokrynne** (DNES). Mikrokosmki + kosmki + fałdy okrężne zwiększają powierzchnię chłonną **600-krotnie**. Klinicznie: zanik kosmków w **celiakii** → upośledzenie wchłaniania.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-12', 'single_choice', true),

-- Q13 | HIST-17 | Układ moczowy | Nabłonek cewki sterczowej
('HIST-17-001', 'HIST-17',
 'Jaki typ nabłonka wyścieła część sterczową cewki moczowej u mężczyzny:',
 '[{"id":"a","text":"Nabłonek jednowarstwowy płaski"},{"id":"b","text":"Nabłonek wielorzędowy walcowaty"},{"id":"c","text":"Nabłonek przejściowy"},{"id":"d","text":"Nabłonek wielowarstwowy płaski rogowaciejący"},{"id":"e","text":"Nabłonek sześcienny"}]'::jsonb,
 'c',
 $E$**Cewka sterczowa** (przebiega przez gruczoł krokowy) wyścielona jest **nabłonkiem przejściowym (urotelium)** — kontynuacja nabłonka z pęcherza moczowego. W **części błoniastej** zmienia się w nabłonek wielorzędowy walcowaty, w **części gąbczastej** w wielowarstwowy walcowaty lub sześcienny, a w **ujściu zewnętrznym** w **wielowarstwowy płaski nierogowaciejący**. Urotelium ma charakterystyczne **komórki baldaszkowate** z **uroplakinami** w błonie szczytowej — zapewniają nieprzepuszczalność dla moczu. Klinicznie: rak urotelialny pęcherza może rozprzestrzenić się na cewkę sterczową.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-13', 'single_choice', true),

-- Q14 | HIST-14 | Układ pokarmowy | Gruczoły Brunnera
('HIST-14-002', 'HIST-14',
 'Gruczoły Brunnera wydzielają:',
 '[{"id":"a","text":"Kwasy żółciowe i enzymy"},{"id":"b","text":"Śluz zasadowy neutralizujący kwas żołądkowy"},{"id":"c","text":"Enzymy trzustkowe"},{"id":"d","text":"Hormony motoryczne jelit"},{"id":"e","text":"Mucynę związaną z IgA"}]'::jsonb,
 'b',
 $E$**Gruczoły Brunnera** (cewkowo-pęcherzykowe, rozgałęzione) leżą w **błonie podśluzowej dwunastnicy** — to ich **patognomoniczna cecha histologiczna** (żaden inny odcinek jelita nie ma gruczołów w podśluzówce). Produkują **gęsty śluz alkaliczny** bogaty w **wodorowęglany**, neutralizujący kwaśną treść opuszczającą żołądek, oraz **urogastron (EGF)**, który hamuje wydzielanie HCl i pobudza regenerację nabłonka. Klinicznie: hiperplazja gruczołów Brunnera może imitować polip dwunastnicy w endoskopii.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-14', 'single_choice', true),

-- Q15 | HIST-19 | Układ rozrodczy | Endometrium — faza wydzielnicza
('HIST-19-002', 'HIST-19',
 'Które twierdzenie najlepiej wyjaśnia mechanizm przygotowania endometrium do implantacji zarodka w 5-6 dni po owulacji:',
 '[{"id":"a","text":"Progesteron umożliwia zniszczenie błony podstawnej gruczołów, co ułatwia inwazję trofoblastu"},{"id":"b","text":"Progesteron indukuje aktywność wydzielniczą nabłonka gruczołów, dostarczając zarodkowi substancji odżywczych"},{"id":"c","text":"Estrogen przekształca warstwę zrębową endometrium w błonę mięśniową i zwiększa ukrwienie"},{"id":"d","text":"Aktywność skurczowa mięśniówki macicy prowadzi do wtłoczenia zarodka w głąb błony śluzowej"},{"id":"e","text":"A, B"}]'::jsonb,
 'b',
 $E$W **fazie wydzielniczej (lutealnej)** **progesteron** z **ciałka żółtego** indukuje przekształcenie **gruczołów endometrium** w struktury **kręte, piłowate**, o aktywności **wydzielniczej** — produkują **glikogen, lipidy, mucyny**, które stanowią pożywkę dla blastocysty w okresie **okna implantacyjnego (LH+7±2 dni)**. Równolegle pojawiają się **pinopody** na powierzchni nabłonka i komórki zrębu ulegają **decydualizacji**. Klinicznie: niedobór fazy lutealnej (LPD) jest jedną z przyczyn niepłodności i poronień nawracających.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-15', 'single_choice', true),

-- Q16 | HIST-14 | Układ pokarmowy | Różnice dwunastnica vs jelito czcze
('HIST-14-003', 'HIST-14',
 'Która z poniższych cech nie stanowi różnicy histologicznej między dwunastnicą a jelitem czczym:',
 '[{"id":"a","text":"Obecność gruczołów w błonie podśluzowej"},{"id":"b","text":"Grubość błony mięśniowej"},{"id":"c","text":"Długość i gęstość kosmków"},{"id":"d","text":"Typ nabłonka pokrywającego kosmki"},{"id":"e","text":"Ilość grudek chłonnych"}]'::jsonb,
 'd',
 $E$**Typ nabłonka** jest **identyczny** w całym jelicie cienkim — **jednowarstwowy walcowaty z rąbkiem szczoteczkowym**. Pozostałe cechy się różnią: dwunastnica ma **gruczoły Brunnera w podśluzówce** (patognomoniczne), **krótsze i szersze kosmki** typu liściastego, oraz mniej **kępek Peyera** (te dominują w jelicie krętym — *ileum*). **Grudki chłonne** rosną dystalnie. Mnemonik: **"Brunner = dwunastnica, Peyer = krętnica"**. Klinicznie: lokalizacja zmian (wrzód dwunastnicy vs zapalenie końcowego odcinka krętnicy w Crohn) ma znaczenie różnicowe.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-16', 'single_choice', true),

-- Q17 | HIST-18 | Gruczoły wewnątrzwydzielnicze | PTH — oporność tkanek
('HIST-18-002', 'HIST-18',
 'U pacjenta stwierdzono oporność tkanek docelowych na działanie PTH. Która z poniższych funkcji fizjologicznych powinna pozostać niezmieniona:',
 '[{"id":"a","text":"Reabsorpcja wapnia w kanalikach dalszych nerki"},{"id":"b","text":"Aktywacja osteoklastów poprzez OSF/RANKL"},{"id":"c","text":"Hamowanie reabsorpcji fosforanów w kanalikach bliższych"},{"id":"d","text":"Stymulacja wchłaniania wapnia w jelicie przez aktywację witaminy D"},{"id":"e","text":"Produkcja kalcytoniny"}]'::jsonb,
 'e',
 $E$**PTH** działa na: **nerki** (zwiększa reabsorpcję Ca²⁺ w cewce dalszej, hamuje reabsorpcję fosforanów w cewce bliższej, aktywuje **1α-hydroksylazę** → kalcytriol), **kości** (pośrednio aktywuje **osteoklasty** przez **RANKL/OPG** wydzielany przez osteoblasty) i **jelita** (pośrednio przez kalcytriol). **Kalcytonina** produkowana przez **komórki C (przypęcherzykowe) tarczycy** — wydzielanie regulowane przez **kalcemię**, **nie przez PTH**. Klinicznie: **pseudohipoparatyreoza (Albright)** — oporność tkanek na PTH, hipokalcemia mimo wysokiego PTH.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-17', 'single_choice', true),

-- Q18 | HIST-14 | Układ pokarmowy | Ślinianki — typ wydzielania
('HIST-14-004', 'HIST-14',
 'Która ślinianka zawiera najwięcej półksiężyców surowiczych przy obecności zarówno cewek śluzowych, jak i pęcherzyków surowiczych:',
 '[{"id":"a","text":"Przyuszna"},{"id":"b","text":"Podjęzykowa"},{"id":"c","text":"Podżuchwowa"},{"id":"d","text":"A, B"},{"id":"e","text":"B, C"}]'::jsonb,
 'c',
 $E$**Ślinianka podżuchwowa** jest **mieszana z przewagą surowiczą** — zawiera zarówno **pęcherzyki surowicze**, jak i **cewki śluzowe** zakończone **półksiężycami Gianuzziego** (półksiężyce surowicze "czapeczki" nad cewkami śluzowymi). **Przyuszna** to ślinianka **czysto surowicza** (półksiężyców brak). **Podjęzykowa** jest mieszana z **przewagą śluzową** — półksiężyców mało. Mnemonik: **"PSSM"** — Przyuszna Surowicza, Submandibularna mieszana, Sublingualna śluzowa. Klinicznie: **świnka (parotitis epidemica)** preferuje przyuszną (czysto surowiczą).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-18', 'single_choice', true),

-- Q19 | HIST-19 | Układ rozrodczy | Zrąb endometrium — faza wydzielnicza
('HIST-19-003', 'HIST-19',
 'Która z poniższych cech najlepiej charakteryzuje zrąb endometrium w fazie wydzielniczej:',
 '[{"id":"a","text":"Wzrost liczby komórek mięśniowych i proliferacja fibroblastów"},{"id":"b","text":"Migracja neutrofili i produkcja proteoglikanów sulfonowanych"},{"id":"c","text":"Obrzęk międzykomórkowy i ekspansja macierzy bogatej w glikozaminoglikany"},{"id":"d","text":"Apoptoza fibroblastów i zanik substancji międzykomórkowej"},{"id":"e","text":"Bliznowacenie zrębu z odkładaniem włókien kolagenu typu I"}]'::jsonb,
 'c',
 $E$W fazie wydzielniczej pod wpływem **progesteronu** w zrębie endometrium pojawia się charakterystyczny **obrzęk śródmiąższowy** — komórki zrębu zwiększają objętość, gromadzą **glikogen i lipidy** (przygotowanie do **decydualizacji**), a macierz pozakomórkowa wzbogaca się o **glikozaminoglikany** i kwas hialuronowy. **Tętnice spiralne** wydłużają się i stają się kręte. Po nieudanej implantacji spadek progesteronu → skurcz tętnic → martwica → menstruacja. Klinicznie: ocena fazy cyklu w biopsji endometrium (kryteria Noyes) wykorzystuje te zmiany.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-19', 'single_choice', true),

-- Q20 | HIST-16 | Skóra | Warstwa siateczkowata skóry właściwej
('HIST-16-001', 'HIST-16',
 'Który typ tkanki łącznej buduje warstwę siateczkowatą skóry właściwej:',
 '[{"id":"a","text":"Tkanka łączna luźna"},{"id":"b","text":"Tkanka łączna siateczkowata"},{"id":"c","text":"Tkanka łączna zbita o utkaniu nieregularnym"},{"id":"d","text":"Tkanka tłuszczowa brunatna"},{"id":"e","text":"Tkanka łączna zbita o utkaniu regularnym kolagenowym"}]'::jsonb,
 'c',
 $E$**Warstwa siateczkowata (pars reticularis)** skóry właściwej zbudowana jest z **tkanki łącznej zbitej o utkaniu nieregularnym** — grube pęczki **kolagenu typu I** biegnące w różnych kierunkach (wytrzymałość na rozciąganie wielokierunkowe), plus włókna **sprężyste**. Powyżej leży **warstwa brodawkowata (pars papillaris)** z **tkanki łącznej luźnej**, tworząca brodawki skórne i mieszcząca pętle naczyniowe oraz ciałka Meissnera. **Tkanka łączna zbita regularna** to ścięgna i więzadła — kolagen w jednym kierunku. Klinicznie: linie napięcia skóry (linie Langera) wynikają z dominującego kierunku włókien w warstwie siateczkowatej.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-20', 'single_choice', true),

-- Q21 | HIST-11 | Układ krążenia | Nasierdzie — mezotelium
('HIST-11-001', 'HIST-11',
 'U pacjenta wykryto zwiększoną ilość tkanki tłuszczowej otaczającej serce w obrębie warstwy zawierającej mezotelium. O jakiej strukturze mowa:',
 '[{"id":"a","text":"Śródsierdziu"},{"id":"b","text":"Osierdziu"},{"id":"c","text":"Nasierdziu"},{"id":"d","text":"Wsierdziu"},{"id":"e","text":"Przegrodzie międzykomorowej"}]'::jsonb,
 'c',
 $E$**Nasierdzie (epicardium)** to **blaszka trzewna osierdzia surowiczego** — pokrywa serce od zewnątrz. Składa się z **mezotelium** (jednowarstwowy nabłonek płaski) oraz podściółki **tkanki łącznej luźnej z tkanką tłuszczową**, w której biegną **naczynia wieńcowe** i **nerwy**. **Osierdzie** w sensie ścisłym to **worek osierdziowy** (zewnętrzna blaszka surowicza + osierdzie włókniste). **Wsierdzie** wyściela komory od wewnątrz, **śródsierdzie** = miokardium. Klinicznie: nadmiar **epicardial adipose tissue (EAT)** koreluje z miażdżycą i migotaniem przedsionków.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-21', 'single_choice', true),

-- Q22 | HIST-20 | Oko i ucho | Soczewka — wzrost przez całe życie
('HIST-20-002', 'HIST-20',
 'Które z poniższych zdań dotyczących soczewki jest prawdziwe:',
 '[{"id":"a","text":"Soczewka nie zmienia swojej struktury ani objętości po zakończeniu rozwoju zarodkowego"},{"id":"b","text":"Soczewka rośnie wyłącznie w dzieciństwie i ulega regresji w dorosłości"},{"id":"c","text":"Wzrost soczewki ustaje całkowicie po okresie dojrzewania"},{"id":"d","text":"Soczewka rośnie przez całe życie, ale tempo tego wzrostu spada z wiekiem"},{"id":"e","text":"Soczewka wykazuje tylko cykliczne zmiany objętości związane z akomodacją"}]'::jsonb,
 'd',
 $E$**Soczewka** jest tworem **stale rosnącym przez całe życie** — **nabłonek soczewki** na powierzchni przedniej namnaża się w **strefie równikowej**, a nowe komórki różnicują się w **włókna soczewkowe** dokładane koncentrycznie na obwodzie. Starsze włókna są spychane do centrum, tworząc **jądro soczewki**, gdzie tracą organelle i ulegają zagęszczeniu. Tempo wzrostu jest **największe w dzieciństwie i spada z wiekiem**. Klinicznie: zagęszczanie jądra → twardnienie soczewki → **prezbiopia** (~40 r.ż.) oraz **zaćma jądrowa** u osób starszych.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-22', 'single_choice', true),

-- Q23 | HIST-11 | Układ krążenia | Szkielet włóknisty serca
('HIST-11-002', 'HIST-11',
 'Wskaż poprawne zdanie dotyczące struktury i funkcji włóknistego szkieletu serca:',
 '[{"id":"a","text":"Umożliwia skoordynowane przewodnictwo między przedsionkami i komorami oraz tworzy rusztowanie dla naczyń wieńcowych"},{"id":"b","text":"Ogranicza rozprzestrzenianie się impulsów elektrycznych bezpośrednio z przedsionków do komór"},{"id":"c","text":"Składa się głównie z tkanki tłuszczowej i odpowiada za odżywianie komórek śródsierdzia"},{"id":"d","text":"Przylega do wsierdzia i odpowiada za syntezę kolagenu typu IV w zastawkach"},{"id":"e","text":"A, D"}]'::jsonb,
 'b',
 $E$**Szkielet włóknisty serca** zbudowany jest z **tkanki łącznej zbitej** (kolagen I, włókna sprężyste, czasem wysepki chrząstki włóknistej) — tworzy **pierścienie włókniste** wokół ujść zastawkowych oraz **trójkąty włókniste**. Funkcja: **elektryczna izolacja** przedsionków od komór — impuls może przejść **wyłącznie przez węzeł AV i pęczek Hisa**. To zapewnia opóźnienie skurczu komór i sekwencyjne wyrzucanie krwi. Klinicznie: w **zespole WPW** dodatkowa droga (pęczek Kenta) omija tę izolację → tachyarytmie.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-23', 'single_choice', true),

-- Q24 | HIST-09 | Tkanka nerwowa | Rozwój móżdżku — blaszki grzbietowo-boczne
('HIST-09-001', 'HIST-09',
 'Zaburzenie rozwoju grzbietowych części blaszek grzbietowo-bocznych tyłomózgowia wtórnego najprawdopodobniej skutkowałoby:',
 '[{"id":"a","text":"Brakiem istoty czarnej i kory móżdżku"},{"id":"b","text":"Niewykształceniem kory móżdżku i jąder móżdżkowych"},{"id":"c","text":"Brakiem jądra czerwiennego i jąder móżdżkowych"},{"id":"d","text":"Agenezją przegrody przezroczystej"},{"id":"e","text":"A, D"}]'::jsonb,
 'b',
 $E$**Tyłomózgowie wtórne (metencephalon)** rozwija się z **rąbka skrzydłowego (blaszki grzbietowo-bocznej)** rombomerów 1–3. Z **grzbietowych części** powstaje **móżdżek** — zarówno **kora móżdżku** (komórki Purkinjego, ziarniste, koszyczkowate, gwiaździste), jak i **jądra móżdżkowe głębokie** (zębate, czopowate, kulkowate, wierzchu). Brzuszne części dają most. **Istota czarna i jądro czerwienne** rozwijają się w **śródmózgowiu (mesencephalon)**. Klinicznie: zaburzenia rozwoju móżdżku → **zespół Dandy-Walkera** (agenezja robaka, torbiel IV komory).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-24', 'single_choice', true),

-- Q25 | HIST-19 | Układ rozrodczy | Gonada męska — SOX9
('HIST-19-004', 'HIST-19',
 'Które ze zdań najlepiej opisuje rozwój gonady męskiej:',
 '[{"id":"a","text":"Pod wpływem SOX-9 sznury płciowe wnikają w głąb gonady, tworząc sznury rdzeniowe, z których powstają kanaliki nasienne i sieć jądra"},{"id":"b","text":"Osłonka biaława jądra pod wpływem SOX-9 rozwija się z mezodermy pośredniej i otacza kanaliki wyprowadzające najądrza"},{"id":"c","text":"Sieć jądra wywodzi się z przewodu śródnerczowego i uchodzi do przewodu Mullera"},{"id":"d","text":"Sznury płciowe przekształcają się bezpośrednio w kanaliki odprowadzające najądrza i pęcherzyki nasienne pod wpływem SOX-9"},{"id":"e","text":"A, B, C"}]'::jsonb,
 'a',
 $E$**SRY** z chromosomu Y aktywuje **SOX9** w komórkach grzebieni płciowych → różnicowanie w kierunku **jądra**. **Pierwotne sznury płciowe** (z nabłonka celomatycznego + mezenchymy) wnikają w **rdzeń gonady**, tworząc **sznury rdzeniowe (testis cords)**. Z nich rozwijają się **kanaliki nasienne kręte** (komórki Sertolego ze sznurów + spermatogonia z komórek płciowych pierwotnych) oraz **sieć jądra (rete testis)**. **Komórki Leydiga** różnicują się z **mezenchymy międzysznurowej**. Klinicznie: mutacje SRY/SOX9 → odwrócenie płci (zespół Swyera).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-25', 'single_choice', true),

-- Q26 | HIST-09 | Tkanka nerwowa | Rozszczep kręgosłupa — embriologia
('HIST-09-002', 'HIST-09',
 'Wskaż prawidłowe twierdzenie dotyczące wady rozwojowej jaką jest rozszczep kręgosłupa:',
 '[{"id":"a","text":"Rozszczep kręgosłupa obejmuje różny stopień niedorozwoju łuków i wyrostków kolczystych oraz rdzenia kręgowego"},{"id":"b","text":"W każdej postaci tej wady następuje całkowite zarośnięcie łuków kręgowych, ale z deformacją trzonu"},{"id":"c","text":"Wada ta dotyczy wyłącznie kręgu S1, gdzie łuki zrastają się zbyt wcześnie"},{"id":"d","text":"Rozszczep kręgosłupa nie ma związku z budową rdzenia kręgowego ani jego położeniem"},{"id":"e","text":"A, B"}]'::jsonb,
 'a',
 $E$**Spina bifida** to wada wynikająca z **niezamknięcia tylnego neuroporu** (dystalna część cewy nerwowej) w 4. tygodniu rozwoju. Stopnie nasilenia: **spina bifida occulta** (tylko niedomknięcie łuków, rdzeń prawidłowy, znamię/kępka włosów na skórze), **meningocele** (przepuklina opon), **myelomeningocele** (przepuklina opon i rdzenia — najcięższa, deficyt neurologiczny), **rachischisis** (otwarty rdzeń). Profilaktyka: **kwas foliowy** przed i podczas wczesnej ciąży. Klinicznie: AFP w surowicy matki podwyższone w postaciach otwartych.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-26', 'single_choice', true),

-- Q27 | HIST-20 | Oko i ucho | Komórki Müllera siatkówki
('HIST-20-003', 'HIST-20',
 'Który z poniższych opisów najlepiej charakteryzuje ultrastrukturalną organizację komórek Müllera:',
 '[{"id":"a","text":"Ich wypustki ograniczają jedynie warstwę zwojową siatkówki"},{"id":"b","text":"Ich cytoplazma nie kontaktuje się z elementami naczyniowymi"},{"id":"c","text":"Ich wypustki oddają rozgałęzienia otaczające wszystkie typy komórek nerwowych siatkówki"},{"id":"d","text":"Ich wypustki kończą się wyłącznie w nabłonku barwnikowym"},{"id":"e","text":"A, B"}]'::jsonb,
 'c',
 $E$**Komórki Müllera** to główne **komórki glejowe siatkówki** — wydłużone, rozciągające się przez **całą grubość siatkówki nerwowej** (od **błony granicznej zewnętrznej** do **wewnętrznej**, którą tworzą ich stopki przyśrodkowe). Wypustki boczne **otaczają wszystkie typy neuronów siatkówki** (fotoreceptory, dwubiegunowe, zwojowe, amakrynowe, horyzontalne), spełniając funkcje: **podporową, metaboliczną** (recykling neuroprzekaźników, K⁺), **przewodnictwo światła** (działają jak światłowody). Klinicznie: glejoza komórek Müllera w przewlekłych chorobach siatkówki (np. retinopatia cukrzycowa).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-27', 'single_choice', true),

-- Q28 | HIST-13 | Układ odpornościowy | Grasica — tolerancja centralna
('HIST-13-001', 'HIST-13',
 'Główna funkcja grasicy jako narządu limfatycznego to:',
 '[{"id":"a","text":"Produkcja immunoglobulin klasy IgE i IgG"},{"id":"b","text":"Wytwarzanie cytokin prozapalnych przez komórki zrębu"},{"id":"c","text":"Zapewnienie tolerancji centralnej i zapobieganie autoagresji"},{"id":"d","text":"Przekształcanie limfocytów B w komórki pamięci"},{"id":"e","text":"Fagocytoza zakażonych makrofagów i komórek dendrytycznych"}]'::jsonb,
 'c',
 $E$**Grasica** to **centralny narząd limfatyczny** dla limfocytów T. Tymocyty przechodzą **selekcję pozytywną** (w korze, na komórkach nabłonkowych korowych cTEC — zachowują się tylko T rozpoznające własne MHC) i **negatywną** (w rdzeniu, na mTEC eksprymujących **AIRE** — usuwanie autoreaktywnych T). Tak powstaje **tolerancja centralna**. Markery: ciałka Hassala w rdzeniu (charakterystyczne dla grasicy). Klinicznie: mutacje AIRE → **APECED** (autoimmunologiczne endokrynopatie); aplazja grasicy w **zespole DiGeorge (del 22q11)** → ciężki niedobór T.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-28', 'single_choice', true),

-- Q29 | HIST-13 | Układ odpornościowy | Węzeł chłonny — rdzeń
('HIST-13-002', 'HIST-13',
 'Zatoki rdzenne i sznury rdzenne budują:',
 '[{"id":"a","text":"Rdzeń węzła chłonnego"},{"id":"b","text":"Rdzeń grasicy"},{"id":"c","text":"Rdzeń zrazika wątrobowego"},{"id":"d","text":"Rdzeń trzustki"},{"id":"e","text":"Warstwę zwojową kory móżdżku"}]'::jsonb,
 'a',
 $E$**Rdzeń węzła chłonnego** składa się z **sznurów rdzennych** (skupiska limfocytów B, plazmocytów i makrofagów na rusztowaniu z włókien retikulinowych) i **zatok rdzennych** (rozszerzone przestrzenie chłonne między sznurami — zbierają chłonkę i prowadzą do **naczyń wyprowadzających** w **wnęce**). **Grasica** w rdzeniu ma **ciałka Hassala**, **wątroba** ma żyłę środkową, **trzustka** nie ma podziału na korę i rdzeń. Klinicznie: w przewlekłych zakażeniach plazmocyty w sznurach rdzennych namnażają się — **plazmocytoza węzłowa**.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-29', 'single_choice', true),

-- Q30 | HIST-12 | Krew i hemopoeza | Granulopoeza — etapy
('HIST-12-002', 'HIST-12',
 'Mielocyty i metamielocyty występują w szeregu rozwojowym:',
 '[{"id":"a","text":"Granulopoeza"},{"id":"b","text":"Erytropoeza"},{"id":"c","text":"Trombopoeza"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'a',
 $E$**Granulopoeza** w szpiku przebiega przez następujące etapy: **mieloblast → promielocyt → mielocyt → metamielocyt → granulocyt pałeczkowaty → granulocyt segmentowany**. **Mielocyt** to ostatnia komórka **zdolna do podziału** w szeregu, **metamielocyt** (jądro nerkowate) już nie dzieli. Erytropoeza ma własną terminologię (proerytroblast → erytroblast zasadochłonny → polichromatofilny → ortochromatyczny → retikulocyt → erytrocyt). Mnemonik: **"Mielo = ziarnka"**. Klinicznie: pojawienie się mielocytów we krwi obwodowej (**przesunięcie w lewo**) → ciężkie infekcje, sepsa, CML.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-30', 'single_choice', true),

-- Q31 | HIST-14 | Układ pokarmowy | Komórki Ito w wątrobie
('HIST-14-005', 'HIST-14',
 'Komórki Ito w warunkach fizjologicznych magazynują przede wszystkim:',
 '[{"id":"a","text":"Żelazo w formie ferrytyny"},{"id":"b","text":"Witaminę C"},{"id":"c","text":"Witaminę A i inne witaminy rozpuszczalne w tłuszczach"},{"id":"d","text":"Pepsynogen"},{"id":"e","text":"Witaminę B12"}]'::jsonb,
 'c',
 $E$**Komórki Ito (gwiaździste, lipocyty wątrobowe, HSC — hepatic stellate cells)** leżą w **przestrzeni Dissego** między hepatocytami a śródbłonkiem zatok. Zawierają **krople tłuszczowe** z **estrami retinylu** — magazyn **witaminy A** (~80% witaminy A organizmu). Wytwarzają też włókna retikulinowe macierzy przestrzeni Dissego. Klinicznie: w **przewlekłym uszkodzeniu wątroby** (alkohol, HCV) komórki Ito ulegają **aktywacji do miofibroblastów** — produkują kolagen → **włóknienie wątroby/marskość**. To kluczowa komórka w patogenezie marskości.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-31', 'single_choice', true),

-- Q32 | HIST-04 | Tkanka nabłonkowa | Wydzielanie holokrynowe
('HIST-04-001', 'HIST-04',
 'Które z poniższych zdań dotyczy mechanizmu związanego z wydzielaniem typu holokrynowego:',
 '[{"id":"a","text":"Produkt wydzielniczy jest uwalniany przez egzocytozę bez uszkadzania komórki"},{"id":"b","text":"Komórka wydzielnicza uwalnia produkt wraz z fragmentem swojej cytoplazmy"},{"id":"c","text":"Komórki wydzielnicze gromadzą produkt, ulegają degeneracji i całkowicie się rozpadają"},{"id":"d","text":"Produkt wydzielniczy przenika bezpośrednio przez błonę komórkową do krwi"},{"id":"e","text":"Komórki wydzielnicze transportują produkt przez kanaliki międzykomórkowe"}]'::jsonb,
 'c',
 $E$Trzy typy wydzielania zewnątrzkomórkowego: **merokrynowe (ekrynowe)** — egzocytoza, komórka pozostaje nienaruszona (większość gruczołów, ślinianki, trzustka); **apokrynowe** — odpączkowanie wierzchołka komórki z fragmentem cytoplazmy (gruczoł mlekowy podczas laktacji, gruczoły potowe apokrynowe pachowe); **holokrynowe** — komórka **gromadzi produkt, rozpada się i sama staje produktem** (**gruczoły łojowe**, gruczoły tarczkowe Meiboma). Mnemonik: **"holo = whole cell"** (cała komórka). Klinicznie: zablokowanie gruczołów łojowych → zaskórniki → trądzik.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-32', 'single_choice', true),

-- Q33 | HIST-18 | Gruczoły wewnątrzwydzielnicze | Wyspy Langerhansa — komórki beta
('HIST-18-003', 'HIST-18',
 'Komórki beta wysp Langerhansa wydzielają:',
 '[{"id":"a","text":"Glukagon"},{"id":"b","text":"Somatostatyna"},{"id":"c","text":"Polipeptyd trzustkowy"},{"id":"d","text":"Insulina"},{"id":"e","text":"Gastryna"}]'::jsonb,
 'd',
 $E$**Komórki β** stanowią **~70% wysp Langerhansa** (lokalizacja: **centrum wyspy**), produkują **insulinę** i **amylinę (IAPP)**. Pozostałe typy: **α (~20%) → glukagon** (obwód wyspy), **δ (~5–10%) → somatostatyna**, **PP/F → polipeptyd trzustkowy**, **ε → grelina**. Mnemonik: **"BIG α β δ"** — Beta=Insulina, alfa=Glukagon, delta=somatostatyna. Klinicznie: autoimmunologiczne zniszczenie komórek β → **cukrzyca typu 1**; nowotwór z komórek β → **insulinoma** (triada Whipple: hipoglikemia, objawy, ustąpienie po glukozie).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-33', 'single_choice', true),

-- Q34 | HIST-19 | Układ rozrodczy | Gruczoły Cowpera
('HIST-19-005', 'HIST-19',
 'Główna rola wydzieliny gruczołów Cowpera polega na:',
 '[{"id":"a","text":"Neutralizacji kwaśnego pH pochwy dla ułatwienia penetracji plemników"},{"id":"b","text":"Powlekaniu i nawilżeniu cewki moczowej w celu przygotowania jej do przepływu nasienia"},{"id":"c","text":"Aktywacji receptora androgenowego w komórkach Sertolego"},{"id":"d","text":"Działaniu bakteriobójczym chroniącym przed zakażeniami układu moczowego"},{"id":"e","text":"Wytwarzaniu enzymów hydrolitycznych rozpuszczających śluz szyjkowy"}]'::jsonb,
 'b',
 $E$**Gruczoły Cowpera (opuszkowo-cewkowe, bulbouretralne)** to drobne, sparowane gruczoły **cewkowo-pęcherzykowe** w **przeponie moczowo-płciowej**, ujście do **części opuszkowej cewki moczowej**. Wydzielają **śluzowy, alkaliczny preejakulat** przed właściwym wytryskiem — **nawilża i neutralizuje** śladowe ilości moczu w cewce, ułatwiając przepływ plemników. U kobiet ich odpowiednikiem są **gruczoły Bartholina**. Klinicznie: wydzielina może zawierać żywe plemniki (znaczenie dla planowania rodziny).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-34', 'single_choice', true),

-- Q35 | HIST-18 | Gruczoły wewnątrzwydzielnicze | Kora nadnerczy — warstwa kłębkowata
('HIST-18-004', 'HIST-18',
 'Komórki warstwy kłębkowatej kory nadnerczy produkują i wydzielają:',
 '[{"id":"a","text":"Kortyzol"},{"id":"b","text":"Adrenalina"},{"id":"c","text":"Aldosteron"},{"id":"d","text":"Testosteron"},{"id":"e","text":"Noradrenalina"}]'::jsonb,
 'c',
 $E$Kora nadnerczy ma 3 warstwy: **kłębkowata (zona glomerulosa)** → **mineralokortykoidy (aldosteron)**, regulacja przez **RAA i K⁺**; **pasmowata (zona fasciculata)** → **glikokortykoidy (kortyzol)**, regulacja przez **ACTH**; **siatkowata (zona reticularis)** → **androgeny nadnerczowe (DHEA, androstendion)**, regulacja przez ACTH. Mnemonik: **"GFR — Sól, Cukier, Seks"** (Salt, Sugar, Sex z głębi). Rdzeń produkuje **katecholaminy**. Klinicznie: nadmiar aldosteronu → **zespół Conna** (nadciśnienie, hipokaliemia); niedobór → zespół Addisona z hiperkaliemią i hiponatremią.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-35', 'single_choice', true),

-- Q36 | HIST-20 | Oko i ucho | Narząd przedsionkowy — BPPV
('HIST-20-004', 'HIST-20',
 'Pacjent zgłosił zawroty głowy tylko przy gwałtownych ruchach głową. Badania audiometryczne wykazały brak problemów ze słuchem. Która/które z poniższych struktur prawdopodobnie wykazuje/wykazują uszkodzenie:',
 '[{"id":"a","text":"Plamki w woreczku"},{"id":"b","text":"Osklepek w bańce tylnego przewodu półkolistego"},{"id":"c","text":"Otolity w łagiewce"},{"id":"d","text":"Grzebienie bańkowe w przewodzie ślimakowym"},{"id":"e","text":"Komórki włoskowate II typu w przewodach półkolistych"}]'::jsonb,
 'b',
 $E$**Grzebienie bańkowe (cristae ampullares)** w **bańkach przewodów półkolistych** odbierają **przyspieszenia kątowe** (ruchy obrotowe głową) — komórki włoskowate ze stereociliami zatopionymi w **osklepku (cupula)** z masy galaretowatej. **Plamki** w **łagiewce i woreczku** (z **otolitami/statokoniami**) odbierają **przyspieszenia liniowe i grawitację**. **Przewód ślimakowy** zawiera narząd Cortiego, nie grzebieni bańkowych (błąd dystraktora D). Klinicznie: w **BPPV (łagodne położeniowe zawroty głowy)** otolity przemieszczają się do przewodów półkolistych — manewr Epleya.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-36', 'single_choice', true),

-- Q37 | HIST-14 | Układ pokarmowy | Komórki Browicza-Kupffera
('HIST-14-006', 'HIST-14',
 'Jaka jest główna funkcja komórek Browicza-Kupffera w wątrobie:',
 '[{"id":"a","text":"Produkcja żółci"},{"id":"b","text":"Synteza glikogenu"},{"id":"c","text":"Ochrona przed utlenieniem lipidów"},{"id":"d","text":"Fagocytoza i usuwanie starych erytrocytów"},{"id":"e","text":"Magazynowanie jonów wapnia"}]'::jsonb,
 'd',
 $E$**Komórki Browicza-Kupffera** to **makrofagi rezydentne wątroby** — leżą w świetle **zatok wątrobowych**, przylegają do śródbłonka. Pochodzą z **monocytów** (linia szpikowa, układ fagocytów jednojądrzastych). Funkcje: **fagocytoza** zużytych erytrocytów (rozkład hemu → **bilirubina**), bakterii z krwi wrotnej, antygenów; prezentacja antygenów; produkcja cytokin. Mnemonik: **"Kupffer = kupują erytrocyty"**. Klinicznie: aktywacja komórek Kupffera bierze udział w patogenezie alkoholowego stłuszczeniowego zapalenia wątroby i sepsy bakteryjnej.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-37', 'single_choice', true),

-- Q38 | HIST-15 | Układ oddechowy | Pneumocyty typu I
('HIST-15-004', 'HIST-15',
 'Pneumocyty typu I w pęcherzykach płucnych odpowiadają za:',
 '[{"id":"a","text":"Produkcję surfaktantu"},{"id":"b","text":"Fagocytozę cząstek stałych"},{"id":"c","text":"Transport aktywny glukozy"},{"id":"d","text":"Ułatwianie wymiany gazowej"},{"id":"e","text":"Skurcz światła pęcherzyków"}]'::jsonb,
 'd',
 $E$**Pneumocyty typu I (komórki nabłonkowe pęcherzyków)** to płaskie, silnie spłaszczone komórki pokrywające **~95% powierzchni pęcherzyka**, lecz stanowiące **~40% liczby komórek pęcherzykowych**. Ich cienka cytoplazma (~0,2 μm) tworzy razem z **błoną podstawną** i **śródbłonkiem włośniczek** **barierę powietrze–krew (blood-air barrier)** — minimalizuje dystans dyfuzji **O₂ i CO₂**. **Surfaktant** produkują pneumocyty typu II. Pneumocyty I nie dzielą się — uzupełniane przez pneumocyty II. Klinicznie: uszkodzenie bariery w **ARDS** → obrzęk pęcherzyków → niewydolność oddechowa.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-38', 'single_choice', true),

-- Q39 | HIST-14 | Układ pokarmowy | Funkcja hepatocytów
('HIST-14-007', 'HIST-14',
 'Hepatocyty uczestniczą w:',
 '[{"id":"a","text":"Skurczu pęcherzyka żółciowego"},{"id":"b","text":"Syntezie przeciwciał"},{"id":"c","text":"Detoksykacji i metabolizmie substancji"},{"id":"d","text":"Fagocytozie drobnoustrojów"},{"id":"e","text":"Produkcji kolagenu typu I"}]'::jsonb,
 'c',
 $E$**Hepatocyty** to ~80% masy wątroby, polarne komórki sześcienno-wielokątne z licznymi mitochondriami, dobrze rozwiniętą **siateczką śródplazmatyczną gładką (SER)** i **szorstką (RER)**, peroksysomami i glikogenem. Funkcje: **detoksykacja** (cytochromy P450 fazy I, glukuronidacja, sulfatacja fazy II), **synteza białek osocza** (albumina, czynniki krzepnięcia z wyj. VIII, białka ostrej fazy), **metabolizm** węglowodanów (glukoneogeneza, glikoliza), **lipidów** (synteza VLDL, ketogeneza), **produkcja żółci**. Klinicznie: niewydolność hepatocytów → hipoalbuminemia, koagulopatia, hiperbilirubinemia.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-39', 'single_choice', true),

-- Q40 | HIST-19 | Układ rozrodczy | Owulacja — sekwencja zdarzeń
('HIST-19-006', 'HIST-19',
 'Wskaż prawidłową sekwencję zdarzeń zachodzących w dojrzałym pęcherzyku jajnikowym tuż przed owulacją:',
 '[{"id":"a","text":"Zwiększenie stężenia LH → niedotlenienie osłonki białawej → plamka jasna → zakończenie mejozy II"},{"id":"b","text":"Zahamowanie przepływu krwi i powstanie plamki jasnej → zakończenie mejozy I → rozpoczęcie mejozy II → owulacja"},{"id":"c","text":"Pojawienie się plamki jasnej → pęknięcie błony podstawnej → zakończenie mejozy II → uwolnienie oocytu"},{"id":"d","text":"Rozrost warstwy ziarnistej → apoptoza komórek letalnych → wzrost stężenia FSH → owulacja"},{"id":"e","text":"Tworzenie ciałka żółtego → zahamowanie mejozy II → pęknięcie pęcherzyka → uwolnienie oocytu"}]'::jsonb,
 'b',
 $E$**Pik LH** (24–36 h przed owulacją) wywołuje sekwencję: lokalne **zahamowanie przepływu w naczyniach osłonki** → niedokrwienie ściany pęcherzyka → **plamka jasna (stigma)** widoczna na powierzchni jajnika; równolegle **oocyt I rzędu wznawia mejozę I**, kończy ją (tworzy się oocyt II rzędu + I ciałko kierunkowe) i **wchodzi w mejozę II, zatrzymując się w metafazie II**. Pęknięcie pęcherzyka → **owulacja**. Mejoza II kończy się dopiero po **zapłodnieniu**. Klinicznie: ból owulacyjny (Mittelschmerz) towarzyszy pęknięciu pęcherzyka.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-40', 'single_choice', true),

-- Q41 | HIST-16 | Skóra | Melanocyty — synteza melaniny
('HIST-16-002', 'HIST-16',
 'Które komórki naskórka są odpowiedzialne za syntezę melaniny:',
 '[{"id":"a","text":"Keratynocyty"},{"id":"b","text":"Komórki Langerhansa"},{"id":"c","text":"Melanocyty"},{"id":"d","text":"Komórki Merkla"},{"id":"e","text":"Fibroblasty"}]'::jsonb,
 'c',
 $E$**Melanocyty** pochodzą z **grzebienia nerwowego**, leżą w **warstwie podstawnej naskórka**. Produkują **melaninę** w specjalnych organellach — **melanosomach** (z **tyrozyny** poprzez DOPA, kluczowy enzym **tyrozynaza**). Melanosomy przekazywane są keratynocytom przez **cytokrynia** — wypustki dendrytyczne melanocytu wnikają do keratynocytów. Stosunek melanocyt:keratynocyt w warstwie podstawnej to **~1:5–10**. Różnice rasowe wynikają z aktywności melanocytów, nie z ich liczby. Klinicznie: **bielactwo (vitiligo)** — autoimmunologiczne zniszczenie melanocytów; **czerniak (melanoma)** — złośliwy nowotwór.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-41', 'single_choice', true),

-- Q42 | HIST-16 | Skóra | Warstwa brodawkowata skóry właściwej
('HIST-16-003', 'HIST-16',
 'Brodawki skórne i sploty naczyniowe powierzchowne znajdują się w:',
 '[{"id":"a","text":"Naskórku"},{"id":"b","text":"Warstwie siateczkowej skóry właściwej"},{"id":"c","text":"Warstwie kolczystej skóry właściwej"},{"id":"d","text":"Warstwie brodawkowej skóry właściwej"},{"id":"e","text":"Tkance podskórnej"}]'::jsonb,
 'd',
 $E$**Warstwa brodawkowata (pars papillaris)** skóry właściwej zbudowana jest z **tkanki łącznej luźnej** i wpukla się do naskórka w postaci **brodawek skórnych**. Zawiera **podbrodawkowaty splot naczyniowy** (odżywia naskórek przez dyfuzję), **ciałka dotykowe Meissnera** (mechanoreceptory w opuszkach palców, wargach), **wolne zakończenia nerwowe**. Pod nią leży **warstwa siateczkowata** z tkanki łącznej zbitej nieregularnej. Klinicznie: linie papilarne wynikają z układu brodawek — niepowtarzalne (daktyloskopia).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-42', 'single_choice', true),

-- Q43 | HIST-07 | Chrząstka | Chrząstka sprężysta — lokalizacja
('HIST-07-002', 'HIST-07',
 'Chrząstka sprężysta buduje:',
 '[{"id":"a","text":"Krążek międzykręgowy"},{"id":"b","text":"Małżowinę uszną"},{"id":"c","text":"Nasadę kości długiej"},{"id":"d","text":"Przegrodę nosa"},{"id":"e","text":"Pierścień tchawiczy"}]'::jsonb,
 'b',
 $E$**Chrząstka sprężysta** zawiera oprócz kolagenu typu II liczne **włókna sprężyste (elastyczne)** widoczne w barwieniu **orceiną** — tworzą gęstą sieć między chondrocytami. Lokalizacja: **małżowina uszna**, **nagłośnia**, **trąbka słuchowa**, **chrząstki nalewkowate** i **klinowate krtani**. Mnemonik: **"słuch i głos — sprężyste"**. Krążek międzykręgowy → **chrząstka włóknista**; nasada kości długiej (chrząstka stawowa), przegroda nosa, tchawica → **chrząstka szklista**. Klinicznie: małżowina uszna nie regeneruje chrząstki po urazie → zniekształcenie (ucho kalafiorowate u zapaśników).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-43', 'single_choice', true),

-- Q44 | HIST-16 | Skóra | Komórki jasne gruczołów potowych
('HIST-16-004', 'HIST-16',
 'Komórki jasne w części wydzielniczej gruczołów potowych:',
 '[{"id":"a","text":"Inaczej nazywane są komórkami Kulczyckiego"},{"id":"b","text":"Biorą udział w reabsorpcji elektrolitów"},{"id":"c","text":"Wydzielają elektrolity i wodę"},{"id":"d","text":"A, B"},{"id":"e","text":"A, C"}]'::jsonb,
 'c',
 $E$Część wydzielnicza **gruczołu potowego ekrynowego** zawiera **trzy typy komórek**: **jasne (clear cells)** — bogate w **mitochondria** i **kanaliki międzykomórkowe**, wydzielają **wodę i elektrolity** (płyn izotoniczny pierwotny); **ciemne (dark cells)** — z ziarnistościami **mucyny i glikoprotein**; **mioepitelialne** — kurczliwe, otaczają część wydzielniczą. Reabsorpcja Na⁺ zachodzi w **przewodzie wyprowadzającym** (nie w części wydzielniczej). **Komórki Kulczyckiego** to neuroendokrynne DNES przewodu pokarmowego — bez związku ze skórą. Klinicznie: w **mukowiscydozie** defekt CFTR w przewodach potowych → wysoki Na⁺ w pocie (test potowy).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-44', 'single_choice', true),

-- Q45 | HIST-07 | Chrząstka | Chrząstka szklista u dorosłego
('HIST-07-003', 'HIST-07',
 'Chrząstka szklista u dorosłego człowieka występuje głównie:',
 '[{"id":"a","text":"W oponie twardej mózgu"},{"id":"b","text":"W spojeniu łonowym"},{"id":"c","text":"Na powierzchniach stawowych kości"},{"id":"d","text":"W małżowinie usznej"},{"id":"e","text":"W ścięgnach"}]'::jsonb,
 'c',
 $E$**Chrząstka szklista** (najczęstszy typ) zawiera **kolagen typu II**, **agrekan** (proteoglikan), brak włókien elastycznych. U dorosłego występuje: na **powierzchniach stawowych kości** (chrząstka stawowa — bez ochrzęstnej, odżywianie z mazi stawowej), w **chrząstkach żebrowych**, **tchawicy i oskrzelach**, **przegrodzie nosa**, **krtani** (większość chrząstek), **chrząstce nasadowej** (do zakończenia wzrostu). Spojenie łonowe i krążek międzykręgowy → **chrząstka włóknista**; małżowina → **sprężysta**. Klinicznie: chrząstka stawowa ma **niską zdolność regeneracji** (awaskularna) → choroba zwyrodnieniowa stawów.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-45', 'single_choice', true),

-- Q46 | HIST-17 | Układ moczowy | GBM — ładunek elektryczny
('HIST-17-002', 'HIST-17',
 'Który z poniższych składników błony podstawnej kłębuszka odpowiada za jej ujemny ładunek i ograniczenie filtracji anionów organicznych:',
 '[{"id":"a","text":"Integryny podocytów"},{"id":"b","text":"Kolagen typu I"},{"id":"c","text":"Polianionowe glikozaminoglikany"},{"id":"d","text":"Fibronektyna"},{"id":"e","text":"Mikrotubule wypustek podocytów"}]'::jsonb,
 'c',
 $E$**Bariera filtracyjna kłębuszka** ma trzy elementy: **śródbłonek okienkowy** (fenestracje), **GBM (błona podstawna kłębuszka)** i **szczeliny filtracyjne między stopkami podocytów** (z **nefryną** i **podocyną**). GBM zbudowana z **kolagenu typu IV**, **lamininy** i **proteoglikanów heparanosiarczanowych** (m.in. **agrin, perlekan**) — to **polianionowe GAG** dają **ujemny ładunek** i odpychają anionowe białka osocza (np. albuminę). Klinicznie: w **chorobie zmian minimalnych (MCD)** utrata ładunku → masywna albuminuria selektywna; przeciwciała anty-GBM → zespół Goodpasture.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-46', 'single_choice', true),

-- Q47 | HIST-09 | Tkanka nerwowa | Mikroglej — funkcja immunologiczna
('HIST-09-003', 'HIST-09',
 'Która właściwość odróżnia mikroglej od innych komórek glejowych OUN:',
 '[{"id":"a","text":"Obecność dużych, kulistych jąder"},{"id":"b","text":"Brak zdolności do migracji"},{"id":"c","text":"Zdolność do fagocytozy i odpowiedzi immunologicznej"},{"id":"d","text":"Udział w tworzeniu bariery krew-mózg"},{"id":"e","text":"Powstawanie z ependymocytów"}]'::jsonb,
 'c',
 $E$**Mikroglej** to **makrofagi rezydentne OUN** — w odróżnieniu od pozostałych komórek glejowych (astrocyty, oligodendrocyty, ependymocyty), które pochodzą z **neuroektodermy**, mikroglej pochodzi z **mezodermy/woreczka żółtkowego** (komórek prekursorowych monocytów). Funkcje: **fagocytoza** (debris, neuronów apoptotycznych, drobnoustrojów), prezentacja antygenów (MHC II), produkcja cytokin. W spoczynku rozgałęziona morfologia, po aktywacji ulega ameboidalizacji. Klinicznie: aktywacja mikrogleju w **chorobie Alzheimera, SM, HIV-encefalopatii**; mikroglej jest celem terapii neurozapalnych.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-47', 'single_choice', true),

-- Q48 | HIST-06 | Tkanka tłuszczowa | Adipocyty żółte — morfologia
('HIST-06-002', 'HIST-06',
 'Adipocyty w tkance tłuszczowej żółtej charakteryzują się:',
 '[{"id":"a","text":"Jądro komórkowe w centrum komórki"},{"id":"b","text":"Brak mitochondriów"},{"id":"c","text":"Obecność licznych kropel tłuszczu"},{"id":"d","text":"Jądro obwodowo ułożone i pojedyncza kropla tłuszczu"},{"id":"e","text":"Cytoplazma wypełniona ziarnistościami lipofuscyny"}]'::jsonb,
 'd',
 $E$**Adipocyty żółte (białe, unilokularne)** zawierają **jedną wielką kroplę lipidową**, która spycha **jądro i wąską obwódkę cytoplazmy** ku obwodowi komórki — obraz "pierścienia z sygnetem". Średnica 50–150 μm. W rutynowych preparatach (HE) krople są wypłukane → komórki "puste". Funkcja: **magazyn energii** (TAG), izolacja termiczna, wydzielanie **adipokin** (leptyna, adiponektyna). **Adipocyty brunatne** są **multilokularne** (wiele drobnych kropel) i mają **liczne mitochondria**. Klinicznie: w otyłości adipocyty ulegają hiperplazji i hipertrofii; sekrecja prozapalna → insulinooporność.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-48', 'single_choice', true),

-- Q49 | HIST-06 | Tkanka tłuszczowa | BAT — występowanie
('HIST-06-003', 'HIST-06',
 'U której grupy jest największe nagromadzenie tkanki tłuszczowej brunatnej:',
 '[{"id":"a","text":"Dorośli sportowcy"},{"id":"b","text":"Noworodki i niemowlęta"},{"id":"c","text":"Kobiety w ciąży"},{"id":"d","text":"Osoby starsze z nadwagą"},{"id":"e","text":"Dzieci w wieku szkolnym"}]'::jsonb,
 'b',
 $E$**Tkanka tłuszczowa brunatna (BAT)** jest najliczniejsza u **noworodków i niemowląt** — stanowi ~5% masy ciała. Lokalizacja: **międzyłopatkowo**, **okołonerkowo**, wokół **dużych naczyń szyi i śródpiersia**, w pachach. Główna funkcja: **termogeneza bezdrżeniowa** przez **UCP1 (termogeninę)** — rozproszenie energii w postaci ciepła (noworodek nie ma jeszcze efektywnego drżenia mięśniowego). Z wiekiem zanika, ale aktywne ogniska wykrywano u dorosłych w PET (okolica nadobojczykowa, przykręgosłupowa), szczególnie u osób szczupłych. Klinicznie: BAT jest obiektem badań nad terapią otyłości.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-49', 'single_choice', true),

-- Q50 | HIST-09 | Tkanka nerwowa | Opona twarda — budowa warstwowa
('HIST-09-004', 'HIST-09',
 'Które zdanie najlepiej opisuje budowę warstwową opony twardej mózgowia:',
 '[{"id":"a","text":"Składa się z jednej warstwy tkanki łącznej zbitej regularnej"},{"id":"b","text":"Zawiera okostną czaszki i warstwę pajęczą"},{"id":"c","text":"Składa się z warstwy okostnowej i warstwy oponowej"},{"id":"d","text":"Nie łączy się z żadną inną strukturą czaszki"},{"id":"e","text":"Zawiera przestrzenie naczyniowe w swojej wewnętrznej części"}]'::jsonb,
 'c',
 $E$**Opona twarda mózgowia (dura mater encephali)** ma **dwie blaszki**: **warstwę okostnową (zewnętrzną)** — pełni funkcję **okostnej kości czaszki** od strony wewnętrznej (przylega ściśle, brak przestrzeni nadtwardówkowej w czaszce w przeciwieństwie do kanału kręgowego); **warstwę oponową (wewnętrzną)** — przylega do **pajęczynówki**. Między blaszkami biegną **zatoki żylne opony twardej** (sinus durae matris). W miejscach rozdzielenia blaszek tworzą się sierp mózgu, namiot móżdżku. Klinicznie: krwiak nadtwardówkowy (np. po pęknięciu t. oponowej środkowej) odrywa warstwę okostnową od kości.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-50', 'single_choice', true),

-- Q51 | HIST-14 | Układ pokarmowy | Powierzchnia chłonna jelita cienkiego
('HIST-14-008', 'HIST-14',
 'Powierzchnię chłonną jelita cienkiego zwiększają:',
 '[{"id":"a","text":"Komórki kubkowe"},{"id":"b","text":"Komórki okładzinowe"},{"id":"c","text":"Fałdy okrężne oraz kosmki"},{"id":"d","text":"Krypty jelitowe"},{"id":"e","text":"Gruczoły Brunnera"}]'::jsonb,
 'c',
 $E$Powierzchnia chłonna jelita cienkiego (~200 m²) zwiększana jest **trzystopniowo**: **fałdy okrężne (plicae circulares Kerckringi)** — makroskopowe, ×3; **kosmki (villi intestinales)** — wypukliny błony śluzowej, ×10; **mikrokosmki rąbka szczoteczkowego enterocytów** — ×20. Łącznie zwiększenie **~600-krotne** w porównaniu do walca. **Komórki kubkowe** wydzielają śluz (nie chłonny), **okładzinowe** są w żołądku (HCl), **krypty Lieberkühna** to gruczoły regenerujące nabłonek (nie zwiększają powierzchni czynnej). Klinicznie: zanik kosmków → zespół złego wchłaniania (celiakia, choroba Whipple).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-51', 'single_choice', true),

-- Q52 | HIST-17 | Układ moczowy | Fenestracje śródbłonka kłębuszka
('HIST-17-003', 'HIST-17',
 'Jakie byłyby skutki zablokowania porów w komórkach śródbłonka naczyń włosowatych kłębuszka nerkowego:',
 '[{"id":"a","text":"Białka mogłyby swobodnie przechodzić do moczu"},{"id":"b","text":"Komórki krwi nie mogłyby być zatrzymywane i trafiłyby do filtratu"},{"id":"c","text":"Zmniejszyłaby się ilość osocza przesączonego do przestrzeni moczowej"},{"id":"d","text":"Zwiększyłaby się przepuszczalność dla anionów"},{"id":"e","text":"A, B"}]'::jsonb,
 'c',
 $E$**Śródbłonek włośniczek kłębuszka** jest **okienkowy bez błony zamykającej** — fenestracje o średnicy ~70–100 nm zapewniają **wysoką przepuszczalność dla osocza** (woda, jony, drobne cząsteczki) przy zatrzymaniu **elementów morfotycznych krwi**. Pory są **za duże** do filtracji selektywnej białek — selektywność rozmiarową zapewnia GBM i szczeliny filtracyjne podocytów. Zablokowanie porów → drastyczne **obniżenie GFR** (przesączania kłębuszkowego) → oliguria, retencja toksyn. Klinicznie: utrata fenestracji w **kłębuszkowym zapaleniu nerek**, **mikroangiopatii cukrzycowej** → spadek GFR.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-52', 'single_choice', true),

-- Q53 | HIST-08 | Kości | I łuk gardłowy — pochodne
('HIST-08-001', 'HIST-08',
 'Który zestaw struktur powstaje z 1 łuku gardłowego (żuchwowego):',
 '[{"id":"a","text":"Kość gnykowa, chrząstka nalewkowata, szczęka"},{"id":"b","text":"Szczęka, kość jarzmowa, łuska kości skroniowej"},{"id":"c","text":"Szczęka, strzemiączko, mięsień strzemiączkowy"},{"id":"d","text":"Wyrostek sutkowaty, kość potyliczna, szczęka"},{"id":"e","text":"Kość jarzmowa, chrząstka pierścieniowata, nagłośnia"}]'::jsonb,
 'b',
 $E$**I łuk gardłowy (żuchwowy, chrząstka Meckela)** daje początek: **szczęce, żuchwie, kości jarzmowej, części łuski kości skroniowej, młoteczkowi, kowadełku**, więzadłom (sphenomandibular, anterior malleolar), mięśniom **żucia** (m. żwacz, skroniowy, skrzydłowe), m. napinaczowi błony bębenkowej, m. napinaczowi podniebienia, m. żuchwowo-gnykowemu i brzuścowi przedniemu dwubrzuścowego. Unerwienie: **n. trójdzielny V**. **Strzemiączko** to II łuk; **chrząstki krtani** to IV i VI. Klinicznie: zaburzenia rozwoju I łuku → zespoły Treacher-Collinsa, Pierre-Robina.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-53', 'single_choice', true),

-- Q54 | HIST-18 | Gruczoły wewnątrzwydzielnicze | Przytarczyce — zmiany z wiekiem
('HIST-18-005', 'HIST-18',
 'Które z poniższych twierdzeń najlepiej wyjaśnia, dlaczego u osób starszych może dojść do zaburzenia gospodarki wapniowej mimo obecności PTH:',
 '[{"id":"a","text":"Z wiekiem komórki główne przekształcają się w aktywne komórki oksyfilne produkujące nadmiar PTH"},{"id":"b","text":"U osób starszych większość komórek głównych zostaje zastąpiona adipocytami, co zmniejsza produkcję PTH"},{"id":"c","text":"Mitochondria komórek oksyfilnych ulegają hiperaktywacji i nasilają wydzielanie wapnia"},{"id":"d","text":"PTH traci zdolność do wpływania na nerki u osób starszych z powodu atrofii cewek nerkowych"},{"id":"e","text":"U osób starszych rośnie liczba komórek C tarczycy, co kompensuje nadmiar PTH"}]'::jsonb,
 'b',
 $E$**Przytarczyce** zawierają dwa typy komórek: **komórki główne** (chief cells) — drobne, jasne, produkują **PTH**; **komórki oksyfilne (kwasochłonne)** — duże, intensywnie eozynofilne, bogate w mitochondria, pojawiają się **po okresie dojrzewania**, funkcja nieznana (prawdopodobnie wyczerpane komórki główne). **Z wiekiem** w miąższu przytarczyc narasta odsetek **tkanki tłuszczowej** (do ~50% u osób starszych) — zmniejsza się masa funkcjonalna komórek głównych. Klinicznie: u osób starszych częsta **hipokalcemia** względna; może też wystąpić wtórna nadczynność (np. z niedoboru witaminy D).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-54', 'single_choice', true),

-- Q55 | HIST-20 | Oko i ucho | Komórki włoskowate typu I — unerwienie
('HIST-20-005', 'HIST-20',
 'Które z poniższych zdań wskazuje na unikalną cechę komórek włoskowatych typu I w odniesieniu do ich unerwienia i morfologii:',
 '[{"id":"a","text":"Są wydłużone, cylindryczne i kontaktują się głównie z zakończeniami włókien aferentnych typu bouton"},{"id":"b","text":"Otoczone są końcowym kielichem aferentnego zakończenia nerwowego"},{"id":"c","text":"Występują wyłącznie w rejonie plamki woreczka i są pobudzane przez drgania o wysokiej częstotliwości"},{"id":"d","text":"W przeciwieństwie do komórek typu II, posiadają rzęski pierwotne i odgrywają zasadniczą rolę w transdukcji słuchowej w ślimaku"},{"id":"e","text":"Znajdują się w warstwie podstawnej blaszki przedsionkowej i uczestniczą w odbiorze bodźców akustycznych o niskim natężeniu"}]'::jsonb,
 'b',
 $E$W narządzie przedsionkowym (plamki, grzebienie bańkowe) występują dwa typy komórek włoskowatych: **typ I** — gruszkowate (amforowate), **otoczone kielichowatym (calyx) zakończeniem aferentnym** pojedynczego włókna; **typ II** — cylindryczne, kontaktują się z **wieloma zakończeniami typu bouton** (guzkowymi). Komórki typu I dominują w **strefach centralnych** plamek i grzebieni (szczyt grzebienia, striola), reagują szybciej i są ważne dla wykrywania szybkich ruchów. Występują tylko w narządzie **przedsionkowym** (nie w narządzie Cortiego). Klinicznie: ototoksyczne aminoglikozydy preferencyjnie niszczą komórki włoskowate typu I → trwałe zaburzenia równowagi.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-55', 'single_choice', true),

-- Q56 | HIST-14 | Układ pokarmowy | Komórki M — kępki Peyera
('HIST-14-009', 'HIST-14',
 'Komórki M związane są z:',
 '[{"id":"a","text":"Wydzielaniem śluzu"},{"id":"b","text":"Prezentacją antygenów w obrębie kępek Peyera"},{"id":"c","text":"Syntezą melatoniny"},{"id":"d","text":"Transportem witaminy B12"},{"id":"e","text":"Syntezą hormonów trzustkowych"}]'::jsonb,
 'b',
 $E$**Komórki M (microfold cells)** to wyspecjalizowane enterocyty leżące w **nabłonku pokrywającym kępki Peyera (FAE — follicle-associated epithelium)** w jelicie krętym. Cechy morfologiczne: **brak rąbka szczoteczkowego**, **fałdki (microfolds)** zamiast mikrokosmków, **kieszonka podstawno-boczna** zawierająca limfocyty B i T, makrofagi, komórki dendrytyczne. Funkcja: **transcytoza antygenów** (bakterii, wirusów, cząstek) z światła jelita do leżących pod spodem komórek immunokompetentnych — inicjacja odpowiedzi IgA. Klinicznie: brama wejścia dla *Salmonella typhi*, *Yersinia*, prionów.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-56', 'single_choice', true),

-- Q57 | HIST-19 | Układ rozrodczy | Endometrium vs nabłonek jajowodu
('HIST-19-007', 'HIST-19',
 'Odrębność funkcjonalną endometrium w stosunku do analogicznej warstwy jajowodu najlepiej określa zdanie:',
 '[{"id":"a","text":"Obecność licznych naczyń zatokowych i włókien retikulinowych w warstwie podstawnej"},{"id":"b","text":"Obecność nabłonka wielorzędowego urzęsionego i podścieliska z fibroblastów"},{"id":"c","text":"Grubość i architektura błony śluzowej zależna od cyklicznej modulacji hormonalnej"},{"id":"d","text":"Obecność wielowarstwowego nabłonka płaskiego z receptorem progesteronowym"},{"id":"e","text":"Brak ciągłości z mezotelium i podścieliskiem mięśniowym jajowodu"}]'::jsonb,
 'c',
 $E$Kluczowa różnica funkcjonalna: **endometrium podlega cyklicznym zmianom** (faza złuszczania → proliferacyjna → wydzielnicza → niedokrwienna) napędzanym **estrogenem i progesteronem** — warstwa czynnościowa narasta i jest złuszczana co miesiąc. **Nabłonek jajowodu** (jednowarstwowy walcowaty z komórkami **migawkowymi** i **kołeczkowymi/wstawkowymi**) wykazuje **subtelne zmiany cykliczne** (długość migawek, wysokość komórek), ale **nie jest złuszczany** i podścielisko nie ulega decydualizacji. Endometrium: nabłonek jednowarstwowy walcowaty (nie wielorzędowy ani płaski). Klinicznie: ektopowe endometrium w jajowodzie/jamie brzusznej → **endometrioza** — krwawi cyklicznie.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-57', 'single_choice', true),

-- Q58 | HIST-11 | Układ krążenia | Embriologia — fałdowanie zarodka i serce
('HIST-11-003', 'HIST-11',
 'W wyniku formowania się fałdu głowowego cewa wsierdziowa i jama osierdzia przemieszczają się:',
 '[{"id":"a","text":"Na stronę grzbietową zarodka"},{"id":"b","text":"Do światła jelita przedniego"},{"id":"c","text":"Brzusznie względem błony ustno-gardłowej"},{"id":"d","text":"Ku stronie grzbietowej, za strunę grzbietową i błoną ustno-gardłową"},{"id":"e","text":"Doogonowo względem neuroektodermy"}]'::jsonb,
 'c',
 $E$W ~3. tygodniu rozwoju pierwotnie **cewa sercowa** i **jama osierdzia** leżą **przed** (głowowo od) **błony ustno-gardłowej**, w **polu sercotwórczym (cardiogenic area)**. Podczas **fałdowania głowowego** zarodek wydłuża się głowowo nad obszarem sercowym → cewa sercowa i osierdzie zostają "obrócone" pod zarodek i przesunięte **brzusznie i doogonowo względem błony ustno-gardłowej**. W rezultacie serce znajduje się **brzusznie od jelita przedniego** i **doogonowo od jamy ustnej**. Klinicznie: zaburzenia fałdowania → ektopia serca (cor ectopia) lub przepuklina pępkowa serca.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-58', 'single_choice', true),

-- Q59 | HIST-19 | Układ rozrodczy | Ujście wewnętrzne kanału szyjki macicy
('HIST-19-008', 'HIST-19',
 'Wskaż zdanie, które w sposób precyzyjny oddaje anatomiczno-funkcjonalne znaczenie ujścia wewnętrznego kanału szyjki macicy w odniesieniu do struktury całego narządu:',
 '[{"id":"a","text":"Ujście wewnętrzne otwiera się do pochwy i jest kontrolowane przez okrężne pasma mięśni szkieletowych"},{"id":"b","text":"Ujście wewnętrzne umożliwia przejście nasienia do jamy otrzewnej przez kanał szyjki"},{"id":"c","text":"Ujście wewnętrzne oddziela cieśń macicy od warstwy podstawnej endometrium"},{"id":"d","text":"Ujście wewnętrzne łączy kanał szyjki z jamą macicy i stanowi przejście między dwoma typami nabłonka"},{"id":"e","text":"Ujście wewnętrzne to przejście perimetrium w błonę śluzową pochwy"}]'::jsonb,
 'd',
 $E$**Ujście wewnętrzne (ostium internum)** to górne otwarcie **kanału szyjki macicy** do **jamy macicy** (ujście zewnętrzne = otwarcie do pochwy). Histologicznie w tej okolicy zachodzi przejście między **nabłonkiem endometrium** (jednowarstwowy walcowaty śluzowy) a **nabłonkiem kanału szyjki** (jednowarstwowy walcowaty śluzowy z gruczołami). Strategiczna **strefa transformacji** (squamocolumnar junction, SCJ) znajduje się jednak na poziomie **ujścia zewnętrznego** — tam nabłonek walcowaty endocerwiksu styka się z **wielowarstwowym płaskim** ektocerwiksu/pochwy. Klinicznie: SCJ to miejsce powstawania **raka szyjki** (HPV) — cel cytologii (Pap test).$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-59', 'single_choice', true),

-- Q60 | HIST-14 | Układ pokarmowy | Trzustka egzokrynna vs ślinianka przyuszna
('HIST-14-010', 'HIST-14',
 'W porównaniu do ślinianki przyusznej, w trzustce stwierdzimy:',
 '[{"id":"a","text":"Obecność pęcherzyków surowiczych"},{"id":"b","text":"Brak przewodów prążkowanych"},{"id":"c","text":"Obecność komórek mioepitelialnych"},{"id":"d","text":"Zrąb zbudowany z tkanki łącznej"},{"id":"e","text":"Obecność przewodów międzyzrazikowych"}]'::jsonb,
 'b',
 $E$Trzustka egzokrynna i ślinianka przyuszna mają wiele wspólnego — obie są **gruczołami pęcherzykowymi czysto surowiczymi**, z **przewodami międzyzrazikowymi** i zrębem łącznotkankowym. **Różnice**: w trzustce **nie ma przewodów prążkowanych** (brak reabsorpcji elektrolitów) — występują za to **komórki centroacinarne** (jasne, wpuklone w światło pęcherzyka, początek przewodów wstawkowych) — to **patognomoniczna cecha trzustki**. W trzustce **brak komórek mioepitelialnych** (są w śliniankach). Trzustka ma też **wyspy Langerhansa** (część endokrynna). Klinicznie: komórki centroacinarne są podejrzewane o bycie komórką macierzystą trzustki — istotne w nowotworach.$E$,
 'LDEK 2025 sesja 1', 'HISLEK-e2025-1-60', 'single_choice', true)

ON CONFLICT (id) DO UPDATE SET
  text         = EXCLUDED.text,
  options      = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation  = EXCLUDED.explanation,
  source_exam  = EXCLUDED.source_exam,
  source_code  = EXCLUDED.source_code;

-- ============================================================
-- KROK 2: Aktualizacja question_count w tematach
-- (uruchom OSOBNO po wklejeniu pytań powyżej)
-- ============================================================

UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = 'HIST-04' AND is_active = true) WHERE id = 'HIST-04';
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
-- WERYFIKACJA (opcjonalnie, po wklejeniu)
-- ============================================================

-- SELECT topic_id, COUNT(*) as n FROM questions
-- WHERE id LIKE 'HIST-%' AND is_active = true
-- GROUP BY topic_id ORDER BY topic_id;
