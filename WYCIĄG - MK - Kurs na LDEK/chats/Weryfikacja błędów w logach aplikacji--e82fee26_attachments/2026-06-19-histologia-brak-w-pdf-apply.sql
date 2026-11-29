-- =====================================================================
-- Histologia i embriologia — podmiana placeholderow 'Brak w PDF' + redakcja wyjasnien
-- Wygenerowano: 2026-06-19T20:12:51.517677Z
-- Zakres: 46 pytan (HIST-05-024 POMINIETE — poprawione recznie wczesniej)
-- Operacje: (1) podmiana distraktorow w miejsce placeholderow
--           (2) redakcja wyjasnien do standardu (usuniety backstage, artefakty)
-- KLUCZ (correct_option_id) NIE jest zmieniany w zadnym rekordzie.
-- Run without RLS. Rollback: histologia-brak-w-pdf-snapshot-rollback.sql
-- =====================================================================

BEGIN;

-- HIST-01-008 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Wykrywaniu obecności i lokalizacji antygenów w tkance"}, {"id": "b", "text": "Wykrywaniu DNA genowego"}, {"id": "c", "text": "Hybrydyzacji mRNA"}, {"id": "d", "text": "Detekcji aktywności enzymów"}, {"id": "e", "text": "Amplifikacji sekwencji kwasów nukleinowych metodą PCR"}]'::jsonb,
  explanation = $E$**Immunohistochemia (IHC)** służy do wykrywania **obecności i lokalizacji antygenów** (białek, glikoprotein) w skrawkach tkankowych przy użyciu **swoistych przeciwciał** sprzężonych z chromogenem (np. DAB dający brązowe zabarwienie) lub fluorochromem. Metoda **bezpośrednia** wykorzystuje przeciwciało pierwszorzędowe znakowane bezpośrednio, **pośrednia** dodaje znakowane przeciwciało drugorzędowe, co wzmacnia sygnał. Odróżnia ją to od technik wykrywających kwasy nukleinowe (hybrydyzacja *in situ*) czy aktywność enzymatyczną (histochemia enzymatyczna). *Klinicznie:* IHC jest podstawą diagnostyki nowotworów — markery różnicują typy guzów (np. **TTF-1** dla płuca i tarczycy, **ER/PR/HER2** w raku piersi, **S100** dla czerniaka).$E$
WHERE id = 'HIST-01-008';

-- HIST-02-009 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "głuchoty"}, {"id": "b", "text": "zaćmy"}, {"id": "c", "text": "wady serca"}, {"id": "d", "text": "różyczki"}, {"id": "e", "text": "stwardnienia rozsianego"}]'::jsonb,
  explanation = $E$**Triada Gregga** to trzy klasyczne objawy **wrodzonego zespołu różyczki** (CRS), powstającego po zakażeniu wirusem **Rubella** w I trymestrze ciąży: **wada serca** (najczęściej przetrwały przewód tętniczy, zwężenie tętnicy płucnej), **zaćma wrodzona** (obustronne zmętnienie soczewki) oraz **głuchota czuciowo-nerwowa** (uszkodzenie ślimaka). Im wcześniejsze zakażenie, tym cięższe wady — szczyt teratogenności przypada na okres organogenezy do 8. tygodnia. Opisał ją Norman Gregg w 1941 r. jako pierwszy dowód teratogenności infekcji wirusowej. *Klinicznie:* profilaktyką jest szczepienie **MMR** przed ciążą; inne cechy CRS to małogłowie i plamica skórna typu *blueberry muffin*.$E$
WHERE id = 'HIST-02-009';

-- HIST-02-012 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "2 blastomery"}, {"id": "b", "text": "4 blastomery"}, {"id": "c", "text": "7–8 blastomerów"}, {"id": "d", "text": "12–16 blastomerów"}, {"id": "e", "text": "32–64 blastomery"}]'::jsonb,
  explanation = $E$**Morula** (łac. *morum* — jeżyna) powstaje w **3.–4. dobie** po zapłodnieniu i liczy zwykle **12–16 blastomerów** (do ok. 32). Sekwencja bruzdkowania: zygota → 2 → 4 → 8 blastomerów (etap kompakcji z udziałem **E-kadheryn**, ustalający polarność wewnętrzną i zewnętrzną) → morula. Komórki **wewnętrzne** dają **embrioblast** (właściwy zarodek), komórki **zewnętrzne** — **trofoblast** (przyszłe łożysko). Następnie kawitacja przekształca morulę w **blastocystę** z jamą (4.–5. doba), po czym dochodzi do implantacji. *Klinicznie:* na etapie blastocysty wykonuje się diagnostykę preimplantacyjną (PGT) w procedurach zapłodnienia *in vitro*.$E$
WHERE id = 'HIST-02-012';

