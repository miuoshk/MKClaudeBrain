Kurs na LDEK to platforma do nauki na egzaminy stomatologiczne i medyczne (LDEK, LDEW, przedklinika), produkt ZENIT LABS. Marka wygląda jak stary atlas anatomiczny wydany dziś: kość i butelkowa zieleń, jeden krój, ryciny ze starych tablic, bursztyn tylko tam, gdzie coś jest „tu” albo „osiągnięte”. Ten system opisuje markę 1.0 wdrożoną na kursnaldek.pl (aplikacja, panel admina, landing). Buduj z niego każdą nową stronę albo produkt z rodziny ZENIT.

Kolorów, krojów i rozmiarów nie wymyślasz. Bierzesz je z tokenów niżej. Brakuje odcienia: weź najbliższy token i napisz o tym w odpowiedzi.

## Zasady, których nie łamiesz

1. **Kolor przez rolę, nie przez wartość.** W komponencie używasz ról (`surface-card`, `primary`, `action`), nigdy hexa, `white`, `black` ani palety Tailwinda (`red-500`). Kolor zmienia się w jednym miejscu: w tokenach.
2. **Bursztyn (`bursztyn`, role `here`, `zenith`, `sun`, `focus-ring`) ma trzy formy i żadnej więcej:**
   - linia albo obwódka 2 px = „tu jesteś” (aktywna zakładka, bieżące pytanie, dziś, fokus);
   - pełna kropka = zenit (łuk 16/16, osiągnięty cel, ranga);
   - słońce w znaku.

   Nigdy tło, tekst, seria na wykresie ani „ważne”.
3. **Jeden pełny przycisk akcji na ekran** (`Button` primary). Reszta to obrys, tło drugorzędne albo sam tekst.
4. **Jeden krój: Hanken Grotesk**, wagi 400–800. Bez szeryfów, bez DM Sans, bez DM Serif, bez kroju mono.
5. **Skala pisma ma stałe stopnie** (Typografia). Żadnych rozmiarów spoza niej. Nic poniżej 11 px; 11 px tylko etykieta wersalikami (`label`).
6. **Polska typografia.** Po jednoliterowych spójnikach i przyimkach (a, i, o, u, w, z) stoi twarda spacja. Nagłówki mają `text-wrap: balance`, akapity `text-wrap: pretty`.
7. **Status to zawsze słowo albo ikona plus kolor**, nigdy sam kolor.
8. **Płaszczyzny oddziela linia 1 px (`border`), nie cień.**
9. **Zero emoji** w interfejsie, mailach, notatkach i postach.
10. **Znak i napis tylko z plików** (grupa Logos). Nigdy nie składasz napisu fontem i nie rysujesz znaku z opisu.

## Kolor

Dwa motywy. **Jasny jest domyślny** („kość i butelka”), ciemny („szałwia na butelce”) użytkownik wybiera sam albo idzie za systemem. Każda rola ma wartość w obu motywach. Paleta marki (`butelka` … `bursztyn`) jest stała i służy stronom publicznym, okładkom i grafikom. W interfejsie aplikacji sięgasz po role.

**Powierzchnie.** Tło strony `surface-app`, na nim karty `surface-card` z linią `border` 1 px. Pola i wgłębienia `surface-raised`. Jedna wyróżniona karta na ekran: `surface-hero`. Menu boczne i górny pasek: `surface-nav`. Menu boczne aplikacji zostaje ciemne w obu motywach.

**Tekst.** Na `surface-app` i `surface-card`:

- treść: `primary`;
- nagłówki: `ink`;
- opisy: `secondary`;
- metadane i etykiety: `muted`.

Każda z tych par ma co najmniej 4,5:1 w obu motywach.

**Akcja.**

- Przycisk główny: tło `action`, tekst `action-text`.
- Akcja drugorzędna: tło `action-subtle`, tekst `on-action-subtle`.
- Link: `action-fg`.
- Nieodwracalna akcja: tło `danger`, tekst `on-danger`.

W jasnym motywie przycisk główny to `zielen` z tekstem `kosc`. W ciemnym to `porost` z tekstem `butelka`.

**Postęp i dane.**

- Pasek i kuleczki: `progress` na torze `heat-0`.
- Mapa aktywności: od `heat-0` do `heat-4`.
- Wykres jednej miary: skala zieleni (`chart-1`, `chart-2`).
- Wiele serii: kolejne `chart-3` … `chart-8`. Kolor `chart-3` jako tekst to `chart-3-text`.

**Statusy.**

