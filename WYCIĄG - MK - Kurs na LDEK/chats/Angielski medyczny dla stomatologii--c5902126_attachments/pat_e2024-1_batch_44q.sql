-- ============================================================
-- BATCH: e2024-1  ·  stoma-patologia  (DRUGI batch patomorfologii)
-- Patomorfologia rok 2 stomatologia — 44 pytania, 7 tematów
-- Author: Claude            Date: 2026-06-11
-- Źródło: PATOMORSTO-e2024-1.txt (egzamin Darka, ID globalne 46-89)
-- source_code = oryginalny NR_LOKALNY (1-44) tego batcha
-- NUMERACJA ID kontynuuje po e2025-1 (pat-kra od 009, pat-wst od 005, itd.) - brak kolizji.
-- Walidacja: 44 pyt, numeracja źródła ciągła 1-44, klucz A-E=10/9/8/9/8, 5 opcji/pyt, brak duplikatów.
-- Stemy z wyliczanką: BRAK w tym batchu (reguła łamania linii nieaktywna).
-- NR15, NR42: oryginał Darka miał flagi merytoryczne - rozbieżności z kluczem uczelnianym rozwiązane bezpośrednio w wyjaśnieniach (czysty tekst, bez meta-uwag).
-- ============================================================

-- 1) TOPIKI (istnieją z e2025-1; ON CONFLICT tylko odświeża metadane, NIE rusza pytań)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-KRA', 'stoma-patologia', 'Zaburzenia w krążeniu', 1, 0),
  ('PAT-WST', 'stoma-patologia', 'Zmiany wsteczne', 2, 0),
  ('PAT-POST', 'stoma-patologia', 'Zmiany postępowe', 3, 0),
  ('PAT-PRZED', 'stoma-patologia', 'Zmiany i stany przednowotworowe', 4, 0),
  ('PAT-NABL', 'stoma-patologia', 'Nowotwory nabłonkowe', 5, 0),
  ('PAT-NIEN', 'stoma-patologia', 'Nowotwory nienabłonkowe', 6, 0),
  ('PAT-ZAP', 'stoma-patologia', 'Zapalenia', 7, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

-- 2) PYTANIA
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES
('pat-przed-007', 'PAT-PRZED',
 'Które typy wirusa HPV są związane z rakiem płaskonabłonkowym jamy ustnej?',
 '[
     {"id":"a","text":"16 oraz 18"},
     {"id":"b","text":"6 oraz 11"},
     {"id":"c","text":"1 oraz 2"},
     {"id":"d","text":"40 oraz 42"},
     {"id":"e","text":"70 oraz 72"}
   ]'::jsonb,
 'a',
 'HPV **16 i 18** to typy **wysokoonkogenne** – wskazane jako czynnik raka szyjki macicy i innych raków płaskonabłonkowych; ta sama grupa wirusów odpowiada za nowotwory płaskonabłonkowe **jamy ustnej i gardła**. Typy **6 i 11** są **niskoonkogenne** – wywołują zmiany łagodne: **brodawczaki** i **kłykciny kończyste**, nie raki. Typy 1 i 2 dają zwykłe brodawki skóry. Kluczowy jest podział HPV na typy o wysokim i niskim potencjale onkogennym.',
 NULL, NULL, 'e2024-1', '1'),
('pat-kra-009', 'PAT-KRA',
 'Następstwem zakrzepicy wstecznie (dosercowo) od zakrzepu w żyle jest:',
 '[
     {"id":"a","text":"Przekrwienie czynne"},
     {"id":"b","text":"Przekrwienie bierne"},
     {"id":"c","text":"Zawał blady"},
     {"id":"d","text":"Niedokrwienie"},
     {"id":"e","text":"Rychłozrost"}
   ]'::jsonb,
 'b',
 '**Wstecznie do zakrzepu** rozwija się **przekrwienie bierne** (żylne) – wskutek zwężenia lub zamknięcia światła żyły odprowadzającej krew z danej okolicy dochodzi do zastoju (venostasis). **Do przodu** od zakrzepu, w obszarze zaopatrywanym przez zatkaną tętnicę, powstaje **niedokrwienie**, a przy braku krążenia obocznego – **zawał**. **Przekrwienie czynne** (tętnicze) wynika ze zwiększonego napływu krwi i nie jest skutkiem zakrzepicy żylnej.',
 NULL, NULL, 'e2024-1', '2'),
('pat-zap-006', 'PAT-ZAP',
 'Plastron to:',
 '[
     {"id":"a","text":"Naciek okołowyrostkowy"},
     {"id":"b","text":"Perforacja wyrostka z zapaleniem otrzewnej"},
     {"id":"c","text":"Ropniak zatoki Douglasa"},
     {"id":"d","text":"Ropień wątroby"},
     {"id":"e","text":"Mucocoele wyrostka"}
   ]'::jsonb,
 'a',
 '**Plastron** to **naciek okołowyrostkowy** – jedno z powikłań **ostrego (ropowiczego) zapalenia wyrostka robaczkowego**. Powstaje, gdy sieć większa i sąsiednie pętle jelit "obkładają" zmieniony zapalnie wyrostek, odgraniczając proces od wolnej jamy otrzewnej. Inne powikłania to **perforacja** z zapaleniem otrzewnej, **ropniaki** zagłębienia odbytniczo-macicznego/pęcherzowego oraz **ropnie wątroby**. Naciek może się zropieć, ale sam plastron to faza nacieku.',
 NULL, NULL, 'e2024-1', '3'),
('pat-kra-010', 'PAT-KRA',
 'Do czynników biorących udział w patogenezie miażdżycy należą:',
 '[
     {"id":"a","text":"Homocysteina"},
     {"id":"b","text":"Hiperlipidemia"},
     {"id":"c","text":"Nadciśnienie tętnicze"},
     {"id":"d","text":"Reaktywne formy tlenu"},
     {"id":"e","text":"Wszystkie poprawne"}
   ]'::jsonb,
 'e',
 'Podłożem miażdżycy jest **zaburzenie gospodarki lipidowej** (**hiperlipidemia**) – lipoproteiny odkładają się w ścianie tętnic. **Reaktywne formy tlenu** wydzielane przez komórki odpornościowe powodują **peroksydację lipidów**. Do dysfunkcji śródbłonka, będącej podstawą patogenezy, przyczyniają się też **nadciśnienie tętnicze**, palenie, cukrzyca oraz **homocysteina**. Wszystkie wymienione czynniki współuczestniczą, więc poprawna jest odpowiedź zbiorcza.',
 NULL, NULL, 'e2024-1', '4'),
