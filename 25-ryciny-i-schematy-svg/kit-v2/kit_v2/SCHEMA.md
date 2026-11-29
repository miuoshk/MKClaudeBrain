# kit_v2 — kontrakt treści (SCHEMA)

Ten plik jest kontraktem między builderem a autorami treści. Nazw typów i pól nie zmieniamy. Builder może dopisać pola opcjonalne w sekcji „Dodatki buildera” na końcu.

## 1. Pliki jednego wykładu

```
<wyklad>/
  deck.json            metadane wykładu (pisze koordynator)
  partAB.mjs           bloki A i B (pisze agent treści)
  partCD.mjs           bloki C i D (pisze agent treści)
  assets/              ryciny i zdjęcia (JPG/PNG), nazwy bez spacji
  wycinka_AB.md, wycinka_CD.md
  out/, render/
```

Polecenia (z katalogu wykładu):

```
node /home/claude/kit_v2/build.mjs --part partAB.mjs          # sama część, do kontroli → out/partAB.pptx
node /home/claude/kit_v2/build.mjs --deck                     # cały wykład z deck.json + wszystkich part*.mjs → out/<file>.pptx
bash /home/claude/kit_v2/render.sh out/partAB.pptx            # → render/partAB.pdf, render/partAB/s-NN.png, render/partAB/sheet-N.jpg
```

Build wypisuje ostrzeżenia `WARN slajd N (typ): …` (tekst się nie mieści, brak pliku, za mała rycina, za dużo punktów). Wykład oddajemy z zerem ostrzeżeń.

## 2. deck.json

```json
{
  "subject": "Endodoncja",
  "file": "Endodoncja 1 – A. …, B. …, C. …, D. …",
  "scope": ["punkt okładki 1", "punkt 2", "punkt 3", "punkt 4"],
  "coverArt": "stoma-trzonowiec",
  "plant": "gozdzikowiec",
  "closing": "Jedno zdanie-wniosek całego wykładu.",
  "brand": true
}
```

`coverArt` i `plant` to nazwy z `kit_v2/art/` (`<id>-krem25.png` na okładkę, `<id>-zielen.png` na przekładki i zakończenie). `brand:false` = format B (bez łuku i napisu „Kurs na LDEK”).

## 3. partXY.mjs

```js
export const abbr = [                     // skróty użyte w tej części → slajd „Skróty i oznaczenia”
  ['WL', 'długość robocza', 'working length'],
];
export const biblio = {                   // scalane w slajdy bibliografii
  bazowy:  ['Arabska-Przedpełska B., Pawlicka H. (red.), Współczesna endodoncja w praktyce, Bestom 2011, rozdz. 1–2'],
  uzup:    ['…'],
  wytyczne:['ESE … 2023, https://… (dostęp 13.11.2026)'],
  ryciny:  ['Wikimedia Commons: File:… , autor, licencja, https://…'],
};
export const blocks = [
  { k: 'A', title: 'Morfologia i funkcja endodontium', lead: 'Jedno zdanie o zakresie bloku.',
    plan: ['hasło 1', 'hasło 2', 'hasło 3'],          // 2–3 hasła na slajd „Plan wykładu”
    slides: [ /* slajdy treści bloku; ostatni to type:'podsumowanie' */ ] },
  { k: 'B', … },
];
```

Okładkę, „Skróty i oznaczenia”, „Plan wykładu”, przekładki bloków, zakończenie i bibliografię dokłada builder. Autor części ich nie pisze.

## 4. Pola wspólne każdego slajdu

| Pole | Typ | Opis |
|---|---|---|
| `type` | string | jeden z typów z §5 |
| `title` | string | tytuł, najwyżej 2 wiersze (ok. 70 znaków) |
| `note` | string | notatka prelegenta; akapity oddzielone `\n\n`; etykiety „Ciekawostka:”, „Pytanie do sali:”, „Aktualizacja:” na początku akapitu |
| `ref` | string | źródło: strony, numery rycin, URL z datą; builder dopisuje do notatki jako akapit „Źródło: …” |
| `pill` | string | opcjonalnie: `'Aktualizacja'`, `'Rozszerzenie'`, `'Przypadek kliniczny'` |
| `annex` | bool | slajd aneksu (etykieta sekcji „Aneks”, trafia po zakończeniu) |

Etykietę sekcji (nazwa bloku) i stopkę ustawia builder.

**Punkt listy** (`bullets`, `items`, `points`): string albo obiekt `{ t: 'tekst', dot: true, sub: ['podpunkt', …] }`. `dot:true` = złota kropka. W tekście wolno `**pogrubienie**`; innego formatowania nie ma.

**Obraz** (`img`): nazwa pliku z `assets/`. `caption` = podpis źródła pod ryciną (12–14 pt), np. `Arabska-Przedpełska, Pawlicka (red.), 2011, ryc. 6.12`.

