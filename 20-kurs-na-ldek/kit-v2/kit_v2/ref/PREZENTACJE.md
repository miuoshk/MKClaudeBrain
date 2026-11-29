# Prezentacje zenit.stomatologia i Crux

Wersja 1.0 · 13 listopada 2026. Dla ludzi i agentów AI, którzy robią prezentacje dla sieci: dla zespołu, wspólników, banku, drukarni, uczelni, pacjentów. Zasady są te same dla PowerPointa, Keynote, Google Slides, PDF-ów i pokazów generowanych przez bota. Źródłem kolorów, kroju i rycin jest ten pakiet marki; prezentacja niczego nie wymyśla od nowa.

Co leży obok: `szablon-zenit-prezentacja.pptx` (PowerPoint: 17 układów i 14 slajdów przykładowych z notatkami), `zrodla-szablonu/` (skrypty, z których szablon powstaje), `przyklady-html/` (16 slajdów decku o Crux w HTML, format pokazów generowanych w Claude), `prompt-dla-bota.md` (gotowy prompt do wklejenia).

## 1. Najkrótsza wersja

1. Format 16:9, 1920 × 1080 px (PowerPoint: 33,87 × 19,05 cm). Marginesy 128 px z boków, 128 px od góry, 160 px od dołu na stopkę.
2. Jeden krój: Hanken Grotesk. Tytuły 800, tekst 400, etykiety 700 wersalikami z rozstrzeleniem. Najmniejszy tekst na slajdzie: 24 px (PowerPoint: 18 pt). Stopka też 24 px. Dotyczy to także etykiet osi i legendy wykresu.
3. Kolory tylko z palety: kość `#F7F3E8` jako tło slajdów treści, butelka `#173A2A` jako tło okładki, przekładek i zakończenia, zieleń `#2F5A33` na przyciski i wyróżnienia, krem `#EFE4C6` na tekst na ciemnym. Bursztyn `#E9A53A` tylko jako kropka w znaku, punkt „teraz” na osi czasu i jedna kuleczka w łuku. Nigdy jako tło, tekst ani seria danych.
4. Jedna myśl na slajd. Tytuł to zdanie, które mówi, co widać: „Obłożenie foteli rośnie w 01, stoi w 02”. Sama nazwa tematu („Obłożenie”) zostaje w etykiecie sekcji.
5. Rycina z zielnika tylko na okładce, przekładkach i zakończeniu, w jednym kolorze, po prawej, częściowo za krawędzią. Nigdy obok wykresu, tabeli ani liczb.
6. Wykresy po naszemu: jedna oś, linie 2 px, kolory gabinetów stałe (01 zielony, 02 niebieski), zero wykresów kołowych, 3D i gradientów. Udziały i procenty pokazujemy kuleczkami.
7. Bez wykrzykników, emoji, clipartów, zdjęć stockowych, „Dziękuję za uwagę”. Zakończenie to zdanie i kontakt.
8. Marka: pokazy o sieci i dla pacjentów noszą znak zenit; pokazy o systemie i dla personelu technicznego noszą znak Crux. Nigdy oba na jednym slajdzie poza slajdem o architekturze marki.

## 2. Siatka i wymiary

| Element | Wartość (px na 1920 × 1080) | PowerPoint |
|---|---|---|
| margines lewy i prawy | 128 | 2,26 cm |
| margines górny | 128 | 2,26 cm |
| strefa stopki | od dołu 64 do 160 | 1,13–2,82 cm |
| szerokość treści | 1664 | 29,35 cm |
| odstęp między blokami | 24, 40 lub 48 | 0,42 / 0,71 / 0,85 cm |
| zaokrąglenie kart | 22; mniejszych kafli 14; przycisków i pigułek: pełne | 0,39 / 0,25 cm |
| obramowanie kart | 1 px mgła `#CFDBD1`, bez cieni | 0,75 pt |
| kolumny | 2 kolumny: 820 + 820; 3 kolumny: 533 × 3; układ 1040 + 584 dla treści z boczną kartą | gap 24 |