('pat-nabl-009', 'PAT-NABL',
 'Guz Krukenberga to:',
 '[
     {"id":"a","text":"Guz jajnika będący przerzutem gruczolakoraka przewodu pokarmowego (typowo żołądka)"},
     {"id":"b","text":"Pierwotny rak surowiczy jajnika"},
     {"id":"c","text":"Łagodny potworniak dojrzały jajnika"},
     {"id":"d","text":"Włókniak jajnika"},
     {"id":"e","text":"Przerzut czerniaka do jajnika"}
   ]'::jsonb,
 'a',
 '**Guz Krukenberga** to **przerzut gruczolakoraka przewodu pokarmowego** (typowo z **żołądka**, rzadziej jelita) do **jajnika**. Charakterystyczna jest obecność **komórek sygnetowatych** – jądro zepchnięte na obwód przez dużą wakuolę śluzu. Jest to zmiana **wtórna (przerzutowa)**, zwykle obustronna, a nie pierwotny nowotwór jajnika. Odróżnia ją to od pierwotnych guzów jajnika (surowiczych, potworniaka czy włókniaka).',
 NULL, NULL, 'e2024-1', '5'),
('pat-kra-011', 'PAT-KRA',
 'Obrzęk płuc oraz obrzęk kończyn dolnych wynikają odpowiednio z:',
 '[
     {"id":"a","text":"Obu z niewydolności lewokomorowej"},
     {"id":"b","text":"Płuca – niewydolność lewokomorowa, kończyny – prawokomorowa"},
     {"id":"c","text":"Płuca – niewydolność prawokomorowa, kończyny – lewokomorowa"},
     {"id":"d","text":"Obu z niewydolności prawokomorowej"},
     {"id":"e","text":"Niedoboru surfaktantu"}
   ]'::jsonb,
 'b',
 '**Ostra niewydolność lewokomorowa** skutkuje **obrzękiem płuc** – lewa komora słabiej tłoczy krew do aorty, rośnie ciśnienie wstecznie w naczyniach włosowatych przegród międzypęcherzykowych i płyn przedostaje się do pęcherzyków. **Niewydolność prawokomorowa** daje **obrzęk obwodowy** (kończyny dolne) wskutek zastoju w krążeniu dużym. **Niedobór surfaktantu** prowadzi do błon szklistych (RDS), a nie do tego mechanizmu obrzęków.',
 NULL, NULL, 'e2024-1', '6'),
('pat-wst-005', 'PAT-WST',
 'Który składnik wdychanego powietrza/pyłu odpowiada za zwłóknienie płuc w pylicy?',
 '[
     {"id":"a","text":"Ozon"},
     {"id":"b","text":"Węgiel (czysta sadza)"},
     {"id":"c","text":"Azot"},
     {"id":"d","text":"Dym tytoniowy"},
     {"id":"e","text":"Krzemionka (pył krzemionkowy)"}
   ]'::jsonb,
 'e',
 'Za włóknienie płuc odpowiada **krzemionka** (krystaliczny dwutlenek krzemu) – jej cząstki, fagocytowane przez makrofagi, uszkadzają je i pobudzają fibroblasty, co prowadzi do **pylicy krzemowej** z guzkowym **włóknieniem**. Sam **węgiel** (antrakoza) jest słabo zwłóknieniorodny i bez krzemionki daje głównie przebarwienie. **Ozon** i **azot** to gazy niewywołujące pylicy, a dym tytoniowy działa innymi mechanizmami (rozedma, nowotwory).',
 NULL, NULL, 'e2024-1', '7'),
('pat-kra-012', 'PAT-KRA',
 'Zator tętnicy płucnej powstaje najczęściej wskutek:',
 '[
     {"id":"a","text":"Zakrzepu w lewym przedsionku serca"},
     {"id":"b","text":"Blaszki miażdżycowej aorty"},
     {"id":"c","text":"Oderwania materiału z zakrzepów żył kończyn dolnych"},
     {"id":"d","text":"Zatoru tłuszczowego po złamaniu"},
     {"id":"e","text":"Zatoru płynem owodniowym"}
   ]'::jsonb,
 'c',
 '**Zatorowość płucna** rozwija się najczęściej wskutek oderwania materiału z **zakrzepów żył kończyn dolnych** (zakrzepy żylne odpowiadają za zatory płucne). Materiał wędruje do krążenia płucnego, zatyka drobne tętnice, gwałtownie rośnie opór, dochodzi do **przeciążenia prawej komory** i wstrząsu. Zakrzepy w **lewym sercu/aorcie** dają zatory krążenia dużego (mózg, nerki, śledziona). Zator **tłuszczowy** i **owodniowy** to rzadkie postacie nietypowe.',
 NULL, NULL, 'e2024-1', '8'),
('pat-kra-013', 'PAT-KRA',
 'Które narządy z reguły NIE ulegają zawałowi?',
 '[
     {"id":"a","text":"Język i tarczyca"},
     {"id":"b","text":"Nerka i śledziona"},
     {"id":"c","text":"Serce i mózg"},
     {"id":"d","text":"Siatkówka i jelito"},
     {"id":"e","text":"Płuco i trzustka"}
   ]'::jsonb,
 'a',
 '**Nigdy nie rozwija się zawał** w narządach o bardzo dobrym, wieloźródłowym unaczynieniu, gdzie zamknięcie jednej tętnicy nie ma znaczenia: **tarczyca, język, prącie, łechtaczka, ściana pęcherza moczowego i macicy**. **Nerka** i **śledziona** mają tętnice **anatomicznie końcowe** (zawał blady), a **serce, mózg, siatkówka, jelito, płuco, trzustka** także podlegają zawałom (bladym lub krwotocznym). Bogate krążenie oboczne języka i tarczycy je chroni.',
 NULL, NULL, 'e2024-1', '9'),
('pat-nabl-010', 'PAT-NABL',
 'Wskaż zdanie FAŁSZYWE o szkliwiaku:',
 '[
     {"id":"a","text":"Miejscowo złośliwy nowotwór nabłonkowy z resztek narządu szkliwotwórczego"},
     {"id":"b","text":"Jest najczęstszym nowotworem nabłonkowym zębopochodnym"},
     {"id":"c","text":"Częściej rozwija się w szczęce niż w żuchwie"},
     {"id":"d","text":"Dotyczy zwykle 3.–5. dekady życia, bez predylekcji do płci"},
     {"id":"e","text":"Cechuje go powolny wzrost rozprężający i naciekający ze skłonnością do nawrotów"}
   ]'::jsonb,
 'c',
 'Zdanie fałszywe: szkliwiak rozwija się **częściej w ŻUCHWIE niż w szczęce** (głównie zatrzonowcowo), a nie odwrotnie. Pozostałe zdania są prawdziwe: to **miejscowo złośliwy** nowotwór nabłonkowy z resztek **narządu szkliwotwórczego**, **najczęstszy nabłonkowy nowotwór zębopochodny**, dotyczy **3.–5. dekady** bez predylekcji płciowej, rośnie **powoli, rozprężająco i naciekająco** z nawrotami po wycięciu (~20%). Mimo nazwy nie tworzy szkliwa ani zębiny.',
 NULL, NULL, 'e2024-1', '10'),
