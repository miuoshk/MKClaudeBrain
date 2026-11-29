-- ============================================================
-- BATCH: e_phum_zal  ·  lek-prof-humanizm
-- Topic:  PHUM-ZAL (Zaliczenie końcowe) — JEDEN WOREK
-- Source: PIHM-e2025.txt (egzamin 2025, 109 pytań)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('phum-zal-001', 'PHUM-ZAL',
 'Akronim określający werbalne składowe „empatycznej reakcji" na wypowiedzi pacjenta to:',
 '[
   {"id":"a","text":"NURSE"},
   {"id":"b","text":"SPIKES"},
   {"id":"c","text":"EMPATIA"},
   {"id":"d","text":"SOLER"},
   {"id":"e","text":"ABCDE"}
 ]'::jsonb,
 'a',
 'NURSE to akronim werbalnych technik empatycznej reakcji: Naming (nazwanie emocji), Understanding (okazanie zrozumienia), Respecting (wyrażenie szacunku/uznania), Supporting (wsparcie), Exploring (eksploracja). SPIKES dotyczy przekazywania trudnych informacji, SOLER — niewerbalnego aktywnego słuchania, EMPATIA — protokołu trudnych rozmów. Klinicznie: NURSE używa się przy rozmowach z pacjentami onkologicznymi, w opiece paliatywnej i w sytuacjach kryzysu emocjonalnego.',
 'e_phum_zal'),

('phum-zal-002', 'PHUM-ZAL',
 'Stosowanie empatycznej komunikacji z pacjentem:',
 '[
   {"id":"a","text":"Pozwala uzyskać bardziej szczegółowe medyczne i psychospołeczne informacje od pacjenta"},
   {"id":"b","text":"Pomaga lepiej zrozumieć kontekst choroby i postawić pacjentowi trafniejszą diagnozę"},
   {"id":"c","text":"Buduje atmosferę zaufania w relacji lekarz–pacjent"},
   {"id":"d","text":"Wszystkie z wyżej wymienionych"},
   {"id":"e","text":"Żadne z wyżej wymienionych"}
 ]'::jsonb,
 'd',
 'Empatyczna komunikacja działa trzytorowo: poszerza zakres informacji od pacjenta (otwiera go na ujawnianie kwestii psychospołecznych), zwiększa trafność diagnostyczną (kontekst biopsychospołeczny choroby) i buduje przymierze terapeutyczne. Metaanalizy (Hojat, Decety) pokazują, że wysoka empatia lekarza koreluje z lepszym compliance i mniejszą liczbą skarg pacjentów. Klinicznie: empatia to nie miękki dodatek, lecz narzędzie zwiększające skuteczność diagnozy i leczenia.',
 'e_phum_zal'),

('phum-zal-003', 'PHUM-ZAL',
 'Wg Morse''a do elementów składowych empatii należą:',
 '[
   {"id":"a","text":"Komponent emocjonalny"},
   {"id":"b","text":"Komponent moralny"},
   {"id":"c","text":"Komponent terapeutyczny"},
   {"id":"d","text":"Wszystkie z wyżej wymienionych"},
   {"id":"e","text":"Tylko komponent emocjonalny i poznawczy"}
 ]'::jsonb,
 'd',
 'Morse wyróżnił cztery komponenty empatii: emocjonalny (współodczuwanie), moralny (wewnętrzna motywacja do empatyzowania), poznawczy (zrozumienie perspektywy drugiej osoby) oraz terapeutyczny (umiejętność komunikacyjna w praktyce klinicznej). Spośród podanych opcji wszystkie trzy wymienione są zgodne z modelem. Klinicznie: brak komponentu moralnego prowadzi do empatii „technicznej" — lekarz potrafi rozpoznać emocje, ale nie ma motywacji, by działać empatycznie.',
 'e_phum_zal'),

('phum-zal-004', 'PHUM-ZAL',
 'Psychologiczna charakterystyka cierpienia w chorobie przewlekłej nie obejmuje:',
 '[
   {"id":"a","text":"Objawów cierpienia"},
   {"id":"b","text":"Jednostki chorobowej"},
   {"id":"c","text":"Cech cierpienia"},
   {"id":"d","text":"Skutków cierpienia"},
   {"id":"e","text":"Przyczyn cierpienia"}
 ]'::jsonb,
 'b',
 'Charakterystyka cierpienia jako zjawiska psychologicznego obejmuje objawy, cechy, skutki i przyczyny cierpienia — wszystkie odnoszą się do subiektywnego przeżywania choroby. Jednostka chorobowa to kategoria biomedyczna (np. cukrzyca typu 2, RZS), nie psychologiczna — opisuje patologię, nie cierpienie. Klinicznie: dwóch pacjentów z tą samą jednostką chorobową może cierpieć radykalnie różnie — to właśnie psychologiczna charakterystyka cierpienia, a nie diagnoza, decyduje o jakości opieki.',
 'e_phum_zal'),

('phum-zal-005', 'PHUM-ZAL',
 'Cierpienie odnoszące się do „pustki egzystencjalnej", braku poczucia sensu życia, braku spełnienia oraz lęku przed „prawdą życia" to:',
 '[
   {"id":"a","text":"Cierpienie moralne"},
   {"id":"b","text":"Cierpienie egzystencjalne"},
   {"id":"c","text":"Cierpienie transcendentne"},
   {"id":"d","text":"Cierpienie społeczne"},
   {"id":"e","text":"Cierpienie fizyczne"}
 ]'::jsonb,
 'b',
 'Cierpienie egzystencjalne dotyczy fundamentalnych pytań o sens, wolność, samotność i śmiertelność (klasyczne tematy Viktora Frankla i Irvina Yaloma). Pojawia się szczególnie w chorobach terminalnych i przewlekłych, gdy pacjent konfrontuje się z ograniczeniem życia. Cierpienie moralne dotyczy konfliktu wartości, transcendentne — relacji z sacrum, społeczne — izolacji i stygmatyzacji. Klinicznie: w opiece paliatywnej cierpienie egzystencjalne często wymaga interwencji typu logoterapia lub dignity therapy.',
 'e_phum_zal'),

('phum-zal-006', 'PHUM-ZAL',
 'Fakt, że słuchanie pacjenta jest aktywnym procesem, a nie tylko biernym słuchaniem jego wypowiedzi oznacza, że w trakcie kontaktu z pacjentem lekarz nie może:',
 '[
   {"id":"a","text":"Oceniać i stygmatyzować pacjenta"},
   {"id":"b","text":"Wsłuchiwać się zarówno w uczucia jak i treść wypowiedzi pacjenta"},
   {"id":"c","text":"Zauważać tematy powracające w wypowiedziach pacjenta"},
   {"id":"d","text":"Prosić o wyjaśnienia, kiedy jest to potrzebne"},
   {"id":"e","text":"Parafrazować wypowiedzi pacjenta"}
 ]'::jsonb,
 'a',
 'Aktywne słuchanie wymaga postawy bezwarunkowej akceptacji (Carl Rogers) — bez oceny moralnej i stygmatyzacji. Pozostałe opcje (wsłuchiwanie w uczucia, dostrzeganie wzorców, dopytywanie, parafraza) to kluczowe narzędzia aktywnego słuchania, nie przeszkody. Klinicznie: stygmatyzacja pacjentów z uzależnieniami, chorobą psychiczną czy otyłością prowadzi do opóźnienia diagnozy i pogorszenia adherence.',
 'e_phum_zal'),

('phum-zal-007', 'PHUM-ZAL',
 'Do aspektów niewerbalnych aktywnego słuchania nie należy:',
 '[
   {"id":"a","text":"Utrzymywanie kontaktu wzrokowego z badanym"},
   {"id":"b","text":"Przyjęcie otwartej postawy ciała"},
   {"id":"c","text":"Zachowanie wobec badanego dystansu powyżej 3 metrów"},
   {"id":"d","text":"Potakiwanie głową"},
   {"id":"e","text":"Pochylenie się w kierunku pacjenta"}
 ]'::jsonb,
 'c',
 'Akronim SOLER opisuje niewerbalne aspekty aktywnego słuchania: Squarely (zwrócenie się twarzą), Open posture (otwarta postawa), Lean towards (lekkie pochylenie ku pacjentowi), Eye contact (kontakt wzrokowy), Relaxed (zrelaksowanie). Zachowanie dystansu >3 metrów to dystans publiczny (wg Halla) — wyklucza intymną relację terapeutyczną. Klinicznie: optymalny dystans w gabinecie to 0,5–1,2 m (osobisty/społeczny), z możliwością zmniejszenia przy badaniu fizykalnym.',
 'e_phum_zal'),

('phum-zal-008', 'PHUM-ZAL',
 'Zestaw umiejętności przydatnych w aktywnym słuchaniu określa akronim:',
 '[
   {"id":"a","text":"NURSE"},
   {"id":"b","text":"SPIKES"},
   {"id":"c","text":"EMPATIA"},
   {"id":"d","text":"SOLER"},
   {"id":"e","text":"ABCDE"}
 ]'::jsonb,
 'd',
 'SOLER (Egan) opisuje pięć kluczowych zachowań niewerbalnych w aktywnym słuchaniu: Squarely, Open, Lean, Eye contact, Relaxed. NURSE i EMPATIA dotyczą reakcji werbalnych, SPIKES — przekazywania trudnych wiadomości, ABCDE — innego protokołu trudnych rozmów. Klinicznie: SOLER można stosować świadomie w każdej wizycie — szczególnie ważny przy pacjencie w kryzysie, gdy słowa mogą zaszkodzić, ale postawa ciała zawsze komunikuje uważność.',
 'e_phum_zal'),

('phum-zal-009', 'PHUM-ZAL',
 'Do narzędzi aktywnego słuchania należą:',
 '[
   {"id":"a","text":"Potwierdzenie odbioru informacji; uściślanie wypowiedzi; parafrazowanie; odzwierciedlanie uczuć"},
   {"id":"b","text":"Uściślanie wypowiedzi; parafrazowanie; odzwierciedlanie uczuć; konfrontowanie"},
   {"id":"c","text":"Potwierdzenie odbioru informacji; parafrazowanie; odzwierciedlanie uczuć; dokańczanie wypowiedzi za pacjenta"},
   {"id":"d","text":"Potwierdzenie odbioru informacji; uściślanie wypowiedzi; parafrazowanie; nieodnoszenie się do aspektu emocjonalnego wypowiedzi pacjenta"},
   {"id":"e","text":"Ocenianie wypowiedzi; udzielanie szybkich rad; przerywanie pacjentowi"}
 ]'::jsonb,
 'a',
 'Klasyczne cztery narzędzia aktywnego słuchania: potwierdzanie odbioru (np. „mhm", „rozumiem"), uściślanie (pytania doprecyzowujące), parafrazowanie (powtórzenie treści własnymi słowami) i odzwierciedlanie uczuć (np. „słyszę, że to Pana złości"). Konfrontowanie i dokańczanie wypowiedzi to bariery komunikacyjne (Gordon), nie narzędzia. Klinicznie: parafraza + odzwierciedlenie uczuć w jednym zdaniu („Z tego co Pan mówi, ten ból Pana wykańcza — czuje się Pan bezsilny") to najmocniejsza technika budowania przymierza.',
 'e_phum_zal'),

('phum-zal-010', 'PHUM-ZAL',
 'Postawa prozdrowotna zawiera w sobie komponent:',
 '[
   {"id":"a","text":"Poznawczy, odnoszący się do poziomu wiedzy na temat zdrowia, zachowań zdrowotnych i zdrowego stylu życia"},
   {"id":"b","text":"Emocjonalny, będący między innymi przejawem zaangażowania emocjonalnego oraz motywacji do zdobywania informacji na temat własnego zdrowia"},
   {"id":"c","text":"Behawioralny, będący zespołem określonych zachowań oraz podejmowanych codziennie działań zmierzających do utrzymania zdrowia"},
   {"id":"d","text":"Wszystkie z wyżej wymienionych"},
   {"id":"e","text":"Tylko poznawczy i behawioralny"}
 ]'::jsonb,
 'd',
 'Postawa (w psychologii społecznej) ma klasycznie trzy komponenty — model ABC (Affective–Behavioral–Cognitive): poznawczy (wiedza i przekonania), emocjonalny (uczucia i motywacje) oraz behawioralny (działania). Postawa prozdrowotna obejmuje wszystkie trzy. Klinicznie: edukacja zdrowotna nieskuteczna bez wzbudzenia komponentu emocjonalnego — sama wiedza („palenie szkodzi") nie zmienia zachowania bez motywacji.',
 'e_phum_zal'),

('phum-zal-011', 'PHUM-ZAL',
 '„Transteoretyczny Model Zmiany" stworzyli:',
 '[
   {"id":"a","text":"James Prochaska, Carlo DiClemente"},
   {"id":"b","text":"Carl Rogers"},
   {"id":"c","text":"Philip Zimbardo"},
   {"id":"d","text":"Thomas Gordon"},
   {"id":"e","text":"William Miller i Stephen Rollnick"}
 ]'::jsonb,
 'a',
 'Transteoretyczny Model Zmiany (TTM) opracowali James Prochaska i Carlo DiClemente pod koniec lat 70./początku 80. XX wieku, początkowo na podstawie badań nad osobami rzucającymi palenie. Model zakłada, że zmiana zachowania zdrowotnego nie jest jednorazowym wydarzeniem, lecz procesem złożonym z etapów. Miller i Rollnick stworzyli osobno Dialog Motywujący, Rogers — psychologię humanistyczną, Gordon — szkolenia komunikacyjne (PET, TET). Klinicznie: TTM jest fundamentem interwencji w odzwyczajaniu od nałogów, zmianie diety i adherence do leczenia przewlekłego.',
 'e_phum_zal'),

('phum-zal-012', 'PHUM-ZAL',
 'Transteoretyczny Model Zmiany opiera się na założeniu, że zmiana zachowania związanego ze zdrowiem pacjenta jest procesem składającym się z kilku etapów. Pierwszym z nich jest:',
 '[
   {"id":"a","text":"Stadium prekontemplacji"},
   {"id":"b","text":"Przygotowanie"},
   {"id":"c","text":"Działanie"},
   {"id":"d","text":"Stadium kontemplacji"},
   {"id":"e","text":"Podtrzymanie"}
 ]'::jsonb,
 'a',
 'Etapy TTM (w kolejności): prekontemplacja → kontemplacja → przygotowanie → działanie → podtrzymanie (czasem dodawany etap terminacji/nawrotu). W prekontemplacji pacjent nie dostrzega problemu lub nie ma intencji zmiany w ciągu najbliższych 6 miesięcy. Mnemonik: PKPDP (Pre-Kontemplacja-Przygotowanie-Działanie-Podtrzymanie). Klinicznie: interwencja musi być dopasowana do etapu — pacjentowi w prekontemplacji nie dajemy planu działania, lecz wzbudzamy świadomość problemu.',
 'e_phum_zal'),

('phum-zal-013', 'PHUM-ZAL',
 'Jaki odsetek pacjentów chorujących na nadciśnienie tętnicze w krajach Europy Środkowej (Polska, Węgry) przestrzega wydanych im zaleceń lekarskich:',
 '[
   {"id":"a","text":"30%"},
   {"id":"b","text":"40%"},
   {"id":"c","text":"50%"},
   {"id":"d","text":"60%"},
   {"id":"e","text":"80%"}
 ]'::jsonb,
 'd',
 'Dane epidemiologiczne (m.in. badania WOBASZ, NATPOL dla Polski) wskazują, że ok. 60% pacjentów z nadciśnieniem w Europie Środkowej deklaruje przestrzeganie zaleceń — pozostałe 40% to non-adherence. W praktyce (pomiary obiektywne, np. MEMS) odsetek faktycznie compliant pacjentów jest często niższy. Klinicznie: brak adherence to główna przyczyna niekontrolowanego nadciśnienia i powikłań sercowo-naczyniowych — stąd nacisk na Dialog Motywujący i edukację pacjenta.',
 'e_phum_zal'),

('phum-zal-014', 'PHUM-ZAL',
 '„Dialog Motywujący" stworzony został przy wykorzystaniu:',
 '[
   {"id":"a","text":"Humanistycznego podejścia Carla Rogersa"},
   {"id":"b","text":"Ujęcia psychoanalitycznego Zygmunta Freuda"},
   {"id":"c","text":"Założeń terapii behawioralno-poznawczej"},
   {"id":"d","text":"Założeń terapii systemowej"},
   {"id":"e","text":"Założeń terapii Gestalt"}
 ]'::jsonb,
 'a',
 'Dialog Motywujący (MI) stworzyli William Miller i Stephen Rollnick w latach 80., czerpiąc z humanistycznej psychologii Carla Rogersa — w szczególności z koncepcji bezwarunkowej akceptacji, autentyczności i empatycznego zrozumienia. MI to direktywny, skoncentrowany na pacjencie styl rozmowy, w odróżnieniu od klasycznej terapii Rogersa (niedirektywnej). Klinicznie: MI jest evidence-based w uzależnieniach, otyłości, cukrzycy, adherence do leków — wszędzie tam, gdzie ambiwalencja blokuje zmianę.',
 'e_phum_zal'),

