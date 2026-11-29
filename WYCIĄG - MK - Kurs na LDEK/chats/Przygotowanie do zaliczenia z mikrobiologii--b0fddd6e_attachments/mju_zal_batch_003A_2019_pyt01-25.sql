-- ============================================================
-- BATCH: e_mju_zal_2019 (A -- pytania 1-25 ze zrodla)
-- IDs:   mju-zal-101 ... mju-zal-125
-- Topic: MJU-ZAL (Zaliczenie calosciowe) -- JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Zrodlo: Egzamin MJU 2019 (pytania 1-25)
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

('mju-zal-101', 'MJU-ZAL',
 'Wskaż etap w powstawaniu biofilmu bakteryjnego dla którego charakterystyczna jest wzmożona synteza EPS (substancji polimerycznych wydzielanych zewnątrzkomórkowo):',
 '[
     {
       "id": "a",
       "text": "adhezja odwracalna mikroorganizmów"
     },
     {
       "id": "b",
       "text": "adhezja nieodwracalna mikroorganizmów"
     },
     {
       "id": "c",
       "text": "tworzenie mikrokolonii i dojrzewanie biofilmu"
     },
     {
       "id": "d",
       "text": "dyspersja i migracja komórek z biofilmu"
     },
     {
       "id": "e",
       "text": "w trakcie tworzenia biofilmu nie dochodzi do produkcji EPS"
     }
   ]'::jsonb,
 'c',
 '**EPS (extracellular polymeric substances)** to ”cement” biofilmu — głównie **polisacharydy** (np. glukany *S. mutans*, alginat *P. aeruginosa*) + **białka, eDNA, lipidy**. Faza **tworzenia mikrokolonii i dojrzewania** (faza 3-4 z 5; Q29 z 2023) to moment, gdy bakterie ”przykryte” warstwą EPS przechodzą z trybu *planktonicznego* na *sesyjny* — uruchamiają geny syntezy macierzy regulowane przez **quorum sensing** (Q30/2023). Wtedy powstaje charakterystyczna struktura 3D z kanałami wodnymi. Pułapki: **(A, B)** *adhezja* — komórki dopiero przyklejają się, EPS produkcja minimalna. **(D)** *dyspersja* — odwrotnie, EPS jest **rozkładany** enzymatycznie (dispersin B, alginat-liaza), by uwolnić komórki ”wzbogacone” dla nowych nisz. **(E)** absurd — EPS to ”skin biofilm”.',
 'e_mju_zal_2019'),

('mju-zal-102', 'MJU-ZAL',
 'Który z wymienionych procesów nie jest obserwowany wśród komórek bakterii zasiedlających strukturę wewnętrzną biofilmu?',
 '[
     {
       "id": "a",
       "text": "zahamowanie produkcji flageliny"
     },
     {
       "id": "b",
       "text": "zahamowanie aktywności beztlenowych szlaków metabolicznych"
     },
     {
       "id": "c",
       "text": "zahamowanie syntezy fosfolipazy C"
     },
     {
       "id": "d",
       "text": "zahamowanie syntezy toksyn"
     },
     {
       "id": "e",
       "text": "aktywacja syntezy enzymów rozkładających antybiotyki"
     }
   ]'::jsonb,
 'b',
 'Wnętrze biofilmu (głębokie warstwy) to **strefa silnie redukcyjna i hipoksyjna** — gradient tlenu spada od powierzchni (~150 µM) do zera w głębi (już >100 µm w głąb). Bakterie tam zasiedlone *aktywują* (nie hamują) **beztlenowe szlaki metaboliczne** — fermentację, anaerobową respirację z azotanami, siarczanami. Stąd **B jest odwróceniem prawdy** — to zjawisko, którego *nie ma*. Pozostałe są prawdziwymi adaptacjami biofilmu (*persister state*): **(A)** *zahamowanie flageliny* — komórki sesyjne nie potrzebują motilności, oszczędzają energię. **(C, D)** *zahamowanie wirulencji* — biofilm to ”cisza” metaboliczna, ekspresja czynników wirulencji obniżona (paradoks: nie atakują, ale są **oporne**). **(E)** *aktywacja enzymów detoksykujących antybiotyki* (β-laktamazy, pompy MDR) — kluczowa adaptacja oporności biofilmowej (oporność ~1000× wyższa niż planktoniczna).',
 'e_mju_zal_2019'),

('mju-zal-103', 'MJU-ZAL',
 'Zdolność bakterii do porozumiewania się (zjawisko quorum sensing) oparta jest na wytwarzaniu sygnałów chemicznych zwanych autoinduktorami. Wskaż autoinduktory charakterystyczne dla bakterii Gram-ujemnych:',
 '[
     {
       "id": "a",
       "text": "acylowane laktony homoseryny (AHL)"
     },
     {
       "id": "b",
       "text": "białkowe regulatory transkrypcyjne LuxR"
     },
     {
       "id": "c",
       "text": "transportery ABC"
     },
     {
       "id": "d",
       "text": "białka wiążące laktozę (MBP)"
     },
     {
       "id": "e",
       "text": "białko zwiększające przepuszczalność (BPI)"
     }
   ]'::jsonb,
 'a',
 '**AHL (N-acyl-homoserine lactones)** to klasyczne autoinduktory **bakterii Gram-UJEMNYCH** — małe lipofilne cząsteczki *swobodnie dyfundujące* przez błonę zewnętrzną LPS i błonę cytoplazmatyczną. Klasyczny system *LuxI/LuxR* (*Vibrio fischeri*, bioluminescencja) — *LuxI* syntetaza AHL, **LuxR** (B w pytaniu!) to *receptor cytoplazmatyczny* (białkowy regulator transkrypcyjny aktywowany przez AHL). Pułapka: **B (LuxR)** to **odbiornik**, nie sygnał — sam **nie jest autoinduktorem**. **C (transportery ABC)** to maszyneria wydzielania **oligopeptydów (AIP)** — autoinduktorów **Gram-DODATNICH** (nie przechodzą swobodnie przez błonę). **D, E** to białka odporności wrodzonej gospodarza (MBP, BPI), nie autoinduktory. Klucz: AHL=Gram(-), AIP=Gram(+), AI-2=uniwersalny (Q30/2023).',
 'e_mju_zal_2019'),

