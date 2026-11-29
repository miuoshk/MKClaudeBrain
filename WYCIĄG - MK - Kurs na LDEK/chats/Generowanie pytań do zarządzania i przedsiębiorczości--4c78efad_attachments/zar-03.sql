-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-03
-- Temat: Struktura organizacji — rodzaje, czynniki, determinanty skutecznosci
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 0%, Z2 0%, rozklad A4 B3 C3 D3 E2)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-03-001', 'ZAR-03',
 'Wskaż prawidłową definicję struktury organizacyjnej.',
 '[
   {"id":"a","text":"Zbiór niepisanych zwyczajów, rytuałów i wartości podzielanych nieformalnie przez pracowników"},
   {"id":"b","text":"Dobór stylu kierowania do dojrzałości oraz gotowości poszczególnych podwładnych w zespole"},
   {"id":"c","text":"Formalny podział zadań, władzy, odpowiedzialności i przepływu informacji"},
   {"id":"d","text":"Wpływanie na ludzi przez wizję na tyle atrakcyjną, by wyzwoliła pragnienie jej realizacji"},
   {"id":"e","text":"Analiza mocnych i słabych stron firmy wobec szans i zagrożeń w jej otoczeniu"}
 ]'::jsonb,
 'c',
 $E$Struktura organizacyjna to **formalny podział zadań, władzy, odpowiedzialności i przepływu informacji** — bywa nazywana „architekturą organizacji". Odpowiada na pytania: kto komu podlega, kto decyduje, kto ponosi odpowiedzialność i gdzie trafiają informacje. Pozostałe opcje opisują kulturę organizacyjną, przywództwo sytuacyjne, oddziaływanie wizją oraz analizę SWOT. W gabinecie struktura określa, czy higienistka raportuje wprost do Ciebie, czy do koordynatora — to ona porządkuje codzienną współpracę.$E$,
 'e_zar_2026/1'),

('zar-03-002', 'ZAR-03',
 'Struktura o najprostszej, jednoliniowej hierarchii, w której każdy pracownik ma jednego przełożonego, to struktura:',
 '[
   {"id":"a","text":"Liniowa"},
   {"id":"b","text":"Funkcjonalna"},
   {"id":"c","text":"Dywizjonalna"},
   {"id":"d","text":"Macierzowa"},
   {"id":"e","text":"Sieciowa"}
 ]'::jsonb,
 'a',
 $E$Struktura **liniowa** to najprostszy układ: jedna, czytelna droga służbowa, w której każdy podlega dokładnie jednemu przełożonemu (zasada jednoosobowego kierownictwa). Funkcjonalna dzieli firmę na piony zadaniowe, dywizjonalna na autonomiczne oddziały, macierzowa krzyżuje funkcje z projektami (dwóch szefów), a sieciowa łączy wiele zewnętrznych podmiotów. Sedno liniowej: prostota i jednoznaczność podległości. Sprawdza się w małych firmach, gdzie nie trzeba jeszcze rozbudowanej koordynacji.$E$,
 'e_zar_2026/1'),

('zar-03-003', 'ZAR-03',
 'W której strukturze pracownik podlega jednocześnie kierownikowi funkcyjnemu i kierownikowi projektu?',
 '[
   {"id":"a","text":"Struktura liniowa o prostej, jednolitej drodze służbowej"},
   {"id":"b","text":"Struktura funkcjonalna z podziałem na piony zadaniowe"},
   {"id":"c","text":"Struktura dywizjonalna oparta na autonomicznych oddziałach"},
   {"id":"d","text":"Struktura macierzowa"},
   {"id":"e","text":"Struktura sieciowa z licznymi podmiotami zewnętrznymi"}
 ]'::jsonb,
 'd',
 $E$Strukturę **macierzową** definiuje krzyżowanie się dwóch wymiarów: funkcji i projektu — stąd charakterystyczna „dwuwładza", czyli dwóch przełożonych jednego pracownika. Daje elastyczność, ale bywa konfliktogenna, bo lojalności i priorytety mogą się ścierać. Pozostałe struktury opierają się na jednej linii podległości albo na podziale terytorialno-produktowym. Niuans odróżniający ją od liniowej: w liniowej szef jest jeden, w macierzowej dwóch — i to jest źródłem zarówno jej siły, jak i napięć.$E$,
 'e_zar_2026/1'),

