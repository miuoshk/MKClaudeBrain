# Styl CEM — formy pytań i język

Wyprowadzone z pomiarów na korpusie 1774 pytań LDEK (ortodoncja, periodontologia,
protetyka, chirurgia stomatologiczna, stomatologia zachowawcza z endodoncją).

To jest **odcisk stylistyczny**, nie wzorzec merytoryczny. CEM bywa niejasny,
bywa nieaktualny, bywa błędny. Kopiujemy formę, nie wady.

---

## Trzy typy pytań

### T-UZUP — uzupełnieniowe (~36%)

Trzon urwany, opcje go dokańczają gramatycznie. Najczęstsza forma.

```
Bezpośrednią przyczyną resorpcji zewnętrznej zapalnej korzenia jest:

A. uraz zwarciowy przy zachowanej żywej miazdze
B. martwica miazgi z zakażeniem kanału i uszkodzeniem cementu
C. przewlekłe zapalenie przyzębia brzeżnego
D. nadmierny nacisk aparatu ortodontycznego na wierzchołek
E. odkładanie się cementu wtórnego w okolicy okołowierzchołkowej
```

**Wymóg:** wszystkie opcje muszą pasować gramatycznie do urwanego trzonu.
Niedopasowanie przypadka albo rodzaju to natychmiastowy cue.

### T-ZEST — zestawieniowe (~30%)

Numerowane stwierdzenia, opcje to kombinacje numerów.

```
Oceń poprawność stwierdzeń dotyczących znieczulenia nasiękowego:

1) skuteczność zależy od grubości blaszki kostnej
2) w żuchwie w odcinku bocznym jest metodą z wyboru
3) czas wystąpienia znieczulenia wynosi zwykle 2–5 minut
4) dodatek wazokonstryktora wydłuża czas działania
5) jest przeciwwskazane przy zapaleniu tkanek w miejscu wkłucia

A. 1, 3 i 4
B. 1, 4 i 5
C. 2, 3 i 5
D. 1, 2 i 4
E. 3, 4 i 5
```

**Kontrakt formalny:**
- trzon zaczyna się od „Oceń poprawność stwierdzeń" albo „Oceń poprawność
  poniższych stwierdzeń" i kończy dwukropkiem
- opcje zawierają **wyłącznie** rosnące numery, przecinki i spójnik „i"
- zakazane obudowy: „zgodne z prawdą są pozycje", „trafny zestaw obejmuje",
  „prawidłową kombinację tworzą zdania", „za prawdziwe należy uznać punkty"
- liczba prawdziwych stwierdzeń: 2, 3 albo 4 (nigdy 0, 1 ani 5)

Reguły konstrukcji kombinacji: `dystraktory.md`, sekcja o T-ZEST.

### T-OCEN — oceniające (~25%)

Pytanie o ocenę zależności, poprawności twierdzenia lub relacji między dwoma
elementami. Nie ma numerowanych stwierdzeń — ocenia się wprost.

```
Wskaż prawidłową ocenę zależności między głębokością kieszonki przyzębnej
a utratą przyczepu łącznotkankowego:

A. są to parametry tożsame i mierzone tą samą metodą
B. głębokość kieszonki zawsze przekracza utratę przyczepu
C. przy recesji dziąsła utrata przyczepu przekracza głębokość kieszonki
D. utrata przyczepu jest mierzalna wyłącznie radiologicznie
E. oba parametry zmieniają się proporcjonalnie niezależnie od położenia dziąsła
```

Ta forma jest najsłabiej opisana w dokumentacji, a stanowi ćwierć korpusu.
Wymaga własnej logiki generowania — dystraktory to zwykle **odwrócone relacje**,
**fałszywe tożsamości** i **nadmierne generalizacje**.

### Formy pochodne

Nakładają się na powyższe, nie są osobnymi typami:

| Forma | Udział | Uwagi |
|---|---|---|
| negatywna | ~10,7% | patrz `dystraktory.md` |
| winietka kliniczna | ~3,2% | każdy detal musi rozstrzygać |
| „wszystkie wymienione" | ~8,9% | dozwolone, ostrożnie — patrz niżej |

---

## Język

### Zakazane bezwzględnie

| Zakaz | Powód |
|---|---|
| **„Zaznacz"** | zero wystąpień w korpusie 1774 pytań |
| **NIE / NIGDY wielkimi literami** | CEM nigdy nie kapitalizuje negacji |
| **„wszystkie powyższe" / „poniższe"** | opcje są tasowane przy renderowaniu → odniesienie pozycyjne staje się fałszem |
| **„żadna z powyższych"** | jw. plus tworzy pytanie o pytaniu, nie o wiedzy |
| odwołania do materiału | „według skryptu", „w prezentacji podano", „jak wynika z tekstu" — egzaminowany nie zna twojego źródła |
| podwójna negacja | negacja w trzonie **i** w opcji |

### Zamienniki

- zamiast „wszystkie powyższe" → **„wszystkie wymienione"**
- zamiast „Zaznacz prawidłową odpowiedź" → **„Wskaż…"** albo po prostu urwany
  trzon z dwukropkiem
- zamiast „NIE jest" → **„nie jest"**

### O „wszystkie wymienione"

Konstrukcja jest autentyczna (8,9% korpusu) i **nie jest zakazana**. Ale:

- model ma zmierzone obciążenie **+16 punktów procentowych** w stronę wybierania
  jej jako klucza — więc jeśli jej używasz, świadomie kontroluj, żeby nie była
  kluczem częściej niż wynikałoby z losu
- nigdy nie łącz jej z trzonem negatywnym (powstaje druga poprawna odpowiedź)
- nigdy nie stawiaj jej jako jedynej opcji „zbiorczej" wśród czterech
  szczegółowych, gdy jest kluczem — to cue

### Rytm batcha

Studenci wyczuwają szablon szybciej, niż myślisz. W batchu ≥10 pytań:

- **co najmniej cztery różne rodziny trzonów** (nie cztery synonimy tej samej
  konstrukcji)
- żadna rodzina otwarć nie przekracza **45%** — „Który/Która/Które/Którą" liczą
  się jako **jedna** rodzina
- różnicuj **operację poznawczą**, nie tylko pierwsze słowo: rozpoznanie,
  porównanie, mechanizm, klasyfikacja, próg, wskazanie, kolejność, wyjątek
- różnicuj **kolejność informacji** w trzonie (najpierw przypadek vs najpierw
  pytanie)
- różnicuj **profil długości opcji** — nie rób trzydziestu pytań z opcjami po
  6 słów

Sztuczna różnorodność przez podmianę synonimów przy zachowaniu tego samego
szkieletu gramatycznego **nie liczy się** i jest wykrywalna.

---

## Ton

Egzaminator do zdającego. Bezpośrednio, rzeczowo, bez ozdobników i bez
protekcjonalności.

**Dobrze:**
> Przyczyną nieskutecznego znieczulenia przewodowego żuchwy przy prawidłowej
> technice jest najczęściej:

**Źle:**
> Zastanówmy się teraz nad interesującym zagadnieniem, jakim jest problematyka
> nieskuteczności znieczulenia — która z poniższych możliwości wydaje się
> najbardziej prawdopodobna?

Trzon ma być **samowystarczalny**: zawierać wszystko, co potrzebne do wyboru
jednej najlepszej odpowiedzi, i nic ponadto. Każdy szczegół, który nie zmienia
decyzji, wytnij.
