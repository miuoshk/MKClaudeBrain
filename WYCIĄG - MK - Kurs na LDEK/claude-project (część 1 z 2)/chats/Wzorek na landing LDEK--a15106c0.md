# Wzorek na landing LDEK

## Human

Czy nie pasowałoby dać tutaj na landingu na tym zielonym jakiegoś wzorku?

[attachment: Zrzut ekranu 2026-11-18 o 02.53.17.png]

## Assistant

Tak, pasowałoby, tylko bardzo subtelnie. Ten zielony jest teraz płaski jak tablica szkolna. Ilustracja zęba na okładce jest w stylu sztychu, więc tło wygląda przy niej trochę cyfrowo i pusto. Wzór ma tu dodać fakturę i głębię, a nie dekorację. Jeśli ktoś go zauważy w pierwszej sekundzie, to jest za mocny.

**Opcje, od najbezpieczniejszej:**

- **Ziarno papieru (grain).** Delikatny szum o kryciu 4–6%. Zieleń zaczyna wyglądać jak okładka prawdziwej książki, a to pasuje do motywu „Podręcznika”. Ryzyko jest zerowe i to jest baza, którą bym dał niezależnie od reszty.
- **Linie Retziusa (moja faworytka).** Bardzo cienkie, kremowe, koncentryczne łuki rozchodzące się od książki, jak linie przyrostowe szkliwa w szlifie. Laik zobaczy elegancką topografię, a stomatolog złapie nawiązanie. Daje to brandowi własny motyw zamiast generycznego tła z SaaS-a. Do tego rymuje się z okręgiem na okładce.
- **Siatka milimetrowa.** Klimat atlasu anatomicznego i zeszytu. Fajna, ale bardziej „techniczna” i chłodniejsza niż reszta brandu.
- **Winieta i poświata za książką.** Lekko jaśniejsza plama zieleni za mockupem, ciemniejsze rogi. To nie wzór, ale samo w sobie daje sporą głębię.

**Czego unikać:**
- Powtarzanych ikonek zębów, szczoteczek i wierteł. To od razu wygląda jak tapeta w poczekalni u dentysty.
- Kropek i gridu z kropek, bo to wygląda jak każdy startup z 2021.
- Czegokolwiek, co leży pod nagłówkiem. Krem na zieleni ma teraz świetny kontrast, nie psuj go.

**Jak bym to złożył:** grain na całej sekcji + linie Retziusa wychodzące od książki i wygaszone maską, zanim dojdą do tekstu + lekka poświata za mockupem. CSS na start (kolory dobrałem na oko ze screena, podmień na swoje tokeny):

```css
.hero {
  position: relative;
  isolation: isolate;
  background:
    radial-gradient(ellipse 50% 40% at 50% 85%, rgba(239,229,204,.06), transparent 70%),
    #213a2e;
}

/* ziarno papieru */
.hero::before {
  content: "";
  position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .94 0 0 0 0 .9 0 0 0 0 .8 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: .07;
}

/* linie Retziusa od książki */
.hero::after {
  content: "";
  position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: repeating-radial-gradient(
    circle at 50% 88%,
    transparent 0 38px,
    rgba(239,229,204,.07) 38px 39px
  );
  -webkit-mask-image: radial-gradient(ellipse 55% 50% at 50% 88%, #000 25%, transparent 72%);
          mask-image: radial-gradient(ellipse 55% 50% at 50% 88%, #000 25%, transparent 72%);
}
```

Krycie linii (`.07`) i odstęp (`38px`) to dwa pokrętła do dostrojenia na żywo. Jeśli linie sięgają pod nagłówek, zmniejsz pierwszą wartość w masce (`55%`). Grain jest tu zwykłym SVG w data-URI i waży około 400 bajtów, więc nie wpływa na wydajność.

Jak chcesz, wrzucę te 2–3 warianty na makietę tego hero, żebyś porównał je obok siebie przed wdrożeniem.

## Human

takie ma warta Poznań np. rozumiesz, taką piękną plątaninę. zastanawiam się, czy jesteś w stanie wygenerować podobny motyw z naszych rycin kwiatowych, rycin zębów etc - taką tożsamość kursu na LDEK.

[attachment: warta-background.jpg]

