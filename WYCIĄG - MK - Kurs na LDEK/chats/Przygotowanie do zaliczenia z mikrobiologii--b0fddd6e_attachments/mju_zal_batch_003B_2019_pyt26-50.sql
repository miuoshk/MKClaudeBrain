-- ============================================================
-- BATCH: e_mju_zal_2019 (B -- pytania 26-50 ze zrodla)
-- IDs:   mju-zal-126 ... mju-zal-150
-- Topic: MJU-ZAL (Zaliczenie calosciowe) -- JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Zrodlo: Egzamin MJU 2019 (pytania 26-50)
--
-- UWAGI WALIDATORSKIE:
--   * mju-zal-118 (zr. Q18): w zrodle literowka "actinomycemetemcomitans"
--     -- poprawione na "actinomycetemcomitans".
--   * Drobne literowki nazewnicze poprawione po cichu.
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   batch_label)
VALUES

('mju-zal-126', 'MJU-ZAL',
 'Rodzaj próchnicy obejmującej kilka przednich zębów w szczęce niemowląt związanej z karmieniem butelką to:',
 '[
     {
       "id": "a",
       "text": "próchnica wczesna"
     },
     {
       "id": "b",
       "text": "próchnica ostra"
     },
     {
       "id": "c",
       "text": "próchnica wtórna"
     },
     {
       "id": "d",
       "text": "próchnica bruzdowa"
     },
     {
       "id": "e",
       "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
     }
   ]'::jsonb,
 'b',
 '**Próchnica butelkowa** (*bottle caries*, *baby bottle tooth decay*) — atakuje **siekacze i kły szczęki** u niemowląt karmionych butelką ze słodzonymi napojami (zwłaszcza nocą, gdy ślina nie płynie). Klasyfikowana w polskim mianownictwie jako **próchnica ostra** (*caries acuta* / *rampant caries*) — szybko postępująca, miękka, jasnożółta, wielopowierzchniowa. **UWAGA terminologiczna**: w nowszej literaturze anglosaskiej używa się określenia *Early Childhood Caries (ECC)* — co w polskim często tłumaczone jako *próchnica wczesnego dzieciństwa* lub *próchnica wczesna*, więc opcja **A** też brzmi rozsądnie. Klucz jednak idzie za **B (próchnica ostra)** — bo kliniczna manifestacja to klasyczna ostra postać (szybka destrukcja, miękkie tkanki). *Próchnica wtórna* (C) — przy/pod wypełnieniami (Q127). *Próchnica bruzdowa* (D) — w bruzdach trzonowców, nie u niemowląt. Wybierz B, ale wiedz że ECC to to samo zjawisko w innym nazewnictwie.',
 'e_mju_zal_2019'),

('mju-zal-127', 'MJU-ZAL',
 'Do rozwoju próchnicy wtórnej dochodzi:',
 '[
     {
       "id": "a",
       "text": "przy zmniejszonym wydzielaniu śliny"
     },
     {
       "id": "b",
       "text": "tylko na siekaczach"
     },
     {
       "id": "c",
       "text": "najczęściej u małych dzieci"
     },
     {
       "id": "d",
       "text": "tylko na trzonowcach"
     },
     {
       "id": "e",
       "text": "pod wypełnieniami i wokół nich, niezależnie od rodzaju zębów"
     }
   ]'::jsonb,
 'e',
 '**Próchnica wtórna** (*caries secundaria*, *recurrent caries*) = nowy ubytek **przy granicy wypełnienia z zębem** (margines wypełnienia). Występuje na **każdym zębie z wypełnieniem** — nie ma predylekcji do konkretnej grupy. Etiologia: mikroprzecieki (*microleakage*) między materiałem (amalgamat, kompozyt) a zębem → bakterie i kwasy wnikają w szczelinę → demineralizacja od strony granicy. Czynniki ryzyka: złe założenie wypełnienia, korozja amalgamatu, polimeryzacyjny skurcz kompozytu (~2-3% obj.), pęknięcia szkliwa wokół brzegu. Pułapki — wszystkie ”tylko...” (B, D) lub *małe dzieci* (C) to fałszywe ograniczenia. *Kserostomia* (A) — ogólny czynnik ryzyka próchnicy (Q9 z 2023), ale **nie definiuje próchnicy wtórnej**. Klucz: próchnica wtórna = **pod/wokół wypełnień, dowolne zęby**.',
 'e_mju_zal_2019'),

('mju-zal-128', 'MJU-ZAL',
 'Spośród wymienionych gatunków bakterii, największy udział w rozwoju próchnicy ma:',
 '[
     {
       "id": "a",
       "text": "Streptococcus sanguinis"
     },
     {
       "id": "b",
       "text": "Veillonella dispar"
     },
     {
       "id": "c",
       "text": "Porphyromonas gingivalis"
     },
     {
       "id": "d",
       "text": "Actinomyces naeslundii"
     },
     {
       "id": "e",
       "text": "Streptococcus mutans"
     }
   ]'::jsonb,
 'e',
 '***Streptococcus mutans*** — **kluczowy patogen próchnicy**, inicjator demineralizacji (Q10 z 2023). Cechy odróżniające go od innych paciorkowców: **(1) silnie kwasolubny** (do pH ~4,5), **(2) silnie kwasotwórczy** (laktacydoza), **(3) sacharozozależny** (jedyny enzym GTF skutecznie wytwarza glukany matrycowe — Q6 z 2023), **(4) wiążę się z osłonką nabytą przez antygen I/II (PAc)**, **(5) toleruje skrajne pH dzięki F1F0-ATPazom**. Pułapki: **(A) S. sanguinis** — pionier **ZDROWEJ** płytki, *anti-mutans*; im więcej S. sanguinis tym mniej S. mutans (klasyczny *ecological plaque hypothesis*). **(B) V. dispar** — konsumuje kwas mlekowy (Q19/2023), funkcja anty-kariogenne. **(C) P. gingivalis** — patogen periodontitis, nie próchnicy (pH alkaliczne!). **(D) A. naeslundii** — pionier i ważny w próchnicy korzenia, ale nie próchnicy szkliwa. Klucz: *S. mutans = arch-villain*.',
 'e_mju_zal_2019'),

