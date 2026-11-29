# Claude skill installation

## Assistant

_[Claude used prepare_session]_

## Human

to jest claude skill. Dodasz go do siebie?

## Assistant

Zerknę najpierw, co siedzi w tym folderze.

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

Skill to sporo więcej niż jeden plik — sprawdzę SKILL.md, bo od niego zależy, co da się przenieść.

_[Claude used mcp__remote-devices__device_bash]_

Mogę, ale jest jeden haczyk — i lepiej, żebyś wiedział o nim teraz, a nie po tym, jak skill zacznie się sypać.

**Problem:** moje narzędzie do zapisywania skilli przyjmuje tylko jeden plik, `SKILL.md`. A Anatomy to prawie cały projekt: 147 plików, ok. 12 MB. Sam `SKILL.md` to tylko instrukcja obsługi, która cały czas odsyła do reszty:

- `kit/` – silnik izometryczny, w tym `iso-kit`, `lathe`, `tube`, `audit` i `gl`. Bez niego nie powstanie ani jedna figura.
- `references/` – 9 plików, w tym `craft.md`, `kit.md`, `webgl.md`, `verify.md` i `3d.md`. Skill każe je czytać przed projektowaniem.
- `scripts/` – zrzuty ekranu w headless Chrome, sprawdzanie linii i audyt.
- `examples/` – 8 gotowych figur, na których skill się wzoruje.

Gdybym zapisał sam `SKILL.md`, dostałbyś instrukcję obsługi bez maszyny. Claude wiedziałby, czego szukać, ale niczego by nie znalazł.

**Jak zainstalować go w całości:**

- **W Claude (web/desktop):** wgraj go jako ZIP w ustawieniach skilli (sekcja Skills przy możliwościach). Jeśli pobrałeś go z GitHuba jako `anatomy-main.zip`, ten plik powinien już leżeć w Downloads. Jeśli wyskoczy błąd rozmiaru, zrobię Ci odchudzony ZIP. Wywalę z niego rzeczy niepotrzebne do działania: gify i zdjęcia z `.github/assets`, testy i fixtures PNG.
- **W Claude Code (terminal):** `npx skills add wheresryan22/anatomy -g -a claude-code`, a potem `/anatomy ...`.

Do działania potrzebuje Node 20.10+ i Chrome/Chromium. W moim workspace oba są, więc po instalacji powinien u mnie śmigać.

Co do samej treści: przeczytałem cały `SKILL.md` i nie znalazłem w nim nic podejrzanego. Jedyna rzecz, która wysyła coś na zewnątrz, to `publish.mjs`, czyli publikacja figury w ich galerii. Według instrukcji odpala się tylko na wyraźną prośbę. Skill robi interaktywne figury izometryczne, w których mechanizm jest wyjaśnieniem, np. cache jako zamek bębenkowy. Pod Kurs na LDEK mogłoby z tego wyjść coś fajnego, np. artykulator albo kątnica z przekładnią jako „żywy” schemat.

Robić Ci ten odchudzony ZIP, czy najpierw spróbujesz wgrać oryginał?

## Human

Last login: Fri Oct  9 01:05:08 on ttys000

The default interactive shell is now zsh.
To update your account to use zsh, please run `chsh -s /bin/zsh`.
For more details, please visit https://support.apple.com/kb/HT208050.
MacBook-Pro-M1Max:~ miuoshk$ npx skills add wheresryan22/anatomy -g -a claude-code
Need to install the following packages:
skills@1.7.2
Ok to proceed? (y) y


███████╗██╗  ██╗██╗██╗     ██╗     ███████╗
██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝
███████╗█████╔╝ ██║██║     ██║     ███████╗
╚════██║██╔═██╗ ██║██║     ██║     ╚════██║
███████║██║  ██╗██║███████╗███████╗███████║
╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝

┌   skills 
│
◇  Source: https://github.com/wheresryan22/anatomy.git
│
◇  Repository cloned
│
◇  Found 1 skill
│
●  Skill: anatomy
│
│  Build crafted, highly detailed, interactive isometric SVG figures that explain a technical idea as a real physical object (a test rig, a dial gauge, a cabinet of drawers, a plotter, a lock), with many small precise solid parts, four-tone shading, correct painter's order, a framed card with title, hint and live readout, and calm eased motion. Use this whenever someone wants an isometric illustration, an explanatory diagram or figure for docs, a blog post, a landing page or an article, a "Linear-style" or "premium" technical drawing, an interactive explainer, or an SVG that shows how a system, algorithm or component works, even if they never say "isometric". Works framework-free (TypeScript/JS that writes SVG and HTML) and in React/Next.js, and can add realistic WebGL shaders (fire, exhaust, water, caustics, lamp light) that live inside the drawing in the same isometric perspective. Also publishes a finished figure to the Anatomy community gallery when asked.

│
◇  Installation Summary ─────╮
│                            │
│  ~/.agents/skills/anatomy  │
│    copy → Claude Code      │
│                            │
├────────────────────────────╯
│
◇  Security Risk Assessments ─────────────────────────────╮
│                                                         │
│           Gen               Socket            Snyk      │
│  anatomy  Safe              0 alerts          Low Risk  │
│                                                         │
│  Details: https://skills.sh/wheresryan22/anatomy        │
│                                                         │
├─────────────────────────────────────────────────────────╯
│
◇  Proceed with installation?
│  Yes
│
◇  Installation complete

│
◇  Installed 1 skill ────────────╮
│                                │
│  ✓ anatomy (copied)            │
│    → ~/.claude/skills/anatomy  │
│                                │
├────────────────────────────────╯

│
└  Done!  Review skills before use; they run with full agent permissions.

MacBook-Pro-M1Max:~ miuoshk$ ~/.claude/skills/anatomy
-bash: /Users/miuoshk/.claude/skills/anatomy: is a directory
MacBook-Pro-M1Max:~ miuoshk$ 

wgralem go chyba xd

## Assistant

Wgrałeś, wszystko poszło jak trzeba. Instalator pokazał „Installation complete” i skill siedzi w `~/.claude/skills/anatomy`.

Ten `-bash: ... is a directory` to nie błąd instalacji. Wpisałeś samą ścieżkę do folderu, więc bash próbował go odpalić jak program, a folderu nie da się „uruchomić”. Żeby zajrzeć do środka, wpisz:

```sh
ls ~/.claude/skills/anatomy
```

Powinieneś zobaczyć `SKILL.md`, `kit/`, `references/`, `scripts/` i `examples/`.

**Gdzie ten skill działa:**

- **Claude Code w terminalu na Twoim Macu – tak.** Instalator wrzucił go właśnie tam. Odpalasz `claude` w terminalu, a potem np. `/anatomy wyjaśnij, jak działa kątnica z przekładnią, interaktywnie`. Gdyby polecenie `claude` nie działało, to znaczy, że nie masz zainstalowanego Claude Code. Daj znać, to przeprowadzę Cię przez instalację.
- **Ta rozmowa i claude.ai (web/desktop) – nie.** Te miejsca nie czytają folderu `~/.claude/skills` na Twoim Macu, tylko skille z Twojego konta. Żeby mieć Anatomy także tutaj, trzeba go wgrać jako ZIP w ustawieniach skilli na koncie.

Sprawdź jeszcze `node -v`. Skill wymaga Node 20.10 lub nowszego. Skoro `npx` zadziałało, to Node na pewno masz, chodzi tylko o wersję.

Chcesz go też tutaj? Spakuję Ci wtedy ZIP z folderu `anatomy-main` i od razu go odchudzę, żeby zmieścił się w limicie uploadu.

## Human

czyli tu nie pojdzie i jedynie claude code?

## Assistant

Pójdzie też tutaj, tylko inną drogą. Terminal wrzucił skill do Claude Code, a tutaj trzeba go wgrać jako ZIP na Twoje konto. Pakuję Ci go od razu.

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

