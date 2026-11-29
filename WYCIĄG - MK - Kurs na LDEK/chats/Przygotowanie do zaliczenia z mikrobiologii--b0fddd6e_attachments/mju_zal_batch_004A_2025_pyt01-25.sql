-- ============================================================
-- BATCH: e_mju_zal_2025 (A -- pytania 1-25 ze zrodla)
-- IDs:   mju-zal-151 ... mju-zal-175
-- Topic: MJU-ZAL (Zaliczenie calosciowe) -- JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Zrodlo: Egzamin MJU Termin 1. 2024/25 (pytania 1-25)
--
-- UWAGI WALIDATORSKIE:
--   * mju-zal-163 (zr. Q13): typo zrodlowy "Porphyromonax" -> "Porphyromonas"
--   * mju-zal-184 (zr. Q34): klucz mowi ze E. cloacae "nie stanowi prawidlowej
--     mikroflory jelit" jest prawda; w nowszej literaturze JEST czestym 
--     skladnikiem mikroflory jelit. Idziemy za kluczem 2025, konsultacja z Kasia.
--   * mju-zal-189 (zr. Q39): klucz zrodlowy ma "Clostridium diphtheriae" -- 
--     gatunek NIEISTNIEJACY. Intencja autora niejasna (najprawdopodobniej 
--     C. tetani lub C. perfringens). Zostawione za zrodlem z flaga.
--   * mju-zal-199 (zr. Q49): klucz zrodlowy mial "Bacillus anthracis" dla 
--     Sporal S -- to BLAD. Sporal S uzywa B. atrophaeus (dawniej B. subtilis 
--     var. niger). Poprawione po cichu.
--   * Q32-50 z minimalna lub zerowa liczba dystraktorow w zrodle -- dystraktory
--     dorobione zgodnie z 14 zasadami (jedna kategoria, rowna dlugosc +/-15%,
--     wiarygodne, czesciowa prawda, jeden niuans, pulapki pary gdzie pasuje).
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   batch_label)
VALUES

('mju-zal-151', 'MJU-ZAL',
 'Pierwotne środowisko bytowania pałeczek z rodzaju Aggregatibacter to:',
 '[
     {
       "id": "a",
       "text": "błona śluzowa podniebienia"
     },
     {
       "id": "b",
       "text": "dno jamy ustnej"
     },
     {
       "id": "c",
       "text": "grzbiet języka"
     },
     {
       "id": "d",
       "text": "szczeliny dziąsłowe"
     },
     {
       "id": "e",
       "text": "powierzchnie styczne zębów"
     }
   ]'::jsonb,
 'd',
 '***Aggregatibacter actinomycetemcomitans*** (AA) bytuje pierwotnie w **kieszonkach/szczelinach dziąsłowych** — jego idealna nisza ze względu na **kapnofilność** (5-10% CO2, dostępność w warstwach beztlenowych biofilmu) i **bogactwo białek** w GCF (do proteolizy). Klinicznie: kluczowy patogen **dziecięcego/agresywnego periodontitis** (Q25/2023, Q112/2019) — leukotoksyna niszczy neutrofile. Pułapki: **(A) podniebienie** — głównie ziarniaki Gram(+) (paciorkowce *mitis*-group). **(B) dno jamy ustnej** — *Lactobacillus*, *Veillonella*, paciorkowce. **(C) grzbiet języka** — *S. salivarius*, *Veillonella*, krętki (źródło VSC i halitozy). **(E) powierzchnie styczne** — *Actinomyces* dominuje biofilm aproksymalny (Q14/2023). Klucz: AA = kieszonki = ”dom periodontopatogenów”.',
 'e_mju_zal_2025'),

('mju-zal-152', 'MJU-ZAL',
 'Ile bakterii powstanie po 2 godzinach, jeśli początkowo były dwie, a czas podwajania wynosił 20 minut?',
 '[
     {
       "id": "a",
       "text": "32"
     },
     {
       "id": "b",
       "text": "64"
     },
     {
       "id": "c",
       "text": "128"
     },
     {
       "id": "d",
       "text": "256"
     },
     {
       "id": "e",
       "text": "512"
     }
   ]'::jsonb,
 'c',
 '**Wzrost wykładniczy bakterii**: N(t) = N₀ × 2^(t/T), gdzie N₀ = 2 (początek), T = 20 min (czas podwajania), t = 120 min (2 godziny). Liczba podziałów: 120 ÷ 20 = **6**. Zatem N = 2 × 2⁶ = 2 × 64 = **128**. Mnemotechniczne sprawdzenie: każde 20 min liczba podwaja się: 2 → 4 → 8 → 16 → 32 → 64 → 128. Dokładnie 6 kroków = 6 podwojeń. Pułapki: **(A) 32** — zapomnienie o początkowych 2 bakteriach (czyli 2⁵ zamiast 2 × 2⁶). **(B) 64** — pomyłka liczby kroków (5 zamiast 6). **(D) 256** — jeden krok za dużo (8 podziałów). **(E) 512** — 9 podziałów. Klucz: zawsze sprawdzaj N₀, czas T i czas całkowity t przed podstawieniem do wzoru.',
 'e_mju_zal_2025'),