('mju-zal-129', 'MJU-ZAL',
 'Teoria DLVO to teoria tłumacząca:',
 '[
     {
       "id": "a",
       "text": "proces zasiedlania jamy ustnej mający miejsce u noworodka po porodzie drogami natury"
     },
     {
       "id": "b",
       "text": "proces zasiedlania jamy ustnej noworodka odbywający się po porodzie zakończonym cięciem cesarskim"
     },
     {
       "id": "c",
       "text": "proces oddziaływania między mikroorganizmem a podłożem"
     },
     {
       "id": "d",
       "text": "określa tempo zasiedlania jamy ustnej przez paciorkowce"
     },
     {
       "id": "e",
       "text": "tłumaczy proces próchnicy"
     }
   ]'::jsonb,
 'c',
 '**Teoria DLVO** (**D**erjaguin-**L**andau-**V**erwey-**O**verbeek) — Q12 z 2023. Opisuje **adhezję cząstek koloidalnych (w tym bakterii) do powierzchni** jako wypadkową dwóch sił: **(1)** *przyciągających* sił van der Waalsa (krótki zasięg, ~1 nm) i **(2)** *odpychających* sił elektrostatycznych (oba obiekty — bakteria i szkliwo — zwykle naładowane ujemnie). Bakteria pokonuje barierę odpychania na dystansie ~10-20 nm dzięki adhezynom (białkom fimbrialnym wiążącym do osłonki nabytej). To stadium **odwracalnej adhezji** (faza 1 tworzenia biofilmu — Q29/2023). Pułapki: **(A, B)** *zasiedlanie noworodka* — proces transmisji mikrobioty od matki (poród naturalny vs cesarka), nie ma związku z DLVO. **(D)** *tempo zasiedlania* — kinetyka, nie fizyka adhezji. **(E)** *próchnica* — DLVO opisuje krok 1 (adhezję), nie cały proces próchnicy.',
 'e_mju_zal_2019'),

('mju-zal-130', 'MJU-ZAL',
 'U 40-letniego pacjenta po leczeniu immunosupresyjnym stwierdzasz obecność białego nalotu na powierzchni błony śluzowej policzków i języka. Pobrany wymaz najlepiej posiać na podłoże:',
 '[
     {
       "id": "a",
       "text": "agar czekoladowy"
     },
     {
       "id": "b",
       "text": "agar z krwią"
     },
     {
       "id": "c",
       "text": "Löwensteina-Jensena"
     },
     {
       "id": "d",
       "text": "Sabourauda"
     },
     {
       "id": "e",
       "text": "Chapmana"
     }
   ]'::jsonb,
 'd',
 '**Biały nalot na śluzówce u pacjenta immunosupresyjnego** = **kandydoza rzekomobłoniasta** (*pseudomembranous candidiasis*, *thrush*) — ***Candida albicans*** (lub *C. glabrata*, *C. krusei*, *C. auris*). Drożdżaki to **grzyby**, więc podłoże specjalistyczne: **Sabouraud** (D) — niskie pH (5,6), wysoka zawartość glukozy, antybiotyki bakteriostatyczne (chloramfenikol/gentamycyna) — selekcjonuje grzyby przeciw bakteriom (Q44 z 2023). Pułapki: **(A) agar czekoladowy** — dla *Haemophilus*, *Neisseria* (Q106). **(B) agar z krwią** — uniwersalny dla większości bakterii. **(C) Löwenstein-Jensen** — dla prątków (Q46 z 2023). **(E) Chapman** — dla gronkowców (Q104, Q105). Wszystkie inne to **bakterie** — nie pomogą w diagnostyce grzybiczej. Klinicznie: leczenie kandydozy → nystatyna miejscowo, flukonazol systemowo; korekta immunosupresji jeśli możliwa.',
 'e_mju_zal_2019'),

('mju-zal-131', 'MJU-ZAL',
 'Wskaż prawdziwe zdanie dotyczące środków stosowanych do zwalczania próchnicy:',
 '[
     {
       "id": "a",
       "text": "w niskich wartościach pH bakterie są mniej wrażliwe na działanie związków fluoru"
     },
     {
       "id": "b",
       "text": "najskuteczniejszym sposobem profilaktyki próchnicy jest zastąpienie w diecie sacharozy sorbitolem"
     },
     {
       "id": "c",
       "text": "najefektywniejsze w zwalczaniu próchnicy są antybiotyki β-laktamowe"
     },
     {
       "id": "d",
       "text": "zmniejszenie produkcji kwasów przez paciorkowce zmienne może być spowodowane zastosowaniem zarówno chlorheksydyny, jak i związków fluoru"
     },
     {
       "id": "e",
       "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
     }
   ]'::jsonb,
 'd',
 '**Chlorheksydyna i fluor** — dwa pillary chemicznej profilaktyki próchnicy, oba **redukują produkcję kwasów** przez *S. mutans*: **(1) Fluor** (Q91 z 2022) — hamuje enolazę (glikoliza), PEP-PTS (transport cukrów), syntezę glikogenu. **(2) Chlorheksydyna** — biguanid kationowy, niszczy błonę cytoplazmatyczną bakterii Gram+, hamuje metabolizm i adhezję; *„złoty standard”* płukania w periodontologii (0,12-0,2%). Pułapki: **(A) odwrócenie** — w **niskim pH fluor jest BARDZIEJ aktywny** (HF, niezdysocjowany kwas fluorowodorowy, przenika błonę cytoplazmatyczną; w cytoplazmie pH wzrasta → dysocjacja → F- pułapkuje H+ co osłabia bakterię). **(B) sorbitol** — niefermentowalny, ale tylko *pasywny zamiennik*; **ksylitol** (Q80 z 2022) jest aktywny inhibicyjnie, sorbitol nie. **(C) antybiotyki β-laktamowe** — absurd; próchnicę leczy się higieną + fluorem + chlorheksydyną + dietą, antybiotyki nieskuteczne (biofilm + dysbioza populacji).',
 'e_mju_zal_2019'),

