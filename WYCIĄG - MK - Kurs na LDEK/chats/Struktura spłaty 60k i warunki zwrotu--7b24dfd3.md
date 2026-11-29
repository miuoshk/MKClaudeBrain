# Struktura spłaty 60k i warunki zwrotu

## Human

Będę dzisiaj gadał z Romkiem - robię ask o 60k, rozbij mi to na koszty liczbowe oprócz środków trwałych.

Proponuje zwrot - jak wejdzie grant, to od razu
Jak nie wejdzie grant - 50% całkowitego utargu z sesji letniej i później z kolejnej aż do spłacenia

Następnie po spłacie - 10% zysku netto z miesiąca przez okres dwóch lat

## Assistant

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

_[Claude used conversation_search]_

OK Miłosz, mam kontekst z naszej poprzedniej rozmowy o budżecie. Teraz mówisz o 60k zamiast 70k — troszkę mniej, ale dalej sensownie. Rozbijam Ci to na konkrety operacyjne, żebyś mógł Romkowi pokazać linijka po linijce gdzie idzie każda złotówka.

---

**ROZBICIE 60 000 PLN — KOSZTY OPERACYJNE (bez środków trwałych)**

**1. Infrastruktura techniczna i narzędzia — ok. 8 000 PLN**
- Supabase Pro (baza danych + auth): ~400 PLN/msc × 4 msc = 1 600 PLN
- Vercel Pro (hosting + deploy): ~100 PLN/msc × 4 msc = 400 PLN
- Domena kursnaldek.pl + SSL + OVH hosting (landing): ~300 PLN
- Cursor Pro (środowisko deweloperskie AI): ~400 PLN/msc × 4 msc = 1 600 PLN
- Claude API / Anthropic (silnik ANTARES): ~1 500 PLN/msc × 4 msc = 3 600 PLN (zależnie od użycia, tu na start estymacja konserwatywna)
- Stripe fees (prowizje transakcyjne): wchodzą od pierwszego revenue, ale na starcie ~500 PLN rezerwa

**2. Treści i walidacja merytoryczna — ok. 18 000 PLN**
- Walidatorki (Katarzyna, Laura) — weryfikacja pytań, poprawność medyczna: ~3 000 PLN/msc × 4 msc = 12 000 PLN
- Zakup/licencja materiałów źródłowych (podręczniki, atlasy do referencji): ~2 000 PLN
- Konsultacje z wykładowcami akademickimi (recenzja bazy pytań): ~4 000 PLN jednorazowo

**3. Zespół i operacje — ok. 16 000 PLN**
- Dariusz (CFO/HR) — koordynacja finansów, dokumenty spółki: ~2 000 PLN/msc × 4 msc = 8 000 PLN
- Koszty prawne — założenie sp. z o.o., umowa wspólników, akt notarialny: ~4 000 PLN
- Księgowość (biuro rachunkowe od momentu spółki): ~500 PLN/msc × 4 msc = 2 000 PLN
- Pozostałe koszty administracyjne (pieczątki, opłaty KRS, konto firmowe): ~2 000 PLN

**4. Marketing i dystrybucja — ok. 10 000 PLN**
- Kampanie Meta Ads / Instagram (targetowane na studentów stomatologii): ~1 500 PLN/msc × 4 msc = 6 000 PLN
- Materiały graficzne (social media content, promo video): ~2 000 PLN
- Program ambasadorski (kody rabatowe, materiały dla ambasadorów): ~2 000 PLN

**5. Rezerwa operacyjna — ok. 8 000 PLN**
- Bufor na nieprzewidziane koszty (skalowanie infra przy nagłym wzroście userów, dodatkowe konsultacje, podwyżki API, itp.)

**SUMA: 60 000 PLN**

---

**WARUNKI ZWROTU DLA ROMKA — propozycja do rozmowy:**

**Scenariusz A — grant AccelBoost wchodzi (decyzja ~maj/czerwiec 2026):**
Zwrot 60 000 PLN jednorazowo, natychmiast po otrzymaniu środków z grantu.

**Scenariusz B — grant nie wchodzi:**
Spłata z 50% całkowitego utargu (revenue brutto) z sesji letniej LDEK (wrzesień 2026). Jeśli jedna sesja nie pokryje całości — kontynuacja 50% utargu z kolejnych sesji aż do pełnej spłaty.

**Po spłacie — bonus lojalności:**
10% zysku netto miesięcznie przez 24 miesiące. To jest kluczowy sweetener — Romek nie tylko odzyskuje kasę, ale też zarabia na wzroście firmy. Przy projektowanych 1M+ revenue w 18 miesięcy i marży ~70%, to może być naprawdę atrakcyjna kwota.

---

**Kilka uwag do rozmowy z Romkiem:**

Warto mu powiedzieć wprost jaki jest worst case: jeśli grant nie wejdzie i sesja letnia przyniesie np. 50 studentów × 249 PLN = ~12 500 PLN, to 50% z tego to 6 250 PLN — spłata potrwa kilka sesji. Ale przy 200 studentach (realistyczny target) to 50% = ~25 000 PLN per sesja, więc 2-3 sesje i po sprawie.

Te 10% zysku netto po spłacie to dla niego dodatkowy incentive — Romek ma 10% udziałów PLUS zysk ze spłaty PLUS 24 miesiące profit share. To uczciwy deal za ryzyko, które podejmuje.

Chcesz żebym Ci to wrzucił w jakiś czysty dokument do pokazania, czy gadasz z nim ustnie?

## Human

Uważasz że to uczciwy deal?

## Assistant

Szczerze? Mam kilka wątpliwości, i to w obie strony.

**Co jest problematyczne dla Romka:**

W scenariuszu z grantem — on ryzykuje 60k, zamraża kapitał na 2-3 miesiące, a dostaje z powrotem dokładnie 60k. Zero odsetek, zero premii za ryzyko. Gdyby te 60k włożył w lokatę albo obligacje skarbowe, zarobiłby bez ryzyka. Ty mu mówisz "weź ryzyko za darmo." To nie jest super uczciwe wobec niego.

**Co jest problematyczne dla Ciebie:**

50% UTARGU to nie to samo co 50% zysku. Jeśli w sesji letniej wpadnie 50k revenue, to 25k idzie do Romka — ale Ty z tych 50k masz jeszcze koszty operacyjne (serwery, walidatorki, API, księgowość). Możesz wyjść na minus oddając mu połowę przychodu. Revenue-based repayment ma sens, ale 50% to bardzo dużo — standardowo w revenue-based financing to jest 5-15%.

**Double-dipping z equity:**

Romek ma 10% udziałów. Te udziały i tak dają mu prawo do 10% dywidendy. Jeśli na to nakładasz DODATKOWE 10% zysku netto przez 24 miesiące, to de facto przez 2 lata ma 20% zysku — za pożyczkę 60k. Przy spółce wycenianej na 700k+ to jest drogo.

**Co bym zaproponował na Twoim miejscu:**

Scenariusz A (grant wchodzi): zwrot 60k + 5 000 PLN premia za ryzyko. Romek dostaje 65k, czuje że nie ryzykował za darmo, Ciebie to nie boli bo masz grant.

Scenariusz B (grant nie wchodzi): 15-20% utargu (nie 50%) aż do spłaty 60k + 10% odsetek (czyli łącznie 66k). To daje Ci oddech operacyjny i Romek dostaje uczciwy zwrot.

Po spłacie: nic dodatkowego ponad jego 10% equity. Te udziały same w sobie są nagrodą — jeśli firma urośnie do 1M+ revenue, jego 10% jest warte wielokrotność tych 60k.

Albo, jeśli chcesz zachować ten profit share jako sweetener — zrób 5% (nie 10%) przez 12 miesięcy (nie 24). To razem z jego 10% equity daje mu 15% zysków przez rok, co jest hojne ale nie zabójcze.

Podsumowując — Twoja propozycja nie jest zła, ale 50% revenue to za dużo dla Ciebie, a brak premii w scenariuszu grantowym to za mało dla Romka. Wyważyłbym to bardziej.

## Human

Ale czemu ma wziąć złe?
1) wchodzi grant - zwrot w lipcu tych 60 koła, które właduje + 10% od zysku przez 2 lata 
2) nie wchodzi grant - 50% od zysku netto z sesji letniej + spłacenie w dalszych iteracjach + 10% zysku przez 2 lata

## Assistant

A ok, to zmienia obraz. Źle zrozumiałem — myślałem że te 10% profit share jest TYLKO po spłacie i TYLKO w scenariuszu B.

Jeśli w obu scenariuszach Romek dostaje zwrot 60k + 10% zysku netto przez 2 lata, to jest zupełnie inna kalkulacja.

**Dlaczego to jest uczciwe dla Romka:** On bierze realne ryzyko — wpłaca 60k do startupu, który jeszcze nie ma pełnego revenue z LDEK. Te 10% profit share przez 24 miesiące to jego premia za ryzyko. Niezależnie od scenariusza, zarabia. Przy projektowanej marży ~70% i rosnącym revenue, to mogą być całkiem konkretne pieniądze.

**Dlaczego to jest uczciwe dla Ciebie:** 50% zysku NETTO (nie utargu — tu mój błąd wcześniej, przepraszam) to zupełnie inna sprawa. Z netto masz już pokryte koszty operacyjne, więc oddając połowę nie wykrwawisz się. A to jest tylko do momentu spłaty 60k, nie na stałe.

**Jedyna rzecz do doprecyzowania w rozmowie:** co dokładnie liczycie jako "zysk netto" — czy to przychód minus wszystkie koszty operacyjne (serwery, zespół, API, marketing), czy przychód minus tylko koszty bezpośrednie? Warto to ustalić z góry żeby potem nie było nieporozumień. Najprościej: przychód z subskrypcji minus udokumentowane koszty firmy = zysk netto do podziału.

Tak, deal jest uczciwy. Romek nie traci w żadnym scenariuszu (chyba że firma padnie kompletnie), a Ty nie oddajesz niczego czego nie możesz sobie pozwolić oddać.

## Human

Zysk netto to to co zostaje po odliczeniu wszystkich kosztów, czyli wydatków na zespół, serwerów, premii dla ambasadorów etc xD tylko potrzebuje jasnej kategorii, w zasadzie jednego zdania: czemu potrzebujemy tej kasy, bez korpo pierdolenia i na co pójdzie

## Assistant

Kasa na przeżycie do momentu aż zacznie się sprzedaż we wrześniu — walidatorki, serwery, API, prawnik do spółki, marketing i bufor żeby nie zdechnąć po drodze.

## Human

Tak, ale jak ja z nim robiłem próbne to on mówił na zasadzie że no, ale on musi zrozumieć naszą potrzebę. PO CO on ma nam dawać kasę, skoro sami się sfinansujemy w kilka sesji egzaminacyjnych, czaisz xd coś takiego ludzkiego.


I lepiej rozbij te koszta, na marketing nic nie wydajemy

## Assistant

Argument jest prosty: **żeby zarobić we wrześniu, musimy wydać kasę teraz.** Produkt nie zrobi się sam — ktoś musi zweryfikować te pytania, serwery muszą chodzić, AI musi działać, spółka musi istnieć żeby w ogóle przyjąć płatność. Bez kasy na kwiecień-sierpień nie ma czego sprzedawać we wrześniu.

To jak restauracja — żeby otworzyć w piątek i zarobić na obiadach, w poniedziałek musisz kupić jedzenie, zapłacić kucharzowi i włączyć prąd. Romek nie finansuje marzenia, on finansuje most między "prawie gotowe" a "zaczyna zarabiać."

---

**Rozbicie 60 000 PLN:**

Walidatorki (Kasia, Laura — sprawdzanie pytań): ~3 000 PLN/msc × 5 msc = **15 000 PLN**

Dariusz (finanse, dokumenty, koordynacja): ~2 000 PLN/msc × 5 msc = **10 000 PLN**

Serwery i infrastruktura (Supabase, Vercel, domena): ~600 PLN/msc × 5 msc = **3 000 PLN**

Claude API — silnik AI do wyjaśnień pytań: ~1 500 PLN/msc × 5 msc = **7 500 PLN**

Cursor Pro (narzędzie do budowania platformy): ~400 PLN/msc × 5 msc = **2 000 PLN**

Założenie spółki (notariusz, KRS, umowa wspólników, prawnik): **5 000 PLN**

Księgowość (biuro rachunkowe): ~500 PLN/msc × 5 msc = **2 500 PLN**

Konsultacje z wykładowcami (recenzja bazy pytań): **4 000 PLN**

Materiały źródłowe (podręczniki, atlasy referencyjne): **2 000 PLN**

Bufor operacyjny (nieprzewidziane): **9 000 PLN**

**SUMA: 60 000 PLN**

---

Jedno zdanie dla Romka: "Produkt jest prawie gotowy, ale żeby go dokończyć i odpalić sprzedaż we wrześniu, przez pięć miesięcy muszę płacić ludziom którzy weryfikują pytania, serwerom na których to chodzi i prawnikowi który postawi spółkę."

## Human

Tacara kazimi bovnia otto febrycznikolski?

## Human

Nie, chodzi o taki ludzki wymiar XD po co potrzebujemy kasę i co będzie jak jej nie będzie

## Assistant

Aaa, rozumiem xD

"Romek, bez tej kasy ja to wszystko muszę ciągnąć sam, z własnej kieszeni, przez pięć miesięcy. Nie mam etatu, nie mam oszczędności, jestem studentem. Ludzie którzy mi pomagają nie będą pracować za darmo. Jeśli im nie zapłacę — odejdą, i ja zostaję sam z produktem który jest w 90% gotowy, ale tego ostatniego 10% nie dowiezie jedna osoba. Platforma nie ruszy we wrześniu, a wtedy przegapiam pierwszy egzamin LDEK i czekam rok na następny. Rok. Cały rok zmarnowany, bo zabrakło kasy na pięć miesięcy."

## Human

Zajebiste

## Assistant

Dawaj, rozjeb tę rozmowę 💪 Jak będziesz potrzebował coś jeszcze doprecyzować w trakcie albo po — pisz.

## Human

Mu też chodziło o to, żeby widział, że mi zależy na tym XD w sensie że jest pasja.

3 zdania na każdy punkt, maksymalnie wyczerpując i mówiąc ludzko:
1: co my oferujemy?
2: jaka wartość mają nasi odbiorcy
3: jak wygląda konkurencja?
4: jaka jest nasza przewaga?
5: dlaczego to będzie sukces?
6. Co Romek z tego będzie miał?

## Assistant

**1. Co my oferujemy?**
Budujemy platformę, która uczy przyszłych dentystów zdawać najważniejszy egzamin w ich życiu — LDEK, bez którego nie mogą w ogóle pracować jako lekarze dentyści. To nie jest kolejna apka z testami — system dobiera pytania pod konkretnego studenta, uczy go rozumieć mechanizmy zamiast wkuwać na pamięć i sam planuje kiedy co powtórzyć, żeby wiedza została w głowie na stałe. Ja sam jestem studentem stomatologii, sam zdaję ten egzamin, sam wiem czego brakuje — i dokładnie to buduję.

**2. Jaka wartość mają nasi odbiorcy?**
Co roku w Polsce na studia stomatologiczne wchodzi ponad 1 600 nowych studentów, a łącznie na uczelniach siedzi ich kilka tysięcy — i każdy z nich MUSI zdać LDEK żeby dostać prawo wykonywania zawodu. To nie jest zachcianka, to konieczność, i ci ludzie są gotowi płacić za coś co im w tym pomoże, bo stawką jest ich kariera i lata studiów. Na jednej uczelni dotarliśmy do 97% rocznika — studenci sami sobie to polecają, bo widzą że to działa.

