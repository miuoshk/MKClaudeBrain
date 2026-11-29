-- ============================================================
-- BATCH: e_mju_zal_2022 (A — pytania 1-25 ze źródła)
-- IDs:   mju-zal-051 … mju-zal-075
-- Topic: MJU-ZAL (Zaliczenie całościowe) — JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Źródło: Egzamin MJU 2022 (pytania 1-25)
--
-- UWAGI WALIDATORSKIE:
--   * mju-zal-053 (źr. Q3): opcja E zawiera "VIII" którego brak w stemie
--     (I-VII). Zostawiona zgodnie ze źródłem — i tak jest błędną odpowiedzią,
--     absurd w dystraktorze sam się zniechęca.
--   * mju-zal-084 (UWAGA: nie w tym batchu, w batchu B / Q34 źródła): pytanie
--     w źródle ma adnotację "ponoć anulowane" + podświetlone B i C w kluczu.
--   * Drobne korekty literówek źródłowych (np. "ziarniniakami" → "ziarniakami"
--     w Q18 źródła) wykonane po cichu.
-- ============================================================

-- Sprawdzenie ostatniego ID (powinno zwrócić mju-zal-050 z poprzedniego batcha):
-- SELECT id FROM public.questions
--  WHERE topic_id = 'MJU-ZAL'
--  ORDER BY id DESC
--  LIMIT 1;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   batch_label)
VALUES

-- ── Q1: Bezwzględnie beztlenowy ziarniak Gram(+) ───────────────────────
('mju-zal-051', 'MJU-ZAL',
 'Bezwzględnie beztlenowym ziarenkowcem Gram-dodatnim jest:',
 '[
   {"id":"a","text":"Veillonella parvula"},
   {"id":"b","text":"Streptococcus vestibularis"},
   {"id":"c","text":"Peptostreptococcus anaerobius"},
   {"id":"d","text":"Actinomyces israelii"},
   {"id":"e","text":"Rothia mucilaginosa"}
 ]'::jsonb,
 'c',
 'Trzy cechy w pytaniu: **(1) ziarniak (coccus)**, **(2) Gram-dodatni**, **(3) bezwzględny beztlenowiec**. Tylko ***Peptostreptococcus anaerobius*** spełnia całą trójkę — Gram(+) ziarniak, *strict anaerobe*, klasyczny patogen ropni zębopochodnych i okołowierzchołkowych. *Veillonella parvula* (A) — ziarniak beztlenowy, ale **Gram-UJEMNY** (Q19/Q20 z 2023). *S. vestibularis* (B) — Gram(+) ziarniak, ale **fakultatywny** tlenowiec (jak wszystkie *Streptococcus*). *A. israelii* (D) — Gram(+) beztlenowiec, ale **pałeczka nitkowata**, nie ziarniak. *Rothia mucilaginosa* (E) — Gram(+) ziarniak, ale fakultatywny tlenowiec. Klucz: każda inna opcja chybia *jednym* niuansem — klasyczna pułapka pary cech.',
 'e_mju_zal_2022'),

-- ── Q2: Actinomyces israelii — wszystkie cechy ─────────────────────────
('mju-zal-052', 'MJU-ZAL',
 'Zaznacz twierdzenie prawdziwe dotyczące Actinomyces israelii:',
 '[
   {"id":"a","text":"bakteria bezwzględnie beztlenowa"},
   {"id":"b","text":"na agarze z dodatkiem glukozy i krwi tworzą kremowobiałe kolonie przypominające powierzchnię zęba trzonowego"},
   {"id":"c","text":"czynnik etiologiczny promienicy z najczęstszą postacią szyjno-twarzową"},
   {"id":"d","text":"w zakażeniu mieszanym izolowana jest wraz z Aggregatibacter actinomycetemcomitans"},
   {"id":"e","text":"wszystkie powyższe odpowiedzi są prawidłowe"}
 ]'::jsonb,
 'e',
 '***Actinomyces israelii*** — pełne ABC: **(A)** *bezwzględny beztlenowiec*, Gram(+) pałeczka nitkowata. **(B)** *kolonie „molarne"* — charakterystyczny obraz na agarze z glukozą i krwią: kremowobiałe, guzkowate, przypominające powierzchnię żującą zęba trzonowego (*„molar tooth colonies"* — patognomoniczne!). **(C)** czynnik etiologiczny **promienicy** (*actinomycosis*) — postać szyjno-twarzowa stanowi ~60% przypadków (Q28 z 2023), powstaje po urazach jamy ustnej, ekstrakcjach, w przebiegu próchnicy. **(D)** często zakażenie *polibakteryjne* z ***Aggregatibacter actinomycetemcomitans*** (właściwie *„A. actinomycetemcomitans"* zawiera w nazwie *„actinomyces"* właśnie z tego powodu — odkryty jako częsty *„towarzysz"* A. israelii w promienicy). Wszystkie 4 = prawda → **E**.',
 'e_mju_zal_2022'),

