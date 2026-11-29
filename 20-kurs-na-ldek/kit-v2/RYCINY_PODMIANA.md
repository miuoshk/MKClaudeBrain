# Podmiana rycin — zadanie agenta (Chirurgia / Protetyka)

Jesteś agentem jednego wykładu. Wykład jest gotowy i dostarczony; Twoje zadanie to wyłącznie podmiana rycin na lepsze źródło, bez zmian merytorycznych. Pracujesz samodzielnie, bez pytań.

Przeczytaj najpierw: `/home/claude/src/INSTRUKCJA.md` (§4–§5 o rycinach, §17), `/home/claude/kit_v2/SCHEMA.md` i `README.md` (proporcje obrazów), `SPEC.md` i `REDAKCJA.md` przedmiotu (katalog nadrzędny), raport redakcji wykładu (`RAPORT_*.md` w katalogu wykładu).

## Zasady wspólne

- Inwentarz: przejrzyj wszystkie `part*.mjs` wykładu i wypisz do `PODMIANA_RYCIN.md` (w katalogu wykładu) każdą rycinę ze źródła do podmiany (patrz niżej): slajd, plik, numer ryciny, co przedstawia, decyzja (podmieniona na… / zostaje, bo…).
- Nowa rycina musi pokazywać to samo (albo lepiej to samo) co treść slajdu i notatka. Gdy nowe źródło pokazuje coś innego niż podpis/notatka — popraw podpis, `ref` i w razie potrzeby zdanie w notatce, żeby były zgodne z ryciną. Merytoryki slajdu nie zmieniasz.
- Literatura EN (PDF w `/home/claude/src/lit/`): **wyłącznie obrazy osadzone** (`pdfimages -list -f P -l P` → `pdfimages -png`/`-j`), nigdy kadr strony ze stopką. Każdy wyciągnięty obraz porównaj z renderem strony (`pdftoppm -f P -l P -r 100 -png`): obrazy CMYK JPEG (Rosenstiel, Proffit) wychodzą po `-j` w negatywie — odwróć i sprawdź; obrazy „sep” są poprawne surowe. Obejrzyj każdy plik (Read). Znaki wodne / dane osobowe w obrazie → nie bierzesz (Hupp ma znak „@LibraryEDent” tylko na marginesie strony — sam osadzony obraz ryciny jest OK, sprawdź).
- Angielskie napisy na rycinie: dopuszczalne tylko pojedyncze litery/cyfry; rycina z angielskimi opisami → albo kadr bez opisów, albo `rycinaOznaczenia` z polskimi etykietami kitu, albo inna rycina.
- Podpis: „Autor i wsp., Tytuł, wyd. N, rok, ryc. X.Y”. Bibliografia wykładu: dopisz nowe pozycje, usuń te, które przestały być cytowane.
- Pliki: nowe assety z prefiksem `rp_` w `assets/`; zastąpione przenieś do `assets/_nieuzywane/`. Nie zmieniasz kitu.
- Na koniec: `node /home/claude/kit_v2/build.mjs --deck` → **0 WARN**; `bash /home/claude/kit_v2/render.sh "out/<plik>.pptx"` → obejrzyj (Read) **każdy** arkusz ze zmienionymi slajdami (i przy wątpliwości `s-NN.png`); kontrola §17 (`grep -n -i -E "egzamin|LDEW|na teście|baz[ayi] pyta|audyt|kluczow|kompleksow|holistyczn|zenit|konkur|ualberta|telegram|linktr|LibraryEDent" part*.mjs` → 0; `unzip -p "out/<plik>.pptx" | grep -a -c -i zenit` → 0); `pdffonts` → Hanken Grotesk. Obraz/schemat ≥ progu przedmiotu jak przed zmianą (nie zamieniaj ryciny na `punkty`).
- Kit ma już nowy znak marki (układ poziomy „Kurs na LDEK” z księgi znaku 1.0) — build sam go wstawi; sprawdź okładkę i stopkę w renderze.
- Dopisz do raportu redakcji wykładu sekcję „Podmiana rycin 14.11.2026” (liczby: ile rycin zmieniono, z jakich źródeł, ile zostało i dlaczego).
- Ostatnia wiadomość do koordynatora: 5–8 linijek.

## Chirurgia (Rahnama, PZWL 2024)