Nie używamy cieni, gradientów ani obrazków w tle. Jedyny element za krawędzią to rycina na ciemnych slajdach.

PowerPoint: wymiary z tej tabeli przeliczamy po 1 px = 0,5 pt = 0,176 mm (slajd 33,87 × 19,05 cm). Rozmiary pisma bierzemy z kolumny pt w sekcji 3, bez przeliczania.

## 3. Typografia

| Rola | Rozmiar | Waga | Interlinia | Uwagi |
|---|---|---|---|---|
| tytuł okładki | 112 px (64 pt) | 800 | 1,0 | tracking −5 px (PowerPoint −2 pt), maks. 2 wiersze |
| podtytuł okładki | 44 px (28 pt) | 400 | 1,25 | porost jasny `#C9D6CB` na butelce, maks. 2 wiersze |
| tytuł przekładki | 128 px (80 pt) | 800 | 0,9 | jedno lub dwa słowa |
| tytuł slajdu | 64 px (40 pt) | 800 | 1,1 | tracking −2 px (PowerPoint −1 pt), maks. 2 wiersze; zdanie z wnioskiem |
| etykieta sekcji | 24 px (18 pt) | 700 | 1,2 | wersaliki, rozstrzelenie 3 px, kolor las `#4A6E52` (na ciemnym: porost `#AFC2B3`); z bursztynową kropką 16 px z lewej, gdy slajd otwiera nowy wątek |
| nagłówek kafla | 28–30 px (20–22 pt) | 800 | 1,15 | maks. 2 wiersze |
| tekst | 24–26 px (18–20 pt) | 400 | 1,3–1,4 | kolor las na jasnym, `#C9D6CB` na ciemnym |
| liczba na kaflu | 56–96 px (42–54 pt) | 800 | 1,0 | tabelaryczne cyfry; jednostka 32 px (24 pt) |
| stopka | 24 px (18 pt) | 400 | 1,2 | las na jasnym, porost na ciemnym |
| cytat lub zasada | 56 px (40 pt) | 800 | 1,15 | krem na butelce |
| zdanie na zakończeniu | 96–112 px (64 pt) | 800 | 1,0 | krem na butelce, maks. 2 wiersze |

Kolumna pt dotyczy PowerPointa. Tekst ma tam 18 pt, czyli względem slajdu półtora raza więcej niż 24 px na płótnie 1920 px, bo pokaz z PowerPointa częściej leci z rzutnika; tytuły są przeliczone tak, żeby zdanie-tytuł mieściło się w dwóch wierszach. Wagi w PowerPoincie: „Hanken Grotesk” (400; pogrubienie daje 700), „Hanken Grotesk SemiBold” (600), „Hanken Grotesk ExtraBold” (800); pliki w `../font/`.

Zasady składu: polskie cudzysłowy „ ”, półpauza z odstępami w zakresach (9–13 listopada), spacja niełamliwa przed jednoliterowymi spójnikami, kwoty `1 234,50 zł`, procenty `82%`, daty `14 lutego 2027` w tekście i `14.02.2027` w tabelach, godziny `10:30`. Nagłówki bez kropki na końcu. Nie piszemy całych zdań wersalikami.

## 4. Kolory na slajdach

| Slajd | Tło | Tekst główny | Tekst drugorzędny | Karty |
|---|---|---|---|---|
| okładka, przekładka, zakończenie | butelka `#173A2A` | krem `#EFE4C6` | porost `#AFC2B3`, `#C9D6CB` | `#1E4634` z obramowaniem `#2A4A3A` |
| treść | kość `#F7F3E8` | butelka `#173A2A` | las `#4A6E52` | biel `#FFFFFF` z obramowaniem mgła `#CFDBD1`; wyróżniona karta szron `#E4ECE5`; ciemna karta butelka |
| tabela | kość | butelka | las | nagłówek szron `#E4ECE5`, wiersz wyróżniony `#FDF3E0` lub `#FBF8F0`, linie `#E2E6DE` |

