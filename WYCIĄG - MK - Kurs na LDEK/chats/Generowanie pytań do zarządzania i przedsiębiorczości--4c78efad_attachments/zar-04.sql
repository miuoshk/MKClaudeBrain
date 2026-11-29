-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-04
-- Temat: Organizacje i otoczenie — typy, sposoby analizy (PESTEL, 5 sil Portera, SWOT)
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 0%, Z2 0%, rozklad po 3 = 20%)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-04-001', 'ZAR-04',
 'Organizacja traktowana jako system otwarty oznacza, że:',
 '[
   {"id":"a","text":"Zamknięty układ, który nie wymienia z otoczeniem ani zasobów, ani informacji"},
   {"id":"b","text":"System otwarty wymieniający z otoczeniem zasoby, informacje i energię"},
   {"id":"c","text":"Zbiór sztywnych procedur regulujących wewnętrzny obieg dokumentów firmy"},
   {"id":"d","text":"Styl kierowania dopasowany do dojrzałości poszczególnych pracowników zespołu"},
   {"id":"e","text":"Pisemny zapis reguł i norm regulujących codzienne funkcjonowanie zespołu"}
 ]'::jsonb,
 'b',
 $E$Organizacja to **system otwarty** — nieustannie wymienia z otoczeniem zasoby, informacje i energię, więc nie da się jej zrozumieć w oderwaniu od tego, co dzieje się wokół. Opcja a opisuje system zamknięty (model nierealistyczny), pozostałe to formalizacja, procedury i przywództwo. Sedno: firma „oddycha" otoczeniem — dostawcami, klientami, prawem, technologią. Gabinet też jest systemem otwartym: zmiana wyceny NFZ czy nowy konkurent w okolicy natychmiast wpływa na jego działanie.$E$,
 'e_zar_2026/1'),

('zar-04-002', 'ZAR-04',
 'Który z poniższych czynników należy do makrootoczenia (na które firma nie ma wpływu)?',
 '[
   {"id":"a","text":"Bezpośredni klienci"},
   {"id":"b","text":"Lokalni konkurenci"},
   {"id":"c","text":"Główni dostawcy"},
   {"id":"d","text":"Inflacja i prawo"},
   {"id":"e","text":"Rynkowi pośrednicy"}
 ]'::jsonb,
 'd',
 $E$**Inflacja i prawo** to typowe elementy makrootoczenia (otoczenia dalszego) — wielkie siły, na które pojedyncza firma nie ma wpływu, a musi się do nich dostosować. Klienci, konkurenci, dostawcy i pośrednicy należą do mikrootoczenia (bliższego, konkurencyjnego), gdzie wpływ jest dwustronny. Sedno rozróżnienia: jeśli firma realnie kształtuje dany czynnik — to mikro; jeśli tylko go znosi — to makro. Z poziomu gabinetu stawka VAT na usługi to makro, a relacja z hurtownią materiałów to mikro.$E$,
 'e_zar_2026/1'),

('zar-04-003', 'ZAR-04',
 'Wskaż podmioty należące do mikrootoczenia (otoczenia konkurencyjnego) firmy:',
 '[
   {"id":"a","text":"Klienci, konkurenci, dostawcy i pośrednicy"},
   {"id":"b","text":"Inflacja, obowiązujące prawo oraz trendy społeczne"},
   {"id":"c","text":"Polityka, ekonomia i rozwój technologii"},
   {"id":"d","text":"Kultura, demografia oraz środowisko naturalne"},
   {"id":"e","text":"Stopy procentowe i wahania kursów walut"}
 ]'::jsonb,
 'a',
 $E$Mikrootoczenie tworzą **klienci, konkurenci, dostawcy i pośrednicy** — podmioty blisko firmy, z którymi wpływ jest obustronny. Pozostałe opcje wymieniają wyłącznie elementy makrootoczenia: inflację, prawo, trendy społeczne, technologię, demografię czy kursy walut. Sedno: mikrootoczenie to „najbliższe sąsiedztwo rynkowe", na które firma codziennie oddziałuje. Dlatego analizę konkurencji prowadzi się właśnie na tym poziomie — to tu toczy się realna walka o klienta.$E$,
 'e_zar_2026/1'),

