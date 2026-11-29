# Strony internetowe ZENIT: wytyczne budowy

Wersja 1.0 · 26 listopada 2026. Dla ludzi i agentów AI, którzy budują strony i aplikacje webowe rodziny ZENIT: stronę i rezerwację zenit.stomatologia, portal pacjenta, landing i wizytówki Kursu na LDEK / LDEW, stronę ZENIT LABS, Crux i każdy następny produkt.

Wzorcem wykonania jest **Kurs na LDEK** (kursnaldek.pl): to produkt, w którym marka jest w pełni wdrożona w kodzie, z tokenami, strażnikiem marki w CI i policzonym kontrastem. Ten plik opisuje, jak to powtórzyć w innym produkcie, i mówi wprost, czego z Kursu na LDEK **nie** kopiować, bo to wyjątki tego jednego produktu.

## 0. Najkrótsza wersja

1. Najpierw ustal, **którą markę budujesz** (sekcja 1). Od tego zależy znak, zapis nazwy, forma zwracania się do odbiorcy i to, czy warstwa produktu dokłada coś do tokenów.
2. Kolory, odstępy, zaokrąglenia i krój bierzesz **wyłącznie z tokenów** (`../tokeny/tokens.css`). Każdy HEX w komponencie to błąd.
3. Krój: **Hanken Grotesk** 400–800 z plików lokalnych (`../font/`), zapas Arial, liczby `tabular-nums`. Żadnych innych krojów.
4. Kość jako tło, białe karty z linią 1 px w kolorze mgły, butelka w nawigacji i sekcjach „nocnych”, zieleń zenitu w jedynym pełnym przycisku na ekranie.
5. **Bursztyn #E9A53A to słońce.** Wolno go użyć tylko: w znaku, w kropce nazwy („zenit.”, „crux.”), we wskaźniku „teraz” / „tu jesteś” (linia 2 px) i w obwódce fokusu. Nigdy tło, tekst, seria danych ani „ważne”.
6. **Znaki i ryciny tylko z plików** w `Materialy marki/`. Nigdy nie składasz logo fontem, nie rysujesz go z opisu i nie generujesz.
7. Copy po polsku, krótko, konkretnie, liczbami. Bez wykrzykników, emoji, „Ups” i konstrukcji „to nie X, tylko Y”.
8. Każda strona przechodzi listę kontrolną z sekcji 13.

## 1. Która marka, gdzie (co jest co)

Rodzina ma jeden system (kolory, krój, model kuleczkowy, zielnik, ton). Każdy produkt ma tylko **własny znak i nazwę**.

| Marka | Czym jest | Kto widzi | Znak | Zapis nazwy | Forma | Pliki znaku |
| --- | --- | --- | --- | --- | --- | --- |
| **zenit.stomatologia** | sieć gabinetów | pacjent | łuk zenitu: 16 kuleczek (zębów szczęki) i bursztynowe słońce | „zenit.stomatologia”, małe litery, kropka bursztynowa | strona i social: **Ty**; gabinet, dokumenty, SMS, telefon: **Pan/Pani** | `../zenit/logo/<układ>/zenit-<układ>-<kolor>.svg`, ikony `../zenit/ikony/` |
| **Crux** | wewnętrzny system sieci | **tylko personel**, pacjent nigdy | Krzyż Południa: 5 gwiazd, Ginan w bursztynie | „crux.” | bezosobowo („Zapisano wizytę”) | `../crux/logo/`, `../crux/ikony/`, geometria `Crux - dla tworcow aplikacji/geometria/crux-geometria.json` |
| **Kurs na LDEK** (i LDEW, LEK, LEW) | platforma do nauki na egzaminy | studenci, lekarze dentyści | tarcza z wyciętym zębem i bursztynowym słońcem | „Kurs na LDEK”, zawsze wielkie K; nigdy „kurs na LDEK”, „KURS NA LDEK”, „KursNaLDEK” | **Ty** | paczka `Kurs na LDEK Brandbook/2 - Kurs duża litera/kurs-na-ldek-marka-1.0.zip` (znak, układy, rodzina, ikony) |
| **ZENIT LABS** | firma, producent produktów | partnerzy, inwestorzy, uczelnie | kolba kulowa w tarczy, słońce w szyjce | „zenit.labs” (w układach) / ZENIT LABS w tekście | „my”, bezosobowo | `../zenit-labs/logo/`, `../zenit-labs/ikony/`, geometria `../zenit-labs/geometria.json` |