('mju-zal-132', 'MJU-ZAL',
 'Wskaż, które powierzchnie zębów są najbardziej podatne na próchnicę:',
 '[
     {
       "id": "a",
       "text": "powierzchnie styczne zębów żuchwy"
     },
     {
       "id": "b",
       "text": "powierzchnie żujące trzonowców"
     },
     {
       "id": "c",
       "text": "powierzchnie językowe zębów żuchwy"
     },
     {
       "id": "d",
       "text": "powierzchnie językowe zębów szczęki górnej"
     },
     {
       "id": "e",
       "text": "powierzchnie policzkowe zębów szczęki górnej"
     }
   ]'::jsonb,
 'b',
 'Powtórka z 2022 (Q77) — **powierzchnie żujące (okluzyjne) trzonowców** są najbardziej kariogenne z trzech powodów: **(1) głębokie bruzdy i dołki** (*fissure caries*) — fizyczna nisza dla *S. mutans* niedostępna dla szczotki ani języka; **(2) długi okres dojrzewania szkliwa po wyrznięciu** (~2-3 lata) — *posteruptywna dojrzewałość* — świeże szkliwo bardziej porowate; **(3) położenie z tyłu łuku** — pacjenci źle szczotkują tylne zęby. Hierarchia podatności: **żujące > styczne > pozostałe**. *Powierzchnie styczne* (A, *aproksymalne*) — drugie w kolejności (Q14 z 2023 — *Actinomyces*-dominacja). *Powierzchnie językowe i policzkowe* (C, D, E) — najlepiej obmywane przez ślinę i ruchy mięśni → najmniejsze ryzyko. Profilaktyka: **lakowanie bruzd** (sealants) na pierwszych i drugich trzonowcach świeżo wyrzniętych — najskuteczniejsza metoda zapobiegania.',
 'e_mju_zal_2019'),

('mju-zal-133', 'MJU-ZAL',
 'Ryzyko rozwinięcia próchnicy szkliwa:',
 '[
     {
       "id": "a",
       "text": "jest wyższe u osób starszych niż u młodzieży"
     },
     {
       "id": "b",
       "text": "rośnie proporcjonalnie do ilości spożywanych pokarmów z dużą zawartością sacharozy"
     },
     {
       "id": "c",
       "text": "maleje wraz ze spadkiem pH w jamie ustnej"
     },
     {
       "id": "d",
       "text": "jest niższe u osób z zespołem Sjögrena"
     },
     {
       "id": "e",
       "text": "jest wyższe u osób podczas antybiotykoterapii"
     }
   ]'::jsonb,
 'b',
 '**Próchnica szkliwa** = funkcja **częstości spożywania sacharozy** (Q6 z 2023 — sacharoza to *arch-villain*). Każdy kontakt z cukrem → **krzywa Stephana**: spadek pH płytki poniżej krytycznej wartości 5,5 przez ~30-60 min → demineralizacja. Wzór ryzyka: **liczba ekspozycji × ich częstość >> ilość jednorazowa**. To dlatego *5 cukierków przez dzień* jest groźniejsze niż *1 cukierek + 1 odpowiednia higiena*. Pułapki — wszystkie odwrócenia: **(A)** *starsi* — większe ryzyko **próchnicy korzenia** (Q7/2023), ale nie szkliwa; szkliwo dojrzewa, staje się **bardziej oporne** z wiekiem (większa krystaliczność, mniej węglanu). **(C) odwrócenie** — niskie pH **rozpuszcza** szkliwo, zwiększa ryzyko, nie zmniejsza! **(D) odwrócenie** — *Sjögren* powoduje kserostomię (Q9/2023) → **wyższe** ryzyko, nie niższe. **(E) antybiotykoterapia** — może zaburzać mikrobiotę, ale nie zwiększa bezpośrednio ryzyka próchnicy (poza długoterminową dysbiozą).',
 'e_mju_zal_2019'),

('mju-zal-134', 'MJU-ZAL',
 'Wśród wymienionych poniżej wskaż prawidłowe zestawienie cech morfologicznych i biochemicznych z gatunkiem drobnoustroju:',
 '[
     {
       "id": "a",
       "text": "Porphyromonas gingivalis -- Gram-dodatnie ziarniakopałeczki, które cechują się zdolnością pełzania"
     },
     {
       "id": "b",
       "text": "Lactobacillus acidophilus -- Gram-ujemne, alfa-hemolizujące, katalazododatnie ziarniaki wytwarzające spory"
     },
     {
       "id": "c",
       "text": "Streptococcus mutans -- bezwzględnie beztlenowe, nitkowate bakterie, które są często gramzmienne"
     },
     {
       "id": "d",
       "text": "Actinomyces israelii -- Gram-dodatnie bakterie sacharolityczne, które wytwarzają zielonożółty pigment"
     },
     {
       "id": "e",
       "text": "Corynebacterium matruchotii -- Gram-dodatnie bakterie, posiadające długie włókienka wyrastające na zewnątrz krótkich, grubych, pałeczkowatych komórek"
     }
   ]'::jsonb,
 'e',
 '***Corynebacterium matruchotii*** ma charakterystyczny **morfologiczny wygląd ”testu rurki probówkowej”** (*test tube brush*) — krótkie, grube pałeczki Gram+ z **długimi włókienkami** wyrastającymi na zewnątrz, dające w mikroskopie obraz przypominający szczotkę do mycia probówek. To unikalna cecha różnicująca w mikroskopii biofilmu. Pozostałe opisy to **klasyczne odwrócenia cech** (zgodnie z regułą *jeden niuans*): **(A) P. gingivalis** — **Gram-UJEMNE pałeczki**, nie *Gram(+) ziarniakopałeczki*; nie pełza (nieruchliwa). **(B) L. acidophilus** — **Gram-DODATNIE pałeczki, katalaza-UJEMNE**, **bez spor** (Lactobacillus nie wytwarza przetrwalników!). **(C) S. mutans** — **fakultatywny tlenowiec, ziarniak**, NIE *beztlenowy nitkowaty gramzmienny*. **(D) A. israelii** — **nie wytwarza zielonożółtego pigmentu** (to *N. subflava* — Q18 z 2023); jest sacharolityczna ale pigmentu brak. Klucz: każda wadliwa opcja ma odwrócone **2-3 cechy** naraz — najsilniejsza pułapka typu *pakiet bzdur*.',
 'e_mju_zal_2019'),

