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