('pat-nabl-011', 'PAT-NABL',
 'Brodawczak (papilloma) to:',
 '[
     {"id":"a","text":"Nowotwór łagodny nabłonka okrywającego (pokrywającego)"},
     {"id":"b","text":"Nowotwór złośliwy nabłonka gruczołowego"},
     {"id":"c","text":"Nowotwór złośliwy nabłonka okrywającego"},
     {"id":"d","text":"Nowotwór łagodny nabłonka gruczołowego"},
     {"id":"e","text":"Nowotwór miejscowo złośliwy nabłonka"}
   ]'::jsonb,
 'a',
 '**Brodawczak (papilloma)** to **łagodny nowotwór nabłonka pokrywającego (okrywającego)**. Wyróżnia się m.in. **brodawczaka płaskonabłonkowego** (nabłonek wielowarstwowy płaski) i **z nabłonka przejściowego** (urotelialny). Łagodnym odpowiednikiem nabłonka **gruczołowego** jest **gruczolak**, a złośliwym – **rak** (płaskonabłonkowy lub gruczolakorak). Brodawczak rośnie egzofitycznie, brodawkowato, bez naciekania i przerzutów.',
 NULL, NULL, 'e2024-1', '11'),
('pat-nien-007', 'PAT-NIEN',
 'Niskoenergetyczne (patologiczne) złamanie kości udowej u nastolatka nasuwa podejrzenie:',
 '[
     {"id":"a","text":"Osteoporozy"},
     {"id":"b","text":"Kostniaka"},
     {"id":"c","text":"Kostniakomięsaka (osteosarcoma)"},
     {"id":"d","text":"Chrzęstniaka śródkostnego"},
     {"id":"e","text":"Torbieli prostej kości"}
   ]'::jsonb,
 'c',
 '**Kostniakomięsak** to **najczęstszy pierwotny złośliwy nowotwór kości u dzieci i młodzieży** – szczyt w **1.–2. dekadzie życia**, typowo okolica **stawu kolanowego** (dystalna część kości udowej). **Pierwszym objawem bywa złamanie** (patologiczne). U nastolatka niskoenergetyczne złamanie udowej to klasyczny scenariusz tego guza. **Osteoporoza** dotyczy starszych, **kostniak** i **chrzęstniak** są łagodne i rzadko łamią kość patologicznie.',
 NULL, NULL, 'e2024-1', '12'),
('pat-nien-008', 'PAT-NIEN',
 'Wskaż NIEPRAWIDŁOWE połączenie nowotwór – charakter:',
 '[
     {"id":"a","text":"Chrzęstniak – nowotwór łagodny"},
     {"id":"b","text":"Kostniak – nowotwór złośliwy"},
     {"id":"c","text":"Kostniakomięsak – nowotwór złośliwy"},
     {"id":"d","text":"Tłuszczakomięsak – nowotwór złośliwy"},
     {"id":"e","text":"Tłuszczak – nowotwór łagodny"}
   ]'::jsonb,
 'b',
 'Połączenie błędne: **kostniak jest nowotworem ŁAGODNYM**, a nie złośliwym. Złośliwym odpowiednikiem kościotwórczym jest **kostniakomięsak**. Pozostałe pary są poprawne: **chrzęstniak** – łagodny nowotwór chrząstki szklistej, **tłuszczakomięsak (liposarcoma)** – złośliwy, **tłuszczak** – łagodny. Zasada: przyrostek **„-mięsak"** oznacza złośliwy nowotwór nienabłonkowy, a sama nazwa tkanki (kostniak, chrzęstniak, tłuszczak) – guz łagodny.',
 NULL, NULL, 'e2024-1', '13'),
('pat-nien-009', 'PAT-NIEN',
 'Wskaż zdanie NIEPRAWDZIWE o chłoniaku:',
 '[
     {"id":"a","text":"Wywodzi się z komórek układu chłonnego (limfocytów)"},
     {"id":"b","text":"Jest nowotworem łagodnym"},
     {"id":"c","text":"Dzieli się na ziarnicze (Hodgkina) i nieziarnicze"},
     {"id":"d","text":"Niektóre postacie wiążą się z zakażeniem wirusem Epsteina-Barr"},
     {"id":"e","text":"Może być przyczyną amyloidozy wtórnej (amyloid AL)"}
   ]'::jsonb,
 'b',
 'Zdanie fałszywe: **chłoniak jest nowotworem ZŁOŚLIWYM** układu chłonnego, nie łagodnym. Wywodzi się z **limfocytów**; dzieli się na **ziarnicze** (chłoniak Hodgkina – z komórkami **Reed-Sternberga**) i **nieziarnicze**. Część przypadków ma podłoże wirusowe – m.in. **EBV**. Chłoniaki (obok szpiczaka) mogą być źródłem **amyloidu AL** w **amyloidozie wtórnej**. Naciekają węzły chłonne i narządy, dając często objawy ogólne (gorączka, nocne poty, chudnięcie). Łagodny rozrost limfoidalny to nie chłoniak.',
 NULL, NULL, 'e2024-1', '14'),
  -- [info] NR15: oryginał Darka miał flagę; rozbieżność z kluczem uczelnianym rozwiązana w wyjaśnieniu
('pat-kra-014', 'PAT-KRA',
 'Który z wymienionych narządów ulega zawałowi KRWOTOCZNEMU (czerwonemu)?',
 '[
     {"id":"a","text":"Śledziona"},
     {"id":"b","text":"Płuco"},
     {"id":"c","text":"Nerka"},
     {"id":"d","text":"Serce"},
     {"id":"e","text":"Siatkówka"}
   ]'::jsonb,
 'b',
 '**Zawał krwotoczny** (czerwony, nadzianka krwawa) powstaje w narządach o podwójnym/luźnym unaczynieniu: **mózg, płuco, jelito, jądro, jajnik, trzustka**. **Płuco** (tętnice płucne + oskrzelowe) to klasyczny przykład. **Śledziona, nerka, serce, siatkówka** zaopatrują tętnice anatomicznie/czynnościowo końcowe i dają **zawał blady (niedokrwienny)** – dlatego nie są prawidłową odpowiedzią. Decyduje typ unaczynienia narządu.',
 NULL, NULL, 'e2024-1', '15'),