('mju-zal-135', 'MJU-ZAL',
 'Najczęstsza odmiana promienicy, odpowiadająca za 50-70% przypadków choroby to:',
 '[
     {
       "id": "a",
       "text": "promienica brzuszna"
     },
     {
       "id": "b",
       "text": "promienica szyjno-twarzowa"
     },
     {
       "id": "c",
       "text": "promienica piersiowa"
     },
     {
       "id": "d",
       "text": "promienica opon mózgowo-rdzeniowych"
     },
     {
       "id": "e",
       "text": "promienica rozsiana"
     }
   ]'::jsonb,
 'b',
 '**Promienica szyjno-twarzowa** (*cervicofacial actinomycosis*) — **50-70%** wszystkich przypadków promienicy (Q28 z 2023, Q52 z 2022). Patogeneza: ***Actinomyces israelii*** (komensal jamy ustnej, Gram+ pałeczka beztlenowa nitkowata) wnika w tkanki przez **uszkodzenia** — ekstrakcje zębów, urazy, próchnica głęboka, zabiegi stomatologiczne. Klinicznie: **przewlekły obrzęk** okolicy żuchwowo-szyjnej (*„lumpy jaw”*), **liczne przetoki** z **żółtawymi ziarnami siarkowymi** w wydzielinie. Lokalizacje: kąt żuchwy, okolica skroniowa, dół zaszczękowy. Pozostałe odmiany: **(A)** *brzuszna* (~20%) — po appendektomii, dziurawienie jelita. **(C)** *piersiowa* (~15%) — aspiracja drobnoustrojów do płuc. **(D, E)** *OUN, rozsiana* — rzadkie. Leczenie: **penicylina** długoterminowo (kilka miesięcy) + drenaż ropni. Klucz mnemoniczny: *promienica = szyja-brzuch-pierś w kolejności częstości*.',
 'e_mju_zal_2019'),

('mju-zal-136', 'MJU-ZAL',
 'Proteazy IgA, pile, lipooligosacharyd to czynniki zjadliwości wytwarzane przez:',
 '[
     {
       "id": "a",
       "text": "Moraxella catarrhalis"
     },
     {
       "id": "b",
       "text": "Veillonella parvula"
     },
     {
       "id": "c",
       "text": "Haemophilus influenzae"
     },
     {
       "id": "d",
       "text": "Neisseria meningitidis"
     },
     {
       "id": "e",
       "text": "Neisseria gonorrhoeae"
     }
   ]'::jsonb,
 'e',
 '***Neisseria gonorrhoeae*** (gonokoki) — patogen rzeżączki, ma **trzy klasyczne czynniki zjadliwości**: **(1) Proteazy IgA1** — specyficzne enzymy rozkładające ludzką IgA1 (główne przeciwciało śluzówkowe) → unika immune exclusion. **(2) Pile (fimbrie)** — białkowe wypustki do adhezji do nabłonka urogenitalnego/spojówkowego; podlegają **zmienności antygenowej** (rearanżacje genu pilS/pilE) co utrudnia odpowiedź immunologiczną. **(3) LOS (lipooligosacharyd)** — odmiana LPS bez antygenu O-specyficznego, ale z silnym lipidem A → endotoksyna, aktywuje cytokiny (gorączka, zapalenie). Również *N. meningitidis* (D) ma te trzy cechy, ale klinicznie kontekst pytania (proteaza IgA = najbardziej kojarzona z rzeżączką STD) wskazuje na **gonorrhoeae**. *Moraxella catarrhalis* (A) — produkuje β-laktamazy (Q67/2022), ale nie ten profil. *Veillonella* (B) i *Haemophilus* (C) — różne czynniki zjadliwości.',
 'e_mju_zal_2019'),

('mju-zal-137', 'MJU-ZAL',
 'Który z wymienionych enzymów wytwarzanych przez bakterie nie przyczynia się do osłabienia spójności tkanek przyzębia:',
 '[
     {
       "id": "a",
       "text": "peptydaza"
     },
     {
       "id": "b",
       "text": "hialuronidaza"
     },
     {
       "id": "c",
       "text": "glukozylotransferaza"
     },
     {
       "id": "d",
       "text": "chondroitynosulfataza"
     },
     {
       "id": "e",
       "text": "prawidłowe odpowiedzi to A i C"
     }
   ]'::jsonb,
 'c',
 '**Glukozylotransferaza (GTF)** *S. mutans* **buduje** matrycę biofilmu (glukany z sacharozy — Q6, Q23, Q33 z 2023), NIE niszczy tkanek przyzębia. To enzym **konstrukcyjny**, nie destrukcyjny. Stąd **C** — nie przyczynia się do osłabienia spójności tkanek. Pozostałe enzymy **faktycznie niszczą** tkanki przyzębia: **(A) Peptydazy** (m.in. gingipainy *P. gingivalis*) — rozkładają białka osłonki nabytej, kolagen, immunoglobuliny. **(B) Hialuronidaza** — degraduje kwas hialuronowy macierzy zewnątrzkomórkowej tkanek miękkich (*spreading factor* z *Streptococcus*, *Staphylococcus*). **(D) Chondroitynosulfataza** — rozkłada siarczany chondroityny w macierzy więzadeł ozębnej. Klucz dydaktyczny: GTF jest *pro-biofilmowa* (matryca → ochrona → trwałość), nie *pro-destrukcyjna* (kolagenoliza).',
 'e_mju_zal_2019'),

('mju-zal-138', 'MJU-ZAL',
 'Bakterie należące do rodzaju Veillonella są bezwzględnie beztlenowymi Gram-ujemnymi ziarenkowcami, często izolowanymi z jamy ustnej. Najczęściej spotykanym gatunkiem jest Veillonella parvula. Cechą charakterystyczną tego gatunku jest:',
 '[
     {
       "id": "a",
       "text": "wytwarzanie czynnika X"
     },
     {
       "id": "b",
       "text": "wytwarzanie czynnika indukującego epiteliotoksynę"
     },
     {
       "id": "c",
       "text": "przekształcanie kwasu mlekowego do kwasów: octowego i propionowego"
     },
     {
       "id": "d",
       "text": "przekształcanie kwasu pirogronowego do acetylo-CoA"
     },
     {
       "id": "e",
       "text": "przekształcanie kwasu mlekowego do kwasu akrylowego"
     }
   ]'::jsonb,
 'c',
 'Powtórka z 2022 (Q66) i 2023 (Q19) — ***Veillonella*** to **”uliczny śmieciarz”** jamy ustnej, fermentuje **kwas mlekowy** (produkowany przez *S. mutans*, *Lactobacillus*) do **kwasów: octowego i propionowego** + CO2 + H2. Metabolizm odbywa się przez **szlak metylomalonyl-CoA / sukcynian** (klasyczna fermentacja propionianowa). Sumarycznie: **redukcja najsilniejszego kariogennego kwasu** → potencjalna funkcja **anty-kariogenne** w biofilmie. Pułapki: **(A) czynnik X (hemina)** — produkuje gospodarz (z hemu), nie *Veillonella*; potrzebne dla *Haemophilus* (Q106). **(B) epiteliotoksyna** — niespecyficzny czynnik. **(D) pirogronian → acetylo-CoA** — ogólny szlak fermentacji glukozy w cyklu Krebsa, nie specyficzny dla *Veillonella* (która nie fermentuje glukozy w ogóle!). **(E) kwas akrylowy** — atypowy produkt, brak znaczenia klinicznego. Klucz: *Veillonella = lactate → acetate + propionate*.',
 'e_mju_zal_2019'),

