-- ============================================================
-- BATCH: e_mju_zal_2024 (A -- pytania 1-24 ze zrodla (bez Q16))
-- IDs:   mju-zal-201 ... mju-zal-223
-- Topic: MJU-ZAL (Zaliczenie calosciowe) -- JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Zrodlo: Egzamin MJU 2024 ”where baza edition" (pytania 1-24 minus Q16)
--
-- POMINIETE PYTANIA Z ZRODLA (4 sztuki - brak kluczy lub balagan):
--   * Q16 (Dopasowac grupy Streptococcus) - brak klucza i opcji
--   * Q33 (Paciorkowcowe periodontitis) - klucz ”wszystkie prawidlowe" 
--     z dopiskiem autora ”tak mi sie wydaje" - balagan
--   * Q37 (Czego nie uzywamy do hodowli beztlenowcow) - brak klucza
--   * Q46 (Bakteria cylindryczna Gram(-) agar krwawy) - klucz ”nie okreslono"
-- Razem: 49 pytan zrodla - 4 pominiete = 45 pytan w bazie.
--
-- UWAGI WALIDATORSKIE:
--   * mju-zal-222 (Q23): klucz zrodlowy ”Prevotella denticola" - mniej znana 
--     niz P. nigrescens / melaninogenica, ale tez pigmentowana. OK.
--   * mju-zal-228 (Q29): klucz zrodlowy ”kwas mlekowy" jako zrodlo energii 
--     dla Veillonella - poprawne (Q138/2019, Q168/2025).
--   * mju-zal-229 (Q30): w PDF dopisek autora ”bo jest go tyle samo w obu" 
--     dla IgA - dyskusyjne. Idziemy za kluczem, flaga.
--   * mju-zal-230 (Q31): klucz ”ciemne pole" jako jedyna metoda - dyskusyjne
--     (DFA tez prawidlowa). Idziemy za kluczem.
--   * mju-zal-233 (Q35): klucz mowi ze zespol Sjogrena NIE w HIV - dyskusyjne 
--     (DILS = HIV-Sjogren-like syndrome). Idziemy za kluczem.
--   * mju-zal-240 (Q43): zrodlowa opcja C ”majtow xd" (zart autora) - 
--     PODMIENIONA na ”instrumentow ostrych chirurgicznych" (sensowne).
--   * mju-zal-241 (Q44): klucz S. anginosus jako najczestszy paciorkowiec 
--     poddziaslowy - dyskusyjne (klasycznie tam dominuja beztlenowce Gram-).
--     Idziemy za zrodlem.
--   * mju-zal-245 (Q49): w PDF dopisek autora ”jakos tak" - klucz 
--     jednoznaczny, dopisek pominiety.
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   batch_label)
VALUES

('mju-zal-201', 'MJU-ZAL',
 'Wskaż prawidłowe zestawienie typów hemolizy z gatunkami Streptococcus:',
 '[
     {
       "id": "a",
       "text": "alfa-hemoliza: S. vestibularis; beta-hemoliza: S. anginosus"
     },
     {
       "id": "b",
       "text": "alfa-hemoliza: S. mutans; beta-hemoliza: S. vestibularis"
     },
     {
       "id": "c",
       "text": "alfa-hemoliza: S. pyogenes; beta-hemoliza: S. pneumoniae"
     },
     {
       "id": "d",
       "text": "alfa-hemoliza: S. salivarius; beta-hemoliza: S. agalactiae"
     },
     {
       "id": "e",
       "text": "alfa-hemoliza: S. mitis; beta-hemoliza: S. mutans"
     }
   ]'::jsonb,
 'a',
 '**Typy hemolizy paciorkowców**: **(1) alfa** — częściowa, zielonkawa strefa wokół kolonii (oxidative hemoliza, produkcja H2O2 utlenia hemoglobinę do methemoglobiny → zielony kolor); **(2) beta** — całkowita, klarowna strefa (streptolizyna O/S lizuje erytrocyty); **(3) gamma** — brak hemolizy. ***S. vestibularis*** (grupa salivarius) — alfa-hemoliza ✓. ***S. anginosus*** (grupa anginosus) — beta-hemoliza ✓ (chociaż czasem alfa lub gamma — szczepowo zależne). Stąd **A**. Pułapki — *odwrócenia typowych hemoliz*: **(B) S. mutans** — typowo **gamma** (brak hemolizy), nie alfa; *S. vestibularis* — alfa, nie beta. **(C) S. pyogenes** — klasyczna **beta** (Lancefield A), nie alfa; *S. pneumoniae* — alfa (zielonkawa wokół kolonii pod optochinem), nie beta. **(D) S. salivarius** — gamma; *S. agalactiae* (Lancefield B) — beta. **(E) S. mitis** — alfa; *S. mutans* — gamma. Klucz mnemoniczny: **alfa = zieleniejące (viridans, mitis, oralis, sanguinis, mutans-czasem)**; **beta = ropotwórcze (pyogenes, agalactiae, anginosus)**; **gamma = niekorzystne paciorkowce (Enterococcus, salivarius)**.',
 'e_mju_zal_2024'),

('mju-zal-202', 'MJU-ZAL',
 'Aggregatibacter actinomycetemcomitans serotyp a należy do kompleksu:',
 '[
     {
       "id": "a",
       "text": "czerwonego (P. gingivalis, T. denticola, T. forsythia)"
     },
     {
       "id": "b",
       "text": "zielonego (m.in. AA serotyp a, Capnocytophaga, Eikenella)"
     },
     {
       "id": "c",
       "text": "pomarańczowego (P. intermedia, F. nucleatum, P. micra)"
     },
     {
       "id": "d",
       "text": "purpurowego (Veillonella spp., Actinomyces odontolyticus)"
     },
     {
       "id": "e",
       "text": "żółtego (S. mitis, S. oralis, S. gordonii)"
     }
   ]'::jsonb,
 'b',
 '**Klasyfikacja Socranskyego** (1998) dzieli mikroflorę poddziąsłową na **6 kompleksów ekologicznych** według wzorców wzrostu w biofilmie i powiązań z chorobą: **żółty** (paciorkowce mitis, pionierzy), **zielony** (*Capnocytophaga*, *Eikenella corrodens*, *AA serotyp a*, *Campylobacter concisus*), **purpurowy** (*Veillonella*, *Actinomyces odontolyticus*), **pomarańczowy** (*P. intermedia*, *F. nucleatum*, *P. micra*, *C. rectus*), **czerwony** (klucz Q163/2025 — *P. gingivalis*, *T. denticola*, *T. forsythia*), **AA serotyp b** (poza klasyczną klasyfikacją — silnie patogenny w agresywnym periodontitis). Stąd **B**. **Ważny niuans**: ***AA serotyp a, c, d, e*** = kompleks **zielony** (mniej patogenny, częsty komensal), ale ***AA serotyp b*** = własny kompleks (super-leukotoksyna JP2 clone, klasyczny patogen *Localized Aggressive Periodontitis* u młodzieży, zwłaszcza afro-pochodzenia). Pułapki — pozostałe to **inne kompleksy bez AA**. Klucz: serotyp determinuje położenie ekologiczne — *a* jest niewinny, *b* niebezpieczny.',
 'e_mju_zal_2024'),

