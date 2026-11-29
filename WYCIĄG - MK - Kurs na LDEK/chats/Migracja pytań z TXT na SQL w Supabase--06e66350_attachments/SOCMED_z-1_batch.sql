-- ============================================================
-- BATCH: e_smed_z1  ·  stoma-socjologia
-- Source: SOCMED-z-1.txt (socjo_baza_22_i_23.pdf + socjo_pytania_2.pdf)
-- Date:   2026-05-17
-- Count:  64 pytania (ID SOCMED-z-1-001 do 064)
-- Topic:  SOC-OG (jeden wor, wszystkie pytania razem)
-- Format: 4 opcje A-D (taki jest format zrodla)
-- ============================================================

BEGIN;

-- ============================================================
-- A) TOPIK — tworzymy jeden ogolny topik dla calej socjologii
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('SOC-OG', 'stoma-socjologia', 'Socjologia medycyny — ogólne', 1, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- ============================================================
-- B) Pytania (64 sztuk)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   source_exam, source_code, batch_label)
VALUES

('soc-og-001', 'SOC-OG',
 'Grupa funkcji: emocjonalno-ekspresyjna, klasowa, kulturalna, opiekuńczo-zabezpieczająca przypisana jest:',
 '[{"id": "a", "text": "Rodzinie"}, {"id": "b", "text": "Szpitalowi"}, {"id": "c", "text": "Szkole"}, {"id": "d", "text": "Grupie rówieśniczej"}]'::jsonb,
 'a',
 'Wymienione funkcje to klasyczny zestaw funkcji **rodziny** wg socjologii. Do funkcji rodziny zalicza się także: prokreacyjną, seksualną, socjalizacyjną, materialno-ekonomiczną, prawno-kontrolną, rekreacyjno-towarzyską. Funkcja **klasowa** oznacza nadawanie dziecku pozycji społecznej rodziców; **kulturalna** — przekazywanie wzorców kulturowych.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-001',
 'e_smed_z1'),

('soc-og-002', 'SOC-OG',
 'Która z poniższych cech nie charakteryzuje grup pierwotnych?',
 '[{"id": "a", "text": "Wczesne doświadczenia socjalizacyjne"}, {"id": "b", "text": "Duża liczebność grupy"}, {"id": "c", "text": "Interakcje „twarzą w twarz\""}, {"id": "d", "text": "Mocna identyfikacja z grupą"}]'::jsonb,
 'b',
 '**Grupy pierwotne** (wg Cooleya) cechują się małą liczebnością, bezpośrednimi kontaktami "face to face", silnymi więziami emocjonalnymi i mocną identyfikacją członków. Klasyczne przykłady: rodzina, krąg najbliższych przyjaciół. Duża liczebność jest cechą **grup wtórnych** (formalnych, np. firma, partia polityczna).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-002',
 'e_smed_z1'),

('soc-og-003', 'SOC-OG',
 'Definicja brzmiąca: „Zdrowie to nie tylko brak choroby, lecz pełny dobrostan jednostki w sensie biologicznym, psychicznym, społecznym" została ogłoszona przez:',
 '[{"id": "a", "text": "Eliota Freidsona"}, {"id": "b", "text": "Marca Lalonde''a"}, {"id": "c", "text": "Światową Organizację Zdrowia (WHO)"}, {"id": "d", "text": "Parlament Europejski"}]'::jsonb,
 'c',
 'To klasyczna **definicja zdrowia WHO** z 1948 r. (Konstytucja WHO). Holistyczne ujęcie zdrowia (bio-psycho-społeczne) zastąpiło wcześniejszą definicję czysto biomedyczną (zdrowie = brak choroby). Lalonde wprowadził **koncepcję pól zdrowia** (1974); Parsons — koncepcję zdrowia jako zdolności do pełnienia ról społecznych.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-003',
 'e_smed_z1'),

('soc-og-004', 'SOC-OG',
 'Niższe wskaźniki umieralności obserwuje się wśród osób:',
 '[{"id": "a", "text": "Wdów/wdowców"}, {"id": "b", "text": "Pozostających w związkach małżeńskich"}, {"id": "c", "text": "Rozwiedzionych"}, {"id": "d", "text": "Pozostających pannami/kawalerami"}]'::jsonb,
 'b',
 '**Efekt ochronny małżeństwa** — udokumentowany w wielu badaniach demograficznych i epidemiologicznych. Osoby w związkach małżeńskich mają niższą umieralność dzięki wsparciu emocjonalnemu, mobilizacji do dbania o zdrowie, lepszej sytuacji ekonomicznej. Najwyższa umieralność występuje wśród osób rozwiedzionych i wdów/wdowców.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-004',
 'e_smed_z1'),

('soc-og-005', 'SOC-OG',
 'W procesie walki z patologią A. Gaberle zaleca m.in. stosowanie strategii kreatywnej. Które z niżej podanych działań nie jest zaliczane do tej strategii?',
 '[{"id": "a", "text": "Przekazywanie wiedzy pozwalającej adaptować się do normalnych warunków życia społecznego"}, {"id": "b", "text": "Oddziaływanie na zachowanie poprzez sferę emocji oraz podświadomości"}, {"id": "c", "text": "Uniemożliwianie lub utrudnianie określonych zachowań, np. używania narkotyków"}, {"id": "d", "text": "Przekonywanie, czyli wskazywanie argumentów przemawiających za wyborem prospołecznego zachowania"}]'::jsonb,
 'c',
 '**Strategia kreatywna** Gaberle polega na pozytywnym wpływaniu na jednostkę: edukowaniu, przekonywaniu, oddziaływaniu emocjonalnym — czyli **budowaniu nowych, prospołecznych zachowań**. Uniemożliwianie/utrudnianie zachowań to **strategia restrykcyjna (represyjna)** — opiera się na zakazach, kontroli i sankcjach, a nie na kreowaniu nowych postaw.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-005',
 'e_smed_z1'),

('soc-og-006', 'SOC-OG',
 'Tzw. protokół SPIKES dotyczy:',
 '[{"id": "a", "text": "Metody badawczej w socjologii"}, {"id": "b", "text": "Kwestionariusza ankiety oceniającej pracę lekarza"}, {"id": "c", "text": "Sposobu oceny stanu zdrowia społeczeństwa"}, {"id": "d", "text": "Przekazywania niepomyślnych wieści przez lekarza"}]'::jsonb,
 'd',
 '**SPIKES** (Buckman, Baile i wsp.) to 6-etapowy protokół przekazywania złych wiadomości w medycynie: **S**etting (warunki rozmowy), **P**erception (co pacjent już wie), **I**nvitation (zaproszenie do rozmowy), **K**nowledge (przekazanie informacji), **E**motions (reakcja na emocje), **S**trategy/Summary (plan dalszego postępowania). Stosowany szczególnie w onkologii i medycynie paliatywnej.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-006',
 'e_smed_z1'),

('soc-og-007', 'SOC-OG',
 'Wśród niżej wymienionych potencjalnych konsekwencji choroby przewlekłej, proszę zaznaczyć możliwy skutek w obszarze społecznym pacjenta:',
 '[{"id": "a", "text": "Utrudnienia w realizacji wyznaczonych sobie celów"}, {"id": "b", "text": "Zaburzenie poczucia integralności ciała"}, {"id": "c", "text": "Pojawienie się niepełnosprawności lub oszpeceń"}, {"id": "d", "text": "Pogorszenie bądź utrata związków z bliskimi"}]'::jsonb,
 'd',
 'Konsekwencje choroby przewlekłej można podzielić na obszary: **biologiczny** (niepełnosprawność, oszpecenia), **psychiczny** (zaburzenia integralności ciała, depresja), **egzystencjalny** (utrudnienia w realizacji celów) oraz **społeczny** — utrata pracy, wycofanie z relacji, **pogorszenie lub utrata więzi z bliskimi**, izolacja społeczna.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-007',
 'e_smed_z1'),

('soc-og-008', 'SOC-OG',
 'Model relacji lekarz-pacjent, w którym pacjent nie może współuczestniczyć w podejmowaniu decyzji dotyczących proponowanego leczenia, to model:',
 '[{"id": "a", "text": "Społeczno-kulturowy"}, {"id": "b", "text": "Konsumpcyjny"}, {"id": "c", "text": "Medycznego przenoszenia"}, {"id": "d", "text": "Paternalistyczny"}]'::jsonb,
 'd',
 '**Paternalizm lekarski** to działanie dla dobra chorego bez jego zgody (paternalizm słaby) lub wbrew jego woli (paternalizm twardy). Lekarz podejmuje decyzje za pacjenta, traktując go jak "dziecko". Uzasadniony etycznie tylko wobec pacjentów nieprzytomnych, niezdolnych do podjęcia decyzji (np. chorzy psychicznie, dzieci). Przeciwieństwem jest **model partnerski**.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-008',
 'e_smed_z1'),

