-- ============================================================
-- BATCH: e_zac_2026/1 · ZAC-09
-- 28 pytań · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ZAC-09 (28 pytań) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ZAC-09'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Nieprawidłowym stwierdzeniem dotyczącym narastania złogów nazębnych jest to, że:$S$, $S$[{"id": "a", "text": "pierwsze ogniska wapnienia płytki pojawiają się dopiero po 3 dniach"}, {"id": "b", "text": "płytka nazębna może powstać w czasie krótszym niż 24 godziny"}, {"id": "c", "text": "kamień nazębny zawiera 70–90% soli mineralnych, głównie w postaci apatytów"}, {"id": "d", "text": "w miarę starzenia się kamienia nazębnego zwiększa się odsetek apatytów"}, {"id": "e", "text": "składniki organiczne kamienia nazębnego obejmują białka w ilości 36–40%"}]$S$, 'a', $E$Pierwsze, jeszcze niewidoczne ogniska wapnienia w dojrzewającej płytce
nazębnej pojawiają się już po **6 godzinach**, a nie dopiero po 3 dniach.
Trzeci dzień to natomiast moment, w którym wapnienie staje się
**wyraźne**, w pełni widoczne — te dwa progi czasowe (początek procesu i
jego widoczny efekt) dotyczą różnych etapów tego samego zjawiska, a nie
jednego terminu. Pozostałe stwierdzenia opisują skład chemiczny i dynamikę
mineralizacji kamienia nazębnego zgodnie z rzeczywistym przebiegiem procesu:
rosnący z wiekiem udział **apatytów** oraz stały, kilkudziesięcioprocentowy
wkład **białek** w część organiczną złogu.$E$),
    (2, $S$Pacjent w średnim wieku zgłasza się z rozpoznanymi recesjami dziąseł średniego
i znacznego stopnia oraz utratą brodawek dziąsłowych. Zalecanym postępowaniem
higienicznym jest:$S$, $S$[{"id": "a", "text": "metoda Stillmana lub Bassa z użyciem wykałaczki i stymulatora dziąsłowego"}, {"id": "b", "text": "metoda roll z użyciem miękkiej szczoteczki i płukanki chlorheksydynowej 0,1–0,2%"}, {"id": "c", "text": "metoda Stillmana lub roll z zastosowaniem szczoteczki jednopęczkowej albo specjalnej międzyzębowej, stymulatora dziąsłowego i hydroterapii"}, {"id": "d", "text": "metoda roll lub Bassa z zastosowaniem szczoteczki elektrycznej pod nadzorem opiekuna"}, {"id": "e", "text": "metoda roll lub Stillmana z użyciem miękkiej szczoteczki typu sensitive i past z podwyższoną zawartością fluoru, z chlorkiem strontu lub z hydroksyapatytem"}]$S$, 'c', $E$Przy **recesjach średniego i znacznego stopnia** z utratą brodawek wskazana
jest metoda **Stillmana lub roll**. Uzupełnieniem powinna być **szczoteczka
jednopęczkowa** lub specjalna międzyzębowa razem ze stymulatorem dziąsłowym i
hydroterapią, bo przestrzenie po utraconych brodawkach wymagają dostępu
wąskim narzędziem, a nie standardową szczoteczką. Zestaw z wykałaczką i
metodą Bassa pasuje raczej do niewielkich recesji, a płukanka
chlorheksydynowa jest zarezerwowana dla silnego stanu zapalnego dziąseł.
Elektryczna szczoteczka pod nadzorem dotyczy zdrowych dziąseł u
niepełnosprawnych dorosłych, a pasty z podwyższoną zawartością fluoru,
chlorkiem strontu lub hydroksyapatytem służą wrażliwości szyjek zębów, nie
samej utracie brodawek.$E$),
    (3, $S$Wskaż prawidłową ocenę zależności między mechanicznym działaniem strumienia
wody podczas płukania jamy ustnej a dodatkiem środka o działaniu
przeciwbakteryjnym, np. chlorheksydyny:$S$, $S$[{"id": "a", "text": "działanie mechaniczne samego strumienia wody jest bardzo skuteczne i nie wymaga wzmocnienia chemicznego"}, {"id": "b", "text": "działanie mechaniczne strumienia wody jest niezbyt skuteczne, a dodatek środka chemicznego je wzmacnia"}, {"id": "c", "text": "dodatek chlorheksydyny wyraźnie osłabia mechaniczne działanie samego strumienia wody podczas płukania jamy ustnej"}, {"id": "d", "text": "działanie mechaniczne i chemiczne płukania wzajemnie się wykluczają, więc łączenie ich jest niecelowe"}, {"id": "e", "text": "działanie mechaniczne samego strumienia wody jest niezbyt skuteczne, a chlorheksydynę, mimo realnego ryzyka przebarwień zębów i wypełnień przy dłuższym stosowaniu, można stosować bez żadnych ograniczeń czasowych"}]$S$, 'b', $E$Sam strumień wody działa **mechanicznie i niezbyt skutecznie** — jego
działanie **wzmacnia** dopiero dodatek składnika chemicznego, np. roztworu
**chlorheksydyny** o działaniu przeciwbakteryjnym. Odwrócenie kierunku, czyli uznanie samej
wody za bardzo skuteczną albo chlorheksydyny za osłabiającą płukanie, jest
sprzeczne z opisanym mechanizmem wzmocnienia. Fałszywa jest też teza o
wzajemnym wykluczaniu się obu działań, skoro w rzeczywistości współdziałają.
Kusząca jest wersja z chlorheksydyną stosowaną bez ograniczeń czasowych, bo
poprawnie opisuje pierwszą część zależności, ale dokłada fałszywy warunek —
chlorheksydyna ma ograniczony czas stosowania, nie dłuższy niż 2–3 tygodnie,
ze względu na ryzyko przebarwień.$E$),
    (4, $S$Szczoteczka twarda do zębów ma średnicę włosia wynoszącą:$S$, $S$[{"id": "a", "text": "poniżej 0,12 mm — wartość szczoteczek do implantów zębowych"}, {"id": "b", "text": "od 0,15 do 0,18 mm — wartość szczoteczek miękkich"}, {"id": "c", "text": "ok. 0,30 mm — najgrubsze włosie w klasyfikacji twardości"}, {"id": "d", "text": "od 0,20 do 0,25 mm — wartość szczoteczek średnich"}, {"id": "e", "text": "wartość niedookreśloną, zależną wyłącznie od wyboru producenta, bez odniesienia do jednolitej klasyfikacji"}]$S$, 'c', $E$Klasyfikacja twardości szczoteczek opiera się na **średnicy włosia**: twarde
mają ok. **0,30 mm**, średnie 0,20–0,25 mm, miękkie 0,15–0,18 mm, a najbardziej
miękkie, do implantów, poniżej 0,12 mm. Pozostałe błędne opcje podstawiają
pod kategorię „twarda” wartości przypisane innym stopniom twardości albo w
ogóle negują istnienie standaryzacji. To testuje precyzyjne przyporządkowanie
liczby do kategorii, a nie samą pamięć o istnieniu skali.$E$),
    (5, $S$Pacjentka z ostrym, bolesnym zapaleniem dziąseł, uniemożliwiającym
mechaniczne szczotkowanie zębów, zgłasza się po zalecenia higieniczne na
czas zaostrzenia. Najbardziej uzasadnionym postępowaniem jest:$S$, $S$[{"id": "a", "text": "szczotkowanie metodą Bassa z użyciem twardej szczoteczki, mimo bólu, dla dokładnego usunięcia płytki"}, {"id": "b", "text": "całkowita rezygnacja z zabiegów higienicznych do czasu wyleczenia stanu zapalnego"}, {"id": "c", "text": "stosowanie wyłącznie gumy do żucia z ksylitolem jako zamiennika szczotkowania"}, {"id": "d", "text": "płukanie roztworem chlorheksydyny 0,2% jako metoda wyłączna, kontynuowane bez przerwy nawet po kilku tygodniach, aż do całkowitego ustąpienia dolegliwości"}, {"id": "e", "text": "płukanie jamy ustnej jako metoda wyłączna, do czasu ustąpienia ostrych objawów"}]$S$, 'e', $E$Płukanie jamy ustnej wolno zalecać jako **metodę wyłączną** właśnie wtedy, gdy
szczotkowanie jest **niemożliwe**, a klasycznym przykładem jest ostre zapalenie
dziąseł. Szczotkowanie mimo bólu przeczy temu warunkowi, a całkowita
rezygnacja z higieny pomija dostępną metodę zastępczą. Guma do żucia jest
jedynie dodatkiem wspomagającym, nie zamiennikiem szczotkowania. Płukanie
chlorheksydyną trafnie odpowiada na niemożność szczotkowania, ale ma
ograniczony czas stosowania — maksymalnie 2–3 tygodnie — ze względu na
ryzyko przebarwień zębów i wypełnień, więc kontynuowanie go bez przerwy
przez kilka tygodni jest błędem.$E$),
    (6, $S$Oceń poprawność stwierdzeń dotyczących budowy i doboru szczoteczek do zębów:

1) Szczoteczki pęczkowe (tufted) mają więcej rzędów pęczków na długość niż szczoteczki wielopęczkowe.
2) Zalecana długość części pracującej szczoteczki dla dorosłych wynosi 15–17 cm.
3) Szczoteczki twarde są obecnie zalecane jako podstawowy wybór ze względu na najskuteczniejsze usuwanie płytki.
4) Szczoteczka do zębów wymaga regularnej dezynfekcji chemicznej po każdym użyciu.
5) Szczoteczkę należy wymieniać nie rzadziej niż raz w roku, niezależnie od stopnia zużycia.$S$, $S$[{"id": "a", "text": "żadne z wymienionych"}, {"id": "b", "text": "1, 3 i 5"}, {"id": "c", "text": "1 i 5"}, {"id": "d", "text": "tylko 4"}, {"id": "e", "text": "tylko 2"}]$S$, 'a', $E$Wszystkie pięć stwierdzeń jest fałszywych. Więcej rzędów pęczków na długość
mają szczoteczki **wielopęczkowe** (10–12), nie pęczkowe (5–8). Podana długość
15–17 cm dotyczy rękojeści, nie części pracującej (23–30 mm). Obecnie
zaleca się raczej szczoteczki średnie lub miękkie, nie twarde. Szczoteczka
nie wymaga dezynfekcji chemicznej — wystarczy wypłukanie bieżącą wodą, a
wymianę zaleca się co najmniej co 3 miesiące, nie raz w roku.$E$),
    (7, $S$Która ocena zależności między błonką nazębną (acquired pellicle) a płytką
nazębną jest prawidłowa?$S$, $S$[{"id": "a", "text": "błonka nazębna i płytka nazębna to dwie nazwy tego samego zjawiska, różniące się jedynie grubością"}, {"id": "b", "text": "płytka nazębna powstaje zawsze przed błonką nazębną, jako jej prekursor"}, {"id": "c", "text": "błonka nazębna jest wyłącznie produktem bakteryjnym, podobnie jak płytka nazębna"}, {"id": "d", "text": "błonka nazębna tworzy się bez bakterii i inicjuje powstanie już bakteryjnej płytki nazębnej"}, {"id": "e", "text": "błonka nazębna i płytka nazębna są usuwane w identyczny sposób, przez płukanie jamy ustnej"}]$S$, 'd', $E$**Błonka nazębna** powstaje bez udziału bakterii, z glikoprotein śliny, i
dopiero do niej przyczepiają się bakterie, rozpoczynając tworzenie **płytki
nazębnej** — produktu już typowo bakteryjnego. To dwa odrębne, następujące po
sobie etapy, a nie dwie nazwy tego samego zjawiska ani odwrócona kolejność
powstawania. Błonka sama w sobie nie jest produktem bakteryjnym — to płytka
nim jest. W przeciwieństwie do błonki, dojrzałej płytki nazębnej nie można
usunąć przez samo płukanie jamy ustnej, co obala tożsamość metod usuwania
obu struktur.$E$),
    (8, $S$Którą metodą szczotkowania zębów, zalecaną przede wszystkim dzieciom,
wykonuje się drobne ruchy okrężne przy szczoteczce ustawionej pod kątem
90° do powierzchni policzkowych ostatnich zębów?$S$, $S$[{"id": "a", "text": "metodą Bassa, wibracyjną wzdłuż brzegu dziąsła"}, {"id": "b", "text": "metodą roll, opartą na ruchach obrotowo-wymiatających"}, {"id": "c", "text": "metodą Stillmana, jedną z metod wibracyjnych"}, {"id": "d", "text": "metodą Fonesa, stosowaną głównie u dzieci"}, {"id": "e", "text": "metodą szorowania, polecaną do oczyszczania powierzchni żujących wyrzynających się zębów trzonowych"}]$S$, 'd', $E$Opis — szczoteczka pod kątem 90° do powierzchni policzkowych ostatnich
zębów i drobne ruchy okrężne — odpowiada dokładnie **metodzie Fonesa**,
zalecanej głównie dzieciom i mniej skutecznej u dorosłych. Metoda roll
polega na ruchach obrotowo-wymiatających, nie okrężnych pod stałym kątem.
Bassa i Stillmana to metody wibracyjne o innej mechanice. Metoda
szorowania, choć realna i przydatna przy wyrzynających się trzonowcach,
opisuje inny ruch i inne wskazanie niż podane w trzonie.$E$),
    (9, $S$Oceń poprawność stwierdzeń dotyczących mechanizmu rozwoju próchnicy i
kierunków jej zapobiegania:

1) Zapobieganie próchnicy zmierza przede wszystkim w kierunku całkowitego wyeliminowania bakterii z jamy ustnej.
2) Jednym z kierunków zapobiegania jest zwiększenie odporności powierzchni szkliwa na rozpuszczanie w kwasach.
3) Rozwój zmiany próchniczej warunkowany jest trzema zasadniczymi czynnikami.
4) Wrażliwość powierzchni szkliwa na demineralizację wynika ze składu chemicznego tej powierzchni.
5) Zapobieganie próchnicy dzieli się na zbiorowe, grupowe oraz indywidualne, które może być domowe lub profesjonalne.$S$, $S$[{"id": "a", "text": "1, 2 i 4"}, {"id": "b", "text": "2, 4 i 5"}, {"id": "c", "text": "tylko 5"}, {"id": "d", "text": "2, 3, 4 i 5"}, {"id": "e", "text": "2, 3 i 5"}]$S$, 'b', $E$Zapobieganie próchnicy nie może całkowicie wyeliminować bakterii ani
cukrów — to niemożliwe, więc opiera się na wielu częściowych sposobach
naraz. Rozwój próchnicy warunkują **cztery**, a nie trzy czynniki. Prawdziwe
są natomiast: zwiększanie odporności szkliwa na kwasy jako jeden z kierunków
zapobiegania, chemiczne podłoże wrażliwości szkliwa na demineralizację oraz
trójstopniowy podział zapobiegania na zbiorowe, grupowe i indywidualne.$E$),
    (10, $S$Nieprawidłową oceną zależności między zapobieganiem próchnicy zbiorowym a
osobniczym jest stwierdzenie, że:$S$, $S$[{"id": "a", "text": "obie formy zapobiegania próchnicy, zbiorowa i osobnicza, wymagają czynnego, systematycznego udziału zainteresowanej osoby"}, {"id": "b", "text": "zapobieganie zbiorowe polega głównie na stosowaniu związków fluoru w wodzie do picia lub w produktach masowego użytku"}, {"id": "c", "text": "zapobieganie zbiorowe jest metodą profilaktyki biernej, niewymagającą aktywnego udziału mieszkańców po jego wdrożeniu"}, {"id": "d", "text": "zapobieganie osobnicze jest metodą profilaktyki czynnej, wymagającą współdziałania zainteresowanej osoby"}, {"id": "e", "text": "zapobieganie osobnicze obejmuje dbanie o higienę jamy ustnej, dietę, preparaty fluorkowe w postaci tabletek lub aplikacji miejscowej oraz stosowanie laków szczelinowych"}]$S$, 'a', $E$Zapobieganie zbiorowe jest metodą **profilaktyki biernej** — po jego
wdrożeniu nie jest już potrzebny aktywny udział mieszkańców, więc teza, że
**obie** formy wymagają czynnego udziału, jest fałszywa. Zapobieganie
osobnicze rzeczywiście jest metodą **profilaktyki czynnej**, wymagającą
współdziałania zainteresowanej osoby, i obejmuje pełny zestaw działań: od
higieny, przez dietę, po preparaty fluorkowe i laki szczelinowe. Opis
sposobu realizacji zapobiegania zbiorowego przez fluorowanie wody i
produktów masowego użytku jest zgodny ze źródłem.$E$),
    (11, $S$Oceń poprawność stwierdzeń dotyczących fizjologii jamy ustnej i higieny
jamy ustnej:

1) Częste ruchy połykania ułatwiają oczyszczanie jamy ustnej, gdyż resztki pokarmowe i bakterie zostają połknięte razem ze śliną.
2) Nabyta błonka nazębna ma początkowo grubość ok. 1 µm.
3) Drobne gruczoły śluzowe błony śluzowej jamy ustnej pracują bez przerwy, pokrywając ją warstwą śluzu.
4) Nieprawidłowo ustawione zęby w łuku zębowym nie mają wpływu na warunki higieniczne jamy ustnej.
5) Stan higieny jamy ustnej zależy przede wszystkim od resztek pokarmowych, a nie od złogów nazębnych.$S$, $S$[{"id": "a", "text": "1, 3 i 4"}, {"id": "b", "text": "2, 3 i 5"}, {"id": "c", "text": "żadne z wymienionych"}, {"id": "d", "text": "2 i 3"}, {"id": "e", "text": "1, 2 i 3"}]$S$, 'e', $E$Trzy pierwsze stwierdzenia opisują fizjologię jamy ustnej zgodnie ze
źródłem: rolę połykania w oczyszczaniu, grubość błonki nazębnej i
nieprzerwaną pracę gruczołów śluzowych. Nieprawidłowo ustawione zęby w
rzeczywistości **utrudniają** utrzymanie higieny, więc stwierdzenie o braku
wpływu jest fałszywe. Stan higieny zależy nie tylko od resztek pokarmowych,
ale **przede wszystkim od złogów nazębnych** — stwierdzenie odwraca tę
hierarchię.$E$),
    (12, $S$Oceń poprawność stwierdzeń dotyczących szczoteczek elektrycznych i
zużycia szczoteczek do zębów:

1) Najbardziej skuteczne okazały się szczoteczki elektryczne rotacyjne o ruchach wibrujących.
2) Ścieralność szkliwa przy stosowaniu szczoteczki elektrycznej jest ok. 5 razy większa niż przy szczoteczce ręcznej.
3) Szczoteczki elektryczne skuteczniej niż ręczne usuwają płytkę nazębną z przestrzeni międzyzębowych.
4) Szczoteczka do zębów ulega zwykle zużyciu w okresie od 2 tygodni do 4 miesięcy, zależnie od jakości i sposobu szczotkowania.
5) Zużytą szczoteczkę rozpoznaje się wyłącznie po zniekształceniu całych pęczków, nigdy po zmianie ich koloru.$S$, $S$[{"id": "a", "text": "1, 3, 4 i 5"}, {"id": "b", "text": "1, 3 i 4"}, {"id": "c", "text": "tylko 5"}, {"id": "d", "text": "2, 3 i 4"}, {"id": "e", "text": "1, 2 i 4"}]$S$, 'b', $E$Szczoteczki elektryczne rotacyjne o ruchach wibrujących są rzeczywiście
najskuteczniejsze i lepiej niż ręczne usuwają płytkę z przestrzeni
międzyzębowych, a typowy czas zużycia szczoteczki to 2 tygodnie do 4
miesięcy — te trzy stwierdzenia są prawdziwe. Ścieralność szkliwa przy
szczoteczce elektrycznej jest w rzeczywistości **5 razy mniejsza**, nie
większa, więc kierunek w stwierdzeniu 2 jest odwrócony. Zużycie sygnalizuje
też **zmiana barwy włosia**, nie tylko zniekształcenie pęczków, więc
stwierdzenie 5 fałszywie zawęża listę sygnałów.$E$),
    (13, $S$Oceń poprawność stwierdzeń dotyczących częstości i pory szczotkowania
zębów:

1) Ranne czyszczenie zębów ma większe znaczenie dla estetyki, a wieczorne — podstawowe znaczenie profilaktyczne.
2) Płytka nazębna musi mieć co najmniej 2 dni, zanim atak kwasów z zawartych w niej węglowodanów spowoduje spadek pH.
3) W polskich warunkach zaleca się powszechne upowszechnianie zasady szczotkowania zębów raz dziennie, bardzo dokładnego.
4) Postulat szczotkowania zębów po każdym posiłku jest założeniem nowoczesnej profilaktyki chorób zębów i przyzębia.
5) Pasty do zębów skracają czas czyszczenia zębów o 1/3, a nawet o 1/2.$S$, $S$[{"id": "a", "text": "1, 2, 4 i 5"}, {"id": "b", "text": "tylko 4"}, {"id": "c", "text": "1, 2, 3 i 5"}, {"id": "d", "text": "1, 3, 4 i 5"}, {"id": "e", "text": "1 i 2"}]$S$, 'a', $E$Cztery z pięciu stwierdzeń są prawdziwe: podział ról porannego i
wieczornego szczotkowania, dwudniowy margines płytki przed spadkiem pH,
nowoczesny postulat szczotkowania po każdym posiłku i realna oszczędność
czasu dzięki paście. Fałszywe jest wyłącznie stwierdzenie trzecie. Źródło wyraźnie
odradza **upowszechnianie** zasady szczotkowania raz dziennie w polskich
warunkach, dopuszczając ją jedynie w uzasadnionych, pojedynczych
przypadkach — reguła ta dobrze sprawdza się tylko tam, gdzie dokładne
szczotkowanie jest już utrwalonym nawykiem od dzieciństwa.$E$),
    (14, $S$Oceń poprawność stwierdzeń dotyczących metody roll i porannego
szczotkowania zębów:

1) Metoda roll jest najskuteczniejsza spośród metod szczotkowania w przypadku chorób przyzębia.
2) Metodę roll wprowadza się dodatkowo u dzieci już od 5. roku życia.
3) Metoda roll polega na wykonywaniu szczoteczką ruchów obrotowo-wymiatających.
4) Szczotkowanie po śniadaniu pozwala usunąć resztki i tworzącą się płytkę bezpośrednio po jedzeniu, eliminując produkcję kwasów, enzymów i toksyn.
5) Zaleca się szczotkowanie zębów co najmniej 2 razy dziennie, po śniadaniu i przed spaniem.$S$, $S$[{"id": "a", "text": "wszystkie wymienione"}, {"id": "b", "text": "1, 3 i 5"}, {"id": "c", "text": "2, 4 i 5"}, {"id": "d", "text": "3, 4 i 5"}, {"id": "e", "text": "tylko 4"}]$S$, 'd', $E$Metoda roll jest opisywana jako **mało skuteczna** w chorobach przyzębia,
choć najmniej szkodliwa — stwierdzenie 1 odwraca tę ocenę. Wprowadza się ją
dodatkowo u dzieci **10–11-letnich**, nie od 5. roku życia, co obala
stwierdzenie 2. Prawdziwe są natomiast: opis ruchu roll jako
obrotowo-wymiatającego, znaczenie porannego szczotkowania dla usunięcia
świeżej płytki oraz zalecenie szczotkowania co najmniej dwa razy dziennie.
Ten drugi szczyt próchnicy powierzchni stycznych jest właśnie powodem, dla
którego metodę roll wprowadza się dopiero w tym starszym wieku dziecięcym.$E$),
    (15, $S$Prawidłową oceną zależności między płytką nazębną a miękkim, białym
nalotem przylegającym luźno do powierzchni zęba jest stwierdzenie, że:$S$, $S$[{"id": "a", "text": "oba typy złogów przylegają jednakowo mocno i wymagają identycznej metody usuwania"}, {"id": "b", "text": "w przeciwieństwie do płytki nazębnej, biały nalot przylega luźno i można go usunąć całkowicie sprayem wodnym"}, {"id": "c", "text": "biały nalot, podobnie jak płytka nazębna, jest produktem wyłącznie bakteryjnym i nie można go usunąć płukaniem"}, {"id": "d", "text": "płytka nazębna przylega luźno do powierzchni zęba i ustępuje pod wpływem prostego płukania, podobnie jak biały nalot"}, {"id": "e", "text": "biały nalot i płytka nazębna różnią się jedynie barwą, a oba mogą zwapnieć w kamień nazębny po trzech dniach, jeśli nie zostaną usunięte przez płukanie ani szczotkowanie"}]$S$, 'b', $E$Miękki, biały nalot przylega **luźno** i daje się usunąć całkowicie
sprayem wodnym, w przeciwieństwie do dojrzałej **płytki nazębnej**, która
jest produktem bakteryjnym i nie ustępuje pod wpływem płukania. Dlatego
teza o jednakowej sile przylegania i identycznej metodzie usuwania jest
błędna, podobnie jak przypisanie białemu nalotowi pochodzenia bakteryjnego
czy odporności na płukanie. Kusząca jest wersja o wspólnym zwapnieniu w
kamień — to prawda dotycząca dojrzałej płytki, ale nie białego nalotu, a
szczotkowanie skutecznie usuwa płytkę, więc twierdzenie o odporności na oba
zabiegi jest fałszywe.$E$),
    (16, $S$Prawidłową oceną zależności między przytwierdzeniem kamienia
naddziąsłowego a kamienia poddziąsłowego do powierzchni zęba jest
stwierdzenie, że:$S$, $S$[{"id": "a", "text": "kamień poddziąsłowy jest zawsze słabiej przymocowany niż naddziąsłowy, ponieważ powstaje w środowisku wilgotnym"}, {"id": "b", "text": "oba rodzaje kamienia przytwierdzają się do zęba z jednakową siłą, niezależnie od lokalizacji"}, {"id": "c", "text": "kamień naddziąsłowy tworzy się wyłącznie na powierzchni cementu korzeniowego, tak jak kamień poddziąsłowy"}, {"id": "d", "text": "kamień naddziąsłowy jest słabiej przymocowany niż poddziąsłowy, ale oba rodzaje zawierają identyczny, niezmienny w czasie odsetek apatytów, niezależny od wieku złogu"}, {"id": "e", "text": "kamień naddziąsłowy jest słabiej przymocowany niż kamień poddziąsłowy, mocniej zazębiony w cemencie korzeniowym"}]$S$, 'e', $E$Kamień **naddziąsłowy** tworzy się na gładkich powierzchniach koron i jest
wtedy **słabiej przymocowany**, natomiast kamień **poddziąsłowy** jest
**mocniej zazębiony** w mikroskopijnych przestrzeniach powierzchni cementu
korzeniowego — to prawidłowy kierunek zależności. Odwrócenie kierunku,
przypisanie obu rodzajom jednakowej siły przytwierdzenia oraz fałszywe
ograniczenie lokalizacji obu do cementu korzeniowego są sprzeczne z tym
opisem. Kusząca jest wersja z poprawnym kierunkiem siły przytwierdzenia, bo
trafnie opisuje pierwszą część zależności, ale dokłada fałszywy szczegół —
udział apatytów w kamieniu **rośnie wraz z wiekiem złogu**, nie jest stały.$E$),
    (17, $S$Która ocena zależności między długością części pracującej a długością
rękojeści szczoteczki do zębów u dorosłych, w porównaniu z dziećmi, jest
prawidłowa?$S$, $S$[{"id": "a", "text": "obie wartości są mniejsze u dorosłych niż u dzieci, ponieważ dorośli potrzebują precyzyjniejszego narzędzia"}, {"id": "b", "text": "część pracująca jest u dorosłych dłuższa niż u dzieci, natomiast rękojeść ma identyczną długość w obu grupach wiekowych"}, {"id": "c", "text": "rękojeść jest u dorosłych dłuższa niż u dzieci, natomiast część pracująca ma identyczną długość w obu grupach wiekowych"}, {"id": "d", "text": "obie wartości są większe u dorosłych — część pracująca 23–30 mm, rękojeść 15–17 cm"}, {"id": "e", "text": "obie wartości zależą wyłącznie od producenta i nie mają ustalonych zakresów wiekowych"}]$S$, 'd', $E$Obie wymiarowe cechy szczoteczki rosną wraz z wiekiem użytkownika: część
pracująca u dorosłych wynosi **23–30 mm** (u dzieci 18–20 mm), a rękojeść
**15–17 cm** (u dzieci 11–13 cm). Odwrócenie kierunku dla obu cech naraz
jest błędne, podobnie jak twierdzenie, że tylko jedna z nich się zmienia, a
druga jest identyczna w obu grupach. Obie wartości mają ustalone,
przywołane wyżej zakresy — nie zależą wyłącznie od wyboru producenta.$E$),
    (18, $S$Oceń poprawność stwierdzeń dotyczących dodatkowych sposobów oczyszczania
zębów:

1) Płukanie jamy ustnej samą wodą usuwa niemal wszystkie resztki pokarmowe z jamy ustnej.
2) Do produktów żywnościowych skutecznie usuwających miękkie naloty z zębów należą jabłka, marchew, rzodkiewka, seler i pomarańcze.
3) Guma do żucia może dodatkowo zawierać fluor lub inne związki hamujące próchnicę, np. ksylitol lub sorbitol.
4) Pokarmy oczyszczające całkowicie zastępują umiejętne szczotkowanie zębów.
5) Pokarmy oczyszczające nigdy nie zawierają cukrów ani nie obniżają pH środowiska jamy ustnej.$S$, $S$[{"id": "a", "text": "tylko 2"}, {"id": "b", "text": "1, 2 i 3"}, {"id": "c", "text": "2 i 4"}, {"id": "d", "text": "1 i 5"}, {"id": "e", "text": "2 i 3"}]$S$, 'e', $E$Prawdziwe są dwa stwierdzenia: lista owoców i warzyw skutecznie usuwających
miękkie naloty oraz możliwa zawartość fluoru, ksylitolu lub sorbitolu w
gumie do żucia. Samo płukanie wodą usuwa jedynie **blisko połowę** resztek
pokarmowych, nie niemal wszystkie. Pokarmy oczyszczające **nie zastępują**
umiejętnego szczotkowania, a same **zawierają cukry** i część z nich
**obniża pH** środowiska jamy ustnej — dokładne przeciwieństwo stwierdzenia
piątego.$E$),
    (19, $S$Zgodnie z wymaganiami stawianymi szczoteczkom do zębów, część pracująca
szczoteczki dla dorosłych powinna obejmować podczas czyszczenia trzy
przyległe do siebie zęby, co odpowiada długości:$S$, $S$[{"id": "a", "text": "23–30 mm — długość części pracującej zalecana dla dorosłych"}, {"id": "b", "text": "11–13 cm — długość rękojeści zalecana dla dzieci"}, {"id": "c", "text": "18–20 mm — długość części pracującej zalecana dla dzieci"}, {"id": "d", "text": "5–8 rzędów pęczków na długość — parametr budowy szczoteczek pęczkowych, nie długość liniowa"}, {"id": "e", "text": "15–17 cm, czyli długość rękojeści zalecana dla dorosłych, zapewniająca pewny uchwyt i możliwość swobodnego obracania szczoteczki"}]$S$, 'a', $E$Wymagana długość części pracującej dla dorosłych to **23–30 mm**. Pozostałe
opcje podstawiają pod to kryterium wartości dotyczące innej grupy wiekowej
(dzieci), innej cechy szczoteczki (rękojeść zamiast części pracującej) albo
zupełnie innego parametru budowy (liczba rzędów pęczków, nie długość
liniowa). Każda z nich jest realną liczbą ze źródła, tylko przypisaną do
niewłaściwego elementu opisu.$E$),
    (20, $S$Ile czasu, zgodnie z opisaną techniką, wystarcza do doskonałego oczyszczenia
zębów przy użyciu szczoteczki elektrycznej?$S$, $S$[{"id": "a", "text": "3 miesiące — zalecany odstęp między wymianami szczoteczki"}, {"id": "b", "text": "4 miesiące — górna granica typowego okresu zużycia szczoteczki"}, {"id": "c", "text": "2 minuty — czas potrzebny przy użyciu szczoteczki elektrycznej"}, {"id": "d", "text": "6–8 minut — czas oczyszczania zębów szczoteczką ręczną bez pasty do zębów"}, {"id": "e", "text": "kilka sekund, bez potrzeby dokładnego prowadzenia szczoteczki po powierzchni zębów"}]$S$, 'c', $E$Przy użyciu szczoteczki elektrycznej **w ciągu 2 minut** można doskonale
oczyścić zęby — wystarczy lekkie przyciskanie i powolne przesuwanie.
Pozostałe wartości czasowe są realne, ale dotyczą innych
zjawisk: częstości wymiany szczoteczki (co 3 miesiące), granicznego okresu
jej zużycia (do 4 miesięcy) albo czasu szczotkowania ręcznego bez pasty
(6–8 minut). „Kilka sekund” bez dokładnego prowadzenia szczoteczki
przeczy opisanej technice, która wymaga przesuwania jej po wszystkich
powierzchniach.$E$),
    (21, $S$Wskaż nieprawidłowe stwierdzenie dotyczące wymagań stawianych szczoteczkom
do zębów:$S$, $S$[{"id": "a", "text": "odpowiednia długość pęczków i przestrzenie między nimi zapewniają swobodny przepływ wody i czystość szczoteczki"}, {"id": "b", "text": "rękojeść szczoteczki powinna być możliwie najkrótsza, aby zapewnić maksymalną precyzję ruchów"}, {"id": "c", "text": "część pracująca szczoteczki dla dorosłych obejmuje podczas czyszczenia trzy przyległe do siebie zęby"}, {"id": "d", "text": "zakończenia włókna sztucznego powinny być zaokrąglone i polerowane"}, {"id": "e", "text": "rękojeść powinna mieć wystarczającą długość — 15–17 cm dla dorosłych i 11–13 cm dla dzieci — aby utrzymać szczoteczkę i jednocześnie umożliwić jej obracanie"}]$S$, 'b', $E$Wymaganie dotyczy rękojeści **wystarczająco długiej**, nie możliwie
najkrótszej. Odpowiednia długość — 15–17 cm u dorosłych i 11–13 cm u dzieci
— ma zapewniać pewny uchwyt i możliwość obracania szczoteczki, a nie
maksymalną precyzję poprzez skrócenie. Zbyt krótka rękojeść utrudniałaby
manewrowanie, a nie je ułatwiała. Pozostałe stwierdzenia — o
przestrzeniach między pęczkami, długości części pracującej oraz
zaokrąglonych, polerowanych zakończeniach włókna — są zgodne ze źródłem.$E$),
    (22, $S$Zdrowy, młody dorosły pacjent bez cech choroby przyzębia zgłasza się po
instruktaż techniki szczotkowania zębów. Najbardziej uzasadnionym
zaleceniem jest:$S$, $S$[{"id": "a", "text": "wyłącznie metoda Fonesa, zalecana głównie dzieciom"}, {"id": "b", "text": "metoda Stillmana lub Bassa, zarezerwowana dla recesji dziąseł"}, {"id": "c", "text": "łączne zastosowanie metod Fonesa i roll (wymiatania)"}, {"id": "d", "text": "metoda roll wyłącznie u dzieci 10–11-letnich, nieadekwatna dla dorosłych"}, {"id": "e", "text": "metoda szorowania, zalecana głównie do powierzchni żujących wyrzynających się zębów trzonowych u dzieci"}]$S$, 'c', $E$U młodzieży i dorosłych metodę szczotkowania dobiera się przede wszystkim
zależnie od stanu przyzębia, a przy **zdrowym przyzębiu** skuteczne jest
**łączne zastosowanie metod Fonesa i roll**. Sama metoda Fonesa jest
zalecana głównie dzieciom i mniej skuteczna u dorosłych stosowana
samodzielnie. Stillmana i Bassa dotyczą przypadków recesji dziąseł, których
opisany pacjent nie ma. Metoda roll bywa wprowadzana dodatkowo u dzieci
10–11-letnich, ale to nie wyklucza jej łącznego stosowania z Fonesa u
dorosłych. Metoda szorowania ma inne wskazanie — powierzchnie żujące
wyrzynających się zębów trzonowych u dzieci.$E$),
    (23, $S$Wskaż prawidłową ocenę zależności między twardością szczoteczki a ryzykiem
recesji dziąseł przy stosowaniu jej wraz z metodą Bassa lub szorowania:$S$, $S$[{"id": "a", "text": "szczoteczki miękkie sprzyjają recesji dziąseł przy metodzie Bassa, dlatego zaleca się szczoteczki twarde"}, {"id": "b", "text": "twardość szczoteczki nie ma związku z ryzykiem recesji dziąseł niezależnie od stosowanej metody"}, {"id": "c", "text": "szczoteczki twarde mogą być stosowane wyłącznie przy metodzie Bassa lub szorowania, nigdy przy metodzie roll"}, {"id": "d", "text": "szczoteczki twarde mogą sprzyjać recesji dziąseł, dlatego zaleca się raczej średnie lub miękkie"}, {"id": "e", "text": "ryzyko recesji dotyczy wyłącznie szczoteczek elektrycznych, niezależnie od ich twardości"}]$S$, 'd', $E$Szczoteczki **twarde** mogą sprzyjać recesji dziąseł, szczególnie przy
metodzie Bassa lub szorowaniu, dlatego obecnie zaleca się raczej
szczoteczki **średnie lub miękkie**. Odwrócenie kierunku (miękkie jako
ryzykowne) jest błędne, podobnie jak zaprzeczenie samemu związkowi
twardości z ryzykiem. Twarde szczoteczki nie są całkowicie wykluczone —
dopuszcza się je przy umiejętnym czyszczeniu metodą **roll**, a nie
odwrotnie, jak sugeruje teza o wyłączności dla Bassa i szorowania. Ryzyko
recesji nie jest też zjawiskiem ograniczonym do szczoteczek elektrycznych.$E$),
    (24, $S$Oceń poprawność stwierdzeń dotyczących higieny jamy ustnej:

1) Kamień nazębny zawiera przede wszystkim składniki organiczne, a apatyty stanowią jedynie domieszkę.
2) Nabyta błonka nazębna powstaje w ciągu kilku minut na czystych powierzchniach zębów, także sztucznych.
3) Guma do żucia z ksylitolem lub sorbitolem nasila próchnicotwórcze działanie płytki nazębnej.
4) Metodę Fonesa zaleca się przede wszystkim osobom dorosłym, jako skuteczniejszą niż u dzieci.
5) Skuteczność szczotkowania zależy przede wszystkim od stanu i jakości szczoteczki, częstości i sposobu szczotkowania oraz środków dodatkowych.$S$, $S$[{"id": "a", "text": "2 i 4"}, {"id": "b", "text": "1, 3, 4 i 5"}, {"id": "c", "text": "2 i 3"}, {"id": "d", "text": "tylko 2"}, {"id": "e", "text": "2 i 5"}]$S$, 'e', $E$Prawdziwe są dwa stwierdzenia: szybkie, kilkuminutowe powstawanie błonki
nazębnej na czystych powierzchniach oraz zależność skuteczności
szczotkowania od stanu szczoteczki, sposobu jej użycia i środków
dodatkowych. Kamień nazębny zawiera przede wszystkim **sole mineralne**
(70–90%), nie organiczne. Guma z ksylitolem lub sorbitolem **hamuje**,
a nie nasila działanie próchnicotwórcze. Metoda Fonesa jest zalecana
przede wszystkim **dzieciom**, nie dorosłym, u których jest mniej
skuteczna.$E$),
    (25, $S$Zależność między znaczeniem porannego a wieczornego szczotkowania zębów,
wynikająca z rytmu ekspozycji na płytkę nazębną, przedstawia się
następująco:$S$, $S$[{"id": "a", "text": "ranne czyszczenie ma większe znaczenie profilaktyczne, a wieczorne — jedynie estetyczne"}, {"id": "b", "text": "tylko poranne szczotkowanie jest konieczne, wieczorne można pominąć bez konsekwencji profilaktycznych"}, {"id": "c", "text": "ranne czyszczenie ma większe znaczenie dla estetyki, a wieczorne — podstawowe znaczenie profilaktyczne"}, {"id": "d", "text": "tylko wieczorne szczotkowanie jest konieczne, poranne ma znaczenie wyłącznie towarzyskie i nie wpływa na stan uzębienia"}, {"id": "e", "text": "oba momenty szczotkowania mają identyczne znaczenie profilaktyczne i estetyczne, więc ich kolejność jest obojętna"}]$S$, 'c', $E$Ranne czyszczenie zębów ma większe znaczenie **estetyczne**. Wieczorne,
przed snem, ma natomiast **podstawowe znaczenie profilaktyczne** — usuwa
płytkę nagromadzoną w ciągu dnia przed wielogodzinną przerwą nocną bez
oczyszczania. Odwrócenie tych ról jest błędne, podobnie jak całkowite
pominięcie któregokolwiek z momentów. Zrównanie ich znaczenia też jest
nietrafne — źródło wyraźnie różnicuje funkcje obu szczotkowań, nie
traktuje ich zamiennie.$E$),
    (26, $S$Oceń poprawność stwierdzeń dotyczących metod i przyborów higienicznych:

1) Metoda Fonesa polega na wykonywaniu szczoteczką ruchów obrotowo-wymiatających.
2) Guma do żucia nigdy nie zawiera fluoru ani ksylitolu.
3) Kamień poddziąsłowy jest słabiej przymocowany do zęba niż kamień naddziąsłowy.
4) Zapobieganie próchnicy zbiorowe wymaga aktywnego, systematycznego udziału mieszkańców po jego wdrożeniu.
5) Szczoteczki twarde mają średnicę włosia wynoszącą ok. 0,30 mm.$S$, $S$[{"id": "a", "text": "wszystkie wymienione"}, {"id": "b", "text": "tylko 5"}, {"id": "c", "text": "tylko 3"}, {"id": "d", "text": "1, 2 i 5"}, {"id": "e", "text": "tylko 2"}]$S$, 'b', $E$Prawdziwe jest tylko jedno stwierdzenie: średnica włosia szczoteczek
twardych wynosząca ok. 0,30 mm. Metoda Fonesa polega na ruchach
**okrężnych**, nie obrotowo-wymiatających — to opis metody roll. Guma do
żucia **może** zawierać fluor lub ksylitol, więc „nigdy” jest fałszem.
Kamień **poddziąsłowy** jest **mocniej**, nie słabiej, zazębiony niż
naddziąsłowy. Zapobieganie zbiorowe jest metodą **biernego** działania i
nie wymaga aktywnego udziału mieszkańców po wdrożeniu.$E$),
    (27, $S$Pacjent zgłasza się z silnym stanem zapalnym dziąseł — obrzękiem, bólem i
krwawieniem przy szczotkowaniu. Zalecanym postępowaniem higienicznym jest:$S$, $S$[{"id": "a", "text": "metoda Bassa z twardą szczoteczką, w celu dokładnego usunięcia płytki mimo krwawienia"}, {"id": "b", "text": "łączne zastosowanie metod Fonesa i roll, jak przy zdrowym przyzębiu"}, {"id": "c", "text": "metoda roll z miękką szczoteczką i płukanka chlorheksydynowa 0,1 lub 0,2% przez kilka dni"}, {"id": "d", "text": "metoda Stillmana z wykałaczką i stymulatorem dziąsłowym, jak przy niewielkich recesjach"}, {"id": "e", "text": "metoda roll lub Bassa ze szczoteczką elektryczną pod nadzorem, jak u niepełnosprawnych ze zdrowymi dziąsłami"}]$S$, 'c', $E$Przy **silnym stanie zapalnym dziąseł** (obrzęk, ból, krwawienie) tabela
zaleceń wskazuje metodę **roll z miękką szczoteczką**, uzupełnioną
**płukanką chlorheksydynową** 0,1 lub 0,2% przez kilka dni oraz
hydroterapią. Twarda szczoteczka i metoda Bassa mimo bólu są
przeciwwskazane w ostrym stanie zapalnym. Łączenie Fonesa i roll dotyczy
przyzębia **zdrowego**, Stillman z wykałaczką — **niewielkich recesji**, a
szczoteczka elektryczna pod nadzorem — **zdrowych dziąseł** u
niepełnosprawnych, żadne z tych rozpoznań nie pasuje do opisanego
przypadku.$E$),
    (28, $S$Sposoby oczyszczania uzębienia, wymienione w kolejności przedstawionej w
opisie higieny jamy ustnej, to:$S$, $S$[{"id": "a", "text": "płukanie jamy ustnej, spożywanie pokarmów oczyszczających, szczotkowanie zębów, stosowanie dodatkowych przyborów higienicznych"}, {"id": "b", "text": "szczotkowanie zębów, płukanie jamy ustnej, spożywanie pokarmów oczyszczających, stosowanie dodatkowych przyborów higienicznych"}, {"id": "c", "text": "stosowanie dodatkowych przyborów higienicznych, szczotkowanie zębów, spożywanie pokarmów oczyszczających, płukanie jamy ustnej"}, {"id": "d", "text": "spożywanie pokarmów oczyszczających, płukanie jamy ustnej, stosowanie dodatkowych przyborów higienicznych, szczotkowanie zębów"}, {"id": "e", "text": "płukanie jamy ustnej, szczotkowanie zębów, spożywanie pokarmów oczyszczających, stosowanie dodatkowych przyborów higienicznych"}]$S$, 'a', $E$Wymieniona kolejność to: **płukanie jamy ustnej**, spożywanie pokarmów
oczyszczających, **szczotkowanie zębów**, a na końcu stosowanie
dodatkowych przyborów higienicznych. Pozostałe opcje zawierają te same
cztery elementy, tylko w przestawionej kolejności. Jedna odwraca ją niemal
całkowicie, pozostałe zamieniają miejscami sąsiednie pozycje. To testuje
dokładną pamięć sekwencji, nie tylko znajomość samych elementów listy.$E$)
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
  'e_zac_2026/1'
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
