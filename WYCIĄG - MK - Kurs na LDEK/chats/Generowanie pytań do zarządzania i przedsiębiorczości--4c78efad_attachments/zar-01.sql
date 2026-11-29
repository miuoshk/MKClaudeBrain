-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-01
-- Temat: Zarzadzanie a przywodztwo — istota, roznice, typy przywodztwa
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 0%, Z2 0%, rozklad A-E po 20%)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-01-001', 'ZAR-01',
 'Wskaż prawidłową definicję zarządzania w ujęciu A. K. Koźmińskiego.',
 '[
   {"id":"a","text":"Zdolność prowadzenia ludzi przez atrakcyjną wizję wyzwalającą pragnienie jej realizacji"},
   {"id":"b","text":"Wpływanie na zespół wyłącznie poprzez system nagród i kar za osiągane wyniki"},
   {"id":"c","text":"Świadome tworzenie warunków, by organizacja realizowała cele i przetrwała"},
   {"id":"d","text":"Budowanie emocjonalnego zaufania i poczucia sensu wśród członków zespołu"},
   {"id":"e","text":"Dopasowywanie własnego stylu działania do dojrzałości i gotowości podwładnych"}
 ]'::jsonb,
 'c',
 $E$Zarządzanie definiuje się jako **świadome tworzenie warunków**, w których organizacja realizuje swoje cele i jest zdolna przetrwać — to sprawy „twarde", wymierne i wyuczalne. Pozostałe opisy dotyczą przywództwa: wizji wyzwalającej zaangażowanie, budowania zaufania czy dopasowania stylu do dojrzałości zespołu. Kluczowe rozróżnienie: zarządzanie odpowiada na pytanie *jak* sprawnie osiągnąć cel, a nie *dokąd* i *dlaczego* zmierzamy. Prowadząc własny gabinet, zarządzasz grafikiem i kosztami, ale to przywództwo sprawia, że zespół chce trzymać jakość przy dużym ruchu.$E$,
 'e_zar_2026/1'),

('zar-01-002', 'ZAR-01',
 'Wskaż prawidłową definicję przywództwa.',
 '[
   {"id":"a","text":"Prowadzenie ludzi za sobą przez atrakcyjną wizję wyzwalającą jej realizację"},
   {"id":"b","text":"Świadome tworzenie warunków do realizacji celów i długotrwałego przetrwania organizacji"},
   {"id":"c","text":"Pilnowanie budżetów, procedur, harmonogramów oraz bieżących wyników operacyjnych firmy"},
   {"id":"d","text":"Planowanie, organizowanie, koordynowanie i kontrolowanie materialnych zasobów firmy"},
   {"id":"e","text":"Zapisanie zasad działania organizacji w regulaminach, instrukcjach i procedurach"}
 ]'::jsonb,
 'a',
 $E$Przywództwo to zdolność **prowadzenia ludzi za sobą** dzięki wizji na tyle atrakcyjnej, że wyzwala w nich pragnienie jej realizacji — domena spraw „miękkich", emocjonalnych, opartych na cechach. Pozostałe opcje opisują zarządzanie: tworzenie warunków przetrwania, pilnowanie systemu operacyjnego, klasyczne funkcje kierownicze oraz formalizację. Różnica jest fundamentalna: zarządzanie porządkuje, przywództwo porywa. W praktyce dobry właściciel praktyki łączy oba — bez wizji zespół wykonuje procedury bez energii.$E$,
 'e_zar_2026/1'),

