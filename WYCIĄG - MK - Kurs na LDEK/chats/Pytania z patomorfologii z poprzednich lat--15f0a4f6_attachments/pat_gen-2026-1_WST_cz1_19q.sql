-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-WST (Zmiany wsteczne)
-- CZĘŚĆ 1/2 — 19 nowych pytań (pat-wst-037 … pat-wst-055)
-- Author: Claude            Date: 2026-06-12
-- Źródło merytoryczne: Skrypt SUM "Podstawy patomorfologii" (red. Drozdzowska, Ziora),
--                      rozdz. III "Zmiany wsteczne" (Sonia Adamus).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-19).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-WST max = 036) → start 037, brak kolizji.
-- POLITYKA: wyjaśnienia BEZ odwołań do liter opcji; kombinacje → numery stwierdzeń.
-- ZRÓŻNICOWANE TYPY: dokończ, wprost, negatywne, kombinacje cyfr, "A i B prawidłowe", combo.
-- Walidacja: klucz 4/4/4/4/3, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów z 36 WST.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-WST', 'stoma-patologia', 'Zmiany wsteczne', 2, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-wst-037', 'PAT-WST',
 'Które ze zjawisk jądrowych NIE jest morfologicznym wykładnikiem martwicy komórki?',
 '[
     {"id":"a","text":"piknoza, czyli obkurczenie i kondensacja jądra"},
     {"id":"b","text":"nasilona aktywność mitotyczna z prawidłowymi podziałami"},
     {"id":"c","text":"karioliza, czyli rozpuszczenie i zanik jądra"},
     {"id":"d","text":"karioreksja, czyli rozpad jądra na fragmenty"},
     {"id":"e","text":"utrata barwliwości i homogenizacja jądra"}
   ]'::jsonb,
 'b',
 $E$Martwica komórki znajduje odbicie w trzech klasycznych zmianach jądra: **piknozie** (obkurczenie i kondensacja chromatyny), **karioreksji** (rozpad jądra na fragmenty) i **kariolizie** (rozpuszczenie jądra przez enzymy). Towarzyszy temu utrata barwliwości i przekształcenie komórki w jednolitą, trudno barwiącą się masę. **Nasilona mitoza** świadczy o aktywnym podziale żywej komórki, a nie o jej śmierci – jest więc przeciwieństwem martwicy.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-wst-038', 'PAT-WST',
 'Martwica skrzepowa (denaturacyjna) jest typowa dla:',
 '[
     {"id":"a","text":"zawału mózgu i wirusowego zapalenia wątroby"},
     {"id":"b","text":"dna wrzodu trawiennego żołądka i dwunastnicy"},
     {"id":"c","text":"ognisk rozmiękania w obrębie istoty białej mózgu"},
     {"id":"d","text":"zawałów narządów miąższowych z wyjątkiem mózgu"},
     {"id":"e","text":"ropni i innych zmian o charakterze zapalenia ropnego"}
   ]'::jsonb,
 'd',
 $E$**Martwica skrzepowa (denaturacyjna)** powstaje przy przewadze **denaturacji białek** nad ich rozpuszczaniem i jest typowa dla **zawałów wszystkich narządów poza mózgiem** (serce, nerka, śledziona). Jej szczególne postacie to martwica serowata, woskowa i enzymatyczna tkanki tłuszczowej Balsera. Przeciwieństwem jest **martwica rozpływna** (przewaga autolizy i heterolizy) – w zawale mózgu, wirusowym zapaleniu wątroby, na dnie wrzodu i w zapaleniach ropnych.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-wst-039', 'PAT-WST',
 'Apoptoza różni się od martwicy tym, że:',
 '[
     {"id":"a","text":"jest programowaną śmiercią pojedynczych komórek bez odczynu zapalnego"},
     {"id":"b","text":"zawsze obejmuje rozległe pola tkanki z nasilonym naciekiem zapalnym"},
     {"id":"c","text":"jest wynikiem nagłego niedokrwienia dużego obszaru narządu"},
     {"id":"d","text":"prowadzi do pęknięcia błony komórkowej i wylania zawartości komórki"},
     {"id":"e","text":"dotyczy wyłącznie komórek nowotworowych w guzach złośliwych"}
   ]'::jsonb,
 'a',
 $E$**Apoptoza** to **programowana śmierć pojedynczych komórek**, przebiegająca bez odczynu zapalnego – komórka obkurcza się, a jej fragmenty (ciałka apoptotyczne) są sprzątane przez sąsiednie komórki i makrofagi z zachowaniem ciągłości błony. **Martwica** przeciwnie: jest nagłą śmiercią grupy komórek z rozpadem błon, wylaniem zawartości i wtórnym zapaleniem. Apoptoza pełni ważne role fizjologiczne (rozwój, eliminacja komórek uszkodzonych).$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-wst-040', 'PAT-WST',
 'Zwyrodnienie (degeneratio) definiuje się jako:',
 '[
     {"id":"a","text":"miejscową, nagłą śmierć komórek w żywym organizmie"},
     {"id":"b","text":"zmniejszenie miąższu narządu po osiągnięciu prawidłowego rozwoju"},
     {"id":"c","text":"powiększenie narządu wskutek wzrostu liczby jego komórek"},
     {"id":"d","text":"powstanie patologicznej jamy o łącznotkankowej ścianie"},
     {"id":"e","text":"pojawienie się w komórkach lub macierzy substancji fizjologicznie tam nieobecnych"}
   ]'::jsonb,
 'e',
 $E$**Zwyrodnienie** to stan, w którym w komórkach lub macierzy międzykomórkowej **pojawiają się substancje fizjologicznie tam nieobecne** (albo obecne śladowo), bądź dochodzi do niedoboru składników i nieprawidłowego składu chemicznego tkanki. Zwyrodnienia dzieli się wg gromadzącej się substancji na tłuszczowe, węglowodanowe, białkowe, wodne i mineralne. Nagła śmierć komórek to martwica, a utrata miąższu – zanik.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-wst-041', 'PAT-WST',
 'Zaznacz zestaw zawierający wyłącznie PRAWDZIWE stwierdzenia o zaniku (atrophia):