('zar-03-004', 'ZAR-03',
 'Struktura dzieląca firmę na autonomiczne jednostki według produktów lub regionów, typowa dla dużych koncernów, to struktura:',
 '[
   {"id":"a","text":"Struktura liniowa o prostej hierarchii"},
   {"id":"b","text":"Struktura dywizjonalna"},
   {"id":"c","text":"Struktura macierzowa z dwoma przełożonymi"},
   {"id":"d","text":"Struktura funkcjonalna według pionów"},
   {"id":"e","text":"Struktura prosta typowa dla małej firmy"}
 ]'::jsonb,
 'b',
 $E$Struktura **dywizjonalna** dzieli organizację na autonomiczne oddziały (dywizje) według produktu lub regionu — każda dywizja ma własne zasoby i odpowiada za swój wynik, co sprawdza się w dużych koncernach. Funkcjonalna grupuje wg funkcji, macierzowa krzyżuje funkcje z projektami, a liniowa i prosta dotyczą małych firm. Sedno: dywizjonalna decentralizuje odpowiedzialność na poziom produktu lub rynku. Dlatego korporacja jak BMW prowadzi osobne piony dla różnych marek i regionów.$E$,
 'e_zar_2026/1'),

('zar-03-005', 'ZAR-03',
 'Wskaż czynniki strukturotwórcze organizacji:
1. wielkość firmy
2. technologia
3. otoczenie
4. ulubiony kolor prezesa
5. liczba znajomych właściciela
6. data założenia gazety firmowej',
 '[
   {"id":"a","text":"1, 4, 6"},
   {"id":"b","text":"2, 5, 6"},
   {"id":"c","text":"3, 4, 6"},
   {"id":"d","text":"1, 5, 6"},
   {"id":"e","text":"1, 2, 3"}
 ]'::jsonb,
 'e',
 $E$Czynnikami strukturotwórczymi są **wielkość firmy, technologia i otoczenie** (1, 2, 3) — obok strategii, historii i kultury realnie kształtują kształt struktury. Elementy 4, 5 i 6 to dystraktory absurdalne, niemające związku z projektowaniem organizacji. Każdy zestaw je zawierający jest fałszywy. Pułapka karze wybieranie zestawu, który „zawiera choć jeden znajomy czynnik", zamiast oceny każdego numeru. W praktyce to otoczenie i technologia najczęściej wymuszają zmianę struktury, gdy firma rośnie.$E$,
 'e_zar_2026/1'),

('zar-03-006', 'ZAR-03',
 'Które stwierdzenie trafnie opisuje różnicę między strukturą płaską a wysmukłą?',
 '[
   {"id":"a","text":"Struktura wysmukła ma mało szczebli i wyjątkowo szybki przepływ decyzji w pionie"},
   {"id":"b","text":"Struktura płaska ma bardzo wiele szczebli i powolny obieg informacji w organizacji"},
   {"id":"c","text":"Struktura płaska ma mniej szczebli i szybszą komunikację, lecz wymaga samodzielnych ludzi"},
   {"id":"d","text":"Struktura wysmukła jest zawsze skuteczniejsza od płaskiej niezależnie od kontekstu działania"},
   {"id":"e","text":"Struktura płaska i wysmukła w ogóle nie różnią się między sobą liczbą szczebli zarządzania"}
 ]'::jsonb,
 'c',
 $E$Struktura **płaska ma mniej szczebli i szybszą komunikację**, ale wymaga samodzielnych pracowników, bo nikt nie „prowadzi za rękę" na każdym kroku. Opcje a i b odwracają definicje (wysmukła = dużo szczebli, wolniej; płaska = odwrotnie), opcja d bezzasadnie absolutyzuje wyższość wysmukłej, a e zaprzecza istnieniu różnicy. Sedno: liczba szczebli przekłada się na tempo decyzji i wymaganą samodzielność ludzi. Startup działa płasko i szybko; urząd potrzebuje więcej szczebli kontroli.$E$,
 'e_zar_2026/1'),