('mju-zal-104', 'MJU-ZAL',
 'W hodowli drobnoustrojów in vitro podłoże Chapmana może być wykorzystywane jako podłoże wybiórczo-różnicujące dzięki zawartości w swoim składzie:',
 '[
     {
       "id": "a",
       "text": "mannitolu i soli żółci"
     },
     {
       "id": "b",
       "text": "soli żółci i 7,5% NaCl"
     },
     {
       "id": "c",
       "text": "7,5% NaCl i laktozy"
     },
     {
       "id": "d",
       "text": "laktozy i czerwieni fenolowej"
     },
     {
       "id": "e",
       "text": "7,5% NaCl i mannitolu"
     }
   ]'::jsonb,
 'e',
 '**Agar Chapmana (MSA, *Mannitol Salt Agar*)** ma podwójną funkcję: **(1) wybiórcza** — **7,5% NaCl** hamuje wzrost większości bakterii poza halotolerancyjnymi *Staphylococcus* (Q95 z 2022 — selektor); **(2) różnicująca** — **mannitol + czerwień fenolowa** jako wskaźnik pH. ***S. aureus*** fermentuje mannitol → kwas → spadek pH → strefa **żółta** wokół kolonii (cecha różnicująca patogenne od koagulazoujemnych *S. epidermidis* — niefermentującego, zostawia pożywkę różową). Stąd **E**. Pułapki: **(A, B)** *sole żółci* — to selektor **MacConkey** dla pałeczek jelitowych, NIE Chapman. **(C, D)** *laktoza* — to substrat różnicujący w MacConkey, nie Chapman.',
 'e_mju_zal_2019'),

('mju-zal-105', 'MJU-ZAL',
 'Na podłożu Chapmana zahamowaniu ulega wzrost bakterii z rodzaju:',
 '[
     {
       "id": "a",
       "text": "Klebsiella"
     },
     {
       "id": "b",
       "text": "Streptococcus"
     },
     {
       "id": "c",
       "text": "Enterococcus"
     },
     {
       "id": "d",
       "text": "prawidłowe są odpowiedzi A i B"
     },
     {
       "id": "e",
       "text": "prawidłowe są odpowiedzi B i C"
     }
   ]'::jsonb,
 'd',
 '**Chapman (7,5% NaCl)** selekcjonuje *Staphylococcus* przeciw większości innych bakterii — hamuje **(A) Klebsiella** (Gram(-) pałeczka, niska tolerancja na NaCl) i **(B) Streptococcus** (większość rośnie tylko w ~2-4% NaCl, paciorkowce zieleniące i ropotwórcze nie tolerują 7,5%). Stąd **D = A + B**. Pułapka: **(C) Enterococcus** — wyjątek! *Enterococcus faecalis* i *E. faecium* **rosną** w 6,5% NaCl (cecha różnicująca od *Streptococcus*) i mogą wzrastać też w 7,5% NaCl, choć słabiej. To kluczowa różnica taksonomiczna: *Enterococcus* odłączono od rodzaju *Streptococcus* m.in. na tej podstawie. Klinicznie: *Enterococcus* lubi wyższe NaCl, niskie pH, żółć — to ”twarda bakteria” odporna na warunki.',
 'e_mju_zal_2019'),

('mju-zal-106', 'MJU-ZAL',
 'Drobnoustroje o zwiększonych wymaganiach odżywczych (np. Haemophilus spp., Neisseria spp.) dobrze wzrastają na podłożu:',
 '[
     {
       "id": "a",
       "text": "agar z krwią baranią"
     },
     {
       "id": "b",
       "text": "agar czekoladowy"
     },
     {
       "id": "c",
       "text": "Sabouraud agar"
     },
     {
       "id": "d",
       "text": "MacConkey agar"
     },
     {
       "id": "e",
       "text": "prawidłowe są odpowiedzi A i B"
     }
   ]'::jsonb,
 'b',
 '**Agar czekoladowy** = agar krwawy *podgrzany* (~80°C) → **kontrolowana hemoliza** uwalnia z erytrocytów: **(1) czynnik X (hemina)** i **(2) czynnik V (NAD+)** — oba wymagane przez *Haemophilus influenzae* (stąd nazwa rodzaju ”haemo-philus” = lubiący krew, ale w postaci *dostępnej*). Także *Neisseria* (kapnofilna) lubi pożywki bogate. Pułapka — *agar z krwią baranią* (A): *Haemophilus* **NIE rośnie** na świeżej krwi baraniej (erytrocyty całe → NAD+ niedostępne; dodatkowo krew baranian zawiera NADazę degradującą czynnik V — *zjawisko satelitarne* wokół kolonii *S. aureus*, który robi hemolizę i uwalnia NAD). Stąd **NIE A+B**, tylko **B**. *Sabouraud* (C) — grzyby (Q44/2023). *MacConkey* (D) — pałeczki Gram(-) jelitowe.',
 'e_mju_zal_2019'),

