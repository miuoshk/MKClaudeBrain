-- ============================================================
-- BATCH: e_zar_2026/1 · stoma-zarzadzanie · ZAR-11
-- Temat: Umiedzynarodowienie i zarzadzanie miedzynarodowe (Hofstede, formy wejscia)
-- 15 pytan · audyt CEM: PRZESZEDL (Z1 7%, Z2 0%, rozklad po 3)
-- ============================================================

INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation, batch_label)
VALUES

('zar-11-001', 'ZAR-11',
 'Czym jest umiędzynarodowienie organizacji?',
 '[
   {
      "id": "a",
      "text": "Proces spłaszczania struktury organizacyjnej w obrębie jednego rynku krajowego"
   },
   {
      "id": "b",
      "text": "Dobór stylu kierowania do dojrzałości i gotowości lokalnego zespołu pracowników"
   },
   {
      "id": "c",
      "text": "Wychodzenie organizacji poza rynek krajowy: eksport, filie, produkcja za granicą"
   },
   {
      "id": "d",
      "text": "Pisemne spisanie wewnętrznych procedur regulujących pracę całej organizacji"
   },
   {
      "id": "e",
      "text": "Analiza mocnych i słabych stron firmy wyłącznie na jej rodzimym rynku krajowym"
   }
]'::jsonb,
 'c',
 $E$Umiędzynarodowienie to **wychodzenie organizacji poza rynek krajowy** — przez eksport, współpracę z partnerami, filie czy produkcję za granicą. Opcja a to spłaszczanie struktury, b przywództwo, d formalizacja, e analiza krajowa. Sedno: to proces stopniowego zwiększania zaangażowania za granicą, od najprostszych form po własną produkcję. Dla rozwijającej się firmy edukacyjnej oznaczałoby to np. wejście z produktem na rynki sąsiednich krajów.$E$,
 'e_zar_2026/1'),

('zar-11-002', 'ZAR-11',
 'Autorem koncepcji wymiarów kultur narodowych jest:',
 '[
   {
      "id": "a",
      "text": "Geert Hofstede"
   },
   {
      "id": "b",
      "text": "Edgar Schein i góra lodowa"
   },
   {
      "id": "c",
      "text": "Kurt Lewin i trzy etapy"
   },
   {
      "id": "d",
      "text": "Michael Porter i pięć sił"
   },
   {
      "id": "e",
      "text": "Henri Fayol i pięć funkcji"
   }
]'::jsonb,
 'a',
 $E$Wymiary kultur narodowych opracował **Geert Hofstede** — to klucz do zrozumienia, dlaczego zarządza się inaczej w różnych krajach. Pozostałe nazwiska to autorzy innych koncepcji: Schein (poziomy kultury organizacyjnej), Lewin (model zmiany), Porter (strategie), Fayol (funkcje zarządzania). Sedno: Hofstede zmierzył różnice kulturowe na kilku osiach. Mylenie autorów to klasyczna pułapka oparta na rozpoznaniu samego nazwiska.$E$,
 'e_zar_2026/1'),

('zar-11-003', 'ZAR-11',
 'Wymiar Hofstede określający, czy szef jest „nietykalny”, czy raczej „kumplem”, to:',
 '[
   {
      "id": "a",
      "text": "Indywidualizm kontra kolektywizm"
   },
   {
      "id": "b",
      "text": "Unikanie niepewności w organizacji"
   },
   {
      "id": "c",
      "text": "Orientacja długo- kontra krótkoterminowa"
   },
   {
      "id": "d",
      "text": "Dystans władzy"
   },
   {
      "id": "e",
      "text": "Pobłażliwość kontra restrykcyjność"
   }
]'::jsonb,
 'd',
 $E$**Dystans władzy** opisuje, jak bardzo akceptowana jest nierówność między przełożonym a podwładnym — czy szef jest nietykalnym autorytetem, czy partnerem. Pozostałe opcje to inne wymiary Hofstede: indywidualizm/kolektywizm, unikanie niepewności, orientacja czasowa, pobłażliwość/restrykcyjność. Sedno: duży dystans władzy oznacza sztywną hierarchię i dystans do przełożonego. To realnie wpływa na styl zarządzania zespołem w różnych krajach.$E$,
 'e_zar_2026/1'),

