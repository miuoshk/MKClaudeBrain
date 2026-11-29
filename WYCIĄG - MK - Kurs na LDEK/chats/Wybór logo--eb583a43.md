# Wybór logo

## Human

Wybieramy logo! Które?

[attachment: Kurs-na-LDEK-logo-1.png]

[attachment: Kurs-na-LDEK-logo-3.png]

[attachment: Kurs-na-LDEK-logo-2.png]

[attachment: Kurs-na-LDEK-logo-4.png]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Zrobiłem to porządnie — nie na oko, tylko przemierzyłem piksele. Bo one wyglądają identycznie, ale **nie są**. Różnice są w czterech wymiarach, i dwie z nich mają realne konsekwencje dla brandu.

## Co faktycznie różni te pliki

| | Tło | Złoto | Grubość kreski | Wyśrodkowanie pionowe | Rozdzielczość |
|---|---|---|---|---|---|
| **1** | `#002A27` ✅ brand | `#CBA84C` ✅ brand | 2,50% | **50,0% — idealne** | 3000 px |
| **2** | `#082422` ❌ | `#C2A34A` ❌ | 2,50% | **50,0% — idealne** | 5000 px |
| **3** | `#082422` ❌ | `#C2A34A` ❌ | 2,87% | 51,5% — zbity w dół | 5000 px |
| **4** | `#002A27` ✅ brand | `#C2A34A` ❌ | 2,87% | 51,5% — zbity w dół | 5000 px |

Czyli mamy klasyczną macierz 2×2: dwie geometrie (1+2 = cieńsza kreska i wyśrodkowana; 3+4 = grubsza i przesunięta) × dwa tła.

## Werdykt: **jedynka**

Trzy powody, w kolejności ważności:

**1. Jako jedyna trafia w paletę systemu.** Twój design system to `#002A27` tło i `#C9A84C` złoto. Jedynka ma `#002A27` (co do bitu) i `#CBA84C` — odchyłka od brandowego złota jest rzędu 2/255, czyli optycznie zero. Pozostałe trzy mają złoto `#C2A34A`, które jest o ~4% ciemniejsze i wyraźniej zszarzone. Brzmi jak czepialstwo, ale logo obok sidebara w `#051615` i kart w `#0a2322` będzie *widocznie* bardziej blade niż złote akcenty w UI. Dwójka i trójka dodatkowo mają tło `#082422` — czyli logo na stronie stworzy delikatny prostokąt-duszka na tle `#002A27`. Śmierć przez tysiąc drobnych niespójności.

**2. Jest optycznie wyśrodkowana.** Środek ząba w pionie: dokładnie 50,0%. W wariantach 3/4 to 51,5% — ząb siedzi 1,5% za nisko. W avatarze, faviconie, kółku profilowym, przy każdym `object-fit: contain` to widać jako „coś tu jest krzywo, ale nie wiem co". Klasyczny irytant, którego nikt nie nazywa, a wszyscy czują.

**3. Cieńsza kreska (2,50% vs 2,87%) gada z resztą systemu.** Masz Lucide, 1,5px monoline, DM Serif/DM Sans — to język smukły i elegancki. Grubsza kreska w 3/4 idzie w stronę „przyjazna klinika stomatologiczna z billboardu przy DK86". Ty sprzedajesz precyzyjne narzędzie, nie wybielanie za 199 zł.

Kontrast dla porządku: jedynka 6,8:1, czwórka 6,34:1. Wszystkie zdają WCAG AA dla grafiki (≥3:1), więc to nie jest argument rozstrzygający — ale jedynka i tu prowadzi.

**Jedyny minus jedynki:** master ma 3000 px zamiast 5000. Jeśli masz plik źródłowy (SVG/AI) — zero problemu, wyeksportuj większy. Jeśli te PNG-i to wszystko, co dostałeś od Laury — poproś o SVG, i tak będzie Ci potrzebny.