('phum-zal-015', 'PHUM-ZAL',
 'Filozofia „Dialogu Motywującego" obejmuje m.in.:',
 '[
   {"id":"a","text":"Partnerstwo"},
   {"id":"b","text":"Akceptację"},
   {"id":"c","text":"Współczucie"},
   {"id":"d","text":"Wszystkie z wyżej wymienionych"},
   {"id":"e","text":"Konfrontację i perswazję"}
 ]'::jsonb,
 'd',
 '„Duch" Dialogu Motywującego (wg Miller & Rollnick) opiera się na czterech filarach: Partnerstwo (Partnership), Akceptacja (Acceptance), Współczucie (Compassion), Wywoływanie (Evocation). Mnemonik: PACE. Konfrontacja i perswazja to przeciwieństwo MI — tzw. „odruch korygujący", który MI świadomie tłumi. Klinicznie: lekarz w MI nie przekonuje pacjenta do zmiany — wydobywa z niego własne motywacje do zmiany.',
 'e_phum_zal'),

('phum-zal-016', 'PHUM-ZAL',
 'Proces poszukiwania i podtrzymywania z pacjentem kierunku jego zmiany, w trakcie którego to pacjent decyduje czy i do jakiej zmiany dąży, w „Dialogu Motywującym" nosi nazwę:',
 '[
   {"id":"a","text":"Angażowanie"},
   {"id":"b","text":"Ukierunkowywanie"},
   {"id":"c","text":"Wywoływanie"},
   {"id":"d","text":"Planowanie"},
   {"id":"e","text":"Konfrontowanie"}
 ]'::jsonb,
 'b',
 'Cztery procesy Dialogu Motywującego (różne od „ducha" MI): Angażowanie (Engaging) → Ukierunkowywanie (Focusing) → Wywoływanie (Evoking) → Planowanie (Planning). Ukierunkowywanie to etap ustalania wspólnego celu rozmowy — pacjent decyduje, w jakim obszarze chce zmiany. Klinicznie: pominięcie ukierunkowywania prowadzi do rozmów „o wszystkim i niczym" — pacjent wychodzi bez konkretnej intencji.',
 'e_phum_zal'),

('phum-zal-017', 'PHUM-ZAL',
 'Wśród korzyści stosowania „Dialogu Motywującego" nie wymienia się:',
 '[
   {"id":"a","text":"Zwiększenia motywacji pacjenta"},
   {"id":"b","text":"Poprawy przestrzegania zaleceń lekarskich"},
   {"id":"c","text":"Zwiększenia podejmowania zachowań szkodzących zdrowiu"},
   {"id":"d","text":"Usprawnienia komunikacji"},
   {"id":"e","text":"Lepszych wyników leczenia"}
 ]'::jsonb,
 'c',
 'Dialog Motywujący jest narzędziem redukującym zachowania ryzykowne (palenie, alkohol, brak aktywności fizycznej) — opcja C jest odwrotnością rzeczywistych skutków. Korzyści MI obejmują: wzrost motywacji wewnętrznej, poprawę adherence, lepszą komunikację, lepsze wyniki kliniczne i niższy odsetek nawrotów. Klinicznie: metaanalizy (Lundahl 2010) potwierdzają małe do umiarkowanego efekty MI w szerokim spektrum zaburzeń zdrowotnych.',
 'e_phum_zal'),

('phum-zal-018', 'PHUM-ZAL',
 'Autorką słów „aby się wypalić, trzeba zapłonąć" jest:',
 '[
   {"id":"a","text":"Ayala Pines"},
   {"id":"b","text":"Christina Maslach"},
   {"id":"c","text":"Philip Zimbardo"},
   {"id":"d","text":"Hans Selye"},
   {"id":"e","text":"Herbert Freudenberger"}
 ]'::jsonb,
 'a',
 'Ayala Pines (izraelska psycholog, współpracowniczka Maslach) jest autorką tej często cytowanej myśli — podkreślającej, że wypalenie zawodowe dotyka osób pierwotnie zaangażowanych i idealistycznych. Maslach stworzyła trójkomponentowy model wypalenia (MBI), Freudenberger jako pierwszy opisał burnout w 1974 r. Selye to badacz stresu, Zimbardo — psychologii społecznej (eksperyment więzienny). Klinicznie: paradoks burnoutu — najbardziej zagrożeni są najbardziej oddani pracy lekarze i pielęgniarki, nie ci „obojętni".',
 'e_phum_zal'),

('phum-zal-019', 'PHUM-ZAL',
 'Do etapów wypalenia zawodowego wg Ch. Maslach należą:',
 '[
   {"id":"a","text":"Emocjonalne wyczerpanie"},
   {"id":"b","text":"Depersonalizacja"},
   {"id":"c","text":"Obniżone zadowolenie z osiągnięć zawodowych"},
   {"id":"d","text":"Wszystkie z wyżej wymienionych"},
   {"id":"e","text":"Tylko emocjonalne wyczerpanie i utrata wiary w sens pracy"}
 ]'::jsonb,
 'd',
 'Trójkomponentowy model wypalenia Maslach (mierzony w MBI — Maslach Burnout Inventory): emocjonalne wyczerpanie (Emotional Exhaustion) → depersonalizacja/cynizm (Depersonalization) → obniżone poczucie osiągnięć osobistych (Reduced Personal Accomplishment). Mnemonik: EDO (Exhaustion–Depersonalization–Obniżone osiągnięcia). Klinicznie: u lekarzy MBI mierzy się rutynowo — wysoki wynik EE i DP koreluje z błędami medycznymi i niższą jakością opieki.',
 'e_phum_zal'),

('phum-zal-020', 'PHUM-ZAL',
 'Utrata osobistego zaangażowania w pracę, emocjonalny dystans wobec pacjentów z towarzyszącym brakiem empatii i współczucia oraz postrzeganie pacjentów jako tzw. przypadki kliniczne, w ramach syndromu wypalenia zawodowego są przejawem:',
 '[
   {"id":"a","text":"Emocjonalnego wyczerpania"},
   {"id":"b","text":"Depersonalizacji"},
   {"id":"c","text":"Jawnej wrogości wobec pacjenta"},
   {"id":"d","text":"Wątpliwości co do własnych umiejętności"},
   {"id":"e","text":"Obniżonego poczucia osiągnięć"}
 ]'::jsonb,
 'b',
 'Depersonalizacja (cynizm) to drugi komponent burnoutu Maslach — przejawia się emocjonalnym dystansem, traktowaniem pacjentów jako „przypadków" zamiast osób, sarkazmem i utratą empatii. To mechanizm obronny przed dalszym wyczerpaniem emocjonalnym. Emocjonalne wyczerpanie to wcześniejszy etap (zmęczenie), obniżone poczucie osiągnięć — etap trzeci (poczucie nieskuteczności). Klinicznie: depersonalizacja u lekarza zwiększa ryzyko błędów medycznych i skarg pacjentów — to nie jest „mniejsza wrażliwość", lecz objaw chorobowy.',
 'e_phum_zal'),

('phum-zal-021', 'PHUM-ZAL',
 'Wśród 6 czynników sprzyjających rozwojowi syndromu wypalenia zawodowego stworzonych przez Ch. Maslach i P. Davis-Laack, nie wymienia się:',
 '[
   {"id":"a","text":"Nadmiernego obciążenia pracą"},
   {"id":"b","text":"Niesatysfakcjonującego wynagrodzenia za pracę"},
   {"id":"c","text":"Zachowania równowagi pomiędzy życiem zawodowym i prywatnym"},
   {"id":"d","text":"Konfliktowych relacji wśród współpracowników"},
   {"id":"e","text":"Braku kontroli nad pracą"}
 ]'::jsonb,
 'c',
 'Sześć obszarów ryzyka wypalenia wg Maslach i Leitera (rozwijane też z Davis-Laack): obciążenie pracą, brak kontroli, niedostateczne wynagrodzenie, brak wspólnoty/konflikty, brak sprawiedliwości, konflikt wartości. Zachowanie równowagi life–work to czynnik chroniący, nie ryzykowny — opcja C jest jego odwrotnością. Klinicznie: ocena tych 6 obszarów to fundament profilaktyki burnoutu w organizacjach medycznych.',
 'e_phum_zal'),

('phum-zal-022', 'PHUM-ZAL',
 'Wskaż prawidłową kolejność faz wypalenia zawodowego wg American Psychological Association (APA):',
 '[
   {"id":"a","text":"Miesiąc miodowy, przebudzenie, szorstkość, wypalenie pełnoobjawowe, odradzanie się"},
   {"id":"b","text":"Przebudzenie, miesiąc miodowy, wypalenie pełnoobjawowe, szorstkość, odradzanie się"},
   {"id":"c","text":"Szorstkość, przebudzenie, miesiąc miodowy, wypalenie pełnoobjawowe, odradzanie się"},
   {"id":"d","text":"Miesiąc miodowy, szorstkość, wypalenie pełnoobjawowe, przebudzenie, odradzanie się"},
   {"id":"e","text":"Przebudzenie, szorstkość, miesiąc miodowy, wypalenie pełnoobjawowe, odradzanie się"}
 ]'::jsonb,
 'a',
 'Pięć faz wg APA: miesiąc miodowy (entuzjazm, pełne zaangażowanie) → przebudzenie (urealnienie oczekiwań, pierwsze rozczarowania) → szorstkość (drażliwość, spadek wydajności, konflikty) → wypalenie pełnoobjawowe (apatia, cynizm, somatyzacja) → odradzanie się (rekonstrukcja, powrót do równowagi). Mnemonik: MPSWO. Klinicznie: rozpoznanie fazy „szorstkości" to moment krytyczny — interwencja tu zapobiega pełnoobjawowemu wypaleniu.',
 'e_phum_zal'),

('phum-zal-023', 'PHUM-ZAL',
 'W badaniach przeprowadzonych wśród lekarzy w 2020 r. w Wielkiej Brytanii wykazano, że do najważniejszych czynników powodujących wypalenie zawodowe nie należy:',
 '[
   {"id":"a","text":"Brak szacunku ze strony pracowników administracyjnych i kierownictwa placówki medycznej oraz współpracowników"},
   {"id":"b","text":"Nadmierna biurokracja"},
   {"id":"c","text":"Satysfakcjonujące wynagrodzenie"},
   {"id":"d","text":"Brak poczucia kontroli i autonomii"},
   {"id":"e","text":"Nadmierne obciążenie pracą"}
 ]'::jsonb,
 'c',
 'W badaniach brytyjskich (BMA 2020, GMC raporty pandemic-era) główne czynniki wypalenia to: przeciążenie pracą, biurokracja (administrative burden), brak autonomii, brak szacunku ze strony zarządu i kolegów oraz niesatysfakcjonujące wynagrodzenie. Satysfakcjonujące wynagrodzenie to czynnik chroniący, nie wywołujący — opcja C jest odwrotnością. Klinicznie: w czasie pandemii COVID-19 odsetek lekarzy z objawami burnoutu w UK przekroczył 40%.',
 'e_phum_zal'),

('phum-zal-024', 'PHUM-ZAL',
 'Do elementów komunikacji niewerbalnej zaliczamy między innymi:',
 '[
   {"id":"a","text":"Paralingwistykę"},
   {"id":"b","text":"Proksemikę"},
   {"id":"c","text":"Każdą z wymienionych"},
   {"id":"d","text":"Żadną z wymienionych"},
   {"id":"e","text":"Tylko paralingwistykę"}
 ]'::jsonb,
 'c',
 'Komunikacja niewerbalna obejmuje: paralingwistykę (cechy głosu: ton, tempo, głośność, pauzy), proksemikę (dystans interpersonalny — Hall), kinezjetykę (gesty, mimika, postawa), chronemikę (czas), haptykę (dotyk) i wygląd zewnętrzny. Paralingwistyka i proksemika to klasyczne elementy. Klinicznie: w komunikacji lekarz–pacjent 65–80% przekazu to komunikacja niewerbalna (badania Mehrabiana, choć kontrowersyjne co do dokładnych proporcji) — sama treść słów to mniejszość przekazu.',
 'e_phum_zal'),

('phum-zal-025', 'PHUM-ZAL',
 'Ile jest barier komunikacyjnych wg Thomasa Gordona:',
 '[
   {"id":"a","text":"6"},
   {"id":"b","text":"8"},
   {"id":"c","text":"10"},
   {"id":"d","text":"12"},
   {"id":"e","text":"14"}
 ]'::jsonb,
 'd',
 'Thomas Gordon wyróżnił 12 barier komunikacyjnych („Dirty Dozen") — m.in.: rozkazywanie, ostrzeganie, moralizowanie, doradzanie, argumentowanie/wykładanie, osądzanie/krytyka, etykietowanie, interpretowanie/diagnozowanie, chwalenie nieszczerze, pocieszanie nieszczerze, wypytywanie/przesłuchiwanie, odwracanie uwagi/żartowanie. Klinicznie: bariery te są często nawykowe u lekarzy — szczególnie moralizowanie i doradzanie zamiast aktywnego słuchania niszczy przymierze terapeutyczne.',
 'e_phum_zal'),

('phum-zal-026', 'PHUM-ZAL',
 'Porozumieniu Bez Przemocy sprzyja budowanie wypowiedzi opartej o język uczuć i potrzeb oraz przyjęcie postawy nastawionej na słuchanie pacjenta oraz okazywanie mu szacunku i empatii. Metaforycznym symbolem tego języka jest:',
 '[
   {"id":"a","text":"Słoń"},
   {"id":"b","text":"Żyrafa"},
   {"id":"c","text":"Sokół"},
   {"id":"d","text":"Koala australijski"},
   {"id":"e","text":"Delfin"}
 ]'::jsonb,
 'b',
 'Marshall Rosenberg w Porozumieniu Bez Przemocy (NVC) używał metafory żyrafy — zwierzęcia o największym sercu spośród ssaków lądowych i długiej szyi dającej szeroki ogląd sytuacji. Język żyrafy = język uczuć i potrzeb. Przeciwieństwem jest język szakala — oceniający, oskarżający, wymagający. Klinicznie: model NVC ma 4 kroki — obserwacja → uczucia → potrzeby → prośba — idealny do rozmów konfliktowych z pacjentem lub rodziną.',
 'e_phum_zal'),

('phum-zal-027', 'PHUM-ZAL',
 'Lekarz, pionier badań nad stresem, który jako pierwszy wprowadził pojęcie stresu do nauki to:',
 '[
   {"id":"a","text":"Hans Selye"},
   {"id":"b","text":"Zygmunt Freud"},
   {"id":"c","text":"Carl Rogers"},
   {"id":"d","text":"Philip Zimbardo"},
   {"id":"e","text":"Walter Cannon"}
 ]'::jsonb,
 'a',
 'Hans Selye (1907–1982), kanadyjski endokrynolog pochodzenia austro-węgierskiego, w 1936 r. wprowadził pojęcie stresu w naukach biomedycznych i opisał Ogólny Zespół Adaptacyjny (GAS) z trzema fazami: alarm → odporność → wyczerpanie. Rozróżnił też eustres i dystres. Walter Cannon opisał wcześniej reakcję „fight or flight", ale terminem „stress" posłużył się Selye. Klinicznie: model GAS jest fundamentem rozumienia psychosomatyki i chorób stresopochodnych.',
 'e_phum_zal'),

('phum-zal-028', 'PHUM-ZAL',
 'Do źródeł stresu zawodowego lekarzy, wynikających z pełnionej przez nich roli należą m.in.:',
 '[
   {"id":"a","text":"Przytłoczenie odpowiedzialnością za zdrowie i życie pacjentów"},
   {"id":"b","text":"Brak możliwości zaspokojenia wszystkich potrzeb pacjentów"},
   {"id":"c","text":"Codzienne ryzyko obcowania ze śmiercią"},
   {"id":"d","text":"Wszystkie z wyżej wymienionych"},
   {"id":"e","text":"Żadne z wyżej wymienionych"}
 ]'::jsonb,
 'd',
 'Specyficzne stresory zawodu lekarza wynikające z roli (a nie warunków pracy) to: ciężar odpowiedzialności za zdrowie i życie, niemożność spełnienia wszystkich oczekiwań pacjentów (brak zasobów, granice medycyny), bliskość śmierci i cierpienia oraz konflikty etyczne. Klinicznie: chroniczna ekspozycja na te stresory bez wsparcia (Balint groups, superwizja) prowadzi do wypalenia i wtórnej traumatyzacji.',
 'e_phum_zal'),

('phum-zal-029', 'PHUM-ZAL',
 'Faza stresu psychologicznego wg koncepcji J. Reykowskiego, w której stajemy się niezdolni do prawidłowej oceny sytuacji i poprawnego wykonania czynności, gwałtownie obniża się poziom motywacji do radzenia sobie z sytuacją, w konsekwencji czego dochodzi do rezygnacji z dalszego działania oraz stanu kryzysu, to:',
 '[
   {"id":"a","text":"Faza mobilizacji"},
   {"id":"b","text":"Faza rozstroju"},
   {"id":"c","text":"Faza destrukcji"},
   {"id":"d","text":"Żadna z powyższych"},
   {"id":"e","text":"Faza adaptacji"}
 ]'::jsonb,
 'c',
 'Janusz Reykowski opisał trzy fazy stresu psychologicznego: mobilizacja (wzrost aktywności, koncentracja, wydolność) → rozstrojenie (osłabienie funkcji poznawczych, chaos działań) → destrukcja (rezygnacja, blokada działania, kryzys). W fazie destrukcji dochodzi do paraliżu decyzyjnego i wycofania. Klinicznie: lekarz w fazie destrukcji nie powinien podejmować decyzji medycznych — wymaga interwencji systemowej (rotacja, urlop, wsparcie psychologiczne).',
 'e_phum_zal'),