-- HIST-03-015 | klucz: a (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Z białkiem G (GPCR AT1R, Gq)"}, {"id": "b", "text": "Z innymi białkami (RTK)"}, {"id": "c", "text": "Z kompleksem (receptory jądrowe)"}, {"id": "d", "text": "Przez kanały jonowe bramkowane ligandem"}, {"id": "e", "text": "Przez bezpośrednią dyfuzję przez błonę"}]'::jsonb,
  explanation = $E$**Angiotensyna II** działa przez **receptor błonowy sprzężony z białkiem G** (GPCR) — głównie receptor **AT1R** połączony z białkiem **Gq**. Pobudzenie aktywuje **fosfolipazę C**, która rozkłada PIP₂ na **IP₃** (uwalnia Ca²⁺ z retikulum) i **DAG** (aktywuje kinazę białkową C). Efektem jest skurcz mięśniówki gładkiej naczyń i wzrost ciśnienia. Różni to ją od hormonów działających przez receptory o aktywności kinazy tyrozynowej (insulina) czy receptory jądrowe (hormony steroidowe). *Klinicznie:* sartany (np. losartan) blokują AT1R, a inhibitory ACE hamują powstawanie angiotensyny II — oba leki obniżają ciśnienie tętnicze.$E$
WHERE id = 'HIST-03-015';

-- HIST-03-021 | klucz: a (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Lizosomy"}, {"id": "b", "text": "Mitochondria"}, {"id": "c", "text": "Peroksysomy"}, {"id": "d", "text": "Aparat Golgiego"}, {"id": "e", "text": "Retikulum endoplazmatyczne gładkie"}]'::jsonb,
  explanation = $E$**Kwaśne hydrolazy** są enzymami trawiennymi zawartymi w **lizosomach** — pęcherzykach o niskim pH (~4,5–5,0) utrzymywanym przez błonową **pompę protonową H⁺-ATPazę**. Należą tu m.in. proteazy, lipazy, nukleazy i glikozydazy, które rozkładają makrocząsteczki dostarczane przez endocytozę, fagocytozę i autofagię. Niskie pH chroni cytozol — w razie wycieku enzymy w obojętnym pH tracą aktywność. Odróżnia to lizosomy od peroksysomów (rozkład H₂O₂, β-oksydacja) i mitochondriów (produkcja ATP). *Klinicznie:* wrodzony brak konkretnej hydrolazy powoduje **lizosomalne choroby spichrzeniowe** (np. choroba Taya-Sachsa, Gauchera).$E$
WHERE id = 'HIST-03-021';

-- HIST-03-035 | klucz: c (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "ogon poli-A"}, {"id": "b", "text": "czapeczka"}, {"id": "c", "text": "eksony"}, {"id": "d", "text": "introny"}, {"id": "e", "text": "kodony stop"}]'::jsonb,
  explanation = $E$W **splicingu alternatywnym** łączone są wybrane **eksony**, podczas gdy **introny** (oraz część eksonów w różnych kombinacjach) zostają usunięte. Dzięki temu z **jednego genu** może powstać wiele wariantów mRNA, a w efekcie różne izoformy białka — to kluczowy mechanizm zwiększający różnorodność proteomu bez zwiększania liczby genów. Sam proces zachodzi w **spliceosomie** (kompleksie snRNP) jeszcze w jądrze, przed eksportem dojrzałego mRNA do cytoplazmy. Czapeczka 7-metyloguanozynowa i ogon poli-A to elementy dodawane niezależnie, podczas obróbki końców transkryptu. *Klinicznie:* błędy splicingu leżą u podłoża wielu chorób, np. części przypadków β-talasemii i rdzeniowego zaniku mięśni (SMA).$E$
WHERE id = 'HIST-03-035';

-- HIST-03-037 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "są to białka łączące się z kinazami"}, {"id": "b", "text": "hamują procesy cyklu komórkowego"}, {"id": "c", "text": "biorą udział w regulacji cyklu komórkowego"}, {"id": "d", "text": "A i C"}, {"id": "e", "text": "rozkładają DNA podczas mitozy"}]'::jsonb,
  explanation = $E$**Cykliny** to białka regulatorowe **cyklu komórkowego**, których stężenie zmienia się cyklicznie w jego fazach. Działają, **łącząc się z kinazami zależnymi od cyklin (CDK)** — dopiero kompleks cyklina-CDK jest aktywny enzymatycznie i fosforyluje białka napędzające przejścia między fazami (np. fosforylacja białka Rb uwalnia czynnik E2F i pozwala wejść w fazę S). Zatem oba prawdziwe stwierdzenia — wiązanie z kinazami oraz udział w regulacji cyklu — są poprawne jednocześnie. Cykliny same w sobie **nie hamują** cyklu, lecz go napędzają. *Klinicznie:* nadmierna aktywacja szlaku cyklina D-CDK4/6 sprzyja nowotworzeniu — stąd leki z grupy inhibitorów CDK4/6 (np. palbocyklib) w raku piersi.$E$
WHERE id = 'HIST-03-037';

-- HIST-05-025 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Tkanka łączna wiotka (luźna)"}, {"id": "b", "text": "Tkanka łączna zwarta"}, {"id": "c", "text": "Tkanka chrzęstna"}, {"id": "d", "text": "Tkanka kostna"}, {"id": "e", "text": "Tkanka nabłonkowa"}]'::jsonb,
  explanation = $E$**Tkanka łączna wiotka (luźna)** zawiera dużo istoty podstawowej i liczne komórki przy stosunkowo skąpej, luźno ułożonej sieci włókien. Stanowi **blaszkę właściwą** błony śluzowej oraz **błonę podśluzową** w przewodzie pokarmowym i oddechowym, a także podścielisko **błony surowiczej** — wszędzie tam wypełnia przestrzenie, podtrzymuje naczynia mikrokrążenia i nerwy oraz mieści komórki układu odpornościowego. Jej luźna budowa umożliwia dyfuzję substancji odżywczych i ruchliwość komórek obronnych. Odróżnia ją to od tkanki łącznej zbitej (przewaga gęsto upakowanych włókien). *Klinicznie:* to właśnie w tej tkance toczy się większość reakcji zapalnych i obrzęk wynikający z przesięku.$E$
WHERE id = 'HIST-05-025';

-- HIST-09-036 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Mają zdolność do fagocytozy"}, {"id": "b", "text": "Brak odpowiedzi"}, {"id": "c", "text": "Są składnikiem splotu naczyniowego"}, {"id": "d", "text": "Pochodzą z ektodermy"}, {"id": "e", "text": "Tworzą barierę krew-mózg jako jej główny składnik"}]'::jsonb,
  explanation = $E$**Mikroglej** to rezydentne **makrofagi ośrodkowego układu nerwowego**, zdolne do **fagocytozy** — usuwają resztki komórkowe, drobnoustroje i obumarłe neurony. W odróżnieniu od pozostałej gleju, który pochodzi z **neuroektodermy**, mikroglej wywodzi się z **mezodermy** (z prekursorów krwiotwórczych pęcherzyka żółtkowego). W stanie spoczynku ma drobne, rozgałęzione wypustki monitorujące otoczenie; po aktywacji przybiera kształt ameboidalny i pełni funkcję komórek prezentujących antygen. *Klinicznie:* przewlekła aktywacja mikrogleju współtworzy proces neurozapalny w chorobach neurodegeneracyjnych (Alzheimera, Parkinsona, SM).$E$
WHERE id = 'HIST-09-036';

-- HIST-10-027 | klucz: c (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "2 kanaliki T i 1 cysterna brzeżna"}, {"id": "b", "text": "komórki satelitarne, kanalik T i cysterna brzeżna"}, {"id": "c", "text": "1 kanalik T i 2 cysterny brzeżne"}, {"id": "d", "text": "2 kanaliki T i 2 cysterny brzeżne"}, {"id": "e", "text": "1 kanalik T i 1 cysterna brzeżna"}]'::jsonb,
  explanation = $E$**Triada** mięśnia szkieletowego to zespół trzech struktur na granicy prążków A i I: **jeden kanalik poprzeczny (T)** położony centralnie oraz **dwie cysterny brzeżne** retikulum sarkoplazmatycznego po obu jego stronach. Kanalik T przewodzi depolaryzację w głąb włókna, a sprzężone z nim cysterny uwalniają **Ca²⁺** inicjujący skurcz — to anatomiczne podłoże **sprzężenia pobudzenie-skurcz**. W mięśniu sercowym odpowiednikiem jest **diada** (1 kanalik T + 1 cysterna), zlokalizowana na wysokości prążków Z. *Klinicznie:* zaburzenie kanałów uwalniających Ca²⁺ (receptor rianodynowy) leży u podłoża **hipertermii złośliwej** wyzwalanej przez anestetyki wziewne.$E$
WHERE id = 'HIST-10-027';

