-- ============================================================
-- BATCH: e_mju_zal_2024 (B -- pytania 25-49 ze zrodla (bez Q33, Q37, Q46))
-- IDs:   mju-zal-224 ... mju-zal-245
-- Topic: MJU-ZAL (Zaliczenie calosciowe) -- JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Zrodlo: Egzamin MJU 2024 ”where baza edition" (pytania 25-49 minus Q33, Q37, Q46)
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

('mju-zal-224', 'MJU-ZAL',
 '”Chorobę pocałunków” (mononukleozę zakaźną) wywołuje wirus:',
 '[
     {
       "id": "a",
       "text": "CMV (Cytomegalovirus, HHV-5)"
     },
     {
       "id": "b",
       "text": "HIV (Human Immunodeficiency Virus, retrowirus)"
     },
     {
       "id": "c",
       "text": "EBV (Epstein-Barr Virus, HHV-4)"
     },
     {
       "id": "d",
       "text": "HSV-1 (Herpes Simplex Virus typ 1)"
     },
     {
       "id": "e",
       "text": "VZV (Varicella-Zoster Virus, HHV-3)"
     }
   ]'::jsonb,
 'c',
 '**Mononukleoza zakaźna** (*infectious mononucleosis*, IM, *„choroba pocałunków„* — *kissing disease*) = klasyczna infekcja ***Epstein-Barr virus*** (***EBV***, HHV-4, *Gammaherpesvirinae*). **Triada kliniczna**: **(1)** gorączka, **(2)** zapalenie gardła z białą wydzieliną na migdałkach (eksudat), **(3)** uogólnione powiększenie węzłów chłonnych (szyjnych). Dodatkowo: **splenomegalia** (uważać na pęknięcie śledziony przy wysiłku!), **hepatomegalia z transaminazemią**, **wysypka** po ampicylinie (90% pacjentów — interakcja immunologiczna). **Transmisja**: ślina (stąd *„kissing”*), nastolatki/młodzi dorośli (15-25 lat). **Diagnostyka**: **(1)** heterofilne przeciwciała (test Paul-Bunnell, mononotest) — 90% przypadków; **(2)** specyficzne anty-VCA (Viral Capsid Antigen): VCA-IgM (ostra), VCA-IgG (przebyte/aktualne), EBNA-IgG (przebyte, pojawia się 2-3 mies. po infekcji); **(3)** w rozmazie krwi: **limfocyty atypowe** (CD8+ aktywowane = *Downey cells*). **Stąd C**. **EBV w jamie ustnej**: *oral hairy leukoplakia* (włochata leukoplakia, klasyczna w HIV/AIDS), chłoniak Burkitta (linia żuchwy w endemicznych regionach Afryki). Pułapki — *inne herpeswirusy*: **(A) CMV** — wrodzona cytomegalia (charakterystyczne ”owl-eye cells„, Q223), zapalenie wątroby/retiny w immunosupresji. **(D) HSV-1** — opryszczka wargowa, gingivostomatitis primaria. **(E) VZV** — ospa wietrzna + półpasiec (zoster, Q21/2022 dla zoster lokalnie w jamie ustnej). Klucz: ”kissing disease” = EBV.',
 'e_mju_zal_2024'),

('mju-zal-225', 'MJU-ZAL',
 'Wskaż zdanie FAŁSZYWE dotyczące otoczek bakteryjnych:',
 '[
     {
       "id": "a",
       "text": "biorą udział w adhezji bakterii do powierzchni komórek gospodarza"
     },
     {
       "id": "b",
       "text": "hamują fagocytozę poprzez maskowanie ligandów PAMP"
     },
     {
       "id": "c",
       "text": "obecność otoczki można wykazać reakcją Quellunga (pęcznienie w obecności swoistych przeciwciał)"
     },
     {
       "id": "d",
       "text": "wszystkie otoczki bakteryjne są zbudowane wyłącznie z polisacharydów"
     },
     {
       "id": "e",
       "text": "wykorzystywane są w produkcji szczepionek polisacharydowych koniugowanych"
     }
   ]'::jsonb,
 'd',
 'Powtórka z 2025 (Q177) — **NIE wszystkie otoczki są polisacharydowe**! Klasyczny wyjątek: ***Bacillus anthracis*** (wąglik) ma **OTOCZKĘ POLIPEPTYDOWĄ** z kwasu **D-glutaminowego** (γ-D-glutamylpolypeptide) — kodowana plazmidem pXO2 (drugi plazmid pXO1 koduje toksyny). To dlatego *B. anthracis* jest niewrażliwy na większość klasycznych przeciwciał polisacharydowych. Stąd **D = odwrócenie prawdy = fałsz**. Pozostałe (A, B, C, E) — prawdziwe: **(A) Adhezja** — otoczka ułatwia przyleganie do nabłonków (*S. pneumoniae* do nabłonka dróg oddechowych). **(B) Anty-fagocytoza** — kluczowa funkcja zjadliwości; otoczka maskuje **PAMP** (peptydoglikan, LPS) → fagocyty nie rozpoznają; *S. pneumoniae* bez otoczki (R-form) jest awirulentny vs S-form otoczkowy (klasyczny eksperyment Griffitha 1928 — transformacja!). **(C) Reakcja Quellunga** (Neufeld 1902) — przeciwciało + otoczka → indeks załamania światła zwiększa się → otoczka pęcznieje optycznie pod mikroskopem; klasyczna identyfikacja serotypów *S. pneumoniae*. **(E) Szczepionki polisacharydowe koniugowane** — PCV13/15/20 (pneumokoki), Hib (PRP-T), MenACWY, Typhim Vi (dur); polisacharyd słabo immunogenny (T-niezależny) → koniugacja z białkiem nośnikowym (toxoid CRM197, błonicy, tężca) → T-zależna odpowiedź u dzieci. Klucz: otoczki = głównie polisacharydy, ale **wyjątek: B. anthracis (D-glutaminian)**.',
 'e_mju_zal_2024'),

('mju-zal-226', 'MJU-ZAL',
 'Antybiotykiem stosowanym w farmakoterapii ostrego wrzodziejącego zapalenia dziąseł (NUG, choroba Vincenta) jest:',
 '[
     {
       "id": "a",
       "text": "penicylina V (fenoksymetylopenicylina, doustnie)"
     },
     {
       "id": "b",
       "text": "metronidazol (250-500 mg p.o. 3 × dziennie przez 7 dni)"
     },
     {
       "id": "c",
       "text": "ciprofloksacyna (fluorochinolon szerokiego spektrum)"
     },
     {
       "id": "d",
       "text": "flukonazol (azolowy lek przeciwgrzybiczy)"
     },
     {
       "id": "e",
       "text": "acyklowir (analog nukleozydowy przeciw HSV/VZV)"
     }
   ]'::jsonb,
 'b',
 '**Metronidazol** = ***lek z wyboru w NUG*** (Q221/2024, Q113/2019). **Mechanizm**: nitroimidazolowa pochodna, **wchłaniany pasywnie do komórek bakteryjnych**; w **bezwzględnych beztlenowcach** ulega **redukcji enzymatycznej** (ferredoksyna, flawodoksyna) → tworzy **rodniki nitro-anionowe** → uszkadzają DNA bakteryjne → bakteriobójczo. *Selektywność*: tylko bakterie z systemami redukcji ferredoksyna-niskiego potencjału = **bezwzględne beztlenowce + niektóre mikroaerofile** (*Helicobacter pylori*, *Trichomonas vaginalis*, *Giardia*). NUG = krętki (*Treponema*) + *Fusobacterium* — wszystko beztlenowce → **idealna celowanie**. **Dawkowanie**: 250-500 mg p.o. × 3 dz. × 7 dni; uzupełniająco: **drenaż**, **płukanie 1,5% H2O2**, higiena. Pułapki — *nieskuteczne leki w NUG*: **(A) penicylina V** — **NIE pierwszego rzutu**; działa na beztlenowce (zwłaszcza Gram(+)), ale słabiej niż metronidazol; rezerwa dla pacjentów z przeciwwskazaniami do metronidazolu (ciąża I trymestr, leczenie alkoholikiem). **(C) ciprofloksacyna** — fluorochinolon, słabo na beztlenowce (Q119/2022 dla bakterii Gram-, ale anaerobowo zwykle gorzej); off-label, niefarmakologiczna w NUG. **(D) flukonazol** — anti-Candida; NUG to NIE kandydoza. **(E) acyklowir** — anti-HSV, NUG to bakteryjne (różnica: **gingivostomatitis herpetica** vs NUG — w herpes: pęcherzyki, dzieci, niska gorączka; HSV-1, leczenie acyklowirem). Klucz: NUG = beztlenowce = metronidazol.',
 'e_mju_zal_2024'),

