-- ============================================================
-- BATCH: e_zac_2026/2 · ZAC-09
-- 21 pytań · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ZAC-09 (21 pytań) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ZAC-09'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Wybór wskaźnika higieny jamy ustnej stosowanego rutynowo podczas kontrolnych
wizyt pacjenta wynika przede wszystkim z zależności między:$S$, $S$[{"id": "a", "text": "czasochłonnością pomiaru a dokładnością uzyskanego wyniku, przez co im dokładniejszy wskaźnik, tym częściej stosuje się go rutynowo w codziennej praktyce"}, {"id": "b", "text": "liczbą ocenianych powierzchni zęba a stopniem zabarwienia płytki nazębnej po zastosowaniu roztworu wybarwiającego"}, {"id": "c", "text": "czasochłonnością badania a możliwością jego rutynowego wykorzystania w codziennej praktyce stomatologicznej"}, {"id": "d", "text": "rodzajem zastosowanego przyboru higienicznego a skutecznością usuwania kamienia poddziąsłowego"}, {"id": "e", "text": "wiekiem pacjenta a stężeniem fluorku zawartego w zalecanej mu paście do zębów"}]$S$, 'c', $E$Wskaźniki **OHI** i **Pl.I** są dokładne, ale zbyt **czasochłonne** na potrzeby
codziennej kontroli, dlatego w rutynowej praktyce częściej stosuje się
prostszy i szybszy wskaźnik **API**. Decydująca jest więc czasochłonność
badania, nie sama jego dokładność — dokładniejsze wskaźniki (OHI, Pl.I) są
stosowane **rzadziej**, a nie częściej, właśnie dlatego, że ich wykonanie
zajmuje więcej czasu. Zależność ta nie dotyczy natomiast liczby ocenianych
powierzchni, rodzaju przyboru higienicznego czy wieku pacjenta — te
czynniki wpływają na dobór metody szczotkowania lub stężenia past, nie zaś
na wybór samego narzędzia kontrolnego służącego do oceny higieny.$E$),
    (2, $S$Oceń poprawność stwierdzeń dotyczących wskaźnika higieny jamy ustnej (OHI)
według Greena i Vermilliona:

1) Wskaźnik OHI stanowi sumę wskaźnika osadu (DI) i wskaźnika kamienia (CI).
2) Wartości cząstkowe wskaźnika mieszczą się w zakresie od 0 do 3, a łączna wartość wskaźnika higieny — od 0 do 6.
3) Ocena w uproszczonej wersji OHI-S obejmuje, oprócz powierzchni policzkowych, językowych i wargowych, także powierzchnie styczne badanych zębów.
4) W górnych zębach trzonowych ocenie podlegają powierzchnie policzkowe, w dolnych — językowe, a w siekaczach — powierzchnie wargowe.
5) Wynikiem badania wskaźnikiem OHI jest pojedyncza wartość uzyskana z przestrzeni między dwoma sąsiadującymi zębami.$S$, $S$[{"id": "a", "text": "1, 4 i 5"}, {"id": "b", "text": "2, 4 i 5"}, {"id": "c", "text": "2 i 5"}, {"id": "d", "text": "1, 2, 3 i 4"}, {"id": "e", "text": "1, 2 i 4"}]$S$, 'e', $E$Wskaźnik **OHI** według Greena i Vermilliona jest sumą wskaźnika osadu
(**DI**) i wskaźnika kamienia (**CI**), a jego wartości cząstkowe mieszczą
się w przedziale od zera do trzech punktów, dając łączny wynik od zera do
sześciu punktów. Ocena obejmuje ustalone powierzchnie sześciu zębów —
policzkowe w górnych trzonowcach, językowe w dolnych trzonowcach i wargowe w
siekaczach — jednak **bez powierzchni stycznych**, które uwzględnia dopiero
inny wskaźnik płytki nazębnej. Pojedyncza wartość liczona z przestrzeni
między dwoma sąsiednimi zębami jest z kolei cechą zupełnie innej metody
pomiarowej, opartej na ocenie samych przestrzeni międzyzębowych.$E$),
    (3, $S$Oceń poprawność stwierdzeń dotyczących wskaźnika płytki bakteryjnej (Pl.I)
według Silness i Löe:

1) Pl.I ocenia grubość płytki bakteryjnej w okolicy szyjki zęba na czterech powierzchniach: policzkowej lub wargowej, językowej, przyśrodkowej i odśrodkowej.
2) Wartość 0 w skali Pl.I oznacza brak płytki bakteryjnej.
3) Wartość 1 oznacza cienką warstwę płytki wykrywalną zgłębnikiem, ale niewidoczną gołym okiem.
4) Wartości uzyskane ze wszystkich powierzchni zęba sumuje się i dzieli przez sześć.
5) Wskaźnik Pl.I ocenia wyłącznie obecność płytki w przestrzeniach międzyzębowych.$S$, $S$[{"id": "a", "text": "1, 2 i 3"}, {"id": "b", "text": "2, 3 i 4"}, {"id": "c", "text": "1 i 4"}, {"id": "d", "text": "tylko 3"}, {"id": "e", "text": "1, 3 i 5"}]$S$, 'a', $E$Wskaźnik **Pl.I** według Silness i Löe rzeczywiście ocenia grubość płytki
bakteryjnej przy szyjce zęba na czterech powierzchniach — wargowej lub
policzkowej, językowej, przyśrodkowej i odśrodkowej — przyznając 0 punktów
przy braku płytki i 1 punkt, gdy cienka warstwa jest wykrywalna tylko
zgłębnikiem. Uzyskane wartości sumuje się i dzieli przez **cztery**, a nie
przez sześć, co odróżnia go od wskaźnika OHI liczonego z sześciu zębów.
Ocena wyłącznie przestrzeni międzyzębowych to z kolei cecha innego
narzędzia — wskaźnika API.$E$),
    (4, $S$Oceń poprawność stwierdzeń dotyczących aproksymalnego wskaźnika płytki
nazębnej (API) według Langego:

1) Wskaźnik API polega na rejestrowaniu obecności płytki nazębnej w przestrzeniach międzyzębowych.
2) Wartości wskaźnika API mieszczące się w przedziale 100–70% świadczą o właściwej higienie jamy ustnej.
3) Wartości wskaźnika API poniżej 25% wymagają poprawy poziomu higieny jamy ustnej pacjenta.
4) Skuteczną higienę jamy ustnej uznaje się za osiągniętą przy wartości wskaźnika API powyżej 35%.
5) Praktyczna modyfikacja pomiaru wskaźnika API wymaga zbadania 10–12 przestrzeni międzyzębowych, koniecznie między zębami trzonowymi.$S$, $S$[{"id": "a", "text": "tylko 2"}, {"id": "b", "text": "1 i 5"}, {"id": "c", "text": "4 i 5"}, {"id": "d", "text": "3 i 5"}, {"id": "e", "text": "1, 3 i 5"}]$S$, 'b', $E$Wskaźnik **API** rzeczywiście polega na rejestrowaniu samej **obecności**
płytki nazębnej w przestrzeniach międzyzębowych, a jego praktyczna,
zmodyfikowana wersja wymaga zbadania **10–12** takich przestrzeni,
koniecznie między zębami trzonowymi. Wartości 100–70% świadczą o
niewłaściwej higienie, nie o właściwej, a wynik poniżej 25% oznacza higienę
optymalną i nie wymaga poprawy — poprawy wymaga dopiero zakres 70–40%.
Granicą skutecznej higieny jest wynik **poniżej 35%**, a nie powyżej tej
wartości.$E$),
    (5, $S$Pacjentka po wykonaniu mostu protetycznego zgłasza trudności w oczyszczeniu
dodziąsłowej powierzchni przęsła mostu, a dodatkowo ma bardzo wąskie
przestrzenie międzyzębowe, w których nie mieści się żadna szczoteczka
międzyzębowa. Najbardziej odpowiednim przyborem higienicznym w tej sytuacji
będzie:$S$, $S$[{"id": "a", "text": "szczoteczka międzyzębowa jednopęczkowa, zalecana do oczyszczania niedostępnych miejsc pod przęsłami mostów i w okolicy nieprawidłowo ustawionych zębów"}, {"id": "b", "text": "szczoteczka międzyzębowa „buteleczkowa„, szczególnie skuteczna w przypadku bardzo szerokich przestrzeni międzyzębowych"}, {"id": "c", "text": "nitka Super Floss, czyli nitka z miękką gąbeczką czyszczącą, szczególnie przydatna do oczyszczania dodziąsłowej powierzchni przęseł mostu"}, {"id": "d", "text": "zwykła wykałaczka o trójkątnym przekroju, stosowana ostrożnie w miejscach, gdzie brodawki dziąsłowe nie wypełniają przestrzeni międzyzębowych"}, {"id": "e", "text": "zwykła nitka dentystyczna, bez gąbeczki czyszczącej, przesuwana ostrożnie w kierunku pionowym, a nie poziomym, aby nie uszkodzić przyczepu nabłonkowego ani łącznotkankowego brodawek międzyzębowych"}]$S$, 'c', $E$Do oczyszczenia **dodziąsłowej powierzchni przęsła mostu** przy jednocześnie
bardzo wąskich przestrzeniach międzyzębowych najlepiej nadaje się **Super
Floss** — odmiana nitki z miękką gąbeczką czyszczącą stworzona właśnie do
tego zadania. Szczoteczki międzyzębowe, „buteleczkowa„ i jednopęczkowa, w
tym wypadku odpadają, bo obie wymagają choćby minimalnej przestrzeni między
zębami, której tu brakuje. Wykałaczka nie rozwiązuje problemu powierzchni
pod przęsłem, a zwykła nitka bez gąbeczki, mimo prawidłowo opisanej techniki
pionowego przesuwania, nie ma właściwości czyszczących potrzebnych właśnie
pod mostem.$E$),
    (6, $S$Nieprawidłowym stwierdzeniem dotyczącym kolonizacji bakteryjnej powierzchni
grzbietowej języka jest to, że:$S$, $S$[{"id": "a", "text": "do jednej komórki nabłonka w innych rejonach jamy ustnej przyczepia się średnio ok. 50 bakterii"}, {"id": "b", "text": "do pojedynczej komórki nabłonkowej na grzbiecie języka może przyczepić się ok. 100 bakterii"}, {"id": "c", "text": "do jednej komórki nabłonka w innych rejonach jamy ustnej przyczepia się ok. 25 bakterii"}, {"id": "d", "text": "nieregularna budowa morfologiczna grzbietu języka, z licznymi szczelinami i kryptami, chroni bakterie przed wymywaniem przez ślinę"}, {"id": "e", "text": "niskie stężenie tlenu na grzbiecie języka sprzyja rozwojowi bakterii beztlenowych"}]$S$, 'a', $E$Do pojedynczej komórki nabłonkowej grzbietu języka przyczepia się
rzeczywiście ok. **100 bakterii**, natomiast do komórki nabłonka w innych
rejonach jamy ustnej — tylko ok. **25 bakterii**, a nie 50. Ta różnica
wynika z nieregularnej budowy grzbietu języka, pełnej szczelin, krypt i
brodawek, które chronią drobnoustroje przed wymywaniem przez ślinę. Niskie
stężenie tlenu w tych zagłębieniach dodatkowo sprzyja rozwojowi bakterii
beztlenowych, co razem tłumaczy wyjątkowo wysoką kolonizację bakteryjną tej
powierzchni.$E$),
    (7, $S$Oceń poprawność stwierdzeń dotyczących zasad dietetycznych w profilaktyce
próchnicy:

1) Ze względu na dużą podaż słodyczy i słodkich napojów na rynku celowe jest szerokie informowanie pacjentów o ich szkodliwości wraz z promocją sposobów zmniejszania niekorzystnego wpływu.
2) Skutecznym sposobem ograniczenia szkodliwego wpływu słodyczy jest upowszechnienie skandynawskiego modelu „słodkich sobót„ dla dzieci i młodzieży zamiast codziennego ich spożywania.
3) Spożywanie słodyczy i słodkich napojów między posiłkami jest zalecane, o ile bezpośrednio po nich umyje się zęby.
4) W jadłospisie powinny przeważać pokarmy twarde, ziarniste, nawet włókniste, w tym świeże owoce i warzywa.
5) Żucie gumy, najlepiej z ksylitolem, sorbitolem lub fluorkiem, przez 10–20 minut po posiłku jest skutecznym sposobem zapobiegania próchnicy.$S$, $S$[{"id": "a", "text": "1, 2, 3 i 4"}, {"id": "b", "text": "2, 3, 4 i 5"}, {"id": "c", "text": "1 i 3"}, {"id": "d", "text": "1, 2, 4 i 5"}, {"id": "e", "text": "wszystkie wymienione"}]$S$, 'd', $E$Zasady dietetyczne profilaktyki próchnicy obejmują rzeczywiście szerokie
**informowanie** pacjentów o szkodliwości słodyczy z promocją sposobów
zmniejszania tego wpływu oraz upowszechnianie skandynawskiego modelu
**„słodkich sobót„** zamiast codziennego spożywania. Prawdziwe jest też
zalecenie przewagi pokarmów **twardych, ziarnistych i włóknistych** w
jadłospisie oraz żucia gumy z ksylitolem przez **10–20 minut** po posiłku.
Fałszywe jest natomiast spożywanie słodyczy między posiłkami nawet pod
warunkiem mycia zębów — to szkodliwe przyzwyczajenie należy zwalczać,
ograniczając słodycze najwyżej do deseru spożywanego bezpośrednio po głównym
posiłku.$E$),
    (8, $S$Oceń poprawność stwierdzeń dotyczących mechanizmów profilaktycznego
działania fluoru:

1) Fluor bezpośrednio niszczy błonę komórkową bakterii próchnicotwórczych na drodze litycznej, zabijając je natychmiast po kontakcie.
2) Drobne uszkodzenia szkliwa mogą przy dostarczeniu fluorków z zewnątrz ulec powtórnej mineralizacji.
3) Enzym enolaza, odgrywający ważną rolę w przemianie węglowodanów, jest hamowany przez fluor.
4) Fluor utrudnia transport glukozy przez błonę komórkową bakterii kwasotwórczych.
5) Jony fluoru, wykazujące silne powinowactwo do wapnia, reagują z hydroksyapatytami szkliwa, wchodząc w miejsce jonów wodorotlenowych.$S$, $S$[{"id": "a", "text": "2, 3, 4 i 5"}, {"id": "b", "text": "1, 2, 4 i 5"}, {"id": "c", "text": "2 i 3"}, {"id": "d", "text": "1, 2, 3 i 4"}, {"id": "e", "text": "tylko 3"}]$S$, 'a', $E$Wśród mechanizmów profilaktycznego działania fluoru rzeczywiście opisuje
się remineralizację drobnych uszkodzeń szkliwa, hamowanie enzymu
**enolazy** uczestniczącego w przemianie węglowodanów, utrudnianie
transportu glukozy przez błonę komórkową bakterii kwasotwórczych oraz
tworzenie **fluoroapatytu** w miejsce jonów wodorotlenowych szkliwa.
Bezpośrednie, lityczne niszczenie błony komórkowej bakterii nie jest wśród
tych mechanizmów wymieniane — fluor działa raczej pośrednio, ograniczając
aktywność enzymatyczną i transport substratów niezbędnych do wytwarzania
kwasów. Prawdopodobne jest przy tym współdziałanie wszystkich czterech
rzeczywistych mechanizmów jednocześnie.$E$),
    (9, $S$Który z poniższych opisów poprawnie oddaje zależność między kierunkiem
przesuwania nitki dentystycznej w przestrzeni międzyzębowej a ryzykiem
uszkodzenia przyczepu nabłonkowego dziąsła?$S$, $S$[{"id": "a", "text": "przesuwanie nitki w kierunku poziomym, a nie pionowym, chroni przyczep nabłonkowy i łącznotkankowy przed przecięciem"}, {"id": "b", "text": "kierunek przesuwania nitki nie ma znaczenia dla stanu przyczepu nabłonkowego, liczy się tylko częstotliwość zabiegu"}, {"id": "c", "text": "przesuwanie nitki w dowolnym kierunku jest bezpieczne, o ile pacjent stosuje nitki z dodatkiem fluoru lub chlorheksydyny"}, {"id": "d", "text": "przesuwanie nitki w kierunku pionowym, a nie poziomym, chroni przyczep nabłonkowy i łącznotkankowy przed przecięciem"}, {"id": "e", "text": "przesuwanie nitki w kierunku pionowym jest zalecane wyłącznie u pacjentów z brodawkami dziąsłowymi wypełniającymi przestrzenie międzyzębowe, natomiast przy zanikniętych brodawkach kierunek przesuwania nitki nie ma znaczenia dla ryzyka uszkodzenia tkanek przyzębia"}]$S$, 'd', $E$Nitkę dentystyczną należy przesuwać między zębami w kierunku **pionowym**,
a nie poziomym, by nie przeciąć przyczepu nabłonkowego, a nawet
łącznotkankowego. Kierunek ruchu ma więc bezpośrednie znaczenie kliniczne,
niezależnie od częstotliwości zabiegu czy dodatku fluoru lub chlorheksydyny
do samej nitki. Zasada ta obowiązuje zarówno przy zachowanych, jak i przy
zanikniętych brodawkach międzyzębowych, więc ograniczanie jej wyłącznie do
jednego z tych stanów jest nieuprawnione.$E$),
    (10, $S$Który z poniższych opisów poprawnie różnicuje wskaźnik płytki nazębnej
(Pl.I) od aproksymalnego wskaźnika płytki nazębnej (API)?$S$, $S$[{"id": "a", "text": "Pl.I i API to dwie nazwy tego samego wskaźnika higieny, stosowane zamiennie w zależności od kraju badania"}, {"id": "b", "text": "Pl.I rejestruje jedynie obecność lub brak płytki w przestrzeniach międzyzębowych, natomiast API ocenia grubość płytki w skali czterostopniowej"}, {"id": "c", "text": "Pl.I i API różnią się wyłącznie liczbą badanych zębów, przy identycznej metodzie oceny samej płytki nazębnej"}, {"id": "d", "text": "Pl.I i API są w istocie dwiema wersjami tego samego pomiaru — pierwsza przeznaczona do badań naukowych, druga do szybkiego stosowania w codziennej praktyce klinicznej, przy czym obie opierają się na identycznej trzystopniowej skali nasilenia płytki nazębnej"}, {"id": "e", "text": "Pl.I ocenia grubość płytki na czterech powierzchniach każdego zęba w skali od zera do trzech, natomiast API rejestruje jedynie obecność lub brak płytki w przestrzeniach międzyzębowych"}]$S$, 'e', $E$Wskaźnik **Pl.I** ocenia grubość płytki bakteryjnej na czterech
powierzchniach każdego zęba w skali od zera do trzech punktów, natomiast
**API** rejestruje jedynie obecność lub brak płytki w przestrzeniach
międzyzębowych, bez stopniowania jej ilości. To dwa odrębne narzędzia
pomiarowe, różniące się zarówno miejscem oceny, jak i skalą wyniku, a nie
warianty tego samego pomiaru pod inną nazwą czy w innym kraju. Przypisywanie
cech jednego wskaźnika drugiemu, na przykład binarnej oceny obecności
płytki wskaźnikowi Pl.I, prowadzi do błędnej interpretacji obu narzędzi.$E$),
    (11, $S$Prawidłowa kolejność interpretacji wartości wskaźnika API, od higieny
najgorszej do najlepszej, to:$S$, $S$[{"id": "a", "text": "70–40% (przeciętna) → 100–70% (niewłaściwa) → poniżej 25% (optymalna) → 39–25% (w miarę dobra)"}, {"id": "b", "text": "poniżej 25% (optymalna) → 39–25% (w miarę dobra) → 70–40% (przeciętna) → 100–70% (niewłaściwa)"}, {"id": "c", "text": "100–70% (niewłaściwa) → 70–40% (przeciętna) → 39–25% (w miarę dobra) → poniżej 25% (optymalna)"}, {"id": "d", "text": "39–25% (w miarę dobra) → 100–70% (niewłaściwa) → poniżej 25% (optymalna) → 70–40% (przeciętna)"}, {"id": "e", "text": "100–70% (niewłaściwa) → 39–25% (w miarę dobra) → 70–40% (przeciętna) → poniżej 25% (optymalna)"}]$S$, 'c', $E$Skala interpretacji wskaźnika API biegnie od wartości **100–70%**,
oznaczającej niewłaściwą higienę, przez **70–40%** — higienę przeciętną,
wymagającą poprawy — i **39–25%**, czyli higienę w miarę dobrą, aż do
wartości **poniżej 25%**, świadczącej o higienie optymalnej. Każda zamiana
kolejności tych czterech przedziałów, na przykład wstawienie skrajnych
wartości pośrodku sekwencji, zaburza rzeczywisty, malejący gradient
nasilenia płytki nazębnej. Zapamiętanie samych progów liczbowych bez ich
właściwej kolejności prowadzi do błędnej oceny stanu higieny pacjenta.$E$),
    (12, $S$Pacjent chce żuć gumę z ksylitolem po posiłkach w ramach profilaktyki
próchnicy, jednocześnie obawiając się biegunki przy nadmiernej dawce
ksylitolu. Bezpieczna i skuteczna liczba drażetek zawierających 1,2 g
ksylitolu każda, możliwa do żucia dziennie po posiłkach, wynosi:$S$, $S$[{"id": "a", "text": "1–2 drażetki dziennie — zbyt mała dawka, by osiągnąć realny efekt przeciwpróchnicowy"}, {"id": "b", "text": "10–15 drażetek dziennie — dawka wciąż bezpieczna, choć nieopisana wprost w zaleceniach dotyczących redukcji próchnicy"}, {"id": "c", "text": "2–3 drażetki dziennie, żute wyłącznie bezpośrednio przed snem"}, {"id": "d", "text": "dowolna liczba drażetek dziennie, o ile łączna dawka ksylitolu nie przekracza 1 g"}, {"id": "e", "text": "4–8 drażetek dziennie, żutych po posiłkach przez 5–10 minut"}]$S$, 'e', $E$Skuteczna dawka dzienna ksylitolu mieści się w przedziale **1–20 g**,
zwykle 5–10 g, a jedna drażetka opisanego typu zawiera **1,2 g** ksylitolu.
Można więc bezpiecznie żuć **4–8 drażetek dziennie** po posiłkach przez
5–10 minut, co daje 30–85% redukcję ryzyka próchnicy bez nadmiaru grożącego
biegunką. Mniejsze liczby drażetek nie zapewniają realnego efektu
profilaktycznego, a większe zbliżają się do dawek mogących wywołać
zaburzenia żołądkowo-jelitowe.$E$),
    (13, $S$Który z poniższych opisów poprawnie oddaje różnicę między stopniem 1 a
stopniem 2 w skali oceny osadu i kamienia wskaźnika OHI?$S$, $S$[{"id": "a", "text": "stopień 1 oznacza pokrycie więcej niż 1/3, ale nie mniej niż 2/3 powierzchni zęba, a stopień 2 — pokrycie do 1/3 powierzchni zęba"}, {"id": "b", "text": "stopień 1 oznacza pokrycie do 1/3 powierzchni zęba, a stopień 2 — pokrycie więcej niż 2/3 powierzchni zęba lub grube pasmo kamienia poddziąsłowego wokół szyjki zęba"}, {"id": "c", "text": "stopień 1 oznacza całkowity brak osadu lub kamienia, a stopień 2 — pokrycie do 1/3 powierzchni zęba"}, {"id": "d", "text": "stopień 1 oznacza pokrycie mniej niż połowy powierzchni zęba osadem lub kamieniem naddziąsłowym, a stopień 2 — pokrycie więcej niż połowy powierzchni zęba, niezależnie od obecności kamienia poddziąsłowego, przy czym granica połowy powierzchni jest umownym uproszczeniem stosowanym w praktyce klinicznej dla szybszej orientacyjnej oceny"}, {"id": "e", "text": "stopień 1 oznacza pokrycie do 1/3 powierzchni zęba, a stopień 2 — pokrycie więcej niż 1/3, ale nie mniej niż 2/3 powierzchni zęba lub pojedyncze pasmo kamienia poddziąsłowego"}]$S$, 'e', $E$W skali oceny osadu i kamienia wskaźnika OHI stopień **1** oznacza pokrycie
**do 1/3** powierzchni zęba, a stopień **2** — pokrycie **więcej niż 1/3,
ale nie mniej niż 2/3** powierzchni zęba, albo pojedyncze pasmo kamienia
poddziąsłowego. Zamiana tych progów miejscami, na przykład przypisanie
stopniowi 1 zakresu 2/3, prowadzi do przeszacowania stanu higieny
pacjenta. Stopień 3, obejmujący pokrycie powyżej 2/3 powierzchni lub grube
pasmo kamienia poddziąsłowego wokół szyjki zęba, jest kolejnym, jeszcze
wyższym progiem tej samej skali.$E$),
    (14, $S$Oceń poprawność stwierdzeń dotyczących wskaźnika nalotu języka (tongue
coating index – TCA):

1) Wskaźnik TCA ocenia nalot na czterech polach powierzchni grzbietowej języka.
2) Kryteria oceny TCA obejmują cztery stopnie nasilenia nalotu, od 0 do 3.
3) Autorem wskaźnika TCA jest Lange.
4) Wynikiem końcowym oceny TCA jest suma wartości nalotu ze wszystkich pól, a nie ich średnia.
5) Wskaźnik TCA ocenia grubość nalotu na powierzchni brzusznej (dolnej) języka.$S$, $S$[{"id": "a", "text": "tylko 2"}, {"id": "b", "text": "żadne z wymienionych"}, {"id": "c", "text": "3 i 4"}, {"id": "d", "text": "tylko 3"}, {"id": "e", "text": "1, 2, 3 i 5"}]$S$, 'b', $E$Wskaźnik nalotu języka (**TCA**) został opracowany przez **Winkela i
wsp.**, a nie przez Langego, i ocenia nalot na **sześciu polach (A–F)**
grzbietowej, a nie brzusznej powierzchni języka. Skala nasilenia nalotu
obejmuje **trzy stopnie (0–2)**, nie cztery, a wynikiem końcowym jest
**średnia**, a nie suma uzyskanych wartości. Żadne z proponowanych
stwierdzeń nie opisuje więc poprawnie konstrukcji tego wskaźnika.$E$),
    (15, $S$Nieprawidłową oceną zależności między wybarwieniem płytki nazębnej
roztworem wskaźnikowym a motywacją pacjenta do zabiegów higienicznych jest
stwierdzenie, że:$S$, $S$[{"id": "a", "text": "wybarwienie płytki nazębnej zniechęca pacjenta do dalszych zabiegów higienicznych zamiast zachęcać go do ich kontynuowania"}, {"id": "b", "text": "wybarwienie płytki nazębnej jest metodą bardziej zrozumiałą dla pacjenta niż samo podanie liczbowej wartości wskaźnika higieny"}, {"id": "c", "text": "wybarwianie nalotów bywa powtarzane podczas kolejnych wizyt kontrolnych w celu oceny postępów leczenia"}, {"id": "d", "text": "niektóre środki wybarwiające różnicują kolorystycznie płytkę starą od niedawno odłożonej"}, {"id": "e", "text": "tabletki i roztwory wybarwiające złogi nazębne są pomocne w ocenie higieny jamy ustnej pacjenta"}]$S$, 'a', $E$Wybarwienie płytki nazębnej jest metodą bardziej zrozumiałą dla pacjenta i,
wbrew odwróconej ocenie, **motywuje** go do dalszych zabiegów
higienicznych, a nie zniechęca. Roztwory i tabletki wybarwiające bywają
stosowane powtórnie podczas wizyt kontrolnych, a niektóre z nich różnicują
kolorystycznie płytkę starą i niedawno odłożoną, co dodatkowo pomaga w
ocenie higieny. Odwrócenie kierunku tej zależności — przypisanie
wybarwianiu efektu zniechęcającego zamiast motywującego — jest sprzeczne z
jego rzeczywistą rolą kliniczną.$E$),
    (16, $S$Przyczyną mniejszej rozpuszczalności fluoroapatytu w kwasach w porównaniu z
hydroksyapatytem jest to, że:$S$, $S$[{"id": "a", "text": "jon F– zastępuje jon OH– w apatycie, tworząc silniejsze wiązanie z grupą NH organicznego zrębu szkliwa i obniżając krytyczne pH rozpuszczalności szkliwa (4,5 wobec 5,5 dla hydroksyapatytu)"}, {"id": "b", "text": "jon F– zastępuje jon OH– w apatycie i wiąże się słabiej z grupą NH organicznego zrębu szkliwa, obniżając stabilność kryształu"}, {"id": "c", "text": "proces powstawania fluoroapatytu przebiega wyłącznie w warunkach zasadowych, co samo w sobie zwiększa jego odporność na kwasy"}, {"id": "d", "text": "fluoroapatyt zawiera więcej jonów wapnia niż hydroksyapatyt, co mechanicznie usztywnia strukturę krystaliczną szkliwa"}, {"id": "e", "text": "proces zachodzi na drodze izojonowej wymiany OH– na F–, w wyniku której powstaje wyłącznie fluorek wapnia odkładający się trwale na powierzchni szkliwa, niezależnie od stężenia fluoru zastosowanego miejscowo i odczynu środowiska jamy ustnej"}]$S$, 'a', $E$Jon **F–** zastępuje jon **OH–** w apatycie, tworząc silniejsze wiązanie z
grupą NH organicznego zrębu szkliwa, co zwiększa stabilność fluoroapatytu
względem hydroksyapatytu. Kluczowym mechanizmem jest przy tym obniżenie
**krytycznego pH** rozpuszczalności szkliwa — dla fluoroapatytu wynosi ono
4,5, a dla hydroksyapatytu 5,5 — dzięki czemu fluoroapatyt pozostaje
stabilny w warunkach, w których hydroksyapatyt już ulega demineralizacji.
Ilość powstającego fluorku wapnia zależy przy tym od zastosowanego
miejscowo stężenia fluoru i pH środowiska, więc twierdzenie o
niezależności tego procesu od tych czynników jest błędne.$E$),
    (17, $S$Zalecany czas żucia gumy z ksylitolem, sorbitolem lub fluorkiem po posiłku
w celu profilaktyki próchnicy wynosi:$S$, $S$[{"id": "a", "text": "2–5 minut — czas wystarczający do usunięcia dużych resztek pokarmowych"}, {"id": "b", "text": "10–20 minut — przedział czasowy wskazany dla gum z ksylitolem, sorbitolem lub fluorkiem"}, {"id": "c", "text": "5–8 minut, jednak wyłącznie u dzieci i młodzieży poniżej 18. roku życia"}, {"id": "d", "text": "25–30 minut, ponieważ dłuższe żucie proporcjonalnie zwiększa redukcję ryzyka próchnicy"}, {"id": "e", "text": "czas nieokreślony ściśle w minutach, zależny indywidualnie od tempa wydzielania śliny i rodzaju środka słodzącego w gumie"}]$S$, 'b', $E$Zalecany czas żucia gumy z ksylitolem, sorbitolem lub fluorkiem po posiłku
wynosi **10–20 minut**. Krótsze żucie, rzędu kilku minut, nie odpowiada
zalecanemu przedziałowi czasowemu, a wydłużanie go do pół godziny nie jest
opisywane jako proporcjonalnie skuteczniejsze. Ograniczenie zalecenia
wyłącznie do osób niepełnoletnich jest nieuprawnione, podobnie jak
rezygnacja z konkretnego przedziału czasowego na rzecz ogólnikowej
indywidualizacji — dodatek fluoru jest rzeczywiście zarezerwowany dla osób
z ryzykiem próchnicy, ale to nie zmienia samego zalecanego czasu żucia.$E$),
    (18, $S$Pacjentka zgłasza trudności w oczyszczeniu miejsc pod przęsłem mostu
protetycznego oraz w okolicy nieprawidłowo ustawionego zęba sąsiedniego,
przy jednocześnie bardzo wąskich przestrzeniach międzyzębowych, w których
nie mieści się szczoteczka „buteleczkowa„. Najbardziej odpowiednim
przyborem higienicznym będzie zastosowanie:$S$, $S$[{"id": "a", "text": "szczoteczki międzyzębowej „buteleczkowej„ o zredukowanej średnicy główki, mimo ogólnego zalecenia stosowania jej w szerokich przestrzeniach międzyzębowych"}, {"id": "b", "text": "zwykłej nitki dentystycznej bez gąbeczki czyszczącej, przesuwanej w kierunku poziomym wzdłuż powierzchni stycznych zębów"}, {"id": "c", "text": "wykałaczki o trójkątnym przekroju, stosowanej niezależnie od stanu otaczających brodawek dziąsłowych"}, {"id": "d", "text": "szczoteczki międzyzębowej jednopęczkowej, zalecanej do oczyszczania niedostępnych miejsc pod przęsłami mostów i w okolicy nieprawidłowo ustawionych zębów"}, {"id": "e", "text": "nitki Super Floss, przeznaczonej wyłącznie do oczyszczania powierzchni pod przęsłami mostów, bez zastosowania w okolicy nieprawidłowo ustawionych zębów"}]$S$, 'd', $E$Przy bardzo wąskich przestrzeniach międzyzębowych, w których nie mieści się
szczoteczka „buteleczkowa„, najlepiej sprawdza się szczoteczka
**jednopęczkowa** — przeznaczona właśnie do miejsc o szczególnie trudnym
dostępie, w tym pod przęsłami mostów i w okolicy nieprawidłowo ustawionych
zębów. Wykałaczka nie rozwiązuje obu wskazanych problemów jednocześnie, a
jej stosowanie jest przeciwwskazane, gdy brodawki dziąsłowe wypełniają
przestrzenie międzyzębowe. Nitka Super Floss dobrze radzi sobie z
powierzchnią pod przęsłem mostu, ale nie z dostępem do nieprawidłowo
ustawionego zęba, a zwykła nitka przesuwana poziomo grozi uszkodzeniem
przyczepu nabłonkowego zamiast rozwiązania problemu dostępu.$E$),
    (19, $S$Wskazaniem do zastosowania past do zębów o niskim stężeniu fluorku (0,05%
F–) jest:$S$, $S$[{"id": "a", "text": "leczenie nadwrażliwości odsłoniętych szyjek zębów u osób dorosłych"}, {"id": "b", "text": "codzienna profilaktyczna higiena jamy ustnej u małych dzieci"}, {"id": "c", "text": "intensywna profilaktyka próchnicy u młodzieży w okresie dojrzewania"}, {"id": "d", "text": "stosowanie past leczniczych o wysokim stężeniu F– przekraczającym 0,15%"}, {"id": "e", "text": "wybielanie zębów u pacjentów zgłaszających się z przebarwieniami szkliwa"}]$S$, 'b', $E$Pasty fluorkowe o niskim stężeniu F– (0,05%) przeznaczone są do codziennej
profilaktycznej higieny jamy ustnej u **małych dzieci**, u których wyższe
stężenia fluoru niosłyby ryzyko połknięcia nadmiaru pasty. Pasty dla
młodzieży i dorosłych mają wyższe stężenie F– (0,1–0,15%), a pasty
lecznicze — powyżej 0,15%, więc podmiana grupy wiekowej lub przeznaczenia
pasty na inny człon tej samej klasyfikacji jest błędem. Nadwrażliwość
szyjek zębów i wybielanie zębów są z kolei zupełnie odrębnymi wskazaniami,
realizowanymi innymi składnikami past, takimi jak hydroksyapatyt czy
chlorek strontu, a nie samym niskim stężeniem fluoru.$E$),
    (20, $S$Oceń poprawność stwierdzeń dotyczących past fluorkowych i ich klasyfikacji:

1) Pasty dla małych dzieci mają najwyższe stężenie F– spośród trzech grup past fluorkowych.
2) Pasty dla młodzieży i osób dorosłych mają stężenie F– przekraczające 0,15%.
3) Pasty o stężeniu F– powyżej 0,15% zalicza się do past leczniczych.
4) Pasty fluorkowe uznaje się za najskuteczniejsze w zapobieganiu próchnicy zębów ze względu na zawartość F–.
5) Pasty zawierające hydroksyapatyt i chlorek strontu należą do skutecznych środków znoszących nadwrażliwość zębów.$S$, $S$[{"id": "a", "text": "2, 3, 4 i 5"}, {"id": "b", "text": "2, 3 i 4"}, {"id": "c", "text": "3, 4 i 5"}, {"id": "d", "text": "1, 3 i 5"}, {"id": "e", "text": "tylko 5"}]$S$, 'c', $E$Pasty fluorkowe dzieli się na trzy grupy według stężenia F–, a te o
stężeniu **powyżej 0,15%** zalicza się do past **leczniczych**. Uznaje się
je za najskuteczniejsze w zapobieganiu próchnicy właśnie ze względu na
zawartość fluoru, a osobno, dzięki dodatkowi hydroksyapatytu i chlorku
strontu, niektóre pasty skutecznie znoszą nadwrażliwość zębów. Pasty dla
małych dzieci mają natomiast **najniższe**, a nie najwyższe stężenie F–
(0,05%), a pasty dla młodzieży i dorosłych mieszczą się w przedziale
0,1–0,15%, a nie powyżej 0,15%.$E$),
    (21, $S$Który z poniższych opisów poprawnie oddaje zależność między usunięciem
nalotu z powierzchni grzbietowej języka a produkcją lotnych związków
siarkowych odpowiedzialnych za przykry zapach z ust?$S$, $S$[{"id": "a", "text": "usunięcie nalotu z języka nie wpływa w żaden sposób na produkcję lotnych związków siarkowych, gdyż powstają one głównie w kieszonkach dziąsłowych"}, {"id": "b", "text": "usunięcie nalotu z języka całkowicie i trwale eliminuje produkcję lotnych związków siarkowych już po pierwszym zabiegu oczyszczania"}, {"id": "c", "text": "produkcja lotnych związków siarkowych rośnie po usunięciu nalotu z języka, ponieważ zeskrobywanie uszkadza nabłonek grzbietu języka"}, {"id": "d", "text": "usunięcie nalotu z języka zmniejsza produkcję lotnych związków siarkowych, choć efekt ten jest częściowy nawet przy regularnym oczyszczaniu"}, {"id": "e", "text": "usunięcie nalotu z języka zmniejsza produkcję lotnych związków siarkowych wyłącznie u pacjentów stosujących dodatkowo płukanki chlorheksydynowe"}]$S$, 'd', $E$Usunięcie nalotu z grzbietu języka **zmniejsza** produkcję lotnych związków
siarkowych, ale nie eliminuje jej całkowicie — pewien poziom produkcji
utrzymuje się mimo systematycznego zeskrobywania nalotu. Twierdzenie o
całkowitym i trwałym wyeliminowaniu problemu po jednym zabiegu odwraca
rzeczywistą, jedynie częściową skuteczność tej metody, podobnie jak
twierdzenie o braku jakiegokolwiek wpływu lub o wzroście produkcji po
oczyszczeniu. Efekt ten nie jest też uwarunkowany dodatkowym stosowaniem
płukanek chlorheksydynowych — sam mechaniczny zabieg zeskrobywania nalotu
wystarcza do częściowej redukcji.$E$)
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
  'e_zac_2026/2'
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
