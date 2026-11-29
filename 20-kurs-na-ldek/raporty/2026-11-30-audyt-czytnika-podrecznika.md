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

Nie sprawdzono: ciemnego motywu, odtwarzania lektora, zakreśleń, odpowiadania na pytania, offline, czytnika ekranu, wydajności (panel bywał ukryty, więc czasy i animacje są niewiarygodne).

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

## Proponowana kolejność (czeka na decyzję)

1. Naprawy: pozycja w trybie skupienia, spis w Esencji, reguła „przeczytane”, pasek na tablecie.
2. Nawigacja: aktywna sekcja + H3 w spisie, postęp, wznowienie w rozdziale, zakończenie z następnym rozdziałem.
3. Tabele na telefonie: porównawcze z przyklejoną pierwszą kolumną i przewijaniem w bok, opisowe jako karty, duże z pełnym ekranem. Przyklejony nagłówek.
4. Telefon: zwarty nagłówek rozdziału, pasek z bieżącą sekcją, etykiety min. 13 px.
5. Panel „Aa”, potem praca nad długością rozdziałów i wagą strony.

## Stan konta po audycie

Kurs, ścieżka i rok były zmieniane tylko na czas audytu (KNNP stomatologia 3, LDEK, LDEW). Przywrócono KNNP · lekarski · rok 2 i sprawdzono po ponownym wczytaniu. Czytnik mógł zapisać postęp sekcji w otwartych rozdziałach.
