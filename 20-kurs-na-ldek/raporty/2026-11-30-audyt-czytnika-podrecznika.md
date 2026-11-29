# Audyt czytnika podręcznika (30.11.2026)

Kto: Miłosz z Claude Code (konto 2). Tylko audyt, bez zmian w kodzie. Kod: `origin/main` 9adcba403. Strona: produkcja, jasny motyw.

## Zakres

Wylosowane z ustawionym ziarnem: FARM-19, BCH-04, ZAC-10, PER-14. Dobrane jako skrajne: FARM-01, PER-09, BCH-09.

| Rozdział | Szerokość: długość w ekranach |
|---|---|
| BCH-04 | PC 35,9 · tablet pion 28,2 · telefon 65,0 |
| BCH-09 | telefon 132,9 |
| FARM-01 | PC 175,4 |
| FARM-19 | tablet pion 81,2 · telefon 233,4 |
| ZAC-10 | PC 62,0 · telefon 104,9 · tablet pion: tylko góra strony |
| PER-14 | PC 20,1 (tylko pomiar, zrzut się nie udał) · telefon 36,5 |
| PER-09 | telefon 180,9 · tablet poziom: tylko góra strony i układ |

PC 1440×900, tablet 820×1180 i 1180×820, telefon 375×812. To emulacja w przeglądarce, bez fizycznych urządzeń.

Nie sprawdzono w części 1: ciemnego motywu i lektora (są w części 2). Nie sprawdzono wcale: zapisu zakreśleń, odpowiadania na pytania, offline, czytnika ekranu, wydajności (panel bywał ukryty, więc czasy i animacje są niewiarygodne).

## Błędy

1. Tryb skupienia gubi miejsce. ZAC-10: 40 685 px → 0. PER-09: 20 000 → 0, po wyjściu też 0. `ChapterShell` robi z czytnika osobny kontener `fixed` i nie przenosi pozycji.
2. Tryb Esencja: w ZAC-10 nie działa 9 z 9 linków spisu, bo `.podr-body` (cała sekcja) ma `display: none`. Sprawdzone przez podmianę `data-depth` w DOM, bez zapisu głębokości.
3. Sekcja jest „przeczytana”, gdy tylko wejdzie w obszar obserwatora (`saveSectionProgress`). W BCH-04 skok na koniec oznaczył „Translację”. Ten sam zapis ustawia `last_section`, od którego zależy „Czytaj dalej”.
4. Pasek dolny na tablecie (`inset-x-0`) zachodzi na boczne menu.

## Największe braki

- Tabele na telefonie: w FARM-19 najwyższa ma 11,7 ekranu, nagłówek nie jest przyklejony, kolumny rwą słowa.
- Spis na PC nie pokazuje bieżącej sekcji. Spis obejmuje tylko H2 (FARM-01: 12 pozycji na 175 ekranów). Stary `NoteReader` miał aktywną pozycję i powrót do sekcji.
- Koniec rozdziału to Bibliografia. Nie ma następnego rozdziału, powtórki ani podsumowania, poza wynikiem testu po odpowiedzi na wszystkie pytania.
- „Czytaj dalej” jest na stronie przedmiotu, ale w samym rozdziale nie ma wznowienia. Dokładność: sekcja.
- Początek treści (Esencja) na telefonie: BCH-04 500 px, ZAC-10 598 px z 812. W BCH-09 baner kolosa spycha ją poza pierwszy ekran.
- `text-label` = 11 px: spis na PC, przełącznik głębokości, czas czytania.
- Brak ustawień tekstu (rozmiar, interlinia, szerokość).
- Duże strony: FARM-01 10 488 elementów DOM i 1,7 MB HTML (326 KB skompresowane), BCH-09 8 333 i 1,5 MB (187 KB).
- PER-09: legenda schematu GTR powtórzona listą tuż pod nim. ZAC-10: samotne „[Wikimedia Commons]” pod podpisem ze źródłem.

## Co jest dobre