('pat-nien-010', 'PAT-NIEN',
 'Najczęstszym mięsakiem u dorosłych jest:',
 '[
     {"id":"a","text":"Maziówczak złośliwy (sarcoma synoviale)"},
     {"id":"b","text":"Kostniakomięsak (osteosarcoma)"},
     {"id":"c","text":"Tłuszczakomięsak (liposarcoma)"},
     {"id":"d","text":"Włókniakomięsak (fibrosarcoma)"},
     {"id":"e","text":"Włóknisty histiocytoma złośliwy (MFH)"}
   ]'::jsonb,
 'c',
 '**Najczęstszym mięsakiem dorosłych jest tłuszczakomięsak (liposarcoma)**. **MFH** był uznawany za najczęstszy w latach 70.–80., lecz aktualnie to **liposarcoma** wiedzie prym. Dla porównania **najczęstszym mięsakiem tkanek miękkich u dzieci** jest **mięśniakomięsak prążkowanokomórkowy (rhabdomyosarcoma)**. Maziówczak, kostniakomięsak i włókniakomięsak są rzadsze w populacji dorosłych.',
 NULL, NULL, 'e2024-1', '16'),
('pat-nabl-012', 'PAT-NABL',
 'Starszy pacjent ze wrzodziejącą, niegojącą się od kilku tygodni zmianą na twarzy o uniesionych, perłowych brzegach. Najbardziej prawdopodobne rozpoznanie:',
 '[
     {"id":"a","text":"Czerniak"},
     {"id":"b","text":"Kiła (zmiana pierwotna)"},
     {"id":"c","text":"Brodawczak płaskonabłonkowy"},
     {"id":"d","text":"Rak podstawnokomórkowy skóry"},
     {"id":"e","text":"Naczyniak młodzieńczy"}
   ]'::jsonb,
 'd',
 'Opis odpowiada **rakowi podstawnokomórkowemu skóry (BCC)** – najczęściej na **uszkodzonej słońcem skórze u osób starszych**, makroskopowo **perłowa grudka/guzek z teleangiektazjami**, może **owrzodzieć** (dawniej „wrzód drążący"). Rośnie **naciekająco**, ale praktycznie nie przerzutuje. **Czerniak** ma cechy ABCD i jest barwnikowy, **naczyniak młodzieńczy** dotyczy niemowląt, a brodawczak nie owrzodzieje w ten sposób. Uniesione brzegi to klasyczny obraz BCC.',
 NULL, NULL, 'e2024-1', '17'),
('pat-kra-015', 'PAT-KRA',
 'Do MIEJSCOWYCH następstw krwotoku NIE należy:',
 '[
     {"id":"a","text":"Krwiak"},
     {"id":"b","text":"Ognisko krwotoczne"},
     {"id":"c","text":"Siniak"},
     {"id":"d","text":"Hemosyderoza"},
     {"id":"e","text":"Wstrząs hipowolemiczny"}
   ]'::jsonb,
 'e',
 '**Wstrząs hipowolemiczny** to następstwo **ogólnoustrojowe** krwotoku (obok **niedokrwistości** i zgonu), wynika z dysproporcji między objętością krwi a pojemnością łożyska. **Miejscowe** następstwa to: **siniak** (w skórze), **krwiak** (w jamach ciała/narządach), **ognisko krwotoczne** (ucisk i zniszczenie tkanki z martwicą) oraz **hemosyderoza** (wtórne gromadzenie hemosyderyny po wynaczynieniu). Wstrząs jako zaburzenie układowe nie mieści się w kategorii zmian miejscowych.',
 NULL, NULL, 'e2024-1', '18'),
('pat-nien-011', 'PAT-NIEN',
 'Pojęcie haemangioma oznacza:',
 '[
     {"id":"a","text":"Krwiak"},
     {"id":"b","text":"Nowotwór złośliwy naczyń krwionośnych"},
     {"id":"c","text":"Nowotwór łagodny naczyń krwionośnych"},
     {"id":"d","text":"Nowotwór łagodny naczyń chłonnych"},
     {"id":"e","text":"Wrodzoną malformację naczyniową"}
   ]'::jsonb,
 'c',
 '**Haemangioma (naczyniak)** to **łagodny nowotwór naczyń krwionośnych**. Dzieli się m.in. na **włośniczkowy** (drobne naczynia) i **jamisty** (szerokie kanały naczyniowe). Łagodnym guzem naczyń **chłonnych** jest **lymphangioma**, a złośliwym naczyń krwionośnych – **angiosarcoma**. **Krwiak** to wynaczyniona krew (nie nowotwór). Częstą postacią kliniczną jest **naczyniak młodzieńczy**, który po fazie proliferacji stopniowo zanika.',
 NULL, NULL, 'e2024-1', '19'),
('pat-kra-016', 'PAT-KRA',
 'W skład zakrzepu (skrzepliny) wchodzą:',
 '[
     {"id":"a","text":"Krwinki białe"},
     {"id":"b","text":"Krwinki czerwone"},
     {"id":"c","text":"Płytki krwi"},
     {"id":"d","text":"Włóknik"},
     {"id":"e","text":"Wszystkie wymienione"}
   ]'::jsonb,
 'e',
 'Zakrzep zbudowany jest z warstwowo układającego się materiału: **włóknika** (delikatna różowa siateczka), **płytek krwi**, **krwinek białych** oraz **krwinek czerwonych** – zatem poprawne są wszystkie składniki. W **zakrzepie białym** (tętniczym) dominują **płytki** i krwinki białe, a w **czerwonym** (żylnym) – **włóknik** ze zlepionymi krwinkami czerwonymi. Makroskopowo zakrzep jest kruchy, matowy i ściśle przylega do ściany naczynia.',
 NULL, NULL, 'e2024-1', '20'),
('pat-kra-017', 'PAT-KRA',
 'Ogólnoustrojowym następstwem krwotoku jest:',
 '[
     {"id":"a","text":"Niedokrwistość"},
     {"id":"b","text":"Krwiak"},
     {"id":"c","text":"Ognisko krwotoczne"},
     {"id":"d","text":"Hemosyderoza"},
     {"id":"e","text":"Siniak"}
   ]'::jsonb,
 'a',
 'Następstwa krwotoku dzielimy na **miejscowe** i **ogólnoustrojowe**. Do **ogólnoustrojowych** należą **niedokrwistość** (pokrwotoczna, z utraty krwinek czerwonych) oraz **wstrząs hipowolemiczny** przy gwałtownej, dużej utracie krwi. Pozostałe wymienione – **krwiak**, **ognisko krwotoczne**, **hemosyderoza** i **siniak** – to zmiany **miejscowe**, ograniczone do miejsca wynaczynienia. Niedokrwistość odzwierciedla układowy skutek ubytku objętości oraz masy erytrocytów.',
 NULL, NULL, 'e2024-1', '21'),