## 5. Typy slajdów

### Tekst i liczby

| `type` | Pola |
|---|---|
| `punkty` | `bullets[3–6]` |
| `punktyKarta` | `bullets[3–5]`, `card: { h, items[2–5] }` (ciemna karta po prawej: wyjątki, przeciwwskazania, uwaga) |
| `definicja` | `def` (jedno zdanie), `parts: [{ h, t }]` (2–4 składowe) |
| `kolumny2` | `left: { h, items[], dark? }`, `right: { h, items[], dark? }` |
| `kolumny3` | `cols: [{ h, items[] }]` × 3 |
| `kafle` | `tiles: [{ h, t, dot? }]` (4–8) |
| `liczby` | `nums: [{ n, u, t, dot? }]` (3–4; `n` liczba jako tekst, `u` jednostka, `t` opis) |
| `tabela` | `head[]`, `colW[]` (suma 1.0), `rows[][]` (do 7 wierszy, do 5 kolumn), `dots: [nrWiersza]`, `hl: [nrWiersza]` |
| `macierz` | `colsH[]`, `rowsH[]`, `cells[][]` z `{ t, lvl }` (`lvl` 0–4 = natężenie zieleni), `axisX`, `axisY` |
| `kryteria` | `rule` (np. `'wszystkie'`, `'co najmniej 2 z 4'`), `items: [{ t, dot? }]`, `result` (co z tego wynika) |
| `podsumowanie` | `points[4–6]` (pełne zdania; punkty z kropką na górze) |

### Obraz

| `type` | Pola |
|---|---|
| `rycina` | `img`, `caption`, `side: 'left'｜'right'`, `bullets[3–5]` |
| `rycinaSzeroka` | `img`, `caption`, `lead` (jedno zdanie pod obrazem, opcjonalnie) |
| `ryciny2` | `imgs: [{ img, h, t?, caption }]` × 2 |
| `atlas` | `imgs: [{ img, t }]` (4–6), `caption` (wspólne źródło) |
| `rycinaOznaczenia` | `img`, `caption`, `marks: [{ x, y, n }]` (x, y w ułamku szerokości i wysokości obrazu, n numer), `legend: ['nazwa 1', 'nazwa 2', …]` |
| `rtg` | `img`, `caption`, `findings: [{ h, t }]` (2–4: co widać, gdzie, co to znaczy) |

### Schemat

Rodzaje węzłów (`kind`): `'stan'` (białe pole: struktura, stan wyjściowy), `'proces'` (szron), `'skutek'` (ciepłe pole: skutek, objaw), `'lek'` (pigułka: lek, czynnik szkodliwy, interwencja), `'postepowanie'` (ciemne pole: decyzja kliniczna).

| `type` | Pola |
|---|---|
| `lancuch` | `nodes: [{ t, kind, dot? }]` (3–8, kolejno połączone strzałkami; builder łamie na 2 rzędy), `inhib: [{ t, at }]` (pigułka hamująca przejście do węzła o indeksie `at`), `zones: [{ label, from, to }]` (strefa obejmująca węzły od–do), `lead?` |
| `algorytm` | `root`: węzeł `{ q: 'pytanie', opts: [{ l: 'etykieta gałęzi', next: węzeł }] }` albo liść `{ a: 'postępowanie', dot? }`; głębokość do 3, do 6 liści |
| `osCzasu` | `points: [{ when, h, t, dot? }]` (3–7) |
| `kroki` | `steps: [{ h, t, img? }]` (3–6), `caption` (opcjonalnie: podpis źródła rycin w krokach, na dole slajdu) |
| `skala` | `levels: [{ h, t, dot? }]` (3–6, natężenie rośnie w prawo), `axis?` (podpis osi) |
| `przekroj` | `layers: [{ h, t, dot? }]` (3–6 warstw od zewnątrz do wewnątrz albo od góry do dołu), `img?` |
| `cykl` | `nodes: [{ h, t }]` (3–6) |
| `schemat` | dowolny graf na siatce 12 × 6: `nodes: [{ id, x, y, w, h, t, kind, dot? }]`, `edges: [{ from, to, type: '->'｜'-|'｜'--', label? }]`, `zones: [{ x, y, w, h, label }]`; legenda dokładana automatycznie |

### Klinika

| `type` | Pola |
|---|---|
| `przypadek` | `img`, `caption`, `facts: [[etykieta, tekst]]` (wiek i płeć, powód zgłoszenia, wywiad, badanie, wyniki); pigułkę „Przypadek kliniczny” dokłada builder; pytanie do sali w `note` |
| `omowienie` | `dx` (rozpoznanie), `why[]` (przesłanki), `ddx[]` (różnicowanie), `mgmt[]` (postępowanie) |
| `roznicowanie` | jak `tabela` + `keyRow` (numer wiersza z cechą rozstrzygającą) |
| `kartaLeku` | `name`, `klasa?`, `fields: [[etykieta, tekst]]` (mechanizm, wskazanie, dawka lub parametry, przeciwwskazania, działania niepożądane), `dot?` |

