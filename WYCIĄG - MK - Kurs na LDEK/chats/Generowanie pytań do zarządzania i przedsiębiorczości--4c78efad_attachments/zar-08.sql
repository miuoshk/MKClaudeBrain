-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-08
-- Temat: Model biznesowy — istota, Business Model Canvas, klasyfikacja
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 7%, Z2 0%, rozklad po 3)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-08-001', 'ZAR-08',
 'Co opisuje model biznesowy?',
 '[
   {"id":"a","text":"Plan długoterminowego pokonania konkurencji i rozwoju firmy w czasie"},
   {"id":"b","text":"Pisemny zapis reguł i norm regulujących wewnętrzną pracę organizacji"},
   {"id":"c","text":"Opis tego, jak firma tworzy wartość, dostarcza ją i na niej zarabia"},
   {"id":"d","text":"Dobór stylu kierowania do dojrzałości i gotowości pracowników zespołu"},
   {"id":"e","text":"Analiza mocnych i słabych stron firmy wobec szans i zagrożeń otoczenia"}
 ]'::jsonb,
 'c',
 $E$Model biznesowy opisuje **logikę tworzenia, dostarczania i przechwytywania wartości** — jak firma tworzy wartość, komu ją dostarcza i jak na tym zarabia. Opcja a opisuje strategię, b formalizację, d przywództwo, e analizę SWOT. Sedno i kluczowy niuans: model to *mechanika zarabiania*, a strategia to *sposób wygrania z konkurencją*. Dla gabinetu model odpowiada na pytanie, za co i jak płaci pacjent, zanim w ogóle pomyślisz o przewadze nad konkurencją.$E$,
 'e_zar_2026/1'),

('zar-08-002', 'ZAR-08',
 'Autorem koncepcji Business Model Canvas jest:',
 '[
   {"id":"a","text":"Alexander Osterwalder"},
   {"id":"b","text":"Michael Porter, autor pięciu sił"},
   {"id":"c","text":"Henry Mintzberg i jego typologie"},
   {"id":"d","text":"Peter Drucker, ojciec ZPC"},
   {"id":"e","text":"Max Weber, twórca biurokracji"}
 ]'::jsonb,
 'a',
 $E$Business Model Canvas opracował **Alexander Osterwalder** — ujął model biznesowy w dziewięć powiązanych bloków. Pozostałe nazwiska to autorzy innych koncepcji: Porter (pięć sił, łańcuch wartości), Mintzberg (typy struktur), Drucker (zarządzanie przez cele), Weber (biurokracja). Sedno: Canvas to wizualne narzędzie, które na jednej kartce pokazuje całą logikę biznesu. Pozwala szybko naszkicować model gabinetu — kto jest klientem, co mu oferujesz i skąd płyną przychody.$E$,
 'e_zar_2026/1'),

('zar-08-003', 'ZAR-08',
 'Z ilu bloków składa się Business Model Canvas?',
 '[
   {"id":"a","text":"Cztery bloki"},
   {"id":"b","text":"Pięć bloków"},
   {"id":"c","text":"Siedem bloków"},
   {"id":"d","text":"Dziewięć bloków"},
   {"id":"e","text":"Dwanaście bloków"}
 ]'::jsonb,
 'd',
 $E$Business Model Canvas składa się z **dziewięciu bloków**: segmenty klientów, propozycja wartości, kanały, relacje z klientami, strumienie przychodów, kluczowe zasoby, kluczowe działania, kluczowi partnerzy i struktura kosztów. Pozostałe liczby są błędne. Sedno: dziewiątka pokrywa całą logikę biznesu — od tego, komu sprzedajesz, po to, ile cię to kosztuje. Wypełnienie wszystkich dziewięciu pól dla gabinetu zmusza do przemyślenia rzeczy, o których łatwo zapomnieć, jak kluczowi partnerzy (laboratorium protetyczne).$E$,
 'e_zar_2026/1'),

('zar-08-004', 'ZAR-08',
 'Stała, cykliczna opłata za dostęp do usługi (jak w Netflix czy Spotify) to model:',
 '[
   {"id":"a","text":"Tani produkt główny i drogie uzupełnienia (drukarka i tusze)"},
   {"id":"b","text":"Stała, cykliczna opłata za dostęp (Netflix, Spotify)"},
   {"id":"c","text":"Usługa darmowa, płacą wyłącznie reklamodawcy (Google)"},
   {"id":"d","text":"Platforma łącząca dwie strony rynku (Uber, Allegro)"},
   {"id":"e","text":"Zarabianie na wielu niszowych produktach jednocześnie (Amazon)"}
 ]'::jsonb,
 'b',
 $E$Model **subskrypcyjny** opiera się na stałej, cyklicznej opłacie za dostęp do usługi — przewidywalny, powtarzalny przychód. Pozostałe opcje to inne modele: razor-blades (tani produkt, drogie uzupełnienia), reklamowy, platformowy i długiego ogona. Sedno: subskrypcja zamienia jednorazową sprzedaż w stały strumień przychodów. W stomatologii odpowiednikiem bywają abonamenty profilaktyczne — pacjent płaci miesięcznie za pakiet przeglądów i higienizacji.$E$,
 'e_zar_2026/1'),

