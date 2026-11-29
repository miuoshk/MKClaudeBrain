-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-NABL (Nowotwory nabłonkowe)
-- CZĘŚĆ 2/3 — 15 nowych pytań (pat-nabl-068 … pat-nabl-082)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. VI+VII (raki narządowe + germinalne).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (16-30, kontynuacja cz.1).
-- NUMERACJA ID kontynuuje po cz.1 (max 067) → start 068.
-- Materiał (rozpiska Ćw. VI): rak drobnokomórkowy płuca, rak jasnokomórkowy nerki, nasieniak,
--   kosmówczak złośliwy, potworniak/torbiel skórzasta.
-- TYP: opcja zbiorcza (076) + dystraktory o jeden niuans. Kombinacje cyfr czystymi numerkami.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja correct↔wyjaśnienie).
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-nabl-068', 'PAT-NABL',
 'Rak drobnokomórkowy płuca jest nowotworem wywodzącym się z:',
 '[
     {"id":"a","text":"neuroendokrynnych komórek Kulczyckiego"},
     {"id":"b","text":"komórek podstawnych nabłonka oskrzeli"},
     {"id":"c","text":"pneumocytów typu II pęcherzyków płucnych"},
     {"id":"d","text":"komórek mezotelium opłucnej"},
     {"id":"e","text":"fibroblastów zrębu płuca"}
   ]'::jsonb,
 'a',
 $E$Rak drobnokomórkowy płuca to **złośliwy nowotwór neuroendokrynny wywodzący się z komórek Kulczyckiego**. Produkuje polipeptydy o aktywności hormonalnej (m.in. kortyzol, wazopresynę), co tłumaczy częste zespoły paraneoplastyczne. Stanowi ok. 1/5 raków płuca i wykazuje najsilniejszy związek z paleniem tytoniu. Pneumocyty czy mezotelium dają inne nowotwory (gruczolakorak, międzybłoniak).$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-nabl-069', 'PAT-NABL',
 'Który nowotwór płuca wykazuje NAJSILNIEJSZY związek z paleniem tytoniu (ok. 98% przypadków) i lokalizuje się głównie we wnęce?',
 '[
     {"id":"a","text":"rak drobnokomórkowy"},
     {"id":"b","text":"gruczolakorak obwodowy"},
     {"id":"c","text":"rak oskrzelikowo-pęcherzykowy"},
     {"id":"d","text":"rakowiak typowy"},
     {"id":"e","text":"międzybłoniak opłucnej"}
   ]'::jsonb,
 'a',
 $E$Spośród raków płuca **rak drobnokomórkowy** wykazuje najsilniejszy związek z paleniem tytoniu (ok. 98% przypadków) i lokalizuje się wewnątrz- lub okołooskrzelowo, w dużych oskrzelach, obejmując wnękę (70%). Wynika to z drażniącego działania dymu w tych obszarach. Gruczolakoraki rozwijają się obwodowo i słabiej wiążą z paleniem, a rakowiak typowy ma niewielki związek z dymem.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-nabl-070', 'PAT-NABL',
 'Rak drobnokomórkowy płuca szczególnie często wywołuje zespoły paraneoplastyczne, takie jak:',
 '[
     {"id":"a","text":"zespół Cushinga i zespół nieadekwatnego wydzielania wazopresyny (SIADH)"},
     {"id":"b","text":"moczówkę prostą i jawną niedoczynność kory nadnerczy"},
     {"id":"c","text":"niedoczynność tarczycy i hipokortyzolemię"},
     {"id":"d","text":"hemochromatozę i chorobę Wilsona"},
     {"id":"e","text":"bielactwo i łysienie plackowate"}
   ]'::jsonb,
 'a',
 $E$Rak drobnokomórkowy częściej niż inne raki płuca powoduje zespoły paraneoplastyczne, m.in. **zespół Cushinga** (przez ektopową produkcję ACTH/kortyzolu) i **SIADH** (przez wazopresynę). Wynika to z jego neuroendokrynnej natury i zdolności produkcji hormonów polipeptydowych. Daje też zespół rakowiaka, objawy nerwowo-mięśniowe i pałeczkowatość palców – w odróżnieniu od niedoborowych obrazów hormonalnych.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-nabl-071', 'PAT-NABL',
 'Podstawową metodą leczenia raka drobnokomórkowego płuca jest chemioterapia, ponieważ:',
 '[
     {"id":"a","text":"przerzuty są najczęściej obecne już w chwili rozpoznania, a rokowanie jest gorsze niż w rakach niedrobnokomórkowych"},
     {"id":"b","text":"jest to nowotwór miejscowo złośliwy, który nigdy nie daje przerzutów"},
     {"id":"c","text":"rośnie bardzo wolno i pozostaje ograniczony do jednego segmentu płuca"},
     {"id":"d","text":"jest całkowicie niewrażliwy na leczenie systemowe"},
     {"id":"e","text":"zawsze udaje się go doszczętnie wyciąć chirurgicznie we wczesnym stadium"}
   ]'::jsonb,
 'a',
 $E$Chemioterapia jest podstawą leczenia raka drobnokomórkowego, ponieważ **przerzuty są najczęściej obecne już w chwili rozpoznania**, a rokowanie jest gorsze niż w rakach niedrobnokomórkowych. Szybki wzrost i wczesne rozsianie czynią leczenie chirurgiczne rzadko możliwym. Paradoksalnie jest on jednak chemiowrażliwy, co uzasadnia leczenie systemowe jako pierwszoplanowe.$E$,
 NULL, NULL, 'gen-2026-1', '19'),