- Tekst 17/28 px, ok. 79 znaków w pierwszym wierszu zmierzonego akapitu (BCH-04, PC).
- W zmierzonych widokach telefonu (BCH-04, BCH-09, FARM-19, PER-09) strona nie przewija się w bok.
- PER-09: wszystkie 85 obrazów ma `loading="lazy"`.
- Ramki, hasła w tekście, algorytmy krok po kroku, pytania w rozdziale, lektor (ZAC-10), arkusz spisu na telefonie.

## Część 2: lektor (po zgłoszeniu Miłosza)

Na żywo: ZAC-13 na PC i telefonie, głośność 0. Skan dopasowania zdań do strony: wszystkie 3 nagrane rozdziały, PC, głębokość „Rozdział” (osobno Esencja w ZAC-13). Skan powtarza logikę `findCueElement` w przeglądarce.

| Rozdział | Zdania | Ukryty krok łańcucha | W zwiniętej odpowiedzi | Bez miejsca na stronie |
|---|---|---|---|---|
| ZAC-10 | 616 | 25 | 0 | 2 |
| ZAC-11 | 399 | 32 | 0 | 4 |
| ZAC-13 | 796 | 28 | 25 | 6 |

1. **Łańcuch (zgłoszone, potwierdzone).** `ChainStepper` ukrywa kroki przez `hidden`, a `findCueElement` nie sprawdza widoczności. Ukryty element ma współrzędne 0, więc `useAudioHighlight` przewija o −30% okna. ZAC-13, PC: 4 × −270 px, potem +1233 px. Łącznie 85 zdań. W całym podręczniku są 1993 łańcuchy w 235 z 236 rozdziałów.
2. **Esencja.** ZAC-13: 759 zdań w ukrytych elementach, 6 w widocznych. Kod cofa stronę tak samo jak w łańcuchu (nie odtwarzano w tym trybie).
3. **„Sprawdź się”.** Lektor czyta odpowiedź bez przerwy, a na ekranie jest zwinięta. ZAC-13: 25 zdań bez podświetlenia. Z trzech nagranych tylko ZAC-13 ma te ramki (10 odpowiedzi), w całym podręczniku ma je 20 rozdziałów.
4. **Zła tabela.** Tekst mówiony pomija `wytlumacz`, `poglebienie` i `lekarski`, a DOM liczy tabele także tam. ZAC-13, `rtg-skrzydlowo-zgryzowe`: 4 zdania o skali trafiają w tabelę ze zwiniętego „Wytłumacz prościej”. Kolejne tabele tej sekcji też mogą być przesunięte.
5. **Zamykanie (zgłoszone, odtworzone częściowo).** Samo „Zatrzymaj” działa: PC w pauzie i w trakcie, telefon w trybie skupienia. Nie udało się odtworzyć sytuacji, w której klik nie działa. Jest to jednak jedyny sposób zamknięcia: ikona ■ bez podpisu, bez „×”, Esc nie działa. Z kodu: „Zatrzymaj” zeruje pozycję.
6. **Telefon.** Odtwarzacz ma 164–184 px i zmienia wysokość, z paskiem 53 px to ok. 27–29% ekranu. Pasek zaznaczania zasłania tekst lektora i dolną nawigację, „Zgłoś” spada do drugiego rzędu.
7. **Tekst spoza strony.** Oprócz dwóch zapowiedzi Esencji na rozdział (celowe) jest 6 zdań bez miejsca (ZAC-11: 2, ZAC-13: 4), m.in. „Na pierwszej rycinie…”, choć lektor pomija ryciny.
8. **Z kodu, bez testu na żywo.** Przewijanie nie wykrywa, że ktoś sam przewija stronę. Pozycja odsłuchu nie jest zapisywana. Nagrania (Supabase) nie trafiają do „Pobierz rozdział”. Podpisane adresy wygasają po 24 h, a błąd każe odświeżyć stronę. Po starcie odtwarzacz wychodzi z układu i treść skacze w górę (to widać też na zrzutach z PC).
9. `findCueElement` i `useAudioHighlight` nie mają testów.

Ciemny motyw (podmiana w DOM, ZAC-13, PC): 7 zmierzonych elementów, kontrast od 7,3:1 do 11,3:1, bez widocznych błędów.