('zar-11-004', 'ZAR-11',
 'Wymiar Hofstede rozróżniający orientację na „ja” (USA) od orientacji na „my” (Japonia) to:',
 '[
   {
      "id": "a",
      "text": "Dystans władzy między szczeblami"
   },
   {
      "id": "b",
      "text": "Indywidualizm kontra kolektywizm"
   },
   {
      "id": "c",
      "text": "Męskość kontra kobiecość kultury"
   },
   {
      "id": "d",
      "text": "Unikanie niepewności i ryzyka"
   },
   {
      "id": "e",
      "text": "Orientacja czasowa organizacji"
   }
]'::jsonb,
 'b',
 $E$**Indywidualizm kontra kolektywizm** rozróżnia kultury nastawione na jednostkę („ja”, USA) od nastawionych na grupę („my”, Japonia). Pozostałe opcje to inne wymiary: dystans władzy, męskość/kobiecość, unikanie niepewności, orientacja czasowa. Sedno: w kulturach kolektywistycznych liczy się harmonia grupy i lojalność, w indywidualistycznych — osobiste osiągnięcia. To zmienia sposób motywowania i budowania zespołów.$E$,
 'e_zar_2026/1'),

('zar-11-005', 'ZAR-11',
 'Wskaż wymiary kultur narodowych według Hofstede:
1. dystans władzy
2. indywidualizm kontra kolektywizm
3. unikanie niepewności
4. przywództwo kosztowe
5. rozmrożenie
6. dyferencjacja',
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
 $E$Wymiarami Hofstede są **dystans władzy, indywidualizm/kolektywizm i unikanie niepewności** (1, 2, 3) — obok męskości/kobiecości, orientacji czasowej i pobłażliwości. Elementy 4, 5 i 6 pochodzą z innych modeli: przywództwo kosztowe i dyferencjacja ze strategii Portera, rozmrożenie z modelu Lewina. Każdy zestaw je zawierający miesza koncepcje. To wymusza ocenę każdego numeru: czy to oś różnic kulturowych, czy termin spoza modelu Hofstede.$E$,
 'e_zar_2026/1'),

('zar-11-006', 'ZAR-11',
 'Forma wejścia na rynek zagraniczny o najmniejszym zaangażowaniu i ryzyku to:',
 '[
   {
      "id": "a",
      "text": "Eksport"
   },
   {
      "id": "b",
      "text": "Joint venture"
   },
   {
      "id": "c",
      "text": "Własna spółka córka"
   },
   {
      "id": "d",
      "text": "Produkcja za granicą"
   },
   {
      "id": "e",
      "text": "Bezpośrednie inwestycje zagraniczne"
   }
]'::jsonb,
 'a',
 $E$**Eksport** to forma o najmniejszym zaangażowaniu — firma sprzedaje za granicę, nie inwestując tam w struktury. Joint venture, własna spółka córka i produkcja za granicą wymagają coraz większego zaangażowania kapitału i ryzyka. Sedno: zaangażowanie rośnie od eksportu, przez licencję i joint venture, po własną produkcję. Eksport to naturalny pierwszy krok — testuje rynek przy minimalnym ryzyku, zanim firma zainwestuje na poważnie.$E$,
 'e_zar_2026/1'),

