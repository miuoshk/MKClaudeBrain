# MAPA CIAŁA + ILUSTRACJE PREMIUM: handoff dla czatu wykonawczego

Data: 2026-10-10 · Właściciel: Miłosz (ZENIT LABS, kursnaldek.pl) · Projekt: Kurs na LDEK
Status: **forma zatwierdzona** na pilocie „Studio map” (wygląd premium, klikalność, tryby Nauka / Quiz / Studio). Teraz pełna produkcja w tym czacie.

---

## 0. Co ma powstać (jednym zdaniem)

**Jedna mapa ciała człowieka:** sylwetka z narządami → zoom w narząd → otwiera się kolejny komponent (narząd w przekroju) → zoom dalej → komórka / synapsa / receptor. Na każdym poziomie elementy są klikalne i podpięte do atlasu leków. Całość jest sprawdzalna w trybie Studio.

Decyzje Miłosza:
- **Podstawa:** obraz człowieka, potem zoom i otwieranie kolejnych komponentów („zależy mi, żeby był obraz człowieka i później można było sobie zoomować i wtedy otwierać kolejne komponenty”).
- **Estetyka:** taka jak w pilocie, z bazą Servier Medical Art. Ocena Miłosza: „wygląda dokurwienie”.
- **Ząb z pilota:** jest źle zrobiony merytorycznie (sekcja 6). Do przerobienia, nie do kopiowania.

---

## 1. Co już istnieje (nie rób od nowa)

| Co | Gdzie |
|---|---|
| Pilot Studio (4 schematy, Nauka/Quiz/Studio) | artifact `https://claude.ai/artifact/FpyiumLpVYUdW63E3WYRmz`; plik: `Claude outputs/mapa/pilot/studio_map.html` |
| Demo mapy ciała (sylwetka rysowana ręcznie, zoom do nefronu, tryb leku) | artifact `https://claude.ai/artifact/Uk3YbvphtNkLjhYhWDgruQ`; szablon w projekcie: `claude/mapa/demo/mapa_ciala_template.html` |
| Atlas celów i leków v3 (486 celów, 1478 leków, 1388 kart) | artifact `https://claude.ai/artifact/XB3mYeMz9D5Lj7ZxXWqJzA` (czytaj akcją `read`, dane są w stronie); raport: `claude/RAPORT-SYNCHRO-ATLASU-2026-10-10.md` |
| Narzędzia pilota | projekt: `claude/mapa/pilot2/*` (extract.py, fills.py, prep_servier.py, specs.py, build_data.py, build_studio2.py, studio2.js, studio2_template.html); komputer: `Claude outputs/mapa/pilot/narzedzia/` |
| Generator synapsy (własny, bez Servier) | `claude/mapa/pilot/gen_synapsa.py` |
| Gotowe SVG | `Claude outputs/mapa/pilot/svg/` (serce, nefron, zab, synapsa-adrenergiczna) |
| Prompty Cursor dla kafla Farmakologia | `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` (sekcja „mapa i atlas”; do niej dopisujesz aneks na końcu, sekcja 9) |

**Ścieżki na komputerze Miłosza** (czat musi być połączony z komputerem przez aplikację desktop):
- Zestawy Servier (49 plików `SMART-*.pptx`): `/Users/miuoshk/Downloads/ServierMedicalArt-all-kits`
- Wyniki: `/Users/miuoshk/Downloads/Książki/Farmakologia Olszanecki - rozdziały/Claude outputs/mapa/`

---

## 2. Architektura mapy

### 2.1 Poziomy
- **L1 sylwetka**: jedna ilustracja człowieka z widocznymi narządami. Każdy narząd lub układ to hotspot, który otwiera węzeł L2.
- **L2 narząd lub układ**: przekrój, np. serce z układem przewodzącym, nefron, jama ustna, ściana żołądka. Hotspoty to tkanki lub odcinki; część otwiera węzeł L3.
- **L3 komórka, synapsa, receptor**: tu siedzą cele molekularne z atlasu, np. synapsa adrenergiczna, komórka okładzinowa, płytka krwi, bakteria.

