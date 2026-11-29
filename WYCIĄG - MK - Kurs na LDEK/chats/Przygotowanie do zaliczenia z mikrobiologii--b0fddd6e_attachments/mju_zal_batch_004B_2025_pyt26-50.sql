-- ============================================================
-- BATCH: e_mju_zal_2025 (B -- pytania 26-50 ze zrodla)
-- IDs:   mju-zal-176 ... mju-zal-200
-- Topic: MJU-ZAL (Zaliczenie calosciowe) -- JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Zrodlo: Egzamin MJU Termin 1. 2024/25 (pytania 26-50)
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

('mju-zal-176', 'MJU-ZAL',
 'Spośród poniższych środków dezynfekcyjnych wybierz wyłącznie te uszkadzające błonę komórkową bakterii:',
 '[
     {
       "id": "a",
       "text": "podchloryn, chlorheksydyna, bromki"
     },
     {
       "id": "b",
       "text": "podchloryn, aldehyd glutarynowy, formaldehyd"
     },
     {
       "id": "c",
       "text": "chlorheksydyna, alkohole, fenole"
     },
     {
       "id": "d",
       "text": "chlorheksydyna, alkohole, podchloryn"
     },
     {
       "id": "e",
       "text": "wszystkie powyższe odpowiedzi są nieprawidłowe"
     }
   ]'::jsonb,
 'c',
 '**Trzy główne mechanizmy dezynfekcji** (Q148/2019, Q42/2025-Q192): **(1) Uszkodzenie błony cytoplazmatycznej** — *chlorheksydyna* (biguanid, łączy się z ujemnie naładowanymi fosfolipidami), *alkohole* (etanol, izopropanol — denaturacja białek + rozpuszczenie lipidów), *fenole* (precypitacja białek + uszkodzenie błony). **(2) Utlenianie** — podchloryn (HOCl), H2O2, KMnO4, jod, kwas nadoctowy. **(3) Alkilacja** — aldehyd glutarynowy, formaldehyd, tlenek etylenu (Q158/2025). Stąd **C** = trzy klasyczne błonowo-uszkadzające. Pułapki: **(A) podchloryn** to UTLENIACZ, nie błonowo. **(B) aldehydy** to ALKILATORY. **(D) podchloryn** miesza mechanizmy. Klucz: trzy kategorie mechanizmów to fundamentalna klasyfikacja środków dezynfekcyjnych — *błonowe* (CHX, alkohole, fenole), *utleniające* (chlor, jod, nadtlenki, kwasy), *alkilujące* (aldehydy, EtO).',
 'e_mju_zal_2025'),

('mju-zal-177', 'MJU-ZAL',
 'Wybierz zdanie fałszywe dotyczące otoczek bakterii:',
 '[
     {
       "id": "a",
       "text": "biorą udział w adhezji do powierzchni"
     },
     {
       "id": "b",
       "text": "hamują fagocytozę przez komórki gospodarza"
     },
     {
       "id": "c",
       "text": "ich obecność można wykazać reakcją pęcznienia otoczek (test Quellunga)"
     },
     {
       "id": "d",
       "text": "wywołują reakcję odpornościową, dlatego wykorzystywane są w wytwarzaniu szczepionek"
     },
     {
       "id": "e",
       "text": "występują tylko u bakterii Gram-ujemnych"
     }
   ]'::jsonb,
 'e',
 '**Otoczki bakteryjne** (*capsules*) występują u zarówno **Gram-DODATNICH** jak i **Gram-UJEMNYCH** bakterii. Klasyczne przykłady: **Gram(+) otoczkowe**: ***Streptococcus pneumoniae*** (polisacharydowa, ~90 serotypów, cel szczepionki PCV13/PPSV23), ***Streptococcus pyogenes*** (kwas hialuronowy — mimikra molekularna), ***Bacillus anthracis*** (polipeptydowa z kwasu D-glutaminowego!). **Gram(-) otoczkowe**: ***Haemophilus influenzae typ b (Hib)*** (PRP — cel szczepionki Hib), ***Neisseria meningitidis*** (polisaharydowa, serogrupy A/B/C/W/Y), ***Klebsiella pneumoniae*** (śluzowa otoczka — *„soczewa”*), ***E. coli K1*** (zakażenia noworodków). Stąd **E** = klasyczne odwrócenie = fałsz. Pozostałe (A-D) — prawdziwe funkcje otoczek: **(A)** adhezja, **(B)** anty-fagocytarna (bariera dla komplementu i przeciwciał), **(C)** test Quellunga (przeciwciało + otoczka → optyczne pęcznienie), **(D)** immunogenność → cel szczepionek polisacharydowych. Klucz: otoczki = obie strony Gram.',
 'e_mju_zal_2025'),

('mju-zal-178', 'MJU-ZAL',
 'SARS-CoV-2:',
 '[
     {
       "id": "a",
       "text": "jest wirusem DNA"
     },
     {
       "id": "b",
       "text": "ma rozmiary zbliżone do małych wirusów (~20 mikrometrów)"
     },
     {
       "id": "c",
       "text": "nie posiada otoczki lipidowej"
     },
     {
       "id": "d",
       "text": "może się namnażać tylko wewnątrz jądra komórki gospodarza"
     },
     {
       "id": "e",
       "text": "posiada receptory ACE2 i CD209L"
     }
   ]'::jsonb,
 'e',
 '**SARS-CoV-2** (*Severe Acute Respiratory Syndrome Coronavirus 2*) — wirus odpowiedzialny za COVID-19. Cechy: **(1) ssRNA(+)** ~30 kb (jeden z największych genomów RNA-wirusów), **(2) wirion ~100 nm** (klasyczny średni wirus, kulisty z koroną S — stąd *„corona”*), **(3) **OTOCZKA LIPIDOWA**** (dlatego skuteczne mydło/alkohole — niszczą otoczkę), **(4) namnażanie w **CYTOPLAZMIE**** (typowe dla wszystkich coronawirusów), **(5) WEJŚCIE: receptor główny **ACE2** + korreceptor **TMPRSS2/CD209L** (DC-SIGN-related). Stąd **E**. Pułapki — **wszystkie odwrócenia**: **(A) DNA** — fałsz, RNA. **(B) 20 µm** — fałsz; to byłaby wielkość bakterii (np. *E. coli* ~2 µm), wirusy to nanometry (20-300 nm); typowa pułapka skali. **(C) bez otoczki** — fałsz, ma; *(adenowirusy są BEZ otoczki, picornawirusy też — ale nie SARS)*. **(D) jądro** — fałsz, namnaża się w cytoplazmie (jak wszystkie RNA(+) wirusy, poza grypą i retrowirusami). Klucz: SARS = ssRNA(+), otoczka, cytoplazma, ACE2.',
 'e_mju_zal_2025'),