Kolory danych: gabinet 01 `#2F7D45`, 02 `#3A76AC`, 03 `#C98422`, 04 `#A3533B`; skala jednej miary od szronu `#E4ECE5` przez mgłę `#CFDBD1`, porost `#AFC2B3`, patynę `#87A08F`, mech `#5E7F6A`, zieleń `#2F5A33` do butelki `#173A2A`. Statusy: dobrze (zieleń z ikoną i słowem), uwaga (bursztynowy tylko w ikonie, tekst butelka), krytyczne (cegła `#B8442E` w ikonie i słowie). Kolornik usług Z1–Z+ jako tła pigułek: `#F6F1E1`, `#EFE4C6`, `#E6D6AE`, `#D9C595`, `#C9B37F`, `#E4ECE5`; tekst na nich zawsze w butelce.

## 5. Rodzaje slajdów (układy w szablonie)

| Układ | Kiedy | Co zawiera |
|---|---|---|
| **Okładka** | pierwszy slajd | znak (zenit łukowy w kremie albo crux poziomy; w szablonie dwie odmiany układu), etykieta (rodzaj pokazu · miesiąc rok), tytuł 112, podtytuł 44, rycina za prawą krawędzią (opacity 0,25), stopka z wersją, bez numeru slajdu |
| **Przekładka** | początek części | numer albo słowo-etykieta w bursztynie, tytuł 128, jedno zdanie, rycina w zieleni `#2F5A33` na butelce po prawej, stopka „strony x–y”; odmiany zenit i Crux |
| **Tytuł i tekst** | jedna myśl, 3–5 punktów | etykieta sekcji, tytuł-zdanie, lista lub akapit 26 px na całej szerokości |
| **Tytuł, tekst i karta** | 3–5 punktów plus ramy | to samo w kolumnie 1040 px, obok ciemna karta 584 px z nagłówkiem i krótką listą („bez zmian”, „poza zakresem”) |
| **Kafle** | 4–8 równorzędnych elementów | siatka 2 × 4 albo 4 × 2 białych kart z nagłówkiem 30 i opisem 24 |
| **Dwie kolumny** | porównanie, dziś i po zmianie, dwa warianty | dwie karty 820 px z nagłówkiem i listą; lewa jasna, prawa ciemna lub obie jasne |
| **Tabela** | plan, harmonogram, macierz | nagłówek szron, wiersze 24 px, interlinia 1,25, maks. 7 wierszy i 4 kolumny; dłuższe dzielimy na dwa slajdy |
| **Liczby** | wyniki, KPI | 3–4 kafle z liczbą 72–96 px, jednostką 32 px i opisem 24 px; zmiana jako „▲ 4 pp r/r”; o kolorze decyduje znaczenie zmiany (spadek nieobecności jest zielony) |
| **Wykres** | trend, porównanie gabinetów, udział | jeden wykres na całą szerokość treści albo wykres + karta z wnioskiem; tytuł mówi, co widać; legenda przy ≥ 2 seriach; widok tabeli w notatkach lub w załączniku |
| **Oś czasu** | plan, wydania, kamienie milowe | pasek z kropkami: zrobione zieleń, teraz bursztyn, później porost; etykieta i data pod kropką; maks. 7 punktów |
| **Makieta** | ekran aplikacji, dokument | zrzut lub makieta w ramce 22 px na jasnym tle, tytuł z lewej albo nad; makiety zawsze z danymi przykładowymi |
| **Cytat lub zasada** | jedno zdanie, które ma zostać w głowie | tekst 56 px, 800, krem na butelce, podpis 24 px w poroście; bez rycin i bez ozdobnego cudzysłowu |
| **Zakończenie** | ostatni slajd | zdanie 96–112 px (np. „Spokój. Precyzja. Ciągłość.”), znak, kontakt, rycina za krawędzią; bez „Dziękuję”; odmiany zenit i Crux |

