# Ekran bramek płatności rework

## Human

Zaproponuj estetyczny rework tego ekranu - to bramki płatności na kursie na LDEK i potem na kursie na LDEW. Wyglądają trochę biednie i jak z lat 90. Muszą wyglądać ładnie i zgrabnie. Po kliknięciu przejdź do płatności - przenosi na okienko do stripe i tak. Model będzie replikowalny - bo design pójdzie na 3 różne pricingi na Kurs na LDEW.

[attachment: Zrzut ekranu 20260829 o 02.48.41.png]

## Assistant

_[Claude used Projects]_

_[Claude used mcp__memory__memory_list]_

**Claude asked:** Co ma być efektem końcowym tej rundy?
- Makieta HTML + prompt Cursor (Recommended): Klikalna makieta jako artifact (jak przy filtrze źródła) + gotowy prompt do wklejenia w Cursora, w stylu Twoich PROMPT-CURSOR-*.
- Sama makieta HTML: Tylko klikalny artifact z nowym designem, implementację ogarniesz sam.
- Tylko opis/koncepcja: Szczegółowy opis reworku bez makiety — kierunek, layout, typografia, mikrodetale.

**Claude asked:** Czy na kartach mają być widoczne ceny (np. „297 zł · dostęp do egzaminu”)? Teraz jest tylko „Dostęp płatny jednorazowo”.
- Tak, pokazujemy ceny (Recommended): Cena na karcie to standard dobrego pricingu — mniej tarcia przed Stripe. Podaj kwoty w polu Other albo dam placeholdery do podmiany.
- Nie, bez cen: Cena dopiero w Stripe Checkout. Karty komunikują tylko zakres i status dostępu.

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used Skill]_

Mam już pełen kontekst — piszę makietę.

**Claude created `bramka-dostepu-makieta.html`**

```html
<title>Bramka dostępu LDEK/LDEW</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Poppins:wght@400;500;600&display=swap">
<style>
  /* ————— Tokeny (jedno źródło prawdy — do przeniesienia 1:1 do Tailwind theme) ————— */
  :root{
    --bg:            #0B1D16;   /* tło aplikacji — głęboka zieleń */
    --bg-glow:       #143427;   /* poświata za nagłówkiem */
    --surface:       #112620;   /* karta — baza */
    --surface-hi:    #163026;   /* karta — górny gradient / hover */
    --line:          #24443A;   /* obramowania spoczynkowe */
    --line-soft:     #1B382E;   /* delikatniejsze podziały wewnątrz kart */
    --ink:           #F3EFE3;   /* tekst główny — ciepła kość słoniowa */
    --ink-dim:       #A7BCAF;   /* tekst drugorzędny */
    --ink-faint:     #6E8579;   /* metadane, stopka */
    --gold:          #D9B45B;   /* akcent marki */
    --gold-hi:       #EED9A0;   /* rozświetlenie złota (gradienty, hover) */
    --gold-ink:      #241A05;   /* tekst na złotym CTA */
    --trial:         #7FD6B4;   /* stan: rok testowy */
    --owned:         #9BC98F;   /* stan: kupiony/aktywny */
    --radius:        18px;
    --font-display:  "Playfair Display", "Georgia", serif;
    --font-body:     "Poppins", "Segoe UI", system-ui, sans-serif;
  }

  *{ box-sizing:border-box; }
  html,body{ margin:0; }
  body{
    background:
      radial-gradient(1100px 520px at 50% -180px, var(--bg-glow) 0%, transparent 70%),
      var(--bg);
    color:var(--ink);
    font-family:var(--font-body);
    font-size:15px;
    line-height:1.55;
    -webkit-font-smoothing:antialiased;
    min-height:100vh;
  }

  .gate{
    max-width:1180px;
    margin:0 auto;
    padding:72px 32px 64px;
  }

  /* ————— Nagłówek ————— */
  .gate-header{ max-width:640px; margin-bottom:44px; }
  .eyebrow{
    margin:0 0 14px;
    font-size:11.5px; font-weight:600;
    letter-spacing:.22em; text-transform:uppercase;
    color:var(--gold);
    display:flex; align-items:center; gap:12px;
  }
  .eyebrow::after{
    content:""; height:1px; width:56px;
    background:linear-gradient(90deg, var(--gold), transparent);
  }
  h1{
    margin:0 0 14px;
    font-family:var(--font-display);
    font-weight:600;
    font-size:clamp(34px, 4.5vw, 46px);
    line-height:1.12;
    letter-spacing:.005em;
    text-wrap:balance;
  }
  .lede{ margin:0; color:var(--ink-dim); max-width:56ch; }
  .lede strong{ color:var(--ink); font-weight:500; }

  /* ————— Siatka kart ————— */
  .grid{
    display:grid;
    grid-template-columns:repeat(auto-fill, minmax(255px, 1fr));
    gap:20px;
    align-items:stretch;
  }

  /* ————— Karta ————— */
  .card{
    position:relative;
    display:flex; flex-direction:column;
    border-radius:var(--radius);
    background:linear-gradient(172deg, var(--surface-hi) 0%, var(--surface) 42%);
    border:1px solid var(--line);
    padding:26px 24px 24px;
    transition:transform .22s ease, border-color .22s ease, box-shadow .22s ease;
  }
  @media (prefers-reduced-motion: reduce){
    .card, .cta{ transition:none !important; }
  }
  .card:hover{
    transform:translateY(-3px);
    border-color:#39584B;
    box-shadow:0 18px 40px -18px rgba(0,0,0,.55);
  }

  /* Karta wyróżniona („Twój rok”) — złota ramka gradientowa */
  .card[data-featured]{
    border:1px solid transparent;
    background:
      linear-gradient(172deg, var(--surface-hi) 0%, var(--surface) 42%) padding-box,
      linear-gradient(160deg, var(--gold-hi) 0%, var(--gold) 30%, #6d5a26 75%, var(--gold) 100%) border-box;
    box-shadow:0 22px 48px -20px rgba(0,0,0,.6), 0 0 0 1px rgba(217,180,91,.06);
  }
  .card[data-featured]:hover{
    box-shadow:0 26px 54px -20px rgba(0,0,0,.65), 0 0 34px -10px rgba(217,180,91,.35);
  }
  .flag{
    position:absolute; top:-11px; left:22px;
    font-size:10.5px; font-weight:600; letter-spacing:.14em; text-transform:uppercase;
    color:var(--gold-ink);
    background:linear-gradient(120deg, var(--gold-hi), var(--gold));
    border-radius:999px;
    padding:4px 12px 3px;
  }

  /* Wiersz: kierunek + status */
  .card-top{
    display:flex; justify-content:space-between; align-items:center;
    gap:10px; margin-bottom:6px;
  }
  .kierunek{
    font-size:11px; font-weight:600;
    letter-spacing:.18em; text-transform:uppercase;
    color:var(--ink-faint);
  }
  .chip{
    display:inline-flex; align-items:center; gap:5px;
    font-size:11px; font-weight:500;
    padding:4px 10px;
    border-radius:999px;
    border:1px solid var(--line);
    color:var(--ink-dim);
    white-space:nowrap;
  }
  .chip svg{ width:11px; height:11px; flex:none; }
  .chip-locked{ color:#CDB77E; border-color:#4A3F22; background:rgba(217,180,91,.07); }
  .chip-trial { color:var(--trial); border-color:#2C5A49; background:rgba(127,214,180,.08); }
  .chip-owned { color:var(--owned); border-color:#3E5C38; background:rgba(155,201,143,.08); }
  .only-owned .chip-owned{ }

  .card h2{
    margin:0 0 16px;
    font-family:var(--font-display);
    font-weight:600;
    font-size:30px;
    line-height:1.1;
  }

  /* Zakres dostępu */
  .includes{
    list-style:none; margin:0 0 20px; padding:16px 0 0;
    border-top:1px solid var(--line-soft);
    display:grid; gap:9px;
    font-size:13px; color:var(--ink-dim);
  }
  .includes li{ display:flex; gap:9px; align-items:flex-start; }
  .includes svg{ width:13px; height:13px; flex:none; margin-top:3px; color:var(--gold); }
  .card[data-state="trial"] .includes svg{ color:var(--trial); }
  .card[data-state="owned"] .includes svg{ color:var(--owned); }

  /* Cena */
  .price-row{
    margin-top:auto;
    padding-top:16px;
    display:flex; align-items:baseline; gap:8px;
    margin-bottom:14px;
  }
  .price{
    font-family:var(--font-display);
    font-weight:700; font-size:30px; line-height:1;
    font-variant-numeric:tabular-nums;
  }
  .price-note{ font-size:11.5px; color:var(--ink-faint); line-height:1.35; }

  /* CTA */
  .cta{
    appearance:none; width:100%;
    border-radius:12px;
    padding:12px 16px;
    font-family:var(--font-body); font-size:13.5px; font-weight:600;
    letter-spacing:.02em;
    cursor:pointer;
    transition:transform .18s ease, box-shadow .18s ease, background-color .18s ease, border-color .18s ease;
  }
  .cta:focus-visible{ outline:2px solid var(--gold-hi); outline-offset:2px; }
  .cta:active{ transform:translateY(1px); }

  .cta-gold{
    border:none;
    color:var(--gold-ink);
    background:linear-gradient(120deg, var(--gold-hi) 0%, var(--gold) 55%, #C9A245 100%);
    box-shadow:0 10px 24px -12px rgba(217,180,91,.55);
  }
  .cta-gold:hover{ box-shadow:0 14px 30px -12px rgba(217,180,91,.75); transform:translateY(-1px); }

  .cta-ghost{
    background:transparent;
    border:1px solid var(--line);
    color:var(--ink);
  }
  .cta-ghost:hover{ border-color:#3E6152; background:rgba(255,255,255,.03); }

  /* Widoczność wariantów wg stanu karty */
  .card [data-when]{ display:none; }
  .card[data-state="locked"] [data-when~="locked"]{ display:revert; }
  .card[data-state="trial"]  [data-when~="trial"] { display:revert; }
  .card[data-state="owned"]  [data-when~="owned"] { display:revert; }
  .card[data-state="locked"] .includes [data-when~="locked"],
  .card[data-state="trial"]  .includes [data-when~="trial"],
  .card[data-state="owned"]  .includes [data-when~="owned"]{ display:flex; }
  .card [data-when].price-row{ }
  .card[data-state="locked"] .price-row[data-when~="locked"],
  .card[data-state="trial"]  .price-row[data-when~="trial"],
  .card[data-state="owned"]  .price-row[data-when~="owned"]{ display:flex; }

  /* ————— Pasek zaufania ————— */
  .trust{
    margin-top:36px;
    padding-top:22px;
    border-top:1px solid var(--line-soft);
    display:flex; flex-wrap:wrap; align-items:center; gap:10px 26px;
    font-size:12px; color:var(--ink-faint);
  }
  .trust .item{ display:inline-flex; align-items:center; gap:8px; }
  .trust svg{ width:13px; height:13px; color:var(--gold); opacity:.85; }

  /* ————— Panel podglądu stanów (tylko makieta) ————— */
  .demo{
    margin-top:48px;
    border:1px dashed #33523F;
    border-radius:14px;
    padding:16px 20px;
    display:flex; flex-wrap:wrap; align-items:center; gap:10px 16px;
    font-size:12px; color:var(--ink-faint);
  }
  .demo b{ color:var(--ink-dim); font-weight:600; letter-spacing:.12em; text-transform:uppercase; font-size:10.5px; }
  .demo button{
    appearance:none; cursor:pointer;
    background:transparent; color:var(--ink-dim);
    border:1px solid var(--line); border-radius:999px;
    padding:5px 14px; font-family:var(--font-body); font-size:12px;
  }
  .demo button[aria-pressed="true"]{ border-color:var(--gold); color:var(--gold); }
  .demo button:focus-visible{ outline:2px solid var(--gold-hi); outline-offset:2px; }

  /* ————— Toast (symulacja przekierowania do Stripe) ————— */
  .toast{
    position:fixed; left:50%; bottom:28px; transform:translateX(-50%) translateY(12px);
    background:#1A362B; border:1px solid #39584B; color:var(--ink);
    border-radius:12px; padding:11px 18px;
    font-size:13px; box-shadow:0 16px 40px -12px rgba(0,0,0,.6);
    opacity:0; pointer-events:none;
    transition:opacity .25s ease, transform .25s ease;
  }
  .toast.show{ opacity:1; transform:translateX(-50%) translateY(0); }
  .toast b{ color:var(--gold); font-weight:600; }

  @media (max-width:640px){
    .gate{ padding:48px 20px 48px; }
    .grid{ grid-template-columns:1fr; }
  }
</style>

<main class="gate">
  <header class="gate-header">
    <p class="eyebrow">Kurs na LDEW · Dostęp</p>
    <h1>Wybierz kierunek i&nbsp;rok</h1>
    <p class="lede"><strong>Stomatologia · rok 2</strong> jest otwarta jako darmowy rok testowy. Pozostałe roczniki odblokujesz jedną płatnością — <strong>bez subskrypcji</strong>, z dostępem aż do egzaminu.</p>
  </header>

  <div class="grid">

    <!-- KARTA 1 — płatna, wyróżniona jako „Twój rok” (stan przełączalny w panelu demo) -->
    <article class="card" data-state="locked" data-featured id="card-demo">
      <span class="flag">Twój rok</span>
      <div class="card-top">
        <span class="kierunek">Stomatologia</span>
        <span class="chip chip-locked" data-when="locked">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          Do odblokowania
        </span>
        <span class="chip chip-owned" data-when="owned">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>
          Aktywny
        </span>
      </div>
      <h2>Rok 1</h2>
      <ul class="includes">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Pełna baza pytań rocznika z wyjaśnieniami</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>ANTARES — inteligentne sesje i powtórki</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Statystyki, rangi i gotowość egzaminacyjna</li>
      </ul>
      <div class="price-row" data-when="locked">
        <span class="price">297 zł</span>
        <span class="price-note">jednorazowo · dostęp do egzaminu</span>
      </div>
      <div class="price-row" data-when="owned">
        <span class="price-note">Dostęp opłacony — ważny do egzaminu.</span>
      </div>
      <button class="cta cta-gold" data-when="locked" data-stripe>Odblokuj dostęp</button>
      <button class="cta cta-ghost" data-when="owned">Przejdź do pulpitu</button>
    </article>

    <!-- KARTA 2 — rok testowy (darmowy) -->
    <article class="card" data-state="trial">
      <div class="card-top">
        <span class="kierunek">Stomatologia</span>
        <span class="chip chip-trial">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 3h6M10 3v5.5L4.8 18a2.2 2.2 0 0 0 2 3.2h10.4a2.2 2.2 0 0 0 2-3.2L14 8.5V3"/></svg>
          Rok testowy
        </span>
      </div>
      <h2>Rok 2</h2>
      <ul class="includes">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Wszystko to, co w rocznikach płatnych</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Bez karty i bez zobowiązań</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Sprawdź platformę, zanim kupisz swój rok</li>
      </ul>
      <div class="price-row">
        <span class="price">0 zł</span>
        <span class="price-note">pełny dostęp w okresie testowym</span>
      </div>
      <button class="cta cta-ghost">Przejdź do pulpitu</button>
    </article>

    <!-- KARTA 3 — płatna -->
    <article class="card" data-state="locked">
      <div class="card-top">
        <span class="kierunek">Stomatologia</span>
        <span class="chip chip-locked">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          Do odblokowania
        </span>
      </div>
      <h2>Rok 3</h2>
      <ul class="includes">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Pełna baza pytań rocznika z wyjaśnieniami</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>ANTARES — inteligentne sesje i powtórki</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Statystyki, rangi i gotowość egzaminacyjna</li>
      </ul>
      <div class="price-row">
        <span class="price">297 zł</span>
        <span class="price-note">jednorazowo · dostęp do egzaminu</span>
      </div>
      <button class="cta cta-gold" data-stripe>Odblokuj dostęp</button>
    </article>

    <!-- KARTA 4 — płatna, inny kierunek -->
    <article class="card" data-state="locked">
      <div class="card-top">
        <span class="kierunek">Lekarski</span>
        <span class="chip chip-locked">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
          Do odblokowania
        </span>
      </div>
      <h2>Rok 1</h2>
      <ul class="includes">
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Pełna baza pytań rocznika z wyjaśnieniami</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>ANTARES — inteligentne sesje i powtórki</li>
        <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><path d="M4.5 12.5l5 5 10-11"/></svg>Statystyki, rangi i gotowość egzaminacyjna</li>
      </ul>
      <div class="price-row">
        <span class="price">297 zł</span>
        <span class="price-note">jednorazowo · dostęp do egzaminu</span>
      </div>
      <button class="cta cta-gold" data-stripe>Odblokuj dostęp</button>
    </article>

  </div>

  <footer class="trust">
    <span class="item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
      Płatności obsługuje <b>&nbsp;Stripe</b>
    </span>
    <span class="item">BLIK · karta · Apple&nbsp;Pay · Google&nbsp;Pay</span>
    <span class="item">Dostęp aktywny natychmiast po płatności</span>
  </footer>

  <div class="demo" role="group" aria-label="Podgląd stanów karty — tylko w makiecie">
    <b>Podgląd stanów · tylko makieta</b>
    <span>Karta „Stomatologia · Rok 1”:</span>
    <button aria-pressed="true"  data-set-state="locked">Do odblokowania</button>
    <button aria-pressed="false" data-set-state="owned">Kupiona (Aktywny)</button>
  </div>
</main>

<div class="toast" id="toast">→ Przekierowanie do <b>Stripe Checkout</b> (w makiecie: symulacja)</div>

<script>
  // Symulacja przejścia do Stripe
  const toast = document.getElementById('toast');
  let toastTimer;
  document.addEventListener('click', (e) => {
    const stripeBtn = e.target.closest('[data-stripe]');
    if (stripeBtn) {
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }
    const stateBtn = e.target.closest('[data-set-state]');
    if (stateBtn) {
      document.getElementById('card-demo').dataset.state = stateBtn.dataset.setState;
      document.querySelectorAll('[data-set-state]').forEach(b =>
        b.setAttribute('aria-pressed', String(b === stateBtn)));
    }
  });
</script>

```

