# Protetyka LDEW → UFO 3.0 — raport

Data: 2026-10-09 · zakres: `ldew-protetyka`, PRO-01…PRO-28, 1 039 pytań · źródło dowodów: Majewski, *Współczesna protetyka stomatologiczna*, wyd. 2 (2024)

## Wynik

| | |
|---|---|
| Pytań w bazie | 1 039 |
| **Pełne bloki v3, gotowe do wsadu** | **1 033** (695 SBA, 338 zestawów stwierdzeń) |
| Wstrzymane bez bloków (klucz się nie broni) | 6 |
| Audyt `ufo3_audit.py --strict` | 0 FAIL, 0 WARN |
| Cytaty `dowód:` z Majewskiego | 5 292, **0 niepotwierdzonych**; strona zgodna w 99,8% (reszta na przełomie stron) |
| Treść pytań / opcji / kluczy | **nietknięta** (porównane z eksportem z bazy) |
| Pułapka | w 529 pytaniach (pominięta tam, gdzie powtarzałaby Zasadę — każde pominięcie uzasadnione w PROJEKT) |
| Maks. stwierdzeń w zestawie | 5 (limit 8/12 bez znaczenia) |

## Jak powstało

1. Eksport 1 039 pytań z Supabase (tylko odczyt), 36 partii wg tematów.
2. Pilot (PRO-01/02, 30 pytań) → kalibracja karty agenta (8 poprawek).
3. **Przejście 1** — 12 agentów: stare wyjaśnienie + książka → UFO 3.0. Każde pytanie ma ≥ 1 zweryfikowany cytat.
4. **Ślepa recenzja** 114 pytań (10% losowo z każdej partii + wszystkie spory), 6 recenzentów: najpierw rozwiązują bez klucza (105/114 zgodnie z kluczem; w rozbieżnościach książka zwykle przyznawała rację kluczowi), potem oceniają bloki. Wynik: jakość dobra, ale ~20% pytań mówiło mocniej niż źródło („może” → „zawsze”, badania/opinie autora jako reguła).
5. **Przejście 2 (utwardzanie)** — 12 nowych korektorów przeczytało wszystkie pytania z checklistą recenzji; poprawiono 608 z 1 033 pytań, wdrożono uwagi recenzentów (przyjęte/odrzucone z powodem w PROJEKT).
6. Bramka końcowa koordynatora: przebudowa wszystkiego od zera z plików body, audyt --strict, verify_source na całości, kontrola stron, integralność treści względem bazy, skan meta-odwołań.

PIVOT: zgodność z najsilniejszym dystraktorem wskazanym przez recenzentów 64%. Danych o klikalności brak (w protetyce LDEW łącznie 20 błędnych odpowiedzi) — PIVOT skoryguje pętla danych z README fabryki, gdy przedmiot zacznie być używany.

## Do Twojej decyzji

### A. 6 pytań wstrzymanych (bez bloków — klucz nie broni się uczciwie)

- **pro-26-056** — książka: tytan „4× lżejszy od Cr-Co, 2× od złota” — proporcje są zamienione (gęstość Ti ≈ 4,5 g/cm³, Cr-Co ≈ 8,5, złoto ≈ 19, czyli Ti jest ~2× lżejszy od Cr-Co i ~4× od złota). Klucz opiera się na tym błędzie. Ta sama proporcja wraca w opcji d pro-26-050.
- **pro-26-060** — opis szeregu napięciowego w książce wewnętrznie sprzeczny; bronią się d i e.
- **pro-26-016** — książka: przy polerowaniu ścierniwo „odwrotnie” (miększe od obrabianego) — sprzeczne z materiałoznawstwem; wtedy żadna opcja nie jest poprawna. Propozycja: opcja d → „polerowanie prowadzi się cząstkami materiału ściernego o większej średnicy niż szlifowanie”.
- **pro-09-052**, **pro-09-069** — oparte na jednym zdaniu s.123 („górnokątowa, a więc retencyjna”), które przeczy definicjom s.121–122, rycinie 9.21 i s.125 (najpewniej błąd druku). Propozycje nowego brzmienia w `KONFLIKTY-k03.txt`.
- **pro-05-020** — w stw. 5 brakuje słowa „wszystkich”; bez niego żadna opcja nie jest poprawna. Po dopisaniu słowa w trzonie bloki są gotowe do przywrócenia (`scratch/k09/pro-05-1.body.orig`).