('soc-og-009', 'SOC-OG',
 'W medycznym modelu niepełnosprawności wykorzystuje się koncepcję, zgodnie z którą choroba jest pokrewna dewiacji społecznej. Autorem tej koncepcji jest:',
 '[{"id": "a", "text": "Talcott Parsons"}, {"id": "b", "text": "Erving Goffman"}, {"id": "c", "text": "Anthony Giddens"}, {"id": "d", "text": "Eliot Freidson"}]'::jsonb,
 'a',
 '**Talcott Parsons** w pracy "The Social System" (1951) zaproponował koncepcję **choroby jako dewiacji społecznej** — chory nie pełni przypisanych mu ról społecznych, co stanowi formę odstępstwa od normy. Wprowadził pojęcie **roli chorego** z prawami (zwolnienie z obowiązków) i obowiązkami (dążenie do wyzdrowienia, współpraca z lekarzem). Goffman zajmował się stygmatyzacją, Freidson — władzą medycyny.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-009',
 'e_smed_z1'),

('soc-og-010', 'SOC-OG',
 'Które z wymienionych poniżej zachowań jest zaliczane do klasyfikacji reakcji na wiadomość o chorobie:',
 '[{"id": "a", "text": "Wycofanie zainteresowania"}, {"id": "b", "text": "Arogancja"}, {"id": "c", "text": "Wyolbrzymienie"}, {"id": "d", "text": "Asertywność"}]'::jsonb,
 'c',
 'Klasyczna **klasyfikacja reakcji na wiadomość o chorobie** obejmuje: **zaprzeczenie** (negacja faktu choroby), **pomniejszanie** (bagatelizacja objawów), **akceptację diagnozy** (realistyczne podejście) oraz **wyolbrzymienie** (przecenianie zagrożenia, panika). Arogancja i asertywność to ogólne cechy postaw, nie kategorie reakcji na chorobę.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-010',
 'e_smed_z1'),

('soc-og-011', 'SOC-OG',
 'Instytucje społeczne w rozumieniu socjologicznym to:',
 '[{"id": "a", "text": "Budynki państwowe"}, {"id": "b", "text": "Zespoły stosunków społecznych"}, {"id": "c", "text": "To samo, co grupy społeczne"}, {"id": "d", "text": "Przepisane sposoby postępowania (reguły, normy, wartości) w danej dziedzinie"}]'::jsonb,
 'd',
 'W socjologii **instytucja społeczna** to nie budynek ani organizacja, lecz **utrwalony wzór działania** — zestaw norm, reguł, wartości regulujących określoną sferę życia społecznego (np. instytucja małżeństwa, instytucja własności, instytucja medycyny). Instytucje pełnią funkcję integrującą społeczeństwo i zapewniają przewidywalność zachowań.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-011',
 'e_smed_z1'),

('soc-og-012', 'SOC-OG',
 'Która z podanych niżej właściwości nie jest związana z autorytetem lekarza:',
 '[{"id": "a", "text": "Prawo zadawania pytań pacjentowi i żądania odpowiedzi"}, {"id": "b", "text": "Prawo do zrywania więzi społecznych"}, {"id": "c", "text": "Prawo badania pacjenta"}, {"id": "d", "text": "Wydawanie poleceń pacjentowi"}]'::jsonb,
 'b',
 'Autorytet lekarza wyraża się przez: wydawanie poleceń pacjentowi, prawo zadawania pytań i żądania odpowiedzi, prawo badania pacjenta oraz wykazywanie kompetencji zawodowych. **Prawo do zrywania więzi społecznych** nie jest atrybutem roli zawodowej lekarza — przeciwnie, lekarz ma obowiązek zachowania ciągłości opieki i nie może arbitralnie zrywać relacji z pacjentem.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-012',
 'e_smed_z1'),

('soc-og-013', 'SOC-OG',
 'Przynależność każdej jednostki do wielu grup społecznych znajduje wyraz także w:',
 '[{"id": "a", "text": "Konflikcie ról"}, {"id": "b", "text": "Walce klas"}, {"id": "c", "text": "Pluralizmie kulturowym"}, {"id": "d", "text": "Relatywizmie kulturowym"}]'::jsonb,
 'a',
 '**Konflikt ról** powstaje, gdy jednostka pełni jednocześnie wiele ról społecznych (np. matka, lekarka, córka, członkini stowarzyszenia), których oczekiwania mogą się wykluczać. Klasycznym przykładem jest konflikt między rolą zawodową lekarza a rolą rodzica chorego dziecka. Pluralizm kulturowy dotyczy współistnienia kultur, walka klas — koncepcji marksistowskiej.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-013',
 'e_smed_z1'),

('soc-og-014', 'SOC-OG',
 'Pojęcie normy kulturowej nie obejmuje:',
 '[{"id": "a", "text": "Zakazanych form postępowania"}, {"id": "b", "text": "Osobistych nawyków"}, {"id": "c", "text": "Preferowanych zachowań"}, {"id": "d", "text": "Nakazów postępowania"}]'::jsonb,
 'b',
 '**Normy kulturowe** to społecznie uznawane reguły postępowania — obejmują **nakazy** (co robić), **zakazy** (czego nie robić) oraz **preferencje** (co jest pożądane/akceptowane). **Osobiste nawyki** to indywidualne wzorce zachowań, nie mają charakteru normatywnego społecznie — nie są wymagane ani sankcjonowane przez społeczeństwo.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-014',
 'e_smed_z1'),

('soc-og-015', 'SOC-OG',
 'Wpływ stylu życia na stan zdrowia określa się na:',
 '[{"id": "a", "text": "15-20%"}, {"id": "b", "text": "75-80%"}, {"id": "c", "text": "30-40%"}, {"id": "d", "text": "50-60%"}]'::jsonb,
 'd',
 'Wg **koncepcji pól zdrowia M. Lalonde''a** (1974, raport "A New Perspective on the Health of Canadians") na zdrowie wpływają 4 grupy czynników: **styl życia (~50-60%)** — największy wpływ, **środowisko (~20%)**, **czynniki genetyczne (~20%)**, **opieka zdrowotna (~10-15%)** — najmniejszy. Wniosek: profilaktyka i edukacja zdrowotna są skuteczniejsze niż sama medycyna naprawcza.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-015',
 'e_smed_z1'),

('soc-og-016', 'SOC-OG',
 'Czynniki poznawcze, emocjonalno-motywacyjne, behawioralne to zespół czynników wyznaczających:',
 '[{"id": "a", "text": "Zachowania związane z paternalizmem lekarskim"}, {"id": "b", "text": "Zachowania warunkujące przynależność do określonej grupy społecznej"}, {"id": "c", "text": "Zachowania zbiorowe"}, {"id": "d", "text": "Zachowania w zdrowiu"}]'::jsonb,
 'd',
 '**Zachowania w zdrowiu** (zachowania zdrowotne) wyznaczają 3 rodzaje czynników: **poznawcze** (wiedza o związku zachowania ze zdrowiem), **emocjonalno-motywacyjne** (gotowość do działania, motywacja), **behawioralne** (faktyczne zachowania zalecane lub przeciwwskazane). To klasyczna trójpodział w polskiej socjologii medycyny.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-016',
 'e_smed_z1'),

('soc-og-017', 'SOC-OG',
 'Który z podanych czynników nie należy do czynników społecznych szczególnie predysponujących do występowania chorób?',
 '[{"id": "a", "text": "Kontakt z substancjami biologicznie czynnymi"}, {"id": "b", "text": "Migracje"}, {"id": "c", "text": "Przemoc w rodzinie"}, {"id": "d", "text": "Ubóstwo lub niski status ekonomiczny"}]'::jsonb,
 'a',
 'Do **czynników społecznych** predysponujących do chorób zalicza się: ubóstwo, niski status ekonomiczny, migracje, przemoc w rodzinie, samotność, izolację społeczną, niski poziom wykształcenia, bezrobocie. **Kontakt z substancjami biologicznie czynnymi** to czynnik **biologiczny/środowiskowy**, nie społeczny — dotyczy fizycznej ekspozycji na patogeny.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-017',
 'e_smed_z1'),