## I teraz ważniejsza rzecz niż wybór wariantu

Ząb zajmuje **64,6% wysokości kadru**. Reszta to powietrze. Przy 16 px favicona kreska ma grubość **0,4 piksela** — czyli renderuje się jako szara mgiełka. Popatrz na dolny rząd w porównaniu poniżej, sam zobaczysz.

Potrzebujesz trzech wariantów pliku, nie jednego:

- **Logo główne** — to, co masz (padding OK dla nagłówków, stopki, materiałów marketingowych)
- **App icon / avatar** — ten sam ząb przycięty do ~85% kadru, kreska pogrubiona o jakieś 30%
- **Favicon 16/32 px** — uproszczony znak: sam obrys zęba **bez kanałów i strzałki**, albo sama strzałka. Trzy poziomy detalu w 16 px to kasza, niezależnie od tego, jak ładnie wygląda w 3000 px

I do kompletu: wersja z przezroczystym tłem (na jasne materiały, papier firmowy, faktury) plus jednokolorowa mono na wypadek nadruku.

**Claude shared: porownanie-skala.png**

_[Artifact: porownanie-skala]_

Kolumny to warianty 1–4, rzędy to 160 / 64 / 32 / 16 px. Dolny rząd jest dowodem, czemu potrzebujesz osobnego favicona — a nie tego samego pliku przeskalowanego w dół.

Bierz **jedynkę**, poproś Laurę o SVG plus trzy warianty wyżej i temat zamknięty.

## Human

mam .AI i sam się mogę bawić. zatem idziemyz jedynką. Czy w ogóle wygląda ładnie, dobrze?

## Assistant

_[Claude used bash_tool]_

Tak — ale pozwól, że odpowiem uczciwie, a nie grzecznościowo. Zmierzyłem to zanim odpowiem, bo miałem podejrzenie, które okazało się **błędne**, i to na Twoją korzyść.

## Wykonanie: lepsze, niż myślałem

Podejrzewałem, że kreska jest „ręcznie rysowana", czyli faluje. Zmierzyłem grubość konturu na dziewięciu wysokościach:

```
y=26%  lewy 2,67  prawy 2,70   Δ 1%
y=32%  lewy 2,47  prawy 2,47   Δ 0%
y=50%  lewy 2,57  prawy 2,60   Δ 1%
y=66%  lewy 2,50  prawy 2,50   Δ 0%
y=78%  lewy 2,90  prawy 2,90   Δ 0%
```

Symetria lewo–prawo w granicach 1%, czyli poniżej progu dostrzegalności. Grubość trzyma się w paśmie 2,47–2,90% i pogrubia się delikatnie przy szyjce i korzeniach — a to jest **celowe i poprawne**: monoline, który nigdzie nie oddycha, wygląda martwo, jak clipart. Ktoś to rysował świadomie. Szacun dla Laury.

## Koncepcja: mocna, i to z powodu, którego być może nie planowaliście

Strzałka nie jest naklejona na ząb — wyrasta z komory miazgi i rozgałęzia się w kanały korzeniowe. Czyli anatomicznie *jest* systemem endodontycznym, a jednocześnie *jest* strzałką. To nie jest „ząb + ikonka", to jedna forma czytana dwojako. Dokładnie tak działa dobry znak.

I bonus semantyczny: **„kurs" po polsku to zarówno szkolenie, jak i namiar nawigacyjny.** Strzałka w górę = obrany kurs. Nazwa i symbol mówią to samo słowo dwa razy. Nie wiem, czy to było zaplanowane, ale działa.

Paleta ciemna zieleń + złoto jest realnie wyróżniająca. Edtech i medtech to ocean niebieskiego, teal i fioletu — Ty wyglądasz jak coś drogiego i poważnego, a nie jak kolejna apka z Y Combinatora. Do egzaminu, na którym ludziom zależy jak cholera, to trafiony rejestr.

