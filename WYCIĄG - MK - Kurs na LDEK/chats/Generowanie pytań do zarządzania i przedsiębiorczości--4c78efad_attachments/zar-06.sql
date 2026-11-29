-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-06
-- Temat: Zarzadzanie wiedza (DIKW, Nonaka-Takeuchi, model SECI)
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 0%, Z2 0%, rozklad po 3)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-06-001', 'ZAR-06',
 'Wskaż prawidłową definicję wiedzy w ujęciu zarządzania.',
 '[
   {"id":"a","text":"Surowe, niepołączone fakty pozbawione kontekstu i interpretacji"},
   {"id":"b","text":"Dane umieszczone w określonym kontekście, lecz bez doświadczenia"},
   {"id":"c","text":"Uporządkowane informacje pozwalające działać skuteczniej"},
   {"id":"d","text":"Styl kierowania dopasowany do dojrzałości i gotowości podwładnych"},
   {"id":"e","text":"Pisemne reguły i normy regulujące funkcjonowanie całej organizacji"}
 ]'::jsonb,
 'c',
 $E$Wiedza to **uporządkowane informacje pozwalające działać skuteczniej** — informacja połączona z doświadczeniem, dzięki której wiadomo, *jak* coś zrobić. Opcja a opisuje dane, b informację, d przywództwo, e formalizację. Sedno hierarchii DIKW: dane to fakty, informacja to dane w kontekście, wiedza to umiejętność ich wykorzystania. W nowoczesnej gospodarce wiedza bywa cenniejsza niż maszyny — firma konsultingowa czy gabinet specjalisty sprzedaje właśnie ją.$E$,
 'e_zar_2026/1'),

('zar-06-002', 'ZAR-06',
 'Wskaż prawidłową kolejność elementów w piramidzie DIKW (od dołu do góry).',
 '[
   {"id":"a","text":"Dane, informacja, wiedza, mądrość"},
   {"id":"b","text":"Informacja, dane, mądrość, a na końcu wiedza praktyczna"},
   {"id":"c","text":"Mądrość, wiedza, informacja, a na samym dole surowe dane"},
   {"id":"d","text":"Wiedza, dane, informacja, a następnie zgromadzona mądrość"},
   {"id":"e","text":"Dane, wiedza, informacja, a na szczycie pełna mądrość"}
 ]'::jsonb,
 'a',
 $E$Piramida DIKW przebiega: **dane → informacja → wiedza → mądrość**. Dane to surowe fakty („37"), informacja to dane w kontekście („37 pacjentów dziś"), wiedza dokłada doświadczenie („wtorki są najbardziej obłożone"), a mądrość to umiejętność dobrego działania na tej podstawie. Pozostałe opcje mieszają kolejność, łamiąc logikę narastania wartości. Sedno: każdy szczebel wzbogaca poprzedni. Analizując dane gabinetu, przechodzisz tę drogę — od liczby wizyt po decyzję, kiedy zatrudnić drugiego asystenta.$E$,
 'e_zar_2026/1'),

('zar-06-003', 'ZAR-06',
 'Który przykład najlepiej ilustruje wiedzę JAWNĄ (explicit)?',
 '[
   {"id":"a","text":"Intuicja doświadczonego chirurga wypracowana latami praktyki"},
   {"id":"b","text":"Wyczucie negocjatora trudne do przekazania słowami"},
   {"id":"c","text":"Nawyki ruchowe nabyte przez wielokrotne powtarzanie zabiegu"},
   {"id":"d","text":"Spisana instrukcja obsługi urządzenia lub procedura medyczna"},
   {"id":"e","text":"Osobiste przeczucie dotyczące zachowania konkretnego klienta"}
 ]'::jsonb,
 'd',
 $E$Wiedza **jawna** (*explicit*) to wiedza dająca się zapisać i przekazać — jak **spisana instrukcja czy procedura medyczna**. Pozostałe opcje to wiedza ukryta (*tacit*): intuicja, wyczucie, nawyki ruchowe i przeczucia tkwią w doświadczeniu człowieka i trudno je skodyfikować. Sedno rozróżnienia (Nonaka i Takeuchi): jawną można wysłać mailem, ukrytą trzeba przekazać przez wspólną praktykę. Protokół postępowania przy znieczuleniu jest jawny; „czucie igły" doświadczonego stomatologa — ukryte.$E$,
 'e_zar_2026/1'),

