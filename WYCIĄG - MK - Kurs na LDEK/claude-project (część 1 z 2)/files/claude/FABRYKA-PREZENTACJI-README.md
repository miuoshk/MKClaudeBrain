# Fabryka prezentacji — stan na 2026-08-22

Drugi filar kursu obok fabryki pytań: silnik, który z rozdziału w TXT robi deck do PPTX i HTML
**plus komplet dokumentów produkcyjnych do skompletowania rycin**.
Pierwszy zrealizowany rozdział: **ortodoncja, rozdz. 7 „Aparaty profilaktyczne i lecznicze”**
(219 KB źródła → 96 slajdów, 20 własnych schematów SVG, 34 briefy fotograficzne).

## Pliki dostarczone Miłoszowi

- `Aparaty-ortodontyczne-rozdzial-7.pptx` — 96 slajdów, 16:9, edytowalne
- `Aparaty-ortodontyczne-rozdzial-7.html` — samodzielny deck (inline SVG, offline)
- `Aparaty-ortodontyczne-rozdzial-7.pdf` — do rozesłania kursantom
- `Lista-rycin.pdf` — 20 stron A4: specyfikacja każdej z 34 rycin + indeks do odhaczania
- `Lista-rycin-tracker.xlsx` — arkusz postępu (3 zakładki: Lista rycin / Brief / Instrukcja)
- `Fabryka-prezentacji-toolkit.zip` — cały silnik

## Architektura

```
rozdział .txt
   → src/storyboard.py      TREŚĆ: lista slajdów, każdy = typ layoutu + zawartość
   → storyboard.json
   → src/render_pptx.py     .pptx (python-pptx, 18 archetypów)
   → src/render_html.py     .html (własny silnik deckowy, ~500 linii CSS+JS)

src/shotlist.py             JEDNO ŹRÓDŁO PRAWDY o rycinach (34 briefy)
   → placeholdery w PPTX i HTML (layouty photo / photostrip)
   → src/render_shotlist.py → Lista-rycin.html → PDF (druk z Chromium, A4)
   → src/make_tracker.py    → Lista-rycin-tracker.xlsx (openpyxl + recalc)

src/svgkit.py               wspólny język wizualny schematów
src/diagrams_a.py / _b.py   20 schematów SVG
```

Dopisanie ryciny w `shotlist.py` i wpięcie jej przez `shots("R-xx")` w storyboardzie
automatycznie aktualizuje cztery rzeczy naraz: placeholder w PPTX, placeholder w HTML,
kartę w Liście rycin i wiersz w trackerze.

## 18 archetypów layoutu

`cover · chapter · figure · photo · photostrip · trap · table · compare · flow · quiz ·
answer · bignumber · list · mnemonic · definition · split · takehome`

Zasada: **typ treści → typ layoutu**. Różnorodność kontrolowana, nie losowa.

## System rycin — sześć typów źródła

| kind | etykieta na slajdzie | ryzyko prawne |
|---|---|---|
| MODEL | MODEL GIPSOWY | zero RODO, zero licencji (4 ryciny) |
| APARAT | APARAT NA STOLE | zero RODO (7 rycin) |
| KLINIKA | WŁASNY PRZYPADEK | pisemna zgoda + kadr bez cech identyfikujących (18 rycin) |
| RTG | WŁASNE RTG | anonimizacja: metadane DICOM **oraz** nadruk w rogu obrazu (2 ryciny) |
| STOCK | KATALOG PRODUCENTA | pisemna zgoda producenta na materiały szkoleniowe (3 ryciny) |
| CC | ŹRÓDŁO OTWARTE | licencja per plik + atrybucja |

**Zakazane na kursie KOMERCYJNYM:** skany podręczników · Radiopaedia (CC BY-NC-SA — człon NC) ·
obrazy medyczne generowane przez AI (halucynują anatomię).

**Trik, który zdejmuje połowę problemów:** fantom. Headgear, maska Delaire'a, proca bródkowa,
separacja, pobieranie zgryzu konstrukcyjnego — wszystko sfotografujesz bez pacjenta i bez zgód.

## System wizualny

- Cambria (nagłówki) + Calibri (tekst); w Linuksie Caladea/Carlito — podgląd PDF z LibreOffice jest wierny.
- ink `#0F1B2D` · paper `#FAF8F4` · surface `#ECE6DC` + akcenty teal / orange / violet / gold / red / green.
- `FS` w `svgkit.py` (1.18) skaluje globalnie pismo w schematach — pokrętło czytelności na rzutniku.
  `txt()` ma autodopasowanie do prawej krawędzi płótna.

## Weryfikacja

Osobny agent porównał ~250 danych z tekstem źródłowym; znalazł 1 twardy błąd + 3 nieścisłości,
wszystkie naprawione. **Ten krok jest obowiązkowy przy każdym kolejnym rozdziale.**

## Do zrobienia przy następnym rozdziale

1. Zapytać o zakres i docelową liczbę slajdów.
2. Przeczytać całe źródło przed pisaniem storyboardu.
3. Schematy dopisywać w `diagrams_b.py`, ryciny w `shotlist.py` — nie zaczynać od zera.
4. Zawsze audyt faktograficzny subagentem na końcu.
5. Zapytać Miłosza, czy jakieś ryciny z rozdziału 7 już skompletował — jeśli tak, część
   (fantom, modele, aparaty) będzie się dała użyć ponownie.
