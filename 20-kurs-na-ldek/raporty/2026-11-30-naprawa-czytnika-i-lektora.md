# Naprawa czytnika i lektora (30.11.2026)

Kto: Miłosz z Claude Code (konto 2). Podstawa: `2026-11-30-audyt-czytnika-podrecznika.md`. Decyzje w repo aplikacji: `DECYZJE.md` 81–85.

**Stan: 5 PR-ów otwartych, niezmergowanych.** Każdy stoi na poprzednim, więc merge w tej kolejności:

| PR | Branch | Zakres |
|---|---|---|
| [#349](https://github.com/miuoshk/KursNaLDEK/pull/349) | `podrecznik/reader-lektor` | lektor: podświetlenie, łańcuchy, pomijanie „Sprawdź się”, zamykanie |
| [#350](https://github.com/miuoshk/KursNaLDEK/pull/350) | `podrecznik/reader-bledy` | tryb skupienia, spis w Esencji, „przeczytane”, pasek na tablecie |
| [#353](https://github.com/miuoshk/KursNaLDEK/pull/353) | `podrecznik/reader-nawigacja` | bieżąca sekcja, postęp, zakończenie rozdziału, mały odtwarzacz |
| [#355](https://github.com/miuoshk/KursNaLDEK/pull/355) | `podrecznik/reader-tabele` | tabele na telefonie, przyklejony nagłówek, pełny ekran |
| [#356](https://github.com/miuoshk/KursNaLDEK/pull/356) | `podrecznik/reader-wygoda` | panel „Aa”, zapamiętany odsłuch, zwarty start na telefonie |

Zgoda na autonomiczny merge PR-ów z nagraniami nie obejmuje tych PR-ów: to kod czytnika, Miłosz najpierw ogląda zmianę.

## Co pokazała praca (poza audytem)

- **Ramki z tytułem (2012 w podręczniku):** tytuł i treść to w czytniku osobne akapity. Przy krótkim tytule nic się nie podświetlało, przy dłuższym świecił cały czas tytuł. Cel to teraz akapit z czytanym zdaniem.
- **Powtórzony tekst w sekcji** (nagłówek = tytuł łańcucha) i krok łańcucha = początek wcześniejszego akapitu cofały stronę. Pomaga numer wystąpienia (`nth`) i pierwszeństwo całego tekstu.
- **„Aktualizacja.”** (12 liter) była brana za zdanie i trafiała w etykietę innej ramki.
- **„Równanie reakcji”** (#351) to napis z odtwarzacza, nie z rozdziału. Przy wzorach cel zostaje przy bloku.
- **„Czytaj dalej” przy zapisanej Esencji** prowadziło do ukrytej sekcji.

## Wyniki (lokalnie, prawdziwe rozdziały, atrapa nagrania)

| Miara | Produkcja (audyt) | Po zmianach |
|---|---|---|
| Łańcuch w ZAC-13, PC | 4 × −270 px | 0 cofnięć |
| Cele zdań, 5 nagranych rozdziałów (3042 odtwarzane zdania) | nie mierzono w całości | 0 cofnięć; bez celu 12 (10 zapowiedzi Esencji, 2 wzory) |
| „Sprawdź się” z odpowiedzią | czytane od razu | 241 z 241 par w podręczniku dopasowanych do pominięcia |
| Tryb skupienia | powrót na 0 px | ten sam akapit, do 1 px |
| Spis w Esencji | ZAC-10: 0 z 9 linków działa | ZAC-13: 11 z 11 działa |
| Odtwarzacz z paskiem, 375×812 | 217–237 px | 120 px, stała wysokość |
| Najwyższa tabela FARM-19, 375 px | 11,7 ekranu, rwane słowa | 8,7 ekranu jako karty, całe słowa |
| Początek Esencji na telefonie | ZAC-10: 598 px | ZAC-13: 314 px (podgląd bez wiersza z czasem czytania i przycisku pobierania) |

Szczyt stosu: 1594 testy zaliczone, 3 pominięte, 0 błędów; testy treści, typy, ESLint, marka i i18n zielone. Build produkcyjny i testy w 3 strefach czasowych przeszły przed scaleniem z #351, #352 i #354. CI przed tym scaleniem: #349, #350 i #353 zielone; w #355 niestabilny test LCP strony wyników wyszukiwania (1524 ms przy limicie 1500, powtórka przeszła), część kontroli jeszcze trwała. Po scaleniu CI ruszyło od nowa i jego wynik nie był znany przy pisaniu raportu.

## Nagrania

- Bez zmian: MP3, treść rozdziałów, skrypt nagrań, `SPOKEN_VERSION` (1). Nic nie znika i nic nie trzeba nagrywać ponownie.
- „Sprawdź się” pomija odtwarzacz (po treści, para niezgodna zostaje). Skrypt nadal nagrywa te ramki. Reguła „nie nagrywać” tylko dla nowych rozdziałów, bo w nagranych zmieniłaby `ttsHash`. **Jeszcze niewdrożona.**

## Przed merge (Miłosz, podgląd Vercela)

- Odsłuch ZAC-13: 10 przeskoków przez „Sprawdź się”, też przy zgaszonym ekranie (iPhone i Android).
- iPhone z Safari i iPad: tabele, przewijanie palcem w trakcie odsłuchu, pasek przy zwiniętym i rozwiniętym menu.
- Rozdziały z rycinami, np. PER-09 (lokalny podgląd nie miał dostępu do bazy).
- Prawdziwe konto: zakończenie rozdziału, „Czytaj dalej”, postęp, darmowy podgląd, baner kolosa.
- Udane odświeżenie wygasłych adresów nagrań (lokalnie sprawdzona tylko odmowa).

## Otwarte

- Skan celów zdań jako stała kontrola po nagraniu (był jednorazowym skryptem).
- Reguła „nie nagrywać Sprawdź się” dla nowych rozdziałów.
- Powtórzone legendy schematów (np. GTR w PER-09): trzeba odróżnić powtórkę od listy z nową treścią.
- Nagrania offline, czytanie po jednej sekcji i waga strony (po pomiarze na prawdziwym telefonie).

## Lokalny podgląd czytnika bez produkcji

Tymczasowa strona `/dev` (niecommitowana) z rozdziałem z `content/`, prawdziwymi komponentami, cichym WAV i czasami zdań policzonymi z tekstu. Wystarczą fikcyjne `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9` i dowolny klucz anon. Nie otworzy rozdziałów z rycinami z bazy. Liczba zdań (616, 399, 796) była taka jak na produkcji. Po edycji plików trzeba załadować stronę od nowa: hot reload daje fałszywe błędy hydracji i stary CSS.