('zar-11-007', 'ZAR-11',
 'Forma wejścia na rynek zagraniczny o największym zaangażowaniu to:',
 '[
   {
      "id": "a",
      "text": "Eksport pośredni przez agenta"
   },
   {
      "id": "b",
      "text": "Licencja na znak towarowy"
   },
   {
      "id": "c",
      "text": "Własna produkcja za granicą"
   },
   {
      "id": "d",
      "text": "Eksport bezpośredni do odbiorcy"
   },
   {
      "id": "e",
      "text": "Franczyza oparta na umowie"
   }
]'::jsonb,
 'c',
 $E$**Własna produkcja za granicą** (spółka córka, bezpośrednia inwestycja) to forma o największym zaangażowaniu — pełna kontrola, ale i najwyższe ryzyko oraz koszt. Eksport, licencja i franczyza wymagają znacznie mniejszego zaangażowania. Sedno: im większa kontrola nad działalnością zagraniczną, tym większy wkład kapitału i ryzyka. To ostatni etap drogi umiędzynarodowienia, na który firma decyduje się, gdy rynek jest już sprawdzony.$E$,
 'e_zar_2026/1'),

('zar-11-008', 'ZAR-11',
 'Wskaż prawidłową kolejność form wejścia na rynki zagraniczne według rosnącego zaangażowania.',
 '[
   {
      "id": "a",
      "text": "Joint venture, eksport, własna spółka córka, a na końcu licencja"
   },
   {
      "id": "b",
      "text": "Własna produkcja, joint venture, licencja, a na końcu zwykły eksport"
   },
   {
      "id": "c",
      "text": "Licencja, własna spółka córka, eksport, a na końcu joint venture"
   },
   {
      "id": "d",
      "text": "Eksport, licencja, joint venture, własna spółka córka"
   },
   {
      "id": "e",
      "text": "Eksport, własna spółka córka, joint venture, a na końcu licencja"
   }
]'::jsonb,
 'd',
 $E$Zaangażowanie rośnie w kolejności: **eksport → licencja → joint venture → własna spółka córka**. Pozostałe opcje mieszają tę sekwencję, co przeczy logice stopniowego umiędzynarodowienia (model uppsalski). Sedno: firma zwykle zaczyna od najmniej ryzykownego eksportu i dopiero z doświadczeniem przechodzi do form wymagających większego kapitału i kontroli. To droga „od ostrożnego testu po pełną obecność” na obcym rynku.$E$,
 'e_zar_2026/1'),

('zar-11-009', 'ZAR-11',
 'Wskaż typowe motywy ekspansji międzynarodowej:
1. większy rynek
2. niższe koszty
3. dostęp do zasobów
4. likwidacja własnej firmy
5. rezygnacja z klientów
6. ucieczka przed zyskiem',
 '[
   {
      "id": "a",
      "text": "1, 4, 5"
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
      "text": "1, 4, 6"
   }
]'::jsonb,
 'b',
 $E$Typowymi motywami ekspansji są **większy rynek, niższe koszty i dostęp do zasobów** (1, 2, 3) — obok dywersyfikacji ryzyka i podążania za klientami. Elementy 4, 5 i 6 są absurdalne i sprzeczne z celem ekspansji, która ma firmę rozwijać, a nie likwidować. Każdy zestaw je zawierający jest zatruty. Sedno: ekspansja służy wzrostowi i przewadze — trzeba ocenić każdy motyw, czy realnie do tego prowadzi.$E$,
 'e_zar_2026/1'),

