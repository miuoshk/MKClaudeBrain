-- ============================================================
-- BATCH: e_ort_2026/1 · ORT-04
-- 13 pytań · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ORT-04 (13 pytań) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ORT-04'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Oceń poprawność stwierdzeń dotyczących założeń klasyfikacji Angle'a:

1) klasyfikację opisano w 1988 roku
2) za klucz okluzji przyjęto pierwsze stałe zęby trzonowe dolne
3) autor wyróżnił cztery klasy zwarciowe
4) założono, że pozycja zębów kluczowych zmienia się wraz ze wzrostem podstawy kostnej
5) klasyfikacja została zastąpiona przez system sześciu kluczy Andrewsa$S$, $S$[{"id": "a", "text": "żadne z wymienionych"}, {"id": "b", "text": "tylko 5"}, {"id": "c", "text": "1, 3 i 4"}, {"id": "d", "text": "tylko 4"}, {"id": "e", "text": "2 i 4"}]$S$, 'a', $E$Wszystkie pozycje są fałszywe. Klasyfikację opisano w **1899 roku**, a kluczem okluzji są pierwsze stałe zęby trzonowe **górne**, o których Angle założył, że mają **niezmienną pozycję** w stosunku do podstawy kostnej — dlatego zmiana wzajemnego ułożenia szóstek odbija dysproporcję w położeniu szczęk. Autor wyróżnił **trzy** klasy: I, II i III. Andrews wprowadził poprawki i sześć kluczy prawidłowego zgryzu, ale klasyfikacja Angle'a **nie została zastąpiona** — według Grabera żadna inna nie zastąpiła jej w odniesieniu do relacji przednio-tylnych.$E$),
    (2, $S$Oceń poprawność stwierdzeń dotyczących II klasy Angle'a:

1) guzek policzkowy przedni górnej szóstki wpada między drugi ząb przedtrzonowy a pierwszy trzonowy dolny
2) dolny łuk zębowy jest cofnięty względem górnego o szerokość guzka
3) w grupie II zęby sieczne górne są wychylone, co zwiększa nagryz poziomy
4) w tendencji do II klasy cofnięcie wynosi połowę szerokości guzka
5) w grupie I zęby sieczne górne są ustawione prawidłowo lub wychylone$S$, $S$[{"id": "a", "text": "tylko 5"}, {"id": "b", "text": "2, 3, 4 i 5"}, {"id": "c", "text": "1, 2, 4 i 5"}, {"id": "d", "text": "1, 2, 3 i 4"}, {"id": "e", "text": "4 i 5"}]$S$, 'c', $E$W II klasie guzek policzkowy przedni górnej szóstki wpada w przestrzeń **między drugim zębem przedtrzonowym a pierwszym trzonowym dolnym**, przez co dolny łuk jest cofnięty o **szerokość guzka**; w tendencji do II klasy guzek pokrywa pierwszy guzek policzkowy dolnej szóstki, czyli cofnięcie wynosi **połowę** tej szerokości. Podział na grupy dotyczy zębów siecznych: w **grupie I** są ustawione prawidłowo lub wychylone, co zwiększa nagryz poziomy. Fałszywy jest opis grupy II — tam zęby sieczne górne są **przechylone**, boczne mogą być wychylone i dowargowo obrócone, nagryz pionowy bywa pogłębiony, a poziomy normalny lub zmniejszony.$E$),
    (3, $S$Wskaż prawidłowy opis zwarcia w III klasie Angle'a:$S$, $S$[{"id": "a", "text": "guzek policzkowy przedni górnej szóstki wpada w przednią bruzdę międzyguzkową dolnej szóstki"}, {"id": "b", "text": "guzek policzkowy przedni górnej szóstki pokrywa pierwszy guzek policzkowy dolnej szóstki"}, {"id": "c", "text": "guzek policzkowy przedni górnej szóstki wpada między drugi przedtrzonowiec a pierwszy trzonowiec dolny"}, {"id": "d", "text": "guzek policzkowy przedni górnej szóstki wpada w bruzdę między drugim a trzecim guzkiem policzkowym dolnej szóstki"}, {"id": "e", "text": "guzek policzkowy tylny górnej szóstki wpada w bruzdę między pierwszym a drugim guzkiem policzkowym dolnej szóstki, a dolny łuk jest cofnięty o połowę szerokości guzka"}]$S$, 'd', $E$W III klasie guzek policzkowy przedni pierwszego górnego trzonowca wpada w bruzdę **między drugim a trzecim guzkiem policzkowym** dolnej szóstki, czyli dalej ku tyłowi niż w klasie I. Dolny łuk jest wówczas ustawiony **do przodu** względem górnego o szerokość guzka, a zęby sieczne dolne stoją przed górnymi przy ujemnym nagryzie poziomym. Wpadanie w **przednią bruzdę międzyguzkową** opisuje klasę I, przestrzeń między drugim przedtrzonowcem a szóstką — klasę II, a pokrycie pierwszego guzka policzkowego — tendencję do II klasy. Wszystkie cztery opisy różnią się wyłącznie punktem odniesienia na dolnej szóstce.$E$),
    (4, $S$Pacjent 14 lat: brak zawiązka drugiego zęba przedtrzonowego w żuchwie po stronie prawej, pierwszy stały trzonowiec dolny przewędrował do przodu, klinicznie stwierdza się po tej stronie III klasę Angle'a. Postępowaniem diagnostycznym z wyboru jest:$S$, $S$[{"id": "a", "text": "rozpoznanie III klasy szkieletowej i skierowanie do leczenia chirurgicznego"}, {"id": "b", "text": "przyjęcie klasy kłowej jako jedynego kryterium rozpoznania"}, {"id": "c", "text": "rekonstrukcja położenia pierwszych zębów trzonowych podczas analizy modeli"}, {"id": "d", "text": "uznanie klasyfikacji Angle'a za nieprzydatną i oparcie diagnozy wyłącznie na kącie ANB"}, {"id": "e", "text": "rozpoznanie tendencji do III klasy z powodu połowicznego przemieszczenia"}]$S$, 'c', $E$Klasyfikacja Angle'a staje się **zawodna**, gdy z powodu braku zawiązka drugiego przedtrzonowca albo wczesnej utraty zęba mlecznego pierwszy stały trzonowiec przewędrował do przodu i ustawił się w **klasie pozornej**, niebędącej odbiciem jego uprzedniej pozycji względem bazy kostnej. Aby ustalić klasę rzeczywistą, podczas analizy modeli przeprowadza się **rekonstrukcję położenia** pierwszych zębów trzonowych. Rozpoznanie klasy szkieletowej na tej podstawie byłoby błędem, bo obraz zwarciowy jest artefaktem wędrówki zęba. Klasyfikacja nie staje się przez to nieprzydatna — wymaga jedynie korekty pomiaru.$E$),
    (5, $S$Prawidłowym opisem I klasy kłowej jest stwierdzenie, że kieł górny wpada w zagłębienie utworzone na styku:$S$, $S$[{"id": "a", "text": "kła dolnego i pierwszego przedtrzonowca"}, {"id": "b", "text": "kła dolnego oraz zęba siecznego bocznego"}, {"id": "c", "text": "pierwszego i drugiego zęba przedtrzonowego"}, {"id": "d", "text": "drugiego przedtrzonowego i pierwszego trzonowego"}, {"id": "e", "text": "zębów siecznych przyśrodkowego i bocznego"}]$S$, 'a', $E$W **I klasie kłowej** kieł górny wpada w zagłębienie utworzone na styku **kła dolnego i pierwszego zęba przedtrzonowego**. Przesunięcie punktu odniesienia o jedną pozycję do przodu — na styk kła dolnego z zębem siecznym bocznym — opisuje **II klasę kłową**, a o jedną do tyłu, na styk pierwszego i drugiego przedtrzonowca, **III klasę kłową**. Trzy definicje różnią się więc wyłącznie sąsiedztwem, w które trafia kieł górny. Klasyfikacja kłów powstała jako **uzupełnienie** klasyfikacji Angle'a, a mniejsze przemieszczenia określa się ułamkiem, na przykład 1/2 czy 1/4 danej klasy.$E$),
    (6, $S$Wskaż stwierdzenie, które nie odpowiada charakterystyce zgryzu prostego:$S$, $S$[{"id": "a", "text": "brzegi zębów siecznych dolnych kontaktują z brzegami górnych"}, {"id": "b", "text": "jest postacią pośrednią między zgryzem głębokim a otwartym"}, {"id": "c", "text": "przy zachowanym zaguzkowaniu w bokach uważany jest za prawidłowy"}, {"id": "d", "text": "nie występuje w nim szpara niedogryzowa"}, {"id": "e", "text": "jego uzyskanie w leczeniu przodozgryzu oznacza wyleczenie wady"}]$S$, 'e', $E$Zgryz prosty to postać **pośrednia**: brzegi zębów siecznych dolnych kontaktują z brzegami górnych, więc nie ma ani zwiększonego nagryzu pionowego, ani szpary niedogryzowej. Przy zachowaniu prawidłowego zaguzkowania w odcinkach bocznych uznaje się go za **prawidłowy**. Nie wolno go jednak utożsamiać z wyleczeniem: osiągnięcie zgryzu prostego w leczeniu **przodozgryzów czy zgryzów otwartych** nie jest wyleczeniem, ponieważ **grozi nawrotem** nieprawidłowości. To rozróżnienie ma bezpośrednie znaczenie przy planowaniu zakresu leczenia i retencji.$E$),
    (7, $S$Oceń poprawność stwierdzeń dotyczących nagryzu pionowego:

1) określa pionowe relacje zębów siecznych
2) za prawidłową głębokość uważa się przykrywanie dolnych siecznych przez górne w 1/3 wysokości
3) niektórzy autorzy uznają za normę przykrywanie w 1/2 wysokości
4) w zgryzach otwartych występuje ujemny nagryz pionowy
5) mierzy się go w zwarciu od ściany wargowej dolnego siekacza do brzegu siecznego górnego$S$, $S$[{"id": "a", "text": "tylko 5"}, {"id": "b", "text": "1, 2, 3 i 4"}, {"id": "c", "text": "2, 3, 4 i 5"}, {"id": "d", "text": "1, 3 i 4"}, {"id": "e", "text": "1, 2, 3 i 5"}]$S$, 'b', $E$Nagryz pionowy (*overbite*) określa **pionowe** relacje zębów siecznych; za prawidłową głębokość uznaje się przykrywanie dolnych siecznych przez górne w **1/3** ich wysokości, a niektórzy autorzy dopuszczają jako normę — jako wyraz zmian ewolucyjnych — przykrywanie w **1/2**. W zgryzach otwartych zjawisko jest odwrotne: pojawia się szpara niedogryzowa, nazywana **ujemnym nagryzem pionowym**. Fałszywy jest natomiast opis pomiaru — podany sposób dotyczy nagryzu **poziomego**. Nagryz pionowy mierzy się od rzutu brzegu siecznego przyśrodkowego górnego na ścianę wargową zęba dolnego i stąd do brzegu siecznego tego zęba.$E$),
    (8, $S$Zakres kąta ANB wskazujący na I klasę szkieletową wynosi:$S$, $S$[{"id": "a", "text": "od 4 do 8 stopni"}, {"id": "b", "text": "poniżej 0 stopni"}, {"id": "c", "text": "od 0 do 4 stopni"}, {"id": "d", "text": "powyżej 4 stopni"}, {"id": "e", "text": "od 0 do 4 stopni przy jednoczesnym cofnięciu żuchwy względem szczęki o połowę szerokości guzka"}]$S$, 'c', $E$Większość badaczy ustala klasę szkieletową na podstawie pomiarów teleradiologicznych, a w nich wielkości **kąta ANB**: zakres **od 0 do 4 stopni** wskazuje na I klasę, **powyżej 4 stopni** na II, a **poniżej 0 stopni** na III. W I klasie szkieletowej szczęka jest **nieznacznie wysunięta** przed żuchwę, w II żuchwa jest względem szczęki cofnięta, a w III wysunięta. Rozbudowany wariant miesza dwa niezależne układy odniesienia: kąt ANB opisuje relację **szkieletową**, a szerokość guzka — relację **zwarciową** w klasyfikacji Angle'a. W klasach II i III wyróżnia się ponadto stopnie nasilenia: małe, średnie i duże.$E$),
    (9, $S$Oceń poprawność stwierdzeń dotyczących klas szkieletowych:

1) w I klasie szkieletowej żuchwa jest nieznacznie wysunięta przed szczękę
2) w II klasie żuchwa jest cofnięta w stosunku do szczęki
3) w III klasie żuchwa jest wysunięta w stosunku do szczęki
4) stopnie nasilenia dysproporcji określa się we wszystkich trzech klasach
5) klasę szkieletową ustala się najczęściej na podstawie analizy modeli gipsowych$S$, $S$[{"id": "a", "text": "1 i 2"}, {"id": "b", "text": "3 i 5"}, {"id": "c", "text": "1, 2, 4 i 5"}, {"id": "d", "text": "1, 2 i 3"}, {"id": "e", "text": "2 i 3"}]$S$, 'e', $E$Prawdziwe są dwie pozycje: w **II klasie** żuchwa jest cofnięta w stosunku do szczęki, a w **III klasie** wysunięta. Opis I klasy jest odwrócony — to **szczęka** jest nieznacznie wysunięta przed żuchwę, a nie żuchwa przed szczękę. Stopnie nasilenia dysproporcji, określane jako małe, średnie i duże, dotyczą wyłącznie klas **II i III**, ponieważ w I klasie relacja podstaw jest harmonijna i nie ma czego stopniować. Klasę szkieletową ustala się najczęściej na podstawie pomiarów **teleradiologicznych**, w szczególności kąta ANB, a nie analizy modeli gipsowych — modele służą do oceny relacji zwarciowych.$E$),
    (10, $S$Pacjentka 16 lat: zęby sieczne górne przechylone, sieczne boczne wychylone i dowargowo obrócone, nagryz pionowy pogłębiony, nagryz poziomy zmniejszony, dolny łuk cofnięty o szerokość guzka. Rozpoznaniem jest:$S$, $S$[{"id": "a", "text": "II klasa Angle'a, grupa I"}, {"id": "b", "text": "III klasa Angle'a z ujemnym nagryzem poziomym"}, {"id": "c", "text": "tendencja do II klasy Angle'a, grupa II"}, {"id": "d", "text": "II klasa Angle'a, grupa II"}, {"id": "e", "text": "I klasa Angle'a z nieprawidłowym ustawieniem zębów w odcinku przednim i pogłębionym nagryzem pionowym"}]$S$, 'd', $E$Cofnięcie dolnego łuku o **pełną szerokość guzka** rozstrzyga między klasą II a tendencją do niej — przy tendencji cofnięcie wynosiłoby **połowę** tej szerokości. Podział na grupy zależy od ustawienia zębów siecznych: **grupa II** to sieczne górne **przechylone**, boczne wychylone i dowargowo obrócone, nagryz pionowy pogłębiony, a poziomy normalny lub zmniejszony. Grupa I obejmuje sieczne górne prawidłowe lub wychylone ze **zwiększonym** nagryzem poziomym — czyli obraz odwrotny w wymiarze poziomym. W I klasie ustawienie podstaw jest harmonijne, a nieprawidłowość ograniczona do odcinka przedniego.$E$),
    (11, $S$Prawidłową oceną zwarcia centralnego jest stwierdzenie, że:$S$, $S$[{"id": "a", "text": "jest tożsame z pojęciem zgryzu"}, {"id": "b", "text": "stanowi zakończenie swobodnego ruchu przywodzenia żuchwy"}, {"id": "c", "text": "cechuje je największe oddalenie podstawy żuchwy od podstawy szczęki"}, {"id": "d", "text": "występuje wyłącznie w I klasie Angle'a"}, {"id": "e", "text": "stanowi zakończenie ruchu odwodzenia żuchwy przy maksymalnym zaguzkowaniu zębów obu łuków"}]$S$, 'b', $E$Zwarcie centralne, zwane też naturalnym, stanowi zakończenie **swobodnego ruchu przywodzenia** żuchwy, cechuje je **maksymalne zaguzkowanie** zębów i **największe zbliżenie** podstawy żuchwy do podstawy szczęki. Wariant o oddaleniu podstaw odwraca tę relację przestrzenną. Rozbudowany wariant zamienia kierunek ruchu: **odwodzenie** to otwieranie ust, więc nie może kończyć się maksymalnym zaguzkowaniem. Zwarcia centralnego nie należy utożsamiać ze **zgryzem** — ten jest pojęciem **dynamicznym**, obejmującym różne wzajemne relacje żuchwy względem szczęki.$E$),
    (12, $S$Który opis nagryzu poziomego jest prawidłowy?$S$, $S$[{"id": "a", "text": "określa pionowe relacje zębów siecznych"}, {"id": "b", "text": "określa przednio-tylną relację zębów siecznych"}, {"id": "c", "text": "mierzy się go od brzegu siecznego dolnego do szyjki zęba górnego"}, {"id": "d", "text": "w tyłozgryzach jest ujemny"}, {"id": "e", "text": "w przodozgryzach jest powiększony"}]$S$, 'b', $E$Nagryz poziomy (*overjet*) określa **przednio-tylną** relację zębów siecznych i mierzy się go w zwarciu łuków od **ściany wargowej** zęba siecznego dolnego do **brzegu siecznego** zęba przyśrodkowego górnego. Relacje pionowe opisuje natomiast nagryz **pionowy** — to najczęstsze pomylenie obu pojęć. Kierunek zmian w wadach jest odwrotny do sugerowanego przez dwa warianty: **tyłozgryzy** cechuje różnego stopnia **powiększenie** nagryzu poziomego, a **przodozgryzy** nagryz **ujemny**, zwany też odwrotnym, obejmujący różne formy ustawienia dolnych siecznych przed górnymi.$E$),
    (13, $S$Kieł górny rzutuje osią długą na miejsce styku kła dolnego z zębem siecznym bocznym, przy czym przemieszczenie wynosi połowę szerokości kła dolnego. Prawidłowym zapisem jest:$S$, $S$[{"id": "a", "text": "1/2 II klasy kłowej"}, {"id": "b", "text": "1/2 I klasy kłowej"}, {"id": "c", "text": "1/4 II klasy kłowej"}, {"id": "d", "text": "1/2 III klasy kłowej"}, {"id": "e", "text": "pełna II klasa kłowa"}]$S$, 'a', $E$Rzutowanie osi długiej kła górnego na **styk kła dolnego z zębem siecznym bocznym** definiuje **II klasę kłową**, a gdy kieł górny jest przesunięty do przodu o mniej niż szerokość kła dolnego, określa się to ułamkiem — przy połowie tej szerokości zapis brzmi **1/2 II klasy kłowej**. Ułamek 1/4 opisywałby przemieszczenie mniejsze, a nie połowiczne. **III klasa kłowa** to zagłębienie na styku pierwszego i drugiego przedtrzonowca, czyli kierunek przeciwny. Pełna II klasa oznaczałaby przemieszczenie o całą szerokość kła, co przeczy warunkowi zadania.$E$)
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   question_type, batch_label)
SELECT
  'ort-04-' || LPAD((baza.n + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, 3, '0'),
  'ORT-04',
  nowe.stem,
  nowe.opts::jsonb,
  nowe.klucz,
  nowe.expl,
  'single_choice',
  'e_ort_2026/1'
FROM nowe CROSS JOIN baza
ON CONFLICT (id) DO UPDATE SET
  text              = EXCLUDED.text,
  options           = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation       = EXCLUDED.explanation;

-- ── synchronizacja licznika (obowiązkowa) ───────────────────────────
UPDATE public.topics t
   SET question_count = COALESCE(sub.cnt, 0)
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id IN ('ORT-04')
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;