('phum-zal-030', 'PHUM-ZAL',
 'Dziecko we wczesnym dzieciństwie może doświadczać lęków, które są normatywne dla jego wieku rozwojowego i mogą niekorzystnie wpływać na stan emocjonalny dziecka w trakcie hospitalizacji. Do lęków tych należy:',
 '[
   {"id":"a","text":"Lęk separacyjny"},
   {"id":"b","text":"Lęk przed bodźcami bólowymi"},
   {"id":"c","text":"Lęk przed obcymi ludźmi"},
   {"id":"d","text":"Wszystkie z wyżej wymienionych"},
   {"id":"e","text":"Tylko lęk przed bodźcami bólowymi"}
 ]'::jsonb,
 'd',
 'W okresie wczesnego dzieciństwa (ok. 6 m-c – 3 r.ż.) normatywne lęki to: lęk separacyjny (kulminacja ok. 8–18 m-c, od rodzica), lęk przed obcymi (od ok. 7–9 m-c, „stranger anxiety") oraz lęk przed bólem (od ok. 1 r.ż., w pełni rozwinięty 2–3 r.ż.). Wszystkie nasilają się w warunkach hospitalizacji — dziecko traci poczucie bezpieczeństwa. Klinicznie: stąd rola rooming-in rodzica, lekarzy znajomych z poprzednich wizyt i premedykacji bólowej.',
 'e_phum_zal'),

('phum-zal-031', 'PHUM-ZAL',
 'W którym roku życia dziecko nabywa przekonania o powszechności ludzkiej śmierci:',
 '[
   {"id":"a","text":"3"},
   {"id":"b","text":"5"},
   {"id":"c","text":"7"},
   {"id":"d","text":"9"},
   {"id":"e","text":"12"}
 ]'::jsonb,
 'd',
 'Rozwój pojęcia śmierci u dziecka (wg Speece & Brent oraz prac polskich): 3–5 r.ż. — śmierć jako odwracalna, „sen"; 5–7 r.ż. — początek rozumienia nieprzemijalności (nieodwracalności); ok. 9 r.ż. — pełne pojęcie obejmujące powszechność (uniwersalność) — „wszyscy umrzemy" oraz przyczynowość biologiczną. Klinicznie: rozmowy o śmierci z dziećmi muszą być dostosowane do etapu — u 5-latka nie zakładamy zrozumienia, że śmierć dotyczy też rodziców.',
 'e_phum_zal'),

('phum-zal-032', 'PHUM-ZAL',
 'Komunikacja z pacjentem obejmująca gesty, mimikę twarzy, czy ruchy ciała, nazywana jest:',
 '[
   {"id":"a","text":"Paralingwistyką"},
   {"id":"b","text":"Kinezjetyką"},
   {"id":"c","text":"Proksemiką"},
   {"id":"d","text":"Ten rodzaj komunikacji nie należy do żadnej z wyżej wymienionych"},
   {"id":"e","text":"Chronemiką"}
 ]'::jsonb,
 'b',
 'Kinezjetyka (kinezyka, kinesics — Ray Birdwhistell) to nauka o gestach, mimice, postawie i ruchach ciała jako elementach komunikacji. Paralingwistyka — cechy głosu, proksemika — dystans przestrzenny (Hall), chronemika — wykorzystanie czasu. Klinicznie: mikroekspresje twarzy pacjenta (krótkie, mimowolne) zdradzają emocje, których pacjent werbalnie nie ujawnia — kluczowe w wykrywaniu nieujawnianych objawów, lęku czy ukrywanego cierpienia.',
 'e_phum_zal'),

('phum-zal-033', 'PHUM-ZAL',
 'Rodzaj stresu o pozytywnym zabarwieniu to:',
 '[
   {"id":"a","text":"Hiperstres"},
   {"id":"b","text":"Hypostres"},
   {"id":"c","text":"Eustres"},
   {"id":"d","text":"Dystres"},
   {"id":"e","text":"Neustres"}
 ]'::jsonb,
 'c',
 'Klasyfikacja stresu Selye''a: eustres (gr. *eu* — „dobry") — mobilizujący, motywujący, zwiększający wydajność; dystres (gr. *dys* — „zły") — wyczerpujący, szkodliwy dla zdrowia. Hyperstres to nadmiar (przeciążenie), hypostres to niedobór (nuda, deprywacja). Klinicznie: ten sam stresor (egzamin, nowa praca) może być eustresem lub dystresem zależnie od oceny poznawczej (Lazarus) — kluczowy w psychologii zdrowia jest sposób interpretacji, nie sam bodziec.',
 'e_phum_zal'),

('phum-zal-034', 'PHUM-ZAL',
 'Do protokołów przekazywania niepomyślnych wiadomości nie należy:',
 '[
   {"id":"a","text":"SPIKES"},
   {"id":"b","text":"ABCDE"},
   {"id":"c","text":"NURSE"},
   {"id":"d","text":"EMPATIA"},
   {"id":"e","text":"BREAKS"}
 ]'::jsonb,
 'c',
 'Protokoły przekazywania trudnych wiadomości (breaking bad news): SPIKES (Baile/Buckman), ABCDE (Rabow), EMPATIA (polski protokół), BREAKS (Narayanan). NURSE to akronik werbalnych reakcji empatycznych — nie jest protokołem przekazywania wiadomości, lecz narzędziem w trakcie rozmowy. Klinicznie: NURSE często stosuje się wewnątrz protokołu SPIKES (zwłaszcza w fazie E — Emotions), ale sam nie ma struktury rozmowy od początku do końca.',
 'e_phum_zal'),

('phum-zal-035', 'PHUM-ZAL',
 'Który z protokołów przekazywania niepomyślnych wiadomości jasno i wyraźnie wskazuje, że w przypadku przeprowadzenia szczególnie trudnej rozmowy z pacjentem lub jego rodziną, należy odnotować ten fakt w dokumentacji medycznej:',
 '[
   {"id":"a","text":"EMPATIA"},
   {"id":"b","text":"ABCDE"},
   {"id":"c","text":"SPIKES"},
   {"id":"d","text":"Żaden z powyższych"},
   {"id":"e","text":"NURSE"}
 ]'::jsonb,
 'a',
 'EMPATIA to polski protokół trudnych rozmów (Janowski, Steuden), w którym litera A odnosi się do „Adnotacji" — obowiązku udokumentowania w karcie pacjenta faktu przeprowadzenia trudnej rozmowy, jej tematu, reakcji pacjenta i ustaleń. SPIKES i ABCDE skupiają się na przebiegu rozmowy, nie kładąc tak silnego nacisku na dokumentację. Klinicznie: dokumentacja chroni lekarza prawnie i pomaga zespołowi (kolejne wizyty kontynuują, nie powtarzają trudnej rozmowy).',
 'e_phum_zal'),

('phum-zal-036', 'PHUM-ZAL',
 'Podstawą refleksyjnego uczenia się i rozwoju profesjonalnego jest:',
 '[
   {"id":"a","text":"Analiza przebytych doświadczeń i nabytej wiedzy"},
   {"id":"b","text":"Bezrefleksyjne przejmowanie wzorców zachowań innych"},
   {"id":"c","text":"Realizacja oczekiwań społecznych"},
   {"id":"d","text":"Ochrona przed zmianami zawodowymi i intrapsychicznymi"},
   {"id":"e","text":"Unikanie kontaktu z trudnymi przypadkami"}
 ]'::jsonb,
 'a',
 'Refleksyjna praktyka (Donald Schön, David Kolb) opiera się na cyklu: doświadczenie → refleksja → konceptualizacja → eksperyment (cykl Kolba). Kluczem jest świadoma analiza przebytych sytuacji klinicznych, własnych decyzji, emocji i ich skutków. Bezrefleksyjne kopiowanie wzorców prowadzi do stagnacji. Klinicznie: narzędziami są journaling lekarski, grupy Balinta, debriefing po trudnych dyżurach — wszystkie operacjonalizują refleksyjną praktykę.',
 'e_phum_zal'),

('phum-zal-037', 'PHUM-ZAL',
 'Model relacji lekarz–pacjent, w którym pacjent i lekarz mają pozycje równorzędne to model:',
 '[
   {"id":"a","text":"Autorytarny"},
   {"id":"b","text":"Partnerski"},
   {"id":"c","text":"Paternalistyczny"},
   {"id":"d","text":"Opiekuńczy"},
   {"id":"e","text":"Inżynieryjny"}
 ]'::jsonb,
 'b',
 'Klasyfikacja Szasza i Hollendera (rozwijana przez Emanuela & Emanuela): aktywność–bierność (lekarz dominuje, pacjent bierny), kierowanie–współpraca (paternalistyczny), wzajemne uczestnictwo = model partnerski (deliberatywny). W modelu partnerskim pacjent jest współautorem decyzji (shared decision-making). Klinicznie: model partnerski dominuje w chorobach przewlekłych (cukrzyca, NT, POChP), gdzie sukces zależy od długoterminowego zaangażowania pacjenta.',
 'e_phum_zal'),

('phum-zal-038', 'PHUM-ZAL',
 'Model relacji lekarz–pacjent, w którym odpowiedzialność delegowana jest na lekarza a pacjent pozostaje bierny to model:',
 '[
   {"id":"a","text":"Autorytarny"},
   {"id":"b","text":"Partnerski"},
   {"id":"c","text":"Paternalistyczny"},
   {"id":"d","text":"Opiekuńczy"},
   {"id":"e","text":"Informatywny"}
 ]'::jsonb,
 'a',
 'Model autorytarny (aktywność–bierność wg Szasza i Hollendera) — pacjent jest bierny, lekarz w pełni decyzyjny. Klasycznie odpowiada to sytuacjom ratunkowym (pacjent nieprzytomny, OIOM, ostra niewydolność). Paternalistyczny różni się tym, że pacjent zachowuje pewną aktywność i świadomość, ale lekarz „wie najlepiej" — działa jak troskliwy rodzic. Klinicznie: model autorytarny jest uzasadniony w sytuacjach nagłych, ale problematyczny w opiece przewlekłej.',
 'e_phum_zal'),

('phum-zal-039', 'PHUM-ZAL',
 'Jednym z najskuteczniejszych sposobów zapobiegania naruszeniu granic lekarz–pacjent jest korzystanie z superwizji, która oznacza:',
 '[
   {"id":"a","text":"Przekazanie pacjenta do innego specjalisty"},
   {"id":"b","text":"Zakończenie współpracy z pacjentem i następcza analiza przypadku"},
   {"id":"c","text":"Prowadzenie pacjenta w zespole z innym specjalistą"},
   {"id":"d","text":"Konsultacje przypadku pacjenta z doświadczonym specjalistą"},
   {"id":"e","text":"Audyt zewnętrzny dokumentacji medycznej"}
 ]'::jsonb,
 'd',
 'Superwizja to regularne, ustrukturyzowane konsultacje przypadku (i własnych emocji wokół niego) z bardziej doświadczonym specjalistą — superwizorem. Główne funkcje: edukacyjna, wspierająca i kontrolna. Klinicznie: w psychiatrii i psychoterapii superwizja jest obowiązkowa, w innych specjalnościach (np. paliatywnej, onkologicznej) coraz częściej rekomendowana — szczególnie ważna przy trudnych granicach (pacjent „skomplikowany emocjonalnie", przeniesienie/przeciwprzeniesienie).',
 'e_phum_zal'),

('phum-zal-040', 'PHUM-ZAL',
 'Centralny, psychologiczny czynnik wewnętrzny pomagający utrzymać zdrowie, wiążący się z przekonaniem o przewidywalności i racjonalności świata, a także własnego położenia życiowego to:',
 '[
   {"id":"a","text":"Poczucie koherencji"},
   {"id":"b","text":"Wsparcie społeczne"},
   {"id":"c","text":"Odporność psychiczna"},
   {"id":"d","text":"Prężność psychiczna"},
   {"id":"e","text":"Lokalizacja kontroli"}
 ]'::jsonb,
 'a',
 'Poczucie koherencji (SOC — Sense of Coherence) wg Aarona Antonovsky''ego to centralna zmienna w modelu salutogenezy, składająca się z trzech wymiarów: zrozumiałość (świat przewidywalny i pojmowalny), zaradność (mam zasoby, by sobie poradzić) oraz sensowność (warto się starać). Mierzony skalą SOC-29/SOC-13. Klinicznie: wysokie SOC koreluje z lepszym radzeniem sobie z chorobą przewlekłą, mniejszym poziomem stresu i lepszą jakością życia w starości.',
 'e_phum_zal'),

('phum-zal-041', 'PHUM-ZAL',
 'PTSD to skrót odnoszący się do zagadnienia:',
 '[
   {"id":"a","text":"Umiarkowanej reakcji na stres"},
   {"id":"b","text":"Stresowego zaburzenia osobowości"},
   {"id":"c","text":"Zespołu stresu pourazowego"},
   {"id":"d","text":"Ostrej reakcji na stres"},
   {"id":"e","text":"Przewlekłej reakcji depresyjnej"}
 ]'::jsonb,
 'c',
 'PTSD (Post-Traumatic Stress Disorder) — zespół stresu pourazowego. Rozwija się po ekspozycji na traumę (zagrożenie życia, ciężki uraz, przemoc seksualna) i charakteryzuje się czterema grupami objawów (wg DSM-5): intruzje (flashbacki, koszmary), unikanie (bodźców kojarzących się z traumą), negatywne zmiany poznawczo-nastrojowe i nadmierne pobudzenie (hyperarousal). Klinicznie: u lekarzy częste wtórne PTSD po pracy z ofiarami przemocy, w pediatrii onkologicznej, na SOR.',
 'e_phum_zal'),

('phum-zal-042', 'PHUM-ZAL',
 'Zauroczenie pracą, pełna satysfakcja z pracy, to opis jednej z faz w łańcuchu wypalenia zawodowego. Jest to faza nazywana:',
 '[
   {"id":"a","text":"Miesiącem miodowym"},
   {"id":"b","text":"Przebudzeniem"},
   {"id":"c","text":"Szorstkością"},
   {"id":"d","text":"Odradzaniem się"},
   {"id":"e","text":"Pełnoobjawowym wypaleniem"}
 ]'::jsonb,
 'a',
 'Miesiąc miodowy (honeymoon phase) to pierwsza faza wypalenia wg APA — paradoksalnie najbardziej pozytywna: pełen entuzjazm, idealizacja zawodu, gotowość do wyrzeczeń, „skrzydła". To właśnie ten początkowy zachwyt — wg Pines — czyni późniejsze wypalenie nieuniknionym („aby się wypalić, trzeba zapłonąć"). Klinicznie: lekarze rezydenci, młode pielęgniarki w pierwszym roku pracy są w miesiącu miodowym — najbardziej zagrożeni szybką progresją do następnych faz.',
 'e_phum_zal'),

('phum-zal-043', 'PHUM-ZAL',
 'Komunikaty o charakterze krytycznym, strofującym, niosącym znamiona krytyki i rozkazu to komunikaty kierowane według analizy transakcyjnej z pozycji:',
 '[
   {"id":"a","text":"Dorosłego"},
   {"id":"b","text":"Rodzica"},
   {"id":"c","text":"Dziecka"},
   {"id":"d","text":"Opiekuna"},
   {"id":"e","text":"Mentora"}
 ]'::jsonb,
 'b',
 'Analiza transakcyjna Eric Berne''a wyróżnia trzy stany Ego: Rodzic (P — krytyczny lub opiekuńczy, normatywny), Dorosły (A — racjonalny, „tu i teraz"), Dziecko (C — emocje, spontaniczność, ale i bunt/uległość). Komunikaty krytyczno-rozkazujące pochodzą z Rodzica Krytycznego. Klinicznie: optymalna komunikacja lekarz–pacjent to Dorosły–Dorosły; tryb „Rodzic→Dziecko" („Niech Pan robi co mówię") obniża adherence i niszczy partnerstwo.',
 'e_phum_zal'),

('phum-zal-044', 'PHUM-ZAL',
 'Lekarz zauważa, że jego kolega z pracy często przychodzi do pracy pod wpływem alkoholu. Co powinien zrobić w pierwszej kolejności:',
 '[
   {"id":"a","text":"Zignorować sytuację, ponieważ to prywatna sprawa kolegi"},
   {"id":"b","text":"Publicznie zwrócić mu uwagę przy innych pracownikach"},
   {"id":"c","text":"Poinformować przełożonego lub odpowiednią komisję etyki lekarskiej"},
   {"id":"d","text":"Udostępnić tę informację w mediach społecznościowych"},
   {"id":"e","text":"Najpierw porozmawiać prywatnie z kolegą, a w razie braku reakcji — zgłosić przełożonemu"}
 ]'::jsonb,
 'c',
 'Wg Kodeksu Etyki Lekarskiej lekarz ma obowiązek reagowania na zachowania narażające bezpieczeństwo pacjentów. Procedura: najpierw przełożony lub komisja etyki, a nie ignorowanie, publiczne piętnowanie ani upublicznianie w mediach. Niektóre podręczniki dopuszczają wcześniejszą próbę rozmowy prywatnej, ale priorytetem jest bezpieczeństwo pacjentów — eskalacja musi nastąpić. Klinicznie: lekarz pod wpływem alkoholu = bezpośrednie ryzyko błędu medycznego oraz odpowiedzialność karna i zawodowa wszystkich, którzy o tym wiedzieli.',
 'e_phum_zal'),

