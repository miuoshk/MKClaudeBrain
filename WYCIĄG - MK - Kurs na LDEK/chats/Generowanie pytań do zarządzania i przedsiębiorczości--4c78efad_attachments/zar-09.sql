-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-09
-- Temat: Strategia organizacji — istota, charakterystyka, funkcje
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 7%, Z2 0%, rozklad po 3)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-09-001', 'ZAR-09',
 'Wskaż prawidłową definicję strategii organizacji.',
 '[
   {
      "id": "a",
      "text": "Pisemny zapis reguł i procedur regulujących codzienną pracę całej organizacji"
   },
   {
      "id": "b",
      "text": "Opis mechaniki tego, jak firma tworzy wartość i bezpośrednio na niej zarabia"
   },
   {
      "id": "c",
      "text": "Długofalowa koncepcja osiągania celów i budowania przewagi"
   },
   {
      "id": "d",
      "text": "Dobór stylu kierowania do dojrzałości oraz gotowości poszczególnych podwładnych"
   },
   {
      "id": "e",
      "text": "Bieżące, krótkookresowe decyzje operacyjne podejmowane przez kierowników liniowych"
   }
]'::jsonb,
 'c',
 $E$Strategia to **długofalowa koncepcja osiągania celów i budowania przewagi** — mówi, gdzie organizacja chce być i jak chce tam dojść. Opcja a opisuje formalizację, b model biznesowy, d przywództwo, e decyzje operacyjne. Sedno: strategia działa w długim horyzoncie i całościowo, podczas gdy operacje dotyczą bieżącego dnia. Dla gabinetu strategia to wybór: leczenie premium czy masowa dostępność — kierunek na lata, nie na jutro.$E$,
 'e_zar_2026/1'),

('zar-09-002', 'ZAR-09',
 'Poziom strategii decydujący o tym, w jakich biznesach firma w ogóle ma działać (dywersyfikacja), to strategia:',
 '[
   {
      "id": "a",
      "text": "Korporacyjna"
   },
   {
      "id": "b",
      "text": "Biznesowa konkurencyjna"
   },
   {
      "id": "c",
      "text": "Funkcjonalna działowa"
   },
   {
      "id": "d",
      "text": "Operacyjna bieżąca"
   },
   {
      "id": "e",
      "text": "Taktyczna krótkookresowa"
   }
]'::jsonb,
 'a',
 $E$Strategia **korporacyjna** odpowiada na pytanie, w jakich biznesach firma w ogóle ma być obecna — to poziom dywersyfikacji i portfela działalności. Biznesowa dotyczy wygrywania w danym biznesie, funkcjonalna strategii działów, a poziomy operacyjny i taktyczny to działania krótkookresowe. Sedno: korporacyjna patrzy najszerzej, ponad pojedynczym rynkiem. Decyzja właściciela, czy obok gabinetu otworzyć laboratorium protetyczne, to wybór korporacyjny.$E$,
 'e_zar_2026/1'),

('zar-09-003', 'ZAR-09',
 'Poziom strategii biznesowej (konkurencyjnej) odpowiada na pytanie:',
 '[
   {
      "id": "a",
      "text": "W jakich biznesach firma w ogóle powinna działać"
   },
   {
      "id": "b",
      "text": "Jakie cele realizują pojedyncze działy funkcjonalne"
   },
   {
      "id": "c",
      "text": "Jak rozplanować codzienne zadania operacyjne zespołu"
   },
   {
      "id": "d",
      "text": "Jak wygrać w danym, konkretnym biznesie"
   },
   {
      "id": "e",
      "text": "Jak sformalizować wewnętrzne procedury organizacji"
   }
]'::jsonb,
 'd',
 $E$Strategia **biznesowa** (konkurencyjna) odpowiada na pytanie, jak wygrać w danym, konkretnym biznesie — czyli jak pokonać rywali na wybranym rynku. Opcja a to poziom korporacyjny, b funkcjonalny, c operacyjny, e formalizacja. Sedno: biznesowa skupia się na jednym polu walki i przewadze konkurencyjnej. Dla gabinetu to decyzja, czy wygrywać ceną, czy wyjątkową jakością leczenia w swojej okolicy.$E$,
 'e_zar_2026/1'),

