-- ============================================================
-- BATCH: e_mju_zal_2023  ·  stoma-mikrobio-ju
-- Topic:  MJU-ZAL (Zaliczenie całościowe) — JEDEN WOREK
-- Author: <bot>                Date: 2026-05-22
-- Źródło: Egzamin MJU 2023 (pytania 1–50)
--
-- UWAGI WALIDATORSKIE (do przeglądu Kasi/Laury):
--   * mju-zal-038: treść pytania zrekonstruowana z kontekstu odpowiedzi
--                  (oryginał miał pustą treść). Pytanie dotyczy szczepionki
--                  Jennera przeciw ospie prawdziwej.
--   * mju-zal-045: opcja E dorobiona (oryginał miał pustą opcję E).
--                  Dystraktor zgodny z regułami: jedna kategoria semantyczna,
--                  częściowa prawda, ±15% długości.
--   * mju-zal-035: w źródle tabela ma "grupa O" przy S. mitis — klasyfikacja
--                  Lancefield typowo nie obejmuje paciorkowców zieleniących;
--                  zostawione jak w źródle, omówione w wyjaśnieniu.
-- ============================================================

-- Sprawdzenie ostatniego ID (powinno zwrócić brak wyników — nowy worek):
-- SELECT id FROM public.questions
--  WHERE topic_id = 'MJU-ZAL'
--  ORDER BY id DESC
--  LIMIT 1;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   batch_label)
VALUES

-- ── Q1: Etapy monitorowania sterylizacji ───────────────────────────────
('mju-zal-001', 'MJU-ZAL',
 'Przyporządkuj do każdego z niżej wymienionych etapów monitorowania procesu sterylizacji (1-5) testy kontrolne (a-e): 1) kontrola ekspozycji; 2) kontrola biologiczna; 3) kontrola pakietu; 4) kontrola techniczna sterylizatora; 5) kontrola czystości pakietowanych narzędzi. Dostępne testy: a) wydruki rejestratora cyklu; b) taśmy wskaźnikowe; c) wskaźniki chemiczne; d) testy oznaczające pozostałości białek; e) wskaźniki z organizmem wzorcowym. Prawidłowe zestawienie to:',
 '[
   {"id":"a","text":"1-e, 2-d, 3-c, 4-b, 5-a"},
   {"id":"b","text":"1-e, 2-d, 3-c, 4-a, 5-b"},
   {"id":"c","text":"1-a, 2-e, 3-d, 4-b, 5-c"},
   {"id":"d","text":"1-b, 2-e, 3-c, 4-a, 5-d"},
   {"id":"e","text":"1-c, 2-a, 3-e, 4-b, 5-d"}
 ]'::jsonb,
 'd',
 '**Pełna mapa kontroli sterylizacji:** **1→b** *Kontrola ekspozycji* — **taśmy wskaźnikowe** (typ 1 wg EN ISO 11140) na zewnątrz pakietu, zmieniają kolor po nagrzaniu → potwierdzają tylko, że pakiet „był w autoklawie". **2→e** *Kontrola biologiczna* — **wskaźniki z organizmem wzorcowym** (przetrwalniki *Geobacillus stearothermophilus* dla pary, *Bacillus atrophaeus* dla EO/ciepła suchego); jedyna metoda potwierdzająca **biobójczość**. **3→c** *Kontrola pakietu* — **wskaźniki chemiczne** wewnątrz pakietu (typ 3-6), oceniają warunki w środku ładunku. **4→a** *Kontrola techniczna sterylizatora* — **wydruki rejestratora cyklu** (T, p, czas) → parametry fizyczne. **5→d** *Czystość narzędzi przed pakowaniem* — **testy białkowe** (ninhydrynowy, OPA) wykrywają pozostałości biologiczne po myciu. Klucz mnemoniczny: ekspozycja = z zewnątrz, biologia = przetrwalnik, pakiet = wewnątrz, technika = wydruk, czystość = białko.',
 'e_mju_zal_2023'),