('zar-01-003', 'ZAR-01',
 'Co najtrafniej oddaje różnicę między zarządzaniem a przywództwem?',
 '[
   {"id":"a","text":"Zarządzanie inspiruje ludzi i nadaje wizję, a przywództwo pilnuje budżetu oraz procedur"},
   {"id":"b","text":"Zarządzanie dotyczy spraw miękkich i emocjonalnych, a przywództwo wyłącznie spraw twardych"},
   {"id":"c","text":"Zarządzanie opiera się na wrodzonych cechach, a przywództwa można się stosunkowo łatwo nauczyć"},
   {"id":"d","text":"Zarządzanie pyta jak zrobić to sprawnie, przywództwo dokąd idziemy i dlaczego warto"},
   {"id":"e","text":"Zarządzanie wyznacza ludziom kierunek oraz sens, a przywództwo egzekwuje wyniki i terminy"}
 ]'::jsonb,
 'd',
 $E$Najczystsze ujęcie różnicy: zarządzanie odpowiada na pytanie **„jak zrobić to sprawnie?"**, a przywództwo na **„dokąd idziemy i dlaczego warto?"**. Pozostałe opcje odwracają role — przypisują zarządzaniu inspirację i wizję, a przywództwu pilnowanie budżetu, albo mylą, która domena jest „twarda", a która „miękka". Zarządzanie jest wyuczalne i wymierne; przywództwo opiera się na cechach i wizji. Zdrowa organizacja potrzebuje obu naraz — sam porządek bez kierunku to martwa biurokracja.$E$,
 'e_zar_2026/1'),

('zar-01-004', 'ZAR-01',
 'Klasyczny zestaw funkcji zarządzania — planowanie, organizowanie, rozkazywanie, koordynowanie i kontrolowanie — sformułował:',
 '[
   {"id":"a","text":"Henry Mintzberg"},
   {"id":"b","text":"Henri Fayol"},
   {"id":"c","text":"Frederick Taylor"},
   {"id":"d","text":"Max Weber"},
   {"id":"e","text":"Peter Drucker"}
 ]'::jsonb,
 'b',
 $E$Klasyczny katalog pięciu funkcji administracyjnych — planowanie, organizowanie, rozkazywanie (przewodzenie), koordynowanie i kontrolowanie — pochodzi od **Henriego Fayola**, ojca kierunku administracyjnego. Pozostałe nazwiska to inni klasycy o innych wkładach: Taylor (naukowe zarządzanie i pomiar pracy), Weber (model biurokracji), Mintzberg (role menedżerskie), Drucker (zarządzanie przez cele). Mylenie ich to typowa pułapka egzaminacyjna oparta na rozpoznawaniu samego nazwiska. Fayolowskie funkcje do dziś są szkieletem opisu pracy każdego kierownika.$E$,
 'e_zar_2026/1'),

('zar-01-005', 'ZAR-01',
 'Spośród wymienionych wskaż te, które należą do funkcji zarządzania:
1. planowanie
2. organizowanie
3. charyzmatyczne inspirowanie
4. kontrolowanie
5. wyzwalanie pragnienia wizji
6. budowanie osobistego autorytetu',
 '[
   {"id":"a","text":"1, 2, 6"},
   {"id":"b","text":"2, 4, 6"},
   {"id":"c","text":"1, 5, 6"},
   {"id":"d","text":"3, 4, 6"},
   {"id":"e","text":"1, 2, 4"}
 ]'::jsonb,
 'e',
 $E$Funkcjami zarządzania są **planowanie, organizowanie i kontrolowanie** (1, 2, 4) — czynności systemowe, wymierne, wykonywane wobec zasobów i wyników. Elementy 3, 5 i 6 (charyzmatyczne inspirowanie, wyzwalanie pragnienia wizji, budowanie osobistego autorytetu) to atrybuty **przywództwa**, nie zarządzania — i każdy zestaw, który je zawiera, jest zatruty właśnie przez wmieszanie cechy przywódczej. Pułapka karze studenta, który widzi „znajome zarządcze słowa" i nie sprawdza każdego numeru osobno. W gabinecie kontrola wyników to np. analiza miesięcznych obłożeń foteli.$E$,
 'e_zar_2026/1'),