('pat-nabl-072', 'PAT-NABL',
 'Komórka raka drobnokomórkowego płuca w obrazie mikroskopowym jest:',
 '[
     {"id":"a","text":"mała, limfocytopodobna (ok. dwukrotnie większa od limfocytu), z bardzo skąpą cytoplazmą"},
     {"id":"b","text":"duża, wielokątna, z obfitą jasną cytoplazmą bogatą w glikogen"},
     {"id":"c","text":"olbrzymia, wielojądrowa, o eozynochłonnej cytoplazmie"},
     {"id":"d","text":"sześcienna, z rąbkiem szczoteczkowym i jasnym jądrem"},
     {"id":"e","text":"wrzecionowata, układająca się w pęczki o palisadowym układzie"}
   ]'::jsonb,
 'a',
 $E$Komórka raka drobnokomórkowego jest **mała, limfocytopodobna (około dwukrotnie większa od limfocytu), z bardzo skąpą cytoplazmą** i hiperchromatycznym jądrem; komórki układają się w struktury lite, beleczkowe lub warstwowe, z centralną martwicą. Duża jasna komórka z glikogenem to obraz raka jasnokomórkowego nerki, a komórki olbrzymie wielojądrowe – kosmówczaka. Mały rozmiar i skąpa cytoplazma to klucz rozpoznania.$E$,
 NULL, NULL, 'gen-2026-1', '20'),

('pat-nabl-073', 'PAT-NABL',
 'Rak jasnokomórkowy nerki wywodzi się z:',
 '[
     {"id":"a","text":"nabłonka cewek nerkowych, różnicując się w kierunku kanalików proksymalnych"},
     {"id":"b","text":"nabłonka przejściowego miedniczki nerkowej"},
     {"id":"c","text":"komórek kłębuszka nerkowego (podocytów)"},
     {"id":"d","text":"komórek aparatu przykłębuszkowego"},
     {"id":"e","text":"torebki włóknistej nerki"}
   ]'::jsonb,
 'a',
 $E$Rak jasnokomórkowy nerki to **najczęstszy** typ histopatologiczny raka nerki, wywodzący się z **nabłonka cewek nerkowych, z różnicowaniem w kierunku kanalików proksymalnych**. Dotyczy dwukrotnie częściej mężczyzn w 6.–7. dekadzie życia. Nowotwory z nabłonka przejściowego miedniczki to raki urotelialne – odrębna jednostka o innej histogenezie i przebiegu.$E$,
 NULL, NULL, 'gen-2026-1', '21'),