('mju-zal-107', 'MJU-ZAL',
 'Barwienie według Ziehla-Neelsena stosowane jest do wybarwiania:',
 '[
     {
       "id": "a",
       "text": "krętków"
     },
     {
       "id": "b",
       "text": "przecinkowców"
     },
     {
       "id": "c",
       "text": "laseczek"
     },
     {
       "id": "d",
       "text": "prątków"
     },
     {
       "id": "e",
       "text": "ziarenkowców"
     }
   ]'::jsonb,
 'd',
 '**Ziehl-Neelsen (ZN)** = test kwasoodporności — diagnostyka **prątków** (*Mycobacterium tuberculosis*, *M. leprae*, *M. avium*). Mechanizm: gruba warstwa **kwasów mikolowych** w ścianie *Mycobacterium* zatrzymuje fuksynę karbolową nawet po odbarwianiu kwaśnym alkoholem → pałeczki ”różowo-czerwone” na niebieskim tle (błękit metylenowy jako dobarwianie tła; Q94 z 2022). Pułapki — *inne barwienia*: **(A) krętki** → impregnacja srebrowa (Fontana-Tribondeau), ciemne pole. **(B) przecinkowce** (*Vibrio*) → klasyczny Gram. **(C) laseczki/przetrwalniki** → Schaeffer-Fulton (zielona malachit + safranina). **(E) ziarniaki** → Gram. Klucz: ZN = jedyne barwienie dla AFB (*acid-fast bacilli*), poza nim klasyczny Gram lub specyficzne dla danej grupy.',
 'e_mju_zal_2019'),

('mju-zal-108', 'MJU-ZAL',
 'Wskaż zdanie zawierające nieprawdziwą informację o mikroflorze jamy ustnej:',
 '[
     {
       "id": "a",
       "text": "bakterie kolonizujące obszar szczeliny dziąsłowej odgrywają kluczową rolę w inicjowaniu chorób przyzębia"
     },
     {
       "id": "b",
       "text": "powierzchnia języka może stanowić rezerwuar bakterii beztlenowych odpowiedzialnych za choroby przyzębia"
     },
     {
       "id": "c",
       "text": "powierzchnia zębów jest jedynym obszarem ciała człowieka niemającym zdolności eliminowania drobnoustrojów i pozwalającym na ich współwystępowanie"
     },
     {
       "id": "d",
       "text": "płytka nazębna jest klasycznym przykładem naturalnego biofilmu"
     },
     {
       "id": "e",
       "text": "protezy stomatologiczne i ortodontyczne nie są zaliczane do głównych siedlisk mikroflory jamy ustnej"
     }
   ]'::jsonb,
 'e',
 '**Protezy stomatologiczne i ortodontyczne** są **istotnymi siedliskami** mikroflory jamy ustnej — akryl protez i metalowe elementy aparatów ortodontycznych tworzą ”dodatkową niszę” dla bakterii i grzybów (Q15 z 2023, Q83 z 2022 — paciorkowce *mutans*/*sanguinis* jako pionierzy + *Candida albicans* jako sukcesor; klasyczna **kandydoza protetyczna** dotyczy 50-65% nosicieli). Stąd opcja **E** jest *odwróceniem prawdy*. Pozostałe stwierdzenia prawdziwe: **(A)** kieszonka/szczelina = siedlisko czerwonego kompleksu (Q54/2022). **(B)** język rezerwuar *Veillonella*, *Fusobacterium*, krętków — *grzbiet języka* (*tongue coating*) jako źródło halitozy i transferu bakterii do kieszonek. **(C)** szkliwo = jedyna powierzchnia ciała bez deskwamacji nabłonka (która usuwa bakterie z innych błon śluzowych). **(D)** klasyk biofilmologii.',
 'e_mju_zal_2019'),

('mju-zal-109', 'MJU-ZAL',
 'Ekosystemem jamy ustnej rzadko kolonizowanym przez bakterie jest:',
 '[
     {
       "id": "a",
       "text": "błona śluzowa powierzchni policzkowych"
     },
     {
       "id": "b",
       "text": "błona śluzowa dna jamy ustnej"
     },
     {
       "id": "c",
       "text": "nabłonek szczeliny dziąsłowej"
     },
     {
       "id": "d",
       "text": "poddziąsłowa powierzchnia zębów"
     },
     {
       "id": "e",
       "text": "powierzchnia styczna zębów"
     }
   ]'::jsonb,
 'a',
 '**Błona śluzowa policzków** (*buccal mucosa*) — najuboższa pod względem liczebności bakterii (~100-1000 CFU/cm²) z trzech powodów: **(1) ciągła deskwamacja nabłonka** wielowarstwowego płaskiego nierogowaciejącego — komórki łuszczą się i odpadają wraz z bakteriami; **(2) ciągłe omywanie przez ślinę** + ruchy mięśni policzka (mechaniczne oczyszczanie); **(3) niska wilgotność** w stosunku do innych nisz. Dla porównania: **(C) szczelina dziąsłowa** — 10⁸-10¹⁰ bakterii (Q108-A), **(D) poddziąsłowo** — *rezerwuar* czerwonego kompleksu, **(E) powierzchnie styczne** — biofilm aproksymalny *Actinomyces*-dominacja (Q14/2023). **(B) dno jamy ustnej** — bogato unaczynione, więcej bakterii niż policzki. Klucz: tam gdzie deskwamacja i mycie śliną → mało bakterii.',
 'e_mju_zal_2019'),

