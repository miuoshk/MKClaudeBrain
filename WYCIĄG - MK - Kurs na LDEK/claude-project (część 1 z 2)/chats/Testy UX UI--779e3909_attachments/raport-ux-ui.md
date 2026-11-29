# Raport: testy UX/UI kursnaldek.pl (16.11.2026)

Konto testowe `cursor-bot` (produkt LDEW), produkcja kursnaldek.pl. Wszystkie poprawki zmergowane do `main` po zielonym CI (audyt Playwright na podglądzie Vercela: desktop, tablet, mobile × jasny, ciemny) i sprawdzone na produkcji po wdrożeniu.

## Co sprawdzone

| Ekran | Telefon 390 px | Desktop 1440 px | Motyw | Jak |
|---|---|---|---|---|
| Wszystkie trasy z `e2e/routes.ts` (24) | ✓ | ✓ | jasny (prod), oba w CI | `e2e/audit.spec.ts`: axe, cele dotyku, pismo, h1, konsola |
| `/podrecznik` (mapa) | ✓ | ✓ | jasny | ręcznie + linki do każdej części |
| `/przedmioty/[id]/podrecznik` (zach., endo, perio, śluzówka) | ✓ | ✓ | jasny | ręcznie |
| Rozdział ZAC-13 | ✓ | ✓ | ciemny (tel.), jasny (desktop) | mini-karta hasła, rycina (Podpisy/Odkrywaj/Test), schemat + powiększenie, tryb skupienia, pretest, tabele, CLS, LCP |
| Rozdział PER-02 | ✓ | ✓ | jasny | tabele, linki do haseł |
| Wyszukiwarka (`?q=ICDAS`, pusty wynik) | – | ✓ | jasny | ręcznie |
| `/podrecznik/diagnoza` | – | ✓ | jasny | ekran startowy (testu nie uruchamiałem) |
| Atlas: indeks, hasło `zac-abfrakcja`, `per-adhezja-adhezyny` | ✓ | ✓ | ciemny / jasny | ręcznie |
| Karty, testy przedmiotu, pulpit, statystyki, osiągnięcia, ustawienia | ✓ | ✓ | jasny | zrzuty + pomiar celów dotyku |
| Logowanie, rejestracja, reset hasła, cennik | ✓ | ✓ | jasny | zrzuty (bez Stripe) |

Nie przeszedłem ręcznie: sesji fiszek do końca, podsumowania sesji, przebiegu arkusza, zakreślania i notatek w rozdziale. Sesję pytań i katalog pokrywa `e2e/flows.spec.ts` w CI.

## Co naprawione (PR)

| PR | Problem (adres) | Zmiana |
|---|---|---|
| #175 | Telefon: każda strona skakała o 260 px po załadowaniu (CLS: rozdział 1,03, pulpit 0,55, atlas 0,31). Pulpit: przypomnienie o teście diagnostycznym wjeżdżało nad treść (0,14) | Menu boczne `hidden md:flex` w HTML z serwera; przypomnienie ładowane równolegle z pulpitem. Test `e2e/layout-shift.spec.ts`. Po wdrożeniu CLS 0 |
| #176 | `/podrecznik`: endodoncja (24 rozdziały) i choroby błony śluzowej (14) nieosiągalne z mapy; puste części linkowały do „Ten rok jest zablokowany” | Link do każdego przedmiotu części; puste części bez linku. Test jednostkowy + e2e |
| #177 | Wyszukiwarka: „Najważniejsze” pokazywało bibliografię (2967 z 3775 kart); pusty wynik bez wyjścia; pretest wyglądał jak pusta karta | Filtr pozycji bibliografii w `readCard`; podpowiedź + link do atlasu; strzałka przy preteście |
| #178 | Rycina bez pinezek: tryby nic nie robiły, „Test” = „Wynik: 0 z 0”; tryb skupienia przy lewej krawędzi | Bez trybów dla ryciny bez pinezek; kolumna skupienia wyśrodkowana. e2e |
| #179 | Cele dotyku < 44 px (chipy kart 34 px, liczba pytań 28–32 px, „Zresetuj postęp” 16 px); „Sortuj według postępu” nie miał obsługi kliknięcia | Pole trafienia 44 px na dotyku (`::before`); martwy przycisk usunięty |
| #180 | Reader przy lewej krawędzi, bibliografia szersza niż tekst, linki do haseł bez podkreślenia, „Nowsze źródła” pod „Nowsze źródła”, tabele na telefonie do przesuwania (PER-02: 13 z 19) | Zakładki przedmiotu w kolumnie 66rem na środku, tekst = kolumna, bibliografia w kolumnie (też w haśle), linki z przerywanym podkreśleniem, tytuł ramki równy etykiecie usuwany, tabele na telefonie 0 z 19 do przesuwania; ustawienia na środku |
| #181 | Favicon kwadratowy | Kremowa tarcza, zielony ząb, przezroczyste tło (SVG, ICO, PNG 32) |
| #182 | `/statystyki` puste („Prognoza pokaże się…”) przy 2008 odpowiedziach na pulpicie | Strona z kartami pulpitu (jedno źródło liczb) + czas nauki, odliczanie, trafność według źródła. e2e |
| #183 | Przewijanie skacze, na dole kremowy pas: dokument rozdziału miał 44 500 px przy ekranie 900 px (podwójne przewijanie) | `<main>` `relative`. e2e `scroll.spec.ts`. Po wdrożeniu dokument = 900 px |