('zar-08-005', 'ZAR-08',
 'Model, w którym podstawowa wersja jest darmowa, a rozszerzona płatna (jak Spotify free vs premium), to:',
 '[
   {"id":"a","text":"Model reklamowy"},
   {"id":"b","text":"Model platformowy"},
   {"id":"c","text":"Model razor-blades"},
   {"id":"d","text":"Model długiego ogona"},
   {"id":"e","text":"Model freemium"}
 ]'::jsonb,
 'e',
 $E$Model **freemium** oferuje podstawową wersję za darmo, a funkcje rozszerzone (premium) za opłatą — darmowa wersja przyciąga masę użytkowników, część z nich konwertuje na płatną. Pozostałe opcje to inne modele: reklamowy, platformowy, razor-blades i długiego ogona. Sedno i częsta pułapka: freemium myli się z subskrypcją — różnica w tym, że w freemium istnieje pełnowartościowa wersja darmowa. Nazwa łączy „free" i „premium", co od razu zdradza mechanikę.$E$,
 'e_zar_2026/1'),

('zar-08-006', 'ZAR-08',
 'Wskaż elementy będące blokami Business Model Canvas:
1. segmenty klientów
2. propozycja wartości
3. strumienie przychodów
4. mocne strony firmy
5. zagrożenia z otoczenia
6. styl przywództwa',
 '[
   {"id":"a","text":"1, 2, 3"},
   {"id":"b","text":"1, 4, 6"},
   {"id":"c","text":"2, 5, 6"},
   {"id":"d","text":"3, 4, 6"},
   {"id":"e","text":"4, 5, 6"}
 ]'::jsonb,
 'a',
 $E$Blokami Canvas są **segmenty klientów, propozycja wartości i strumienie przychodów** (1, 2, 3) — wraz z sześcioma pozostałymi. Elementy 4, 5 i 6 to pojęcia z innych narzędzi: mocne strony i zagrożenia należą do SWOT, styl przywództwa do teorii kierowania. Każdy zestaw je zawierający miesza modele. To zmusza do oceny każdego numeru: czy to pole Canvas, czy element zupełnie innej analizy. Pułapka żeruje na tym, że wszystkie brzmią „biznesowo".$E$,
 'e_zar_2026/1'),

('zar-08-007', 'ZAR-08',
 'Tani produkt główny i drogie uzupełnienia do niego (jak drukarka i tusze) to model:',
 '[
   {"id":"a","text":"Model subskrypcyjny ze stałą, cykliczną opłatą abonamentową"},
   {"id":"b","text":"Model platformowy łączący dwie różne strony tego samego rynku"},
   {"id":"c","text":"Model reklamowy z całkowicie darmową usługą dla użytkownika"},
   {"id":"d","text":"Model razor-blades: tani produkt, drogie uzupełnienia"},
   {"id":"e","text":"Model freemium z darmową, ograniczoną wersją podstawową"}
 ]'::jsonb,
 'd',
 $E$Model **razor-blades** („maszynka i żyletki") opiera się na tanim lub dotowanym produkcie głównym i drogich, powtarzalnie kupowanych uzupełnieniach — klasycznie drukarka i tusze. Pozostałe opcje to subskrypcja, platforma, reklama i freemium. Sedno: zysk powstaje nie na sprzęcie, lecz na materiałach eksploatacyjnych. Analogię widać w stomatologii — niska cena „wejściowej" usługi może przyciągać pacjenta, który zostaje na droższe, powtarzalne leczenie.$E$,
 'e_zar_2026/1'),

