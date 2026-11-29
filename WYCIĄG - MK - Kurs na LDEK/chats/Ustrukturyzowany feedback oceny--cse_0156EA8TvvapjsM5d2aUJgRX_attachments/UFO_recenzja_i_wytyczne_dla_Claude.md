# UFO — recenzja i wytyczne dla Claude’a

Data: 7 września 2026 r.

## Cel dokumentu

UFO, czyli **ustrukturyzowany feedback odpowiedzi**, to projektowany standard wyjaśnień w aplikacji przygotowującej do egzaminu stomatologicznego. Każda odpowiedź ma mieć własne wyjaśnienie.

Cel edukacyjny: użytkownik ma zapamiętać regułę rozstrzygającą i zastosować ją w nowym przypadku. Samo rozpoznawanie wcześniej widzianego pytania nie wystarcza.

Dokument przekazuje recenzję czterech screenshotów oraz propozycje zmian do dalszej pracy z Claude’em. Nie jest raportem z testów działającej aplikacji ani zakończoną walidacją medyczną pytań. Zalecenia projektowe i hipotezy do pilotażu są odróżnione od obserwacji.

## Jak wykorzystać ten dokument

Claude: potraktuj ten dokument jako kontekst produktowy i merytoryczny. Jeśli użytkownik zleci wdrożenie, najpierw sprawdź istniejącą aplikację, strukturę pytań, sposób wiązania wyjaśnień z opcjami, obsługę pewności i harmonogram powtórek. Dopasuj rozwiązanie do zastanej architektury.

Nie zakładaj, że funkcji niewidocznych na screenshotach nie ma w produkcie. Nie przedstawiaj proponowanych interakcji, limitów tekstu ani terminów pomiarów jako naukowo ustalonego optimum. Sporne dane medyczne wymagają sprawdzenia w źródle przypisanym do pytania.

## Materiał poddany recenzji

Cztery zrzuty przedstawiają dwa pytania i ich wyjaśnienia:

1. Pytanie zestawieniowe o zębopochodną torbiel rogowaciejącą: pięć stwierdzeń, odpowiedzi jako kombinacje numerów.
2. Pytanie kliniczne o zapalną torbiel przyzębną przy częściowo zatrzymanej dolnej ósemce.

Ścieżki oryginałów na komputerze użytkownika:

- `/Users/miuoshk/Desktop/Zrzut ekranu 2026-09-7 o 01.17.53.png`
- `/Users/miuoshk/Desktop/Zrzut ekranu 2026-09-7 o 01.17.48.png`
- `/Users/miuoshk/Desktop/Zrzut ekranu 2026-09-7 o 01.17.12.png`
- `/Users/miuoshk/Desktop/Zrzut ekranu 2026-09-7 o 01.17.06.png`

Ścieżki mogą być niedostępne w innym środowisku. Poniższy opis pozwala zrozumieć recenzję bez tych plików, ale nie zastępuje ich przy dokładnej ocenie wizualnej.

Interfejs ma ciemnozielone tło, złote akcenty, duże pionowe kafle odpowiedzi i długi blok feedbacku poniżej opcji. Blok obejmuje regułę, opis mechanizmu, „Twój wybór”, „Dlaczego nie pozostałe?” oraz „Pułapkę”. Niżej znajdują się akcje dodatkowe, przycisk „Dalej” i mapa 18 pytań.

## Główna ocena

UFO ma dobry szkielet, ale przed przyjęciem go jako standardu wymaga poprawy:

| Obszar | Ocena |
| --- | --- |
| Forma | Struktura jest rozpoznawalna, ale powtarza informacje i źle obsługuje zestawy stwierdzeń. |
| Uczenie się | Wyjaśnia odpowiedź; na pokazanych ekranach nie sprawdza samodzielnego odtworzenia reguły. |
| Psychometria | Widoczne są wady konstrukcji. Moc różnicująca i skuteczność wymagają danych studentów. |
| Tekst | Zwięzły, lecz miejscami zbyt kategoryczny i przyczynowo uproszczony. |
| UI/UX | Spójna estetyka, ale korekta błędu jest daleko od wyboru, a tekst bywa nadmiernie przygaszony. |

Warto zachować krótką regułę na początku, omówienie wybranego błędu, dostęp do wszystkich wyjaśnień i uwzględnianie pewności.

## 1. Podstawa edukacyjna