('zar-06-004', 'ZAR-06',
 'Który z poniższych jest przykładem wiedzy UKRYTEJ (tacit)?',
 '[
   {"id":"a","text":"Raport finansowy"},
   {"id":"b","text":"Intuicja chirurga"},
   {"id":"c","text":"Instrukcja obsługi"},
   {"id":"d","text":"Procedura BHP"},
   {"id":"e","text":"Cennik usług"}
 ]'::jsonb,
 'b',
 $E$**Intuicja chirurga** to klasyczna wiedza ukryta (*tacit*) — siedzi w doświadczeniu, trudno ją zapisać i przekazać inaczej niż przez praktykę u boku mistrza. Raport, instrukcja, procedura BHP i cennik to wiedza jawna: skodyfikowana, łatwa do przekazania. Sedno: ukryta jest źródłem przewagi właśnie dlatego, że trudno ją skopiować. Gdy doświadczony lekarz odchodzi i nie przekaże swojego „wyczucia", gabinet traci wartość, której nie było w żadnym dokumencie.$E$,
 'e_zar_2026/1'),

('zar-06-005', 'ZAR-06',
 'Wskaż cechy wiedzy jako zasobu:
1. nie zużywa się przy używaniu
2. mnoży się przez dzielenie
3. trudna do skopiowania
4. zużywa się jak paliwo
5. maleje przy przekazywaniu
6. nie daje żadnej przewagi',
 '[
   {"id":"a","text":"1, 4, 6"},
   {"id":"b","text":"2, 3, 6"},
   {"id":"c","text":"3, 4, 6"},
   {"id":"d","text":"1, 5, 6"},
   {"id":"e","text":"1, 2, 3"}
 ]'::jsonb,
 'e',
 $E$Cechami wiedzy jako zasobu są: **nie zużywa się przy używaniu, mnoży się przez dzielenie i jest trudna do skopiowania** (1, 2, 3) — to czyni ją źródłem trwałej przewagi. Elementy 4, 5 i 6 są jej zaprzeczeniem: wiedza nie zużywa się jak paliwo, nie maleje przy przekazywaniu i właśnie daje przewagę. Każdy zestaw je zawierający jest zatruty antycechą. To zmusza do oceny każdego numeru osobno — pułapka karze odruch „zaznaczę zestaw z jedną znaną cechą".$E$,
 'e_zar_2026/1'),

('zar-06-006', 'ZAR-06',
 'Podział wiedzy na jawną i ukrytą spopularyzowali:',
 '[
   {"id":"a","text":"Nonaka i Takeuchi"},
   {"id":"b","text":"Peters oraz Waterman"},
   {"id":"c","text":"Hammer i Champy"},
   {"id":"d","text":"Kaplan oraz Norton"},
   {"id":"e","text":"Porter i Lawler"}
 ]'::jsonb,
 'a',
 $E$Podział wiedzy na jawną (*explicit*) i ukrytą (*tacit*) oraz model jej konwersji rozwinęli **Nonaka i Takeuchi**. Pozostałe pary to autorzy innych koncepcji: Peters i Waterman (model 7S, doskonałość), Hammer i Champy (reengineering procesów), Kaplan i Norton (zrównoważona karta wyników), Porter i Lawler (teoria motywacji). Sedno: to Nonaka i Takeuchi pokazali, że organizacja uczy się, zamieniając wiedzę ukrytą w jawną i odwrotnie. Mylenie autorów to typowa pułapka na rozpoznanie nazwiska.$E$,
 'e_zar_2026/1'),

('zar-06-007', 'ZAR-06',
 'Przekazywanie wiedzy ukrytej bezpośrednio od mistrza do ucznia (ukryta → ukryta) w modelu SECI to:',
 '[
   {"id":"a","text":"Eksternalizacja"},
   {"id":"b","text":"Kombinacja"},
   {"id":"c","text":"Socjalizacja"},
   {"id":"d","text":"Internalizacja"},
   {"id":"e","text":"Standaryzacja"}
 ]'::jsonb,
 'c',
 $E$**Socjalizacja** to konwersja wiedzy ukrytej w ukrytą — uczeń przejmuje „wyczucie" od mistrza przez wspólną praktykę i obserwację, bez słów. Eksternalizacja zamienia ukrytą w jawną (spisanie), kombinacja łączy jawną z jawną, internalizacja zamienia jawną w ukrytą (nauka przez praktykę). „Standaryzacja" nie należy do modelu SECI. Sedno: socjalizacja to nauka „przy fotelu" — młody stomatolog uczy się od doświadczonego nie z podręcznika, lecz patrząc na jego ręce.$E$,
 'e_zar_2026/1'),