- Dobrze: `status-ok` (ikona i obrys) na tle `status-ok-bg`.
- Błąd: `status-error` na tle `status-error-bg`.
- Ostrzeżenie: `status-warning`.
- Tekst plakietki zostaje w `primary`. Znaczenie niesie ikona.

**Bursztyn na jasnym tle ma 1,91:1**, więc nigdy sam nie niesie informacji. Fokus na jasnym ma osobny, ciemniejszy odcień (`focus-ring`).

Nie używasz gradientów (poza maskami rycin), neonów, fioletu ani niebieskiego jako akcentu marki. Niebieski i fiolet pojawiają się wyłącznie jako dalsze serie wykresów.

## Typografia

Hanken Grotesk, plik zmienny 300–900 (`fonts/hanken-var.woff2`), cyfry tabelaryczne (`font-variant-numeric: tabular-nums`) wszędzie, gdzie liczby stoją pod sobą. Cyrylicę (wersje uk/ru) przejmuje Onest przez `unicode-range`, za Hankenem w stosie.

**Aplikacja i panel admina** (bazowo `html` 16 px, interlinia 1,55):

| Styl | Rozmiar / interlinia, waga | Gdzie |
| --- | --- | --- |
| `display` | 56/56, 800, −0,03 em | jedna dominująca liczba (wynik arkusza) |
| `title` | 28/32, 800 | tytuł ekranu, jeden `h1` |
| `kpi` | 32/36, 800 | liczba w kafelku |
| `question` | 20/30, 600 (telefon `question-sm` 18/27) | treść pytania |
| `section` | 18/24, 800 | `h2`, nagłówek karty |
| `option` | 16/24, 400 | odpowiedzi A–E, stwierdzenia |
| `reading` | 15/22, 400 | wyjaśnienia, notatki, hasła |
| `body` | 14/20, 400 | interfejs |
| `small` | 12,5/16, 500 | metadane, podpisy |
| `label` | 11/14, 700, wersaliki, +0,12 em | eyebrow, nazwy pól |

**Landing i strony publiczne** (bazowo 17 px):

- `landing-display`: hero, `clamp(44px, 6.4vw, 92px)`, 800, −0,05 em, interlinia 0,98.
- `landing-section`: H2, `clamp(34px, 4.4vw, 62px)`.
- `landing-lead`: lead, `clamp(18px, 1.6vw, 21px)` w `secondary`, max 38 em.
- `landing-label`: etykieta nad nagłówkiem, 12 px, +0,16 em, w `muted`.

Nagłówki są ciasne (ujemne rozstrzelenie), tekst luźny. Pola formularzy mają co najmniej 16 px, bo iOS przybliża mniejsze.

## Kształt i przestrzeń

**Promienie.**

- Karty: `radius-card` 22 px.
- Przyciski: `radius-btn` 28 px. Do 56 px wysokości to pełna pigułka, a zawinięty tekst dostaje miękkie rogi zamiast owalu. Nigdy 999 px.
- Plakietki i filtry: `radius-pill`.
- Pola: `radius-field` 14 px. Pole wieloliniowe nigdy nie jest pigułką.
- Ramki treści: `radius-callout` 10 px.

**Odstępy.** Siatka 4 px (`space-*`). Kafel i karta w aplikacji: padding `space-5`. Strona publiczna: treść do `content-max` (1240 px), boczny margines `space-8`, sekcje z pionowym paddingiem `section-y` (`clamp(96px, 12vw, 168px)`). Nagłówek sekcji to siatka dwóch kolumn (tytuł i lead), 48 px przerwy, 64 px do treści. Na telefonie jedna kolumna.

**Cele dotyku.** Co najmniej `touch-min` (44 px). Przycisk `sm` (36 px) tylko w tabelach i gęstych listach. Na dotyku dostaje pole trafienia 44 px.

## Znak i napis

Pliki w grupie **Logos**:

- **Tarcza** (`favicon.svg`). Krąg w kolorze tekstu, w nim wycięty ząb z kanałami korzeni w kolorze tła. Nad zębem bursztynowe słońce (zenit). Na jasnym tle kanały dostają obrys +16 jednostek (kompensacja optyczna), na ciemnym nie.
- **Układ poziomy, napis B1 z wielkim K.** Dwa pliki: `kurs-na-ldek-poziomy-na-jasne.svg` (tarcza i skrót w `butelka`, „Kurs na” w `mech`) i `kurs-na-ldek-poziomy-na-ciemne.svg` (tarcza i skrót w `krem`, „Kurs na” w `patyna`). Napis nigdy nie jest bursztynowy.
- **Poniżej `mark-min` (120 px) szerokości** zostaje sama tarcza.
- **Warianty produktu** mają ten sam układ i inny skrót: LDEK, LDEW, LEK, LEW. Wariant bierzesz z produktu użytkownika. W kodzie aplikacji to `BrandLogo product=…` z krzywych w `brandPaths.ts`.
- **Sam ząb bez tarczy** wolno użyć tylko jako duży element tła, nigdy zamiast logo.