('mju-zal-203', 'MJU-ZAL',
 'Ostra kandydoza atroficzna (zanikowa) najczęściej dotyczy:',
 '[
     {
       "id": "a",
       "text": "ludzi zakażonych wirusem HIV"
     },
     {
       "id": "b",
       "text": "pacjentów po długotrwałej antybiotykoterapii"
     },
     {
       "id": "c",
       "text": "ludzi używających ruchomych protez stomatologicznych"
     },
     {
       "id": "d",
       "text": "ludzi w podeszłym wieku z kserostomią"
     },
     {
       "id": "e",
       "text": "noworodków i niemowląt karmionych butelką"
     }
   ]'::jsonb,
 'b',
 '**Ostra kandydoza atroficzna** (*acute atrophic candidiasis*, *acute erythematous candidiasis*) — czerwona, bolesna, **żywo-rumieniowa** błona śluzowa bez białego nalotu, najczęściej grzbiet języka (**zanik brodawek nitkowatych** = ”wygładzony język”, *bald tongue*). Klasyczna etiologia: **długotrwała antybiotykoterapia** (zwłaszcza szerokospektrowa — tetracykliny, amoksycylina, klindamycyna) → zaburzenie równowagi mikrobiologicznej → eliminacja paciorkowców bakteryjnych konkurencyjnych → eksplozja *Candida albicans*. Stąd **B = ”antybiotykowy język”** (*antibiotic sore mouth*). Pułapki — **inne formy kandydozy**: **(A) HIV** — najczęściej **rzekomobłoniasta** (Q21/2023 — *thrush*), zdrapywalne białe naloty. **(C) protezy** — **przewlekła rumieniowa** (= stomatopatia protetyczna, Q214 niżej). **(D) starsi z kserostomią** — multifaktorialnie. **(E) noworodki** — **rzekomobłoniasta** (*thrush*, *muguet*) z przewodu pokarmowego matki. Klucz dydaktyczny: **forma → typowy pacjent**: ostra atroficzna → antybiotyk; przewlekła rumieniowa → proteza; rzekomobłoniasta → noworodek/HIV; hiperplastyczna → przewlekła nikotynizm/idiopatyczna.',
 'e_mju_zal_2024'),

('mju-zal-204', 'MJU-ZAL',
 'Czego NIE koduje plazmid bakteryjny?',
 '[
     {
       "id": "a",
       "text": "endotoksyn"
     },
     {
       "id": "b",
       "text": "egzotoksyn"
     },
     {
       "id": "c",
       "text": "oporności na antybiotyki"
     },
     {
       "id": "d",
       "text": "odporności na środki dezynfekcyjne"
     },
     {
       "id": "e",
       "text": "metabolizmu pomocniczego (np. degradacja nietypowych substratów)"
     }
   ]'::jsonb,
 'a',
 '**Endotoksyna** = **lipopolisacharyd (LPS)** lub **lipid A** — **integralny składnik strukturalny błony zewnętrznej** bakterii Gram-ujemnych (Q159/2025). Synteza LPS jest kodowana **chromosomalnie** (operony *lpx* — lipid A, *waa* — rdzeń, *rfb* — antygen O); są to **geny niezbywalne** (esencjalne dla przeżycia). Stąd **A**. Pozostałe (B-E) — wszystkie **typowe funkcje plazmidów**: **(B) egzotoksyny** — wiele klinicznych: toksyna **błonicy** (plazmid w *C. diphtheriae* — *„tox”* gene), toksyna **tężca** (plazmid pE88 w *C. tetani*), **botulinum** (plazmid + lizogen), toksyna *Shiga* (fag + plazmid w EHEC), TSST-1 (plazmid w *S. aureus*). **(C) oporność na antybiotyki** = klasyczna funkcja plazmidów R (*R-plasmids*) — β-laktamazy, MRSA *mecA*, VRE *vanA*, NDM-1. **(D) oporność na dezynfekty** — np. plazmid pSK1 u *S. aureus* (oporność na QAC, chlorheksydyna). **(E) metabolizm pomocniczy** — *plazmidy degradacyjne* (np. *Pseudomonas* + węglowodory ropy naftowej, plazmidy TOL, NAH). Klucz: **plazmid = ”bonus dla bakterii”, chromosom = ”niezbędne ja”**; endotoksyna = strukturalna, chromosom.',
 'e_mju_zal_2024'),

('mju-zal-205', 'MJU-ZAL',
 'Kryptotopy to:',
 '[
     {
       "id": "a",
       "text": "hapteny bakteryjne podobne do substancji grupowych krwi, ułatwiające przyleganie"
     },
     {
       "id": "b",
       "text": "epitopy antygenów bakterii, które zmieniając konformację przestrzenną unikają wiązania z przeciwciałami wydzielniczymi"
     },
     {
       "id": "c",
       "text": "miejsca wiązania receptorów PRP-1, które podczas wiązania do hydroksyapatytu zmieniają konformację, odsłaniając ukryte fragmenty cząsteczki"
     },
     {
       "id": "d",
       "text": "adhezyny bakteryjne podobne do antygenów powierzchniowych C. neoformans, umożliwiające wiązanie A. viscosus do powierzchni hydroksyapatytu"
     },
     {
       "id": "e",
       "text": "żadna z powyższych odpowiedzi nie jest prawidłowa"
     }
   ]'::jsonb,
 'c',
 '**Kryptotop** (w kontekście **stomatologicznej osłonki nabytej**, *acquired pellicle*) = **ukryte miejsce wiązania na białku śliny** odsłaniane po **adsorpcji do powierzchni hydroksyapatytu**. Klasyczny przykład: ***PRP-1*** (***P***roline-***R***ich ***P***rotein 1) — *kwaśne białko bogate w prolinę* (acidic PRP) wydzielane przez gruczoły ślinowe; w roztworze ma jedną konformację, **po przyleganiu do szkliwa** podlega zmianie konformacji → **odsłonięcie kryptotypów** = **nowych miejsc wiązania dla bakterii** (zwłaszcza *S. gordonii*, *Actinomyces viscosus*). Klinicznie ważne: ten mechanizm tłumaczy **specyficzną adhezję pionierów do szkliwa pokrytego osłonką** (nie do gołego szkliwa!). Stąd **C**. Niuans: **w 2025 r. Q170 ten sam termin był definiowany ogólniej** (jako *epitop ujawniający się po zmianie konformacji antygenu*) — kryptotyp ma 2 znaczenia: (1) ogólne immunologiczne, (2) konkretne stomatologiczne (PRP-1). Tu klucz 2024 = znaczenie **stomatologiczne (PRP-1)**. Pułapki: **(A)** *hapteny grupowe* — antygeny ABO/Lewis na nabłonku, inne pojęcie. **(B)** *zmiana konformacji unikania przeciwciał* — to **antygenowa zmienność** (np. *N. gonorrhoeae* opa, pili), nie kryptotyp. **(D)** *adhezyny grzybicze* — pomylenie skali (białko śliny vs adhezyna mikroba). Klucz: kryptotyp = ”ukryte miejsce odkrywane po przylepieniu”.',
 'e_mju_zal_2024'),

