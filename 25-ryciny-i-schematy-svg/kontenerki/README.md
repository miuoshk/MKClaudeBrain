# Kontenerki: polskie nazwy na rycinach z literatury

Decyzja Miłosza (03.12.2026): ryciny anatomii z polskiego Nettera zastępujemy tablicami z łacińskiego wydania (Netter F.H., *Atlas of Human Anatomy: Latin Terminology*, wyd. 7, Elsevier 2019), a łacińskie napisy przykrywamy „estetycznymi kontenerkami” z polskimi nazwami. Na rycinach Bochenka przykrywamy tylko łacinę, reszta bez zmian.

Wzorce zaakceptowane przez Miłosza: `pilot-netter-tablica59.jpg`, `pilot-bochenek-kosc-klinowa.jpg`.

## Styl (`src/kont.py`)
- Font marki: Hanken Grotesk (zmienny, `/Library/Fonts/HankenGrotesk-VariableFont_wght.ttf`), waga 500; nagłówki 650 w odwróconym kontenerku (tło `#002A27`, tekst `#F7F2E7`).
- Kontenerek: ciepła biel `#FDFBF6`, zaokrąglenie, cienka obwódka szałwii `#367368`, miękki cień, tekst `#002A27`.
- Kropka kotwicy (szałwia) dokładnie tam, gdzie dochodzi linia wskaźnikowa.
- Tryb zwarty (mniejsze odstępy) w gęstych kolumnach; mniejsze pismo i łamanie na 2 linie tylko przy kolizji.

## Netter łaciński (`src/lat_*.py`)
- Napisy w PDF to warstwa tekstu Optima 9 pt, rysunek to raster 150 dpi. `lat_extract.py` wyciąga linie + OCR (Apple Vision, `ocr.swift`) tej samej tablicy z polskiego wydania jako słownik nazw. `lat_idx.json`: tablica → strona PDF.
- `lat_render.py`: redakcja łacińskich linii (bez ruszania rastra), render 300 dpi, układ kontenerków (strona linii wskaźnikowej wykrywana z rastra, wiersz linii przy wielowierszowej łacinie, przesuwanie do punktu styku, naprawa kolizji przez ponowne ułożenie sąsiadów), kadr = rysunek + kontenerki, bez nagłówka i stopki strony.
- Etykiety: `[{"ids": [id linii], "pl": "..."}]`, każde id dokładnie raz; `"pl": ""` = tylko usunąć (odsyłacze, przypisy wydawcy, pozostałe linie etykiety zakotwiczonej na jednej linii).

## Bochenek (`src/boch_render.py`)
- Napisy wtopione w skan: OCR → `[{"bbox": [px], "pl": "...", "anchor": "L|R|T|B"}]`; tekst zamalowany tłem, halo JPEG czyszczone tylko z jasnych pikseli, płótno poszerzane o ≤ 12% na długie nazwy.

## Proces (jak przy partii 03.12)
1. Manifest rycin → ekstrakcja → agenci tłumaczą wg `BRIEF-TLUMACZENIE.md` (mianownictwo polskiego Nettera i Bochenka, pełne słowa, bez łączenia różnych struktur w jeden kontenerek, bez nowych eponimów).
2. Render każdej ryciny + oględziny; potem niezależna recenzja wg `BRIEF-RECENZJA.md`.
3. Katalog w repo (`finalize.py`): `podpis`/`zrodlo.pozycja` z dopiskiem „; polskie nazwy: opracowanie własne” (reguła w `quoteSources.ts`), pliki etykiet w `docs/anatomia/ryciny/kontenerki/`.
4. Wgranie: `npm run podrecznik:figures -- --subject anatomia --literatura ~/ryciny-anatomia-pl --opublikuj --prod`.

Ścieżki w skryptach wskazują katalog roboczy sesji (scratchpad); przy ponownym użyciu ustaw je na nowo.

## Partia 07.12.2026 (dopełnienie, 56 rycin)
- Polskiego Nettera w PDF już nie ma, jest EPUB (te same JPEG). `lat_extract.py` czyta stronę z listy `pl_pages.txt` (obrazy w kolejności spine z `content.opf`, strona N = wiersz N). Numer polskiej strony dla tablicy: `plfoot.py` (OCR stopki „Tablica N”, offset nie jest stały).
- `render_one2.py`: ryciny = całe tablice (`region` w manifeście, domyślnie null). `finalize2.py`: render + katalog `lit-*.json` + etykiety + PLAN.csv dla partii.
- Wgranie tylko nowych: `--tylko "^(id1|id2|…)$"`. Import rozdziałów nadpisuje status z frontmattera: przed importem ustaw `status: published`, importuj per `--topic`.
