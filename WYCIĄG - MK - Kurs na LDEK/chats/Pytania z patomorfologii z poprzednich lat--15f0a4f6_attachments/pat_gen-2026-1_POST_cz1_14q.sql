-- ============================================================
-- BATCH: gen-2026-1  ·  stoma-patologia  ·  PAT-POST (Zmiany postępowe)
-- CZĘŚĆ 1/2 — 14 nowych pytań (pat-post-036 … pat-post-049)
-- Author: Claude            Date: 2026-06-12
-- Źródło: Skrypt SUM "Podstawy patomorfologii", rozdz. IV (Kiczmer, Drozdzowska).
-- batch_label = 'gen-2026-1'. source_code = lokalny NR (1-14).
-- NUMERACJA ID kontynuuje po stanie bazy (PAT-POST max = 035) → start 036.
-- ROZPISKA Ćw. IV pokryta: ziarninowanie, rozrost endometrium, rozrost stercza, nadżerka szyjki, miażdżyca (cz.2).
-- DYSTRAKTORY: część celowo różni się od poprawnej o JEDEN niuans (anaplazja/kataplazja, DHT/testosteron,
--   rozrost prosty/złożony, receptory α1/β) — uczy precyzji i logiki.
-- PROCES: correct = faktyczne miejsce poprawnej treści (walidacja merytoryczna correct↔wyjaśnienie).
-- Walidacja: klucz ~równy, poprawna nigdy najdłuższa, brak sekwencji, zero duplikatów z 35 POST.
-- ============================================================

INSERT INTO public.topics (id, subject_id, name, display_order, question_count) VALUES
  ('PAT-POST', 'stoma-patologia', 'Zmiany postępowe', 3, 0)
ON CONFLICT (id) DO UPDATE SET
  subject_id    = EXCLUDED.subject_id,
  name          = EXCLUDED.name,
  display_order = EXCLUDED.display_order;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   theme_label, subtheme_label, batch_label, source_code) VALUES

('pat-post-036', 'PAT-POST',
 'Przełyk Barretta jest klasycznym przykładem metaplazji polegającej na zastąpieniu:',
 '[
     {"id":"a","text":"nabłonka gruczołowego żołądka nabłonkiem wielowarstwowym płaskim przełyku"},
     {"id":"b","text":"nabłonka wielowarstwowego płaskiego przełyku nabłonkiem gruczołowym typu żołądkowego"},
     {"id":"c","text":"nabłonka migawkowego oskrzeli nabłonkiem wielowarstwowym płaskim"},
     {"id":"d","text":"nabłonka przejściowego pęcherza nabłonkiem gruczołowym"},
     {"id":"e","text":"nabłonka jednowarstwowego walcowatego jelita nabłonkiem płaskim"}
   ]'::jsonb,
 'b',
 $E$**Przełyk Barretta** to metaplazja gruczołowa w dolnej części przełyku – **nabłonek wielowarstwowy płaski przełyku zostaje zastąpiony nabłonkiem gruczołowym typu żołądkowego** pod wpływem drażnienia kwasem żołądkowym, najczęściej na tle choroby refluksowej. Zwróć uwagę na kierunek przemiany: to płaski ustępuje gruczołowemu, a nie odwrotnie. Barrett jest istotny klinicznie, bo zwiększa ryzyko gruczolakoraka przełyku.$E$,
 NULL, NULL, 'gen-2026-1', '1'),

('pat-post-037', 'PAT-POST',
 'Metaplazja płaskonabłonkowa nabłonka dróg oddechowych rozwija się typowo:',
 '[
     {"id":"a","text":"u przewlekłych palaczy tytoniu"},
     {"id":"b","text":"w przebiegu choroby refluksowej przełyku"},
     {"id":"c","text":"u kobiet w okresie okołomenopauzalnym"},
     {"id":"d","text":"w następstwie długotrwałej stymulacji estrogenami"},
     {"id":"e","text":"u mężczyzn po 50. roku życia"}
   ]'::jsonb,
 'a',
 $E$**Metaplazja płaskonabłonkowa** w drogach oddechowych rozwija się typowo **u przewlekłych palaczy tytoniu** – wielorzędowy nabłonek migawkowy zostaje zastąpiony bardziej odpornym nabłonkiem wielowarstwowym płaskim. Podobna metaplazja może dotyczyć pęcherza moczowego. Refluks i estrogeny wiążą się z innymi metaplazjami i rozrostami, a nie z drogami oddechowymi.$E$,
 NULL, NULL, 'gen-2026-1', '2'),