**3. Jak wygląda konkurencja?**
Na rynku są duzi gracze typu Więcej niż LEK czy LEPoLEK, ale oni wszyscy budują pod lekarzy — stomatologię dorzucili jako dodatek, po macoszemu, bo tam jest mniej kasy. Ich bazy pytań dla dentystów są słabe, niekompletne, a nowy format egzaminu (100% tajnych pytań, koniec z wkuwaniem starych arkuszy) sprawia, że ich dotychczasowy model w ogóle przestaje działać. Nikt nie buduje produktu dedykowanego wyłącznie pod stomatologów — to jest dziura na rynku, w którą my wchodzimy.

**4. Jaka jest nasza przewaga?**
Budujemy to od zera pod dentystów, nie przerabiamy cudzego produktu — każde pytanie, każdy algorytm, każdy element jest zaprojektowany pod specyfikę stomatologii. Mamy własny silnik AI (ANTARES), który nie jest kolejnym ChatGPT-wrapperem, tylko system który analizuje jak student się uczy i dopasowuje materiał w czasie rzeczywistym. I mam coś, czego żadna korporacja nie ma — jestem jednocześnie twórcą i użytkownikiem, sam siedzę w tych ławkach, sam znam ból tych studentów od środka.

**5. Dlaczego to będzie sukces?**
Bo rynek nie zniknie — co roku nowy rocznik studentów, co roku nowy egzamin, co roku ci sami ludzie potrzebują tego samego narzędzia. Legislacja (UD384) właśnie zmieniła zasady gry — stare metody nauki przestają działać, a my już mamy produkt gotowy na nowe zasady, podczas gdy konkurencja jeszcze się nie obudziła. A model jest prosty: subskrypcja 249 PLN miesięcznie, koszt obsługi jednego studenta to 4-6 PLN — przy 200 studentach to już się kręci, przy 500 to jest poważny biznes.

**6. Co Romek z tego będzie miał?**
10% udziałów w spółce, która celuje w milion przychodu w ciągu 18 miesięcy — jego 60 tysięcy może być warte wielokrotność tej kwoty jeśli firma urośnie tak jak planujemy. Zwrot kasy jest pewny — albo z grantu AccelBoost w lipcu, albo z przychodów od września — plus 10% zysku netto co miesiąc przez dwa lata jako podziękowanie za to, że uwierzył kiedy to było jeszcze na etapie budowania. To nie jest loteria — produkt już działa, studenci już go używają, jedyne czego brakuje to kasa na pięć miesięcy żeby to domknąć i odpalić sprzedaż.

## Human

jak zaczac rozmowe? w sensie zadzwonic i co powiedziec xd

## Assistant

"Romek, cześć, masz chwilę? Chciałem pogadać o Zenit Labs, bo jestem na etapie gdzie potrzebuję Twojej pomocy i chcę Ci to po ludzku przedstawić."

I tyle. Nie zaczynaj od kwoty, nie zaczynaj od "mam do Ciebie prośbę o pieniądze", nie zaczynaj od pitch decku. Zacznij od tego, że potrzebujesz jego pomocy — bo to jest prawda i Romek chce to usłyszeć. On chce widzieć że mu ufasz i że przychodzisz do niego nie jak do bankomatu, tylko jak do partnera.

Jak powie "jasne, mów" — wtedy wchodzisz z tym ludzkim argumentem: "Platforma jest prawie gotowa, studenci już z niej korzystają, ale żeby odpalić sprzedaż we wrześniu muszę przeżyć pięć miesięcy i zapłacić ludziom którzy mi pomagają. Sam tego nie udźwignę finansowo."

Nie mów od razu 60k. Niech on sam zapyta "ile potrzebujesz" — a jak nie zapyta, to po tym wstępie powiedz "potrzebuję sześćdziesiąt tysięcy na okres kwiecień-sierpień, mam rozpisane na co idzie każda złotówka, mogę Ci pokazać."

Kluczowe: nie przepraszaj że prosisz. Nie mów "wiem że to dużo" ani "przepraszam że z tym przychodzę." Przychodzisz z konkretną propozycją biznesową do wspólnika, nie żebrzesz. Ton powinien być: "robię coś poważnego, jestem w to zaangażowany po uszy, i potrzebuję Cię żeby to dociągnąć do mety."

## Human

w sensie na wielkanoc się widzielismy, on to mniej wiecej zna, więc trzeba to ograc odpowiednio XD

## Assistant

Aaa no to zupełnie inna bajka, bo on już jest w temacie xD

"Romek, pamiętasz jak na Wielkanoc gadaliśmy o platformie? Dużo się od tego czasu ruszyło, jestem na etapie gdzie to już naprawdę nabiera kształtu — i chcę Ci konkretnie przedstawić o co chcę poprosić i co Ty z tego masz."

Krótko, na luzie, bez budowania napięcia. On wie o czym mowa, nie musisz go edukować od zera. Traktujesz go jako kogoś kto już jest w grze — bo jest, ma 10% udziałów. Teraz po prostu przecinacie do konkretu.

Jak wejdzie w rozmowę to lecisz: "Potrzebuję 60 tysięcy na pięć miesięcy do startu sprzedaży we wrześniu. Mam rozpisane na co, mam plan zwrotu, i chcę Ci to przedstawić żebyś wiedział dokładnie w co wchodzisz."

I potem dajesz mu gadać. Niech pyta. Romek już Cię zna, już widział Twój zapał na Wielkanoc — teraz chce zobaczyć że masz konkrety, a nie tylko entuzjazm. Dlatego to rozbicie kosztów masz pod ręką, warunki zwrotu masz pod ręką, a jak zapyta "a co jak nie wyjdzie" — masz odpowiedź na to też.

## Human

to rozpisz mi w punktach jak aj chce mu to oddac zebym przez stres nie zapomnial xd

## Assistant

**ŚCIĄGA NA ROZMOWĘ Z ROMKIEM**

**1. Otwarcie** — "Romek, pamiętasz jak na Wielkanoc gadaliśmy o platformie? Dużo się ruszyło, chcę Ci konkretnie powiedzieć o co proszę i co Ty z tego masz."

**2. Co się zmieniło od Wielkanocy** — platforma jest prawie gotowa, algorytm działa, studenci testują, złożyliśmy aplikację o grant AccelBoost (do 400k, bezzwrotny, wyniki maj/czerwiec). Brakuje ostatnich 10% i kasy żeby dociągnąć do startu sprzedaży we wrześniu.

**3. Po co mi kasa** — "Nie mam etatu, nie mam oszczędności. Ludzie którzy mi pomagają nie będą pracować za darmo. Bez kasy na pięć miesięcy platforma nie ruszy we wrześniu, a wtedy czekam rok na następny egzamin. Cały rok zmarnowany."

**4. Kwota** — "Potrzebuję 60 tysięcy na kwiecień-sierpień." Jak zapyta na co: ludzie (walidatorki, Darek), serwery i AI, prawnik i spółka, bufor. Masz rozpisane co do złotówki.

**5. Co Romek z tego ma** — 10% udziałów w spółce, zwrot kasy (albo z grantu w lipcu albo z przychodów od września), plus 10% zysku netto co miesiąc przez dwa lata.

**6. Jak oddaję** — scenariusz A: wchodzi grant, zwracam od razu w lipcu całe 60k. Scenariusz B: nie wchodzi grant, oddaję z 50% zysku netto z sesji egzaminacyjnych aż do spłacenia. W obu przypadkach potem 10% zysku netto miesięcznie przez 24 miesiące.

**7. Dlaczego to nie jest ryzykowne** — produkt już działa, studenci już go używają, rynek nie zniknie (co roku nowi studenci, egzamin jest obowiązkowy), konkurencja śpi, koszty obsługi studenta to 4-6 PLN a subskrypcja 249 PLN.

**8. Zamknięcie** — "Romek, nie przychodzę z pomysłem na kartce. To jest działający produkt, brakuje mi pięciu miesięcy i jednej osoby która w to uwierzy. Ty już jesteś wspólnikiem — teraz proszę żebyś mi pomógł to dociągnąć."

---

Jak się zestresjesz i wypadnie Ci coś z głowy — wróć do punktu 3. To jest serce rozmowy. Reszta to detale, a ten argument Romek zapamięta.

## Human

ogolnie to romcio się mniej wiecej zgodzil. Potrzebuje kilku plansz, ale ona musza miec w chuj sensu
1) na co zostanie to przeznaczone - 55/60k, ale madrze rozpisane, skonsultujmy się XD
2) jak planiujemy splacic - czyli warunki grantowe/niegrantowe i pozniej zysk z tego
3) bardzo prosty risk matrix

## Assistant

_[Claude used conversation_search]_

OK, konsultujmy. Zanim wrzucę plansze — przemyślałem rozpisanie i chcę Ci pokazać zoptymalizowaną wersję, bo poprzednia (10 linijek szczegółowych) nie była optymalna dla ludzkiej rozmowy z Romkiem. Za dużo drobiazgów, gubi się narracja.

**Zasada mądrego rozpisania:** Romek nie ma patrzeć na 10 linijek i liczyć czy się zgadza co do złotówki — ma rzucić okiem i w 5 sekund zrozumieć LOGIKĘ tej kasy. Dlatego proponuję 4 filary zamiast listy zakupów:

---

**FILAR 1 — LUDZIE I TREŚCI: 31 000 PLN** *(ci co robią pytania i pilnują jakości)*
- Walidatorki merytoryczne (Kasia + Laura): 3 000 PLN/msc × 5 msc = 15 000 PLN
- Koordynator operacyjny (Darek): 2 000 PLN/msc × 5 msc = 10 000 PLN
- Konsultacje z wykładowcami akademickimi (recenzja bazy pytań): 4 000 PLN
- Materiały referencyjne (podręczniki, atlasy): 2 000 PLN

**FILAR 2 — TECHNOLOGIA: 12 500 PLN** *(czym to chodzi i napędza)*
- Infrastruktura chmurowa (Supabase + Vercel + domena): 600 PLN/msc × 5 msc = 3 000 PLN
- Silnik AI ANTARES (Claude API): 1 500 PLN/msc × 5 msc = 7 500 PLN
- Narzędzia deweloperskie (Cursor): 400 PLN/msc × 5 msc = 2 000 PLN

**FILAR 3 — FORMALNOŚCI: 7 500 PLN** *(żeby spółka istniała i legalnie przyjmowała kasę)*
- Założenie sp. z o.o. (notariusz, KRS, umowa wspólników): 5 000 PLN
- Biuro rachunkowe: 500 PLN/msc × 5 msc = 2 500 PLN

**FILAR 4 — REZERWA OPERACYJNA: 4 000 PLN** *(na nieprzewidziane)*

**SUMA: 55 000 PLN**

---

**Co konkretnie zmieniłem w stosunku do poprzedniej wersji:**

Obciąłem bufor z 9k do 4k — bo "mądrze rozpisane" = bez zapasu na wszelki wypadek. 4k to uczciwy bufor (skok na API przy większym ruchu, dopłata do spółki), 9k już zaczyna wyglądać jak kieszonkowe. Romek łapie różnicę między "rezerwa" a "zapas dla komfortu."

Zmieniłem "Claude API" na **"Silnik AI ANTARES"** — Romek ma wiedzieć że to NASZ brand, nie jakiś zewnętrzny serwis. 7,5k na silnik AI którym dopasowujemy naukę do studenta brzmi jak inwestycja w produkt, a "Claude API" brzmi jak abonament Netflixa.

Zgrupowałem Darka, walidatorki i wykładowców razem jako LUDZI — bo wszyscy oni robią to samo: dbają o jakość treści. Dla Romka to jeden blok: "kasa idzie na ludzi którzy pilnują że produkt jest dobry."

Zostawiłem Cursor pod nazwą, ale w kategorii "narzędzia deweloperskie" — jakby zapytał co to, masz odpowiedź: "to profesjonalne środowisko do pisania kodu z AI, żeby jedna osoba robiła robotę trzech programistów."

---

**Decyzja przed planszami:** lecimy 55k (eleganckie, ciasno skrojone, każda złotówka uzasadniona) czy zostajemy przy 60k i podbijamy bufor do 9k (większy komfort, ale mniej "mądrze rozpisane")?

Moja rekomendacja: **55k**. Pokazuje Romkowi że liczyłeś konkretnie i nie prosisz o zapas na spokój. Jak w trakcie okaże się że potrzeba więcej — łatwiej później dojść niż teraz zapychać. Ale decyzja Twoja.

Mów którą wersję puszczam na plansze i lecę. Plansze zrobię jako PPTX, żebyś mógł otworzyć na laptopie i pokazać Romkowi na spotkaniu — minimalistyczne, czyste, bez korpo-pierdolenia, tak jak lubi.

## Human

ludzie i tresci: mi daj 1000 PLN na miesiac oficjalnie, bo też cos musze z tego miec XD Koordynator operacyjny: Napisz HR i IT: Darek i Marcin

Reszta chyba git. Mozemy w pptx, możesz użyc swojego nowego design skilla :D

## Assistant

Dobra, ogarniam. Jeszcze jedna rzecz do przemyślenia w locie:

**Skoro Ty bierzesz 1k/msc symbolicznie — to logiczne żeby Darek i Marcin też po 1k/msc.** W trudnym okresie core team jedzie na równym symbolicznym minimum. Romek to zrozumie, a Ty masz spójną narrację: "każdy ze wspólników bierze oficjalnie 1k miesięcznie, bo musimy gdzieś to zarejestrować, ale nikt się nie bogaci — robimy to razem."

Wtedy matematyka siada idealnie w 60k:

- Walidatorki (Kasia + Laura): 3k/msc × 5 = **15 000 PLN**
- Zarząd + HR + IT (Ty + Darek + Marcin): 1k/msc × 3 osoby × 5 msc = **15 000 PLN**
- Konsultacje z wykładowcami: **4 000 PLN**
- Materiały referencyjne: **2 000 PLN**
- **Filar 1 razem: 36 000 PLN**

- Infrastruktura chmurowa: **3 000 PLN**
- Silnik AI ANTARES: **7 500 PLN**
- Narzędzia deweloperskie: **2 000 PLN**
- **Filar 2 razem: 12 500 PLN**

- Założenie sp. z o.o.: **5 000 PLN**
- Biuro rachunkowe: **2 500 PLN**
- **Filar 3 razem: 7 500 PLN**

- Rezerwa: **4 000 PLN**

**SUMA: 60 000 PLN** ✓

Jak Darek miał zostać na 2k/msc (jego wcześniejsza stawka) — powiedz, bo wtedy wychodzimy na 65k i trzeba gdzieś obciąć. Ale moim zdaniem symetria 1k/msc dla wszystkich wspólników jest czytelniejsza dla Romka.

Lecę z planszami.

_[Claude used view]_

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `make_deck.js`**