1. zanik to zmniejszenie komórek i narządów po osiągnięciu prawidłowego rozwoju
2. może być zarówno fizjologiczny, jak i patologiczny
3. długotrwałe unieruchomienie kończyny powoduje zanik z bezczynności
4. nadczynność narządu jest typową przyczyną jego zaniku
5. zanik z ucisku rozwija się m.in. w nerce w przebiegu wodonercza',
 '[
     {"id":"a","text":"1, 2, 4"},
     {"id":"b","text":"2, 3, 4"},
     {"id":"c","text":"1, 2, 3, 5"},
     {"id":"d","text":"1, 3, 4, 5"},
     {"id":"e","text":"2, 4, 5"}
   ]'::jsonb,
 'c',
 $E$Prawdziwe są stwierdzenia **1, 2, 3 i 5**: zanik to utrata miąższu po osiągnięciu dojrzałości, bywa fizjologiczny lub patologiczny, unieruchomienie daje zanik z bezczynności, a wodonercze – zanik z ucisku. Fałszywe jest **4** – etiologicznie wyróżnia się zaniki z wyniszczenia, bezczynności, niedożywienia, nerwowy i z ucisku, natomiast **nadczynność** narządu prowadzi raczej do jego przerostu lub rozrostu, a nie zaniku.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-wst-042', 'PAT-WST',
 'Zwapnienie przerzutowe różni się od dystroficznego tym, że:',
 '[
     {"id":"a","text":"występuje przy podwyższonym stężeniu wapnia w surowicy, w prawidłowych tkankach"},
     {"id":"b","text":"odkłada się wyłącznie w obrębie blaszek miażdżycowych dużych tętnic"},
     {"id":"c","text":"powstaje w tkankach martwiczych przy prawidłowym stężeniu wapnia"},
     {"id":"d","text":"dotyczy tylko złogów wokół pasożytów i w starych ogniskach gruźliczych"},
     {"id":"e","text":"jest gromadzeniem żelaza, a nie wapnia, w narządach miąższowych"}
   ]'::jsonb,
 'a',
 $E$**Zwapnienie przerzutowe** odkłada się w **tkankach prawidłowych** (najczęściej płuca, nerki, żołądek) i wiąże się z **podwyższonym stężeniem wapnia zjonizowanego** w surowicy – np. w nadczynności przytarczyc lub nowotworach złośliwych z hiperkalcemią. **Zwapnienie dystroficzne** powstaje w tkankach **zmienionych patologicznie** (blaszki miażdżycowe, ogniska martwicy, pasożyty) przy **prawidłowym** stężeniu wapnia. Decydujące jest więc kryterium kalcemii i stanu tkanki.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-wst-043', 'PAT-WST',
 'Amyloid AA, gromadzący się w amyloidozie wtórnej, powstaje przede wszystkim w przebiegu:',
 '[
     {"id":"a","text":"szpiczaka plazmocytowego i chłoniaków"},
     {"id":"b","text":"długotrwałej dializoterapii nerkozastępczej"},
     {"id":"c","text":"fizjologicznego procesu starzenia się serca"},
     {"id":"d","text":"przewlekłych zapaleń, takich jak RZS, gruźlica czy choroba Crohna"},
     {"id":"e","text":"dziedzicznej mutacji genu transtyretyny"}
   ]'::jsonb,
 'd',
 $E$Amyloid **AA** gromadzi się w **amyloidozie wtórnej** towarzyszącej **przewlekłym zapaleniom** – reumatoidalnemu zapaleniu stawów, przewlekłemu zapaleniu kości i szpiku, gruźlicy, wrzodziejącemu zapaleniu jelita grubego i chorobie Leśniowskiego-Crohna. Jego prekursorem jest białko ostrej fazy SAA, produkowane w wątrobie pod wpływem cytokin (IL-6, IL-1). Najgroźniejszą lokalizacją złogów są **nerki**, prowadzące szybko do niewydolności.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-wst-044', 'PAT-WST',
 'Amyloidoza Aβ2m o lokalizacji kostno-stawowej, której pierwszym objawem bywa zespół cieśni nadgarstka, jest następstwem:',
 '[
     {"id":"a","text":"przewlekłego reumatoidalnego zapalenia stawów"},
     {"id":"b","text":"długotrwałej dializoterapii (prekursorem jest β2-mikroglobulina)"},
     {"id":"c","text":"szpiczaka plazmocytowego z gammapatią monoklonalną"},
     {"id":"d","text":"fizjologicznego starzenia z odkładaniem amyloidu w sercu"},
     {"id":"e","text":"dziedzicznej mutacji genu kodującego transtyretynę"}
   ]'::jsonb,
 'b',
 $E$**Amyloidoza Aβ2m** rozwija się jako powikłanie **długotrwałej dializoterapii** – prekursorem amyloidu jest **β2-mikroglobulina**, której nerki nie usuwają, a błony dializacyjne nie filtrują. Złogi odkładają się w układzie kostno-stawowym, dając zespół cieśni nadgarstka (zwykle pierwszy objaw), ból i obrzęk stawów oraz patologiczne złamania. To odróżnia ją od amyloidozy wtórnej (AA), pierwotnej (AL) i rodzinnej (ATTR).$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-wst-045', 'PAT-WST',
 'W rutynowym badaniu amyloidu w mikroskopie świetlnym i polaryzacyjnym charakterystyczne jest, że:',
 '[
     {"id":"a","text":"barwi się hematoksyliną na intensywnie niebiesko i nie wykazuje dwójłomności"},
     {"id":"b","text":"jest widoczny wyłącznie w mikroskopie elektronowym jako ziarnistości"},
     {"id":"c","text":"w barwieniu czerwienią Kongo daje jabłkowozieloną dwójłomność w świetle spolaryzowanym"},
     {"id":"d","text":"wybarwia się czernią sudanową, typową dla złogów tłuszczu"},
     {"id":"e","text":"reaguje dodatnio z błękitem pruskim, jak złogi żelaza"}
   ]'::jsonb,
 'c',
 $E$Amyloid wybarwia się wybiórczo **czerwienią Kongo** (lub Sirius Red) na kolor pomarańczowoczerwony, a w **świetle spolaryzowanym** wykazuje charakterystyczną **jabłkowozieloną dwójłomność** – to klasyczne kryterium rozpoznania. W rutynowym barwieniu H-E tworzy różowe, bezpostaciowe złogi pozakomórkowe. Czerń sudanowa wykrywa tłuszcze, a błękit pruski – żelazo, więc nie dotyczą amyloidu.$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-wst-046', 'PAT-WST',
 'Stłuszczenie wielkokropelkowe hepatocytów, typowe m.in. dla nadużywania alkoholu, w obrazie mikroskopowym cechuje się tym, że:',
 '[
     {"id":"a","text":"jądra hepatocytów pozostają położone centralnie, a tłuszcz tworzy drobne wodniczki"},
     {"id":"b","text":"hepatocyty wypełniają złogi amyloidu uciskające przestrzenie Dissego"},
     {"id":"c","text":"jądra hepatocytów są zepchnięte na obwód przez dużą kroplę tłuszczu"},
     {"id":"d","text":"w cytoplazmie gromadzą się ciemnoniebieskie złogi fosforanu wapnia"},
     {"id":"e","text":"komórki ulegają martwicy serowatej z chromatynowym pyłem"}
   ]'::jsonb,
 'c',
 $E$W stłuszczeniu **wielkokropelkowym** pojedyncza duża kropla trójglicerydów wypełnia hepatocyt i **spycha jądro na obwód** komórki – typowe dla alkoholu, WZW typu C czy choroby Wilsona. W postaci **drobnokropelkowej** (np. ostre stłuszczenie ciężarnych, zespół Reye’a, zespół HELLP) liczne drobne wodniczki otaczają centralnie położone jądro. Klinicznie stłuszczenie ma znaczenie, gdy obejmuje ponad połowę narządu.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-wst-047', 'PAT-WST',
 'Stłuszczenie drobnokropelkowe wątroby jest charakterystyczne dla:',
 '[
     {"id":"a","text":"ostrego stłuszczenia ciężarnych, zespołu Reye’a i zespołu HELLP"},
     {"id":"b","text":"wieloletniego nadużywania alkoholu etylowego"},
     {"id":"c","text":"przewlekłego zakażenia wirusem zapalenia wątroby typu C"},
     {"id":"d","text":"choroby Wilsona z gromadzeniem miedzi w wątrobie"},
     {"id":"e","text":"otyłości i przewlekłej cukrzycy typu 2"}
   ]'::jsonb,
 'a',
 $E$Stłuszczenie **drobnokropelkowe** wiąże się z ostrym, ciężkim uszkodzeniem metabolizmu mitochondrialnego – występuje w **ostrym stłuszczeniu wątroby ciężarnych, zespole Reye’a i zespole HELLP**, a także przy niektórych lekach (walproinian, leki antyretrowirusowe). Postać **wielkokropelkowa** dominuje natomiast w alkoholowej chorobie wątroby, WZW typu C, chorobie Wilsona i w stłuszczeniu metabolicznym. Postać drobnokropelkowa bywa stanem zagrożenia życia.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-wst-048', 'PAT-WST',
 'W mechanizmie martwicy tkanki tłuszczowej Balsera nierozpuszczalne złogi nadające ogniskom charakterystyczny wygląd powstają wskutek:',
 '[
     {"id":"a","text":"denaturacji białek osocza pod wpływem niskiego pH otoczenia"},
     {"id":"b","text":"odkładania amyloidu w obrębie zrazików tkanki tłuszczowej"},
     {"id":"c","text":"gromadzenia hemosyderyny uwolnionej z rozpadłych erytrocytów"},
     {"id":"d","text":"zmydlenia kwasów tłuszczowych z wytworzeniem nierozpuszczalnych mydeł wapniowych"},
     {"id":"e","text":"wytrącania kryształów cholesterolu w cieniach komórek tłuszczowych"}
   ]'::jsonb,
 'd',
 $E$W martwicy Balsera enzymy trzustkowe (zwłaszcza **lipaza**) rozkładają tłuszcze na kwasy tłuszczowe i glicerol; kwasy te ulegają **zmydleniu**, tworząc mydła sodowe, potasowe (rozpuszczalne, wchłaniane) oraz **wapniowe – nierozpuszczalne**, które pozostają, nadając ogniskom szarożółty, obłoczkowaty wygląd. Zjawisko występuje najczęściej w **ostrym krwotocznym zapaleniu trzustki**. Mikroskopowo widać cienie komórek tłuszczowych i bladoróżowe masy mydeł.$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-wst-049', 'PAT-WST',
 'Martwica serowata (necrosis caseosa) w obrazie makroskopowym:',
 '[
     {"id":"a","text":"ma wygląd płynnej, rozmiękłej treści wypełniającej jamę"},
     {"id":"b","text":"przypomina ser twarogowy: jest szarobiała, krucha i matowa"},
     {"id":"c","text":"tworzy lśniące, woskowe pasma w obrębie mięśni szkieletowych"},
     {"id":"d","text":"jest ciemnowiśniowym ogniskiem przepojonym wynaczynioną krwią"},
     {"id":"e","text":"stanowi twardą, wapniejącą blaszkę w ścianie dużej tętnicy"}
   ]'::jsonb,
 'b',
 $E$**Martwica serowata** swą nazwę zawdzięcza wyglądowi makroskopowemu **przypominającemu ser twarogowy** – tkanka jest szarobiała, matowa, krucha i kauczukowata. Mikroskopowo to drobnoziarnista, silnie eozynochłonna masa z „chromatynowym pyłem” po rozpadłych jądrach. Jest szczególną postacią martwicy skrzepowej, klasyczną dla **gruźlicy** oraz niektórych nowotworów złośliwych.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-wst-050', 'PAT-WST',
 'Rozedma typu całego zrazika (panacinarna), zajmująca jednolicie zraziki u podstawy płuc, jest szczególnie związana z:',
 '[
     {"id":"a","text":"przewlekłym paleniem tytoniu i zajęciem górnych płatów"},
     {"id":"b","text":"wtłoczeniem powietrza do tkanki śródmiąższowej pod wysokim ciśnieniem"},
     {"id":"c","text":"wrodzonym niedoborem α1-antytrypsyny"},
     {"id":"d","text":"chirurgicznym usunięciem płata z rozdęciem płuca pozostałego"},
     {"id":"e","text":"uwięźnięciem powietrza za guzem lub ciałem obcym w oskrzelu"}
   ]'::jsonb,
 'c',
 $E$Rozedma **typu całego zrazika (panacinarna)** jednolicie powiększa zraziki, lokalizuje się typowo **u podstawy płuc** i jest klasycznie związana z **niedoborem α1-antytrypsyny** – brak inhibitora proteaz sprzyja niszczeniu przegród pęcherzykowych. Postać **środkowej części zrazika** dominuje u palaczy i zajmuje górne płaty. Rozedma to w istocie zanik miąższu z przerwaniem ścian pęcherzyków, zwiększający opór w krążeniu płucnym.$E$,
 NULL, NULL, 'gen-2026-1', '14'),