Badania wspierają aktywne wydobywanie wiedzy z pamięci oraz powtórki rozłożone w czasie. Ponowne czytanie może zwiększać poczucie opanowania materiału bez proporcjonalnej poprawy późniejszego przypominania [1]. Efekty odstępów między powtórkami zależą m.in. od oczekiwanego czasu zachowania wiedzy [2].

Wnioski projektowe:

- Feedback powinien wyjaśniać jedną główną regułę rozstrzygającą.
- Po korekcie błędu warto testować krótką próbę odtworzenia reguły przy schowanym wyjaśnieniu.
- Natychmiastowa poprawna odpowiedź po lekturze jest sprawdzeniem zrozumienia, nie dowodem trwałego zapamiętania.
- Późniejsze sprawdzenie powinno obejmować również zmieniony przypadek dotyczący tej samej zależności.
- Nie opierać obietnicy produktu na jednej uniwersalnej „krzywej Ebbinghausa” ani sztywnym harmonogramie przedstawianym jako właściwy dla wszystkich.

Feedback po pytaniach wielokrotnego wyboru może zwiększać utrwalanie poprawnych informacji i ograniczać późniejsze odtwarzanie błędnych dystraktorów [3]. Nie oznacza to, że wszystkie wyjaśnienia należy zawsze wyświetlać jednocześnie.

## 2. Krytyczny problem: pytania zestawieniowe

Na ekranie pytania o torbiel rogowaciejącą znajdują się następujące kombinacje:

- A: 1, 2, 3 i 4 — klucz pokazany przez aplikację.
- B: 3 i 4.
- C: 1, 2, 4 i 5.
- D: 2, 3 i 5 — wybór użytkownika.
- E: 2, 3, 4 i 5.

Stwierdzenia dotyczą odpowiednio pochodzenia i PTCH1, lokalizacji, zawartości torbieli, nawrotowości i leczenia.

### Co nie działa

Komentowanie pakietów numerów wymaga pamiętania treści stwierdzeń albo przewijania do trzonu. Feedback dodatkowo nie omawia wszystkich różnic względem pokazanego klucza:

| Opcja | Różnice względem pokazanego klucza | Problem komentarza |
| --- | --- | --- |
| C | Pomija 3, zawiera 5. | „Prawidłowy mechanizm plus proste wyłuszczenie — wewnętrznie sprzeczne” nie wyjaśnia pominięcia 3. |
| D | Pomija 1 i 4, zawiera 5. | Skrót „Gubi PTCH1 i nawrotowość…” wymaga odtworzenia numeracji i miesza różne zagadnienia. |
| E | Pomija 1, zawiera 5. | Komentarz koncentruje się na wyłuszczeniu i nie omawia pominięcia 1. |

Powyższe porównanie jest analizą logiczną względem klucza widocznego w aplikacji, a nie niezależnym potwierdzeniem prawdziwości wszystkich stwierdzeń.

### Zalecany standard

Podstawową jednostką feedbacku ma być **stwierdzenie**, nie kombinacja A–E:

- skrócona, samowystarczalna treść stwierdzenia;
- ocena prawda/fałsz po weryfikacji merytorycznej;
- krótkie uzasadnienie;
- wyróżnienie różnic między wybraną kombinacją a kluczem.

Omówienia wszystkich kombinacji mogą być zbędne, jeśli każda pozycja otrzyma pełne wyjaśnienie.

Nie wnioskować automatycznie, że osoba wybierająca D „nie zna PTCH1”. Wybór kombinacji może wynikać z eliminacji, pomyłki w numeracji lub zgadywania. Aplikacja zna zaznaczoną odpowiedź; przyczynę błędu może jedynie przewidywać.

Pytanie zestawieniowe obejmuje kilka konstruktów naraz. Może służyć treningowi formatu egzaminacyjnego, ale słabiej identyfikuje konkretną lukę. NBME wskazuje problemy formatu złożonego prawda/fałsz i rekomenduje pytania z jedną najlepszą odpowiedzią [4]. Nie jest to powód do automatycznego usunięcia całego formatu z kursu przygotowującego do konkretnego egzaminu.

## 3. Korekty medyczne i redakcyjne