('mju-zal-139', 'MJU-ZAL',
 'Do hodowli Bordetella pertussis najczęściej stosuje się:',
 '[
     {
       "id": "a",
       "text": "agar z mąką kukurydzianą"
     },
     {
       "id": "b",
       "text": "podłoże Robron"
     },
     {
       "id": "c",
       "text": "podłoże Bordeta-Gengou"
     },
     {
       "id": "d",
       "text": "podłoże Bairda-Parkera"
     },
     {
       "id": "e",
       "text": "bulion z żółcią"
     }
   ]'::jsonb,
 'c',
 '***Bordetella pertussis*** (krztusiec, *whooping cough*) — Gram(-) pałeczka, niezwykle wymagająca w hodowli. **Podłoże Bordet-Gengou** (1906) to klasyk — zawiera **ekstrakt ziemniaków + glicerol + krew baranią/króliczą + sole + agar**, niskie pH ~6,8. Kolonie *B. pertussis* rosną wolno (3-7 dni), drobne, błyszczące, *mercury-droplet appearance*. Klinicznie: diagnostyka rzadko hodowlana dzisiaj (bardzo wymagająca) — głównie **PCR z wymazu nosogardłowego** + serologia (anty-PT IgG). Pułapki: **(A) mąka kukurydziana** — *Candida albicans* (test germ tube i chlamydospor). **(B) Robron** — nazwa nietypowa, prawdopodobnie nieistniejąca pożywka standardowa. **(D) Baird-Parker** — gronkowce (selektor dla *S. aureus*, redukcja telluru → czarne kolonie). **(E) bulion z żółcią** — test selektywny dla *Streptococcus pneumoniae* lub *Salmonella* (bile broth).',
 'e_mju_zal_2019'),

('mju-zal-140', 'MJU-ZAL',
 'Bakterie te rosną w atmosferze tlenu z dodatkiem 5-10% CO2. Na agarze z krwią rosną w postaci białych, przejrzystych kolonii nie powodując hemolizy. Wewnętrzna struktura kolonii przypomina kształtem gwiazdę. Powyższy opis dotyczy:',
 '[
     {
       "id": "a",
       "text": "Haemophilus influenzae"
     },
     {
       "id": "b",
       "text": "Capnocytophaga gingivalis"
     },
     {
       "id": "c",
       "text": "Eikenella corrodens"
     },
     {
       "id": "d",
       "text": "Aggregatibacter actinomycetemcomitans"
     },
     {
       "id": "e",
       "text": "Bordetella pertussis"
     }
   ]'::jsonb,
 'd',
 '***Aggregatibacter actinomycetemcomitans*** — patognomoniczna **”gwiazda” w kolonii** (*star-shaped center*, *„dental burr”*) — Gram(-) pałeczka kapnofilna z charakterystycznym wzorem wzrostu, gdzie wewnątrz kolonii widoczne są radialne ”promienie” jak gwiazda (mikroskopowo). Dodatkowo: **kapnofil** (5-10% CO2) ✓, **brak hemolizy** ✓, kolonie **przejrzyste/białe**. Klinicznie: kluczowy patogen **dziecięcego/agresywnego periodontitis** (Q25 z 2023, Q112 — leukotoksyna niszczy neutrofile). Pułapki: **(A) Haemophilus influenzae** — kapnofil ✓, ale nie ma struktury gwiazdy; preferuje agar **czekoladowy**, nie krwawy. **(B) Capnocytophaga gingivalis** — *„capno”* = kapnofilna, ale tworzy **rozpełzające się** kolonie (*gliding motility*). **(C) Eikenella corrodens** — *corroding* = **wżerająca się** w agar (kolonie z zagłębieniami — Q125), inny obraz. **(E) Bordetella pertussis** — *„mercury droplet”*, nie gwiazda. Klucz: gwiazda w środku kolonii = ***AA***.',
 'e_mju_zal_2019'),

('mju-zal-141', 'MJU-ZAL',
 'Wskaż twierdzenie nieprawdziwe dotyczące Haemophilus spp.:',
 '[
     {
       "id": "a",
       "text": "niektóre gatunki mogą powodować chorobę przenoszoną drogą płciową"
     },
     {
       "id": "b",
       "text": "niektóre gatunki są otoczkowe"
     },
     {
       "id": "c",
       "text": "większość gatunków Haemophilus spp. posiada otoczkę"
     },
     {
       "id": "d",
       "text": "wytwarzają przetrwalniki"
     },
     {
       "id": "e",
       "text": "barwią się Gram-ujemnie i są nieruchliwe"
     }
   ]'::jsonb,
 'd',
 '***Haemophilus spp.*** **NIE wytwarza przetrwalników** — to Gram(-) pałeczki, a przetrwalniki są domeną tylko **dwóch rodzajów Gram-DODATNICH**: ***Bacillus*** (tlenowe — wąglik, *B. cereus*, *B. subtilis*) i ***Clostridium*** (beztlenowe — tężec, botulizm, *C. difficile*). Stąd opcja **D = NIEPRAWDA** = odpowiedź pytania. Pozostałe stwierdzenia prawdziwe: **(A)** *choroba STD* — ***Haemophilus ducreyi*** wywołuje **wrzód miękki** (*chancroid*, *ulcus molle*) — owrzodzenia narządów płciowych. **(B)** *niektóre gatunki otoczkowe* — *H. influenzae* typ b (Hib) ma otoczkę polirybityl-fosfanową (PRP) — cel szczepionki dla dzieci! **(C)** *większość ma otoczkę* — to słabsze stwierdzenie; *H. influenzae* dzieli się na otoczkowe (a-f, w tym Hib) i nieotoczkowe (NTHi, częstsze w dorosłych). **(E)** Gram(-), nieruchliwe ✓. Klucz: tylko *Bacillus* i *Clostridium* mają przetrwalniki — reszta NIE.',
 'e_mju_zal_2019'),