Znak ZENIT LABS (marka matka, osobna paleta granat i złoto) i znaki innych produktów rodziny nie są w tym systemie. Strona innego produktu dostaje własny plik znaku od zespołu. Do tego czasu nazwę piszesz zwykłym tekstem w Hankenie (800) i zaznaczasz brak znaku.

## Ryciny i obrazy

Ilustracje to ryciny ze starych atlasów i zielników w domenie publicznej (Black, Hunter, Sobotta, Tomes, Köhler, atlas gwiazd Cellariusa) oraz własne schematy zespołu.

- **Rycina to maska, a kolor bierze się z tokenu.** Plik SVG jest kształtem, kreskę maluje `rycina-ink` (aplikacja) albo `mech` / `patyna` (landing): `background: var(--rycina-ink); mask: url(rycina.svg) center / contain no-repeat`. Dzięki temu rycina zmienia kolor razem z motywem.
- **Rycina nigdy nie ma widocznej krawędzi.** Wyłania się z tła przez maskę radialną albo zanik do krawędzi sekcji.
- **Płyta pod treścią ma krycie 0,06.** Nigdy nie stoi pod liczbami ani wykresami.
- **Zielnik (Köhler: krasnodrzew, goździkowiec)** pojawia się tylko w pustych stanach, na ekranie logowania i jako dekoracja landingu.
- **Podpis:** najpierw co pokazuje, potem źródło (książka, bez stron i numerów rycin) w `landing-caption` / `small`, kolor `muted`. Rycina bez źródła to materiał własny i idzie bez podpisu źródła. Każda nowa rycina dostaje wpis w bibliografii ilustracji.
- **Tekstury** (grupa Tekstury): papier i płótno na okładce książki na landingu oraz wzór z rycin (`kursnaldek-wzor`) jako kafel w hero. Tło pod wzorem: `wzor-bg`. Kafel kładziesz `background-repeat: repeat`, nigdy `cover`, i nie obniżasz krycia całej sekcji.
- Bez zdjęć stockowych, bez ilustracji 3D, bez obrazów generowanych „w stylu”.

## Ikony

Tylko **Lucide**, kreska 1,5 (aplikacja dziedziczy domyślne 2 w gęstych miejscach), kolor bieżącego tekstu. 20 px w nawigacji, 16 px w tekście i plakietkach (14 px). Ikona przy statusie bierze kolor statusu, tekst obok zostaje w `primary`. Bez emoji, bez kolorowych ikon ilustracyjnych. Dla treści stomatologicznych są własne ikony zębów (zestaw `DentalIcons` w aplikacji), w tej samej kresce.

## Ruch

- Wejście elementu: zanik 200 ms albo wjazd 8 px w górę, 300 ms, `ease-out`. Na landingu krzywa `cubic-bezier(.22,.61,.36,1)`.
- Przycisk po wciśnięciu skaluje się do 0,98.
- Bez odbić i sprężyn, bez ruchu dla ozdoby.
- `prefers-reduced-motion` wyłącza wszystko poza zmianą krycia. Animacje sterowane przewijaniem (książka na landingu) mają wersję statyczną.

## Stany i dostępność

- **Fokus.** Obwódka 2 px w `focus-ring` z odstępem 2 px, po kształcie elementu. Element z fokusem ustawionym programowo (nagłówek, treść pytania) nie dostaje obwódki.
- **Wyłączony element** ma krycie 0,5. Trwająca akcja ma `aria-busy`, a tekst mówi, co się dzieje („Zapisywanie…”).
- **Hover na karcie** to `surface-card-hover`. Hover przycisku bez tła to `overlay` z kryciem 6%.
- **Kontrast.** Tekst co najmniej 4,5:1 na swoim tle w obu motywach. Obrys pola, ikona i fokus co najmniej 3:1 (`border-strong`).
- **Każdy ekran ma pusty stan, stan ładowania i stan błędu.** Pusty stan to emblemat albo ikona, tytuł, jedno zdanie i link do następnego kroku.

## Język i copy

