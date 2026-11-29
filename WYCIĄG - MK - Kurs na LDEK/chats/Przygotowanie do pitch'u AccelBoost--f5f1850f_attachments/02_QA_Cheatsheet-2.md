# CHEAT SHEET Q&A — do druku i trzymania koło laptopa

> **Format:** pytanie → 3-4 punkty z kluczowymi elementami odpowiedzi. **NIE czytaj literalnie** — używaj jako kotwicy kierunku myślenia. Jeśli pytanie cię zaskoczy, **poświęć 2 sekundy na pauzę** zanim odpowiesz. Milczenie przez 2 sekundy brzmi jak przemyślana odpowiedź. Błyskawiczna reakcja brzmi jak panika.

> **Kluczowa zasada:** jeśli nie znasz odpowiedzi — powiedz **"To jest pytanie, na które chcę odpowiedzieć precyzyjnie — wrócę z konkretem w wiadomości mailowej jeszcze dziś wieczorem."** Lepiej niż zmyślać.

---

## 🧠 OD MARTYNY WIĄCEK (warstwa techniczna / ML)

### Q1: "Co dokładnie robi ANTARES inaczej niż ChatGPT z dobrze napisanym promptem?"

- Nie jesteśmy systemem generującym treści na żywo dla każdego użytkownika. Warstwa A to statyczny bank treści, zawczasu wygenerowany, zwalidowany przez wykładowców, zapisany w bazie Supabase
- Warstwa B to dostarczanie treści oparte na regułach — algorytm powtórek FSRS, priorytetyzacja Pareto, rekomendacje progowe
- Warstwa C, którą budujemy z Aigorithmics, to personalizacja oparta na uczeniu maszynowym
- **Trzy strategiczne przewagi nad generowaniem na żywo: spójność treści (medycyna wymaga dokładnego terminowania), możliwość audytu (zgodność z AI Act), ekonomia jednostkowa (92% marży netto)**

### Q2: "Jakie cechy z 790 tysięcy punktów danych planujecie wykorzystać w modelach?"

- Cechy per pytanie: dokładność, czas odpowiedzi, liczba prób, czas sesji, pozycja w sesji, seria poprawnych odpowiedzi wcześniej
- Cechy per użytkownik: trajektoria dokładności, tempo uczenia się, wyniki dla poszczególnych tematów, parametry krzywej retencji, częstość sesji
- Cechy statyczne pytania: temat, podtemat, trudność skalibrowana przez teorię odpowiedzi na pozycje testu, typ koncepcji
- **Kluczowa obserwacja: efektywność próbki jest wysoka, bo nie uczymy modelu generatywnego — kalibrujemy parametry warstwy dostarczania**

### Q3: "444 użytkowników to za mało na poważne uczenie maszynowe. Jak walidujecie modele?"

- Zgoda, to jest ograniczenie — dlatego współpraca
- Podejście: (1) walidacja krzyżowa typu "leave-one-out", (2) wstępnie wyuczone reprezentacje dla tekstu pytania, (3) gradient boosting zamiast głębokiego uczenia (niższa złożoność próbkowa), (4) główne uczenie i walidacja na wrześniowej kohorcie LDEK (~500+ osób w celu)
- Punkt odniesienia: standardowy FSRS plus heurystyka progowa dokładności
- **Cel: +15% trafności w wykrywaniu luk wiedzy, +10% retencji po 14 dniach**

### Q4: "Dlaczego nie używacie teorii odpowiedzi na pozycje testu (IRT), która jest standardem w psychometrii?"

- IRT jest w naszym planie działań na pierwszą fazę — kalibracja trudności pytań
- Ale IRT nie pokrywa dynamiki czasowej uczenia się jednostki
- Dla spersonalizowanego harmonogramu potrzebujemy modelu chwytającego indywidualną krzywą zapominania — tam wchodzi uczenie maszynowe (LSTM albo prostszy model sekwencyjny na początek)
- **Dwa komplementarne problemy: IRT dla kalibracji pozycji testu, ML dla dynamiki użytkownika**

### Q5: "Jak poradzicie sobie ze startem od zera dla nowych studentów?"