('pat-zap-007', 'PAT-ZAP',
 'W zmianach gruźliczych o charakterze ziarniniaków charakterystyczna jest:',
 '[
     {"id":"a","text":"Martwica serowata"},
     {"id":"b","text":"Martwica rozpływna"},
     {"id":"c","text":"Apoptoza"},
     {"id":"d","text":"Zapalenie ropne"},
     {"id":"e","text":"Zwyrodnienie białkowe"}
   ]'::jsonb,
 'a',
 'W gruźlicy tworzy się **ziarniniak gruźliczy (gruzełek)** z charakterystyczną **martwicą serowatą** w części centralnej – makroskopowo biaława, krucha, serowata masa, mikroskopowo bezpostaciowa i ziarnista. Otaczają ją **komórki nabłonkowate**, **komórki olbrzymie Langhansa** oraz wał limfocytów. **Martwica rozpływna** typowa jest dla OUN i ognisk ropnych, **zapalenie ropne** dla bakterii ropotwórczych, a **apoptoza** to programowana śmierć pojedynczych komórek bez odczynu zapalnego.',
 NULL, NULL, 'e2024-1', '22'),
('pat-post-009', 'PAT-POST',
 'Oparzenie III stopnia najprawdopodobniej zagoi się przez:',
 '[
     {"id":"a","text":"Rychłozrost"},
     {"id":"b","text":"Odrost"},
     {"id":"c","text":"Ziarninowanie"},
     {"id":"d","text":"Organizację"},
     {"id":"e","text":"Metaplazję"}
   ]'::jsonb,
 'c',
 '**Oparzenie III stopnia** obejmuje pełną grubość skóry z destrukcją naskórka i przydatków, więc brak warunków do regeneracji – ubytek goi się **przez ziarninowanie** (per secundam), z wypełnieniem **tkanką ziarninową** i wtórnym bliznowaceniem. **Rychłozrost** (per primam) dotyczy czystych ran o zbliżonych brzegach. **Odrost (regeneratio)** to pełne odtworzenie tkanki, niemożliwe przy zniszczeniu macierzy. Rozległy ubytek wymaga gojenia przez ziarninę i naskórkowania z brzegów rany.',
 NULL, NULL, 'e2024-1', '23'),
('pat-post-010', 'PAT-POST',
 'Mała, zaopatrzona chirurgicznie rana zagoi się przez:',
 '[
     {"id":"a","text":"Ziarninowanie"},
     {"id":"b","text":"Rychłozrost"},
     {"id":"c","text":"Odrost"},
     {"id":"d","text":"Organizację"},
     {"id":"e","text":"Metaplazję"}
   ]'::jsonb,
 'b',
 'Mała, czysta, chirurgicznie zaopatrzona rana o gładkich, przylegających brzegach goi się przez **rychłozrost (per primam intentionem)** – z minimalną ilością **tkanki ziarninowej** i wąską, delikatną blizną. **Ziarninowanie (per secundam)** dotyczy ran rozległych, z ubytkiem tkanki i oddalonymi brzegami. **Odrost (regeneratio)** to pełna odbudowa tkanki przez komórki tego samego typu. Zbliżenie brzegów szwem sprzyja szybkiemu, oszczędnemu gojeniu z minimalną blizną.',
 NULL, NULL, 'e2024-1', '24'),
('pat-post-011', 'PAT-POST',
 'Przerost (hypertrophia) to:',
 '[
     {"id":"a","text":"Zwiększenie liczby komórek bez zmiany ich objętości"},
     {"id":"b","text":"Zmniejszenie objętości komórek i narządu"},
     {"id":"c","text":"Zastąpienie jednego typu nabłonka innym"},
     {"id":"d","text":"Powiększenie tkanki/narządu wskutek zwiększenia objętości komórek bez zmiany ich liczby"},
     {"id":"e","text":"Nieodwracalne uszkodzenie komórek z martwicą"}
   ]'::jsonb,
 'd',
 '**Przerost (hypertrophia)** to powiększenie tkanki lub narządu wskutek **zwiększenia objętości** poszczególnych komórek, **bez wzrostu ich liczby**. Dotyczy zwłaszcza tkanek o ograniczonej zdolności podziału (mięsień sercowy, mięśnie szkieletowe). Odróżniamy go od **rozrostu (hyperplasia)** – wzrostu **liczby** komórek. Przykłady: przerost lewej komory w nadciśnieniu, przerost macicy w ciąży. Bodźcem są zwiększone obciążenie czynnościowe lub pobudzenie hormonalne.',
 NULL, NULL, 'e2024-1', '25'),
('pat-kra-018', 'PAT-KRA',
 'Kruchy, matowy i ściśle przylegający do ściany naczynia jest:',
 '[
     {"id":"a","text":"Skrzep pośmiertny"},
     {"id":"b","text":"Zator"},
     {"id":"c","text":"Zakrzep (skrzeplina)"},
     {"id":"d","text":"Krwiak"},
     {"id":"e","text":"Czop płytkowy fizjologiczny"}
   ]'::jsonb,
 'c',
 'Opisane cechy – **kruchy**, **matowy** i **ściśle przylegający** do ściany naczynia – to makroskopowy obraz **zakrzepu (skrzepliny)** powstałego przyżyciowo w świetle naczynia. Odróżnia go to od **skrzepu pośmiertnego**, który jest **gładki, lśniący, elastyczny** i nie przylega do ściany. **Zator** to materiał przenoszony z prądem krwi, a **krwiak** to krew wynaczyniona poza naczynie. Przyleganie do ściany wynika z udziału aktywowanego śródbłonka i odkładania włóknika.',
 NULL, NULL, 'e2024-1', '26'),
('pat-nien-012', 'PAT-NIEN',
 'Potworniak (teratoma) – typowa lokalizacja to:',
 '[
     {"id":"a","text":"Tylko jajnik"},
     {"id":"b","text":"Tylko jądro"},
     {"id":"c","text":"Jajnik i jądro"},
     {"id":"d","text":"Jajnik, jądro i inne lokalizacje"},
     {"id":"e","text":"Wyłącznie lokalizacje pozagonadalne"}
   ]'::jsonb,
 'd',
 '**Potworniak (teratoma)** wywodzi się z komórek totipotencjalnych i zawiera tkanki **≥2 listków zarodkowych**. Najczęściej lokalizuje się w **gonadach** – **jajniku** i **jądrze** – lecz występuje też **pozagonadalnie**: w śródpiersiu, zaotrzewnowo, w okolicy krzyżowo-guzicznej i szyszynce, wzdłuż linii pośrodkowej ciała. Dlatego pełna odpowiedź obejmuje jajnik, jądro **i inne lokalizacje**. Postać **dojrzała** (np. torbiel skórzasta) jest łagodna, a niedojrzała – złośliwa.',
 NULL, NULL, 'e2024-1', '27'),