-- ── Q3: Dziecięce zapalenie przyzębia — patogeny ───────────────────────
('mju-zal-053', 'MJU-ZAL',
 'Różne postaci zapaleń przyzębia wiążą się z izolacją charakterystycznych dla tej postaci patogenów z objętych zakażeniem tkanek. Wśród drobnoustrojów izolowanych z jamy ustnej w tak zwanym dziecięcym zapaleniu przyzębia dominują: I) Aggregatibacter actinomycetemcomitans; II) Prevotella intermedia; III) Capnocytophaga spp.; IV) Streptococcus sanguinis; V) Fusobacterium spp.; VI) Eikenella corrodens; VII) Candida albicans. Wskaż prawidłowe zestawienie:',
 '[
   {"id":"a","text":"I, II, III, IV, V, VI, VII"},
   {"id":"b","text":"I, II, III, IV"},
   {"id":"c","text":"I, II, III, VI, VII"},
   {"id":"d","text":"I, II, V, VI, VII"},
   {"id":"e","text":"I, II, III, VI, VII, VIII"}
 ]'::jsonb,
 'c',
 'Klasyczne periodontopatogeny **dziecięcego zapalenia przyzębia** (Q25 z 2023): ***A. actinomycetemcomitans*** (I), ***P. intermedia*** (II), ***Capnocytophaga*** (III), ***E. corrodens*** (VI), z udziałem ***Candida albicans*** (VII) jako modyfikatora w niektórych przypadkach. Razem 5 patogenów → **C**. ***S. sanguinis*** (IV) — to **pionier zdrowej płytki**, nie patogen (chroni nawet przed *S. mutans* w naddziąsłowej); jego włączenie do listy patogenów byłoby błędem. ***Fusobacterium*** (V) — bardziej typowe dla NUG i dorosłych periodontitis, nie kluczowe w postaci dziecięcej. *Opcja E* zawiera **„VIII"** którego nie ma w stemie (jest tylko I-VII) — absurdalny dystraktor, oczywiście niepoprawny.',
 'e_mju_zal_2022'),

-- ── Q4: Zwiększone ryzyko periodontopatii ──────────────────────────────
('mju-zal-054', 'MJU-ZAL',
 'Podwyższone ryzyko rozwoju zapalenia przyzębia wiąże się bezpośrednio ze zwiększoną ilością izolowanych z płytki nazębnej:',
 '[
   {"id":"a","text":"Bacteroides i Porphyromonas"},
   {"id":"b","text":"Porphyromonas i Prevotella"},
   {"id":"c","text":"Bacteroides, Porphyromonas i Prevotella"},
   {"id":"d","text":"Porphyromonas i Fusobacterium"},
   {"id":"e","text":"Bacteroides, Porphyromonas i Fusobacterium"}
 ]'::jsonb,
 'b',
 'Klasyczna para periodontopatogenów: ***Porphyromonas gingivalis*** (czerwony kompleks Socranskyego) + ***Prevotella intermedia*** (pomarańczowy kompleks). Oba są **czarno-pigmentowanymi beztlenowymi pałeczkami Gram-ujemnymi** (dawniej oba klasyfikowane razem jako *Bacteroides melaninogenicus group*). *P. gingivalis* — kluczowy patogen przewlekłego periodontitis (gingipainy, LPS, hemaglutyniny). *P. intermedia* — silnie powiązana z ciążowym gingivitis (Q22 z 2023) i postępującym periodontitis. ***Bacteroides*** (A, C, E) — to rodzaj **jelitowy** (*B. fragilis* i in.); reklasyfikacja taksonomiczna oddzieliła go od porphyromonas/prevotella. ***Fusobacterium*** (D, E) — *bridge organism*, obecny, ale nie marker bezpośredniego ryzyka jak P. gingivalis/P. intermedia.',
 'e_mju_zal_2022'),

-- ── Q5: Krętki + wrzecionowate = NUG ───────────────────────────────────
('mju-zal-055', 'MJU-ZAL',
 'Obecność dużej ilości krętków i bakterii wrzecionowatych w dotkniętych procesem chorobowym tkankach jest charakterystyczna dla wystąpienia:',
 '[
   {"id":"a","text":"ropni okołozębowych"},
   {"id":"b","text":"suchego zębodołu"},
   {"id":"c","text":"anginy Ludwika"},
   {"id":"d","text":"ostrego wrzodziejącego zapalenia dziąseł"},
   {"id":"e","text":"młodzieńczego zapalenia przyzębia"}
 ]'::jsonb,
 'd',
 '**Klasyczny duet NUG** (*Necrotizing Ulcerative Gingivitis*, dawniej *choroba/angina Plauta-Vincenta*) — **kompleks krętkowo-fuzobakteryjny**: ***Treponema vincentii***, ***T. denticola*** (krętki) + ***Fusobacterium nucleatum*** (pałeczki wrzecionowate). Te dwie morfologie razem w rozmazie bezpośrednim z owrzodzeń są praktycznie patognomoniczne dla NUG (Q24 z 2023). *Ropień okołozębowy* (A) — polimikrobiologiczny, dominują ziarniaki tlenowe + beztlenowe pałeczki, ale bez tak wyraźnego obrazu mikroskopowego. *Suchy zębodół* (B, *alveolar osteitis*) — głównie defekt fibrynolizy, niekoniecznie infekcyjny. *Angina Ludwiga* (C) — głębokie zapalenie dna jamy ustnej, mieszane. *Młodzieńcze periodontitis* (E) — *A. actinomycetemcomitans*, nie krętki.',
 'e_mju_zal_2022'),

-- ── Q6: Hemopeksyna — produkt gospodarza ──────────────────────────────
('mju-zal-056', 'MJU-ZAL',
 'Poniżej wśród zestawionych czynników bakteryjnych odgrywających znaczącą rolę w patogenezie chorób przyzębia umieszczono jeden który nie spełnia opisanego warunku, wskaż błędnie wymieniony czynnik:',
 '[
   {"id":"a","text":"indol"},
   {"id":"b","text":"amoniak"},
   {"id":"c","text":"krótkołańcuchowe kwasy tłuszczowe"},
   {"id":"d","text":"merkaptan metylu"},
   {"id":"e","text":"hemopeksyny"}
 ]'::jsonb,
 'e',
 '***Hemopeksyna*** to **białko gospodarza** (osocze, faza ostra) wiążące wolny **hem** — chroni tkanki przed toksycznym Fe2+ i ogranicza dostępność hemu dla patogenów. To **białko obronne**, nie produkt bakteryjny! Pozostałe odpowiedzi to klasyczne **produkty metabolizmu beztlenowców periodontopatogennych** (zwłaszcza *P. gingivalis*, *T. forsythia*, *T. denticola*): **indol** (A) — z tryptofanu; **amoniak** (B) — z proteolizy białek (kieszonka → pH alkaliczne, Q23 z 2023); **SCFA** (C) — propionian, maślan (hamują proliferację fibroblastów); **merkaptan metylu** (D) — *„czerwony siarczek"*, VSC odpowiedzialny za **halitozę** poddziąsłową. Klucz dydaktyczny: rozróżnij *produkty bakteryjne* (atak) vs *białka gospodarza* (obrona).',
 'e_mju_zal_2022'),