Opcje dla każdego: zostawić bez zmian (stare wyjaśnienie) / poprawić treść (UPDATE trzonu/opcji) i dopisać bloki / dezaktywować.

### B. Spory klucza (11) — bloki napisane pod klucz, klucz broni się, ale słabo

- **pro-04-001** — [siła: średnia] Ten sam rozdział na [s.46] przypisuje rozgniatanie przedtrzonowcom: „pokarm jest rozgniatany zębami przedtrzonowymi, a jego rozcieranie zębami trzonowymi”. Rozgniatanie ≈ miażdżenie, więc opcja B ma częściowe oparcie. Klucz A jest dosłownie zgodny z [s.43] i broni się.
- **pro-07-010** — [siła: niska] Opcja c podaje kolejność zgodną z praktyką (linie zaznacza się na wzornikach w okluzji centralnej, czyli po ustaleniu zwarcia) [s.85]; nie opisuje jednak roli wędzidełek ani ich ograniczenia, więc klucz a pozostaje jedyną pełną odpowiedzią.
- **pro-08-004** — [siła słaba] B — problem adaptacji „należy przedstawić już w fazie planowania leczenia” [s.92], więc przygotowanie adaptacyjne może zaczynać się przed przygotowaniem do konkretnych zabiegów; klucz A opiera się na kolejności wyliczenia [s.91] i „wykonanych już uzupełnień”.
- **pro-10-021** — [siła: niska] Stw. 1 jest fałszem jako reguła ogólna [s.144], ale w przypadkach trudnych szczegółowy plan docelowy powstaje dopiero po wynikach etapu wstępnego [s.145] „kiedy dopiero w zależności od uzyskanych wyników możliwe będzie sporządzenie szczegółowego planu zaopatrzenia docelowego”. Bloki pi
- **pro-11-034** — [siła: niska] Wstęp rozdziału zalicza do systemu modelowego także wzorniki i rejestratory zwarcia [s.157], więc opcja e zawiera elementy systemu; klucz d odpowiada definicyjnej liście urządzeń [s.167], a e pomija sztyfty i zawęża łuki oraz artykulatory do odmian indywidualnych.
- **pro-14-058** — [siła: średnia] Wymóg „wysokiej korony ustawionej w osi wyrostka” książka wiąże wyłącznie z zasuwą, połączeniem zawiasowym i niektórymi podpórkami kładkowymi [s.217]; dla klamer wysoka korona jest „najkorzystniejsza”, nie konieczna, a „oś wyrostka” nie pada wcale. Przy dosłownym czytaniu „warunku ko
- **pro-17-020** — [siła: niska] Próg 16 lat to stanowisko tego źródła [s.252] „przyjmuje się ukończony 16 rok życia”; inne opracowania częściej wiążą implantację z zakończeniem wzrostu ok. 18 lat i później u mężczyzn, więc B bywa obronna poza tym źródłem. Klucz broni się względem źródła.
- **pro-17-064** — [siła: niska] Stw. 5 jest fałszywe według opisu programu opieki, ale ocenę czynników ryzyka prowadzi się też przy kwalifikacji przed zabiegiem [s.270]; klucz broni się, bo stwierdzenie mówi o „profilu ryzyka periimplantitis”, a ten powstaje po fazie zabiegowej.
- **pro-19-027** — [siła: średnia] Niska ocena klasyfikacji Newtona to opinia autora i jego ośrodka [s.302] „Doświadczenia autora tej książki i współpracowników wskazują na małą przydatność”; klasyfikacja jest szeroko stosowana w piśmiennictwie, więc zdanie bywa prawdą „w tym źródle”. Klucz broni się względem źródła.
- **pro-22-042** — [siła: średnia] Trzon „dysfunkcja o nieustalonej przyczynie” pasuje także do zalecenia [s.339] o skierowaniu bólowej postaci o nieustalonej etiologii do ośrodka leczenia bólu (opcja c). Klucz d broni się wprost z [s.336] („trudności w ustaleniu głównej przyczyny” → zacząć od bólu i napięć) i trzon n
- **pro-28-005** — [siła: niska] Stw. 1 jest fałszem tylko w nomenklaturze przyjętej przez autora; ten sam akapit podaje: [s.400] „Ten potencjalny obszar dla protez określany jest w piśmiennictwie jako: strefa neutralna, przestrzeń protetyczna lub przestrzeń neutralna”. Bloki opierają się na rozróżnieniu przestrzeń/st