('pat-post-012', 'PAT-POST',
 'Co powoduje rozrost gruczołu sterczowego (prostaty)?',
 '[
     {"id":"a","text":"Androgeny"},
     {"id":"b","text":"Estrogeny"},
     {"id":"c","text":"TGF-β"},
     {"id":"d","text":"Glikokortykosteroidy"},
     {"id":"e","text":"Hormony tarczycy"}
   ]'::jsonb,
 'a',
 'Za **rozrost (hiperplazję) gruczołu krokowego** odpowiadają **androgeny** – zwłaszcza **dihydrotestosteron (DHT)** powstający z testosteronu pod wpływem **5α-reduktazy**. DHT pobudza proliferację komórek nabłonka i podścieliska strefy przejściowej stercza. Terapeutycznie wykorzystuje się **inhibitory 5α-reduktazy** (finasteryd). **Estrogeny** mogą modulować ten proces, lecz pierwotnym bodźcem są androgeny. Rozrost prowadzi do utrudnienia odpływu moczu i objawów z dolnych dróg moczowych.',
 NULL, NULL, 'e2024-1', '28'),
('pat-wst-006', 'PAT-WST',
 'Czym różni się nadżerka od wrzodu?',
 '[
     {"id":"a","text":"Lokalizacją"},
     {"id":"b","text":"Głębokością"},
     {"id":"c","text":"Szerokością"},
     {"id":"d","text":"Obecnością martwicy"},
     {"id":"e","text":"Wielkością"}
   ]'::jsonb,
 'b',
 '**Nadżerka** i **wrzód** różnią się przede wszystkim **głębokością** ubytku. **Nadżerka (erosio)** to powierzchowny ubytek nieprzekraczający **błony śluzowej** (nabłonka), goi się bez blizny. **Wrzód (ulcus)** sięga głębiej – przez **blaszkę mięśniową błony śluzowej** do błony podśluzowej i warstw głębszych, dlatego goi się z pozostawieniem **blizny**. Lokalizacja, szerokość czy wielkość nie są cechą różnicującą te dwa typy ubytków tkankowych.',
 NULL, NULL, 'e2024-1', '29'),
('pat-nabl-013', 'PAT-NABL',
 'Czynnikiem ryzyka raka podstawnokomórkowego skóry jest:',
 '[
     {"id":"a","text":"Xeroderma pigmentosum"},
     {"id":"b","text":"Promieniowanie ultrafioletowe"},
     {"id":"c","text":"Ekspozycja na arsen"},
     {"id":"d","text":"Zespół Gorlina"},
     {"id":"e","text":"Wszystkie odpowiedzi są poprawne"}
   ]'::jsonb,
 'e',
 'Wszystkie wymienione to czynniki ryzyka **raka podstawnokomórkowego (BCC)**: **promieniowanie UV** (główny czynnik, skóra odsłonięta), **xeroderma pigmentosum** (defekt naprawy DNA), **zespół Gorlina** (mutacja **PTCH1**, liczne BCC) oraz przewlekła **ekspozycja na arsen**. BCC to najczęstszy nowotwór złośliwy skóry, rośnie miejscowo i naciekająco, niezwykle rzadko daje przerzuty. Typowo lokalizuje się w górnych partiach twarzy jako perłowy guzek z teleangiektazjami.',
 NULL, NULL, 'e2024-1', '30'),
('pat-wst-007', 'PAT-WST',
 'Wskaż zdanie NIEPRAWDZIWE o amyloidozie:',
 '[
     {"id":"a","text":"Najgorsze rokowanie dotyczy zajęcia nerek"},
     {"id":"b","text":"U długotrwale dializowanych rozwija się postać kostno-stawowa"},
     {"id":"c","text":"Amyloidoza wtórna powstaje w przebiegu przewlekłych zapaleń"},
     {"id":"d","text":"Amyloid wykazuje dwójłomność w barwieniu czerwienią Kongo"},
     {"id":"e","text":"Jest powodowana odkładaniem substancji o nieznanym pochodzeniu"}
   ]'::jsonb,
 'e',
 'Zdanie **nieprawdziwe**: amyloid to **nie** substancja „o nieznanym pochodzeniu”. To dobrze poznane **białko fibrylarne** o strukturze **β-kartki**, barwiące się **czerwienią Kongo** z **dwójłomnością** jabłkowozieloną. Pozostałe stwierdzenia są prawdziwe: najgroźniejsze jest zajęcie **nerek** (szybka niewydolność), a u długotrwale **dializowanych** rozwija się postać **kostno-stawowa (Aβ2m)** z β2-mikroglobuliny. Znamy konkretne typy prekursorów: AA, AL, Aβ2m.',
 NULL, NULL, 'e2024-1', '31'),
('pat-wst-008', 'PAT-WST',
 'U pacjenta długo unieruchomionego zmniejszenie obwodu uda jest skutkiem:',
 '[
     {"id":"a","text":"Hipoplazji"},
     {"id":"b","text":"Aplazji"},
     {"id":"c","text":"Hiperplazji"},
     {"id":"d","text":"Metaplazji"},
     {"id":"e","text":"Zaniku (atrofii) z nieczynności"}
   ]'::jsonb,
 'e',
 'Zmniejszenie obwodu uda u **długo unieruchomionego** pacjenta to **zanik (atrofia) z nieczynności** – mięsień traci masę wskutek braku obciążenia czynnościowego, przy zachowanej, lecz zmniejszonej objętości komórek. **Hipoplazja** i **aplazja** to wrodzone niedorozwinięcie narządu, **hiperplazja** to wzrost liczby komórek, a **metaplazja** to zmiana typu tkanki. Zanik jest procesem nabytym i **odwracalnym** po przywróceniu aktywności mięśnia.',
 NULL, NULL, 'e2024-1', '32'),
('pat-kra-019', 'PAT-KRA',
 'Do zawału najczęściej dochodzi z powodu:',
 '[
     {"id":"a","text":"Zakrzepu zatoki wieńcowej"},
     {"id":"b","text":"Nadciśnienia tętniczego"},
     {"id":"c","text":"Miażdżycy naczyń wieńcowych"},
     {"id":"d","text":"Zatoru tłuszczowego"},
     {"id":"e","text":"Skurczu naczynia"}
   ]'::jsonb,
 'c',
 'Najczęstszą przyczyną **zawału** (zwłaszcza serca) jest **miażdżyca tętnic** – tu **tętnic wieńcowych** – prowadząca do **zwężenia** światła i wtórnej **zakrzepicy** na pękniętej blaszce, co zamyka naczynie i powoduje **niedokrwienną martwicę**. **Nadciśnienie** i **skurcz naczynia** są czynnikami sprzyjającymi, lecz nie głównym mechanizmem. Większość zawałów to skutek przewlekłego, postępującego procesu miażdżycowego z ostrą zakrzepicą jako wydarzeniem finalnym.',
 NULL, NULL, 'e2024-1', '33'),
