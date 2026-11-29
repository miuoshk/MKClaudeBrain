-- ============================================================
-- BATCH: e_zac_2026/3 · ZAC-09
-- 24 pytania · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ZAC-09 (24 pytania) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ZAC-09'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Oceń poprawność stwierdzeń dotyczących efektów fluorkowania wody pitnej:

1) Fluorkowanie wody hamuje roczny przyrost ubytków próchnicy w granicach 50–60%.
2) U dzieci pijących wodę fluorkowaną od urodzenia zęby są większe i mają grubsze szkliwo.
3) Fluorkowanie wody całkowicie likwiduje próchnicę zębów.
4) Fluor w dawkach stosowanych w profilaktyce próchnicy zwiększa ryzyko zachorowania na choroby serca i nowotwory.
5) Działanie ochronne fluorkowania wody przed próchnicą utrzymuje się niezależnie od tego, czy dowóz fluoru jest stały, czy przerywany.$S$, $S$[{"id": "a", "text": "2 i 3"}, {"id": "b", "text": "1, 2, 4 i 5"}, {"id": "c", "text": "3 i 5"}, {"id": "d", "text": "1 i 2"}, {"id": "e", "text": "żadne z wymienionych"}]$S$, 'd', $E$Fluorkowanie wody pitnej rzeczywiście hamuje roczny przyrost ubytków
próchnicy w granicach **50–60%**, a u dzieci pijących taką wodę od
urodzenia zęby są **większe i mają grubsze szkliwo**. Metoda ta nie
likwiduje jednak próchnicy całkowicie, a fluor w dawkach profilaktycznych
pozostaje **bez wpływu** na choroby serca, nerki, mózg i nowotwory, a nie
zwiększa ich ryzyka. Ochronne działanie fluorkowania utrzymuje się
wyłącznie przy **stałym** dowozie fluoru — po jego przerwaniu szkliwo traci
swoje właściwości ochronne.$E$),
    (2, $S$Który z poniższych opisów poprawnie podaje optymalną dzienną dawkę fluoru
dla dorosłego człowieka?$S$, $S$[{"id": "a", "text": "0,5–1,0 mg — wartość odpowiadająca zalecanej przez WHO zawartości fluoru w wodzie pitnej, a nie dziennej dawce fluoru dla człowieka"}, {"id": "b", "text": "2,5–3,0 mg — wartość zbliżona do górnej granicy optymalnej dawki, lecz ją przekraczająca"}, {"id": "c", "text": "1,0–1,5 mg — wartość nieco zaniżona względem rzeczywistego zakresu optymalnej dawki"}, {"id": "d", "text": "3,0–5,0 mg, ponieważ przy uwzględnieniu dodatkowego spożycia fluoru z past do zębów i pokarmów stałych całkowita dobowa ekspozycja przekracza wartości podawane wyłącznie dla samej wody pitnej"}, {"id": "e", "text": "1,5–2,0 mg, przyjmowane jako wartość optymalna dla dorosłego człowieka w prawidłowo zbilansowanej diecie"}]$S$, 'e', $E$Optymalna dzienna dawka fluoru dla dorosłego człowieka wynosi **1,5–2,0
mg**. Wartość 0,5–1,0 mg dotyczy zalecanej przez WHO zawartości fluoru w
wodzie pitnej, a nie sumarycznej dawki dobowej, więc mylenie tych dwóch
wielkości jest częstym błędem. Wartości 1,0–1,5 mg i 2,5–3,0 mg to jedynie
bliskie liczbowo, ale nieprawidłowe przybliżenia rzeczywistego zakresu, a
łączenie wszystkich dodatkowych źródeł fluoru w jedną, znacznie wyższą
wartość dobową nie odpowiada przyjętej definicji optymalnej dawki.$E$),
    (3, $S$Oceń poprawność stwierdzeń dotyczących ogólnych zaleceń i profesjonalnej
profilaktyki fluorkowej:

1) Najbardziej ekonomiczną metodą profilaktyki fluorkowej jest zawsze profesjonalne fluorkowanie kontaktowe wykonywane przez lekarza stomatologa.
2) Profesjonalne kontaktowe fluorkowanie powinno być stosowane przede wszystkim u dzieci poniżej 6. roku życia, niezależnie od ryzyka próchnicy.
3) Najdroższe są metody profesjonalnej profilaktyki fluorkowej, stosowane przede wszystkim u osób z wysokim ryzykiem próchnicy, u młodzieży i u niepełnosprawnych.
4) W ostatnich latach przeważa pogląd, że korzystniejsze jest zapewnienie odpowiedniej ilości fluoru w okresie po wyrznięciu zębów metodami profilaktyki egzogennej.
5) Nie należy stosować na danym terenie więcej niż jednej metody fluorkowania endogennego (systemowego).$S$, $S$[{"id": "a", "text": "żadne z wymienionych"}, {"id": "b", "text": "1, 4 i 5"}, {"id": "c", "text": "tylko 3"}, {"id": "d", "text": "2, 4 i 5"}, {"id": "e", "text": "3, 4 i 5"}]$S$, 'e', $E$Najdroższe są metody profesjonalnej profilaktyki fluorkowej, stosowane
przede wszystkim u osób z **wysokim ryzykiem próchnicy**, u młodzieży i u
niepełnosprawnych, a najbardziej ekonomiczne są metody realizowane
indywidualnie lub grupowo pod nadzorem, nie zaś zawsze profesjonalne
fluorkowanie kontaktowe. W ostatnich latach przeważa pogląd o korzyściach z
fluoru dostarczanego po wyrznięciu zębów metodami egzogennymi, a na danym
terenie nie należy stosować więcej niż jednej metody fluorkowania
endogennego. Profesjonalne kontaktowe fluorkowanie jest natomiast wskazane
u dzieci z wysokim ryzykiem próchnicy i u młodzieży w określonym przedziale
wiekowym, a nie u wszystkich dzieci poniżej 6. roku życia bez względu na
ryzyko.$E$),
    (4, $S$Oceń poprawność stwierdzeń dotyczących historii i norm fluorkowania wody
pitnej:

1) Fluorkowanie wody wprowadzono po raz pierwszy w 1952 roku w Europie, a dopiero później, w 1970 roku, w Stanach Zjednoczonych.
2) Zgodnie z zaleceniami WHO optymalna zawartość fluoru w wodzie wynosi stałe 2 mg/litr, niezależnie od strefy klimatycznej.
3) W Polsce fluorkowanie wody pitnej rozpoczęto w 1996 roku we Wrocławiu.
4) Przy stężeniu fluoru w wodzie wyższym od 2 mg/litr może dojść do próchnicy mnogiej, a nie do fluorozy zębów.
5) Optymalna dzienna dawka fluoru dla dorosłego człowieka wynosi 5–10 mg.$S$, $S$[{"id": "a", "text": "1 i 4"}, {"id": "b", "text": "żadne z wymienionych"}, {"id": "c", "text": "tylko 1"}, {"id": "d", "text": "tylko 5"}, {"id": "e", "text": "1, 2, 3 i 5"}]$S$, 'b', $E$Fluorkowanie wody wprowadzono najpierw w **1945 roku** w Stanach
Zjednoczonych, a dopiero od **1952 roku** rozpowszechniło się w Europie, a
w Polsce, we Wrocławiu, rozpoczęto je w **1967 roku**. Zalecana przez WHO
zawartość fluoru w wodzie zależy od strefy klimatycznej i wynosi
**0,5–1 mg/litr**, a nie stałe 2 mg/litr, a przy stężeniu powyżej 2 mg/litr
może wystąpić **fluoroza**, a nie próchnica mnoga. Optymalna dzienna dawka
fluoru dla dorosłego wynosi **1,5–2,0 mg**, a nie 5–10 mg, więc żadne z
podanych stwierdzeń nie jest prawdziwe.$E$),
    (5, $S$Który z poniższych opisów poprawnie oddaje zależność między stężeniem
fluoru w wodzie pitnej a ryzykiem wystąpienia fluorozy zębów?$S$, $S$[{"id": "a", "text": "fluoroza zębów występuje wyłącznie przy stężeniu fluoru w wodzie niższym niż zalecane przez WHO 0,5–1 mg/litr"}, {"id": "b", "text": "ryzyko fluorozy zębów jest identyczne niezależnie od stężenia fluoru w wodzie pitnej, o ile mieści się ono w granicach 0,5–3,2 mg/litr"}, {"id": "c", "text": "fluoroza zębów rozwija się wyłącznie u osób dorosłych, u których mineralizacja zębów została już dawno zakończona"}, {"id": "d", "text": "przy stężeniu fluoru w wodzie powyżej 2 mg/litr może powstać szkliwo plamkowe, jeśli przypada to na okres mineralizacji zębów"}, {"id": "e", "text": "przy stężeniu fluoru w wodzie wyższym od 0,5 mg/litr dochodzi do rozwoju fluorozy zębów, niezależnie od wieku pacjenta"}]$S$, 'd', $E$Przy stężeniu fluoru w wodzie **wyższym niż 2 mg/litr**, jeśli zwiększony
dowóz tego pierwiastka przypada na okres **mineralizacji zębów**, może
powstać szkliwo plamkowe, czyli łagodna lub umiarkowana fluoroza. Zalecana
przez WHO zawartość fluoru w wodzie (0,5–1 mg/litr) jest natomiast
stężeniem optymalnym, hamującym próchnicę, a nie progiem wywołującym
fluorozę. Fluoroza jest zjawiskiem swoistym dla okresu mineralizacji zębów,
a więc dotyczy przede wszystkim dzieci, a nie dorosłych, u których zęby są
już w pełni zmineralizowane.$E$),
    (6, $S$Oceń poprawność stwierdzeń dotyczących kontaktowych metod profilaktyki
fluorkowej:

1) Pędzlowanie preparatami fluorkowymi wykonuje wyłącznie sam pacjent w warunkach domowych, bez udziału personelu stomatologicznego.
2) Lakiery fluorkowe utrzymują się na powierzchni szkliwa od kilku godzin do kilku dni.
3) Szczotkowanie zębów metodą Berggrena i Wellandera roztworem fluorku sodu stosuje się u dzieci już od 2. roku życia.
4) Płukanie roztworami fluorków metodą Torella zapewnia redukcję próchnicy do 35%.
5) Podczas szczotkowania i płukania preparatami fluoru dzieci powinny połykać niewielką ilość płynu, by wzmocnić działanie fluoru.$S$, $S$[{"id": "a", "text": "1 i 2"}, {"id": "b", "text": "żadne z wymienionych"}, {"id": "c", "text": "2 i 3"}, {"id": "d", "text": "2 i 4"}, {"id": "e", "text": "2, 3 i 5"}]$S$, 'd', $E$Lakiery fluorkowe utrzymują się na powierzchni szkliwa **od kilku godzin do
kilku dni**, a płukanie roztworami fluorków metodą Torella zapewnia
redukcję próchnicy **do 35%**. Pędzlowanie preparatami fluorkowymi
wykonuje **lekarz stomatolog lub higienistka**, a nie sam pacjent w domu, a
szczotkowanie metodą Berggrena i Wellandera stosuje się dopiero od
**6. roku życia**, nie od drugiego. Dzieci nie powinny przy tym połykać
płynu podczas szczotkowania czy płukania preparatami fluoru, ponieważ
połknięty nadmiar fluoru nie wzmacnia, lecz jedynie zwiększa ryzyko
działań niepożądanych.$E$),
    (7, $S$Prawidłowa chronologia rozwoju fluorkowania wody pitnej to:$S$, $S$[{"id": "a", "text": "1952 (Grand Rapids, USA) → 1945 (Europa) → 1996 (Wrocław, Polska) → 1967 (zamknięcie ostatniej stacji dla Wrocławia)"}, {"id": "b", "text": "1967 (Grand Rapids, USA) → 1996 (Europa) → 1945 (Wrocław, Polska) → 1952 (zamknięcie ostatniej stacji dla Wrocławia)"}, {"id": "c", "text": "1945 (Grand Rapids, USA) → 1952 (Europa) → 1967 (Wrocław, Polska) → 1996 (zamknięcie ostatniej stacji dla Wrocławia)"}, {"id": "d", "text": "1945 (Grand Rapids, USA) → 1967 (Europa) → 1952 (Wrocław, Polska) → 1996 (zamknięcie ostatniej stacji dla Wrocławia)"}, {"id": "e", "text": "1996 (Grand Rapids, USA) → 1967 (Europa) → 1952 (Wrocław, Polska) → 1945 (zamknięcie ostatniej stacji dla Wrocławia)"}]$S$, 'c', $E$Fluorkowanie wody wprowadzono najpierw w **1945 roku** w Grand Rapids w
Stanach Zjednoczonych, a od **1952 roku** rozpowszechniło się w Europie. W
Polsce fluorkowanie wody pitnej rozpoczęto we Wrocławiu w **1967 roku**, a
ostatnią stację fluorkowania dla części tego miasta zamknięto w
**1996 roku**. Każda zamiana kolejności tych czterech dat zaburza
rzeczywisty, chronologiczny przebieg wdrażania tej metody profilaktyki.$E$),
    (8, $S$Wskazaniem do zastosowania najdroższej, profesjonalnej metody profilaktyki
fluorkowej jest przede wszystkim:$S$, $S$[{"id": "a", "text": "niska cena preparatów fluorkowych stosowanych w warunkach domowych"}, {"id": "b", "text": "brak dostępu pacjenta do jakiejkolwiek innej formy profilaktyki fluorkowej"}, {"id": "c", "text": "wysokie ryzyko próchnicy, wiek młodzieńczy lub niepełnosprawność pacjenta"}, {"id": "d", "text": "wyłącznie życzenie pacjenta niepoparte oceną ryzyka próchnicy"}, {"id": "e", "text": "konieczność jednoczesnego stosowania więcej niż jednej metody fluorkowania endogennego"}]$S$, 'c', $E$Najdroższe, profesjonalne metody profilaktyki fluorkowej powinny być
stosowane przede wszystkim u osób z **wysokim ryzykiem próchnicy**, u
**młodzieży** oraz u **niepełnosprawnych**. Niska cena preparatów domowych
i sam brak dostępu do innej formy profilaktyki nie są wskazaniami do
wyboru metody profesjonalnej, podobnie jak samo życzenie pacjenta bez
oceny ryzyka. Jednoczesne stosowanie więcej niż jednej metody fluorkowania
endogennego jest wręcz przeciwwskazane na tym samym terenie.$E$),
    (9, $S$Pacjent powyżej 16. roku życia, z aparatem ortodontycznym stałym, u którego
mimo regularnego szczotkowania standardową pastą fluorkową utrzymują się
początkowe zmiany próchnicowe, powinien otrzymać zalecenie stosowania
pasty do zębów o stężeniu fluoru:$S$, $S$[{"id": "a", "text": "500 ppm, jak u dzieci w wieku 6–24 miesięcy o niskim ryzyku próchnicy"}, {"id": "b", "text": "sięgającym 1,1%, czyli 5000 ppm, przeznaczonym dla osób z grupy podwyższonego ryzyka próchnicy"}, {"id": "c", "text": "1000 ppm, jak u dzieci w wieku 2–6 lat"}, {"id": "d", "text": "1450 ppm, jak u osób powyżej 6. roku życia bez dodatkowych czynników ryzyka"}, {"id": "e", "text": "dowolnym, ponieważ obecność aparatu ortodontycznego nie wpływa na dobór stężenia fluoru w paście"}]$S$, 'b', $E$Osobom, u których mimo regularnego szczotkowania standardową pastą
fluorkową utrzymują się początkowe zmiany próchnicowe, stomatolog może
zalecić pastę o **wysokiej zawartości fluoru, sięgającej 1,1% (5000 ppm)**.
Do tej grupy zalicza się m.in. pacjentów powyżej 16. roku życia oraz osoby
ze stałymi aparatami ortodontycznymi — a więc dokładnie profil opisany w
pytaniu. Standardowe stężenia 500, 1000 i 1450 ppm są właściwe dla niższego
ryzyka i młodszego wieku, a twierdzenie o dowolności stężenia pomija realny
wpływ ryzyka próchnicy i obecności aparatu na dobór pasty.$E$),
    (10, $S$W regionie, w którym niemożliwe jest fluorkowanie wody pitnej, naturalna
zawartość fluoru w wodzie jest niska, a produkcja soli kuchennej jest
scentralizowana, Światowa Organizacja Zdrowia zaleca wprowadzenie w
pierwszej kolejności:$S$, $S$[{"id": "a", "text": "fluorkowanej soli kuchennej, jako metody zapobiegawczej wybieranej w pierwszej kolejności"}, {"id": "b", "text": "fluorkowanego mleka podawanego dzieciom w szkołach"}, {"id": "c", "text": "tabletek fluorkowych Fluodar podawanych indywidualnie mieszkańcom regionu"}, {"id": "d", "text": "profesjonalnego pędzlowania zębów preparatami fluorkowymi u całej populacji regionu"}, {"id": "e", "text": "jednoczesnego wprowadzenia fluorkowania soli kuchennej i fluorkowanego mleka szkolnego, ponieważ połączenie dwóch metod endogennych rzekomo działa synergistycznie"}]$S$, 'a', $E$WHO zaleca wprowadzenie **fluorkowanej soli kuchennej** właśnie w sytuacji
braku możliwości fluorkowania wody, niskiej naturalnej zawartości fluoru w
wodzie i scentralizowanej produkcji soli — a więc dokładnie w warunkach
opisanych w pytaniu. Fluorkowanie mleka jest metodą trudną i kosztowną,
stosowaną głównie w szkołach, a nie zalecaną w pierwszej kolejności dla
całych regionów, a tabletki fluorkowe i profesjonalne pędzlowanie to metody
indywidualne lub profesjonalne, nie systemowe zalecenia populacyjne WHO.
Łączenie dwóch metod fluorkowania endogennego na tym samym terenie jest
wprost niewskazane, niezależnie od pozornej synergii.$E$),
    (11, $S$Wskazaniem do podania mniejszej tabletki Zymafluor (0,55 mg NaF, ok.
0,25 mg F–) zgodnie z zaleceniami European Academy of Paediatric Dentistry
jest wiek dziecka wynoszący:$S$, $S$[{"id": "a", "text": "0–24 miesiące, przy zalecanej dziennej dawce fluoru równej zero"}, {"id": "b", "text": "2–6 lat, zgodnie z podziałem wiekowym stosowanym w suplementacji tabletkowej"}, {"id": "c", "text": "7–18 lat, przy zalecanej dziennej dawce fluoru wynoszącej 0,50 mg"}, {"id": "d", "text": "powyżej 18 lat, poza zakresem tabeli zaleceń EAPD"}, {"id": "e", "text": "dowolny, jeśli stężenie fluoru w wodzie pitnej przekracza 0,3 mg/litr, bo dawkowanie ustala się indywidualnie, niezależnie od wieku"}]$S$, 'b', $E$Zalecenia European Academy of Paediatric Dentistry przypisują dzieciom w
wieku **2–6 lat** dzienną dawkę fluoru **0,25 mg**, czyli dokładnie tę,
którą zapewnia mniejsza tabletka Zymafluor. Dzieciom w wieku 0–24 miesięcy
zalecana dawka wynosi zero, a w wieku 7–18 lat już 0,50 mg — czyli dawkę
zapewnianą przez tabletkę większą, nie mniejszą. Te same zalecenia nie
obejmują wieku powyżej 18 lat, a dawkowanie tabletkowe nie jest ustalane
dowolnie na podstawie samego stężenia fluoru w wodzie — obowiązuje
konkretny podział wiekowy niezależnie od tego stężenia.$E$),
    (12, $S$Oceń poprawność stwierdzeń dotyczących zasad stosowania past fluorkowych:

1) Dzieci do 6. roku życia powinny stosować pasty fluorkowe samodzielnie, bez nadzoru rodziców, w celu wyrobienia nawyku higienicznego.
2) Zgodnie z zaleceniem Komisji Europejskiej maksymalna zawartość fluoru w pastach sprzedawanych bez recepty wynosi 0,15%, czyli 1500 ppm.
3) Osobom z początkowymi zmianami próchnicowymi mimo regularnego stosowania standardowych past fluorkowych stomatolog może zalecić pasty z wysoką zawartością fluoru, sięgającą 1,1% (5000 ppm).
4) Podział profilaktyki fluorkowej na metody endogenne i egzogenne nie jest ścisły, ponieważ fluorkowanie wody lub soli działa również egzogennie na uzębienie przez ślinę.
5) Zbiorowe szczotkowanie lub płukanie jamy ustnej roztworami i żelami fluorkowymi nigdy nie powinno być prowadzone u dzieci poniżej 5 lat.$S$, $S$[{"id": "a", "text": "2, 3, 4 i 5"}, {"id": "b", "text": "3 i 4"}, {"id": "c", "text": "1, 3, 4 i 5"}, {"id": "d", "text": "tylko 1"}, {"id": "e", "text": "1, 2, 3 i 4"}]$S$, 'a', $E$Maksymalna zawartość fluoru w pastach sprzedawanych bez recepty wynosi
zgodnie z zaleceniem Komisji Europejskiej **0,15% (1500 ppm)**, a osobom z
utrzymującymi się zmianami próchnicowymi stomatolog może zalecić pastę o
stężeniu sięgającym **1,1% (5000 ppm)**. Podział na metody endogenne i
egzogenne nie jest ścisły, a zbiorowe szczotkowanie lub płukanie
preparatami fluorkowymi nigdy nie powinno być prowadzone u dzieci poniżej
**5 lat**. Dzieci do 6. roku życia nie powinny natomiast stosować past
fluorkowych samodzielnie — wymagają nadzoru rodziców, właśnie ze względu na
ryzyko połknięcia pasty i rozwoju fluorozy.$E$),
    (13, $S$Nieprawidłową oceną zależności między sposobem przyjmowania fluoru z
tabletek a rodzajem jego działania na zęby jest stwierdzenie, że:$S$, $S$[{"id": "a", "text": "połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje działanie wewnętrzne na szkliwo zębów jeszcze niewyrzniętych"}, {"id": "b", "text": "połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje działanie zewnętrzne (posterupcyjne) na zęby wyrznięte"}, {"id": "c", "text": "opłukiwanie śliną szkliwa zębów już wyrzniętych zapewnia działanie zewnętrzne jonów fluoru, zwane posterupcyjnym"}, {"id": "d", "text": "działanie przederupcyjne fluoru dotyczy zębów jeszcze niewyrzniętych, w przeciwieństwie do działania posterupcyjnego"}, {"id": "e", "text": "fluorkowanie kontaktowe (miejscowe) obejmuje działanie posterupcyjne jonów fluoru na powierzchnię już wyrzniętych zębów"}]$S$, 'b', $E$Połykanie śliny zawierającej rozpuszczone jony fluoru warunkuje działanie
**wewnętrzne, przederupcyjne** — na szkliwo zębów jeszcze niewyrzniętych, a
nie działanie zewnętrzne na zęby już wyrznięte. Opłukiwanie śliną szkliwa
zębów wyrzniętych zapewnia z kolei działanie **zewnętrzne, posterupcyjne**,
będące istotą fluorkowania kontaktowego (miejscowego). Odwrócenie tej
zależności — przypisanie połykaniu śliny działania posterupcyjnego zamiast
przederupcyjnego — jest sprzeczne z opisanym mechanizmem.$E$),
    (14, $S$Nieprawidłową oceną zależności między częstotliwością a rodzajem
stosowanej metody kontaktowej profilaktyki fluorkowej jest stwierdzenie,
że:$S$, $S$[{"id": "a", "text": "roztwory i żele fluorkowe pędzluje się zwykle 5–10 razy w roku co 2 tygodnie, a roztwory fluorku cyny(II) rzadziej — 1 lub 2 razy w roku"}, {"id": "b", "text": "lakiery fluorkowe pędzluje się przynajmniej 2 razy w roku, a mimo to utrzymują się na powierzchni szkliwa od kilku godzin do kilku dni"}, {"id": "c", "text": "szczotkowanie metodą Berggrena i Wellandera przeprowadza się 5–10 razy w roku w odstępach 2-tygodniowych"}, {"id": "d", "text": "lakiery fluorkowe wymagają aplikacji częściej niż roztwory i żele, ponieważ ich działanie na powierzchni szkliwa utrzymuje się krócej"}, {"id": "e", "text": "częstotliwość płukania roztworem fluorku sodu metodą Torella wynosi co tydzień lub co 2 tygodnie w ciągu całego roku szkolnego, co przy 15–30 płukaniach rocznie czyni tę metodę jedną z bardziej ekonomicznych spośród opisanych metod kontaktowych, mimo relatywnie niższej redukcji próchnicy sięgającej do 35%"}]$S$, 'd', $E$Lakiery fluorkowe aplikuje się rzadziej niż roztwory i żele — **przynajmniej
2 razy w roku**, podczas gdy roztwory i żele pędzluje się **5–10 razy w
roku co 2 tygodnie** (roztwory fluorku cyny(II) jeszcze rzadziej, 1–2 razy
w roku). Dzieje się tak mimo że lakiery utrzymują się na powierzchni
szkliwa **dłużej**, bo od kilku godzin do kilku dni, co pozwala na rzadszą
aplikację, a nie odwrotnie. Odwrócenie tej zależności — twierdzenie, że
lakiery wymagają częstszej aplikacji z powodu krótszego działania — jest
sprzeczne z rzeczywistą relacją między czasem utrzymywania się preparatu a
częstotliwością jego stosowania.$E$),
    (15, $S$Oceń poprawność stwierdzeń dotyczących ogólnych zasad i kombinowania metod
profilaktyki fluorkowej:

1) Nie należy stosować na danym terenie więcej niż jednej metody fluorkowania endogennego (systemowego).
2) W kombinacji metod profilaktyki fluorkowej najbardziej ekonomiczne jest zastosowanie sposobów realizowanych przez zainteresowanych indywidualnie lub grupowo pod profesjonalnym nadzorem.
3) Najdroższe są metody profesjonalnej profilaktyki, stosowane przede wszystkim u osób z wysokim ryzykiem próchnicy, u młodzieży i u niepełnosprawnych.
4) W ostatnich latach przeważa pogląd, że korzystniejsze jest zapewnienie odpowiedniej ilości fluoru w okresie po wyrznięciu zębów metodami profilaktyki egzogennej (miejscowej).
5) Profilaktyka fluorkowa próchnicy rzadko jest oparta na jednej metodzie i przeważnie stanowi kombinację dwóch lub więcej metod.$S$, $S$[{"id": "a", "text": "2, 3, 4 i 5"}, {"id": "b", "text": "tylko 5"}, {"id": "c", "text": "1, 3, 4 i 5"}, {"id": "d", "text": "wszystkie wymienione"}, {"id": "e", "text": "1, 2, 3 i 4"}]$S$, 'd', $E$Wszystkie pięć stwierdzeń jest prawdziwych. Nie należy stosować więcej niż
jednej metody fluorkowania **endogennego** na danym terenie, a najbardziej
ekonomiczne w kombinacji metod jest zastosowanie sposobów indywidualnych
lub grupowych pod nadzorem. Metody **profesjonalne** są przy tym
najdroższe i zarezerwowane dla wysokiego ryzyka, młodzieży i
niepełnosprawnych. Aktualnie przeważa pogląd o korzyściach z fluoru
dostarczanego po wyrznięciu zębów metodami **egzogennymi**, a sama
profilaktyka fluorkowa rzadko opiera się na jednej metodzie — zwykle jest
**kombinacją** dwóch lub więcej sposobów.$E$),
    (16, $S$Różnica ekonomiczna i zasięg działania między fluorkowaniem wody pitnej a
profesjonalnym pędzlowaniem zębów preparatami fluorkowymi polega na tym,
że:$S$, $S$[{"id": "a", "text": "fluorkowanie wody obejmuje populację przy niskim koszcie, podczas gdy pędzlowanie jest metodą indywidualną o wyższym koszcie"}, {"id": "b", "text": "obie metody obejmują całą populację regionu przy zbliżonym koszcie jednostkowym na jednego mieszkańca"}, {"id": "c", "text": "fluorkowanie wody jest metodą indywidualną i drogą, a pędzlowanie zębów — metodą populacyjną i tanią"}, {"id": "d", "text": "obie metody są wykonywane wyłącznie przez lekarza stomatologa lub higienistkę w warunkach gabinetowych"}, {"id": "e", "text": "fluorkowanie wody wymaga osobnej zgody każdego mieszkańca regionu, podczas gdy pędzlowanie zębów jest metodą zbiorową i bezobsługową"}]$S$, 'a', $E$Fluorkowanie wody pitnej jest metodą **systemową**, obejmującą całą
populację regionu przy relatywnie niskim koszcie jednostkowym, podczas gdy
profesjonalne pędzlowanie zębów jest metodą **indywidualną**, wykonywaną
przez lekarza stomatologa lub higienistkę, a więc kosztowniejszą w
przeliczeniu na jednego pacjenta. To odwrotność przypisania metody drogiej
wodzie, a taniej i populacyjnej pędzlowaniu, jak i twierdzenia o zbliżonym
koszcie jednostkowym obu metod. Pędzlowanie nie jest też metodą
bezobsługową — zawsze wymaga udziału przeszkolonego personelu, w
przeciwieństwie do fluorkowania wody, które nie wymaga indywidualnej zgody
na każdy zabieg.$E$),
    (17, $S$W szkole podstawowej zlokalizowanej w rejonie o niskim stężeniu fluorków w
wodzie pitnej, gdzie fluorkowe pasty nie są powszechnie stosowane przez
uczniów, higienistka planuje wdrożenie nadzorowanego, grupowego
szczotkowania zębów preparatem fluorkowym. Zgodnie z aktualną praktyką
stosowaną obecnie w polskich szkołach podstawowych, zabieg ten powinien
być powtarzany:$S$, $S$[{"id": "a", "text": "5–10 razy w roku w odstępach 2-tygodniowych, jak w klasycznej metodzie Berggrena i Wellandera"}, {"id": "b", "text": "codziennie podczas każdej przerwy międzylekcyjnej, niezależnie od nadzoru higienistki"}, {"id": "c", "text": "jednorazowo na początku roku szkolnego, z ewentualnym powtórzeniem po wystąpieniu ognisk próchnicy"}, {"id": "d", "text": "2 razy w roku, analogicznie do częstotliwości aplikacji lakierów fluorkowych"}, {"id": "e", "text": "6 razy w roku w odstępach 5-tygodniowych, jak obecnie w szkołach podstawowych"}]$S$, 'e', $E$Obecnie w polskich szkołach podstawowych realizuje się nadzorowane przez
higienistkę grupowe szczotkowanie zębów preparatem fluorkowym **6 razy w
roku w odstępach 5-tygodniowych**. Wcześniej, w latach 70. i 80. ubiegłego
wieku, tę samą metodę stosowano częściej — 5–10 razy w roku — ale ten
schemat nie jest już aktualną praktyką. Ani codzienne szczotkowanie podczas
przerw, ani jednorazowy zabieg na początku roku, ani częstotliwość
właściwa lakierom fluorkowym nie odpowiadają rzeczywiście stosowanemu
obecnie schematowi grupowego szczotkowania w szkołach.$E$),
    (18, $S$Oceń poprawność stwierdzeń dotyczących wskazań ogólnych do profilaktyki
fluorkowej:

1) Pasty fluorkowe mogą być stosowane przez wszystkich bez ograniczeń ilościowych, nawet w nadmiernych dawkach, bez ryzyka działań niepożądanych.
2) Szkolny program szczotkowania i płukania preparatami fluoru zaleca się głównie u dorosłych powyżej 40. roku życia.
3) Profesjonalne kontaktowe fluorkowanie jest przeciwwskazane u dzieci z wysokim ryzykiem próchnicy.
4) Profesjonalne kontaktowe fluorkowanie u dorosłych stosuje się wyłącznie profilaktycznie, niezależnie od wydzielania śliny.
5) Profesjonalne kontaktowe fluorkowanie powinno być stosowane m.in. u młodzieży w wieku 12–18 lat.$S$, $S$[{"id": "a", "text": "tylko 3"}, {"id": "b", "text": "1, 2, 3 i 5"}, {"id": "c", "text": "tylko 5"}, {"id": "d", "text": "tylko 4"}, {"id": "e", "text": "2 i 5"}]$S$, 'c', $E$Profesjonalne kontaktowe fluorkowanie powinno być stosowane m.in. u
**młodzieży w wieku 12–18 lat**, a także u dzieci z wysokim ryzykiem
próchnicy i u dorosłych ze znacznym zmniejszeniem wydzielania śliny. Pasty
fluorkowe mogą być stosowane przez wszystkich kilka razy dziennie, ale z
wyraźnym zastrzeżeniem unikania nadmiaru, a szkolny program szczotkowania
i płukania fluorem dotyczy przede wszystkim dzieci i młodzieży, nie
dorosłych. Profesjonalne fluorkowanie nie jest przeciwwskazane przy
wysokim ryzyku próchnicy — wręcz przeciwnie, jest tam szczególnie wskazane
— a u dorosłych stosuje się je właśnie ze względu na zmniejszone
wydzielanie śliny, a nie niezależnie od tego czynnika.$E$),
    (19, $S$Fluorkowanie mleka jako metoda profilaktyki fluorkowej endogennej znajduje
zastosowanie przede wszystkim:$S$, $S$[{"id": "a", "text": "u dzieci w szkołach, w ramach zorganizowanych działań profilaktycznych"}, {"id": "b", "text": "jako podstawowa metoda profilaktyki fluorkowej stosowana powszechnie w całej populacji dorosłych"}, {"id": "c", "text": "u pacjentów ze stałymi aparatami ortodontycznymi, jako uzupełnienie pędzlowania preparatami fluorkowymi"}, {"id": "d", "text": "w gabinecie stomatologicznym, jako profesjonalny zabieg wykonywany przez higienistkę"}, {"id": "e", "text": "w regionach o wysokim naturalnym stężeniu fluoru w wodzie pitnej, jako metoda ograniczająca nadmierną podaż fluoru"}]$S$, 'a', $E$Fluorkowanie mleka jest metodą trudną i kosztowną, dlatego nie znajduje
szerokiego zastosowania — takie mleko podaje się głównie **dzieciom w
szkołach**, w ramach zorganizowanych działań profilaktycznych. Nie jest to
więc podstawowa metoda dla całej populacji dorosłych, ani zabieg
gabinetowy wykonywany przez higienistkę, ani metoda przeznaczona dla
pacjentów z aparatami ortodontycznymi. Stosuje się ją tam, gdzie brakuje
fluoru, a nie w regionach o jego wysokim naturalnym stężeniu, gdzie
nadmiar fluoru byłby wręcz niepożądany.$E$),
    (20, $S$Czteroletnie dziecko, które ze względu na indywidualne trudności rozwojowe
nie potrafi jeszcze ssać tabletki fluorkowej, mieszka w rejonie ze
śladowym stężeniem fluorków w wodzie pitnej i wymaga systemowej
suplementacji fluoru. W jakiej postaci powinno otrzymać profilaktykę
fluorkową endogenną?$S$, $S$[{"id": "a", "text": "kropli fluorkowych Zyma-fluor, dostosowanych do dzieci niepotrafiących ssać tabletki"}, {"id": "b", "text": "tabletki Fluodar o zawartości 1 mg NaF, podawanej do rozgryzienia"}, {"id": "c", "text": "tabletki Zymafluor o zawartości 2,20 mg NaF, przyjmowanej doustnie pod język"}, {"id": "d", "text": "fluorkowanego mleka szkolnego podawanego w ilości 200 ml dziennie"}, {"id": "e", "text": "połowy mniejszej tabletki Zymafluor rozkruszonej i wymieszanej z mlekiem, co ma ułatwić połknięcie u dzieci niepotrafiących ssać tabletki"}]$S$, 'a', $E$U dzieci, które nie potrafią jeszcze ssać tabletki — niezależnie od tego,
czy wynika to z młodego wieku, czy z indywidualnego tempa rozwoju —
najwygodniejsze są **krople fluorkowe Zyma-fluor**, a nie tabletki do
rozgryzienia czy ssania podjęzykowego, przeznaczone dla dzieci już do tego
zdolnych. Fluorkowane mleko szkolne nie jest metodą stosowaną
indywidualnie w gabinecie, lecz zorganizowaną akcją szkolną. Rozkruszenie
tabletki i wymieszanie jej z mlekiem jest wręcz przeciwwskazane, ponieważ
fluor łączy się łatwo z wapniem zawartym w mleku, tworząc nieaktywny
fluorek wapnia, co obniża, a nie zachowuje biodostępność fluoru.$E$),
    (21, $S$Przyczyną zalecenia, by nie podawać tabletek fluorkowych rozpuszczonych w
mleku ani równocześnie z mlekiem, jest to, że:$S$, $S$[{"id": "a", "text": "fluor łatwo łączy się z laktozą zawartą w mleku, tworząc związek nierozpuszczalny w ślinie"}, {"id": "b", "text": "mleko zawiera enzymy trawienne, które rozkładają jony fluoru zanim dotrą one do szkliwa zębów"}, {"id": "c", "text": "fluor łatwo łączy się z wapniem zawartym w mleku, tworząc nieczynny fluorek wapnia (CaF2)"}, {"id": "d", "text": "temperatura mleka podawanego dzieciom obniża rozpuszczalność tabletek fluorkowych o ponad połowę"}, {"id": "e", "text": "mleko zmienia odczyn (pH) śliny na silnie zasadowy, co całkowicie blokuje wchłanianie fluoru przez szkliwo"}]$S$, 'c', $E$Tabletek fluorkowych nie należy podawać z mlekiem, ponieważ fluor **łatwo
łączy się z wapniem** zawartym w mleku, tworząc nieaktywny w tym przypadku
**fluorek wapnia (CaF2)**, który nie dostarcza już jonów fluoru do szkliwa
w takim samym stopniu. Mechanizm ten dotyczy wapnia, a nie laktozy,
enzymów trawiennych, temperatury mleka czy zmiany odczynu śliny na
zasadowy — żaden z tych czynników nie jest opisywanym powodem interakcji.
Pomylenie wapnia z innym, blisko powiązanym składnikiem mleka, jakim jest
laktoza, jest częstym błędem przy zapamiętywaniu tego mechanizmu.$E$),
    (22, $S$Związki fluoru dodawane do past fluorkowych stosowanych w warunkach
domowych to przede wszystkim:$S$, $S$[{"id": "a", "text": "2% fluorek sodu, 4–10% fluorek cyny(II) oraz 2% zakwaszony fluorofosforan sodu"}, {"id": "b", "text": "Fluor Protector, Duraphat i Bifluorid, stosowane w postaci lakierów fluorkowych"}, {"id": "c", "text": "Fluoro-żel i Elmex Gelee, stosowane w postaci żeli o wysokim stężeniu fluoru"}, {"id": "d", "text": "związki organiczne fluoru, takie jak preparaty Fluormex i Elmex Fluid, ponieważ związki nieorganiczne są zarezerwowane do zabiegów wykonywanych profesjonalnie w gabinecie stomatologicznym"}, {"id": "e", "text": "fluorek sodu, monofluorofosforan sodu, aminofluorki i fluorek cyny(II) — związki typowe dla past domowych"}]$S$, 'e', $E$Do past fluorkowych stosowanych w domu dodaje się przede wszystkim
**fluorek sodu, monofluorofosforan sodu, aminofluorki i fluorek
cyny(II)**. Silniejsze preparaty, takie jak 2% fluorek sodu, 4–10%
fluorek cyny(II) czy zakwaszony fluorofosforan sodu, a także lakiery
(Fluor Protector, Duraphat, Bifluorid) i żele (Fluoro-żel, Elmex Gelee)
należą natomiast do preparatów stosowanych profesjonalnie, w gabinecie.
Podział na związki organiczne i nieorganiczne nie pokrywa się przy tym z
podziałem na stosowanie domowe i profesjonalne — oba typy związków
występują w obu kontekstach.$E$),
    (23, $S$Wysokie, ponad stukrotnie przewyższające wartość optymalną dla wody
pitnej, stężenie jonów fluoru uzyskiwane podczas ssania tabletki
fluorkowej wynika z tego, że:$S$, $S$[{"id": "a", "text": "rozpuszczenie tabletki zawierającej 0,75 mg fluoru w zaledwie ok. 0,7 ml zgromadzonej śliny daje bardzo wysokie miejscowe stężenie jonów fluoru"}, {"id": "b", "text": "rozpuszczenie tabletki zawierającej 7,5 mg fluoru w ok. 7 ml zgromadzonej śliny daje stężenie zbliżone do optymalnego w wodzie pitnej"}, {"id": "c", "text": "rozpuszczenie tabletki 0,75 mg fluoru w 7 ml śliny daje stężenie ponad 100 mg/litr — 100 razy wyższe niż optymalne"}, {"id": "d", "text": "ssanie tabletki fluorkowej zmniejsza wydzielanie śliny, dzięki czemu jony fluoru pozostają skoncentrowane w niewielkiej jej objętości"}, {"id": "e", "text": "tabletka fluorkowa uwalnia fluor bezpośrednio do krwiobiegu z pominięciem śliny, co pozwala ominąć rozcieńczenie tego pierwiastka"}]$S$, 'c', $E$Rozpuszczenie tabletki zawierającej **0,75 mg** fluoru w ok. **7 ml**
śliny, która gromadzi się w ustach podczas ssania — bo ssanie tabletek
**wzmaga** wydzielanie śliny, a nie je zmniejsza — daje stężenie jonów
fluoru **ponad 100 mg/litr**, czyli ok. 100 razy wyższe niż optymalne
stężenie w wodzie pitnej. Podmiana ilości fluoru w tabletce (0,75 mg na
7,5 mg) albo objętości zgromadzonej śliny (7 ml na 0,7 ml) prowadzi do
błędnych wartości stężenia, mimo że sam mechanizm — rozpuszczenie
niewielkiej ilości fluoru w małej objętości płynu — pozostaje trafnie
skojarzony. Fluor nie omija przy tym śliny ani nie trafia bezpośrednio do
krwiobiegu — to właśnie wysokie stężenie w ślinie jest źródłem
krótkotrwałego, ale skutecznego miejscowego działania.$E$),
    (24, $S$Oceń poprawność stwierdzeń dotyczących tabletek fluorkowych Fluodar:

1) W Polsce produkowane były dwa rodzaje tabletek Fluodar — o zawartości 0,5 mg NaF (ok. 0,25 mg F–) oraz o zawartości 1 mg NaF (ok. 0,5 mg F–).
2) Tabletek fluorkowych nie wolno stosować, jeśli stężenie F w wodzie jest niższe niż 0,3 mg/litr.
3) Tabletki fluorkowe stosuje się przez 200–250 dni w roku, z przerwą w okresie letnim.
4) Nie należy rozpuszczać tabletek fluorkowych w mleku ani podawać go równocześnie z tabletką, gdyż fluor łączy się łatwo z wapniem zawartym w mleku.
5) Jeśli tabletki fluorkowe są stosowane właściwie i systematycznie, redukują próchnicę o 40–50%.$S$, $S$[{"id": "a", "text": "1, 2, 3 i 5"}, {"id": "b", "text": "1, 3, 4 i 5"}, {"id": "c", "text": "1, 4 i 5"}, {"id": "d", "text": "1, 2, 3 i 4"}, {"id": "e", "text": "żadne z wymienionych"}]$S$, 'b', $E$W Polsce produkowane były dwa rodzaje tabletek **Fluodar** o różnej
zawartości NaF, stosowane przez **200–250 dni w roku** z przerwą letnią.
Tabletek nie należy rozpuszczać w mleku ani podawać z nim jednocześnie, ze
względu na tworzenie nieaktywnego fluorku wapnia, a przy właściwym i
systematycznym stosowaniu redukują próchnicę o **40–50%**. Nie wolno ich
natomiast stosować, gdy stężenie fluoru w wodzie jest **wyższe niż
0,7 mg**, a nie niższe niż 0,3 mg/litr — ten warunek dotyczy zbyt
wysokiego, a nie zbyt niskiego stężenia fluoru w wodzie.$E$)
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   question_type, batch_label)
SELECT
  'zac-09-' || LPAD((baza.n + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, 3, '0'),
  'ZAC-09',
  nowe.stem,
  nowe.opts::jsonb,
  nowe.klucz,
  nowe.expl,
  'single_choice',
  'e_zac_2026/3'
FROM nowe CROSS JOIN baza
ON CONFLICT (id) DO UPDATE SET
  text              = EXCLUDED.text,
  options           = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation       = EXCLUDED.explanation;

-- ── synchronizacja licznika (obowiązkowa) ───────────────────────────
UPDATE public.topics t
   SET question_count = COALESCE(sub.cnt, 0)
  FROM (
    SELECT topic_id, COUNT(*)::int AS cnt
      FROM public.questions
     WHERE topic_id IN ('ZAC-09')
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;
