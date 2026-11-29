-- ============================================
-- MIKROBIOLOGIA JAMY USTNEJ: Ćwiczenie 4
-- MJU Quiz — SUM Zabrze · wejściówki 2025
-- Autor: konwersja z quizu HTML, 2026-04-08
-- ============================================

-- Upewnij się, że topic istnieje:
INSERT INTO topics (id, subject_id, name, display_order, question_count)
VALUES ('MJU-C04', 'stoma-mikrobio-ju', 'Ćwiczenie 4 — Flora JU, kolonizacja, patogeny', 4, 42)
ON CONFLICT (id) DO UPDATE SET question_count = 42, name = EXCLUDED.name;

-- Pytania:
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty) VALUES

('mju-c04-001', 'MJU-C04',
 'Jakie barwniki są wytwarzane przez Porphyromonas i Prevotella?',
 '[{"id":"a","text":"Melanina i hemodyna"},{"id":"b","text":"Protoporfiryna i protohem"},{"id":"c","text":"Hematyna i bilirubina"},{"id":"d","text":"Karoteny i porfiny"},{"id":"e","text":"Hemozyna i protoporfirynogen"}]',
 'b',
 'Czarnopigmentowe beztlenowce (**Porphyromonas**, **Prevotella**) produkują **protoporfirynę i protohem** z heminy uwalniającej się z hemoglobiny gospodarza — stąd ich charakterystyczny czarny pigment na pożywkach z krwią. Melanina to pigment ludzki, nie bakteryjny. Bilirubina to produkt rozpadu hemu w wątrobie, nie bakterii.',
 'srednie'),

('mju-c04-002', 'MJU-C04',
 'Wymień dwa czynniki, które decydują o wzroście drobnoustrojów w jamie ustnej.',
 '[{"id":"a","text":"Temperatura i wilgotność"},{"id":"b","text":"Ciśnienie osmotyczne i stężenie soli"},{"id":"c","text":"Potencjał oksydoredukcyjny i pH"},{"id":"d","text":"Dostępność tlenu i CO₂"},{"id":"e","text":"Stężenie lizozymu i laktoferyny"}]',
 'c',
 '**Potencjał oksydoredukcyjny (Eh)** decyduje, czy rosną tlenowce czy beztlenowce — w kieszonkach dziąsłowych Eh jest niski → beztlenowce. **pH** determinuje, które gatunki mogą przeżyć — np. próchnicotwórcze *S. mutans* toleruje kwaśne środowisko. Temperatura JU jest względnie stała (~37°C), więc nie stanowi czynnika selekcyjnego.',
 'srednie'),

('mju-c04-003', 'MJU-C04',
 'Prawda czy fałsz: Na błonie śluzowej policzka najliczniej występują bakterie Fusobacterium i Corynebacterium.',
 '[{"id":"a","text":"PRAWDA — to główne gatunki błony śluzowej policzka"},{"id":"b","text":"FAŁSZ — dominuje Streptococcus mitis"},{"id":"c","text":"PRAWDA — Fusobacterium jest najbardziej liczne na policzku"},{"id":"d","text":"FAŁSZ — dominuje Veillonella i Neisseria"},{"id":"e","text":"FAŁSZ — dominuje Actinomyces naeslundii"}]',
 'b',
 'Na błonie śluzowej policzka i języku dominuje **Streptococcus mitis**. *Fusobacterium* kolonizuje szczeliny dziąsłowe (niskie Eh), a nie błonę śluzową policzka. *Corynebacterium* to głównie flora skóry. Veillonella stanowi 16% flory języka, ale nie dominuje na policzku.',
 'srednie'),

('mju-c04-004', 'MJU-C04',
 'Jakie drobnoustroje jamy ustnej nie posiadają ściany komórkowej?',
 '[{"id":"a","text":"Fusobacterium"},{"id":"b","text":"Treponema"},{"id":"c","text":"Mycoplasma"},{"id":"d","text":"Veillonella"},{"id":"e","text":"Chlamydia"}]',
 'c',
 '**Mycoplasma** to jedyne drobnoustroje JU bez ściany komórkowej — dlatego są naturalnie oporne na β-laktamy (penicyliny, cefalosporyny), które atakują syntezę ściany. *Treponema* ma ścianę (choć atypową, otoczoną błoną zewnętrzną). *Chlamydia* ma ścianę bez peptydoglikanu, ale nie jest typowym patogenem JU.',
 'latwe'),

('mju-c04-005', 'MJU-C04',
 'Jakie bakterie najliczniej występują na języku i błonie śluzowej policzka?',
 '[{"id":"a","text":"Streptococcus mutans"},{"id":"b","text":"Haemophilus parainfluenzae"},{"id":"c","text":"Streptococcus mitis"},{"id":"d","text":"Fusobacterium nucleatum"},{"id":"e","text":"Streptococcus salivarius"}]',
 'c',
 '**Streptococcus mitis** jest dominującym gatunkiem pionierskim błony śluzowej — ma zdolność adhezji do nabłonka policzka i grzbietu języka. *S. mutans* kolonizuje twarde powierzchnie zębów (potrzebuje pellicle). *S. salivarius* to pionier, ale dominuje w ślinie, nie na błonie śluzowej policzka.',
 'srednie'),