## Trzy rzeczy, które bym poprawił w .AI

**1. Cienkie elementy łamią monoline.** Główna kreska to 2,5% kadru. Ale przy końcówkach kanałów w korzeniach zjeżdża do **0,50%**, a przy trzonie strzałki do **0,90%**. To jest 3–5× cieniej niż reszta znaku. W 3000 px to elegancki zanik. W 32 px te fragmenty **znikają fizycznie** — nie bledną, przestają istnieć, bo mają wtedy 0,16 px. Zobacz sam na porównaniu z poprzedniej wiadomości: w dolnym rzędzie korzenie się rozpadają.

Fix: podnieś minimum do jakichś 1,2–1,4% w wariancie głównym, a w app iconie zrównaj do jednolitego monoline bez zaników.

**2. Nacięcie przy prawym kanale.** Tam, gdzie prawa gałąź odchodzi od trzonu strzałki, jest mikroprzerwa/karb, którego lewa strona nie ma. Przy 100% czyta się jako celowy detal. Przy 64 px czyta się jako „ktoś nie domknął ścieżki". Albo powtórz to samo po lewej (wtedy jest to język), albo usuń (wtedy jest to czysto).

**3. Trzy warstwy detalu to o jedną za dużo na małe formaty.** Kontur + kanały + strzałka. W 16 px to jedna plama. To nie jest wada znaku głównego, tylko argument za tym, o czym pisałem — favicon musi być osobnym, uproszczonym rysunkiem.

## Jedyne zastrzeżenie strategiczne

Ząb ze strzałką w górę to archetyp mocno wyeksploatowany w brandingu dentystycznym — połowa klinik i agencji dla stomatologów tam mieszka. Twoja wersja jest wykonana **znacznie** powyżej średniej tej kategorii (integracja strzałki z endo, paleta, precyzja kreski), więc nie wygląda jak stock. Ale nie jest to znak, na który ktoś spojrzy i powie „o kurde, nigdy czegoś takiego nie widziałem".

Czy to problem? **Moim zdaniem nie, w Twoim przypadku.** Sprzedajesz narzędzie do zdania konkretnego egzaminu ludziom, którzy szukają kompetencji, a nie oryginalności wizualnej. Tożsamość poniesie nazwa, typografia i UI — a te masz spójne i dopracowane. Znak ma być czytelny, godny zaufania i rozpoznawalny w 24 px na pasku zakładek. Ten jest.

Gdybyś budował markę konsumencką walczącą uwagą w feedzie, kazałbym wracać do deski. Tu — nie.

**Podsumowując: solidne 8/10. Wysyłasz to i nie oglądasz się za siebie.** Trzy poprawki wyżej to godzina w Illustratorze i wyciągnie do 9. Nie przepalaj na to tygodnia — masz Stripe'a do dokończenia i ZAR-12 do 30 w kolejce.

## Human

Dobra, mów mi konkretnie instrukcje do illustratora co zrobić z tym plikiem XD

## Assistant

Okej, konkret. Ale zaczynamy od diagnozy, bo od niej zależy, czy to jest robota na 30 minut, czy na dwie godziny.

---

# KROK 0 — Higiena pliku (5 min, zrób zawsze)

1. Otwórz `.AI`, od razu **File → Save As** → `KNL-logo-MASTER.ai`. Na oryginale nie dłubiesz.
2. **File → Document Color Mode → RGB Color.** Jeśli plik jest w CMYK, żaden Twój hex nie będzie prawdziwy i będziesz się zastanawiał, czemu w przeglądarce świeci inaczej. Master cyfrowy = RGB.
3. **Preferences → General → odznacz „Align New Objects to Pixel Grid".** Przy logo pixel grid rozjeżdża krzywe Béziera. Dla ikon UI jest OK, dla znaku firmowego nie.
4. **Cmd/Ctrl+U** — włącz Smart Guides. Będą Ci potrzebne przy centrowaniu.
5. Zablokuj warstwę z tłem, żeby nie łapać jej co drugi klik.