('pat-nabl-074', 'PAT-NABL',
 'Charakterystyczna „jasność” cytoplazmy komórek raka jasnokomórkowego nerki wynika z obecności:',
 '[
     {"id":"a","text":"lipidów i glikogenu"},
     {"id":"b","text":"złogów amyloidu"},
     {"id":"c","text":"ziaren melaniny"},
     {"id":"d","text":"hemosyderyny"},
     {"id":"e","text":"śluzu obojętnego"}
   ]'::jsonb,
 'a',
 $E$Jasna cytoplazma komórek raka jasnokomórkowego nerki wynika z zawartości **lipidów i glikogenu**, które wypłukują się podczas obróbki preparatu, dając efekt „pustej”, jasnej cytoplazmy. Komórki są wielokątne, o wyraźnych błonach, a guz ma bogatą siateczkę naczyń. Ocena jąderka według klasyfikacji Fuhrmanna służy określeniu stopnia zaawansowania histopatologicznego.$E$,
 NULL, NULL, 'gen-2026-1', '22'),

('pat-nabl-075', 'PAT-NABL',
 'Typowy „pstry” wygląd raka jasnokomórkowego nerki na przekroju wynika z tego, że guz jest:',
 '[
     {"id":"a","text":"żółty i lity, z wylewami krwi, martwicą i ogniskami zwyrodnienia torbielowatego, otoczony pseudotorebką"},
     {"id":"b","text":"jednolicie szarobiały, twardy i wyraźnie otorebkowany"},
     {"id":"c","text":"galaretowaty i przejrzysty, wypełniony czystym śluzem"},
     {"id":"d","text":"zbudowany wyłącznie z jednorodnej tkanki tłuszczowej"},
     {"id":"e","text":"drobnoguzkowy, zwapniały i kredowobiały na całym przekroju"}
   ]'::jsonb,
 'a',
 $E$„Pstry” wygląd raka jasnokomórkowego nerki wynika z tego, że guz jest **żółty i lity, z wylewami krwi, martwicą i ogniskami zwyrodnienia torbielowatego, otoczony pseudotorebką**. Żółta barwa odpowiada zawartości lipidów w komórkach. Różnorodność tych elementów na przekroju daje charakterystyczną „pstrą” mozaikę, odróżniającą go od jednorodnych zmian łagodnych.$E$,
 NULL, NULL, 'gen-2026-1', '23'),

('pat-nabl-076', 'PAT-NABL',
 'Które z poniższych są czynnikami/stanami predysponującymi do raka jasnokomórkowego nerki?
A. zespół von Hippel-Lindau
B. palenie tytoniu i otyłość
C. stwardnienie guzowate',
 '[
     {"id":"a","text":"tylko A"},
     {"id":"b","text":"tylko B"},
     {"id":"c","text":"A i C"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"wszystkie: A, B i C"}
   ]'::jsonb,
 'e',
 $E$Wszystkie wymienione predysponują do raka jasnokomórkowego nerki: zespół **von Hippel-Lindau** (A), **palenie tytoniu i otyłość** (B) oraz **stwardnienie guzowate** (C). Do listy należą też nadciśnienie, przewlekła niewydolność nerek, nabyta choroba torbielowata i rodzinne występowanie. Tło genetyczne (vHL, stwardnienie guzowate) tłumaczy część przypadków rodzinnych i wieloogniskowych.$E$,
 NULL, NULL, 'gen-2026-1', '24'),