('zar-08-008', 'ZAR-08',
 'Model łączący dwie strony rynku, np. kierowców i pasażerów lub kupujących i sprzedających (Uber, Allegro), to model:',
 '[
   {"id":"a","text":"Model subskrypcyjny"},
   {"id":"b","text":"Model platformowy"},
   {"id":"c","text":"Model razor-blades"},
   {"id":"d","text":"Model reklamowy"},
   {"id":"e","text":"Model licencyjny"}
 ]'::jsonb,
 'b',
 $E$Model **platformowy** (marketplace) łączy dwie strony rynku i czerpie wartość z pośrednictwa między nimi — Uber łączy kierowców z pasażerami, Allegro sprzedających z kupującymi. Pozostałe opcje to subskrypcja, razor-blades, reklama i licencja. Sedno: platforma sama nie wytwarza dobra, lecz buduje rynek i moderuje wymianę, często pobierając prowizję. Jej siłą jest efekt sieciowy — im więcej uczestników po obu stronach, tym cenniejsza staje się dla każdego z nich.$E$,
 'e_zar_2026/1'),

('zar-08-009', 'ZAR-08',
 'Jaka jest różnica między modelem biznesowym a strategią?',
 '[
   {"id":"a","text":"Model i strategia oznaczają dokładnie to samo pojęcie w zarządzaniu"},
   {"id":"b","text":"Model mówi, jak wygrać z konkurencją, a strategia jak na tym zarabiać"},
   {"id":"c","text":"Model pokazuje mechanikę zarabiania, strategia jak wygrać z rywalami"},
   {"id":"d","text":"Strategia opisuje strukturę kosztów, a model wyłącznie hierarchię firmy"},
   {"id":"e","text":"Model dotyczy tylko finansów firmy, a strategia jedynie jej marketingu"}
 ]'::jsonb,
 'c',
 $E$**Model pokazuje mechanikę zarabiania**, a **strategia mówi, jak wygrać z konkurencją** i rozwijać się w czasie. Opcja b odwraca te role, a to klasyczna trucizna, a i d, e są fałszywe lub zawężające. Sedno: model odpowiada „jak zamieniamy wartość w pieniądz", strategia „jak robimy to lepiej niż inni i dokąd zmierzamy". Dwa gabinety mogą mieć identyczny model (płatne usługi stomatologiczne), a zupełnie różne strategie — jeden stawia na premium, drugi na wolumen i dostępność.$E$,
 'e_zar_2026/1'),

('zar-08-010', 'ZAR-08',
 'Który z poniższych elementów NIE jest blokiem Business Model Canvas?',
 '[
   {"id":"a","text":"Segmenty klientów"},
   {"id":"b","text":"Propozycja wartości"},
   {"id":"c","text":"Strumienie przychodów"},
   {"id":"d","text":"Struktura kosztów"},
   {"id":"e","text":"Misja i wizja firmy"}
 ]'::jsonb,
 'e',
 $E$Dziewięć bloków Canvas obejmuje m.in. segmenty klientów, propozycję wartości, strumienie przychodów i strukturę kosztów. **Misja i wizja** nie są blokiem Canvas — należą do warstwy strategicznej i tożsamości firmy, nie do opisu mechaniki modelu. Pułapka karze wybór „ważnie brzmiącego" pojęcia bez znajomości dokładnej listy dziewięciu pól. Sedno: Canvas opisuje *jak działa biznes*, a nie *po co istnieje* — to drugie jest domeną misji i strategii.$E$,
 'e_zar_2026/1'),

('zar-08-011', 'ZAR-08',
 'Model, w którym usługa jest darmowa dla użytkownika, a płacą reklamodawcy (Google, Facebook), to model:',
 '[
   {"id":"a","text":"Usługa darmowa dla użytkownika, płacą reklamodawcy"},
   {"id":"b","text":"Stała opłata cykliczna pobierana od każdego użytkownika"},
   {"id":"c","text":"Tani produkt główny i drogie materiały eksploatacyjne"},
   {"id":"d","text":"Prowizja od transakcji między dwiema stronami rynku"},
   {"id":"e","text":"Jednorazowa opłata licencyjna za prawo do korzystania"}
 ]'::jsonb,
 'a',
 $E$Model **reklamowy** udostępnia usługę użytkownikowi za darmo, a przychód czerpie od reklamodawców — to mechanika Google czy Facebooka. Pozostałe opcje opisują subskrypcję, razor-blades, model platformowy (prowizja) i licencję. Sedno: w modelu reklamowym „produktem" jest w istocie uwaga użytkownika, sprzedawana reklamodawcom. Im więcej darmowych użytkowników i ich danych, tym cenniejsza przestrzeń reklamowa — stąd nacisk na masowy, bezpłatny dostęp.$E$,
 'e_zar_2026/1'),