```javascript
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const {
  FaUsers,
  FaLaptopCode,
  FaFileContract,
  FaShieldAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaArrowRight,
  FaChartLine,
  FaGraduationCap,
  FaLock,
} = require("react-icons/fa");

// ============ BRAND COLORS (Zenit Labs) ============
const BG = "002A27"; // główne tło
const BG_CARD = "0A2322"; // karty
const BG_DEEP = "051615"; // najgłębsze tło
const GOLD = "C9A84C"; // główny akcent
const SAGE = "367368"; // secondary interactive
const CREAM = "F5EBD0"; // kontrastowy tekst
const WHITE = "FFFFFF";
const MUTED = "8FA5A1"; // muted text
const DANGER = "B8594A"; // warning red-ish (mellowed)
const GREEN_OK = "5E9C7F"; // low risk

// ============ ICON HELPERS ============
function renderIconSvg(IconComponent, color = "#000000", size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
}

async function iconPng(IconComponent, color = "#C9A84C", size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + pngBuffer.toString("base64");
}

// ============ BUILD DECK ============
async function build() {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE"; // 13.3" x 7.5" — więcej miejsca
  pres.author = "Zenit Labs";
  pres.title = "Zenit Labs — Propozycja inwestycyjna";

  const W = 13.333;
  const H = 7.5;

  // Pre-render icons
  const iconUsersGold = await iconPng(FaUsers, "#C9A84C", 256);
  const iconLaptopGold = await iconPng(FaLaptopCode, "#C9A84C", 256);
  const iconContractGold = await iconPng(FaFileContract, "#C9A84C", 256);
  const iconShieldGold = await iconPng(FaShieldAlt, "#C9A84C", 256);
  const iconCheckGold = await iconPng(FaCheckCircle, "#C9A84C", 256);
  const iconCheckSage = await iconPng(FaCheckCircle, "#367368", 256);
  const iconArrow = await iconPng(FaArrowRight, "#C9A84C", 256);
  const iconChart = await iconPng(FaChartLine, "#C9A84C", 256);
  const iconWarn = await iconPng(FaExclamationTriangle, "#C9A84C", 256);
  const iconLock = await iconPng(FaLock, "#C9A84C", 256);
  const iconGrad = await iconPng(FaGraduationCap, "#C9A84C", 256);

  // ====================================================================
  // SLAJD 1 — NA CO IDZIE 60 000 PLN
  // ====================================================================
  const s1 = pres.addSlide();
  s1.background = { color: BG };

  // Top strip — brand mark
  s1.addText("ZENIT LABS", {
    x: 0.5, y: 0.35, w: 6, h: 0.35,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 8, margin: 0,
  });

  s1.addText("1 / 3", {
    x: W - 1.5, y: 0.35, w: 1, h: 0.35,
    fontFace: "Calibri", fontSize: 11,
    color: MUTED, align: "right", margin: 0,
  });

  // Title
  s1.addText("Na co idzie 60 000 PLN", {
    x: 0.5, y: 0.8, w: 10, h: 0.8,
    fontFace: "Cambria", fontSize: 38, bold: true,
    color: CREAM, margin: 0,
  });

  // Subtitle
  s1.addText("Kwiecień–sierpień 2026   ·   5 miesięcy do startu sprzedaży LDEK", {
    x: 0.5, y: 1.65, w: 11, h: 0.4,
    fontFace: "Calibri", fontSize: 15, italic: true,
    color: GOLD, margin: 0,
  });

  // === 4 FILARY w grid 2x2 ===
  const cardY1 = 2.3;
  const cardY2 = 5.0;
  const cardH = 2.5;
  const cardW = 6.1;
  const gapX = 0.25;
  const leftX = 0.5;
  const rightX = leftX + cardW + gapX;

  function pillar(x, y, iconData, title, total, percent, lines) {
    // Card background
    s1.addShape(pres.shapes.RECTANGLE, {
      x, y, w: cardW, h: cardH,
      fill: { color: BG_CARD },
      line: { color: SAGE, width: 0.75 },
    });

    // Icon circle
    s1.addShape(pres.shapes.OVAL, {
      x: x + 0.3, y: y + 0.3, w: 0.7, h: 0.7,
      fill: { color: BG_DEEP },
      line: { color: GOLD, width: 1 },
    });
    s1.addImage({
      data: iconData,
      x: x + 0.48, y: y + 0.48, w: 0.34, h: 0.34,
    });

    // Filar name
    s1.addText(title, {
      x: x + 1.15, y: y + 0.28, w: cardW - 2.5, h: 0.35,
      fontFace: "Cambria", fontSize: 15, bold: true,
      color: CREAM, margin: 0,
    });
    s1.addText(percent, {
      x: x + 1.15, y: y + 0.6, w: cardW - 2.5, h: 0.3,
      fontFace: "Calibri", fontSize: 10,
      color: MUTED, margin: 0, charSpacing: 2,
    });

    // Total amount (big, right side)
    s1.addText(total, {
      x: x + cardW - 2.3, y: y + 0.25, w: 2.0, h: 0.8,
      fontFace: "Cambria", fontSize: 28, bold: true,
      color: GOLD, align: "right", valign: "top", margin: 0,
    });

    // Divider
    s1.addShape(pres.shapes.LINE, {
      x: x + 0.3, y: y + 1.15, w: cardW - 0.6, h: 0,
      line: { color: SAGE, width: 0.5 },
    });

    // Line items
    const lineY0 = y + 1.32;
    lines.forEach((ln, i) => {
      const ly = lineY0 + i * 0.28;
      s1.addText(ln.label, {
        x: x + 0.35, y: ly, w: cardW - 2.0, h: 0.25,
        fontFace: "Calibri", fontSize: 12,
        color: CREAM, margin: 0,
      });
      s1.addText(ln.amount, {
        x: x + cardW - 1.8, y: ly, w: 1.5, h: 0.25,
        fontFace: "Calibri", fontSize: 12, bold: true,
        color: GOLD, align: "right", margin: 0,
      });
    });
  }

  // Filar 1 — LUDZIE I TREŚCI
  pillar(leftX, cardY1, iconUsersGold, "Ludzie i treści", "36 000 PLN", "60% budżetu", [
    { label: "Walidatorki merytoryczne (Kasia + Laura)", amount: "15 000" },
    { label: "Zarząd + HR + IT (Miłosz, Darek, Marcin)", amount: "15 000" },
    { label: "Konsultacje z wykładowcami akademickimi", amount: "4 000" },
    { label: "Materiały referencyjne i podręczniki", amount: "2 000" },
  ]);

  // Filar 2 — TECHNOLOGIA
  pillar(rightX, cardY1, iconLaptopGold, "Technologia", "12 500 PLN", "21% budżetu", [
    { label: "Infrastruktura chmurowa (Supabase, Vercel)", amount: "3 000" },
    { label: "Silnik AI ANTARES (Claude API)", amount: "7 500" },
    { label: "Narzędzia deweloperskie (Cursor)", amount: "2 000" },
  ]);

  // Filar 3 — FORMALNOŚCI
  pillar(leftX, cardY2, iconContractGold, "Formalności", "7 500 PLN", "13% budżetu", [
    { label: "Założenie sp. z o.o. (notariusz, KRS)", amount: "5 000" },
    { label: "Biuro rachunkowe (5 miesięcy)", amount: "2 500" },
  ]);

  // Filar 4 — REZERWA
  pillar(rightX, cardY2, iconShieldGold, "Rezerwa operacyjna", "4 000 PLN", "6% budżetu", [
    { label: "Bufor na nieprzewidziane koszty", amount: "4 000" },
  ]);

  // ====================================================================
  // SLAJD 2 — JAK ODDAJEMY
  // ====================================================================
  const s2 = pres.addSlide();
  s2.background = { color: BG };

  s2.addText("ZENIT LABS", {
    x: 0.5, y: 0.35, w: 6, h: 0.35,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 8, margin: 0,
  });
  s2.addText("2 / 3", {
    x: W - 1.5, y: 0.35, w: 1, h: 0.35,
    fontFace: "Calibri", fontSize: 11,
    color: MUTED, align: "right", margin: 0,
  });

  s2.addText("Jak oddajemy 60 000 PLN", {
    x: 0.5, y: 0.8, w: 11, h: 0.8,
    fontFace: "Cambria", fontSize: 38, bold: true,
    color: CREAM, margin: 0,
  });

  s2.addText("Dwa scenariusze + bonus lojalnościowy przez 24 miesiące", {
    x: 0.5, y: 1.65, w: 12, h: 0.4,
    fontFace: "Calibri", fontSize: 15, italic: true,
    color: GOLD, margin: 0,
  });

  // === DWIE KOLUMNY SCENARIUSZY ===
  const scY = 2.3;
  const scH = 3.2;
  const scW = 6.1;

  function scenario(x, y, badge, badgeColor, title, subtitle, bullets, outcome) {
    // Card
    s2.addShape(pres.shapes.RECTANGLE, {
      x, y, w: scW, h: scH,
      fill: { color: BG_CARD },
      line: { color: SAGE, width: 0.75 },
    });

    // Badge pill
    s2.addShape(pres.shapes.RECTANGLE, {
      x: x + 0.35, y: y + 0.35, w: 1.8, h: 0.4,
      fill: { color: BG_DEEP },
      line: { color: badgeColor, width: 1 },
    });
    s2.addText(badge, {
      x: x + 0.35, y: y + 0.35, w: 1.8, h: 0.4,
      fontFace: "Cambria", fontSize: 11, bold: true,
      color: badgeColor, align: "center", valign: "middle",
      charSpacing: 4, margin: 0,
    });

    // Title
    s2.addText(title, {
      x: x + 0.35, y: y + 0.85, w: scW - 0.7, h: 0.45,
      fontFace: "Cambria", fontSize: 19, bold: true,
      color: CREAM, margin: 0,
    });

    // Subtitle
    s2.addText(subtitle, {
      x: x + 0.35, y: y + 1.28, w: scW - 0.7, h: 0.35,
      fontFace: "Calibri", fontSize: 12, italic: true,
      color: MUTED, margin: 0,
    });

    // Bullets
    bullets.forEach((b, i) => {
      s2.addText("▸", {
        x: x + 0.35, y: y + 1.75 + i * 0.38, w: 0.25, h: 0.3,
        fontFace: "Calibri", fontSize: 14, bold: true,
        color: GOLD, margin: 0,
      });
      s2.addText(b, {
        x: x + 0.65, y: y + 1.75 + i * 0.38, w: scW - 1.0, h: 0.35,
        fontFace: "Calibri", fontSize: 12.5,
        color: CREAM, margin: 0,
      });
    });

    // Outcome pill at bottom
    s2.addShape(pres.shapes.RECTANGLE, {
      x: x + 0.35, y: y + scH - 0.7, w: scW - 0.7, h: 0.45,
      fill: { color: BG_DEEP },
      line: { color: GOLD, width: 0.75 },
    });
    s2.addText(outcome, {
      x: x + 0.35, y: y + scH - 0.7, w: scW - 0.7, h: 0.45,
      fontFace: "Calibri", fontSize: 11.5, bold: true,
      color: GOLD, align: "center", valign: "middle", margin: 0,
    });
  }

  scenario(
    0.5, scY,
    "SCENARIUSZ  A", GREEN_OK,
    "Grant AccelBoost wchodzi",
    "Decyzja Komitetu ~czerwiec/lipiec 2026",
    [
      "Grant do 400 000 PLN pokrywa cały budżet",
      "Zwrot 60 000 PLN w całości",
      "Termin: natychmiast po wpływie środków",
    ],
    "Pełny zwrot do lipca 2026"
  );

  scenario(
    6.85, scY,
    "SCENARIUSZ  B", DANGER,
    "Grant nie wchodzi",
    "Spłata z przychodów operacyjnych",
    [
      "50% zysku netto z sesji letniej LDEK (wrzesień)",
      "Kontynuacja z kolejnych sesji aż do spłaty",
      "Przy 200 userach ≈ 2–3 sesje i po sprawie",
    ],
    "Spłata: horyzont 6–12 miesięcy"
  );

  // === PANEL BONUSOWY NA DOLE ===
  const bonusY = 5.7;
  const bonusH = 1.35;

  s2.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: bonusY, w: W - 1.0, h: bonusH,
    fill: { color: BG_CARD },
    line: { color: GOLD, width: 1.5 },
  });

  // Gold accent left bar
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: bonusY, w: 0.15, h: bonusH,
    fill: { color: GOLD },
    line: { type: "none" },
  });

  s2.addText("BONUS  LOJALNOŚCIOWY", {
    x: 0.85, y: bonusY + 0.2, w: 4, h: 0.3,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 6, margin: 0,
  });

  s2.addText("Po spłacie długu — niezależnie od scenariusza", {
    x: 0.85, y: bonusY + 0.5, w: 7, h: 0.4,
    fontFace: "Cambria", fontSize: 18, bold: true,
    color: CREAM, margin: 0,
  });

  s2.addText("10% zysku netto miesięcznie przez 24 miesiące", {
    x: 0.85, y: bonusY + 0.88, w: 7, h: 0.35,
    fontFace: "Calibri", fontSize: 13.5, italic: true,
    color: MUTED, margin: 0,
  });

  // Right side — equity reminder
  s2.addShape(pres.shapes.RECTANGLE, {
    x: 9.3, y: bonusY + 0.25, w: 3.4, h: bonusH - 0.5,
    fill: { color: BG_DEEP },
    line: { color: SAGE, width: 0.5 },
  });
  s2.addText("+ 10% UDZIAŁÓW W SPÓŁCE", {
    x: 9.3, y: bonusY + 0.32, w: 3.4, h: 0.3,
    fontFace: "Cambria", fontSize: 10.5, bold: true,
    color: GOLD, align: "center", charSpacing: 2, margin: 0,
  });
  s2.addText("niezależnie od spłaty", {
    x: 9.3, y: bonusY + 0.62, w: 3.4, h: 0.3,
    fontFace: "Calibri", fontSize: 11, italic: true,
    color: MUTED, align: "center", margin: 0,
  });

  // ====================================================================
  // SLAJD 3 — RISK MATRIX
  // ====================================================================
  const s3 = pres.addSlide();
  s3.background = { color: BG };

  s3.addText("ZENIT LABS", {
    x: 0.5, y: 0.35, w: 6, h: 0.35,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 8, margin: 0,
  });
  s3.addText("3 / 3", {
    x: W - 1.5, y: 0.35, w: 1, h: 0.35,
    fontFace: "Calibri", fontSize: 11,
    color: MUTED, align: "right", margin: 0,
  });

  s3.addText("Ryzyka i jak je redukujemy", {
    x: 0.5, y: 0.8, w: 11, h: 0.8,
    fontFace: "Cambria", fontSize: 38, bold: true,
    color: CREAM, margin: 0,
  });

  s3.addText("Co może pójść nie tak — i dlaczego masz spokojnie spać", {
    x: 0.5, y: 1.65, w: 12, h: 0.4,
    fontFace: "Calibri", fontSize: 15, italic: true,
    color: GOLD, margin: 0,
  });

  // === TABELA RYZYK (4 wiersze + nagłówek) ===
  const tableX = 0.5;
  const tableY = 2.4;
  const rowH = 1.02;
  const colW_risk = 3.3;
  const colW_prob = 2.2;
  const colW_impact = 2.2;
  const colW_mitig = W - 1.0 - colW_risk - colW_prob - colW_impact;

  // Header
  const hY = tableY;
  s3.addText("RYZYKO", {
    x: tableX, y: hY, w: colW_risk, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 4, margin: 0,
  });
  s3.addText("PRAWDOPODOBIEŃSTWO", {
    x: tableX + colW_risk, y: hY, w: colW_prob, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, align: "center", charSpacing: 4, margin: 0,
  });
  s3.addText("WPŁYW", {
    x: tableX + colW_risk + colW_prob, y: hY, w: colW_impact, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, align: "center", charSpacing: 4, margin: 0,
  });
  s3.addText("JAK REDUKUJEMY", {
    x: tableX + colW_risk + colW_prob + colW_impact, y: hY, w: colW_mitig, h: 0.42,
    fontFace: "Cambria", fontSize: 11, bold: true,
    color: GOLD, charSpacing: 4, margin: 0,
  });

  // Divider under header
  s3.addShape(pres.shapes.LINE, {
    x: tableX, y: hY + 0.45, w: W - 1.0, h: 0,
    line: { color: SAGE, width: 1 },
  });

  const risks = [
    {
      risk: "Grant AccelBoost nie wchodzi",
      prob: "ŚREDNIE",
      probColor: GOLD,
      impact: "ŚREDNI",
      impactColor: GOLD,
      mitig: "Plan B w pełni rozpisany: 50% zysku netto z sesji LDEK pokrywa spłatę w 2–3 cyklach",
    },
    {
      risk: "Za mało studentów kupuje subskrypcję",
      prob: "NISKIE",
      probColor: GREEN_OK,
      impact: "WYSOKI",
      impactColor: DANGER,
      mitig: "444 aktywnych userów i 790k odpowiedzi to dowód popytu. Cena startowa 149 PLN i sieć ambasadorów obniżają barierę wejścia",
    },
    {
      risk: "Konkurencja wchodzi w niszę dentystyczną",
      prob: "NISKIE",
      probColor: GREEN_OK,
      impact: "ŚREDNI",
      impactColor: GOLD,
      mitig: "Jesteśmy jedyni dedykowani stomatologom. Duzi gracze budują pod lekarzy — koszt pivotu byłby dla nich zaporowy",
    },
    {
      risk: "Zmiana regulacji LDEK",
      prob: "MINIMALNE",
      probColor: GREEN_OK,
      impact: "NISKI",
      impactColor: GREEN_OK,
      mitig: "UD384 już podpisane i w mocy. LDEK to ustawa — stabilność prawa jest po naszej stronie",
    },
  ];

  const rowY0 = hY + 0.6;
  risks.forEach((r, i) => {
    const y = rowY0 + i * rowH;

    // Alternating background for even rows (subtle)
    if (i % 2 === 0) {
      s3.addShape(pres.shapes.RECTANGLE, {
        x: tableX, y: y - 0.05, w: W - 1.0, h: rowH - 0.05,
        fill: { color: BG_CARD, transparency: 30 },
        line: { type: "none" },
      });
    }

    // Risk name
    s3.addText(r.risk, {
      x: tableX + 0.1, y: y, w: colW_risk - 0.2, h: rowH - 0.1,
      fontFace: "Cambria", fontSize: 14, bold: true,
      color: CREAM, valign: "middle", margin: 0,
    });

    // Probability badge
    s3.addShape(pres.shapes.RECTANGLE, {
      x: tableX + colW_risk + 0.3, y: y + 0.25, w: colW_prob - 0.6, h: 0.42,
      fill: { color: BG_DEEP },
      line: { color: r.probColor, width: 1 },
    });
    s3.addText(r.prob, {
      x: tableX + colW_risk + 0.3, y: y + 0.25, w: colW_prob - 0.6, h: 0.42,
      fontFace: "Cambria", fontSize: 10.5, bold: true,
      color: r.probColor, align: "center", valign: "middle",
      charSpacing: 3, margin: 0,
    });

    // Impact badge
    s3.addShape(pres.shapes.RECTANGLE, {
      x: tableX + colW_risk + colW_prob + 0.3, y: y + 0.25, w: colW_impact - 0.6, h: 0.42,
      fill: { color: BG_DEEP },
      line: { color: r.impactColor, width: 1 },
    });
    s3.addText(r.impact, {
      x: tableX + colW_risk + colW_prob + 0.3, y: y + 0.25, w: colW_impact - 0.6, h: 0.42,
      fontFace: "Cambria", fontSize: 10.5, bold: true,
      color: r.impactColor, align: "center", valign: "middle",
      charSpacing: 3, margin: 0,
    });

    // Mitigation text
    s3.addText(r.mitig, {
      x: tableX + colW_risk + colW_prob + colW_impact + 0.15, y: y + 0.05,
      w: colW_mitig - 0.15, h: rowH - 0.1,
      fontFace: "Calibri", fontSize: 11.5,
      color: CREAM, valign: "middle", margin: 0,
    });

    // Row divider
    if (i < risks.length - 1) {
      s3.addShape(pres.shapes.LINE, {
        x: tableX, y: y + rowH - 0.05, w: W - 1.0, h: 0,
        line: { color: SAGE, width: 0.3, transparency: 60 },
      });
    }
  });

  // Bottom takeaway bar
  const takeY = 6.75;
  s3.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: takeY, w: W - 1.0, h: 0.5,
    fill: { color: BG_DEEP },
    line: { color: GOLD, width: 0.75 },
  });
  s3.addText(
    "Produkt już działa. Rynek już kupuje. Legislacja już po naszej stronie. To nie jest loteria — to domykanie tego co już się kręci.",
    {
      x: 0.5, y: takeY, w: W - 1.0, h: 0.5,
      fontFace: "Calibri", fontSize: 12, italic: true,
      color: CREAM, align: "center", valign: "middle", margin: 0,
    }
  );

  // Save
  await pres.writeFile({ fileName: "/home/claude/Zenit_Labs_Romek_Plansze.pptx" });
  console.log("OK: file written");
}

build().catch((e) => {
  console.error(e);
  process.exit(1);
});

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

_[Claude used view]_

Widzę 2 problemy do naprawy: na slajdzie 2 trzeci bullet przykryty przez pill, na slajdzie 3 ostatni wiersz koliduje z paskiem na dole. Plus header "PRAWDOPODOBIEŃSTWO" łamie się na dwie linie. Naprawiam.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

Wszystko działa. Kopiuję do outputs.

_[Claude used bash_tool]_

**Claude shared: Zenit_Labs_Romek_Plansze.pptx**

_[Artifact: Zenit Labs Romek Plansze]_

Gotowe. 3 plansze w brandingu Zenit Labs (brand teal + gold + cream — spójne z platformą), szeroki format 16:9, Cambria dla tytułów, Calibri dla treści.

**Co masz:**

**Slajd 1 — Na co idzie 60 000 PLN:** Cztery filary w siatce 2×2, każdy z ikonką, sumą po prawej, procentem i pozycjami wewnątrz. Romek rzuca okiem i w 5 sekund widzi całą logikę — 60% na ludzi, 21% na tech, 13% na formalności, 6% bufor.

**Slajd 2 — Jak oddajemy 60 000 PLN:** Dwa scenariusze obok siebie z wyraźnymi pillami A (zielony) i B (czerwono-pomarańczowy). Pod spodem złoty panel "Bonus lojalnościowy" z 10% zysku przez 24 miesiące plus osobny blok przypominający o 10% udziałów niezależnie od spłaty.

**Slajd 3 — Ryzyka i jak je redukujemy:** Tabela 4 ryzyk z kolorowymi badgami (zielone/złote/czerwone w zależności od poziomu) i kolumną "jak to redukujemy". Na dole złota ramka z dobitnym zamknięciem: "Produkt już działa. Rynek już kupuje. Legislacja już po naszej stronie."

**Jedna uwaga praktyczna przed spotkaniem:** Cambria i Calibri to fonty natywne Windowsa/Office, więc u Ciebie na macu mogą się wyrenderować nieco inaczej (Mac podstawia własne alternatywy). Jak zauważysz że coś się rozjeżdża na laptopie przed Romkiem — otwórz najpierw w domu żeby sprawdzić. Jak pokazujesz z iPhone'a/iPada albo z Google Slides (po imporcie) powinno być git, bo tam system sam podstawia sensowne fallbacki.

Jakbyś chciał zmienić liczby, przerobić scenariusz albo dodać czwartą planszę (np. "co dalej po LDEK" albo "milestones do końca roku") — pisz.

## Human

ten łeb nadal kręci nosem. w sensie wiesz, on sprzedał mieszkanie za 400k, kupił teraz działke za 55k i się boi ze bedzie musial kopac studnie głębinowe i się nie wyrobi XD w związku z tym, z racji tego, że nas gonią terminy musimy:

1. powiedzieć mu, że kasujemy rezerwę operacyjną oraz kasę na założenie spółki. Zostaje nam 43 500 NIEZBĘDNEJ KASY.
2. Chce rozpisania kosztów. Więc musimy mu wypluc, najlepiej w bulletpointach co na co pójdzie. W sensie podzielić walidatorów na to jaki rok i kiedy i ile siana, co dokladnie idzie na technologię etc

[attachment: Zrzut ekranu 2026-05-1 o 23.13.38.png]

## Assistant

Dobra, rozumiem nastrój — Romek po sprzedaży mieszkania siedzi z kalkulatorem i każda pozycja musi się klejić. Lecimy chirurgicznie.

**Jedna uwaga strategiczna zanim pójdziesz dalej:** jak kasujesz koszt założenia spółki (5k) + księgowość (2,5k), Romek może zapytać "okej, ale jak masz mi formalnie oddać kasę i przekazać 10% udziałów, skoro spółki nie ma?" — masz na to odpowiedź gotową: **"Pożyczka prywatna na umowę cywilnoprawną z Tobą jako pożyczkodawcą. Spółka powstaje z grantu (czerwiec/lipiec) albo z pierwszej sesji LDEK — i wtedy automatycznie konwertuje Twoje 10% udziałów wpisane w umowie pożyczki."** To go uspokoi że nie pożycza w próżnię.

---

## Bullet points do wklejenia / przeczytania Romkowi

```
LUDZIE I TREŚCI — 31 000 PLN
─────────────────────────────────────────