### 2.2 Model danych: `mapa.json`
```json
{
  "wersja": "1.1",
  "wezly": [
    {"id": "cialo", "poziom": 1, "rodzic": null, "tytul": "Człowiek", "svg": "svg/cialo.svg", "atrybucja": "servier"},
    {"id": "serce", "poziom": 2, "rodzic": "cialo", "tytul": "Serce · układ przewodzący", "svg": "svg/serce.svg",
     "wejscie": {"hotspot_w_rodzicu": "serce"}, "atrybucja": "servier",
     "intro": {"h": "...", "p": "...", "lancuch": "..."}, "quiz": "Gdzie w sercu działa {lek}?"},
    {"id": "synapsa-adrenergiczna", "poziom": 3, "rodzic": "naczynia", "...": "..."}
  ],
  "tkanki": {"tk-dziaslo": {"n": "...", "e": "...", "leki": ["fenytoina", "..."]}}
}
```
Węzeł może mieć kilku rodziców przez `"rodzice": [...]`. Przykład: synapsę adrenergiczną otwierasz z serca (β₁) i z naczyń (α₁).

### 2.3 Nawigacja (semantyczny zoom)
1. Klik w hotspot z `data-otworz` animuje viewBox do bboxa hotspotu (≈400 ms, ease-out). Potem następuje przenikanie (crossfade ≈200 ms) do SVG dziecka.
2. Okruszki: `Człowiek › Nerka › Nefron › Komórka główna kanalika zbiorczego`. „Wstecz” robi animację odwrotną.
3. Kółko, szczypanie i przeciąganie działają na każdym poziomie, jak w pilocie. Głęboki link przez `#serce` (sam token, bez `=`, bo artifact przepuszcza tylko proste kotwice).
4. Na L1 hotspot narządu bez gotowego dziecka pokazuje listę celów i leków (jak demo), z etykietą „schemat w przygotowaniu”.

### 2.4 Tryby (z pilota, rozszerzone na drzewo)
- **Nauka**:
  - klik w hotspot otwiera panel z celami z atlasu (rozwijane `details`, leki B pierwsze) albo z opisem tkanki;
  - przycisk „Wejdź głębiej”, jeśli hotspot ma `data-otworz`.
- **Tryb leku** (z demo mapy ciała):
  - wpisujesz lek i podświetla się każdy hotspot na wszystkich poziomach, gdzie lek ma cel;
  - na L1 podświetlają się narządy, czyli agregacja celów z całego poddrzewa;
  - do tego lista miejsc z możliwością skoku.
- **Quiz**:
  - „Gdzie działa X?” na bieżącym poziomie;
  - wariant „ścieżka”: zacznij od L1 i dojdź do właściwego celu (punkty za każdy dobry poziom).
- **Studio**: kontrole z sekcji 5 dla bieżącego węzła oraz zakładka „całe drzewo” z pokryciem atlasu.

---

## 3. Kontrakt SVG v1.1 (obowiązuje każdy plik)