('mju-zal-179', 'MJU-ZAL',
 'Fluor działa jako inhibitor poprzez:',
 '[
     {
       "id": "a",
       "text": "pobudzenie działania enolazy co zwiększa wydajność glikolizy"
     },
     {
       "id": "b",
       "text": "zahamowanie działania enolazy co zmniejsza wydajność glikolizy"
     },
     {
       "id": "c",
       "text": "zakwaszanie wnętrza bakterii (H+ trapping)"
     },
     {
       "id": "d",
       "text": "odpowiedzi A i C są prawidłowe"
     },
     {
       "id": "e",
       "text": "odpowiedzi B i C są prawidłowe"
     }
   ]'::jsonb,
 'e',
 '**Trzy mechanizmy fluoru** w hamowaniu próchnicy (Q91/2022): **(1) Hamowanie ENOLAZY** — kluczowy enzym glikolizy (2-fosfoglicerynian → fosfoenolopirogronian, PEP); fluor wiąże Mg²+ w centrum aktywnym → bakteria nie może fermentować cukrów → mniej kwasów (B). **(2) PUŁAPKA H+** — w niskim pH środowiska HF (niezdysocjowany kwas fluorowodorowy, pKa ~3) przenika błonę cytoplazmatyczną; wewnątrz pH wyższe → dysocjacja na H+ + F- → akumulacja H+ wewnątrz bakterii → **zakwaszenie cytoplazmy** → osłabienie metabolizmu (C). **(3) Wzmocnienie szkliwa** — F- zastępuje OH- w hydroksyapatycie → **fluoroapatyt** (Ca10(PO4)6F2), wyższy próg demineralizacji (pH ~4,5 zamiast 5,5). Stąd **E = B + C** (oba mechanizmy bakteriobójcze). Pułapki: **(A) pobudzenie enolazy** — odwrócenie; fluor HAMUJE, nie pobudza. **(D) A+C** — nieprawidłowa, bo A samo jest odwrócone.',
 'e_mju_zal_2025'),

('mju-zal-180', 'MJU-ZAL',
 'Próchnica wtórna:',
 '[
     {
       "id": "a",
       "text": "występuje wyłącznie w zębach pozbawionych żywej miazgi"
     },
     {
       "id": "b",
       "text": "występuje wyłącznie w zębach z żywą miazgą"
     },
     {
       "id": "c",
       "text": "rozwija się wokół i pod wypełnieniami"
     },
     {
       "id": "d",
       "text": "obejmuje pośrednio tylko powierzchnie styczne zębów"
     },
     {
       "id": "e",
       "text": "powstaje wyłącznie na powierzchniach żujących trzonowców"
     }
   ]'::jsonb,
 'c',
 'Powtórka z 2019 (Q127) — **próchnica wtórna** (*caries secundaria*, *recurrent caries*) = nowy ubytek **przy granicy wypełnienia z zębem** (margines wypełnienia). Etiologia: **mikroprzecieki** (*microleakage*) między materiałem (amalgamat, kompozyt) a zębem → bakterie + kwasy wnikają w szczelinę → demineralizacja od strony granicy. Czynniki ryzyka: złe założenie, korozja amalgamatu, polimeryzacyjny skurcz kompozytu (~2-3% obj.), pęknięcia szkliwa wokół brzegu. Pułapki — wszystkie ”wyłącznie...” (A, B, D, E) to fałszywe ograniczenia. Próchnica wtórna **dotyczy każdego zęba z wypełnieniem**, niezależnie od witalności miazgi, lokalizacji wypełnienia. Klucz: próchnica wtórna = pod/wokół wypełnień, dowolne zęby.',
 'e_mju_zal_2025'),

('mju-zal-181', 'MJU-ZAL',
 'Wybrać prawidłowe stwierdzenie dotyczące chlorheksydyny:',
 '[
     {
       "id": "a",
       "text": "jest płynem o jasnożółtym zabarwieniu i mocnym zapachu, substancją czynną jest wolny chlor"
     },
     {
       "id": "b",
       "text": "to organiczny związek z grupy halogenoalkanów, ma słodkawy zapach, jest bezbarwny, słabo rozpuszcza się w wodzie"
     },
     {
       "id": "c",
       "text": "jest stosowana do znieczuleń miejscowych, zawiera pierścień tiofenowy"
     },
     {
       "id": "d",
       "text": "to związek z grupy biguanidów, jest zasadą, atom chloru jest umiejscowiony przy pierścieniu fenolowym"
     },
     {
       "id": "e",
       "text": "wszystkie powyższe zdania są fałszywe"
     }
   ]'::jsonb,
 'd',
 '**Chlorheksydyna** (CHX) = **bis-biguanid** kationowy — związek z grupy **biguanidów** (jak metformina, ale farmakologicznie zupełnie inna), zasada organiczna z dwoma atomami chloru przy pierścieniach **fenolowych**. Substancja czynna jako diglukonian lub diacetan, rozpuszczalna w wodzie i alkoholu. Mechanizm: kation wiąże się elektrostatycznie z ujemnymi fosfolipidami błony cytoplazmatycznej Gram(+) i błony zewnętrznej Gram(-) → uszkodzenie błony → wyciek cytoplazmy (Q176). Klinicznie: **”złoty standard” chemicznej kontroli płytki** w periodontologii (0,12-0,2% płyn do płukania). Pułapki — wszystkie odwrócenia/inne związki: **(A)** *wolny chlor + żółty + mocny zapach* — to opis **podchlorynu sodu** (NaOCl), klasyczny irygator endodontyczny. **(B)** *halogenoalkany + słodkawy + bezbarwny* — opis **chloroformu** (CHCl3) lub **halotanu** (anestetyk wziewny). **(C)** *znieczulenie + tiofen* — opis **artikainy** (lokalny anestetyk stomatologiczny z grupą tiofenową). **(E)** *wszystkie fałszywe* — pułapka uniwersalna, gdy D jest prawdą.',
 'e_mju_zal_2025'),

('mju-zal-182', 'MJU-ZAL',
 'Wybierz zdanie nieprawidłowe o próchnicy:',
 '[
     {
       "id": "a",
       "text": "jest procesem wynikającym z braku równowagi pomiędzy demineralizacją a remineralizacją"
     },
     {
       "id": "b",
       "text": "bardziej narażeni są pacjenci z kserostomią (zmniejszone wydzielanie śliny)"
     },
     {
       "id": "c",
       "text": "najmniej podatne są powierzchnie językowe zębów"
     },
     {
       "id": "d",
       "text": "najmniej podatne są powierzchnie żujące pierwszego i drugiego trzonowca"
     },
     {
       "id": "e",
       "text": "kwaśne pH środowiska (poniżej 5,5) sprzyja demineralizacji szkliwa"
     }
   ]'::jsonb,
 'd',
 '**Powierzchnie żujące trzonowców = NAJBARDZIEJ podatne**, nie najmniej (Q132/2019, Q77/2022). Trzy powody: **(1) głębokie bruzdy i dołki** — fizyczna nisza dla *S. mutans* niedostępna dla szczotki ani języka; **(2) długi okres dojrzewania szkliwa po wyrznięciu** (~2-3 lata) — *posteruptywna dojrzewałość* — świeże szkliwo bardziej porowate; **(3) lokalizacja z tyłu łuku** — gorzej szczotkowane. Stąd **D = odwrócenie prawdy = fałsz**. Pozostałe (A, B, C, E) — prawdziwe: **(A)** klasyczna definicja próchnicy jako dyrównowaga demineralizacja/remineralizacja. **(B)** kserostomia → mniej śliny → mniej buforowania → wyższe ryzyko (Q9/2023). **(C)** powierzchnie językowe (podniebienne i lingwalne) najlepiej obmywane przez ślinę i ruchy języka → najmniej podatne. **(E)** krytyczne pH ~5,5 dla hydroksyapatytu (Q149/2019). Klucz: trzonowce żujące = brud + bruzdy = arch-bohater próchnicy.',
 'e_mju_zal_2025'),

