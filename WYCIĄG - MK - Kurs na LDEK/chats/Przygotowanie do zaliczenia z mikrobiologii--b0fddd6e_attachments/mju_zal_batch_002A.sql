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