('zar-09-004', 'ZAR-09',
 'Strategia konkurencyjna polegająca na byciu najtańszym na rynku (jak Biedronka) to według Portera:',
 '[
   {
      "id": "a",
      "text": "Dyferencjacja produktu"
   },
   {
      "id": "b",
      "text": "Przywództwo kosztowe"
   },
   {
      "id": "c",
      "text": "Koncentracja na niszy"
   },
   {
      "id": "d",
      "text": "Dywersyfikacja portfela"
   },
   {
      "id": "e",
      "text": "Integracja pionowa"
   }
]'::jsonb,
 'b',
 $E$**Przywództwo kosztowe** to strategia bycia najtańszym — przewaga płynie z niskich kosztów i ceny, jak w dyskoncie. Dyferencjacja stawia na wyjątkowość, koncentracja na niszy, a dywersyfikacja i integracja pionowa to zupełnie inne kierunki rozwoju. Sedno: tu wygrywa się skalą i efektywnością kosztową. W usługach medycznych czysta strategia kosztowa jest trudna i ryzykowna — niska cena bywa odbierana jako niska jakość.$E$,
 'e_zar_2026/1'),

('zar-09-005', 'ZAR-09',
 'Strategia polegająca na byciu wyjątkowym, za co klient skłonny jest dopłacić (jak Apple), to według Portera:',
 '[
   {
      "id": "a",
      "text": "Przywództwo kosztowe"
   },
   {
      "id": "b",
      "text": "Koncentracja"
   },
   {
      "id": "c",
      "text": "Dywersyfikacja"
   },
   {
      "id": "d",
      "text": "Standaryzacja"
   },
   {
      "id": "e",
      "text": "Dyferencjacja"
   }
]'::jsonb,
 'e',
 $E$**Dyferencjacja** (wyróżnienie) polega na byciu wyjątkowym w sposób, za który klient chętnie dopłaci — przewaga płynie z unikalności, nie z ceny. Przywództwo kosztowe stawia na taniość, koncentracja na niszy, a dywersyfikacja i standaryzacja to inne pojęcia. Sedno: dyferencjacja buduje przewagę na wartości postrzeganej przez klienta. Gabinet stawiający na nowoczesny sprzęt, komfort i renomę realizuje właśnie tę strategię.$E$,
 'e_zar_2026/1'),

('zar-09-006', 'ZAR-09',
 'Wskaż strategie konkurencyjne według Portera:
1. przywództwo kosztowe
2. dyferencjacja
3. koncentracja
4. rozmrożenie
5. asymilacja
6. internalizacja',
 '[
   {
      "id": "a",
      "text": "1, 2, 3"
   },
   {
      "id": "b",
      "text": "1, 4, 5"
   },
   {
      "id": "c",
      "text": "2, 4, 6"
   },
   {
      "id": "d",
      "text": "3, 5, 6"
   },
   {
      "id": "e",
      "text": "4, 5, 6"
   }
]'::jsonb,
 'a',
 $E$Strategiami konkurencyjnymi Portera są **przywództwo kosztowe, dyferencjacja i koncentracja** (1, 2, 3). Elementy 4, 5 i 6 pochodzą z innych modeli: rozmrożenie z modelu zmiany Lewina, asymilacja z akulturacji, internalizacja z modelu SECI. Każdy zestaw je zawierający miesza koncepcje. To zmusza do oceny każdego numeru: czy to strategia konkurencyjna, czy termin z zupełnie innego obszaru zarządzania.$E$,
 'e_zar_2026/1'),

