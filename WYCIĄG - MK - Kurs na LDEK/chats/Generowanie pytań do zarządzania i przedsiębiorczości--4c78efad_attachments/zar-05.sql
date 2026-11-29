-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-05
-- Temat: Zarzadzanie zasobami i procesami. Lancuch wartosci (Porter, VRIO)
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 0%, Z2 0%, rozklad po 3 = 20%)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-05-001', 'ZAR-05',
 'Wskaż prawidłową definicję zasobów organizacji.',
 '[
   {"id":"a","text":"Powtarzalne ciągi działań przekształcające nakłady w gotowy efekt dla klienta"},
   {"id":"b","text":"Pisemne reguły i normy regulujące wewnętrzne funkcjonowanie organizacji"},
   {"id":"c","text":"Wszystko, czym organizacja dysponuje, aby osiągać cele"},
   {"id":"d","text":"Styl kierowania dopasowany do dojrzałości i gotowości podwładnych"},
   {"id":"e","text":"Analiza szans oraz zagrożeń płynących z dalszego otoczenia firmy"}
 ]'::jsonb,
 'c',
 $E$Zasoby to **wszystko, czym organizacja dysponuje, aby osiągać cele** — dzielą się na materialne (maszyny, pieniądze, budynki) i niematerialne (marka, wiedza, relacje, reputacja). Opcja a opisuje procesy, b formalizację, d przywództwo, e analizę otoczenia. Sedno: zasób to *potencjał*, proces to *działanie*, które ten potencjał uruchamia. W gabinecie unit, materiały i gotówka to zasoby materialne, a reputacja i wiedza lekarza — niematerialne, często cenniejsze.$E$,
 'e_zar_2026/1'),

('zar-05-002', 'ZAR-05',
 'Który z poniższych jest zasobem materialnym?',
 '[
   {"id":"a","text":"Maszyny"},
   {"id":"b","text":"Marka"},
   {"id":"c","text":"Wiedza"},
   {"id":"d","text":"Reputacja"},
   {"id":"e","text":"Kultura"}
 ]'::jsonb,
 'a',
 $E$**Maszyny** to klasyczny zasób materialny — fizyczny, namacalny, możliwy do wyceny i ujęcia w bilansie. Marka, wiedza, reputacja i kultura to zasoby niematerialne: nie da się ich dotknąć, ale często decydują o przewadze konkurencyjnej. Sedno rozróżnienia: materialne łatwo skopiować lub kupić, niematerialne buduje się latami i trudno je podrobić. Dlatego unit kupisz od ręki, ale reputację dobrego gabinetu — dopiero z czasem.$E$,
 'e_zar_2026/1'),

('zar-05-003', 'ZAR-05',
 'Który z poniższych jest zasobem niematerialnym?',
 '[
   {"id":"a","text":"Budynki"},
   {"id":"b","text":"Zapasy"},
   {"id":"c","text":"Pieniądze"},
   {"id":"d","text":"Reputacja"},
   {"id":"e","text":"Maszyny"}
 ]'::jsonb,
 'd',
 $E$**Reputacja** to zasób niematerialny — nie da się jej dotknąć ani prosto wycenić, a mimo to realnie przyciąga klientów i pracowników. Budynki, zapasy, pieniądze i maszyny to zasoby materialne, fizyczne i policzalne. Sedno: właśnie zasoby niematerialne najczęściej budują trwałą przewagę, bo są trudne do skopiowania. W usługach medycznych reputacja bywa najcenniejszym aktywem — pacjent wybiera gabinet z polecenia, zanim zobaczy jego sprzęt.$E$,
 'e_zar_2026/1'),

('zar-05-004', 'ZAR-05',
 'Koncepcję łańcucha wartości opracował:',
 '[
   {"id":"a","text":"Max Weber"},
   {"id":"b","text":"Michael Porter"},
   {"id":"c","text":"Henri Fayol"},
   {"id":"d","text":"Henry Mintzberg"},
   {"id":"e","text":"Peter Drucker"}
 ]'::jsonb,
 'b',
 $E$Koncepcję łańcucha wartości stworzył **Michael Porter** — ujął firmę jako zbiór czynności tworzących wartość, dzielących się na podstawowe i wspierające. Pozostałe nazwiska to inni klasycy: Weber (biurokracja), Fayol (funkcje zarządzania), Mintzberg (typy struktur), Drucker (zarządzanie przez cele). Sedno: Porter pokazał, że przewaga rodzi się w konkretnych ogniwach działalności, nie w firmie „jako całości". Analiza łańcucha pomaga zdecydować, co robić samemu, a co zlecić na zewnątrz.$E$,
 'e_zar_2026/1'),