-- ── Q2: Wskaźnik biologiczny — błędne stwierdzenie ─────────────────────
('mju-zal-002', 'MJU-ZAL',
 'Które z poniższych określeń niewłaściwie charakteryzuje wskaźnik biologiczny do kontroli wsadu?',
 '[
   {"id":"a","text":"wskaźnik biologiczny to nośnik zaszczepiony przetrwalnikami szczepu wzorcowego"},
   {"id":"b","text":"wskaźnik biologiczny to nośnik zaszczepiony komórkami szczepu wzorcowego"},
   {"id":"c","text":"szczepem wzorcowym we wskaźniku biologicznym może być Bacillus stearothermophilus"},
   {"id":"d","text":"szczepem wzorcowym we wskaźniku biologicznym może być Bacillus atrophaeus/subtilis"},
   {"id":"e","text":"szczep wzorcowy wskaźnika odznacza się wysoką opornością na określony proces sterylizacyjny"}
 ]'::jsonb,
 'b',
 '**Wskaźnik biologiczny** to nośnik zaszczepiony **przetrwalnikami** (sporami) — formami spoczynkowymi o **najwyższej oporności** na czynniki fizyczne i chemiczne. To właśnie oporność spor jest miarą skuteczności cyklu: jeśli zginą przetrwalniki, zginą wszystkie inne drobnoustroje. *Komórki wegetatywne* (B) są łatwo zabijane już w warunkach łagodnych — nie nadają się jako test sterylizacji. Pozostałe odpowiedzi są prawdziwe: **Geobacillus stearothermophilus** (C) — para wodna 134°C, **Bacillus atrophaeus** (D, dawniej *B. subtilis var. niger*) — tlenek etylenu, formaldehyd, ciepło suche, plazma.',
 'e_mju_zal_2023'),

-- ── Q3: Temperatury ekspozycji metod sterylizacji ──────────────────────
('mju-zal-003', 'MJU-ZAL',
 'Przyporządkuj do każdej z niżej wymienionych metod sterylizacji (1-5) odpowiednią temperaturę fazy ekspozycji cyklu sterylizacji (a-e): 1) sterylizacja nasyconą parą wodną; 2) sterylizacja parowo-formaldehydowa; 3) sterylizacja tlenkiem etylenu; 4) sterylizacja plazmowa; 5) sterylizacja ciepłem suchym. Temperatury: a) 40-55°C; b) 121°C lub 134°C; c) 37°C lub 55°C; d) 180°C; e) 50-65°C. Prawidłowe zestawienie to:',
 '[
   {"id":"a","text":"1-a, 2-b, 3-c, 4-e, 5-d"},
   {"id":"b","text":"1-b, 2-a, 3-c, 4-d, 5-e"},
   {"id":"c","text":"1-e, 2-d, 3-b, 4-c, 5-a"},
   {"id":"d","text":"1-b, 2-e, 3-c, 4-a, 5-d"},
   {"id":"e","text":"1-c, 2-b, 3-e, 4-d, 5-a"}
 ]'::jsonb,
 'd',
 '**Temperatury ekspozycji wg metody:** **1→b** *Para wodna* — **121°C** (cykl 15-30 min) lub **134°C** (cykl 3-7 min) — klasyczne autoklawowanie. **2→e** *Parowo-formaldehydowa* — **50-65°C**, niskotemperaturowa para z dodatkiem formaldehydu (alternatywa dla EO przy materiałach termolabilnych). **3→c** *Tlenek etylenu* — **37°C lub 55°C** (cykl zimny vs ciepły), najniższe temperatury — dla najwrażliwszych materiałów (elektronika, polimery). **4→a** *Plazma (H2O2)* — **40-55°C**, krótki cykl, brak pozostałości toksycznych. **5→d** *Ciepło suche* — **180°C** (lub 160°C/2h, 170°C/1h), do szkła, metalu, olejów. Reguła kciuka: im delikatniejszy materiał, tym niższa T → EO/plazma; szkło/metal → 180°C suche.',
 'e_mju_zal_2023'),