('mju-c04-006', 'MJU-C04',
 'Gdzie w jamie ustnej najliczniej występują bakterie Haemophilus?',
 '[{"id":"a","text":"W kieszonkach dziąsłowych"},{"id":"b","text":"Na języku"},{"id":"c","text":"Na błonie śluzowej policzka"},{"id":"d","text":"Na powierzchni zębów"},{"id":"e","text":"W ślinie z przewodu Stensena"}]',
 'b',
 '**Haemophilus** — szczególnie **H. parainfluenzae** — kolonizuje powierzchnię grzbietu języka. Jego hodowla wymaga heminy (czynnik X) i NAD (czynnik V). Kieszonki dziąsłowe to nisza dla beztlenowców, a Haemophilus jest fakultatywnym beztlenowcem preferującym powierzchnie tlenowe.',
 'srednie'),

('mju-c04-007', 'MJU-C04',
 'Jaką metodą mikroskopową wykrywa się krętki w jamie ustnej?',
 '[{"id":"a","text":"Barwienie metodą Grama"},{"id":"b","text":"Mikroskopia w ciemnym polu widzenia"},{"id":"c","text":"Mikroskopia fluorescencyjna z auramiką-rodaminą"},{"id":"d","text":"Barwienie srebrem (Warthin-Starry)"},{"id":"e","text":"Barwienie metodą Ziehl-Neelsena"}]',
 'b',
 '**Mikroskopia w ciemnym polu widzenia** pozwala obserwować żywe, ruchliwe krętki (*Treponema* spp.) bez barwienia — ich ruch spiralny jest charakterystyczny. Barwienie Grama nie działa na krętki (za cienkie). Warthin-Starry stosuje się w histopatologii, nie w rutynowej diagnostyce JU. Ziehl-Neelsen to metoda na prątki (Mycobacterium).',
 'latwe'),

('mju-c04-008', 'MJU-C04',
 'Jaki drobnoustrój wywołuje zajady (angular cheilitis)?',
 '[{"id":"a","text":"Herpes simplex virus 1"},{"id":"b","text":"Streptococcus pyogenes"},{"id":"c","text":"Candida albicans"},{"id":"d","text":"Staphylococcus aureus"},{"id":"e","text":"Actinomyces israelii"}]',
 'c',
 '**Candida albicans** odpowiada za zajady (cheilosis angularis). Liczba tego grzyba rośnie też przy noszeniu protez ruchomych — klasyczna kandydoza protetyczna (stomatitis prothetica). HSV-1 powoduje opryszczkę wargową, nie zajady. *S. aureus* może być współpatogenem, ale główny sprawca to Candida.',
 'latwe'),

('mju-c04-009', 'MJU-C04',
 'Jaki wirus jest najczęściej izolowany z jamy ustnej?',
 '[{"id":"a","text":"Wirus Epsteina-Barr (EBV)"},{"id":"b","text":"Herpes simplex virus typu 1 (HSV-1)"},{"id":"c","text":"Cytomegalowirus (CMV)"},{"id":"d","text":"Varicella-zoster virus (VZV)"},{"id":"e","text":"Human papillomavirus (HPV)"}]',
 'b',
 '**HSV-1** jest najczęstszym wirusem JU. Forma utajona bytuje w **zwoju nerwu trójdzielnego** (zwój Gassera). Reaktywacja → opryszczka wargowa. EBV powoduje mononukleozę i leukoplakię włochatą, ale jest rzadziej izolowany niż HSV-1. HPV jest związany z brodawczakami i rakiem ustno-gardłowym, ale nie jest najczęstszy.',
 'latwe'),

('mju-c04-010', 'MJU-C04',
 'Wymień gatunki bakterii tlenowych z rodzaju Neisseria występujące w jamie ustnej.',
 '[{"id":"a","text":"N. gonorrhoeae, N. meningitidis, N. subflava"},{"id":"b","text":"N. subflava, N. sicca, N. mucosa"},{"id":"c","text":"N. flavescens, N. lactamica, N. elongata"},{"id":"d","text":"N. sicca, N. gonorrhoeae, N. mucosa"},{"id":"e","text":"N. subflava, N. meningitidis, N. sicca"}]',
 'b',
 'Tlenowe Neisseria JU to: **N. subflava, N. sicca, N. mucosa**. *N. gonorrhoeae* i *N. meningitidis* to patogeny ogólnoustrojowe, NIE flora JU — to kluczowy dystraktor na wejściówkach. *N. lactamica* to gatunek nosogardzieli u dzieci, nie typowy dla JU.',
 'srednie'),