('mju-zal-110', 'MJU-ZAL',
 'Spośród bakterii biorących udział w tworzeniu próchnicy, największą tolerancją na kwaśne pH charakteryzuje się:',
 '[
     {
       "id": "a",
       "text": "Streptococcus oralis"
     },
     {
       "id": "b",
       "text": "Neisseria subflava"
     },
     {
       "id": "c",
       "text": "Actinomyces odontolyticus"
     },
     {
       "id": "d",
       "text": "Lactobacillus casei"
     },
     {
       "id": "e",
       "text": "prawidłowe są odpowiedzi A i D"
     }
   ]'::jsonb,
 'd',
 '***Lactobacillus*** to **król kwasolubności** w jamie ustnej — toleruje pH **<4,0** (*S. mutans* już ”słabnie” przy ~4,5). Stąd *Lactobacillus* dominuje w **zaawansowanej próchnicy zębiny** (Q10 z 2023 — *S. mutans* inicjuje, *Lactobacillus* kontynuuje destrukcję w głębokim, ekstremalnie kwaśnym ubytku). Mechanizm tolerancji: pompy protonowe **F1F0-ATPazy** wypompowujące H+ z cytoplazmy. Pułapki: **(A) S. oralis** — pionier zdrowej płytki (Q11/2023), kwasochwiejny (umiera w pH <5). **(B) N. subflava** — *kwasowrażliwa* (jak wszystkie *Neisseria*). **(C) A. odontolyticus** — toleruje umiarkowane pH (~5,5), ale nie tak skrajnie jak *Lactobacillus*. **(E) A + D** — błąd, *S. oralis* nie jest kwasolubny. Klucz: hierarchia kwasolubności w próchnicy = **Lactobacillus > S. mutans > Bifidobacterium > inne**.',
 'e_mju_zal_2019'),

('mju-zal-111', 'MJU-ZAL',
 'Zespół Stevensa-Johnsona objawiający się występowaniem w obrębie śluzówki jamy ustnej bolesnych pęcherzy, przekształcających się w nadżerki najczęściej jest spowodowany zakażeniem:',
 '[
     {
       "id": "a",
       "text": "Actinomyces israelii"
     },
     {
       "id": "b",
       "text": "Corynebacterium ulcerans"
     },
     {
       "id": "c",
       "text": "Klebsiella pneumoniae"
     },
     {
       "id": "d",
       "text": "Mycoplasma pneumoniae"
     },
     {
       "id": "e",
       "text": "Streptococcus pyogenes"
     }
   ]'::jsonb,
 'd',
 '**Zespół Stevensa-Johnsona (SJS)** to ciężka, immunologiczna reakcja śluzówkowo-skórna z dwoma głównymi triggerami: **(1) leki** (sulfonamidy, allopurinol, antyepileptyki — karbamazepina, lamotrygina), **(2) infekcje** — *Mycoplasma-induced rash and mucositis (MIRM)*. ***Mycoplasma pneumoniae*** to **najczęstszy zakaźny trigger SJS u dzieci** — *walking pneumonia* + nadżerki śluzówkowe + zmiany skórne typu *tarcze strzelnicze*. Mechanizm: *molekularna mimikra* (białka błonowe *Mycoplasma* aktywują autoreaktywne limfocyty T atakujące keratynocyty śluzówki). Pozostałe patogeny **nie są klasycznie kojarzone z SJS**: **(B) C. ulcerans** — błonica skórna/gardłowa. **(E) S. pyogenes** — angina, szkarlatyna (Q48/2023), różyca, NIE SJS (chociaż może wywołać *strep TSS* — inna prezentacja). Diagnostyka SJS: leki w wywiadzie + serologia *Mycoplasma* IgM.',
 'e_mju_zal_2019'),

('mju-zal-112', 'MJU-ZAL',
 'Wśród drobnoustrojów izolowanych z jamy ustnej w dziecięcym zapaleniu przyzębia dominują: 1) Aggregatibacter actinomycetemcomitans 2) Prevotella intermedia 3) Capnocytophaga spp. 4) Staphylococcus aureus 5) Streptococcus sanguinis 6) Fusobacterium spp. 7) Eikenella corrodens 8) Candida albicans. Wskaż prawidłowe zestawienie:',
 '[
     {
       "id": "a",
       "text": "1, 2, 3, 4, 5, 6, 7"
     },
     {
       "id": "b",
       "text": "1, 2, 3, 4"
     },
     {
       "id": "c",
       "text": "1, 2, 3, 6, 7"
     },
     {
       "id": "d",
       "text": "1, 2, 5, 6, 7"
     },
     {
       "id": "e",
       "text": "1, 2, 3, 6, 7, 8"
     }
   ]'::jsonb,
 'c',
 'Klasyczne periodontopatogeny dziecięcego zapalenia przyzębia: ***A. actinomycetemcomitans*** (1, leukotoksyna), ***P. intermedia*** (2), ***Capnocytophaga*** (3), ***Fusobacterium*** (6, *bridge*), ***E. corrodens*** (7). Razem 5 patogenów → **C**. Pułapki: **(4) S. aureus** — nie jest klasycznym periodontopatogenem; może być sporadycznie izolowany w infekcjach mieszanych, ale nie dominuje. **(5) S. sanguinis** — **pionier ZDROWEJ płytki**, chroni przed *S. mutans* — wręcz *anti-patogen* (jak w Q53/2022, gdzie również odrzucony). **(8) C. albicans** — w niektórych klasyfikacjach włączana jako modulator (Q53/2022 — tam była w prawidłowej grupie), tu jednak odrzucona. **Różnica między latami**: w 2022 *Candida* była w grupie, w 2019 nie — różne podręczniki źródłowe, jeden niuans rozróżnienia.',
 'e_mju_zal_2019'),

