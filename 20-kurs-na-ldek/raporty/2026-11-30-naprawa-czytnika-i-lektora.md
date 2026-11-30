# Naprawa czytnika i lektora (30.11.2026)

Kto: Miłosz z Claude Code (konto 2). Podstawa: `2026-11-30-audyt-czytnika-podrecznika.md`. Decyzje w repo aplikacji: `DECYZJE.md` 81–85.

**Stan (noc 30.11.2026):** #349 i #355 (`aac4b1214`) są w `main` i na produkcji. #350 i #353 były najpierw zmergowane tylko do branchy poprzednich PR-ów; weszły do `main` razem z #355. #355 zmergowany po 16/16 zielonych kontroli, drzewo `main` identyczne ze sprawdzonym commitem. **#356** (`d701e141b`) też jest w `main` i na produkcji: 16/16 zielonych kontroli dla `a79d571a8`, pliki w `main` identyczne ze sprawdzoną wersją. Cały stos jest scalony; #358 zamknięty, bo jego poprawka weszła z #355. Miłosz dał zgodę na autonomiczne poprawki i merge tych PR-ów po zielonym CI. Stos:

| PR | Branch | Zakres |
|---|---|---|
| [#349](https://github.com/miuoshk/KursNaLDEK/pull/349) | `podrecznik/reader-lektor` | lektor: podświetlenie, łańcuchy, pomijanie „Sprawdź się”, zamykanie |
| [#350](https://github.com/miuoshk/KursNaLDEK/pull/350) | `podrecznik/reader-bledy` | tryb skupienia, spis w Esencji, „przeczytane”, pasek na tablecie |
| [#353](https://github.com/miuoshk/KursNaLDEK/pull/353) | `podrecznik/reader-nawigacja` | bieżąca sekcja, postęp, zakończenie rozdziału, mały odtwarzacz |
| [#355](https://github.com/miuoshk/KursNaLDEK/pull/355) | `podrecznik/reader-tabele` | tabele na telefonie, przyklejony nagłówek, pełny ekran |
| [#356](https://github.com/miuoshk/KursNaLDEK/pull/356) | `podrecznik/reader-wygoda` | panel „Aa”, zapamiętany odsłuch, zwarty start na telefonie |

~~Zgoda na autonomiczny merge PR-ów z nagraniami nie obejmuje tych PR-ów: to kod czytnika, Miłosz najpierw ogląda zmianę.~~ (dla tych PR-ów zastąpione zgodą Miłosza z nocy 30.11.2026, jednorazowo)

## Lekcja: PR-y w stosie i squash

- **Merge PR-a ze stosu idzie do jego brancha docelowego, a nie do `main`.** Po zmergowaniu dolnego PR-a trzeba najpierw zmienić branch docelowy następnego na `main` (`gh pr edit <nr> --base main`). GitHub sam tego nie zrobił, bo repo nie usuwa branchy po merge.
- Po squashu git nie wie, że zmiany są już w wyższym branchu. Gdy drzewo `main` po squashu jest identyczne z drzewem (branch dolnego PR-a + reszta `main`), można bezpiecznie zrobić `git merge -s ours <squash>`. Zawsze najpierw porównaj drzewa (`git merge-tree --write-tree` i `git rev-parse <commit>^{tree}`).
- `main` nie ma obowiązkowych kontroli, a auto-merge jest wyłączony. GitHub pozwala zmergować PR z czerwonym CI, więc komplet kontroli dla dokładnego commita sprawdza ten, kto merguje.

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

## Sprawdzone na produkcji po #355 (prawdziwe nagrania, głośność 0)

- **Odtwarzacz, BCH-09, komputer:** „następne zdanie” 4/4, „następny akapit” 3/3 i „poprzednie zdanie” 2/2 zgodne z czasem nagrania. Przed poprawką „następne zdanie” było zgodne w 1 z 4 kliknięć, a dźwięk szedł tylko swoim tempem. „×” zamyka odtwarzacz.
- **Czytnik, BCH-09, komputer:** skupienie trzyma akapit co do piksela, spis w Esencji 12/12 (Esencja podmieniona tylko w DOM), postęp, zakończenie z prawdziwymi słabymi sekcjami i następnym rozdziałem, nowe układy tabel.
- **Telefon 375×812 (emulacja), BCH-08 (eleven_v4):** odtwarzacz 64 px, z paskiem 120 px, panele się nie nakładają, strona nie przewija się w bok.
- W logach wdrożenia #355 nie było błędów (sprawdzone tuż po wdrożeniu).
- Nadal niesprawdzone na prawdziwych urządzeniach: przeskoki przez „Sprawdź się” w ZAC-13 (też przy zgaszonym ekranie), Safari, iPad.

## Sprawdzone na produkcji po #356 (BCH-09, prawdziwe nagranie, głośność 0)

- **Panel „Aa”** (okno 1024 px): tekst 17 → 19 → 17 px, zapis na urządzeniu, panel się zamyka. Odstępów i szerokości na produkcji nie przełączano.
- **Odtwarzacz:** dźwięk przeskoczył we wszystkich 7 kliknięciach (4 × następne zdanie, 2 × następny akapit, 1 × poprzednie zdanie); „×” zamyka.
- **Miejsce odsłuchu** po odświeżeniu: „Wróć do odsłuchu” wznowiło od 42,7 s (zapisane zdanie), w widoku telefonu. Przycisk pojawia się chwilę po załadowaniu strony, bo zapis jest tylko na urządzeniu.
- **Telefon 375×812 (emulacja):** tekst rozdziału zaczyna się na 486 px, odtwarzacz ma 64 px, strona nie przewija się w bok.
- Brak błędów w konsoli i w logach wdrożenia (sprawdzone tuż po wdrożeniu). Zapisy z testu usunięte z przeglądarki.
- Niesprawdzone: udane odświeżenie wygasłego linku do nagrania (przetestowana tylko odmowa).

## Poprawki po obejrzeniu przez Miłosza

- **Przycisk „dalej” w odtwarzaczu** ruszał samo podświetlenie, a dźwięk zostawał (cofanie działało). `recordingSource` pomijał przewijanie, gdy następne zdanie było tuż po bieżącym, także po kliknięciu. Błąd sprzed #349, odtworzony na produkcji na BCH-09. Teraz bez przewijania przechodzi tylko lektor czytający sam. Test na atrapie nagrania (ZAC-13, komputer i telefon): 34 z 34 kliknięć zgodnych z czasem nagrania, 0 przewinięć przy samodzielnym czytaniu. PR #358 zamknięty, poprawka jest w #355. Lekcja: test odtwarzacza musi sprawdzać `currentTime`, a nie tylko podświetlenie.
- **Czerwone CI:** niestabilny test LCP strony wyników wyszukiwania (#355: 2212, 1952, 940 ms; #358: 1076, 1960, 1536 ms; powtórki przeszły). Teraz mediana z 5 wejść zamiast 3, próg 1500 ms bez zmian.
- **Karty na telefonie** gubiły `role="table"` (722 karty); naprawione. Stary test tabel był sprzeczny z DECYZJE 84; poprawiony.
- **Wszystkie rozdziały na wersji z #355 i #356:** 236 rozdziałów, 4703 tabele, 375 px, bez błędów w konsoli. Tabele 1–2-kolumnowe i karty nie wystają, wszystkie 1283 przewijane mają nieruchomą pierwszą kolumnę.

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

- Długie wzory KaTeX na telefonie (np. BCH-12): nie da się ich przewinąć klawiaturą (axe `scrollable-region-focusable`). Starsza reguła `.katex-display` w `app/globals.css`, nie z tych PR-ów.
- Sesja pytań: `[dropDuplicatesOfCem] permission denied for table questions` na produkcji (494 razy, 252 osoby, od 6.11.2026). Nie ma związku z czytnikiem, karta nowej sesji czeka u Miłosza.

- Skan celów zdań jako stała kontrola po nagraniu (był jednorazowym skryptem).
- Reguła „nie nagrywać Sprawdź się” dla nowych rozdziałów.
- Powtórzone legendy schematów (np. GTR w PER-09): trzeba odróżnić powtórkę od listy z nową treścią.
- Nagrania offline, czytanie po jednej sekcji i waga strony (po pomiarze na prawdziwym telefonie).

## Lokalny podgląd czytnika bez produkcji

Tymczasowa strona `/dev` (niecommitowana) z rozdziałem z `content/`, prawdziwymi komponentami, cichym WAV i czasami zdań policzonymi z tekstu. Wystarczą fikcyjne `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:9` i dowolny klucz anon. Nie otworzy rozdziałów z rycinami z bazy. Liczba zdań (616, 399, 796) była taka jak na produkcji. Po edycji plików trzeba załadować stronę od nowa: hot reload daje fałszywe błędy hydracji i stary CSS.
