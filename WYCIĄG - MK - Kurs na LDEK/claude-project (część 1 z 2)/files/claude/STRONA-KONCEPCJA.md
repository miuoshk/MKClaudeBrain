# STRONA-KONCEPCJA — wizytówka Zenit Labs / Kurs na LDEK

> Dokument 1/3. Koncepcja + art direction + zdjęcia. Copy: `STRONA-COPY.md`.
> Implementacja: `PROMPTY-CURSOR-STRONA.md`. Podstawa faktów: `PRODUKT-MATRYCA.md`.

---

## 1. Pozycjonowanie

**Jedno zdanie:** Platforma adaptacyjnej nauki do egzaminów stomatologicznych
i medycznych — rozwiązujesz pytania z wyjaśnieniami, a silnik planuje powtórki
i mówi Ci, na ile jesteś gotowy.

**Trzy filary przekazu (kolejność ważności):**
1. **Silnik, nie zbiór PDF-ów.** ANTARES + FSRS: dobór pytań, powtórki
   w terminie, wykrywanie słabych punktów, gotowość egzaminacyjna 0–100.
   To odróżnia od banków pytań i "testów z odpowiedziami" — pokazujemy
   mechanizm, konkurencja pokazuje tylko liczbę pytań.
2. **Skala i jakość treści.** 18 000+ pytań w stylu egzaminacyjnym, każde
   z wyjaśnieniem — nie tylko "poprawna: B", ale dlaczego B i dlaczego nie
   reszta.
3. **Zero tarcia.** Przeglądarka (telefon/tablet/komputer), płatność
   jednorazowa przez Stripe — bez subskrypcji, bez instalowania.

**Czego NIE komunikujemy** (czerwona lista z matrycy, po errata):
arkuszy CEM na czas, OSCE, planu dnia/adaptive feedback (za flagą),
powiadomień e-mail, trybu jasnego, subskrypcji. Opinie/testimoniale — tylko
prawdziwe; do czasu zebrania sekcja social proof nie wchodzi na stronę
(żadnych zmyślonych opinii, nigdy).

**Gra segmentami:**
- **LDEK** — twarz marki (domena!). Student stomatologii przed egzaminem
  końcowym. Pełna podstrona, sprzedaż live (po spełnieniu prerekwizytów
  z KROKU 0 promptów).
- **LDEW** — drugi bohater. Lekarz dentysta z dyplomem spoza UE przed
  egzaminem weryfikacyjnym. Osobna podstrona, empatyczne copy, mocny
  argument: interfejs w pl/uk/ru/en. 7 930+ pytań z 8 przedmiotów
  klinicznych — to jest dziś najbogatszy produkt, komunikujemy to śmiało.