---

# KROK 1 — Diagnoza: kreska żywa czy zamieniona na kształt?

To jest **ta jedna rzecz**, od której wszystko zależy.

- Kliknij w kontur zęba narzędziem Selection (V)
- **Window → Appearance** (Shift+F6)

**Scenariusz A — widzisz „Stroke: 12 pt" i Fill: None** → masz żywą kreskę. Świetnie, wszystko poniżej to drobiazg.

**Scenariusz B — widzisz „Fill: [złoty]" i Stroke: None** → kreska została zamieniona na wypełniony kształt (compound path). Potwierdzisz to **Cmd/Ctrl+Y** (tryb Outline) — jeśli zobaczysz podwójne obrysy biegnące równolegle po obu stronach każdej linii, to jest scenariusz B.

Stawiam na **B**, bo grubość zmienia się płynnie od 2,47% do 2,90%, a przy końcówkach kanałów spada do 0,50%. Żywa kreska nie robi tego sama z siebie — musiałby być na niej Width Profile, co jest rzadkie w plikach oddawanych klientowi.

---

# KROK 2 — Kolory jako globalne swatche (10 min)

Robisz to raz i już nigdy nie klikasz w kolor ręcznie.

1. **Window → Swatches** → wywal wszystko, co jest w panelu (zaznacz, ikona kosza)
2. Nowy swatch → nazwa `KNL-Green`, **Global ✅**, RGB `0 / 42 / 39` (`#002A27`)
3. Nowy swatch → nazwa `KNL-Gold`, **Global ✅**, RGB `201 / 168 / 76` (`#C9A84C`)
4. Zaznacz ząb → kliknij `KNL-Gold`. Zaznacz tło → `KNL-Green`.

**Uwaga:** w pliku masz `#CBA84C`, a w CSS-ie `#C9A84C`. Różnica to 2/255, optycznie zero, ale niech jedno źródło prawdy będzie w kodzie — bo UI to 99% powierzchni kontaktu z marką. Ujednolicasz logo do CSS-a, nie odwrotnie.

Global swatch = zmienisz złoto raz w panelu, przeleci przez wszystkie warianty w pliku.

---

# KROK 3 — Fix #1: cienkie zaniki w kanałach

To jest ta poprawka, która realnie coś zmienia.

### Jeśli scenariusz A (żywa kreska):

1. Zaznacz kanał
2. Panel Stroke → **Profile** → ustaw na `Uniform`
3. Albo precyzyjniej: **Shift+W** (Width Tool), najedź na cienką końcówkę, złap punkt szerokości i rozciągnij do ok. połowy grubości głównego konturu

### Jeśli scenariusz B (zamieniony kształt) — realistyczna droga:

Nie próbuj przesuwać kotwic po jednej, oszalejesz. Prościej:

1. **Cmd/Ctrl+Y** → tryb Outline, żeby widzieć ścieżki
2. Zablokuj oryginalny znak (Cmd+2) — będzie służył za szablon
3. Nowa warstwa na wierzchu
4. **Pen Tool (P)**, Fill: None, Stroke: `KNL-Gold`, **Cap: Round, Corner: Round** (panel Stroke)
5. Obrysuj **tylko dwa kanały i strzałkę** po oryginale — kontur zęba zostaw w spokoju, on jest zrobiony dobrze
6. Ustaw grubość tak, żeby wizualnie zgadzała się z konturem (przy artboardzie 1000×1000 to jakieś **25 pt**)
7. Skasuj stare kanały z zablokowanej warstwy

**Docelowa reguła:** żaden element nie schodzi poniżej **50% grubości głównego konturu**. Teraz masz miejscami 20%. To jest cała diagnoza w jednym zdaniu.

---

# KROK 4 — Fix #2: karb przy prawym kanale