('zar-04-004', 'ZAR-04',
 'Skrót PESTEL obejmuje czynniki:',
 '[
   {"id":"a","text":"Produkt, cena, miejsce i promocja w marketingu"},
   {"id":"b","text":"Siły, słabości, szanse oraz zagrożenia firmy"},
   {"id":"c","text":"Polityczne, ekonomiczne, społeczne, technologiczne, ekologiczne, prawne"},
   {"id":"d","text":"Rywalizacja, dostawcy, nabywcy, nowi wchodzący i substytuty"},
   {"id":"e","text":"Prostota, oszczędność, przejrzystość oraz harmonizacja"}
 ]'::jsonb,
 'c',
 $E$PESTEL to sześć grup czynników makrootoczenia: **polityczne, ekonomiczne, społeczne, technologiczne, ekologiczne i prawne** (legislacyjne). Pozostałe zestawy to inne narzędzia: marketingowe 4P, analiza SWOT, pięć sił Portera oraz dyrektywy struktury Koźmińskiego. Sedno: PESTEL skanuje wyłącznie otoczenie dalsze — siły, których firma nie kontroluje. To pierwszy ruch przy wejściu na nowy rynek: sprawdzasz prawo, gospodarkę i trendy, zanim policzysz konkurencję.$E$,
 'e_zar_2026/1'),

('zar-04-005', 'ZAR-04',
 'Pięć sił Portera to narzędzie analizy:',
 '[
   {"id":"a","text":"Dalszego makrootoczenia politycznego"},
   {"id":"b","text":"Wnętrza oraz zasobów własnych firmy"},
   {"id":"c","text":"Kultury organizacyjnej przedsiębiorstwa"},
   {"id":"d","text":"Łańcucha wartości tworzonej w firmie"},
   {"id":"e","text":"Otoczenia konkurencyjnego"}
 ]'::jsonb,
 'e',
 $E$Pięć sił Portera służy do analizy **otoczenia konkurencyjnego** (mikrootoczenia) — bada rywalizację w sektorze, siłę dostawców i nabywców, groźbę nowych wchodzących oraz substytutów. Nie dotyczy makrootoczenia (to PESTEL), wnętrza firmy (to VRIO i analiza zasobów) ani kultury. Sedno: Porter mierzy atrakcyjność i „opłacalność" sektora — im silniejsze pięć sił, tym trudniej tam zarabiać. Przed otwarciem gabinetu w danej dzielnicy to ono podpowiada, jak gęsta jest konkurencja.$E$,
 'e_zar_2026/1'),

('zar-04-006', 'ZAR-04',
 'Wskaż elementy wchodzące w skład pięciu sił Portera:
1. rywalizacja w sektorze
2. siła przetargowa dostawców
3. groźba nowych wchodzących
4. poziom inflacji w gospodarce
5. zmiany demograficzne społeczeństwa
6. obowiązujące przepisy podatkowe',
 '[
   {"id":"a","text":"1, 2, 3"},
   {"id":"b","text":"1, 4, 5"},
   {"id":"c","text":"2, 3, 6"},
   {"id":"d","text":"3, 4, 6"},
   {"id":"e","text":"4, 5, 6"}
 ]'::jsonb,
 'a',
 $E$Do pięciu sił Portera należą **rywalizacja w sektorze, siła przetargowa dostawców i groźba nowych wchodzących** (1, 2, 3) — obok siły nabywców i substytutów. Elementy 4, 5 i 6 (inflacja, demografia, podatki) to czynniki makrootoczenia z analizy PESTEL, a nie sił konkurencyjnych. Każdy zestaw je zawierający miesza dwa różne narzędzia. To zmusza do sprawdzenia każdego numeru: czy dotyczy walki w sektorze (Porter), czy szerokiego tła (PESTEL). Pułapka żeruje na pomyleniu obu poziomów otoczenia.$E$,
 'e_zar_2026/1'),

('zar-04-007', 'ZAR-04',
 'Podział organizacji na biznesowe, publiczne i non-profit to typologia według:',
 '[
   {"id":"a","text":"Zasięgu: lokalne, krajowe oraz międzynarodowe"},
   {"id":"b","text":"Wielkości: mikro, małe, średnie i duże"},
   {"id":"c","text":"Struktury: liniowe, funkcjonalne oraz macierzowe"},
   {"id":"d","text":"Celu działania"},
   {"id":"e","text":"Otwartości: otwarte, zamknięte oraz mieszane"}
 ]'::jsonb,
 'd',
 $E$Podział na organizacje biznesowe (nastawione na zysk), publiczne (realizujące zadania państwa) i non-profit (realizujące misję społeczną) to typologia według **celu działania**. Pozostałe opcje to inne kryteria: zasięg, wielkość, typ struktury czy stopień otwartości na otoczenie. Sedno: to *po co* organizacja istnieje decyduje o tej klasyfikacji, a nie jej rozmiar czy budowa. Prywatny gabinet to organizacja biznesowa, przychodnia NFZ ma silny komponent publiczny, a fundacja zdrowia — non-profit.$E$,
 'e_zar_2026/1'),