- **KNNP** — po cichu. Publiczna nazwa: **„Studia — przedklinika"**
  (słowo „KNNP" nie pojawia się na stronie). Obecny jako trzecia, celowo
  najskromniejsza karta routera i krótka podstrona. Bez liczb pytań w hero,
  bez chwalenia się — pełni rolę: (a) lejka („zacznij na studiach, zostań
  do LDEK"), (b) dowodu, że platforma żyje. Darmowy rok 2 stomatologii
  to najmocniejszy CTA tego segmentu.

## 2. Architektura (sitemap)

```
/                    Home — wizytówka firmy + router segmentów
/ldek                Landing segmentu: LDEK
/ldew                Landing segmentu: LDEW (przygotowany pod przyszłe uk/en)
/studia              Landing segmentu: przedklinika (KNNP, stonowany)
/jak-dziala          Deep-dive silnika (ANTARES, FSRS, statystyki) — wspólny
/cennik              Cennik wszystkich segmentów + FAQ zakupowe
/o-nas               Zenit Labs — kim jesteśmy, dlaczego to robimy
/kontakt             Formularz/e-mail (może być sekcją w /o-nas)
/regulamin, /polityka-prywatnosci   (istnieją)
```

Nawigacja top: Jak działa · LDEK · LDEW · Studia · Cennik · [Zaloguj się] [Załóż konto].
Footer: pełna mapa + O nas, Kontakt, prawne, © Zenit Labs Sp. z o.o.

**Zasada routera:** użytkownik w ≤5 sekund od wejścia ma odpowiedzieć sobie
„które z tych trojga to ja" i kliknąć. Home nie próbuje sprzedać wszystkiego —
Home kwalifikuje i przekazuje do landingu segmentu, który sprzedaje.

## 3. Struktura stron (sekcja po sekcji)

### Home
1. **Hero** — headline (zostaje DNA: „Nauka zaczyna się od dobrego pytania."),
   sub o platformie, CTA „Wybierz swoją ścieżkę" (scroll do routera)
   + „Zobacz, jak działa". Wizual: prawdziwy zrzut aplikacji (pulpit) na
   ciemnozielonym tle, NIE stock.
2. **Router segmentów** — 3 karty: LDEK / LDEW / Studia. Karta = do kogo
   mówimy (1 zdanie w 2. osobie) + 1 liczba + CTA na podstronę.
3. **Pasek liczb** — 18 000+ pytań · każde z wyjaśnieniem · silnik powtórek
   FSRS · interfejs w 4 językach · płatność jednorazowa.
4. **Jak działa (3 kroki)** — przenosimy z obecnego landingu (dobre copy):
   wybierasz cel → rozwiązujesz i rozumiesz → oceniasz pewność.
5. **Silnik (skrót)** — 4 kafle funkcji: inteligentna sesja, powtórki
   w terminie, mapa słabych punktów, gotowość egzaminacyjna. Link do
   /jak-dziala.
6. **Zdjęciowa sekcja „dla kogo to jest"** — pierwszy stock (patrz shot
   lista): człowiek + nauka, nie uśmiech z banku zdjęć.
7. **FAQ skrót (4 pytania)** + finałowe CTA.

### /ldek i /ldew (wspólny szablon `SegmentLanding`, inne dane)
1. Hero segmentu: nazwa egzaminu pełnym słowem, headline empatyczny, liczba
   pytań segmentu, CTA „Załóż konto" + kotwica do cennika.
2. „Znasz to" — 3 bóle targetu (inne per segment).
3. Funkcjonalności w kontekście egzaminu (5–6 kafli, w tym: data egzaminu →
   dzienna dawka pytań; readiness; wyjaśnienia).
4. Przedmioty/zakres — lista realnych przedmiotów z bazy (LDEW: 8 przedmiotów
   klinicznych z liczbami; LDEK: zakres wg arkusza egzaminu).
5. Zrzuty produktu (2–3, prawdziwe).
6. Cennik segmentu (3 karty: 30/180/365 dni — design bramki dostępu z makiety
   `claude/PROMPT-CURSOR-BRAMKA-DOSTEPU.md` — ta sama estetyka na stronie
   publicznej!).
7. FAQ segmentu + CTA.
   
   /ldew dodatkowo: sekcja językowa („ucz się po polsku, poruszaj się po
   platformie w swoim języku" — uk/ru/en) + przygotowanie architektury pod
   przyszłe tłumaczenie całej podstrony.

### /studia (KNNP — stonowany)
Hero („Przedklinika bez chaosu"), 3 kafle funkcji, karta „rok 2 stomatologii
za darmo" jako główne CTA, lista kierunków/lat, cennik 45-dniowy, krótkie FAQ.
Bez wielkich liczb, bez „GOAT" — rzeczowo.

### /jak-dziala
Narracyjny deep-dive: (1) pytanie → pewność → termin powtórki (FSRS,
retencja 90%), (2) jak inteligentna sesja wybiera pytania (priorytety:
zaległość, słabość tematu, leech — po ludzku, wzory jako smaczek w
rozwijanych szczegółach), (3) mastery i mapa słabych punktów, (4) gotowość
egzaminacyjna i percentyl, (5) rangi/streak/XP jako rytm, nie fajerwerki.
To jest strona-dowód: tu wolno być technicznym.

### /cennik
Tabela per segment (LDEK 30/180/365 · LDEW 30/180/365 · Studia 45 dni +
darmowy rok 2 stoma), wszystkie karty w estetyce bramki dostępu, pasek
zaufania Stripe/BLIK, FAQ zakupowe.
KWOTY: [DO UZUPEŁNIENIA — decyzja cenowa przed publikacją].

### /o-nas
Historia założycielska (krótko, prawdziwie): platforma budowana przez
ludzi ze środowiska medycznego, którzy sami przechodzą tę drogę. Misja:
nauka oparta na dowodach (spaced repetition, active recall) zamiast
zakuwania. Zenit Labs Sp. z o.o. + kontakt. 1 zdjęcie zespołu/założyciela
(prawdziwe, nie stock) albo do czasu sesji — bez zdjęcia.

## 4. Art direction

**Zasada:** strona publiczna = jaśniejsza siostra aplikacji. Aplikacja jest
ciemnozielono-złota; landing gra tym samym brandem, ale na jasnym tle
(łatwiejsza czytelność długiego copy, lepszy kontrast dla zdjęć), z ciemnymi
sekcjami jako akcentami rytmu (hero, sekcja silnika, finałowe CTA — ciemna
zieleń jak w aplikacji).

Tokeny (spójne z aplikacją i makietą bramki):
- Jasne tło: `#F7F5EF` (ciepła kość), tekst `#132B22`
- Ciemne sekcje: `#0B1D16` / `#112620`, tekst `#F3EFE3`
- Akcent: złoto `#D9B45B` (CTA, liczby, detale) — oszczędnie
- Zieleń brandowa `#1A4A40` (obecny landing) jako kolor pośredni
- Serif nagłówkowy + sans body — te same fonty co aplikacja/landing

Zrzuty produktu zawsze w ramce ciemnej zieleni (urządzenie/karta), żeby apka
wyglądała jak biżuteria strony.

## 5. Zdjęcia — shot lista (płatne stocki: Shutterstock / iStock)

**Kryteria wyboru (obowiązują przy każdym zdjęciu):**
- Światło naturalne, dzienne; ZERO niebieskiego „korpo-glow" i zer w tle.
- Ludzie: nikt nie patrzy w obiektyw, nikt nie robi thumbs-up. Kadr „z boku,
  przy pracy". Realistyczne biurka (bałagan dozwolony).
- Realia EU: wygląd wnętrz i sprzętu europejski (filtry lokalizacji iStock:
  Europe); unikać zdjęć z amerykańskimi mundurkami klinicznymi w krzykliwych
  kolorach.
- Spójna kolorystyka: ciepłe tony, zieleń/drewno/beż w tle. Po zakupie
  wszystkie zdjęcia przechodzą jedną korektę (lekki warm grade + delikatne
  przyciemnienie) — instrukcja w promptach Cursora.
- Format: hero 3:2 poziome min. 2400 px; sekcje 4:3 lub 1:1.

**Lista (sekcja → co na zdjęciu → frazy wyszukiwania EN):**

| # | Miejsce | Co na zdjęciu | Frazy (Shutterstock/iStock) |
|---|---------|---------------|------------------------------|
| Z1 | Home — sekcja „dla kogo" | Studentka/student uczy się wieczorem z laptopem i notatkami, kubek, ciepłe światło lampki | `medical student studying laptop night desk warm light`, `student learning home desk evening candid` |
| Z2 | /ldek hero (tło lub obok) | Ręce + model zębów/fantom na biurku, notatki obok | `dental student phantom head practice`, `dentistry study tooth model desk` |
| Z3 | /ldek sekcja bólu | Stos podręczników/skryptów z zakładkami — symbol przeładowania materiałem | `pile of medical textbooks sticky notes exam` |
| Z4 | /ldew hero | Dorosła osoba (30+) ucząca się przy oknie — dojrzały student, nie nastolatek; opcjonalnie z telefonem | `adult professional woman studying laptop window`, `mature student exam preparation home` |
| Z5 | /ldew sekcja językowa | Dłonie z telefonem, na ekranie aplikacja (podmienimy zrzutem własnym — zdjęcie tylko jako mockup dłoni) | `hand holding smartphone mockup neutral background` |
| Z6 | /studia hero | Grupa 2–3 studentów w bibliotece/sali, luźno, przy laptopach | `university students studying together library candid europe` |
| Z7 | /jak-dziala przerywnik | Makro: dłoń pisząca notatkę / fiszki na biurku | `handwriting notes flashcards study close up` |
| Z8 | /o-nas (do czasu własnej sesji) | Puste eleganckie biurko do nauki o świcie — nastrój, bez ludzi | `minimal study desk morning light books` |
| Z9 | /cennik tło paska zaufania | Abstrakcyjna makro-tekstura zieleni/papieru (subtelna) | `dark green paper texture minimal` |

Zakupowo: pakiet 10 zdjęć na iStock (Essentials wystarczy do webu) pokrywa
listę z zapasem. Zdjęcia produktu (pulpit, sesja, statystyki, podsumowanie)
robimy sami zrzutami z aplikacji — one niosą wiarygodność, stock tylko
buduje nastrój. Proporcja na stronie: ~60% zrzuty produktu / 40% stock.

## 6. SEO (fundament, nie obsesja)

- Po jednej frazie głównej na stronę: home „platforma do nauki do egzaminów
  medycznych", /ldek „pytania LDEK / nauka do LDEK", /ldew „LDEW egzamin
  weryfikacyjny przygotowanie / pytania LDEW", /studia „pytania anatomia
  fizjologia studia lekarskie", /jak-dziala „spaced repetition medycyna".
- Meta title/description per strona (w copy docu), OG image z brandem,
  sitemap.xml, dane strukturalne FAQPage na sekcjach FAQ, Product+Offer na
  /cennik.
- LDEW: od startu `hreflang`-ready routing (next-intl już jest w stacku).

## 7. Mierzenie

Jeden cel makro: rejestracja (klik „Załóż konto" → utworzone konto).
Cele mikro: wejście na cennik, klik CTA segmentu z home. Analityka:
[DO DECYZJI — Plausible/Umami (bez cookie bannera) vs GA4]. W promptach
Cursor dostaje eventy jako data-atrybuty niezależne od narzędzia.