('pat-post-038', 'PAT-POST',
 'Anaplazja to pojawienie się w tkance komórek:',
 '[
     {"id":"a","text":"przypominających tkankę macierzystą, lecz czynnościowo niezróżnicowanych"},
     {"id":"b","text":"nieprzypominających tkanki macierzystej, morfologicznie i czynnościowo niezróżnicowanych"},
     {"id":"c","text":"morfologicznie odmiennych, lecz dojrzałych i prawidłowo zróżnicowanych"},
     {"id":"d","text":"identycznych z macierzystymi, o zwiększonej liczbie i prawidłowej funkcji"},
     {"id":"e","text":"dojrzałych, lecz pochodzących z zupełnie innego listka zarodkowego"}
   ]'::jsonb,
 'b',
 $E$**Anaplazja** oznacza pojawienie się komórek **nieprzypominających tkanki macierzystej**, **morfologicznie i czynnościowo niezróżnicowanych** – cecha typowa dla nowotworów złośliwych. Uważaj na subtelną różnicę: w **kataplazji** komórki wciąż *przypominają* tkankę macierzystą, lecz są czynnościowo niezróżnicowane, a w **metaplazji** są odmienne, ale dojrzałe i zróżnicowane. Decyduje stopień zachowania podobieństwa i dojrzałości.$E$,
 NULL, NULL, 'gen-2026-1', '3'),

('pat-post-039', 'PAT-POST',
 'Kataplazja różni się od anaplazji tym, że pojawiające się komórki:',
 '[
     {"id":"a","text":"przypominają tkankę macierzystą, choć są czynnościowo niezróżnicowane"},
     {"id":"b","text":"w ogóle nie przypominają tkanki macierzystej i są niezróżnicowane"},
     {"id":"c","text":"są w pełni dojrzałe i prawidłowo pełnią swoją funkcję"},
     {"id":"d","text":"należą do zupełnie innego, dojrzałego typu nabłonka"},
     {"id":"e","text":"wykazują wyłącznie zwiększoną liczbę bez zmian jakościowych"}
   ]'::jsonb,
 'a',
 $E$W **kataplazji** komórki **przypominają tkankę macierzystą**, lecz są **czynnościowo niezróżnicowane** – to właśnie zachowane podobieństwo morfologiczne odróżnia ją od **anaplazji**, w której komórki tkanki macierzystej w ogóle nie przypominają. Obie dotyczą zaburzeń różnicowania i dojrzewania, w przeciwieństwie do metaplazji, gdzie komórki są dojrzałe. Niuans tkwi w słowie „przypominają”.$E$,
 NULL, NULL, 'gen-2026-1', '4'),

('pat-post-040', 'PAT-POST',
 'Pierwsza faza ziarninowania (3–5 dni) charakteryzuje się przede wszystkim:',
 '[
     {"id":"a","text":"zanikiem naczyń włosowatych i wytworzeniem dojrzałej blizny"},
     {"id":"b","text":"pączkowaniem naczyń włosowatych i produkcją włókien kolagenowych"},
     {"id":"c","text":"pojawieniem się granulocytów i monocytów oraz uprzątaniem mas martwiczych przez makrofagi"},
     {"id":"d","text":"obkurczaniem rany przez miofibroblasty i pełną epitelizacją"},
     {"id":"e","text":"nawarstwianiem komórek gruczołowych ułożonych plecami do siebie"}
   ]'::jsonb,
 'c',
 $E$**Faza I ziarninowania** (3–5 dni) to faza zapalna: w miejscu ubytku pojawia się skrzep, a następnie **granulocyty i monocyty**, po czym **makrofagi uprzątają (upłynniają) masy martwicze**. Dopiero w fazie II dochodzi do pączkowania naczyń i produkcji kolagenu, a w fazie III – do zaniku naczyń i wytworzenia blizny. Kolejność faz odzwierciedla przejście od zapalenia, przez angiogenezę, do bliznowacenia.$E$,
 NULL, NULL, 'gen-2026-1', '5'),