('mju-zal-113', 'MJU-ZAL',
 'Choroba Vincenta to:',
 '[
     {
       "id": "a",
       "text": "ostre paciorkowcowe zapalenie dziąseł"
     },
     {
       "id": "b",
       "text": "ostre paciorkowcowe zapalenie dziąseł z towarzyszącą anginą"
     },
     {
       "id": "c",
       "text": "ostre wrzodziejące zapalenie dziąseł"
     },
     {
       "id": "d",
       "text": "ostra próchnica z towarzyszącym zapaleniem dziąseł"
     },
     {
       "id": "e",
       "text": "opryszczkowe zapalenie dziąseł"
     }
   ]'::jsonb,
 'c',
 '**Choroba Vincenta** = **ostre wrzodziejące zapalenie dziąseł** (*NUG, Necrotizing Ulcerative Gingivitis*; dawniej *angina Plauta-Vincenta*). Triada (Q24 z 2023, Q55 z 2022): **(1) ból**, **(2) krwawienie** przy dotyku, **(3) szara pseudobłona** (martwica brodawek międzyzębowych — ”krater”). Etiologia: **kompleks krętkowo-fuzobakteryjny** — *Treponema vincentii*, *T. denticola* + *Fusobacterium nucleatum*. Czynniki: **stres, palenie, niedożywienie, immunosupresja, HIV**. Leczenie: usunięcie martwicy + **metronidazol** (skuteczny przeciw beztlenowcom). Pułapki: **(A, B)** *paciorkowcowe* — nie etiologia paciorkowcowa! **(E)** *opryszczkowe* — to **HSV-1 (gingivostomatitis herpetica)** — pęcherzyki, dzieci/młodzi dorośli, gorączka, *inna* prezentacja. Klucz: NUG = krętki + Fusobacterium + stres.',
 'e_mju_zal_2019'),

('mju-zal-114', 'MJU-ZAL',
 'Spośród wymienionych, wskaż cechy charakterystyczne dla gatunków Neisseria subflava, Neisseria mucosa i Neisseria sicca: a) są chorobotwórcze; b) bytują w jamie nosowo-gardłowej; c) wykazują małe wymagania wzrostowe; d) są kapnofilne; e) rosną na agarze zwykłym. Prawidłowe zestawienie cech to:',
 '[
     {
       "id": "a",
       "text": "a, b, c"
     },
     {
       "id": "b",
       "text": "a, d, e"
     },
     {
       "id": "c",
       "text": "b, c, d"
     },
     {
       "id": "d",
       "text": "b, c, e"
     },
     {
       "id": "e",
       "text": "c, d, e"
     }
   ]'::jsonb,
 'e',
 '*Komensalne gatunki Neisseria* jamy ustnej (***N. subflava***, ***N. mucosa***, ***N. sicca***) — w przeciwieństwie do *patogennych N. meningitidis* i *N. gonorrhoeae* — są **niechorobotwórcze**, **mało wymagające** (rosną na zwykłym agarze, nie potrzebują czekoladowego!) i **kapnofilne** (5-10% CO2). Stąd cechy **c, d, e = E**. Pułapki: **(a)** *chorobotwórcze* — odwrócenie; komensale jamy ustnej są nieinwazyjne; oportunistycznie mogą sporadycznie wywołać endokarditis lub bakteriemię, ale nie są klasyfikowane jako patogeny. **(b)** *nosogardło* — częściowo prawda, ale ich **główna nisza to jama ustna**, nie nosogardło (to są domeny *Streptococcus pyogenes*, *S. pneumoniae*). Klucz dydaktyczny: *komensalne Neisseria oralne* ≠ *patogenne Neisseria nosogardłowo-narządowe*.',
 'e_mju_zal_2019'),

('mju-zal-115', 'MJU-ZAL',
 'Obecność dużej ilości krętków i bakterii wrzecionowatych w dotkniętych procesem chorobowym tkankach jest charakterystyczna dla:',
 '[
     {
       "id": "a",
       "text": "ropni okołozębowych"
     },
     {
       "id": "b",
       "text": "suchego zębodołu"
     },
     {
       "id": "c",
       "text": "anginy Ludwiga"
     },
     {
       "id": "d",
       "text": "ostrego wrzodziejącego zapalenia dziąseł"
     },
     {
       "id": "e",
       "text": "młodzieńczego zapalenia przyzębia"
     }
   ]'::jsonb,
 'd',
 'Powtórka pytania z 2022 (Q55) i 2023 (Q24) — **klasyczny duet w NUG**: ***Treponema*** (krętki) + ***Fusobacterium*** (pałeczki wrzecionowate). Te dwie morfologie razem w rozmazie bezpośrednim z owrzodzeń są praktycznie **patognomoniczne** dla NUG. Pułapki: **(A)** *ropień okołozębowy* — polimikrobiologiczny, dominują ziarniaki tlenowe + beztlenowe pałeczki, ale bez tak wyraźnego mikroskopowego obrazu krętki+fuso. **(B)** *suchy zębodół* (*alveolar osteitis*) — głównie defekt fibrynolizy w gojeniu po ekstrakcji, niekoniecznie infekcyjny. **(C)** *angina Ludwiga* — głębokie zapalenie dna jamy ustnej, mieszane (paciorkowce + beztlenowce z polibakteryjnej infekcji zębopochodnej). **(E)** *młodzieńczy periodontitis* — *A. actinomycetemcomitans*, **leukotoksyna**, NIE krętki. Klucz: każde *krętki + wrzecionowate* = NUG, automatyzm diagnostyczny.',
 'e_mju_zal_2019'),

('mju-zal-116', 'MJU-ZAL',
 'Wskaż, który z wymienionych drobnoustrojów często występuje w próchnicy cementu korzeniowego:',
 '[
     {
       "id": "a",
       "text": "Eikenella corrodens"
     },
     {
       "id": "b",
       "text": "Rothia dentocariosa"
     },
     {
       "id": "c",
       "text": "Fusobacterium nucleatum"
     },
     {
       "id": "d",
       "text": "Leptotrichia buccalis"
     },
     {
       "id": "e",
       "text": "Bifidobacterium dentium"
     }
   ]'::jsonb,
 'b',
 '***Rothia dentocariosa*** — nazwa zdradza siedlisko: *denti-cariosa* = *zębów próchnicowych*. Gram(+) pleomorficzna pałeczka, izolowana z **próchnicy cementu korzeniowego** (Q7 z 2023 — populacja seniorów po 60 r.ż. z recesją dziąseł i odsłoniętym cementem). Cement ma niższą mineralizację niż szkliwo (~50% vs 96% hydroksyapatytu) → krytyczne pH dla demineralizacji **6,2-6,7** (vs 5,5 dla szkliwa) → łatwiejsza penetracja bakterii. *Rothia dentocariosa* wraz z *Actinomyces*, *Lactobacillus* tworzą charakterystyczny biofilm próchnicy korzenia. Pułapki: **(A) E. corrodens** — periodontitis, nie próchnica. **(C) F. nucleatum** — *bridge organism* poddziąsłowy. **(D) L. buccalis** — komensal języka. **(E) B. dentium** — kojarzony z próchnicą zębiny u dzieci, nie typowo cement. Mnemotechnika: *Rothia DENTI-CARIOSA = ząb próchnicowy*.',
 'e_mju_zal_2019'),