Zasady rozdziału:

- **Pacjent nigdy nie widzi marki Crux.** Strona, rezerwacja, portal, SMS, PDF i każdy wydruk dla pacjenta noszą znak zenit.stomatologia.
- **ZENIT LABS nie pojawia się w Crux ani na stronie gabinetów.** Na stronach produktów (Kurs na LDEK) może stać w stopce jako wydawca.
- Kolor napisu w rodzinie Kursu: **LDEK i LEK na butelce, LDEW i LEW na zieleni zenitu**.
- Stara strona `/studio` w repo Kursu na LDEK (granat #000216 i złoto) to **nieaktualna** wizytówka ZENIT LABS. Nie bierz z niej ani palety, ani układu.

## 2. Hierarchia źródeł (co wygrywa)

Czytaj w tej kolejności. Przy sprzeczności wygrywa wyższy punkt dla danego produktu.

1. **Crux:** `crux/docs/06-design-system.md` wygrywa ze wszystkim poniżej. Rozbieżności idą do jego sekcji 8.
2. **Kurs na LDEK:** kod w repo `miuoshk/KursNaLDEK` (`app/globals.css`, `scripts/themes/light.mjs`, `docs/rebranding.md`) i system projektowy „Kurs na LDEK” na claude.ai (https://claude.ai/artifact/88fehjM845vW114RJwz3nJ). Wyjątki produktu: sekcja 12 niżej.
3. **Cała rodzina:** `../GUIDELINE-APLIKACJI.md` (zasady aplikacji i wykresów), `../tokeny/tokens.css` (wartości), `../brandbook/zenit-brandbook-1.1.pdf` (znak), `../ryciny-kohler/ZIELNIK.md` (rośliny i ich role).
4. **Ten plik:** jak z tego zbudować stronę. Nie wprowadza nowych wartości. Gdy coś tu przeczy plikom z punktu 3, rację ma punkt 3, a ten plik trzeba poprawić.

Brakuje tokena albo zasady: **zatrzymaj się** i zaproponuj go w `../tokeny/tokens.css` i w tym pliku. Nie wymyślaj wartości w kodzie strony.

## 3. Tokeny

### 3.1 Wspólne dla rodziny

Plik `../tokeny/tokens.css` kopiujesz **bez zmian** do projektu (np. `public/brand/tokens.css` albo `packages/ui/brand/tokens.css`). Tailwind v4: `../tokeny/zenit-theme.tailwind.css` (`@theme`). Figma i narzędzia: `tokens.json`, Adobe: `zenit-paleta.ase`.

| Token | Wartość | Na stronie |
| --- | --- | --- |
| `--zenit-kosc` | #F7F3E8 | tło strony |
| `--zenit-butelka` | #173A2A | tekst główny, nawigacja, sekcje nocne, stopka |
| `--zenit-zielen` | #2F5A33 | jedyny pełny przycisk akcji, linki, pełne kuleczki |
| `--zenit-krem` | #EFE4C6 | tekst i ikony na butelce i zieleni, przycisk na ciemnym tle |
| `--zenit-las` | #4A6E52 | tekst drugi (lead, opisy) na kości i bieli |
| `--zenit-mech` | #5E7F6A | rycina na jasnym tle; tekst tylko ≥ 18 px albo pogrubiony ≥ 14 px |
| `--zenit-patyna` | #87A08F | linia odniesienia, ikony drugorzędne; nie tekst na kości |
| `--zenit-porost` | #AFC2B3 | tekst drugi na butelce, nieaktywne elementy |
| `--zenit-mgla` | #CFDBD1 | linie 1 px, obramowania kart, puste kuleczki |
| `--zenit-szron` | #E4ECE5 | tło zaznaczenia, wyróżnionej karty |
| `--zenit-bez` | #EDE6D6 | kafle z liczbami |
| `--zenit-bursztyn` | #E9A53A | tylko słońce, kropka nazwy, „teraz”, fokus |
| `--zenit-cegla` | #B8442E | tylko cień numeru gabinetu na ciemnym tle |
| `--surface-card` | #FFFFFF | karty |
| `--text-muted` | #6B7F70 | metadane, podpisy |
| `--radius-pole` / `-input` / `-karta` / `-pelne` | 8 / 14 / 22 / 999 px | bloki i chipy / pola / karty / przyciski i pigułki |
| `--space-*` | 4, 8, 12, 16, 24, 32, 48, 64 | jedyne dozwolone odstępy w komponentach |

Pary kontrastu gwarantowane przez tokeny: butelka na kości 11,3:1, zieleń na kości 7,2:1, krem na zieleni 6,3:1, krem na butelce 9,9:1. Bursztyn na kości ma 1,9:1, więc **nigdy** nie niesie informacji sam.

Statusy (zawsze ze słowem i ikoną): `dobrze`, `uwaga`, `poważne`, `krytyczne` (`--status-*` i `--status-*-tlo`). Kolornik usług Z1–Z+ (`--kolornik-*`) i kolory danych gabinetów (`--dane-gabinet-01…04`) mają stałe znaczenie: patrz `../GUIDELINE-APLIKACJI.md`, sekcje 4–6.

### 3.2 Warstwa produktu

Produkt może dołożyć **role semantyczne** nad tokenami rodziny, ale nie nowe kolory marki. Wzór: Kurs na LDEK ma 69 ról (`surface-app`, `surface-card`, `primary`, `action`, `action-text`, `here`, `zenith`…) w jasnym i ciemnym motywie. Plik `kurs-na-ldek/tokens-kurs-na-ldek.css` w tym folderze to ich kopia z kodu (26.11.2026) do stron i materiałów Kursu. Każdy inny produkt zaczyna od `tokens.css` rodziny i dokłada role dopiero wtedy, gdy ich potrzebuje.

Zasada nazewnictwa: komponent mówi, **czym** coś jest (`action`, `surface-card`, `text-muted`), nigdy jakiego jest koloru (`green`, `gold`).

## 4. Typografia strony

Hanken Grotesk, jeden plik zmienny (`HankenGrotesk-VariableFont_wght.ttf`, do weba przekonwertuj na `woff2`) albo statyczne 400/500/600/700/800. `font-display: swap`, `preload` dla pliku używanego w pierwszym ekranie. Cyrylica (wersje uk/ru): Onest za Hankenem w stosie przez `unicode-range`, tak jak w Kursie na LDEK.

Skala marki dla stron publicznych:

| Stopień | Rozmiar / interlinia, waga, światło | Na stronie |
| --- | --- | --- |
| Display | 88 / 0,98, 800, −0,05 em | H1 hero; płynnie: `clamp(44px, 6.4vw, 88px)` |
| H1 | 56 / 1,02, 800, −0,045 em | nagłówek sekcji; płynnie `clamp(34px, 4.4vw, 56px)` |
| H2 | 36, 800 | podsekcja |
| H3 | 22 / 1,2, 800, −0,02 em | tytuł kafla i karty |
| Lead | 20 / 1,5, 400 | pod nagłówkiem, kolor `las`, max 38 em |
| Tekst | 16–17 / 1,55, 400 | treść strony |
| Etykieta | 12 / 1,4, 700, wersaliki, +0,16 em | nad nagłówkiem sekcji, kolor `text-muted` |
| Podpis | 13 / 1,45, 400 | podpis ryciny i zdjęcia, kolor `text-muted` |

W aplikacjach (panel, portal, Crux) obowiązuje skala aplikacji z `../GUIDELINE-APLIKACJI.md` (tytuł 28/32, sekcja 18/24, tekst 14/20, etykieta 11/14 wersaliki +0,12 em).

Zasady:

- Nagłówki ciasne, bez kropki na końcu, `text-wrap: balance`. Akapity `text-wrap: pretty`.
- Wyróżniasz wagą, bez kursywy i bez podkreśleń poza linkami.
- Po jednoliterowych spójnikach i przyimkach (a, i, o, u, w, z) twarda spacja (`&nbsp;`).
- Pola formularzy mają co najmniej 16 px, bo iOS przybliża mniejsze.
- Formaty: `1 234,50 zł` (spacja niełamliwa), `82%`, `14 lutego 2027` w zdaniu, `14.02.2027` w tabeli, `10:30`.

## 5. Układ strony publicznej (wzór: landing kursnaldek.pl)

**Siatka i rytm**

- Treść do 1240 px szerokości, boczny margines 32 px (na telefonie 20–24 px). Nawigacja do 1400 px.
- Sekcja: pionowy padding `clamp(96px, 12vw, 168px)`. Sekcje przeplatają kość, biel i `#F1ECDD` (wgłębienie). Jedna, najwyżej dwie sekcje „nocne” na butelce z kremowym tekstem.
- Nagłówek sekcji: siatka dwóch kolumn `minmax(0,1.1fr) minmax(0,1fr)`, przerwa 48 px, wyrównanie do dołu. Po lewej etykieta i nagłówek, po prawej lead. 64 px do treści. Na telefonie jedna kolumna, przerwa 20 px.

**Nawigacja**

- Przyklejona u góry, 72 px wysokości. Logo 32–40 px wysokości (zenit: `zenit-poziomy-*`, Kurs: układ poziomy), linki 15 px / 600 w pigułkach 44 px, po prawej jeden przycisk akcji.
- Nad ciemnym hero: przezroczysta, logo i tekst w kremie. Nad jasną sekcją: tło kość z kryciem 0,96 i dolna linia 1 px w kolorze mgły. Nad sekcją nocną: butelka 0,96, logo kremowe.
- Poniżej 900 px linki chowają się, zostaje logo, „Zaloguj” i przycisk.

**Hero**

- zenit.stomatologia, **kierunek A „Zieleń”** (domyślny): ciemny hero w butelce, układ łukowy `zenit-lukowy-krem.svg` (od 200 px szerokości), numery gabinetów, półłuk (`../zenit/motyw-polluk/`) wychodzący zza krawędzi. **Kierunek B „Kość”**: jasny, z ryciną z zielnika.
- Kurs na LDEK: butelka z kaflem wzoru z rycin, nagłówek Display w kremie, lead, jeden pełny przycisk (krem z tekstem butelki) i jeden link tekstowy.
- Nagłówek hero to jedno zdanie z konkretem („Nauka zaczyna się od dobrego pytania”). Pod spodem nic, co krzyczy: bez liczników, odznak i „zaufali nam”.

**Kafle i karty**

- Białe, linia 1 px mgły, zaokrąglenie 22 px, padding 22–24 px, tytuł H3. Bez cieni. Siatka 3 kolumny na komputerze, 1 na telefonie, przerwa 16–20 px.
- Kafel z liczbą: tło beż, liczba 32 / 800 tabular, etykieta nad nią.

**Przyciski**

- Pigułka (pełne zaokrąglenie), wysokość 48 px na stronie (44 px minimum), 16 px / 700, ikona strzałki 18 px po tekście.
- Na jasnym: zieleń z kremem, hover butelka. Na ciemnym: krem z butelką. Drugorzędny: obrys w kolorze tekstu albo link z podkreśleniem (`text-underline-offset: 5px`, grubość 1 px).
- Jeden pełny przycisk na sekcję i jeden „główny” w całym pierwszym ekranie.

**FAQ i stopka**

- FAQ do 860 px szerokości, pytania jako `<details>`, bez akordeonów z animacją wysokości.
- Stopka na butelce: logo, linki prawne (regulamin, polityka prywatności), kontakt, 14 px w porostcie, linia 1 px nad stopką. W stopce produktu może stać „ZENIT LABS” jako wydawca.

**Rezerwacja online (zenit.stomatologia)**: jasny ekran z ryciną szałwii, najwyżej 4 kroki, cena i czas wizyty widoczne przed potwierdzeniem, formularz z etykietą nad polem i błędem przy polu z informacją, co zrobić.

## 6. Znaki, ryciny, zdjęcia

**Znak**

- Zawsze SVG z pliku (`<img>` z `alt` albo komponent inline). Kolor pliku do tła: `zielen` na jasnym, `krem` na butelce i zieleni. `czarny` i `bialy` tylko tam, gdzie technologia nie pozwala na kolor.
- zenit według rozmiaru: znak pełny (16 kuleczek) od 64 px, kompakt (8) 24–64 px, mikro (6) 16–24 px. Kurs na LDEK: poniżej 120 px szerokości sama tarcza.
- Pole ochronne: średnica słońca z każdej strony.
- Bez cieni, poświaty, gradientów, konturu, obrotu, rozciągnięcia i zmiany koloru kuleczek. Jedyna dozwolona animacja znaku: wejście kuleczek od ósemki do jedynki, słońce na końcu, ≤ 600 ms, wyłączona przy `prefers-reduced-motion`.

**Ryciny**

- Zielnik Köhlera (`../ryciny-kohler/svg/`, `fill="currentColor"`): kolor nadaje CSS. **Mech na jasnym, krem na butelce i zieleni.** Jeden kolor na rycinę.
- Ryciny anatomiczne i stomatologiczne (folder `RYCINKI FINAL/`, tablice Black, Gray, Sobotta): tak samo, jako maska albo `currentColor` w kolorze tokenu.
- Rycina wyłania się z tła bez widocznej krawędzi (maska radialna albo zanik do krawędzi sekcji), stoi po prawej, częściowo za krawędzią. Nigdy pod liczbami ani wykresami.
- Role roślin są stałe (`ZIELNIK.md`): szałwia = logowanie i rezerwacja, mięta = pusty terminarz, kolornik Z1–Z+ ma swoje rośliny. Nie zamieniaj ich dowolnie.
- Podpis ryciny: najpierw co pokazuje (pogrubione), potem źródło (sama książka, bez stron i numerów rycin). Rycina własna bez podpisu źródła.
- Nie generujesz rycin od zera i nie łączysz ryciny z fotografią na jednej płaszczyźnie.

**Zdjęcia (zenit.stomatologia)**: światło dzienne, prawdziwe wnętrza i prawdziwy zespół. Bez stocków, otwartych ust, zdjęć „przed i po”, różowych ścian i odzieży. Placeholderem nie jest zdjęcie obcej osoby, tylko pusty stan z ryciną.

## 7. Model kuleczkowy na stronie

Kuleczka to ząb ze znaku. Gdy liczba ma naturalne „100%” albo da się ją policzyć, pokaż ją kuleczkami, bo wtedy grafika jest częścią marki.

- **Łuk 16 kuleczek**: jedna ważna wartość procentowa. Geometria z `Crux - dla tworcow aplikacji/geometria/luk-geometria.json`, nigdy na oko. Słońce nad jedynkami tylko przy 16/16.
- **Siatka kuleczek 10 × N**: udział („37 z 50”). Zastępuje wykres kołowy.
- **Kalendarz kuleczek**: rytm w czasie.
- **Sparkline z kropką końcową**: trend w kaflu.
- Wzorce: `../wykresy-przyklady/*.svg`. Wykresy klasyczne według `../GUIDELINE-APLIKACJI.md`, sekcja 6: jedna oś Y, linie 2 px, legenda przy ≥ 2 seriach, przełącznik „Wykres | Tabela”. Bez wykresów kołowych, 3D, gradientów i bursztynu w danych.

## 8. Ruch i wydajność

- Przejścia 120–200 ms `ease-out` (krzywa strony: `cubic-bezier(.22,.61,.36,1)`). Bez sprężyn, odbić, konfetti i animowanego wchodzenia wykresów. Wejście elementu przy przewijaniu: zanik i 8–14 px w górę, raz.
- `prefers-reduced-motion`: zostaje tylko zmiana krycia. Scena sterowana przewijaniem ma wersję statyczną.
- Lekcje z landingu Kursu na LDEK:
  - animowana rycina = gotowy WebP, nie maska SVG przeliczana w każdej klatce;
  - szum i faktura = kafel PNG/WebP, nie filtr `feTurbulence`;
  - duże miękkie cienie = osobna statyczna warstwa;
  - element skalowany animacją budujesz w docelowym rozmiarze i zmniejszasz, nie powiększasz (ostrość tekstu);
  - postęp przewijania wygładzasz bezwładnością, nie mapujesz 1:1;
  - Safari na iPhonie barwi pasek narzędzi kolorem tła `body` i `theme-color`: tło `main` trzymaj osobno od `body`, a zmianę koloru sprawdzaj na prawdziwym iPhonie albo w podglądzie Vercela, zanim uznasz ją za gotową.
- Obrazy WebP z `srcset`, ryciny ładowane leniwie poza pierwszym ekranem, `preload` tylko dla fontu i obrazu pierwszego ekranu. LCP < 2,5 s na telefonie.

## 9. Treść i copy

- Krótkie zdania, czas teraźniejszy, konkret. Liczby cyframi i takie, które da się sprawdzić w prawdziwym produkcie. Cenę podajesz wprost.
- Tytuł sekcji mówi coś konkretnego („33 sesje LDEK z lat 2008–2026”, „Profil mówi, co powtórzyć jutro”), nie ogólnik.
- Bez wykrzykników, emoji, „Ups”, myślników wtrąceń co zdanie i dwukropków z puentą.
- Zakazane konstrukcje: „to nie X, tylko Y”, „X, a nie Y”, „nie X, lecz Y”, trójki przymiotników.
- Zakazane słowa: innowacyjny, rewolucyjny, przełomowy, lider, kompleksowo, najwyższa jakość, odkryj, już dziś, „warto zauważyć”; w zenit.stomatologia także: bezbolesne, uśmiech marzeń, hollywoodzki.
- Słownik zenit.stomatologia: gabinet (nie klinika), lekarz dentysta (nie stomatolog w UI, nie doktor), higienizacja (nie scaling), leczenie kanałowe (nie endo, kanałówka), plan leczenia (nie oferta, kosztorys), wizyta (nie zabieg, gdy chodzi o termin), pacjent (nie klient).
- Gabinety zawsze „01 Nowodworska”, „02 Białowieska”: numer dwucyfrowy przed nazwą, nigdy „nr 1”, „#1”, „Gabinet 1”.
- Kurs na LDEK: nie obiecujesz zdania egzaminu, obiecujesz kontrolę nad przygotowaniem; „seria dni”, nie „streak”; „podręcznik” to tylko nasz podręcznik.
- Strona na Ty; dokumenty, SMS i komunikaty z gabinetu do pacjenta na Pan/Pani; interfejs personelu bezosobowo.

## 10. Technika i SEO

- `<html lang="pl">`, `meta viewport`, `meta description` z liczbami (150–160 znaków), `link rel="canonical"`.
- Open Graph i Twitter: tytuł w formacie „Nazwa · co to jest”, opis jak `description`, obraz 1200 × 630 w kolorach marki (Kurs: `og-image.png` z paczki marki).
- `theme-color`: kolor tła pierwszego ekranu (butelka #173A2A dla ciemnego hero).
- Favicony: `favicon.svg` (przełącza się z motywem przeglądarki), `favicon.ico` 16/32/48, `apple-touch-icon.png`, `site.webmanifest` z folderu ikon danej marki.
- `sitemap.xml` ze stronami publicznymi (także cennik), `robots.txt` blokuje panel aplikacji. Strona w Google Search Console (weryfikacja rekordem TXT w DNS).
- Domena dodatkowa (np. kursnaldew.pl) przekierowuje albo ma własną wizytówkę, nigdy kopię strony.
- Formularze: zgody RODO przy polu, nie w regulaminie; zapis nieudanego formularza nie czyści pól.

## 11. Dostępność (bez wyjątków)

- WCAG 2.2 AA: tekst ≥ 4,5:1, duży tekst, ikony, obrysy pól i fokus ≥ 3:1, w każdym motywie.
- Fokus: obwódka 2 px w bursztynie z odstępem 2 px w kolorze tła, zawsze widoczna przy klawiaturze. Na jasnym tle obwódkę wzmacnia ciemniejszy odcień (Kurs na LDEK: #B06A10), bo sam bursztyn ma 1,9:1.
- Cele dotyku ≥ 44 px. Link „Przejdź do treści” na początku strony.
- Informacji nie niesie sam kolor. Każdy wykres ma tabelę i opis.
- Strona działa z klawiatury, `Esc` zamyka okna, kolejność fokusu jest logiczna.

## 12. Wyjątki Kursu na LDEK (nie kopiować do innych produktów)

Kurs na LDEK jest wzorcem wykonania, ale ma kilka świadomych decyzji produktowych, które **nie** obowiązują reszty rodziny:

| Element | Rodzina (zenit 1.2) | Kurs na LDEK |
| --- | --- | --- |
| Zaokrąglenie przycisku w aplikacji | pełne (999 px) | 28 px: zawinięty tekst dostaje miękkie rogi zamiast owalu (landing ma pełne) |
| Pola | 8 (pola, bloki), 14 (inputy) | 14 dla wszystkich pól |
| Ciemny motyw | tło #10221A, karta #173126 | „szałwia na butelce”: tło #173A2A, karta #204A37, akcja porost #AFC2B3 |
| Tekst przyciszony | #6B7F70 | #56695B |
| Fokus na jasnym | bursztyn | #B06A10 (kontrast) |
| Ryciny na ciemnym | krem | patyna #87A08F |
| Ruch | 120–200 ms | 200–300 ms |
| Przycisk „usuń” | czerwony tekst na bieli | pełne czerwone tło (do wyrównania) |
| Statusy | dobrze / uwaga / poważne / krytyczne | ok / błąd / ostrzeżenie |
| Etykieta kafla | 12 / 600, las | 11 / 700 wersaliki, muted |

Budując zenit.stomatologia, Crux albo ZENIT LABS, bierzesz kolumnę „Rodzina”. Wszystko, co tu nie jest wymienione, Kurs na LDEK robi zgodnie z rodziną i możesz kopiować wprost.

## 13. Lista kontrolna przed oddaniem (ludzie i boty)

- [ ] Wiem, którą markę buduję. Znak, zapis nazwy i forma zwracania się (Ty / Pan/Pani / bezosobowo) są zgodne z tabelą w sekcji 1.
- [ ] W kodzie komponentów nie ma HEX-ów, `rgba()`, palety Tailwinda ani odstępów spoza skali. Kolory idą przez tokeny.
- [ ] Jeden krój (Hanken Grotesk z plików lokalnych), liczby `tabular-nums`, polskie formaty.
- [ ] Bursztyn tylko w znaku, kropce nazwy, „teraz” i fokusie.
- [ ] Jeden pełny przycisk akcji na ekran i w pierwszym ekranie strony.
- [ ] Logo i ryciny z plików, właściwa wersja do tła i rozmiaru, pole ochronne zachowane.
- [ ] Wartość z naturalnym „100%” rozważona jako łuk albo siatka kuleczek. Brak wykresów kołowych.
- [ ] Copy przeszło przez sekcję 9: bez zakazanych słów i konstrukcji, liczby sprawdzalne w produkcie.
- [ ] Kontrast AA w każdym motywie, fokus widoczny, cele dotyku 44 px, `prefers-reduced-motion`.
- [ ] Meta, Open Graph, favicony, `sitemap.xml`, `robots.txt`, `lang="pl"`.
- [ ] Sprawdzone na 390 px (telefon), 768 px (iPad) i 1440 px. Zrzuty ekranu dołączone.
- [ ] Zmiany wyglądu sprawdzone na prawdziwym Safari na iPhonie albo w podglądzie, zanim trafią na produkcję.