Uwaga: w ZAC-13 odtwarzanie raz weszło w pauzę przy `muted` i ukrytym panelu. Przy głośności 0 działało, więc nie jest to uznane za błąd.

## Plan naprawczy (czeka na decyzję)

**Ograniczenie:** `unitHash` zawiera `SPOKEN_VERSION` i treść sekcji. Podbicie wersji albo zmiana treści ukrywa nagranie do czasu ponownego nagrania. PR 1–5 nie ruszają wersji ani treści, więc nie zużywają kredytów.

1. **PR 1: lektor (P0).** Wspólne szukanie widocznego celu. Łańcuch sam się rozwija do czytanego kroku (zdarzenie do `ChainStepper`, obsługa przewijania lektora w przód i w tył), a po przejściu dalej zostaje rozwinięty. Przy ukrytym celu zero przewijania. Tabele liczone bez pomijanych ramek. Przy „Odpowiedź.” pauza z wyborem „Pokaż odpowiedź i słuchaj dalej”. W Esencji lektor czyta tylko Esencję, a „Odsłuchaj” przy sekcji przełącza na Rozdział bez zapisu głębokości. „×” z podpisem, Esc zamyka odtwarzacz, gdy nie jest otwarte okno ani tryb skupienia. Zamknięcie zachowuje pozycję do wznowienia.
   Odbiór: testy jednostkowe + skan 3 rozdziałów: 0 zdań w ukrytych elementach w trybie Rozdział, łańcuch bez cofania strony, właściwa tabela w `rtg-skrzydlowo-zgryzowe`, zamykanie na PC, telefonie i w skupieniu.
2. **PR 2: błędy czytnika (P0).** Pozycja przy wejściu i wyjściu ze skupienia. Klik w spisie w Esencji przełącza na Rozdział i przechodzi do sekcji. „Przeczytane” po dojściu do końca sekcji i minimalnym czasie, ostatnie miejsce zapisywane osobno. Dolny pasek na tablecie obok menu.
   Odbiór: pozycja w granicach jednego akapitu, działają wszystkie linki spisu, skok na koniec nie zalicza sekcji.
3. **PR 3: nawigacja i odtwarzacz na telefonie (P1).** Bieżąca sekcja + H3, postęp, powrót do miejsca, koniec rozdziału (wynik, słabe sekcje, następny rozdział). Odtwarzacz mini o stałej wysokości do 64 px, rozwijany po dotknięciu. Jedno zarządzanie dolnymi paskami, zaznaczanie nie zasłania odtwarzacza. Ręczne przewinięcie wyłącza śledzenie do kliknięcia „Wróć do lektora”.
   Odbiór: odtwarzacz z dolnym paskiem ≤ 120 px na 375×812, paski się nie nakładają.
4. **PR 4: tabele (P1).** Porównawcze z przyklejoną pierwszą kolumną, opisowe jako karty, przyklejony nagłówek, pełny ekran dla dużych.
   Odbiór: FARM-19 na 375 px bez rwania słów co kilka liter, nagłówki widoczne przy przewijaniu, podświetlanie tabel przez lektora nadal działa.
5. **PR 5: wygoda (P2).** Zwarty start na telefonie (Esencja do ok. 300 px), etykiety min. 13 px, panel „Aa”, zapamiętana pozycja odsłuchu, odświeżanie wygasłych adresów, usunięcie powtórzonych legend i podpisów.
6. **Osobno (P2, najpierw decyzja).** Nagrania offline (rozmiar i dostęp), czytanie po jednej sekcji i waga strony (po pomiarze na prawdziwym telefonie), poprawki tekstu mówionego razem z kolejną turą nagrań.

Przed nagrywaniem kolejnych rozdziałów: PR 1 na produkcji + skan zdań jako stała kontrola po nagraniu.

## Stan konta po audycie

Kurs, ścieżka i rok były zmieniane tylko na czas audytu (KNNP stomatologia 3, LDEK, LDEW). Do części 2 ponownie włączono LDEW. Po obu częściach przywrócono KNNP · lekarski · rok 2 i sprawdzono po ponownym wczytaniu. Czytnik mógł zapisać postęp sekcji w otwartych rozdziałach.
