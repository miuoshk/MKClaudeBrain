-- ============================================================
-- BATCH: e_zac_2026/4 · ZAC-09
-- 13 pytań · wygenerowane przez ldek-eksport
-- ============================================================

BEGIN;

-- ── ZAC-09 (13 pytań) ──────────────────────────────────
WITH baza AS (
  SELECT COALESCE(MAX((regexp_match(id, '([0-9]+)$'))[1]::int), 0) AS n
  FROM public.questions
  WHERE topic_id = 'ZAC-09'
),
nowe (ord, stem, opts, klucz, expl) AS (
  VALUES
    (1, $S$Oceń poprawność stwierdzeń dotyczących lakowania bruzd zębów trzonowych:

1) Lakowanie bruzd może być wykonywane przez przeszkolony średni personel stomatologiczny.
2) W Polsce zabieg ten stosuje się od końca 1992 roku u dzieci 7- oraz 6- i 8-letnich.
3) Skuteczność lakowania bruzd zębów trzonowych jest największa, gdy przeprowadza się je w trakcie ich wyrzynania, ze względu na łatwość utrzymania suchości pola zabiegowego.
4) Większość bruzd w zębach trzonowych ma w przekroju wąskie wejście i bulwowate rozszerzenie dna, co dotyczy około 90% przypadków.
5) Po 2 latach od lakowania osiąga się nawet 90% redukcję próchnicy bruzd, a po 5–7 latach jeszcze około 50% redukcję.$S$, $S$[{"id": "a", "text": "1, 2 i 4"}, {"id": "b", "text": "1, 2 i 5"}, {"id": "c", "text": "1, 3 i 5"}, {"id": "d", "text": "wszystkie wymienione"}, {"id": "e", "text": "3 i 5"}]$S$, 'b', $E$Lakowanie bruzd może być wykonywane przez **przeszkolony średni personel
stomatologiczny**, jest stosowane w Polsce od końca **1992 roku** u dzieci
7- oraz 6- i 8-letnich, a jego skuteczność sięga **90% redukcji** próchnicy
bruzd po 2 latach i około **50%** po 5–7 latach. Nieprawdą jest natomiast,
że skuteczność lakowania jest największa w trakcie wyrzynania zęba — w tym
okresie jest ona niewielka, bo trudno utrzymać suchość pola zabiegowego.
Nieprawdą jest też, że większość bruzd ma wąskie wejście i bulwowate
rozszerzenie dna — dotyczy to jedynie około 10% przypadków, podczas gdy
większość bruzd ma względnie szerokie otwarcie.$E$),
    (2, $S$Który z poniższych opisów poprawnie oddaje zależność między czasem
wyrzynania się zębów trzonowych i przedtrzonowych a częstością próchnicy
ich bruzd?$S$, $S$[{"id": "a", "text": "krótki, 1–2-miesięczny okres wyrzynania zębów trzonowych sprzyja częstszej próchnicy ich bruzd niż długi, 1–1,5-roczny okres wyrzynania zębów przedtrzonowych"}, {"id": "b", "text": "dłuższy, trwający 1–1,5 roku okres wyrzynania zębów trzonowych sprzyja częstszej próchnicy ich bruzd niż krótki, 1–2-miesięczny okres wyrzynania zębów przedtrzonowych"}, {"id": "c", "text": "okres wyrzynania obu grup zębów jest identyczny i wynosi około roku, co jednakowo sprzyja rozwojowi próchnicy bruzd w obu przypadkach"}, {"id": "d", "text": "krótszy, 1–2-miesięczny okres wyrzynania zębów przedtrzonowych sprzyja częstszej próchnicy ich bruzd, ponieważ krótki czas ekspozycji bruzdy na środowisko jamy ustnej utrudnia jej mechaniczne oczyszczanie i sprzyja szybkiemu gromadzeniu się w niej płytki nazębnej"}, {"id": "e", "text": "długość okresu wyrzynania zębów trzonowych i przedtrzonowych nie ma żadnego związku z częstością występowania próchnicy ich bruzd"}]$S$, 'b', $E$Rozwój próchnicy bruzd zębów trzonowych ma miejsce w czasie **długiego**
okresu ich wyrzynania się, wynoszącego **1–1,5 roku**, podczas gdy dla
zębów przedtrzonowych okres ten wynosi zaledwie **1–2 miesiące**. Tym
tłumaczy się rzadkie występowanie próchnicy bruzd zębów przedtrzonowych, a
stosunkowo częstą próchnicę bruzd świeżo wyrzniętych zębów trzonowych.
Zamiana kierunku tej zależności, twierdzenie o identycznym czasie
wyrzynania obu grup zębów oraz zaprzeczenie jakiemukolwiek związkowi między
tymi zmiennymi są niezgodne z opisanym mechanizmem.$E$),
    (3, $S$Wskazaniem do zastosowania specjalnego uszczelniacza glassjonomerowego Fuji
Triage Pink do lakowania bruzd jest przede wszystkim:$S$, $S$[{"id": "a", "text": "trudność utrzymania suchości pola zabiegowego w bruzdach wyrzynających się zębów"}, {"id": "b", "text": "brak konieczności wytrawiania powierzchni szkliwa przed lakowaniem, niezależnie od stopnia wyrznięcia zęba"}, {"id": "c", "text": "obecność małego ubytku próchnicowego w obrębie bruzdy, wymagającego wypełnienia kompozytowego"}, {"id": "d", "text": "wiek dziecka poniżej 6 lat, przed wyrznięciem pierwszych zębów trzonowych stałych"}, {"id": "e", "text": "populacje o niskiej częstości i intensywności występowania próchnicy"}]$S$, 'a', $E$Uszczelniacz **Fuji Triage Pink** zaleca się do lakowania bruzd w
**wyrzynających się zębach**, gdzie trudno utrzymać suchość pola
zabiegowego. Sam brak konieczności wytrawiania nie jest wskazaniem
specyficznym dla tego materiału — to cecha ogólna cementów
glassjonomerowych. Obecność ubytku próchnicowego wymagającego wypełnienia
kompozytowego to wskazanie do innego zabiegu, wiek poniżej 6 lat nie
odpowiada opisanej sytuacji klinicznej, a wczesne lakowanie zaleca się
właśnie w populacjach o **dużej**, nie niskiej częstości i intensywności
próchnicy.$E$),
    (4, $S$Oceń poprawność stwierdzeń dotyczących postępowania profilaktycznego u
osoby dorosłej z kserostomią prawdziwą:

1) Do rozpoznania kserostomii prawdziwej wystarczy samo zmniejszone wydzielanie śliny stymulowanej poniżej 1 ml/minutę.
2) W programie profilaktycznym zaleca się jednorazowe w ciągu dnia szczotkowanie zębów pastą fluorkową o standardowej zawartości fluoru.
3) Wydzielanie śliny spoczynkowej poniżej 0,1 ml/minutę świadczy o kserostomii prawdziwej.
4) U pacjenta z kserostomią prawdziwą obowiązuje absolutny zakaz spożywania słodyczy między posiłkami.
5) Żel fluorkowy w tym programie stosuje się raz w miesiącu na łyżce indywidualnej.$S$, $S$[{"id": "a", "text": "2, 3, 4 i 5"}, {"id": "b", "text": "2, 4 i 5"}, {"id": "c", "text": "1 i 3"}, {"id": "d", "text": "3 i 4"}, {"id": "e", "text": "2 i 4"}]$S$, 'd', $E$Kserostomię prawdziwą rozpoznaje się przy wydzielaniu śliny **spoczynkowej
poniżej 0,1 ml/minutę** (a po stymulacji poniżej 0,2–0,5 ml/minutę), a nie
samej stymulowanej poniżej 1 ml/minutę. U takich pacjentów obowiązuje
**absolutny zakaz** spożywania słodyczy między posiłkami. Zalecane
szczotkowanie odbywa się **dwukrotnie** w ciągu dnia pastą o **wyższej**,
nie standardowej zawartości fluoru, a żel fluorkowy stosuje się co **7–14
dni**, a nie raz w miesiącu.$E$),
    (5, $S$W jakim wieku powinno się lakować bruzdy powierzchni żujących drugich
stałych zębów trzonowych?$S$, $S$[{"id": "a", "text": "11–13 lat, czyli wiek wyrznięcia drugich trzonowców"}, {"id": "b", "text": "6–8 lat, czyli wiek wyrznięcia pierwszych trzonowców"}, {"id": "c", "text": "9–11 lat, czyli wiek pośredni między oboma trzonowcami"}, {"id": "d", "text": "13–15 lat, czyli wiek tuż po wyrznięciu drugich trzonowców"}, {"id": "e", "text": "14–16 lat, ponieważ w tym okresie kończy się mineralizacja korzeni drugich trzonowców"}]$S$, 'a', $E$Bruzdy powierzchni żujących drugich stałych zębów trzonowych powinno się
lakować w wieku **11–13 lat**. Zakres 6–8 lat dotyczy natomiast pierwszych
zębów trzonowych stałych, lakowanych możliwie bezpośrednio po ich
wyrznięciu. Zakresy 9–11 lat oraz 13–15 lat to jedynie liczbowo bliskie, ale
nieprawidłowe przybliżenia, a uzasadnienie odwołujące się do mineralizacji
korzeni jako kryterium czasu lakowania nie odpowiada opisanej zasadzie.$E$),
    (6, $S$U dorosłego pacjenta z kserostomią prawdziwą, po 3 miesiącach stosowania
podstawowego rygorystycznego programu profilaktycznego (2-krotne
szczotkowanie pastą o wyższej zawartości F, dodatkowa nitka i szczoteczki
międzyzębowe, żel fluorkowy co 7–14 dni), miano Streptococcus mutans nadal
wynosi 10⁶ CFU. Jakie dodatkowe postępowanie należy wówczas zastosować?$S$, $S$[{"id": "a", "text": "zwiększenie częstości stosowania żelu fluorkowego do codziennego"}, {"id": "b", "text": "zastąpienie żelu fluorkowego lakierem fluorkowym stosowanym 2–4 razy w roku"}, {"id": "c", "text": "przerwanie programu profilaktycznego i skierowanie pacjenta wyłącznie do leczenia zaburzeń wydzielania śliny"}, {"id": "d", "text": "zwiększenie stężenia chlorheksydyny w płukaniu domowym do 2%"}, {"id": "e", "text": "domowe płukanie 0,2% chlorheksydyną albo żel chlorheksydynowy w gabinecie"}]$S$, 'e', $E$Jeśli program profilaktyczny nie okaże się skuteczny po 3 miesiącach, a
miano Streptococcus mutans nadal wynosi 10⁶ CFU, należy dodatkowo
zastosować **płukanie 0,2% roztworem chlorheksydyny** w domu (2 razy
dziennie przez 1 minutę przez 2 tygodnie) albo **żel chlorheksydynowy** w
gabinecie na łyżce indywidualnej. Samo zwiększenie częstości żelu
fluorkowego czy stężenia chlorheksydyny do 2% nie odpowiada opisanemu
postępowaniu. Zastąpienie żelu lakierem fluorkowym dotyczy zupełnie innej
sytuacji klinicznej, niezwiązanej z nieskutecznością po 3 miesiącach.
Przerwanie profilaktyki i skierowanie pacjenta wyłącznie do leczenia
zaburzeń wydzielania śliny pomija natomiast konieczność kontynuacji
intensywnej profilaktyki przeciwpróchnicowej.$E$),
    (7, $S$Który z poniższych zabiegów nie należy do profilaktyki profesjonalnej,
lecz do profilaktyki domowej?$S$, $S$[{"id": "a", "text": "codzienne, 1–2-krotne płukanie 0,05% roztworem NaF"}, {"id": "b", "text": "diagnostyka ryzyka próchnicy"}, {"id": "c", "text": "oczyszczanie profesjonalne zębów przynajmniej 1–2 razy w roku"}, {"id": "d", "text": "fluorkowanie kontaktowe (pędzlowanie, lakiery, okłady)"}, {"id": "e", "text": "lakierowanie (wypełnianie profilaktyczne) bruzd i zagłębień"}]$S$, 'a', $E$Codzienne płukanie **0,05% roztworem NaF** (1–2 razy dziennie) należy do
zabiegów profilaktyki **domowej**, wykonywanych samodzielnie przez
pacjenta. Diagnostyka ryzyka próchnicy i profesjonalne oczyszczanie zębów
to natomiast zabiegi profilaktyki **profesjonalnej**, wykonywane przez
lekarza stomatologa lub higienistkę. Podobnie fluorkowanie kontaktowe
metodami pędzlowania, lakierów i okładów wymaga wykonania w gabinecie.
Lakierowanie, czyli wypełnianie profilaktyczne bruzd i zagłębień, jest z
tego samego powodu zaliczane do profilaktyki profesjonalnej, a nie
domowej.$E$),
    (8, $S$Wypełnienie zapobiegawcze (preventive resin restoration – PRR) to zabieg
polegający na:$S$, $S$[{"id": "a", "text": "otwarciu bruzdy w obrębie jej ścian za pomocą wiertła diamentowego w kształcie płomyka, bez usuwania jakiejkolwiek tkanki próchnicowej"}, {"id": "b", "text": "profilaktycznym wypełnieniu bruzd i zagłębień materiałem uwalniającym fluor bez uprzedniego opracowania jakiegokolwiek ubytku"}, {"id": "c", "text": "opracowaniu małego ubytku próchnicowego w obrębie bruzdy wiertłem różyczkowym, wypełnieniu go kompozytem i zalakowaniu pozostałych bruzd"}, {"id": "d", "text": "usunięciu całej korony zęba trzonowego dotkniętej próchnicą bruzd i zastąpieniu jej wypełnieniem odbudowującym"}, {"id": "e", "text": "zastosowaniu cementu glassjonomerowego bez wytrawiania na całej powierzchni żującej, niezależnie od obecności ubytku"}]$S$, 'c', $E$PRR polega na opracowaniu **małego ubytku próchnicowego** w obrębie bruzdy
**wiertłem różyczkowym**, wypełnieniu go **kompozytem**, a następnie
zalakowaniu pozostałych bruzd. Otwarcie bruzdy wiertłem diamentowym w
kształcie płomyka bez usuwania próchnicy opisuje natomiast **poszerzone
lakowanie**, a wypełnienie bez opracowania ubytku — zwykłe lakowanie
bruzd. Usunięcie całej korony zęba to zabieg nieproporcjonalnie inwazyjny
wobec małego ubytku, a zastosowanie cementu bez wytrawiania na całej
powierzchni żującej pomija konieczność opracowania samego ubytku.$E$),
    (9, $S$Oceń poprawność stwierdzeń dotyczących zabiegów profilaktyki domowej
próchnicy zębów:

1) Podstawowym elementem profilaktyki domowej jest szczotkowanie zębów pastą fluorkową co najmniej raz dziennie.
2) Okłady z żelu fluorkowego na łyżce indywidualnej w ramach profilaktyki domowej stosuje się codziennie.
3) Guma do żucia z fluorem lub ksylitolem powinna być żuta do 20 minut po posiłku.
4) Higiena międzyzębowa przy użyciu nitek i wykałaczek nie jest zaliczana do profilaktyki domowej, lecz wyłącznie do profesjonalnej.
5) Codzienne płukanie 0,05% roztworem NaF (1–2 razy dziennie) należy do zabiegów profilaktyki domowej.$S$, $S$[{"id": "a", "text": "2, 3 i 4"}, {"id": "b", "text": "wszystkie wymienione"}, {"id": "c", "text": "1, 3 i 5"}, {"id": "d", "text": "1, 2 i 5"}, {"id": "e", "text": "tylko 1"}]$S$, 'c', $E$Do profilaktyki domowej należy **szczotkowanie** pastą fluorkową co
najmniej raz dziennie oraz żucie **gumy** z fluorem lub ksylitolem do 20
minut po posiłku. Należy do niej też codzienne **płukanie** 0,05%
roztworem NaF, wykonywane 1–2 razy dziennie. Okłady z żelu fluorkowego na
łyżce indywidualnej stosuje się natomiast **4–5 razy w roku co 2
tygodnie**, a nie codziennie. Higiena międzyzębowa nitkami i wykałaczkami
jest przy tym elementem profilaktyki **domowej**, a nie wyłącznie
profesjonalnej.$E$),
    (10, $S$U 12-letniego dziecka stwierdzono wskaźnik PUW równy 12, roczny przyrost
próchnicy 1,6 PUW oraz wysokie miano bakterii w testach Dentocult SM i LB.
Jaki stopień ryzyka próchnicy według klasyfikacji Kidd i Joyston-Bechal
odpowiada temu obrazowi klinicznemu?$S$, $S$[{"id": "a", "text": "C0 – brak ryzyka próchnicy"}, {"id": "b", "text": "C1 – niewielkie ryzyko próchnicy"}, {"id": "c", "text": "C2 – średnie ryzyko próchnicy"}, {"id": "d", "text": "ryzyka nie można ocenić bez dodatkowych badań mikrobiologicznych śliny"}, {"id": "e", "text": "C3 – wysokie ryzyko próchnicy"}]$S$, 'e', $E$Duża intensywność próchnicy (wysokie PUW), wysoki roczny przyrost próchnicy
oraz wysokie miano bakterii w testach ślinowych odpowiadają **wysokiemu
ryzyku próchnicy**, oznaczanemu jako **C3** w klasyfikacji Kidd i
Joyston-Bechal. Stopnie C0, C1 i C2 opisują kolejno brak, niewielkie i
średnie ryzyko, więc nie pasują do opisanego obrazu klinicznego. Testy
Dentocult SM i LB są już wystarczającą podstawą mikrobiologiczną do oceny
ryzyka, więc twierdzenie o niemożności jego ustalenia jest nieprawdziwe.$E$),
    (11, $S$Który z poniższych zabiegów w profilaktyce próchnicy bruzd ma charakter
inwazyjny?$S$, $S$[{"id": "a", "text": "standardowe lakowanie bruzd wykonywane przez przeszkolony średni personel stomatologiczny"}, {"id": "b", "text": "poszerzone lakowanie, polegające na otwarciu bruzdy w obrębie jej ścian wiertłem diamentowym w kształcie płomyka"}, {"id": "c", "text": "profesjonalne oczyszczanie zębów wykonywane przed lakowaniem bruzd"}, {"id": "d", "text": "fluorkowanie kontaktowe metodą pędzlowania"}, {"id": "e", "text": "stosowanie cementów glassjonomerowych bez wytrawiania powierzchni szkliwa, mimo że wymaga to wcześniejszego opracowania ubytku wiertłem diamentowym w kształcie kulistym"}]$S$, 'b', $E$**Poszerzone lakowanie** jest zabiegiem **inwazyjnym** — polega na
otwarciu bruzdy w obrębie jej ścian za pomocą wiertła diamentowego w
kształcie płomyka. Standardowe lakowanie bruzd, profesjonalne oczyszczanie
zębów oraz fluorkowanie kontaktowe metodą pędzlowania nie wymagają
naruszania tkanek zęba. Stosowanie cementów glassjonomerowych bez
wytrawiania jest natomiast opisane jako zabieg niewymagający uprzedniego
opracowania ubytku wiertłem.$E$),
    (12, $S$Jaką redukcję próchnicy bruzd osiąga się po 5–7 latach od prawidłowo
przeprowadzonego lakowania?$S$, $S$[{"id": "a", "text": "90%, taką redukcję notuje się dopiero po 2 latach, nie po 5–7"}, {"id": "b", "text": "30%, wartość wyraźnie zaniżona względem odsetka podawanego dla tego okresu"}, {"id": "c", "text": "50%, taką redukcję notuje się po 5–7 latach od lakowania"}, {"id": "d", "text": "70%, wartość wyraźnie zawyżona względem odsetka podawanego dla tego okresu"}, {"id": "e", "text": "10%, ponieważ skuteczność lakowania systematycznie maleje wraz z upływem czasu na skutek stopniowej utraty materiału z powierzchni bruzd"}]$S$, 'c', $E$Po **2 latach** od prawidłowo przeprowadzonego lakowania osiąga się nawet
90% redukcję próchnicy bruzd, a po **5–7 latach** jeszcze około **50%**
redukcję. Wartość 90% dotyczy więc innego, wcześniejszego okresu
obserwacji, a wartości 30% i 70% to jedynie liczbowo bliskie, ale
nieprawidłowe przybliżenia. Twierdzenie o spadku skuteczności aż do 10% na
skutek utraty materiału nie odpowiada opisanym danym liczbowym.$E$),
    (13, $S$Oceń poprawność stwierdzeń dotyczących czynników warunkujących wysokie
ryzyko próchnicy wg Kidd i Joyston-Bechal:

1) Regularne, częste wizyty kontrolne w gabinecie stomatologicznym są czynnikiem zwiększającym ryzyko próchnicy.
2) Dieta bogata w węglowodany należy do czynników warunkujących wysokie ryzyko próchnicy.
3) Zmniejszone wydzielanie śliny oraz niska pojemność buforowa śliny są czynnikami wysokiego ryzyka próchnicy.
4) Niedobór fluorków, wynikający np. ze stosowania past do zębów bez fluoru, zwiększa ryzyko próchnicy.
5) Niepełnosprawność fizyczna lub psychiczna pacjenta jest jednym z czynników warunkujących wysokie ryzyko próchnicy.$S$, $S$[{"id": "a", "text": "1, 2, 4 i 5"}, {"id": "b", "text": "1, 2, 3 i 4"}, {"id": "c", "text": "2 i 3"}, {"id": "d", "text": "2, 3, 4 i 5"}, {"id": "e", "text": "3, 4 i 5"}]$S$, 'd', $E$Wg Kidd i Joyston-Bechal wysokie ryzyko próchnicy warunkują m.in. **dieta
bogata w węglowodany**, **zmniejszone wydzielanie śliny** i niska
pojemność buforowa śliny, **niedobór fluorków** oraz **niepełnosprawność**
fizyczna lub psychiczna. Czynnikiem ryzyka jest natomiast **nieregularność**
wizyt w gabinecie stomatologicznym, a nie ich regularność — częste,
systematyczne kontrole działają przeciwnie, ograniczając ryzyko próchnicy.$E$)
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
  'e_zac_2026/4'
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