('zar-05-005', 'ZAR-05',
 'Wskaż czynności podstawowe w łańcuchu wartości Portera:
1. logistyka wejściowa
2. produkcja
3. marketing i sprzedaż
4. zarządzanie ludźmi
5. infrastruktura firmy
6. zaopatrzenie',
 '[
   {"id":"a","text":"1, 4, 6"},
   {"id":"b","text":"2, 3, 6"},
   {"id":"c","text":"3, 4, 6"},
   {"id":"d","text":"1, 5, 6"},
   {"id":"e","text":"1, 2, 3"}
 ]'::jsonb,
 'e',
 $E$Czynnościami podstawowymi są **logistyka wejściowa, produkcja oraz marketing i sprzedaż** (1, 2, 3) — wraz z logistyką wyjściową i serwisem tworzą bezpośredni przepływ wartości do klienta. Elementy 4, 5 i 6 (zarządzanie ludźmi, infrastruktura, zaopatrzenie) to czynności wspierające, które jedynie umożliwiają podstawowe. Każdy zestaw je zawierający miesza dwie warstwy łańcucha. To zmusza do oceny każdego numeru: czy działanie *tworzy* wartość wprost, czy tylko ją *umożliwia*.$E$,
 'e_zar_2026/1'),

('zar-05-006', 'ZAR-05',
 'Według podejścia zasobowego (VRIO) trwałą przewagę dają zasoby:',
 '[
   {"id":"a","text":"Cenne, rzadkie, trudne do skopiowania i wykorzystane"},
   {"id":"b","text":"Tanie, powszechne i bardzo łatwe do zdobycia na otwartym rynku"},
   {"id":"c","text":"Wyłącznie materialne, takie jak maszyny, budynki i zapasy firmy"},
   {"id":"d","text":"Jedynie finansowe, czyli posiadana gotówka oraz dostępne kredyty"},
   {"id":"e","text":"Tylko te zasoby, które firma kupuje od zewnętrznych dostawców"}
 ]'::jsonb,
 'a',
 $E$Według VRIO trwałą przewagę dają zasoby **cenne, rzadkie, trudne do skopiowania i wykorzystane** przez organizację — to cztery warunki naraz. Zasób tani i powszechny przewagi nie da, bo ma go każdy; sam fakt posiadania nie wystarczy, jeśli firma go nie wykorzystuje. Opcje c, d, e zawężają zasoby do jednego typu, ignorując kluczowe kryteria. Sedno: przewaga bierze się z *unikalności i trudności kopiowania*. Reputacja świetnego gabinetu spełnia VRIO; nowoczesny unit — niekoniecznie, bo kupi go każdy konkurent.$E$,
 'e_zar_2026/1'),

('zar-05-007', 'ZAR-05',
 'Czym jest proces w ujęciu zarządzania procesowego?',
 '[
   {"id":"a","text":"Jednorazowa decyzja podejmowana przez zarząd w sytuacji nagłego kryzysu"},
   {"id":"b","text":"Zbiór nieformalnych zwyczajów panujących w danym zespole pracowniczym"},
   {"id":"c","text":"Sekwencja czynności przekształcających wejścia w wartość"},
   {"id":"d","text":"Pisemny dokument opisujący strukturę i hierarchię całej firmy"},
   {"id":"e","text":"Pojedynczy zasób materialny wykorzystywany bezpośrednio w produkcji"}
 ]'::jsonb,
 'c',
 $E$Proces to **sekwencja powiązanych czynności przekształcających wejścia w wyjścia (wartość)** — ma wejście, działania i wynik dla klienta. Pozostałe opcje opisują co innego: jednorazową decyzję, kulturę nieformalną, dokument strukturalny czy zasób. Sedno: proces jest *powtarzalny* i *poziomy* — biegnie w poprzek działów. Wizyta pacjenta od rejestracji przez badanie i zabieg po płatność to typowy proces; zarządzanie nim oznacza patrzenie na całą tę ścieżkę, a nie na pojedyncze stanowiska.$E$,
 'e_zar_2026/1'),

('zar-05-008', 'ZAR-05',
 'Która z poniższych jest czynnością WSPIERAJĄCĄ w łańcuchu wartości?',
 '[
   {"id":"a","text":"Logistyka wejściowa"},
   {"id":"b","text":"Produkcja i operacje"},
   {"id":"c","text":"Marketing i sprzedaż"},
   {"id":"d","text":"Zarządzanie ludźmi"},
   {"id":"e","text":"Logistyka wyjściowa"}
 ]'::jsonb,
 'd',
 $E$**Zarządzanie ludźmi** to czynność wspierająca — obok infrastruktury firmy, technologii i zaopatrzenia umożliwia działania podstawowe, lecz sama nie przekazuje wartości wprost klientowi. Logistyka wejściowa, produkcja, marketing i logistyka wyjściowa to czynności podstawowe. Sedno rozróżnienia: podstawowe *tworzą* wartość dla klienta, wspierające *obsługują* te podstawowe. Dobry zespół (HR) podnosi jakość leczenia, ale to samo leczenie, nie rekrutacja, jest wartością, za którą płaci pacjent.$E$,
 'e_zar_2026/1'),