('zar-11-010', 'ZAR-11',
 'Co oznacza zasada „myśl globalnie, działaj lokalnie” (glokalizacja)?',
 '[
   {
      "id": "a",
      "text": "Stosowanie identycznych rozwiązań na każdym rynku świata bez żadnego wyjątku"
   },
   {
      "id": "b",
      "text": "Całkowite dopasowanie oferty do każdego rynku bez jakiejkolwiek standaryzacji"
   },
   {
      "id": "c",
      "text": "Rezygnacja z wchodzenia na rynki o kulturze odmiennej od rodzimej"
   },
   {
      "id": "d",
      "text": "Przetłumaczenie wyłącznie języka materiałów bez żadnej zmiany sposobu działania"
   },
   {
      "id": "e",
      "text": "Myśl globalnie, działaj lokalnie, łącząc standaryzację z lokalną adaptacją"
   }
]'::jsonb,
 'e',
 $E$Glokalizacja to **łączenie standaryzacji z lokalną adaptacją** — firma zachowuje globalną spójność, ale dopasowuje działania do lokalnej kultury. Pozostałe opcje to skrajności lub błędy: identyczne rozwiązania wszędzie, całkowita adaptacja bez standaryzacji, rezygnacja z rynku albo samo tłumaczenie języka. Sedno: ani pełna standaryzacja (taniej, lecz nietrafnie), ani pełna adaptacja (skutecznie, lecz drogo) — glokalizacja szuka równowagi między nimi.$E$,
 'e_zar_2026/1'),

('zar-11-011', 'ZAR-11',
 'Na co przede wszystkim wpływają różnice kulturowe w zarządzaniu międzynarodowym?',
 '[
   {
      "id": "a",
      "text": "Komunikację, negocjacje, styl przywództwa i podejście do czasu"
   },
   {
      "id": "b",
      "text": "Wyłącznie na bieżący kurs walutowy oraz ceny surowców na rynku światowym"
   },
   {
      "id": "c",
      "text": "Jedynie na wysokość podatków obowiązujących przedsiębiorców w danym kraju"
   },
   {
      "id": "d",
      "text": "Tylko na liczbę szczebli pośrednich w strukturze organizacyjnej firmy"
   },
   {
      "id": "e",
      "text": "Wyłącznie na wygląd firmowego logo oraz kolorystykę materiałów reklamowych"
   }
]'::jsonb,
 'a',
 $E$Różnice kulturowe wpływają na **komunikację, negocjacje, styl przywództwa i podejście do czasu** — a także do ryzyka, hierarchii i zaufania. Pozostałe opcje zawężają wpływ kultury do kursu walut, podatków, struktury czy logo. Sedno: kultura przenika sposób, w jaki ludzie się porozumiewają i współpracują. W jednej kulturze szybkie przejście do ceny jest normalne, w innej najpierw trzeba zbudować relację — ten sam styl bywa odczytany jako konkretny albo niegrzeczny.$E$,
 'e_zar_2026/1'),

('zar-11-012', 'ZAR-11',
 'Wymiar Hofstede określający, ile zasad i przewidywalności ludzie potrzebują, by czuć się pewnie, to:',
 '[
   {
      "id": "a",
      "text": "Czy szef jest nietykalnym autorytetem, czy raczej kumplem zespołu"
   },
   {
      "id": "b",
      "text": "Czy w kulturze dominuje rywalizacja, czy współpraca i jakość życia"
   },
   {
      "id": "c",
      "text": "Ile zasad i przewidywalności potrzeba, by ludzie czuli się pewnie"
   },
   {
      "id": "d",
      "text": "Czy ludzie myślą kategoriami „ja”, czy raczej kategoriami „my”"
   },
   {
      "id": "e",
      "text": "Czy firma planuje w horyzoncie długo-, czy krótkoterminowym"
   }
]'::jsonb,
 'c',
 $E$**Unikanie niepewności** opisuje, jak bardzo dana kultura potrzebuje zasad, struktury i przewidywalności, by ograniczyć dyskomfort wobec nieznanego. Pozostałe opcje to inne wymiary: dystans władzy, męskość/kobiecość, indywidualizm/kolektywizm, orientacja czasowa. Sedno: kultury o wysokim unikaniu niepewności preferują szczegółowe procedury i jasne reguły. To tłumaczy, czemu w jednych krajach biznes wymaga obszernych umów, a w innych wystarcza ustne ustalenie.$E$,
 'e_zar_2026/1'),