```
<svg viewBox="..." data-schemat="<id węzła>" data-poziom="1|2|3" data-wersja="1.1"
     data-baza="servier|wlasna" data-atrybucja="Servier Medical Art, CC BY 4.0">
  <defs>…clipPath z prefiksem id węzła…</defs>
  <g id="base" pointer-events="none">   grafika; przy data-baza="servier" kolory oryginalne są DOZWOLONE tylko tutaj
  <g id="hotspots">
     <g class="hs ov" data-cel="id1 id2" [data-typ="tkanka"] [data-otworz="<id węzła dziecka>"]
        data-nazwa="..." tabindex="0" role="button" aria-label="...">
        <path class="ov-f" .../>   klon kształtu z bazy (wypełnienie), BEZ fill/stroke
        <path class="ov-s" .../>   klon linii z bazy (np. pęczek Hisa), stroke-width ×3
        <rect class="ov-l" .../>   pole klikalne pod podpisem
  <g id="labels" pointer-events="none">  path.ldr (linia), circle.anc (kotwica), text.t-lbl + text.t-sub
  <g id="pins"></g>
</svg>
```
Zasady:
- `data-cel` to lista id celów z atlasu rozdzielona spacją. Przy `data-typ="tkanka"` jest to id z `mapa.json.tkanki` (prefiks `tk-`).
- Kolory warstw interaktywnych tylko przez tokeny `var(--d-*)` i klasy z szablonu. Zero literałów poza `#base`.
- Id wewnątrz pliku z prefiksem węzła (`sr-clip-0`), bo inaczej kolidują po złożeniu.
- Liczby zaokrąglone do 2 miejsc (`rnd()` w prep_servier.py). Cel: ≤350 KB na plik.
- Podpisy na marginesie, poza grafiką. Linia prowadząca kończy się kotwicą **wewnątrz** właściwej tkanki.
- Ilustracje z prostokątnym kadrem dostają zaokrąglony clip (`round=` w specs).

---

## 4. Proces Servier (sprawdzony w pilocie)

Ograniczenia środowiska:
- smart.servier.com jest zablokowany z kontenera i z komputera. Wektory są tylko w PPTX z folderu.
- python-pptx ładujący wiele zestawów naraz zabija proces (brak pamięci). Przetwarzaj **1 plik PPTX na raz** i kasuj kopie w kontenerze po użyciu.

Kroki:
1. **Przegląd zestawu:**
   - przenieś 1 plik PPTX do kontenera (`device_stage_files`);
   - `soffice --headless --convert-to pdf`, potem `pdftoppm -r 40 -png`;
   - złóż arkusz miniatur i **obejrzyj go** (Read na PNG).
   - Nie szukaj po tekście slajdów. W pilocie wyszukiwanie tekstowe nie znalazło sylwetki z narządami, a obraz mógł ją pokazać.
2. **Wycięcie:** `python3 extract.py plik.pptx nr_slajdu nazwa [max_left_fraction]`.
   - Zostawia kształty ilustracji. Pomija pola tekstowe, linie, małe strzałki i nawiasy (min(w,h) < 100000 EMU, poza grupami) oraz logo w dolnych 15%.
   - Składa wycięte kształty na pustym slajdzie i konwertuje: soffice → PDF → `pdftocairo -svg`; viewBox to bbox +6.
   - Opcjonalny `max_left_fraction` odcina sąsiednią ilustrację z lewej strony.
3. **Siatka współrzędnych:** `python3 grid.py nazwa 20` daje `nazwa.grid.png` z liniami co 20 jednostek. Z niej czytasz kotwice i pozycje podpisów.
4. **Inwentarz ścieżek:** `python3 fills.py nazwa.svg` grupuje ścieżki po kolorze z indeksami i bboxem. Z tego wybierasz kształty na hotspoty: `idx=(…)`, `fill='rgb(…'`, `stroke='rgb(…'`.
5. **Specyfikacja węzła** w `specs.py`: vb (z marginesami na podpisy), round, hotspoty (cel, typ, nazwa, kształty, kotwica `a`, podpis `lbl`).
6. **Budowa:**
   - `prep_servier.build(spec)` zwraca SVG wg kontraktu;
   - `vis.py nazwa` daje podgląd z każdym hotspotem w innym kolorze;
   - **obejrzyj podgląd** i sprawdź, czy kolor pokrywa dokładnie właściwą tkankę.
7. **Dane:** `build_data.py` (cele z atlasu + listy tkanek), potem `build_studio2.py` (strona) w nowej wersji z drzewem.

Liczba w `fills.py` to kolejność `<path>` w pliku z extract.py, liczona od 0 i łącznie ze ścieżką w clipPath. Indeksy liczysz zawsze na pliku przed `build`.

---

## 5. Kontrola jakości (przed pokazaniem Miłoszowi)