## 6. Limity, których pilnuje builder

- tekst 18–20 pt, komórki tabel i etykiety schematów min. 16 pt, podpis źródła 12–14 pt; builder zmniejsza pismo tylko do tych minimów, potem daje WARN,
- punkt do 2 wierszy; lista do 6 punktów,
- rycina: min. 150 px na cal wyświetlanej szerokości, inaczej WARN,
- tytuł do 2 wierszy.

## Dodatki buildera

Pola opcjonalne (stare pliki działają bez nich):

| Typ / miejsce | Pole | Opis |
|---|---|---|
| każdy slajd z obrazem (`rycina`, `rycinaSzeroka`, `rycinaOznaczenia`, `rtg`, `przypadek`) | `alt` | tekst alternatywny ryciny; domyślnie tytuł slajdu |
| `lancuch` | `lead` | jedno zdanie nad łańcuchem (do 2 wierszy) |
| `schemat` → `edges[]` | `fromSide`, `toSide` | bok węzła, z którego wychodzi / do którego wchodzi krawędź: `'l'`, `'r'`, `'t'`, `'b'`; domyślnie dobierane z położenia węzłów |
| `kryteria` | `resultLabel` | etykieta karty wyniku (wersaliki); domyślnie „Rozpoznanie” (np. „Postępowanie”, „Wniosek”) |
| `roznicowanie` | `keyNote` | podpis wiersza rozstrzygającego pod tabelą; domyślnie „cecha rozstrzygająca” |
| `tabela`, `roznicowanie` | `align` | wyrównanie kolumn poza pierwszą: `'left'` (domyślnie) albo `'center'` |

Zachowania automatyczne (nic nie trzeba ustawiać):

- `schemat`: węzeł, w którym tekst nie mieści się przy 18 pt, rośnie w pionie (może odsunąć jednego sąsiada); etykieta strefy trafia w róg strefy niezasłonięty przez węzeł,
- `lancuch`: etykieta strefy leży zawsze w jednym wierszu w pasie nad węzłami strefy (pas rezerwowany w każdym rzędzie, w którym jest strefa); gdy etykieta trafiłaby na strzałkę wchodzącą z rzędu wyżej, stoi po prawej albo strzałka wchodzi obok etykiety; długa etykieta maleje do 14 pt (WARN, gdy dłuższa niż strefa); pigułka hamowania może być szersza niż przerwa między węzłami, gdy sąsiednie przejścia nie mają hamowania,
- `kryteria`: pole reguły ma szerokość z treści reguły (np. „wszystkie”, „co najmniej 2 z 4”, „każdy, bez wyjątku”), reguła do 2 wierszy,
- `atlas`: rzędy dobierane (1–3) tak, by łączna powierzchnia obrazów była największa; w rzędzie obrazy mają wspólną wysokość, a szerokość z proporcji; podpis pod każdym obrazem do 2 wierszy,
- `ryciny2`: szerokość dzielona proporcjonalnie do proporcji obrazów (wspólna wysokość, razem pełna szerokość pola; kolumna min. 30% pola),
- `macierz`: wysokość wierszy według treści pól, kolumna nagłówków wierszy zwęża się (nagłówek do 2 wierszy), gdy to pozwala na większe pismo pól,
- obrazy nie są powiększane poniżej 150 px/cal (`atlas`, `ryciny2`, `rycina`, `rycinaOznaczenia`, `przypadek`),
- znaki spoza Hanken Grotesk (α β ₂ ⅓ …) dostają w PPTX jawny krój zastępczy Arial (LibreOffice: Liberation Sans),
- bibliografia: adresy URL łamią się po „/”, „-”, „_”, „.” (jawny podział wiersza, treść bez zmian),
- `definicja`: przy 4 składowych, które nie mieszczą się w rzędzie, układ 2 × 2,
- `omowienie`: szerokości kolumn dobierane do ilości tekstu; gdy trzy kolumny się nie mieszczą — układ 2 × 2 (rozpoznanie i przesłanki po lewej, różnicowanie i postępowanie po prawej),
- `kartaLeku`: przy wielu polach zwarty pas nazwy (klasa w tym samym wierszu) i ciaśniejsze wiersze,
- plan wykładu: hasła `plan[]` nie są łamane w środku (separator „·” nigdy na końcu wiersza),
- po buildzie `out/<nazwa>.stats.txt`: raport różnorodności (typy, serie, odsetek `punkty`, obrazy i schematy, złote kropki).

Praktyczne limity znaków dla każdego typu: `README.md`.