('phum-zal-045', 'PHUM-ZAL',
 'Która z poniższych postaw najlepiej odzwierciedla profesjonalizm lekarski:',
 '[
   {"id":"a","text":"Podejmowanie decyzji medycznych wyłącznie na podstawie opinii pacjenta"},
   {"id":"b","text":"Działanie zgodnie z aktualną wiedzą medyczną i dobrem pacjenta"},
   {"id":"c","text":"Wykonywanie poleceń przełożonych bez względu na etykę"},
   {"id":"d","text":"Unikanie trudnych rozmów z pacjentem, by nie wywołać stresu"},
   {"id":"e","text":"Trzymanie się rutyny bez aktualizowania wiedzy"}
 ]'::jsonb,
 'b',
 'Profesjonalizm lekarski (wg Physician Charter ABIM/ACP-ASIM/EFIM 2002) opiera się na trzech zasadach: prymat dobra pacjenta, autonomia pacjenta oraz sprawiedliwość społeczna, realizowanych przez aktualną wiedzę medyczną (EBM) i dziesięć obowiązków zawodowych. Klinicznie: profesjonalizm to kompetencja + etyka + komunikacja w jednym — nie wystarczy „wiedzieć", trzeba też „działać dla dobra pacjenta" i „komunikować się skutecznie".',
 'e_phum_zal'),

('phum-zal-046', 'PHUM-ZAL',
 'Pacjent prosi lekarza o wypisanie fałszywego zaświadczenia w celu uzyskania zwolnienia z pracy. Co powinien zrobić lekarz:',
 '[
   {"id":"a","text":"Spełnić prośbę pacjenta z uwagi na trudną sytuację życiową"},
   {"id":"b","text":"Poinformować pracodawcę pacjenta"},
   {"id":"c","text":"Odmówić wystawienia zaświadczenia i wyjaśnić swoje stanowisko"},
   {"id":"d","text":"Wystawić zaświadczenie, ale bez wpisania diagnozy"},
   {"id":"e","text":"Skierować pacjenta do innego lekarza"}
 ]'::jsonb,
 'c',
 'Wystawienie poświadczenia nieprawdy w dokumencie urzędowym (zwolnienie L4) to przestępstwo (art. 271 KK) oraz przewinienie zawodowe wg KEL (art. 41 — lekarz nie wydaje zaświadczeń niezgodnych z prawdą). Lekarz musi odmówić i wyjaśnić powody — informowanie pracodawcy naruszałoby tajemnicę lekarską. Klinicznie: warto eksplorować przyczyny prośby — czasem to sygnał wypalenia, mobbingu lub niewypowiedzianej choroby psychicznej, w której zwolnienie byłoby uzasadnione.',
 'e_phum_zal'),

('phum-zal-047', 'PHUM-ZAL',
 'Która z poniższych sytuacji najlepiej ilustruje zachowanie lekarza zgodne z zasadą poufności:',
 '[
   {"id":"a","text":"Rozmowa o stanie zdrowia pacjenta na korytarzu z kolegą z pracy"},
   {"id":"b","text":"Wydanie dokumentacji pacjenta rodzinie bez jego zgody"},
   {"id":"c","text":"Przechowywanie danych pacjenta w niezabezpieczonym komputerze"},
   {"id":"d","text":"Omawianie wyników badań w osobnym pomieszczeniu, przy zamkniętych drzwiach"},
   {"id":"e","text":"Wysyłanie wyników badań na niezaszyfrowany email"}
 ]'::jsonb,
 'd',
 'Tajemnica lekarska (art. 40 ustawy o zawodach lekarza, art. 23 KEL, art. 9 RODO — dane szczególnej kategorii) wymaga: fizycznego zabezpieczenia rozmów (osobne pomieszczenie, zamknięte drzwi), technicznego zabezpieczenia danych (szyfrowanie, hasła), zgody pacjenta na ujawnianie informacji osobom trzecim (w tym rodzinie). Rozmowy na korytarzu, niezabezpieczone dane i ujawnianie rodzinie bez zgody to naruszenia tajemnicy. Klinicznie: zwykle pomijane „naruszenia codzienne" (raporty zmiany w windzie, wyniki na monitorze widocznym z poczekalni) wymagają systematycznej refleksji.',
 'e_phum_zal'),

('phum-zal-048', 'PHUM-ZAL',
 'Warunkiem niezbędnym dla zaistnienia zjawiska empatii na poziomie tkanki mózgowej są:',
 '[
   {"id":"a","text":"Neurony istoty czarnej"},
   {"id":"b","text":"Neurony lustrzane"},
   {"id":"c","text":"Neurony kisspeptynowe"},
   {"id":"d","text":"Komórki mikrogleju"},
   {"id":"e","text":"Komórki Purkinjego"}
 ]'::jsonb,
 'b',
 'Neurony lustrzane (mirror neurons) odkrył zespół Giacomo Rizzolatti w Parmie (1990s) u makaków, następnie udokumentowano je u ludzi (kora przedruchowa, dolny zakręt czołowy, dolny płacik ciemieniowy). Aktywują się zarówno przy wykonywaniu, jak i obserwowaniu czynności — neurobiologiczna podstawa rozumienia intencji i empatii. Neurony istoty czarnej (dopaminergiczne) — Parkinson, kisspeptynowe — rozród, mikroglej — odporność OUN. Klinicznie: dysfunkcja systemu lustrzanego jest hipotetycznym mechanizmem deficytów społecznych w spektrum autyzmu.',
 'e_phum_zal'),

('phum-zal-049', 'PHUM-ZAL',
 'Do obowiązków zawodowych lekarza należy:',
 '[
   {"id":"a","text":"Stałe podnoszenie kwalifikacji zawodowych"},
   {"id":"b","text":"Uczciwość"},
   {"id":"c","text":"Zachowanie tajemnicy lekarskiej"},
   {"id":"d","text":"Wszystkie wyżej wymienione"},
   {"id":"e","text":"Tylko zachowanie tajemnicy lekarskiej"}
 ]'::jsonb,
 'd',
 'Kodeks Etyki Lekarskiej i ustawa o zawodach lekarza nakładają szereg obowiązków: doskonalenie zawodowe (art. 18 ustawy — punkty edukacyjne), uczciwość/prawdomówność (art. 1 KEL), tajemnica lekarska (art. 23–29 KEL), poszanowanie godności pacjenta, działanie zgodne z aktualną wiedzą, niezawisłość zawodowa. Klinicznie: te trzy wymienione są klasycznym trio fundamentalnym — bez aktualnej wiedzy nie ma kompetencji, bez uczciwości nie ma zaufania, bez tajemnicy nie ma relacji terapeutycznej.',
 'e_phum_zal'),

('phum-zal-050', 'PHUM-ZAL',
 'W chronicznym stresie organizm wytwarza nadmierne ilości hormonu stresu, czyli:',
 '[
   {"id":"a","text":"Dopaminy"},
   {"id":"b","text":"Estradiolu"},
   {"id":"c","text":"Leptyny"},
   {"id":"d","text":"Kortyzolu"},
   {"id":"e","text":"Insuliny"}
 ]'::jsonb,
 'd',
 'Kortyzol to główny glukokortykoid wydzielany przez korę nadnerczy w odpowiedzi na stres (oś HPA: podwzgórze → CRH → przysadka → ACTH → kora nadnerczy → kortyzol). W chronicznym stresie dochodzi do trwałej hiperkortyzolemii — skutki: insulinooporność, otyłość brzuszna, immunosupresja, atrofia hipokampa (zaburzenia pamięci), osteopenia, nadciśnienie. Klinicznie: chroniczny stres = przewlekły wzrost kortyzolu = przyspieszone starzenie i podatność na cukrzycę typu 2, zespół metaboliczny, depresję.',
 'e_phum_zal'),

('phum-zal-051', 'PHUM-ZAL',
 'Sposób pełnienia roli lekarza w relacji lekarz–pacjent zależy od:',
 '[
   {"id":"a","text":"Wiedzy i umiejętności zawodowych lekarza"},
   {"id":"b","text":"Osobowości lekarza"},
   {"id":"c","text":"Rodzaju schematów poznawczych lekarza i behawioralnych stosunków międzyludzkich"},
   {"id":"d","text":"Wszystkich wyżej wymienionych"},
   {"id":"e","text":"Tylko wiedzy zawodowej"}
 ]'::jsonb,
 'd',
 'Sposób pełnienia roli lekarza to wypadkowa wielu czynników: kompetencje merytoryczne (wiedza + umiejętności), osobowość (np. Big Five — ekstrawersja, ugodowość), schematy poznawcze (uprzedzenia, biasy diagnostyczne) oraz wzorce relacyjne (style przywiązania, doświadczenia rodzinne). Klinicznie: świadomość własnych schematów (np. odruchu korygującego, przeniesienia) to fundament profesjonalnej relacji — stąd rola superwizji i grup Balinta.',
 'e_phum_zal'),

('phum-zal-052', 'PHUM-ZAL',
 'Istnieją różne protokoły i schematy mnemotechniczne ułatwiające przekazywanie niepomyślnych lub poważnych wiadomości pacjentom, m.in. powszechnie stosowany jest algorytm SPIKES. Pierwszym etapem jest S–Setting, czyli przygotowanie warunków do rozmowy. Spośród poniższych opcji wybierz prawidłowo rozwinięty i wyjaśniony jeden z dalszych etapów algorytmu:',
 '[
   {"id":"a","text":"P–Perception, czyli ocena tego, co pacjent już wie lub podejrzewa na temat swojego stanu zdrowia i jak interpretuje swoją aktualną sytuację zdrowotną"},
   {"id":"b","text":"I–Instruction, czyli przekazanie szczegółowych zaleceń terapeutycznych dotyczących dalszego postępowania"},
   {"id":"c","text":"K–Knowledge, czyli przekazanie szerokiego zakresu informacji medycznych bez uprzedniego sprawdzenia poziomu ich zrozumienia przez pacjenta"},
   {"id":"d","text":"E–Explanation, czyli szczegółowe wyjaśnienie medycznych aspektów choroby"},
   {"id":"e","text":"S–Summary, czyli krótkie podsumowanie bez zaplanowania dalszych działań"}
 ]'::jsonb,
 'a',
 'SPIKES (Baile/Buckman 2000): Setting (warunki rozmowy) → Perception (co pacjent już wie/przypuszcza) → Invitation (czy chce wiedzieć i ile) → Knowledge (przekazanie informacji — w sposób stopniowy, sprawdzający zrozumienie) → Emotions (reakcja na emocje, np. NURSE) → Strategy/Summary (plan dalszych działań). Dystraktory pomieszały litery z innymi protokołami lub błędnie opisały etapy. Klinicznie: pominięcie P (Perception) to najczęstszy błąd — lekarz zaczyna od informacji bez sprawdzenia stanu wiedzy/wyobrażeń pacjenta.',
 'e_phum_zal'),

('phum-zal-053', 'PHUM-ZAL',
 'Która z poniższych sytuacji może być zaliczona jako eustres:',
 '[
   {"id":"a","text":"Problem alkoholowy członka najbliższej rodziny"},
   {"id":"b","text":"Choroba nowotworowa"},
   {"id":"c","text":"Nowe wyzwanie zawodowe"},
   {"id":"d","text":"Bycie świadkiem traumatycznego wypadku samochodowego"},
   {"id":"e","text":"Strata bliskiej osoby"}
 ]'::jsonb,
 'c',
 'Eustres to stres mobilizujący, postrzegany jako wyzwanie (nie zagrożenie) i wiążący się z pozytywnymi emocjami (ekscytacja, motywacja). Klasyczne przykłady: awans, nowa praca, ślub, narodziny dziecka, egzamin do specjalizacji. Pozostałe opcje to dystres (traumatyczny, wyczerpujący). Klinicznie: ten sam bodziec (np. nowa praca) może być eustresem lub dystresem zależnie od oceny poznawczej (Lazarus & Folkman) — kluczem nie jest natura bodźca, lecz interpretacja.',
 'e_phum_zal'),

('phum-zal-054', 'PHUM-ZAL',
 'Zgodnie z Kodeksem Etyki Lekarskiej, najwyższym nakazem etycznym lekarza jest:',
 '[
   {"id":"a","text":"Sprawiedliwość"},
   {"id":"b","text":"Wolność w wyrażaniu opinii"},
   {"id":"c","text":"Dobro pacjenta"},
   {"id":"d","text":"Dobro podmiotu leczniczego"},
   {"id":"e","text":"Lojalność wobec zespołu"}
 ]'::jsonb,
 'c',
 'Salus aegroti suprema lex esto („dobro chorego najwyższym prawem") — naczelna zasada Kodeksu Etyki Lekarskiej (art. 2 KEL, art. 6 KEL po nowelizacji 2024). Z tej zasady wywodzą się szczegółowe powinności: beneficiencja (działanie dla dobra), non-maleficiencja (nieszkodzenie), poszanowanie autonomii i sprawiedliwość (cztery zasady Beauchampa-Childressa). Klinicznie: gdy pojawia się konflikt (np. lojalność wobec zarządu szpitala vs dobro pacjenta), dobro pacjenta zawsze przeważa — to fundamentalna zasada profesjonalizmu.',
 'e_phum_zal'),

('phum-zal-055', 'PHUM-ZAL',
 'Do kluczowych kompetencji miękkich w pracy lekarza zaliczamy:',
 '[
   {"id":"a","text":"Komunikatywność"},
   {"id":"b","text":"Umiejętność pracy w zespole"},
   {"id":"c","text":"Umiejętność radzenia sobie ze stresem"},
   {"id":"d","text":"Wszystkie wymienione"},
   {"id":"e","text":"Tylko komunikatywność"}
 ]'::jsonb,
 'd',
 'Kompetencje miękkie (soft skills) lekarza to niemerytoryczne umiejętności kluczowe dla skutecznej praktyki: komunikacja (z pacjentem, rodziną, zespołem), praca zespołowa (interdyscyplinarność, TeamSTEPPS, SBAR przy przekazywaniu pacjenta), radzenie sobie ze stresem i emocjami, empatia, zarządzanie czasem, przywództwo. Klinicznie: dane pokazują, że 70% błędów medycznych wynika z deficytów komunikacji w zespole (analizy NHS, Joint Commission), nie z braku wiedzy.',
 'e_phum_zal'),

('phum-zal-056', 'PHUM-ZAL',
 'Którego z niżej podanych określeń nie zaliczamy do cech choroby jako roli społecznej (wg T. Parsonsa):',
 '[
   {"id":"a","text":"Osoba chora samodzielnie lub/i przy pomocy otoczenia ma obowiązek szukania kompetentnej pomocy i obowiązek współpracy w celu wyzdrowienia"},
   {"id":"b","text":"Osoba chora powinna uważać swój stan za niepożądany i podejmować samodzielnie lub/i przy pomocy otoczenia wysiłki w celu wyzdrowienia"},
   {"id":"c","text":"Przezwyciężenie choroby poprzez podjęcie decyzji o wyzdrowieniu jest niemożliwe; postawa wyrażająca chęć powrotu do zdrowia jest niezbędna, ale nie jest wystarczająca do jego osiągnięcia. Tym samym osoba chora nie jest odpowiedzialna za swój stan, bo wyzdrowienie wymaga odpowiednich zabiegów terapeutycznych"},
   {"id":"d","text":"Człowiek chory nie ma prawa być zwolnionym z pełnienia normalnych ról i zadań"},
   {"id":"e","text":"Choroba ma charakter wyłącznie biologiczny, niezależny od kontekstu społecznego"}
 ]'::jsonb,
 'd',
 'Talcott Parsons (1951) opisał sick role — chorobę jako rolę społeczną z dwoma prawami i dwoma obowiązkami: PRAWA — zwolnienie z normalnych ról społecznych/zawodowych oraz brak odpowiedzialności za stan; OBOWIĄZKI — chcieć wyzdrowieć (uważać stan za niepożądany) oraz szukać kompetentnej pomocy i z nią współpracować. Opcja D odwraca jedno z praw. Klinicznie: koncepcja Parsonsa pomaga zrozumieć, dlaczego społeczeństwo kontroluje legitymizację choroby (zwolnienia, renty) — nie każde subiektywne odczucie choroby jest społecznie akceptowane.',
 'e_phum_zal'),