('mju-c04-011', 'MJU-C04',
 'Jaka bakteria z rodzaju Neisseria wytwarza zielono-żółty pigment?',
 '[{"id":"a","text":"Neisseria sicca"},{"id":"b","text":"Neisseria mucosa"},{"id":"c","text":"Neisseria subflava"},{"id":"d","text":"Branhamella catarrhalis"},{"id":"e","text":"Neisseria flavescens"}]',
 'c',
 '**Neisseria subflava** (sub-flava = pod-żółta/żółtawa) wytwarza żółto-zielony pigment — to jej kluczowa cecha diagnostyczna. Jest też najczęstszą Neisseria w jamie ustnej. *N. flavescens* też brzmi jak „żółta", ale to gatunek nosogardzieli, nie JU — klasyczna pułapka egzaminacyjna.',
 'srednie'),

('mju-c04-012', 'MJU-C04',
 'Jakie wymagania tlenowe mają bakterie z rodzaju Fusobacterium?',
 '[{"id":"a","text":"Mikroaerofilne"},{"id":"b","text":"Bezwzględnie beztlenowe (obligatoryjne anaeroby)"},{"id":"c","text":"Względnie beztlenowe (fakultatywne anaeroby)"},{"id":"d","text":"Tlenowo-CO₂ zależne (kapnofile)"},{"id":"e","text":"Aerotolerancyjne beztlenowce"}]',
 'b',
 '**Fusobacterium** to **bezwzględne beztlenowce** — giną w kontakcie z tlenem. Stąd zasiedlają głębsze szczeliny dziąsłowe, gdzie Eh jest niski. Aerotolerancyjne beztlenowce (jak niektóre Clostridium) tolerują krótki kontakt z O₂ — Fusobacterium nie ma tej zdolności.',
 'latwe'),

('mju-c04-013', 'MJU-C04',
 'Wymień rodzaje Gram-ujemnych ziarniaków występujące w jamie ustnej.',
 '[{"id":"a","text":"Streptococcus, Veillonella, Neisseria"},{"id":"b","text":"Neisseria, Veillonella, Branhamella"},{"id":"c","text":"Staphylococcus, Neisseria, Peptostreptococcus"},{"id":"d","text":"Moraxella, Acinetobacter, Veillonella"},{"id":"e","text":"Neisseria, Veillonella, Peptostreptococcus"}]',
 'b',
 'Gram(-) ziarniaki JU: **Neisseria** (tlenowe), **Veillonella** (beztlenowe) i **Branhamella**. *Streptococcus* i *Peptostreptococcus* są Gram(+). *Moraxella* i *Acinetobacter* to Gram(-) pałeczki/ziarenkowce, ale nie należą do typowej flory JU.',
 'srednie'),

('mju-c04-014', 'MJU-C04',
 'Co to są gatunki pionierskie w jamie ustnej?',
 '[{"id":"a","text":"Gatunki najliczniej występujące u dorosłych"},{"id":"b","text":"Gatunki, które jako pierwsze zasiedlają jamę ustną (pierwsi kolonizatorzy)"},{"id":"c","text":"Gatunki wytwarzające biofilm wtórny"},{"id":"d","text":"Gatunki beztlenowe kolonizujące szczeliny dziąsłowe"},{"id":"e","text":"Gatunki dominujące w dojrzałej płytce nazębnej"}]',
 'b',
 '**Gatunki pionierskie** (pioneer species) = pierwsi kolonizatorzy. Na powierzchniach zębów: *S. oralis* + *Neisseria*. Na śluzówce: *S. salivarius*. Są to gatunki tlenowe/mikroaerofilne, bo środowisko jest początkowo tlenowe. Gatunki beztlenowe pojawiają się PÓŹNIEJ, gdy pionierzy obniżą Eh.',
 'latwe'),

('mju-c04-015', 'MJU-C04',
 'Który z paciorkowców należy do gatunków pionierskich jamy ustnej?',
 '[{"id":"a","text":"Streptococcus mutans"},{"id":"b","text":"Streptococcus pneumoniae"},{"id":"c","text":"Streptococcus salivarius"},{"id":"d","text":"Streptococcus pyogenes"},{"id":"e","text":"Streptococcus sanguinis"}]',
 'c',
 '**S. salivarius** to główny pionier błony śluzowej JU — pojawia się w jamie ustnej noworodka w ciągu pierwszych godzin życia. *S. mutans* pojawia się dopiero po wyrznięciu zębów (potrzebuje twardej powierzchni). *S. sanguinis* to też wczesny kolonizator zębów, ale nie jest klasyfikowany jako pionier w tym znaczeniu.',
 'srednie'),

('mju-c04-016', 'MJU-C04',
 'Wzrost których bakterii obserwuje się u kobiet w ciąży w trakcie II trymestru?',
 '[{"id":"a","text":"Porphyromonas gingivalis"},{"id":"b","text":"Prevotella intermedia"},{"id":"c","text":"Fusobacterium nucleatum"},{"id":"d","text":"Aggregatibacter actinomycetemcomitans"},{"id":"e","text":"Treponema denticola"}]',
 'b',
 '**Prevotella intermedia** potrafi wykorzystywać estrogeny i progesteron jako substraty odżywcze (zamiennik witaminy K/naftochinonu) — stąd jej gwałtowny wzrost w II trymestrze ciąży. Odpowiada za zapalenie dziąseł ciężarnych (gingivitis gravidarum). *P. gingivalis* nie ma tej zdolności metabolicznej.',
 'trudne'),

