# Prompt do Google Stitcha na moduł nauki LDEK

## Human

Daj mi prompta do Google Stitcha na zaprojekotwanie wyglądu strony Kurs na LDEK, ale nie landing bo to mamy, tylko rzeczywistego modułu do nauki, gdzie już jestesmy po wyborze danego roku, mamy przedmiot, trzeba upchnąć User Panel z madrym silnikiem do nauki i cala reszte

## Assistant

Jasne, Miłosz! Lecę z konkretnym, rozbudowanym promptem do Stitcha. Opakuję Ci to tak, żeby Stitch miał pełny kontekst — brand, funkcjonalności, logikę silnika i hierarchię widoków.

---

**Prompt do Google Stitch:**

---

> **Design a dark, premium web application interface for "Kurs na LDEK" — an adaptive AI-powered exam prep platform for Polish dental students preparing for the LDEK licensing exam.**
>
> This is NOT a landing page. This is the internal logged-in learning module — the student has already selected their year (e.g., "Rok 4") and a subject (e.g., "Stomatologia zachowawcza"). Design the full in-app experience.
>
> ---
>
> ## Brand & Design System
>
> - **Background base:** `#002A27` (deep forest-dark)
> - **Card surfaces:** `#1E3F44` and `#1F4F5A` (layered depth)
> - **Accent greens:** `#003932`, `#274E34`
> - **Interactive/hover sage:** `#367368`
> - **Gold highlight (CTAs, streaks, achievements, active states):** `#C9A84C`
> - **Text primary:** white `#FFFFFF`, secondary: `rgba(255,255,255,0.65)`
> - **Headings font:** DM Serif Display (weight 400)
> - **Body font:** DM Sans (weights 400, 500, 600)
> - **Border radius:** 12–16px for cards, 8px for buttons, 24px for pills/tags
> - **Aesthetic:** Premium, clinical-yet-warm, no generic SaaS look. Think: Duolingo's gamification depth meets Notion's clarity, wrapped in a cinematic dark medical theme. Subtle glassmorphism where appropriate (frosted card overlays). Micro-interactions and hover states matter.
>
> ---
>
> ## Layout Structure (left-to-right, top-to-bottom)
>
> ### 1. Left Sidebar (collapsible, ~260px)
>
> - **User avatar + name + year badge** (e.g., "Rok 4 · Stomatologia") at the top
> - **Navigation items (flat monoline icons + labels):**
>   - 🏠 Dashboard (Pulpit)
>   - 📚 Moje przedmioty (My Subjects)
>   - 🧠 Sesja nauki (Study Session — the adaptive engine entry point)
>   - 📊 Statystyki (Statistics / Analytics)
>   - 🔥 Streak & Daily Goal
>   - ⚙️ Ustawienia (Settings)
> - **Bottom of sidebar:** "Kurs na LDEK" small logo + gold tagline "Każde pytanie przybliża Cię do celu."
> - Active nav item highlighted with gold left-border accent + subtle gold text
>
> ### 2. Top Bar (sticky)
>
> - **Breadcrumb:** Rok 4 → Stomatologia zachowawcza → Temat: Wypełnienia kompozytowe
> - **Right side:** Notification bell (gold dot for unread), streak flame icon with day count (e.g., "🔥 12 dni"), user avatar dropdown
> - **Optional:** Quick-search bar (Cmd+K style) for jumping to any topic/question
>
> ### 3. Main Content Area — Subject Dashboard View
>
> When a student enters a subject, show:
>
> **A) Hero Stats Row (horizontal cards):**
> - "Opanowanie przedmiotu" — circular progress ring (e.g., 67%) with gold fill
> - "Pytania rozwiązane" — e.g., 342 / 510
> - "Trafność odpowiedzi" — e.g., 78.4% with trend arrow (↑ or ↓ vs last week)
> - "Następna powtórka" — countdown or date (spaced repetition cue)
>
> **B) Topic Grid / List (the meat of the subject):**
> - Each topic is a card showing:
>   - Topic name (e.g., "Materiały złożone / Kompozyty")
>   - Mini progress bar (% mastered, color-coded: red < 40%, gold 40-75%, green > 75%)
>   - Number of questions available
>   - Last studied date
>   - "Powtórz" (Review) or "Rozpocznij" (Start) CTA button
>   - Small badges: 🔁 if due for spaced repetition, ⚡ if weak area flagged by AI
> - Allow toggle between Grid view (cards) and List view (compact table)
>
> **C) Smart Study Engine CTA (prominent, gold-bordered card):**
> - "🧠 Inteligentna sesja nauki" — big CTA that launches AI-driven adaptive study
> - Subtitle: "Algorytm dobierze pytania na podstawie Twoich słabych punktów i harmonogramu powtórek"
> - Options to configure before launch: number of questions (10/25/50/custom), mode (Nauka / Egzamin / Powtórka), time limit toggle
>
> ---
>
> ### 4. Main Content Area — Active Question View (Study Session)
>
> When the student is in an active study/quiz session:
>
> **Top bar of session:**
> - Progress indicator: "Pytanie 7 / 25" with thin progress bar
> - Timer (if exam mode)
> - Topic label pill
> - "Zakończ sesję" (End session) button
>
> **Question card (center, max-width ~780px):**
> - Question text (DM Sans, 18px, white)
> - Support for images/diagrams within questions (medical imagery placeholder)
> - Answer options: A/B/C/D/E as clickable cards with hover state (sage border glow), selected state (gold border + gold letter badge)
> - "Sprawdź" (Check) button — gold, prominent
>
> **After answering — Feedback panel (slides in below or overlays):**
> - Correct/incorrect indicator (green checkmark or red X with subtle animation)
> - **Explanation card:** Detailed AI-generated explanation with:
>   - "Prawidłowa odpowiedź: B" highlighted
>   - Full explanation text
>   - "📖 Powiązane zagadnienia" — links to related topics
>   - "🔖 Zapisz do notatek" (Save to notes) button
>   - Confidence rating: "Jak dobrze znałeś odpowiedź?" — 3 buttons: "Nie wiedziałem" / "Trochę wiedziałem" / "Wiedziałem na pewno" (feeds spaced repetition algorithm)
> - "Następne pytanie →" button
>
> ---
>
> ### 5. Statistics / Analytics View
>
> - **Weekly activity heatmap** (GitHub-contribution-style grid, gold tones)
> - **Subject mastery radar chart** (spider/radar chart showing all subjects)
> - **Accuracy trend line chart** (last 30 days)
> - **Weakest topics list** (ranked, with quick "Powtórz" buttons)
> - **Study time per day** bar chart
> - **Predicted exam readiness score** — AI-estimated percentage with confidence interval, displayed as a big gold number with a motivational label
>
> ---
>
> ### 6. User Panel / Profile Sidebar (or modal)
>
> - Profile photo, name, email
> - Subscription status + expiry (e.g., "Aktywny do: 30.06.2027")
> - Current year & track selection (Stomatologia / Lekarski toggle)
> - Study preferences: daily goal (questions per day), notification preferences, dark/light mode toggle (default dark)
> - Achievement badges grid (gamification: "100 pytań z rzędu", "7-dniowy streak", "Mistrz anatomii")
> - "Zarządzaj subskrypcją" link
>
> ---
>
> ## Key UX Principles
>
> 1. **Reduce friction to zero** — One click from dashboard to answering questions. The smart engine should be the loudest CTA on every screen.
> 2. **Spaced repetition visibility** — Always show what's due for review. Use subtle pulsing or badge indicators.
> 3. **Gamification without childishness** — Streaks, badges, progress rings, but keep it clinical and premium. No cartoon characters.
> 4. **Information density done right** — Dense but not cluttered. Use card hierarchy, whitespace, and subtle shadows to create depth layers.
> 5. **Mobile-responsive** — Design should work on desktop (primary) but be usable on tablet/mobile for quick review sessions.
> 6. **Polish language UI** — All labels, buttons, and copy in Polish as shown above.
>
> ---
>
> ## Screens to Generate
>
> 1. **Subject Dashboard** (after selecting a subject — the main hub)
> 2. **Active Question / Quiz View** (mid-session, showing a question with answer options)
> 3. **Question Feedback View** (after answering — showing explanation + confidence rating)
> 4. **Statistics / Analytics Dashboard**
> 5. **Left Sidebar expanded + User Profile panel**
>
> Style: dark mode, premium, medical/dental context. No stock photos — use abstract shapes, subtle gradients, and data visualizations to fill visual space.

---

Masz tu wszystko w jednym bloku — możesz wkleić do Stitcha as-is. Prompt jest zbudowany tak, żeby dać mu:

- pełny design system (kolory, fonty, radiusy) — żeby nie improwizował
- hierarchię widoków od ogółu do szczegółu — sidebar → dashboard → sesja pytań → feedback → statystyki
- logikę silnika adaptacyjnego w kontekście UI (spaced repetition cues, confidence rating, smart session config)
- gamifikację, ale w klinicznym tonie — nie Kahoot, raczej premium medtech
- konkretne polskie labele — żeby od razu wyglądało jak produkt, nie jak wireframe

Jak Stitch coś spłaszczy albo oleje, daj znać — dorzucę dodatkowe instrukcje do follow-up prompta.

## Human

to wypierdol emotki i zastąp ikonami, ma wygladac premium, pamietaj o czcionkach, ważne by nie wyglądąło jak AI Slop, daj to w jakims formacie latwym do wklejenia mu, np txt

## Assistant

**Claude created `kurs-na-ldek-stitch-prompt.txt`**

```
DESIGN BRIEF — "Kurs na LDEK" Internal Learning Module

Design a dark, premium web application interface for "Kurs na LDEK" — an adaptive AI-powered exam prep platform for Polish dental students preparing for the LDEK licensing exam.

This is NOT a landing page. This is the internal logged-in learning module. The student has already selected their year (e.g., "Rok 4") and a subject (e.g., "Stomatologia zachowawcza"). Design the full in-app experience across multiple views.

CRITICAL DESIGN CONSTRAINTS:
- This must NOT look like generic AI-generated UI. No gradient blobs, no oversized hero sections with meaningless illustrations, no default Tailwind templates, no generic SaaS dashboards. Every element must feel intentional and crafted.
- Reference the visual density and clarity of Linear, the gamification depth of Duolingo, and the editorial polish of Raycast — but wrapped in a dark, clinical, medical-grade aesthetic.
- Use ONLY the fonts, colors, and radii specified below. Do not substitute or approximate.

-----------------------------------------------------------------
BRAND & DESIGN SYSTEM
-----------------------------------------------------------------

COLORS:
  Background base:          #002A27
  Card surface primary:     #1E3F44
  Card surface secondary:   #1F4F5A
  Accent dark greens:       #003932, #274E34
  Interactive / hover sage: #367368
  Gold (CTAs, streaks, active states, highlights): #C9A84C
  Text primary:             #FFFFFF
  Text secondary:           rgba(255, 255, 255, 0.65)
  Text muted:               rgba(255, 255, 255, 0.4)
  Success:                  #4ADE80
  Error:                    #F87171
  Warning/due:              #FBBF24

TYPOGRAPHY:
  Headings:  "DM Serif Display", serif — weight 400 only
  Body:      "DM Sans", sans-serif — weights 400, 500, 600
  Monospace (stats/numbers): "DM Mono" or "JetBrains Mono", monospace
  Base body size: 15px. Line height: 1.55.
  Do NOT use Inter, Poppins, or any other font. DM Serif Display and DM Sans only.

RADII & SPACING:
  Cards: 12–16px
  Buttons: 8px
  Pills / tags / badges: 24px (full-round)
  Consistent 8px spacing grid

ICONS:
  Style: Monoline, 1.5px stroke, no fill. Lucide icon set or equivalent.
  Size: 20px in navigation, 16px inline.
  Color: rgba(255,255,255,0.65) default, #C9A84C for active state.
  Do NOT use emoji anywhere. All icons must be clean SVG/vector monoline icons.

SURFACES & DEPTH:
  Use subtle 1px borders at rgba(255,255,255,0.06) to separate cards.
  No heavy drop shadows. Use layered background colors for depth.
  Subtle glassmorphism only where it adds function (e.g., floating overlays), not decoration.
  Micro-interactions: hover lifts (translateY -2px + border color shift to sage), smooth transitions (200ms ease).

-----------------------------------------------------------------
LAYOUT STRUCTURE
-----------------------------------------------------------------

1. LEFT SIDEBAR (collapsible, ~260px wide)

Top section:
  - User avatar (40px circle) + user name + year badge pill (e.g., "Rok 4 · Stomatologia")

Navigation items (monoline icon + label, vertically stacked):
  - Pulpit (Dashboard)                — grid/home icon
  - Moje przedmioty (My Subjects)     — book-open icon
  - Sesja nauki (Study Session)       — brain/lightbulb icon
  - Statystyki (Statistics)           — bar-chart icon
  - Streak i cel dzienny (Streak)     — flame icon
  - Ustawienia (Settings)             — cog/gear icon

Active state: gold left border (3px), label color shifts to #C9A84C, icon color shifts to #C9A84C.
Hover state: background shifts to rgba(255,255,255,0.04).

Bottom of sidebar:
  - "Kurs na LDEK" wordmark in DM Serif Display, small (14px)
  - Tagline below in DM Sans italic, text-muted: "Kazde pytanie przybliza Cie do celu."

Collapsed state: icons only, 64px wide, tooltip on hover.

-----------------------------------------------------------------

2. TOP BAR (sticky, ~56px height)

Left: Breadcrumb trail in DM Sans 13px, text-secondary.
  Format: Rok 4  /  Stomatologia zachowawcza  /  Wypelnienia kompozytowe
  Separator: "/" or chevron-right icon (12px, text-muted).

Right cluster:
  - Quick search trigger (magnifying glass icon + "Szukaj..." label, Cmd+K hint), opens modal overlay
  - Notification bell icon (gold dot indicator if unread, top-right of icon)
  - Streak flame icon + day count in DM Mono (e.g., "12 dni"), gold color
  - User avatar (32px) with dropdown chevron

-----------------------------------------------------------------

3. MAIN CONTENT — SUBJECT DASHBOARD VIEW

This is what the student sees after selecting a subject. It is the hub.

A) HERO STATS ROW (4 horizontal cards, equal width):

  Card 1: "Opanowanie przedmiotu"
    - Circular progress ring (gold fill on dark track), percentage in center (DM Mono, 28px, bold)
    - Label below in DM Sans 13px

  Card 2: "Pytania rozwiazane"
    - Fraction display: "342 / 510" in DM Mono
    - Thin horizontal progress bar below

  Card 3: "Trafnosc odpowiedzi"
    - Percentage in DM Mono (e.g., "78.4%")
    - Trend indicator: small up/down arrow icon + delta vs. last 7 days (e.g., "+2.3%")
    - Green arrow = improving, red = declining

  Card 4: "Nastepna powtorka"
    - Date or relative time ("za 2 dni" or "Dzisiaj!") in DM Mono
    - If due today/overdue: gold pulsing dot indicator

B) SMART STUDY ENGINE CTA (full-width card, prominent, gold border-left 3px):

  Heading: "Inteligentna sesja nauki" — DM Serif Display, 20px
  Subtitle: "Algorytm dobierze pytania na podstawie Twoich slabych punktow i harmonogramu powtórek" — DM Sans, 14px, text-secondary
  Icon: brain or sparkle monoline icon, gold, 24px

  Configuration row (inline before launch):
    - Liczba pytan: segmented control [10 | 25 | 50 | Wlasna]
    - Tryb: segmented control [Nauka | Egzamin | Powtorka]
    - Limit czasu: toggle switch (off by default)
  
  CTA button: "Rozpocznij sesje" — gold background, dark text (#002A27), DM Sans 600, 8px radius

C) TOPIC GRID (below the CTA):

  Section heading: "Tematy" — DM Serif Display, 18px
  View toggle in top-right: grid icon / list icon (small, text-muted, active = text-primary)

  Each topic card:
    - Topic name: DM Sans 15px, weight 600, white
    - Progress bar: thin (4px), color-coded:
        Red (#F87171) if < 40% mastered
        Gold (#C9A84C) if 40–75%
        Green (#4ADE80) if > 75%
    - "X / Y pytan" — DM Sans 12px, text-muted
    - "Ostatnio: 3 dni temu" — DM Sans 12px, text-muted
    - Badges (small pills, 10px text):
        Repeat icon + "Powtorka" pill if due for spaced repetition
        Zap/lightning icon + "Slaby obszar" pill if AI flagged as weak
    - CTA: "Powtorz" or "Rozpocznij" — small button, sage background on hover

  List view alternative: compact table rows with same data, no cards.

-----------------------------------------------------------------

4. MAIN CONTENT — ACTIVE QUESTION VIEW (Study Session)

Session top bar (replaces breadcrumb area):
  - Left: topic label pill (small, rounded, card-surface background)
  - Center: "Pytanie 7 / 25" in DM Sans 14px + thin progress bar below (gold fill)
  - Right: timer display in DM Mono (if exam mode, e.g., "14:32"), "Zakoncz sesje" text button (text-muted, hover = error red)

Question card (centered, max-width 740px):
  - Question text: DM Sans 17px, line-height 1.6, white
  - Optional image/diagram area: placeholder with dashed border, 16:9 ratio
  - Answer options A through E:
      Each option is a clickable card (full-width, stacked vertically, 8px gap)
      Left: letter badge (A/B/C/D/E) in a 28px circle, card-surface background
      Right: answer text, DM Sans 15px
      Default state: 1px border rgba(255,255,255,0.08)
      Hover: border shifts to #367368 (sage)
      Selected: border shifts to #C9A84C (gold), letter badge fills gold with dark text
      Only one selectable at a time.

  - "Sprawdz" button: gold background, dark text, full-width or right-aligned, DM Sans 600
  - Disabled until an answer is selected.

-----------------------------------------------------------------

5. MAIN CONTENT — QUESTION FEEDBACK VIEW (after answering)

Replaces or overlays the question card area. The question text stays visible above.

Feedback header:
  - Correct: green checkmark circle icon + "Prawidlowa odpowiedz!" in green (#4ADE80), DM Sans 600
  - Incorrect: red X circle icon + "Nieprawidlowa odpowiedz" in red (#F87171), DM Sans 600
  - Correct answer highlighted: "Prawidlowa: B" with the option text, gold accent

Explanation card (card-surface background, 16px padding):
  - Heading: "Wyjasnienie" — DM Serif Display, 16px
  - Body text: DM Sans 14px, line-height 1.65, text-secondary
  - Support for bold terms, inline code-style highlights for medical terms

Related topics row:
  - Heading: "Powiazane zagadnienia" — DM Sans 13px, text-muted
  - Horizontal list of clickable pills (topic names, sage border on hover)

Action row:
  - Bookmark icon + "Zapisz do notatek" — text button, text-secondary
  - Flag icon + "Zglos blad" — text button, text-muted

Confidence rating (critical for spaced repetition algorithm):
  - Label: "Jak dobrze znales odpowiedz?" — DM Sans 14px
  - Three buttons side by side:
      "Nie wiedzialem" — subtle red-tinted card
      "Troche wiedzialem" — subtle gold-tinted card
      "Wiedzialem na pewno" — subtle green-tinted card
  - Selected state: border + background tint intensifies

Navigation:
  - "Nastepne pytanie" button with arrow-right icon — gold, right-aligned

-----------------------------------------------------------------

6. STATISTICS / ANALYTICS VIEW

Page heading: "Statystyki" — DM Serif Display, 24px

Layout: 2-column grid for charts, full-width for heatmap.

Widgets:

  A) Weekly activity heatmap (full-width):
    - GitHub-contribution-calendar style grid
    - Color scale: text-muted (no activity) through gold tints to full #C9A84C
    - 12 weeks visible, current week on right
    - Tooltip on hover: date + question count

  B) Subject mastery radar chart:
    - Spider/radar chart, one axis per subject
    - Fill: gold at 20% opacity, stroke: gold solid
    - Axis labels: subject names in DM Sans 11px

  C) Accuracy trend (line chart, last 30 days):
    - Line color: gold
    - Area fill: gold at 10% opacity
    - Grid lines: rgba(255,255,255,0.06)
    - Axis labels: DM Mono 11px, text-muted

  D) Study time per day (bar chart):
    - Bars: sage (#367368), today's bar: gold
    - Y-axis: minutes, X-axis: last 14 days

  E) Weakest topics (list card):
    - Ranked list, top 5
    - Each row: rank number + topic name + accuracy % + small "Powtorz" button
    - Lowest accuracy at top, red-tinted percentage

  F) Predicted exam readiness (featured card, gold border):
    - Large number: e.g., "74%" in DM Mono, 48px, gold
    - Label: "Przewidywana gotowosc do LDEK" in DM Sans
    - Confidence range: "68–80%" in text-muted
    - Disclaimer: "Na podstawie dotychczasowych wynikow" in DM Sans 12px

-----------------------------------------------------------------

7. USER PANEL / PROFILE (slide-out panel from right or modal overlay)

Header:
  - Large avatar (64px) + name + email below
  - Edit profile icon button (pencil icon, top-right)

Sections (stacked vertically, separated by 1px dividers):

  Subscription:
    - Status pill: "Aktywny" (green) or "Nieaktywny" (red)
    - "Wazny do: 30.06.2027" — DM Sans, text-secondary
    - "Zarzadzaj subskrypcja" — text link, gold

  Study track:
    - Current: "Stomatologia, Rok 4"
    - Toggle/selector for switching tracks (Stomatologia / Lekarski)
    - Year selector dropdown

  Daily goal:
    - "Cel dzienny: 25 pytan" with stepper control (+/-)
    - Current streak display: flame icon + "12 dni" in gold

  Notifications:
    - Toggle rows: "Przypomnienie o powtorkach", "Nowe pytania", "Raport tygodniowy"

  Appearance:
    - Dark / Light mode toggle (default: dark)

  Achievements grid:
    - 3-column grid of badge circles
    - Earned badges: gold icon + label below
    - Locked badges: muted/dimmed icon + "?" or lock icon
    - Examples: "100 pytan z rzedu", "7-dniowy streak", "Mistrz anatomii", "Nocny maratończyk"

-----------------------------------------------------------------
UX PRINCIPLES
-----------------------------------------------------------------

1. ZERO FRICTION: One click from dashboard to answering questions. The smart engine CTA must be the most prominent element on the subject dashboard.

2. SPACED REPETITION VISIBILITY: Always surface what is due for review. Use subtle indicators (gold dots, pills, badge icons) — never hide this information behind a menu.

3. CLINICAL GAMIFICATION: Streaks, badges, progress rings, predicted scores — but keep it sophisticated. No cartoon characters, no confetti explosions, no childish celebrations. A medical professional's tool, not a children's game.

4. INFORMATION DENSITY DONE RIGHT: Dense but never cluttered. Use layered card backgrounds, consistent spacing, and typographic hierarchy to create readable density. Every pixel must earn its place.

5. MOBILE-RESPONSIVE: Primary use is desktop, but the layout must degrade gracefully to tablet and mobile for quick review sessions on the go.

6. POLISH LANGUAGE: All UI labels, buttons, microcopy, and placeholders must be in Polish exactly as specified above. Do not translate to English.

7. NO AI SLOP: Do not add decorative gradients, floating orbs, abstract blob illustrations, or any visual filler that serves no function. If an element does not communicate data or enable an action, remove it.

-----------------------------------------------------------------
SCREENS TO GENERATE
-----------------------------------------------------------------

1. Subject Dashboard (the hub after selecting a subject — stats row, smart engine CTA, topic grid)
2. Active Question View (mid-session — question with answer options, progress bar, timer)
3. Question Feedback View (post-answer — explanation, related topics, confidence rating)
4. Statistics Dashboard (heatmap, charts, predicted readiness)
5. Sidebar expanded with User Profile panel open

All screens in dark mode with the exact color system above.

```

**Claude shared: kurs-na-ldek-stitch-prompt.txt**

_[Artifact: kurs-na-ldek-stitch-prompt]_

Gotowe — czysto, zero emotek, same monoline icon references. Kluczowe zmiany vs poprzednia wersja:

**Anty-slop directives** — na samej górze i w sekcji UX Principles wprost mówię Stitchowi, żeby nie generował gradientowych blobów, dekoracyjnych orbs i generycznego SaaS-a. Dodałem konkretne benchmarki estetyczne (Linear, Raycast, Duolingo) żeby miał punkt odniesienia.

**Fonty wymuszone** — explicite napisane "Do NOT use Inter, Poppins, or any other font" bo modele generatywne domyślnie lecą w Inter. Dodałem też DM Mono na liczby/statystyki, żeby cyfry miały ten techniczny, premium vibe.

**Ikony zamiast emoji** — każda pozycja w navie ma teraz opis ikony z Lucide seta (brain, bar-chart, flame, cog itd.) ze specyfikacją stroke width, size i color states.

**Confidence rating** — ta sekcja w feedback view jest kluczowa dla Twojego silnika spaced repetition, więc rozpisałem ją na trzy tinted cards z wyraźnymi stanami, żeby Stitch nie zrobił z tego trzech nudnych radio buttonów.

Wklej do Stitcha cały plik as-is. Jakby coś spłaszczył — dam Ci follow-up prompt do korygowania konkretnych ekranów.

## Human

oceń prototypy, powiedz czego brakuje, co jest git, co dodać, co ulepszyc

[attachment: Zrzut ekranu 2026-04-5 o 22.40.37.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.40.25.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.40.13.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.40.30.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.40.01.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.40.09.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.40.20.png]

## Assistant

Ok, przejrzałem wszystkie 7 ekranów. Lecę z konkretną oceną — screen po screenie, potem podsumowanie systemowe.

---

## Screen 5 — Subject Dashboard (hub)

**Co jest git:**
- Hierarchia informacji jest czytelna — stats row → smart engine CTA → topic grid. Dokładnie tak jak w briefie.
- Topic cards mają wszystko co trzeba: nazwa, progress bar z kolorami (red/gold/green), frakcja pytań, data ostatniej nauki, CTA z różnymi stanami (Powtórz / Rozpocznij / Kontynuuj / Przejrzyj). To jest naprawdę dobrze przemyślane.
- Badge'e "Powtórka", "Słaby obszar", "Do powtórki" — działają, są widoczne ale nie krzyczą.
- "Inteligentna sesja nauki" CTA jest wyraźnie wyróżnione — złoty przycisk, konfiguracja inline (liczba pytań, tryb, limit czasu). Świetnie.
- Breadcrumb w top barze jest czytelny.
- Sortowanie "Sortuj według postępu" — dobry detail.

**Co poprawić / dodać:**
- **Opanowanie przedmiotu — progress ring jest pusty.** Widać "64%" jako tekst i zarys kółka, ale brak wypełnienia łuku. W produkcji to musi być animated SVG ring z gold fill.
- **Karta "Następna powtórka"** — "Dzisiaj!" z gold dot jest ok koncepcyjnie, ale typograficznie wygląda trochę luźno. Ten ekran powinien krzyczeć "UCISZ SIĘ I UCZ" kiedy powtórka jest zaległa. Rozważ pulsujący gold border albo tinted background (ciepły amber) żeby ta karta wyskakiwała z rzędu.
- **Brak trybu "Powtórka"** w segmented control sesji — jest tylko Nauka / Egzamin. W briefie były trzy tryby: Nauka / Egzamin / Powtórka. Powtórka to core spaced repetition mode, musi tam być.
- **Topic cards — brak stanu "ukończony"** — karta z 95% (Metody izolacji pola) ma CTA "Przejrzyj" co jest ok, ale wizualnie nie różni się od kart w trakcie. Dodałbym subtelny green tint border albo checkmark icon dla tematów >90%.
- **Brak quick search** (Cmd+K) w top barze — to było w briefie. Na dashboardzie z 20+ tematami szybkie wyszukiwanie to must-have.

---

## Screen 3 & 6 — Active Question View (sesja)

**Co jest git:**
- Top bar sesji jest perfekcyjny — pill z przedmiotem, "Pytanie 7/25", timer w mono, "Zakończ sesję × " z prawej. Czytelne, nie przeszkadza.
- Answer cards A–E wyglądają dobrze — selected state (B) z gold border i gold letter badge działa.
- "Sprawdź odpowiedź →" gold button jest prominent i czytelny.
- Dolny pasek z "Poprzednie" i "Pomiń" + dot indicators — fajny detail do nawigacji między pytaniami.
- Kod pytania "LDEK-2023-J-42" jako pill — to jest mega wartościowy detail. Student od razu widzi z jakiej sesji egzaminacyjnej pochodzi pytanie. 
- Obrazek kliniczny (schemat) między pytaniem a odpowiedziami — layout się nie rozjeżdża.

**Co poprawić / dodać:**
- **Akcje pod przyciskiem "Sprawdź"** — "Zgłoś błąd", "Zapisz na później", "Dyskusja (12)" — są tam ale bardzo blade i łatwe do przeoczenia. "Dyskusja (12)" to feature zabójca (community element!) — zasługuje na nieco większą widoczność. Może ikonka z badge'em count zamiast czystego tekstu.
- **Brak wskaźnika trudności pytania.** Rozważ mały pill obok kodu pytania: "Trudne" / "Średnie" / "Łatwe" — kolorystycznie red/gold/green. Student wtedy wie na co się przygotować mentalnie.
- **Brak progress bar** pod top barem — jest tekst "Pytanie 7/25" ale wizualny thin progress bar (gold fill) ułatwia odczucie postępu peryferyinie, bez czytania. Na screenie 6 go brak, na screenie 3 widać dot indicators na dole co jest alternatywą — ale spójność powinna być jedna metoda.
- **Sidebar jest widoczny podczas sesji** — to dyskusyjne. W trybie egzaminowym sidebar powinien się chować automatycznie, żeby dać 100% focus na pytanie. Sidebar = distraction. Rozważ auto-collapse sidebaru przy starcie sesji + opcja manualnego otwarcia.

---

## Screen 4 — Question Feedback View

**Co jest git:**
- Layout jest bogaty i dobrze zorganizowany — pytanie na górze, feedback header, wyjaśnienie, powiązane zagadnienia, akcje, confidence rating, "Następne pytanie". Wszystko jest.
- **Wyjaśnienie** z pogrubionym terminem ("Cementy szkło-jonomerowe (GIC)") i highlight na "efekt doładowania (recharge ability)" — dokładnie ten styl, jakiego potrzebuje student. Fachowy język z wyjaśnieniem.
- **Gold callout box** "Ważne: Najwyższa dawka fluoru..." — piękny detail, wyróżnia kluczową informację.
- **Confidence rating** z trzema przyciskami — jest i wygląda dobrze, kolorystyka (red/gold/green tint) pomaga w szybkim wyborze.
- **Powiązane zagadnienia** jako clickable pills — "Materiały glass-jonomerowe", "Próchnica wtórna", "Adhezja tkankowa", "Profilaktyka fluorkowa" — to jest gold. Student może od razu skoczyć do related topics.
- Badge "LDEK 2023 JESIEŃ" w rogu — kontekst sesji egzaminacyjnej jest zachowany.

**Co poprawić / dodać:**
- **Breadcrumb wrócił** (Rok 4 > Stomatologia zachowawcza > Wypełnienia kompozytowe) — ale w sesji quiz to nie powinno być widoczne, bo jesteśmy w "trybie immersji". Na screenie 3 breadcrumb jest zastąpiony session bar — tutaj jest niespójność. Trzeba zdecydować: albo session bar (screen 3) albo breadcrumb (screen 4), nie oba zamiennie.
- **Brak numeru pytania w widoku feedbacku** — na screenie 3 widzimy "Pytanie 7/25", ale na screenie 4 widać "Pytanie 42/120" co sugeruje inny kontekst. Spójność — jeśli to ta sama sesja, powinien być ten sam progress bar/counter.
- **"Zapisz do notatek" i "Zgłoś błąd"** — są z prawej strony jako oddzielne karty. Ok, ale po zaznaczeniu confidence ratingu student naturalnie patrzy w dół-prawo na "Następne pytanie". Te akcje z prawej mogą być ignorowane. Rozważ umieszczenie ich inline pod wyjaśnieniem, przed confidence ratingiem.
- **Brak "Następne pytanie" w polu widzenia** bez scrollowania — na tym screenie przycisk jest na samym dole. Na długim pytaniu z długim wyjaśnieniem student będzie musiał scrollować. Rozważ sticky bottom bar z "Następne pytanie" button — zawsze widoczny.

---

## Screen 7 & 2 — Statistics Dashboard

**Co jest git:**
- **Heatmap aktywności tygodniowej** — GitHub-style, gold tones, "Mniej → Więcej" legenda. Działa pięknie.
- **"Przewidywana gotowość do LDEK: 74%"** z zakresem pewności 68–80% — to jest killer feature wizualnie. Duża złota liczba, jasny label. Student od razu wie gdzie stoi.
- **Radar chart "Opanowanie dziedzin"** — zachowawcza, chirurgia, ortodoncja, pedodoncja. Gold fill + stroke. Czytelne.
- **Trend poprawności (30 dni)** — line chart z gold line. Clean.
- **Słabe ogniwa (Top 5)** — ranked list z % poprawności (red-tinted) + "Powtórz" buttons. Mega functional.
- Heading "Statystyki — Analiza postępów i predykcja wyniku końcowego" w DM Serif — elegancko.

**Co poprawić / dodać:**
- **Czas nauki (H)** — bar chart z dniami tygodnia. Kolumny wyglądają na placeholder (brak wypełnienia). W produkcji muszą być sage bars z dzisiejszym dniem w gold.
- **Radar chart ma za mało osi** — tylko 4 dziedziny (Zachowawcza, Chirurgia, Ortodoncja, Pedodoncja). Na LDEK jest znacznie więcej: protetyka, periodontologia, endodoncja, stomatologia dziecięca, radiologia, chirurgia stomatologiczna, ortodoncja, stomatologia zachowawcza, farmakologia, itd. Radar z 4 osiami wygląda jak kwadrat. Potrzeba minimum 6–8 osi żeby radar chart miał sens wizualnie i merytorycznie.
- **Brak "Czas do egzaminu"** — countdown do daty LDEK. Na dashboardzie statystyk to powinien być widoczny element. "Do LDEK jesień 2026: 147 dni" — motywuje i kontekstualizuje predicted readiness.
- **Brak porównania z innymi studentami** (anonymized percentile). "Jesteś lepszy od 73% użytkowników" — to potężny social proof i motywator. Oczywiście opcjonalny, ale warto mieć.
- **Brak filtra czasowego** na statystykach — "Ostatnie 7 dni / 30 dni / 90 dni / Wszystko". Teraz jest hardcoded na 30 dni. Student powinien móc przełączać.

---

## Screen 1 — User Profile Panel

**Co jest git:**
- Slide-out panel z prawej — nie blokuje całego UI, ciemne tło pod spodem. Eleganckie.
- Sekcje są logiczne: Subskrypcja → Ścieżka nauki → Cel dzienny → Powiadomienia → Wygląd → Osiągnięcia. Dokładnie jak w briefie.
- Pill "Aktywny" w zielonym przy subskrypcji — clean.
- Stepper +/- na cel dzienny — prosty, functional.
- Dark/Light toggle — jest.
- Achievement badges na dole — widać placeholder ikony.

**Co poprawić / dodać:**
- **Avatar wygląda jak clipart/cartoon** — w produkcji to musi być realne zdjęcie usera albo inicjały w kółku (jak Linear/Notion). Cartoon avatar zabija premium vibe.
- **"Postępy znajomych"** w powiadomieniach — ciekawy social feature, ale czy to jest MVP? Jeśli nie — wywalić z V1 żeby nie obiecywać czegoś czego nie ma.
- **Brak sekcji "Dane konta"** — email, zmiana hasła, usunięcie konta. GDPR wymaga opcji usunięcia.
- **Osiągnięcia — za mało widoczne.** Są na samym dole, trzeba scrollować. To jest gamification hook — powinno być bardziej wyeksponowane. Może osobna zakładka "Osiągnięcia" w sidebarze zamiast chowania w profilu?
- **Brak "Raport tygodniowy" w powiadomieniach** — w briefie był. To dobry retention hook (email z podsumowaniem tygodnia).

---

## Ocena systemowa — co brakuje globalnie

**1. Ekran "Moje przedmioty" (lista przedmiotów)**
Stitch wygenerował dashboard WEWNĄTRZ przedmiotu, ale brakuje ekranu o poziom wyżej — gdzie student widzi WSZYSTKIE swoje przedmioty danego roku. Grid/lista z: nazwa przedmiotu, overall progress, number of topics, last studied. To jest kluczowy nawigacyjny ekran.

**2. Streak & cel dzienny — dedykowany widok**
Jest w sidebarze jako pozycja nawigacji, ale Stitch nie wygenerował tego ekranu. Powinien zawierać: kalendarz z zaznaczonymi dniami aktywności, current streak visualization, cel dzienny progress ring (np. "15/25 pytań dziś"), history streakow.

**3. Onboarding / empty state**
Co widzi student który dopiero się zarejestrował i nie ma jeszcze żadnych danych? Puste wykresy, zerowe procenty — to demotywuje. Potrzeba empty states z CTAs: "Rozpocznij swoją pierwszą sesję", "Wybierz przedmioty", itd.

**4. Mobile responsiveness**
Wszystkie screeny są desktop-only. Na LDEK studenci będą się uczyć w tramwaju, między zajęciami, na dyżurze. Mobile layout jest kluczowy — sidebar zamienia się w hamburger, cards stackują się pionowo, question view jest full-screen.

**5. Loading states & micro-interactions**
Prototyp jest statyczny (co normalne dla Stitcha), ale w implementacji trzeba zaplanować: skeleton loaders na kartach, progress ring animation, smooth transitions między pytaniami (slide-left), confetti/checkmark animation na poprawną odpowiedź (subtelne, nie childish).

**6. Accessibility**
Brak widocznych focus states na elementach interaktywnych. Gold na ciemnym tle daje ok kontrast, ale tekst secondary w `rgba(255,255,255,0.4)` może nie przechodzić WCAG AA. Trzeba przetestować.

---

## Verdict

Stitch ogarął solidne **7.5/10** — co jak na AI prototype tool jest naprawdę dobry wynik. Kolorystyka jest wierna briefowi, layout jest sensowny, hierarchia informacji działa. Najważniejsze elementy (smart engine CTA, topic cards z statusami, confidence rating, feedback view z wyjaśnieniami, statystyki z predicted readiness) są na miejscu.

Główne luki to brakujące ekrany (lista przedmiotów, streak view, empty states), niespójności między sesjami (breadcrumb vs session bar), i detale produkcyjne (avatar, progress ring fill, mobile). Ale jako design foundation do dalszej iteracji w Figmie albo kodzie — jest z czego budować.

Chcesz żebym przygotował follow-up prompt do Stitcha na poprawki, czy wolisz żebym zaczął kodować któryś z tych ekranów w HTML?

## Human

najpierw poprawki dla skurwysyna w txt z feedbackiem zeby poprawił. I niech w sumie doda ekran wczesniejszy, czyli wybor przedmiotow

## Assistant

**Claude created `kurs-na-ldek-stitch-revisions.txt`**

```
REVISION BRIEF — "Kurs na LDEK" Learning Module
Follow-up corrections and additions. Apply ALL changes below to the existing design.

=================================================================
GLOBAL FIXES (apply across ALL screens)
=================================================================

1. AVATAR: Replace the cartoon/clipart avatar with a realistic photo placeholder or initials-in-circle (like Linear, Notion, Slack). The cartoon avatar destroys the premium feel. Use a 40px circle with the user's initials "MN" in DM Sans 600, background #274E34, text #C9A84C. No illustrations, no clipart, no cartoon faces.

2. SIDEBAR CONSISTENCY: The sidebar must look identical across all screens. Currently there are minor inconsistencies in spacing and label rendering between screens. Lock it down: same font sizes, same padding, same icon alignment everywhere.

3. FONTS — STRICT ENFORCEMENT: I see some labels that look like they might be system fonts or fallbacks. Every single piece of text must be:
   - Headings / titles: DM Serif Display, 400
   - Body / labels / buttons: DM Sans, 400/500/600
   - Numbers / stats / counters / timers: DM Mono or JetBrains Mono
   No exceptions. No Inter. No Poppins. No system defaults.

4. DASHED BLUE BORDERS: I see dashed cyan/teal selection borders around UI elements in multiple screens. These appear to be Stitch's own selection indicators. Remove ALL dashed borders from the final designs. They are not part of the UI.

=================================================================
SCREEN 1 — SUBJECT DASHBOARD (hub after selecting a subject)
=================================================================

FIX: Progress ring on "Opanowanie przedmiotu" card
- The ring is currently just an outline. Fill the arc proportionally (64% = ~230 degrees of arc filled). Gold (#C9A84C) fill on a dark muted track (rgba(255,255,255,0.08)). The percentage number sits centered inside the ring.

FIX: Add "Powtorka" mode to smart session segmented control
- Currently shows: Nauka | Egzamin
- Must show: Nauka | Egzamin | Powtorka
- "Powtorka" is the spaced repetition mode. It is a core feature, not optional.

FIX: "Nastepna powtorka" card — increase urgency when due
- When the value is "Dzisiaj!" or overdue, the card should have:
  - A warm amber/gold tinted background (subtle, e.g., rgba(201,168,76,0.08))
  - A pulsing gold dot (CSS animation, slow pulse)
  - Bold text instead of regular weight
- When the value is a future date ("za 3 dni"), keep it neutral as-is.

ADD: Quick search (Cmd+K) in top bar
- Between the breadcrumb and the right-side icons, add a search trigger:
  - Magnifying glass icon + "Szukaj..." placeholder text + "Ctrl+K" hint badge
  - Muted style: text-secondary, card-surface background, 8px radius, ~200px wide
  - On click it would open a modal overlay (just show the trigger, not the modal)

ADD: Completed topic state
- Topic cards with mastery > 90% should have:
  - A subtle green left border (3px, #4ADE80)
  - A small checkmark icon next to the percentage
  - CTA text changes to "Przejrzyj" (already done, good)

=================================================================
SCREEN 2 — ACTIVE QUESTION VIEW (mid-session quiz)
=================================================================

FIX: Add a thin progress bar under the session top bar
- Full width, 3px height
- Track: rgba(255,255,255,0.06)
- Fill: gold (#C9A84C), proportional to current question (e.g., 7/25 = 28% filled)
- This provides peripheral progress awareness without reading the "Pytanie 7/25" text.

FIX: Sidebar should auto-collapse during study sessions
- When entering a study session, the sidebar collapses to icon-only mode (64px wide) automatically.
- Rationale: maximum focus on the question. The sidebar is a distraction during timed sessions.
- User can manually expand it if needed by clicking the collapse toggle.

ADD: Difficulty badge next to question code
- Next to the "KOD: LDEK-2023-J-42" pill, add a difficulty pill:
  - "Latwe" — green tinted pill (#4ADE80 text, rgba(74,222,128,0.1) bg)
  - "Srednie" — gold tinted pill (#C9A84C text, rgba(201,168,76,0.1) bg)
  - "Trudne" — red tinted pill (#F87171 text, rgba(248,113,113,0.1) bg)
- Small, 10px DM Sans 600, 24px border-radius.

FIX: Bottom action links — increase visibility of "Dyskusja (12)"
- "Dyskusja (12)" is a community feature and a key differentiator. It should not be a muted text link.
- Change to: chat-bubble icon + "Dyskusja" label + count badge (gold circle with "12" in dark text, like a notification badge).
- Keep "Zglos blad" and "Zapisz na pozniej" as muted text links — those are secondary.

=================================================================
SCREEN 3 — QUESTION FEEDBACK VIEW (post-answer)
=================================================================

FIX: Session bar consistency
- This screen currently shows breadcrumb navigation (Rok 4 > Stomatologia zachowawcza > Wypelnienia kompozytowe) instead of the session top bar used in the active question view.
- Replace breadcrumb with the same session bar: topic pill + "Pytanie X/Y" + timer (if exam mode) + "Zakoncz sesje" button.
- We are still inside the session. The navigation context should not change between question and feedback.

FIX: "Nastepne pytanie" button — make it sticky
- Currently at the very bottom of the screen, below the fold on long explanations.
- Move to a sticky bottom bar (56px height, card-surface background, subtle top border).
- Contents: left side = "Pytanie 42/120" progress text, right side = "Nastepne pytanie" gold button with arrow-right icon.
- This ensures the student can always advance without scrolling.

FIX: Move "Zapisz do notatek" and "Zglos blad" inline
- Currently in a separate card column on the right side.
- Move them to an inline action row directly under the explanation text, before the "Powiazane zagadnienia" section.
- Format: icon + text link, horizontal row, spaced with 24px gap.
- This puts them in the natural reading flow instead of a sidebar column.

=================================================================
SCREEN 4 — STATISTICS DASHBOARD
=================================================================

FIX: "Czas nauki" bar chart — fill the bars
- Currently looks like empty placeholder. Bars should be filled:
  - Default days: sage (#367368) fill
  - Today / current day: gold (#C9A84C) fill
  - Y-axis: hours or minutes, DM Mono 11px, text-muted
  - X-axis: day abbreviations (Pon, Wt, Sr, Czw, Pt, Sob, Nd), current day in white/gold

FIX: Radar chart — add more axes
- Currently only 4 axes (Zachowawcza, Chirurgia, Ortodoncja, Pedodoncja).
- LDEK covers many more disciplines. Expand to minimum 8 axes:
  1. Stomatologia zachowawcza
  2. Chirurgia stomatologiczna
  3. Ortodoncja
  4. Pedodoncja (Stomatologia dziecieca)
  5. Protetyka
  6. Periodontologia
  7. Endodoncja
  8. Radiologia stomatologiczna
- Use abbreviated labels if needed (e.g., "Zachowawcza", "Chirurgia", "Protetyka", "Perio", "Endo", "Radio", "Orto", "Pedo").
- 8 axes will create a proper octagon shape instead of the current square.

ADD: Exam countdown
- Add a card in the stats hero row or as a featured element:
  - "Do LDEK jesien 2026" — label in DM Sans 13px, text-muted
  - "147 dni" — large number in DM Mono, 36px, gold
  - Thin progress bar showing how far through the prep period we are
  - This contextualizes the predicted readiness score.

ADD: Percentile comparison (anonymized)
- Below or next to the "Przewidywana gotowosc" card, add:
  - "Lepszy od 73% uzytkownikow" — DM Sans 14px, text-secondary
  - Small horizontal bar showing percentile position (gold marker on a gray track)
  - Label: "Na podstawie anonimowych danych uzytkownikow"
- This is optional/toggleable by the user, but shown by default.

ADD: Time range filter
- Top-right of the statistics view, add a segmented control:
  - 7 dni | 30 dni | 90 dni | Wszystko
  - Default selected: "30 dni" (gold text + underline)
  - Applies to: trend chart, activity heatmap, accuracy data, study time chart

=================================================================
SCREEN 5 — USER PROFILE PANEL
=================================================================

FIX: Avatar — same as global fix. Initials circle, not cartoon.

FIX: Add "Raport tygodniowy" toggle to notifications
- Currently shows: "Przypomnienie o powtorkach" (on), "Postepy znajomych" (off)
- Add third toggle: "Raport tygodniowy" — weekly email summary of progress
- Place it between the two existing toggles.

REMOVE: "Postepy znajomych" toggle
- This implies a social/friends feature that does not exist in V1.
- Remove it entirely to avoid promising something that is not built.
- Replace with "Raport tygodniowy" in its slot.

ADD: Account data section
- Above "Wyloguj sie" button, add a section:
  - Section header: "KONTO" (same letterspacing uppercase style)
  - "Zmien haslo" — text link, text-secondary
  - "Usun konto" — text link, error red (#F87171), with a warning note:
    "Tej operacji nie mozna cofnac. Wszystkie dane zostana trwale usuniete."

=================================================================
NEW SCREEN — SUBJECT SELECTION (before entering a subject)
=================================================================

This is the screen ABOVE the subject dashboard. The student has selected their year (Rok 4) and now sees all available subjects for that year. This screen is accessed via "Moje przedmioty" in the sidebar.

TOP BAR:
- Breadcrumb: "Rok 4" (single level, no deeper)
- Right side: same as other screens (search trigger, streak, notifications, avatar)

PAGE HEADER:
- Heading: "Moje przedmioty" — DM Serif Display, 28px, white
- Subtitle: "Rok 4 · Stomatologia" — DM Sans 15px, text-secondary
- Right side of header: view toggle (grid icon / list icon) + sort dropdown ("Sortuj: Alfabet / Postep / Ostatnia aktywnosc")

OVERALL PROGRESS BAR (full-width card, above the grid):
- "Postep ogolny Roku 4" — label
- Large horizontal progress bar, segmented by subject (each subject gets a proportional segment, color-coded by mastery)
- Overall percentage on the right: e.g., "47% opanowania"
- Below: "X / Y pytan rozwiazanych lacznie" in DM Mono, text-muted

SUBJECT CARDS (grid, 3 columns on desktop, 2 on tablet, 1 on mobile):

Each card contains:
- Subject name: DM Sans 17px, weight 600, white (e.g., "Stomatologia zachowawcza")
- Topic count: "12 tematow" — DM Sans 13px, text-muted
- Question count: "510 pytan" — DM Sans 13px, text-muted
- Progress bar: thin (4px), color-coded same as topic cards (red/gold/green based on mastery %)
- Mastery percentage: DM Mono, right-aligned (e.g., "64%")
- Last studied: "Ostatnio: wczoraj" or "Ostatnio: 5 dni temu" — DM Sans 12px, text-muted
- Spaced repetition indicator: if any topics within this subject are due for review, show a small pill: repeat-icon + "3 tematy do powtorki" in gold
- CTA: "Otworz" or "Kontynuuj" — text link with arrow-right icon, sage on hover

Subjects to show in the mockup (realistic LDEK curriculum):
  1. Stomatologia zachowawcza z endodoncja — 64%, 510 pytan
  2. Chirurgia stomatologiczna — 41%, 320 pytan
  3. Protetyka stomatologiczna — 55%, 480 pytan
  4. Ortodoncja — 28%, 290 pytan
  5. Stomatologia dziecieca — 72%, 210 pytan
  6. Periodontologia — 38%, 340 pytan
  7. Radiologia stomatologiczna — 83%, 180 pytan
  8. Farmakologia stomatologiczna — 19%, 170 pytan

Card states:
- Not started (0%): muted, CTA = "Rozpocznij"
- In progress: normal, CTA = "Kontynuuj"
- High mastery (>80%): subtle green left border, CTA = "Przejrzyj"
- Has due reviews: gold pill badge visible

BOTTOM — Smart study CTA (same style as subject dashboard):
- "Inteligentna sesja — wszystkie przedmioty" — a gold-bordered card that launches a cross-subject adaptive session mixing questions from all subjects weighted by weakness.
- Subtitle: "Algorytm wybierze pytania z roznych przedmiotow na podstawie Twoich najslabszych obszarow"
- CTA: "Rozpocznij mieszana sesje" — gold button

=================================================================
WHAT NOT TO CHANGE (these are good, keep them)
=================================================================

- Color palette and overall dark aesthetic — perfect, do not lighten
- Sidebar navigation structure and items — correct
- Topic cards layout and information density on subject dashboard — well done
- Smart session CTA design and inline configuration — keep as-is (just add Powtorka mode)
- Feedback view explanation card with bold terms and gold callout box — excellent
- Confidence rating three-button design with color tints — keep
- Statistics heatmap design and "Przewidywana gotowosc" card — keep, just add the fixes above
- "Slabe ogniwa (Top 5)" list with Powtorz buttons — perfect
- "Kurs na LDEK" branding and tagline placement in sidebar — keep
- Session top bar design (topic pill + question counter + timer) — keep, just apply consistently
- Code/session badge on questions (e.g., "LDEK-2023-J-42") — keep, great detail

=================================================================
SCREENS TO REGENERATE
=================================================================

1. NEW: Subject Selection screen ("Moje przedmioty" — grid of all subjects for the year)
2. REVISED: Subject Dashboard (progress ring fix, Powtorka mode, search trigger, urgency on due card)
3. REVISED: Active Question View (progress bar, collapsed sidebar, difficulty badge, Dyskusja visibility)
4. REVISED: Feedback View (session bar consistency, sticky bottom nav, inline actions)
5. REVISED: Statistics Dashboard (filled bar chart, 8-axis radar, countdown, percentile, time filter)
6. REVISED: User Profile Panel (initials avatar, account section, fixed notifications)

All screens in dark mode. Same color system. Same fonts. No emoji. No cartoon avatars. No decorative filler. No dashed selection borders.

```

**Claude shared: kurs-na-ldek-stitch-revisions.txt**

_[Artifact: kurs-na-ldek-stitch-revisions]_

Gotowe. Prompt jest zbudowany w formacie, który Stitch powinien dobrze przetrawić — sekcje per-screen z jasnymi dyrektywami FIX / ADD / REMOVE, plus osobna sekcja "WHAT NOT TO CHANGE" żeby nie zepsuł tego co już działa.

Kluczowe rzeczy które wrzuciłem:

**Nowy ekran "Moje przedmioty"** — pełna specyfikacja z realistycznym curriculum LDEK (8 przedmiotów z konkretnymi liczbami pytań i procentami), overall progress bar segmentowany per przedmiot, karty z review indicators, i cross-subject smart session CTA na dole.

**Najostrzejsze fixy** — te dashed cyan borders Stitcha (selection indicators które wyciekły do designu), cartoon avatar zamieniony na inicjały, brak trybu Powtórka w sesji, niespójność breadcrumb vs session bar między ekranami pytania i feedbacku, sticky "Następne pytanie" żeby nie ginęło pod foldem.

**Usunięcie "Postępy znajomych"** — bo to obiecuje feature którego nie ma w V1. Zastąpione "Raportem tygodniowym" który jest realny do implementacji.

Wklej cały plik do Stitcha jako kontynuację poprzedniego prompta. Jak wygeneruje — wyślij screeny, ocenimy drugą iterację.

## Human

jak to wygląda teraz? czy mamy już kompletną architekturę rozwiązania? Dodałbym jeszcze 1) Gamifikację i leaderboardy ale w eleganckim stylu 2) ekran feedbackowy po każdej sesji, w sensie jak to wygląda, jak to poszło, ile%, mocne/słabe punkty  jak się rozwija nasz wykres radarowy - na wzór valkyrii. co mieliśmy

[attachment: Zrzut ekranu 2026-04-5 o 22.54.10.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.53.41.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.53.23.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.53.51.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.53.31.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.53.18.png]

[attachment: Zrzut ekranu 2026-04-5 o 22.53.08.png]

## Assistant

Okej, lecę z oceną drugiej iteracji, a potem przygotuję Ci kolejny prompt z gamifikacją, leaderboardami i session summary.

---

## Ocena iteracji #2

### Screen 7 — Moje przedmioty (NOWY)

To jest najlepszy screen z całego seta. Stitch tu naprawdę dowozi:

**Co jest git:**
- "Postęp ogólny Roku 4" — segmentowany progress bar z trzema kategoriami (Opanowane / Powtórki / Do nauki) z legendą. To jest informacyjnie gęste ale czytelne. 8 450 / 18 000 pytań w DM Mono — premium.
- Subject cards z ikonami per dziedzina (ząb dla zachowawczej, gwiazdka dla chirurgii, proteza dla protetyki) — fajny touch, dodaje rozróżnialność wizualną.
- Stany kart działają: "Kontynuuj" / "Otwórz" / "Powtórka" pill. Kolory progress barów (green/gold/red) są spójne z resztą systemu.
- Grid/list toggle + "Sortuj: Ostatnio otwarte" dropdown — jest.
- Top nav tabs "Materiały / Egzaminy" — ciekawy dodatek, którego nie było w briefie. To sugeruje że Stitch sam wykminił podział na materiały do nauki vs arkusze egzaminacyjne. Warto to zachować.
- Avatar MN w kółku — poprawiony, bez clipartu. Na dole sidebar "Marek Nowak, Lekarz Stażysta" — czysto.
- "Nowa Sesja" button w sidebarze — złoty, prominent. Dobry shortcut.
- "Pomoc" link na dole sidebaru — nie było w briefie, ale przydatny.

**Co poprawić:**
- **Dashed borders nadal widoczne** — Stitch dalej renderuje swoje selection indicators. To kosmetyka narzędzia, nie design, ale warto wspomnieć żeby w finalnym renderze je wyłączył.
- **Ikony na kartach przedmiotów** — są filled/złote zamiast monoline. W design systemie mamy "monoline, 1.5px stroke, no fill". Te ikony wyglądają jak emoji-like glify. Powinny być outline w stylu Lucide.
- **Brak "Inteligentna sesja — wszystkie przedmioty"** CTA na dole gridu — było w briefie jako cross-subject adaptive session. "Nowa Sesja" w sidebarze to nie to samo — tamto powinno być featured card pod gridem, wyjaśniające że algorytm mixuje pytania z różnych przedmiotów wg słabości.
- **Trzeci slot w trzecim rzędzie** — jest pusty z ikonką "+" co sugeruje "dodaj przedmiot". To nie ma sensu bo przedmioty są zdefiniowane przez curriculum, student ich nie dodaje. Wywalić albo zamienić na placeholder "Wkrótce: Medycyna ratunkowa" czy coś.

---

### Screen 6 — Subject Dashboard (revised)

**Poprawione zgodnie z briefem:**
- Progress ring na "Opanowanie przedmiotu" — teraz ma gold fill arc z "64" w środku. Działa.
- Tryb "Powtórka" dodany do segmented control — Nauka / Egzamin / Powtórka. Jest.
- Quick search "Szukaj... Ctrl+K" w top barze — jest, wygląda clean.
- "Następna powtórka: Dzisiaj!" — karta ma teraz cieplejszy tint i pulsujący gold dot. Widoczna urgency.
- Topic card "Metody izolacji pola" (95%) — ma green left border i checkmark. Stan ukończony działa.
- Avatar MN w kółku zamiast cartoon — poprawiony.

**Drobne uwagi:**
- Duplikacja avatara — w top-right jest kółko MN, ale w sidebarze też jest MN z full name. Na dashboardzie to ok (sidebar expanded), ale trzeba upewnić się że collapsed sidebar nie pokazuje dwóch MN naraz.

---

### Screen 2 & 3 — Active Question View (revised)

**Poprawione:**
- Sidebar auto-collapsed do ikon — działa, 64px wide, ikony-only. Dużo więcej przestrzeni na pytanie.
- Thin gold progress bar pod session top barem — widoczny na screenie 2, proporcjonalny fill. 
- "Dyskusja" z gold badge "12" — widoczna, wyróżniona. 
- Difficulty badge "Średnie" obok kodu pytania "LDEK-2023-J-42" — złoty pill, jest. 
- Logo "K" w collapsed sidebarze zamiast full "Kurs na LDEK" — good detail.

**Drobne:**
- Na screenie 2 nadal widać dashed borders na sidebarze — artefakt Stitcha, nie design.
- Dot indicators na dole (zielone/czerwone/gold) sugerujące answered/wrong/current — fajny detail, zachować.

---

### Screen 1 — Feedback View (revised)

**Poprawione:**
- Session bar na górze zamiast breadcrumba — "Wypełnienia kompozytowe" pill + "Pytanie 42/120" + timer + "Zakończ sesję". Spójne z question view.
- Sticky bottom bar — "Pytanie 42/120" z progress bar po lewej, "Następne pytanie →" gold button po prawej. Zawsze widoczny.
- "Zapisz do notatek" i "Zgłoś błąd" przeniesione inline pod wyjaśnienie — w naturalnym reading flow. 

**Uwaga:**
- Confidence rating ("Jak dobrze znałeś odpowiedź?") — przyciski straciły color tints z poprzedniej iteracji. Teraz wszystkie trzy są w tym samym ciemnym tonie z szarymi ikonkami. W poprzedniej wersji miały red/gold/green tint co pomagało w szybkim wyborze. Przywrócić kolorystyczne rozróżnienie.

---

### Screen 5 — Statistics (revised)

**Poprawione:**
- Radar chart ma teraz 8 osi — ZACH, CHIR, ORTO, PEDO, PROTET, PERIO, ENDO, RADIO. Octagon shape. 
- "Do LDEK jesień 2026: 147 dni" — duża złota liczba z progress bar "Postęp przygotowań 42%". Killer feature.
- "Lepszy od 73% użytkowników" — percentile pod predicted readiness. Jest.
- Time range filter "7 DNI / 30 DNI / 90 DNI / WSZYSTKO" — top-right, segmented control.
- "Czas nauki (godziny)" — bar chart z dniami tygodnia, osie Y w godzinach. Bary nadal wyglądają na lekko placeholder'owe ale struktura jest.

**Uwaga:**
- Brak trend poprawności (30 dni) line chart — był w poprzedniej iteracji, teraz go nie widzę. Albo jest poniżej fold'a, albo Stitch go wyciął. Powinien wrócić.

---

### Screen 4 — User Profile (revised)

**Poprawione:**
- Avatar MN w kółku — zielone tło, złote inicjały. Clean.
- "Raport tygodniowy" zamiast "Postępy znajomych" — zmienione zgodnie z briefem.
- Reszta bez zmian, struktura taka sama.

**Brakuje:**
- Sekcja "Konto" z "Zmień hasło" i "Usuń konto" — nie została dodana. Stitch to pominął. W następnym promptcie trzeba to powtórzyć.

---

## Podsumowanie architektury

Mamy teraz **kompletny core flow**:

1. Moje przedmioty (wybór przedmiotu) → 
2. Subject Dashboard (hub tematu) → 
3. Smart Session Config → Active Question → 
4. Feedback + Confidence Rating → 
5. Loop do następnego pytania → 
6. (brak) Session Summary → 
7. Statystyki (analytics) 
8. User Profile

Brakujące elementy które chcesz dodać to dokładnie te dwa brakujące ogniwa:

**A) Session Summary (post-session debrief)** — ekran podsumowujący sesję po jej zakończeniu. Zamiast "klik i wracasz do dashboardu" student dostaje pełen breakdown: ile % poprawnych, czas, które tematy poszły dobrze a które źle, jak się zmienił radar, porównanie z poprzednimi sesjami. To jest ten "Valkyria feel" — dane jako nagroda za wysiłek.

**B) Gamifikacja & Leaderboard** — elegancki, nie dziecięcy. Rankingi, XP, poziomy, achievements z kontekstem medycznym.

Lecę z promptem.

**Claude created `kurs-na-ldek-stitch-v3-gamification.txt`**

```
REVISION BRIEF #3 — "Kurs na LDEK" Learning Module
New screens + minor fixes from iteration 2. Apply ALL changes below.

=================================================================
MINOR FIXES FROM ITERATION 2 (apply first)
=================================================================

1. DASHED BORDERS: Still visible on multiple screens. These are Stitch selection indicators, NOT part of the design. Remove ALL dashed cyan/teal borders from every screen. Final renders must be clean.

2. SUBJECT CARD ICONS (Moje przedmioty screen): The icons on subject cards (tooth, star, denture, etc.) are currently filled/golden glyphs. They must be monoline outline icons — 1.5px stroke, no fill, rgba(255,255,255,0.5) default color. Same style as sidebar navigation icons. Keep the icons thematically appropriate per subject but render them as outlines.

3. CONFIDENCE RATING BUTTONS (Feedback View): The three buttons ("Nie wiedzialem", "Troche wiedzialem", "Wiedzialem na pewno") lost their color tints from iteration 1. Restore:
   - "Nie wiedzialem" — red tint: rgba(248,113,113,0.08) background, #F87171 icon/dot
   - "Troche wiedzialem" — gold tint: rgba(201,168,76,0.08) background, #C9A84C icon/dot
   - "Wiedzialem na pewno" — green tint: rgba(74,222,128,0.08) background, #4ADE80 icon/dot

4. EMPTY "+" CARD (Moje przedmioty screen, bottom-right): Remove the empty card with "+" icon. Students do not add subjects — these are defined by the curriculum. Replace with nothing (let the grid end naturally) or a subtle "Wiecej przedmiotow wkrotce" muted placeholder if the row needs filling.

5. USER PROFILE — MISSING ACCOUNT SECTION: Add below "Wyglad" section, above "Osiagniecia":
   Section header: "KONTO" (same uppercase letterspaced style)
   - "Zmien haslo" — text link, text-secondary, lock icon
   - "Usun konto" — text link, #F87171 (error red), trash icon
   - Below "Usun konto": small muted text "Tej operacji nie mozna cofnac"

6. TREND POPRAWNOSCI (30 DNI) — LINE CHART MISSING from Statistics screen. It was present in iteration 1 but disappeared in iteration 2. Restore it. Gold line, gold area fill at 10% opacity. Place it below the radar chart, same width.

7. CROSS-SUBJECT SMART SESSION CTA (Moje przedmioty screen): Add a full-width gold-bordered card below the subject grid:
   - Heading: "Inteligentna sesja — wszystkie przedmioty" — DM Serif Display, 18px
   - Subtitle: "Algorytm wybierze pytania z roznych przedmiotow na podstawie Twoich najslabszych obszarow" — DM Sans 14px, text-secondary
   - CTA: "Rozpocznij mieszana sesje" — gold button, right-aligned
   - This is different from "Nowa Sesja" in the sidebar. This is a cross-subject adaptive session.

=================================================================
NEW SCREEN — SESSION SUMMARY (post-session debrief)
=================================================================

This screen appears after the student finishes a study session (clicks "Zakoncz sesje" or completes all questions). It is the reward screen — the payoff for effort. It must feel satisfying, data-rich, and motivating. Think: Strava post-run summary meets medical exam analytics.

LAYOUT: Full-width main content area (sidebar can be expanded or collapsed, student's choice). No session top bar — we are OUT of the session now.

TOP BAR:
- Breadcrumb: Rok 4 / Stomatologia zachowawcza / Podsumowanie sesji
- Right side: standard (streak, notifications, avatar)

-----------------------------------------------------------------
SECTION 1: SESSION HERO (celebratory but clinical)
-----------------------------------------------------------------

Full-width card, subtle gold top border (3px).

Left side:
- "Sesja zakonczona" — DM Serif Display, 24px, white
- Session metadata row (DM Sans 13px, text-muted):
  "Stomatologia zachowawcza · Tryb: Nauka · 25 pytan · 18 min 42 s"

Center — BIG SCORE:
- Circular progress ring, large (120px diameter)
- Percentage inside: e.g., "76%" in DM Mono, 40px, gold
- Label below ring: "Poprawnych odpowiedzi" — DM Sans 14px, text-secondary
- Ring color: gold fill on dark track
- Below ring: comparison with previous session:
  "Poprzednia sesja: 68% (+8%)" — small text, green arrow-up if improved, red arrow-down if declined

Right side — quick stats column (stacked vertically):
- "Czas: 18 min 42 s" — clock icon + DM Mono
- "Sredni czas/pytanie: 44 s" — timer icon + DM Mono
- "Seria bez bledu: 7" — flame icon + DM Mono, gold if it's a personal best
- "Nowe pytania: 12" — sparkle icon + DM Mono
- "Powtorki: 13" — repeat icon + DM Mono

-----------------------------------------------------------------
SECTION 2: ANSWER BREAKDOWN (per-question results)
-----------------------------------------------------------------

Horizontal bar or strip showing all 25 questions as small squares/dots:
- Green square = correct
- Red square = incorrect
- Gold outline square = correct but marked "Nie wiedzialem" (lucky guess — flagged for review)

This gives an instant visual pattern of the session. Clusters of red = weak areas.

Below the strip, expandable details:
- Clicking a square scrolls to that question's mini-summary (question text truncated to 1 line + your answer + correct answer + topic tag)
- Or show a compact table:
  | # | Temat | Twoja odp. | Poprawna | Czas | Pewnosc |
  Correct rows: subtle green left border
  Incorrect rows: subtle red left border
  Rows where confidence was "Nie wiedzialem" but answer correct: gold left border (lucky guess)

Toggle: "Pokaz tylko bledne" filter button — filters to only incorrect answers for focused review.

-----------------------------------------------------------------
SECTION 3: TOPIC PERFORMANCE (how did each topic within the subject go)
-----------------------------------------------------------------

Horizontal bar chart or breakdown cards:
- Each topic covered in this session gets a row:
  - Topic name (e.g., "Wypelnienia kompozytowe")
  - Mini bar: X correct / Y total (e.g., "4/5" with green fill, or "1/4" with mostly red fill)
  - Percentage
  - Trend arrow vs. historical accuracy on this topic

Sorted by accuracy ascending (worst topics first — actionable).

-----------------------------------------------------------------
SECTION 4: RADAR EVOLUTION (the Valkyria feel)
-----------------------------------------------------------------

This is the emotional centerpiece. Two overlaid radar charts:

BEFORE radar (muted, dashed line, rgba(255,255,255,0.15)):
- Shows the student's mastery across all 8 subject areas BEFORE this session

AFTER radar (solid gold line, gold fill at 15% opacity):
- Shows mastery AFTER this session, incorporating the new results

The visual should clearly show where the radar expanded (improvement) and where it stayed the same. Even small improvements become visible and satisfying.

Chart specs:
- 8 axes: ZACH, CHIR, ORTO, PEDO, PROTET, PERIO, ENDO, RADIO (same as Statistics screen)
- Axis labels in DM Sans 11px
- "Przed sesja" / "Po sesji" legend, small, top-right of chart
- If the session only covered one subject, the expansion will be visible on that one axis — that's fine. It still looks rewarding.

Below the radar:
- "+2.3% Stomatologia zachowawcza" — the specific delta for the session's subject, gold text, with up-arrow icon
- "Ogolne opanowanie: 47% → 48.2%" — overall mastery change

-----------------------------------------------------------------
SECTION 5: RECOMMENDATIONS & NEXT STEPS
-----------------------------------------------------------------

Card with brain/lightbulb icon:
- Heading: "Co dalej?" — DM Serif Display, 18px
- AI-generated recommendations based on session results:
  - "Powtorz: Wypelnienia kompozytowe — 1/4 poprawnych, wymaga pracy" — repeat icon, red-tinted
  - "Mocna strona: Materialy glass-jonomerowe — 5/5 poprawnych" — checkmark icon, green-tinted
  - "Zaplanowano powtorke za 3 dni na podstawie Twojego wyniku" — calendar icon, text-secondary

Action buttons row:
- "Rozpocznij kolejna sesje" — gold button, primary CTA
- "Powtorz bledne pytania (6)" — sage outline button, secondary CTA
- "Wroc do przedmiotu" — text link, muted

-----------------------------------------------------------------
SECTION 6: XP & STREAK UPDATE (bridge to gamification)
-----------------------------------------------------------------

Small card at the bottom or floating notification-style:
- "+125 XP za te sesje" — DM Mono, gold
- "Streak: 14 → 15 dni" — flame icon, gold, with micro-animation suggestion
- If a badge was earned: "Nowe osiagniecie: Seria 15 dni!" — badge icon + name
- This section is the hook into the gamification system (detailed in the next section).

=================================================================
NEW SCREEN — GAMIFICATION & LEADERBOARD
=================================================================

Accessible via "Streak i cel dzienny" in the sidebar, or expanded into its own dedicated view. This is NOT childish gamification — it is elegant, clinical, competitive. Think: chess.com ranking system meets medical residency milestones.

TOP BAR:
- Breadcrumb: Rok 4 / Osiagniecia i ranking
- Right side: standard

-----------------------------------------------------------------
SECTION 1: PLAYER CARD (personal stats hero)
-----------------------------------------------------------------

Full-width card, gold accent border.

Left column:
- User avatar (MN initials circle, 64px)
- Name: "Marek Nowak" — DM Serif Display, 20px
- Title/rank: "Rezydent III stopnia" — DM Sans 14px, gold (rank title based on XP tier)
- XP bar: thin progress bar showing XP toward next rank
  - "2,450 / 3,000 XP do nastepnego poziomu" — DM Sans 12px, text-muted
  - Bar fill: gold gradient

Center column — key lifetime stats (DM Mono):
- "12,340 pytan rozwiazanych" — total questions answered
- "78.4% srednia trafnosc" — lifetime accuracy
- "15 dni streak" — current streak with flame icon
- "47h 23m laczny czas nauki" — total study time

Right column:
- Current rank badge — large, elegant, centered
  - Visual: a shield/crest shape, monoline, gold stroke, with rank number or Roman numeral inside
  - Rank name below: "Rezydent III"

RANK TIERS (show as a horizontal progression below the player card):
  Tier 1: Praktykant (0–500 XP) — bronze tint
  Tier 2: Asystent (500–1500 XP) — silver tint
  Tier 3: Rezydent I (1500–3000 XP) — gold tint
  Tier 4: Rezydent II (3000–5000 XP) — gold tint, double border
  Tier 5: Rezydent III (5000–8000 XP) — gold tint, triple detail
  Tier 6: Specjalista (8000–12000 XP) — platinum/white-gold tint
  Tier 7: Mistrz LDEK (12000+ XP) — diamond/iridescent accent

Show all tiers as a horizontal track with the current position highlighted. Past tiers = filled, future = muted outline. This gives a sense of progression journey.

XP EARNING RULES (shown as a small collapsible "Jak zdobywac XP?" section):
  - Poprawna odpowiedz: +5 XP
  - Poprawna odpowiedz na trudne pytanie: +10 XP
  - Seria 5 poprawnych z rzedu: +15 XP bonus
  - Ukonczenie sesji (min. 10 pytan): +20 XP
  - Codzienna aktywnosc (streak): +10 XP/dzien
  - Powtorka w terminie (spaced repetition): +8 XP

-----------------------------------------------------------------
SECTION 2: LEADERBOARD
-----------------------------------------------------------------

Card with table layout:

Header row: "Ranking — Stomatologia, Rok 4" — DM Serif Display, 18px
Subtitle: "Ostatnie 30 dni" — with time filter pills (7 dni | 30 dni | Wszystko)
Secondary filter: "Moj rok" | "Cala Polska" toggle

Leaderboard table columns:
| Pozycja | Uzytkownik | Poziom | XP (okres) | Trafnosc | Streak |

Top 3 highlighted:
  #1 — gold row tint, small trophy/crown icon
  #2 — silver row tint
  #3 — bronze row tint

Current user's row — always visible, highlighted with gold left border:
  If in top 20: shown in place
  If below top 20: pinned at bottom of visible list with "..." separator and their actual position

Privacy: Usernames can be real names or anonymized ("Student_847"). User chooses in settings. Show initials avatar circles next to names.

Rows show:
  - Position number (DM Mono, 16px)
  - Initials circle (24px) + display name (DM Sans 14px)
  - Rank badge mini icon (tiny version of their tier crest)
  - XP earned in selected period (DM Mono, gold if top 3)
  - Accuracy % (color-coded: green >75%, gold 50-75%, red <50%)
  - Streak days with mini flame icon

Hover on a row: subtle highlight, no click action (privacy — no viewing other people's profiles).

-----------------------------------------------------------------
SECTION 3: ACHIEVEMENTS GRID
-----------------------------------------------------------------

Section heading: "Osiagniecia" — DM Serif Display, 20px
Subtitle: "12 / 32 odblokowanych" — DM Sans 14px, text-muted

Grid: 4 columns, cards for each achievement.

Each achievement card:
  - Icon: monoline, centered, 32px (medical/academic themed)
  - Title: DM Sans 14px, weight 600 (e.g., "Nocny Maratonczyk")
  - Description: DM Sans 12px, text-muted (e.g., "Rozwiaz 50 pytan po 22:00")
  - Progress bar (if partially complete): e.g., "34/50 pytan" with thin bar

States:
  UNLOCKED: full opacity, gold icon color, subtle gold border glow
  IN PROGRESS: full opacity, muted icon, progress bar visible
  LOCKED: 40% opacity, lock icon overlay, description hidden ("???")

Achievement categories (use these in the mockup — all medically themed, no childish names):

Study Milestones:
  - "Pierwsza sesja" — Complete your first study session
  - "Setka" — Answer 100 questions
  - "Tysiac pytan" — Answer 1,000 questions
  - "Maraton" — Answer 100 questions in a single day
  - "Nocny Maratonczyk" — Answer 50 questions after 22:00

Accuracy:
  - "Perfekcyjna sesja" — Score 100% on a session of 25+ questions
  - "Snajper" — Maintain 90%+ accuracy over 7 consecutive days
  - "Mistrz trudnych" — Answer 50 hard-difficulty questions correctly

Consistency:
  - "Tygodniowy rytm" — 7-day streak
  - "Miesieczna dyscyplina" — 30-day streak
  - "Kwartalna konsekwencja" — 90-day streak

Mastery:
  - "Ekspert zachowawczej" — Reach 90% mastery in Stomatologia zachowawcza
  - "Wszechstronny" — Reach 50% mastery in all 8 subjects
  - "Gotowy na LDEK" — Reach 80% predicted exam readiness

Special:
  - "Pomocna dlon" — Participate in 10 question discussions
  - "Odkrywca bledow" — Report 5 verified question errors
  - "Wczesny ptak" — Study before 6:00 AM

-----------------------------------------------------------------
SECTION 4: DAILY/WEEKLY CHALLENGES (rotating goals)
-----------------------------------------------------------------

Small card section, 2-3 active challenges at a time:

Each challenge card:
  - Challenge name: "Wyzwanie dnia: Periodontologia" — DM Sans 14px, weight 600
  - Description: "Odpowiedz na 15 pytan z periodontologii z >70% trafnoscia" — DM Sans 13px, text-muted
  - Progress: "8/15 pytan · 75% trafnosc" — DM Mono
  - Reward: "+50 XP" — gold pill
  - Time remaining: "Pozostalo: 6h 23m" — DM Mono, text-muted
  - Progress bar: proportional fill

Challenge types:
  - Daily: resets every 24h, focused on a specific subject or question count
  - Weekly: larger goals, reset every Monday
  - Special event: tied to exam dates ("Tydzien przed LDEK: 50 pytan dziennie")

=================================================================
SCREENS TO GENERATE
=================================================================

1. NEW: Session Summary (post-session debrief with score hero, answer breakdown, topic performance, radar evolution before/after, recommendations, XP update)
2. NEW: Gamification & Leaderboard (player card with rank, XP progression, leaderboard table, achievements grid, daily challenges)
3. REVISED: Moje przedmioty (fix icons to monoline, remove "+" card, add cross-subject session CTA)
4. REVISED: Feedback View (restore confidence rating color tints)
5. REVISED: Statistics (restore trend line chart)
6. REVISED: User Profile (add Konto section with password change and account deletion)

All screens: dark mode, same color system, same fonts, NO emoji, NO dashed selection borders, NO cartoon avatars, NO decorative filler. Premium, clinical, data-rich.

```

**Claude shared: kurs-na-ldek-stitch-v3-gamification.txt**

_[Artifact: kurs-na-ldek-stitch-v3-gamification]_

Gotowe. Rozbijmy co tam siedzi:

**Session Summary** — to jest ten "Valkyria feel" o który pytałeś. Sześć sekcji: hero ze score ringiem i porównaniem z poprzednią sesją, answer breakdown jako strip kolorowych kwadratów (zielony/czerwony/złoty za "zgadłem ale nie wiedziałem"), topic performance posortowane od najgorszych, **radar evolution z dwoma nałożonymi wykresami (before/after)** — dashed muted linia jako "przed sesją", solid gold jako "po sesji". Nawet minimalny przyrost na jednej osi będzie widoczny i satysfakcjonujący. Na końcu rekomendacje AI ("Co dalej?") i XP hook prowadzący do gamifikacji.

**Gamifikacja** — zbudowana na systemie rangowym z medycznym flavorem: Praktykant → Asystent → Rezydent I/II/III → Specjalista → Mistrz LDEK. Żadnych gwiazdek ani koronek — tarcze/cresty, monolinowe, kliniczne. XP za poprawne odpowiedzi, streaki, powtórki w terminie, ukończenie sesji. Leaderboard z filtrami "Mój rok" / "Cała Polska" i privacy (anonimowe nazwy opcjonalnie). Achievements tematycznie medyczne — "Nocny Maratończyk", "Snajper", "Ekspert zachowawczej", "Odkrywca błędów". Plus daily/weekly challenges jako retention hook.

Kluczowe — cały system jest **elegancki, nie dziecięcy**. Żadnego confetti, żadnych cartoon trofeum, żadnych "SUPER!!!" z trzema wykrzyknikami. Dane jako nagroda, progresja jako motywacja, porównanie z innymi jako competitive drive. Tak jak chess.com albo Strava — dorosła gamifikacja.

## Human

dobra, to teraz przejdźmy dalej - stack technologiczny. żeby osiągnąć taką platformę - czego musimy użyć i jak? Przypominam, że lwią część roboty odwalisz Ty w Cursorze, więc stack technologiczny i biblioteki muszą być jasno zrobione, dobrze pomapowane etc XD Animacje też muszą ładnie chodzić

## Assistant

Okej, to jest kluczowa decyzja architektoniczna — od tego zależy czy za 3 miesiące będziesz miał działający produkt czy spaghetti code. Przemyślę to od zera, biorąc pod uwagę że Cursor (Claude) będzie Twoim głównym programistą, więc stack musi być **mega dobrze udokumentowany, popularny w training data, i prosty w mapowaniu**.

Zanim dam Ci gotową odpowiedź, muszę ustalić kilka rzeczy:

**Claude showed a window (ask_user_input_v0)**

```json
{
  "questions": [
    {
      "question": "Jak wygląda Twoja baza pytań teraz? Skąd bierzesz content?",
      "options": [
        "Mam pytania w Excelu/CSV",
        "Mam bazę w jakimś systemie (jaki?)",
        "Jeszcze nie mam bazy pytań",
        "Mam pytania ale w innym formacie"
      ],
      "type": "single_select"
    },
    {
      "question": "Płatności — jak chcesz pobierać 249 PLN/mies?",
      "options": [
        "Stripe (karty, międzynarodowo)",
        "Przelewy24 / PayU (polski rynek)",
        "Jeszcze nie wiem",
        "Mam już coś ustawionego"
      ],
      "type": "single_select"
    },
    {
      "question": "Ile wiesz o React / Next.js / TypeScript? (bo to będzie core frontendu)",
      "options": [
        "Zero, ale Cursor ogarnie",
        "Podstawy, rozumiem komponenty",
        "Ogarniam średnio",
        "Znam dobrze"
      ],
      "type": "single_select"
    }
  ]
}
```

Te trzy odpowiedzi pozwolą mi dopasować stack do Twojej realnej sytuacji — bo inna rekomendacja będzie jeśli masz 2500 pytań w Excelu a inna jeśli zaczynasz od zera, inna jeśli znasz Reacta a inna jeśli Cursor ma lecieć w ciemno.

## Human

Q: Jak wygląda Twoja baza pytań teraz? Skąd bierzesz content?
A: .ts - wzór pytania:    topic: 'S1-BIO'   },   {     id: 'egz24-024',     text: 'Wskaż zdanie NIEPRAWDZIWE dotyczące łańcucha oddechowego (ETC):',     options: [       { id: 'a', text: 'Zadaniem ETC jest odebranie protonów i elektronów z utlenionych koenzymów dehydrogenaz cyklu Krebsa' },       { id: 'b', text: 'Jeśli elektrony przekazywane są z FADH₂, powstają 2 ATP w wyniku fosforylacji oksydacyjnej' },       { id: 'c', text: 'Oligomycyna jest inhibitorem syntazy ATP' },       { id: 'd', text: 'Praca transportu elektronów jest zamieniana na energię w postaci ATP' },       { id: 'e', text: 'Białka budujące ETC tworzą 4 kompleksy na wewnętrznej błonie mitochondrialnej' }     ],     correctOptionId: 'a',     explanation: `❌ **Odpowiedź A jest FAŁSZYWA!**  ⚠️ ETC odbiera elektrony ze **ZREDUKOWANYCH** koenzymów (NADH, FADH₂), NIE utlenionych!  🔑 **Prawidłowe sformułowanie**: \`\`\` Cykl Krebsa produkuje: - NADH (zredukowany) ← elektrony TU! - FADH₂ (zredukowany) ← elektrony TU!  NIE: - NAD⁺ (utleniony) - pusty, bez elektronów - FAD (utleniony) - pusty, bez elektronów \`\`\`  **Łańcuch oddechowy - przypomnienie**: | Kompleks | Wejście | Pompowanie H⁺ | |----------|---------|---------------| | I | **NADH** | TAK (4 H⁺) | | II | **FADH₂** | NIE | | III | CoQH₂ | TAK (4 H⁺) | | IV | Cyt c | TAK (2 H⁺) |  **Wydajność ATP**: | Koenzym | ATP | |---------|-----| | NADH | ~2.5 | | FADH₂ | ~1.5 |  💡 **ZREDUKOWANE** = "pełne" elektronów → oddają do ETC`,     topic: 'S4-ETC'   },

Q: Płatności — jak chcesz pobierać 249 PLN/mies?
A: Stripe, już działa na valkyrii. Po prostu dodajemy nowe bramki

Q: Ile wiesz o React / Next.js / TypeScript? (bo to będzie core frontendu)
A: Podstawy, rozumiem komponenty

## Assistant

Okej, teraz mam pełen obraz. Masz pytania w TypeScript (strukturyzowane obiekty — to jest złoto, bo migracja do bazy będzie prosta), Stripe już chodzi, i rozumiesz komponenty Reactowe na tyle żeby Cursor mógł lecieć a Ty będziesz wiedział co się dzieje. Idealny setup.

Lecę z pełną architekturą.

_[Claude used view]_

**Claude created `kurs-na-ldek-architecture.md`**

```markdown
# Kurs na LDEK — Architektura Techniczna
## Stack technologiczny, struktura projektu, mapa zależności

---

## TL;DR — Cały stack w jednym zdaniu

**Next.js 14 (App Router) + TypeScript + Tailwind + Supabase + Stripe**

To jest najbardziej "Cursor-friendly" stack jaki istnieje w 2026 roku. Każdy z tych elementów ma tysiące przykładów w training data, doskonałą dokumentację, i ogromną społeczność. Cursor będzie pisał w tym jak w domu.

---

## 1. FRONTEND

### Next.js 14+ (App Router) z TypeScript

**Dlaczego Next.js a nie czysty React / Vite / Remix:**
- App Router daje Ci server components (szybsze ładowanie, mniej JS do klienta), API routes (backend w tym samym repo), i middleware (auth guard, redirect logic) — wszystko w jednym projekcie
- Vercel deployment = zero konfiguracji, auto-preview na każdym pushu
- Cursor zna Next.js lepiej niż jakikolwiek inny framework — ilość przykładów w training data jest ogromna
- SEO out of the box (metadata API, sitemap generation) — przyda się jak będziesz chciał publiczne profile, blog, etc.

**Kluczowe konwencje:**
```
app/
├── (auth)/                    # Grupa routów — logowanie, rejestracja
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── layout.tsx             # Auth layout (bez sidebara)
│
├── (dashboard)/               # Grupa routów — zalogowany user
│   ├── layout.tsx             # Dashboard layout (sidebar + topbar)
│   ├── page.tsx               # Pulpit / Dashboard
│   ├── przedmioty/
│   │   ├── page.tsx           # Moje przedmioty (lista)
│   │   └── [subjectId]/
│   │       ├── page.tsx       # Subject Dashboard (hub)
│   │       └── [topicId]/
│   │           └── page.tsx   # Topic detail (opcjonalnie)
│   ├── sesja/
│   │   ├── page.tsx           # Session config (wybór parametrów)
│   │   ├── [sessionId]/
│   │   │   ├── page.tsx       # Active question view
│   │   │   └── podsumowanie/
│   │   │       └── page.tsx   # Session summary (post-session)
│   ├── statystyki/page.tsx
│   ├── osiagniecia/page.tsx   # Gamification + leaderboard
│   ├── ustawienia/page.tsx    # User settings / profile
│   └── streak/page.tsx
│
├── api/                       # API routes (serverless)
│   ├── session/
│   │   ├── start/route.ts     # Rozpocznij sesję → dobierz pytania
│   │   ├── answer/route.ts    # Zapisz odpowiedź → update SR
│   │   └── complete/route.ts  # Zakończ sesję → generuj summary
│   ├── spaced-repetition/
│   │   └── calculate/route.ts # Przelicz harmonogram powtórek
│   ├── leaderboard/route.ts
│   ├── webhooks/
│   │   └── stripe/route.ts    # Stripe webhook handler
│   └── ai/
│       └── explain/route.ts   # AI-generated explanations (opcja)
│
├── globals.css                # Tailwind + CSS custom properties
├── layout.tsx                 # Root layout
└── middleware.ts              # Auth middleware (redirect if not logged in)
```

### Tailwind CSS 3.4+

**Dlaczego Tailwind a nie styled-components / CSS Modules / Sass:**
- Twój design system (kolory, fonty, radii) mapuje się 1:1 na tailwind.config.ts
- Cursor generuje Tailwind klasy bezbłędnie — to najbardziej AI-friendly system stylowania
- Zero runtime cost (w przeciwieństwie do styled-components)
- Design tokens w jednym miejscu

**tailwind.config.ts — Twój design system:**
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand colors — single source of truth
        brand: {
          bg: '#002A27',          // background base
          'card-1': '#1E3F44',    // card surface primary
          'card-2': '#1F4F5A',    // card surface secondary
          accent: '#003932',      // accent dark green
          'accent-2': '#274E34',  // accent green 2
          sage: '#367368',        // interactive / hover
          gold: '#C9A84C',        // CTAs, highlights, active
        },
        success: '#4ADE80',
        error: '#F87171',
        warning: '#FBBF24',
      },
      fontFamily: {
        heading: ['"DM Serif Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      borderRadius: {
        card: '14px',    // cards
        btn: '8px',      // buttons
        pill: '24px',    // pills, tags, badges
      },
      // Animacje — predefiniowane dla Framer Motion
      keyframes: {
        'pulse-gold': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        'pulse-gold': 'pulse-gold 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.3s ease-out',
      },
    },
  },
  plugins: [],
}

export default config
```

### Framer Motion — Animacje

**Dlaczego Framer Motion a nie GSAP / anime.js / CSS-only:**
- Natywna integracja z React — animuje mount/unmount, layout changes, shared layout transitions
- Cursor zna API doskonale (variants, AnimatePresence, motion.div)
- Declarative API — opisujesz CO ma się stać, nie JAK
- Gesture support (drag, tap, hover) out of the box

**Gdzie użyjesz animacji:**
```
- Page transitions (przejście między pytaniami: slide-left)
- Card hover effects (translateY -2px + border glow)
- Progress ring fill animation (SVG stroke-dasharray)
- Answer feedback (correct: green pulse, incorrect: red shake)
- Radar chart morph (before → after w session summary)
- Staggered list reveals (topic cards pojawiają się z opóźnieniem)
- Sidebar collapse/expand (width + opacity transition)
- Number counters (animated count-up na statystykach)
- Confetti substitute: subtle gold particle burst on achievements
```

**Kluczowe patterny:**
```typescript
// Staggered children — topic cards appearing one by one
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
}

// W komponencie:
<motion.div variants={containerVariants} initial="hidden" animate="visible">
  {topics.map(topic => (
    <motion.div key={topic.id} variants={cardVariants}>
      <TopicCard topic={topic} />
    </motion.div>
  ))}
</motion.div>
```

### Recharts — Wykresy i wizualizacje

**Dlaczego Recharts a nie D3 / Chart.js / Nivo:**
- React-native (komponenty, nie imperatywne API jak D3)
- Cursor generuje Recharts bezbłędnie
- Customizable ale z sensownymi defaultami
- ResponsiveContainer out of the box
- Obsługuje wszystko co potrzebujesz: RadarChart, LineChart, BarChart, PieChart

**Co budujesz w Recharts:**
```
- Radar chart (opanowanie dziedzin, 8 osi)
- Line chart (trend poprawności 30 dni)
- Bar chart (czas nauki per dzień)
- Area chart (XP progression)
- Custom heatmap (aktywność tygodniowa — tu Recharts nie ma gotowego
  komponentu, zrobisz custom SVG grid albo użyjesz cal-heatmap)
```

**Radar chart z dual overlay (before/after) — session summary:**
```typescript
<RadarChart data={radarData} cx="50%" cy="50%" outerRadius="80%">
  <PolarGrid stroke="rgba(255,255,255,0.06)" />
  <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.65)', fontSize: 11 }} />
  {/* BEFORE — dashed, muted */}
  <Radar name="Przed sesją" dataKey="before" stroke="rgba(255,255,255,0.25)"
    fill="rgba(255,255,255,0.05)" strokeDasharray="4 4" />
  {/* AFTER — solid gold */}
  <Radar name="Po sesji" dataKey="after" stroke="#C9A84C"
    fill="rgba(201,168,76,0.15)" />
  <Legend />
</RadarChart>
```

### Radix UI — Primitives (bezstylowe komponenty)

**Dlaczego Radix a nie shadcn/ui / Headless UI / MUI:**
- Radix to PRIMITIVES — dostarcza behavior (dropdown, dialog, tooltip, toggle, tabs, accordion) bez stylów
- Ty nakładasz Tailwind na czyste primitives → pełna kontrola nad wyglądem
- shadcn/ui jest zbudowany NA Radix, więc możesz cherry-pickować gotowe komponenty shadcn gdzie pasują i customizować resztę
- Accessible by default (ARIA, keyboard navigation, focus management)
- Cursor zna oba (Radix i shadcn) perfekcyjnie

**Komponenty które weźmiesz z Radix/shadcn:**
```
- Dialog (user profile panel, search modal Cmd+K)
- DropdownMenu (user avatar dropdown, sort dropdown)
- Tabs (Materiały / Egzaminy toggle)
- Toggle / ToggleGroup (segmented controls: Nauka/Egzamin/Powtórka)
- Tooltip (ikony w collapsed sidebar)
- Accordion (FAQ, collapsible sections)
- Progress (progress bars)
- Switch (toggle notifications)
- ScrollArea (sidebar, long lists)
- Toast (XP earned, achievement unlocked notifications)
```

### Zustand — State management

**Dlaczego Zustand a nie Redux / Jotai / Context API:**
- Minimalistyczne API — jeden plik, zero boilerplate
- Cursor pisze Zustand stores bezbłędnie
- Persists to localStorage (streak, theme preference, session draft)
- Działa z server components (selective hydration)

**Kluczowe stores:**
```typescript
// stores/session-store.ts
interface SessionStore {
  currentQuestion: number
  answers: Answer[]
  timeElapsed: number
  mode: 'nauka' | 'egzamin' | 'powtorka'
  submitAnswer: (questionId: string, answerId: string, confidence: Confidence) => void
  nextQuestion: () => void
  endSession: () => SessionSummary
}

// stores/user-store.ts
interface UserStore {
  profile: UserProfile | null
  streak: number
  xp: number
  dailyGoal: { target: number; completed: number }
}
```

---

## 2. BACKEND — Supabase

### Dlaczego Supabase a nie Firebase / custom backend / Convex

To jest najważniejsza decyzja architektoniczna w całym projekcie. Supabase wygrywa bo:

1. **PostgreSQL pod spodem** — relacyjna baza danych, nie NoSQL. To jest KLUCZOWE dla:
   - Spaced repetition queries ("daj mi pytania użytkownika X które mają next_review < NOW(), posortowane po priority")
   - Leaderboard queries ("ranking użytkowników po XP w ostatnich 30 dniach, z moją pozycją")
   - Analytics aggregations ("średnia trafność per temat per tydzień")
   - Te query'e w Firebase/Firestore byłyby koszmarem. W PostgreSQL to 5-linijkowe SQL.

2. **Auth out of the box** — email/password, Google, magic link. Row Level Security = każdy user widzi tylko swoje dane bez pisania middleware.

3. **Realtime subscriptions** — leaderboard updates, live streak counters. Włączasz na tabeli i frontend słucha zmian.

4. **Edge Functions** — serverless TypeScript functions (Deno runtime). Idealne na:
   - Spaced repetition calculation
   - Session scoring
   - AI explanation generation (wywołanie Claude API)
   - Stripe webhook processing

5. **Cursor zna Supabase** — ogromna ilość przykładów w training data, oficjalne docs są doskonałe.

6. **Pricing** — free tier obsługuje do 50k MAU i 500MB bazy. Przy 444 userach jesteś daleko od limitu. Paid plan = $25/mies.

### Schema bazy danych (PostgreSQL)

```sql
-- ============================================
-- USERS & AUTH
-- ============================================

-- Supabase Auth handles core auth (users table in auth schema)
-- This is the public profile extension:
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  avatar_initials TEXT, -- "MN"
  current_year INT DEFAULT 4, -- Rok studiów
  current_track TEXT DEFAULT 'stomatologia', -- stomatologia | lekarski
  daily_goal INT DEFAULT 25,
  xp INT DEFAULT 0,
  current_streak INT DEFAULT 0,
  longest_streak INT DEFAULT 0,
  last_active_date DATE,
  rank_tier TEXT DEFAULT 'praktykant',
  notifications_reviews BOOLEAN DEFAULT true,
  notifications_weekly BOOLEAN DEFAULT false,
  theme TEXT DEFAULT 'dark',
  stripe_customer_id TEXT,
  subscription_status TEXT DEFAULT 'inactive', -- active | inactive | trial
  subscription_ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- CONTENT — QUESTIONS & STRUCTURE
-- ============================================

CREATE TABLE subjects (
  id TEXT PRIMARY KEY, -- 'zachowawcza', 'chirurgia', etc.
  name TEXT NOT NULL, -- 'Stomatologia zachowawcza z endodoncją'
  short_name TEXT NOT NULL, -- 'Zachowawcza'
  icon_name TEXT, -- lucide icon name
  year INT NOT NULL, -- 4, 5, etc.
  track TEXT NOT NULL DEFAULT 'stomatologia',
  display_order INT DEFAULT 0
);

CREATE TABLE topics (
  id TEXT PRIMARY KEY, -- 'S1-BIO', 'S4-ETC', etc.
  subject_id TEXT REFERENCES subjects(id),
  name TEXT NOT NULL, -- 'Łańcuch oddechowy (ETC)'
  display_order INT DEFAULT 0,
  question_count INT DEFAULT 0 -- denormalized, updated via trigger
);

CREATE TABLE questions (
  id TEXT PRIMARY KEY, -- 'egz24-024'
  topic_id TEXT REFERENCES topics(id),
  text TEXT NOT NULL,
  options JSONB NOT NULL, -- [{id: 'a', text: '...'}, ...]
  correct_option_id TEXT NOT NULL,
  explanation TEXT NOT NULL,
  difficulty TEXT DEFAULT 'srednie', -- latwe | srednie | trudne
  source_exam TEXT, -- 'LDEK 2023 JESIEŃ'
  source_code TEXT, -- 'LDEK-2023-J-42'
  image_url TEXT, -- optional clinical image
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

-- Indexes for fast question retrieval
CREATE INDEX idx_questions_topic ON questions(topic_id);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);

-- ============================================
-- USER PROGRESS & SPACED REPETITION
-- ============================================

CREATE TABLE user_question_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  question_id TEXT REFERENCES questions(id),

  -- Spaced repetition fields (FSRS algorithm)
  stability FLOAT DEFAULT 0, -- how well the memory is retained
  difficulty_rating FLOAT DEFAULT 0.3, -- personal difficulty (0-1)
  elapsed_days INT DEFAULT 0,
  scheduled_days INT DEFAULT 0,
  reps INT DEFAULT 0, -- number of reviews
  lapses INT DEFAULT 0, -- number of times forgotten
  state TEXT DEFAULT 'new', -- new | learning | review | relearning
  next_review TIMESTAMPTZ, -- when this question is due

  -- Stats
  times_answered INT DEFAULT 0,
  times_correct INT DEFAULT 0,
  last_answered_at TIMESTAMPTZ,
  last_confidence TEXT, -- nie_wiedzialem | troche | na_pewno

  UNIQUE(user_id, question_id)
);

-- Critical index: "give me questions due for review"
CREATE INDEX idx_uqp_next_review ON user_question_progress(user_id, next_review);
CREATE INDEX idx_uqp_state ON user_question_progress(user_id, state);

-- ============================================
-- SESSIONS
-- ============================================

CREATE TABLE study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  subject_id TEXT REFERENCES subjects(id),
  mode TEXT NOT NULL, -- nauka | egzamin | powtorka | mieszana
  total_questions INT NOT NULL,
  correct_answers INT DEFAULT 0,
  accuracy FLOAT,
  duration_seconds INT,
  xp_earned INT DEFAULT 0,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  is_completed BOOLEAN DEFAULT false
);

CREATE TABLE session_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES study_sessions(id) ON DELETE CASCADE,
  question_id TEXT REFERENCES questions(id),
  selected_option_id TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  confidence TEXT, -- nie_wiedzialem | troche | na_pewno
  time_spent_seconds INT,
  question_order INT, -- position in session (1, 2, 3...)
  answered_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_session_answers_session ON session_answers(session_id);

-- ============================================
-- GAMIFICATION
-- ============================================

CREATE TABLE achievements (
  id TEXT PRIMARY KEY, -- 'pierwsza_sesja', 'setka', 'snajper'
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT,
  category TEXT, -- milestones | accuracy | consistency | mastery | special
  target_value INT, -- e.g., 100 for "answer 100 questions"
  xp_reward INT DEFAULT 0
);

CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id TEXT REFERENCES achievements(id),
  progress INT DEFAULT 0, -- current progress toward target
  unlocked BOOLEAN DEFAULT false,
  unlocked_at TIMESTAMPTZ,
  UNIQUE(user_id, achievement_id)
);

CREATE TABLE daily_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_date DATE NOT NULL,
  subject_id TEXT REFERENCES subjects(id),
  description TEXT NOT NULL,
  target_questions INT,
  target_accuracy FLOAT,
  xp_reward INT DEFAULT 50,
  challenge_type TEXT DEFAULT 'daily' -- daily | weekly | event
);

CREATE TABLE user_challenge_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  challenge_id UUID REFERENCES daily_challenges(id),
  questions_answered INT DEFAULT 0,
  accuracy FLOAT,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, challenge_id)
);

-- ============================================
-- DISCUSSIONS (community feature)
-- ============================================

CREATE TABLE question_discussions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id TEXT REFERENCES questions(id),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  upvotes INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT false
);

-- ============================================
-- ROW LEVEL SECURITY (every user sees only their data)
-- ============================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_question_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- Example policy: users can only read/write their own progress
CREATE POLICY "Users can view own progress"
  ON user_question_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_question_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_question_progress FOR UPDATE
  USING (auth.uid() = user_id);

-- Questions and subjects are readable by all authenticated users
CREATE POLICY "Authenticated users can read questions"
  ON questions FOR SELECT
  TO authenticated
  USING (true);
```

### Spaced Repetition — algorytm FSRS

**Dlaczego FSRS a nie SM-2 (Anki):**
- FSRS (Free Spaced Repetition Scheduler) to algorytm z 2022/2023, oparty na machine learning
- Znacznie lepszy niż SM-2 (który jest z lat 80-tych) — precyzyjniej predykuje kiedy student zapomni
- Open source, dobrze udokumentowany, ma implementację w TypeScript (ts-fsrs)
- Anki sam przeszedł na FSRS w 2023

**Pakiet:** `ts-fsrs` (npm)

```typescript
// lib/spaced-repetition.ts
import { FSRS, Card, Rating, State } from 'ts-fsrs'

const fsrs = new FSRS({
  // parametry można dostroić per user w przyszłości
  request_retention: 0.9, // 90% target retention
  maximum_interval: 365,
})

// Mapping confidence → FSRS rating
function confidenceToRating(
  isCorrect: boolean,
  confidence: 'nie_wiedzialem' | 'troche' | 'na_pewno'
): Rating {
  if (!isCorrect) return Rating.Again // incorrect → again
  switch (confidence) {
    case 'nie_wiedzialem': return Rating.Hard // correct but didn't know
    case 'troche': return Rating.Good
    case 'na_pewno': return Rating.Easy
  }
}

// Po odpowiedzi na pytanie:
export function calculateNextReview(
  currentCard: Card,
  isCorrect: boolean,
  confidence: Confidence
) {
  const rating = confidenceToRating(isCorrect, confidence)
  const result = fsrs.repeat(currentCard, new Date())
  return result[rating] // → { card: Card, log: ReviewLog }
  // card.due = kiedy następna powtórka
  // card.stability = jak dobrze zapamiętane
  // card.difficulty = osobista trudność
}
```

### Kluczowe query — silnik doboru pytań

```typescript
// api/session/start/route.ts
// "Inteligentna sesja nauki" — algorytm doboru pytań

async function selectQuestionsForSession(
  userId: string,
  subjectId: string | null, // null = mieszana sesja
  mode: 'nauka' | 'egzamin' | 'powtorka',
  count: number
) {
  const supabase = createServerClient()

  if (mode === 'powtorka') {
    // POWTÓRKA: pytania z przekroczonym terminem review
    const { data } = await supabase
      .from('user_question_progress')
      .select('question_id, questions(*)')
      .eq('user_id', userId)
      .lte('next_review', new Date().toISOString())
      .in('state', ['review', 'relearning'])
      .order('next_review', { ascending: true }) // najstarsze zaległości first
      .limit(count)
    return data
  }

  if (mode === 'nauka') {
    // NAUKA: mix nowych pytań + zaległych powtórek
    // 60% zaległe powtórki, 40% nowe pytania
    const reviewCount = Math.ceil(count * 0.6)
    const newCount = count - reviewCount

    const [reviews, newQuestions] = await Promise.all([
      // Zaległe powtórki
      supabase
        .from('user_question_progress')
        .select('question_id')
        .eq('user_id', userId)
        .lte('next_review', new Date().toISOString())
        .limit(reviewCount),

      // Nowe pytania (nigdy nie widziane)
      supabase
        .rpc('get_unseen_questions', {
          p_user_id: userId,
          p_subject_id: subjectId,
          p_limit: newCount
        })
    ])

    return [...(reviews.data || []), ...(newQuestions.data || [])]
  }

  if (mode === 'egzamin') {
    // EGZAMIN: losowe pytania z danego przedmiotu, bez powtórzeń
    const { data } = await supabase
      .from('questions')
      .select('*')
      .eq('topic.subject_id', subjectId)
      .order('random()')
      .limit(count)
    return data
  }
}
```

---

## 3. AUTH & PAYMENTS

### Supabase Auth

```typescript
// lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

// Rejestracja
await supabase.auth.signUp({
  email: 'student@example.com',
  password: '...',
  options: {
    data: { display_name: 'Marek Nowak' } // → profiles table via trigger
  }
})

// Login
await supabase.auth.signInWithPassword({ email, password })

// Google OAuth
await supabase.auth.signInWithOAuth({ provider: 'google' })
```

**middleware.ts — Auth guard:**
```typescript
import { createServerClient } from '@supabase/ssr'
import { NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  const supabase = createServerClient(/* ... */)
  const { data: { session } } = await supabase.auth.getSession()

  // Niezalogowany → redirect do /login
  if (!session && request.nextUrl.pathname.startsWith('/przedmioty')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Brak aktywnej subskrypcji → redirect do /subscribe
  // (opcjonalnie, jeśli chcesz paywall)

  return NextResponse.next()
}
```

### Stripe — Subskrypcje

Masz już Stripe na Valkyrii, więc znasz flow. Kluczowe elementy:

```
Stripe Product: "Kurs na LDEK — Miesięczny"
  → Price: 249 PLN / miesiąc (recurring)

Stripe Product: "Kurs na LDEK — Roczny" (opcjonalnie, discount)
  → Price: 1999 PLN / rok

Flow:
1. User klika "Subskrybuj" → Stripe Checkout Session (hosted page)
2. Po płatności → Stripe Webhook → api/webhooks/stripe/route.ts
3. Webhook aktualizuje profiles.subscription_status = 'active'
4. middleware.ts sprawdza subscription_status przy każdym request
```

```typescript
// api/webhooks/stripe/route.ts
export async function POST(req: Request) {
  const event = stripe.webhooks.constructEvent(body, sig, webhookSecret)

  switch (event.type) {
    case 'checkout.session.completed':
      // Aktywuj subskrypcję
      await supabase.from('profiles')
        .update({
          subscription_status: 'active',
          stripe_customer_id: event.data.object.customer,
          subscription_ends_at: /* calculate from subscription */
        })
        .eq('id', userId)
      break

    case 'customer.subscription.deleted':
      // Dezaktywuj subskrypcję
      await supabase.from('profiles')
        .update({ subscription_status: 'inactive' })
        .eq('stripe_customer_id', customerId)
      break
  }
}
```

---

## 4. DEPLOYMENT & INFRASTRUCTURE

### Vercel (Frontend + API routes)

```
Landing page (kursanaldek.pl)     → OVH (jak teraz, statyczny HTML)
Aplikacja (app.kursanaldek.pl)    → Vercel (Next.js)
API (app.kursanaldek.pl/api/*)    → Vercel Serverless Functions
Baza danych                       → Supabase Cloud
Płatności                         → Stripe
Domena                            → OVH (DNS) → CNAME do Vercel
```

**Dlaczego Vercel a nie Netlify / Railway / self-hosted:**
- Next.js jest tworzony przez Vercel — zero friction deployment
- Free tier: 100GB bandwidth, 100h serverless, custom domain
- Preview deployments na każdym git push (testowanie zmian)
- Analytics built-in (Web Vitals, performance)
- Edge middleware (auth checks bliżej użytkownika)

### Git workflow

```
GitHub repo: kurs-na-ldek-app
├── main branch → production (app.kursanaldek.pl)
├── develop branch → staging (preview URL od Vercel)
└── feature branches → per-feature preview URLs

Cursor workflow:
1. Cursor tworzy feature branch
2. Pisze kod
3. Git push → Vercel auto-deploy preview
4. Testujesz na preview URL
5. Merge to main → production deploy (auto)
```

---

## 5. PEŁNA MAPA PAKIETÓW (package.json)

```jsonc
{
  "dependencies": {
    // === CORE ===
    "next": "^14.2",           // Framework
    "react": "^18.3",          // UI library
    "react-dom": "^18.3",

    // === BACKEND ===
    "@supabase/ssr": "^0.5",   // Supabase server-side (App Router)
    "@supabase/supabase-js": "^2.45", // Supabase client
    "stripe": "^16",           // Stripe SDK (server-side)

    // === STATE ===
    "zustand": "^4.5",         // State management

    // === UI PRIMITIVES ===
    "@radix-ui/react-dialog": "^1.1",
    "@radix-ui/react-dropdown-menu": "^2.1",
    "@radix-ui/react-tabs": "^1.1",
    "@radix-ui/react-toggle-group": "^1.1",
    "@radix-ui/react-tooltip": "^1.1",
    "@radix-ui/react-switch": "^1.1",
    "@radix-ui/react-progress": "^1.1",
    "@radix-ui/react-scroll-area": "^1.1",
    "@radix-ui/react-accordion": "^1.2",

    // === ANIMATION ===
    "framer-motion": "^11",    // Animations & transitions

    // === CHARTS ===
    "recharts": "^2.12",       // Charts (radar, line, bar)

    // === SPACED REPETITION ===
    "ts-fsrs": "^4",           // FSRS algorithm

    // === UTILITIES ===
    "date-fns": "^3",          // Date formatting (Polish locale)
    "clsx": "^2",              // Conditional classNames
    "tailwind-merge": "^2",    // Merge Tailwind classes safely
    "zod": "^3.23",            // Schema validation
    "lucide-react": "^0.400",  // Monoline icons

    // === FONTS ===
    // Loaded via next/font/google — no package needed
  },
  "devDependencies": {
    "typescript": "^5.5",
    "tailwindcss": "^3.4",
    "postcss": "^8",
    "autoprefixer": "^10",
    "@types/react": "^18",
    "@types/node": "^20",
    "eslint": "^8",
    "eslint-config-next": "^14"
  }
}
```

---

## 6. MIGRACJA PYTAŃ Z .ts DO BAZY

Twoje pytania są już w TypeScript. Migracja to jednorazowy skrypt:

```typescript
// scripts/migrate-questions.ts
import { questions as rawQuestions } from '../data/questions' // Twoje obecne pliki
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY)

async function migrate() {
  for (const q of rawQuestions) {
    await supabase.from('questions').upsert({
      id: q.id,                    // 'egz24-024'
      topic_id: q.topic,           // 'S4-ETC'
      text: q.text,
      options: q.options,          // JSONB — wchodzi as-is
      correct_option_id: q.correctOptionId,
      explanation: q.explanation,  // markdown tekst
      difficulty: 'srednie',       // default, potem AI oceni
      source_code: q.id.startsWith('egz') ? extractExamCode(q.id) : null,
    })
  }
  console.log(`Migrated ${rawQuestions.length} questions`)
}
```

Struktura Twoich pytań w .ts mapuje się BEZPOŚREDNIO na schema bazy.
`options` jako JSONB w PostgreSQL — zero transformacji, wchodzi i wychodzi
jako ten sam array obiektów.

---

## 7. CO CURSOR BUDUJE W JAKIEJ KOLEJNOŚCI

### Faza 1 — Fundament (tydzień 1-2)
```
□ Next.js project setup + Tailwind config z design tokens
□ Supabase project setup + schema bazy (tabele, RLS)
□ Auth flow (register, login, logout, middleware)
□ Layout: sidebar + topbar + main content area
□ Migracja pytań z .ts do Supabase
```

### Faza 2 — Core nauki (tydzień 3-4)
```
□ Ekran "Moje przedmioty" (lista z progress)
□ Subject Dashboard (stats row, topic grid)
□ Session config + start (wybór trybu, liczby pytań)
□ Active Question View (pytanie, odpowiedzi, nawigacja)
□ Feedback View (wyjaśnienie, confidence rating)
□ FSRS integration (spaced repetition po każdej odpowiedzi)
```

### Faza 3 — Analytics & post-session (tydzień 5-6)
```
□ Session Summary (hero score, answer breakdown, radar, recs)
□ Statistics Dashboard (heatmap, charts, predicted readiness)
□ Streak tracking + daily goal
```

### Faza 4 — Gamification & social (tydzień 7-8)
```
□ XP system + rank tiers
□ Achievements (unlock logic, progress tracking)
□ Leaderboard (ranking, filters, privacy)
□ Daily/weekly challenges
□ Discussion on questions (comments)
```

### Faza 5 — Polish & payments (tydzień 9-10)
```
□ Stripe integration (checkout, webhooks, subscription management)
□ User Profile panel (settings, notifications, account)
□ Animations pass (Framer Motion everywhere)
□ Mobile responsiveness pass
□ Error states, empty states, loading skeletons
□ Performance optimization (lazy loading, ISR for static content)
```

---

## 8. KOSZTY MIESIĘCZNE (przy 444 userach)

```
Vercel (Hobby → Pro jeśli rośniesz)     $0-20/mies
Supabase (Free → Pro)                    $0-25/mies
Stripe (2.9% + 0.30 per transaction)     ~variable
Domena (OVH)                             już masz
Claude API (opcjonalnie, AI explanations) ~$5-20/mies
-----------------------------------------------
TOTAL:                                   ~$25-65/mies

Revenue przy 444 userach × 249 PLN:      ~110,000 PLN/mies
Margin:                                  ~99.9% 💰
```

---

## 9. WAŻNE ZASADY DLA CURSORA

Wrzuć to do `.cursorrules` w root projektu:

```
# Kurs na LDEK — Cursor Rules

## Stack
- Next.js 14 App Router, TypeScript strict mode
- Tailwind CSS with custom config (brand colors, fonts)
- Supabase for auth, database, realtime
- Framer Motion for animations
- Recharts for data visualization
- Radix UI primitives for accessible components
- Zustand for client state
- ts-fsrs for spaced repetition

## Design System
- Background: #002A27, Cards: #1E3F44 / #1F4F5A
- Gold accent: #C9A84C, Sage interactive: #367368
- Fonts: DM Serif Display (headings), DM Sans (body), DM Mono (numbers)
- Icons: lucide-react, 20px nav / 16px inline, monoline
- Border radius: 14px cards, 8px buttons, 24px pills

## Conventions
- All UI text in Polish
- Use server components by default, client components only when needed
- Colocate components with their routes when possible
- Use `cn()` helper (clsx + tailwind-merge) for conditional classes
- Validate all API inputs with Zod schemas
- Use Supabase RLS — never trust the client
- Animations: subtle, 200-300ms, ease-out. No bouncy/elastic.
- No emoji in UI. Lucide icons only.

## File naming
- Components: PascalCase (TopicCard.tsx)
- Utilities: camelCase (calculateXp.ts)
- Types: types.ts in each feature folder
- Constants: SCREAMING_SNAKE in constants.ts
```

```

**Claude shared: kurs-na-ldek-architecture.md**

_[Artifact: kurs-na-ldek-architecture]_

Gotowa pełna architektura. Rozbijmy najważniejsze decyzje:

---

**Dlaczego ten stack a nie inny — w skrócie:**

**Supabase zamiast Firebase** — bo Twój silnik nauki to w gruncie rzeczy maszynka do skomplikowanych zapytań SQL. "Daj mi pytania usera X z przekroczonym terminem powtórki, posortowane po priorytecie, z przedmiotu Y, z pominięciem tych na które odpowiedział w ostatniej sesji" — w PostgreSQL to jest jeden query. W Firestore to jest koszmar z 4 kolekcjami, denormalizacją i composite indexes. Leaderboard, analytics aggregations, percentile calculations — to wszystko jest natywne w SQL.

**FSRS zamiast SM-2 (Anki)** — SM-2 to algorytm z lat 80-tych z hardcoded'owanymi parametrami. FSRS to ML-based scheduler z 2022/2023, który Anki sam adoptował bo jest po prostu lepszy. Ma gotową implementację w TypeScript (`ts-fsrs`). Twój confidence rating (nie wiedziałem / trochę / na pewno) mapuje się bezpośrednio na FSRS ratings (Again / Hard / Good / Easy).

**Twoje pytania w .ts → Supabase** — zero transformacji. Twoja obecna struktura `{ id, text, options, correctOptionId, explanation, topic }` mapuje się 1:1 na schema bazy. `options` jako JSONB w PostgreSQL wchodzi i wychodzi jako ten sam array obiektów. Jednorazowy skrypt migracyjny i gotowe.

**Framer Motion do animacji** — bo deklaratywne API (`animate={{ opacity: 1 }}`) zamiast imperatywnego (`element.style.opacity = 1`). Cursor pisze to bezbłędnie. Plus `AnimatePresence` daje Ci animacje mount/unmount (przejścia między pytaniami, slide-left) czego CSS sam nie umie.

**Koszty: ~$25-65/mies vs revenue ~110k PLN/mies** — margin 99.9%. Stack jest darmowy lub prawie darmowy na starcie, i skaluje się łagodnie.

Na końcu dokumentu jest gotowy `.cursorrules` — wklej to do root'a projektu zanim zaczniesz z Cursorem. To daje mu pełen kontekst: design system, konwencje, stack, zasady. Bez tego będzie zgadywał i popełniał błędy w doborze fontów, kolorów i konwencji.

Roadmap jest rozpisany na 10 tygodni w 5 fazach. Chcesz żebym zaczął budować Fazę 1 (project setup + schema + auth + layout)?

## Human

Pytanka:
1. Gdzie wkleić Cursor rules? 
2. Czy Cursorowy Composer 2 ogarnie budowę?
3. Utworzyłem konto i projekt na githubie oraz na supabase, co powklejać do cursora i gdzie?
4. Co musimy mieć wyciągnięte z OVH (Napisz mi instrukcję, żeby commitował bezpośrednio na witrynę www.kursnaldek.pl?
5. Musimy to zrobić tak, żeby było po prostu zajebiście dobrze zbudowane, bez żadnego slopu. Stronę główną, w sensie landing page dodamy jak będzie zajebiście dopracowany, więc możemy się skupić na core aplikacji. I teraz tak, oceń czy to dobre pytanie - ale valkyria miała w chuj przeładowany app.tsx, ładowanie trwało 2137 lat, naprawdę, był spaghetti code nie do odkręcenia. chcemy to porobić mądrze i dobrze. W tej fazie budujemy Kurs na Nauki Podstawowe (to jest deploy na czerwiec, w sensie sesja letnia - 3 lata lekarskiego, 3 lata stomatologii). Właściwe przedmiotu do Kursu na LDEK dodamy później, natomiast obecnie musi stać już cała archi i content na Kurs na Nauki Podstawowe (nazwijmy go KNNP między nami dla skrotu). Więc - jak to budować mądrze? :D

## Assistant

Mega pytania — i to piąte jest najważniejsze, bo z niego wynika cała strategia. Zacznę od niego i zejdę do technicznych.

---

## 5. Jak budować mądrze (żeby nie powtórzyć Valkyrii)

To jest **najlepsze pytanie** jakie mogłeś zadać. Valkyria umarła na klasyczny syndrom "wszystko w jednym pliku, dodajemy feature na feature, nikt nie refaktoruje". Oto co robimy inaczej:

**Zasada #1: Jeden komponent = jeden plik, max 150 linii.**
Jak komponent przekracza 150 linii — rozbijasz go. Bez wyjątków. To jest jedyna zasada która zapobiega spaghetti.

**Zasada #2: KNNP i LDEK to TEN SAM codebase, różne DANE.**
Nie budujesz dwóch aplikacji. Budujesz jedną platformę, gdzie "produkt" to konfiguracja:

```
subjects tabela w Supabase:
  { id: 'biochemia', name: 'Biochemia', product: 'knnp', year: 1 }
  { id: 'zachowawcza', name: 'Stom. zachowawcza', product: 'ldek', year: 4 }
```

Student kupuje subskrypcję na "KNNP" → widzi przedmioty gdzie `product = 'knnp'`. Kupuje "LDEK" → widzi `product = 'ldek'`. Jeden deployment, jeden codebase, zero duplikacji.

**Zasada #3: Feature folders, nie typ folders.**
Valkyria pewnie miała `components/`, `hooks/`, `utils/` — i po miesiącu masz 80 plików w `components/` i nie wiesz co do czego należy. Zamiast tego:

```
features/
├── session/           ← wszystko związane z sesją nauki
│   ├── components/    (QuestionCard, AnswerOption, FeedbackPanel...)
│   ├── hooks/         (useSession, useTimer, useConfidence...)
│   ├── api/           (server actions / route handlers)
│   ├── types.ts
│   └── utils.ts
├── subjects/          ← lista przedmiotów, topic grid
├── statistics/        ← wykresy, analytics
├── gamification/      ← XP, achievements, leaderboard
├── auth/              ← login, register, middleware
└── shared/            ← TYLKO rzeczy używane w 3+ features
    ├── components/    (Sidebar, TopBar, Button, Card...)
    ├── hooks/
    └── lib/           (supabase client, cn() helper, constants)
```

Reguła: komponent trafia do `shared/` DOPIERO gdy jest używany w minimum 3 feature'ach. Nie wcześniej.

---

Teraz techniczne pytania:

## 1. Gdzie wkleić Cursor Rules

Tworzysz plik `.cursorrules` w ROOT projektu (obok `package.json`). Cursor automatycznie go wczytuje przy każdej sesji w tym projekcie.

```
kurs-na-ldek-app/          ← root
├── .cursorrules            ← TUTAJ
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── app/
├── features/
└── ...
```

Cursor czyta ten plik jako system prompt do każdego zapytania w kontekście tego projektu. To jest Twoja "instrukcja obsługi" dla AI — design system, konwencje, co wolno a czego nie.

---

## 2. Czy Composer 2 ogarnie budowę

Tak, ale z ważnym zastrzeżeniem — **nie dawaj mu budować całej aplikacji w jednym prompcie.** To jest dokładnie to co zabija jakość. Zamiast tego:

**Atomic prompts. Jeden prompt = jeden komponent / jeden feature / jeden plik.**

Źle:
> "Zbuduj mi całą sesję nauki z pytaniami, odpowiedziami, feedbackiem i podsumowaniem"

Dobrze:
> "Stwórz komponent QuestionCard w features/session/components/QuestionCard.tsx. Props: question (typ Question z types.ts), onSelectAnswer(optionId: string), selectedOptionId: string | null. Użyj design systemu z .cursorrules. Monoline letter badges A-E w kółkach 28px, selected state = gold border."

Composer 2 jest potężny ale NAJLEPSZE wyniki daje gdy:
- Ma jasny scope (1 plik, 1 komponent)
- Ma kontekst (dodaj do chatu pliki które powinien widzieć — types.ts, istniejące komponenty w tym samym folderze)
- Ma design reference (Twoje Stitch screeny — wrzuć jako obrazek do chatu)

---

## 3. GitHub + Supabase — co gdzie wkleić

**W Cursorze**, otwórz terminal i:

```bash
# 1. Sklonuj swoje repo
git clone https://github.com/TWOJ_USERNAME/kurs-na-ldek-app.git
cd kurs-na-ldek-app

# 2. Zainicjuj Next.js (jeśli jeszcze puste repo)
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false

# 3. Zainstaluj wszystkie pakiety
npm install @supabase/ssr @supabase/supabase-js stripe zustand framer-motion recharts ts-fsrs date-fns clsx tailwind-merge zod lucide-react
npm install @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs @radix-ui/react-toggle-group @radix-ui/react-tooltip @radix-ui/react-switch @radix-ui/react-progress @radix-ui/react-scroll-area @radix-ui/react-accordion
```

**Plik `.env.local`** w ROOCIE projektu (Cursor go nie commituje, jest w .gitignore):

```env
# Supabase — znajdziesz w Supabase Dashboard → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://XXXX.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...  # publiczny klucz (anon)
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...       # prywatny klucz (tylko server-side!)

# Stripe — z Stripe Dashboard → Developers → API Keys
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

**Skąd wziąć klucze Supabase:**
1. Wejdź na app.supabase.com → Twój projekt
2. Settings (gear icon) → API
3. Skopiuj "Project URL" → to jest `NEXT_PUBLIC_SUPABASE_URL`
4. Skopiuj "anon public" key → to jest `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Skopiuj "service_role" key → to jest `SUPABASE_SERVICE_ROLE_KEY` (NIGDY nie publikuj!)

---

## 4. Deployment — OVH + Vercel

**Nie commituj bezpośrednio na OVH.** Oto dlaczego i co zamiast:

OVH to hosting statycznych plików (FTP). Next.js to server-side rendered aplikacja — potrzebuje Node.js runtime. OVH tego nie ma. Próba wrzucenia Next.js na OVH to jak próba odpalenia silnika diesla na wodzie — nie zadziała.

**Architektura docelowa:**

```
www.kursnaldek.pl          → OVH (landing page, statyczny HTML — jak teraz)
app.kursnaldek.pl          → Vercel (Next.js aplikacja — NOWE)
```

**Jak to ustawić:**

**Krok 1: Vercel**
1. Wejdź na vercel.com → Sign up with GitHub
2. "Import Project" → wybierz repo `kurs-na-ldek-app`
3. Vercel automatycznie wykryje Next.js i skonfiguruje build
4. W Settings → Environment Variables → wklej wszystkie zmienne z `.env.local`
5. Deploy → dostajesz URL typu `kurs-na-ldek-app.vercel.app`

**Krok 2: Subdomena w OVH**
1. Wejdź w OVH Manager → Twoja domena → Strefa DNS
2. Dodaj rekord CNAME:
   ```
   Typ:    CNAME
   Nazwa:  app
   Cel:    cname.vercel-dns.com.
   ```
3. W Vercel → Settings → Domains → dodaj `app.kursnaldek.pl`
4. Vercel zweryfikuje DNS i wyda certyfikat SSL automatycznie

**Od teraz workflow to:**
```
git push origin main  →  Vercel automatycznie builduje i deployuje
```

Zero FTP, zero ręcznego wrzucania. Push do GitHuba = deploy na żywo w ~60 sekund.

---

## Podsumowanie strategii budowy KNNP

```
FAZA 1 (teraz)     Fundament + auth + layout + schema bazy
FAZA 2              Core nauki (pytania, sesja, FSRS, feedback)
FAZA 3              Analytics + session summary + radar
FAZA 4              Gamification + leaderboard
FAZA 5              Stripe paywall + polish + mobile

Content:            KNNP subjects (biochemia, fizjologia, anatomia, etc.)
Architektura:       Uniwersalna — LDEK subjects dodajesz PÓŹNIEJ jako dane w bazie
Deployment:         app.kursnaldek.pl via Vercel
Landing:            www.kursnaldek.pl zostaje na OVH (dołączymy później)
```

Chcesz żebym zaczął od Fazy 1 — czyli stworzył Ci kompletny project setup z plikami konfiguracyjnymi, schema SQL do wklejenia w Supabase, layout z sidebarem i topbarem, auth flow, i `.cursorrules`? Mógłbym to wyrzucić jako gotowe pliki do wklejenia w repo.

## Human

w dobrym miejscu jest? 

Moje git repo to https://github.com/miuoshk/KursNaLDEK, już zmergowane z vercelem
cursor mi wyjebal tak:

[attachment: Zrzut ekranu 2026-04-6 o 01.01.35.png]

## Assistant

Widzę kilka problemów — naprawmy je zanim pójdziemy dalej:

**Problem 1:** Masz zagnieżdżony folder `KursNaLDEK/KursNaLDEK/` — sklonowałeś repo do folderu o tej samej nazwie.

**Problem 2:** Plik nazywa się `.env local` (ze spacją) zamiast `.env.local` (z kropką).

**Problem 3:** Next.js nie został zainstalowany — `create-next-app` się wysypał bo nazwa miała duże litery.

**Problem 4:** Pakiety (Radix) zainstalowały się prawdopodobnie w złym folderze.

Zróbmy to od zera, czysto. Otwórz terminal w Cursorze i wklej to **komenda po komendzie** (nie wszystko naraz):

```bash
# 1. Wyjdź na bezpieczny poziom
cd ~/Documents/Cursor

# 2. Usuń stary bałagan
rm -rf "Kurs na LDEK"

# 3. Sklonuj repo CZYSTO
git clone https://github.com/miuoshk/KursNaLDEK.git
cd KursNaLDEK

# 4. Zainicjuj Next.js (uwaga: flaga --use-npm żeby nie mieszać z yarn)
npx create-next-app@latest . --typescript --tailwind --eslint --app --use-npm
```

Na pytania Next.js odpowiedz:
- Would you like to use `src/` directory? → **No**
- Would you like to use App Router? → **Yes**
- Would you like to use Turbopack? → **Yes**
- Would you like to customize import alias? → **No**

Potem:

```bash
# 5. Zainstaluj wszystkie pakiety (JEDNO polecenie)
npm install @supabase/ssr @supabase/supabase-js stripe zustand framer-motion recharts ts-fsrs date-fns clsx tailwind-merge zod lucide-react @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs @radix-ui/react-toggle-group @radix-ui/react-tooltip @radix-ui/react-switch @radix-ui/react-progress @radix-ui/react-scroll-area @radix-ui/react-accordion
```

Teraz pliki konfiguracyjne — **zrób to w Cursorze** (File → New File):

**Plik 1:** `.env.local` (KROPKA przed env, KROPKA przed local, bez spacji)

```
NEXT_PUBLIC_SUPABASE_URL=https://TWOJE.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=wklej_anon_key
SUPABASE_SERVICE_ROLE_KEY=wklej_service_role_key
STRIPE_SECRET_KEY=sk_live_twoj_klucz
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_twoj_klucz
STRIPE_WEBHOOK_SECRET=whsec_twoj_klucz
```

**Plik 2:** `.cursorrules` (w ROOCIE, obok package.json)

Wklej zawartość z dokumentu architektonicznego który Ci dałem (sekcja 9).

**Plik 3:** Upewnij się że `.gitignore` zawiera:
```
.env.local
```
(Next.js powinien to dodać automatycznie, ale sprawdź — nie chcesz commitować kluczy API na GitHuba)

Po tym wszystkim struktura powinna wyglądać tak:

```
KursNaLDEK/
├── .cursorrules          ✓
├── .env.local            ✓ (kropka-env-kropka-local)
├── .gitignore
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── public/
└── node_modules/
```

Jak to postawisz — zrób `npm run dev` żeby sprawdzić czy Next.js odpala się na `localhost:3000`, zrób screna i wrzuć tutaj. Potem lecimy z Fazą 1: tailwind config z design tokenami, schema SQL do Supabase, layout z sidebarem, i auth.

## Human

krok 4 się wypierdala xD

## Assistant

Problem jest prosty — `create-next-app` bierze nazwę folderu jako nazwę projektu, a npm nie akceptuje wielkich liter. Plus widzę że komendy Ci się sklejają (brak Entera między `cd KursNaLDEK` a następnym poleceniem).

Naprawiamy. Wklej **KAŻDĄ LINIĘ OSOBNO**, Enter po każdej:

```bash
cd ~/Documents/Cursor
```

```bash
rm -rf KursNaLDEK
```

```bash
git clone https://github.com/miuoshk/KursNaLDEK.git kursnaldek
```

To sklonuje repo do folderu `kursnaldek` (małe litery). Potem:

```bash
cd kursnaldek
```

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --use-npm
```

Jeśli DALEJ krzyczy o nazwę, użyj tego zamiast:

```bash
npx create-next-app@latest temp-app --typescript --tailwind --eslint --app --use-npm
```

A potem:

```bash
mv temp-app/* temp-app/.* . 2>/dev/null; rm -rf temp-app
```

Daj znać co terminal powie po kroku 5.

## Human



## Assistant

Next.js stoi. Teraz przenieś pliki z `temp-app` do roota. Wklej:

```bash
mv temp-app/* temp-app/.* . 2>/dev/null; rm -rf temp-app
```

Potem zainstaluj resztę pakietów:

```bash
npm install @supabase/ssr @supabase/supabase-js stripe zustand framer-motion recharts ts-fsrs date-fns clsx tailwind-merge zod lucide-react @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs @radix-ui/react-toggle-group @radix-ui/react-tooltip @radix-ui/react-switch @radix-ui/react-progress @radix-ui/react-scroll-area @radix-ui/react-accordion
```

Potem sprawdź czy działa:

```bash
npm run dev
```

Powinno odpalić na `localhost:3000`. Wejdź w przeglądarkę i daj screena.

## Human



[attachment: Zrzut ekranu 2026-04-6 o 01.11.55.png]

## Assistant

Next.js stoi, `localhost:3000` działa. Fundament jest.

Teraz zcommituj i pushuj to co masz, żeby Vercel też to podłapał:

```bash
git add -A
```

```bash
git commit -m "feat: initialize Next.js with all dependencies"
```

```bash
git push origin main
```

Po pushu wejdź na Vercel dashboard — powinien automatycznie zbudować i dać Ci live URL. Jak to przejdzie, mamy pełen pipeline: **push do GitHuba → auto-deploy na Vercel**.

Jeszcze dwie rzeczy do sprawdzenia zanim pójdziesz spać:

**1)** Upewnij się że `.env.local` ma **prawdziwe** klucze Supabase (nie placeholdery `https://XXXX.supabase.co`). Wejdź w Supabase dashboard → Settings → API → skopiuj URL i klucze.

**2)** W Vercel dashboard → Settings → Environment Variables → wklej te same zmienne co w `.env.local` (Vercel potrzebuje ich osobno, bo `.env.local` jest w `.gitignore` i nie jedzie na serwer).

Jak to zrobisz — mamy kompletną infrastrukturę: Git → Vercel → Supabase → Stripe. Jutro lecimy z Fazą 1: tailwind config z design tokenami, schema SQL w Supabase, layout z sidebarem i topbarem, i auth flow. To będzie pierwsza sesja z Cursorem gdzie zaczniemy budować prawdziwy UI.

## Human

sprawdź mi, czy jest dobrzer wstawione i napisz komendę do deployu na wszystko uniwersalna po kazxej zmianie

[attachment: Zrzut ekranu 2026-04-6 o 01.19.37.png]

## Assistant

Prawie dobrze, ale widzę jeden problem — jest plik `main` w roocie (oznaczony "U" = untracked). To nie powinno tam być — prawdopodobnie wynik jakiegoś sklejonego polecenia. Usuń go:

```bash
rm main
```

Reszta struktury wygląda poprawnie. `.env.local` nie ma "U" co znaczy że jest w `.gitignore` — klucze API nie polecą na GitHuba.

**Komenda deploy (używasz jej za każdym razem):**

```bash
git add -A && git commit -m "opis zmiany" && git push
```

Np.:

```bash
git add -A && git commit -m "feat: initial project setup" && git push
```

To jest jedyna komenda jakiej potrzebujesz. Push do GitHuba = Vercel automatycznie buduje i deployuje. Zero ręcznego deployu, zero FTP.

Odpal to teraz żeby sprawdzić czy pipeline działa. Po pushu wejdź na vercel.com → Twój projekt — powinieneś zobaczyć build in progress albo zielony checkmark. Daj screena z Vercela jak przejdzie.

## Human

wszystko leci, jest chyba git

[attachment: Zrzut ekranu 2026-04-6 o 01.22.39.png]

## Assistant

Status **Ready** (zielona kropka), domena `kurs-na-ldek.vercel.app` przypisana, source `main`. Pipeline działa.

Ten 404 w preview to tylko iframe Vercela — kliknij **"Visit"** w prawym górnym rogu i powinieneś zobaczyć tę samą stronę Next.js co na localhost. Jeśli tam też 404, to prawdopodobnie Vercel zbudował stary commit sprzed Next.js — odpal jeszcze raz:

```bash
git add -A && git commit -m "fix: ensure all Next.js files are committed" && git push
```

Ale jeśli Visit pokazuje stronę Next.js — masz kompletny pipeline. Leć spać, jest 1:22 w nocy. Jutro zaczynamy Fazę 1 na poważnie — tailwind config, schema SQL w Supabase, sidebar, topbar, auth. Masz solidny fundament pod sobą.

## Human

hm. xd 404    bb708a6..b7834a9  main -> main
192:kursnaldek miuoshk$ git add -A && git commit -m "fix: ensure all Next.js files are committed" && git push
On branch main
Your branch is up to date with 'origin/main'.
nothing to commit, working tree clean
192:kursnaldek miuoshk$

## Assistant

Pliki są na GitHubie ale Vercel serwuje 404. Sprawdźmy co się dzieje. Wklej:

```bash
ls app/
```

Pokaż mi co wypluje. Chcę sprawdzić czy `app/page.tsx` i `app/layout.tsx` faktycznie istnieją w repo. Też wejdź na Vercel → **Deployments** → kliknij ostatni deployment → **Build Logs** i daj screena z logów builda.

## Human

192:kursnaldek miuoshk$ ls app/
favicon.ico     globals.css     layout.tsx      page.tsx
192:kursnaldek miuoshk$ 

01:22:05.492 Running build in Washington, D.C., USA (East) – iad1
01:22:05.492 Build machine configuration: 2 cores, 8 GB
01:22:05.621 Cloning github.com/miuoshk/KursNaLDEK (Branch: main, Commit: b7834a9)
01:22:05.931 Cloning completed: 310.000ms
01:22:06.877 Restored build cache from previous deployment (8nFwv5SDWPMgciQSKsKFmqw6aLCS)
01:22:07.143 Running "vercel build"
01:22:07.749 Vercel CLI 50.38.2
01:22:08.281 Installing dependencies...
01:22:09.452 
01:22:09.453 up to date in 936ms
01:22:09.453 
01:22:09.454 151 packages are looking for funding
01:22:09.454   run `npm fund` for details
01:22:09.485 Running "npm run build"
01:22:09.582 
01:22:09.583 > temp-app@0.1.0 build
01:22:09.583 > next build
01:22:09.583 
01:22:10.156 Attention: Next.js now collects completely anonymous telemetry regarding usage.
01:22:10.156 This information is used to shape Next.js' roadmap and prioritize features.
01:22:10.156 You can learn more, including how to opt-out if you'd not like to participate in this anonymous program, by visiting the following URL:
01:22:10.157 https://nextjs.org/telemetry
01:22:10.157 
01:22:10.173 ▲ Next.js 16.2.2 (Turbopack)
01:22:10.173 
01:22:10.202   Creating an optimized production build ...
01:22:14.700 ✓ Compiled successfully in 4.3s
01:22:14.704   Running TypeScript ...
01:22:17.291   Finished TypeScript in 2.6s ...
01:22:17.294   Collecting page data using 1 worker ...
01:22:17.613   Generating static pages using 1 worker (0/4) ...
01:22:17.724   Generating static pages using 1 worker (1/4) 
01:22:17.728   Generating static pages using 1 worker (2/4) 
01:22:17.728   Generating static pages using 1 worker (3/4) 
01:22:17.728 ✓ Generating static pages using 1 worker (4/4) in 114ms
01:22:17.732   Finalizing page optimization ...
01:22:17.739 
01:22:17.741 Route (app)
01:22:17.741 ┌ ○ /
01:22:17.742 └ ○ /_not-found
01:22:17.742 
01:22:17.742 
01:22:17.742 ○  (Static)  prerendered as static content
01:22:17.743 
01:22:18.277 Build Completed in /vercel/output [10s]
01:22:18.383 Deploying outputs...
01:22:19.983 Deployment completed
01:22:20.962 Creating build cache...
01:22:44.151 Created build cache: 23s
01:22:44.151 Uploading build cache [182.33 MB]
01:22:47.625 Build cache uploaded: 3.473s

## Assistant

Build jest idealny — "Compiled successfully", route `/` istnieje, deployment completed. Ten 404 to był iframe Vercela w dashboardzie.

Wejdź bezpośrednio w przeglądarkę na:

```
https://kurs-na-ldek.vercel.app
```

Powinno działać. Jeśli nadal 404, spróbuj:

```
https://kurs-na-ldek-poqj5b4f2-milosz-krysiaks-projects.vercel.app
```

(ten URL z deployment logu). Daj znać co widzisz — ale 99% szans że działa i to był tylko bug preview w dashboardzie Vercela. A teraz idź spać, jest prawie 2 w nocy.

## Human

404 xD

## Assistant

Dziwne — build przeszedł, route `/` jest. Sprawdź jedną rzecz w Vercel:

**Settings → General → Framework Preset** — upewnij się że jest **Next.js** (nie "Other").

Jeśli jest Next.js, to wejdź w **Settings → General** i sprawdź pole **Root Directory** — powinno być puste (nie `temp-app` ani żaden subfolder).

Daj screena z tych ustawień. Podejrzewam że Vercel myśli że root to coś innego niż jest.

## Human

nie ma nigdzie tego framework preset

## Assistant

Wejdź w Vercel → Twój projekt → **Settings** (w lewym menu) → scroll down do **"Build & Development Settings"**. Daj screena tego co tam widzisz.

Też kliknij **Deployments** → ostatni deployment → kliknij trzy kropki **"..."** → **Redeploy**. Czasem pierwszy deploy po podłączeniu repo ma glitch.

## Human

zmieniłem z other. na next.js

## Assistant

Teraz kliknij **Redeploy** (Deployments → ostatni → "..." → Redeploy). Poczekaj aż build przejdzie i wejdź na `https://kurs-na-ldek.vercel.app`. Powinno działać.

## Human

uff. mamy to! cała checklista startyowa w cursorze czy cos jeszcze brakuje?

[attachment: Zrzut ekranu 2026-04-6 o 01.31.13.png]

## Assistant

Działa! Checklist startowej:

- Git → GitHub → Vercel auto-deploy — działa
- Next.js 16 + TypeScript + Tailwind — działa
- Wszystkie pakiety zainstalowane — działa
- `.cursorrules` w roocie — jest
- `.env.local` z kluczami — jest (upewnij się że masz prawdziwe klucze Supabase, nie placeholdery)
- `.env.local` w `.gitignore` — jest

**Brakuje jednej rzeczy:** wklej zmienne środowiskowe w Vercelu. Wejdź w **Settings → Environment Variables** i dodaj te same 6 zmiennych co w `.env.local` (Supabase URL, anon key, service role key, Stripe keys). Bez tego produkcyjny build nie będzie mógł łączyć się z bazą.

Jak to zrobisz — masz kompletny fundament. Idź spać, jutro zaczynamy budować prawdziwą aplikację.

## Human

wklejone, stripe jeszcze nie wkleiłem bo nie pokonfigurowałem. doda się później. supabase jest. przygotuj 1 krok

## Assistant

Dobra, Faza 1, Krok 1: **Design tokens + Supabase schema + base layout setup.**

Przygotuję Ci trzy rzeczy:
1. Pliki konfiguracyjne (tailwind, globals.css, utility helpers) — do wrzucenia w repo
2. SQL schema — do wklejenia w Supabase SQL Editor
3. Prompt do Cursora na zbudowanie layoutu (sidebar + topbar)

**Claude created `tailwind.config.ts`**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#002A27",
          "card-1": "#1E3F44",
          "card-2": "#1F4F5A",
          accent: "#003932",
          "accent-2": "#274E34",
          sage: "#367368",
          gold: "#C9A84C",
        },
        success: "#4ADE80",
        error: "#F87171",
        warning: "#FBBF24",
      },
      fontFamily: {
        heading: ['"DM Serif Display"', "serif"],
        body: ['"DM Sans"', "sans-serif"],
        mono: ['"DM Mono"', "monospace"],
      },
      borderRadius: {
        card: "14px",
        btn: "8px",
        pill: "24px",
      },
      fontSize: {
        "heading-xl": ["28px", { lineHeight: "1.2", fontWeight: "400" }],
        "heading-lg": ["24px", { lineHeight: "1.25", fontWeight: "400" }],
        "heading-md": ["20px", { lineHeight: "1.3", fontWeight: "400" }],
        "heading-sm": ["18px", { lineHeight: "1.35", fontWeight: "400" }],
        "body-lg": ["17px", { lineHeight: "1.55", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "1.55", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "1.5", fontWeight: "400" }],
        "body-xs": ["11px", { lineHeight: "1.45", fontWeight: "400" }],
      },
      keyframes: {
        "pulse-gold": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        "slide-up": {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-left": {
          "0%": { transform: "translateX(12px)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        "slide-up": "slide-up 0.3s ease-out",
        "slide-left": "slide-left 0.25s ease-out",
        "fade-in": "fade-in 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;

```

**Claude created `globals.css`**

```css
@import "tailwindcss";
@import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display&display=swap");

/* ============================================
   CSS CUSTOM PROPERTIES — SINGLE SOURCE OF TRUTH
   ============================================ */
:root {
  /* Brand colors */
  --brand-bg: #002A27;
  --brand-card-1: #1E3F44;
  --brand-card-2: #1F4F5A;
  --brand-accent: #003932;
  --brand-accent-2: #274E34;
  --brand-sage: #367368;
  --brand-gold: #C9A84C;

  /* Semantic colors */
  --success: #4ADE80;
  --error: #F87171;
  --warning: #FBBF24;

  /* Text colors */
  --text-primary: #FFFFFF;
  --text-secondary: rgba(255, 255, 255, 0.65);
  --text-muted: rgba(255, 255, 255, 0.4);

  /* Borders */
  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-light: rgba(255, 255, 255, 0.1);

  /* Sidebar */
  --sidebar-width: 260px;
  --sidebar-collapsed-width: 64px;

  /* Topbar */
  --topbar-height: 56px;
}

/* ============================================
   BASE STYLES
   ============================================ */
html {
  font-family: "DM Sans", sans-serif;
  font-size: 15px;
  line-height: 1.55;
  color: var(--text-primary);
  background-color: var(--brand-bg);
}

body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ============================================
   SCROLLBAR (subtle, on-brand)
   ============================================ */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* ============================================
   SELECTION
   ============================================ */
::selection {
  background: rgba(201, 168, 76, 0.3);
  color: #FFFFFF;
}

/* ============================================
   FOCUS STATES (accessibility)
   ============================================ */
:focus-visible {
  outline: 2px solid var(--brand-gold);
  outline-offset: 2px;
  border-radius: 4px;
}

/* ============================================
   UTILITY: text colors as Tailwind doesn't know CSS vars
   ============================================ */
.text-primary {
  color: var(--text-primary);
}

.text-secondary {
  color: var(--text-secondary);
}

.text-muted {
  color: var(--text-muted);
}

```

**Claude created `utils.ts`**

```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes safely — handles conflicts like
 * cn("px-4", "px-6") → "px-6" (not "px-4 px-6")
 *
 * Usage: <div className={cn("base-class", condition && "conditional-class")} />
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

```

**Claude created `client.ts`**

```typescript
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

```

**Claude created `server.ts`**

```typescript
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method is called from Server Components
            // where cookies can't be set. This can be ignored if
            // middleware refreshes user sessions.
          }
        },
      },
    }
  );
}

```

**Claude created `layout.tsx`**

```tsx
import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display, DM_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kurs na LDEK — Platforma do nauki",
  description:
    "Adaptacyjna platforma przygotowująca do egzaminów medycznych. Każde pytanie przybliża Cię do celu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${dmSans.variable} ${dmSerifDisplay.variable} ${dmMono.variable}`}
    >
      <body className="font-body bg-brand-bg text-white antialiased">
        {children}
      </body>
    </html>
  );
}

```

**Claude created `supabase-schema.sql`**

```sql
-- ============================================
-- KURS NA LDEK — DATABASE SCHEMA
-- Paste this into Supabase SQL Editor → Run
-- ============================================

-- ============================================
-- 1. PROFILES (extends Supabase Auth)
-- ============================================
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  avatar_initials TEXT,
  current_year INT DEFAULT 1,
  current_track TEXT DEFAULT 'stomatologia',
  current_product TEXT DEFAULT 'knnp', -- knnp | ldek
  daily_goal INT DEFAULT 25,
  xp INT DEFAULT 0,
  current_streak INT DEFAULT 0,
  longest_streak INT DEFAULT 0,
  last_active_date DATE,
  rank_tier TEXT DEFAULT 'praktykant',
  notifications_reviews BOOLEAN DEFAULT true,
  notifications_weekly BOOLEAN DEFAULT false,
  theme TEXT DEFAULT 'dark',
  stripe_customer_id TEXT,
  subscription_status TEXT DEFAULT 'inactive',
  subscription_ends_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name, avatar_initials)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email),
    UPPER(LEFT(COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email), 1) ||
          LEFT(SPLIT_PART(COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email), ' ', 2), 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================
-- 2. CONTENT STRUCTURE
-- ============================================
CREATE TABLE subjects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  icon_name TEXT DEFAULT 'book-open',
  year INT NOT NULL,
  track TEXT NOT NULL DEFAULT 'stomatologia',
  product TEXT NOT NULL DEFAULT 'knnp', -- knnp | ldek
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE topics (
  id TEXT PRIMARY KEY,
  subject_id TEXT REFERENCES subjects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  display_order INT DEFAULT 0,
  question_count INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE questions (
  id TEXT PRIMARY KEY,
  topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_option_id TEXT NOT NULL,
  explanation TEXT NOT NULL,
  difficulty TEXT DEFAULT 'srednie',
  source_exam TEXT,
  source_code TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_questions_topic ON questions(topic_id);
CREATE INDEX idx_questions_difficulty ON questions(difficulty);

-- ============================================
-- 3. USER PROGRESS & SPACED REPETITION
-- ============================================
CREATE TABLE user_question_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  question_id TEXT REFERENCES questions(id) ON DELETE CASCADE,
  stability FLOAT DEFAULT 0,
  difficulty_rating FLOAT DEFAULT 0.3,
  elapsed_days INT DEFAULT 0,
  scheduled_days INT DEFAULT 0,
  reps INT DEFAULT 0,
  lapses INT DEFAULT 0,
  state TEXT DEFAULT 'new',
  next_review TIMESTAMPTZ,
  times_answered INT DEFAULT 0,
  times_correct INT DEFAULT 0,
  last_answered_at TIMESTAMPTZ,
  last_confidence TEXT,
  UNIQUE(user_id, question_id)
);

CREATE INDEX idx_uqp_next_review ON user_question_progress(user_id, next_review);
CREATE INDEX idx_uqp_state ON user_question_progress(user_id, state);

-- ============================================
-- 4. SESSIONS
-- ============================================
CREATE TABLE study_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  subject_id TEXT REFERENCES subjects(id),
  mode TEXT NOT NULL,
  total_questions INT NOT NULL,
  correct_answers INT DEFAULT 0,
  accuracy FLOAT,
  duration_seconds INT,
  xp_earned INT DEFAULT 0,
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  is_completed BOOLEAN DEFAULT false
);

CREATE TABLE session_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES study_sessions(id) ON DELETE CASCADE,
  question_id TEXT REFERENCES questions(id),
  selected_option_id TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL,
  confidence TEXT,
  time_spent_seconds INT,
  question_order INT,
  answered_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_session_answers_session ON session_answers(session_id);

-- ============================================
-- 5. GAMIFICATION
-- ============================================
CREATE TABLE achievements (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT DEFAULT 'award',
  category TEXT,
  target_value INT DEFAULT 1,
  xp_reward INT DEFAULT 0
);

CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id TEXT REFERENCES achievements(id),
  progress INT DEFAULT 0,
  unlocked BOOLEAN DEFAULT false,
  unlocked_at TIMESTAMPTZ,
  UNIQUE(user_id, achievement_id)
);

CREATE TABLE daily_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_date DATE NOT NULL,
  subject_id TEXT REFERENCES subjects(id),
  description TEXT NOT NULL,
  target_questions INT DEFAULT 15,
  target_accuracy FLOAT DEFAULT 0.7,
  xp_reward INT DEFAULT 50,
  challenge_type TEXT DEFAULT 'daily'
);

CREATE TABLE user_challenge_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  challenge_id UUID REFERENCES daily_challenges(id),
  questions_answered INT DEFAULT 0,
  accuracy FLOAT,
  completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, challenge_id)
);

-- ============================================
-- 6. DISCUSSIONS
-- ============================================
CREATE TABLE question_discussions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id TEXT REFERENCES questions(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  upvotes INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  is_deleted BOOLEAN DEFAULT false
);

-- ============================================
-- 7. ROW LEVEL SECURITY
-- ============================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_question_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_challenge_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_discussions ENABLE ROW LEVEL SECURITY;

-- Profiles: users read/update own
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Content: readable by all authenticated
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated can read subjects"
  ON subjects FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated can read topics"
  ON topics FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated can read questions"
  ON questions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated can read achievements"
  ON achievements FOR SELECT TO authenticated USING (true);
CREATE POLICY "Authenticated can read challenges"
  ON daily_challenges FOR SELECT TO authenticated USING (true);

-- User data: own data only
CREATE POLICY "Users own progress SELECT"
  ON user_question_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own progress INSERT"
  ON user_question_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own progress UPDATE"
  ON user_question_progress FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users own sessions SELECT"
  ON study_sessions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own sessions INSERT"
  ON study_sessions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own sessions UPDATE"
  ON study_sessions FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users own session_answers SELECT"
  ON session_answers FOR SELECT USING (
    session_id IN (SELECT id FROM study_sessions WHERE user_id = auth.uid())
  );
CREATE POLICY "Users own session_answers INSERT"
  ON session_answers FOR INSERT WITH CHECK (
    session_id IN (SELECT id FROM study_sessions WHERE user_id = auth.uid())
  );

CREATE POLICY "Users own achievements SELECT"
  ON user_achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own achievements INSERT"
  ON user_achievements FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own achievements UPDATE"
  ON user_achievements FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users own challenge_progress SELECT"
  ON user_challenge_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own challenge_progress INSERT"
  ON user_challenge_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own challenge_progress UPDATE"
  ON user_challenge_progress FOR UPDATE USING (auth.uid() = user_id);

-- Discussions: all authenticated can read, own can write
CREATE POLICY "Authenticated can read discussions"
  ON question_discussions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Users can create discussions"
  ON question_discussions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own discussions"
  ON question_discussions FOR UPDATE USING (auth.uid() = user_id);

-- ============================================
-- 8. SEED DATA — KNNP SUBJECTS (Nauki Podstawowe)
-- ============================================
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('anatomia', 'Anatomia', 'Anatomia', 'bone', 1, 'stomatologia', 'knnp', 1),
  ('histologia', 'Histologia i embriologia', 'Histologia', 'microscope', 1, 'stomatologia', 'knnp', 2),
  ('biofizyka', 'Biofizyka', 'Biofizyka', 'zap', 1, 'stomatologia', 'knnp', 3),
  ('chemia', 'Chemia medyczna', 'Chemia', 'flask-conical', 1, 'stomatologia', 'knnp', 4),
  ('biochemia', 'Biochemia', 'Biochemia', 'dna', 2, 'stomatologia', 'knnp', 5),
  ('fizjologia', 'Fizjologia', 'Fizjologia', 'heart-pulse', 2, 'stomatologia', 'knnp', 6),
  ('mikrobiologia', 'Mikrobiologia i immunologia', 'Mikrobiologia', 'bug', 2, 'stomatologia', 'knnp', 7),
  ('farmakologia', 'Farmakologia', 'Farmakologia', 'pill', 3, 'stomatologia', 'knnp', 8),
  ('patofizjologia', 'Patofizjologia', 'Patofizjologia', 'activity', 3, 'stomatologia', 'knnp', 9),
  ('patologia', 'Patomorfologia', 'Patomorfologia', 'scan', 3, 'stomatologia', 'knnp', 10);

-- ============================================
-- DONE! Schema ready.
-- ============================================

```

**Claude created `CURSOR-PROMPT-LAYOUT.md`**

```markdown
# CURSOR PROMPT — Dashboard Layout (Sidebar + Topbar)
# Wklej to do Cursor Composer jako prompt. Dodaj do kontekstu: .cursorrules, tailwind.config.ts, app/globals.css, lib/utils.ts

---

Build the main dashboard layout for "Kurs na LDEK" learning platform. This layout wraps all authenticated pages (everything except login/register).

## File structure to create:

```
app/(dashboard)/layout.tsx          — Dashboard layout with sidebar + topbar + main area
features/shared/components/Sidebar.tsx      — Left sidebar navigation
features/shared/components/TopBar.tsx       — Top navigation bar
features/shared/components/SidebarLink.tsx  — Individual nav link component
```

## Design specs:

### Sidebar (left, 260px wide, collapsible to 64px):
- Background: bg-brand-bg with a right border of rgba(255,255,255,0.06)
- Top section: "Kurs na LDEK" wordmark in font-heading text-brand-gold, 16px
- Below: user avatar circle (40px, bg-brand-accent-2, text-brand-gold, font-mono font-semibold) showing initials "MN" + name "Marek Nowak" + subtitle "ROK 2 · STOMATOLOGIA" in text-body-xs text-secondary
- Navigation items, each with a lucide-react icon (20px) + label:
  - Pulpit (LayoutDashboard icon)
  - Moje przedmioty (BookOpen icon)
  - Sesja nauki (Brain icon)
  - Statystyki (BarChart3 icon)
  - Streak i cel dzienny (Flame icon)
  - Ustawienia (Settings icon)
- Active state: gold left border (3px), text-brand-gold, icon color brand-gold
- Hover state: bg-white/[0.04] transition-colors duration-200
- Bottom of sidebar: tagline "Kazdę pytanie przybliza Cie do celu." in font-body text-body-xs italic text-muted
- Sidebar is collapsible: a small chevron toggle button at the top-right. When collapsed, show only icons (64px width), tooltips on hover.
- Use Zustand store for sidebar collapsed state, persist to localStorage.

### TopBar (sticky top, 56px height):
- Background: bg-brand-bg with bottom border rgba(255,255,255,0.06)
- Left: breadcrumb text "Rok 2 > Biochemia" in font-body text-body-sm text-secondary. Separator: ChevronRight icon, 12px, text-muted.
- Right cluster:
  - Search trigger: Search icon + "Szukaj..." + kbd "Ctrl+K" badge, bg-brand-card-1, rounded-btn, text-secondary, ~200px wide
  - Notification bell icon (Bell from lucide), with optional gold dot
  - Streak: Flame icon (text-brand-gold) + "14 dni" in font-mono text-brand-gold
  - User avatar circle (32px, same style as sidebar but smaller)

### Main content area:
- Takes remaining width after sidebar
- Padding: p-8
- Scrollable (overflow-y-auto, full height minus topbar)
- Background: bg-brand-bg

### General rules:
- Use the cn() helper from lib/utils.ts for all conditional classes
- Use lucide-react for ALL icons, monoline style
- Font classes: font-heading for titles, font-body for text, font-mono for numbers
- All text in Polish
- Use "use client" only where truly needed (sidebar collapse state, click handlers)
- Dashboard layout should be a server component that imports client components
- Responsive: on screens < 1024px, sidebar auto-collapses
- Transitions: all hover/state changes use duration-200 ease

### DO NOT:
- Use emoji anywhere
- Use Inter, Poppins, or system fonts
- Add decorative gradients or blobs
- Use inline styles
- Put everything in one file — split into the components listed above

```

_[Claude used bash_tool]_

**Claude shared: krok1-pliki.tar.gz**

_[Artifact: krok1-pliki.tar]_

_[Claude used bash_tool]_

**Claude shared: supabase-schema.sql, CURSOR-PROMPT-LAYOUT.md**

_[Artifact: supabase-schema, CURSOR-PROMPT-LAYOUT]_

Masz trzy deliverables:

---

**Do zrobienia teraz (albo jutro rano):**

**Krok A — Wrzuć pliki do projektu.** Rozpakuj `krok1-pliki.tar.gz` i podmień/dodaj pliki w swoim repo:

```bash
cd ~/Documents/Cursor/kursnaldek
```

Podmień te pliki (nadpisz istniejące):
- `tailwind.config.ts` — design system z kolorami, fontami, animacjami
- `app/globals.css` — fonty Google, scrollbar, selection, focus states
- `app/layout.tsx` — root layout z fontami przez next/font (lepsze niż @import)

Dodaj nowe:
- `lib/utils.ts` — helper `cn()` do Tailwind klas
- `lib/supabase/client.ts` — klient Supabase dla komponentów klienckich
- `lib/supabase/server.ts` — klient Supabase dla server components

**Krok B — Wklej SQL w Supabase.** Wejdź na app.supabase.com → Twój projekt → **SQL Editor** (ikona terminala w lewym menu) → New Query → wklej CAŁĄ zawartość `supabase-schema.sql` → kliknij **Run**. To stworzy wszystkie tabele, indexy, RLS policies, trigger na auto-tworzenie profilu, i seed data z 10 przedmiotami KNNP.

**Krok C — Zbuduj layout w Cursorze.** Otwórz `CURSOR-PROMPT-LAYOUT.md`, skopiuj treść, wklej do Cursor Composer. Przed wklejeniem dodaj do kontekstu (przycisk "+" w Composerze): `.cursorrules`, `tailwind.config.ts`, `app/globals.css`, `lib/utils.ts`. Puść Cursora — powinien stworzyć sidebar, topbar i dashboard layout.

Po tym `npm run dev` → zobaczysz ciemny layout z sidebarem i topbarem w Twoich brandowych kolorach. Wtedy pushuj i dawaj screena — lecimy dalej z Krokiem 2 (auth flow + strona "Moje przedmioty").

## Human

Zrobione, wyskoczył błąd z czcionkami: ## Error Type
Build Error

## Error Message
Parsing CSS source code failed

## Build Output
./Documents/Cursor/kursnaldek/app/globals.css:529:8
Parsing CSS source code failed
527 | }
528 | }
> 529 | @import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;50...
| ^
530 | :root {
531 | --brand-bg: #002A27;
532 | --brand-card-1: #1E3F44;

@import rules must precede all rules aside from @charset and @layer statements

Generated code of PostCSS transform of file content of Documents/Cursor/kursnaldek/app/globals.css:
./Documents/Cursor/kursnaldek/app/globals.css:529:8
527 | }
528 | }
> 529 | @import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;50...
| ^
530 | :root {
531 | --brand-bg: #002A27;
532 | --brand-card-1: #1E3F44;

Import trace:
Client Component Browser:
./Documents/Cursor/kursnaldek/app/globals.css [Client Component Browser]
./Documents/Cursor/kursnaldek/app/layout.tsx [Server Component]

Next.js version: 16.2.2 (Turbopack)


Cursor obszedł to tak:

Oto co było nie tak i co zrobiłem.
Przyczyna: W CSS każdy `@import` (także `@import url(...)` z Google Fonts) musi być na początku pliku, zanim pojawią się inne reguły. Po `@import "tailwindcss"` bundler wstawia ogromny wygenerowany CSS, więc drugi `@import` czcionek kończył się w „środku” arkusza i parser zgłaszał błąd.
Rozwiązanie: Usunąłem `@import` z Google Fonts z `globals.css`. Czcionki i tak ładujesz przez `next/font/google` w `app/layout.tsx` (`--font-body`, `--font-heading`, `--font-mono`), więc zewnętrzny import był zbędny i dublował ładowanie.
Dopasowanie stylów:
* W `globals.css` dla `html` ustawiłem `font-family: var(--font-body), …`.
* W `tailwind.config.ts` `fontFamily` dla `heading`, `body` i `mono` wskazuje na te same zmienne (z sensownymi fallbackami).
`npm run build` przechodzi bez błędu parsowania CSS.


ale wciaz czcionek naszych nie ma XD

Lećmy z kolejnym krokiem i dodajmy czcionki też

## Assistant

Problem jest w `tailwind.config.ts` — fontFamily wskazuje na nazwy fontów jako stringi zamiast na CSS variables które `next/font` ustawia. Szybki fix:

W `tailwind.config.ts` zmień sekcję `fontFamily` na:

```typescript
fontFamily: {
  heading: ["var(--font-heading)", "serif"],
  body: ["var(--font-body)", "sans-serif"],
  mono: ["var(--font-mono)", "monospace"],
},
```

I w `globals.css` upewnij się że `html` ma:

```css
html {
  font-family: var(--font-body), "DM Sans", sans-serif;
}
```

Zrób to ręcznie w Cursorze (to 3 linijki), odpal `npm run dev` i sprawdź czy fonty działają. Jak tak — pushuj i lecimy z Krokiem 2.

---

**Krok 2: Auth flow + strona "Moje przedmioty"**

Przygotowałem Ci prompt do Cursora:

**Claude created `CURSOR-PROMPT-STEP2.md`**

```markdown
# CURSOR PROMPT — Step 2: Auth Flow + "Moje przedmioty" page
# Add to Composer context: .cursorrules, tailwind.config.ts, app/globals.css, lib/utils.ts, lib/supabase/client.ts, lib/supabase/server.ts, app/(dashboard)/layout.tsx, features/shared/components/Sidebar.tsx

---

## TASK A: Auth middleware + login page

### Files to create:

```
middleware.ts                              — Auth redirect middleware (root level, next to package.json)
app/(auth)/layout.tsx                      — Auth layout (centered, no sidebar)
app/(auth)/login/page.tsx                  — Login page
app/(auth)/register/page.tsx               — Register page
features/auth/components/LoginForm.tsx      — Login form (client component)
features/auth/components/RegisterForm.tsx   — Register form (client component)
features/auth/actions.ts                   — Server actions for login/register
```

### middleware.ts specs:
- Use @supabase/ssr createServerClient to check session
- If no session AND path starts with /(dashboard) routes → redirect to /login
- If session AND path is /login or /register → redirect to /
- Matcher: everything except static files, _next, favicon

### Auth layout (app/(auth)/layout.tsx):
- Full-screen centered layout, bg-brand-bg
- Card in center: bg-brand-card-1, rounded-card, p-8, max-w-md, w-full
- "Kurs na LDEK" wordmark above the card in font-heading text-brand-gold text-heading-md
- Tagline below wordmark: "Kazde pytanie przybliza Cie do celu." in text-body-sm text-muted italic

### Login page:
- Heading: "Zaloguj sie" in font-heading text-heading-lg
- Fields: Email, Haslo (password)
- Input styling: bg-brand-bg border border-[rgba(255,255,255,0.1)] rounded-btn px-4 py-3 text-white font-body placeholder:text-muted focus:border-brand-gold focus:outline-none transition-colors
- Submit button: "Zaloguj sie" — bg-brand-gold text-brand-bg font-body font-semibold rounded-btn px-6 py-3 w-full hover:brightness-110 transition
- Link below: "Nie masz konta? Zarejestruj sie" → /register, text-brand-sage hover:text-brand-gold

### Register page:
- Same layout as login
- Fields: Imie i nazwisko, Email, Haslo, Powtorz haslo
- Submit: "Zaloz konto"
- Link: "Masz juz konto? Zaloguj sie" → /login

### Server actions (features/auth/actions.ts):
- "use server"
- loginAction(formData: FormData): call supabase.auth.signInWithPassword, redirect to / on success, return error on failure
- registerAction(formData: FormData): call supabase.auth.signUp with display_name in metadata, redirect to / on success
- logoutAction(): call supabase.auth.signOut, redirect to /login
- Use the server supabase client from lib/supabase/server.ts
- Validate inputs with Zod schemas

---

## TASK B: "Moje przedmioty" page (subject selection grid)

### Files to create:

```
app/(dashboard)/page.tsx                           — Redirect to /przedmioty
app/(dashboard)/przedmioty/page.tsx                — "Moje przedmioty" server component
features/subjects/components/SubjectCard.tsx        — Individual subject card
features/subjects/components/SubjectGrid.tsx        — Grid of subject cards
features/subjects/components/OverallProgress.tsx    — Overall progress bar card
features/subjects/types.ts                         — Type definitions
```

### Page specs:

**app/(dashboard)/page.tsx:**
- Simple redirect to /przedmioty using redirect() from next/navigation

**app/(dashboard)/przedmioty/page.tsx:**
- Server component
- Fetch subjects from Supabase where product = 'knnp', ordered by display_order
- Fetch user profile for current user
- Page heading: "Moje przedmioty" in font-heading text-heading-xl
- Subtitle: "Rok {year} · Stomatologia" in text-body-md text-secondary

**OverallProgress component (full-width card above grid):**
- Card: bg-brand-card-1 rounded-card p-6
- Left: "POSTEP OGOLNY ROKU {year}" in uppercase text-body-xs tracking-widest text-muted, then large "0%" in font-mono text-3xl text-brand-gold (will be dynamic later)
- Right: "0 / {total} LICZBA PYTAN" in font-mono text-lg text-secondary
- Below: segmented progress bar (3 segments: green=mastered, gold=review, gray=new), all gray for now since no progress data yet
- Legend below bar: three dots with labels "Opanowane", "Powtorki", "Do nauki" in text-body-xs text-muted

**SubjectGrid component:**
- CSS grid: grid-cols-3 on desktop (xl+), grid-cols-2 on md, grid-cols-1 on mobile
- Gap: gap-4

**SubjectCard component (for each subject):**
- Card: bg-brand-card-1 rounded-card p-5 hover:border-brand-sage/30 border border-[rgba(255,255,255,0.06)] transition-all duration-200 cursor-pointer group
- Top row: lucide icon (dynamic by icon_name from DB, 20px, text-secondary group-hover:text-brand-gold transition-colors) + mastery "0%" in font-mono text-lg text-secondary on the right + label "MISTRZOSTWO" in text-body-xs text-muted below percentage
- Subject name: font-body text-body-lg font-semibold text-white mt-3
- Stats row: "{question_count} pytan · {topic_count} dzialow" in text-body-sm text-muted (for now question_count is 0 since no questions seeded)
- Progress bar: thin 4px bar, rounded-full, bg-[rgba(255,255,255,0.06)], 0% fill for now
- Bottom row: "Ostatnio: —" in text-body-xs text-muted on left, CTA "Otworz →" in text-body-sm text-brand-sage hover:text-brand-gold font-medium on right
- Wrap entire card in a Link to /przedmioty/{subject.id}

**Dynamic icon mapping:**
Create a simple lookup in SubjectCard:
```typescript
import { BookOpen, Bone, Microscope, Zap, FlaskConical, Dna, HeartPulse, Bug, Pill, Activity, Scan } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<any>> = {
  'book-open': BookOpen,
  'bone': Bone,
  'microscope': Microscope,
  'zap': Zap,
  'flask-conical': FlaskConical,
  'dna': Dna,
  'heart-pulse': HeartPulse,
  'bug': Bug,
  'pill': Pill,
  'activity': Activity,
  'scan': Scan,
}
```

### Types (features/subjects/types.ts):
```typescript
export interface Subject {
  id: string
  name: string
  short_name: string
  icon_name: string
  year: number
  track: string
  product: string
  display_order: number
}

export interface SubjectWithProgress extends Subject {
  question_count: number
  topic_count: number
  mastery_percentage: number
  last_studied_at: string | null
  due_reviews: number
}
```

### DO NOT:
- Use emoji anywhere
- Add placeholder images or decorative elements
- Use any font other than DM Serif Display, DM Sans, DM Mono
- Put more than 150 lines in any single file — split into components
- Hardcode subject data — always fetch from Supabase
- Skip error handling — show a graceful error state if Supabase fetch fails
- Forget "use client" on form components (LoginForm, RegisterForm)

```

**Claude shared: CURSOR-PROMPT-STEP2.md**

_[Artifact: CURSOR-PROMPT-STEP2]_

Najpierw fix fontów (3 minuty), potem ten prompt.

**Kolejność:**

1. Zmień `fontFamily` w `tailwind.config.ts` na `var(--font-*)` jak napisałem wyżej
2. Sprawdź czy fonty działają na `localhost:3000`
3. Upewnij się że SQL schema jest wklejona w Supabase (SQL Editor → Run) — jeśli jeszcze nie, zrób to teraz
4. Wklej `CURSOR-PROMPT-STEP2.md` do Composer — ale **podziel na dwa prompty**:
   - Pierwszy prompt: wytnij tylko **TASK A** (auth) i wklej. Poczekaj aż skończy, przetestuj login/register
   - Drugi prompt: wytnij **TASK B** (Moje przedmioty) i wklej. Poczekaj, przetestuj

Nie wklejaj całego na raz — Cursor lepiej robi gdy dostaje jeden task per prompt.

Po każdym tassku `npm run dev` → sprawdź → jak działa, pushuj. Daj screeny jak będziesz miał login page i stronę z przedmiotami — lecimy dalej.

## Human

nadal są jakieś generyczne fonty xd

[attachment: Zrzut ekranu 2026-04-6 o 11.00.01.png]

## Assistant

Sprawdźmy co się dzieje. Otwórz przeglądarkę na `localhost:3000`, kliknij prawym → **Inspect** → zakładka **Elements** → kliknij na element `<html>`. Pokaż mi jakie klasy/style ma tag `<html>` — chcę zobaczyć czy CSS variables się ustawiają.

Albo szybciej — wklej to w terminalu Cursora:

```bash
cat tailwind.config.ts | grep -A 4 "fontFamily"
```

I:

```bash
cat app/layout.tsx | grep -A 2 "className"
```

Daj mi output obu — zobaczę gdzie jest disconnect.

## Human

lement.style {
1. 
}
.p-8 {
1. padding: __calc__(__var__(--spacing) * 8);
}
.overflow-y-auto {
1. overflow-y: auto;
}
.flex-1 {
1. flex: 1;
}
.min-h-0 {
1. min-height: __calc__(__var__(--spacing) * 0);
}
*, :after, :before, ::backdrop {
1. box-sizing: border-box;
2. border: 0 solid;
3. margin: 0;
4. ~~padding: 0;~~
}
user agent stylesheet
main {
1. display: block;
2. unicode-bidi: isolate;
}
body {
1. -webkit-font-smoothing: antialiased;
2. -moz-osx-font-smoothing: ~~grayscale~~;
3. min-height: 100vh;
4. margin: 0;
5. padding: 0;
}
.antialiased {
1. ~~-webkit-font-smoothing: antialiased;~~
2. -moz-osx-font-smoothing: ~~grayscale~~;
}
.text-white {
1. color: __var__(--color-white);
}
:root {
1. --brand-bg: #002a27;
2. --brand-card-1: #1e3f44;
3. --brand-card-2: #1f4f5a;
4. --brand-accent: #003932;
5. --brand-accent-2: #274e34;
6. --brand-sage: #367368;
7. --brand-gold: #c9a84c;
8. --success: #4ade80;
9. --error: #f87171;
10. --warning: #fbbf24;
11. --text-primary: #fff;
12. --text-secondary: #ffffffa6;
13. --text-muted: #fff6;
14. --border-subtle: #ffffff0f;
15. --border-light: #ffffff1a;
16. --sidebar-width: 260px;
17. --sidebar-collapsed-width: 64px;
18. --topbar-height: 56px;
}
.dm_mono_aa74f99e-module__EvQv5a__variable {
1. --font-mono: "DM Mono", "DM Mono Fallback";
}
.dm_serif_display_a47203d9-module__5dPWla__variable {
1. --font-heading: "DM Serif Display", "DM Serif Display Fallback";
}
.dm_sans_a10ed8d9-module__emP2GW__variable {
1. --font-body: "DM Sans", "DM Sans Fallback";
}
html {
1. font-family: __var__(--font-body), "DM Sans", sans-serif;
2. ~~color: ~~__~~var~~__~~(--text-primary);~~
3. background-color: __var__(--brand-bg);
4. font-size: 15px;
5. line-height: 1.55;
}
html, :host {
1. -webkit-text-size-adjust: 100%;
2. tab-size: 4;
3. ~~line-height: 1.5;~~
4. ~~font-family: ~~__~~var~~__~~(--default-font-family);~~
5. font-feature-settings: __var__(--default-font-feature-settings, normal);
6. font-variation-settings: __var__(--default-font-variation-settings, normal);
7. -webkit-tap-highlight-color: transparent;
}
:root, :host {
1. --font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
2. ~~--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;~~
3. --color-white: #fff;
4. --spacing: .25rem;
5. --text-xs: .75rem;
6. --text-xs--line-height: __calc__(1 / .75);
7. --text-sm: .875rem;
8. --text-sm--line-height: __calc__(1.25 / .875);
9. --font-weight-medium: 500;
10. --font-weight-semibold: 600;
11. --ease-out: cubic-bezier(0, 0, .2, 1);
12. --ease-in-out: cubic-bezier(.4, 0, .2, 1);
13. --default-transition-duration: .15s;
14. --default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
15. --default-font-family: __var__(--font-sans);
16. --default-mono-font-family: __var__(--font-mono);
}
*, :after, :before, ::backdrop {
1. box-sizing: border-box;
2. border: 0 solid;
3. margin: 0;
4. padding: 0;
}
*, :after, :before, ::backdrop {
1. box-sizing: border-box;
2. border: 0 solid;
3. margin: 0;
4. padding: 0;
}
*, :after, :before, ::backdrop {
1. box-sizing: border-box;
2. border: 0 solid;
3. margin: 0;
4. padding: 0;
}
::-webkit-scrollbar {
1. width: 6px;
2. height: 6px;
}
::-webkit-scrollbar-thumb {
1. background: #ffffff1a;
2. border-radius: 3px;
}
::-webkit-scrollbar-track {
1. background: none;
}
::selection {
1. color: #fff;
2. background: #c9a84c4d;
}
::selection {
1. ~~color: #fff;~~
2. ~~background: #c9a84c4d;~~
}
::selection {
1. ~~color: #fff;~~
2. ~~background: #c9a84c4d;~~
}
::selection {
1. ~~color: #fff;~~
2. ~~background: #c9a84c4d;~~
}
::selection {
1. ~~color: #fff;~~
2. ~~background: #c9a84c4d;~~
}

## Assistant

Widzę problem. Next.js 16 używa **Tailwind v4**, który konfiguruje się przez CSS `@theme`, nie przez `tailwind.config.ts`. Twój config jest ignorowany.

Szybki fix — otwórz `app/globals.css` i dodaj na samym początku, zaraz po `@import "tailwindcss";`:

```css
@config "../tailwind.config.ts";
```

Czyli pierwsze dwie linie `globals.css` powinny wyglądać tak:

```css
@import "tailwindcss";
@config "../tailwind.config.ts";
```

Zapisz, sprawdź `localhost:3000` — fonty powinny wskoczyć. Daj znać.

## Human

wiesz co, wywala się po kroku 1:

## Assistant

Ok, Tailwind v4 (Next.js 16) nie używa `tailwind.config.ts` w ogóle. Usuń `@config` z globals.css. Zamiast tego zdefiniujemy wszystko w CSS przez `@theme`.

Zamień CAŁY `globals.css` na to:

```css
@import "tailwindcss";

@theme {
  --color-brand-bg: #002A27;
  --color-brand-card-1: #1E3F44;
  --color-brand-card-2: #1F4F5A;
  --color-brand-accent: #003932;
  --color-brand-accent-2: #274E34;
  --color-brand-sage: #367368;
  --color-brand-gold: #C9A84C;
  --color-success: #4ADE80;
  --color-error: #F87171;
  --color-warning: #FBBF24;

  --font-heading: "DM Serif Display", serif;
  --font-body: "DM Sans", sans-serif;
  --font-mono: "DM Mono", monospace;

  --radius-card: 14px;
  --radius-btn: 8px;
  --radius-pill: 24px;
}

:root {
  --text-primary: #FFFFFF;
  --text-secondary: rgba(255, 255, 255, 0.65);
  --text-muted: rgba(255, 255, 255, 0.4);
  --border-subtle: rgba(255, 255, 255, 0.06);
  --border-light: rgba(255, 255, 255, 0.1);
  --sidebar-width: 260px;
  --sidebar-collapsed-width: 64px;
  --topbar-height: 56px;
}

html {
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.55;
  color: var(--text-primary);
  background-color: var(--color-brand-bg);
}

body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

::selection { background: rgba(201,168,76,0.3); color: #fff; }

:focus-visible { outline: 2px solid var(--color-brand-gold); outline-offset: 2px; border-radius: 4px; }
```

W `layout.tsx` upewnij się że zmienne fontów z `next/font` nadpisują `@theme` defaults — tag `<html>` powinien mieć klasy z `variable`:

```tsx
<html lang="pl" className={`${dmSans.variable} ${dmSerifDisplay.variable} ${dmMono.variable}`}>
```

Teraz `font-heading`, `font-body`, `font-mono` będą działać jako klasy Tailwind (np. `className="font-heading"`). Odpal `npm run dev` i daj znać.

## Human

wiesz co, program się nadal nie buduje, nadal jest blad:

## Assistant

Cursor (IDE) zmienił import na `../node_modules/tailwindcss/index.css` próbując naprawić — i to zepsuło. Wklej to do Cursora w Composerze:

> **Prompt:** "Fix globals.css — the first line must be exactly `@import "tailwindcss";` — not a path to node_modules. Remove any reference to `../node_modules/tailwindcss/index.css`. Then add `@theme` block right after the import with our design tokens. Here is the exact content globals.css should have:"

I wklej mu treść:

```css
@import "tailwindcss";

@theme {
  --color-brand-bg: #002A27;
  --color-brand-card-1: #1E3F44;
  --color-brand-card-2: #1F4F5A;
  --color-brand-accent: #003932;
  --color-brand-accent-2: #274E34;
  --color-brand-sage: #367368;
  --color-brand-gold: #C9A84C;
  --color-success: #4ADE80;
  --color-error: #F87171;
  --color-warning: #FBBF24;
  --font-heading: "DM Serif Display", serif;
  --font-body: "DM Sans", sans-serif;
  --font-mono: "DM Mono", monospace;
  --radius-card: 14px;
  --radius-btn: 8px;
  --radius-pill: 24px;
}

:root {
  --text-primary: #FFFFFF;
  --text-secondary: rgba(255, 255, 255, 0.65);
  --text-muted: rgba(255, 255, 255, 0.4);
  --border-subtle: rgba(255, 255, 255, 0.06);
}

html {
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.55;
  color: var(--text-primary);
  background-color: var(--color-brand-bg);
}

body {
  margin: 0;
  padding: 0;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
::selection { background: rgba(201,168,76,0.3); color: #fff; }
:focus-visible { outline: 2px solid var(--color-brand-gold); outline-offset: 2px; }
```

Albo po prostu otwórz `app/globals.css` ręcznie, zaznacz wszystko (Cmd+A), wklej powyższe, zapisz. Odpal `npm run dev`.

## Human

patrz co siew dzieje przy npm run dev

[attachment: Zrzut ekranu 2026-04-6 o 11.29.01.png]

## Assistant

Wklej output albo daj screena — nie widzę co wyrzuca terminal.

## Human

no patrz na. uzycie pasmieci xd

[attachment: Zrzut ekranu 2026-04-6 o 11.29.01.png]

## Assistant

Cursor 176 GB RAM — to ten error loop z Tailwind spamował w nieskończoność i zjadł całą pamięć.

1. **Wymuś koniec** Cursora (kliknij "Wymuś koniec")
2. W terminalu systemowym (nie w Cursorze) zabij dev server:

```bash
killall node
```

3. Otwórz `app/globals.css` w **Sublime Text** (masz go na liście), zamień CAŁĄ zawartość na to co dałem w poprzedniej wiadomości (zaczyna się od `@import "tailwindcss";` potem `@theme {`)
4. Zapisz
5. Otwórz Cursora na nowo, odpal `npm run dev`

Ten error loop się nie powtórzy bo pozbędziemy się złego importu. Kluczowe — pierwsza linia `globals.css` MUSI być dokładnie `@import "tailwindcss";` — nie ścieżka do node_modules.

## Human

Dobra, przechodzi. Czy my mamy jakieś dane testowe do logowania zeby system przepuscil przez ten widok?

## Assistant

Nie masz jeszcze usera. Stwórz go w Supabase:

1. Wejdź na **app.supabase.com** → Twój projekt
2. **Authentication** (w lewym menu) → **Users** → **Add User** → **Create New User**
3. Wpisz:
   - Email: `test@kursnaldek.pl`
   - Password: `Test1234!`
   - Zaznacz **Auto Confirm User**
4. Kliknij **Create User**

Teraz loguj się tymi danymi na swojej stronie. Trigger w bazie automatycznie stworzy profil w tabeli `profiles`.

Jeśli auth jeszcze nie jest zbudowany (Task A z CURSOR-PROMPT-STEP2), to najpierw wklej ten prompt do Composera. Daj znać na jakim etapie jesteś — masz login page czy jeszcze nie?

## Human

feedback po ukonczeniu taska a i b:
Auth i przekierowania
* Next.js 16 woli `proxy.ts` zamiast `middleware.ts` (inaczej dostajesz ostrzeżenie przy buildzie). Logika jest jak w Twoim opisie: bez sesji → tylko `/login` i `/register` są publiczne; z sesją na `/login` lub `/register` → przekierowanie na `/`.
* Usunięty jest `app/page.tsx`; `app/(dashboard)/page.tsx` robi `redirect("/przedmioty")`, więc po zalogowaniu `/` → `/przedmioty`.
Layout logowania
* `app/(auth)/layout.tsx`: słowo „Kurs na LDEK”, tagline po polsku z ogonkami, karta `max-w-md`, `rounded-card`, `p-8`.
„Moje przedmioty”
* `app/(dashboard)/przedmioty/page.tsx`: serwerowy komponent, dane z Supabase (`subjects` z `product = 'knnp'`, `profiles`, agregacja `topics` dla liczby działów i pytań).
* `features/subjects/`: `types.ts`, `iconMap.ts`, `SubjectCard`, `SubjectGrid`, `OverallProgress`, `PrzedmiotyError`, `server/loadKnnpSubjects.ts` (ładowanie + obsługa błędów).
* `/dashboard/moje-przedmioty` → `/przedmioty` (stare linki działają).
* Sidebar: link „Moje przedmioty” → `/przedmioty`; `SidebarLink` zna aktywny stan pod `/przedmioty/...`.
Formularze i akcje
* `LoginForm` / `RegisterForm` i `actions.ts` były już zgodne (Zod, Supabase, `use client`). Nie zmieniałem logiki akcji poza layoutem.
Style
* W `globals.css` (`@theme`) dodane są `--color-primary`, `--color-secondary`, `--color-muted`, żeby `text-primary` / `text-muted` działały spójnie z Tailwind v4.
Uwagi
* Karty prowadzą do `/przedmioty/{id}` — tej trasy jeszcze nie ma (zwykle kolejny krok); bez niej będzie 404.
* `npm run build` przechodzi bez ostrzeżenia o middleware.
Jeśli koniecznie chcesz plik `middleware.ts` mimo deprecacji Next 16, można go przywrócić, ale wtedy przy `next build` wróci ostrzeżenie.

## Assistant

Brzmi solidnie — Cursor się zaadaptował do Next.js 16 (proxy.ts zamiast middleware.ts), auth działa, przedmioty ciągną z Supabase. Daj screena z:

1. Strony logowania
2. Strony "Moje przedmioty" (po zalogowaniu)

Chcę zobaczyć czy fonty wskoczyły i jak wygląda layout z prawdziwymi danymi z bazy, zanim przejdziemy do kolejnego kroku (Subject Dashboard + sesja nauki).

## Human

przedmioty się nie pojawiaja, wylogowac się nie moge - ale deisgn jest mniej wiecej taki jak chcemy XD Logowanie przeszło. Ponaprawiaj skurwysyna i lecimy z kolejnym taskiem od razu

[attachment: Zrzut ekranu 2026-04-6 o 11.46.48.png]

## Assistant

Dobrze — design jest on brand, auth działa, fonty wskoczyły ("Moje przedmioty" jest w DM Serif Display). Dwa bugi do naprawienia + lecimy dalej.

Wklej to do Cursor Composer jako **jeden prompt**:

**Claude created `CURSOR-PROMPT-STEP3.md`**

```markdown
# CURSOR PROMPT — Fix bugs + Subject Dashboard

Add to context: .cursorrules, app/globals.css, lib/supabase/server.ts, features/subjects/, features/shared/components/Sidebar.tsx, features/auth/actions.ts

---

## BUG FIX 1: "Nie udało się załadować danych" on /przedmioty

The subjects page shows "Nie udało się załadować danych" and "Nie udało się wczytać profilu". Debug this:

1. Check if the Supabase query in the subjects loader uses the correct server client (from lib/supabase/server.ts)
2. Check if the user session is being passed correctly — the server client needs cookies to identify the user
3. Check RLS policies — the profiles table policy requires auth.uid() = id, so the query must run as authenticated user
4. Add console.error logging to the loader so we can see the actual Supabase error in the terminal
5. If the profile query fails, the page should still show subjects (subjects are readable by all authenticated users). Don't block the whole page because the profile failed — show subjects with default values (0% mastery, no last studied date)
6. Check if subjects were actually seeded — the SQL schema included INSERT INTO subjects with 10 KNNP subjects. If the table is empty, that's the problem.

Common issue: if `createClient()` from server.ts returns a client that doesn't have the user's session, all RLS queries will return empty. Make sure cookies are being read correctly.

## BUG FIX 2: Logout not working

Add a working logout mechanism:
1. In Sidebar.tsx (or wherever the user avatar/name is shown at the bottom), add a logout button
2. The logout button should call the logoutAction from features/auth/actions.ts
3. If logoutAction doesn't exist yet, create it:
```typescript
"use server"
import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function logoutAction() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/login")
}
```
4. The logout button should be a small icon button (LogOut icon from lucide-react) next to the user info at the bottom of the sidebar, with tooltip "Wyloguj się"
5. Style: text-muted hover:text-error transition-colors

## BUG FIX 3: Sidebar active state

The sidebar is collapsed by default. It should be EXPANDED by default on desktop (screens >= 1024px). Only auto-collapse on mobile/tablet.

---

## NEW FEATURE: Subject Dashboard (app/(dashboard)/przedmioty/[subjectId]/page.tsx)

When user clicks a subject card on /przedmioty, they go to /przedmioty/{subjectId} (e.g., /przedmioty/biochemia). Build this page.

### Files to create:

```
app/(dashboard)/przedmioty/[subjectId]/page.tsx          — Subject Dashboard (server component)
features/subjects/components/StatsRow.tsx                  — Hero stats cards row
features/subjects/components/SmartSessionCTA.tsx            — Smart study engine card
features/subjects/components/TopicCard.tsx                  — Individual topic card
features/subjects/components/TopicGrid.tsx                  — Grid of topic cards
features/subjects/server/loadSubjectDashboard.ts           — Data loader
```

### Subject Dashboard page layout:

**Top of page**: Subject name as heading in font-heading text-heading-xl (e.g., "Biochemia")

**A) Stats Row — 4 horizontal cards (grid-cols-4 on desktop, grid-cols-2 on mobile):**

Each card: bg-brand-card-1 rounded-card p-5

Card 1: "OPANOWANIE PRZEDMIOTU"
  - Large "0%" in font-mono text-3xl text-brand-gold
  - Circular progress ring below (SVG, 64px, gold stroke on dark track, 0% fill for now)
  - Label "Laczny postep" in text-body-xs text-muted

Card 2: "PYTANIA ROZWIAZANE"
  - "0 / 0" in font-mono text-2xl (answered / total)
  - Thin horizontal progress bar below (0% fill)

Card 3: "TRAFNOSC ODPOWIEDZI"
  - "—" in font-mono text-2xl (no data yet)
  - Trend indicator placeholder: small text "+0% w tym tyg." in text-body-xs text-muted

Card 4: "NASTEPNA POWTORKA"
  - "Brak danych" in font-mono text-lg text-muted
  - Will show date/countdown when user has progress

All labels: uppercase, text-body-xs, tracking-widest, text-muted, font-body font-medium

**B) Smart Session CTA (full-width card, prominent):**

Card: bg-brand-card-1 rounded-card p-6, border-l-[3px] border-brand-gold

Left side:
  - Heading: "Inteligentna sesja nauki" in font-heading text-heading-md
  - Subtitle: "Algorytm dobierze pytania na podstawie Twoich slabych punktow i harmonogramu powtórek" in text-body-sm text-secondary

Right side:
  - "Rozpocznij sesje" button: bg-brand-gold text-brand-bg font-body font-semibold rounded-btn px-6 py-3 hover:brightness-110 transition

Below heading, configuration row (for now static, will be interactive later):
  - "LICZBA PYTAN": pills showing 10 | 25 | 50 | Wlasna — "25" highlighted (bg-brand-gold text-brand-bg rounded-pill px-3 py-1), others muted
  - "TRYB": pills showing Nauka | Egzamin | Powtorka — "Nauka" highlighted
  - "LIMIT CZASU": a toggle switch (off by default)
  
  Labels above each group: uppercase text-body-xs tracking-widest text-muted

**C) Topics section:**

Section heading: "Tematy" in font-heading text-heading-sm
Right of heading: "Sortuj wedlug postepu" with filter icon, text-body-xs text-muted

TopicGrid: grid-cols-3 on xl, grid-cols-2 on md, grid-cols-1 on sm, gap-4

TopicCard (for each topic in this subject):
  Card: bg-brand-card-1 rounded-card p-5 border border-[rgba(255,255,255,0.06)] hover:border-brand-sage/30 transition-all duration-200
  - Topic name: font-body text-body-md font-semibold text-white
  - Progress bar: h-1 rounded-full bg-[rgba(255,255,255,0.06)] mt-3
    - Fill color: error if < 40%, brand-gold if 40-75%, success if > 75% (all 0% for now)
  - Stats row: "0 / 0 pytan" in text-body-xs text-muted
  - Bottom row: "Ostatnio: —" in text-body-xs text-muted on left
  - CTA: "Rozpocznij" in text-body-sm text-brand-sage hover:text-brand-gold font-medium on right

### Data loader (features/subjects/server/loadSubjectDashboard.ts):

```typescript
export async function loadSubjectDashboard(subjectId: string) {
  const supabase = await createClient()
  
  // Get subject info
  const { data: subject } = await supabase
    .from('subjects')
    .select('*')
    .eq('id', subjectId)
    .single()
  
  // Get topics for this subject
  const { data: topics } = await supabase
    .from('topics')
    .select('*')
    .eq('subject_id', subjectId)
    .order('display_order')
  
  return { subject, topics: topics || [] }
}
```

Note: topics table will be empty for now since we only seeded subjects. That's fine — show the "Tematy" section with an empty state: "Brak tematow. Tematy zostana dodane wkrotce." in text-body-md text-muted, centered.

### TopBar breadcrumb update:
When on /przedmioty/[subjectId], the breadcrumb should show:
"Rok {year} > {subject.short_name}" instead of the hardcoded "Rok 2 > Biochemia"

### DO NOT:
- Use emoji
- Use any font other than DM Serif Display, DM Sans, DM Mono
- Put more than 150 lines in a single file
- Make the session config interactive yet (just static pills for now)
- Skip error handling

```

**Claude shared: CURSOR-PROMPT-STEP3.md**

_[Artifact: CURSOR-PROMPT-STEP3]_

Wklej cały prompt do Composera. Dodaj do kontekstu pliki wymienione na górze prompta.

Ten prompt robi trzy rzeczy naraz:
- **Fixuje bugi** — subjects nie ładują się (prawdopodobnie RLS albo problem z sesją w server client), logout nie działa (dodaje przycisk w sidebarze), sidebar domyślnie expanded na desktopie
- **Buduje Subject Dashboard** — strona po kliknięciu przedmiotu: stats row, smart session CTA z konfiguracją (na razie statyczną), topic grid z empty state

Jak Cursor skończy — `npm run dev`, zaloguj się, sprawdź czy przedmioty się pokazują, kliknij jeden, daj screeny obu widoków. Potem lecimy z sesją nauki (pytania + FSRS).

## Human

jak coś to pisz po polsku mu te nazwy, musza byc polskie znaki diakrytyczne + od razu mnie wrzucił do drugiego roku xd

## Assistant

Notuję na przyszłość — polskie znaki w promptach. A rok 2 to pewnie hardcoded w profilu. Wklej do Composera szybki fix:

> Dwie poprawki:
> 1. W całej aplikacji wszystkie polskie teksty muszą mieć prawidłowe znaki diakrytyczne: ą, ę, ć, ś, ź, ż, ó, ł, ń. Przejrzyj WSZYSTKIE komponenty i popraw: "Zaloguj sie" → "Zaloguj się", "Szukaj" → "Szukaj...", "Rozpocznij sesje" → "Rozpocznij sesję", "Nie udalo sie" → "Nie udało się", "Nastepna powtorka" → "Następna powtórka", "Trafnosc odpowiedzi" → "Trafność odpowiedzi", "Sortuj wedlug postepu" → "Sortuj według postępu", "Laczny postep" → "Łączny postęp", itd. Sprawdź każdy plik w features/ i app/.
> 2. Domyślny rok w profilu powinien być 1, nie 2. Zmień default w tabeli profiles (current_year DEFAULT 1) i w Sidebarze/TopBarze jeśli jest hardcoded "Rok 2". KNNP obejmuje lata 1-3, więc nowy user zaczyna od Roku 1.

Daj znać jak przejdzie — i wrzuć screeny po fixach + Subject Dashboard.

## Human

poszło. lecimy dalej king

to podsumowanie zmian:
BUG 1 — `/przedmioty` i profil
* `loadKnnpSubjects.ts`: Błąd profilu nie blokuje strony — log (`console.error` / `console.warn`), potem domyślny profil (`Rok 1`, `Stomatologia`). Brak wiersza w `profiles` → ostrzeżenie + te same domyślne wartości.
* Osobne logi dla: auth, profilu, `subjects`, `topics`, pustej listy przedmiotów (seed).
* `app/(dashboard)/layout.tsx`: `export const dynamic = "force-dynamic"` — usuwa błędy „Dynamic server usage” przy buildzie i zapewnia poprawne użycie ciasteczek z sesją.
BUG 2 — wylogowanie
* `features/auth/components/LogoutButton.tsx`: formularz z `action={logoutAction}`, ikona LogOut, tooltip „Wyloguj się”, styl `text-muted hover:text-error`.
* `Sidebar.tsx`: przycisk obok bloku użytkownika.
BUG 3 — sidebar
* `sidebarStore`: nowy klucz persist `kursnaldek-sidebar-v2` + domyślnie `collapsed: false` (stary stan „zawsze zwinięty” nie jest wczytywany).
* Na < 1024px nadal obowiązuje `useNarrowViewport` (zwinięty układ).
Panel przedmiotu (`/przedmioty/[subjectId]`)
* `loadSubjectDashboard.ts`, `page.tsx`, `StatsRow`, `SmartSessionCTA`, `TopicCard`, `TopicGrid`, `BreadcrumbSubjectSegment` (już był).
* Pusta lista tematów → komunikat z poprawną polszczyzną.
TopBar / breadcrumb
* `DashboardBreadcrumbContext` + `getDashboardYear()` w layoutcie.
* `TopBar`: `Rok {year}` oraz opcjonalnie drugi segment (np. skrót przedmiotu) na stronie przedmiotu.
Polszczyzna
* Przejrzałem kluczowe stringi; nowe komponenty mają pełne ogonki (np. „Łączny postęp”, „Trafność odpowiedzi”, „Następna powtórka”, „Rozpocznij sesję”, „Sortuj według postępu”, „Szukaj…”).
* Sidebar: `Rok {year} · Stomatologia` (zamiast `ROK 2`).
Rok 1
* W `supabase-schema.sql` `current_year` ma już `DEFAULT 1` — zmiany w schemacie nie były potrzebne.
* Rok w UI bierze się z `getDashboardYear()` / profilu (domyślnie 1).
Next.js 16
* `middleware.ts` nie jest używany — logika zostaje w `proxy.ts` (zgodnie z dokumentacją Next 16).
`npm run build` kończy się powodzeniem.

[attachment: Zrzut ekranu 2026-04-6 o 11.52.37.png]

[attachment: Zrzut ekranu 2026-04-6 o 11.52.24.png]

## Assistant

Wygląda mega — przedmioty lecą z Supabase, polszczyzna jest, login czysty. Teraz pora na core produktu — sesję nauki z pytaniami. Ale najpierw potrzebujemy pytania w bazie.

**Claude created `CURSOR-PROMPT-STEP4.md`**

```markdown
# CURSOR PROMPT — Krok 4: Tematy, przykładowe pytania i sesja nauki

Dodaj do kontekstu: .cursorrules, app/globals.css, lib/supabase/server.ts, features/subjects/, app/(dashboard)/przedmioty/[subjectId]/page.tsx

---

## CZĘŚĆ A: Seed tematów i przykładowych pytań

Stwórz plik `scripts/seed-content.sql` z danymi do wklejenia w Supabase SQL Editor.

### Tematy dla Biochemii (subject_id = 'biochemia'):

```sql
INSERT INTO topics (id, subject_id, name, display_order, question_count) VALUES
  ('BIO-AA', 'biochemia', 'Aminokwasy i białka', 1, 5),
  ('BIO-ENZ', 'biochemia', 'Enzymy i kinetyka enzymatyczna', 2, 5),
  ('BIO-MET', 'biochemia', 'Metabolizm węglowodanów', 3, 5),
  ('BIO-LIP', 'biochemia', 'Metabolizm lipidów', 4, 5),
  ('BIO-ETC', 'biochemia', 'Łańcuch oddechowy i fosforylacja oksydacyjna', 5, 5),
  ('BIO-NK', 'biochemia', 'Kwasy nukleinowe i replikacja DNA', 6, 5);
```

### Tematy dla Anatomii (subject_id = 'anatomia'):

```sql
INSERT INTO topics (id, subject_id, name, display_order, question_count) VALUES
  ('ANA-CZA', 'anatomia', 'Czaszka i kości twarzoczaszki', 1, 5),
  ('ANA-MIE', 'anatomia', 'Mięśnie żucia i mimiczne', 2, 5),
  ('ANA-NAC', 'anatomia', 'Naczynia głowy i szyi', 3, 5),
  ('ANA-NER', 'anatomia', 'Nerwy czaszkowe', 4, 5),
  ('ANA-JAM', 'anatomia', 'Jama ustna i jej struktury', 5, 5);
```

### Przykładowe pytania (5 dla BIO-ETC, 5 dla BIO-AA):

```sql
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, source_exam, source_code) VALUES

-- Łańcuch oddechowy (BIO-ETC)
('bio-etc-001', 'BIO-ETC',
 'Który kompleks łańcucha oddechowego NIE pompuje protonów przez wewnętrzną błonę mitochondrialną?',
 '[{"id":"a","text":"Kompleks I (dehydrogenaza NADH)"},{"id":"b","text":"Kompleks II (dehydrogenaza bursztynianowa)"},{"id":"c","text":"Kompleks III (cytochrom bc₁)"},{"id":"d","text":"Kompleks IV (oksydaza cytochromowa)"},{"id":"e","text":"Syntaza ATP (kompleks V)"}]',
 'b',
 'Kompleks II (dehydrogenaza bursztynianowa) jest jedynym kompleksem łańcucha oddechowego, który NIE pompuje protonów (H⁺) przez wewnętrzną błonę mitochondrialną. Dlatego FADH₂, który oddaje elektrony do kompleksu II, daje mniej ATP (~1,5) niż NADH (~2,5), który oddaje elektrony do kompleksu I. Kompleks II przyjmuje elektrony z FADH₂ i przekazuje je na ubichinon (CoQ), ale nie generuje gradientu protonowego.',
 'srednie', NULL, NULL),

('bio-etc-002', 'BIO-ETC',
 'Ile cząsteczek ATP (netto) powstaje z pełnego utlenienia jednej cząsteczki glukozy w warunkach tlenowych?',
 '[{"id":"a","text":"2 ATP"},{"id":"b","text":"4 ATP"},{"id":"c","text":"30-32 ATP"},{"id":"d","text":"36-38 ATP"},{"id":"e","text":"24 ATP"}]',
 'c',
 'Współczesne obliczenia uwzględniające stosunek P/O i koszt transportu wskazują na ~30-32 ATP netto z jednej cząsteczki glukozy. Dawniej podawano 36-38, ale ta wartość nie uwzględnia kosztu transportu NADH z cytoplazmy do mitochondrium (wahadło malat-asparaginian lub glicerolo-3-fosforanowe) oraz dokładnego stosunku H⁺/ATP w syntazie ATP.',
 'srednie', NULL, NULL),

('bio-etc-003', 'BIO-ETC',
 'Cyjanek hamuje łańcuch oddechowy poprzez blokowanie:',
 '[{"id":"a","text":"Kompleksu I"},{"id":"b","text":"Kompleksu II"},{"id":"c","text":"Kompleksu III"},{"id":"d","text":"Kompleksu IV (oksydazy cytochromowej)"},{"id":"e","text":"Syntazy ATP"}]',
 'd',
 'Cyjanek (CN⁻) jest klasycznym inhibitorem kompleksu IV (oksydazy cytochromowej). Wiąże się z jonem żelaza (Fe³⁺) w centrum aktywnym, uniemożliwiając transfer elektronów na tlen. Efekt: całkowite zatrzymanie łańcucha oddechowego, brak produkcji ATP, śmierć komórki. Inne inhibitory kompleksu IV to: tlenek węgla (CO) i siarkowodór (H₂S).',
 'latwe', NULL, NULL),

('bio-etc-004', 'BIO-ETC',
 'Oligomycyna jest inhibitorem:',
 '[{"id":"a","text":"Kompleksu I"},{"id":"b","text":"Kompleksu III"},{"id":"c","text":"Kompleksu IV"},{"id":"d","text":"Syntazy ATP (kompleksu V)"},{"id":"e","text":"Translokazy ADP/ATP"}]',
 'd',
 'Oligomycyna blokuje podjednostkę F₀ syntazy ATP, zamykając kanał protonowy. Protony nie mogą przepływać z powrotem do matrix mitochondrialnej, więc ATP nie jest syntetyzowane. Co ważne, oligomycyna hamuje również łańcuch oddechowy (pośrednio), ponieważ nagromadzenie protonów w przestrzeni międzybłonowej hamuje dalsze pompowanie przez kompleksy I, III i IV.',
 'latwe', NULL, NULL),

('bio-etc-005', 'BIO-ETC',
 'Rozkurczyciele (uncouplers) łańcucha oddechowego, takie jak 2,4-dinitrofenol (DNP), powodują:',
 '[{"id":"a","text":"Zahamowanie transportu elektronów"},{"id":"b","text":"Zwiększenie syntezy ATP"},{"id":"c","text":"Rozproszenie gradientu protonowego jako ciepło"},{"id":"d","text":"Zahamowanie syntazy ATP"},{"id":"e","text":"Odwrócenie kierunku transportu elektronów"}]',
 'c',
 'DNP i inne rozkurczyciele (np. termogenina/UCP1 w brunatnej tkance tłuszczowej) są lipofilowymi słabymi kwasami, które przenoszą protony przez wewnętrzną błonę mitochondrialną z pominięciem syntazy ATP. Gradient protonowy jest rozpraszany jako ciepło zamiast być wykorzystywany do syntezy ATP. Transport elektronów jest przyspieszony (brak hamowania zwrotnego), ale ATP nie powstaje — energia jest uwalniana jako ciepło.',
 'trudne', NULL, NULL),

-- Aminokwasy i białka (BIO-AA)
('bio-aa-001', 'BIO-AA',
 'Który aminokwas jest jedynym iminokwasem wśród standardowych aminokwasów białkowych?',
 '[{"id":"a","text":"Glicyna"},{"id":"b","text":"Prolina"},{"id":"c","text":"Histydyna"},{"id":"d","text":"Tryptofan"},{"id":"e","text":"Cysteina"}]',
 'b',
 'Prolina jest jedynym iminokwasem — jej grupa aminowa jest częścią pierścienia pirolidynowego (cykliczna struktura, w której łańcuch boczny jest połączony zarówno z atomem azotu, jak i z węglem α). To sprawia, że prolina wprowadza sztywne zagięcia w łańcuchu polipeptydowym i jest częstym „łamaczem" struktur α-helisy.',
 'latwe', NULL, NULL),

('bio-aa-002', 'BIO-AA',
 'Które aminokwasy są uważane za całkowicie ketogenne (wyłącznie ketogenne)?',
 '[{"id":"a","text":"Leucyna i alanina"},{"id":"b","text":"Leucyna i lizyna"},{"id":"c","text":"Izoleucyna i walina"},{"id":"d","text":"Fenyloalanina i tyrozyna"},{"id":"e","text":"Treonina i metionina"}]',
 'b',
 'Leucyna i lizyna to jedyne dwa aminokwasy całkowicie ketogenne — ich szkielet węglowy jest przekształcany wyłącznie w acetylo-CoA lub acetoacetylo-CoA, nigdy w pirogronian ani pośredniki cyklu Krebsa. Nie mogą więc być źródłem glukozy (brak glukoneogenezy z acetylo-CoA). Mnemonik: „LL = Leucyna + Lizyna = Lipidy (ketony)".',
 'srednie', NULL, NULL),

('bio-aa-003', 'BIO-AA',
 'Wiązanie peptydowe ma charakter:',
 '[{"id":"a","text":"Pojedynczego wiązania z pełną swobodą rotacji"},{"id":"b","text":"Podwójnego wiązania"},{"id":"c","text":"Częściowo podwójnego wiązania (rezonansowego) — płaskie i sztywne"},{"id":"d","text":"Wiązania jonowego"},{"id":"e","text":"Wiązania kowalencyjnego bez ograniczeń konformacyjnych"}]',
 'c',
 'Wiązanie peptydowe (-CO-NH-) ma charakter częściowo podwójny dzięki rezonansowi — wolna para elektronów azotu jest zdelokalizowana na grupę karbonylową. Konsekwencje: wiązanie jest płaskie (6 atomów w jednej płaszczyźnie), sztywne (brak swobodnej rotacji), a konfiguracja jest zwykle trans (łańcuchy boczne po przeciwnych stronach).',
 'latwe', NULL, NULL),

('bio-aa-004', 'BIO-AA',
 'Który aminokwas zawiera grupę tiolową (-SH) zdolną do tworzenia mostków disiarczkowych?',
 '[{"id":"a","text":"Metionina"},{"id":"b","text":"Seryna"},{"id":"c","text":"Cysteina"},{"id":"d","text":"Treonina"},{"id":"e","text":"Tyrozyna"}]',
 'c',
 'Cysteina posiada grupę sulfhydrylową (-SH) w łańcuchu bocznym. Dwie reszty cysteinowe mogą tworzyć mostek disiarczkowy (-S-S-) przez utlenianie, tworząc cystynę. Mostki disiarczkowe stabilizują strukturę trzeciorzędową i czwartorzędową białek, szczególnie białek wydzielniczych (np. insulina, immunoglobuliny). Metionina też zawiera siarkę, ale w formie tioeterowej (-S-CH₃), niezdolnej do tworzenia mostków.',
 'latwe', NULL, NULL),

('bio-aa-005', 'BIO-AA',
 'Punkt izoelektryczny (pI) aminokwasu z kwaśnym łańcuchem bocznym (np. kwas asparaginowy) wynosi:',
 '[{"id":"a","text":"Powyżej 7 (zasadowy)"},{"id":"b","text":"Dokładnie 7 (obojętny)"},{"id":"c","text":"Poniżej 7 (kwaśny)"},{"id":"d","text":"Zależy od temperatury"},{"id":"e","text":"Zawsze równy pKa grupy α-aminowej"}]',
 'c',
 'Punkt izoelektryczny aminokwasu z dodatkową grupą kwaśną w łańcuchu bocznym (Asp: pI ≈ 2,77; Glu: pI ≈ 3,22) jest średnią z dwóch najniższych wartości pKa (pKa₁ grupy α-karboksylowej i pKa łańcucha bocznego), więc jest poniżej 7. Przy pH = pI aminokwas jest w formie obojnaczej (zwitterjonowej) i nie migruje w polu elektrycznym.',
 'srednie', NULL, NULL);
```

Zapisz ten plik jako `scripts/seed-content.sql`. Powiedz użytkownikowi żeby wkleił go w Supabase SQL Editor i kliknął Run.

---

## CZĘŚĆ B: Sesja nauki — widok pytania i odpowiedzi

### Pliki do stworzenia:

```
app/(dashboard)/sesja/[sessionId]/page.tsx                    — Strona aktywnej sesji (client component)
features/session/components/QuestionCard.tsx                   — Karta z pytaniem
features/session/components/AnswerOption.tsx                    — Pojedyncza opcja odpowiedzi (A/B/C/D/E)
features/session/components/SessionTopBar.tsx                  — Pasek sesji (postęp, timer, zakończ)
features/session/components/FeedbackPanel.tsx                  — Panel po odpowiedzi (wyjaśnienie + pewność)
features/session/components/ConfidenceRating.tsx               — Trzy przyciski pewności
features/session/hooks/useSession.ts                           — Hook zarządzający stanem sesji
features/session/hooks/useTimer.ts                             — Hook z timerem
features/session/types.ts                                      — Typy
features/session/api/startSession.ts                           — Server action: rozpocznij sesję
features/session/api/submitAnswer.ts                           — Server action: zapisz odpowiedź
```

### Typy (features/session/types.ts):

```typescript
export type SessionMode = 'nauka' | 'egzamin' | 'powtorka'

export type Confidence = 'nie_wiedzialem' | 'troche' | 'na_pewno'

export interface SessionQuestion {
  id: string
  text: string
  options: { id: string; text: string }[]
  correctOptionId: string
  explanation: string
  difficulty: string
  sourceCode: string | null
  topicName: string
}

export interface SessionState {
  sessionId: string
  questions: SessionQuestion[]
  currentIndex: number
  answers: SessionAnswer[]
  mode: SessionMode
  isShowingFeedback: boolean
  selectedOptionId: string | null
}

export interface SessionAnswer {
  questionId: string
  selectedOptionId: string
  isCorrect: boolean
  confidence: Confidence | null
  timeSpentSeconds: number
}
```

### Server action: rozpocznij sesję (features/session/api/startSession.ts):

```typescript
"use server"
// 1. Pobierz pytania z Supabase dla danego przedmiotu/tematu
// 2. Stwórz rekord w study_sessions
// 3. Zwróć sessionId i pytania
// Dla trybu 'nauka': losowe pytania z przedmiotu (na razie, FSRS później)
// Dla trybu 'egzamin': losowe pytania, bez feedbacku po każdym
// Dla trybu 'powtorka': pytania z next_review < NOW() (na razie fallback na losowe)
```

### Server action: zapisz odpowiedź (features/session/api/submitAnswer.ts):

```typescript
"use server"
// 1. Zapisz odpowiedź w session_answers
// 2. Zaktualizuj user_question_progress (upsert)
// 3. Na razie bez FSRS — po prostu zapisz times_answered++, times_correct++ jeśli poprawna
```

### Strona sesji (app/(dashboard)/sesja/[sessionId]/page.tsx):

To musi być client component ("use client") bo zarządza stanem w czasie rzeczywistym.

Parametr [sessionId] na razie może być "new" — sesja tworzy się po wejściu.
Redirect z Subject Dashboard: przycisk "Rozpocznij sesję" kieruje na `/sesja/new?subject=biochemia&mode=nauka&count=10`

### SessionTopBar (góra strony, zastępuje normalny TopBar):

- Lewa strona: pill z nazwą przedmiotu (np. "Biochemia") — bg-brand-card-1 rounded-pill px-4 py-1.5 text-body-sm font-medium
- Środek: "PYTANIE 1 / 10" w font-mono text-body-sm + cienki pasek postępu poniżej (gold fill, 3px, pełna szerokość)
- Prawa strona (w trybie egzaminu): timer w font-mono text-body-md (np. "14:32")
- Prawa strona: przycisk "Zakończ sesję ✕" w text-body-sm text-muted hover:text-error

### QuestionCard (środek, max-w-3xl mx-auto):

- Badge trudności: pill obok kodu pytania (jeśli jest)
  - "Łatwe" — bg-success/10 text-success
  - "Średnie" — bg-brand-gold/10 text-brand-gold  
  - "Trudne" — bg-error/10 text-error
- Tekst pytania: font-body text-body-lg leading-relaxed text-white
- Opcjonalne miejsce na obrazek (na razie puste)

### AnswerOption (pod pytaniem, lista pionowa, gap-3):

Każda opcja to klikalny card:
- Lewa strona: literka (A/B/C/D/E) w kółku 32px
  - Domyślny stan: bg-brand-card-1 border border-[rgba(255,255,255,0.08)] text-secondary
  - Hover: border-brand-sage/50
  - Wybrany: border-brand-gold bg-brand-gold/10 — literka: bg-brand-gold text-brand-bg
  - Po sprawdzeniu — poprawna: border-success bg-success/10
  - Po sprawdzeniu — błędna (wybrana): border-error bg-error/10
  - Po sprawdzeniu — poprawna (nie wybrana): border-success/50
- Prawa strona: tekst odpowiedzi w font-body text-body-md
- transition-all duration-200
- Tylko jedna opcja do wybrania naraz

### Przycisk "Sprawdź odpowiedź":

- Pod opcjami, pełna szerokość (max-w-3xl)
- bg-brand-gold text-brand-bg font-body font-semibold rounded-btn py-3.5 text-body-md
- hover:brightness-110 transition
- disabled gdy nie ma wybranej odpowiedzi: opacity-50 cursor-not-allowed
- Po kliknięciu: pokaż FeedbackPanel

### FeedbackPanel (pojawia się pod pytaniem po sprawdzeniu):

Nagłówek:
- Poprawna: ikona CheckCircle + "Poprawna odpowiedź!" w text-success font-semibold text-body-lg
- Błędna: ikona XCircle + "Niepoprawna odpowiedź" w text-error font-semibold text-body-lg
- Pod nagłówkiem: "Twoja odpowiedź: A · Poprawna: B" w text-body-sm text-secondary

Karta wyjaśnienia:
- bg-brand-card-1 rounded-card p-5
- Nagłówek: "Wyjaśnienie" w font-heading text-heading-sm
- Treść: font-body text-body-md text-secondary leading-relaxed
- Wyjaśnienie renderowane z obsługą: **pogrubienie**, terminy w backtickach jako inline code

### ConfidenceRating (pod wyjaśnieniem):

Label: "Jak dobrze znałeś odpowiedź?" w font-body text-body-md font-medium

Trzy przyciski w rzędzie (grid-cols-3 gap-3):
- "Nie wiedziałem" — bg-error/[0.08] border border-error/20 hover:border-error/40 text-error
  - Mała kropka/ikona error po lewej
- "Trochę wiedziałem" — bg-brand-gold/[0.08] border border-brand-gold/20 hover:border-brand-gold/40 text-brand-gold
  - Mała kropka/ikona gold po lewej
- "Wiedziałem na pewno" — bg-success/[0.08] border border-success/20 hover:border-success/40 text-success
  - Mała kropka/ikona success po lewej

Po kliknięciu jednego z trzech: podświetl wybrany (border i bg intensywniejsze), potem pokaż przycisk "Następne pytanie →"

### Przycisk "Następne pytanie":

- Sticky na dole ekranu (fixed bottom bar, 64px, bg-brand-bg/95 backdrop-blur border-t border-[rgba(255,255,255,0.06)])
- Lewa strona: "PYTANIE 1 / 10" z mini progress barem
- Prawa strona: "Następne pytanie →" — bg-brand-gold text-brand-bg rounded-btn px-6 py-2.5 font-semibold
- Disabled dopóki nie wybrano pewności (confidence)

### useSession hook (features/session/hooks/useSession.ts):

Stan sesji zarządzany przez Zustand lub useState:
```typescript
- questions: SessionQuestion[]
- currentIndex: number
- selectedOptionId: string | null
- isShowingFeedback: boolean
- answers: SessionAnswer[]
- confidence: Confidence | null

- selectOption(optionId: string): void
- checkAnswer(): void  // → pokaż feedback
- setConfidence(c: Confidence): void
- nextQuestion(): void // → currentIndex++ lub zakończ sesję
```

### useTimer hook:
```typescript
- elapsed: number (sekundy)
- isRunning: boolean
- start(): void
- pause(): void
- reset(): void
```

Timer startuje po załadowaniu pytania, pauzuje po sprawdzeniu odpowiedzi, resetuje przy następnym pytaniu.

### SmartSessionCTA — update:

Przycisk "Rozpocznij sesję" na Subject Dashboard powinien teraz linkować do:
`/sesja/new?subject={subjectId}&mode=nauka&count=10`

Na razie count=10 (bo mamy 10 pytań w seedzie). Docelowo będzie konfigurowalny.

### Sidebar podczas sesji:

Sidebar powinien być automatycznie zwinięty (collapsed) gdy ścieżka zaczyna się od `/sesja/`. Dodaj ten warunek do sidebarStore lub do layout.

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik — rozbijaj na komponenty
- Fonty: font-heading (DM Serif Display), font-body (DM Sans), font-mono (DM Mono)
- Kolory z design systemu: brand-bg, brand-card-1, brand-card-2, brand-sage, brand-gold, success, error, warning
- Animacje: transition-all duration-200 na hover states
- "use client" tylko tam gdzie potrzebne (sesja = client, bo real-time state)

```

**Claude shared: CURSOR-PROMPT-STEP4.md**

_[Artifact: CURSOR-PROMPT-STEP4]_

Ten prompt to core produktu — buduje całą sesję nauki. Kolejność:

**1.** Cursor wygeneruje plik `scripts/seed-content.sql` — **wklej go w Supabase SQL Editor → Run**. To doda 11 tematów (6 biochemia, 5 anatomia) i 10 pytań z biochemii z pełnymi wyjaśnieniami po polsku.

**2.** Cursor zbuduje widok sesji — pytanie z opcjami A-E, sprawdzanie odpowiedzi, panel feedbacku z wyjaśnieniem, confidence rating (trzy kolorowe przyciski), sticky bottom bar z "Następne pytanie", timer.

**3.** Połączy to z Subject Dashboard — przycisk "Rozpocznij sesję" przenosi do `/sesja/new?subject=biochemia&mode=nauka&count=10`.

Prompt jest duży, ale to JEDEN flow — nie dziel go. Cursor powinien to ogarnąć w jednym przebiegu Composera. Jak skończy:

- `npm run dev`
- Zaloguj się → Moje przedmioty → Biochemia → "Rozpocznij sesję"
- Odpowiedz na pytanie → sprawdź czy feedback i confidence rating działają
- Screeny z widoku pytania i widoku feedbacku

To jest moment w którym produkt zaczyna być PRODUKTEM — student odpowiada na pytania i dostaje wyjaśnienia. Lecimy!

## Human

Yup, ale nie mamy ekranu podsumowania - + wynik powinien się zapisywać w supabase tak,żeby integracja crossplatformowa była możliwa. Dodajmy lepsze animacje pomiedzy pytaniami, za dlugo je parsuje. Dodatkowo - przygotuj kolejny krok implementacyjny

## Assistant

**Claude created `CURSOR-PROMPT-STEP5.md`**

```markdown
# CURSOR PROMPT — Krok 5: Podsumowanie sesji, zapis do Supabase, animacje

Dodaj do kontekstu: .cursorrules, app/globals.css, features/session/, lib/supabase/server.ts, lib/supabase/client.ts

---

## CZĘŚĆ A: Zapis wyników do Supabase (w czasie rzeczywistym)

Każda odpowiedź musi być zapisywana natychmiast — NIE dopiero na końcu sesji. Jeśli student zamknie przeglądarkę w połowie, ma zapisane to co już zrobił.

### Plik: features/session/api/submitAnswer.ts (server action lub API route):

Przy każdym kliknięciu "Następne pytanie" (po wybraniu pewności):

```typescript
"use server"
// 1. UPSERT do session_answers:
//    - session_id, question_id, selected_option_id, is_correct, confidence, time_spent_seconds, question_order
//
// 2. UPSERT do user_question_progress:
//    - user_id, question_id
//    - times_answered += 1
//    - times_correct += 1 (jeśli poprawna)
//    - last_answered_at = NOW()
//    - last_confidence = confidence
//    - state = 'learning' (jeśli był 'new')
//    Na razie BEZ przeliczania FSRS (next_review, stability, difficulty_rating) — to będzie w kroku 6
//
// 3. UPDATE study_sessions:
//    - correct_answers += 1 (jeśli poprawna)
//    - duration_seconds = suma time_spent ze wszystkich odpowiedzi
```

### Plik: features/session/api/completeSession.ts (server action):

Wywoływany gdy student odpowie na ostatnie pytanie LUB kliknie "Zakończ sesję":

```typescript
"use server"
// 1. UPDATE study_sessions SET:
//    - is_completed = true
//    - completed_at = NOW()
//    - accuracy = correct_answers / total_questions
//    - duration_seconds = łączny czas
//    - xp_earned = oblicz XP (5 za poprawną, 10 za trudną poprawną, 20 za ukończenie sesji)
//
// 2. UPDATE profiles SET:
//    - xp += xp_earned
//    - last_active_date = TODAY
//    - current_streak = jeśli last_active_date == wczoraj → streak + 1, jeśli == dziś → bez zmian, inaczej → 1
//    - longest_streak = MAX(current_streak, longest_streak)
//
// 3. Return: SessionSummaryData (do wyświetlenia na ekranie podsumowania)
```

### Typ zwracany z completeSession:

```typescript
export interface SessionSummaryData {
  sessionId: string
  subjectName: string
  subjectShortName: string
  mode: SessionMode
  totalQuestions: number
  correctAnswers: number
  accuracy: number // 0-1
  durationSeconds: number
  avgTimePerQuestion: number
  xpEarned: number
  longestStreak: number // najdłuższa seria poprawnych w tej sesji
  previousAccuracy: number | null // dokładność z poprzedniej sesji (do porównania)
  answers: {
    questionId: string
    questionText: string // skrócony do ~80 znaków
    topicName: string
    selectedOptionId: string
    correctOptionId: string
    isCorrect: boolean
    confidence: Confidence | null
    timeSpentSeconds: number
  }[]
  topicBreakdown: {
    topicName: string
    correct: number
    total: number
    accuracy: number
  }[]
  newXpTotal: number
  newStreak: number
}
```

---

## CZĘŚĆ B: Ekran podsumowania sesji

### Pliki do stworzenia:

```
app/(dashboard)/sesja/[sessionId]/podsumowanie/page.tsx     — Strona podsumowania
features/session/components/SummaryHero.tsx                   — Główna sekcja z wynikiem
features/session/components/SummaryAnswerStrip.tsx            — Pasek odpowiedzi (zielone/czerwone kwadraty)
features/session/components/SummaryTopicBreakdown.tsx         — Rozbicie wyników per temat
features/session/components/SummaryActions.tsx                — Przyciski akcji (kolejna sesja, powtórz błędne)
features/session/components/SummaryXpCard.tsx                 — Karta z zdobytym XP i streakiem
```

### Nawigacja:
Po odpowiedzeniu na ostatnie pytanie i kliknięciu pewności → automatyczny redirect na:
`/sesja/{sessionId}/podsumowanie`

Albo: po kliknięciu "Zakończ sesję" w trakcie → potwierdzenie w dialogu ("Czy na pewno chcesz zakończyć? Odpowiedziałeś na X z Y pytań.") → redirect na podsumowanie.

### Layout podsumowania:
- Sidebar rozwinięty (normalne zachowanie, nie jesteśmy już w sesji)
- TopBar z breadcrumb: "Rok 1 > Biochemia > Podsumowanie sesji"
- Główna treść: max-w-4xl mx-auto

---

### SummaryHero (pełna szerokość, karta z subtelnymi detalami):

Karta: bg-brand-card-1 rounded-card p-8, border-t-[3px] border-brand-gold

**Lewa kolumna:**
- "Sesja zakończona" w font-heading text-heading-lg text-white
- Metadata: "Biochemia · Tryb: Nauka · 10 pytań · 4 min 23 s" w text-body-sm text-secondary

**Środek — DUŻY WYNIK:**
- Kołowy progress ring (SVG, 120px):
  - Tło toru: rgba(255,255,255,0.06)
  - Wypełnienie: stroke brand-gold, proporcjonalnie do wyniku (np. 70% = 252°)
  - stroke-linecap: round
  - Animacja: ring wypełnia się od 0 do docelowej wartości w 1.2s z ease-out
- Procent w środku: font-mono text-4xl text-brand-gold (np. "70%")
- Pod ringiem: "Poprawnych odpowiedzi" w text-body-sm text-secondary
- Pod tym: porównanie z poprzednią sesją (jeśli jest):
  "Poprzednia sesja: 60% (+10%)" w text-body-xs
  - Jeśli poprawa: text-success z ikoną TrendingUp (lucide)
  - Jeśli spadek: text-error z ikoną TrendingDown
  - Jeśli brak danych: "Pierwsza sesja z tego przedmiotu" w text-muted

**Prawa kolumna — szybkie statystyki (pionowa lista):**
- Ikona Clock + "Czas: 4 min 23 s" w font-mono text-body-sm
- Ikona Timer + "Średnio na pytanie: 26 s" w font-mono text-body-sm
- Ikona Flame + "Seria bez błędu: 5" w font-mono text-body-sm (złoty jeśli to rekord)
- Ikona Sparkles + "Nowe pytania: 7" w font-mono text-body-sm
- Ikona RotateCcw + "Powtórki: 3" w font-mono text-body-sm

Wszystkie ikony: 16px, text-secondary. Wartości: text-white.

---

### SummaryAnswerStrip (pasek wyników):

Nagłówek sekcji: "Przebieg sesji" w font-heading text-heading-sm

Rząd małych kwadratów (jedna komórka na pytanie, grid, gap-1.5):
- Poprawna odpowiedź: bg-success rounded-sm w-8 h-8
- Błędna odpowiedź: bg-error rounded-sm w-8 h-8
- Poprawna ale "Nie wiedziałem": bg-brand-gold rounded-sm w-8 h-8 (szczęśliwe trafienie — flagowane do powtórki)
- Numer pytania w środku kwadratu: font-mono text-body-xs text-white/80

Hover na kwadracie: tooltip z:
- "Pyt. 3: Poprawna · 18s · Temat: Łańcuch oddechowy"
lub
- "Pyt. 5: Błędna · 42s · Temat: Aminokwasy i białka"

Pod paskiem: legenda w text-body-xs text-muted:
- Zielona kropka + "Poprawna"
- Czerwona kropka + "Błędna"  
- Złota kropka + "Trafienie bez wiedzy"

Toggle: "Pokaż tylko błędne" — filtr wyświetlający szczegóły tylko błędnych (tekst pytania skrócony + twoja odpowiedź + poprawna odpowiedź + temat)

---

### SummaryTopicBreakdown (rozbicie per temat):

Nagłówek sekcji: "Wyniki według tematów" w font-heading text-heading-sm

Lista (sortowana od najgorszego wyniku):
Każdy wiersz to karta bg-brand-card-1 rounded-card p-4:
- Lewa: nazwa tematu w font-body text-body-md font-medium
- Środek: mini pasek postępu (proporcja poprawnych), kolorowany:
  - < 40%: bg-error
  - 40-75%: bg-brand-gold
  - > 75%: bg-success
- Prawa: "3 / 4" w font-mono text-body-sm + procent w nawiasie

---

### SummaryXpCard (małe powiadomienie na dole lub floating):

Karta: bg-brand-card-1 rounded-card p-4, border border-brand-gold/20

- "+45 XP za tę sesję" w font-mono text-body-md text-brand-gold
- "Streak: 14 → 15 dni" w text-body-sm text-secondary z ikoną Flame (złota)
- Jeśli odblokowano osiągnięcie: "Nowe osiągnięcie: Pierwsza sesja!" z ikoną Award

---

### SummaryActions (przyciski na dole):

Rząd przycisków (flex, gap-4, justify-end):
1. "Rozpocznij kolejną sesję" — bg-brand-gold text-brand-bg rounded-btn px-6 py-3 font-semibold (główny CTA)
   → Przekierowanie na `/sesja/new?subject={subjectId}&mode=nauka&count=10`
2. "Powtórz błędne pytania ({count})" — bg-transparent border border-brand-sage text-brand-sage rounded-btn px-6 py-3 font-medium hover:bg-brand-sage/10
   → Tylko jeśli są błędne odpowiedzi. Przekierowanie na sesję z tymi konkretnymi pytaniami.
   (Na razie ten przycisk może być disabled z tooltipem "Wkrótce")
3. "Wróć do przedmiotu" — text link, text-secondary hover:text-white
   → `/przedmioty/{subjectId}`

---

## CZĘŚĆ C: Animacje między pytaniami

Obecnie przejście między pytaniami jest za wolne / szarpane. Popraw:

### Animacja zmiany pytania (w QuestionCard / stronie sesji):

Użyj Framer Motion `AnimatePresence` z `mode="wait"`:

```typescript
import { motion, AnimatePresence } from 'framer-motion'

const questionVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0, transition: { duration: 0.25, ease: 'easeOut' } },
  exit: { opacity: 0, x: -40, transition: { duration: 0.15, ease: 'easeIn' } },
}

// W renderze:
<AnimatePresence mode="wait">
  <motion.div
    key={currentQuestion.id}    // KLUCZOWE — zmiana key triggeruje animację
    variants={questionVariants}
    initial="enter"
    animate="center"
    exit="exit"
  >
    <QuestionCard question={currentQuestion} ... />
  </motion.div>
</AnimatePresence>
```

### Animacja opcji odpowiedzi (staggered):

Opcje pojawiają się jedna po drugiej z lekkim opóźnieniem:

```typescript
const optionsContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
}

const optionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
}
```

### Animacja feedbacku:

FeedbackPanel wjeżdża od dołu:

```typescript
const feedbackVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
}
```

### Animacja wyniku (poprawna/błędna):

Po kliknięciu "Sprawdź odpowiedź":
- Poprawna opcja: krótki zielony pulse (scale 1 → 1.02 → 1, 300ms)
- Błędna (wybrana): krótki czerwony shake (translateX 0 → -4 → 4 → -2 → 0, 400ms)

```typescript
const correctPulse = {
  scale: [1, 1.02, 1],
  transition: { duration: 0.3 }
}

const incorrectShake = {
  x: [0, -4, 4, -2, 0],
  transition: { duration: 0.4 }
}
```

### Progress bar animacja:

Pasek postępu w SessionTopBar powinien płynnie rosnąć:
```css
transition: width 0.4s ease-out;
```

### Ważne: optimistic updates

NIE czekaj na odpowiedź z Supabase przed pokazaniem feedbacku. Schemat:
1. Student klika "Sprawdź" → natychmiast pokaż feedback (poprawna/błędna) z animacją
2. W tle: `submitAnswer()` zapisuje do Supabase (fire-and-forget, z retry na błąd)
3. Student klika "Następne pytanie" → natychmiast pokaż nowe pytanie z animacją slide-left
4. Jeśli zapis się nie udał — pokaż toast z ostrzeżeniem "Nie udało się zapisać odpowiedzi. Spróbuj ponownie." (ale nie blokuj nawigacji)

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji — tylko ikony z lucide-react  
- Maksymalnie 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Kolory z design systemu
- Framer Motion do animacji (importuj z 'framer-motion', NIE z 'motion')
- "use client" na komponentach z animacjami i stanem
- Zapis do Supabase: optimistic UI — nie blokuj interfejsu na odpowiedź serwera

```

**Claude created `CURSOR-PROMPT-STEP6.md`**

```markdown
# CURSOR PROMPT — Krok 6: FSRS (powtórki interwałowe) + Dashboard statystyk

Dodaj do kontekstu: .cursorrules, features/session/, lib/supabase/server.ts, package.json (sprawdź czy ts-fsrs jest zainstalowane)

---

## CZĘŚĆ A: Integracja FSRS (algorytm powtórek interwałowych)

### Plik: features/session/lib/spaced-repetition.ts

```typescript
import { FSRS, Card, Rating, State, createEmptyCard } from 'ts-fsrs'

const fsrs = new FSRS({
  request_retention: 0.9,  // 90% cel retencji
  maximum_interval: 365,
})

export type Confidence = 'nie_wiedzialem' | 'troche' | 'na_pewno'

/**
 * Mapuje wynik odpowiedzi na FSRS Rating
 * - Błędna → Again (powtórz natychmiast)
 * - Poprawna + "Nie wiedziałem" → Hard (szczęśliwe trafienie)
 * - Poprawna + "Trochę wiedziałem" → Good
 * - Poprawna + "Wiedziałem na pewno" → Easy
 */
export function confidenceToRating(isCorrect: boolean, confidence: Confidence): Rating {
  if (!isCorrect) return Rating.Again
  switch (confidence) {
    case 'nie_wiedzialem': return Rating.Hard
    case 'troche': return Rating.Good
    case 'na_pewno': return Rating.Easy
  }
}

/**
 * Przelicza kartę po odpowiedzi i zwraca nowe parametry do zapisania
 */
export function calculateNextReview(
  currentCard: {
    stability: number
    difficulty: number
    elapsed_days: number
    scheduled_days: number
    reps: number
    lapses: number
    state: string
  } | null,
  isCorrect: boolean,
  confidence: Confidence
) {
  // Jeśli brak karty (nowe pytanie) — stwórz pustą
  const card: Card = currentCard
    ? {
        due: new Date(),
        stability: currentCard.stability,
        difficulty: currentCard.difficulty,
        elapsed_days: currentCard.elapsed_days,
        scheduled_days: currentCard.scheduled_days,
        reps: currentCard.reps,
        lapses: currentCard.lapses,
        state: stateFromString(currentCard.state),
        last_review: new Date(),
      }
    : createEmptyCard()

  const rating = confidenceToRating(isCorrect, confidence)
  const result = fsrs.repeat(card, new Date())
  const scheduled = result[rating]

  return {
    stability: scheduled.card.stability,
    difficulty_rating: scheduled.card.difficulty,
    elapsed_days: scheduled.card.elapsed_days,
    scheduled_days: scheduled.card.scheduled_days,
    reps: scheduled.card.reps,
    lapses: scheduled.card.lapses,
    state: stateToString(scheduled.card.state),
    next_review: scheduled.card.due.toISOString(),
  }
}

function stateFromString(s: string): State {
  switch (s) {
    case 'new': return State.New
    case 'learning': return State.Learning
    case 'review': return State.Review
    case 'relearning': return State.Relearning
    default: return State.New
  }
}

function stateToString(s: State): string {
  switch (s) {
    case State.New: return 'new'
    case State.Learning: return 'learning'
    case State.Review: return 'review'
    case State.Relearning: return 'relearning'
  }
}
```

### Update: features/session/api/submitAnswer.ts

Po każdej odpowiedzi, oprócz zapisania w session_answers, teraz RÓWNIEŻ:

1. Pobierz obecny user_question_progress dla tego pytania (jeśli istnieje)
2. Wywołaj `calculateNextReview(obecneParametry, isCorrect, confidence)`
3. UPSERT do user_question_progress z nowymi wartościami: stability, difficulty_rating, elapsed_days, scheduled_days, reps, lapses, state, next_review

### Update: dobór pytań w trybie "Powtórka"

W features/session/api/startSession.ts, tryb 'powtorka':

```sql
SELECT q.*, uqp.next_review, uqp.stability
FROM questions q
JOIN user_question_progress uqp ON q.id = uqp.question_id
WHERE uqp.user_id = $userId
  AND uqp.next_review <= NOW()
  AND q.topic_id IN (SELECT id FROM topics WHERE subject_id = $subjectId)
ORDER BY uqp.next_review ASC  -- najstarsze zaległości najpierw
LIMIT $count
```

Jeśli brak zaległych pytań → komunikat: "Nie masz zaległych powtórek z tego przedmiotu. Wróć później lub wybierz tryb Nauka."

### Update: tryb "Nauka" — inteligentny dobór

W trybie 'nauka', mix:
- 60% zaległe powtórki (next_review <= NOW())
- 40% nowe pytania (nigdy nie widziane — brak rekordu w user_question_progress)
- Jeśli brak zaległych → 100% nowych
- Jeśli brak nowych → 100% zaległych

---

## CZĘŚĆ B: Dashboard statystyk (/statystyki)

### Pliki do stworzenia:

```
app/(dashboard)/statystyki/page.tsx                           — Strona statystyk (server component)
features/statistics/components/ActivityHeatmap.tsx             — Mapa aktywności (styl GitHub)
features/statistics/components/AccuracyTrendChart.tsx          — Wykres trendu poprawności (30 dni)
features/statistics/components/SubjectRadarChart.tsx           — Radar opanowania dziedzin
features/statistics/components/StudyTimeChart.tsx              — Czas nauki per dzień (bar chart)
features/statistics/components/WeakTopicsList.tsx              — Lista najsłabszych tematów
features/statistics/components/ReadinessCard.tsx               — Karta przewidywanej gotowości
features/statistics/components/ExamCountdown.tsx               — Odliczanie do egzaminu
features/statistics/server/loadStatistics.ts                   — Loader danych
features/statistics/types.ts                                   — Typy
```

### Loader danych (features/statistics/server/loadStatistics.ts):

Pobierz z Supabase:

1. **Sesje z ostatnich 30/90 dni**: study_sessions WHERE user_id = auth.uid() AND completed_at > NOW() - INTERVAL '30 days'
2. **Odpowiedzi z tych sesji**: session_answers JOIN study_sessions
3. **Postęp per temat**: user_question_progress z agregatami
4. **Profil** (XP, streak)

Oblicz:
- accuracy_trend: tablica [{date, accuracy}] z ostatnich 30 dni (grupuj sesje per dzień)
- study_time_per_day: tablica [{date, minutes}] z ostatnich 14 dni
- subject_mastery: tablica [{subject, mastery}] — mastery = times_correct / times_answered z user_question_progress, per subject
- weak_topics: top 5 tematów z najniższym % poprawności (minimum 3 odpowiedzi)
- predicted_readiness: średnia ważona mastery ze wszystkich przedmiotów (waga = liczba pytań)
- total_questions_answered, total_study_time, current_streak

### Layout strony statystyk:

Nagłówek: "Statystyki" w font-heading text-heading-xl
Podnagłówek: "Analiza postępów i predykcja wyniku końcowego" w text-body-md text-secondary

Filtr czasowy (prawy górny róg):
- Segmented control: "7 dni" | "30 dni" | "90 dni" | "Wszystko"
- Domyślnie: "30 dni"
- bg-brand-card-1 rounded-pill, aktywny: bg-brand-gold text-brand-bg

**Rząd 1 — trzy karty hero (grid-cols-3):**

Karta 1: "PRZEWIDYWANA GOTOWOŚĆ"
- Duża liczba: "—%" w font-mono text-4xl text-brand-gold (lub obliczona wartość)
- "±X%" zakres pewności w text-body-xs text-muted
- Pod spodem: "Lepszy od X% użytkowników" (na razie placeholder: "Niedostępne")
  
Karta 2: "DO SESJI LETNIEJ 2026"
- Countdown: "X dni" w font-mono text-4xl text-brand-gold
- Data: np. "15.06.2026" w text-body-xs text-muted
- Pasek postępu przygotowań

Karta 3: "AKTYWNOŚĆ (30 DNI)"
- Mini heatmap (7 kolumn × 4-5 wierszy)
- Kolory: od transparent (brak aktywności) do brand-gold (pełna aktywność)
- Legenda: "Mniej" → "Więcej"

**Rząd 2 — dwa wykresy (grid-cols-2):**

Lewy: "OPANOWANIE DZIEDZIN" — SubjectRadarChart
- Recharts RadarChart
- 8+ osi (po jednej na przedmiot KNNP z danymi — jeśli mniej to mniej osi)
- Wypełnienie: brand-gold z opacity 0.15, stroke: brand-gold
- Osie: text-body-xs text-secondary
- Jeśli brak danych: placeholder "Odpowiedz na pytania aby zobaczyć postęp"

Prawy: "CZAS NAUKI (GODZINY)" — StudyTimeChart
- Recharts BarChart
- Oś X: ostatnie 14 dni (Pn, Wt, Śr, Czw, Pt, Sb, Nd)
- Oś Y: godziny
- Kolumny: brand-sage, dzisiejszy dzień: brand-gold
- Jeśli brak danych: szare placeholder kolumny

**Rząd 3 — trend + słabe ogniwa (grid-cols-2):**

Lewy: "TREND POPRAWNOŚCI (30 DNI)" — AccuracyTrendChart
- Recharts AreaChart
- Linia: brand-gold, area fill: brand-gold opacity 0.1
- Oś X: daty, oś Y: procent (0-100%)
- Grid: rgba(255,255,255,0.06)

Prawy: "SŁABE OGNIWA (TOP 5)" — WeakTopicsList
- Lista 5 tematów z najgorszą poprawnością
- Każdy wiersz: numer + nazwa tematu + procent (text-error jeśli <50%) + przycisk "Powtórz"
- Przycisk "Powtórz" → `/sesja/new?topic={topicId}&mode=powtorka&count=10`
- Jeśli brak danych: "Odpowiedz na więcej pytań aby zobaczyć słabe obszary"

### Wszystkie wykresy Recharts:

Użyj ResponsiveContainer, ciemne tło (transparent), kolory z design systemu.
Fonty na osiach: font-mono, 11px, text-muted.
Tooltip: bg-brand-card-2, border brand-sage/20, text-white, rounded-btn, font-body.

### Sidebar — aktywny link:

Pozycja "Statystyki" w sidebarze powinna wskazywać na `/statystyki` i mieć aktywny stan (gold).

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik — rozbijaj
- Wykresy Recharts: importuj z 'recharts'
- Animacje Framer Motion: importuj z 'framer-motion'
- Empty states: zawsze pokaż sensowny komunikat zamiast pustego ekranu
- Responsywność: grid-cols zmniejszaj na mniejszych ekranach

```

**Claude shared: CURSOR-PROMPT-STEP5.md, CURSOR-PROMPT-STEP6.md**

_[Artifact: CURSOR-PROMPT-STEP5, CURSOR-PROMPT-STEP6]_

Masz dwa kroki:

**Krok 5** (teraz) — trzy rzeczy:
- **Zapis do Supabase w real-time** — każda odpowiedź leci natychmiast do bazy (nie czekamy na koniec sesji). Optimistic UI — feedback pokazuje się od razu, zapis w tle. Jeśli student zamknie przeglądarkę, postęp jest zachowany.
- **Ekran podsumowania sesji** — hero z animated progress ring, pasek kolorowych kwadratów (zielony/czerwony/złoty), rozbicie per temat, XP earned, streak update, przyciski "Kolejna sesja" / "Powtórz błędne" / "Wróć do przedmiotu".
- **Animacje** — Framer Motion `AnimatePresence` na przejścia między pytaniami (slide-left 250ms), staggered opcje odpowiedzi, feedback wjeżdżający od dołu, pulse na poprawnej, shake na błędnej.

**Krok 6** (następny) — dwie rzeczy:
- **FSRS** — prawdziwy algorytm powtórek interwałowych. Po każdej odpowiedzi przelicza `next_review`, `stability`, `difficulty`. Tryb "Powtórka" wyciąga pytania z przekroczonym terminem. Tryb "Nauka" mixuje 60% zaległych + 40% nowych.
- **Dashboard statystyk** — heatmap aktywności, radar chart opanowania dziedzin, trend poprawności, czas nauki per dzień, słabe ogniwa top 5, predicted readiness, countdown do sesji letniej.

Wklej Krok 5 do Composera teraz. Krok 6 czeka na potem. Daj screeny jak skończysz — szczególnie podsumowanie sesji i animacje między pytaniami.

## Human

Część A — FSRS (`ts-fsrs` jest w `package.json`)
* `features/session/lib/spaced-repetition.ts` — scheduler `fsrs({ request_retention: 0.9, maximum_interval: 365 })`, mapowanie pewności na `Rating`, `calculateNextReview` przez `scheduler.repeat(card, now)[rating]` (zgodnie z dokumentacją pakietu).
* `features/session/server/persistUserProgressFsrs.ts` — zapis do `user_question_progress`: `stability`, `difficulty_rating`, `elapsed_days`, `scheduled_days`, `reps`, `lapses`, `state`, `next_review` (+ liczniki odpowiedzi).
* `features/session/api/submitAnswer.ts` — po zapisie odpowiedzi w sesji wywołuje FSRS (gdy to pierwszy zapis danego pytania w tej sesji, bez podwójnego naliczania przy edycji odpowiedzi).
Sesje
* `powtorka`: tylko pytania z `next_review <= NOW()` w przedmiocie, sortowanie po `next_review`; brak kandydatów → komunikat jak w specyfikacji.
* `nauka`: ok. 60% / 40% (`mixNaukaQuestionIds`), dopełnianie z puli; `fetchUnseenQuestionIds` dostaje pulę pytań (cały przedmiot lub temat).
* `topicId` (opcjonalnie): walidacja `topics.subject_id`, pula z `fetchTopicQuestionIds`; filtrowanie zaległości przez `allowedIds`.
* `SessionPageClient` przekazuje `topic` z URL do `startSession`.
Część B — `/statystyki`
* `features/statistics/server/loadStatistics.ts` + `computeAggregates.ts` + `masteryFromUqp.ts` — sesje wg zakresu, heatmapa ostatnie 30 dni, trend/słupki z wybranego okresu, mastery i słabe tematy z całego UQP.
* Komponenty: `StatisticsDashboard`, `ReadinessCard`, `ExamCountdown`, `ActivityHeatmap`, `SubjectRadarChart`, `StudyTimeChart`, `AccuracyTrendChart`, `WeakTopicsList`.
* `app/(dashboard)/statystyki/page.tsx` — `?range=7|30|90|all` (domyślnie 30).
* Sidebar: link `/statystyki`, aktywny stan jak dla innych tras.
* `/dashboard/statystyki` → `redirect('/statystyki')`.
`npm run build` kończy się powodzeniem.


Chyba to mamy. Rozpisz kolejne 2 kroki promptami.

[attachment: Zrzut ekranu 2026-04-6 o 12.47.52.png]

[attachment: Zrzut ekranu 2026-04-6 o 12.47.24.png]

## Assistant

Wygląda solidnie — sesja nauki działa, FSRS liczy powtórki, statystyki renderują wykresy, podsumowanie z kolorowymi kwadratami jest. Dwa bugi widoczne na screenach (czas 0s i streak "1 dni" zamiast "1 dzień") — naprawimy w promptach.

**Claude created `CURSOR-PROMPT-STEP7.md`**

```markdown
# CURSOR PROMPT — Krok 7: Gamifikacja (rangi, osiągnięcia, leaderboard, wyzwania)

Dodaj do kontekstu: .cursorrules, app/globals.css, lib/supabase/server.ts, features/session/

---

## BUGFIXY (zanim zaczniemy nowe):

1. **Czas sesji = 0s**: Timer nie zlicza czasu. Sprawdź hook useTimer — musi startować przy załadowaniu pytania i pauzować po kliknięciu "Sprawdź odpowiedź". Czas per pytanie powinien być przekazywany do submitAnswer. Łączny czas sesji = suma timeSpentSeconds ze wszystkich odpowiedzi. W SummaryHero formatuj: jeśli < 60s → "X s", jeśli < 3600s → "X min Y s", inaczej "Xh Ym".

2. **"1 dni" → poprawna odmiana**: Dodaj helper do formatowania streaka:
```typescript
function formatStreak(days: number): string {
  if (days === 1) return '1 dzień'
  if (days >= 2 && days <= 4) return `${days} dni`
  return `${days} dni`
}
```
Użyj go w SummaryXpCard, Sidebarze i TopBarze.

3. **"14 dni" w TopBarze jest hardcoded** — powinno brać current_streak z profilu użytkownika. Pobierz z Supabase w dashboard layout i przekaż do TopBar.

---

## CZĘŚĆ A: System rang i XP

### Plik: features/gamification/lib/ranks.ts

```typescript
export interface RankTier {
  id: string
  name: string
  minXp: number
  maxXp: number
  colorClass: string // klasa Tailwind na border/accent
}

export const RANK_TIERS: RankTier[] = [
  { id: 'praktykant', name: 'Praktykant', minXp: 0, maxXp: 500, colorClass: 'text-amber-600' },
  { id: 'asystent', name: 'Asystent', minXp: 500, maxXp: 1500, colorClass: 'text-slate-300' },
  { id: 'rezydent-1', name: 'Rezydent I°', minXp: 1500, maxXp: 3000, colorClass: 'text-brand-gold' },
  { id: 'rezydent-2', name: 'Rezydent II°', minXp: 3000, maxXp: 5000, colorClass: 'text-brand-gold' },
  { id: 'rezydent-3', name: 'Rezydent III°', minXp: 5000, maxXp: 8000, colorClass: 'text-brand-gold' },
  { id: 'specjalista', name: 'Specjalista', minXp: 8000, maxXp: 12000, colorClass: 'text-white' },
  { id: 'mistrz', name: 'Mistrz LDEK', minXp: 12000, maxXp: Infinity, colorClass: 'text-white' },
]

export function getCurrentRank(xp: number): RankTier {
  return RANK_TIERS.find(r => xp >= r.minXp && xp < r.maxXp) || RANK_TIERS[0]
}

export function getNextRank(xp: number): RankTier | null {
  const currentIndex = RANK_TIERS.findIndex(r => xp >= r.minXp && xp < r.maxXp)
  return currentIndex < RANK_TIERS.length - 1 ? RANK_TIERS[currentIndex + 1] : null
}

export function getXpProgress(xp: number): { current: number; needed: number; percent: number } {
  const rank = getCurrentRank(xp)
  const current = xp - rank.minXp
  const needed = rank.maxXp - rank.minXp
  return { current, needed, percent: Math.min((current / needed) * 100, 100) }
}
```

### Zasady zdobywania XP (powtórz w .cursorrules lub jako stałe):

```typescript
export const XP_RULES = {
  CORRECT_ANSWER: 5,
  CORRECT_HARD: 10,       // poprawna odpowiedź na trudne pytanie
  STREAK_5: 15,           // bonus za 5 poprawnych z rzędu w sesji
  SESSION_COMPLETE: 20,   // ukończenie sesji (min. 10 pytań)
  DAILY_ACTIVITY: 10,     // codzienna aktywność (streak)
  REVIEW_ON_TIME: 8,      // powtórka w terminie (FSRS)
}
```

---

## CZĘŚĆ B: Strona osiągnięć i rankingu (/osiagniecia)

### Pliki do stworzenia:

```
app/(dashboard)/osiagniecia/page.tsx                          — Strona gamifikacji
features/gamification/components/PlayerCard.tsx                — Karta gracza (hero)
features/gamification/components/RankProgressBar.tsx           — Pasek postępu do następnej rangi
features/gamification/components/RankTierTrack.tsx             — Ścieżka rang (wizualizacja)
features/gamification/components/AchievementsGrid.tsx          — Siatka osiągnięć
features/gamification/components/AchievementCard.tsx           — Pojedyncze osiągnięcie
features/gamification/components/LeaderboardTable.tsx          — Tabela rankingowa
features/gamification/components/DailyChallengeCard.tsx        — Karta wyzwania dnia
features/gamification/server/loadGamification.ts              — Loader danych
features/gamification/lib/achievements-config.ts              — Definicje osiągnięć
features/gamification/lib/ranks.ts                            — Rangi (jak wyżej)
features/gamification/types.ts                                — Typy
```

### PlayerCard (hero, pełna szerokość):

Karta: bg-brand-card-1 rounded-card p-6, border border-brand-gold/20

**Lewa kolumna:**
- Avatar (inicjały, 64px, bg-brand-accent-2 text-brand-gold font-mono text-xl)
- Imię: font-heading text-heading-md (np. "Marek Nowak")
- Ranga: font-body text-body-md (np. "Praktykant") w kolorze odpowiednim dla rangi
- RankProgressBar pod rangą:
  - Cienki pasek (6px), tło rgba(255,255,255,0.06), wypełnienie brand-gold
  - Pod paskiem: "60 / 500 XP do następnego poziomu" w text-body-xs text-muted font-mono

**Środkowa kolumna — statystyki lifetime (font-mono):**
- "60 pytań rozwiązanych" z ikoną MessageSquare
- "70% średnia trafność" z ikoną Target
- "1 dzień streak" z ikoną Flame (brand-gold)
- "4 min łączny czas nauki" z ikoną Clock

**Prawa kolumna:**
- Duża ikona/badge rangi — shield/tarcza, monoline, 80px
  - Na razie: duże kółko z inicjałami rangi (np. "P" dla Praktykant)
  - Border w kolorze rangi

### RankTierTrack (pod PlayerCard):

Pozioma ścieżka pokazująca wszystkie 7 rang jako punkty/kółka na linii:
- Osiągnięte: wypełnione, pełna opacity
- Obecna: większe kółko, pulsujące brand-gold
- Przyszłe: outline, opacity-40
- Między nimi: linia — wypełniona do obecnej rangi, outline reszta
- Pod każdym kółkiem: nazwa rangi w text-body-xs, opcjonalnie zakres XP

### AchievementsGrid:

Nagłówek: "Osiągnięcia" w font-heading text-heading-md
Podnagłówek: "X / Y odblokowanych" w text-body-sm text-muted

Grid: grid-cols-4 na xl, grid-cols-3 na md, grid-cols-2 na sm, gap-4

### AchievementCard:

Trzy stany:

**ODBLOKOWANE:**
- bg-brand-card-1 border border-brand-gold/30 rounded-card p-4
- Ikona: 32px, text-brand-gold, wycentrowana
- Tytuł: font-body text-body-sm font-semibold text-white
- Opis: text-body-xs text-secondary
- Data odblokowania: text-body-xs text-muted

**W TRAKCIE:**
- bg-brand-card-1 border border-[rgba(255,255,255,0.06)] rounded-card p-4
- Ikona: 32px, text-secondary
- Tytuł + opis jak wyżej ale nieco przygaszone
- Pasek postępu: "34 / 50" z thin progress bar

**ZABLOKOWANE:**
- bg-brand-card-1 border border-[rgba(255,255,255,0.06)] rounded-card p-4 opacity-50
- Ikona: Lock (lucide), 32px, text-muted
- Tytuł: widoczny
- Opis: "???" (ukryty)

### Definicje osiągnięć (features/gamification/lib/achievements-config.ts):

```typescript
export const ACHIEVEMENTS = [
  // Kamienie milowe
  { id: 'pierwsza-sesja', name: 'Pierwsza sesja', description: 'Ukończ swoją pierwszą sesję nauki', icon: 'Rocket', category: 'milestones', targetValue: 1, xpReward: 25 },
  { id: 'setka', name: 'Setka', description: 'Odpowiedz na 100 pytań', icon: 'Hash', category: 'milestones', targetValue: 100, xpReward: 50 },
  { id: 'tysiac', name: 'Tysiąc pytań', description: 'Odpowiedz na 1000 pytań', icon: 'Trophy', category: 'milestones', targetValue: 1000, xpReward: 200 },
  { id: 'maraton', name: 'Maraton', description: 'Odpowiedz na 100 pytań w jednym dniu', icon: 'Zap', category: 'milestones', targetValue: 100, xpReward: 100 },

  // Trafność
  { id: 'perfekcyjna-sesja', name: 'Perfekcyjna sesja', description: 'Zdobądź 100% w sesji z minimum 25 pytań', icon: 'Star', category: 'accuracy', targetValue: 1, xpReward: 100 },
  { id: 'snajper', name: 'Snajper', description: 'Utrzymaj 90%+ trafność przez 7 kolejnych dni', icon: 'Target', category: 'accuracy', targetValue: 7, xpReward: 150 },

  // Regularność
  { id: 'tygodniowy-rytm', name: 'Tygodniowy rytm', description: 'Utrzymaj streak przez 7 dni', icon: 'Calendar', category: 'consistency', targetValue: 7, xpReward: 50 },
  { id: 'miesieczna-dyscyplina', name: 'Miesięczna dyscyplina', description: 'Utrzymaj streak przez 30 dni', icon: 'CalendarCheck', category: 'consistency', targetValue: 30, xpReward: 200 },
  { id: 'kwartalna-konsekwencja', name: 'Kwartalna konsekwencja', description: 'Utrzymaj streak przez 90 dni', icon: 'Award', category: 'consistency', targetValue: 90, xpReward: 500 },

  // Mistrzostwo
  { id: 'wszechstronny', name: 'Wszechstronny', description: 'Osiągnij 50% opanowania we wszystkich przedmiotach', icon: 'Globe', category: 'mastery', targetValue: 1, xpReward: 300 },

  // Specjalne
  { id: 'nocny-maratonczyk', name: 'Nocny maratończyk', description: 'Odpowiedz na 50 pytań po godzinie 22:00', icon: 'Moon', category: 'special', targetValue: 50, xpReward: 75 },
  { id: 'wczesny-ptak', name: 'Wczesny ptak', description: 'Ucz się przed godziną 6:00', icon: 'Sunrise', category: 'special', targetValue: 1, xpReward: 50 },
]
```

Wstaw te definicje do tabeli `achievements` w Supabase (wygeneruj INSERT INTO). Przy ładowaniu strony, dla każdego osiągnięcia sprawdź w `user_achievements` czy jest odblokowane / jaki postęp.

### LeaderboardTable:

Nagłówek: "Ranking — Nauki Podstawowe" w font-heading text-heading-md
Filtr: segmented pills "7 dni" | "30 dni" | "Wszystko" (domyślnie "30 dni")

**Na razie leaderboard będzie zawierał tylko obecnego użytkownika** (bo mamy jednego usera). Struktura tabeli:

Kolumny:
- Pozycja (#) — font-mono text-body-md
- Użytkownik — avatar inicjałów (24px) + imię, font-body text-body-md
- Poziom — nazwa rangi, kolorowana
- XP (okres) — font-mono text-body-sm text-brand-gold
- Trafność — font-mono, kolorowana (>75% green, 50-75% gold, <50% red)
- Streak — ikona Flame + liczba, font-mono

Top 3: specjalne tło:
- #1: rgba(201,168,76,0.08) (złoty tint)
- #2: rgba(192,192,192,0.06) (srebrny tint)  
- #3: rgba(205,127,50,0.06) (brązowy tint)

Wiersz obecnego użytkownika: border-l-[3px] border-brand-gold

Na przyszłość (nie implementuj teraz): kiedy będzie więcej użytkowników, pobierz top 20 i dołącz aktualnego usera na dole jeśli nie jest w top 20.

### DailyChallengeCard:

Nagłówek sekcji: "Wyzwania" w font-heading text-heading-md

Na razie pokaż 1-2 statyczne wyzwania (bez generowania dynamicznych):

Karta: bg-brand-card-1 rounded-card p-5 border border-[rgba(255,255,255,0.06)]
- Tytuł: "Wyzwanie dnia: Biochemia" w font-body text-body-md font-semibold
- Opis: "Odpowiedz na 15 pytań z biochemii z minimum 70% trafnością" w text-body-sm text-secondary
- Postęp: "0 / 15 pytań" z thin progress bar, font-mono text-body-xs
- Nagroda: pill "+50 XP" w bg-brand-gold/10 text-brand-gold rounded-pill px-2 py-0.5 text-body-xs
- Czas: "Pozostało: do końca dnia" w text-body-xs text-muted

Na razie wyzwania NIE muszą się automatycznie generować — hardcoded jest ok. Mechanizm generowania wyzwań dodamy później.

### Sidebar — aktywny link:

Pozycja "Streak i cel dzienny" w sidebarze zmień na "Osiągnięcia" z ikoną Award, linkuje do `/osiagniecia`.

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Animacje: achievement unlock powinno mieć subtelne scale-in (0.8 → 1, 300ms)
- Empty states z sensownymi komunikatami po polsku
- Leaderboard na razie z jednym userem — to jest ok

```

**Claude created `CURSOR-PROMPT-STEP8.md`**

```markdown
# CURSOR PROMPT — Krok 8: Panel użytkownika, płatności Stripe, responsywność, dopracowanie

Dodaj do kontekstu: .cursorrules, app/globals.css, lib/supabase/server.ts, features/shared/components/Sidebar.tsx, features/gamification/

---

## CZĘŚĆ A: Panel ustawień użytkownika (/ustawienia)

### Pliki do stworzenia:

```
app/(dashboard)/ustawienia/page.tsx                            — Strona ustawień
features/settings/components/ProfileSection.tsx                 — Sekcja profilu (avatar, imię, email)
features/settings/components/SubscriptionSection.tsx            — Sekcja subskrypcji
features/settings/components/StudyPreferencesSection.tsx        — Preferencje nauki
features/settings/components/NotificationsSection.tsx           — Ustawienia powiadomień
features/settings/components/AccountSection.tsx                 — Zarządzanie kontem
features/settings/components/AchievementsBadgesPreview.tsx      — Podgląd osiągnięć (mini)
features/settings/api/updateProfile.ts                          — Server action: aktualizacja profilu
```

### Layout strony:

Nagłówek: "Ustawienia" w font-heading text-heading-xl
Max-width: max-w-2xl (wąska kolumna, formularzowy layout)

Sekcje rozdzielone dividerami (border-t border-[rgba(255,255,255,0.06)] py-8):

---

### ProfileSection:

Nagłówek sekcji: "PROFIL" w uppercase text-body-xs tracking-widest text-muted font-medium

- Avatar: duże kółko (80px), bg-brand-accent-2, inicjały w font-mono text-2xl text-brand-gold
- Obok: przycisk "Zmień inicjały" (tekst link, text-brand-sage)
- Pod spodem:
  - Label "Imię i nazwisko" + input (prefilled z profilu)
  - Label "Email" + input (disabled, szary, tekst z auth)
  - Label "Ścieżka" + select: Stomatologia / Lekarski
  - Label "Rok studiów" + select: 1 / 2 / 3 (dla KNNP)
- Przycisk "Zapisz zmiany" — bg-brand-gold text-brand-bg rounded-btn px-6 py-2.5 font-semibold
  - Disabled jeśli nic się nie zmieniło
  - Po zapisie: toast "Zmiany zapisane"

Inputy: bg-brand-bg border border-[rgba(255,255,255,0.1)] rounded-btn px-4 py-3 text-white font-body
  focus:border-brand-gold focus:outline-none transition-colors

Select: ten sam styl + custom dropdown arrow (ChevronDown icon)

---

### SubscriptionSection:

Nagłówek sekcji: "SUBSKRYPCJA"

- Status: pill "Aktywna" (bg-success/10 text-success) lub "Nieaktywna" (bg-error/10 text-error)
- "Ważna do: 30.06.2027" w text-body-md text-secondary (z profilu — subscription_ends_at)
- Link "Zarządzaj subskrypcją →" w text-brand-sage hover:text-brand-gold
  - Na razie: link do Stripe Customer Portal (jeśli mamy stripe_customer_id)
  - Jeśli brak subskrypcji: przycisk "Wykup dostęp" → `/cennik` lub Stripe Checkout

Na razie nie implementuj pełnego Stripe flow — wystarczy statyczna sekcja z odpowiednimi stanami. Stripe Checkout dodamy w osobnym kroku.

---

### StudyPreferencesSection:

Nagłówek sekcji: "NAUKA"

- "Cel dzienny" — stepper (- / wartość / +)
  - Wartość: font-mono text-body-lg (np. "25 pytań")
  - Przyciski +/-: bg-brand-card-1 rounded-btn w-10 h-10, ikony Minus/Plus (lucide), hover:bg-brand-sage/20
  - Zakres: 5-100, krok 5
- "Domyślny tryb sesji" — select: Nauka / Egzamin / Powtórka
- "Domyślna liczba pytań" — select: 10 / 25 / 50

Zmiany zapisują się automatycznie (autosave z debounce 500ms) + mały tekst "Zapisano" pojawiający się na chwilę po zapisie.

---

### NotificationsSection:

Nagłówek sekcji: "POWIADOMIENIA"

Toggle rows (Switch z Radix UI):
- "Przypomnienie o powtórkach" — domyślnie włączone
  - Opis: "Powiadomienie gdy masz zaległe powtórki" w text-body-xs text-muted
- "Raport tygodniowy" — domyślnie wyłączone
  - Opis: "Cotygodniowe podsumowanie postępów na email" w text-body-xs text-muted

Switch styl: kiedy włączony — bg-brand-gold, kiedy wyłączony — bg-[rgba(255,255,255,0.1)]

---

### AccountSection:

Nagłówek sekcji: "KONTO"

- "Zmień hasło" — text link z ikoną Lock, text-secondary hover:text-white
  → Na razie: wywołuje supabase.auth.resetPasswordForEmail z emailem usera + toast "Link do zmiany hasła został wysłany na twój email"
- "Usuń konto" — text link z ikoną Trash2, text-error/60 hover:text-error
  - Pod linkiem: "Tej operacji nie można cofnąć" w text-body-xs text-muted
  - Po kliknięciu: dialog potwierdzenia (Radix Dialog):
    - "Czy na pewno chcesz usunąć konto?"
    - "Wszystkie Twoje dane, postępy i osiągnięcia zostaną trwale usunięte."
    - Dwa przyciski: "Anuluj" (outline) i "Tak, usuń konto" (bg-error text-white)
    - Na razie: po potwierdzeniu wywołaj supabase.auth.admin.deleteUser (lub oznacz profil jako deleted) + signOut + redirect /login

---

### AchievementsBadgesPreview (na dole strony ustawień):

Nagłówek sekcji: "OSIĄGNIĘCIA"

- Grid 6 kółek (mini badge circles, 40px każde)
- 3 odblokowane (brand-gold border + ikona), 3 zablokowane (muted border + Lock icon)
- Pod gridem: "Zobacz wszystkie osiągnięcia →" link do /osiagniecia

---

## CZĘŚĆ B: Responsywność mobilna

Przejrzyj WSZYSTKIE strony i komponenty. Upewnij się że:

### Sidebar:
- Desktop (≥1024px): rozwinięty, 260px
- Tablet/mobile (<1024px): automatycznie zwinięty do ikon (64px)
- Na mobile (<768px): sidebar jest ukryty domyślnie, dostępny przez hamburger button w TopBarze
  - Hamburger: ikona Menu (lucide) w lewym rogu TopBara, widoczna tylko na mobile
  - Kliknięcie otwiera sidebar jako overlay (fixed, z-50, bg-brand-bg, pełna wysokość) z przyciskiem X do zamknięcia
  - Tło pod overlayem: bg-black/50 z kliknięciem = zamknij

### TopBar:
- Desktop: pełny (breadcrumb + search + streak + bell + avatar)
- Mobile: hamburger + uproszczony breadcrumb (tylko ostatni segment) + avatar

### Moje przedmioty:
- Desktop: grid-cols-2 lub grid-cols-3
- Tablet: grid-cols-2
- Mobile: grid-cols-1

### Subject Dashboard:
- Stats row: grid-cols-4 → grid-cols-2 na tablet → grid-cols-1 na mobile (stack pionowy, mniejszy padding)
- SmartSessionCTA: config row wraps na mobile (flex-wrap)

### Sesja nauki:
- Mobile: sidebar ukryty, pytanie i opcje full-width, mniejszy font (text-body-md zamiast text-body-lg na pytaniu)
- Sticky bottom bar: pełna szerokość, przycisk "Następne pytanie" rozciągnięty

### Statystyki:
- Wykresy: grid-cols-2 → grid-cols-1 na mobile
- Radar chart: zmniejsz outerRadius na mobile

### Osiągnięcia:
- Grid: grid-cols-4 → grid-cols-2 na mobile
- Leaderboard: horizontal scroll na wąskich ekranach (overflow-x-auto) lub ukryj mniej ważne kolumny

### Podsumowanie sesji:
- SummaryHero: 3 kolumny → 1 kolumna na mobile (stack pionowy)
- Answer strip: wrap na wiele wierszy

---

## CZĘŚĆ C: Dopracowanie wizualne (polish pass)

### Loading states:
Każda strona ładująca dane z Supabase powinna mieć skeleton loader:
- Karty: bg-brand-card-1 rounded-card, pulsujący element w środku (animate-pulse bg-[rgba(255,255,255,0.04)])
- Tekst: prostokąty 60-80% szerokości, 12px height, rounded-sm, animate-pulse
- Wykresy: prostokąt placeholder o wymiarach wykresu

Stwórz reużywalny komponent:
```
features/shared/components/Skeleton.tsx
```
Props: `width`, `height`, `className`, `variant` ('text' | 'card' | 'circle')

### Empty states:
Każda strona/sekcja bez danych powinna mieć czytelny empty state:
- Ikona tematyczna (lucide, 48px, text-muted)
- Tytuł: font-heading text-heading-sm text-secondary
- Opis: text-body-md text-muted, max-w-md, text-center
- CTA jeśli sensowne (np. "Rozpocznij pierwszą sesję →")

Przykłady:
- Statystyki bez sesji: "Brak danych do wyświetlenia. Odpowiedz na pytania, a tutaj pojawią się Twoje statystyki."
- Słabe ogniwa bez danych: "Odpowiedz na więcej pytań, aby zidentyfikować słabe obszary."
- Osiągnięcia: "Zacznij naukę, aby zdobywać osiągnięcia!"

### Toast notifications:
Stwórz prosty toast system używając Radix Toast lub custom:
```
features/shared/components/Toast.tsx
features/shared/components/ToastProvider.tsx
```
- Pojawia się na dole-po prawej
- bg-brand-card-2 border border-[rgba(255,255,255,0.1)] rounded-card px-4 py-3 shadow-lg
- Auto-dismiss po 3s
- Warianty: success (border-success/30), error (border-error/30), info (border-brand-sage/30)
- Używany w: zapis profilu, zapis odpowiedzi (błąd), odblokowanie osiągnięcia

### Hover i focus states:
Przejrzyj wszystkie interaktywne elementy i upewnij się że mają:
- hover: zmiana koloru/tła, transition-colors duration-200
- focus-visible: outline 2px solid brand-gold, outline-offset 2px
- active: lekkie scale(0.98) na przyciskach

### Page transitions:
Dodaj subtelne fade-in na mount każdej strony dashboardowej:
```typescript
// W każdym page.tsx dashboardowym (wrapper div):
<div className="animate-fade-in">
  {/* content */}
</div>
```
Animacja `fade-in` jest już zdefiniowana w tailwind.config (keyframes).

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Mobile-first: testuj na 375px (iPhone SE) i 768px (tablet)
- Accessibility: każdy interaktywny element musi mieć focus-visible state
- Dark mode only (na razie nie implementuj light mode)

```

**Claude shared: CURSOR-PROMPT-STEP7.md, CURSOR-PROMPT-STEP8.md**

_[Artifact: CURSOR-PROMPT-STEP7, CURSOR-PROMPT-STEP8]_

Dwa kolejne kroki gotowe:

---

**Krok 7 — Gamifikacja** (to wklej teraz):
- **Bugfixy na start**: timer 0s, odmiana "1 dzień/2 dni", hardcoded streak w TopBarze
- **System rang**: Praktykant → Asystent → Rezydent I/II/III → Specjalista → Mistrz LDEK, z XP rules i progress barem
- **Strona /osiągnięcia**: PlayerCard z rangą i lifetime stats, RankTierTrack (pozioma ścieżka rang), grid osiągnięć (12 zdefiniowanych, medycznie tematycznych), leaderboard (na razie 1 user), wyzwanie dnia
- **Seed**: INSERT INTO achievements z 12 osiągnięciami

**Krok 8 — Polish & settings** (po kroku 7):
- **Panel ustawień /ustawienia**: profil (imię, ścieżka, rok), subskrypcja (placeholder na Stripe), preferencje nauki (cel dzienny, domyślny tryb), powiadomienia, konto (zmień hasło, usuń konto z dialogiem potwierdzenia)
- **Mobile responsiveness**: sidebar jako overlay na mobile, hamburger w TopBarze, gridy się stackują, sesja nauki full-width
- **Polish pass**: skeleton loaders, empty states z ikonami i CTA, toast notifications, hover/focus states, page transition fade-in

Po tych dwóch krokach masz **kompletną platformę KNNP** gotową do seedowania prawdziwych pytań i testowania przez użytkowników. Zostanie już tylko Stripe checkout (oddzielny krok) i wrzucenie pełnej bazy pytań.

## Human

no to w zasadzie we are good. chcialbym rozpoczac live testy, https://kurs-na-ldek.vercel.app/, ale nie przechodzi logowanie, w sensie auth nie jest podpiety z supabaser

## Assistant

Dwie rzeczy do sprawdzenia:

**1. Vercel Environment Variables** — wejdź na Vercel → Twój projekt → **Settings → Environment Variables**. Upewnij się że masz:

```
NEXT_PUBLIC_SUPABASE_URL=https://twoje.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
```

Klucze muszą być **prawdziwe** (nie placeholdery). Skopiuj je z Supabase → Settings → API.

**2. Supabase Redirect URL** — to jest prawdopodobnie główny problem. Wejdź na Supabase → **Authentication → URL Configuration** i dodaj:

```
Site URL:           https://kurs-na-ldek.vercel.app
Redirect URLs:      https://kurs-na-ldek.vercel.app/**
```

Dodaj też `http://localhost:3000/**` jeśli jeszcze nie ma (do dev).

**3.** Po dodaniu zmiennych w Vercelu musisz **redeployować**:

```bash
git add -A && git commit -m "trigger redeploy" --allow-empty && git push
```

Vercel ładuje env variables tylko przy buildzie — zmiana w dashboardzie bez redeployu nic nie da.

Daj znać czy po tych trzech krokach logowanie przechodzi na produkcji.

## Human

Nie udało się zalogować. Sprawdź dane i spróbuj ponownie.

nadal nie puszcza na prod

## Assistant

Musimy zobaczyć jaki błąd leci z Supabase. Wklej do Composera:

> W LoginForm.tsx dodaj tymczasowo wyświetlanie dokładnego błędu z Supabase — zamiast generycznego "Nie udało się zalogować" pokaż pełny error.message z odpowiedzi supabase.auth.signInWithPassword. Wyświetl go na stronie w czerwonym tekście pod przyciskiem logowania.

Po deployu spróbuj zalogować się na produkcji i daj screena z dokładnym błędem. Bez niego strzelamy w ciemno.

Albo szybciej — otwórz `https://kurs-na-ldek.vercel.app` w przeglądarce, **F12 → Console** i **Network** tab, kliknij "Zaloguj się" i pokaż mi co leci w konsoli / jaki status zwraca request do Supabase.

## Human

URL żądania
https://kurs-na-ldek.vercel.app/login
Metoda żądania
POST
Kod stanu
200 OK
Adres zdalny
64.29.17.131:443
Zasada dotycząca strony odsyłającej
strict-origin-when-cross-origin

## Assistant

Request dochodzi (200), ale Supabase odrzuca logowanie po cichu. Sprawdź **Vercel Logs** — tam będzie faktyczny błąd.

Wejdź na Vercel → Twój projekt → **Logs** (w lewym menu) → znajdź request POST /login i rozwiń go. Daj screena.

Albo szybciej — na produkcji otwórz **F12 → Network** → kliknij ten POST /login → zakładka **Response** (nie Headers) → pokaż mi co jest w body odpowiedzi.

## Human

mamy xd invalid api key

## Assistant

Klucze w Vercelu są złe. Wejdź na:

**Supabase** → Twój projekt → **Settings** → **API** → skopiuj dokładnie:
- **Project URL** (np. `https://abcdefgh.supabase.co`)
- **anon public** key (długi string zaczynający się od `eyJ...`)

Potem **Vercel** → Settings → Environment Variables → **edytuj** (nie dodawaj nowe, edytuj istniejące):
- `NEXT_PUBLIC_SUPABASE_URL` → wklej Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` → wklej anon key

Upewnij się że nie ma spacji przed ani po kluczu. Zapisz.

Potem redeploy:

```bash
git commit --allow-empty -m "fix: redeploy with correct supabase keys" && git push
```

Spróbuj zalogować się na produkcji. Powinno przejść.

## Human

to tak - widzisz, które ekrany są puste. Nie działa wybór liczby pytań, nie ma diagramu radarowego, klikając na koniec testu jest następne zamiast zakończ test, pytania powinno się móc cofać strzałkamik też albo robić swipe jak na tinderze. Podsumowanie ładuje się jakies 20 sekund - to za długo, wszystko musi byc max responsywne. Przygotuj rzeczy do wdrożenia na poprawę do cursora

[attachment: Zrzut ekranu 2026-04-6 o 15.24.24.png]

[attachment: Zrzut ekranu 2026-04-6 o 15.24.04.png]

[attachment: Zrzut ekranu 2026-04-6 o 15.23.56.png]

[attachment: Zrzut ekranu 2026-04-6 o 15.23.49.png]

## Assistant

**Claude created `CURSOR-PROMPT-BUGFIX-ROUND2.md`**

```markdown
# CURSOR PROMPT — Bugfixy i usprawnienia z testów produkcyjnych

Dodaj do kontekstu: .cursorrules, features/session/, features/statistics/, features/shared/components/, app/(dashboard)/

---

## KRYTYCZNE BUGI (napraw najpierw):

### BUG 1: Timer sesji = 0s

Timer nie działa. Czas sesji i średni czas na pytanie pokazują "0 s".

Sprawdź hook useTimer:
- Timer MUSI startować automatycznie gdy pytanie się załaduje
- Timer MUSI pauzować po kliknięciu "Sprawdź odpowiedź"
- Timer MUSI resetować się przy przejściu do następnego pytania
- Czas per pytanie MUSI być zapisywany w stanie sesji (answers[].timeSpentSeconds)
- Użyj `performance.now()` zamiast `setInterval` dla precyzji:

```typescript
const startTimeRef = useRef<number>(0)
const elapsedRef = useRef<number>(0)

function startTimer() {
  startTimeRef.current = performance.now()
}

function pauseTimer(): number {
  const elapsed = Math.round((performance.now() - startTimeRef.current) / 1000)
  elapsedRef.current = elapsed
  return elapsed
}
```

- W `submitAnswer`: przekazuj `timeSpentSeconds` z `pauseTimer()`
- W `completeSession`: `duration_seconds` = suma wszystkich `timeSpentSeconds`
- Formatowanie w SummaryHero:
  ```typescript
  function formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds} s`
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    if (min < 60) return sec > 0 ? `${min} min ${sec} s` : `${min} min`
    const h = Math.floor(min / 60)
    return `${h}h ${min % 60}m`
  }
  ```

### BUG 2: Podsumowanie ładuje się ~20 sekund

Strona podsumowania jest ZA WOLNA. Prawdopodobne przyczyny:

1. **completeSession robi za dużo zapytań sekwencyjnie** — zamień na `Promise.all`:
```typescript
const [sessionUpdate, profileUpdate, previousSession] = await Promise.all([
  supabase.from('study_sessions').update({...}).eq('id', sessionId),
  supabase.from('profiles').update({...}).eq('id', userId),
  supabase.from('study_sessions')
    .select('accuracy')
    .eq('user_id', userId)
    .eq('subject_id', subjectId)
    .eq('is_completed', true)
    .order('completed_at', { ascending: false })
    .limit(1)
    .single(),
])
```

2. **Strona podsumowania ponownie fetchuje dane z Supabase** — zamiast tego, przekaż dane przez URL state lub cache:
   - Opcja A: Po `completeSession()`, zapisz wynik w `sessionStorage` i redirect na podsumowanie — strona czyta z sessionStorage (natychmiastowe)
   - Opcja B: `completeSession()` zwraca `SessionSummaryData`, komponent redirectuje z danymi w stanie (useRouter + state)
   - Opcja A jest prostsza — zaimplementuj ją:

```typescript
// Po zakończeniu sesji:
const summaryData = await completeSession(sessionId, answers)
sessionStorage.setItem(`session-summary-${sessionId}`, JSON.stringify(summaryData))
router.push(`/sesja/${sessionId}/podsumowanie`)

// W podsumowaniu:
const cached = sessionStorage.getItem(`session-summary-${sessionId}`)
if (cached) {
  setSummaryData(JSON.parse(cached))
  // Nie rób dodatkowego fetcha z Supabase
} else {
  // Fallback: fetchuj z Supabase (wolniejsze, ale działa)
}
```

3. **Jeśli podsumowanie jest Server Component** — zamień na Client Component. Dane powinny być gotowe PRZED redirectem, nie fetchowane po.

### BUG 3: Ostatnie pytanie — brak "Zakończ sesję"

Gdy student odpowie na ostatnie pytanie (np. 10/10), przycisk nadal mówi "Następne pytanie →" zamiast "Zakończ sesję".

Fix w logice sesji:
```typescript
const isLastQuestion = currentIndex === questions.length - 1

// Przycisk na dole:
{isLastQuestion ? (
  <button onClick={handleCompleteSession}>
    Zakończ sesję
  </button>
) : (
  <button onClick={handleNextQuestion}>
    Następne pytanie →
  </button>
)}
```

Styl "Zakończ sesję": bg-success text-brand-bg (zielony zamiast złotego, żeby wyróżnić że to koniec).

### BUG 4: Konfiguracja liczby pytań nie działa

Na Subject Dashboard, segmented control "10 | 25 | 50 | Własna" jest statyczny — kliknięcie nie zmienia wartości.

Fix: Zamień SmartSessionCTA na client component ("use client") z lokalnym stanem:

```typescript
"use client"

const [questionCount, setQuestionCount] = useState(10)
const [mode, setMode] = useState<'nauka' | 'egzamin' | 'powtorka'>('nauka')
const [timeLimit, setTimeLimit] = useState(false)

// Przycisk "Rozpocznij sesję" buduje URL dynamicznie:
const sessionUrl = `/sesja/new?subject=${subjectId}&mode=${mode}&count=${questionCount}${timeLimit ? '&timer=1' : ''}`
```

Segmented pills:
- Aktywny pill: bg-brand-gold text-brand-bg rounded-pill px-3 py-1 font-medium
- Nieaktywny: bg-brand-card-1 text-secondary rounded-pill px-3 py-1 hover:text-white cursor-pointer transition-colors
- Kliknięcie zmienia stan

Jeśli jest mniej pytań w bazie niż wybrana liczba — pokaż info: "Dostępnych pytań: X" pod segmented control w text-body-xs text-muted.

---

## PUSTE EKRANY (napraw):

### Ekran "Pulpit" — pusty

Strona `/` (Pulpit) pokazuje tylko "Witaj w panelu głównym." — to placeholder. Zamiast tego, zbuduj mini-dashboard:

Plik: `app/(dashboard)/pulpit/page.tsx` (server component)

Zmień redirect w `app/(dashboard)/page.tsx` z `/przedmioty` na `/pulpit`.

Treść Pulpitu:

**Nagłówek**: "Witaj, {imię}!" w font-heading text-heading-lg
**Podnagłówek**: "Oto Twoje podsumowanie na dziś." w text-body-md text-secondary

**Rząd 1 — 3 karty (grid-cols-3):**

Karta 1: "CEL DZIENNY"
- Kołowy progress ring (64px): pytania_dziś / cel_dzienny (np. "9 / 25")
- Pod spodem: "pytań dzisiaj" w text-body-xs text-muted
- Jeśli cel osiągnięty: ring w kolorze success, tekst "Cel osiągnięty!" w text-success

Karta 2: "STREAK"  
- Duża liczba z ikoną Flame: "1 dzień" w font-mono text-2xl text-brand-gold
- Pod spodem: "Najdłuższy: X dni" w text-body-xs text-muted

Karta 3: "ZALEGŁE POWTÓRKI"
- Liczba pytań z next_review <= NOW() w font-mono text-2xl
- Jeśli > 0: text-warning + przycisk "Powtórz teraz →" (link do /sesja/new?mode=powtorka)
- Jeśli 0: text-success + "Brak zaległości!"

**Rząd 2 — "Szybki start" (pełna szerokość):**

Karta: bg-brand-card-1 rounded-card p-6, border-l-[3px] border-brand-gold
- "Kontynuuj naukę" w font-heading text-heading-md
- Ostatnio używany przedmiot: "Biochemia — 40% opanowania" z mini progress bar
- Przycisk "Rozpocznij sesję →" — bg-brand-gold text-brand-bg

**Rząd 3 — "Ostatnie sesje" (lista 3 ostatnich):**

Nagłówek: "Ostatnie sesje" w font-heading text-heading-sm

Każdy wiersz: bg-brand-card-1 rounded-card p-4
- Lewa: nazwa przedmiotu + tryb + data (np. "Biochemia · Nauka · dzisiaj")
- Środek: "67%" w font-mono, kolorowane (success/gold/error)
- Prawa: "9 pytań · 4 min" w text-body-xs text-muted

Jeśli brak sesji: "Nie masz jeszcze żadnych sesji. Rozpocznij naukę!" z CTA.

---

### Ekran "Sesja nauki" — pusty

Strona `/sesja` (bez /new i bez ID) pokazuje "Tryb nauki wkrótce." — to placeholder.

Zamień na ekran wyboru sesji:

Plik: `app/(dashboard)/sesja/page.tsx`

- Nagłówek: "Sesja nauki" w font-heading text-heading-xl
- Podnagłówek: "Wybierz przedmiot i rozpocznij" w text-body-md text-secondary

- Lista przedmiotów (pobierz z Supabase, product='knnp'):
  Każdy jako karta bg-brand-card-1 rounded-card p-5 z:
  - Nazwa przedmiotu
  - Mini stats: "X pytań · Y% opanowania"
  - Przycisk "Rozpocznij →"
  - Link do: `/przedmioty/{id}` (tam jest SmartSessionCTA z konfiguracją)

- Lub: "Szybka sesja — wszystkie przedmioty" — karta z border-brand-gold
  - "Algorytm dobierze pytania z różnych przedmiotów"
  - Przycisk → `/sesja/new?mode=nauka&count=10` (bez subject = mix)

---

## NAWIGACJA W SESJI (nowe feature):

### Nawigacja strzałkami i swipe

W widoku pytania (sesja nauki), dodaj:

1. **Strzałki klawiatury:**
```typescript
useEffect(() => {
  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft' && currentIndex > 0 && !isShowingFeedback) {
      goToPreviousQuestion()
    }
    if (e.key === 'ArrowRight' && canGoNext) {
      handleNextQuestion()
    }
    // Skróty klawiaturowe dla odpowiedzi:
    if (['1','2','3','4','5'].includes(e.key) && !isShowingFeedback) {
      const optionIndex = parseInt(e.key) - 1
      if (questions[currentIndex].options[optionIndex]) {
        selectOption(questions[currentIndex].options[optionIndex].id)
      }
    }
    if (e.key === 'Enter' && selectedOptionId && !isShowingFeedback) {
      checkAnswer()
    }
  }
  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [currentIndex, isShowingFeedback, selectedOptionId])
```

2. **Swipe na mobile (opcjonalnie — jeśli czas pozwala):**
Użyj Framer Motion `drag` prop:
```typescript
<motion.div
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  onDragEnd={(_, info) => {
    if (info.offset.x < -100 && canGoNext) handleNextQuestion()
    if (info.offset.x > 100 && currentIndex > 0) goToPreviousQuestion()
  }}
>
```

3. **Cofanie do poprzedniego pytania:**
- Przycisk "← Poprzednie" po lewej stronie sticky bottom bar
- Widoczny tylko jeśli currentIndex > 0
- Cofnięcie pokazuje pytanie z już zaznaczoną odpowiedzią i feedbackiem (read-only — nie można zmienić odpowiedzi po sprawdzeniu)
- Styl: text link, text-secondary hover:text-white, ikona ChevronLeft

4. **Dot indicators** (opcjonalnie):
Pod sticky bottom bar, rząd małych kropek — jedna per pytanie:
- Zielona: poprawna
- Czerwona: błędna  
- Złota: bieżące pytanie
- Szara: jeszcze nie odpowiedziane
- Kliknięcie na kropkę → skok do tego pytania (read-only jeśli już odpowiedziane)

---

## STATYSTYKI — BRAKUJĄCY RADAR CHART:

Radar chart "Opanowanie dziedzin" jest pusty lub nie renderuje się. Sprawdź:

1. Czy `SubjectRadarChart` importuje z `recharts`:
```typescript
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts'
```

2. Czy dane są w formacie:
```typescript
const data = [
  { subject: 'Biochemia', mastery: 40 },
  { subject: 'Anatomia', mastery: 0 },
  // ... reszta przedmiotów
]
```

3. Jeśli mastery = 0 dla wszystkich przedmiotów, radar powinien nadal renderować siatkę z etykietami i wypełnieniem na 0. NIE ukrywaj wykresu gdy brak danych — pokaż pustą siatkę z komunikatem "Odpowiadaj na pytania, aby widzieć postęp".

4. Upewnij się że `ResponsiveContainer` ma `width="100%"` i `height={300}`.

5. Na screenie widać radar z 2 osiami (Biochemia, Anatomia) — to ok bo mamy dane tylko z tych 2. Ale on nie renderuje kształtu. Sprawdź czy `Radar` component ma prawidłowy `dataKey`:
```typescript
<Radar
  name="Opanowanie"
  dataKey="mastery"
  stroke="#C9A84C"
  fill="#C9A84C"
  fillOpacity={0.15}
/>
```

---

## DROBNE POPRAWKI:

1. **"Sesja zakończona · 9 pytań"** — jeśli student wybrał 10 pytań ale odpowiedział na 9 (bo kliknął "Zakończ sesję" wcześniej), podsumowanie powinno mówić "9 z 10 pytań" a nie "9 pytań". Formatka: `{answered} z {total} pytań` jeśli answered < total, inaczej `{total} pytań`.

2. **Sidebar: "Sesja nauki"** link powinien prowadzić do `/sesja` (ekran wyboru), nie do pustej strony.

3. **Sidebar: "Pulpit"** link powinien prowadzić do `/pulpit`.

4. **"Poprzednia sesja: 70% (-3%)"** — to dobrze działa! Zachowaj.

5. **Odpowiedzi w przebiegu sesji**: Kwadraty 1-9 zamiast 1-10 na screenie — to dlatego że student odpowiedział na 9 z 10. Upewnij się że kwadrat 10 (nieodpowiedziane) jest szary z tekstem "—" lub "10" w przyciemnionej wersji.

6. **"Nowe pytania: 0" w podsumowaniu** — to poprawne jeśli student odpowiedział na te same pytania co w poprzedniej sesji (FSRS oznaczyło je jako 'review'). Ale sprawdź czy logika poprawnie liczy nowe vs powtórki.

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Performance: żadnych sekwencyjnych zapytań do Supabase — używaj Promise.all
- Animacje: Framer Motion, importuj z 'framer-motion'
- Keyboard shortcuts: nie koliduj z domyślnymi skrótami przeglądarki

```

**Claude shared: CURSOR-PROMPT-BUGFIX-ROUND2.md**

_[Artifact: CURSOR-PROMPT-BUGFIX-ROUND2]_

Ten prompt naprawia wszystko co widziałem na screenach. W skrócie:

**Krytyczne bugi:**
- **Timer 0s** — pełny fix z `performance.now()` zamiast setInterval, formatowanie czasu
- **Podsumowanie 20s** — dane cache'owane w sessionStorage PRZED redirectem, zero fetchy na stronie podsumowania
- **Ostatnie pytanie** — "Zakończ sesję" zamiast "Następne pytanie" gdy currentIndex === questions.length - 1
- **Konfiguracja pytań** — SmartSessionCTA jako client component z działającym stanem (10/25/50)

**Puste ekrany:**
- **Pulpit** — mini-dashboard: cel dzienny (progress ring), streak, zaległe powtórki, szybki start z ostatnim przedmiotem, 3 ostatnie sesje
- **Sesja nauki** — ekran wyboru przedmiotu z listą i opcją "szybkiej sesji mix"

**Nowe feature:**
- **Strzałki klawiatury** — ←/→ nawigacja, 1-5 wybór odpowiedzi, Enter sprawdzenie
- **Cofanie pytań** — przycisk "← Poprzednie" w bottom bar, read-only podgląd
- **Dot indicators** — kolorowe kropki pod bottom bar (zielona/czerwona/złota/szara)

**Poprawki:**
- Radar chart nie renderuje — fix danych i komponentu Recharts
- "9 pytań" → "9 z 10 pytań" gdy przerwano wcześniej
- Linki w sidebarze do właściwych ścieżek

Wklej cały prompt do Composera. Jak skończy — pushuj i przetestuj na produkcji. Daj screeny z Pulpitu i z sesji (nawigacja strzałkami).

## Human

oki. Tymczasem napisz mi uniwersalny format do pytań do naszej cudownej SupaBase

## Assistant

**Claude created `FORMAT-PYTAN-SUPABASE.md`**

```markdown
# Format pytań — Kurs na LDEK / KNNP
## Instrukcja dodawania pytań do Supabase

---

## 1. STRUKTURA BAZY

Tabela `questions` w Supabase:

| Kolumna           | Typ     | Wymagane | Opis                                              |
|-------------------|---------|----------|----------------------------------------------------|
| id                | TEXT    | TAK      | Unikalny identyfikator (np. bio-etc-001)           |
| topic_id          | TEXT    | TAK      | ID tematu z tabeli topics (np. BIO-ETC)            |
| text              | TEXT    | TAK      | Treść pytania                                      |
| options           | JSONB   | TAK      | Tablica opcji [{id, text}, ...]                   |
| correct_option_id | TEXT    | TAK      | ID poprawnej opcji (a/b/c/d/e)                    |
| explanation       | TEXT    | TAK      | Wyjaśnienie poprawnej odpowiedzi                   |
| difficulty        | TEXT    | NIE      | latwe / srednie / trudne (domyślnie: srednie)      |
| source_exam       | TEXT    | NIE      | Źródło egzaminu (np. LDEK 2023 Jesień)            |
| source_code       | TEXT    | NIE      | Kod pytania (np. LDEK-2023-J-42)                  |
| image_url         | TEXT    | NIE      | URL do obrazka klinicznego                         |
| is_active         | BOOLEAN | NIE      | Czy pytanie jest aktywne (domyślnie: true)         |

---

## 2. KONWENCJA NAZEWNICTWA ID

### Tematy (topic_id):
Format: {PRZEDMIOT}-{SKRÓT_TEMATU}

Przykłady:
  BIO-AA      → Biochemia: Aminokwasy i białka
  BIO-ETC     → Biochemia: Łańcuch oddechowy
  BIO-MET     → Biochemia: Metabolizm węglowodanów
  ANA-CZA     → Anatomia: Czaszka i kości twarzoczaszki
  ANA-NER     → Anatomia: Nerwy czaszkowe
  HIS-TKN     → Histologia: Tkanki
  FIZ-KRA     → Fizjologia: Krążenie
  FAR-ANT     → Farmakologia: Antybiotyki
  MIK-BAK     → Mikrobiologia: Bakteriologia
  PAT-ZAP     → Patofizjologia: Zapalenie
  CHE-ORG     → Chemia: Chemia organiczna
  BIO-BIO     → Biofizyka: Biofizyka promieniowania

### Pytania (id):
Format: {przedmiot}-{temat}-{numer}

Przykłady:
  bio-etc-001     → Biochemia, łańcuch oddechowy, pytanie 1
  bio-etc-002     → Biochemia, łańcuch oddechowy, pytanie 2
  ana-cza-001     → Anatomia, czaszka, pytanie 1
  fiz-kra-015     → Fizjologia, krążenie, pytanie 15
  far-ant-003     → Farmakologia, antybiotyki, pytanie 3

Numeracja: 001, 002, ... 999 (trzycyfrowa, z zerami wiodącymi)

---

## 3. SZABLON SQL (kopiuj-wklej do Supabase SQL Editor)

### Dodawanie nowego tematu:

```sql
INSERT INTO topics (id, subject_id, name, display_order, question_count)
VALUES ('BIO-LIP', 'biochemia', 'Metabolizm lipidów', 4, 0);
-- question_count zaktualizuj po dodaniu pytań
```

### Dodawanie pojedynczego pytania:

```sql
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, source_exam, source_code)
VALUES (
  'bio-lip-001',
  'BIO-LIP',
  'Treść pytania tutaj. Które stwierdzenie dotyczące beta-oksydacji kwasów tłuszczowych jest PRAWDZIWE?',
  '[
    {"id": "a", "text": "Zachodzi w cytoplazmie"},
    {"id": "b", "text": "Wymaga karnityno jako przenośnika przez wewnętrzną błonę mitochondrialną"},
    {"id": "c", "text": "Produkuje NADPH"},
    {"id": "d", "text": "Zachodzi wyłącznie w warunkach beztlenowych"},
    {"id": "e", "text": "Nie wymaga aktywacji kwasu tłuszczowego"}
  ]',
  'b',
  'Beta-oksydacja zachodzi w matrix mitochondrialnej. Długołańcuchowe kwasy tłuszczowe (>12C) wymagają układu karnitynowego (CPT-I, translokaza, CPT-II) do transportu przez wewnętrzną błonę mitochondrialną. CPT-I (na zewnętrznej błonie) jest enzymem regulatorowym — hamowanym przez malonylo-CoA (produkt ACC, pierwszy krok syntezy kwasów tłuszczowych). To zapobiega jednoczesnej syntezie i degradacji kwasów tłuszczowych.',
  'srednie',
  NULL,
  NULL
);
```

### Dodawanie wielu pytań naraz (batch):

```sql
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty) VALUES

('bio-lip-001', 'BIO-LIP',
 'Pytanie 1 tutaj?',
 '[{"id":"a","text":"Opcja A"},{"id":"b","text":"Opcja B"},{"id":"c","text":"Opcja C"},{"id":"d","text":"Opcja D"},{"id":"e","text":"Opcja E"}]',
 'b',
 'Wyjaśnienie pytania 1.',
 'srednie'),

('bio-lip-002', 'BIO-LIP',
 'Pytanie 2 tutaj?',
 '[{"id":"a","text":"Opcja A"},{"id":"b","text":"Opcja B"},{"id":"c","text":"Opcja C"},{"id":"d","text":"Opcja D"},{"id":"e","text":"Opcja E"}]',
 'c',
 'Wyjaśnienie pytania 2.',
 'latwe'),

('bio-lip-003', 'BIO-LIP',
 'Pytanie 3 tutaj?',
 '[{"id":"a","text":"Opcja A"},{"id":"b","text":"Opcja B"},{"id":"c","text":"Opcja C"},{"id":"d","text":"Opcja D"},{"id":"e","text":"Opcja E"}]',
 'a',
 'Wyjaśnienie pytania 3.',
 'trudne');

-- WAŻNE: ostatnie pytanie BEZ przecinka na końcu!
```

### Po dodaniu pytań — zaktualizuj licznik:

```sql
UPDATE topics SET question_count = (
  SELECT COUNT(*) FROM questions WHERE topic_id = 'BIO-LIP'
) WHERE id = 'BIO-LIP';
```

Albo zaktualizuj WSZYSTKIE tematy naraz:

```sql
UPDATE topics t SET question_count = (
  SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id
);
```

---

## 4. SZABLON CSV (do masowego importu)

Jeśli masz pytania w Excelu / Google Sheets, użyj tego formatu:

```csv
id,topic_id,text,option_a,option_b,option_c,option_d,option_e,correct,explanation,difficulty,source_exam,source_code
bio-lip-001,BIO-LIP,"Które stwierdzenie dotyczące beta-oksydacji jest prawdziwe?","Zachodzi w cytoplazmie","Wymaga karnityny","Produkuje NADPH","Zachodzi beztlenowo","Nie wymaga aktywacji","b","Beta-oksydacja zachodzi w matrix mitochondrialnej...","srednie","",""
bio-lip-002,BIO-LIP,"Drugi przykład pytania?","Opcja A","Opcja B","Opcja C","Opcja D","Opcja E","c","Wyjaśnienie...","latwe","",""
```

### Skrypt konwersji CSV → SQL:

Wklej do Cursora jako prompt:

> Napisz skrypt TypeScript (scripts/csv-to-sql.ts) który:
> 1. Czyta plik CSV z pytaniami (format: id, topic_id, text, option_a-e, correct, explanation, difficulty, source_exam, source_code)
> 2. Generuje plik .sql z INSERT INTO statements
> 3. Escapuje apostrofy w tekście (zamienia ' na '')
> 4. Formatuje options jako JSONB array
> 5. Uruchomienie: npx tsx scripts/csv-to-sql.ts input.csv output.sql

---

## 5. KONWERSJA Z FORMATU .ts (Valkyria) DO SQL

Twoje obecne pytania w formacie TypeScript:

```typescript
{
  id: 'egz24-024',
  text: 'Wskaż zdanie NIEPRAWDZIWE...',
  options: [
    { id: 'a', text: 'Opcja A' },
    { id: 'b', text: 'Opcja B' },
    ...
  ],
  correctOptionId: 'a',
  explanation: '...',
  topic: 'S4-ETC'
}
```

### Skrypt migracji (wklej do Cursora):

> Napisz skrypt TypeScript (scripts/migrate-ts-questions.ts) który:
> 1. Importuje wszystkie pliki z pytaniami z katalogu data/ (lub podaj ścieżkę)
> 2. Mapuje topic z formatu Valkyrii (np. 'S4-ETC') na nowy topic_id (np. 'BIO-ETC')
> 3. Generuje SQL INSERT statements
> 4. Obsługuje escapowanie znaków specjalnych w tekście i wyjaśnieniach
> 5. Usuwa emoji z wyjaśnień (❌, ⚠️, 🔑, 💡, etc.) — zamienia na tekst
> 6. Zamienia markdown w wyjaśnieniach (tabele, backticki) na czysty tekst
> 7. Wynik zapisuje do scripts/migrated-questions.sql

Mapowanie tematów (dostosuj do swoich danych):
```typescript
const TOPIC_MAP: Record<string, string> = {
  'S1-BIO': 'BIO-AA',       // lub inny temat biochemii
  'S4-ETC': 'BIO-ETC',
  'S2-ENZ': 'BIO-ENZ',
  // ... dodaj resztę
}
```

---

## 6. ZASADY PISANIA DOBRYCH PYTAŃ

### Treść pytania:
- Jedno jasne pytanie, nie zagnieżdżone
- Unikaj podwójnych negacji ("Które NIE jest NIEPRAWDZIWE")
- Jeśli pytanie jest o wyjątek: "Wskaż stwierdzenie FAŁSZYWE" / "Które NIE jest prawdziwe"
- Zapisuj pełne nazwy z polskimi znakami (β-oksydacja, α-helisa, łańcuch oddechowy)

### Opcje odpowiedzi:
- Zawsze 5 opcji (A-E)
- Wszystkie opcje powinny być wiarygodne (żadnych absurdalnych dystraktorów)
- Opcje o zbliżonej długości (żeby najdłuższa nie była "oczywistą" odpowiedzią)
- Kolejność: logiczna (np. od najmniejszego do największego) lub losowa

### Wyjaśnienie:
- ZAWSZE wyjaśnij DLACZEGO poprawna odpowiedź jest poprawna
- Wyjaśnij DLACZEGO główne dystraktory są błędne
- Dodaj kontekst kliniczny jeśli możliwy
- Dodaj mnemoniki jeśli pomagają (np. "LL = Leucyna + Lizyna = Lipidy")
- Długość: 2-5 zdań minimum. Lepiej za dużo niż za mało.
- Używaj polskich terminów medycznych z łacińskimi odpowiednikami w nawiasach

### Trudność:
- **latwe**: definicje, podstawowe fakty, "co to jest X"
- **srednie**: zastosowanie wiedzy, porównania, mechanizmy
- **trudne**: integracja wiedzy z kilku tematów, nietypowe przypadki, pułapki

### Source exam (opcjonalnie):
- Jeśli pytanie pochodzi z prawdziwego egzaminu: "LDEK 2023 Jesień", "LDEK 2024 Wiosna"
- Jeśli autorskie: zostaw NULL

---

## 7. PRZYKŁAD KOMPLETNEGO BATCHU (gotowy do wklejenia)

```sql
-- ============================================
-- BIOCHEMIA: Metabolizm lipidów (BIO-LIP)
-- Autor: [Twoje imię], Data: 2026-04-06
-- ============================================

-- Upewnij się że temat istnieje:
INSERT INTO topics (id, subject_id, name, display_order, question_count)
VALUES ('BIO-LIP', 'biochemia', 'Metabolizm lipidów', 4, 3)
ON CONFLICT (id) DO UPDATE SET question_count = 3;

-- Pytania:
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty) VALUES

('bio-lip-001', 'BIO-LIP',
 'Które stwierdzenie dotyczące beta-oksydacji kwasów tłuszczowych jest PRAWDZIWE?',
 '[{"id":"a","text":"Zachodzi w cytoplazmie komórki"},{"id":"b","text":"Wymaga układu karnitynowego do transportu długołańcuchowych kwasów tłuszczowych do matrix mitochondrialnej"},{"id":"c","text":"Produkuje NADPH jako główny koenzym redukujący"},{"id":"d","text":"Zachodzi wyłącznie w warunkach beztlenowych"},{"id":"e","text":"Nie wymaga uprzedniej aktywacji kwasu tłuszczowego do acylo-CoA"}]',
 'b',
 'Beta-oksydacja zachodzi w matrix mitochondrialnej i wymaga transportu acylo-CoA przez wewnętrzną błonę mitochondrialną za pomocą układu karnitynowego (CPT-I → translokaza karnitynowa → CPT-II). CPT-I jest enzymem regulatorowym, hamowanym allosterycznie przez malonylo-CoA — pierwszy produkt syntezy kwasów tłuszczowych. To mechanizm zapobiegający jednoczesnej syntezie i degradacji kwasów tłuszczowych. Kwasy tłuszczowe krótko- i średniołańcuchowe (<12C) mogą wchodzić do mitochondrium bez karnityny.',
 'srednie'),

('bio-lip-002', 'BIO-LIP',
 'Jaki jest końcowy produkt jednego cyklu beta-oksydacji kwasu tłuszczowego?',
 '[{"id":"a","text":"1 acetylo-CoA + 1 FADH₂ + 1 NADH"},{"id":"b","text":"1 acetylo-CoA + 1 NADPH + 1 FADH₂"},{"id":"c","text":"2 acetylo-CoA + 1 FADH₂"},{"id":"d","text":"1 acetylo-CoA + 2 NADH"},{"id":"e","text":"1 pirogronian + 1 FADH₂ + 1 NADH"}]',
 'a',
 'Jeden cykl beta-oksydacji obejmuje 4 reakcje: utlenienie (FAD→FADH₂), hydratację, utlenienie (NAD⁺→NADH), tiolizę (odcięcie acetylo-CoA). Produkty jednego cyklu to: 1 acetylo-CoA (2C) + 1 FADH₂ + 1 NADH + skrócony acylo-CoA (o 2C krótszy). Dla kwasu palmitynowego (16C): 7 cykli → 8 acetylo-CoA + 7 FADH₂ + 7 NADH.',
 'srednie'),

('bio-lip-003', 'BIO-LIP',
 'Malonylo-CoA jest inhibitorem którego enzymu?',
 '[{"id":"a","text":"Lipazy hormonowrażliwej (HSL)"},{"id":"b","text":"Karnitynopalmitylotransferazy I (CPT-I)"},{"id":"c","text":"Acylo-CoA dehydrogenazy"},{"id":"d","text":"Tiolazy (beta-ketotiolazy)"},{"id":"e","text":"Syntazy kwasów tłuszczowych (FAS)"}]',
 'b',
 'Malonylo-CoA (produkt karboksylazy acetylo-CoA, ACC) hamuje CPT-I — enzym na zewnętrznej błonie mitochondrialnej odpowiedzialny za przeniesienie grupy acylowej na karnitynę. Gdy ACC jest aktywna (stan dobrze odżywiony, wysoka insulina), malonylo-CoA blokuje wejście kwasów tłuszczowych do mitochondrium, zapobiegając ich beta-oksydacji. To elegancki mechanizm koordynacji: synteza kwasów tłuszczowych (cytoplazma) i ich degradacja (mitochondrium) nigdy nie zachodzą jednocześnie.',
 'trudne');
```

---

## 8. CHECKLISTKA PRZED WKLEJENIEM DO SUPABASE

Przed kliknięciem "Run" w SQL Editor, sprawdź:

- [ ] Każde pytanie ma unikalne `id` (nie powtarza się z istniejącymi)
- [ ] `topic_id` istnieje w tabeli `topics` (inaczej INSERT się nie powiedzie — foreign key)
- [ ] `correct_option_id` to jedno z: a, b, c, d, e
- [ ] `options` to poprawny JSON: zaczyna się od `[`, kończy na `]`, każdy obiekt ma `"id"` i `"text"`
- [ ] Apostrofy w tekście są podwojone: `it''s` zamiast `it's` (SQL escaping)
- [ ] Polskie znaki są prawidłowe (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- [ ] Ostatni INSERT w batchu NIE ma przecinka na końcu (przed średnikiem)
- [ ] `difficulty` to jedno z: latwe, srednie, trudne (bez polskich znaków — tak jest w schemacie)
- [ ] Po dodaniu pytań: zaktualizuj `question_count` w tabeli `topics`

```

**Claude shared: FORMAT-PYTAN-SUPABASE.md**

_[Artifact: FORMAT-PYTAN-SUPABASE]_

Masz kompletną dokumentację formatu pytań. W środku:

- **Konwencja nazewnictwa** — `BIO-ETC` dla tematów, `bio-etc-001` dla pytań, systematyczna i skalowalna
- **Szablon SQL** — kopiuj-wklej gotowy batch z pytaniami, od jednego pytania po setki naraz
- **Format CSV** — jeśli wolisz pisać pytania w Excelu/Google Sheets, jest szablon + instrukcja na skrypt konwersji CSV→SQL
- **Migracja z Valkyrii** — instrukcja i mapowanie tematów ze starego formatu .ts na nowy
- **Zasady pisania pytań** — żebyś mógł dać to Kasi (Content Validator) jako brief: jak pisać treść, wyjaśnienia, dystraktory, oznaczać trudność
- **Gotowy przykład batchu** — 3 pytania z metabolizmu lipidów, skopiuj i dostosuj
- **Checklista** — 8 punktów do odhaczenia zanim klikniesz Run w SQL Editor

Jak Cursor skończy bugfixy — zacznij masowo seedować pytania. Masz 10 przedmiotów KNNP, docelowo potrzebujesz ~100-200 pytań per przedmiot na MVP.

## Human

Nawigacja i pulpity
* `/` → przekierowanie na `/pulpit` (`app/(dashboard)/page.tsx`).
* `/pulpit` – `loadPulpit` + `PulpitDashboard` (cel dzienny, streak, powtórki, kontynuacja, ostatnie sesje). Liczba pytań „dziś” po stronie serwera z filtrem wg kalendarza Europe/Warsaw (`countQuestionsToday.ts`).
* `/sesja` – lista przedmiotów z `loadKnnpSubjectsData` + karta szybkiej sesji mieszanej (`/sesja/new?mode=nauka&count=10` bez `subject`).
* Sidebar: Pulpit → `/pulpit`, Sesja nauki → `/sesja`; aktywny stan dla `/sesja/*`.
* mobilePageTitle, cennik, StatisticsDashboard (pusty stan) – linki zsynchronizowane z nowymi ścieżkami.
Sesja mieszana (bez `subject`)
* `startSession` – opcjonalny `subjectId`; pusty = mix z całego knnp, powtórki przez `fetchDueReviewQuestionIdsForTopics` na zbiorze tematów knnp; `subject_id` w `study_sessions` z pierwszego pytania.
* Poprawka temat + przedmiot: dla `topicId` zestaw tematów do powtórek to znowu wszystkie tematy przedmiotu, a nie tylko ID pytań z tematu (`topicOkForDue`).
* `SessionPageClient` – usunięty wymóg parametru `subject` przy `new`.
SmartSessionCTA
* Stan: liczba pytań (10 / 25 / 50 / Własna), tryb, limit czasu (`timer=1`), dynamiczny link; `availableQuestionCount` z sumy `question_count` tematów na stronie przedmiotu.
Sesja nauki – cofanie i klawiatura
* `useSession`: `isPastReadOnly`, `goToPrevious`, `goForwardFromReview`.
* Strzałki: ← gdy `!isShowingFeedback` i `currentIndex > 0`; → gdy można iść dalej (w tym tryb przeglądu po cofnięciu).
* „Poprzednie” przy wyborze odpowiedzi; odczyt pól w trybie tylko do odczytu po cofnięciu.
* Logika Next / complete przeniesiona do `useSessionStudyFlow` + `submitAnswerWithRetry`, `SessionStudyView` ~124 linie.
Podsumowanie i statystyki
* `SummaryHero`: średni czas przez `formatSessionDuration`.
* `SummaryAnswerStrip`: sloty dla nieodpowiedzianych (już wcześniej w tej sesji).
* `SubjectRadarChart`: pusta siatka z placeholderem `{ name: "—", mastery: 0 }`, `ResponsiveContainer` z `height={300}`.
Nie zrobione (opcjonalne z promptu)
* Swipe (Framer) i kropki nawigacji – celowo pominięte, żeby nie rozpychać UI bez potrzeby.
* Strona przedmiotu na `/sesja` nadal pokazuje 0% opanowania, bo `loadKnnpSubjectsData` nie liczy mastery (to osobny krok pod realne dane).
Jeśli chcesz, mogę w kolejnym kroku podpiąć rzeczywiste % opanowania na liście `/sesja` albo dopracować aktywny stan sidebara (np. wyłączyć podświetlenie na `/sesja/.../podsumowanie`).

## Assistant

Solidnie — pulpit działa, sesja mieszana, cofanie strzałkami, SmartSessionCTA z dynamicznym linkiem. Pushuj na prod i daj screena z Pulpitu na produkcji. W międzyczasie leć z Krokiem 7 (gamifikacja) — masz go już gotowego w `CURSOR-PROMPT-STEP7.md`. Po nim Krok 8 (ustawienia + mobile + polish).

Jesteś na dobrej drodze — core loop działa: logowanie → wybór przedmiotu → sesja z pytaniami → feedback z FSRS → podsumowanie → statystyki. Zostaje gamifikacja, ustawienia, Stripe i masowe seedowanie pytań.

## Human

Design sesji nauki znacząco odbiega od reszty (patrz na odleglosc od krawedzi) , cel dzienny też 

Co więcej, nadal wybieranie kolejnych zakładek, np. postęp trwa parę sekund. Nie można tego raz, a dobrze sfetchować?

Zmierzyłem, podsumowanie testu trwa 10 sekund. Kto ma tyle czasu? Wszystko musi być w milisekundach, całe działanie apki. Przygotuj to.


Co więcej, przygotuj mi skrypt do terminala na przerabianie pytań z TS do SQL, nie bedziemy cursora angażować (chyba) XD

[attachment: IMG_4889.PNG]

[attachment: IMG_4888.PNG]

[attachment: IMG_4887.PNG]

## Assistant

Dwa deliverables — prompt na performance + skrypt migracji.

**Claude created `CURSOR-PROMPT-PERFORMANCE.md`**

```markdown
# CURSOR PROMPT — Performance: natychmiastowa nawigacja i spójność designu

Dodaj do kontekstu: .cursorrules, app/(dashboard)/layout.tsx, features/session/, features/shared/components/, app/globals.css

---

## PROBLEM GŁÓWNY: Każda zmiana zakładki trwa 2-5 sekund, podsumowanie 10 sekund

Przyczyna: Każda strona dashboardowa jest Server Component, który fetchuje dane z Supabase przy KAŻDYM renderze. Next.js nie cache'uje tych requestów, więc nawigacja = nowy fetch = czekanie.

### ROZWIĄZANIE 1: Prefetching + Link component

Next.js automatycznie prefetchuje strony linkowane przez `<Link>`. Upewnij się że WSZYSTKIE linki w Sidebarze i na stronach używają `next/link`, NIE `<a>` ani `router.push`:

```typescript
import Link from 'next/link'

// W Sidebar:
<Link href="/pulpit" prefetch={true}>Pulpit</Link>
<Link href="/przedmioty" prefetch={true}>Moje przedmioty</Link>
<Link href="/sesja" prefetch={true}>Sesja nauki</Link>
<Link href="/statystyki" prefetch={true}>Statystyki</Link>
<Link href="/osiagniecia" prefetch={true}>Osiągnięcia</Link>
<Link href="/ustawienia" prefetch={true}>Ustawienia</Link>
```

Sprawdź KAŻDY `router.push()` w kodzie — jeśli to nawigacja (nie redirect po akcji), zamień na `<Link>`.

### ROZWIĄZANIE 2: Loading states z Suspense

Dodaj `loading.tsx` do KAŻDEGO route'u dashboardowego. Next.js pokaże loading state natychmiast podczas fetchowania:

```
app/(dashboard)/pulpit/loading.tsx
app/(dashboard)/przedmioty/loading.tsx
app/(dashboard)/przedmioty/[subjectId]/loading.tsx
app/(dashboard)/statystyki/loading.tsx
app/(dashboard)/osiagniecia/loading.tsx
app/(dashboard)/ustawienia/loading.tsx
app/(dashboard)/sesja/loading.tsx
```

Każdy `loading.tsx` powinien wyglądać tak:

```typescript
export default function Loading() {
  return (
    <div className="animate-pulse space-y-6">
      {/* Skeleton nagłówka */}
      <div className="h-8 w-48 bg-brand-card-1 rounded-btn" />
      <div className="h-4 w-64 bg-brand-card-1 rounded-btn" />

      {/* Skeleton kart */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-48 bg-brand-card-1 rounded-card" />
        ))}
      </div>
    </div>
  )
}
```

Dostosuj skeleton do każdej strony:
- Pulpit: 3 karty hero + karta kontynuacji + lista sesji
- Przedmioty: karta postępu + grid kart przedmiotów
- Statystyki: 3 karty hero + 2 wykresy + lista
- Subject Dashboard: 4 karty stats + CTA + grid tematów

### ROZWIĄZANIE 3: Cache danych w layout

Dashboard layout fetchuje dane profilu i przedmiotów RAZ — przekazuje do dzieci przez context lub props. Nie fetchuj tych samych danych na każdej stronie osobno.

W `app/(dashboard)/layout.tsx`:

```typescript
import { createClient } from '@/lib/supabase/server'

export default async function DashboardLayout({ children }) {
  const supabase = await createClient()

  // Fetchuj RAZ — użyj we wszystkich child pages
  const [profileResult, subjectsResult] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', (await supabase.auth.getUser()).data.user?.id).single(),
    supabase.from('subjects').select('*').eq('product', 'knnp').order('display_order'),
  ])

  const profile = profileResult.data
  const subjects = subjectsResult.data || []

  return (
    <DashboardContext.Provider value={{ profile, subjects }}>
      <div className="flex h-screen">
        <Sidebar profile={profile} />
        <div className="flex-1 flex flex-col min-h-0">
          <TopBar profile={profile} />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </DashboardContext.Provider>
  )
}
```

Stwórz `features/shared/context/DashboardContext.tsx`:

```typescript
"use client"
import { createContext, useContext } from 'react'

interface DashboardData {
  profile: Profile | null
  subjects: Subject[]
}

const DashboardContext = createContext<DashboardData>({ profile: null, subjects: [] })

export function DashboardProvider({ children, value }: { children: React.ReactNode; value: DashboardData }) {
  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}

export function useDashboard() {
  return useContext(DashboardContext)
}
```

Strony mogą czytać z kontekstu zamiast fetchować:
```typescript
// W client components:
const { profile, subjects } = useDashboard()

// W server components: użyj props z layout lub fetchuj tylko dane SPECYFICZNE dla tej strony
```

### ROZWIĄZANIE 4: Podsumowanie sesji — zero fetchy

Podsumowanie MUSI być natychmiastowe. Zmień podejście:

1. `completeSession()` oblicza WSZYSTKIE dane podsumowania i zwraca je
2. Dane zapisuj w `sessionStorage` PRZED redirectem:

```typescript
// W useSession, po zakończeniu sesji:
const summaryData = await completeSession(sessionId, answers, questions)
sessionStorage.setItem(`summary-${sessionId}`, JSON.stringify(summaryData))
router.push(`/sesja/${sessionId}/podsumowanie`)
```

3. Strona podsumowania jest CLIENT component, czyta z sessionStorage:

```typescript
"use client"
export default function SummaryPage({ params }) {
  const [data, setData] = useState<SessionSummaryData | null>(null)

  useEffect(() => {
    const cached = sessionStorage.getItem(`summary-${params.sessionId}`)
    if (cached) {
      setData(JSON.parse(cached))
    }
  }, [params.sessionId])

  if (!data) return <Loading />  // skeleton, max 100ms

  return <SessionSummary data={data} />
}
```

4. NIGDY nie fetchuj danych podsumowania z Supabase na renderze — dane są już obliczone i gotowe.

### ROZWIĄZANIE 5: Parallel data fetching

Tam gdzie strona MUSI fetchować z Supabase (np. statystyki), ZAWSZE używaj `Promise.all`:

```typescript
// ŹLE — sekwencyjne (5 × 200ms = 1s):
const sessions = await supabase.from('study_sessions')...
const answers = await supabase.from('session_answers')...
const progress = await supabase.from('user_question_progress')...
const profile = await supabase.from('profiles')...
const challenges = await supabase.from('daily_challenges')...

// DOBRZE — równoległe (max 200ms):
const [sessions, answers, progress, profile, challenges] = await Promise.all([
  supabase.from('study_sessions')...,
  supabase.from('session_answers')...,
  supabase.from('user_question_progress')...,
  supabase.from('profiles')...,
  supabase.from('daily_challenges')...,
])
```

Przejrzyj WSZYSTKIE loadery w `features/*/server/` i zamień sekwencyjne fetche na `Promise.all`.

### ROZWIĄZANIE 6: Unstable_cache dla rzadko zmienianych danych

Przedmioty i tematy zmieniają się raz na semestr. Cache'uj je:

```typescript
import { unstable_cache } from 'next/cache'

const getCachedSubjects = unstable_cache(
  async () => {
    const supabase = await createClient()
    const { data } = await supabase.from('subjects').select('*').eq('product', 'knnp').order('display_order')
    return data || []
  },
  ['knnp-subjects'],
  { revalidate: 3600 } // odśwież co godzinę
)
```

---

## DESIGN — SPÓJNOŚĆ MOBILNA

### Problem: Strona "Sesja nauki" ma zerowy padding od krawędzi

Na screenie widać że `/sesja` nie ma paddingu po bokach na mobile — tekst "Sesja nauki" i karty dotykają krawędzi ekranu.

Fix: Upewnij się że KAŻDA strona dashboardowa ma spójny padding. To powinno być kontrolowane w JEDNYM miejscu — w `<main>` w dashboard layout:

```typescript
<main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
  {children}
</main>
```

Jeśli jakaś strona ma własny padding wrapper — USUŃ go. Padding powinien być TYLKO w layout.

Sprawdź KAŻDY plik page.tsx w `app/(dashboard)/`:
- Jeśli ma `<div className="p-4">` lub `<div className="px-6">` — usuń, bo layout już daje padding
- Jeśli ma `<div className="max-w-...">` — to ok, to ogranicza szerokość, nie padding

### Problem: Karta "Cel dzienny" — progress ring zbyt duży na mobile

Ring 64px + tekst "32/25" + "pytań dzisiaj" — to za dużo elementów w jednym wierszu na małym ekranie.

Fix: Na mobile (< 640px) zmień layout karty na pionowy:
```typescript
<div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
  <ProgressRing /> {/* 48px na mobile, 64px na desktop */}
  <div>...</div>
</div>
```

### Problem: "Witaj, test@kursnaldek.pl!"

Powinno być imię, nie email. Pobierz `display_name` z profilu:
```typescript
const greeting = profile?.display_name || profile?.email?.split('@')[0] || 'Studencie'
```

Jeśli `display_name` jest emailem (bo user nie podał imienia przy rejestracji) — wyświetl pierwszą część emaila przed @.

### Problem: "Najdłuższy: 1 dni"

Odmiana: "1 dzień", "2 dni", "5 dni". Użyj helpera `formatStreak` (powinien już istnieć z bugfixa kroku 7, jeśli nie — stwórz):

```typescript
export function formatDays(n: number): string {
  if (n === 1) return '1 dzień'
  return `${n} dni`
}
```

---

## WAŻNE ZASADY:
- Performance jest PRIORYTETEM — każda strona musi być interaktywna w < 500ms
- Żadnych sekwencyjnych fetchów — ZAWSZE Promise.all
- Loading states na KAŻDEJ stronie (loading.tsx)
- Prefetch na KAŻDYM linku w sidebarze
- Dane profilu i przedmiotów fetchowane RAZ w layout, nie na każdej stronie
- Podsumowanie sesji: ZERO fetchów z Supabase — dane z sessionStorage
- Spójny padding: TYLKO w layout, nie w poszczególnych stronach
- Wszystkie teksty po polsku z ogonkami

```

**Claude created `ts-to-sql.mjs`**

```javascript
#!/usr/bin/env node

/**
 * Konwerter pytań z formatu TypeScript (.ts) do SQL (Supabase)
 *
 * Użycie:
 *   node ts-to-sql.mjs input.ts output.sql
 *   node ts-to-sql.mjs input.ts                  # wypisuje na stdout
 *   node ts-to-sql.mjs input.ts output.sql --topic-map
 *
 * Format wejściowy (.ts):
 *   Tablica obiektów z polami: id, text, options[], correctOptionId, explanation, topic
 *
 * Format wyjściowy (.sql):
 *   INSERT INTO questions (...) VALUES (...);
 */

import { readFileSync, writeFileSync } from 'fs'
import { resolve } from 'path'

// ============================================
// KONFIGURACJA — dostosuj do swoich danych
// ============================================

// Mapowanie starych topic ID (Valkyria) → nowe topic ID (Supabase)
// Dodaj swoje mapowania tutaj:
const TOPIC_MAP = {
  // Biochemia
  'S1-BIO': 'BIO-AA',
  'S2-ENZ': 'BIO-ENZ',
  'S3-MET': 'BIO-MET',
  'S4-ETC': 'BIO-ETC',
  'S5-LIP': 'BIO-LIP',
  'S6-NK': 'BIO-NK',

  // Anatomia
  'A1-CZA': 'ANA-CZA',
  'A2-MIE': 'ANA-MIE',
  'A3-NAC': 'ANA-NAC',
  'A4-NER': 'ANA-NER',
  'A5-JAM': 'ANA-JAM',

  // Dodaj kolejne mapowania w miarę potrzeb...
  // 'STARY-ID': 'NOWY-ID',
}

// Domyślna trudność jeśli brak w źródle
const DEFAULT_DIFFICULTY = 'srednie'

// ============================================
// PARSOWANIE
// ============================================

function extractQuestionsFromTS(content) {
  // Strategia: znajdź wszystkie obiekty pytań w pliku .ts
  // Obsługuje formaty:
  //   export const questions = [...]
  //   const questions: Question[] = [...]
  //   export default [...]
  //   [{...}, {...}]

  // Usuń TypeScript-specific syntax
  let cleaned = content
    // Usuń type annotations
    .replace(/:\s*(Question|QuestionData|any)\[\]/g, '')
    .replace(/as\s+const/g, '')
    // Usuń export/const declarations — zostaw sam array
    .replace(/export\s+(default\s+)?/g, '')
    .replace(/const\s+\w+\s*=\s*/g, '')
    // Template literals → zwykłe stringi
    .replace(/`([^`]*)`/gs, (_, inner) => {
      // Zamień template literal na single-quote string
      const escaped = inner
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "''")
        .replace(/\n/g, '\\n')
        .replace(/\$\{[^}]+\}/g, '') // usuń ${} expressions
      return `'${escaped}'`
    })

  // Próbuj sparsować jako JSON-like
  // Zamień single quotes na double quotes (ale nie wewnątrz stringów)
  // To jest uproszczone — dla złożonych przypadków użyj eval

  try {
    // Podejście 1: eval (działa dla większości formatów .ts)
    const fn = new Function(`return ${cleaned}`)
    return fn()
  } catch (e) {
    // Podejście 2: regex extraction
    console.error('Nie udało się sparsować pliku automatycznie.')
    console.error('Błąd:', e.message)
    console.error('')
    console.error('Spróbuj wyeksportować pytania jako JSON:')
    console.error('  W pliku .ts dodaj na końcu:')
    console.error('  console.log(JSON.stringify(questions, null, 2))')
    console.error('  Uruchom: npx tsx plik.ts > pytania.json')
    console.error('  Potem: node ts-to-sql.mjs pytania.json output.sql')
    process.exit(1)
  }
}

// ============================================
// CZYSZCZENIE TEKSTU
// ============================================

function cleanExplanation(text) {
  if (!text) return ''

  return text
    // Usuń emoji
    .replace(/[\u{1F600}-\u{1F64F}]/gu, '')  // emotikony
    .replace(/[\u{1F300}-\u{1F5FF}]/gu, '')  // symbole
    .replace(/[\u{1F680}-\u{1F6FF}]/gu, '')  // transport
    .replace(/[\u{1F1E0}-\u{1F1FF}]/gu, '')  // flagi
    .replace(/[\u{2600}-\u{26FF}]/gu, '')    // misc symbols
    .replace(/[\u{2700}-\u{27BF}]/gu, '')    // dingbats
    .replace(/[❌⚠️🔑💡🔥✅❓⭐🧬🔬💊🩺📖📝✨🎯]/g, '')

    // Zamień markdown tabele na tekst
    .replace(/\|[^\n]+\|/g, (match) => {
      // Pomiń linie separatorów (|---|---|)
      if (/^[\s|:-]+$/.test(match)) return ''
      // Zamień | na spacje
      return match.replace(/\|/g, ' ').trim()
    })

    // Zamień markdown formatowanie na czysty tekst
    .replace(/\*\*([^*]+)\*\*/g, '$1')      // **bold** → bold
    .replace(/\*([^*]+)\*/g, '$1')           // *italic* → italic
    .replace(/```[^`]*```/gs, (match) => {   // ```code blocks``` → tekst
      return match.replace(/```\w*\n?/g, '').trim()
    })
    .replace(/`([^`]+)`/g, '$1')             // `inline code` → tekst

    // Wyczyść wielokrotne spacje i puste linie
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]+/g, ' ')
    .trim()
}

function escapeSQL(text) {
  if (!text) return ''
  return text.replace(/'/g, "''")
}

// ============================================
// GENEROWANIE SQL
// ============================================

function questionToSQL(q, index) {
  // Mapuj topic ID
  const topicId = TOPIC_MAP[q.topic] || q.topic_id || q.topicId || q.topic
  if (!topicId) {
    console.warn(`⚠️  Pytanie ${q.id}: brak topic ID, pomijam`)
    return null
  }

  // ID pytania
  const id = q.id || `q-${String(index + 1).padStart(3, '0')}`

  // Tekst pytania
  const text = escapeSQL(q.text || q.question || '')
  if (!text) {
    console.warn(`⚠️  Pytanie ${id}: brak tekstu, pomijam`)
    return null
  }

  // Opcje odpowiedzi
  const options = (q.options || []).map(opt => ({
    id: opt.id || opt.letter || '',
    text: opt.text || opt.content || opt.label || '',
  }))

  if (options.length === 0) {
    console.warn(`⚠️  Pytanie ${id}: brak opcji odpowiedzi, pomijam`)
    return null
  }

  const optionsJSON = JSON.stringify(options).replace(/'/g, "''")

  // Poprawna odpowiedź
  const correctId = q.correctOptionId || q.correct_option_id || q.correct || q.answer || ''

  // Wyjaśnienie
  const explanation = escapeSQL(cleanExplanation(q.explanation || q.rationale || ''))

  // Trudność
  const difficulty = q.difficulty || DEFAULT_DIFFICULTY

  // Źródło egzaminu
  const sourceExam = q.source_exam || q.sourceExam || q.exam || null
  const sourceCode = q.source_code || q.sourceCode || q.code || null

  return `('${escapeSQL(id)}', '${escapeSQL(topicId)}',
 '${text}',
 '${optionsJSON}',
 '${escapeSQL(correctId)}',
 '${explanation}',
 '${difficulty}',
 ${sourceExam ? `'${escapeSQL(sourceExam)}'` : 'NULL'},
 ${sourceCode ? `'${escapeSQL(sourceCode)}'` : 'NULL'})`
}

function generateSQL(questions) {
  const header = `-- ============================================
-- Pytania wygenerowane ze skryptu ts-to-sql
-- Data: ${new Date().toISOString().split('T')[0]}
-- Liczba pytań: ${questions.length}
-- ============================================

`

  // Filtruj pytania bez błędów
  const sqlValues = questions
    .map((q, i) => questionToSQL(q, i))
    .filter(Boolean)

  if (sqlValues.length === 0) {
    console.error('❌ Żadne pytanie nie przeszło walidacji!')
    process.exit(1)
  }

  const insertStatement = `INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, source_exam, source_code) VALUES

${sqlValues.join(',\n\n')};`

  // Aktualizacja liczników
  const topicIds = [...new Set(questions.map(q => TOPIC_MAP[q.topic] || q.topic_id || q.topicId || q.topic).filter(Boolean))]
  const updateCounters = topicIds.map(tid =>
    `UPDATE topics SET question_count = (SELECT COUNT(*) FROM questions WHERE topic_id = '${tid}') WHERE id = '${tid}';`
  ).join('\n')

  return `${header}${insertStatement}

-- Aktualizacja liczników pytań w tematach:
${updateCounters}

-- Gotowe! Wklejone ${sqlValues.length} pytań.
`
}

// ============================================
// MAIN
// ============================================

const args = process.argv.slice(2)

if (args.length === 0) {
  console.log(`
Konwerter pytań TS/JSON → SQL (Supabase)

Użycie:
  node ts-to-sql.mjs plik_z_pytaniami.ts [output.sql]
  node ts-to-sql.mjs pytania.json [output.sql]

Jeśli nie podasz output — wypisze SQL na stdout.

Obsługiwane formaty wejściowe:
  .ts   — TypeScript z tablicą pytań (export const questions = [...])
  .json — JSON array z pytaniami

Konfiguracja:
  Edytuj TOPIC_MAP na górze pliku żeby zmapować stare ID tematów na nowe.
`)
  process.exit(0)
}

const inputPath = resolve(args[0])
const outputPath = args[1] ? resolve(args[1]) : null

console.log(`📂 Wczytuję: ${inputPath}`)

const raw = readFileSync(inputPath, 'utf-8')

let questions

if (inputPath.endsWith('.json')) {
  questions = JSON.parse(raw)
} else {
  questions = extractQuestionsFromTS(raw)
}

if (!Array.isArray(questions)) {
  console.error('❌ Plik nie zawiera tablicy pytań!')
  process.exit(1)
}

console.log(`📋 Znaleziono ${questions.length} pytań`)

const sql = generateSQL(questions)

if (outputPath) {
  writeFileSync(outputPath, sql, 'utf-8')
  console.log(`✅ Zapisano SQL do: ${outputPath}`)
} else {
  console.log('\n--- SQL OUTPUT ---\n')
  console.log(sql)
}

// Podsumowanie
const mapped = questions.filter(q => TOPIC_MAP[q.topic]).length
const unmapped = questions.filter(q => q.topic && !TOPIC_MAP[q.topic]).length

if (unmapped > 0) {
  console.warn(`\n⚠️  ${unmapped} pytań ma niezmapowane topic ID:`)
  const unknownTopics = [...new Set(questions.filter(q => q.topic && !TOPIC_MAP[q.topic]).map(q => q.topic))]
  unknownTopics.forEach(t => console.warn(`   - "${t}" → dodaj do TOPIC_MAP`))
}

console.log(`\n📊 Podsumowanie:`)
console.log(`   Zmapowane: ${mapped}`)
console.log(`   Niezmapowane: ${unmapped}`)
console.log(`   Wygenerowane SQL: ${questions.length - unmapped} pytań`)

```

**Claude shared: CURSOR-PROMPT-PERFORMANCE.md, ts-to-sql.mjs**

_[Artifact: CURSOR-PROMPT-PERFORMANCE, ts-to-sql]_

Dwa deliverables:

---

**CURSOR-PROMPT-PERFORMANCE.md** — wklej do Composera. Robi 6 rzeczy:

1. **Prefetching** — każdy link w sidebarze z `prefetch={true}`, Next.js załaduje stronę zanim klikniesz
2. **loading.tsx na każdej stronie** — zamiast białego ekranu przez 3s, natychmiast skeleton loader
3. **Cache danych w layout** — profil i przedmioty fetchowane RAZ w dashboard layout, nie na każdej podstronie osobno
4. **Podsumowanie z sessionStorage** — zero fetchów z Supabase, dane zapisane PRZED redirectem, render < 100ms
5. **Promise.all** — przejrzy wszystkie loadery i zamieni sekwencyjne fetche na równoległe
6. **Design fix** — spójny padding z layoutu, "Witaj, imię!" zamiast emaila, odmiana "1 dzień"

---

**ts-to-sql.mjs** — skrypt migracji. Wrzuć go do `scripts/` w projekcie. Użycie:

```bash
# Z pliku TypeScript:
node scripts/ts-to-sql.mjs data/pytania-biochemia.ts output.sql

# Z pliku JSON:
node scripts/ts-to-sql.mjs pytania.json output.sql

# Na stdout (bez pliku):
node scripts/ts-to-sql.mjs data/pytania.ts
```

Skrypt:
- Parsuje Twój format z Valkyrii (id, text, options, correctOptionId, explanation, topic)
- Mapuje stare topic ID na nowe (edytuj `TOPIC_MAP` na górze pliku)
- Usuwa emoji z wyjaśnień (❌, 💡, 🔑 itd.)
- Zamienia markdown (tabele, bold, code blocks) na czysty tekst
- Escapuje apostrofy dla SQL
- Generuje gotowy INSERT INTO + UPDATE question_count
- Wypluwany SQL wklejasz bezpośrednio do Supabase SQL Editor → Run

Wklej performance prompt do Cursora TERAZ — to jest najwyższy priorytet. Apka musi być szybka.

## Human

Nie zaimplementował zmian z sesji nauki, nadal chowa pasek i jest wklejona do lewej strony, wymuś na nim, żeby to zrobił. Dodatkowo - sesja nauki pokrywa się z zakładką moje przedmioty. Potrzebujemy byś wymyślił redesign sekcji sesja nauki, bo tak dalej być nie może. Jak kliknę w szczegóły - i tak przenosi mnie do sekcji moje przedmioty XD no to albo ogarniamy to jako jedno, albo likwidujemy.


Podsumowanie sesji też trwa w chuj długo. Design pytań też odbiega od stitcha jak sam widzisz, nie jest to premiujm i smart + dla kogoś kto nawiguje strzałkami - ocena pózniej czy było łatwe czy nie, stopuje cały workflow. to też jest do poprayw.


Oprocz tego - przygotuj kompleksowo kolejny krok implementacji. Wazna sprawa - unikamy spagheetti kodu, to ma byc zrobione dobrze

[attachment: Zrzut ekranu 2026-04-6 o 16.05.09.png]

[attachment: Zrzut ekranu 2026-04-6 o 16.05.03.png]

[attachment: Zrzut ekranu 2026-04-6 o 16.06.30.png]

## Assistant

Masz rację na każdym punkcie. Sesja nauki jako osobna zakładka to duplikacja — likwidujemy ją. Confidence rating po każdym pytaniu to blocker flow — przenosimy go. Design sesji odbiega od Stitcha — przerabiamy. Lecę z jednym mega-promptem który to wszystko ogarnia.

**Claude created `CURSOR-PROMPT-REDESIGN.md`**

```markdown
# CURSOR PROMPT — Redesign sesji nauki, likwidacja duplikacji, performance

Dodaj do kontekstu: .cursorrules, app/globals.css, features/session/, features/subjects/, features/shared/components/Sidebar.tsx, app/(dashboard)/

WAŻNE: Ten prompt wymaga zmian architektonicznych. Czytaj CAŁOŚĆ przed rozpoczęciem. Nie rób połowicznie.

---

## CZĘŚĆ A: LIKWIDACJA DUPLIKACJI — SESJA NAUKI

### Problem:
Zakładka "Sesja nauki" (`/sesja`) to kopia "Moje przedmioty" — ta sama lista przedmiotów z przyciskiem "Rozpocznij". Student widzi to samo dwa razy. "Szczegóły" z /sesja prowadzi do /przedmioty, co jest absurdalne.

### Rozwiązanie:
1. **USUŃ** stronę `/sesja` jako listę przedmiotów (`app/(dashboard)/sesja/page.tsx`)
2. **ZMIEŃ** Sidebar: pozycja "Sesja nauki" → **USUŃ** ją z nawigacji
3. Sidebar ma teraz 5 pozycji:
   - Pulpit (`/pulpit`)
   - Moje przedmioty (`/przedmioty`)
   - Statystyki (`/statystyki`)
   - Osiągnięcia (`/osiagniecia`)
   - Ustawienia (`/ustawienia`)
4. Sesję nauki uruchamia się Z WEWNĄTRZ przedmiotu:
   - Pulpit → "Kontynuuj naukę" → `/sesja/new?subject=biochemia&mode=nauka&count=10`
   - Moje przedmioty → klik na przedmiot → Subject Dashboard → "Rozpocznij sesję"
   - Pulpit → "Zaległe powtórki" → `/sesja/new?mode=powtorka&count=10` (mix z wszystkich przedmiotów)
5. **ZACHOWAJ** route `/sesja/[sessionId]` — to jest aktywna sesja (pytania)
6. **ZACHOWAJ** route `/sesja/[sessionId]/podsumowanie` — to jest podsumowanie

### Pulpit — dodaj szybkie akcje:

Na stronie Pulpitu dodaj sekcję "Szybkie akcje" pod kartami hero (cel dzienny, streak, powtórki):

Rząd 3 przycisków (grid-cols-3, gap-4):

Karta 1: "Szybka sesja" — ikona Zap
- "10 pytań z losowych przedmiotów"
- Przycisk → `/sesja/new?mode=nauka&count=10`
- bg-brand-card-1 rounded-card p-4 border border-brand-gold/20 hover:border-brand-gold/40 transition cursor-pointer

Karta 2: "Zaległe powtórki" — ikona RotateCcw
- "{X} pytań do powtórki" (z bazy) lub "Brak zaległości"
- Przycisk → `/sesja/new?mode=powtorka&count=10`
- Disabled jeśli 0 zaległych

Karta 3: "Tryb egzaminacyjny" — ikona GraduationCap
- "Symulacja egzaminu: 50 pytań, limit czasu"
- Przycisk → `/sesja/new?mode=egzamin&count=50&timer=1`

---

## CZĘŚĆ B: REDESIGN WIDOKU SESJI NAUKI (pytania)

### Obecny problem:
- Sidebar jest widoczny i zajmuje miejsce
- Pytanie jest wciśnięte do lewej, nie wycentrowane
- Design nie jest premium — brak głębi, brak hierarchy
- Confidence rating po KAŻDYM pytaniu przerywa flow

### Nowy design — wzorowany na Stitchu:

#### Layout sesji:
- **Sidebar UKRYTY** — w sesji nauki sidebar jest kompletnie niewidoczny (display: none), nie collapsed, nie overlay — USUNIĘTY z widoku
- Pytanie zajmuje PEŁNĄ szerokość ekranu z max-width: 800px, mx-auto
- Tło: bg-brand-bg (czyste, bez kart obok)

Jak to zrobić: w dashboard layout, gdy pathname zaczyna się od `/sesja/` i NIE kończy się na `/podsumowanie` → nie renderuj Sidebar ani TopBar. Renderuj TYLKO `{children}`.

```typescript
// app/(dashboard)/layout.tsx
const pathname = usePathname() // lub sprawdź w server component
const isActiveSession = pathname?.startsWith('/sesja/') && !pathname?.endsWith('/podsumowanie')

if (isActiveSession) {
  return <div className="min-h-screen bg-brand-bg">{children}</div>
}

// Normalny layout z sidebar + topbar
return (
  <div className="flex h-screen">
    <Sidebar ... />
    ...
  </div>
)
```

#### SessionTopBar (custom, NIE dashboard TopBar):

Sticky top, pełna szerokość, h-14, bg-brand-bg border-b border-[var(--border-subtle)]

Layout: flex items-center justify-between px-6

- **Lewa**: pill z nazwą przedmiotu (bg-brand-card-1 rounded-pill px-4 py-1.5 text-body-sm font-medium text-white)
- **Środek**: "Pytanie X / Y" w font-mono text-body-sm text-secondary + cienki progress bar pod tekstem (3px, gold fill, pełna szerokość środkowej sekcji)
- **Prawa**: timer (font-mono text-body-md, widoczny tylko w trybie egzaminu) + przycisk "Zakończ sesję ✕" (text-body-sm text-muted hover:text-error)

#### QuestionCard (środek ekranu):

Container: max-w-3xl mx-auto px-6 py-8

**Metadata row** (nad pytaniem):
- Badge trudności + nazwa tematu
- Layout: flex items-center gap-2 mb-4
- Badge trudności: rounded-pill px-3 py-1 text-body-xs font-medium
  - Łatwe: bg-success/10 text-success border border-success/20
  - Średnie: bg-brand-gold/10 text-brand-gold border border-brand-gold/20
  - Trudne: bg-error/10 text-error border border-error/20
- Nazwa tematu: text-body-sm text-muted

**Tekst pytania**:
- font-body text-lg leading-relaxed text-white
- mb-8

**Opcje odpowiedzi** (AnswerOption):

Każda opcja to card, pełna szerokość, mb-3:
- bg-brand-card-1 rounded-card px-5 py-4
- border border-[var(--border-subtle)]
- hover:border-brand-sage/40 transition-all duration-200 cursor-pointer
- flex items-start gap-4

Literka (A/B/C/D/E):
- w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
- font-mono text-body-sm font-medium
- Domyślny: bg-brand-bg text-secondary border border-[var(--border-light)]
- Hover: border-brand-sage text-white
- Wybrany (przed sprawdzeniem): bg-brand-gold text-brand-bg border-brand-gold
- Po sprawdzeniu — poprawna: bg-success text-brand-bg border-success
- Po sprawdzeniu — błędna (wybrana): bg-error text-white border-error
- Po sprawdzeniu — poprawna (nie wybrana): border-success/50 text-success

Tekst odpowiedzi:
- font-body text-body-md text-secondary
- Wybrany: text-white
- Po sprawdzeniu — poprawna: text-success
- Po sprawdzeniu — błędna: text-error

**Przycisk "Sprawdź odpowiedź"**:
- mt-6 w-full
- bg-brand-gold text-brand-bg font-body font-semibold text-body-md rounded-btn py-4
- hover:brightness-110 transition
- disabled:opacity-40 disabled:cursor-not-allowed
- Widoczny TYLKO gdy opcja jest wybrana i jeszcze nie sprawdzona

#### FeedbackPanel (po sprawdzeniu):

Animacja: wjeżdża od dołu (Framer Motion, y: 20 → 0, opacity 0 → 1, 300ms)

**Nagłówek wyniku** (mt-6):
- Poprawna: flex items-center gap-2, ikona CheckCircle (lucide, 24px) + "Poprawna odpowiedź!" w text-success font-semibold text-lg
- Błędna: ikona XCircle + "Niepoprawna odpowiedź" w text-error font-semibold text-lg
- Pod spodem: "Twoja odpowiedź: A · Poprawna: B" w text-body-sm text-secondary (tylko gdy błędna)

**Karta wyjaśnienia** (mt-4):
- bg-brand-card-1 rounded-card p-6
- "Wyjaśnienie" w font-heading text-heading-sm mb-3
- Treść: font-body text-body-md text-secondary leading-relaxed
- Zachowaj formatowanie: **pogrubienie** jako font-semibold text-white, terminy medyczne wyróżnione

#### CONFIDENCE RATING — ZMIANA FLOW:

**Obecny problem**: Po każdym pytaniu student musi kliknąć 1 z 3 przycisków pewności. To przerywa flow i spowalnia naukę.

**Nowy flow**: Confidence rating jest OPCJONALNY i WBUDOWANY w przycisk "Następne pytanie":

Zamiast 3 osobnych przycisków pewności + osobny przycisk "Następne pytanie", pokaż:

**3 przyciski w jednym rzędzie, KAŻDY z nich przenosi do następnego pytania:**

```
[ Nie wiedziałem → ]  [ Trochę wiedziałem → ]  [ Wiedziałem na pewno → ]
```

Kliknięcie DOWOLNEGO z tych 3 przycisków:
1. Zapisuje confidence
2. Zapisuje odpowiedź do Supabase (w tle)
3. NATYCHMIAST przechodzi do następnego pytania (z animacją slide-left)

Styl przycisków (sticky bottom bar, h-16, bg-brand-bg/95 backdrop-blur-sm border-t border-[var(--border-subtle)]):

```
Container: max-w-3xl mx-auto px-6 flex items-center gap-3

Lewa: "X / Y" w font-mono text-body-xs text-muted

Prawa: 3 przyciski w rzędzie (flex gap-2):
  "Nie wiedziałem"    — bg-error/10 text-error border border-error/20 rounded-btn px-4 py-2.5 text-body-sm font-medium hover:bg-error/20
  "Trochę"            — bg-brand-gold/10 text-brand-gold border border-brand-gold/20 rounded-btn px-4 py-2.5 text-body-sm font-medium hover:bg-brand-gold/20
  "Na pewno"           — bg-success/10 text-success border border-success/20 rounded-btn px-4 py-2.5 text-body-sm font-medium hover:bg-success/20
```

Na mobile (< 640px): przyciski skrócone do ikon + 1 słowo:
```
[ ✗ Nie ]  [ ~ Trochę ]  [ ✓ Pewno ]
```

**WAŻNE**: Te 3 przyciski są widoczne DOPIERO po kliknięciu "Sprawdź odpowiedź" i zobaczeniu feedbacku. Przed sprawdzeniem — sticky bar pokazuje przycisk "Sprawdź odpowiedź" (lub jest pusty jeśli nie wybrano opcji).

**Ostatnie pytanie**: Zamiast confidence buttons, pokaż:
```
[ Nie wiedziałem + Zakończ ]  [ Trochę + Zakończ ]  [ Na pewno + Zakończ ]
```
Każdy z nich zapisuje confidence i kończy sesję (redirect na podsumowanie).

#### Nawigacja strzałkami:
- ← → między pytaniami (cofanie = read-only, pytanie + feedback widoczne ale nie edytowalne)
- 1-5: wybór opcji A-E
- Enter: sprawdź odpowiedź
- Po sprawdzeniu: ← → lub klik confidence = następne pytanie

#### Animacja przejścia między pytaniami:

```typescript
<AnimatePresence mode="wait">
  <motion.div
    key={currentQuestion.id}
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -50 }}
    transition={{ duration: 0.2, ease: 'easeOut' }}
  >
    {/* QuestionCard + FeedbackPanel */}
  </motion.div>
</AnimatePresence>
```

Opcje odpowiedzi: staggered entry (każda opcja z 40ms opóźnieniem):
```typescript
const optionVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.04, duration: 0.15 }
  })
}
```

---

## CZĘŚĆ C: PERFORMANCE — PODSUMOWANIE SESJI

### Problem: 10+ sekund ładowania podsumowania

### Rozwiązanie: dane obliczane PO STRONIE KLIENTA, zero fetchów na renderze

Flow:
1. Student klika confidence na ostatnim pytaniu
2. `completeSession()` — server action — zapisuje wynik do Supabase i ZWRACA `SessionSummaryData`
3. Dane zapisywane do `sessionStorage` pod kluczem `summary-{sessionId}`
4. `router.push(/sesja/{sessionId}/podsumowanie)`
5. Strona podsumowania (CLIENT COMPONENT) czyta z `sessionStorage` — render < 50ms

```typescript
// features/session/hooks/useSession.ts (lub useSessionStudyFlow)
async function handleConfidenceAndNext(confidence: Confidence) {
  // Zapisz odpowiedź (optimistic — nie czekaj)
  submitAnswerInBackground(currentAnswer)

  if (isLastQuestion) {
    // Oblicz podsumowanie
    const summaryData = buildSummaryFromLocalState(answers, questions, sessionMeta)
    sessionStorage.setItem(`summary-${sessionId}`, JSON.stringify(summaryData))

    // Zapisz sesję do Supabase w tle (fire and forget)
    completeSessionInBackground(sessionId, answers)

    // Natychmiastowy redirect
    router.push(`/sesja/${sessionId}/podsumowanie`)
  } else {
    nextQuestion()
  }
}
```

```typescript
// features/session/lib/buildSummary.ts
export function buildSummaryFromLocalState(
  answers: SessionAnswer[],
  questions: SessionQuestion[],
  meta: { subjectName: string; mode: string; startTime: number }
): SessionSummaryData {
  const correctAnswers = answers.filter(a => a.isCorrect).length
  const totalTime = answers.reduce((sum, a) => sum + a.timeSpentSeconds, 0)

  // Topic breakdown
  const topicMap = new Map<string, { correct: number; total: number; name: string }>()
  answers.forEach((a, i) => {
    const q = questions[i]
    const existing = topicMap.get(q.topicName) || { correct: 0, total: 0, name: q.topicName }
    existing.total++
    if (a.isCorrect) existing.correct++
    topicMap.set(q.topicName, existing)
  })

  // Longest streak
  let longestStreak = 0, currentStreak = 0
  answers.forEach(a => {
    if (a.isCorrect) { currentStreak++; longestStreak = Math.max(longestStreak, currentStreak) }
    else currentStreak = 0
  })

  // XP
  let xp = 0
  answers.forEach(a => {
    if (a.isCorrect) xp += 5
    // trudne pytanie bonus
  })
  if (answers.length >= 10) xp += 20 // session complete bonus

  return {
    totalQuestions: questions.length,
    answeredQuestions: answers.length,
    correctAnswers,
    accuracy: answers.length > 0 ? correctAnswers / answers.length : 0,
    durationSeconds: totalTime,
    avgTimePerQuestion: answers.length > 0 ? Math.round(totalTime / answers.length) : 0,
    xpEarned: xp,
    longestStreak,
    subjectName: meta.subjectName,
    mode: meta.mode,
    answers: answers.map((a, i) => ({
      questionId: questions[i].id,
      questionText: questions[i].text.slice(0, 80),
      topicName: questions[i].topicName,
      isCorrect: a.isCorrect,
      confidence: a.confidence,
      timeSpentSeconds: a.timeSpentSeconds,
      selectedOptionId: a.selectedOptionId,
      correctOptionId: questions[i].correctOptionId,
    })),
    topicBreakdown: Array.from(topicMap.values()).map(t => ({
      topicName: t.name,
      correct: t.correct,
      total: t.total,
      accuracy: t.correct / t.total,
    })).sort((a, b) => a.accuracy - b.accuracy),
  }
}
```

Strona podsumowania:
```typescript
"use client"
export default function SummaryPage({ params }: { params: { sessionId: string } }) {
  const [data, setData] = useState<SessionSummaryData | null>(null)

  useEffect(() => {
    const key = `summary-${params.sessionId}`
    const cached = sessionStorage.getItem(key)
    if (cached) {
      setData(JSON.parse(cached))
    }
    // Nie fetchuj z Supabase — dane są lokalne
  }, [params.sessionId])

  if (!data) {
    return <SummarySkeleton />  // pokaż skeleton max 100ms
  }

  return <SessionSummary data={data} />
}
```

---

## CZĘŚĆ D: PERFORMANCE — NAWIGACJA MIĘDZY ZAKŁADKAMI

### Każdy loading.tsx musi istnieć:

```
app/(dashboard)/pulpit/loading.tsx
app/(dashboard)/przedmioty/loading.tsx
app/(dashboard)/przedmioty/[subjectId]/loading.tsx
app/(dashboard)/statystyki/loading.tsx
app/(dashboard)/osiagniecia/loading.tsx
app/(dashboard)/ustawienia/loading.tsx
```

Każdy loading.tsx: animate-pulse skeleton dopasowany do layoutu strony.

### Wszystkie linki w Sidebar: `<Link>` z `prefetch={true}`

### Layout fetchuje profil RAZ:

```typescript
// app/(dashboard)/layout.tsx
const supabase = await createClient()
const { data: { user } } = await supabase.auth.getUser()
const { data: profile } = await supabase.from('profiles').select('*').eq('id', user?.id).single()

// Przekaż do Sidebar i TopBar jako props — nie fetchują osobno
```

### Loadery danych: Promise.all ZAWSZE:

Przejrzyj WSZYSTKIE pliki w `features/*/server/` — każdy sekwencyjny fetch zamień na Promise.all.

---

## CZĘŚĆ E: SPÓJNOŚĆ DESIGNU

### Padding:
- Dashboard layout `<main>`: `p-4 md:p-6 lg:p-8`
- Sesja nauki: BEZ dashboard layout — własny padding w QuestionCard container (`px-6 py-8`)
- Żadna strona page.tsx NIE dodaje własnego wrappera z paddingiem — to jest TYLKO w layout

### Fonty — weryfikacja:
Przejrzyj WSZYSTKIE komponenty i upewnij się:
- Nagłówki stron: font-heading (DM Serif Display)
- Labels, body, przyciski: font-body (DM Sans)
- Liczby, statystyki, timer, kody: font-mono (DM Mono)
- UPPERCASE labels z tracking: uppercase text-body-xs tracking-widest text-muted font-medium

### Kolory:
- Karty: bg-brand-card-1 (NIE bg-brand-card-2 — card-2 tylko na tooltipach i overlayach)
- Bordy kart: border border-[var(--border-subtle)] (NIE border-white/10 ani border-gray-700)
- Tekst muted: text-muted (z CSS variable) — NIE text-gray-500 ani text-white/40
- Akcent gold: text-brand-gold, bg-brand-gold
- Hover na kartach: hover:border-brand-sage/30

---

## PODSUMOWANIE ZMIAN ARCHITEKTONICZNYCH:

1. USUNIĘTE: `/sesja` jako strona z listą przedmiotów, link "Sesja nauki" z sidebara
2. ZMIENIONE: Sesja startuje z Pulpitu lub z Subject Dashboard
3. ZMIENIONE: W aktywnej sesji: BRAK sidebara, BRAK TopBara — full-screen experience
4. ZMIENIONE: Confidence rating = 3 przyciski "Następne pytanie" w jednym (nie osobny krok)
5. ZMIENIONE: Podsumowanie z sessionStorage (0ms) zamiast z Supabase (10s)
6. DODANE: loading.tsx na każdej stronie, prefetch na linkach

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami
- Żadnych emoji — tylko ikony z lucide-react
- Max 150 linii na plik — ROZBIJAJ na komponenty
- Performance: < 500ms na każdą nawigację, < 100ms na podsumowanie
- Animacje: Framer Motion, importuj z 'framer-motion'
- Nie duplikuj kodu — jeśli coś jest w dwóch miejscach, wyciągnij do shared
- Sprawdź każdy plik czy nie ma import errors po usunięciu /sesja page

```

**Claude shared: CURSOR-PROMPT-REDESIGN.md**

_[Artifact: CURSOR-PROMPT-REDESIGN]_

Ten prompt to chirurgiczny zabieg na architekturze. Co robi:

**Likwiduje duplikację**: Zakładka "Sesja nauki" znika z sidebara i jako strona. Sesję odpala się z Pulpitu (szybkie akcje: losowa sesja, powtórki, egzamin) lub z Subject Dashboard. Zero redundancji.

**Redesign widoku pytań**: W aktywnej sesji sidebar i TopBar znikają KOMPLETNIE — student widzi TYLKO pytanie, full-screen, wycentrowane (max-w-3xl). Dokładnie jak na Stitchu. Opcje odpowiedzi z głębią (karty z borderem, kolorowe literki, hover states).

**Confidence rating nie blokuje flow**: Zamiast "wybierz pewność → kliknij następne pytanie" (2 kliknięcia), teraz 3 przyciski w sticky barze, KAŻDY od razu przenosi do następnego pytania (1 kliknięcie). Na mobile skrócone do "Nie / Trochę / Pewno".

**Podsumowanie w 50ms**: Dane obliczane lokalnie z answersów trzymanych w stanie — sessionStorage → redirect → render. Zero fetchów z Supabase na renderze. Zapis do bazy leci fire-and-forget w tle.

**Performance**: loading.tsx na każdej stronie (skeleton zamiast białego ekranu), prefetch na linkach, profil fetchowany RAZ w layout.

---

Wklej ten prompt do Composera. Po nim masz gotowe `CURSOR-PROMPT-STEP7.md` (gamifikacja) i `CURSOR-PROMPT-STEP8.md` (ustawienia + mobile) z wcześniej — to kolejne kroki. Daj screena z sesji nauki po redesignie — chcę zobaczyć full-screen pytanie bez sidebara.

## Human

* w nowym layoucie nie działa feedback po sesji
* na pasku bocznym nadal jest ikonka sesji nauki
* Wydaje mi się, że możemy zrobić 3 typy z sesji nauki - inteligentna - algorytm dobiera i Cię uczy i będziemy musieli nauczyć alrogytmu żeby robił to dobrze (oceniasz trudność pytań), - zwykła - to co w Valkyrii, czyli przelatujesz, odpowiedz, wykasnienie i sam sortujesz oraz katalog pytań
* Zarzucamy całkowicie motyw trudności pytan, nikogo to nie obchodzi
* Musimy zaprogramować opcję dyskusji pod pytaniami, zgłaszanie błędów - to jest jednocześnie zaprogramowanie całej konsoli Admina
* Jak coś to on te implementacje 8 9 i 10 juz zrobil niby

## Assistant

Dobra, to jest pivot momentu — przechodzimy z "budowania MVP" na "dopracowywanie produktu". Masz dużo dobrego feedbacku. Lecę z promptem.

**Claude created `CURSOR-PROMPT-MODES-ADMIN.md`**

```markdown
# CURSOR PROMPT — Fixy + 3 tryby sesji + dyskusje + konsola admina

Dodaj do kontekstu: .cursorrules, app/(dashboard)/layout.tsx, features/session/, features/shared/components/Sidebar.tsx, app/globals.css

---

## BUGFIXY KRYTYCZNE (najpierw):

### BUG 1: Feedback po sesji nie działa w nowym layoucie

Strona podsumowania (`/sesja/[sessionId]/podsumowanie`) nie renderuje się poprawnie po redesignie. Problem prawdopodobnie polega na tym, że layout ukrywa sidebar/topbar dla KAŻDEGO route pod `/sesja/`, ale podsumowanie POWINNO mieć normalny layout z sidebar.

Fix w `app/(dashboard)/layout.tsx`:

```typescript
// Ukryj sidebar TYLKO gdy jesteśmy w AKTYWNEJ sesji (nie podsumowaniu)
const isActiveSession = pathname?.match(/^\/sesja\/[^/]+$/) && !pathname?.includes('/podsumowanie')
```

To sprawi że:
- `/sesja/abc123` → full-screen (bez sidebara) ✓
- `/sesja/abc123/podsumowanie` → normalny layout z sidebarem ✓
- `/pulpit`, `/przedmioty`, etc. → normalny layout ✓

Sprawdź też czy strona podsumowania poprawnie czyta dane z sessionStorage. Dodaj console.log do debugowania:
```typescript
useEffect(() => {
  const key = `summary-${params.sessionId}`
  const cached = sessionStorage.getItem(key)
  console.log('Summary cache key:', key, 'found:', !!cached)
  if (cached) setData(JSON.parse(cached))
}, [])
```

### BUG 2: Ikona "Sesja nauki" nadal w sidebarze

USUŃ całkowicie pozycję "Sesja nauki" z Sidebar.tsx. Sidebar ma mieć DOKŁADNIE te pozycje:

```typescript
const navItems = [
  { href: '/pulpit', label: 'Pulpit', icon: LayoutDashboard },
  { href: '/przedmioty', label: 'Moje przedmioty', icon: BookOpen },
  { href: '/statystyki', label: 'Statystyki', icon: BarChart3 },
  { href: '/osiagniecia', label: 'Osiągnięcia', icon: Award },
  { href: '/ustawienia', label: 'Ustawienia', icon: Settings },
]
```

Usuń import ikony Brain/sesji i jakąkolwiek referencję do `/sesja` w sidebarze.

### BUG 3: Usuń badge trudności pytań

Zarzucamy motyw trudności. Student nie potrzebuje wiedzieć czy pytanie jest "łatwe" czy "trudne" — to rozpraszające i nikomu nie pomaga.

Zmiany:
1. W `QuestionCard` / widoku pytania: **USUŃ** badge "Łatwe" / "Średnie" / "Trudne" nad pytaniem
2. Zostaw TYLKO nazwę tematu nad pytaniem (np. "Łańcuch oddechowy i fosforylacja oksydacyjna")
3. W `SubjectDashboard` / `TopicCard`: nie pokazuj trudności
4. W bazie zostawiamy kolumnę `difficulty` (przyda się algorytmowi), ale nie wyświetlamy jej nigdzie w UI
5. W `SmartSessionCTA`: nie wspominaj o trudności w opisie
6. W seed data: zostawiamy wartości difficulty — algorytm ich użyje wewnętrznie

---

## CZĘŚĆ A: 3 TRYBY SESJI NAUKI

Zamiast obecnego podziału (nauka/egzamin/powtórka), wprowadzamy 3 wyraźne tryby z innym UX:

### Tryb 1: "Inteligentna sesja" (tryb = 'inteligentna')

To jest flagowy tryb — algorytm FSRS dobiera pytania.

**Zachowanie:**
- Algorytm wybiera pytania: 60% zaległe powtórki (next_review <= NOW()), 40% nowe
- Jeśli brak zaległych → 100% nowych
- Jeśli brak nowych → 100% zaległych
- Po każdej odpowiedzi: wyjaśnienie + confidence rating (3 przyciski → następne pytanie)
- Confidence wpływa na FSRS scheduling (kiedy następna powtórka)
- Pełne wyjaśnienia po każdym pytaniu
- Timer na widoku (opcjonalny, informacyjny — nie limit)

**UI na Subject Dashboard (SmartSessionCTA):**
- Nagłówek: "Inteligentna sesja" w font-heading
- Opis: "Algorytm dobierze pytania i zaplanuje powtórki na podstawie Twojej wiedzy"
- Konfiguracja: wybór liczby pytań (10/25/50)
- Przycisk: "Rozpocznij →" (bg-brand-gold)

### Tryb 2: "Szybki przegląd" (tryb = 'przeglad')

Tryb z Valkyrii — przelatywanie pytań, szybki feedback, sam sortujesz co wiesz a co nie.

**Zachowanie:**
- Pytania losowe z wybranego przedmiotu/tematu (bez algorytmu FSRS)
- Po odpowiedzi: krótkie wyjaśnienie (widoczne), ale BEZ confidence ratingu
- Nie zapisuje do FSRS (nie wpływa na harmonogram powtórek)
- ZAPISUJE do user_question_progress: times_answered++, times_correct++ (dla statystyk)
- Szybsze przejście: odpowiedz → pokaż poprawną → klik gdziekolwiek lub Enter → następne
- Timer widoczny

**UI na Subject Dashboard:**
- Przycisk obok "Inteligentna sesja": "Szybki przegląd" (outline button, mniejszy)
- Albo: w SmartSessionCTA sekcja "TRYB" z dwoma opcjami: "Inteligentna" | "Szybki przegląd"

### Tryb 3: "Katalog pytań" (tryb = 'katalog')

Przeglądanie WSZYSTKICH pytań z tematu/przedmiotu — jak encyklopedia.

**Zachowanie:**
- Pokazuje pytanie + WSZYSTKIE opcje + wyjaśnienie OD RAZU (bez interakcji odpowiadania)
- Student przegląda pytania jak fiszki
- Nawigacja: ← → strzałkami, lista pytań z boku lub na dole
- NIE zapisuje nic do bazy (czyste przeglądanie)
- Przydatne przed egzaminem do szybkiego powtórzenia materiału

**UI:**
- Na Subject Dashboard lub stronie tematu: link "Przeglądaj wszystkie pytania" (tekst link, text-secondary)
- Osobny layout: pytanie po lewej, wyjaśnienie po prawej (desktop) lub pod spodem (mobile)
- Lista pytań z boku: numery 1-N, kolorowane (zielone jeśli kiedyś odpowiedział poprawnie, szare jeśli nie)

### Implementacja w startSession:

```typescript
// features/session/api/startSession.ts
export async function startSession(params: {
  subjectId?: string
  topicId?: string
  mode: 'inteligentna' | 'przeglad' | 'katalog'
  count: number
}) {
  if (params.mode === 'inteligentna') {
    // Obecna logika FSRS — zaległe + nowe
    return selectQuestionsWithFSRS(params)
  }

  if (params.mode === 'przeglad') {
    // Losowe pytania z przedmiotu, bez FSRS
    return selectRandomQuestions(params)
  }

  if (params.mode === 'katalog') {
    // WSZYSTKIE pytania z tematu/przedmiotu, po kolei (display_order)
    return selectAllQuestionsOrdered(params)
  }
}
```

### URL scheme:
```
/sesja/new?subject=biochemia&mode=inteligentna&count=25
/sesja/new?subject=biochemia&mode=przeglad&count=10
/sesja/new?subject=biochemia&topic=BIO-ETC&mode=katalog
```

### SmartSessionCTA — redesign:

Na Subject Dashboard, zamiast jednego CTA, pokaż sekcję z 3 opcjami:

```
Sekcja: "Rozpocznij naukę" (font-heading text-heading-md)

┌─────────────────────────────────────────────────┐
│ ★ INTELIGENTNA SESJA                            │
│ Algorytm dobierze pytania i zaplanuje powtórki  │
│                                                 │
│ Liczba pytań: [10] [25] [50]                    │
│                                                 │
│ [Rozpocznij sesję →]                  (gold bg) │
└─────────────────────────────────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐
│ Szybki przegląd      │  │ Katalog pytań        │
│ Przelatuj pytania    │  │ Przeglądaj wszystkie │
│ bez algorytmu        │  │ pytania i wyjaśnienia│
│                      │  │                      │
│ [Rozpocznij →]       │  │ [Przeglądaj →]       │
│ (sage outline btn)   │  │ (text link)          │
└──────────────────────┘  └──────────────────────┘
```

Inteligentna sesja: duża karta, border-l-[3px] border-brand-gold, bg-brand-card-1
Szybki przegląd + Katalog: dwie mniejsze karty obok siebie (grid-cols-2), bg-brand-card-1, border-[var(--border-subtle)]

---

## CZĘŚĆ B: DYSKUSJA POD PYTANIAMI + ZGŁASZANIE BŁĘDÓW

### Pod każdym pytaniem (w FeedbackPanel, po sprawdzeniu):

Dodaj sekcję akcji po wyjaśnieniu:

```
[💬 Dyskusja (3)]    [🚩 Zgłoś błąd]    [🔖 Zapisz]
```

(Ikony z lucide, nie emoji: MessageCircle, Flag, Bookmark)

Layout: flex items-center gap-6, mt-4, text-body-sm text-muted

### Dyskusja — panel rozwijany:

Po kliknięciu "Dyskusja" — rozwija się panel pod wyjaśnieniem:

```
features/session/components/DiscussionPanel.tsx
features/session/components/DiscussionComment.tsx
features/session/api/loadDiscussion.ts
features/session/api/postComment.ts
```

**Panel:**
- Animacja: slide-down (Framer Motion, height auto)
- Formularz na górze: textarea (bg-brand-bg, border, rounded-btn, placeholder "Dodaj komentarz...")
  + przycisk "Wyślij" (bg-brand-sage text-white rounded-btn px-4 py-2)
- Lista komentarzy pod spodem (sortowane od najnowszych)

**Komentarz:**
- Avatar inicjałów (24px) + imię + data ("2 godz. temu", "wczoraj")
- Treść komentarza
- Przycisk "▲ X" (upvote, text-muted, hover:text-brand-gold)
- Jeśli własny komentarz: przycisk "Usuń" (text-muted hover:text-error)

**Baza:** Tabela `question_discussions` już istnieje w schemacie. Sprawdź RLS.

### Zgłaszanie błędów — dialog:

Po kliknięciu "Zgłoś błąd" — otwiera się dialog (Radix Dialog):

```
features/session/components/ReportErrorDialog.tsx
features/session/api/reportError.ts
```

**Dialog:**
- Tytuł: "Zgłoś błąd w pytaniu" w font-heading text-heading-sm
- Tekst pytania (skrócony, read-only, text-secondary)
- Kategoria błędu (select):
  - "Błędna poprawna odpowiedź"
  - "Błąd w treści pytania"
  - "Błąd w wyjaśnieniu"
  - "Nieaktualne informacje"
  - "Inne"
- Textarea: "Opisz problem" (wymagane, min 10 znaków)
- Przyciski: "Anuluj" (outline) + "Wyślij zgłoszenie" (bg-brand-gold)

**Baza:** Stwórz nową tabelę:

```sql
CREATE TABLE error_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id TEXT REFERENCES questions(id),
  user_id UUID REFERENCES profiles(id),
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending | reviewed | resolved | rejected
  admin_response TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

ALTER TABLE error_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can create reports"
  ON error_reports FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own reports"
  ON error_reports FOR SELECT USING (auth.uid() = user_id);
```

### Zapisz do notatek (placeholder):

Po kliknięciu "Zapisz" — na razie toast "Funkcja notatek wkrótce!". Implementacja w przyszłości.

---

## CZĘŚĆ C: KONSOLA ADMINA

### Route: `/admin` (osobna grupa route)

Dostępna TYLKO dla adminów. Sprawdzenie: profile.role = 'admin' (dodaj kolumnę do profiles jeśli brak).

```sql
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'student';
-- Ustaw siebie jako admina:
UPDATE profiles SET role = 'admin' WHERE id = 'TWOJE_USER_ID';
```

```
app/(admin)/layout.tsx                 — Admin layout (inny sidebar)
app/(admin)/admin/page.tsx             — Dashboard admina
app/(admin)/admin/pytania/page.tsx     — Zarządzanie pytaniami
app/(admin)/admin/bledy/page.tsx       — Zgłoszone błędy
app/(admin)/admin/uzytkownicy/page.tsx — Lista użytkowników (później)
features/admin/components/...
features/admin/server/...
```

### Admin layout:

- Osobny sidebar z pozycjami: Dashboard, Pytania, Zgłoszenia błędów, Użytkownicy
- Branding: "Kurs na LDEK — Admin" w font-heading, text-brand-gold
- Guard: jeśli profile.role !== 'admin' → redirect na /pulpit

### Admin Dashboard (app/(admin)/admin/page.tsx):

Karty z metrykami:
- Łączna liczba pytań (COUNT z questions)
- Łączna liczba użytkowników (COUNT z profiles)
- Zgłoszenia do rozpatrzenia (COUNT z error_reports WHERE status = 'pending')
- Sesje dzisiaj (COUNT z study_sessions WHERE started_at > TODAY)
- Najaktywniejszy użytkownik (TOP 1 z study_sessions GROUP BY user_id)

### Zarządzanie pytaniami (app/(admin)/admin/pytania/page.tsx):

Tabela z pytaniami:
- Kolumny: ID, Temat, Tekst (skrócony), Trudność, Aktywne, Odpowiedzi, Trafność, Akcje
- Filtry: przedmiot (select), temat (select), status (aktywne/nieaktywne)
- Wyszukiwarka (po tekście pytania)
- Sortowanie: po ID, po trafności, po liczbie odpowiedzi
- Paginacja (20 per strona)

Akcje per pytanie:
- "Edytuj" → dialog z formularzem edycji (wszystkie pola)
- "Dezaktywuj" → ustawia is_active = false (pytanie nie pojawia się w sesjach)
- "Podgląd" → dialog z pełnym widokiem pytania + wyjaśnienie + statystyki (ile razy odpowiedziane, % poprawnych)

### Zgłoszenia błędów (app/(admin)/admin/bledy/page.tsx):

Tabela:
- Kolumny: Data, Pytanie (ID + skrót), Kategoria, Status, Użytkownik, Akcje
- Filtry: status (pending/reviewed/resolved/rejected)
- Sortowanie: domyślnie pending na górze, od najstarszych

Akcje per zgłoszenie:
- "Rozpatrz" → dialog:
  - Podgląd pytania + treść zgłoszenia
  - Textarea: "Odpowiedź admina"
  - Przyciski: "Odrzuć" | "Rozwiązane" | "Edytuj pytanie"
  - "Edytuj pytanie" → otwiera formularz edycji pytania z pre-fillem

### Guard admina:

W `app/(admin)/layout.tsx`:
```typescript
const supabase = await createClient()
const { data: { user } } = await supabase.auth.getUser()
const { data: profile } = await supabase.from('profiles').select('role').eq('id', user?.id).single()

if (profile?.role !== 'admin') {
  redirect('/pulpit')
}
```

RLS dla tabel admina:
```sql
-- Admin może czytać i edytować WSZYSTKIE pytania
CREATE POLICY "Admin full access questions"
  ON questions FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Admin może czytać WSZYSTKIE error reports
CREATE POLICY "Admin read all reports"
  ON error_reports FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Admin może aktualizować error reports
CREATE POLICY "Admin update reports"
  ON error_reports FOR UPDATE USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );
```

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji w UI — tylko ikony z lucide-react
- Max 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Admin panel: może być prostszy wizualnie (nie musi być premium), ale musi być FUNKCJONALNY
- Dyskusje: lazy load (fetchuj komentarze dopiero gdy student kliknie "Dyskusja")
- Error reports: walidacja Zod na frontendzie i backendzie
- 3 tryby sesji: jasne rozróżnienie w UI, wspólny widok pytania (różni się tylko flow)

```

**Claude shared: CURSOR-PROMPT-MODES-ADMIN.md**

_[Artifact: CURSOR-PROMPT-MODES-ADMIN]_

Ten prompt robi 4 rzeczy:

**Bugfixy na start:**
- Podsumowanie sesji nie renderuje się → fix regex w layout (pathname match)
- Ikona sesji nadal w sidebarze → lista navItems zredukowana do 5 pozycji
- Badge trudności → wywalony z UI kompletnie (zostaje w bazie dla algorytmu)

**3 tryby sesji:**
- **Inteligentna** — FSRS dobiera pytania, confidence rating, pełne wyjaśnienia, harmonogram powtórek. Flagowy tryb.
- **Szybki przegląd** — jak w Valkyrii. Odpowiadasz, widzisz wyjaśnienie, lecisz dalej. Bez FSRS, bez confidence. Szybko.
- **Katalog pytań** — przeglądasz pytania jak encyklopedię. Pytanie + odpowiedzi + wyjaśnienie od razu widoczne. Zero interakcji. Powtórka przed egzaminem.

SmartSessionCTA na Subject Dashboard przebudowane: duża karta "Inteligentna sesja" + dwie mniejsze obok ("Szybki przegląd" + "Katalog").

**Dyskusje + zgłaszanie błędów:**
- Pod każdym pytaniem (w feedbacku): "Dyskusja (3)" + "Zgłoś błąd" + "Zapisz"
- Dyskusja: panel rozwijany, komentarze z upvote, lazy-loaded
- Zgłoszenia: dialog z kategorią błędu + opis, zapis do nowej tabeli `error_reports`

**Konsola admina (`/admin`):**
- Guard na `role = 'admin'` w profilu
- Dashboard z metrykami (pytania, userzy, zgłoszenia, sesje)
- Zarządzanie pytaniami: tabela z filtrami, edycja, dezaktywacja
- Zgłoszenia błędów: kolejka do rozpatrywania, odpowiedź admina, link do edycji pytania

Skoro Cursor zrobił już kroki 7-8 (gamifikacja, ustawienia), wklej ten prompt jako następny. Po nim zostaje: masowe seedowanie pytań skryptem `ts-to-sql.mjs` + Stripe + testowanie z prawdziwymi studentami. Daj screeny po implementacji.
