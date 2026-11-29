# PROMPTY-CURSOR-STRONA — implementacja wizytówki krok po kroku

> Dokument 3/3. Koncepcja: `STRONA-KONCEPCJA.md`. Copy: `STRONA-COPY.md` —
> **wgraj oba pliki do repo** (np. `docs/site/`), prompty się do nich odwołują.
> Każdy KROK = osobny czat w Cursorze. Nie łącz kroków. Po każdym kroku commit.

---

## KROK 0 — bramka prerekwizytów LDEK (bez tego strona NIE idzie na produkcję)

```
Zadanie: audyt gotowości sprzedaży LDEK. NICZEGO nie zmieniaj — wypisz stan
i braki jako listę TODO w docs/site/LDEK-GOTOWOSC.md.

Sprawdź i zaraportuj:
1. Baza treści: SELECT-y z PRODUKT-MATRYCA sekcja C — ile przedmiotów,
   tematów i aktywnych pytań ma subjects.product = 'ldek'. Dziś: 0.
2. Stripe: czy STRIPE_PRICE_LDEK_30/180/365 są ustawione na Vercel
   (w .env.example są zakomentowane).
3. Rejestracja: features/auth/actions.ts — courseType 'ldek' zwraca błąd
   coursePreparing. Co trzeba zmienić, żeby odblokować.
4. Purchase gate: productRequiresPurchase / shouldBypassPurchaseGate —
   ldek ma dziś bypass (preview bez zakupu). Co trzeba zmienić.
5. Oferty: gateCatalog — czy SKU ldek-30/180/365 są kompletne.

WARUNEK PUBLIKACJI STRONY: wszystkie 5 punktów zielone. Do tego czasu
podstrona /ldek może istnieć w kodzie, ale deploy strony z sekcją "kup LDEK"
jest zablokowany.
```

---

## KROK 1 — fundament: routing, layout, design tokens

```
Zadanie: szkielet publicznej części strony (marketing site) w istniejącej
apce Next.js. Przeczytaj najpierw docs/site/STRONA-KONCEPCJA.md (sekcje 2-4)
i docs/site/STRONA-COPY.md.

ZASADA NADRZĘDNA: strona publiczna to osobna grupa routingu app/(marketing)/
z własnym layoutem (nav + footer). Nie dotykasz app/(dashboard)/ ani auth.
Istniejący landing (obecna strona główna) zostaje w gicie, ale wypada
z routingu — nowy home go zastępuje.

1. Routing: app/(marketing)/{page,ldek,ldew,studia,jak-dziala,cennik,o-nas}
   + layout.tsx z <MarketingNav> i <MarketingFooter>.
2. Design tokens do Tailwind @theme (te same nazwy co w aplikacji, jeśli
   istnieją; brakujące dopisz):
   - jasne tło #F7F5EF, tekst na jasnym #132B22
   - ciemne sekcje #0B1D16 / #112620, tekst #F3EFE3
   - złoto #D9B45B / #EED9A0, tekst na złocie #241A05
   - zieleń pośrednia #1A4A40, linie #24443A
   Fonty: te, których używa aplikacja (serif nagłówki + sans body).
3. Komponenty bazowe (features/marketing/components/):
   - Section (wariant light/dark — dark ma tło #0B1D16 i jasny tekst)
   - Eyebrow (caps, letterspacing .18em, złota linia)
   - CtaButton (wariant gold-gradient i ghost — przenieś style CTA z bramki
     dostępu / PricingGateCard, jeśli już zaimplementowana)
   - StatBar (pasek liczb), FaqAccordion (Radix accordion, schema-ready)
4. Nav: Jak działa · LDEK · LDEW · Studia · Cennik · Zaloguj się · [Załóż
   konto - złoty]. Mobile: sheet/drawer. Sticky z blur po scrollu.
5. Wszystkie strony na razie renderują H1 z copy docu + lorem-free placeholder
   sekcji (puste Section z nagłówkami z STRONA-COPY.md).

Testy: lighthouse mobile > 90 perf na pustym szkielecie; nav klawiaturą;
brak CLS przy sticky nav.
```

---

## KROK 2 — Home

