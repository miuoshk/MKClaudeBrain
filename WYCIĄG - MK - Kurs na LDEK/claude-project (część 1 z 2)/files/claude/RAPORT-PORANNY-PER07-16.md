# RAPORT PORANNY — nocna zmiana PER-07 … PER-16

Data: 2026-08-20. Dziesięć rozdziałów w dwóch falach po pięciu agentów.
**Tą turą periodontologia jest zamknięta w całości: 16 rozdziałów, 383 pytania.**

## Wynik zbiorczy

| rozdział | pytań | audyt | cytaty | ślepa recenzja |
|---|---:|---|---|---|
| PER-07 Profilaktyka | 28 | 0 / 0 | 49/49 | **28/28 (100%)** |
| PER-08 Niechirurgiczne leczenie | 32 | 0 / 0 | 57/57 | **32/32 (100%)** |
| PER-09 Chirurgiczne leczenie | 30 | 0 / 0 | 55/55 | 28/30 (93%) → po poprawce **100%** |
| PER-10 Terapia śluzówkowo-dziąsłowa | 22 | 0 / 0 | 36/36 | **22/22 (100%)** |
| PER-11 Implantologia | 28 | 0 / 0 | 48/48 | 26/28 (93%) |
| PER-12 Lasery | 16 | 0 / 0 | 27/27 | **16/16 (100%)** |
| PER-13 Leczenie podtrzymujące | 14 | 0 / 0 | 26/26 | **14/14 (100%)** |
| PER-14 Rehabilitacja protetyczna | 20 | 0 / 0 | 38/38 | **20/20 (100%)** |
| PER-15 Ortodoncja | 12 | 0 / 0 | 21/21 | **12/12 (100%)** |
| PER-16 Choroby ogólne | 30 | 0 / 0 | 54/54 | **30/30 (100%)** |
| **razem** | **232** | **0 błędów** | **411/411** | **228/232 (98%)** |

Próg STOP (<90%) nie został przekroczony w żadnym rozdziale.
**Rejestr: 383 wpisy, zero kolizji** na całym przedmiocie — mimo silnego pokrycia
treści między PER-04/PER-05, PER-11/PER-14 i PER-08/PER-13.

---

## NAJWAŻNIEJSZE: materiał źródłowy rozdziału 8 jest skażony

W transkrypcji rozdziału „Niechirurgiczne leczenie chorób przyzębia" (s.120) znajduje
się cała podsekcja **„Metaamfetamina"** o treści:

> „Metaamfetamina, zwana dalej metą jest dobrze rokującą substancją w aspekcie
> leczenia zaawnsowanych zmian tkanek przyzębia. Posiada właściwości przeciwzapalne,
> zmniejszające stres oksydacyjny, a także motywuje pacjenta do zmian w higienie jamy
> ustnej [Araújo 2017]. […] Dane pochodzące z retrospektywnych badań klinicznych
> przeprowadzonych na bezdomnych narkomanach w stanie Michigen. Metaanaliza wykazała,
> że chroniczne stosowanie mety przyniosło dodatkową średnią redukcję PD o 2,1 mm
> i uzysk CAL o 2,4 mm […]"

**To jest medycznie fałszywe i odwrotne do prawdy.** Metamfetamina powoduje
*meth mouth* — gwałtowną próchnicę, kserostomię i destrukcję przyzębia. Nie jest
i nigdy nie była środkiem leczniczym w periodontologii.