('mju-zal-206', 'MJU-ZAL',
 'Biologiczne wskaźniki sterylizacji służą głównie do:',
 '[
     {
       "id": "a",
       "text": "kontroli wsadu (skuteczność cyklu sterylizacyjnego dla konkretnej partii)"
     },
     {
       "id": "b",
       "text": "kontroli pakietu (taśmy chemiczne na opakowaniu)"
     },
     {
       "id": "c",
       "text": "kontroli ekspozycji (oznakowanie strefy wewnątrz pakietu)"
     },
     {
       "id": "d",
       "text": "kontroli sterylności (testy na gotowych produktach po sterylizacji)"
     },
     {
       "id": "e",
       "text": "kontroli mycia (czystości narzędzi przed sterylizacją)"
     }
   ]'::jsonb,
 'a',
 '**Wskaźniki sterylizacji** dzielą się na **3 typy** (klasyfikacja PN-EN ISO 11140 i 11138): **(1) Wskaźniki BIOLOGICZNE** (BI, klasa biologiczna) — żywe przetrwalniki bakterii referencyjnych w ampułkach: ***Geobacillus stearothermophilus*** (Sporal A dla pary, Q199/2025), ***Bacillus atrophaeus*** (Sporal S dla suchego ciepła i EtO). Hodowla po cyklu pokazuje czy zginęły → **kontrola WSADU** (czy cały cykl dla tego konkretnego ładunku był skuteczny). **(2) Wskaźniki CHEMICZNE** (klasy 1-6): klasa 1 (taśmy, kontrola ekspozycji), 2 (Bowie-Dick), 3-5 (parametry), 6 (emulator cyklu). **(3) Wskaźniki FIZYCZNE** (czujniki temperatury, ciśnienia, czasu). Stąd **A**. Pułapki — *różne typy kontroli*: **(B) kontrola pakietu** — chemiczne (taśmy klasy 1). **(C) ekspozycja** — taśma na opakowaniu klasa 1. **(D) kontrola sterylności** — *Sterility Testing* (USP <71>), wykonywana **na gotowych produktach farmaceutycznych** (BP, EP), nie na rutynowych narzędziach. **(E) kontrola mycia** — testy ATP, białka resztowe — przed sterylizacją. Klucz: BI = wsad; chemiczne klasy 1-6 = pakiet/cykl.',
 'e_mju_zal_2024'),

('mju-zal-207', 'MJU-ZAL',
 'Od czego zależy szybkość penetracji pary wodnej w autoklawie?',
 '[
     {
       "id": "a",
       "text": "szybkość odpowietrzania komory w cyklu pracy autoklawu"
     },
     {
       "id": "b",
       "text": "rodzaj pakietu (gęstość, materiał opakowania)"
     },
     {
       "id": "c",
       "text": "materiały do sterylizacji wewnątrz pakietu (porowate vs lite)"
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
 'e',
 '**Penetracja pary nasyconej** w autoklawie wymaga **eliminacji wszystkich kieszeni powietrza** — para musi dotrzeć do wszystkich powierzchni narzędzi w pakiecie. Wszystkie 3 czynniki współdziałają: **(A) Odpowietrzanie** — kluczowe! Pre-vacuum cycle (wysokoodpróżniony cykl klasy B, EN-285) usuwa powietrze przez wielokrotne podciśnienia przed wpuszczeniem pary. Bez tego — *„kieszenie powietrzne”* = *„cold spots”* — para tam nie dotrze (test Bowie-Dick wykrywa tę wadę!). **(B) Rodzaj pakietu** — opakowania porowate (papier krepowany, włóknina SMS) → para penetruje łatwo; opakowania szczelne (rękawy plastikowe-papierowe Steriking) → wolniejsza penetracja, wymaga dłuższego cyklu. **(C) Materiały wewnątrz** — narzędzia porowate (gazy, fartuchy) potrzebują dłuższego czasu (10-20 min więcej); narzędzia lite (skalpele) — szybciej. Stąd **E = A + B + C**. Pułapki: **(D) tylko A+B** — niekompletne, brakuje materiałów wewnątrz. **(A, B, C samodzielnie)** — każde za wąskie. Klucz: trzy czynniki penetracji to **odpowietrzanie + opakowanie + zawartość**.',
 'e_mju_zal_2024'),

('mju-zal-208', 'MJU-ZAL',
 'Wskaż zdanie zawierające nieprawdziwą informację dotyczącą kamienia nazębnego:',
 '[
     {
       "id": "a",
       "text": "kamień nazębny to zmineralizowana płytka nazębna"
     },
     {
       "id": "b",
       "text": "kamień nazębny może być pokryty warstwą żywych bakterii"
     },
     {
       "id": "c",
       "text": "częstość występowania kamienia nazębnego wzrasta z wiekiem"
     },
     {
       "id": "d",
       "text": "pirofosforany oraz sole cynku przyspieszają mineralizację płytki nazębnej"
     },
     {
       "id": "e",
       "text": "obecność kamienia nazębnego zwiększa prawdopodobieństwo zapalenia przyzębia"
     }
   ]'::jsonb,
 'd',
 '**Pirofosforany i sole cynku** są klasycznymi **INHIBITORAMI** mineralizacji (nie przyspieszaczami!) — są **wbudowywane do past *tartar-control*** (Crest Pro-Health, Sensodyne Tartar). Mechanizm: pirofosforan (P2O7⁴⁻) **wiąże się z fosforanami wapnia** powierzchniowymi kryształów hydroksyapatytu → **blokuje wzrost kryształów** (kompetycyjny inhibitor); sole **cynku** (Zn²⁺) zastępują Ca²⁺ w strukturze → niestabilne kryształy. Stąd **D = odwrócenie prawdy = fałsz**. Pozostałe (A-C, E) — prawdziwe: **(A)** kamień = **zmineralizowana płytka** (apatyt + brushite + węglanapatyt, 70-90% hydroksyapatytu, 10-30% materia organiczna). **(B)** powierzchnia kamienia często **pokryta żywą płytką** (kamień to ”cmentarz”, ale na nim nowa warstwa). **(C)** częstość rośnie z wiekiem (~30% u 20-latków, ~80% u 60-latków) — kumulacja przez lata. **(E)** kamień zwiększa retencję płytki bakteryjnej + jest mechaniczną pułapką → koreluje z periodontitis (chociaż **kamień sam w sobie nie wywołuje** zapalenia — to płytka na jego powierzchni). Klucz: pirofosforany + Zn = **anty-kamień** w pastach (Crest).',
 'e_mju_zal_2024'),