-- ── Q7: Najczęstszy krętek w periodontitis ────────────────────────────
('mju-zal-057', 'MJU-ZAL',
 'Najczęściej izolowaną spiralną bakterią w chorobach przyzębia jest:',
 '[
   {"id":"a","text":"Treponema oralis"},
   {"id":"b","text":"Treponema vincentii"},
   {"id":"c","text":"Treponema macrodentium"},
   {"id":"d","text":"Treponema scoliodontium"},
   {"id":"e","text":"Treponema denticola"}
 ]'::jsonb,
 'e',
 '***Treponema denticola*** to **najczęściej izolowany krętek** poddziąsłowy w chorobach przyzębia — członek **czerwonego kompleksu** Socranskyego razem z *P. gingivalis* i *T. forsythia*. Patogen *„dojrzałego biofilmu"* w głębokich kieszonkach (>5 mm). Cechy patogenne: **dentilizyna** (proteaza degradująca kolagen, fibronektynę, IgA), motilność (przenika nabłonek przyczepu), tworzy mikrokolonie *„corn cob"* z paciorkowcami. *T. vincentii* (B) — partner w NUG (Q5 / Q24 z 2023), nie typowy patogen przewlekłego periodontitis. *T. macrodentium*, *T. socranskii*, *T. scoliodontium* (C, D) — rzadziej spotykane gatunki oralne. *T. oralis* (A) — nazwa praktycznie nieużywana taksonomicznie.',
 'e_mju_zal_2022'),

-- ── Q8: Ciążowe zapalenie dziąseł → P. intermedia ──────────────────────
('mju-zal-058', 'MJU-ZAL',
 'Ciążowe zapalenie dziąseł jest skorelowane z wystąpieniem w szczególności jednego czynnika etiologicznego. Wybierz najczęściej izolowany drobnoustrój spośród wymienionych poniżej:',
 '[
   {"id":"a","text":"Prevotella intermedia"},
   {"id":"b","text":"Aggregatibacter actinomycetemcomitans"},
   {"id":"c","text":"Porphyromonas gingivalis"},
   {"id":"d","text":"Fusobacterium nucleatum"},
   {"id":"e","text":"Candida albicans"}
 ]'::jsonb,
 'a',
 '***Prevotella intermedia*** — patogen ciążowego gingivitis (*gingivitis gravidarum*, Q22 z 2023). Mechanizm: bakteria **wykorzystuje progesteron i estradiol jako *„zamiennik" menadionu*** (witaminy K) w metabolizmie. W ciąży II/III trymestr → wzrost hormonów → wybuchowy wzrost *P. intermedia* w biofilmie poddziąsłowym → krwawienie, obrzęk dziąseł, niekiedy *epulis* (nadziąślak ciążowy). Mechanizm **odwracalny** — populacja wraca do normy po porodzie. *P. gingivalis* (C) — przewlekłe periodontitis dorosłych, nie hormonozależne. *AA* (B) — dziecięce/agresywne. *F. nucleatum* (D) — *bridge organism*. *C. albicans* (E) — kandydoza, nie gingivitis.',
 'e_mju_zal_2022'),

-- ── Q9: P. gingivalis — wymaga heminy ──────────────────────────────────
('mju-zal-059', 'MJU-ZAL',
 'Nasilenie tempa wzrostu Porphyromonas gingivalis oraz aktywności gingipainy jest uwarunkowane:',
 '[
   {"id":"a","text":"niskim odczynem pH"},
   {"id":"b","text":"wysokim stężeniem heminy"},
   {"id":"c","text":"obecnością innych pałeczek beztlenowych"},
   {"id":"d","text":"prawidłowe A i B"},
   {"id":"e","text":"prawidłowe A, B, C"}
 ]'::jsonb,
 'b',
 '***Porphyromonas gingivalis*** jest **asacharolityczna** — energię czerpie z proteolizy białek. Kluczowy pierwiastek wzrostowy: **żelazo** w formie **heminy** (Fe-protoporfiryna IX z hemoglobiny). Bakteria zdobywa Fe poprzez **gingipainy** (proteazy cysteinowe Rgp/Kgp degradujące hemoglobinę i białka gospodarza) → uwolniony hem akumulowany w błonie zewnętrznej (stąd ciemny pigment kolonii — *„porphyrin"* = porfiryna w nazwie!). **Wysokie stężenie heminy** → wzrost biomasy I aktywności gingipain (sprzężenie zwrotne). *Niskie pH* (A) — *P. gingivalis* preferuje pH **alkaliczne** (~7,5-8 w kieszonce, Q23 z 2023), nie niskie → A jest *odwróceniem prawdy*. *Obecność innych beztlenowców* (C) — pomaga w polimikrobiologicznej niszy, ale nie warunkuje *bezpośrednio* tempa wzrostu i gingipain jak hemina.',
 'e_mju_zal_2022'),

