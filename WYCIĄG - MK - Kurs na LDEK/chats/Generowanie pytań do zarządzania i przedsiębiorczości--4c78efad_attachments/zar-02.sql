-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-02
-- Temat: Formalizacja. Wady i zalety biurokracji (Weber)
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 7%, Z2 0%, rozklad A3 B4 C2 D3 E3)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-02-001', 'ZAR-02',
 'Wskaż prawidłową definicję formalizacji.',
 '[
   {"id":"a","text":"Nieformalne zwyczaje i niepisane zasady kształtujące codzienne zachowania w zespole"},
   {"id":"b","text":"Pisemne sformułowanie reguł i norm regulujących funkcjonowanie organizacji"},
   {"id":"c","text":"Spłaszczanie hierarchii w celu przyspieszenia obiegu decyzji i informacji"},
   {"id":"d","text":"Dobór stylu kierowania do dojrzałości i gotowości podwładnych w zespole"},
   {"id":"e","text":"Wpływanie na ludzi przez atrakcyjną wizję wyzwalającą ich zaangażowanie"}
 ]'::jsonb,
 'b',
 $E$Formalizacja to **pisemne sformułowanie reguł i norm** regulujących funkcjonowanie organizacji — regulaminów, procedur, zakresów obowiązków, instrukcji. U jej podstaw leży potrzeba standaryzacji, powtarzalności i przewidywalności działań. Pozostałe opcje opisują co innego: zwyczaje nieformalne, spłaszczanie struktury, przywództwo sytuacyjne czy oddziaływanie wizją. Praktycznie: spisany zakres obowiązków higienistki w gabinecie to akt formalizacji — każdy wie, kto za co odpowiada.$E$,
 'e_zar_2026/1'),

('zar-02-002', 'ZAR-02',
 'Która z poniższych potrzeb NIE leży u podstaw formalizacji?',
 '[
   {"id":"a","text":"Standaryzacji"},
   {"id":"b","text":"Powtarzalności"},
   {"id":"c","text":"Przewidywalności"},
   {"id":"d","text":"Improwizacji"},
   {"id":"e","text":"Kontroli"}
 ]'::jsonb,
 'd',
 $E$Formalizacja wyrasta z potrzeby standaryzacji, powtarzalności, przewidywalności i kontroli — chodzi o to, by działania były powielalne i policzalne. **Improwizacja** stoi do tego w opozycji: to działanie spontaniczne, poza spisanymi regułami, którego formalizacja właśnie ma ograniczać. Pułapka karze skojarzenie „każde zarządcze słowo pasuje". W praktyce nadmiar improwizacji w procedurach medycznych jest niebezpieczny — stąd ich ścisła formalizacja.$E$,
 'e_zar_2026/1'),

('zar-02-003', 'ZAR-02',
 'Model biurokracji jako technicznie najbardziej racjonalnej formy organizacji formalnej sformułował:',
 '[
   {"id":"a","text":"Max Weber"},
   {"id":"b","text":"Henri Fayol"},
   {"id":"c","text":"Frederick Taylor"},
   {"id":"d","text":"Henry Mintzberg"},
   {"id":"e","text":"Michael Porter"}
 ]'::jsonb,
 'a',
 $E$Model „idealnej" biurokracji jako najbardziej racjonalnej formy organizacji opracował **Max Weber** — porównywał ją do maszyny wobec pracy ręcznej. Pozostałe nazwiska to inni klasycy: Fayol (funkcje zarządzania), Taylor (naukowe zarządzanie), Mintzberg (role i typy struktur), Porter (łańcuch wartości, pięć sił). U Webera „biurokracja" nie była obelgą, lecz wzorcem sprawności. Mylenie autorów to typowa pułapka oparta na samym rozpoznaniu znajomego nazwiska.$E$,
 'e_zar_2026/1'),

('zar-02-004', 'ZAR-02',
 'Która cecha NIE należy do idealnej biurokracji Webera?',
 '[
   {"id":"a","text":"Hierarchiczność i jasny podział szczebli władzy między stanowiskami w organizacji"},
   {"id":"b","text":"Bezosobowość decyzji niezależnych od osobistych sympatii i antypatii kierownika"},
   {"id":"c","text":"Awans i dobór pracowników oparty na znajomościach oraz osobistej lojalności"},
   {"id":"d","text":"Działanie według spisanych przepisów oraz starannie utrwalonej dokumentacji"},
   {"id":"e","text":"Specjalizacja i wyraźny podział pracy pomiędzy poszczególne stanowiska w firmie"}
 ]'::jsonb,
 'c',
 $E$Biurokracja Webera opiera się na **kwalifikacjach formalnych** — awans i dobór ludzi za kompetencje, a nie za znajomości czy lojalność. Opcja wskazująca awans „po znajomości" jest zatem zaprzeczeniem modelu i stanowi szukaną odpowiedź fałszywą. Hierarchiczność, bezosobowość, działanie wg przepisów i specjalizacja to autentyczne cechy modelu. Sedno Webera: władza płynie ze stanowiska i kompetencji, nie z osobistych relacji — to właśnie czyni ją „bezosobową" i sprawiedliwą.$E$,
 'e_zar_2026/1'),

