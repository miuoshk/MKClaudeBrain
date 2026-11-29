# Zenit Labs website review

## Human

<uploaded_files>
<file><file_path>recenzja.html</file_path><file_uuid>3bd4ae4d-ee63-4513-9476-b7735a6250d6</file_uuid></file>
</uploaded_files>

bot napisał rework strony internetowej dla zenit labs. ocen, szczegolnie copy, TEKST MA NAS POZYCJONOWAĆ PRAKTYCZNIE jako premium studio zajmującym się rozwiazaniami i innowacjami w stomatologii i MedEdTechu. kurwa to nadal wyglada jak gówno. Wzoruj się na największych technologicznych firmach świata. Anthropic, Open AI.

[attachment: recenzja.html]

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__memory__memory_append]_

**Claude created `zenitlabs-v2.html`**

```html
<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Zenit Labs — oprogramowanie dla stomatologii</title>
  <meta name="description" content="Zenit Labs to studio produktowe budujące oprogramowanie dla stomatologii i edukacji medycznej: Kurs na LDEK, silnik wyjaśnień Antares, symulator Kalibra." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    :root {
      --navy: #000216;
      --navy-2: #0A0F24;
      --ivory: #F3EFE3;
      --ivory-2: #EAE5D6;
      --ink: #0F1327;
      --ink-2: #4A5070;
      --ink-3: #8A8FA8;
      --gold: #CBAE5D;
      --gold-deep: #A98E45;
      --line: rgba(15, 19, 39, 0.14);
      --line-dark: rgba(243, 239, 227, 0.14);
      --serif: "Newsreader", "Times New Roman", serif;
      --sans: "Inter", -apple-system, "Segoe UI", sans-serif;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: var(--sans);
      font-size: 1rem;
      line-height: 1.6;
      background: var(--ivory);
      color: var(--ink);
      -webkit-font-smoothing: antialiased;
      text-rendering: optimizeLegibility;
    }
    a { color: inherit; text-decoration: none; }
    .wrap { width: min(1240px, calc(100% - 2.5rem)); margin: 0 auto; }
    @media (min-width: 768px) { .wrap { width: min(1240px, calc(100% - 6rem)); } }

    /* ---------- typographic system ---------- */
    .eyebrow {
      margin: 0;
      font-family: var(--sans);
      font-size: 0.72rem;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--gold-deep);
    }
    .dark .eyebrow { color: var(--gold); }
    h1, h2, h3, .display {
      font-family: var(--serif);
      font-weight: 400;
      margin: 0;
      letter-spacing: -0.015em;
    }
    h1 {
      font-size: clamp(2.6rem, 6.2vw, 5.6rem);
      line-height: 1.02;
      max-width: 18ch;
      text-wrap: balance;
    }
    h2 {
      font-size: clamp(2rem, 4vw, 3.4rem);
      line-height: 1.08;
      max-width: 22ch;
      text-wrap: balance;
    }
    h3 {
      font-size: clamp(1.5rem, 2.4vw, 2.1rem);
      line-height: 1.15;
    }
    .lead {
      font-family: var(--sans);
      font-size: clamp(1.05rem, 1.35vw, 1.3rem);
      line-height: 1.55;
      max-width: 34rem;
      color: var(--ink-2);
    }
    .dark .lead { color: rgba(243, 239, 227, 0.72); }
    p.body { margin: 0; font-size: 1rem; line-height: 1.65; color: var(--ink-2); max-width: 34rem; }
    .dark p.body { color: rgba(243, 239, 227, 0.7); }

    .btn {
      display: inline-flex; align-items: center; gap: 0.6rem;
      padding: 0.85rem 1.35rem;
      border-radius: 999px;
      font-size: 0.92rem; font-weight: 500;
      border: 1px solid transparent;
      transition: background .2s, color .2s, border-color .2s;
    }
    .btn-primary { background: var(--ivory); color: var(--navy); }
    .btn-primary:hover { background: #fff; }
    .btn-ghost { border-color: var(--line-dark); color: var(--ivory); }
    .btn-ghost:hover { border-color: var(--ivory); }
    .light .btn-primary { background: var(--navy); color: var(--ivory); }
    .light .btn-primary:hover { background: #1a2040; }
    .light .btn-ghost { border-color: var(--line); color: var(--ink); }
    .light .btn-ghost:hover { border-color: var(--ink); }
    .arrow { display: inline-block; transition: transform .2s; }
    a:hover .arrow { transform: translateX(3px); }
    .link { font-weight: 500; font-size: 0.95rem; border-bottom: 1px solid currentColor; padding-bottom: 1px; }

    /* ---------- header ---------- */
    header { position: sticky; top: 0; z-index: 10; background: rgba(0, 2, 22, 0.85); backdrop-filter: blur(12px); border-bottom: 1px solid var(--line-dark); }
    header .bar { display: flex; align-items: center; justify-content: space-between; height: 4.25rem; }
    .brand { display: flex; align-items: center; gap: 0.7rem; color: var(--ivory); }
    .brand svg { width: 1.35rem; height: 1.35rem; display: block; }
    .brand span { font-family: var(--serif); font-size: 1.2rem; letter-spacing: -0.01em; }
    nav { display: flex; gap: 2rem; align-items: center; }
    nav a { font-size: 0.86rem; color: rgba(243, 239, 227, 0.72); }
    nav a:hover { color: var(--ivory); }
    nav a.pill { padding: 0.5rem 1rem; border-radius: 999px; border: 1px solid var(--line-dark); color: var(--ivory); }
    @media (max-width: 640px) { nav a:not(.pill) { display: none; } }

    /* ---------- hero ---------- */
    .dark { background: var(--navy); color: var(--ivory); }
    .hero { padding: clamp(5rem, 12vw, 10rem) 0 clamp(4rem, 8vw, 7rem); }
    .hero .lead { margin-top: 2rem; }
    .hero .cta { margin-top: 2.75rem; display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .hero-grid { display: grid; gap: 3rem; align-items: end; }
    @media (min-width: 1024px) { .hero-grid { grid-template-columns: 1.15fr 0.85fr; gap: 4rem; } }

    /* product frame — miejsce na prawdziwy zrzut Kursu na LDEK */
    .frame {
      position: relative;
      aspect-ratio: 4 / 3;
      border-radius: 14px;
      border: 1px solid var(--line-dark);
      background:
        linear-gradient(180deg, rgba(243,239,227,0.05), rgba(243,239,227,0.015)),
        var(--navy-2);
      overflow: hidden;
    }
    .frame .ui { position: absolute; inset: 0; padding: 1.5rem; display: grid; grid-template-rows: auto 1fr auto; gap: 1rem; }
    .ui-top { display: flex; justify-content: space-between; align-items: center; font-size: 0.7rem; color: rgba(243,239,227,0.5); letter-spacing: 0.08em; text-transform: uppercase; }
    .ui-q { font-family: var(--serif); font-size: clamp(1rem, 1.6vw, 1.35rem); line-height: 1.35; color: var(--ivory); max-width: 30ch; }
    .ui-opts { display: grid; gap: 0.5rem; margin-top: 1rem; }
    .ui-opt { padding: 0.6rem 0.8rem; border-radius: 8px; border: 1px solid var(--line-dark); font-size: 0.8rem; color: rgba(243,239,227,0.65); display: flex; gap: 0.7rem; }
    .ui-opt b { font-weight: 500; color: rgba(243,239,227,0.45); }
    .ui-opt.ok { border-color: var(--gold); color: var(--ivory); }
    .ui-opt.ok b { color: var(--gold); }
    .ui-bottom { display: flex; justify-content: space-between; font-size: 0.72rem; color: rgba(243,239,227,0.45); }
    .ui-bottom em { font-style: normal; color: var(--gold); }

    /* ---------- facts strip ---------- */
    .facts { border-top: 1px solid var(--line-dark); }
    .facts .row { display: grid; gap: 1.25rem; padding: 1.5rem 0; }
    @media (min-width: 768px) { .facts .row { grid-template-columns: repeat(4, 1fr); } }
    .fact { font-size: 0.82rem; color: rgba(243,239,227,0.55); line-height: 1.4; }
    .fact strong { display: block; font-family: var(--serif); font-weight: 400; font-size: 1.35rem; color: var(--ivory); margin-bottom: 0.15rem; letter-spacing: -0.01em; }

    /* ---------- sections ---------- */
    section.block { padding: clamp(5rem, 9vw, 8.5rem) 0; }
    .head { display: grid; gap: 1.25rem; margin-bottom: clamp(3rem, 5vw, 4.5rem); }
    @media (min-width: 1024px) { .head { grid-template-columns: 1fr 1fr; align-items: end; } .head .lead { justify-self: end; max-width: 30rem; } }
    .head h2 { margin-top: 1rem; }

    /* products — rzędy jak w spisie, nie kafle */
    .products { border-top: 1px solid var(--line); }
    .product { display: grid; gap: 1rem; padding: 2.5rem 0; border-bottom: 1px solid var(--line); align-items: start; }
    @media (min-width: 900px) { .product { grid-template-columns: 6rem 1.1fr 1fr 9rem; gap: 2rem; } }
    .product .idx { font-family: var(--serif); font-size: 1.1rem; color: var(--ink-3); }
    .product h3 { margin: 0; }
    .product .sub { margin: 0.35rem 0 0; font-size: 0.9rem; color: var(--ink-3); }
    .product .status { font-size: 0.78rem; color: var(--ink-3); letter-spacing: 0.06em; text-transform: uppercase; display: flex; align-items: center; gap: 0.5rem; }
    .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--ink-3); }
    .dot.live { background: #2f9e6a; }
    .dot.gold { background: var(--gold); }
    .product a.link { display: inline-block; margin-top: 1rem; }

    /* approach — trzy tezy, pełna szerokość, wąska kolumna tekstu */
    .theses { display: grid; gap: 0; border-top: 1px solid var(--line); }
    .thesis { display: grid; gap: 1rem; padding: 2.5rem 0; border-bottom: 1px solid var(--line); }
    @media (min-width: 900px) { .thesis { grid-template-columns: 6rem 1fr 1.2fr; gap: 2rem; } }
    .thesis .idx { font-family: var(--serif); font-size: 1.1rem; color: var(--ink-3); }

    /* quote / manifesto */
    .manifesto { padding: clamp(5rem, 10vw, 9rem) 0; background: var(--ivory-2); }
    .manifesto p.display { font-size: clamp(1.7rem, 3.2vw, 2.9rem); line-height: 1.22; max-width: 26ch; color: var(--ink); text-wrap: balance; }
    .manifesto p.display em { font-style: italic; color: var(--gold-deep); }

    /* company */
    .company-grid { display: grid; gap: 3rem; }
    @media (min-width: 1024px) { .company-grid { grid-template-columns: 1fr 1fr; gap: 5rem; } }
    .company-grid .col p.body + p.body { margin-top: 1.1rem; }
    .meta { display: grid; gap: 1.25rem; border-top: 1px solid var(--line); padding-top: 1.5rem; margin-top: 0.5rem; }
    @media (min-width: 640px) { .meta { grid-template-columns: 1fr 1fr; } }
    .meta div { font-size: 0.9rem; color: var(--ink-2); }
    .meta div span { display: block; font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 0.25rem; }

    /* contact */
    .contact { padding: clamp(5rem, 10vw, 9rem) 0; }
    .contact .mail { font-family: var(--serif); font-size: clamp(2rem, 5vw, 4.4rem); line-height: 1.05; letter-spacing: -0.02em; color: var(--ivory); display: inline-block; margin-top: 1.25rem; border-bottom: 1px solid rgba(203,174,93,0.5); padding-bottom: 0.2rem; }
    .contact .mail:hover { border-color: var(--gold); color: var(--gold); }
    .contact .grid { display: grid; gap: 2rem; align-items: end; }
    @media (min-width: 1024px) { .contact .grid { grid-template-columns: 1.2fr 0.8fr; } }

    footer { border-top: 1px solid var(--line-dark); }
    footer .bar { display: flex; flex-wrap: wrap; gap: 1rem 2rem; justify-content: space-between; align-items: center; padding: 1.75rem 0; font-size: 0.78rem; color: rgba(243,239,227,0.5); }
    footer nav a { font-size: 0.78rem; }
    ::selection { background: rgba(203,174,93,0.35); }
  </style>
</head>
<body>

  <header class="dark">
    <div class="wrap bar">
      <a class="brand" href="#top" aria-label="Zenit Labs">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 878.74 878.74" aria-hidden="true">
          <path transform="matrix(1,0,0,-1,404.3098,378.9968)" d="M0 0V-34.096C0-44.699-3.012-55.06-8.614-64.036L-109.639-225.784C-117.591-238.494-118.013-253.976-110.723-267.049-105.482-276.567-97.048-283.314-87.109-286.266-86.808-286.386-86.928-286.808-87.169-286.808H-285.061C-285.302-286.808-285.423-286.567-285.302-286.386L-128.073-49.578-105.663-15.783-90.301 7.289-42.771 78.856C-42.651 79.037-42.41 78.976-42.35 78.796Z" fill="#CBAE5D"/>
          <path transform="matrix(1,0,0,-1,759.4913,665.8047)" d="M0 0H-197.892C-198.133 0-198.253 .422-197.952 .542-188.012 3.494-179.579 10.241-174.338 19.759-167.049 32.831-167.47 48.314-175.422 61.024L-276.446 222.772C-282.049 231.748-285.061 242.109-285.061 252.712V286.808L-285.001 286.929-242.711 365.604C-242.651 365.784-242.41 365.845-242.29 365.664L-194.759 294.097 .241 .422C.361 .241 .241 0 0 0" fill="#CBAE5D"/>
          <path transform="matrix(1,0,0,-1,543.7281,609.5095)" d="M0 0-61.459 98.345C-103.405 107.212-114.052 35.567-163.315 65.926L-206.051 .264C-208.935-4.137-209.166-9.526-206.661-14.141-204.172-18.772-199.541-21.525-194.283-21.525H-11.933C-6.741-21.525-2.143-18.822 .363-14.289 2.884-9.74 2.736-4.401 0 0" fill="#CBAE5D"/>
          <path transform="matrix(1,0,0,-1,479.6117,251.93451)" d="M0 0C0-21.539-17.461-38.999-38.999-38.999-60.538-38.999-77.999-21.539-77.999 0-77.999 21.539-60.538 38.999-38.999 38.999-17.461 38.999 0 21.539 0 0" fill="#CBAE5D"/>
        </svg>
        <span>Zenit Labs</span>
      </a>
      <nav>
        <a href="#produkty">Produkty</a>
        <a href="#podejscie">Podejście</a>
        <a href="#firma">Firma</a>
        <a class="pill" href="#kontakt">Kontakt</a>
      </nav>
    </div>
  </header>

  <main id="top">

    <!-- HERO -->
    <section class="dark hero">
      <div class="wrap hero-grid">
        <div>
          <p class="eyebrow">Studio produktowe · Zabrze</p>
          <h1 style="margin-top:1.5rem">Oprogramowanie, na&nbsp;którym stomatologia się uczy i&nbsp;pracuje.</h1>
          <p class="lead">Zenit Labs projektuje i rozwija narzędzia dla studentów, lekarzy dentystów i praktyk stomatologicznych — od nauki do egzaminu po codzienną pracę przy fotelu.</p>
          <div class="cta">
            <a class="btn btn-primary" href="#produkty">Zobacz, co budujemy <span class="arrow">→</span></a>
            <a class="btn btn-ghost" href="https://kursnaldek.pl">Kurs na LDEK</a>
          </div>
        </div>
        <div class="frame" aria-label="Kurs na LDEK — podgląd sesji">
          <!-- PLACEHOLDER: podmienić na prawdziwy zrzut sesji z kursnaldek.pl -->
          <div class="ui">
            <div class="ui-top"><span>Kurs na LDEK · Sesja</span><span>Periodontologia · 14 / 40</span></div>
            <div>
              <div class="ui-q">Który z wymienionych parametrów klinicznych najlepiej odzwierciedla utratę przyczepu łącznotkankowego?</div>
              <div class="ui-opts">
                <div class="ui-opt"><b>A</b> Głębokość kieszonki (PD)</div>
                <div class="ui-opt ok"><b>B</b> Kliniczny poziom przyczepu (CAL)</div>
                <div class="ui-opt"><b>C</b> Wskaźnik krwawienia (BOP)</div>
                <div class="ui-opt"><b>D</b> Wskaźnik płytki (PI)</div>
              </div>
            </div>
            <div class="ui-bottom"><span>Wyjaśnienie · <em>Antares</em></span><span>Następna powtórka za 6 dni</span></div>
          </div>
        </div>
      </div>
      <div class="wrap facts">
        <div class="row">
          <div class="fact"><strong>Stomatologia</strong>jedna dziedzina, cała głębokość</div>
          <div class="fact"><strong>Kurs na LDEK</strong>platforma dostępna publicznie, z płacącymi użytkownikami</div>
          <div class="fact"><strong>Antares</strong>własny silnik wyjaśnień</div>
          <div class="fact"><strong>EEC 2026</strong>półfinalista Startup Challenge</div>
        </div>
      </div>
    </section>

    <!-- PRODUKTY -->
    <section id="produkty" class="light block">
      <div class="wrap">
        <div class="head">
          <div>
            <p class="eyebrow">Produkty</p>
            <h2>Trzy narzędzia. Jedna droga: od pierwszego egzaminu do własnego gabinetu.</h2>
          </div>
          <p class="lead">Każdy produkt Zenit Labs rozwiązuje jeden konkretny problem stomatologii — i korzysta z tej samej wiedzy, którą budujemy od lat.</p>
        </div>

        <div class="products">
          <article class="product">
            <div class="idx">01</div>
            <div>
              <h3>Kurs na LDEK</h3>
              <p class="sub">Platforma adaptacyjnej nauki do egzaminów stomatologicznych</p>
            </div>
            <div>
              <p class="body">Pytania w formacie Lekarsko-Dentystycznego Egzaminu Końcowego, wyjaśnienie do każdej odpowiedzi i harmonogram powtórek liczony od daty egzaminu. Platforma mierzy, co student umie, i mówi mu, na ile jest gotowy.</p>
              <a class="link" href="https://kursnaldek.pl">kursnaldek.pl <span class="arrow">→</span></a>
            </div>
            <div class="status"><span class="dot live"></span>Dostępny</div>
          </article>

          <article class="product">
            <div class="idx">02</div>
            <div>
              <h3>Antares</h3>
              <p class="sub">Silnik wyjaśnień</p>
            </div>
            <div>
              <p class="body">Antares nie podaje poprawnej odpowiedzi. Tłumaczy mechanizm, który do niej prowadzi, i wskazuje, dlaczego pozostałe warianty są błędne — tak, żeby przy kolejnym podobnym pytaniu decyzja była już własna. Pracuje we wszystkich produktach Zenit Labs.</p>
            </div>
            <div class="status"><span class="dot gold"></span>W produktach</div>
          </article>

          <article class="product">
            <div class="idx">03</div>
            <div>
              <h3>Kalibra</h3>
              <p class="sub">Symulator haptyczny procedur stomatologicznych</p>
            </div>
            <div>
              <p class="body">Ręka uczy się inaczej niż głowa. Kalibra przenosi metody, które sprawdziły się w nauce teorii, na trening manualny: opór tkanki, kąt narzędzia, powtarzalność ruchu — mierzone, nie oceniane na oko.</p>
            </div>
            <div class="status"><span class="dot"></span>W rozwoju</div>
          </article>
        </div>
      </div>
    </section>

    <!-- MANIFEST -->
    <section class="manifesto">
      <div class="wrap">
        <p class="display">Stomatologia to zbyt precyzyjna dziedzina, żeby uczyć jej narzędziami <em>zrobionymi dla wszystkich</em>.</p>
      </div>
    </section>

    <!-- PODEJŚCIE -->
    <section id="podejscie" class="light block">
      <div class="wrap">
        <div class="head">
          <div>
            <p class="eyebrow">Podejście</p>
            <h2>Jak pracujemy.</h2>
          </div>
        </div>
        <div class="theses">
          <div class="thesis">
            <div class="idx">I</div>
            <h3>Jedna dziedzina. Cała jej głębokość.</h3>
            <p class="body">Nie budujemy oprogramowania „dla medycyny". Budujemy je dla stomatologii — dlatego znamy przedmioty, format egzaminów i rytm pracy przy fotelu od środka, a nie z briefu.</p>
          </div>
          <div class="thesis">
            <div class="idx">II</div>
            <h3>Nauka oparta na dowodach.</h3>
            <p class="body">Aktywne przypominanie i rozłożone w czasie powtórki to najlepiej przebadane metody uczenia się, jakie zna psychologia poznawcza. Nasze produkty są zbudowane wokół nich — nie wokół kolejnych odznak.</p>
          </div>
          <div class="thesis">
            <div class="idx">III</div>
            <h3>Własna technologia, od silnika po produkt.</h3>
            <p class="body">Silnik wyjaśnień, baza wiedzy, logika powtórek i interfejs powstają w jednym zespole. Kiedy zmienia się wiedza, zmienia się produkt — bez pośredników i bez kompromisów po drodze.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- FIRMA -->
    <section id="firma" class="light block" style="padding-top:0">
      <div class="wrap">
        <div class="head">
          <div>
            <p class="eyebrow">Firma</p>
            <h2>Zbudowane w środowisku, dla którego powstaje.</h2>
          </div>
        </div>
        <div class="company-grid">
          <div class="col">
            <p class="body">Zenit Labs powstało w Zabrzu, w otoczeniu Śląskiego Uniwersytetu Medycznego. Zespół łączy doświadczenie z dwóch stron stołu: studiów stomatologicznych i pracy przy dużych projektach technologicznych.</p>
            <p class="body">Pierwszy produkt, Kurs na LDEK, trafił do studentów w modelu ambasadorskim — bez budżetu reklamowego. Dziś jest platformą, za którą użytkownicy płacą, a Zenit Labs był półfinalistą EEC Startup Challenge 2026, ścieżki startupowej Europejskiego Kongresu Gospodarczego.</p>
          </div>
          <div class="col">
            <div class="meta">
              <div><span>Siedziba</span>Zabrze, Polska</div>
              <div><span>Forma</span>Zenit Labs Sp. z o.o.</div>
              <div><span>Obszar</span>Stomatologia · edukacja medyczna</div>
              <div><span>Wyróżnienie</span>Półfinalista EEC Startup Challenge 2026</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- KONTAKT -->
    <section id="kontakt" class="dark contact">
      <div class="wrap grid">
        <div>
          <p class="eyebrow">Kontakt</p>
          <a class="mail" href="mailto:info@zenitlabs.pl">info@zenitlabs.pl</a>
        </div>
        <p class="lead">Pracujemy z uczelniami, praktykami i zespołami, które budują w stomatologii. Jeśli macie problem, którego nie rozwiązuje żadne istniejące narzędzie — chętnie o nim porozmawiamy.</p>
      </div>
    </section>

  </main>

  <footer class="dark">
    <div class="wrap bar">
      <span>© 2026 Zenit Labs Sp. z o.o.</span>
      <nav>
        <a href="https://kursnaldek.pl">Kurs na LDEK</a>
        <a href="#">Regulamin</a>
        <a href="#">Polityka prywatności</a>
      </nav>
    </div>
  </footer>

</body>
</html>

```

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