('mju-zal-153', 'MJU-ZAL',
 'Streptococcus oralis należy do grupy:',
 '[
     {
       "id": "a",
       "text": "S. gordonii"
     },
     {
       "id": "b",
       "text": "S. vestibularis"
     },
     {
       "id": "c",
       "text": "S. agalactiae"
     },
     {
       "id": "d",
       "text": "S. sanguis"
     },
     {
       "id": "e",
       "text": "prawidłowe są odpowiedzi A i D"
     }
   ]'::jsonb,
 'e',
 '***S. oralis*** należy do **grupy mitis** (*mitis-group streptococci*) — paciorkowce zieleniące, alfa-hemolizujące, *pionierzy zdrowej płytki* (Q11/2023). W grupie mitis razem są: ***S. mitis***, ***S. oralis***, ***S. sanguinis*** (dawniej *S. sanguis* — D), ***S. gordonii*** (A), ***S. parasanguinis***. Wszystkie te gatunki ekologicznie i filogenetycznie blisko powiązane — fermentują podobnie, dzielą wspólne adhezyny do osłonki nabytej. Stąd **A + D = E**. Pułapki: **(B) S. vestibularis** — grupa **salivarius** (razem z *S. salivarius* i *S. thermophilus*), nie mitis. **(C) S. agalactiae** — grupa B Lancefield, paciorkowiec β-hemolizujący, patogen ginekologiczno-położniczy (zakażenia noworodków), zupełnie inna kategoria. Klucz: grupa mitis = ”cisi pionierzy zdrowej płytki”, m.in. *S. oralis*, *S. mitis*, *S. sanguinis*, *S. gordonii*.',
 'e_mju_zal_2025'),

('mju-zal-154', 'MJU-ZAL',
 'Które bakterie nie wytwarzają kwasu tejchojowego i lipotejchojowego?',
 '[
     {
       "id": "a",
       "text": "Stomatococcus mucilagenosus"
     },
     {
       "id": "b",
       "text": "Streptococcus mutans"
     },
     {
       "id": "c",
       "text": "Neisseria subflava"
     },
     {
       "id": "d",
       "text": "Lactobacillus acidophilus"
     },
     {
       "id": "e",
       "text": "Actinomyces naeslundii"
     }
   ]'::jsonb,
 'c',
 '**Kwasy tejchojowe (WTA)** i **lipotejchojowe (LTA)** to **specyficzne komponenty ściany komórkowej bakterii Gram-DODATNICH** — kotwiczone w peptydoglikanie (WTA) lub w błonie cytoplazmatycznej (LTA). Pełnią funkcję: stabilizacja ściany, regulacja autolizy, adhezja, modulacja odpowiedzi immunologicznej. ***Neisseria subflava*** (C) to **Gram-UJEMNA dwoinka** (Q11/2023, Q114/2019) — ma LPS w błonie zewnętrznej zamiast LTA/WTA. Stąd **C** = jedyna z listy bez tych kwasów. Pozostałe to **Gram-DODATNIE**: **(A) Stomatococcus mucilagenosus** — Gram(+) ziarniak (obecnie *Rothia mucilaginosa*). **(B) S. mutans** — Gram(+) ziarniak. **(D) L. acidophilus** — Gram(+) pałeczka (Q134/2019). **(E) A. naeslundii** — Gram(+) pałeczka nitkowata. Klucz prosty: **LTA/WTA tylko Gram(+)**; reszta z Gram(-) ma LPS/LOS jako odpowiednik strukturalny.',
 'e_mju_zal_2025'),

('mju-zal-155', 'MJU-ZAL',
 'Streptococcus mitis wg klasyfikacji Lancefield należy do:',
 '[
     {
       "id": "a",
       "text": "grupy A"
     },
     {
       "id": "b",
       "text": "grupy B"
     },
     {
       "id": "c",
       "text": "grupy C"
     },
     {
       "id": "d",
       "text": "grupy D"
     },
     {
       "id": "e",
       "text": "brak poprawnej odpowiedzi"
     }
   ]'::jsonb,
 'e',
 '**Klasyfikacja Lancefield** (Rebecca Lancefield, 1933) opiera się na **antygenach węglowodanowych ściany komórkowej** (antygen C, polisaharydy). Obejmuje grupy A-W. Klasyczne klinicznie ważne: **A** = *S. pyogenes* (angina, szkarlatyna, RHD), **B** = *S. agalactiae* (zakażenia noworodków), **C** = *S. equi/dysgalactiae*, **D** = *Enterococcus* (kiedyś) + *S. bovis*. ***S. mitis*** wraz z całą **grupą viridans/mitis** (Q153) — paciorkowce zieleniące — **NIE MA antygenu Lancefield**! Ściana jest morfologicznie ”niesklasyfikowalna” w tym schemacie. Stąd **E = brak poprawnej odpowiedzi**. Pułapki: **(A, B, C, D)** — wszystkie konkretne grupy są błędne, viridans/mitis są poza systemem Lancefield. Klucz dydaktyczny: jeżeli pytanie o Lancefield + viridans-group (mitis, sanguinis, mutans, salivarius, anginosus) → automatycznie ”brak grupy”.',
 'e_mju_zal_2025'),

('mju-zal-156', 'MJU-ZAL',
 'Plamki Koplika są charakterystyczne dla wirusa:',
 '[
     {
       "id": "a",
       "text": "odry"
     },
     {
       "id": "b",
       "text": "różyczki"
     },
     {
       "id": "c",
       "text": "HIV"
     },
     {
       "id": "d",
       "text": "HBV"
     },
     {
       "id": "e",
       "text": "świnki"
     }
   ]'::jsonb,
 'a',
 '**Plamki Koplika** (*Koplik spots*) — białe punkciki z czerwoną otoczką na **błonie śluzowej policzków naprzeciw zębów trzonowych górnych**. Patognomoniczne dla **odry** (*Measles*, *Morbillivirus*, paramyxowirus RNA) — pojawiają się **2-4 dni PRZED wysypką skórną**, w fazie nieżytowej. Klinicznie ważne: pozwalają na **wczesną diagnozę** i izolację chorego (odra jest wysoce zakaźna — R0 ~12-18, najwyższe z chorób zakaźnych ludzi). Pułapki — *inne wysypki wirusowe*: **(B) różyczka** (*Rubella*) — plamki Forschheimera na podniebieniu miękkim (rzadziej), wysypka skórna z węzłami chłonnymi za uchem. **(C) HIV** — brak charakterystycznych plamek śluzówkowych w fazie ostrej. **(D) HBV** — żółtaczka, brak plamek śluzówkowych. **(E) świnka** (*Mumps*) — zapalenie ślinianek przyusznych, brak plamek. Klucz mnemoniczny: *plamki Koplika = odra; pierwsze, śluzówkowe, przed wysypką*.',
 'e_mju_zal_2025'),