('zar-09-007', 'ZAR-09',
 'Na czym polega strategia koncentracji (niszy) według Portera?',
 '[
   {
      "id": "a",
      "text": "Bycie najtańszym na całym szerokim rynku masowym"
   },
   {
      "id": "b",
      "text": "Bycie wyjątkowym, za co klient skłonny jest dopłacić"
   },
   {
      "id": "c",
      "text": "Skupienie się na wąskim segmencie lub niszy rynkowej"
   },
   {
      "id": "d",
      "text": "Działanie w wielu różnych, niepowiązanych branżach naraz"
   },
   {
      "id": "e",
      "text": "Przejmowanie kolejnych ogniw łańcucha dostaw firmy"
   }
]'::jsonb,
 'c',
 $E$Strategia **koncentracji** polega na skupieniu się na wąskim segmencie lub niszy rynkowej — firma nie obsługuje całego rynku, lecz wybraną grupę, którą zna najlepiej. Opcja a to przywództwo kosztowe, b dyferencjacja, d dywersyfikacja, e integracja pionowa. Sedno: koncentracja wygrywa głębią, nie szerokością. Gabinet wyspecjalizowany wyłącznie w ortodoncji czy implantologii realizuje strategię niszy.$E$,
 'e_zar_2026/1'),

('zar-09-008', 'ZAR-09',
 'Która z poniższych NIE jest cechą strategii?',
 '[
   {
      "id": "a",
      "text": "Długi horyzont czasowy"
   },
   {
      "id": "b",
      "text": "Koncentracja zasobów"
   },
   {
      "id": "c",
      "text": "Wybór priorytetów"
   },
   {
      "id": "d",
      "text": "Codzienna improwizacja"
   },
   {
      "id": "e",
      "text": "Dopasowanie do otoczenia"
   }
]'::jsonb,
 'd',
 $E$Cechami strategii są długi horyzont, koncentracja zasobów, wybór priorytetów i dopasowanie do otoczenia — wszystkie dotyczą myślenia całościowego i długofalowego. **Codzienna improwizacja** jest przeciwieństwem strategii, która z definicji jest planowa i kierunkowa. Pułapka karze wybór „znajomego” pojęcia bez sprawdzenia, czy pasuje. Sedno: strategia to świadomy wybór kierunku, a nie reagowanie z dnia na dzień.$E$,
 'e_zar_2026/1'),

('zar-09-009', 'ZAR-09',
 'Wskaż prawidłową kolejność etapów procesu zarządzania strategicznego.',
 '[
   {
      "id": "a",
      "text": "Wdrożenie, kontrola, analiza sytuacji, misja i wizja, wybór strategii"
   },
   {
      "id": "b",
      "text": "Misja i wizja, analiza sytuacji, wybór strategii, wdrożenie, kontrola"
   },
   {
      "id": "c",
      "text": "Analiza sytuacji, wdrożenie, misja i wizja, kontrola, wybór strategii"
   },
   {
      "id": "d",
      "text": "Kontrola, wybór strategii, wdrożenie, analiza sytuacji, misja i wizja"
   },
   {
      "id": "e",
      "text": "Wybór strategii, misja i wizja, kontrola, analiza sytuacji, wdrożenie"
   }
]'::jsonb,
 'b',
 $E$Proces przebiega: **misja i wizja → analiza sytuacji (SWOT/PESTEL) → wybór strategii → wdrożenie → kontrola i korekta**. Pozostałe opcje mieszają kolejność, łamiąc logikę — nie da się wdrażać przed wyborem ani kontrolować przed wdrożeniem. Sedno: najpierw wiadomo, dokąd się zmierza, potem diagnozuje sytuację, dopiero później wybiera i działa. To uniwersalna pętla, którą stosujesz też planując rozwój gabinetu.$E$,
 'e_zar_2026/1'),