-- ── Q4: Definicja dekontaminacji ───────────────────────────────────────
('mju-zal-004', 'MJU-ZAL',
 'Wybierz właściwą definicję pojęcia dekontaminacja:',
 '[
   {"id":"a","text":"dekontaminacja to proces niszczenia biologicznych czynników chorobotwórczych poprzez sterylizację"},
   {"id":"b","text":"dekontaminacja to proces niszczenia biologicznych czynników chorobotwórczych poprzez czynności sprzątania, mycia, dezynfekcji"},
   {"id":"c","text":"dekontaminacja to proces usuwania drobnoustrojów z mytych i dezynfekowanych powierzchni w zakresie bakterii i grzybów"},
   {"id":"d","text":"dekontaminacja to stosowanie myjąco-dezynfekujących środków na powierzchnię skóry i błon śluzowych w celu zniszczenia drobnoustrojów lub zahamowania ich wzrostu"},
   {"id":"e","text":"dekontaminacja to proces niszczenia biologicznych czynników chorobotwórczych poprzez mycie, dezynfekcję i sterylizację"}
 ]'::jsonb,
 'e',
 '**Dekontaminacja** to pojęcie *parasol* — obejmuje **wszystkie trzy poziomy** redukcji bioobciążenia: **mycie → dezynfekcja → sterylizacja**. Kolejność hierarchiczna: mycie usuwa bioładunek mechanicznie, dezynfekcja zabija formy wegetatywne, sterylizacja niszczy wszystko łącznie z przetrwalnikami. *Sterylizacja sama* (A) to tylko najwyższy poziom — za wąska definicja. *Mycie + dezynfekcja bez sterylizacji* (B) — za wąska, brak ostatniego ogniwa. *Antyseptyka skóry i błon* (D) to osobne pojęcie odnoszące się do *tkanek żywych*, nie sprzętu. Klucz: **dekontaminacja = pełna procedura redukcji bioładunku w obróbce sprzętu**.',
 'e_mju_zal_2023'),

-- ── Q5: Pakiet okolicznościowy — nieprawidłowe stwierdzenie ────────────
('mju-zal-005', 'MJU-ZAL',
 'Które twierdzenie dotyczące tzw. pakietu okolicznościowego jest nieprawidłowe?',
 '[
   {"id":"a","text":"zawartość pakietu jest przeznaczona do zużycia tylko przez jednego pacjenta"},
   {"id":"b","text":"zawartość pakietu jest przeznaczona do jednej operacji, zabiegu, badania, w jednym czasie na raz"},
   {"id":"c","text":"pakiet może zawierać jedno lub kilka narzędzi, jak i duże zestawy operacyjne, zabiegowe, diagnostyczne, pielęgnacyjne"},
   {"id":"d","text":"niezużyte z pakietu wyroby należy zawsze traktować jako skażone i przekazywać do ponownej sterylizacji"},
   {"id":"e","text":"w przypadku utraty daty przydatności pakietu z powodu jego przeterminowania, bezzwłocznie należy taki pakiet wykorzystać do zabiegu"}
 ]'::jsonb,
 'e',
 '**Pakiet okolicznościowy** = zestaw narzędzi sterylnych dedykowany **jednemu pacjentowi, jednej procedurze, w jednym czasie** — to fundament zasady „jeden pakiet = jeden pacjent". Pakiet **przeterminowany** (E) traci status sterylności wraz z upływem daty ważności (zwykle 6 miesięcy dla podwójnej folii) — **musi zostać przepakowany i ponownie wysterylizowany**, nigdy nie używany do zabiegu. *Niezużyte narzędzia* (D) z otwartego pakietu są skażone mikrobiotą powietrza/personelu, więc też wracają do reprocesowania. Pozostałe stwierdzenia (A, B, C) to standardowe zasady CSSD.',
 'e_mju_zal_2023'),