('mju-zal-157', 'MJU-ZAL',
 'Zewnątrzkomórkowy wielocukier wytwarzają wszystkie bakterie za wyjątkiem:',
 '[
     {
       "id": "a",
       "text": "Streptococcus salivarius"
     },
     {
       "id": "b",
       "text": "Streptococcus parasanguinis"
     },
     {
       "id": "c",
       "text": "Streptococcus mutans"
     },
     {
       "id": "d",
       "text": "Actinomyces viscosus"
     },
     {
       "id": "e",
       "text": "Rothia dentocariosa"
     }
   ]'::jsonb,
 'b',
 '**Zewnątrzkomórkowe polisacharydy (EPS)** to składnik matrycy biofilmu (Q101/2019) — produkują je głównie bakterie posiadające **glukozylotransferazy (GTF)** lub **fruktozylotransferazy (FTF)**. ***S. parasanguinis*** — z grupy mitis (Q153), pionier zdrowej płytki, NIE wytwarza zewnątrzkomórkowych polimerów cukrowych jak inni paciorkowce próchnicowo aktywni. Stąd **B**. Pozostałe **wytwarzają EPS**: **(A) S. salivarius** — produkuje **lewan** (polimer fruktozy) z sacharozy FTF (Q34/2023, Q123/2019). **(C) S. mutans** — produkuje **glukany (mutany)** GTF (Q6/2023, Q33/2023) — fundament kariogenności. **(D) A. viscosus** — produkuje **levan-like polimery** (stąd nazwa *viscosus* = lepki). **(E) R. dentocariosa** — produkuje śluzowate ekstracelularne polisacharydy. Klucz: *S. parasanguinis* = mitis, pionier, nie matrycowy.',
 'e_mju_zal_2025'),

('mju-zal-158', 'MJU-ZAL',
 'Jaki związek może przeprowadzać alkilację reszt terminalnych: hydroksylowej, karboksylowej, aminowej?',
 '[
     {
       "id": "a",
       "text": "tlenek etylenu"
     },
     {
       "id": "b",
       "text": "formaldehyd"
     },
     {
       "id": "c",
       "text": "nadtlenek wodoru"
     },
     {
       "id": "d",
       "text": "odpowiedzi A i B"
     },
     {
       "id": "e",
       "text": "odpowiedzi A, B i C"
     }
   ]'::jsonb,
 'd',
 '**Alkilacja** = wprowadzenie grupy alkilowej (-CH3, -CH2-) do reaktywnych grup funkcyjnych (-OH, -COOH, -NH2, -SH) w białkach i kwasach nukleinowych → trwałe modyfikacje denaturujące. **Klasyczne alkilatory dezynfekcyjne/sterylizujące**: **(A) Tlenek etylenu (EtO)** — gaz, sterylizacja niskotemperaturowa wrażliwych narzędzi (np. plastiki, elektronika); alkiluje DNA i białka. **(B) Formaldehyd (HCHO)** — utrwalacz histologiczny + sterylizator gazowy; tworzy mostki metylenowe między aminokwasami. Stąd **D = A + B**. **(C) Nadtlenek wodoru (H2O2)** — NIE jest alkilatorem! H2O2 to **utleniacz** generujący wolne rodniki •OH (Q148/2019). Mechanizm zupełnie inny. Stąd opcja E (A+B+C) jest pułapką. Klucz dydaktyczny: dwa wielkie mechanizmy dezynfekcji to **alkilacja** (EtO, HCHO, GA) i **utlenianie** (H2O2, PAA, NaOCl, jod, KMnO4) — Q42/2025.',
 'e_mju_zal_2025'),

('mju-zal-159', 'MJU-ZAL',
 'Lipopolisacharyd nie wchodzi w skład ściany u:',
 '[
     {
       "id": "a",
       "text": "Porphyromonas gingivalis"
     },
     {
       "id": "b",
       "text": "Lactobacillus casei"
     },
     {
       "id": "c",
       "text": "Veillonella parvula"
     },
     {
       "id": "d",
       "text": "Neisseria mucosa"
     },
     {
       "id": "e",
       "text": "Prevotella intermedia"
     }
   ]'::jsonb,
 'b',
 '**Lipopolisacharyd (LPS)** = endotoksyna **bakterii Gram-UJEMNYCH**, składnik błony zewnętrznej. Struktura: **lipid A** (toksyczna kotwica) + **rdzeń węglowodanowy** + **antygen O** (zmienny łańcuch). ***Lactobacillus casei*** to **Gram-DODATNIA pałeczka** (Q4 z 2023, Q124/2019) — w ścianie ma peptydoglikan + LTA/WTA (Q154), brak LPS. Stąd **B**. Pozostałe to **Gram-UJEMNE**, wszystkie mają LPS lub LOS: **(A) P. gingivalis** — Gram(-), LPS atypowy (lipid A z 5 łańcuchami acylowymi zamiast 6 → słabsza aktywacja TLR4). **(C) V. parvula** — Gram(-) ziarniak beztlenowy (Q66/2022), ma LPS. **(D) N. mucosa** — Gram(-), ma **LOS** (lipooligosacharyd — wersja LPS bez antygenu O, charakterystyczna dla *Neisseria* — Q11/2023). **(E) P. intermedia** — Gram(-), LPS. Klucz: LPS = tylko Gram(-); Gram(+) ma LTA/WTA.',
 'e_mju_zal_2025'),