('mju-zal-183', 'MJU-ZAL',
 'Zdolności adhezyjne do powierzchni jamy ustnej posiadają:',
 '[
     {
       "id": "a",
       "text": "fimbrie"
     },
     {
       "id": "b",
       "text": "lipooligosacharyd (LOS)"
     },
     {
       "id": "c",
       "text": "lipopolisacharyd (LPS)"
     },
     {
       "id": "d",
       "text": "odpowiedzi A i B"
     },
     {
       "id": "e",
       "text": "peptydoglikan ściany komórkowej"
     }
   ]'::jsonb,
 'a',
 '**Fimbrie** (*pili*) = włókniste białkowe wypustki na powierzchni bakterii, podstawowy aparat adhezji. Klasyczne fimbrie: ***P. gingivalis*** (FimA — adhezja do osłonki nabytej i komórek nabłonka), ***Actinomyces*** (typ 1 — adhezja do osłonki, typ 2 — koagregacja z paciorkowcami), ***E. coli*** uropatogenne (P-pili, fimbrie typu 1), ***N. gonorrhoeae*** (pili typu IV, *twitching motility* + adhezja, Q136/2019). Stąd **A**. Pułapki: **(B) LOS** i **(C) LPS** — to **endotoksyny** (Q159), **antygeny powierzchniowe**, niektóre szczepy używają ich do adhezji (np. *N. gonorrhoeae* LOS wiąże asialoglikoproteiny nabłonka), ale **fimbrie są klasycznym i głównym adhezynem**. Klucz: chociaż LPS/LOS mogą uczestniczyć w niespecyficznej adhezji, **klasyczna odpowiedź to fimbrie** (jak w kluczu źródłowym). **(D) A + B** — pułapka kombinacyjna. **(E) peptydoglikan** — strukturalny składnik ściany Gram(+), antygenny dla układu odpornościowego, ale nie adhezyna. Klucz: fimbrie = klasyk adhezji.',
 'e_mju_zal_2025'),

('mju-zal-184', 'MJU-ZAL',
 'Zdanie nieprawdziwe dotyczące Enterobacter cloacae:',
 '[
     {
       "id": "a",
       "text": "nie stanowi prawidłowej (głównej) mikroflory jelit"
     },
     {
       "id": "b",
       "text": "nie odpowiada za pierwotne zakażenia jamy ustnej"
     },
     {
       "id": "c",
       "text": "jest Gram-dodatnią pałeczką tlenową"
     },
     {
       "id": "d",
       "text": "powoduje szpitalne zakażenia układu moczowego"
     },
     {
       "id": "e",
       "text": "jest typowym przedstawicielem grupy ESKAPE patogenów szpitalnych"
     }
   ]'::jsonb,
 'c',
 '***Enterobacter cloacae*** to **Gram-UJEMNA fakultatywna pałeczka** z rodziny *Enterobacteriaceae* (jak *E. coli*, *Klebsiella*, *Salmonella*) — NIE Gram-dodatnia tlenowa! Stąd **C = fałsz**. Cechy prawdziwe (A, B, D, E): **(A)** *E. cloacae* jest **bakterią głównie środowiskową** (gleba, woda, rośliny) i sporadycznym komensalem; nie jest głównym składnikiem mikroflory jelit (*Bacteroides*, *E. coli* dominują). **(B)** Pierwotnie nie atakuje jamy ustnej; oportunistycznie u immunosupresyjnych. **(D)** Klasyczny patogen szpitalny — **UTI, VAP, bakteriemie, infekcje rany**. **(E)** Należy do grupy ***ESKAPE*** (***E***nterococcus, ***S***. aureus, ***K***lebsiella, ***A***cinetobacter, ***P***seudomonas, ***E***nterobacter) — sześć kluczowych patogenów MDR według WHO. Klinicznie *E. cloacae* produkuje **AmpC β-laktamazę** indukcyjną → naturalna oporność na cefalosporyny 3. generacji. **Flaga walidatorska**: opcja A (”nie stanowi mikroflory jelit”) jest dyskusyjna — w nowszej literaturze *E. cloacae* jest częstym składnikiem mikroflory jelit. Idziemy za kluczem 2025.',
 'e_mju_zal_2025'),

('mju-zal-185', 'MJU-ZAL',
 'Sposobem umożliwiającym obserwację krętków w preparacie mikroskopowym jest:',
 '[
     {
       "id": "a",
       "text": "barwienie metodą Grama z fuksyną zasadową"
     },
     {
       "id": "b",
       "text": "barwienie gorącą fuksyną karbolową (Ziehl-Neelsen)"
     },
     {
       "id": "c",
       "text": "barwienie błękitem toluidynowym z chondroityną"
     },
     {
       "id": "d",
       "text": "mikroskopia immunofluorescencyjna (DFA, FTA-ABS)"
     },
     {
       "id": "e",
       "text": "klasyczne barwienie hematoksyliną-eozyną"
     }
   ]'::jsonb,
 'd',
 '**Krętki** (Treponema, Borrelia, Leptospira) są **bardzo cienkie** (~0,1-0,3 µm × 5-15 µm) i **słabo barwią się standardowym Gramem** (cienka ściana ze ślabą peptydoglikanu). Cztery klasyczne metody obserwacji krętków: **(1) MIKROSKOPIA W CIEMNYM POLU** — ”żywe” krętki, ruchome, widoczne jako lśniące spirale (rutynowo dla kiły wczesnej). **(2) IMMUNOFLUORESCENCJA** — *DFA-TP* (Direct Fluorescent Antibody, bezpośrednie wykrywanie *T. pallidum* w wymazie) i *FTA-ABS* (serologia kiły, IgG przeciw *T. pallidum*). **(3) Impregnacja srebrowa** (Fontana-Tribondeau) — krętki czarne na żółtym tle. **(4) Barwienie Giemsy/Wrighta** dla *Borrelia recurrentis* w rozmazie krwi (gorączki nawrotne). Stąd **D = immunofluorescencja** zgodnie z kluczem 2025. Pułapki: **(A) Gram** — krętki Gram-ujemne, ale słabo wybarwiają się standardowym barwieniem. **(B) ZN** — to barwienie kwasoodporne dla prątków (Q107/2019). **(C) chondroityna** — nieistniejące standardowe barwienie. **(E) HE** — barwienie histologiczne tkanek, słabe dla krętków (chociaż TP można czasem zidentyfikować w tkance po Warthin-Starry).',
 'e_mju_zal_2025'),