('pat-wst-051', 'PAT-WST',
 'Rozedma płuc w ujęciu patomorfologicznym jest przykładem:',
 '[
     {"id":"a","text":"przerostu miąższu płuca wskutek wzmożonej pracy oddechowej"},
     {"id":"b","text":"metaplazji nabłonka oddechowego w nabłonek wielowarstwowy płaski"},
     {"id":"c","text":"zwyrodnienia tłuszczowego komórek nabłonka pęcherzyków"},
     {"id":"d","text":"przewlekłego zapalenia wytwórczego z włóknieniem przegród"},
     {"id":"e","text":"zaniku miąższu płuca wskutek uszkodzenia i przerwania ścian pęcherzyków"}
   ]'::jsonb,
 'e',
 $E$Rozedma to **zanik miąższu płuca** powstały wskutek **uszkodzenia i przerwania ścian pęcherzyków płucnych** – stąd jej miejsce wśród zmian wstecznych. Prowadzi do wzrostu objętości płuc, spadku objętości oddechowej i wzrostu oporu w krążeniu płucnym z obciążeniem prawej komory. Mikroskopowo widać workowate przestrzenie powietrzne, ścieńczałe przegrody i porozrywane ściany pęcherzyków („kolce”).$E$,
 NULL, NULL, 'gen-2026-1', '15'),

