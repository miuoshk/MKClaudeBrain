# UFO 2.0 UI/UX audit

## Human

Wrzucam screeny z UFO. Część to jest ten temat po zmainach, część stary, jeszcze bez wdrożenia tego UFO 2.0. Po pierwsze: zaudytuj UI/UX. Już jest imo lepiej. Co mi się rzuca

* na górze kołka w nawigacji przyciete

* nie wiem czy „usuń” w tych zdaniach z wielokrotnymi wyborami jest dobry xD moze jakos inaczej to sformułować?
* tresc wytlumaczenia powinna byc pisana ta sama czcionak co pytanie, a pogrubienia wyraznie widoczne. 

nadal zastanawiam się nad mechanizmem tych wyjasnien, czy jest wystarczajaco dobry

[attachment: Zrzut ekranu 2026-10-6 o 22.30.26.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.29.57.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.29.53.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.29.30.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.29.27.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.27.32.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.27.28.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.23.39.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.21.43.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.21.40.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.21.01.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.20.58.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.20.38.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.20.34.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.20.07.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.20.04.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.19.13.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.19.04.png]

[attachment: Zrzut ekranu 2026-10-6 o 22.18.33.png]

## Assistant

_[Claude used mcp__memory__memory_read]_

Dobry skok jakościowy. Nowy układ (Zasada → Twój wybór → Wyjaśnienie → Pozostałe → Pułapka) jest dużo czytelniejszy niż stary blok „Dlaczego nie pozostałe?" i to widać gołym okiem. Zostało jednak sporo do poprawy, od drobnych bugów po merytoryczne wpadki w samych wyjaśnieniach. Lecę od Twoich punktów, potem reszta według priorytetu.

---

## 1. Twoje trzy punkty

### Przycięte kółka w nawigacji
Prawie na pewno to klasyczna pułapka CSS: rząd kropek ma `overflow-x: auto` (przewijanie przy wielu pytaniach). Wtedy przeglądarka wymusza też `overflow-y: auto` i obcina wszystko, co wystaje poza box. Ring aktywnego kółka to `box-shadow`/`outline` *na zewnątrz* elementu, więc dostaje nożyczkami.

Fix do wyboru:
- `py-2` (albo `p-1`) **wewnątrz** kontenera ze scrollem, żeby ring miał gdzie się zmieścić,
- albo `ring-inset` / `box-shadow: inset ...` zamiast zewnętrznego ringa.

Przy okazji: kółka mają ok. 24 px. Na mobile cel dotykowy powinien mieć 44 px. Samo kółko może zostać małe, ale klikalny obszar (padding na buttonie) trzeba powiększyć.

### „Usuń / dodaj" w pytaniach wielokrotnych
Masz rację, to nie działa. „Usuń 4); dodaj 3)" to tryb rozkazujący, brzmi jak instrukcja edycji odpowiedzi, a nie diagnoza błędu. Do tego w „Twój wybór" tekst powinien mówić **co pomyliłeś**, a nie co masz poprawić.

Propozycja: opisuj zestaw, nie użytkownika. Neutralne czasowniki „zawiera / pomija" (bez form rodzajowych, o tym niżej):

| Typ błędu zestawu | Szablon |
|---|---|
| tylko fałsz w środku | **Zawiera fałsz:** 4) ciekły azot głębiej niż Carnoy. |
| tylko brak prawdy | **Pomija:** 3) Carnoy ok. 1,54 mm. |
| oba | **Zawiera fałsz** 4), **pomija** 3). |

Kolejność ma znaczenie: najpierw fałsz włączony do zestawu (to jest błędne przekonanie, ono boli najbardziej), potem pominięta prawda (to „tylko" luka).

Mutacje i tak liczysz skryptem, więc to zmiana jednego szablonu stringa w generatorze, bez ręcznej roboty.

**Wersja premium (polecam do „Pozostałych odpowiedzi"):** zamiast tekstu wizualny diff, czyli rząd chipów 1–5 przy każdej opcji:
- zielony wypełniony = prawda, słusznie w zestawie,
- czerwony przekreślony = fałsz wciśnięty do zestawu,
- zielony przerywany kontur = prawda, której brakuje,
- szary = słusznie pominięte.

Jedno spojrzenie i wiesz, czemu opcja C odpada. Bez czytania, co przy ADHD robi różnicę.

### Czcionka i pogrubienia w wyjaśnieniu
Obstawiam dwie przyczyny naraz:
1. **Faux bold.** Jeśli `next/font` ładuje DM Sans tylko w wadze 400, przeglądarka sama „pogrubia" font syntetycznie i wychodzi takie mdłe półpogrubienie jak na screenach. Sprawdź, czy w konfiguracji są wagi 400/500/600/700 albo wersja variable.
2. **Prose/RichContent nadpisuje kolory.** Jeśli wyjaśnienie idzie przez `prose prose-invert`, to `strong` dostaje kolor i wagę z tokenów typography, a body jest przyciemnione, więc kontrast bold vs. tekst prawie znika.

Docelowy spec:
- ta sama rodzina co pytanie (DM Sans), pytanie 17–18 px / 400, wyjaśnienie 16 px / 400, `line-height: 1.6`,
- tekst wyjaśnienia ~78% jasności, `strong` = 600 + pełna kość słoniowa (np. `#F5F1E6`),
- **nie** złoty na pogrubieniach, bo złoto masz już zarezerwowane dla etykiety „Zasada" i CTA. Dwa znaczenia jednego koloru to szum.

---

## 2. Co jeszcze widzę w UI

### Bugi do naprawy od razu
- **„Utrwal 3 błędnych pytań"**: błąd odmiany. Po polsku: 1 błędne pytanie, 2–4 błędne pytania, 5+ błędnych pytań (i znowu 22–24 → pytania). Potrzebny helper na `Intl.PluralRules('pl')` z formami one/few/many, i to dla przymiotnika też. Na produkcie dla studentów medycyny gramatyczny babol na głównym CTA kłuje w oczy.
- **Pusta pigułka obok „+10 XP za tę sesję"**: wisi tam pusty zaokrąglony prostokąt. Albo skeleton, który nigdy się nie dociąga, albo badge renderowany z pustą wartością.
- **Podsumowanie sesji używa starego renderera.** Accordion w „Przebiegu sesji" pokazuje stary układ: „WYJAŚNIENIE" kapitalikami, Zasada na samym dole, „Pułapka" zamiast „Co łatwo pomylić", kursywa w dystraktorach, poprawna odpowiedź powtórzona trzy razy. Jeden komponent wyjaśnienia powinien obsługiwać oba miejsca, inaczej każdą poprawkę robisz podwójnie.
- **Copy w rodzaju męskim:** „To więcej, niż **miałeś** przed sesją". Na stomatologii kobiety to wyraźna większość roku. Wersja neutralna: „To więcej niż przed sesją." Przejrzyj całe UI pod formy typu -łeś/-łaś.

### UX, który warto poprawić
- **Layout shift po odpowiedzi.** Wybrana i poprawna opcja puchną do dużych kart, a pozostałe kurczą się do jednej linii z wielokropkiem („…a wyłyżeczkowanie to ryzyko w…"). Oko musi od nowa szukać, gdzie co jest, a pełnej treści dystraktorów nie da się przeczytać bez rozwijania. Lepiej zostawić wszystkie opcje w tym samym rozmiarze i pełnej treści, nieistotne przyciemnić do ~60% opacity, a wybraną i poprawną oznaczyć tylko ramką i labelką.
- **Poprawna odpowiedź pokazana dwa razy.** Jest na zielono w liście, a zaraz pod spodem jeszcze raz w bloku „Poprawna odpowiedź". Ten blok ma sens tylko wtedy, gdy „Pytanie i odpowiedzi" jest zwinięte. Pokazuj go warunkowo.
- **Nawigacja kropkowa opiera się na samym kolorze czerwony/zielony.** Ok. 8% facetów ma zaburzenia widzenia barw. Dodaj mikroikonę (✓/×) albo różnicę kształtu, tak jak już masz w wyjaśnieniach (tam jest ikona + tekst „prawda/fałsz", wzorowo).
- **„Skup się na: Torbiele (40%)" + „Wyniki według tematów" z jednym paskiem.** Przy sesji z jednego tematu to powtórzenie ringu 40%. Ukryj oba bloki, gdy temat jest jeden.
- **Ikony flag/zakładka/komentarz bez podpisów.** Flaga = zgłoszenie błędu, a zgłoszenia od userów to Twój najtańszy QA (niżej znalazłem kilka merytorycznych wpadek). Daj jej tekst „Zgłoś błąd" i niech będzie widoczna.
- **Kontrast tekstów pomocniczych.** Meta-linia („Inteligentna sesja · 5 z 5 pytań · 5 min 42 s"), „Pozostałe odpowiedzi" i labelki sekcji wyglądają na granicy WCAG AA na `#0a2322`. Warto przepuścić przez checker.
- **Drobiazg brandingowy:** w tle hero podsumowania jest rycina mózgu (corpus callosum). Na produkcie do LDEK rycina żuchwy albo czaszki w tym samym stylu robiłaby robotę lepiej.

---

## 3. Mechanizm wyjaśnień: czy jest wystarczająco dobry?

**Krótko: szkielet jest dobry, ale bloki się dublują i nie zawsze celują tam, gdzie user faktycznie się pomylił.**

### Co działa
- Zasada na górze (BLUF): jedna linia do zapamiętania, idealne pod ADHD.
- Ciągi przyczynowe ze strzałkami („zapalenie → przerost nabłonka → błona traci przezierność → widoczna jako pasmo") to dokładnie format, który wchodzi do głowy.
- Werdykty per stwierdzenie w pytaniach typu „Oceń poprawność" (✓/× + pogrubiony handle + prawda/fałsz) to najlepszy element całego systemu.
- Zwinięte „Pozostałe odpowiedzi": słusznie, nie zawsze są potrzebne.

### Problem 1: redundancja, czyli ten sam fakt 3–4 razy
Przykład z zatok (objaw radiologiczny):
- Zasada: „Śluzówka ponad 2 mm = najczęstszy i najwcześniejszy objaw"
- Wyjaśnienie kończy się: „samo jej uwidocznienie to pierwszy sygnał"
- Co łatwo pomylić: „najwcześniejszy i najczęstszy jest najskromniejszy"

Trzy razy to samo. Mózg z ADHD po drugim powtórzeniu przechodzi w skanowanie i przelatuje też przez to, co było nowe.

**Reguła: każdy blok ma jedną robotę, a jeśli po usunięciu bloku nic nie ginie, blok się nie renderuje.**

| Blok | Jedyna rola | Pytanie kontrolne |
|---|---|---|
| Zasada | co zapamiętać | Czy da się z tego zrobić fiszkę? |
| Twój wybór | dlaczego *ta konkretna* pułapka zadziałała | Czy mówi o mojej odpowiedzi, a nie ogólnie? |
| Wyjaśnienie | *mechanizm*, dlaczego Zasada jest prawdziwa | Czy jest tu „bo", a nie tylko „jest"? |
| Co łatwo pomylić | heurystyka przenośna na *inne* pytania | Czy pomoże mi w pytaniu, którego jeszcze nie widziałem? |
| Kontrast | tylko gdy dodaje wymiar, którego nie ma w Wyjaśnieniu | Czy tabela mówi coś nowego? (w Q4 torbieli nie mówi) |

To jest do wpisania w prompt fabryki i do automatycznego sprawdzania w audycie, np. przez podobieństwo embeddingów między blokami powyżej progu → flaga.

### Problem 2: wyjaśnienie nie celuje w granicę decyzji
Najlepszy przykład to Q3 z torbieli (58-latek, przedni odcinek żuchwy). Wybrałeś rogowaciejącą, poprawna jest gruczołowa. Obie są agresywne i obie mogą dać objaw Vincenta. A wyjaśnienie poświęca pierwszy akapit właśnie objawowi Vincenta, czyli cesze, która **nie odróżnia** D od E. „Co łatwo pomylić" też celuje w A/B/C (nieagresywne torbiele), a nie w D, które jest najsilniejszym dystraktorem.

Dyskryminatory D vs E to: lokalizacja (przód + przekraczanie linii pośrodkowej) i **wiek**. Rogowaciejąca ma szczyt w 2.–3. dekadzie, gruczołowa u ludzi w średnim wieku. Wiek 58 lat jest w treści pytania, a wyjaśnienie go w ogóle nie używa.

**Reguła do fabryki:** Wyjaśnienie i „Co łatwo pomylić" budujesz wokół różnicy między kluczem a *najsilniejszym* dystraktorem. Cechy wspólne dla obu wypadają albo idą na koniec.

### Problem 3: „pewność" i „trafienie bez wiedzy" są zgadywane, nie mierzone
Sesja z zatok trwała 18 sekund (4 s na pytanie, czyli przeklikanie), a system dwukrotnie wyświetlił „Błąd przy wysokiej pewności". Jeśli pewność jest liczona z czasu odpowiedzi, to szybkie klikanie = pewność, a to jest dokładnie odwrotnie: szybko często znaczy „strzelam".

Do tego Q1 z torbieli dostało w podsumowaniu złotą ikonę „trafienie bez wiedzy", ale w trakcie pytania pokazało zwykłe „Poprawnie". User nie wie, że system uznał to za strzał, ani dlaczego.

Propozycja: **jawny wskaźnik pewności, jeden tap przed odsłonięciem wyniku** (np. dwa przyciski „Wiem" / „Strzelam" zamiast jednego „Sprawdź"). Daje to:
- prawdziwe dane do algorytmu powtórek (strzał trafiony = traktuj jak błąd),
- efekt hiperkorekty: błędy popełnione z wysoką pewnością są zapamiętywane i poprawiane najlepiej, *pod warunkiem*, że user wie, że był pewny. To jeden z najmocniejszych efektów w badaniach nad feedbackiem i masz go za darmo.

### Problem 4: głębokość wyjaśnienia nie zależy od wyniku
Przy poprawnej i pewnej odpowiedzi rozwijasz całe wyjaśnienie. To strata czasu. Lepiej:
- poprawnie + „Wiem" → tylko Zasada, reszta pod „Pokaż wyjaśnienie",
- poprawnie + „Strzelam" → pełne wyjaśnienie,
- błędnie → pełne, z „Twój wybór" na wierzchu.

### Problem 5: „Utrwal" powinno pytać bliźniaka, nie to samo pytanie
Jeśli „Utrwal 3 błędne pytania" podaje dokładnie te same pytania, to po pierwszym razie user pamięta *literę*, nie wiedzę. Masz już Zasadę przy każdym pytaniu. Otaguj pytania `concept_id` i w powtórce podawaj inne pytanie na tę samą Zasadę (np. torbiel gruczołowa w innym scenariuszu klinicznym). Fabryka i tak generuje kilka pytań z jednego fragmentu źródła, więc materiał już masz.

---

## 4. Merytoryka: wpadki znalezione przy okazji

Te nadają się do poprawy przez `make_update_sql.py`:

- **Zatoki, objaw radiologiczny, opcja E:** rationale mówi, że przemieszczenie ściany przyśrodkowej *w stronę jamy nosowej* to „obkurczanie zatoki = zespół cichej zatoki". To błąd. W silent sinus syndrome ściany zapadają się *do środka zatoki*, więc ściana przyśrodkowa uwypukla się bocznie, a dno oczodołu opada. Przemieszczenie w stronę nosa to ekspansja (mukocele, polipy, guz). Rationale do przepisania.
- **Połączenie ustno-zatokowe, Zasada:** „rozpoznanie z braku oporu kostnego, **nie z dodatniej próby Valsalvy**" sugeruje, że dodatnia Valsalva nie świadczy o połączeniu. Chodziło o to, że *ujemna nie wyklucza*. Poprawka: „…ujemna próba Valsalvy połączenia nie wyklucza".
- **Przewlekłe zapalenie zatok, stwierdzenie 3:** „alergia jako czynnik ostrego zapalenia = fałsz", uzasadnione słowami „**w tym podziale** alergia figuruje wśród czynników przewlekłych". Dwa problemy. Po pierwsze to meta-odwołanie do źródła, czyli coś, co `skan_meta_odwolan.py` powinien łapać (warto dopisać wzorzec „w tym podziale"). Po drugie stwierdzenie jest fałszywe tylko według konkretnej klasyfikacji, a alergiczny nieżyt nosa bywa wymieniany też jako czynnik ostrego zapalenia. Pytanie podatne na odwołanie, lepiej przeformułować stwierdzenie.
- **Torbiele Q4 (wyłuszczenie vs wyłyżeczkowanie):** opcja A jest dokładnym lustrem klucza B. Para lustrzana zdradza, że odpowiedź to A albo B, i każdy obyty z testami to wykorzystuje. Do wymiany na dystraktor z innym mechanizmem błędu.
- **Torbiele Q3:** jak wyżej, dopisać wiek jako dyskryminator i przebudować wyjaśnienie wokół D vs E. Przy okazji „Zasada" sugeruje, że objaw Vincenta wskazuje na gruczołową, a to cecha niespecyficzna.
- **Do weryfikacji w źródle:** głębokość kriodestrukcji 0,82 mm. Część literatury podaje dla ciekłego azotu w sprayu martwicę kości rzędu 1,5 mm, więc jeśli recenzent ma inne źródło, to pytania Q1 i Q2 z radykalizacji polegną razem.

---

## Co bym zrobił w kolejności

1. **Szybkie fixy (jeden prompt do Cursora):** padding nawigacji, `PluralRules`, pusta pigułka XP, copy neutralne płciowo, wagi fontu + kolor `strong`, brak layout shiftu, warunkowy blok „Poprawna odpowiedź".
2. **Unifikacja:** jeden komponent wyjaśnienia dla pytania i podsumowania.
3. **Szablony „zawiera/pomija"** w skrypcie mutacji + chipy-diff w „Pozostałych odpowiedziach".
4. **Fabryka:** reguła jednej roli bloku + reguła „celuj w najsilniejszy dystraktor" w prompcie i audycie, a potem UPDATE dla 5 wpadek wyżej.
5. **Większa zmiana produktowa:** jawna pewność „Wiem/Strzelam" i bliźniacze pytania w „Utrwal".

Mogę od razu napisać prompt do Cursora na punkt 1–2 albo poprawki do SKILL.md fabryki na punkt 4. Co bierzemy najpierw?

## Human

co ja chcę. XD 
1) Markdown do Cursora z poprawkami w kodzie - zarówno te fixy szybkie, jak i całe UX/UI, po prostu - żeby to zrobić, żeby to wyglądało premium etc :) Chciałbym wszystko, co tu robimy wziąć, wklejać w kolejnych krokach i mieć. Pamiętaj, że dobrze musi wygladac na macu/iphone/ipadzie.
2) Markdown dla nas - standard UFO 3.0 - czyli jak nowy bot ma działać z tekstem, pytaniamo, wszystkim - potrzebujemy plik na pełną unifikację - będziemy przerabiać wszystkie wyjaśnienia w apce i generować nowe
3) unifikacja, te szabblony zawiera, pomijaetc
4) fabryka - i pliki do nowej fabryki do dzialania (replikowalnosc)
5) prompty do zmiany produktowej

## Assistant

Robię pakiet pięciu plików Markdown. Najpierw sprawdzam kod repo, aktualny format wyjaśnień w bazie i obecną fabrykę, żeby prompty trafiały w prawdziwe pliki, a nie w zgadywane ścieżki.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `02-STANDARD-UFO-3.0.md`**

```markdown
# STANDARD UFO 3.0 — warstwa wyjaśnień Kurs na LDEK

**Wersja:** 3.0 · **Data:** 2026-10-06 · **Status:** obowiązuje dla każdego nowego wyjaśnienia i dla migracji całej bazy (18 856 pytań)
**Zastępuje:** STANDARD-WYJASNIEN 1.0 (proza z emoji) i konwencje v2 / v2.2 z PROTOKOL-UFO.
**Czytelnicy:** pisarz (Claude w fabryce), konwerter (migracja starych wyjaśnień), recenzent ślepy, recenzent kliniczny, Cursor (render i UI), Miłosz.

Ten plik jest samowystarczalny. Agent, który dostaje tylko ten plik, pytanie i materiał źródłowy, ma napisać wyjaśnienie zgodne ze standardem i samodzielnie sprawdzić je checklistą z sekcji 9.

---

## 0. Co się zmienia względem UFO 2.x (TL;DR)

| # | Zmiana | Dlaczego |
|---|---|---|
| 1 | **Jedna rola na blok.** Każdy blok ma jedno zadanie i pytanie kontrolne. Blok, którego usunięcie nic nie zabiera, nie istnieje. | Zasada, koniec mechanizmu i Pułapka mówiły to samo trzy razy (chs-11-011). Czytelnik z ADHD po drugim powtórzeniu przechodzi w skanowanie i gubi to, co nowe. |
| 2 | **Celujemy w granicę decyzji.** Nowe obowiązkowe pole `pivot`: najsilniejszy dystraktor + kryterium, które go odcina od klucza. Mechanizm i Pułapka budowane wokół `pivot`. | chs-10-014: wyjaśnienie zaczynało od objawu Vincenta, który mają obie torbiele z pary klucz–dystraktor. Rozstrzygające cechy (lokalizacja, wiek) były na drugim planie albo wcale. |
| 3 | **Pytania zestawieniowe zawsze jako `statement_set`.** Koniec tekstowych komentarzy „Usuń 4); dodaj 3)”. Różnicę wyboru i klucza liczy UI. | Tryb rozkazujący brzmi jak instrukcja edycji, nie diagnoza. Tekst był generowany ze struktury, więc struktura powinna jechać do bazy. |
| 4 | **Komentarz do każdego dystraktora.** `distractors` obowiązkowe dla wszystkich opcji poza kluczem. | Box „Twój wybór” musi mieć treść niezależnie od tego, co ktoś kliknie. Statystyka klikalności dalej decyduje o kolejności i o tym, który komentarz dopracować. |
| 5 | **Neutralność rodzajowa i zero meta-odwołań** egzekwowane mechanicznie. | „miałeś”, „byłeś pewny” na kierunku, gdzie większość to kobiety. „W tym podziale” to odwołanie do źródła i sygnał, że stwierdzenie jest sporne. |
| 6 | **Kontrast tylko z nowym wymiarem.** Tabela musi zawierać co najmniej jedną cechę, której nie ma w mechanizmie. | chs-10-004: tabela powtarzała trzy zdania mechanizmu. |
| 7 | **Wersja kontraktu `3`**, nowe pola `pivot` i `label` (krótki uchwyt stwierdzenia), twardsze limity redakcyjne. Kontrakt v2 dalej się renderuje, nowa treść idzie wyłącznie w v3. | Migracja bez wyłączania starych bloków. |

---

## 1. Zasady nadrzędne

1. **Gramatyka wizualna.** Każde wyjaśnienie ma te same sloty w tej samej kolejności. Po kilkunastu pytaniach użytkownik wie, gdzie patrzeć, i przestaje czytać od góry do dołu. Kreatywność idzie w treść, nigdy w formę.
2. **Jedna rola na blok** (sekcja 3). Test: zakryj blok. Jeśli nic nie zginęło, blok wypada.
3. **Granica decyzji przed opisem.** Wyjaśnienie odpowiada najpierw na pytanie „co odróżnia klucz od tego, co prawie wybrałem”, a dopiero potem „co wiem o kluczu”. Cechy wspólne klucza i `pivot` nie otwierają mechanizmu.
4. **Prawda kliniczna ważniejsza niż chwytliwość.** Typowa cecha nie staje się warunkiem bezwyjątkowym („zwykle bezobjawowa”, nie „przebiega niemo”). Strzałka `→` tylko dla zależności przyczynowej. Zasada z onkologii nie wędruje na zmiany nienowotworowe, bo dobrze brzmi.
5. **Trudne słowa, proste zdania.** Terminologia w rejestrze CEM (uczymy języka egzaminu), składnia krótka, zero rozbiegówek. Sedno w pierwszym zdaniu.
6. **Zero nowych faktów bez dowodu.** Każde twierdzenie ma pokrycie w źródle pytania (`dowód:` w PROJEKT) albo w treści pytania i opcji. Konwerter nie dopisuje wiedzy w ogóle.
7. **Zwracamy się do treści, nie do człowieka.** Komentarz opisuje opcję („Pasuje wiekiem, ale…”), nie użytkownika („Wybrałeś, bo…”). Dzięki temu nie ma form rodzajowych i nie ma oceniania.
8. **Uczciwość wobec harmonogramu.** Żaden tekst nie obiecuje powtórki, której FSRS nie robi (zasada z KROKU 11.1).

---

## 2. Typy pytań

| `questionType` | Kiedy | Jednostka feedbacku |
|---|---|---|
| `single_best_answer` (SBA) | jedna poprawna opcja, opcje to treści | opcja |
| `statement_set` | „Oceń poprawność stwierdzeń…”, opcje to zestawy numerów („1, 2 i 5”, „tylko 4”, „wszystkie wymienione”) | stwierdzenie |

Pytania z opcjami zestawieniowymi zapisanymi jako SBA (17 pytań na prod z komentarzami „Usuń/dodaj”) są **niezgodne z 3.0** i idą do konwersji (`03-UNIFIKACJA`, sekcja C).

Poza zakresem 3.0: pytania kolejności, hotspot, 6-opcjowe `micro-exam` (kontrakt v2 obsługuje `a`–`f`, 3.0 też, bez zmian), `stoma-angielski` (D12).

---

## 3. Bloki — rola, pytanie kontrolne, limity

Limity: **twardy** = walidator w bazie i w Zod odrzuca. **Redakcyjny** = `ufo3_audit.py` daje WARN, recenzent decyduje.

### 3.1 `takeaway` — etykieta UI „Zasada”

- **Rola:** jedna rzecz do zapamiętania. Fiszka.
- **Pytanie kontrolne:** czy da się z tego zrobić kartę „przód/tył” i czy zrozumie ją ktoś, kto nie widział pytania?
- **Obowiązkowe** w obu typach.
- Limity: twardy 200 znaków, redakcyjny **≤ 140 znaków**, jedno zdanie albo wzór `A → B`. Bez boldów, bez list, bez „Pamiętaj, że…”.
- Najlepsze formy: wzorzec rozpoznania („Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → gruczołowa.”), próg liczbowy („Śluzówka zatoki widoczna, > 2 mm → najwcześniejszy objaw zapalenia.”), kontrast w jednym zdaniu.
- Zakazane: wyliczanka 4+ elementów połączonych `+` (to nie fiszka, to lista), zdanie, które jest tylko powtórzeniem klucza.

### 3.2 `distractors[id]` — box „Twój wybór” (po błędzie) i lista „Pozostałe odpowiedzi”

- **Rola:** dlaczego ta opcja kusi i w którym miejscu rozumowanie się łamie.
- **Pytanie kontrolne:** czy ktoś, kto kliknął tę opcję, dowie się, co dokładnie pomylił?
- **Obowiązkowe dla każdej opcji poza kluczem** (SBA). W `statement_set` pole nie istnieje.
- Limity: twardy 350 znaków, redakcyjny **≤ 22 słowa**, jedno zdanie (wyjątkowo dwa krótkie).
- Wzór dla winiet „najbardziej prawdopodobne”: **co pasuje + co przeważa za kluczem** („Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy i u młodszych.”). Nie „wykluczone”, bo w diagnostyce różnicowej rzadko coś jest wykluczone.
- Komentarz **zachowuje kwalifikatory opcji** („zawsze”, „główne”, „bez”, „dopiero”, „natychmiast”, „niezmieniona chorobowo”) i obala zdanie z tym kwalifikatorem, nie jego uproszczenie.
- Uzasadnia **dokładnie ten element**, przez który opcja jest fałszywa.
- Zakazane: „Odwraca obie definicje.” bez wskazania, które (za mało treści), tryb rozkazujący, druga osoba, forma rodzajowa, litery opcji.

### 3.3 `correctReason` — etykieta UI „Wyjaśnienie”

- **Rola:** mechanizm, czyli dlaczego Zasada jest prawdziwa.
- **Pytanie kontrolne:** czy jest tu „bo”, a nie tylko „jest”? Czy pierwsze zdanie wiąże dane z trzonu z decyzją i odcina `pivot`?
- **Obowiązkowe** w SBA. W `statement_set` opcjonalne (jedno zdanie spinające, ≤ 300 znaków), zwykle pomijane.
- Limity: twardy 900 znaków, redakcyjny **≤ 70 słów**, 2–3 akapity po 1–2 zdania.
- Budowa:
  1. **Akapit 1 = granica decyzji.** Dane z trzonu → kryterium z `pivot.criterion` → decyzja. Tu stoi to, co odcina najsilniejszy dystraktor.
  2. **Akapit 2 = mechanizm** w łańcuchu przyczynowym ze strzałkami tam, gdzie jest przyczyna.
  3. **Akapit 3 (opcjonalny) = granica stosowania**: kiedy to przestaje działać, wyjątek, kolejność w czasie.
- Bold: **1–3** na całość, wyłącznie nazwa jednostki, kryterium, wartość progowa. Nigdy całe zdania.
- Zakazane: ostatnie zdanie, które powtarza Zasadę innymi słowami (test w audycie: podobieństwo > 0,6 → WARN).

### 3.4 `trap` — etykieta UI „Co łatwo pomylić”

- **Rola:** heurystyka przenośna. Ma pomóc w pytaniu, którego użytkownik jeszcze nie widział.
- **Pytanie kontrolne:** czy to zdanie przyda się przy innym pytaniu z tego tematu? Czy celuje w `pivot`, a nie w dystraktory, których nikt nie klika?
- Opcjonalne. Pomijane, gdy jedyne, co da się napisać, to Zasada od drugiej strony.
- Limity: twardy 350 znaków, redakcyjny **≤ 220 znaków**, 1–2 zdania.
- Wzory: „Objawy agresji mają obie agresywne torbiele — różnicuje lokalizacja i wiek.”; „Kuszą objawy spektakularne; najwcześniejszy objaw radiologiczny jest najskromniejszy.”
- **Zakaz:** podobieństwo do Zasady > 0,5 (FAIL). To była najczęstsza wada 2.x.

### 3.5 `contrast` — etykieta UI „Kontrast”

- **Rola:** zestawienie mylonej pary lub trójki w wymiarach, których mechanizm nie pokrywa.
- **Pytanie kontrolne:** czy tabela mówi coś, czego nie ma w Wyjaśnieniu?
- Opcjonalne. Wiersz 1 = nagłówek (`Cecha | X | Y`), max 4 wiersze danych, max 3 kolumny, komórka ≤ 80 znaków (twarde), redakcyjnie ≤ 40.
- Wymóg 3.0: **co najmniej jeden wiersz z cechą nieobecną w `correctReason`** (audyt: WARN „kontrast bez nowego wymiaru”).

### 3.6 `pivot` — niewidoczne w UI (nowe w 3.0)

```json
"pivot": { "option": "d", "criterion": "lokalizacja w przednim odcinku i przekraczanie linii pośrodkowej; wiek" }
```

- **Rola:** jawna deklaracja, przeciw czemu pisany jest mechanizm. Steruje audytem (czy akapit 1 zawiera kryterium, czy Pułapka celuje w `pivot`) i analityką (jeśli po 200 odpowiedziach najczęściej klikany dystraktor ≠ `pivot.option`, pytanie trafia do kolejki przepisania).
- SBA: `option` = id opcji ≠ klucz. `statement_set`: `statement` = id stwierdzenia, które najczęściej się myli (zwykle fałszywe brzmiące prawdziwie).
- `criterion` ≤ 120 znaków, język kliniczny, bez pełnych zdań.
- UI w 3.0 używa `pivot` w jednym miejscu: lista „Pozostałe odpowiedzi” zaczyna się od `pivot.option`, potem reszta w kolejności ekranowej.

### 3.7 `statements` i `optionStatements` — tylko `statement_set`

```json
"statements": [
  { "id": "s1", "number": 1, "label": "najczęściej po drugim przedtrzonowcu",
    "text": "Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.",
    "isTrue": false,
    "rationale": "Najczęstszym sprawcą jest górny pierwszy trzonowiec — jego korzenie najczęściej sięgają dna zatoki.",
    "correction": "Najczęściej po usunięciu górnego pierwszego trzonowca." }
],
"optionStatements": { "a": ["s2","s4","s5"], "b": ["s1","s2","s4"] }
```

- `text` = stwierdzenie dokładnie jak w trzonie (≤ 200).
- `label` (nowe, obowiązkowe w 3.0) = uchwyt ≤ 60 znaków, ten sam, którego UI używa w chipach różnicy i w liście werdyktów. Rzeczownikowo, bez czasownika w trybie rozkazującym.
- `rationale` ≤ 250 redakcyjnie (350 twardo): dlaczego prawda albo dlaczego fałsz, dokładnie w elemencie, który przesądza.
- `correction` **obowiązkowe dla fałszywych** (≤ 160): jak brzmi prawda. Dla prawdziwych zakazane.
- `optionStatements` generuje skrypt z tekstu opcji (`ufo3_build.py`), nigdy człowiek. Walidator sprawdza: zestaw klucza = dokładnie stwierdzenia prawdziwe; każdy inny zestaw ≠ zestaw klucza; każda opcja ma zestaw.
- Pole `distractors` w tym typie **nie istnieje**. „Twój wybór” renderuje UI z różnicy zestawów (sekcja 5.3).

---

## 4. Kontrakt danych v3

```ts
type Pivot =
  | { option: string; criterion: string }          // SBA
  | { statement: string; criterion: string };      // statement_set

type UfoV3Sba = {
  version: 3;
  questionType: "single_best_answer";
  takeaway: string;                        // 1–200 (WARN > 140)
  correctReason: string;                   // 1–900 (WARN > 70 słów)
  distractors: Record<string, string>;     // klucze = wszystkie options[].id ≠ correct_option_id; 1–350 (WARN > 22 słowa)
  pivot: { option: string; criterion: string };   // option ∈ keys(distractors); criterion 1–120
  trap?: string;                           // 1–350 (WARN > 220)
  contrast?: string[][];                   // 2–5 wierszy × 2–3 kolumny, komórka 1–80
};

type UfoV3StatementSet = {
  version: 3;
  questionType: "statement_set";
  takeaway: string;
  correctReason?: string;                  // ≤ 300
  statements: {
    id: string; number: number; label: string;      // label 1–60
    text: string; isTrue: boolean;
    rationale: string; correction?: string;         // correction ⇔ !isTrue
  }[];                                     // 2–8, number ciągłe od 1
  optionStatements: Record<string, string[]>;       // każda opcja; klucz == prawdziwe
  pivot: { statement: string; criterion: string };
  trap?: string;
  contrast?: string[][];
};
```

Reguły treści na **każdym** stringu (twarde, wspólne dla Zod, SQL i Pythona — jedna lista w `ufo3_contract.py`, port 1:1 do `explanation_blocks_valid`):

| Kod | Reguła | Wzorzec (skrót) |
|---|---|---|
| T1 | zero liter opcji | `(odpowied[źz]\|opcj[aięe]\|wariant)\s*[A-F]\b`, `\b[A-E]\)\s`, `^[A-E]\.` |
| T2 | zero nagłówków | `(^\|\n)#{1,6}\s` |
| T3 | zero emoji | U+2600–27BF, U+1F300–1FAFF |
| T4 | zero meta-odwołań | `zgodnie z materiałem`, `w (tym\|tym samym) podziale`, `według (skryptu\|źródła\|podręcznika\|autorów)`, `materiał (podaje\|wymienia)`, `w prezentacji`, `jak podano` |
| T5 | zero form rodzajowych 2. os. | `\b\w+(łeś\|łaś\|łbyś\|łabyś)\b`, `\bbyłeś\b`, `\bpewn(y\|a) jesteś\b` |
| T6 | zero trybu rozkazującego w komentarzach | na początku `distractors[*]`: `^(Usuń\|Dodaj\|Zaznacz\|Wybierz\|Pamiętaj)\b` |
| T7 | zero „wszystkie/żadna z powyższych” w treści | `(wszystkie\|żadna\|żaden) z powyższych` |

Zgodność wsteczna: v2 (SBA bez `pivot`, `distractors` częściowe, `statement_set` bez `label`) dalej przechodzi walidator i renderuje się jak dziś. Fabryka, konwerter i admin zapisują wyłącznie v3. Licznik postępu: `ufo_coverage` dostaje kolumnę `v3`.

---

## 5. Render i widoczność w UI

### 5.1 Stałe sloty (kolejność nigdy się nie zmienia, elementy tylko znikają)

1. Werdykt (Poprawnie / Niepoprawnie) + ikona; pod spodem jedna linia statusu pewności, jeśli dotyczy (5.4).
2. Linia „Poprawna odpowiedź” — **tylko gdy trzon i opcje są zwinięte**. Gdy opcje są widoczne, klucz jest już zaznaczony na zielono.
3. **Zasada** — nagłówek karty, serif (DM Serif Display), jedyny złoty element panelu.
4. **Twój wybór** — tylko po błędzie. SBA: pigułka z literą ekranową + tekst opcji + `distractors[selected]`. `statement_set`: chipy różnicy zestawu (5.3).
5. **Wyjaśnienie** — `correctReason` (SBA) albo lista werdyktów stwierdzeń (`statement_set`).
6. **Co łatwo pomylić** — `trap`, złota kreska 2 px z lewej.
7. **Kontrast** — tabela; na < 640 px karty zamiast tabeli (każda kolumna jednostki jako karta z wierszami cech).
8. **Pozostałe odpowiedzi** — zwinięte, zawsze ostatnie. Kolejność: `pivot.option` pierwszy, dalej kolejność ekranowa.

Reguła: **wszystko, co rozwinięte, stoi nad tym, co zwinięte.** Żaden widoczny blok nie stoi pod zwiniętą sekcją.

### 5.2 Macierz widoczności (wynik × pewność)

| Sytuacja | Widoczne od razu | Zwinięte pod „Pokaż wyjaśnienie” |
|---|---|---|
| Błąd (każda pewność) | 1, 3, 4, 5, 6, 7 | 8 |
| Błąd + „Na pewno” | jak wyżej + linia „Błąd przy wysokiej pewności” | 8 |
| Poprawnie + „Na pewno” | 1, 3 | 5, 6, 7, 8 |
| Poprawnie + „Trochę wiem” / „Nie wiem” | 1 + linia „Trafione bez pewności”, 3, 5, 6 | 7, 8 |
| Przegląd (bez pewności) | 1, 3, 5 | 6, 7, 8 |

Cel: przy błędzie na 390 × 844 widać bez scrollowania werdykt, Zasadę i Twój wybór. Przy pewnej poprawnej odpowiedzi panel ma ≤ 30 słów.

### 5.3 `statement_set` w UI — szablony

Box „Twój wybór” = rząd chipów 1…n dla zestawu użytkownika i jedna linia diagnozy.

| Stan stwierdzenia | Chip | Tekst przy błędzie |
|---|---|---|
| prawdziwe, w zestawie | zielone wypełnienie, ✓ | — |
| fałszywe, w zestawie | czerwone, przekreślone, ✕ | **Uznane za prawdziwe:** {n}) {label} — to fałsz. |
| prawdziwe, poza zestawem | zielony przerywany kontur | **Pominięte:** {n}) {label} — to prawda. |
| fałszywe, poza zestawem | szare | — |

Kolejność linii: najpierw „Uznane za prawdziwe” (błąd przekonania), potem „Pominięte” (luka). Ten sam wzór w liście „Pozostałe odpowiedzi”, tylko w wersji skróconej: `Zawiera fałsz: 4) {label}. Pomija: 3) {label}.`

Szablony tekstowe (jedno źródło: `features/shared/lib/ufoCopy.ts` i `ufo3_templates.py`, identyczne):

```
SET_INCLUDED_FALSE  = "Uznane za prawdziwe: {items} — to fałsz."
SET_MISSING_TRUE    = "Pominięte: {items} — to prawda."
OPT_CONTAINS_FALSE  = "Zawiera fałsz: {items}."
OPT_MISSES_TRUE     = "Pomija: {items}."
ITEM                = "{n}) {label}"
JOIN                = ", " oraz " i " przed ostatnim
```

### 5.4 Linie statusu pewności (pod werdyktem)

| Warunek | Tekst | Warunek prawdziwości |
|---|---|---|
| błąd + `na_pewno` | Błąd przy wysokiej pewności — to pytanie wróci wkrótce. | błąd daje Again (sprawdzone w KROKU 11.1) |
| poprawnie + `nie_wiedzialem` | Trafione bez pewności — liczymy to jak błąd, pytanie wróci wkrótce. | tylko jeśli `confidenceToRating` daje Again; w przeciwnym razie sama pierwsza część zdania |
| poprawnie + `troche` | Trafione, ale z wahaniem — pytanie wróci szybciej niż zwykle. | tylko jeśli rating = Hard |

### 5.5 Render tekstowy w bazie (katalog, Word, schowek, podsumowanie bez UI bloków)

```
**Zasada:** {takeaway}

{correctReason | lista werdyktów stwierdzeń}

> **Co łatwo pomylić:** {trap}

{contrast jako tabela GFM}

**Pozostałe odpowiedzi**

- *{tekst opcji pivot}* — {distractors[pivot]}
- *{tekst opcji}* — {distractors[id]}
```

Zasada **na górze**, nie na dole (3.0 zmienia decyzję z 1.0: efekt świeżości przegrywa z tym, że większość czyta pierwsze dwie linie). Werdykt stwierdzenia: `**{n}) {label} — prawda.** {rationale}` albo `**{n}) {label} — fałsz.** {rationale} {correction}`.

---

## 6. Język i forma

- **Bold**: 1–3 w `correctReason`, 0 w Zasadzie, 0–1 w dystraktorach, w Pułapce 0–1. Etykiety stwierdzeń w renderze nie liczą się do budżetu.
- **Kursywa**: łacina, nazwy gatunkowe. W renderze tekstowym tekst opcji w liście.
- **Strzałka `→`**: tylko przyczyna → skutek albo krok → krok w procedurze. Max 3 w akapicie. Współwystępowanie opisujemy słowami.
- **Liczby**: z jednostką i spacją niełamliwą (`2 mm`, `12 tygodni`), zakresy półpauzą bez spacji (`1–2 mm`). Liczby z trzonu zostają, bez strzałki sugerującej uniwersalny efekt.
- **Neutralność**: formy bezosobowe („liczy się”, „warto”), rzeczowniki („wybór”, „zestaw”), opis opcji zamiast opisu osoby.
- **Zakazane frazy**: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”, „to bardzo ważne zagadnienie”, „w praktyce klinicznej często” bez treści.
- **Polskie znaki typograficzne**: cudzysłowy „ ”, półpauza –, myślnik — dopuszczalny w prozie, w JSON zawsze typograficzne cudzysłowy (prosty `"` psuje JSONB).

---

## 7. Wzorce (przepisane pytania z prod)

### 7.1 SBA, winieta — chs-10-014 (torbiel gruczołowa)

Problem w 2.x: mechanizm otwierał objaw Vincenta (wspólny dla klucza i `pivot`), wiek 58 lat z trzonu niewykorzystany, Pułapka celowała w dystraktory nieagresywne, Zasada przedstawiała objaw Vincenta jak cechę gruczołowej.

```json
{
  "version": 3,
  "questionType": "single_best_answer",
  "takeaway": "Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → torbiel gruczołowa.",
  "correctReason": "Rozstrzygają dwie cechy z trzonu: **przedni odcinek żuchwy z przekroczeniem linii pośrodkowej** i **58 lat**. Torbiel rogowaciejąca rośnie typowo w tylnym odcinku i u młodszych, gruczołowa — z przodu i w średnim wieku.\n\nPozostałe cechy wskazują na proces agresywny: rozdęcie kości → przerwanie blaszki zbitej → ucisk nerwu → drętwienie wargi (**objaw Vincenta**). Tak zachowują się obie torbiele z tej pary, więc same niczego nie różnicują.\n\nŻywe miazgi przemieszczonych zębów odsuwają torbiele zapalne.",
  "distractors": {
    "d": "Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy (kąt, gałąź) i u młodszych pacjentów.",
    "b": "Wymaga wcześniej usuniętego zęba o martwej miazdze; jest jednokomorowa i nie przekracza linii pośrodkowej.",
    "c": "Zwykle jednokomorowa z uwapnieniami; nie tłumaczy agresywnego wzrostu ani drętwienia wargi.",
    "e": "Wymaga częściowo zatrzymanego zęba z nawracającym zapaleniem, a tu zęby są żywe i bez stanu zapalnego."
  },
  "pivot": { "option": "d", "criterion": "przedni odcinek i przekroczenie linii pośrodkowej; wiek 58 lat" },
  "trap": "Objawy agresji (rozdęcie, perforacja blaszki, drętwienie wargi) mają obie agresywne torbiele — różnicuje lokalizacja i wiek, nie objawy."
}
```

Przed wsadem: `verify_source.py` dla rozkładu wieku obu torbieli — jeśli źródło go nie podaje, wiek wypada z mechanizmu i z `pivot.criterion`, zostaje sama lokalizacja.

### 7.2 SBA, pamięciowe — chs-11-011 (objaw radiologiczny zapalenia zatoki)

Problem w 2.x: Zasada, ostatni akapit mechanizmu i Pułapka mówiły to samo; komentarz do opcji o ścianie przyśrodkowej był błędny merytorycznie (zespół cichej zatoki to zapadanie się ścian do środka zatoki, a przemieszczenie ku jamie nosowej oznacza proces rozprężający).

```json
{
  "version": 3,
  "questionType": "single_best_answer",
  "takeaway": "Widoczna, pogrubiała powyżej 2 mm błona śluzowa zatoki → najwcześniejszy i najczęstszy objaw zapalenia w obrazowaniu.",
  "correctReason": "Prawidłowa wyściółka zatoki ma poniżej **2 mm** i w badaniu obrazowym jej nie widać. Zapalenie → obrzęk i przerost błony Schneidera → pojawia się pasmo wzdłuż ścian.\n\nPoziom płynu wymaga nagromadzenia wysięku, a zmiany kostne — długiego albo powikłanego procesu, dlatego oba pojawiają się później i rzadziej.",
  "distractors": {
    "b": "Zanik blaszki dna zatoki to cecha procesu niszczącego (guz, zapalenie powikłane); w niepowikłanym zapaleniu kość jest zachowana.",
    "a": "Poziom płynu występuje w ostrym zapaleniu, ale wymaga wysięku, więc pojawia się później i rzadziej niż pogrubienie śluzówki.",
    "c": "Zwężenie światła o połowę to skutek znacznego przerostu albo zmiany wypełniającej, nie typowy obraz wczesnego zapalenia.",
    "e": "Uwypuklenie ściany przyśrodkowej ku jamie nosowej oznacza proces rozprężający (śluzowiak, guz), nie niepowikłane zapalenie."
  },
  "pivot": { "option": "b", "criterion": "zmiany kostne tylko w procesie powikłanym lub niszczącym" },
  "trap": "W radiologii zatok najczęstszy objaw bywa najmniej efektowny; zmiany kostne i przemieszczenia ścian sugerują coś więcej niż zapalenie."
}
```

`pivot` = b, bo to wybór użytkownika z tej sesji i najbardziej „spektakularny” dystraktor. Po 200 odpowiedziach `distractor_stats_90d` może to zmienić.

### 7.3 `statement_set` — chs-11-027 (połączenie ustno-zatokowe)

Problem w 2.x: komentarze „Usuń/dodaj”, Zasada sugerowała, że dodatnia próba Valsalvy nie służy rozpoznaniu.

```json
{
  "version": 3,
  "questionType": "statement_set",
  "takeaway": "Połączenie ustno-zatokowe najczęściej po pierwszym górnym trzonowcu; ujemna próba Valsalvy go nie wyklucza.",
  "statements": [
    { "id": "s1", "number": 1, "label": "najczęściej po drugim przedtrzonowcu", "text": "Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.", "isTrue": false, "rationale": "Najczęstszym sprawcą jest górny pierwszy trzonowiec, którego korzenie najczęściej sięgają dna zatoki.", "correction": "Najczęściej po usunięciu górnego pierwszego trzonowca." },
    { "id": "s2", "number": 2, "label": "krwawienie z nosa, przechodzenie płynów i powietrza", "text": "Do objawów należą krwawienie z nosa oraz przechodzenie płynów i powietrza między jamą ustną a zatoką szczękową.", "isTrue": true, "rationale": "Otwarte dno zatoki → swobodny przepływ krwi, płynów i powietrza między jamą ustną a zatoką." },
    { "id": "s3", "number": 3, "label": "sonda kulkowa napotyka opór kostny", "text": "Delikatne badanie dna zębodołu sondą kulkową ujawnia wyraźny opór kostny.", "isTrue": false, "rationale": "Opór kostny oznacza zachowane dno zębodołu; połączenie potwierdza właśnie jego brak.", "correction": "Sonda nie napotyka oporu kostnego." },
    { "id": "s4", "number": 4, "label": "przyczyny: anatomiczne, jatrogenne, patologiczne, urazowe", "text": "Przyczyny dzieli się na anatomiczne, jatrogenne, związane ze stanami patologicznymi oraz urazowe.", "isTrue": true, "rationale": "To pełny podział przyczyn połączenia ustno-zatokowego." },
    { "id": "s5", "number": 5, "label": "Valsalva ujemna przy zmianach w świetle zatoki", "text": "Próba Valsalvy bywa ujemna, gdy w świetle zatoki szczękowej znajdują się torbiele, polipy albo guzy.", "isTrue": true, "rationale": "Zmiana wypełniająca światło zatoki blokuje przepływ powietrza, więc wynik ujemny nie wyklucza połączenia." }
  ],
  "optionStatements": { "a": ["s2","s4","s5"], "b": ["s1","s2","s4"], "c": ["s2","s3","s5"], "d": ["s2","s4"], "e": ["s1"] },
  "pivot": { "statement": "s5", "criterion": "ujemna próba nie wyklucza połączenia" },
  "trap": "Ujemny wynik testu czynnościowego wyklucza tylko wtedy, gdy nic nie blokuje przepływu; zmiana w świetle zatoki daje fałszywie ujemny wynik."
}
```

### 7.4 `statement_set` z poprawką trzonu — chs-11-018 (przewlekłe zapalenie zatok)

Stwierdzenie 3 („alergia predysponuje do postaci ostrej” = fałsz) jest sporne: alergiczny nieżyt nosa bywa wymieniany także przy ostrym zapaleniu, a jedyne uzasadnienie w 2.x to meta-odwołanie „w tym podziale”. **Bloki tego nie naprawią** — trzeba zmienić trzon (osobny UPDATE treści, nie wsad bloków). Propozycja do weryfikacji źródłowej:

> 3) Podstawowym leczeniem tej postaci jest od początku zabieg endoskopowy zatok.

(fałsz: leczenie zaczyna się od steroidu donosowego i płukania, zabieg przy nieskuteczności leczenia zachowawczego). Klucz `1, 4 i 5` bez zmian.

### 7.5 SBA bez sensownej Pułapki — chs-10-004 (wyłuszczenie vs wyłyżeczkowanie)

Kontrast w 2.x powtarzał mechanizm wiersz po wierszu → w 3.0 wypada albo dostaje nowy wymiar (np. „kiedy wybieramy”: torebka gruba i spoista vs cienka, krucha, pękająca). Osobny problem treści: opcja z odwróconymi definicjami jest lustrem klucza, co zdradza parę kandydatów. To poprawka opcji w fabryce (sekcja 8 w `04-fabryka`, reguła „zakaz par lustrzanych”), nie w blokach.

### 7.6 Antyprzykład (wszystkie błędy 2.x naraz)

```json
{
  "takeaway": "Przedni odcinek + linia pośrodkowa + wielokomorowa + objaw Vincenta = gruczołowa.",   // wyliczanka, cecha wspólna jako cecha klucza
  "correctReason": "Agresywny wzrost → objaw Vincenta ... Zęby przemieszczone, ale miazga żywa.",     // otwiera cechą wspólną z pivot
  "distractors": { "a": "Usuń 4) ...; dodaj 3) ...", "b": "Odwraca obie definicje." },             // tryb rozkazujący; komentarz bez treści
  "trap": "Śluzówka ponad 2 mm to najczęstszy objaw.",                                               // = Zasada
  "contrast": [["Cecha","X","Y"],["Torebka","w całości","we fragmentach"]]                            // = mechanizm
}
```

---

## 8. Migracja całej bazy

Kolejka (D9 bez zmian): żywe > 100 odp./90 dni → 3853 → 401 → 9849 martwe. Pierwsze w kolejce: anatomia 1554, histologia 1128, biofizyka 852, patologia 453.

| Strumień | Wejście | Kto | Wyjście | Bramka |
|---|---|---|---|---|
| A. Przepisanie 67 draftów 2.x | bloki v2 z prod | pisarz 3.0 | v3 | audyt + ślepa recenzja 100% |
| B. Konwersja 17 SBA-zestawieniowych | bloki v2 z „Usuń/dodaj” | `ufo3_build.py --from-v2-set` (mechanicznie) + pisarz uzupełnia `label`, `correction`, `pivot` | v3 `statement_set` | audyt 100% |
| C. Chirurgia 2349 (Standard 1.0) | proza z emoji | parser (`parse-standard-v1.ts`) → v2 → pisarz uzupełnia braki do v3 | v3 | audyt + ślepa recenzja 10% |
| D. Proza poza standardem (~13,4k own + ~4,6k uczelnia) | `explanation` | konwerter 3.0 („zero nowych faktów”) | v3 albo v3-częściowe + `DO-UZUPEŁNIENIA` | audyt + recenzja 10% |
| E. Uzupełnienia | lista `DO-UZUPEŁNIENIA` | pisarz 3.0 ze źródłem | v3 pełne | audyt + `verify_source` + recenzja 100% |

v3-częściowe (tylko strumień D): dozwolone tymczasowo `distractors` niepełne i brak `pivot` → zapis jako `version: 2` z flagą w raporcie. Do v3 dopiero po E. Nie oszukujemy wersji.

Wsad: zawsze `apply-blocks.mjs` na branchu `ufo-staging`, partie po 50, raport, potem prod. Rollback: `rollback-blocks.mjs` (legacy zachowane).

---

## 9. Kontrola jakości

### 9.1 Bramki automatyczne `ufo3_audit.py`

FAIL (blokuje wsad):

| Kod | Sprawdzenie |
|---|---|
| C01 | `version == 3`, `questionType` poprawny |
| C02 | pola obowiązkowe (SBA: takeaway, correctReason, distractors dla wszystkich nie-kluczy, pivot; SS: takeaway, statements z label, optionStatements, pivot; correction ⇔ fałsz) |
| C03 | limity twarde znaków i kształt contrast |
| C04 | reguły T1–T7 na każdym stringu |
| C05 | `pivot` wskazuje istniejący dystraktor / stwierdzenie |
| C06 | `optionStatements` zgodne z tekstem opcji i kluczem, zestawy unikalne |
| C07 | podobieństwo Zasada ↔ Pułapka > 0,5 |
| C08 | bold w Zasadzie albo lista w Zasadzie |

WARN (decyduje recenzent):

| Kod | Sprawdzenie |
|---|---|
| E01 | Zasada > 140 znaków albo 4+ elementy połączone `+` |
| E02 | `correctReason` > 70 słów albo > 3 akapity |
| E03 | dystraktor > 22 słowa |
| E04 | ostatni akapit `correctReason` ↔ Zasada podobieństwo > 0,6 |
| E05 | słowa z `pivot.criterion` nieobecne w akapicie 1 |
| E06 | Pułapka bez słowa treściowego z opcji `pivot` (ani z kryterium) |
| E07 | kontrast bez wiersza spoza `correctReason` |
| E08 | bold w `correctReason` = 0 albo > 3 |
| E09 | > 3 strzałki w akapicie |
| E10 | kwalifikator opcji („zawsze”, „główne”, „bez”…) nieobecny w jej komentarzu |
| E11 | akapit 1 nie dzieli żadnego słowa treściowego z trzonem |

### 9.2 Ślepa recenzja (osobne okno, bez dostępu do intencji autora)

Recenzent dostaje pytanie bez klucza, rozwiązuje, potem dostaje bloki i odpowiada na 8 pytań:
1. Czy klucz jest jedyną obronną odpowiedzią?
2. Który dystraktor był dla Ciebie najsilniejszy? Czy to `pivot`?
3. Czy akapit 1 Wyjaśnienia odcina ten dystraktor?
4. Czy którykolwiek blok można usunąć bez straty?
5. Czy Zasada działa jako fiszka bez pytania?
6. Czy Pułapka pomoże w innym pytaniu z tematu?
7. Czy któreś zdanie jest prawdą tylko „w tym źródle”?
8. Czy jakaś cecha typowa udaje bezwyjątkową?

### 9.3 Recenzja kliniczna (próbka, człowiek)

Fakty liczbowe (głębokości, progi, odsetki), kierunki zależności, nazwy jednostek w brzmieniu CEM, aktualność wytycznych (steroidy, antybiotyki). Każde „nie jestem pewny” → `verify_source.py` albo wypada.

---

## 10. Słowniczek etykiet UI (jedno źródło: `messages/pl.json`)

| Klucz | Tekst |
|---|---|
| `feedbackPrinciple` | Zasada |
| `feedbackYourChoice` | Twój wybór |
| `feedbackExplanation` | Wyjaśnienie |
| `feedbackConfusion` | Co łatwo pomylić |
| `feedbackContrast` | Kontrast |
| `feedbackRemaining` | Pozostałe odpowiedzi |
| `feedbackShowMore` | Pokaż wyjaśnienie |
| `feedbackSetIncludedFalse` | Uznane za prawdziwe: {items} — to fałsz. |
| `feedbackSetMissingTrue` | Pominięte: {items} — to prawda. |
| `feedbackOptionContainsFalse` | Zawiera fałsz: {items}. |
| `feedbackOptionMissesTrue` | Pomija: {items}. |
| `feedbackHypercorrection` | Błąd przy wysokiej pewności — to pytanie wróci wkrótce. |
| `feedbackLuckyGuess` | Trafione bez pewności — liczymy to jak błąd, pytanie wróci wkrótce. |
| `feedbackHesitant` | Trafione, ale z wahaniem — pytanie wróci szybciej niż zwykle. |

---

## Changelog

- **3.0 (2026-10-06)** — jedna rola na blok, `pivot`, `label`, obowiązkowe `distractors` i `correction`, `statement_set` dla zestawieniowych, szablony „zawiera/pomija”, Zasada na górze renderu, neutralność rodzajowa, zakaz meta-odwołań, macierz widoczności, kontrast z nowym wymiarem.

```

_[Claude used Bash]_

_[Claude used Bash]_

Teraz skrypty fabryki — kontrakt, szablony, builder i audyt, potem testy na prawdziwych danych z prod.

**Claude created `ufo3_contract.py`**

```python
"""Kontrakt UFO 3.0 — jedno źródło prawdy dla fabryki (port 1:1 do Zod i SQL).

Użycie jako moduł:  from ufo3_contract import validate_blocks
Użycie z CLI:       python3 ufo3_contract.py plik.full.jsonl

Wejście CLI: JSONL, jedna linia = {"id", "text", "options", "correct_option_id", "blocks"}.
Zwraca kod 1, jeśli którakolwiek pozycja ma błąd kontraktu (FAIL C01–C06, C08).
"""
from __future__ import annotations

import json
import re
import sys

LIMITS = {
    "takeaway": 200,
    "correctReason": 900,
    "correctReasonStatementSet": 300,
    "distractor": 350,
    "trap": 350,
    "contrastCell": 80,
    "contrastRowsMin": 2,
    "contrastRows": 5,
    "contrastColsMin": 2,
    "contrastCols": 3,
    "pivotCriterion": 120,
    "statementId": 40,
    "statementLabel": 60,
    "statementText": 200,
    "statementRationale": 350,
    "statementCorrection": 200,
    "statementsMin": 2,
    "statementsMax": 8,
}

SBA_KEYS = {"version", "questionType", "takeaway", "correctReason", "distractors",
            "pivot", "trap", "contrast"}
SS_KEYS = {"version", "questionType", "takeaway", "correctReason", "statements",
           "optionStatements", "pivot", "trap", "contrast"}
STATEMENT_KEYS = {"id", "number", "label", "text", "isTrue", "rationale", "correction"}

# Reguły treści T1–T7 (sekcja 4 standardu). Kolejność = kody.
TEXT_RULES: list[tuple[str, re.Pattern[str], str]] = [
    ("T1", re.compile(r"(odpowied[źz]|opcj[aięe]|wariant)\s*[A-F]\b", re.I), "litera opcji"),
    ("T2", re.compile(r"(^|\n)#{1,6}\s"), "nagłówek markdown"),
    ("T4", re.compile(
        r"zgodnie z materiałem|w (tym|tym samym) podziale|według (skryptu|źródła|podręcznika|autorów)"
        r"|materiał (podaje|wymienia)|w prezentacji|jak podano", re.I), "meta-odwołanie do źródła"),
    ("T5", re.compile(r"\b\w+(łeś|łaś|łbyś|łabyś)\b|\bpewn(y|a) jesteś\b", re.I), "forma rodzajowa 2. os."),
    ("T7", re.compile(r"(wszystkie|żadna|żaden|żadne) z powyższych", re.I), "odwołanie pozycyjne"),
]
IMPERATIVE_RE = re.compile(r"^\s*(Usuń|Dodaj|Zaznacz|Wybierz|Pamiętaj)\b")


def _is_emoji(ch: str) -> bool:
    cp = ord(ch)
    return 0x2600 <= cp <= 0x27BF or 0x1F300 <= cp <= 0x1FAFF


def text_issues(text: str, where: str) -> list[str]:
    out: list[str] = []
    for code, rx, label in TEXT_RULES:
        if rx.search(text):
            out.append(f"{code} {where}: {label}")
    if any(_is_emoji(ch) for ch in text):
        out.append(f"T3 {where}: emoji")
    if '"' in text:
        out.append(f"T8 {where}: prosty cudzysłów (użyj „ ”)")
    return out


def _str(value, where: str, maximum: int, errors: list[str], required=True, minimum=1) -> str | None:
    if value is None:
        if required:
            errors.append(f"C02 brak pola {where}")
        return None
    if not isinstance(value, str):
        errors.append(f"C02 {where}: oczekiwano tekstu")
        return None
    stripped = value.strip()
    if len(stripped) < minimum:
        errors.append(f"C02 {where}: puste")
        return None
    if len(value) > maximum:
        errors.append(f"C03 {where}: {len(value)} > {maximum} znaków")
    errors.extend(text_issues(value, where))
    return value


def _contrast(value, errors: list[str]) -> None:
    if value is None:
        return
    if not isinstance(value, list) or not all(isinstance(r, list) for r in value):
        errors.append("C03 contrast: oczekiwano tablicy tablic")
        return
    if not LIMITS["contrastRowsMin"] <= len(value) <= LIMITS["contrastRows"]:
        errors.append(f"C03 contrast: {len(value)} wierszy (dozwolone 2–5 z nagłówkiem)")
    widths = {len(r) for r in value}
    if len(widths) != 1:
        errors.append("C03 contrast: wiersze o różnej liczbie kolumn")
    for r_i, row in enumerate(value):
        if not LIMITS["contrastColsMin"] <= len(row) <= LIMITS["contrastCols"]:
            errors.append(f"C03 contrast[{r_i}]: {len(row)} kolumn (2–3)")
        for c_i, cell in enumerate(row):
            _str(cell, f"contrast[{r_i}][{c_i}]", LIMITS["contrastCell"], errors)


def option_ids(options) -> list[str]:
    return [str(o["id"]) for o in options]


def validate_sba(blocks: dict, options, key: str, errors: list[str]) -> None:
    unknown = set(blocks) - SBA_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReason"], errors)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    distractors = blocks.get("distractors")
    expected = [i for i in option_ids(options) if i != key]
    if not isinstance(distractors, dict):
        errors.append("C02 brak pola distractors")
        distractors = {}
    missing = [i for i in expected if i not in distractors]
    extra = [i for i in distractors if i not in expected]
    if missing:
        errors.append(f"C02 distractors: brak komentarza dla {missing}")
    if extra:
        errors.append(f"C05 distractors: klucze spoza opcji albo klucz poprawny {extra}")
    for oid, text in distractors.items():
        value = _str(text, f"distractors.{oid}", LIMITS["distractor"], errors)
        if value and IMPERATIVE_RE.search(value):
            errors.append(f"T6 distractors.{oid}: tryb rozkazujący na początku")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"option", "criterion"}:
        errors.append("C05 pivot SBA: wymagane dokładnie {option, criterion}")
    if pivot.get("option") not in expected:
        errors.append(f"C05 pivot.option={pivot.get('option')!r} nie jest dystraktorem")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


SET_TOKEN_RE = re.compile(r"\d+")


def parse_option_set(text: str, all_numbers: list[int]) -> list[int] | None:
    """'2, 4 i 5' -> [2,4,5]; 'tylko 1' -> [1]; 'wszystkie wymienione' -> all. Inaczej None."""
    t = text.strip().lower().rstrip(".")
    if t in {"wszystkie wymienione", "wszystkie", "wszystkie stwierdzenia"}:
        return list(all_numbers)
    t = re.sub(r"^(tylko|wyłącznie)\s+", "", t)
    if not re.fullmatch(r"\d+(\s*,\s*\d+)*(\s+(i|oraz)\s+\d+)?", t):
        return None
    nums = [int(n) for n in SET_TOKEN_RE.findall(t)]
    if len(set(nums)) != len(nums):
        return None
    return sorted(nums)


def validate_statement_set(blocks: dict, options, key: str, errors: list[str]) -> None:
    unknown = set(blocks) - SS_KEYS
    if unknown:
        errors.append(f"C01 nieznane pola: {sorted(unknown)}")
    if "distractors" in blocks:
        errors.append("C01 statement_set nie ma pola distractors")
    _str(blocks.get("takeaway"), "takeaway", LIMITS["takeaway"], errors)
    _str(blocks.get("correctReason"), "correctReason", LIMITS["correctReasonStatementSet"],
         errors, required=False)
    _str(blocks.get("trap"), "trap", LIMITS["trap"], errors, required=False)
    _contrast(blocks.get("contrast"), errors)
    statements = blocks.get("statements")
    if not isinstance(statements, list):
        errors.append("C02 brak pola statements")
        return
    if not LIMITS["statementsMin"] <= len(statements) <= LIMITS["statementsMax"]:
        errors.append(f"C03 statements: {len(statements)} (2–8)")
    ids: list[str] = []
    numbers: list[int] = []
    true_ids: set[str] = set()
    for i, st in enumerate(statements):
        where = f"statements[{i}]"
        if not isinstance(st, dict):
            errors.append(f"C02 {where}: oczekiwano obiektu")
            continue
        unknown_st = set(st) - STATEMENT_KEYS
        if unknown_st:
            errors.append(f"C01 {where}: nieznane pola {sorted(unknown_st)}")
        sid = st.get("id")
        if not isinstance(sid, str) or not re.fullmatch(r"[a-z0-9][a-z0-9_-]{0,39}", sid, re.I):
            errors.append(f"C02 {where}.id niepoprawne")
        else:
            ids.append(sid)
        num = st.get("number")
        if not isinstance(num, int):
            errors.append(f"C02 {where}.number wymagany")
        else:
            numbers.append(num)
        _str(st.get("label"), f"{where}.label", LIMITS["statementLabel"], errors)
        _str(st.get("text"), f"{where}.text", LIMITS["statementText"], errors)
        _str(st.get("rationale"), f"{where}.rationale", LIMITS["statementRationale"], errors)
        is_true = st.get("isTrue")
        if not isinstance(is_true, bool):
            errors.append(f"C02 {where}.isTrue wymagany")
            continue
        if is_true:
            true_ids.add(sid)
            if st.get("correction") is not None:
                errors.append(f"C02 {where}: prawdziwe stwierdzenie nie ma correction")
        else:
            _str(st.get("correction"), f"{where}.correction", LIMITS["statementCorrection"], errors)
    if len(set(ids)) != len(ids):
        errors.append("C02 statements: zduplikowane id")
    if sorted(numbers) != list(range(1, len(numbers) + 1)):
        errors.append(f"C02 statements: numery muszą być ciągłe od 1, są {sorted(numbers)}")
    by_number = {st.get("number"): st.get("id") for st in statements if isinstance(st, dict)}
    opt_sets = blocks.get("optionStatements")
    if not isinstance(opt_sets, dict):
        errors.append("C02 brak pola optionStatements")
        return
    if set(opt_sets) != set(option_ids(options)):
        errors.append("C06 optionStatements: klucze ≠ id opcji")
    seen: dict[tuple, str] = {}
    for opt in options:
        oid = str(opt["id"])
        declared = opt_sets.get(oid)
        if not isinstance(declared, list) or not declared:
            errors.append(f"C06 optionStatements.{oid}: pusty")
            continue
        unknown_ids = [s for s in declared if s not in ids]
        if unknown_ids:
            errors.append(f"C06 optionStatements.{oid}: nieznane stwierdzenia {unknown_ids}")
        parsed = parse_option_set(opt["text"], sorted(numbers))
        if parsed is None:
            errors.append(f"C06 opcja {oid} „{opt['text']}” nie jest zestawem numerów")
        else:
            expected = sorted(by_number.get(n) for n in parsed if n in by_number)
            if sorted(declared) != expected:
                errors.append(f"C06 optionStatements.{oid} ≠ tekst opcji „{opt['text']}”")
        sig = tuple(sorted(declared))
        if sig in seen:
            errors.append(f"C06 opcje {seen[sig]} i {oid} mają ten sam zestaw")
        seen[sig] = oid
    if sorted(opt_sets.get(key, [])) != sorted(true_ids):
        errors.append("C06 zestaw klucza ≠ zbiór stwierdzeń prawdziwych")
    pivot = blocks.get("pivot")
    if not isinstance(pivot, dict):
        errors.append("C02 brak pola pivot")
        return
    if set(pivot) != {"statement", "criterion"}:
        errors.append("C05 pivot statement_set: wymagane dokładnie {statement, criterion}")
    if pivot.get("statement") not in ids:
        errors.append(f"C05 pivot.statement={pivot.get('statement')!r} nie istnieje")
    _str(pivot.get("criterion"), "pivot.criterion", LIMITS["pivotCriterion"], errors)


def validate_blocks(blocks, options, key: str) -> list[str]:
    errors: list[str] = []
    if not isinstance(blocks, dict):
        return ["C01 bloki nie są obiektem"]
    if blocks.get("version") != 3:
        errors.append(f"C01 version={blocks.get('version')!r} (wymagane 3)")
    qtype = blocks.get("questionType")
    if qtype == "single_best_answer":
        validate_sba(blocks, options, key, errors)
    elif qtype == "statement_set":
        validate_statement_set(blocks, options, key, errors)
    else:
        errors.append(f"C01 questionType={qtype!r}")
        return errors
    takeaway = blocks.get("takeaway") or ""
    if "**" in takeaway or re.search(r"(^|\n)\s*[-*]\s", takeaway):
        errors.append("C08 takeaway: bold albo lista w Zasadzie")
    return errors


def iter_jsonl(path: str):
    with open(path, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.strip()
            if line:
                yield n, json.loads(line)


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print(__doc__)
        return 2
    bad = 0
    for _, row in iter_jsonl(argv[1]):
        errs = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"])
        if errs:
            bad += 1
            print(f"FAIL {row['id']}")
            for e in errs:
                print(f"  {e}")
    print(f"\n{bad} pozycji z błędami kontraktu")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

```

**Claude created `ufo3_templates.py`**

```python
"""Szablony tekstów UFO 3.0 dla zestawów stwierdzeń.

Jedno źródło z `features/shared/lib/ufoCopy.ts` — przy każdej zmianie popraw oba
pliki i odpal `python3 ufo3_templates.py --selftest` oraz test TS `ufoCopy.spec.ts`
(te same przypadki, ten sam oczekiwany tekst).
"""
from __future__ import annotations

import sys

SET_INCLUDED_FALSE = "Uznane za prawdziwe: {items} — to fałsz."
SET_MISSING_TRUE = "Pominięte: {items} — to prawda."
OPT_CONTAINS_FALSE = "Zawiera fałsz: {items}."
OPT_MISSES_TRUE = "Pomija: {items}."
ITEM = "{n}) {label}"


def join_pl(items: list[str]) -> str:
    """['a'] -> 'a'; ['a','b'] -> 'a i b'; ['a','b','c'] -> 'a, b i c'."""
    if not items:
        return ""
    if len(items) == 1:
        return items[0]
    return ", ".join(items[:-1]) + " i " + items[-1]


def set_diff(selected: list[str], truth: list[str]) -> tuple[list[str], list[str]]:
    """Zwraca (fałszywe uznane za prawdziwe, prawdziwe pominięte) w kolejności podanej."""
    sel, tru = set(selected), set(truth)
    included_false = [s for s in selected if s not in tru]
    missing_true = [s for s in truth if s not in sel]
    return included_false, missing_true


def _items(ids: list[str], statements: list[dict]) -> str:
    by_id = {s["id"]: s for s in statements}
    ordered = sorted(ids, key=lambda i: by_id[i]["number"])
    return join_pl([ITEM.format(n=by_id[i]["number"], label=by_id[i]["label"]) for i in ordered])


def your_choice_lines(selected: list[str], statements: list[dict]) -> list[str]:
    """Linie boxu „Twój wybór” — najpierw błąd przekonania, potem luka."""
    truth = [s["id"] for s in statements if s["isTrue"]]
    inc, miss = set_diff(selected, truth)
    lines = []
    if inc:
        lines.append(SET_INCLUDED_FALSE.format(items=_items(inc, statements)))
    if miss:
        lines.append(SET_MISSING_TRUE.format(items=_items(miss, statements)))
    return lines


def option_summary(selected: list[str], statements: list[dict]) -> str:
    """Skrót do listy „Pozostałe odpowiedzi” i renderu tekstowego."""
    truth = [s["id"] for s in statements if s["isTrue"]]
    inc, miss = set_diff(selected, truth)
    parts = []
    if inc:
        parts.append(OPT_CONTAINS_FALSE.format(items=_items(inc, statements)))
    if miss:
        parts.append(OPT_MISSES_TRUE.format(items=_items(miss, statements)))
    return " ".join(parts)


def _selftest() -> int:
    st = [
        {"id": "s1", "number": 1, "label": "najczęściej po drugim przedtrzonowcu", "isTrue": False},
        {"id": "s2", "number": 2, "label": "krwawienie z nosa", "isTrue": True},
        {"id": "s3", "number": 3, "label": "opór kostny", "isTrue": False},
        {"id": "s4", "number": 4, "label": "podział przyczyn", "isTrue": True},
        {"id": "s5", "number": 5, "label": "Valsalva ujemna", "isTrue": True},
    ]
    cases = [
        (["s2", "s3", "s5"], ["Uznane za prawdziwe: 3) opór kostny — to fałsz.",
                              "Pominięte: 4) podział przyczyn — to prawda."],
         "Zawiera fałsz: 3) opór kostny. Pomija: 4) podział przyczyn."),
        (["s2", "s4"], ["Pominięte: 5) Valsalva ujemna — to prawda."],
         "Pomija: 5) Valsalva ujemna."),
        (["s1"], ["Uznane za prawdziwe: 1) najczęściej po drugim przedtrzonowcu — to fałsz.",
                  "Pominięte: 2) krwawienie z nosa, 4) podział przyczyn i 5) Valsalva ujemna — to prawda."],
         "Zawiera fałsz: 1) najczęściej po drugim przedtrzonowcu. "
         "Pomija: 2) krwawienie z nosa, 4) podział przyczyn i 5) Valsalva ujemna."),
    ]
    ok = True
    for selected, lines, summary in cases:
        got_lines, got_summary = your_choice_lines(selected, st), option_summary(selected, st)
        if got_lines != lines or got_summary != summary:
            ok = False
            print("FAIL", selected, got_lines, got_summary, sep="\n  ")
    print("selftest OK" if ok else "selftest FAIL")
    return 0 if ok else 1


if __name__ == "__main__":
    if "--selftest" in sys.argv:
        sys.exit(_selftest())
    print(__doc__)

```

**Claude created `ufo3_build.py`**

```python
"""Builder UFO 3.0: batch.txt ⇄ JSONL.

Tryby:
  python3 ufo3_build.py build  batch.txt  [--out-prefix out/batch] [--source writer]
      batch.txt (format fabryki 3.0) → out/batch.full.jsonl (do audytu)
                                     + out/batch.apply.jsonl (do apply-blocks.mjs)
  python3 ufo3_build.py export rows.jsonl [--out batch.txt]
      eksport z bazy (id, text, options, correct_option_id, explanation_blocks,
      explanation) → batch.txt z polami UFO wypełnionymi tym, co da się przenieść
      z v2, i znacznikami TODO tam, gdzie pisarz musi uzupełnić.

Format pól UFO w batch.txt — patrz 04-fabryka-ufo3/README.md, sekcja „Format”.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys

from ufo3_contract import parse_option_set

KEYS = ["ID", "TEMAT", "TYP", "POZIOM", "PYTANIE", "KLUCZ", "ZASADA", "WYJAŚNIENIE",
        "PIVOT", "DLACZEGO-NIE", "PUŁAPKA", "KONTRAST", "STWIERDZENIA", "PROJEKT"]
KEY_RE = re.compile(r"^(" + "|".join(re.escape(k) for k in KEYS) + r"):\s?(.*)$")
OPTION_RE = re.compile(r"^([A-F])\.\s+(.*)$")
STEM_STATEMENT_RE = re.compile(r"^\s*(\d+)[).]\s+(.*\S)\s*$")
TRUE_WORDS = {"p", "prawda", "true", "t"}
FALSE_WORDS = {"f", "fałsz", "falsz", "false"}


class BuildError(Exception):
    pass


def split_blocks(raw: str) -> list[str]:
    parts = re.split(r"(?m)^---\s*$", raw)
    return [p.strip("\n") for p in parts if p.strip()]


def parse_fields(block: str) -> dict[str, str]:
    fields: dict[str, list[str]] = {}
    current = None
    for line in block.splitlines():
        m = KEY_RE.match(line)
        if m:
            current = m.group(1)
            fields[current] = [m.group(2)] if m.group(2) else []
        elif current:
            fields[current].append(line)
    return {k: "\n".join(v).strip("\n") for k, v in fields.items()}


def parse_question(pytanie: str) -> tuple[str, list[dict]]:
    stem_lines, options = [], []
    for line in pytanie.splitlines():
        m = OPTION_RE.match(line)
        if m:
            options.append({"id": m.group(1).lower(), "text": m.group(2).strip()})
        elif options and line.strip():
            options[-1]["text"] += " " + line.strip()
        elif not options:
            stem_lines.append(line)
    return "\n".join(stem_lines).strip(), options


def paragraphs(text: str) -> str:
    chunks = [re.sub(r"\s*\n\s*", " ", c.strip()) for c in re.split(r"\n\s*\n", text) if c.strip()]
    return "\n\n".join(chunks)


def one_line(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip()


def parse_contrast(text: str) -> list[list[str]] | None:
    rows = []
    for line in text.splitlines():
        line = line.strip()
        if not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip("|").split("|")]
        if all(re.fullmatch(r":?-{3,}:?", c) for c in cells):
            continue
        rows.append(cells)
    return rows or None


def parse_distractors(text: str) -> dict[str, str]:
    out: dict[str, str] = {}
    current = None
    for line in text.splitlines():
        m = re.match(r"^\s*([A-Fa-f])\s*[:.)]\s*(.*)$", line)
        if m:
            current = m.group(1).lower()
            out[current] = m.group(2).strip()
        elif current and line.strip():
            out[current] += " " + line.strip()
    return out


def parse_statements(text: str, stem: str) -> list[dict]:
    stem_texts = {int(m.group(1)): m.group(2) for m in
                  (STEM_STATEMENT_RE.match(l) for l in stem.splitlines()) if m}
    out = []
    for line in text.splitlines():
        if not line.strip():
            continue
        cells = [c.strip() for c in line.split("|")]
        if len(cells) < 4:
            raise BuildError(f"STWIERDZENIA: za mało kolumn w „{line}”")
        num = int(cells[0].rstrip(").")))
        verdict = cells[1].lower()
        if verdict in TRUE_WORDS:
            is_true = True
        elif verdict in FALSE_WORDS:
            is_true = False
        else:
            raise BuildError(f"STWIERDZENIA {num}: werdykt „{cells[1]}” (P/F)")
        if num not in stem_texts:
            raise BuildError(f"STWIERDZENIA {num}: brak stwierdzenia {num}) w PYTANIE")
        st = {"id": f"s{num}", "number": num, "label": cells[2], "text": stem_texts[num],
              "isTrue": is_true, "rationale": cells[3]}
        if not is_true:
            st["correction"] = cells[4] if len(cells) > 4 and cells[4] else None
        out.append(st)
    return sorted(out, key=lambda s: s["number"])


def option_statements(options: list[dict], statements: list[dict]) -> dict[str, list[str]]:
    numbers = [s["number"] for s in statements]
    out = {}
    for opt in options:
        parsed = parse_option_set(opt["text"], numbers)
        if parsed is None:
            raise BuildError(f"opcja {opt['id']} „{opt['text']}” nie jest zestawem numerów")
        out[opt["id"]] = [f"s{n}" for n in parsed]
    return out


def parse_pivot(text: str, is_set: bool) -> dict | None:
    if not text.strip():
        return None
    target, _, criterion = text.partition("|")
    target = target.strip().lower()
    if is_set:
        return {"statement": f"s{int(target.lstrip('s'))}", "criterion": criterion.strip()}
    return {"option": target, "criterion": criterion.strip()}


def evidence(projekt: str) -> list[str]:
    return [l.split(":", 1)[1].strip() for l in projekt.splitlines() if l.lower().startswith("dowód:")]


def build_one(block: str) -> tuple[dict, dict]:
    f = parse_fields(block)
    qid = f.get("ID", "").strip()
    if not qid:
        raise BuildError("brak ID")
    stem, options = parse_question(f.get("PYTANIE", ""))
    key = f.get("KLUCZ", "").strip().lower()
    is_set = bool(f.get("STWIERDZENIA", "").strip())
    blocks: dict = {"version": 3,
                    "questionType": "statement_set" if is_set else "single_best_answer",
                    "takeaway": one_line(f.get("ZASADA", ""))}
    if f.get("WYJAŚNIENIE", "").strip():
        blocks["correctReason"] = paragraphs(f["WYJAŚNIENIE"])
    if is_set:
        statements = parse_statements(f["STWIERDZENIA"], stem)
        blocks["statements"] = statements
        blocks["optionStatements"] = option_statements(options, statements)
    else:
        blocks["distractors"] = parse_distractors(f.get("DLACZEGO-NIE", ""))
    pivot = parse_pivot(f.get("PIVOT", ""), is_set)
    if pivot:
        blocks["pivot"] = pivot
    if f.get("PUŁAPKA", "").strip():
        blocks["trap"] = one_line(f["PUŁAPKA"])
    contrast = parse_contrast(f.get("KONTRAST", ""))
    if contrast:
        blocks["contrast"] = contrast
    full = {"id": qid, "topic": f.get("TEMAT", "").strip(), "text": stem, "options": options,
            "correct_option_id": key, "blocks": blocks}
    apply = {"id": qid, "blocks": blocks, "refs": evidence(f.get("PROJEKT", ""))}
    return full, apply


def cmd_build(args) -> int:
    raw = open(args.batch, encoding="utf-8").read()
    fulls, applies, errors = [], [], []
    for block in split_blocks(raw):
        try:
            full, apply = build_one(block)
            apply["source"] = args.source
            fulls.append(full)
            applies.append(apply)
        except BuildError as exc:
            head = block.splitlines()[0] if block else "?"
            errors.append(f"{head}: {exc}")
    prefix = args.out_prefix or os.path.splitext(args.batch)[0]
    os.makedirs(os.path.dirname(prefix) or ".", exist_ok=True)
    for suffix, rows in ((".full.jsonl", fulls), (".apply.jsonl", applies)):
        with open(prefix + suffix, "w", encoding="utf-8") as fh:
            for r in rows:
                fh.write(json.dumps(r, ensure_ascii=False) + "\n")
    print(f"zbudowano {len(fulls)} pozycji → {prefix}.full.jsonl, {prefix}.apply.jsonl")
    for e in errors:
        print("BŁĄD", e)
    return 1 if errors else 0


# ---------- eksport z bazy do batch.txt (strumienie A–D) ----------

V22_RE = re.compile(r"^\*\*(\d+)\)\s+(.+?)\s+—\s+(prawda|fałsz)\.\*\*\s*(.*)$", re.S)


def _v2_statements(correct_reason: str) -> list[tuple[int, str, bool, str]] | None:
    out = []
    for para in re.split(r"\n\s*\n", correct_reason.strip()):
        m = V22_RE.match(para.strip())
        if not m:
            return None
        out.append((int(m.group(1)), m.group(2), m.group(3) == "prawda", one_line(m.group(4))))
    return out or None


def export_one(row: dict) -> str:
    blocks = row.get("explanation_blocks") or {}
    options = row["options"]
    key = row["correct_option_id"]
    numbers = [int(m.group(1)) for m in (STEM_STATEMENT_RE.match(l) for l in row["text"].splitlines()) if m]
    is_set = bool(numbers) and all(parse_option_set(o["text"], numbers) for o in options)
    lines = [f"ID: {row['id']}", f"TEMAT: {row.get('topic_id', '')}",
             f"TYP: {'T-OCEN' if is_set else 'T-UZUP'}", "", "PYTANIE:", row["text"].strip(), ""]
    lines += [f"{o['id'].upper()}. {one_line(o['text'])}" for o in options]
    lines += ["", f"KLUCZ: {key}", ""]
    lines.append(f"ZASADA: {blocks.get('takeaway') or 'TODO'}")
    v2_set = _v2_statements(blocks.get("correctReason", "")) if is_set else None
    if is_set:
        lines.append("STWIERDZENIA:")
        if v2_set:
            for num, label, is_true, why in v2_set:
                cells = [str(num), "P" if is_true else "F", label, why]
                if not is_true:
                    cells.append("TODO korekta")
                lines.append(" | ".join(cells))
        else:
            lines += [f"{n} | TODO | TODO etykieta | TODO uzasadnienie" for n in numbers]
        lines.append("PIVOT: TODO numer | TODO kryterium")
    else:
        lines.append("WYJAŚNIENIE:")
        lines.append(blocks.get("correctReason") or row.get("explanation") or "TODO")
        lines.append("PIVOT: TODO litera | TODO kryterium")
        lines.append("DLACZEGO-NIE:")
        distractors = blocks.get("distractors") or {}
        for o in options:
            if o["id"] != key:
                lines.append(f"{o['id']}: {distractors.get(o['id']) or 'TODO'}")
    lines.append(f"PUŁAPKA: {blocks.get('trap') or ''}".rstrip())
    if blocks.get("contrast"):
        lines.append("KONTRAST:")
        for i, r in enumerate(blocks["contrast"]):
            lines.append("| " + " | ".join(r) + " |")
            if i == 0:
                lines.append("|" + "---|" * len(r))
    lines += ["", "PROJEKT:", "źródło: eksport z bazy (UFO 2.x)"]
    return "\n".join(lines)


def cmd_export(args) -> int:
    rows = [json.loads(l) for l in open(args.rows, encoding="utf-8") if l.strip()]
    text = "\n\n---\n\n".join(export_one(r) for r in rows) + "\n"
    out = args.out or os.path.splitext(args.rows)[0] + ".txt"
    open(out, "w", encoding="utf-8").write(text)
    todo = text.count("TODO")
    print(f"wyeksportowano {len(rows)} pytań → {out} ({todo} znaczników TODO)")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    b = sub.add_parser("build")
    b.add_argument("batch")
    b.add_argument("--out-prefix")
    b.add_argument("--source", default="writer", choices=["parser", "converter", "writer", "manual"])
    e = sub.add_parser("export")
    e.add_argument("rows")
    e.add_argument("--out")
    args = ap.parse_args()
    return cmd_build(args) if args.cmd == "build" else cmd_export(args)


if __name__ == "__main__":
    sys.exit(main())

```

**Claude created `ufo3_audit.py`**

```python
"""Audyt UFO 3.0: kontrakt (FAIL) + reguły redakcyjne (WARN).

  python3 ufo3_audit.py out/batch.full.jsonl [--report out/batch.audyt.md] [--strict]

Kody bramek = sekcja 9.1 standardu UFO 3.0. --strict traktuje WARN jak FAIL
(używaj przy strumieniu A i E, gdzie recenzja ma być 100%).
Kod wyjścia: 1 przy jakimkolwiek FAIL (albo WARN z --strict).
"""
from __future__ import annotations

import argparse
import re
import sys

from ufo3_contract import iter_jsonl, validate_blocks

STOP = set("""
oraz albo lub czyli jest są być było była były może mogą nie się jako przez przy
dla tego tej ten ta to te tych tym które który która których jego jej ich także
więc jednak tylko także bardzo zwykle często także już też jeszcze między nad pod
""".split())
QUALIFIERS = ["zawsze", "nigdy", "wyłącznie", "jedynie", "główn", "dopiero", "natychmiast",
              "niezmienion", "każd", "wszystk", "tylko", "bez "]
WORD_RE = re.compile(r"[a-ząćęłńóśźż0-9]+", re.I)


def stems(text: str) -> set[str]:
    out = set()
    for w in WORD_RE.findall((text or "").lower()):
        if len(w) < 4 or w in STOP or w.isdigit():
            continue
        out.add(w[:5])
    return out


def overlap(a: str, b: str) -> float:
    sa, sb = stems(a), stems(b)
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / min(len(sa), len(sb))


def words(text: str) -> int:
    return len(WORD_RE.findall(text or ""))


def paragraphs(text: str) -> list[str]:
    return [p for p in re.split(r"\n\s*\n", (text or "").strip()) if p.strip()]


def editorial(row: dict) -> tuple[list[str], list[str]]:
    """Zwraca (fail, warn) dla reguł redakcyjnych."""
    fail, warn = [], []
    b = row.get("blocks") or {}
    takeaway, trap = b.get("takeaway", ""), b.get("trap", "")
    reason = b.get("correctReason", "")
    is_set = b.get("questionType") == "statement_set"
    options = {o["id"]: o["text"] for o in row["options"]}
    pivot = b.get("pivot") or {}

    if trap:
        sim = overlap(takeaway, trap)
        if sim >= 0.5:
            fail.append(f"C07 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
        elif sim >= 0.35:
            warn.append(f"E12 Zasada ↔ Pułapka podobieństwo {sim:.2f}")
    if len(takeaway) > 140 or takeaway.count("+") >= 3:
        warn.append(f"E01 Zasada {len(takeaway)} znaków / {takeaway.count('+')}×„+”")
    paras = paragraphs(reason)
    if not is_set and reason:
        if words(reason) > 70 or len(paras) > 3:
            warn.append(f"E02 Wyjaśnienie {words(reason)} słów, {len(paras)} akapity")
        if paras and overlap(paras[-1], takeaway) > 0.6:
            warn.append("E04 ostatni akapit Wyjaśnienia powtarza Zasadę")
        bolds = len(re.findall(r"\*\*[^*]+\*\*", reason))
        if bolds == 0 or bolds > 3:
            warn.append(f"E08 bold w Wyjaśnieniu: {bolds}")
        for i, p in enumerate(paras, 1):
            if p.count("→") > 3:
                warn.append(f"E09 akapit {i}: {p.count('→')} strzałek")
        if paras and not (stems(paras[0]) & stems(row.get("text", ""))):
            warn.append("E11 akapit 1 nie nawiązuje do trzonu")
        crit = stems(pivot.get("criterion", ""))
        if paras and crit and len(crit & stems(paras[0])) / len(crit) < 0.4:
            warn.append("E05 akapit 1 nie zawiera kryterium z pivot")
    if not is_set:
        for oid, text in (b.get("distractors") or {}).items():
            if words(text) > 22:
                warn.append(f"E03 dystraktor {oid}: {words(text)} słów")
            opt = options.get(oid, "").lower()
            for q in QUALIFIERS:
                if q in opt and q not in text.lower():
                    warn.append(f"E10 dystraktor {oid}: opcja ma „{q.strip()}”, komentarz nie")
                    break
        if trap and pivot.get("option") in options:
            target = stems(options[pivot["option"]]) | stems(pivot.get("criterion", ""))
            if not (stems(trap) & target):
                warn.append("E06 Pułapka nie celuje w pivot")
    else:
        for st in b.get("statements") or []:
            if words(st.get("rationale", "")) > 40:
                warn.append(f"E03 stwierdzenie {st.get('number')}: uzasadnienie {words(st['rationale'])} słów")
    contrast = b.get("contrast")
    if contrast and len(contrast) > 1:
        body = stems(reason) | set().union(*(stems(s.get("rationale", "")) for s in b.get("statements") or []))
        new_rows = [r for r in contrast[1:] if stems(" ".join(r)) - body]
        if not new_rows:
            warn.append("E07 kontrast bez nowego wymiaru")
    return fail, warn


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("full_jsonl")
    ap.add_argument("--report")
    ap.add_argument("--strict", action="store_true")
    args = ap.parse_args()
    lines = ["# Audyt UFO 3.0", "", "| id | FAIL | WARN |", "|---|---|---|"]
    detail: list[str] = []
    n = n_fail = n_warn = 0
    for _, row in iter_jsonl(args.full_jsonl):
        n += 1
        fails = validate_blocks(row.get("blocks"), row["options"], row["correct_option_id"])
        ed_fail, warns = editorial(row) if not any(f.startswith("C01") for f in fails) else ([], [])
        fails += ed_fail
        if fails:
            n_fail += 1
        if warns:
            n_warn += 1
        lines.append(f"| {row['id']} | {len(fails)} | {len(warns)} |")
        if fails or warns:
            detail.append(f"\n## {row['id']}\n")
            detail += [f"- **FAIL** {f}" for f in fails]
            detail += [f"- WARN {w}" for w in warns]
    summary = f"\n**{n} pozycji · {n_fail} z FAIL · {n_warn} z WARN**\n"
    report = "\n".join(lines) + "\n" + summary + "\n".join(detail) + "\n"
    if args.report:
        open(args.report, "w", encoding="utf-8").write(report)
        print(f"raport → {args.report}")
    print(summary.strip())
    if not args.report:
        print("\n".join(detail))
    return 1 if n_fail or (args.strict and n_warn) else 0


if __name__ == "__main__":
    sys.exit(main())

```

**Claude created `poprawki-chs-ufo3.txt`**

```
ID: chs-10-014
TEMAT: CHS-10
TYP: T-UZUP
POZIOM: trudne

PYTANIE:
Pacjent 58-letni zgłasza drętwienie wargi dolnej po stronie prawej; w przednim odcinku żuchwy stwierdza się rozdęcie kości z przerwaniem blaszki zbitej, wielokomorowy ubytek przekraczający linię pośrodkową oraz przemieszczenie zębów, które zachowują żywotność miazgi. Najbardziej prawdopodobne rozpoznanie to:

A. zębopochodna torbiel gruczołowa
B. torbiel korzeniowa resztkowa
C. wapniejąca torbiel zębopochodna
D. zębopochodna torbiel rogowaciejąca
E. zapalna torbiel przyzębna

KLUCZ: a

ZASADA: Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → torbiel gruczołowa.
WYJAŚNIENIE:
Rozstrzygają dwie cechy z trzonu: **przedni odcinek żuchwy z przekroczeniem linii pośrodkowej** i **58 lat**. Torbiel rogowaciejąca rośnie typowo w tylnym odcinku i u młodszych, gruczołowa z przodu i w średnim wieku.

Pozostałe cechy wskazują na proces agresywny: rozdęcie kości → przerwanie blaszki zbitej → ucisk nerwu → drętwienie wargi (**objaw Vincenta**). Tak zachowują się obie torbiele z tej pary, więc same niczego nie różnicują.

Żywe miazgi przemieszczonych zębów odsuwają torbiele zapalne.
PIVOT: d | przedni odcinek żuchwy i przekroczenie linii pośrodkowej; wiek 58 lat
DLACZEGO-NIE:
b: Wymaga wcześniej usuniętego zęba o martwej miazdze; jest jednokomorowa i nie przekracza linii pośrodkowej.
c: Zwykle jednokomorowa z uwapnieniami; nie tłumaczy agresywnego wzrostu ani drętwienia wargi.
d: Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy (kąt, gałąź) i u młodszych pacjentów.
e: Wymaga częściowo zatrzymanego zęba z nawracającym zapaleniem, a tu zęby są żywe i bez stanu zapalnego.
PUŁAPKA: Objawy agresji (rozdęcie, perforacja blaszki, drętwienie wargi) mają obie agresywne torbiele; różnicuje lokalizacja i wiek, a nie objawy.

PROJEKT:
dowód: DO WERYFIKACJI verify_source — rozkład wieku torbieli rogowaciejącej i gruczołowej; bez potwierdzenia wiek wypada z WYJAŚNIENIA i PIVOT
uwaga: przepisane z UFO 2.x (writer, draft) — mechanizm otwierał cechą wspólną z pivot

---

ID: chs-11-011
TEMAT: CHS-11
TYP: T-UZUP
POZIOM: średnie

PYTANIE:
Najczęstszym objawem zapalenia zatoki szczękowej stwierdzanym w badaniu obrazowym jest:

A. obecność poziomu płynu sięgającego wysokości ujścia naturalnego
B. zanik blaszki kostnej dna zatoki na odcinku dłuższym niż 5 milimetrów
C. zwężenie światła zatoki poniżej połowy jej objętości wyjściowej
D. pogrubienie błony śluzowej zatoki powyżej 2 milimetrów
E. przemieszczenie ściany przyśrodkowej w stronę jamy nosowej

KLUCZ: d

ZASADA: Widoczna, pogrubiała powyżej 2 mm błona śluzowa zatoki → najwcześniejszy i najczęstszy objaw zapalenia w obrazowaniu.
WYJAŚNIENIE:
Prawidłowa wyściółka zatoki ma poniżej **2 mm** i w badaniu obrazowym jej nie widać. Zapalenie → obrzęk i przerost błony Schneidera → pojawia się pasmo wzdłuż ścian.

Poziom płynu wymaga nagromadzenia wysięku, a zmiany kostne długiego albo powikłanego procesu, dlatego oba pojawiają się później i rzadziej.
PIVOT: b | zmiany kostne tylko w procesie powikłanym albo niszczącym
DLACZEGO-NIE:
a: Poziom płynu występuje w ostrym zapaleniu, ale wymaga wysięku, więc pojawia się później i rzadziej niż pogrubienie śluzówki.
b: Zanik blaszki dna zatoki to cecha procesu niszczącego (guz, zapalenie powikłane); w niepowikłanym zapaleniu kość jest zachowana.
c: Zwężenie światła o połowę to skutek znacznego przerostu albo zmiany wypełniającej, a nie typowy obraz wczesnego zapalenia.
e: Uwypuklenie ściany przyśrodkowej ku jamie nosowej oznacza proces rozprężający (śluzowiak, guz), a nie niepowikłane zapalenie.
PUŁAPKA: Zmiany kostne i przemieszczenie ścian zatoki to sygnał procesu powikłanego albo rozprężającego, a nie zwykłego zapalenia.

PROJEKT:
uwaga: poprawka merytoryczna komentarza do opcji E (zespół cichej zatoki = zapadanie ścian do środka, nie uwypuklenie ku nosowi); usunięta redundancja Zasada/Pułapka

---

ID: chs-11-027
TEMAT: CHS-11
TYP: T-OCEN
POZIOM: średnie

PYTANIE:
Oceń poprawność stwierdzeń dotyczących połączenia ustno-zatokowego:

1) Powikłanie występuje najczęściej po usunięciu górnego drugiego zęba przedtrzonowego.
2) Do objawów należą krwawienie z nosa oraz przechodzenie płynów i powietrza między jamą ustną a zatoką szczękową.
3) Delikatne badanie dna zębodołu sondą kulkową ujawnia wyraźny opór kostny.
4) Przyczyny dzieli się na anatomiczne, jatrogenne, związane ze stanami patologicznymi oraz urazowe.
5) Próba Valsalvy bywa ujemna, gdy w świetle zatoki szczękowej znajdują się torbiele, polipy albo guzy.

A. 2, 4 i 5
B. 1, 2 i 4
C. 2, 3 i 5
D. 2 i 4
E. tylko 1

KLUCZ: a

ZASADA: Połączenie ustno-zatokowe najczęściej po pierwszym górnym trzonowcu; ujemna próba Valsalvy go nie wyklucza.
STWIERDZENIA:
1 | F | najczęściej po drugim przedtrzonowcu | Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec. | Najczęściej po usunięciu górnego pierwszego trzonowca.
2 | P | krwawienie z nosa, przechodzenie płynów i powietrza | Otwarte dno zatoki → swobodny przepływ krwi, płynów i powietrza między jamą ustną a zatoką.
3 | F | sonda kulkowa napotyka opór kostny | Opór kostny oznacza zachowane dno zębodołu; połączenie potwierdza właśnie jego brak. | Sonda nie napotyka oporu kostnego.
4 | P | przyczyny: anatomiczne, jatrogenne, patologiczne, urazowe | To pełny podział przyczyn połączenia ustno-zatokowego.
5 | P | Valsalva ujemna przy zmianach w świetle zatoki | Zmiana wypełniająca światło zatoki blokuje przepływ powietrza, więc wynik ujemny nie wyklucza połączenia.
PIVOT: 5 | ujemna próba nie wyklucza połączenia
PUŁAPKA: Ujemny test czynnościowy wyklucza tylko wtedy, gdy nic nie blokuje przepływu; zmiana w świetle zatoki daje wynik fałszywie ujemny.

PROJEKT:
uwaga: konwersja SBA v2.2 („Usuń/dodaj”) → statement_set; poprawiona Zasada (Valsalva)

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wzorce przechodzą czysto. Teraz test negatywny — stare bloki 2.x z prod muszą zostać złapane.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `README.md`**

```markdown
# Fabryka UFO 3.0 — pakiet do replikowalnej produkcji wyjaśnień

Ten folder to wszystko, czego potrzebuje nowe okno Claude (albo Ty), żeby od zera:
napisać nowe pytania z wyjaśnieniami w UFO 3.0, przepisać istniejące wyjaśnienia
z bazy, przepuścić je przez bramki i wrzucić na staging. Standard treści:
`../02-STANDARD-UFO-3.0.md`. Ten plik opisuje maszynerię.

```
04-fabryka-ufo3/
├── README.md                     ← ten plik
├── PATCH-SKILL-ldek-fabryka.md   ← co podmienić w SKILL.md fabryki (sekcja 5 + format)
├── prompty/
│   ├── PISARZ-NOWE-PYTANIA.md    ← nowe pytania od zera ze źródła (strumień E i nowe batche)
│   ├── PRZEPISYWACZ-BAZA.md      ← przepisanie eksportu z bazy (strumienie A, B, C-uzupełnienia)
│   ├── KONWERTER-LEGACY.md       ← proza → bloki, zero nowych faktów (strumień D)
│   ├── RECENZJA-SLEPA.md         ← osobne okno, bez dostępu do intencji autora
│   └── KARTA-NOCNEJ-ZMIANY-UFO3.md ← autonomiczna praca partiami
├── scripts/
│   ├── ufo3_contract.py          ← kontrakt v3 (FAIL C01–C06, C08, T1–T8)
│   ├── ufo3_templates.py         ← szablony „Uznane za prawdziwe / Pominięte / Zawiera fałsz / Pomija”
│   ├── ufo3_build.py             ← batch.txt → JSONL; eksport z bazy → batch.txt
│   └── ufo3_audit.py             ← kontrakt + reguły redakcyjne (E01–E12), raport .md
├── wzorce/
│   └── poprawki-chs-ufo3.txt     ← 3 przepisane pytania z prod (SBA winieta, SBA pamięciowe, zestaw)
└── testy/
    ├── v2-z-prod.jsonl           ← 2 prawdziwe bloki 2.x z wadami (negatywy)
    └── run_tests.sh              ← odpal po każdej zmianie skryptów
```

Wymagania: Python 3.10+, tylko biblioteka standardowa. Skrypty z `ldek-fabryka`
(`verify_source.py`, `zest_builder.py`, `apply_plan.py`, `blind_review.py`,
`registry.py`) dalej obowiązują — ten pakiet je uzupełnia, nie zastępuje.

---

## 1. Instalacja (raz)

```bash
# obok istniejącej fabryki
cp -r 04-fabryka-ufo3 ~/fabryka/ufo3
cd ~/fabryka/ufo3 && bash testy/run_tests.sh      # musi skończyć się „WSZYSTKO OK”
```

W repo aplikacji (`kursnaldek`) skrypty wsadowe już są: `scripts/apply-blocks.mjs`,
`scripts/rollback-blocks.mjs`, `scripts/parse-standard-v1.ts`. Wsad v3 wymaga, żeby
baza znała `version: 3` — to krok **U1** z `../03-UNIFIKACJA-SZABLONY.md`. Dopóki
U1 nie wejdzie na branch `ufo-staging`, `apply-blocks.mjs` odrzuci v3 jako `invalid_blocks`.

---

## 2. Format batch.txt (fabryka 3.0)

Nagłówki, `PYTANIE`, opcje i `KLUCZ` jak w dotychczasowym formacie fabryki.
Pole `WYJAŚNIENIE:` z prozą znika; w jego miejsce wchodzą pola UFO.

### SBA

```
KLUCZ: a

ZASADA: jedna linia, ≤ 140 znaków
WYJAŚNIENIE:
Akapit 1 — granica decyzji: dane z trzonu → kryterium → decyzja.

Akapit 2 — mechanizm ze strzałkami.
PIVOT: d | kryterium, które odcina d od klucza
DLACZEGO-NIE:
b: jedno zdanie, co pasuje i co przeważa za kluczem
c: …
d: …
e: …
PUŁAPKA: heurystyka przenośna, celowana w pivot (opcjonalnie)
KONTRAST:
| Cecha | X | Y |
|---|---|---|
| … | … | … |

PROJEKT:
dowód: [s.142] "…"
```

### Zestaw stwierdzeń (`statement_set`)

Stwierdzenia stoją w `PYTANIE` jako `1) …`, `2) …`. Opcje to zestawy numerów
(`2, 4 i 5`, `tylko 1`, `wszystkie wymienione`) — buduj je `zest_builder.py`.

```
ZASADA: …
STWIERDZENIA:
1 | F | etykieta ≤ 60 znaków | uzasadnienie dokładnie elementu, który przesądza | korekta: jak brzmi prawda
2 | P | etykieta | uzasadnienie
PIVOT: 5 | kryterium
PUŁAPKA: …
```

`P`/`F` (albo `prawda`/`fałsz`). Korekta obowiązkowa dla `F`, zakazana dla `P`.
`optionStatements` liczy builder z tekstu opcji — nigdy nie wpisuj ich ręcznie.

---

## 3. Przepływ: nowy batch od zera

```bash
# 0–4: jak w ldek-fabryka (plan, claims, konstrukty, dystraktory, proza)
# 5: wyjaśnienia w formacie UFO 3.0 — prompty/PISARZ-NOWE-PYTANIA.md
python3 ../ldek-fabryka/scripts/apply_plan.py batch.txt          # rozkład kluczy (SBA)
python3 ../ldek-fabryka/scripts/verify_source.py batch.txt --source material.txt
python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch
python3 scripts/ufo3_audit.py out/batch.full.jsonl --report out/batch.audyt.md
#   FAIL → napraw w batch.txt, przebuduj, audytuj ponownie
#   WARN → popraw albo uzasadnij w PROJEKT (uwaga: E05 …)
# 8: ślepa recenzja — prompty/RECENZJA-SLEPA.md w osobnym oknie
# eksport pytań do SQL — ldek-eksport (bez zmian), z tą różnicą, że explanation
#   w INSERT jest pusty: tekst wyrenderuje trigger z explanation_blocks
node ../kursnaldek/scripts/apply-blocks.mjs out/batch.apply.jsonl --source writer            # dry-run na stagingu
node ../kursnaldek/scripts/apply-blocks.mjs out/batch.apply.jsonl --source writer --apply    # po bramce
```

Kolejność ważna: `apply_plan.py` permutuje opcje, więc `DLACZEGO-NIE` i `PIVOT`
muszą używać liter **po** permutacji. Skrypt przenosi etykiety w PROJEKT; pola UFO
przenieś tym samym przebiegiem (patch w `PATCH-SKILL-ldek-fabryka.md`, punkt 4).

---

## 4. Przepływ: przepisanie istniejących wyjaśnień

### 4.1 Eksport z bazy (SQL Editor albo MCP, tylko odczyt)

```sql
-- partia: 50 pytań z jednego tematu, najpierw żywe (D9)
select json_build_object(
  'id', q.id, 'topic_id', q.topic_id, 'text', q.text, 'options', q.options,
  'correct_option_id', q.correct_option_id,
  'explanation_blocks', q.explanation_blocks,
  'explanation', coalesce(q.explanation_legacy, q.explanation)
)::text as row
from questions q
where q.topic_id = 'CHS-10' and q.is_active
order by q.id
limit 50;
```

Zapisz kolumnę `row` jako `partia.jsonl` (jedna linia = jeden obiekt).

### 4.2 Eksport do batch.txt i przepisanie

```bash
python3 scripts/ufo3_build.py export partia.jsonl --out partia.txt
# partia.txt ma pola UFO wypełnione z v2 (jeśli były) i znaczniki TODO
# pisarz: prompty/PRZEPISYWACZ-BAZA.md (bloki v2) albo prompty/KONWERTER-LEGACY.md (sama proza)
grep -c TODO partia.txt     # musi być 0 przed buildem
python3 scripts/ufo3_build.py build partia.txt --out-prefix out/partia --source converter
python3 scripts/ufo3_audit.py out/partia.full.jsonl --report out/partia.audyt.md
```

Eksport sam rozpoznaje pytania zestawieniowe (stwierdzenia `1)` w trzonie + opcje
będące zestawami) i z bloków v2.2 (`**n) skrót — prawda.** …`) wyciąga etykiety
i uzasadnienia. Brakujące `correction` i `PIVOT` zostają jako TODO.

### 4.3 Konwerter nie może uzupełnić

Jeśli proza nie daje materiału na `PIVOT`, któryś `DLACZEGO-NIE` albo `correction`,
konwerter zostawia `TODO` i dopisuje w PROJEKT `do-uzupełnienia: …`. Takie pozycje
nie idą do buildu jako v3. Zbierasz je do pliku `DO-UZUPELNIENIA-<temat>.txt`
i przepuszczasz przez pisarza ze źródłem (strumień E).

---

## 5. Bramki — kiedy partia może iść na staging

| Bramka | Warunek |
|---|---|
| Kontrakt | `ufo3_audit.py` → 0 FAIL |
| Redakcja | WARN poprawione albo uzasadnione w PROJEKT; dla strumieni A i E `--strict` |
| Źródło | `verify_source.py` 0 błędów (nowe fakty tylko z cytatem) |
| Ślepa recenzja | 100% dla A i E, 10% losowo dla C i D; każdy zarzut „pivot ≠ najsilniejszy dystraktor” → poprawka |
| Klinika | liczby, progi i kierunki zależności sprawdzone (lista z raportu: każda liczba w blokach) |
| Staging | `apply-blocks.mjs` dry-run bez `rejected`, potem `--apply`, 10 pytań obejrzanych w apce na 390 px |

Na prod partia idzie dopiero po obejrzeniu na stagingu. Rollback zawsze możliwy:
`rollback-blocks.mjs --from-report …` (legacy zachowane w `explanation_legacy`).

---

## 6. Pętla danych (po wsadzie)

Co tydzień:

```sql
-- pytania v3, w których najczęściej klikany dystraktor ≠ pivot (≥ 50 pierwszych prób)
select q.id, q.explanation_blocks->'pivot'->>'option' as pivot, s.option_id as top_wrong,
       s.pct_of_wrong_first
from questions q
join lateral (
  select option_id, pct_of_wrong_first from distractor_stats_90d d
  where d.question_id = q.id and d.option_id <> q.correct_option_id
  order by pct_of_wrong_first desc nulls last limit 1
) s on true
where q.explanation_blocks->>'version' = '3'
  and q.explanation_blocks->>'questionType' = 'single_best_answer'
  and (select sum(n_first_attempt) from distractor_stats_90d d where d.question_id = q.id) >= 50
  and s.option_id <> q.explanation_blocks->'pivot'->>'option';
```

Wynik → partia do przepisania (pisarz zmienia `PIVOT`, akapit 1 i Pułapkę).
Martwe dystraktory (< 3% pierwszych prób) → kolejka wymiany opcji w fabryce.

---

## 7. Testy

```bash
bash testy/run_tests.sh
```

Sprawdza: szablony, że wzorce przechodzą `--strict`, że prawdziwe bloki 2.x
z prod są łapane (C07 redundancja, T4 meta-odwołanie, T6 „Usuń/dodaj”, brak pivot),
że eksport v2.2 daje poprawne `STWIERDZENIA`. Każda zmiana regexów albo progów
→ najpierw test, potem zmiana. Ten sam zestaw przypadków ma przejść port w Zod
(`ufoContract.spec.ts`) i w SQL (`scripts/tests/ufo3_valid.sql`) — krok U1.

```

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Teraz prompty fabryki.

**Claude created `PISARZ-NOWE-PYTANIA.md`**

```markdown
# Prompt: pisarz UFO 3.0 — wyjaśnienia do nowych pytań

Wklej w oknie fabryki **po** kroku 4 (proza pytań gotowa, dystraktory zaprojektowane,
PROJEKT z `dowód:` i mutacjami). Załącz: `02-STANDARD-UFO-3.0.md`, batch.txt,
materiał źródłowy po `prep_source.py`.

```
Piszesz wyjaśnienia w standardzie UFO 3.0 do pytań z batch.txt. Standard jest
w załączniku — przeczytaj sekcje 1, 3, 6 i 7 przed pierwszym pytaniem.

Dla każdego pytania usuń stare pole WYJAŚNIENIE i wpisz pola UFO dokładnie
w formacie z README fabryki (sekcja 2): ZASADA, WYJAŚNIENIE (SBA), PIVOT,
DLACZEGO-NIE (SBA, komentarz do KAŻDEJ opcji poza kluczem), STWIERDZENIA
(zestawy), opcjonalnie PUŁAPKA i KONTRAST. PROJEKT zostaje bez zmian.

Kolejność pracy przy każdym pytaniu (nie skracaj):

1. PIVOT najpierw. Weź z PROJEKT mutacje dystraktorów i zdecyduj, który
   dystraktor jest najsilniejszy — ten, który wybierze student znający temat
   w 70%. Zapisz: litera | kryterium, które go odcina od klucza (≤ 120 znaków,
   język kliniczny, bez pełnego zdania). Przy zestawach: numer stwierdzenia,
   które najczęściej się pomyli.
2. WYJAŚNIENIE, akapit 1: dane z trzonu → kryterium z PIVOT → decyzja. Jeśli
   cecha jest wspólna dla klucza i pivot, NIE otwiera akapitu. Akapit 2:
   mechanizm ze strzałkami tylko przy przyczynowości. Akapit 3 tylko, jeśli
   jest wyjątek albo granica stosowania. Razem ≤ 70 słów, 1–3 boldy.
3. ZASADA: jedna linia ≤ 140 znaków, fiszka zrozumiała bez pytania. Bez boldów,
   bez wyliczanki 4+ elementów połączonych „+”.
4. DLACZEGO-NIE: każda opcja poza kluczem, jedno zdanie ≤ 22 słowa. Winieta:
   „co pasuje + co przeważa za kluczem”. Zachowaj kwalifikator opcji (zawsze,
   główne, bez, dopiero…) i obal zdanie z nim. Uzasadnij dokładnie ten element,
   przez który opcja jest fałszywa.
5. PUŁAPKA tylko, jeśli masz heurystykę przenośną na inne pytania z tematu,
   celowaną w PIVOT. Jeśli jedyne, co przychodzi do głowy, to Zasada od drugiej
   strony — pomiń pole.
6. KONTRAST tylko dla mylonej pary, z co najmniej jednym wierszem cechy, której
   nie ma w WYJAŚNIENIU.
7. Zestawy: STWIERDZENIA w formacie `n | P/F | etykieta | uzasadnienie | korekta`.
   Etykieta ≤ 60 znaków, rzeczownikowo. Korekta (jak brzmi prawda) dla każdego F.

Zakazy twarde (audyt odrzuci):
- litery opcji w treści, nagłówki #, emoji, prosty cudzysłów " (używaj „ ”),
- meta-odwołania: „zgodnie z materiałem”, „w tym podziale”, „według skryptu”,
  „materiał podaje”, „w prezentacji”,
- formy rodzajowe drugiej osoby (-łeś, -łaś, „pewny jesteś”) — piszesz o opcji,
  nie o osobie,
- tryb rozkazujący na początku komentarza („Usuń”, „Dodaj”, „Pamiętaj”),
- fakty spoza `dowód:`, treści pytania i opcji. Brakuje dowodu → dopisz w PROJEKT
  `dowód: DO WERYFIKACJI …` i nie używaj tego faktu jako jedynej podstawy.

Po każdych 10 pytaniach uruchom (masz narzędzia):
  python3 scripts/ufo3_build.py build batch.txt --out-prefix out/batch
  python3 scripts/ufo3_audit.py out/batch.full.jsonl
i napraw FAIL od razu. WARN popraw albo dopisz w PROJEKT `uwaga: E0x — dlaczego
zostaje`.

Na koniec pokaż: liczbę pytań, liczbę FAIL (musi być 0), listę WARN z
uzasadnieniami, 3 pytania, przy których wybór PIVOT był najmniej oczywisty
(do ślepej recenzji w pierwszej kolejności).
```

## Wzorce do pokazania pisarzowi

`wzorce/poprawki-chs-ufo3.txt` — trzy pytania: winieta z PIVOT opartym na
lokalizacji i wieku (chs-10-014), pytanie pamięciowe z akapitem 1 odcinającym
najbardziej „spektakularny” dystraktor (chs-11-011), zestaw stwierdzeń
z korektami (chs-11-027).

```

**Claude created `PRZEPISYWACZ-BAZA.md`**

```markdown
# Prompt: przepisywacz UFO 3.0 — eksport z bazy → v3

Strumienie A (67 draftów 2.x), B (17 zestawieniowych z „Usuń/dodaj”) i C
(chirurgia po parserze — tylko uzupełnienie braków). Wejście: `partia.txt`
z `ufo3_build.py export`. Załącz standard i materiał źródłowy tematu, jeśli jest.

```
Dostajesz partia.txt: pytania z bazy z polami UFO wypełnionymi tym, co dało się
przenieść z wersji 2.x, i znacznikami TODO. Twoje zadanie: doprowadzić każde
pytanie do UFO 3.0 (standard w załączniku). NIE ruszasz ID, PYTANIE, opcji
ani KLUCZ — to jest treść w bazie, bloki jej nie zmieniają.

Dla każdego pytania, w tej kolejności:

1. Przeczytaj pytanie i opcje. Rozwiąż je sam. Zanotuj, który dystraktor był
   najsilniejszy — to kandydat na PIVOT.
2. Oceń istniejące pola według jednej roli na blok (sekcja 3 standardu):
   - Zasada: fiszka ≤ 140 znaków? bez wyliczanki? nie przedstawia cechy
     wspólnej jako cechy klucza?
   - Wyjaśnienie: czy akapit 1 odcina PIVOT? czy ostatni akapit nie powtarza
     Zasady? ≤ 70 słów?
   - Pułapka: czy nie jest Zasadą od drugiej strony? czy celuje w PIVOT?
   - Kontrast: czy ma wiersz spoza Wyjaśnienia?
   - Dystraktory: czy każdy mówi, co dokładnie się myli? „Odwraca obie
     definicje” to za mało — nazwij, które.
3. Przepisz to, co nie przechodzi. Zachowaj każdy fakt z wersji 2.x, który jest
   prawdziwy. Fakt wątpliwy merytorycznie → nie przenoś, dopisz w PROJEKT
   `merytoryka: <co i dlaczego>`.
4. Uzupełnij TODO. Przy zestawach: `korekta` dla każdego F, etykiety
   rzeczownikowe ≤ 60 znaków, PIVOT jako numer stwierdzenia.
5. Jeśli trzon albo opcje mają wadę, której bloki nie naprawią (stwierdzenie
   sporne, para lustrzana, dwa obronne klucze), NIE obchodź jej w blokach.
   Dopisz w PROJEKT `treść: <wada> | propozycja: <nowe brzmienie>` — to idzie
   osobnym UPDATE po decyzji Miłosza.

Zakazy jak w standardzie, sekcja 4 (T1–T8). W szczególności: zero
„w tym podziale”, zero „Usuń/dodaj”, zero form -łeś/-łaś.

Nowe fakty: wolno tylko z materiałem źródłowym (cytat w PROJEKT `dowód:`).
Bez materiału przepisujesz wyłącznie z tego, co jest w partii.

Po partii uruchom build + audyt (README, sekcja 4.2). Oddajesz: partia.txt bez
TODO, raport audytu z 0 FAIL, listę pytań z wpisem `treść:` albo `merytoryka:`.
```

```

**Claude created `KONWERTER-LEGACY.md`**

```markdown
# Prompt: konwerter UFO 3.0 — proza legacy → bloki (zero nowych faktów)

Strumień D: ~18k pytań z prozą poza standardem (own, uczelnia). Kolejność
tematów wg D9: anatomia → histologia → biofizyka → patologia → reszta.
Wejście: `partia.txt` z `ufo3_build.py export` (pole WYJAŚNIENIE zawiera starą prozę).

```
Jesteś konwerterem, nie autorem. Przebudowujesz stare wyjaśnienia do UFO 3.0
(standard w załączniku). NIE dodajesz żadnego faktu, którego nie ma w starym
wyjaśnieniu, w trzonie albo w opcjach. Wolno: skracać, przestawiać, dzielić na
pola, zamieniać zdania na łańcuchy przyczynowe, jeśli przyczynowość jest
w tekście. Nie wolno: dopowiadać mechanizmu, liczb, wyjątków, nazw.

Dla każdego pytania:

1. ZASADA — z najmocniejszej reguły w starym tekście. Brak reguły → TODO.
2. WYJAŚNIENIE — 2–3 akapity ≤ 70 słów ze starej prozy. Akapit 1 ma odcinać
   najsilniejszy dystraktor, jeśli stary tekst daje do tego materiał; jeśli nie,
   zostaw kolejność ze starego tekstu i dopisz w PROJEKT
   `do-uzupełnienia: akapit 1 nie odcina pivot`.
3. PIVOT — wybierz dystraktor, któremu stary tekst poświęca najwięcej miejsca
   albo który jest najbliżej klucza. Kryterium tylko ze starego tekstu.
   Brak materiału → `PIVOT: TODO | TODO`.
4. DLACZEGO-NIE — dla każdej opcji poza kluczem zdanie ze starego tekstu.
   Opcji, o której stary tekst milczy, NIE komentujesz: zostaw `x: TODO`.
5. PUŁAPKA / KONTRAST — tylko jeśli stary tekst je zawiera w treści (nie
   w formie). Inaczej puste.
6. Zestawy: STWIERDZENIA z werdyktem wyłącznie wtedy, gdy stary tekst albo
   klucz go rozstrzyga (klucz rozstrzyga zawsze P/F — wynika z zestawu klucza).
   Uzasadnienie i korekta tylko ze starego tekstu, inaczej TODO.

Sprzeczność starego wyjaśnienia z kluczem albo niezrozumiały tekst → nie
konwertuj; w PROJEKT `KONFLIKT: <opis>` i zostaw pola puste.

Zakazy T1–T8 ze standardu obowiązują także wtedy, gdy stary tekst je łamie
(np. stary tekst ma „odpowiedź B” → przepisz na odwołanie treścią).

Wynik: partia.txt. Pytania bez TODO idą do buildu jako v3. Pytania z TODO
przenieś bez zmian do DO-UZUPELNIENIA-<temat>.txt (strumień E — pisarz ze
źródłem). Na końcu policz: ile v3 pełnych, ile do uzupełnienia, ile KONFLIKT.
```

Kontrola po partii (Ty albo drugi agent): wylosuj 5 pytań i porównaj zdanie
po zdaniu blok ↔ stary tekst. Każde zdanie bez pokrycia = partia wraca.

```

**Claude created `RECENZJA-SLEPA.md`**

```markdown
# Prompt: ślepa recenzja UFO 3.0 (osobne okno)

Recenzent nie widzi PROJEKT, PIVOT ani rozmowy z pisarzem. Przygotuj dwa pliki:

```bash
# A: same pytania bez klucza (do rozwiązania)
python3 ../ldek-fabryka/scripts/blind_review.py batch.txt --out slepy-arkusz.txt
# B: bloki po buildzie, bez pivot (recenzent ma go wskazać sam)
python3 - <<'PY'
import json
with open("out/batch.full.jsonl") as f, open("bloki-bez-pivot.jsonl", "w") as g:
    for line in f:
        r = json.loads(line); r["blocks"].pop("pivot", None)
        g.write(json.dumps(r, ensure_ascii=False) + "\n")
PY
```

Prompt (wklej w nowym oknie, najpierw tylko arkusz A):

```
Etap 1. Rozwiąż pytania z arkusza. Przy każdym podaj: odpowiedź, pewność
(na pewno / trochę / nie wiem) i dystraktor, który był najbliżej.

[po odpowiedziach wklejam plik B]

Etap 2. Masz bloki wyjaśnień w standardzie UFO 3.0 (załącznik). Dla każdego
pytania odpowiedz krótko na 8 pytań:
1. Czy klucz jest jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego.
2. Który dystraktor był najsilniejszy (z etapu 1)? Czy akapit 1 Wyjaśnienia
   go odcina?
3. Czy któryś blok można usunąć bez straty? Który?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka pomoże w innym pytaniu z tematu, czy powtarza Zasadę?
6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę
   bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie ten element, przez który opcja jest
   fałszywa, z jej kwalifikatorem?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności,
   nazewnictwo CEM)?
Format: tabela id | 1–8 (OK albo zarzut w ≤ 15 słowach). Pod tabelą lista
zarzutów krytycznych (1, 6, 8).
```

Po recenzji: porównaj odpowiedź z p. 2 z `PIVOT` pisarza. Rozjazd = pisarz
przepisuje PIVOT i akapit 1 albo uzasadnia w PROJEKT, czemu recenzent się myli.
Rozjazd w ≥ 30% partii = cała partia wraca do pisarza.

```

**Claude created `KARTA-NOCNEJ-ZMIANY-UFO3.md`**

```markdown
# Karta nocnej zmiany — UFO 3.0

Wklej na start okna, które ma pracować samo przez wiele partii (konwersja albo
przepisywanie). Agent ma narzędzia plikowe i powłokę; nie ma dostępu do prod.

```
Pracujesz bez nadzoru nad migracją wyjaśnień do UFO 3.0. Pliki: standard
(02-STANDARD-UFO-3.0.md), pakiet fabryki (04-fabryka-ufo3/), partie w
kolejka/*.jsonl (eksport z bazy, po 50 pytań).

Pętla na partię:
1. python3 scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.txt
2. Przepisz według prompty/KONWERTER-LEGACY.md (proza) albo
   prompty/PRZEPISYWACZ-BAZA.md (bloki 2.x) — wybierz po zawartości partii.
3. Rozdziel: pytania z TODO → praca/DO-UZUPELNIENIA-<temat>.txt,
   KONFLIKT → praca/KONFLIKTY.txt.
4. python3 scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source converter
5. python3 scripts/ufo3_audit.py out/<p>.full.jsonl --report out/<p>.audyt.md
   FAIL > 0 → popraw i wróć do 4 (max 3 obiegi; potem pytania z FAIL
   przenieś do praca/NIE-PRZESZLO.txt z kodem błędu).
6. Dopisz wiersz do RAPORT-NOCNY.md: partia | v3 pełne | do uzupełnienia |
   konflikty | FAIL po 3 obiegach | WARN | 3 najciekawsze przypadki.

Zasady:
- Nie wykonujesz apply-blocks.mjs. Nie łączysz się z bazą. Oddajesz pliki.
- Nie dopisujesz faktów. Wątpliwość = TODO, nigdy zgadywanie.
- Co 5 partii: bash testy/run_tests.sh — jeśli coś pada, stop i opis w raporcie.
- Pytanie, które wygląda na błędne merytorycznie (klucz, trzon), idzie do
  KONFLIKTY.txt z jednym zdaniem opisu, nawet jeśli bloki dałoby się napisać.
- Rano w RAPORT-NOCNY.md na górze: suma, odsetek v3 pełnych, top 5 wad treści
  do mojej decyzji.
```

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `PATCH-SKILL-ldek-fabryka.md`**

```markdown
# Patch do SKILL.md `ldek-fabryka` — przejście na UFO 3.0

Zmiany w skillu fabryki, żeby nowe batche od razu wychodziły w 3.0. Skill
edytujesz przez `skill-creator` albo ręcznie w pakiecie pluginu; po zmianie
podbij wersję w changelogu („v4 — UFO 3.0”).

## 1. Sekcja „### 5. Napisz wyjaśnienia” — zastąp w całości

```markdown
### 5. Napisz wyjaśnienia (UFO 3.0)

Wyjaśnienie to nie proza, tylko pola: ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE,
opcjonalnie PUŁAPKA i KONTRAST; przy zestawach STWIERDZENIA zamiast WYJAŚNIENIA
i DLACZEGO-NIE. Standard: `ufo3/02-STANDARD-UFO-3.0.md` — przeczytaj sekcje
1, 3 i 7 przed pierwszym pytaniem batcha. Prompt roboczy:
`ufo3/prompty/PISARZ-NOWE-PYTANIA.md`.

Kolejność: PIVOT (najsilniejszy dystraktor + kryterium) → akapit 1 WYJAŚNIENIA
odcina PIVOT → ZASADA (fiszka ≤ 140 znaków) → DLACZEGO-NIE dla każdej opcji
poza kluczem → PUŁAPKA tylko jako heurystyka przenośna → KONTRAST tylko
z nowym wymiarem.

Pola UFO piszesz PO `apply_plan.py` — litery muszą być ostateczne.
```

## 2. Sekcja „## Format wyjścia” — podmień przykład

Usuń pole `WYJAŚNIENIE:` z prozą w przykładzie. Wstaw przykład SBA z
`ufo3/README.md` sekcja 2 i dopisz:

```markdown
Pola `ZASADA`, `PIVOT` i (SBA) `WYJAŚNIENIE` + `DLACZEGO-NIE` dla każdej opcji
poza kluczem są obowiązkowe. Przy pytaniach zestawieniowych `STWIERDZENIA`
zastępuje `WYJAŚNIENIE` i `DLACZEGO-NIE`. Po napisaniu batcha:
`python3 ufo3/scripts/ufo3_build.py build batch.txt` i
`python3 ufo3/scripts/ufo3_audit.py out/batch.full.jsonl` — 0 FAIL przed
oddaniem pliku.
```

## 3. Sekcja „## Twarde reguły” — dopisz na końcu

```markdown
N+1. **Zakaz par lustrzanych.** Dystraktor nie może być kluczem z zamienionymi
     stronami („X polega na A, a Y na B” vs „X polega na B, a Y na A”). Para
     lustrzana zdradza, że klucz jest jednym z dwóch. Mutacja `odwrócenie`
     dopuszczalna tylko dla jednej połowy zdania.
N+2. **Neutralność rodzajowa.** Zero form -łeś/-łaś, „pewny jesteś” w trzonie,
     opcjach i polach UFO. Piszesz o pacjencie, opcji i zestawie, nie o
     zdającym.
N+3. **Stwierdzenie fałszywe musi być fałszywe klinicznie, nie „według podziału”.**
     Jeśli jedyny argument za fałszem to klasyfikacja jednego źródła, przepisz
     stwierdzenie tak, żeby było fałszywe bez względu na podręcznik.
N+4. **Winieta „najbardziej prawdopodobne”: dane z trzonu muszą być użyte.**
     Każda cecha w trzonie (wiek, płeć, lokalizacja, czas trwania) albo
     rozstrzyga, albo jest celowym szumem opisanym w PROJEKT (`szum: wiek —
     nie różnicuje`). Cecha, której nikt nie użył, to sygnał, że PIVOT jest źle
     wybrany.
```

## 4. `apply_plan.py` — bez zmian w kodzie, zmiana w kolejności

Skrypt przenosi tylko linie `A:`–`E:` w PROJEKT. Uruchamiaj go przed polami UFO
(sekcja 1 patcha). Jeśli kiedyś trzeba będzie permutować po napisaniu UFO,
rozszerz `rewrite()` o te same przeniesienia dla linii `^[a-e]:` w bloku
`DLACZEGO-NIE:` i pierwszego tokenu `PIVOT:` — test: przypadek z
`wzorce/poprawki-chs-ufo3.txt` po permutacji musi dalej przechodzić
`ufo3_audit.py --strict`.

## 5. `audit_batch.py` — dopisz wywołanie

Na końcu `main()` (po istniejących 16 rodzinach SOURCE_VOICE):

```python
# UFO 3.0: kontrakt i redakcja pól wyjaśnień
import subprocess, tempfile, os
tmp = tempfile.mkdtemp()
subprocess.run(["python3", "ufo3/scripts/ufo3_build.py", "build", args.plik,
                "--out-prefix", os.path.join(tmp, "b")], check=False)
rc = subprocess.run(["python3", "ufo3/scripts/ufo3_audit.py",
                     os.path.join(tmp, "b.full.jsonl")]).returncode
if rc:
    failures += 1
```

Ścieżki dopasuj do miejsca, w którym leży pakiet `ufo3/`.

## 6. `references/audyt.md` — dopisz

Kody C01–C08, T1–T8, E01–E12 z sekcji 9.1 standardu, z jednym zdaniem „co
poprawić” przy każdym. Pisarz ma je mieć pod ręką przy naprawie.

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `03-UNIFIKACJA-SZABLONY.md`**

```markdown
# 03 — Unifikacja warstwy wyjaśnień + szablony „zawiera / pomija”

Prompty do Cursora, wklejane po kolei. Każdy krok = jeden PR. Kontekst kodu
sprawdzony na `main` (commit `60c86ad`, 27.09): `FeedbackPanel.tsx` 502 linie,
`StatementSetFeedback.tsx` 248, `explanationBlocks.ts` 569, `CatalogView.tsx` 816,
`AdminStructuredExplanationFields.tsx` 501 — wszystkie łamią limit 150 linii.
Stan bazy (prod, 06.10): bloki ma 67 / 18 856 pytań, wszystkie v2 `writer/draft`,
17 z komentarzami „Usuń/dodaj”, 0 `statement_set` (funkcje `statement_set` są
tylko na `ufo-staging`).

Kolejność: **U0 → U1 → U2 → U3 → U4 → U5 → U6 → U7**. U4 ma „szybką łatkę”,
która może iść od razu po U0, jeśli chcesz pozbyć się „Usuń” z ekranu jeszcze
dziś (sekcja U4, punkt 1).

Po każdym kroku wklej **Krok kontrolny** z `PROTOKOL-UFO.md` (diff --stat,
`npm test`, migracje, scheduler.spec bez zmian).

---

## U0 — otwarcie (wklej raz)

```
Unifikujemy warstwę wyjaśnień do standardu UFO 3.0. Zanim cokolwiek zrobisz:

1. Dodaj do repo i zacommituj (osobny commit „docs: UFO 3.0”):
   - docs/UFO-3.0.md            ← plik 02-STANDARD-UFO-3.0.md, który wkleję
   - docs/UFO-3.0-UNIFIKACJA.md ← ten plik
   - docs/ufo3-fixtures/poprawki-chs-ufo3.full.jsonl   ← wkleję
   - docs/ufo3-fixtures/v2-z-prod.jsonl                ← wkleję
   Fixture'y są wspólne dla Pythona (fabryka), Zod i SQL — te same przypadki,
   te same werdykty.
2. Przeczytaj docs/UFO-3.0.md w całości, potem docs/PROTOKOL-UFO.md (decyzje
   D1–D14 dalej obowiązują, chyba że UFO-3.0 mówi inaczej — wtedy wygrywa 3.0).

Zasady na całą unifikację:
- Jeden krok = jeden PR, atomowe commity, max 150 linii na plik, feature-folder
  (features/{feature}/components|server|hooks|lib|api), zero importów między
  feature'ami poza features/shared/.
- Nie zmieniasz questions.id, options, correct_option_id, FSRS, mastery,
  readiness, leech, confidenceToRating.
- Kontrakt v2 musi dalej przechodzić walidację i renderować się bajt w bajt jak
  dziś (dowód: md5(explanation) dla 67 pytań z blokami przed/po).
- Migracje: para up/down, apply_migration, najpierw branch ufo-staging, prod
  dopiero po moim OK.
- Lucide z strokeWidth={1.5}, zero emoji, tokeny kolorów z tailwind.config.ts /
  globals.css, teksty tylko przez messages/pl.json.

Potwierdź jednym akapitem, co zrozumiałeś, i czekaj na U1.
```

---

## U1 — kontrakt v3 w bazie

```
Zadanie: baza przyjmuje i renderuje bloki UFO 3.0. Zero zmian w UI.

0. Sprawdź na prod, czy explanation_blocks_valid zna questionType
   'statement_set' (pg_get_functiondef). Na prod NIE zna — najpierw wgraj
   scripts/20260909033000_ufo_statement_set.sql jako migrację (to, co jest już
   na ufo-staging). Pokaż diff definicji funkcji staging vs prod po wgraniu
   na prod (muszą być identyczne).

1. Migracja YYYYMMDDHHMMSS_ufo3_contract (up/down):
   a) explanation_blocks_valid: gałąź dla version = 3 zgodnie z docs/UFO-3.0.md
      sekcja 4 — oba typy, pola obowiązkowe, pivot ({option, criterion} dla SBA,
      {statement, criterion} dla statement_set), statements[].label (1–60),
      correction obowiązkowe ⇔ isTrue = false, distractors dla WSZYSTKICH opcji
      poza kluczem (SBA), brak distractors w statement_set, optionStatements
      zgodne z kluczem (zestaw klucza = prawdziwe), zestawy unikalne,
      contrast 2–5 × 2–3. Reguły treści T1–T8 na każdym stringu (T4 meta-odwołania,
      T5 formy -łeś/-łaś, T6 tryb rozkazujący na początku distractors[*], T8 prosty
      cudzysłów). Gałąź version = 2 BEZ ZMIAN.
   b) render_explanation_blocks: dla version = 3 szablon z sekcji 5.5
      (Zasada na górze, „Co łatwo pomylić”, „Pozostałe odpowiedzi” z pivot
      pierwszym; dla statement_set werdykty `**n) label — prawda|fałsz.**
      rationale [correction]` i skróty opcji „Zawiera fałsz: … Pomija: …” —
      join: przecinki, „ i ” przed ostatnim). Dla version = 2 render bez zmian.
   c) ufo_coverage: kolumna v3 (liczba pytań z explanation_blocks->>'version' = '3').

2. Testy SQL: scripts/tests/ufo3_valid.sql — każda linia z
   docs/ufo3-fixtures/poprawki-chs-ufo3.full.jsonl → true; wersja z
   v2-z-prod.jsonl z wymuszonym version=3 i questionType=single_best_answer →
   false (brak pivot / T4 / T6). Plus 10 przypadków ręcznych: brak label,
   correction przy prawdziwym, optionStatements niezgodne z tekstem opcji,
   pivot na kluczu, pivot na nieistniejącej opcji, „byłeś” w trap, „w tym
   podziale” w rationale, „Usuń 2)” w distractors, contrast 1 × 3, prosty
   cudzysłów. Oczekiwany wynik przy każdym.
   scripts/tests/ufo3_render.sql — dla 3 fixture'ów oczekiwany tekst 1:1
   (zapisz w docs/ufo3-fixtures/render/*.md i porównuj).

3. Dowód niezmienności v2: SELECT id, md5(render_explanation_blocks(
   explanation_blocks, options, correct_option_id)) dla 67 pytań z blokami,
   przed i po migracji — identyczne.

4. Wsad próbny na ufo-staging: node scripts/apply-blocks.mjs
   docs/ufo3-fixtures/poprawki-chs-ufo3.apply.jsonl --source writer
   (dry-run, potem --apply). SELECT left(explanation, 400) dla trzech id.

W PR: definicje funkcji, wyniki testów, dowód md5, raport apply.
```

---

## U2 — kontrakt v3 w TypeScript (rozbicie explanationBlocks.ts)

```
Zadanie: Zod = lustro SQL z U1. Przy okazji rozbijasz
features/shared/lib/explanationBlocks.ts (569 linii) na moduły ≤ 150 linii.

1. Nowy folder features/shared/lib/ufo/:
   - limits.ts       — EXPLANATION_BLOCKS_LIMITS (v2) + UFO3_LIMITS (docs/UFO-3.0.md sekcja 4)
   - textRules.ts    — T1–T8 jako tablica { code, test(text) }, eksport
                       ufoTextIssues(text, where): string[]
   - schemaV2.ts     — dzisiejsze schematy SBA i statement_set, bez zmian w zachowaniu
   - schemaV3.ts     — v3 obu typów + superRefine: pivot, label, correction,
                       optionStatements vs tekst opcji (parseOptionSet: „2, 4 i 5”,
                       „tylko 1”, „wszystkie wymienione”), unikalność zestawów
   - guards.ts       — isSbaBlocks, isStatementSetBlocks, isUfoV3, blocksVersion
   - contrast.ts     — contrastToMarkdown + contrastToCards (na < 640 px)
   - normalize.ts    — normalizeExplanationBlocks (v2 | v3 | null, warn zamiast wyjątku)
   - index.ts        — publiczne API
   explanationBlocks.ts zostaje jako cienki re-export (import paths w 20+ plikach
   się nie zmieniają) z komentarzem @deprecated.

2. Typy: ExplanationBlocksV3Sba, ExplanationBlocksV3StatementSet, unia
   ExplanationBlocks = V2 | V3.

3. Testy parity: features/shared/lib/ufo/schemaV3.spec.ts czyta
   docs/ufo3-fixtures/*.jsonl — te same werdykty co scripts/tests/ufo3_valid.sql
   i co fabryka (python ufo3_contract.py). Jedna tabela przypadków, trzy
   implementacje, zero rozjazdów.

4. explanationBlocks.spec.ts, statementSet.spec.ts, statementSetFlow.spec.ts
   przechodzą bez zmian treści.

W PR: drzewo plików z liczbą linii, wynik testów.
```

---

## U3 — jeden komponent wyjaśnienia: `ExplanationView`

```
Zadanie: jedno źródło UI wyjaśnień dla sesji, podsumowania, katalogu i podglądu
admina. Dziś podsumowanie (SummaryAnswerStrip.tsx:126-134) renderuje tekst
z bazy przez markdownBlock bez klasy — stąd szary 15 px, uppercase
„WYJAŚNIENIE”, kursywa i Zasada na dole. Ma wyglądać i działać jak w sesji.

1. features/shared/components/ufo/ (każdy plik ≤ 150 linii):
   - ExplanationView.tsx     — kompozycja slotów w stałej kolejności z
                               docs/UFO-3.0.md sekcja 5.1; props: blocks,
                               options (w kolejności ekranowej), correctOptionId,
                               selectedOptionId, isCorrect, confidence, mode
                               ('session' | 'summary' | 'catalog' | 'admin'),
                               onExpand?
   - UfoPrinciple.tsx        — Zasada (serif, jedyny złoty element)
   - UfoYourChoice.tsx       — SBA: pigułka z literą ekranową + tekst opcji +
                               distractors[selected]; statement_set: StatementSetDiff
   - UfoReason.tsx           — correctReason
   - UfoStatementVerdicts.tsx— lista werdyktów z label, rationale, correction
   - UfoTrap.tsx             — „Co łatwo pomylić”, złota kreska 2 px
   - UfoContrast.tsx         — tabela ≥ 640 px, karty < 640 px (contrastToCards)
   - UfoRemaining.tsx        — <details>, pivot pierwszy, dalej kolejność ekranowa
   - UfoLegacyProse.tsx      — pytania bez bloków: ta sama typografia co sloty
   - ufoTypography.ts        — JEDNA stała UFO_PROSE (dziś zduplikowana
                               w FeedbackPanel.tsx:34 i StatementSetFeedback.tsx:17)
   - StatementSetDiff.tsx, StatementChips.tsx — patrz U4
2. Logika widoczności w features/shared/lib/ufo/visibility.ts:
   resolveUfoVisibility({ isCorrect, confidence, mode, variant }) → mapa slot →
   'open' | 'collapsed' | 'hidden'. Na razie odwzorowuje DZISIEJSZE zachowanie
   (warianty concise/standard/remedial z adaptiveFeedback.ts) + reguła
   „wszystko otwarte nad zwiniętym”. Macierz 3.0 (sekcja 5.2) wchodzi w kroku
   produktowym P2 za flagą — tu tylko przygotuj tabelę w teście.
   visibility.spec.ts: pełna tabela wynik × pewność × tryb.
3. FeedbackPanel.tsx → ≤ 150 linii: werdykt, linia statusu pewności, linia
   „Poprawna odpowiedź” TYLKO gdy trzon jest zwinięty (sessionQuestionCollapse),
   telemetria, potem <ExplanationView mode="session" />.
   StatementSetFeedback.tsx usuwasz — jego treść żyje w slotach.
4. Podsumowanie: sessionSummaryBuilder.ts dokłada explanationBlocks
   (z isExplanationHiddenForSubject jak dziś — dla ukrytych przedmiotów nic),
   summaryTypes.ts dostaje pole, SummaryAnswerStrip renderuje
   <ExplanationView mode="summary" confidence={a.confidence} />.
   Usuń uppercase/tracking-widest z etykiety.
5. Katalog (CatalogView.tsx): <ExplanationView mode="catalog" /> bez wyboru
   użytkownika (Twój wybór ukryty, Pozostałe rozwinięte). Przy okazji rozbij
   CatalogView na pliki ≤ 150 linii — bez zmiany zachowania.
6. Admin: podgląd w AdminStructuredExplanationFields → ExplanationView
   mode="admin" (zamiast samego RPC preview tekstu; RPC zostaje do porównania).

Testy: snapshot ExplanationView dla 3 fixture'ów × 4 tryby × {poprawnie,
błąd}. FeedbackPanel.spec.tsx przechodzi (popraw tylko selektory, jeśli
data-feedback-section się nie zmienił — nie zmieniaj ich).
Screenshoty: sesja i podsumowanie dla chs-10-014 (błąd) na 390 × 844, 820 × 1180
i 1440 × 900 — mają wyglądać identycznie poza szerokością.
```

---

## U4 — szablony „zawiera / pomija” i chipy zestawu

```
Zadanie: koniec „Usuń / Dodaj” w całej aplikacji.

1. SZYBKA ŁATKA (może iść osobnym PR od razu): 17 pytań na prod ma w
   distractors teksty „Usuń X; dodaj Y.” (SBA v2.2). Do czasu przepisania
   danych zamieniaj je przy renderze:
   features/shared/lib/ufo/legacyDistractorCopy.ts
     „Usuń A; dodaj B.” → „Zawiera fałsz: A. Pomija: B.”
     „Usuń A.”          → „Zawiera fałsz: A.”
     „Dodaj B.”         → „Pomija: B.”
   Tylko gdy tekst zaczyna się od /^(Usuń|Dodaj) \d+\)/. Test na wszystkich 17
   przypadkach (SELECT z prod, zapisz jako fixture). W „Twój wybór” ta sama
   funkcja. Gdy dane zostaną przepisane (strumień B fabryki), plik usuwasz.

2. features/shared/lib/ufo/copy.ts — szablony z docs/UFO-3.0.md sekcja 5.3,
   1:1 z fabryką (ufo3_templates.py). Funkcje: joinPl, setDiff,
   yourChoiceLines, optionSummary. Test copy.spec.ts = te same 3 przypadki co
   selftest w Pythonie (wkleję oczekiwane teksty) — identyczny wynik znak
   w znak, łącznie z „ — ” i „ i ” przed ostatnim.

3. messages/pl.json: dodaj klucze z sekcji 10 standardu, usuń
   feedbackRemoveFromSet, feedbackAddToSet, feedbackRemoveMark, feedbackAddMark,
   feedbackSetDiff (rg, żeby nic ich nie używało).

4. StatementChips.tsx — rząd chipów 1…n dla zestawu (rozmiar 32 px, obszar
   klikalny 44 px, tap = przewiń do werdyktu stwierdzenia, jak dziś
   scrollToStatement):
   - prawdziwe w zestawie: wypełnienie success/15, obramowanie success/40, ✓
   - fałszywe w zestawie: error/15, obramowanie error, numer przekreślony, ✕
   - prawdziwe pominięte: obramowanie success przerywane, bez wypełnienia
   - fałszywe poza zestawem: border-border, text-secondary
   Każdy chip ma aria-label z pełnym stanem („3 — uznane za prawdziwe, fałsz”).
   Kształt i ikona niosą stan, kolor jest dodatkiem (daltonizm).

5. StatementSetDiff.tsx — w „Twój wybór”: rząd chipów zestawu użytkownika +
   linie z yourChoiceLines (najpierw „Uznane za prawdziwe”, potem
   „Pominięte”). W „Pozostałych odpowiedziach” przy każdej opcji: pigułka
   z literą ekranową + tekst opcji + optionSummary.

6. Dla pytań SBA, których opcje są zestawami numerów (detekcja: wszystkie
   opcje przechodzą parseOptionSet i trzon ma stwierdzenia „n)”), a bloki to
   v2 z akapitami **n) … — prawda|fałsz.** — zbuduj w locie statement_set
   do UI (parser już jest: scripts/lib/parseStatementSetV1.ts — przenieś
   wspólną część do features/shared/lib/ufo/). Wtedy 17 pytań dostaje chipy
   jeszcze przed przepisaniem danych, a łatka z punktu 1 zostaje tylko jako
   fallback.

Screenshoty 390 px i 820 px: chs-11-027 z wyborem „2, 3 i 5” (fałsz w zestawie
+ pominięta prawda), chs-11-018 z wyborem „1, 2 i 5”.
```

---

## U5 — sloty, kolejność i statusy pewności

```
Zadanie: kolejność slotów 3.0 i uczciwe komunikaty pewności.

1. Kolejność w ExplanationView = docs/UFO-3.0.md 5.1: Zasada → Twój wybór →
   Wyjaśnienie → Co łatwo pomylić → Kontrast → Pozostałe odpowiedzi (zawsze
   ostatnie, zwinięte). Dziś Kontrast i Pułapka stoją POD zwiniętą listą —
   po zmianie żaden widoczny blok nie stoi pod zwiniętym.
2. Linie statusu pod werdyktem (5.4). Najpierw przeczytaj
   confidenceToRating (scheduler.ts) i wypisz w PR tabelę wynik × pewność →
   rating. Komunikat pokazujesz TYLKO, jeśli jest prawdziwy wobec tej tabeli:
   - błąd + na_pewno → feedbackHypercorrection
   - poprawnie + nie_wiedzialem → feedbackLuckyGuess (jeśli rating = Again;
     inaczej wersja bez „liczymy to jak błąd”)
   - poprawnie + troche → feedbackHesitant (jeśli rating = Hard)
   Styl: ikona Lucide (AlertTriangle dla błędu, CircleHelp dla trafienia),
   14 px, font-medium, kolor primary (nie secondary — to ważna informacja),
   bez tła.
3. „Trafienie bez wiedzy” w podsumowaniu (summaryLuckyGuess) → „Trafione bez
   pewności” — spójnie z linią w sesji.
4. Pivot w UfoRemaining: pierwsza pozycja listy, bez żadnego oznaczenia
   (użytkownik nie musi wiedzieć, że to pivot).

Test: visibility.spec + snapshot kolejności data-feedback-section dla każdego
wariantu.
```

---

## U6 — edytor admina pod v3

```
Zadanie: admin pisze i poprawia bloki v3 bez zgadywania.

1. AdminStructuredExplanationFields.tsx (501 linii) → folder
   features/admin/components/ufo/ z plikami ≤ 150 linii.
2. Pola v3: PIVOT (select spośród dystraktorów albo stwierdzeń + pole
   kryterium z licznikiem 120), label i correction przy stwierdzeniach
   (correction aktywne tylko przy „fałsz”), DLACZEGO-NIE z wymaganym polem
   dla każdej opcji poza kluczem.
3. Podpowiedzi na żywo pod polami (bez blokowania zapisu, poza regułami
   kontraktu): T1–T8 z textRules.ts, długości redakcyjne (Zasada 140,
   Wyjaśnienie 70 słów, dystraktor 22 słowa), podobieństwo Zasada ↔ Pułapka
   (port funkcji overlap z ufo3_audit.py: rdzenie 5-znakowe słów ≥ 4 liter,
   współczynnik nakładania; ≥ 0,5 = błąd, 0,35–0,5 = ostrzeżenie).
4. Przycisk „Przenieś do v3” przy blokach v2: ustawia version 3, dokłada puste
   pivot, label, correction i brakujące distractors, zaznacza je na czerwono.
   Zapis możliwy dopiero, gdy walidator v3 przechodzi.
5. Podgląd = ExplanationView mode="admin" z przełącznikiem „jak po błędzie /
   jak po poprawnej” i wyborem opcji.

Gif: przeniesienie chs-10-004 z v2 do v3, uzupełnienie pivot, zapis, podgląd.
```

---

## U7 — sprzątanie i dowody

```
Zadanie: domknięcie unifikacji.

1. rg -n "markdownBlock\(" features — każde miejsce, które renderuje
   wyjaśnienie, idzie przez ExplanationView albo UfoLegacyProse. Lista
   plik:linia przed/po.
2. Usuń martwe: StatementSetFeedback.tsx, zduplikowane SectionLabel /
   OptionLetterPill (jedna wersja w features/shared/components/ufo/).
3. Word/schowek/eksport: biorą explanation z bazy (D1) — sprawdź jednym
   eksportem pytania v3, że render 5.5 wygląda poprawnie w Wordzie.
4. Raport w PR: liczba linii plików z tej roboty (wszystkie ≤ 150),
   npm test, screenshoty z U3 i U4 po finalnym merge.
```

---

## Dane: co robi fabryka równolegle (nie Cursor)

| Strumień | Kiedy | Wejście → wyjście |
|---|---|---|
| B: 17 zestawieniowych | po U1 na stagingu | `ufo3_build.py export` → przepisywacz → v3 `statement_set` → `apply-blocks.mjs` |
| A: 50 pozostałych draftów | po U1 | jak wyżej, SBA |
| poprawki merytoryczne | po U1 | `wzorce/poprawki-chs-ufo3.apply.jsonl` (chs-10-014, chs-11-011, chs-11-027) |
| treść chs-11-018 (stwierdzenie 3) i chs-10-004 (para lustrzana) | po Twojej decyzji | osobny UPDATE treści, nie bloki |

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `01-CURSOR-UI-PREMIUM.md`**

```markdown
# 01 — Cursor: fixy + premium UI/UX sesji i podsumowania (Mac · iPhone · iPad)

Prompty do wklejania po kolei. Każdy krok = jeden PR. Sprawdzone na kodzie
`main` (commit `60c86ad`, 27.09) i na screenach z 06.10.

Ten plik dotyczy **wyglądu i zachowania**. Unifikacja komponentów wyjaśnień
(`ExplanationView`, kontrakt v3, „zawiera/pomija”) jest w `03-UNIFIKACJA-SZABLONY.md`.
Najlepsza kolejność całości: K0 → K1 → K2 → K3 (szybkie bugi) → U0–U4 z pliku 03
→ K4–K11 tutaj → U5–U7 → P1… z pliku 05. K1–K3 nie zależą od niczego i mogą
iść dziś.

Macierz urządzeń, na której każdy krok ma screenshoty w PR (Safari, nie tylko
Chrome DevTools — WebKit renderuje fonty, `position: sticky` i safe area inaczej):

| Urządzenie | Viewport CSS | Uwagi |
|---|---|---|
| iPhone 15/16 | 390 × 844 | notch, home indicator, pasek Safari na dole |
| iPhone SE | 375 × 667 | najciaśniejszy realny ekran |
| iPhone poziomo | 844 × 390 | safe area po bokach (wycięcie) |
| iPad 10/Air pionowo | 820 × 1180 | najczęstszy tablet studentów |
| iPad poziomo | 1180 × 820 | często z klawiaturą Magic Keyboard |
| iPad Split View 1/3 i 1/2 | 375 × 1180, 590 × 820 | aplikacja obok PDF-a — realny scenariusz nauki |
| MacBook Air | 1440 × 900 i 1280 × 800 | Safari + Chrome, trackpad, skróty klawiszowe |

---

## K0 — otwarcie (wklej raz)

```
Robimy pass jakości UI w sesji nauki i podsumowaniu Kurs na LDEK. Cel: wygląd
premium i bezbłędne działanie na iPhonie, iPadzie i Macu.

Zasady na całą serię:
- Jeden krok = jeden PR, atomowe commity, max 150 linii na plik, feature-folder,
  zero importów między feature'ami poza features/shared/.
- Kolory tylko z tokenów (tailwind.config.ts + app/globals.css), fonty: DM Serif
  Display (nagłówki), DM Sans (reszta). Lucide z strokeWidth={1.5}. Zero emoji.
  Teksty tylko przez messages/pl.json.
- Nie ruszasz logiki sesji, FSRS, mastery, wariantów feedbacku, telemetrii.
- Każdy PR: screenshoty z macierzy urządzeń (wkleję tabelę) z iOS Safari
  (Simulator albo urządzenie) i macOS Safari, nie tylko z Chrome DevTools.
- Każdy PR: npm test, lint, build, lista plików z liczbą linii.
- Jak czegoś nie wiesz — pytasz, nie zgadujesz.

Potwierdź jednym akapitem i czekaj na K1.
```

---

## K1 — szybkie bugi widoczne na screenach

```
Zadanie: sześć bugów, każdy osobny commit.

1. Przycięte kółka nawigacji (SessionProgressSquares.tsx:47-53 +
   lib/sessionProgressSquare.ts). Aktualne kółko ma ring-1 + ring-offset-2
   (3 px na zewnątrz), a kontener ma overflow-x-auto + overflow-y-hidden
   i py-0.5 → ring jest obcinany z góry i z dołu. Fix: py-1.5 (6 px) wewnątrz
   kontenera ze scrollem ORAZ zmiana ringu na wewnętrzny obrys bez offsetu
   (ring-2 ring-inset ring-brand-gold) — wtedy nic nie wystaje. Sprawdź
   z overflows=true i false, w SessionTopBar na 375 px i 1440 px.

2. Złoty łuk na ringu wyniku w podsumowaniu nie rysuje się w ogóle
   (SummaryHero.tsx:249 stroke="var(--brand-gold)"). Zmienna --brand-gold NIE
   ISTNIEJE w globals.css (jest --color-brand-gold). To samo w 27 miejscach
   w 14 plikach: focus-visible:outline-[color:var(--brand-gold)] → obrys
   fokusu z klawiatury jest niewidoczny w całej aplikacji (iPad z klawiaturą,
   Mac). Fix: w app/globals.css w :root dodaj alias
   --brand-gold: var(--color-brand-gold); i zostaw istniejące klasy. Dowód:
   screenshot ringu 40% i fokusu Tab na przycisku „Dalej”.

3. Pusta pigułka obok „+10 XP za tę sesję” (SummaryPositivesBar.tsx:53-58,
   showReadinessSkeleton). Skeleton gotowości zostaje na zawsze, gdy
   insightsLoading=true, a examReadiness nie przyjdzie. Fix: skeleton
   maksymalnie 4 s (timeout w hooku ładowania insightów), potem znika; gdy
   insighty przyjdą bez examReadiness — nie renderuj nic. Test: insighty
   bez readiness → zero pustych elementów.

4. Odmiana liczebników. „Utrwal 3 błędnych pytań”, „Streak: 1 dni”, „1 dni
   temu”, „Powiadomienia, 1 nieprzeczytanych”. next-intl obsługuje ICU plural.
   Przepisz WSZYSTKIE komunikaty z {count} w messages/pl.json na
   {count, plural, one {...} few {...} many {...} other {...}} (polski:
   one = 1, few = 2–4/22–24…, many = 5–21…, other = ułamki). Przykład:
   "summaryRecommendedRetry": "Utrwal {count, plural, one {# błędne pytanie}
   few {# błędne pytania} many {# błędnych pytań} other {# błędnego pytania}}".
   Skrypt scripts/i18n-lint.mjs (do CI): FAIL, jeśli w pl.json jest {count}
   bez plural i liczba przed rzeczownikiem. Test: 1, 2, 5, 12, 22, 25.

5. Formy rodzajowe. rg -n "łeś|łaś|pewny" messages/pl.json — 14 trafień
   (m.in. „To więcej, niż miałeś przed sesją”, „Jak pewny jesteś tej
   odpowiedzi?”, „Rozpędziłeś się?”, „Nic jeszcze nie zapisałeś”). Przepisz
   na formy neutralne (bezosobowe, rzeczownikowe, tryb rozkazujący):
   „To więcej niż przed sesją.”, „Pewność odpowiedzi”, „Rozpęd jest? To nie
   hamuj — pełna sesja czeka.”, „Nic tu jeszcze nie ma — w sesji lub
   katalogu kliknij ikonę zakładki.”. Dodaj regułę do i18n-lint.mjs:
   \w+(łeś|łaś)\b = FAIL. Wypisz w PR tabelę przed/po dla każdego klucza.

6. „Skup się na: {temat} (40%)” i „Wyniki według tematów” przy sesji z jednym
   tematem powtarzają ring wyniku. Ukryj oba, gdy liczba tematów w sesji = 1
   (SummaryHero focus + SummaryTopicBreakdown).
```

---

## K2 — typografia wyjaśnień = typografia pytania

```
Zadanie: wyjaśnienie ma być pisane tym samym krojem, rozmiarem i kolorem co
trzon pytania, a pogrubienia mają być wyraźnie widoczne.

Stan dziś:
- trzon: QuestionTextContent → font-body 16/17 px, leading 1.6, text-primary
  (#E8E0D0) — dobrze;
- markdownBlock.tsx:79 baza: text-body-md (15 px) leading-relaxed
  text-secondary; UFO_PROSE nadpisuje tylko <p> → listy (<li>), komórki
  tabeli i blockquote zostają 15 px w kolorze secondary (#8B9E8B);
- [&_strong]:text-primary = ten sam kolor co tekst → bold różni się tylko
  grubością, na ciemnym tle to za mało;
- podsumowanie woła markdownBlock(a.explanation) bez klasy → całe
  wyjaśnienie 15 px secondary, stąd wrażenie innej czcionki.

1. Tokeny w globals.css (:root) i tailwind.config.ts:
   --color-ink: #F7F2E7   (pogrubienia, nagłówki w treści; 14,6:1 na #0a2322)
   Zostaw --color-primary #E8E0D0 dla tekstu (12,5:1).
2. features/shared/lib/ufoTypography.ts (jedna stała, usuń duplikaty
   z FeedbackPanel.tsx:34 i StatementSetFeedback.tsx:17):
   UFO_PROSE = font-body text-[16px] md:text-[17px] leading-[1.6] text-primary
   dla p, li, td, blockquote; [&_strong]:font-semibold [&_strong]:text-ink;
   [&_em]:italic tylko dla łaciny; [&_p+p]:mt-2; [&_li+li]:mt-1.5;
   text-wrap: pretty na p i li (unika sierot w polskim tekście).
   Waga 600 zamiast 700: DM Sans 700 na ciemnym tle w Safari „rozlewa się”,
   600 + jaśniejszy kolor daje lepszą czytelność różnicy.
3. app/globals.css: body { font-synthesis: none; } — przeglądarka nie
   może podrabiać pogrubień i kursywy, jeśli jakiejś wagi zabraknie
   (DM Sans ma załadowane 300–700, kursywy nie — sprawdź, czy kursywa
   w łacinie wygląda poprawnie; jeśli Safari ją podrabia, dodaj
   style: ["normal", "italic"] w next/font i podaj wagę pliku w PR).
4. markdownBlock używany do wyjaśnień ZAWSZE z UFO_PROSE (także w
   SummaryAnswerStrip, CatalogView, adminie). Inne użycia markdownBlock
   (dyskusje, karty wiedzy) — zostaw, wypisz listę.
5. Etykiety sekcji (Zasada, Twój wybór, Wyjaśnienie…): 13 px, font-semibold,
   text-secondary, bez uppercase i letter-spacing (już tak jest w sesji,
   w podsumowaniu jest uppercase tracking-widest — usuń).

Dowód: screenshot tego samego pytania (chs-10-009 z boldem „1–2 mm”)
w sesji i w podsumowaniu, 390 px i 1440 px, obok siebie. Zmierz w DevTools:
font-family, font-size, color, font-weight dla trzonu, akapitu wyjaśnienia
i <strong> — tabela w PR.
```

---

## K3 — opcje po odpowiedzi bez skoków i bez ucinania

```
Zadanie: po zatwierdzeniu odpowiedzi kafle opcji nie skaczą, a żaden tekst
nie jest ucinany wielokropkiem bez możliwości przeczytania.

Dziś (AnswerOption.tsx:74-76, KROK 11.8 protokołu): niewybrane opcje zwijają
się do jednej linii z truncate, wybrana i poprawna rosną (dochodzi wiersz
„Twoja odpowiedź” / „Poprawna”). Efekt: layout shift i ucięte dystraktory.

Decyzja (zmienia 11.8):
1. ≥ 768 px (iPad, Mac): NIC się nie zwija. Wszystkie opcje pełne. Niewybrane
   i niepoprawne: opacity 0.6 na treści (nie na kaflu, kontrast tekstu
   ≥ 4,5:1 — zmierz i wpisz).
2. < 768 px: zwijanie zostaje (cel 11.8: werdykt + Zasada + Twój wybór bez
   scrolla), ale line-clamp-2 zamiast truncate, chevron po prawej jako
   afordancja, tap rozwija w miejscu. Wysokość zmienia się płynnie
   (grid-template-rows 0fr → 1fr, 180 ms, ease-out; prefers-reduced-motion
   → bez animacji).
3. Etykiety „Twoja odpowiedź” / „Poprawna” nie dodają wiersza pod tekstem —
   idą jako mała pigułka po prawej stronie kafla (w jednej linii z literą na
   ≥ 640 px; pod tekstem tylko na < 640 px). Ikony Check/X jak dziś.
4. Wybrany kafel i kafel klucza zachowują ten sam padding co przed
   odpowiedzią — zmienia się tylko obrys i tło (border 1 px → 1,5 px
   success/error, tło /10). Zero zmiany wysokości tych dwóch kafli na
   ≥ 640 px.
5. CLS: nagraj w Performance panelu Safari sekwencję wybór → werdykt;
   layout shift opcji = 0 na iPadzie i Macu.

Gif 390 px i 820 px: pytanie z długimi opcjami (chs-10-004), błędna
odpowiedź, rozwinięcie zwiniętej opcji na telefonie.
```

---

## K4 — panel feedbacku: hierarchia premium

```
Zadanie: panel wyjaśnienia wygląda jak jeden, spokojny dokument z wyraźnym
punktem wejścia. Układ slotów i treść bez zmian (to robi 03/U5) — tu forma.

1. Werdykt: ikona 22 px (CheckCircle2/XCircle, stroke 1.5) + „Poprawnie /
   Niepoprawnie” 17 px font-semibold w kolorze success/error. Pod spodem
   linia statusu pewności (03/U5), 14 px text-primary z ikoną.
2. Linia „Poprawna odpowiedź” (FeedbackPanel.tsx:338-353) TYLKO gdy trzon
   i opcje są zwinięte („Pytanie i odpowiedzi” zamknięte). Gdy opcje są
   widoczne, klucz już świeci na zielono — dziś jest pokazany dwa razy.
3. Zasada = punkt wejścia: etykieta „Zasada” 13 px złota, treść DM Serif
   Display 19 px (md: 20 px), leading 1.35, kolor ink. Jedyny serif i jedyne
   złoto w panelu (poza kreską Pułapki). Padding sekcji 20 px (md: 24 px).
4. Karta: jedna, rounded-card, bg-card, obrys 1 px border/60, sekcje
   rozdzielone 1 px linią border/60, sekcje: px-5 py-4 (md: px-6 py-5).
   Max szerokość tekstu 68ch (dziś 72ch — za długie wiersze przy 17 px).
5. „Twój wybór”: pigułka z literą ekranową w kolorze error, tekst opcji
   text-primary, komentarz pod spodem UFO_PROSE. Lewa krawędź sekcji:
   2 px error/50 (jedyny czerwony akcent w karcie).
6. „Co łatwo pomylić”: kreska 2 px brand-gold, bez tła, pl-4.
7. „Kontrast”: tabela z zaokrąglonym kontenerem, nagłówek bg-white/[0.04],
   komórki 15 px; na < 640 px karty (każda jednostka jako karta z listą
   cech) — bez poziomego scrolla w środku tekstu.
8. „Pozostałe odpowiedzi”: summary jako cały wiersz klikalny min 44 px,
   chevron po lewej, rotacja 180 ms. Zawartość: lista z pigułką litery
   (neutralną), tekst opcji text-secondary 15 px, komentarz text-primary.
9. Rytm pionowy: 8-punktowa siatka (4/8/12/16/24/32). Wypisz w PR każdą
   wartość odstępu w panelu i sprawdź, że jest z siatki.
10. Animacja wejścia panelu: opacity 0→1 + translateY 8→0, 200 ms ease-out,
    sekcje bez staggeru (stagger rozprasza przy czytaniu). Reduced motion →
    bez animacji.

Screenshoty: błąd (chs-10-014), poprawna pewna (chs-10-009), zestaw z błędem
(chs-11-027) — 390, 820, 1440 px.
```

---

## K5 — dolna belka, akcje i skróty

```
Zadanie: belka „Dalej” i akcje pomocnicze premium na wszystkich urządzeniach.

1. SessionBottomBar: padding-bottom: max(12px, env(safe-area-inset-bottom));
   padding-inline: max(16px, env(safe-area-inset-left/right)) — iPhone
   poziomo nie może mieć przycisku pod wycięciem. Tło bg-background/85 +
   backdrop-blur-md + obrys górny 1 px border/60 (na Safari sprawdź, czy
   blur nie migocze przy scrollu; jeśli tak — pełne tło).
2. „Dalej”: wysokość 52 px, rounded-btn, złote wypełnienie, ciemny tekst
   17 px font-semibold, pełna szerokość kolumny czytania (nie okna) na
   ≥ 768 px. Stan :active scale(0.98) 80 ms. Na Macu podpowiedź skrótu
   po prawej w przycisku: „Enter” w małej pigułce text-[11px] opacity-70
   (tylko gdy (hover: hover) and (pointer: fine)).
3. Rząd akcji (Zgłoś błąd / Zapisz / Dyskusja): na ≥ 640 px ikona + podpis
   (14 px text-secondary), na < 640 px same ikony z aria-label i tooltipem.
   „Zgłoś błąd” zawsze pierwszy — to nasz najtańszy kanał QA treści.
   Każdy przycisk min 44 × 44 px.
4. Hover tylko na urządzeniach z hoverem: wszystkie hover: w sesji
   i podsumowaniu owinięte w @media (hover: hover) (Tailwind: dodaj wariant
   `hover-hover` w configu albo użyj [@media(hover:hover)]:hover:...). Na iOS
   „przyklejony hover” po tapnięciu to dziś częsty efekt na kaflach opcji.
5. Skróty (useSessionKeyboardShortcuts): sprawdź na iPadzie z Magic Keyboard
   i na Macu: 1–5 / A–E wybór, 1/2/3 pewność, Enter/Spacja „Dalej”, E
   rozwija „Pozostałe odpowiedzi”. Dodaj „?” = mała karta ze skrótami
   (tylko pointer: fine albo podłączona klawiatura).
```

---

## K6 — podsumowanie sesji premium

```
Zadanie: ekran podsumowania jako spokojny raport, nie zbiór kafli.

1. Hero: tytuł DM Serif Display 28 px (md: 34 px), podtytuł 16 px
   text-secondary → po K1.5 bez form rodzajowych. Meta-linia (przedmiot ·
   tryb · liczba pytań · czas) text-secondary zamiast text-muted (muted
   #5a7a6a ma 3,5:1 na karcie — poniżej AA dla 13 px).
2. Ring wyniku: po K1.2 łuk złoty rysuje się; dodaj liczbę w środku DM Serif
   Display 36 px, podpis „2 z 5 poprawnych” 14 px. Animacja łuku 900 ms
   ease-out, reduced motion → od razu wartość końcowa.
3. Statystyki (czas, średnio na pytanie, seria, nowe): siatka 2 × 2 na
   < 640 px, rząd na ≥ 640 px, ikony Lucide 16 px stroke 1.5, wartości
   tabular-nums.
4. CTA: jeden primary („Utrwal N błędne pytania” z poprawną odmianą) na
   górze hero i jeden na dole strony obok secondary „Następna sesja” —
   zostaw oba, ale na ≥ 1024 px dolny pasek CTA przyklejony (sticky bottom)
   tylko po przewinięciu poniżej hero.
5. „Przebieg sesji”: wiersze min 52 px, status jako ikona w kółku 20 px
   (Check / X / CircleHelp dla trafienia bez pewności — kształt niesie
   znaczenie, nie tylko kolor), tekst pytania 15 px line-clamp-1 na
   telefonie, line-clamp-2 na ≥ 768 px. Rozwinięcie → ExplanationView
   (03/U3) w trybie summary.
6. Legenda statusów pod listą: te same ikony co w wierszach.
7. Tło hero: rycina mózgu (corpus callosum) nie pasuje do LDEK. Podmień na
   rycinę żuchwy/czaszki w tym samym stylu linii (zamówienie grafiki
   osobno — GRAFIKI_ZAMOWIENIE_SVG.md, dopisz pozycję). Do czasu grafiki:
   opacity ryciny 0.04 zamiast obecnej i maska gradientowa, żeby nie
   konkurowała z ringiem.
```

---

## K7 — platformy Apple: pass techniczny

```
Zadanie: wszystko, co odróżnia „działa w Chrome” od „wygląda jak natywne na
iPhonie, iPadzie i Macu”.

1. Zoom: app/layout.tsx:25-30 ma maximumScale: 1, userScalable: false. To
   łamie WCAG 1.4.4 i blokuje powiększanie ryciny/tabeli. Usuń oba.
   Przyczynę, dla której to dodano (iOS przybliża przy fokusie w polu < 16 px),
   usuń u źródła: wszystkie input/textarea/select min 16 px.
2. Wysokości: każde h-screen / min-h-screen w sesji i podsumowaniu →
   100dvh (globals.css już ma 100dvh w 2 miejscach — ujednolić). Sprawdź
   chowający się pasek Safari na iPhonie: belka nie podskakuje.
3. -webkit-tap-highlight-color: transparent na body + własny stan :active
   dla kafli, przycisków, chipów (scale 0.98 albo bg-white/[0.04]).
4. touch-action: manipulation na przyciskach (brak opóźnienia double-tap).
5. Text size: html { -webkit-text-size-adjust: 100%; } — iOS nie
   „poprawia” rozmiaru fontu przy obrocie.
6. Overscroll: overscroll-behavior-y: contain na kontenerze sesji (nie
   ciągnie całej strony przy scrollu panelu), overscroll-x: contain na
   poziomych scrollerach (już jest na kółkach).
7. Split View na iPadzie (375 i 590 px szerokości przy wysokości 1180/820):
   layout ma się zachowywać jak telefon przy 375 i jak „mały tablet” przy
   590 — sprawdź breakpointy sm/md, kolumna czytania nie może mieć
   poziomego scrolla.
8. iPad poziomo 1180 px: kolumna czytania wycentrowana 68ch, sidebar
   (jeśli jest) nie zjada szerokości tekstu poniżej 600 px.
9. Mac: -webkit-font-smoothing: antialiased już jest; dodaj
   text-rendering: optimizeLegibility tylko na nagłówkach serif (na prozie
   kosztuje wydajność). Scrollbary: na Macu z myszą (nie trackpadem)
   cienkie, w kolorze border — scrollbar-width: thin; scrollbar-color.
10. Fokus z klawiatury: po K1.2 obrys widoczny; dodatkowo :focus-visible
    na kaflach opcji (ring-2 ring-brand-gold ring-offset-2
    ring-offset-background) — ale tylko tam, gdzie kontener nie ma
    overflow-hidden (lekcja z K1.1).
11. PWA / dodanie do ekranu początkowego (jeśli jest manifest): theme-color
    #002A27, apple-mobile-web-app-status-bar-style black-translucent,
    ikona 180 × 180. Jeśli manifestu nie ma — wypisz, czego brakuje, nie
    dodawaj.

Checklist w PR: każdy punkt z wynikiem na iPhone 390, iPad 820, iPad Split
375, Mac Safari 1440. Wartości, nie „ok”.
```

---

## K8 — dostępność i kontrast (pomiary)

```
Zadanie: zmierz i popraw, bez deklaracji „powinno być ok”.

1. Kontrast na tle karty #0a2322 (policzone): primary 12,5 · secondary 5,8 ·
   muted 3,5 (FAIL dla tekstu < 18 px) · sage #367368 3,0 (FAIL jako tekst) ·
   gold 7,2 · error 6,0 · success 9,4. Do poprawy:
   - text-muted używany do treści (meta-linie, czasy, legendy) → secondary;
     muted tylko dla dekoracji i nieaktywnych elementów;
   - text-brand-sage w FeedbackPanel (transfer, :494) i SubscriptionSection,
     AchievementsBadgesPreview → nowy token --color-sage-text: #6FA89C
     (sprawdź ≥ 4,5:1 i wpisz wartość).
2. Kółka nawigacji: stan niesiony kształtem, nie tylko kolorem (8% mężczyzn
   ma zaburzenia widzenia barw): poprawna — wypełnienie + mały Check
   w prawym dolnym rogu (10 px), błędna — wypełnienie + mały X, aktualna —
   ring. Obszar klikalny 44 × 44 przy wizualnym 28 px (pseudo-element
   ::before z inset -8px).
3. VoiceOver na iPhonie: przejdź całą sekwencję pytanie → wybór → pewność →
   werdykt → Zasada → Dalej. Nagraj i wypisz każdy element, który czyta się
   źle (np. „X circle” zamiast „Niepoprawnie”).
4. Powiększenie tekstu 130% (Safari ⌘+ / ustawienia iOS): nic nie wychodzi
   poza kafel, belka nie zasłania treści.
5. axe DevTools: 0 błędów krytycznych i poważnych na ekranie sesji
   (wszystkie stany) i podsumowania.
```

---

## K9 — mikrointerakcje

```
Zadanie: ruch, który porządkuje uwagę, nie zabawia.

1. Wybór opcji: obrys + tło 120 ms; po werdykcie zmiana koloru 180 ms.
2. Werdykt: scrollIntoView block:'start' z offsetem sticky top baru
   (już jest w 8b) — sprawdź na iOS, że smooth scroll nie „przeskakuje”
   przy chowającym się pasku Safari; jeśli tak — scroll po
   requestAnimationFrame ×2.
3. Ring wyniku i liczba: liczba odlicza od 0 do wyniku w czasie animacji łuku
   (900 ms), tabular-nums, bez skakania szerokości.
4. Rozwijanie sekcji: grid-rows 0fr→1fr 180 ms; chevron rotate 180 ms.
5. Przejście między pytaniami: crossfade 150 ms + scroll do góry karty;
   bez slide w bok (na iPadzie konkuruje z gestem wstecz Safari).
6. Wszystko pod prefers-reduced-motion: reduce → natychmiast.
7. Wydajność: animacje tylko transform/opacity; sprawdź w Safari Timeline
   brak layoutu podczas animacji panelu.
```

---

## K10 — dark-only, ale porządnie

```
Zadanie: aplikacja jest tylko ciemna — niech system to wie.

1. <meta name="color-scheme" content="dark"> i :root { color-scheme: dark; }
   → natywne kontrolki (checkbox „Pokaż tylko błędne”, scrollbary,
   autouzupełnianie) w ciemnym wariancie na Safari.
2. theme-color w metadanych: #002A27 (pasek Safari na iPhonie i karta na
   iPadzie w kolorze aplikacji).
3. Checkbox „Pokaż tylko błędne” (SummaryAnswerStrip) → komponent Toggle
   (features/shared/components/Toggle.tsx) zamiast natywnego input.
4. Zaznaczanie tekstu: ::selection { background: rgba(201,168,76,.28);
   color: inherit } — dziś systemowy niebieski na zielonym tle.
   ContentCopyGuard zostaje bez zmian.
```

---

## K11 — przegląd końcowy i bramka

```
Zadanie: dowód, że całość jest spójna.

1. Storybook albo strona /dev/ufo-gallery (tylko dev, za flagą admina):
   wszystkie stany panelu × 3 fixture'y × {390, 820, 1440} w jednym widoku.
   (Jest UfoAcceptanceSessionClient i fixtures/ufoAcceptance.ts — rozbuduj,
   nie twórz od zera.)
2. Lighthouse (mobile) dla sesji i podsumowania: Accessibility ≥ 95, CLS
   < 0,05, brak ostrzeżeń o tap targets.
3. Tabela w PR: każdy punkt K1–K10 → plik:linia → screenshot.
4. Lista rzeczy znalezionych po drodze, NIE poprawionych (na osobne PR).
```

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `05-PROMPTY-PRODUKTOWE.md`**

```markdown
# 05 — Prompty zmian produktowych (po UFO 3.0)

Zmiany, które wpływają na to, **jak** platforma uczy, a nie tylko jak wygląda.
Każda ma: decyzję do podjęcia przez Ciebie, prompt do Cursora, metrykę i próg
sukcesu. Kolejność według wpływu na naukę i kosztu.

Korekta do mojego wcześniejszego audytu: pewność **jest** zbierana jawnie
(belka „Nie wiem / Trochę wiem / Na pewno” przed werdyktem, KROK 8, działa na
prod: 44,6k wpisów / 7 dni). „Błąd przy wysokiej pewności” w sesji 18-sekundowej
pochodził z kliknięć „Na pewno”, nie z czasu odpowiedzi. Propozycja „Wiem /
Strzelam” odpada — jest lepsza wersja. Zostaje to, co poniżej.

Stan wyjściowy (prod, 06.10): `adaptive-feedback-v1`, `memory-v2-rollout`,
`daily-plan-v1` — wszystkie `active=false`, 0%. `question_concepts`: 20 703
powiązań. Transfer pojęcia w trakcie sesji istnieje (`antares/conceptTransfer.ts`),
ale tylko w wariancie remedial eksperymentu, czyli dziś u nikogo.

| # | Zmiana | Koszt | Wpływ | Zależy od |
|---|---|---|---|---|
| P1 | „Utrwal” podaje bliźniaka zamiast tego samego pytania | M | wysoki | — |
| P2 | Macierz widoczności 3.0 (dawkowanie wyjaśnień) jako eksperyment 5% | S | wysoki | 03/U3, U5, wsad v3 |
| P3 | Sesja hiperkorekcji „Pewne, a błędne” | M | wysoki | — |
| P4 | Decyzja: trafienie bez pewności = Again? | S | średni | dane z SQL niżej |
| P5 | Zgłoszenie błędu przypięte do bloku UFO | M | wysoki (jakość treści) | 03/U3 |
| P6 | Zasady jako fiszki | M | średni | wsad v3 |
| P7 | Pętla pivot ↔ klikalność w adminie | S | średni (jakość treści) | wsad v3 |
| P8 | Tempo bez czytania — sygnał i telemetria | S | niski/średni | — |
| P9 | Legenda „Jak czytać wyjaśnienia” | S | niski | 03/U3 |

---

## P1 — „Utrwal” z bliźniakami

**Problem.** `retryWrongStorage.ts` zapisuje ID błędnych pytań i „Utrwal”
podaje dokładnie te same pytania. Przy drugim podejściu (minuty po pierwszym)
user pamięta wyjaśnienie i układ opcji, a nie wiedzę — sprawdza rozpoznawanie
odpowiedzi.

**Decyzja do podjęcia:** proporcja bliźniak / to samo pytanie. Propozycja:
bliźniak, jeśli istnieje i nie był widziany przez 14 dni; inaczej to samo
pytanie (z przetasowanymi opcjami, jak dziś).

```
Zadanie: przycisk „Utrwal N błędne pytania” w podsumowaniu startuje sesję,
w której każde błędne pytanie jest zastąpione pytaniem-bliźniakiem z tym samym
pojęciem, gdy taki istnieje.

1. Serwer, nie klient: nowy endpoint/akcja startRetrySession(sessionId) w
   features/session/server/ — bierze błędne odpowiedzi z session_answers tej
   sesji (właściciel = user, sprawdzenie dostępu jak w startSession), dla
   każdego question_id szuka bliźniaka:
   - wspólny concept_id w question_concepts (relation = 'primary' przed
     innymi, wyższy weight pierwszy),
   - is_active, ten sam track/rok co sesja, dostępny dla usera,
   - nie widziany przez usera przez 14 dni (session_answers),
   - nie jest już w tej sesji retry.
   Brak bliźniaka → to samo pytanie.
   Logikę wyboru wydziel do features/session/lib/retryTwinPicker.ts (czysta
   funkcja, testowalna) i użyj tej samej sharesConcept co
   antares/conceptTransfer.ts (przenieś ją do lib wspólnego, nie kopiuj).
2. Klient: SummaryActions → wywołuje startRetrySession zamiast
   persistRetryWrongIds; sessionStorage retry zostaje tylko jako fallback,
   gdy serwer zwróci błąd.
3. W sesji retry nad trzonem bliźniaka mała etykieta „To samo pojęcie,
   inne pytanie” (13 px, text-secondary, ikona Repeat2). Dla tego samego
   pytania bez etykiety.
4. Telemetria: session_answers.retry_kind ('twin' | 'same' | null) —
   migracja up/down.
5. Testy: retryTwinPicker.spec.ts — brak pojęć, jedno pojęcie wiele
   kandydatów, kandydat widziany 3 dni temu, kandydat nieaktywny, dwa błędne
   pytania z tym samym bliźniakiem (drugie dostaje inne albo same).

W PR: SQL pokazujący, ile błędnych pytań z ostatnich 7 dni miałoby bliźniaka
(odsetek pokrycia per przedmiot).
```

**Metryka:** trafność przy następnej powtórce FSRS tego samego pojęcia
(pytanie oryginalne, po ≥ 3 dniach): retry_kind = twin vs same. Próg: twin
≥ same; jeśli twin gorszy o > 3 p.p. po 2 tygodniach — wracamy do same.

---

## P2 — macierz widoczności 3.0 jako eksperyment

**Problem.** Dziś po poprawnej i pewnej odpowiedzi rozwija się pełne
wyjaśnienie — strata czasu przy pytaniach, które ktoś zna. Po błędzie część
ważnych bloków bywa pod zwiniętą listą.

**Decyzja:** włączamy `adaptive-feedback-v1` na 5% (D10 z protokołu, nigdy nie
uruchomione), ale z macierzą 3.0 (`02-STANDARD`, sekcja 5.2) zamiast starej
logiki wariantów. Treatment tylko dla pytań z blokami v3 (guardrail hasBlocks).

```
Zadanie: macierz widoczności UFO 3.0 jako wariant treatment eksperymentu
adaptive-feedback-v1.

1. features/shared/lib/ufo/visibility.ts (z 03/U3): dodaj tryb 'ufo3' =
   tabela z docs/UFO-3.0.md sekcja 5.2. Control = dzisiejsze zachowanie.
   resolveUfoVisibility dostaje variantKey z eksperymentu.
2. Guardrail (istnieje, KROK 10.2): treatment tylko gdy blocks.version = 3.
   Dla v2 i legacy zawsze control. feedback_variant w session_answers =
   'ufo3' dla treatment.
3. Przycisk „Pokaż wyjaśnienie” przy zwiniętym (poprawna + Na pewno):
   jeden wiersz 44 px, liczy się jako feedback_expand {section: 'full'}.
4. Eventy feedback_shown / feedback_expand: STAN 09.09 mówi, że na prod
   = 0 (KROK 9.1 nie emituje). Napraw najpierw — bez nich eksperyment nie
   ma metryk. Dowód: SELECT count(*) z learning_events po 1 dniu na
   stagingu.
5. Rollout: dopiero po wsadzie v3 ≥ 500 pytań żywych:
   node scripts/set-learning-experiment-rollout.mjs --experiment
   adaptive-feedback-v1 --percent 5 (sprawdź składnię w skrypcie).

Testy: visibility.spec — pełna tabela; guardrail — v2 zawsze control.
```

**Metryki** (docs/UFO-METRYKI.sql, rozszerz o wariant 'ufo3'):
(a) trafność przy następnej powtórce, (b) delta stability, (c) ponowny wybór
tego samego dystraktora, (d) feedback_expand rate, (e) mediana dwell.
Próg na 25%: (a) i (c) nie gorsze niż control o > 2 p.p., dwell przy
poprawnych pewnych spada ≥ 30%.

---

## P3 — sesja hiperkorekcji „Pewne, a błędne”

**Problem.** Błędy z wysoką pewnością są najlepiej zapamiętywane po korekcie
(efekt hiperkorekcji), ale tylko jeśli wracają szybko. Dziś trafiają do
zwykłej kolejki FSRS jako Again, wymieszane z resztą.

```
Zadanie: krótka sesja z pytań, na które user odpowiedział błędnie z pewnością
„Na pewno” w ostatnich 14 dniach i jeszcze nie odpowiedział na nie poprawnie.

1. Serwer: loadHypercorrectionQueue(userId) — session_answers where
   is_correct = false and confidence = 'na_pewno' and answered_at > now() -
   14 days, bez późniejszej poprawnej odpowiedzi na to pytanie (albo na
   bliźniaka z P1 — jeśli P1 weszło). Max 10, najstarsze pierwsze.
   Pytania ukryte dla przedmiotu (isExplanationHiddenForSubject) — pomiń.
2. Nowy tryb sesji 'hiperkorekcja' (sessionModeLabel.ts, typy). Zwykły
   przepływ: wybór → pewność → werdykt → panel. FSRS jak w inteligentnej.
3. Wejścia: (a) karta na pulpicie „Pewne, a błędne: N” gdy N ≥ 3; (b) w
   podsumowaniu sesji, gdy w tej sesji był ≥ 1 błąd z „Na pewno” —
   secondary CTA „Wróć do pewnych błędów (N)” obok „Utrwal”.
4. Copy neutralne: tytuł trybu „Pewne, a błędne”, opis „Pytania, w których
   pewność rozminęła się z odpowiedzią. Najszybciej się z nich uczysz.”
   (zweryfikuj w pl.json — bez form rodzajowych).
5. Telemetria: study_sessions.mode = 'hiperkorekcja'.
```

**Metryka:** trafność przy pierwszym podejściu w sesji hiperkorekcji
i przy następnej powtórce FSRS vs pytania Again bez tej sesji. Próg: ≥ +5 p.p.

---

## P4 — decyzja: trafienie bez pewności = Again?

Dziś `confidenceToRating`: poprawnie + „Nie wiem” → **Hard** (karta rośnie,
tylko wolniej). STANDARD 1.0 (7.1) zakładał **Again** („trafiony strzał ≠
wiedza; bez tego silnik zawyża stability”). To zmiana FSRS — Cursor ma zakaz
ruszania jej bez Twojej decyzji. Najpierw dane:

```sql
-- czy „trafienie bez pewności” przewiduje wiedzę? następna odpowiedź na to samo pytanie
with first as (
  select user_id, question_id, is_correct, confidence, answered_at,
         lead(is_correct) over (partition by user_id, question_id order by answered_at) as next_correct,
         lead(answered_at) over (partition by user_id, question_id order by answered_at) as next_at
  from session_answers
  where answered_at > now() - interval '90 days' and confidence is not null
)
select confidence, is_correct,
       count(*) filter (where next_correct is not null) as n_next,
       round(avg(next_correct::int) filter (where next_correct is not null), 3) as p_next_correct,
       percentile_cont(0.5) within group (order by extract(epoch from next_at - answered_at)/86400)
         filter (where next_at is not null) as median_days_to_next
from first group by 1, 2 order by 2, 1;
```

Reguła decyzji: jeśli `p_next_correct` dla (poprawnie, nie_wiedzialem) jest
bliżej (błąd, *) niż (poprawnie, troche) — mapujemy na Again. Jeśli bliżej
„trochę” — zostaje Hard. Zmiana = jeden PR w scheduler.ts + test
+ tekst `feedbackLuckyGuess` (02-STANDARD 5.4) w tym samym PR.

---

## P5 — zgłoszenie błędu przypięte do bloku UFO

**Problem.** Zgłoszenia są ogólne („błąd w pytaniu”), a ten audyt znalazł
błędy w konkretnych blokach (komentarz do opcji E, Zasada, stwierdzenie 3).
Bez wskazania bloku każda poprawka zaczyna się od szukania.

```
Zadanie: ReportErrorDialog pyta, GDZIE jest błąd, i zapisuje to strukturalnie.

1. Pierwszy krok dialogu: wybór miejsca (radio, jedno kliknięcie):
   Treść pytania · Klucz odpowiedzi · Zasada · Wyjaśnienie · Komentarz do
   opcji [lista liter ekranowych] · Co łatwo pomylić · Kontrast · Inne.
   Drugi krok: opis (opcjonalny przy „Klucz”, wymagany przy „Inne”).
2. error_reports: kolumny block ('stem' | 'key' | 'takeaway' |
   'correctReason' | 'distractor' | 'trap' | 'contrast' | 'statement' |
   'other'), block_ref (id opcji z bazy albo id stwierdzenia — NIE litera
   ekranowa; mapuj przez useSessionOptionOrder). Migracja up/down.
3. Wejście kontekstowe: długie przytrzymanie / prawy klik na sekcji panelu
   → „Zgłoś błąd w tym miejscu” z wypełnionym block. Ikona flagi w rzędzie
   akcji jak dziś.
4. Admin: lista zgłoszeń z filtrem po block, sortowanie po liczbie zgłoszeń
   na pytanie; podgląd pytania otwiera edytor UFO (03/U6) na wskazanym
   polu.
5. Powiadomienie dla zgłaszającego po poprawce (loadReportNotifications —
   istnieje): „Poprawiliśmy {blok} w pytaniu, które zgłaszałeś” → neutralnie:
   „Poprawiony: {blok} w zgłoszonym pytaniu.”
```

**Metryka:** mediana czasu od zgłoszenia do poprawki; odsetek zgłoszeń
z block ≠ other. Próg: ≥ 70% zgłoszeń z konkretnym blokiem.

---

## P6 — Zasady jako fiszki

**Pomysł.** Zasada w 3.0 jest projektowana jako fiszka (≤ 140 znaków, wzór
`A → B`). To gotowa talia powtórek, która kosztuje sekundy, a nie minutę na
pytanie.

```
Zadanie: tryb „Zasady” — szybkie powtórki z Zasad pytań, które user już
widział.

1. Źródło: takeaway z bloków v3 pytań z session_answers usera (ostatnie
   60 dni), priorytet: błędne > trafione bez pewności > reszta.
2. Karta: przód = część przed „→” (albo pierwsza połowa zdania, jeśli brak
   strzałki — wtedy karta tylko w trybie „przeczytaj”), tył = całość. Tap
   = odwróć, potem „Wiem / Nie wiem” (2 przyciski, 44 px).
3. Nie wpływa na FSRS pytań (osobny prosty harmonogram Leitnera w
   localStorage albo tabela takeaway_reviews — wybierz i uzasadnij).
4. Wejście: podsumowanie sesji → „Zasady z tej sesji (N)” jako link tekstowy;
   pulpit → karta tygodniowa.
5. Typografia: DM Serif Display 22 px na karcie, wyśrodkowane, max 28ch.
```

**Metryka:** odsetek userów, którzy przejrzeli ≥ 1 talię w tygodniu;
korelacja z trafnością przy następnej powtórce pytań, których Zasady
powtórzyli. Bez progu twardego — to eksperyment jakościowy na 2 tygodnie.

---

## P7 — pętla pivot ↔ klikalność w adminie

```
Zadanie: widok admina „Jakość wyjaśnień” — gdzie treść nie trafia w błąd
studentów.

1. Tabela pytań v3 z ≥ 50 pierwszymi próbami (distractor_stats_90d.
   n_first_total), kolumny: id, temat, pivot.option, najczęściej klikany
   dystraktor (pct_of_wrong_first), zgodność (✓/✕), martwe dystraktory
   (< 3% pierwszych prób), liczba zgłoszeń (P5).
2. Filtry: tylko niezgodne pivot, tylko z martwymi dystraktorami.
3. Eksport CSV dla fabryki (te same kolumny) — wejście do strumienia
   przepisań (README fabryki, sekcja 6).
4. SQL z README fabryki jako widok public.ufo_pivot_mismatch (SELECT tylko
   dla service_role i admina; anon/authenticated bez dostępu).
```

---

## P8 — tempo bez czytania

**Obserwacja.** Sesja z zatok: 5 pytań w 18 s (≈ 4 s na pytanie, 1 s na
niektóre), wszystkie z pewnością. Przy takim tempie odpowiedzi nie mówią nic
o wiedzy, a zapisują się do FSRS i gotowości. To też wzorzec scrapowania
(PLAN-ZABEZPIECZENIE, etap 3).

```
Zadanie: wykrywać serie odpowiedzi szybszych, niż da się przeczytać pytanie.

1. features/session/lib/readingFloor.ts: minimalny czas czytania =
   (słowa trzonu + opcji) / 6 słów na sekundę, min 2 s. Odpowiedź poniżej
   progu = flag too_fast (kolumna session_answers.too_fast boolean,
   migracja).
2. 3 kolejne too_fast w sesji → jednorazowa, cicha belka nad pytaniem:
   „Tempo poniżej czasu czytania — odpowiedzi w tej serii nie zmienią
   gotowości do egzaminu.” Bez blokowania, bez modalu.
3. Odpowiedzi too_fast: FSRS jak dziś (nie zmieniamy harmonogramu), ale
   wyłączone z examReadiness i z distractor_stats (zanieczyszczają
   klikalność dystraktorów, na której stoi P7).
4. Admin: liczba too_fast per user / 24 h → wejście do limitu tempa
   z planu zabezpieczeń.
```

**Decyzja do podjęcia:** czy pkt 3 (wyłączenie z gotowości) wchodzi od razu,
czy po tygodniu samej telemetrii. Propozycja: tydzień telemetrii, potem
decyzja na danych (jaki odsetek odpowiedzi to too_fast).

---

## P9 — legenda „Jak czytać wyjaśnienia”

```
Zadanie: jednorazowa legenda przy pierwszym panelu z blokami v3 (KROK 10.4
protokołu, nie wszedł).

1. Mała ikona „?” (CircleHelp, 18 px) przy etykiecie „Zasada”; przy
   pierwszym panelu v3 u usera — dymek otwarty automatycznie raz
   (flaga w profiles.preferences albo localStorage z try/catch).
2. Treść (pl.json, neutralnie):
   „Zasada — jedna rzecz do zapamiętania. Twój wybór — co dokładnie
   pomyliła wybrana odpowiedź. Wyjaśnienie — dlaczego to działa. Co łatwo
   pomylić — reguła na następne pytania z tematu. Pozostałe odpowiedzi —
   zwinięte, gdy chcesz wiedzieć więcej.”
3. Zamknięcie: tap poza, Esc, przycisk „Jasne”. Fokus wraca do „Dalej”.
```

---

## Kolejność wdrożenia i bramki

1. **P4 (SQL)** — 10 minut, daje decyzję, którą warto mieć przed P2.
2. **P1** — największy zysk przy najmniejszym ryzyku; nie zależy od wsadu.
3. **P5** — zanim pójdzie duży wsad v3, żeby zgłoszenia od razu trafiały
   w bloki.
4. **P2** — po wsadzie v3 ≥ 500 żywych pytań i naprawionych eventach.
5. **P3, P8** — równolegle.
6. **P6, P7, P9** — po tygodniu danych z P2.

Każdy krok produktowy: PR z testami, migracje na `ufo-staging` najpierw,
po tygodniu na 5% — wyniki z `UFO-METRYKI.sql` wklejone do
`claude/STAN-UFO-<data>.md` w projekcie.

```

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Uruchamiam niezależną weryfikację spójności pakietu (osobny agent, który nie widział, jak to powstawało), a w międzyczasie pakuję pliki.

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `test_negatywy.py`**

```python
"""Negatywy kontraktu, audytu i buildu UFO 3.0. Uruchamia run_tests.sh.

Każdy przypadek: mutacja poprawnego wzorca → oczekiwany kod w raporcie.
Te same przypadki mają przejść port Zod (schemaV3.spec.ts) i SQL (ufo3_valid.sql).
"""
from __future__ import annotations

import copy
import json
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPTS = os.path.join(HERE, "..", "scripts")
sys.path.insert(0, SCRIPTS)

from ufo3_audit import editorial  # noqa: E402
from ufo3_build import BuildError, build_one, parse_question  # noqa: E402
from ufo3_contract import parse_option_set, validate_blocks  # noqa: E402

WZORCE = os.path.join(HERE, "..", "wzorce", "poprawki-chs-ufo3.full.jsonl")
rows = {r["id"]: r for r in (json.loads(l) for l in open(WZORCE, encoding="utf-8"))}
SBA, SS = rows["chs-10-014"], rows["chs-11-027"]


def codes(row: dict) -> str:
    errs = validate_blocks(row["blocks"], row["options"], row["correct_option_id"], row.get("text"))
    try:
        fail, warn = editorial(row)
    except Exception as exc:  # audyt nie może się wywrócić
        return " ".join(errs) + f" CRASH {exc!r}"
    return " ".join(errs + fail + warn)


def mut(base: dict, fn) -> dict:
    row = copy.deepcopy(base)
    fn(row["blocks"]) if fn.__code__.co_argcount == 1 else fn(row["blocks"], row)
    return row


CASES = [
    ("T1 litera opcji", SBA, lambda b: b.update(trap="Jak w odpowiedzi B, kusi lokalizacja."), "T1"),
    ("T1 brak FP: E. coli, witamina D", SBA,
     lambda b: b.update(trap="E. coli i witamina D nie mają tu znaczenia; różnicuje lokalizacja i wiek."), "!T1"),
    ("T3 emoji", SBA, lambda b: b.update(trap="Lokalizacja i wiek ⭐ różnicują."), "T3"),
    ("T3 brak FP: ♀", SBA, lambda b: b.update(trap="Lokalizacja i wiek różnicują, także u ♀."), "!T3"),
    ("T4 meta", SBA, lambda b: b["distractors"].update(b="W tym podziale torbiel resztkowa jest jednokomorowa."), "T4"),
    ("T5 -łeś", SBA, lambda b: b.update(trap="Wybrałeś objawy agresji zamiast lokalizacji."), "T5"),
    ("T5 jesteś pewna", SBA, lambda b: b.update(trap="Jeśli jesteś pewna, sprawdź lokalizację."), "T5"),
    ("T6 tryb rozkazujący (mała litera)", SBA, lambda b: b["distractors"].update(b="usuń 2) i dodaj 3)."), "T6"),
    ("T7 pozycyjne", SBA, lambda b: b["distractors"].update(c="Żadne z powyższych nie pasuje."), "T7"),
    ("T8 prosty cudzysłów", SBA, lambda b: b.update(trap='Tzw. "objawy agresji" nie różnicują; lokalizacja i wiek tak.'), "T8"),
    ("T9 TODO", SBA, lambda b: b.update(takeaway="TODO"), "T9"),
    ("C02 brak komentarza do opcji", SBA, lambda b: b["distractors"].pop("c"), "C02 distractors"),
    ("C02 klucz spoza opcji", SBA, lambda b, r: r.update(correct_option_id="x"), "nie jest opcją"),
    ("C03 contrast 1 wiersz", SBA, lambda b: b.update(contrast=[["Cecha", "X", "Y"]]), "C03 contrast"),
    ("C05 pivot na kluczu", SBA, lambda b: b["pivot"].update(option="a"), "C05"),
    ("C05 pivot jako lista", SBA, lambda b: b["pivot"].update(option=["d"]), "C05"),
    ("C07 Zasada = Pułapka", SBA, lambda b: b.update(trap=b["takeaway"]), "C07"),
    ("C08 bold w Zasadzie", SBA, lambda b: b.update(takeaway="**Gruczołowa** z przodu żuchwy."), "C08"),
    ("C02 brak label", SS, lambda b: b["statements"][0].pop("label"), "label"),
    ("C02 correction przy prawdzie", SS, lambda b: b["statements"][1].update(correction="x"), "prawdziwe stwierdzenie"),
    ("C06 zestaw ≠ tekst opcji", SS, lambda b: b["optionStatements"].update(d=["s2", "s5"]), "C06 optionStatements.d"),
    ("C06 nieistniejące stwierdzenie", SS, lambda b, r: r["options"][3].update(text="2 i 6"), "nieistniejące"),
    ("C06 klucz ≠ prawdziwe", SS, lambda b: b["statements"][4].update(isTrue=False, correction="x"), "zestaw klucza"),
    ("C06 trzon ≠ bloki", SS, lambda b, r: r.update(text=r["text"] + "\n6) Dodatkowe stwierdzenie."), "w trzonie"),
    ("C00 śmieciowe typy", SBA, lambda b: b.update(takeaway=5, distractors=[1], pivot={"option": ["d"], "criterion": 3}), "C0"),
]


def run() -> int:
    bad = 0
    for name, base, fn, expect in CASES:
        report = codes(mut(base, fn))
        if "CRASH" in report:
            ok = False
        elif expect.startswith("!"):
            ok = expect[1:] not in report
        else:
            ok = expect in report
        if not ok:
            bad += 1
            print(f"FAIL {name}: oczekiwano {expect!r}, raport: {report[:300]}")
    # parser: „A. facialis” / „E. coli” w trzonie nie są opcjami
    stem, opts = parse_question("Zakażenie E. coli u pacjenta.\nA. facialis bywa uszkodzona.\n\n"
                                "A. jeden\nB. dwa\nC. trzy\nD. cztery\nE. coli w opcji")
    if [o["id"] for o in opts] != list("abcde") or "A. facialis" not in stem:
        bad += 1
        print("FAIL parse_question: opcje z trzonu", opts)
    # zestawy: formy opcji
    for text, want in [("2, 4, i 5", [2, 4, 5]), ("tylko 3", [3]), ("1 oraz 2", [1, 2]),
                       ("wszystkie wymienione", [1, 2, 3, 4, 5]), ("0 i 1", None)]:
        if parse_option_set(text, [1, 2, 3, 4, 5]) != want:
            bad += 1
            print(f"FAIL parse_option_set({text!r})")
    # build: znaczniki TODO i „|” w treści dają BuildError, nie wyjątek
    block = open(os.path.join(HERE, "..", "wzorce", "poprawki-chs-ufo3.txt"), encoding="utf-8").read().split("\n---\n")[2]
    for broken, why in [(block.replace("PIVOT: 5 |", "PIVOT: TODO numer |"), "PIVOT TODO"),
                        (block.replace("To pełny podział", "To pełny | podział"), "| w treści")]:
        try:
            build_one(broken)
            bad += 1
            print(f"FAIL build bez błędu: {why}")
        except BuildError:
            pass
    # eksport → build: statement_set z TODO nie przechodzi buildu, SBA z TODO pada w audycie (T9)
    tmp = tempfile.mkdtemp()
    out_txt = os.path.join(tmp, "e.txt")
    subprocess.run([sys.executable, os.path.join(SCRIPTS, "ufo3_build.py"), "export",
                    os.path.join(HERE, "v2-z-prod.jsonl"), "--out", out_txt], check=True, capture_output=True)
    res = subprocess.run([sys.executable, os.path.join(SCRIPTS, "ufo3_build.py"), "build", out_txt,
                          "--out-prefix", os.path.join(tmp, "e")], capture_output=True, text=True)
    if res.returncode == 0 or "Traceback" in res.stderr:
        bad += 1
        print("FAIL eksport→build: oczekiwano kontrolowanego błędu", res.stdout, res.stderr[-300:])
    aud = subprocess.run([sys.executable, os.path.join(SCRIPTS, "ufo3_audit.py"), os.path.join(tmp, "e.full.jsonl")],
                         capture_output=True, text=True)
    if "T9" not in aud.stdout or aud.returncode == 0:
        bad += 1
        print("FAIL eksport→audyt: TODO nie zatrzymał partii", aud.stdout[-400:])
    print(f"negatywy: {len(CASES)} przypadków kontraktu/audytu + parser + build — {'OK' if not bad else f'{bad} błędów'}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(run())

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: 01-CURSOR-UI-PREMIUM.md, 02-STANDARD-UFO-3.0.md, 03-UNIFIKACJA-SZABLONY.md, 04-fabryka-ufo3.zip, 05-PROMPTY-PRODUKTOWE.md**

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Masz 5 plików: cztery Markdowny i zip z fabryką. Kopie leżą też w projekcie jako `claude/UFO-3.0-*`. Wszystko jest pisane pod realny kod i bazę: przejrzałem repo (`main`, 27.09) i bazę na prod, a całość sprawdził osobny agent-recenzent. Jego uwagi są już wprowadzone, testy fabryki przechodzą.

**Kolejność wklejania do Cursora:**
1. K0–K3 z pliku 01 — możesz dziś.
2. U0–U5 z pliku 03.
3. K4–K11 z pliku 01.
4. U6–U7 z pliku 03.
5. P1… z pliku 05.

**Najważniejsze rzeczy znalezione w kodzie:**
- **Czcionka w wyjaśnieniach.** Repo działa na Tailwind v4, a skala rozmiarów (`text-body-sm`, `text-heading-sm` itd.) siedzi tylko w `tailwind.config.ts`, którego v4 nie ładuje. Sprawdziłem kompilacją CSS: te klasy nic nie robią, a jest ich 893. Wszystko spada do 15 px z `html`. To główna przyczyna, czemu wyjaśnienie wygląda „inną czcionką” niż pytanie. Do tego bold ma ten sam kolor co tekst. Poprawka to nowy krok K2.0 plus K2.
- **Złoty łuk na ringu wyniku nie rysuje się wcale.** Kod używa `var(--brand-gold)`, a taka zmienna nie istnieje. Na screenie z 40% widać sam szary okrąg.
- **Pusta pigułka obok XP** to skeleton gotowości, który nigdy nie znika.
- **Kółka nawigacji:** ring wystaje 3 px poza element, a kontener ma `overflow-y-hidden`, więc obcina go z góry i z dołu.
- **„Usuń/dodaj”** to treść w bazie (17 pytań), a nie tekst UI. Dlatego w U4 jest szybka łatka przy renderze, a dane przepisuje fabryka.

**Korekta mojego wcześniejszego audytu:** pewność już jest zbierana jawnie przez przyciski przed werdyktem. „Błąd przy wysokiej pewności” w tej 18-sekundowej sesji wziął się z kliknięć „Na pewno”, a nie z czasu odpowiedzi. Propozycja „Wiem / Strzelam” odpada.

**Dwie decyzje oparte na danych z prod (45 dni):**
- **„Utrwal” mierzy głównie pamięć odpowiedzi.**
  - Po błędzie to samo pytanie zadane w ciągu godziny jest trafiane w 84–88%.
  - Zadane po 12 godzinach lub później: tylko w 61–63%.
  - Dlatego P1 to bliźniaki przez `question_concepts`, gdzie masz już 20,7 tys. powiązań.
- **Trafienie bez pewności zostaje jako Hard, nie Again.**
  - Te pytania wracają potem trafione w 78,5%, czyli prawie jak „Trochę wiem” (79,4%), a nie jak błędy.
  - Przy okazji wyszło, że błąd przy „Na pewno” na razie nie wraca lepiej niż inne błędy (61,8%). To jest punkt odniesienia dla sesji hiperkorekcji (P3).

**Fabryka (zip):** `bash testy/run_tests.sh` musi skończyć się na „WSZYSTKO OK”. W środku jest:
- builder `batch.txt ⇄ JSONL` z eksportem z bazy,
- kontrakt v3,
- audyt z kodami C/T/E,
- prompty dla pisarza, konwertera, przepisywacza, ślepej recenzji i nocnej zmiany,
- gotowy wsad poprawek merytorycznych dla trzech pytań z Twoich screenów, w tym błędnego komentarza o zespole cichej zatoki.

**Przed wsadem:**
- Dwa pytania wymagają Twojej decyzji co do treści, nie bloków: chs-11-018 (sporne stwierdzenie o alergii) i chs-10-004 (para lustrzana w opcjach).
- W chs-10-014 rozkład wieku torbieli trzeba potwierdzić w źródle (`verify_source`). Jeśli źródło go nie podaje, wiek wypada z wyjaśnienia.

[attachment: 02-STANDARD-UFO-3.0.md]

[attachment: 03-UNIFIKACJA-SZABLONY.md]

[attachment: 01-CURSOR-UI-PREMIUM.md]

[attachment: 05-PROMPTY-PRODUKTOWE.md]

## Human

czy rto jest wszystko? xD

## Assistant

Z tego, o co prosiłeś, wszystko jest w paczce. Kilka rzeczy jest otwartych, bo czekają na Cursora albo na Twoją decyzję.

**Twoje 5 punktów → pliki**
- **1) Cursor UI/UX premium (Mac/iPhone/iPad)** → `01-CURSOR-UI-PREMIUM.md`. Kroki K0–K11, w każdym macierz urządzeń do screenów.
- **2) Standard UFO 3.0** → `02-STANDARD-UFO-3.0.md`.
- **3) Unifikacja i szablony „zawiera/pomija”** → `03-UNIFIKACJA-SZABLONY.md`. Kroki U0–U7.
- **4) Fabryka** → `04-fabryka-ufo3.zip`. Skrypty, prompty, wzorce i testy.
- **5) Zmiany produktowe** → `05-PROMPTY-PRODUKTOWE.md`. Kroki P1–P9.

**Czego w paczce nie ma**
- **Nic nie jest jeszcze w kodzie ani w bazie.** To prompty i specyfikacje. Kontrakt v3 po stronie Zod i SQL napisze Cursor w krokach U1–U2. Dopiero po U1 baza przyjmie wsad v3. Do tego czasu nawet gotowe poprawki trzech pytań nie wejdą na staging.
- **Nie widziałem żywej aplikacji.** Prompty opierają się na kodzie z `main` z 27.09 i na Twoich screenach. Jeśli od tamtej pory coś zmergowałeś, numery linii mogą się rozjechać. Kroki każą Cursorowi to sprawdzić.
- **Skill fabryki nie jest zaktualizowany.** `ldek-fabryka` to skill z pluginu, więc nie mogę go nadpisać. W zipie jest `PATCH-SKILL-ldek-fabryka.md`, czyli co dokładnie zmienić. Mogę też zaproponować go jako nowy skill „fabryka UFO 3.0” do zapisania jednym klikiem.
- **Pytania ze screenów: przepisane są 3 z 7** (chs-10-014, chs-11-011, chs-11-027). Brakuje dwóch pytań z radykalizacji (chs-10-009, chs-10-016), chs-10-004 i chs-11-018. W dwóch ostatnich problem siedzi w treści pytania, nie w wyjaśnieniu.

**Decyzje, które są po Twojej stronie**
- **chs-11-018:** stwierdzenie o alergii jest sporne. Proponuję je wymienić na inne, propozycja jest w standardzie, w sekcji 7.4.
- **chs-10-004:** opcja A jest lustrem klucza. Trzeba napisać nowy dystraktor.
- **Do sprawdzenia w źródle:**
  - wiek przy torbieli gruczołowej i rogowaciejącej (chs-10-014),
  - kriodestrukcja 0,82 mm (oba pytania o radykalizację).
- **Tailwind v4:** krok K2.0 zmienia rozmiary tekstu w całej aplikacji, bo dziś skala nie działa nigdzie. Przed merge'em obejrzyj screeny przed i po.

Mogę teraz przepisać te 4 brakujące pytania ze screenów do UFO 3.0 albo zrobić propozycję skilla fabryki 3.0. Co wolisz najpierw?

## Human

oceń po poprawkach. Na talefonie - jak się kliknie - to od razu scrolluje w dol do wyjasnienia, imo bez sensu. na gorze jakies ptaszki/krzyzyki - wypierdalaja poza okrag, przez co wyglada to zle

[attachment: IMG_0783.PNG]

[attachment: IMG_0782.PNG]

[attachment: IMG_0781.PNG]

[attachment: IMG_0780.PNG]

[attachment: IMG_0779.PNG]

[attachment: IMG_0778.PNG]

[attachment: IMG_0777.PNG]

[attachment: IMG_6130.PNG]

[attachment: IMG_6129.PNG]

[attachment: IMG_6128.PNG]

[attachment: Zrzut ekranu 2026-10-7 o 14.13.02.png]

[attachment: Zrzut ekranu 2026-10-7 o 14.08.04.png]

[attachment: Zrzut ekranu 2026-10-7 o 14.08.00.png]

[attachment: Zrzut ekranu 2026-10-7 o 14.07.44.png]

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__query_logs]_

_[Claude used mcp__Supabase__query_logs]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `06-CURSOR-POPRAWKI-2026-10-07.md`**

```markdown
# 06 — Poprawki po teście 07.10 (iPhone, iPad, Mac)

Stan: `main` @ `8090439` (07.10 13:36). Wdrożone K1–K11 z pliku 01. Kroków U (03) jeszcze nie ma.
Kolejność: **H0 dziś, bez czekania na resztę** → H1–H4 jednym PR-em → H5.

---

## H0 — HOTFIX: sesje nie zamykają się od 5 września

**Dowód (prod):**
- Ostatni PATCH `study_sessions` w `completeSession` zwraca **400** przy każdej sesji (edge logs z 07.10, 12:12–12:17 UTC: 4 sesje, 4 × 400).
- `session_answers.feedback_dwell_seconds` jest typu `real`. Od 05.09 17:20 (KROK 9.2: dwell dla wszystkich) ma ułamki — 188 036 wierszy.
- `completeSession.ts:191` liczy `sumDur = Σ(time_spent_seconds + feedback_dwell_seconds)`, czyli liczbę ułamkową. Potem `:232` wysyła ją do `study_sessions.duration_seconds`, które jest `integer` → PostgREST 400 → `return { ok: false }`. Błąd ginie po cichu w `scheduleServerSessionComplete` (`.catch(console.error)`, `comp.ok` nie jest sprawdzane).
- Odsetek zamkniętych sesji: 04.09 87%, 05.09 89%, **06.09 8%**, potem 0–3% dziennie.
- Od 05.09 nie zamknęło się **5 219** w pełni odpowiedzianych sesji, u **161** użytkowników.
- Skutki: XP, streak i `last_active_date` nie zapisują się w profilu. `session_insights`, gotowość i percentyl nie liczą się wcale (stąd pusta pigułka obok XP). `session_end` też nie trafia do learning_events.

```
HOTFIX, osobny PR, priorytet przed wszystkim innym.

1. features/session/api/completeSession.ts: duration_seconds musi być liczbą
   całkowitą. sumDur = Math.round(Σ(time_spent_seconds ?? 0) +
   Σ(feedback_dwell_seconds ?? 0)) || Math.round(durationSecondsFallback) || 0.
   To samo sprawdź dla każdej innej kolumny integer w tym update i w update
   profiles (xp, current_streak, longest_streak) — rg po typach w
   information_schema, nie zgaduj.
2. Błąd zamknięcia nie może ginąć po cichu:
   - scheduleServerSessionComplete: gdy comp.ok === false → console.error
     z message + jeden retry po 2 s; po drugim błędzie wyślij event
     'session_complete_failed' (istniejąca ścieżka learning_events,
     service_role) z message i sessionId.
   - completeSession: przy upSessRes.error loguj też upSessRes.error.code
     i .details.
3. Test jednostkowy: completeSession z odpowiedziami o dwell 2,37 i 4,81 →
   payload update ma duration_seconds jako integer. Test na typ: wyciągnij
   budowanie payloadu do czystej funkcji buildSessionCloseUpdate() i testuj ją.
4. Dowód po deployu: SELECT count(*) filter (where is_completed) / count(*)
   z study_sessions z ostatniej godziny (sesje z ≥ 1 odpowiedzią) — ma wrócić
   do ~85–90%. Edge logs: PATCH study_sessions 204, nie 400.
```

**Backfill — Twoja decyzja przed uruchomieniem.** Dostępne opcje:
- **Sesje (polecam):** dla 5 219 sesji ustawić `is_completed`, `completed_at` (= ostatnia odpowiedź), `duration_seconds`, `accuracy` i `xp_earned` (tą samą funkcją `computeSessionXp`). Dzięki temu statystyki i historia są spójne.
- **XP w profilach:** dopisać sumę `xp_earned` z backfillu, około 30–50 XP na sesję. Ludzie zobaczą skok XP. Uczciwie, bo to zarobili.
- **Streak:** **nie** odtwarzać wstecz. Logika streaka jest dzienna i przyrostowa, a rekonstrukcja dałaby dziwne serie. Ewentualnie jednorazowy komunikat w aplikacji.
- **Insighty i gotowość:** nie liczyć wstecz dla 5 tys. sesji. Przeliczą się przy następnej zamkniętej sesji.

```
Backfill (osobny PR, skrypt w scripts/, najpierw --dry-run na ufo-staging,
potem prod partiami po 500, raport przed/po):
scripts/backfill-session-completion.mjs [--apply] [--with-profile-xp]
- wybór: study_sessions, started_at >= '2026-09-05 15:00+00', is_completed =
  false, liczba session_answers >= total_questions > 0;
- per sesja: completed_at = max(answered_at), duration_seconds =
  round(Σ time_spent + Σ dwell), accuracy = correct/answered, xp_earned =
  computeSessionXp (import z kodu aplikacji, nie kopiuj wzoru);
- --with-profile-xp: profiles.xp += Σ xp_earned per user (service_role,
  w jednej transakcji per user); streak i last_active_date BEZ ZMIAN;
- raport: liczba sesji, userów, suma XP, 10 przykładowych wierszy.
```

---

## H1 — kółka nawigacji: znaczki wystają poza okrąg

Dziś (`SessionProgressSquares.tsx:75-90`) ✓/✕ ma 10 px i jest przyklejony `absolute bottom-0 right-0` do kółka 28 px. Na iPhonie i iPadzie wystaje poza okrąg i wygląda na błąd renderu. W kółku 28 px nie zmieszczą się jednocześnie numer i znaczek.

**Decyzja:** w odpowiedzianym kółku ikona zastępuje numer. Numer zostaje w aria-label i w tooltipie. Kształt niesie stan, więc kolor jest tylko dodatkiem.

```
SessionProgressSquares + lib/sessionProgressSquare.ts:
1. Usuń absolutnie pozycjonowane Check/X (linie ~75-90) i zmienną mark.
2. Zawartość kółka:
   - nieodpowiedziane: numer (11 px, tabular-nums), obrys 1 px inset;
   - poprawne: <Check strokeWidth={2.25} className="size-[14px]" />,
     tło bg-success, ikona text-brand-bg;
   - błędne: <X strokeWidth={2.25} className="size-[14px]" />, bg-error,
     text-brand-bg;
   - aktualne: + ring-2 ring-inset ring-brand-gold (jak dziś) — przy
     aktualnym odpowiedzianym ikona zostaje.
   Wszystko wycentrowane flexem w kółku 28 px, nic poza jego obrysem.
3. aria-label bez zmian (numer + stan + „aktualne”), title={`Pytanie ${n}`}
   na urządzeniach z hoverem.
4. Test: snapshot 4 stanów; test, że żaden element dziecka nie ma klasy
   absolute (regresja).
Screenshoty: iPhone 390 i iPad 820, sesja z 2 błędnymi, 1 poprawną,
aktualnym na 4.
```

---

## H2 — telefon: bez auto-scrolla do wyjaśnienia

Dziś (`SessionQuestionContent.tsx:154-168`) po werdykcie widok przewija się do `[data-session-verdict]`, jeśli werdykt jest poza ekranem. Na telefonie jest poza ekranem prawie zawsze, więc skok następuje przy każdym pytaniu. Najważniejsza informacja zwrotna znika wtedy z widoku: zielony klucz obok czerwonego wyboru. Do tego skok rozbija koncentrację, bo oko traci punkt zaczepienia.

**Decyzja:** zero automatycznego przewijania po werdykcie. Zamiast tego pojawia się mała pigułka „Wyjaśnienie ↓” nad belką „Dalej”. Tap w nią przewija do panelu, a sama znika, gdy panel wejdzie w ekran.

```
1. SessionQuestionContent.tsx: przy isShowingFeedback → tylko
   verdict.focus({ preventScroll: true }), BEZ scrollSessionScroller.
   Przejście do następnego pytania (scroll na górę karty) zostaje bez zmian.
2. Nowy komponent features/session/components/ExplanationJumpPill.tsx
   (≤ 60 linii): widoczny, gdy isShowingFeedback i panel
   [data-feedback-panel] jest poniżej widocznego obszaru
   (IntersectionObserver na scrollerze, threshold 0). Pozycja: nad
   SessionBottomBar, wyśrodkowany, 36 px wysokości (obszar klikalny 44),
   tło bg-card, obrys border, tekst 14 px „Wyjaśnienie” + ChevronDown 16 px.
   Tap → scrollSessionScroller do panelu (smooth, offset topbar).
   Znika (opacity 150 ms), gdy panel przecina viewport. Reduced motion →
   bez animacji.
3. Klawiatura: Enter dalej robi „Dalej”; nowy skrót W (wyjaśnienie)
   przewija do panelu — dopisz do SessionShortcutHelp.
4. Desktop/iPad, gdy panel mieści się w ekranie: pigułka się nie pokazuje
   (IntersectionObserver to załatwia).
5. Aktualizuj docs/PROTOKOL-UFO.md: KROK 8b.3 i 11.12 (scroll na werdykt)
   → „fokus bez przewijania + pigułka”.
Gif iPhone 390 × 844: błędna odpowiedź → pigułka → tap → panel → Dalej.
```

---

## H3 — podsumowanie od krawędzi do krawędzi zaraz po sesji

Screen 2 z iPhone'a i screen 2 z iPada pokazują ten sam problem. Hero, „Przebieg sesji” i lista dotykają krawędzi ekranu, a na iPadzie „Wróć do przedmiotu” jest ucięte z prawej. Przyczyna: `SessionStudyView.tsx:389-391` renderuje `<SessionSummaryClient>` bez wrappera. `SessionSummaryClient` (`:253`) ma tylko `mx-auto max-w-4xl`, bez poziomego paddingu, bo na trasie `/sesja/[id]/podsumowanie` padding daje shell. Po odświeżeniu strony (wejście przez trasę) wszystko jest OK, dlatego to raz działa, a raz nie.

```
1. SessionSummaryClient: przenieś padding do komponentu — root:
   px-4 sm:px-6 lg:px-8, pt-6 md:pt-8 — niezależnie od rodzica. Usuń
   padding z wrappera trasy podsumowania, żeby nie był podwójny (sprawdź
   app/(dashboard)/sesja/[sessionId]/podsumowanie/).
2. Sprawdź, że fixed footer (:277) ma ten sam padding poziomy.
3. Screenshoty: to samo podsumowanie (a) zaraz po ostatnim „Dalej”, (b) po
   odświeżeniu strony — iPhone 390, iPad 820 — mają wyglądać identycznie.
```

---

## H4 — pusta pigułka obok XP nadal wisi

`READINESS_SKELETON_MAX_MS = 4000` i flaga `readinessSkeletonExpired` istnieją, ale `setReadinessSkeletonExpired(true)` nie jest nigdzie wywoływane (`SessionSummaryClient.tsx:44,70`). Timer nie został podpięty, więc skeleton wisi, dopóki nie przyjdą insighty. Przez H0 insighty nie przychodzą nigdy.

```
SessionSummaryClient: useEffect — gdy insightsLoading przechodzi na true,
setTimeout(READINESS_SKELETON_MAX_MS) → setReadinessSkeletonExpired(true);
cleanup clearTimeout. Test (fake timers): po 4 s skeleton znika bez
przyjścia insightów.
```

---

## H5 — „Czas” w podsumowaniu

Sesja z iPada (14:16:48–14:17:16, czyli 28 s w realu) pokazuje „Czas: 1 s”. Dziś `duration_seconds` w bazie to suma `time_spent_seconds`, czyli tylko czasu do kliknięcia odpowiedzi. Czytanie wyjaśnień do tego czasu się nie wlicza. Po H0 `completeSession` doliczy też dwell, więc wartość zrobi się realna. Etykieta i tak powinna mówić, co mierzy.

```
SummaryHero: „Czas” → „Czas sesji” = duration_seconds po zamknięciu (z dwell).
„Średnio na pytanie” → „Średnio na odpowiedź” = Σ time_spent / liczba
odpowiedzi (czas decyzji). Tooltip na obu: jedno zdanie, co liczą.
Formatowanie: < 60 s → „N s”, inaczej „M min S s” (formatSessionDuration).
```

---

## H6 — poza Cursorem (dane)

- **Chirurgia LDEW nadal w starym formacie z emoji** (✅ ⚠️ 💡, „Dlaczego nie pozostałe?”, „Haczyk”). Na prod: 2 282 pytania CHS bez bloków, parser (KROK 6) dalej nie poszedł. Jeden wsad parsera ujednolici wygląd 2 349 pytań naraz. To największy efekt wizualny przy najmniejszej pracy. Warunek: najpierw U1 (kontrakt w bazie), potem `apply-blocks.mjs` partiami.
- **Do sprawdzenia w źródle (merytoryka):**
  - Wiązka stożkowa: Zasada „mniej artefaktów od metalu” — w literaturze CBCT bywa opisywana jako **bardziej** podatna na artefakty od metalu (utwardzanie wiązki, rozproszenie). Zostawić tylko, jeśli źródło LDEW mówi to wprost.
  - Zespół cichej zatoki: stwierdzenie 5 „częściej u mężczyzn — prawda”. Opisy kliniczne zwykle podają brak przewagi płci. Sprawdzić w źródle, inaczej klucz pytania jest wadliwy.
  - Caldwell-Luc: Zasada i „Co łatwo pomylić” mówią to samo (dwa okna, 2–3 cm i 15 mm). To przypadek C07, poprawić przy przepisywaniu do 3.0.
- **Glif w Zasadzie:** „+” i „=” w Zasadzie (Q1, zębopochodne zapalenie) renderują się cieńszą, jaśniejszą czcionką niż słowa. Sprawdź w Safari Web Inspector → Computed → Fonts, czy DM Serif Display ma te znaki w ładowanym subsecie. Jeśli nie, `next/font` z `subsets: ["latin","latin-ext"]` i pełnym zestawem albo `font-feature-settings`. Niezależnie od tego standard 3.0 zniechęca do Zasad w formie wyliczanki z „+”.

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: 06-CURSOR-POPRAWKI-2026-10-07.md**

Wygląda dużo lepiej, ale przy sprawdzaniu Twoich sesji z dziś w bazie i w logach wyszło coś pilniejszego niż UI. **Od 5 września sesje w ogóle się nie zamykają na produkcji.**

## Najpierw to: zamykanie sesji leży od miesiąca

**Co się dzieje, krok po kroku:**
1. 5.09 weszło zapisywanie czasu czytania wyjaśnienia dla wszystkich. Kolumna `feedback_dwell_seconds` ma typ `real`, więc zapisuje się np. 2,37 s.
2. `completeSession` sumuje czas odpowiedzi i czas czytania, wychodzi liczba z przecinkiem.
3. Ta liczba idzie do `duration_seconds`, a to kolumna typu `integer`. Baza zwraca błąd 400.
4. Sesja zostaje niezamknięta. Kod tego nie zgłasza, bo błąd ginie w `.catch(console.error)`.

**Dowody:**
- W logach z dziś każda z Twoich 4 sesji kończy się `PATCH study_sessions → 400`.
- Odsetek zamkniętych sesji spadł z 89% (5.09) do 8% (6.09), a potem do 0–3% dziennie.
- Od 5.09 nie zamknęło się **5 219** w pełni odpowiedzianych sesji **161 użytkowników**.

**Skutki:**
- XP i streak nie zapisują się w profilu.
- Insighty, gotowość i percentyl nie liczą się wcale. Stąd ta pusta pigułka obok XP: czeka na insighty, które nigdy nie przyjdą.

**Naprawa:** to jedno `Math.round` w kodzie (H0 w pliku). Do tego jest backfill, przy którym musisz zdecydować:
- **Sesje:** polecam uzupełnić `is_completed` dla tych 5 219 sesji.
- **XP:** możesz dopisać ludziom XP, które zarobili.
- **Streaków** wstecz nie da się sensownie odtworzyć.

**Ruch na platformie:** w tym samym czasie liczba użytkowników spadła ze 196 do 6 tygodniowo. To najpewniej sezon, bo jesienny LDEK był w połowie września. Z samych danych nie da się jednak wykluczyć, że zepsute XP i streak też coś do tego dołożyły.

## Twoje dwie uwagi

- **Ptaszki i krzyżyki w kółkach:** masz rację, wystają. To moja propozycja z K8.2, Cursor wrzucił 10-pikselowy znaczek w róg kółka o średnicy 28 px. Kółko jest za małe na numer i znaczek naraz. Poprawka (H1): w odpowiedzianym kółku ikona ✓ albo ✕ zastępuje numer, a numer zostaje w aria-label.
- **Auto-scroll na telefonie:** też masz rację. Skok zabiera z ekranu najważniejszą rzecz, czyli zielony klucz obok Twojego czerwonego wyboru. Poprawka (H2): zero przewijania po odpowiedzi. Nad „Dalej” pojawia się mała pigułka „Wyjaśnienie ↓”, tap przewija do panelu, a pigułka znika, gdy panel jest widoczny.

## Co jeszcze widać na screenach

**Działa:**
- Odmiana („3 błędne pytania”, „5 błędnych pytań”).
- Złoty łuk na ringu wyniku.
- Pogrubienia w wyjaśnieniach są wyraźne.
- Zasada jako nagłówek serifem robi efekt premium.
- Kafle opcji nie skaczą, a „Poprawna” i „Twoja odpowiedź” są w pigułkach po prawej.
- Statystyki w podsumowaniu na telefonie układają się w siatkę 2×2.
- „Zgłoś błąd” ma podpis, „Dalej” ma podpowiedź Enter.
- Przy sesji z jednego tematu nie ma już podwójnego „Skup się na”.

**Do poprawy:**
- **Podsumowanie od krawędzi do krawędzi** (drugi screen z iPhone'a i z iPada). Podsumowanie pokazane zaraz po sesji nie ma bocznego paddingu, a „Wróć do przedmiotu” jest ucięte. Po odświeżeniu strony wygląda dobrze. Poprawka w H3.
- **Pusta pigułka obok XP:** Cursor dodał flagę „4 s i znika”, ale nigdzie nie uruchomił timera (`setReadinessSkeletonExpired(true)` nie jest wywoływane). Poprawka w H4.
- **„Czas: 1 s”** przy sesji, która trwała 28 s. Dziś liczy się tylko czas do kliknięcia odpowiedzi, bez czytania. Po H0 zrobi się realny, a w H5 jest nowa etykieta.
- **Pytania LDEW z chirurgii** dalej pokazują stary format z emoji (✅ ⚠️ 💡, „Haczyk”). Zostawianie ich na później nic nie daje: parser chirurgii nigdy nie poszedł na produkcję. Jeden wsad ujednolici 2 349 pytań naraz.
- **Kolejność w panelu jest jeszcze stara:** „Co łatwo pomylić” stoi pod zwiniętymi „Pozostałymi odpowiedziami”. To zmieni krok U5, którego jeszcze nie ma.

**Merytoryka do sprawdzenia w źródle:**
- **CBCT:** Zasada mówi „mniej artefaktów od metalu”. W literaturze CBCT bywa opisywana jako bardziej podatna na artefakty od metalu.
- **Zespół cichej zatoki:** stwierdzenie „częściej u mężczyzn” jest oznaczone jako prawda. Opisy kliniczne zwykle podają brak przewagi płci.
- **Caldwell-Luc:** Zasada i „Co łatwo pomylić” mówią to samo.

Wszystko jest w pliku `06-CURSOR-POPRAWKI-2026-10-07.md` i w projekcie. Do Cursora wklej najpierw **H0**, osobno i dziś, potem H1–H4 jednym PR-em.

[attachment: 06-CURSOR-POPRAWKI-2026-10-07.md]

## Human

`jak cos to na razie wdrozylem tylko ten 1 plik z UI xD

## Assistant

_[Claude used Bash]_

Wiem, w repo to widać: PR-y #30–#40 to kroki K1–K11 z pliku 01. Plików 03 i 05 jeszcze nie ruszałeś i to jest OK. Moja ocena dotyczy więc wyłącznie efektu pliku 01. Wszystko, co wypunktowałem jako „do poprawy”, to albo poprawki samego K, albo rzeczy, które miały przyjść dopiero z kroków U.

**Ważne: K2.0 nie wszedł.** Najpewniej wkleiłeś wersję pliku sprzed jego dopisania albo Cursor go pominął. W `globals.css` dalej nie ma skali `--text-body-*` w `@theme`, więc 893 klasy typu `text-body-sm` czy `text-heading-sm` nadal nic nie robią. Wszystko leci w 15 px z `html`. K2 tylko to częściowo przykrył, ustawiając na sztywno 16–17 px w wyjaśnieniach.

**Jak to porządkuje kolejkę:**
- **H0 (zamykanie sesji)** jest niezależny od wszystkiego innego i najpilniejszy. To bug sprzed UI, działa od 5.09.
- **H1–H5** to poprawki tego, co weszło z pliku 01. Nie zależą od kroków U, mogą iść od razu.
- **K2.0** wklej osobno z pliku 01. Zmieni rozmiary tekstu w całej aplikacji, więc obejrzyj screeny przed i po.

**Plik 03 (U0–U7):** zrobiłeś K4–K11 przed krokami U, odwrotnie niż zakładał plik. Nic się nie psuje, tylko przy U3 (nowy komponent `ExplanationView`) Cursor przepisze `FeedbackPanel`, który K4 już ostylował. Przy wklejaniu U3 dopisz jedno zdanie:

```
FeedbackPanel ma już wygląd z K4 (PR #33): Zasada serifem jako jedyne złoto,
czerwona krawędź „Twój wybór”, karta z liniami między sekcjami, rytm 8 pt.
Przy przenoszeniu do ExplanationView zachowaj ten wygląd 1:1 — zmieniasz
strukturę, nie styl. Screenshoty przed/po tego samego pytania.
```

**Plik 05** zostaje na koniec. P2 i tak ma sens dopiero po wsadzie bloków v3, a ten wymaga U1.

| Kolejność | Co | Skąd |
|---|---|---|
| 1 | H0 — hotfix zamykania sesji (+ decyzja o backfillu) | 06 |
| 2 | H1–H5 — kółka, brak auto-scrolla, padding podsumowania, pigułka, „Czas” | 06 |
| 3 | K2.0 — skala typografii | 01 |
| 4 | U0–U7 — z dopiskiem przy U3 | 03 |
| 5 | wsad parsera chirurgii + poprawki 3 pytań | fabryka (04) |
| 6 | P1, P5, potem P2 i reszta | 05 |

## Human

czyli co, wklejac tylko te pola tekstowe?

## Assistant

Prawie. Zasada:

**Pliki 01 i 03 (kroki K i U):** wklejasz **tylko bloki kodu** (to, co jest w ```). Są samowystarczalne, a tekst dookoła jest dla Ciebie: kontekst i decyzje.
- Raz na początek wklej K0 albo U0, czyli otwarcie z zasadami. Potem po jednym kroku.
- Jeden krok = jeden PR. Czekasz, aż Cursor skończy, oglądasz screeny i dopiero wtedy wklejasz następny krok.

**Plik 06 (kroki H):** wklejasz **całą sekcję**, od nagłówka `## H…` do następnego `## H…`. Tutaj tekst przed blokiem kodu niesie dowody, których Cursor potrzebuje: przy H0 typy kolumn i logi 400, przy H1 i H2 decyzję i jej powód. Sam blok kodu bez tego tekstu będzie słabszy.

**Czego NIE wklejasz do Cursora:**
- **Backfill w H0:** dopiero po Twojej decyzji (sesje tak/nie, XP tak/nie). Wtedy wklejasz jego blok jako osobny PR.
- **H6:** to robota na danych i weryfikacja w źródłach, nie kod.
- **SQL w pliku 05 (P4):** to do Supabase SQL Editor, i tak już go policzyłem.
- **Plik 02 (standard):** Cursor dostaje go jako plik do repo w U0 (`docs/UFO-3.0.md`). Nie wklejasz go jako prompt.
- **Zip fabryki (04):** do okna Claude albo na dysk obok fabryki, nie do Cursora.

**Dziś w praktyce:**
1. Cała sekcja **H0** → PR → deploy.
2. Sekcje **H1–H5** w jednym promptcie → PR.
3. Blok kodu **K2.0** z pliku 01 → PR (screeny przed i po).

## Human

Czyli co zrobic z backfillem? XD

## Assistant

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: 06-CURSOR-POPRAWKI-2026-10-07.md**

Proponuję **zrobić backfill**. Wpisałem tę decyzję do pliku 06, więc nie musisz już nic wybierać.

**Co odtwarzamy:**
- **5 219 sesji → zamknięte.** Statystyki i historia nauki staną się spójne. Bez tego wyglądałoby to tak, jakby ludzie od września nic nie robili.
- **XP → dopisane.** Ludzie je realnie zarobili, a liczymy je tą samą funkcją co aplikacja. Skok XP w profilu jest tu uczciwy.
- **Streak → przeliczony z dat sesji.** Wcześniej pisałem, żeby go nie ruszać, ale zmieniam zdanie. Po wdrożeniu H0 każdemu zresetowałby się streak do 1, bo `last_active_date` stoi od września. Przeliczenie z dni, w których ktoś miał sesję, jest proste i daje prawdziwą wartość.
- **Insighty i gotowość → nie.** Przeliczą się same przy następnej sesji. Liczenie ich wstecz dla 5 tys. sesji to dużo roboty i nic nie daje.

**Kolejność:**
1. Wklejasz **H0** (bez bloku backfillu) → PR → deploy.
2. Sprawdzasz, że nowa sesja się zamyka: zrób jedną sesję i podeślij mi znak, sprawdzę w bazie.
3. Wklejasz **blok backfillu** z H0 (w pliku pod nagłówkiem „Backfill — decyzja”) → PR. Cursor odpala najpierw **dry-run**, który tylko czyta. Raport pokazuje, ile sesji, ilu użytkowników i ile XP.
4. Podsyłasz mi raport. Jeśli liczby się zgadzają (około 5,2 tys. sesji, około 161 osób), odpalasz `--apply`.

Skrypt jest idempotentny, więc przypadkowe drugie uruchomienie niczego nie zdubluje.

## Human

ale co ma zrobic ten backfill i czy ja cos musze decydowac oprocz wklejenia go?

## Assistant

Nic nie musisz decydować, decyzje są już wpisane w prompt. Robisz tylko dwie rzeczy: wklejasz go we właściwym momencie i dajesz „zielone światło” po obejrzeniu raportu.

**Co robi backfill, na prostym przykładzie**

Każda sesja kończy się zapisem „zamknięte, czas, wynik, XP”. Od 5 września ten zapis się wywalał, więc ślad w bazie wygląda tak:
- **odpowiedzi** na pytania są zapisane, nic nie zginęło;
- **sesja** wisi jako niezakończona;
- **profil** stoi w miejscu: XP nie rośnie, streak i „ostatnio aktywny” zatrzymały się na wrześniu.

H0 naprawia to tylko na przyszłość. Backfill to jednorazowy skrypt, który uzupełnia przeszłość na podstawie zapisanych odpowiedzi:
1. **Zamyka 5 219 wiszących sesji.** Ustawia „zakończona”, czas zakończenia, długość, trafność i XP z tej sesji.
2. **Dopisuje XP** do profili 161 osób, czyli sumę XP z ich zamkniętych właśnie sesji.
3. **Przelicza streak** z dni, w których ktoś faktycznie się uczył.
4. **Nie rusza niczego innego.** Gotowość i insighty przeliczą się same przy następnej sesji danej osoby.

Bez backfillu każdy, kto uczył się od września, po H0 zobaczy streak „1 dzień” i XP sprzed miesiąca, jakby tego czasu nie było.

**Twoja rola**
1. Najpierw wklejasz **H0**, czekasz na deploy i robisz jedną testową sesję. Napisz mi wtedy, sprawdzę w bazie, czy się zamknęła.
2. Potem wklejasz **blok backfillu**. Cursor napisze skrypt i odpali go w trybie podglądu (dry-run), który niczego nie zmienia, tylko pokazuje raport.
3. **Raport podsyłasz mi.** Jeśli liczby się zgadzają (około 5,2 tys. sesji, około 161 osób, sensowne XP na osobę), mówię „puszczaj”. Wtedy uruchamiasz go z `--apply` i wpisujesz „TAK”.

Skrypt sprawdza, co już zrobił, więc drugie uruchomienie niczego nie zdubluje.

## Human

zrobilem sesje

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__query_logs]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: 06-CURSOR-POPRAWKI-2026-10-07.md**

H0 działa: Twoja sesja z 15:27 zamknęła się poprawnie (zapis 204 zamiast 400, `is_completed`, 10 XP, insighty policzone). Sprawdzając tę samą sesję znalazłem jednak drugi, starszy bug.

## Profile są zamrożone od 15 czerwca

Po Twojej sesji XP i streak w profilu nie drgnęły, a `last_active_date` = 14 czerwca. Sprawdziłem całą bazę: **żaden z 697 profili nie ma aktywności po 15.06.**

**Przyczyna:**
1. Trigger `protect_profile_privileged_columns` ma bronić XP i streaka przed zmianą przez zwykłego użytkownika.
2. Serwer rozpoznaje po ustawieniu `request.jwt.claim.role`.
3. Nowszy Supabase (PostgREST) tego ustawienia już nie wypełnia.
4. Trigger traktuje więc serwer jak zwykłego usera i po cichu cofa każdą zmianę: XP, streak, ostatnią aktywność, gotowość, percentyl i liczbę odpowiedzi.

**Dowód:** u 486 osób XP w profilu równa się co do punktu sumie XP z sesji sprzed 16 czerwca. Brakuje łącznie **6,28 mln XP u 467 osób**. Streak „4 dni” w nagłówku to wartość z czerwca.

**Naprawa:** migracja 1b z Twojego `PLAN-ZABEZPIECZENIE-BAZY-PYTAN.md`. Ten plan już przewidział ten problem, tylko migracja nie została wgrana. To jedna zmiana funkcji w SQL, bez Cursora: trigger zacznie rozpoznawać serwer po `current_user`.

**Mogę ją wgrać na produkcję teraz, potrzebuję tylko Twojego „tak”.** Zmienia jedną funkcję, nie dotyka danych. Od razu po tym sprawdzę na Twojej następnej sesji, że XP i streak rosną.

## Co to zmienia w backfillu

Przepisałem prompt backfillu w pliku 06 i nic więcej nie musisz decydować:
- **Sesje:** jak wcześniej, zamyka 5 219 wiszących.
- **Profile:** XP, streak, ostatnia aktywność i liczba odpowiedzi są przeliczane z całej historii sesji. Skrypt ustawia wartości, a nie je dodaje, więc kolejne uruchomienie niczego nie zdubluje.
- **Kolejność:** najpierw migracja 1b, potem backfill. Skrypt sam sprawdza, czy migracja jest na bazie, i bez niej się nie uruchomi.

**Kolejka:**
1. Twoje „tak” → wgrywam 1b → robisz jedną sesję → potwierdzam.
2. Wklejasz do Cursora blok backfillu z H0 (pod „Backfill — po migracji 1b”) → raport z dry-run → podsyłasz mi → `--apply`.
3. H1–H5, potem K2.0.

## Human

tak xd

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

Migracja jest już na produkcji, trigger poprawiony.

**Sprawdziłem ją w transakcji, którą potem wycofałem, więc żadne dane się nie zmieniły:**
- **Serwer (service_role)** zmienia XP: 6185 → 6186. Działa.
- **Zwykły użytkownik (authenticated)** nadal nie może ruszyć XP: zostało 6185. Ochrona dalej działa.

Wcześniej sprawdziłem też, czy jakaś funkcja w bazie nie zmienia XP ani streaka w imieniu użytkownika, bo poprawka mogłaby otworzyć jej furtkę. Nie ma żadnej takiej funkcji.

**Teraz Ty:**
1. **Zrób jedną krótką sesję.** Sprawdzę, czy XP, streak i „ostatnia aktywność” w profilu się ruszyły. Po tej sesji streak pokaże 1 dzień, bo baza myśli, że ostatnio uczyłeś się 14 czerwca. Naprawi to backfill.
2. Potem wklej do Cursora blok backfillu z H0 (w pliku 06, pod nagłówkiem „Backfill — po migracji 1b”). Podeślij mi raport z dry-run.

## Human

zrobilem sesje. sprawdz

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

Działa. Twoja sesja z 15:34 zapisała się w profilu:

| Pole | Przed | Po |
|---|---|---|
| XP | 6185 | **6195** (+10 z tej sesji) |
| Ostatnia aktywność | 14.06 | **07.10** |
| Streak | 4 (zamrożony od czerwca) | **1**, tak jak zapowiadałem |
| Gotowość | stara | **przeliczona o 15:35** (20%) |
| Sesja | — | zamknięta, 10 s, insighty są |

Obie poprawki działają: sesje się zamykają, a profile się aktualizują. Od teraz każdy użytkownik dostaje XP, streak i gotowość normalnie.

**Rzeczy, które dalej brakują, naprawi backfill:**
- 10 XP z Twojej sesji o 15:27, sprzed poprawki triggera;
- około 6,3 mln XP u 467 osób od czerwca;
- prawdziwe streaki, zamiast „1 dzień” u każdego po najbliższej sesji;
- 5 219 niezamkniętych sesji.

**Następny krok:** wklej do Cursora blok backfillu z H0 (plik 06, pod nagłówkiem „Backfill — po migracji 1b”). Gdy Cursor pokaże raport z dry-run, podeślij mi go. Sprawdzę liczby i dam znać, czy puszczać `--apply`.

## Human

wypchnac na maina tego backfilla?
Backfill jest w osobnym PR, bez zapisu na bazę: https://github.com/miuoshk/KursNaLDEK/pull/42

Dry-run na produkcji przeszedł. Trigger `protect_profile_privileged_columns` zawiera `current_user`, więc skrypt nie przerwał startu. Raport: `scripts/out/backfill-2026-10-07T13-58-50-794Z.md`.

- **5219** sesji do zamknięcia (od 5.09, 15:00 UTC, odpowiedzi ≥ `total_questions`)
- **643** userów z sesją, **638** profili do ustawienia z historii
- zmiana XP: min 0, mediana 7655, max 114120, suma **6 980 880**
- **37** profili ma już xp wyższe niż suma z sesji — te xp zostają, lista jest w raporcie

U dziesięciu największych zmian streak po przeliczeniu wychodzi 0, bo ich ostatni dzień z zamkniętą sesją jest wcześniejszy niż wczoraj.

`--apply` nie był odpalany. Po akceptacji raportu: `node scripts/backfill-session-completion.mjs --apply` i wpisanie `TAK`. Drugie uruchomienie nic nie zmienia.

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Na razie nie mergować i nie puszczać `--apply`.** Liczby z raportu sprawdziłem w bazie, zgadzają się z moimi. PR ma jednak jeden problem z prywatnością, a formuła XP źle liczy części użytkowników. Obie rzeczy da się naprawić jednym promptem.

## 1. W publicznym repo leżą dane użytkowników

Repo `miuoshk/KursNaLDEK` jest **publiczne**: sklonowałem je bez logowania. PR #42 usuwa z `.gitignore` linię `/scripts/out/` i commituje raport, w którym są UUID-y, nicki (część to imiona i nazwiska) oraz XP użytkowników. Ten commit już teraz jest widoczny publicznie na branchu PR-a.

## 2. Formuła XP krzywdzi osoby, które resetowały postęp

Skrypt ustawia XP na sumę XP ze wszystkich sesji, a gdy obecne XP jest wyższe, zostawia obecne. To zawodzi u kogoś, kto kiedyś zresetował przedmiot:
1. reset usuwa sesje, ale XP w profilu zostaje;
2. suma z historii jest więc niższa niż obecne XP;
3. skrypt zostawia obecne XP;
4. przepada wszystko, co ta osoba zarobiła od czerwca.

Dotyczy to tych 37 osób z tabelki „xp wyższe niż historia”, w tym Twojego konta `mk`.

Poprawna formuła: **obecne XP + XP z sesji zamkniętych w okresie zamrożenia**. Moment zamrożenia ustaliłem z danych. Najwięcej profili (518) zgadza się z historią co do punktu dokładnie dla stanu na **16.06.2026 00:00** czasu polskiego. Koniec okresu to 7.10 około 15:32, kiedy wgrałem poprawkę triggera. Twoja sesja z 15:34 już się normalnie zapisała, więc jej nie liczymy drugi raz. U osób bez resetów wynik jest identyczny jak w obecnym skrypcie, a u tych 37 przestaje ginąć XP.

**Sprawdzenie sensowności:** rekordzistka „Ola”, +114 tys. XP, ma od maja 572 sesje i 23 421 pytań, czyli około 4 XP na pytanie. To realne liczby, nie błąd.

## Prompt do Cursora (wklej w PR #42)

```
Dwie poprawki w PR #42 przed merge. Nie uruchamiaj --apply.

1. PRYWATNOŚĆ — repo jest publiczne.
   - Przywróć w .gitignore linię /scripts/out/ i usuń wyjątek
     !backfill-*.md z scripts/out/.gitignore.
   - Usuń scripts/out/backfill-2026-10-07T13-58-50-794Z.md z repo.
   - Przepisz historię brancha tak, żeby żaden commit nie zawierał raportu
     (interactive rebase albo nowy branch z czystymi commitami),
     git push --force-with-lease. Sprawdź: git log -p origin/<branch> --
     scripts/out/ jest pusty.
   - Raport zostaje tylko lokalnie. W treści PR wklej wyłącznie liczby
     zbiorcze (bez UUID i nicków).

2. FORMUŁA XP — zamiast „xp = max(obecne, Σ historii)”:
   xp_nowe = xp_obecne + Σ xp_earned sesji zamkniętych w oknie zamrożenia
   triggera: completed_at >= '2026-06-15 22:00:00+00' (16.06 00:00 Warsaw)
   AND completed_at < '2026-10-07 13:32:00+00' (wgranie poprawki triggera),
   łącznie z sesjami zamykanymi przez ten backfill (ich completed_at =
   ostatnia odpowiedź, więc mieszczą się w oknie). Okno jako stałe
   z komentarzem, skąd się wzięły.
   - Ta formuła nie jest idempotentna, więc: nowa tabela
     public.maintenance_runs (key text primary key, applied_at timestamptz
     default now(), details jsonb), RLS włączone, bez grantów dla
     anon/authenticated. Aktualizacja profili idzie w JEDNEJ transakcji
     (638 wierszy) razem z insert into maintenance_runs
     ('backfill-session-completion-2026-10-07'); jeśli klucz istnieje —
     skrypt kończy się bez zapisu profili. Zamykanie sesji zostaje
     w partiach (jest idempotentne samo w sobie).
   - Raport: usuń sekcję „xp wyższe niż historia”, dodaj kontrolę:
     liczba profili, dla których nowa formuła daje inny wynik niż stara
     (oczekiwane ~37) + min/mediana/max różnicy.
   - Test w backfillSessionCompletion.spec.mjs: user z resetem (obecne xp
     > Σ historii) dostaje obecne + Σ okna; user bez resetu — wynik równy
     staremu; drugie uruchomienie z kluczem w maintenance_runs nie zmienia
     profili.
   Streak, last_active_date, questions_answered_total — bez zmian.

Po poprawkach: nowy dry-run, liczby zbiorcze w opisie PR.
```

**Potem:** podsyłasz mi nowe liczby. Jeśli się zgadzają, merge i `--apply`.

## Przy okazji: całe repo jest publiczne

W `exports/` leży ponad 100 plików (9 MB), w tym batche pytań w SQL i JSON z kluczami. Plan zabezpieczenia bazy pytań, nad którym pracujesz, niewiele da, jeśli całe pytania leżą w publicznym repo. Zmiana na prywatne to jedno kliknięcie: GitHub → Settings → General → Danger Zone → Change visibility → Private. Vercel działa dalej bez zmian, bo ma własny dostęp przez integrację.

## Human

PR #42 jest poprawiony i wypchnięty bez `--apply`: https://github.com/miuoshk/KursNaLDEK/pull/42

Raport z nickami i UUID nie jest już w historii tego brancha. `git log main..origin/backfill/session-completion -- scripts/out/` jest pusty. Pełny `git log origin/backfill/session-completion -- scripts/out/` pokazuje tylko starszy commit z `main` (`2a6318d`), który dodał `scripts/out/.gitignore`. Oba pliki raportu zostały na dysku.

XP to teraz `xp obecne + Σ xp_earned` sesji zamkniętych od 16.06 00:00 czasu warszawskiego do wgrania poprawki triggera. Zapis profili idzie jedną transakcją razem z kluczem w `maintenance_runs`; drugi raz profili nie ruszy. Streak, data aktywności i liczba odpowiedzi są po staremu.

Nowy dry-run (2026-10-07 21:05 UTC):

- sesje do zamknięcia: **5219**
- profile do zapisu: **638**
- zmiana XP: min **0**, mediana **8775**, max **114120**, suma **7 854 890**
- nowa formuła różni się od starej u **160** profili, nie u ~37. Różnica (nowa − stara): min **-1580**, mediana **3290**, max **35885**

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

Prawie gotowe. Liczby sprawdziłem w bazie sam: zgadzają się, a te 160 profili zamiast ~37 też mają wytłumaczenie. Przed `--apply` trzeba zmienić jedną linijkę.

## Skąd 160 i skąd ujemne różnice

Porównałem obecne XP w profilu z sumą XP z sesji, które profil powinien już mieć (sprzed zamrożenia i po poprawce triggera). Wychodzą trzy grupy:

| Grupa | Ile | Co to znaczy | Lepsza formuła |
|---|---|---|---|
| XP = historia | 465 | zwykli użytkownicy | obie dają to samo |
| XP > historia | 146 | resety przedmiotów (sesje usunięte, XP zostało) | **nowa**: obecne + okno |
| XP < historia | 32 | profil już **przed** czerwcem zgubił trochę XP (mediana 250, maks. 1580) | **stara**: suma z historii |

Ujemne różnice (min −1580) to właśnie te 32 osoby. Dostałyby mniej, niż wynika z ich sesji. To starszy, drobny rozjazd, niezwiązany z triggerem, ale nie ma powodu go utrwalać.

**Rozwiązanie:** brać większą z dwóch wartości. Każda grupa dostaje wtedy poprawny wynik i nikt nie traci.

## Prompt do Cursora (PR #42)

```
Jedna zmiana w formule XP w backfillu, nic więcej:
xp_nowe = max(xp_obecne + Σ xp_earned w oknie zamrożenia,
              Σ xp_earned ze wszystkich zamkniętych sesji usera)
(obie sumy liczone już z sesjami zamykanymi przez ten backfill).
Uzasadnienie w komentarzu: 146 profili ma xp > historii (resety — chroni
pierwszy człon), 32 profile mają xp < historii sprzed czerwca (starszy
rozjazd — chroni drugi człon). Klucz w maintenance_runs bez zmian.
Test: przypadek „xp < historii” → wynik = Σ historii; reset → obecne + okno;
zwykły user → bez zmian. Raport: liczba profili, w których wygrał drugi
człon (oczekiwane ~32), i nowa suma XP. Nowy dry-run, liczby w opisie PR.
```

## Potem

1. Podsyłasz mi nowe liczby. Spodziewam się: 5219 sesji, 638 profili, około 32 profile, w których wygrywa historia, i brak ujemnych różnic.
2. Jeśli się zgadzają: merge, potem `node scripts/backfill-session-completion.mjs --apply` i `TAK`.
3. Po `--apply` sprawdzę w bazie, że zostały zero niezamkniętych pełnych sesji i że wpis w `maintenance_runs` istnieje. Sprawdzę też losowe profile, w tym Twój.

Repo jest dalej publiczne? Usunięty raport mógł zostać dostępny przez stary hash commitu, a w `exports/` dalej leżą pytania. Przełączenie na prywatne zamyka oba tematy naraz.

## Human

Formuła XP w backfillu to teraz większa z dwóch sum: obecne XP plus okno zamrożenia, albo cała historia zamkniętych sesji. Klucz w `maintenance_runs` jest bez zmian. `--apply` nie był uruchamiany.

Dry-run z 8 października, 17:02 UTC, jest w opisie https://github.com/miuoshk/KursNaLDEK/pull/42:

- sesje do zamknięcia: **5219**
- profile do zapisu: **638**
- drugi człon (suma historii) wygrał u **32** profili
- suma zmiany XP: **7 866 345** (min 0, mediana 8885, max 114120)

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

Liczby się zgadzają, możesz puszczać.

**Co sprawdziłem:**
- **32 profile, w których wygrywa historia:** dokładnie tyle, ile wyszło mi z bazy.
- **Minimalna zmiana XP = 0:** nikt nie traci.
- **Suma wzrosła o ok. 11,5 tys. XP względem poprzedniego dry-runu:** to właśnie zaległość tych 32 osób (mediana 250, maks. 1580 na osobę). Pasuje.
- **Tabela `maintenance_runs` jest na produkcji:** pusta, RLS włączone, `anon` i `authenticated` nie mają do niej dostępu. Blokada przed drugim uruchomieniem zadziała.

**Teraz:**
1. Merge PR #42.
2. `node scripts/backfill-session-completion.mjs --apply`, potem `TAK`.
3. Napisz, gdy skończy. Sprawdzę w bazie:
   - że nie został ani jeden pełny, niezamknięty seans od 5.09;
   - że wpis w `maintenance_runs` istnieje;
   - suma XP i kilka losowych profili, w tym Twój;
   - streaki po przeliczeniu.

## Human

Backfill się skończył. Zapis przeszedł do końca.

PR #42 jest na `main`. Pierwsza próba zapisu sesji padła, bo upsert wymagał kolumny `mode`; partia się cofnęła i nic nie zostało zmienione. Zamknięcie sesji idzie teraz zwykłym UPDATE (`758a1f4` na `main`). Drugie `--apply` z `TAK` doszło do końca:

- sesje: 11 partii, **5219** zamkniętych
- profile: jedna transakcja, **638** wierszy
- suma zmiany XP z planu: **7 866 345**
- drugi człon formuły wygrał u **32** profili

Klucz to `backfill-session-completion-2026-10-07`. Możesz sprawdzać bazę.

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

Backfill przeszedł czysto, w bazie wszystko się zgadza.

**Sesje (od 5.09):**
- Pełnych niezamkniętych sesji: **0**, wcześniej było 5 219.
- Sesji bez daty zamknięcia albo bez XP: **0**.
- Sesji z datą zamknięcia dalej niż 24 h od ostatniej odpowiedzi: **0**, więc daty są realne.
- W `maintenance_runs` jest wpis z 8.10, 17:19 UTC: 5 219 sesji, 638 profili. Ponowne uruchomienie nic nie zmieni.

**Profile (wszystkie 698):**
- Profili z XP niższym niż suma ich sesji: **0**.
- „Ostatnia aktywność” i liczba odpowiedzi: **0** rozjazdów z historią.
- Streak większy niż najdłuższy streak: **0**.
- Najnowsza aktywność to dziś (8.10), a nie 15 czerwca.

**Wyrywkowo:**
- **Twoje konto `mk`:** 7 825 XP, streak **3** (6, 7 i 8 października, trzy dni pod rząd). Działa i przeliczanie, i bieżące zapisywanie.
- **Rekordzistka** (konto z +114 tys. XP z raportu): 117 635 XP, co równa się co do punktu sumie jej sesji. Streak 0, bo ostatnio uczyła się 13.09.
- **Konta z resetem przedmiotu** mają XP wyższe niż suma sesji, zgodnie z założeniem. XP z usuniętych sesji zostało, a XP z wakacji doszło.

Streak ma dziś tylko 3 osoby. To prawda, a nie błąd: w ostatnich dwóch dniach uczyły się tylko 3 osoby.

Podsumowanie obu błędów, naprawy i weryfikacji zapisałem w projekcie jako `STAN-SESJE-I-PROFILE-2026-10-08.md`.

**Zostało z tej serii:**
- **H1–H5** z pliku 06: kółka nawigacji, brak auto-scrolla na telefonie, padding podsumowania, pusta pigułka, „Czas”.
- **K2.0** z pliku 01: skala typografii.
- **Repo na prywatne** (GitHub → Settings → Change visibility), jeśli jeszcze nie zrobione.

## Human

Jedna rzecz do świadomości

* Kontrakt ma limit 8 stwierdzeń (`statementsMax: 8`).
* W CEM było 15 pytań z 9–12 stwierdzeniami. Raport z tamtej sesji mówi, że ten limit trzeba podnieść do 12 przy U1, a w paczce jeszcze go nie podniesiono.
* W legacy protetyce pewnie się to nie zdarzy. Jeśli jednak trafi się pytanie z ponad 8 stwierdzeniami, agent dostanie fałszywy FAIL C03. Takie przypadki odłożę do osobnej listy, zamiast męczyć je w pętli.



my jakos to zmieniamy?

## Assistant

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: 04-fabryka-ufo3.zip, 02-STANDARD-UFO-3.0.md, 03-UNIFIKACJA-SZABLONY.md**

Tak, zmieniłem limit na 12. Nie było powodu odkładać tego do U1, a fałszywe FAIL-e w pętli to strata czasu agenta.

**Co zmieniłem:**
- **Fabryka (`ufo3_contract.py`):** `statementsMax` 8 → **12**. Błąd C03 pokazuje teraz zakres z konfiguracji, a nie wpisane na sztywno „2–8”.
- **Audyt (`ufo3_audit.py`):** nowy WARN **E15**. Przy 9–12 stwierdzeniach etykieta stwierdzenia powinna mieć do 40 znaków. Inaczej linie „Uznane za prawdziwe: …; Pominięte: …” robią się nieczytelne.
- **Testy:** 12 stwierdzeń przechodzi, 13 dostaje C03, długa etykieta przy 9+ dostaje E15. Cały zestaw: WSZYSTKO OK.
- **Standard (02):** limit 2–12, nota o łamaniu chipów do drugiego rzędu, E15 w tabeli bramek, wpis w changelogu (3.0.1).
- **Prompty Cursora (03):** U1 i U2 każą podnieść limit do 12 w bazie i w Zod, **także dla starych bloków v2**. Dziś aplikacja odrzuca 9+ stwierdzeń w obu miejscach (`explanationBlocks.ts:20` i funkcja SQL ze stagingu). U4 każe chipom zestawu łamać się do dwóch rzędów na telefonie.

Wszystko wgrane do projektu (`claude/ufo3/…`, `UFO-3.0-STANDARD.md`, `UFO-3.0-UNIFIKACJA-SZABLONY.md`). Nowy zip masz w plikach.

**Uwaga:** fabryka przyjmie teraz 12 stwierdzeń, ale **baza i aplikacja jeszcze nie** (do kroku U1/U2). Do tego czasu pytania z 9+ stwierdzeniami możesz produkować i audytować, ale do wsadu (`apply-blocks.mjs`) wejdą dopiero po U1. Twoja osobna lista na te przypadki dalej ma sens, tylko jako kolejka „czeka na U1”, a nie „nie przechodzi”.

## Human

Tak. Cała unifikacja UFO jest na `origin/main`, w czterech commitach od `bd72577` do `69ad918`: dokumentacja, kontrakt w repozytorium, Zod i jeden widok wyjaśnienia dla sesji, podsumowania, katalogu i admina. Nic z tej roboty nie zostało nievypchnięte.

Na produkcyjnej bazie kontrakt v3 nadal nie jest włączony. Plik SQL wjechał razem z kodem, ale nie był odpalany na produkcji. Pytania tam zostają w wersji 2, a nowy widok je rysuje.

Lokalnie, poza tym stosem, leżą dwie rzeczy, których nie braliśmy do commita: zmiana w `scripts/2026-06-26-kalkulator-tdabc-schema.sql` i paczka zrzutów z kroku 6.

## Assistant

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

W bazie zgadza się wszystko poza jednym szczegółem:

| | Produkcja | Staging (`ufo-staging`) |
|---|---|---|
| `statement_set` (v2) | **jest**, migracja `ufo_statement_set` z dziś 19:29 | jest |
| Kontrakt v3 (`pivot`, `version 3`) | **nie ma** | **też nie ma** |
| Limit stwierdzeń w bazie | **8** (`statements > 8` = odrzucone) | 8 |
| Pytania z blokami | 67, wszystkie v2, zero `statement_set` | — |

Krok 0 z U1 (wgranie `statement_set` na produkcję) jest więc zrobiony. Właściwy U1 (v3) nie wszedł nigdzie, nawet na staging. Nowy widok rysuje v2, więc w aplikacji nic się nie psuje. Do bazy nie da się jednak jeszcze wgrać niczego z fabryki 3.0.

**Repo jest już prywatne.** Dobrze. Przy okazji straciłem do niego dostęp z tej sesji, więc pliku SQL z v3 nie mogę przejrzeć. Masz dwie opcje:
- podłącz repo do sesji (GitHub → Claude, dostęp do `KursNaLDEK`),
- albo wklej mi treść pliku SQL z v3.

**Zanim v3 pójdzie na bazę, sprawdzę w tym pliku trzy rzeczy:**
- Limit stwierdzeń to **12**, zarówno w gałęzi v3, jak i w gałęzi v2 `statement_set`. Dziś na produkcji jest 8, więc pytania CEM z 9–12 stwierdzeniami odbiją się nawet w starym formacie.
- Regexy reguł T1–T9 używają `\m`/`\M`/`\y`, a nie `\b`. W Postgresie `\b` to backspace i reguła po cichu nigdy nie łapie.
- Gałąź v2 renderuje się bajt w bajt jak dziś. Dowód: md5 renderu dla 67 pytań przed i po.

Potem kolejność: staging → testy z `scripts/tests/ufo3_valid.sql` → wsad 3 poprawionych pytań (`poprawki-chs-ufo3.apply.jsonl`) na stagingu → produkcja. Mogę wgrać sam przez Supabase, tak jak trigger, jeśli dasz znać.

**Te dwie rzeczy lokalnie:**
- **`kalkulator-tdabc-schema.sql`:** to osobny temat (kalkulator), zostaw poza stosem UFO. Zrób osobny commit, kiedy będziesz wiedział, co tam jest zmienione.
- **Zrzuty z kroku 6:** nie commituj ich wcale, nawet do prywatnego repo. To dane z bazy, a repo już raz było publiczne. Najlepiej trzymać je poza katalogiem repo albo dopisać ścieżkę do `.gitignore`.

**Kolejka:**
1. Przegląd SQL v3 → U1 na staging → produkcja.
2. Wsad 3 poprawionych pytań, potem przepisywanie 67 draftów (strumienie A i B fabryki).
3. Jeśli jeszcze nie weszły: H1–H5 (kółka, auto-scroll, padding, pigułka, „Czas”) i K2.0 (skala typografii).

## Human

a mozesz to SQLowe zrobic?

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `20261008_ufo3_contract.sql`**

```sql
-- UFO 3.0 — kontrakt v3 w bazie (walidacja + render), bez zmiany zachowania v2.
--
-- Plan:
--   1. Kopia obecnych funkcji jako *_v2 (dynamicznie, z pg_get_functiondef),
--      z jedną zmianą: limit stwierdzeń statement_set 8 → 12.
--   2. Nowe funkcje v3: ufo3_text_issue, ufo3_parse_option_set,
--      explanation_blocks_valid_v3, render_explanation_blocks_v3.
--   3. explanation_blocks_valid / render_explanation_blocks (ta sama sygnatura,
--      ten sam OID — constraint questions_explanation_blocks_chk i triggery bez
--      zmian) stają się dyspozytorami: version 3 → v3, reszta → v2.
--
-- Regexy: w PostgreSQL \b to backspace, granice słów to \m \M \y.
-- Down: na końcu pliku (zakomentowane).

BEGIN;

-- 1. Kopie v2 -----------------------------------------------------------------
DO $mig$
DECLARE
  d text;
  n integer;
BEGIN
  d := pg_get_functiondef('public.explanation_blocks_valid(jsonb,jsonb,text)'::regprocedure);
  IF position('explanation_blocks_valid_v3' IN d) > 0 THEN
    RAISE EXCEPTION 'explanation_blocks_valid jest już dyspozytorem — migracja była uruchomiona';
  END IF;
  n := (length(d) - length(replace(d, '''statements'') > 8 THEN', ''))) / length('''statements'') > 8 THEN');
  IF n <> 1 THEN
    RAISE EXCEPTION 'oczekiwano dokładnie 1 limitu stwierdzeń > 8, jest %', n;
  END IF;
  d := replace(d, '''statements'') > 8 THEN', '''statements'') > 12 THEN');
  d := replace(d, 'FUNCTION public.explanation_blocks_valid(', 'FUNCTION public.explanation_blocks_valid_v2(');
  EXECUTE d;

  d := pg_get_functiondef('public.render_explanation_blocks(jsonb,jsonb,text)'::regprocedure);
  d := replace(d, 'FUNCTION public.render_explanation_blocks(', 'FUNCTION public.render_explanation_blocks_v2(');
  EXECUTE d;
END
$mig$;

-- 2a. Reguły treści T1–T9 (bez T6, który dotyczy tylko komentarzy do opcji) --
CREATE OR REPLACE FUNCTION public.ufo3_text_issue(p text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  i integer;
  cp integer;
BEGIN
  IF p IS NULL THEN
    RETURN 'null';
  END IF;
  -- T1: słowo odpowiedź/opcja/wariant (dowolna odmiana) + wielka litera A–F jako osobny wyraz
  IF p ~ '\m([Oo]dpowied\w*|[Oo]pcj\w*|[Ww]ariant\w*)\s+\(?[A-F]\M' THEN RETURN 'T1'; END IF;
  -- T2: nagłówek markdown
  IF p ~ ('(^|' || chr(10) || ')#{1,6}\s') THEN RETURN 'T2'; END IF;
  -- T3: emoji (dozwolone ♀ ♂)
  FOR i IN 1..char_length(p) LOOP
    cp := ascii(substr(p, i, 1));
    IF cp IN (9792, 9794) THEN CONTINUE; END IF;
    IF (cp BETWEEN 9728 AND 10175) OR (cp BETWEEN 11008 AND 11263)
       OR (cp BETWEEN 126976 AND 129791) OR cp = 65039 THEN
      RETURN 'T3';
    END IF;
  END LOOP;
  -- T4: meta-odwołania do źródła
  IF p ~* '(zgodnie z materiałem|w tym( samym)? podziale|według (skryptu|źródła|podręcznika|autorów)|materiał (podaje|wymienia)|w prezentacji|jak podano)' THEN
    RETURN 'T4';
  END IF;
  -- T5: formy rodzajowe 2. os.
  IF p ~* '\m\w+(łeś|łaś|łbyś|łabyś)\M' OR p ~* '\mpewn(y|a) jesteś\M' OR p ~* '\mjesteś pewn(y|a)\M' THEN
    RETURN 'T5';
  END IF;
  -- T7: odwołania pozycyjne
  IF p ~* '(wszystkie|żadna|żaden|żadne) z powyższych' THEN RETURN 'T7'; END IF;
  -- T8: prosty cudzysłów
  IF position('"' IN p) > 0 THEN RETURN 'T8'; END IF;
  -- T9: niewypełniony znacznik
  IF p ~ '\mTODO\M' THEN RETURN 'T9'; END IF;
  RETURN NULL;
END;
$fn$;

-- 2b. Opcja zestawieniowa → numery stwierdzeń ('2, 4 i 5', 'tylko 1', 'wszystkie wymienione')
CREATE OR REPLACE FUNCTION public.ufo3_parse_option_set(p text, n_statements integer)
RETURNS integer[]
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  t text;
  nums integer[];
BEGIN
  IF p IS NULL THEN RETURN NULL; END IF;
  t := rtrim(lower(btrim(p)), '.');
  IF t IN ('wszystkie wymienione', 'wszystkie', 'wszystkie stwierdzenia') THEN
    RETURN ARRAY(SELECT generate_series(1, n_statements));
  END IF;
  t := regexp_replace(t, '^(tylko|wyłącznie)\s+', '');
  IF t !~ '^\d+(\s*,\s*\d+)*(\s*,?\s+(i|oraz)\s+\d+)?$' THEN
    RETURN NULL;
  END IF;
  SELECT array_agg(m[1]::integer ORDER BY m[1]::integer) INTO nums
  FROM regexp_matches(t, '(\d+)', 'g') AS m;
  IF 0 = ANY (nums) OR (SELECT count(DISTINCT x) FROM unnest(nums) x) <> array_length(nums, 1) THEN
    RETURN NULL;
  END IF;
  RETURN nums;
END;
$fn$;

-- 2c. Walidacja v3 (sekcje 3–4 standardu; C07 i E* liczy fabryka/admin) -------
CREATE OR REPLACE FUNCTION public.explanation_blocks_valid_v3(blocks jsonb, options jsonb, correct_option_id text)
RETURNS boolean
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  qtype text;
  key text;
  s text;
  opt jsonb;
  opt_ids text[] := ARRAY[]::text[];
  non_key text[];
  raw text;
  row_ jsonb;
  cell jsonb;
  width integer;
  stmt jsonb;
  st_ids text[] := ARRAY[]::text[];
  st_nums integer[] := ARRAY[]::integer[];
  true_ids text[] := ARRAY[]::text[];
  declared text[];
  parsed integer[];
  expected text[];
  sigs text[] := ARRAY[]::text[];
  sig text;
  n_st integer;
BEGIN
  IF blocks IS NULL OR jsonb_typeof(blocks) <> 'object' THEN RETURN false; END IF;
  IF (blocks -> 'version') IS DISTINCT FROM '3'::jsonb THEN RETURN false; END IF;
  IF jsonb_typeof(options) <> 'array' THEN RETURN false; END IF;

  SELECT coalesce(array_agg(e ->> 'id'), ARRAY[]::text[]) INTO opt_ids FROM jsonb_array_elements(options) e;
  IF array_length(opt_ids, 1) IS NULL
     OR (SELECT count(DISTINCT x) FROM unnest(opt_ids) x) <> array_length(opt_ids, 1)
     OR NOT (correct_option_id = ANY (opt_ids)) THEN
    RETURN false;
  END IF;
  non_key := array_remove(opt_ids, correct_option_id);

  -- T1–T5, T7–T9 na każdym stringu
  FOR s IN SELECT jsonb_array_elements_text(jsonb_path_query_array(blocks, 'strict $.** ? (@.type() == "string")')) LOOP
    IF public.ufo3_text_issue(s) IS NOT NULL THEN RETURN false; END IF;
  END LOOP;

  -- takeaway (obowiązkowe, ≤ 200, bez bolda i list) — C02, C03, C08
  IF jsonb_typeof(blocks -> 'takeaway') <> 'string' THEN RETURN false; END IF;
  raw := blocks ->> 'takeaway';
  IF btrim(raw) = '' OR char_length(raw) > 200 OR position('**' IN raw) > 0
     OR raw ~ ('(^|' || chr(10) || ')\s*[-*]\s') THEN
    RETURN false;
  END IF;

  -- trap (opcjonalne, ≤ 350)
  IF blocks ? 'trap' THEN
    IF jsonb_typeof(blocks -> 'trap') <> 'string' THEN RETURN false; END IF;
    raw := blocks ->> 'trap';
    IF btrim(raw) = '' OR char_length(raw) > 350 THEN RETURN false; END IF;
  END IF;

  -- contrast (opcjonalne, 2–5 wierszy × 2–3 kolumny, równa szerokość, komórka ≤ 80)
  IF blocks ? 'contrast' THEN
    IF jsonb_typeof(blocks -> 'contrast') <> 'array'
       OR jsonb_array_length(blocks -> 'contrast') NOT BETWEEN 2 AND 5 THEN
      RETURN false;
    END IF;
    width := NULL;
    FOR row_ IN SELECT value FROM jsonb_array_elements(blocks -> 'contrast') LOOP
      IF jsonb_typeof(row_) <> 'array' OR jsonb_array_length(row_) NOT BETWEEN 2 AND 3 THEN RETURN false; END IF;
      IF width IS NULL THEN width := jsonb_array_length(row_);
      ELSIF width <> jsonb_array_length(row_) THEN RETURN false; END IF;
      FOR cell IN SELECT value FROM jsonb_array_elements(row_) LOOP
        IF jsonb_typeof(cell) <> 'string' THEN RETURN false; END IF;
        raw := cell #>> '{}';
        IF btrim(raw) = '' OR char_length(raw) > 80 THEN RETURN false; END IF;
      END LOOP;
    END LOOP;
  END IF;

  qtype := blocks ->> 'questionType';

  IF qtype = 'single_best_answer' THEN
    FOR key IN SELECT jsonb_object_keys(blocks) LOOP
      IF NOT key = ANY (ARRAY['version','questionType','takeaway','correctReason','distractors','pivot','trap','contrast']) THEN
        RETURN false;
      END IF;
    END LOOP;
    IF jsonb_typeof(blocks -> 'correctReason') <> 'string' THEN RETURN false; END IF;
    raw := blocks ->> 'correctReason';
    IF btrim(raw) = '' OR char_length(raw) > 900 THEN RETURN false; END IF;

    -- distractors: dokładnie wszystkie opcje poza kluczem, ≤ 350, bez trybu rozkazującego (T6)
    IF jsonb_typeof(blocks -> 'distractors') <> 'object' THEN RETURN false; END IF;
    IF (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'distractors') k)
       IS DISTINCT FROM (SELECT array_agg(k ORDER BY k) FROM unnest(non_key) k) THEN
      RETURN false;
    END IF;
    FOR key IN SELECT jsonb_object_keys(blocks -> 'distractors') LOOP
      IF jsonb_typeof((blocks -> 'distractors') -> key) <> 'string' THEN RETURN false; END IF;
      raw := (blocks -> 'distractors') ->> key;
      IF btrim(raw) = '' OR char_length(raw) > 350
         OR raw ~* '^\s*(usuń|dodaj|zaznacz|wybierz|pamiętaj|należy pamiętać)\M' THEN
        RETURN false;
      END IF;
    END LOOP;

    -- pivot {option, criterion}
    IF jsonb_typeof(blocks -> 'pivot') <> 'object'
       OR (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'pivot') k) IS DISTINCT FROM ARRAY['criterion','option']
       OR jsonb_typeof(blocks #> '{pivot,option}') <> 'string'
       OR NOT ((blocks #>> '{pivot,option}') = ANY (non_key))
       OR jsonb_typeof(blocks #> '{pivot,criterion}') <> 'string'
       OR btrim(blocks #>> '{pivot,criterion}') = ''
       OR char_length(blocks #>> '{pivot,criterion}') > 120 THEN
      RETURN false;
    END IF;
    RETURN true;

  ELSIF qtype = 'statement_set' THEN
    FOR key IN SELECT jsonb_object_keys(blocks) LOOP
      IF NOT key = ANY (ARRAY['version','questionType','takeaway','correctReason','statements','optionStatements','pivot','trap','contrast']) THEN
        RETURN false;
      END IF;
    END LOOP;
    IF blocks ? 'correctReason' THEN
      IF jsonb_typeof(blocks -> 'correctReason') <> 'string' THEN RETURN false; END IF;
      raw := blocks ->> 'correctReason';
      IF btrim(raw) = '' OR char_length(raw) > 300 THEN RETURN false; END IF;
    END IF;

    IF jsonb_typeof(blocks -> 'statements') <> 'array' THEN RETURN false; END IF;
    n_st := jsonb_array_length(blocks -> 'statements');
    IF n_st NOT BETWEEN 2 AND 12 THEN RETURN false; END IF;

    FOR stmt IN SELECT value FROM jsonb_array_elements(blocks -> 'statements') LOOP
      IF jsonb_typeof(stmt) <> 'object' THEN RETURN false; END IF;
      FOR key IN SELECT jsonb_object_keys(stmt) LOOP
        IF NOT key = ANY (ARRAY['id','number','label','text','isTrue','rationale','correction']) THEN RETURN false; END IF;
      END LOOP;
      IF jsonb_typeof(stmt -> 'id') <> 'string' OR (stmt ->> 'id') !~ '^[A-Za-z0-9][A-Za-z0-9_-]{0,39}$'
         OR (stmt ->> 'id') = ANY (st_ids) THEN
        RETURN false;
      END IF;
      st_ids := st_ids || (stmt ->> 'id');
      IF jsonb_typeof(stmt -> 'number') <> 'number' OR (stmt ->> 'number') !~ '^\d+$' THEN RETURN false; END IF;
      st_nums := st_nums || (stmt ->> 'number')::integer;
      IF jsonb_typeof(stmt -> 'label') <> 'string' OR btrim(stmt ->> 'label') = '' OR char_length(stmt ->> 'label') > 60
         OR jsonb_typeof(stmt -> 'text') <> 'string' OR btrim(stmt ->> 'text') = '' OR char_length(stmt ->> 'text') > 200
         OR jsonb_typeof(stmt -> 'rationale') <> 'string' OR btrim(stmt ->> 'rationale') = '' OR char_length(stmt ->> 'rationale') > 350
         OR jsonb_typeof(stmt -> 'isTrue') <> 'boolean' THEN
        RETURN false;
      END IF;
      IF (stmt -> 'isTrue') = 'true'::jsonb THEN
        IF stmt ? 'correction' THEN RETURN false; END IF;
        true_ids := true_ids || (stmt ->> 'id');
      ELSE
        IF jsonb_typeof(stmt -> 'correction') <> 'string' OR btrim(stmt ->> 'correction') = ''
           OR char_length(stmt ->> 'correction') > 200 THEN
          RETURN false;
        END IF;
      END IF;
    END LOOP;

    -- numery ciągłe od 1
    IF (SELECT array_agg(x ORDER BY x) FROM unnest(st_nums) x) IS DISTINCT FROM ARRAY(SELECT generate_series(1, n_st)) THEN
      RETURN false;
    END IF;

    -- optionStatements: klucze = opcje, zestaw = tekst opcji, zestawy unikalne, klucz = prawdziwe
    IF jsonb_typeof(blocks -> 'optionStatements') <> 'object'
       OR (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'optionStatements') k)
          IS DISTINCT FROM (SELECT array_agg(k ORDER BY k) FROM unnest(opt_ids) k) THEN
      RETURN false;
    END IF;
    FOR opt IN SELECT value FROM jsonb_array_elements(options) LOOP
      key := opt ->> 'id';
      IF jsonb_typeof((blocks -> 'optionStatements') -> key) <> 'array'
         OR jsonb_array_length((blocks -> 'optionStatements') -> key) < 1
         OR EXISTS (SELECT 1 FROM jsonb_array_elements((blocks -> 'optionStatements') -> key) v WHERE jsonb_typeof(v) <> 'string') THEN
        RETURN false;
      END IF;
      SELECT array_agg(v ORDER BY v) INTO declared FROM jsonb_array_elements_text((blocks -> 'optionStatements') -> key) v;
      parsed := public.ufo3_parse_option_set(opt ->> 'text', n_st);
      IF parsed IS NULL OR EXISTS (SELECT 1 FROM unnest(parsed) x WHERE x > n_st) THEN RETURN false; END IF;
      SELECT array_agg(st ->> 'id' ORDER BY st ->> 'id') INTO expected
      FROM jsonb_array_elements(blocks -> 'statements') st
      WHERE (st ->> 'number')::integer = ANY (parsed);
      IF declared IS DISTINCT FROM expected THEN RETURN false; END IF;
      sig := array_to_string(declared, ',');
      IF sig = ANY (sigs) THEN RETURN false; END IF;
      sigs := sigs || sig;
    END LOOP;
    SELECT array_agg(v ORDER BY v) INTO declared
    FROM jsonb_array_elements_text((blocks -> 'optionStatements') -> correct_option_id) v;
    IF declared IS DISTINCT FROM (SELECT array_agg(x ORDER BY x) FROM unnest(true_ids) x) THEN
      RETURN false;
    END IF;

    -- pivot {statement, criterion}
    IF jsonb_typeof(blocks -> 'pivot') <> 'object'
       OR (SELECT array_agg(k ORDER BY k) FROM jsonb_object_keys(blocks -> 'pivot') k) IS DISTINCT FROM ARRAY['criterion','statement']
       OR jsonb_typeof(blocks #> '{pivot,statement}') <> 'string'
       OR NOT ((blocks #>> '{pivot,statement}') = ANY (st_ids))
       OR jsonb_typeof(blocks #> '{pivot,criterion}') <> 'string'
       OR btrim(blocks #>> '{pivot,criterion}') = ''
       OR char_length(blocks #>> '{pivot,criterion}') > 120 THEN
      RETURN false;
    END IF;
    RETURN true;
  END IF;

  RETURN false;
END;
$fn$;

-- 2d. Render v3 (standard 5.5) ---------------------------------------------------
CREATE OR REPLACE FUNCTION public.render_explanation_blocks_v3(blocks jsonb, options jsonb, correct_option_id text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
DECLARE
  sections text[] := ARRAY[]::text[];
  qtype text := blocks ->> 'questionType';
  verdict text;
  opt jsonb;
  opt_id text;
  opt_text text;
  stmt jsonb;
  lines text[] := ARRAY[]::text[];
  rest text[] := ARRAY[]::text[];
  pivot_line text;
  inc text[];
  miss text[];
  summary text;
  cells text[];
  tbl text[] := ARRAY[]::text[];
  row_ jsonb;
  ridx integer := 0;
  result text;
BEGIN
  IF blocks IS NULL OR jsonb_typeof(blocks) <> 'object' THEN RETURN ''; END IF;

  SELECT nullif(btrim(e ->> 'text'), '') INTO verdict
  FROM jsonb_array_elements(options) e WHERE e ->> 'id' = correct_option_id LIMIT 1;
  IF verdict IS NOT NULL THEN
    sections := sections || ('**Poprawna odpowiedź:** ' || verdict);
  END IF;

  IF nullif(btrim(coalesce(blocks ->> 'takeaway', '')), '') IS NOT NULL THEN
    sections := sections || ('**Zasada:** ' || btrim(blocks ->> 'takeaway'));
  END IF;

  IF nullif(btrim(coalesce(blocks ->> 'correctReason', '')), '') IS NOT NULL THEN
    sections := sections || btrim(blocks ->> 'correctReason');
  END IF;

  IF qtype = 'statement_set' THEN
    FOR stmt IN
      SELECT value FROM jsonb_array_elements(blocks -> 'statements') ORDER BY (value ->> 'number')::integer
    LOOP
      lines := lines || (
        '**' || (stmt ->> 'number') || ') ' || btrim(stmt ->> 'label') || ' — '
        || CASE WHEN (stmt -> 'isTrue') = 'true'::jsonb THEN 'prawda' ELSE 'fałsz' END || '.** '
        || btrim(stmt ->> 'rationale')
        || CASE WHEN nullif(btrim(coalesce(stmt ->> 'correction', '')), '') IS NOT NULL
                THEN ' ' || btrim(stmt ->> 'correction') ELSE '' END
      );
    END LOOP;
    IF coalesce(array_length(lines, 1), 0) > 0 THEN
      sections := sections || array_to_string(lines, chr(10) || chr(10));
    END IF;
  END IF;

  IF nullif(btrim(coalesce(blocks ->> 'trap', '')), '') IS NOT NULL THEN
    sections := sections || ('> **Co łatwo pomylić:** ' || btrim(blocks ->> 'trap'));
  END IF;

  IF jsonb_typeof(blocks -> 'contrast') = 'array' THEN
    FOR row_ IN SELECT e.value FROM jsonb_array_elements(blocks -> 'contrast') WITH ORDINALITY e(value, ord) ORDER BY e.ord LOOP
      SELECT array_agg(btrim(c.value #>> '{}') ORDER BY c.ord) INTO cells
      FROM jsonb_array_elements(row_) WITH ORDINALITY c(value, ord);
      ridx := ridx + 1;
      tbl := tbl || ('| ' || array_to_string(cells, ' | ') || ' |');
      IF ridx = 1 THEN
        tbl := tbl || ('| ' || array_to_string(array_fill('---'::text, ARRAY[array_length(cells, 1)]), ' | ') || ' |');
      END IF;
    END LOOP;
    IF coalesce(array_length(tbl, 1), 0) > 0 THEN
      sections := sections || array_to_string(tbl, chr(10));
    END IF;
  END IF;

  -- Pozostałe odpowiedzi: pivot pierwszy, dalej kolejność opcji
  FOR opt IN SELECT e.value FROM jsonb_array_elements(options) WITH ORDINALITY e(value, ord) ORDER BY e.ord LOOP
    opt_id := opt ->> 'id';
    IF opt_id IS NULL OR opt_id = correct_option_id THEN CONTINUE; END IF;
    opt_text := btrim(coalesce(opt ->> 'text', ''));
    IF qtype = 'statement_set' THEN
      SELECT array_agg((st ->> 'number') || ') ' || btrim(st ->> 'label') ORDER BY (st ->> 'number')::integer) INTO inc
      FROM jsonb_array_elements(blocks -> 'statements') st
      WHERE (st -> 'isTrue') <> 'true'::jsonb
        AND (st ->> 'id') IN (SELECT jsonb_array_elements_text((blocks -> 'optionStatements') -> opt_id));
      SELECT array_agg((st ->> 'number') || ') ' || btrim(st ->> 'label') ORDER BY (st ->> 'number')::integer) INTO miss
      FROM jsonb_array_elements(blocks -> 'statements') st
      WHERE (st -> 'isTrue') = 'true'::jsonb
        AND (st ->> 'id') NOT IN (SELECT jsonb_array_elements_text((blocks -> 'optionStatements') -> opt_id));
      summary := btrim(
        coalesce('Zawiera fałsz: ' || array_to_string(inc, '; ') || '. ', '')
        || coalesce('Pomija: ' || array_to_string(miss, '; ') || '.', '')
      );
    ELSE
      summary := nullif(btrim(coalesce((blocks -> 'distractors') ->> opt_id, '')), '');
    END IF;
    IF summary IS NULL OR summary = '' THEN CONTINUE; END IF;
    IF opt_id = (blocks #>> '{pivot,option}') THEN
      pivot_line := '- *' || opt_text || '* — ' || summary;
    ELSE
      rest := rest || ('- *' || opt_text || '* — ' || summary);
    END IF;
  END LOOP;
  IF pivot_line IS NOT NULL THEN rest := pivot_line || rest; END IF;
  IF coalesce(array_length(rest, 1), 0) > 0 THEN
    sections := sections || ('**Pozostałe odpowiedzi**' || chr(10) || chr(10) || array_to_string(rest, chr(10)));
  END IF;

  IF coalesce(array_length(sections, 1), 0) = 0 THEN RETURN ''; END IF;
  result := array_to_string(sections, chr(10) || chr(10));
  result := array_to_string(ARRAY(SELECT rtrim(l) FROM unnest(string_to_array(result, chr(10))) l), chr(10));
  RETURN rtrim(result, chr(10));
END;
$fn$;

-- 3. Dyspozytory (ten sam OID → constraint i triggery bez zmian) ----------------
CREATE OR REPLACE FUNCTION public.explanation_blocks_valid(blocks jsonb, options jsonb, correct_option_id text)
RETURNS boolean
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
BEGIN
  IF jsonb_typeof(blocks) = 'object' AND (blocks -> 'version') = '3'::jsonb THEN
    RETURN public.explanation_blocks_valid_v3(blocks, options, correct_option_id);
  END IF;
  RETURN public.explanation_blocks_valid_v2(blocks, options, correct_option_id);
END;
$fn$;

CREATE OR REPLACE FUNCTION public.render_explanation_blocks(blocks jsonb, options jsonb, correct_option_id text)
RETURNS text
LANGUAGE plpgsql
IMMUTABLE
SET search_path TO 'public'
AS $fn$
BEGIN
  IF jsonb_typeof(blocks) = 'object' AND (blocks -> 'version') = '3'::jsonb THEN
    RETURN public.render_explanation_blocks_v3(blocks, options, correct_option_id);
  END IF;
  RETURN public.render_explanation_blocks_v2(blocks, options, correct_option_id);
END;
$fn$;

-- Uprawnienia: funkcje pomocnicze nie są API dla klientów
REVOKE ALL ON FUNCTION public.ufo3_text_issue(text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.ufo3_parse_option_set(text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.explanation_blocks_valid_v2(jsonb, jsonb, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.explanation_blocks_valid_v3(jsonb, jsonb, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.render_explanation_blocks_v2(jsonb, jsonb, text) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.render_explanation_blocks_v3(jsonb, jsonb, text) FROM PUBLIC, anon, authenticated;

COMMIT;

-- Down (ręcznie, w razie potrzeby):
-- BEGIN;
-- DO $d$ DECLARE d text; BEGIN
--   d := pg_get_functiondef('public.explanation_blocks_valid_v2(jsonb,jsonb,text)'::regprocedure);
--   d := replace(replace(d, '''statements'') > 12 THEN', '''statements'') > 8 THEN'),
--                'FUNCTION public.explanation_blocks_valid_v2(', 'FUNCTION public.explanation_blocks_valid(');
--   EXECUTE d;
--   d := pg_get_functiondef('public.render_explanation_blocks_v2(jsonb,jsonb,text)'::regprocedure);
--   d := replace(d, 'FUNCTION public.render_explanation_blocks_v2(', 'FUNCTION public.render_explanation_blocks(');
--   EXECUTE d;
-- END $d$;
-- DROP FUNCTION public.explanation_blocks_valid_v3(jsonb,jsonb,text), public.render_explanation_blocks_v3(jsonb,jsonb,text),
--   public.explanation_blocks_valid_v2(jsonb,jsonb,text), public.render_explanation_blocks_v2(jsonb,jsonb,text),
--   public.ufo3_text_issue(text), public.ufo3_parse_option_set(text,integer);
-- COMMIT;

```

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__list_migrations]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used Projects]_

**Claude shared: 20261008_ufo3_contract.sql**

Migracja jest gotowa i działa na stagingu. Na produkcję jej nie wgrałem, bo system zablokował tę zmianę bez Twojej wyraźnej zgody. Jedno Twoje „wgrywaj na prod” i to robię.

**Co robi**
- Pytania z `version: 3` są sprawdzane i renderowane według kontraktu 3.0. Wszystkie stare pytania v2 idą dalej starą ścieżką i nic się w nich nie zmienia.
- Limit stwierdzeń to teraz 12, zarówno w v3, jak i w v2.
- Constraint i triggery zostają te same, więc nic nie trzeba odpinać.
- Nic nie jest kasowane, a jeśli trzeba będzie cofnąć, ścieżka powrotu jest na końcu pliku `20261008_ufo3_contract.sql`.

**Co sprawdziłem na stagingu**
- 2 350 pytań v2: tekst wyjaśnienia identyczny jak przed zmianą, wszystkie nadal przechodzą walidację.
- 3 poprawione wzorce (chs-10-014, chs-11-011, chs-11-027) przechodzą i renderują się poprawnie.
- 39 przypadków testowych daje oczekiwany wynik. Kontrakt odrzuca m.in. brak pivota, Zasady albo komentarza do opcji, „usuń 2)”, „w tym podziale”, „Wybrałeś”, emoji, TODO i 13 stwierdzeń. Przepuszcza „E. coli”, ♀ i 12 stwierdzeń.
- Prawdziwy zapis do tabeli z błędnymi blokami jest blokowany.
- Znalazłem i poprawiłem błąd w swojej wersji: przy braku wymaganego pola walidacja przepuszczała blok zamiast go odrzucić.

**Musisz o tym wiedzieć: w repo jest druga wersja tego SQL-a**
Na stagingu leżała już wersja z repo, którą zrobił Cursor (funkcje `ufo3_blocks_valid` i `ufo3_render`, wgrane poza migracjami). Moja migracja nałożyła się na nią i działa, ale są dwie różnice:

| | Repo (Cursor) | Moja |
|---|---|---|
| Limit stwierdzeń w v3 | 8 | 12 |
| Pierwsza linia wyjaśnienia | **Zasada** | **Poprawna odpowiedź**, potem Zasada |

Moja wersja zaczyna od „**Poprawna odpowiedź:**”, bo tak zaczyna się teraz wszystkie 67 wyjaśnień na produkcji. Wersja z repo tę linię pomija.

Co z tego wynika:
1. **Nie odpalaj pliku SQL z repo na produkcji, jeśli ja wgram swój.** Podmieniłby moją walidację na wersję z limitem 8.
2. **Wrzuć mój plik do Cursora jako właściwą migrację**, a stary plik v3 usuń albo oznacz jako zastąpiony. Wtedy repo i baza będą zgodne. Nie mam teraz dostępu do repo, bo jest prywatne, więc tego kroku nie zrobię sam.
3. **Zdecyduj, czy pierwsza linia ma być „Poprawna odpowiedź”, czy „Zasada”.** Jeśli panel wyjaśnienia i tak podświetla poprawną opcję, linia „Poprawna odpowiedź” jest zbędna i mogę ją wyciąć. Wtedy wyjaśnienia v3 będą wyglądać inaczej niż stare v2, dopóki tych 67 pytań nie przepiszemy na v3.

Plik jest też w projekcie: `claude/ufo3/sql/20261008_ufo3_contract.sql`. Po Twoim „tak” wgrywam to na produkcję, sprawdzam, że 67 obecnych wyjaśnień zostało nietkniętych, i ładuję 3 poprawione pytania.

## Assistant



## Human

no to co xD. JAWOHL HERR KOMENDANDT

## Assistant

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Dry-run czysty, wszystkie 3 przechodzą. Zapisuję naprawdę.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

Kontrakt v3 działa na produkcji, a 3 poprawione pytania są już w bazie.

**Co sprawdziłem**
- **Stare pytania:** 67 wyjaśnień v2 jest nietkniętych, ich tekst jest bit w bit taki sam jak przed migracją.
- **3 nowe pytania (chs-10-014, chs-11-011, chs-11-027):** najpierw próba na sucho, potem prawdziwy zapis. Wszystkie trzy przeszły walidację, mają status draft i wpis w historii zmian, więc da się je cofnąć.
- **Stan bazy:** 64 pytania v2 i 3 pytania v3. Wszystkie są poprawne, a wyjaśnienia zgadzają się z blokami.

**Do zrobienia po Twojej stronie**
- **SQL v3 z repo:** nie odpalaj na produkcji starego pliku od Cursora. Nadpisałby moją walidację wersją z limitem 8 stwierdzeń. Wrzuć Cursorowi `claude/ufo3/sql/20261008_ufo3_contract.sql` jako właściwą migrację, a stary plik każ usunąć.
- **Pierwsza linia wyjaśnienia:** zostawiłem „**Poprawna odpowiedź:**” nad Zasadą, żeby nowe pytania wyglądały tak samo jak 64 stare. Jeśli wolisz zaczynać od Zasady, to jedna zmiana w funkcji. Daj znać.
- **chs-10-014:** wiek (58 lat) jako kryterium różnicujące nadal czeka na potwierdzenie w źródle. Jeśli źródło tego nie poprze, wiek wypada z wyjaśnienia.

Pełny stan z checklistą zapisałem w projekcie jako `claude/STAN-UFO3-KONTRAKT-PROD-2026-10-09.md`. Następny krok to przepisanie 64 pozostałych pytań v2 na v3 fabryką.

## Human

mamy jakis plik najnowszego standardu ufo do produkcji pytan z farmy? czy clay czas 3.0?

## Assistant

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

Najnowszy standard to dalej **UFO 3.0**, dokładnie wersja **3.0.1** z 8.10, czyli 3.0 plus limit 12 stwierdzeń. Plik w projekcie to `claude/UFO-3.0-STANDARD.md`. Nowszego standardu nie ma. Do produkcji pytań z farmy nie wystarczy jednak sam ten plik, i to jest ważniejsze niż numer wersji.

**1. Sama fabryka nie jest jeszcze na 3.0**
- Skill `ldek-fabryka`, czyli to, co odpalasz na farmie, ma stary format wyjaśnień: „3–5 zdań, ton kolegi”. Nie ma w nim pivota, Zasady ani komentarza do każdego dystraktora.
- Patch, który to zmienia, leży w projekcie (`claude/ufo3/PATCH-SKILL-ldek-fabryka.md`), ale nie został wgrany do skilla.
- Skutek: nowe pytania z farmy wyjdą w starym formacie i trzeba je będzie potem konwertować.
- Fabryka 3.0 istnieje osobno w projekcie, w `claude/ufo3/` (skrypty, prompt `PISARZ-NOWE-PYTANIA.md`, audyt). Skill jej jeszcze nie używa.

**2. Część wniosków z protetyki nie trafiła do standardu**
Inna sesja przepisała 1 037 pytań z protetyki i spisała zasady w dwóch kartach: `KARTA-AGENTA-PRZEPISYWANIE.md` i `KARTA-KOREKTORA-UTWARDZANIE.md`. W standardzie ich nie ma:
- **Siła twierdzenia = siła źródła.** Ślepa recenzja wykazała, że w ok. 20% pytań wyjaśnienie mówiło mocniej niż książka, np. „zawsze” tam, gdzie źródło mówi „zwykle”. To największa wada systemowa.
- **Opinia albo badanie jednego autora ≠ reguła ogólna.**
- **Każde pytanie ma co najmniej jeden cytat potwierdzający klucz**, a wiedzę spoza źródła oznacza się osobno jako „wiedza ogólna”.
- **Pytania z przeczeniem** („z wyjątkiem”, „nie jest trafne”) mają własny wzór komentarzy.
- **Pułapka jest naprawdę opcjonalna.** Uczciwie dało się ją napisać w ok. 60% pytań.

**3. Jedna sekcja standardu jest nieaktualna**
Sekcja 5.5 opisuje wyjaśnienie zaczynające się od „Zasada”. Baza od wczoraj zaczyna od „**Poprawna odpowiedź:**”, a potem Zasada.

Proponuję: zrobię wersję **3.0.2** (wnioski z protetyki plus poprawka 5.5), a potem przygotuję aktualizację skilla `ldek-fabryka` do zatwierdzenia jednym kliknięciem. Wtedy farma od razu produkuje pytania w 3.0 i nie trzeba ich później przerabiać. Robić?

## Human

no chyba tak XD bo inny czat się pyta

## Assistant

_[Claude used Projects]_

_[Claude used Read]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Robię edycje standardu.

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `ufo3_sql.py`**

```python
#!/usr/bin/env python3
"""Dokleja bloki UFO 3.0 do SQL-a z ldek-eksport (schemat ldew, baza kursnaldek).

  python3 ufo3_sql.py batch.txt out/batch.full.jsonl batch.sql [--topic-id CHS-10] [--source writer]

Wejście:
  batch.txt          ten sam plik, z którego to_sql.py zrobił batch.sql
  batch.full.jsonl   wynik `ufo3_build.py build batch.txt` (0 FAIL w ufo3_audit.py)
  batch.sql          wynik `to_sql.py batch.txt --schema ldew ...` — plik jest nadpisywany

Przed końcowym COMMIT wstawia, dla każdego pytania, UPDATE explanation_blocks
dopasowany po topic_id + treść trzonu (ten sam literał, który wstawił INSERT).
Każdy UPDATE musi trafić dokładnie 1 wiersz, inaczej RAISE i cały batch się
wycofuje. Trigger w bazie renderuje explanation, constraint sprawdza kontrakt v3.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("batch", type=Path)
    ap.add_argument("full_jsonl", type=Path)
    ap.add_argument("sql", type=Path)
    ap.add_argument("--topic-id")
    ap.add_argument("--source", default="writer", choices=["parser", "converter", "writer", "manual"])
    ap.add_argument("--eksport-scripts", type=Path,
                    help="katalog scripts/ skilla ldek-eksport (domyślnie szukany automatycznie)")
    args = ap.parse_args()

    scripts = args.eksport_scripts
    if scripts is None:
        hits = sorted(Path("/").glob("**/ldek-eksport/scripts/to_sql.py")) if False else []
        for root in (Path.home(), Path("/root"), Path("/mnt"), Path("/home")):
            hits = list(root.glob("**/ldek-eksport/scripts/to_sql.py"))
            if hits:
                break
        if not hits:
            print("Nie znaleziono ldek-eksport/scripts/to_sql.py — podaj --eksport-scripts", file=sys.stderr)
            return 2
        scripts = hits[0].parent
    sys.path.insert(0, str(scripts))
    from batch_parser import load          # noqa: E402  ten sam parser co to_sql.py
    from to_sql import clean, dollar_quoted, pick_tags  # noqa: E402

    items, errors = load(args.batch)
    if errors:
        print("Błędy parsowania batcha:", *errors, sep="\n  ", file=sys.stderr)
        return 1
    blocks_by_id = {}
    for line in args.full_jsonl.read_text(encoding="utf-8").splitlines():
        if line.strip():
            row = json.loads(line)
            blocks_by_id[row["id"]] = row["blocks"]

    _, stem_tag = pick_tags(items)  # identycznie jak to_sql.py
    out = ["-- ── UFO 3.0: bloki wyjaśnień (ufo3_sql.py) " + "─" * 25]
    missing = []
    for item in items:
        qid = item.get("id") or f"#{item['_index']}"
        blocks = blocks_by_id.get(item.get("id"))
        if blocks is None:
            missing.append(qid)
            continue
        topic = item.get("topic_id") or args.topic_id
        if not topic:
            print(f"{qid}: brak tematu (TEMAT albo --topic-id)", file=sys.stderr)
            return 1
        stem = dollar_quoted(clean(item.get("stem", ""), True), stem_tag)
        payload = json.dumps(blocks, ensure_ascii=False)
        btag = next(t for t in ("$UFO$", "$UFO1$", "$UFO2$") if t not in payload)
        label = qid.replace("'", "")
        out += [
            "DO $ufo_do$",
            "DECLARE n integer;",
            "BEGIN",
            "  UPDATE public.questions",
            f"     SET explanation_blocks = {btag}{payload}{btag}::jsonb,",
            "         explanation_legacy = '',",
            f"         blocks_source = '{args.source}'",
            f"   WHERE topic_id = '{topic}' AND text = {stem} AND explanation_blocks IS NULL;",
            "  GET DIAGNOSTICS n = ROW_COUNT;",
            "  IF n <> 1 THEN",
            f"    RAISE EXCEPTION 'UFO {label}: dopasowano % wierszy zamiast 1', n;",
            "  END IF;",
            "END",
            "$ufo_do$;",
            "",
        ]
    if missing:
        print("Brak bloków w full.jsonl dla: " + ", ".join(missing), file=sys.stderr)
        return 1

    sql = args.sql.read_text(encoding="utf-8")
    marker = "\nCOMMIT;"
    pos = sql.rfind(marker)
    if pos < 0 or "INSERT INTO public.questions" not in sql:
        print("batch.sql nie wygląda na wynik to_sql.py --schema ldew (brak COMMIT albo INSERT INTO public.questions)",
              file=sys.stderr)
        return 1
    sql = sql[:pos] + "\n" + "\n".join(out) + sql[pos:]
    args.sql.write_text(sql, encoding="utf-8")
    print(f"Doklejono bloki UFO 3.0 dla {len(items)} pytań → {args.sql}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used Projects]_

_[Claude used Projects]_

Standard **3.0.2** jest już w projekcie (`claude/UFO-3.0-STANDARD.md`). Na razie możesz w tamtym czacie dać mu ten plik. Teraz robię aktualizację samej fabryki: skill `ldek-fabryka` plus ścieżkę SQL w `ldek-eksport`, i dam Ci ją do zatwierdzenia.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Skill]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz składam oba pluginy z kompletem skryptów w środku, żeby farma nie musiała niczego dociągać z projektu.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: ldek-fabryka.plugin, ldek-eksport.plugin**

Standard 3.0.2 jest w projekcie, a fabryka i eksport są gotowe do instalacji jako `ldek-fabryka.plugin` i `ldek-eksport.plugin`. Zainstaluj oba przyciskiem na kartach. Do tego czasu farma dalej pisze wyjaśnienia starą prozą.

**Standard 3.0.2** (`claude/UFO-3.0-STANDARD.md`)
- **Siła twierdzenia = siła źródła.** Jeśli źródło mówi „zwykle”, wyjaśnienie nie może mówić „zawsze”. W protetyce w ok. 20% pytań wyjaśnienie mówiło mocniej niż książka.
- **Opinia albo jedno badanie ≠ reguła ogólna.**
- **Co najmniej jeden cytat na pytanie.** Wiedza spoza źródła ma osobną oznaczkę „wiedza ogólna”.
- **Pytania z przeczeniem** mają własny wzór komentarzy.
- **Pułapka jest opcjonalna.** Jeśli się jej nie pisze, w notatkach pytania zostaje powód.
- **Wyjaśnienie zaczyna się od „Poprawna odpowiedź”**, tak jak renderuje je baza.
- **Nowa sekcja o produkcji nowych pytań** opisuje całą drogę od farmy do bazy.

**Fabryka v4**
- Pisze od razu pola UFO: Wyjaśnienie, Zasada, pivot, komentarz do każdego dystraktora albo zestaw stwierdzeń, Pułapka, Kontrast.
- Pola wyjaśnień powstają dopiero wtedy, gdy kolejność odpowiedzi jest ostateczna, bo odwołują się do liter.
- Skrypty sprawdzające UFO i standard są w środku pluginu, więc farma nie musi niczego dociągać z projektu.

**Eksport v2**
- Jeden plik SQL wstawia pytania i od razu podpina ich wyjaśnienia UFO, w jednej transakcji.
- Jeśli któreś wyjaśnienie nie spełnia kontraktu albo nie trafi dokładnie w jedno pytanie, cały wsad się wycofuje. Pytanie bez wyjaśnienia nie pojawi się w aplikacji.

**Co sprawdziłem**
- Przykładowy batch (pytanie jednokrotnego wyboru i zestaw stwierdzeń) przechodzi wszystkie bramki farmy i eksportu: 0 błędów UFO, 0 ostrzeżeń.
- Wygenerowany SQL odpaliłem na stagingu w transakcji, którą potem wycofałem. Wyjaśnienia v3 weszły do bazy i zgadzają się z tym, co renderuje baza. Na stagingu nic nie zostało.

**Do zrobienia po Twojej stronie**
- **Sprawdź, czy po instalacji nie ma dwóch fabryk.** Nie widziałem oryginalnych pluginów, tylko same skille, więc mogą wyskoczyć dwie „ldek-fabryka” albo dwa „ldek-eksport”. Wtedy usuń stare.
- **Zacznij nową rozmowę w tamtym czacie po instalacji.** Rozmowa, która już trwa, nie wczyta nowej wersji. Na teraz możesz jej po prostu dać plik standardu.

Kopie obu skilli leżą też w projekcie, w `claude/ufo3/skills/`.

## Human

dasz mu te pliki zeby mogl farme robic?

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: farma-ufo3.zip, START-TUTAJ-FARMA.md**

Tak, wysłałem dwa pliki. Z nimi tamten czat może robić farmę od razu, bez instalowania pluginów.

**Co zrobić**
1. Do tamtego czatu wrzuć `farma-ufo3.zip` i materiał źródłowy.
2. Wklej wiadomość startową, czyli fragment między kreskami w `START-TUTAJ-FARMA.md`.

**Co jest w paczce**
- **Fabryka v4:** pełna instrukcja i wszystkie jej skrypty, w tym sprawdzanie wyjaśnień UFO.
- **Eksport v2:** zamiana pytań na SQL tak, żeby wyjaśnienia trafiły do bazy razem z pytaniami.
- **Standard 3.0.2** i 3 wzorcowe pytania.

**Co mówi wiadomość startowa**
- Instrukcja z paczki zastępuje starą wersję fabryki, którą tamten czat ma załadowaną.
- Wyjaśnienia pisze tylko w polach UFO, nigdy prozą.
- Przed oddaniem batcha sprawdzenie wyjaśnień musi pokazać 0 błędów.
- Zaczyna od pilotażu 5 pytań.

Paczkę rozpakowałem na czysto i przepuściłem przez nią testowy batch: buduje się bez błędów, a eksport daje SQL z wyjaśnieniami.

Gdy zainstalujesz pluginy `ldek-fabryka.plugin` i `ldek-eksport.plugin`, paczka nie będzie już potrzebna. Każdy nowy czat dostanie to samo automatycznie.