('zar-05-009', 'ZAR-05',
 'Wskaż czynności wspierające w łańcuchu wartości Portera:
1. infrastruktura firmy
2. zarządzanie ludźmi
3. technologia i zaopatrzenie
4. produkcja
5. logistyka wyjściowa',
 '[
   {"id":"a","text":"1, 2, 5"},
   {"id":"b","text":"1, 2, 3"},
   {"id":"c","text":"3, 4, 5"},
   {"id":"d","text":"2, 4, 5"},
   {"id":"e","text":"1, 4, 5"}
 ]'::jsonb,
 'b',
 $E$Czynnościami wspierającymi są **infrastruktura firmy, zarządzanie ludźmi oraz technologia i zaopatrzenie** (1, 2, 3) — umożliwiają działania podstawowe, nie tworząc wartości wprost. Elementy 4 i 5 (produkcja, logistyka wyjściowa) to czynności podstawowe, więc każdy zestaw je zawierający jest zatruty pomieszaniem warstw. Niekompletność i zatrucie trzeba wychwycić osobno dla każdego numeru. Sedno: jeśli działanie obsługuje resztę firmy, jest wspierające; jeśli płynie wprost do klienta, jest podstawowe.$E$,
 'e_zar_2026/1'),

('zar-05-010', 'ZAR-05',
 'Jaki jest główny cel analizy łańcucha wartości?',
 '[
   {"id":"a","text":"Ustalenie ostatecznej ceny sprzedaży produktu dla klienta końcowego"},
   {"id":"b","text":"Zaprojektowanie schematu hierarchii oraz podległości służbowej w firmie"},
   {"id":"c","text":"Opracowanie misji i długoterminowej wizji rozwoju organizacji"},
   {"id":"d","text":"Dobór odpowiedniego stylu przywództwa do dojrzałości zespołu"},
   {"id":"e","text":"Znalezienie, gdzie powstaje wartość, a gdzie marnotrawstwo"}
 ]'::jsonb,
 'e',
 $E$Celem analizy łańcucha wartości jest **znalezienie, gdzie powstaje wartość i przewaga, a gdzie marnotrawstwo** — to drugie nadaje się do cięcia lub outsourcingu. Pozostałe opcje dotyczą innych obszarów: polityki cenowej, struktury, strategii i przywództwa. Sedno: łańcuch rozkłada firmę na ogniwa i pyta o każde — czy dodaje wartość, czy ją zjada. To podstawa decyzji „robić samemu czy zlecić": projektowanie protetyki samodzielnie, a sterylizację narzędzi ewentualnie na zewnątrz.$E$,
 'e_zar_2026/1'),

('zar-05-011', 'ZAR-05',
 'Zarządzanie procesowe charakteryzuje się przede wszystkim:',
 '[
   {"id":"a","text":"Patrzeniem poziomym, w poprzek działów"},
   {"id":"b","text":"Patrzeniem wyłącznie pionowym, wzdłuż linii hierarchii służbowej"},
   {"id":"c","text":"Analizą skupioną wyłącznie na zasobach finansowych firmy"},
   {"id":"d","text":"Badaniem dalszego otoczenia politycznego i prawnego organizacji"},
   {"id":"e","text":"Doborem stylu kierowania do bieżącej sytuacji w zespole"}
 ]'::jsonb,
 'a',
 $E$Zarządzanie procesowe to **patrzenie poziome, w poprzek działów** — śledzi przepływ wartości przez całą ścieżkę, niezależnie od granic między komórkami. Przeciwieństwem jest spojrzenie pionowe, wzdłuż hierarchii, które gubi to, co dzieje się „pomiędzy" działami. Pozostałe opcje dotyczą finansów, otoczenia czy przywództwa. Sedno: proces nie dba o schemat organizacyjny — biegnie tam, gdzie powstaje wartość. Dlatego optymalizując obsługę pacjenta, patrzysz na całą wizytę, a nie na pojedyncze stanowiska osobno.$E$,
 'e_zar_2026/1'),