('mju-zal-160', 'MJU-ZAL',
 'W przypadku podejrzenia zakażenia jamy ustnej związanego z używaniem protez, należy wykonać badanie mikrobiologiczne wykorzystując podłoże:',
 '[
     {
       "id": "a",
       "text": "Löwensteina-Jensena"
     },
     {
       "id": "b",
       "text": "Thayera-Martina"
     },
     {
       "id": "c",
       "text": "Sabourauda"
     },
     {
       "id": "d",
       "text": "SF (z selenianem sodu)"
     },
     {
       "id": "e",
       "text": "agar czekoladowy"
     }
   ]'::jsonb,
 'c',
 '**Zakażenie protetyczne jamy ustnej** = **kandydoza protetyczna** (*denture stomatitis*) — ***Candida albicans*** dominuje (Q15/2023, Q83/2022, Q108/2019). Akryl protezy adsorbuje ślinę → osłonka pseudomucynowa → adhezja *Candida* przez Hwp1, Als → biofilm → zapalenie błony śluzowej pod protezą (typ I-III wg Newtona). Diagnostyka: **podłoże Sabourauda** (Q44/2023, Q130/2019) — niskie pH (5,6), wysoka glukoza, chloramfenikol → selekcjonuje grzyby. Pułapki — *inne podłoża*: **(A) Löwenstein-Jensen** — dla *Mycobacterium* (Q46/2023), zawiera zieleń malachitową + jaja kurze; izolacja prątków. **(B) Thayer-Martin** — selektywne dla *N. gonorrhoeae* (zawiera vankomycynę, kolistynę, nystatynę, trimetoprim — VCNT). **(D) SF / selenian sodu** — wzbogacenie dla pałeczek Gram(-) jelitowych (*Salmonella*, *Shigella*). **(E) agar czekoladowy** — dla *Haemophilus*, *Neisseria* (Q106/2019). Klucz: protezy = *Candida* = Sabouraud.',
 'e_mju_zal_2025'),

('mju-zal-161', 'MJU-ZAL',
 'Rolę autoinduktorów dla bakterii Gram-ujemnych w biofilmie pełnią:',
 '[
     {
       "id": "a",
       "text": "alfa-butyrylolaktony"
     },
     {
       "id": "b",
       "text": "gamma-butyrylolaktony"
     },
     {
       "id": "c",
       "text": "acylowane laktony homoseryny"
     },
     {
       "id": "d",
       "text": "acylowane laktony homocysteiny"
     },
     {
       "id": "e",
       "text": "trans-aminolaktony"
     }
   ]'::jsonb,
 'c',
 'Powtórka z 2019 (Q103) i 2023 (Q30) — **AHL (N-acyl-homoserine lactones)** to klasyczne autoinduktory **bakterii Gram-UJEMNYCH** w quorum sensing. Małe lipofilne cząsteczki, swobodnie dyfundują przez błonę zewnętrzną. System *LuxI/LuxR*: *LuxI* syntetaza AHL, *LuxR* receptor cytoplazmatyczny. Aktywują geny biofilmu, wirulencji, bioluminescencji. Pułapki: **(A) alfa-butyrylolaktony** — atypowa modyfikacja, nieklasyczne. **(B) gamma-butyrylolaktony** — autoinduktory **Streptomyces** (bakterie glebowe Gram+), nie typowe dla jamy ustnej. **(D) acylowane laktony homocysteiny** — niuans! Homoseryna (HSL) vs homocysteina — różnica jednej grupy SH; podpucha o jeden atom. **(E) trans-aminolaktony** — nieistniejąca klasa. Klucz: **AHL = Gram(-)**, **AIP = Gram(+) oligopeptydy**, **AI-2 (DPD) = uniwersalny** (interspecies).',
 'e_mju_zal_2025'),

('mju-zal-162', 'MJU-ZAL',
 'Charakterystyczne ”kolby kukurydzy” w płytce poddziąsłowej wytwarzają:',
 '[
     {
       "id": "a",
       "text": "Lactobacillus casei"
     },
     {
       "id": "b",
       "text": "Eubacterium yurii"
     },
     {
       "id": "c",
       "text": "Actinomyces viscosus"
     },
     {
       "id": "d",
       "text": "Actinomyces naeslundii"
     },
     {
       "id": "e",
       "text": "Fusobacterium nucleatum"
     }
   ]'::jsonb,
 'b',
 '**”Kolby kukurydzy”** (*corn cob structures*) — charakterystyczne agregaty mikrobiologiczne w płytce poddziąsłowej widoczne w SEM/TEM, gdzie centralna pałeczka (np. ***Eubacterium yurii***) jest obłożona radialnie przez ziarniaki paciorkowców → wygląd przypominający kolbę kukurydzy lub szczotkę do butelek. ***E. yurii*** to Gram(+) beztlenowiec, klasyczny ”trzon” struktury kolby. **Funkcja**: koagregacja międzygatunkowa stabilizuje strukturę biofilmu. Pułapki — inne struktury w biofilmie: **(C, D) Actinomyces viscosus/naeslundii** — tworzą ”corn cob” z paciorkowcami też, ale historycznie nazwa ”kolby kukurydzy” przypisywana *Eubacterium*. **(E) Fusobacterium nucleatum** — tworzy struktury ”bridge” (*bridging organism*) między pierwszymi a późnymi kolonizatorami (Q24/2023), ale to inna geometria. **(A) L. casei** — Gram(+) pałeczka, nie tworzy ”kolb”. Klucz: kolby kukurydzy = *E. yurii* (lub *Actinomyces*) jako trzon + paciorkowce obłożone.',
 'e_mju_zal_2025'),