('soc-og-018', 'SOC-OG',
 'Medyczny model niepełnosprawności ma szereg zalet. Które z niżej podanych stwierdzeń nie jest zaletą tego modelu?',
 '[{"id": "a", "text": "Model ten stał się „wielką ideą\" integrującą osoby niepełnosprawne i mobilizującą je do walki o równouprawnienie"}, {"id": "b", "text": "Model ten daje nadzieję na lepszą przyszłość wielu osobom z niepełnosprawnościami dzięki połączeniu medycyny, technologii medycznych oraz farmakologii"}, {"id": "c", "text": "W modelu tym zjawisko niepełnosprawności jest zobiektywizowane – podlega pomiarowi, standaryzacji i klasyfikacji"}, {"id": "d", "text": "W modelu tym przyczyny patologicznego procesu są ściśle określone i udokumentowane"}]'::jsonb,
 'a',
 'Cechy A — "wielka idea integrująca osoby niepełnosprawne, mobilizująca do walki o równouprawnienie" — to typowa zaleta **modelu społecznego niepełnosprawności** (lata 70., ruchy emancypacyjne), a nie modelu medycznego. Model medyczny koncentruje się na obiektywizacji, klasyfikacji, leczeniu i prewencji uszczerbku — nie na walce politycznej.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-018',
 'e_smed_z1'),

('soc-og-019', 'SOC-OG',
 'Stosunek społeczny to relacja między:',
 '[{"id": "a", "text": "Grupami"}, {"id": "b", "text": "Pozycjami społecznymi"}, {"id": "c", "text": "Jednostkami"}, {"id": "d", "text": "Instytucjami społecznymi"}]'::jsonb,
 'b',
 '**Stosunek społeczny** w socjologii to relacja między **pozycjami społecznymi** (rolami społecznymi), nie między konkretnymi osobami. Np. stosunek "lekarz-pacjent" istnieje niezależnie od tego, kto pełni te role. Stosunki społeczne są regulowane normami i utrwalone w strukturze społecznej.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-019',
 'e_smed_z1'),

('soc-og-020', 'SOC-OG',
 'Stosunek społeczny „lekarz-pacjent" ma wszystkie poniższe właściwości prócz jednej:',
 '[{"id": "a", "text": "Jest pierwotny"}, {"id": "b", "text": "Jest nieegalitarny"}, {"id": "c", "text": "Jest instrumentalny"}, {"id": "d", "text": "Jest wzajemny"}]'::jsonb,
 'a',
 'Stosunek lekarz-pacjent jest: **wzajemny** (dwukierunkowy), **nieegalitarny/asymetryczny** (lekarz ma przewagę wiedzy i autorytetu), **instrumentalny** (celowy — przywrócenie zdrowia), **wtórny** (nie pierwotny — opiera się na rolach zawodowych, nie na więzi osobistej). Stosunki **pierwotne** to bliskie, emocjonalne więzi w rodzinie i kręgu przyjaciół.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-020',
 'e_smed_z1'),

('soc-og-021', 'SOC-OG',
 'Które z poniższych zadań stanowi kompleksowe ujęcie działań Ośrodków Interwencji Kryzysowej?',
 '[{"id": "a", "text": "Świadczenie specjalistycznych usług (psychologicznych, prawnych, hotelowych), dostępnych przez całą dobę – osobom, rodzinom i społecznościom będącym ofiarami przemocy lub znajdującym się w trudnej sytuacji – w celu zapobieżenia pogłębiania się dysfunkcji"}, {"id": "b", "text": "Realizacja pracy socjalnej na rzecz osób i rodzin, wzmacnianie zdolności do samodzielnego funkcjonowania, przyznawanie świadczeń określonych w Ustawie o pomocy społecznej"}, {"id": "c", "text": "Zapewnienie wsparcia osobom, które ze względu na wiek, chorobę lub niepełnosprawność wymagają częściowej opieki i pomocy w zaspokajaniu niezbędnych potrzeb życiowych"}, {"id": "d", "text": "Świadczenie poradnictwa osobom i rodzinom, które mają trudności lub wykazują potrzebę wsparcia w rozwiązywaniu swoich problemów życiowych, bez względu na dochód"}]'::jsonb,
 'a',
 '**Ośrodki Interwencji Kryzysowej (OIK)** świadczą specjalistyczne usługi (psychologiczne, prawne, hotelowe) **całodobowo** dla osób w sytuacjach kryzysowych — przede wszystkim ofiar przemocy domowej. Opcja B dotyczy **Ośrodków Pomocy Społecznej (OPS)**, C — **Domów Pomocy Społecznej**, D — **Specjalistycznych Poradni Rodzinnych**.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-021',
 'e_smed_z1'),

('soc-og-022', 'SOC-OG',
 'Reakcje: religijna, magiczna, opiekuńczo-pielęgnacyjna, medyczna to uwarunkowane kulturowo postawy wobec:',
 '[{"id": "a", "text": "Społecznej grupy zewnętrznej"}, {"id": "b", "text": "Choroby"}, {"id": "c", "text": "Przesądu etnicznego"}, {"id": "d", "text": "Integracji społecznej"}]'::jsonb,
 'b',
 'To klasyczna **typologia kulturowych reakcji na chorobę**. Reakcja **religijna** — choroba jako kara lub próba boska (modlitwa, sakramenty); **magiczna** — używanie amuletów, zaklęć, ludowych praktyk; **opiekuńczo-pielęgnacyjna** — bliscy otaczają chorego troską; **medyczna** — wizyta u lekarza, leczenie naukowe. Reakcje współistnieją w jednej osobie, nawet w społeczeństwach nowoczesnych.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-022',
 'e_smed_z1'),

('soc-og-023', 'SOC-OG',
 'Zawód lekarza posiada miano profesji. Która z niżej podanych cech nie dotyczy profesji?',
 '[{"id": "a", "text": "Uznanie i autorytet społeczny wynikający z posiadanych kompetencji"}, {"id": "b", "text": "Profesjonaliści posiadają własny kodeks etyczny i własną kulturę profesjonalną"}, {"id": "c", "text": "Działalność zawodowa oparta jest na specjalistycznej wiedzy zdobywanej przez formalne wykształcenie i doskonalonej przez praktykę zawodową"}, {"id": "d", "text": "Wykonujący zawód dysponują wąskim, związanym z posiadaną specjalizacją zakresem autonomii w sprawach dotyczących własnych kompetencji"}]'::jsonb,
 'd',
 '**Profesje** (wg socjologii zawodów) charakteryzują się **szerokim**, a nie wąskim zakresem autonomii — sami profesjonaliści ustalają standardy, regulują dostęp do zawodu i kontrolują jakość pracy (samorządność zawodowa). Cechy autentyczne profesji: specjalistyczna wiedza, autorytet społeczny, kodeks etyczny, kultura profesjonalna, **znaczna autonomia**.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-023',
 'e_smed_z1'),

('soc-og-024', 'SOC-OG',
 'Który z poniższych zespołów cech, uczuć, zachowań przypisany jest wg H. Larkowej do postawy wolicjonalnej wobec osób niepełnosprawnych?',
 '[{"id": "a", "text": "Szacunek, zainteresowanie, ujemna ocena cech"}, {"id": "b", "text": "Sympatia, obojętność, stygmatyzowanie"}, {"id": "c", "text": "Akceptacja, przyglądanie się, unikanie kontaktu"}, {"id": "d", "text": "Życzliwość, współczucie, litość, niechęć do widoku inwalidztwa"}]'::jsonb,
 'c',
 'Wg H. Larkowej postawy wobec niepełnosprawnych dzielą się na 3 komponenty: **uczuciowy** (emocje: życzliwość/niechęć), **wolicjonalny** (chęć działania: chęć kontaktu/unikanie/przyglądanie się) i **intelektualny** (ocena cech). Klucz C zawiera elementy wolicjonalne — **akceptacja kontaktów** (postawa pozytywna), **przyglądanie się** (postawa pośrednia), **unikanie kontaktu** (postawa negatywna).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-024',
 'e_smed_z1'),

