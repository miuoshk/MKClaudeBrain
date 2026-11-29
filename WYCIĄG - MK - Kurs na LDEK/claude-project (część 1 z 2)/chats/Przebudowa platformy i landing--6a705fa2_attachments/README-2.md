# strony-www · wytyczne budowy stron ZENIT

Wersja 1.0 · 26 listopada 2026. Jak budować strony i aplikacje webowe rodziny ZENIT tak, żeby wyglądały i działały jak Kurs na LDEK, który jest wzorcem wykonania marki.

| Plik | Co jest w środku | Kiedy |
| --- | --- | --- |
| `STRONY-WWW.md` | Wiążące wytyczne: która marka gdzie (zenit.stomatologia, Crux, Kurs na LDEK, ZENIT LABS), hierarchia źródeł, tokeny, typografia, układ strony, znaki i ryciny, model kuleczkowy, ruch i wydajność, copy, SEO, dostępność, wyjątki Kursu na LDEK, lista kontrolna | zawsze, przed pierwszą linią kodu |
| `prompt-dla-bota.md` | Gotowy prompt do wklejenia agentowi (Claude, Cursor) | gdy stronę buduje bot |
| `szablon/index.html` | Szablon startowy strony zenit.stomatologia (kierunek A „Zieleń”): nawigacja, hero, sekcje, kafle, sekcja nocna, FAQ, stopka. Ładuje tokeny, font, logo i rycinę z tego folderu marki | punkt startu każdej nowej strony |
| `kurs-na-ldek/tokens-kurs-na-ldek.css` | Role semantyczne Kursu na LDEK (jasny i ciemny motyw) skopiowane z kodu kursnaldek.pl | strony i materiały Kursu na LDEK / LDEW |

Wartości (kolory, odstępy, zaokrąglenia) nie są tu powtarzane jako źródło: źródłem jest `../tokeny/tokens.css`. Gdy coś w tym folderze przeczy tokenom albo `../GUIDELINE-APLIKACJI.md`, rację mają one, a ten folder trzeba poprawić.

Pełny system projektowy Kursu na LDEK (komponenty z podglądem, ryciny, znaki): https://claude.ai/artifact/88fehjM845vW114RJwz3nJ