('pat-post-041', 'PAT-POST',
 'Gojenie przez ziarninowanie (zrost wtórny), w odróżnieniu od rychłozrostu, dotyczy ran:',
 '[
     {"id":"a","text":"małych, czystych, o przylegających do siebie brzegach"},
     {"id":"b","text":"ciętych, zaopatrzonych chirurgicznie szwem"},
     {"id":"c","text":"rozległych lub zakażonych, z ubytkiem tkanki"},
     {"id":"d","text":"powierzchownych, nieprzekraczających błony podstawnej naskórka"},
     {"id":"e","text":"gojących się bez tworzenia jakiejkolwiek blizny"}
   ]'::jsonb,
 'c',
 $E$**Gojenie przez ziarninowanie (zrost wtórny)** dotyczy ran **rozległych lub zakażonych, z ubytkiem tkanki**, których brzegi nie przylegają. Wymaga intensywnego wrastania ziarniny od brzegów, obkurczania rany przez miofibroblasty i tworzenia rozległej blizny. **Rychłozrost (zrost pierwotny)** zachodzi natomiast w ranach małych, czystych, o zbliżonych brzegach (cięte, zszyte). Rozległość i czystość rany decydują o typie gojenia.$E$,
 NULL, NULL, 'gen-2026-1', '6'),

('pat-post-042', 'PAT-POST',
 'Bezpośrednim mediatorem rozrostu gruczołu krokowego jest:',
 '[
     {"id":"a","text":"testosteron"},
     {"id":"b","text":"dihydrotestosteron"},
     {"id":"c","text":"estradiol"},
     {"id":"d","text":"progesteron"},
     {"id":"e","text":"kortyzol"}
   ]'::jsonb,
 'b',
 $E$Bezpośrednim mediatorem rozrostu stercza jest **dihydrotestosteron (DHT)**, syntetyzowany z **testosteronu** w komórkach gruczołu. To subtelna pułapka: choć androgenem wyjściowym jest testosteron, to dopiero jego pochodna DHT bezpośrednio stymuluje proliferację komórek gruczołowych. Rozrost ujawnia się u mężczyzn po 50. roku życia i utrudnia odpływ moczu.$E$,
 NULL, NULL, 'gen-2026-1', '7'),

('pat-post-043', 'PAT-POST',
 'Które stwierdzenie dotyczące rozrostu gruczołowo-mięśniowego stercza jest PRAWDZIWE?',
 '[
     {"id":"a","text":"jest bezpośrednim stanem przedrakowym dla raka stercza"},
     {"id":"b","text":"nie jest stanem przedrakowym dla raka stercza"},
     {"id":"c","text":"zawsze przekształca się w raka w ciągu kilku lat"},
     {"id":"d","text":"dotyczy wyłącznie mężczyzn przed 30. rokiem życia"},
     {"id":"e","text":"jest skutkiem niedoboru androgenów w starszym wieku"}
   ]'::jsonb,
 'b',
 $E$**Rozrost gruczołowo-mięśniowy stercza NIE jest stanem przedrakowym** dla raka stercza – to częsta, łagodna zmiana związana z wiekiem (do 90% mężczyzn pod koniec 8. dekady). Wynika z **nadmiaru**, a nie niedoboru androgenów (mediatorem jest DHT), i prowadzi do podpęcherzowej przeszkody w odpływie moczu oraz wtórnego przerostu mięśniówki pęcherza. Brak związku z rakiem ma znaczenie kliniczne i diagnostyczne.$E$,
 NULL, NULL, 'gen-2026-1', '8'),