('zar-01-006', 'ZAR-01',
 'Styl przywództwa, który inspiruje, zmienia sposób myślenia ludzi i odwołuje się do wyższych celów oraz charyzmy lidera, to przywództwo:',
 '[
   {"id":"a","text":"Przywództwo transformacyjne"},
   {"id":"b","text":"Przywództwo transakcyjne typu coś za coś"},
   {"id":"c","text":"Przywództwo liberalne z dużą swobodą"},
   {"id":"d","text":"Przywództwo autokratyczne"},
   {"id":"e","text":"Przywództwo sytuacyjne zależne od zespołu"}
 ]'::jsonb,
 'a',
 $E$Przywództwo **transformacyjne** opiera się na charyzmie, inspiracji i zmianie sposobu myślenia podwładnych w imię wyższych celów — lider „przeobraża" ludzi, podnosząc ich motywację wewnętrzną. Transakcyjne działa odwrotnie: na zasadzie „coś za coś", nagród i kar, sprawdza się w stabilnym otoczeniu. Liberalne daje swobodę, autokratyczne decyduje z góry, a sytuacyjne dobiera styl do dojrzałości zespołu. Mylenie transformacyjnego z transakcyjnym to klasyczne odwrócenie relacji — oba zaczynają się tak samo, lecz mechanizm wpływu mają przeciwny.$E$,
 'e_zar_2026/1'),

('zar-01-007', 'ZAR-01',
 'Styl przywództwa działający na zasadzie „coś za coś" — wymiany nagród i kar za osiągane wyniki, skuteczny w stabilnym otoczeniu — to przywództwo:',
 '[
   {"id":"a","text":"Transformacyjne"},
   {"id":"b","text":"Sytuacyjne"},
   {"id":"c","text":"Transakcyjne"},
   {"id":"d","text":"Służebne"},
   {"id":"e","text":"Partycypacyjne"}
 ]'::jsonb,
 'c',
 $E$Przywództwo **transakcyjne** to wymiana: lider nagradza za wynik i karze za jego brak, opierając się na jasnym kontrakcie wydajnościowym — działa dobrze tam, gdzie zadania są powtarzalne, a otoczenie przewidywalne. Transformacyjne inspiruje i zmienia ludzi, sytuacyjne dopasowuje styl do dojrzałości, służebne stawia lidera w roli wspierającego zespół, a partycypacyjne włącza ludzi w decyzje. Termin „transakcyjne" niesie tu sedno — relacja jest *transakcją*. W gabinecie premia za realizację miesięcznego planu to czysta mechanika transakcyjna.$E$,
 'e_zar_2026/1'),

('zar-01-008', 'ZAR-01',
 'Lider dobiera styl działania w zależności od dojrzałości i gotowości zespołu oraz charakteru problemu. Jest to przywództwo:',
 '[
   {"id":"a","text":"Autokratyczne"},
   {"id":"b","text":"Transakcyjne"},
   {"id":"c","text":"Demokratyczne"},
   {"id":"d","text":"Sytuacyjne"},
   {"id":"e","text":"Transformacyjne"}
 ]'::jsonb,
 'd',
 $E$Przywództwo **sytuacyjne** zakłada, że nie istnieje jeden najlepszy styl — lider elastycznie dostosowuje sposób kierowania do dojrzałości zespołu i specyfiki sytuacji. Autokratyczne decyduje z góry niezależnie od kontekstu, demokratyczne stale włącza zespół, transakcyjne opiera się na nagrodach, a transformacyjne na charyzmie i wizji. Istotą sytuacyjnego jest właśnie *zmienność* stylu w czasie. Z nowym, niedoświadczonym asystentem prowadzisz mocniej za rękę; z samodzielnym higienistą oddajesz swobodę — to ten sam lider w dwóch trybach.$E$,
 'e_zar_2026/1'),