('mju-zal-142', 'MJU-ZAL',
 'Proces tyndalizacji:',
 '[
     {
       "id": "a",
       "text": "został zaprojektowany do skutecznej inaktywacji wirusów"
     },
     {
       "id": "b",
       "text": "służy do oceny zawiesiny bakteryjnej"
     },
     {
       "id": "c",
       "text": "wykorzystuje możliwość kiełkowania przetrwalników bakteryjnych w optymalnych warunkach środowiska"
     },
     {
       "id": "d",
       "text": "polega tylko na trzykrotnym podgrzaniu pożywki bakteryjnej w temperaturze około 80°C"
     },
     {
       "id": "e",
       "text": "polega na jednorazowym dwugodzinnym podgrzaniu roztworu do temperatury 80°C"
     }
   ]'::jsonb,
 'c',
 '**Tyndalizacja** (*fractional sterilization*, Tyndall 1875) — **frakcjonowane ogrzewanie z przerwami** w temperaturze poniżej wrzenia (60-100°C, np. **80-100°C przez 30 min**), powtarzane **3 razy w odstępach 24h**. **Mechanizm — to klucz**: pierwsze ogrzewanie zabija **formy wegetatywne**; przerwa daje czas **przetrwalnikom na wykiełkowanie** w optymalnych warunkach (T pokojowa, wilgotność, składniki odżywcze pożywki) → formy wegetatywne po kiełkowaniu; kolejne ogrzewania zabijają te nowo wykiełkowane bakterie. Stąd **C** — *wykorzystuje kiełkowanie przetrwalników* to istota metody. Pułapki: **(A)** *wirusy* — tyndalizacja głównie eliminuje bakterie/spory, nie wirusy. **(B)** *ocena zawiesiny* — to coś innego (np. McFarland, OD600), nie tyndalizacja. **(D)** *„tylko trzykrotne”* — niekompletne, brak wzmianki o **przerwach** (kluczowych). **(E)** *jednorazowe ogrzewanie* — to **pasteryzacja**, nie tyndalizacja. Klucz: tyndalizacja = **3 × ogrzewanie + 2 × przerwa**.',
 'e_mju_zal_2019'),

('mju-zal-143', 'MJU-ZAL',
 'Skuteczny proces mycia zanieczyszczonych narzędzi chirurgicznych przed ich sterylizacją polega na:',
 '[
     {
       "id": "a",
       "text": "umieszczeniu ich w 96% alkoholu etylowym"
     },
     {
       "id": "b",
       "text": "umieszczeniu ich we wrzącej wodzie"
     },
     {
       "id": "c",
       "text": "umieszczeniu ich w 90% izopropanolu"
     },
     {
       "id": "d",
       "text": "zastosowaniu zimnych wodnych roztworów myjących"
     },
     {
       "id": "e",
       "text": "zastosowaniu przed właściwym procesem mycia inkubacji w suszarce w temperaturze 180°C"
     }
   ]'::jsonb,
 'd',
 '**Mycie przed sterylizacją** to fundamentalny krok dekontaminacji (Q4 z 2023) — używa się **ZIMNYCH wodnych roztworów myjących** z **enzymami proteolitycznymi** (proteazy, lipazy) i **detergentami** (środki powierzchniowo-czynne, *surfactants*). Kluczowe: **temperatura <40°C** — wysoka temperatura **denaturuje białka** (krew, ślinę, tkanki) → trwale przyklejają się do powierzchni narzędzi, niemożliwe do usunięcia. Stąd zasada: ”nigdy gorąca woda na świeże białka”. Pułapki: **(A, C) alkohole** — denaturują i utrwalają białka, nie myją. **(B) wrząca woda** — fatalne (białka się przykleją na zawsze; klinika: krew zaschnięta na wiertłach → nieusuwalna). **(E) 180°C suszarka** — to sterylizacja sucha (Q3/2023), nie mycie. Klucz kliniczny: **zimne, enzymatyczne, ultradźwiękowe mycie** → potem dezynfekcja → potem sterylizacja. Sekwencja jest święta.',
 'e_mju_zal_2019'),

('mju-zal-144', 'MJU-ZAL',
 'Sterylizacja to:',
 '[
     {
       "id": "a",
       "text": "monitorowany proces skutecznej inaktywacji drobnoustrojów"
     },
     {
       "id": "b",
       "text": "proces wykorzystujący tylko parę wodną nasyconą o temperaturze 121°C"
     },
     {
       "id": "c",
       "text": "proces dekantacji w ciśnieniu atmosferycznym"
     },
     {
       "id": "d",
       "text": "ogrzewanie narzędzi w temperaturze 80°C"
     },
     {
       "id": "e",
       "text": "proces polewania ran roztworem dezynfekującym"
     }
   ]'::jsonb,
 'a',
 '**Sterylizacja** — definicja ogólna: ***monitorowany* proces *skutecznej* inaktywacji drobnoustrojów** (wszystkich form życia, w tym **przetrwalników**). To kluczowe odróżnienie od **dezynfekcji** (formy wegetatywne, nie przetrwalniki). Wymogi: **(1) monitorowany** — kontrola fizyczna (wydruki cyklu), chemiczna (wskaźniki, Bowie-Dick), biologiczna (spory *G. stearothermophilus*); **(2) skuteczny** — *Sterility Assurance Level (SAL) 10⁻⁶* (1 na milion produktów może zawierać żywą bakterię). Stąd **A** = uniwersalna definicja. Pułapki: **(B)** *tylko para 121°C* — za wąskie; sterylizacja może być parowa (121/134°C), suchym ciepłem (160-180°C), tlenkiem etylenu, plazmą, radiacją γ, filtracją (Q3/2023, Q22/2022). **(C)** *dekantacja* — to po prostu zlewanie cieczy, nie sterylizacja. **(D) 80°C** — to *pasteryzacja*, niewystarczająca dla przetrwalników. **(E)** *polewanie ran* — to antyseptyka.',
 'e_mju_zal_2019'),