('pat-post-044', 'PAT-POST',
 'Skurcz mięśniówki w okolicy szyi pęcherza i sterczowej części cewki, nasilający objawy rozrostu stercza, zależy od pobudzenia receptorów:',
 '[
     {"id":"a","text":"α1-adrenergicznych"},
     {"id":"b","text":"β2-adrenergicznych"},
     {"id":"c","text":"muskarynowych M3"},
     {"id":"d","text":"nikotynowych"},
     {"id":"e","text":"histaminowych H1"}
   ]'::jsonb,
 'a',
 $E$Objawy rozrostu stercza nasila skurcz mięśniówki gładkiej zależny od receptorów **α1-adrenergicznych** – stąd stosowanie α1-blokerów w leczeniu objawowym. Receptory β-adrenergiczne działają przeciwnie (rozkurcz), a receptory muskarynowe dotyczą wypieracza pęcherza. Komponent dynamiczny (skurcz mięśniówki) dokłada się do komponentu mechanicznego (masa rozrośniętego gruczołu).$E$,
 NULL, NULL, 'gen-2026-1', '9'),

('pat-post-045', 'PAT-POST',
 'Rozrost gruczołowy endometrium jest przede wszystkim wynikiem:',
 '[
     {"id":"a","text":"długotrwałej, niezrównoważonej stymulacji estrogenami"},
     {"id":"b","text":"przewlekłego niedoboru estrogenów po menopauzie"},
     {"id":"c","text":"nadmiaru progesteronu w fazie lutealnej cyklu"},
     {"id":"d","text":"bezpośredniego działania dihydrotestosteronu"},
     {"id":"e","text":"przewlekłego zakażenia wirusem HPV typu 16"}
   ]'::jsonb,
 'a',
 $E$Rozrost endometrium wynika z **długotrwałej stymulacji estrogenami** niezrównoważonej progesteronem – np. w guzach hormonalnie czynnych, przetrwałym pęcherzyku Graafa, leczeniu estrogenami czy otyłości (tkanka tłuszczowa przekształca prekursory steroidowe w estrogeny). Objawia się patologicznym krwawieniem, najczęściej okołomenopauzalnym. To estrogeny, nie ich niedobór, są czynnikiem napędzającym proliferację.$E$,
 NULL, NULL, 'gen-2026-1', '10'),

('pat-post-046', 'PAT-POST',
 'Cechą mikroskopową rozrostu złożonego endometrium (w odróżnieniu od prostego) jest to, że gruczoły:',
 '[
     {"id":"a","text":"są zawsze rozdzielone obfitym podścieliskiem"},
     {"id":"b","text":"leżą gęsto „plecy w plecy”, niemal bez podścieliska między nimi"},
     {"id":"c","text":"zanikają, ustępując miejsca tkance tłuszczowej"},
     {"id":"d","text":"ulegają metaplazji płaskonabłonkowej na całej powierzchni"},
     {"id":"e","text":"są wyścielone nabłonkiem migawkowym wielorzędowym"}
   ]'::jsonb,
 'b',
 $E$W **rozroście złożonym** cewki gruczołowe leżą **gęsto „plecy w plecy” (back to back), niemal bez podścieliska** je rozdzielającego, z nawarstwianiem komórek i powiększeniem jąder – często z atypią. W **rozroście prostym** gruczoły, choć powiększone i różnokształtne, **pozostają rozdzielone podścieliskiem**. To właśnie zatarcie podścieliska jest kluczowym niuansem różnicującym oba typy i koreluje z ryzykiem nowotworzenia.$E$,
 NULL, NULL, 'gen-2026-1', '11'),

