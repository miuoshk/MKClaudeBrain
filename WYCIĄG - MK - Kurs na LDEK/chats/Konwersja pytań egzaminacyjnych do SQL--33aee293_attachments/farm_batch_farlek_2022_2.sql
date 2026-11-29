-- ============================================================
-- BATCH: e_farm_lek_2022/2  ·  stoma-farmakologia (kierunek lekarski)
-- Źródło: FARMA SUM 2022 LEKARSKI II termin (FARLEK-e2022-2), 14 pytań
-- Wgrane: 14 (0 duplikatów, 0 flag)
-- Mapowanie tematów: 1-12 → FARM-01..12; 14→13, 15→14, 16→15, 17→16, 18→17;
--   19 (Toksykologia) → FARM-18 (NOWY temat)
--
-- ID generowane SAMODZIELNIE z aktualnego MAX(numer) per topic w bazie
-- (odporne na nieaktywne pytania i nieświeży question_count).
-- Author: Claude
-- ============================================================

-- 0) NOWY TEMAT: FARM-18 Toksykologia (idempotentnie)
INSERT INTO public.topics (id, subject_id, name, display_order, question_count)
VALUES ('FARM-18', 'stoma-farmakologia', 'Toksykologia', 18, 0),
       ('FARM-19', 'stoma-farmakologia', 'Leki przeciwnowotworowe', 19, 0)
ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, display_order = EXCLUDED.display_order;

