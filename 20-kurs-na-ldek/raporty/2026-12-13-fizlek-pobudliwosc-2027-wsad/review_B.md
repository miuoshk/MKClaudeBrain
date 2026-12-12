# Recenzja B: out_CZ08.json + out_CZ12.json (FIZLEK 2027-2, pytania 156–175)

## Podsumowanie
- Krytyczne (błąd merytoryczny, zły klucz m1, dwie dobre odpowiedzi): **0**
- Drobne / do poprawy: **9**, w tym 2 przeoczone spory (172c, 167b) i 1 dystraktor m1 do wymiany ze względu na ryzyko (167 m1 e)
- Etap 1 na ślepo: **20/20 zgodnych** z `m1.correct_option_id`. Jedyna moja wątpliwość (161 m1 d) rozwiązana na korzyść klucza, patrz niżej.
- Sprawdzone automatycznie: klucz P/F = `key_katedra` w 20/20; poprawki tekstu zdań to tylko wielka/mała litera, półpauzy, „Cl–”, deklaracja w 163d i usunięcie „receptorów” w 173d (sensu nie zmieniają); brak słów zakazanych, prostych cudzysłowów, nagłówków i odwołań do liter; długości UFO 3.0 w limicie; klucze `distractors` i `pivot` poprawne; rozkład liter m1 a/b/c/d/e = 4/4/4/4/4; każde zdanie fałszywe bez sporu kończy się „Prawidłowo:”, każde pytanie ze sporem ma „Uwagę do klucza”.

## Lista problemów
`id | pole | problem | proponowana poprawka`

1. **…-172 | options[c].explanation (+ explanation) | przeoczony spór.** Klucz: fałsz („kończy się fazą izometryczną”). Pojedynczy skurcz z obciążeniem następczym (afterloaded) kończy się jednak izometrycznym rozkurczem: mięsień najpierw wydłuża się izotonicznie, aż obciążenie znów spocznie na podporze, a potem napięcie spada przy stałej długości (odpowiednik rozkurczu izowolumetrycznego komory). Wyjaśnienie podaje jako fakt, że „faza izotoniczna zamyka skurcz”. | Zamienić na: „Na zajęciach przyjmuje się: fałsz. Jeśli skurczem nazywamy tylko fazę czynną, kończy go faza izotoniczna: po zrównaniu napięcia z obciążeniem wtórnym mięsień skraca się przy stałej sile. Według aktualnej fizjologii pełny cykl skurczu z obciążeniem następczym kończy się jednak izometrycznym spadkiem napięcia, gdy obciążenie wróci na podporę (podobnie jak rozkurcz izowolumetryczny komory).” Dopisać `"c"` do `dispute` i do explanation: „> **Uwaga do klucza:** Zdanie o zakończeniu fazą izometryczną na zajęciach uznaje się za fałszywe, bo fazę czynną zamyka skracanie izotoniczne; według aktualnej fizjologii pełny cykl kończy izometryczny rozkurcz.”

2. **…-167 | options[b].explanation | stwierdzenie zbyt kategoryczne (możliwy spór).** „Działanie Ca2+ w neuronie nie przebiega przez kanały Na+ bramkowane wapniem” to nieprawda w sensie absolutnym. Neurony mają niespecyficzne kanały kationowe aktywowane przez Ca2+ (CAN, TRPM4/TRPM5) przewodzące głównie Na+. Dają depolaryzację następczą i potencjały plateau. Klucz można utrzymać, bo zdanie mówi o „zmniejszaniu potencjału”, ale wyjaśnienie nie może przeczyć istnieniu tych kanałów. | „Głównym kanałem, przez który Ca2+ zmienia potencjał neuronu, są kanały K+ zależne od Ca2+ (BK, SK): hiperpolaryzują one błonę. Istnieją też kanały kationowe aktywowane przez Ca2+ (np. TRPM4), które przepuszczają Na+, ale błonę depolaryzują, a nie stabilizują. Prawidłowo: Ca2+ zmniejsza depolaryzację przez wapniozależne kanały K+.”

3. **…-167-m1 | options[e] + distractors.e | dystraktor broniony na poziomie eksperckim.** „wapniozależne kanały Na+, przez które Ca2+ depolaryzuje błonę neuronu”: przez kanały CAN/TRPM4 wapń rzeczywiście depolaryzuje neuron (depolaryzacja następcza). Student LEK tego nie wybierze, ale to potencjalny punkt odwołania, a uzasadnienie dystraktora jest przez to nieprecyzyjne. | Wymienić opcję e na jednoznacznie fałszywą: „kanały T, które inaktywują się dopiero po ok. 500 ms i sterują ekspresją genów”. distractors.e: „Kanały T są niskonapięciowe i szybko się inaktywują; wspierają depolaryzację i serie iglic. Długą aktywację (inaktywacja po ok. 500 ms) i sterowanie ekspresją genów mają kanały L.”

4. **…-175 | options[e].explanation | obrona niedoszacowana.** Łagodna hiperkaliemia (ok. 5,5–7 mmol/l) faktycznie może przejściowo przyspieszyć przewodzenie: błona jest bliżej progu, a kanały Na+ są jeszcze w większości dostępne. Jest to opisany efekt dwufazowy (supernormal conduction). Dopiero dalszy wzrost K+ spowalnia przewodzenie. Obecne „bywa odczytywane jako szybsze przewodzenie” sugeruje, że to tylko złudzenie. | „Na zajęciach przyjmuje się: prawda. Obrona: w łagodnej hiperkaliemii błona leży bliżej progu, a większość kanałów Na+ jest jeszcze dostępna, więc przewodzenie może przejściowo nieco przyspieszyć. Według aktualnej fizjologii przy wyraźnej hiperkaliemii dominuje inaktywacja kanałów Na+: faza 0 narasta wolniej i ma mniejszą amplitudę, a przewodzenie zwalnia (wydłużenie PQ, poszerzenie QRS).”