-- ── Q10: pH płynu dziąsłowego ──────────────────────────────────────────
('mju-zal-060', 'MJU-ZAL',
 'Trawienie białek jest powodem, dla którego wartości pH płynu dziąsłowego:',
 '[
   {"id":"a","text":"zmniejsza się poniżej 6,0"},
   {"id":"b","text":"zawiera się w granicach 6,4-6,9"},
   {"id":"c","text":"wynosi 7,0"},
   {"id":"d","text":"zawiera się w granicach 7,4-7,9"},
   {"id":"e","text":"zwiększa się powyżej 8,0"}
 ]'::jsonb,
 'd',
 '**Płyn dziąsłowy (GCF)** ma pH **alkaliczne 7,4-7,9** — odwrotnie niż naddziąsłowa płytka (kwaśna). Mechanizm: bakterie kieszonki (***P. gingivalis***, ***T. forsythia***, ***Treponema***, ***Prevotella***) są **asacharolityczne** — *nie fermentują cukrów*, zamiast tego **proteolizują białka** (kolagen, białka GCF, hemoglobina) → produkty końcowe: **amoniak (NH3)**, **aminy** (kadawerina, putrescyna), **siarczki** (H2S, merkaptan metylu — VSC halitozy poddziąsłowej). Wszystko *alkaliczne*. Stąd dwa „światy" pH w jamie ustnej: **naddziąsłowo kwas** (próchnica, *S. mutans*, pH 4,5-5,5), **poddziąsłowo zasada** (periodontoza, *P. gingivalis*, pH 7,5-8). To dlaczego periodontopatogeny lubią głębokie kieszonki — środowisko sprzyja ich metabolizmowi.',
 'e_mju_zal_2022'),

-- ── Q11: Ziarniaki Gram(-) — prawidłowe stwierdzenie ───────────────────
('mju-zal-061', 'MJU-ZAL',
 'Wskaż prawidłowe twierdzenie dotyczące ziarniaków Gram-ujemnych jamy ustnej:',
 '[
   {"id":"a","text":"pierwszymi kolonizatorami szkliwa zębów zawsze są bakterie z rodzaju Neisseria"},
   {"id":"b","text":"wszystkie gatunki z rodzaju Neisseria izolowane z jamy ustnej są sacharolityczne"},
   {"id":"c","text":"Gram-ujemne ziarniaki mające zdolność rozkładu węglowodanów należą do tlenowców"},
   {"id":"d","text":"Neisseria subflava w odróżnieniu od Neisseria sicca nie wytwarza zielonożółtego pigmentu"},
   {"id":"e","text":"wszystkie ziarniaki Gram-ujemne izolowane z jamy ustnej mają zdolność metabolizowania węglowodanów"}
 ]'::jsonb,
 'c',
 'Klucz: dwa rodzaje Gram(-) ziarniaków jamy ustnej dzielą się metabolicznie. ***Neisseria*** — **tlenowce, sacharolityczne** (rozkładają cukry). ***Veillonella*** — **beztlenowce, asacharolityczne** (metabolizują kwas mlekowy). Stwierdzenie **C** opisuje tę dychotomię prawidłowo: *„rozkładają węglowodany = tlenowce"* = Neisseria. Pułapki: **(A)** *„zawsze"* — pionierami są raczej paciorkowce *mitis*/*sanguinis* (Q11 z 2023), nie Neisseria. **(B)** *N. cinerea* praktycznie nie fermentuje cukrów — nie wszystkie. **(D)** to **odwrócenie prawdy** — *N. subflava* (łac. *„pod-żółta"*, Q18 z 2023) **właśnie wytwarza** zielonożółty pigment, a *N. sicca* nie. Klasyczna pułapka „relacja odwrotna". **(E)** *Veillonella* jest asacharolityczna — łamie ogólnik „wszystkie".',
 'e_mju_zal_2022'),

-- ── Q12: Prevotella — sacharolityczna ──────────────────────────────────
('mju-zal-062', 'MJU-ZAL',
 'Które spośród wymienionych stwierdzeń jest prawidłowe:',
 '[
   {"id":"a","text":"najliczniejszą grupą bakterii wchodzących w skład prawidłowej flory jamy ustnej są ziarniaki Gram-ujemne"},
   {"id":"b","text":"w początkowych etapach rozwoju płytki nazębnej najczęściej biorą udział bakterie z rodzaju Aggregatibacter"},
   {"id":"c","text":"do tzw. czarno pigmentowanych beztlenowców należy m.in. Veillonella dispar"},
   {"id":"d","text":"bakterie z rodzaju Prevotella mają zdolność do rozkładu sacharozy"},
   {"id":"e","text":"żadne z powyższych stwierdzeń nie jest prawidłowe"}
 ]'::jsonb,
 'd',
 '***Prevotella*** to **wyjątek** wśród Gram(-) beztlenowych pałeczek poddziąsłowych — w przeciwieństwie do *Porphyromonas* (która jest **asacharolityczna**), *Prevotella* **rozkłada cukry** (sacharoza, glukoza, laktoza). To kluczowa różnica taksonomiczna *„sacharolityczna Prevotella vs asacharolityczna Porphyromonas"* — kiedyś jeden rodzaj *Bacteroides*, rozdzielony właśnie na tej podstawie. Pułapki: **(A)** dominują **paciorkowce Gram(+)**, nie Gram(-). **(B)** pionierami są paciorkowce *mitis* (Q11 z 2023), nie *Aggregatibacter*. **(C)** *Veillonella* jest **niepigmentowana**; czarno-pigmentowane beztlenowce to *P. gingivalis*, *P. intermedia*, *P. nigrescens* (porfiryna z hemu).',
 'e_mju_zal_2022'),