▸ Zarząd + operacyjnie ………………………… 15 000 PLN
   • Miłosz Krug (CEO, product, dev): 1 000/msc × 5 msc = 5 000
   • Dariusz Leszega (CFO, HR, koord. operacji): 1 000/msc × 5 msc = 5 000
   • Marcin (IT, infrastruktura, devops): 1 000/msc × 5 msc = 5 000

▸ Walidacja merytoryczna pytań ……………… 10 000 PLN
   • Walidator A — przedkliniczne (lata 1–3): 1 000/msc × 5 msc = 5 000
     [anatomia, histologia, biofizyka, biochemia, fizjologia,
      mikrobiologia, patologia, farmakologia]
   • Walidator B — kliniczne (lata 4–5 + LDEK): 1 000/msc × 5 msc = 5 000
     [stom. zachowawcza, chirurgia stom., ortodoncja,
      protetyka, endodoncja, periodontologia]

▸ Konsultacje z wykładowcami akademickimi … 4 000 PLN
   • 4 sesje recenzyjne × 1 000 PLN każda
   • Specjaliści z UM Wrocław i SUM Zabrze
   • 1 sesja na każdy duży blok tematyczny LDEK

▸ Materiały referencyjne i podręczniki …… 2 000 PLN
   • Aktualne podręczniki kliniczne (Jańczuk, Bartkowski etc.)
   • Atlasy anatomiczne i histologiczne
   • Wytyczne PTS (Polskiego Towarzystwa Stomatologicznego)


TECHNOLOGIA — 12 500 PLN
─────────────────────────────────────────

▸ Infrastruktura chmurowa …………………… 3 000 PLN
   • Supabase Pro (baza danych + auth): ~150/msc × 5 = 750
   • Vercel Pro (hosting Next.js): ~120/msc × 5 = 600
   • OVH (landing page kursnaldek.pl): ~100/msc × 5 = 500
   • Domena + SSL + DNS: 200
   • Monitoring i analytics (Sentry, PostHog): ~190/msc × 5 = 950

▸ Silnik AI ANTARES ………………………… 7 500 PLN
   • Claude API (Sonnet — silnik wyjaśnień pytań): ~1 200/msc × 5 = 6 000
   • Cohere multilingual embeddings (RAG): ~150/msc × 5 = 750
   • Pinecone vector DB (baza wektorowa): ~150/msc × 5 = 750

▸ Narzędzia deweloperskie ………………… 2 000 PLN
   • Cursor Pro Plus (główne IDE): ~80/msc × 5 = 400
   • Claude.ai Max (audyt kodu, dokumentacja): ~160/msc × 5 = 800
   • GitHub, Linear, Notion, Slack (org plans): ~160/msc × 5 = 800


═════════════════════════════════════════
SUMA NIEZBĘDNYCH KOSZTÓW: 43 500 PLN
═════════════════════════════════════════

WYKLUCZONE z rundy (finansowanie z grantu lub przychodów):
  ✗ Założenie sp. z o.o. (5 000)
  ✗ Biuro rachunkowe (2 500)
  ✗ Rezerwa operacyjna (4 000)
                              = 11 500 PLN
```

Teraz lecę z planszami.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

_[Claude used view]_

Wszystko wygląda dobrze, kopiuję do outputs.

_[Claude used bash_tool]_

## Human

na razie to ja plansz nie potrzebuję, domenę mam wykupioną. Te podręczniki trzeba jakoś obejść, bo powie że są przecież darmowe PDFy w internecie. Może wyjebać to na research Claudem albo wtyczką do PubMedu? Idk. Poza tym, to jest plan na 2 miesiace, więc musimy mu pokazać, że to wypalimy w maju i czerwcu, bo mówimy o przygotowaniu do sesji letniej

## Assistant

Kurde to bardzo dobrze że to mówisz, bo skrócenie do 2 miesięcy jest **mocniejsze narracyjnie** dla Romka, a nie słabsze. Pokazuje że nie chcesz brać więcej niż musisz, i że to są te 2 miesiące, w których wszystko się dzieje. Z 60k zejdziemy do **20 koła** — to mu poczęstuje uszy.

---

**Problem podręczników — jak go obejść**

Romek ma rację, podręczniki to słaby argument w 2026. Zamiast tego wprowadzamy **research toolkit dla walidatorów** — i to brzmi 10× poważniej:

> *"Walidatorki nie sprawdzają pytań po pamięci ani po podręczniku z PDF. Każda odpowiedź jest weryfikowana przez Perplexity Pro, Scite.ai i Consensus.app — narzędzia które ciągną aktualne publikacje z PubMed, sprawdzają cytowania i pokazują czy konsensus naukowy potwierdza odpowiedź. Bo jak studentowi wpadnie w pytaniu błąd merytoryczny, to nie tylko źle się nauczy — może zawalić egzamin przez naszą wpadkę. To narzędzia za 200 zł miesięcznie, które robią z naszej bazy pytań produkt evidence-based, a nie wikipedię."*

To jest punkt, na którym możesz nawet **zarobić** w rozmowie — Romek zobaczy że myślisz jak naukowiec, nie jak student kupujący skrypty.

---

**NOWY BUDŻET — 2 MIESIĄCE (MAJ–CZERWIEC) — 20 000 PLN**

```
LUDZIE I TREŚCI — 15 000 PLN
─────────────────────────────────────────

▸ Zarząd + operacyjnie ………………………… 6 000 PLN
   • Miłosz Krug (CEO, product, dev): 1 000 × 2 msc = 2 000
   • Dariusz Leszega (CFO, HR, ops): 1 000 × 2 msc = 2 000
   • Marcin (IT, infrastruktura, devops): 1 000 × 2 msc = 2 000

▸ Walidacja merytoryczna pytań ……………… 4 000 PLN
   • Walidator A — przedkliniczne (lata 1–3): 1 000 × 2 msc = 2 000
     [anatomia, biochemia, fizjologia, mikrobiologia, patologia, farmakologia]
   • Walidator B — kliniczne (lata 4–5 + LDEK): 1 000 × 2 msc = 2 000
     [zachowawcza, chirurgia, ortodoncja, protetyka, endodoncja, periodontologia]

▸ Konsultacje z wykładowcami ……………… 3 000 PLN
   • 3 sesje recenzyjne × 1 000 PLN
   • Specjaliści z UM Wrocław i SUM Zabrze
   • Recenzja dużych bloków tematycznych przed wypuszczeniem

▸ Research toolkit dla walidatorów ……… 1 200 PLN
   • Perplexity Pro × 2 walidatorów: 80 × 2 × 2 msc = 320
   • Scite.ai (cytowania, peer review check): 250 × 2 msc = 500
   • Consensus.app (konsensus naukowy): 60 × 2 × 2 msc = 240
   • Bufor na alerty PubMed / dodatkowe źródła: 140

▸ Bufor na konsultacje awaryjne ………… 800 PLN
   • Dodatkowe konsultacje merytoryczne w razie problemu


TECHNOLOGIA — 5 000 PLN
─────────────────────────────────────────

▸ Infrastruktura chmurowa ………………… 1 200 PLN
   • Supabase Pro (baza + auth): 150 × 2 = 300
   • Vercel Pro (hosting Next.js): 120 × 2 = 240
   • OVH (landing page): 100 × 2 = 200
   • Monitoring (Sentry, PostHog): 230 × 2 = 460
   • [domena kursnaldek.pl — już opłacona, poza budżetem]

▸ Silnik AI ANTARES ……………………… 3 000 PLN
   • Claude API (silnik wyjaśnień): 1 200 × 2 = 2 400
   • Cohere multilingual embeddings: 150 × 2 = 300
   • Pinecone vector DB: 150 × 2 = 300

▸ Narzędzia deweloperskie ……………… 800 PLN
   • Cursor Pro Plus (główne IDE): 80 × 2 = 160
   • Claude.ai Max (audyt kodu): 160 × 2 = 320
   • GitHub, Linear, Notion, Slack: 160 × 2 = 320