('soc-og-025', 'SOC-OG',
 '„Osoba, której stan fizyczny lub psychiczny trwale lub okresowo utrudnia, ogranicza lub uniemożliwia wypełnianie zadań życiowych i ról społecznych zgodnie z przyjętymi normami prawnymi i społecznymi" to definicja mówiąca o:',
 '[{"id": "a", "text": "Ofierze przemocy"}, {"id": "b", "text": "Osobie niepełnosprawnej"}, {"id": "c", "text": "Osobie charakteryzującej się zachowaniami antyzdrowotnymi"}, {"id": "d", "text": "Osobie będącej w żałobie"}]'::jsonb,
 'b',
 'To **socjologiczna definicja osoby niepełnosprawnej** — kładzie nacisk nie tylko na stan fizyczny/psychiczny, ale przede wszystkim na **konsekwencje społeczne** (trudność w pełnieniu ról). Współgra z modelem społecznym niepełnosprawności (niepełnosprawność tworzona przez bariery społeczne) oraz koncepcją Parsonsa (choroba = niemożność pełnienia ról).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-025',
 'e_smed_z1'),

('soc-og-026', 'SOC-OG',
 'Który z poniższych elementów nie stanowi o dysfunkcjonalności zewnętrznej szpitala jako instytucji społecznej?',
 '[{"id": "a", "text": "Redukcjonistyczne podejście do choroby i „fragmentaryzacja\" pacjenta jako skutek pogłębiającej się specjalizacji medycyny"}, {"id": "b", "text": "Nierówny dostęp do opieki zdrowotnej"}, {"id": "c", "text": "Depersonalizacja stosunku personel medyczny – pacjent"}, {"id": "d", "text": "Dysproporcje w strukturze zawodów medycznych"}]'::jsonb,
 'd',
 '**Dysfunkcjonalność zewnętrzna** szpitala dotyczy relacji szpitala z otoczeniem społecznym i pacjentem: nierówny dostęp do opieki, depersonalizacja, redukcjonizm (traktowanie pacjenta jako "zbioru objawów"). **Dysproporcje w strukturze zawodów medycznych** (np. brak pielęgniarek, nadmiar specjalistów) to **dysfunkcjonalność wewnętrzna** — problem organizacyjny szpitala jako instytucji.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-026',
 'e_smed_z1'),

('soc-og-027', 'SOC-OG',
 'Celem samoopieki nie jest:',
 '[{"id": "a", "text": "Zapobieganie chorobie"}, {"id": "b", "text": "Rozpoznanie indywidualnej podatności na zachorowanie"}, {"id": "c", "text": "Uniezależnienie od instytucji medycznych"}, {"id": "d", "text": "Rozwijanie edukacji zdrowotnej"}]'::jsonb,
 'c',
 '**Samoopieka** ma na celu zapobieganie chorobom, rozpoznanie indywidualnej podatności (samomonitorowanie), rozwijanie wiedzy o zdrowiu (samoedukacja). **Nie chodzi o uniezależnienie od instytucji medycznych** — przeciwnie, samoopieka uzupełnia opiekę profesjonalną, a w razie potrzeby kieruje pacjenta do lekarza. Skrajna nieufność wobec medycyny może być wręcz szkodliwa.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-027',
 'e_smed_z1'),

('soc-og-028', 'SOC-OG',
 'Ankieta w socjologii jest jednym z podstawowych sposobów pozyskiwania informacji. Ankieta to:',
 '[{"id": "a", "text": "Narzędzie badawcze"}, {"id": "b", "text": "Technika badawcza"}, {"id": "c", "text": "Metoda badawcza"}, {"id": "d", "text": "Pozostałe odpowiedzi są fałszywe"}]'::jsonb,
 'b',
 'Hierarchia pojęć: **metoda** > **technika** > **narzędzie**. **Ankieta to technika badawcza** — sposób gromadzenia informacji przez samodzielne wypełnianie kwestionariusza. **Kwestionariusz** to narzędzie (konkretny formularz pytań). **Metoda** to szersze podejście (np. sondażowa, statystyczna, monograficzna, biograficzna).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-028',
 'e_smed_z1'),

('soc-og-029', 'SOC-OG',
 'Związek między nierównością społeczną ze względu na wiek i stanem zdrowia jest szczególnie widoczny wśród:',
 '[{"id": "a", "text": "Osób młodych (15-24 lat)"}, {"id": "b", "text": "Osób starszych (65 lat i powyżej)"}, {"id": "c", "text": "Dzieci (do 14 lat)"}, {"id": "d", "text": "Osób dojrzałych (25-64 lat)"}]'::jsonb,
 'b',
 '**Osoby starsze (65+)** są najbardziej podatne na nierówności społeczne wpływające na zdrowie. Łączą się tu czynniki: niższe dochody (emerytury), izolacja społeczna, wielochorobowość, ograniczony dostęp do nowoczesnych terapii, niższa cyfryzacja (utrudniony dostęp do informacji zdrowotnej). Klasycznym wskaźnikiem jest gradient socjoekonomiczny w przeciętnej długości życia.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-029',
 'e_smed_z1'),

('soc-og-030', 'SOC-OG',
 'Które z poniższych działań nie leży w zakresie praw przynależnych lekarzowi z racji pełnionej roli zawodowej?',
 '[{"id": "a", "text": "Decyzja lekarza może wpłynąć na zmianę statusu społecznego (np. orzeczenie o chorobie psychicznej)"}, {"id": "b", "text": "Orzeczenia lekarskie mają dużą moc w społeczeństwie (np. mogą zagwarantować pewne przywileje)"}, {"id": "c", "text": "Wyłączne posiadanie w społeczeństwie oficjalnie uznanej umiejętności leczenia"}, {"id": "d", "text": "Kierowanie się w decyzjach zróżnicowanym traktowaniem pacjenta, w zależności od jego pozycji społecznej"}]'::jsonb,
 'd',
 'Lekarz ma społecznie usankcjonowane prawa: wyłączność na leczenie, moc orzeczniczą (zwolnienia, orzeczenia o niezdolności), wpływ na status społeczny pacjenta (np. diagnoza psychiatryczna). **Zróżnicowane traktowanie pacjenta ze względu na status społeczny** jest natomiast **niezgodne z etyką lekarską** — narusza zasadę równego dostępu do opieki i zakaz dyskryminacji.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-030',
 'e_smed_z1'),

('soc-og-031', 'SOC-OG',
 'Która z poniższych funkcji nie jest funkcją szpitala?',
 '[{"id": "a", "text": "Funkcja integrująca"}, {"id": "b", "text": "Edukacyjna"}, {"id": "c", "text": "Funkcja prewencyjna"}, {"id": "d", "text": "Funkcja wychowawcza"}]'::jsonb,
 'd',
 'Szpital pełni funkcje: **leczniczą** (główna), **edukacyjną** (kształcenie lekarzy, pielęgniarek), **prewencyjną** (profilaktyka, promocja zdrowia), **integrującą** (włącza pacjenta z powrotem do społeczeństwa), **opiekuńczą**, naukowo-badawczą. **Funkcja wychowawcza** to typowa funkcja **szkoły lub rodziny**, nie szpitala — szpital nie zajmuje się socjalizacją czy formowaniem postaw moralnych.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-031',
 'e_smed_z1'),

('soc-og-032', 'SOC-OG',
 'W radzeniu sobie ze stresem w chorobie istotne jest:',
 '[{"id": "a", "text": "Odnalezienie negatywnych aspektów sytuacji i koncentracja na nich"}, {"id": "b", "text": "Zdystansowanie się od sytuacji stresowej"}, {"id": "c", "text": "Odizolowanie się od rodziny"}, {"id": "d", "text": "Podejście „problem rozwiąże się sam\""}]'::jsonb,
 'b',
 '**Zdystansowanie się** (kognitywne odsunięcie, reframing, racjonalne spojrzenie z boku) to skuteczna strategia radzenia sobie ze stresem w chorobie. Pozwala zachować spokój i podejmować trafne decyzje. Pozostałe opcje to **strategie dysfunkcjonalne**: ruminacja, unikanie kontaktu społecznego, fatalizm — wszystkie pogarszają funkcjonowanie psychiczne i fizyczne.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-032',
 'e_smed_z1'),

('soc-og-033', 'SOC-OG',
 'W przypadku osób niepełnosprawnych „bariera społeczna" to:',
 '[{"id": "a", "text": "Przeszkoda architektoniczna"}, {"id": "b", "text": "Negatywna postawa ludzi sprawnych wobec niepełnosprawnych"}, {"id": "c", "text": "Trudność w dostępie do świadczeń socjalnych"}, {"id": "d", "text": "Trudności w uzyskaniu orzeczenia o niepełnosprawności"}]'::jsonb,
 'b',
 '**Bariery społeczne** (w odróżnieniu od architektonicznych, prawnych, ekonomicznych) to **uprzedzenia, stereotypy, dyskryminacja, stygmatyzacja** — czyli **negatywne postawy** ludzi sprawnych wobec niepełnosprawnych. Wg modelu społecznego niepełnosprawności to właśnie te bariery, a nie sama dysfunkcja, czynią osobę "niepełnosprawną" w pełni społecznym sensie.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-033',
 'e_smed_z1'),

