-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-10
-- Temat: Kultura organizacyjna — poziomy (Schein), zmiana (Lewin), akulturacja
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 0%, Z2 0%, rozklad po 3)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-10-001', 'ZAR-10',
 'Czym jest kultura organizacyjna?',
 '[
   {
      "id": "a",
      "text": "Formalny podział zadań, władzy i odpowiedzialności w całej organizacji"
   },
   {
      "id": "b",
      "text": "Długofalowa koncepcja osiągania celów i budowania przewagi konkurencyjnej"
   },
   {
      "id": "c",
      "text": "Wspólny sposób myślenia i działania podzielany przez członków firmy"
   },
   {
      "id": "d",
      "text": "Dobór stylu kierowania do dojrzałości i gotowości poszczególnych podwładnych"
   },
   {
      "id": "e",
      "text": "Pisemny zbiór reguł i procedur regulujących obieg dokumentów w firmie"
   }
]'::jsonb,
 'c',
 $E$Kultura organizacyjna to **wspólny sposób myślenia i działania** w firmie — „jak się u nas robi rzeczy”, nawet gdy nikt nie patrzy. Opcja a to struktura, b strategia, d przywództwo, e formalizacja. Sedno: kultura to niewidzialny system wartości i nawyków, który kieruje zachowaniem silniej niż regulaminy. W gabinecie objawia się tym, czy zespół sam dba o jakość i pacjenta, czy działa tylko pod nadzorem.$E$,
 'e_zar_2026/1'),

('zar-10-002', 'ZAR-10',
 'Autorem modelu poziomów kultury organizacyjnej (góra lodowa) jest:',
 '[
   {
      "id": "a",
      "text": "Edgar Schein"
   },
   {
      "id": "b",
      "text": "Geert Hofstede"
   },
   {
      "id": "c",
      "text": "Kurt Lewin"
   },
   {
      "id": "d",
      "text": "Henri Fayol"
   },
   {
      "id": "e",
      "text": "Michael Porter"
   }
]'::jsonb,
 'a',
 $E$Model trzech poziomów kultury (góra lodowa) stworzył **Edgar Schein**. Pozostałe nazwiska to autorzy innych koncepcji: Hofstede (wymiary kultur narodowych), Lewin (model zmiany), Fayol (funkcje zarządzania), Porter (strategie konkurencyjne). Sedno: Schein pokazał, że kultura ma warstwy — od widocznych po głęboko ukryte. Mylenie autorów to typowa pułapka na rozpoznanie nazwiska bez znajomości jego wkładu.$E$,
 'e_zar_2026/1'),

('zar-10-003', 'ZAR-10',
 'Najbardziej widoczny, powierzchowny poziom kultury (logo, ubiór, język, rytuały) to:',
 '[
   {
      "id": "a",
      "text": "Założenia podstawowe ukryte bardzo głęboko pod powierzchnią świadomości ludzi"
   },
   {
      "id": "b",
      "text": "Nieuświadomione przekonania o naturze otaczającego świata oraz innych ludzi"
   },
   {
      "id": "c",
      "text": "Deklarowane wartości i oficjalne hasła otwarcie głoszone przez całą organizację"
   },
   {
      "id": "d",
      "text": "Widoczne artefakty: symbole, język i dress code"
   },
   {
      "id": "e",
      "text": "Normy regulujące zachowania pracowników tuż pod powierzchnią świadomości"
   }
]'::jsonb,
 'd',
 $E$Najbardziej widoczny poziom to **artefakty** — symbole, język, dress code, wystrój, rytuały, czyli wierzchołek góry lodowej. Pozostałe opcje to głębsze warstwy: deklarowane wartości tuż pod powierzchnią oraz nieuświadomione założenia podstawowe na samym dnie. Sedno: artefakty łatwo zauważyć, ale same w sobie nie tłumaczą kultury. Wystrój i ubiór w gabinecie to artefakty; o realnej kulturze decyduje to, co kryje się głębiej.$E$,
 'e_zar_2026/1'),