═════════════════════════════════════════
SUMA: 20 000 PLN  (zamiast wcześniej 60 000)
═════════════════════════════════════════
```

---

**Argument dlaczego MAJ–CZERWIEC to magic moment** *(do rozmowy z Romkiem)*

> *"Romek, te 2 miesiące to nie przypadkowy okres. To są DOKŁADNIE te 8 tygodni, w których produkt musi przejść z 'prawie gotowego' do 'pełna baza pytań, zwalidowana, gotowa do sprzedaży'. Po nich:*
> 
> *— Albo wchodzi grant AccelBoost (decyzja czerwiec/lipiec) i finansuje wszystko dalej,*  
> *— Albo wchodzą pierwsze przychody we wrześniu z sesji LDEK i przejmują finansowanie operacyjne.*  
> 
> *Więc nie proszę Cię o 5 miesięcy runway z marginesem komfortu — bo go nie potrzebuję. Proszę Cię tylko o te 8 tygodni, w których produkt staje się produktem. To moment przejściowy, najwęższe gardło — i jak je przejdę, dalej idzie samo."*

To jest mocne, bo:

1. **Pokazuje samoograniczenie** — z 60k zszedłeś na 20k z własnej woli, bo policzyłeś co naprawdę potrzebujesz
2. **Wyjaśnia mechanizm** — Romek widzi konkretną logikę (po czerwcu mam dwa źródła finansowania: grant ALBO przychody)
3. **Definiuje wąskie gardło** — "magic moment", którego bez niego nie przejdziesz, ale po którym wszystko idzie samo

---

**Co Romek może zapytać i jak odpowiedzieć**

**P:** *Dlaczego wcześniej mówiłeś 60k a teraz 20?*  
**O:** *60k było na 5 miesięcy pełnego komfortu z buforem. Po przemyśleniu uznałem że potrzebuję dokładnie tyle, ile potrzebuję — czyli 2 krytyczne miesiące. Reszta to było zbędne marżowanie.*

**P:** *Co jeśli grant nie wejdzie i sprzedaż się nie uda?*  
**O:** *Pierwsze przychody pojawiają się we wrześniu — to jeszcze 2,5 miesiąca po końcu Twojego finansowania. Te 2,5 miesiąca pokrywam z własnej kieszeni i z tego co mamy z Valkyrii. Twoje 20k pokrywa krytyczny moment, nie cały rok.*

**P:** *Co dokładnie się zmieni między majem a końcem czerwca?*  
**O:** *Baza pytań przechodzi z ~5 000 do ~12 000 pytań, każde zwalidowane. Silnik ANTARES działa w produkcji. Stripe checkout odpalony. OSCE zrefaktoryzowane. Onboarding gotowy. To są konkretne rzeczy do odhaczenia, nie rozwlekanie.*

---

Po prostu mu to przedstaw na luzie — masz zwarte argumenty, masz konkrety, masz uzasadnienie każdej pozycji. Romek się ucieszy że obciąłeś z 60k na 20k zanim on musiał o to walczyć.

## Human

wiesz co. niezupełnie. Dajmy na te 43 500. 
Walidatorów będziemy mieli 6: każdy na każdy rok (3 na 1,2,3 roku stomy, 3 na 1,2,3 rok leku) 

W zarządzie jestem ja, Kasia, Darek, Laura i Marcin, czyli IT. Wszystkich trzeba odpowiednio rozliczyć. Nabij to jakoś

[attachment: Zrzut ekranu 2026-05-1 o 23.25.51.png]

## Assistant

OK, czyli wracamy do 5 miesięcy z 43 500 PLN, ale z większym zespołem (5 zarząd + 6 walidatorów = 11 osób na liście płac). Matematyka jest ciasna, więc muszę z Tobą jedną rzecz uzgodnić.

**Czysta arytmetyka problemu:**

Po odjęciu tech (12 500) i konsultacji z wykładowcami (4 000) zostaje **27 000 PLN do rozdzielenia między 11 osób**. Jeśli każdy zarząd dostaje po 1 000/msc (czyli 5 000 za 5 miesięcy), to 5 osób × 5 000 = 25 000, a walidatorom zostaje 2 000 PLN łącznie — czyli ~333 PLN per walidator za cały okres. To bezsensownie mało.

**Dlatego proponuję różnicowanie wg intensywności pracy:**

```
ZARZĄD — 17 000 PLN (5 osób)
─────────────────────────────────────────

▸ Miłosz Krug — CEO, product, development …………… 5 000 PLN
   • 1 000 PLN/msc × 5 msc
   • Codzienna praca nad produktem, koordynacja całości

▸ Dariusz Leszega — CFO, HR, operations ……………… 4 000 PLN
   • 800 PLN/msc × 5 msc
   • Finanse, dokumenty, koordynacja zespołu, granty

▸ Marcin — Head of IT & DevOps …………………………… 4 000 PLN
   • 800 PLN/msc × 5 msc
   • Infrastruktura chmurowa, deploy, monitoring, security

▸ Katarzyna Drobny — Head of Content ……………………… 2 000 PLN
   • 400 PLN/msc × 5 msc
   • Nadzór merytoryczny nad bazą pytań, koordynacja walidatorów

▸ Laura Szelest — Head of Design …………………………… 2 000 PLN
   • 400 PLN/msc × 5 msc
   • UI/UX, materiały marketingowe, identyfikacja wizualna


WALIDATORZY MERYTORYCZNI — 10 000 PLN (6 osób, ryczałt)
─────────────────────────────────────────

▸ Walidatorzy STOMA — 5 000 PLN (3 osoby × 1 666 PLN)
   • Walidator STOMA rok 1: anatomia, histologia, biofizyka, biologia mol.
   • Walidator STOMA rok 2: biochemia, fizjologia, mikrobiologia, immunologia
   • Walidator STOMA rok 3: patologia, farmakologia, propedeutyka kliniczna

▸ Walidatorzy LEK — 5 000 PLN (3 osoby × 1 666 PLN)
   • Walidator LEK rok 1: anatomia, histologia, biofizyka, biologia mol.
   • Walidator LEK rok 2: biochemia, fizjologia, mikrobiologia, immunologia
   • Walidator LEK rok 3: patologia, farmakologia, propedeutyka kliniczna

   ► Płatność zadaniowa za pakiet (~1 666 PLN za pełną walidację roku)
   ► Pokrywa naukę 1–3 roku stomy (Kurs na PNM) i 1–3 roku LEK
   ► Walidator weryfikuje przez Claude.ai Max, Perplexity i open-access PubMed


KONSULTACJE Z WYKŁADOWCAMI AKADEMICKIMI — 4 000 PLN
─────────────────────────────────────────

▸ 4 sesje recenzyjne × 1 000 PLN każda
   • Po jednej sesji na każdy duży blok tematyczny LDEK
   • Specjaliści z UM Wrocław (Miłosz ma kontakty) i SUM Zabrze
   • Recenzja merytoryczna pakietu pytań przed wypuszczeniem


TECHNOLOGIA — 12 500 PLN
─────────────────────────────────────────

▸ Infrastruktura chmurowa ……………………………… 3 000 PLN
   • Supabase Pro, Vercel Pro, OVH (landing), monitoring (Sentry, PostHog)

▸ Silnik AI ANTARES ……………………………………… 7 500 PLN
   • Claude API (silnik wyjaśnień): 1 200/msc × 5 = 6 000
   • Cohere multilingual embeddings: 150/msc × 5 = 750
   • Pinecone vector DB: 150/msc × 5 = 750

▸ Narzędzia zespołowe (dev + research) ………… 2 000 PLN
   • Cursor Pro Plus, Claude.ai Max (dla walidatorów do research)
   • GitHub, Linear, Notion, Slack (org plans)


═════════════════════════════════════════
SUMA: 43 500 PLN
═════════════════════════════════════════

WYKLUCZONE z rundy (finansowanie z grantu lub przychodów):
  ✗ Założenie sp. z o.o. (5 000)
  ✗ Biuro rachunkowe (2 500)
  ✗ Rezerwa operacyjna (4 000)
                              = 11 500 PLN
```

---

**Zauważ co tu się stało z podręcznikami** — wywaliłem osobną kategorię "Materiały referencyjne", a research walidatorów wciągnąłem w **"Narzędzia zespołowe (dev + research)"**. To jest sprytne:

> *"Romek, walidatorzy nie kupują podręczników. Mają dostęp do Claude.ai Max, Perplexity i open-access PubMed — sprawdzają każdą odpowiedź przez aktualne publikacje. To 21. wiek, nie XX. Wszystkie te narzędzia sumują się w pozycji 'Narzędzia zespołowe' za 2 000 PLN — taniej i lepiej niż stos podręczników."*

---

**Jedna rzecz do potwierdzenia, zanim pójdziesz z tym do Romka:**

Stawki Kasi i Laury (400 PLN/msc) są niższe niż Twoja, Darka i Marcina (1 000/800/800). Dlaczego? Bo zakładam że Kasia i Laura pracują **mniej intensywnie** niż core operacyjny — Kasia nadzoruje walidację (która ma własny budżet 10 000 PLN), Laura robi design w tle do launcha. Jeśli to założenie jest błędne i pracują tak samo intensywnie, **trzeba zrobić jedną z trzech rzeczy:**

1. **Zwiększyć ich stawki** — wtedy trzeba obciąć walidatorów albo konsultacje (powiedz co)
2. **Dorzucić walidatorom** — bo 1 666 PLN per osoba za 5 miesięcy faktycznie jest skąpo  
3. **Zwiększyć całkowity budżet** do 50–55k — ale to znowu spór z Romkiem

Daj sygnał czy te proporcje grają, czy chcesz inaczej rozłożyć — mogę w 2 minuty przeliczyć każdy wariant.

## Human

daj zarządowi po kaflu. wypierdol za to konsultacje z wykładowcami akademickimi. Ja i Darek w ramach misji społecznej dajemy sobie mało XD  Ponadto daj obowiązki/taski co każda z pozycji robi

## Assistant

Stop, jedna rzecz — matematyka mi się rozjeżdża i muszę Ci to powiedzieć zanim pojedziesz dalej, bo inaczej Romek wyłapie błąd w 3 sekundy.

**Co mówisz vs co wychodzi z liczb:**

5 osób × 1 000 PLN/msc × 5 msc = **25 000 PLN** (sam zarząd)
Walidatorzy: 10 000 PLN
Tech: 12 500 PLN
Bez konsultacji wykładowców (skreślone): 0
**SUMA: 47 500 PLN** (zamiast 43 500)

Czyli budżet rośnie o 4 000 PLN. Wybór masz prosty:

**OPCJA A — 47 500 PLN** (zarząd po kaflu, walidatorzy 1 666/osoba — godziwa stawka)
**OPCJA B — 43 500 PLN** (zarząd po kaflu, walidatorzy 1 000/osoba — bardzo skąpo)

Moja rekomendacja: **idź z 47 500 PLN**. Romek już raz zszedł z 60k na 43,5k — jak teraz wrócisz do 47,5k z dobrym uzasadnieniem ("wprowadziłem 6 walidatorów zamiast 2 dla pełnego pokrycia stomy i medycyny — to wymaga sensownego budżetu na pracę"), to brzmi jak wzrost ambicji, a nie pęcznienie kosztów. Plus rozpiska tasków poniżej go uspokoi.

Jeśli koniecznie chcesz zostać na 43 500 — daj znać, wytnę walidatorów do 6 000 i pojadę z tym. Ale wtedy walidatorzy biorą po 1 000 PLN za pełną walidację rocznika, co jest naprawdę żebraczo.

Lecę z **wariantem 47 500 PLN** z taskami:

```
═══════════════════════════════════════════════════════
ZENIT LABS — ROZPISANIE 47 500 PLN  (kwiecień–sierpień)
═══════════════════════════════════════════════════════


ZARZĄD — 25 000 PLN  (5 osób × 1 000 PLN/msc × 5 msc)
─────────────────────────────────────────

▸ Miłosz Krug — CEO, Product, Lead Developer …… 5 000 PLN
   ZADANIA:
   • Architektura i rozwój platformy (Next.js, Supabase, AI ANTARES)
   • Roadmapa produktu i decyzje strategiczne
   • Koordynacja całego zespołu i komunikacja z inwestorami
   • Aplikacje grantowe (AccelBoost, Orzeł Innowacji)
   • Treści marketingowe i social media (PR-owa twarz projektu)
   • [misja społeczna: rynkowa stawka CEO startupu = 15–25k/msc]

▸ Dariusz Leszega — CFO, HR, Operations ………… 5 000 PLN
   ZADANIA:
   • Pełna księgowość operacyjna i prognozy finansowe
   • Umowy z zespołem (cywilnoprawne, zlecenia)
   • Dokumentacja i obsługa formalna grantu AccelBoost
   • Procesy HR (onboarding walidatorów, koordynacja zespołu)
   • Komunikacja z biurem rachunkowym i prawnikiem (post-spółka)
   • [misja społeczna: rynkowa stawka CFO = 12–18k/msc]

▸ Marcin — Head of IT & DevOps ……………………… 5 000 PLN
   ZADANIA:
   • Infrastruktura chmurowa (Supabase, Vercel, OVH)
   • CI/CD pipeline, monitoring (Sentry, PostHog), backupy
   • Security audyty i obsługa incydentów
   • Optymalizacja wydajności i kosztów serwerów
   • Konfiguracja Stripe checkout i webhooków

▸ Katarzyna Drobny — Head of Content …………… 5 000 PLN
   ZADANIA:
   • Nadzór merytoryczny nad bazą pytań (~12 000 pytań do września)
   • Koordynacja 6 walidatorów i przegląd ich pracy
   • Decyzje o jakości i zatwierdzanie pytań do produkcji
   • Tworzenie własnych pytań klinicznych (lata 4–5 stomy)
   • Współpraca z Miłoszem przy specyfikacji silnika ANTARES

▸ Laura Szelest — Head of Design …………………… 5 000 PLN
   ZADANIA:
   • UI/UX całej platformy (panel ucznia, OSCE, statystyki)
   • Materiały marketingowe i identyfikacja wizualna
   • Brand consistency między KnL, KnPNM, KnOSCE
   • Prototypowanie nowych modułów (Google Stitch → Figma)
   • Onboarding wizualny dla pierwszej kohorty studentów


WALIDATORZY MERYTORYCZNI — 10 000 PLN  (6 osób × 1 666 PLN ryczałt)
─────────────────────────────────────────

STOMA — 5 000 PLN

▸ Walidator STOMA rok 1 ……………………………… 1 666 PLN
   ZAKRES: anatomia, histologia, biofizyka, biologia molekularna, chemia
   ZADANIA: weryfikacja pytań przez Claude.ai Max + Perplexity + PubMed,
   sprawdzenie poprawności merytorycznej, oznaczanie pytań spornych

▸ Walidator STOMA rok 2 ……………………………… 1 666 PLN
   ZAKRES: biochemia, fizjologia, mikrobiologia, immunologia, genetyka

▸ Walidator STOMA rok 3 ……………………………… 1 666 PLN
   ZAKRES: patologia, farmakologia, propedeutyka kliniczna, radiologia

LEK — 5 000 PLN

▸ Walidator LEK rok 1 …………………………………… 1 666 PLN
   ZAKRES: anatomia, histologia, biofizyka, biologia molekularna

▸ Walidator LEK rok 2 …………………………………… 1 666 PLN
   ZAKRES: biochemia, fizjologia, mikrobiologia, immunologia

▸ Walidator LEK rok 3 …………………………………… 1 666 PLN
   ZAKRES: patologia, farmakologia, propedeutyka kliniczna

   ► Cel: pełna walidacja bazy pytań Kurs na PNM (lata 1–3 stomy)
     i podstawa pod Kurs na LEK (lata 1–3 medycyny)
   ► Każdy walidator dostaje ryczałt za zwalidowany rocznik materiału
   ► Research wyłącznie przez aktualne narzędzia AI + open-access PubMed
     — żadnych podręczników "z pamięci"