## Czego nie naprawiłem i dlaczego

| Adres | Problem | Propozycja |
|---|---|---|
| rozdział (`/przedmioty/*/podrecznik/[topicId]`), `/sesja/new?mode=katalog` | Dwa `h1` (nazwa przedmiotu i tytuł rozdziału / katalogu) | Na podstronach zakładek nazwa przedmiotu jako `p`, `h1` = tytuł rozdziału. Dotyka `SubjectHubFrame` we wszystkich zakładkach, więc osobno |
| tablet w pionie (768–1023 px) | Menu boczne rozwinięte w HTML, zwija się po hydratacji (mniejszy przeskok niż na telefonie) | Szerokość zwiniętego menu z CSS zamiast `useNarrowViewport` |
| rozdział, telefon | „Pobierz rozdział” pojawia się po hydratacji (CLS 0,03) | Zarezerwować miejsce albo renderować przycisk po stronie serwera |
| górny pasek, telefon | Okruszki łamią się w dwie linie z wielokropkiem („Stomatolo… zachowa…”); przycisk szukania ma stałą obwódkę i wygląda na zaznaczony | Na telefonie tylko skrót przedmiotu w jednej linii; obwódka tylko przy fokusie |
| `/osiagniecia` vs `/pulpit` vs `/przedmioty/[id]/testy` | Trzy różne liczby: 1973 odpowiedzi, 2062 odpowiedzi, 1419 „pytania rozwiązane”, bez wyjaśnienia definicji | Podpisy, co liczy każda liczba, albo jedno źródło (jak #182) |
| `/pulpit` | „Trafność w czasie pojawi się po dniach z co najmniej 5 odpowiedziami” przy ponad 2000 odpowiedzi na koncie testowym | Sprawdzić `progressHistory` (możliwe, że liczy tylko ukończone sesje) |
| `/podrecznik` | Podtytuł „Dziesięć części LDEK” widzi też konto LDEW | Tekst zależny od produktu |
| wyszukiwarka | Szuka tylko w bieżącym przedmiocie; chip „Na egzaminie: średnio · ×3” nieczytelny | Podpowiedź z innych przedmiotów przy braku wyniku; chip „3 pytania CEM” |
| audyt z 15.11 (`docs/audyty/2026-11-15/audyt-ux-wizualny.md`) | Tokeny powierzchni, wspólne przyciski i chipy, legenda wyjaśnienia | Przebudowa, poza zakresem „bez przebudowy” |

## Problemy treści (do osobnego procesu)

1. **Karty haseł:** `concept_entries.card.points` zawiera pozycję bibliografii w 2967 z 3775 kart (261 różnych pozycji). Wyświetlanie już je pomija (#177), ale dane trzeba poprawić: źródło do `sources`, w `points` faktyczne punkty. Przykład: `/przedmioty/ldew-stomatologia-zachowawcza/podrecznik/szukaj?q=ICDAS`.
2. **ZAC-13, sekcja „Podział metod i ocena wzrokowa”** (`/przedmioty/ldew-stomatologia-zachowawcza/podrecznik/ZAC-13#podzial-metod-i-ocena-wzrokowa`): „Jańczuk podaje, że Black wprowadził tę metodę w 1936 roku, ale Black zmarł w 1915 roku” to odwołanie do autora cudzej książki i sprzeczna data.
3. **Hasło `zac-abfrakcja`** (`/przedmioty/ldew-stomatologia-zachowawcza/atlas/haslo/zac-abfrakcja`): pytanie „Co jest główną przyczyną abfrakcji wg Jańczuka?” to odwołanie do autora cudzej książki.
4. **Ramki z tytułem równym etykiecie** („Nowsze źródła” → „Nowsze źródła”): wyświetlanie już je ukrywa (#180). W źródłach ZENIT-MD warto usunąć zbędny tytuł.
