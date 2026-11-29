-- Import arkusza CEM: LDEP wrzesien 2008, stomatologia zachowawcza
-- Wygenerowane skryptem gen_cem_sql.py z zach-ldep08w.txt (walidacja: OK)
-- Pytania trafiaja do POCZEKALNI. Mapowanie na tematy = panel /admin/cem/inbox.

BEGIN;

-- 1. sesja egzaminacyjna
INSERT INTO public.cem_sessions (id, product, short_code, label, ordinal, held_on, total_questions, is_published)
VALUES ($S$ldep-2008-w$S$, $S$ldew$S$, $S$ldep08w$S$, $S$LDEP wrzesień 2008$S$, NULL, NULL, 0, false)
ON CONFLICT (id) DO UPDATE SET label = EXCLUDED.label;

-- 2. poczekalnia przedmiotu (idempotentnie, gdyby seed jeszcze nie wszedl)
INSERT INTO public.topics (id, subject_id, display_order, name, question_count, is_inbox)
VALUES ($S$INBOX--ldew-stomatologia-zachowawcza$S$, $S$ldew-stomatologia-zachowawcza$S$, -1, $S$Do przypisania (CEM)$S$, 0, true)
ON CONFLICT (id) DO UPDATE SET is_inbox = true;

-- 3. pytania

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-001$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$W przypadku planowania powtórnego leczenia endodontycznego zęba 26 z przewlekłym zaostrzonym zapaleniem tkanek okołowierzchołkowych, należy zastosować zgodnie z zaleceniami Amerykańskiego Towarzystwa Kardiologicznego zapobiegawczo przed zabiegiem:$Q$,
  $O${"a": "500 mg amoksycyliny", "b": "100 mg amoksycyliny", "c": "600 mg klindamycyny", "d": "300 mg klindamycyny", "e": "250 mg metronidazolu"}$O$::jsonb,
  $S$c$S$,
  $E$Profilaktyka infekcyjnego zapalenia wsierdzia przed zabiegami stomatologicznymi polega na podaniu pojedynczej dawki antybiotyku na 30–60 minut przed zabiegiem. Schematem podstawowym jest amoksycylina 2 g doustnie, a u pacjentów uczulonych na penicyliny stosowano klindamycynę 600 mg. Spośród podanych dawek tylko klindamycyna 600 mg odpowiada dawce profilaktycznej. Amoksycylina 500 mg i 100 mg jest wielokrotnie niższa od wymaganych 2 g, klindamycyna 300 mg to połowa dawki skutecznej, a metronidazol nie obejmuje swoim spektrum paciorkowców jamy ustnej, które są głównym celem tej profilaktyki.

**Uwaga aktualizacyjna:** w wytycznych AHA z 2021 roku klindamycynę wycofano z zalecanych schematów ze względu na profil działań niepożądanych; u osób uczulonych stosuje się dziś cefaleksynę, azytromycynę, klarytromycynę lub doksycyklinę. Klucz odpowiada stanowi wiedzy z roku, w którym zadanie powstało.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$1$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, false
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-002$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Wskaż fałszywą odpowiedź dotyczącą działania Ca(OH)2 w kanale korzeniowym:$Q$,
  $O${"a": "przyspiesza gojenie zmian tkanek okołowierzchołkowych.", "b": "rozpuszcza martwe tkanki.", "c": "redukuje przesącz płynu wierzchołkowego do kanału.", "d": "zapobiega wzrostowi ziarniny w miejscu perforacji.", "e": "działanie antybakteryjne wodorotlenku wapnia jest długotrwałe i może on pozostawać bez wymiany jako wkładka w kanale 9-12 miesięcy."}$O$::jsonb,
  $S$e$S$,
  $E$Wodorotlenek wapnia wymaga okresowej wymiany. Jego działanie przeciwbakteryjne opiera się na wysokim pH i uwalnianiu jonów hydroksylowych, które są buforowane przez zębinę i płyn tkankowy, więc skuteczność wkładki spada w ciągu tygodni. Pozostawianie tej samej wkładki przez 9–12 miesięcy nie jest postępowaniem zalecanym — przyjmuje się wymianę co 1–3 miesiące, a przy apeksyfikacji odpowiednio częściej. Dodatkowym argumentem jest osłabienie mechaniczne zębiny przy długotrwałym kontakcie z preparatem.

