# kit_v2 — generator prezentacji wykładów (PPTX)

Kontrakt treści: `SCHEMA.md` (typy, pola). Szata i zasady dydaktyczne: `INSTRUKCJA.md` §6–§10, §17. Wygląd wzorcowy: `ref/mockup_gen.py` (siatka 1280×720, ×1,5 = siatka buildera 1920×1080).

## Użycie

Z katalogu wykładu (tam leżą `deck.json`, `part*.mjs`, `assets/`):

```
node /home/claude/kit_v2/build.mjs --part partAB.mjs     # sama część → out/partAB.pptx (+ .warn.txt, .stats.txt)
node /home/claude/kit_v2/build.mjs --deck                # cały wykład → out/<deck.file>.pptx
bash /home/claude/kit_v2/render.sh out/partAB.pptx       # → render/partAB.pdf, render/partAB/s-NN.png, sheet-N.jpg (4 × 3)
KIT_DEBUG=1 node …/build.mjs --deck                      # pełny stos błędu, gdy slajd zgłasza „błąd rysowania”
```

Po buildzie na stdout i w plikach:
- `out/<nazwa>.warn.txt` — `WARN slajd N (typ): …` (wykład oddajemy z zerem WARN) i `INFO` (znaki spoza kroju),
- `out/<nazwa>.stats.txt` — raport różnorodności: liczba slajdów treści, licznik typów, najdłuższa seria tego samego typu, odsetek `punkty`, odsetek slajdów z obrazem albo schematem, liczba złotych kropek.

Render (LibreOffice) idzie pod blokadą `/tmp/render.lock`; kilka renderów naraz czeka w kolejce. Kontrola po buildzie: `unzip -p plik.pptx | grep -a -c -i zenit` = 0, `pdffonts render/plik.pdf` = Hanken Grotesk (+ Liberation Sans tylko przy znakach spoza kroju, zob. INFO).

## Typy slajdów (po 1 linijce)

| Typ | Co rysuje |
|---|---|
| `punkty` | lista 3–6 punktów w białej karcie z liniami między punktami |
| `punktyKarta` | lista po lewej + ciemna karta po prawej (wyjątki, przeciwwskazania) |
| `definicja` | zdanie definicji w polu szron + 2–4 karty składowych (4 składowe: rząd albo siatka 2 × 2) |
| `kolumny2` / `kolumny3` | 2 albo 3 karty z nagłówkiem i listą; `dark:true` = karta ciemna |
| `kafle` | 4–8 kafli nagłówek + opis w 1–2 rzędach |
| `liczby` | 3–4 duże liczby z jednostką i opisem |
| `tabela` | tabela do 7 wierszy i 5 kolumn; `hl` wyróżnia wiersz, `dots` dokłada kropkę |
| `macierz` | siatka komórek w odcieniach zieleni (`lvl` 0–4) z osiami |
| `kryteria` | lista kryteriów → reguła („co najmniej 2 z 4”) → karta wniosku (`resultLabel`, domyślnie „Rozpoznanie”) |
| `podsumowanie` | 4–6 pełnych zdań na ciemnej karcie |
| `rycina` | obraz po lewej albo prawej + lista 3–5 punktów |
| `rycinaSzeroka` | obraz na całą szerokość + jedno zdanie pod spodem |
| `ryciny2` | dwa obrazy obok siebie (porównanie), wspólna wysokość, szerokość z proporcji; nagłówek i opis każdego |
| `atlas` | 4–6 obrazów z podpisami; 1–3 rzędy dobrane na największą powierzchnię obrazów |
| `rycinaOznaczenia` | obraz z numerowanymi znacznikami + legenda |
| `rtg` | zdjęcie na ciemnej karcie + 2–4 opisy „co widać / gdzie / co znaczy” |
| `lancuch` | 3–8 węzłów połączonych strzałkami (2 rzędy od 5 węzłów), hamowanie, strefy |
| `algorytm` | drzewo decyzji do 3 poziomów i 6 liści (małe: z góry na dół, duże: z lewej do prawej) |
| `osCzasu` | 3–7 punktów na osi czasu, karty nad i pod osią |
| `kroki` | 3–6 numerowanych kroków ze strzałkami, opcjonalnie z obrazem |
| `skala` | 3–6 poziomów rosnącego natężenia (słupki zieleni) + opisy |
| `przekroj` | 3–6 warstw (pas zieleni) z opisami, opcjonalnie obraz obok |
| `cykl` | 3–6 węzłów na okręgu z opisami po bokach |
| `schemat` | dowolny graf na siatce 12 × 6 (węzły, krawędzie, strefy, legenda) |
| `przypadek` | zdjęcie + karta faktów (pigułka „Przypadek kliniczny”) |
| `omowienie` | rozpoznanie + przesłanki / różnicowanie / postępowanie (3 kolumny albo układ 2 × 2) |
| `roznicowanie` | tabela z ciemnym nagłówkiem i wierszem rozstrzygającym (`keyRow`) |
| `kartaLeku` | ciemny pas z nazwą + pola etykieta/treść |