-- ── Q13: Sacharolityczne — który? ──────────────────────────────────────
('mju-zal-063', 'MJU-ZAL',
 'Spośród wymienionych do bakterii sacharolitycznych należy:',
 '[
   {"id":"a","text":"Porphyromonas gingivalis"},
   {"id":"b","text":"Neisseria sicca"},
   {"id":"c","text":"Moraxella catarrhalis"},
   {"id":"d","text":"Veillonella dispar"},
   {"id":"e","text":"Fusobacterium periodonticum"}
 ]'::jsonb,
 'b',
 '***Neisseria sicca*** — wszystkie gatunki *Neisseria* jamy ustnej fermentują cukry (Q17 z 2023). Test biochemiczny różnicujący: *N. sicca* — glukoza/maltoza/sacharoza/fruktoza dodatnie. Pozostałe są **asacharolityczne**: **(A)** *P. gingivalis* — proteolityczna (gingipainy), żyje z białek/hemu. **(C)** *Moraxella catarrhalis* — Gram(-) dwoinka, **nie rozkłada żadnych cukrów** (cecha różnicująca od Neisseria w diagnostyce). **(D)** *Veillonella* — metabolizuje kwas mlekowy, nie cukry (Q19 z 2023). **(E)** *Fusobacterium* — asacharolityczne, produkują maślan z białek/peptydów. Klucz dydaktyczny: prawie wszystkie *beztlenowce poddziąsłowe* są asacharolityczne — wyjątek: *Prevotella* (Q62).',
 'e_mju_zal_2022'),

-- ── Q14: Okrągłe + beztlenowe + asacharolityczne = Veillonella ────────
('mju-zal-064', 'MJU-ZAL',
 'Z płytki nazębnej wyizolowano beztlenowe bakterie o okrągłym kształcie, niemające zdolności rozkładu węglowodanów i nie wytwarzające zewnątrzkomórkowych polisacharydów. Najprawdopodobniej wyizolowano bakterie z rodzaju:',
 '[
   {"id":"a","text":"Veillonella"},
   {"id":"b","text":"Neisseria"},
   {"id":"c","text":"Actinomyces"},
   {"id":"d","text":"Haemophilus"},
   {"id":"e","text":"Streptococcus"}
 ]'::jsonb,
 'a',
 'Trzy klucze diagnostyczne: **(1) beztlenowe**, **(2) okrągłe (ziarniaki)**, **(3) asacharolityczne, brak EPS**. Pełen profil ***Veillonella*** — Gram(-) ziarniak beztlenowy metabolizujący kwas mlekowy zamiast cukrów (Q19/Q20 z 2023). Brak produkcji zewnątrzkomórkowych polisacharydów (EPS) potwierdza — *Veillonella* nie buduje matrycy biofilmu, *„podpina się"* pod paciorkowce w ramach kooperacji metabolicznej. Pułapki: *Neisseria* (B) — okrągła, ale **tlenowa i sacharolityczna**. *Actinomyces* (C) — beztlenowy, ale **pałeczka nitkowata**. *Haemophilus* (D) — pałeczka, fakultatywny tlenowiec. *Streptococcus* (E) — okrągły, fakultatywny tlenowiec, produkuje EPS (glukany).',
 'e_mju_zal_2022'),

-- ── Q15: Tlenowy + CO2 + agar czekoladowy + Gram(-) = Neisseria/Haemo ─
('mju-zal-065', 'MJU-ZAL',
 'Bakterie te mają kształt kulisty, do wzrostu wymagają warunków tlenowych i zwiększonej zawartości CO2. Optymalny ich wzrost uzyskuje się na tzw. agarze czekoladowym, a w barwieniu Grama przybierają różowo-czerwony kolor. Bakterie, o których mowa należą do rodzaju:',
 '[
   {"id":"a","text":"Streptococcus"},
   {"id":"b","text":"Porphyromonas"},
   {"id":"c","text":"Aggregatibacter"},
   {"id":"d","text":"Neisseria"},
   {"id":"e","text":"Haemophilus"}
 ]'::jsonb,
 'd',
 'Cztery klucze: **(1) kulisty** (= ziarniak), **(2) tlenowiec + CO2** (kapnofil), **(3) agar czekoladowy** (płytka krwawa podgrzana → hemoliza erytrocytów uwalnia X i V czynniki), **(4) Gram-różowy** (= Gram-ujemny, gdyż barwnik kontrastowy fuksyna/safranina). Profil pasuje do ***Neisseria*** — kapnofilna (5-10% CO2), agar czekoladowy klasyczny. Pułapki: *Streptococcus* (A) — kulisty, ale **Gram-dodatni (fioletowy)**, fakultatywny. *Porphyromonas* (B) — Gram(-), ale **pałeczka** i bezwzględnie beztlenowa. *Aggregatibacter* (C) — kapnofilna, ale **pałeczka**. *Haemophilus* (E) — Gram(-), kapnofilny, agar czekoladowy ✓, ale **pałeczka**, nie ziarniak. Klucz: morfologia kulista przecina opcje pałeczkowate.',
 'e_mju_zal_2022'),

-- ── Q16: Veillonella → kwas mlekowy ────────────────────────────────────
('mju-zal-066', 'MJU-ZAL',
 'Bakterie z rodzaju Veillonella jako źródło energii najczęściej wykorzystują:',
 '[
   {"id":"a","text":"sacharozę"},
   {"id":"b","text":"nadtlenek wodoru"},
   {"id":"c","text":"kwas octowy"},
   {"id":"d","text":"glukozę"},
   {"id":"e","text":"kwas mlekowy"}
 ]'::jsonb,
 'e',
 '***Veillonella*** to **„uliczny śmieciarz"** jamy ustnej — fermentuje **kwas mlekowy** (produkowany przez *S. mutans*, *Lactobacillus*) do słabszych kwasów (octowego, propionowego) + CO2 + H2 (Q19 z 2023). Mechanizm to **kooperacja metaboliczna** (*food chain*) — paciorkowce dają mleczan, *Veillonella* go odbiera. Sumarycznie: redukcja najsilniejszego kariogennego kwasu → **funkcja teoretycznie antypróchnicowa** w biofilmie. *Sacharoza/glukoza* (A, D) — bakterie te są **asacharolityczne** (Q64). *Nadtlenek wodoru* (B) — produkowany przez paciorkowce *mitis*, nie konsumowany przez Veillonella jako źródło energii. *Kwas octowy* (C) — **produkt**, nie substrat. Klucz: mleczan to *„resztki ze stołu paciorkowca"*, które Veillonella podjada.',
 'e_mju_zal_2022'),

