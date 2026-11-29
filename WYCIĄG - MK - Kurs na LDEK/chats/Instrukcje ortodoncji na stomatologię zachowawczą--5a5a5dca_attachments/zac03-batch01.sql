-- ============================================================
-- BATCH: e_zac_2026/1 · ZAC-03
-- 12 pytań · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ZAC-03 (12 pytań) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ZAC-03'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Który moduł programu do całościowej obsługi praktyki stomatologicznej odpowiada za obliczanie dawek leków i drukowanie recept?$S$, $S$[{"id": "a", "text": "moduł finansowy"}, {"id": "b", "text": "moduł statystyczny"}, {"id": "c", "text": "baza leków"}, {"id": "d", "text": "karta leczenia"}, {"id": "e", "text": "moduł zdjęciowy"}]$S$, 'c', $E$Za obliczanie dawek leków i drukowanie recept odpowiada moduł **baza leków**, zawierający obszerną informację o dostępnych na rynku lekach. Moduł finansowy zajmuje się rachunkowością i rozliczeniami, a moduł statystyczny generuje zestawienia, np. liczby wykonanych koron. Karta leczenia zawiera plan leczenia i diagram zabiegów, a moduł zdjęciowy obsługuje źródła obrazu cyfrowego — żaden z nich nie odpowiada za dawkowanie leków.$E$),
    (2, $S$Prawidłowa kolejność etapów powstawania obrazu w systemie bezpośrednim radiografii cyfrowej to:$S$, $S$[{"id": "a", "text": "czujnik CCD → scyntylator → promienie X → impulsy elektryczne → obraz cyfrowy"}, {"id": "b", "text": "promienie X → czujnik CCD → scyntylator → fotony → obraz cyfrowy"}, {"id": "c", "text": "fotony → promienie X → scyntylator → czujnik CCD → obraz cyfrowy"}, {"id": "d", "text": "scyntylator → promienie X → fotony → czujnik CCD → obraz cyfrowy"}, {"id": "e", "text": "promienie X → scyntylator → fotony → czujnik CCD → obraz cyfrowy"}]$S$, 'e', $E$W systemie bezpośrednim **promienie X przechodzą przez scyntylator** i są zamieniane na **fotony**, które z kolei generują impulsy elektryczne w **czujniku CCD**, dając w efekcie obraz cyfrowy. Każda zamiana kolejności tych czterech etapów jest niezgodna z opisanym mechanizmem działania systemu. Zapamiętanie tej sekwencji ułatwia porównanie z systemem pośrednim, w którym rolę scyntylatora pełni płytka z fosforem magazynującym.$E$),
    (3, $S$Który system radiografii cyfrowej wykorzystuje jako detektor promieniowania RTG płytkę z fosforem magazynującym, gwarantującą wykonanie 5 tysięcy ekspozycji?$S$, $S$[{"id": "a", "text": "Digora"}, {"id": "b", "text": "Sens-A-Rey"}, {"id": "c", "text": "Sidexis"}, {"id": "d", "text": "Visualix"}, {"id": "e", "text": "RSV"}]$S$, 'a', $E$**Digora** należy do systemu pośredniego, w którym detektorem jest płytka z fosforem magazynującym energię promieni X, gwarantująca wykonanie 5 tysięcy ekspozycji na płytkę. Sens-A-Rey, Sidexis, Visualix i RSV to natomiast realne nazwy systemów opisywane, ale należące do **systemu bezpośredniego**, opartego na kamerze z czujnikiem CCD umieszczanej w jamie ustnej pacjenta. Rozróżnienie tych dwóch systemów decyduje m.in. o ryzyku finansowym związanym z uszkodzeniem detektora.$E$),
    (4, $S$Oceń poprawność stwierdzeń dotyczących wymiany informacji za pośrednictwem internetu w stomatologii:

1) Poczta elektroniczna jest najwolniejszą formą komunikacji pośredniej dostępnej w internecie.
2) Grupy dyskusyjne wymagają zgody wszystkich pozostałych członków grupy na dołączenie nowego uczestnika.
3) Moderator grupy dyskusyjnej może ograniczyć członka grupy wyłącznie do biernego przysłuchiwania się dyskusji.
4) Uczestnictwo w grupach dyskusyjnych stanowi wirtualną alternatywę dla czasochłonnych konferencji i spotkań.
5) System WWW powstał wyłącznie w celach komercyjnych, bez założeń edukacyjnych czy informacyjnych.$S$, $S$[{"id": "a", "text": "tylko 4"}, {"id": "b", "text": "3 i 4"}, {"id": "c", "text": "3 i 5"}, {"id": "d", "text": "1, 2, 3 i 5"}, {"id": "e", "text": "4 i 5"}]$S$, 'b', $E$Moderator grupy dyskusyjnej może przyznać członkowi **bierny mandat**, ograniczający go wyłącznie do przysłuchiwania się dyskusji, a samo uczestnictwo w grupach dyskusyjnych stanowi **wirtualną alternatywę dla czasochłonnych konferencji i spotkań**. Poczta elektroniczna jest opisana jako najszybsza, a nie najwolniejsza forma komunikacji niebezpośredniej. Dołączenie do grupy dyskusyjnej wymaga wpisania na listę nadzorowaną przez moderatora, a nie zgody wszystkich pozostałych członków, a system WWW powstał w celu globalnej wymiany i udostępnienia informacji, nie wyłącznie w celach komercyjnych.$E$),
    (5, $S$Współczesna kamera wewnątrzustna, zgodnie z wymaganiami ergonomicznymi opisanymi, nie musi:$S$, $S$[{"id": "a", "text": "oferować wysokiej rozdzielczości obrazu"}, {"id": "b", "text": "automatycznie ustawiać ostrość i parametry oświetlenia"}, {"id": "c", "text": "oferować szerokiego kąta widzenia"}, {"id": "d", "text": "być obsługiwana wyłącznie oburącz"}, {"id": "e", "text": "mieć funkcji zoom i stop-klatki"}]$S$, 'd', $E$Ze względów ergonomicznych materiał wymaga, by kamerę wewnątrzustną **można było obsługiwać tylko jedną ręką** — obsługa oburącz nie jest wymogiem, lecz jego przeciwieństwem. Pozostałe cechy — wysoka rozdzielczość, automatyczne ustawianie ostrości i parametrów oświetlenia, szeroki kąt widzenia oraz funkcje zoom i stop-klatki — są wprost wymienione jako oczekiwane od współczesnej kamery. Wymóg obsługi jedną ręką wynika z konieczności swobodnego operowania kamerą przy jednoczesnym wykonywaniu innych czynności w jamie ustnej pacjenta.$E$),
    (6, $S$Oceń poprawność stwierdzeń dotyczących urządzeń wykorzystywanych w komputerowej analizie sygnału w stomatologii:

1) Diagnodent jest przykładem urządzenia wykorzystywanego w diagnostyce próchnicy.
2) Periotest służy do pomiaru głębokości kieszonek dziąsłowych.
3) Wszystkie urządzenia stosowane w cyfrowej analizie sygnału w stomatologii mają możliwość przechowywania danych i typowy interfejs komputera.
4) VITA Easyshade służy do dynamicznego pomiaru ruchomości zębów.
5) T-scan jest przykładem urządzenia wykorzystywanego w analizie warunków zgryzowych.$S$, $S$[{"id": "a", "text": "1 i 5"}, {"id": "b", "text": "żadne z wymienionych"}, {"id": "c", "text": "1 i 2"}, {"id": "d", "text": "3, 4 i 5"}, {"id": "e", "text": "2 i 5"}]$S$, 'a', $E$**Diagnodent** jest wprost wymieniony jako przykład urządzenia do diagnostyki próchnicy, a **T-scan** — jako urządzenie do analizy warunków zgryzowych. Periotest służy w rzeczywistości do dynamicznego pomiaru ruchomości zębów, nie do pomiaru głębokości kieszonek — tę funkcję pełnią Florida, Peri-Probe i Jeffcoat. VITA Easyshade to urządzenie do automatycznej rejestracji koloru zębów, a nie do pomiaru ruchomości. Materiał wprost zastrzega też, że proste urządzenia tego typu nie mają możliwości przechowywania danych ani typowego interfejsu komputera — nie jest to więc cecha uniwersalna.$E$),
    (7, $S$Oceń poprawność stwierdzeń dotyczących korzyści z rejestracji obrazu w praktyce stomatologicznej:

1) Tworzenie dokumentacji fotograficznej obejmuje rejestrację stanu początkowego, etapów leczenia oraz osiągniętych wyników.
2) Zdjęcia fotograficzne nie mają żadnego znaczenia w przypadku sporów prawnych.
3) Zdjęcia stanowią nieocenioną pomoc w kontaktach z NFZ i towarzystwami ubezpieczeniowymi.
4) Zdjęcia ułatwiają komunikację z laboratorium stomatologicznym poprzez rejestrację sytuacji w jamie ustnej pacjenta.
5) Analiza zdjęć własnych przypadków pozwala na monitorowanie umiejętności i jakości pracy lekarza.$S$, $S$[{"id": "a", "text": "1, 2, 3 i 5"}, {"id": "b", "text": "1, 3, 4 i 5"}, {"id": "c", "text": "2, 3, 4 i 5"}, {"id": "d", "text": "tylko 2"}, {"id": "e", "text": "3, 4 i 5"}]$S$, 'b', $E$Do korzyści rejestracji obrazu **tworzenie dokumentacji fotograficznej** obejmującej stan początkowy i etapy leczenia, pomoc zdjęć w kontaktach z **NFZ i towarzystwami ubezpieczeniowymi**, ułatwienie komunikacji z **laboratorium stomatologicznym** oraz możliwość **monitorowania umiejętności** lekarza przez analizę własnych przypadków. Te cztery zastosowania obejmują więc zarówno dokumentację kliniczną, jak i komunikację z podmiotami zewnętrznymi oraz samoocenę pracy lekarza. Jedynym fałszywym stwierdzeniem jest to o braku znaczenia zdjęć w sporach prawnych — znane są wprost przeciwną informację, że zdjęcia są w takich sytuacjach niezwykle przydatne.$E$),
    (8, $S$Który system CAD/CAM wykorzystuje odwzorowanie mechaniczne pola zabiegowego za pomocą stalowego próbnika, możliwe wyłącznie na modelach?$S$, $S$[{"id": "a", "text": "Cerec"}, {"id": "b", "text": "DentiCAD"}, {"id": "c", "text": "Sopha"}, {"id": "d", "text": "Syrinx, system wykorzystywany w ortodoncji do wytwarzania elementów aparatów stałych w postaci indywidualnie dogiętych w trzech płaszczyznach łuków ortodontycznych, całkowicie odrębny od systemów opartych na odwzorowaniu pola zabiegowego metodą optyczną lub mechaniczną"}, {"id": "e", "text": "Cicero"}]$S$, 'b', $E$**DentiCAD**, obok Digitalizing Computers System, wykorzystuje odwzorowanie mechaniczne wykonywane stalowym próbnikiem — dokładniejsze od optycznego, ale możliwe tylko na modelach, nie bezpośrednio w jamie ustnej. Cerec, Sopha i Cicero to natomiast systemy oparte na odwzorowaniu **optycznym**, wykorzystujące kamerę CCD i laserową triangulację. Syrinx w ogóle nie należy do tej kategorii systemów — służy do zupełnie innego celu, czyli wytwarzania łuków ortodontycznych.$E$),
    (9, $S$Który termin, opisuje usługę internetową pozwalającą na skopiowanie programów medycznych zgromadzonych w bazach oprogramowania na całym świecie w celu ich instalacji na własnym komputerze?$S$, $S$[{"id": "a", "text": "ftp (file transfer protocol)"}, {"id": "b", "text": "WWW (World Wide Web)"}, {"id": "c", "text": "e-mail (electronic mail)"}, {"id": "d", "text": "usenet news"}, {"id": "e", "text": "teleradiologia, usługa umożliwiająca przesyłanie i konsultowanie wyników badań radiologicznych w formie obrazów cyfrowych między specjalistami, szczególnie przydatna lekarzom pracującym z dala od ośrodków akademickich"}]$S$, 'a', $E$Kopiowanie programów medycznych zgromadzonych w bazach oprogramowania na całym świecie, w celu ich instalacji na własnym komputerze, umożliwia usługa **ftp**. WWW służy do pozyskiwania informacji za pośrednictwem stron internetowych, e-mail do wymiany informacji z pojedynczymi użytkownikami, a usenet news do wymiany informacji z grupą osób. Teleradiologia to z kolei usługa konsultacji medycznych związana z przesyłaniem wyników badań radiologicznych, niezwiązana z kopiowaniem oprogramowania.$E$),
    (10, $S$Oceń poprawność stwierdzeń dotyczących korzyści radiografii cyfrowej opisywanych:

1) Radiografia cyfrowa wymaga tradycyjnej obróbki chemicznej filmu RTG w celu uzyskania ostatecznego obrazu.
2) Radiografia cyfrowa umożliwia natychmiastowy dynamiczny obraz na ekranie monitora.
3) Radiografia cyfrowa pozwala na obniżenie dawki promieniowania w porównaniu z tradycyjną metodą.
4) Radiografia cyfrowa umożliwia łatwe i szybkie przesyłanie obrazu do różnych miejsc dzięki teleradiologii.
5) Radiografia cyfrowa umożliwia komputerową analizę obrazu, w tym wzmocnienie kontrastu i pomiary gęstości optycznej.$S$, $S$[{"id": "a", "text": "1, 3, 4 i 5"}, {"id": "b", "text": "1, 2, 4 i 5"}, {"id": "c", "text": "2 i 4"}, {"id": "d", "text": "2, 3, 4 i 5"}, {"id": "e", "text": "2, 3 i 5"}]$S$, 'd', $E$Radiografia cyfrowa oferuje wprost opisywane korzyści: **natychmiastowy dynamiczny obraz** na ekranie monitora, **obniżenie dawki promieniowania**, łatwe przesyłanie obrazu dzięki teleradiologii oraz szerokie możliwości **komputerowej analizy obrazu**, w tym wzmocnienie kontrastu i pomiary gęstości optycznej. Te cztery korzyści dotyczą więc zarówno samego procesu diagnostycznego, jak i późniejszego przetwarzania i przesyłania uzyskanego obrazu. Jedynym fałszywym stwierdzeniem jest to o konieczności tradycyjnej obróbki chemicznej filmu — wymienia się **eliminację tradycyjnego filmu RTG i związanej z nim obróbki chemicznej** jako jedną z korzyści tej metody.$E$),
    (11, $S$Lekarz chce podczas wizyty natychmiast pokazać pacjentowi na monitorze dynamiczny obraz pola zabiegowego, w tym rozmieszczenie ujść kanałów w dnie komory zębowej, zatrzymując obraz w wybranym momencie zabiegu. Najodpowiedniejszym narzędziem do tego celu jest:$S$, $S$[{"id": "a", "text": "aparat cyfrowy wyposażony w czujnik CCD i elektroniczną kartę pamięci"}, {"id": "b", "text": "radiowizjografia wykorzystująca system pośredni z płytką fosforową"}, {"id": "c", "text": "kamera wewnątrzustna wykorzystująca funkcję stop-klatki do zatrzymania obrazu"}, {"id": "d", "text": "program typu CAD wykorzystywany do projektowania uzupełnień protetycznych"}, {"id": "e", "text": "system Syrinx wykorzystywany do wytwarzania łuków ortodontycznych, wymagający wcześniejszego trójwymiarowego zaprojektowania kształtu na podstawie zeskanowanego modelu pacjenta, a następnie komputerowo sterowanego dogięcia drutu w trzech płaszczyznach przestrzennych"}]$S$, 'c', $E$Funkcja **stop-klatki** kamery wewnątrzustnej umożliwia zatrzymanie na monitorze obrazu pola zabiegowego, np. rozmieszczenia ujść kanałów w dnie komory zębowej, tworząc przewodnik w dalszym leczeniu — to jedyne narzędzie spełniające wszystkie warunki opisane w winietce. Aparat cyfrowy rejestruje obraz statyczny, a nie dynamiczny obraz zabiegu w czasie rzeczywistym. Radiowizjografia dostarcza obrazu rentgenowskiego struktur wewnętrznych, nie bieżącego podglądu pola zabiegowego, a program CAD i system Syrinx służą do projektowania i wytwarzania uzupełnień, nie do rejestracji obrazu podczas zabiegu.$E$),
    (12, $S$Lekarz planuje wykonanie uzupełnienia protetycznego metodą CAD/CAM i chce zeskanować pole zabiegowe bezpośrednio w jamie ustnej pacjenta, bez pobierania wycisku i bez przenoszenia pracy na model. Warunek ten spełnia:$S$, $S$[{"id": "a", "text": "odwzorowanie mechaniczne stalowym próbnikiem, możliwe tylko na modelach"}, {"id": "b", "text": "system DentiCAD, wykorzystujący odwzorowanie mechaniczne"}, {"id": "c", "text": "system Digitalizing Computers System, dokładniejszy od metod optycznych, ale ograniczony do pracy na modelach gipsowych"}, {"id": "d", "text": "system Syrinx, służący do wytwarzania indywidualnie dogiętych łuków ortodontycznych"}, {"id": "e", "text": "odwzorowanie optyczne kamerą CCD i laserową triangulacją, umożliwiające wewnątrzustne skanowanie pola zabiegowego"}]$S$, 'e', $E$Wśród metod CAD/CAM tylko **odwzorowanie optyczne** za pomocą kamery CCD i laserowej triangulacji umożliwia, dzięki skróceniu czasu naświetlania, **wewnątrzustne skanowanie pola zabiegowego** — bez pobierania wycisku i pracy na modelu. Odwzorowanie mechaniczne stalowym próbnikiem, w tym systemy DentiCAD i DCS, jest z kolei możliwe wyłącznie na modelach, co wprost przeczy warunkowi z winietki. System Syrinx nie dotyczy w ogóle odwzorowania pola zabiegowego dla uzupełnień protetycznych — służy do wytwarzania łuków ortodontycznych.$E$)
)
INSERT INTO public.questions
  (id, topic_id, text, options, correct_option_id, explanation,
   question_type, batch_label)
SELECT
  'zac-03-' || LPAD((baza.n + ROW_NUMBER() OVER (ORDER BY nowe.ord))::text, 3, '0'),
  'ZAC-03',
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
     WHERE topic_id IN ('ZAC-03')
     GROUP BY topic_id
  ) sub
 WHERE t.id = sub.topic_id;

COMMIT;