## Assistant

Rozumiem. To jest „tapeta tożsamościowa”: gęsta plątanina z własnych motywów, w jednym tonie ciemniejszej zieleni na zieleni. Najpierw zobaczę, jakie ryciny są w folderze.

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

**Claude shared: mockup-hero-subtelny.jpg, mockup-hero-wyrazny.jpg**

**Claude shared: kursnaldek-wzor-subtelny-2000.webp, kursnaldek-wzor-wyrazny-2000.webp, kursnaldek-wzor-przezroczysty-2000.png, tile3.py**

Zrobiłem wzór w stylu tego z Warty. Jest złożony tylko z Waszych rycin: zioła z atlasu botanicznego, trzonowiec, przekrój zęba, zęby mleczne, łuk zębowy, czaszka, mózg i trochę narzędzi. Wszystko oplatają pnącza ze spiralnymi wąsami i drobnymi listkami, a luki wypełniają kropki i kółeczka jak u Warty. Całość jest w jednym kolorze, ciemniejszej zieleni na Waszym tle `#20392b`. To kafel 2000×2000, który powtarza się bez widocznych szwów.

**Co dostajesz:**
- **mockup-hero-subtelny / mockup-hero-wyrazny** to Twój zrzut z podmienionym tłem. Za nagłówkiem wzór jest przygaszony, więc tekst zostaje czytelny.
- **kursnaldek-wzor-subtelny-2000.webp** (87 KB): ten wariant polecam na hero.
- **kursnaldek-wzor-wyrazny-2000.webp** (131 KB): mocniejszy, w stylu Warty. Pasuje na stopkę, sekcje przejściowe, merch, tło social media i okładki.
- **kursnaldek-wzor-przezroczysty-2000.png**: sam wzór na przezroczystym tle, do kładzenia na dowolny kolor.
- **tile3.py**: generator. Zmieniasz `seed` i dostajesz nowy, unikalny układ, np. inny kafel na każdą sekcję.

**Wdrożenie:**
```css
.hero {
  position: relative;
  isolation: isolate;
  background: #20392b url('/img/kursnaldek-wzor-subtelny-2000.webp') repeat;
  background-size: 1000px;          /* kafel 2000 px = ostry na retinie */
}
.hero::before {                     /* wygaszenie za nagłówkiem */
  content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none;
  background: radial-gradient(ellipse 45% 35% at 50% 35%, #20392b 30%, transparent 100%);
}
```

**Moja ocena:**
- To już działa jako tożsamość. Z daleka widać elegancką plątaninę, z bliska zęby i zioła.
- Na hero dałbym wariant subtelny. Wyraźny walczy z okładką książki o uwagę.
- Do poprawy jest wierność rycin. Wziąłem uproszczone wersje „48px”, bo przy tej skali lepiej trzymają kształt. Część narzędzi (dźwignie, skalery) w małej skali wygląda jak patyczki, dlatego jest ich mało. Gdyby wzór miał iść na druk, np. na wyklejkę podręcznika albo bluzy, zrobiłbym wersję z pełnych SVG w wyższej rozdzielczości.
- To raster, nie wektor. Wersja SVG byłaby bardzo ciężka przez kreskowanie rycin, a WebP 87 KB to dla strony optymalny wybór.

Jeśli chcesz, mogę przerzucić proporcje, np. więcej zębów i mniej ziół, albo wyrzucić narzędzia całkiem. Mogę też zapisać pliki od razu do folderu z rycinami.

## Human

calkiem niezle! w folderze jest jeszcze plik tura5-luki zebowe. też z niej mozna skorzystac. do zmiany: jedna roslinka wyglada jak owad xD, w dwoch kwiatostany sa za duze i się zbyt rzucaja w oczy. moze jakis nie wiem, krasnodrzew? albo wiecej takich pnacz lisciastych? :) kombinuj. idziemy w dobrym kierunku.

[attachment: Zrzut ekranu 2026-11-18 o 03.07.49.png]

[attachment: Zrzut ekranu 2026-11-18 o 03.07.44.png]

[attachment: Zrzut ekranu 2026-11-18 o 03.07.39.png]

## Assistant

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

**Claude shared: mockup-hero-wyrazny.jpg, mockup-hero-subtelny.jpg, prev_C_crop.jpg**