1. Powiększ do ok. 800% miejsce, gdzie prawa gałąź odchodzi od trzonu strzałki
2. **Direct Selection (A)** → zaznacz kotwice tworzące przerwę
3. Decyzja binarna: albo **domknij** (Cmd+J po zaznaczeniu dwóch końcowych kotwic), albo **powtórz tę samą przerwę po lewej stronie**

Nie ma trzeciej opcji. Asymetria bez powodu czyta się jako błąd, asymetria powtórzona czyta się jako język graficzny. Ja bym domknął — masz już wystarczająco dużo detalu.

---

# KROK 5 — Trzy artboardy, trzy warianty

**Shift+O** = Artboard Tool. Alt+przeciągnij artboard = duplikat razem z zawartością.

### Artboard 1 — `logo-main` (1000×1000)

Zostaw jak jest. Ząb zajmuje 64,6% wysokości — dużo powietrza, ale dla nagłówków, stopki i materiałów marketingowych to jest OK.

### Artboard 2 — `app-icon` (1000×1000)

Znak ma być większy i grubszy:

1. Zaznacz ząb → **Object → Transform → Scale → 127%**
2. **Ważne:** zaznacz „Scale Strokes & Effects" ✅ — chcesz, żeby kreska urosła razem z kształtem
3. Wyśrodkuj: Align → Align to Artboard → Horizontal Center + Vertical Center

Matematyka: 64,6% × 1,27 = **82% wysokości kadru**, kreska rośnie z 2,5% do ~3,2%. To jest właściwa proporcja do avatara, kafelka aplikacji i kółka profilowego.

### Artboard 3 — `favicon` (1000×1000) — **rysowany od nowa, nie skalowany**

Tu jest twarda matematyka, której nie da się obejść. Favicon renderuje się w 16 px. Żeby kreska miała **1 realny piksel**, musi mieć 1/16 = **6,25% szerokości kadru**. Twoja ma 2,5%. Czyli 0,4 px → szara mgiełka.

Dlatego favicon to **osobny, uproszczony rysunek**:

1. Zduplikuj artboard app-icon
2. **Skasuj oba kanały korzeniowe.** Zostaje kontur zęba + strzałka
3. Zwiększ znak do ~90% wysokości kadru
4. Ustaw grubość kreski na **50–60 pt** (przy artboardzie 1000 px = 5–6%)
5. Sprawdź: **View → Pixel Preview** (Alt+Cmd+Y), zjedź do 16 px i patrz

Trzy warstwy detalu w 16 px to jedna plama, niezależnie od tego, jak ładnie wygląda w 3000 px. Redukcja nie jest kompromisem, tylko warunkiem czytelności.

### Plus dwa warianty pomocnicze:

- **`logo-transparent`** — skasuj prostokąt tła. Na jasne materiały, faktury, papier firmowy
- **`logo-mono`** — wszystko na 100% K (czerń). Na pieczątki, nadruki jednokolorowe, faksy z 1997

---

# KROK 6 — Eksport

**Window → Asset Export.** Przeciągnij tam każdy wariant, potem ustawiasz formaty i klikasz raz.

### SVG (główny format dla webu)

**File → Export → Export for Screens → Format: SVG → ikona zębatki:**

| Ustawienie | Wartość |
|---|---|
| Styling | **Presentation Attributes** |
| Font | Convert to Outline |
| Images | Preserve |
| Object IDs | Minimal |
| Decimal | **2** |
| Minify | ✅ |
| Responsive | **❌ odznacz** |

„Presentation Attributes" zamiast „Internal CSS" to jedyne ustawienie, na którym ludzie się wykładają — Internal CSS wrzuca do SVG klasy typu `.st0`, które kolidują między sobą, gdy masz kilka SVG na stronie.

„Responsive ❌" bo chcesz zachować `width`/`height` w pliku — inaczej Next/Image i Tailwind będą się kłócić o wymiary.

### PNG