Pozostałe stwierdzenia są prawdziwe: preparat sprzyja gojeniu zmian okołowierzchołkowych przez działanie przeciwzapalne i mineralizujące, rozpuszcza resztki tkanki martwiczej dzięki właściwościom proteolitycznym, ogranicza przesącz z okolicy wierzchołka oraz hamuje wrastanie ziarniny w miejsce perforacji.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$2$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, false
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-003$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Które objawy spośród niżej wymienionych występują w periodontitis acuta serosa?$Q$,
  $O${"a": "ból przy nagryzaniu.", "b": "wrażliwość na opukiwanie.", "c": "brak reakcji miazgi na bodźce.", "d": "brak zmian na zdjęciu rtg, ewentualnie dilatatio spatii periodontii.", "e": "wszystkie wymienione."}$O$::jsonb,
  $S$e$S$,
  $E$Periodontitis acuta serosa, czyli ostre surowicze zapalenie tkanek okołowierzchołkowych, jest następstwem martwicy miazgi i szerzenia się procesu zapalnego poza otwór wierzchołkowy. Wysięk surowiczy gromadzący się w szparze ozębnej unosi ząb w zębodole, co daje ból przy nagryzaniu i wyraźną bolesność opukową. Miazga jest martwa, więc badanie żywotności nie daje reakcji na bodźce termiczne ani elektryczne.

Na tym etapie kość nie zdążyła jeszcze ulec resorpcji, dlatego na zdjęciu rentgenowskim nie ma przejaśnienia przywierzchołkowego — widoczne bywa jedynie poszerzenie szpary ozębnej. Wszystkie wymienione objawy współistnieją więc jednocześnie i tworzą typowy obraz kliniczny tej jednostki.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$3$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, false
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-004$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Najliczniejsze komórki występujące w ozębnej to:$Q$,
  $O${"a": "cementoblasty.", "b": "fibroblasty.", "c": "osteoblasty.", "d": "osteoklasty.", "e": "komórki nabłonkowe."}$O$::jsonb,
  $S$b$S$,
  $E$Ozębna jest tkanką łączną włóknistą o wyjątkowo szybkim obrocie metabolicznym, a jej dominującą populacją komórkową są fibroblasty. Odpowiadają one za ciągłą syntezę i degradację włókien kolagenowych, dzięki czemu więzadło ozębnej stale przebudowuje się pod wpływem sił żucia.

Cementoblasty leżą wyłącznie przy powierzchni cementu korzeniowego, a osteoblasty i osteoklasty przy powierzchni kości wyrostka zębodołowego — każda z tych populacji zajmuje więc wąską strefę graniczną, a nie całą objętość tkanki. Komórki nabłonkowe to resztki Malasseza, nieliczne skupiska pozostałe po pochewce nabłonkowej Hertwiga, spotykane w ozębnej sporadycznie.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$4$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, false
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-005$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Dens evaginatus to ząb:$Q$,
  $O${"a": "stożkowaty.", "b": "wgłobiony.", "c": "guzkowaty.", "d": "wynicowany.", "e": "olbrzymi."}$O$::jsonb,
  $S$d$S$,
  $E$Dens evaginatus polega na uwypukleniu nabłonka narządu szkliwotwórczego na zewnątrz zawiązka, przez co na powierzchni żującej lub podniebiennej powstaje dodatkowy guzek zawierający róg miazgi. W polskim nazewnictwie odpowiada mu określenie ząb wynicowany.

Ząb wgłobiony to dens invaginatus, czyli zjawisko odwrotne — wpuklenie nabłonka do wnętrza zawiązka. Ząb stożkowaty i ząb olbrzymi opisują zaburzenia kształtu i wielkości niezwiązane z ewaginacją. Określenie ząb guzkowaty nie funkcjonuje jako nazwa jednostki chorobowej, choć intuicyjnie kojarzy się z dodatkowym guzkiem i na tym opiera się jego siła jako dystraktora.

Klinicznie dens evaginatus jest istotny, bo starcie lub złamanie guzka odsłania róg miazgi i prowadzi do jej martwicy w zębie wolnym od próchnicy.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$5$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, false
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-006$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Określ częstość występowania braku zawiązków w poszczególnych grupach zębów w kolejności od najczęściej do najrzadziej występujących:
1) drugie przedtrzonowce;
2) kły;
3) boczne zęby sieczne;
4) trzecie zęby trzonowe.$Q$,
  $O${"a": "1,2,3,4.", "b": "2,3,1,4.", "c": "3,2,4,1.", "d": "4,2,1,3.", "e": "4,1,3,2."}$O$::jsonb,
  $S$e$S$,
  $E$Częstość wrodzonego braku zawiązków maleje w kolejności: trzecie zęby trzonowe, drugie zęby przedtrzonowe, boczne zęby sieczne szczęki, kły.

