# Protetyka – zaliczenie i pytania

## Human

Zrób zaliczenie na protetykę. format: word. laura chce takie zeby byly na pewno: pro-12-040
pro-12-008
pro-12-006
pro-23-014
pro-12-015
pro-13-045
zac-14-14-108
zac-14-14-125
pro-08-012
pro-11-013
pro-11-020


30 pytań, tematy semianryjne: Retrakcja dziąsła i środki do retrakcji dziąsła. Materiały wyciskowe i techniki wycisków pod protezy stałe.




Sposoby zabezpieczania zębów po oszlifowaniu. Materiały do tymczasowego cementowania koron ochronnych. Uzupełnienia tymczasowe.




Wykonawstwo protez stałych jednozębowych: wkłady koronowe i koronowo-korzeniowe, licówki.





Wybierz coś z supabase i to sklej, oki? w osobnym pliku dogeneruj klucz

## Assistant

Robię zaliczenie z protetyki: zaciągam 11 pytań od Laury z Supabase, dobieram 19 pod tematy seminariów, potem Word z testem i osobny Word z kluczem.

_[Claude used mcp__memory__memory_read]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystkie 11 są w bazie. Teraz szukam 19 pytań pod tematy seminariów.

_[Claude used mcp__Supabase__execute_sql]_

Szukam kandydatów po słowach kluczowych z tematów.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Mam 30 pytań (11 od Laury + 19 dobranych, z naciskiem na retrakcję i uzupełnienia tymczasowe, bo tych w liście Laury nie było). Teraz Word.

_[Claude used Skill]_

**Claude created `questions.js`**