Z tych samych artboardów wypluj: `512`, `192`, `180`, `32`, `16`.

### Podpięcie w Twoim Next.js 16 App Router

Konwencja plikowa robi całą robotę sama, zero konfiguracji:

```
app/
├── favicon.ico          # 32×32, wygenerowany z PNG
├── icon.png             # 512×512 (app-icon)
└── apple-icon.png       # 180×180 (app-icon)
```

Next automatycznie wstrzyknie odpowiednie `<link>` w `<head>`. `.ico` zrób na **realfavicongenerator.net** — Illustrator nie eksportuje ICO.

---

# Checklist końcowy

- [ ] Document Color Mode = RGB
- [ ] Dwa globalne swatche, `#002A27` i `#C9A84C`
- [ ] Żaden element cieńszy niż 50% głównego konturu
- [ ] Karb przy prawym kanale rozstrzygnięty (domknięty albo zdublowany)
- [ ] 5 artboardów: main / app-icon / favicon / transparent / mono
- [ ] Pixel Preview przy 16 px — favicon nadal czytelny
- [ ] SVG na Presentation Attributes, Responsive odznaczone
- [ ] `app/icon.png` + `app/apple-icon.png` + `app/favicon.ico` w repo

---

**Realny czas:** scenariusz A ok. 40 minut, scenariusz B ok. 1,5–2 godziny (bo przerysowujesz kanały).

I szczerze — jak wpadniesz w scenariusz B i poczujesz, że to zaczyna być projekt sam w sobie: **zrób sam Krok 2, 5 i 6, a Kroki 3–4 wrzuć Laurze.** To dla niej 20 minut, bo ona ma ten plik w głowie. Ty masz Stripe'a do domknięcia i ZAR-12 do 30 w kolejce, a logo w wersji obecnej jest już wystarczająco dobre, żeby nie blokować startu we wrześniu.

## Human

zrobiłem 2. dałem obrys 10px tamtemu. jak wyglada?

[attachment: Kurs-na-LDEK-logo-Favicon-2.png]

[attachment: Kurs-na-LDEK-logo-Favicon.png]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Zmierzyłem. Krótka odpowiedź: **poszło w dobrą stronę i to solidnie** — ale jest jeden efekt uboczny, o którym musisz wiedzieć, i jedna rzecz do poprawy, która jest czysto kosmetyczna.

## Co się faktycznie zmieniło

| Parametr | Stary | Nowy | |
|---|---|---|---|
| Główna kreska | 2,50% kadru | **3,25–3,47%** | +30% |
| Najcieńszy element | 0,50% | **1,33%** | +166% |
| Stosunek min/główna | 20% | **41%** | cel był 50% |
| Pokrycie złotem | 7,79% | **9,81%** | +26% |
| Środek pionowy | 50,0% | 50,0% | ✅ trzyma |

Najważniejszy wiersz to trzeci. Kazałem Ci wyciągnąć najcieńsze elementy do minimum 50% grubości głównej kreski. Wyszedłeś na 41%. To nie jest ideał, ale **przeskoczyłeś z „to zniknie" do „to przeżyje"**, a to była cała stawka. 10 px było dobrym strzałem — 14–15 px trafiłoby dokładnie w cel, ale nie wracaj do tego, różnica jest już poniżej progu bólu.

## Efekt uboczny, o którym musisz wiedzieć

Pogrubianie monoline'u ma koszt, którego nie widać na pierwszy rzut oka: **kreska rośnie na zewnątrz, więc światło między kreskami kurczy się dwa razy szybciej.** Każdy element pogrubiasz z obu stron, więc przerwa między dwoma sąsiadującymi liniami traci podwójnie.

Zmierzyłem przerwy na wysokości korzeni (y=78%):

```
STARY:  [2,77]  [1,57]  [13,37]  [1,73]  [2,60]   → 5 przerw
NOWY:   [4,00]          [12,67]          [4,00]   → 3 przerwy
```