('mju-zal-209', 'MJU-ZAL',
 'Program sterylizacji prionów w autoklawie parowym to:',
 '[
     {
       "id": "a",
       "text": "121°C, 1 atm nadciśnienia, 15-20 minut (standardowy cykl)"
     },
     {
       "id": "b",
       "text": "134°C, 2 atm nadciśnienia, 18 minut (cykl krótki)"
     },
     {
       "id": "c",
       "text": "134°C, 2 atm nadciśnienia, 60 minut (cykl prionowy WHO)"
     },
     {
       "id": "d",
       "text": "160°C, suche gorące powietrze przez 2 godziny"
     },
     {
       "id": "e",
       "text": "70°C + 1N NaOH przez 60 minut (alternatywa chemiczna)"
     }
   ]'::jsonb,
 'c',
 '**Sterylizacja prionów** (Q46/2023, Q146/2019) wymaga **najsilniejszych warunków**, bo PrPSc to β-arkusz, ekstremalnie odporny na: ciepło suche (do 600°C!), chemikalia (alkohole, formalina UTRWALAJĄ priony!), promieniowanie UV/γ. Skuteczne metody: **(1)** autoklaw **134°C × 60 min** (WHO/CDC, cykl prionowy), **(2)** 1-2N NaOH lub 2% NaOCl przez 60 min + niszczenie narzędzi po cyklu. Standardowy autoklaw (121°C/20min) NIE wystarcza — dla prionów MUSI być cykl ”prionowy” lub utylizacja narzędzi. Stąd **C**. Pułapki: **(A) 121°C × 20 min** — standardowy cykl dla zwykłych bakterii i spór, **NIEWYSTARCZAJĄCY** dla prionów. **(B) 134°C × 18 min** — cykl krótki dla materiałów termoodpornych, też niewystarczający dla prionów (potrzeba 60 min!). **(D) suche ciepło 160°C × 2h** — **NIE DZIAŁA** na priony (potrzeba 600°C!). **(E) NaOH 70°C** — częściowa metoda chemiczna (alkaliczna hydroliza), ale 1N NaOH przy 121°C × 30 min jest skuteczne, nie 70°C. Klucz: priony = **134°C × 60 min** (główna) lub **NaOH 1N + 121°C × 30 min** (alternatywa). Klinicznie: po operacjach u CJD/vCJD narzędzia często **utylizowane**, nie reused.',
 'e_mju_zal_2024'),

('mju-zal-210', 'MJU-ZAL',
 'Która z wymienionych metod NIE jest metodą dezynfekcji ciepłem wilgotnym?',
 '[
     {
       "id": "a",
       "text": "pasteryzacja (ogrzewanie wodne ~63-72°C, czas zależny od temperatury)"
     },
     {
       "id": "b",
       "text": "ogrzewanie w płomieniu palnika Bunsena (flambowanie ezy bakteriologicznej)"
     },
     {
       "id": "c",
       "text": "aparat Kocha (gotowanie w naczyniu, 100°C × kilka minut)"
     },
     {
       "id": "d",
       "text": "tyndalizacja (frakcjonowane ogrzewanie 80-100°C × 30 min × 3 dni)"
     },
     {
       "id": "e",
       "text": "gotowanie narzędzi w wodzie (100°C × 10-30 min)"
     }
   ]'::jsonb,
 'b',
 '**Ogrzewanie w płomieniu palnika Bunsena** (*flame sterilization*, **flambowanie**) — to **STERYLIZACJA ciepłem SUCHYM** (~1000°C w niebieskim stożku płomienia!), nie wilgotnym. Klasyczne zastosowanie: **wyżarzanie ezy bakteriologicznej** (Pt/Ni metalowa pętla) przed każdym pasażem — momentalna inaktywacja bakterii, spór, prionów. Stąd **B = odpowiedź pytania** = NIE jest metodą ciepła wilgotnego. Pozostałe (A, C, D, E) — wszystkie używają **wody/pary**: **(A) Pasteryzacja** (Louis Pasteur, 1864) — niskoozonująca dezynfekcja mleka, wina; HTST (72°C × 15s), LTLT (63°C × 30 min), UHT (135°C × 2-5s). **(C) Aparat Kocha** — gotowanie 100°C w wodzie pod ciśnieniem atmosferycznym. **(D) Tyndalizacja** (Q142/2019) — frakcjonowane ogrzewanie 30 min × 3 dni z wykorzystaniem **kiełkowania przetrwalników** między cyklami. **(E) Gotowanie** — klasyczna desfekcja domowa (butelki dla niemowląt). Klucz dydaktyczny: **ciepło wilgotne** = woda/para (autoklaw, pasteryzacja, gotowanie, tyndalizacja); **ciepło suche** = powietrze/płomień (Bunsen, suszarka, sterylizatory gorącego powietrza).',
 'e_mju_zal_2024'),

('mju-zal-211', 'MJU-ZAL',
 'Wskaż zdanie FAŁSZYWE dotyczące rodzaju Neisseria:',
 '[
     {
       "id": "a",
       "text": "Neisseria meningitidis może wywołać zapalenie opon mózgowo-rdzeniowych"
     },
     {
       "id": "b",
       "text": "Neisseria gonorrhoeae wywołuje rzeżączkę (gonorrhoea)"
     },
     {
       "id": "c",
       "text": "Neisseria meningitidis posiada otoczkę polisacharydową (cel szczepionek koniugowanych)"
     },
     {
       "id": "d",
       "text": "Neisseria gonorrhoeae wytwarza proteazy IgA1 jako czynnik zjadliwości"
     },
     {
       "id": "e",
       "text": "za zespół Waterhouse'a-Friderichsena odpowiada Neisseria gonorrhoeae"
     }
   ]'::jsonb,
 'e',
 '**Zespół Waterhouse''a-Friderichsena** (*WFS*) = **piorunująca meningokokemia** z **krwotokiem do nadnerczy** → niewydolność kory nadnerczy → wstrząs (klasyczny zespół, śmiertelność 50-90%). Wywoływany przez ***Neisseria MENINGITIDIS*** (zwłaszcza serogrupy B i C, dzieci/młodzież w epidemiach), **NIE *N. gonorrhoeae***! Stąd **E = fałsz**. Manifestacja: nagła wysoka gorączka + **plamica martwicza** (wybroczyny, sińce krwotoczne) + spadek RR + niewydolność krążenia + DIC + adrenokortyzol ↓. Pozostałe (A-D) — prawdziwe: **(A)** *N. meningitidis* — klasyczna **bakteryjna meningitis epidemic** (gorączka + sztywność karku + zaburzenia świadomości; Kernig+, Brudziński+); szczepionki MenACWY, MenB. **(B)** *N. gonorrhoeae* — **rzeżączka** (STD, *the clap*); UTI, PID, niepłodność, ofthalmia neonatorum; oporność wzrastająca — *„last-line”* ceftriakson + azytromycyna. **(C)** otoczka polisacharydowa — cel szczepionek koniugowanych z białkiem nośnikowym (toxoid błonicy/tężca) → indukcja odpowiedzi T-zależnej u dzieci. **(D)** proteazy IgA1 + **pile + LOS** — klasyczna triada zjadliwości gonokoki (Q136/2019). Klucz: WFS = MENINGITIDIS, nie gonorrhoeae.',
 'e_mju_zal_2024'),