('mju-zal-163', 'MJU-ZAL',
 'U pacjentów z zaawansowaną chorobą przyzębia i głębokimi kieszonkami okołozębowymi stwierdza się obecność bakterii należących do kompleksu czerwonego, czyli:',
 '[
     {
       "id": "a",
       "text": "Porphyromonas gingivalis, Treponema denticola, Tannerella forsythia"
     },
     {
       "id": "b",
       "text": "Porphyromonas gingivalis, Prevotella intermedia, Peptostreptococcus anaerobius"
     },
     {
       "id": "c",
       "text": "Streptococcus mutans, Lactobacillus acidophilus"
     },
     {
       "id": "d",
       "text": "Candida albicans, Candida glabrata"
     },
     {
       "id": "e",
       "text": "Actinomyces israelii i inne promieniowce"
     }
   ]'::jsonb,
 'a',
 '**Kompleks czerwony Socranskyego** (1998) — klasyczna triada periodontopatogenów przewlekłego periodontitis dorosłych: ***Porphyromonas gingivalis*** (Q19/2019, Q23/2023) + ***Treponema denticola*** (Q117/2019) + ***Tannerella forsythia*** (dawniej *Bacteroides forsythus*). Stąd **A**. Synergiczna współpraca: *P. gingivalis* (gingipainy → niszczy IgA, kolagen), *T. denticola* (dentilizyna, motilność → wnika do nabłonka), *T. forsythia* (cysteinowe proteazy, SLP osłonka). Pozostałe to **inne kompleksy lub poza klasyfikacją**: **(B) P. intermedia + Peptostreptococcus** — kompleks **pomarańczowy**, prekursor czerwonego (oranizacja-rekrutacja czerwonego do biofilmu). **(C) S. mutans + Lactobacillus** — patogeny próchnicy, NIE periodontitis (źle pomylone choroby!). **(D) Candida** — kandydoza śluzówkowa, nie periodontitis. **(E) Actinomyces** — promienica lub komensal, nie czerwony. **Typo źródłowy**: ”Porphyromonax” → naprawione na ”Porphyromonas”. Klucz: czerwony = P.g. + T.d. + T.f.',
 'e_mju_zal_2025'),

('mju-zal-164', 'MJU-ZAL',
 'Zdolność wytwarzania lewanu z sacharozy posiada:',
 '[
     {
       "id": "a",
       "text": "Streptococcus salivarius"
     },
     {
       "id": "b",
       "text": "Streptococcus sanguinis"
     },
     {
       "id": "c",
       "text": "Streptococcus oralis"
     },
     {
       "id": "d",
       "text": "Streptococcus mitis"
     },
     {
       "id": "e",
       "text": "Streptococcus gordonii"
     }
   ]'::jsonb,
 'a',
 'Powtórka z 2019 (Q123) i 2023 (Q34) — ***S. salivarius*** produkuje **lewan** (polimer fruktozy) dzięki **fruktozylotransferazie (FTF)**. Mechanizm: sacharoza → glukoza (uwolniona) + fruktoza polimeryzowana do lewanu = matryca śluzowatych kolonii. Nisza: **grzbiet języka** (*saliva-rius*). Pułapki — wszystkie pozostałe to **grupa mitis** (Q153): **(B) S. sanguinis** — pionier zdrowej płytki, antagonista *S. mutans*. **(C) S. oralis** — komensal, kwasochwiejny. **(D) S. mitis** — bardzo podobny do *oralis*, niesklasyfikowany Lancefield (Q155). **(E) S. gordonii** — koagreguje z *Actinomyces*, ”pomost” pierwszych kolonizatorów. **Żaden z grupy mitis NIE produkuje lewanu** — to specyficzność *S. salivarius* (grupa salivarius — wraz z *S. vestibularis*). Klucz dydaktyczny: enzymy/polimery wg gatunku — **S. mutans → glukany (GTF) → próchnica**; **S. salivarius → lewan (FTF) → język**; **mitis-group → bez polimerów EPS**.',
 'e_mju_zal_2025'),

('mju-zal-165', 'MJU-ZAL',
 'Skrót EPS oznacza:',
 '[
     {
       "id": "a",
       "text": "zewnątrzkomórkowe substancje polimeryczne, które odpowiadają za stabilizację biofilmu"
     },
     {
       "id": "b",
       "text": "typ endotoksyny charakterystycznej dla pałeczek Gram-ujemnych bytujących w jamie ustnej"
     },
     {
       "id": "c",
       "text": "typ endotoksyny charakterystycznej dla ziarniaków Gram-ujemnych bytujących w jamie ustnej"
     },
     {
       "id": "d",
       "text": "egzotoksynę produkowaną przez Porphyromonas gingivalis"
     },
     {
       "id": "e",
       "text": "rodzaj adhezyn występujących u grzybów z rodzaju Candida"
     }
   ]'::jsonb,
 'a',
 '**EPS** = ***Extracellular Polymeric Substances*** — zewnątrzkomórkowe substancje polimeryczne stanowiące **matrycę biofilmu** (Q101/2019). Skład: **(1)** polisacharydy (glukany, lewany, alginiany — najliczniejsze), **(2)** białka (adhezyny, enzymy), **(3)** eDNA (zewnątrzkomórkowe DNA z lizowanych komórek), **(4)** lipidy, **(5)** woda (do 97% objętości). Funkcje: ”cement” strukturalny, ochrona przed antybiotykami i fagocytozą, retencja substratów, gradient chemiczny. Pułapki: **(B, C) endotoksyna** — to **LPS/LOS** (Q159), nie EPS; pomylenie skrótów. **(D) egzotoksyna P. gingivalis** — to **gingipainy** (Q119/2019). **(E) adhezyny Candida** — to **Hwp1, Als (Agglutinin-like sequence)**, nie EPS. Klucz mnemoniczny: **EPS = matryca biofilmu** = polisacharydy + białka + eDNA.',
 'e_mju_zal_2025'),

('mju-zal-166', 'MJU-ZAL',
 'Kwas sialowy powierzchni komórek nabłonka może być usunięty przez:',
 '[
     {
       "id": "a",
       "text": "neuraminidazę"
     },
     {
       "id": "b",
       "text": "mutazę"
     },
     {
       "id": "c",
       "text": "amylazę"
     },
     {
       "id": "d",
       "text": "trypsynę"
     },
     {
       "id": "e",
       "text": "proteazę"
     }
   ]'::jsonb,
 'a',
 '**Neuraminidaza** (sialidaza, NAM) = enzym hydrolizujący wiązanie α-glikozydowe **kwasu sialowego** (kwas N-acetyloneuraminowy, NeuAc) z glikoprotein/glikolipidów powierzchni komórek. Klinicznie znaczenie: **(1)** wirus grypy ma **neuraminidazę (N)** w otoczce — uwalnia nowe wiriony od komórki (cel oseltamiwiru/Tamiflu). **(2)** ***S. pneumoniae*** wydziela NAM → ekspozycja receptorów dla adhezji. **(3)** ***S. oralis*** i ***S. mitis*** wytwarzają NAM (Q24/2025-Q174) → odsłaniają **galaktozę** rozpoznawaną przez *Actinomyces*, *Eikenella*, *Prevotella*. Pułapki: **(B) mutaza** — enzym izomeryzujący (np. fosfoglukomutaza); nic wspólnego z sialowem. **(C) amylaza** — hydroliza skrobi (α-1,4-glikozydowe); inny substrat. **(D) trypsyna** — proteaza serynowa rozkładająca wiązania peptydowe (białka); nie cukry. **(E) proteaza** — ogólnie rozkłada białka, nie sjalowe. Klucz: neuraminidaza ↔ kwas sialowy; jeden enzym, jedna funkcja.',
 'e_mju_zal_2025'),