('phum-zal-057', 'PHUM-ZAL',
 'Postawy społeczne wobec niepełnosprawności to sposób, w jaki społeczeństwo postrzega osoby z niepełnosprawnościami oraz jak traktuje je w różnych aspektach życia. W zależności od kultury, edukacji, polityki i indywidualnych doświadczeń, postawy te mogą się różnić, jednak istnieje kilka głównych typów postaw. Jedną z nich jest postawa paternalistyczna. Proszę wskazać na czym polega ta postawa:',
 '[
   {"id":"a","text":"Kładzie nacisk na szacunek, empatię i wsparcie dla osób z niepełnosprawnościami. To postawa, która uznaje godność, prawa i wartość każdej osoby, niezależnie od jej zdolności fizycznych lub intelektualnych"},
   {"id":"b","text":"Odnosi się do podejścia, które ma na celu zmianę społecznych norm, zwiększenie świadomości oraz promowanie równości i integracji osób z niepełnosprawnościami. Stara się przełamać stereotypy, dyskryminację i marginalizację, które mogą dotyczyć osób z niepełnosprawnościami"},
   {"id":"c","text":"To postawa, która nie jest ani pozytywna, ani negatywna wobec osób z niepełnosprawnościami. Charakteryzuje się brakiem silnych opinii czy uprzedzeń wobec tej grupy społecznej"},
   {"id":"d","text":"Odnosi się do traktowania osób z niepełnosprawnością w sposób, który z jednej strony może wynikać z troski i chęci pomocy, ale z drugiej strony wprowadza ograniczenia w ich autonomię i niezależność"},
   {"id":"e","text":"Postawa otwarcie wroga, oparta na niechęci i odrzuceniu osób z niepełnosprawnościami"}
 ]'::jsonb,
 'd',
 'Paternalizm (od *pater* — ojciec) to postawa „opiekuńczo-ograniczająca" — wynika z dobrych intencji (troska, chęć pomocy), ale odbiera autonomię osobie z niepełnosprawnością („wiem lepiej, czego potrzebujesz"). Opcja A opisuje postawę humanistyczną/godnościową, B — emancypacyjną/aktywistyczną, C — neutralną/obojętną. Klinicznie: paternalizm w opiece nad osobami z niepełnosprawnością intelektualną to pułapka — wpływa na decyzje medyczne podejmowane „za pacjenta", a nie „z pacjentem".',
 'e_phum_zal'),

('phum-zal-058', 'PHUM-ZAL',
 'W sytuacji zaawansowanego postępu choroby, który z poniższych mechanizmów radzenia sobie jest uważany za nieadaptacyjny i może pogarszać relacje rodzinne:',
 '[
   {"id":"a","text":"Wspólne uczestnictwo w grupach wsparcia"},
   {"id":"b","text":"Zaprzeczanie faktycznemu stanowi zdrowia pacjenta"},
   {"id":"c","text":"Otwarte wyrażanie emocji i uczuć wobec bliskich"},
   {"id":"d","text":"Planowanie i ustalanie wspólnych celów na przyszłość"},
   {"id":"e","text":"Korzystanie z profesjonalnej opieki paliatywnej"}
 ]'::jsonb,
 'b',
 'Zaprzeczanie (denial) to prymitywny mechanizm obronny wg klasyfikacji Vaillanta — może być adaptacyjne krótkoterminowo (bezpośrednio po diagnozie, daje czas na adaptację), ale chroniczne zaprzeczanie blokuje: adherence, planowanie końca życia (advance directives), pożegnania i zamknięcie spraw rodzinnych. Pozostałe opcje to mechanizmy dojrzałe/adaptacyjne. Klinicznie: model żałoby antycypacyjnej Kübler-Ross zakłada przejście przez zaprzeczanie, nie utknięcie w nim — zadanie zespołu paliatywnego to delikatne wsparcie tego przejścia.',
 'e_phum_zal'),

('phum-zal-059', 'PHUM-ZAL',
 'Które z poniższych twierdzeń dotyczących dokumentowania przez lekarza podejrzenia występowania przemocy w rodzinie jest prawdziwe:',
 '[
   {"id":"a","text":"Lekarz powinien ograniczyć się do zapisania, że „podejrzewa przemoc\", bez opisu objawów"},
   {"id":"b","text":"Lekarz powinien dokładnie opisać obserwowane obrażenia i zachowania pacjenta, unikając subiektywnych ocen"},
   {"id":"c","text":"Dokumentacja powinna być prowadzona tylko wtedy, gdy pacjent złoży oficjalne zawiadomienie"},
   {"id":"d","text":"Opis obrażeń nie jest konieczny, jeśli nie ma dowodu fizycznego przemocy"},
   {"id":"e","text":"Wpis powinien zawierać jedynie diagnozę ICD-10, bez dodatkowych szczegółów"}
 ]'::jsonb,
 'b',
 'Procedura Niebieskiej Karty (ustawa o przeciwdziałaniu przemocy domowej) oraz dobre praktyki kliniczne wymagają obiektywnego, dokładnego opisu: lokalizacja, wielkość, kolor obrażeń (np. „siniec 4×3 cm, zielono-żółty, w okolicy lewego oka"), opis stanu psychicznego i zachowania pacjenta oraz wypowiedzi pacjenta in extenso (cudzysłów). Bez ocen subiektywnych typu „wydaje się być ofiarą przemocy" — to dla biegłych. Klinicznie: dobra dokumentacja jest dowodem w postępowaniu karnym i często decyduje o ochronie ofiary; obowiązek prowadzenia istnieje niezależnie od woli pacjenta.',
 'e_phum_zal'),

('phum-zal-060', 'PHUM-ZAL',
 'Które z poniższych czynników najbardziej zwiększa ryzyko przemocy domowej w ujęciu socjologicznym:',
 '[
   {"id":"a","text":"Wysoki poziom wykształcenia obu partnerów"},
   {"id":"b","text":"Równość ekonomiczna w związku"},
   {"id":"c","text":"Przekonania patriarchalne i akceptacja stereotypowych ról płciowych"},
   {"id":"d","text":"Wspólne wychowanie dzieci"},
   {"id":"e","text":"Bliskość emocjonalna partnerów"}
 ]'::jsonb,
 'c',
 'W ujęciu socjologicznym (teorie feministyczne, model ekologiczny Heise, dane WHO Multi-Country Study) głównym czynnikiem ryzyka przemocy domowej są przekonania patriarchalne i akceptacja stereotypowych ról płciowych — legitymizują dominację jednego partnera i kontrolę. Czynniki chroniące: wykształcenie, równość ekonomiczna, sieci wsparcia. Klinicznie: szybkie pytania przesiewowe (HITS, HARK, WAST) pomagają identyfikować ofiary; szczególna czujność u kobiet w ciąży — w tym okresie ryzyko przemocy wzrasta.',
 'e_phum_zal'),

('phum-zal-061', 'PHUM-ZAL',
 'Który z poniższych czynników społecznych najsilniej sprzyja przemocy wobec osób starszych w rodzinach wielopokoleniowych:',
 '[
   {"id":"a","text":"Nadopiekuńczość dzieci wobec rodziców"},
   {"id":"b","text":"Tradycja wspólnego zamieszkiwania z osobami starszymi"},
   {"id":"c","text":"Przeciążenie opieką i brak wsparcia społecznego dla opiekunów"},
   {"id":"d","text":"Wysokie świadczenia emerytalne seniorów"},
   {"id":"e","text":"Aktywność społeczna seniorów"}
 ]'::jsonb,
 'c',
 'Przemoc wobec osób starszych (elder abuse) — głównym czynnikiem ryzyka w rodzinach wielopokoleniowych jest caregiver burden (przeciążenie opiekuna) w połączeniu z brakiem wsparcia społecznego/instytucjonalnego. Opiekun wyczerpany, samotny, bez przerw — częściej dopuszcza się zaniedbań, przemocy psychicznej i ekonomicznej. Klinicznie: ocena obciążenia opiekuna (np. Zarit Burden Interview) to standard w geriatrii — pomoc opiekunowi (respite care, wsparcie socjalne) jest profilaktyką przemocy.',
 'e_phum_zal'),

('phum-zal-062', 'PHUM-ZAL',
 'W systemach ochrony zdrowia typu Beveridge, takich jak w Wielkiej Brytanii, jednym z potencjalnych zagrożeń systemowych jest:',
 '[
   {"id":"a","text":"Nadmierna konkurencja między prywatnymi ubezpieczycielami"},
   {"id":"b","text":"Ryzyko duplikowania ubezpieczeń w obrębie jednej populacji"},
   {"id":"c","text":"Wydłużony czas oczekiwania na świadczenia zdrowotne przy ograniczonej liczbie zasobów"},
   {"id":"d","text":"Brak centralnego planowania i nadzoru nad systemem opieki zdrowotnej"},
   {"id":"e","text":"Brak powszechnego dostępu do podstawowej opieki zdrowotnej"}
 ]'::jsonb,
 'c',
 'Model Beveridge''a (UK NHS, kraje skandynawskie, Hiszpania, Włochy) — finansowanie z podatków ogólnych, państwo jest głównym płatnikiem i często właścicielem placówek. Zalety: powszechność, niskie koszty administracyjne, równość dostępu. Wady: kolejki do świadczeń planowych (ograniczone zasoby vs zapotrzebowanie), wpływ polityki. Model Bismarcka (Niemcy, Francja, Polska) opiera się na składkach ubezpieczeniowych. Klinicznie: w NHS UK czasy oczekiwania na zabiegi planowe (np. ortopedia, kardiochirurgia) mogą wynosić wiele miesięcy.',
 'e_phum_zal'),

('phum-zal-063', 'PHUM-ZAL',
 'Który z poniższych modeli finansowania systemów ochrony zdrowia jest najbardziej podatny na nierówności społeczne:',
 '[
   {"id":"a","text":"Powszechne ubezpieczenia zdrowotne finansowane ze składek proporcjonalnych do dochodów"},
   {"id":"b","text":"System finansowany głównie z podatków ogólnych (budżet państwa)"},
   {"id":"c","text":"System oparty na prywatnym ubezpieczeniu zdrowotnym bez regulacji państwowych"},
   {"id":"d","text":"Model mieszany z dominacją finansowania publicznego"},
   {"id":"e","text":"System spółdzielczo-wspólnotowy z subsydiowaniem najuboższych"}
 ]'::jsonb,
 'c',
 'System prywatny bez regulacji (najbliższy modelowi USA przed ACA) generuje największe nierówności: dostęp uzależniony od zdolności płatniczej, medical bankruptcy jako częsta przyczyna upadłości osobistych, gorsze wskaźniki zdrowotne w grupach niskodochodowych. Modele publiczne (Beveridge, Bismarck) i mieszane minimalizują nierówności. Klinicznie: nierówności w zdrowiu (health inequalities) mierzone są m.in. gradientem śmiertelności w stosunku do statusu socjoekonomicznego (raporty Marmota); im bardziej prywatny system, tym stromszy gradient.',
 'e_phum_zal'),

('phum-zal-064', 'PHUM-ZAL',
 'Które z poniższych najlepiej wyjaśnia, dlaczego osoby o niskim statusie ekonomicznym rzadziej uczestniczą w badaniach przesiewowych:',
 '[
   {"id":"a","text":"Brak świadomości zdrowotnej we wszystkich grupach społecznych"},
   {"id":"b","text":"Równy dostęp do programów profilaktycznych w systemie publicznym"},
   {"id":"c","text":"Bariery finansowe związane z kosztami pośrednimi, jak transport i utrata dochodu"},
   {"id":"d","text":"Mniejsza liczba schorzeń przewlekłych w populacji o niskich dochodach"},
   {"id":"e","text":"Brak zainteresowania profilaktyką wśród osób biedniejszych"}
 ]'::jsonb,
 'c',
 'Koszty pośrednie (transport, dzień wolny w pracy, opieka nad dziećmi, parking) tworzą istotną barierę nawet w bezpłatnych programach przesiewowych. Dodatkowo: bariery językowe, niższe zaufanie do systemu, mniejszy „health literacy", fatalizm zdrowotny. Klinicznie: skuteczne programy uwzględniają outreach (mobilne mammobusy, autobusy szczepień), przypomnienia SMS, refundację transportu, godziny popołudniowe — to zmniejsza gradient społeczny w korzystaniu z profilaktyki.',
 'e_phum_zal'),

('phum-zal-065', 'PHUM-ZAL',
 'Które z poniższych działań najskuteczniej ogranicza wpływ barier finansowych na przestrzeganie zaleceń terapeutycznych:',
 '[
   {"id":"a","text":"Redukcja liczby wizyt lekarskich i badań laboratoryjnych"},
   {"id":"b","text":"Zwiększenie samodzielności pacjenta poprzez dostęp do internetu"},
   {"id":"c","text":"Wprowadzenie refundacji leków oraz programów wsparcia finansowego dla pacjentów"},
   {"id":"d","text":"Skrócenie czasu konsultacji medycznych w celu redukcji kosztów jednostkowych"},
   {"id":"e","text":"Ograniczenie dostępu do nowoczesnych terapii"}
 ]'::jsonb,
 'c',
 'Refundacja leków (w Polsce — listy refundacyjne MZ, program 65+, leki bezpłatne dla dzieci) oraz programy lekowe w chorobach przewlekłych to najskuteczniejsze interwencje systemowe zmniejszające cost-related non-adherence (rezygnacja z leków z powodu kosztów). Klinicznie: pacjenci kardiologiczni, onkologiczni, z RZS — bez refundacji wielu nie kontynuowałoby leczenia. Skuteczna terapia generuje długoterminowe oszczędności (mniej hospitalizacji, powikłań).',
 'e_phum_zal'),

('phum-zal-066', 'PHUM-ZAL',
 'Jakiej funkcji nie pełniły świątynie Asklepiosa w starożytności:',
 '[
   {"id":"a","text":"Były miejscem leczenia i kultu zdrowia"},
   {"id":"b","text":"Były głównym ośrodkiem chirurgii wojskowej"},
   {"id":"c","text":"Pełniły rolę sanatoriów i miejsc modlitwy o uzdrowienie"},
   {"id":"d","text":"Były miejscem edukacji przyszłych lekarzy"},
   {"id":"e","text":"Były miejscem rytuałów inkubacyjnych (snu leczniczego)"}
 ]'::jsonb,
 'b',
 'Asklepiejony (najsłynniejsze: Epidauros, Kos, Pergamon) to religijno-lecznicze sanktuaria poświęcone Asklepiosowi. Praktykowano enkoimesis (inkubację — sen w świątyni, podczas którego bóg miał ukazać sposób leczenia), terapie wodne, dietoterapię, hipoterapię. Były też ośrodkami edukacji (Hipokrates kształcił się w Kos). Chirurgia wojskowa rozwijała się głównie w armii rzymskiej (Galen) — nie w asklepiejonach. Klinicznie/historycznie: świątynie Asklepiosa są uważane za pierwowzór szpitala i sanatorium.',
 'e_phum_zal'),

('phum-zal-067', 'PHUM-ZAL',
 'Co było głównym źródłem wiedzy medycznej w średniowiecznych klasztorach:',
 '[
   {"id":"a","text":"Alchemiczne traktaty arabskie"},
   {"id":"b","text":"Praktyka chirurgiczna"},
   {"id":"c","text":"Antyczne teksty greckie i rzymskie przetłumaczone na łacinę"},
   {"id":"d","text":"Empiryczne obserwacje rolników i zielarzy"},
   {"id":"e","text":"Eksperymenty na zwłokach"}
 ]'::jsonb,
 'c',
 'Medycyna klasztorna wczesnego średniowiecza (VI–XII w.) opierała się głównie na łacińskich tłumaczeniach dzieł Hipokratesa, Galena, Dioskuridesa, Celsusa, przechowywanych i kopiowanych w skryptoriach (m.in. Monte Cassino, St. Gallen). Klasztorne ogrody ziołowe (herbularium) uzupełniały praktykę. Traktaty arabskie weszły do obiegu europejskiego dopiero XI–XII w. (Constantinus Africanus, Toledo), chirurgia była zakazana mnichom („Ecclesia abhorret a sanguine"). Klinicznie/historycznie: stąd termin „klasztorne ziołolecznictwo" — fundament europejskiej fitoterapii.',
 'e_phum_zal'),

('phum-zal-068', 'PHUM-ZAL',
 'Które z poniższych stwierdzeń o medycynie renesansowej jest najbardziej nieprecyzyjne lub wprowadzające w błąd, choć wydaje się logiczne:',
 '[
   {"id":"a","text":"Medycyna renesansu całkowicie odrzuciła nauki Galena"},
   {"id":"b","text":"Renesans to okres intensywnego rozwoju anatomii"},
   {"id":"c","text":"Lekarze zaczęli stosować metody eksperymentalne i obserwację"},
   {"id":"d","text":"Druk pomógł w szerzeniu wiedzy medycznej"},
   {"id":"e","text":"Renesans był okresem powstania pierwszych podręczników anatomicznych z rycinami"}
 ]'::jsonb,
 'a',
 'Renesans NIE odrzucił Galena „całkowicie" — proces był stopniowy. Andreas Vesalius w „De humani corporis fabrica" (1543) skorygował błędy Galena, ale wielu lekarzy nadal nauczało wg Galena jeszcze w XVII–XVIII w. Paracelsus krytykował go bardziej radykalnie, ale stanowił mniejszość. Pozostałe stwierdzenia są prawdziwe: anatomia (Vesalius, Eustachiusz), eksperyment i obserwacja, druk (od 1450 — Gutenberg), bogato ilustrowane atlasy. Klinicznie/historycznie: rewizja Galena trwała blisko 150 lat — typowy przykład zmiany paradygmatu Kuhna.',
 'e_phum_zal'),