('zar-02-005', 'ZAR-02',
 'Wskaż cechy idealnej biurokracji w ujęciu Webera:
1. hierarchiczność
2. bezosobowość
3. specjalizacja
4. improwizacja decyzji
5. nieformalność relacji
6. brak dokumentacji',
 '[
   {"id":"a","text":"1, 4, 6"},
   {"id":"b","text":"2, 3, 6"},
   {"id":"c","text":"3, 4, 6"},
   {"id":"d","text":"1, 5, 6"},
   {"id":"e","text":"1, 2, 3"}
 ]'::jsonb,
 'e',
 $E$Cechami biurokracji Webera są **hierarchiczność, bezosobowość i specjalizacja** (1, 2, 3) — wszystkie opisują racjonalny, przewidywalny porządek organizacji. Elementy 4, 5 i 6 są jej zaprzeczeniem: improwizacja decyzji, nieformalność relacji i brak dokumentacji to dokładnie to, co model Webera eliminuje. Każdy zestaw zawierający 4, 5 lub 6 jest zatruty wmieszaniem antycechy. To zmusza do oceny każdego numeru osobno, a nie wybierania „znajomo brzmiącego" zestawu.$E$,
 'e_zar_2026/1'),

('zar-02-006', 'ZAR-02',
 'Która z poniższych NIE jest zaletą formalizacji?',
 '[
   {"id":"a","text":"Przewidywalność podejmowanych działań"},
   {"id":"b","text":"Wzrost elastyczności i kreatywności"},
   {"id":"c","text":"Równe i sprawiedliwe traktowanie pracowników"},
   {"id":"d","text":"Łatwiejsza kontrola oraz szkolenie nowych osób"},
   {"id":"e","text":"Jasny podział odpowiedzialności i zadań"}
 ]'::jsonb,
 'b',
 $E$Formalizacja daje przewidywalność, równe traktowanie, łatwiejszą kontrolę i jasny podział odpowiedzialności — porządkuje organizację. **Wzrost elastyczności i kreatywności** nie jest jej zaletą; przeciwnie, nadmiar procedur zwykle te cechy *ogranicza*. To klasyczne odwrócenie: student kojarzy „dobrą cechę firmy" i zakłada, że formalizacja ją wzmacnia. W gabinecie sztywne procedury zwiększają bezpieczeństwo, ale potrafią zdusić elastyczne reagowanie na nietypowego pacjenta.$E$,
 'e_zar_2026/1'),

('zar-02-007', 'ZAR-02',
 'Która sytuacja jest typową WADĄ nadmiernej biurokracji?',
 '[
   {"id":"a","text":"Sprawiedliwość i równość traktowania"},
   {"id":"b","text":"Jasny podział odpowiedzialności"},
   {"id":"c","text":"Przerost formy nad treścią"},
   {"id":"d","text":"Przewidywalność rezultatów"},
   {"id":"e","text":"Efektywność w stabilnym otoczeniu"}
 ]'::jsonb,
 'c',
 $E$Typową wadą nadmiernej biurokracji jest **przerost formy nad treścią** — procedura staje się ważniejsza niż cel, dla którego powstała. Pozostałe opcje to faktyczne zalety modelu: sprawiedliwość, jasna odpowiedzialność, przewidywalność i efektywność w stabilnym otoczeniu. Pułapka miesza zalety z wadami tego samego modelu. Obrazowo: szpital potrzebuje procedur bezpieczeństwa, ale gdy każda drobna decyzja wymaga pięciu podpisów, pacjent czeka, a sens działania ucieka.$E$,
 'e_zar_2026/1'),

('zar-02-008', 'ZAR-02',
 'Zjawisko, w którym sztywne trzymanie się procedur prowadzi do nieumiejętności reagowania na sytuacje nietypowe, określa się jako:',
 '[
   {"id":"a","text":"Efekt wyuczonej nieudolności"},
   {"id":"b","text":"Efekt aureoli i pierwszego wrażenia"},
   {"id":"c","text":"Efekt synergii zespołowej"},
   {"id":"d","text":"Efekt korzyści skali produkcji"},
   {"id":"e","text":"Efekt krzywej doświadczenia"}
 ]'::jsonb,
 'a',
 $E$**Efekt wyuczonej nieudolności** to sytuacja, w której pracownicy tak przywykają do procedur, że tracą zdolność reagowania, gdy rzeczywistość wykracza poza schemat — paradoksalny skutek nadmiaru biurokracji. Pozostałe efekty pochodzą z innych obszarów: aureoli z psychologii ocen, synergia z teorii zespołów, korzyści skali i krzywa doświadczenia z ekonomiki produkcji. Sedno pojęcia: to *wyuczona* niezdolność — wprost wytworzona przez sztywny system. W gabinecie objawia się paraliżem przy pacjencie spoza standardowej ścieżki.$E$,
 'e_zar_2026/1'),