-- ── Q6: Potencjał próchnicotwórczy węglowodanów ────────────────────────
('mju-zal-006', 'MJU-ZAL',
 'Który z poniżej wymienionych węglowodanów ma największy potencjał próchnicotwórczy?',
 '[
   {"id":"a","text":"glukoza"},
   {"id":"b","text":"sacharoza"},
   {"id":"c","text":"skrobia"},
   {"id":"d","text":"fruktoza"},
   {"id":"e","text":"maltoza"}
 ]'::jsonb,
 'b',
 '**Sacharoza** to *„arch-villain"* próchnicy z **trzech** niezależnych powodów: **(1)** jest **fermentowalna** → kwasy organiczne → spadek pH; **(2)** jest **jedynym** substratem dla **glukozylotransferaz (GTF)** *Streptococcus mutans* produkujących **nierozpuszczalne glukany** (mutany) → matryca biofilmu; **(3)** dostarcza fruktozę dla **fruktozylotransferazy (FTF)** → lewan. *Glukoza i fruktoza* (A, D) są fermentowalne (spadek pH), ale **nie indukują GTF/FTF** → brak matrycy biofilmu. *Skrobia* (C) wymaga α-amylazy ślinowej, więc kariogenność niska. *Maltoza* (E) — fermentowalna, ale brak indukcji GTF. Stąd zasada: nie chodzi tylko o cukier, chodzi o **sacharozę**.',
 'e_mju_zal_2023'),

-- ── Q7: Próchnica cementu korzeniowego — populacja ─────────────────────
('mju-zal-007', 'MJU-ZAL',
 'Próchnica cementu korzeniowego występuje najczęściej:',
 '[
   {"id":"a","text":"u niemowląt"},
   {"id":"b","text":"u dzieci do 2 r. ż."},
   {"id":"c","text":"u osób po 20 r. ż."},
   {"id":"d","text":"u osób po 60 r. ż."},
   {"id":"e","text":"występowanie próchnicy cementu nie jest związane z wiekiem"}
 ]'::jsonb,
 'd',
 '**Próchnica korzenia** (*root caries*) wymaga **odsłonięcia cementu** w jamie ustnej — co następuje przy **recesji dziąseł** związanej z **wiekiem, periodontopatią, zmianami inwolucyjnymi**. Stąd typowa populacja: **seniorzy ≥60 r.ż.** Czynniki ryzyka: kserostomia polekowa (leki kardiologiczne, antydepresanty), trudniejsza higiena, dieta miękka węglowodanowa. *Pacjenci po 20 r.ż.* (C) zwykle mają jeszcze pełne pokrycie cementu dziąsłem. *Niemowlęta i małe dzieci* (A, B) mają zęby mleczne — brak ekspozycji cementu. Cement jest mniej zmineralizowany niż szkliwo → krytyczne pH atakujące **6,2-6,7** (wyższe niż dla szkliwa 5,5).',
 'e_mju_zal_2023'),

-- ── Q8: Substytut objętościowy cukru ──────────────────────────────────
('mju-zal-008', 'MJU-ZAL',
 'Substytutem objętościowym cukru jest:',
 '[
   {"id":"a","text":"sacharyna"},
   {"id":"b","text":"cyklamat"},
   {"id":"c","text":"aspartam"},
   {"id":"d","text":"sorbitol"},
   {"id":"e","text":"wszystkie powyższe odpowiedzi są prawidłowe"}
 ]'::jsonb,
 'd',
 'Substytuty cukru dzielimy na **dwie kategorie:** **(1)** *intensywne słodziki* (high-intensity) — słodzą setki/tysiące razy mocniej niż sacharoza, używane w **śladowych ilościach**: **sacharyna** (A, 300×), **cyklamat** (B, 30×), **aspartam** (C, 200×). **(2)** *substytuty objętościowe* (bulk sweeteners) — słodycz **zbliżona** do sacharozy, używane w **takich samych ilościach** (gram za gram): **sorbitol** (D), ksylitol, mannitol, maltitol. To **alkohole cukrowe (poliole)** — niefermentowalne przez *S. mutans*, niskokaloryczne, **niekariogenne** (ksylitol nawet anty-kariogenny). Klucz: „objętościowy" = wypełnia objętość jak cukier → poliole.',
 'e_mju_zal_2023'),