('phum-zal-069', 'PHUM-ZAL',
 'Które z poniższych stwierdzeń najlepiej opisuje wkład Marcella Malpighiego w medycynę XVII wieku:',
 '[
   {"id":"a","text":"Wprowadzenie pierwszej szczepionki przeciwko ospie"},
   {"id":"b","text":"Odkrycie zastawek żylnych"},
   {"id":"c","text":"Udowodnienie istnienia naczyń włosowatych za pomocą mikroskopu"},
   {"id":"d","text":"Skonstruowanie pierwszego stetoskopu"},
   {"id":"e","text":"Opisanie krążenia płucnego"}
 ]'::jsonb,
 'c',
 'Marcello Malpighi (1628–1694), włoski lekarz i anatom, w 1661 r. pierwszy zaobserwował naczynia włosowate w płucach żaby — domykając teorię krążenia Williama Harveya („De motu cordis", 1628), który przewidywał ich istnienie, ale nie miał dowodu. Odkrycie zastawek żylnych — Fabricius ab Aquapendente (XVI w.), pierwsza szczepionka — Jenner (1796), stetoskop — Laennec (1816), krążenie płucne — Ibn al-Nafis (XIII w.) i Servet (1553). Klinicznie/historycznie: od Malpighiego nazwano też ciałka Malpighiego w nerce i śledzionie oraz warstwę Malpighiego w naskórku.',
 'e_phum_zal'),

('phum-zal-070', 'PHUM-ZAL',
 'Jakie znaczenie miało dzieło „Micrographia" Roberta Hooke''a dla rozwoju medycyny w XVII wieku:',
 '[
   {"id":"a","text":"Było pierwszym podręcznikiem chirurgii"},
   {"id":"b","text":"Wprowadziło koncepcję mikroskopowej obserwacji struktur biologicznych"},
   {"id":"c","text":"Opisało metody anestezji eterowej"},
   {"id":"d","text":"Było fundamentem teorii szczepień ochronnych"},
   {"id":"e","text":"Wprowadziło pierwszą klasyfikację chorób"}
 ]'::jsonb,
 'b',
 'Robert Hooke (1635–1703) w „Micrographii" (1665) opublikował pierwsze ilustracje obserwacji mikroskopowych struktur biologicznych — w tym plastry korka, w których dostrzegł komory nazwane „cell" (komórka) — początek terminologii cytologicznej. Dzieło popularyzowało mikroskopię i zainspirowało Leeuwenhoeka. Klinicznie/historycznie: „Micrographia" była bestsellerem naukowym epoki (Samuel Pepys zapisał, że czytał ją do trzeciej w nocy) i otworzyła drogę do teorii komórkowej (Schleiden, Schwann, 1838–1839) oraz patologii komórkowej Virchowa.',
 'e_phum_zal'),

('phum-zal-071', 'PHUM-ZAL',
 'Które z poniższych stwierdzeń dotyczących Edwarda Jennera i jego osiągnięcia z 1796 roku jest fałszywe:',
 '[
   {"id":"a","text":"Wykorzystał materiał z krosty osoby chorej na ospę krowią do zaszczepienia chłopca"},
   {"id":"b","text":"Uważany jest za twórcę pierwszej skutecznej szczepionki"},
   {"id":"c","text":"Jego metoda została od razu zaakceptowana przez środowisko medyczne i społeczeństwo, dzięki czemu w drugiej połowie XIX wieku doszło do eradykacji ospy"},
   {"id":"d","text":"Przeprowadził eksperyment bez wcześniejszego uzyskania zgody władz medycznych"},
   {"id":"e","text":"Inspiracją było ludowe obserwowanie, że dojarki rzadziej chorowały na ospę prawdziwą"}
 ]'::jsonb,
 'c',
 'Edward Jenner w 1796 r. zaszczepił 8-letniego Jamesa Phippsa materiałem z krosty dojarki Sarah Nelmes chorej na ospę krowią (cowpox). Jednak: metoda spotkała się z silnym oporem medycznym i społecznym (karykatury Gillraya — ludzie z głowami krów), pełna akceptacja zajęła dekady, a eradykacja ospy nastąpiła dopiero w 1980 r. (deklaracja WHO), nie w XIX w. Opcja C zawiera dwa błędy: szybką akceptację i datę eradykacji. Klinicznie/historycznie: ospa prawdziwa to jedyna ludzka choroba eradykowana (poliomyelitis i odra są celami w toku).',
 'e_phum_zal'),

('phum-zal-072', 'PHUM-ZAL',
 'Jaką rolę odegrał Rudolf Virchow w medycynie XIX wieku:',
 '[
   {"id":"a","text":"Opracował pierwszą skuteczną szczepionkę przeciwko gruźlicy"},
   {"id":"b","text":"Uważał, że choroby mają wyłącznie podłoże psychiczne"},
   {"id":"c","text":"Sformułował teorię patologii komórkowej, podkreślając rolę komórki jako jednostki choroby"},
   {"id":"d","text":"Powrócił do twierdzenia, że wszystkie choroby wywodzą się z nierównowagi humorów"},
   {"id":"e","text":"Wprowadził pojęcie antyseptyki w chirurgii"}
 ]'::jsonb,
 'c',
 'Rudolf Virchow (1821–1902), niemiecki patolog, w „Die Cellularpathologie" (1858) sformułował zasadę „omnis cellula e cellula" („każda komórka pochodzi z komórki") i tezę, że choroba ma swoje podłoże w komórce — to fundament współczesnej patologii. Szczepionkę przeciw gruźlicy (BCG) opracowali Calmette i Guérin (1921), antyseptykę — Lister (1867). Klinicznie/historycznie: Virchow był też ojcem medycyny społecznej („medycyna jest nauką społeczną, a polityka niczym innym jak medycyną w skali makro") oraz aktywnym politykiem (Reichstag, opozycja do Bismarcka).',
 'e_phum_zal'),

('phum-zal-073', 'PHUM-ZAL',
 'Które wydarzenie najlepiej symbolizuje początek nowoczesnej transplantologii w XX wieku:',
 '[
   {"id":"a","text":"Pierwszy udany przeszczep serca wykonany przez Christiaana Barnarda w 1967 roku"},
   {"id":"b","text":"Odkrycie grup krwi przez Karla Landsteinera w 1901 roku"},
   {"id":"c","text":"Pierwszy przeszczep nerki między bliźniętami jednojajowymi wykonany przez Josepha Murraya w 1954 roku"},
   {"id":"d","text":"Wprowadzenie cyklosporyny do leczenia immunosupresyjnego w 1983 roku"},
   {"id":"e","text":"Pierwsza transplantacja szpiku przez Edwarda Donnalla Thomasa w 1956 roku"}
 ]'::jsonb,
 'c',
 'Joseph Murray w 1954 r. w Bostonie wykonał pierwszy długoterminowo udany przeszczep narządu — nerki od Ronalda Herricka dla brata bliźniaka Richarda (bliźnięta jednojajowe — brak bariery immunologicznej). To otworzyło erę nowoczesnej transplantologii. Nagroda Nobla 1990 dla Murraya. Przeszczep Barnarda (1967) był spektakularny, ale pacjent zmarł po 18 dniach; cyklosporyna i grupy krwi to przełomy techniczne, ale późniejsze lub wcześniejsze. Klinicznie/historycznie: do dziś przeszczep nerki pozostaje najczęstszym narządowym przeszczepem.',
 'e_phum_zal'),

('phum-zal-074', 'PHUM-ZAL',
 'Która z poniższych cech najlepiej odzwierciedla kierunek rozwoju medycyny personalizowanej:',
 '[
   {"id":"a","text":"Uniwersalne protokoły leczenia oparte na badaniach populacyjnych"},
   {"id":"b","text":"Podejmowanie decyzji terapeutycznych wyłącznie na podstawie objawów klinicznych"},
   {"id":"c","text":"Dostosowanie leczenia do indywidualnych cech genetycznych, środowiskowych i stylu życia pacjenta"},
   {"id":"d","text":"Eliminacja konieczności badań diagnostycznych poprzez sztuczną inteligencję"},
   {"id":"e","text":"Standaryzacja farmakoterapii niezależnie od profilu pacjenta"}
 ]'::jsonb,
 'c',
 'Medycyna personalizowana (precision medicine) to model integrujący: profil genetyczny/genomowy (np. farmakogenomika — CYP2D6, CYP2C19), biomarkery (np. HER2 w raku piersi → trastuzumab), dane środowiskowe i stylu życia, mikrobiom. Stoi w opozycji do tradycyjnego „one size fits all". Klinicznie: klasyczne przykłady to dobór leków onkologicznych wg ekspresji markerów (EGFR, ALK, PD-L1), warfarynoterapia wg genotypu CYP2C9/VKORC1, dawkowanie tiopuryn wg TPMT.',
 'e_phum_zal'),

('phum-zal-075', 'PHUM-ZAL',
 'Hilary Koprowski, polski wirusolog, zapisał się w historii jako twórca pierwszej skutecznej szczepionki przeciwko:',
 '[
   {"id":"a","text":"Odrze"},
   {"id":"b","text":"Gruźlicy"},
   {"id":"c","text":"Poliomyelitis (chorobie Heinego–Medina)"},
   {"id":"d","text":"Wściekliźnie"},
   {"id":"e","text":"WZW typu B"}
 ]'::jsonb,
 'c',
 'Hilary Koprowski (1916–2013), polski wirusolog, w 1950 r. opracował pierwszą żywą, atenuowaną szczepionkę doustną przeciwko poliomyelitis — wcześniej niż Sabin (1957). Pierwsze próby na ludziach w 1950 r. (Letchworth Village, USA). Albert Sabin udoskonalił szczepionkę OPV, Jonas Salk opracował szczepionkę inaktywowaną (IPV, 1955). Koprowski pracował też nad szczepionką przeciw wściekliźnie (HDCV), ale pierwsza szczepionka przeciw wściekliźnie to dzieło Pasteura (1885). Klinicznie/historycznie: Koprowski to obok Curie-Skłodowskiej najwybitniejszy polski naukowiec medyczny XX w.',
 'e_phum_zal'),

('phum-zal-076', 'PHUM-ZAL',
 'Komunikacja z pacjentem obejmująca gesty, mimikę twarzy i ruchy ciała to:',
 '[
   {"id":"a","text":"Paralingwistyka"},
   {"id":"b","text":"Kinezjetyka"},
   {"id":"c","text":"Proksemika"},
   {"id":"d","text":"Żadna z powyższych"},
   {"id":"e","text":"Chronemika"}
 ]'::jsonb,
 'b',
 'Kinezjetyka (kinezyka, kinesics) to nauka o gestach, mimice, postawie i ruchach ciała w komunikacji — termin wprowadzony przez Raya Birdwhistella w latach 50. XX w. Paralingwistyka dotyczy cech głosu (ton, tempo, modulacja), proksemika — dystansu interpersonalnego (Hall), chronemika — wykorzystania czasu. Klinicznie: obserwacja kinezjetyki pacjenta (np. odwrócenie wzroku przy temacie traumatycznym, zacisk dłoni przy pytaniu o alkohol) dostarcza informacji niedostępnych werbalnie.',
 'e_phum_zal'),

('phum-zal-077', 'PHUM-ZAL',
 'Rodzaj stresu o pozytywnym znaczeniu:',
 '[
   {"id":"a","text":"Hiperstres"},
   {"id":"b","text":"Hipostres"},
   {"id":"c","text":"Dystres"},
   {"id":"d","text":"Eustres"},
   {"id":"e","text":"Neustres"}
 ]'::jsonb,
 'd',
 'Eustres (gr. *eu* — „dobry") to stres mobilizujący, motywujący, postrzegany jako wyzwanie. Termin wprowadzony przez Hansa Selye''go w opozycji do dystresu (stres szkodliwy, wyczerpujący). Eustres towarzyszy ślubom, awansom, sportowi, nauce. Hiperstres to przeciążenie, hipostres — niedostymulowanie (nuda). Klinicznie: brak eustresu (zbyt mało wyzwań) bywa równie szkodliwy co dystres — koncepcja „yerkes-dodson curve" pokazuje, że istnieje optymalny poziom pobudzenia dla wydajności.',
 'e_phum_zal'),

('phum-zal-078', 'PHUM-ZAL',
 'W którym roku życia dziecko nabiera świadomości nieprzemijalności śmierci?',
 '[
   {"id":"a","text":"5"},
   {"id":"b","text":"7"},
   {"id":"c","text":"9"},
   {"id":"d","text":"3"},
   {"id":"e","text":"11"}
 ]'::jsonb,
 'b',
 'Etapy rozwoju pojęcia śmierci (wg Speece & Brent, 1984): 3–5 r.ż. — śmierć jako sen, odwracalna, wybiórcza; ok. 7 r.ż. — pełne zrozumienie nieodwracalności (nieprzemijalności) śmierci, jej finalności; ok. 9 r.ż. — pojęcie powszechności („wszyscy, w tym ja, umrzemy") i przyczynowości biologicznej. Klinicznie: świadomość rozwojowego pojmowania śmierci jest kluczowa w pediatrii onkologicznej, paliatywnej i w rozmowach o stratach — 5-latek po stracie rodzica może pytać, „kiedy mama wróci".',
 'e_phum_zal'),

('phum-zal-079', 'PHUM-ZAL',
 'Protokołem przekazywania negatywnych wiadomości nie jest:',
 '[
   {"id":"a","text":"NURSE"},
   {"id":"b","text":"SPIKES"},
   {"id":"c","text":"EMPATIA"},
   {"id":"d","text":"ABCDE"},
   {"id":"e","text":"BREAKS"}
 ]'::jsonb,
 'a',
 'NURSE to akronim werbalnych technik empatycznej reakcji (Naming, Understanding, Respecting, Supporting, Exploring) — narzędzie wewnątrz rozmowy, nie struktura całej rozmowy. Protokoły przekazywania trudnych wiadomości to: SPIKES (Baile/Buckman), ABCDE (Rabow), EMPATIA (polski), BREAKS (Narayanan). Klinicznie: NURSE doskonale uzupełnia SPIKES, szczególnie w fazie E (Emotions) — gdy pacjent reaguje emocjonalnie, lekarz używa NURSE.',
 'e_phum_zal'),

('phum-zal-080', 'PHUM-ZAL',
 'Który z protokołów przekazywania informacji negatywnych wyraźnie wskazuje, że w przypadku przeprowadzenia szczególnie trudnej rozmowy z pacjentem/rodziną należy to odnotować w dokumentacji?',
 '[
   {"id":"a","text":"SPIKES"},
   {"id":"b","text":"ABCDE"},
   {"id":"c","text":"EMPATIA"},
   {"id":"d","text":"Żaden z powyższych"},
   {"id":"e","text":"BREAKS"}
 ]'::jsonb,
 'c',
 'EMPATIA (polski protokół trudnych rozmów) w literze A zawiera obowiązek „Adnotacji" — czyli udokumentowania w karcie pacjenta faktu przeprowadzonej rozmowy, jej tematu, reakcji pacjenta i ustaleń. SPIKES, ABCDE i BREAKS koncentrują się na przebiegu rozmowy, nie kładąc tak silnego nacisku na zapis. Klinicznie: udokumentowanie chroni lekarza prawnie, daje informację zespołowi i pomaga w ciągłości opieki (kolejni lekarze nie powtarzają trudnej rozmowy ani nie przekazują sprzecznych informacji).',
 'e_phum_zal'),

('phum-zal-081', 'PHUM-ZAL',
 'Co należy wykonać, gdy zdrowy pacjent prosi o wystawienie zwolnienia z pracy?',
 '[
   {"id":"a","text":"Napisać zwolnienie"},
   {"id":"b","text":"Stanowczo wyjaśnić swoje stanowisko i odmówić"},
   {"id":"c","text":"Wystawić zwolnienie bez wpisywania diagnozy"},
   {"id":"d","text":"Wystawić zwolnienie krótsze niż wnioskuje pacjent"},
   {"id":"e","text":"Przekierować pacjenta do innego lekarza"}
 ]'::jsonb,
 'b',
 'Wystawienie fałszywego zaświadczenia (zwolnienie L4 dla osoby zdrowej) to przestępstwo (art. 271 KK — poświadczenie nieprawdy) i naruszenie art. 41 KEL („lekarz wystawia zaświadczenia lekarskie wyłącznie na podstawie aktualnego badania"). Lekarz musi odmówić i wyjaśnić powody — żaden „kompromisowy" wariant (skrócone, bez diagnozy, „przerzucenie kolegi") nie jest dopuszczalny. Klinicznie: warto eksplorować przyczyny prośby — czasem to maska problemów psychicznych, mobbingu, sytuacji rodzinnej, w których pomoc lekarza mogłaby być inna, lecz uprawniona.',
 'e_phum_zal'),