('zar-04-008', 'ZAR-04',
 'Które narzędzie służy przede wszystkim do analizy makrootoczenia?',
 '[
   {"id":"a","text":"Pięć sił Portera"},
   {"id":"b","text":"Analiza PESTEL"},
   {"id":"c","text":"Łańcuch wartości"},
   {"id":"d","text":"Macierz BCG"},
   {"id":"e","text":"Analiza VRIO"}
 ]'::jsonb,
 'b',
 $E$Do analizy makrootoczenia służy **PESTEL** — skanuje sześć grup sił dalszych: polityczne, ekonomiczne, społeczne, technologiczne, ekologiczne i prawne. Pięć sił Portera bada otoczenie konkurencyjne, łańcuch wartości i VRIO dotyczą wnętrza firmy, a BCG analizuje portfel produktów. Sedno: PESTEL patrzy najszerzej, na tło, którego firma nie kontroluje. Mylenie go z Porterem to klasyczny błąd — oba dotyczą „otoczenia", ale na zupełnie różnych poziomach bliskości.$E$,
 'e_zar_2026/1'),

('zar-04-009', 'ZAR-04',
 'Który z poniższych elementów NIE należy do makrootoczenia?',
 '[
   {"id":"a","text":"Czynniki polityczno-prawne otoczenia"},
   {"id":"b","text":"Czynniki ekonomiczne i gospodarcze"},
   {"id":"c","text":"Bezpośredni konkurenci"},
   {"id":"d","text":"Czynniki technologiczne i innowacyjne"},
   {"id":"e","text":"Czynniki ekologiczne oraz środowiskowe"}
 ]'::jsonb,
 'c',
 $E$Makrootoczenie obejmuje czynniki polityczno-prawne, ekonomiczne, technologiczne i ekologiczne — wszystkie poza wpływem firmy. **Bezpośredni konkurenci** należą do mikrootoczenia (konkurencyjnego), gdzie wpływ jest dwustronny, więc to szukana odpowiedź. Pułapka karze przeoczenie poziomu otoczenia: konkurent też jest „na zewnątrz", ale w bliższym kręgu. Granica: na makro firma reaguje, na mikro realnie oddziałuje. Konkurent w sąsiedniej kamienicy to mikro — możesz na niego odpowiedzieć ceną czy jakością.$E$,
 'e_zar_2026/1'),

('zar-04-010', 'ZAR-04',
 'Analiza SWOT łączy:',
 '[
   {"id":"a","text":"Wyłącznie szanse i zagrożenia płynące z dalszego otoczenia firmy"},
   {"id":"b","text":"Tylko mocne i słabe strony wynikające z wnętrza organizacji"},
   {"id":"c","text":"Pięć sił konkurencyjnych działających w danym sektorze rynku"},
   {"id":"d","text":"Czynniki polityczne, ekonomiczne i technologiczne otoczenia"},
   {"id":"e","text":"Otoczenie z firmą: szanse i zagrożenia z siłami i słabościami"}
 ]'::jsonb,
 'e',
 $E$SWOT **łączy otoczenie z wnętrzem firmy**: szanse i zagrożenia (z otoczenia) zestawia z siłami i słabościami (z wnętrza organizacji). Opcje a i b ujmują tylko połowę modelu, c to Porter, d to PESTEL. Sedno SWOT: jego wartość bierze się właśnie z *połączenia* obu perspektyw — dopiero zestawienie siły firmy z szansą rynku rodzi strategię. Sama lista mocnych stron bez odniesienia do otoczenia jest bezużyteczna.$E$,
 'e_zar_2026/1'),

('zar-04-011', 'ZAR-04',
 'Czym jest otoczenie organizacji?',
 '[
   {"id":"a","text":"Wszystko poza organizacją, co może na nią wpływać"},
   {"id":"b","text":"Wyłącznie bezpośredni klienci oraz odbiorcy produktów firmy"},
   {"id":"c","text":"Tylko wewnętrzne zasoby i kompetencje pracowników organizacji"},
   {"id":"d","text":"Jedynie obowiązujące firmę przepisy prawa gospodarczego"},
   {"id":"e","text":"Wyłącznie działania bezpośrednich konkurentów na rynku"}
 ]'::jsonb,
 'a',
 $E$Otoczenie to **wszystko poza organizacją, co może na nią wpływać** — klienci, konkurenci, dostawcy, prawo, gospodarka, technologia, kultura, demografia, środowisko. Pozostałe opcje są zbyt wąskie: zawężają otoczenie do jednego elementu (klientów, prawa lub konkurentów), myląc część z całością. Sedno: otoczenie jest szerokie i wielowarstwowe, dzieli się na bliższe i dalsze. Dobra organizacja stale je skanuje, zamiast patrzeć tylko do wewnątrz.$E$,
 'e_zar_2026/1'),