### C. Propozycje zmian treści pytań (28) — osobny UPDATE po decyzji

- **pro-02-013** — opcje a i d to para lustrzana (zamiana stron), która zdradza parę kandydatów | propozycja: opcję a zastąpić np. „mięśnie języka działają od strony jamy ustnej właściwej, a siły zgryzowe nie uczestniczą w tej równowadze”
- **pro-02-018** — trzon „Dalszy przebieg … polega najczęściej” — opis w materiale jest warunkowy („może ulegać stopniowej poprawie”) | propozycja: „Dalszy przebieg tej sytuacji może polegać na tym, że:”
- **pro-04-001** — opcja B bliska kluczowi przez synonim rozgniatanie/miażdżenie | propozycja: B. „odgryzanie wyłącznie kłami, a miażdżenie zębami trzonowymi”
- **pro-07-010** — opcja c bywa obronna co do kolejności | propozycja: „wędzidełka wyznaczają linię środkową dokładniej niż pośrodkowa linia twarzy”
- **pro-08-002** — stw. 2 łączy „zwykle” (doświadczenie) z barierą lęku, którą książka opisuje jako częstą, nie regułę | propozycja: „Pacjent protetyczny jest zwykle doświadczony stomatologicznie, a wcześniejsze zabiegi często pozostawiają u niego barierę lęku i nieufności.”
- **pro-08-004** — Kolejność trzech elementów psychologicznego przygotowania pacjenta w postępowaniu protetycznym, od najwcześniejszego do najpóźniejszego, jest następująca: | propozycja: „Trzy elementy psychologicznego przygotowania pacjenta, uporządkowane według etapu leczenia, którego dotyczą (od zabiegów do okresu
- **pro-09-024** — klucz podaje zmiany kostne jako bezwzględnie wykluczające implanty, a źródło „w wielu przypadkach” | propozycja: „akromegalia i choroba Pageta wywołują zmiany kostne, które często wykluczają leczenie implantoprotetyczne”
- **pro-09-038** — opcja b nazywa zdjęcie wg Parmy „warstwowym”, a źródło zalicza je do zdjęć konwencjonalnych (kostnych) | propozycja: „konwencjonalne zdjęcie stawu wg Parmy” albo zastąpić je inną techniką kostną, by nie dublować opcji d
- **pro-09-073** — opcja E „przy destrukcji koron filarów pod most” zaciemnia sens | propozycja: „niewskazana proteza ruchoma oraz destrukcja koron filarów przy moście”
- **pro-10-021** — stw. 1 bez zastrzeżenia typu przypadku | propozycja: 1) Plan zaopatrzenia docelowego sporządza się dopiero po zakończeniu postępowania przygotowawczego, także w przypadkach prostych.
- **pro-11-034** — opcja e zawiera wzorniki, które [s.157] zalicza do systemu modelowego | propozycja: E. „kinematyczne łuki twarzowe, artykulatory indywidualne oraz kalota zwarciowa”
- **pro-12-012** — „o wyraźnie różnym przebiegu osi” sugeruje kryterium, którego klucz nie wymaga | propozycja: „ma zachowane dwa wyleczone endodontycznie korzenie kłów.”
- **pro-12-015** — stw. 4 przypisuje zbrojenie włóknem szklanym sztyftom, a w opisie dotyczy ono materiału nadbudowy | propozycja: „Indywidualnie odlewane wkłady koronowo-korzeniowe bywają zastępowane gotowymi sztyftami z nadbudową z kompozytu zbrojonego włóknem szklanym.”
- **pro-13-010** — opcja D („ok. 0,5 mm poniżej brzegu dziąsła”) jest obronna według periodontologii (histologiczna głębokość bruzdy ok. 0,5–0,7 mm) | propozycja: D → „dno kieszonki fizjologicznej leży około 4 mm poniżej brzegu dziąsła” albo inny dystraktor, który nie jest prawdą w periodontologii
- **pro-14-058** — dwie opcje klamrowe nie są jednoznacznie fałszywe | propozycja: zastąpić je „niektórych typów podpórek kładkowych” oraz „zasuwy zewnątrzkoronowej przy zębie granicznym”
- **pro-17-009** — opcje d i e to para lustrzana (zamiana nazwy procesu przy tym samym kierunku), co zdradza parę kandydatów | propozycja: e → „w osteogenezie kontaktowej mineralizacja włókien kolagenowych poprzedza powstanie skrzepu”
- **pro-17-020** — trzon podaje próg jako fakt bezwzględny | propozycja: „Za dolną granicę wieku dla implantacji innej niż kotwienie ortodontyczne przyjmuje się:”
- **pro-17-032** — trzon traktuje zalecenia z praktyki jednego ośrodka jako standard | propozycja: „Oceń poprawność stwierdzeń dotyczących przykładowych zaleceń dla pacjenta zakwalifikowanego do zabiegu wszczepienia implantów:”
- **pro-17-047** — „standardowemu przebiegowi” obejmuje zalecenia z praktyki jednego ośrodka | propozycja: „Które powiązanie czynności z ramą czasową nie odpowiada opisanemu przebiegowi leczenia implantoprotetycznego:”
- **pro-17-079** — opcja d mówi o „zdjęciach zębowych techniką kąta prostego”, a w tekście są to zdjęcia zewnątrzustne | propozycja: bez zmian albo „zdjęcia wykonane techniką kąta prostego zapewniają dokładniejszą diagnostykę obszaru wokół wszczepu”
- **pro-19-008** — „zmianach widocznych w ostrym okresie choroby” obejmuje stwierdzenia o zmianach przewlekłych (zajady, leukokeratoza) | propozycja: „Oceń poprawność stwierdzeń o odleżynie i innych zmianach klinicznych w stomatopatiach protetycznych:”
- **pro-19-025** — trzon podaje wynik jednego badania jako stałą („wynosi około”); w piśmiennictwie udział C. albicans bywa niższy, więc D (70%) może wydać się obronna poza tym źródłem | propozycja: „W badaniu przypadków stomatitis prothetica udział Candida albicans wśród grzybów rodzaju Candida wyniósł około:”
- **pro-19-027** — trzon przedstawia opinię ośrodka jako fakt | propozycja: „Dlaczego klasyfikacja Newtona ma ograniczoną przydatność przy wyborze leczenia stomatopatii protetycznej?” z kluczem „nie rozstrzyga, czy zapalenie jest surowicze, czy rozrostowe, ani czy towarzyszy mu infekcja”
- **pro-22-007** — stw. 4 „bywa zgłaszane przez samego pacjenta, a nie przez jego otoczenie” — „bywa” osłabia fałsz | propozycja: „Zgrzytanie jako wrażenie słuchowe najczęściej zgłasza sam pacjent, a nie jego otoczenie.”
- **pro-22-042** — dwuznaczność „nieustalonej przyczynie” (opcja c odpowiada niemal dosłownie [s.339]) | propozycja: trzon „Wobec trudności w ustaleniu głównej przyczyny dysfunkcji układu stomatognatycznego leczenie należy rozpocząć od:”; opcja C → „skierowania do ośrodka leczenia bólu przed jakąkolwiek próbą leczenia
- **pro-25-010** — opcje a i b to para lustrzana (zdradza kandydatów do klucza) | propozycja: zastąpić b np. „czynnikiem uczulającym jest wyłącznie zawartość miedzi w stopie”
- **pro-26-050** — opcja d powtarza z książki proporcję „czterokrotnie lżejsze od chromokobaltowych”, sprzeczną z gęstościami (Cr-Co ok. 8,3 g/cm³, stopy złota > 15 g/cm³) — zob. KONFLIKTY pro-26-056 | propozycja: „niski ciężar właściwy, dzięki któremu elementy protez są lżejsze od chromokobaltowych”
- **pro-28-005** — stw. 1 sporne nomenklaturowo (strefa neutralna bywa synonimem przestrzeni) | propozycja: „1) Pojęciem strefy neutralnej określa się linię przejścia podniebienia twardego w miękkie.” (fałsz bez sporu)