_[Claude used Edit]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Artifact]_

Teraz weryfikacja wizualna makiety (screenshot w headless Chromium) i prompt dla Cursora.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Artifact]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `PROMPT-CURSOR-BRAMKA-DOSTEPU.md`**

```markdown
# PROMPT CURSOR — Rework bramki dostępu „Wybierz kierunek i rok" (LDEK + LDEW)

> Wklej do Cursora w całości. Makieta klikalna (stan docelowy):
> https://claude.ai/code/artifact/381abdd0-2756-41fa-8ff7-00fd443c4f8d
> W makiecie na dole jest panel „Podgląd stanów" — pokazuje kartę w stanie kupionym. Panelu NIE implementujesz.

```
Zadanie: redesign ekranu wyboru kierunku i roku (bramka płatności przed pulpitem).
Ten sam komponent obsłuży docelowo 3 pricingi Kursu na LDEW — projektuj pod
reużywalność, nie pod jeden ekran.

Makieta pokazująca docelowy wygląd i stany (klikalna):
https://claude.ai/code/artifact/381abdd0-2756-41fa-8ff7-00fd443c4f8d

ZASADA NADRZĘDNA: to jest KOMPONENT, nie strona. Ekran to cienki wrapper,
który mapuje dane (roczniki + entitlements użytkownika) na listę propsów.
Jeśli kusi Cię hardkodowanie czterech kart w JSX — wróć do tego akapitu.

── 1. Komponent ────────────────────────────────────────────────────────────

PricingGate (server) + PricingGateCard (client, bo hover/click):

type GateCardState = 'locked' | 'trial' | 'owned';

interface GateCard {
  kierunek: string;          // "Stomatologia" | "Lekarski" — z danych, nie z enuma
  rok: string;               // "Rok 1"
  state: GateCardState;
  featured?: boolean;        // złota ramka + flaga "Twój rok"
  price?: { amount: string; note: string };   // brak przy owned
  includes: string[];        // 3 pozycje, max ~45 znaków każda
  stripePriceId?: string;    // tylko dla locked
  href?: string;             // dla trial/owned → pulpit
}

Reużycie w LDEW: ta sama para komponentów, inne dane wejściowe. Żadnych
"if (product === 'ldew')" w środku komponentu — różnice produktowe żyją
w loaderze danych, nie w UI.

── 2. Design tokens (dopisz do Tailwind v4 @theme, nie inline) ─────────────

--bg:         #0B1D16   tło ekranu (+ radial glow #143427 za nagłówkiem)
--surface:    #112620   karta (gradient 172deg od #163026 do #112620)
--line:       #24443A   bordery; #1B382E podziały wewnątrz karty
--ink:        #F3EFE3   tekst; --ink-dim #A7BCAF; --ink-faint #6E8579
--gold:       #D9B45B   akcent; --gold-hi #EED9A0; tekst na złocie #241A05
--trial:      #7FD6B4   chip roku testowego
--owned:      #9BC98F   chip "Aktywny"
radius kart: 18px; CTA: 12px

Jeżeli w projekcie istnieją już zmienne o tych rolach (sprawdź globals /
theme) — użyj istniejących i tylko uzupełnij brakujące. Fonty: te, których
apka już używa dla nagłówków serif i body sans (makieta używa Playfair
Display + Poppins jako stand-inów — NIE dodawaj nowych fontów, jeśli apka
ma swoje).

── 3. Anatomia karty (kolejność pionowa, flex column) ──────────────────────

