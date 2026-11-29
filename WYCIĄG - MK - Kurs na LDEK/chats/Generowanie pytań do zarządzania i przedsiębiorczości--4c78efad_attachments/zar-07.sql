-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-07
-- Temat: Analiza SWOT — elementy, laczenie, strategie TOWS
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 20%, Z2 0%, rozklad po 3)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-07-001', 'ZAR-07',
 'Co jest istotą analizy SWOT?',
 '[
   {"id":"a","text":"Wyłącznie analiza wnętrza firmy bez odniesienia do jej otoczenia"},
   {"id":"b","text":"Wyłącznie analiza otoczenia bez uwzględnienia wnętrza organizacji"},
   {"id":"c","text":"Zestawienie wnętrza firmy z otoczeniem, pozytywów i negatywów"},
   {"id":"d","text":"Dobór stylu kierowania do dojrzałości poszczególnych pracowników"},
   {"id":"e","text":"Pisemny zapis reguł i procedur regulujących pracę całej firmy"}
 ]'::jsonb,
 'c',
 $E$SWOT to narzędzie analizy strategicznej **zestawiające wnętrze firmy z otoczeniem** oraz czynniki pozytywne z negatywnymi — w czterech polach. Opcje a i b ujmują tylko połowę modelu, d to przywództwo, e to formalizacja. Sedno: wartość SWOT bierze się z *połączenia* obu perspektyw — wnętrza (siły, słabości) i otoczenia (szanse, zagrożenia). Sama lista mocnych stron bez odniesienia do rynku jest bezużyteczna. To pierwszy krok przy planowaniu rozwoju gabinetu.$E$,
 'e_zar_2026/1'),

('zar-07-002', 'ZAR-07',
 'Litera S w analizie SWOT (Strengths) oznacza czynnik:',
 '[
   {"id":"a","text":"Mocne strony — czynnik wewnętrzny, pozytywny"},
   {"id":"b","text":"Szanse — czynnik zewnętrzny, pozytywny"},
   {"id":"c","text":"Zagrożenia — czynnik zewnętrzny, negatywny"},
   {"id":"d","text":"Słabości — czynnik wewnętrzny, negatywny"},
   {"id":"e","text":"Strategie — sposób łączenia czynników"}
 ]'::jsonb,
 'a',
 $E$Litera S (*Strengths*) to **mocne strony — czynnik wewnętrzny i pozytywny**: to, co firma robi dobrze i jakimi zasobami dysponuje. Pozostałe opcje to inne pola SWOT: szanse (zewnętrzne, pozytywne), zagrożenia (zewnętrzne, negatywne) i słabości (wewnętrzne, negatywne). Sedno układu: mocne i słabe strony są wewnątrz, szanse i zagrożenia na zewnątrz. Dla gabinetu mocną stroną może być doświadczony zespół lub dobra lokalizacja.$E$,
 'e_zar_2026/1'),

('zar-07-003', 'ZAR-07',
 'Które elementy SWOT pochodzą z otoczenia zewnętrznego firmy?',
 '[
   {"id":"a","text":"Mocne i słabe strony"},
   {"id":"b","text":"Zasoby i kompetencje firmy"},
   {"id":"c","text":"Procesy i procedury wewnętrzne"},
   {"id":"d","text":"Szanse i zagrożenia"},
   {"id":"e","text":"Kultura i wartości organizacji"}
 ]'::jsonb,
 'd',
 $E$Z otoczenia zewnętrznego pochodzą **szanse i zagrożenia** (O i T) — to, co dzieje się poza firmą i na co ma ona ograniczony wpływ. Mocne i słabe strony, zasoby, procesy oraz kultura to czynniki wewnętrzne. Sedno i najczęstszy haczyk egzaminacyjny: nie wolno mylić strony, po której leży dany czynnik. Rosnący popyt na stomatologię estetyczną to szansa (zewnętrzna); brak zaplecza protetycznego w gabinecie to słabość (wewnętrzna).$E$,
 'e_zar_2026/1'),