('mju-zal-167', 'MJU-ZAL',
 'Na wzrost kolonii i aktywności Porphyromonas gingivalis ma wpływ:',
 '[
     {
       "id": "a",
       "text": "wzrost pH"
     },
     {
       "id": "b",
       "text": "wzrost temperatury"
     },
     {
       "id": "c",
       "text": "spadek pH"
     },
     {
       "id": "d",
       "text": "spadek temperatury"
     },
     {
       "id": "e",
       "text": "dostępność CO2"
     }
   ]'::jsonb,
 'a',
 '***P. gingivalis*** jest **asacharolityczna** — energetycznie zależna od proteolizy białek do peptydów + amoniaku → **podnosi pH środowiska do alkalicznego** (7,5-8). Stąd preferuje **wzrost pH** (Q119/2019, Q23/2023). Klinicznie: w kieszonkach okołozębowych pH wzrasta z 7,2 (zdrowie) do ~7,9 (zaawansowane periodontitis) — dokładnie środowisko *P. gingivalis*. Mechanizm: **gingipainy Rgp/Kgp** (proteazy cysteinowe) rozkładają białka GCF, kolagen, hemoglobinę → uwolnione peptydy + Fe (z heminy) + alkaliczne produkty fermentacji aminokwasów (kadawerina, putrescyna, amoniak). Pułapki: **(C) spadek pH** — to środowisko próchnicowe (*S. mutans*, *Lactobacillus* — pH 4,5-5,5); *P. gingivalis* tam nie rośnie. **(B, D) temperatura** — *P. gingivalis* jest mezofilna jak większość ludzkich patogenów (37°C). **(E) CO2** — *P. gingivalis* to **bezwzględny beztlenowiec**, nie kapnofil; CO2 nie pomaga (i nawet nie tlen).',
 'e_mju_zal_2025'),

('mju-zal-168', 'MJU-ZAL',
 'Drobnoustroje zdolne do rozkładu kwasu mlekowego do słabszych kwasów w płytce nazębnej to:',
 '[
     {
       "id": "a",
       "text": "Streptococcus sanguinis"
     },
     {
       "id": "b",
       "text": "Streptococcus mitis"
     },
     {
       "id": "c",
       "text": "Veillonella spp."
     },
     {
       "id": "d",
       "text": "Neisseria spp."
     },
     {
       "id": "e",
       "text": "Enterococcus spp."
     }
   ]'::jsonb,
 'c',
 'Powtórka z 2019 (Q138), 2022 (Q66) i 2023 (Q19) — ***Veillonella spp.*** to **”uliczny śmieciarz”** jamy ustnej, fermentuje **kwas mlekowy** (z *S. mutans*, *Lactobacillus*) do **słabszych kwasów: octowego i propionowego** + CO2 + H2. Mechanizm: szlak metylomalonyl-CoA / sukcynian. Klinicznie: **funkcja potencjalnie ANTYKARIOGENNA** — redukuje silny demineralizator (mlekowy, pKa 3,86) do słabszych (octowy 4,76, propionowy 4,87). Stąd *Veillonella* w zdrowej płytce w obfitości to dobry znak. Pułapki: **(A, B) S. sanguinis, S. mitis** — paciorkowce zieleniące, **produkują** kwasy (homolaktyczna fermentacja), nie rozkładają. **(D) Neisseria spp.** — komensale (Q114/2019), nie rozkładają mlekowego. **(E) Enterococcus spp.** — komensale jelitowe (Q105/2019), w jamie ustnej minimalna rola, nie rozkładają mlekowego. Klucz: *Veillonella = lactate → acetate + propionate*, jedyna w jamie ustnej z tą funkcją.',
 'e_mju_zal_2025'),

('mju-zal-169', 'MJU-ZAL',
 'Podwyższone ryzyko rozwoju zapalenia przyzębia wiąże się bezpośrednio ze zwiększoną ilością izolowanych z płytki nazębnej:',
 '[
     {
       "id": "a",
       "text": "Bacteroides i Porphyromonas"
     },
     {
       "id": "b",
       "text": "Porphyromonas i Prevotella"
     },
     {
       "id": "c",
       "text": "Bacteroides, Porphyromonas i Prevotella"
     },
     {
       "id": "d",
       "text": "Porphyromonas i Fusobacterium"
     },
     {
       "id": "e",
       "text": "Bacteroides, Porphyromonas i Fusobacterium"
     }
   ]'::jsonb,
 'b',
 '**Najsilniejsza korelacja z periodontitis**: ***Porphyromonas gingivalis*** (Q19/2019, czerwony kompleks — Q163) + ***Prevotella intermedia*** (Q18/2019, pomarańczowy kompleks). Stąd **B**. **Klasyczny duet diagnostyczny** w mikrobiologii zaawansowanego periodontitis. **Bacteroides** (różne gatunki) — historycznie kompletny rodzaj obejmował *Porphyromonas* i *Prevotella*, ale **w 1988 r. taksonomicznie wyodrębniono**: ***Bacteroides*** jelitowe (jelito grube), ***Porphyromonas*** (jama ustna, pigmentowane), ***Prevotella*** (jama ustna, niepigmentowane). Stąd w pytaniu *Bacteroides* (A, C, E) to **stara nazwa** — niepoprawne dla periodontologii. **(D) Fusobacterium** — *bridge organism* (kompleks pomarańczowy/zielony), wspomaga ale nie jest centralnym czynnikiem ryzyka jak *P. gingivalis* + *P. intermedia*. Klucz: zaawansowane periodontitis = *Porphyromonas* + *Prevotella*.',
 'e_mju_zal_2025'),