Piszesz po polsku, do użytkownika na Ty, w czasie teraźniejszym, krótkimi zdaniami. Tekst ma brzmieć jak napisany przez człowieka, który zna produkt.

- Konkret zamiast przymiotnika: liczby cyframi („33 sesje LDEK z lat 2008–2026”, „16 kuleczek”), nazwy tego, co naprawdę jest w aplikacji.
- Bez wykrzykników, bez emoji, bez „streak” (jest „seria dni”).
- Nie obiecujesz zdania egzaminu. Obiecujesz kontrolę nad przygotowaniem.
- Zakazane słowa: innowacyjny, rewolucyjny, lider, kompleksowo, już dziś, „warto zauważyć”.
- Zakazane konstrukcje: „to nie X, tylko Y”, trójki przymiotników, myślnik wtrącenia co zdanie, dwukropek z puentą.
- „Podręcznik” znaczy tylko nasz podręcznik. Cudzą książkę nazywasz autorem. Studentowi nie pokazujesz identyfikatorów pytań ani nazwisk wykładowców.
- Przyciski to czasownik i obiekt: „Załóż konto”, „Zacznij sesję”, „Wyślij link resetujący”. Stan trwania kończy się wielokropkiem: „Tworzenie konta…”.

Przykłady z marki:

> Nauka zaczyna się od dobrego pytania.
> Z pytania do hasła, z hasła do rozdziału.
> Profil mówi, co powtórzyć jutro.
> Pierwsze pytanie już czeka.

## Wzorce ekranów

**Aplikacja.**

- **Układ.** Menu boczne `surface-nav` po lewej, ciemne w obu motywach, na dole rycina krasnodrzewu, która znika przy niskim oknie. Górny pasek z tytułem i menu awatara. Treść na `surface-app`.
- **Ekran.** Zaczyna się etykietą (`label`) i tytułem (`title`). Liczby stoją w kafelkach (`StatTile`), postęp to pasek (`MeterBar`) albo łuk 16 zębów (`ArchGauge`).
- **Przedmiot.** Otwiera się dwiema kartami: Pytania i Podręcznik. Jeśli jednej brakuje, od razu wchodzisz w drugą.
- **Sesja pytań.** To tryb skupienia: menu tylko jako nakładka, jedna akcja główna. Werdykt pokazuje plakietka z ikoną.

**Panel admina.** Te same tokeny i krój, gęstszy układ.

- **Pasek.** Grupy Analityka, Treści i Zarządzanie, po kilka kafli z ikoną Lucide i plakietką licznika. Sekcje zwinięte w jeden kafel mają zakładki u góry treści. Okruszki zgadzają się z paskiem („Panel admina › Zarządzanie › Skrzynka”).
- **Tabele.** Nagłówek kolumny to etykieta wersalikami w `muted`. Aktywne sortowanie jest w `primary` ze strzałką. Akcje w wierszu to przyciski `sm`.
- **Wykresy.** Kolory `chart-*`, obok tabela z danymi dla czytników.

**Landing i strony publiczne.**

- **Tło i sekcje.** Tło `kosc`, sekcje przeplatają `kosc`, `surface-card` i `surface-raised`. Sekcje „nocne” (powtórki, finał) idą na `butelka` z tekstem `krem`.
- **Nawigacja.** Przyklejona, 72 px. Nad ciemnym hero jest przezroczysta z kremowym logo, nad jasną sekcją przechodzi w `kosc` z kryciem 0,96 i linią `shadow-hairline`.
- **Hero.** Nagłówek `landing-display`, lead, jeden przycisk główny i jeden tekstowy.
- **Sekcja.** Etykieta, nagłówek `landing-section`, lead, potem treść. Kafle są białe z linią `border` i `radius-card`.
- **Przyciski.** Wysokość `btn-lg`, pigułka:
  - na jasnym: `zielen` z tekstem `krem`;
  - na ciemnym: `krem` z tekstem `butelka`;
  - drugorzędny: obrys w kolorze tekstu.
- **Pokazujesz prawdziwy produkt.** Prawdziwe pytanie z egzaminu, prawdziwy rozdział, prawdziwe liczby z bazy. Bez cennika na wizytówce, bez dat „stan na”.

## Materiały (notatki, podręcznik, PDF)