('soc-og-034', 'SOC-OG',
 'Wstrząs, szok, otępienie; zaprzeczenie sytuacji, niedowierzanie, dezorganizacja; długie okresy smutku i osamotnienia; ukojenie, dostosowanie się do nowej sytuacji; powrót do codzienności. Podane powyżej fazy są etapami:',
 '[{"id": "a", "text": "Żałoby"}, {"id": "b", "text": "Choroby"}, {"id": "c", "text": "Życia w ubóstwie"}, {"id": "d", "text": "Niepełnosprawności"}]'::jsonb,
 'a',
 'To klasyczny opis **faz żałoby** (wg różnych autorów, m.in. modeli Bowlby''ego, Parkesa). Etapy: **szok i otępienie** → **zaprzeczenie i dezorganizacja** → **rozpacz i osamotnienie** → **reorganizacja** → **powrót do codzienności**. Podobne fazy opisała E. Kübler-Ross dla procesu umierania (zaprzeczenie, gniew, targowanie, depresja, akceptacja).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-034',
 'e_smed_z1'),

('soc-og-035', 'SOC-OG',
 '„Ekonomiczny", „psychiczny", „fizyczny". Którego z podanych niżej zjawisk patologicznych dotyczą te określenia?',
 '[{"id": "a", "text": "Ubóstwo"}, {"id": "b", "text": "Przemoc w rodzinie"}, {"id": "c", "text": "Bezdomność"}, {"id": "d", "text": "Narkomania"}]'::jsonb,
 'b',
 'Trzy podstawowe **wymiary przemocy** (w tym przemocy domowej): **fizyczna** (bicie, popychanie, naruszenie nietykalności), **psychiczna** (zastraszanie, poniżanie, izolacja, kontrola), **ekonomiczna** (ograniczanie dostępu do pieniędzy, blokowanie pracy, niszczenie własności). Dodatkowo wyróżnia się też przemoc seksualną i zaniedbanie.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-035',
 'e_smed_z1'),

('soc-og-036', 'SOC-OG',
 '„Proces umożliwiający ludziom kontrolę nad własnym zdrowiem oraz jego poprawę przez podejmowanie wyborów i decyzji sprzyjających zdrowiu, kształtowanie potrzeb i kompetencji do rozwiązywania problemów zdrowotnych oraz zwiększanie potencjału zdrowia". Z którego dokumentu pochodzi powyższy cytat?',
 '[{"id": "a", "text": "Fragment „Deklaracji Luksemburskiej\" z 1997 r. na temat promocji zdrowia w miejscu pracy w UE"}, {"id": "b", "text": "Fragment „Deklaracji z Ałma Aty\" przyjętej na Światowym Zgromadzeniu Zdrowia (1978 r.)"}, {"id": "c", "text": "Fragment „Karty Ottawskiej\" uchwalonej w 1986 r., definiującej promocję zdrowia"}, {"id": "d", "text": "Fragment raportu M. Lalonde''a „A New Perspective on the Health of Canadians\" (1974 r.)"}]'::jsonb,
 'c',
 '**Karta Ottawska** (Ottawa Charter for Health Promotion, 1986) to fundamentalny dokument WHO definiujący **promocję zdrowia** jako proces umożliwiający ludziom zwiększenie kontroli nad zdrowiem. Wprowadza 5 obszarów działań: tworzenie zdrowej polityki publicznej, środowisk wspierających zdrowie, wzmacnianie społeczności, rozwijanie umiejętności indywidualnych, reorientacja służby zdrowia.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-036',
 'e_smed_z1'),

('soc-og-037', 'SOC-OG',
 'Który z podanych poniżej czynników nie jest czynnikiem społecznym warunkującym zdrowie?',
 '[{"id": "a", "text": "Poziom kultury materialnej i duchowej"}, {"id": "b", "text": "System kształcenia"}, {"id": "c", "text": "Organizm biologiczny człowieka"}, {"id": "d", "text": "Struktura i funkcja rodziny"}]'::jsonb,
 'c',
 '**Społeczne czynniki warunkujące zdrowie** (social determinants of health): wykształcenie, dochody, warunki mieszkaniowe, sieć wsparcia społecznego, kultura, struktura rodziny, dostęp do opieki. **Organizm biologiczny** to czynnik **biologiczny/genetyczny**, nie społeczny — choć interakcja między biologią a środowiskiem społecznym kształtuje zdrowie.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-037',
 'e_smed_z1'),

('soc-og-038', 'SOC-OG',
 '„Narastanie napięcia, faza ostra, faza miodowego miesiąca" to następujące po sobie fazy tworzące cykl dotyczący:',
 '[{"id": "a", "text": "Narkomanii"}, {"id": "b", "text": "Żałoby"}, {"id": "c", "text": "Przemocy"}, {"id": "d", "text": "Alkoholizmu"}]'::jsonb,
 'c',
 'To **cykl przemocy domowej** opisany przez L. Walker (1979): **faza narastania napięcia** (rosnący niepokój, drobne sprzeczki) → **faza ostra/wybuchu** (akt przemocy fizycznej/psychicznej) → **faza miodowego miesiąca** (sprawca przeprasza, obiecuje poprawę, ofiara jest okłamywana co do trwałości zmiany). Cykl powtarza się, fazy stają się coraz krótsze, a przemoc nasila się.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-038',
 'e_smed_z1'),

('soc-og-039', 'SOC-OG',
 'Pojęcie jakości życia zależnej od stanu zdrowia (HRQL) wprowadził H. Schipper w 1990 r. Który z poniższych obszarów życia człowieka obejmuje HRQL?',
 '[{"id": "a", "text": "Sprawność ruchową"}, {"id": "b", "text": "Stan somatyczny"}, {"id": "c", "text": "Wszystkie pozostałe odpowiedzi są prawidłowe"}, {"id": "d", "text": "Sytuację społeczną"}]'::jsonb,
 'c',
 '**HRQL (Health-Related Quality of Life)** obejmuje wszystkie obszary życia związane ze zdrowiem: **somatyczny** (objawy, ból), **funkcjonalny** (sprawność ruchowa, samoobsługa), **psychologiczny** (samopoczucie, lęk, depresja), **społeczny** (relacje, role, praca). Pomiar HRQL umożliwia ocenę skuteczności leczenia z perspektywy pacjenta — wykorzystywany w onkologii, geriatrii, chorobach przewlekłych.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-039',
 'e_smed_z1'),

('soc-og-040', 'SOC-OG',
 'Którego z niżej podanych określeń nie zaliczamy do cech choroby jako roli społecznej (wg T. Parsonsa)?',
 '[{"id": "a", "text": "Osoba chora samodzielnie lub przy pomocy otoczenia ma obowiązek szukania kompetentnej pomocy"}, {"id": "b", "text": "Osoba chora powinna uważać swój stan za niepożądany i podejmować wysiłki w celu wyzdrowienia"}, {"id": "c", "text": "Człowiek chory nie ma prawa być zwolnionym z pełnienia normalnych ról i zadań"}, {"id": "d", "text": "Przezwyciężenie choroby poprzez podjęcie decyzji o wyzdrowieniu jest niemożliwe — wymaga zabiegów terapeutycznych; chory nie jest odpowiedzialny za swój stan"}]'::jsonb,
 'c',
 'Wg **Parsonsa** rola chorego ma 4 cechy: 2 **prawa** — (1) zwolnienie z normalnych ról i obowiązków, (2) brak odpowiedzialności za stan; oraz 2 **obowiązki** — (3) traktowanie choroby jako stanu niepożądanego i dążenie do wyzdrowienia, (4) szukanie pomocy fachowej i współpraca z lekarzem. Opcja C jest zaprzeczeniem prawa do zwolnienia z ról — to **nie jest** cecha roli chorego.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-040',
 'e_smed_z1'),

('soc-og-041', 'SOC-OG',
 'Nakaz zawierania małżeństw z członkami tej samej grupy (klasy, warstwy), do której się należy, nazywamy:',
 '[{"id": "a", "text": "Egzogamią"}, {"id": "b", "text": "Monogamią"}, {"id": "c", "text": "Endogamią"}, {"id": "d", "text": "Poligamią"}]'::jsonb,
 'c',
 '**Endogamia** to nakaz zawierania małżeństw **w obrębie własnej grupy** (klasy, kasty, religii, etniczności). **Egzogamia** — przeciwnie, między różnymi grupami. **Monogamia** — związek z jedną osobą; **poligamia** — z wieloma (poligynia = jeden mężczyzna i wiele kobiet, poliandria = jedna kobieta i wielu mężczyzn). Endogamia była typowa dla społeczeństw stanowych, kast indyjskich.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-041',
 'e_smed_z1'),

