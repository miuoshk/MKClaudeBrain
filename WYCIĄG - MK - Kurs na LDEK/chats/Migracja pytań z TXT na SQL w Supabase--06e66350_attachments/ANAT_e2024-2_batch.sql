-- ============================================================
-- BATCH: e_anat_2024/2  ·  stoma-anatomia
-- Source: ANAT-e2024-2.txt (Egzamin Anatomia, Termin II 23/24, UMS Zabrze)
-- Date:   2026-05-17
-- Count:  97 pytan (ID ANAT-e2024-2-289 do 385)
-- Format: explanation z markdown (bold/italic/listy)
-- ============================================================

BEGIN;

-- A) Safety net na dodatkowe topiki
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('ANA-OUN', 'stoma-anatomia', 'Ośrodkowy układ nerwowy',     6, 0),
  ('ANA-OBW', 'stoma-anatomia', 'Nerwy obwodowe i sploty',     7, 0),
  ('ANA-KON', 'stoma-anatomia', 'Anatomia kończyn',            8, 0),
  ('ANA-TUL', 'stoma-anatomia', 'Anatomia tułowia',            9, 0),
  ('ANA-TRZ', 'stoma-anatomia', 'Trzewia (serce, płuca, jelita, układ moczowo-płciowy)', 10, 0)
ON CONFLICT (id) DO NOTHING;

-- B) Pytania (97 sztuk)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   source_exam, source_code, theme_label, subtheme_label, batch_label)
VALUES

('ana-tul-025', 'ANA-TUL',
 'Kresa graniczna:',
 '[{"id": "a", "text": "Stanowi granicę między miednicą większą a mniejszą"}, {"id": "b", "text": "Jednym z jej elementów jest kresa łukowata"}, {"id": "c", "text": "Jednym z jej elementów jest grzebień kości łonowej"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A, B i C"}]'::jsonb,
 'e',
 '**Kresa graniczna** (*linea terminalis*) to anatomiczny pierścień dzielący **miednicę większą (powyżej) od mniejszej (poniżej)**. Tworzą ją łukiem: **wzgórek kości krzyżowej** → **kresa łukowata** (na kości biodrowej) → **grzebień kości łonowej** → **guzek łonowy** → spojenie. Wszystkie trzy stwierdzenia są więc prawdziwe. Klinicznie: kresa graniczna = punkt orientacyjny w położnictwie (sprzężna anatomiczna), w urologii (zwężenie moczowodu) i ortopedii (acetabulum protrusion).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-289',
 'Układ ruchu tułowia', 'Miednica', 'e_anat_2024/2'),

('ana-trz-085', 'ANA-TRZ',
 'Brodawka dwunastnicza mniejsza:',
 '[{"id": "a", "text": "Jest ujściem przewodu żółciowego wspólnego"}, {"id": "b", "text": "Jest ujściem przewodu wątrobowego wspólnego"}, {"id": "c", "text": "Znajduje się w części wstępującej dwunastnicy"}, {"id": "d", "text": "Znajduje się w opuszce dwunastnicy"}, {"id": "e", "text": "Znajduje się w części zstępującej dwunastnicy"}]'::jsonb,
 'e',
 '**Część zstępująca dwunastnicy (D2)** ma dwie brodawki na ścianie tylno-przyśrodkowej:
- **brodawka większa (Vatera)** — ujście **przewodu żółciowego wspólnego + przewodu trzustkowego głównego (Wirsunga)**, regulowane przez **zwieracz Oddiego**
- **brodawka mniejsza (Santoriniego)** — ujście **przewodu trzustkowego dodatkowego** (jeśli istnieje; w ~30% populacji niedrożny), leży **wyżej niż brodawka większa**

Obie są w **D2**, nie w opuszce ani we wstępującej. Klinicznie: ERCP wymaga kaniulacji brodawki Vatera (większej).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-290',
 'Układ pokarmowy', 'Dwunastnica', 'e_anat_2024/2'),

('ana-tul-026', 'ANA-TUL',
 'Ścianę tylną kanału pachwinowego tworzy:',
 '[{"id": "a", "text": "Więzadło pachwinowe"}, {"id": "b", "text": "Mięsień skośny zewnętrzny"}, {"id": "c", "text": "Powięź poprzeczna"}, {"id": "d", "text": "Rozcięgno mięśnia skośnego wewnętrznego brzucha"}, {"id": "e", "text": "Mięsień prosty brzucha"}]'::jsonb,
 'c',
 '**Ściany kanału pachwinowego**: **przednia** = rozcięgno m. skośnego zewn., **tylna** = **powięź poprzeczna** (+ przyśrodkowo sierp pachwinowy), **dolna (dno)** = więzadło pachwinowe, **górna (strop)** = m. skośny wewn. i poprzeczny brzucha. Tylna ściana to słabe miejsce — **przepukliny proste** wchodzą tu **przyśrodkowo od naczyń nabrzusznych dolnych** (w **trójkącie Hesselbacha** ograniczonym przez te naczynia + brzeg boczny m. prostego + więzadło pachwinowe).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-291',
 'Układ ruchu tułowia', 'Kanał pachwinowy', 'e_anat_2024/2'),

('ana-ner-021', 'ANA-NER',
 'III nerw czaszkowy opuszcza mózgowie:',
 '[{"id": "a", "text": "W dole równoległobocznym"}, {"id": "b", "text": "W kącie mostowo-móżdżkowym"}, {"id": "c", "text": "W bruździe tylno-bocznej rdzenia przedłużonego"}, {"id": "d", "text": "W dole międzykonarowym"}, {"id": "e", "text": "Do boku od wędzidełka zasłony rdzeniowej górnej"}]'::jsonb,
 'd',
 '**Nerw III (okoruchowy)** wychodzi z **dołu międzykonarowego** (*fossa interpeduncularis*) na brzusznej powierzchni **śródmózgowia** — między konarami mózgu. **N. IV (bloczkowy)** jako jedyny wychodzi z **grzbietowej strony pnia**, do boku od wędzidełka zasłony rdzeniowej górnej (opcja E). **V, VI, VII, VIII** — z mostu (kąta móżdżkowo-mostowego). **IX, X, XI** — z bruzdy bocznej tylnej rdzenia przedłużonego. **XII** — z bruzdy bocznej przedniej (między piramidą a oliwką).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-292',
 'Obwodowy układ nerwowy', 'Nerw okoruchowy (III)', 'e_anat_2024/2'),

('ana-obw-027', 'ANA-OBW',
 'Nerw strzałkowy wspólny unerwia między innymi:',
 '[{"id": "a", "text": "Mięśnie warstwy powierzchownej grupy tylnej podudzia"}, {"id": "b", "text": "Mięśnie warstwy głębokiej grupy tylnej podudzia"}, {"id": "c", "text": "Mięśnie grzbietu stopy"}, {"id": "d", "text": "Mięśnie podeszwowe"}, {"id": "e", "text": "Nie unerwia żadnej z wyżej wymienionych grup mięśni"}]'::jsonb,
 'c',
 '**N. strzałkowy wspólny** (z n. kulszowego) dzieli się na **strzałkowy powierzchowny** (mm. strzałkowe długi i krótki — ewersja, grupa boczna goleni) i **strzałkowy głęboki** (mm. grzbietowe stopy + grupa przednia goleni — m. piszczelowy przedni i prostowniki palców). **N. piszczelowy** unerwia: grupę **tylną goleni** (powierzchowną — brzuchaty, płaszczkowaty; głęboką — piszczelowy tylny, zginacz długi palców i palucha) + **wszystkie mięśnie podeszwowe** (przez n. podeszwowy przyśrodkowy i boczny).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-293',
 'Obwodowy układ nerwowy', 'Nerw strzałkowy', 'e_anat_2024/2'),

('ana-trz-086', 'ANA-TRZ',
 'Gdzie znajduje się drugie zgięcie moczowodu?',
 '[{"id": "a", "text": "Przejście miedniczki nerkowej w moczowód"}, {"id": "b", "text": "Wejście moczowodu do pęcherza moczowego"}, {"id": "c", "text": "Na granicy części brzusznej i miednicznej moczowodu"}, {"id": "d", "text": "Na krzywiźnie miednicznej"}, {"id": "e", "text": "Brak prawidłowej odpowiedzi"}]'::jsonb,
 'c',
 '**Moczowód ma trzy zgięcia odpowiadające jego fizjologicznym zwężeniom**:
1. **Pierwsze** — przejście **miedniczki nerkowej w moczowód** (zwężenie miedniczkowo-moczowodowe, UPJ)
2. **Drugie** — na **granicy części brzusznej i miednicznej** (skrzyżowanie z naczyniami biodrowymi, na **kresie granicznej**)
3. **Trzecie** — **wejście do pęcherza moczowego** (ujście pęcherzowo-moczowodowe, UVJ)

W tych trzech miejscach najczęściej **utykają kamienie nerkowe**.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-294',
 'Układ moczowo-płciowy', 'Moczowód', 'e_anat_2024/2'),

('ana-obw-028', 'ANA-OBW',
 'Źródłem włókien przywspółczulnych dla przełyku jest:',
 '[{"id": "a", "text": "Gałęzie sercowe szyjne"}, {"id": "b", "text": "Pień współczulny"}, {"id": "c", "text": "Nerw X"}, {"id": "d", "text": "Gałęzie sercowe pnia współczulnego"}, {"id": "e", "text": "Gałęzie śródpiersiowe pnia współczulnego"}]'::jsonb,
 'c',
 '**Unerwienie przywspółczulne przełyku** pochodzi z **nerwów błędnych (X)** — tworzą **splot przełykowy** wokół przełyku w śródpiersiu tylnym. Stymulacja → **wzrost perystaltyki i wydzielania gruczołów**. **Pień współczulny** daje natomiast włókna współczulne (przeciwnie — hamowanie). Klinicznie: obustronne uszkodzenie n. X → zaburzenia połykania (achalazja), refluks. Pytanie powtarza się dokładnie z batchem 2 (Q133) — warto sprawdzić deduplikację w SQL.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-295',
 'Obwodowy układ nerwowy', 'Nerw błędny (X)', 'e_anat_2024/2'),

('ana-oun-039', 'ANA-OUN',
 'Jądrem przywspółczulnym dla nerwu językowo-gardłowego jest:',
 '[{"id": "a", "text": "Jądro pasma samotnego"}, {"id": "b", "text": "Jądro ślinowe dolne"}, {"id": "c", "text": "Jądro ślinowe górne"}, {"id": "d", "text": "Jądro grzbietowe"}, {"id": "e", "text": "Jądro dodatkowe"}]'::jsonb,
 'b',
 '**Jądra przywspółczulne nerwów czaszkowych**:
- **n. III** → jądro Edingera-Westphala (akomodacja, źrenica)
- **n. VII** → **jądro ślinowe górne** (ślinianki podżuchwowa, podjęzykowa + gruczoły łzowe i śluzowe)
- **n. IX** → **jądro ślinowe dolne** (ślinianka przyuszna)
- **n. X** → **jądro grzbietowe nerwu błędnego** (narządy wewn. brzucha i klatki)

**Jądro pasma samotnego** = czuciowe smakowe (VII, IX, X). **Jądro dodatkowe** = ruchowe n. XI. Mnemonik: **„VII słuszna góra, IX słuszny dół"**.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-296',
 'Ośrodkowy układ nerwowy', 'Jądra nerwów czaszkowych', 'e_anat_2024/2'),

('ana-oun-040', 'ANA-OUN',
 'Ścianę przednią komory III układu komorowego mózgu tworzą między innymi:',
 '[{"id": "a", "text": "Wzgórze"}, {"id": "b", "text": "Podwzgórze"}, {"id": "c", "text": "Trzon jądra ogoniastego"}, {"id": "d", "text": "Słupy sklepienia"}, {"id": "e", "text": "Zasuwka"}]'::jsonb,
 'd',
 '**Ściany komory III**:
- **przednia** = **słupy sklepienia** + **blaszka krańcowa** + **spoidło przednie**
- **boczne** = **wzgórze** (góra) + **podwzgórze** (dół, oddzielone bruzdą podwzgórzową)
- **dolna** = **podwzgórze** + części wzgórza
- **górna** = sklepienie + splot naczyniówkowy
- **tylna** = **spoidło tylne**, **zachyłek szyszynkowy**, **wodociąg mózgu**

**Zasuwka** (*obex*) to dolna granica **komory IV** (nie III). **Trzon jądra ogoniastego** to ściana boczna komory **bocznej**, nie III.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-297',
 'Ośrodkowy układ nerwowy', 'Komora trzecia', 'e_anat_2024/2'),

('ana-trz-087', 'ANA-TRZ',
 'Do pierwszorzędowych gałęzi trzewnych nieparzystych aorty brzusznej zaliczamy:',
 '[{"id": "a", "text": "T. żołądkowo-sieciową"}, {"id": "b", "text": "T. śledzionową"}, {"id": "c", "text": "T. wątrobową właściwą"}, {"id": "d", "text": "T. nerkową lewą"}, {"id": "e", "text": "T. krezkową górną"}]'::jsonb,
 'e',
 '**Aorta brzuszna** ma trzy **nieparzyste gałęzie trzewne** (do narządów jamy brzusznej powyżej miednicy): **pień trzewny** (Th12, do żołądka, wątroby, śledziony), **t. krezkowa górna** (L1, do jelita cienkiego + większości grubego), **t. krezkowa dolna** (L3, do dystalnej części okrężnicy + górnej odbytnicy). **T. śledzionowa, żołądkowo-sieciowa, wątrobowa właściwa** to gałęzie **drugorzędowe** (z pnia trzewnego). **T. nerkowa** — **parzysta** gałąź trzewna (nie nieparzysta).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-298',
 'Układ pokarmowy', 'Aorta brzuszna', 'e_anat_2024/2'),

('ana-oun-041', 'ANA-OUN',
 'Większość włókien rzutowych przebiega przez:',
 '[{"id": "a", "text": "Spoidło sklepienia"}, {"id": "b", "text": "Spoidło przednie"}, {"id": "c", "text": "Torebkę wewnętrzną"}, {"id": "d", "text": "Torebkę ostatnią"}, {"id": "e", "text": "Ciało modzelowate"}]'::jsonb,
 'c',
 '**Włókna istoty białej** kresomózgowia dzielimy na trzy rodzaje:
- **Rzutowe (projekcyjne)** — łączą korę z ośrodkami niższymi (wzgórze, jądra pnia, rdzeń). Większość biegnie przez **torebkę wewnętrzną** (między jądrem ogoniastym/wzgórzem a jądrem soczewkowatym), dalej przez konary mózgu, most do rdzenia.
- **Spoidłowe** (komisuralne) — łączą obie półkule. **Ciało modzelowate** (główne), spoidła przednie i sklepienia.
- **Kojarzeniowe** — łączą obszary kory w obrębie jednej półkuli (pęczki: górny, dolny, podłużny).

Klinicznie: udar torebki = obrazy ruchowo-czuciowe (drogi piramidowe + somatosensoryczne).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-299',
 'Ośrodkowy układ nerwowy', 'Istota biała mózgu', 'e_anat_2024/2'),

('ana-trz-088', 'ANA-TRZ',
 'Tętnice żołądkowe krótkie:',
 '[{"id": "a", "text": "Są gałęziami tętnicy żołądkowej prawej"}, {"id": "b", "text": "Są gałęziami tętnicy żołądkowej lewej"}, {"id": "c", "text": "Unaczyniają dno żołądka"}, {"id": "d", "text": "Prawidłowe A i C"}, {"id": "e", "text": "Prawidłowe B i C"}]'::jsonb,
 'c',
 '**Tętnice żołądkowe krótkie** (*aa. gastricae breves*) odchodzą od **tętnicy śledzionowej** (z pnia trzewnego), nie od żołądkowych prawej/lewej. Biegną w **więzadle żołądkowo-śledzionowym** i zaopatrują **dno żołądka** + górną część krzywizny większej. Pytanie zostało skonstruowane tak, że oba pełne stwierdzenia złożone (D i E) są błędne (bo opcje A i B są same fałszywe) — pozostaje C jako jedyne prawdziwe stwierdzenie. To powtórka z batcha 2 (Q166), gdzie autor dopuścił szerszą interpretację.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-300',
 'Układ pokarmowy', 'Żołądek', 'e_anat_2024/2'),