Stopka każdego slajdu poza okładką: z lewej `zenit · temat pokazu` (lub `crux · zenit.stomatologia · temat`), z prawej numer slajdu. Na slajdach z makietą dopisujemy w stopce „makieta · dane przykładowe” albo numer wydania.

## 6. Wykresy i liczby na slajdach

- Forma najpierw, kolor na końcu: wielkość to słupki poziome lub kafel; porównanie gabinetów to wykres kropkowy albo słupki w kolorach gabinetów; zmiana w czasie to linia 2 px; udział to siatka kuleczek (10 × N) albo pasek części; jedna ważna wartość procentowa to łuk obłożenia (16 kuleczek).
- Jedna oś Y. Dwie miary o różnych skalach idą na dwa wykresy.
- Linie i słupki: kolory gabinetów albo skala zieleni. Bursztynu i cegły nie ma w danych.
- Etykiety: legenda przy ≥ 2 seriach, podpis na końcu linii przy ≤ 4 seriach, liczby tylko przy ostatniej, największej i tej, o której mówi tytuł.
- Linia celu szara przerywana „3 3”, podpisana „cel”. Mediana sieci ciągła 1 px w patynie.
- Każdy wykres ma źródło i definicję metryki w notatce prelegenta albo w stopce („obłożenie = minuty wpisów ÷ minuty otwarcia, `docs/11`”).
- Liczb nie zaokrąglamy do efektu: `82%`, `1 234 zł`, `4,1 h`; nie „prawie 100%”.
- Wzorce SVG: `../wykresy-przyklady/`. W PowerPoincie rysujemy kuleczki kształtami koła o średnicy 18–24 px, odstęp równy średnicy.

## 7. Ryciny, znak, zdjęcia

- Rycina: `../ryciny-kohler/svg-zielen/` na butelce (przekładki), `svg-krem/` na butelce w okładce (opacity 0,25) albo `svg-mech/` na kości (tylko slajd „o nas”, bez danych obok). Jedna roślina na slajd, zawsze w całości lub ucięta krawędzią najwyżej w jednej trzeciej. Dobór z `../ryciny-kohler/ZIELNIK.md`: temat pokazu wyznacza roślinę (wydanie Crux ma swoją, usługa ma swoją z kolornika; pokaz ogólny: szałwia).
- Znak: zawsze z pliku (PNG lub SVG z `../zenit/logo/` i `../crux/logo/`). Na okładce zenit w układzie łukowym w kremie 200–260 px szerokości; Crux w układzie poziomym 424 × 160 px. Na slajdach treści znak tylko w stopce tekstowej, bez grafiki. Pole ochronne: średnica słońca.
- Zdjęcia: tylko własne, w dziennym świetle, miejsce i ludzie. Bez stocków, bez zdjęć zębów i bez „przed i po”. Zdjęcie dostaje zaokrąglenie 22 px i nigdy nie leży pod tekstem.
- Makiety ekranów: z `../../crux/manifest/makiety/` albo z kanwy; dane zawsze przykładowe, nazwiska syntetyczne.

## 8. Tekst na slajdach

- Tytuł to wniosek, treść to dowód. Jeśli słuchacz przeczyta same tytuły, ma znać całą historię.
- Maksymalnie 5 punktów i 12 słów w punkcie. Bez zdań podrzędnych w punktach.
- Jedna forma w całym pokazie: do zespołu i wspólników bezosobowo lub „my”; do pacjentów Pan/Pani; na stronie i w social mediach na Ty.
- Słowa z listy zakazanej (`../GUIDELINE-APLIKACJI.md`, sekcja 8) nie wchodzą: kompleksowo, najwyższa jakość, bezbolesne, uśmiech marzeń, hollywoodzki, klinika, klient.
- Bez konstrukcji „to nie X, tylko Y” i „X, nie Y”. Piszemy wprost, czym coś jest. Bez pytań retorycznych w tytułach, bez „Czy wiesz, że”.
- Bez wykrzykników, emoji, ikon z bibliotek, strzałek ozdobnych. Ikona wyłącznie jako znak statusu z podpisem.
- Notatki prelegenta: 2–4 zdania na slajd o tym, co powiedzieć; treść slajdu zostaje na slajdzie. Dane i źródła w notatkach.