('mju-c04-017', 'MJU-C04',
 'Gdzie głównie w obrębie jamy ustnej występuje Porphyromonas gingivalis?',
 '[{"id":"a","text":"Błona śluzowa policzka i podniebienie"},{"id":"b","text":"Kieszonki dziąsłowe, migdałki, język"},{"id":"c","text":"Wyłącznie na powierzchniach zębów"},{"id":"d","text":"Ślinianki i kanały wyprowadzające"},{"id":"e","text":"Błona śluzowa podniebienia twardego"}]',
 'b',
 '*P. gingivalis* = główny periodontopaten. Bytuje w **kieszonkach dziąsłowych** (beztlenowe środowisko o niskim Eh), ale też na migdałkach i języku. Wydziela enzymy proteolityczne (gingipainy), otoczkę, kwas masłowy i amoniak. NIE kolonizuje powierzchni zębów bezpośrednio — potrzebuje pośredników w biofilmie (np. *F. nucleatum*).',
 'srednie'),

('mju-c04-018', 'MJU-C04',
 'Podczas wyrzynania zębów pojawiają się bakterie z rodzajów...',
 '[{"id":"a","text":"Porphyromonas i Treponema"},{"id":"b","text":"Fusobacterium i Actinomyces"},{"id":"c","text":"Streptococcus i Neisseria"},{"id":"d","text":"Haemophilus i Capnocytophaga"},{"id":"e","text":"Lactobacillus i Bifidobacterium"}]',
 'b',
 'Wyrzynanie zębów tworzy nowe nisze (kieszonki, szczeliny) z obniżonym Eh → warunki do kolonizacji przez **Fusobacterium** i **Actinomyces**. To sukcesja allogeniczna (zmiana środowiska wymusza zmianę flory). *Streptococcus* i *Neisseria* to pionierzy — są PRZED zębami, nie po wyrznięciu.',
 'srednie'),

('mju-c04-019', 'MJU-C04',
 'Które bakterie z rodzaju Fusobacterium kolonizują szczeliny dziąsłowe?',
 '[{"id":"a","text":"F. mortiferum, F. varium, F. necrophorum"},{"id":"b","text":"F. nucleatum, F. alocis, F. sulci"},{"id":"c","text":"F. gonidiaformans, F. russii, F. ulcerans"},{"id":"d","text":"F. periodonticum, F. naviforme, F. simiae"},{"id":"e","text":"F. nucleatum, F. necrophorum, F. mortiferum"}]',
 'b',
 'Fusobacterium w szczelinach dziąsłowych: **F. nucleatum** (najważniejszy — „pomost" w koagregacji biofilmu), **F. alocis** i **F. sulci**. *F. necrophorum* powoduje anginę Lemièrre''a (zakrzepowe zapalenie żyły szyjnej), nie jest typowym patogenem JU. *F. mortiferum* i *F. varium* to gatunki jelitowe.',
 'trudne'),

('mju-c04-020', 'MJU-C04',
 'Jak rozróżniamy gatunki Neisseria między sobą?',
 '[{"id":"a","text":"Na podstawie kształtu kolonii na agarze"},{"id":"b","text":"Na podstawie wytwarzania barwnika (pigmentu)"},{"id":"c","text":"Na podstawie zdolności do hemolizy"},{"id":"d","text":"Na podstawie fermentacji cukrów prostych"},{"id":"e","text":"Na podstawie reakcji oksydazowej"}]',
 'b',
 'Gatunki Neisseria JU różnimy przede wszystkim **wytwarzaniem barwnika**: *N. subflava* = żółto-zielony, inne = bezbarwne. Wszystkie Neisseria są oksydazo-dodatnie, więc reakcja oksydazowa ich nie odróżnia. Fermentacja cukrów odróżnia gatunki patogenne (gonorrhoeae vs meningitidis), ale w JU kluczowy jest pigment.',
 'srednie'),

('mju-c04-021', 'MJU-C04',
 'Które gatunki bakterii są przenoszone od matki do dziecka w trakcie pierwszych kontaktów?',
 '[{"id":"a","text":"Lactobacillus acidophilus i S. salivarius"},{"id":"b","text":"Streptococcus mutans i Streptococcus salivarius"},{"id":"c","text":"S. mutans i Porphyromonas gingivalis"},{"id":"d","text":"Candida albicans i S. mutans"},{"id":"e","text":"S. salivarius i Neisseria subflava"}]',
 'b',
 '**S. mutans** i **S. salivarius** są przekazywane drogą pionową (matka → dziecko) przez ślinę — to tzw. window of infectivity (okno zakażenia, 19-31 miesiąc życia). Wczesna kolonizacja *S. mutans* = wyższe ryzyko próchnicy. *P. gingivalis* pojawia się znacznie później (potrzebuje szczelin dziąsłowych).',
 'srednie'),

