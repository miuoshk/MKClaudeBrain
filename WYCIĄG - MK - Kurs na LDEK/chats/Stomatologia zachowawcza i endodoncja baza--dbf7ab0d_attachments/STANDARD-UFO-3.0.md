# STANDARD UFO 3.0.2 — wyciąg dla pisarza (Kurs na LDEK)

Pełny standard ma też sekcje o UI i migracji. Tu jest wszystko, czego potrzebuje pisarz bloków.

## 1. Zasady nadrzędne
1. Stałe sloty, ta sama forma zawsze. Kreatywność w treść, nie w formę.
2. Jedna rola na blok. Test: zakryj blok — jeśli nic nie zginęło, blok wypada.
3. Granica decyzji przed opisem: najpierw „co odróżnia klucz od tego, co prawie wybrałem” (pivot), potem „co wiem o kluczu”. Cechy wspólne klucza i pivot nie otwierają wyjaśnienia.
4. Prawda kliniczna ważniejsza niż chwytliwość. Typowa cecha ≠ warunek bezwyjątkowy. Strzałka `→` tylko dla przyczyny→skutku albo krok→krok.
5. Trudne słowa, proste zdania. Terminologia w rejestrze CEM. Sedno w pierwszym zdaniu.
6. Zero nowych faktów bez dowodu (PROJEKT `dowód:`) albo bez pokrycia w treści pytania.
6a. Siła twierdzenia = siła źródła. Źródło mówi „może/często/zwykle/zaleca się” → blok nie mówi „zawsze/wyklucza/jedyny/konieczna”.
6b. Opinia albo jedno badanie ≠ reguła. Odsetki z badań: „w badaniach…”, „opisuje się…”. Bez „według autora/podręcznika”.
7. Komentarz opisuje opcję, nie człowieka („Pasuje wiekiem, ale…”, nigdy „Wybrałeś…”).

## 2. Typy
- `single_best_answer` (SBA): opcje to treści; także pytania o kolejność („1, 2, 3, 4” jako sekwencja), dopasowania („1c, 2b, 3a”), pytania z zestawami, w których szuka się stwierdzeń FAŁSZYWYCH, i opcje typu „odpowiedzi C i D są prawidłowe”.
- `statement_set`: trzon ze stwierdzeniami `1) …`, opcje to zestawy numerów („1, 2 i 5”, „tylko 4”, „wszystkie wymienione”), a klucz = dokładnie zbiór stwierdzeń PRAWDZIWYCH (albo „należących” — np. „wskaż czynniki humoralne”: isTrue = czynnik humoralny). Jeśli pytanie każe wskazać fałszywe stwierdzenia → SBA. Jeśli dwie opcje dają ten sam zestaw albo opcja nie jest zestawem → SBA.

## 3. Bloki
### takeaway — „Zasada”
Jedna rzecz do zapamiętania, fiszka zrozumiała bez pytania. Twardo ≤ 200 zn., redakcyjnie ≤ 140. Jedno zdanie albo `A → B`. Bez boldów, list, „Pamiętaj”. Bez wyliczanki 4+ elementów z `+`. Nie samo powtórzenie klucza.

### distractors — SBA, komentarz do KAŻDEJ opcji poza kluczem
Dlaczego opcja kusi i gdzie rozumowanie się łamie. Redakcyjnie ≤ 22 słowa, jedno zdanie. Zachowaj kwalifikator opcji („zawsze”, „nigdy”, „wyłącznie”, „jedynie”, „główn-”, „dopiero”, „natychmiast”, „każd-”, „wszystk-”, „tylko”, „bez ”) i obal zdanie Z tym kwalifikatorem. Nie obalaj tego, co w opcji prawdziwe. Zakaz trybu rozkazującego, drugiej osoby, liter opcji.
**Pytania z przeczeniem** („fałszywe”, „nie jest”, „z wyjątkiem”, „nie wystąpi”): klucz = jedyne zdanie fałszywe; komentarze do pozostałych opcji mówią, dlaczego są prawdziwe: „Trafne: …” / „Występuje: …” + konkret. Akapit 1 Wyjaśnienia obala klucz.