('phum-zal-082', 'PHUM-ZAL',
 'Definicja cierpienia w chorobie przewlekłej nie obejmuje:',
 '[
   {"id":"a","text":"Skutków choroby"},
   {"id":"b","text":"Jednostki chorobowej"},
   {"id":"c","text":"Przyczyn choroby"},
   {"id":"d","text":"Cech choroby"},
   {"id":"e","text":"Objawów cierpienia"}
 ]'::jsonb,
 'b',
 'Definicja cierpienia jako zjawiska psychologicznego obejmuje przyczyny, cechy, objawy i skutki cierpienia — wszystkie odnoszą się do subiektywnego, podmiotowego przeżycia pacjenta. Jednostka chorobowa to kategoria biomedyczna/nozologiczna (np. cukrzyca, RZS, depresja) — opisuje patologię, nie cierpienie. Klinicznie: ta sama jednostka chorobowa może powodować radykalnie różne cierpienie u różnych pacjentów; oddzielenie „disease" (jednostka chorobowa) od „illness" (przeżycie choroby) i „suffering" (cierpienie) to fundament medycyny narracyjnej.',
 'e_phum_zal'),

('phum-zal-083', 'PHUM-ZAL',
 'Osoba doświadczająca poczucia beznadziei, braku sensu życia itp. przechodzi przez kryzys:',
 '[
   {"id":"a","text":"Społeczny"},
   {"id":"b","text":"Moralny"},
   {"id":"c","text":"Transcendentny"},
   {"id":"d","text":"Egzystencjalny"},
   {"id":"e","text":"Tożsamościowy"}
 ]'::jsonb,
 'd',
 'Kryzys egzystencjalny dotyczy fundamentalnych pytań o sens życia, wolność, samotność i śmiertelność (klasyczne tematy Frankla, Yaloma). Pojawia się szczególnie przy diagnozie choroby przewlekłej/terminalnej, utracie bliskiej osoby, kryzysie wieku średniego. Kryzys moralny dotyczy konfliktu wartości, transcendentny — relacji z sacrum, społeczny — izolacji. Klinicznie: kryzys egzystencjalny w chorobie terminalnej wymaga interwencji typu logoterapia Frankla lub dignity therapy Chochinova — nie wystarcza farmakoterapia antydepresyjna.',
 'e_phum_zal'),

('phum-zal-084', 'PHUM-ZAL',
 'Jak nazywana jest metoda aktywnego słuchania (akronim opisujący niewerbalne aspekty)?',
 '[
   {"id":"a","text":"SOLER"},
   {"id":"b","text":"NURSE"},
   {"id":"c","text":"SPIKES"},
   {"id":"d","text":"EMPATIA"},
   {"id":"e","text":"ABCDE"}
 ]'::jsonb,
 'a',
 'SOLER (Gerard Egan, „The Skilled Helper") to akronim niewerbalnych aspektów aktywnego słuchania: Squarely (twarzą), Open (otwarta postawa), Lean (lekkie pochylenie), Eye contact (kontakt wzrokowy), Relaxed (zrelaksowanie). NURSE i EMPATIA — reakcje werbalne/protokoły, SPIKES i ABCDE — protokoły przekazywania trudnych wiadomości. Klinicznie: SOLER można świadomie wdrożyć w każdej wizycie — szczególnie przy pacjencie w kryzysie, gdy słowa mogą zaszkodzić, ale postawa zawsze komunikuje obecność.',
 'e_phum_zal'),

('phum-zal-085', 'PHUM-ZAL',
 'W oparciu o humanistyczne podejście Carla Rogersa powstała teoria/metoda:',
 '[
   {"id":"a","text":"Dialogu motywującego"},
   {"id":"b","text":"Terapii poznawczo-behawioralnej"},
   {"id":"c","text":"Psychoanalizy"},
   {"id":"d","text":"Terapii systemowej"},
   {"id":"e","text":"Terapii Gestalt"}
 ]'::jsonb,
 'a',
 'Dialog Motywujący (Miller & Rollnick, lata 80.) wyrasta z psychologii humanistycznej Rogersa — w szczególności z koncepcji bezwarunkowej akceptacji, empatycznego zrozumienia i autentyczności terapeuty. MI różni się od klasycznej terapii Rogersa dyrektywnością (lekarz aktywnie wzmacnia „mowę zmiany"). CBT — Beck/Ellis, psychoanaliza — Freud, terapia systemowa — Bowen/Minuchin, Gestalt — Perls. Klinicznie: MI jest evidence-based w uzależnieniach, otyłości, cukrzycy, adherence — wszędzie, gdzie ambiwalencja blokuje zmianę.',
 'e_phum_zal'),

('phum-zal-086', 'PHUM-ZAL',
 'Wskaż poprawny przebieg etapów wypalenia zawodowego według APA:',
 '[
   {"id":"a","text":"Miesiąc miodowy, przebudzenie, szorstkość, wypalenie pełnoobjawowe, odradzanie się"},
   {"id":"b","text":"Przebudzenie, miesiąc miodowy, szorstkość, wypalenie pełnoobjawowe, odradzanie się"},
   {"id":"c","text":"Szorstkość, miesiąc miodowy, przebudzenie, wypalenie pełnoobjawowe, odradzanie się"},
   {"id":"d","text":"Miesiąc miodowy, szorstkość, przebudzenie, wypalenie pełnoobjawowe, odradzanie się"},
   {"id":"e","text":"Wypalenie pełnoobjawowe, szorstkość, przebudzenie, miesiąc miodowy, odradzanie się"}
 ]'::jsonb,
 'a',
 'Pięć faz wypalenia wg APA: miesiąc miodowy (entuzjazm, idealizacja) → przebudzenie (urealnienie, pierwsze rozczarowania) → szorstkość (drażliwość, spadek wydajności, konflikty) → wypalenie pełnoobjawowe (apatia, cynizm, somatyzacja) → odradzanie się (rekonstrukcja). Klinicznie: faza „szorstkości" to moment krytyczny dla interwencji — w tej fazie objawy są jeszcze odwracalne; pełnoobjawowe wypalenie wymaga już zmiany pracy lub dłuższej przerwy.',
 'e_phum_zal'),

('phum-zal-087', 'PHUM-ZAL',
 'Hilary Koprowski wynalazł szczepionkę na:',
 '[
   {"id":"a","text":"Polio"},
   {"id":"b","text":"Odrę"},
   {"id":"c","text":"Wściekliznę"},
   {"id":"d","text":"Gruźlicę"},
   {"id":"e","text":"Tężec"}
 ]'::jsonb,
 'a',
 'Hilary Koprowski (1916–2013), polski wirusolog pracujący w USA, w 1950 r. opracował pierwszą żywą, atenuowaną doustną szczepionkę przeciwko poliomyelitis — wyprzedzając Sabina (1957). Pierwsze próby kliniczne — Letchworth Village (USA, 1950). Koprowski pracował też nad udoskonaleniem szczepionki przeciw wściekliźnie (HDCV) w Instytucie Wistar, ale autorem pierwszej szczepionki przeciw wściekliźnie jest Louis Pasteur (1885). Klinicznie/historycznie: Koprowski to obok Marii Curie-Skłodowskiej najwybitniejszy polski naukowiec medyczny XX w.',
 'e_phum_zal'),

('phum-zal-088', 'PHUM-ZAL',
 'Ile jest etapów wypalenia zawodowego według Freudenbergera i Northa?',
 '[
   {"id":"a","text":"12"},
   {"id":"b","text":"5"},
   {"id":"c","text":"8"},
   {"id":"d","text":"3"},
   {"id":"e","text":"10"}
 ]'::jsonb,
 'a',
 'Herbert Freudenberger (który ukuł termin „burnout" w 1974 r.) wraz z Gail North opisał 12-etapowy łańcuch wypalenia: 1) przymus udowodnienia się, 2) wzmożone zaangażowanie, 3) zaniedbywanie własnych potrzeb, 4) wypieranie konfliktów, 5) rewizja wartości, 6) zaprzeczanie problemom, 7) wycofanie, 8) zmiany w zachowaniu, 9) depersonalizacja, 10) wewnętrzna pustka, 11) depresja, 12) pełnoobjawowe wypalenie (zagrożenie życia). Klinicznie: model Freudenbergera/Northa pokazuje subtelność progresji — pierwsze etapy są mylone z „bycia ambitnym".',
 'e_phum_zal'),

('phum-zal-089', 'PHUM-ZAL',
 'Wybierz zdanie poprawnie opisujące protokół SPIKES:',
 '[
   {"id":"a","text":"SPIKES to sześcioetapowy protokół przekazywania niepomyślnych wiadomości, którego etapami są kolejno: Setting, Perception, Invitation, Knowledge, Emotions, Strategy/Summary"},
   {"id":"b","text":"SPIKES to akronim opisujący niewerbalne aspekty aktywnego słuchania"},
   {"id":"c","text":"SPIKES to czteroetapowa metoda terapii poznawczo-behawioralnej w leczeniu depresji"},
   {"id":"d","text":"SPIKES to schemat oceny ryzyka samobójstwa stosowany na SOR"},
   {"id":"e","text":"SPIKES to algorytm resuscytacji krążeniowo-oddechowej"}
 ]'::jsonb,
 'a',
 'SPIKES (Baile, Buckman, Lenzi, Glober, Beale, Kudelka — 2000) to sześcioetapowy protokół przekazywania niepomyślnych wiadomości: Setting (warunki rozmowy), Perception (co pacjent już wie/zakłada), Invitation (czy chce wiedzieć i ile), Knowledge (informacja stopniowa, sprawdzanie zrozumienia), Emotions (reakcja na emocje, np. NURSE), Strategy/Summary (plan dalszych działań). Klinicznie: SPIKES to standard światowy w onkologii, opiece paliatywnej i przy informowaniu o ciężkich diagnozach.',
 'e_phum_zal'),

('phum-zal-090', 'PHUM-ZAL',
 'Komunikaty o charakterze krytycznym, stresującym, niosącym znamiona krytyki i rozkazu to komunikaty kierowane według analizy transakcyjnej z pozycji:',
 '[
   {"id":"a","text":"Dorosłego"},
   {"id":"b","text":"Rodzica"},
   {"id":"c","text":"Dziecka"},
   {"id":"d","text":"Opiekuna"},
   {"id":"e","text":"Eksperta"}
 ]'::jsonb,
 'b',
 'Eric Berne w analizie transakcyjnej wyróżnił trzy stany Ego: Rodzic (P — krytyczny lub opiekuńczy, normatywny, „powinieneś"), Dorosły (A — racjonalny, „tu i teraz", oparty na faktach) oraz Dziecko (C — emocje, kreatywność, bunt, uległość). Komunikaty krytyczno-rozkazujące pochodzą z Rodzica Krytycznego. Klinicznie: optymalna komunikacja lekarz–pacjent przebiega w trybie Dorosły–Dorosły; rozkazujący ton („Niech Pan robi co mówię, jestem lekarzem") wywołuje reakcję z Dziecka Buntowniczego lub Dziecka Uległego — w obu przypadkach niszczy adherence.',
 'e_phum_zal'),

('phum-zal-091', 'PHUM-ZAL',
 'Niskie wskaźniki umieralności obserwuje się u:',
 '[
   {"id":"a","text":"Wdów, wdowców"},
   {"id":"b","text":"Osób rozwiedzionych"},
   {"id":"c","text":"Osób pozostających pannami/kawalerami"},
   {"id":"d","text":"Osób pozostających w związkach małżeńskich"},
   {"id":"e","text":"Osób w długotrwałej separacji"}
 ]'::jsonb,
 'd',
 'Liczne badania epidemiologiczne (m.in. Holt-Lunstad 2010 — metaanaliza wsparcia społecznego, polskie dane GUS) pokazują „marriage protective effect" — niższą śmiertelność u osób pozostających w związkach małżeńskich, szczególnie u mężczyzn. Mechanizmy: wsparcie społeczne, lepsze prozdrowotne zachowania, wcześniejsze szukanie pomocy lekarskiej, niższy stres ekonomiczny. Najwyższa śmiertelność — wdowy/wdowcy (zwłaszcza w pierwszym roku po stracie — „widowhood effect"). Klinicznie: ocena sytuacji rodzinnej to istotny element wywiadu, zwłaszcza w geriatrii i kardiologii.',
 'e_phum_zal'),

('phum-zal-092', 'PHUM-ZAL',
 'Model lekarz–pacjent, w którym pacjent może współuczestniczyć w podejmowaniu decyzji odnośnie metody leczenia to model:',
 '[
   {"id":"a","text":"Partnerski"},
   {"id":"b","text":"Opiekuńczy"},
   {"id":"c","text":"Autorytarny"},
   {"id":"d","text":"Paternalistyczny"},
   {"id":"e","text":"Inżynieryjny"}
 ]'::jsonb,
 'a',
 'Model partnerski (mutuality, wzajemne uczestnictwo — Szasz & Hollender) charakteryzuje się shared decision-making — wspólnym podejmowaniem decyzji medycznych. Lekarz dostarcza informacji o opcjach (ich korzyściach, ryzyku, alternatywach), pacjent wnosi swoje wartości i preferencje. Klinicznie: dominuje w chorobach przewlekłych (cukrzyca, NT, astma) i przy decyzjach z wyborem (np. mastektomia vs BCS w raku piersi, dializa vs przeszczep) — w sytuacjach ratunkowych zastępowany autorytarnym.',
 'e_phum_zal'),

('phum-zal-093', 'PHUM-ZAL',
 'Model lekarz–pacjent, w którym jedynie lekarz podejmuje decyzję odnośnie leczenia, a pacjent pozostaje bierny to model:',
 '[
   {"id":"a","text":"Autorytarny"},
   {"id":"b","text":"Partnerski"},
   {"id":"c","text":"Opiekuńczy"},
   {"id":"d","text":"Paternalistyczny"},
   {"id":"e","text":"Inżynieryjny"}
 ]'::jsonb,
 'a',
 'Model autorytarny (aktywność–bierność wg Szasza & Hollendera) — pacjent całkowicie bierny, lekarz w pełni decyzyjny. Najbardziej uzasadniony w sytuacjach ratunkowych (pacjent nieprzytomny, OIOM, sepsa, ostre niedokrwienie). Paternalistyczny różni się tym, że pacjent jest świadomy i uczestniczy, ale lekarz „wie najlepiej" (analogia rodzic–dziecko). Klinicznie: pełna bierność pacjenta poza sytuacjami nagłymi jest niezdrowa — generuje brak adherence i pogarsza długoterminowe wyniki.',
 'e_phum_zal'),

('phum-zal-094', 'PHUM-ZAL',
 'Jaki procent osób w Europie Środkowej (Polska, Węgry) chorujących na nadciśnienie stosuje się do zaleceń lekarzy:',
 '[
   {"id":"a","text":"60%"},
   {"id":"b","text":"30%"},
   {"id":"c","text":"45%"},
   {"id":"d","text":"75%"},
   {"id":"e","text":"90%"}
 ]'::jsonb,
 'a',
 'Dane badań populacyjnych (m.in. NATPOL, WOBASZ dla Polski, dane HungarianHypertension Society) wskazują ok. 60% pacjentów z nadciśnieniem deklarujących compliance z zaleceniami lekarskimi. Realna objektywna adherence (pomiary obiektywne — MEMS, dawkowanie leków) może być niższa. Klinicznie: non-adherence to główna przyczyna niekontrolowanego nadciśnienia i jego powikłań (udar, zawał) — dlatego strategie poprawy compliance (uproszczenie schematu, dawki łączone, refundacja, Dialog Motywujący) są kluczowe w kardiologii prewencyjnej.',
 'e_phum_zal'),

('phum-zal-095', 'PHUM-ZAL',
 'Etap poszukiwania i rozważania zmiany w Dialogu Motywującym to:',
 '[
   {"id":"a","text":"Angażowanie"},
   {"id":"b","text":"Ukierunkowywanie"},
   {"id":"c","text":"Planowanie"},
   {"id":"d","text":"Wywoływanie"},
   {"id":"e","text":"Konfrontowanie"}
 ]'::jsonb,
 'b',
 'Cztery procesy Dialogu Motywującego: Angażowanie (Engaging) → Ukierunkowywanie (Focusing) → Wywoływanie (Evoking) → Planowanie (Planning). Ukierunkowywanie to etap ustalania wspólnego celu rozmowy i obszaru zmiany — pacjent decyduje, w którym obszarze chce coś zmienić (np. dieta vs aktywność vs palenie). Klinicznie: pominięcie ukierunkowywania prowadzi do rozmów rozproszonych — pacjent wychodzi bez konkretnego celu zmiany.',
 'e_phum_zal'),

('phum-zal-096', 'PHUM-ZAL',
 'Do skutków Dialogu Motywującego nie zaliczamy:',
 '[
   {"id":"a","text":"Zwiększenia ryzyka nawrotów"},
   {"id":"b","text":"Lepszych wyników leczenia"},
   {"id":"c","text":"Usprawnienia komunikacji lekarz–pacjent"},
   {"id":"d","text":"Zwiększonej motywacji pacjenta"},
   {"id":"e","text":"Poprawy adherence"}
 ]'::jsonb,
 'a',
 'Dialog Motywujący redukuje ryzyko nawrotów (recidywy) w uzależnieniach i chorobach przewlekłych — opcja A jest odwrotnością rzeczywistych skutków. Udowodnione korzyści MI obejmują: wyższą motywację wewnętrzną, lepsze wyniki kliniczne, usprawnienie komunikacji, poprawę compliance i niższy odsetek dropout z leczenia. Klinicznie: metaanalizy (Lundahl 2010, Rubak 2005) potwierdzają małe do umiarkowanego efekty MI w szerokim spektrum problemów zdrowotnych.',
 'e_phum_zal'),