-- ── Q17: Moraxella — wyjątek (tlenowiec) ───────────────────────────────
('mju-zal-067', 'MJU-ZAL',
 'Do charakterystycznych cech bakterii z rodzaju Moraxella (dawniej Branhamella) nie należy:',
 '[
   {"id":"a","text":"brak zdolności rozkładu sacharozy"},
   {"id":"b","text":"metabolizm beztlenowy"},
   {"id":"c","text":"brak wytwarzania polisacharydów zewnątrzkomórkowych"},
   {"id":"d","text":"wytwarzanie β-laktamaz"},
   {"id":"e","text":"brak wytwarzania pigmentu barwiącego kolonie"}
 ]'::jsonb,
 'b',
 '***Moraxella catarrhalis*** (dawniej *Branhamella catarrhalis*) to **bezwzględny tlenowiec** Gram(-), dwoinka — więc *„metabolizm beztlenowy"* (B) to **odwrócenie prawdy** = odpowiedź na pytanie *„czego NIE należy"*. Pozostałe cechy są prawdziwe: **(A)** *asacharolityczna* — nie fermentuje cukrów (vs Neisseria która fermentuje); kluczowy test różnicujący. **(C)** brak EPS — nie tworzy matrycy biofilmu jak paciorkowce. **(D)** **>90% szczepów produkuje β-laktamazy** (BRO-1, BRO-2) → naturalna oporność na penicyliny niechronione; klinicznie wybór: amoksycylina z klawulanianem, cefalosporyny, makrolidy. **(E)** brak pigmentu — kolonie szarobiałe, niczym się nie wyróżniają wizualnie. Patogen otitis media, zaostrzeń POChP, sinusitis.',
 'e_mju_zal_2022'),

-- ── Q18: Fusobacterium sulci — szczelina dziąsłowa ─────────────────────
('mju-zal-068', 'MJU-ZAL',
 'Zaznacz twierdzenie prawdziwe dotyczące Fusobacterium sulci:',
 '[
   {"id":"a","text":"jest izolowana ze szczeliny dziąsłowej"},
   {"id":"b","text":"należy do bezwzględnych tlenowców"},
   {"id":"c","text":"jest pleomorficzną pałeczką Gram-dodatnią"},
   {"id":"d","text":"występuje wraz z ziarniakami w płytce nazębnej tworząc struktury przypominające „kolbę kukurydzy”"},
   {"id":"e","text":"posiada długie włókienko, przez co komórki określane są jako „biczokształtne”"}
 ]'::jsonb,
 'a',
 'Nazwa gatunku zdradza siedlisko: ***Fusobacterium sulci*** (łac. *sulcus* = bruzda, szczelina) → **izolowana ze szczeliny dziąsłowej** (sulkus). Klasyczne stanowisko — *Fusobacterium* jako *bridge organism* łączy biofilm naddziąsłowy z poddziąsłowym. Pułapki: **(B)** *bezwzględny tlenowiec* — odwrócenie; *Fusobacterium* to **bezwzględne beztlenowce**. **(C)** Gram-dodatnia — odwrócenie; *Fusobacterium* to **Gram-ujemne pleomorficzne pałeczki**. **(D)** *„kolba kukurydzy"* (*corn cob*) — to struktura tworzona przez ***Treponema/T. denticola*** z paciorkowcami (Q57), NIE *F. sulci*. **(E)** „biczokształtne" / długie włókienko — nie ta morfologia; *Fusobacterium* są pleomorficzne, ale nie wici.',
 'e_mju_zal_2022'),

-- ── Q19: Grupa Streptococcus milleri = S. anginosus ────────────────────
('mju-zal-069', 'MJU-ZAL',
 'Który spośród niżej podanych paciorkowców należy do grupy Streptococcus milleri:',
 '[
   {"id":"a","text":"Streptococcus mitis"},
   {"id":"b","text":"Streptococcus anginosus"},
   {"id":"c","text":"Streptococcus gordonii"},
   {"id":"d","text":"Streptococcus sanguinis"},
   {"id":"e","text":"Streptococcus mutans"}
 ]'::jsonb,
 'b',
 '**Grupa *Streptococcus milleri*** (dawne nazewnictwo; obecnie ***S. anginosus group*** lub *„anginosus complex"*) — obejmuje trzy gatunki: ***S. anginosus***, ***S. constellatus***, ***S. intermedius***. Wspólne cechy: **β-hemoliza zmienna** (γ/α/β), antygeny Lancefield **A, C, F lub G**, wymagająca CO2, tworzą **ropnie** (klinicznie: ropnie wątroby, mózgu, płuc — także *„dental focal infection"*). Pozostałe paciorkowce w opcjach należą do **innych grup**: *S. mitis* (A), *S. gordonii* (C), *S. sanguinis* (D) → grupa ***mitis*** (pionierzy płytki, viridans). *S. mutans* (E) → grupa ***mutans*** (kariogenne, Q32 z 2023). Klasyfikacja paciorkowców viridans w 6 grupach: *mitis*, *salivarius*, *anginosus* (=milleri), *mutans*, *bovis*, *sanguinis* (czasem łączona z mitis).',
 'e_mju_zal_2022'),