Automatycznie w Studio (wszystko musi być „OK”):
1. Warstwy base / hotspots / labels / pins.
2. Zero literałów koloru poza `#base`.
3. Atrybucja CC BY widoczna przy każdym węźle Servier.
4. Każdy `data-cel` istnieje w atlasie i ma ≥1 lek. Tkanka ma listę ≥1. Duplikaty leków są oznaczone.
5. Brak nachodzących napisów (getBBox, tolerancja 1 px).
6. **NOWE, obowiązkowe:** kotwica `circle.anc` leży wewnątrz kształtu swojego hotspotu. Sprawdzenie: `SVGGeometryElement.isPointInFill` dla `ov-f`, `isPointInStroke` dla `ov-s`, z przeliczeniem przez `getCTM()`. Ten test złapałby oba błędy zęba.
7. **NOWE:** każdy hotspot z `data-otworz` wskazuje istniejący węzeł. Każdy węzeł poza L1 ma rodzica.
8. **NOWE, pokrycie atlasu (zakładka „całe drzewo”):**
   - % celów z atlasu przypiętych do ≥1 hotspotu;
   - % leków B osiągalnych z mapy;
   - lista celów B bez miejsca.
   - Cel końcowy: ≥85% leków B.
9. Podgląd: motyw jasny / ziemny / ciemny, szerokość telefonu 380 px (bez poziomego przewijania strony).

Ręcznie:
- Podgląd `vis.py` każdego nowego SVG oglądasz sam przed publikacją.
- **Recenzja merytoryczna przez świeżego agenta**, który nie widział produkcji. Dostaje SVG wyrenderowane do PNG oraz listę „hotspot → tkanka → cele → leki”. Sprawdza:
  - czy wskazany kształt to naprawdę ta struktura;
  - czy cele są tam zlokalizowane;
  - czy podpis jest poprawny anatomicznie.
- Każda uwaga trafia do raportu partii.

---

## 6. Lekcje z pilota (błędy, których nie powtarzamy)

- **Ząb, „zębina”:** kotwica (438,262) wylądowała na granicy miazgi i nerwu, a podpis „tetracykliny” wskazywał na nerw. Hotspot zębiny zawierał też ścieżkę idx 8 (różowa warstwa przy miazdze). Do weryfikacji, czy to zębina, czy warstwa okołomiazgowa.
- **Ząb, „śluzówka i ślina”:** na rysunku zęba nie ma błony śluzowej ani ślinianek. Hotspot to było błękitne tło nad koroną, a kotwica wisiała w powietrzu. **Rozwiązanie:**
  - suchość i kandydoza idą do osobnego węzła L2 **jama ustna** (Digestive slajd 7) z dzieckiem **ślinianki** (slajd 10);
  - ząb zostaje L3 pod jamą ustną i ma tylko tkanki zęba: szkliwo, zębina, miazga i nerw, przyzębie (dziąsło), kość wyrostka, naczynia.
- **Ogólna zasada:** hotspot = rzeczywista struktura narysowana na ilustracji. Jeśli struktury nie ma na rysunku, nie wymyślamy obszaru, tylko szukamy innej ilustracji albo robimy osobny węzeł.
- **Nefron Servier (Urinary slajd 9)** jest płaski i prosty. Przejrzyj Urinary 4–8, czy jest ładniejsza wersja. Komórki kanalików (ENaC/MR/V₂, NKCC2, NCC) mogą być osobnymi L3.
- Listy tkanek z wyszukiwania słów w polu `stomatologia` atlasu są szerokie (śluzówka: 94 leki). Każda lista tkanki przechodzi recenzję merytoryczną i ręczne cięcie.
- Synapsa adrenergiczna jest rysowana własnym generatorem. Na tle Servier wygląda prościej. Docelowo przebuduj ją na bazie Neural-cells (slajdy 13–18), a własne elementy (VMAT2, NET, COMT) dorysuj w stylu Servier.

---

## 7. Lista ilustracji (plan, ok. 45)