### correctReason — „Wyjaśnienie” (SBA obowiązkowe)
Twardo ≤ 900 zn., redakcyjnie ≤ 70 słów, 2–3 akapity po 1–2 zdania.
1. Akapit 1 = granica decyzji: dane z trzonu → kryterium z pivot → decyzja. Musi zawierać słowa z `pivot.criterion` i choć jedno słowo treściowe z trzonu.
2. Akapit 2 = mechanizm (łańcuch przyczynowy).
3. Akapit 3 (opcjonalnie) = granica stosowania, wyjątek.
Bold 1–3 na całość: nazwa jednostki, kryterium, wartość progowa. Nigdy całe zdania. Ostatni akapit nie powtarza Zasady.
W statement_set: `WYJAŚNIENIE:` = jedno zdanie spinające ≤ 300 zn. (pole musi istnieć).

### trap — „Co łatwo pomylić” (opcjonalne)
Heurystyka przenośna, celuje w pivot (musi dzielić słowo treściowe z opcją/stwierdzeniem pivot albo z kryterium). ≤ 220 zn. Podobieństwo do Zasady ≥ 0,5 = FAIL (C07), 0,35–0,5 = WARN. Uczciwą Pułapkę da się napisać w ok. 60% pytań; brak to nie wada — wtedy w PROJEKT `uwaga: Pułapka pominięta — <powód>` i puste `PUŁAPKA:`.

### contrast — „Kontrast” (opcjonalne)
Tabela `| Cecha | X | Y |`, nagłówek + max 4 wiersze, 2–3 kolumny, komórka ≤ 80 zn. (redakcyjnie ≤ 40). Musi mieć wiersz z cechą nieobecną w Wyjaśnieniu.

### pivot (niewidoczne)
SBA: `PIVOT: <litera dystraktora> | <kryterium ≤ 120 zn., bez pełnych zdań>` — najsilniejszy dystraktor. statement_set: `PIVOT: <numer stwierdzenia> | <kryterium>` — stwierdzenie, które najczęściej się myli.

### STWIERDZENIA (statement_set)
Wiersz na stwierdzenie: `n | P/F | etykieta | uzasadnienie | korekta`
- etykieta: uchwyt rzeczownikowy ≤ 60 zn. (≤ 40 przy 9+ stwierdzeniach);
- uzasadnienie ≤ 250 zn.: dlaczego prawda/fałsz, dokładnie w elemencie przesądzającym;
- korekta: tylko dla F, obowiązkowa, ≤ 160 zn. — jak brzmi prawda; dla P kolumny nie ma (4 kolumny);
- nigdy znaku `|` w treści komórek.
`optionStatements` liczy skrypt z tekstu opcji.

## 4. Reguły twarde na każdym tekście
T1 zero liter opcji („odpowiedź B”, „opcja C”) · T2 zero nagłówków markdown · T3 zero emoji · T4 zero meta-odwołań („zgodnie z materiałem”, „według podręcznika/autorów/źródła”, „materiał podaje”, „jak podano”, „w tym podziale”) · T5 zero form -łeś/-łaś · T6 zero trybu rozkazującego na początku komentarza · T7 zero „wszystkie/żadne z powyższych” · T8 zero prostego cudzysłowu `"` (tylko „ ”) · T9 zero TODO.
Dodatkowo w blokach: zero słów „książka/podręcznik/źródło/materiał/rozdział”, zero nazwisk autorów podręcznika, zero liter opcji.

## 5. Język
Bold 1–3 w Wyjaśnieniu, 0 w Zasadzie, ≤ 1 w dystraktorze i Pułapce. Kursywa: łacina, nazwy gatunkowe. Liczby z jednostką i spacją (`2 mm`), zakresy półpauzą (`1–2 mm`). Formy bezosobowe. Zakazane: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.