-- HIST-11-030 | klucz: b (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Tkanka łączna wiotka"}, {"id": "b", "text": "Tkanka łączna zbita o utkaniu nieregularnym"}, {"id": "c", "text": "Tkanka siateczkowa"}, {"id": "d", "text": "Mięśniówka"}, {"id": "e", "text": "Tkanka tłuszczowa żółta"}]'::jsonb,
  explanation = $E$**Szkielet (zrąb włóknisty) serca** zbudowany jest z **tkanki łącznej zbitej o utkaniu nieregularnym**, miejscami z ogniskami chrząstki włóknistej. Tworzy on **pierścienie włókniste** wokół ujść zastawek, **trójkąty włókniste** oraz błoniastą część przegrody. Pełni trzy zadania: stanowi **przyczep** dla kardiomiocytów i płatków zastawek, **izoluje elektrycznie** przedsionki od komór (pobudzenie przechodzi wyłącznie przez węzeł przedsionkowo-komorowy) oraz utrzymuje kształt ujść podczas skurczu. *Klinicznie:* zwapnienie pierścienia zastawki mitralnej u osób starszych może zaburzać jej domykalność.$E$
WHERE id = 'HIST-11-030';

-- HIST-11-032 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Tkanki łącznej luźnej"}, {"id": "b", "text": "Tkanki łącznej zbitej"}, {"id": "c", "text": "Tkanki tłuszczowej"}, {"id": "d", "text": "Mięśnia gładkiego"}, {"id": "e", "text": "Śródbłonka z błoną podstawną"}]'::jsonb,
  explanation = $E$**Przydanka (tunica adventitia)** żył zbudowana jest głównie z **tkanki łącznej luźnej** z włóknami kolagenowymi i sprężystymi, a w dużych żyłach również z podłużnych pasm mięśniówki gładkiej. W żyłach jest to **najgrubsza warstwa ściany** (odwrotnie niż w tętnicach, gdzie dominuje błona środkowa), co odzwierciedla niskociśnieniowy charakter układu żylnego. Przydanka mieści **naczynia odżywcze (vasa vasorum)** i włókna nerwowe zaopatrujące ścianę. *Klinicznie:* osłabienie ściany żył sprzyja ich poszerzeniu i powstawaniu **żylaków**.$E$
WHERE id = 'HIST-11-032';

-- HIST-11-033 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Śródbłonek + tk. łączna wiotka podśródbłonkowa + blaszka sprężysta wewnętrzna"}, {"id": "b", "text": "Tylko śródbłonek"}, {"id": "c", "text": "Śródbłonek + SMC"}, {"id": "d", "text": "Tylko błona podstawna"}, {"id": "e", "text": "Wyłącznie błona sprężysta zewnętrzna"}]'::jsonb,
  explanation = $E$**Błona wewnętrzna (tunica intima)** tętnicy składa się z trzech elementów: **śródbłonka** (nabłonek jednowarstwowy płaski na błonie podstawnej), leżącej pod nim **warstwy podśródbłonkowej z tkanki łącznej wiotkiej** oraz **blaszki sprężystej wewnętrznej** oddzielającej ją od błony środkowej. Śródbłonek pełni funkcje przeciwzakrzepowe i reguluje napięcie naczynia (NO, endotelina), a blaszka sprężysta umożliwia odkształcanie tętnicy pod ciśnieniem. *Klinicznie:* to właśnie w intimie rozpoczyna się **miażdżyca** — gromadzenie lipidów i komórek piankowatych pod uszkodzonym śródbłonkiem.$E$
WHERE id = 'HIST-11-033';

-- HIST-12-042 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Trombocyty (platki krwi)"}, {"id": "b", "text": "Megakariocyty"}, {"id": "c", "text": "Hepatocyty"}, {"id": "d", "text": "Podocyty"}, {"id": "e", "text": "Limfocyty T"}]'::jsonb,
  explanation = $E$**System kanałów otwartych (OCS)** i **system gęstych kanalików (DTS)** to dwa układy błoniaste charakterystyczne dla **płytek krwi (trombocytów)**. **OCS** jest pozostałością błony megakariocyta i tworzy rozgałęzioną sieć łączącą wnętrze płytki z powierzchnią — przyspiesza uwalnianie zawartości ziarnistości podczas aktywacji. **DTS** magazynuje **jony wapnia** i zawiera enzymy syntezy tromboksanu, działając jak odpowiednik retikulum sarkoplazmatycznego. *Klinicznie:* leki przeciwpłytkowe (aspiryna) hamują syntezę tromboksanu A₂ w obrębie tego systemu, ograniczając agregację płytek.$E$
WHERE id = 'HIST-12-042';

-- HIST-12-043 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Trombocytow (plytek krwi)"}, {"id": "b", "text": "Erytrocytow"}, {"id": "c", "text": "Limfocytow"}, {"id": "d", "text": "Monocytow"}, {"id": "e", "text": "Granulocytow obojetnochlonnych"}]'::jsonb,
  explanation = $E$**Hialomer** i **granulomer** to dwie strefy **płytki krwi (trombocyta)** widoczne w mikroskopie. **Hialomer** to obwodowa, jasna część zawierająca pierścień mikrotubul i filamenty aktynowe odpowiedzialne za utrzymanie dyskoidalnego kształtu i zmianę kształtu po aktywacji. **Granulomer** to centralna, ciemniejsza strefa skupiająca **ziarnistości** — α (fibrynogen, PDGF, czynnik vWF) i gęste (ADP, serotonina, Ca²⁺) — uwalniane podczas hemostazy. Trombocyty są bezjądrzastymi fragmentami cytoplazmy megakariocytów. *Klinicznie:* małopłytkowość (<150 tys./µl) zwiększa ryzyko krwawień, zwłaszcza śluzówkowych i skórnych.$E$
WHERE id = 'HIST-12-043';

-- HIST-13-043 | klucz: c (nietkniety) | podmieniono opcje: [d]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Najczęściej występują w błonie śluzowej układu pokarmowego"}, {"id": "b", "text": "Powstają z limfocytów B"}, {"id": "c", "text": "Wytwarzają heparynę i leukotrieny"}, {"id": "d", "text": "Mają silnie zasadochłonną cytoplazmę i jądro z chromatyną ułożoną „szprychowo”"}, {"id": "e", "text": "Brak poprawnych odpowiedzi"}]'::jsonb,
  explanation = $E$Stwierdzenie o wytwarzaniu **heparyny i leukotrienów** jest **fałszywe** — odpowiadają za to **komórki tuczne (mastocyty)** i bazofile, a nie plazmocyty. **Komórki plazmatyczne** powstają z pobudzonych **limfocytów B** i są wyspecjalizowane w produkcji **przeciwciał (immunoglobulin)**. Cechuje je obfita, silnie zasadochłonna cytoplazma (rozbudowane szorstkie retikulum endoplazmatyczne), przyjądrowe pole jasne (aparat Golgiego) oraz ekscentryczne jądro z chromatyną w układzie „szprych koła”. Najliczniej występują w blaszce właściwej błony śluzowej przewodu pokarmowego. *Klinicznie:* nowotworowy rozrost plazmocytów to **szpiczak plazmocytowy** (produkcja białka monoklonalnego).$E$
WHERE id = 'HIST-13-043';

-- HIST-14-075 | klucz: c (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Komórki jelita grubego"}, {"id": "b", "text": "Komórki jelita cienkiego"}, {"id": "c", "text": "Komórki żołądka — okładzinowe (parietal cells)"}, {"id": "d", "text": "Enterocyty dwunastnicy"}, {"id": "e", "text": "Komórki główne trzonu żołądka"}]'::jsonb,
  explanation = $E$**Czynnik wewnętrzny Castle’a (IF)** jest wydzielany przez **komórki okładzinowe (parietalne)** błony śluzowej **żołądka** — te same, które produkują **kwas solny**. IF wiąże **witaminę B₁₂** i umożliwia jej wchłanianie w **końcowym odcinku jelita krętego** poprzez swoiste receptory (kubaminę). To jedyne ogniwo absorpcji B₁₂, dlatego jego brak prowadzi do niedoboru witaminy mimo prawidłowej podaży. *Klinicznie:* autoimmunologiczne niszczenie komórek okładzinowych (zanikowe zapalenie żołądka) powoduje **niedokrwistość Addisona-Biermera** — megaloblastyczną, z objawami neurologicznymi.$E$
WHERE id = 'HIST-14-075';

-- HIST-14-078 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Cholecystokinina (CCK)"}, {"id": "b", "text": "Sekretyna"}, {"id": "c", "text": "Gastryna"}, {"id": "d", "text": "VIP"}, {"id": "e", "text": "Somatostatyna"}]'::jsonb,
  explanation = $E$**Cholecystokinina (CCK)** to hormon wydzielany przez **komórki I** błony śluzowej dwunastnicy i jelita czczego w odpowiedzi na **tłuszcze i białka** w treści pokarmowej. Pobudza **skurcz pęcherzyka żółciowego** i jednoczesne rozluźnienie zwieracza Oddiego, co wyrzuca żółć do dwunastnicy, a dodatkowo nasila wydzielanie enzymów trzustkowych. Sekretyna (inny hormon dwunastniczy) działa odmiennie — pobudza wydzielanie wodorowęglanów przez trzustkę. *Klinicznie:* analogi CCK wykorzystuje się w diagnostyce czynnościowej dróg żółciowych (próba obkurczania pęcherzyka).$E$
WHERE id = 'HIST-14-078';

-- HIST-14-081 | klucz: c (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Nablone jednowarstwowy plaski"}, {"id": "b", "text": "Nablone jednowarstwowy szescienny"}, {"id": "c", "text": "Nablone jednowarstwowy walcowaty"}, {"id": "d", "text": "Wielowarstwowy płaski"}, {"id": "e", "text": "Wielorzędowy migawkowy"}]'::jsonb,
  explanation = $E$Błonę śluzową **pęcherzyka żółciowego** wyściela **nabłonek jednowarstwowy walcowaty** z mikrokosmkami na powierzchni szczytowej. Komórki te aktywnie **zagęszczają żółć**, wchłaniając wodę i jony (Na⁺, Cl⁺), dzięki czemu pęcherzyk magazynuje żółć w postaci skoncentrowanej. Błona śluzowa tworzy liczne **fałdy**, a jej zachyłki wnikające w głąb ściany to **zatoki Rokitansky’ego-Aschoffa**. Brak tu warstwy mięśniowej śluzówki i podśluzowej typowej dla jelita. *Klinicznie:* przewlekłe zapalenie pęcherzyka sprzyja metaplazji nabłonka i tworzeniu kamieni żółciowych.$E$
WHERE id = 'HIST-14-081';

-- HIST-14-082 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Dwunastnica"}, {"id": "b", "text": "Jelito czcze (jejunum)"}, {"id": "c", "text": "Jelito krete (ileum)"}, {"id": "d", "text": "Jelito grube (colon)"}, {"id": "e", "text": "Jelito czcze i kręte"}]'::jsonb,
  explanation = $E$**Fałdy okrężne (plicae circulares, fałdy Kerckringa)** to trwałe poprzeczne fałdy błony śluzowej i podśluzowej, które zwiększają powierzchnię chłonną i są obecne w **jelicie cienkim** (najliczniejsze w dwunastnicy i jelicie czczym, zanikają w jelicie krętym). W **jelicie grubym (okrężnicy) fałdów okrężnych nie ma** — występują tam natomiast **taśmy** i **wpuklenia (haustra)** wynikające ze skupienia mięśniówki podłużnej w trzy taśmy okrężnicy. Na fałdach okrężnych siedzą kosmki jelitowe, dodatkowo powiększające powierzchnię. *Klinicznie:* zanik kosmków i fałdów w jelicie cienkim (celiakia) upośledza wchłanianie.$E$
WHERE id = 'HIST-14-082';

-- HIST-15-044 | klucz: a (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Surfaktant → pneumocyt I → bl. podstawna pneumocyta → bl. podstawna sródbłonka → sródbłonek kapilary"}, {"id": "b", "text": "Tylko pneumocyt I i sródbłonek"}, {"id": "c", "text": "Pneumocyt II i sródbłonek"}, {"id": "d", "text": "Wyłącznie ściana pneumocytu typu II"}, {"id": "e", "text": "Błona podstawna oskrzelika oddechowego"}]'::jsonb,
  explanation = $E$**Bariera krew-powietrze** to najcieńsza droga dyfuzji gazów w płucach, zbudowana z trzech warstw plus wyściółki: **surfaktant** → **pneumocyt typu I** (cienka, rozległa komórka nabłonkowa) → **wspólna (zlana) błona podstawna** pneumocyta i śródbłonka → **śródbłonek** naczynia włosowatego. Jej minimalna grubość (rzędu 0,2–0,5 µm) pozwala na szybką wymianę O₂ i CO₂ na zasadzie dyfuzji biernej. Pneumocyty typu II nie wchodzą w skład bariery, lecz produkują **surfaktant** obniżający napięcie powierzchniowe. *Klinicznie:* pogrubienie tej bariery (włóknienie, obrzęk) upośledza dyfuzję i powoduje hipoksemię.$E$
WHERE id = 'HIST-15-044';

-- HIST-15-047 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Nablone wechowy / czesc wechowa jamy nosowej / blaszka wlasciwa nablonka wechowego"}, {"id": "b", "text": "Powieka"}, {"id": "c", "text": "Tarczyca"}, {"id": "d", "text": "Skora"}, {"id": "e", "text": "Błona śluzowa oskrzeli"}]'::jsonb,
  explanation = $E$**Gruczoły Bowmana (węchowe)** leżą w **blaszce właściwej nabłonka węchowego**, w **okolicy węchowej** górnej części jamy nosowej. Wydzielają **surowiczy śluz** pokrywający powierzchnię nabłonka — rozpuszcza on substancje zapachowe, umożliwiając ich kontakt z rzęskami węchowymi receptorów, i zarazem stale „przemywa” nabłonek, usuwając cząsteczki już odebrane. Dzięki temu zmysł węchu pozostaje wrażliwy na nowe bodźce. *Klinicznie:* uszkodzenie nabłonka węchowego (infekcje wirusowe, w tym COVID-19, urazy) prowadzi do zaburzeń węchu — **anosmii** lub **hyposmii**.$E$
WHERE id = 'HIST-15-047';

-- HIST-15-050 | klucz: b (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Mogą występować blaszki chrzęstne"}, {"id": "b", "text": "Mogą występować pojedyncze grudki chłonne"}, {"id": "c", "text": "Mogą występować gruczoły surowicze produkujące surfaktant"}, {"id": "d", "text": "Brak prawidłowej odpowiedzi"}, {"id": "e", "text": "Występuje chrząstka szklista w ścianie"}]'::jsonb,
  explanation = $E$W **oskrzelikach** mogą występować **pojedyncze grudki chłonne** związane z tkanką limfatyczną błon śluzowych (**BALT**), pełniące funkcję odpornościową. To, co oskrzeliki **traci** w stosunku do oskrzeli, to **chrząstka** i **gruczoły śluzowe w ścianie** oraz komórki kubkowe — zamiast nich pojawiają się **komórki Clary (klubowate)** wydzielające składniki ochronne i regenerujące nabłonek. Ścianę oskrzelika utrzymuje natomiast spiralna warstwa mięśniówki gładkiej. *Klinicznie:* skurcz tej mięśniówki na poziomie oskrzelików to mechanizm **napadu astmy oskrzelowej**.$E$
WHERE id = 'HIST-15-050';

-- HIST-16-024 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Keratynocytow "}, {"id": "b", "text": "Adipocytow "}, {"id": "c", "text": "Fibroblastow"}, {"id": "d", "text": "Komorek tucznych "}, {"id": "e", "text": "Komórek dendrytycznych"}]'::jsonb,
  explanation = $E$W **skórze właściwej (dermis)** **nie ma keratynocytów** — są one komórkami **naskórka (epidermis)**, czyli nabłonka wielowarstwowego płaskiego rogowaciejącego. Dermis to **tkanka łączna**, w której dominują **fibroblasty** produkujące kolagen i elastynę, a ponadto znajdują się **komórki tuczne**, makrofagi, komórki dendrytyczne oraz **adipocyty** w głębszej warstwie siateczkowatej. Mieści też naczynia, nerwy i przydatki skóry. *Klinicznie:* to w dermis przebiega gojenie z wytworzeniem blizny (odkładanie kolagenu przez fibroblasty), podczas gdy naskórek regeneruje się bez blizny.$E$
WHERE id = 'HIST-16-024';

-- HIST-16-033 | klucz: b (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Fibroblastów"}, {"id": "b", "text": "Odontoblastów"}, {"id": "c", "text": "Osteoblastów"}, {"id": "d", "text": "Limfocytów"}, {"id": "e", "text": "Komórek nabłonkowych (resztki Malasseza)"}]'::jsonb,
  explanation = $E$W **ozębnej (przyzębiu, *periodontium*)** **nie ma odontoblastów** — komórki te budują **miazgę zęba** i wytwarzają zębinę, leżąc na jej wewnętrznej powierzchni. Ozębna to tkanka łączna zbita kotwicząca ząb w zębodole; zawiera **fibroblasty** (produkujące włókna Sharpeya), **cementoblasty** i **osteoblasty** (na granicy z kością i cementem), naczynia, nerwy oraz **resztki nabłonkowe Malasseza**. Włókna kolagenowe ozębnej amortyzują siły żucia. *Klinicznie:* przewlekłe zapalenie przyzębia (periodontitis) niszczy włókna ozębnej i kość wyrostka, prowadząc do rozchwiania zębów.$E$
WHERE id = 'HIST-16-033';

-- HIST-17-034 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Błony Bowmana"}, {"id": "b", "text": "Blaszki jasnej błony podstawnej"}, {"id": "c", "text": "Blaszki ciemnej"}, {"id": "d", "text": "Błonki filtracyjnej (slit diaphragm)"}, {"id": "e", "text": "Mezangium śródkłębuszkowego"}]'::jsonb,
  explanation = $E$**Nefryna** to białko **błonki szczelinowej (slit diaphragm)** — struktury rozpiętej między **wypustkami stopowatymi (pedicellami) podocytów** w kłębuszku nerkowym. Tworzy ona ostatnią, najbardziej selektywną warstwę **bariery filtracyjnej**, decydując o zatrzymywaniu białek osocza. Razem z podocyną i CD2AP buduje rusztowanie utrzymujące szczelinę filtracyjną. *Klinicznie:* wrodzony brak nefryny (mutacja genu *NPHS1*) powoduje **wrodzony zespół nerczycowy typu fińskiego** z masywnym białkomoczem od urodzenia.$E$
WHERE id = 'HIST-17-034';

-- HIST-17-036 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Kanaliki kręte nerki"}, {"id": "b", "text": "Błonę śluzową jajowodu"}, {"id": "c", "text": "Błonę śluzową nasieniowodu"}, {"id": "d", "text": "Błonę śluzową pęcherza moczowego"}, {"id": "e", "text": "Pęcherzyki płucne"}]'::jsonb,
  explanation = $E$**Nabłonek przejściowy (urotelium)** wyściela **drogi moczowe** — w tym **błonę śluzową pęcherza moczowego**, a także miedniczki nerkowe, moczowody i początkowy odcinek cewki. Jego cechą jest zdolność do **zmiany grubości i kształtu komórek** wraz z rozciąganiem narządu: w pęcherzu pustym jest wielowarstwowy z baniastymi komórkami powierzchniowymi (komórki parasolowate), a w wypełnionym staje się cieńszy. Komórki parasolowate mają nieprzepuszczalną dla moczu błonę szczytową. *Klinicznie:* z urotelium wywodzi się **rak urotelialny** pęcherza — najczęstszy nowotwór dróg moczowych.$E$
WHERE id = 'HIST-17-036';

-- HIST-17-040 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Kanalik proksymalny (PCT)"}, {"id": "b", "text": "Petla Henlego"}, {"id": "c", "text": "Kanalik dalszy (DCT)"}, {"id": "d", "text": "Brak prawidlowej odpowiedzi"}, {"id": "e", "text": "Cewka zbiorcza"}]'::jsonb,
  explanation = $E$Bezpośrednim przedłużeniem **blaszki ściennej torebki Bowmana** jest **kanalik kręty I rzędu (proksymalny, PCT)**. W tym miejscu nabłonek jednowarstwowy płaski blaszki ściennej przechodzi w **nabłonek jednowarstwowy sześcienny/walcowaty z gęstym rąbkiem szczoteczkowym** — to nabłonek PCT, najaktywniejszego resorpcyjnie odcinka nefronu. Tam wchłaniane jest zwrotnie ok. 65% przesączu: glukoza, aminokwasy, znaczna część Na⁺, wody i wodorowęglanów. *Klinicznie:* uszkodzenie PCT (np. niektóre leki, zespół Fanconiego) powoduje utratę glukozy i aminokwasów z moczem mimo prawidłowej glikemii.$E$
WHERE id = 'HIST-17-040';

-- HIST-17-041 | klucz: a (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Nablone jednowarstwowy plaski"}, {"id": "b", "text": "Nablone jednowarstwowy szescienny"}, {"id": "c", "text": "Nablone jednowarstwowy walcowaty"}, {"id": "d", "text": "Nabłonek wielowarstwowy płaski"}, {"id": "e", "text": "Nabłonek przejściowy"}]'::jsonb,
  explanation = $E$**Blaszkę ścienną torebki Bowmana** wyściela **nabłonek jednowarstwowy płaski** leżący na błonie podstawnej. Otacza on **przestrzeń moczową (torebki)**, do której trafia **przesącz kłębuszkowy**, zanim spłynie do kanalika proksymalnego. Blaszkę **trzewną** tej samej torebki tworzą natomiast **podocyty** obejmujące pętle naczyń włosowatych kłębuszka. *Klinicznie:* rozplem komórek blaszki ściennej i napływ komórek zapalnych tworzą **półksiężyce** widoczne w gwałtownie postępującym kłębuszkowym zapaleniu nerek (RPGN).$E$
WHERE id = 'HIST-17-041';

-- HIST-17-047 | klucz: c (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "występują przewody zbiorcze"}, {"id": "b", "text": "występują pętle Henlego"}, {"id": "c", "text": "występują komórki mioepitelialne"}, {"id": "d", "text": "dochodzą do niego tętniczki proste"}, {"id": "e", "text": "występują naczynia proste (vasa recta)"}]'::jsonb,
  explanation = $E$Stwierdzenie o **komórkach mioepitelialnych** jest **nieprawidłowe** — komórki te towarzyszą gruczołom zewnątrzwydzielniczym (ślinowym, sutkowym, potowym), a **nie występują w rdzeniu nerki**. W rdzeniu nerki znajdują się natomiast **pętle Henlego**, **cewki zbiorcze** (uchodzące na szczycie piramid jako przewody brodawkowe) oraz **naczynia proste (vasa recta)** biegnące równolegle do pętli i tworzące przeciwprądowy wymiennik. Ta architektura warunkuje **zagęszczanie moczu**. *Klinicznie:* niedokrwienie rdzenia (najsłabiej utlenowanej części nerki) sprzyja **martwicy brodawek nerkowych**, np. w cukrzycy i nadużywaniu NLPZ.$E$
WHERE id = 'HIST-17-047';

-- HIST-17-049 | klucz: c (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "z mezodermy przyśrodkowej"}, {"id": "b", "text": "z mezodermy przyosiowej"}, {"id": "c", "text": "z mezodermy pośredniej / nefrotomu"}, {"id": "d", "text": "z mezodermy bocznej"}, {"id": "e", "text": "z entodermy steku"}]'::jsonb,
  explanation = $E$Narządy **układu moczowego** rozwijają się z **mezodermy pośredniej**, która po bokach struny grzbietowej tworzy **sznur nerkotwórczy (nefrogenny)**. Z niej kolejno powstają trzy zawiązki: **przednercze** (zanika), **śródnercze** (częściowo wchodzi w układ płciowy) i **nerka ostateczna (metanephros)** — z **zawiązka cewki moczowodowej** (układ wyprowadzający) oraz **blastemy nerkotwórczej** (nefrony). Pęcherz i cewka rozwijają się z **zatoki moczowo-płciowej**. *Klinicznie:* zaburzenia tej wędrówki i indukcji dają wady wrodzone — nerkę podkowiastą, agenezję czy ektopię nerki.$E$
WHERE id = 'HIST-17-049';

-- HIST-18-071 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Trzustki"}, {"id": "b", "text": "Szyszynki"}, {"id": "c", "text": "Przysadki"}, {"id": "d", "text": "Wątroby"}, {"id": "e", "text": "Grasicy"}]'::jsonb,
  explanation = $E$**Krążenie wrotne wyspowo-pęcherzykowe (insulo-acinar)** jest charakterystyczne dla **trzustki**. Krew najpierw przepływa przez naczynia włosowate **wysp trzustkowych (Langerhansa)**, a dopiero potem — wzbogacona w hormony (insulinę, glukagon, somatostatynę) — trafia do naczyń włosowatych otaczających **pęcherzyki części zewnątrzwydzielniczej**. Dzięki temu wysokie miejscowe stężenia hormonów wyspowych regulują czynność komórek pęcherzykowych produkujących enzymy trawienne. *Klinicznie:* takie sprzężenie tłumaczy, dlaczego zaburzenia czynności wysp (cukrzyca) mogą współistnieć z zaburzeniami zewnątrzwydzielniczej funkcji trzustki.$E$
WHERE id = 'HIST-18-071';

-- HIST-18-074 | klucz: a (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Kory nadnerczy (cortex)"}, {"id": "b", "text": "Rdzenia nadnerczy (medulla)"}, {"id": "c", "text": "Przytatczyc (parathyroid)"}, {"id": "d", "text": "Wysp trzustkowych Langerhansa"}, {"id": "e", "text": "Płata przedniego przysadki"}]'::jsonb,
  explanation = $E$Warstwy **kłębkowata, pasmowata i siatkowata** to trzy strefy **kory nadnerczy (cortex)**, wytwarzające hormony **steroidowe**. **Kłębkowata** (najbardziej zewnętrzna) produkuje **mineralokortykoidy** (aldosteron) pod kontrolą układu RAA. **Pasmowata** (środkowa, najszersza) — **glikokortykoidy** (kortyzol) zależne od ACTH. **Siatkowata** (najgłębsza) — **androgeny** nadnerczowe (DHEA). Rdzeń nadnerczy ma odrębne pochodzenie (grzebień nerwowy) i wydziela aminy katecholowe. *Klinicznie:* niedoczynność kory (choroba Addisona) daje hipotensję, hiperkaliemię i przebarwienia skóry.$E$
WHERE id = 'HIST-18-074';

-- HIST-18-078 | klucz: b (nietkniety) | podmieniono opcje: [d]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Występują tylko w ścianie pęcherzyków"}, {"id": "b", "text": "Występują w ścianie pęcherzyków i poza nią"}, {"id": "c", "text": "Nie występują w ścianie pęcherzyków"}, {"id": "d", "text": "Wywodzą się z grzebienia nerwowego i wydzielają kalcytoninę"}, {"id": "e", "text": "Brak prawidłowej odpowiedzi"}]'::jsonb,
  explanation = $E$**Komórki C (przypęcherzykowe)** tarczycy **leżą w ścianie pęcherzyków** (między tyreocytami a błoną podstawną) **oraz poza nimi**, w tkance łącznej między pęcherzykami. Wywodzą się z **grzebienia nerwowego** (ciałka skrzelowe) i wydzielają **kalcytoninę** — hormon **obniżający stężenie wapnia** we krwi przez hamowanie osteoklastów. Są większe i jaśniejsze od tyreocytów i nie mają kontaktu ze światłem pęcherzyka. *Klinicznie:* z komórek C wywodzi się **rak rdzeniasty tarczycy**, którego markerem jest podwyższona kalcytonina (często w zespole MEN2).$E$
WHERE id = 'HIST-18-078';

-- HIST-18-088 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "warstwa siatkowata kory"}, {"id": "b", "text": "warstwa kłębkowata kory"}, {"id": "c", "text": "warstwa pasmowata"}, {"id": "d", "text": "rdzeń nadnerczy"}, {"id": "e", "text": "torebka łącznotkankowa nadnercza"}]'::jsonb,
  explanation = $E$Za produkcję **hormonów płciowych** (androgenów nadnerczowych, głównie **DHEA** i androstendionu) odpowiada **warstwa siatkowata** — najgłębsza strefa kory nadnerczy granicząca z rdzeniem. Pozostałe warstwy kory mają inne funkcje: kłębkowata produkuje aldosteron, pasmowata — kortyzol. Androgeny nadnerczowe są słabe, ale na obwodzie mogą ulegać konwersji do silniejszych hormonów płciowych. *Klinicznie:* wrodzony przerost nadnerczy (najczęściej niedobór 21-hydroksylazy) przekierowuje syntezę ku androgenom, powodując wirylizację.$E$
WHERE id = 'HIST-18-088';

-- HIST-19-077 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Pęcherzyków nasiennych"}, {"id": "b", "text": "Gruczołów opuszkowo-cewkowych (Cowpera)"}, {"id": "c", "text": "Sterczowa (prostata)"}, {"id": "d", "text": "Plemniki"}, {"id": "e", "text": "Komórek Sertoliego"}]'::jsonb,
  explanation = $E$Około **70% objętości nasienia** stanowi wydzielina **pęcherzyków nasiennych** — lepki, zasadowy płyn bogaty w **fruktozę** (źródło energii dla plemników), prostaglandyny i czynniki krzepnięcia nasienia. Kolejne ~25% pochodzi z **gruczołu krokowego** (płyn z PSA, kwaśną fosfatazą, cytrynianem), a niewielki ułamek z gruczołów opuszkowo-cewkowych. Same plemniki to mniej niż kilka procent objętości ejakulatu. *Klinicznie:* obniżona fruktoza w nasieniu może wskazywać na niedrożność lub brak pęcherzyków nasiennych — badanie pomocne w diagnostyce azoospermii.$E$
WHERE id = 'HIST-19-077';

-- HIST-19-080 | klucz: a (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Wielorzędowy (pseudostratified) walcowaty ze stereocyliami"}, {"id": "b", "text": "Jednowarstwowy płaski"}, {"id": "c", "text": "Wielowarstwowy płaski"}, {"id": "d", "text": "Jednowarstwowy sześcienny"}, {"id": "e", "text": "Przejściowy (urotelium)"}]'::jsonb,
  explanation = $E$**Przewód najądrza** wyściela **nabłonek wielorzędowy walcowaty ze stereociliami** — długimi, nieruchomymi mikrokosmkami zwiększającymi powierzchnię. Nabłonek ten **wchłania większość płynu** wydzielonego w jądrze (zagęszczając plemniki) oraz fagocytuje plemniki obumarłe, a także wydziela substancje warunkujące **dojrzewanie i nabywanie ruchliwości** przez plemniki podczas ich wędrówki. Pod nabłonkiem leży cienka warstwa mięśniówki gładkiej, której skurcze przesuwają plemniki. *Klinicznie:* zapalenie najądrza (epididymitis), najczęściej bakteryjne, daje bolesny obrzęk moszny.$E$
WHERE id = 'HIST-19-080';

-- HIST-19-082 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Posiada głowę, trzon i ogon"}, {"id": "b", "text": "W skład trzonu i ogona wchodzi przewód najądrza"}, {"id": "c", "text": "Kwaśny odczyn wydzieliny"}, {"id": "d", "text": "Wszystkie prawidłowe"}, {"id": "e", "text": "Wyłącznie funkcja podporowa, bez przewodu"}]'::jsonb,
  explanation = $E$**Najądrze** anatomicznie dzieli się na **głowę, trzon i ogon** i jest ściśle związane z dojrzewaniem plemników. W skład **trzonu i ogona** wchodzi silnie pozwijany **przewód najądrza**, w którym plemniki nabywają ruchliwość i zdolność zapłodnienia, a jego wydzielina ma **odczyn lekko kwaśny**, co utrzymuje plemniki w stanie spoczynku do czasu ejakulacji. Wszystkie te cechy są zatem prawdziwe jednocześnie. Głowę najądrza tworzą przewodziki odprowadzające. *Klinicznie:* ogon najądrza to częste miejsce przechowywania plemników i lokalizacji zmian po wazektomii.$E$
WHERE id = 'HIST-19-082';

-- HIST-19-094 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "pomiędzy 8.–30. tygodniem życia płodowego"}, {"id": "b", "text": "pomiędzy 5.–7. miesiącem życia płodowego"}, {"id": "c", "text": "zaraz po urodzeniu"}, {"id": "d", "text": "po osiągnięciu dojrzałości płciowej"}, {"id": "e", "text": "tuż przed owulacją w cyklu miesiączkowym"}]'::jsonb,
  explanation = $E$**Oocyty I rzędu** powstają w **życiu płodowym** — oogonia namnażają się i wchodzą w I podział mejotyczny mniej więcej **między 8. a 30. tygodniem ciąży**, po czym **zatrzymują się w profazie I** (stadium diplotenu, tzw. dictyoten). W tym uśpionym stanie trwają aż do okresu dojrzałości płciowej. Dopiero **owulacja** dokańcza I podział mejotyczny (powstaje oocyt II rzędu), a **II podział** zostaje ukończony wyłącznie po zapłodnieniu. Kobieta rodzi się więc z pełną, nieodnawialną pulą oocytów. *Klinicznie:* długie zatrzymanie w profazie I tłumaczy wzrost ryzyka aberracji chromosomowych (np. trisomii 21) wraz z wiekiem matki.$E$
WHERE id = 'HIST-19-094';

-- HIST-20-028 | klucz: d (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Podstawne"}, {"id": "b", "text": "Typu II"}, {"id": "c", "text": "Typu III"}, {"id": "d", "text": "Kępkowe (brush cells)"}, {"id": "e", "text": "Komórki podporowe (sustentakularne)"}]'::jsonb,
  explanation = $E$**Komórki kępkowe (brush cells)** **nie wchodzą** w skład kubków smakowych — są to chemoreceptorowe komórki rozproszone w nabłonku dróg oddechowych i przewodu pokarmowego, niezwiązane ze smakiem. Kubek smakowy budują trzy typy komórek: **podstawne** (komórki macierzyste, odnawiające pozostałe), **typu I** (podporowe), **typu II** (receptorowe dla smaku słodkiego, gorzkiego i umami, z receptorami GPCR) oraz **typu III** (receptorowe dla smaku kwaśnego, tworzące synapsy z włóknami nerwowymi). *Klinicznie:* uszkodzenie nerwów smakowych (VII, IX, X) lub stany zapalne błony śluzowej upośledzają smak (dysgeuzja).$E$
WHERE id = 'HIST-20-028';

-- HIST-20-030 | klucz: c (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Kolagen typu I"}, {"id": "b", "text": "Kolagen typu V"}, {"id": "c", "text": "A i B (oba typy kolagenu)"}, {"id": "d", "text": "Wyłącznie kolagen typu IV"}, {"id": "e", "text": "Wyłącznie elastynę"}]'::jsonb,
  explanation = $E$**Zrąb (istota właściwa) rogówki** zawiera regularnie ułożone włókna **kolagenu typu I** oraz cienkie włókna **kolagenu typu V**, które razem tworzą równoległe blaszki (lamelle) o precyzyjnie uporządkowanym przebiegu. To uporządkowanie i jednolite odstępy między włóknami warunkują **przezroczystość** rogówki (brak rozpraszania światła). Między lamellami leżą **keratocyty** (fibroblasty rogówki) utrzymujące macierz. *Klinicznie:* zaburzenie tej architektury (obrzęk, blizny, stożek rogówki) powoduje zmętnienie i pogorszenie ostrości wzroku; w stożku rogówki ścieńcza się właśnie zrąb.$E$
WHERE id = 'HIST-20-030';

-- HIST-20-031 | klucz: a (nietkniety) | podmieniono opcje: [d,e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Więzadełkami Zinna (zonula ciliaris)"}, {"id": "b", "text": "Więzadełkami Zeissa"}, {"id": "c", "text": "Więzadełkami Molla"}, {"id": "d", "text": "Mięśniem rzęskowym bezpośrednio"}, {"id": "e", "text": "Błoną naczyniową (tęczówką)"}]'::jsonb,
  explanation = $E$**Soczewka** jest zawieszona na **więzadełkach Zinna (obwódka rzęskowa, zonula ciliaris)** — cienkich włóknach zbudowanych z **fibryliny**, rozpiętych między **wyrostkami ciała rzęskowego** a torebką soczewki. Podczas **akomodacji** skurcz mięśnia rzęskowego rozluźnia te więzadełka, soczewka uwypukla się (widzenie z bliska); rozkurcz mięśnia napina je i spłaszcza soczewkę (widzenie z daleka). *Klinicznie:* w **zespole Marfana** mutacja fibryliny (gen *FBN1*) osłabia więzadełka i prowadzi do przemieszczenia soczewki (ectopia lentis).$E$
WHERE id = 'HIST-20-031';

-- HIST-20-033 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Powiece (przy mieszkach rzesotek)"}, {"id": "b", "text": "Twardzowce"}, {"id": "c", "text": "Rogówce"}, {"id": "d", "text": "Soczewce"}, {"id": "e", "text": "Tęczówce"}]'::jsonb,
  explanation = $E$**Gruczoły Molla i Zeissa** leżą w **powiece**, przy mieszkach **rzęs**. **Gruczoły Molla** to zmodyfikowane gruczoły **potowe apokrynowe**, których przewody uchodzą do mieszków rzęs lub na brzeg powieki. **Gruczoły Zeissa** to drobne gruczoły **łojowe** związane z mieszkami rzęs, natłuszczające rzęsy i brzeg powieki. Różnią się od głębiej położonych gruczołów Meiboma osadzonych w tarczce. *Klinicznie:* ostre ropne zapalenie gruczołu Zeissa lub Molla (zakażenie *S. aureus*) daje **jęczmień zewnętrzny (hordeolum externum)**.$E$
WHERE id = 'HIST-20-033';

-- HIST-20-034 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Powiece (w tarsusie)"}, {"id": "b", "text": "Twardzowce"}, {"id": "c", "text": "Rogówce"}, {"id": "d", "text": "Spojówce"}, {"id": "e", "text": "Tęczówce"}]'::jsonb,
  explanation = $E$**Gruczoły Meiboma (tarczkowe)** to duże gruczoły **łojowe (holokrynne)** osadzone pionowo w **tarczce (tarsus)** powieki górnej i dolnej; ich przewody uchodzą na **brzegu powieki**. Wydzielają **meibum** — lipidową wydzielinę tworzącą **zewnętrzną (lipidową) warstwę filmu łzowego**, która **ogranicza parowanie łez** i stabilizuje film. Są więc kluczowe dla utrzymania nawilżenia powierzchni oka. *Klinicznie:* dysfunkcja gruczołów Meiboma to najczęstsza przyczyna **zespołu suchego oka**, a zatkanie ich przewodu daje przewlekły, niebolesny guzek — **gradówkę (chalazion)**.$E$
WHERE id = 'HIST-20-034';

-- HIST-20-040 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Receptorowa — odbiór sygnałów zapachowych/feromonowych"}, {"id": "b", "text": "Produkcja płynu rozpuszczającego substancje zapachowe"}, {"id": "c", "text": "Brak funkcji"}, {"id": "d", "text": "Brak prawidłowej odpowiedzi"}, {"id": "e", "text": "Wydzielanie hormonów do krwi"}]'::jsonb,
  explanation = $E$**Narząd lemieszowo-nosowy (Jacobsona)** pełni funkcję **receptorową** — odbiera bodźce **zapachowe i feromonowe**. U wielu zwierząt jest dobrze rozwinięty i odgrywa kluczową rolę w komunikacji chemicznej (zachowania godowe, terytorialne), natomiast u człowieka stanowi strukturę w dużej mierze **szczątkową**, o dyskusyjnej czynności. Leży w przedniej części przegrody nosa. Produkcja śluzu rozpuszczającego substancje zapachowe to zadanie gruczołów Bowmana okolicy węchowej, nie tego narządu. *Klinicznie:* jego znaczenie u człowieka pozostaje przedmiotem badań nad percepcją feromonów.$E$
WHERE id = 'HIST-20-040';

-- HIST-21-009 | klucz: a (nietkniety) | podmieniono opcje: [e]
UPDATE public.questions SET
  options = '[{"id": "a", "text": "Hepatocytow"}, {"id": "b", "text": "Komorek Kupffera"}, {"id": "c", "text": "Komorek Ito (stellate)"}, {"id": "d", "text": "Cholangiocytow"}, {"id": "e", "text": "Komórek dołkowych (pit cells)"}]'::jsonb,
  explanation = $E$**Biegun naczyniowy** i **biegun żółciowy** to cecha **hepatocytów** — komórek wykazujących **polarność funkcjonalną** z dwiema różnymi powierzchniami. **Biegun naczyniowy (zatokowy)** zwrócony jest ku zatoce wątrobowej i przestrzeni Dissego — tu hepatocyt pobiera substancje z krwi i wydziela do niej albuminy, czynniki krzepnięcia i lipoproteiny. **Biegun żółciowy (kanalikowy)** tworzy ścianę **kanalika żółciowego** (przestrzeni między sąsiednimi hepatocytami, uszczelnionej złączami zamykającymi) i wydziela do niego **żółć**. *Klinicznie:* uszkodzenie złączy lub zastój żółci (cholestaza) powoduje przedostawanie się składników żółci do krwi i żółtaczkę.$E$
WHERE id = 'HIST-21-009';

COMMIT;