```
Zadanie: pełny Home wg STRONA-COPY.md (sekcja HOME) i STRONA-KONCEPCJA.md
(sekcja 3). Copy przenosisz 1:1 — nie parafrazujesz, nie dodajesz emoji,
nie zmieniasz nagłówków.

1. Hero (Section dark): H1 + sub + 2 CTA. Wizual: zrzut pulpitu aplikacji
   w ramce (komponent AppFrame — ciemna karta, radius 18px, subtelny złoty
   border). Zrzut: public/screens/pulpit.png [dostarczy Miłosz; do tego
   czasu placeholder z aspect-ratio 16:10].
2. Router segmentów: 3 karty (grid 3/1 kolumny). Karta: eyebrow, zdanie
   "Zdajesz LDEK." jako H3, opis, CTA-link ze strzałką. Estetyka kart jak
   bramka dostępu (border #24443A, hover translateY(-3px)).
   KNNP celowo bez liczby pytań — nie dodawaj.
3. StatBar z 5 pozycjami z copy.
4. "Jak działa" 3 kroki — numeracja 01/02/03 (to realna sekwencja, więc
   numery są uzasadnione).
5. Silnik: 4 kafle + link do /jak-dziala.
6. Sekcja zdjęciowa: obraz Z1 (public/photos/z1.jpg, patrz KROK 6) obok
   bloku tekstu "dla kogo".
7. FAQ skrót (4 pytania) + CTA finałowe (Section dark).

Eventy (data-analytics="..."): hero-cta-signup, router-ldek, router-ldew,
router-studia, footer-cta-signup.

Test: mobile 390px — router w kolumnie, hero bez poziomego scrolla.
```

---

## KROK 3 — szablon SegmentLanding + /ldek i /ldew

```
Zadanie: wspólny szablon landingu segmentu + dwie strony na nim. Wymaga
KROKU 1. Copy: STRONA-COPY.md sekcje /LDEK i /LDEW, 1:1.

ZASADA: SegmentLanding to komponent przyjmujący dane (hero, bóle, features,
zakres, pricing, faq) — /ldek i /ldew różnią się TYLKO wsadem danych
(features/marketing/content/ldek.ts, ldew.ts). Zero kopiowania JSX między
stronami. Ten sam szablon obsłuży przyszłe segmenty.

1. Sekcje szablonu: Hero (dark) → Bóle (3 karty) → Features (lista 5-6) →
   Zakres → Zrzuty produktu (2-3 w AppFrame) → Cennik segmentu → FAQ → CTA.
2. Zakres /ldew: liczby pytań per przedmiot ładowane z bazy (server
   component; query jak w PRODUKT-MATRYCA sekcja C "per przedmiot",
   filtr product='ldew', cache ISR revalidate 3600). NIE hardkoduj liczb —
   copy doc podaje stan na sierpień 2026, baza rośnie.
   Zakres /ldek: ta sama mechanika; dopóki pytań 0, sekcja renderuje się
   warunkowo (ukryta) — patrz KROK 0.
3. Cennik segmentu: karty w estetyce bramki dostępu (makieta:
   https://claude.ai/code/artifact/381abdd0-2756-41fa-8ff7-00fd443c4f8d).
   Kwoty z konfiguracji (jedno źródło: features/marketing/content/pricing.ts
   z komentarzem, że docelowo ze Stripe). CTA karty → /register z parametrem
   segmentu (?course=ldek|ldew), nie bezpośrednio do checkout.
4. /ldew: przygotuj stronę pod i18n (wszystkie stringi przez next-intl,
   locale pl jako jedyne włączone) — przyszłe uk/en to tylko pliki tłumaczeń.

Test: dane ldek.ts/ldew.ts kompletne względem copy docu; sekcja zakresu
/ldek nie renderuje się przy 0 pytań; lighthouse SEO 100 na obu.
```

---

## KROK 4 — /studia, /jak-dziala, /cennik, /o-nas

```
Zadanie: pozostałe strony. Copy 1:1 z STRONA-COPY.md.

1. /studia: TEN SAM SegmentLanding, wsad knnp.ts — ale wariant "quiet":
   bez liczby pytań w hero, karta trial "rok 2 stomatologii za darmo" jako
   najmocniejszy element (złota ramka featured jak w bramce). Publiczna
   nazwa segmentu to "Studia / przedklinika" — słowo "KNNP" nie może
   pojawić się nigdzie w UI.
2. /jak-dziala: strona narracyjna (prose, max-width 65ch, sekcje 1-6
   z copy). Rozwijane "dla ciekawych" = <details> stylowane, wewnątrz
   realne wagi z copy. Przerywnik: zdjęcie Z7. Diagram sekcji 2 (skład
   sesji): prosty inline SVG trzech strumieni (powtórki/nowe/leeche)
   łączących się w sesję — bez biblioteki.
3. /cennik: 3 bloki segmentów, karty jak w bramce, pasek zaufania
   Stripe/BLIK/Apple Pay/Google Pay, FAQ zakupowe z JSON-LD FAQPage.
4. /o-nas: prose + dane spółki. Bez zdjęcia zespołu (placeholder komentarz
   do przyszłej sesji).

Test: /cennik waliduje się w Rich Results Test (FAQPage); /jak-dziala
czyta się na 390px bez poziomego scrolla (SVG w overflow-x: auto).
```