('zar-08-012', 'ZAR-08',
 'Wskaż rzeczywiste typy modeli biznesowych:
1. subskrypcyjny
2. freemium
3. platformowy
4. macierzowy
5. liniowy',
 '[
   {"id":"a","text":"1, 4, 5"},
   {"id":"b","text":"2, 4, 5"},
   {"id":"c","text":"3, 4, 5"},
   {"id":"d","text":"1, 2, 3"},
   {"id":"e","text":"1, 4, 6"}
 ]'::jsonb,
 'd',
 $E$Rzeczywistymi modelami biznesowymi są **subskrypcyjny, freemium i platformowy** (1, 2, 3) — opisują sposób zarabiania. Elementy 4 i 5 („macierzowy", „liniowy") to typy *struktur organizacyjnych*, a nie modeli biznesowych. Każdy zestaw je zawierający miesza dwie różne typologie. To zmusza do oceny każdego numeru: czy opisuje mechanikę zarabiania, czy budowę organizacji. Klasyczna pułapka na powierzchowne kojarzenie znajomych terminów z zarządzania.$E$,
 'e_zar_2026/1'),

('zar-08-013', 'ZAR-08',
 'Jakie podstawowe pytania pomaga uporządkować model biznesowy?',
 '[
   {"id":"a","text":"Jaką ambitną wizję firma chce realizować w bardzo odległej przyszłości"},
   {"id":"b","text":"Kto jest klientem, jaki problem rozwiązujemy i skąd pieniądze"},
   {"id":"c","text":"Kto komu podlega i kto dokładnie ponosi odpowiedzialność za wyniki"},
   {"id":"d","text":"Jakie wartości i normy podzielają nieformalnie pracownicy całej firmy"},
   {"id":"e","text":"Jakie przepisy należy spisać w wewnętrznych regulaminach organizacji"}
 ]'::jsonb,
 'b',
 $E$Model biznesowy porządkuje pytania: **kto jest klientem, jaki problem rozwiązujemy, jak dostarczamy rozwiązanie i skąd przychodzą pieniądze**. Pozostałe opcje dotyczą innych obszarów: wizji, struktury, kultury i formalizacji. Sedno: model skupia się na układzie klient–wartość–koszt–przychód, a nie na tożsamości czy hierarchii firmy. Dla nowego gabinetu odpowiedź na te cztery pytania jest fundamentem, zanim powstanie cokolwiek innego.$E$,
 'e_zar_2026/1'),

('zar-08-014', 'ZAR-08',
 'Model polegający na zarabianiu na wielu niszowych, rzadko kupowanych produktach jednocześnie (jak Amazon) to:',
 '[
   {"id":"a","text":"Model subskrypcyjny ze stałą opłatą cykliczną abonamentu"},
   {"id":"b","text":"Model freemium z bezpłatną i płatną wersją premium"},
   {"id":"c","text":"Model platformowy łączący dwie odrębne strony rynku"},
   {"id":"d","text":"Model reklamowy oparty na liczbie wyświetlanych odsłon"},
   {"id":"e","text":"Model długiego ogona z wieloma niszami"}
 ]'::jsonb,
 'e',
 $E$Model **długiego ogona** (*long tail*) polega na zarabianiu na ogromnej liczbie niszowych, rzadko kupowanych produktów, których suma daje znaczący przychód — to mechanika Amazona. Pozostałe opcje to subskrypcja, freemium, platforma i model reklamowy. Sedno: zamiast kilku bestsellerów, firma czerpie wartość z „ogona" tysięcy mało popularnych pozycji, co umożliwia niski koszt magazynowania cyfrowego lub szerokiej dystrybucji. Klasyczna przewaga sklepów internetowych nad fizycznymi.$E$,
 'e_zar_2026/1'),

('zar-08-015', 'ZAR-08',
 'Czym jest dobry model biznesowy?',
 '[
   {"id":"a","text":"Samym pomysłem na produkt bez układu kosztów i przychodów"},
   {"id":"b","text":"Wyłącznie ładnym hasłem marketingowym przyciągającym klientów"},
   {"id":"c","text":"Działającym układem wartości, klienta, kosztów i przychodów"},
   {"id":"d","text":"Jedynie schematem hierarchii i podległości w organizacji"},
   {"id":"e","text":"Tylko zbiorem sztywnych procedur i wewnętrznych regulaminów"}
 ]'::jsonb,
 'c',
 $E$Dobry model biznesowy to **działający układ wartości, klienta, kosztów i przychodów** — nie sam pomysł, lecz spójna mechanika, w której te elementy się domykają. Pozostałe opcje zawężają model do pomysłu, hasła, schematu struktury czy procedur. Sedno: świetny pomysł bez przemyślanego układu kosztów i przychodów nie jest modelem, tylko marzeniem. Dlatego planując gabinet, trzeba sprawdzić, czy proponowana wartość dla pacjenta realnie pokrywa koszty i daje zysk.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-08' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