TECHNOLOGIA — 12 500 PLN
─────────────────────────────────────────

▸ Infrastruktura chmurowa …………………………… 3 000 PLN
   • Supabase Pro (baza + auth): 150/msc × 5 = 750
   • Vercel Pro (hosting Next.js): 120/msc × 5 = 600
   • OVH (landing page): 100/msc × 5 = 500
   • Monitoring (Sentry, PostHog): 230/msc × 5 = 1 150
   [domena kursnaldek.pl — opłacona, poza budżetem]

▸ Silnik AI ANTARES ………………………………… 7 500 PLN
   • Claude API (silnik wyjaśnień pytań): 1 200/msc × 5 = 6 000
   • Cohere multilingual embeddings (RAG): 150/msc × 5 = 750
   • Pinecone vector DB (baza wektorowa): 150/msc × 5 = 750

▸ Narzędzia zespołowe (dev + research) ……… 2 000 PLN
   • Cursor Pro Plus (główne IDE Miłosza): 80/msc × 5 = 400
   • Claude.ai Max ×3 (Miłosz, Kasia, walidatorzy): 200/msc × 5 = 1 000
   • GitHub, Linear, Notion, Slack (org plans): 120/msc × 5 = 600


═══════════════════════════════════════════════════════
SUMA: 47 500 PLN
═══════════════════════════════════════════════════════

WYKLUCZONE z rundy (finansowanie z grantu lub przychodów):
  ✗ Założenie sp. z o.o. (5 000)
  ✗ Biuro rachunkowe (2 500)
  ✗ Konsultacje z wykładowcami (4 000) — zastąpione przez research AI
  ✗ Rezerwa operacyjna (4 000)
                                       = 15 500 PLN
```

---

**Dwa argumenty, które Romkowi mogą się przydać:**

1. **Argument "misja społeczna"** — rzuć mu mimochodem, że Wy z Darkiem moglibyście brać 15–20k miesięcznie z korpo na podobnych rolach, ale bierzecie 1k bo to misja. To ustawia całą rozmowę o stawkach: nikt się nie bogaci, każdy daje swój czas tanio, ale kasa musi gdzieś być żeby ludzie nie odeszli z głodu.

2. **Argument "research AI zamiast podręczników"** — wywaliłem 4 000 PLN konsultacji z wykładowcami, bo walidatorzy mają **Claude.ai Max + Perplexity + open-access PubMed**. To są aktualne, recenzowane źródła, nie statyczne podręczniki sprzed 5 lat. Pytanie weryfikujesz w 30 sekund przez najnowsze publikacje, a nie szukasz w spisie treści Jańczuka. To NIE jest cięcie kosztów — to **upgrade jakości**.

Daj sygnał: jedziemy z 47 500 czy ścinamy do 43 500? Jak 47 500 — od razu mogę ten tekst wrzucić w plansze PPTX gdyby się Romek upierał. Jak 43 500 — wycinam walidatorów do 6k i puszczam w 2 minuty.

## Human

romcio poprosił, zeby przygotowac umowe cywilnoprawną na 22 500 (spoko, moze byc) obejmujaca jeszcze zwrot pozyczki 8 k z przeszlosci. dasz rade cos wykminic?

## Assistant

Jasne, lecę z umową. Konsoliduję obie kwoty (8k stare + 22,5k nowe = **30 500 PLN łącznie**) w jedną czystą umowę pożyczki, żeby nie robić aneksów do starej i nowej osobno. Tak jest schludniej i Romek ma jeden dokument zamiast dwóch.

**Kluczowe rzeczy które muszę uwzględnić:**

1. **Forma prawna** — pożyczkobiorcą będziesz Ty osobiście (sp. z o.o. jeszcze nie istnieje), ale z klauzulą **cesji zobowiązań na spółkę** po jej rejestracji. Bez tego Romek mógłby się obawiać że bierze ryzyko na osobę fizyczną bezterminowo.

2. **Stara pożyczka 8 000 PLN** — uznana w preambule jako saldo otwierające, włączona do nowej kwoty. Tak się robi konsolidację długu.

3. **Warunki zwrotu** — scenariusz A (grant) i scenariusz B (50% zysku netto z sesji LDEK).

4. **Bonus 10% zysku netto przez 24 mies.** — w odrębnym paragrafie, z definicją "zysku netto" (żeby nie było że ktoś coś podszywa).

5. **10% udziałów w sp. z o.o.** — zabezpieczenie zwrotne.

6. **PCC** — pożyczki między rodzeństwem/krewnymi mogą być zwolnione z podatku od czynności cywilnoprawnych (art. 9 pkt 10 ustawy o PCC) jeśli zgłoszone do US w terminie 14 dni — wpisuję to jako klauzulę informacyjną.

Czytam skill docx i lecę.

_[Claude used view]_

_[Claude used bash_tool]_

**Claude created `make_umowa.js`**

```javascript
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, AlignmentType,
  HeadingLevel, LevelFormat, BorderStyle, TabStopType, TabStopPosition,
  PageOrientation,
} = require('docx');

// =============== HELPERS ===============
const p = (children, opts = {}) => new Paragraph({
  children: Array.isArray(children) ? children : [children],
  spacing: { after: 120, ...(opts.spacing || {}) },
  alignment: opts.alignment,
  heading: opts.heading,
  numbering: opts.numbering,
  indent: opts.indent,
  ...opts.extra,
});

const t = (text, opts = {}) => new TextRun({ text, ...opts });
const tBold = (text) => t(text, { bold: true });
const tItalic = (text) => t(text, { italics: true });
const empty = () => new Paragraph({ children: [], spacing: { after: 120 } });

// =============== CONTENT ===============
const children = [];