('soc-og-042', 'SOC-OG',
 'Podstawowa cecha interakcji społecznej to:',
 '[{"id": "a", "text": "Powtarzalność"}, {"id": "b", "text": "Długotrwałość"}, {"id": "c", "text": "Wzajemność"}, {"id": "d", "text": "Regulacja normatywna"}]'::jsonb,
 'c',
 '**Interakcja społeczna** to wzajemne oddziaływanie minimum dwóch jednostek — kluczem jest **wzajemność** (reakcja jednej osoby wpływa na drugą i odwrotnie). Interakcje mogą być jednorazowe, krótkie, niereguralne lub poza normami — ale zawsze są obustronne. Powtarzalność i regulacja normatywna są cechami **stosunku społecznego** (utrwalonej interakcji).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-042',
 'e_smed_z1'),

('soc-og-043', 'SOC-OG',
 'Model relacji lekarz-pacjent, w którym pacjent może współuczestniczyć w podejmowaniu decyzji dotyczących proponowanego leczenia, to model:',
 '[{"id": "a", "text": "Partnerski"}, {"id": "b", "text": "Konsumpcyjny"}, {"id": "c", "text": "Medycznego przeniesienia"}, {"id": "d", "text": "Społeczno-kulturowy"}]'::jsonb,
 'a',
 '**Model partnerski** (zwany też modelem obopólnego uczestnictwa wg Szasza i Hollendera) zakłada równorzędną współpracę lekarza i pacjenta, wspólne podejmowanie decyzji (**shared decision-making**) i poszanowanie autonomii pacjenta. Stosowany szczególnie w chorobach przewlekłych, gdzie pacjent jest aktywnym uczestnikiem leczenia. Przeciwieństwo modelu paternalistycznego.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-043',
 'e_smed_z1'),

('soc-og-044', 'SOC-OG',
 'Szerokie socjologiczne pojęcie kultury obejmuje wszystkie poniższe składniki z wyjątkiem jednego. Którego?',
 '[{"id": "a", "text": "Nawyki"}, {"id": "b", "text": "Sztuka"}, {"id": "c", "text": "Prawo"}, {"id": "d", "text": "Zwyczaje"}]'::jsonb,
 'a',
 '**Kultura w ujęciu socjologicznym** (klasyczna definicja E. Tylora) obejmuje: wierzenia, sztukę, prawo, moralność, zwyczaje, normy, wartości, języki, symbole — wszystko co człowiek przyswaja jako członek społeczeństwa. **Nawyki osobiste** to indywidualne wzorce zachowań — nie są społecznie podzielanym wytworem kultury, choć mogą być kulturowo uwarunkowane.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-044',
 'e_smed_z1'),

('soc-og-045', 'SOC-OG',
 'Czym nie jest rodzina:',
 '[{"id": "a", "text": "Grupą pierwotną"}, {"id": "b", "text": "Instytucją"}, {"id": "c", "text": "Grupą społeczną"}, {"id": "d", "text": "Stowarzyszeniem"}]'::jsonb,
 'd',
 'Rodzina jest jednocześnie **grupą społeczną** (zbiorem osób połączonych więzami), **grupą pierwotną** (małą, opartą na bezpośrednich kontaktach i więziach emocjonalnych) oraz **instytucją społeczną** (utrwalonym wzorem działania regulowanym normami). **Stowarzyszenie** to organizacja formalna, zrzeszenie dobrowolne osób w celu realizacji wspólnego celu — rodzina nie jest stowarzyszeniem (członkostwo nie jest dobrowolne w klasycznym sensie, choć dziś przy adopcji/małżeństwie częściowo tak).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-045',
 'e_smed_z1'),

('soc-og-046', 'SOC-OG',
 'Zaprzeczenie, gniew, targowanie się, depresja, akceptacja to wg E. Kübler-Ross etapy:',
 '[{"id": "a", "text": "Choroby"}, {"id": "b", "text": "Niepełnosprawności"}, {"id": "c", "text": "Umierania"}, {"id": "d", "text": "Życia w ubóstwie"}]'::jsonb,
 'c',
 '**E. Kübler-Ross** w pracy "On Death and Dying" (1969) opisała 5 etapów **procesu umierania** (i ogólnie reakcji na ciężką stratę): **zaprzeczenie** (nie, to nie ja), **gniew** (dlaczego ja?), **targowanie się** (jeśli wyzdrowieję, to obiecuję...), **depresja** (smutek wobec nieuchronności) i **akceptacja** (pogodzenie się). Model krytykowany za sztywność, ale wpłynął na medycynę paliatywną.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-046',
 'e_smed_z1'),

('soc-og-047', 'SOC-OG',
 'Grupę, w której wszystkie prawa i obowiązki członków są ściśle uregulowane, nazywamy:',
 '[{"id": "a", "text": "Pierwotną"}, {"id": "b", "text": "Formalną"}, {"id": "c", "text": "Zewnętrzną"}, {"id": "d", "text": "Ekskluzywną"}]'::jsonb,
 'b',
 '**Grupy formalne** mają sztywną strukturę, regulaminy, statuty, jasno określone role, prawa i obowiązki członków. Przykłady: instytucje państwowe, korporacje, wojsko, kościół, partie polityczne, szkoły. **Grupy nieformalne** powstają spontanicznie, bez regulacji. **Grupy pierwotne** (rodzina, koledzy) — emocjonalne, bezpośrednie. **Grupy ekskluzywne** — z ograniczonym dostępem.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-047',
 'e_smed_z1'),

('soc-og-048', 'SOC-OG',
 'Głównym przedmiotem zainteresowania socjologii jest:',
 '[{"id": "a", "text": "„Przestrzeń międzyludzka\", czyli struktura społeczna"}, {"id": "b", "text": "Populacja wybranego regionu świata"}, {"id": "c", "text": "Człowiek jako samodzielna jednostka"}, {"id": "d", "text": "Historia"}]'::jsonb,
 'a',
 '**Socjologia** bada **strukturę społeczną** — sieć powiązań, relacji, instytucji, grup, ról społecznych. Przedmiotem nie jest pojedyncza jednostka (to **psychologia**), demografia regionu (to **demografia**) ani przeszłe wydarzenia (**historia**). Socjologię interesuje "przestrzeń międzyludzka" — wzory zachowań i relacji wynikające z bycia członkiem społeczeństwa.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-048',
 'e_smed_z1'),

('soc-og-049', 'SOC-OG',
 'Która z podanych poniżej cech nie odnosi się do definicji przemocy?',
 '[{"id": "a", "text": "Przyczynia się do naruszania praw i dóbr drugiego człowieka"}, {"id": "b", "text": "Jest zachowaniem uwarunkowanym genetycznie"}, {"id": "c", "text": "Powoduje szkody"}, {"id": "d", "text": "Uniemożliwia samoobronę"}]'::jsonb,
 'b',
 '**Przemoc** to **intencjonalne** zachowanie, charakteryzujące się: naruszaniem praw i dóbr drugiego człowieka, powodowaniem szkód (fizycznych, psychicznych, ekonomicznych), wykorzystywaniem przewagi (siły, władzy, statusu) uniemożliwiającej samoobronę. **Nie jest uwarunkowana genetycznie** — to wyuczone zachowanie, kształtowane przez czynniki społeczne, kulturowe, środowiskowe (cykl pokoleniowy przemocy).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-049',
 'e_smed_z1'),

('soc-og-050', 'SOC-OG',
 'Zachowanie w chorobie zależne jest od położenia społecznego jednostki. Które z poniższych określeń jest nieprawdziwe w kontekście tego stwierdzenia?',
 '[{"id": "a", "text": "Im niższa klasa społeczna, tym gorsze wejście w układy społeczne, większa tolerancja objawów chorobowych i bardziej ograniczone korzystanie z instytucji medycznych"}, {"id": "b", "text": "Im niższa klasa społeczna, tym mniejszy lęk przed chorobą, słabsza wiedza w profilaktyce"}, {"id": "c", "text": "Wymagania w zakresie opieki u ludzi żyjących w korzystnych warunkach są większe niż u ludzi w warunkach gorszych"}, {"id": "d", "text": "Im niższa klasa społeczna, tym większa podatność na oświatę zdrowotną"}]'::jsonb,
 'd',
 'W rzeczywistości jest **odwrotnie** — niższa klasa społeczna oznacza **mniejszą** podatność na oświatę zdrowotną (niższe wykształcenie, ograniczony dostęp do informacji, niższe zaufanie do instytucji, fatalizm zdrowotny). Pozostałe stwierdzenia są zgodne z badaniami nad nierównościami zdrowotnymi (gradient socjoekonomiczny w zachowaniach zdrowotnych).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-050',
 'e_smed_z1'),