('zar-07-004', 'ZAR-07',
 'Wskaż prawdziwe stwierdzenie dotyczące umiejscowienia elementów SWOT.',
 '[
   {"id":"a","text":"Mocne strony i szanse pochodzą z otoczenia zewnętrznego firmy"},
   {"id":"b","text":"Mocne i słabe strony są wewnątrz, szanse i zagrożenia na zewnątrz"},
   {"id":"c","text":"Wszystkie cztery elementy SWOT dotyczą wyłącznie wnętrza firmy"},
   {"id":"d","text":"Słabości i zagrożenia są zawsze wewnętrzne, a reszta zewnętrzna"},
   {"id":"e","text":"Szanse i zagrożenia znajdują się wewnątrz samej organizacji"}
 ]'::jsonb,
 'b',
 $E$Prawdziwe jest, że **mocne i słabe strony są wewnątrz organizacji, a szanse i zagrożenia na zewnątrz**. Pozostałe opcje mylą strony: przypisują mocne strony otoczeniu, umieszczają wszystko wewnątrz albo szanse i zagrożenia wewnątrz. Sedno: to najczęstszy błąd w SWOT — pomylenie osi wewnątrz/na zewnątrz. Test praktyczny: jeśli możesz to zmienić własną decyzją, to czynnik wewnętrzny (siła/słabość); jeśli tylko reagujesz, to zewnętrzny (szansa/zagrożenie).$E$,
 'e_zar_2026/1'),

('zar-07-005', 'ZAR-07',
 'Strategia wykorzystująca mocne strony do złapania szans (maxi-maxi, agresywna) to:',
 '[
   {"id":"a","text":"Strategia WT — defensywna"},
   {"id":"b","text":"Strategia ST — konserwatywna"},
   {"id":"c","text":"Strategia WO — konkurencyjna"},
   {"id":"d","text":"Strategia mieszana — neutralna"},
   {"id":"e","text":"Strategia SO — agresywna"}
 ]'::jsonb,
 'e',
 $E$Strategia **SO** (maxi-maxi, agresywna) wykorzystuje mocne strony, by złapać szanse — to „atak", gdy firma ma i potencjał, i sprzyjające otoczenie. WT jest defensywna (mini-mini), ST konserwatywna (maxi-mini), WO konkurencyjna (mini-maxi). Sedno: SO to najbardziej ofensywny wariant — łączy dwa pozytywy. Gdy gabinet ma świetny zespół (siła), a w okolicy rośnie zamożna dzielnica (szansa), strategią SO jest szybka ekspansja oferty premium.$E$,
 'e_zar_2026/1'),

('zar-07-006', 'ZAR-07',
 'Na czym polega strategia WT (mini-mini, defensywna)?',
 '[
   {"id":"a","text":"Minimalizować słabości i unikać zagrożeń"},
   {"id":"b","text":"Wykorzystać mocne strony do złapania szans"},
   {"id":"c","text":"Nadrobić słabości, by skorzystać z szans"},
   {"id":"d","text":"Użyć mocnych stron do obrony przed zagrożeniami"},
   {"id":"e","text":"Maksymalnie zwiększyć zarówno szanse, jak i zagrożenia"}
 ]'::jsonb,
 'a',
 $E$Strategia **WT** (mini-mini, defensywna) polega na **minimalizowaniu słabości i unikaniu zagrożeń** — to nastawienie na przetrwanie lub odwrót, gdy firma jest słaba, a otoczenie wrogie. Pozostałe opisy to inne strategie: SO (mocne strony + szanse), WO (nadrabianie słabości pod szanse), ST (obrona mocnymi stronami). Sedno: WT łączy dwa negatywy, więc celem jest ograniczenie strat. W praktyce to np. cięcie nierentownych usług, gdy gabinet ma słabą pozycję i rośnie konkurencja.$E$,
 'e_zar_2026/1'),

('zar-07-007', 'ZAR-07',
 'Litera W w skrócie SWOT oznacza:',
 '[
   {"id":"a","text":"Strengths"},
   {"id":"b","text":"Opportunities"},
   {"id":"c","text":"Weaknesses"},
   {"id":"d","text":"Threats"},
   {"id":"e","text":"Wisdom"}
 ]'::jsonb,
 'c',
 $E$Litera W to **Weaknesses** — słabe strony, czyli czynnik wewnętrzny i negatywny: czego firmie brakuje i co działa źle. Strengths to mocne strony, Opportunities to szanse, Threats to zagrożenia, a „Wisdom" w ogóle nie należy do skrótu. Sedno: W i S opisują wnętrze firmy (negatyw i pozytyw). Uczciwe nazwanie słabości — np. braku systemu przypominania o wizytach — jest warunkiem sensownej strategii, bo SWOT nie jest listą życzeń.$E$,
 'e_zar_2026/1'),