-- ── Q9: Osoby podatne na próchnicę ostrą ───────────────────────────────
('mju-zal-009', 'MJU-ZAL',
 'Do osób podatnych na próchnicę ostrą należą:',
 '[
   {"id":"a","text":"pacjenci z zespołem Sjogrena"},
   {"id":"b","text":"osoby poddane radioterapii nowotworu głowy lub szyi"},
   {"id":"c","text":"niemowlęta długo karmione butelką"},
   {"id":"d","text":"osoby z kserostomią"},
   {"id":"e","text":"wszystkie powyższe odpowiedzi są prawidłowe"}
 ]'::jsonb,
 'e',
 '**Próchnica ostra (rampant caries)** = szybko postępujące, wielopowierzchniowe ubytki, klinicznie miękkie i jasne. Wspólny mianownik wszystkich wymienionych grup: **redukcja funkcji ochronnej śliny** lub **stały kontakt z cukrem**. *Zespół Sjögrena* (A) — autoimmunologiczne zniszczenie ślinianek → kserostomia. *Radioterapia głowy/szyi* (B) — uszkodzenie popromienne ślinianek → kserostomia popromienna (jedna z najcięższych postaci). *Karmienie butelką* (C, *baby bottle caries*) — stały kontakt mleka/soków z zębami przedniogórnymi, zwłaszcza nocą gdy ślina nie płynie. *Kserostomia* (D) — pojęcie nadrzędne dla A, B oraz innych przyczyn (polekowa, anorexia). Wszystkie 4 grupy = ten sam mechanizm → **E**.',
 'e_mju_zal_2023'),

-- ── Q10: Główne czynniki ryzyka próchnicy ──────────────────────────────
('mju-zal-010', 'MJU-ZAL',
 'Wskaż zestawienie mikroorganizmów będących głównymi czynnikami ryzyka rozwoju próchnicy:',
 '[
   {"id":"a","text":"Candida albicans, Streptococcus mutans"},
   {"id":"b","text":"Streptococcus mutans, Staphylococcus aureus"},
   {"id":"c","text":"Lactobacillus acidophilus, Streptococcus mutans"},
   {"id":"d","text":"Aggregatibacter actinomycetemcomitans, Treponema denticola"},
   {"id":"e","text":"Lactobacillus acidophilus, Staphylococcus aureus"}
 ]'::jsonb,
 'c',
 'Klasyczny duet patogenów próchnicy: ***Streptococcus mutans*** (inicjator) + ***Lactobacillus acidophilus*** (progresja). **S. mutans** zapoczątkowuje proces — kwasolubny, sacharozozależny, produkuje glukany budujące biofilm, daje pierwszy spadek pH. Gdy ubytek się pogłębia (zębina), warunki stają się jeszcze bardziej kwaśne i tlenowo-ograniczone → **Lactobacillus** dominuje na późnych etapach jako *„kontynuator"* destrukcji. *Aggregatibacter + Treponema* (D) to duet **periodontopatogenny** (zapalenie przyzębia, *nie* próchnica). *Staphylococcus aureus* (B, E) — nie jest patogenem próchnicy. *Candida albicans* (A) — w dyskusji jako modulator, ale klasyczna para to S. mutans + Lactobacillus.',
 'e_mju_zal_2023'),