## Praktyczne limity znaków

Liczby na siatce 1920 px, krój Hanken Grotesk, z zapasem na łamanie (−6%). „Zn./w.” = znaki w wierszu (ze spacjami).

| Miejsce | Pismo | Zn./w. | Praktyczny limit |
|---|---|---|---|
| tytuł slajdu | 36 pt | ~46 | 2 wiersze, do ~80 znaków |
| punkt w `punkty` / `podsumowanie` | 20–24 pt | 65–78 | punkt do 2 wierszy ≈ 120–150 znaków; 6 punktów × 1 wiersz albo 4 × 2 |
| punkt w `punktyKarta` (lewa część) | 20 pt | ~46 | do ~90 znaków; w karcie ~25 zn./w. |
| punkt w `rycina` (karta obok obrazu 3:2) | 20 pt | ~27 | do ~80 znaków (3 wiersze) |
| `kolumny2` / `kolumny3`: punkt | 20 pt | ~35 / ~21 | ~70 / ~45 znaków |
| `kafle` (4 w rzędzie): opis | 18 pt | ~18 | ~60 znaków; nagłówek do ~25 |
| `definicja`: zdanie | 26–32 pt | ~50–60 | jedno zdanie do ~150 znaków; składowa (4 w rzędzie) do ~60 znaków |
| `liczby`: opis | 18–20 pt | ~15 | ~60 znaków; `n` do 7 znaków |
| `omowienie`: rozpoznanie | 22–28 pt | ~75 | do ~120 znaków (2 wiersze) |
| `omowienie`: punkt kolumny | 18–20 pt | ~23 | ~50 znaków; razem ok. 9–10 punktów na slajd |
| `kartaLeku`: pole | 18–20 pt | ~70 | do ~130 znaków; 5 pól (6 wchodzi tylko przy krótkich polach) |
| `tabela`: komórka (4 kol. po 25%) | 16–18 pt | ~23 | ~45 znaków (2 wiersze); 3 kolumny: ~31 zn./w. |
| węzeł `lancuch` (4 w rzędzie) | 16–22 pt | ~16 | 2–5 słów, do ~35 znaków |
| etykieta strefy `lancuch` | 16 pt (do 14) | — | 1 wiersz w szerokości strefy: 1 węzeł ≈ 18 znaków, 2 węzły ≈ 40 |
| reguła `kryteria` | 18 pt | ~16 | do 2 wierszy, np. „wszystkie”, „co najmniej 2 z 4”, „każdy, bez wyjątku” |
| podpis obrazu `atlas` | 16–20 pt | — | do 2 wierszy w szerokości obrazu (krótszy podpis = większe obrazy) |
| pole `macierz` | 16–20 pt | — | wiersze rosną według treści; 5 wierszy × 3 kolumny ≈ 2–3 wiersze tekstu w polu |
| nagłówek wiersza `macierz` | 16–20 pt | — | do 2 wierszy; jedno słowo ≤ ~15 znaków |
| węzeł `schemat` 3 × 1 kratki | 16–20 pt | ~19 | ~35 znaków; 2 kratki szerokości: ~13 zn./w., do ~25 |
| węzeł/liść `algorytm` | 16–20 pt | ~18 | pytanie do ~40, liść do ~45 znaków; etykieta gałęzi ≤ 7 znaków |
| etykieta krawędzi `schemat` | 16 pt | — | 1–2 słowa (nie łamie się) |
| hamowanie (`inhib.t`) | 16–18 pt | — | 1 wiersz, do ~20 znaków |
| podpis źródła (`caption`) | 12–13 pt | — | do 2 wierszy w szerokości ryciny |
| hasło planu (`plan[]`) | 18–20 pt | ~45 | 2–3 hasła po ~35 znaków |