```javascript
// [id, section, stem lines (first = stem, rest = numbered statements), options a-e, key]
const S1 = "Retrakcja dziąsła, materiały wyciskowe i techniki wycisków pod protezy stałe";
const S2 = "Zabezpieczanie zębów po oszlifowaniu, cementy tymczasowe, uzupełnienia tymczasowe";
const S3 = "Protezy stałe jednozębowe: wkłady koronowe i koronowo-korzeniowe, licówki";

module.exports = { S1, S2, S3, Q: [
["pro-11-073", S1, ["Wskaż prawdziwe stwierdzenia dotyczące retrakcji dziąsła brzeżnego:",
 "1) jest ważną czynnością poprzedzającą wykonanie wycisków pod uzupełnienia stałe",
 "2) ma na celu osiągnięcie widoczności granicznej linii preparacji i suchości szczeliny dziąsłowej poprzez czasowe przemieszczenie tkanek dziąsła brzeżnego",
 "3) ma na celu zregenerowanie uszkodzeń dziąsła brzeżnego podczas preparacji zęba pod koronę",
 "4) ułatwia penetrację masy w głąb szczeliny dziąsłowej i wykonanie dokładnego, precyzyjnego wycisku",
 "5) pozwala na przeniesienie warunków po preparacji w jamie ustnej do pracowni protetycznej",
 "6) retrakcję wykonuje się bezpośrednio po preparacji zębów",
 "7) należy unikać sytuacji dokonywania retrakcji bezpośrednio po preparacji",
 "8) przy wykonywaniu wycisku optycznego preparowanych zębów retrakcja jest zbędna"],
 ["1, 2, 4, 5 i 7","2, 3, 4 i 5","3, 4, 6 i 8","1, 3, 4, 6 i 8","3, 5, 6 i 8"], "a"],
["per-14-012", S1, ["Pacjentce z cienkim fenotypem dziąsła przed pobraniem wycisku precyzyjnego zakładana jest nić retrakcyjna. Średnicę nici dobiera się na podstawie:"],
 ["głębokości sondowania szczeliny dziąsłowej przy preparowanym zębie","szerokości dziąsła związanego wokół preparowanego zęba filarowego","grubości tkanek miękkich ponad brzegiem kości wyrostka zębodołowego","wysokości korony klinicznej zęba filarowego po opracowaniu stopnia","zasięgu opracowania stopnia w głąb szczeliny dziąsłowej filaru"], "a"],
["zac-18-028", S1, ["Nić retrakcyjna umieszczona w kieszonce dziąsłowej podczas opracowania ubytku przyszyjkowego:"],
 ["uszczelnia gumę koferdamu wokół szyjki zęba","ogranicza wysięk oraz krwawienie i odsuwa brzeg dziąsła od korony","odsuwa język i policzek od pola zabiegowego","chroni przed aspiracją ręcznych narzędzi kanałowych bez potrzeby stosowania osłony gardła","służy do polimeryzacji żywicy ochronnej na dziąśle"], "b"],
["pro-13-015", S1, ["Oceń poprawność stwierdzeń dotyczących wycisków pobieranych dla protez stałych:",
 "1) Wycisk powinien obejmować całe łuki zębowe niezależnie od zasięgu planowanego uzupełnienia.",
 "2) Do wycisków łuku przeciwstawnego wymagane są masy polieterowe lub polisulfidowe.",
 "3) Masa wyciskowa musi objąć kieszonkę dziąsłową poniżej granicznej linii szlifowania zęba.",
 "4) Do urabiania kitowej masy wyciskowej należy używać rękawiczek gumowych.",
 "5) Nici retrakcyjne dobiera się o grubości przewyższającej głębokość kieszonki dziąsłowej."],
 ["1, 2, 3 i 4","4 i 5","1 i 3","1, 2 i 3","1 i 4"], "c"],
["pro-13-047", S1, ["Do wykonywania wycisków pod protezy stałe stosowane są elastyczne masy wyciskowe, zapewniające łatwość wyjmowania po związaniu i wystarczającą dokładność w odtwarzaniu pola protetycznego. Warunki te spełniają następujące materiały wyciskowe:",
 "1) alginatowe masy hydrokoloidalne","2) silikonowe","3) polieterowe","4) polisulfidowe"],
 ["1, 2 i 3","2, 3 i 4","wszystkie wymienione","3 i 4","1 i 4"], "b"],
["pro-26-100", S1, ["Które masy elastomerowe zachowują swój kształt i objętość wskutek reakcji wiązania przebiegającej w sposób poliaddycyjny?",
 "1) elastomery polisulfidowe","2) elastomery polimetylosiloksanowe","3) elastomery poliwinylosiloksanowe","4) elastomery polieterowe","5) elastomery winylosiloksanoeterowe"],
 ["1, 2 i 3","2, 3 i 4","3, 4 i 5","1, 2 i 5","2, 4 i 5"], "c"],
["pro-26-012", S1, ["Oceń poprawność stwierdzeń dotyczących silikonowych mas wyciskowych:",
 "1) Polimeryzacja addycyjna nie pozostawia produktów ubocznych w rodzaju metanolu.",
 "2) Katalizator silikonowych mas addycyjnych zawiera sole platyny.",
 "3) Masy silikonowe kondensacyjne mogą polimeryzować jeszcze do dwóch tygodni po pobraniu wycisku.",
 "4) Masy silikonowe kondensacyjne mają niski współczynnik rozszerzalności termicznej.",
 "5) Wycisk silikonem kondensacyjnym odlewa się papką gipsową o temperaturze pokojowej."],
 ["1, 2 i 4","2, 3, 4 i 5","1, 3 i 5","1, 2 i 3","1 i 3"], "d"],
["pro-26-023", S1, ["Oceń poprawność stwierdzeń dotyczących konsystencji elastomerowych mas wyciskowych:",
 "1) Masa o gęstej, kitowatej konsystencji przeznaczona jest na pierwszą warstwę wycisku dwuwarstwowego.",
 "2) Pasta o średniej gęstości może być wprowadzana do kieszonki dziąsłowej za pomocą strzykawki.",
 "3) Pasta o konsystencji płynnej służy jako druga warstwa wycisku dwuwarstwowego.",
 "4) Tworzywo korekcyjne ma lepsze właściwości penetracyjne dzięki podwyższonej płynności.",
 "5) Silikony addycyjne występują wyłącznie w trzech konsystencjach podstawowych."],
 ["2, 3, 4 i 5","1, 2, 3 i 4","1, 3, 4 i 5","1, 3 i 4","tylko 5"], "b"],
["pro-26-013", S1, ["Która cecha odróżnia chemoutwardzalne masy polieterowe od pozostałych elastycznych mas wyciskowych?"],
 ["brak zdolności do wchłaniania wody przez związaną masę","konieczność pobierania wycisku na przezroczystej łyżce wyciskowej","kurczliwość nieprzekraczająca 0,1% objętości związanej masy","wydłużony czas tężenia masy w jamie ustnej","duża elastyczność po związaniu, ułatwiająca wyprowadzenie wycisku z podcieni"], "c"],
["pro-11-020", S1, ["Dobór masy wyciskowej do rodzaju wycisku opiera się na czasie wiązania. Wskaż trafne przyporządkowanie:"],
 ["masę wolno wiążącą przygotowuje się do wycisku anatomicznego, a masę szybko wiążącą do czynnościowego","obydwa rodzaje wycisku wymagają masy o możliwie krótkim czasie wiązania","czas wiązania dobiera się do rodzaju łyżki, a nie do rodzaju pobieranego wycisku","masę szybko wiążącą stosuje się do wycisku anatomicznego, a wolno wiążącą do czynnościowego","o doborze masy decyduje czas mieszania, a nie czas jej wiązania w ustach"], "d"],
["pro-13-045", S1, ["Wskaż prawidłową kolejność postępowania podczas wykonywania wycisku dwuwarstwowego jednoczasowego pod wkłady koronowo-korzeniowe lane:",
 "1) wprowadzenie II warstwy masy igłą Lentulo do kanału",
 "2) przygotowanie łyżki wyciskowej, posmarowanie klejem",
 "3) nałożenie na łyżkę i wprowadzenie do ust pacjenta I warstwy masy",
 "4) przygotowanie kawałka pałeczki dopasowanej do kanału korzenia, schropowacenie jej, posmarowanie klejem",
 "5) wycięcie wszystkich podcieni w wycisku i okolicach opracowanego zęba",
 "6) wprowadzenie przygotowanego ćwieka do kanału"],
 ["2, 4, 3, 5, 6, 1","2, 4, 3, 5, 1, 6","4, 2, 3, 5, 1, 6","2, 4, 1, 5, 6, 3","2, 4, 1, 6, 3"], "e"],
["pro-08-012", S1, ["Pacjent zgłasza się po raz pierwszy do leczenia protetycznego i przed pobraniem wycisku całkowitego górnego mówi o obawie przed odruchami wymiotnymi. Instrukcja, którą należy mu przekazać przed założeniem łyżki wyciskowej, obejmuje:"],
 ["rytmiczne połykanie śliny oraz oddychanie przez usta w czasie wiązania masy wyciskowej","powstrzymanie się od połykania śliny, oddychanie przez nos i rozluźnienie mięśni policzków","wykonywanie ruchów żuchwą na boki dla ukształtowania obrzeży wycisku i oddychanie przez usta","napięcie mięśni policzków i warg dla ustabilizowania łyżki oraz oddychanie przez nos","odchylenie głowy ku tyłowi i unieruchomienie języka na podniebieniu do czasu związania masy"], "b"],
["pro-11-013", S1, ["Pacjentka zgłasza nasilony odruch wymiotny przy wcześniejszych wyciskach górnych. Postępowaniem zmniejszającym ryzyko podczas kolejnego wycisku całkowitego jest:"],
 ["odchylenie głowy pacjentki ku tyłowi i użycie masy z wyraźnym nadmiarem","polecenie spokojnego oddychania przez nos oraz pochylenie głowy ku przodowi","polecenie zatrzymania oddechu na czas wiązania masy wyciskowej","polecenie oddychania przez usta z jednoczesnym połykaniem śliny gromadzącej się pod łyżką","rezygnacja z kontroli drożności przewodów nosowych i skrócenie czasu wiązania masy"], "b"],
["pro-13-012", S2, ["Oceń poprawność stwierdzeń dotyczących zabezpieczenia zębów oszlifowanych w okresie między wizytami:",
 "1) Zabezpieczenie miazgi po zabiegu szlifowania jest wskazaniem względnym, zależnym od stanu zęba.",
 "2) Po przemyciu solą fizjologiczną stosuje się płynny wodorotlenek wapnia oraz lakiery na bazie żywic kopalnych.",
 "3) Tymczasowa korona ochronna stabilizuje położenie zęba oraz umożliwia prawidłową czynność żucia i mowy.",
 "4) Cementy tymczasowe zawierają najczęściej fluorek sodu, który ułatwia mineralizację zębiny.",
 "5) Zablokowanie kanalików zębinowych przed pobraniem wycisku zapobiega wtłoczeniu drobnoustrojów do komory miazgi."],
 ["1, 2 i 3","1, 4 i 5","1, 2, 3 i 5","2, 3 i 5","2 i 3"], "d"],
["pro-13-013", S2, ["Oceń poprawność stwierdzeń dotyczących tymczasowych protez stałych:",
 "1) Uzupełnienia tymczasowe przeznaczone do dłuższego użytkowania formuje się bezpośrednio w jamie ustnej z tworzyw szybko polimeryzujących.",
 "2) Tymczasowe korony i mosty mają utrzymywać stałą pozycję zębów filarowych z zachowaniem wysokości zwarciowej.",
 "3) Protezy tego typu mogą pełnić rolę aparatów leczniczo-rehabilitacyjnych pierwszego etapu leczenia.",
 "4) Gotowe standardowe korony tymczasowe produkuje się z celuloidu, akrylu, poliwęglanów lub tworzyw złożonych.",
 "5) Koronę czasową osadza się na kikucie cementami zachowującymi pewien stopień plastyczności."],
 ["1, 2, 3 i 4","1, 2 i 4","4 i 5","2, 3, 4 i 5","1, 2, 3 i 5"], "d"],
["pro-13-036", S2, ["Z jakich materiałów nie wykonuje się koron tymczasowych (ochronnych)?"],
 ["celuloidu","tworzywa akrylowego","poliwęglanu","kompozytów","ceramiki dentystycznej"], "e"],
["pro-13-042", S2, ["Zaplanowano wykonanie mostu. Po oszlifowaniu zębów filarowych mosty tymczasowe należy wykonać:",
 "1) tylko na zębach z żywą miazgą","2) tylko w odcinku przednim","3) w celu odciążenia zębów filarowych","4) w celu zabezpieczenia przed przemieszczaniem się zębów filarowych","5) w celu utrzymania punktów stycznych"],
 ["1 i 2","1, 2 i 4","2 i 3","1, 4 i 5","4 i 5"], "e"],
["pro-26-019", S2, ["Oceń poprawność stwierdzeń dotyczących cementów do czasowego zaopatrzenia i osadzania uzupełnień:",
 "1) Głównymi składnikami proszku cementu siarczanego są tlenek cynku i bezwodny siarczan cynku.",
 "2) Cement siarczany poleca się do trwałego osadzania koron i mostów.",
 "3) Cementy tlenkowo-cynkowo-eugenolowe hamują tworzenie zębiny wtórnej.",
 "4) Cementy na bazie wodorotlenku wapnia mają właściwości bakteriobójcze.",
 "5) Światłoutwardzalne cementy tymczasowe dają się usunąć w całości."],
 ["1, 3 i 4","1, 3, 4 i 5","2 i 4","1, 3 i 5","1, 4 i 5"], "e"],
["per-14-019", S2, ["Oceń poprawność stwierdzeń dotyczących uzupełnień tymczasowych i przygotowania pola preparacji:",
 "1) Uzupełnienia tymczasowe z tworzywa akrylowego pozostają obojętne dla przyzębia, dlatego zaleca się ich długie stosowanie.",
 "2) Nadmiar cementu czasowego pozostawiony w szczelinie dziąsłowej poprawia uszczelnienie brzegu uzupełnienia.",
 "3) Siła zakładania nici retrakcyjnej powinna przewyższać nacisk stosowany podczas sondowania.",
 "4) Uzupełnienie tymczasowe musi dokładnie obejmować granicę preparacji filaru.",
 "5) Kontur uzupełnienia czasowego odgrywa ważną rolę w formowaniu brodawki dziąsłowej wokół wszczepu."],
 ["4 i 5","2 i 4","tylko 5","1 i 2","1, 3, 4 i 5"], "a"],
["pro-23-014", S3, ["Ze względów estetycznych brzeg korony, wkładu lub licówki wolno umieścić poniżej brzegu dziąsłowego na głębokość:"],
 ["od 0,5 mm do 1,0 mm","od 1,5 mm do 2,0 mm","od 2,5 mm do 3,0 mm","od 3,5 mm do 4,0 mm","od 4,5 mm do 5,0 mm"], "a"],
["pro-12-006", S3, ["Oceń poprawność stwierdzeń dotyczących licówek i półkoron:",
 "1) Licówki wykonuje się ze stopów dentystycznych i mocuje cementami fosforanowymi.",
 "2) Półkorony pokrywają ząb naturalny na całym obwodzie do poziomu jego szyjki.",
 "3) Licówki są wskazane przy znacznym stopniu uszkodzenia naturalnych koron klinicznych.",
 "4) Licówki stosuje się głównie w przednim i przednio-bocznym odcinku szczęki.",
 "5) Półkorony bywają filarowymi elementami utrzymującymi dla mostów."],
 ["3 i 4","4 i 5","2, 3 i 4","2 i 5","1, 2, 4 i 5"], "b"],
["pro-12-040", S3, ["Wskazania do wykonania licówki ceramicznej to:",
 "1) zmiana kształtu i barwy zęba","2) krótkie korony kliniczne","3) duże zniszczenie szkliwa","4) liczne wypełnienia","5) zęby martwe"],
 ["tylko 1","tylko 2","1 i 2","1 i 3","1 i 5"], "e"],
["pro-12-041", S3, ["Do gabinetu zgłosiła się pacjentka ze zniszczonymi, przebarwionymi siekaczami górnymi po leczeniu kanałowym z prośbą o skuteczną poprawę ich wyglądu. Przeglądowe zdjęcia rtg tych zębów nie budziły zastrzeżeń. Które z poniższych propozycji należy uznać za nieskuteczne i niepoprawne?",
 "1) zastosowanie bezpośredniego olicowania materiałem kompozytowym siekaczy","2) wykonanie licówek ceramicznych","3) wykonanie koron złożonych licowanych kompozytem","4) wykonanie koron złożonych licowanych porcelaną","5) wykonanie wkładów koronowo-korzeniowych i pełnoceramicznych koron"],
 ["1 i 3","2 i 4","1, 2, 3 i 4","2 i 5","tylko 5"], "a"],
["pro-12-008", S3, ["Pacjent ma ząb sieczny po leczeniu endodontycznym, z koroną zniszczoną w stopniu uniemożliwiającym odbudowę zachowawczą; kanał jest szczelnie wypełniony, a okolica przywierzchołkowa bez zmian patologicznych. Prawidłowe postępowanie protetyczne obejmuje:"],
 ["osadzenie korony protetycznej bezpośrednio na zachowanych tkankach korony klinicznej zęba","wykonanie wkładu koronowo-korzeniowego i osadzenie na nim korony protetycznej","wykonanie licówki ceramicznej po wytrawieniu szkliwa powierzchni wargowej zęba","osadzenie półkorony pokrywającej powierzchnię sieczną i częściowo powierzchnie aproksymalne","wykonanie wkładu koronowego uzupełniającego utracone twarde tkanki korony"], "b"],
["pro-12-015", S3, ["Oceń poprawność stwierdzeń dotyczących wkładów koronowych i koronowo-korzeniowych:",
 "1) Wkładami koronowymi uzupełnia się twarde tkanki korony utracone w stopniu wykluczającym trwałą odbudowę wypełnieniem.",
 "2) Warunkiem zastosowania wkładu koronowo-korzeniowego jest wyleczony endodontycznie korzeń bez zmian przywierzchołkowych.",
 "3) Wkłady koronowo-korzeniowe mocuje się w specjalnie preparowanym kanale korzeniowym.",
 "4) Indywidualnie odlewane wkłady koronowo-korzeniowe bywają zastępowane gotowymi sztyftami zbrojonymi włóknem szklanym.",
 "5) Zakres stosowania wkładów koronowych poszerzył się dzięki nowym generacjom tworzyw kompozytowych."],
 ["1, 3 i 5","2, 3, 4 i 5","1, 2, 4 i 5","1, 2, 3 i 4","1 i 4"], "d"],
["pro-12-043", S3, ["Wskaż przeciwwskazanie do wykonania wkładów koronowych metalowych:"],
 ["ubytki sięgające poniżej poziomu dziąsła","podbudowa dla klamry jako zabezpieczenie przed ścieraniem zęba","konieczność podwyższenia zwarcia","ubytki tkanek zębów na powierzchniach szczególnie narażonych na obciążenia zgryzowe","pacjenci ze złą higieną jamy ustnej"], "e"],
["pro-13-041", S3, ["Kanał korzeniowy przygotowany do zastosowania indywidualnego wkładu koronowo-korzeniowego powinien odpowiadać następującym wymogom:",
 "1) mieć kształt o przekroju okrągłym","2) mieć kształt o przekroju owalnym","3) mieć wypreparowane na ścianach bocznych odpowiednie stopnie","4) długość części korzeniowej powinna być co najmniej równa wysokości korony protetycznej","5) długość części korzeniowej powinna wynosić 1/3 długości części koronowej"],
 ["1, 3 i 4","1, 3 i 5","2, 3 i 4","2, 3 i 5","2 i 5"], "c"],
["pro-13-034", S3, ["Na retencję koron i wkładów mają wpływ następujące parametry:",
 "1) wzajemny układ dwu przeciwstawnych powierzchni, które winny być równoległe","2) wzajemny układ dwu przeciwstawnych powierzchni, które winny być równoległe lub nieznacznie zbieżne","3) długość opracowanych zębów filarowych","4) szerokość opracowanych filarów"],
 ["1 i 3","1 i 4","2 i 3","2 i 4","1, 3 i 4"], "c"],
["zac-14-14-108", S3, ["Oceń poprawność stwierdzeń dotyczących rodzajów pośrednich wypełnień w zębach bocznych:",
 "1) Wkład (inlay) nie pokrywa całej powierzchni żującej zęba.",
 "2) Nakład (onlay) odbudowuje całą powierzchnię żującą oraz obie powierzchnie styczne.",
 "3) Nadkład (overlay) odbudowuje całą powierzchnię żującą i obie powierzchnie styczne, a guzki są ścięte połączonym skosem zewnętrznym i wewnętrznym.",
 "4) W wypełnieniach typu pinlay ćwieki są odlewane razem z wypełnieniem i stanowią dodatkową retencję.",
 "5) Guzki zębowe w nakładach (onlay) są ścinane wyłącznie skosem zewnętrznym."],
 ["2, 3 i 4","tylko 5","1, 2, 3 i 4","1, 2, 4 i 5","2, 3, 4 i 5"], "c"],
["zac-14-14-125", S3, ["Ząb 46 wymaga odbudowy pośredniej obejmującej całą powierzchnię żującą oraz obie powierzchnie styczne, z zachowaniem możliwości ścięcia znacznie osłabionych guzków połączonym skosem zewnętrznym i wewnętrznym. Rodzajem wypełnienia pośredniego odpowiadającym temu opisowi jest:"],
 ["wkład (inlay)","nadkład (overlay)","nakład (onlay)","wypełnienie typu pinlay","endokorona wykonana w systemie Cerec"], "b"],
]};

```

