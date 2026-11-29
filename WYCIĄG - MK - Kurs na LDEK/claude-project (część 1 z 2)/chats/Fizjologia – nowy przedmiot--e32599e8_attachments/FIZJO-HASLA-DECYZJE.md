# Fabryka haseł — fizjologia: decyzje prowadzącego (obowiązują wszystkie tematy)

## 1. Skala: 35–55 haseł na temat (wzór: biochemia BCH-08 = 30 haseł)
Lista z kroku 1 ma za dużą ziarnistość. Przy redukcji:
- **Zostają osobno:** pojęcia, o które pyta egzamin/kolokwium jako o główne (`pytania_glowne`), wskaźniki i pomiary z normą, klasyfikacje, eponimy, prawa (Franka–Starlinga, Laplace'a itp.), procedury CX.
- **Scal do hasła nadrzędnego** (id wchłoniętego → `zastepuje`, aliasy przenieś): hasła bez pytań, które są akapitem opisowym; pary „zjawisko + jego odwrotność” (hipo-/hiper-, wdech/wydech → jedno hasło z tabelą); definicje składowych, które student szuka razem (np. objętości oddechowe w jednym haśle z tabelą, pojemności w drugim).
- Hasło bez żadnego pytania zostaje osobno tylko, gdy jest nazwanym pojęciem/wskaźnikiem, którego student będzie szukał po nazwie.
- Tabela B (spoza podręcznika): tylko pojęcia z pytań. Prawa i tła bez pytań → ramka POZA w haśle nadrzędnym, nie osobne hasło.

## 2. Właściciel pojęć nakładających się między tematami (jedno id w jednym temacie; inne tematy linkują przez `powiazane`)
- Transport O₂/CO₂, krzywa dysocjacji, efekt Bohra/Haldane'a, Hb jako przenośnik → **S5**. S2 ma hemoglobinę jako białko krwi (budowa, odmiany, normy).
- Bufory krwi, pH krwi, zaburzenia kwasowo-zasadowe (ogólnie) → **S2**; oddechowa regulacja pH → S5 (link); nerkowa (wydzielanie H⁺, odzysk HCO₃⁻) → **S7**.
- Ciśnienie tętnicze, regulacja → **S6**; pomiar ciśnienia (metody RR/Korotkow, palpacyjna), klasyfikacja ESC → **CX**.
- Spirometria jako badanie, PEF, próba Tiffeneau, FEV1/FVC → **CX**; definicje objętości i pojemności płuc → **S5**.
- EKG (załamki, odcinki, odprowadzenia, oś) → **CX**; elektrofizjologia serca, układ bodźcoprzewodzący → **S6**.
- Grupy krwi, hemostaza: fizjologia → **S2**; próby laboratoryjne (próba krzyżowa, czas krwawienia, Bürker, OB, Hct, leukogram jako badanie) → **CX**.
- Odruchy: fizjologia łuku i rdzenia → **S3**; badanie konkretnych odruchów (kolanowy, Achillesa, źreniczny) → **CX**; receptory czucia i zmysły → **S4**; badania wzroku/słuchu/równowagi (Snellen, Weber, Rinne, Schwabach, perymetria) → **CX**.
- PPM, CPM, SDDP, równoważnik energetyczny, termoregulacja → **S8** (przemiana materii); S2 i S5 linkują.
- Gospodarka wapniowo-fosforanowa, fosforany osocza → **S9** (hasło `phys-fosforany-osocza` przenieść do S9, jeśli ma pytania — pytanie z innego tematu w polu `pytania` jest dozwolone, walidator da ostrzeżenie).
- Mięśnie (szkieletowy, gładki), synapsa nerwowo-mięśniowa → **S1**; synapsa ośrodkowa, neuroprzekaźniki → **S3**; mięsień sercowy → **S6**.
- Ślina, smak → S8 (ślina) / S4 (smak).
- Hormony: wszystkie → **S9**; inne tematy linkują (aldosteron/ADH w S7 jako mechanizm nerkowy z linkiem do S9).
Prefiks wszystkich: `phys-`. Linki do id z innego tematu fizjologii są dozwolone; w `powiazane` użyj id właściciela (uzgodnij nazwę: slug od mianownika polskiej nazwy, bez polskich znaków).

## 3. Dublety z innymi przedmiotami (biochemia `bch-`, farmakologia `far-`, kliniczne)
Nie dubluj hasła, które istnieje i opisuje to samo. Fizjologiczne hasło powstaje tylko, gdy fizjologia ma własną treść egzaminacyjną (np. regulacja, normy fizjologiczne); wtedy linkuj `zob` do hasła `bch-`/`far-`. Czyste definicje biochemiczne (karboksyhemoglobina jako związek, 2,3-BPG jako metabolit) → sam link.

## 4. Błędy i rozbieżności w źródłach
- Zdanie książki, które jest błędne (np. Górski s. 178, przekrój w 23. generacji; Górski s. 132, antygen D; Górski s. 146, frakcja wyrzutu): treść główna trzyma ujęcie rozdziału platformy (który już to skorygował); ramka POZA lub PUŁAPKA mówi, że książka pisze inaczej.
- Traczyk vs Górski: oba ujęcia w treści (równorzędne źródła), jak w rozdziale platformy.
- Pytania z wątpliwym kluczem: nie zmieniasz banku; wypisz je w `_lista.md` / raporcie w sekcji „Do decyzji Miłosza”.

## 5. ESC i instrukcje do ćwiczeń
Klasyfikacje ESC (2018/2024) i treści z instrukcji do ćwiczeń są w rozdziale platformy → to treść podręcznikowa (baza = rozdział), nie POZA. Strony: `"instr. 13.1"`; dla ESC przypis DOI w `## Źródła`.