('mju-c04-022', 'MJU-C04',
 'Jakie drobnoustroje zwiększają swoją liczebność przy noszeniu protez ruchomych?',
 '[{"id":"a","text":"Streptococcus mutans"},{"id":"b","text":"Candida albicans"},{"id":"c","text":"Haemophilus parainfluenzae"},{"id":"d","text":"Fusobacterium nucleatum"},{"id":"e","text":"Lactobacillus rhamnosus"}]',
 'b',
 '**Candida albicans** — protezy tworzą środowisko o obniżonym pH i niedotlenione nisze pod płytą protezy, sprzyjające grzybom. Kliniczne następstwo: kandydoza protetyczna (stomatitis prothetica). *S. mutans* potrzebuje twardej powierzchni zęba, nie protezy akrylowej.',
 'latwe'),

('mju-c04-023', 'MJU-C04',
 'Który gatunek pałeczek hemofilnych (Haemophilus) występuje w jamie ustnej w największych ilościach?',
 '[{"id":"a","text":"Haemophilus influenzae"},{"id":"b","text":"Haemophilus parainfluenzae"},{"id":"c","text":"Haemophilus aphrophilus"},{"id":"d","text":"Haemophilus ducreyi"},{"id":"e","text":"Haemophilus paraphrophilus"}]',
 'b',
 '**H. parainfluenzae** dominuje wśród Haemophilus w JU. Wymaga heminy (czynnik X) i NAD (czynnik V) w podłożu hodowlanym — stąd rośnie na agarze czekoladowym. *H. influenzae* to patogen dróg oddechowych. *H. ducreyi* to patogen wrzodu miękkiego (chancroid) — STD, nie flora JU.',
 'srednie'),

('mju-c04-024', 'MJU-C04',
 'Jakich czynników wymaga podłoże do hodowli Haemophilus?',
 '[{"id":"a","text":"Witaminy K i heminy"},{"id":"b","text":"Heminy (czynnik X) i NAD (czynnik V)"},{"id":"c","text":"Krwi końskiej i CO₂"},{"id":"d","text":"Cholesterolu i kwasów tłuszczowych"},{"id":"e","text":"Heminy (czynnik X) i witaminy B12"}]',
 'b',
 '*Haemophilus* wymaga w hodowli: **czynnik X = hemina** (niezbędna do syntezy cytochromów łańcucha oddechowego) i **czynnik V = NAD** (kofaktor enzymatyczny). Stąd rosną na agarze czekoladowym — podgrzanie krwi do 80°C uwalnia oba czynniki z erytrocytów. Cholesterol i kwasy tłuszczowe to wymagania *Mycoplasma*, nie Haemophilus.',
 'srednie'),

('mju-c04-025', 'MJU-C04',
 'Jaka bakteria jest odpowiedzialna za młodzieńcze zapalenie przyzębia (aggressive periodontitis)?',
 '[{"id":"a","text":"Porphyromonas gingivalis"},{"id":"b","text":"Aggregatibacter actinomycetemcomitans"},{"id":"c","text":"Fusobacterium nucleatum"},{"id":"d","text":"Treponema denticola"},{"id":"e","text":"Tannerella forsythia"}]',
 'b',
 '**Aggregatibacter actinomycetemcomitans** (dawniej Actinobacillus) = kluczowy patogen młodzieńczego (agresywnego) zapalenia przyzębia. Produkuje leukotoksynę niszczącą neutrofile. *P. gingivalis* + *T. denticola* + *T. forsythia* = „czerwony kompleks" — odpowiedzialny za przewlekłe zapalenie przyzębia, nie agresywne.',
 'srednie'),

('mju-c04-026', 'MJU-C04',
 'Choroba dłoni, stóp i jamy ustnej (hand-foot-mouth disease) jest wywoływana przez...',
 '[{"id":"a","text":"Herpes simplex virus"},{"id":"b","text":"Wirusy Coxsackie"},{"id":"c","text":"Wirusy ECHO"},{"id":"d","text":"Paramyksowirusy"},{"id":"e","text":"Adenowirusy"}]',
 'b',
 '**Wirusy Coxsackie** (enterowirusy, głównie Coxsackie A16 i enterowirus 71) = choroba dłoni-stóp-ust (HFMD). Charakterystyczne pęcherzyki na dłoniach, stopach i błonie śluzowej JU. Nie mylić z opryszczką (HSV-1) ani z herpanginą (też Coxsackie, ale TYLKO w gardle). Adenowirusy wywołują zapalenie gardła, nie HFMD.',
 'latwe'),

('mju-c04-027', 'MJU-C04',
 'Czego nie posiadają bakterie z rodzaju Veillonella?',
 '[{"id":"a","text":"Ściany komórkowej i fimbrii"},{"id":"b","text":"Glukokinazy i fruktokinazy"},{"id":"c","text":"Katalazy i oksydazy"},{"id":"d","text":"Otoczki i rzęsek"},{"id":"e","text":"Fosfolipazy i proteazy"}]',
 'b',
 '*Veillonella* nie ma **glukokinazy ani fruktokinazy** — nie może fermentować glukozy ani fruktozy. Żyje z metabolitów innych bakterii (kwas mlekowy → propionowy, octowy, CO₂, H₂). Symbiont w biofilmie! Ma ścianę komórkową (Gram-ujemna), więc opcja A jest fałszywa.',
 'trudne'),