('zar-10-004', 'ZAR-10',
 'Najgłębszy, najtrudniejszy do zmiany poziom kultury według Scheina to:',
 '[
   {
      "id": "a",
      "text": "Widoczne artefakty firmy"
   },
   {
      "id": "b",
      "text": "Założenia podstawowe"
   },
   {
      "id": "c",
      "text": "Wartości deklarowane oficjalnie"
   },
   {
      "id": "d",
      "text": "Normy i reguły obserwowalne"
   },
   {
      "id": "e",
      "text": "Rytuały oraz symbole firmowe"
   }
]'::jsonb,
 'b',
 $E$Najgłębszy poziom to **założenia podstawowe** — nieuświadomione przekonania o świecie i ludziach, leżące głęboko „pod wodą” i najtrudniejsze do zmiany. Artefakty są na powierzchni, wartości deklarowane tuż pod nią, a rytuały i symbole to rodzaj artefaktów. Sedno: realna zmiana kultury wymaga dotarcia do tych ukrytych założeń, a nie tylko wymiany logo. Dlatego kultura zmienia się powoli — zakorzenione przekonania opierają się dekretom.$E$,
 'e_zar_2026/1'),

('zar-10-005', 'ZAR-10',
 'Wskaż poziomy kultury organizacyjnej według Scheina:
1. artefakty
2. wartości deklarowane
3. założenia podstawowe
4. strumienie przychodów
5. dystans władzy
6. przywództwo kosztowe',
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
 $E$Poziomami kultury wg Scheina są **artefakty, wartości deklarowane i założenia podstawowe** (1, 2, 3) — od powierzchni po dno góry lodowej. Elementy 4, 5 i 6 pochodzą z innych modeli: strumienie przychodów z Canvas, dystans władzy z wymiarów Hofstede, przywództwo kosztowe ze strategii Portera. Każdy zestaw je zawierający miesza koncepcje. To wymusza ocenę każdego numeru: czy opisuje warstwę kultury, czy element innego narzędzia.$E$,
 'e_zar_2026/1'),

('zar-10-006', 'ZAR-10',
 'Wskaż prawidłową kolejność etapów zmiany według modelu Lewina.',
 '[
   {
      "id": "a",
      "text": "Rozmrożenie, zmiana, zamrożenie"
   },
   {
      "id": "b",
      "text": "Zmiana, rozmrożenie, a na końcu zamrożenie"
   },
   {
      "id": "c",
      "text": "Zamrożenie, zmiana, a na końcu rozmrożenie"
   },
   {
      "id": "d",
      "text": "Rozmrożenie, zamrożenie, a dopiero potem zmiana"
   },
   {
      "id": "e",
      "text": "Zmiana, zamrożenie, a na końcu rozmrożenie"
   }
]'::jsonb,
 'a',
 $E$Model Lewina przebiega: **rozmrożenie → zmiana → zamrożenie**. Najpierw pokazuje się ludziom, że dotychczasowy stan trzeba zmienić (rozmrożenie), potem wdraża nowe wzorce (zmiana), na końcu utrwala je jako nowy nawyk (zamrożenie). Pozostałe opcje mieszają kolejność, co psuje logikę procesu. Sedno: bez rozmrożenia ludzie bronią starych nawyków, a bez zamrożenia wracają do nich. To uniwersalny schemat wprowadzania zmian — także w zespole gabinetu.$E$,
 'e_zar_2026/1'),