**Claude shared: zenitlabs-v2.html**

Now saving the copy and the rationale to the project so the Cursor prompt has a source of truth.

_[Claude used Projects]_

Masz rację, to wygląda jak szablon Linear-dark-mode z 2022 z wklejonym briefem. Poniżej ocena, a w pliku wyżej — przebudowana strona (copy + layout) do wrzucenia do Cursora. Copy z uzasadnieniami zapisałem też w projekcie jako `ZENITLABS-STRONA-COPY-v2.md`.

**Dlaczego to nie jest premium — i dlaczego to głównie wina copy**

Zacznijmy od mechanizmu, bo on tłumaczy wszystkie objawy. Anthropic i OpenAI piszą **tezy**, nie **etykiety**. „AI research and products that put safety at the frontier" to zdanie, z którym można się nie zgodzić — i właśnie dlatego się je zapamiętuje. Bot napisał Ci na hero „Innowacje w stomatologii i MedEdTech." — to jest kategoria z katalogu, nazwa szuflady. Nikt nie kwestionuje nazwy szuflady, więc nikt jej nie zapamięta. Do tego „innowacje" masz na własnej liście słów zakazanych. Wszystko poniżej to ta sama choroba.

Trzy kolumny „Innowacje / Rozwiązania / MedEdTech" to dosłownie słowa z Twojego briefu wklejone jako nagłówki. Brief jest instrukcją dla piszącego, nie treścią dla czytającego — bot pomylił zamówienie z daniem. Pod tymi nagłówkami pisze zresztą rzeczy, które demaskują poziom: „od układu ekranu po konto i płatność ... do rozliczenia w Stripe". Żadne studio premium nie chwali się, że umie podpiąć Stripe. To argument freelancera z Useme.