-- ── Q20: S. vestibularis — ureaza + H2O2 ───────────────────────────────
('mju-zal-070', 'MJU-ZAL',
 'Zaznacz twierdzenie prawdziwe dotyczące Streptococcus vestibularis:',
 '[
   {"id":"a","text":"na agarze krwawym wywołuje hemolizę gamma"},
   {"id":"b","text":"wytwarza zewnątrzkomórkowo lewan z sacharozy"},
   {"id":"c","text":"wytwarza ureazę i nadtlenek wodoru"},
   {"id":"d","text":"izolowany głównie z płytki poddziąsłowej"},
   {"id":"e","text":"wszystkie powyższe prawidłowe"}
 ]'::jsonb,
 'c',
 '***Streptococcus vestibularis*** — paciorkowiec grupy ***salivarius***, kolonizujący głównie **przedsionek jamy ustnej** (łac. *vestibulum* — stąd nazwa) oraz powierzchnie błony śluzowej (policzki, dno). Dwie kluczowe cechy biochemiczne: **(1) ureaza** (rozkłada mocznik → NH3 + CO2; mocznik pochodzi ze śliny i GCF; NH3 podnosi pH → funkcja antypróchnicowa), **(2) produkcja H2O2** (substrat dla systemu sialoperoksydazy, Q43 z 2023, → kwas hipocyjanowy bakteriobójczy). Pułapki: **(A)** typowo **α-hemoliza** (zieleniąca, jak inne viridans), nie γ. **(B)** **lewan produkuje *S. salivarius***, nie *S. vestibularis* — pułapka pokrewieństwa (oba w tej samej grupie). **(D)** głównie *naddziąsłowo*/błona śluzowa, nie poddziąsłowo.',
 'e_mju_zal_2022'),

-- ── Q21: Kontrola sterylizacji — mapowanie ────────────────────────────
('mju-zal-071', 'MJU-ZAL',
 'Do każdego wymienionego poniżej rodzaju kontroli procesu sterylizacji dobierz właściwy test: 1) kontrola sprzętu; 2) kontrola ekspozycji; 3) kontrola pakietu; 4) kontrola wsadu. Testy: a) testy biologiczne np. Sporal; b) termowrażliwe taśmy wskaźnikowe; c) test Bowie-Dicka; d) taśmy wskaźnikowe wrażliwe na wszystkie parametry krytyczne procesu sterylizacji. Prawidłowa odpowiedź to:',
 '[
   {"id":"a","text":"1a, 2b, 3d, 4c"},
   {"id":"b","text":"1c, 2b, 3d, 4a"},
   {"id":"c","text":"1a, 2d, 3b, 4c"},
   {"id":"d","text":"1c, 2d, 3b, 4a"},
   {"id":"e","text":"1d, 2c, 3a, 4b"}
 ]'::jsonb,
 'b',
 '**Mapa kontroli:** **1→c** *Kontrola sprzętu (autoklawu)* — **test Bowie-Dicka** wykrywa skuteczność próżni i penetrację pary; codzienna procedura przed pierwszym cyklem. **2→b** *Kontrola ekspozycji* — **taśmy termowrażliwe** (typ 1) na zewnątrz pakietu, zmieniają kolor po nagrzaniu (potwierdzają, że pakiet *„był w autoklawie"*). **3→d** *Kontrola pakietu* — **wskaźniki zintegrowane** (typ 4-6) wewnątrz pakietu, reagują na *wszystkie parametry krytyczne* (T, p, czas, para nasycona). **4→a** *Kontrola wsadu* — **wskaźniki biologiczne** (Sporal A/S z przetrwalnikami *G. stearothermophilus*) — jedyna metoda potwierdzająca biobójczość cyklu (Q1 z 2023). Klucz: sprzęt=Bowie-Dick, ekspozycja=zewnętrzna taśma, pakiet=wewnętrzny wskaźnik, wsad=biologiczny.',
 'e_mju_zal_2022'),

-- ── Q22: Filtry membranowe — estry celulozy ────────────────────────────
('mju-zal-072', 'MJU-ZAL',
 'Do sterylizacji płynów metodą filtracji wykorzystywane są filtry membranowe wykonane z:',
 '[
   {"id":"a","text":"ziemi okrzemkowej"},
   {"id":"b","text":"nieglazurowanej porcelany"},
   {"id":"c","text":"płytek azbestowych"},
   {"id":"d","text":"szkła spiekanego"},
   {"id":"e","text":"estrów celulozy"}
 ]'::jsonb,
 'e',
 '**Współczesne filtry membranowe** do sterylizacji płynów (zwłaszcza termolabilnych — surowice, antybiotyki, leki biologiczne) wykonane są z **estrów celulozy** — głównie **octan celulozy (CA)** i **azotan celulozy (CN)**. Membrany mają wystandaryzowany rozmiar porów: **0,22 µm** (sterylizujący, zatrzymuje wszystkie bakterie) lub 0,45 µm (klaryfikacja). Pozostałe materiały to **historyczne filtry głębinowe** (depth filters): *ziemia okrzemkowa* (A, *Kieselguhr* — filtry Berkefelda), *porcelana* (B, *Chamberland*), *azbest* (C, *Seitz* — wycofany ze względu na karcynogenność), *szkło spiekane* (D). Dziś używane rzadko, głównie do *prefiltracji*. Klucz dydaktyczny: 0,22 µm = magiczna liczba sterylizacji filtracyjnej.',
 'e_mju_zal_2022'),