| Obecny fragment | Problem | Zalecana zmiana |
| --- | --- | --- |
| „Żywa miazga przy jawnym stanie zapalnym wygląda na sprzeczność — to znak rozpoznawczy tej torbieli” | Fałszywy paradoks i sugestia swoistości pojedynczej cechy. | Wyjaśnić, że zapalenie tkanek okołokoronowych może współistnieć z zachowaną żywotnością miazgi. Rozstrzyga zespół cech. |
| „Torbiel zawiązkowa […] przebiega niemo” | Typowy obraz przedstawiony jako bezwyjątkowy. | „Zwykle bezobjawowa”; oprzeć różnicowanie na relacji do korony i całym obrazie przypadku. |
| „Torbiel przyzębna boczna […] bez objawów zapalnych” | Zbyt kategoryczne wykluczenie. | Wskazać typową lokalizację i obraz, bez uznawania braku objawów za warunek konieczny. |
| „Samo wyłuszczenie zostawia wyściółkę w loży” | Możliwe powikłanie techniczne przedstawione jako nieuchronność. | Wyjaśnić, że cienka, krucha wyściółka utrudnia pełne usunięcie, a pozostawione fragmenty mogą sprzyjać nawrotom. |
| „25–32% → 8%” | Pozór uniwersalnego i przewidywalnego efektu leczenia. | Zweryfikować źródło, metodę i czas obserwacji. Nie utrwalać liczb bez kontekstu. |
| „Prawidłowy mechanizm plus proste wyłuszczenie — wewnętrznie sprzeczne” | Ogólnik zastępujący wyjaśnienie konkretnego błędu. | Omówić poszczególne stwierdzenia i wskazać, co dokładnie wymaga korekty. |
| „Zmiana rośnie po policzkowej stronie → przechyla go dopoliczkowo” | Strzałka sugeruje udowodniony mechanizm przyczynowy. | Zweryfikować zależność; bez potwierdzenia opisywać cechy jako współwystępujące. |

Uzasadnienie:

- Opisano torbiele zawiązkowe ze stanem zapalnym [5].
- Torbiele przyzębne boczne mogą powodować ból i występować w nietypowych lokalizacjach [6].
- W badaniu wyłuszczenia z ostektomią obwodową nawrotowość wyniosła 14,8% wśród 27 ponownie zbadanych pacjentów [7]. Nie dowodzi to błędności każdej wartości 8%, ale pokazuje, że nie jest ona uniwersalną stałą.
- Seria torbieli paradentalnych opisywała związek lokalizacji z kątem zatrzymania zęba, bez ustanowienia uniwersalnej zależności „zmiana policzkowa powoduje przechylenie dopoliczkowe” [8].
- Przy testach termicznych i elektrycznych precyzyjniejsze jest określenie badania czucia miazgi. Nie są one bezpośrednim pomiarem ukrwienia [9]. Nie trzeba rozwijać tej uwagi w każdym feedbacku, ale terminologia powinna być spójna.

### Zasady tekstu

- Wyjaśniać, **co w dystraktorze pasuje i co w tym przypadku przemawia mocniej za kluczem**.
- Przy pytaniu o najbardziej prawdopodobne rozpoznanie nie przedstawiać każdej innej choroby jako niemożliwej.
- Unikać komentarzy będących wyłącznie skróconą definicją choroby.
- Stosować strzałki tylko tam, gdzie opisują uzasadnioną zależność, a nie zastępują jej wyjaśnienie.
- Nie usuwać ważnych zastrzeżeń dla uzyskania bardziej chwytliwego hasła.
- „Pułapka” powinna być opcjonalna. Jeśli powtarza wcześniejszą regułę albo wymusza sztuczny paradoks, usunąć ją. Możliwa etykieta: „Co rozstrzyga?”.
- Nie wymuszać identycznej liczby sekcji i zdań we wszystkich pytaniach.
- Litery mogą być generowane przez interfejs, lecz wyjaśnienia należy wiązać z tożsamością i treścią opcji, aby tasowanie nie zmieniało ich sensu.

## 4. Pewność odpowiedzi i personalizacja

Obecne zdanie: „Byłeś pewny — to pytanie wróci szybciej”.

Warunek poprawnego działania: pewność musi być zadeklarowana przed pokazaniem wyniku. Nie należy odtwarzać jej po fakcie ani utożsamiać z szybkością kliknięcia.

Proponowany komunikat:

> Błąd przy wysokiej pewności. Wcześniej sprawdzimy tę regułę ponownie.

Jeśli harmonogram wyznacza konkretny termin, można go pokazać. Tekst musi odpowiadać rzeczywistemu działaniu systemu.

Propozycja do pilotażu:

| Wynik i pewność | Domyślny feedback |
| --- | --- |
| Poprawnie, wysoka pewność | Krótka reguła; szczegóły na żądanie. |
| Poprawnie, niska pewność | Widoczne uzasadnienie i późniejsze sprawdzenie. |
| Błędnie, niska pewność | Reguła oraz omówienie wybranego błędu. |
| Błędnie, wysoka pewność | Wyraźne różnicowanie i późniejszy wariant sprawdzający tę samą zależność. |

Nie traktować błędu przy wysokiej pewności jako powodu do karzącego tonu. Nie uznawać poprawnej odpowiedzi przy niskiej pewności za wystarczający dowód opanowania materiału. Korzyści z feedbacku po takich poprawnych odpowiedziach mają wsparcie badawcze [10].

Tabela jest hipotezą projektową, nie zwalidowanym algorytmem planowania powtórek.

## 5. UI i UX

### Najważniejsze zmiany

1. **Skrócić drogę od wyboru do korekty.** Duże kafle wypychają feedback poza pierwszy ekran. Po zatwierdzeniu można pokazać zwięzłe podsumowanie wyboru i wyniku oraz pozwolić rozwinąć pełne opcje. Trzon musi pozostać łatwo dostępny.
2. **Przenieść korektę wybranego błędu wyżej.** Nie poprzedzać jej długim ogólnym wykładem.
3. **Zachować czytelność treści po odpowiedzi.** Nazwy rozpoznań, niewybrane opcje i wyjaśnienia są nadal materiałem do nauki; nie powinny wyglądać jak wyłączone elementy.
4. **Uprościć hierarchię złotych akcentów.** Obecnie złoto oznacza temat, sekcje, pułapkę, aktualne pytanie i główną akcję.
5. **Ograniczyć rozstrzelone wersaliki.** Zwykły zapis nagłówków będzie łatwiejszy do skanowania. Przykład: „Dlaczego pozostałe pasują słabiej?”.
6. **Wzmocnić czytelność głównej akcji.** „Dalej” powinno jednoznacznie wyglądać na aktywne. Nie blokować przejścia obowiązkowym przeczytaniem lub rozwinięciem wszystkich sekcji.
7. **Uprościć mapę pytań na małych ekranach.** Przetestować „2 z 18” z rozwijaną mapą zamiast stale eksponowanych 18 małych pól.
8. **Zachować drugorzędność akcji pomocniczych.** „Zgłoś błąd”, „Zapisz” i „Dyskusja” powinny być dostępne, ale nie dominować nad korektą i przejściem dalej.
9. **Nie polegać wyłącznie na kolorze opcji.** Dodać ikonę i etykietę wyniku bezpośrednio przy odpowiedzi, tak aby status był zrozumiały również bez komunikatu znajdującego się niżej.

### Co wymaga sprawdzenia w działającej aplikacji

- Kontrast rzeczywistych kolorów: WCAG AA zasadniczo wymaga 4,5:1 dla zwykłego tekstu i 3:1 dla dużego [11]. Screenshoty wskazują ryzyko słabej czytelności, ale nie stanowią pomiaru zgodności.
- Rzeczywiste rozmiary obszarów klikalnych, nie samych ikon.
- Obsługa klawiatury, widoczność fokusu, semantyka rozwijanych sekcji i komunikowanie wyniku technologiom asystującym.
- Zachowanie przy powiększeniu tekstu i na telefonie.
- Zachowanie przewijania i fokusu po zatwierdzeniu odpowiedzi oraz po przejściu do następnego pytania.

## 6. Proponowana struktura UFO

### Pytanie z jedną najlepszą odpowiedzią

1. **Wynik i nazwa poprawnej odpowiedzi.**
2. **Co rozstrzyga:** jedno zdanie odnoszące się do danych przypadku.
3. **Dlaczego wybrana odpowiedź pasuje słabiej:** jeśli użytkownik popełnił błąd.
4. **Pozostałe odpowiedzi:** dostępne na żądanie, każda z własnym wyjaśnieniem.
5. **Krótka próba przypomnienia:** dobierana do potrzeby, z ukrytym wcześniej pokazanym wyjaśnieniem.
6. **Źródło i kolejna powtórka:** dyskretnie dostępne; termin tylko wtedy, gdy rzeczywiście został wyznaczony.

Każda opcja ma wyjaśnienie, ale nie każda musi być od razu rozwinięta.