('zar-11-013', 'ZAR-11',
 'Czym jest zarządzanie międzynarodowe?',
 '[
   {
      "id": "a",
      "text": "Kierowanie organizacją działającą wyłącznie na jednym, rodzimym rynku krajowym"
   },
   {
      "id": "b",
      "text": "Spisywanie procedur obowiązujących w pojedynczym, lokalnym oddziale firmy"
   },
   {
      "id": "c",
      "text": "Dobór stylu kierowania do dojrzałości i gotowości jednego lokalnego zespołu"
   },
   {
      "id": "d",
      "text": "Kierowanie firmą działającą w różnych krajach, kulturach i systemach prawnych"
   },
   {
      "id": "e",
      "text": "Analiza wyłącznie krajowego otoczenia konkurencyjnego danego przedsiębiorstwa"
   }
]'::jsonb,
 'd',
 $E$Zarządzanie międzynarodowe to **kierowanie organizacją działającą w różnych krajach, kulturach i systemach prawnych** oraz warunkach gospodarczych. Opcja a i e dotyczą jednego rynku, b formalizacji oddziału, c przywództwa lokalnego. Sedno: to zarządzanie w warunkach różnorodności — prawnej, kulturowej, ekonomicznej. Nie wystarczy przetłumaczyć języka: trzeba przetłumaczyć sam sposób działania, dopasowując go do realiów każdego kraju.$E$,
 'e_zar_2026/1'),

('zar-11-014', 'ZAR-11',
 'Wskaż rzeczywiste formy wejścia na rynki zagraniczne:
1. eksport
2. licencja
3. joint venture
4. rozmrożenie
5. dyferencjacja',
 '[
   {
      "id": "a",
      "text": "1, 4, 5"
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
      "text": "1, 4, 6"
   }
]'::jsonb,
 'b',
 $E$Formami wejścia na rynki zagraniczne są **eksport, licencja i joint venture** (1, 2, 3) — obok franczyzy i własnej spółki córki. Elementy 4 i 5 pochodzą z innych modeli: rozmrożenie z modelu zmiany Lewina, dyferencjacja ze strategii Portera. Każdy zestaw je zawierający miesza koncepcje. To zmusza do oceny każdego numeru: czy opisuje sposób wejścia na obcy rynek, czy termin z zupełnie innego obszaru zarządzania.$E$,
 'e_zar_2026/1'),

('zar-11-015', 'ZAR-11',
 'Według puenty, co jest kluczowe w zarządzaniu międzynarodowym?',
 '[
   {
      "id": "a",
      "text": "Wystarczy przetłumaczyć materiały na lokalny język danego kraju"
   },
   {
      "id": "b",
      "text": "Najważniejszy jest wyłącznie korzystny kurs waluty lokalnej"
   },
   {
      "id": "c",
      "text": "Kultura kraju docelowego nie ma żadnego znaczenia dla biznesu"
   },
   {
      "id": "d",
      "text": "Należy ignorować lokalne zwyczaje i narzucać własny styl działania"
   },
   {
      "id": "e",
      "text": "Trzeba przetłumaczyć nie tylko język, ale i sam sposób działania"
   }
]'::jsonb,
 'e',
 $E$Kluczowe jest to, że **trzeba przetłumaczyć nie tylko język, ale i sam sposób działania** — dopasować styl pracy do lokalnej kultury. Pozostałe opcje bagatelizują rolę kultury: samo tłumaczenie materiałów, kurs waluty, ignorowanie zwyczajów czy narzucanie własnego stylu prowadzą do porażki. Sedno: różnice kulturowe sięgają głębiej niż język. Skuteczna ekspansja wymaga zrozumienia, jak w danym kraju buduje się relacje, negocjuje i podejmuje decyzje.$E$,
 'e_zar_2026/1');

-- --- synchronizacja licznika ---
UPDATE public.topics t
   SET question_count = sub.cnt
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id = 'ZAR-11' AND is_active = true
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;