('mju-zal-212', 'MJU-ZAL',
 'Wskaż zdanie FAŁSZYWE dotyczące rodziny Neisseriaceae:',
 '[
     {
       "id": "a",
       "text": "są to dwoinki Gram-ujemne, oksydazododatnie"
     },
     {
       "id": "b",
       "text": "większość gatunków rośnie najlepiej na agarze czekoladowym"
     },
     {
       "id": "c",
       "text": "są kapnofilne (wymagają 5-10% CO2 w atmosferze)"
     },
     {
       "id": "d",
       "text": "wytwarzają oksydazę cytochromową (test pozytywny rutynowo)"
     },
     {
       "id": "e",
       "text": "wszystkie gatunki są sacharolityczne (fermentują glukozę i inne cukry)"
     }
   ]'::jsonb,
 'e',
 '**Nie wszystkie gatunki Neisseria są sacharolityczne** — fermentacja cukrów to **kluczowa cecha różnicująca** między gatunkami w identyfikacji laboratoryjnej. Klasyczna tabelka: ***N. gonorrhoeae*** fermentuje **TYLKO glukozę**; ***N. meningitidis*** — **glukozę + maltozę**; ***N. lactamica*** — **glukozę + maltozę + LAKTOZĘ** (jedyna lactose-fermenter); ***N. sicca*** — **glukozę + maltozę + sacharozę + fruktozę**; ***N. cinerea*** — **żaden cukier (asacharolityczna)**; ***Moraxella catarrhalis*** (taksonomicznie blisko Neisseria) — **asacharolityczna**. Stąd **E = odwrócenie prawdy = fałsz**. Pozostałe (A-D) — prawdziwe dla **całej rodziny Neisseriaceae**: **(A)** Gram(-) **dwoinki** (*diplococci*, *„coffee bean”*), oksydaza pozytywna. **(B)** Wymagająca — agar czekoladowy z czynnikami X+V (Q106/2019), Thayer-Martin (selektywny). **(C)** Kapnofilne — wymagają 5-10% CO2 dla optymalnego wzrostu (inkubator z CO2 lub świeca w słoiku). **(D)** **Oksydaza cytochromowa pozytywna** — klasyczny test różnicujący od *Enterobacteriaceae*, podstawowy odczyn rutynowy w diagnostyce. Klucz: profil cukrów = klucz identyfikacji Neisseria; **asacharolityczna *N. cinerea*** to wyjątek do zapamiętania.',
 'e_mju_zal_2024'),

('mju-zal-213', 'MJU-ZAL',
 'Serotypy Streptococcus mutans występujące u ludzi to:',
 '[
     {
       "id": "a",
       "text": "a, b, c (wszystkie podstawowe)"
     },
     {
       "id": "b",
       "text": "a, b, c, d (najliczniejsze ogólnie)"
     },
     {
       "id": "c",
       "text": "b, c, d (rzadko izolowane)"
     },
     {
       "id": "d",
       "text": "c, e, f (typowe dla ludzi)"
     },
     {
       "id": "e",
       "text": "a, b, c, d, e, f, g, h (wszystkie 8)"
     }
   ]'::jsonb,
 'd',
 '***Streptococcus mutans*** dzieli się na **8 serotypów** (a, b, c, d, e, f, g, h) wg węglowodanów ściany komórkowej (różne polisacharydy seryjne wiązane do peptydoglikanu). **U ludzi dominują serotypy c, e, f**, przy czym ***serotyp c stanowi 70-80%*** wszystkich izolatów ludzkich (najczęstszy), *serotyp e* ~15%, *f* ~5%. Stąd **D**. Klinicznie ważne: **transmisja matka-dziecko** (*window of infectivity* 19-31 m.ż. — Caufield 1993) — dziecko nabywa **ten sam serotyp co matka** (typowo c). Pułapki: **(A) a, b, c** — *„a”* i *„b”* nie są typowe dla ludzi; *S. mutans serotyp a* i *b* to głównie **gryzonie i szczury** (eksperymentalne modele próchnicy). **(B) a, b, c, d** — *„d”* to *S. sobrinus* (taksonomicznie inny gatunek, też kariogenny, towarzyszący *S. mutans c*). **(C) b, c, d** — częściowo prawda dla *„c”*, błędna dla *„b”* i *„d”*. **(E) wszystkie 8** — niektóre nie zostały izolowane z ludzi rutynowo. Klucz dydaktyczny: **u ludzi = c, e, f** (mnemonika: ***c***-domestic, ***e***-extra, ***f***-rare); **u zwierząt = a, b, d, g, h**.',
 'e_mju_zal_2024'),

('mju-zal-214', 'MJU-ZAL',
 'Stomatopatia protetyczna to:',
 '[
     {
       "id": "a",
       "text": "ostra kandydoza atroficzna (poantybiotykowa)"
     },
     {
       "id": "b",
       "text": "ostra kandydoza rzekomobłoniasta (thrush, muguet)"
     },
     {
       "id": "c",
       "text": "ostre wrzodziejące zapalenie dziąseł (NUG, choroba Vincenta)"
     },
     {
       "id": "d",
       "text": "przewlekła kandydoza rumieniowa (chronic erythematous candidiasis)"
     },
     {
       "id": "e",
       "text": "zapalenie kątów ust (cheilitis angularis, perlèche)"
     }
   ]'::jsonb,
 'd',
 '**Stomatopatia protetyczna** (*denture stomatitis*, *denture sore mouth*) = **przewlekła kandydoza rumieniowa** błony śluzowej **pod płytą protezy ruchomej** (zwłaszcza górnej). Wywoływana przez ***Candida albicans*** + komensale bakteryjne (paciorkowce mitis, gronkowce). **Klasyfikacja Newtona**: **typ I** — punktowy zapalenie (zlokalizowane czerwienie), **typ II** — rozlane (cała powierzchnia pod protezą), **typ III** — z hiperplazją brodawkową podniebienia (*papillary hyperplasia palatum*). Czynniki ryzyka: **noszenie protezy w nocy** (brak omywania śliną), zła higiena protezy (biofilm na akrylu), kserostomia, antybiotyki, cukrzyca. **Stąd D**. Pułapki — inne formy kandydozy/zapaleń: **(A) ostra atroficzna** — *„antibiotic sore mouth”* (Q203), grzbiet języka, NIE pod protezą. **(B) rzekomobłoniasta** — *thrush* z białym nalotem, noworodki/immunosupresja. **(C) NUG** — bakteryjne (krętki + *Fusobacterium*, Q113/2019), nie kandydoza. **(E) cheilitis angularis** — kąty ust, *„zajady”*, mieszane *Candida + S. aureus*; często z stomatopatią protetyczną razem (wspólna etiologia *Candida*). Klucz: stomatopatia = pod protezą + przewlekła + rumieniowa + *Candida*.',
 'e_mju_zal_2024'),