### Pytanie zestawieniowe

Podstawą jest ocena i wyjaśnienie każdego stwierdzenia. Różnice między wybraną kombinacją a kluczem są wyróżnione. Student nie powinien musieć pamiętać numeracji ani przewijać do trzonu, aby zrozumieć feedback.

## 7. Przykład głównego fragmentu po redakcji

Poniższy tekst jest przykładem sposobu pisania, a nie kompletnym feedbackiem wszystkich pięciu opcji ani finalną walidacją pytania.

> **Poprawna odpowiedź: zapalna torbiel przyzębna**
>
> Za tym rozpoznaniem przemawiają łącznie: nawroty zapalenia wokół częściowo wyrzniętej dolnej ósemki, prawidłowa reakcja miazgi oraz zmiana po policzkowej stronie zęba.
>
> **Dlaczego torbiel korzeniowa pasuje słabiej?**
>
> Torbiel korzeniowa wiąże się z martwicą miazgi zęba będącego źródłem zmiany. W tym przypadku prawidłowa reakcja miazgi i okołokoronowa lokalizacja zapalenia przemawiają za innym pochodzeniem torbieli.
>
> **Zapamiętaj**
>
> Ustal, gdzie zaczyna się proces zapalny. Zapalenie wokół korony może występować przy zachowanej żywotności miazgi.

Związek torbieli paradentalnej z zapaleniem wokół częściowo wyrzniętego zęba i zachowaną żywotnością ma potwierdzenie kliniczne [12].

Przykładowa próba przypomnienia po ukryciu wyjaśnienia:

> Która informacja o miazdze przemawiała przeciw torbieli korzeniowej?

Późniejszy wariant powinien sprawdzać zastosowanie tej samej zależności w zmienionym opisie, a nie odtworzenie identycznej litery odpowiedzi.

## 8. Pilotaż i psychometria

### Ocena skuteczności UFO

Porównać obecną wersję z krótszym feedbackiem wyświetlanym warstwowo, utrzymując taki sam harmonogram powtórek. Jeśli zmieni się jednocześnie harmonogram, treść i interakcję przypominania, trudniej będzie ustalić źródło efektu.

Główny wynik: poprawność po opóźnieniu, również w nowych pytaniach sprawdzających tę samą regułę. Przykładowe punkty pomiaru to 7 i 30 dni — propozycja badania, nie uniwersalny harmonogram nauki.

Dodatkowe miary:

- powrót tego samego błędu;
- zgodność deklarowanej pewności z trafnością;
- czas nauki i ukończenie sesji;
- rezygnacje i pomijanie feedbacku;
- wynik na znanym pytaniu zestawiony z wynikiem na nowym wariancie.

Otwarcie wyjaśnienia i długi czas na ekranie nie są samodzielnym dowodem nauczenia się.

### Ocena pytań

Analizować osobno pierwsze próby: trudność, wybieralność dystraktorów oraz związek odpowiedzi z wynikiem w pozostałych pytaniach. Nie mieszać ich z próbami wykonanymi po przeczytaniu wyjaśnienia.

Nie nadawać pytaniu etykiety „dobrze różnicujące” wyłącznie na podstawie trudnego brzmienia. Nie interpretować pojedynczego dystraktora jako pewnej diagnozy błędnego przekonania. Wnioski wymagają wystarczających danych i uwzględnienia tego, komu oraz kiedy pokazano pytanie.

## 9. Kolejność prac

| Priorytet | Zakres | Oczekiwany rezultat |
| --- | --- | --- |
| P0 | Kategoryczne twierdzenia, liczby nawrotów, nieuzasadnione strzałki przyczynowe. | Tekst nie utrwala fałszywych reguł; sporne dane mają zweryfikowane źródło i kontekst. |
| P0 | Feedback zestawieniowy. | Każde stwierdzenie ma samowystarczalne uzasadnienie, a różnice względem klucza są kompletne. |
| P1 | Widoczność korekty i hierarchia informacji. | Student szybko dociera do reguły i wyjaśnienia własnego wyboru. |
| P1 | Czytelność oraz dostępność. | Tekst pozostaje czytelny, status nie zależy wyłącznie od koloru, przepływ działa na telefonie i klawiaturze. |
| P1 | Pewność i komunikaty powtórek. | Deklaracja jest zbierana przed wynikiem, a komunikat odpowiada rzeczywistemu harmonogramowi. |
| P2 | Próba przypomnienia i warianty transferowe. | Rozwiązanie nadaje się do pilotażu, a skuteczność jest mierzona po opóźnieniu. |