---

## KROK 5 — SEO, OG, sitemap, analityka

```
Zadanie: warstwa SEO i pomiaru. Wymaga KROKÓW 2-4.

1. Metadata API per strona: title + description z STRONA-COPY.md (sekcje
   Meta), canonical, OG + Twitter card.
2. OG image: jeden szablon (ciemna zieleń, złoty akcent, serif) generowany
   przez next/og — tytuł strony jako parametr.
3. sitemap.xml + robots.txt (marketing publiczny; /pulpit i reszta
   dashboardu disallow).
4. JSON-LD: Organization (Zenit Labs) na home; FAQPage na /cennik i FAQ
   segmentów; Product + Offer na /cennik [uwaga: kwoty muszą być finalne].
5. Analityka: [Plausible/Umami/GA4 — wybór Miłosza]. Eventy czytaj
   z data-analytics — jeden listener w layout (marketing), żaden komponent
   nie importuje SDK bezpośrednio.
6. hreflang: przygotowane, ale emitowane dopiero gdy locale > 1.

Test: lighthouse SEO 100 wszędzie; OG poprawny w debuggerze
opengraph.xyz dla 3 stron.
```

---

## KROK 6 — zdjęcia i media

```
Zadanie: pipeline mediów. Zdjęcia stockowe dostarczy Miłosz do
public/photos/ wg shot listy Z1-Z9 (STRONA-KONCEPCJA.md sekcja 5),
zrzuty produktu do public/screens/.

1. Wszystkie obrazy przez next/image z sizes, priority tylko hero.
2. Skrypt scripts/optimize-photos.mjs (sharp): resize do max 2400px,
   WebP + AVIF, quality 80; oraz JEDNOLITA korekta stocków: nasycenie -8%,
   temperatura +5 (warm), delikatna winieta — żeby 9 zdjęć z różnych sesji
   wyglądało jak jedna. Zapisz parametry w skrypcie, nie ręcznie.
3. Zrzuty produktu: bez korekty kolorów (UI ma wyglądać jak UI), w AppFrame.
4. Placeholdery blur (plaiceholder albo statyczny blurDataURL).
5. Alt-teksty: opisowe, po polsku, z pliku content/photoAlts.ts.

Test: LCP hero < 2.5s na moto g4 throttling; żaden obraz nie ładuje się
poza viewportem bez lazy.
```

---

## KROK 7 — QA i publikacja

```
Zadanie: przegląd końcowy przed deployem.

1. Copy-diff: porównaj tekst na stronach z docs/site/STRONA-COPY.md —
   wypisz każdą różnicę (parafrazy niedozwolone).
2. Czerwona lista: grep strony pod kątem zakazanych claimów
   z PRODUKT-MATRYCA sekcja B — w szczególności: "subskrypcja", "arkusze
   CEM", "OSCE", "powiadomienia", "KNNP" w UI. Ma być 0 trafień.
3. Lighthouse wszystkie strony: perf > 90 mobile, SEO 100, a11y > 95.
4. Klawiatura: pełna nawigacja bez myszy, focus-visible wszędzie.
5. 404 i linki: crawl wewnętrzny (linkinator albo skrypt) — 0 broken links.
6. KROK 0 re-check: jeśli LDEK-GOTOWOSC.md ma czerwone punkty — feature
   flag NEXT_PUBLIC_SITE_LDEK_SALES=false ukrywa cennik LDEK i zmienia CTA
   /ldek na "Załóż konto" bez obietnicy zakupu. Deploy strony dozwolony
   tylko z tą flagą ustawioną świadomie.

Wynik: raport QA w docs/site/QA-RAPORT.md + lista blockerów (jeśli są).
```

---

## Kolejność i zależności

```
KROK 0 (audyt, równolegle) ──────────────┐
KROK 1 → KROK 2 → KROK 3 → KROK 4 → KROK 5 → KROK 7
                              KROK 6 (media, równolegle od KROKU 2)
```

Rzeczy, które dostarcza Miłosz (nie Cursor):
- decyzja cenowa (kwoty do pricing.ts) — przed KROKIEM 5 (JSON-LD Offer)
- zakupione zdjęcia Z1-Z9 → public/photos/ — przed KROKIEM 6
- zrzuty produktu (pulpit, sesja, statystyki, podsumowanie) → public/screens/
- wybór analityki — przed KROKIEM 5
- adres kontaktowy + dane rejestrowe spółki → /o-nas
- baza pytań LDEK w prod — warunek zdjęcia flagi z KROKU 7.6
```