Największy pojedynczy błąd: nawigacja **„Praca"**. To kalka z angielskiego „Work" (w sensie portfolio). Po polsku „Praca" w menu firmy znaczy „oferty pracy". Każdy, kto to zobaczy, czuje przez sekundę, że strona jest tłumaczona — i to jest dokładnie ta sekunda, w której premium umiera.

Sekcja „Jak to zbudowaliśmy" z listą „Next.js 16, React 19, Supabase z Postgresem i RLS" pozycjonuje Cię jako software house na zlecenie, nie jako studio z własnymi produktami. Anthropic nie pisze na stronie głównej, w czym ma frontend. RLS na homepage to już w ogóle rozmowa z samym sobą.

Półfinał EEC jest pierwszą linijką, którą widzi odwiedzający, i dostaje potem całą złotą sekcję. Top 80 to fakt do paska faktów i jednego zdania w sekcji „Firma", nie oś tożsamości. Nadmierna ekspozycja małego wyróżnienia czyta się jak niepewność — dokładnie odwrotnie niż chcesz. To samo z „ma dziś płacących użytkowników" powtórzonym dwa razy: to slajd „Traction" z pitch decka, nie zdanie ze strony premium.

Na koniec ton. „Siedzi w nim zespół", „co jeszcze siada", „piszecie na maila i opowiadacie, o co chodzi", „w sprawie zwykłego pytania" — to luz, który na stronie wygląda jak niedbalstwo, bo nie ma obok niego żadnej precyzji, która by go równoważyła. Plus jedno zdanie ze zjedzonym słowem: „Nauka idzie za pamięcią, kalendarzem" (brakuje „nie"). I brak produktów jako bytów: studio premium prezentuje nazwane rzeczy — Antares był akapitem, Kalibry nie było w ogóle.