## 10. Kryteria odbioru proponowanego standardu

- [ ] Każda opcja ma wyjaśnienie związane z jej treścią, odporne na tasowanie liter.
- [ ] Każde stwierdzenie w zestawie ma odrębną ocenę i uzasadnienie.
- [ ] Różnice między wyborem użytkownika a kluczem są wskazane kompletnie, bez przypisywania użytkownikowi pewnej przyczyny błędu.
- [ ] Najważniejsza reguła i korekta wybranego błędu są łatwo dostępne po zatwierdzeniu.
- [ ] Typowe cechy kliniczne nie są zamieniane w bezwyjątkowe warunki.
- [ ] Liczby, twierdzenia o leczeniu i zależności przyczynowe mają sprawdzone źródła oraz właściwy zakres obowiązywania.
- [ ] Sekcje nie powtarzają mechanicznie tej samej informacji; „Pułapka” nie jest obowiązkowa.
- [ ] Wszystkie wyjaśnienia pozostają dostępne bez wymuszania ich jednoczesnego czytania.
- [ ] Pewność jest zbierana przed ujawnieniem wyniku.
- [ ] Komunikaty o powtórkach są zgodne z rzeczywistym działaniem systemu.
- [ ] Czytelność, klawiatura, fokus i małe ekrany zostały sprawdzone w działającej aplikacji.
- [ ] Natychmiastowe przypomnienie nie jest raportowane jako dowód trwałego opanowania.
- [ ] Pomiar skuteczności odróżnia pierwszą próbę, powtórkę znanego pytania i rozwiązanie nowego wariantu.

## Źródła

1. Roediger i Karpicke, 2006 — aktywne przypominanie i późniejsza retencja: [Test-Enhanced Learning](https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.2006.01693.x/).
2. Cepeda i wsp., 2008 — zależność efektu odstępów od czasu retencji: [Spacing Effects in Learning](https://escholarship.org/uc/item/0kp5q19x).
3. Butler i Roediger, 2008 — feedback po MCQ oraz ograniczanie utrwalania dystraktorów: [Feedback enhances the positive effects and reduces the negative effects of multiple-choice testing](https://psychnet.wustl.edu/memory/wp-content/uploads/2018/04/Butler-Roediger-2008_MemCog.pdf).
4. NBME — konstrukcja pytań, formaty i analiza psychometryczna: [Item-Writing Guide](https://www.nbme.org/sites/default/files/2021-02/NBME_Item%20Writing%20Guide_R_6.pdf).
5. Otonari-Yamamoto i wsp., 2024 — torbiele zawiązkowe ze stanem zapalnym: [Dentigerous cysts suspected the other odontogenic lesions on panoramic radiography and CT](https://pubmed.ncbi.nlm.nih.gov/38165531/).
6. Carter i wsp., 1996 — nietypowe obrazy torbieli przyzębnej bocznej: [Lateral periodontal cyst. Multifactorial analysis of a previously unreported series](https://pubmed.ncbi.nlm.nih.gov/8665317/).
7. Karaca i wsp., 2018 — nawroty po wyłuszczeniu z ostektomią obwodową: [Recurrence rate of odontogenic keratocyst treated by enucleation and peripheral ostectomy](https://pubmed.ncbi.nlm.nih.gov/29924761/).
8. Colgan i wsp., 2002 — lokalizacja torbieli paradentalnych i kąt zatrzymania zęba: [Paradental cysts: a role for food impaction in the pathogenesis?](https://pubmed.ncbi.nlm.nih.gov/12180213/).
9. AAE, 2021 — terminologia i interpretacja badania miazgi: [Position Statement on Vital Pulp Therapy](https://www.aae.org/wp-content/uploads/2021/05/VitalPulpTherapyPositionStatement_v2.pdf).
10. Butler i wsp., 2008 — feedback po poprawnych odpowiedziach przy niskiej pewności: [Correcting a metacognitive error](https://pubmed.ncbi.nlm.nih.gov/18605878/).
11. W3C — standard dostępności: [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
12. Opis przypadku, 2024 — torbiel paradentalna, zapalenie i zachowana żywotność miazgi: [Inflammatory Paradental Cyst: A Case Report](https://pmc.ncbi.nlm.nih.gov/articles/PMC11558029/).