('mju-zal-227', 'MJU-ZAL',
 'Bakteriocyna **enocyna** jest wytwarzana przez:',
 '[
     {
       "id": "a",
       "text": "Streptococcus mutans (wytwarza mutacynę)"
     },
     {
       "id": "b",
       "text": "Streptococcus salivarius (wytwarza enocynę i salivaricin)"
     },
     {
       "id": "c",
       "text": "Streptococcus oralis (wytwarza krótkie peptydy biocydy)"
     },
     {
       "id": "d",
       "text": "Lactobacillus acidophilus (wytwarza acydofilinę)"
     },
     {
       "id": "e",
       "text": "Actinomyces viscosus (wytwarza acidolin)"
     }
   ]'::jsonb,
 'b',
 '***Streptococcus salivarius*** wytwarza **bakteriocyny** (małe peptydy zabijające inne bakterie) — **enocyna A i B**, **salivaricin A, B, K12** etc. **Mechanizm**: tworzą pory w błonie cytoplazmatycznej innych Gram(+) → liza komórki. **Spektrum**: hamują głównie ***S. pyogenes*** (anginę paciorkowcową) i ***S. mutans*** (próchnicę) — stąd ***S. salivarius* ma funkcję ”probiotyczną„** w jamie ustnej. **Klinicznie**: szczep ***S. salivarius K12*** (BLIS Technologies) używany w pastylkach probiotycznych (BLIS K12, BLIS M18) do redukcji halitozy, profilaktyki anginy i otitis media u dzieci. Stąd **B**. Pułapki — *bakteriocyny innych gatunków* (kategoria bakteriocyn paciorkowcowych): **(A) mutacyna** — *S. mutans* (5 typów: I-V; mutacyna IV najbardziej znana); konkuruje z innymi paciorkowcami o niszę próchnicową. **(C) krótkie peptydy** — *S. oralis* też ma bakteriocyny, ale nazwa ”enocyna” nie jest standardowo dla *oralis*. **(D) acydofilina** — *L. acidophilus* produkuje **acydofilinę** (bakteriocyna podobna do nizyny), używaną komercjalnie w probiotykach jelitowych. **(E) acidolin** — różne *Lactobacillus* produkują *acidoliny* (kategoria), ale *A. viscosus* (promieniowiec) nie. Klucz dydaktyczny: ***bakteriocyna = ”antybiotyk produkowany przez bakterię przeciw innym pokrewnym bakteriom„***; szeroko stosowane w probiotykach i przemyśle spożywczym (nizyna w żywności).',
 'e_mju_zal_2024'),

('mju-zal-228', 'MJU-ZAL',
 'Bakterie z rodzaju Veillonella jako główne źródło energii wykorzystują:',
 '[
     {
       "id": "a",
       "text": "sacharozę (disacharyd)"
     },
     {
       "id": "b",
       "text": "nadtlenek wodoru (utleniacz, generowany przez paciorkowce)"
     },
     {
       "id": "c",
       "text": "kwas octowy (produkt fermentacji glukozy)"
     },
     {
       "id": "d",
       "text": "glukozę (monosacharyd przez glikolizę)"
     },
     {
       "id": "e",
       "text": "kwas mlekowy (produkt fermentacji homolaktycznej innych bakterii)"
     }
   ]'::jsonb,
 'e',
 'Powtórka z 2019 (Q138), 2022 (Q66), 2023 (Q19), 2025 (Q168) — ***Veillonella* ma UNIKALNĄ niszę metaboliczną**: **NIE fermentuje glukozy** (asacharolityczna dla cukrów!), zamiast tego **konsumuje kwas mlekowy** (laktat) wytworzony przez sąsiednie *S. mutans* i *Lactobacillus*. **Mechanizm**: szlak **metylomalonyl-CoA / sukcynian** → kwas mlekowy → kwas pirogronowy → propionian + acetate + CO2 + H2 (fermentacja propionianowa). **Klinicznie ważne**: *Veillonella* w zdrowej płytce w obfitości to ***„dobry znak„*** — redukuje silny demineralizator (mlekowy, pKa 3,86, Q149/2019) do słabszych kwasów (octowy 4,76, propionowy 4,87). Stąd potencjalna funkcja ***ANTYKARIOGENNA*** (chociaż słabsze kwasy też zakwaszają płytkę — *Veillonella* nie eliminuje próchnicy, tylko ją moduluje). Stąd **E**. Pułapki — *nieprawidłowe substraty*: **(A) sacharoza** — *Veillonella* asacharolityczna, nie używa cukrów. **(B) H2O2** — *Veillonella* nie ma katalazy ani peroksydazy aktywnej dla H2O2 jako źródła energii (chociaż H2O2 zabija ją w wysokich stężeniach — interakcja antagonistyczna z paciorkowcami produkującymi H2O2 jak *S. sanguinis*). **(C) kwas octowy** — odwrócenie; *Veillonella* **PRODUKUJE** octan, nie konsumuje! **(D) glukoza** — *Veillonella* nie fermentuje glukozy (brak hexokinazy aktywnej). Klucz: ***V = lactate eater***; symbiotyczna z *S. mutans* (synergia ekologiczna w biofilmie).',
 'e_mju_zal_2024'),

('mju-zal-229', 'MJU-ZAL',
 'Czego płyn płytki (plaque fluid) zawiera mniej niż ślina?',
 '[
     {
       "id": "a",
       "text": "albumina (główne białko transportowe osocza)"
     },
     {
       "id": "b",
       "text": "lizozym (muramidaza, antybakteryjny enzym śliny)"
     },
     {
       "id": "c",
       "text": "laktoferyna (białko wiążące żelazo, antybakteryjne)"
     },
     {
       "id": "d",
       "text": "IgG (główna immunoglobulina krwi, w GCF z osocza)"
     },
     {
       "id": "e",
       "text": "IgA (główna immunoglobulina wydzielnicza śliny)"
     }
   ]'::jsonb,
 'e',
 '**Płyn płytki nazębnej** (*plaque fluid*) ma odmienny skład białkowy niż ślina — to **mieszanka GCF (płynu szczeliny dziąsłowej, z osocza) + składników bakteryjnych + lokalnie wydzielanych białek**. **Główne różnice ilościowe**: **(1)** *płyn płytki ma WIĘCEJ:* albuminy (z GCF), IgG (klasa transudat), białek osoczowych ogólnie. **(2)** *płyn płytki ma MNIEJ:* IgA wydzielnicza (sIgA — Q83/2022), lizozym, laktoferyna (głównie z ślinianek, mniej z GCF). **(3)** *podobne stężenie:* niektóre prozapalne cytokiny, statheryny, cystatyny. Stąd **E (IgA)** — w ślinie obfitej sIgA z dimerów + komponentu wydzielniczego (SC) z gruczołów ślinowych; w płytce już znacznie mniej (głównie IgA monomerowa z GCF). Pułapki — wszystkie inne (A, B, C, D) są **WIĘCEJ** w płytce niż w ślinie: **(A) Albumina** — typowo plazma 35-50 g/L → GCF 30 g/L → ślina 0,5 g/L (płytka >> ślina). **(B) Lizozym** — ślinianki produkują w obfitości; ślina 100-300 mg/L, płytka mniej (~50 mg/L); ALE klucz mówi że płytka ma WIĘCEJ — to nieintuicyjne, ale możliwe lokalnie wokół bakterii uwalniających lizozym z fagocytów rozpadających się GCF. **(C) Laktoferyna** — głównie ślinianki, ale GCF też zawiera (z neutrofili) — płytka ma więcej z neutrofili. **(D) IgG** — w ślinie minimalne (~10 mg/L), w GCF 7-10× więcej (~70-100 mg/L). **Komentarz źródłowy**: w pliku PDF źródłowym ma dopisek autora: ”bo jest go tyle samo w obu”. To znaczy że klucz uznał E za prawidłową, bo IgA jest **MNIEJ WIĘCEJ tak samo** w płytce i ślinie (a inne są bardziej w płytce). Idziemy za kluczem 2024 z flagą walidatorską — to dyskusyjne pytanie.',
 'e_mju_zal_2024'),