## Obrazy: zalecane proporcje

- `rycina`, `rycinaOznaczenia`: 4:3 albo 3:2 (obraz zajmuje do 60 / 62% szerokości); obraz pionowy ma pełną wysokość pola, a karta obok jest szersza; kolumna obrazu poszerza się (do 34% pola) dla podpisu źródła tylko wtedy, gdy podpis traci przez to wiersz. Kadry < 15% szerokości dają WARN.
- `rycinaSzeroka`: 16:9 do 2:1 (panorama); węższe niż połowa pola → WARN, użyj `rycina`.
- `ryciny2`: dowolne proporcje — szerokość dzielona według proporcji, obie ryciny tej samej wysokości (pionowa obok poziomej nie maleje); kolumna co najmniej 30% pola na nagłówek i opis. Długi opis (3 wiersze) zabiera wysokość obu rycinom.
- `atlas`: dowolne, najlepiej podobne proporcje. Układ (np. 4 × 1, 2 + 2, 3 + 3, 3 + 2, 2 + 2 + 2) wybierany na największą łączną powierzchnię obrazów; w rzędzie wspólna wysokość, szerokość z proporcji. Podpis dwuwierszowy zabiera rzędowi jeden wiersz.
- `rtg`: 4:3 (zdjęcie zębowe) albo 2:1 (pantomogram).
- `przypadek`: 4:3 / 3:2. `kroki` z obrazem: 4:3.
- Rozdzielczość: min. 150 px na cal wyświetlanej szerokości (rycina na pół slajdu ≈ 1000 px szerokości), inaczej WARN. `atlas`, `ryciny2`, `rycina`, `rycinaOznaczenia` i `przypadek` same nie powiększają obrazu ponad ten próg (mały plik = mniejsza rycina zamiast WARN).

## Znane ograniczenia

- Pismo dobierane jest tylko w dół do minimum (treść 18 pt, komórki i węzły 16 pt); poniżej — WARN i tekst może wyjść poza kartę. WARN trzeba usunąć skróceniem albo podziałem slajdu.
- Etykieta strefy `lancuch` jest zawsze w jednym wierszu w pasie nad węzłami strefy; dłuższa niż strefa maleje do 14 pt i daje WARN, tak samo gdy nie da się jej postawić obok strzałki wchodzącej z rzędu wyżej.
- Adresy URL w bibliografii i treści łamią się po „/”, „-”, „_”, „.” (jawny podział wiersza; treść bez zmian).
- Plan wykładu (do 4 bloków) w kaflach: tytuł 24–18 pt (przy 18 pt do 4 wierszy), hasła 20–16 pt; gdy kafle się nie mieszczą — wiersze (hasła do 16 pt).
- Węzeł `schemat` rośnie automatycznie tylko w pionie (i może odsunąć jednego sąsiada); szerokości nie zmienia. Etykieta strefy trafia w wolny róg strefy; gdy wszystkie zasłaniają węzły — WARN.
- Trasy krawędzi `schemat` są ortogonalne bez omijania przeszkód; krawędź przez węzeł daje WARN — wtedy `fromSide`/`toSide` albo inny układ.
- Łącznik po krótkim przedrostku („A-delta”) nie jest łamany, ale dłuższe złożenia („endodontyczno-periodontalne”) mogą się łamać po łączniku.
- Znaki spoza Hanken Grotesk (α β ₂ ⅓ ⟂, U+2011) dają INFO; builder wydziela je w osobne przebiegi z krojem `Arial` (Windows, macOS; LibreOffice na Linuksie podstawia metrycznie zgodny Liberation Sans). Znaki, których nie ma i w Arialu (np. ⟂), program uzupełnia z kroju systemowego. Dlatego `pdffonts` pokazuje obok Hanken Grotesk także Liberation Sans, gdy w treści są takie znaki.
- Render LibreOffice może minimalnie różnić się od PowerPointa (różnica metryk < 1%); układ liczony jest z zapasem.
- Raport różnorodności liczy złote kropki narysowane na slajdach treści (także w legendach typów), nie pola `dot` w źródle.