('zar-09-010', 'ZAR-09',
 'Wskaż funkcje strategii:
1. wyznacza kierunek
2. porządkuje decyzje
3. pomaga alokować zasoby
4. zwiększa codzienny chaos
5. zastępuje całą księgowość
6. eliminuje potrzebę celów',
 '[
   {
      "id": "a",
      "text": "1, 4, 6"
   },
   {
      "id": "b",
      "text": "2, 3, 6"
   },
   {
      "id": "c",
      "text": "3, 4, 6"
   },
   {
      "id": "d",
      "text": "1, 5, 6"
   },
   {
      "id": "e",
      "text": "1, 2, 3"
   }
]'::jsonb,
 'e',
 $E$Funkcjami strategii są **wyznaczanie kierunku, porządkowanie decyzji i pomoc w alokacji zasobów** (1, 2, 3) — obok motywowania i komunikowania celu. Elementy 4, 5 i 6 są zaprzeczeniem roli strategii: nie zwiększa chaosu, nie zastępuje księgowości, nie eliminuje celów. Każdy zestaw je zawierający jest zatruty. To wymusza ocenę każdego numeru wobec pytania, czy strategia naprawdę pełni daną funkcję.$E$,
 'e_zar_2026/1'),

('zar-09-011', 'ZAR-09',
 'Według puenty „strategia to sztuka wyboru”, strategia jest także:',
 '[
   {
      "id": "a",
      "text": "Świadomej decyzji, czego organizacja nie będzie robić"
   },
   {
      "id": "b",
      "text": "Próby realizowania wszystkich możliwych celów jednocześnie"
   },
   {
      "id": "c",
      "text": "Spisania jak największej liczby szczegółowych procedur"
   },
   {
      "id": "d",
      "text": "Codziennego reagowania na bieżące, drobne zdarzenia"
   },
   {
      "id": "e",
      "text": "Naśladowania każdego ruchu firm konkurencyjnych"
   }
]'::jsonb,
 'a',
 $E$Strategia to także **świadoma decyzja, czego organizacja NIE będzie robić** — koncentracja zasobów wymaga rezygnacji z części opcji. Pozostałe odpowiedzi przeczą istocie strategii: nie polega ona na robieniu wszystkiego naraz, mnożeniu procedur, reagowaniu na drobiazgi ani ślepym naśladowaniu konkurencji. Sedno: nie da się robić wszystkiego bez chaosu. Wybierając profil gabinetu, świadomie odrzucasz usługi, których nie będziesz oferować.$E$,
 'e_zar_2026/1'),

('zar-09-012', 'ZAR-09',
 'Poziom strategii funkcjonalnej:',
 '[
   {
      "id": "a",
      "text": "Decyduje, w jakich biznesach firma w ogóle powinna być obecna na rynku"
   },
   {
      "id": "b",
      "text": "Określa, jak skutecznie wygrać rywalizację w danym konkretnym biznesie"
   },
   {
      "id": "c",
      "text": "Dotyczy strategii poszczególnych działów"
   },
   {
      "id": "d",
      "text": "Opisuje mechanikę zarabiania pieniędzy przez całą organizację firmy"
   },
   {
      "id": "e",
      "text": "Reguluje pisemnie obieg dokumentów wewnątrz całej organizacji firmy"
   }
]'::jsonb,
 'c',
 $E$Strategia **funkcjonalna** dotyczy poszczególnych działów — marketingu, HR, finansów — i tego, jak wspierają one strategię nadrzędną. Opcja a to poziom korporacyjny, b biznesowy, d model biznesowy, e formalizacja. Sedno: funkcjonalna jest najwęższa i służebna wobec wyższych poziomów. W gabinecie odpowiednikiem jest np. strategia marketingowa pozyskiwania pacjentów, podporządkowana ogólnemu kierunkowi praktyki.$E$,
 'e_zar_2026/1'),