**Claude shared: kursnaldek-wzor-subtelny-2000.webp, kursnaldek-wzor-wyrazny-2000.webp, kursnaldek-wzor-przezroczysty-2000.png, tile4.py**

Zrobiłem wersję 2 wzoru: bez owada i bez przerośniętych kwiatów, z większą liczbą pnączy liściastych i z zębami z tura5.

**Co się zmieniło:**
- **Owad i za duże kwiatostany wypadły.** To były wycinki detali z tablic botanicznych: przekrój kwiatu rumianku, kwiat mięty i kłącze kurkumy z korzonkami, czyli ten „owad”. W uproszczonej wersji 48px były zbyt pełnymi plamami. Usunąłem wszystkie takie wycinki, więc zostały same całe rośliny.
- **Krasnodrzew już tam był.** Krasnodrzew pospolity to *Erythroxylum coca*, a w zestawie siedział jako `405_erythroxylon_coca`. Dałem mu teraz podwójną wagę, więc pojawia się częściej.
- **Pnącza liściaste.** Dodałem nowy typ łodygi, coś w rodzaju bluszczu. Liście wyrastają naprzemiennie, mają ogonek i wyciętą żyłkę środkową, a spirala pojawia się tylko od czasu do czasu. Główne pnącza to teraz mniej więcej 9 bluszczy i 7 łodyg ze spiralami. W lukach rosną też mniejsze pnącza obu rodzajów.
- **Tura5:** szereg szczęki i żuchwy rozciąłem na 16 pojedynczych zębów (siekacze, kły, przedtrzonowce, trzonowce z korzeniami). Zęby są teraz najczęstszym motywem stomatologicznym. Doszedł też dolny łuk zębowy. Zamiast całych szeregów i zębów mlecznych są właśnie pojedyncze zęby.
- **Narzędzi jest mniej,** około 3% elementów, bo w małej skali wyglądały jak patyczki.

**Co jeszcze zgrzyta:**
- Zęby po obrocie czasem wyglądają jak marchewki, szczególnie pojedyncze siekacze leżące bokiem. Mogę ograniczyć ich obrót do ±30° od pionu. Wtedy zawsze będą czytelne jako zęby, ale wzór straci trochę chaosu w stylu Warty.
- Niektóre rośliny mają u dołu korzonki, które z daleka wyglądają jak frędzle. Da się je obciąć.

Daj znać, czy prostujemy zęby. Mogę też od razu zapisać pliki do folderu z rycinami, żeby leżały razem z resztą.

## Human

potrzebujemy troche wiekszej skali/rozdzielczosci - na jednym kafelku musi byc wiecej elementow. ale kierunek niezly

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

**Claude shared: mockup-hero-wyrazny.jpg, mockup-hero-subtelny.jpg, seam_check.jpg**

**Claude shared: kursnaldek-wzor-subtelny-4000.webp, kursnaldek-wzor-wyrazny-4000.webp, kursnaldek-wzor-przezroczysty-4000.webp, tile5.py**

Kafel ma teraz 4000×4000 i mieści mniej więcej 4 razy więcej elementów niż poprzedni. Na ekranie powtórzenie zaczyna się dopiero po 2000 px, więc praktycznie go nie widać. Same elementy zmniejszyłem o około 15%, żeby było gęściej. Na styku kafli też nie ma szwu.

**Co wyszło z generatora:**
- Około 480 rycin: zioła, pojedyncze zęby z tura5, łuki zębowe i kilka narzędzi.
- 64 długie pnącza przechodzące przez cały kafel, w tym bluszcz.
- Około 370 mniejszych pnączy w lukach oraz kropki i kółeczka.

**Waga plików:**
- **subtelny** waży 372 KB i to on idzie na hero.
- **wyraźny** waży 591 KB.

To w porządku dla tła hero, ale dodaj `preload` albo daj zwykły kolor zieleni jako fallback, żeby strona nie mrugała przy ładowaniu.

```css
.hero {
  background: #20392b url('/img/kursnaldek-wzor-subtelny-4000.webp') repeat;
  background-size: 2000px;   /* 4000 px pliku = ostro na retinie */
}
```
```html
<link rel="preload" as="image" href="/img/kursnaldek-wzor-subtelny-4000.webp" type="image/webp">
```