('pat-wst-052', 'PAT-WST',
 'Torbiel rzekoma (pseudocystis) różni się od torbieli prawdziwej tym, że:',
 '[
     {"id":"a","text":"jej ściana od strony światła nie jest wysłana nabłonkiem"},
     {"id":"b","text":"jej światło jest zawsze wypełnione wyłącznie powietrzem"},
     {"id":"c","text":"powstaje jedynie w obrębie tkanki kostnej szczęki i żuchwy"},
     {"id":"d","text":"jej ściana jest zbudowana z dojrzałego nabłonka gruczołowego"},
     {"id":"e","text":"nigdy nie zawiera płynnej ani galaretowatej treści"}
   ]'::jsonb,
 'a',
 $E$**Torbiel rzekoma (pseudocystis)** to patologiczna jama, której ściana **od strony światła NIE jest wysłana nabłonkiem** – w odróżnieniu od torbieli **prawdziwej**, mającej wyściółkę nabłonkową. Obie mają łącznotkankową ścianę i płynną lub galaretowatą treść; częste lokalizacje to skóra, nerki, jajniki i jama ustna. Obecność lub brak nabłonka jest kryterium rozróżniającym oba typy.$E$,
 NULL, NULL, 'gen-2026-1', '16'),

('pat-wst-053', 'PAT-WST',
 'Wskaż zdanie PRAWDZIWE dotyczące różnicy między nadżerką a wrzodem:',
 '[
     {"id":"a","text":"nadżerka sięga głębiej niż wrzód, aż do błony surowiczej narządu"},
     {"id":"b","text":"nadżerka nie przekracza błony podstawnej nabłonka, a wrzód sięga poza blaszkę mięśniową błony śluzowej"},
     {"id":"c","text":"wrzód dotyczy wyłącznie nabłonka powierzchniowego błony śluzowej"},
     {"id":"d","text":"nadżerka i wrzód to synonimy określające ten sam typ ubytku"},
     {"id":"e","text":"wrzód goi się bez śladu, a nadżerka zawsze pozostawia bliznę"}
   ]'::jsonb,
 'b',
 $E$**Nadżerka (erosio)** to powierzchowny ubytek nabłonka błony śluzowej, **nieprzekraczający błony podstawnej**, gojący się bez blizny. **Wrzód (ulcus)** to głębszy, ograniczony ubytek **sięgający poza blaszkę mięśniową błony śluzowej**, z martwicą i naciekiem zapalnym w otoczeniu, który goi się z bliznowaceniem. Decyduje więc głębokość ubytku względem warstw ściany. W żołądku częstą przyczyną wrzodu jest zakażenie Helicobacter pylori i NLPZ.$E$,
 NULL, NULL, 'gen-2026-1', '17'),