('zar-06-008', 'ZAR-06',
 'Spisanie i sformalizowanie wiedzy dotąd istniejącej tylko w głowie eksperta (ukryta → jawna) w modelu SECI to:',
 '[
   {"id":"a","text":"Socjalizacja wiedzy"},
   {"id":"b","text":"Kombinacja elementów"},
   {"id":"c","text":"Internalizacja w praktyce"},
   {"id":"d","text":"Eksternalizacja"},
   {"id":"e","text":"Specjalizacja zadań"}
 ]'::jsonb,
 'd',
 $E$**Eksternalizacja** to konwersja wiedzy ukrytej w jawną — wyciągnięcie „wyczucia" eksperta na zewnątrz w formie procedury, opisu czy schematu. Socjalizacja przekazuje ukrytą bez kodyfikacji, kombinacja łączy jawną z jawną, internalizacja zamienia jawną w ukrytą. „Specjalizacja" nie należy do SECI. Sedno: eksternalizacja jest kluczowa dla organizacji, bo uniezależnia ją od konkretnych głów. Gdy spiszesz autorski protokół leczenia, gabinet zyskuje wiedzę, która nie odejdzie razem z autorem.$E$,
 'e_zar_2026/1'),

('zar-06-009', 'ZAR-06',
 'Wskaż prawdziwe stwierdzenie dotyczące wiedzy jako zasobu.',
 '[
   {"id":"a","text":"Zużywa się tym szybciej, im częściej jest wykorzystywana w pracy"},
   {"id":"b","text":"Nie zużywa się, a dzielenie się nią może ją pomnażać"},
   {"id":"c","text":"Maleje za każdym razem, gdy zostaje przekazana innej osobie"},
   {"id":"d","text":"Jest łatwa do skopiowania i nie daje żadnej trwałej przewagi"},
   {"id":"e","text":"Ma wartość wyłącznie wtedy, gdy pozostaje w głowie jednostki"}
 ]'::jsonb,
 'b',
 $E$Prawdziwe jest, że wiedza **nie zużywa się, a dzielenie się nią może ją pomnażać** — to cecha odróżniająca ją od zasobów materialnych. Pozostałe opcje przeczą jej naturze: nie zużywa się przez używanie, nie maleje przy przekazywaniu, jest trudna do skopiowania i zyskuje wartość właśnie wtedy, gdy staje się dostępna dla innych. Sedno: wiedza rośnie w obiegu. Dzielenie się know-how w zespole gabinetu podnosi jakość całej praktyki, a nie „rozcieńcza" kompetencji.$E$,
 'e_zar_2026/1'),

('zar-06-010', 'ZAR-06',
 'Która z poniższych czynności NIE należy do procesu zarządzania wiedzą?',
 '[
   {"id":"a","text":"Pozyskiwanie wiedzy"},
   {"id":"b","text":"Przechowywanie wiedzy"},
   {"id":"c","text":"Udostępnianie wiedzy"},
   {"id":"d","text":"Wykorzystywanie wiedzy"},
   {"id":"e","text":"Niszczenie wiedzy"}
 ]'::jsonb,
 'e',
 $E$Zarządzanie wiedzą obejmuje pozyskiwanie, tworzenie, przechowywanie, udostępnianie i wykorzystywanie wiedzy. **Niszczenie wiedzy** nie jest jego elementem — przeczy całemu celowi, jakim jest gromadzenie i pomnażanie zasobu wiedzy. Pułapka karze wybór „znajomo brzmiącego" czasownika bez sprawdzenia, czy buduje, czy burzy. Sedno: dobre zarządzanie wiedzą chroni ją przed utratą (np. przy odejściu pracownika), a nie celowo ją usuwa.$E$,
 'e_zar_2026/1'),

('zar-06-011', 'ZAR-06',
 'Na czym polega podstawowy problem wiedzy jako zasobu?',
 '[
   {"id":"a","text":"Szybko się starzeje, a dawna przewaga bywa już tylko standardem"},
   {"id":"b","text":"Nigdy się nie dezaktualizuje i pozostaje przewagą firmy na zawsze"},
   {"id":"c","text":"Można ją zmagazynować jak surowiec i spokojnie odłożyć na później"},
   {"id":"d","text":"Jest tym cenniejsza, im mniej osób w firmie ma do niej dostęp"},
   {"id":"e","text":"Zużywa się dokładnie tak samo jak paliwo, materiały lub energia"}
 ]'::jsonb,
 'a',
 $E$Podstawowy problem to **szybkie starzenie się wiedzy** — to, co pięć lat temu było przewagą, dziś bywa standardem albo wręcz przeszkodą. Pozostałe opcje są fałszywe: wiedza się dezaktualizuje, nie da się jej magazynować jak surowca, zyskuje wartość przez dzielenie (nie przez ograniczanie dostępu) i nie zużywa się jak paliwo. Sedno: wiedza wymaga ciągłej aktualizacji. W stomatologii protokół sprzed dekady może dziś być niezgodny z aktualnymi wytycznymi — stąd obowiązek ustawicznego kształcenia.$E$,
 'e_zar_2026/1'),