Na mobile warto podać lżejszy wariant. Mogę wyeksportować wersję 2000 px (około 100 KB) i podpiąć ją przez `image-set()` albo media query.

Z poprzedniej rundy zostało prostowanie zębów, które bokiem wyglądają czasem jak marchewki. Jeśli przy tej skali dalej Ci to przeszkadza, ograniczę ich obrót. Mogę też zapisać komplet plików do folderu z rycinami.

## Human

skrypt w pythonie robi landing?

## Assistant

Nie. Skrypt w Pythonie (`tile5.py`) tylko **generuje obrazek wzoru**, nie robi nic ze stroną.

**Jak to działa:**
- **Skrypt** bierze Twoje ryciny z folderu, rozrzuca je po kwadracie 4000×4000, rysuje pnącza, spirale i kropki, a na końcu zapisuje plik `.webp`. Odpalasz go raz, na swoim komputerze, i dostajesz obrazek.
- **Obrazek** (`kursnaldek-wzor-subtelny-4000.webp`) to jedyna rzecz, która trafia na stronę. Wrzucasz go do `public/img/` w projekcie landingu.
- **CSS** (ten fragment z `background: ... url(...)`) każe przeglądarce kłaść ten obrazek jako powtarzalne tło sekcji hero.

Czyli Python jest jak drukarnia, która raz wydrukowała tapetę, a landing tylko tę tapetę przykleja. Na serwerze i w przeglądarce żaden Python się nie wykonuje. Skrypt przyda Ci się dopiero wtedy, gdy zechcesz nowy układ (inny `seed`), nowe ryciny albo inne proporcje.

**Co musisz zrobić na landingu:**
- Wrzucić plik `.webp` do `public/img/`.
- Dodać do sekcji hero dwie linijki CSS, które podałem wyżej.

Jeśli chcesz, napiszę Ci gotowy prompt do Cursora: wrzuć plik, podepnij tło w komponencie hero i dodaj wersję mobilną. Mogę też zrobić to sam, jeśli podepniesz tu repo landingu.

## Human

daj mi pakiet do czatu zajmujacego się landingiem xD

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `PRZEKAZANIE-WZOR-TLA.md`**

```markdown
# Wzór tła „plątanina” — przekazanie do wdrożenia na landingu kursnaldek.pl

## Kontekst (przeczytaj najpierw)

Hero landingu ma płaskie, zielone tło `#20392b`. Dodajemy na nie powtarzalny wzór w stylu tapety Warty Poznań: gęsta plątanina z rycin Kursu na LDEK (zioła z atlasu botanicznego, pojedyncze zęby, łuki zębowe), połączona pnączami liściastymi ze spiralnymi wąsami i drobnymi kropkami. Wzór jest **jednotonowy**: ciemniejsza zieleń na zieleni. Ma dawać fakturę i tożsamość marki, a nie konkurować z nagłówkiem.

Wzór jest **gotowym obrazkiem** (bezszwowy kafel WebP). Nie trzeba go generować w kodzie, nie ma żadnej zależności od Pythona. Folder `generator/` jest tylko archiwum, nie dotykaj go przy wdrożeniu.

## Pliki

Skopiuj zawartość `public/img/wzor/` do `public/img/wzor/` w projekcie.

| Plik | Waga | Do czego |
|---|---|---|
| `kursnaldek-wzor-subtelny-4000.webp` | 372 KB | **Hero, desktop** (domyślny) |
| `kursnaldek-wzor-subtelny-2000.webp` | 116 KB | Hero, mobile |
| `kursnaldek-wzor-wyrazny-4000.webp` | 591 KB | Mocniejszy wariant: stopka, sekcje przejściowe, CTA na dole strony |
| `kursnaldek-wzor-wyrazny-2000.webp` | 208 KB | j.w., mobile |
| `kursnaldek-wzor-przezroczysty-*.webp` | 1,3–1,9 MB | **Nie na stronę.** Sam wzór na przezroczystym tle, do grafik social / druku |