('pat-nabl-077', 'PAT-NABL',
 'Cechą mikroskopową nasieniaka (seminoma) jest obecność:',
 '[
     {"id":"a","text":"gniazd dużych, jednorodnych komórek o jasnej cytoplazmie, rozdzielonych włóknistymi przegrodami z licznymi limfocytami"},
     {"id":"b","text":"cytotrofoblastu i syncytiotrofoblastu bez podścieliska, z rozległą martwicą"},
     {"id":"c","text":"struktur gruczołowych wypełnionych koloidem z ciałkami piaszczakowatymi"},
     {"id":"d","text":"beleczek hepatocytopodobnych z ciałkami Mallory’ego"},
     {"id":"e","text":"tkanek pochodzących z trzech listków zarodkowych"}
   ]'::jsonb,
 'a',
 $E$Nasieniak – najczęstszy nowotwór germinalny jądra (50%) – mikroskopowo tworzy **gniazda dużych, jednorodnych komórek o jasnej/eozynochłonnej cytoplazmie, rozdzielone włóknistymi przegrodami z licznymi limfocytami** (czasem z grudkami chłonnymi). Bywa też reakcja ziarniniakowa. Obraz cyto- i syncytiotrofoblastu bez podścieliska to kosmówczak, a tkanki z trzech listków – potworniak.$E$,
 NULL, NULL, 'gen-2026-1', '25'),

('pat-nabl-078', 'PAT-NABL',
 'Markerem, który może być podwyższony w nasieniaku, jest m.in.:',
 '[
     {"id":"a","text":"fosfataza zasadowa łożyskowa (PLAP) oraz LDH"},
     {"id":"b","text":"antygen karcynoembrionalny (CEA)"},
     {"id":"c","text":"kalcytonina"},
     {"id":"d","text":"chromogranina A jako jedyny marker"},
     {"id":"e","text":"α-fetoproteina (AFP) w 100% przypadków"}
   ]'::jsonb,
 'a',
 $E$W nasieniaku może być podwyższona **fosfataza zasadowa łożyskowa (PLAP) oraz LDH**; u części chorych z komórkami syncytiotrofoblastycznymi bywa też nieznacznie podwyższone β-HCG. Charakterystyczne jest natomiast, że klasyczny nasieniak **nie** produkuje AFP – jej podwyższenie sugeruje inny składnik germinalny. CEA i kalcytonina są markerami innych nowotworów (jelito, rdzeniasty tarczycy).$E$,
 NULL, NULL, 'gen-2026-1', '26'),

('pat-nabl-079', 'PAT-NABL',
 'Które stwierdzenie najlepiej charakteryzuje kosmówczaka (choriocarcinoma)?',
 '[
     {"id":"a","text":"różnicuje się w kierunku trofoblastu, nie tworzy kosmków, a poziom β-HCG jest podwyższony w 100% przypadków"},
     {"id":"b","text":"różnicuje się w kierunku trofoblastu i zawsze tworzy prawidłowe kosmki łożyskowe"},
     {"id":"c","text":"jest łagodnym nowotworem germinalnym o bardzo dobrym rokowaniu"},
     {"id":"d","text":"wywodzi się z komórek cewek nerkowych i produkuje erytropoetynę"},
     {"id":"e","text":"nie wykazuje żadnej aktywności hormonalnej w surowicy"}
   ]'::jsonb,
 'a',
 $E$Kosmówczak to złośliwy nowotwór germinalny **różnicujący się w kierunku trofoblastu, BEZ tworzenia struktur kosmkowych**, z **podwyższonym β-HCG w 100% przypadków**. Brak kosmków odróżnia go od prawidłowej ciąży i zaśniadu mimo związku z trofoblastem. β-HCG służy do rozpoznania i monitorowania leczenia. Jest nowotworem wybitnie złośliwym, a nie łagodnym.$E$,
 NULL, NULL, 'gen-2026-1', '27'),