Nie tylko Claude Code, tutaj też pójdzie. Spakowałem Ci go do ZIP-a do wgrania na konto: plik `anatomy-skill.zip` leży w Twoim folderze `anatomy-main` w Downloads.

Odchudziłem go z ~12 MB do 0,6 MB. Wyrzuciłem gotowe strony HTML z przykładów, bo każdy przykład ma swój `build.mjs`, który je odtwarza. Do tego poszły testy, `.github` i pliki dla kontrybutorów. Cały silnik (`kit`), instrukcje (`references`), skrypty i kod przykładów zostały.

**Różnica między dwoma miejscami:**

- **Claude Code na Macu:** już działa, bo instalacja z terminala zrobiła swoje. Odpalasz `claude`, a potem `/anatomy ...`.
- **Tutaj i na claude.ai:** te miejsca biorą skille z Twojego konta, a nie z folderu na Macu. Dlatego trzeba wgrać ten ZIP w ustawieniach skilli. U mnie w workspace są Node i Chromium, więc skill będzie mógł tu budować figury i robić sobie zrzuty do kontroli.

Po wgraniu odpal nową rozmowę i napisz np. „zrób figurę Anatomy: jak działa kątnica z przekładnią”. Powinien sam się podpiąć.

## Human

czyli mam cos zrobic czy gotowy?

## Assistant

Masz do zrobienia jedną rzecz, i to tylko jeśli chcesz Anatomy także tutaj.

- **Claude Code w terminalu:** nic nie musisz robić, skill już tam działa.
- **Tutaj i na claude.ai:** musisz wgrać ZIP-a samodzielnie, bo ja nie mam dostępu do ustawień Twojego konta. Zajmie to około 30 sekund:
  1. Otwórz claude.ai i wejdź w **Ustawienia**. Skille są zwykle w sekcji **Capabilities / Możliwości**.
  2. Przy **Skills** kliknij dodawanie lub upload skilla.
  3. Wybierz plik `Downloads/anatomy-main/anatomy-skill.zip`.
  4. Upewnij się, że skill jest włączony.

Potem otwórz nową rozmowę i możesz z niego korzystać. Gdyby upload rzucił jakimś błędem, wklej mi jego treść i poprawię paczkę.

## Human

nazwałem go anatomia konstrukcji, zobacz czy jest xd

## Assistant

Jest. Widzę go u siebie na liście skilli jako **anatomia-konstrukcji**, z pełnym opisem Anatomy, więc wgrałeś go poprawnie.

Masz go teraz w dwóch miejscach:

- **Claude Code na Macu:** wywołujesz go przez `/anatomy`.
- **Tutaj i na claude.ai:** jako **anatomia-konstrukcji**. Nie musisz go wywoływać po nazwie. Wystarczy, że poprosisz o interaktywną figurę albo schemat izometryczny, który pokazuje, jak coś działa, a skill sam się podepnie.

Na pierwszy test proponuję małą figurę, coś w rodzaju „kątnicy z przekładnią: kręcisz pokrętłem i widzisz przełożenie 1:5 na wiertle”. Taką rzecz da się zrobić w mniej niż godzinę, a od razu zobaczysz, co ten skill potrafi.

## Human

a jakbym chcial np. zarequestować znieczulenie halstedem xD ile by to generowal?

## Assistant

Da się to zrobić, a ten temat wręcz pasuje do filozofii skilla. Anatomy nie rysuje schematu ze strzałkami, tylko buduje fizyczny obiekt, którego działanie jest wyjaśnieniem. Przy Halstedzie takim obiektem jest naturalnie **fantom stomatologiczny na stanowisku ćwiczeniowym**. Ile by to trwało, zależy od wybranego rozmiaru. Skill ma trzy:

- **Figure – poniżej godziny, 40–80 części.** Żuchwa fantomu na statywie z widocznym otworem żuchwy i języczkiem. Strzykawka karpulowa jedzie na prowadnicy od strony przedtrzonowców przeciwległych, tak jak na zajęciach, a obok wisi czujnik zegarowy z głębokością wkłucia. Najeżdżasz kursorem albo przesuwasz suwak, a igła wchodzi ok. 1 cm nad płaszczyzną zgryzu w przestrzeń skrzydłowo-żuchwową. Przy ok. 20–25 mm następuje kontakt z kością, potem cofnięcie o ~1 mm, aspiracja i podanie. W rogu karty widać readout: głębokość, faza zabiegu i podana objętość (~1,5–1,8 ml).
- **Hero – około 2–4 godzin, 80–150 części.** Wszystko z wersji Figure plus nerwy jako prawdziwe przewody: n. alveolaris inferior wchodzi do kanału żuchwy, obok biegnie n. lingualis. Do tego warstwa WebGL, w której znieczulenie rozlewa się w przestrzeni skrzydłowo-żuchwowej. Gdy dawka dojdzie do nerwu, „gasną” podświetlone strefy, czyli zęby połowy żuchwy, warga, a przy objęciu n. lingualis także język. Na tym etapie robi się z tego naprawdę dobry materiał dydaktyczny.
- **Epic – 6 godzin i więcej.** Cała czaszka, obrót w 3D, warianty techniki (Gow-Gates, Vazirani-Akinosi) i wizualizacja błędów, np. za głębokie wkłucie do ślinianki przyusznej, czyli porażenie n. VII. Skill każe tego nie zaczynać bez Twojej wyraźnej decyzji i ma rację.

Jedno uczciwe zastrzeżenie. Kit jest zrobiony pod obrabiane części: walce, płyty i rury. Organiczne kształty, takie jak krzywizna żuchwy czy wyrostek dziobiasty, wyjdą stylizowane, bardziej jak model z gabinetu anatomii niż prawdziwa kość. Przy ujęciu „fantom na stanowisku” to akurat zaleta, a nie wada.

Gdybyś myślał o tym pod Kurs na LDEK, wybrałbym **Hero**. Wersja Figure pokazuje, gdzie wkłuć igłę. Hero pokazuje dodatkowo, dlaczego drętwieje akurat ten obszar, czyli cały ciąg przyczynowo-skutkowy, a o ten chodzi w nauce.

## Human

a cos prostego? nie wiem, anatomia zeba rozbieralna z podzialem na szkliwo, zebine, miazge xd

## Assistant

To już jest Figure, czyli najmniejszy rozmiar. Zajęłoby **poniżej godziny**. Ząb pasuje do tego kitu wręcz idealnie, z dwóch powodów:

- **Kształt:** kieł czy przedtrzonowiec to w przybliżeniu bryła obrotowa, a kit ma do tego `lathe.mjs`, czyli toczenie brył na „tokarce”. Każda warstwa to osobny „toczony” profil włożony jedna w drugą jak matrioszka.
- **Rozbieranie:** pokazywanie rozkładanego modelu to dokładnie to, co robi przykład z silnikiem rakietowym. Najeżdżasz kursorem i warstwy odjeżdżają od siebie na sprężynkach.

**Jak bym to zbudował:**

- **Obiekt:** dydaktyczny model zęba na podstawce z tabliczką. Jeden ząb, najlepiej kieł albo przedtrzonowiec. Jednokorzeniowy toczy się czysto, a trzonowiec z trzema korzeniami to już osobna liga.
- **Warstwy, od zewnątrz:**
  - dziąsło i kość wyrostka zębodołowego jako „gniazdo” w podstawce
  - ozębna jako cienka szczelina
  - cement na korzeniu
  - szkliwo na koronie
  - zębina
  - miazga: komora plus kanał, a w niej naczynie i nerw jako przewody wchodzące przez otwór wierzchołkowy
- **Interakcja:** hover albo klawisz rozkłada model na warstwy. Kliknięcie w warstwę podświetla ją jako ten jeden akcent, na który ma patrzeć czytelnik.
- **Readout w rogu:** nazwa warstwy, jej skład mineralny (szkliwo ~96%, zębina ~70%, cement ~45–50%, miazga to tkanka miękka) i jedna konkretna cecha, np. „szkliwo: nie regeneruje się, brak komórek”, „zębina: kanaliki → nadwrażliwość”.