('pat-post-047', 'PAT-POST',
 'Rozrost gruczołowy endometrium Z ATYPIĄ jest stanem przedrakowym dla:',
 '[
     {"id":"a","text":"raka trzonu macicy (endometrium)"},
     {"id":"b","text":"raka szyjki macicy"},
     {"id":"c","text":"raka jajnika"},
     {"id":"d","text":"raka sromu"},
     {"id":"e","text":"raka pochwy"}
   ]'::jsonb,
 'a',
 $E$**Rozrost gruczołowy endometrium z atypią** jest stanem przedrakowym dla **raka trzonu macicy (endometrium)** – ryzyko progresji sięga 20–50%, dlatego leczy się go zwykle chirurgicznie. Rozrost bez atypii niesie niewielkie ryzyko i bywa leczony farmakologicznie. Uwaga na lokalizację: dotyczy trzonu, a nie szyjki macicy, której rak ma inną etiologię (HPV).$E$,
 NULL, NULL, 'gen-2026-1', '12'),

('pat-post-048', 'PAT-POST',
 'Nadżerka gruczołowa szyjki macicy (ectropion) polega na tym, że:',
 '[
     {"id":"a","text":"nabłonek wielowarstwowy płaski tarczy szyjki zostaje zastąpiony nabłonkiem gruczołowym kanału"},
     {"id":"b","text":"nabłonek gruczołowy kanału zostaje zastąpiony nabłonkiem wielowarstwowym płaskim tarczy"},
     {"id":"c","text":"cała tarcza szyjki ulega martwicy serowatej z owrzodzeniem"},
     {"id":"d","text":"nabłonek tarczy szyjki ulega rogowaceniu i złuszczaniu"},
     {"id":"e","text":"w tarczy szyjki pojawiają się ogniska raka płaskonabłonkowego"}
   ]'::jsonb,
 'a',
 $E$**Ectropion (nadżerka gruczołowa)** to zastąpienie **nabłonka wielowarstwowego płaskiego** tarczy szyjki **nabłonkiem gruczołowym kanału** – makroskopowo daje czerwoną obwódkę wokół ujścia zewnętrznego, a w istocie jest przykładem metaplazji. Gojenie (epidermizacja) przywraca nabłonek płaski, pozostawiając torbielki Nabotha. Kierunek przemiany jest tu odwrotny niż w przełyku Barretta.$E$,
 NULL, NULL, 'gen-2026-1', '13'),

('pat-post-049', 'PAT-POST',
 'Które stwierdzenia o nadżerce gruczołowej szyjki macicy są PRAWDZIWE?
1. jest w istocie przykładem metaplazji nabłonków
2. nie jest stanem przedrakowym dla raka szyjki macicy
3. po wygojeniu (epidermizacji) mogą pozostać torbielki Nabotha
4. jest bezpośrednim stanem przedrakowym dla raka płaskonabłonkowego szyjki',
 '[
     {"id":"a","text":"tylko 1 i 4"},
     {"id":"b","text":"tylko 2 i 3"},
     {"id":"c","text":"1, 2 i 3"},
     {"id":"d","text":"tylko 3 i 4"},
     {"id":"e","text":"wszystkie cztery"}
   ]'::jsonb,
 'c',
 $E$Prawdziwe są stwierdzenia **1, 2 i 3**: ectropion jest przykładem metaplazji nabłonków (1), **nie jest** stanem przedrakowym raka szyjki (2), a po epidermizacji mogą pozostać torbielki Nabotha (3). Fałszywe jest **4** – wprost zaprzecza stwierdzeniu 2, gdyż nadżerka gruczołowa nie stanowi stanu przedrakowego. To częsta pułapka, bo „nadżerka” brzmi groźnie, a jest zmianą łagodną.$E$,
 NULL, NULL, 'gen-2026-1', '14');

-- PRZELICZ LICZNIK PAT-POST (idempotentnie, is_active=true)
UPDATE public.topics t SET question_count = sub.cnt FROM (
    SELECT topic_id, COUNT(*) AS cnt FROM public.questions
    WHERE topic_id = 'PAT-POST' AND is_active = true GROUP BY topic_id
  ) sub WHERE t.id = sub.topic_id;