('pat-nabl-080', 'PAT-NABL',
 'Kosmówczak macicy daje przerzuty przede wszystkim drogą:',
 '[
     {"id":"a","text":"krwionośną, najczęściej do płuc"},
     {"id":"b","text":"chłonną, najczęściej do węzłów pachwinowych"},
     {"id":"c","text":"przez ciągłość, wyłącznie do pęcherza moczowego"},
     {"id":"d","text":"wzdłuż pni nerwowych miednicy"},
     {"id":"e","text":"przez płyn mózgowo-rdzeniowy"}
   ]'::jsonb,
 'a',
 $E$Kosmówczak szybko nacieka mięsień macicy i naczynia, dając przerzuty głównie drogą **krwionośną, najczęściej do płuc** (ok. 50%), dalej do pochwy, mózgu, nerki i wątroby; droga limfatyczna jest rzadsza. Często powstaje na podłożu zaśniadu groniastego. Kosmówczaki związane z ciążą, mimo skłonności do przerzutów, dobrze odpowiadają na chemioterapię.$E$,
 NULL, NULL, 'gen-2026-1', '28'),

('pat-nabl-081', 'PAT-NABL',
 'Obraz mikroskopowy kosmówczaka tworzą:',
 '[
     {"id":"a","text":"komórki odpowiadające cytotrofoblastowi i syncytiotrofoblastowi, bez podścieliska, z rozległą martwicą i wylewami krwi"},
     {"id":"b","text":"jednorodne komórki z podścieliskiem limfocytarnym i włóknistymi przegrodami"},
     {"id":"c","text":"prawidłowe kosmki łożyskowe pokryte nabłonkiem trofoblastu bez atypii"},
     {"id":"d","text":"gniazda bazaloidne z palisadą obwodową i szczeliną retrakcyjną"},
     {"id":"e","text":"struktury cewkowe z komórkami sygnetowatymi i jeziorami śluzu"}
   ]'::jsonb,
 'a',
 $E$Kosmówczak tworzą **komórki odpowiadające cytotrofoblastowi** (małe, prostokątne, anaplastyczne) **i syncytiotrofoblastowi** (olbrzymie, wielojądrowe, eozynochłonne), **bez podścieliska**, z dużą aktywnością mitotyczną oraz rozległą martwicą i wylewami krwi. Brak kosmków mimo związku z ciążą jest cechą definiującą. Podścielisko limfocytarne to nasieniak, a prawidłowe kosmki – materiał z poronienia, nie kosmówczak.$E$,
 NULL, NULL, 'gen-2026-1', '29'),

('pat-nabl-082', 'PAT-NABL',
 'Potworniak (teratoma) jest nowotworem germinalnym, który:',
 '[
     {"id":"a","text":"różnicuje się w tkanki somatyczne pochodzące z jednego lub kilku listków zarodkowych"},
     {"id":"b","text":"różnicuje się wyłącznie w kierunku trofoblastu, bez tworzenia kosmków"},
     {"id":"c","text":"wywodzi się z nabłonka cewek nerkowych proksymalnych"},
     {"id":"d","text":"jest zawsze złośliwy i nigdy nie przyjmuje postaci torbielowatej"},
     {"id":"e","text":"składa się wyłącznie z tkanki nabłonkowej jednego typu"}
   ]'::jsonb,
 'a',
 $E$Potworniak to nowotwór germinalny z pierwotnych komórek płciowych, **różnicujący się w tkanki somatyczne pochodzące z jednego lub kilku listków zarodkowych** (ekto-, endo- i mezodermy). Postać dojrzała (torbiel skórzasta) zawiera m.in. włosy, łój, a nawet zęby, i w jajniku jest zwykle łagodna. Różnicowanie w trzy listki odróżnia go od kosmówczaka (trofoblast) i nasieniaka (jednorodne komórki germinalne).$E$,
 NULL, NULL, 'gen-2026-1', '30');

-- PRZELICZ LICZNIK PAT-NABL (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-NABL' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