('zar-02-009', 'ZAR-02',
 'Wskaż prawdziwe zalety formalizacji:
1. porządek i przewidywalność
2. równe traktowanie
3. łatwiejsze szkolenie nowych osób
4. wzrost spontaniczności
5. eliminacja wszelkiej kontroli',
 '[
   {"id":"a","text":"1, 3, 5"},
   {"id":"b","text":"2, 4, 5"},
   {"id":"c","text":"1, 2, 5"},
   {"id":"d","text":"1, 2, 3"},
   {"id":"e","text":"3, 4, 5"}
 ]'::jsonb,
 'd',
 $E$Realnymi zaletami formalizacji są **porządek i przewidywalność, równe traktowanie oraz łatwiejsze szkolenie** nowych osób (1, 2, 3) — spisane zasady pozwalają szybko wdrożyć pracownika. Elementy 4 i 5 są zatrute: formalizacja *ogranicza* spontaniczność, a nie ją zwiększa, i *ułatwia* kontrolę, zamiast ją eliminować. Każdy zestaw z numerem 4 lub 5 zawiera twierdzenie sprzeczne z istotą formalizacji. Trzeba ocenić każdy element wobec pytania, czy spisana reguła go wzmacnia, czy znosi.$E$,
 'e_zar_2026/1'),

('zar-02-010', 'ZAR-02',
 'Która z cech NIE charakteryzuje idealnej biurokracji Webera?',
 '[
   {"id":"a","text":"Hierarchiczność szczebli"},
   {"id":"b","text":"Specjalizacja stanowisk"},
   {"id":"c","text":"Bezosobowość decyzji"},
   {"id":"d","text":"Pisemna dokumentacja"},
   {"id":"e","text":"Improwizacyjność"}
 ]'::jsonb,
 'e',
 $E$Hierarchiczność, specjalizacja, bezosobowość i pisemna dokumentacja to filary modelu Webera — wszystkie służą racjonalności i przewidywalności. **Improwizacyjność** jest zaprzeczeniem biurokracji: model opiera się na działaniu według spisanych przepisów, a nie na działaniu ad hoc. Pułapka karze szukanie „znajomo brzmiącego" terminu zarządczego bez sprawdzenia, czy pasuje do modelu. Granica jest prosta: co da się zapisać w regulaminie, należy do biurokracji; improwizacji zapisać się nie da.$E$,
 'e_zar_2026/1'),

('zar-02-011', 'ZAR-02',
 'Jak należy rozumieć pojęcie biurokracji w ujęciu Maxa Webera?',
 '[
   {"id":"a","text":"Pejoratywne określenie nieefektywnego urzędu pełnego zbędnych i uciążliwych procedur"},
   {"id":"b","text":"Model technicznie najbardziej racjonalnej i efektywnej organizacji formalnej"},
   {"id":"c","text":"Spontaniczny układ relacji powstający całkowicie poza oficjalną strukturą firmy"},
   {"id":"d","text":"Sieć luźno powiązanych podmiotów współpracujących na zasadzie szerokiego outsourcingu"},
   {"id":"e","text":"Styl kierowania oparty na charyzmie i silnym osobistym autorytecie przywódcy"}
 ]'::jsonb,
 'b',
 $E$U Webera biurokracja to **model technicznie najbardziej racjonalnej i efektywnej** organizacji formalnej — nie obelga, lecz wzorzec sprawności porównywany do maszyny wobec pracy ręcznej. Potoczne, pejoratywne znaczenie „urzędniczego bałaganu" jest tu dystraktorem żerującym na codziennym skojarzeniu. Pozostałe opcje opisują organizację nieformalną, strukturę sieciową i przywództwo charyzmatyczne. Kluczowy niuans: Weber opisywał *typ idealny* — wzorzec analityczny, nie ocenę.$E$,
 'e_zar_2026/1'),