('pat-wst-054', 'PAT-WST',
 'Amyloidoza starcza typowo cechuje się odkładaniem złogów amyloidu przede wszystkim w:',
 '[
     {"id":"a","text":"kłębuszkach nerkowych z szybką niewydolnością nerek"},
     {"id":"b","text":"układzie kostno-stawowym z zespołem cieśni nadgarstka"},
     {"id":"c","text":"mięśniu sercowym osób w 8.–9. dekadzie życia"},
     {"id":"d","text":"przewodach ślinowych i pęcherzykach surowiczych ślinianek"},
     {"id":"e","text":"obwodowych nerwach czuciowych kończyn dolnych"}
   ]'::jsonb,
 'c',
 $E$**Amyloidoza starcza** dotyczy zwykle osób w **8.–9. dekadzie życia**, a złogi amyloidu gromadzą się typowo w **sercu**, mogąc upośledzać jego czynność. Zajęcie nerek jest charakterystyczne dla amyloidozy wtórnej, układu kostno-stawowego – dla postaci dializacyjnej (Aβ2m), a neuropatia kończyn dolnych – dla rodzinnej (ATTR). Lokalizacja narządowa pozwala wstępnie różnicować typ amyloidozy.$E$,
 NULL, NULL, 'gen-2026-1', '18'),