- Diagnostyczna sesja na wejściu — 10-15 pytań kalibrujących
- Domyślne parametry wstępne z populacji studentów tego samego etapu studiów
- Szybka adaptacja przez pierwsze 50 pytań (próbkowanie Thompsona)
- **Zabezpieczenie oparte na regułach dopóki model nie ma wystarczającego sygnału**

### Q6: "Jak adresujecie RODO i AI Act?"

- Nie przetwarzamy danych zdrowotnych — przetwarzamy dane behawioralne studentów (dokładność odpowiedzi, czasy)
- Podstawa RODO: zgoda plus prawnie uzasadniony interes. Baza Supabase z zabezpieczeniem na poziomie wiersza
- Na etapie uczenia modelu: pseudonimizacja, żadnych danych identyfikujących w zbiorze cech
- AI Act: system klasyfikujemy jako "ograniczonego ryzyka" — nie podejmuje consequential decisions, tylko rekomenduje treści
- **Pełny framework zgodności (ocena ryzyka, karta modelu, dokumentacja nadzoru ludzkiego) budujemy w ramach pierwszej fazy akceleracji — Aigorithmics ma ekspertyzę przez Fundację AI Law Tech**

---

## 🎓 OD DR MICHAŁA BAŃKI (biznes / akademia)

### Q7: "Jaka jest obecnie wasza forma prawna?"

- Zenit Labs jest przed rejestracją spółki z o.o.
- **List intencyjny (Declaration of Intent) złożony formalnie 27 marca do Accelpoint** (referuj konkretną datę — to buduje wiarygodność)
- Struktura: 90% Miłosz Krysiak, 10% Romuald Krysiak (udziałowiec mniejszościowy, pasywny)
- Kluczowy zespół (Darek, Kasia, Laura) w programie opcji pracowniczych po rejestracji, z okresem nabywania uprawnień 4 lata i rocznym okresem wyczekiwania
- Rejestracja przez system S24 uruchamia się z momentem podpisania umowy grantowej, termin 5-7 dni roboczych
- **Wszystkie kryteria §3 regulaminu AccelBoost zaadresowane imiennie w liście intencyjnym**

### Q8: "Co Aigorithmics konkretnie dostaje poza walidacją technologii?"

- Udokumentowane wejście w branżę edukacji cyfrowej (>20 miliardów USD globalnie do 2027)
- Publikowalne studium przypadku z mierzalnymi wynikami (różnica zdawalności między grupą eksperymentalną a kontrolną)
- Dostęp do najlepszego w klasie zbioru danych behawioralnych z polskiej edukacji medycznej
- Pozycja partnera referencyjnego przy rozszerzeniu na LEK (20 tys. użytkowników, rynek pięć razy większy)
- **Potencjalna przyszła współpraca przy ich innych ścieżkach — infrastruktura danych dla zdrowia kobiet ma bliźniaczą architekturę do naszej**

### Q9: "Strategia wyjścia? Co z własnością intelektualną?"

- Własność intelektualna w całości w Zenit Labs (regulamin AccelBoost na to pozwala, grant bez udziałów)
- Plan działań: 2027 runda A po premierze LDEK plus start rozwoju treści LEK
- 2029+ potencjalny nabywca strategiczny: PWN Group, Nowa Era, albo niszowy zagraniczny gracz z edukacji medycznej (AMBOSS, Osmosis/Elsevier)
- **Nie sprzedajemy się teraz — stomatologia to pierwszy krok, realna wartość zaczyna się przy skali LEK**

### Q10: "Dlaczego AccelBoost a nie fundusz venture capital?"

- Moment w czasie plus utrzymanie udziałów
- VC zamknąłby nam runway do premiery LDEK we wrześniu 2026, ale chciałby 15-20% udziałów przy obecnej wycenie (zbyt wczesny etap)
- AccelBoost daje kapitał bez rozwodnienia plus ekspertyzę ML, którą inaczej musielibyśmy kupić na rynku
- **Logika: grant teraz, VC w 2027 po walidacji LDEK — po udokumentowanej trakcji wycena 3-5x wyższa**

### Q11: "Co jeśli 'Więcej niż LEK' zrobi produkt skoncentrowany na stomatologii?"