('zar-10-007', 'ZAR-10',
 'Czym jest akulturacja?',
 '[
   {
      "id": "a",
      "text": "Proces formalnego spisywania wartości firmy w oficjalnych dokumentach"
   },
   {
      "id": "b",
      "text": "Stopniowe zwiększanie liczby szczebli w strukturze organizacji firmy"
   },
   {
      "id": "c",
      "text": "Dostosowanie jednej kultury do drugiej, zachodzące po przejęciu firmy"
   },
   {
      "id": "d",
      "text": "Dobór stylu przywództwa do dojrzałości i gotowości danego zespołu"
   },
   {
      "id": "e",
      "text": "Analiza mocnych i słabych stron kultury wobec otoczenia organizacji"
   }
]'::jsonb,
 'c',
 $E$Akulturacja to **proces dostosowania jednej kultury do drugiej**, zachodzący np. po przejęciu lub fuzji firm. Opcja a to formalizacja, b rozrost struktury, d przywództwo, e analiza kultury. Sedno: akulturacja opisuje, co dzieje się ze stykającymi się kulturami — może prowadzić do integracji, asymilacji, separacji albo konfliktu. Po połączeniu startupu z korporacją trzeba pogodzić szybkość z procedurami, inaczej ludzie „walczą kulturami” zamiast robić biznes.$E$,
 'e_zar_2026/1'),

('zar-10-008', 'ZAR-10',
 'Wskaż możliwe warianty akulturacji po połączeniu organizacji:',
 '[
   {
      "id": "a",
      "text": "Rozmrożenie, zmiana, zamrożenie, utrwalenie"
   },
   {
      "id": "b",
      "text": "Koszt, jakość, czas, zakres działania"
   },
   {
      "id": "c",
      "text": "Planowanie, organizowanie, motywowanie, kontrola"
   },
   {
      "id": "d",
      "text": "Integracja, asymilacja, separacja, konflikt"
   },
   {
      "id": "e",
      "text": "Artefakty, wartości, normy, założenia"
   }
]'::jsonb,
 'd',
 $E$Wariantami akulturacji są **integracja, asymilacja, separacja i konflikt** — cztery możliwe scenariusze zetknięcia kultur. Pozostałe opcje pochodzą z innych modeli: etapy zmiany Lewina, parametry projektu, funkcje zarządzania oraz poziomy kultury Scheina. Sedno: po fuzji kultury mogą się połączyć, jedna może wchłonąć drugą, mogą funkcjonować osobno albo się zderzyć. Świadome zarządzanie tym procesem decyduje o powodzeniu przejęcia.$E$,
 'e_zar_2026/1'),

('zar-10-009', 'ZAR-10',
 'Wskaż prawdziwą funkcję kultury organizacyjnej.',
 '[
   {
      "id": "a",
      "text": "Zwiększa niepewność i chaos w codziennych zachowaniach"
   },
   {
      "id": "b",
      "text": "Daje tożsamość, integruje ludzi i redukuje niepewność"
   },
   {
      "id": "c",
      "text": "Zastępuje całkowicie strategię i strukturę organizacji"
   },
   {
      "id": "d",
      "text": "Reguluje wyłącznie kwestie finansowe i podatkowe firmy"
   },
   {
      "id": "e",
      "text": "Służy jedynie do projektowania logo i materiałów reklamowych"
   }
]'::jsonb,
 'b',
 $E$Kultura **daje tożsamość, integruje ludzi i redukuje niepewność** — pracownik wie, jak się zachować, bez sięgania po formalne reguły. Pozostałe opcje są fałszywe: kultura nie zwiększa chaosu, nie zastępuje strategii ani struktury, nie ogranicza się do finansów czy logo. Sedno: silna kultura kieruje zachowaniami „bez instrukcji”. W gabinecie spójna kultura sprawia, że zespół traktuje pacjentów jednakowo dobrze, choć nikt nie spisał tego w procedurze.$E$,
 'e_zar_2026/1'),