Do podmiany: ryciny wycięte ze **skanu druku** (`/home/claude/src/chir/scan/*.pdf`, podpisy z dopiskiem „skan druku”/„skan”, assety cięte `cutfig.py` ze skanu, w `wycinka_*.md` i raportach oznaczone jako skan).
1. Najpierw e-book HQ (`/home/claude/src/chir/hq/t1.pdf`, `t2.pdf`, `t3.pdf`; tekst `t1.txt`…; to ten „nowy Mansur” z Książek uzupełniających): znajdź stronę z podpisem „Rycina N.N” (`pdftotext -layout` + szukanie), `pdfimages -list` na tej stronie i sąsiednich. Jeśli obraz jest — bierzesz go (podpis bez „skan druku”).
2. Uwaga: w tym PDF-ie (konwersja calibre) wiele rycin to puste pola z samym podpisem (np. 4.86–4.132, rozdz. 10, 11.181–11.298, 12.1–12.13, 17.21+). Wtedy zamiennik w tej kolejności: Hupp, *Contemporary Oral and Maxillofacial Surgery* (`/home/claude/src/lit/hupp.pdf`), Netter (`netter.pdf`, tylko obrazy osadzone bez znaku), White & Pharoah (`whitepharoah.pdf`, RTG), Neville (`neville.pdf`, patologia), artykuł CC BY (Europe PMC), schemat natywny kitu albo własny SVG (paleta kitu, zasady SVG z SPEC). Zdjęcia twarzy — tylko kadr bez oczu.
3. Gdy żadnego dobrego zamiennika nie ma (rycina unikalna dla podręcznika, np. polskie formularze, specyficzne zdjęcie kliniczne bez odpowiednika) — skan zostaje; odnotuj w `PODMIANA_RYCIN.md` z powodem. Z podpisu usuń dopisek „(skan druku)” — wystarczy „Rahnama (red.), 2024, t. N, ryc. X.Y”.

## Protetyka (Majewski, Elsevier 2024)

Do podmiany: ryciny z podręcznika Majewskiego (wycinki ze skanów `/home/claude/src/prot/`). Miłosz uznał je za akceptowalne, ale prosi o lepsze, gdzie się da.
- Źródła EN: Rosenstiel, Land, Walter, *Contemporary Fixed Prosthodontics* (`/home/claude/src/lit/rosenstiel.pdf`, protezy stałe, preparacja, wyciski, materiały, CAD/CAM, okluzja; CMYK!), Zarb i wsp., *Prosthodontic Treatment for Edentulous Patients*, wyd. 13 (`/home/claude/src/lit/zarb.pdf`, protezy całkowite, overdenture, implanty), Okeson, *Management of Temporomandibular Disorders and Occlusion*, wyd. 8 (`/home/claude/src/lit/okeson.pdf`, okluzja, SSŻ, dysfunkcje), Lindhe 7 (`lindhe.pdf`, perio-protetyka, implanty), Proffit (`proffit.pdf`), Netter (`netter.pdf`, anatomia; tylko obrazy osadzone bez znaku), Neville (`neville.pdf`, stomatopatie protetyczne, kandydoza).
- Podmieniaj, gdy zamiennik jest wyraźnie lepszy (rozdzielczość, czytelność, kolor) i pokazuje to samo. Ryciny Majewskiego, które są unikalne (polskie klasyfikacje — np. Eichner/Kennedy w wersji podręcznika, polskie formularze, schematy z polską nomenklaturą) albo lepsze od zamiennika — zostają; zapisz powód.
- Brak protez szkieletowych w dostępnych książkach EN (McCrackena nie ma) — dla klamer, łączników i siodeł rozważ własny SVG w palecie kitu zamiast słabego wycinka, jeśli wycinek jest nieczytelny.
- Cel: wyraźnie mniej rycin Majewskiego; raportuj liczby przed/po.

## Decyzje Miłosza 14.11.2026, 02:19 (obowiązują od teraz)

- **Ryciny wektorowe** (rysunki kreskowe zapisane w PDF jako wektor, bez obrazu osadzonego — `pdfimages -list` ich nie pokazuje, ale render strony tak): **wolno je wyciąć z renderu strony** w wysokiej rozdzielczości: `pdftoppm -r 300 -f P -l P -png` (albo `cutfig.py … --dpi 300`), kadr **wyłącznie samej ryciny** — bez podpisu, bez stopki, bez numeru strony, bez marginesu (Hupp: znak wodny „@LibraryEDent / t.me/LibraryEDent” jest na marginesie — nie może wejść w kadr). Angielskie etykiety na rysunku: kadr bez nich, albo zamaskuj je tłem i daj polskie oznaczenia kitem (`rycinaOznaczenia`), albo nie bierz. Podpis jak zwykle (autor, wyd., ryc.).
- To zmienia bilans rozdzielczości: wektor wyrenderowany w 300 dpi jest zwykle ostrzejszy niż skan Majewskiego/Rahnamy — ponów próby podmian, które wcześniej odrzuciłeś przez mały rozmiar (o ile rysunek jest wektorowy).
- **Twarze:** zdjęcia twarzy dajemy tak, jak są w książce — bez kadrowania oczu.