('soc-og-051', 'SOC-OG',
 'Piramida Maslowa jest podzielona na pięć poziomów. Główną zasadą jest, że do wyższych potrzeb człowiek „wspina się" po zaspokojeniu niższych. Prawidłowa kolejność potrzeb (od dołu do góry) to:',
 '[{"id": "a", "text": "Fizjologiczne, bezpieczeństwa, szacunku i uznania, przynależności, samorealizacji"}, {"id": "b", "text": "Fizjologiczne, bezpieczeństwa, przynależności, szacunku i uznania, samorealizacji"}, {"id": "c", "text": "Fizjologiczne, bezpieczeństwa, przynależności, samorealizacji, szacunku i uznania"}, {"id": "d", "text": "Fizjologiczne, przynależności, bezpieczeństwa, szacunku i uznania, samorealizacji"}]'::jsonb,
 'b',
 '**Hierarchia potrzeb Maslowa** (1943) od dołu do góry: **(1) fizjologiczne** (głód, sen, oddychanie) → **(2) bezpieczeństwa** (stabilność, schronienie) → **(3) przynależności i miłości** (rodzina, przyjaźń) → **(4) szacunku i uznania** (poczucie wartości, prestiż) → **(5) samorealizacji** (rozwój potencjału). Klucz: potrzeby społeczne (przynależność) leżą NIŻEJ niż psychologiczne (szacunek).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-051',
 'e_smed_z1'),

('soc-og-052', 'SOC-OG',
 'To negatywne zjawisko społeczne uwzględnia: naruszenie norm społecznych, destruktywność zachowania mierzoną skalą potępienia społecznego, występowanie w większej skali zbiorowości lub masowej. O jakim zjawisku mowa?',
 '[{"id": "a", "text": "Hipermetria"}, {"id": "b", "text": "Izydia"}, {"id": "c", "text": "Paremiografia"}, {"id": "d", "text": "Anomia"}]'::jsonb,
 'd',
 '**Anomia** (gr. "bez prawa") — pojęcie wprowadzone przez Émile''a Durkheima, rozwinięte przez R.K. Mertona. To stan **rozluźnienia norm społecznych**, w którym tradycyjne reguły tracą moc obowiązującą, a jednostki tracą orientację moralną. Prowadzi do dewiacji, samobójstw, przestępczości. Pozostałe opcje to terminy z różnych dziedzin (medycyna, paremiologia) niezwiązane z socjologią.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-052',
 'e_smed_z1'),

('soc-og-053', 'SOC-OG',
 'Która z poniższych chorób/dysfunkcji wiązana jest w swym podłożu przyczynowym z komponentem rodzinnym?',
 '[{"id": "a", "text": "Choroby somatyczne, psychosomatyczne lub somatopsychiczne: choroba wrzodowa, wieńcowa, zawał serca, cukrzyca, gruźlica"}, {"id": "b", "text": "Zaburzenia somatyczne: bóle głowy, bóle lędźwiowe, bóle mięśniowe"}, {"id": "c", "text": "Zaburzenia czynnościowe: wymioty, biegunki, zaparcia, nocne moczenie dzieci, jąkanie"}, {"id": "d", "text": "Wszystkie pozostałe odpowiedzi są prawidłowe"}]'::jsonb,
 'd',
 '**Komponent rodzinny** (dysfunkcje rodziny, konflikty, traumy, wzorce zachowań) jest udokumentowanym czynnikiem etiologicznym w **wszystkich** wymienionych grupach: chorobach psychosomatycznych (stres rodzinny → wrzody, nadciśnienie, choroba wieńcowa), zaburzeniach somatycznych (bóle psychogenne) oraz zaburzeniach czynnościowych dzieci (moczenie nocne, jąkanie często związane z atmosferą w rodzinie).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-053',
 'e_smed_z1'),

('soc-og-054', 'SOC-OG',
 'Do działań zdrowotnych nie zalicza się:',
 '[{"id": "a", "text": "Przekonania o panowaniu nad nałogiem"}, {"id": "b", "text": "Zachowań mających na celu poprawę środowiska"}, {"id": "c", "text": "Umiejętności radzenia sobie ze stresem"}, {"id": "d", "text": "Udziału w badaniach przesiewowych"}]'::jsonb,
 'a',
 '**Działania (zachowania) zdrowotne** to konkretne **czynności**, które jednostka podejmuje dla zdrowia: profilaktyka (badania przesiewowe), dbanie o środowisko, radzenie sobie ze stresem, aktywność fizyczna, zdrowa dieta. **Przekonanie o panowaniu nad nałogiem** to **postawa poznawcza/przekonanie**, nie działanie — i w dodatku często fałszywa (typowa racjonalizacja u osób uzależnionych).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-054',
 'e_smed_z1'),

('soc-og-055', 'SOC-OG',
 'Objawami jakiego rodzaju zachowania są: stosowanie restrykcyjnej diety, nadużywanie alkoholu, zażywanie narkotyków?',
 '[{"id": "a", "text": "Zachowanie organizacyjne"}, {"id": "b", "text": "Zachowanie asertywne"}, {"id": "c", "text": "Zachowanie poznawcze"}, {"id": "d", "text": "Zachowanie autodestrukcyjne"}]'::jsonb,
 'd',
 '**Zachowania autodestrukcyjne** to działania świadomie lub nieświadomie szkodzące zdrowiu i życiu jednostki: nadużywanie substancji psychoaktywnych (alkohol, narkotyki, leki), zaburzenia odżywiania (anoreksja, bulimia), samouszkodzenia, ryzykowne zachowania seksualne, gwałtowna aktywność fizyczna ponad miarę. Restrykcyjna dieta w skrajnej postaci to także objaw zaburzeń odżywiania.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-055',
 'e_smed_z1'),

('soc-og-056', 'SOC-OG',
 '„Zdrowie oznacza zdolność jednostki do pełnienia przypisanych ról społecznych i odgrywania wynikających z nich zadań. Choroba to stan, który utrudnia lub uniemożliwia jednostce funkcjonowanie w społeczeństwie". Autorem przytoczonej definicji jest:',
 '[{"id": "a", "text": "Eliot Freidson"}, {"id": "b", "text": "Talcott Parsons"}, {"id": "c", "text": "Jan Szczepański"}, {"id": "d", "text": "Aleksander Fleming"}]'::jsonb,
 'b',
 '**Talcott Parsons** (1951) zdefiniował zdrowie i chorobę w kategoriach **funkcjonalnych** — jako zdolność/niezdolność do pełnienia ról społecznych. To podejście socjologiczne (różne od medycznego), traktuje chorobę jako **rolę społeczną** z prawami i obowiązkami. **Freidson** rozwijał socjologię profesji medycznej; **Szczepański** — polski socjolog; **Fleming** — odkrywca penicyliny.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-056',
 'e_smed_z1'),

('soc-og-057', 'SOC-OG',
 'Do przyczyn, które spowodowały zainteresowanie socjologii problematyką medycyny, zdrowia i choroby oraz wpłynęły na rozwój tej subdyscypliny, nie zalicza się:',
 '[{"id": "a", "text": "Braku możliwości określenia zdrowia jako pojęcia abstrakcyjnego oderwanego od konkretnych warunków społeczno-kulturowych"}, {"id": "b", "text": "Nierównoznacznego znaczenia czynników biologicznych, psychicznych i społecznych wpływających na zdrowie"}, {"id": "c", "text": "Tendencji do częściowego przesunięcia odpowiedzialności za zdrowie z systemu opieki zdrowotnej na samych ludzi"}, {"id": "d", "text": "Zmiany oczekiwań i potrzeb pacjentów w zakresie usług medycznych na skutek wzrostu wiedzy medycznej"}]'::jsonb,
 'b',
 'Socjologia medycyny powstała m.in. dlatego, że **uznano znaczenie czynników społecznych** (obok biologicznych i psychicznych) za **równorzędne** (nie nierównoznaczne) dla zdrowia. Inne przyczyny: niemożność definiowania zdrowia w oderwaniu od kontekstu kulturowego, przesunięcie odpowiedzialności na pacjenta (samoopieka, profilaktyka), zmiana oczekiwań pacjentów (model konsumpcyjny zamiast paternalistycznego).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-057',
 'e_smed_z1'),