## Do wglądu walidatora klinicznego

### Korekty starych wyjaśnień (19) — stare wyjaśnienie przeczyło książce

- **pro-02-024** — ból „najsilniejszym czynnikiem wydłużającym adaptację” → ból ma negatywny wpływ na czas adaptacji, a najważniejszym czynnikiem czasu hamowania korowego jest rodzaj odruchowej reakcji nerwowej [s.15]
- **pro-08-008** — „ponowne wykorzystanie roztworu prowadzi do namnażania mikroflory” → namnażanie mikroflory przypisano pozostawionym resztkom środka adhezyjnego, a nie roztworowi odkażającemu [s.93]; zdanie nieprzeniesione.
- **pro-11-038** — położenie dotylne „wymuszone przez więzadła” → wierzchołek łuku gotyckiego to położenie dotylne niewymuszone, w przeciwieństwie do więzadłowego [s.174]
- **pro-11-039** — „zgłoska szczelinowa wargowa” → zgłoska M w teście O-M [s.166]; M nie jest spółgłoską szczelinową (wiedza ogólna)
- **pro-14-012** — „objęcie dwóch przeciwległych powierzchni jednym ramieniem” jako cecha klamry okrężnej → jednym ramieniem trzy lub cztery powierzchnie obwodowe [s.206]
- **pro-14-059** — podparcie bliskie „skracałoby ramię oporu i sprzyjało obrotom siodła” → bliskie sztywne podparcie zwiększa nacisk na koniec odśrodkowy siodła przez działanie dźwigniowe [s.214]
- **pro-15-015** — „korekty zgryzowej gotowych protez modyfikacja krakowska nie przewiduje” → modyfikacja przewiduje korekty zwarcia w jamie ustnej, ale do artykulacji wybalansowanej nie dochodzi przez korekty, tylko przez ustawienie na kalocie [s.232, s.229]
- **pro-17-029** — „liczbową klasę jakości kości wyznacza się z gęstości radiologicznej” → liczbowa ocena gęstości w j. H z tomografii komputerowej ze specjalnym oprogramowaniem; gęstość radiologiczna ze zdjęć jest oceną subiektywną [s.253–254]
- **pro-19-003** — „odstęp ten jest zarazem czasem potrzebnym na wygojenie nabłonka po korekcie protezy” → brak takiego uzasadnienia; 2–3 tygodnie to okres oceny skuteczności leczenia przyczynowego [s.298]
- **pro-19-005** — „stomatodynia nie ustępuje po zdjęciu protezy” → brak takiego kryterium; stomatodynię przypisuje się zaburzeniom wewnątrzwydzielniczym i czynnikom psychicznym [s.298]
- **pro-19-014** — „wrzątek niszczy antybiotyk” → brak takiego uzasadnienia; zalecana jest woda przegotowana chłodna, nie wrzątek [s.301]
- **pro-19-017** — „skrócenie tego okresu pozbawia ranę osłony w fazie ziarninowania, a wydłużanie opóźnia nowe protezy” → brak takiego uzasadnienia; podany jest tylko okres 14 dni i rola opatrunku [s.301]
- **pro-19-019** — „stężenie wielokrotnie wyższe drażni błonę śluzową i nie zwiększa skuteczności odkażania” → brak takiego uzasadnienia; podane jest tylko stężenie 0,2% [s.300]
- **pro-19-025** — „ta proporcja tłumaczy, dlaczego leczenie empiryczne bywa skuteczne” → protokół wymaga antybiogramu i antybiotyku celowanego [s.300]; leczenia empirycznego nie zaleca się
- **pro-20-005** — „kilkuprocentowy udział” → ok. 10% przypadków [s.309]
- **pro-20-014** — „dopiero w czwartej dekadzie powolnemu starciu zaczyna ulegać zębina” → po 40. roku życia [s.304]
- **pro-21-011** — „redukcja brzegów siecznych dotyczy kontaktów w odcinku przednim” → przy kontaktach w odcinku przednim szlifuje się powierzchnie podniebienne górnych siekaczy, niekiedy wargowe dolnych (pole kontaktu → linia pozioma przy brzegu siecznym) [s.319–320]
- **pro-22-005** — starcie „z dwóch pierwszych grup” (dens-dens, dens-mucosa) → z dens-dens i dens corpus alienum [s.327]
- **pro-28-006** — „Najczęstszą przyczyną odwarstwienia jest błędna technika zdejmowania” → „częstą przyczyną” [s.402]