('mju-zal-215', 'MJU-ZAL',
 'Spośród poniższych drobnoustrojów Gram-DODATNI jest:',
 '[
     {
       "id": "a",
       "text": "Porphyromonas gingivalis"
     },
     {
       "id": "b",
       "text": "Aggregatibacter actinomycetemcomitans"
     },
     {
       "id": "c",
       "text": "Corynebacterium matruchotii"
     },
     {
       "id": "d",
       "text": "Fusobacterium nucleatum"
     },
     {
       "id": "e",
       "text": "Veillonella parvula"
     }
   ]'::jsonb,
 'c',
 '***Corynebacterium matruchotii*** = **Gram-DODATNIA pałeczka** o charakterystycznym kształcie ***„test tube brush”*** (krótkie, grube pałeczki z długimi włókienkami wystającymi na zewnątrz — Q124/2019, Q134/2019). Tworzy w biofilmie naddziąsłowym charakterystyczne agregaty z paciorkowcami (*„corn cob structures”* — Q162/2025). Stąd **C**. Pozostałe to **klasyczne Gram-UJEMNE periodontopatogeny lub komensale**: **(A) P. gingivalis** — Gram(-) pałeczka, czerwony kompleks (Q163/2025), pigmentowana czarno na agarze krwawym, asacharolityczna. **(B) AA** — Gram(-) **ziarniako-pałeczka** (coccobacillus), kapnofil, leukotoksyna (Q151/2025, Q191/2025). **(D) F. nucleatum** — Gram(-) **wrzecionowata pałeczka** beztlenowa, *bridge organism* (Q188/2025). **(E) V. parvula** — Gram(-) ziarniak beztlenowy, fermentuje lactate (Q138/2019, Q168/2025). Klucz mnemoniczny: **Gram(+) w jamie ustnej (SACL)**: ***S***treptococcus, ***A***ctinomyces, ***C***orynebacterium, ***L***actobacillus + *Rothia*, *Eubacterium*. **Gram(-)**: ***NEVAPFC*** — ***N***eisseria, ***E***ikenella, ***V***eillonella, ***A***ggregatibacter, ***P***orphyromonas/Prevotella, ***F***usobacterium, ***C***apnocytophaga, *Treponema* (krętki bez klasyfikacji).',
 'e_mju_zal_2024'),

('mju-zal-216', 'MJU-ZAL',
 'Bakterie najczęściej występujące w próchnicy szkliwa i cementu korzeniowego to:',
 '[
     {
       "id": "a",
       "text": "Streptococcus mutans, Lactobacillus spp. i Actinomyces spp."
     },
     {
       "id": "b",
       "text": "Streptococcus mutans, Streptococcus sanguinis i Neisseria spp."
     },
     {
       "id": "c",
       "text": "Streptococcus mutans, Veillonella spp. i Capnocytophaga spp."
     },
     {
       "id": "d",
       "text": "Actinomyces, Porphyromonas i Fusobacterium"
     },
     {
       "id": "e",
       "text": "Lactobacillus, Treponema i Tannerella"
     }
   ]'::jsonb,
 'a',
 '**Klasyczna triada próchnicowa**: ***S. mutans*** (inicjator demineralizacji — szkliwo, Q10/2023, Q128/2019), ***Lactobacillus*** (rozprzestrzeniacz, dominuje w głębokiej próchnicy zębiny — kwasooporny do pH <4, Q110/2019), ***Actinomyces*** (próchnica korzenia/cementu — *A. naeslundii*, *A. viscosus*, *Rothia dentocariosa* — Q116/2019, Q190/2025). Stąd **A** — ta sama grupa atakuje zarówno szkliwo (młodsi) jak i cement korzenia (seniorzy z recesją dziąseł). Klucz fizjopatologiczny: **fazy próchnicy**: (1) inicjacja na szkliwie → *S. mutans* + paciorkowce, (2) progresja w zębinę → +*Lactobacillus*, (3) korzeniowa po recesji → *Actinomyces*. Pułapki: **(B) S. sanguinis + Neisseria** — to **PIONIERZY ZDROWEJ płytki** (Q11/2023, Q187/2025), nie patogenne. **(C) Veillonella + Capnocytophaga** — *Veillonella* anty-kariogenne (rozkład lactate, Q138/2019), *Capnocytophaga* w periodontologii (Q195/2025), nie próchnica. **(D) Actinomyces + Porphyromonas + Fusobacterium** — mieszanka próchnica + periodontitis, niepoprawnie. **(E) Lactobacillus + Treponema + Tannerella** — *Treponema* + *Tannerella* to czerwony kompleks periodontitis (Q163/2025). Klucz: próchnica = **MLA** (mutans + lactobacillus + actinomyces).',
 'e_mju_zal_2024'),

('mju-zal-217', 'MJU-ZAL',
 'Który z poniższych gatunków wytwarza leukotoksynę?',
 '[
     {
       "id": "a",
       "text": "Aggregatibacter actinomycetemcomitans"
     },
     {
       "id": "b",
       "text": "Porphyromonas gingivalis"
     },
     {
       "id": "c",
       "text": "Tannerella forsythia"
     },
     {
       "id": "d",
       "text": "Treponema denticola"
     },
     {
       "id": "e",
       "text": "Fusobacterium nucleatum"
     }
   ]'::jsonb,
 'a',
 'Powtórka z 2025 (Q191) — ***Aggregatibacter actinomycetemcomitans*** wytwarza **LEUKOTOKSYNĘ (LtxA)**, białko z rodziny **RTX (*repeats in toxin*)** podobne do α-hemolizyny *E. coli* i HlyA *Bordetella*. **Mechanizm**: tworzy **pory w błonach leukocytów** (zwłaszcza neutrofili i limfocytów ludzkich — selektywna dla LFA-1, integryny β2) → liza komórek odpornościowych → **lokalna immunosupresja** → bakteria omija odpowiedź wrodzoną. **Klinicznie**: kluczowy patogen ***Localized Aggressive Periodontitis*** (LAP, dawniej ”młodzieńczy/juwenilny periodontitis”; Q25/2023, Q112/2019) — charakterystyczne **szybkie niszczenie kości wokół pierwszych trzonowców i siekaczy** u młodzieży. ***Klon JP2*** (delecja 530pz w promotorze ltxA → super-ekspresja leukotoksyny) jest szczególnie patogenny, częsty u młodzieży afro-pochodzenia. Pułapki — *toksyny innych periodontopatogenów* (kategoria toksyn periodontologicznych): **(B) gingipainy** (Rgp/Kgp) — *P. gingivalis*, proteazy cysteinowe (Q119/2019). **(C) BspA + cysteine proteases** — *T. forsythia*. **(D) dentilizyna** — *T. denticola*, chymotryptyczna proteaza serynowa kolagenu. **(E) FadA, MORN repeat protein** — *F. nucleatum*, adhezyna do nabłonka i koagregacji. Klucz: AA = leukotoksyna = niszczy neutrofile.',
 'e_mju_zal_2024'),