('zar-01-009', 'ZAR-01',
 'Styl, w którym lider postrzega siebie przede wszystkim jako osobę służącą zespołowi i wspierającą jego rozwój, to przywództwo:',
 '[
   {"id":"a","text":"Przywództwo transakcyjne"},
   {"id":"b","text":"Przywództwo służebne"},
   {"id":"c","text":"Przywództwo autokratyczne"},
   {"id":"d","text":"Przywództwo transformacyjne"},
   {"id":"e","text":"Przywództwo liberalne"}
 ]'::jsonb,
 'b',
 $E$Przywództwo **służebne** (*servant leadership*) odwraca klasyczną piramidę: lider jest po to, by służyć zespołowi, usuwać przeszkody i wspierać rozwój ludzi, a nie głównie egzekwować. Transakcyjne opiera się na wymianie nagród, autokratyczne na władzy odgórnej, transformacyjne na charyzmie i wizji, a liberalne na pozostawieniu swobody bez aktywnego wsparcia. Niuans odróżniający służebne od liberalnego: służebny *aktywnie* wspiera, liberalny po prostu nie ingeruje. To podejście dobrze pasuje do małych zespołów eksperckich, jak gabinet stomatologiczny.$E$,
 'e_zar_2026/1'),

('zar-01-010', 'ZAR-01',
 'Która z poniższych NIE jest funkcją zarządzania?',
 '[
   {"id":"a","text":"Planowanie celów"},
   {"id":"b","text":"Organizowanie zasobów"},
   {"id":"c","text":"Kontrolowanie wyników"},
   {"id":"d","text":"Koordynowanie działań"},
   {"id":"e","text":"Charyzmatyzowanie"}
 ]'::jsonb,
 'e',
 $E$Planowanie, organizowanie, kontrolowanie i koordynowanie to klasyczne funkcje zarządzania w ujęciu Fayola — czynności systemowe, wymierne i wyuczalne. **Charyzmatyzowanie** nie należy do tego katalogu: charyzma to atrybut przywódczy, domena „miękka", oparta na cechach osobowych, a nie funkcja kierownicza. Pułapka polega na tym, że brzmi „zarządczo", więc karze pobieżne rozpoznanie. Granica jest prosta: funkcje zarządzania można wpisać do zakresu obowiązków, charyzmy — nie.$E$,
 'e_zar_2026/1'),

('zar-01-011', 'ZAR-01',
 'Wskaż styl, który NIE jest wymieniany jako typ przywództwa:',
 '[
   {"id":"a","text":"Autokratyczny"},
   {"id":"b","text":"Demokratyczny"},
   {"id":"c","text":"Biurokratyczny"},
   {"id":"d","text":"Liberalny typu laissez-faire"},
   {"id":"e","text":"Sytuacyjny zależny od dojrzałości"}
 ]'::jsonb,
 'c',
 $E$Autokratyczny, demokratyczny, liberalny i sytuacyjny to rozpoznawane typy przywództwa, opisujące sposób, w jaki lider wpływa na ludzi i dzieli się decyzją. **Biurokratyczny** to nie styl przywództwa, lecz cecha *organizacji* — model Webera oparty na hierarchii, przepisach i bezosobowości. Pułapka miesza dwa porządki: typologię przywództwa z typologią struktur. Jeśli słowo opisuje raczej system zasad niż relację lider–ludzie, to nie jest styl przywódczy.$E$,
 'e_zar_2026/1'),

('zar-01-012', 'ZAR-01',
 'Które stwierdzenie najlepiej charakteryzuje rolę menedżera (w odróżnieniu od lidera)?',
 '[
   {"id":"a","text":"Daje sens, wizję i energię, budując zaufanie zespołu"},
   {"id":"b","text":"Inspiruje ludzi do wykraczania poza wyznaczone cele"},
   {"id":"c","text":"Zmienia sposób myślenia podwładnych i ich motywację wewnętrzną"},
   {"id":"d","text":"Pilnuje systemu: budżetu, procedur, harmonogramów i wyników"},
   {"id":"e","text":"Wyzwala w ludziach pragnienie realizacji wspólnej wizji"}
 ]'::jsonb,
 'd',
 $E$Menedżer **pilnuje systemu** — budżetu, procedur, harmonogramów i wyników; jego domeną jest sprawność i porządek. Pozostałe opcje opisują lidera: nadawanie sensu, inspirowanie, zmianę myślenia i wyzwalanie pragnienia wizji. To rozróżnienie ról, nie ludzi: jeden człowiek może być zarazem menedżerem i liderem, ale czynności należą do dwóch różnych domen. Puenta egzaminacyjna: menedżer może być liderem, lecz nie każdy lider formalnie zarządza.$E$,
 'e_zar_2026/1'),

