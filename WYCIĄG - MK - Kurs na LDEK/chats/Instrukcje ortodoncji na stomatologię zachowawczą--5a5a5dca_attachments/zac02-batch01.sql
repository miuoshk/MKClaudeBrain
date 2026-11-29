-- ============================================================
-- BATCH: e_zac_2026/1 · ZAC-02
-- 12 pytań · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ZAC-02 (12 pytań) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ZAC-02'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Wskaż prawidłowe przyporządkowanie zadania do członka zespołu stomatologicznego:$S$, $S$[{"id": "a", "text": "wykonywanie protez zębowych stałych i ruchomych należy do obowiązków higienistki dentystycznej"}, {"id": "b", "text": "lakowanie bruzd w ramach profilaktyki profesjonalnej należy do obowiązków higienistki dentystycznej"}, {"id": "c", "text": "prowadzenie działalności oświatowo-zdrowotnej w zakresie higieny jamy ustnej należy do obowiązków asystentki stomatologicznej"}, {"id": "d", "text": "dezynfekowanie i sterylizacja sprzętu należy do obowiązków technika dentystycznego"}, {"id": "e", "text": "prowadzenie dokumentacji dla instytucji ubezpieczeniowej należy wyłącznie do obowiązków technika dentystycznego"}]$S$, 'b', $E$**Lakowanie bruzd** w ramach profilaktyki profesjonalnej należy do zakresu działania **higienistki dentystycznej**, obok oczyszczania zębów ze złogów i polerowania. Wykonywanie protez zębowych to zadanie **technika dentystycznego**, a nie higienistki. Prowadzenie oświaty zdrowotnej to domena higienistki, nie asystentki, a dezynfekcja i sterylizacja sprzętu należą do obowiązków **asystentki**, nie technika — który pracuje zwykle w oddalonej pracowni i nie ma kontaktu z narzędziami gabinetowymi.$E$),
    (2, $S$Do gabinetu zgłasza się pacjentka w zaawansowanej ciąży, wymagająca rutynowego leczenia zachowawczego. Prawidłowa decyzja lekarza dotycząca wyboru pozycji pacjentki podczas zabiegu to:$S$, $S$[{"id": "a", "text": "zastosowanie metody pracy na cztery ręce przy leżącym pacjencie, ponieważ zapewnia ona najlepszy dostęp i widoczność pola operacyjnego niezależnie od stanu pacjentki"}, {"id": "b", "text": "unikanie pozycji leżącej i wybór pozycji półleżącej lub siedzącej, ponieważ zaawansowana ciąża należy do przeciwwskazań do tej metody pracy"}, {"id": "c", "text": "zastosowanie metody pracy na sześć rąk przy leżącym pacjencie, ponieważ dodatkowa asysta higienistki dentystycznej pozwala skompensować ewentualny dyskomfort psychiczny pacjentki wynikający z pozycji leżącej i przyspiesza wykonanie zabiegu"}, {"id": "d", "text": "zastosowanie pozycji leżącej wyłącznie przy jednoczesnym ograniczeniu użycia ssaka, ponieważ to on, a nie sama pozycja, stanowi przeciwwskazanie u kobiet w ciąży"}, {"id": "e", "text": "zastosowanie pozycji leżącej pod warunkiem skrócenia czasu zabiegu, ponieważ krótsze zabiegi w tej pozycji są mniej męczące dla pacjentki niezależnie od jej stanu ogólnego"}]$S$, 'b', $E$Zaawansowana ciąża należy wprost do **przeciwwskazań** wymienionych dla metody pracy przy leżącym pacjencie, obok niewydolności krążenia, nadciśnienia i chorób kręgosłupa. W takiej sytuacji lekarz powinien wybrać **pozycję półleżącą lub siedzącą**, a nie próbować kompensować ryzyko dodatkową asystą czy skróceniem czasu zabiegu. Przeciwwskazaniem jest tu sama **pozycja ciała pacjentki**, a nie użycie ssaka, który opisuje się jako odrębną, mniejszą niedogodność tej metody.$E$),
    (3, $S$W 1992 roku w Polsce zatwierdzono zawód asystentki stomatologicznej, wymagający ukończenia:$S$, $S$[{"id": "a", "text": "dwuletniego studium higieny dentystycznej"}, {"id": "b", "text": "trzyletnich wyższych studiów zawodowych licencjackich"}, {"id": "c", "text": "pięcioletnich studiów na kierunku lekarsko-dentystycznym, analogicznie do wymogów kształcenia stawianych lekarzom stomatologom rozpoczynającym samodzielną praktykę zawodową"}, {"id": "d", "text": "rocznej szkoły przygotowującej do zawodu"}, {"id": "e", "text": "kursu doszkalającego bez określonego czasu trwania"}]$S$, 'd', $E$Zawód asystentki stomatologicznej został w Polsce zatwierdzony w 1992 roku po ukończeniu **rocznej szkoły**. Dwuletnie studium oraz trzyletnie wyższe studia zawodowe licencjackie na kierunku zdrowie publiczne dotyczą **higienistki dentystycznej**, czyli zawodu o wyższym poziomie kształcenia. Pięcioletnie studia na kierunku lekarsko-dentystycznym są wymogiem stawianym lekarzom stomatologom, a nie personelowi pomocniczemu.$E$),
    (4, $S$Oceń poprawność stwierdzeń dotyczących zasad ergonomii w stomatologii:

1) Ergonomia w stomatologii zajmuje się wyłącznie aparaturą i narzędziami pracy, z pominięciem organizacji pracy w gabinecie.
2) Naczelną zasadą ergonomii jest dostosowanie aparatury i otoczenia do człowieka, a nie odwrotnie.
3) Zasady ergonomii stawiają na pierwszym miejscu warunki otoczenia, przed problemami dotyczącymi człowieka.
4) Ergonomia zajmuje się również zdrowiem, bezpieczeństwem i higieną pracy zespołu stomatologicznego.
5) Pierwszy opis ergonomii jako nauki o pracy podał w XIX wieku polski inżynier Wojciech Jastrzębowski.$S$, $S$[{"id": "a", "text": "2, 4 i 5"}, {"id": "b", "text": "1, 3, 4 i 5"}, {"id": "c", "text": "2, 3 i 5"}, {"id": "d", "text": "2 i 4"}, {"id": "e", "text": "2, 3 i 4"}]$S$, 'a', $E$Naczelną zasadą ergonomii jest **dostosowanie aparatury i otoczenia do człowieka**, nie odwrotnie, a wśród jej zainteresowań wymienia się wprost zdrowie, bezpieczeństwo i higienę pracy zespołu. Pierwszy opis ergonomii jako nauki o pracy sformułował w **1857 roku** polski inżynier Wojciech Jastrzębowski. Ergonomia zajmuje się czterema problemami — człowiekiem, aparaturą, organizacją pracy i otoczeniem — a nie wyłącznie aparaturą, a **człowiek**, nie otoczenie, stoi na pierwszym miejscu wśród tych problemów.$E$),
    (5, $S$Oceń poprawność stwierdzeń dotyczących zakresu obowiązków asystentki stomatologicznej:

1) Do obowiązków asystentki należy przygotowanie gabinetu stomatologicznego do pracy.
2) Do obowiązków asystentki należy organizowanie profilaktyki chorób zębów i przyzębia w żłobkach i przedszkolach.
3) Do obowiązków asystentki należy czynne asystowanie podczas zabiegu.
4) Do obowiązków asystentki należy prowadzenie sprawozdawczości i dokumentacji w gabinecie.
5) Do obowiązków asystentki należy wykonywanie protez zębowych na zlecenie lekarza.$S$, $S$[{"id": "a", "text": "1, 3 i 4"}, {"id": "b", "text": "1, 3, 4 i 5"}, {"id": "c", "text": "1 i 2"}, {"id": "d", "text": "3, 4 i 5"}, {"id": "e", "text": "1, 2 i 4"}]$S$, 'a', $E$Zakres obowiązków asystentki obejmuje wprost **przygotowanie gabinetu do pracy**, **czynne asystowanie podczas zabiegu** oraz **prowadzenie sprawozdawczości i dokumentacji** w gabinecie. Organizowanie profilaktyki w żłobkach i przedszkolach przypisuje się higienistce dentystycznej, której głównym zadaniem jest oświata zdrowotna i profilaktyka poza gabinetem. Wykonywanie protez zębowych na zlecenie lekarza to zadanie technika dentystycznego, pracującego zwykle w osobnej pracowni.$E$),
    (6, $S$Oceń poprawność stwierdzeń dotyczących skutków pracy stomatologa w pozycji stojącej i siedzącej:

1) Praca w pozycji stojącej prowadzi głównie do żylaków kończyn dolnych, natomiast praca siedząca nie wiąże się z tym ryzykiem.
2) Nieprawidłowości wynikające z pozycji siedzącej obejmują zmniejszone napięcie mięśni rąk, ponieważ nie trzeba ich unosić do góry.
3) Praca w pozycji stojącej nigdy nie prowadzi do zmian w stawie biodrowym.
4) Długotrwała praca w pozycji siedzącej sprzyja zakażeniom górnych dróg oddechowych.
5) Najmniej wyczerpująca dla lekarza stomatologa jest praca w pozycji siedzącej przy leżącym pacjencie.$S$, $S$[{"id": "a", "text": "1 i 4"}, {"id": "b", "text": "2 i 5"}, {"id": "c", "text": "tylko 4"}, {"id": "d", "text": "1, 3 i 4"}, {"id": "e", "text": "4 i 5"}]$S$, 'e', $E$Prawdą jest, że długotrwała praca siedząca **sprzyja zakażeniom górnych dróg oddechowych**, a **najmniej wyczerpująca** dla lekarza stomatologa jest praca w pozycji siedzącej przy leżącym pacjencie. Zarówno praca stojąca, jak i siedząca prowadzą do żylaków kończyn dolnych — to nie jest ryzyko ograniczone wyłącznie do pozycji stojącej. Nieprawidłowości pozycji siedzącej obejmują natomiast **nadmierne**, a nie zmniejszone, napięcie mięśni rąk, a praca stojąca prowadzi właśnie do zmian w stawie biodrowym.$E$),
    (7, $S$Praca statyczna mięśni stomatologa nie prowadzi do:$S$, $S$[{"id": "a", "text": "zmęczenia mięśni i zmniejszenia wydajności pracy"}, {"id": "b", "text": "wyrównania miejscowego krążenia krwi w naczyniach mięśni"}, {"id": "c", "text": "zachwiania stosunku między zapotrzebowaniem a zaopatrzeniem mięśni w krew"}, {"id": "d", "text": "nagromadzenia produktów przemiany materii w obrębie napiętych statycznie mięśni, co dodatkowo pogłębia miejscowe niedotlenienie tkanek i przyspiesza subiektywne odczucie zmęczenia u pracującego lekarza"}, {"id": "e", "text": "miejscowego wzrostu ciśnienia i zagęszczenia krwi w naczyniach"}]$S$, 'b', $E$**Wyrównanie miejscowego krążenia krwi** jest skutkiem pracy dynamicznej, w której skurcze i rozkurcze mięśni wyrównują krążenie — nie pracy statycznej. Praca statyczna mięśni prowadzi odwrotnie: do miejscowego wzrostu ciśnienia i zagęszczenia krwi, zachwiania stosunku między zapotrzebowaniem a zaopatrzeniem w krew, nagromadzenia produktów przemiany materii oraz w efekcie do **zmęczenia mięśni i zmniejszenia wydajności pracy**. Mechanizm ten opisuje się jako łańcuch przyczynowo-skutkowy, w którym każdy kolejny etap wynika z poprzedniego.$E$),
    (8, $S$Wskaż maksymalną liczbę obrotów na minutę osiąganą przez wiertarkę turbinową,:$S$, $S$[{"id": "a", "text": "do 120 tys. obr./minutę"}, {"id": "b", "text": "do 45 tys. obr./minutę"}, {"id": "c", "text": "do 4500 tys. obr./minutę"}, {"id": "d", "text": "do 450 tys. obr./minutę"}, {"id": "e", "text": "do 900 tys. obr./minutę"}]$S$, 'd', $E$Znane są wprost, że wiertarka turbinowa osiąga obroty **do 450 tys. obr./minutę**. Wartość 120 tys. obr./minutę dotyczy **wiertarki szybkoobrotowej**, czyli innego, wolniejszego urządzenia wymienionego. Pozostałe wartości — 45 tys., 4500 tys. i 900 tys. — nie występują i powstają przez przesunięcie przecinka lub podwojenie prawidłowej wartości.$E$),
    (9, $S$Autorem modyfikacji skandynawskiej metody pracy przy leżącym pacjencie, przyjętej na kongresie Europejskiego Towarzystwa Ergonomii Dentystycznej w 1997 roku w Kopenhadze, jest:$S$, $S$[{"id": "a", "text": "Schön, twórca jednej z pierwszych modyfikacji metody pracy na cztery ręce wprowadzonych w Stanach Zjednoczonych jeszcze w latach pięćdziesiątych, przed powstaniem Europejskiego Towarzystwa Ergonomii Dentystycznej"}, {"id": "b", "text": "Barker"}, {"id": "c", "text": "Skovsgaard"}, {"id": "d", "text": "Killpatrick"}, {"id": "e", "text": "Beach"}]$S$, 'c', $E$Modyfikację skandynawską, przyjętą na kongresie ETED w 1997 roku w Kopenhadze i opartą na zasadzie „jeśli dobrze siedzisz i dobrze widzisz, to dobrze pracujesz„, przypisuje się **Skovsgaardowi**. Schön, Barker, Killpatrick i Beach to autorzy wcześniejszych, amerykańskich modyfikacji metody pracy na cztery ręce z lat pięćdziesiątych — realne nazwiska z materiału, ale przypisane do innego etapu i innego kontynentu niż modyfikacja skandynawska. Ta liberalizacja podejścia pozwoliła na rekomendowanie pracy przy leżącym pacjencie zarówno na dwie, cztery, jak i **sześć rąk**.$E$),
    (10, $S$Podczas zabiegu metodą na cztery ręce lekarz potrzebuje strzykawki wodnej do przepłukania pola zabiegowego, a asystentka musi jednocześnie obsługiwać ssak i podać formówkę. Zgodnie z zasadami podziału stanowisk pracy, prawidłowe rozmieszczenie tych elementów to:$S$, $S$[{"id": "a", "text": "strzykawka wodna znajduje się w zasięgu obu członków zespołu, natomiast ssak i formówka pozostają w dyspozycji asystentki"}, {"id": "b", "text": "strzykawka wodna, ssak i formówka powinny znajdować się wyłącznie po stronie lekarza, ponieważ to on kieruje przebiegiem zabiegu"}, {"id": "c", "text": "strzykawka wodna i formówka znajdują się po stronie asystentki, a ssak wyłącznie po stronie lekarza, ponieważ to on decyduje o momencie odsysania"}, {"id": "d", "text": "wszystkie trzy elementy powinny być dostępne wyłącznie po stronie asystentki, aby odciążyć lekarza od czynności pomocniczych"}, {"id": "e", "text": "rozmieszczenie tych elementów nie ma znaczenia dla ergonomii pracy, o ile oboje mają wygodną pozycję siedzącą"}]$S$, 'a', $E$**Strzykawka wodna** — podobnie jak dmuchawka i spray — znajduje się w zasięgu **obu członków zespołu**, natomiast **ssak i formówki** pozostają wyłącznie w dyspozycji asystentki. Centralizowanie wszystkich elementów po jednej stronie, czy to lekarza, czy asystentki, przeczy opisanemu racjonalnemu podziałowi stanowisk pracy na cztery ręce. Rozmieszczenie sprzętu ma bezpośrednie znaczenie dla ergonomii — funkcjonalne ustawienie w zasięgu ręki obojga jest jednym z warunków tej metody pracy.$E$),
    (11, $S$Wskaż prawidłową ocenę zależności między pozycją pacjenta a liczbą punktów podparcia jego ciała podczas zabiegu:$S$, $S$[{"id": "a", "text": "pacjent w pozycji leżącej jest podparty w mniejszej liczbie punktów niż pacjent siedzący na fotelu"}, {"id": "b", "text": "liczba punktów podparcia nie różni się istotnie między pozycją leżącą a siedzącą"}, {"id": "c", "text": "pozycja leżąca zapewnia podparcie w 16–20 punktach, pozycja siedząca na fotelu tylko w 4–5"}, {"id": "d", "text": "pacjent siedzący na fotelu jest podparty w 16–20 punktach, a pacjent leżący tylko w 4–5 punktach"}, {"id": "e", "text": "liczba punktów podparcia zależy wyłącznie od rodzaju wykonywanego zabiegu, a nie od pozycji pacjenta"}]$S$, 'c', $E$Znane są wprost, że pacjent w **pozycji leżącej** jest podparty w **16–20 punktach**, czyli na całej długości ciała, natomiast **pacjent siedzący** na fotelu jest podparty tylko w **4–5 punktach**. To większe podparcie zmniejsza napięcie nerwowo-mięśniowe pacjenta leżącego. Zamiana tych dwóch wartości miejscami to najczęstsza pułapka przy zapamiętywaniu tej zależności — kierunek jest odwrotny do intuicji, że fotel z oparciem daje więcej punktów podparcia niż leżenie.$E$),
    (12, $S$Oceń poprawność stwierdzeń dotyczących niedogodności metody pracy przy leżącym pacjencie:

1) Metoda pracy przy leżącym pacjencie może być stosowana bez ograniczeń u wszystkich pacjentów, niezależnie od stanu ogólnego.
2) Ssak może być początkowo nieprzyjemny dla pacjenta, nadmiernie wysuszając i oziębiając jamę ustną.
3) Strumień wody chłodzącej z turbiny nigdy nie stwarza ryzyka rozprzestrzenienia infekcji podczas zabiegu.
4) Wszystkie unity stomatologiczne mają identycznie skonstruowane ssaki, bez różnic w poziomie hałasu czy długości wysięgnika.
5) Strumień wody chłodzącej może podczas nieostrożnej pracy zalać twarz pacjenta.$S$, $S$[{"id": "a", "text": "2 i 4"}, {"id": "b", "text": "2, 3, 4 i 5"}, {"id": "c", "text": "1 i 5"}, {"id": "d", "text": "2, 3 i 5"}, {"id": "e", "text": "2 i 5"}]$S$, 'e', $E$Do niedogodności metody pracy przy leżącym pacjencie to, że **ssak może być początkowo nieprzyjemny dla pacjenta**, nadmiernie wysuszając jamę ustną, oraz że **strumień wody chłodzącej** może przy nieostrożnej pracy **zalać twarz pacjenta**. Metoda ta ma udokumentowane przeciwwskazania, więc nie może być stosowana bez ograniczeń u wszystkich pacjentów. Znane są też, że w niektórych unitach ssaki są zbyt hałaśliwe lub mają zbyt krótki wysięgnik, a strumień wody chłodzącej może dawać „rozbryzg„ infekcji — obie te rzeczy przeczą stwierdzeniom o jednolitości sprzętu i braku ryzyka infekcji.$E$)
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   question_type, batch_label)
SELECT
  'zac-02-' || LPAD((baza.n + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, 3, '0'),
  'ZAC-02',
  nowe.stem,
  nowe.opts::jsonb,
  nowe.klucz,
  nowe.expl,
  'single_choice',
  'e_zac_2026/1'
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
     WHERE topic_id IN ('ZAC-02')
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;