('soc-og-058', 'SOC-OG',
 '„Zdefiniowany i społecznie określony spójny wewnętrznie zespół przepisów i oczekiwań dotyczących pożądanego zachowania jednostek w konkretnych sytuacjach związanych z ich pozycjami społecznymi, a także zbiór podstawowych przywilejów, obowiązków i praw, które są społecznie przypisane do pozycji w grupie". Czego dotyczy ta definicja?',
 '[{"id": "a", "text": "Roli społecznej"}, {"id": "b", "text": "Kontaktu społecznego"}, {"id": "c", "text": "Więzi społecznej"}, {"id": "d", "text": "Prestiżu społecznego"}]'::jsonb,
 'a',
 '**Rola społeczna** to zespół oczekiwań związanych z określoną **pozycją społeczną** (np. lekarz, matka, student). Rola obejmuje: prawa (przywileje), obowiązki, normy postępowania, sposób zachowania w typowych sytuacjach. Klasyczna definicja R. Lintona. Pozycja społeczna + rola = podstawowe pojęcia struktury społecznej. **Kontakt** — pojedyncze spotkanie; **więź** — trwała emocjonalna relacja; **prestiż** — uznanie społeczne.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-058',
 'e_smed_z1'),

('soc-og-059', 'SOC-OG',
 'Rodzina może być źródłem wsparcia w sytuacji choroby jej członka. Wsparcie może mieć charakter bezpośredni i pośredni i może przybierać różne formy. Którego z podanych niżej elementów nie zaliczymy do systemu wsparcia osoby chorej?',
 '[{"id": "a", "text": "Empatia"}, {"id": "b", "text": "Zbieranie informacji celem znalezienia rozwiązania problemu"}, {"id": "c", "text": "Ograniczenie/uniemożliwienie choremu kontaktów ze znajomymi, celem zapewnienia mu spokoju i możliwości wyciszenia"}, {"id": "d", "text": "Partnerstwo w pełnieniu określonych zadań"}]'::jsonb,
 'c',
 '**Wsparcie społeczne** obejmuje: emocjonalne (empatia, troska), informacyjne (zbieranie wiedzy, doradzanie), instrumentalne (pomoc w zadaniach, partnerstwo) oraz wsparcie wartościujące (afirmacja). **Izolowanie chorego od kontaktów społecznych** jest dysfunkcjonalne — pogłębia osamotnienie, depresję, nasila lęk. Kontakty z bliskimi są jednym z najsilniejszych zasobów w radzeniu sobie z chorobą.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-059',
 'e_smed_z1'),

('soc-og-060', 'SOC-OG',
 'W tzw. polach Lalonde''a największy (ponad 50%) wpływ na stan zdrowia ma:',
 '[{"id": "a", "text": "Opieka zdrowotna"}, {"id": "b", "text": "Styl życia"}, {"id": "c", "text": "Czynniki genetyczne"}, {"id": "d", "text": "Środowisko fizyczne oraz społeczne warunki życia i pracy"}]'::jsonb,
 'b',
 '**Pola zdrowia M. Lalonde''a** (1974) — 4 grupy determinant zdrowia z procentowymi wagami: **styl życia ~50-60%** (największy wpływ — dieta, aktywność, używki, stres), środowisko ~20%, genetyka ~20%, opieka zdrowotna ~10-15% (najmniejszy wpływ — co zaskakuje wiele osób). Ten raport zrewolucjonizował myślenie o zdrowiu publicznym — uzasadnił inwestycje w profilaktykę i promocję zdrowia.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-060',
 'e_smed_z1'),

('soc-og-061', 'SOC-OG',
 'Która z poniższych funkcji nie jest zaliczana do podstawowych funkcji przypisanych rodzinie?',
 '[{"id": "a", "text": "Funkcja rehabilitacyjna"}, {"id": "b", "text": "Funkcja klasowa"}, {"id": "c", "text": "Funkcja opiekuńczo-zabezpieczająca"}, {"id": "d", "text": "Funkcja emocjonalno-ekspresyjna"}]'::jsonb,
 'a',
 'Podstawowe **funkcje rodziny** obejmują: prokreacyjną, seksualną, socjalizacyjną, materialno-ekonomiczną, opiekuńczo-zabezpieczającą, emocjonalno-ekspresyjną, klasową, kulturalną, rekreacyjno-towarzyską, prawno-kontrolną. **Funkcja rehabilitacyjna** nie jest klasyczną funkcją rodziny — to specyficzna funkcja **systemu opieki zdrowotnej** (ośrodków rehabilitacji). Choć rodzina wspiera rehabilitację, nie jest to jej podstawowa funkcja.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-061',
 'e_smed_z1'),

('soc-og-062', 'SOC-OG',
 'Czy zachowania zdrowotne to te, które zależne są wyłącznie od działania ochrony zdrowia?',
 '[{"id": "a", "text": "Działania zdrowotne to zarówno działania podejmowane z własnej inicjatywy niezależnie od systemu ochrony zdrowia, jak i zależne od tego systemu"}, {"id": "b", "text": "Wszystkie odpowiedzi są fałszywe"}, {"id": "c", "text": "Nie, to wyłącznie działania podejmowane z własnej inicjatywy"}, {"id": "d", "text": "Nie, to wyłącznie działania podejmowane przez system ochrony zdrowia"}]'::jsonb,
 'a',
 '**Zachowania zdrowotne** to **wszelkie aktywności jednostki** mające wpływ na zdrowie — zarówno samodzielne (dieta, aktywność, samoopieka, unikanie używek), jak i zależne od systemu ochrony zdrowia (udział w badaniach przesiewowych, szczepieniach, korzystanie z porad). Klasyfikacja zachowań zdrowotnych obejmuje też zachowania **prozdrowotne** i **antyzdrowotne** (palenie, brak ruchu, ryzykowne zachowania).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-062',
 'e_smed_z1'),

('soc-og-063', 'SOC-OG',
 'Kwestionariusz w socjologii jest jednym ze sposobów pozyskiwania informacji. Kwestionariusz to:',
 '[{"id": "a", "text": "Technika badawcza"}, {"id": "b", "text": "Działanie polegające na rejestracji określonych faktów i ujmowanie ich we wzajemnych związkach i zależnościach"}, {"id": "c", "text": "Metoda badawcza"}, {"id": "d", "text": "Narzędzie badawcze"}]'::jsonb,
 'd',
 '**Kwestionariusz to narzędzie badawcze** — konkretny formularz pytań używany w technice ankietowej lub wywiadu. Hierarchia: **metoda** (np. sondażowa) > **technika** (np. ankieta) > **narzędzie** (kwestionariusz). To częsta pułapka egzaminacyjna w socjologii — różnica między ankietą (technika) a kwestionariuszem (narzędzie wykorzystywane w technice ankietowej).',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-063',
 'e_smed_z1'),

('soc-og-064', 'SOC-OG',
 'Które z wymienionych poniżej zachowań nie jest zaliczane do klasyfikacji reakcji na wiadomość o chorobie?',
 '[{"id": "a", "text": "Akceptacja diagnozy"}, {"id": "b", "text": "Zaprzeczenie"}, {"id": "c", "text": "Arogancja"}, {"id": "d", "text": "Pomniejszanie"}]'::jsonb,
 'c',
 '**Klasyfikacja reakcji na wiadomość o chorobie** obejmuje 4 typy: **zaprzeczenie** (negacja faktu), **pomniejszanie** (bagatelizowanie), **akceptacja diagnozy** (realistyczne podejście), **wyolbrzymianie** (panika, przesadne nasilenie). **Arogancja** to cecha osobowości lub postawa interpersonalna, nie kategoria reakcji na chorobę. Pytanie to często powtarzane w różnych wariantach — wymaga znajomości klasycznej czwórki.',
 'Socjologia medycyny — zestaw 1 (socjo_baza_22_i_23 + socjo_pytania_2)', 'SOCMED-z-1-064',
 'e_smed_z1')
;

-- ============================================================
-- C) Synchronizacja question_count dla SOC-OG
-- ============================================================

UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id = 'SOC-OG'
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;

-- ============================================================
-- WERYFIKACJA
-- ============================================================
-- SELECT id, question_count FROM public.topics WHERE id = 'SOC-OG';
-- Powinno pokazac question_count = 64.