- Nie zrobili tego przez 5 lat mimo że rynek istniał — strukturalny brak motywacji, ekonomia jednostkowa LDEK jest za mała w stosunku do ich portfela LEK
- Kiedy zrobią: produkt budowany wokół treści (DNA LEK), my mamy produkt budowany wokół metodologii — inne DNA
- **Okno UD384 jest wąskie.** My już wdrażamy, oni musieliby budować od zera
- Bariera wejścia: 790 tys. punktów danych behawioralnych plus rekomendacja wykładowców plus siatka ambasadorów
- **Nawet jeśli wejdą, my będziemy mieli 6-12 miesięcy przewagi produktowej**

---

## 🔧 OD MACIEJA MAJEWSKIEGO (operator)

### Q12: "Budżet 400 tysięcy — rozbij na etapy."

- **125 tys. Produkt i Technologia:** developer/DevOps na etat (czerwiec-grudzień 2026), skalowanie infrastruktury Supabase, narzędzia do integracji pipeline ML
- **95 tys. Treści i Walidacja:** produkcja 10 000+ wyjaśnień LDEK, walidacja wykładowców (24 profesorów × ~40 pytań każdy), weryfikacja łańcuchów przyczynowo-skutkowych
- **50 tys. Zespół i Operacje:** rejestracja spółki, księgowość, obsługa prawna, biuro/narzędzia
- **69 tys. Wzrost i Ekspansja:** rozszerzenie siatki ambasadorów (z 15 na 40 uczelni), produkcja treści social media, rozwój partnerstw uczelnianych
- **61 tys. Bufor plus wynagrodzenia zespołu:** stypendia dla kluczowego zespołu w intensywnym okresie czerwiec-wrzesień 2026

### Q13: "Kwiecień teraz, premiera wrzesień. Pięć miesięcy. Co konkretnie robicie?"

- **Maj 2026:** rejestracja spółki, zatrudnienie developera/DevOpsa, uruchomienie współpracy z Aigorithmics
- **Czerwiec-Lipiec:** produkcja 10 000+ wyjaśnień, walidacja wykładowców równolegle, integracja infrastruktury ML (pierwsza faza)
- **Sierpień:** miękkie uruchomienie beta z 50-osobową kohortą ambasadorów
- **1 Wrzesień:** publiczna premiera Kursu na LDEK plus start drugiej fazy akceleracji (wdrożenie ML)
- **Październik-Grudzień:** monitoring drugiej fazy na żywej kohorcie, przygotowanie do grudniowej sesji egzaminacyjnej
- **Styczeń-Marzec 2027:** finalna analiza, studium przypadku z Aigorithmics, przygotowanie do rundy A

### Q14: "Jak mierzy się sukces akceleracji?"

- **Produkt pierwszej fazy:** działające modele ML w środowisku testowym, testy jednostkowe zaliczone, dokumentacja techniczna
- **Produkt drugiej fazy:** wdrożenie produkcyjne, konfiguracja testu A/B, zmierzona trafność predykcji
- **Wskaźniki biznesowe:** 14% penetracji rynku LDEK (próg rentowności), 500+ płatnych subskrypcji wrzesień-grudzień 2026
- **Wskaźniki walidacji:** trafność predykcji >70% na wynikach LDEK, +10% retencji w porównaniu do grupy kontrolnej
- **Produkt końcowy:** opublikowane studium przypadku, gotowa integracja ML, gotowość do rundy A

---

## 🎯 ZASKAKUJĄCE / TRUDNE

### Q15: "Jesteście studentami. Jak to udźwigniecie?"

- Jestem kierownikiem projektów z 9-letnim doświadczeniem w IT — projekty chmurowe dla BMW/Audi, Capgemini, prowadziłem 20-osobowe zespoły
- **Nie udaję że napiszę cały stack sam — developer/DevOps na etat jest w budżecie od czerwca**
- Darek jako dyrektor finansowy, Kasia jako walidacja treści, Laura jako UX — każdy w swoim obszarze
- **Studentami jesteśmy jeszcze 3-4 lata, produkt musi żyć dłużej — stąd solidne fundamenty teraz, zatrudnienie po przyznaniu grantu, poparcie wykładowców dla treści**

### Q16 (jeśli padnie): "4 707 złotych łącznego przychodu — mało."