('mju-zal-145', 'MJU-ZAL',
 'Aseptyka to:',
 '[
     {
       "id": "a",
       "text": "oczyszczenie rany z zastosowaniem roztworu dezynfekującego"
     },
     {
       "id": "b",
       "text": "tworzenie barier między strefą skażoną i nieskażoną"
     },
     {
       "id": "c",
       "text": "inaktywacja drobnoustrojów w odpadach szpitalnych"
     },
     {
       "id": "d",
       "text": "niszczenie drobnoustrojów w zakażonym organizmie"
     },
     {
       "id": "e",
       "text": "określenie opisujące proces niszczenia drobnoustrojów w sepsie"
     }
   ]'::jsonb,
 'b',
 '**Aseptyka** (*a-septicus* = bez septyki, bez gnicia) = **postępowanie zapobiegawcze** — tworzenie i utrzymywanie środowiska **wolnego od drobnoustrojów**: **bariery sterylne**, jednorazowe rękawiczki, maski, fartuchy, sterylne pola operacyjne, *no-touch technique*. To podejście **proaktywne** — zapobiega kontaminacji *zanim do niej dojdzie*. Vs **Antyseptyka** = **postępowanie reaktywne** na zakażonej tkance/ranie (alkohol, jodyna, chlorheksydyna na skórze, błonach). Vs **Dezynfekcja** = inaktywacja drobnoustrojów na powierzchniach martwych (narzędzia, podłogi). Vs **Sterylizacja** = pełna eliminacja, w tym spór (Q144). Pułapki: **(A)** *oczyszczenie rany* — to **antyseptyka** (nie aseptyka). **(C)** *odpady* — *dezynfekcja* odpadów szpitalnych (autoklawowanie odpadów medycznych). **(D)** *niszczenie w organizmie* — to **antybiotykoterapia/leczenie**. **(E)** *sepsa* — to klinika ciężkiego zakażenia, nie procedura. Klucz: aseptyka = bariery, prewencja, sterylne pole; antyseptyka = działanie na tkance.',
 'e_mju_zal_2019'),

('mju-zal-146', 'MJU-ZAL',
 'Inaktywację prionów na powierzchni możemy przeprowadzić stosując:',
 '[
     {
       "id": "a",
       "text": "wodę utlenioną"
     },
     {
       "id": "b",
       "text": "70% alkohol etylowy"
     },
     {
       "id": "c",
       "text": "96% alkohol etylowy"
     },
     {
       "id": "d",
       "text": "10% roztwór KOH"
     },
     {
       "id": "e",
       "text": "formalinę"
     }
   ]'::jsonb,
 'd',
 '**Priony** (PrPSc — Q46 z 2023) to **najoporniejsze czynniki zakaźne** — brak kwasu nukleinowego, struktura β-arkusza odporna na konwencjonalne metody. Standardowo używa się **silnych zasad** denaturujących białka: **NaOH 1-2M** (najczęściej) lub **KOH 1-2M** (~10% roztwór) — alkaliczna hydroliza wiązań peptydowych niszczy strukturę PrPSc. Alternatywnie: **podchloryn sodu (NaOCl) 2%** lub kombinacja **134°C × 60min + alkaliczne mycie** (Q46/2023). Stąd **D = 10% KOH** zgodnie z kluczem 2019. Pułapki: **(A) woda utleniona (H2O2)** — utleniacz, działa na komórki, ale słabo na priony (nie denaturuje β-arkusza). **(B, C) alkohole** — utrwalają priony, **nie inaktywują**! (klasyczna pułapka — alkohole działają na otoczki lipidowe, ale nie na priony). **(E) formalina** — utrwalacz histopatologiczny, **stabilizuje** PrPSc (nie inaktywuje!) — kliniczna konsekwencja: tkanki utrwalone formaliną u pacjenta z CJD pozostają zakaźne. Klucz: priony = **zasada (NaOH/KOH) lub autoklaw 134°C × 60min**, nigdy alkohol/formalina.',
 'e_mju_zal_2019'),

('mju-zal-147', 'MJU-ZAL',
 'W autoklawie najczęściej jako czynnik sterylizujący stosuje się:',
 '[
     {
       "id": "a",
       "text": "ogrzane powietrze do temperatury 121°C"
     },
     {
       "id": "b",
       "text": "przegrzaną parę wodną"
     },
     {
       "id": "c",
       "text": "mieszaninę powietrza z parą wodną"
     },
     {
       "id": "d",
       "text": "nasyconą parę wodną"
     },
     {
       "id": "e",
       "text": "wilgotne powietrze wcześniej ogrzane do temperatury 121°C"
     }
   ]'::jsonb,
 'd',
 '**Autoklaw** = sterylizacja **nasyconą parą wodną** pod ciśnieniem. Klucz fizyczny: **para nasycona** to para w **równowadze termodynamicznej z wodą ciekłą** w danej temperaturze — *maksymalna* gęstość pary, jaką można osiągnąć przy danym ciśnieniu. To krytyczne, bo: **(1)** kondensacja pary na zimnym narzędziu oddaje **ciepło utajone** (~2260 kJ/kg) — błyskawiczne ogrzanie do T pary; **(2)** woda penetruje pory, materiały, opakowania; **(3)** zwilgocenie zwiększa skuteczność denaturacji białek bakterii. Parametry: **121°C × 15-30 min** (1 atm nadciśnienia) lub **134°C × 3-7 min** (2 atm nadciśnienia). Pułapki: **(A) ogrzane powietrze 121°C** — to opis **sterylizacji suchej** (ale w niższej T niż klasyczne 160-180°C, więc tu absurd). **(B) para przegrzana** (*superheated steam*) — *paradoksalnie* **gorzej steryluje**! Przegrzana = bez kropli wody = niska gęstość, słaba penetracja, nie kondensuje na narzędziach. To dlatego autoklawy mają precyzyjny pomiar nasycenia. **(C, E)** mieszaniny i powietrze — air pockets w autoklawie to *defekt*, nie standard.',
 'e_mju_zal_2019'),