('mju-zal-117', 'MJU-ZAL',
 'W chorobach przyzębia najczęściej izolowanym krętkiem jest:',
 '[
     {
       "id": "a",
       "text": "Treponema oralis"
     },
     {
       "id": "b",
       "text": "Treponema vincentii"
     },
     {
       "id": "c",
       "text": "Treponema macrodentium"
     },
     {
       "id": "d",
       "text": "Treponema scoliodentum"
     },
     {
       "id": "e",
       "text": "Treponema denticola"
     }
   ]'::jsonb,
 'e',
 'Powtórka z 2022 (Q57) — ***T. denticola*** to **najczęstszy krętek poddziąsłowy** w periodontopatiach. Członek **czerwonego kompleksu Socranskyego** razem z *P. gingivalis* i *T. forsythia* — *big three* przewlekłego periodontitis dorosłych. Cechy patogenne: **dentilizyna** (proteaza degradująca kolagen, fibronektynę, IgA), motilność (przenika nabłonek przyczepu), tworzy z paciorkowcami struktury *corn cob*. *T. vincentii* (B) — partner NUG, nie typowy patogen przewlekłego. *T. socranskii/scoliodentum/macrodentium* (C, D) — rzadsze. *T. oralis* (A) — taksonomicznie problematyczna. Klucz dydaktyczny: kiedykolwiek pytanie o *najczęstszy/main krętek periodontopatii* — automatycznie *T. denticola*.',
 'e_mju_zal_2019'),

('mju-zal-118', 'MJU-ZAL',
 'Głównym czynnikiem etiologicznym ciążowego zapalenia przyzębia jest:',
 '[
     {
       "id": "a",
       "text": "Prevotella intermedia"
     },
     {
       "id": "b",
       "text": "Aggregatibacter actinomycetemcomitans"
     },
     {
       "id": "c",
       "text": "Porphyromonas gingivalis"
     },
     {
       "id": "d",
       "text": "Fusobacterium nucleatum"
     },
     {
       "id": "e",
       "text": "Candida albicans"
     }
   ]'::jsonb,
 'a',
 'Powtórka z 2022 (Q58) i 2023 (Q22) — ***Prevotella intermedia*** jako patogen ciążowego periodontitis/gingivitis. Mechanizm: bakteria wykorzystuje **progesteron i estradiol** jako *zamiennik menadionu* (witaminy K) w metabolizmie. W ciąży (zwłaszcza II/III trymestr) skok hormonów → wybuchowy wzrost *P. intermedia* w biofilmie poddziąsłowym → **gingivitis gravidarum** (krwawienie, obrzęk) lub klasyczne **epulis ciążowe** (nadziąślak, hemorrhagic granulation tissue). Mechanizm **odwracalny** — populacja wraca do normy po porodzie. Pułapki: *P. gingivalis* (C) — przewlekłe periodontitis dorosłych, niezhormonozależne. *AA* (B) — dziecięce/agresywne. *F. nucleatum* (D) — *bridge*. *C. albicans* (E) — kandydoza, nie gingivitis. Klucz: estrogen+progesteron → *P. intermedia* (klasyk testowany 3 razy w 3 latach!).',
 'e_mju_zal_2019'),

('mju-zal-119', 'MJU-ZAL',
 'Nasilenie tempa wzrostu Porphyromonas gingivalis oraz aktywności gingipainy jest uwarunkowane:',
 '[
     {
       "id": "a",
       "text": "niskim odczynem pH"
     },
     {
       "id": "b",
       "text": "wysokimi stężeniami heminy"
     },
     {
       "id": "c",
       "text": "obecnością innych pałeczek beztlenowych"
     },
     {
       "id": "d",
       "text": "prawidłowe są odpowiedzi A i B"
     },
     {
       "id": "e",
       "text": "prawidłowe są odpowiedzi A, B, C"
     }
   ]'::jsonb,
 'b',
 'Powtórka z 2022 (Q59) — ***P. gingivalis*** **asacharolityczna**, energetycznie zależna od proteolizy białek. Kluczowy pierwiastek: **żelazo z heminy** (Fe-protoporfiryna IX z hemoglobiny). Bakteria zdobywa Fe przez **gingipainy** (proteazy cysteinowe Rgp/Kgp) degradujące Hb i białka gospodarza → uwolniony hem akumulowany w błonie zewnętrznej daje *czarny pigment kolonii* (stąd *porphyrin* w nazwie!). **Wysoka hemina = wybuchowy wzrost + gingipainy**. Pułapki: **(A) niskie pH** — odwrócenie; *P. gingivalis* preferuje pH **alkaliczne** (~7,5-8 kieszonki). Stąd D i E są błędne — A jest fałszem. **(C) inne beztlenowce** — pomagają polimikrobiologicznie, ale nie warunkują bezpośrednio gingipain jak hemina. Klucz: hemina = paliwo *P. gingivalis*.',
 'e_mju_zal_2019'),