('pat-wst-055', 'PAT-WST',
 'Które stwierdzenia dotyczące martwicy są PRAWIDŁOWE?
1. martwica rozpływna powstaje przy przewadze autolizy i heterolizy
2. zawał mózgu prowadzi do martwicy rozpływnej
3. martwica serowata jest szczególną postacią martwicy rozpływnej
4. martwica skrzepowa wynika z przewagi denaturacji białek',
 '[
     {"id":"a","text":"tylko 1 i 4"},
     {"id":"b","text":"1, 2 i 4"},
     {"id":"c","text":"tylko 2 i 3"},
     {"id":"d","text":"1, 3 i 4"},
     {"id":"e","text":"wszystkie cztery"}
   ]'::jsonb,
 'b',
 $E$Prawidłowe są stwierdzenia **1, 2 i 4**: martwica rozpływna powstaje przy przewadze autolizy i heterolizy, zawał mózgu daje martwicę rozpływną, a martwica skrzepowa wynika z denaturacji białek. Fałszywe jest **3** – martwica serowata jest szczególną postacią martwicy **skrzepowej (denaturacyjnej)**, nie rozpływnej, mimo że makroskopowo wygląda na „rozmiękłą”.$E$,
 NULL, NULL, 'gen-2026-1', '19');

-- PRZELICZ LICZNIK PAT-WST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-WST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