('zar-07-008', 'ZAR-07',
 'Litera T w skrócie SWOT oznacza:',
 '[
   {"id":"a","text":"Strengths"},
   {"id":"b","text":"Weaknesses"},
   {"id":"c","text":"Opportunities"},
   {"id":"d","text":"Threats"},
   {"id":"e","text":"Tactics"}
 ]'::jsonb,
 'd',
 $E$Litera T to **Threats** — zagrożenia, czyli czynnik zewnętrzny i negatywny płynący z otoczenia. Strengths i Weaknesses dotyczą wnętrza, Opportunities to szanse zewnętrzne, a „Tactics" nie należy do skrótu. Sedno: T i O opisują otoczenie (negatyw i pozytyw). Zagrożeniem dla gabinetu może być wejście sieciowej kliniki w okolicę albo niekorzystna zmiana wyceny świadczeń — to czynniki spoza firmy.$E$,
 'e_zar_2026/1'),

('zar-07-009', 'ZAR-07',
 'Wskaż cztery strategie powstające z łączenia elementów SWOT (TOWS):
1. SO
2. WO
3. ST
4. PE
5. BCG
6. DIKW',
 '[
   {"id":"a","text":"1, 2, 6"},
   {"id":"b","text":"1, 2, 3"},
   {"id":"c","text":"3, 5, 6"},
   {"id":"d","text":"2, 4, 6"},
   {"id":"e","text":"4, 5, 6"}
 ]'::jsonb,
 'b',
 $E$Strategie z łączenia SWOT to **SO, WO, ST** (1, 2, 3) — oraz czwarta, WT. Elementy 4, 5 i 6 to dystraktory z innych obszarów: „PE" jest fragmentem PESTEL, BCG to macierz portfelowa, DIKW to piramida wiedzy. Każdy zestaw je zawierający miesza różne narzędzia. To zmusza do sprawdzenia każdego symbolu: czy to kombinacja czynników SWOT, czy zupełnie inny model. Pułapka żeruje na podobieństwie skrótów.$E$,
 'e_zar_2026/1'),

('zar-07-010', 'ZAR-07',
 'Na czym polega strategia ST (maxi-mini, konserwatywna)?',
 '[
   {"id":"a","text":"Wykorzystać mocne strony do złapania pojawiających się szans"},
   {"id":"b","text":"Nadrobić własne słabości, aby skorzystać z szans rynkowych"},
   {"id":"c","text":"Minimalizować słabości i jednocześnie unikać zagrożeń"},
   {"id":"d","text":"Maksymalizować słabości i zagrożenia w otoczeniu firmy"},
   {"id":"e","text":"Użyć mocnych stron do obrony przed zagrożeniami"}
 ]'::jsonb,
 'e',
 $E$Strategia **ST** (maxi-mini, konserwatywna) polega na **użyciu mocnych stron do obrony przed zagrożeniami** — firma ma potencjał, ale otoczenie jest wrogie, więc wykorzystuje siłę do osłony. Opcja a to SO, b to WO, c to WT, a d jest absurdalna (nikt nie dąży do maksymalizacji zagrożeń). Sedno: ST łączy wewnętrzny plus z zewnętrznym minusem. Silny gabinet broniący pozycji renomą i lojalnością pacjentów wobec wejścia taniej konkurencji realizuje właśnie strategię ST.$E$,
 'e_zar_2026/1'),

('zar-07-011', 'ZAR-07',
 'Do czego ostatecznie ma prowadzić poprawnie wykonana analiza SWOT?',
 '[
   {"id":"a","text":"Konkretnej decyzji strategicznej"},
   {"id":"b","text":"Spisu marzeń zarządu o przyszłości"},
   {"id":"c","text":"Schematu hierarchii i podległości"},
   {"id":"d","text":"Cennika produktów i usług firmy"},
   {"id":"e","text":"Pisemnego regulaminu pracy zespołu"}
 ]'::jsonb,
 'a',
 $E$SWOT ma prowadzić do **konkretnej decyzji strategicznej** — to nie lista życzeń, lecz narzędzie, które przez łączenie pól (TOWS) wskazuje kierunek działania. Pozostałe opcje to inne dokumenty: marzenia, schemat struktury, cennik czy regulamin. Sedno: sama tabela czterech pól jest bezwartościowa, jeśli nie kończy się wyborem strategii. Dobra analiza gabinetu nie zatrzymuje się na wypisaniu mocnych stron, lecz odpowiada: w co inwestujemy w najbliższym roku.$E$,
 'e_zar_2026/1'),