('zar-03-007', 'ZAR-03',
 'Cztery dyrektywy sprawnej struktury według A. K. Koźmińskiego to:',
 '[
   {"id":"a","text":"Prostota, oszczędność, przejrzystość, harmonizacja"},
   {"id":"b","text":"Hierarchia, bezosobowość, specjalizacja i pełna dokumentacja"},
   {"id":"c","text":"Planowanie, organizowanie, motywowanie oraz kontrola wyników"},
   {"id":"d","text":"Polityka, ekonomia, technologia i obowiązujące prawo"},
   {"id":"e","text":"Produkt, cena, miejsce i promocja w działaniach firmy"}
 ]'::jsonb,
 'a',
 $E$Determinanty skuteczności struktury wg Koźmińskiego to **prostota, oszczędność, przejrzystość i harmonizacja** — cztery dyrektywy projektowania sprawnej organizacji. Pozostałe zestawy pochodzą z innych modeli: cechy biurokracji Webera, funkcje zarządzania Fayola, czynniki PESTEL oraz marketingowe 4P. Sedno: struktura ma być możliwie prosta, tania w utrzymaniu, czytelna informacyjnie i spójna w przypisaniu władzy do odpowiedzialności. To praktyczna lista kontrolna, gdy projektujesz, kto za co odpowiada w gabinecie.$E$,
 'e_zar_2026/1'),

('zar-03-008', 'ZAR-03',
 'Na czym polega dyrektywa harmonizacji w projektowaniu struktury?',
 '[
   {"id":"a","text":"Struktura ma mieć jak najmniej szczebli zarządzania w pionie"},
   {"id":"b","text":"Koszty utrzymania całej struktury są możliwie jak najniższe"},
   {"id":"c","text":"Obieg informacji w organizacji jest czytelny i jednoznaczny"},
   {"id":"d","text":"Uprawnienia, informacje i odpowiedzialność są w jednym miejscu"},
   {"id":"e","text":"Schemat organizacyjny jest prosty i łatwy do zrozumienia dla wszystkich"}
 ]'::jsonb,
 'd',
 $E$Harmonizacja oznacza, że **uprawnienia, informacje i odpowiedzialność muszą znaleźć się w tym samym miejscu** — kto odpowiada, ten ma władzę i dostęp do informacji potrzebnych do decyzji. Pozostałe opcje opisują inne dyrektywy Koźmińskiego: minimalizację szczebli (część przejrzystości), oszczędność oraz prostotę. Pułapka miesza cztery dyrektywy między sobą. Sedno harmonizacji: rozejście się władzy i odpowiedzialności rodzi sytuacje, w których ktoś odpowiada za coś, na co nie ma wpływu — to częsta przyczyna paraliżu.$E$,
 'e_zar_2026/1'),

('zar-03-009', 'ZAR-03',
 'Typ struktury według Mintzberga charakterystyczny dla zestandaryzowanej produkcji masowej, jak sieć fast food, to:',
 '[
   {"id":"a","text":"Adhokracja"},
   {"id":"b","text":"Biurokracja maszynowa"},
   {"id":"c","text":"Biurokracja profesjonalna"},
   {"id":"d","text":"Struktura prosta"},
   {"id":"e","text":"Struktura dywizjonalna"}
 ]'::jsonb,
 'b',
 $E$**Biurokracja maszynowa** to typ Mintzberga oparty na standaryzacji procesów pracy — powtarzalne, ściśle opisane procedury, jak w sieci fast food. Adhokracja jest jej przeciwieństwem (elastyczna, projektowa, np. agencja kreatywna), biurokracja profesjonalna opiera się na ekspertach (szpital, uczelnia), struktura prosta dotyczy małej firmy, a dywizjonalna dużego koncernu. Sedno: tu sprawność płynie ze standaryzacji *czynności*, a nie z kwalifikacji ludzi. Dlatego pracownik wykonuje krok po kroku ten sam, opisany proces.$E$,
 'e_zar_2026/1'),

