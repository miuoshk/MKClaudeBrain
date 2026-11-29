# Ortodoncja, pytania autorskie: audyt treści + UFO 3.0.2 (2026-10-22)

## Stan w bazie (`unfcpipxraiyacyzqanh`, ORT-01…ORT-12, `source = own`)

- 759 z 759 aktywnych pytań autorskich ma bloki UFO v3 (`blocks_source = writer`, `blocks_status = draft`).
- Porównanie po wsadzie 1:1 z plikami: trzon, opcje, klucz i bloki zgadzają się we wszystkich 759. Jedną literówkę po przepisaniu SQL (ort-03-188) poprawiłem ręcznie.
- Stare wyjaśnienia leżą w `explanation_legacy`. Każda zmiana jest w `question_edits` (`source = ort-audyt-ufo3-2026-10-22`): treść przed i po oraz bloki przed i po.
- Konfliktów, czyli pytań wycofanych, jest 0. Każde pytanie dało się naprawić.
- Pytania CEM z ortodoncji (256 szt., inna sesja, ID od numeru za autorskimi) nie były ruszane.

## Co zmieniło się w treści

| Wada (nasz standard) | Przed | Po |
|---|---|---|
| Klucz najdłuższy albo ex aequo najdłuższy | 167 | 0 |
| Klucz „wszystkie wymienione” | 9 | 0 |
| Opcja „żadne z wymienionych” (kontrakt UFO jej nie obsługuje) | 35 | 0 |
| Zestaw: klucz do wyliczenia z częstości stwierdzeń w opcjach | 64 | 0 |
| Zestaw: kwalifikatory absolutne tylko w fałszywych stwierdzeniach | wiele | 0 |

- Treść zmieniona w **520 pytaniach**: trzon 206, opcje 478, litera klucza 96. Litera klucza zmieniała się głównie dlatego, że opcje liczbowe ułożono rosnąco.
- **Klucz merytorycznie zły w 7 pytaniach**, wszystkie poprawione:
  - ort-03-027, ort-03-096, ort-03-097, ort-03-154, ort-03-211;
  - ort-06-064;
  - ort-11-005 (przebudowane na zespół Pataua).
- **Druga obronna odpowiedź w ok. 15 pytaniach**, poprawiona. Przykłady: ort-01-004, 01-028, 04-012, 05-019, 05-020, 06-106, 06-169, 07-009, 07-010, 08-013, 08-017, 08-082.
- **Inne wzorce formy usunięte w całej puli:**
  - opcje liczbowe nie w porządku rosnącym;
  - pary lustrzane;
  - jedyna ostrożna opcja wśród absolutnych;
  - klucz jako suma albo środek dwóch dystraktorów;
  - trzony „W przeciwieństwie do X…” podające odwrotność klucza.
- Rozkład kluczy: a 19,0% · b 21,3% · c 21,3% · d 21,2% · e 17,1%.
- Typy: 509 SBA i 250 `statement_set`. Pułapka jest w 351 pytaniach. Tam, gdzie jej nie ma, powód jest odnotowany w PROJEKT.

## Kontrola jakości

1. **Pisarze (15 partii).** Każda partia przeszła 4 bramki: `check_tresc`, `verify_source` (0 niepotwierdzonych cytatów), `ufo3_build`, `ufo3_audit --strict` (0 FAIL).
2. **Ślepa recenzja 71 pytań (próbka ok. 13%).**
   - Solver bez klucza trafił 71 z 71, więc klucze trzymają.
   - Recenzenci zgłosili ok. 76 zarzutów krytycznych. Najczęstsze: siła twierdzenia ponad książkę, forma zdradzająca klucz, dowód niepokrywający zdania.
3. **Przejście utwardzające po wszystkich 759 pytaniach.** Korektorzy poprawili 442 pytania i przyjęli prawie wszystkie uwagi recenzji. Odrzucone uwagi są z uzasadnieniem w PROJEKT.
4. **Wsad i weryfikacja.** Wsad poszedł w transakcjach po 8–12 pytań. Potem ponowny eksport bazy i porównanie z plikami.

## Do recenzji klinicznej (człowiek)

- **ort-03-211:** wartość 128–133° przeniesiona na kąt międzysieczny. Tekst OCR w tym miejscu jest dwukolumnowy i pomieszany.
- **ort-03-101:** zapis wskaźnika si:SI. W książce jest ten sam błąd zapisu.
- **ort-03-116:** książka podaje dawkę zdjęcia wewnątrzustnego 1,6–9 mSv, co jest przestarzałe (dziś to rząd µSv). Pytanie przeniesiono na równoważnik w dniach narażenia. Inne pytania o dawki warto sprawdzić.
- **ort-03-127:** w książce jest „Moven”, a twórca RVG to Mouyen.
- **ort-08-038:** progi z [9.4] różnią się od progów w [9.5.7].
- **ort-11-005:** treść jest nowa.
- **66 pytań z wierszami `wiedza-ogólna`**, czyli faktami spoza książki. Lista leży w `data/wiedza_ogolna.tsv` w paczce roboczej.

## Wnioski dla fabryki (do wprowadzenia w `ldek-fabryka`)

- Generator robi zestawy z 4 numerami i opcje liczbowe o równej długości, więc K1 wraca seryjnie. Długość opcji trzeba liczyć już przy generowaniu.
- Do bramek dodać:
  - **W4:** klucz = stwierdzenia z ≥ 3 opcji;
  - **W5:** absoluty tylko w fałszu;
  - zakaz „żadne z wymienionych”;
  - opcje liczbowe rosnąco.
  Wszystko to jest w `check_tresc.py` z tej sesji.
- **Pułapka SQL przez MCP:** średnik albo apostrof w literale (np. „Angle'a”) powoduje anulowanie albo timeout `execute_sql`. Generator `make_apply_sql.py` koduje je przez `chr(59)`/`chr(39)`.
- `verify_source.py` czyta listy „1. …” jako nagłówki sekcji, co daje fałszywe ostrzeżenia lokalizatora.

## Otwarte

- `blocks_status = draft` → `reviewed`, kiedy uznasz.
- Recenzja kliniczna listy wyżej.