Zastrzeżenie jak wcześniej: kształt wyjdzie jak porządny model z pracowni, a nie fotorealistyczna anatomia. Do nauki warstw to w zupełności wystarczy.

Mam to zrobić? Jeśli nic nie wybierzesz, biorę **kła**, bo ma najładniejszy profil i jeden korzeń.

## Human

ile to zajmie i ile usage zezre?

## Assistant

**Czas:** realnie **30–60 minut** mojej pracy. Ty w tym czasie nic nie robisz, wracasz po gotową figurę.

**Usage:** dokładnej liczby nie podam, bo nie widzę limitów Twojego planu. Mogę za to rozpisać, co go zjada:

- **Czytanie instrukcji skilla:** sam `SKILL.md` to ~8 tys. tokenów. Do tego dochodzą referencje, które skill każe przeczytać przed robotą: `craft.md`, `kit.md`, `motion.md` i `verify.md`. Razem wychodzi rząd **50–80 tys. tokenów** wczytanych na start.
- **Budowa:** pisanie geometrii, build i poprawki, kilkanaście do kilkudziesięciu kroków.
- **Weryfikacja, czyli najdroższa część:** skill wymaga zrzutów w ciemnym i jasnym motywie, na desktopie i na telefonie, plus zbliżeń 4× na każde połączenie warstw. Każdy obrazek, który oglądam, kosztuje tokeny, a każda poprawka oznacza kolejną rundę.
- **Efekt kuli śnieżnej:** przy każdym kroku cały dotychczasowy kontekst idzie jeszcze raz. Większość jest cache'owana, więc jest tańsza, ale się sumuje.

**Dla porównania:** to jak solidna sesja kodowania średniego feature'a. Zjada wyraźnie więcej niż zwykła rozmowa, ale nie jest to batch 100 pytań do LDEK z fabryki. Na planie Max to raczej kawałek jednego okna limitu niż cały dzień.

**Jak to przyciąć, jeśli chcesz oszczędzić:**

- **Tylko ciemny motyw**, bez jasnego. Odpada połowa zrzutów.
- **Lżejsza weryfikacja**, czyli kilka kluczowych zbliżeń zamiast pełnej serii 4×. Ryzyko jest takie, że gdzieś zostanie krzywa krawędź, którą wyłapiesz dopiero Ty.
- **Bez naczynia i nerwu w miazdze**, bo przewody to najwięcej audytów. Moim zdaniem szkoda, bo to najfajniejszy detal.

Po wszystkim mogę odpalić **explain-usage** i pokazać, ile realnie poszło. Będziesz wtedy wiedział, czy następne figury robić w pełnej wersji. Działam w wersji pełnej czy przyciętej?

## Human

```
/plugin marketplace add cathrynlavery/diagram-design
/plugin install diagram-design@diagram-design
```

## Assistant

To są komendy dla Claude Code w terminalu, tutaj nie zadziałają. Zajrzę do tego repo, żeby sprawdzić, co w nim jest i czy da się to przenieść tutaj tak jak Anatomy.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: diagram-design.zip**

Te dwie komendy to slash commands z Claude Code. Działają tylko po odpaleniu `claude` i wpisaniu ich w jego prompt, a nie w zwykłym bashu. Tutaj nie zadziałają w ogóle, więc zrobiłem to samo co z Anatomy: pobrałem repo, sprawdziłem je i spakowałem skill do `diagram-design.zip`.

**Co to jest:** skill do „normalnych”, eleganckich diagramów jako HTML/SVG. Ma 45 typów, m.in.:

- flowchart
- sequence
- state machine
- timeline
- Venn
- piramida
- heatmapa
- Gantt
- exploded view

Ma też import z draw.io, Mermaida i Excalidraw. Uzupełnia się z Anatomy:

- **Anatomy:** jedna dopieszczona, interaktywna maszyna, dużo roboty i dużo usage.
- **diagram-design:** szybki, czysty schemat w stylu redakcyjnym, z celowo małą liczbą elementów (maks. 9 węzłów). Pasuje do algorytmów postępowania, kaskady krzepnięcia czy osi czasu ząbkowania.