('mju-zal-120', 'MJU-ZAL',
 'W wyniku trawienia białek wartość pH płynu dziąsłowego sięga:',
 '[
     {
       "id": "a",
       "text": "<6"
     },
     {
       "id": "b",
       "text": "6,4-6,9"
     },
     {
       "id": "c",
       "text": "7,0"
     },
     {
       "id": "d",
       "text": "7,4-7,9"
     },
     {
       "id": "e",
       "text": ">8"
     }
   ]'::jsonb,
 'd',
 'Powtórka z 2022 (Q60) i 2023 (Q23) — **GCF ma pH alkaliczne 7,4-7,9**. Mechanizm: bakterie kieszonki (*P. gingivalis*, *Treponema*, *Prevotella*) są **asacharolityczne** — proteolizują białka (kolagen, hemoglobinę, GCF) → produkty końcowe: **amoniak (NH3)**, aminy (kadawerina, putrescyna), siarczki lotne (H2S, merkaptan metylu — VSC odpowiedzialne za halitozę poddziąsłową). Wszystko alkaliczne. Dwa ”światy” pH jamy ustnej: **naddziąsłowo kwas** (próchnica, *S. mutans*, pH 4,5-5,5), **poddziąsłowo zasada** (periodontoza, pH 7,5-8). Stąd periodontopatogeny lubią głębokie kieszonki — środowisko sprzyja ich metabolizmowi. Klucz: ten klasyczny pytany 3 razy w 3 latach (2019, 2022, 2023) — pamiętaj na zawsze: **GCF = alkaliczne 7,4-7,9**.',
 'e_mju_zal_2019'),

('mju-zal-121', 'MJU-ZAL',
 'Do paciorkowców Gram-dodatnich, alfa-hemolizujących, katalazo-ujemnych, których wzrost jest hamowany przez żółć i optochinę należy:',
 '[
     {
       "id": "a",
       "text": "Streptococcus mutans"
     },
     {
       "id": "b",
       "text": "Streptococcus pyogenes"
     },
     {
       "id": "c",
       "text": "Streptococcus anginosus"
     },
     {
       "id": "d",
       "text": "Streptococcus pneumoniae"
     },
     {
       "id": "e",
       "text": "Streptococcus salivarius"
     }
   ]'::jsonb,
 'd',
 '***Streptococcus pneumoniae*** ma 4 klasyczne testy diagnostyczne odróżniające od *viridans*: **(1) α-hemoliza** ✓ (jak inne *mitis*-group), **(2) katalaza-ujemna** ✓ (jak wszystkie *Streptococcus*), **(3) wrażliwość na *optochinę*** (etylhydrochlorid hydrokupreiny) — strefa zahamowania ≥14 mm na agarze krwawym, kluczowy test rutynowy; **(4) liza w żółci** (*bile solubility test*) — pneumokoki rozpuszczają się w 10% deoksycholanie sodu w ciągu kilku minut (jedyne paciorkowce z tą cechą). Pułapki: **(A) S. mutans** — γ-hemoliza zwykle, niewrażliwy na żółć. **(B) S. pyogenes** — **β-hemoliza** ✗, opornym na optochinę. **(C) S. anginosus** — α/β zmienny, opornym. **(E) S. salivarius** — γ (Q86 z 2022). Klucz mnemoniczny: *optochin + bile = pneumonie*.',
 'e_mju_zal_2019'),

('mju-zal-122', 'MJU-ZAL',
 'Gram-dodatnie, niekwasooporne i nieruchliwe, nitkowate rozgałęzione pałeczki obecne w ropie sączącej się z przetok, tworzące agregaty w postaci żółtawych ”ziaren siarkowych” to drobnoustroje z gatunku:',
 '[
     {
       "id": "a",
       "text": "Streptococcus mutans"
     },
     {
       "id": "b",
       "text": "Lactobacillus acidophilus"
     },
     {
       "id": "c",
       "text": "Actinomyces israelii"
     },
     {
       "id": "d",
       "text": "Nocardia asteroides"
     },
     {
       "id": "e",
       "text": "Corynebacterium matruchotii"
     }
   ]'::jsonb,
 'c',
 '***Actinomyces israelii*** — klasyk **promienicy** (*actinomycosis*; Q28 z 2023, Q52 z 2022). **Ziarna siarkowe** (*sulfur granules*) to żółtawe makroskopowe agregaty mikrobiologiczne (200-300 µm) widoczne w ropie z przetok — w mikroskopie składają się z radialnie ułożonych nitek bakteryjnych otoczonych eozynofilną otoczką (z odkładaniem białek gospodarza). Pułapka: ***Nocardia asteroides*** (D) — **bardzo podobna** morfologicznie (nitkowate Gram+ pałeczki rozgałęzione, czasem ziarna siarkowe), ale różnica: ***Nocardia jest CZĘŚCIOWO KWASOOPORNA*** (modyfikowane ZN ujawnia kwasoodporność). Pytanie wyraźnie mówi *niekwasooporna* — to eliminuje Nocardię, zostaje *A. israelii*. **(E) C. matruchotii** — Gram+, ale ma **krótkie pałeczki z włókienkami** (*test tube brush*), nie nitki. Klucz: ziarna siarkowe + niekwasooporne = *A. israelii*.',
 'e_mju_zal_2019'),

