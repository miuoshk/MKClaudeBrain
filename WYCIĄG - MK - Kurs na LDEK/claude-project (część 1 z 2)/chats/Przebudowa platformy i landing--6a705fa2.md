# Przebudowa platformy i landing

## Human

pytanko: robilismy w innych czatach kompleksową przebudowę platformy ostatnio. masz distep?

## Assistant

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__claude_ai__recent_chats]_

Tak, mam dostęp. Widzę nasze wcześniejsze czaty z tego projektu, a do samej platformy mogę wejść bezpośrednio: repo `miuoshk/KursNaLDEK`, produkcyjna baza w Supabase i Vercel. Nie muszę więc polegać na streszczeniach, mogę sprawdzić, co faktycznie jest w kodzie i w bazie.

Z ostatnich ~10 dni w czatach widzę te większe przebudowy:

- **Moduł Podręcznik od zera**, sesje z 16–18.11: schemat bazy, format ZENIT-MD v2, czytnik rozdziałów, ryciny warstwowe, wyszukiwarka, ~180 rozdziałów i ~3900 haseł z fiszkami, rollout na 100%.
- **Nowy układ przedmiotu**, 17–19.11: dwie karty Pytania i Podręcznik, landing podręcznika z łukiem opanowania (16 zębów), paywall z darmowym rozdziałem 01. Było to ~15 PR-ów, ostatnie poprawki pod Safari to #215–217.
- **Nowy landing kursnaldek.pl**, 16.11 (PR #191) plus wzór tła w stylu Warty, 18.11.
- **Reorganizacja anatomii**, 17.11: z 11 działów zrobiło się 17, przeklasyfikowałem 848 pytań i wyczyściłem fantomowe działy z rokiem w nazwie w kilku przedmiotach.
- **Feedback i drobne fixy**, 22–24.11: arkusze CEM przemianowane na „Arkusze LDEK” i udostępnione też w LDEW, ukryta fizjologia na lekarskim (#242), ryciny, przewijanie w panelu admina (#254).
- **Przebudowa panelu admina**, 23.11 (#250): nowy pasek z 13 pozycjami w trzech grupach i Skrzynka.
- **Rejestracja**, 23.11: audyt błędu, przez który od 11.11 nie powstało żadne nowe konto.
- **Audyt i plan ujednolicenia wszystkich podręczników**, 25.11.
- **Wczorajsza sesja ze Skrzynką**: odhaczanie dyskusji, maile do adminów przy zgłoszeniach, zakładka Poczta z info@zenitlabs.pl (#267). Ten PR czekał na Twoje „merguj 267”.

Którą przebudowę masz na myśli? A może chodzi o całość, bo chcesz od niej coś dalej robić? Napisz, co teraz potrzebujesz, to podepnę repo i sprawdzę aktualny stan na mainie.

## Human

głównie to landing, wygląd aplikacji samej w sooe, panelu admina i tak dalej

## Assistant

Podpinam repo i sprawdzam, co z tych trzech obszarów siedzi teraz na mainie.

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__register_repo_root]_

_[Claude used Bash]_

Tak, mam pełen dostęp. Repo jest podpięte z aktualnym mainem, ostatni commit to #265 z wczoraj z 19:39.

**Co jest teraz na mainie**
- **Landing:** `public/landing/index.html`, serwowany pod `/` przez rewrite. To ta wersja z otwierającą się książką z PR #191, plus późniejsze poprawki pod Safari.
- **Wygląd aplikacji:** pulpit, przedmioty (karty Pytania i Podręcznik), podręcznik, sesja, statystyki, osiągnięcia, arkusze, zapisane i ustawienia. Ostatnio doszedł podgląd przed zakupem: wybrany rozdział i 10 pytań w sesji inteligentnej (#252–253).
- **Panel admina:** pytania, podręcznik, lustro, mapa, dyskusje, błędy, CEM, nauka (z wykresem dziennym z #260), odbiorcy, przychód, retencja, jakość, użytkownicy i testy. Do tego Skrzynka z odhaczaniem dyskusji, maile do kadry o zgłoszeniach i „Kopiuj dla Claude” (#260–264).

**Co wisi otwarte**
- **#267 Poczta (info@zenitlabs.pl):** gotowy, czeka na Twoje „merguj 267”.
- **#217 Landing: tło niezależne od koloru body:** poprawka kontrastu po fixie toolbara w Safari. Nadal niezmergowana, więc warto sprawdzić, czy jeszcze jest potrzebna, czy już nieaktualna.
- **#174, #149, #46:** stare PR-y (perio bez scalania, usunięcie kalkulatora, bliźniak pytania). Prawdopodobnie do zamknięcia albo decyzji.

Do bazy w Supabase i do Vercela też mam dostęp, więc mogę sprawdzić zarówno kod, jak i to, co jest na produkcji.

Co robimy? Audyt wyglądu (landing, aplikacja, admin) z listą poprawek, konkretne zmiany, które masz w głowie, czy najpierw sprzątamy otwarte PR-y?

## Human

ahahaha w ogóle nie. właśnie wygląd jest dope. jestesmy chyba bardzo blisko perfekcji. mamy swietne reguły, unifikację typografii, grafiki i tak dalej. po prostu chetnie bym to spisał, że żeby tworząc stronę jakas inna (np. zenitsomatologia) i tak dalej miec szablon i jasne wyznaczniki zeby bot wiedzial jak budowac

## Assistant

Spisuję to jako system projektowy, z którego inny bot może budować kolejne strony. Najpierw wyciągam z repo faktyczne reguły: tokeny, typografię, komponenty, strażników marki i decyzje.

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_types]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-artifacts__list_artifacts]_

_[Claude used mcp__claude-artifacts__list_artifacts]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used mcp__claude-artifacts__describe_type]_

_[Claude used mcp__claude-artifacts__read_file]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `README.md`**

```markdown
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

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__upload_asset]_

_[Claude used mcp__claude-artifacts__upload_asset]_

_[Claude used Bash]_

Now writing the component styles, previews and guidelines.

**Claude created `bundle.css`**

```css
/* Kurs na LDEK — style komponentów do podglądów. Wartości wyłącznie z tokens.css. */
* { box-sizing: border-box; }
body { margin: 0; font-family: var(--font-sans); color: var(--primary); background: var(--surface-app); -webkit-font-smoothing: antialiased; font-synthesis: none; }
.kl-stage { padding: var(--space-6); display: flex; flex-wrap: wrap; gap: var(--space-4); align-items: flex-start; }
.kl-col { display: flex; flex-direction: column; gap: var(--space-3); }
.kl-row { display: flex; flex-wrap: wrap; gap: var(--space-3); align-items: center; }
.kl-num { font-variant-numeric: tabular-nums lining-nums; }
:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
svg.lucide { width: 16px; height: 16px; flex: none; }

/* Etykieta wersalikami (eyebrow) */
.kl-eyebrow { font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin: 0; }

/* Przycisk */
.kl-btn { display: inline-flex; align-items: center; justify-content: center; gap: var(--space-2); min-height: var(--touch-min); padding: 0 var(--space-5); border-radius: var(--radius-btn); border: 1px solid transparent; font: 600 14px/20px var(--font-sans); cursor: pointer; text-decoration: none; transition: filter .2s ease-out, background-color .2s ease-out; }
.kl-btn:active { scale: .98; }
.kl-btn[disabled], .kl-btn[aria-disabled="true"] { opacity: .5; cursor: not-allowed; }
.kl-btn--sm { min-height: var(--btn-sm); padding: 0 14px; font-size: 14px; }
.kl-btn--lg { min-height: var(--btn-lg); padding: 0 var(--space-6); font-size: 16px; line-height: 24px; }
.kl-btn--primary { background: var(--action); color: var(--action-text); }
.kl-btn--primary:hover { filter: brightness(1.1); }
.kl-btn--subtle { background: var(--action-subtle); color: var(--on-action-subtle); }
.kl-btn--subtle:hover { background: var(--action-subtle-hover); }
.kl-btn--secondary { background: var(--surface-card); border-color: var(--border-strong); color: var(--primary); }
.kl-btn--secondary:hover { background: var(--surface-card-hover); }
.kl-btn--outline { background: transparent; border-color: var(--action-subtle-fg); color: var(--action-subtle-fg); }
.kl-btn--ghost { background: transparent; color: var(--action-subtle-fg); }
.kl-btn--ghost:hover, .kl-btn--plain:hover { background: color-mix(in srgb, var(--overlay) 6%, transparent); }
.kl-btn--plain { background: transparent; color: var(--secondary); }
.kl-btn--danger { background: var(--danger); color: var(--on-danger); }
.kl-btn--icon { width: var(--touch-min); padding: 0; }

/* Plakietka: tekst w primary, znaczenie niesie ikona i obrys */
.kl-badge { display: inline-flex; align-items: center; gap: var(--space-1); min-height: 24px; padding: 0 10px; border: 1px solid var(--border-strong); border-radius: var(--radius-pill); font: 600 12.5px/16px var(--font-sans); color: var(--primary); }
.kl-badge svg.lucide { width: 14px; height: 14px; }
.kl-badge--ok { border-color: color-mix(in srgb, var(--status-ok) 60%, transparent); }
.kl-badge--ok svg { color: var(--status-ok); }
.kl-badge--error { border-color: color-mix(in srgb, var(--status-error) 60%, transparent); }
.kl-badge--error svg { color: var(--status-error); }
.kl-badge--accent { border-color: color-mix(in srgb, var(--action-subtle-fg) 60%, transparent); }
.kl-badge--accent svg { color: var(--action-subtle-fg); }

/* Karta i kafel liczby */
.kl-card { background: var(--surface-card); border: 1px solid var(--border); border-radius: var(--radius-card); padding: var(--space-5); }
.kl-card--hero { background: var(--surface-hero); }
.kl-stat { display: flex; flex-direction: column; min-width: 200px; }
.kl-stat__value { margin: var(--space-3) 0 0; font: 800 32px/36px var(--font-sans); font-variant-numeric: tabular-nums; color: var(--primary); }
.kl-stat__context { margin: 0; padding-top: var(--space-3); font: 500 12.5px/16px var(--font-sans); color: var(--secondary); }

/* Pasek postępu */
.kl-meter { height: 6px; border-radius: 999px; background: var(--heat-0); overflow: hidden; }
.kl-meter > span { display: block; height: 100%; border-radius: 999px; background: var(--progress); }

/* Łuk 16 zębów */
.kl-arch .on { fill: var(--progress); }
.kl-arch .off { fill: var(--heat-0); }
.kl-arch .gap { fill: none; stroke: var(--surface-card); }
.kl-arch .here { fill: none; stroke: var(--here); }
.kl-arch .sun { fill: var(--sun); }

/* Ramka treści (notatki, podręcznik) */
.kl-callout { border: 1px solid var(--border); border-left-width: 5px; border-radius: var(--radius-callout); padding: 10px var(--space-4) 8px; background: var(--surface-card); font: 400 15px/22px var(--font-sans); color: var(--primary); max-width: 560px; }
.kl-callout p { margin: 4px 0; }
.kl-callout__kicker { display: flex; align-items: center; gap: 6px; font: 700 12.5px/16px var(--font-sans); letter-spacing: .02em; }
.kl-callout--lancuch { border-color: var(--progress); background: color-mix(in srgb, var(--progress) 14%, var(--surface-card)); }
.kl-callout--lancuch .kl-callout__kicker { color: var(--progress-fg); }
.kl-callout--analogia { border-color: var(--border); background: var(--surface-card-hover); }
.kl-callout--analogia .kl-callout__kicker { color: var(--secondary); }
.kl-callout--zapamietaj { border-color: var(--zenith); background: color-mix(in srgb, var(--zenith) 14%, var(--surface-card)); }
.kl-callout--zapamietaj .kl-callout__kicker { color: var(--ink); }
.kl-callout--zapamietaj .kl-callout__kicker svg { color: var(--zenith); }
.kl-callout--pulapka { border-color: var(--status-error); background: var(--status-error-bg); }
.kl-callout--pulapka .kl-callout__kicker { color: var(--status-error); }
.kl-callout--poza { background: transparent; border-style: dashed; border-left-style: solid; }
.kl-callout--poza .kl-callout__kicker { color: var(--secondary); }
.kl-callout--sprawdz { border-color: var(--ink); background: var(--surface-card-hover); }
.kl-callout--sprawdz .kl-callout__kicker { color: var(--ink); }
.kl-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--zenith); vertical-align: middle; }