**Bezpieczeństwo:** przeczytałem cały `SKILL.md` i sprawdziłem skrypty. To tylko parsery i walidatory w Pythonie, nic nie łączy się z siecią. Nie ma hooków ani serwerów MCP.

**Co masz zrobić:**

- **Tutaj i na claude.ai:** wgraj `diagram-design.zip` w ustawieniach skilli, dokładnie tak jak wcześniej Anatomy.
- **Claude Code na Macu:** w terminalu wpisz `claude`, a dopiero w jego prompcie wklej te dwie komendy `/plugin ...`. W wersji pluginowej dostaniesz dodatkowo gotowe komendy typu `/import-mermaid` czy `/export-diagram`, których w ZIP-ie nie ma.

Przy pierwszym diagramie skill zapyta o styl: kolory i fonty. Możesz od razu podpiąć brand ZENIT / Kurs na LDEK, żeby wszystkie schematy wyglądały spójnie z platformą.

## Human

no kurwa xd Zip contains too many files (maximum 200)

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: diagram-design.zip**

Moja wina, nie sprawdziłem limitu liczby plików, tylko wagę paczki. Nowy `diagram-design.zip` ma 148 pozycji, licząc razem z folderami, więc mieści się pod limitem 200. Wgraj go tak samo jak poprzednio.

**Co zostało w paczce:**

- `SKILL.md`
- wszystkie 63 referencje
- wszystkie skrypty
- wszystkie szablony: jasny, ciemny, full, motion i terminal
- galeria ikon
- po jednym przykładzie na każdy typ diagramu

**Co wyleciało:** tylko przykłady w wariantach ciemnym, „full” i animowanym. Funkcje skilla zostały te same, bo warianty buduje z szablonów, a przykłady służyły tylko jako ściąga. Może się zdarzyć, że przy jakimś typie w wersji dark sięgnie po wzorzec, którego już nie ma. Wtedy zbuduje go z szablonu, co najwyżej odrobinę mniej dopieszczony za pierwszym razem.

## Human

bo nie ma innej opcji zeby inaczej to wgrac?

## Assistant

Na claude.ai, o ile mi wiadomo, są tylko dwie drogi:

- **Upload ZIP-a w ustawieniach skilli**, z tym limitem 200 plików.
- **Moja karta „zapisz skill”**, ale ona przyjmuje wyłącznie sam `SKILL.md`, bez żadnych dodatkowych plików. Przy skillach z referencjami i skryptami odpada.

Instalacja przez marketplace pluginów (`/plugin ...`) jest w Claude Code i tam limitów nie ma. Na koncie claude.ai pluginy z zewnętrznych repo dodaje admin organizacji. Na planie indywidualnym nie znam takiej opcji, ale mogę się mylić, bo interfejs ustawień się zmienia.

**Dwa obejścia, gdyby odchudzanie Ci nie pasowało:**

- **Spakowanie przykładów do jednego pliku.** Wszystkie 207 przykładów idzie do jednego `examples.tar.gz` w folderze skilla, który liczy się jako 1 plik zamiast 207. Do `SKILL.md` dopisuję jedną linijkę: „jeśli potrzebujesz przykładu, rozpakuj archiwum”. Mamy wtedy 100% zawartości i ok. 80 pozycji w ZIP-ie. Minus jest taki, że to moja modyfikacja oryginału, więc przy aktualizacji skilla trzeba ją powtórzyć.
- **Dociąganie z GitHuba w locie.** Skill zostaje odchudzony, a gdy brakuje mu przykładu, robi `git clone` repo. Mój workspace ma dostęp do GitHuba, więc to działa, ale przy każdym użyciu kosztuje kilka sekund i trochę usage.

Moim zdaniem obecna odchudzona wersja w zupełności wystarczy, bo wyleciały tylko duplikaty w innych kolorach. Gdybyś jednak chciał mieć wszystko, zrób wariant z archiwum. To 2 minuty roboty.