('pat-wst-009', 'PAT-WST',
 'Prawdziwe o amyloidozie wtórnej jest, że:',
 '[
     {"id":"a","text":"Jest to pierwotna zmiana zapalna"},
     {"id":"b","text":"Towarzyszy przewlekłym stanom zapalnym i nowotworom złośliwym"},
     {"id":"c","text":"Gromadzi się w niej wyłącznie amyloid Aβ2m"},
     {"id":"d","text":"Dotyczy wyłącznie osób w podeszłym wieku"},
     {"id":"e","text":"Nie wiąże się z żadną chorobą podstawową"}
   ]'::jsonb,
 'b',
 '**Amyloidoza wtórna (odczynowa, typ AA)** rozwija się jako powikłanie **przewlekłych stanów zapalnych** (RZS, gruźlica, przewlekłe zapalenie kości i szpiku, nieswoiste zapalenia jelit) oraz **nowotworów złośliwych** (chłoniaki, szpiczak). Prekursorem jest białko ostrej fazy **SAA**, wytwarzane w wątrobie pod wpływem **IL-6 i IL-1**. Złogi gromadzą się głównie **poniżej przepony**, a najgroźniejsze jest zajęcie **nerek**. Sama nie jest zmianą zapalną, lecz jej następstwem.',
 NULL, NULL, 'e2024-1', '34'),
('pat-nien-013', 'PAT-NIEN',
 'Zęby najczęściej są znajdowane w:',
 '[
     {"id":"a","text":"Torbieli prostej jajnika"},
     {"id":"b","text":"Potworniaku dojrzałym"},
     {"id":"c","text":"Potworniaku niedojrzałym"},
     {"id":"d","text":"Nasieniaku"},
     {"id":"e","text":"Torbielakogruczolaku śluzowym"}
   ]'::jsonb,
 'b',
 '**Zęby** (oraz inne zróżnicowane tkanki) najczęściej znajduje się w **potworniaku dojrzałym** – zwłaszcza w **torbieli skórzastej jajnika**, gdzie obecne bywają skóra, włosy, gruczoły, tkanka tłuszczowa, chrząstka i **zawiązki zębowe**. Potworniak powstaje z komórek **totipotencjalnych** i zawiera pochodne **trzech listków zarodkowych**. Postać **niedojrzała** zawiera tkanki embrionalne i jest złośliwa. Dojrzały potworniak jajnika jest łagodny i dobrze odgraniczony.',
 NULL, NULL, 'e2024-1', '35'),
('pat-kra-020', 'PAT-KRA',
 'Miażdżyca może wystąpić w:',
 '[
     {"id":"a","text":"Żyłach"},
     {"id":"b","text":"Naczyniach włosowatych"},
     {"id":"c","text":"Tętnicach płucnych"},
     {"id":"d","text":"Tętnicach obwodowych"},
     {"id":"e","text":"Zatokach żylnych"}
   ]'::jsonb,
 'd',
 '**Miażdżyca (atherosclerosis)** dotyczy **dużych i średnich tętnic typu sprężystego i mięśniowego**, w tym **tętnic obwodowych** (np. udowych, podkolanowych), wieńcowych, szyjnych oraz aorty. Nie rozwija się w **żyłach**, **naczyniach włosowatych** ani – w klasycznej postaci – w **tętnicach płucnych** (niskie ciśnienie). W tętnicach obwodowych prowadzi do **miażdżycy zarostowej** kończyn z chromaniem przestankowym. Blaszka miażdżycowa odkłada się w błonie wewnętrznej (intima) naczynia.',
 NULL, NULL, 'e2024-1', '36'),
('pat-kra-021', 'PAT-KRA',
 'Krwotoki dzieli się ze względu na rodzaj uszkodzonego naczynia na poniższe typy, z WYJĄTKIEM:',
 '[
     {"id":"a","text":"Krwotok żylny"},
     {"id":"b","text":"Krwotok tętniczy"},
     {"id":"c","text":"Krwotok sercowy"},
     {"id":"d","text":"Krwotok wątrobowy"},
     {"id":"e","text":"Krwotok miąższowy (włośniczkowy)"}
   ]'::jsonb,
 'd',
 'Krwotoki dzielimy ze względu na **rodzaj uszkodzonego naczynia** na: **tętniczy** (krew jasnoczerwona, tętniąca), **żylny** (ciemna, wypływająca równomiernie), **włośniczkowy/miąższowy** (sączenie z drobnych naczyń) oraz **sercowy**. **Krwotok wątrobowy** nie jest osobnym typem w tej klasyfikacji – wątroba to narząd, a nie kategoria naczynia. Podział ma znaczenie kliniczne: krwotok tętniczy jest najgroźniejszy i wymaga najszybszego zaopatrzenia.',
 NULL, NULL, 'e2024-1', '37'),
('pat-wst-010', 'PAT-WST',
 'Torbiel prawdziwa charakteryzuje się tym, że:',
 '[
     {"id":"a","text":"Nie ma własnej ściany"},
     {"id":"b","text":"Powstaje wyłącznie pourazowo"},
     {"id":"c","text":"Jej ściana zbudowana jest z tkanki łącznej bez nabłonka"},
     {"id":"d","text":"Jej ściana od strony światła wysłana jest nabłonkiem"},
     {"id":"e","text":"Zawsze jest zmianą nowotworową"}
   ]'::jsonb,
 'd',
 '**Torbiel prawdziwa** to patologiczna jama, której **ściana od strony światła wysłana jest nabłonkiem** (wyściółką nabłonkową). Odróżnia ją to od **torbieli rzekomej**, której ściana zbudowana jest jedynie z **tkanki łącznej/ziarninowej** bez wyściółki nabłonkowej (np. torbiel pozapalna trzustki). Obecność nabłonka świadczy o pochodzeniu rozwojowym lub retencyjnym. Torbiel może być wrodzona lub nabyta i zawierać treść płynną, śluzową bądź łojową.',
 NULL, NULL, 'e2024-1', '38'),
('pat-zap-008', 'PAT-ZAP',
 'Chorobą, w której zdrowa tkanka jest zastępowana tkanką łączną w wyniku przewlekłego stanu zapalnego, jest:',
 '[
     {"id":"a","text":"Polipy błony śluzowej nosa"},
     {"id":"b","text":"Włóknikowe zapalenie osierdzia"},
     {"id":"c","text":"Ostre zapalenie wyrostka robaczkowego"},
     {"id":"d","text":"Marskość wątroby"},
     {"id":"e","text":"Ropień wątroby"}
   ]'::jsonb,
 'd',
 '**Marskość wątroby** to przewlekły proces, w którym prawidłowy miąższ jest zastępowany **tkanką łączną włóknistą** z przebudową guzkową – efekt długotrwałego **przewlekłego zapalenia** i powtarzalnego uszkodzenia hepatocytów (alkohol, WZW B/C). **Włóknienie** produkują pobudzone **komórki gwiaździste (Ito)**. Skutkiem są **nadciśnienie wrotne** i niewydolność wątroby. Polipy nosa czy włóknikowe zapalenie osierdzia to odrębne procesy, niezwiązane z włóknistą przebudową narządu.',
 NULL, NULL, 'e2024-1', '39'),