Wizualnie: jeden font w wadze 300 na wszystkim, orby gradientowe, zero obrazu produktu, lewostronna ściana tekstu bez rytmu. Ciemne tło nie robi premium. Premium robią typografia, powietrze i jeden mocny wizual.

**Co zmieniłem w v2**

Hero mówi teraz, co robicie i po co: „Oprogramowanie, na którym stomatologia się uczy i pracuje." — jedno zdanie, które obejmuje Kurs na LDEK, Kalibrę i przyszły PMS bez wymieniania ich. Produkty są rzędami ze statusem (Dostępny / W produktach / W rozwoju), jak spis, nie kafelki. „Podejście" to trzy tezy zamiast trzech słów z briefu. Jest jedno zdanie-manifest na pełną szerokość („Stomatologia to zbyt precyzyjna dziedzina, żeby uczyć jej narzędziami zrobionymi dla wszystkich") — to jest ten moment, w którym Anthropic wstawia swoje „safety". Sekcja „Firma" z Zabrzem i SUM jako pochodzeniem, EEC w jednym zdaniu. Nawigacja: Produkty · Podejście · Firma · Kontakt. Serif w nagłówkach (Newsreader), Inter w treści, hero i kontakt ciemne, środek na kości słoniowej z Twojego brandu — jaśniejsza siostra navy, tak jak Anthropic gra ciepłą bielą.

Dwie rzeczy do Twojej decyzji, oflagowane w dokumencie: czy Kalibra ma już być publicznie na stronie (jeśli nie, wylatuje rząd 03), oraz forma prawna w stopce. Makieta sesji w hero jest placeholderem — podmień na prawdziwy zrzut z kursnaldek.pl, bo to jedyny element, którego bot nie zastąpi i który buduje wiarygodność bardziej niż wszystkie zdania razem.

[attachment: zenitlabs-v2.html]