('mju-c04-028', 'MJU-C04',
 'Która bakteria wżera się w powierzchnię podłoża agarowego tworząc charakterystyczne wgłębienia?',
 '[{"id":"a","text":"Simonsiella muelleri"},{"id":"b","text":"Capnocytophaga ochracea"},{"id":"c","text":"Eikenella corrodens"},{"id":"d","text":"Fusobacterium nucleatum"},{"id":"e","text":"Actinomyces naeslundii"}]',
 'c',
 '**Eikenella corrodens** — nazwa mówi wszystko: *corrodens* = wżerający się. Wgłębia kolonię w agar (pitting). Gram(-), fakultatywny beztlenowiec, składnik flory JU i patogen ran po ukąszeniu/uderzeniu pięścią w zęby (clenched-fist injury). *Capnocytophaga* rośnie płasko, nie tworzy wgłębień.',
 'srednie'),

('mju-c04-029', 'MJU-C04',
 'Gdzie bytuje forma utajona wirusa HSV-1?',
 '[{"id":"a","text":"W śliniance przyusznej"},{"id":"b","text":"W zwoju nerwu trójdzielnego (zwój Gassera)"},{"id":"c","text":"W węzłach chłonnych szyjnych"},{"id":"d","text":"W nabłonku błony śluzowej policzka"},{"id":"e","text":"W zwoju rdzeniowym korzenia grzbietowego (DRG)"}]',
 'b',
 'HSV-1 po pierwotnej infekcji pozostaje uśpiony w **zwoju nerwu trójdzielnego** (Ganglion trigeminale Gasseri). Reaktywacja (stres, UV, immunosupresja) → opryszczka wargowa (herpes labialis). DRG (zwój korzenia grzbietowego) to lokalizacja latencji HSV-2 i VZV — nie HSV-1.',
 'latwe'),

('mju-c04-030', 'MJU-C04',
 'Jaki procent mikroflory grzbietu języka stanowi Veillonella?',
 '[{"id":"a","text":"5%"},{"id":"b","text":"16%"},{"id":"c","text":"25%"},{"id":"d","text":"8%"},{"id":"e","text":"12%"}]',
 'b',
 '*Veillonella* stanowi aż **16%** mikroflory grzbietu języka. To Gram(-) beztlenowe ziarniaki — jedyne takie w jamie ustnej. Kluczowy partner metaboliczny *S. mutans* — Veillonella metabolizuje kwas mlekowy produkowany przez paciorkowce, co teoretycznie może zmniejszać kariogenność biofilmu.',
 'trudne'),

('mju-c04-031', 'MJU-C04',
 'Podaj gatunki krętków (Treponema) bytujące w jamie ustnej.',
 '[{"id":"a","text":"T. pallidum, T. pertenue, T. carateum"},{"id":"b","text":"T. denticola, T. pallidum, T. oralis"},{"id":"c","text":"T. denticola, T. macrodentium, T. oralis, T. vincentii"},{"id":"d","text":"T. vincentii, T. spirochaetae, T. dentalis"},{"id":"e","text":"T. denticola, T. oralis, T. carateum, T. vincentii"}]',
 'c',
 'Krętki JU: **T. denticola, T. macrodentium, T. oralis, T. vincentii**. Wykrywamy je mikroskopią w ciemnym polu. *T. pallidum* to kiła (syphilis) — NIE flora JU. *T. pertenue* to frambezja tropikalna. *T. carateum* to pinta — też nie JU. To klasyczne dystraktory.',
 'trudne'),

('mju-c04-032', 'MJU-C04',
 'Do bakterii mających zdolność pełzania (gliding motility) zasiedlających jamę ustną należą...',
 '[{"id":"a","text":"Fusobacterium i Spirochaeta"},{"id":"b","text":"Simonsiella i Capnocytophaga"},{"id":"c","text":"Actinomyces i Treponema"},{"id":"d","text":"Campylobacter i Wolinella"},{"id":"e","text":"Cytophaga i Eikenella"}]',
 'b',
 '**Simonsiella** i **Capnocytophaga** poruszają się przez pełzanie (gliding) bez rzęsek — cecha wyróżniająca. *Treponema* ma ruch spiralny (endoflagella/filament osiowy), nie pełzający. *Campylobacter* ma ruch „korkociągowy" dzięki rzęskom.',
 'srednie'),

('mju-c04-033', 'MJU-C04',
 'Podaj gatunki niepigmentujące z rodzaju Prevotella.',
 '[{"id":"a","text":"P. intermedia, P. melaninogenica, P. denticola"},{"id":"b","text":"P. oris, P. oralis, P. bucalis"},{"id":"c","text":"P. bivia, P. disiens, P. bergensis"},{"id":"d","text":"P. corporis, P. loescheii, P. pallens"},{"id":"e","text":"P. oris, P. intermedia, P. bucalis"}]',
 'b',
 'Niepigmentujące Prevotella: **P. oris, P. oralis, P. bucalis**. Czarnopigmentowe: *P. intermedia, P. denticola, P. melaninogenica* — te produkują protoporfirynę/protohem. *P. bivia* i *P. disiens* to gatunki dróg rodnych, nie JU. Opcja E to pułapka — *P. intermedia* JEST pigmentująca.',
 'trudne'),