('pat-zap-009', 'PAT-ZAP',
 'Najczęstszą przyczyną ropnego zapalenia opon mózgowo-rdzeniowych u noworodków jest:',
 '[
     {"id":"a","text":"Streptococcus pneumoniae"},
     {"id":"b","text":"Pseudomonas aeruginosa"},
     {"id":"c","text":"Neisseria meningitidis"},
     {"id":"d","text":"Listeria monocytogenes"},
     {"id":"e","text":"Escherichia coli i paciorkowce grupy B"}
   ]'::jsonb,
 'e',
 'Etiologia ropnego zapalenia opon zależy od **wieku**: u **noworodków** najczęstszymi patogenami są **Escherichia coli** i **paciorkowce grupy B** (S. agalactiae). U nastolatków i młodych dorosłych dominuje **Neisseria meningitidis**, a u osób starszych **Streptococcus pneumoniae** i **Listeria monocytogenes**. Zakażenie szerzy się drogą **krwiopochodną**, przez ciągłość (zapalenie ucha, zatok) lub po urazie czaszki. Jest to wysiękowe, powierzchowne zapalenie ropne opon.',
 NULL, NULL, 'e2024-1', '40'),
('pat-post-013', 'PAT-POST',
 'Które stwierdzenie opisuje odrost (regeneratio)?',
 '[
     {"id":"a","text":"Pełne odtworzenie uszkodzonej tkanki przez komórki tego samego typu"},
     {"id":"b","text":"Zastąpienie ubytku blizną łącznotkankową"},
     {"id":"c","text":"Zastąpienie jednego typu nabłonka innym dojrzałym typem"},
     {"id":"d","text":"Powiększenie komórek bez wzrostu ich liczby"},
     {"id":"e","text":"Gojenie rozległej rany przez tkankę ziarninową"}
   ]'::jsonb,
 'a',
 '**Odrost (regeneratio)** to **pełne odtworzenie** uszkodzonej tkanki przez **komórki tego samego typu**, z przywróceniem struktury i czynności – możliwe w tkankach o dużej zdolności proliferacji (nabłonki, wątroba, szpik). Różni się od **gojenia przez bliznę**, gdzie ubytek wypełnia tkanka łączna, oraz od **metaplazji** (zmiana typu nabłonka) i **przerostu** (wzrost objętości komórek bez zmiany ich liczby). Warunkiem odrostu jest zachowanie podścieliska i błony podstawnej.',
 NULL, NULL, 'e2024-1', '41'),
  -- [info] NR42: oryginał Darka miał flagę; rozbieżność z kluczem uczelnianym rozwiązana w wyjaśnieniu
('pat-nabl-014', 'PAT-NABL',
 'Do nowotworów miejscowo złośliwych należą:',
 '[
     {"id":"a","text":"Szkliwiak"},
     {"id":"b","text":"Rak podstawnokomórkowy skóry"},
     {"id":"c","text":"Gruczolakorak"},
     {"id":"d","text":"A i B"},
     {"id":"e","text":"A, B i C"}
   ]'::jsonb,
 'd',
 'Do nowotworów **miejscowo złośliwych** należą **szkliwiak** (ameloblastoma – rośnie naciekająco, niszczy kość i nawraca, lecz nie daje przerzutów) oraz **rak podstawnokomórkowy skóry (BCC)** – naciekający miejscowo, wyjątkowo rzadko przerzutujący. **Gruczolakorak** jest natomiast nowotworem **w pełni złośliwym**, dającym przerzuty drogą chłonną i krwionośną, więc nie należy do tej grupy. Poprawne jest zestawienie szkliwiak + BCC.',
 NULL, NULL, 'e2024-1', '42'),
('pat-nien-014', 'PAT-NIEN',
 'Retinoblastoma (siatkówczak):',
 '[
     {"id":"a","text":"Jest nowotworem wywodzącym się z pierwotnych komórek naczyniówki"},
     {"id":"b","text":"To najczęstszy nowotwór wewnątrzgałkowy u dzieci"},
     {"id":"c","text":"Może występować sporadycznie i dziedzicznie"},
     {"id":"d","text":"B i C"},
     {"id":"e","text":"A, B i C"}
   ]'::jsonb,
 'd',
 '**Retinoblastoma** to najczęstszy **złośliwy nowotwór wewnątrzgałkowy u dzieci**, wywodzący się z **niedojrzałych komórek siatkówki** (nie naczyniówki – dlatego zdanie A jest fałszywe). Występuje w postaci **sporadycznej** oraz **dziedzicznej** (mutacja germinalna genu **RB1**, często obustronna i wieloogniskowa). Typowym objawem jest **leukokoria** (biały refleks źreniczny). Prawdziwe są więc stwierdzenia B i C. Postać dziedziczna wiąże się z większym ryzykiem drugich nowotworów.',
 NULL, NULL, 'e2024-1', '43'),
('pat-zap-010', 'PAT-ZAP',
 'Zbiorowisko ropne w naturalnej jamie ciała to:',
 '[
     {"id":"a","text":"Ropniak (empyema)"},
     {"id":"b","text":"Ropień (abscessus)"},
     {"id":"c","text":"Ropowica (phlegmone)"},
     {"id":"d","text":"Czyrak (furunculus)"},
     {"id":"e","text":"Przetoka (fistula)"}
   ]'::jsonb,
 'a',
 '**Zbiorowisko ropne w naturalnej, preformowanej jamie ciała** to **ropniak (empyema)** – np. ropniak opłucnej, pęcherzyka żółciowego czy wyrostka robaczkowego. Różni się od **ropnia (abscessus)**, który jest odgraniczonym zbiorowiskiem ropy w **patologicznie wytworzonej jamie**, powstałej wskutek miejscowej rozpływnej martwicy tkanki. **Ropowica (phlegmone)** to rozlane, nieodgraniczone ropne zapalenie szerzące się wzdłuż tkanek. Kluczowa jest lokalizacja ropy w istniejącej anatomicznie jamie.',
 NULL, NULL, 'e2024-1', '44');

-- 3) PRZELICZ LICZNIKI (zlicza WSZYSTKIE pytania w topiku: e2025-1 + e2024-1)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
     WHERE topic_id IN ('PAT-KRA', 'PAT-WST', 'PAT-POST', 'PAT-PRZED', 'PAT-NABL', 'PAT-NIEN', 'PAT-ZAP') GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