## 9. Lista kontrolna przed pokazem

- [ ] Każdy tytuł to zdanie z wnioskiem; żaden slajd nie ma dwóch myśli.
- [ ] Tekst ≥ 24 px (18 pt), stopka 24 px, nic nie wchodzi w marginesy ani na stopkę.
- [ ] Kolory z sekcji 4; bursztyn najwyżej w kropce znaku, punkcie „teraz” i jednej kuleczce.
- [ ] Rycina tylko na okładce, przekładkach i zakończeniu; znak z pliku.
- [ ] Wykresy: jedna oś, legenda, kolory gabinetów, bez kół i 3D; źródło w notatce.
- [ ] Liczby w polskim formacie; daty i wersje aktualne (wydania Crux: 1.0 Krasnodrzew 11.12.2026 itd. z `docs/07`).
- [ ] Nazwy własne poprawne: zenit.stomatologia, Crux, 01 Nowodworska, 02 Białowieska.
- [ ] Zakończenie bez „Dziękuję”; kontakt i wersja w stopce.
- [ ] Eksport do PDF sprawdzony na telefonie: czytelne przy 30% szerokości ekranu.

## 10. Dla agentów AI

Pełny prompt do skopiowania jest w `prompt-dla-bota.md`. W skrócie: bot dostaje temat, odbiorcę, liczbę slajdów i materiał; buduje slajdy wyłącznie z układów z sekcji 5, w kolorach z sekcji 4, w typografii z sekcji 3; bierze znak i ryciny z plików pakietu; każdy wykres przechodzi procedurę z sekcji 6; teksty spełniają sekcję 8 i listę z sekcji 9. Jeśli bot robi pokaz w Claude (artefakt „Slides”), wzorcem jest `przyklady-html/`: każdy slajd to `<section>` 1920 × 1080 ze stylami inline i notatką `<aside>`. Jeśli bot robi PowerPoint, używa wyłącznie układów z `szablon-zenit-prezentacja.pptx`.

## 11. Szablon PowerPoint w praktyce

- Otwórz `szablon-zenit-prezentacja.pptx`, zapisz pod nazwą pokazu, usuń slajdy przykładowe, których nie użyjesz. Nowy slajd: Narzędzia główne → Nowy slajd → wybierz układ po nazwie (Okładka zenit, Przekładka zenit, Tytuł i tekst, Tytuł, tekst i karta, Kafle, Dwie kolumny, Tabela, Liczby, Wykres, Oś czasu, Makieta, Cytat, Zakończenie zenit; dla Crux odmiany Crux).
- Pola na slajdzie mają polskie nazwy (Etykieta sekcji, Tytuł, Treść, Stopka…). Kafle, punkty osi czasu i kuleczki nie są polami: kopiuj je ze slajdów przykładowych 4, 7 i 9.
- Stopka i numer: Wstaw → Nagłówek i stopka → zaznacz Stopka (wpisz `zenit · temat pokazu`) i Numer slajdu → Zastosuj do wszystkich. Okładka numeru nie ma.
- Rycina: Widok → Wzorzec slajdów, zaznacz roślinę na układzie, Formatowanie obrazu → Zmień obraz, wskaż PNG wyrenderowany z `../ryciny-kohler/` (jak w `zrodla-szablonu/README.md`). Jedna roślina na cały pokaz.
- Fonty: zainstaluj pliki statyczne z `../font/` (Regular, Medium, SemiBold, Bold, ExtraBold). Bez nich PowerPoint podstawi Arial.
- Wykres: Wstaw → Wykres w polu układu „Wykres”; kolory serii to gabinety (motyw: Akcent 1–4 = gabinety 01–04), linie 2 pt, jedna oś, legenda na dole.
- Eksport: Plik → Eksportuj → PDF, bez notatek; pokaz z notatkami tylko dla prelegenta.