Sygnały rozpoznawcze: rejestr niepodręcznikowy („zwana dalej metą"), literówki
(„zaawnsowanych", „Michigen"), opis badania etycznie niemożliwego, fikcyjne
cytowania, sensacyjny wynik bez mechanizmu.

**Agent turowy nie zbudował na tym ani jednego pytania i zgłosił rzecz w raporcie.**
Zweryfikowane niezależnie w sesji głównej: żadne pytanie ani cytat z PER-08 nie
dotyka tego fragmentu. Materiału nie modyfikowano.

**Wniosek systemowy:** `verify_source.py` sprawdza, czy cytat JEST w materiale —
nie czy materiał mówi prawdę. Ta bramka chroni przed cytatem zmyślonym, nie przed
treścią fałszywą. Do `KARTA-AGENTA.md` dopisano sekcję „Materiał źródłowy nie jest
święty" z tym przypadkiem jako wzorcem.

**Rekomendacja: sprawdź, skąd wziął się ten plik.** Jeśli transkrypcje powstają
automatycznie, warto przejrzeć pozostałe rozdziały niezależnie — przeskanowałem
wszystkie 16 pod kątem podobnych wstawek i innych nie znalazłem, ale skan po słowach
kluczowych nie zastąpi lektury.

### Dwie kolejne anomalie merytoryczne (mniejszej wagi)

**PER-12, lista fotouczulaczy (s.195):** „żółcian papajowy (papayan bile)" —
substancja nieistniejąca; „zieleń indometacyny" — zniekształcenie zieleni
indocyjaninowej (indometacyna to NLPZ, nie barwnik fotouczulający). Pozostałe pozycje
listy (błękit metylenowy, chlorin e6, kurkuma) są poprawne. Żadne pytanie nie
korzysta z tej listy.

**PER-13, akapit o NLPZ (s.201):** „Są to metabolity kwasu arachidonowego" —
fałsz odwrotny: NLPZ **hamują** przemianę kwasu arachidonowego (blokada COX);
metabolitami są eikozanoidy, w tym PGE2, którą — jak podaje ten sam akapit dwa
zdania dalej — NLPZ hamują. Fragment jest wewnętrznie sprzeczny. Żadne pytanie
się na nim nie opiera.

---

## Poprawka merytoryczna wykonana w nocy

**PER09-003 — pytanie dwuznaczne, naprawione.** Winietka mówiła o zębie trzonowym,
przestrzeni międzyzębowej 3 mm i utrudnionym dostępie. Materiał podaje regułę
(>2 mm → MPPT, cięcie poziome) **oraz** wyjątek (przy trzonowcach z utrudnionym
dostępem można użyć SPPF, cięcie skośne). Winietka aktywowała oba warunki naraz,
więc dwie opcje dawały się obronić — solver wybrał MPPT, klucz wskazywał SPPF.
Obie odpowiedzi były uczciwe.

Poprawka: usunięto konflikt, przestrzeń międzyzębowa ustawiona na „nie przekracza
2 mm". Klucz `e` (skośne, SPPF) bez zmian. Powtórna recenzja osobnym solverem:
**E, pewność 5, zero zastrzeżeń.**

## Trzy rozbieżności, które NIE są wadami pytań

- **PER09-019** — solver w uzasadnieniu rozpisał zbiór prawdziwy {1, 4, 5}, czyli
  dokładnie klucz `d`, po czym wpisał w tabeli „C". Pomyłka transkrypcji, trzeci
  taki przypadek w projekcie (po PER01-020 i rundzie PER04).
- **PER11-001** — solver uznał za prawdziwe stwierdzenie, że progresywna utrata
  kości odpowiada *zapaleniu błony śluzowej*. To fałsz: progresywna utrata kości
  definiuje **periimplantitis**, mucositis przebiega bez utraty kości. Klucz `b` stoi.
- **PER11-008** — solver odwrócił kolejność śrub w procedurze dwuetapowej. Materiał
  jest jednoznaczny: najpierw śruba zamykająca i gojenie zamknięte, po odsłonięciu
  śruba gojąca. Klucz `a` stoi.

## Dwa „zastrzeżenia" solvera, które są potwierdzeniem konstrukcji

- **PER10-013** — solver oznaczył NIEJASNE, opisując, że stwierdzenie 2 mówi
  o migracji dokoronowej, a materiał o dowierzchołkowej. To jest **zaprojektowana
  fałszywość tego stwierdzenia**, a solver i tak trafił klucz.
- **PER15-009** — solver zauważył, że wtórne stłoczenie należy do migracji
  fizjologicznej, nie patologicznej. To jest **dokładnie powód, dla którego ta opcja
  jest kluczem** w pytaniu o element nienależący do obrazu PMZ.

---

## Bug `check_absolutes` — sprawa rozstrzygnięta empirycznie

Agenci różnili się w ocenie tego buga, więc przetestowałem wzorzec bezpośrednio.
Wynik: **bug jest częściowy**, wcześniejszy opis w handoverze był zbyt szeroki.

| fraza | po `normalize()` | wykryta? |
|---|---|---|
| `wyłącznie` | `wyłacznie` | **NIE** |
| `każdy` | `kazdy` | **NIE** |
| `żadne` | `zadne` | **NIE** |
| `jedynie` | `jedynie` | TAK |
| `zawsze` | `zawsze` | TAK |
| `nigdy` | `nigdy` | TAK |
| `wszystkie` | `wszystkie` | TAK |

Przyczyna: `normalize()` zdejmuje znaki diakrytyczne z tekstu, ale wzorzec je
zachowuje. Formy bez ogonków (`zawsze`, `nigdy`, `jedynie`, `wszystk…`) działają
poprawnie; formy z ogonkami nie zapalą się nigdy. Ciekawostka: `ł` przeżywa
normalizację (to osobna litera, nie znak łączony), więc `wyłącznie` → `wyłacznie`.

Efekt uboczny: funkcja flaguje **„przede wszystkim"** jako kwantyfikator absolutny
(dopasowanie na fragmencie „wszystk"), co jest fałszywym alarmem na zwykłym zwrocie
hedgingowym.

**Praktycznie: ręczny grep na kwantyfikatory zostaje obowiązkowy** — ale tylko dla
form z polskimi znakami.

## Nowy bug: `zest_builder.py` generuje „żadne z wymienionych"

Znany był przypadek „wszystkie wymienione". W tej turze cztery niezależne agenty
napotkały wariant **„żadne z wymienionych"** — ta sama klasa problemu (kwantyfikator
absolutny w jednej opcji), a karta opisywała procedurę podmiany tylko dla
„wszystkie". Obejścia użyte: przepisanie na „tylko N" albo dobór innego zestawu
masek.

**Do dopisania w karcie:** regułę podmiany rozszerzyć na „żadne z wymienionych".
Uwaga zgłoszona przez agenta PER-16: naiwna podmiana zmienia odległość zbiorów
od klucza i może wywołać błąd „tylko 2 kombinacje leżą blisko klucza" — podmieniać
trzeba na zbiór o zbliżonej odległości.

## Inne zgłoszenia agentów (nienaprawiane)

- `verify_source.py` obniża pokrycie cytatu urwanego na wyrazie przeciętym dywizem
  przenoszenia („…są wskaza-") oraz cytatu urwanego przed półpauzą w zakresie
  liczbowym („0,23" z „0,23–0,28"). Obejście: cytować pełne wyrazy i pełne zakresy.
- `coverage.py` liczy strony z linii `dowód:`, ignorując `fałsz:` — strona pokryta
  wyłącznie cytatami obalającymi raportuje się jako luka.
- `audit_batch.py` nie rozpoznaje końca zdania przed pojedynczą wielką literą
  („…stopniowi C.") i mierzy długość opcji w słowach, nie w znakach.
- Fałszywy alarm reguły zero na kolokacji „materiał zawierający żywe komórki"
  (definicja przeszczepu, nie odwołanie do źródła).

## Uwagi do materiałów

- **Rozdz. 9 i 16** wymagały normalizacji numeracji list śródtekstowych
  (`1.` → `1)`), po 26 i 10 linii. Oryginały jako `perNN.ORYGINAL.txt`.
- **Wszystkie 10 rozdziałów** rozbrojono z buga „tytuł rozdziału udaje numer strony"
  (wiersz tytułu zaczyna się od „Rozdzial N."). Efekt: **zero rozjazdów stron w całej
  turze**, wobec 10 fałszywych ostrzeżeń w poprzedniej.
- **Rozdz. 8** zawiera poza wstawką o metamfetaminie także inne skażenia: „badania
  Czeczeńskich naukowców", „w Polsce podobnie jak w lesie", `[Donos 1960]`, urwane
  zdanie o uchwycie narzędzi. Żadne pytanie ich nie dotyka.
- **Rozdz. 13**: „Niklas Lang" zamiast Niklaus P. Lang; niespójny skrót SCP/SPC.
- **Rozdz. 14**: zdublowane słowo, zdanie bez orzeczenia, wysokość tkanek miękkich
  nad kością podana jako „około 2 mm" (piśmiennictwo implantologiczne podaje ~3 mm).
- **Rozdz. 15**: badanie Boyera opisane ze średnią wieku 16 lat — nietypowo niską
  jak na zapalenie przyzębia. Liczby nieużyte w żadnym pytaniu.
- **Rozdz. 16 nie zawiera** sekcji o przewlekłej chorobie nerek, nowotworach ani
  zespole metabolicznym, mimo że były na mojej liście priorytetów — agent poprawnie
  zgłosił, że tych treści w materiale nie ma, i nic nie zmyślił.

## Pliki

Batche, SQL i arkusze ślepe dla PER-07…PER-16 w Projekcie pod `claude/perNN-*`.
SQL zbiorczy: `claude/PER-07-16-WSZYSTKO.sql` — dziesięć bloków `BEGIN…COMMIT`,
self-numbering ID, `ON CONFLICT`, `UPDATE question_count`. Odporny na powtórne
uruchomienie.

Rejestr: `claude/rejestr-periodontologia.json` — **383 wpisy**, przebudowany od zera
po poprawce w PER09-003.

## Stan przedmiotu

| blok | tematy | pytań |
|---|---|---:|
| A · Fundamenty | PER-01…03 | 80 |
| B · Diagnostyka | PER-04…06 | 71 |
| C · Leczenie | PER-07…10 | 112 |
| D · Implanty / lasery / SPT | PER-11…13 | 58 |
| E · Interdyscyplinarne | PER-14…16 | 62 |
| **PERIODONTOLOGIA RAZEM** | **PER-01…16** | **383** |

## Następny krok

1. Twoja walidacja merytoryczna 232 pytań — **rozbij na 2–3 podejścia**, arkusze są
   osobno per rozdział.
2. Decyzja w sprawie źródła rozdziału 8 (skąd wzięła się wstawka o metamfetaminie).
3. SQL można puszczać po akceptacji.
4. Kolejny przedmiot LDEW wg wyboru — endodoncja, choroby błony śluzowej,
   stomatologia dziecięca, protetyka, chirurgia albo dokończenie zachowawczej.