('mju-c04-034', 'MJU-C04',
 'Jaki rodzaj kwasu produkują bakterie z rodzaju Fusobacterium?',
 '[{"id":"a","text":"Kwas propionowy"},{"id":"b","text":"Kwas masłowy (butyric acid)"},{"id":"c","text":"Kwas mlekowy"},{"id":"d","text":"Kwas octowy"},{"id":"e","text":"Kwas bursztynowy"}]',
 'b',
 '*Fusobacterium* produkuje głównie **kwas masłowy** — to wysoce cytotoksyczna substancja hamująca proliferację fibroblastów i neutrofilów. Kwas mlekowy to produkt *S. mutans* i *Lactobacillus*. Kwas propionowy — *Propionibacterium*. Kwas bursztynowy — *Bacteroides*.',
 'srednie'),

('mju-c04-035', 'MJU-C04',
 'Do pierwszych kolonizatorów czystej powierzchni zębów należą...',
 '[{"id":"a","text":"Streptococcus mutans i Lactobacillus"},{"id":"b","text":"Streptococcus oralis i Neisseria spp."},{"id":"c","text":"Fusobacterium nucleatum i Actinomyces"},{"id":"d","text":"Porphyromonas gingivalis i Treponema"},{"id":"e","text":"Streptococcus sanguinis i Actinomyces naeslundii"}]',
 'b',
 'Czysta powierzchnia zęba → natychmiastowa adsorpcja glikoprotein śliny (pellicle) → pierwsi kolonizatorzy: **S. oralis** i **Neisseria**. Tlenowce przychodzą pierwsze! *S. mutans* dołącza później (potrzebuje sacharozy do syntezy glukanu). *F. nucleatum* i *Actinomyces* to kolonizatorzy pośredni.',
 'srednie'),

('mju-c04-036', 'MJU-C04',
 'Wymień 4 pierwsze etapy tworzenia zbiorowiska bakteryjnego (sukcesja w biofilmie).',
 '[{"id":"a","text":"Adhezja → Proliferacja → Dojrzewanie → Dyspersja"},{"id":"b","text":"Przekazywanie → Pozyskiwanie → Gatunki pionierskie → Sukcesja"},{"id":"c","text":"Pellicle → Adsorpcja → Koagregacja → Biofilm"},{"id":"d","text":"Kolonizacja → Koagregacja → Dojrzewanie → Detachment"},{"id":"e","text":"Transmisja → Adhezja → Proliferacja → Klimaks"}]',
 'b',
 '4 etapy sukcesji wg polskiego modelu MJU: **1) Przekazywanie** (ze środowiska/matki) → **2) Pozyskiwanie** (adhezja do pellicle/nabłonka) → **3) Gatunki pionierskie** (pierwsi kolonizatorzy) → **4) Sukcesja** (zmiany składu przez wtórnych kolonizatorów). Opcja A to model biofilmu inżynieryjnego, nie ekologicznego.',
 'trudne'),

('mju-c04-037', 'MJU-C04',
 'Jakie czynniki chemiczne stanowią barierę selekcyjną dla gatunków zasiedlających jamę ustną?',
 '[{"id":"a","text":"Temperatura, wilgotność, ciśnienie osmotyczne"},{"id":"b","text":"Stężenie antybiotyków, flora antagonistyczna, lizozym"},{"id":"c","text":"Ciśnienie tlenu, stężenie CO₂, temperatura"},{"id":"d","text":"Zapotrzebowanie na substancje pokarmowe, potencjał oksydoredukcyjny, pH, właściwości przeciwbakteryjne śliny"},{"id":"e","text":"pH, przepływ śliny, temperatura, stężenie fluorków"}]',
 'd',
 'Bariery chemiczne w JU: **zapotrzebowanie pokarmowe** (gatunki mają różne substraty), **Eh** (anaeroby vs tlenowce), **pH** (kwasoodporne vs wrażliwe), **ślina** (lizozym, IgA, laktoperoksydaza, histatyny). Temperatura i wilgotność to bariery fizyczne, nie chemiczne — kluczowa różnica.',
 'trudne'),

('mju-c04-038', 'MJU-C04',
 'Najczęściej spotykanym w jamie ustnej gatunkiem z rodzaju Neisseria jest...',
 '[{"id":"a","text":"Neisseria sicca"},{"id":"b","text":"Neisseria mucosa"},{"id":"c","text":"Neisseria subflava"},{"id":"d","text":"Branhamella catarrhalis"},{"id":"e","text":"Neisseria flavescens"}]',
 'c',
 '**Neisseria subflava** = najczęstsza Neisseria JU + jedyna produkująca żółto-zielony pigment + gatunek sacharolityczny. Trzy cechy w jednym gatunku. *Branhamella catarrhalis* to patogen dróg oddechowych (zapalenie ucha, zapalenie zatok), nie flora JU.',
 'latwe'),