('zar-07-012', 'ZAR-07',
 'Strategia polegająca na nadrabianiu słabości, by wykorzystać szanse (mini-maxi, konkurencyjna), to:',
 '[
   {"id":"a","text":"Strategia SO — agresywna, maxi-maxi"},
   {"id":"b","text":"Strategia ST — konserwatywna, maxi-mini"},
   {"id":"c","text":"Strategia WO — konkurencyjna, mini-maxi"},
   {"id":"d","text":"Strategia WT — defensywna, mini-mini"},
   {"id":"e","text":"Strategia neutralna bez wyraźnego kierunku"}
 ]'::jsonb,
 'c',
 $E$Strategia **WO** (mini-maxi, konkurencyjna) polega na pokonaniu własnych słabości, by skorzystać z pojawiających się szans — firma widzi okazję, ale musi najpierw nadrobić braki. SO łączy dwa pozytywy, ST broni mocnymi stronami, WT minimalizuje dwa negatywy. Sedno: WO łączy wewnętrzny minus z zewnętrznym plusem, więc kierunek to „inwestuj w usuwanie słabości". Gabinet ze słabą obecnością online, ale rosnącym rynkiem pacjentów szukających w sieci, realizuje WO, budując widoczność cyfrową.$E$,
 'e_zar_2026/1'),

('zar-07-013', 'ZAR-07',
 'Spośród elementów SWOT wskaż te, które są czynnikami wewnętrznymi:
1. mocne strony
2. słabe strony
3. szanse
4. zagrożenia',
 '[
   {"id":"a","text":"1, 3"},
   {"id":"b","text":"2, 4"},
   {"id":"c","text":"3, 4"},
   {"id":"d","text":"1, 2"},
   {"id":"e","text":"2, 3"}
 ]'::jsonb,
 'd',
 $E$Czynnikami wewnętrznymi są **mocne i słabe strony** (1, 2) — leżą w firmie i podlegają jej decyzjom. Szanse i zagrożenia (3, 4) pochodzą z otoczenia, więc każdy zestaw je zawierający miesza obie osie. Sedno i klasyczny haczyk: oś wewnątrz/na zewnątrz musi być trzymana bezbłędnie. Test: zasób lub kompetencja w obrębie gabinetu to czynnik wewnętrzny; cokolwiek dzieje się na rynku czy w prawie — zewnętrzny.$E$,
 'e_zar_2026/1'),

('zar-07-014', 'ZAR-07',
 'Restauracja ma silną markę lokalną, ale słabą obecność online; szansą jest rosnący rynek dostaw. Jaką strategię SWOT ilustruje decyzja o rozbudowie kanałów internetowych?',
 '[
   {"id":"a","text":"Strategia SO — wykorzystanie silnej marki do szybkiej ekspansji"},
   {"id":"b","text":"Strategia WO — poprawa słabych kanałów online, by wejść w dostawy"},
   {"id":"c","text":"Strategia ST — obrona pozycji rynkowej mocną marką lokalną"},
   {"id":"d","text":"Strategia WT — całkowite wycofanie się z rynku gastronomicznego"},
   {"id":"e","text":"Strategia neutralna — utrzymanie obecnego stanu bez zmian"}
 ]'::jsonb,
 'b',
 $E$To strategia **WO**: firma nadrabia słabość (słaba obecność online), by wykorzystać szansę (rosnący rynek dostaw). SO opierałoby się na mocnej stronie, ST na obronie nią, a WT na wycofaniu. Sedno: kluczem jest rozpoznanie, że punktem wyjścia jest *słabość* zestawiona z *szansą* — stąd mini-maxi. Ten sam schemat dotyczy gabinetu: brak rejestracji online (słabość) wobec pacjentów szukających w sieci (szansa) prowadzi do strategii WO — wdrożenia e-rejestracji.$E$,
 'e_zar_2026/1'),

('zar-07-015', 'ZAR-07',
 'Litera S w skrócie SWOT to:',
 '[
   {"id":"a","text":"Systems"},
   {"id":"b","text":"Standards"},
   {"id":"c","text":"Synergy"},
   {"id":"d","text":"Scale"},
   {"id":"e","text":"Strengths"}
 ]'::jsonb,
 'e',
 $E$Litera S to **Strengths** — mocne strony, wewnętrzny i pozytywny element SWOT. Pozostałe opcje to słowa na S z innych obszarów zarządzania (systems, standards, synergy, scale), które nie należą do tego skrótu. Sedno: SWOT składa się dokładnie ze Strengths, Weaknesses, Opportunities i Threats. Pułapka żeruje na mnogości „ładnych" angielskich terminów na S — trzeba znać dokładne rozwinięcie, nie zgadywać po pierwszej literze.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-07' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