('phum-zal-097', 'PHUM-ZAL',
 'Podstawą refleksyjnego uczenia się i rozwoju jest:',
 '[
   {"id":"a","text":"Analiza przebytych doświadczeń i nabytej wiedzy"},
   {"id":"b","text":"Bezrefleksyjne przejmowanie wzorców zachowań innych"},
   {"id":"c","text":"Realizacja oczekiwań społecznych"},
   {"id":"d","text":"Ochrona przed zmianami zawodowymi i intrapsychicznymi"},
   {"id":"e","text":"Unikanie krytyki ze strony przełożonych"}
 ]'::jsonb,
 'a',
 'Refleksyjna praktyka (Donald Schön, David Kolb) opiera się na cyklu: doświadczenie → refleksja → konceptualizacja → eksperyment. Klucz to świadoma analiza przebytych sytuacji, własnych decyzji i ich konsekwencji. Schön rozróżnił reflection-in-action (w trakcie) i reflection-on-action (po fakcie). Klinicznie: narzędziami operacjonalizującymi refleksyjność są grupy Balinta, debriefing, journaling, portfolio w kształceniu specjalizacyjnym — wszystko, co pozwala lekarzowi „obejrzeć" siebie z dystansu.',
 'e_phum_zal'),

('phum-zal-098', 'PHUM-ZAL',
 'Dyskryminacja osób starszych w rodzinach wielodzietnych najczęściej spowodowana jest:',
 '[
   {"id":"a","text":"Przeciążeniem opieką i brakiem wsparcia społecznego dla opiekunów"},
   {"id":"b","text":"Wyższym wykształceniem opiekunów"},
   {"id":"c","text":"Zbyt wysokimi świadczeniami emerytalnymi seniorów"},
   {"id":"d","text":"Aktywnością zawodową seniorów"},
   {"id":"e","text":"Stabilną sytuacją finansową rodziny"}
 ]'::jsonb,
 'a',
 'Przemoc i zaniedbanie wobec osób starszych (elder abuse/ageism w rodzinie) wynika głównie z caregiver burden — przeciążenia opiekuna w połączeniu z brakiem wsparcia społecznego i instytucjonalnego. W rodzinach wielodzietnych dodatkowo: konkurencja o zasoby, „rozproszenie odpowiedzialności" między rodzeństwem, brak ustalonego planu opieki. Klinicznie: skala Zarit Burden Interview ocenia obciążenie opiekuna; wsparcie systemowe (respite care, opieka wytchnieniowa, ośrodki dziennego pobytu) to profilaktyka przemocy.',
 'e_phum_zal'),

('phum-zal-099', 'PHUM-ZAL',
 '„Żeby się spalić, trzeba najpierw zapłonąć" to słynne słowa:',
 '[
   {"id":"a","text":"Ayali Pines"},
   {"id":"b","text":"Christiny Maslach"},
   {"id":"c","text":"Herberta Freudenbergera"},
   {"id":"d","text":"Hansa Selye''go"},
   {"id":"e","text":"Philipa Zimbardo"}
 ]'::jsonb,
 'a',
 'Ayala Pines (izraelska psycholog, współpracowniczka Maslach) jest autorką tej często cytowanej myśli — podkreśla paradoks burnoutu: wypaleniu ulegają ludzie pierwotnie najbardziej zaangażowani i idealistyczni. Maslach stworzyła trójkomponentowy model wypalenia (MBI), Freudenberger jako pierwszy opisał burnout (1974), Selye — pionier badań nad stresem, Zimbardo — psychologii społecznej. Klinicznie: paradoks ten jest istotny w profilaktyce burnoutu — szczególnie zagrożeni są lekarze rezydenci i pielęgniarki w pierwszych latach pracy, najbardziej oddani powołaniu.',
 'e_phum_zal'),

('phum-zal-100', 'PHUM-ZAL',
 'Jaka postawa nie należy do aktywnych metod słuchania?',
 '[
   {"id":"a","text":"Przytakiwanie"},
   {"id":"b","text":"Otwarta postawa"},
   {"id":"c","text":"Zachowanie dystansu przynajmniej 3 metrów z pacjentem"},
   {"id":"d","text":"Kontakt wzrokowy"},
   {"id":"e","text":"Lekkie pochylenie w kierunku pacjenta"}
 ]'::jsonb,
 'c',
 'Akronim SOLER opisuje niewerbalne aspekty aktywnego słuchania: Squarely (twarzą), Open (otwarta postawa), Lean (lekkie pochylenie), Eye contact (kontakt wzrokowy), Relaxed (zrelaksowanie). Przytakiwanie i kontakt wzrokowy też wzmacniają zaangażowanie. Dystans ≥3 metrów to dystans publiczny (wg klasyfikacji Halla) — wyklucza intymną relację terapeutyczną. Klinicznie: optymalny dystans w gabinecie to dystans osobisty (0,5–1,2 m) lub społeczny (1,2–3,7 m), nie publiczny.',
 'e_phum_zal'),

('phum-zal-101', 'PHUM-ZAL',
 'Do pracy przychodzi kolega pod wpływem alkoholu, jak reagujesz?',
 '[
   {"id":"a","text":"Zignorujesz, przecież jest to sprawa kolegi"},
   {"id":"b","text":"Zawiadomisz przełożonego lub izbę etyki lekarskiej"},
   {"id":"c","text":"Zwrócisz mu na to uwagę przy wszystkich kolegach"},
   {"id":"d","text":"Napiszesz o tym w mediach społecznościowych"},
   {"id":"e","text":"Zgłosisz to anonimowo dziennikarzom"}
 ]'::jsonb,
 'b',
 'Wg Kodeksu Etyki Lekarskiej (art. 52 — koleżeństwo w zawodzie, art. 1–4 — dobro pacjenta) lekarz ma obowiązek reagowania na zachowania kolegi zagrażające bezpieczeństwu pacjentów. Procedura: eskalacja oficjalna — przełożony lub komisja etyki OIL. Ignorowanie to współudział w zagrożeniu pacjentów; publiczne piętnowanie lub media społecznościowe to naruszenie godności kolegi i KEL. Klinicznie: lekarz pod wpływem alkoholu generuje bezpośrednie ryzyko błędu medycznego — odpowiedzialność zawodową i karną ponoszą też świadkowie, którzy nie zareagowali.',
 'e_phum_zal'),

('phum-zal-102', 'PHUM-ZAL',
 'Rozwiązaniem, które najbardziej zmniejsza prawdopodobieństwo złej diagnozy ze względu na percepcję lekarza jest:',
 '[
   {"id":"a","text":"Przeprowadzanie wizyt pod superwizją drugiego specjalisty"},
   {"id":"b","text":"Skrócenie czasu wywiadu, by uniknąć błędów pamięciowych"},
   {"id":"c","text":"Opieranie się wyłącznie na intuicji klinicznej"},
   {"id":"d","text":"Pomijanie badań dodatkowych przy oczywistej diagnozie"},
   {"id":"e","text":"Unikanie kontaktu emocjonalnego z pacjentem"}
 ]'::jsonb,
 'a',
 'Błędy diagnostyczne związane z percepcją lekarza (heurystyki, anchoring, confirmation bias, availability bias, premature closure) są systemowo redukowane przez drugą parę oczu — konsultacje, superwizję, diagnostic time-outs, multidyscyplinarne MDT. Pozostałe opcje zwiększają ryzyko błędu (skracanie wywiadu, sama intuicja, pominięcie badań). Klinicznie: metody jak „differential diagnosis huddle", lista kontrolna SPADE, czy systemy CDSS (Clinical Decision Support Systems) działają jako zewnętrzny korektor poznawczych skrótów.',
 'e_phum_zal'),

('phum-zal-103', 'PHUM-ZAL',
 'Co warunkuje możliwości empatyczne na poziomie układu nerwowego?',
 '[
   {"id":"a","text":"Mikroglej"},
   {"id":"b","text":"Istota czarna"},
   {"id":"c","text":"Ciało migdałowate"},
   {"id":"d","text":"Neurony lustrzane"},
   {"id":"e","text":"Komórki Purkinjego"}
 ]'::jsonb,
 'd',
 'Neurony lustrzane (mirror neurons), odkryte przez zespół Giacomo Rizzolatti w Parmie (lata 90.), aktywują się zarówno przy wykonywaniu, jak i obserwowaniu czynności — to neurobiologiczny fundament rozumienia intencji drugiej osoby i empatii. Lokalizacja u ludzi: kora przedruchowa (F5/IFG), dolny płacik ciemieniowy. Ciało migdałowate uczestniczy w empatii emocjonalnej (afektywnej), ale neurony lustrzane są bardziej fundamentalne. Mikroglej — immunologia OUN, istota czarna — układ pozapiramidowy, komórki Purkinjego — móżdżek. Klinicznie: hipoteza dysfunkcji systemu lustrzanego jako mechanizmu deficytów społecznych w autyzmie.',
 'e_phum_zal'),

('phum-zal-104', 'PHUM-ZAL',
 'Która z poniższych grup jest najbardziej narażona na nierówności społeczne w zdrowiu?',
 '[
   {"id":"a","text":"Osoby z wyższym wykształceniem"},
   {"id":"b","text":"Osoby o niskim statusie socjoekonomicznym, należące do mniejszości etnicznych i społecznie marginalizowanych"},
   {"id":"c","text":"Mieszkańcy dużych miast"},
   {"id":"d","text":"Osoby aktywne zawodowo"},
   {"id":"e","text":"Osoby w wieku produkcyjnym"}
 ]'::jsonb,
 'b',
 'Nierówności w zdrowiu (health inequalities/disparities) opisuje gradient społeczny — im niższy status socjoekonomiczny (SES), tym gorsze wskaźniki zdrowotne (raporty Marmota, WHO CSDH). Szczególnie kumuluje się to u osób w przecięciu wielu czynników ryzyka: niski SES + mniejszość etniczna + marginalizacja społeczna (bezdomność, migracja, uchodźstwo, niepełnosprawność). Klinicznie: koncepcja intersekcjonalności (Crenshaw) — kumulacja dyskryminacji wymaga wielowymiarowych interwencji (zdrowotnych, socjalnych, edukacyjnych).',
 'e_phum_zal'),

('phum-zal-105', 'PHUM-ZAL',
 'Dlaczego ludzie o niższym statusie społecznym rzadziej uczestniczą w badaniach przesiewowych?',
 '[
   {"id":"a","text":"Z powodu barier finansowych (koszty pośrednie — transport, utrata dochodu) oraz niższego „health literacy\""},
   {"id":"b","text":"Z powodu wyższej świadomości zdrowotnej"},
   {"id":"c","text":"Z powodu nadmiaru wolnego czasu"},
   {"id":"d","text":"Z powodu lepszego dostępu do opieki prywatnej"},
   {"id":"e","text":"Z powodu mniejszej liczby schorzeń przewlekłych"}
 ]'::jsonb,
 'a',
 'Niższe uczestnictwo osób o niskim SES w profilaktyce wynika z kombinacji: koszty pośrednie (transport, parking, dzień wolny w pracy, opieka nad dziećmi), niższy „health literacy" (zrozumienie korzyści, instrukcji), bariera językowa, niższe zaufanie do systemu, fatalizm zdrowotny, brak czasu. Klinicznie: skuteczne programy redukujące te bariery to mobilne mammobusy, autobusy szczepień, outreach w lokalnych społecznościach, przypomnienia SMS, godziny popołudniowe — wszystko, co przybliża profilaktykę do pacjenta zamiast wymagać od niego inicjatywy.',
 'e_phum_zal'),

('phum-zal-106', 'PHUM-ZAL',
 'Jakie są największe problemy systemu opieki zdrowotnej w Wielkiej Brytanii?',
 '[
   {"id":"a","text":"Długie kolejki do świadczeń specjalistycznych, niedobory personelu, wypalenie zawodowe lekarzy oraz niedofinansowanie NHS"},
   {"id":"b","text":"Nadmierne wydatki prywatne pacjentów i brak ubezpieczeń"},
   {"id":"c","text":"Brak centralnego systemu rejestracji pacjentów"},
   {"id":"d","text":"Zbyt szybki dostęp do specjalistów i nadmierna konsumpcja świadczeń"},
   {"id":"e","text":"Dominacja medycyny alternatywnej nad konwencjonalną"}
 ]'::jsonb,
 'a',
 'NHS (National Health Service, model Beveridge''a) zmaga się z: długimi kolejkami do świadczeń planowych (ortopedia, kardiochirurgia — miesiące–lata), niedoborem personelu (lekarze, pielęgniarki), masowym wypaleniem zawodowym (BMA: >40% lekarzy podczas pandemii), niedofinansowaniem względem zapotrzebowania, problemami z A&E (oddziały ratunkowe). Klinicznie: NHS pozostaje wzorem powszechnego dostępu, ale presja demograficzna (starzenie się populacji), inflacja kosztów i niedoinwestowanie powodują kryzys widoczny w mediach od kilku lat.',
 'e_phum_zal'),

('phum-zal-107', 'PHUM-ZAL',
 'Wskaż zdanie fałszywe dotyczące świątyń Asklepiosa:',
 '[
   {"id":"a","text":"Odbywały się w nich ceremonie i ofiary"},
   {"id":"b","text":"Były ostoją dla kapłanów i lekarzy"},
   {"id":"c","text":"Operowano w nich rannych wojowników"},
   {"id":"d","text":"Były miejscem szerzenia nauk o zdrowiu"},
   {"id":"e","text":"Praktykowano w nich inkubację (sen leczniczy)"}
 ]'::jsonb,
 'c',
 'Asklepiejony (Epidauros, Kos, Pergamon) były ośrodkami religijno-leczniczymi: ceremonie, ofiary, inkubacja (sen w świątyni — *enkoimesis*), terapia wodna i dietetyczna, edukacja przyszłych lekarzy (Hipokrates w Kos). Chirurgia wojskowa rozwijała się głównie w armii rzymskiej (Galen jako lekarz gladiatorów i armii) — nie w asklepiejonach. Asklepiejony unikały zabiegów krwawych — wręcz nie wpuszczano rodzących i umierających, by „nie kalać" świętej przestrzeni. Klinicznie/historycznie: asklepiejony uważa się za pierwowzór szpitala i sanatorium, nie szpitala polowego.',
 'e_phum_zal'),

('phum-zal-108', 'PHUM-ZAL',
 'Za przełomowe wydarzenie w historii transplantologii uznaje się:',
 '[
   {"id":"a","text":"Wykonanie pierwszego udanego przeszczepu serca przez Christiaana Barnarda w 1967 r."},
   {"id":"b","text":"Wykonanie udanego przeszczepu nerki u bliźniąt jednojajowych"},
   {"id":"c","text":"Odkrycie grup krwi przez Karla Landsteinera"},
   {"id":"d","text":"Wprowadzenie cyklosporyny do leczenia immunosupresyjnego"},
   {"id":"e","text":"Pierwszy przeszczep szpiku przez E.D. Thomasa w 1956 r."}
 ]'::jsonb,
 'b',
 'Joseph Murray w 1954 r. w Bostonie wykonał pierwszy długoterminowo udany przeszczep narządu — nerki między bliźniętami jednojajowymi (Ronald → Richard Herrick). Brak bariery immunologicznej umożliwił przeżycie, dając „proof of concept" dla transplantacji. Nagroda Nobla 1990. Przeszczep Barnarda (serce, 1967) był spektakularny medialnie, ale pacjent zmarł po 18 dniach; cyklosporyna i grupy krwi to przełomy techniczne, nie symboliczny początek transplantologii. Klinicznie/historycznie: do dziś przeszczep nerki jest najczęstszym narządowym przeszczepem.',
 'e_phum_zal'),

('phum-zal-109', 'PHUM-ZAL',
 'Ożywienie intelektualne medycyny w XI wieku było spowodowane:',
 '[
   {"id":"a","text":"Lepszym dostępem do starożytnych tekstów medycznych (tłumaczenia arabsko-łacińskie, działalność Konstantyna Afrykańczyka)"},
   {"id":"b","text":"Powstaniem pierwszych europejskich uniwersytetów technicznych"},
   {"id":"c","text":"Wynalezieniem druku przez Gutenberga"},
   {"id":"d","text":"Odkryciem Ameryki"},
   {"id":"e","text":"Wprowadzeniem antybiotyków"}
 ]'::jsonb,
 'a',
 'XI-wieczne odrodzenie medycyny europejskiej wynikło z: tłumaczeń arabsko-łacińskich (Konstantyn Afrykańczyk w Monte Cassino — przekład m.in. Hipokratesa, Galena, Awicenny), kontaktu z medycyną arabską przez Sycylię i Hiszpanię (Toledo — szkoła tłumaczy), powstania Szkoły Salernitańskiej (pierwszy europejski ośrodek nauczania medycznego o niereligijnym charakterze). Druk to 1450 r., uniwersytety europejskie — XII–XIII w., odkrycie Ameryki — 1492 r., antybiotyki — XX w. Klinicznie/historycznie: ten okres jest fundamentem scholastycznej medycyny średniowiecza i prowadzi bezpośrednio do renesansu medycznego.',
 'e_phum_zal');

UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*) AS cnt
      FROM public.questions
     WHERE topic_id = 'PHUM-ZAL'
       AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;