('mju-zal-218', 'MJU-ZAL',
 'Najbardziej próchnicogennym cukrem jest:',
 '[
     {
       "id": "a",
       "text": "glukoza (monosacharyd, produkt trawienia skrobi)"
     },
     {
       "id": "b",
       "text": "fruktoza (monosacharyd, klasyczny ”cukier owoców„)"
     },
     {
       "id": "c",
       "text": "laktoza (disacharyd, główny cukier mleka)"
     },
     {
       "id": "d",
       "text": "sacharoza (disacharyd glukoza + fruktoza)"
     },
     {
       "id": "e",
       "text": "maltoza (disacharyd, produkt rozkładu skrobi)"
     }
   ]'::jsonb,
 'd',
 '**Sacharoza** = **najbardziej kariogenny cukier** z 3 powodów: **(1) Substrat dla GTF** ***S. mutans*** — ***glukozylotransferaza*** rozkłada wiązanie α(1→β2) glukozy-fruktozy → uwolniona glukoza polimeryzowana do **NIEROZPUSZCZALNYCH glukanów** (mutany) = **matryca biofilmu** przylegającego do szkliwa (Q6/2023, Q33/2023). Bez sacharozy *S. mutans* nie tworzy ufortyfikowanej płytki. **(2) Substrat dla FTF** ***S. salivarius*** — fruktoza → lewan (Q34/2023, Q123/2019, Q164/2025) jako rezerwa energii w biofilmie. **(3) Bezpośredni fermentowalny** — *S. mutans*, *Lactobacillus* metabolizują → kwas mlekowy (Q149/2019) → demineralizacja. Stąd **D**. Pułapki — *inne cukry, mniejsza kariogenność*: **(A) glukoza** — fermentowalna, ale **brak substrate dla GTF** (potrzebny disacharyd). **(B) fruktoza** — fermentowalna, ale brak GTF substrate. **(C) laktoza** — fermentowalna głównie u dzieci karmionych mlekiem (próchnica butelkowa — Q126/2019); znacznie mniej kariogenna niż sacharoza, słabsza dla GTF. **(E) maltoza** — fermentowalna, ale słabszy substrat GTF (głównie dla GTF-S typu S. salivarius). Klucz mnemoniczny: ***„sacharoza = arch-villain”*** próchnicy — jedyny cukier z DWOMA mechanizmami (substrat GTF + fermentowalność). WHO rekomenduje **<10% energii dziennej z cukrów wolnych** (FAO/WHO 2003).',
 'e_mju_zal_2024'),

('mju-zal-219', 'MJU-ZAL',
 'Liczba bakterii znajdujących się w 1 mikrolitrze (μl) śliny u zdrowego człowieka to około:',
 '[
     {
       "id": "a",
       "text": "10 bakterii (mniej niż w wodzie z kranu)"
     },
     {
       "id": "b",
       "text": "1 000 bakterii (jak w czystej wodzie pitnej)"
     },
     {
       "id": "c",
       "text": "100 000 bakterii (10⁵ CFU/μl, czyli 10⁸ CFU/ml)"
     },
     {
       "id": "d",
       "text": "10 000 000 bakterii (10⁷/μl = 10¹⁰/ml)"
     },
     {
       "id": "e",
       "text": "1 000 000 000 bakterii (10⁹/μl = 10¹²/ml)"
     }
   ]'::jsonb,
 'c',
 '**Liczba bakterii w ślinie zdrowego dorosłego**: **~10⁸ CFU/ml** (sto milionów w mililitrze) = **~10⁵ CFU/μl** (sto tysięcy w mikrolitrze). To bardzo bogata flora — ślina jest *„rozproszonym biofilmem”* zawierającym **>700 gatunków bakterii** (Human Oral Microbiome Database, HOMD). Skład planktonicznej śliny: **paciorkowce** (40-60%, *S. salivarius* dominuje), *Veillonella* (10-15%), *Neisseria* (5-10%), *Granulicatella*, *Gemella*, *Prevotella*, *Fusobacterium*. Stąd **C**. Pułapki — błędna skala wielkości: **(A) 10 bakterii** — to byłoby praktycznie sterylne (woda z kranu ma ~10²-10³/ml). **(B) 1000** — woda pitna oczyszczana (~10³-10⁴/ml maks. wg standardów). **(D) 10⁷/μl** = **10¹⁰/ml** — to **biofilm poddziąsłowy**, nie ślina (kieszonki dziąsłowe mają 10⁸-10¹⁰/ml). **(E) 10⁹/μl** = 10¹²/ml — niefizjologiczne, to byłaby gęsta zawiesina bakteryjna. Klucz dydaktyczny — **gradient gęstości w jamie ustnej**: **ślina ~10⁸/ml**; **płytka naddziąsłowa ~10⁹-10¹⁰/g**; **biofilm poddziąsłowy ~10¹⁰-10¹¹/g** (najgęstsze). Dla porównania: **kał ~10¹¹-10¹² CFU/g** (mikrobiota jelitowa — najgęstsza w organizmie).',
 'e_mju_zal_2024'),

('mju-zal-220', 'MJU-ZAL',
 'Standardowe podłoże do testu filamentacji (germ tube test) Candida albicans to:',
 '[
     {
       "id": "a",
       "text": "0,9% roztwór NaCl (sól fizjologiczna)"
     },
     {
       "id": "b",
       "text": "surowica zwierzęca (królicza, bydlęca) lub ludzka"
     },
     {
       "id": "c",
       "text": "żółtko jaja kurzego (homogenat)"
     },
     {
       "id": "d",
       "text": "mleko UHT pełnotłuste"
     },
     {
       "id": "e",
       "text": "agar Sabouraud (płynny, bez agaru)"
     }
   ]'::jsonb,
 'b',
 '**Test filamentacji (*germ tube test*, GTT)** = klasyczna **szybka diagnostyka różnicowa *Candida albicans*** od innych gatunków *Candida* (rutynowy w 2-4h). **Procedura**: niewielki posiew drożdży + **0,5 ml surowicy** (klasycznie *królicza*, też ludzka, bydlęca) → inkubacja **37°C × 2-4 godz.** → mikroskopia (powiększenie ×400). ***C. albicans*** wytwarza **kiełkowe rurki** (*germ tubes*) — krótkie, niezwężone wypustki cytoplazmatyczne wyrastające bezpośrednio z komórki drożdży (nie z hyf!) → **transition yeast-to-hypha**, kluczowy czynnik wirulencji. **Stąd B**. **Mechanizm filamentacji**: w surowicy obecne są **białka indukujące** (głównie albumina, prawdopodobnie poprzez **wiązanie żelaza** + transferyna) → uruchamiają geny *HWP1*, *ALS3*, *ECE1* → przejście do formy hyfalnej. **Klinicznie ważne**: ***C. albicans GTT(+)*** — 95% szczepów; ***C. dubliniensis*** może dawać słaby GTT (+/-) — wymaga dodatkowych testów (wzrost w 42°C — *dubliniensis* (-), *albicans* (+); chrom-agar Candida); ***C. glabrata, C. krusei, C. parapsilosis*** = GTT (−). Pułapki — *niefunkcjonalne podłoża*: **(A) NaCl** — brak induktorów; drożdże nie tworzą filamentów. **(C) żółtko jaja** — używane w testach lipazy (*Egg yolk agar* dla *C. perfringens*). **(D) mleko** — brak induktorów. **(E) Sabouraud** — standardowy do hodowli, nie do GTT (Q44/2023, Q130/2019). Klucz: GTT = surowica + 37°C + 3h = albicans.',
 'e_mju_zal_2024'),