Dwie przerwy **zniknęły całkowicie**. Końcówki kanałów korzeniowych zlały się z obrysem korzenia. Z sześciu osobnych pasm złota w tym przekroju zostały cztery.

Czy to źle? **Moim zdaniem nie, a może nawet dobrze.** Anatomicznie zlanie się kanału z konturem w okolicy wierzchołka korzenia to po prostu otwór wierzchołkowy — czyta się poprawnie. A te detale i tak ginęły w każdym rozmiarze poniżej 200 px, więc traciłeś coś, czego nikt nie widział, w zamian za czytelność.

**Ale zerknij na to w Illustratorze przy 100%** i sam zdecyduj, czy w dolnej części korzeni nie zrobiła Ci się plama. Jeśli tak — cofnij offset o 2–3 px albo ręcznie odsuń końcówki kanałów o te 2%, żeby światło wróciło.

## Dwie rzeczy do poprawy

**1. Kolory się rozjechały — i to jest realny błąd.**

```
Favicon.png     tło #002A27 ✅   złoto #C2A34A ❌
Favicon-2.png   tło #082422 ❌   złoto #C2A34A ❌
```

Ani jeden z tych plików nie ma brandowego złota `#C9A84C`. Oba mają `#C2A34A` — czyli wersję o ~4% ciemniejszą i zszarzoną. Wygląda na to, że offset zrobiłeś na geometrii z wariantu 2 albo 3, nie z jedynki.

**Bierz `Favicon.png`** (to jest ten z poprawnym tłem) i podmień złoto na `#C9A84C`. Trójka i dwójka miały tło `#082422`, które na stronie zrobi Ci prostokąt-duszka na tle `#002A27`.

Zrób to przez globalny swatch z Kroku 2 — wtedy podmieniasz raz i leci przez wszystkie artboardy.

**2. Jeśli dodałeś żywy obrys, a nie Offset Path** — sprawdź `Cmd/Ctrl+Y` (tryb Outline). Jeśli widzisz stroke, to przed eksportem:

- Panel Stroke → **Corner: Round Join**, **Cap: Round** (żeby ostry czubek strzałki nie wypuścił kolca przy mitrze)
- **Object → Path → Outline Stroke**
- **Pathfinder → Unite**

Efekt: jedna compound path zamiast fill+stroke. Bez tego warianty mono i transparent zrobią Ci się upierdliwe, bo trzeba będzie zmieniać kolor w dwóch miejscach.

## I teraz twarda matematyka, która nadal Cię dotyczy

Żeby kreska miała **jeden realny piksel** w faviconie 16 px, musi mieć 1/16 = **6,25% szerokości kadru**. Masz 3,3%.

Co to znaczy w praktyce:

| Rozmiar | Grubość kreski | Werdykt |
|---|---|---|
| 64 px | 2,1 px | ✅ czysto |
| 32 px | **1,06 px** | ✅ ledwo, ale działa |
| 24 px | 0,79 px | ⚠️ blednie |
| 16 px | **0,53 px** | ❌ nadal mgiełka |

Czyli: **ten plik jest teraz świetnym app iconem i świetnym faviconem 32 px.** Nie jest faviconem 16 px i żaden offset tego nie naprawi, bo problem nie leży w grubości, tylko w liczbie warstw detalu.

**Dobra wiadomość:** w 2026 to mniej boli, niż brzmi. Przeglądarki na ekranach hi-DPI renderują zakładkę z assetu 32 px. Szesnastka wchodzi tylko na starych ekranach 1× i w pasku zakładek.

**Minimalna robota, żeby domknąć temat (10 minut):** zduplikuj artboard, **skasuj oba kanały korzeniowe** (zostaje kontur zęba + strzałka), rozciągnij znak do 90% kadru, pogrub kreskę do 50–60 pt przy artboardzie 1000 px. Eksportuj *tylko* 16 px. Reszta rozmiarów leci z tego pliku, który już masz.