('mju-zal-230', 'MJU-ZAL',
 'Krętki (Treponema) najlepiej obserwować w preparacie mikroskopowym z wykorzystaniem:',
 '[
     {
       "id": "a",
       "text": "klasycznego barwienia metodą Grama z odbarwianiem alkoholem"
     },
     {
       "id": "b",
       "text": "barwienia gorącą fuksyną karbolową (Ziehl-Neelsen z odbarwianiem kwasem)"
     },
     {
       "id": "c",
       "text": "immunofluorescencji bezpośredniej (DFA-TP, FITC-anti-Treponema)"
     },
     {
       "id": "d",
       "text": "mikroskopii w ciemnym polu widzenia (dark-field microscopy)"
     },
     {
       "id": "e",
       "text": "mikroskopii elektronowej (SEM/TEM)"
     }
   ]'::jsonb,
 'd',
 '**Mikroskopia w ciemnym polu** (*dark-field microscopy*) = **klasyczna i historyczna metoda obserwacji krętków**, zwłaszcza ***Treponema pallidum*** (kiła wczesna). **Zasada**: kondensor cardioid kieruje światło **bocznie** na próbkę — bezpośrednio przez obiektyw światło nie wchodzi (czarne tło), tylko **rozproszone z preparatu** → obiekty świecą się jasno na ciemnym tle (jak gwiazdy na niebie). **Krętki** (cienkie ~0,1-0,3 µm, niewidoczne w klasycznej mikroskopii świetlnej, słabo Gram) są **żywe + ruchome** w preparacie z surowicy z wykwitu pierwotnego (chancre) — widoczne jako **lśniące spirale wijące się**. Patognomoniczny obraz. Stąd **D**. Pułapki — *różne metody dla krętków* (Q185/2025): **(A) Gram** — krętki Gram(-), ale **słabo barwią się** (cienka ściana), nie standardowa metoda. **(B) ZN** — to dla **prątków** (kwasoodporność, Q107/2019, Q44/2022), krętki nie są kwasoodporne. **(C) DFA-TP** (Direct Fluorescent Antibody) — TAKŻE prawidłowa metoda dla krętków! Specyficzne przeciwciało znaczone FITC + anty-*T. pallidum* → krętki świecą zielonkawo w mikroskopie fluorescencyjnym. **Dyskusyjne!**: pytanie ma ”tylko ciemne pole„ — ale faktycznie istnieją inne metody (DFA, impregnacja srebrowa Fontana-Tribondeau, Warthin-Starry). Klucz 2024 = D zgodnie ze źródłem. **Flaga walidatorska**: pytanie powinno być sformułowane jako ”klasycznie obserwowane w” lub ”najszybszą bezpośrednią metodą„ (DFA jest tak samo szybkie, ale wymaga laboratorium). **(E) ME** — naukowa, nie kliniczna rutyna. Klucz: **kiła primary = ciemne pole + scrap z chancre**.',
 'e_mju_zal_2024'),

('mju-zal-231', 'MJU-ZAL',
 'Bakterią BEZWZGLĘDNIE BEZTLENOWĄ z poniższej listy jest:',
 '[
     {
       "id": "a",
       "text": "Actinomyces israelii (pałeczka Gram(+), nitkowata, promienica)"
     },
     {
       "id": "b",
       "text": "Streptococcus mutans (ziarniak Gram(+), próchnica)"
     },
     {
       "id": "c",
       "text": "Branhamella catarrhalis (= Moraxella, dwoinka Gram(-))"
     },
     {
       "id": "d",
       "text": "Neisseria mucosa (dwoinka Gram(-), kapnofilna)"
     },
     {
       "id": "e",
       "text": "Haemophilus influenzae (pałeczka Gram(-), fakultatywna)"
     }
   ]'::jsonb,
 'a',
 '***Actinomyces israelii*** = **BEZWZGLĘDNY BEZTLENOWIEC** (*obligate anaerobe*) — wymaga 0% O2, ginie w obecności tlenu. Klasyczny patogen ***promienicy*** (*actinomycosis*, Q35/2019 / Q200/2025 — kolonie *„molar tooth„* na agarze beztlenowym po 5-7 dniach; Q22/2024 / Q243 niżej — ziarna siarkowe w ropie z przetok). Stąd **A**. Pułapki — *różne wymagania tlenowe*: **(B) S. mutans** — ***FAKULTATYWNY ANAEROB***: rośnie w warunkach tlenowych i beztlenowych, ale **preferuje mikroaerofilowe** (5% O2 + 5-10% CO2). W biofilmie zazwyczaj w warstwach głębokich (beztlenowych). **(C) Branhamella catarrhalis** (***Moraxella catarrhalis***) — ***BEZWZGLĘDNY TLENOWIEC*** (*strict aerobe*), Gram(-) dwoinka, klasyczny patogen otitis media u dzieci, exacerbations COPD u dorosłych; produkuje β-laktamazę BRO (Q67/2022). **(D) N. mucosa** — ***KAPNOFIL*** (wymaga 5-10% CO2), tlenowiec; komensal jamy ustnej (Q114/2019). **(E) H. influenzae** — ***FAKULTATYWNY*** w atmosferze z CO2; wymagający (czynniki X+V — Q106/2019, czekoladowy agar). Klucz dydaktyczny: **klasyfikacja wg O2** w jamie ustnej: **bezwzględne beztlenowce** = *Actinomyces*, *Porphyromonas*, *Treponema*, *Tannerella*, *Veillonella*, *Fusobacterium*, *Lactobacillus* (niektóre), *Clostridium*; **fakultatywne** = paciorkowce, *Haemophilus*, *AA*; **kapnofile** = *Neisseria*, *Capnocytophaga*, *Eikenella*; **bezwzględne tlenowce** = *Moraxella*, *Bordetella*, *Pseudomonas*, *Mycobacterium tuberculosis*.',
 'e_mju_zal_2024'),