### Fakty spoza książki („wiedza ogólna”, 23) — każdy do sprawdzenia przez człowieka

- **pro-05-002** — guzki stawowe leżą po obu stronach linii środkowej, więc płaszczyzna strzałkowa przez nie nie przechodzi
- **pro-05-016** — guzki stawowe (kość skroniowa) i siekacze górne nie przemieszczają się z żuchwą
- **pro-05-042** — krzywa łącząca guzek policzkowy i językowy tego samego zęba biegnie poprzecznie do łuku (płaszczyzna czołowa)
- **pro-06-010** — nerw bródkowy unerwia czuciowo wargę dolną (wiąże objaw z trzonu z kluczem).
- **pro-09-002** — wadę zgryzu leczy ortodonta (w trzonie: „wymagająca leczenia ortodontycznego”)
- **pro-09-010** — brak skrzydłowy = luka nieograniczona zębem od strony dystalnej (definicja terminu)
- **pro-09-032** — subluksacja = nadwichnięcie (synonim terminologiczny; nadwichnięcie opisane na s.112)
- **pro-10-010** — dowierzchołkowe przesunięcie płata odsłania koronę, dokoronowe ją pokrywa; intruzja skraca, ekstruzja wydłuża koronę kliniczną (akapit 1, komentarze a, b)
- **pro-10-015** — pełny łuk stały liczy 16 zębów z trzecimi trzonowcami; 14 zębów = łuk bez trzecich trzonowców
- **pro-11-014** — masy gipsowe i alginatowe wiążą szybko i nie służą do czynnościowego kształtowania pobrzeża (dystraktory c, e).
- **pro-11-034** — paralelometr jest urządzeniem do analizy toru wprowadzenia (protezy szkieletowe), nie elementem systemu modelowego (dystraktor c).
- **pro-15-024** — wysokość zwarcia to wymiar pionowy, a dysproporcja wyrostków dotyczy ich rozpiętości.
- **pro-17-061** — kwas ortofosforowy (ok. 37%) służy do trawienia szkliwa i zębiny (stomatologia zachowawcza)
- **pro-17-063** — kresa żuchwowo-gnykowa i kolec bródkowy jako przyczepy mięśni (anatomia)
- **pro-17-080** — granica szkliwno-cementowa jako punkt odniesienia pomiarów przy zębie naturalnym; zmienność położenia brzegu dziąsła (obrzęk, recesja) przeniesiona ze starego wyjaśnienia
- **pro-17-090** — ramię dźwigni przy kontakcie poza osią wszczepu (biomechanika; fakt ze starego wyjaśnienia pro-17-068 i pro-17-090)
- **pro-17-091** — porowata powierzchnia łatwiej zatrzymuje płytkę (ze starego wyjaśnienia; zgodne z zasadą gładkości powierzchni przy wszczepach)
- **pro-19-027** — klasyfikacja Newtona jest kliniczna (opisuje obraz błony śluzowej), nie mikrobiologiczna — komentarz do b.
- **pro-20-010** — przesuw głów żuchwy ku przodowi i ku dołowi przy otwieraniu ust (fizjologia stawu skroniowo-żuchwowego)
- **pro-20-011** — atrycja i abrazja mogą dotyczyć zębów przednich i bocznych (brak podziału na grupy zębów)
- **pro-20-026** — zębina wtórna odkłada się od strony komory miazgi
- **pro-25-001** — Pułapka — anoda traci metal, katoda go zyskuje (elektrochemia; zgodne z opisem polerowania anodowego [s.361] i galwanoformingu na katodzie [s.364])
- **pro-27-031** — osteoblasty i osteoklasty jako komórki tkanki kostnej (komentarz do opcji c)