- **Struktura rozdziału.** Zaczyna się od „W jednym zdaniu”, potem idzie treść z tabelami i ramkami, na końcu „Sprawdź się” z odpowiedziami.
- **Ramka** (`Callout`). Linia 1 px, lewa krawędź 5 px w kolorze rodzaju, `radius-callout`, nad treścią etykieta z ikoną. Rodzaje:
  - Łańcuch: przyczyna i skutek, `progress`;
  - Analogia: neutralna;
  - Zapamiętaj: kropka i krawędź w `zenith`;
  - Pułapka: `status-error`;
  - Uzupełnienie: treść spoza książki bazowej, przerywana linia;
  - Sprawdź się: `ink`;
  - Odpowiedź: zwinięta, otwiera się kliknięciem.
- **Znacznik „ważne / często na egzaminie”.** Pełna kropka ok. 10 px przy tytule, nie litera.
- **Bibliografia** stoi na dole, jest zwinięta i wymienia tylko książkę, bez stron.
- **PDF** wychodzi w wersji jasnej i ciemnej.

## Nowa strona w rodzinie ZENIT (np. zenit stomatologia)

Rodzina dzieli krój, paletę, zasady bursztynu, ryciny i język. Produkt różni się nazwą, znakiem i treścią. Budując nową stronę:

1. **Zacznij od tokenów tego systemu.** Wklej `tokens.css`, ustaw `data-theme="light"` na `<html>` i pisz komponenty tylko na rolach. Strona publiczna bierze paletę marki i style `landing-*`, panel albo aplikacja bierze role i style aplikacji.
2. **Krój:** `fonts/hanken-var.woff2` przez `@font-face`, `font-display: swap`, stos `"Hanken Grotesk", Arial, sans-serif`.
3. **Znak.** Weź plik znaku produktu od zespołu. Kompozycja znaku jest wspólna dla rodziny: tarcza, w niej negatyw specyficzny dla produktu (Kurs na LDEK ma ząb), stała kropka słońca w bursztynie. Nie masz pliku: nazwa tekstem, bez rysowania znaku.
4. **Ryciny.** Weź je z grupy Ryciny albo z biblioteki rycin zespołu, kolorując maską. Nowe ryciny tylko z tablic, których autor nie żyje od ponad 70 lat, albo własne. Ilustracje generowane muszą trzymać się tych samych zasad stylu i mieć znak wodny.
5. **Układ** strony publicznej przenieś z sekcji „Landing i strony publiczne”: kość, sekcje `section-y`, siatka nagłówka, jedna noc na butelce, przyciski pigułki.
6. **Copy** pisz wg „Język i copy”. Nazwy i liczby muszą dać się sprawdzić w prawdziwym produkcie.
7. **Przed oddaniem sprawdź:**
   - kontrast par z „Kolor” w obu motywach;
   - jeden pełny przycisk na ekran;
   - bursztyn tylko w trzech formach;
   - brak hexów w komponentach;
   - cele dotyku 44 px;
   - `prefers-reduced-motion`;
   - widok na telefonie 390 px.

## Prompt dla bota

```
Budujesz w systemie projektowym „Kurs na LDEK” (rodzina ZENIT LABS, marka 1.0).
Przeczytaj README systemu i używaj tylko jego tokenów (tokens.css).
- Krój: Hanken Grotesk 400–800, jedyny. Skala aplikacji: title 28/32 800, section 18/24 800,
  kpi 32/36 800, question 20/30 600, option 16/24, reading 15/22, body 14/20, small 12,5/16,
  label 11/14 700 wersaliki +0,12em. Landing: display clamp(44px,6.4vw,92px) 800 −0,05em.
- Jasny motyw domyślny: tło #F7F3E8 (kość), karta #FFFFFF, tekst #173A2A (butelka),
  tekst drugi #4A6E52, przyciszony #56695B, linia #CFDBD1, akcja #2F5A33 z tekstem #F7F3E8.
  Ciemny: tło #173A2A, karta #204A37, tekst #EFE4C6, akcja #AFC2B3 z tekstem #173A2A.
- Bursztyn #E9A53A tylko jako linia 2 px „tu jesteś”, pełna kropka nagrody i słońce w znaku.
- Jeden pełny przycisk na ekran. Promienie: karta 22, przycisk 28 (pigułka), pole 14.
- Płaszczyzny dzieli linia 1 px, nie cień. Ikony Lucide. Zero emoji, zero gradientów.
- Ryciny z domeny publicznej jako maska w kolorze tokenu, bez widocznej krawędzi.
- Copy po polsku, na Ty, krótko, liczby cyframi, bez wykrzykników, bez „to nie X, tylko Y”,
  bez „innowacyjny/rewolucyjny/kompleksowo”. Twarda spacja po a, i, o, u, w, z.
- Znak tylko z pliku. Brak pliku: nazwa tekstem.
```