('mju-zal-186', 'MJU-ZAL',
 'Bakteria nieposiadająca ściany komórkowej, zachowująca swój kształt nawet w środowisku hipertonicznym, mogąca powodować choroby układu oddechowego i moczowego, to:',
 '[
     {
       "id": "a",
       "text": "sferoplasty (formy bakterii bez fragmentu ściany)"
     },
     {
       "id": "b",
       "text": "protoplasty (formy bakterii pozbawione całkowicie ściany)"
     },
     {
       "id": "c",
       "text": "Mycoplasma spp."
     },
     {
       "id": "d",
       "text": "krętki (Treponema, Leptospira)"
     },
     {
       "id": "e",
       "text": "L-formy bakterii (przejściowe formy bez ściany)"
     }
   ]'::jsonb,
 'c',
 '***Mycoplasma*** = unikalny rodzaj bakterii **NATURALNIE pozbawiony ściany komórkowej** (peptydoglikan nieobecny od narodzin gatunku, nie wtórnie zniszczony). Cecha kluczowa: **steroidy (cholesterol) w błonie cytoplazmatycznej** — usztywniają błonę, dają oporność na lizę osmotyczną. Stąd *Mycoplasma* **zachowuje kształt nawet w hipertonii** (typowe dla L-form to liza w hipotonii). Klinicznie: ***M. pneumoniae*** — *atypowe zapalenie płuc* (walking pneumonia, Q111/2019); ***M. genitalium*** — niegonokokowe zapalenie cewki moczowej; ***Ureaplasma urealyticum*** — zakażenia urogenitalne. Naturalna **oporność na antybiotyki β-laktamowe** (brak peptydoglikanu jako celu!) → leczenie makrolidami/tetracyklinami/fluorochinolonami. Pułapki — *„nie do końca Mycoplasma”* formy: **(A) sferoplasty** — bakterie z **częściowo** zniszczoną ścianą (zostaje błona zewnętrzna u Gram(-)). **(B) protoplasty** — **całkowicie** pozbawione ściany (lizozym), **lizują w hipotonii** — różnica niuansowa od *Mycoplasma*. **(E) L-formy** — bakterie wtórnie tracące ścianę pod wpływem antybiotyków/lizozymu, **przejściowe**, mogą wrócić do normalnej formy. **(D) krętki** — mają ścianę (Q185). Klucz: *Mycoplasma* = jedyne **stabilne** bezścianowe.',
 'e_mju_zal_2025'),

('mju-zal-187', 'MJU-ZAL',
 'Pierwsze drobnoustroje zasiedlające osłonkę nabytą szkliwa stanowią:',
 '[
     {
       "id": "a",
       "text": "ziarniaki Gram-ujemne i Gram-dodatnie"
     },
     {
       "id": "b",
       "text": "tylko ziarniaki Gram-dodatnie"
     },
     {
       "id": "c",
       "text": "tylko ziarniaki Gram-ujemne"
     },
     {
       "id": "d",
       "text": "pałeczki Gram-dodatnie i Gram-ujemne"
     },
     {
       "id": "e",
       "text": "promieniowce i nitkowate bakterie Gram-dodatnie"
     }
   ]'::jsonb,
 'a',
 '**Sukcesja mikrobiologiczna w biofilmie** — pionierzy zasiedlają **osłonkę nabytą** (*acquired pellicle* — warstwa białek śliny adsorbowanych na szkliwie ~10 min po szczotkowaniu) w pierwszych godzinach po higienie. **Pierwsi kolonizatorzy = ziarniaki Gram(+) i Gram(-)**: **Gram(+)**: ***S. sanguinis***, ***S. oralis***, ***S. mitis***, ***S. gordonii*** (grupa mitis, Q11/2023, Q153/2025); **Gram(-)**: ***Neisseria*** (zwłaszcza *N. subflava*, *N. mucosa* — Q114/2019), ***Veillonella*** (ziarniak Gram(-) beztlenowy). Stąd **A**. Pułapki: **(B) tylko Gram+** — fałsz, *Neisseria* też. **(C) tylko Gram-** — fałsz, paciorkowce dominują. **(D) pałeczki** — pałeczki przychodzą **PÓŹNIEJ** (24-48h): *Actinomyces*, *Corynebacterium*, później *Lactobacillus*. **(E) promieniowce + nitkowate Gram+** — *„późni kolonizatorzy”* (po 48-72h), dojrzała płytka, obraz ”corn cob” (Q162/2025). Klucz sukcesji: **pionierzy (ziarniaki) → mid (pałeczki, *Actinomyces*) → źrali kolonizatorzy (Fusobacterium-bridge → czerwony kompleks)**.',
 'e_mju_zal_2025'),

('mju-zal-188', 'MJU-ZAL',
 'Bezwzględnie beztlenowa pałeczka Gram-ujemna o wrzecionowatym kształcie, często wykrywana w chorobach przyzębia, to:',
 '[
     {
       "id": "a",
       "text": "Treponema denticola"
     },
     {
       "id": "b",
       "text": "Porphyromonas gingivalis"
     },
     {
       "id": "c",
       "text": "Fusobacterium nucleatum"
     },
     {
       "id": "d",
       "text": "Prevotella intermedia"
     },
     {
       "id": "e",
       "text": "Aggregatibacter actinomycetemcomitans"
     }
   ]'::jsonb,
 'c',
 '***Fusobacterium nucleatum*** = **klasyczna pałeczka WRZECIONOWATA** (*fusiform* — fusus to wrzeciono), Gram-ujemna, bezwzględny beztlenowiec. Funkcja w periodontologii: ***bridge organism*** — łączy pierwszych kolonizatorów (paciorkowce mitis-group) z późnymi (czerwony kompleks: *P. gingivalis*, *T. denticola*, *T. forsythia*). Bez *F. nucleatum* dojrzewanie biofilmu poddziąsłowego jest niemożliwe. Klasyczny duet w NUG: *F. nucleatum* + krętki (Q113/2019, Q24/2023, Q55/2022). Pułapki — *różne morfologie*: **(A) T. denticola** — **krętek** (spiralny), nie pałeczka wrzecionowata. **(B) P. gingivalis** — Gram(-) pałeczka, ale **krótka, prosta**, nie wrzecionowata. **(D) P. intermedia** — Gram(-) pałeczka, ale **prosta** (Q118/2019). **(E) A. actinomycetemcomitans** — Gram(-) **ziarniako-pałeczka** (coccobacillus), kapnofil tlenowy, nie beztlenowiec (Q151/2025). Klucz: ”wrzeciono” + Gram(-) + beztlenowiec = *F. nucleatum*.',
 'e_mju_zal_2025'),