('zar-06-012', 'ZAR-06',
 'Czym w hierarchii DIKW jest informacja?',
 '[
   {"id":"a","text":"Surowe fakty bez żadnego kontekstu"},
   {"id":"b","text":"Umiejętność dobrego działania i decyzji"},
   {"id":"c","text":"Dane umieszczone w kontekście"},
   {"id":"d","text":"Pisemne procedury organizacyjne"},
   {"id":"e","text":"Intuicja oparta na doświadczeniu"}
 ]'::jsonb,
 'c',
 $E$Informacja to **dane umieszczone w kontekście** — krok wyżej niż surowe fakty, lecz niżej niż wiedza. „37" to dana; „37 pacjentów przyjętych dziś" to już informacja. Opcja a opisuje dane, b mądrość, e wiedzę/intuicję, d to procedura (forma wiedzy jawnej). Sedno: kontekst zamienia liczbę w sens. Surowy zapis z systemu rejestracji staje się informacją, gdy wiesz, czego dotyczy i w jakim okresie — dopiero wtedy da się go użyć do decyzji.$E$,
 'e_zar_2026/1'),

('zar-06-013', 'ZAR-06',
 'Wskaż etapy należące do procesu zarządzania wiedzą:
1. pozyskiwanie
2. przechowywanie
3. udostępnianie
4. ukrywanie przed zespołem
5. celowe niszczenie',
 '[
   {"id":"a","text":"1, 2, 5"},
   {"id":"b","text":"2, 4, 5"},
   {"id":"c","text":"3, 4, 5"},
   {"id":"d","text":"1, 2, 3"},
   {"id":"e","text":"1, 4, 5"}
 ]'::jsonb,
 'd',
 $E$Etapami zarządzania wiedzą są **pozyskiwanie, przechowywanie i udostępnianie** (1, 2, 3) — obok tworzenia i wykorzystywania. Elementy 4 i 5 (ukrywanie, niszczenie) są zaprzeczeniem idei zarządzania wiedzą, której celem jest jej obieg i pomnażanie. Każdy zestaw je zawierający jest zatruty antyetapem. Sedno: trzeba ocenić każdy numer wobec pytania, czy *wspiera* obieg wiedzy, czy go *blokuje*. Ukrywanie know-how przed zespołem to typowy błąd, który zubaża całą organizację.$E$,
 'e_zar_2026/1'),

('zar-06-014', 'ZAR-06',
 'Kiedy, według koncepcji organizacji uczącej się, organizacja naprawdę się uczy?',
 '[
   {"id":"a","text":"Gdy cała wiedza pozostaje wyłącznie w głowach pojedynczych ekspertów firmy"},
   {"id":"b","text":"Gdy wiedza staje się dostępna dla innych, nie zostaje w jednostkach"},
   {"id":"c","text":"Gdy firma celowo ukrywa posiadaną wiedzę przed własnymi pracownikami"},
   {"id":"d","text":"Gdy pracownicy nigdy nie dzielą się swoim doświadczeniem zawodowym"},
   {"id":"e","text":"Gdy wiedza nie jest nigdzie zapisywana ani w żaden sposób przekazywana"}
 ]'::jsonb,
 'b',
 $E$Organizacja uczy się wtedy, gdy **wiedza staje się dostępna dla innych, a nie zostaje w głowach jednostek**. Pozostałe opcje opisują sytuacje przeciwne — wiedza zamknięta w jednostkach, ukrywana lub nieprzekazywana — które blokują uczenie się organizacji. Sedno: indywidualna wiedza staje się kapitałem firmy dopiero, gdy zostaje uwspólniona. Gdy doświadczony lekarz dzieli się protokołami z młodszymi, ucz się cały gabinet; gdy zabiera know-how „do głowy", organizacja zostaje z luką.$E$,
 'e_zar_2026/1'),

('zar-06-015', 'ZAR-06',
 'Przyswajanie wiedzy jawnej przez praktyczne działanie, aż wejdzie ona „w krew" (jawna → ukryta), w modelu SECI to:',
 '[
   {"id":"a","text":"Socjalizacja"},
   {"id":"b","text":"Eksternalizacja"},
   {"id":"c","text":"Kombinacja"},
   {"id":"d","text":"Kodyfikacja"},
   {"id":"e","text":"Internalizacja"}
 ]'::jsonb,
 'e',
 $E$**Internalizacja** to konwersja wiedzy jawnej w ukrytą — nauka przez praktykę, aż spisana procedura staje się odruchem, „wchodzi w krew". Socjalizacja przekazuje ukrytą bez kodyfikacji, eksternalizacja zamienia ukrytą w jawną, kombinacja łączy jawną z jawną. „Kodyfikacja" nie jest osobnym etapem SECI. Sedno: internalizacja domyka cykl uczenia się. Student czyta protokół znieczulenia (jawna), a po setkach powtórzeń wykonuje go automatycznie (ukryta) — to właśnie ten etap.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-06' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