- Pilotaż, nie wejście na rynek. 236 studentów medycyny (znanej skąpej grupy) zapłaciło z własnej kieszeni
- Cena intencjonalnie niska (49,99 zł / 45 dni) — eksperyment walidacji rynkowej, nie maksymalizacja przychodu
- Kurs na LDEK ma 5x wyższą cenę i 6x dłuższy cykl subskrypcji
- **Dowód konwersji mamy — skala przychodzi wrzesień 2026**

### Q17 (jeśli padnie): "Jak skalujecie treści? 10 000 wyjaśnień to gigantyczna praca."

- Dwustopniowy proces: generowanie wspomagane AI plus przegląd człowieka
- Walidacja wykładowców — 24 profesorów × ~40 pytań każdy plus audyt jakości
- Schemat mechanizmu jest znormalizowany — każde wyjaśnienie ma tę samą strukturę (mechanizm → kontekst → konkluzja)
- **Realistyczny termin: 3 miesiące na pierwszą pełną iterację treści LDEK, doskonalenie ciągłe**

---

## 🟢 UNIWERSALNE ODPOWIEDZI NA PYTANIA-PUŁAPKI

**"Jakie są największe ryzyka projektu?"**
- Techniczne: modele ML mogą wymagać więcej danych niż mamy — zabezpieczenie przez wstępnie wyuczone reprezentacje i prostsze modele jako punkt odniesienia
- Rynkowe: UD384 może nie wejść w planowanym terminie — zabezpieczenie: produkt działa niezależnie od regulacji (aktywne przypominanie bije pasywną naukę też przy starym modelu egzaminu)
- Zespołowe: jestem studentem na dwóch kierunkach medycznych plus zarządzanie na Koźmińskim — zabezpieczenie: dedykowane zatrudnienie developera, Darek jako partner operacyjny, delegowanie

**"Co was najbardziej ekscytuje w tym projekcie?"**
- Fakt że budujemy produkt, którego sami potrzebowaliśmy. Biochemii prawie nie zdałem. Platforma którą tworzę teraz jest dokładnie tym, co chciałem mieć 2 lata temu
- Możliwość zmierzenia rzeczywistej różnicy w wynikach egzaminu — nie wskaźniki dla efektu wow, ale czy ludzie zdają

**"Jesteśmy między wyborem dwóch startupów. Dlaczego wy?"**
- Dopasowanie założycieli do rynku nieosiągalne z zewnątrz — codziennie jestem użytkownikiem swojego produktu
- Moment w czasie — UD384 gra na naszą korzyść, kolejne 18 miesięcy jest niepowtarzalne
- Zbiór 790 tys. punktów danych już istnieje, nie jest projekcją — uczenie maszynowe można wystartować od pierwszego dnia akceleracji
- Najważniejsze — **nie prosimy was o uczenie nas od zera. Mamy działający produkt, płacących użytkowników, poparcie wykładowców. Prosimy o warstwę C.**

---

## 📌 ZŁOTE ZASADY NA CAŁE SPOTKANIE

1. **Nie tłumacz się defensywnie.** Każde pytanie — niezależnie od tonu — traktuj jako szansę pokazania konkretu. Pytanie "a co z konkurencją" NIE jest atakiem, to jest prośba o pokazanie, czym się wyróżniacie.

2. **Pauzy są twoim przyjacielem.** 1-2 sekundy ciszy przed odpowiedzią brzmią profesjonalnie. Natychmiastowa odpowiedź brzmi jak wyuczona formułka.

3. **Jeśli czegoś nie wiesz: "Precyzyjną odpowiedź na to prześlę w wiadomości mailowej jeszcze dziś wieczorem."** Lepiej niż kombinować.

4. **Darek wchodzi tylko gdy konkretnie pytanie finansowe lub operacyjne jest na jego temat.** Nie dzielcie pitchu na dwa głosy niepotrzebnie.

5. **Nie przerywaj pytającemu.** Dosłownie policz do dwóch po ostatnim słowie pytania zanim zaczniesz mówić.

6. **Ostatnie słowo należy do Ciebie.** Jeśli pytania się kończą, **sam powiedz**: *"Jakie jest dla Państwa najbliższe czerwone światło? Co musimy dopracować, żeby pójść dalej?"* To wymusza konkretny feedback plus buduje wrażenie operatora.