('mju-zal-221', 'MJU-ZAL',
 'Martwiczo-wrzodziejące zapalenie dziąseł (NUG, choroba Vincenta) jest wywoływane przez kompleks bakterii:',
 '[
     {
       "id": "a",
       "text": "Streptococcus pyogenes + Streptococcus mutans"
     },
     {
       "id": "b",
       "text": "Lactobacillus acidophilus + Candida albicans"
     },
     {
       "id": "c",
       "text": "Aggregatibacter actinomycetemcomitans + Capnocytophaga"
     },
     {
       "id": "d",
       "text": "Porphyromonas gingivalis + Tannerella forsythia + Treponema denticola"
     },
     {
       "id": "e",
       "text": "Fusobacterium nucleatum + Treponema vincentii (kompleks krętkowo-fuzobakteryjny)"
     }
   ]'::jsonb,
 'e',
 '**NUG (choroba Vincenta, angina Plauta-Vincenta)** — powtórka klasyka Q13/2019, Q15/2019, Q24/2023, Q55/2022. **Patognomoniczny duet w rozmazie**: ***Treponema vincentii*** + ***T. denticola*** (krętki) + ***Fusobacterium nucleatum*** (wrzecionowate pałeczki Gram-ujemne) — *kompleks krętkowo-fuzobakteryjny*. **Triada kliniczna**: **(1) ból** (różni od przewlekłego periodontitis, bezbolesnego); **(2) krwawienie** spontaniczne i przy dotyku; **(3) szara pseudobłona** martwicy brodawek międzyzębowych — *„cratered papillae”*. **Czynniki ryzyka**: **stres** (akronim *„STRESS”* dla NUG), **palenie** (~98% chorych pali!), **immunosupresja**, **niedożywienie** (witamina C, białko), **HIV** (NUG/NUP/Noma w późnym AIDS). **Leczenie**: drenaż + płukanie 1,5% H2O2 + **metronidazol** (skuteczny przeciw beztlenowcom — Q226 niżej) + higiena + zaprzestanie palenia. **Stąd E**. Pułapki: **(A) S. pyogenes + S. mutans** — paciorkowce, NIE klasyk NUG. **(B) Lacto + Candida** — próchnica + kandydoza. **(C) AA + Capnocytophaga** — kompleks zielony Socranskyego, młodzieńczy periodontitis. **(D) czerwony kompleks** — przewlekły periodontitis dorosłych (Q163/2025), NIE NUG. Klucz: NUG = krętki + Fusobacterium + stres.',
 'e_mju_zal_2024'),

('mju-zal-222', 'MJU-ZAL',
 'Bakteria jamy ustnej wytwarzająca charakterystyczny barwnik (pigment) to:',
 '[
     {
       "id": "a",
       "text": "Streptococcus salivarius"
     },
     {
       "id": "b",
       "text": "Veillonella parvula"
     },
     {
       "id": "c",
       "text": "Prevotella denticola"
     },
     {
       "id": "d",
       "text": "Neisseria mucosa"
     },
     {
       "id": "e",
       "text": "Actinomyces viscosus"
     }
   ]'::jsonb,
 'c',
 '***Prevotella denticola*** = **Gram(-) pałeczka beztlenowa pigmentowana**, kolonia czarna lub brązowa na agarze krwawym. Należy do **kompleksu pomarańczowego** Socranskyego — periodontopatogen towarzyszący *P. intermedia*, *P. nigrescens*, *P. melaninogenica*. **Mechanizm pigmentu**: wszystkie pigmentowane *Bacteroides*-like (P. gingivalis, Prevotella spp.) tworzą **czarne kolonie** dzięki **akumulacji żelaza z heminy** w błonie zewnętrznej — degradują hemoglobinę proteazami, gromadzą hem-Fe (stąd nazwa rodzaju ***Porphyromonas*** od *„porphyrin”* — pierścień porfirynowy hemu, Q119/2019). Stąd **C**. Klinicznie: pigmentowane *Prevotella* + *Porphyromonas* na agarze są łatwo identyfikowalne po 5-7 dniach inkubacji beztlenowej (kolonie zaczynają się od jasnoszarych → ciemnieją z czasem). Pułapki — *bakterie BEZ pigmentu*: **(A) S. salivarius** — γ-hemoliza, kolonie kremowe (Q86/2022, Q123/2019, Q164/2025). **(B) V. parvula** — Gram(-) ziarniak beztlenowy, kolonie szare/białe (Q138/2019). **(D) N. mucosa** — Gram(-) dwoinka tlenowa, kolonie szare/żółtawe (różowe na czekoladzie). **(E) A. viscosus** — Gram(+) pałeczka, kolonie kremowobiałe, gładkie ”viscous” śluzowate (stąd nazwa *„viscosus”*). Klucz mnemoniczny: **bakterie pigmentowane jamy ustnej = czarni Bacteroides-like** (*Porphyromonas*, *Prevotella spp.* pigmentowane); **bezbarwne** = wszystkie inne.',
 'e_mju_zal_2024'),

('mju-zal-223', 'MJU-ZAL',
 'Ciałka Negriego (Negri bodies) to charakterystyczne wtręty wewnątrzkomórkowe stwierdzane w:',
 '[
     {
       "id": "a",
       "text": "śluzówce policzkowej pacjentów z odrą (plamki Koplika)"
     },
     {
       "id": "b",
       "text": "neuronach mózgu (głównie róg Ammona) pacjentów z wścieklizną"
     },
     {
       "id": "c",
       "text": "keratynocytach skóry w opryszczce (ciałka Cowdry typ A)"
     },
     {
       "id": "d",
       "text": "hepatocytach wątroby w żółtej gorączce (ciałka Councilmana)"
     },
     {
       "id": "e",
       "text": "komórkach nabłonka dróg moczowych w cytomegalii (komórki ”owl-eye„)"
     }
   ]'::jsonb,
 'b',
 '**Ciałka Negriego** (*Negri bodies*) — eozynofilne wtręty cytoplazmatyczne ~2-10 µm średnicy, **PATOGNOMONICZNE dla WŚCIEKLIZNY** (*Rabies*, *Lyssavirus*, *Rhabdoviridae*). Lokalizacja: głównie ***neurony rogu Ammona (hippocampus)*** i komórek Purkinjego móżdżku — wykrywane post-mortem (sekcja mózgu). **Histologicznie**: barwienie hematoksyliną-eozyną (HE) lub Sellera (fuksyna karbolowa + błękit metylenowy) → ciałka **różowe/czerwone** na fioletowym tle cytoplazmy. **Skład molekularny**: skupiska wirusowych nukleokapsydów (RNA + N-protein), miejsca replikacji *Lyssavirus*. Stąd **B**. **Klinicznie**: wścieklizna ma **prawie 100% śmiertelność** po wystąpieniu objawów (jedna z najwyższych w medycynie!); diagnostyka **przyżyciowa** trudna — biopsja skóry karku (wybarwianie immunofluorescencyjne RABV), ślina (RT-PCR); **post-mortem** — ciałka Negriego klasyczne, ale czulsze: **DFA z mózgu** (test referencyjny WHO). Pułapki — *inne charakterystyczne wtręty wirusowe*: **(A) plamki Koplika** — **wewnątrzśluzówkowe**, NIE wewnątrzkomórkowe; patognomoniczne dla **odry** (Q6/2025, Q156/2025). **(C) ciałka Cowdry A** — wewnątrzjądrowe, **HSV-1/2** (opryszczka, *intranuclear inclusions*). **(D) ciałka Councilmana** — apoptotyczne hepatocyty w **żółtej gorączce, HCV**. **(E) ”owl-eye”** — wewnątrzjądrowe wtręty **CMV** (cytomegalia kongenitalna). Klucz mnemoniczny: ***„Negri = nerve = neuron”*** = wścieklizna.',
 'e_mju_zal_2024');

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

-- KONIEC BATCHA: e_mju_zal_2024 (A -- pytania 1-24 ze zrodla (bez Q16)) - 23 pytan