/* Pusty stan */
.kl-empty { display: flex; flex-direction: column; align-items: center; text-align: center; padding: 48px var(--space-4); }
.kl-empty__emblem { width: 88px; height: 88px; background: var(--wordmark-soft); -webkit-mask: var(--src) center / contain no-repeat; mask: var(--src) center / contain no-repeat; }
.kl-empty h2 { margin: var(--space-4) 0 0; font: 800 18px/24px var(--font-sans); color: var(--secondary); }
.kl-empty p { margin: var(--space-2) 0 0; max-width: 28rem; font: 400 15px/22px var(--font-sans); color: var(--muted); }
.kl-empty a { margin-top: var(--space-6); font: 500 14px/20px var(--font-sans); color: var(--action-subtle-fg); }

/* Pole formularza */
.kl-field { display: flex; flex-direction: column; gap: 6px; width: 320px; }
.kl-field label { font: 700 11px/14px var(--font-sans); letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.kl-field input, .kl-field textarea { font: 400 16px/24px var(--font-sans); color: var(--primary); background: var(--surface-raised); border: 1px solid var(--border-strong); border-radius: var(--radius-field); padding: 10px 14px; min-height: var(--touch-min); }
.kl-field input::placeholder, .kl-field textarea::placeholder { color: var(--muted); }
.kl-field--error input { border-color: var(--status-error); }
.kl-field__help { font: 500 12.5px/16px var(--font-sans); color: var(--muted); }
.kl-field__error { display: flex; gap: 6px; align-items: center; font: 500 12.5px/16px var(--font-sans); color: var(--status-error); }

/* Rycina jako maska */
.kl-rycina { margin: 0; display: flex; flex-direction: column; gap: var(--space-2); }
.kl-rycina__img { background: var(--rycina-ink); -webkit-mask: var(--src) center / contain no-repeat; mask: var(--src) center / contain no-repeat; }
.kl-rycina figcaption { font: 400 13px/1.45 var(--font-sans); color: var(--muted); max-width: 260px; }
.kl-rycina figcaption b { color: var(--primary); font-weight: 700; }

/* Tabela panelu admina */
.kl-table { width: 100%; border-collapse: collapse; font: 400 14px/20px var(--font-sans); }
.kl-table th { text-align: left; padding: 10px 12px; font: 400 12.5px/16px var(--font-sans); letter-spacing: .1em; text-transform: uppercase; color: var(--muted); border-bottom: 1px solid var(--border); white-space: nowrap; }
.kl-table th[aria-sort] { color: var(--primary); }
.kl-table td { padding: 10px 12px; border-bottom: 1px solid var(--border); vertical-align: middle; }
.kl-table tr:hover td { background: var(--surface-card-hover); }

/* Strona publiczna */
.kl-landing { background: var(--kosc); color: var(--butelka); font-size: 17px; line-height: 1.55; }
.kl-landing .lbl { font-size: 12px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #56695b; margin: 0 0 14px; }
.kl-landing h2 { margin: 0; font-size: 46px; font-weight: 800; letter-spacing: -.045em; line-height: 1.02; text-wrap: balance; }
.kl-landing .lead { margin: 0; font-size: 19px; line-height: 1.5; color: var(--las); max-width: 38em; text-wrap: pretty; }
.kl-landing .head { display: grid; grid-template-columns: 1.1fr 1fr; gap: 48px; align-items: end; margin-bottom: 40px; }
.kl-landing .tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); }
.kl-landing .tile { background: #ffffff; border: 1px solid var(--mgla); border-radius: var(--radius-card); padding: 22px 24px; display: flex; flex-direction: column; gap: 10px; }
.kl-landing .tile h3 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -.02em; line-height: 1.2; }
.kl-landing .tile p { margin: 0; font-size: 15px; line-height: 1.5; color: var(--las); }
.kl-landing .btn { display: inline-flex; align-items: center; gap: 10px; min-height: var(--btn-lg); padding: 0 24px; border-radius: 999px; font-weight: 700; font-size: 16px; text-decoration: none; border: 1px solid transparent; }
.kl-landing .btn-primary { background: var(--zielen); color: var(--krem); }
.kl-landing .btn-krem { background: var(--krem); color: var(--butelka); }
.kl-landing .btn-link { min-height: var(--touch-min); padding: 0 4px; font-weight: 700; text-decoration: underline; text-underline-offset: 5px; color: inherit; }
.kl-night { background: var(--butelka); color: var(--krem); }
.kl-night .lbl { color: #b3ba97; }
.kl-night .lead { color: #d6d9bf; }

```

_[Claude used Bash]_

Now the generator for component previews and guidelines.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__claude-artifacts__read_file]_

Unchanged since the read. Publishing the system.

_[Claude used mcp__claude-artifacts__publish_files]_

_[Claude used mcp__claude-artifacts__list_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Spisane. Zapisałem to jako system projektowy w Twoim istniejącym artefakcie „Kurs na LDEK”. Wszystkie wartości wziąłem 1:1 z aktualnego kodu na mainie (`globals.css`, jasny motyw, landing), nic nie jest z głowy.

**Co jest w środku**
- **Brandbook (README):** 10 zasad nienaruszalnych, m.in. bursztyn tylko w trzech formach, jeden pełny przycisk na ekran, jeden krój, kolor zawsze przez rolę. Do tego opis koloru, typografii, kształtów, znaku, rycin, ikon, ruchu, dostępności i copy.
- **Wzorce ekranów** osobno dla aplikacji, panelu admina i landingu.
- **Sekcja „Nowa strona w rodzinie ZENIT”:** 7 kroków z listą kontrolną. To jest ta część dla bota, który ma budować np. stronę zenit stomatologii.
- **Gotowy prompt do wklejenia** innemu botowi.
- **Tokeny:** 82 kolory w obu motywach (jasny domyślny), dwie skale pisma (aplikacja i landing), odstępy, promienie, wymiary, plik fontu Hanken.
- **12 komponentów** z podglądem i opisem użycia: Logo, Button, Badge, StatTile, MeterBar, ArchGauge, Callout, EmptyState, Field, Rycina, AdminTable i LandingSection.
- **Pliki:** 3 znaki, 8 rycin i 3 tekstury, z notkami, kiedy których używać.

Wszystkie podglądy wyrenderowałem w obu motywach. Kontrast par tekst/tło policzyłem i każda ma co najmniej 4,5:1.

**Do Twojej wiedzy**
- **Nadpisałem stary brandbook z października.** Opisywał DM Serif i złoto, czyli markę sprzed rebrandingu. Poprzednia wersja została w historii artefaktu.
- **W repo i w projekcie leżą jeszcze nieaktualne opisy marki:** `docs/GRAFIKA.md` i `BRANDBOOK-KURS-NA-LDEK.md` w projekcie, oba z DM Serif i złotem. Bot, który na nie trafi, zbuduje starą markę.
- **Jasny motyw czytnika notatek nadal używa starej palety** (#002A27 i złoto). To jedyne miejsce w aplikacji niezgodne z marką 1.0.
- **Znaku zenit stomatologii ani ZENIT LABS w systemie nie ma.** Bot dostanie instrukcję, żeby wziąć Wasz plik, a do tego czasu pisać nazwę zwykłym tekstem. Jeśli wrzucisz te znaki, dopiszę je do grupy Logos.

Mogę od razu usunąć albo podmienić te dwa stare pliki opisu marki, żeby nic nie mieszało botom w głowie. Zrobić to?

## Human

zobacz tylko czy to koresponduje elegancko z materiałami co mamy już XD Jeśli tak to tylko mi napisz co i jak. pozniej wydam decyzje

## Assistant

Sprawdzam folder Zenit Stomatologia i porównuję go z tym, co spisałem w systemie.

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Pokrywa się w jakichś 80%. Fundament jest ten sam, ale są trzy rzeczy do naprawienia u mnie i kilka miejsc, gdzie aplikacja świadomie albo przypadkiem odjechała od marki zenit. Niczego nie zmieniałem, poniżej masz pełny obraz pod decyzję.

**Kontekst:** w Twoim folderze są nadrzędne materiały całej rodziny: „Materiały marki” 1.2, czyli tokeny zenit plus plik `GUIDELINE-APLIKACJI.md`. Wprost piszą, że zenit.stomatologia, Crux, Kurs na LDEK i inne produkty ZENIT LABS to jeden system, a każdy produkt ma tylko własny znak i nazwę. Mój system opisuje markę od strony produktu Kurs na LDEK, a nie tę nadrzędną warstwę.

**Co się zgadza 1:1**
- Paleta: butelka, zieleń, krem, kość, bursztyn, szron, mgła, porost, patyna, mech, las, beż. Wszystkie hexy identyczne.
- Hanken Grotesk 400–800 jako jedyny krój, cyfry tabelaryczne.
- Bursztyn tylko jako słońce, „teraz” i fokus. Nigdy tło, tekst ani seria danych.
- Łuk 16 kuleczek: ta sama geometria, słońce przy 16/16.
- Karty 22 px, linia 1 px zamiast cienia, odstępy 4–64, cel dotyku 44 px.
- Zielnik tylko w pustych stanach i na ekranie logowania, zero stocków.
- Język: bez wykrzykników, emoji i „to nie X, tylko Y”, liczby zamiast przymiotników.
- Znaki z plików, nigdy składane fontem.

**Moje błędy, które trzeba poprawić niezależnie od decyzji**
- **ZENIT LABS opisałem jako markę z osobną paletą granatu i złota.** To nieprawda. Granat i złoto ma tylko stara strona `/studio` w repo. Znak zenit.labs 1.1 (kolba w tarczy) siedzi w systemie zenit, w zieleni i kremie.
- **Lista zakazanych słów jest niepełna.** Brakuje m.in. „najwyższa jakość”, „bezbolesne”, „Ups”, „odkryj”, „przełomowy” i konstrukcji „X, a nie Y”.
- **Brakuje reguły kolorów napisu w rodzinie:** LDEK i LEK idą na butelce, LDEW i LEW na zieleni zenitu.

**Czego nie ma, a przy stronie zenit stomatologii będzie potrzebne**
- Znaki zenit (łukowy, poziomy, krótki, mikro) i reguła, która wersja przy jakim rozmiarze.
- Gabinety „01 Nowodworska” i „02 Białowieska” ze stałymi kolorami danych.
- Kolornik Z1–Z+ i statusy w czterech stopniach: dobrze, uwaga, poważne, krytyczne. Aplikacja LDEK ma tylko trzy.
- Kolor „cegła” (#B8442E).
- Ton wobec pacjenta: strona i social media na Ty, gabinet, dokumenty i SMS na Pan/Pani. Do tego słownik (gabinet zamiast kliniki, pacjent zamiast klienta).
- Pełne zasady wykresów:
  - jedna oś, bez wykresów kołowych;
  - przełącznik wykres/tabela;
  - siatka kuleczek, kalendarz kuleczek, sparkline, pasek części.
- Cień tooltipa i panelu bocznego oraz zasady zdjęć (światło dzienne, prawdziwe wnętrza, bez „przed i po”).

**Gdzie aplikacja Kurs na LDEK odjechała od zenit 1.2** (do rozstrzygnięcia, czy to oficjalny wyjątek, czy dług):

| Element | zenit 1.2 | Aplikacja LDEK |
| --- | --- | --- |
| Przycisk | pełna pigułka (999 px) | 28 px, żeby zawinięty tekst nie robił owalu |
| Ciemny motyw | tło #10221A, karta #173126 | tło #173A2A, karta #204A37 (marka sama ma to jako otwartą sprawę) |
| Przycisk „usuń” | czerwony tekst na bieli, bez czerwonych pól | pełne czerwone tło |
| Ryciny na ciemnym | krem | patyna |
| Ruch | 120–200 ms | 200–300 ms |
| Tekst przyciszony | #6B7F70 | #56695B |
| Fokus w jasnym motywie | bursztyn | ciemniejszy #B06A10 (dla kontrastu) |
| Kolory wykresów | zero różu | seria `chart-7` jest różowawa (#D96A8B) |

Dwie rzeczy są do decyzji:

**1. Struktura systemu.** Opcje:
- **Dwie warstwy (polecam).** Osobny system „zenit” zbudowany z „Materiałów marki” jako nadrzędny: tokeny, znaki, zielnik, wykresy, ton. Kurs na LDEK staje się warstwą produktu, która opisuje tylko swoje różnice. Bot robiący stronę zenit stomatologii dostaje wtedy właściwe źródło.
- **Jeden system.** Zostaje obecny, poprawiam błędy i dopisuję tabelę różnic zenit kontra LDEK. To szybsze, ale bot do zenit stomatologii i tak będzie musiał sięgać do folderu.

**2. Rozjazdy z tabeli.** Każdy możesz:
- uznać za wyjątek Kursu na LDEK i zapisać w systemie;
- albo kazać wyrównać aplikację do zenit 1.2. Wtedy idą PR-y do repo.

Jedna uwaga na koniec: dla Crux nadrzędny jest jego własny `06-design-system.md`, który według guideline'u wygrywa przy sprzecznościach. Nie czytałem go, bo nie dotyczył tego pytania.

## Human

no tak. ale ogólnie kurs na ldek stoi mega profi zgodnie z wytycznymi, nie?

## Assistant

Tak, i to bez lukru. Kurs na LDEK to najbardziej dopięty kawałek całej rodziny ZENIT. Wytyczne nie wiszą tylko w PDF-ie, tylko są wpięte w kod:

- **Kolor przez role:** jedno źródło tokenów w `globals.css`, jasny motyw generowany skryptem, test pilnuje kontrastu w obu motywach.
- **Strażnik marki w CI:** `brand-lint` liczy hexy, stare tokeny, rozmiary spoza skali i sierotki w tekstach, a liczba może tylko spadać.
- **Jeden krój i jedna skala pisma:** jeden komponent przycisku, jedna plakietka, łuk z prawdziwej geometrii znaku.
- **Kontrast policzony, nie na oko:** każda para tekst/tło ma co najmniej 4,5:1 w obu motywach.
- **Znak z krzywych z paczki, ryciny jako maski w kolorze tokenu:** to poziom, którego większość startupów nie ma nawet w planach.

Większość rozjazdów z zenit 1.2 to świadome decyzje z audytu UX z 15.11, a nie bałagan. Przykład: przycisk 28 px, żeby zawinięty tekst nie robił owalu, albo ciemniejszy fokus, bo bursztyn na kości ma tylko 1,9:1.

Do pełnej czystości brakuje kilku rzeczy:
- **Czytnik notatek w jasnym motywie** nadal ma starą paletę (#002A27 i złoto). To jedyny ekran ze starą marką.
- **Czerwone pole przycisku „usuń”:** zenit mówi czerwony tekst na bieli.
- **Różowawa seria `chart-7`** w wykresach panelu.
- **Ciemny motyw** różni się od zenitowego. Marka sama ma to na liście otwartych spraw.
- **Nieaktualne opisy marki:** `docs/GRAFIKA.md` w repo i brandbook w projekcie nadal opisują DM Serif i złoto.
- **Trzy czerwone sprawdzenia CI na mainie:** audyt zrzutów, testy bazy i strażnicy. Były czerwone już kilka PR-ów temu, nikt ich nie naprawił.

Wizualnie żadna z tych rzeczy nie jest wpadką, którą zobaczy student. To porządki na jeden, dwa PR-y.

## Human

w ktorym miiejscu sa te niekatualne opisy marki??

## Assistant

W dwóch miejscach, plus dwa częściowo nieaktualne:

**Całkiem nieaktualne (DM Serif, złoto #C9A84C, zieleń #002A27)**
- **Repo, `docs/GRAFIKA.md`:** stary opis grafiki platformy z DM Serif Display i DM Sans, złotem jako akcentem i promieniami 14/8/24 px. Bot w Cursorze, który go przeczyta, zbuduje markę sprzed rebrandingu.
- **Projekt „Kurs na LDEK” na claude.ai, plik `claude/BRANDBOOK-KURS-NA-LDEK.md`:** brandbook z 13 października z tą samą starą paletą i gotowym „promptem dla bota” na końcu. Najbardziej niebezpieczny, bo czaty w tym projekcie trafiają na niego przy wyszukiwaniu.

**Częściowo nieaktualne**
- **Repo, `docs/rebranding.md`:** dobry dokument, ale tabela tokenów na górze ma wartości ciemnego motywu sprzed audytu z 15.11. Karta to tam #1D4332, linia #34563D, a akcja las #4A6E52 z kremem. Poprawne wartości są niżej w tym samym pliku (sekcja „Faza 2e”) i w `globals.css`, ale bot czyta zwykle tabelę.
- **Folder Zenit Stomatologia, `Kurs na LDEK Brandbook/Landing (zaparkowany 2026-11-15)/research/wytyczne-marki-kurs-na-ldek.md`:** te same stare wartości ciemnego motywu. Leży jednak w archiwum zaparkowanego landingu, więc szkodzi tylko wtedy, gdy ktoś tam zajrzy.

Do tego jest kod, nie dokumentacja: `features/notes/styles/notes-theme.css`, czyli jasny motyw czytnika notatek ze starą paletą.

## Human

hm. to chyba tylko to bym wysprzatal, bo tak to kurs na ldek wzór. 

* Repo, `docs/GRAFIKA.md`: stary opis grafiki platformy z DM Serif Display i DM Sans, złotem jako akcentem i promieniami 14/8/24 px. Bot w Cursorze, który go przeczyta, zbuduje markę sprzed rebrandingu.
* Projekt „Kurs na LDEK” na claude.ai, plik `claude/BRANDBOOK-KURS-NA-LDEK.md`: brandbook z 13 października z tą samą starą paletą i gotowym „promptem dla bota” na końcu. Najbardziej niebezpieczny, bo czaty w tym projekcie trafiają na niego przy wyszukiwaniu.

## Assistant

Sprzątam oba: w repo przez PR, w projekcie od razu. Najpierw sprawdzam, co odwołuje się do `GRAFIKA.md`.

_[Claude used Bash]_

Nic go nie linkuje. Zamiast kasować, zostawiam w tym pliku krótki drogowskaz do aktualnych źródeł, żeby bot szukający „grafiki” trafił we właściwe miejsce.

**Claude created `GRAFIKA.md`**

```markdown
# Grafika platformy — Kurs na LDEK

Marka 1.0 (od 15.11.2026): Hanken Grotesk, kość i butelka, bursztyn tylko jako „tu jesteś”, nagroda i słońce w znaku. Stary opis (DM Serif Display, DM Sans, złoto #C9A84C, zieleń #002A27) jest nieaktualny i nie wolno z niego budować.

Źródła prawdy:

- **Wartości:** `app/globals.css` (`@theme`, ciemny motyw) i `scripts/themes/light.mjs` (jasny motyw, domyślny). `app/themes.css` generuje `node scripts/themes/build.mjs`.
- **Zasady i decyzje rebrandingu:** `docs/rebranding.md`. Aktualne wartości ciemnego motywu są w sekcjach „Faza 2e” i „Faza 3”.
- **System projektowy dla ludzi i botów** (tokeny, komponenty, znaki, ryciny, copy, wzorce ekranów): artefakt „Kurs na LDEK” na claude.ai, https://claude.ai/artifact/88fehjM845vW114RJwz3nJ
- **Marka całej rodziny ZENIT:** folder „Materiały marki” (zenit 1.2, `GUIDELINE-APLIKACJI.md`).
- **Strażnik:** `node scripts/brand-lint.mjs` (dług marki może tylko spadać).

```

_[Claude used Bash]_

PR #268 otwarty. Teraz brandbook w projekcie. Podmieniam jego treść na aktualną markę 1.0 i odsyłacz do systemu projektowego, w tym na nowy prompt dla bota.

_[Claude used Projects]_

Zrobione:

- **Brandbook w projekcie `claude/BRANDBOOK-KURS-NA-LDEK.md`:** już podmieniony. Na górze stoi, że wersja z października jest nieaktualna, dalej jest skrót marki 1.0 (Hanken, kość i butelka, zasady bursztynu, oba motywy z wartościami z kodu) i linki do systemu projektowego, repo i „Materiałów marki”. Czat w tym projekcie, który na niego trafi, dostanie aktualną markę.
- **Repo `docs/GRAFIKA.md`:** zmiana czeka w [PR #268](https://github.com/miuoshk/KursNaLDEK/pull/268). Pliku nie usuwam, tylko robię z niego krótki drogowskaz do `globals.css`, jasnego motywu, `docs/rebranding.md`, systemu projektowego i `brand-lint`. Nic go nie linkowało. Zmienia się tylko dokumentacja, kod zostaje bez zmian.

Napisz „merguj 268”, to scalę.

## Human

merguj merguj :DDDD

## Assistant

_[Claude used Bash]_

Zmergowane: PR #268 jest na mainie i `docs/GRAFIKA.md` prowadzi teraz do marki 1.0. Na wygląd strony to nie wpływa, bo zmieniła się tylko dokumentacja.

Razem z wcześniejszą podmianą brandbooka w projekcie oba stare opisy są posprzątane i żaden bot nie trafi już na DM Serif i złoto.

## Human

dobra. jakie tam PRy wiszą? też to trzeba poczyscic xD

i czy w folderze możemy zapisać jeden folder z wytycznymi budowania stron internetowych - zgodnie z wytycznymi marki (wzorujac się na doskonalym kursie na ldek oczywiscie? - dodajac jakies tam wytyczne o ktorych wspomniales? np. bot budujacy cruxa czy landing zenit stomatologii musi precyzyjnie wiedziec co jest co)

## Assistant

Najpierw sprawdzam, co wisi w PR-ach. Potem czytam resztę materiałów marki i składam folder z wytycznymi do stron.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Stan PR-ów mam. Zanim dam rekomendacje, odpalam drugą część: czytam resztę materiałów marki (Crux, znaki zenit, wykresy).

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

Mam komplet. Piszę folder `Materialy marki/strony-www/`, na wzór folderu `prezentacje/`: główne wytyczne, prompt dla bota, warstwa tokenów Kursu na LDEK i szablon startowy strony.

**Claude created `STRONY-WWW.md`**

```markdown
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
| H2 | 36 / 1,1, 800, −0,03 em | podsekcja |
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
- Stopka na butelce: logo, linki prawne (regulamin, polityka prywatności), kontakt, 14 px w porostcie, linia 1 px nad stopką.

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

```

_[Claude used Edit]_

_[Claude used Edit]_

Teraz prompt dla bota, README folderu i tokeny Kursu.

**Claude created `prompt-dla-bota.md`**

```markdown
# Prompt dla bota: strona albo aplikacja webowa w rodzinie ZENIT

Wklej całość do czatu (Claude, Cursor, inny agent) razem z folderem `Materialy marki/` albo dostępem do niego. Wypełnij nawiasy kwadratowe.

```
Zbuduj [co: landing / stronę gabinetów / rezerwację online / portal pacjenta / wizytówkę produktu / ekran aplikacji]
dla marki [zenit.stomatologia / Crux / Kurs na LDEK / Kurs na LDEW / ZENIT LABS], po polsku.
Technologia: [statyczny HTML / Next.js App Router + Tailwind v4 / inna]. Treść i liczby: [źródło].

Zanim napiszesz pierwszą linię, przeczytaj w tej kolejności:
1. Materialy marki/strony-www/STRONY-WWW.md (wiążący dla stron; sekcja 1 mówi, co jest co).
2. Materialy marki/GUIDELINE-APLIKACJI.md (aplikacje, wykresy, model kuleczkowy, ton).
3. Dla Crux dodatkowo crux/docs/06-design-system.md (wygrywa przy sprzeczności).
Szablon startowy strony: Materialy marki/strony-www/szablon/index.html.

Zasady (skrót, pełne w STRONY-WWW.md):
- Tokeny wyłącznie z Materialy marki/tokeny/tokens.css (kopiuj plik bez zmian). Zero HEX-ów w komponentach.
  Kurs na LDEK: dodatkowo role z strony-www/kurs-na-ldek/tokens-kurs-na-ldek.css.
- Krój: Hanken Grotesk 400–800 z Materialy marki/font/ (lokalnie, woff2), liczby tabular-nums, polskie formaty
  (1 234,50 zł · 82% · 14 lutego 2027 · 10:30).
- Kość #F7F3E8 tło, białe karty z linią 1 px mgły #CFDBD1 i zaokrągleniem 22 px, butelka #173A2A w nawigacji
  i sekcjach nocnych, zieleń #2F5A33 w jedynym pełnym przycisku (pigułka, tekst krem #EFE4C6).
- Bursztyn #E9A53A tylko: znak, kropka w „zenit.”/„crux.”, wskaźnik „teraz” (linia 2 px), obwódka fokusu.
  Nigdy tło, tekst, seria danych ani „ważne”.
- Skala strony: display clamp(44px,6.4vw,88px)/800/−0,05em, H1 clamp(34px,4.4vw,56px)/800/−0,045em, H3 22/800,
  lead 20/400 w kolorze las #4A6E52, tekst 16–17/1,55, etykieta 12/700 wersaliki +0,16em.
- Sekcje: treść do 1240 px, padding clamp(96px,12vw,168px), nagłówek sekcji w dwóch kolumnach (tytuł | lead).
  Nawigacja przyklejona 72 px. Odstępy tylko 4/8/12/16/24/32/48/64.
- Znak i ryciny wyłącznie z plików (zenit/logo, crux/logo, paczka Kursu, zenit-labs/logo, ryciny-kohler/svg).
  Kolor pliku do tła: zielen na jasnym, krem na ciemnym. Ryciny: mech na jasnym, krem na ciemnym, bez krawędzi.
  Pacjent nigdy nie widzi marki Crux.
- Liczba z naturalnym „100%”: łuk 16 kuleczek (geometria z luk-geometria.json) albo siatka 10 × N.
  Bez wykresów kołowych, 3D, gradientów i bursztynu w danych.
- Ruch 120–200 ms ease-out, bez sprężyn i konfetti, prefers-reduced-motion respektowane.
- Copy: krótko, konkretnie, liczby sprawdzalne w produkcie. Bez wykrzykników, emoji, „Ups”,
  „to nie X, tylko Y”, „X, a nie Y”, „innowacyjny”, „kompleksowo”, „najwyższa jakość”, „odkryj”, „przełomowy”.
  zenit.stomatologia: strona na Ty, dokumenty i SMS na Pan/Pani; gabinet, lekarz dentysta, pacjent, wizyta;
  „01 Nowodworska”, „02 Białowieska”. Kurs na LDEK: na Ty, pisownia zawsze „Kurs na LDEK”.
- Nie kopiuj wyjątków Kursu na LDEK (STRONY-WWW.md, sekcja 12) do innych marek.
- Dostępność WCAG 2.2 AA, cele dotyku 44 px, lang="pl", meta + Open Graph + favicony + sitemap.

Brakuje tokena, pliku znaku albo zasady: zatrzymaj się i napisz, czego brakuje. Nie wymyślaj wartości.
Przed oddaniem przejdź listę kontrolną z STRONY-WWW.md, sekcja 13, i napisz, które punkty sprawdziłeś.
Dołącz zrzuty ekranu w 390, 768 i 1440 px.
```

```

**Claude created `README.md`**

```markdown
# strony-www · wytyczne budowy stron ZENIT

Wersja 1.0 · 26 listopada 2026. Jak budować strony i aplikacje webowe rodziny ZENIT tak, żeby wyglądały i działały jak Kurs na LDEK, który jest wzorcem wykonania marki.

| Plik | Co jest w środku | Kiedy |
| --- | --- | --- |
| `STRONY-WWW.md` | Wiążące wytyczne: która marka gdzie (zenit.stomatologia, Crux, Kurs na LDEK, ZENIT LABS), hierarchia źródeł, tokeny, typografia, układ strony, znaki i ryciny, model kuleczkowy, ruch i wydajność, copy, SEO, dostępność, wyjątki Kursu na LDEK, lista kontrolna | zawsze, przed pierwszą linią kodu |
| `prompt-dla-bota.md` | Gotowy prompt do wklejenia agentowi (Claude, Cursor) | gdy stronę buduje bot |
| `szablon/index.html` | Szablon startowy strony zenit.stomatologia (kierunek A „Zieleń”): nawigacja, hero, sekcje, kafle, sekcja nocna, FAQ, stopka. Ładuje tokeny, font, logo i rycinę z tego folderu marki | punkt startu każdej nowej strony |
| `kurs-na-ldek/tokens-kurs-na-ldek.css` | Role semantyczne Kursu na LDEK (jasny i ciemny motyw) skopiowane z kodu kursnaldek.pl | strony i materiały Kursu na LDEK / LDEW |

Wartości (kolory, odstępy, zaokrąglenia) nie są tu powtarzane jako źródło: źródłem jest `../tokeny/tokens.css`. Gdy coś w tym folderze przeczy tokenom albo `../GUIDELINE-APLIKACJI.md`, rację mają one, a ten folder trzeba poprawić.

Pełny system projektowy Kursu na LDEK (komponenty z podglądem, ryciny, znaki): https://claude.ai/artifact/88fehjM845vW114RJwz3nJ

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

**Claude created `index.html`**

```html
<!doctype html>
<!--
  Szablon startowy strony ZENIT (zenit.stomatologia, kierunek A „Zieleń”). Wytyczne: ../STRONY-WWW.md.
  Ścieżki są względne do folderu Materialy marki/. W projekcie skopiuj tokens.css, font, logo i ryciny
  do public/ i popraw ścieżki. Treść w [nawiasach] podmień na prawdziwą; liczb nie zmyślaj.
  Inna marka: podmień logo (sekcja 1 wytycznych), formę zwracania się i role, reszta zostaje.
-->
<html lang="pl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>zenit.stomatologia · [gabinety stomatologiczne w …]</title>
<meta name="description" content="[150–160 znaków: co, gdzie, dla kogo, z liczbą lub konkretem]">
<meta name="theme-color" content="#173A2A">
<link rel="icon" href="../../zenit/ikony/favicon.svg" type="image/svg+xml">
<link rel="icon" href="../../zenit/ikony/favicon.ico" sizes="16x16 32x32 48x48">
<link rel="apple-touch-icon" href="../../zenit/ikony/apple-touch-icon.png">
<link rel="stylesheet" href="../../tokeny/tokens.css">
<style>
/* Font marki z plików lokalnych. W produkcji przekonwertuj na woff2 i dodaj <link rel="preload">. */
@font-face{font-family:"Hanken Grotesk";src:url("../../font/HankenGrotesk-VariableFont_wght.ttf") format("truetype");font-weight:400 800;font-display:swap}

/* Wartości wyłącznie z tokens.css. Lokalne zmienne niżej to tylko skróty do tokenów albo stałe układu z wytycznych. */
:root{--wrap:1240px;--ease:cubic-bezier(.22,.61,.36,1);--sec-y:clamp(96px,12vw,168px)}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
body{margin:0;background:var(--zenit-butelka);color:var(--text-primary);font-family:var(--font-sans);font-size:17px;line-height:1.55;-webkit-font-smoothing:antialiased;font-synthesis:none}
main{background:var(--surface-app)} /* tło main osobno od body: Safari barwi pasek kolorem body */
img,svg{display:block;max-width:100%}
a{color:inherit}
p{margin:0}
.num{font-variant-numeric:tabular-nums lining-nums}
.wrap{max-width:var(--wrap);margin:0 auto;padding:0 var(--space-32)}
@media (max-width:600px){.wrap{padding:0 20px}}
:focus-visible{outline:2px solid var(--focus-ring);outline-offset:2px}
.skip{position:absolute;left:-999px;top:8px;background:var(--zenit-kosc);color:var(--zenit-butelka);padding:10px 16px;border-radius:var(--radius-pelne);z-index:100}
.skip:focus{left:16px}

/* Typografia strony (STRONY-WWW.md, sekcja 4) */
.label{margin:0 0 14px;font-size:12px;line-height:1.4;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--text-muted)}
.h-display{margin:0;font-size:clamp(44px,6.4vw,88px);line-height:.98;font-weight:800;letter-spacing:-.05em;text-wrap:balance}
.h-sec{margin:0;font-size:clamp(34px,4.4vw,56px);line-height:1.02;font-weight:800;letter-spacing:-.045em;text-wrap:balance}
.h-3{margin:0;font-size:22px;line-height:1.2;font-weight:800;letter-spacing:-.02em}
.lead{font-size:clamp(18px,1.6vw,20px);line-height:1.5;color:var(--text-secondary);max-width:38em;text-wrap:pretty}
.caption{font-size:13px;line-height:1.45;color:var(--text-muted)}

/* Przyciski: pigułka 48 px, jeden pełny na ekran */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 var(--space-24);border-radius:var(--radius-pelne);border:1px solid transparent;font:700 16px/1 var(--font-sans);text-decoration:none;cursor:pointer;transition:background-color .18s var(--ease),color .18s var(--ease)}
.btn svg{width:18px;height:18px}
.btn-primary{background:var(--zenit-zielen);color:var(--zenit-krem)}
.btn-primary:hover{background:var(--zenit-butelka)}
.btn-krem{background:var(--zenit-krem);color:var(--zenit-butelka)}
.btn-link{min-height:44px;padding:0 4px;font-weight:700;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}

/* Nawigacja: przyklejona, 72 px; nad ciemnym hero przezroczysta, nad jasnym kość 0,96 */
.nav{position:sticky;top:0;z-index:50;height:72px;display:flex;align-items:center;background:var(--zenit-butelka);color:var(--zenit-krem)}
.nav .wrap{display:flex;align-items:center;gap:var(--space-32);width:100%;max-width:1400px}
.nav-logo img{height:32px;width:auto}
.nav ul{display:flex;gap:4px;list-style:none;margin:0 auto 0 var(--space-24);padding:0}
.nav ul a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:var(--radius-pelne);text-decoration:none;font-weight:600;font-size:15px;opacity:.86}
.nav ul a:hover{opacity:1}
.nav .btn{min-height:44px;padding:0 20px;font-size:15px;margin-left:auto}
@media (max-width:900px){.nav ul{display:none}}

/* Hero, kierunek A: butelka, układ łukowy w kremie, numery gabinetów, półłuk zza krawędzi */
.hero{position:relative;overflow:hidden;background:var(--zenit-butelka);color:var(--zenit-krem);padding:clamp(72px,10vw,128px) 0 clamp(88px,12vw,152px)}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:var(--space-48);align-items:center}
.hero .lead{color:var(--zenit-porost);margin-top:var(--space-24)}
.hero-cta{display:flex;gap:var(--space-16);align-items:center;flex-wrap:wrap;margin-top:var(--space-32)}
.hero-mark{width:min(260px,60vw);justify-self:center}
.hero-places{display:flex;gap:var(--space-24);margin-top:var(--space-48)}
.hero-places img{height:56px;width:auto}
.polluk{position:absolute;right:-6%;bottom:-38%;width:min(560px,60vw);opacity:.5;pointer-events:none}
@media (max-width:860px){.hero-grid{grid-template-columns:1fr}.hero-mark{display:none}}

/* Sekcje */
.sec{padding:var(--sec-y) 0;background:var(--surface-app)}
.sec-alt{background:var(--surface-sunken)}
.sec-head{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:var(--space-48);align-items:end;margin-bottom:var(--space-64)}
@media (max-width:860px){.sec-head{grid-template-columns:1fr;gap:20px}}
.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-16)}
@media (max-width:860px){.tiles{grid-template-columns:1fr}}
.tile{background:var(--surface-card);border:1px solid var(--border);border-radius:var(--radius-karta);padding:22px var(--space-24);display:flex;flex-direction:column;gap:10px}
.tile p{font-size:15px;color:var(--text-secondary)}
.tile-num{background:var(--zenit-bez)}
.tile-num .val{font-size:32px;line-height:36px;font-weight:800}

/* Rycina: kształt z pliku, kolor z tokenu (mech na jasnym, krem na ciemnym), bez widocznej krawędzi */
.ryc{background:var(--zenit-mech);-webkit-mask:var(--src) center/contain no-repeat;mask:var(--src) center/contain no-repeat}
.with-ryc{position:relative;overflow:hidden}
.with-ryc .ryc{position:absolute;right:-60px;top:40px;width:340px;height:440px;opacity:.9;-webkit-mask-image:var(--src),radial-gradient(closest-side,#000 55%,transparent);mask-image:var(--src)}
@media (max-width:860px){.with-ryc .ryc{display:none}}

/* FAQ i stopka */
.faq{max-width:860px}
.faq details{border-top:1px solid var(--border);padding:var(--space-24) 0}
.faq details:last-child{border-bottom:1px solid var(--border)}
.faq summary{cursor:pointer;font-size:19px;font-weight:700;list-style:none;min-height:44px;display:flex;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq details p{margin-top:var(--space-12);color:var(--text-secondary);max-width:62ch}
.end{background:var(--zenit-butelka);color:var(--zenit-krem);padding:clamp(110px,14vw,180px) 0 72px}
.end .lead{color:var(--zenit-porost);margin-top:var(--space-24)}
.foot{margin-top:120px;padding-top:28px;border-top:1px solid #2A4A3A;display:flex;justify-content:space-between;gap:var(--space-24);flex-wrap:wrap;font-size:14px;color:var(--zenit-porost)}
.foot a{color:var(--zenit-krem)}

/* Wejście przy przewijaniu: raz, zanik + 12 px; bez ruchu przy prefers-reduced-motion */
.reveal{opacity:0;translate:0 12px;transition:opacity .2s var(--ease),translate .2s var(--ease)}
.reveal.in{opacity:1;translate:0 0}
@media (prefers-reduced-motion:reduce){.reveal{opacity:1;translate:none;transition:none}}
</style>
</head>
<body>
<a class="skip" href="#tresc">Przejdź do treści</a>

<header class="nav">
  <div class="wrap">
    <a class="nav-logo" href="/" aria-label="zenit.stomatologia, strona główna"><img src="../../zenit/logo/poziomy/zenit-poziomy-krem.svg" alt="zenit.stomatologia"></a>
    <nav aria-label="Główna"><ul>
      <li><a href="#gabinety">Gabinety</a></li>
      <li><a href="#leczenie">Leczenie</a></li>
      <li><a href="#pytania">Pytania</a></li>
    </ul></nav>
    <a class="btn btn-krem" href="#rezerwacja">Umów wizytę</a>
  </div>
</header>

<main id="tresc">
  <section class="hero" aria-labelledby="h1">
    <img class="polluk" src="../../zenit/motyw-polluk/polluk-prawy-las.svg" alt="" aria-hidden="true">
    <div class="wrap hero-grid">
      <div>
        <p class="label" style="color:var(--zenit-porost)">[Miasto] · dwa gabinety</p>
        <h1 class="h-display" id="h1">[Jedno zdanie z konkretem o tym, co dostaje pacjent]</h1>
        <p class="lead">[1–2 zdania: dla kogo, gdzie, czym się różnicie. Liczby, które da się sprawdzić.]</p>
        <div class="hero-cta">
          <a class="btn btn-krem" href="#rezerwacja">Umów wizytę
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
          <a class="btn-link" href="#gabinety">Zobacz gabinety</a>
        </div>
        <div class="hero-places">
          <img src="../../zenit/numery-gabinetow/gabinet-01-nowodworska-tlo-ciemne.svg" alt="01 Nowodworska">
          <img src="../../zenit/numery-gabinetow/gabinet-02-bialowieska-tlo-ciemne.svg" alt="02 Białowieska">
        </div>
      </div>
      <img class="hero-mark" src="../../zenit/logo/lukowy/zenit-lukowy-krem.svg" alt="" aria-hidden="true">
    </div>
  </section>

  <section class="sec with-ryc" id="gabinety" aria-labelledby="h-gab">
    <div class="ryc" style="--src:url(../../ryciny-kohler/svg/szalwia.svg)" aria-hidden="true"></div>
    <div class="wrap">
      <div class="sec-head reveal">
        <div><p class="label">Gabinety</p><h2 class="h-sec" id="h-gab">[Tytuł z konkretem, np. liczba foteli lub godziny]</h2></div>
        <p class="lead">[Lead: 1–2 zdania. Na stronie zwracamy się na Ty.]</p>
      </div>
      <div class="tiles reveal">
        <article class="tile"><h3 class="h-3">01 Nowodworska</h3><p>[adres, godziny w formacie 8:00–20:00, telefon]</p></article>
        <article class="tile"><h3 class="h-3">02 Białowieska</h3><p>[adres, godziny, telefon]</p></article>
        <article class="tile tile-num"><p class="label" style="margin:0">[Etykieta liczby]</p><p class="val num">[0]</p><p>[jedna linia kontekstu]</p></article>
      </div>
    </div>
  </section>

  <section class="sec sec-alt" id="leczenie" aria-labelledby="h-lecz">
    <div class="wrap">
      <div class="sec-head reveal">
        <div><p class="label">Leczenie</p><h2 class="h-sec" id="h-lecz">[Tytuł sekcji]</h2></div>
        <p class="lead">[Lead. Słownik: gabinet, lekarz dentysta, higienizacja, leczenie kanałowe, plan leczenia, wizyta, pacjent.]</p>
      </div>
      <div class="tiles reveal">
        <article class="tile"><h3 class="h-3">Przegląd i plan leczenia</h3><p>[opis, cena wprost: 1 234,50 zł]</p></article>
        <article class="tile"><h3 class="h-3">Higienizacja</h3><p>[opis, cena]</p></article>
        <article class="tile"><h3 class="h-3">Leczenie kanałowe</h3><p>[opis, cena]</p></article>
      </div>
    </div>
  </section>

  <section class="sec" id="pytania" aria-labelledby="h-faq">
    <div class="wrap">
      <p class="label">Pytania</p>
      <h2 class="h-sec" id="h-faq" style="margin-bottom:40px">Najczęstsze pytania</h2>
      <div class="faq">
        <details><summary>[Pytanie pacjenta]</summary><p>[Odpowiedź w 1–3 zdaniach, konkretna.]</p></details>
        <details><summary>[Pytanie pacjenta]</summary><p>[Odpowiedź.]</p></details>
        <details><summary>[Pytanie pacjenta]</summary><p>[Odpowiedź.]</p></details>
      </div>
    </div>
  </section>

  <section class="end" id="rezerwacja" aria-labelledby="h-end">
    <div class="wrap">
      <h2 class="h-display" id="h-end" style="font-size:clamp(42px,5.6vw,80px)">[Zdanie zapraszające do wizyty]</h2>
      <p class="lead">[Rezerwacja w najwyżej 4 krokach; cena i czas wizyty widoczne przed potwierdzeniem.]</p>
      <div class="hero-cta"><a class="btn btn-krem" href="/rezerwacja">Umów wizytę</a></div>
      <footer class="foot">
        <img src="../../zenit/logo/poziomy/zenit-poziomy-krem.svg" alt="zenit.stomatologia" style="height:28px;width:auto">
        <span>[Firma, NIP]</span>
        <span><a href="/regulamin">Regulamin</a> · <a href="/polityka-prywatnosci">Polityka prywatności</a></span>
      </footer>
    </div>
  </section>
</main>

<script>
// Wejście sekcji przy przewijaniu: raz, bez biblioteki.
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
</script>
</body>
</html>

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

Poprawiam jeszcze błąd w systemie projektowym, o którym pisałem wcześniej (ZENIT LABS to nie granat i złoto), i dodaję tam odsyłacz do nowego folderu.

_[Claude used mcp__claude-artifacts__edit_version]_

Folder z wytycznymi jest zapisany. PR-y sprawdziłem: niczego nie zamykałem ani nie mergowałem, bo trzy z nich wymagają Twojej decyzji.

## Folder `Materiały marki/strony-www/`

Leży obok `prezentacje/` i ma ten sam układ:

- **`STRONY-WWW.md`, główne wytyczne:**
  - tabela „która marka gdzie”: zenit.stomatologia, Crux, Kurs na LDEK, ZENIT LABS, a dla każdej znak, pliki, zapis nazwy i to, czy piszesz na Ty, Pan/Pani czy bezosobowo;
  - kolejność źródeł: dla Crux ostatnie słowo ma jego `06-design-system.md`;
  - tokeny, typografia strony i układ wzięty z landingu kursnaldek.pl;
  - znaki, ryciny, model kuleczkowy i copy;
  - lekcje wydajności z naszego landingu, w tym Safari na iPhonie;
  - SEO, dostępność i lista kontrolna.
- **Wyjątki Kursu na LDEK (sekcja 12):** tabela rzeczy, których bot nie może przenieść do zenit stomatologii ani Crux, np. przycisk 28 px, ciemny motyw „szałwia” i ciemniejszy fokus.
- **`prompt-dla-bota.md`:** gotowy prompt do wklejenia w Claude albo Cursora.
- **`szablon/index.html`:** strona startowa zenit.stomatologia w kierunku „Zieleń”. Ładuje prawdziwe tokeny, font, logo, numery gabinetów i szałwię z folderu marki. Sprawdziłem ją na 1440 px i 390 px.
- **`kurs-na-ldek/tokens-kurs-na-ldek.css`:** role Kursu skopiowane z kodu.

W systemie projektowym Kursu poprawiłem błąd o ZENIT LABS (to nie granat i złoto) i dodałem odsyłacz do tego folderu.

## PR-y

| PR | Co to | Stan | Moja rekomendacja |
| --- | --- | --- | --- |
| **#267** Poczta info@zenitlabs.pl | wczorajsza zakładka w Skrzynce | gotowy | merge |
| **#217** Landing: tło `main` | 2 linijki, poprawka kontrastu po fixie Safari | gotowy, nigdy nie wszedł | merge. Możliwe, że to on naprawi czerwone testy audytu na mainie |
| **#174** DECYZJE 71: perio bez scalania | wpis do dziennika decyzji | konflikt, ale numer 71 nadal jest wolny | wstawię go ręcznie na właściwe miejsce i zamknę PR |
| **#149** Usuń kalkulator kosztów | kasuje `/kalkulator`, ok. 5,5 tys. linii | gotowy, kalkulator wciąż jest w aplikacji | **Twoja decyzja:** usuwamy czy zostaje? |
| **#46** Bliźniak zamiast powtórki błędu | funkcja z 8 października, wymaga migracji bazy | konflikt, nieaktualny | **Twoja decyzja:** zamknąć czy odświeżyć i wdrożyć? Na zamknięciu nic nie tracimy, kod zostaje w historii |

Napisz na przykład „267, 217 merguj, 174 ogarnij, 149 usuń, 46 zamknij” albo inaczej, jak zdecydujesz, i wszystko zrobię.

[attachment: STRONY-WWW.md]

[attachment: prompt-dla-bota.md]

[attachment: README.md]

## Human

267 merge, 217 wyjebane, landing jest okej (chyba ze to realne issue?), 174 zrob jak nalezy, 149 wykonaj, 46 zamykamy

## Assistant

_[Claude used Bash]_

Main jest dziś cały zielony, łącznie z audytem kontrastu, więc #217 rzeczywiście nie jest potrzebny. Sprawdzam jeszcze CI obu PR-ów do merge'a.

_[Claude used Bash]_

Obu nie scalę na ślepo. #267 oblewa strażników (ESLint, marka, i18n), a #149 ma czerwone audyty, prawdopodobnie przez starą bazę z 16 listopada. Sprawdzam przyczyny.

_[Claude used Bash]_

Strażnik marki złapał w Poczcie 2 hexy i jedno `bg-white`. Czyli zabezpieczenie działa. Poprawiam to na gałęzi PR-a.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Strażnik marki jest czysty. Wypycham poprawkę do #267, a #149 przestawiam na aktualny main, żeby audyty przeszły na świeżej bazie.

_[Claude used Bash]_

While CI runs, I'll handle #174 properly and close #217 and #46.

_[Claude used Bash]_

_[Claude used Bash]_

Teraz czekam na CI #267 i #149.

_[Claude used Bash]_

Oba całe zielone. Merguję #267, potem #149, i czekam na wdrożenie produkcyjne.

_[Claude used Bash]_

_[Claude used Bash]_

Wszystkie PR-y są posprzątane, na liście otwartych nie zostało nic.

- **#267 Poczta (info@zenitlabs.pl):** zmergowana i na produkcji. Najpierw zatrzymał ją strażnik marki, bo ramka z treścią maila miała wpisane na sztywno dwa kolory (hex) i białe tło `bg-white`. Ramka to osobny dokument, który nie widzi kolorów aplikacji, więc kolory zostały, tylko przeniosłem je do stałych z opisanym wyjątkiem, a tło zamieniłem na `bg-paper`. Wszystkie sprawdzenia przeszły.
- **#149 kalkulator:** usunięty. PR był na bazie z 16 listopada, więc przestawiłem go na aktualny main, testy przeszły i dopiero wtedy go scaliłem. `kursnaldek.pl/kalkulator` zwraca teraz 404.
- **#174 decyzja 71:** wpis wstawiłem na jego miejsce między 70 a 72 i zmergowałem jako #269. Stary PR zamknięty z komentarzem.
- **#217 tło `main` na landingu:** zamknięty. To nie był realny problem: audyt kontrastu na mainie przechodzi we wszystkich 6 wariantach.
- **#46 bliźniak zamiast powtórki błędu:** zamknięty, kod został w historii PR-a.

Główna strona otwiera się normalnie, a panel admina wymaga logowania.

Muszę poprawić to, co mówiłem wcześniej: na mainie nie ma już czerwonych sprawdzeń, wszystkie są zielone.

Jedna rzecz do sprawdzenia w Poczcie: jeśli zakładka pokaże komunikat o braku dostępu, klucz Resend w Vercelu ma za małe uprawnienia. Wtedy trzeba go podmienić na klucz z pełnym dostępem (Full access), tak jak opisałem wczoraj.

## Human

wszystko dziala jak nalezy

## Assistant

To super, że Poczta czyta skrzynkę. Klucz Resend ma więc wystarczające uprawnienia i z tamtej listy nic już nie zostało.

Na dziś zamknięte:
- **System projektowy Kursu na LDEK** na marce 1.0.
- **Folder `strony-www`** w Materiałach marki, dla botów budujących strony zenit stomatologii, Crux i ZENIT LABS.
- **Stare opisy marki** w repo i w projekcie posprzątane.
- **Zero otwartych PR-ów**, a main ma wszystkie sprawdzenia na zielono.

Na później zostaje decyzja, które rozjazdy Kursu z zenit 1.2 zapisujemy jako stały wyjątek, a które wyrównujemy. Tabela jest w sekcji 12 pliku `STRONY-WWW.md`, wrócimy do niej, kiedy będziesz chciał.