('zar-02-012', 'ZAR-02',
 'Kiedy ujawniają się główne wady biurokracji?',
 '[
   {"id":"a","text":"Przy nadmiarze, gdy procedura staje się ważniejsza niż realny cel"},
   {"id":"b","text":"W każdej sytuacji, niezależnie od stopnia sformalizowania organizacji"},
   {"id":"c","text":"Wyłącznie w organizacjach publicznych i administracji państwowej szczebla centralnego"},
   {"id":"d","text":"Tylko w bardzo małych organizacjach o całkowicie płaskiej strukturze"},
   {"id":"e","text":"Jedynie wtedy, gdy w firmie brakuje spisanych regulaminów i procedur"}
 ]'::jsonb,
 'a',
 $E$Wady biurokracji ujawniają się **przy jej nadmiarze** — gdy procedura przerasta cel, decyzje się opóźniają, a ludzie unikają odpowiedzialności. To kwestia miary, nie samej obecności reguł: w odpowiedniej dawce formalizacja pomaga. Pozostałe opcje są zbyt skrajne lub fałszywe — wady nie pojawiają się „zawsze", nie dotyczą tylko sektora publicznego ani nie wynikają z braku procedur. Trafna metafora: formalizacja jest jak sól — bez niej mdło, w nadmiarze niejadalnie.$E$,
 'e_zar_2026/1'),

('zar-02-013', 'ZAR-02',
 'Jaki jest podstawowy cel formalizacji w organizacji?',
 '[
   {"id":"a","text":"Aby znacząco zwiększyć charyzmę i osobisty autorytet kierowników"},
   {"id":"b","text":"Aby całkowicie wyeliminować wszelką potrzebę kontroli wyników pracy"},
   {"id":"c","text":"Aby spłaszczyć strukturę firmy i znieść wszelką hierarchię służbową"},
   {"id":"d","text":"Aby zastąpić całą strategię firmy zbiorem sztywnych procedur"},
   {"id":"e","text":"Aby ludzie wiedzieli, kto za co odpowiada i jak wykonać zadanie"}
 ]'::jsonb,
 'e',
 $E$Celem formalizacji jest to, **by ludzie wiedzieli, kto za co odpowiada**, jak wykonać zadanie, gdzie przekazać informację i według jakich kryteriów decydować. Pozostałe opcje mylą formalizację z czymś innym albo wyolbrzymiają ją do absurdu — nie buduje charyzmy, nie znosi kontroli ani hierarchii, nie zastępuje strategii. Sedno: formalizacja porządkuje *odpowiedzialność i sposób działania*. W rosnącym gabinecie to ona zapobiega chaosowi, gdy dochodzą nowi pracownicy.$E$,
 'e_zar_2026/1'),

('zar-02-014', 'ZAR-02',
 'Wskaż prawdziwe wady nadmiernej formalizacji:
1. szybszy rozwój kreatywności
2. lepsze szkolenie pracowników
3. opóźnianie decyzji
4. unikanie odpowiedzialności
5. spadek elastyczności',
 '[
   {"id":"a","text":"1, 2, 4"},
   {"id":"b","text":"2, 3, 5"},
   {"id":"c","text":"1, 4, 5"},
   {"id":"d","text":"3, 4, 5"},
   {"id":"e","text":"1, 2, 3"}
 ]'::jsonb,
 'd',
 $E$Wadami nadmiernej formalizacji są **opóźnianie decyzji, unikanie odpowiedzialności i spadek elastyczności** (3, 4, 5) — wszystkie wynikają z przerostu procedur nad celem. Elementy 1 i 2 to zalety (szkolenie) lub wręcz przeciwieństwo wady (kreatywność, którą nadmiar reguł dusi), więc każdy zestaw je zawierający jest zatruty. Niekompletność i zatrucie trzeba wychwycić osobno dla każdego numeru. W praktyce nadmiar podpisów pod prostą decyzją to żywy przykład wszystkich trzech wad naraz.$E$,
 'e_zar_2026/1'),

('zar-02-015', 'ZAR-02',
 'Zasada, zgodnie z którą awans i dobór pracowników opiera się na kompetencjach, a nie na znajomościach, to:',
 '[
   {"id":"a","text":"Bezosobowość"},
   {"id":"b","text":"Kwalifikacje formalne"},
   {"id":"c","text":"Hierarchiczność"},
   {"id":"d","text":"Dokumentacja"},
   {"id":"e","text":"Specjalizacja"}
 ]'::jsonb,
 'b',
 $E$Zasada awansu i doboru ludzi za kompetencje, a nie za znajomości, to **kwalifikacje formalne** — jeden z filarów modelu Webera gwarantujący merytokrację. Bezosobowość dotyczy niezależności decyzji od sympatii, hierarchiczność — podziału szczebli, dokumentacja — pisemności, a specjalizacja — podziału pracy. Niuans jest subtelny: bezosobowość i kwalifikacje formalne bywają mylone, lecz pierwsza dotyczy *sposobu decydowania*, druga *podstawy awansu*. To właśnie kwalifikacje formalne odróżniają nowoczesny urząd od nepotyzmu.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-02' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