5. **…-163 | options[e].explanation | „wyłącznie hamująco” to przesada.** Hamowanie autogenne z włókien Ib to reguła w spoczynku, ale w czasie lokomocji (faza podporu) droga Ib może pobudzać własny mięsień (dodatnie sprzężenie siłowe). Poza tym sam trzon („siła zależy od…”) jest zgodny z tym, że odruch siłę ogranicza, więc „nie jest czynnikiem jej rozwijania” brzmi zbyt ostro. | Zakończenie zmienić na: „Według aktualnej fizjologii ten odruch w typowych warunkach siłę zmniejsza (hamowanie autogenne), czyli reguluje ją głównie hamująco, a nie jest mechanizmem jej zwiększania.”

6. **…-174 | options[b].explanation, explanation (Zasada), m1 options[d]/correctReason/takeaway | nieprecyzyjna wartość progowa.** 0,1 µmol/l to spoczynkowe stężenie Ca2+, a MLCK aktywuje się przy ok. 0,5–1 µmol/l. Rozkurcz zaczyna się więc już przy spadku Ca2+ poniżej poziomu aktywacji, a 0,1 µmol/l to jego punkt końcowy. Klucz i podręcznik (S1, łańcuch skurczu mięśnia gładkiego, krok 6) to przyjmują, więc to nie spór, tylko kwestia sformułowania. | m1 options[d]: „następuje, gdy stężenie Ca2+ w cytozolu wraca do poziomu spoczynkowego, ok. 0,1 µmol/l”. W correctReason i P/F b: „Gdy stężenie Ca2+ w cytozolu spada do poziomu spoczynkowego (ok. 0,1 µmol/l), kompleks kalmodulina-Ca2+ się rozpada…”.

7. **…-168 | options[c].explanation | brak przydatnego niuansu.** Glicyna jest też koagonistą receptora NMDA. Bez niej glutaminian nie otwiera tego kanału, więc twierdzenie „glicyna tylko hamuje” jest niepełne. Klucz (fałsz) zostaje. | Dopisać przed „Prawidłowo:”: „Glicyna jest też koagonistą receptora NMDA, ale sama nie wywołuje EPSP.”

8. **…-162 | options[e].text | zapis jonów niezgodny ze standardem.** „pompy Na+-K+” | „pompy Na+/K+” (dopisać do `text_fixes`).

9. **…-175-m1 | text | trzon nie obejmuje opcji.** Dwie opcje (b, d) dotyczą wpływu hiperkaliemii na potencjał czynnościowy, a trzon pyta tylko o potencjał spoczynkowy. | „Które zdanie o potencjale spoczynkowym kardiomiocytów komorowych i skutkach jego zaburzeń jest prawdziwe?”

Uwagi bez obowiązku poprawy:
- 171b (klucz: fałsz, „polega na internalizacji”): internalizacja jest pierwszym etapem regulacji w dół. Wyjaśnienie uczciwie to mówi, więc wpis do `dispute` nie jest konieczny.
- 168b: GABA działa pobudzająco w niedojrzałych neuronach (wysoki Cl– wewnątrz). Na tym poziomie można pominąć.

## Rozjazdy etapu 1 z kluczem m1
- Brak rozjazdów liter (20/20).
- 161 m1: na ślepo uznałem opcję d („uwolnienie wymaga większego stężenia Ca2+”) za częściowo bronioną. Po sprawdzeniu klucz jest poprawny. S1 (sekcja o purynach i neuropeptydach) podaje wprost, że uwolnienie neuropeptydów wymaga mniejszego stężenia Ca2+. Zgadza się to z literaturą: duże pęcherzyki mają czujnik Ca2+ o większym powinowactwie, ale leżą daleko od kanałów, stąd potrzeba silniejszej impulsacji. Dystraktor i pułapka dobrze to opisują.
- 174 m1: na ślepo wybrałem d (zgodnie z kluczem) z niską pewnością co do sformułowania. Szczegóły w punkcie 6.

## Przeoczone spory
- **172c** (fałsz wg klucza): pełny skurcz z obciążeniem następczym kończy się izometrycznym rozkurczem. Patrz punkt 1. Najważniejsze do poprawy.
- **167b** (fałsz wg klucza): kanały kationowe aktywowane przez Ca2+ istnieją. Spór słaby (zdanie mówi o „zmniejszaniu potencjału”), ale wyjaśnienie trzeba złagodzić. Patrz punkt 2.
- Pozostałe spory ze SPEC (159a, 161a/b, 163a/e, 164d, 167c, 171c/e, 173a/d, 174d/e, 175c/e) są opisane zgodnie z formułą „Na zajęciach przyjmuje się…” + „Według aktualnej fizjologii…”, z poprawną treścią i wartościami (sprawdzone z S1/S6: –90/–80 mV, EK ok. –95 mV, refrakcja do ok. –50 mV, kanały L –20 mV/500 ms, zanik po 3–4 miesiącach + ok. 12 miesięcy, pompa wapniowa błony w rozkurczu mięśnia gładkiego).