**Claude created `build.js`**

```javascript
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType, BorderStyle, Footer, PageNumber } = require('docx');
const { S1, S2, S3, Q } = require('./questions.js');
const LAURA = new Set(['pro-12-040','pro-12-008','pro-12-006','pro-23-014','pro-12-015','pro-13-045','zac-14-14-108','zac-14-14-125','pro-08-012','pro-11-013','pro-11-020']);
if (Q.length !== 30) throw new Error('count ' + Q.length);

const FONT = 'Calibri';
const p = (text, o = {}) => new Paragraph({ spacing: { after: o.after ?? 60, before: o.before ?? 0 }, alignment: o.align, keepNext: o.keepNext, indent: o.indent,
  children: [new TextRun({ text, bold: o.bold, size: o.size ?? 22, font: FONT, color: o.color, italics: o.italics })] });
const rule = () => new Paragraph({ spacing: { after: 160 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: '999999', space: 1 } }, children: [] });
const footer = (label) => new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
  new TextRun({ text: label + ' · str. ', size: 16, font: FONT, color: '777777' }),
  new TextRun({ children: [PageNumber.CURRENT], size: 16, font: FONT, color: '777777' })] })] });
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1100, right: 1100 } };

// ---------- TEST ----------
const kids = [];
kids.push(p('ZALICZENIE — PROTETYKA STOMATOLOGICZNA', { bold: true, size: 32, align: AlignmentType.CENTER, after: 120 }));
kids.push(p('Imię i nazwisko: ……………………………………………    Grupa: ………    Data: ……………', { after: 120, align: AlignmentType.CENTER }));
kids.push(p('Zakres materiału:', { bold: true, after: 40 }));
[S1, S2, S3].forEach(s => kids.push(p('– ' + s, { after: 20, indent: { left: 200 } })));
kids.push(p('30 pytań jednokrotnego wyboru. Każde pytanie ma dokładnie jedną prawidłową odpowiedź — zakreśl jej literę.', { italics: true, before: 100, after: 60 }));
kids.push(rule());

let cur = null;
Q.forEach(([id, sec, stem, opts], i) => {
  if (sec !== cur) { cur = sec; kids.push(p(sec.toUpperCase(), { bold: true, size: 20, color: '444444', before: 200, after: 120, keepNext: true })); }
  kids.push(new Paragraph({ spacing: { before: 160, after: 60 }, keepNext: true, keepLines: true,
    children: [new TextRun({ text: `${i + 1}. `, bold: true, size: 22, font: FONT }), new TextRun({ text: stem[0], size: 22, font: FONT })] }));
  stem.slice(1).forEach(s => kids.push(p(s, { indent: { left: 400 }, keepNext: true, after: 20 })));
  opts.forEach((o, j) => kids.push(p(`${'ABCDE'[j]}. ${o}`, { indent: { left: 400, hanging: 300 }, keepNext: j < 4, after: 20 })));
});

const test = new Document({ styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  sections: [{ properties: { page }, footers: { default: footer('Zaliczenie z protetyki') }, children: kids }] });

// ---------- KEY ----------
const W = [900, 1100, 2000, 5600];
const cell = (t, w, o = {}) => new TableCell({ width: { size: w, type: WidthType.DXA },
  shading: o.fill ? { type: ShadingType.CLEAR, color: 'auto', fill: o.fill } : undefined,
  margins: { top: 60, bottom: 60, left: 100, right: 100 },
  children: [new Paragraph({ alignment: o.center ? AlignmentType.CENTER : AlignmentType.LEFT, children: [new TextRun({ text: t, bold: o.bold, size: 20, font: FONT })] })] });
const short = { [S1]: 'Retrakcja / wyciski', [S2]: 'Uzupełnienia tymczasowe', [S3]: 'Wkłady / licówki' };
const rows = [new TableRow({ tableHeader: true, children: ['Nr', 'Odp.', 'ID w bazie', 'Temat'].map((t, k) => cell(t, W[k], { bold: true, fill: 'D9E2F3', center: k < 2 })) })];
Q.forEach(([id, sec, , , key], i) => rows.push(new TableRow({ children: [
  cell(String(i + 1), W[0], { center: true }), cell(key.toUpperCase(), W[1], { center: true, bold: true }),
  cell(id.toUpperCase() + (LAURA.has(id) ? ' *' : ''), W[2]), cell(short[sec], W[3])] })));

const dist = {}; Q.forEach(q => dist[q[4]] = (dist[q[4]] || 0) + 1);
const keyDoc = new Document({ styles: { default: { document: { run: { font: FONT, size: 22 } } } },
  sections: [{ properties: { page }, footers: { default: footer('Klucz — zaliczenie z protetyki') }, children: [
    p('KLUCZ ODPOWIEDZI — ZALICZENIE Z PROTETYKI', { bold: true, size: 30, align: AlignmentType.CENTER, after: 80 }),
    p('Dokument dla prowadzącego — nie rozdawać studentom.', { italics: true, align: AlignmentType.CENTER, color: 'AA0000', after: 200 }),
    new Table({ width: { size: 9600, type: WidthType.DXA }, columnWidths: W, rows }),
    p('* pytania wskazane przez Laurę (11).', { italics: true, size: 18, before: 120 }),
    p('Rozkład odpowiedzi: ' + 'abcde'.split('').map(l => `${l.toUpperCase()} – ${dist[l] || 0}`).join(', ') + '.', { size: 18 }),
    p('Szybki klucz: ' + Q.map((q, i) => `${i + 1}${q[4].toUpperCase()}`).join(' '), { size: 18, before: 120 }),
  ] }] });

Promise.all([Packer.toBuffer(test), Packer.toBuffer(keyDoc)]).then(([a, b]) => {
  fs.writeFileSync('Zaliczenie_protetyka.docx', a);
  fs.writeFileSync('Zaliczenie_protetyka_KLUCZ.docx', b);
  console.log(JSON.stringify(dist));
});

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

Oba pliki wyglądają dobrze. Wysyłam.

**Claude shared: Zaliczenie_protetyka.docx, Zaliczenie_protetyka_KLUCZ.docx**

Gotowe: `Zaliczenie_protetyka.docx` (30 pytań z miejscem na imię, nazwisko, grupę i datę, bez ID) i `Zaliczenie_protetyka_KLUCZ.docx` (tabela z numerem, odpowiedzią, ID z bazy i tematem, pytania Laury oznaczone gwiazdką, na dole szybki klucz w jednej linijce).

**Jak to jest złożone**

- **Wszystkie 11 pytań Laury** są w środku, w niezmienionym brzmieniu.
- **19 dobrałem z Supabase**, głównie żeby zapełnić dziury. W liście Laury nie było nic o retrakcji ani o uzupełnieniach tymczasowych, za to wkładów i licówek było dużo.
- **Podział na bloki tematyczne:**
  - retrakcja i wyciski: 13 pytań
  - zabezpieczenie zęba, cementy tymczasowe i uzupełnienia tymczasowe: 6 pytań
  - wkłady i licówki: 11 pytań
- **Rozkład odpowiedzi:** A 5, B 8, C 6, D 5, E 6, czyli nie da się zgadywać jedną literą.
- **Duplikaty:** usunąłem jedno pytanie, które praktycznie podpowiadało odpowiedź na inne (dwa razy był ten sam fakt o silikonach kondensacyjnych polimeryzujących 2 tygodnie).

**Trzy rzeczy do sprawdzenia przez Laurę, zanim to rozda**

- **Nr 11 (PRO-13-045, kolejność wycisku pod wkład):** odpowiedź E to „2, 4, 1, 6, 3”. Brakuje w niej kroku 5 (wycięcie podcieni), a pozostałe opcje mają po 6 elementów. Klucz pochodzi od katedry, więc go nie ruszałem, ale student może to zakwestionować.
- **Nr 22 (PRO-12-040):** licówka na ząb martwy jest uznana za wskazanie (klucz E, „1 i 5”). Zgadza się to z podręcznikiem przy przebarwionym zębie po endo, ale jest to dyskusyjne.
- **Nr 12 i 13 (PRO-08-012, PRO-11-013, odruch wymiotny przy wycisku całkowitym):** to wybór Laury, ale tematycznie dotyczą protez ruchomych, a nie stałych. Wstawiłem je do bloku o wyciskach, żeby nie odstawały.

[attachment: questions.js]

[attachment: build.js]

## Human

wszystkie pytania wziete z bazy?

## Assistant

Tak, wszystkie 30 są z bazy, żadnego nie napisałem sam. Każde ma w kluczu swoje ID z Supabase.

- **11 od Laury:** po ID, które podałeś.
- **19 dobranych:** wyszukane w tabeli `questions` po słowach kluczowych z tematów (retrakcja, nić retrakcyjna, masy wyciskowe, tymczasowe, cement, wkład, licówka). Większość jest z PRO-11/12/13/23/26, a trzy z innych przedmiotów:
  - PER-14-012 i PER-14-019 (perio): nić retrakcyjna, uzupełnienia tymczasowe
  - ZAC-18-028 (zachowawcza): nić retrakcyjna

Treść merytoryczna i klucze są 1:1 z bazy. Zmieniłem tylko kosmetykę w trzech pytaniach:

- **ZAC-18-028:** odpowiedzi zaczynały się wielką literą i kończyły kropką, ujednoliciłem je do stylu reszty.
- **PRO-13-041:** poprawiona literówka „koronowokorzeniowego” → „koronowo-korzeniowego”.
- **PRO-26-013:** dwukropek na końcu pytania zamieniłem na pytajnik, bo to pytanie zaczyna się od „Która cecha…”.