Niżej masz test w skali — powiększony `NEAREST`, więc widzisz dokładnie te piksele, które zobaczy przeglądarka. Kolumny: stary / Favicon.png / Favicon-2.png. Rzędy: 64 / 32 / 24 / 16 px.

**Claude shared: favicon-test.png**

_[Artifact: favicon-test]_

Popatrz na rząd 32 px — tam różnica między starym a nowym jest najbardziej brutalna i najlepiej uzasadnia te 10 px.

**Podsumowując: dobra robota, plik jest gotowy do produkcji po podmianie złota na `#C9A84C`.** Osobna szesnastka to opcjonalne 10 minut, nie blocker.

## Human

poprawione

[attachment: Kurs-na-LDEK-logo-Favicon.png]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Złoto — **załatwione**. `#C9A84C` co do bitu. ✅

Ale przy okazji wkradło się tło. Sprawdź panel Swatches:

```
złoto:  #C9A84C   ✅ brand
tło:    #082422   ❌ powinno być #002A27
```

To jest to samo tło, które miał `Favicon-2` z poprzedniej rundy — czyli poprawiłeś złoto na pliku, który nie był tym z jedynki. Prawdopodobnie masz w dokumencie dwa prostokąty tła albo swatch tła nie jest globalny i został z poprzedniego wariantu.

**Czy to widać?** Policzyłem ΔE76 = **4,44**. Próg zauważalności dla osoby patrzącej „ot tak" to ok. 2,3; przy dwóch kolorach stykających się krawędzią widać już od ~1. Czyli: samo logo w izolacji wygląda dobrze i nikt się nie doczepi. Ale logo w kwadracie `#082422` położone na stronie o tle `#002A27` da **widoczny prostokąt-duszka** wokół znaku. Dokładnie ten efekt, przed którym Cię ostrzegałem przy wyborze wariantu.

Fix to 20 sekund: zaznacz prostokąt tła → wpisz RGB `0 / 42 / 39`. I ustaw to jako **globalny swatch** `KNL-Green`, żeby nie wróciło.

## Reszta pliku — czysto

| | |
|---|---|
| Środek pionowy | **50,0%** ✅ |
| Główna kreska | 3,18–3,74% (Δ 1% lewo/prawo) ✅ |
| Najcieńszy element | **1,48%** = 45% głównej ✅ |
| Pokrycie złotem | 10,04% ✅ |
| Najmniejsze światło | 3,11% ✅ |
| Kontrast złoto/tło | 7,15:1 (WCAG AA dla grafiki: ≥3:1) ✅ |

Nic się nie zepsuło przy podmianie koloru — geometria identyczna z poprzednim plikiem. Symetria lewo–prawo trzyma w granicach 1%.

## Ostatnie trzy rzeczy przed eksportem

**1.** Tło na `#002A27`.

**2.** Sprawdź `Cmd/Ctrl+Y` — jeśli obrys jest nadal żywy (fill + stroke, nie jeden kształt), to przed eksportem: Stroke → **Round Join / Round Cap** → **Object → Path → Outline Stroke** → **Pathfinder → Unite**. Bez tego warianty mono i transparent będą wymagały zmiany koloru w dwóch miejscach zamiast jednego.

**3.** Artboard jest **1417 px** — dziwna liczba, wygląda na 500 pt przy 72 DPI albo 120 mm. Zmień na **1000 × 1000**. Wtedy każdy procent z moich pomiarów to równo 10 px i eksport do 512/192/180/32/16 idzie na całkowitych dzielnikach, bez resamplingu na ułamkach.

Po tych trzech: **File → Export → Export for Screens**, ustawienia SVG jak w Kroku 6, i wrzucasz `app/icon.png` + `app/apple-icon.png` + `app/favicon.ico`.

Znak jest gotowy. Zostało 20 sekund klikania i możesz wracać do Stripe'a. 🦷