### Błędy merytoryczne w samej książce (wyłapane przy pracy, nie trafiły do bloków jako prawda)

- s.363 — temperatura topnienia tytanu 1688 °C (wartość referencyjna ≈ 1668 °C); usunięta z bloków pro-25-014.
- s.371 — relacja twardości przy polerowaniu (pro-26-016).
- s.375 — tlen jako czynnik wywołujący polimeryzację (w rzeczywistości ją hamuje).
- s.378 — szybkie chłodzenie → struktura gruboziarnista (odwrotnie).
- s.379–380 — wytrzymałość stopów Cr-Ni / Cr-Co w MPa o rząd wielkości za niska.
- Rozdz. 5 — sześć różnych wartości poślizgu centralnego; bloki nie przedstawiają żadnej jako jedynej normy.
- Rozdz. 9, s.121–125 — zamienione definicje górno-/dolnokątowej.

## Obserwacje systemowe (dla fabryki)

- Stare wyjaśnienia w protetyce są wierne książce w faktach, ale regularnie dopisują przyczynowe „bo” i uogólnienia bez pokrycia oraz zaostrzają kwalifikatory.
- Pytania wiernie powielają błędy podręcznika — przed kolejnymi przedmiotami warto przepuszczać klucze przez kontrolę „czy to zgadza się z fizyką/materiałoznawstwem”.
- Częste pary lustrzane w opcjach (zamienione strony / kierunki) — lista w `treść:`.
- Pułapka uczciwie wychodzi w ~50% pytań pamięciowych; to poprawne zachowanie standardu, nie brak.
- `verify_source.py` traktuje numery podrozdziałów jako strony → dziesiątki fałszywych ostrzeżeń; warto poprawić regex w skillu.

## Wsad do bazy — kolejność

1. **U1** (walidator SQL przyjmuje `version: 3`) + **U2** (Zod) — bez tego `apply-blocks.mjs` odrzuci wszystko jako `invalid_blocks`. Bez U1 nie wolno tego wgrywać.
2. `node scripts/apply-blocks.mjs protetyka-ufo3.apply.jsonl --source writer` — dry-run na `ufo-staging`.
3. Obejrzeć 10 pytań w apce na 390 px (5 SBA, 5 zestawów).
4. `--apply` na prod. Legacy zostaje w `explanation_legacy`, rollback: `rollback-blocks.mjs`.

## Pliki

- `protetyka-ufo3.apply.jsonl` — wsad (1 033 wiersze: id, blocks, refs, source)
- `protetyka-ufo3.full.jsonl` — pełne rekordy z treścią pytań (do testów / Zod)
- `AUDYT.md` — raport audytu
- `partie-txt/` — `.txt` w formacie fabryki z PROJEKT (dowody, spory, uwagi recenzji) dla każdej z 36 partii
- `KONFLIKTY/` — opisy 6 wstrzymanych pytań z cytatami
- `slepa/` — arkusze i raporty ślepej recenzji