Trzecich trzonowców brakuje najczęściej i właśnie dlatego zwykle wyłącza się je z definicji hipodoncji. Drugie przedtrzonowce, zwłaszcza w żuchwie, są najczęściej brakującym zębem spośród pozostałych. Boczne zęby sieczne szczęki zajmują trzecie miejsce, przy czym zamiast pełnego braku często występuje ich postać czopowata, będąca łagodniejszym wyrazem tego samego zaburzenia rozwojowego. Kły mają najsilniej utrwalony program rozwojowy i ich wrodzony brak należy do rzadkości.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$6$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, true
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-007$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Oblicz frekwencję próchnicy, jeżeli w badanej grupie 80 pacjentów u 64 stwierdzono chorobę próchnicową. Frekwencja próchnicy wynosi:$Q$,
  $O${"a": "0,8%", "b": "1,2%", "c": "125%", "d": "80%", "e": "8%"}$O$::jsonb,
  $S$d$S$,
  $E$Frekwencja próchnicy to odsetek osób w badanej populacji, u których stwierdzono chorobę próchnicową, niezależnie od liczby zajętych zębów. Oblicza się ją dzieląc liczbę osób chorych przez liczebność grupy i mnożąc przez sto: 64 podzielone przez 80 daje 0,8, czyli 80 procent.

Wyniki 0,8 procent i 8 procent to efekt pominięcia lub niepełnego przeliczenia mnożnika. Wartość powyżej stu procent jest z definicji niemożliwa, bo liczba chorych nie może przekroczyć liczebności grupy — ten dystraktor wyłapuje odwrócenie ułamka.

Frekwencji nie należy mylić z intensywnością próchnicy, którą opisuje wskaźnik PUW i która mówi o liczbie zębów przypadających na osobę, a nie o odsetku osób chorych.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$7$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, false
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-008$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Spośród podanych poniżej zdań wybierz prawdziwe stwierdzenie dotyczące rozwojowych wad twardych tkanek zęba:$Q$,
  $O${"a": "wady zębów mlecznych są częściej obserwowane niż zębów stałych.", "b": "do środowiskowych przyczyn wywołujących wady szkliwa i zębiny zaliczamy między innymi ekstrakcje zębów mlecznych i napromienianie.", "c": "czynniki ogólnoustrojowe prowadzące do wad rozwojowych szkliwa i zębiny mogą być genetyczne i wywołują one zmiany w całym uzębieniu.", "d": "określony typ zmiany rozwojowej wywołany może być przez różne czynniki, lecz stopień ciężkości zaburzenia nie zależy od intensywności bodźców patologicznych.", "e": "wrodzone wady serca nie mają wpływu na powstawanie zaburzeń rozwojowych twardych tkanek zęba."}$O$::jsonb,
  $S$c$S$,
  $E$Prawdziwe jest stwierdzenie, że czynniki ogólnoustrojowe prowadzące do wad szkliwa i zębiny mogą mieć podłoże genetyczne, a wtedy zmiany obejmują całe uzębienie. Tak zachowują się amelogenesis imperfecta i dentinogenesis imperfecta, w przeciwieństwie do zaburzeń miejscowych, ograniczonych do pojedynczych zębów.

Wady twardych tkanek częściej dotyczą zębów stałych niż mlecznych, ponieważ korony mleczne mineralizują się głównie w życiu płodowym, w warunkach względnie stabilnych i osłoniętych. Ekstrakcja zęba mlecznego oraz napromienianie uszkadzają konkretny zawiązek i zalicza się je do czynników miejscowych, a nie środowiskowych działających na całe uzębienie. Stopień ciężkości zaburzenia zależy wprost od nasilenia i czasu trwania bodźca uszkadzającego. Wrodzone wady serca, przez przewlekłe niedotlenienie i zaburzenia metaboliczne, należą do udokumentowanych przyczyn hipoplazji szkliwa.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$8$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, false
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-009$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Badanie żywotności miazgi zębów chlorkiem etylu jest przeprowadzane w następujący sposób:
1) miejscem wyznaczonym do badania jest 1/3 środkowa część powierzchni przedsionkowej zębów;
2) najlepszym miejscem do badania są punkty trepanacyjne na powierzchniach zębów;
3) badanie można wykonać bez izolacji zębów od dostępu śliny;
4) czas kontaktu bodźca prowokującego powinien wynosić 5 sekund lub do chwili, kiedy pacjent poczuje ból;
5) badanie należy wykonać po izolacji zębów od dostępu śliny oraz ich osuszeniu.
Prawidłowa odpowiedź to:$Q$,
  $O${"a": "1,3,4.", "b": "2,3,4.", "c": "2,4,5.", "d": "1,4,5.", "e": "1,2,5."}$O$::jsonb,
  $S$d$S$,
  $E$Badanie chlorkiem etylu wykonuje się na środkowej jednej trzeciej powierzchni przedsionkowej, gdzie warstwa twardych tkanek między powierzchnią a miazgą jest najcieńsza i bodziec termiczny dociera najszybciej. Ząb musi być wcześniej odizolowany od śliny i osuszony, ponieważ ślina przewodzi temperaturę i rozprasza bodziec na zęby sąsiednie, dając wyniki fałszywie dodatnie. Czas kontaktu wynosi około pięciu sekund albo krócej, jeśli pacjent wcześniej zgłosi ból — przedłużanie bodźca grozi jatrogennym uszkodzeniem miazgi.