Oba kolorowe warianty mają wtopione tło `#20392b`. Kafel 4000 px wyświetlamy jako 2000 px CSS (ostry na retinie), kafel 2000 px jako 1000 px CSS. **Skala wizualna wychodzi w obu przypadkach identyczna**, więc przełączenie desktop/mobile nie zmienia wyglądu wzoru.

Podglądy docelowego efektu: `podglad/mockup-hero-subtelny.jpg` (to wdrażamy) i `podglad/mockup-hero-wyrazny.jpg`.

## Wdrożenie: hero

### Wariant CSS (dowolny stack)

```css
.hero {
  position: relative;
  isolation: isolate;
  background-color: #20392b;                      /* fallback, zanim obrazek się wczyta */
  background-image: url('/img/wzor/kursnaldek-wzor-subtelny-4000.webp');
  background-repeat: repeat;
  background-size: 2000px 2000px;
  background-position: center top;
}

@media (max-width: 768px) {
  .hero {
    background-image: url('/img/wzor/kursnaldek-wzor-subtelny-2000.webp');
    background-size: 1000px 1000px;
  }
}

/* Wygaszenie wzoru za nagłówkiem i leadem, żeby tekst był czytelny */
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(
    ellipse 48% 38% at 50% 34%,
    rgba(32, 57, 43, 0.85) 0%,
    rgba(32, 57, 43, 0.55) 45%,
    rgba(32, 57, 43, 0) 100%
  );
}

/* Delikatne wygaszenie przy dolnej krawędzi, żeby hero płynnie przechodziło w następną sekcję */
.hero::after {
  content: "";
  position: absolute;
  inset: auto 0 0 0;
  height: 180px;
  z-index: -1;
  pointer-events: none;
  background: linear-gradient(to bottom, rgba(32, 57, 43, 0), #20392b);
}
```

Dostosuj `at 50% 34%` (środek elipsy) tak, żeby wypadał na środku bloku nagłówek + lead w Waszym layoucie. Elipsa ma przykrywać tekst, ale nie wycinać wzoru z całego ekranu.

### Wariant Tailwind (jeśli hero jest w Tailwindzie)

W `tailwind.config` dodaj obrazki do `theme.extend.backgroundImage`:

```js
backgroundImage: {
  'wzor-subtelny': "url('/img/wzor/kursnaldek-wzor-subtelny-4000.webp')",
  'wzor-subtelny-sm': "url('/img/wzor/kursnaldek-wzor-subtelny-2000.webp')",
  'wzor-wyrazny': "url('/img/wzor/kursnaldek-wzor-wyrazny-4000.webp')",
},
```

Na sekcji hero:

```html
<section class="relative isolate bg-[#20392b] bg-wzor-subtelny-sm bg-repeat [background-size:1000px]
                md:bg-wzor-subtelny md:[background-size:2000px]">
  <div aria-hidden="true"
       class="pointer-events-none absolute inset-0 -z-10
              bg-[radial-gradient(ellipse_48%_38%_at_50%_34%,rgba(32,57,43,.85)_0%,rgba(32,57,43,.55)_45%,rgba(32,57,43,0)_100%)]"></div>
  <!-- istniejąca zawartość hero bez zmian -->
</section>
```

### Preload (żeby tło nie mrugało)

W `<head>` strony z landingiem (w Next.js w `app/layout.tsx` lub `app/page.tsx` przez `<link>` w metadata / w `head`):

```html
<link rel="preload" as="image" type="image/webp"
      href="/img/wzor/kursnaldek-wzor-subtelny-4000.webp"
      media="(min-width: 769px)">
<link rel="preload" as="image" type="image/webp"
      href="/img/wzor/kursnaldek-wzor-subtelny-2000.webp"
      media="(max-width: 768px)">
```

## Opcjonalnie: wariant wyraźny w innych miejscach

Wariant `wyrazny` pasuje na stopkę albo sekcję CTA na dole strony, czyli tam, gdzie nad wzorem jest mało tekstu. Te same reguły: `background-size: 2000px` (desktop) / `1000px` (mobile) i wygaszenie gradientem pod każdym blokiem tekstu. **Nie dawaj wariantu wyraźnego na hero.** Walczy o uwagę z okładką podręcznika i nagłówkiem.

## Zasady, których pilnujemy