('mju-zal-170', 'MJU-ZAL',
 'Pojęcie kryptotypu odnosi się do:',
 '[
     {
       "id": "a",
       "text": "epitopu na komórce, który ujawnia się po usunięciu komórki"
     },
     {
       "id": "b",
       "text": "epitopu dostępnego w strukturze antygenu, ujawniającego się dopiero po zmianie jego konformacji"
     },
     {
       "id": "c",
       "text": "przeciwciała skierowanego przeciw własnym tkankom"
     },
     {
       "id": "d",
       "text": "epitopu ulegającego wiązaniu przez komórki nowotworowe"
     },
     {
       "id": "e",
       "text": "wszystkie odpowiedzi są prawidłowe"
     }
   ]'::jsonb,
 'b',
 '**Kryptotyp** (*cryptotope*, kryptotop) = **”ukryty epitop”** — fragment antygenu **niedostępny** dla przeciwciała w natywnej konformacji białka, **odsłonięty po denaturacji, proteolizie lub zmianie konformacji** (np. po związaniu ligandu, kwasie, ogrzewaniu). Klinicznie ważne: niektóre choroby autoimmunologiczne wynikają z odsłonięcia kryptotypów — np. **toczeń (SLE)**: martwica → uwolnienie wewnątrzkomórkowych antygenów (DNA, nukleoproteiny) → autoprzeciwciała przeciw ”nowym” epitopom. Pułapki: **(A) epitop po usunięciu komórki** — to nieprecyzyjna definicja, ale brzmi podobnie (mała różnica niuansowa). **(C) przeciwciała przeciw własnym tkankom** — to **autoprzeciwciała**, nie kryptotyp (kryptotyp to *epitop*, nie przeciwciało). **(D) epitop nowotworowy (TAA)** — to *Tumor-Associated Antigen*, też inne pojęcie. **(E) wszystkie** — pułapka *„wszystkie powyższe”* (Q11/2019 - regular trap).',
 'e_mju_zal_2025'),

('mju-zal-171', 'MJU-ZAL',
 'W ciążowym zaawansowanym zapaleniu przyzębia znaczącą rolę pełnią:',
 '[
     {
       "id": "a",
       "text": "Porphyromonas gingivalis w III trymestrze ciąży"
     },
     {
       "id": "b",
       "text": "Porphyromonas gingivalis w II trymestrze ciąży"
     },
     {
       "id": "c",
       "text": "Prevotella intermedia w III trymestrze ciąży"
     },
     {
       "id": "d",
       "text": "Prevotella intermedia w II trymestrze ciąży"
     },
     {
       "id": "e",
       "text": "Candida w III trymestrze ciąży"
     }
   ]'::jsonb,
 'd',
 '**Ciążowe zapalenie przyzębia** = ***Prevotella intermedia*** + **II trymestr** (Q22/2023, Q58/2022, Q118/2019). Mechanizm: skok **estradiolu i progesteronu** w **II trymestrze** (najwyższe stężenia ~14-20 tydzień) → *P. intermedia* wykorzystuje hormony jako *„zamiennik menadionu”* (witaminy K) w metabolizmie → wybuchowy wzrost (10-55x baseline) → **gingivitis gravidarum** / **epulis ciążowy**. Pułapki — kombinacje patogen × trymestr: **(A, B) P. gingivalis** — przewlekłe periodontitis dorosłych, **niezhormonozależne**; nie zmienia się znacząco w ciąży. **(C) P. intermedia III trymestr** — niuans! Pik jest w II, w III stabilizacja lub spadek; częsta pułapka. **(E) Candida III trymestr** — kandydoza pochwy (II, III trymestr) jest powszechna, ale nie periodontitis. Klucz mnemoniczny: **P. intermedia + II trymestr + menadion-mimicry = ciążowy gingivitis**.',
 'e_mju_zal_2025'),

('mju-zal-172', 'MJU-ZAL',
 'Korreceptor HIV to:',
 '[
     {
       "id": "a",
       "text": "CCR8"
     },
     {
       "id": "b",
       "text": "CCR5"
     },
     {
       "id": "c",
       "text": "CXCR8"
     },
     {
       "id": "d",
       "text": "CXCR2"
     },
     {
       "id": "e",
       "text": "CXCR1"
     }
   ]'::jsonb,
 'b',
 '**HIV (Human Immunodeficiency Virus)** wchodzi do limfocytów T CD4+ i makrofagów przez **dwustopniowy proces**: **(1) wiązanie podstawowe** do **CD4** (główny receptor) → konformacja gp120, **(2) wiązanie z korreceptorem** = ***CCR5*** (na makrofagach, monocytach, limfocytach T pamięci) lub ***CXCR4*** (na limfocytach T naiwnych). Stąd HIV dzieli się na: **R5-tropowe** (wczesna infekcja, CCR5) i **X4-tropowe** (faza późna, CXCR4). Klinicznie: ***mutacja CCR5-Δ32*** (delecja 32pz, frekwencja ~10% u białych Europejczyków) → homozygoty są **odporne na HIV-1**! Stąd kierunek terapeutyczny: **maraviroc** (antagonista CCR5) i CCR5 KO transplantacja (Berlin Patient, London Patient — wyleczone z HIV przez przeszczep CCR5-Δ32 szpiku). Pułapki: **(A) CCR8** — ekspresja w Th2, eozynofile; niezwiązany z HIV. **(C, D, E) CXCR8/2/1** — inne receptory chemokin (IL-8 receptor, etc.). Klucz: HIV = CD4 + CCR5/CXCR4.',
 'e_mju_zal_2025'),