('zar-09-013', 'ZAR-09',
 'Jaka jest różnica między przywództwem kosztowym a dyferencjacją?',
 '[
   {
      "id": "a",
      "text": "Obie strategie polegają na byciu najtańszym na rynku masowym"
   },
   {
      "id": "b",
      "text": "Obie strategie polegają na skupieniu się na jednej wąskiej niszy"
   },
   {
      "id": "c",
      "text": "Przywództwo kosztowe to bycie wyjątkowym, dyferencjacja to bycie tanim"
   },
   {
      "id": "d",
      "text": "Przywództwo kosztowe to bycie tanim, dyferencjacja to bycie wyjątkowym"
   },
   {
      "id": "e",
      "text": "Obie strategie są tym samym podejściem nazwanym dwoma terminami"
   }
]'::jsonb,
 'd',
 $E$**Przywództwo kosztowe to bycie tanim, a dyferencjacja to bycie wyjątkowym**, za co klient dopłaca. Opcje a i b błędnie sprowadzają obie do jednej strategii, c odwraca definicje (klasyczna trucizna), e zaprzecza istnieniu różnicy. Sedno: to dwie przeciwstawne drogi do przewagi — przez cenę albo przez unikalność. Próba bycia jednocześnie najtańszym i najbardziej wyjątkowym zwykle kończy się „utknięciem pośrodku” bez wyraźnej przewagi.$E$,
 'e_zar_2026/1'),

('zar-09-014', 'ZAR-09',
 'Wskaż poziomy strategii organizacji:
1. korporacyjny
2. biznesowy
3. funkcjonalny
4. kulturowy
5. eksportowy',
 '[
   {
      "id": "a",
      "text": "1, 2, 5"
   },
   {
      "id": "b",
      "text": "1, 2, 3"
   },
   {
      "id": "c",
      "text": "3, 4, 5"
   },
   {
      "id": "d",
      "text": "2, 4, 5"
   },
   {
      "id": "e",
      "text": "1, 4, 5"
   }
]'::jsonb,
 'b',
 $E$Poziomami strategii są **korporacyjny, biznesowy i funkcjonalny** (1, 2, 3) — od najszerszego po najwęższy. Elementy 4 i 5 („kulturowy”, „eksportowy”) nie są poziomami strategii w tym podziale, lecz pojęciami z innych obszarów. Każdy zestaw je zawierający jest zatruty wmieszaniem terminu spoza klasyfikacji. To zmusza do oceny każdego numeru: czy należy do trójpoziomowej piramidy strategii, czy nie.$E$,
 'e_zar_2026/1'),

('zar-09-015', 'ZAR-09',
 'Na jakie pytania odpowiada strategia organizacji?',
 '[
   {
      "id": "a",
      "text": "Wyłącznie, kto komu podlega w rozbudowanej strukturze organizacyjnej firmy"
   },
   {
      "id": "b",
      "text": "Jedynie, jakie zwyczaje panują nieformalnie wśród szeregowych pracowników"
   },
   {
      "id": "c",
      "text": "Tylko, jaką dokładnie cenę ustalić dla poszczególnych produktów firmy"
   },
   {
      "id": "d",
      "text": "Wyłącznie, jakie przepisy należy spisać w wewnętrznych regulaminach"
   },
   {
      "id": "e",
      "text": "W jakiej branży działamy, czym się wyróżniamy i jak reagujemy na otoczenie"
   }
]'::jsonb,
 'e',
 $E$Strategia odpowiada na pytania **w jakiej branży działamy, czym się wyróżniamy i jak reagujemy na otoczenie** — a także komu służymy i jakie zasoby wykorzystujemy. Pozostałe opcje zawężają strategię do struktury, kultury, cen czy formalizacji. Sedno: strategia obejmuje całościowy obraz pozycji firmy wobec rynku. Odpowiadając na te pytania dla gabinetu, definiujesz jego tożsamość konkurencyjną, a nie tylko cennik czy schemat organizacyjny.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-09' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;