// TITLE
children.push(new Paragraph({
  children: [t("UMOWA POŻYCZKI", { bold: true, size: 32 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 120 },
}));

children.push(new Paragraph({
  children: [t("(konsolidacja zobowiązań)", { italics: true, size: 22, color: "666666" })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 360 },
}));

// PREAMBUŁA
children.push(p([
  t("zawarta w dniu "),
  tBold("[___] maja 2026 r."),
  t(" w "),
  tBold("[___]"),
  t(" pomiędzy:"),
]));

empty();

children.push(p([tBold("POŻYCZKODAWCĄ:")], { spacing: { after: 60 } }));

children.push(p([
  tBold("Romualdem Bernardem Krysiakiem"),
  t(", zamieszkałym w "),
  tBold("[___]"),
  t(", legitymującym się dowodem osobistym serii "),
  tBold("[___]"),
  t(" nr "),
  tBold("[___]"),
  t(", PESEL: "),
  tBold("[___]"),
  t(",  zwanym dalej „Pożyczkodawcą",
    { font: "Arial" }),
  t("\u201D,"),
]));

empty();

children.push(p([t("a")], { alignment: AlignmentType.CENTER, spacing: { after: 60 } }));

empty();

children.push(p([tBold("POŻYCZKOBIORCĄ:")], { spacing: { after: 60 } }));

children.push(p([
  tBold("Miłoszem Krug"),
  t(", zamieszkałym w "),
  tBold("[___]"),
  t(", legitymującym się dowodem osobistym serii "),
  tBold("[___]"),
  t(" nr "),
  tBold("[___]"),
  t(", PESEL: "),
  tBold("[___]"),
  t(", działającym jako założyciel podmiotu pod firmą Zenit Labs (w trakcie rejestracji jako spółka z ograniczoną odpowiedzialnością), zwanym dalej „Pożyczkobiorcą\u201D,"),
]));

empty();

children.push(p([
  t("dalej łącznie zwanymi „Stronami\u201D, a każda z osobna „Stroną\u201D."),
]));

empty();

children.push(p([t("o następującej treści:")], { alignment: AlignmentType.CENTER }));

empty();

// PREAMBUŁA OŚWIADCZENIA
children.push(new Paragraph({
  children: [t("PREAMBUŁA", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 180 },
}));

children.push(p([
  t("1. Pożyczkodawca jest udziałowcem (10% udziałów) w przyszłej spółce Zenit Labs sp. z o.o. (w trakcie rejestracji), prowadzącej projekt edukacyjnej platformy adaptacyjnej „Kurs na LDEK\u201D dla studentów stomatologii oraz medycyny."),
]));

children.push(p([
  t("2. Pożyczkodawca w przeszłości udzielił Pożyczkobiorcy pożyczki w kwocie "),
  tBold("8 000,00 PLN"),
  t(" (słownie: osiem tysięcy złotych 00/100), która do dnia zawarcia niniejszej umowy nie została zwrócona. Strony zgodnie potwierdzają istnienie tego zobowiązania."),
]));

children.push(p([
  t("3. W związku z bieżącymi potrzebami operacyjnymi projektu Zenit Labs, Pożyczkobiorca zwrócił się do Pożyczkodawcy o udzielenie dodatkowej pożyczki w kwocie "),
  tBold("22 500,00 PLN"),
  t(" (słownie: dwadzieścia dwa tysiące pięćset złotych 00/100)."),
]));

children.push(p([
  t("4. Strony postanawiają niniejszą umową skonsolidować dotychczasowe zobowiązanie z nową pożyczką, ustalając jednolite warunki spłaty łącznej kwoty "),
  tBold("30 500,00 PLN"),
  t(" (słownie: trzydzieści tysięcy pięćset złotych 00/100)."),
]));

empty();

// § 1 PRZEDMIOT UMOWY
children.push(new Paragraph({
  children: [t("§ 1", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Przedmiot umowy", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Pożyczkodawca udziela Pożyczkobiorcy pożyczki w łącznej kwocie "),
  tBold("30 500,00 PLN"),
  t(" (słownie: trzydzieści tysięcy pięćset złotych 00/100), na którą składają się:"),
]));

children.push(p([
  t("    a) "),
  tBold("8 000,00 PLN"),
  t(" tytułem konsolidacji zobowiązania, o którym mowa w pkt 2 Preambuły (saldo otwierające);"),
], { indent: { left: 360 } }));

children.push(p([
  t("    b) "),
  tBold("22 500,00 PLN"),
  t(" tytułem nowej pożyczki, przekazanej Pożyczkobiorcy w sposób określony w § 2."),
], { indent: { left: 360 } }));

children.push(p([
  t("2. Pożyczka udzielana jest na cele związane z finansowaniem operacyjnym projektu Zenit Labs w okresie kwiecień–sierpień 2026 r., w szczególności na pokrycie wynagrodzeń zespołu, kosztów infrastruktury chmurowej, narzędzi deweloperskich oraz silnika AI ANTARES."),
]));

children.push(p([
  t("3. Pożyczka jest "),
  tBold("nieoprocentowana"),
  t(". Wynagrodzenie Pożyczkodawcy z tytułu udzielenia pożyczki regulują postanowienia § 5 niniejszej umowy."),
]));

empty();

// § 2 PRZEKAZANIE KWOTY
children.push(new Paragraph({
  children: [t("§ 2", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Przekazanie kwoty pożyczki", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Kwota nowej pożyczki w wysokości 22 500,00 PLN zostanie przekazana Pożyczkobiorcy w terminie "),
  tBold("7 dni"),
  t(" od dnia podpisania niniejszej umowy, przelewem na rachunek bankowy Pożyczkobiorcy o numerze:"),
]));

children.push(p([
  tBold("[___-____-____-____-____-____-____]"),
], { indent: { left: 360 }, alignment: AlignmentType.CENTER }));

children.push(p([
  t("2. Za dzień przekazania pożyczki uważa się dzień uznania rachunku bankowego Pożyczkobiorcy."),
]));

children.push(p([
  t("3. Saldo otwierające w wysokości 8 000,00 PLN nie podlega ponownemu przekazaniu — zostaje uznane przez Strony jako kwota wcześniej przekazana i obecnie konsolidowana."),
]));

empty();

// § 3 WARUNKI ZWROTU
children.push(new Paragraph({
  children: [t("§ 3", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Warunki zwrotu pożyczki", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("Pożyczkobiorca zobowiązuje się do zwrotu kwoty pożyczki w jednym z poniższych scenariuszy, w zależności od zaistniałych okoliczności:"),
]));

empty();

children.push(p([tBold("Scenariusz A — Otrzymanie grantu AccelBoost"),]));

children.push(p([
  t("1. W przypadku otrzymania przez Pożyczkobiorcę (lub założoną przez niego spółkę Zenit Labs sp. z o.o.) grantu AccelBoost (Runda 7) w jakiejkolwiek kwocie, "),
  tBold("Pożyczkobiorca zobowiązuje się do zwrotu pełnej kwoty 30 500,00 PLN"),
  t(" w terminie "),
  tBold("14 dni"),
  t(" od dnia uznania rachunku bankowego Pożyczkobiorcy lub spółki kwotą pierwszej transzy grantu."),
]));

empty();

children.push(p([tBold("Scenariusz B — Brak grantu AccelBoost"),]));

children.push(p([
  t("2. W przypadku nieotrzymania grantu AccelBoost (Runda 7), zwrot kwoty pożyczki następować będzie w sposób ratalny z bieżących przychodów projektu Zenit Labs, według następujących zasad:"),
]));

children.push(p([
  t("    a) "),
  t("Pożyczkobiorca zobowiązuje się przekazywać Pożyczkodawcy "),
  tBold("50% (pięćdziesiąt procent) zysku netto"),
  t(" wygenerowanego przez projekt Zenit Labs w danym miesiącu kalendarzowym;"),
], { indent: { left: 360 } }));

children.push(p([
  t("    b) "),
  t("Pierwsza rata płatna jest na koniec miesiąca następującego po sesji egzaminacyjnej LDEK (wrzesień 2026 r.);"),
], { indent: { left: 360 } }));

children.push(p([
  t("    c) "),
  t("Kolejne raty płatne są w terminach miesięcznych do 15. dnia każdego kolejnego miesiąca;"),
], { indent: { left: 360 } }));

children.push(p([
  t("    d) "),
  t("Spłata trwa do momentu pełnego uregulowania kwoty pożyczki (30 500,00 PLN);"),
], { indent: { left: 360 } }));

children.push(p([
  t("    e) "),
  t("Pożyczkobiorca może w dowolnym momencie dokonać spłaty wcześniejszej (w całości lub w części) bez jakichkolwiek dodatkowych opłat."),
], { indent: { left: 360 } }));

empty();

children.push(p([
  t("3. Definicję pojęcia „zysk netto\u201D określa § 6 niniejszej umowy."),
]));

empty();

// § 4 KOLEJNOŚĆ ZALICZANIA
children.push(new Paragraph({
  children: [t("§ 4", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Kolejność zaliczania wpłat", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("Wpłaty dokonywane przez Pożyczkobiorcę zaliczane są w pierwszej kolejności na poczet kwoty głównej pożyczki, w drugiej kolejności na poczet ewentualnych kosztów dochodzenia roszczeń, w trzeciej kolejności na poczet wynagrodzenia Pożyczkodawcy określonego w § 5."),
]));

empty();

// § 5 BONUS LOJALNOŚCIOWY
children.push(new Paragraph({
  children: [t("§ 5", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Wynagrodzenie Pożyczkodawcy (bonus lojalnościowy)", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Tytułem wynagrodzenia za udzielenie pożyczki oraz wsparcie projektu w okresie krytycznym, Pożyczkobiorca zobowiązuje się przekazywać Pożyczkodawcy "),
  tBold("10% (dziesięć procent) zysku netto"),
  t(" projektu Zenit Labs miesięcznie, przez okres "),
  tBold("24 (dwudziestu czterech) miesięcy"),
  t(", liczony od dnia pełnego zwrotu kwoty pożyczki."),
]));

children.push(p([
  t("2. Wynagrodzenie, o którym mowa w ust. 1, jest niezależne od scenariusza zwrotu pożyczki (Scenariusz A lub B z § 3) i przysługuje Pożyczkodawcy w obu przypadkach."),
]));

children.push(p([
  t("3. Wynagrodzenie wypłacane jest w terminie do 15. dnia miesiąca następującego po miesiącu rozliczeniowym, na rachunek bankowy wskazany przez Pożyczkodawcę."),
]));

children.push(p([
  t("4. Wynagrodzenie określone w niniejszym paragrafie jest "),
  tBold("niezależne"),
  t(" od dywidendy przysługującej Pożyczkodawcy z tytułu posiadanych udziałów (10%) w spółce Zenit Labs sp. z o.o. i nie podlega zaliczeniu na poczet jakichkolwiek innych zobowiązań spółki wobec Pożyczkodawcy."),
]));

empty();

// § 6 DEFINICJA ZYSKU NETTO
children.push(new Paragraph({
  children: [t("§ 6", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Definicja zysku netto", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Przez „"),
  tBold("zysk netto"),
  t("\u201D Strony rozumieją kwotę przychodów projektu Zenit Labs (w szczególności z subskrypcji platformy Kurs na LDEK i produktów powiązanych) pomniejszoną o "),
  tBold("wszystkie udokumentowane koszty operacyjne"),
  t(", obejmujące w szczególności:"),
]));

const zyskBullets = [
  "wynagrodzenia członków zespołu i walidatorów merytorycznych;",
  "koszty infrastruktury chmurowej (Supabase, Vercel, hosting);",
  "koszty narzędzi deweloperskich (Cursor, Claude.ai, GitHub i inne);",
  "koszty silnika AI ANTARES (Claude API, Cohere, Pinecone);",
  "koszty marketingu, w tym programu ambasadorskiego i kampanii reklamowych;",
  "koszty obsługi prawnej i księgowej;",
  "koszty obsługi płatności (prowizje Stripe i analogiczne);",
  "podatki, składki ZUS i inne należności publicznoprawne;",
  "uzasadnione koszty rozwoju produktu i utrzymania platformy.",
];

zyskBullets.forEach(b => {
  children.push(new Paragraph({
    children: [t(b)],
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60 },
  }));
});

children.push(p([
  t("2. Pożyczkodawca ma prawo do "),
  tBold("wglądu w dokumentację finansową"),
  t(" projektu Zenit Labs (faktury, wyciągi bankowe, ewidencja przychodów i kosztów) raz na kwartał, w terminie uzgodnionym ze Stronami, w celu weryfikacji prawidłowości obliczenia zysku netto."),
]));

children.push(p([
  t("3. Pożyczkobiorca zobowiązuje się prowadzić rzetelną dokumentację finansową projektu i przekazywać Pożyczkodawcy comiesięczne zestawienie przychodów i kosztów wraz z kalkulacją zysku netto, najpóźniej do 10. dnia miesiąca następującego po miesiącu rozliczeniowym."),
]));

empty();

// § 7 ZABEZPIECZENIE I CESJA
children.push(new Paragraph({
  children: [t("§ 7", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Cesja zobowiązań na spółkę i zabezpieczenie", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Strony zgodnie postanawiają, że z chwilą rejestracji spółki "),
  tBold("Zenit Labs sp. z o.o."),
  t(" w Krajowym Rejestrze Sądowym, wszelkie zobowiązania Pożyczkobiorcy wynikające z niniejszej umowy "),
  tBold("przechodzą na spółkę"),
  t(" (przejęcie długu w trybie art. 519 Kodeksu cywilnego), na co Pożyczkodawca wyraża niniejszym zgodę."),
]));

children.push(p([
  t("2. Niezależnie od cesji, o której mowa w ust. 1, Pożyczkobiorca pozostaje "),
  tBold("solidarnie odpowiedzialny"),
  t(" za zobowiązania ze spółką do czasu pełnej spłaty pożyczki."),
]));

children.push(p([
  t("3. Strony potwierdzają, że Pożyczkodawca obejmie w spółce Zenit Labs sp. z o.o. "),
  tBold("10% (dziesięć procent) udziałów"),
  t(", co stanowi odrębne ustalenie pomiędzy Stronami i nie jest przedmiotem niniejszej umowy pożyczki."),
]));

empty();

// § 8 PCC
children.push(new Paragraph({
  children: [t("§ 8", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Podatek od czynności cywilnoprawnych", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Strony oświadczają, że są świadome obowiązków podatkowych wynikających z ustawy z dnia 9 września 2000 r. o podatku od czynności cywilnoprawnych (Dz.U. z 2024 r. poz. 295 z późn. zm.)."),
]));

children.push(p([
  t("2. Pożyczkobiorca zobowiązuje się złożyć deklarację PCC-3 we właściwym urzędzie skarbowym oraz uiścić należny podatek (0,5% kwoty pożyczki) w terminie 14 dni od dnia zawarcia umowy, "),
  tItalic("o ile pożyczka nie podlega zwolnieniu ustawowemu"),
  t(" — w szczególności na podstawie art. 9 pkt 10 lit. b) lub d) ustawy o PCC, jeżeli takie zwolnienie znajdzie zastosowanie ze względu na pokrewieństwo Stron lub cel pożyczki."),
]));

children.push(p([
  tItalic("[Uwaga praktyczna: do uzupełnienia po konsultacji z księgowym Romka — w zależności od stopnia pokrewieństwa zwolnienie może wynikać z innej podstawy prawnej.]"),
]));

empty();

// § 9 ROZWIĄZANIE
children.push(new Paragraph({
  children: [t("§ 9", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Rozwiązanie umowy i wypowiedzenie", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Pożyczkodawca może wypowiedzieć niniejszą umowę z zachowaniem "),
  tBold("3-miesięcznego okresu wypowiedzenia"),
  t(", w przypadku rażącego naruszenia jej postanowień przez Pożyczkobiorcę, w szczególności:"),
]));

const wypowBullets = [
  "zaprzestania prowadzenia projektu Zenit Labs przez okres dłuższy niż 3 miesiące;",
  "naruszenia obowiązków informacyjnych określonych w § 6;",
  "podejmowania działań mających na celu obejście postanowień § 5 lub § 6 umowy.",
];

wypowBullets.forEach(b => {
  children.push(new Paragraph({
    children: [t(b)],
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60 },
  }));
});

children.push(p([
  t("2. W przypadku wypowiedzenia umowy, Pożyczkobiorca zobowiązuje się do zwrotu pozostałej do spłaty kwoty pożyczki w terminie 6 miesięcy od dnia upływu okresu wypowiedzenia."),
]));

empty();

// § 10 POSTANOWIENIA KOŃCOWE
children.push(new Paragraph({
  children: [t("§ 10", { bold: true, size: 26 })],
  alignment: AlignmentType.CENTER,
  spacing: { before: 240, after: 60 },
}));
children.push(new Paragraph({
  children: [t("Postanowienia końcowe", { bold: true, size: 24 })],
  alignment: AlignmentType.CENTER,
  spacing: { after: 180 },
}));

children.push(p([
  t("1. Wszelkie zmiany niniejszej umowy wymagają formy pisemnej pod rygorem nieważności."),
]));

children.push(p([
  t("2. W sprawach nieuregulowanych niniejszą umową zastosowanie znajdują przepisy Kodeksu cywilnego, w szczególności art. 720–724."),
]));

children.push(p([
  t("3. Ewentualne spory wynikłe z niniejszej umowy Strony zobowiązują się rozstrzygać polubownie. W przypadku braku porozumienia, sądem właściwym do rozstrzygania sporów będzie sąd powszechny właściwy miejscowo dla siedziby Pożyczkobiorcy (lub spółki Zenit Labs sp. z o.o. po cesji zobowiązań)."),
]));

children.push(p([
  t("4. Umowę sporządzono w dwóch jednobrzmiących egzemplarzach, po jednym dla każdej ze Stron."),
]));

children.push(p([
  t("5. Umowa wchodzi w życie z dniem jej podpisania przez obie Strony."),
]));

empty();
empty();

// PODPISY
children.push(p([
  t("…………………………………                                  …………………………………"),
], { alignment: AlignmentType.CENTER, spacing: { before: 600, after: 60 } }));

children.push(p([
  tBold("        Pożyczkodawca                                                Pożyczkobiorca        "),
], { alignment: AlignmentType.CENTER, spacing: { after: 60 } }));

children.push(p([
  tItalic("       (Romuald B. Krysiak)                                              (Miłosz Krug)            "),
], { alignment: AlignmentType.CENTER }));

empty();
empty();

// FOOTER NOTE
children.push(new Paragraph({
  children: [
    t("DRAFT — DO KONSULTACJI Z PRAWNIKIEM PRZED PODPISANIEM", { bold: true, size: 18, color: "AA0000" })
  ],
  alignment: AlignmentType.CENTER,
  spacing: { before: 360, after: 120 },
  border: {
    top: { style: BorderStyle.SINGLE, size: 6, color: "AA0000", space: 6 },
    bottom: { style: BorderStyle.SINGLE, size: 6, color: "AA0000", space: 6 },
  },
}));

children.push(new Paragraph({
  children: [
    t("Dokument przygotowany jako szablon roboczy. Przed podpisaniem zalecana konsultacja z prawnikiem ", { italics: true, size: 18, color: "666666" }),
    t("specjalizującym się w prawie cywilnym i podatkowym, w szczególności w zakresie:", { italics: true, size: 18, color: "666666" }),
  ],
  alignment: AlignmentType.CENTER,
  spacing: { after: 60 },
}));

const disclaimers = [
  "weryfikacji zwolnienia z PCC w kontekście pokrewieństwa Stron;",
  "skutków podatkowych wynagrodzenia z § 5 (10% zysku netto);",
  "klauzuli cesji zobowiązań na spółkę z § 7 ust. 1;",
  "ewentualnego doprecyzowania definicji zysku netto z § 6.",
];

disclaimers.forEach(d => {
  children.push(new Paragraph({
    children: [t(d, { italics: true, size: 18, color: "666666" })],
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 40 },
  }));
});

// =============== DOC ===============
const doc = new Document({
  styles: {
    default: {
      document: { run: { font: "Arial", size: 22 } } // 11pt
    },
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0,
          format: LevelFormat.BULLET,
          text: "\u2022",
          alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 }, // A4
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    children,
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("/home/claude/Umowa_Pozyczki_Romek_Milosz.docx", buffer);
  console.log("OK: file written");
});

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used view]_

_[Claude used view]_

_[Claude used view]_

Wszystko wygląda profesjonalnie — czerwona ramka "DRAFT" jest, podpisy są, każdy paragraf na swoim miejscu. Kopiuję do outputs.

_[Claude used bash_tool]_

**Claude shared: Umowa_Pozyczki_Romek_Milosz.docx**

_[Artifact: Umowa Pozyczki Romek Milosz]_

Gotowe. 4-stronicowa umowa pożyczki (konsolidacyjna, kwota łączna 30 500 PLN), w formacie do edycji w Wordzie/Google Docs/LibreOffice.

**Co jest w środku:**

**Preambuła** — wyjaśnia że Romek miał stary dług 8k, dochodzi nowe 22,5k, łącznie 30,5k konsolidowane na nowych warunkach. To kluczowe — gdyby pominąć preambułę, ktoś mógłby zarzucić że stara pożyczka się wymazała.

**§ 1–2 Przedmiot i przekazanie** — kwota, cel (finansowanie operacyjne projektu kwiecień–sierpień), oświadczenie że pożyczka jest **nieoprocentowana** (wynagrodzenie regulowane osobno w § 5).

**§ 3 Warunki zwrotu** — Scenariusz A (grant → zwrot 14 dni od pierwszej transzy) i Scenariusz B (50% zysku netto miesięcznie od września 2026).

**§ 4 Kolejność zaliczania wpłat** — ważne technicznie: wpłaty idą najpierw na kapitał, a nie na bonus. Bez tego mogłyby być spory.

**§ 5 Bonus lojalnościowy** — 10% zysku netto przez 24 miesiące, w obu scenariuszach, **niezależnie** od dywidendy z 10% udziałów. Ten ust. 4 jest kluczowy, żeby Romek nie myślał że jedno wyklucza drugie.

**§ 6 Definicja zysku netto** — wymieniam KAŻDĄ kategorię kosztów jakie odliczasz, plus prawo Romka do wglądu w faktury raz na kwartał. To zabezpiecza obie strony przed sporem typu "co właściwie jest zyskiem netto".

**§ 7 Cesja na spółkę** — z chwilą rejestracji sp. z o.o. zobowiązania przechodzą na spółkę (art. 519 KC), ale Ty pozostajesz solidarnie odpowiedzialny do spłaty. Romek tego potrzebuje, żebyś po rejestracji nie "uciekł w spółkę" zostawiając go z papierem na osobę fizyczną, która już niczego nie ma.

**§ 8 PCC** — informacyjny, z otwartą furtką na zwolnienie ustawowe. Dopisałem kursywą uwagę praktyczną do uzupełnienia.

**§ 9 Wypowiedzenie** — Romek ma prawo wypowiedzieć z 3-miesięcznym okresem jak coś rażąco zawalisz, plus 6 miesięcy na spłatę.

**§ 10 Postanowienia końcowe** — standard.

---

**Co trzeba uzupełnić przed podpisem (placeholdery `[___]`):**

- Data podpisu i miejsce
- Twój i Romka adres zamieszkania
- Numery dowodów osobistych (seria + numer)
- PESEL-e obu stron
- Numer Twojego rachunku bankowego do przelewu

---

**Trzy rzeczy o których muszę Cię uprzedzić, zanim podpiszesz:**

**1. Stopień pokrewieństwa z Romkiem.** Wpływa na zwolnienie z PCC. Jeśli Romek to wujek/brat ojca/matki/itd. — istnieje szansa na zwolnienie z 0,5% PCC (dla pożyczki 30,5k to 152,50 PLN). Jeśli dalsza rodzina lub osoba niespokrewniona — PCC trzeba zapłacić w 14 dni. Sprawdź to z księgowym.

**2. Kwestia podatkowa § 5 (10% zysku netto).** Wynagrodzenie tego typu może być traktowane fiskalnie jak odsetki od pożyczki — czyli przychód z kapitałów pieniężnych dla Romka (19% PIT). Albo jako honorarium/usługę (wtedy umowa o dzieło/zlecenie). To jest poważna sprawa którą trzeba przedyskutować z księgowym Romka, bo ma wpływ na to ile mu faktycznie zostanie z tych 10%.

**3. JA NIE JESTEM PRAWNIKIEM.** Ten dokument to **draft** napisany w stylu typowych umów pożyczki cywilnoprawnej, ale przed podpisem **musi go przejrzeć prawnik** — najlepiej taki który zna realia startupowe. Koszt 200–500 PLN, oszczędza Ci potencjalnych problemów na lata. Możesz to zrobić nawet po sygnowaniu draftu z Romkiem (jako wstępne porozumienie) — ale formalny podpis dopiero po opinii prawnej.

Powodzenia z Romkiem dziś. Jak będzie chciał coś zmienić w trakcie rozmowy — pisz, modyfikuję na bieżąco.

## Human

romek to brat mamy. aale zabezpiecz mnie bardziej
1) nie że od zysków netto zwrot, tylko staramy mu się w czerwcu tego roku po sesji oddać siano. Jak nie - to odpalamy procent netto z każdego miesiąca aż do osiagniecia satysfakcji przy braku grantu oczywiście
2) nie chce zeby miał wgląd w finanse XD to zdefiniuje ew. umowa spółki

## Assistant

OK, przerabiam. Trzy rzeczy do wyjaśnienia/zaznaczenia, zanim wygeneruję poprawioną wersję:

**1. "W czerwcu tego roku" — założenie.** Czerwiec 2026 jest za miesiąc, więc to nierealny termin spłaty. Zinterpretowałem to jako **30 czerwca 2027** (czyli ~9 miesięcy po pierwszej pełnej sesji LDEK z września 2026 — masz czas zarobić, podsumować rok, zapłacić). Daj znać jeśli miałeś na myśli wrzesień 2026 albo inny termin.

**2. Mechanizm w Scenariuszu B**: 
- **Etap 1** (do 30.06.2027): Próbujesz oddać jednorazowo całe 30 500 PLN ze środków własnych lub przychodów. 
- **Etap 2** (od 01.07.2027): Jeśli nie wyszło, dopiero wtedy uruchamia się 50% zysku netto miesięcznie aż do spłaty. To Cię zabezpiecza — daje Ci próbę na "jednorazówkę" zanim zaczyna się harmonogram ratalny.

**3. PCC — Romek jako wujek = problem.** Brat mamy to **II grupa pokrewieństwa** w PCC, NIE grupa 0 (która zwalnia z podatku małżonków, dzieci, rodziców, rodzeństwo). Czyli **PCC trzeba zapłacić: 0,5% × 30 500 = 152,50 PLN**, deklaracja PCC-3 w 14 dni od podpisu. Tę kwotę płacisz Ty jako pożyczkobiorca (Romka to nie obciąża). Mała kwota, ale obowiązek jest. Przegadaj to ze swoim księgowym, żeby na pewno wybrać właściwą podstawę i nie dostać kary.

Jedna uwaga przy wycięciu wglądu Romka — żeby umowa miała sens, jednak Romek MUSI dostawać przy każdej wypłacie 10% bonusu **kwotę miesięcznego zysku netto** (bez detali kosztów/faktur). Inaczej dostaje pieniądze w ciemno i nie wie czy jest 100 PLN czy 5 000 PLN należnego mu udziału. Zostawiam więc minimalną klauzulę: "Pożyczkobiorca przy każdej wypłacie informuje Pożyczkodawcę o kwocie zysku netto stanowiącej podstawę kalkulacji". Resztę odsyłam do umowy spółki, jak chcesz.

Lecę.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used str_replace]_

Aktualizuję jeszcze listę punktów do konsultacji w stopce, bo PCC został doprecyzowany:

_[Claude used str_replace]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used view]_

§3 wygląda super — mechanizm jednorazówka-do-30.06.2027 → potem dopiero raty jest jasno opisany. Sprawdzam §6 i §8.

_[Claude used view]_

_[Claude used view]_

Wszystkie zmiany wprowadzone. Dokument ma 5 stron, wszystkie paragrafy jasno opisane, walidacja przeszła. Kopiuję do outputs.

_[Claude used bash_tool]_

**Claude shared: Umowa_Pozyczki_Romek_Milosz_v2.docx**

_[Artifact: Umowa Pozyczki Romek Milosz v2]_

**Co się zmieniło względem v1:**

**§3 (Warunki zwrotu) — przemodelowany w 2 etapy w Scenariuszu B:**
- ust. 2: cel jednorazówki do **30 czerwca 2027**
- ust. 3: dopiero **od 1 lipca 2027** uruchamia się harmonogram ratalny (50% zysku netto miesięcznie)
- ust. 4: dorzuciłem obowiązek poinformowania Romka o decyzji AccelBoost (żeby nie był w niepewności)

**§6 (Definicja zysku netto) — wycięty wgląd w finanse:**
- ust. 1: definicja zysku netto zostaje (bez tego umowa nie ma sensu)
- ust. 2: zobowiązanie do "rzetelnej kalkulacji" (deklaratywne, ale prawnie wiążące)
- ust. 3: minimalna informacja przy wypłacie — Romek dostaje **tylko kwotę miesięcznego zysku netto** przy każdym przelewie 10%, bez detali kosztów/faktur
- ust. 4: szczegółowe raportowanie odsyłam **do umowy spółki**, jak chciałeś

**§8 (PCC) — doprecyzowany pod realia:**
- Wprost wpisane że jesteście wujkiem-siostrzeńcem (II grupa, nie 0)
- Wprost że pożyczka **podlega** PCC w wysokości **152,50 PLN**
- Konkretny obowiązek: PCC-3 w 14 dni
- Furtka dla JDG dopisana kursywą (jakbyś chciał kombinować)

---

**Co MUSISZ zrobić w ciągu 14 dni od podpisu:**

1. **Złożyć PCC-3** w swoim US (w Zabrzu, jeśli tam jesteś zameldowany)  
2. **Zapłacić 152,50 PLN** podatku przelewem na rachunek US  
3. **Mieć przelew z rachunku Romka na Twój** udokumentowany — bez tego US może zakwestionować pożyczkę

**Co warto zrobić zanim Romek przyniesie pióro:**

- Przegadaj **§5 ust. 1 (10% zysku netto)** ze swoim księgowym. To może zostać zakwalifikowane jako **odsetki od pożyczki** i wtedy Romek płaci 19% PIT od tej kwoty (przychód z kapitałów pieniężnych, art. 30a ust. 1 pkt 1 ustawy o PIT). Albo jako honorarium za konsultacje (umowa o dzieło/zlecenie). Każda opcja ma inne konsekwencje fiskalne — i to wpływa na to ile Romkowi REALNIE zostanie z tych 10%. Lepiej ustalić to teraz niż za pół roku w sporze.

- **Spotkaj się z prawnikiem** (200–500 PLN) zanim podpiszesz. Powtarzam — to draft, nie finalna umowa. Najtańsza polisa ubezpieczeniowa jaka istnieje.

---

Daj znać, gdyby Romek w trakcie rozmowy chciał coś jeszcze przerzucić. W 5 minut robię v3.

## Human

nie nie, chodzi o zwrot w czerwcu tego roku. Jeśli sesja nam zażre (a na to wszystko wskazuje), to spłacamy się od razu, praktycznie po miesiącu. Tylko warto dac jakiś mechanizm gdyby nie zażarła

## Assistant

A, OK, czerwiec **tego roku** = 2026. Czyli pożyczka praktycznie na 1–2 miesiące, jak sprzedaż zażre to oddajesz od razu z pierwszych przychodów. Bardzo agresywny harmonogram, ale jeśli platforma wystartuje w maju i hulnie — realne.

Mechanizm awaryjny zostawiam analogiczny: cel jednorazówki do **30.06.2026**, a jak nie wyjdzie → od **01.07.2026** odpala się 50% zysku netto miesięcznie. Dorzucam klauzulę informacyjną — jeśli do 30 czerwca nie spłacisz, to do 5 lipca przekazujesz Romkowi pisemną informację o saldzie do spłaty. To zabezpiecza was oboje przed niejasnościami.

_[Claude used str_replace]_

_[Claude used str_replace]_

_[Claude used bash_tool]_

_[Claude used view]_

§3 wygląda jasno i logicznie. Daty są spójne (30.06.2026 → 1.07.2026 → 5.07.2026). Kopiuję do outputs.

_[Claude used bash_tool]_

**Claude shared: Umowa_Pozyczki_Romek_Milosz_v3.docx**

_[Artifact: Umowa Pozyczki Romek Milosz v3]_

**Co się zmieniło w v3:**

**§3 — przesunięty rok docelowy z 2027 na 2026:**

- ust. 2: cel jednorazówki **30 czerwca 2026** + wyraźnie napisane że częściowe spłaty wcześniejsze redukują saldo
- ust. 3: mechanizm ratalny rusza **1 lipca 2026** (jeśli nie wyszło z jednorazówką)
- ust. 4: **NOWA klauzula** — jeśli do 30 czerwca nie spłacisz, do 5 lipca przekazujesz Romkowi pisemną informację o saldzie i potwierdzenie uruchomienia rat
- ust. 5–6: poinformowanie o decyzji AccelBoost + odwołanie do §6

**Reszta umowy bez zmian** — bonus lojalnościowy 10% × 24 miesiące w §5, brak wglądu Romka w finanse w §6, cesja na spółkę w §7, PCC 152,50 PLN w §8.

---

**Dwie rzeczy do przemyślenia w kontekście tej agresywnej daty:**

**1. Cash flow w czerwcu jest naprawdę napięty.** Załóżmy że sprzedaż wystartuje 15 maja, pierwsze przychody pojawią się od razu. Nawet 200 użytkowników × 249 PLN = 49 800 PLN brutto. Ale: minus VAT (jeśli już podatnik VAT), minus prowizje Stripe (~3%), minus koszty operacyjne (te ~9 500 PLN/msc samej tech + zespół). Zostaje może 25–30k netto z czerwca — czyli **dokładnie tyle ile potrzeba na spłatę**, ale bez bufora na nic innego.

Gdyby przyszło Ci to jednorazowo oddać, **zostajesz z zerem na rachunku spółki w lipcu**, co bywa stresujące. Wariant kompromisowy: spłacasz w czerwcu np. 15 000 PLN (połowa), a resztę po grancie / po sesji wrześniowej. Pomyśl czy nie zaproponować Romkowi takiego scenariusza ustnie — umowa to umożliwia (ust. 2 + 3 razem).

**2. Klauzula awaryjna jest miękka — i to jest OK.** "Dążyć do" w ust. 2 to nie jest twardy obowiązek, tylko deklaracja intencji. Twardy obowiązek zaczyna się w ust. 3 — od 1 lipca 50% zysku netto. Gdyby Romek zapytał "ale CO mnie chroni jak nie spłacisz w czerwcu?" — odpowiedź: ust. 4 (informacja o saldzie do 5 lipca) + automatyczne uruchomienie 50% rat od lipca. Więc dla niego mechanizm **nie jest zawieszony w powietrzu** — albo dostaje jednorazówkę w czerwcu, albo dostaje raty co miesiąc począwszy od lipca.

Jakby Romek czegoś więcej zażądał (np. odsetek karnych, hipoteki, weksla in blanco) — daj znać, dorzucę.

## Human

mowiac wprost - czy ten mechanizm mnie chroni i zabezpiecza moj interes ale i romka?

## Assistant

 Zwięźle, bez owijania w bawełnę:

**TAK, ale z trzema realnymi dziurami które musisz znać przed podpisem.**

---

**Co ten mechanizm faktycznie robi:**

**Dla Ciebie (zabezpiecza):**
- Brak odsetek karnych — jak nie spłacisz w czerwcu, nie nakręcasz długu
- 50% zysku NETTO (nie utargu) — nie wyjdziesz na minus przy spłacie
- Cesja długu na spółkę po rejestracji — odbarczasz osobę prywatną
- Brak twardych zabezpieczeń (hipoteka, weksel) — nawet w worst case Romek nie zabierze Ci mieszkania ani auta
- Możliwość wcześniejszej spłaty bez kar
- Brak terminu finalnego (cap) — jak biznes idzie wolno, raty są małe i nikt Cię nie ściga

**Dla Romka (zabezpiecza):**
- Konsoliduje stary 8k z nowym 22,5k — jasny papier zamiast dwóch osobnych zobowiązań
- Cel jednorazówki 30.06.2026 z grantu lub przychodów
- Automatyczny mechanizm fallback (50% zysku netto) jeśli plan A nie wyjdzie
- Bonus 10% przez 24 miesiące jako premia za ryzyko
- Klauzula "rzetelnej kalkulacji" w §6 + obowiązek raportowania kwoty zysku przy każdej wypłacie
- Solidarna odpowiedzialność Twoja + spółki po cesji
- Prawo wypowiedzenia z 3-miesięcznym okresem przy rażącym naruszeniu

---

**Trzy realne dziury — w kolejności od najpoważniejszej:**

**Dziura #1: §6 ust. 2 to deklaracja, nie kontrola.** Wycięliśmy wgląd Romka w finanse (na Twoją prośbę, słusznie z perspektywy biznesowej), ale w zamian zostawiliśmy "Pożyczkobiorca zobowiązuje się rzetelnie kalkulować". Po polsku: **Romek MUSI Ci wierzyć na słowo**. Jeśli powiesz że zysk netto w sierpniu = 1 000 PLN (bo wsadziłeś sobie pensję 15k), Romek nie ma technicznego sposobu to zweryfikować bez sądu i biegłego księgowego. To Cię chroni operacyjnie ALE jeśli kiedyś dojdzie do sporu, Romek może podnieść argument "to było działanie w celu obejścia §5/§6" — a to jest przesłanka wypowiedzenia z §9.

*Mitygacja:* Postępuj uczciwie. Nie wsadzaj sobie pensji 15k miesięcznie tylko po to, żeby zysk netto wyszedł zerowy. Trzymaj się 1k/msc do końca 2026, potem rozsądnie skaluj. Jeśli chcesz dodać warstwę zaufania — zaproponuj Romkowi że raz na pół roku sami siadacie i omawiacie roczne sprawozdanie spółki (które i tak jest publiczne w KRS po rejestracji). To go uspokoi bez dawania mu wglądu w bieżące faktury.

**Dziura #2: Cesja na spółkę przed jej rejestracją.** §7 ust. 1 mówi "z chwilą rejestracji spółki zobowiązania przechodzą na spółkę". Problem: **Ty decydujesz kiedy zarejestrować spółkę**. Teoretycznie mógłbyś nigdy jej nie zarejestrować i zostawić to na sobie jako osobie prywatnej (co paradoksalnie dla Romka jest GORSZE, bo wtedy zostaje z Tobą jako jednoosobowym dłużnikiem). Z drugiej strony — ust. 2 mówi że pozostajesz solidarnie odpowiedzialny po cesji. Czyli Romek jest chroniony w obie strony.

*Mitygacja:* W praktyce nie ma. Ta klauzula chroni Was oboje, ale nie idealnie. Możesz dorzucić ust. 4 do §7 z deadlinem rejestracji spółki (np. "do 31 grudnia 2026") jeśli chcesz dać Romkowi twardy harmonogram. Ale to Cię ogranicza — może mu wystarczy ustne zapewnienie.

**Dziura #3: "50% zysku netto miesięcznie" nie ma capu czasowego.** W teorii jeśli przez 5 lat firma będzie generować 1k/msc zysku netto, Romek dostaje 500 PLN/msc i spłata trwa 61 miesięcy. To Cię chroni (małe raty), ale Romek może uznać że "5 lat na odzyskanie 30,5k to grube ryzyko" i zażądać capu typu "cała pożyczka spłacona do 31.12.2027 niezależnie od mechanizmu rat". Wtedy w grudniu 2027 musiałbyś dopłacić różnicę z własnej kieszeni.

*Mitygacja:* Jeśli Romek nie zapyta — nie wprowadzaj. Jeśli zapyta — zaproponuj cap na 36 miesięcy (czyli do 30.06.2029), to nadal komfortowy horyzont.

---

**Werdykt prawdziwy:**

Ten mechanizm jest **dobrze wyważony dla rodzinnej pożyczki opartej na zaufaniu**. Nie jest to umowa fundusz-startup, gdzie każda klauzula musi być milimetrowo oszlifowana — to jest umowa wujek-siostrzeniec, w której zaufanie i misja społeczna grają większą rolę niż twarde zabezpieczenia.

**Dla typowej rodzinnej pożyczki: jest OK.** Romka chroni wystarczająco, Ciebie chroni dobrze, daje obu stronom przewidywalność i automatyczny mechanizm fallback bez konfliktu.

**Czego brakuje, żeby było "bulletproof":**
- Twardych zabezpieczeń (weksel, hipoteka, cesja wierzytelności) — których Romek nie wymaga, więc nie dorzucamy
- Audytu finansowego po stronie Romka — który Ty chcesz wyciąć, więc nie dorzucamy
- Capu czasowego na rato — który ogranicza Ciebie, więc nie dorzucamy

---

**Jedna ostatnia rzecz, której nikt mi nie zapłaci za powiedzenie:**

To jest umowa NA PAPIERZE. Najtwardsze zabezpieczenie jakie masz Ty z Romkiem to **stosunek rodzinny i wspólny interes biznesowy**. Romek ma 10% udziałów — jego ekonomiczny interes jest w tym żeby firma rosła, a nie żeby Cię zaszczuć. Twój ekonomiczny interes jest w tym żeby z nim mieć dobre relacje, bo jest brat mamy i siedzicie razem przy świątecznym stole.

Umowę bierze do ręki tylko wtedy, kiedy ufanie się zawodzi. Więc 80% Twojego zabezpieczenia to **uczciwie prowadzić spółkę i regularnie z Romkiem rozmawiać** — a nie precyzyjne brzmienie §6 ust. 3.

Idziesz z dobrym papierem. Powodzenia.