('mju-zal-123', 'MJU-ZAL',
 'Który z poniżej wymienionych drobnoustrojów wytwarza zewnątrzkomórkowo lewan (polimer fruktozy) z sacharozy, co powoduje wzrost w postaci charakterystycznie wielkich, śluzowatych kolonii?',
 '[
     {
       "id": "a",
       "text": "Streptococcus salivarius"
     },
     {
       "id": "b",
       "text": "Lactobacillus acidophilus"
     },
     {
       "id": "c",
       "text": "Streptococcus anginosus"
     },
     {
       "id": "d",
       "text": "Corynebacterium matruchotii"
     },
     {
       "id": "e",
       "text": "Streptococcus milleri"
     }
   ]'::jsonb,
 'a',
 'Powtórka z 2023 (Q34) — ***S. salivarius*** produkuje **lewan** (polimer fruktozy) z sacharozy dzięki enzymowi **fruktozylotransferazie (FTF)**. Mechanizm: sacharoza → glukoza (uwolniona) + fruktoza polimeryzowana do **lewanu** = matryca kolonii. Na agarze z sacharozą (np. MSA) → **wielkie, śluzowate kolonie** typu *miodu pszczelego*. Klasyczna nisza: **powierzchnia języka** (*saliva-rius* = ślina/język). Pułapka: ***S. mutans*** produkuje **glukany (mutany)** glukozylotransferazą (GTF), NIE lewan — para często mylona. **(C) S. anginosus** / **(E) S. milleri** — grupa anginosus, brak FTF. **(D) C. matruchotii** — Gram+, ale produkcja głównie krótkich włókien, nie polimerów fruktozy. Klucz: GTF vs FTF, glukany vs lewan, mutans vs salivarius — dwa systemy enzymatyczne, dwa polimery, dwie nisze.',
 'e_mju_zal_2019'),

('mju-zal-124', 'MJU-ZAL',
 'Poniżej przedstawiono zestawienie drobnoustrojów zasiedlających środowisko jamy ustnej: a) Streptococcus mutans; b) Corynebacterium matruchotii; c) Porphyromonas gingivalis; d) Veillonella parvula; e) Actinomyces israelii; f) Neisseria sicca. Wskaż zestaw zawierający jedynie bakterie Gram-dodatnie:',
 '[
     {
       "id": "a",
       "text": "a, b, c, d"
     },
     {
       "id": "b",
       "text": "a, b, e, f"
     },
     {
       "id": "c",
       "text": "a, b, e"
     },
     {
       "id": "d",
       "text": "b, c, d"
     },
     {
       "id": "e",
       "text": "d, e, f"
     }
   ]'::jsonb,
 'c',
 '**Gram-dodatnie** z listy: **(a) S. mutans** — ziarniak Gram+, kariogenny. **(b) C. matruchotii** — pałeczka Gram+, *test tube brush*. **(e) A. israelii** — nitkowata pałeczka Gram+, promienica (Q22). Razem **a, b, e = C**. **Gram-ujemne** odrzucone: **(c) P. gingivalis** — pałeczka Gram(-), czerwony kompleks (Q19). **(d) V. parvula** — Gram(-) ziarniak beztlenowy (Q66 z 2022). **(f) N. sicca** — Gram(-) dwoinka tlenowa (Q11 z 2023). Pułapka: wszystkie opcje zawierają mix Gram+/Gram(-), tylko **C** ma wyłącznie Gram+. Klucz mnemoniczny — *Gram dodatnie w jamie ustnej: **SAL** = Streptococcus, Actinomyces, Lactobacillus + Corynebacterium*. Wszystko inne (Veillonella, Neisseria, Porphyromonas, Prevotella, Fusobacterium) = Gram(-).',
 'e_mju_zal_2019'),

('mju-zal-125', 'MJU-ZAL',
 'Wskaż prawidłowe stwierdzenie dotyczące hodowli promieniowców:',
 '[
     {
       "id": "a",
       "text": "rosną szybko w warunkach tlenowych, na agarze z dodatkiem glukozy i krwi lub surowicy, po dwóch dniach inkubacji widoczne są duże, śluzowate kolonie przypominające okruchy chleba lub powierzchnię zęba trzonowego"
     },
     {
       "id": "b",
       "text": "rosną wolno w warunkach beztlenowych, na agarze z dodatkiem glukozy i krwi lub surowicy, po tygodniu inkubacji widoczne są małe kremowobiałe kolonie przypominające okruchy chleba lub powierzchnię zęba trzonowego"
     },
     {
       "id": "c",
       "text": "rosną wolno w warunkach beztlenowych, są mało wymagające, wzrastają na agarze zwykłym, po tygodniu inkubacji widoczne są kolonie wżerające się w powierzchnię agaru"
     },
     {
       "id": "d",
       "text": "rosną szybko w warunkach tlenowych, są mało wymagające, wzrastają na agarze zwykłym, po dwóch dniach widoczne są kolonie wżerające się w powierzchnię"
     },
     {
       "id": "e",
       "text": "rosną szybko w warunkach tlenowych, są mało wymagające, wzrastają na agarze zwykłym, po dwóch dniach inkubacji widoczne są duże, śluzowate kolonie przypominające głowę meduzy"
     }
   ]'::jsonb,
 'b',
 '**Hodowla *Actinomyces israelii*** wymaga: **(1) warunki beztlenowe** (bezwzględny beztlenowiec; Q52 z 2022), **(2) bogate podłoże** (krew, surowica, glukoza — *promieniowce wymagające*), **(3) długi czas inkubacji** — **5-7 dni**, **(4) kolonie *molarne*** — kremowobiałe, guzkowate, przypominające powierzchnię żującą zęba trzonowego (*molar tooth colonies* — patognomoniczne!). Stąd **B**. Pułapki: **(A)** *szybki tlenowy wzrost po 2 dniach* — odwrócenie wszystkich kluczowych cech. **(C, D)** *kolonie wżerające się* — to ***Eikenella corrodens*** (*corroding* = korodująca), nie *Actinomyces*; pomylenie podobnych gatunków periodontologicznych. **(E)** *głowa meduzy* — to ***Bacillus anthracis*** (laseczka wąglika); odległa pułapka taksonomiczna. Klucz: Actinomyces = beztlenowy wolny *molar tooth*; Eikenella = wżerający; Bacillus = meduza.',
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

-- KONIEC BATCHA: e_mju_zal_2019 (A -- pytania 1-25 ze zrodla)
-- 25 pytan