-- 1) PYTANIA — numeracja farm-XX-NNN liczona od realnego maksa w bazie
WITH new_rows (seq, topic_id, qtext, opts, correct, expl, subtheme) AS (
 VALUES
  (1, 'FARM-17',
   'Prawdziwe o biguanidach (np. metformina):',
   '[{"id": "a", "text": "nasilają wychwyt i metabolizm glukozy w mięśniach szkieletowych"}, {"id": "b", "text": "zwiększają syntezę glukozy w wątrobie"}, {"id": "c", "text": "zwiększają utlenianie kwasów tłuszczowych"}, {"id": "d", "text": "zwiększają wchłanianie cukrów w przewodzie pokarmowym"}, {"id": "e", "text": "wszystkie fałszywe"}]'::jsonb,
   'a',
   $E$**Metformina** aktywuje **AMPK** w hepatocytach i miocytach, co **zwiększa obwodowy wychwyt i utylizację glukozy** w mięśniach szkieletowych oraz **hamuje glukoneogenezę wątrobową** (B jest fałszywe — odwrotnie). Hamuje też **utlenianie kwasów tłuszczowych** (C fałsz) i **zmniejsza wchłanianie glukozy** z jelit (D fałsz). Nie powoduje hipoglikemii w monoterapii. Działanie niepożądane: **kwasica mleczanowa** przy niewydolności nerek. Lek pierwszego rzutu w **DM2**.$E$,
   'doustne leki przeciwcukrzycowe'),
  (2, 'FARM-01',
   'Zjawisko utraty wrażliwości na lek w przypadku jego częstego podawania, charakterystyczne dla leków o pośrednim mechanizmie działania, to:',
   '[{"id": "a", "text": "tolerancja"}, {"id": "b", "text": "tachyfilaksja"}, {"id": "c", "text": "idiosynkrazja"}, {"id": "d", "text": "kumulacja"}, {"id": "e", "text": "nadwrażliwość na lek"}]'::jsonb,
   'b',
   $E$**Tachyfilaksja** to **szybki spadek odpowiedzi** na lek po kilku kolejnych dawkach, klasyczny dla leków o **pośrednim mechanizmie** — np. **efedryna, tyramina, amfetamina** uwalniających noradrenalinę z zakończeń presynaptycznych (wyczerpanie pęcherzyków). **Tolerancja** rozwija się wolno, przez tygodnie (np. opioidy). **Idiosynkrazja** to nietypowa, genetycznie uwarunkowana reakcja (np. niedobór G6PD). **Kumulacja** = wzrost stężenia przy powtarzanym dawkowaniu, gdy interwał < 4–5× t½.$E$,
   'tolerancja i tachyfilaksja'),
  (3, 'FARM-07',
   'Lek antyarytmiczny dyzopiramid, blokuje kanały sodowe, oddysocjowuje pośrednio szybko — do jakiej klasy leków antyarytmicznych należy?',
   '[{"id": "a", "text": "Ia"}, {"id": "b", "text": "Ib"}, {"id": "c", "text": "Ic"}, {"id": "d", "text": "II"}, {"id": "e", "text": "IV"}]'::jsonb,
   'a',
   $E$**Dyzopiramid** należy do klasy **Ia** wraz z **chinidyną i prokainamidem**. Blokery **kanału Na⁺** o **pośredniej kinetyce dysocjacji**, wydłużają potencjał czynnościowy i **QT** (blokują też K⁺). **Ib** (lidokaina, meksyletyna) — szybka dysocjacja, skraca PCz. **Ic** (flekainid, propafenon) — wolna dysocjacja, bez wpływu na PCz. Dyzopiramid ma silne działanie **antymuskarynowe** (suchość, retencja moczu, jaskra) oraz **ujemne inotropowe** — ostrożnie w HF. Klasa **II** to BB, **III** (amiodaron, sotalol) — bloker K⁺, **IV** to non-DHP CCB.$E$,
   'klasyfikacja Vaughana-Williamsa'),
  (4, 'FARM-05',
   'Antagonista receptora adenozynowego P2Y12:',
   '[{"id": "a", "text": "ASA"}, {"id": "b", "text": "prasugrel"}, {"id": "c", "text": "tirofiban"}, {"id": "d", "text": "streptokinaza"}, {"id": "e", "text": "brak prawidłowej"}]'::jsonb,
   'b',
   $E$**Prasugrel** to tienopirydyna, **nieodwracalny antagonista P2Y12** (podobnie klopidogrel, tikagrelor — ten ostatni odwracalny). Blokada P2Y12 hamuje **ADP-zależną aktywację płytek** i ekspresję GPIIb/IIIa. **ASA** hamuje **COX-1** (TXA2). **Tirofiban** to bloker **GPIIb/IIIa**. **Streptokinaza** to fibrynolityk. Prasugrel silniejszy od klopidogrelu i mniej zależny od polimorfizmów **CYP2C19**, ale większe ryzyko krwawień — **przeciwwskazany po udarze/TIA**, ostrożnie >75 r.ż. i <60 kg.$E$,
   'leki przeciwpłytkowe'),
  (5, 'FARM-01',
   'Sytuację, kiedy antagonista łączy się z tym samym miejscem wiązania na receptorze co agonista, ale dysocjuje bardzo powoli, co powoduje, że podanie agonisty nie wywołuje zmian w wiązaniu antagonisty, nazywamy:',
   '[{"id": "a", "text": "odwracalnym antagonizmem kompetycyjnym"}, {"id": "b", "text": "odwrotnym agonizmem"}, {"id": "c", "text": "antagonizmem chemicznym"}, {"id": "d", "text": "nieodwracalnym antagonizmem kompetycyjnym"}, {"id": "e", "text": "brak prawidłowej"}]'::jsonb,
   'd',
   $E$**Nieodwracalny antagonizm kompetycyjny** (pseudoirreversible) — ten sam **ortosteryczny** punkt wiązania co agonista, ale wiązanie kowalencyjne lub bardzo wolna dysocjacja. Zwiększenie dawki agonisty **nie przywraca** maksymalnej odpowiedzi (obniża **Emax**). Przykład: **fenoksybenzamina** (α1, guz chromochłonny), **aspiryna** na COX-1. Antagonizm odwracalny przesuwa krzywą w prawo bez zmiany Emax. **Odwrotny agonizm** = stabilizacja stanu nieaktywnego receptora.$E$,
   'typy antagonizmu receptorowego'),
  (6, 'FARM-15',
   'Lek, który można podawać doustnie, by złagodzić podrażnienie żołądka podczas terapii NLPZ:',
   '[{"id": "a", "text": "metoprolol"}, {"id": "b", "text": "probenecid"}, {"id": "c", "text": "mizoprostol"}, {"id": "d", "text": "mepakryna"}, {"id": "e", "text": "metamizol"}]'::jsonb,
   'c',
   $E$**Mizoprostol** to **analog PGE1** — uzupełnia niedobór prostaglandyn powstający przy blokadzie **COX-1** przez NLPZ. **Hamuje wydzielanie HCl**, zwiększa wydzielanie śluzu i wodorowęglanów, poprawia ukrwienie błony śluzowej. Stosowany w profilaktyce **wrzodów polekowych**. Przeciwwskazany w ciąży (silnie kurczy macicę). Alternatywą gastroprotekcji są **IPP** (omeprazol). Probenecid — dna, mepakryna — przeciwpierwotniakowy, metamizol — analgetyk.$E$,
   'gastroprotekcja przy NLPZ'),
  (7, 'FARM-06',
   'Eplerenon — do jakiej grupy leków należy?',
   '[{"id": "a", "text": "diuretyków osmotycznych"}, {"id": "b", "text": "antagonistów aldosteronu"}, {"id": "c", "text": "tiazydów"}, {"id": "d", "text": "diuretyków pętlowych"}, {"id": "e", "text": "inhibitorów anhydrazy węglanowej"}]'::jsonb,
   'b',
   $E$**Eplerenon** to **selektywny antagonista receptora mineralokortykoidowego (MRA)**, analog spironolaktonu, ale bez powinowactwa do receptorów androgenowych i progesteronowych — **brak ginekomastii**. Blokuje działanie **aldosteronu** w kanaliku zbiorczym → diureza z oszczędzaniem K⁺. Wskazania: **HF z obniżoną EF**, **post-MI**, oporne nadciśnienie. Działanie niepożądane: **hiperkaliemia**. Spironolakton dodatkowo w pierwotnym hiperaldosteronizmie i marskości.$E$,
   'diuretyki oszczędzające potas'),
  (8, 'FARM-10',
   'Które leki należą do przeciwpadaczkowych?',
   '[{"id": "a", "text": "fenytoina"}, {"id": "b", "text": "gabapentyna"}, {"id": "c", "text": "karbamazepina"}, {"id": "d", "text": "wigabatryna"}, {"id": "e", "text": "wszystkie prawidłowe"}]'::jsonb,
   'e',
   $E$Wszystkie wymienione są **lekami przeciwpadaczkowymi**. **Fenytoina** i **karbamazepina** — blokery **kanałów Na⁺**, napady ogniskowe i toniczno-kloniczne. **Gabapentyna** — wiąże podjednostkę **α2δ kanału Ca²⁺**, też ból neuropatyczny. **Wigabatryna** — **nieodwracalny inhibitor GABA-transaminazy**, zwiększa GABA; stosowana w napadach zgięciowych (zespół Westa), ryzyko **uszkodzenia pola widzenia**. Karbamazepina jest silnym **induktorem CYP3A4**.$E$,
   'leki przeciwpadaczkowe'),
  (9, 'FARM-06',
   'Które z leków mogą powodować hiperkaliemię?',
   '[{"id": "a", "text": "diuretyki pętlowe"}, {"id": "b", "text": "spironolakton"}, {"id": "c", "text": "ACEI"}, {"id": "d", "text": "B i C prawidłowe"}, {"id": "e", "text": "wszystkie prawidłowe"}]'::jsonb,
   'd',
   $E$**Spironolakton** blokuje **MR** w kanaliku zbiorczym → retencja K⁺, **hiperkaliemia**. **ACEI** (i ARB) hamują wydzielanie aldosteronu → również **hiperkaliemia**, zwłaszcza w skojarzeniu z MRA lub przy upośledzonej funkcji nerek. **Diuretyki pętlowe** (furosemid) i **tiazydy** powodują **HIPOkaliemię** — zwiększają wydzielanie K⁺ w kanaliku zbiorczym. Klasyczne skojarzenie ryzyka: **ACEI + spironolakton + NLPZ** = "potrójne uderzenie".$E$,
   'zaburzenia elektrolitowe polekowe'),
  (10, 'FARM-07',
   'Lek stosowany w dławicy opornej na leczenie, agonista kanałów K-ATP, donor NO:',
   '[{"id": "a", "text": "hydralazyna"}, {"id": "b", "text": "aliskiren"}, {"id": "c", "text": "moksonidyna"}, {"id": "d", "text": "kaptopril"}, {"id": "e", "text": "nikorandil"}]'::jsonb,
   'e',
   $E$**Nikorandil** ma **podwójny mechanizm**: jest **aktywatorem kanałów K-ATP** (hiperpolaryzacja, rozszerzenie tętniczek) i **donorem NO** (rozszerzenie żył przez **cGMP**) — działa więc na pre- i postload. Stosowany w **dławicy opornej** na azotany/BB/CCB. Działanie niepożądane: bóle głowy, **owrzodzenia** śluzówek (jamy ustnej, GI). **Hydralazyna** — rozszerza tętniczki (mech. niejasny). **Aliskiren** — inhibitor reniny. **Moksonidyna** — agonista I1.$E$,
   'leki w dławicy opornej'),
  (11, 'FARM-16',
   'Do działań niepożądanych GKS stosowanych ogólnie zaliczamy:',
   '[{"id": "a", "text": "obrzęki"}, {"id": "b", "text": "skłonność do krwawień"}, {"id": "c", "text": "osłabienie odpowiedzi organizmu na infekcje"}, {"id": "d", "text": "otyłość typu Cushinga"}, {"id": "e", "text": "wszystkie prawidłowe"}]'::jsonb,
   'e',
   $E$**GKS systemowe** dają pełen **jatrogenny zespół Cushinga**: **otyłość centralna**, twarz księżycowata, bawoli kark, **obrzęki** (efekt mineralokortykoidowy → retencja Na⁺/H₂O), **immunosupresja** (zwiększona podatność na infekcje, reaktywacja gruźlicy). **Skłonność do krwawień** wynika z **atrofii skóry**, kruchości naczyń i wrzodów GI (zwłaszcza z NLPZ). Inne: **osteoporoza**, hiperglikemia, miopatia, jaskra, zaburzenia psychiczne, **supresja osi HPA**.$E$,
   'glikokortykosteroidy - działania niepożądane'),
  (12, 'FARM-09',
   'Wskaż benzodiazepinę krótkodziałającą podawaną doustnie:',
   '[{"id": "a", "text": "midazolam"}, {"id": "b", "text": "lorazepam"}, {"id": "c", "text": "diazepam"}, {"id": "d", "text": "chlordiazepoksyd"}, {"id": "e", "text": "brak prawidłowej"}]'::jsonb,
   'a',
   $E$**Midazolam** ma najkrótszy **t½ ≈ 1,5–2,5 h** wśród wymienionych — krótkodziałający. Mimo że dominuje droga **i.v./i.m.** (premedykacja, sedacja proceduralna), dostępna jest też **forma doustna** (tabletki, syrop — premedykacja dzieci). **Lorazepam** i **diazepam** — średnio/długodziałające (diazepam ma aktywne metabolity, t½ łączny do 100 h). **Chlordiazepoksyd** — długodziałający (alkoholowy zespół abstynencyjny). Midazolam silnie metabolizowany przez **CYP3A4**.$E$,
   'benzodiazepiny'),
  (13, 'FARM-08',
   'Jakie leki stosuje się w złośliwym zespole neuroleptycznym?',
   '[{"id": "a", "text": "biperyden i amantadynę"}, {"id": "b", "text": "dantrolen i bromokryptynę"}, {"id": "c", "text": "dantrolen i atropinę"}, {"id": "d", "text": "diazepam i biperyden"}, {"id": "e", "text": "amantadynę i atropinę"}]'::jsonb,
   'b',
   $E$**Złośliwy zespół neuroleptyczny (NMS)** — sztywność mięśniowa, hipertermia, zaburzenia autonomiczne, ↑CPK, po neuroleptykach (blokada **D2**). Leczenie: odstawienie neuroleptyku + **dantrolen** (bloker uwalniania **Ca²⁺ z RyR1** w mięśniach — przerywa sztywność i hipertermię, jak w hipertermii złośliwej) + **bromokryptyna** (agonista **D2** — przywraca neurotransmisję dopaminergiczną). Alternatywą bromokryptyny bywa amantadyna. **BZD** wspomagająco na pobudzenie.$E$,
   'złośliwy zespół neuroleptyczny'),
  (14, 'FARM-15',
   'Wskaż leki o działaniu przeciwwymiotnym:',
   '[{"id": "a", "text": "cynaryzyna i aprepitant"}, {"id": "b", "text": "hioscyna i nabilon"}, {"id": "c", "text": "ondansetron i metoklopramid"}, {"id": "d", "text": "A, B i C prawidłowe"}, {"id": "e", "text": "brak prawidłowej"}]'::jsonb,
   'd',
   $E$Wszystkie wymienione mają działanie **przeciwwymiotne** różnymi mechanizmami. **Cynaryzyna** — H1-bloker (choroba lokomocyjna). **Aprepitant** — antagonista **NK1** (wymioty po chemioterapii). **Hioscyna** (skopolamina) — antymuskarynowy (kinetozy). **Nabilon** — agonista **CB1** (wymioty oporne po chemio). **Ondansetron** — antagonista **5-HT3** (chemio, pooperacyjne). **Metoklopramid** — antagonista **D2** + agonista 5-HT4 (prokinetyk, ryzyko objawów pozapiramidowych).$E$,
   'leki przeciwwymiotne')
),
maxes AS (
  SELECT topic_id,
         COALESCE(MAX( (regexp_match(id, '([0-9]+)$'))[1]::int ), 0) AS mx
    FROM public.questions
   WHERE topic_id IN ('FARM-01', 'FARM-05', 'FARM-06', 'FARM-07', 'FARM-08', 'FARM-09', 'FARM-10', 'FARM-15', 'FARM-16', 'FARM-17')
   GROUP BY topic_id
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   subtheme_label, batch_label, source_exam)
SELECT
  n.topic_id || '-' || LPAD(
    ( COALESCE(m.mx,0)
      + ROW_NUMBER() OVER (PARTITION BY n.topic_id ORDER BY n.seq) )::text, 3, '0'),
  n.topic_id, n.qtext, n.opts, n.correct, n.expl,
  n.subtheme, 'e_farm_lek_2022/2', 'FARMA SUM 2022 LEKARSKI II termin'
FROM new_rows n
LEFT JOIN maxes m ON m.topic_id = n.topic_id;

-- 2) Przelicz question_count dla dotkniętych tematów
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id IN ('FARM-01', 'FARM-05', 'FARM-06', 'FARM-07', 'FARM-08', 'FARM-09', 'FARM-10', 'FARM-15', 'FARM-16', 'FARM-17')
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