Punkty trepanacyjne nie są miejscem badania termicznego, bo leżą na powierzchni żującej lub podniebiennej i służą do otwarcia komory. Wykonanie badania bez izolacji od śliny jest błędem metodycznym i to ono najczęściej odpowiada za wynik niejednoznaczny.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$9$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, true
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, question_type,
   is_active, source, first_seen_session, explanation_status, source_exam, source_code,
   batch_label, tracks, disable_option_shuffle)
VALUES (
  $S$cem-ldep08w-010$S$, $S$INBOX--ldew-stomatologia-zachowawcza$S$,
  $Q$Podchloryn sodu jest środkiem najczęściej używanym w antyseptycznym leczeniu kanałowym. Które z wymienionych właściwości są dla niego charakterystyczne i prawdziwe?
1) rozpuszcza częściowo substancję nieorganiczną w kanale zęba i przyczynia się do poszerzenia kanału;
2) rozcieńczone roztwory NaOCl ulegają inaktywacji pod wpływem niskich temperatur;
3) podgrzane roztwory NaOCl zachowują przez dłuższy czas trwałość i aktywność;
4) bakteriobójcze i lityczne właściwości NaOCl wzrastają wraz z jego stężeniem;
5) skuteczność słabszego roztworu wodnego NaOCl zwiększa się wraz z wydłużaniem czasu płukania, zwiększaniem jego ilości i podgrzewaniem.
Prawidłowa odpowiedź to:$Q$,
  $O${"a": "2,3,5.", "b": "1,2,5.", "c": "3,4,5.", "d": "1,3,4.", "e": "2,4,5."}$O$::jsonb,
  $S$c$S$,
  $E$Właściwości bakteriobójcze i lityczne podchlorynu sodu rosną wraz z jego stężeniem, a skuteczność roztworu słabszego można podnieść wydłużając czas płukania, zwiększając objętość płynu i podgrzewając go. Te zależności wykorzystuje się w praktyce endodontycznej, gdy chce się ograniczyć stężenie preparatu, nie tracąc efektu.

Podchloryn sodu rozpuszcza substancję organiczną, czyli resztki miazgi i białkową część warstwy mazistej, a nie nieorganiczną — do demineralizacji zębiny i poszerzania kanału służą związki chelatujące, przede wszystkim EDTA. Twierdzenie o inaktywacji rozcieńczonych roztworów przez niskie temperatury jest błędne: obniżenie temperatury spowalnia reakcję, ale nie niszczy substancji czynnej, natomiast trwałość roztworu obniżają światło i długie przechowywanie.

Warto zauważyć, że sformułowanie o zachowywaniu trwałości przez roztwory podgrzane jest nieprecyzyjne — podgrzanie zwiększa doraźną skuteczność kliniczną, ale przyspiesza rozkład preparatu podczas przechowywania.$E$,
  $S$single_choice$S$, true,
  $S$cem$S$, $S$ldep-2008-w$S$, $S$draft$S$,
  $S$LDEP wrzesień 2008$S$, $S$10$S$,
  $S$cem_ldep_2008w/1$S$, $S${stomatologia}$S$, true
)
ON CONFLICT (id) DO UPDATE SET
  text = EXCLUDED.text, options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id, explanation = EXCLUDED.explanation;

-- 4. wystapienia w arkuszu
--    question_number = NULL: ksiazka numeruje pytania W OBREBIE PRZEDMIOTU,
--    a nie wedlug pozycji w oryginalnym arkuszu. Numeru z arkusza nie znamy.
INSERT INTO public.cem_question_occurrences (cem_session_id, question_id, question_number)
SELECT q.first_seen_session, q.id, NULL
FROM public.questions q WHERE q.batch_label = $S$cem_ldep_2008w/1$S$
ON CONFLICT DO NOTHING;

-- 5. liczniki
SELECT public.refresh_topic_counts(ARRAY[$S$INBOX--ldew-stomatologia-zachowawcza$S$]);
SELECT public.refresh_cem_repeat_counts();

COMMIT;