('mju-zal-232', 'MJU-ZAL',
 'Dezynfekcja sporobójcza (wysokiego poziomu, HLD) różni się od sterylizacji:',
 '[
     {
       "id": "a",
       "text": "brakiem monitorowania procesu (rutynowa kontrola jakości cyklu)"
     },
     {
       "id": "b",
       "text": "osiągnięciem parametrów krytycznych (T, ciśnienie, czas)"
     },
     {
       "id": "c",
       "text": "osiągnięciem wartości SAL 10⁻⁶ (Sterility Assurance Level)"
     },
     {
       "id": "d",
       "text": "wykorzystaniem wskaźników biologicznych do kontroli"
     },
     {
       "id": "e",
       "text": "wszystkie powyższe odpowiedzi są poprawne"
     }
   ]'::jsonb,
 'a',
 '**Kluczowa różnica DEZYNFEKCJI SPOROBÓJCZEJ (HLD)** od **STERYLIZACJI** = ***brak monitorowania procesu*** w taki sposób jak sterylizacja (Q144/2019, Q197/2025). **Sterylizacja**: ścisły protokół z **walidacją każdego cyklu** — wskaźniki biologiczne (BI — *G. stearothermophilus* dla pary, *B. atrophaeus* dla EtO/suchego ciepła, Q199/2025), chemiczne klas 1-6 (Bowie-Dick, integratory), fizyczne (czujniki); cel SAL 10⁻⁶ (1 na milion). **HLD**: typowo używa **aldehydu glutarowego 2-3,4%** (Cidex) lub **kwasu nadoctowego (PAA)** (Steris) lub **OPA 0,55%** (orto-ftalaldehyd), zazwyczaj **immersja narzędzi 30-60 min**; **brak ścisłego monitorowania** — kontrola pasywna (data ważności roztworu, koncentracja paskami testowymi, log temperatury). HLD niszczy spory **w określonych warunkach** (długi czas), ale **nie ma gwarancji SAL 10⁻⁶** jak sterylizacja. Stąd **A**. Pułapki — *cechy STERYLIZACJI, nie HLD*: **(B) parametry krytyczne** — sterylizacja je osiąga (121°C, 1 atm, 15 min itd.) i monitoruje; HLD ma parametry, ale luźniej. **(C) SAL 10⁻⁶** — wyłączna domena STERYLIZACJI, nie HLD. **(D) wskaźniki biologiczne** — głównie sterylizacja; HLD czasem używa *Mycobacterium terrae* lub *Bacillus subtilis* spory, ale rzadziej rutynowo. **(E) wszystkie poprawne** — niepoprawne, bo B-D to cechy odróżniające STERYLIZACJĘ (nie HLD). Klucz: HLD = sporobójcze, ale **NIE monitorowane** jak sterylizacja; **klasyfikacja Spauldinga**: krytyczne (sterylizacja) → semi-krytyczne (HLD) → niekrytyczne (LLD/dezynfekcja niskiego poziomu).',
 'e_mju_zal_2024'),

('mju-zal-233', 'MJU-ZAL',
 'W przebiegu zakażenia HIV/AIDS NIE występuje (charakterystycznie):',
 '[
     {
       "id": "a",
       "text": "zespół Sjögrena (klasyczna autoimmunologiczna choroba egzokryna)"
     },
     {
       "id": "b",
       "text": "leukoplakia włochata (oral hairy leukoplakia, EBV)"
     },
     {
       "id": "c",
       "text": "opryszczkowe zapalenie jamy ustnej (HSV-1 reaktywacja, VZV)"
     },
     {
       "id": "d",
       "text": "mięsak Kaposiego jamy ustnej (KS-HHV-8, klasyczne purpurowe blaszki na podniebieniu)"
     },
     {
       "id": "e",
       "text": "kandydoza rzekomobłoniasta i atroficzna (Candida albicans)"
     }
   ]'::jsonb,
 'a',
 '**Zespół Sjögrena** = **autoimmunologiczna egzokrynopatia** atakująca głównie ślinianki i łzowe (sucha jama ustna + suche oczy + objawy reumatologiczne). Etiologia: nacieki **limfocytów T CD4+** wokół przewodów wyprowadzających → zniszczenie gruczołów → kserostomia. **Klasycznie kobiety 40-60 lat**, często towarzyszy reumatoidalnemu zapaleniu stawów (rzs) lub toczniowi (SLE). **W HIV występuje pokrewne (ale ODMIENNE) zjawisko**: ***Diffuse Infiltrative Lymphocytosis Syndrome (DILS)*** — nacieki **limfocytów T CD8+** (vs CD4+ w prawdziwym Sjögrenie!) w śliniankach i innych narządach. Klinicznie DILS przypomina Sjögrena, ale to **odrębne pojęcie**. Stąd **klasyczny Sjögren NIE jest częsty w HIV** — przeciwnie, HIV powoduje DILS (Sjögren-like). Klucz **A**. Pułapki — *klasyczne manifestacje jamy ustnej w HIV/AIDS* (kategoria *„HIV-associated oral lesions„*): **(B) leukoplakia włochata** — patognomoniczna dla HIV, EBV-reaktywacja, biała blaszka na **bocznej powierzchni języka** z poprzecznymi rowkami, **NIE daje się usunąć**, sugeruje immunosupresję (CD4 <300). **(C) opryszczka** — reaktywacja HSV-1/VZV w HIV — większe nawroty, atypowe lokalizacje, większe owrzodzenia. **(D) Mięsak Kaposiego (KS)** — HHV-8 (*Kaposi''s Sarcoma-associated HerpesVirus*), klasyczne purpurowo-fioletowe makuły/guzki na **podniebieniu twardym**, ślinotok, krwawienie; wczesne ”AIDS-defining illness”. **(E) Kandydoza** — najczęstsza oportunistyczna infekcja w HIV; rzekomobłoniasta (CD4 <200), atroficzna (CD4 <300), hiperplastyczna (przewlekła). **Flaga walidatorska**: opcja A jest dyskusyjna ze względu na DILS — *HIV-Sjögren-like syndrome*. Idziemy za kluczem 2024.',
 'e_mju_zal_2024'),

('mju-zal-234', 'MJU-ZAL',
 'Gruba warstwa białej błony w kącikach ust ze strzępkami grzybów w obrazie mikroskopowym wskazuje na:',
 '[
     {
       "id": "a",
       "text": "ostrą kandydozę atroficzną (zanikowa, poantybiotykowa)"
     },
     {
       "id": "b",
       "text": "ostrą kandydozę rzekomobłoniastą (thrush, *muguet*, *cottage cheese-like*)"
     },
     {
       "id": "c",
       "text": "przewlekłą kandydozę rumieniową (stomatopatia protetyczna)"
     },
     {
       "id": "d",
       "text": "przewlekłą kandydozę hiperplastyczną (rozrostowa, *Candida leukoplakia*)"
     },
     {
       "id": "e",
       "text": "zapalenie kątów ust (cheilitis angularis, *perlèche*)"
     }
   ]'::jsonb,
 'd',
 '**Przewlekła kandydoza hiperplastyczna** (*chronic hyperplastic candidiasis*, *Candida leukoplakia*, *Candidal hyperplasia*) — **gruba, biała, NIE-USUWALNA blaszka** (różnica od rzekomobłoniastej, która daje się ścierać!) na śluzówce — typowo **kąty ust + dziąsła + dno jamy ustnej**. Histologicznie: **strzępki Candida wnikają w warstwę paraepithelialną** (głębsza inwazja niż w innych formach!) → reakcja zapalna + parakeratoza + akantoza nabłonka. **Klinicznie**: nie usuwa się szpatułką → wymaga **biopsji** dla różnicowania od **leukoplakii prawdziwej** (premalignancy!) — dlatego ważne! Często towarzyszy ***paleniem***, **przewlekłą iritation** (źle dopasowana proteza), **niedoborem witaminy A**, **suchością**. Leczenie: **długotrwałe leczenie systemowe** (flukonazol 100-200 mg × 14-28 dni); profilaktyka — eliminacja czynników predysponujących. Stąd **D**. Pułapki — *różne formy kandydozy* (klasyfikacja morfologiczna): **(A) atroficzna** — bez nalotu, **rumieniowa** (Q203/2024). **(B) rzekomobłoniasta** — biały nalot **USUWALNY** szpatułką, podściółka rumieniowa krwawiąca; *thrush* u noworodków, immunosupresyjnych, HIV. **(C) rumieniowa przewlekła** — stomatopatia protetyczna (Q214/2024); rumień bez nalotu. **(E) cheilitis angularis** — kąty ust ”zajady„, mieszane *Candida + S. aureus*; tylko kąty, nie głębokie blaszki. Klucz dydaktyczny: **biała + nie-usuwalna = hiperplastyczna; biała + usuwalna = rzekomobłoniasta; rumieniowa bez nalotu = atroficzna/rumieniowa**.',
 'e_mju_zal_2024'),