('mju-zal-189', 'MJU-ZAL',
 'Które z poniższych zestawień drobnoustrojów wytwarzają przetrwalniki?',
 '[
     {
       "id": "a",
       "text": "Geobacillus stearothermophilus, Corynebacterium diphtheriae, Bacillus anthracis"
     },
     {
       "id": "b",
       "text": "Corynebacterium diphtheriae, Actinomyces israelii, Bacillus atrophaeus"
     },
     {
       "id": "c",
       "text": "Geobacillus stearothermophilus, Clostridium diphtheriae, Bacillus anthracis"
     },
     {
       "id": "d",
       "text": "Geobacillus stearothermophilus, Mycobacterium tuberculosis, Bacillus anthracis"
     },
     {
       "id": "e",
       "text": "Clostridium tetani, Lactobacillus casei, Bacillus cereus"
     }
   ]'::jsonb,
 'c',
 '**Przetrwalniki bakteryjne** (*endospores*) wytwarzają **TYLKO dwa rodzaje Gram-DODATNICH**: ***Bacillus*** (tlenowce — wąglik *B. anthracis*, *B. cereus*, *B. subtilis*, *B. atrophaeus*, *Geobacillus stearothermophilus*) i ***Clostridium*** (beztlenowce — tężec *C. tetani*, botulizm *C. botulinum*, zgorzel *C. perfringens*, *C. difficile*). Stąd odpowiedź wymaga **3 prawidłowych przetrwalnikowych**. **(C)** *Geobacillus stearothermophilus* ✓ (wskaźnik biologiczny Sporal A — para wodna), *Clostridium* ✓ ([uwaga: ”diphtheriae” to typo źródłowy — nie ma gatunku *Clostridium diphtheriae*; intencja autora to *C. tetani* lub *C. perfringens*]), *Bacillus anthracis* ✓ (wąglik). Stąd **C** zgodnie z kluczem. Pułapki — **odwrócenia**: **(A)** *Corynebacterium diphtheriae* — Gram(+) pałeczka, ale **NIE wytwarza przetrwalników** (jest mylona z *Clostridium* zwłaszcza ze względu na nazwę ”diphtheriae”). **(B)** *Actinomyces israelii* — promieniowiec, **nie wytwarza przetrwalników**, mimo wytwarzania *„konidialnopodobnych”* sporangiów. **(D)** *Mycobacterium tuberculosis* — Gram(+), ale **nie ma przetrwalników** (chociaż formy persisterowe latent — nie endospory). **(E)** *Lactobacillus* — **nie wytwarza** (Q134/2019). **Flaga walidatorska**: opcja C ma typo źródłowy *„Clostridium diphtheriae”* (gatunek nieistniejący) — należy uznać że źródło myślało o *Clostridium spp.* w ogóle; konsultacja z Kasią.',
 'e_mju_zal_2025'),

('mju-zal-190', 'MJU-ZAL',
 'Wskaż zdanie fałszywe o próchnicy cementu korzeniowego:',
 '[
     {
       "id": "a",
       "text": "występuje przy odsłoniętych dziąsłach (recesja dziąseł)"
     },
     {
       "id": "b",
       "text": "powierzchnia odsłoniętego korzenia jest chropowata, co zwiększa łatwość kolonizacji przez bakterie"
     },
     {
       "id": "c",
       "text": "występuje głównie u osób młodych"
     },
     {
       "id": "d",
       "text": "krytyczne pH demineralizacji cementu jest wyższe niż dla szkliwa (~6,2-6,7 vs 5,5)"
     },
     {
       "id": "e",
       "text": "Rothia dentocariosa i Actinomyces to typowi patogeni próchnicy korzenia"
     }
   ]'::jsonb,
 'c',
 '**Próchnica cementu korzeniowego** (*root caries*) — dotyczy **głównie SENIORÓW** (po 60 r.ż.), nie młodych! Stąd **C = fałsz**. Mechanizm: z wiekiem **recesja dziąseł** (zanik dziąseł brzeżnych w wyniku starzenia, periodontitis, traumy, agresywnego szczotkowania) → ekspozycja cementu i zębiny korzenia. Pozostałe (A, B, D, E) — prawdziwe: **(A)** recesja jest warunkiem koniecznym. **(B)** cement to **chropowata** powierzchnia (włókna Sharpey''a, kanaliki resorpcyjne, linie przyrostowe) — fizycznie sprzyja adhezji bakterii vs gładkie szkliwo. **(D)** krytyczne pH demineralizacji cementu ~6,2-6,7 (cement zawiera ~50% hydroksyapatytu vs 96% w szkliwie) → **łatwiej demineralizować** → próchnica korzenia rozwija się szybciej (Q7/2023, Q116/2019). **(E)** ***Rothia dentocariosa*** + ***Actinomyces*** + ***Lactobacillus*** to klasyczne patogeny próchnicy korzenia (Q116/2019 — *„denti-cariosa”* = nazwa dosłownie zdradza siedlisko). Klucz: próchnica korzenia = seniorzy + recesja + chropowaty cement + wyższe krytyczne pH.',
 'e_mju_zal_2025'),

('mju-zal-191', 'MJU-ZAL',
 'Główny czynnik zjadliwości Aggregatibacter actinomycetemcomitans to:',
 '[
     {
       "id": "a",
       "text": "leukotoksyna (RTX-toksyna)"
     },
     {
       "id": "b",
       "text": "gingipainy (Rgp i Kgp)"
     },
     {
       "id": "c",
       "text": "dentilizyna"
     },
     {
       "id": "d",
       "text": "streptolizyna O"
     },
     {
       "id": "e",
       "text": "egzotoksyna A z aktywnością ADP-rybozylacji"
     }
   ]'::jsonb,
 'a',
 '***A. actinomycetemcomitans*** (AA) wytwarza **LEUKOTOKSYNĘ** — białko z rodziny **RTX (repeats in toxin)**, podobne do α-hemolizyny *E. coli* i HlyA *Bordetella pertussis*. Mechanizm: tworzy **pory w błonach leukocytów** (neutrofili, makrofagów, limfocytów) → liza tych komórek → **lokalna immunosupresja** → bakteria omija odpowiedź wrodzoną. To wyjaśnia agresywny przebieg **dziecięcego/lokalizowanego agresywnego periodontitis** (Q25/2023, Q112/2019). Dodatkowo AA wytwarza ***Cytolethal Distending Toxin (CDT)*** — zatrzymuje cykl komórkowy nabłonka w fazie G2/M. Pułapki — *toksyny innych periodontopatogenów* (kategoria toksyn): **(B) gingipainy Rgp/Kgp** — proteazy cysteinowe *P. gingivalis* (Q119/2019). **(C) dentilizyna** — proteaza *T. denticola*, kolagenoliza. **(D) streptolizyna O** — cytolizyna *S. pyogenes* (angina, szkarlatyna), kardiotoksyczna. **(E) egzotoksyna A** — *P. aeruginosa*, inhibitor EF-2 z mechanizmem podobnym do toksyny błonicy. Klucz: AA = leukotoksyna = niszczy neutrofile.',
 'e_mju_zal_2025'),