('mju-zal-148', 'MJU-ZAL',
 'Która z poniższych cząsteczek w procesie dezynfekcji nie pełni roli utleniacza?',
 '[
     {
       "id": "a",
       "text": "nadtlenek wodoru"
     },
     {
       "id": "b",
       "text": "fenol"
     },
     {
       "id": "c",
       "text": "jod"
     },
     {
       "id": "d",
       "text": "podchloryn sodu"
     },
     {
       "id": "e",
       "text": "KMnO4"
     }
   ]'::jsonb,
 'b',
 '**Fenol (C6H5OH)** = klasyczny **denaturant białek i lipidów** — niszczy bakterie przez **uszkodzenie błony cytoplazmatycznej** (precypituje białka, rozpuszcza fosfolipidy). NIE jest utleniaczem! Mechanizm fenolu: penetruje błonę, przerywa jej integralność, wycieka cytoplazma, śmierć komórki. Pochodne (chlorofenole, krezole) mają wyższą aktywność. Pozostałe to **klasyczne utleniacze**: **(A) H2O2** — generuje wolne rodniki (•OH, najsilniejszy utleniacz biologiczny) — utlenia tłuszcze, białka, DNA bakterii. **(C) Jod** (I2 → I- + I+) — utleniacz halogenowy, jodynuje tyrozyny w białkach. **(D) Podchloryn sodu (NaOCl)** — w wodzie tworzy **HOCl** (kwas podchlorawy, ~80× silniejszy niż OCl- — Q76 z 2022, pH-dependent activity), aktywne utlenianie. **(E) KMnO4** — nadmanganian potasu, silny utleniacz (Mn⁷⁺ → Mn²⁺), historyczne zastosowanie antyseptyczne. Klucz: fenol = denaturacja, reszta = utlenianie.',
 'e_mju_zal_2019'),

('mju-zal-149', 'MJU-ZAL',
 'Produkt metabolizmu bakterii w największym stopniu odpowiedzialny za demineralizację szkliwa to:',
 '[
     {
       "id": "a",
       "text": "kwas masłowy"
     },
     {
       "id": "b",
       "text": "kwas octowy"
     },
     {
       "id": "c",
       "text": "kwas ortofosforowy (V)"
     },
     {
       "id": "d",
       "text": "kwas mlekowy"
     },
     {
       "id": "e",
       "text": "kwas propionowy"
     }
   ]'::jsonb,
 'd',
 '**Kwas mlekowy** (C3H6O3) = **kluczowy demineralizator szkliwa** — produkt fermentacji **homolaktycznej** *Streptococcus mutans* i *Lactobacillus*. Cechy: **(1)** mocny kwas organiczny (pKa = 3,86 — najmocniejszy z fermentacyjnych kwasów), **(2)** rozpuszcza hydroksyapatyt (Ca10(PO4)6(OH)2) przy **pH <5,5** (krytyczna wartość Stephana), **(3)** dyfunduje przez biofilm i porowate szkliwo, **(4)** chelatuje wapń. Klasyczna **krzywa Stephana**: pobranie cukru → spadek pH w 5-10 min do nadiru ~4,5 (utrzymuje się 20-40 min) → powrót do baseline po ~60 min. Pułapki — *słabsze kwasy*: **(A) kwas masłowy** (pKa 4,82), **(B) octowy** (4,76), **(E) propionowy** (4,87) — produkty Veillonella i innych beztlenowców, ale **słabsze**, mniej kariogenne. **(C) kwas ortofosforowy** — to silny kwas mineralny (z fosforanu trójwapniowego rozpuszczonego), używany w stomatologii (37% etching), ale **NIE produkowany metabolicznie** w jamie ustnej. Klucz: laktacydoza = próchnica.',
 'e_mju_zal_2019'),

('mju-zal-150', 'MJU-ZAL',
 'Wskaż zdanie fałszywe dotyczące próchnicy:',
 '[
     {
       "id": "a",
       "text": "próchnica korzeni częściej dotyczy osób starszych niż dzieci"
     },
     {
       "id": "b",
       "text": "demineralizacja szkliwa jest procesem poprzedzającym rozwój próchnicy"
     },
     {
       "id": "c",
       "text": "w procesie próchnicy gładkich powierzchni zębów wykazano decydującą rolę Streptococcus mitis"
     },
     {
       "id": "d",
       "text": "próchnica zębów jest chorobą wywoływaną przez mikroorganizmy wchodzące w skład naturalnej flory jamy ustnej"
     },
     {
       "id": "e",
       "text": "kwaśne środowisko jamy ustnej sprzyja rozwojowi próchnicy"
     }
   ]'::jsonb,
 'c',
 '**Decydującą rolę w próchnicy gładkich powierzchni zębów** odgrywa ***Streptococcus mutans*** (Q128), **NIE *S. mitis***. *S. mitis* to **pionier ZDROWEJ płytki** (grupa mitis: *S. oralis*, *S. sanguinis*, *S. mitis*, *S. gordonii* — Q11 z 2023) — paciorkowce zieleniące, kwasowrażliwe, NIE produkujące glukanów. Stąd **C** to **odwrócenie prawdy** = fałszywe zdanie = odpowiedź na pytanie. Mechanizm: *S. mutans* dzięki GTF tworzy **nierozpuszczalne glukany** (mutany) z sacharozy → matryca przylegania do **gładkich powierzchni** (które bez sacharozy są niedostępne dla bakterii). Bez glukanów *S. mutans* nie kolonizuje gładkich powierzchni. Pozostałe zdania prawdziwe: **(A)** próchnica korzeni — seniorzy (Q7/2023). **(B)** demineralizacja poprzedza ubytek (faza biała → brązowa → ubytek). **(D)** próchnica = choroba komensali (*S. mutans*, *Lactobacillus* są częścią normalnej flory, tylko w warunkach dysbiozy stają się patogenne). **(E)** kwasy → demineralizacja (Q149).',
 'e_mju_zal_2019');

-- AKTUALIZACJA LICZNIKA QUESTION_COUNT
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

-- KONIEC BATCHA: e_mju_zal_2019 (B -- pytania 26-50 ze zrodla)
-- 25 pytan
