# Polskie kontenerki na tablicach łacińskiego Nettera (Kurs na LDEK, anatomia)

Pracujesz sam, nikt nie odpowie na pytania. Po polsku. Katalog roboczy (dalej `$S`):
`/private/tmp/claude-501/-Users-miuoshk-Documents-Cursor-kursnaldek/30e7b1c8-ae12-49b8-bc3b-26747095f40c/scratchpad`
Python uruchamiaj zawsze `python3 -I` z katalogu `$S` (`cd $S && python3 -I ...`).

## O co chodzi
Podręcznik anatomii używa tablic z „Netter, Atlas of Human Anatomy with Latin Terminology” (2019). Łacińskie napisy są wycinane z PDF-u, a na ich miejscu renderer rysuje estetyczne kontenerki z **polskimi** nazwami. Twoje zadanie: dla każdej przydzielonej tablicy napisać plik z polskimi etykietami, wyrenderować, obejrzeć, poprawiać do skutku.

## Dane jednej tablicy `t`
- `$S/b/ext/p<t>.json`: `blocks[].lines[]` (łacińskie linie: `t`, `bbox` w pt, `size`, `bold`), `blocks[].pl_ocr` = OCR tego samego miejsca z **polskiego** wydania Nettera (słownik polskich nazw w wersji Nettera PL; OCR ma błędy, zwłaszcza w znakach diakrytycznych, czasem łapie sąsiednią etykietę albo nic).
- `cd $S && python3 -I lat_group.py b/ext/p<t>.json` wypisuje proponowane etykiety: `nr [id linii] tekst łaciński`. Id linii to numeracja, której używasz.
- Pilot (wzorzec, zaakceptowany przez właściciela): `$S/b/lab/p59.json` i obraz `$S/pilot-netter-tablica59.png`. Obejrzyj oba przed startem.

## Co piszesz: `$S/b/lab/p<t>.json`
Lista `[{"ids":[...], "pl":"..."}]`.
- **Każde id linii dokładnie raz.** Renderer wycina wszystkie łacińskie linie; linia bez etykiety zostawia dziurę.
- Jeden obiekt = jeden kontenerek = jedna etykieta wskazywana jedną linią wskaźnikową (lub klamrą). Grupowanie z `lat_group.py` to tylko propozycja: bywa, że skleja dwie sąsiednie etykiety (np. „posterior” i „anterior” pod sobą to DWIE etykiety) albo rozdziela jedną. Sprawdź na obrazie tablicy (render pokaże) i popraw.
- Linia łacińska może zawierać dwie etykiety rozdzielone średnikiem („Tensor tympani; N. tensoris tympani”): daj jeden kontenerek z łączną treścią po polsku („mięsień i nerw mięśnia napinacza błony bębenkowej”) albo „…; …”.
- Linie, które są odsyłaczem do innej tablicy albo przypisem wydawcy („See also Plate 75”, „© Elsevier”, numer tablicy): `"pl": ""` (zostaną tylko usunięte). Nagłówki widoków (pogrubione, np. „Lateral view”) tłumacz: „widok od boku”, „widok od przodu”, „przekrój strzałkowy” itd.

## Styl polskich nazw
- Mianownictwo polskie jak w polskim Netterze (`pl_ocr` to Twój główny słownik) i u Bochenka. Pełne słowa, nie skróty: „nerw”, „tętnica”, „żyła”, „mięsień”, „gałąź/gałęzie”, „więzadło”, „jądro” (N./A./V./M./R./Rr./Lig./Nucl. rozwijasz). Małe litery na początku (jak w pilocie), wielka tylko w nazwach własnych/eponimach (Willisa, Eustachiusza).
- Zostawiasz: cyfry rzymskie nerwów czaszkowych w nawiasie jak w pilocie („nerw twarzowy (VII)”), oznaczenia segmentów (C5, Th1, L4, S2), litery i cyfry z rysunku.
- Dopiski Nettera: (cut) → (odcięty/odcięta/odcięte, zgodnie z rodzajem), (reflected) → (odwinięty), (phantom) → (zarys), (opened) → (otwarty), (partially removed) → (częściowo usunięty).
- Gdy łacina mówi „X and Y”, piszesz „X i Y”. Liczba mnoga zachowana.
- Nazwy krótkie, bez dopowiedzeń spoza tablicy. Gdy polskie słowo jest dużo dłuższe, dopuszczalna jest naturalna krótsza forma używana w polskich atlasach.
- Wątpliwości terminologiczne rozstrzygaj Bochenkiem: `/Users/miuoshk/Downloads/Anatomia/` (T1–T5, PDF z warstwą tekstu; wyszukuj PyMuPDF `python3 -I`, tylko odczyt; tekst OCR bywa porwany). Bochenek jest źródłem prawdy (decyzja właściciela).
- Zdarza się, że `pl_ocr` pokazuje inną nazwę niż łacina (inne wydanie, przesunięta etykieta). Wtedy tłumaczysz łacinę z tablicy łacińskiej.

## Render i kontrola (obowiązkowo dla każdej ryciny)
`cd $S && python3 -I b/render_one.py <id>` → `$S/b/out/<id>.png` + JSON raportu.
- `missing` musi być `[]` (id bez etykiety). `kolizje` powinno być 0; `region` ≠ null znaczy, że rycina to wycinek tablicy (wtedy liczą się tylko etykiety w wycinku, i to jest OK).
- **Obejrzyj PNG** (narzędziem Read). Sprawdź: każda linia wskaźnikowa kończy się na kontenerku, żaden łaciński napis nie został, nic nie nachodzi na siebie, kontenerek nie zasłania istotnej części rysunku, polskie nazwy poprawne i z diakrytykami. Duże obrazy możesz obejrzeć w kawałkach (wytnij PIL-em do `$S/b/log/` pod unikalną nazwą z numerem tablicy).
- Problem z ułożeniem → popraw treść (krótsza forma, inny podział na etykiety) i renderuj ponownie. Kodu rendererów (`lat_render.py`, `kont.py`, `boch_render.py`, `b/render_one.py`) NIE zmieniasz – opisz problem w raporcie.

## Zakazy
Piszesz wyłącznie swoje pliki `b/lab/p<t>.json` (i ewentualne podglądy w `b/log/` z numerem tablicy w nazwie). Nie ruszasz repozytorium, bazy, innych plików, plików innych agentów (pracują równolegle nad innymi tablicami). Nic nie commitujesz, nie publikujesz.

## Raport (ostatnia wiadomość, zwięźle)
Dla każdej tablicy: `t – OK` albo `t – uwagi: …` (kolizje, problemy renderera, niepewne tłumaczenia z łaciną i Twoją decyzją). Potwierdź, że każdy PNG obejrzałeś po ostatniej zmianie.