('mju-zal-192', 'MJU-ZAL',
 'Do związków o mechanizmie utleniającym należą:',
 '[
     {
       "id": "a",
       "text": "alkohole etylowy i izopropylowy, fenol, chlorheksydyna"
     },
     {
       "id": "b",
       "text": "nadmanganian potasu, nadtlenek wodoru, kwas nadoctowy"
     },
     {
       "id": "c",
       "text": "tlenek etylenu, formaldehyd, aldehyd glutarynowy"
     },
     {
       "id": "d",
       "text": "sole amoniowe czwartorzędowe (QAC), fenol, krezol"
     },
     {
       "id": "e",
       "text": "kwas borowy, kwas mlekowy, kwas octowy"
     }
   ]'::jsonb,
 'b',
 '**Utleniacze chemiczne** = środki dezynfekcyjne działające przez transfer elektronów → utlenianie tłuszczów, białek, DNA bakterii (rodniki •OH, •O−). Trzy klasyczne to **(B)**: ***nadmanganian potasu (KMnO4)*** — Mn⁷+ → Mn²+ (potężny utleniacz), historycznie używany do antyseptyki. ***Nadtlenek wodoru (H2O2)*** — 3-6% do dezynfekcji, generuje •OH, najsilniejszy biologiczny utleniacz. ***Kwas nadoctowy (PAA, CH3CO3H)*** — silniej utleniacz niż H2O2, szybkie sporobójcze działanie, używany do sterylizacji niskotemperaturowej. Pułapki — **inne mechanizmy**: **(A) alkohole + fenol + CHX** — **denaturacja błony** (Q176/2025). **(C) EtO + aldehydy** — **alkilacja** (Q158/2025). **(D) QAC + fenole** — *quaternary ammonium compounds* działają błonowo (kationowe, jak CHX). **(E) kwasy słabe** — boroowy, mlekowy, octowy — niski pH (denaturacja białek przez pH), ale **NIE utleniacze**. Klucz mnemoniczny utleniaczy: **chlor, jod, nadtlenki, kwasy nadtlenkowe, nadmanganian** (Q148/2019 — fenol jest wyjątkiem, nie utleniacz).',
 'e_mju_zal_2025'),

('mju-zal-193', 'MJU-ZAL',
 'Najpowszechniejszym krętkiem w jamie ustnej jest:',
 '[
     {
       "id": "a",
       "text": "Treponema pallidum"
     },
     {
       "id": "b",
       "text": "Treponema socranskii"
     },
     {
       "id": "c",
       "text": "Treponema vincentii"
     },
     {
       "id": "d",
       "text": "Treponema macrodentium"
     },
     {
       "id": "e",
       "text": "Treponema denticola"
     }
   ]'::jsonb,
 'e',
 'Powtórka z 2019 (Q117) i 2022 (Q57) — ***T. denticola*** to **najczęstszy krętek poddziąsłowy** w jamie ustnej, członek **czerwonego kompleksu Socranskyego** (Q163/2025) razem z *P. gingivalis* i *T. forsythia*. Cechy: motilność (penetruje nabłonek przyczepu), proteoliza (**dentilizyna** — kolagen, fibronektyna, IgA), tworzy ”corn cob” z paciorkowcami (Q162/2025). Pułapki — *różne Treponema*: **(A) T. pallidum** — patogen **KIŁY** (*syphilis*), nie jamy ustnej; klasyczne barwienie w ciemnym polu (Q185/2025), serologia FTA-ABS / VDRL. **(B) T. socranskii** — krętek poddziąsłowy, drugorzędny, mniej liczny. **(C) T. vincentii** — partner NUG (choroba Vincenta, Q113/2019), nie typowy patogen przewlekłego periodontitis. **(D) T. macrodentium** — rzadszy gatunek poddziąsłowy. Klucz dydaktyczny: ”najczęstszy krętek w jamie ustnej” = **T. denticola** (klasyczny test wielokrotnie pytany: 2019, 2022, 2025).',
 'e_mju_zal_2025'),

('mju-zal-194', 'MJU-ZAL',
 'Wskaż definicję gatunków oportunistycznych:',
 '[
     {
       "id": "a",
       "text": "bakterie chorobotwórcze nieobecne w prawidłowej mikroflorze, atakujące każdego gospodarza"
     },
     {
       "id": "b",
       "text": "występują fizjologicznie w mikroflorze organizmu i w warunkach obniżonej odporności mogą wywoływać zakażenia"
     },
     {
       "id": "c",
       "text": "drobnoustroje wywołujące pierwotne zakażenia wyłącznie u osób z prawidłową odpornością"
     },
     {
       "id": "d",
       "text": "bakterie środowiskowe nigdy niewchodzące w skład mikroflory człowieka"
     },
     {
       "id": "e",
       "text": "drobnoustroje wywołujące wyłącznie zakażenia szpitalne, nieobecne w naturze"
     }
   ]'::jsonb,
 'b',
 '**Gatunki oportunistyczne** (*opportunistic pathogens*) = **komensale** mikroflory organizmu, które w **warunkach obniżonej odporności** gospodarza (immunosupresja, AIDS, neutropenia, cukrzyca, niedożywienie, chemia/radioterapia) lub **utraty bariery** (cewnik, opatrunek, wziernik) **wykorzystują okazję** (*opportunity*) → wywołują zakażenie. Klasyczne przykłady: ***Candida albicans*** (kandydoza u immunosupresyjnych — Q160/2025), ***Staphylococcus epidermidis*** (zakażenia cewników), ***E. coli*** (UTI), ***Pseudomonas aeruginosa*** (zakażenia ran, mukowiscydoza). Stąd **B**. Pułapki — **inne kategorie patogenów**: **(A) patogeny pierwotne** (*primary pathogens*) — *S. pyogenes*, *N. gonorrhoeae*, *M. tuberculosis*, *Treponema pallidum* — atakują zdrowych. **(C)** odwrócenie — patogeny pierwotne właśnie atakują zdrowych, oportunistyczne czekają na obniżenie odporności. **(D) bakterie środowiskowe** — np. *Legionella* (woda), ale ta kategoria nie obejmuje oportunistów z mikroflory. **(E) tylko szpitalne** — to **bakterie nozokomialne** (grupa ESKAPE — Q184), podzbiór oportunistów. Klucz: oportunista = komensal + obniżona odporność = zakażenie.',
 'e_mju_zal_2025'),