Źródła z przeglądu w pilocie są oznaczone ✓. Reszta: znaleźć po arkuszach miniatur (sekcja 4.1). Nazwy zestawów to pliki `SMART-<nazwa>.pptx`. Dobór narządów wynika z pola `lokalizacja` celów w atlasie. Na starcie policz, które narządy pokrywają najwięcej leków B, i ustal kolejność według tego.

### L1 (1)
- **cialo**: sylwetka z narządami.
  - Szukaj w People, Anatomy i Bones (slajdy 3–6 to szkielet).
  - Jeśli nie ma gotowej sylwetki z narządami, złóż ją sam: sylwetka z People plus narządy z ich zestawów (serce, płuca, wątroba, żołądek, nerki, jelito, mózg), przeskalowane i ułożone anatomicznie.
  - Hotspoty: mózg, oko, jama ustna, tarczyca, płuca, serce, naczynia, wątroba, żołądek, trzustka, nerki, nadnercza, jelito, pęcherz, macica/układ rozrodczy, kość, skóra, krew/szpik, mięśnie szkieletowe, układ odpornościowy, drobnoustroje (osobny przycisk „patogeny”, nie część ciała).

### L2 narządy (ok. 18)
- **serce**: układ przewodzący, ✓ Heart-physiology slajd 7 (zrobione)
- **naczynia**: ściana tętnicy (śródbłonek, mięśniówka gładka); szukaj w Cardiovascular / Heart / Blood vessels
- **pluca**: oskrzela, pęcherzyki; zestaw Respiratory
- **mozg**: przekrój (jądra podstawy, wzgórze, podwzgórze, pień), ✓ Nervous-system slajdy 18–19
- **oko**: ciało rzęskowe, kąt przesączania (jaskra: CA, α, β, prostaglandyny, M₃)
- **jama-ustna**: ✓ Digestive slajd 7 (dzieci: ząb, ślinianki)
- **zoladek**: ściana, ✓ Digestive slajd 15
- **watroba**: zrazik, ✓ Digestive slajd 18
- **trzustka**: wyspa, ✓ Digestive slajd 21
- **jelito**: ściana jelita i kosmki; Digestive
- **nerka**: ✓ Urinary slajdy 4–6 (dziecko: nefron)
- **nefron**: ✓ Urinary slajd 9 (zrobione, do ewentualnej podmiany)
- **pecherz**: Urinary
- **nadnercza**: ✓ Endocrinology slajd 6; **tarczyca**, **przysadka**: Endocrinology
- **kosc**: przebudowa kości (osteoklast, osteoblast); Bones
- **krew**: elementy morfotyczne, ✓ Blood-immunology slajd 12 (płytki)
- **miesien-szkieletowy**: z dzieckiem złącze nerwowo-mięśniowe
- **uklad-rozrodczy / macica**: oksytocyna, prostaglandyny, tokolityki

### L3 komórki i synapsy (ok. 25)
- synapsa adrenergiczna (✓ własna; przebudowa na Servier), synapsa cholinergiczna (✓ Neural-cells 13–18), złącze nerwowo-mięśniowe (✓ Neural-cells 19–20), synapsy dopaminergiczna, serotoninergiczna i GABA-ergiczna (Neural-cells)
- **ząb** (pod jamą ustną; przerobiony wg sekcji 6), ✓ Digestive slajd 12
- ślinianki (✓ Digestive 10), kardiomiocyt (kanały Na⁺, Ca²⁺ L, K⁺, Na⁺/K⁺-ATPaza), komórka węzła SA (HCN)
- mięsień gładki naczynia i śródbłonek (NO → cGMP, Ca²⁺ L, α₁, K-ATP)
- mięśniówka oskrzeli (β₂, M₃, CysLT₁)
- komórka okładzinowa (pompa protonowa, H₂, M₃, CCK₂)
- komórka β wyspy (K-ATP, GLP-1R, SGLT2 to nerka)
- hepatocyt (HMG-CoA, CYP)
- komórki kanalików: proksymalnego (CA, SGLT2, URAT1), pętli (NKCC2), dystalnego (NCC), zbiorczego (ENaC, MR, V₂)
- płytka krwi (COX-1, P2Y₁₂, GP IIb/IIIa, PAR-1), kaskada krzepnięcia (własny schemat, czynniki Xa i IIa)
- osteoklast (bisfosfoniany, RANKL)
- limfocyt T (kalcyneuryna, mTOR, IL-2)
- komórka nowotworowa i cykl komórkowy
- komórka bakteryjna (ściana, rybosom 30S/50S, gyraza, synteza folianów), wirus HIV (cykl), wirus grypy, grzyb (ergosterol)
- Ikony receptorów i kanałów: ✓ zestaw Receptors-channels jako biblioteka elementów do L3.