('mju-zal-235', 'MJU-ZAL',
 'Bakteria zdolna do przeżycia zarówno w warunkach tlenowych jak i beztlenowych, należąca do Gram-ujemnych, której optymalnym podłożem hodowlanym jest agar czekoladowy, to:',
 '[
     {
       "id": "a",
       "text": "Haemophilus influenzae"
     },
     {
       "id": "b",
       "text": "Neisseria meningitidis"
     },
     {
       "id": "c",
       "text": "Moraxella catarrhalis"
     },
     {
       "id": "d",
       "text": "Veillonella parvula"
     },
     {
       "id": "e",
       "text": "Bordetella pertussis"
     }
   ]'::jsonb,
 'a',
 '***Haemophilus influenzae*** = **Gram-UJEMNA pałeczka**, ***fakultatywny anaerob*** (rośnie tlenowo i beztlenowo, ale lepiej z 5-10% CO2 — kapnofil). Podłoże: ***agar CZEKOLADOWY*** (Q106/2019) — agar z **lizowaną krwią**, dzięki czemu uwolnione są ***czynniki X (hemina)*** i ***V (NAD)*** niezbędne do wzrostu *Haemophilus* (klasyczna mnemotechnika: ***X = heme, V = vitamin B3***). Na agarze krwawym (nielizowany) *H. influenzae* nie rośnie samodzielnie — chyba że obok rośnie ***S. aureus*** uwalniający NAD → ***satellite phenomenon*** (zjawisko satelityzmu, klasyczna diagnostyka). Stąd **A**. Pułapki — *inne wymagania tlenowe/podłoża*: **(B) N. meningitidis** — ***BEZWZGLĘDNY TLENOWIEC*** (kapnofil), też rośnie na agarze czekoladowym, ale NIE jest fakultatywnym anaerobem. Niuans: oba klasycznie rosną na czekoladzie, ale tylko *Haemophilus* fakultatywny. **(C) Moraxella catarrhalis** (= *Branhamella*) — **bezwzględny tlenowiec** (Q231/2024). **(D) V. parvula** — Gram(-) ziarniak ***BEZWZGLĘDNY BEZTLENOWIEC***; rośnie na podłożach beztlenowych, nie czekoladowy. **(E) B. pertussis** — wymaga specjalnego podłoża **Bordet-Gengou** (z agaru ziemniaczanego + glicerolu + krwi), nie czekoladowego. Klucz: ***Haemophilus = X + V = fakultatywny = czekolada***.',
 'e_mju_zal_2024'),

('mju-zal-236', 'MJU-ZAL',
 'Podłożem hodowlanym z wyboru dla Porphyromonas gingivalis jest:',
 '[
     {
       "id": "a",
       "text": "agar Sabouraud (selektywny dla grzybów, niskie pH 5,6)"
     },
     {
       "id": "b",
       "text": "agar MacConkey (selektywny dla Gram(-) Enterobacteriaceae)"
     },
     {
       "id": "c",
       "text": "agar Schaedlera z witaminą K i heminą (bogate, beztlenowe)"
     },
     {
       "id": "d",
       "text": "agar Löwensteina-Jensena (z zielenią malachitową dla prątków)"
     },
     {
       "id": "e",
       "text": "agar Thayer-Martin (selektywny dla Neisseria gonorrhoeae)"
     }
   ]'::jsonb,
 'c',
 '***Porphyromonas gingivalis*** ma **3 wymagania hodowlane**: **(1) BEZWZGLĘDNIE BEZTLENOWE** warunki (anaerostat, GasPak, komora beztlenowa); **(2) BOGATE PODŁOŻE** z dodatkami: **HEMINĄ** (Fe³⁺ porfirynowe — *P. gingivalis* nie syntetyzuje hemu, musi go uzyskać z zewnątrz; stąd nazwa **Porphyromonas** od *„porphyrin„* — Q119/2019, Q222/2024); **WITAMINĄ K** (menadion, niezbędna do syntezy chinonów oddechowych); **(3) DŁUGI CZAS INKUBACJI** (5-10 dni). Klasyczne podłoże spełniające: ***agar Schaedlera z heminą i witaminą K1*** — *„złoty standard”* dla bezwzględnych beztlenowców jamy ustnej (też *Prevotella*, *Fusobacterium*, *Treponema socranskii*). Charakterystyczne **CZARNE KOLONIE** po 5-7 dniach (gromadzenie hem-Fe w błonie zewnętrznej). Stąd **C**. Pułapki — *podłoża dla innych bakterii*: **(A) Sabouraud** — dla *Candida* (Q160/2025, Q44/2023). **(B) MacConkey** — dla Gram(-) Enterobacteriaceae (z fioletem krystalicznym + solami żółci jako inhibitorami Gram+), różnicowanie laktozo-fermentujących (różowe) od nie- (bezbarwne). **(D) Löwenstein-Jensen** — dla *Mycobacterium* (Q46/2023). **(E) Thayer-Martin** — selektywny dla *Neisseria gonorrhoeae* z VCNT (wancomycin, kolistyna, nystatyna, trimetoprim). Klucz: ***P. gingivalis = beztlenowo + hemina + wit K + Schaedler***.',
 'e_mju_zal_2024'),

('mju-zal-237', 'MJU-ZAL',
 'Który z poniższych enzymów bakteryjnych NIE przyczynia się do osłabienia spójności tkanek gospodarza?',
 '[
     {
       "id": "a",
       "text": "kolagenaza (degradacja kolagenu — głównego składnika ECM)"
     },
     {
       "id": "b",
       "text": "hialuronidaza (rozkład kwasu hialuronowego — ”cement międzykomórkowy„)"
     },
     {
       "id": "c",
       "text": "chondroitynosulfataza (rozkład siarczanów chondroityny — chrząstki)"
     },
     {
       "id": "d",
       "text": "peptydaza (proteoliza białek tkanki łącznej)"
     },
     {
       "id": "e",
       "text": "peroksydaza (enzym OXR, np. mieloperoksydaza neutrofili)"
     }
   ]'::jsonb,
 'e',
 '**Peroksydaza** (*peroxidase*) = **NIE jest enzymem rozkładającym tkanki**! To **enzym oksydacyjno-redukcyjny** wykorzystywany przede wszystkim przez **NEUTROFILE i makrofagi** jako **broń przeciwdrobnoustrojowa**: ***mieloperoksydaza (MPO)*** + H2O2 + Cl⁻ → tworzy ***podchloryn (HOCl)*** = silny utleniacz zabijający bakterie wewnątrz fagosomu (**oxidative burst**). Bakterie same NIE wytwarzają peroksydazy do atakowania tkanek (chociaż mają katalazy do detoksykacji H2O2 z neutrofili — *S. aureus* katalaza+, paciorkowce katalaza−). **Peroksydaza w ślinie** (ślinowa LPO + laktoperoksydaza) ma funkcję **OBRONNĄ** śliny — utlenia tiocyjanian (SCN⁻) do hipotiocyjanianu (OSCN⁻) → antybakteryjnie hamuje *S. mutans*. Stąd **E = wyjątek = NIE osłabia tkanek**. Pozostałe (A-D) — **wszystkie ROZKŁADAJĄ tkanki** (typowe enzymy zjadliwości bakterii periodontologicznych): **(A) Kolagenaza** — *P. gingivalis* (kolagenaza Z, Mcp), *T. denticola* (dentilizyna), *AA* — degradacja kolagenu typu I (kość, więzadło przyzębne!) → utrata przyczepu. **(B) Hialuronidaza** — *„spreading factor„* — *S. pyogenes*, *S. aureus* (HAS), *Clostridium* — rozkład kwasu hialuronowego → ułatwia rozprzestrzenianie po tkankach. **(C) Chondroitynosulfataza** — siarczany chondroityny w macierzy chrząstki/tkanki łącznej → uszkodzenie. **(D) Peptydaza** — ogólnie proteazy (np. gingipainy *P. gingivalis*, Q119/2019). Klucz: ***peroksydaza = enzym obronny gospodarza, nie atakujący tkanki***.',
 'e_mju_zal_2024'),