- **Nie zmieniaj koloru tła hero.** Kafel ma wtopione `#20392b`. Jeśli tło sekcji ma inny odcień, na krawędziach kafla zrobi się widoczna różnica. Jeśli w projekcie jest token koloru tła (np. `--color-bg` / `bg-forest`), sprawdź, czy to dokładnie `#20392b`. Jeśli nie, daj znać, przegenerujemy kafel pod właściwy kolor.
- **Nie skaluj przez `background-size: cover` ani `contain`.** Kafel musi się powtarzać w stałej skali.
- **Nie nakładaj `opacity` na całą sekcję**, bo zgaśnie też tekst. Natężenie reguluje się gradientem w `::before` albo wyborem wariantu subtelny / wyraźny.
- **Kontrast tekstu:** po wdrożeniu sprawdź nagłówek, lead i link „Zobacz, jak to działa” na 375 px, 768 px, 1440 px i 1920 px. Jeśli w którymś miejscu wzór wchodzi pod tekst za mocno, powiększ elipsę w `::before`, zamiast wyłączać wzór.
- Wzór jest dekoracją: żadnego `<img>` w DOM, żadnego `alt`, tylko CSS background.

## Kryteria odbioru

- Hero wygląda jak `podglad/mockup-hero-subtelny.jpg`.
- Nie widać szwów ani powtórzenia kafla na monitorze 1920 px (kafel powtarza się co 2000 px CSS, więc na typowym ekranie widać jeden).
- Na mobile ładuje się plik 2000 px (sprawdź w zakładce Network), a wzór ma tę samą wielkość wizualną co na desktopie.
- Do czasu załadowania obrazka tło jest jednolicie zielone, bez białego mignięcia.
- Lighthouse: LCP nie pogorszył się o więcej niż ok. 100 ms względem stanu sprzed zmiany.

## Pochodzenie

Wzór złożony automatycznie z rycin w folderze `RYCINKI FINAL` (atlas botaniczny po audycie, tura3 stomatologia, tura4 uzupełnienia, tura5 łuki zębowe). Wersja 3, kafel 4000×4000, seed 31. Generator: `generator/tile5.py` (wymaga pocięcia rycin skryptem `split.py`; eksport kolorów w `final.py`).

```

_[Claude used Bash]_

**Claude shared: kursnaldek-wzor-pakiet-landing.zip, PRZEKAZANIE-WZOR-TLA.md**

Masz pakiet dla czatu od landingu: plik `kursnaldek-wzor-pakiet-landing.zip` (5,7 MB). Wrzuć do tamtego czatu ZIP i `PRZEKAZANIE-WZOR-TLA.md`, a instrukcja poprowadzi go przez całe wdrożenie.

**Co jest w środku:**
- **`public/img/wzor/`** – gotowe kafle do skopiowania 1:1 do projektu:
  - subtelny 4000 px (372 KB) na desktop
  - subtelny 2000 px (116 KB) na mobile, w tej samej skali wizualnej co desktop
  - wyraźny w obu rozmiarach, na stopkę albo CTA
  - przezroczyste wersje do grafik i druku, oznaczone jako „nie na stronę”, bo ważą 1,3–1,9 MB
- **`PRZEKAZANIE-WZOR-TLA.md`** – instrukcja:
  - kontekst
  - gotowy CSS i wersja pod Tailwind
  - wygaszenie wzoru za nagłówkiem i przy dolnej krawędzi
  - preload osobno dla desktopu i mobile
  - zasady (bez `cover`, bez `opacity` na sekcji)
  - kryteria odbioru, w tym sprawdzenie w Network i Lighthouse
- **`podglad/`** – mockupy, żeby tamten czat wiedział, jak ma wyglądać efekt.
- **`generator/`** – skrypty do archiwum; w instrukcji jest wprost napisane, że przy wdrożeniu się ich nie rusza.

Wrzucając pakiet, napisz tamtemu czatowi, jaki kolor tła ma hero w kodzie. Kafel ma wtopione `#20392b`, odczytane ze screena. Jeśli token w projekcie ma choć trochę inny odcień, na krawędziach kafla zrobi się widoczna różnica i trzeba będzie przegenerować kafel pod właściwy kolor. Instrukcja każe mu to sprawdzić, ale lepiej, żeby wiedział od razu.