('mju-zal-195', 'MJU-ZAL',
 'Pierwotna nisza bytowania Capnocytophaga:',
 '[
     {
       "id": "a",
       "text": "błona śluzowa policzków"
     },
     {
       "id": "b",
       "text": "grzbiet języka"
     },
     {
       "id": "c",
       "text": "ślina (mikrobiom planktoniczny)"
     },
     {
       "id": "d",
       "text": "płytka poddziąsłowa (kieszonka dziąsłowa)"
     },
     {
       "id": "e",
       "text": "powierzchnia szkliwa nadziąsłowa"
     }
   ]'::jsonb,
 'd',
 '***Capnocytophaga*** = rodzaj **Gram-UJEMNYCH KAPNOFILNYCH** pałeczek (*„capno”* = CO2, *„cytophaga”* = pożeracz komórek — od *gliding motility* po komórkach gospodarza). Pierwotna nisza: **płytka poddziąsłowa** (kieszonka dziąsłowa) — idealna ze względu na **kapnofilność** (wysokie CO2 w warstwach beztlenowych biofilmu, podobnie jak *A. actinomycetemcomitans* — Q151/2025) i **dostępność białek** GCF. Należy do **kompleksu zielonego Socranskyego** — drugorzędny periodontopatogen, kojarzony z **dziecięcym periodontitis** (Q112/2019, razem z *AA*, *P. intermedia*). Cecha unikalna: ***Capnocytophaga canimorsus*** (szczep zwierzęcy) — przenoszona przez **psie ugryzienie**, może wywołać posocznicę u immunosupresyjnych (zwłaszcza po splenektomii). Pułapki — *inne nisze*: **(A) policzki** — paciorkowce *mitis*-group dominują (Q109/2019). **(B) język** — *S. salivarius*, *Veillonella*, krętki, źródło VSC. **(C) ślina** — *S. salivarius*, *Streptococcus mitis* w fazie planktonicznej (~10⁹/ml). **(E) szkliwo nadziąsłowe** — pionierzy biofilmu naddziąsłowego (ziarniaki Q187/2025). Klucz: *Capnocytophaga* = kieszonka = kapnofil.',
 'e_mju_zal_2025'),

('mju-zal-196', 'MJU-ZAL',
 'Wskaż zdanie fałszywe dotyczące chlorheksydyny:',
 '[
     {
       "id": "a",
       "text": "jest pochodną biguanidu, kationowym związkiem powierzchniowo-czynnym"
     },
     {
       "id": "b",
       "text": "skutecznie hamuje produkcję glukanów przez Streptococcus mutans"
     },
     {
       "id": "c",
       "text": "powoduje przebarwienia zębów i języka przy długotrwałym stosowaniu"
     },
     {
       "id": "d",
       "text": "w stężeniu 0,12-0,2% jest standardem płukania w periodontologii"
     },
     {
       "id": "e",
       "text": "działa skuteczniej na paciorkowce zdrowej płytki (sanguinis, mitis) niż na paciorkowce kariogenne (S. mutans)"
     }
   ]'::jsonb,
 'e',
 '**Chlorheksydyna** (Q181/2025) wykazuje ***SELEKTYWNĄ aktywność*** przeciwko ***S. mutans*** i innym **paciorkowcom kariogennym** (skuteczniej niż na komensale zdrowej płytki). Mechanizm: silna **dodatnio naładowana** cząsteczka biguanidu wiąże się z **ujemnie naładowanymi adhezynami glikoprotein** *S. mutans* (większa gęstość naładowanych grup karboksylowych niż u *S. sanguinis*) → preferencyjnie blokuje adhezję kariogennych. Stąd **E = odwrócenie prawdy = fałsz**. Pozostałe (A-D) — prawdziwe: **(A)** CHX = **bis-biguanid kationowy** (Q181). **(B)** Hamuje **glukozylotransferazy (GTF)** → brak produkcji glukanów (Q33/2023) → brak matrycy biofilmu *S. mutans*. **(C)** Klasyczny efekt uboczny: **brązowe przebarwienia zębów i języka** (po 2-3 tygodniach codziennego płukania) — wynikają z reakcji CHX z polifenolami w jedzeniu (herbata, kawa, wino) i metabolitami bakterii. **(D)** Stężenia kliniczne: **0,12% (Listerine-like)** i **0,2% (Corsodyl, Eludril)**, czas kontaktu 30-60 sek. Klucz: CHX = selektywnie anty-mutans (przeciwnie do E).',
 'e_mju_zal_2025'),

('mju-zal-197', 'MJU-ZAL',
 'Dezynfekcja — definicja:',
 '[
     {
       "id": "a",
       "text": "niemonitorowany proces inaktywacji form wegetatywnych drobnoustrojów; stopień zależny od mocy zastosowanego środka"
     },
     {
       "id": "b",
       "text": "monitorowany proces niszczenia wszystkich form życia, w tym przetrwalników bakteryjnych"
     },
     {
       "id": "c",
       "text": "usuwanie zanieczyszczeń organicznych z narzędzi przed właściwą sterylizacją"
     },
     {
       "id": "d",
       "text": "tworzenie barier między strefą skażoną i nieskażoną w polu operacyjnym"
     },
     {
       "id": "e",
       "text": "niszczenie drobnoustrojów na zakażonej tkance żywej z użyciem antyseptyków"
     }
   ]'::jsonb,
 'a',
 '**Dezynfekcja** (*disinfection*) = **niemonitorowany** proces inaktywacji **form wegetatywnych** (nie przetrwalników, nie prionów) drobnoustrojów na powierzchniach martwych (narzędzia, podłogi, blaty). **Stopień skuteczności zależy od**: typu środka, stężenia, czasu kontaktu, temperatury, obciążenia organicznego. Klasyfikacja Spauldinga: **wysoki poziom** (sporostatyczny — aldehyd glutarynowy, PAA), **średni** (HLD bez sporyzowania — chlor, alkohole, fenole), **niski** (QAC, słabe roztwory). Pułapki — *różne pojęcia*: **(B) sterylizacja** — monitorowana (Q144/2019), niszczy WSZYSTKO w tym spory; SAL 10⁻⁶. **(C) mycie/oczyszczanie** (*cleaning*) — usuwanie zanieczyszczeń organicznych, fizyczne, ZIMNE roztwory (Q143/2019). **(D) aseptyka** (Q145/2019) — tworzenie barier sterylnych, proaktywne. **(E) antyseptyka** — działanie na **żywej tkance** (skóra, błony śluzowe), nie na martwych powierzchniach. Hierarchia: **mycie → dezynfekcja → sterylizacja** (dla narzędzi); **antyseptyka** (dla tkanki); **aseptyka** (dla pola).',
 'e_mju_zal_2025'),