('mju-zal-238', 'MJU-ZAL',
 'Oceń poniższe zdania: ”Bakterie rosnące na stałym podłożu (w biofilmie) mają bardziej zaawansowany metabolizm niż bakterie planktoniczne; bakterie w biofilmie są bardziej oporne na środki dezynfekcyjne.”',
 '[
     {
       "id": "a",
       "text": "obie tezy prawdziwe ZE związkiem przyczynowym"
     },
     {
       "id": "b",
       "text": "obie tezy prawdziwe BEZ związku przyczynowego"
     },
     {
       "id": "c",
       "text": "pierwsza prawda, druga fałszywa"
     },
     {
       "id": "d",
       "text": "pierwsza fałszywa, druga prawdziwa"
     },
     {
       "id": "e",
       "text": "obie tezy fałszywe"
     }
   ]'::jsonb,
 'a',
 '**Obie tezy prawdziwe + ZE związkiem przyczynowym**. **Mechanizm**: bakterie w **BIOFILMIE** (na stałym podłożu) różnią się drastycznie od **planktonicznych** (w roztworze) — to inny **fenotyp** ekspresji genowej. **(1) ZAAWANSOWANY METABOLIZM** — w biofilmie funkcjonuje *quorum sensing* (autoinduktory: AHL u Gram(-), AIP u Gram(+), AI-2 uniwersalny — Q103/2019, Q161/2025) → koordynacja ekspresji ~30% genów: produkcja **macierzy EPS** (polisacharydy, eDNA, białka, Q165/2025), enzymów degradujących, **persister cells** (dormant — przeżywają każdy antybiotyk!), gradienty metaboliczne (warstwa zewnętrzna aerobowa, wewnętrzna anaerobowa — koegzystencja tlenowców i beztlenowców), **division of labor** między subpopulacjami. **(2) OPORNOŚĆ NA DEZYNFEKTY** wynika **bezpośrednio** z punktu 1: **(a)** macierz EPS jako *fizyczna bariera dyfuzyjna* (środek nie dociera do głębokich warstw); **(b)** *persister cells* nie metabolizują → niewrażliwe na antybiotyki celujące w metabolizm (β-laktamy, aminoglikozydy); **(c)** *podwyższona ekspresja pomp efflux* (MexAB-OprM u *Pseudomonas*); **(d)** *horyzontalny transfer genów oporności* w biofilmie (HGT 1000× efektywniejszy niż w roztworze). Bakterie w biofilmie są **10-1000× OPORNIEJSZE** na antybiotyki i dezynfekty niż planktoniczne (oporność do antybiotyków na *Pseudomonas* w mukowiscydozie). Klucz: ***biofilm = inny fenotyp = oporność = problem kliniczny*** (CDC szacuje że **80% przewlekłych infekcji** to biofilmy: protezy, cewniki, mukowiscydoza, periodontitis, próchnica, otitis media chroniczne). Stąd **A**. Pułapki: pozostałe (B-E) odwrócone lub zerwane zależności.',
 'e_mju_zal_2024'),

('mju-zal-239', 'MJU-ZAL',
 'Oceń poniższe zdania: ”Actinomyces viscosus jest jednym z PIERWSZYCH drobnoustrojów kolonizujących powierzchnię zęba; ziarniaki są od niego UZALEŻNIONE, ponieważ potrzebują produktów metabolizmu A. viscosus do wzrostu.”',
 '[
     {
       "id": "a",
       "text": "obie tezy prawdziwe ZE związkiem przyczynowym"
     },
     {
       "id": "b",
       "text": "obie tezy prawdziwe BEZ związku przyczynowego"
     },
     {
       "id": "c",
       "text": "pierwsza prawda, druga fałszywa"
     },
     {
       "id": "d",
       "text": "pierwsza fałszywa, druga prawdziwa"
     },
     {
       "id": "e",
       "text": "obie tezy fałszywe"
     }
   ]'::jsonb,
 'e',
 '**OBIE TEZY FAŁSZYWE**. **Teza 1 (FAŁSZ)**: ***Actinomyces viscosus*** **NIE JEST pierwszym kolonizatorem** osłonki nabytej szkliwa. Pierwsi to **ZIARNIAKI Gram-DODATNIE i Gram-UJEMNE** (Q187/2025) — paciorkowce mitis-group (***S. sanguinis***, ***S. mitis***, ***S. oralis***, ***S. gordonii***) + Gram(-) *Neisseria*, *Veillonella*. *Actinomyces viscosus* przychodzi **PÓŹNIEJ (24-48h)** jako ***wczesny kolonizator drugiej fali*** — buduje korn-cob structures z paciorkowcami (Q162/2025). **Teza 2 (FAŁSZ)**: ***RELACJA JEST ODWROTNA*** — to *Actinomyces* **koagreguje Z paciorkowcami** i wykorzystuje **odsłonięte galaktozylowe receptory** po neuraminidazie paciorkowców mitis (Q174/2025) — czyli *Actinomyces* potrzebuje paciorkowców, nie odwrotnie! Ziarniaki nie są od *A. viscosus* uzależnione metabolicznie — mają własną fermentację cukrów. Stąd **E**. Pułapki — wszystkie inne kombinacje (A-D) zakładają jakąś prawdę, której tu nie ma. Klucz dydaktyczny — **sukcesja biofilmu** (Q187/2025): **(1) pionerzy** (0-24h): ziarniaki Gram(+) i (-) — paciorkowce mitis + Neisseria + Veillonella; **(2) wczesni kolonizatorzy** (24-72h): *Actinomyces*, *Corynebacterium*, *Capnocytophaga*; **(3) bridge** (72h-1 tydz.): *Fusobacterium nucleatum*; **(4) późni** (>1 tydz., kieszonka): czerwony kompleks *P. gingivalis*, *T. denticola*, *T. forsythia* (Q163/2025). **Flaga źródłowa**: oryginał używał oznaczeń E/F/G/H/I (klucz G), przekonwertowane na standardowe ABCDE z kluczem E.',
 'e_mju_zal_2024'),

('mju-zal-240', 'MJU-ZAL',
 'W autoklawie parowym NIE można sterylizować:',
 '[
     {
       "id": "a",
       "text": "płynów infuzyjnych i wody do iniekcji (cykl płynów, 121°C)"
     },
     {
       "id": "b",
       "text": "wielorazowych narzędzi z polietylenu (PE topi się przy 121°C)"
     },
     {
       "id": "c",
       "text": "instrumentów ostrych chirurgicznych (skalpele, kleszczyki)"
     },
     {
       "id": "d",
       "text": "szklanych naczyń laboratoryjnych (probówki, kolby Erlenmeyera)"
     },
     {
       "id": "e",
       "text": "metalowych narzędzi chirurgicznych ze stali nierdzewnej"
     }
   ]'::jsonb,
 'b',
 '**Polietylen (PE)** = termoplast o **temperaturze topnienia 105-130°C** (LDPE) lub 130-135°C (HDPE) — **TOPI SIĘ w autoklawie!** Autoklaw używa 121°C × 15 min lub 134°C × 3-18 min — w obu cyklach PE **deformuje się i topi**. Dla wyrobów z PE/polipropylenu/PCV używa się ***niskotemperaturowych metod***: **(1) Tlenek etylenu (EtO)** — alkilacja (Q158/2025); **(2) Plazma niskotemperaturowa (Sterrad)** — H2O2 + RF; **(3) Promieniowanie gamma** (zwykle przemysłowe, dla zapakowanych jednorazówek). Stąd **B**. Pozostałe (A, C, D, E) — **WSZYSTKIE można sterylizować w autoklawie**: **(A) Płyny infuzyjne** — **cykl płynów** w autoklawie (121°C × 30-60 min, wolniejsze schładzanie aby uniknąć eksplozji butelki przez nagłe wrzenie). **(C) Narzędzia ostre** — można, ale ***tępią ostrza*** (ekspozycja na parę pod ciśnieniem); preferowana **suchego ciepła sterylizacja** dla skalpeli i wierteł stomatologicznych (160°C × 60 min lub 180°C × 30 min). **(D) Szkło** — klasyczne, autoklawowanie probówek/kolb (121°C × 20 min). **(E) Metale stali nierdzewnej** — autoklawowanie najpopularniejsze; mogą **korodować przy długotrwałym używaniu** (sole z wody/destylowana woda preferowana). **Flaga źródłowa**: oryginalny PDF zawiera odpowiedź C ”majtów xd„ jako żart autora — podmieniono na sensowną ”instrumentów ostrych chirurgicznych” (wciąż jako poprawny wybór 1 z 4 wariantów *„można sterylizować w autoklawie„*). Klucz: PE = topi się = NIE autoklaw.',
 'e_mju_zal_2024'),