-- ── Q23: Co nie do autoklawu? ──────────────────────────────────────────
('mju-zal-073', 'MJU-ZAL',
 'W autoklawach parowych nie mogą być sterylizowane:',
 '[
   {"id":"a","text":"narzędzia ze stali nierdzewnej"},
   {"id":"b","text":"narzędzia ze stali węglowej"},
   {"id":"c","text":"lusterka stomatologiczne"},
   {"id":"d","text":"kamienie ścierne"},
   {"id":"e","text":"aluminiowe chromowane łyżki wyciskowe"}
 ]'::jsonb,
 'b',
 '**Stal węglowa** (niskostopowa) **rdzewieje** w atmosferze nasyconej pary wodnej autoklawu — Fe + H2O → Fe(OH)x + tlenki. Stąd narzędzia ze stali węglowej (np. niektóre wiertła chirurgiczne, narzędzia rolnicze) sterylizuje się **suchym ciepłem** (160-180°C) lub **chemicznie** (zimna sterylizacja glutaraldehydem, plazma). **Stal nierdzewna** (A, chromowa/chromowo-niklowa — Cr ≥ 10,5%) — *pasywna warstwa Cr2O3* chroni przed korozją, autoklaw OK. **Lusterka** (C) — z reguły stal nierdzewna z powłoką, autoklaw OK. **Kamienie ścierne** (D) — ceramika/diament, odporne na parę. **Aluminium chromowane** (E) — chromowanie chroni warstwę aluminiową; standardowo OK w autoklawie do 134°C. Klucz: stal węglowa = wróg pary wodnej.',
 'e_mju_zal_2022'),

-- ── Q24: Glutaraldehyd 2% × 12h dla przetrwalników ────────────────────
('mju-zal-074', 'MJU-ZAL',
 'Wskaż właściwe stężenie i czas działania aldehydu glutarowego stosowanego w celu usunięcia form wegetatywnych i przetrwalników bakterii: 1) 0,5%; 2) 1%; 3) 2%; 4) 4%. Czasy: a) 2h; b) 4h; c) 8h; d) 12h. Prawidłowe zestawienie parametrów to:',
 '[
   {"id":"a","text":"1d"},
   {"id":"b","text":"2c"},
   {"id":"c","text":"3b"},
   {"id":"d","text":"4a"},
   {"id":"e","text":"3d"}
 ]'::jsonb,
 'e',
 '**Aldehyd glutarowy** to dialdehyd o silnym działaniu sporobójczym — alkilacja grup -NH2, -SH, -OH białek bakterii. Standardowa procedura: **2% roztwór × 10-12 godzin** (sterylizacja chemiczna *high-level*) — eliminuje wszystkie formy włącznie z **przetrwalnikami**. Dlatego prawidłowo: **3d = 2% × 12h**. Krótsze czasy (np. 20-45 min) dają tylko **dezynfekcję wysokiego poziomu** (formy wegetatywne, wirusy, prątki) — niewystarczające na spory. Klinicznie: glutaraldehyd to historyczny *„zimny sterylizator"* dla narzędzi termolabilnych (endoskopy elastyczne) — dziś coraz częściej zastępowany przez **OPA (orto-ftalaldehyd)** (krótszy czas, mniej drażniący) lub **kwas nadoctowy**. Wady glutaraldehydu: ostre opary, podrażnienia skóry i dróg oddechowych personelu.',
 'e_mju_zal_2022'),

-- ── Q25: Pioktanina = fiolet gencjanowy ────────────────────────────────
('mju-zal-075', 'MJU-ZAL',
 'Barwnik anilinowy stosowany do dezynfekcji błon śluzowych i nieuszkodzonej skóry to:',
 '[
   {"id":"a","text":"nadmanganian potasu"},
   {"id":"b","text":"jodyna"},
   {"id":"c","text":"pioktanina"},
   {"id":"d","text":"chlorheksydyna"},
   {"id":"e","text":"glikosal"}
 ]'::jsonb,
 'c',
 '***Pioktanina*** (= **fiolet gencjanowy**, *gentian violet*, *crystal violet*, **CI 42555**) to klasyczny **barwnik trifenylometanowy** wywodzący się chemicznie z **aniliny** — stąd „anilinowy". Działanie: bakteriostatyczne na Gram(+) (zaburza syntezę ściany), niewielkie na Gram(-), grzybobójcze na *Candida*. Historyczne wskazanie: **kandydoza jamy ustnej**, *liszajec zakaźny*, dezynfekcja błon śluzowych dzieci („malowanie gardła"). *Nadmanganian potasu* (A) — utleniacz, nie barwnik. *Jodyna* (B) — kompleks I2 z alkoholem, halogen. *Chlorheksydyna* (D) — biguanid (Q44 niżej, najpopularniejszy stomatologicznie antyseptyk dziąseł). *Glikosal* (E) — nazwa nietypowa, prawdopodobnie błąd źródła (możliwie *glioksal*). UWAGA: obecnie WHO ostrzega przed kancerogennością fioletu gencjanowego przy długotrwałym stosowaniu na błonach śluzowych.',
 'e_mju_zal_2022');

-- ─────────────────────────────────────────────────────────────────────
-- AKTUALIZACJA LICZNIKA QUESTION_COUNT NA KAFELKU TEMATU
-- (zliczy WSZYSTKIE pytania w MJU-ZAL — 50 z poprzedniego batcha + 25 nowych = 75)
-- ─────────────────────────────────────────────────────────────────────
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id = 'MJU-ZAL'
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

-- ============================================================
-- KONIEC BATCHA A: e_mju_zal_2022 (mju-zal-051 … mju-zal-075)
-- 25 pytań · topic_id = MJU-ZAL
-- Batch B (mju-zal-076 … mju-zal-100) w osobnym pliku
-- ============================================================