1. wiersz: eyebrow kierunku (caps, letterspacing .18em, --ink-faint)
   + chip stanu po prawej (flex-wrap: wrap, chip może zejść niżej)
   - locked: ikona kłódki, "Płatny", złotawy (#CDB77E / border #4A3F22)
   - trial:  "Testowy", kolor --trial
   - owned:  ptaszek, "Aktywny", kolor --owned
2. tytuł serif ~30px: "Rok 1"
3. lista includes: 3 pozycje, ptaszki w kolorze stanu, border-top #1B382E
4. price-row (margin-top: auto — dociąga do dołu, karty w gridzie równe):
   - locked: "297 zł" serif bold + nota "jednorazowo · dostęp do egzaminu"
   - trial:  "0 zł" + "pełny dostęp w okresie testowym"
   - owned:  bez ceny, tylko "Dostęp opłacony — ważny do egzaminu."
5. CTA full-width:
   - locked: złoty gradient (120deg, --gold-hi → --gold → #C9A245),
     tekst "Odblokuj dostęp", ciemny tekst #241A05, glow shadow
   - trial/owned: ghost (border --line), "Przejdź do pulpitu"

featured: border 1px transparent + podwójny background (padding-box surface,
border-box złoty gradient 160deg) — technika z makiety, NIE outline.
Flaga "Twój rok" absolute -11px nad kartą. Featured wyznaczasz z danych
(rok użytkownika z profilu), nie hardkodem.

Hover karty: translateY(-3px) + cień; transition ~220ms; wszystkie
animacje za prefers-reduced-motion (w projekcie jest Framer Motion —
możesz użyć, ale CSS wystarczy).

── 4. Layout ekranu ────────────────────────────────────────────────────────

- max-width 1180px; grid repeat(auto-fill, minmax(255px, 1fr)), gap 20px;
  mobile 1 kolumna. auto-fill, nie auto-fit — 3 karty LDEW nie mają się
  rozciągać na pełną szerokość.
- Nagłówek: eyebrow "KURS NA LDEK · DOSTĘP" (u LDEW analogicznie) ze złotą
  linią po prawej, H1 serif "Wybierz kierunek i rok", lede z <strong> na
  nazwie darmowego rocznika i "bez subskrypcji".
- Pod gridem pasek zaufania (border-top, --ink-faint, 12px):
  kłódka + "Płatności obsługuje Stripe" · "BLIK · karta · Apple Pay ·
  Google Pay" · "Dostęp aktywny natychmiast po płatności".
  Ten pasek to element konwersyjny — nie pomijaj go.

── 5. Zachowanie ───────────────────────────────────────────────────────────

- locked → CTA odpala istniejący flow Stripe Checkout (server action, jak
  na /cennik); podczas requestu CTA disabled + spinner, żeby nie było
  podwójnych sesji checkout.
- trial/owned → nawigacja do pulpitu wybranego rocznika (obecne zachowanie
  "Przejdź do pulpitu" zostaje).
- Stan owned bierzesz z entitlements/purchases użytkownika po powrocie
  ze Stripe (webhook już istnieje) — karta ma się przełączyć na "Aktywny"
  bez zmian w API.
- CENY: kwoty w makiecie (297 zł) to PLACEHOLDERY. Źródłem prawdy są ceny
  ze Stripe/konfiguracji — nie hardkoduj kwot w komponencie.

── 6. Czego NIE robić ──────────────────────────────────────────────────────

- Żadnego osobnego przycisku "Przejdź do pulpitu" pod gridem (obecny złoty
  sierota na dole ekranu znika — jego rolę przejmują CTA na kartach).
- Nie zmieniaj copy chipów na dłuższe ("Do odblokowania" itp. łamie layout
  przy "STOMATOLOGIA" — sprawdzone).
- Nie dodawaj panelu "Podgląd stanów" z makiety — to narzędzie demo.
- Nie ruszaj sidebara, topbara ani logiki wyboru current_product.

Testy ręczne przed commitem:
- karta locked/trial/owned renderuje właściwy chip, price-row i CTA
- featured wygląda dobrze obok zwykłych kart (równe wysokości)
- 390px szerokości: 1 kolumna, chip nie wystaje poza kartę
- klawiatura: focus-visible na CTA widoczny (złoty outline)
```

---

## Notatki do replikacji na LDEW (3 pricingi)

Ten sam `PricingGate`, inny wsad danych. Przy 3 kartach grid `auto-fill`
z `minmax(255px, 1fr)` da 3 kolumny na desktopie i nie rozciągnie kart
absurdalnie. `featured` wskazuje wariant rekomendowany (środkowy pricing
albo rok użytkownika). Kwoty i `stripePriceId` per pricing — z konfiguracji,
nie z JSX.

Placeholdery do podmiany przed wdrożeniem: kwoty (297 zł), treść `includes`
(3 bullet'y — najlepiej z realnymi liczbami pytań per rocznik), tekst lede.

```

_[Claude used Projects]_

**Claude shared: PROMPT-CURSOR-BRAMKA-DOSTEPU.md**

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Gotowe! Masz dwie rzeczy: klikalną makietę reworku (karta artifactu powyżej — otwórz i najedź na karty, kliknij CTA) oraz prompt dla Cursora, zapisany też w projekcie jako `claude/PROMPT-CURSOR-BRAMKA-DOSTEPU.md`.

Co zmieniłem względem obecnego ekranu i dlaczego:

**Karty przestały być pustymi pudełkami.** Obecnie każda karta mówi tylko "Dostęp płatny jednorazowo" — zero powodu, żeby zapłacić. Teraz każda ma: eyebrow kierunku, duży serifowy tytuł roku, 3 punkty zakresu (baza pytań, ANTARES, statystyki), cenę z notą "jednorazowo · dostęp do egzaminu" i pełnowymiarowe CTA. Cena przed Stripe = mniej porzuconych checkoutów, bo nikt nie lubi niespodzianek za bramką.

**Hierarchia stanów zamiast trzech szarych klonów.** Płatny = złoty chip z kłódką i złote gradientowe CTA "Odblokuj dostęp". Testowy = miętowy chip i ghost button. Kupiony = zielony "Aktywny" (w makiecie przełączysz to panelem demo na dole). Karta "Twój rok" dostaje złotą gradientową ramkę i flagę — to miejsce na inteligentny highlight z profilu użytkownika, nie hardkod.

**Pasek zaufania pod gridem** — "Płatności obsługuje Stripe · BLIK · karta · Apple Pay" — drobiazg, a robi połowę roboty konwersyjnej. I zniknął ten samotny złoty "Przejdź do pulpitu" na dole, który wisiał w próżni jak guzik z Windowsa 95.

**Replikacja na LDEW:** wszystko jest zbudowane na `data-state` + tokenach CSS, a prompt wymusza architekturę `PricingGate` + `GateCard[]` — na 3 pricingi LDEW podajesz po prostu inną tablicę danych, komponent zostaje ten sam. Kwoty 297 zł to placeholdery, prompt każe Cursorowi brać ceny ze Stripe.

Jedna uwaga: fonty w makiecie (Playfair + Poppins) to stand-iny dopasowane na oko do Twojego brandu — prompt każe Cursorowi użyć fontów, które apka już ma, więc nic się nie rozjedzie.

[attachment: PROMPT-CURSOR-BRAMKA-DOSTEPU.md]

## Human

Okej, kolejna rzecz. Chcę wyciągnąć z Cursora maksimum o produkcie - które posłuży nam jako matryca/opis tego, co jest, co dodatkowo obrobi się marketingowo, będzie na landing page, w naszych pitchach etc. Co by to było, jak się do niego zwrócić o to?

## Assistant

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

**Claude created `PROMPT-CURSOR-PRODUKT-MATRYCA.md`**

```markdown
# PROMPT CURSOR — Matryca produktu (PRODUKT-MATRYCA.md)

> Cel: Cursor ma przeczesać cały kod i wygenerować **surowy, faktograficzny
> inwentarz produktu** — jedno źródło prawdy o tym, co platforma naprawdę
> robi i jakimi liczbami dysponujemy. Marketing, landing i pitch robimy
> POTEM, z tego dokumentu. Cursor nie pisze marketingu — Cursor liczy i opisuje.
>
> Wklej w Cursorze w trybie agenta (najlepiej na świeżym czacie, z dostępem
> do całego repo). Wynik: plik `PRODUKT-MATRYCA.md` w root repo.

```
Zadanie: wygeneruj plik PRODUKT-MATRYCA.md — kompletny inwentarz funkcji
i metryk tego produktu, oparty WYŁĄCZNIE na kodzie, schemacie bazy i seedach
w tym repo. To będzie surowiec dla marketingu (landing page, pitch deck),
więc obowiązuje jedna zasada nadrzędna:

ZASADA NADRZĘDNA: każde zdanie musi być weryfikowalne w kodzie. Zero
przymiotników ("intuicyjny", "zaawansowany", "najlepszy"), zero ocen, zero
domysłów. Jeśli czegoś nie możesz ustalić z repo — piszesz [DO WERYFIKACJI]
i podajesz, gdzie to sprawdzić (np. gotowe zapytanie SQL do prod DB).
Wymyślona liczba w pitchu to katastrofa; brak liczby to tylko luka.

── FORMAT KAŻDEJ FUNKCJI (karta funkcji) ───────────────────────────────────

### <Nazwa user-facing> (nazwa wewnętrzna/kodowa, jeśli inna)
- **Co to robi:** 2–3 zdania czystego opisu działania z perspektywy studenta.
- **Jak działa pod maską:** mechanika, algorytm, wzory, parametry, progi —
  konkretnie (np. wzór na mastery_score z wagami, nie "inteligentny algorytm").
- **Liczby:** wszystko policzalne, co tej funkcji dotyczy.
- **Dowód:** ścieżki plików / tabele DB, z których to wynika.
- **Status:** LIVE | ZA FLAGĄ (jaka flaga, dla kogo) | ZBUDOWANE-NIEWŁĄCZONE | WIP.
- **Czego NIE komunikować:** znane ograniczenia, edge case'y, długi.

Status potraktuj śmiertelnie poważnie: w repo są rzeczy zbudowane, ale
świadomie niewłączone (np. KNNP, feature flagi CEM). Marketing nie może
sprzedać czegoś, co nie jest na produkcji. Sprawdź faktyczne wartości flag
i list typu SOURCE_FILTER_LIVE, nie zakładaj.

── ZAKRES — PRZEJDŹ PO KOLEI, NIC NIE POMIJAJ ──────────────────────────────

1. METRYKI TWARDE (osobna sekcja na początku, tabela):
   liczba pytań ogółem i per produkt (ldek/ldew/knnp) / per przedmiot /
   per rok; liczba przedmiotów i tematów; liczba pytań z wyjaśnieniami
   (i struktura wyjaśnienia wg obowiązującego standardu); liczba stacji
   OSCE i pytań OSCE per typ; liczba rycin/zdjęć w atlasie; liczba
   egzaminów CEM; liczba osiągnięć i rang; liczba źródeł pytań (own/cem/
   uczelnia) per produkt. Licz z seedów/migracji; gdzie seedy mogą być
   nieaktualne względem prod — dopisz gotowy SELECT do uruchomienia na
   prod i tag [DO WERYFIKACJI].

2. SILNIK NAUKI: ANTARES (pełna logika doboru pytań — kolejność, priorytety,
   wagi); FSRS / spaced repetition (biblioteka, wersja, jak liczony
   next_review, co się dzieje przy dobrej/złej odpowiedzi); tryby sesji
   (inteligentna / klasyczna / katalog / powtórki / retry błędnych — czym
   się różnią TECHNICZNIE); mastery_score i weakness_rank (wzory, wagi);
   exam_readiness_score (skala, verdicty, rekomendacja dzienna).

3. MODUŁY: KNNP (zakres, status!); OSCE (symulacja dnia egzaminu, typy
   pytań: MCQ / ordering / hotspoty na zdjęciach / conversion drill,
   timery, progi zdawalności, zapis wyników per stacja); katalog pytań;
   filtr źródła pytań i egzaminy CEM (całe arkusze na czas — dla których
   produktów).

4. GAMIFIKACJA: zasady XP (dokładne wartości i bonusy), streak (definicja
   utrzymania), rangi (pełna lista + progi XP), osiągnięcia (ile, kategorie,
   xp_reward), leaderboard (okresy, zakres).

5. STATYSTYKI I POSTĘP: co dokładnie widzi student (każdy wykres/widget
   z nazwy), historia sesji, słabe tematy, podsumowanie po sesji.

6. TREŚĆ I JAKOŚĆ: standard wyjaśnień (struktura), skąd pochodzą pytania,
   proces oznaczania błędów przez userów (admin/bledy), wersjonowanie treści.

7. PLATFORMA I UX: onboarding, ustawienia (data egzaminu, powiadomienia,
   default_question_source), tryb testowy/demo, multi-produkt (ldek/ldew/
   knnp — jak użytkownik się przełącza), responsywność/mobile (co faktycznie
   jest, np. usePinchZoom), wyszukiwarka (Ctrl+K — co przeszukuje).

8. MODEL BIZNESOWY W KODZIE: Stripe (płatność jednorazowa — co dokładnie
   odblokowuje, per co jest granulacja: produkt/rok/kierunek), rok testowy
   (co jest darmowe), webhooki/entitlements.

9. FUNDAMENTY (krótko, po jednym akapicie — do pitchu B2B/wiarygodności):
   stack (wersje), RLS/bezpieczeństwo danych, hosting/deploy, panel admina
   (metryki, zarządzanie pytaniami/userami/błędami).

── NA KOŃCU DOKUMENTU ──────────────────────────────────────────────────────

A. "LICZBY DO PITCHA" — top 10–15 najmocniejszych metryk jedną linią każda,
   tylko te w statusie LIVE i zweryfikowane w repo.
B. "CZERWONA LISTA" — wszystko, czego marketingowi komunikować NIE WOLNO
   (WIP, za flagą, zbudowane-niewłączone, znane ograniczenia).
C. "PYTANIA DO PROD DB" — zebrane w jednym miejscu wszystkie [DO WERYFIKACJI]
   z gotowymi SQL-ami.

── CZEGO NIE ROBIĆ ─────────────────────────────────────────────────────────

- Nie pisz językiem korzyści ani sloganów — to zrobimy osobno, poza Cursorem.
- Nie streszczaj ARCHITECTURE.md — masz czytać KOD, architektura to tylko mapa.
- Nie pomijaj funkcji "oczywistych" (logowanie, reset hasła, dark mode itp.) —
  inwentarz ma być kompletny; nudne rzeczy też wchodzą, po jednej linii.
- Nie zmieniaj żadnego pliku poza utworzeniem PRODUKT-MATRYCA.md.

Sanity check przed oddaniem: wybierz losowo 5 swoich twierdzeń i zweryfikuj
je ponownie w kodzie. Jeśli którekolwiek nie ma pokrycia — popraw cały
dokument pod tym kątem, nie tylko te 5.
```

---

## Jak tego użyć dalej (flow)

1. Cursor generuje `PRODUKT-MATRYCA.md` → przeklej do projektu „Kurs na LDEK"
   (albo wrzuć mi do czatu).
2. Ty robisz przegląd sekcji A i B (liczby do pitcha / czerwona lista) —
   5 minut, decydujesz co zostaje.
3. Z matrycy robimy osobno: copy na landing (przetłumaczenie mechaniki na
   korzyści), pitch deck, FAQ, teksty do bramki płatności. Matryca zostaje
   jako źródło prawdy — przy każdej nowej funkcji dopisujesz kartę funkcji,
   zamiast pisać marketing od zera.

Uwaga praktyczna: jeśli Cursor zgubi się w dużym repo, podziel prompt na dwa
przebiegi — najpierw sekcje 1–5, potem 6–9 + końcówka — i sklej wynik.

```

_[Claude used Projects]_

**Claude shared: PROMPT-CURSOR-PRODUKT-MATRYCA.md**

_[Claude used TaskUpdate]_

To, czego szukasz, ma nawet swoją nazwę: **product capability matrix** — kompletny, faktograficzny inwentarz tego, co produkt robi, z liczbami i dowodami w kodzie. Kluczowa myśl: Cursor jest świetny w liczeniu i czytaniu kodu, a fatalny w marketingu — więc prompt każe mu dostarczyć wyłącznie surowiec (fakty, wzory, metryki, statusy), a warstwę "obróbki marketingowej" robimy potem osobno, już z matrycy. Gotowy prompt masz w pliku powyżej, zapisany też w projekcie jako `claude/PROMPT-CURSOR-PRODUKT-MATRYCA.md`.

Co ten prompt wymusza i dlaczego to ważne:

**Karta funkcji zamiast wypracowania.** Każda funkcja dostaje stały format: co robi → jak działa pod maską (wzory, wagi, progi — np. dokładny wzór na mastery_score, nie "inteligentny algorytm") → liczby → dowód w kodzie → status → czego nie komunikować. Dzięki temu matryca jest przeszukiwalna i da się z niej ciąć materiał pod landing, pitch i FAQ bez wracania do kodu.

**Statusy LIVE / ZA FLAGĄ / ZBUDOWANE-NIEWŁĄCZONE.** To Twój bezpiecznik — masz w repo rzeczy typu KNNP czy flagi CEM, które istnieją, ale nie są na produkcji. Bez tego rozróżnienia landing sprzeda coś, czego student nie zobaczy, a to najgorszy możliwy start.

**[DO WERYFIKACJI] + gotowe SQL-e.** Liczba pytań z seedów może się różnić od prod — zamiast zgadywać, Cursor ma dopisać gotowe SELECT-y, które odpalisz na Supabase w 2 minuty. Zmyślona liczba w pitchu boli bardziej niż jej brak.

**Trzy sekcje końcowe robią robotę biznesową:** "Liczby do pitcha" (top 10–15 zweryfikowanych metryk), "Czerwona lista" (czego nie wolno komunikować) i zebrane pytania do prod DB. Sekcje A i B przeglądasz w 5 minut i masz decyzyjny szkielet komunikacji.

Flow jest opisany na końcu pliku: Cursor generuje matrycę → wrzucasz ją do projektu → i z niej robimy razem landing copy, pitch deck i teksty do bramki. Matryca zostaje żywym źródłem prawdy — nowa funkcja to nowa karta, nie nowy chaos.

[attachment: PROMPT-CURSOR-PRODUKT-MATRYCA.md]

## Human

<uploaded_files>
<file><file_path>PRODUKTMATRYCA.md</file_path><file_uuid>884e8fef-826f-4453-9d8f-7a50459b5b34</file_uuid></file>
</uploaded_files>

[attachment: PRODUKTMATRYCA.md]

## Assistant

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

Matryca wylądowała w projekcie jako `claude/PRODUKT-MATRYCA.md` — Cursor odwalił kawał świetnej roboty, łącznie z odpytaniem produkcyjnej bazy i sanity checkiem. Przeczytałem całość i mam dla Ciebie trzy warstwy wniosków.

**Co jest marketingowym złotem (sekcja A jest mocna):** 18 885 aktywnych pytań, ANTARES z realnymi wzorami (to się świetnie opowiada jako "silnik, nie losowarka" — masz konkretne wagi: urgency 0.5/0.3/0.2, krzywa sesji 20/60/20, wykrywanie leechy, adaptacja mid-session po 3 błędach), FSRS z ts-fsrs 5.4.1 i retencją 0.9, mastery_score z jawnym wzorem, readiness z percentylem kohorty, pełna gamifikacja z 7 rangami i leaderboardem. To jest poziom szczegółu, którego konkurencja na polskim rynku medycznym raczej nie komunikuje — "algorytm dobiera pytania" u wszystkich, ale u Was da się pokazać JAK.

**Trzy rzeczy, które matryca bezlitośnie obnażyła — i to są decyzje biznesowe, nie techniczne:**

1. **Marka mówi "LDEK", a produkt `ldek` ma 0 pytań.** Treść żyje w `knnp` (10 886) i `ldew` (7 930), rejestracja na ldek zwraca `coursePreparing`, SKU ldek niepodłączone do Stripe. Na landing i w pitchu trzeba to świadomie zaadresować — albo komunikujecie "Kurs na LDEW + przygotowanie przedkliniczne (KNNP)" z LDEK jako "wkrótce", albo nazwa domeny obiecuje coś, czego jeszcze nie ma. To pierwsza rzecz do rozstrzygnięcia przed pisaniem jakiegokolwiek copy.

2. **1 363 pytania z pustym wyjaśnieniem, a wszystkie mają status `reviewed`.** Czyli nie możecie powiedzieć "każde pytanie z wyjaśnieniem" (92,8% — blisko, ale nie 100%), a status w bazie kłamie. Dobra wiadomość: to jest dokładnie robota dla naszej fabryki — 1 363 wyjaśnień do dopisania i claim wskakuje na 100%. Tanio zamieniamy pozycję z czerwonej listy na liczbę do pitcha.

3. **OSCE jest w schizofrenii: LIVE na produkcji, skasowane w working tree.** Zanim cokolwiek pójdzie na landing, musisz zdecydować, czy OSCE wraca, czy znika — bo najbliższy deploy z tego working tree wyłączy moduł, który dziś działa. Podobnie CEM: 14 sesji w bazie, zero opublikowanych — "arkusze CEM na czas" to na dziś obietnica, nie funkcja.

**Czerwona lista (sekcja B) jest najcenniejszą częścią dokumentu** — 20 punktów rzeczy, których nie wolno komunikować, każdy z powodem w kodzie. Zanim ruszymy z landing page, warto ją przejść i podzielić na "nigdy nie komunikujemy" vs "naprawiamy i przenosimy do sekcji A" (puste wyjaśnienia i publikacja arkuszy CEM to naturalni kandydaci na szybkie przeniesienie).

**Claude asked:** Co robimy z matrycą w następnym kroku?
- Landing page copy (Recommended): Przekładam mechanikę z matrycy na język korzyści: struktura landing page + pełne copy sekcji, tylko z claimów LIVE.
- Pitch deck: Narracja inwestorska/partnerska z liczbami z sekcji A — struktura + treść slajdów.
- Przegląd czerwonej listy: Przechodzimy punkt po punkcie: co naprawiamy (np. 1363 wyjaśnień), co odpuszczamy, co komunikujemy jako roadmapę.
- Na razie nic: Matryca zapisana w projekcie, wracamy do tematu później.

Jedno muszę doprecyzować, bo od tego zależy całe copy — grupy docelowe są skrajnie różne:

**Claude asked:** Dla którego produktu piszemy landing? (dokument funkcjonalności zrobię wspólny, platformowy)
- Kurs na LDEW (Recommended): Nostryfikacja — lekarze dentyści z dyplomem spoza UE. 7 930 pytań, 3 pricingi (30/180/365 dni), UI w pl/uk/ru/en. To jest produkt gotowy do sprzedaży.
- KNNP (przedklinika): Studenci stomatologii/lekarskiego rok 1–3 w Polsce. 10 886 pytań, darmowy rok 2 stoma, płatne 45 dni.
- Oba osobno: Dwa landingi — dwie grupy docelowe, dwa zestawy copy. Więcej roboty, ale czysto.
- Jeden wspólny: Landing platformy Zenit/Kurs na LDEK z sekcjami per produkt. Ryzyko rozmycia przekazu.

Jasne, czekam. Wyślij landing i strukturę, a ja w międzyczasie nic nie ruszam — matryca siedzi bezpiecznie w projekcie. Jak podeślesz materiały, zestawię je z matrycą i zrobimy landing copy + dokument funkcjonalności na tej podstawie.

## Human

<uploaded_files>
<file><file_path>Kurs na LDEK — adaptacyjna nauka dla studentów medycyny.html</file_path><file_uuid>a254927b-e449-443e-9c48-742156fb7ec4</file_uuid></file>
</uploaded_files>

landing wygląda tak. I teraz cała segmentacja klientów. To, co przedstawiamy na landingu to głównie funkcjonalności produktu. Czemu jest takim GOATem. (te pytania bez wyjasnienia to angielski medyczny, klikanka jak w quizlecie - olej to, 100% ma wyjasnienia)

Ktoś, wchodząc na landing, musi wiedzieć co my robimy i po co. Segmenty są następujące.

* LDEK
* LDEW
* KNNP - czyli młodzież z mojej uczelni, która napędza nam sprzedaż, ale nią się chwalić nie mozna az tak bardzo, bo to jest bez sensu xD obniza powage produktu. 

To, co nas interesuej - to zrobienie pełnej, kompleksowej wizytowki dla firmy.  Stronę - a jakże wykona Cursor xD natomiast to, co nas obchodzi to postawienie w pełni funckjonalnej strony, niebędącej Ai slopem, która da wszystkim oczywistą widocznośc. będzie sporo zdjęć (tu musisz zaproponować, jakie stocki wziąć!), więc Cursor będzie musiał to jakoś sprytnie zrobić i wypchnąć.
Twoja rola to koncepcja całej strony + copy + przygotowanie promptów implenetacyjnych krok po kroku do Cursora.

[attachment: Kurs na LDEK — adaptacyjna nauka dla studentów medycyny.html]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

**Claude asked:** Jaka architektura strony?
- Multi-page (Recommended): Home (wizytówka firmy) + podstrony /ldek, /ldew, /knnp + /cennik + /jak-dziala + FAQ. Każdy segment ma swój landing z własnym SEO.
- One-page rozbudowany: Wszystko na jednej stronie z sekcjami per segment. Prostsze, ale słabsze SEO i rozmyty przekaz.
- Home + segmenty: Home + 3 podstrony segmentów, bez osobnego cennika i jak-dziala (pricing per segment na jego podstronie).

**Claude asked:** Jak komunikujemy LDEK, skoro baza LDEK jeszcze nie jest podpięta do sprzedaży?
- Pełna podstrona + lista oczekujących (Recommended): LDEK jako flagowy kierunek z formą „dołącz do listy — start [data]”. Buduje bazę mailową przed premierą, bez fałszywej sprzedaży.
- Sprzedajemy już teraz: LDEK idzie do sprzedaży równolegle — tylko jeśli baza pytań LDEK będzie gotowa przed publikacją strony.
- Wzmianka „wkrótce”: Bez osobnej podstrony, tylko badge „w przygotowaniu” na home.

**Claude asked:** Czy strona ma mieć wersje językowe od startu? (apka ma pl/uk/ru/en — a target LDEW to w dużej mierze osoby z dyplomem spoza UE)
- PL teraz, uk/en na /ldew później (Recommended): Startujemy po polsku, architektura przygotowana pod i18n; podstrona LDEW dostaje wersje uk/en w kroku 2.
- PL + uk/en od razu: Pełne wersje językowe od startu — więcej roboty w copy i utrzymaniu.
- Tylko PL: LDEW to egzamin po polsku, więc zakładamy, że kandydaci czytają po polsku.

**Claude asked:** Skąd bierzemy zdjęcia?
- Darmowe stocki (Recommended): Unsplash/Pexels — zero kosztów, licencja komercyjna OK. Dam konkretne frazy wyszukiwania + kryteria wyboru, żeby nie wyglądało stockowo.
- Płatne stocki: Shutterstock/iStock — większy wybór zdjęć medycznych z realiami PL/EU, koszt ~200-600 zł za pakiet.
- Mix + własne: Darmowe stocki teraz, docelowo własna sesja (Ty, fantom, uczelnia) — najbardziej autentyczne, najwolniejsze.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

**Claude created `STRONA-KONCEPCJA.md`**

```markdown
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

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `STRONA-COPY.md`**

```markdown
# STRONA-COPY — pełne copy wizytówki (PL)

> Dokument 2/3. Struktura i uzasadnienia: `STRONA-KONCEPCJA.md`.
> Wszystkie liczby z `PRODUKT-MATRYCA.md` (stan LIVE). Kwoty cen = placeholdery
> `[XX zł]` do decyzji. Teksty w nawiasach kwadratowych to instrukcje, nie copy.

---

# HOME

**Meta title:** Kurs na LDEK — adaptacyjna nauka do egzaminów medycznych
**Meta description:** 18 000+ pytań z wyjaśnieniami i silnik powtórek, który planuje naukę za Ciebie. LDEK, LDEW i przedklinika — w przeglądarce, bez subskrypcji.

## Hero
**H1:** Nauka zaczyna się od dobrego pytania.
**Sub:** Platforma adaptacyjnej nauki dla stomatologii i medycyny. Rozwiązujesz pytania z pełnymi wyjaśnieniami, oceniasz swoją pewność, a silnik planuje powtórki i pokazuje, na ile jesteś gotowy.
**CTA1:** Wybierz swoją ścieżkę   **CTA2:** Zobacz, jak działa
[Wizual: zrzut pulpitu aplikacji w ciemnej ramce]

## Router segmentów
**Nagłówek sekcji:** Trzy drogi. Jeden silnik nauki.

**Karta LDEK**
Eyebrow: LEKARSKO-DENTYSTYCZNY EGZAMIN KOŃCOWY
**Zdajesz LDEK.** Pytania w stylu egzaminacyjnym z pełnymi wyjaśnieniami i plan powtórek liczony od daty Twojego egzaminu.
CTA: Przygotuj się do LDEK →

**Karta LDEW**
Eyebrow: LEKARSKO-DENTYSTYCZNY EGZAMIN WERYFIKACYJNY
**Nostryfikujesz dyplom.** Prawie 8 000 pytań z 8 przedmiotów klinicznych — a interfejs poprowadzi Cię także po ukraińsku, rosyjsku lub angielsku.
CTA: Przygotuj się do LDEW →

**Karta Studia**
Eyebrow: STOMATOLOGIA I KIERUNEK LEKARSKI · ROK 1–3
**Ogarniasz przedklinikę.** Anatomia, histologia, fizjologia i kolejne przedmioty w rytmie powtórek — od pierwszego kolokwium.
CTA: Zobacz przedmioty →

## Pasek liczb
18 000+ pytań w bazie · Każde pytanie z wyjaśnieniem · Powtórki planowane algorytmem FSRS · Interfejs po polsku, ukraińsku, rosyjsku i angielsku · Płatność jednorazowa — bez subskrypcji

## Jak działa (3 kroki) [copy z obecnego landingu — zostaje, jest dobre]
**Nagłówek:** Jedna odpowiedź uruchamia cały proces.
01 **Wybierasz cel** — inteligentna sesja, konkretny przedmiot albo same zaległe powtórki.
02 **Rozwiązujesz i rozumiesz** — po odpowiedzi dostajesz wyjaśnienie mechanizmu, nie tylko oznaczenie poprawnej opcji.
03 **Oceniasz pewność** — krótka samoocena pomaga zaplanować termin następnego kontaktu z pytaniem.

## Silnik (skrót)
**Nagłówek:** Pod maską pracuje silnik, nie losowarka.
- **Inteligentna sesja.** Algorytm składa sesję z zaległych powtórek, nowych pytań i Twoich słabych punktów — w proporcjach zależnych od terminu egzaminu i formy z ostatnich sesji.
- **Powtórki we właściwym momencie.** Silnik FSRS wyznacza termin powrotu każdego pytania na podstawie Twojej odpowiedzi i pewności.
- **Mapa słabych punktów.** Każdy temat ma wynik opanowania; najsłabsze wypływają na wierzch, zanim zrobią się groźne.
- **Gotowość egzaminacyjna.** Jedna liczba 0–100, werdykt i rekomendowana dzienna dawka pytań — zamiast zgadywania „czy już umiem".
Link: Zajrzyj pod maskę →

## FAQ skrót [4 pytania z obecnego landingu: adaptacyjna nauka, telefon, płatność, test]

## CTA finałowe
**H2:** Mniej planowania. Więcej świadomej nauki.
Załóż konto, wybierz swoją ścieżkę i zobacz, jak platforma układa kolejne kroki.
CTA: Załóż konto · Mam już konto

---

# /LDEK

**Meta title:** LDEK — pytania z wyjaśnieniami i plan nauki do egzaminu | Kurs na LDEK
**Meta description:** Przygotowanie do Lekarsko-Dentystycznego Egzaminu Końcowego: pytania w stylu egzaminacyjnym, pełne wyjaśnienia, powtórki FSRS i gotowość egzaminacyjna 0–100.

## Hero
Eyebrow: LEKARSKO-DENTYSTYCZNY EGZAMIN KOŃCOWY
**H1:** Do LDEK nie wystarczy przeczytać. Trzeba przećwiczyć.
**Sub:** Rozwiązuj pytania w stylu egzaminacyjnym, czytaj wyjaśnienia, które tłumaczą mechanizm — i pozwól silnikowi pilnować, żeby nic nie wypadło Ci z głowy przed egzaminem.
**CTA:** Załóż konto → · Zobacz cennik

## Znasz to
**Nagłówek:** Trzy problemy każdego zdającego.
- **Materiału jest za dużo.** Sześć lat studiów w jednym egzaminie. Bez systemu priorytetów uczysz się wszystkiego — czyli niczego.
- **Wiedza wycieka.** To, co umiałeś w marcu, w czerwcu wygląda znajomo, ale już nie pewnie. Powtórki „na czuja" zawsze przychodzą za późno.
- **Nie wiesz, na czym stoisz.** Do ostatniego dnia nie masz pojęcia, czy Twój wynik będzie wynikiem zdanym.

## Funkcjonalności w kontekście LDEK
**Nagłówek:** Platforma, która myśli o egzaminie razem z Tobą.
- **Pytania jak na egzaminie.** Pięć odpowiedzi A–E, jedna poprawna, dystraktory zaprojektowane tak, jak projektuje je egzaminator.
- **Wyjaśnienie do każdego pytania.** Dlaczego ta odpowiedź — i dlaczego nie pozostałe cztery. Uczysz się na cudzych pułapkach, nie na własnych błędach.
- **Data egzaminu steruje nauką.** Ustawiasz termin, a platforma przelicza dzienną dawkę pytań i zagęszcza powtórki, im bliżej egzaminu.
- **Powtórki FSRS.** Algorytm spaced repetition wyznacza moment, w którym pytanie ma wrócić — dokładnie wtedy, gdy pamięć zaczyna puszczać.
- **Gotowość egzaminacyjna.** Wynik 0–100 z werdyktem i wskazaniem najsłabszych tematów. Wiesz, na czym stoisz, co tydzień — nie dopiero na sali.
- **Tryb katalogu.** Chcesz przejrzeć cały dział pytanie po pytaniu? Katalog działa jak przeglądarka bazy — z podglądem odpowiedzi albo bez.

## Zakres
**Nagłówek:** Zakres zgodny z egzaminem.
[Lista przedmiotów LDEK z liczbą pytań — WSTAWIĆ PO PODPIĘCIU BAZY LDEK; do tego czasu strona nie idzie na produkcję — patrz KROK 0 promptów]

## Zrzuty produktu [sesja + podsumowanie + statystyki]

## Cennik segmentu [karty w estetyce bramki dostępu]
30 dni — [XX zł] · 180 dni — [XX zł] · 365 dni — [XX zł]
Jednorazowo. Bez subskrypcji. Dostęp od razu po płatności.

## FAQ /ldek
- **Czy pytania są zgodne z aktualnym zakresem LDEK?** Baza jest porządkowana według przedmiotów i tematów egzaminacyjnych, a pytania przechodzą przegląd redakcyjny. Zgłoszenie błędu to jeden klik przy pytaniu — reagujemy w panelu redakcyjnym.
- **Ile pytań dziennie powinienem robić?** Platforma sama to liczy: od Twojej daty egzaminu i liczby pozostałych pytań. Zwykle to 25–100 dziennie.
- **Czy mogę uczyć się tylko wybranych przedmiotów?** Tak — sesję zaczynasz z całej bazy, jednego przedmiotu albo jednego tematu.
- [+ FAQ zakupowe wspólne]

---

# /LDEW

**Meta title:** LDEW — przygotowanie do egzaminu weryfikacyjnego | Kurs na LDEK
**Meta description:** 7 900+ pytań klinicznych z wyjaśnieniami do Lekarsko-Dentystycznego Egzaminu Weryfikacyjnego. Interfejs po polsku, ukraińsku, rosyjsku i angielsku.

## Hero
Eyebrow: LEKARSKO-DENTYSTYCZNY EGZAMIN WERYFIKACYJNY
**H1:** Jesteś już lekarzem dentystą. Pomożemy Ci to udowodnić.
**Sub:** LDEW sprawdza wiedzę, którą masz — po polsku i w formie testu, której mogłeś nigdy nie ćwiczyć. Nasza baza 7 900+ pytań klinicznych uczy Cię obu rzeczy naraz: merytoryki i egzaminacyjnego rzemiosła.
**CTA:** Załóż konto → · Zobacz cennik

## Znasz to
**Nagłówek:** Egzamin weryfikacyjny to trzy bariery naraz.
- **Język.** Znasz odpowiedź, ale pytanie po polsku czyta się wolniej, a dystraktory grają niuansami językowymi.
- **Forma.** Test jednokrotnego wyboru A–E to inna umiejętność niż praktyka kliniczna, którą masz za sobą.
- **Zakres.** Osiem przedmiotów klinicznych w jednym arkuszu — bez planu powtórek część zawsze zostaje „na potem".

## Funkcjonalności w kontekście LDEW
- **Ucz się po polsku, poruszaj się po swojemu.** Pytania są po polsku — jak na egzaminie. Ale menu, ustawienia i cała nawigacja działają też po ukraińsku, rosyjsku i angielsku.
- **7 900+ pytań z 8 przedmiotów klinicznych.** Chirurgia stomatologiczna, stomatologia zachowawcza, dziecięca, protetyka, ortodoncja, endodoncja, periodontologia i choroby błony śluzowej.
- **Wyjaśnienie przy każdym pytaniu.** Mechanizm, nie sucha odpowiedź — czytając wyjaśnienia, ćwiczysz jednocześnie polski język medyczny.
- **Powtórki, które się nie gubią.** Algorytm FSRS pamięta za Ciebie, kiedy wrócić do pytania. Ty tylko odpowiadasz i oceniasz pewność.
- **Gotowość egzaminacyjna 0–100.** Widzisz swój poziom przygotowania i najsłabsze tematy — po polsku nazwane, konkretnie wskazane.
- **W przeglądarce, na każdym urządzeniu.** Telefon w tramwaju, laptop wieczorem — postęp jest jeden i wspólny.

## Zakres z liczbami
**Nagłówek:** Osiem przedmiotów. Cała klinika.
Chirurgia stomatologiczna i szczękowo-twarzowa — 2 349 pytań · Stomatologia zachowawcza — 1 464 · Stomatologia dziecięca — 1 060 · Protetyka — 1 039 · Ortodoncja — 759 · Endodoncja — 644 · Periodontologia — 383 · Choroby błony śluzowej — 232
[liczby aktualizowane automatycznie z bazy — patrz prompty, nie hardkodować]

## Sekcja językowa
**Nagłówek:** Twój egzamin jest po polsku. Twoja platforma — w Twoim języku.
Interfejs przełączysz jednym kliknięciem na ukraiński, rosyjski albo angielski. Pytania zostają po polsku — dokładnie tak, jak spotkasz je na LDEW. To trening dwóch umiejętności w jednym.

## Cennik segmentu
30 dni — [XX zł] · 180 dni — [XX zł] · 365 dni — [XX zł]
Jednorazowo. Bez subskrypcji. Dostęp od razu po płatności.

## FAQ /ldew
- **Czy pytania są po polsku?** Tak — tak jak na egzaminie. Interfejs platformy możesz ustawić po ukraińsku, rosyjsku lub angielsku.
- **Nie znam jeszcze terminu egzaminu. Który wariant wybrać?** Dostęp liczony jest w dniach od zakupu, więc wybierz wariant pokrywający Twój realny okres nauki. Datę egzaminu możesz ustawić i zmieniać w ustawieniach.
- **Czy platforma uczy też języka medycznego?** Nie jest kursem językowym, ale każde pytanie i wyjaśnienie to autentyczny polski język kliniczny — większość użytkowników traktuje to jako codzienny trening językowy przy okazji merytoryki.
- [+ FAQ zakupowe wspólne]

---

# /STUDIA (KNNP — celowo stonowana)

**Meta title:** Przedklinika — anatomia, histologia, fizjologia w rytmie powtórek | Kurs na LDEK
**Meta description:** Pytania z przedmiotów przedklinicznych dla stomatologii i kierunku lekarskiego, rok 1–3. Rok 2 stomatologii dostępny za darmo.

## Hero
Eyebrow: STOMATOLOGIA I KIERUNEK LEKARSKI · ROK 1–3
**H1:** Przedklinika bez chaosu.
**Sub:** Anatomia, histologia, biofizyka, fizjologia, mikrobiologia, farmakologia — uporządkowane według Twojego kierunku i roku, z powtórkami, które same się planują.
**CTA:** Wypróbuj za darmo (rok 2 stomatologii) · Zobacz przedmioty

## Trzy kafle
- **Wybierasz kierunek i rok** — katalog przedmiotów dopasowuje się do Twojego etapu studiów.
- **Uczysz się do kolokwiów, budujesz do egzaminów** — wiedza z powtórek zostaje na lata, nie do najbliższego zaliczenia.
- **Widzisz postęp** — opanowanie przedmiotów, streak i słabe punkty na jednym pulpicie.

## Karta trial
**Rok 2 stomatologii jest otwarty za darmo.** Bez karty, bez zobowiązań — załóż konto i sprawdź, jak działa platforma, zanim zdecydujesz o pełnym dostępie.

## Kierunki i lata [lista z bazy: stomatologia rok 1–3, kierunek lekarski rok 1; pozostałe „w przygotowaniu"]

## Cennik: dostęp 45 dni — [XX zł] [+ FAQ zakupowe wspólne]

---

# /JAK-DZIALA

**Meta title:** Jak działa silnik nauki — spaced repetition i sesje adaptacyjne | Kurs na LDEK
**Meta description:** FSRS, ocena pewności, mapa słabych punktów i gotowość egzaminacyjna — zobacz, jak platforma decyduje, czego masz się uczyć dzisiaj.

**H1:** Zajrzyj pod maskę.
**Lead:** Nie wierzymy w magię. Wierzymy w algorytmy, które można wytłumaczyć. Oto jak platforma decyduje, co pokazać Ci dzisiaj — krok po kroku.

**1. Każda odpowiedź to pomiar.** Odpowiadasz na pytanie i oceniasz pewność: „nie wiedziałem", „trochę", „na pewno". Ta para — wynik + pewność — to więcej informacji, niż daje sama poprawność. Z niej silnik FSRS (nowoczesny algorytm spaced repetition) wylicza, kiedy pytanie ma do Ciebie wrócić: cel to 90% szans, że jeszcze je pamiętasz.

**2. Sesja składa się sama.** Inteligentna sesja to mieszanka trzech składników: powtórek, którym mija termin, nowych pytań z tematów o najniższym pokryciu i pytań-pułapek, które mylisz seryjnie (nazywamy je leechami — algorytm je wykrywa i dawkuje ostrożnie). Proporcje zależą m.in. od terminu egzaminu i Twojej skuteczności z ostatnich sesji. Sesja zaczyna się rozgrzewką, środek niesie najcięższą pracę, końcówka schładza.
[Rozwijane „dla ciekawych": realne wagi priorytetów z matrycy — urgency 0.5/0.3/0.2, krzywa 20/60/20]

**3. Sesja reaguje na Ciebie.** Trzy błędy z rzędu? Kolejka łagodnieje. Pięć trafień? Poprzeczka idzie w górę. Po błędzie może wrócić pytanie z tego samego pojęcia — żeby domknąć lukę, póki świeża.

**4. Opanowanie, które da się policzyć.** Każdy temat ma wynik złożony z pokrycia (ile widziałeś), skuteczności (ile trafiasz) i przewidywanej pamięci (ile jeszcze pamiętasz — z FSRS). Najsłabsze tematy trafiają na wierzch pulpitu.

**5. Gotowość egzaminacyjna.** Wszystkie wyniki tematów składają się w jedną liczbę 0–100 z werdyktem i rekomendowaną dzienną dawką pytań. Do tego percentyl: widzisz, jak wypadasz na tle innych przygotowujących się.

**6. Rytm, nie fajerwerki.** XP, rangi od Praktykanta do Mistrza, seria dni nauki i 12 osiągnięć istnieją po jedno: żeby regularność było widać. Bo w nauce do egzaminu regularność wygrywa z heroizmem.

**CTA:** Przekonaj się na własnych powtórkach → Załóż konto

---

# /CENNIK

**Meta title:** Cennik — dostęp jednorazowy, bez subskrypcji | Kurs na LDEK
**H1:** Jedna płatność. Zero subskrypcji.
**Lead:** Wybierasz zakres i długość dostępu. Płacisz raz przez Stripe — BLIK, karta, Apple Pay lub Google Pay — i uczysz się od pierwszej minuty.

[3 bloki segmentów z kartami w estetyce bramki dostępu; kwoty XX zł]
**LDEK** — 30 / 180 / 365 dni
**LDEW** — 30 / 180 / 365 dni
**Studia (przedklinika)** — 45 dni · rok 2 stomatologii za darmo

## FAQ zakupowe (wspólne, structured data FAQPage)
- **Jak wygląda płatność?** Bezpieczny checkout Stripe: BLIK, karta, Apple Pay, Google Pay. Dostęp aktywuje się natychmiast po płatności.
- **Czy to subskrypcja?** Nie. Płacisz raz za wybrany okres dostępu. Nic nie odnawia się samo.
- **Od kiedy liczy się dostęp?** Od momentu zakupu, przez liczbę dni z wybranego wariantu.
- **Czy mogę przetestować przed zakupem?** Tak — rok 2 stomatologii (przedklinika) jest otwarty za darmo po założeniu konta.
- **Czy działa na telefonie?** Tak, w przeglądarce — telefon, tablet, komputer, bez instalowania aplikacji.
- **Faktura?** [DO USTALENIA — proces faktur]

---

# /O-NAS

**Meta title:** O nas — Zenit Labs | Kurs na LDEK
**H1:** Budujemy narzędzie, którego sami potrzebowaliśmy.
**Body:** Kurs na LDEK tworzy Zenit Labs — zespół ze środowiska medycznego i technologicznego, który na własnej skórze zna rytm kolokwiów, zakuwania i egzaminów. Zamiast kolejnego zbioru pytań w PDF-ie zbudowaliśmy silnik: pytania z wyjaśnieniami, powtórki planowane algorytmem spaced repetition i uczciwą odpowiedź na pytanie „na ile jestem gotowy".
Uczymy się na dowodach: active recall i rozłożone powtórki to najlepiej przebadane techniki nauki, jakie zna psychologia poznawcza. Cała platforma jest zbudowana wokół nich — nie wokół kolejnych bajerów.
**Kontakt:** [adres e-mail] · Zenit Labs Sp. z o.o. [+ dane rejestrowe]

---

# ELEMENTY WSPÓLNE

**Nawigacja:** Jak działa · LDEK · LDEW · Studia · Cennik · Zaloguj się · [Załóż konto]
**Footer:** kolumny: Produkt (LDEK, LDEW, Studia, Cennik, Jak działa) · Firma (O nas, Kontakt) · Prawne (Regulamin, Polityka prywatności) · © 2026 Zenit Labs Sp. z o.o.
**Banner cookies:** tylko jeśli wybrana analityka go wymaga.

**Zasady języka (dla przyszłych edycji):**
- 2. osoba liczby pojedynczej, czas teraźniejszy, zdania krótkie.
- Zero wykrzykników w nagłówkach, zero „!", zero emoji.
- Liczby zapisujemy cyframi (18 000+, nie „osiemnaście tysięcy").
- Nie obiecujemy zdania egzaminu. Obiecujemy kontrolę nad przygotowaniem.
- Słowa zakazane: „innowacyjny", „rewolucyjny", „lider", „już dziś".

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude created `PROMPTY-CURSOR-STRONA.md`**

```markdown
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

```

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: STRONA-KONCEPCJA.md, STRONA-COPY.md, PROMPTY-CURSOR-STRONA.md, PRODUKT-MATRYCA.md**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Pakiet gotowy — cztery pliki masz w konwersacji i w podfolderze `strona-www` w podpiętym folderze na biurku. Sprawdziłem spójność liczb między dokumentami (18 885 → "18 000+", LDEW per przedmiot, wagi silnika, języki — wszystko gra z matrycą).

Co dostajesz i jak to ze sobą gra:

**STRONA-KONCEPCJA** — architektura multi-page (home jako router + /ldek, /ldew, /studia, /jak-dziala, /cennik, /o-nas), pozycjonowanie na trzech filarach (silnik > skala treści > zero tarcia) i kluczowa zasada: home nie sprzedaje, home kwalifikuje w 5 sekund i przekazuje do landingu segmentu. KNNP występuje publicznie jako "Studia — przedklinika", słowo KNNP nie pada nigdzie w UI, bez liczb, bez chwalenia — jego rolą jest darmowy rok 2 jako lejek. Do tego art direction (jasna siostra ciemnej aplikacji, zrzuty produktu jak biżuteria) i shot lista Z1–Z9 z konkretnymi frazami do Shutterstock/iStock plus kryteria, które odsiewają stockowy plastik (nikt nie patrzy w obiektyw, jedna korekta kolorów na wszystkich zdjęciach, proporcja 60% zrzuty produktu / 40% stock).

**STRONA-COPY** — pełne copy PL wszystkich stron z meta tagami. Zachowałem DNA obecnego landingu ("Nauka zaczyna się od dobrego pytania" — to jest dobre), dołożyłem segmentację i liczby. Hero LDEW jest napisany empatycznie pod dojrzałego lekarza z dyplomem spoza UE ("Jesteś już lekarzem dentystą. Pomożemy Ci to udowodnić.") z asem w rękawie: interfejs uk/ru/en przy pytaniach po polsku jako trening dwóch umiejętności naraz. Na końcu zasady języka i lista słów zakazanych, żeby przyszłe edycje nie zjechały w AI slop.

**PROMPTY-CURSOR-STRONA** — 8 kroków, każdy jako osobny czat. Najważniejszy jest **KROK 0**: audyt gotowości sprzedaży LDEK (baza pytań ldek = dziś 0, SKU Stripe zakomentowane, rejestracja zwraca `coursePreparing`, purchase gate ma bypass) plus bezpiecznik w KROKU 7 — flaga, która ukrywa cennik LDEK, dopóki te punkty nie będą zielone. Sprzedajemy LDEK, ale strona fizycznie nie pozwoli obiecać czegoś, czego baza jeszcze nie ma. Copy jest przenoszone 1:1 z zakazem parafraz, a liczby pytań na stronach ciągną się z bazy (ISR), nie z hardkodu.

Od Ciebie (lista jest też na końcu promptów): kwoty cen, zakup zdjęć Z1–Z9, zrzuty produktu, wybór analityki i baza LDEK na prod.

Jedna rzecz techniczna: projekt "Kurs na LDEK" jest zapchany do limitu — weszła tylko KONCEPCJA, a copy, prompty i matryca z erratą już się nie zmieściły. Jak skasujesz z projektu przerobione rozdziały (te wszystkie `endXX/perXX-CALY-ROZDZIAL-final.txt`), dam radę dograć resztę — do tego czasu masz wszystko w plikach na dysku.

[attachment: STRONA-KONCEPCJA.md]

[attachment: STRONA-COPY.md]

[attachment: PRODUKT-MATRYCA.md]

## Human

tak jest. masz moja zgode - wypierdol przerobione rozdzialy z fabryki

## Assistant

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Wypierdolone i dograne. Skasowałem 43 pliki `*-CALY-ROZDZIAL-final.txt` (end01–24, per01–16, zac10/15/16) — projekt zszedł z 99,9% do luzu — i od razu wgrałem to, co się wcześniej nie zmieściło: matrycę z erratą (wyjaśnienia + decyzja LDEK), STRONA-COPY i PROMPTY-CURSOR-STRONA. Komplet czterech dokumentów strony siedzi teraz w projekcie.

Zostawiłem celowo: rejestry JSON (endodoncja, zachowawcza), raporty poranne, karty agentów, pliki STAN-* i arkusze ślepe zac — to metadane fabryki, mało ważą, a mogą się przydać przy kolejnych rozdziałach. Jak uznasz, że one też do kosza, powiedz słowo.

## Human

co się nam z tego nada, co jest git, czego poszukac w adobe stocku jeszcze?

[attachment: Zrzut ekranu 20260829 o 12.36.04.png]

## Assistant

Przeszedłem po wszystkich 14 kadrach i oceniłem je względem shot listy Z1–Z9 i kryteriów z koncepcji (nikt nie patrzy w obiektyw, ciepłe światło, realne biurka, spójny grade). Numeruję rzędami od lewej.

**Bierzemy — mocne trafienia:**

- **#1 (dłoń pisząca na fiszce)** — idealne Z7 na /jak-dziala. Ciepłe drewno, makro, zero stockowego plastiku.
- **#4 (kobieta w scrubsach przy laptopie w kuchni, zamyślona)** — świetna do /ldew: dorosła, w realiach domowych, uczy się po pracy, nie pozuje. Mój faworyt na sekcję bólu/„znasz to".
- **#7 (scrubsy, nauka na dywanie w ciepłym świetle)** — dobra na Z1/home „dla kogo": autentyczny klimat „nauka po dyżurze".
- **#8 (dłonie w rękawiczkach z modelem implantu)** — bardzo dobre Z2 dla /ldek — konkretnie stomatologiczne, detal, bez twarzy.
- **#10 (kobieta przy oknie, profil, laptop)** — czyste Z4, hero /ldew: dorosła osoba, światło dzienne, nie patrzy w obiektyw.
- **#11 (mężczyzna w bibliotece)** — dobre do /studia, choć solo — patrz braki niżej.
- **#12 (biurko: laptop + notatki, dłoń z ołówkiem)** — najbardziej uniwersalne z całej puli; bonus: ekran laptopa da się podmienić na zrzut aplikacji w postprodukcji.
- **#13 (szerokie biurko, poranne światło, kawa)** — dobre Z8 albo przerywnik; ciepłe, spokojne.

**Odpadają — i dlaczego:**

- **#3 (dwie uśmiechnięte klinicystki patrzące w obiektyw)** — łamie kryterium nr 1: pozowane, eye contact, wygląda jak ulotka przychodni z 2012.
- **#5 (kobieta w gabinecie z tabletem, patrzy w obiektyw)** — to samo. Poza tym unity gabinetowe mówią „klinika", a my sprzedajemy naukę, nie leczenie.
- **#9 (model zęba + stetoskop + różowe rękawiczki)** — fałsz realiów: dentysta ze stetoskopem na szyi przy modelu endo to zbitka, którą każdy medyk wyłapie w sekundę. A nasz target to w 100% medycy.
- **#14 (stos książek ze stetoskopem, białe studio)** — rekwizytowy klasyk na białym tle; gryzie się z paletą strony i znowu stetoskop w produkcie stomatologicznym. Z3 potrzebuje realnego biurka, nie studia.
- **#2 i #6** — nie są złe, ale słabe: #2 zbyt wystylizowane i pod kątem, który utrudnia podmianę ekranu; #6 (widok z góry, chłodne tony) wyłamuje się z ciepłego grade'u reszty. Zostawiłbym w rezerwie, nie kupował w pierwszym rzucie.

**Czego jeszcze poszukać w Adobe Stock (braki względem shot listy):**

- **Fantom stomatologiczny (Z2, wzmocnienie /ldek):** `dental phantom head student practice`, `dentistry student training manikin` — ręce + fantom, bez twarzy. To jest kadr, którego #8 nie zastępuje w pełni, a robi robotę „to jest o stomatologii".
- **Stos podręczników na realnym biurku (Z3):** `medical textbooks desk sticky notes studying`, `pile of books exam preparation desk warm light` — koniecznie bez stetoskopu i bez białego tła.
- **Dłoń z telefonem do mockupu (Z5):** `hand holding smartphone screen mockup desk`, `person using phone close up neutral` — ekran prosty/frontalny, bo wkleimy zrzut aplikacji.
- **Grupa 2–3 studentów (Z6, /studia):** `university students studying together library candid`, filtr regionu Europa — #11 jest solo, a sekcja studiów potrzebuje odrobiny „razem na roku".
- **Tekstura pod /cennik (Z9):** `dark green paper texture minimal`, `deep green fabric texture background`.
- **Dorosły mężczyzna 30+ w nauce (balans do /ldew):** `mature man studying laptop home evening candid` — teraz cała pula LDEW-owa jest kobieca; warto mieć oba warianty do testów.

Praktyczna uwaga do zakupu: w Adobe Stock odfiltruj `Editorial use only` (nie wolno na komercyjną stronę) i bierz rozmiar co najmniej L — hero potrzebuje 2400 px po długim boku. Po zakupie wszystkie zdjęcia i tak przechodzą jeden wspólny warm grade ze skryptu w KROKU 6, więc różnice temperatur między #4, #10 i #12 się wyrównają.

## Human

oceń ten zasobnik

[attachment: Zrzut ekranu 20260831 o 02.20.29.png]

## Assistant

Ten zestaw jest znacznie lepszy — widać, że selekcja zadziałała. 9 z 10 bierzemy bez dyskusji. Oceniam rzędami od lewej.

**Rząd 1:** Dwójka w scrubsach rozmawiająca w pracowni (#1) — na granicy: patrzą na siebie, nie w obiektyw, więc kryterium formalnie przechodzi, ale uśmiechy są odrobinę reklamowe; zostawiłbym jako rezerwę do /studia, nie do pierwszego składu. Dwie studentki nad książkami w bibliotece (#2) — bardzo dobre, to jest brakujące Z6 dla /studia: razem, przy pracy, naturalnie. Fantom z instrumentem (#3) — strzał w dziesiątkę, dokładnie to Z2, o które prosiłem: ręce w rękawiczkach, fantom, zero twarzy, od razu mówi "stomatologia praktycznie". To będzie świetny hero /ldek. Fiszka (#4), scrubsy w kuchni (#5), nauka na dywanie (#7) — potwierdzone z poprzedniej rundy, biorę. Widok z góry na podłogową naukę (#6) — kupiłeś mimo mojej rezerwy; ujdzie, ale to jedyne zdjęcie w chłodnych tonach, więc w skrypcie korekty dostanie mocniejszy warm grade niż reszta, inaczej będzie odstawać.

**Rząd 2:** Model implantu (#8) — tak, jako detal sekcyjny na /ldek lub /ldew. Biurko z laptopem i ołówkiem (#9) — najbardziej uniwersalne, plus podmienialny ekran. Laptop w porannym świetle z kawą (#10) — dobre Z8/przerywnik.

**Finalne mapowanie na stronę** (nazwy plików pod KROK 6): z1 = #7 (home "dla kogo"), z2 = #3 fantom (/ldek hero), z2b = #8 implant (detal), z4 = #5 kuchnia (/ldew), z6 = #2 biblioteka (/studia), z7 = #4 fiszka (/jak-dziala), z8 = #10 poranek (przerywnik/cennik), rezerwy: #1, #6, #9.

**Czego wciąż brakuje — trzy pozycje, dwie opcjonalne:** Po pierwsze, wypadł profil kobiety przy oknie z poprzedniej rundy, a to był mój typ na hero /ldew — teraz sekcję ratuje #5, co jest OK, ale hero z dorosłą osobą 30+ w spokojnym kadrze byłby mocniejszy: `mature woman studying laptop window side view candid`. Po drugie, Z5 — dłoń z telefonem pod mockup aplikacji: `hand holding smartphone blank screen desk close up` (ekran frontalnie, bez odbić). Po trzecie, opcjonalnie męski odpowiednik do testów na /ldew (`mature man studying home evening candid`) — cała obecna pula z ludźmi to kobiety, co przy targecie LDEW nie jest błędem, ale warto mieć wariant. Tekstury Z9 nie kupuj — zrobimy ją w CSS gradientem, szkoda kredytów.

Werdykt: zasobnik zamyka ~85% shot listy i trzyma spójny, ciepły klimat "nauka w realnym życiu" zamiast klinicznego plastiku. Dokupisz dwa kadry i jest komplet.

## Human

mockupy sciagne z innej strony. baba przy oknie to nie target medyczny. lećmy na tym, co mamy. tu masz nazwy plików. wazna rzecz. zero slopów, zero AI'owej gramatyki.

[attachment: Zrzut ekranu 20260831 o 02.24.25.png]

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__memory__memory_append]_

**Claude created `ZDJECIA-MANIFEST.md`**

```markdown
# ZDJECIA-MANIFEST — zakupione stocki (Adobe Stock) → miejsca na stronie

> Uzupełnienie KROKU 6 z `PROMPTY-CURSOR-STRONA.md`. Pliki źródłowe od Miłosza,
> nazwy docelowe do `public/photos/`. Alt-teksty do `content/photoAlts.ts`.
> Mockupy telefonu (Z5): Miłosz dostarczy z innego źródła — poza tym manifestem.

## Mapowanie

| Plik źródłowy | Nazwa docelowa | Miejsce | Kadr/uwagi |
|---|---|---|---|
| AdobeStock_2152361072.jpeg | z1-home.jpg | Home, sekcja „dla kogo" | 4:3 z prawej części kadru (postać + notatki) |
| AdobeStock_159598530.jpeg | z2-ldek-fantom.jpg | /ldek hero lub sekcja bólu | 3:2; instrument i fantom muszą zostać w kadrze |
| AdobeStock_2119098860.jpeg | z2b-implant.jpg | /ldek lub /ldew, detal sekcyjny | 1:1 crop na model + dłonie |
| AdobeStock_1761205383.jpeg | z4-ldew.jpg | /ldew, sekcja „znasz to" | 3:2; zostawić przestrzeń po lewej (tekst obok) |
| AdobeStock_239299778.jpeg | z6-studia.jpg | /studia hero | 3:2; obie postacie w kadrze |
| AdobeStock_507335466.jpeg | z7-jakdziala.jpg | /jak-dziala, przerywnik pełnej szerokości | natywna panorama ~3:1 — idealna na full-width band |
| AdobeStock_324425990.jpeg | z8-poranek.jpg | /o-nas lub /cennik, nastrój | 3:2 |
| AdobeStock_76041634.jpeg | r1-pracownia.jpg | REZERWA (/studia, druga sekcja) | uśmiechy na granicy stockowości — użyć tylko, jeśli sekcja potrzebuje ludzi |
| AdobeStock_2152388659.jpeg | r2-podloga.jpg | REZERWA | chłodne tony — wymaga mocniejszego warm grade niż reszta (patrz niżej) |

Brak w koszyku względem shot listy: fiszka (dawne Z7) — rolę przerywnika
/jak-dziala przejmuje panorama 507335466 (dłoń z ołówkiem robi tę samą robotę).
Tekstura Z9: robimy w CSS, nie kupujemy.

## Korekta kolorów (scripts/optimize-photos.mjs)

Wszystkie: resize max 2400 px po długim boku, WebP + AVIF q80, nasycenie −8%,
temperatura +5 (warm), delikatna winieta.
Wyjątek `r2-podloga.jpg`: temperatura +12 — zdjęcie jest chłodne i bez tego
odstaje od reszty puli.
Zrzuty produktu (public/screens/): bez żadnej korekty.

## Alt-teksty (content/photoAlts.ts)

```ts
export const photoAlts = {
  "z1-home": "Studentka w scrubsach robi notatki, leżąc na dywanie w salonie",
  "z2-ldek-fantom": "Ćwiczenie na fantomie stomatologicznym — dłonie w rękawiczkach prowadzą instrument",
  "z2b-implant": "Model implantu zęba w dłoniach w niebieskich rękawiczkach",
  "z4-ldew": "Lekarka w scrubsach uczy się przy laptopie w kuchni",
  "z6-studia": "Dwie studentki uczą się z podręczników w bibliotece",
  "z7-jakdziala": "Dłoń z ołówkiem nad notatnikiem, obok otwarty laptop",
  "z8-poranek": "Biurko z laptopem i kawą w porannym świetle",
  "r1-pracownia": "Studenci stomatologii rozmawiają w pracowni",
  "r2-podloga": "Notatki i podręczniki rozłożone na podłodze, widok z góry",
} as const;
```

## Anty-slop (obowiązuje każdy tekst, który powstanie przy stronie)

Copy przenosi się 1:1 z `STRONA-COPY.md` — Cursor nie pisze własnych tekstów.
Jeśli jakikolwiek tekst musi powstać poza copy dokiem (microcopy, alt, meta),
obowiązuje grep-lista fraz zakazanych — wystąpienie = przepisać:

„warto zauważyć", „co więcej", „nie tylko…, ale także", „podsumowując",
„w dzisiejszych czasach", „kluczowy" (jako ozdobnik), „innowacyjny",
„rewolucyjny", „kompleksowy" (jako ozdobnik), „już dziś", „odkryj",
„zanurz się", „podnieś swoją naukę na wyższy poziom", nagłówki w schemacie
„X: dlaczego Y", emoji, wykrzykniki w nagłówkach, trzy przymiotniki z rzędu.
Test końcowy: przeczytaj zdanie na głos — jeśli nie powiedziałbyś tak koledze
z roku, przepisz.

```

_[Claude used Projects]_

**Claude shared: ZDJECIA-MANIFEST.md**

_[Claude used mcp__remote-devices__device_commit_files]_

Manifest gotowy — masz go w konwersacji, w projekcie i w folderze `strona-www` obok reszty dokumentów. Każdy plik AdobeStock ma przypisaną nazwę docelową, miejsce na stronie, proporcje kadru i alt-tekst, więc Cursor w KROKU 6 dostaje gotowca bez zgadywania.

Kluczowe rozstrzygnięcia: panorama 507335466 (dłoń z ołówkiem, natywne ~3:1) przejmuje rolę przerywnika na /jak-dziala po fiszce, której nie było w koszyku — pasuje wręcz lepiej, bo to gotowy full-width band. Zdjęcie z podłogi widziane z góry (2152388659) poszło do rezerwy z osobną, mocniejszą korektą ciepła, bo jako jedyne jest zimne i bez tego psułoby spójność. Rozmowa w pracowni (76041634) też rezerwa — użyjemy tylko, jeśli /studia będzie potrzebowała drugiej sekcji z ludźmi.

Co do slopu: rozumiem i jestem w stu procentach za. Zabezpieczenia są trzy. Po pierwsze, całe copy istnieje już w STRONA-COPY i prompty zabraniają Cursorowi parafraz — on skleja, nie pisze. Po drugie, KROK 7 robi copy-diff strony przeciwko dokumentowi i wypisuje każdą różnicę. Po trzecie, do manifestu dopisałem grep-listę fraz zakazanych na wypadek microcopy pisanego poza dokiem — „warto zauważyć", „co więcej", „odkryj", „podnieś naukę na wyższy poziom", nagłówki typu „X: dlaczego Y", emoji, trzy przymiotniki z rzędu — z prostym testem końcowym: jak nie powiedziałbyś tak koledze z roku, to do przepisania. A samo copy pisałem tak, żeby przeszło ten test — jak coś Ci w nim zgrzytnie przy czytaniu, wskaż zdanie i poprawimy punktowo.

Od strony materiałów została Ci tylko jedna rzecz poza mockupami: zrzuty produktu do `public/screens/` (pulpit, sesja, statystyki, podsumowanie) — one grają pierwsze skrzypce, stocki są tylko tłem.

[attachment: ZDJECIA-MANIFEST.md]

## Human

to cursor sobie sciagnie. rob mu plan impelmenetacji

## Assistant

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Projects]_

**Claude shared: PROMPTY-CURSOR-STRONA.md**

_[Claude used mcp__remote-devices__device_commit_files]_

Plan implementacji v2 gotowy — nadpisany w projekcie, w folderze `strona-www` i w konwersacji. Struktura kroków 0–7 zostaje, ale media przestały zależeć od Ciebie:

**KROK 6 przebudowany na trzy części.** Część A: stocki — Cursor czyta ZDJECIA-MANIFEST, tnie kadry i robi jednolitą korektę skryptem (surowe pliki AdobeStock lądują w `assets-src/`, poza gitem). Część B: zrzuty produktu Cursor robi sam Playwrightem — podnosi dev server, loguje się na konto testowe, strzela pulpit/sesję/statystyki/podsumowanie w 2x retina, z automatycznym zamazaniem nicku przed zrzutem. Część C: mockup telefonu to czysta ramka CSS/SVG z mobilnym zrzutem sesji przełączonej na ukraiński — pokazuje feature językowy /ldew lepiej niż jakikolwiek stock z dłonią, zero pobierania ramek z internetu, zero licencji.

Twoja lista skurczyła się do pięciu rzeczy: kwoty cen, wrzucenie kupionych JPG-ów do `assets-src/photos/`, konto testowe z realnym postępem do zrzutów (świeże zero na screenach wyglądałoby żałośnie), wybór analityki i dane spółki do /o-nas. Plus baza LDEK jako warunek zdjęcia flagi sprzedażowej z KROKU 7.

Anty-slop wpięty formalnie: KROK 7 egzekwuje copy 1:1 z dokumentu i zero fraz z grep-listy w każdym tekście, który powstał poza nim. Odpalasz w Cursorze od KROKU 0 (audyt LDEK, może iść równolegle z KROKIEM 1) i jedziesz sekwencyjnie — każdy krok to osobny czat, po każdym commit.

[attachment: PROMPTY-CURSOR-STRONA.md]