('zar-04-012', 'ZAR-04',
 'Wskaż narzędzia służące do analizy otoczenia organizacji:
1. PESTEL
2. pięć sił Portera
3. analiza scenariuszowa
4. rachunek przepływów pieniężnych
5. bilans księgowy',
 '[
   {"id":"a","text":"1, 2, 5"},
   {"id":"b","text":"2, 4, 5"},
   {"id":"c","text":"3, 4, 5"},
   {"id":"d","text":"1, 2, 3"},
   {"id":"e","text":"1, 4, 5"}
 ]'::jsonb,
 'd',
 $E$Narzędziami analizy otoczenia są **PESTEL, pięć sił Portera i analiza scenariuszowa** (1, 2, 3) — kolejno: makrootoczenie, otoczenie konkurencyjne i warianty przyszłości. Elementy 4 i 5 (rachunek przepływów, bilans) to instrumenty sprawozdawczości finansowej, dotyczące wnętrza firmy, a nie jej otoczenia. Każdy zestaw je zawierający jest zatruty pomieszaniem analizy zewnętrznej z wewnętrzną księgowością. To zmusza do oceny każdego numeru: czy patrzy na zewnątrz, czy do środka.$E$,
 'e_zar_2026/1'),

('zar-04-013', 'ZAR-04',
 'Na czym polega analiza scenariuszowa?',
 '[
   {"id":"a","text":"Badanie pięciu sił konkurencyjnych panujących w sektorze"},
   {"id":"b","text":"Rozważanie różnych wariantów możliwej przyszłości"},
   {"id":"c","text":"Analiza mocnych i słabych stron wnętrza organizacji"},
   {"id":"d","text":"Pomiar wartości dodawanej w łańcuchu wartości Portera"},
   {"id":"e","text":"Ocena zasobów według kryteriów cenności oraz rzadkości"}
 ]'::jsonb,
 'b',
 $E$Analiza scenariuszowa polega na **rozważaniu różnych wariantów możliwej przyszłości** — np. wariantu optymistycznego, pesymistycznego i bazowego — by firma była przygotowana na każdy z nich. Pozostałe opcje to inne narzędzia: pięć sił Portera, analiza wnętrza, łańcuch wartości i VRIO. Sedno: scenariusze nie przewidują *jednej* przyszłości, lecz przygotowują na *kilka* możliwych. To cenne w niepewnym otoczeniu — np. przy planowaniu inwestycji w sprzęt zależnej od zmian wyceny świadczeń.$E$,
 'e_zar_2026/1'),

('zar-04-014', 'ZAR-04',
 'Podział organizacji na mikro, małe, średnie i duże to klasyfikacja według:',
 '[
   {"id":"a","text":"Zasięgu: lokalne, krajowe oraz globalne"},
   {"id":"b","text":"Celu: biznesowe, publiczne i non-profit"},
   {"id":"c","text":"Wielkości"},
   {"id":"d","text":"Struktury: liniowe, macierzowe oraz sieciowe"},
   {"id":"e","text":"Otwartości: otwarte oraz zamknięte"}
 ]'::jsonb,
 'c',
 $E$Podział na mikro, małe, średnie i duże to klasyfikacja według **wielkości** organizacji — mierzonej zwykle liczbą zatrudnionych i obrotami. Pozostałe opcje to inne kryteria: zasięg działania, cel, typ struktury oraz stopień otwartości. Sedno: rozmiar wpływa na sposób zarządzania — mikrofirma działa nieformalnie, duża wymaga rozbudowanej struktury. Pojedynczy gabinet to zwykle mikroprzedsiębiorstwo, sieć klinik — średnie lub duże.$E$,
 'e_zar_2026/1'),

('zar-04-015', 'ZAR-04',
 'Który z poniższych elementów NIE wchodzi w skład analizy PESTEL?',
 '[
   {"id":"a","text":"Czynniki polityczne"},
   {"id":"b","text":"Czynniki ekonomiczne i rynkowe"},
   {"id":"c","text":"Czynniki społeczno-kulturowe"},
   {"id":"d","text":"Czynniki technologiczne"},
   {"id":"e","text":"Bezpośredni konkurenci w sektorze"}
 ]'::jsonb,
 'e',
 $E$PESTEL obejmuje czynniki polityczne, ekonomiczne, społeczne, technologiczne, ekologiczne i prawne — wyłącznie makrootoczenie. **Bezpośredni konkurenci** należą do otoczenia konkurencyjnego analizowanego pięcioma siłami Portera, a nie do PESTEL, więc to szukana odpowiedź. Pułapka żeruje na tym, że oba narzędzia dotyczą „otoczenia". Granica jest ostra: PESTEL to dalekie tło bez bezpośredniego wpływu firmy, Porter to bliska walka konkurencyjna, w której firma aktywnie uczestniczy.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-04' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;