('mju-zal-241', 'MJU-ZAL',
 'Najczęściej izolowanym paciorkowcem z głębokiej kieszonki poddziąsłowej w przewlekłym periodontitis jest:',
 '[
     {
       "id": "a",
       "text": "Streptococcus anginosus (grupa anginosus)"
     },
     {
       "id": "b",
       "text": "Streptococcus mitis (grupa mitis, naddziąsłowy)"
     },
     {
       "id": "c",
       "text": "Streptococcus salivarius (grupa salivarius, grzbiet języka)"
     },
     {
       "id": "d",
       "text": "Streptococcus gordonii (grupa mitis, pionier osłonki)"
     },
     {
       "id": "e",
       "text": "Streptococcus sanguinis (grupa mitis, pionier zdrowej płytki)"
     }
   ]'::jsonb,
 'a',
 '***Streptococcus anginosus*** (grupa anginosus, dawniej *„S. milleri group„* — obejmuje *S. anginosus*, *S. intermedius*, *S. constellatus*) jest **najczęściej izolowanym paciorkowcem z PODDZIĄSŁOWEJ płytki** w głębokich kieszonkach periodontalnych. **Cechy grupy anginosus**: mikroaerofilne, kapnofilne (preferują 5-10% CO2 + niskie O2), β-hemoliza najczęściej, tworzą małe (<0,5 mm) ”micro” kolonie (stąd ”milleri„). Klinicznie ważne: **kategoria abscess-formers** — *S. anginosus group* jest klasycznym patogenem **ropni** (mózgu, wątroby, śródpiersia, jamy brzusznej) + zakażeń poliminobakteryjnych z beztlenowcami; w periodontologii dominują w **głębokich kieszonkach (>5 mm)**, towarzysząc czerwonemu kompleksowi. **Flaga walidatorska**: To **dyskusyjne** — klasycznie głęboka kieszonka dominują **beztlenowcami Gram(-)** (kompleks czerwony Q163/2025), a nie paciorkowcami. Niemniej z **paciorkowców** najczęściej tam izolowany jest *S. anginosus* (pytanie *„jakim paciorkowcem”* — nie jakim mikroorganizmem ogólnie). Pozostałe to **paciorkowce NADDZIĄSŁOWE/ślinowe** (nie kieszonki): **(B) S. mitis** — naddziąsłowa płytka, pionier osłonki nabytej (Q153/2025). **(C) S. salivarius** — grzbiet języka, ślina (Q123/2019, Q164/2025). **(D) S. gordonii** — naddziąsłowy, koagreguje z *Actinomyces* (Q174/2025 mechanizm). **(E) S. sanguinis** — naddziąsłowy pionier zdrowej płytki, antagonista *S. mutans*. Klucz: ***anginosus = ”abscess-former„ = głębokie infekcje, w tym poddziąsłowe***.',
 'e_mju_zal_2024'),

('mju-zal-242', 'MJU-ZAL',
 'Za próchnicę cementu korzeniowego w największym stopniu odpowiadają bakterie z rodzaju:',
 '[
     {
       "id": "a",
       "text": "Streptococcus (zwłaszcza S. mutans)"
     },
     {
       "id": "b",
       "text": "Lactobacillus (acidophilus, casei)"
     },
     {
       "id": "c",
       "text": "Actinomyces (naeslundii, viscosus, israelii)"
     },
     {
       "id": "d",
       "text": "Veillonella (parvula, atypica)"
     },
     {
       "id": "e",
       "text": "Capnocytophaga (gingivalis, ochracea)"
     }
   ]'::jsonb,
 'c',
 '***Actinomyces*** = **dominujący rodzaj w próchnicy cementu korzeniowego** (*root caries*) — zwłaszcza ***A. naeslundii*** + ***A. viscosus*** + ***Rothia dentocariosa*** (Q116/2019, Q190/2025). **Mechanizm**: cement korzenia ma ***NIŻSZY próg demineralizacji*** (krytyczne pH ~6,2-6,7 vs 5,5 dla szkliwa) → łatwiej rozpuszcza się w słabszych kwasach; *Actinomyces* fermentuje cukry do kwasu mlekowego i octowego — wystarczające dla cementu. Dodatkowo: cement to ***chropowata*** powierzchnia (Q40/2025-Q190 — włókna Sharpey''a, kanaliki resorpcyjne) → ułatwiona adhezja *Actinomyces* (jego nitkowate fimbrie). Próchnica korzenia = ***choroba seniorów*** po recesji dziąseł (zazwyczaj >60 r.ż.); klasycznie obejmuje **całą obwódkę** odsłoniętego korzenia (vs próchnica szkliwa zaczynająca się w bruzdach/przestrzeniach stycznych). Stąd **C**. Pułapki — *inne rodzaje w próchnicy*: **(A) Streptococcus mutans** — KLASYCZNIE w **próchnicy SZKLIWA** (pionier demineralizacji, Q10/2023); w cemencie ROLA POMOCNICZA. **(B) Lactobacillus** — w **głębokiej próchnicy zębiny** (kwasooporny do pH 3,5-4, Q110/2019); też w cemencie towarzyszący *Actinomyces*. **(D) Veillonella** — *anty-kariogenne* (rozkład lactate, Q228/2024). **(E) Capnocytophaga** — periodontopatogen (Q195/2025), NIE próchnica. Klucz mnemoniczny: **próchnica szkliwa = ***mutans*** + paciorkowce**; **próchnica zębiny = + ***Lactobacillus***; **próchnica cementu/korzenia = ***Actinomyces*** + Rothia** (Q216/2024).',
 'e_mju_zal_2024'),

('mju-zal-243', 'MJU-ZAL',
 'Pierwszym mikroorganizmem osiadającym na powierzchni nowej protezy ruchomej (akryl) jest:',
 '[
     {
       "id": "a",
       "text": "Streptococcus mutans (kariogenny ziarniak)"
     },
     {
       "id": "b",
       "text": "Streptococcus sanguinis (pionier zdrowej płytki, mitis-group)"
     },
     {
       "id": "c",
       "text": "Candida albicans (pierwotny patogen stomatopatii protetycznej)"
     },
     {
       "id": "d",
       "text": "Lactobacillus casei (kwasooporna pałeczka)"
     },
     {
       "id": "e",
       "text": "Actinomyces viscosus (Gram+ pałeczka nitkowata)"
     }
   ]'::jsonb,
 'b',
 '***Streptococcus sanguinis*** (dawniej *S. sanguis*) = **pierwotny kolonizator akrylowej powierzchni protezy** — analogicznie do osłonki nabytej szkliwa (Q187/2025, Q11/2023). Sekwencja kolonizacji protezy: **(1) Osłonka nabyta na akrylu** — białka śliny adsorbują na akrylu w ciągu **minut po założeniu protezy** (głównie mucyny, statheryny, PRP-1 — Q205/2024). **(2) Pierwsi kolonizatorzy** (24h) — ziarniaki paciorkowców mitis-group: ***S. sanguinis***, ***S. oralis***, ***S. mitis*** + *Neisseria*, *Veillonella*. **(3) Wczesni kolonizatorzy** (24-72h) — *Actinomyces*, *Corynebacterium*. **(4) Późni** + ***Candida albicans*** (po ~5-7 dniach z niewłaściwą higieną) — początek **stomatopatii protetycznej** (Q214/2024). Stąd **B**. Pułapki — *bakterie późniejszych etapów lub innych nisz*: **(A) S. mutans** — kariogenny, **nie pionier zdrowej płytki/protezy** (rośnie w już dojrzałym biofilmie z bruzdami szkliwa). **(C) Candida albicans** — pojawia się LATER w sekwencji, jest patogenem stomatopatii ale nie pierwotnym kolonizatorem — najpierw musi być osłonka bakteryjna. **(D) Lactobacillus** — głęboka próchnica zębiny (Q216/2024). **(E) A. viscosus** — wczesny kolonizator (24-72h), nie pierwotny (Q239/2024). Klucz dydaktyczny: **sukcesja na protezie ≈ sukcesja na szkliwie** (akryl naśladuje powierzchnię szkliwa w mechanizmie adsorpcji osłonki nabytej), z **różnicą** że akryl jest bardziej porowaty + chropowaty mikroskopowo → **biofilm gęstszy + bardziej oporny na czyszczenie** → łatwiejsza kolonizacja *Candida* po pionierach.',
 'e_mju_zal_2024'),