('zar-03-010', 'ZAR-03',
 'Szpital i uczelnia, gdzie kluczowi są wysoko wykwalifikowani specjaliści, reprezentują wg Mintzberga typ:',
 '[
   {"id":"a","text":"Struktura prosta typowa dla małej firmy"},
   {"id":"b","text":"Biurokracja maszynowa rodem z taśmy produkcyjnej"},
   {"id":"c","text":"Adhokracja właściwa agencjom kreatywnym"},
   {"id":"d","text":"Struktura dywizjonalna dużego koncernu"},
   {"id":"e","text":"Biurokracja profesjonalna"}
 ]'::jsonb,
 'e',
 $E$**Biurokracja profesjonalna** opiera się na standaryzacji *kwalifikacji* — pracę wykonują wysoko wyspecjalizowani eksperci (lekarze, wykładowcy), którzy mają znaczną autonomię w obrębie swojego fachu. Różni się tym od maszynowej, gdzie standaryzowane są procesy, a nie kompetencje. Pozostałe typy dotyczą małych firm, agencji projektowych lub koncernów. Sedno: w szpitalu to wiedza specjalisty, a nie sztywna procedura, jest głównym mechanizmem koordynacji. Gabinet stomatologiczny ma wiele cech tego typu — ekspert decyduje samodzielnie o leczeniu.$E$,
 'e_zar_2026/1'),

('zar-03-011', 'ZAR-03',
 'Wskaż cechę najlepiej charakteryzującą strukturę macierzową:',
 '[
   {"id":"a","text":"Elastyczność okupiona ryzykiem konfliktu między dwoma przełożonymi"},
   {"id":"b","text":"Prosta hierarchia z jednym przełożonym i całkowicie jasną drogą służbową"},
   {"id":"c","text":"Zupełny brak jakiejkolwiek hierarchii i formalnego podziału zadań w firmie"},
   {"id":"d","text":"Podział wyłącznie według produktów, bez krzyżowania go z funkcjami"},
   {"id":"e","text":"Luźna sieć niezależnych podmiotów zewnętrznych bez wspólnego centrum decyzyjnego"}
 ]'::jsonb,
 'a',
 $E$Strukturę macierzową cechuje **elastyczność okupiona ryzykiem konfliktu** — krzyżowanie funkcji z projektami daje zwinność, ale dwóch przełożonych może wydawać sprzeczne polecenia. Opcja b opisuje strukturę liniową, c przesadnie zaprzecza jakiejkolwiek hierarchii, d to czysta dywizjonalna, a e to struktura sieciowa. Sedno macierzy: zaleta (elastyczność) i wada (napięcia kompetencyjne) wynikają z tej samej cechy — dwuwymiarowości. Dlatego wymaga dojrzałych ludzi i jasnych reguł rozstrzygania sporów.$E$,
 'e_zar_2026/1'),

('zar-03-012', 'ZAR-03',
 'Wskaż rzeczywiste rodzaje struktur organizacyjnych:
1. funkcjonalna
2. macierzowa
3. sieciowa
4. charyzmatyczna
5. transakcyjna',
 '[
   {"id":"a","text":"1, 2, 5"},
   {"id":"b","text":"2, 4, 5"},
   {"id":"c","text":"1, 2, 3"},
   {"id":"d","text":"3, 4, 5"},
   {"id":"e","text":"1, 4, 5"}
 ]'::jsonb,
 'c',
 $E$Rzeczywistymi rodzajami struktur są **funkcjonalna, macierzowa i sieciowa** (1, 2, 3) — wszystkie opisują sposób podziału zadań i podległości. Elementy 4 i 5 są zatrute terminami z innego porządku: „charyzmatyczne" i „transakcyjne" to typy *przywództwa*, nie struktury. Każdy zestaw z numerem 4 lub 5 miesza dwie różne typologie. To zmusza do sprawdzenia każdego numeru: czy opisuje budowę organizacji, czy styl kierowania ludźmi. Klasyczna pułapka na powierzchowne kojarzenie znajomych słów.$E$,
 'e_zar_2026/1'),