## 6. Dowody w PROJEKT (nie trafia do bazy)
| Wiersz | Reguła |
|---|---|
| `dowód: [Z04] „dosłowny fragment”` / `dowód: [E13] „…”` | ≥ 1 na pytanie, potwierdza klucz albo rozstrzygające stwierdzenie; fragment ≥ 8 słów skopiowany DOSŁOWNIE z pliku (z literówkami OCR); lokalizator = plik rozdziału (Z01–Z23 zachowawcza, E01–E24 endodoncja); jedna myśl = jeden wiersz = jeden cudzysłów „…” |
| `wiedza-ogólna: <czego dotyczy>` | fakt konieczny, którego podręczniki nie pokrywają; oszczędnie; nigdy jako `dowód:` |
| `spór-klucza: [siła: niska/średnia/wysoka] …` | klucz broni się, ale inna opcja też ma oparcie |
| `zmiana-treści: <co> — <dlaczego> [Z..]` | każda zmiana trzonu/opcji/klucza względem CEM |
| `ślepo: <litera>` | Twoja odpowiedź przed sięgnięciem do podręcznika |
| `uwaga: …` | WARN zostawiony świadomie, Pułapka pominięta itp. |

## 7. Wzorzec SBA (fragment)
```
ZASADA: Agresywna wielokomorowa torbiel przedniego odcinka żuchwy, przekraczająca linię pośrodkową, u osoby w średnim wieku → torbiel gruczołowa.
WYJAŚNIENIE:
Rozstrzygają dwie cechy z trzonu: **przedni odcinek żuchwy z przekroczeniem linii pośrodkowej** i **58 lat**. Torbiel rogowaciejąca rośnie typowo w tylnym odcinku i u młodszych, gruczołowa z przodu i w średnim wieku.

Pozostałe cechy wskazują na proces agresywny: rozdęcie kości → przerwanie blaszki zbitej → ucisk nerwu → drętwienie wargi (**objaw Vincenta**). Tak zachowują się obie torbiele z tej pary, więc same niczego nie różnicują.
PIVOT: d | przedni odcinek żuchwy i przekroczenie linii pośrodkowej; wiek 58 lat
DLACZEGO-NIE:
b: Wymaga wcześniej usuniętego zęba o martwej miazdze; jest jednokomorowa i nie przekracza linii pośrodkowej.
c: Zwykle jednokomorowa z uwapnieniami; nie tłumaczy agresywnego wzrostu ani drętwienia wargi.
d: Agresywna i wielokomorowa jak gruczołowa, ale typowo w tylnym odcinku żuchwy (kąt, gałąź) i u młodszych pacjentów.
e: Wymaga częściowo zatrzymanego zęba z nawracającym zapaleniem, a tu zęby są żywe i bez stanu zapalnego.
PUŁAPKA: Objawy agresji (rozdęcie, perforacja blaszki, drętwienie wargi) mają obie agresywne torbiele; różnicuje lokalizacja i wiek, a nie objawy.
```

## 8. Wzorzec statement_set (fragment)
```
ZASADA: Połączenie ustno-zatokowe najczęściej po pierwszym górnym trzonowcu; ujemna próba Valsalvy go nie wyklucza.
WYJAŚNIENIE:
Prawdziwe są objawy przepływu, podział przyczyn i fałszywie ujemna próba przy zmianie w świetle zatoki.
STWIERDZENIA:
1 | F | najczęściej po drugim przedtrzonowcu | Najczęstszym sprawcą jest górny pierwszy trzonowiec, a nie przedtrzonowiec. | Najczęściej po usunięciu górnego pierwszego trzonowca.
2 | P | krwawienie z nosa, przechodzenie płynów i powietrza | Otwarte dno zatoki → swobodny przepływ krwi, płynów i powietrza między jamą ustną a zatoką.
3 | F | sonda kulkowa napotyka opór kostny | Opór kostny oznacza zachowane dno zębodołu; połączenie potwierdza właśnie jego brak. | Sonda nie napotyka oporu kostnego.
PIVOT: 5 | ujemna próba nie wyklucza połączenia
PUŁAPKA: Ujemny test czynnościowy wyklucza tylko wtedy, gdy nic nie blokuje przepływu; zmiana w świetle zatoki daje wynik fałszywie ujemny.
```

## 9. Pytania ślepej recenzji (do samokontroli)
Czy klucz jest jedyną obronną odpowiedzią? Który dystraktor najsilniejszy — czy to pivot? Czy akapit 1 go odcina? Czy któryś blok można usunąć bez straty? Czy Zasada działa jako fiszka? Czy któreś zdanie jest prawdą tylko „w tym źródle”? Czy cecha typowa udaje bezwyjątkową? Czy któreś zdanie mówi mocniej niż źródło?