('mju-zal-244', 'MJU-ZAL',
 'Promienica (actinomycosis) jest wywoływana przez:',
 '[
     {
       "id": "a",
       "text": "Actinomyces israelii (klasyczna ”lumpy jaw„; szczęka, dolna)"
     },
     {
       "id": "b",
       "text": "Nocardia asteroides (częściowo kwasoodporna, immunosupresja)"
     },
     {
       "id": "c",
       "text": "Mycobacterium tuberculosis (gruźlica klasyczna)"
     },
     {
       "id": "d",
       "text": "Streptomyces somaliensis (madurakon, mycetoma)"
     },
     {
       "id": "e",
       "text": "Corynebacterium diphtheriae (błonica)"
     }
   ]'::jsonb,
 'a',
 'Powtórka z 2019 (Q122) i 2025 (Q200) — ***Actinomyces israelii*** = **klasyczny patogen PROMIENICY** (*actinomycosis*) — przewlekła, granulomatozno-ropna choroba zakaźna z powolnym progresem przez tygodnie-miesiące. **Forma szyjno-twarzowa (50-70% przypadków)**: ***”lumpy jaw„*** = twardy, niebolesny obrzęk policzka/szczęki/dna jamy ustnej, **przetoki skórne z wydzielaniem ropy** zawierającej patognomoniczne ***ziarna siarkowe*** (*sulfur granules*) — żółtawe agregaty Actinomyces wielkości 0,1-1 mm widoczne gołym okiem. Czynniki ryzyka: ekstrakcja zęba, uraz jamy ustnej, zła higiena, obniżona odporność. Diagnostyka: hodowla **5-7 dni beztlenowo na agarze Schaedlera** (Q200/2025) — kolonie ***”molar tooth”*** kremowobiałe + obraz mikroskopowy ziaren siarkowych + Gram+ pałeczki nitkowate ”branching„ (rozgałęziające się). **Leczenie**: ***penicylina G iv. w dużych dawkach (10-20 mln j./d × 4-6 tyg.), potem amoksycylina p.o. × 6-12 miesięcy*** — *Actinomyces* jest **bardzo wrażliwy** na β-laktamy. Stąd **A**. Pułapki — *podobne morfologicznie/klinicznie patogeny* (kategoria nitkowatych Gram+ chorobotwórczych): **(B) Nocardia asteroides** — Gram+ pałeczka nitkowata, ale ***częściowo KWASOODPORNA*** (modified ZN+), **TLENOWA** (Actinomyces beztlenowy!), wywołuje **nocardiosis** (płuc, mózg, skóra) u **immunosupresyjnych** — *„false TB”*. **(C) M. tuberculosis** — gruźlica, kwasoodporny prątek. **(D) Streptomyces somaliensis** — *madurakon* (madura foot), nitkowate Gram+ ”actinomycetales„, ale aktywne w glebie + mycetoma w krajach tropikalnych. **(E) C. diphtheriae** — błonica, NIE promienica, choć obie ”coryne-form Gram+ pałeczki”. Klucz: ***actinomycosis = A. israelii + szczęka + ziarna siarkowe + ”molar tooth„ + penicylina × miesiące***.',
 'e_mju_zal_2024'),

('mju-zal-245', 'MJU-ZAL',
 'Wskaż zdanie FAŁSZYWE dotyczące bakterii:',
 '[
     {
       "id": "a",
       "text": "rozmnażają się przez podział binarny (binary fission, zwykle co 20 min - 24h)"
     },
     {
       "id": "b",
       "text": "niektóre posiadają plazmidy z genami oporności na antybiotyki"
     },
     {
       "id": "c",
       "text": "niektóre wytwarzają otoczki polisacharydowe lub polipeptydowe"
     },
     {
       "id": "d",
       "text": "rozmnażają się przez sporulację (tworzenie przetrwalników)"
     },
     {
       "id": "e",
       "text": "większość ma peptydoglikan w ścianie komórkowej (z wyjątkiem Mycoplasma)"
     }
   ]'::jsonb,
 'd',
 '**Sporulacja u bakterii to PROCES OBRONNY**, **NIE rozmnażanie!** Stąd **D = FAŁSZ**. **Sporulacja** = tworzenie ***ENDOSPORY*** (przetrwalnika wewnętrznego, *endospore*) — wyspecjalizowanej **formy spoczynkowej** odpornej na ciepło, wysuszenie, dezynfekty, promieniowanie, ekstremalne pH. **Mechanizm**: w warunkach niedoboru składników odżywczych (głód) → komórka wegetatywna ulega asymetrycznemu podziałowi → **mniejsza komórka córka (forespore)** jest **otaczana** przez drugą komórkę → wytwarzanie **wielowarstwowej otoczki** (cortex, coat, exosporium) + **dipikolinian wapnia (DPA)** w cytoplazmie + obniżenie wody do <30% → metabolicznie **NIEAKTYWNY przetrwalnik** może przeżyć dziesiątki/setki lat (klasyczne odkrycie: 250-milionletni *Bacillus permians* w soli — żywy!). **Z JEDNEJ komórki powstaje JEDEN przetrwalnik** = NIE rozmnażanie! W odpowiednich warunkach przetrwalnik → **kiełkowanie** (germination) → wraca do formy wegetatywnej. **Sporujące bakterie**: tylko 2 rodzaje Gram+ — ***Bacillus*** (tlenowiec: *B. anthracis* wąglik, *B. cereus*, *B. subtilis*, *B. atrophaeus*; *Geobacillus stearothermophilus*) i ***Clostridium*** (beztlenowiec: *C. tetani* tężec, *C. botulinum* botulizm, *C. perfringens* zgorzel, *C. difficile* C. diff colitis) — Q39/2025-Q189, Q146/2019. Pozostałe (A-C, E) — **prawdziwe**: **(A) podział binarny** — klasyczny mechanizm rozmnażania bakterii (jedna → dwie), czas generacji od 20 min (*E. coli* w optymalnych warunkach) do 24h (*Mycobacterium tuberculosis*). **(B) plazmidy R** — geny oporności (Q204/2024). **(C) otoczki** — polisacharydowe (większość) lub polipeptydowe (*B. anthracis* — Q225/2024). **(E) peptydoglikan** — uniwersalny składnik ściany bakterii, **wyjątek** to ***Mycoplasma*** (brak ściany od narodzin gatunku, Q186/2025). Klucz: ***rozmnażanie = podział binarny; sporulacja = obrona, nie reprodukcja***. **Flaga źródłowa**: PDF zawiera dopisek autora ”jakoś tak„ — pomijam, klucz jednoznaczny.',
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

-- KONIEC BATCHA: e_mju_zal_2024 (B -- pytania 25-49 ze zrodla (bez Q33, Q37, Q46)) - 22 pytan