('zar-03-013', 'ZAR-03',
 'Która z poniższych NIE jest determinantą skuteczności struktury według Koźmińskiego?',
 '[
   {"id":"a","text":"Prostota rozwiązań"},
   {"id":"b","text":"Oszczędność zasobów"},
   {"id":"c","text":"Przejrzystość informacji"},
   {"id":"d","text":"Charyzmatyczność"},
   {"id":"e","text":"Harmonizacja uprawnień"}
 ]'::jsonb,
 'd',
 $E$Cztery dyrektywy Koźmińskiego to prostota, oszczędność, przejrzystość i harmonizacja — wszystkie dotyczą *budowy* organizacji. **Charyzmatyczność** to cecha osobowa lidera, a nie kryterium projektowania struktury, więc jest szukaną odpowiedzią fałszywą. Pułapka karze pomieszanie cech struktury z cechami przywódcy. Granica jest prosta: dyrektywę struktury da się sprawdzić na schemacie organizacyjnym; charyzmy na schemacie nie zobaczysz.$E$,
 'e_zar_2026/1'),

('zar-03-014', 'ZAR-03',
 'Na jakie pytania odpowiada przede wszystkim struktura organizacyjna?',
 '[
   {"id":"a","text":"Jaką długoterminową wizję firma chce realizować w dalekiej przyszłości"},
   {"id":"b","text":"Kto komu podlega, kto decyduje i kto ponosi odpowiedzialność"},
   {"id":"c","text":"Jakie wartości oraz zwyczaje podzielają nieformalnie pracownicy firmy"},
   {"id":"d","text":"Jakie szanse i zagrożenia niesie dalsze otoczenie polityczne firmy"},
   {"id":"e","text":"Jaką cenę należy ustalić dla poszczególnych produktów oraz usług"}
 ]'::jsonb,
 'b',
 $E$Struktura odpowiada na pytania **kto komu podlega, kto decyduje i kto ponosi odpowiedzialność** — porządkuje władzę, zadania i obieg informacji. Pozostałe opcje należą do innych obszarów: wizja i strategia, kultura organizacyjna, analiza otoczenia oraz polityka cenowa. Sedno: struktura to „mapa odpowiedzialności" organizacji. Gdy w gabinecie nie wiadomo, kto zamawia materiały, a kto odpowiada za grafik — to luka właśnie w strukturze, nie w strategii.$E$,
 'e_zar_2026/1'),

('zar-03-015', 'ZAR-03',
 'Jakimi cechami powinna odznaczać się skuteczna struktura organizacyjna?',
 '[
   {"id":"a","text":"Prosta, przejrzysta, oszczędna i dopasowana do celu"},
   {"id":"b","text":"Maksymalnie rozbudowana, z wieloma szczeblami pośrednimi w pionie"},
   {"id":"c","text":"Identyczna dla każdej firmy niezależnie od jej strategii i otoczenia"},
   {"id":"d","text":"Oparta wyłącznie na nieformalnych relacjach między pracownikami"},
   {"id":"e","text":"Całkowicie pozbawiona podziału zadań i jasnej odpowiedzialności"}
 ]'::jsonb,
 'a',
 $E$Skuteczna struktura jest **prosta, przejrzysta, oszczędna i dopasowana do celu** — to streszczenie dyrektyw Koźmińskiego w praktyce. Pozostałe opcje opisują antywzorce: nadmierna rozbudowa spowalnia decyzje, „jeden schemat dla wszystkich" ignoruje strategię i otoczenie, oparcie wyłącznie na relacjach nieformalnych odbiera przewidywalność, a brak podziału zadań to chaos. Sedno: nie ma jednej najlepszej struktury — jest tylko struktura dopasowana do celu i kontekstu danej firmy.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-03' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