('zar-10-010', 'ZAR-10',
 'Który z poniższych NIE jest poziomem kultury organizacyjnej według Scheina?',
 '[
   {
      "id": "a",
      "text": "Widoczne artefakty kultury"
   },
   {
      "id": "b",
      "text": "Wartości deklarowane otwarcie"
   },
   {
      "id": "c",
      "text": "Założenia podstawowe ukryte"
   },
   {
      "id": "d",
      "text": "Normy i wzorce zachowań"
   },
   {
      "id": "e",
      "text": "Strumienie przychodów"
   }
]'::jsonb,
 'e',
 $E$Poziomy kultury wg Scheina to artefakty, wartości deklarowane i założenia podstawowe (oraz normy zachowań). **Strumienie przychodów** nie są poziomem kultury — to blok Business Model Canvas, dotyczący mechaniki zarabiania. Pułapka karze wybór „biznesowo brzmiącego” terminu bez znajomości modelu Scheina. Sedno: kultura opisuje wartości i przekonania, a nie przepływy finansowe — to dwie różne warstwy analizy firmy.$E$,
 'e_zar_2026/1'),

('zar-10-011', 'ZAR-10',
 'Wskaż prawdziwe stwierdzenie o wpływie kultury na organizację.',
 '[
   {
      "id": "a",
      "text": "Kultura zaufania wspiera innowacje, a kultura strachu sprzyja ukrywaniu błędów"
   },
   {
      "id": "b",
      "text": "Kultura strachu wspiera innowacje, a kultura zaufania całkowicie blokuje rozwój"
   },
   {
      "id": "c",
      "text": "Rodzaj panującej kultury nie ma żadnego wpływu na zachowania pracowników"
   },
   {
      "id": "d",
      "text": "Każda kultura organizacyjna jest zawsze jednakowo korzystna dla rozwoju firmy"
   },
   {
      "id": "e",
      "text": "Kultura dotyczy wyłącznie wyglądu biura i w ogóle nie wpływa na pracę zespołu"
   }
]'::jsonb,
 'a',
 $E$Prawdziwe jest, że **kultura zaufania wspiera innowacje, a kultura strachu sprzyja ukrywaniu błędów**. Pozostałe opcje są fałszywe: nie jest tak, że strach napędza innowacje, że kultura nie ma wpływu, że każda kultura jest korzystna ani że dotyczy tylko wyglądu biura. Sedno: kultura realnie kształtuje zachowania i wyniki. W gabinecie kultura strachu prowadzi do zatajania pomyłek, co jest groźne dla pacjenta; zaufanie sprzyja zgłaszaniu i naprawianiu błędów.$E$,
 'e_zar_2026/1'),

('zar-10-012', 'ZAR-10',
 'Wskaż typowe powody zmiany kultury organizacyjnej:
1. fuzja firm
2. kryzys
3. nowa strategia
4. zakup nowego logo
5. zmiana koloru ścian
6. wymiana mebli biurowych',
 '[
   {
      "id": "a",
      "text": "1, 4, 5"
   },
   {
      "id": "b",
      "text": "2, 4, 5"
   },
   {
      "id": "c",
      "text": "1, 2, 3"
   },
   {
      "id": "d",
      "text": "3, 4, 5"
   },
   {
      "id": "e",
      "text": "1, 4, 6"
   }
]'::jsonb,
 'c',
 $E$Typowymi powodami zmiany kultury są **fuzja, kryzys i nowa strategia** (1, 2, 3) — obok nowego lidera i wejścia na nowe rynki. Elementy 4, 5 i 6 to powierzchowne zmiany artefaktów, które same w sobie nie zmieniają kultury. Każdy zestaw je zawierający myli głęboką zmianę z kosmetyką. Sedno: kultura tkwi w przekonaniach, więc nowe logo czy meble jej nie przeobrażą — trzeba realnego wstrząsu lub kierunku.$E$,
 'e_zar_2026/1'),