---

## 8. Kolejność pracy (partie)

1. **Partia 0 (pokaż Miłoszowi przed resztą):**
   - L1 sylwetka;
   - silnik drzewa (mapa.json, nawigacja, okruszki, tryb leku);
   - wpięte istniejące węzły: serce, nerka→nefron, jama ustna→ząb (przerobiony), naczynia→synapsa adrenergiczna.
   - Publikacja jako **nowy** artifact „Mapa ciała”; pilot Studio zostaje.
2. **Partie 1–N:** po ok. 6 ilustracji, kolejność według pokrycia leków B. Każda partia:
   - Studio czyste (sekcja 5);
   - recenzja świeżego agenta;
   - aktualizacja artifactu tym samym plikiem;
   - zapis na komputer i do projektu;
   - krótki raport `claude/mapa/RAPORT-PARTIA-<n>.md` (co doszło, pokrycie %, uwagi recenzji).
3. Strona może przekroczyć 16 MB albo zrobić się ciężka. Wtedy SVG idą jako osobne pliki artifactu (parametr `files`) i ładują się leniwie przez `fetch('svg/x.svg')`.

---

## 9. Wyjście dla aplikacji (Cursor)

Na koniec dopisz **aneks** do `claude/PROMPTY-CURSOR-FARMA-KAFEL.md` (sekcja mapa i atlas). Bez przepisywania całego pliku: przeczytaj, dopisz i zapisz całość. Aneks zawiera:
- format `mapa.json` i katalog `svg/`, gdzie pliki trafiają do bucketu Supabase Storage;
- komponent `<BodyMap>`: ładowanie węzła, animacja zoomu, okruszki, tryby, stany pustych węzłów;
- wymóg wyświetlenia atrybucji CC BY przy każdej ilustracji Servier;
- że Studio (recenzja i pinezki) w aplikacji zapisuje do wspólnej tabeli z autorem i datą, nie do localStorage;
- testy akceptacyjne: kotwica w kształcie, zoom na telefonie, klawiatura (Tab / Enter), motyw ziemny.

---

## 10. Do przekazania przy okazji (błędy atlasu)

- Brak celu `hydroksylaza-tyrozyny` (metyrozyna) w atlasie v3. Hotspot jest na synapsie.
- Podwójny wpis amfetaminy przy `net` (dwa wiersze `cele` z tym samym celem).

Popraw w danych atlasu, jeśli ten czat ma atlas u siebie. Jeśli nie, wypisz w raporcie partii.

---

## 11. Twarde zasady (od Miłosza)

- Żadnych nazwisk wykładowców. Pytania częste oznaczamy [B].
- Nazwy leków w formie z podręcznika. Literówki podręcznika poprawiamy.
- **Każdy wynik od razu zapisujesz na komputer** (folder `Claude outputs/mapa/`) i do projektu. Nic nie może żyć tylko w kontenerze, bo reset kontenera już raz zabrał całą noc pracy.
- Oszczędność tokenów: ciężkie, równoległe rzeczy (recenzje, przeglądy zestawów) daj agentom. Nie wklejaj do rozmowy dużych SVG ani długich wyników.
- Licencja: Servier Medical Art, CC BY 4.0. Atrybucja i informacja o zmianach przy każdej ilustracji.
- Styl rozmowy z Miłoszem: na luzie, konkretnie, wyliczenia punktami.