('mju-zal-198', 'MJU-ZAL',
 'Najważniejszy bufor wartości pH śliny stanowi:',
 '[
     {
       "id": "a",
       "text": "bufor fosforanowy (HPO4²⁻/H2PO4⁻)"
     },
     {
       "id": "b",
       "text": "bufor białkowy (mucyny, statheryny)"
     },
     {
       "id": "c",
       "text": "bufor mocznikowy (urea)"
     },
     {
       "id": "d",
       "text": "bufor wodorowęglanowy (HCO3⁻/H2CO3)"
     },
     {
       "id": "e",
       "text": "bufor histydynowy (związany z białkami śliny)"
     }
   ]'::jsonb,
 'd',
 '**Bufor wodorowęglanowy** (HCO3⁻/H2CO3, pKa 6,1) = **dominujący system buforowy śliny stymulowanej** (~85% pojemności buforowej śliny pobudzonej). Mechanizm: H+ (z kwasów płytki) + HCO3⁻ → H2CO3 → CO2 (lotny) + H2O → ucieczka CO2 z powierzchni śliny przesuwa równowagę → ”wypompowanie” H+. Stąd **D**. Klucz fizjologiczny: **ślina stymulowana** (np. żucie, smak kwaśny) ma 5-10× WIĘCEJ HCO3⁻ niż spoczynkowa → znacznie lepsza buforowość → szybkie podniesienie pH płytki po posiłku (krzywa Stephana, Q149/2019 — powrót do baseline w ~60 min). Pułapki — *inne bufory*: **(A) bufor fosforanowy** (pKa 7,2) — **drugi co do znaczenia**, dominujący w **ślinie SPOCZYNKOWEJ** (~5-15% pojemności); ważny w środowiskach nie-pobudzonych. **(B) bufor białkowy** — mucyny mają niską pojemność buforową, głównie funkcja lubrykacyjna. **(C) mocznik** — substrat ureazy bakteryjnej (*S. salivarius*, *Actinomyces*) → NH3 → podwyższenie pH (mechanizm alkalogenny biofilmu), ale **NIE klasyczny bufor**. **(E) histydyna** — wchodzi w skład białek śliny, drobne znaczenie. Klucz: pobudzona ślina = wodorowęglany; spoczynkowa = fosforany.',
 'e_mju_zal_2025'),

('mju-zal-199', 'MJU-ZAL',
 'Wskaźnik biologiczny Sporal S służy do kontroli sterylizacji:',
 '[
     {
       "id": "a",
       "text": "parowej (autoklaw, para nasycona 121-134°C) — przetrwalniki Geobacillus stearothermophilus"
     },
     {
       "id": "b",
       "text": "suchym gorącym powietrzem (160-180°C) — przetrwalniki Bacillus atrophaeus"
     },
     {
       "id": "c",
       "text": "radiacyjnej (promieniowanie gamma) — przetrwalniki Clostridium tetani"
     },
     {
       "id": "d",
       "text": "filtracji powietrza HEPA — zarodniki Aspergillus niger"
     },
     {
       "id": "e",
       "text": "tlenkiem etylenu (EtO) — przetrwalniki Bacillus subtilis"
     }
   ]'::jsonb,
 'b',
 '**Sporal S** = wskaźnik biologiczny dla **sterylizacji suchym gorącym powietrzem** (160-180°C, 30-60 min) zawierający przetrwalniki ***Bacillus atrophaeus*** (dawniej *B. subtilis var. niger*, ATCC 9372). Wybór tego mikroorganizmu: jego spory są szczególnie oporne na ciepło suche (D-value w 160°C ~1-2 min) → jeśli zginęły, sterylizacja była skuteczna. **Mechanizm działania ciepła suchego**: utlenianie składników komórki + denaturacja białek (vs ciepło wilgotne — koagulacja). Pułapki — *różne wskaźniki sterylizacji*: **(A) Sporal A** — dla **autoklawu** parowego, ***Geobacillus stearothermophilus*** (ATCC 7953) — wytrzymuje 121°C, jest niszczone tylko gdy para nasycona penetruje pakiet. **(C) radiacja gamma** — wskaźnik ***Bacillus pumilus*** (E601) lub *G. stearothermophilus*, NIE *C. tetani*. **(D) filtracja HEPA** — testy *DOP/PAO* (dietylhexylftalat / poli-α-olefina), nie biologiczne. **(E) EtO** — wskaźnik ***Bacillus atrophaeus*** (ten sam co dla suchego ciepła, ale inny mechanizm — alkilacja), więc opcja częściowo prawda ale błędna kombinacja. **Flaga walidatorska**: klucz źródłowy pisał ”*B. anthracis*” — to BŁĄD; *B. anthracis* to wąglik, niebezpieczny patogen, NIE wskaźnik sterylizacji. Poprawione na *B. atrophaeus*. Klucz mnemoniczny: **Sporal A = Autoklaw + stearothermophilus; Sporal S = Suche + atrophaeus**.',
 'e_mju_zal_2025'),

('mju-zal-200', 'MJU-ZAL',
 'Diagnostyka mikrobiologiczna Actinomyces israelii polega na:',
 '[
     {
       "id": "a",
       "text": "barwieniu Ziehla-Neelsena i wykazaniu kwasoodporności prątków"
     },
     {
       "id": "b",
       "text": "posiewie na agarze Sabourauda — kremowobiałe kolonie po 24-48h"
     },
     {
       "id": "c",
       "text": "impregnacji srebrowej Fontana-Tribondeau i obserwacji w ciemnym polu"
     },
     {
       "id": "d",
       "text": "posiewie na bogatym agarze (krew, surowica) w warunkach beztlenowych — kremowobiałe kolonie po 5-7 dniach przypominające powierzchnię zęba trzonowego"
     },
     {
       "id": "e",
       "text": "barwieniu błękitem metylenowym i obserwacji ziaren siarkowych w preparacie bezpośrednim z ropy"
     }
   ]'::jsonb,
 'd',
 'Powtórka z 2019 (Q125) i 2022 (Q52) — ***Actinomyces israelii*** wymaga **specyficznej hodowli**: **(1) warunki beztlenowe** (bezwzględny beztlenowiec); **(2) bogate podłoże** (agar z krwią, surowicą lub glukozą — wymagający); **(3) długi czas inkubacji** **5-7 dni**; **(4) charakterystyczne kolonie *molarne*** — kremowobiałe, guzkowate, przypominające powierzchnię żującą zęba trzonowego (***molar tooth colonies*** — patognomoniczne!). Stąd **D**. Pułapki — *różne metody diagnostyczne*: **(A) Ziehl-Neelsen + kwasoodporność** — to dla **prątków** (Q107/2019, *Mycobacterium*); ***A. israelii nie jest kwasoodporny*** (różni się od *Nocardia*, która JEST częściowo kwasoodporna — Q122/2019). **(B) Sabouraud + 24-48h** — to dla **grzybów** (*Candida*); za szybki dla *A. israelii*. **(C) Fontana-Tribondeau + ciemne pole** — to dla **krętków** (*Treponema pallidum*, kiła; Q185/2025). **(E) ziarna siarkowe + błękit metylenowy** — ziarna siarkowe (*sulfur granules*, Q122/2019) są klasyczną cechą *A. israelii* w preparacie bezpośrednim z ropy, ALE diagnostyka rutynowa to hodowla; ziarna siarkowe to dodatek (gross morphology w ropie z przetok). Klucz: *A. israelii* = beztlenowy + bogate podłoże + 5-7 dni + ”molar tooth colonies”.',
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

-- KONIEC BATCHA: e_mju_zal_2025 (B -- pytania 26-50 ze zrodla)
-- 25 pytan