('zar-05-012', 'ZAR-05',
 'Które pytanie najlepiej oddaje istotę decyzji typu „robić samemu czy zlecić" (make or buy)?',
 '[
   {"id":"a","text":"Jaką długoterminową, ambitną wizję powinna realizować cała organizacja"},
   {"id":"b","text":"Jaki styl przywództwa najlepiej wybrać wobec danego zespołu"},
   {"id":"c","text":"Co robić samemu dla przewagi, a co zlecić na zewnątrz"},
   {"id":"d","text":"Jakie wartości i normy powinny obowiązywać w kulturze organizacyjnej firmy"},
   {"id":"e","text":"Które przepisy należy spisać w wewnętrznych regulaminach firmy"}
 ]'::jsonb,
 'c',
 $E$Istotę decyzji make or buy oddaje pytanie **co robić samemu, bo daje przewagę, a co zlecić, bo ktoś zrobi to taniej lub lepiej**. Pozostałe opcje dotyczą wizji, przywództwa, kultury i formalizacji — nie outsourcingu. Sedno: zatrzymujesz u siebie działania budujące przewagę (rdzeń kompetencji), a oddajesz te, w których nie jesteś najlepszy. Marka odzieżowa projektuje sama, a szyje w szwalniach; gabinet leczy sam, ale księgowość czy IT może zlecić na zewnątrz.$E$,
 'e_zar_2026/1'),

('zar-05-013', 'ZAR-05',
 'Która z poniższych NIE jest czynnością podstawową w łańcuchu wartości?',
 '[
   {"id":"a","text":"Logistyka wejściowa"},
   {"id":"b","text":"Produkcja i operacje"},
   {"id":"c","text":"Serwis posprzedażowy"},
   {"id":"d","text":"Infrastruktura firmy"},
   {"id":"e","text":"Logistyka wyjściowa"}
 ]'::jsonb,
 'd',
 $E$Czynnościami podstawowymi są logistyka wejściowa, produkcja, logistyka wyjściowa, marketing i sprzedaż oraz serwis — wszystkie tworzą wartość wprost dla klienta. **Infrastruktura firmy** to czynność wspierająca (zarządzanie ogólne, finanse, planowanie), więc to szukana odpowiedź. Pułapka karze przeoczenie warstwy: infrastruktura brzmi „ważnie", ale nie przekazuje wartości klientowi bezpośrednio. Granica: jeśli klient odczuwa działanie wprost, jest podstawowe; jeśli obsługuje firmę od środka, jest wspierające.$E$,
 'e_zar_2026/1'),

('zar-05-014', 'ZAR-05',
 'Na czym polega skuteczne zarządzanie zasobami?',
 '[
   {"id":"a","text":"Gromadzeniu jak największej liczby zasobów bez względu na realne potrzeby firmy"},
   {"id":"b","text":"Posiadaniu właściwych zasobów we właściwym czasie i miejscu"},
   {"id":"c","text":"Pozbywaniu się wszystkich zasobów niematerialnych jako całkowicie nieprzydatnych"},
   {"id":"d","text":"Skupianiu się wyłącznie na zasobach finansowych całej organizacji"},
   {"id":"e","text":"Zlecaniu zarządzania wszystkimi zasobami w całości firmom zewnętrznym"}
 ]'::jsonb,
 'b',
 $E$Skuteczne zarządzanie zasobami to **posiadanie właściwych zasobów we właściwym czasie i miejscu** oraz wykorzystywanie ich bez marnowania. Pozostałe opcje to antywzorce: bezmyślne gromadzenie, pozbywanie się cennych zasobów niematerialnych, zawężanie się do finansów czy oddanie wszystkiego na zewnątrz. Sedno: liczy się *trafność i wykorzystanie*, a nie sama ilość. Magazyn pełen niepotrzebnych materiałów to nie bogactwo, lecz zamrożona gotówka i ryzyko przeterminowania.$E$,
 'e_zar_2026/1'),

('zar-05-015', 'ZAR-05',
 'Wskaż prawdziwe stwierdzenie dotyczące procesów podstawowych i wspierających:',
 '[
   {"id":"a","text":"Procesy wspierające to przede wszystkim produkcja i bezpośrednia sprzedaż"},
   {"id":"b","text":"Procesy podstawowe to wyłącznie księgowość oraz obsługa kadrowa firmy"},
   {"id":"c","text":"Procesy nie mają wejścia ani wyniku, są całkowicie ciągłe i niezmienne"},
   {"id":"d","text":"Procesy podstawowe i procesy wspierające oznaczają dokładnie to samo"},
   {"id":"e","text":"Procesy podstawowe tworzą wartość, wspierające je umożliwiają"}
 ]'::jsonb,
 'e',
 $E$Prawdziwe jest stwierdzenie, że **procesy podstawowe tworzą wartość, a wspierające je umożliwiają**. Opcje a i b odwracają role (produkcja jest podstawowa, księgowość wspierająca), c błędnie zaprzecza, że proces ma wejście i wynik, a d myli oba typy ze sobą. Sedno: procesy podstawowe (produkcja, sprzedaż) idą wprost do klienta, wspierające (HR, IT, księgowość) obsługują organizację. W gabinecie leczenie pacjenta to proces podstawowy, a prowadzenie dokumentacji księgowej — wspierający.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-05' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