('zar-10-013', 'ZAR-10',
 'Na czym polega etap rozmrożenia w modelu zmiany Lewina?',
 '[
   {
      "id": "a",
      "text": "Utrwalenie nowych wzorców tak, by na stałe stały się trwałym nawykiem zespołu"
   },
   {
      "id": "b",
      "text": "Wdrożenie i wielokrotne przećwiczenie nowych sposobów działania w praktyce"
   },
   {
      "id": "c",
      "text": "Analiza mocnych i słabych stron dotychczasowej kultury organizacyjnej firmy"
   },
   {
      "id": "d",
      "text": "Pokazanie ludziom, że dotychczasowy sposób działania trzeba zmienić"
   },
   {
      "id": "e",
      "text": "Spisanie wszystkich nowych procedur w wewnętrznych regulaminach organizacji"
   }
]'::jsonb,
 'd',
 $E$**Rozmrożenie** polega na pokazaniu ludziom, że dotychczasowy sposób działania trzeba zmienić — przełamaniu przywiązania do status quo, zanim wprowadzi się nowe wzorce. Opcja a to zamrożenie, b zmiana, c i e to inne czynności. Sedno: bez rozmrożenia ludzie bronią starych nawyków, a zmiana napotyka opór. To pierwszy, często najtrudniejszy krok — uświadomienie zespołowi, że „tak dalej się nie da”, np. wobec spadku liczby pacjentów.$E$,
 'e_zar_2026/1'),

('zar-10-014', 'ZAR-10',
 'Dlaczego zmiana kultury organizacyjnej jest trudna?',
 '[
   {
      "id": "a",
      "text": "Ponieważ wystarczy zmienić logo i hasła, by zmienić całą kulturę"
   },
   {
      "id": "b",
      "text": "Ponieważ dotyka głęboko zakorzenionych nawyków i przekonań"
   },
   {
      "id": "c",
      "text": "Ponieważ kultura jest spisana i wystarczy zaktualizować dokument"
   },
   {
      "id": "d",
      "text": "Ponieważ zmiana kultury jest natychmiastowa i nie wymaga wysiłku"
   },
   {
      "id": "e",
      "text": "Ponieważ kultura nie ma żadnego wpływu na zachowania ludzi"
   }
]'::jsonb,
 'b',
 $E$Zmiana kultury jest trudna, ponieważ **dotyka głęboko zakorzenionych nawyków i przekonań** — założeń podstawowych, których ludzie często nawet nie uświadamiają. Pozostałe opcje bagatelizują problem: nie wystarczy zmienić logo czy zaktualizować dokument, zmiana nie jest natychmiastowa, a kultura realnie wpływa na zachowania. Sedno: opór bierze się z poziomu założeń, nie artefaktów. Dlatego przebudowa kultury zespołu wymaga czasu, konsekwencji i przykładu z góry.$E$,
 'e_zar_2026/1'),

('zar-10-015', 'ZAR-10',
 'Środkowy poziom kultury — deklarowane zasady i oficjalne hasła mówiące, co jest ważne — to:',
 '[
   {
      "id": "a",
      "text": "Najgłębszy, nieuświadomiony poziom przekonań o naturze świata"
   },
   {
      "id": "b",
      "text": "Widoczne artefakty, takie jak logo, ubiór oraz wystrój wnętrz"
   },
   {
      "id": "c",
      "text": "Rytuały i ceremonie obserwowalne na pierwszy rzut oka w firmie"
   },
   {
      "id": "d",
      "text": "Fizyczny wystrój wnętrz oraz firmowy język i wewnętrzny slang"
   },
   {
      "id": "e",
      "text": "Deklarowane zasady i oficjalne hasła mówiące, co jest ważne"
   }
]'::jsonb,
 'e',
 $E$Środkowy poziom to **wartości deklarowane** — oficjalnie głoszone zasady i hasła mówiące, co w organizacji jest dobre i ważne. Leżą „tuż pod wodą”: głębiej niż widoczne artefakty, lecz płycej niż nieuświadomione założenia podstawowe. Sedno: to, co firma deklaruje, nie zawsze pokrywa się z jej rzeczywistymi założeniami — rozdźwięk między wartościami głoszonymi a praktyką to częste źródło napięć w zespole.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-10' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;