('zar-01-013', 'ZAR-01',
 'Spośród wymienionych wskaż te, które są typami przywództwa:
1. biurokratyczne
2. transformacyjne
3. transakcyjne
4. sytuacyjne
5. funkcjonalne',
 '[
   {"id":"a","text":"1, 2, 5"},
   {"id":"b","text":"2, 3, 4"},
   {"id":"c","text":"1, 4, 5"},
   {"id":"d","text":"3, 4, 5"},
   {"id":"e","text":"1, 2, 3"}
 ]'::jsonb,
 'b',
 $E$Typami przywództwa są **transformacyjne, transakcyjne i sytuacyjne** (2, 3, 4) — wszystkie opisują sposób oddziaływania lidera na ludzi. Elementy 1 i 5 to dystraktory z innego porządku: „biurokratyczne" odnosi się do typu struktury organizacyjnej (Weber), a „funkcjonalne" do rodzaju struktury organizacyjnej, nie do stylu przywódczego. Każdy zestaw zawierający 1 lub 5 jest zatruty wmieszaniem terminu strukturalnego między style przywódcze. To zmusza do oceny każdego numeru przez pryzmat: czy opisuje relację lider–ludzie, czy budowę organizacji.$E$,
 'e_zar_2026/1'),

('zar-01-014', 'ZAR-01',
 'Zarządzanie określa się jako sprawy „twarde", a przywództwo jako „miękkie". Co to oznacza dla zarządzania?',
 '[
   {"id":"a","text":"Sprawy twarde, wymierne, których można się nauczyć"},
   {"id":"b","text":"Sprawy miękkie, emocjonalne, oparte na cechach osobowych"},
   {"id":"c","text":"Zdolność wyzwalania pragnienia realizacji atrakcyjnej wizji"},
   {"id":"d","text":"Prowadzenie ludzi za sobą dzięki charyzmie i osobistemu autorytetowi"},
   {"id":"e","text":"Budowanie relacji opartych na inspiracji i wspólnych wartościach"}
 ]'::jsonb,
 'a',
 $E$„Twardość" zarządzania oznacza, że są to sprawy **wymierne i wyuczalne** — budżety, procedury, mierniki, harmonogramy, które da się opanować jak rzemiosło. Pozostałe opcje opisują „miękką" naturę przywództwa: emocje, charyzmę, wizję, relacje oparte na wartościach. Praktyczna konsekwencja jest pokrzepiająca: zarządzania *można się nauczyć*, podczas gdy przywództwo w dużej mierze wyrasta z cech i postawy. Dlatego student może świadomie trenować funkcje kierownicze, zanim „dorośnie" do roli lidera.$E$,
 'e_zar_2026/1'),

('zar-01-015', 'ZAR-01',
 'Która z poniższych NIE jest funkcją zarządzania w klasycznym ujęciu?',
 '[
   {"id":"a","text":"Planowanie celów strategicznych"},
   {"id":"b","text":"Organizowanie dostępnych zasobów"},
   {"id":"c","text":"Motywowanie i przewodzenie ludziom"},
   {"id":"d","text":"Kontrola wyników i korekta działań"},
   {"id":"e","text":"Maksymalizacja kursu akcji"}
 ]'::jsonb,
 'e',
 $E$Planowanie, organizowanie, przewodzenie/motywowanie oraz kontrola z korektą to klasyczne funkcje zarządzania — opisują *czynności* kierownicze, niezależnie od branży i formy prawnej. **Maksymalizacja kursu akcji** to ewentualny cel finansowy określonego typu organizacji, a nie funkcja zarządzania — myli rezultat z procesem. Pułapka karze tych, którzy kojarzą zarządzanie wyłącznie z „robieniem pieniędzy". Funkcja odpowiada na pytanie *co robi kierownik*, a nie *po co istnieje firma*.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-01' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