('mju-zal-173', 'MJU-ZAL',
 'Które z poniższych komórek wykazują jednoetapową adsorpcję wirusową?',
 '[
     {
       "id": "a",
       "text": "neutrofile"
     },
     {
       "id": "b",
       "text": "makrofagi"
     },
     {
       "id": "c",
       "text": "erytrocyty"
     },
     {
       "id": "d",
       "text": "limfocyty T"
     },
     {
       "id": "e",
       "text": "komórki nabłonka"
     }
   ]'::jsonb,
 'c',
 '**Adsorpcja jednoetapowa** = wirus wiąże się od razu z **jednym receptorem** bez aktywnego sygnału z komórki gospodarza. Klasyczny model: **erytrocyty** + wirus grypy (*Influenza A*). Mechanizm: **HA (hemaglutynina)** wirusa wiąże się z **kwasem sialowym** powierzchni erytrocytu → aglutynacja widoczna gołym okiem (test HA — diagnostyka). Erytrocyt nie ma jądra → nie wspiera replikacji → wirion ”utknie” na powierzchni jako klasyczny model in vitro. Pułapki: **(A, B, D, E) komórki jądrowe** — adsorpcja **dwuetapowa lub wieloetapowa**: receptor podstawowy + korreceptor → sygnalizacja → fuzja błon → internalizacja. Przykłady: **HIV** (Q172) — CD4 + CCR5/CXCR4 (limfocyty, makrofagi). **Adenowirusy** — receptor CAR + integryny αvβ3/5. **Rinowirusy** — ICAM-1. Wszystkie wymagają **sygnalizacji od komórki**. Klucz dydaktyczny: erytrocyty = ”martwa” adsorpcja jednostopniowa = model HA testowania.',
 'e_mju_zal_2025'),

('mju-zal-174', 'MJU-ZAL',
 'Neuraminidaza wytwarzana przez Streptococcus oralis i Streptococcus mitis typu 1 uwalnia ligand galaktozylowy rozpoznawany przez:',
 '[
     {
       "id": "a",
       "text": "Actinomyces spp."
     },
     {
       "id": "b",
       "text": "Eikenella corrodens"
     },
     {
       "id": "c",
       "text": "Prevotella intermedia"
     },
     {
       "id": "d",
       "text": "wszystkie odpowiedzi są prawidłowe"
     },
     {
       "id": "e",
       "text": "wszystkie odpowiedzi są nieprawidłowe"
     }
   ]'::jsonb,
 'd',
 '**Sukcesja mikrobiologiczna w biofilmie**: pierwsi kolonizatorzy (Q37/2025-Q187 — paciorkowce grupy mitis) wytwarzają **neuraminidazy (sialidazy)** → odcinają kwas sialowy z osłonki nabytej → **odsłaniają receptory galaktozylowe** (β-Gal). Te receptory są rozpoznawane przez **późniejsze kolonizatory** posiadające specyficzne adhezyny galaktozowe: **(A) Actinomyces spp.** — fimbrie typu 2 wiążące β-Gal (adhezja do nabłonka i odsłoniętej osłonki). **(B) Eikenella corrodens** — lektyna galaktozospecyficzna. **(C) Prevotella intermedia** — adhezyny do galaktozy + niska wymaganość hormonalna (Q171). Wszystkie trzy korzystają z ”przygotowania terenu” przez paciorkowce → **D = wszystkie prawidłowe**. Klucz dydaktyczny: **sukcesja biofilmu jest enzymatycznie kierowana** — neuraminidaza usuwa sialowe → galaktoza odsłonięta → późni kolonizatorzy mają receptor. Mechanizm ekologicznej sukcesji.',
 'e_mju_zal_2025'),

('mju-zal-175', 'MJU-ZAL',
 'Ksylitol w diecie redukuje próchnicogenny potencjał płytki nazębnej, ponieważ:',
 '[
     {
       "id": "a",
       "text": "jest aktywnie metabolizowany przez S. mutans do kwasów słabych"
     },
     {
       "id": "b",
       "text": "nie jest metabolizowany przez bakterie płytki nazębnej"
     },
     {
       "id": "c",
       "text": "hamuje wydzielanie śliny u pacjenta"
     },
     {
       "id": "d",
       "text": "system fruktozylotransferazy transportuje ksylitol do wnętrza komórki Streptococcus sobrinus, gdzie podlega fosforylacji, defosforylacji i wydaleniu"
     },
     {
       "id": "e",
       "text": "odpowiedzi B i D są prawidłowe"
     }
   ]'::jsonb,
 'e',
 '**Ksylitol** = poliol pięciowęglowy (C5H12O5) — substancja słodząca o aktywnym **mechanizmie antykariogennym** (Q80/2022), nie tylko pasywnym jak sorbitol. **Dwa mechanizmy w jednym** (stąd E): **(B) NIEFERMENTOWALNY** przez *S. mutans* i *Lactobacillus* — brak produkcji kwasów. **(D) *Futile cycle* w *S. sobrinus***: bakteria transportuje ksylitol systemem PEP-PTS fruktozylotransferazy → fosforyluje do ksylitol-5-fosforanu → ten związek **toksyczny dla bakterii** (interferuje z glikolizą) → bakteria musi go defosforylować i wydalić → **strata ATP** → osłabienie populacji. Stąd ksylitol nie tylko ”nie karmi” próchnicy (jak sorbitol), ale **aktywnie ją osłabia**. Pułapki: **(A)** *aktywnie metabolizowany* — odwrócenie; ksylitol NIE jest metabolizowany. **(C)** *hamuje ślinę* — odwrócenie; ksylitol pobudza wydzielanie śliny (efekt mechaniczny + smakowy). Klucz: ksylitol = ”pasożytuje na patogenie” + niefermentowalny — kombinacja idealna.',
 'e_mju_zal_2025');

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

-- KONIEC BATCHA: e_mju_zal_2025 (A -- pytania 1-25 ze zrodla)
-- 25 pytan