('mju-c04-039', 'MJU-C04',
 'Wymień gatunki czarnopigmentowych Prevotella.',
 '[{"id":"a","text":"P. oris, P. oralis, P. bucalis"},{"id":"b","text":"P. intermedia, P. denticola, P. melaninogenica"},{"id":"c","text":"P. bivia, P. intermedia, P. loescheii"},{"id":"d","text":"P. melaninogenica, P. bergensis, P. disiens"},{"id":"e","text":"P. intermedia, P. oris, P. melaninogenica"}]',
 'b',
 'Czarnopigmentowe Prevotella: **P. intermedia** (wykorzystuje hormony ciążowe), **P. denticola** i **P. melaninogenica** (melanino = czarny pigment z heminy). *P. oris, P. oralis, P. bucalis* to gatunki NIEPIGMENTUJĄCE — klasyczna pułapka zamiany. Opcja E to pułapka: *P. oris* nie pigmentuje.',
 'srednie'),

('mju-c04-040', 'MJU-C04',
 'Wymień czynniki zjadliwości Porphyromonas gingivalis.',
 '[{"id":"a","text":"Leukotoksyna, kolagenaza, endotoksyna LPS"},{"id":"b","text":"Enzymy proteolityczne, otoczka, kwas masłowy, amoniak"},{"id":"c","text":"Hialuronidaza, fibrynolizynia, toksyna A"},{"id":"d","text":"Adhesyny, inwazyny, β-laktamaza"},{"id":"e","text":"Gingipainy, fimbrie, LPS, otoczka polisacharydowa"}]',
 'b',
 '*P. gingivalis* czynniki zjadliwości: **enzymy proteolityczne** (gingipainy R i K — trawią IgA, IgG, składowe dopełniacza), **otoczka** (hamuje fagocytozę), **kwas masłowy** (cytotoksyczny dla fibroblastów), **amoniak** (toksyczny, podnosi pH). Leukotoksyna to czynnik *Aggregatibacter*, nie Porphyromonas!',
 'trudne'),

('mju-c04-041', 'MJU-C04',
 'Z jakiego obszaru jamy ustnej najczęściej izolowane są gatunki z rodzaju Simonsiella?',
 '[{"id":"a","text":"Z kieszonek dziąsłowych"},{"id":"b","text":"Z powierzchni nabłonka błony śluzowej jamy ustnej"},{"id":"c","text":"Z powierzchni zębów (kamień nazębny)"},{"id":"d","text":"Ze śliny mieszanej"},{"id":"e","text":"Z migdałków podniebiennych"}]',
 'b',
 '*Simonsiella* specjalizuje się w kolonizacji **nabłonka błony śluzowej** — jest to jej ekologiczna nisza. Ma zdolność gliding motility (pełzanie po powierzchni nabłonka). Nie tworzy kolonii w kieszonkach dziąsłowych ani na zębach.',
 'srednie'),

('mju-c04-042', 'MJU-C04',
 'Zmiana mikroflory jamy ustnej wraz z wiekiem pacjentów związana jest głównie ze wzrostem których gatunków?',
 '[{"id":"a","text":"Streptococcus mutans, Lactobacillus, Actinomyces"},{"id":"b","text":"Treponema denticola, Fusobacterium, Prevotella"},{"id":"c","text":"Candida albicans, Klebsiella, E. coli, Pseudomonas aeruginosa, Staphylococcus aureus"},{"id":"d","text":"Veillonella, Neisseria, Haemophilus"},{"id":"e","text":"Enterococcus faecalis, Proteus mirabilis, Serratia marcescens"}]',
 'c',
 'Z wiekiem (starsi pacjenci, leki, choroby, protezy) pojawiają się gatunki typowo alochtoniczne: **Candida albicans** (protezy), **Klebsiella**, **E. coli**, **P. aeruginosa**, **S. aureus**. To zjawisko „medykalizacji" flory JU — leki (antybiotyki, immunosupresanty) i kserostomia sprzyjają dysbiozie.',
 'srednie'),

('mju-c04-043', 'MJU-C04',
 'Gram-ujemne beztlenowe ziarniaki w jamie ustnej zalicza się do rodzaju...',
 '[{"id":"a","text":"Neisseria"},{"id":"b","text":"Peptostreptococcus"},{"id":"c","text":"Veillonella"},{"id":"d","text":"Branhamella"},{"id":"e","text":"Megasphaera"}]',
 'c',
 '**Veillonella** = jedyne Gram(-) beztlenowe ziarniaki JU. *Neisseria* jest Gram(-), ale tlenowa. *Peptostreptococcus* jest Gram(+) beztlenowy. *Branhamella* jest Gram(-) tlenowa. *Megasphaera* to Gram(-) beztlenowe ziarniaki, ale jelitowe, nie JU — podstępny dystraktor.',
 'srednie')

ON CONFLICT (id) DO UPDATE SET
  topic_id = EXCLUDED.topic_id,
  text = EXCLUDED.text,
  options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation = EXCLUDED.explanation,
  difficulty = EXCLUDED.difficulty;

-- Zaktualizuj licznik:
UPDATE topics SET question_count = (
  SELECT COUNT(*) FROM questions WHERE topic_id = 'MJU-C04'
) WHERE id = 'MJU-C04';