('ana-trz-089', 'ANA-TRZ',
 'Krzywizną odprowadzalną cewki moczowej męskiej jest:',
 '[{"id": "a", "text": "Krzywizna przedłonowa"}, {"id": "b", "text": "Krzywizna załonowa"}, {"id": "c", "text": "Krzywizna podłonowa"}, {"id": "d", "text": "Krzywizna miednicza"}, {"id": "e", "text": "Krzywizna sterczowa"}]'::jsonb,
 'a',
 '**Cewka męska** ma w stanie wiotkim **dwie krzywizny**:
- **Podłonowa** (stała, „nieodprowadzalna") — pod spojeniem łonowym, w przejściu części błoniastej w gąbczastą
- **Przedłonowa** (zmienna, **„odprowadzalna"**) — przed spojeniem, **znika przy uniesieniu prącia do góry** (lub wzwodzie)

Stąd technika cewnikowania: lekarz **prostuje prącie do góry pod kątem 60–90°**, by zniwelować krzywiznę przedłonową. Pozostałe nazwy w pytaniu to dystraktory — nie istnieją w klasycznej nomenklaturze.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-301',
 'Układ moczowo-płciowy', 'Cewka moczowa męska', 'e_anat_2024/2'),

('ana-trz-090', 'ANA-TRZ',
 'Gałąź międzykomorowa przednia odchodzi od:',
 '[{"id": "a", "text": "T. wieńcowej prawej"}, {"id": "b", "text": "Zatoki wieńcowej"}, {"id": "c", "text": "T. wieńcowej lewej"}, {"id": "d", "text": "Gałęzi okalającej"}, {"id": "e", "text": "Tętnicy okalającej"}]'::jsonb,
 'c',
 '**T. wieńcowa lewa** (LCA) po krótkim przebiegu (pień główny, *left main*) dzieli się na **dwie gałęzie końcowe**: **gałąź międzykomorową przednią (LAD)** — biegnie w bruździe międzykomorowej przedniej i zaopatruje **przednią ścianę lewej komory + większą część przegrody**, oraz **gałąź okalającą (LCx)** — biegnie w bruździe wieńcowej i zaopatruje boczną/tylną ścianę lewej komory. **LAD = „widow maker"** — jej zamknięcie to klasyczny rozległy zawał przednio-przegrodowy.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-302',
 'Układ krążenia', 'Tętnice wieńcowe', 'e_anat_2024/2'),

('ana-kon-046', 'ANA-KON',
 'Tętnica podkolanowa dzieli się na:',
 '[{"id": "a", "text": "Tętnicę strzałkową i tętnicę piszczelową"}, {"id": "b", "text": "Tętnicę strzałkową wspólną i tętnicę piszczelową"}, {"id": "c", "text": "Tętnicę piszczelową wspólną i tętnicę strzałkową"}, {"id": "d", "text": "Tętnicę strzałkową przednią i tylną"}, {"id": "e", "text": "Tętnicę piszczelową przednią i tylną"}]'::jsonb,
 'e',
 '**T. podkolanowa** (kontynuacja t. udowej za stawem kolanowym) na **dolnym brzegu m. podkolanowego** dzieli się na: **t. piszczelową przednią** (przechodzi przez błonę międzykostną do przedniej grupy goleni → kończy się jako **t. grzbietowa stopy**) i **t. piszczelową tylną** (tylna grupa goleni → kanał kostki przyśrodkowej → **tt. podeszwowe**). Z **t. piszczelowej tylnej** odchodzi **t. strzałkowa** (do grupy bocznej). „T. piszczelowa wspólna" / „strzałkowa wspólna" — terminy nie istnieją.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-303',
 'Topografia kończyn', 'Tętnica podkolanowa', 'e_anat_2024/2'),

('ana-tul-027', 'ANA-TUL',
 'W śródpiersiu tylnym NIE leżą:',
 '[{"id": "a", "text": "Żyła nieparzysta"}, {"id": "b", "text": "Przełyk"}, {"id": "c", "text": "Część piersiowa aorty"}, {"id": "d", "text": "Nerwy błędne"}, {"id": "e", "text": "Nerwy przeponowe"}]'::jsonb,
 'e',
 '**Nerwy przeponowe** biegną przez **śródpiersie środkowe** — wzdłuż bocznych ścian worka osierdziowego, między nim a opłucną śródpiersiową (przed korzeniem płuc; **n. błędne — za korzeniem**, więc trafiają do śródpiersia tylnego). Mnemonik **„PAV"** dla relacji do korzenia płuca: **P**hrenic **A**nterior, **V**agus posterior. **Śródpiersie tylne** zawiera: przełyk z nn. błędnymi tworzącymi splot, aortę zstępującą piersiową, żyłę nieparzystą + półnieparzystą, przewód piersiowy, pień współczulny piersiowy.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-304',
 'Topografia tułowia', 'Śródpiersie tylne', 'e_anat_2024/2'),

('ana-kon-047', 'ANA-KON',
 'W skład kości stępu wchodzi:',
 '[{"id": "a", "text": "5 kości"}, {"id": "b", "text": "6 kości"}, {"id": "c", "text": "7 kości"}, {"id": "d", "text": "8 kości"}, {"id": "e", "text": "9 kości"}]'::jsonb,
 'c',
 '**Stęp** (*tarsus*) = **7 kości** w dwóch szeregach: **bliższy** (skokowa i piętowa) + **dalszy** (łódkowata, sześcienna, 3 klinowate: przyśrodkowa, pośrednia, boczna). Łącznie szkielet stopy = 26 kości (7+5+14). Mnemonik na klinowate: „**M**ediocre **I**ntermediate **L**ateral cuneiform" (przyśrodkowa, pośrednia, boczna). Klinicznie: stopa ma o **1 kość mniej niż ręka** (8 nadgarstka), bo brak odpowiednika kości grochowatej.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-305',
 'Układ ruchu kończyn', 'Kości stępu', 'e_anat_2024/2'),

('ana-tul-028', 'ANA-TUL',
 'Naturalnymi krzywiznami kręgosłupa są:',
 '[{"id": "a", "text": "Skolioza szyjna i lordoza krzyżowa"}, {"id": "b", "text": "Kifoza piersiowa i lordoza lędźwiowa"}, {"id": "c", "text": "Skolioza piersiowa i lordoza lędźwiowa"}, {"id": "d", "text": "Skolioza szyjna i skolioza lędźwiowa"}, {"id": "e", "text": "Lordoza piersiowa i kifoza lędźwiowa"}]'::jsonb,
 'b',
 '**Cztery naturalne krzywizny** kręgosłupa w płaszczyźnie strzałkowej:
- **Lordoza szyjna** (wygięcie do przodu)
- **Kifoza piersiowa** (do tyłu)
- **Lordoza lędźwiowa** (do przodu)
- **Kifoza krzyżowa** (do tyłu)

**Skolioza** to **zawsze patologia** — wygięcie boczne. Niemowlę rodzi się z jedną kifozą (całego kręgosłupa); lordoza szyjna rozwija się przy trzymaniu główki, lędźwiowa — przy nauce chodzenia. Klinicznie: nadmierna kifoza piersiowa = **„garb wdowi"** w osteoporozie (kompresyjne złamania trzonów Th).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-306',
 'Układ ruchu tułowia', 'Kręgosłup', 'e_anat_2024/2'),

('ana-kon-048', 'ANA-KON',
 'W dole podkolanowym najbardziej przyśrodkowo leży:',
 '[{"id": "a", "text": "N. strzałkowy wspólny"}, {"id": "b", "text": "N. piszczelowy"}, {"id": "c", "text": "N. strzałkowy głęboki"}, {"id": "d", "text": "T. podkolanowa"}, {"id": "e", "text": "Ż. podkolanowa"}]'::jsonb,
 'd',
 '**Dół podkolanowy** — układ struktur od **bocznej do przyśrodkowej** strony (i od powierzchni do głębi): **N. strzałkowy wspólny** (bocznie, idzie wzdłuż brzegu m. dwugłowego) → **n. piszczelowy** (środkowo, powierzchownie) → **żyła podkolanowa** (środkowo, głębiej) → **tętnica podkolanowa** (najgłębiej, przylega do torebki stawu kolanowego, **najbardziej przyśrodkowo**). Mnemonik **„NVA od skóry"**. Klinicznie: tętniaki t. podkolanowej leżą głęboko, ich palpacja świadczy o znacznym powiększeniu.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-307',
 'Topografia kończyn', 'Dół podkolanowy', 'e_anat_2024/2'),

('ana-trz-091', 'ANA-TRZ',
 'Przez kanał pachwinowy u kobiety przechodzi:',
 '[{"id": "a", "text": "Więzadło właściwe jajnika"}, {"id": "b", "text": "Więzadło obłe macicy"}, {"id": "c", "text": "Więzadło podstawowe macicy"}, {"id": "d", "text": "Więzadło szerokie macicy"}, {"id": "e", "text": "Więzadło obłe jajnika"}]'::jsonb,
 'b',
 '**Kanał pachwinowy u kobiety** zawiera **więzadło obłe macicy** (*lig. teres uteri*) — biegnie od **rogu macicy** przez pierścień głęboki, kanał, pierścień powierzchowny, kończąc w **wargach sromowych większych**. To embriologiczny odpowiednik **gubernaculum testis** u mężczyzn. Pozostałe więzadła **nie wchodzą do kanału**: **więzadło właściwe jajnika** = jajnik–róg macicy (w więzadle szerokim); **więzadło szerokie macicy** = parzysta wcięta otrzewna; **więzadła podstawowe** = poprzeczne podstawy szyjki macicy (Mackenrodta). Pytanie powtarza się z batchami 1 i 2.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-308',
 'Układ moczowo-płciowy', 'Kanał pachwinowy', 'e_anat_2024/2'),

('ana-tul-029', 'ANA-TUL',
 'Śródsierdzie:',
 '[{"id": "a", "text": "Jest środkową warstwą serca"}, {"id": "b", "text": "Dzieli się na przednie i tylne"}, {"id": "c", "text": "Zawiera przełyk i tchawicę"}, {"id": "d", "text": "Ograniczone jest od boku przez płuca"}, {"id": "e", "text": "Brak prawidłowej odpowiedzi"}]'::jsonb,
 'a',
 '**Śródsierdzie** (*epicardium*, blaszka trzewna osierdzia surowiczego) to **najbardziej zewnętrzna z trzech warstw serca** — pokrywa myocardium od zewnątrz i zawiera tłuszcz nasierdziowy oraz duże naczynia wieńcowe. Warstwy serca od wewnątrz: **wsierdzie (endocardium)** → **mięsień sercowy (myocardium)** → **śródsierdzie (epicardium)**. UWAGA: opcja A mówi „środkową warstwą" — to **mylące**, bo dosłowny **„środkowy"** to **myocardium**; klucz autora wskazał A, ale to interpretacja terminologiczna. Pozostałe opcje opisują **śródpiersie (*mediastinum*)** — przestrzeń klatki piersiowej, łatwo pomylić nazwy.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-309',
 'Topografia tułowia', 'Śródpiersie', 'e_anat_2024/2'),

('ana-ner-022', 'ANA-NER',
 'Małżowina nosowa dolna jest unerwiona przez:',
 '[{"id": "a", "text": "N. VII"}, {"id": "b", "text": "N. V1"}, {"id": "c", "text": "N. V2"}, {"id": "d", "text": "N. V3"}, {"id": "e", "text": "N. I"}]'::jsonb,
 'c',
 '**Czucie z jamy nosowej** — podział:
- **Część przednio-górna** (przedsionek, część przegrody, część małżowiny środkowej) → **V1** (n. sitowy przedni)
- **Część tylno-dolna** (większość bocznej ściany w tym **małżowina dolna**, podniebienie tylne, zatoki) → **V2** (nn. nosowe tylne ze zwoju skrzydłowo-podniebiennego)

**N. I (węchowy)** to nerw węchu, nie czucia ogólnego. **N. VII** — łzy i wydzielanie śluzu (przywspółczulnie przez zwój skrzydłowo-podniebienny). Powtórka z batcha 2 (Q192).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-310',
 'Obwodowy układ nerwowy', 'Nerw szczękowy (V2)', 'e_anat_2024/2'),

('ana-ner-023', 'ANA-NER',
 'Mięsień strzemiączkowy jest unerwiony przez:',
 '[{"id": "a", "text": "Nerw XI"}, {"id": "b", "text": "Nerw VII"}, {"id": "c", "text": "Nerw żuchwowy"}, {"id": "d", "text": "Nerw X"}, {"id": "e", "text": "Nerw szczękowy"}]'::jsonb,
 'b',
 '**M. strzemiączkowy** (*m. stapedius*) — najmniejszy mięsień szkieletowy człowieka (~1 mm) — unerwiony przez **gałąź n. VII (twarzowy)** odchodzącą w **kanale n. twarzowego** w obrębie kości skroniowej. Tłumi nadmierne ruchy strzemiączka, chroniąc słuch przed głośnymi dźwiękami. **Klinicznie**: porażenie n. VII powyżej odejścia tej gałęzi → **hyperakuzja** (nadwrażliwość na dźwięki) — klasyczna cecha porażenia Bella. **Drugi mięsień ucha**: m. napinacz błony bębenkowej — unerwiony przez **n. żuchwowy (V3)**.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-311',
 'Obwodowy układ nerwowy', 'Nerw twarzowy (VII)', 'e_anat_2024/2'),

('ana-kon-049', 'ANA-KON',
 'Do kolca biodrowego przedniego górnego przyczepia się:',
 '[{"id": "a", "text": "M. krawiecki"}, {"id": "b", "text": "M. przywodziciel wielki"}, {"id": "c", "text": "M. przywodziciel długi"}, {"id": "d", "text": "M. zasłonowy"}, {"id": "e", "text": "M. smukły"}]'::jsonb,
 'a',
 '**Kolec biodrowy przedni górny** (*spina iliaca anterior superior*, **ASIS**) — przyczep dla:
- **m. krawieckiego** (najdłuższy mięsień ciała, biegnie do przyśrodkowej powierzchni piszczeli — gęsia stopka)
- **więzadła pachwinowego**
- **m. napinacza powięzi szerokiej** (TFL)

**M. prosty uda** zaczyna się na **kolcu biodrowym przednim dolnym** (AIIS) — typowa pułapka. **Mm. przywodziciele i smukły** zaczynają się na **kości łonowej**. **M. zasłonowy wewn.** — na błonie zasłonowej (od strony jamy miednicy). Klinicznie: ASIS = punkt pomiaru wymiaru międzykolcowego miednicy.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-312',
 'Topografia kończyn', 'Kolec biodrowy', 'e_anat_2024/2'),

('ana-ner-024', 'ANA-NER',
 'Brzusiec tylny mięśnia dwubrzuścowego unerwiony jest przez:',
 '[{"id": "a", "text": "N. dodatkowy"}, {"id": "b", "text": "Pętlę szyjną"}, {"id": "c", "text": "N. twarzowy"}, {"id": "d", "text": "N. trójdzielny"}, {"id": "e", "text": "N. mięśniowo-skórny"}]'::jsonb,
 'c',
 '**M. dwubrzuścowy** ma dwa brzuśce o **różnym pochodzeniu embriologicznym**:
- **Brzusiec przedni** (z I łuku skrzelowego) → unerwiany przez **n. żuchwowy (V3)** — przez n. żuchwowo-gnykowy
- **Brzusiec tylny** (z II łuku skrzelowego) → unerwiany przez **n. twarzowy (VII)** — przez gałąź dwubrzuścową odchodzącą w obrębie kanału n. twarzowego

Wspólne ścięgno między brzuścami przechodzi przez **pętlę m. rylcowo-gnykowego** na kości gnykowej. Mnemonik: **„twarzowy z tyłu, trójdzielny z przodu"**.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-313',
 'Obwodowy układ nerwowy', 'Mięsień dwubrzuścowy', 'e_anat_2024/2'),

('ana-oun-042', 'ANA-OUN',
 'Zakręt przedśrodkowy i część przednia płacika okołośrodkowego zawierają ośrodki:',
 '[{"id": "a", "text": "Pamięci"}, {"id": "b", "text": "Układu pozapiramidowego"}, {"id": "c", "text": "Układu piramidowego"}, {"id": "d", "text": "Układu limbicznego"}, {"id": "e", "text": "Wzroku"}]'::jsonb,
 'c',
 '**Zakręt przedśrodkowy** (*gyrus precentralis*, pole 4 Brodmanna) + **przednia część płacika okołośrodkowego** = **pierwotna kora ruchowa** — początek **drogi piramidowej (korowo-rdzeniowej i korowo-jądrowej)**. Tu znajdują się **komórki olbrzymie Betza**. Reprezentacja somatotopowa (homunkulus Penfielda) od bocznej do przyśrodkowej: twarz → kończyna górna → tułów → kończyna dolna i krocze (na płaciku okołośrodkowym). **Układ pozapiramidowy** = jądra podstawne (skorupa, gałka blada, jądra istoty czarnej, niskowzgórze). Powtórka z batcha 2 (Q146).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-314',
 'Ośrodkowy układ nerwowy', 'Kora ruchowa', 'e_anat_2024/2'),

('ana-trz-092', 'ANA-TRZ',
 'Nerki:',
 '[{"id": "a", "text": "Są położone zewnątrzotrzewnowo"}, {"id": "b", "text": "Leżą w jamie otrzewnej"}, {"id": "c", "text": "Pokryte są otrzewną na swej powierzchni tylnej"}, {"id": "d", "text": "Są położone wtórnie zewnątrzotrzewnowo"}, {"id": "e", "text": "Są położone podotrzewnowo"}]'::jsonb,
 'a',
 '**Nerki** są **pierwotnie zewnątrzotrzewnowe** (zaotrzewnowe pierwotne) — leżą w **przestrzeni zaotrzewnowej**, **z tyłu** od otrzewnej ściennej, otoczone tłuszczem i powięzią Geroty. **„Wtórnie zaotrzewnowe"** (D) byłyby narządy, które w rozwoju miały krezkę i ją utraciły (dwunastnica, trzustka, okrężnica wstępująca i zstępująca) — nerki **NIE** są w tej grupie, bo nigdy nie miały krezki. **Otrzewna pokrywa** je tylko od strony **przedniej** (jako otrzewna ścienna tylnej ściany jamy brzusznej).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-315',
 'Układ moczowo-płciowy', 'Nerka', 'e_anat_2024/2'),

('ana-ner-025', 'ANA-NER',
 'Nerw krtaniowy dolny unerwia:',
 '[{"id": "a", "text": "Powierzchnię językową nagłośni"}, {"id": "b", "text": "Fałd przedsionkowy"}, {"id": "c", "text": "Mięsień pierścienno-nalewkowy boczny"}, {"id": "d", "text": "Powierzchnię krtaniową nagłośni"}, {"id": "e", "text": "Przedsionek krtani"}]'::jsonb,
 'c',
 '**N. krtaniowy dolny** to gałąź końcowa **n. krtaniowego wstecznego** (z n. X). Unerwia: **wszystkie mięśnie wewnętrzne krtani EXCEPT m. pierścienno-tarczowego** (ten zaopatruje **n. krtaniowy górny — gałąź zewnętrzna**) + **czucie błony śluzowej krtani PONIŻEJ fałdów głosowych**. **N. krtaniowy górny — gałąź wewnętrzna** unerwia czuciowo część krtani **powyżej fałdów głosowych** (nagłośnia, fałdy przedsionkowe, przedsionek). Klinicznie: uszkodzenie n. krtaniowego wstecznego (operacje tarczycy) → porażenie strun głosowych. Powtórka z batcha 2 (Q149).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-316',
 'Obwodowy układ nerwowy', 'Nerw krtaniowy wsteczny', 'e_anat_2024/2'),

('ana-obw-029', 'ANA-OBW',
 'Nerwy przeponowe:',
 '[{"id": "a", "text": "Unerwiają opłucną trzewną"}, {"id": "b", "text": "Krzyżują od tyłu korzeń płuca"}, {"id": "c", "text": "Unerwiają opłucną śródpiersiową"}, {"id": "d", "text": "Unerwiają śródsierdzie"}, {"id": "e", "text": "Unerwiają opłucną żebrową"}]'::jsonb,
 'c',
 '**Nn. przeponowe (C3–C5)** biegną przez **śródpiersie środkowe**, **przed korzeniem płuca** (nn. błędne — za korzeniem; **PAV** — Phrenic Anterior, Vagus posterior). Unerwiają: **opłucną śródpiersiową**, **opłucną przeponową** (część centralną), **osierdzie** (ścienną blaszkę), **otrzewną pokrywającą część centralną przepony od dołu** + ruchowo całą przeponę. **Opłucna trzewna** ma unerwienie autonomiczne (bezbólowe); **opłucna żebrowa** — nerwy międzyżebrowe. Klinicznie: ból z podrażnienia przepony promieniuje do barku (C3–C5 unerwia też skórę barku). Powtórka z batcha 2 (Q151).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-317',
 'Obwodowy układ nerwowy', 'Nerw przeponowy', 'e_anat_2024/2'),

('ana-ner-026', 'ANA-NER',
 'Nerw XII opuszcza mózgowie:',
 '[{"id": "a", "text": "W bruździe tylno-bocznej rdzenia przedłużonego"}, {"id": "b", "text": "Na powierzchni grzbietowej śródmózgowia"}, {"id": "c", "text": "Między piramidą a oliwką"}, {"id": "d", "text": "Między piramidą a konarem dolnym móżdżku"}, {"id": "e", "text": "W dole równoległobocznym"}]'::jsonb,
 'c',
 '**N. XII (podjęzykowy)** opuszcza pień mózgu na **brzusznej stronie rdzenia przedłużonego** — w **bruździe bocznej przedniej**, **między piramidą a oliwką**. Czysto ruchowy nerw do mięśni języka (poza m. podniebienno-językowym z X). Następnie wychodzi z czaszki przez własny **kanał n. podjęzykowego** w kości potylicznej. Mnemonik miejsc wyjścia ostatnich 4 nerwów: **IX, X, XI** → bruzda tylno-boczna; **XII** → bruzda przednio-boczna (czyli przednia). Klinicznie: uszkodzenie XII → zbacznie języka **w stronę uszkodzenia** przy wysuwaniu.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-318',
 'Obwodowy układ nerwowy', 'Nerw podjęzykowy (XII)', 'e_anat_2024/2'),

('ana-oun-043', 'ANA-OUN',
 'Opona twarda rdzenia kręgowego:',
 '[{"id": "a", "text": "Zrasta się z oponą pajęczą"}, {"id": "b", "text": "Składa się z dwóch blaszek"}, {"id": "c", "text": "Zrasta się z wyrostkami kręgów"}, {"id": "d", "text": "Kończy się przechodząc w oponę miękką"}, {"id": "e", "text": "Nie występuje w odcinku lędźwiowym"}]'::jsonb,
 'b',
 '**Opona twarda rdzenia kręgowego** składa się z **dwóch blaszek**: zewnętrznej (okostnowej, wyściela kanał kręgowy) i wewnętrznej (oponowej, właściwej). Między blaszkami leży **przestrzeń nadtwardówkowa** zawierająca tłuszcz i sploty żylne — miejsce **znieczulenia zewnątrzoponowego (EPI)**. Worek oponowy kończy się ślepym workiem na poziomie **S2**. Rdzeń kręgowy kończy się na L1/L2 — między rdzeniem a końcem worka oponowego rozciąga się **cysterna lędźwiowa** wypełniona płynem CSF i ogonem końskim = bezpieczne miejsce **punkcji lędźwiowej** (między L3–L4 lub L4–L5). Powtórka z batcha 2 (Q153).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-319',
 'Ośrodkowy układ nerwowy', 'Opony rdzenia kręgowego', 'e_anat_2024/2'),

('ana-trz-093', 'ANA-TRZ',
 'Trójkąt grasiczy:',
 '[{"id": "a", "text": "To najniżej położona część zachyłka żebrowo-śródpiersiowego"}, {"id": "b", "text": "Jest najniżej położonym zachyłkiem opłucnej"}, {"id": "c", "text": "Leży pomiędzy zachyłkami żebrowo-przeponowymi"}, {"id": "d", "text": "Leży pomiędzy zachyłkami żebrowo-śródpiersiowymi"}, {"id": "e", "text": "To najniżej położona część zachyłka żebrowo-przeponowego"}]'::jsonb,
 'd',
 '**Trójkąt grasiczy** = przestrzeń **między prawym a lewym zachyłkiem żebrowo-śródpiersiowym przednim** — w **górnej części śródpiersia przedniego**, gdzie u dzieci leży **grasica** (u dorosłych tkanka tłuszczowa). Zachyłki opłucnej stykają się w linii pośrodkowej **od poziomu II do IV żebra**, ale **powyżej II żebra** rozchodzą się, tworząc trójkąt grasiczy (góra) i **trójkąt osierdziowy** (na wysokości serca, gdzie osierdzie styka się z mostkiem). Klinicznie: dostęp chirurgiczny do grasicy (tymektomia w miastenii). Powtórka z batcha 2 (Q154).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-320',
 'Układ oddechowy', 'Opłucna', 'e_anat_2024/2'),

('ana-trz-094', 'ANA-TRZ',
 'Ściana górna przedsionka prawego zawiera:',
 '[{"id": "a", "text": "Ujście żyły głównej dolnej"}, {"id": "b", "text": "Ujście żyły głównej górnej"}, {"id": "c", "text": "Żyły płucne"}, {"id": "d", "text": "Węzeł przedsionkowo-komorowy"}, {"id": "e", "text": "Mięśnie grzebieniaste"}]'::jsonb,
 'b',
 '**Przedsionek prawy** — ujścia żył głównych:
- **Żyła główna górna** uchodzi na **górnym brzegu / w ścianie górnej** przedsionka, **bez zastawki**
- **Żyła główna dolna** uchodzi na **dolnym brzegu ściany tylnej**, ze szczątkową zastawką Eustachiusza
- **Zatoka wieńcowa** uchodzi przyśrodkowo, nad zastawką trójdzielną

**Żyły płucne** uchodzą do **lewego** przedsionka (4 żyły, **bez zastawek**). **Węzeł AV** leży w **dnie przedsionka prawego** w trójkącie Kocha. **Mięśnie grzebieniaste** są w ścianie **przedniej** (uszko prawe).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-321',
 'Układ krążenia', 'Przedsionek prawy', 'e_anat_2024/2'),

('ana-trz-095', 'ANA-TRZ',
 'W ścianie tylnej torby sieciowej występuje:',
 '[{"id": "a", "text": "Wątroba (płat ogoniasty)"}, {"id": "b", "text": "Wątroba (płat czworoboczny)"}, {"id": "c", "text": "Dwunastnica"}, {"id": "d", "text": "Żołądek"}, {"id": "e", "text": "Trzustka"}]'::jsonb,
 'e',
 '**Torba sieciowa** (*bursa omentalis*) leży **za żołądkiem**. Jej **ściana przednia** to żołądek i sieć mniejsza; **ściana tylna** — **trzustka** (pokryta otrzewną ścienną tylnej ściany torby) + lewa nerka + lewe nadnercze. **Płat ogoniasty wątroby** tworzy **strop** torby sieciowej (oddziela ją od więzadła wątrobowo-żołądkowego). **Płat czworoboczny** — graniczy z dnem pęcherzyka żółciowego, nie z torbą sieciową. Klinicznie: torba sieciowa to przestrzeń wysięku w ostrym zapaleniu trzustki (**pseudocysta torby sieciowej**); dostęp chirurgiczny → przez więzadło żołądkowo-okrężnicze. Powtórka z batcha 2 (Q106).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-322',
 'Układ pokarmowy', 'Torba sieciowa', 'e_anat_2024/2'),

('ana-kon-050', 'ANA-KON',
 'W kanale kostki przyśrodkowej NIE leży:',
 '[{"id": "a", "text": "Ścięgno m. piszczelowego tylnego"}, {"id": "b", "text": "Ścięgno m. zginacza długiego palców"}, {"id": "c", "text": "Ścięgno m. zginacza długiego palucha"}, {"id": "d", "text": "Tętnica piszczelowa przednia"}, {"id": "e", "text": "Tętnica piszczelowa tylna"}]'::jsonb,
 'd',
 '**Kanał kostki przyśrodkowej** (*canalis malleolaris*) — przestrzeń pod **troczkiem zginaczy**, za kostką przyśrodkową. Zawartość od przodu do tyłu (mnemonik **„Tom, Dick And Very Nervous Harry"**): **T**ibialis posterior, **D**igitorum longus, **A**rtery (tibialis posterior), **V**ein, **N**ervus tibialis, **H**allucis longus. **T. piszczelowa PRZEDNIA** biegnie po **przedniej** stronie goleni i kostki (pod troczkami prostowników), kończąc się jako **t. grzbietowa stopy** — **NIE wchodzi** do kanału. To klasyczna pułapka egzaminacyjna (różnica między piszczelową przednią a tylną).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-323',
 'Topografia kończyn', 'Kanał kostki przyśrodkowej', 'e_anat_2024/2'),

('ana-trz-096', 'ANA-TRZ',
 'Cewka moczowa żeńska posiada zagięcie:',
 '[{"id": "a", "text": "Górne"}, {"id": "b", "text": "Dolne"}, {"id": "c", "text": "Podłonowe"}, {"id": "d", "text": "Przedłonowe"}, {"id": "e", "text": "Nie posiada żadnego zagięcia"}]'::jsonb,
 'e',
 '**Cewka moczowa żeńska** jest **krótka (~3–4 cm) i prosta** — nie ma żadnych anatomicznych zagięć (w przeciwieństwie do męskiej, która ma krzywiznę podłonową i przedłonową). Biegnie od **ujścia wewnętrznego** w pęcherzu skośnie ku przodowi i do dołu, otwierając się w przedsionku pochwy. Klinicznie: krótka, prosta cewka u kobiet = łatwiejsze cewnikowanie ale też większa podatność na **infekcje dróg moczowych** (~30× większe ryzyko ZUM niż u mężczyzn).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-324',
 'Układ moczowo-płciowy', 'Cewka moczowa żeńska', 'e_anat_2024/2'),

('ana-trz-097', 'ANA-TRZ',
 'Tętnica krezkowa górna unaczynia:',
 '[{"id": "a", "text": "Tylko jelito cienkie"}, {"id": "b", "text": "Jelito cienkie, kątnicę, okrężnicę wstępującą oraz początkową 1/3 okrężnicy poprzecznej"}, {"id": "c", "text": "Jelito cienkie, kątnicę, okrężnicę wstępującą oraz początkowe 2/3 okrężnicy poprzecznej"}, {"id": "d", "text": "Jelito cienkie, kątnicę, okrężnicę wstępującą, okrężnicę poprzeczną oraz 1/3 górną okrężnicy zstępującej"}, {"id": "e", "text": "Tylko jelito grube"}]'::jsonb,
 'c',
 '**T. krezkowa górna (SMA)** unaczynia **wszystko od dwunastnicy do 2/3 proksymalnych okrężnicy poprzecznej** — to obszar pochodzący embriologicznie z **jelita środkowego**. Granica między obszarami SMA i IMA przypada na **zgięcie śledzionowe okrężnicy** — tu jest **„punkt Griffithsa"** (lub Griffiths'' point), klinicznie wrażliwa strefa watershed (niedokrwienne zapalenie okrężnicy). Mnemonik gałęzi SMA: **„J-i-MCRiM"** — Jejunal/Ileal, Middle Colic, Right Colic, Ileocolic. **T. krezkowa dolna (IMA)** zaopatruje resztę okrężnicy (1/3 dystalna poprzecznej + zstępująca + esica + górna odbytnica).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-325',
 'Układ pokarmowy', 'Jelito grube', 'e_anat_2024/2'),

('ana-cza-025', 'ANA-CZA',
 'Przez otwór okrągły przechodzi:',
 '[{"id": "a", "text": "N. żuchwowy"}, {"id": "b", "text": "N. szczękowy"}, {"id": "c", "text": "N. oczny"}, {"id": "d", "text": "N. skalisty głęboki"}, {"id": "e", "text": "N. skalisty mniejszy"}]'::jsonb,
 'b',
 '**Gałęzie n. trójdzielnego — otwory** (mnemonik **„Standing Room Only"**):
- **V1 (oczny)** → szczelina oczodołowa górna (**S**OF)
- **V2 (szczękowy)** → **otwór okrągły** (**R**otundum)
- **V3 (żuchwowy)** → otwór owalny (**O**vale)

**N. skalisty mniejszy** (z IX, włókna przywspółczulne do ślinianki przyusznej) → otwór owalny lub kolcowy. **N. skalisty głęboki** (włókna współczulne z górnego zwoju szyjnego) biegnie w kanale t. szyjnej wewn., dołącza do skalistego większego tworząc **n. kanału skrzydłowego**. Powtórka z batchami 2 i 3.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-326',
 'Topografia głowy i szyi', 'Otwory podstawy czaszki', 'e_anat_2024/2'),

('ana-tul-030', 'ANA-TUL',
 'Przez rozwór przełykowy oprócz przełyku przebiegają:',
 '[{"id": "a", "text": "Żyła nieparzysta"}, {"id": "b", "text": "Żyła nieparzysta krótka"}, {"id": "c", "text": "Przewód piersiowy"}, {"id": "d", "text": "Nerwy przeponowe"}, {"id": "e", "text": "Nerwy błędne"}]'::jsonb,
 'e',
 '**Trzy rozwory przepony** i ich „goście":
- **Rozwór żyły głównej** (**Th8**, w centrum ścięgnistym) — VCI + gałęzie **prawego** n. przeponowego. Otwarty na wdech.
- **Rozwór przełykowy** (**Th10**, w prawej odnodze) — przełyk + **nn. błędne (pień przedni i tylny)** + gałęzie żołądkowe lewe (tt. i żż.)
- **Rozwór aortowy** (**Th12**, między odnogami, **za** przeponą) — **aorta + przewód piersiowy + ż. nieparzysta**

Mnemonik: **„I 8 (ate) 10 EGGs At 12"** — VCI(8)/Esophagus+Vagus(10)/Aorta(12). Powtórka z batcha 2 (Q111).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-327',
 'Układ oddechowy', 'Przepona', 'e_anat_2024/2'),

('ana-oun-044', 'ANA-OUN',
 'Jądro pośrednio-boczne rdzenia występuje na wysokości:',
 '[{"id": "a", "text": "C1–L1"}, {"id": "b", "text": "C8–L2 (L3)"}, {"id": "c", "text": "Th1–L2 (L3)"}, {"id": "d", "text": "S2–S4"}, {"id": "e", "text": "Na całej długości rdzenia przedłużonego"}]'::jsonb,
 'b',
 '**Jądro pośrednio-boczne** (*nucleus intermediolateralis*, jądro Clarke''a pomyłkowo używana nazwa — Clarke to inne jądro) = **ośrodek presynaptyczny układu współczulnego**. Klasyczna lokalizacja: **Th1–L2 (lub L3)**. Jednak w niektórych podręcznikach polskich rozszerza się go o **rogi boczne C8** (gdzie zaczyna się włókno do **mięśnia tarczki Müllera** — porażenie tu daje **zespół Hornera**) — stąd opcja **C8–L2 wybrana przez autora**. **Jądra przywspółczulne** są w pniu mózgu (III, VII, IX, X) + **S2–S4** (jądro pośrednio-boczne odcinka krzyżowego). „C1–L1" i „cała długość rdzenia przedłużonego" — czyste dystraktory.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-328',
 'Ośrodkowy układ nerwowy', 'Rdzeń kręgowy', 'e_anat_2024/2'),

('ana-cza-026', 'ANA-CZA',
 'Ograniczenie wejścia przedniego do kostnej części jamy nosowej stanowi:',
 '[{"id": "a", "text": "Zachyłek klinowo-sitowy"}, {"id": "b", "text": "Przewód nosowy górny"}, {"id": "c", "text": "Przewód nosowy środkowy"}, {"id": "d", "text": "Przewód nosowy dolny"}, {"id": "e", "text": "Otwór gruszkowaty"}]'::jsonb,
 'e',
 '**Otwór gruszkowaty** (*apertura piriformis*) to **przednie wejście do kostnej jamy nosowej** — kształtem przypomina gruszkę. Ograniczają go: **kości nosowe** (góra) i **wyrostki nosowe szczęk** (boki, dół), z dolnym brzegiem zwieńczonym **kolcem nosowym przednim**. Pozostałe wymienione opcje to przewody i zachyłki **wewnątrz** jamy nosowej (do których uchodzą zatoki i kanały) — nie ograniczenia wejścia. **Tylne wejście** to **nozdrza tylne** (*choanae*). Powtórka z batcha 2 (Q114).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-329',
 'Topografia głowy i szyi', 'Jama nosowa', 'e_anat_2024/2'),

('ana-obw-030', 'ANA-OBW',
 'Do gałęzi długich splotu krzyżowego NIE należy nerw:',
 '[{"id": "a", "text": "Pośladkowy górny"}, {"id": "b", "text": "Pośladkowy dolny"}, {"id": "c", "text": "Kulszowy"}, {"id": "d", "text": "Sromowy"}, {"id": "e", "text": "Udowy"}]'::jsonb,
 'e',
 '**N. udowy (L2–L4)** to gałąź **splotu LĘDŹWIOWEGO** (długa), nie krzyżowego — klasyczna pułapka. **Splot krzyżowy** (L4–S4) daje: **gałęzie krótkie** (do mięśni miednicy: pośladkowy górny i dolny, do m. gruszkowatego, zasłonowego wewn.) i **długie**: **kulszowy** (L4–S3, największy nerw ciała), **sromowy** (S2–S4, przez kanał Alcocka), **skórny tylny uda** (S1–S3). Mnemonik: krótkie zostają w miednicy, długie uciekają na kończynę (poza sromowym, który wraca do krocza).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-330',
 'Obwodowy układ nerwowy', 'Splot krzyżowy', 'e_anat_2024/2'),

('ana-trz-098', 'ANA-TRZ',
 'Do elementów szkieletu serca należą:',
 '[{"id": "a", "text": "Pierścienie włókniste"}, {"id": "b", "text": "Trójkąty włókniste"}, {"id": "c", "text": "Część błoniasta przegrody międzykomorowej"}, {"id": "d", "text": "Odpowiedzi A, B i C są prawidłowe"}, {"id": "e", "text": "Odpowiedź A i B są prawidłowe"}]'::jsonb,
 'd',
 '**Szkielet włóknisty serca** to system tkanki łącznej zwartej w obrębie podstawy serca — pełni funkcję **izolacji elektrycznej** przedsionków od komór i daje przyczep mięśniówce. Składa się z: **czterech pierścieni włóknistych** wokół ujść zastawkowych, **dwóch trójkątów włóknistych** (prawy i lewy) oraz **części błoniastej przegrody międzykomorowej** (tu biegnie pęczek Hisa). Wszystkie trzy elementy należą do szkieletu. Bezpośrednia powtórka z batcha 2 (Q96).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-331',
 'Układ krążenia', 'Szkielet serca', 'e_anat_2024/2'),

('ana-trz-099', 'ANA-TRZ',
 'Prawidłowy rytm serca osoby dorosłej wynosi:',
 '[{"id": "a", "text": "40–50/min i jest generowany przez węzeł zatokowo-przedsionkowy"}, {"id": "b", "text": "50–60/min i jest generowany przez węzeł zatokowo-przedsionkowy"}, {"id": "c", "text": "40–50/min i jest generowany przez węzeł przedsionkowo-komorowy"}, {"id": "d", "text": "50–60/min i jest generowany przez węzeł przedsionkowo-komorowy"}, {"id": "e", "text": "60–90/min i jest generowany przez węzeł zatokowo-przedsionkowy"}]'::jsonb,
 'e',
 '**Węzeł zatokowo-przedsionkowy (SA, Keitha-Flacka)** to fizjologiczny rozrusznik serca — leży w ścianie przedsionka prawego przy ujściu żyły głównej górnej i generuje rytm **60–90/min**. **Węzeł AV** to rozrusznik zastępczy o rytmie własnym **40–60/min**, włącza się dopiero przy bloku węzła SA. Niżej w hierarchii: pęczek Hisa i włókna Purkinjego (~20–40/min). Bezpośrednia powtórka z batcha 2 (Q97).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-332',
 'Układ krążenia', 'Układ bodźcoprzewodzący', 'e_anat_2024/2'),

('ana-oun-045', 'ANA-OUN',
 'Przegroda przezroczysta stanowi ograniczenie:',
 '[{"id": "a", "text": "Ściany przyśrodkowej rogu przedniego komory bocznej"}, {"id": "b", "text": "Ściany przyśrodkowej rogu dolnego komory bocznej"}, {"id": "c", "text": "Części ściany przedniej komory III"}, {"id": "d", "text": "Części ściany dolnej komory III"}, {"id": "e", "text": "Części ściany górnej komory IV"}]'::jsonb,
 'a',
 '**Przegroda przezroczysta** (*septum pellucidum*) to cienka, parzysta blaszka rozpięta między **ciałem modzelowatym** (góra) a **sklepieniem** (dół) — stanowi **ścianę przyśrodkową rogu przedniego komory bocznej**. Między obiema blaszkami leży **jama przegrody przezroczystej** (*cavum septi pellucidi*) — częsta cecha rozwojowa u noworodków. **Ścianę przednią komory III** tworzy **blaszka krańcowa**, nie przegroda przezroczysta. Bezpośrednia powtórka z batcha 2 (Q98) i 3 (ID 205).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-333',
 'Ośrodkowy układ nerwowy', 'Przegroda przezroczysta', 'e_anat_2024/2'),

('ana-jam-003', 'ANA-JAM',
 'Które ze stwierdzeń dotyczących ślinianki podżuchwowej jest prawdziwe?',
 '[{"id": "a", "text": "Unerwiające ją wydzielniczo włókna współczulne przełączają się w zwoju podżuchwowym"}, {"id": "b", "text": "Jest unerwiona wydzielniczo przez nerw VII"}, {"id": "c", "text": "Jej przewód wyprowadzający znajduje się w przedsionku jamy ustnej"}, {"id": "d", "text": "Jej przewód wyprowadzający przebija mięsień bródkowo-gnykowy"}, {"id": "e", "text": "Jej przewód wyprowadzający przebija mięsień policzkowy"}]'::jsonb,
 'b',
 '**Ślinianka podżuchwowa** jest **unerwiona przywspółczulnie przez n. VII** — przez **strunę bębenkową → n. językowy → zwój podżuchwowy** (przełączenie) → włókna pozazwojowe do gruczołu. **NIE współczulne** przełączają się w zwoju podżuchwowym (one przełączają się w **zwoju szyjnym górnym** i dosiadają tętnic). Jej **przewód Whartona** uchodzi w **dnie jamy ustnej** (mięsko podjęzykowe), nie w przedsionku (to ślinianka **przyuszna** — Stenon). Pod językiem biegnie w okolicy **m. bródkowo-językowego**, nie przebija m. bródkowo-gnykowego.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-334',
 'Topografia głowy i szyi', 'Ślinianka podżuchwowa', 'e_anat_2024/2'),

('ana-obw-031', 'ANA-OBW',
 'Splot szyjny:',
 '[{"id": "a", "text": "Unerwia mięsień żuchwowo-gnykowy"}, {"id": "b", "text": "Oddaje nerw potyliczny większy"}, {"id": "c", "text": "Oddaje nerw potyliczny trzeci"}, {"id": "d", "text": "Oddaje nerw przeponowy"}, {"id": "e", "text": "Powstaje z gałęzi grzbietowych nerwów rdzeniowych C1–C4"}]'::jsonb,
 'd',
 '**Splot szyjny** (C1–C4, z **gałęzi brzusznych**) oddaje **nerw przeponowy** (głównie C4) — najważniejsza gałąź motoryczna. **Nerw potyliczny większy** (C2) i **trzeci** (C3) odchodzą od **gałęzi grzbietowych**, nie brzusznych — to klasyczna pułapka. **M. żuchwowo-gnykowy** unerwia n. żuchwowo-gnykowy z V3. Mnemonik dla n. przeponowego: **„C3, 4, 5 keep the diaphragm alive"**. Bezpośrednia powtórka z batcha 2 (Q102).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-335',
 'Obwodowy układ nerwowy', 'Splot szyjny', 'e_anat_2024/2'),

('ana-trz-100', 'ANA-TRZ',
 'Tętnica wyrostka robaczkowego jest gałęzią tętnicy:',
 '[{"id": "a", "text": "Krętniczo-okrężniczej"}, {"id": "b", "text": "Okrężniczej prawej"}, {"id": "c", "text": "Okrężniczej lewej"}, {"id": "d", "text": "Okrężniczej zstępującej"}, {"id": "e", "text": "Okrężniczej esowatej"}]'::jsonb,
 'a',
 '**T. wyrostka robaczkowego** (*a. appendicularis*) odchodzi od **t. krętniczo-okrężniczej** (*a. ileocolica*) — końcowa gałąź **t. krezkowej górnej** zaopatrująca **kątnicę, koniec jelita krętego i wyrostek robaczkowy**. Tętnica biegnie w **krezeczce wyrostka** (*mesoappendix*) — jeśli ta jest krótka, **wyrostek może mieć zbyt długie unaczynienie końcowe** = ryzyko martwicy w zapaleniu. **„T. okrężnicza zstępująca"** jako termin nie istnieje (okrężnica zstępująca jest zaopatrywana przez **t. okrężniczą lewą** z IMA).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-336',
 'Układ pokarmowy', 'Wyrostek robaczkowy', 'e_anat_2024/2'),

('ana-trz-101', 'ANA-TRZ',
 'Do żyły nerkowej lewej uchodzą żyły:',
 '[{"id": "a", "text": "Nadnerczowa lewa"}, {"id": "b", "text": "Przeponowa lewa"}, {"id": "c", "text": "Jądrowa lewa"}, {"id": "d", "text": "Prawidłowe odpowiedzi A i B"}, {"id": "e", "text": "Prawidłowe odpowiedzi A i C"}]'::jsonb,
 'e',
 '**Asymetria spływu żył gonadalnych i nadnerczowych** — bardzo ważny klinicznie wzorzec:
- Po **PRAWEJ**: żyła nadnerczowa prawa + żyła jądrowa/jajnikowa prawa → **bezpośrednio do VCI**
- Po **LEWEJ**: żyła nadnerczowa lewa + żyła jądrowa/jajnikowa lewa → **do żyły nerkowej lewej** (która dopiero potem uchodzi do VCI)

**Żyła przeponowa lewa** uchodzi do **żyły głównej dolnej** (lub do żyły nadnerczowej lewej), nie bezpośrednio do żyły nerkowej lewej. Klinicznie: **lewe varicocele** > prawe (długa droga, kąt prosty, możliwy ucisk **nutcracker** lewej ż. nerkowej między aortą a SMA).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-337',
 'Układ moczowo-płciowy', 'Żyła nerkowa', 'e_anat_2024/2'),

('ana-mie-010', 'ANA-MIE',
 'Zwieranie szpary głośni zachodzi w stawie:',
 '[{"id": "a", "text": "Pierścienno-nalewkowym"}, {"id": "b", "text": "Różkowo-pierściennym"}, {"id": "c", "text": "Pierścienno-tarczowym"}, {"id": "d", "text": "Tarczowo-nalewkowym"}, {"id": "e", "text": "W krtani nie występują stawy"}]'::jsonb,
 'a',
 '**Staw pierścienno-nalewkowy** to **kluczowy staw głośni** — chrząstki nalewkowate ślizgają się i obracają na powierzchniach stawowych chrząstki pierścieniowatej. **Obrót w pionowej osi**: rotacja zewnętrzna → wyrostki głosowe rozchodzą się → **szpara głośni szeroka** (przez m. pierścienno-nalewkowy tylny — „posticus"); rotacja wewnętrzna → wyrostki zbliżają się → **szpara głośni zwężona** (m. pierścienno-nalewkowy boczny + m. nalewkowy poprzeczny). **Staw pierścienno-tarczowy** natomiast napina fałdy głosowe (m. pierścienno-tarczowy → wyższy ton).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-338',
 'Układ ruchu głowy i szyi', 'Chrząstki i stawy krtani', 'e_anat_2024/2'),

('ana-trz-102', 'ANA-TRZ',
 'W ścianie przedniej przedsionka prawego występuje:',
 '[{"id": "a", "text": "Grzebień graniczny"}, {"id": "b", "text": "Ujście zatoki wieńcowej"}, {"id": "c", "text": "Uszko lewe serca"}, {"id": "d", "text": "Mięśnie grzebieniaste"}, {"id": "e", "text": "Przegroda międzyprzedsionkowa"}]'::jsonb,
 'd',
 '**Przedsionek prawy** ma **dwie morfologicznie różne części**: część **gładkościenną** (tylna, z zatoki żylnej — przyjmuje VCI, VCS i zatokę wieńcową) i część **mięśniową z uszkiem** (przednia, z **mięśniami grzebieniastymi**). Granica między nimi — **grzebień graniczny** (*crista terminalis*) na **ścianie bocznej**. Stąd w ścianie **przedniej** dominują **mięśnie grzebieniaste** (część mięśniowa). **Ujście zatoki wieńcowej** i przegroda międzyprzedsionkowa są w ścianie **tylnej/przyśrodkowej**. Uszko **LEWE** nie należy do prawego przedsionka. Bezpośrednia powtórka z batcha 2 (Q136).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-339',
 'Układ krążenia', 'Przedsionek prawy', 'e_anat_2024/2'),

('ana-nac-017', 'ANA-NAC',
 'Tętnica tarczowa dolna odchodzi od:',
 '[{"id": "a", "text": "Pnia tarczowo-szyjnego"}, {"id": "b", "text": "Tętnicy szyjnej zewnętrznej"}, {"id": "c", "text": "Tętnicy szyjnej wewnętrznej"}, {"id": "d", "text": "Tętnicy podobojczykowej"}, {"id": "e", "text": "Tętnicy piersiowej wewnętrznej"}]'::jsonb,
 'a',
 '**T. tarczowa dolna** odchodzi od **pnia tarczowo-szyjnego** (gałąź t. podobojczykowej). **T. tarczowa górna** — od **t. szyjnej zewnętrznej** (jej pierwsza gałąź!). W ~10% przypadków występuje dodatkowo **t. tarczowa najniższa** (Neubauera) — bezpośrednio od łuku aorty lub pnia ramienno-głowowego. Pień tarczowo-szyjny daje 4 gałęzie (mnemonik **„STAS"**): Suprascapularis, Thyroidea inferior, Ascendens cervicis, Superficialis (transversa colli). Bezpośrednia powtórka z batcha 2 (Q137).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-340',
 'Topografia głowy i szyi', 'Tarczyca', 'e_anat_2024/2'),

('ana-kon-051', 'ANA-KON',
 'Tętnica główna kciuka jest gałęzią:',
 '[{"id": "a", "text": "Tętnicy promieniowej"}, {"id": "b", "text": "Tętnicy łokciowej"}, {"id": "c", "text": "Łuku dłoniowego powierzchownego"}, {"id": "d", "text": "Łuku dłoniowego głębokiego"}, {"id": "e", "text": "Tętnic dłoniowych wspólnych palców"}]'::jsonb,
 'a',
 '**T. główna kciuka** (*a. princeps pollicis*) odchodzi od **tętnicy promieniowej** tuż po jej wejściu na dłoniową stronę ręki (po przejściu przez **„tabakierkę anatomiczną"**), zanim utworzy łuk dłoniowy głęboki. Daje dwie tętnice grzbietowe kciuka. Również tu zaczyna się **t. promieniowa wskaziciela**. Klinicznie: kciuk ma **podwójne źródło unaczynienia** — co tłumaczy jego dobre gojenie po urazach. Bezpośrednia powtórka z batcha 2 (Q138).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-341',
 'Układ krążenia', 'Tętnice ręki', 'e_anat_2024/2'),

('ana-trz-103', 'ANA-TRZ',
 'Tętnice piersiowe wewnętrzne są gałęziami:',
 '[{"id": "a", "text": "T. szyjnej wspólnej"}, {"id": "b", "text": "T. szyjnej wewnętrznej"}, {"id": "c", "text": "T. podstawnej"}, {"id": "d", "text": "T. szyjnej zewnętrznej"}, {"id": "e", "text": "T. podobojczykowej"}]'::jsonb,
 'e',
 '**T. piersiowa wewnętrzna** (*a. thoracica interna*) odchodzi od **t. podobojczykowej** — zstępuje za chrząstkami żebrowymi I–VI (~1 cm od mostka), oddając tętnice międzyżebrowe przednie. Kończy się rozdwojeniem na **t. nabrzuszną górną** (do brzucha) i **t. mięśniowo-przeponową**. **Klinicznie krytyczna**: to **„złoty standard" graftu w pomostowaniu aortalno-wieńcowym (CABG)** — lewa LIMA na LAD daje najlepsze długoterminowe wyniki. Bezpośrednia powtórka z batcha 2 (Q139).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-342',
 'Układ krążenia', 'Tętnica piersiowa wewnętrzna', 'e_anat_2024/2'),

('ana-trz-104', 'ANA-TRZ',
 'Tętnice płucne:',
 '[{"id": "a", "text": "Zawierają krew natlenowaną"}, {"id": "b", "text": "Należą do krążenia czynnościowego płuc"}, {"id": "c", "text": "Należą do krążenia odżywczego płuc"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'b',
 '**Tętnice płucne** to **wyjątek anatomiczny**: niosą **krew ODtlenowaną** (z prawej komory do płuc — **krążenie czynnościowe** wymiany gazowej). Stąd **A jest błędne** (krew nieutlenowana, nie utlenowana), pozostaje samo B. Unaczynienie **odżywcze** płuc to **tętnice oskrzelowe** (gałęzie aorty piersiowej). Tętnice płucne dzielą się na **płatowe → segmentowe → subsegmentowe** — analogicznie do drzewa oskrzelowego. Klinicznie: zator t. płucnej (PE) = klasyczny stan zagrożenia życia. Tematycznie powtórka z batcha 2 (Q140), ale tu sformułowanie jednoznaczne.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-343',
 'Układ oddechowy', 'Tętnice płucne', 'e_anat_2024/2'),

('ana-nac-018', 'ANA-NAC',
 'Tętnica twarzowa:',
 '[{"id": "a", "text": "Jest gałęzią tętnicy szyjnej wewnętrznej"}, {"id": "b", "text": "Oddaje tętnicę zażuchwową"}, {"id": "c", "text": "Leży w dole podskroniowym"}, {"id": "d", "text": "Leży w dole skrzydłowo-podniebiennym"}, {"id": "e", "text": "Brak prawidłowej odpowiedzi"}]'::jsonb,
 'e',
 '**T. twarzowa** to gałąź **t. szyjnej ZEWNĘTRZNEJ** (nie wewnętrznej — opcja A błędna). Biegnie **na twarzy**, nie w głębokich dołach czaszki (opcje C i D opisują przebieg **t. szczękowej**, nie twarzowej). „T. zażuchwowa" nie istnieje jako termin (opcja B błędna). Stąd **wszystkie opcje A–D są fałszywe**, jedyna poprawna to E. T. twarzowa odchodzi od t. szyjnej zewn., owija się przed brzegiem żuchwy (palpacyjnie wyczuwalna), biegnie skośnie do kąta nosa kończąc jako **t. kątowa** — łączy się z gałęziami t. ocznej (anastomoza zewnętrzno-wewnętrznej szyjnej).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-344',
 'Topografia głowy i szyi', 'Tętnica twarzowa', 'e_anat_2024/2'),

('ana-oun-046', 'ANA-OUN',
 'Wzgórek nerwu twarzowego:',
 '[{"id": "a", "text": "Leży na grzbietowej powierzchni rdzenia przedłużonego"}, {"id": "b", "text": "Leży na brzusznej powierzchni rdzenia przedłużonego"}, {"id": "c", "text": "Leży w górnej części wyniosłości przyśrodkowej dołu równoległobocznego"}, {"id": "d", "text": "Leży bocznie od trójkąta nerwu błędnego"}, {"id": "e", "text": "Leży bocznie od wzgórków dolnych blaszki pokrywy"}]'::jsonb,
 'c',
 '**Wzgórek nerwu twarzowego** (*colliculus facialis*) leży na **dnie komory IV** — w **górnej części wyniosłości przyśrodkowej dołu równoległobocznego** (czyli na grzbietowej powierzchni **MOSTU**, nie rdzenia przedłużonego). Powstaje przez **wewnętrzne kolano nerwu VII** owijające się wokół **jądra n. odwodzącego (VI)** — stąd udary w okolicy mostu mogą uszkadzać oba nerwy (VI i VII) po tej samej stronie + niedowład połowiczy po przeciwnej (zespół Foville''a/Millarda-Gublera). Bezpośrednia powtórka z batcha 2 (Q142).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-345',
 'Ośrodkowy układ nerwowy', 'Most', 'e_anat_2024/2'),

('ana-nac-019', 'ANA-NAC',
 'Szczelina przednia mięśni pochyłych zawiera:',
 '[{"id": "a", "text": "Tętnicę podobojczykową"}, {"id": "b", "text": "Tętnicę ramienną"}, {"id": "c", "text": "Korzenie splotu szyjnego"}, {"id": "d", "text": "Żyłę podobojczykową"}, {"id": "e", "text": "Nerw pachowy"}]'::jsonb,
 'd',
 '**Szczelina przednia mm. pochyłych** = przestrzeń między m. pochyłym przednim a m. mostkowo-obojczykowo-sutkowym — biegnie tędy **żyła podobojczykowa**. **Szczelina tylna (właściwa)** — między m. pochyłym przednim a środkowym — zawiera **t. podobojczykową** i pnie **splotu ramiennego**. Klinicznie różnica ma znaczenie: ucisk w szczelinie tylnej = **thoracic outlet syndrome (TOS)** — objawy ze splotu i tętnicy, ale nie z żyły (chyba że żebro szyjne dodatkowe). Bezpośrednia powtórka z batcha 2 (Q143).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-346',
 'Topografia głowy i szyi', 'Mięśnie pochyłe', 'e_anat_2024/2'),

('ana-trz-105', 'ANA-TRZ',
 'Tętnica nadnerczowa środkowa jest gałęzią:',
 '[{"id": "a", "text": "T. przeponowej górnej"}, {"id": "b", "text": "T. przeponowej dolnej"}, {"id": "c", "text": "T. nerkowej"}, {"id": "d", "text": "Aorty brzusznej"}, {"id": "e", "text": "Pnia trzewnego"}]'::jsonb,
 'd',
 '**Nadnercze** ma **niezwykle bogate, potrójne unaczynienie**:
- **T. nadnerczowa górna** ← **t. przeponowa dolna** (gałąź aorty brzusznej tuż pod przeponą)
- **T. nadnerczowa środkowa** ← **bezpośrednio od aorty brzusznej**
- **T. nadnerczowa dolna** ← **t. nerkowa**

Tylko jedna żyła odpływowa (do VCI po prawej, do żyły nerkowej lewej po lewej) — co czyni nadnercze nieproporcjonalnie podatnym na krwawienia przy urazach.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-347',
 'Układ moczowo-płciowy', 'Nadnercza', 'e_anat_2024/2'),

('ana-trz-106', 'ANA-TRZ',
 'Żołądek:',
 '[{"id": "a", "text": "Leży wtórnie zewnątrzotrzewnowo"}, {"id": "b", "text": "Leży wewnątrzotrzewnowo"}, {"id": "c", "text": "Unaczyniony jest przez gałęzie t. krezkowej dolnej"}, {"id": "d", "text": "Tworzy tylną ścianę otworu sieciowego"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'b',
 '**Żołądek** to klasyczny narząd **wewnątrzotrzewnowy** — całkowicie pokryty otrzewną, podwieszony przez **sieć mniejszą** (do wątroby), **sieć większą** (do okrężnicy poprzecznej), **więzadło żołądkowo-przeponowe** i **żołądkowo-śledzionowe**. Unaczyniony przez gałęzie **pnia trzewnego** (nie krezkowej dolnej — opcja C błędna). **Otwór sieciowy (Winslowa)** prowadzi do **torby sieciowej** — ograniczony przez VCI z tyłu, więzadło wątrobowo-dwunastnicze z przodu (żołądek tworzy ścianę **PRZEDNIĄ TORBY SIECIOWEJ**, nie ścianę otworu). Tematycznie powtórka z batcha 2 (Q145).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-348',
 'Układ pokarmowy', 'Żołądek', 'e_anat_2024/2'),

('ana-obw-032', 'ANA-OBW',
 'Mięśnie grupy tylnej przedramienia są unerwione przez:',
 '[{"id": "a", "text": "N. promieniowy"}, {"id": "b", "text": "N. pośrodkowy"}, {"id": "c", "text": "N. łokciowy"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'a',
 '**Grupa tylna przedramienia** (prostowniki: nadgarstka, palców, kciuka, odwracacz) jest unerwiona w **całości przez n. promieniowy** — głównie przez jego **gałąź głęboką** (po przejściu przez m. odwracacz staje się **n. międzykostnym tylnym**). **Grupa przednia** (zginacze) — głównie **n. pośrodkowy** + **n. łokciowy** (zginacz łokciowy nadgarstka + przyśrodkowa część zginacza głębokiego palców). **Grupa boczna** (m. ramienno-promieniowy, prostowniki promieniowe nadgarstka) — także **n. promieniowy** (powtórka z batcha 2 Q176). Klinicznie: porażenie n. promieniowego → **„ręka opadająca"** (Saturday night palsy).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-349',
 'Obwodowy układ nerwowy', 'Nerw promieniowy', 'e_anat_2024/2'),

('ana-trz-107', 'ANA-TRZ',
 'We wnęce płuca prawego najniżej leży:',
 '[{"id": "a", "text": "Tętnica płucna"}, {"id": "b", "text": "Oskrzele nadtętnicze"}, {"id": "c", "text": "Oskrzele podtętnicze"}, {"id": "d", "text": "Żyła płucna górna"}, {"id": "e", "text": "Żyła płucna dolna"}]'::jsonb,
 'e',
 '**Wnęka płuca PRAWEGO** od góry do dołu: **oskrzele główne prawe (oskrzele nadtętnicze, eparteriale)** — biegnie nad t. płucną prawą (układ **O-A-V**), niżej **t. płucna**, **ż. płucna górna**, najniżej **ż. płucna dolna**. **Płuco LEWE** ma odmienny układ: **t. płucna lewa** (najwyżej, „wypchnięta" przez łuk aorty), oskrzele, ż. płucne — układ **A-O-V**. **„Oskrzele nadtętnicze"** = nazwa istnieje tylko po prawej (po lewej obie tętnice są nad oskrzelem).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-350',
 'Układ oddechowy', 'Wnęka płuca', 'e_anat_2024/2'),

('ana-trz-108', 'ANA-TRZ',
 'Gałęzie osierdziowe odchodzą od:',
 '[{"id": "a", "text": "T. podobojczykowej"}, {"id": "b", "text": "Łuku aorty"}, {"id": "c", "text": "Aorty zstępującej"}, {"id": "d", "text": "Pnia ramienno-głowowego"}, {"id": "e", "text": "Tt. tarczowej górnej i dolnej"}]'::jsonb,
 'c',
 '**Gałęzie osierdziowe** to drobne tętnice odżywiające osierdzie — odchodzą od **aorty piersiowej zstępującej** (są to tzw. **gałęzie trzewne aorty piersiowej**, razem z tt. oskrzelowymi, przełykowymi i śródpiersiowymi). Dodatkowo osierdzie unaczyniają: **t. piersiowa wewnętrzna** (przez gałęzie osierdziowo-przeponowe — towarzyszą n. przeponowemu), gałęzie t. mięśniowo-przeponowej. Aorta zstępująca jako **główne źródło** — fakt egzaminacyjny. Bezpośrednia powtórka z batcha 2 (Q178).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-351',
 'Układ krążenia', 'Osierdzie', 'e_anat_2024/2'),

('ana-trz-109', 'ANA-TRZ',
 'Do miąższu nerki bezpośrednio przylega:',
 '[{"id": "a", "text": "Powięź przednerkowa"}, {"id": "b", "text": "Powięź nerkowa"}, {"id": "c", "text": "Torebka tłuszczowa nerki"}, {"id": "d", "text": "Błona podwłóknista nerki"}, {"id": "e", "text": "Torebka włóknista nerki"}]'::jsonb,
 'd',
 '**Otoczki nerki** od miąższu na zewnątrz:
1. **Torebka włóknista** (*capsula fibrosa*) — przylega bezpośrednio do miąższu, łatwo się złuszcza
2. **Torebka tłuszczowa** (*capsula adiposa*) — gruba warstwa tłuszczu okołonerkowego
3. **Powięź nerkowa Geroty** (blaszki przednia Toldta + tylna Zuckerkandla) — łączy się bocznie, otwarta przyśrodkowo

**UWAGA — klucz autora wskazuje D ("błona podwłóknista nerki"), co jest BŁĘDEM merytorycznym** — termin „błona podwłóknista" nie istnieje w polskiej anatomii. Merytorycznie poprawną odpowiedzią jest **E (torebka włóknista)** — to ona przylega bezpośrednio do miąższu. „Powięź przednerkowa" to inna nazwa blaszki przedniej powięzi Geroty.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-352',
 'Układ moczowo-płciowy', 'Nerka', 'e_anat_2024/2'),

('ana-oun-047', 'ANA-OUN',
 'Ramiona wzgórków dolnych:',
 '[{"id": "a", "text": "Przewodzą impulsy dróg słuchowych"}, {"id": "b", "text": "Łączą most z śródmózgowiem"}, {"id": "c", "text": "Leżą na powierzchni brzusznej śródmózgowia"}, {"id": "d", "text": "Przewodzą impulsy dróg wzrokowych"}, {"id": "e", "text": "Zawierają włókna spoidłowe"}]'::jsonb,
 'a',
 '**Wzgórki dolne** = podkorowe ośrodki **słuchu**. **Ramię wzgórka dolnego** łączy wzgórek dolny z **ciałem kolankowym przyśrodkowym** (MGN) → dalej droga słuchowa biegnie do **kory słuchowej** (zakręt Heschla). **Wzgórki górne** = ośrodki wzroku → **ciało kolankowe boczne** (LGN). Wzgórki leżą na **grzbietowej (tylnej) powierzchni śródmózgowia** — tworzą **blaszkę pokrywy** (corpora quadrigemina). Mnemonik: **„góra widzi, dół słyszy"**, **„boczne widzi, przyśrodkowe słyszy"**. Bezpośrednia powtórka z batcha 2 (Q182).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-353',
 'Ośrodkowy układ nerwowy', 'Śródmózgowie', 'e_anat_2024/2'),

('ana-ner-027', 'ANA-NER',
 'Korzeń przywspółczulny zwoju rzęskowego pochodzi z nerwu:',
 '[{"id": "a", "text": "I"}, {"id": "b", "text": "III"}, {"id": "c", "text": "V"}, {"id": "d", "text": "VII"}, {"id": "e", "text": "IX"}]'::jsonb,
 'b',
 '**Cztery zwoje przywspółczulne głowy** + ich źródła przywspółczulnych włókien:
- **Rzęskowy** (oko: akomodacja, źrenica) ← **n. III** (z jądra Edingera-Westphala)
- **Skrzydłowo-podniebienny** (łzy, śluz nosa) ← **n. VII** (n. skalisty większy)
- **Uszny** (ślinianka przyuszna) ← **n. IX** (n. skalisty mniejszy)
- **Podżuchwowy** (śl. podżuchwowa i podjęzykowa) ← **n. VII** (struna bębenkowa)

**Czuciowo** wszystkie zwoje „dosiadają" gałęzi n. V (rzęskowy ← V1, skrzydłowo-podniebienny ← V2, uszny ← V3, podżuchwowy ← V3). **N. I (węchowy)** nie ma związku z przywspółczulnymi zwojami.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-354',
 'Obwodowy układ nerwowy', 'Zwój rzęskowy', 'e_anat_2024/2'),

('ana-trz-110', 'ANA-TRZ',
 'Zachyłki żebrowo-śródpiersiowe przednie:',
 '[{"id": "a", "text": "Stykają się ze sobą na całej długości"}, {"id": "b", "text": "Stykają się ze sobą na wysokości 1 do 5 przestrzeni międzyżebrowej"}, {"id": "c", "text": "Stykają się ze sobą na wysokości 2 do 6 przestrzeni międzyżebrowej"}, {"id": "d", "text": "Stykają się na wysokości trójkąta grasiczego"}, {"id": "e", "text": "Stykają się ze sobą powyżej trójkąta osierdziowego"}]'::jsonb,
 'e',
 '**Zachyłki żebrowo-śródpiersiowe przednie** (prawy i lewy) stykają się w **linii pośrodkowej** na ograniczonym odcinku — między **trójkątem grasiczym** (powyżej, gdzie u dzieci jest grasica) a **trójkątem osierdziowym** (poniżej, gdzie osierdzie styka się z mostkiem, ok. IV–VI żebro). Stąd zachyłki **stykają się ze sobą powyżej trójkąta osierdziowego** — typowo na poziomie **II–IV żebra**. Trójkąt osierdziowy = klinicznie miejsce **nakłucia osierdzia (perikardiocenteza)**. Powtórka z batcha 2 (Q185).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-355',
 'Układ oddechowy', 'Opłucna', 'e_anat_2024/2'),

('ana-tul-031', 'ANA-TUL',
 'Żyła nieparzysta uchodzi do:',
 '[{"id": "a", "text": "Żyły nieparzystej krótkiej"}, {"id": "b", "text": "Kąta żylnego"}, {"id": "c", "text": "Żyły głównej górnej"}, {"id": "d", "text": "Żyły ramienno-głowowej"}, {"id": "e", "text": "Żyły głównej dolnej"}]'::jsonb,
 'c',
 '**Żyła nieparzysta** (*v. azygos*) biegnie po **prawej stronie** trzonów kręgów piersiowych, na poziomie Th4 wygina się ku przodowi nad korzeniem prawego płuca (**„łuk żyły nieparzystej"**) i **uchodzi do żyły głównej górnej**. Stanowi **alternatywną drogę odpływu** krwi przy niedrożności VCI (przez połączenia z ż. lędźwiowymi wstępującymi → ż. azygos/hemiazygos → VCS). **Ż. nieparzysta krótka i dodatkowa** uchodzą natomiast do azygos, nie odwrotnie. Powtórka z batcha 2 (Q116).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-356',
 'Topografia tułowia', 'Żyła nieparzysta', 'e_anat_2024/2'),

('ana-kon-052', 'ANA-KON',
 'Żyła odstrzałkowa uchodzi do:',
 '[{"id": "a", "text": "Żyły udowej"}, {"id": "b", "text": "Żyły odpiszczelowej"}, {"id": "c", "text": "Żyły biodrowej zewnętrznej"}, {"id": "d", "text": "Żyły biodrowej wewnętrznej"}, {"id": "e", "text": "Żyły podkolanowej"}]'::jsonb,
 'e',
 '**Żyła odstrzałkowa** (*v. saphena parva*) biegnie po **tylnej stronie łydki** — od bocznej krawędzi stopy, za kostką boczną, w bruździe między głowami m. brzuchatego łydki — i kończy się **uchodząc do żyły podkolanowej** w dole podkolanowym. To „mała siostra" żyły odpiszczelowej (*v. saphena magna*), która uchodzi do **żyły udowej**. Klinicznie: oba pnie to częste lokalizacje **żylaków** kończyn dolnych. Bezpośrednia powtórka z batcha 2 (Q100).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-357',
 'Układ krążenia', 'Żyły powierzchowne kończyny dolnej', 'e_anat_2024/2'),

('ana-oun-048', 'ANA-OUN',
 'Zatoka strzałkowa górna uchodzi do:',
 '[{"id": "a", "text": "Żyły wielkiej mózgu"}, {"id": "b", "text": "Zatoki esowatej"}, {"id": "c", "text": "Zatoki strzałkowej dolnej"}, {"id": "d", "text": "Spływu zatok"}, {"id": "e", "text": "Żyły szyjnej wewnętrznej"}]'::jsonb,
 'd',
 '**Spływ krwi z mózgowia** (od góry do dołu czaszki):
- **Zatoka strzałkowa górna** (na wewnętrznej stronie sklepienia) → **spływ zatok** (*confluens sinuum*) w okolicy guzowatości potylicznej wewn.
- **Zatoka strzałkowa dolna** + **zatoka prosta** + **żyła wielka mózgu (Galena)** → **spływ zatok** (od tyłu)
- **Spływ zatok** → **zatoki poprzeczne** (prawa zwykle większa) → **zatoki esowate** (w bruźnie esowatej) → przez **otwór żyły szyjnej** do **żył szyjnych wewnętrznych**

Klinicznie: zakrzepica zatok mózgowych (CVST) — często strzałkowej górnej (po infekcji w okolicy nosa).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-358',
 'Ośrodkowy układ nerwowy', 'Zatoki żylne mózgu', 'e_anat_2024/2'),

('ana-cza-027', 'ANA-CZA',
 'Zatoka szczękowa uchodzi do:',
 '[{"id": "a", "text": "Przewodu nosowego górnego"}, {"id": "b", "text": "Przewodu nosowego dolnego"}, {"id": "c", "text": "Przewodu nosowego środkowego"}, {"id": "d", "text": "Przewodu nosowego wspólnego"}, {"id": "e", "text": "Zachyłka klinowo-sitowego"}]'::jsonb,
 'c',
 '**Zatoka szczękowa** uchodzi do **przewodu nosowego środkowego** — konkretnie do **rozworu półksiężycowatego**, razem z zatoką czołową (przez lejek sitowy) i przednimi komórkami sitowymi. **Niefortunne położenie ujścia**: leży **wysoko w ścianie przyśrodkowej zatoki**, więc utrudnia naturalny drenaż — stąd częstość **zapalenia zatoki szczękowej** (głównie po stronie z zatkanym ujściem, kiedy obrzęk błony śluzowej zamyka odpływ). Inne ujścia: górny — komórki sitowe tylne; dolny — przewód nosowo-łzowy; zachyłek klinowo-sitowy — zatoka klinowa. Powtórka z batcha 2 (Q189).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-359',
 'Topografia głowy i szyi', 'Zatoki przynosowe', 'e_anat_2024/2'),

('ana-trz-111', 'ANA-TRZ',
 'W krążeniu płodowym przewód żylny uchodzi do:',
 '[{"id": "a", "text": "Żyły krezkowej górnej"}, {"id": "b", "text": "Żyły wrotnej"}, {"id": "c", "text": "Żyły głównej górnej"}, {"id": "d", "text": "Żyły głównej dolnej"}, {"id": "e", "text": "Bezpośrednio do prawego przedsionka"}]'::jsonb,
 'd',
 '**Krążenie płodowe — droga utlenowanej krwi**: łożysko → **żyła pępkowa** → wątroba (większość omija miąższ przez **przewód żylny Aranzjusza**) → **żyła główna dolna (VCI)** → prawy przedsionek → przez **otwór owalny** do lewego przedsionka → lewa komora → aorta → ciało. Drobna część przez prawą komorę i **przewód tętniczy Botalla** (łuk aorty). Po urodzeniu: ż. pępkowa → **więzadło obłe wątroby**; **przewód żylny → więzadło żylne** (w bruździe strzałkowej lewej wątroby); przewód tętniczy → więzadło tętnicze; otwór owalny → dół owalny.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-360',
 'Układ krążenia', 'Krążenie płodowe', 'e_anat_2024/2'),

('ana-kon-053', 'ANA-KON',
 'Staw biodrowy jest stawem:',
 '[{"id": "a", "text": "Kulistym wolnym"}, {"id": "b", "text": "Kulistym panewkowym"}, {"id": "c", "text": "Wieloosiowym"}, {"id": "d", "text": "Odpowiedź A i C jest poprawna"}, {"id": "e", "text": "Odpowiedź B i C jest poprawna"}]'::jsonb,
 'e',
 '**Staw biodrowy** to **staw kulisty panewkowy** (sferoidalny zwarty) — głowa kości udowej jest głęboko wpasowana w panewkę otoczoną **obrąbkiem panewkowym**. To czyni go **stabilnym** kosztem zakresu ruchu. Jednocześnie **wieloosiowy** (3 osie: zginanie/prostowanie, odwodzenie/przywodzenie, rotacja). **Kulisty wolny** to staw ramienny — z płytką panewką i dużą ruchomością kosztem stabilności (najczęściej zwichany). Bezpośrednia powtórka z batcha 2 (Q121).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-361',
 'Układ ruchu kończyn', 'Staw biodrowy', 'e_anat_2024/2'),

('ana-kon-054', 'ANA-KON',
 'Ruch nawracania i odwracania przedramienia odbywają się w stawach:',
 '[{"id": "a", "text": "Ramienno-łokciowym, ramienno-promieniowym i promieniowo-łokciowym dalszym"}, {"id": "b", "text": "Ramienno-łokciowym, ramienno-promieniowym i promieniowo-łokciowym bliższym"}, {"id": "c", "text": "Ramienno-łokciowym, promieniowo-łokciowym bliższym i promieniowo-łokciowym dalszym"}, {"id": "d", "text": "Ramienno-łokciowym, ramienno-promieniowym i promieniowo-nadgarstkowym"}, {"id": "e", "text": "Ramienno-promieniowym, promieniowo-łokciowym bliższym i promieniowo-łokciowym dalszym"}]'::jsonb,
 'e',
 '**Pronacja/supinacja** to ruch obracania promienia wokół osi łokciowej — odbywa się **w trzech stawach jednocześnie**: **ramienno-promieniowym** (głowa promienia obraca się w panewce), **promieniowo-łokciowym bliższym** (głowa promienia w wycięciu łokcia) oraz **promieniowo-łokciowym dalszym** (przy nadgarstku). Staw **ramienno-łokciowy** to staw **zawiasowy** — tylko zgięcie/prostowanie, bez obrotów. Mięśnie: pronacja → m. nawrotny obły i czworoboczny; supinacja → m. dwugłowy ramienia i odwracacz. Bezpośrednia powtórka z batcha 2 (Q122) i 3 (ID 230).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-362',
 'Układ ruchu kończyn', 'Staw łokciowy', 'e_anat_2024/2'),

('ana-cza-028', 'ANA-CZA',
 'Szew wieńcowy oddziela:',
 '[{"id": "a", "text": "Kość ciemieniową od kości potylicznej"}, {"id": "b", "text": "Kość czołową od kości potylicznej"}, {"id": "c", "text": "Kość potyliczną od kości skroniowej"}, {"id": "d", "text": "Kość potyliczną od kości klinowej"}, {"id": "e", "text": "Kość czołową od kości ciemieniowej"}]'::jsonb,
 'e',
 '**Szew wieńcowy** (*sutura coronalis*) biegnie poprzecznie przez sklepienie czaszki i oddziela **kość czołową** od **kości ciemieniowych**. Pozostałe główne szwy: **strzałkowy** — między ciemieniowymi (w płaszczyźnie pośrodkowej), **węgłowy** — między ciemieniowymi a potyliczną. Punkty zbiegu: **bregma** (wieńcowy + strzałkowy), **lambda** (strzałkowy + węgłowy) — u noworodka ciemiączka. Klinicznie: przedwczesne zarośnięcie szwu → **kraniosynostozy** (deformacje czaszki). Bezpośrednia powtórka z batcha 2 (Q123), batcha 3 (ID 232).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-363',
 'Układ ruchu głowy i szyi', 'Szwy czaszki', 'e_anat_2024/2'),

('ana-cza-029', 'ANA-CZA',
 'Otwór słuchowy wewnętrzny znajduje się:',
 '[{"id": "a", "text": "W części bębenkowej kości skroniowej"}, {"id": "b", "text": "W części skalistej kości skroniowej"}, {"id": "c", "text": "W części sutkowej kości skroniowej"}, {"id": "d", "text": "W części łuskowej kości skroniowej"}, {"id": "e", "text": "W części podstawnej kości potylicznej"}]'::jsonb,
 'b',
 '**Otwór słuchowy wewnętrzny** (*meatus acusticus internus*) otwiera się na **tylnej powierzchni części skalistej (piramidy) kości skroniowej** — wewnątrz czaszki, w **dole tylnym**. Zawiera nerwy **VII** (twarzowy + pośredni) i **VIII** (przedsionkowo-ślimakowy) oraz **t. błędnikową**. Pozostałe części kości skroniowej: **łuskowa** (boczna ściana czaszki), **bębenkowa** (otacza przewód słuchowy zewnętrzny), **sutkowata** (z wyrostkiem i komórkami sutkowymi — drogi propagacji zapalenia ucha). Bezpośrednia powtórka z batcha 2 (Q124).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-364',
 'Układ ruchu głowy i szyi', 'Kość skroniowa', 'e_anat_2024/2'),

('ana-cza-030', 'ANA-CZA',
 'Podniebienie kostne składa się między innymi z:',
 '[{"id": "a", "text": "Blaszek poziomych wyrostków podniebiennych szczęk"}, {"id": "b", "text": "Blaszek pionowych kości podniebiennej"}, {"id": "c", "text": "Blaszek poziomych kości podniebiennej"}, {"id": "d", "text": "Poprawna odpowiedź A i B"}, {"id": "e", "text": "Poprawna odpowiedź A i C"}]'::jsonb,
 'c',
 '**Podniebienie kostne** tworzą dwie pary kości: z przodu — **wyrostki podniebienne szczęk** (~3/4 powierzchni), z tyłu — **blaszki poziome kości podniebiennej** (~1/4 powierzchni). Łączą się w **szwie podniebiennym pośrodkowym i poprzecznym**. **„Blaszki poziome wyrostków podniebiennych"** to nieprecyzyjne (wyrostek podniebienny szczęki nie ma „blaszek poziomych" jako odrębnej struktury — sam jest płaską blaszką) — opcja A i D fałszywe. **Blaszki pionowe** kości podniebiennej tworzą natomiast **ścianę boczną jamy nosowej** + przyśrodkową dołu skrzydłowo-podniebiennego — nie podniebienie. Bezpośrednia powtórka z batcha 2 (Q125, gdzie sformułowanie było czystsze i klucz dał E).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-365',
 'Układ ruchu głowy i szyi', 'Podniebienie kostne', 'e_anat_2024/2'),

('ana-kon-055', 'ANA-KON',
 'Mięsień dwugłowy uda działa w ten sposób, że:',
 '[{"id": "a", "text": "Obie głowy prostują w stawie biodrowym i kolanowym"}, {"id": "b", "text": "Obie głowy zginają w stawie biodrowym i kolanowym"}, {"id": "c", "text": "Obie głowy zginają w stawie biodrowym i prostują w stawie kolanowym"}, {"id": "d", "text": "Tylko głowa długa prostuje w stawie biodrowym, a obie głowy zginają w stawie kolanowym"}, {"id": "e", "text": "Tylko głowa krótka prostuje w stawie biodrowym, a obie głowy zginają w stawie kolanowym"}]'::jsonb,
 'd',
 '**M. dwugłowy uda** to mięsień **dwustawowy tylko swoją głową długą**. **Głowa długa** zaczyna się na **guzie kulszowym** (jak cała grupa „hamstrings") → przebiega przez staw biodrowy i kolanowy → **PROSTUJE staw biodrowy** i **zgina kolanowy**. **Głowa krótka** zaczyna się dopiero na **kresie chropawej kości udowej** → działa **tylko w stawie kolanowym** (zgina i rotuje na zewnątrz). To jedyny z grupy tylnej uda rotujący podudzie **na zewnątrz** — półścięgnisty i półbłoniasty rotują do wewnątrz. Bezpośrednia powtórka z batcha 2 (Q156) i 3 (ID 249).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-366',
 'Układ ruchu kończyn', 'Mięsień dwugłowy uda', 'e_anat_2024/2'),

('ana-trz-112', 'ANA-TRZ',
 'Moczowód leży:',
 '[{"id": "a", "text": "Na mięśniu lędźwiowym większym i ku tyłowi od naczyń gonadalnych"}, {"id": "b", "text": "Na mięśniu lędźwiowym mniejszym i ku tyłowi od naczyń gonadalnych"}, {"id": "c", "text": "Na mięśniu lędźwiowym większym i ku przodowi od naczyń gonadalnych"}, {"id": "d", "text": "Na mięśniu lędźwiowym mniejszym i ku przodowi od naczyń gonadalnych"}, {"id": "e", "text": "Żadna z odpowiedzi nie jest poprawna"}]'::jsonb,
 'a',
 '**Moczowód brzuszny** biegnie **zaotrzewnowo na powierzchni przedniej m. lędźwiowego większego**. **Naczynia gonadalne** krzyżują go **od przodu** (mnemonik: **„water under the bridge"** — moczowód = woda, naczynia = most). Czyli z perspektywy moczowodu — naczynia są **z przodu**, on **z tyłu od nich**. **M. lędźwiowy mniejszy** jest u części populacji szczątkowy lub nieobecny — nie pełni tu roli orientacyjnej. Klinicznie: w resekcjach okrężnicy lub histerektomii moczowód musi być zidentyfikowany, by uniknąć uszkodzenia. Bezpośrednia powtórka z batcha 2 (Q157).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-367',
 'Układ moczowo-płciowy', 'Moczowód', 'e_anat_2024/2'),

('ana-trz-113', 'ANA-TRZ',
 'Cewka moczowa męska składa się kolejno z następujących części:',
 '[{"id": "a", "text": "Sterczowej, opuszkowej, gąbczastej"}, {"id": "b", "text": "Sterczowej, błoniastej, opuszkowej"}, {"id": "c", "text": "Opuszkowej, sterczowej, gąbczastej"}, {"id": "d", "text": "Sterczowej, błoniastej, gąbczastej"}, {"id": "e", "text": "Gąbczastej, opuszkowej, sterczowej"}]'::jsonb,
 'd',
 '**Cewka męska** ma cztery klasyczne części od pęcherza do ujścia zewnętrznego: **śródścienna** (w ścianie pęcherza), **sterczowa** (przez gruczoł krokowy, ok. 3 cm — najszersza), **błoniasta** (przez przeponę moczowo-płciową, ok. 1–2 cm — najkrótsza, najwęższa, najmniej rozciągliwa), **gąbczasta** (w ciele gąbczastym prącia, ok. 15 cm). **„Opuszkowa"** nie jest osobną częścią — to **początek części gąbczastej** w obrębie opuszki prącia. Klinicznie: część **błoniasta** = najbardziej narażona na uraz przy złamaniu miednicy. Bezpośrednia powtórka z batcha 2 (Q158).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-368',
 'Układ moczowo-płciowy', 'Cewka moczowa męska', 'e_anat_2024/2'),

('ana-trz-114', 'ANA-TRZ',
 'Wzgórek nasienny znajduje się:',
 '[{"id": "a", "text": "W części sterczowej cewki moczowej"}, {"id": "b", "text": "W części błoniastej cewki moczowej"}, {"id": "c", "text": "U podstawy trójkąta pęcherza moczowego"}, {"id": "d", "text": "W dnie pęcherza moczowego"}, {"id": "e", "text": "Nad ujściem wewnętrznym cewki moczowej"}]'::jsonb,
 'a',
 '**Wzgórek nasienny** (*colliculus seminalis*, *verumontanum*) to wyniosłość na **tylnej ścianie części sterczowej cewki moczowej**. Na nim otwierają się: **łagiewka stercza** (pozostałość przewodów Müllera) w środku, a po obu jej stronach — **ujścia przewodów wytryskowych** (z połączenia nasieniowodu i przewodu pęcherzyka nasiennego). Wokół wzgórka uchodzą liczne **przewodziki stercza** (głównie do **zatok bocznych**). Klinicznie: ważny punkt orientacyjny w **cystoskopii** (TURP — przezcewkowa resekcja stercza). Bezpośrednia powtórka z batcha 2 (Q159).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-369',
 'Układ moczowo-płciowy', 'Wzgórek nasienny', 'e_anat_2024/2'),

('ana-trz-115', 'ANA-TRZ',
 'Najkrótszy odcinek moczowodu to:',
 '[{"id": "a", "text": "Miedniczkowy"}, {"id": "b", "text": "Brzuszny"}, {"id": "c", "text": "Miedniczy"}, {"id": "d", "text": "Pęcherzowy"}, {"id": "e", "text": "Śródścienny"}]'::jsonb,
 'e',
 '**Moczowód** ma trzy odcinki anatomiczne (jedyne klasyczne): **brzuszny** (od miedniczki do kresy granicznej, ~12 cm), **miedniczy** (od kresy granicznej do pęcherza, ~13 cm), **śródścienny** (przebicie ściany pęcherza, **tylko ~2 cm — najkrótszy**). Część śródścienna stanowi **wewnątrzpęcherzowy mechanizm antyrefluksowy** (skośny przebieg przez warstwy mięśniówki pęcherza zamyka się przy wypełnieniu). „**Miedniczkowy**" i „**pęcherzowy**" to dystraktory nomenklaturowe — nie są klasycznymi odcinkami. Klinicznie: zwężenia w **trzech fizjologicznych miejscach** + śródścienne uniemożliwia odpływ wsteczny.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-370',
 'Układ moczowo-płciowy', 'Moczowód', 'e_anat_2024/2'),

('ana-kon-056', 'ANA-KON',
 'Część wolna kończyny górnej składa się z:',
 '[{"id": "a", "text": "3 kości"}, {"id": "b", "text": "5 kości"}, {"id": "c", "text": "27 kości"}, {"id": "d", "text": "29 kości"}, {"id": "e", "text": "30 kości"}]'::jsonb,
 'e',
 '**Część wolna kończyny górnej** (czyli kończyna minus obręcz barkowa) liczy **30 kości**:
- **Kość ramienna** (1)
- **Kość promieniowa + łokciowa** (2) → razem **3 kości ramienia + przedramienia**
- **Ręka** = 27 kości (8 nadgarstka + 5 śródręcza + 14 paliczków)
- **Suma**: 1 + 2 + 27 = **30**

**Obręcz barkowa** (łopatka + obojczyk) jest osobno = 2 kości × 2 strony. Ostatecznie cała kończyna górna = 32 kości. Mnemonik: **„30 wolnej, 32 z obręczą"**.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-371',
 'Układ ruchu kończyn', 'Szkielet kończyny górnej', 'e_anat_2024/2'),

('ana-obw-033', 'ANA-OBW',
 'Nerw pośrodkowy na ramieniu biegnie:',
 '[{"id": "a", "text": "W bruździe przyśrodkowej mięśnia dwugłowego"}, {"id": "b", "text": "Wraz z żyłą odłokciową"}, {"id": "c", "text": "Wraz z tętnicą ramienną"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'e',
 '**N. pośrodkowy** na ramieniu biegnie w **bruździe przyśrodkowej m. dwugłowego ramienia** wraz z **tętnicą ramienną** i **żyłami towarzyszącymi t. ramiennej** (głębokimi). **Żyła odłokciowa** (*v. basilica*) to żyła **powierzchowna** (nad powięzią) — biegnie też po stronie przyśrodkowej, ale w innej warstwie. W obrębie 1/3 środkowej ramienia ż. odłokciowa **przebija powięź** i uchodzi do żyły ramiennej. Klinicznie: pęczek **„VAN"** (Vein-Artery-Nerve) leży głęboko, podczas gdy żyła odłokciowa leży powierzchownie — dlatego nakłucia naczyniowe celują w żyłę odłokciową, nie głębokie struktury.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-372',
 'Obwodowy układ nerwowy', 'Nerw pośrodkowy', 'e_anat_2024/2'),

('ana-obw-034', 'ANA-OBW',
 'Nerw zasłonowy:',
 '[{"id": "a", "text": "Jest gałęzią długą splotu krzyżowego"}, {"id": "b", "text": "Jest gałęzią długą splotu lędźwiowego"}, {"id": "c", "text": "Jest gałęzią krótką splotu krzyżowego"}, {"id": "d", "text": "Jest gałęzią krótką splotu lędźwiowego"}, {"id": "e", "text": "Jest gałęzią długą splotu podbrzusznego"}]'::jsonb,
 'b',
 '**N. zasłonowy (L2–L4)** to jedna z dwóch **gałęzi długich splotu lędźwiowego** (druga to **n. udowy**, L2–L4). „Długie" = idą na kończynę dolną. „Krótkie" → unerwiają ścianę brzucha i okolicę pachwiny (n. biodrowo-podbrzuszny, biodrowo-pachwinowy, płciowo-udowy, skórny boczny uda). N. zasłonowy wychodzi z miednicy przez **kanał zasłonowy** i unerwia: **m. przywodziciele** (długi, krótki, wielki — część przyśrodkowa), **m. smukły, m. grzebieniowy** (zmiennie), skórę przyśrodkowej części uda. „Splot podbrzuszny" jest **autonomiczny** (nie somatyczny). Bezpośrednia powtórka z batcha 2 (Q163).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-373',
 'Obwodowy układ nerwowy', 'Nerw zasłonowy', 'e_anat_2024/2'),

('ana-trz-116', 'ANA-TRZ',
 'Dół owalny znajduje się w:',
 '[{"id": "a", "text": "Przegrodzie międzyprzedsionkowej"}, {"id": "b", "text": "Części błoniastej przegrody międzykomorowej"}, {"id": "c", "text": "Części mięśniowej przegrody międzykomorowej"}, {"id": "d", "text": "Komorze prawej"}, {"id": "e", "text": "Komorze lewej"}]'::jsonb,
 'a',
 '**Dół owalny** (*fossa ovalis*) to pozostałość po **otworze owalnym** krążenia płodowego — leży na **prawej stronie przegrody międzyprzedsionkowej**. W życiu płodowym przez ten otwór krew z VCI (po wstrzelnięciu zastawką Eustachiusza) przedostawała się bezpośrednio do **lewego przedsionka** (omijając niezfunkcjonowane jeszcze płuca). Po urodzeniu — ciśnienie w lewym przedsionku wzrasta i **zamyka otwór owalny** (anatomicznie i funkcjonalnie w pierwszych miesiącach życia). Klinicznie: **PFO (patent foramen ovale)** = niezarośnięty otwór owalny w ~25% populacji — ryzyko **udaru paradoksalnego** (zator z układu żylnego dostaje się do tętniczego).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-374',
 'Układ krążenia', 'Krążenie płodowe', 'e_anat_2024/2'),

('ana-trz-117', 'ANA-TRZ',
 'Płat górny płuca prawego zawiera:',
 '[{"id": "a", "text": "2 segmenty"}, {"id": "b", "text": "3 segmenty"}, {"id": "c", "text": "5 segmentów"}, {"id": "d", "text": "6 segmentów"}, {"id": "e", "text": "7 segmentów"}]'::jsonb,
 'b',
 '**Płuco PRAWE — 10 segmentów oskrzelowo-płucnych**:
- **Płat górny**: **3 segmenty** (szczytowy, tylny, przedni)
- **Płat środkowy**: 2 segmenty (boczny, przyśrodkowy)
- **Płat dolny**: 5 segmentów (szczytowy/Fowlera, podstawne: przyśrodkowy, przedni, boczny, tylny)

**Płuco LEWE — 8 (niektórzy autorzy 9 lub 10) segmentów**:
- Płat górny: 4 segmenty (szczytowo-tylny połączony, przedni + 2 językowe)
- Płat dolny: 4 (lub 5) segmentów

Klinicznie: znajomość segmentów = warunek **resekcji segmentalnych** (np. w gruźlicy, ograniczonych rakach). Aspirowane ciało obce u dorosłych częściej trafia do **prawego płata dolnego** (oskrzele prawe szersze i bardziej pionowe).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-375',
 'Układ oddechowy', 'Segmenty płuca', 'e_anat_2024/2'),

('ana-trz-118', 'ANA-TRZ',
 'Dolna granica płuc w czasie wydechu w linii łopatkowej leży na żebrze:',
 '[{"id": "a", "text": "VII"}, {"id": "b", "text": "VIII"}, {"id": "c", "text": "IX"}, {"id": "d", "text": "X"}, {"id": "e", "text": "XI"}]'::jsonb,
 'd',
 '**Granice dolne płuc** (rzut na ścianę klatki w czasie wydechu spokojnego, klasyczna „reguła 6-8-10"):
- **Linia środkowoobojczykowa** — VI żebro
- **Linia pachowa środkowa** — VIII żebro
- **Linia łopatkowa** — **X żebro**
- **Linia przykręgosłupowa** — Th11

**Granice opłucnej** są o 2 żebra niżej (8-10-12). Klinicznie: **zachyłek żebrowo-przeponowy** (~3–4 cm wysoki) = przestrzeń, do której płuco wchodzi tylko przy głębokim wdechu — miejsce wypełnienia płynem w **wysięku opłucnowym** (pozytywny obraz na RTG → linia Damoiseau).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-376',
 'Układ oddechowy', 'Płuca - rzutowanie', 'e_anat_2024/2'),

('ana-trz-119', 'ANA-TRZ',
 'Cewka moczowa męska przechodzi przez:',
 '[{"id": "a", "text": "Ciało gąbczaste"}, {"id": "b", "text": "Prawe ciało jamiste"}, {"id": "c", "text": "Lewe ciało jamiste"}, {"id": "d", "text": "Oba ciała jamiste"}, {"id": "e", "text": "Tkankę podskórną grzbietowej strony prącia"}]'::jsonb,
 'a',
 '**Cewka moczowa w prąciu** (część gąbczasta) przebiega **wewnątrz ciała gąbczastego** (*corpus spongiosum*) — pojedynczego, niesparzonego ciała leżącego w **bruździe między dwoma ciałami jamistymi** (parzystymi, grzbietowymi). Ciało gąbczaste kończy się rozszerzeniem żołędzi prącia (*glans penis*). Podczas wzwodu ciało gąbczaste **napełnia się krwią słabiej** niż ciała jamiste — żeby zachować drożność cewki dla ejakulatu. **Ciała jamiste** nie zawierają cewki. Powtórka z batcha 3 (ID 265).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-377',
 'Układ moczowo-płciowy', 'Prącie', 'e_anat_2024/2'),

('ana-trz-120', 'ANA-TRZ',
 'Więzadło właściwe jajnika leży pomiędzy blaszkami:',
 '[{"id": "a", "text": "Otrzewnej"}, {"id": "b", "text": "Więzadła szerokiego macicy"}, {"id": "c", "text": "Więzadła obłego macicy"}, {"id": "d", "text": "Krezki jajnika"}, {"id": "e", "text": "Krezki jajowodu"}]'::jsonb,
 'b',
 '**Więzadło właściwe jajnika** (*lig. ovarii proprium*) łączy **dolny biegun jajnika z rogiem macicy** — leży **między dwiema blaszkami otrzewnej tworzącymi więzadło szerokie macicy**. Z więzadła szerokiego macicy wyodrębniamy: **mesometrium** (główna część, otacza macicę), **mesovarium** (krezka jajnika, otacza więzadło właściwe jajnika), **mesosalpinx** (krezka jajowodu). **Więzadło obłe macicy** (*lig. teres uteri*) jest osobne — biegnie od rogu macicy do kanału pachwinowego i warg sromowych. To **embriologiczny odpowiednik** więzadła właściwego jajnika + gubernaculum (analog do *gubernaculum testis*).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-378',
 'Układ moczowo-płciowy', 'Macica', 'e_anat_2024/2'),

('ana-trz-121', 'ANA-TRZ',
 'Głowa trzustki leży:',
 '[{"id": "a", "text": "Po stronie lewej kręgu L1"}, {"id": "b", "text": "Po stronie prawej kręgu L1"}, {"id": "c", "text": "Po stronie lewej kręgów L1, L2"}, {"id": "d", "text": "Po stronie prawej kręgów L1, L2"}, {"id": "e", "text": "Po stronie prawej kręgów L2, L3"}]'::jsonb,
 'd',
 '**Trzustka** leży poprzecznie na poziomie **L1–L2**. Podział:
- **Głowa** (z wyrostkiem haczykowatym) — **po stronie prawej, na poziomie L1–L2**, obejmowana literą „C" dwunastnicy
- **Trzon** — przecina linię pośrodkową na **L1**
- **Ogon** — sięga **do lewej**, kończy się we wnęce śledziony (jedyna część wewnątrzotrzewnowa, w więzadle śledzionowo-nerkowym)

**Topograficzne sąsiedztwo głowy**: dwunastnica (z przodu/wokół), VCI (z tyłu), aorta brzuszna (przyśrodkowo), naczynia krezkowe górne (przyśrodkowo, w **wcięciu trzustki**). Klinicznie: nowotwór głowy trzustki → ucisk choledochu → **żółtaczka mechaniczna** (objaw Courvoisiera).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-379',
 'Układ pokarmowy', 'Trzustka', 'e_anat_2024/2'),

('ana-nac-020', 'ANA-NAC',
 'Jamę nosową zaopatrują gałęzie tętnic:',
 '[{"id": "a", "text": "Ocznej i twarzowej"}, {"id": "b", "text": "Ocznej i szczękowej"}, {"id": "c", "text": "Twarzowej i szczękowej"}, {"id": "d", "text": "Ocznej i językowej"}, {"id": "e", "text": "Twarzowej i językowej"}]'::jsonb,
 'b',
 '**Jamę nosową unaczyniają dwa systemy**:
- **T. oczna** (z **t. szyjnej wewnętrznej**) → przez nn. sitowe przedni i tylny → górna część jamy nosowej
- **T. szczękowa** (z **t. szyjnej zewnętrznej**) → przez **t. klinowo-podniebienną** (główne źródło!), **tt. podniebienne** → tylna i dolna część jamy nosowej

Tworzą one **bogate połączenia** w **splocie Kiesselbacha** w przedniej części przegrody (na powierzchni **plamki Little''a**) — to **najczęstsze miejsce krwawień z nosa (epistaxis)**. Klinicznie: krwawienie z plamki Little''a tamuje się uciskiem skrzydeł nosa; krwawienia tylne (z t. klinowo-podniebiennej) wymagają tamponady.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-380',
 'Topografia głowy i szyi', 'Tętnice jamy nosowej', 'e_anat_2024/2'),

('ana-trz-122', 'ANA-TRZ',
 'Oskrzele prawe:',
 '[{"id": "a", "text": "Przebiega bardziej stromo"}, {"id": "b", "text": "Jest krótsze"}, {"id": "c", "text": "Ma większą średnicę"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A, B i C"}]'::jsonb,
 'e',
 '**Oskrzele główne prawe** w porównaniu do lewego:
- **Krótsze** (~2,5 cm vs 5 cm) — szybciej rozdwaja się na płatowe
- **Szersze** (~ø 1,5 cm vs 1,2 cm) — bo prawe płuco jest większe (3 płaty vs 2)
- **Bardziej pionowe** (kąt ~25° vs 45° od pionu) — wynik położenia serca po stronie lewej

**Klinicznie krytyczne**: **aspirowane ciała obce u dorosłych częściej trafiają do prawego oskrzela** (głównie do prawego dolnego płata) — z powodu tej asymetrii. U dzieci (do 3 r.ż.) oskrzela są jeszcze symetryczne. Również **intubacja zbyt głęboka** → tubka idzie do prawego oskrzela → wentylacja tylko prawego płuca.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-381',
 'Układ oddechowy', 'Oskrzela główne', 'e_anat_2024/2'),

('ana-trz-123', 'ANA-TRZ',
 'Nerka jest całkowicie objęta przez:',
 '[{"id": "a", "text": "Torebkę włóknistą"}, {"id": "b", "text": "Torebkę tłuszczową"}, {"id": "c", "text": "Powięź nerkową"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A, B i C"}]'::jsonb,
 'd',
 '**Otoczki nerki** od miąższu na zewnątrz:
1. **Torebka włóknista** — **całkowicie** otacza nerkę (przylega bezpośrednio do miąższu)
2. **Torebka tłuszczowa** — **całkowicie** otacza nerkę (otacza torebkę włóknistą)
3. **Powięź nerkowa Geroty** — łączy się **bocznie** (blaszka przednia + tylna), ale **NIE jest zamknięta**: jest otwarta **przyśrodkowo** (przepuszczając naczynia i moczowód) i **ku dołowi** (dlatego nerka może opadać — *ren mobilis*; sprzyja temu też utrata tłuszczu)

Stąd „całkowicie objęta" są tylko **torebka włóknista + tłuszczowa** (D). Powięź — nie. Klinicznie: tłuszcz okołonerkowy + powięź = przestrzeń Geroty, granica propagacji ropnia.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-382',
 'Układ moczowo-płciowy', 'Nerka', 'e_anat_2024/2'),

('ana-trz-124', 'ANA-TRZ',
 'W osłonkach jądra i powrózka nasiennego powięź nasienna wewnętrzna w ścianie brzucha odpowiada:',
 '[{"id": "a", "text": "Powięzi podskórnej"}, {"id": "b", "text": "Rozcięgnu mięśnia skośnego zewnętrznego brzucha"}, {"id": "c", "text": "Rozcięgnu mięśnia skośnego wewnętrznego brzucha"}, {"id": "d", "text": "Powięzi poprzecznej"}, {"id": "e", "text": "Otrzewnej"}]'::jsonb,
 'd',
 '**Powłoki jądra/powrózka nasiennego** — embriologiczne pochodzenie z powłok brzucha (od zewnątrz do wewnątrz):
1. Skóra moszny → tkanka podskórna
2. **Mięsień szkielik** ← powięź podskórna (Scarpy)
3. **Powięź nasienna zewnętrzna** ← rozcięgno m. skośnego zewn. (lub powięź podskórna — różnice w nomenklaturze)
4. **M. dźwigacz jądra + powięź dźwigacza** ← m. skośny wewn. brzucha
5. **Powięź nasienna wewnętrzna** ← **powięź poprzeczna brzucha** (transversalis)
6. **Osłonka pochwowa jądra** ← otrzewna (wyrostek pochwowy)

**Powięź NASIENNA WEWNĘTRZNA** to klasycznie pochodna **powięzi poprzecznej**. Opcja D bez wątpliwości. UWAGA: tu pytanie dotyczy „wewnętrznej" — wcześniejsze pytania w batchach o **zewnętrzną** miały spór B vs E (rozcięgno vs powięź podskórna).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-383',
 'Układ moczowo-płciowy', 'Powrózek nasienny', 'e_anat_2024/2'),

('ana-kon-057', 'ANA-KON',
 'Do więzadeł wewnątrzstawowych w stawie kolanowym zaliczamy:',
 '[{"id": "a", "text": "Więzadła krzyżowe"}, {"id": "b", "text": "Więzadła poboczne"}, {"id": "c", "text": "Więzadło skośne i łukowate"}, {"id": "d", "text": "Prawidłowe A i B"}, {"id": "e", "text": "Prawidłowe A i C"}]'::jsonb,
 'a',
 '**Staw kolanowy** ma więzadła **wewnątrzstawowe** i **zewnątrzstawowe**:
- **Wewnątrzstawowe**: **więzadła krzyżowe** (przednie ACL, tylne PCL — leżą wewnątrz torebki ale **poza błoną maziową**, tzw. „intracapsular ale extra-synovial"), **więzadła obrąbkowo-udowe** (Wrisberga i Humphreya, łączące łąkotkę boczną z udową), **więzadło poprzeczne kolana**
- **Zewnątrzstawowe**: **więzadła poboczne** (przyśrodkowe MCL + boczne LCL), **więzadło rzepki**, **więzadło skośne podkolanowe** (zaczyn z m. półbłoniastego), **więzadło łukowate podkolanowe**

Klinicznie: zerwanie **ACL** (najczęstsze, typowe w sporcie — „pivot shift") wymaga rekonstrukcji artroskopowej.',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-384',
 'Układ ruchu kończyn', 'Staw kolanowy', 'e_anat_2024/2'),

('ana-kon-058', 'ANA-KON',
 'Przez kanał nadgarstka przechodzi:',
 '[{"id": "a", "text": "Tętnica promieniowa"}, {"id": "b", "text": "Tętnica łokciowa"}, {"id": "c", "text": "Tętnice dłoniowe palców wspólne"}, {"id": "d", "text": "Tętnice dłoniowe palców właściwe"}, {"id": "e", "text": "Żadna z odpowiedzi nie jest prawidłowa"}]'::jsonb,
 'e',
 '**Kanał nadgarstka** zawiera **9 ścięgien zginaczy + nerw pośrodkowy** — **żadnej z wymienionych tętnic**. **T. promieniowa** biegnie **lateralnie obok kanału**, oddając gałęzie powierzchowne; **t. łokciowa** wraz z n. łokciowym przechodzi przez **kanał Guyona** (osobny, przyśrodkowo od kanału nadgarstka). **Tt. dłoniowe palców wspólne i właściwe** odchodzą od **łuków dłoniowych** (już za kanałem nadgarstka, w obrębie dłoni). Stąd jedyna poprawna odpowiedź to **E (żadna z powyższych)**. Klinicznie: w **zespole cieśni nadgarstka** ucisk dotyczy **n. pośrodkowego** (czuciowe palce I–III + połowa IV, ruchowo kłąb kciuka).',
 'Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)', 'ANAT-e2024-2-385',
 'Topografia kończyn', 'Kanał nadgarstka', 'e_anat_2024/2')
;

-- C) Synchronizacja question_count
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN ('ANA-CZA','ANA-MIE','ANA-NAC','ANA-NER','ANA-JAM',
                        'ANA-OUN','ANA-OBW','ANA-KON','ANA-TUL','ANA-TRZ')
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;

-- ============================================================
-- DODANE W TYM BATCHU PER TOPIC
-- ============================================================
--   ANA-CZA: + 6 (po batchu 4:  30)
--   ANA-JAM: + 1 (po batchu 4:   3)
--   ANA-KON: +13 (po batchu 4:  58)
--   ANA-MIE: + 1 (po batchu 4:  10)
--   ANA-NAC: + 4 (po batchu 4:  20)
--   ANA-NER: + 7 (po batchu 4:  27)
--   ANA-OBW: + 8 (po batchu 4:  34)
--   ANA-OUN: +10 (po batchu 4:  48)
--   ANA-TRZ: +40 (po batchu 4: 124)
--   ANA-TUL: + 7 (po batchu 4:  31)
--   RAZEM:  +97 (laczne po 4 batchach: 385)
