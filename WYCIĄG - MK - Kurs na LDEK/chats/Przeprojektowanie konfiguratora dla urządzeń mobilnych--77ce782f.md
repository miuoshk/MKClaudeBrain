# Przeprojektowanie konfiguratora dla urządzeń mobilnych

## Human

oceń to i zaproponuj jak to przeprojektować - pamiętaj, żeby estetycznie wyglądało też na iPadzie i Mobile. to jest konfigurator po kliknieciu w dany temat z danego przedmiotuy

[attachment: Zrzut ekranu 2026-04-13 o 22.09.38.png]

## Assistant

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

Okej Miłosz, przeanalizowałem ten modal na tle całego design systemu i kodu. Zanim wrzucę redesign, dam Ci szybką ocenę obecnego stanu.

**Co działa dobrze:** kolorystyka spójna z brand systemem, trzy tryby jasno opisane, ogólna estetyka ciemnego UI jest na miejscu.

**Co wymaga poprawy:**

Tytuł tematu jest mega długi i zajmuje za dużo przestrzeni — na telefonie to będzie 4-5 linii tekstu na samej górze. Nie ma żadnej wizualnej hierarchii między trybami — "Inteligentna sesja" powinna krzyczeć "kliknij mnie, jestem główna opcja", a zamiast tego wygląda identycznie jak pozostałe dwa tryby. Selektor liczby pytań wisi między tytułem a trybami bez powiązania kontekstowego — użytkownik nie wie, czy dotyczy wszystkich trybów czy tylko jednego (a de facto nie dotyczy katalogu). Brakuje wyraźnego CTA — klikasz w card i coś się dzieje, ale to nie jest oczywiste. Brakuje też kontekstu postępu (ile pytań już przerobione w tym temacie). Ikony są za małe i nie różnicują trybów wizualnie. I nie ma żadnego badge'a "Rekomendowane" przy inteligentnej sesji.

Teraz zróbmy z tego coś porządnego:

_[Claude used visualize:read_me]_

_[Claude used visualize:show_widget]_

Oto kluczowe zmiany w redesignie i dlaczego je proponuję:

**1. Bottom sheet na mobile zamiast centered modala.** Na telefonie modal wysuwa się od dołu (jak w natywnych appkach iOS/Android) — to naturalny gesture pattern, użytkownik może go zamknąć swipe'em w dół. Na iPadzie i desktopie zostaje centered dialog. Dodany handle na górze sygnalizuje ten pattern. To jest single biggest UX win — obecny centered modal na iPhone'ie będzie miał za mały tap target i dziwnie się scrollował.

**2. Breadcrumb kontekstowy** (Stomatologia › Anatomia) nad tytułem tematu. Użytkownik widzi od razu skąd przyszedł, a tytuł tematu jest ograniczony do 2 linii z `line-clamp` — nie zalewa mu połowy ekranu tekstem.

**3. Progress bar** pod tytułem (38/111 pytań). To krytyczne info, które w obecnej wersji w ogóle nie istnieje. Student musi widzieć na pierwszy rzut oka ile ma za sobą w tym temacie.

**4. "Inteligentna sesja" jako hero card** z wyraźnym borderem sage, badge "Rekomendowane" w gold, i pełnym CTA "Rozpocznij sesję". Wizualnie dominuje — 80% użytkowników i tak kliknie właśnie ten tryb, więc nie ma sensu dawać mu takiej samej wagi jak dwóm pozostałym.

**5. Selektor liczby pytań wewnątrz hero carda.** Nie wisi już w próżni — jest jasno powiązany z inteligentną sesją. Szybki przegląd dziedziczy tę samą liczbę (bo to też sesja z limitem), a Katalog z definicji pokazuje wszystko, więc nie potrzebuje tego selektora.

**6. Alternatywne tryby w grid 2-kolumnowym** z mniejszym visual weight — szare karty, mniejsze ikony, subtelne "Rozpocznij →" zamiast pełnego buttona. Jasno komunikują: "jesteśmy tu, ale nie jesteśmy główną opcją."

**Implementacyjnie** — to dalej ten sam flow URL-owy (`/sesja/new?subject=...&mode=...&count=...`), tylko teraz opakowany w Radix `Dialog.Root` z bottom-sheet behavior na mobile (Framer Motion `drag="y"` + snap points). Chcesz żebym przygotował atomic Cursor prompt na tę refaktoryzację?

## Human

imo w ogole nie potrzebujemy tej nazwy tematu - przecież użytkownik sam specjalnie wszedł w ten temat, to nie jest dureń - wiedział co wybiera XD To trzeba nazwać jakoś inaczej - wybierz tryb nauki? Warto zaznaczyć tam też kartę wiedzy, może w formie poziomego bara pod szybkim przeglądem i katalogiem ptyan. Do inteligetnnej sesji przydałoby się dorobić pole żeby ktoś mógł sam sobie wpisać pytania ile potrzebuje. A co z PC? to też będzie takie malutkie jak na screenie? 


Szybki przegląd też trzeba zmienić nazwę: Standardowy przegląd? Ucz się bez algorytmu czy jakos tak. no przelatuj bez sensu XD kata

## Assistant

_[Claude used visualize:read_me]_

Masz 100% racji z tą nazwą tematu — user sam tam kliknął, wie co robi. I "przelatuj" brzmi jak z instrukcji obsługi tostera. Lecę z v2:

_[Claude used visualize:show_widget]_

Co się zmieniło w v2:

**Tytuł tematu wyleciał** — zamiast niego jest krótki breadcrumb "Anatomia" (sam przedmiot) i uniwersalny nagłówek "Wybierz tryb nauki" w DM Serif Display. Student wie co kliknął, nie trzeba mu tego powtarzać. Progress bar (38/111) daje mu jedyny kontekst, którego naprawdę potrzebuje — ile zostało.

**"Szybki przegląd" → "Nauka klasyczna"** z opisem "Pytania w losowej kolejności, bez algorytmu powtórek". Zero "przelatuj", zero przypadkowej deprecjacji trybu. Brzmi jak legit opcja, nie jak skrót dla leniwych.

**Custom input na liczbę pytań** — obok pill'ów 10/25/50 jest teraz pole `<input type="number">` z placeholder `...`, żeby user mógł wpisać np. 37 albo 73. Na mobile numpad wyskoczy automatycznie (bo `type="number"`), więc jest wygodnie. Limity `min=1 max=111` (dynamicznie z `availableQuestionCount`).

**Karta wiedzy jako poziomy bar** — złoty border, ikona książki, chevron z prawej. Siedzi na dole pod trybami, ale dzięki gold accent od razu łapie oko. Kliknięcie otwiera `KnowledgeOverlay`.

**Desktop layout (580px modal)** — tu jest kluczowa zmiana: na PC mamy **2-kolumnowy grid**. Lewa kolumna to hero card z inteligentną sesją (pełna wysokość), prawa kolumna to stack: Nauka klasyczna + Katalog + Karta wiedzy. Dzięki temu na szerokim ekranie nic się nie marnuje, modal nie jest dziwnie wąski jak na screenie, i użytkownik widzi wszystko at a glance bez scrollowania.

Chcesz żebym przygotował atomic Cursor prompt do implementacji tego jako Radix Dialog z Framer Motion bottom-sheet na mobile?

## Human

Super jest, 2 zastrzeżenia: pole do wpisania swojej liczby pytań musi byc wysokosci tych co są już przygotowane, trzeba dodać tam opcję nieskonczonosci czyli wszystkie i obok tego to małe okienko do wpisania swoich. co wiecej, układ musi być taki, zeby wszystko było w jednyum widoku, żeby user nie musiał scrollować. jak zrozumiales - daj mi prosze prompty do cursora na implementacje

## Assistant

Zrozumiałem idealnie. Lecę z promptami:

_[Claude used project_knowledge_search]_

_[Claude used project_knowledge_search]_

**Claude created `CURSOR-PROMPTS-SESSION-CONFIG-DIALOG.md`**

```markdown
# CURSOR PROMPTS — Session Config Dialog (Topic-Level)

Wklej każdy prompt osobno do Cursor Composer w kolejności 1 → 2.
Dodaj do kontekstu: `.cursorrules`, `tailwind.config.ts`, `app/globals.css`, `lib/utils.ts`

---

## PROMPT 1 — TopicSessionConfigDialog component

Dodaj do kontekstu: `features/subjects/components/TopicCard.tsx`, `features/subjects/components/SmartSessionCTA.tsx`, `features/session/components/SessionEndDialog.tsx`

```
Create a new component: features/subjects/components/TopicSessionConfigDialog.tsx

This is a modal dialog that opens when a user clicks on a topic card. It lets them pick a study mode (inteligentna/przeglad/katalog), set question count, and optionally open the knowledge card. The dialog must fit entirely in one viewport — NO scrolling on any breakpoint.

## Props

type TopicSessionConfigDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subjectId: string;
  subjectShortName: string;
  topicId: string;
  topicName: string;
  totalQuestions: number;
  answeredQuestions: number;
};

## Behavior

Use Radix Dialog (Dialog.Root, Dialog.Portal, Dialog.Overlay, Dialog.Content, Dialog.Close).

State:
- `preset`: number | "all" — selected question count. Default: 25. Options: 10, 25, 50, "all" (∞ symbol), plus custom input.
- `customCount`: string — value from the custom number input. When user types here, clear preset selection and use this value instead.

The final question count logic:
- If preset === "all" → use totalQuestions (pass count=500 in URL, the backend already caps it)
- If customCount is filled and valid (1..totalQuestions) → use parseInt(customCount)
- Otherwise → use preset number
- Always clamp: Math.min(finalCount, totalQuestions)

Navigation hrefs (use next/link or router.push):
- Inteligentna: /sesja/new?subject={subjectId}&topic={topicId}&mode=inteligentna&count={finalCount}
- Nauka klasyczna: /sesja/new?subject={subjectId}&topic={topicId}&mode=przeglad&count={finalCount}
- Katalog: /sesja/new?subject={subjectId}&topic={topicId}&mode=katalog&count=500

Knowledge card: for now just navigate to the OSCE-style knowledge overlay. Use a placeholder href="#" with a TODO comment — we'll wire this later.

## Layout structure

The dialog has two layout modes via CSS (no JS breakpoint detection):

### Mobile / tablet (< 1024px) — single column, bottom sheet style
```
Dialog.Content positioned at bottom of screen:
  bottom: 0, left: 0, right: 0
  border-top-left-radius: 20px, border-top-right-radius: 20px
  max-height: 92vh (but content must fit without scroll)

Content stack (single column):
  [Header: breadcrumb + title + progress bar]
  [Hero card: Inteligentna sesja with count pills + custom input + CTA]
  [Two-column grid: Nauka klasyczna | Katalog pytań]
  [Knowledge card bar]
```

### Desktop (≥ 1024px) — two-column layout, centered modal
```
Dialog.Content centered:
  max-width: 580px, border-radius: 14px

Content:
  [Header: breadcrumb + title + progress bar]
  [Two-column grid below]:
    Left column: Hero card (Inteligentna sesja) — full height
    Right column: stack of [Nauka klasyczna] + [Katalog pytań] + [Knowledge card bar]
```

## Exact styling specs (follow precisely)

### Overlay
className="fixed inset-0 z-50 bg-black/55 data-[state=open]:animate-fade-in"

### Dialog.Content — mobile
className={cn(
  "fixed bottom-0 left-0 right-0 z-50 flex flex-col",
  "rounded-t-[20px] border border-b-0 border-border bg-card",
  "max-h-[92vh]",
  "lg:bottom-auto lg:left-1/2 lg:right-auto lg:top-1/2",
  "lg:-translate-x-1/2 lg:-translate-y-1/2",
  "lg:w-[min(580px,90vw)] lg:max-h-[85vh]",
  "lg:rounded-card lg:border-b",
)}

### Close button (top-right)
- 28px circle, bg-white/[0.06], rounded-full
- X icon from lucide-react, size-3.5, text-muted
- Absolutely positioned: top-3.5 right-3.5

### Header section (px-5 pt-5 pb-0, lg:px-7 lg:pt-6)
- Breadcrumb: font-body text-body-xs text-muted — show subjectShortName only (e.g. "Anatomia")
- Title: font-heading text-heading-sm text-primary — always "Wybierz tryb nauki" (NOT the topic name)
- Progress bar row (mt-3, flex items-center gap-2):
  - Track: flex-1 h-1 rounded-full bg-white/[0.06] overflow-hidden
  - Fill: h-full rounded-full bg-brand-gold, width = (answeredQuestions/totalQuestions)*100 + "%"
  - Label: font-body text-body-xs text-muted whitespace-nowrap — "{answeredQuestions} / {totalQuestions}"

### Body section (px-5 py-4, lg:px-7 lg:py-5)

#### Hero card — Inteligentna sesja
- Container: rounded-card border-[1.5px] border-brand-sage bg-brand-accent p-4 relative
- Badge "Rekomendowane": absolute -top-2 right-3, bg-brand-gold text-brand-bg font-body text-[10px] font-semibold px-2.5 py-0.5 rounded-pill
- Icon wrapper: w-9 h-9 rounded-[10px] bg-brand-sage/25 flex items-center justify-center mb-2.5
  - Icon: Lightbulb from lucide-react, size-5, text-success
- h3: font-body text-body-md font-semibold text-primary
- Description: font-body text-body-sm text-secondary mt-1 — "Algorytm dobierze pytania na podstawie Twojej wiedzy i zaplanuje powtórki"

- Count pills row (mt-3.5 pt-3 border-t border-white/[0.06] flex items-center gap-1.5 flex-wrap):
  - Preset pills for [10, 25, 50]: each is a button
    - Base: min-w-[36px] h-7 rounded-pill border border-border bg-transparent px-1.5 font-body text-body-sm text-secondary cursor-pointer transition-colors
    - Active: bg-brand-sage border-brand-sage text-white font-semibold
    - On click: setPreset(n), clear customCount
  - "All" pill: same styling but shows "∞" character, value is "all"
    - Active when preset === "all"
    - On click: setPreset("all"), clear customCount
  - Custom input: w-[52px] h-7 rounded-pill border border-border bg-white/[0.03] text-center font-body text-body-sm text-primary outline-none placeholder:text-muted
    - placeholder="..."
    - type="number", min=1, max={totalQuestions}
    - On change: set customCount, clear preset to null
    - On focus: if customCount is empty, clear preset to null
    - focus:border-brand-sage
  - Label: font-body text-body-xs text-muted ml-auto — "pytań"

- CTA button (mt-3.5 w-full):
  - As a next/link <Link> element (not button), navigates to inteligentna href
  - className: block w-full rounded-btn bg-brand-sage py-2.5 text-center font-body text-body-sm font-semibold text-white transition duration-200 ease-out hover:bg-[#4a9085]
  - Text: "Rozpocznij sesję"

#### Section label "Inne tryby"
- font-body text-body-xs uppercase tracking-normal text-muted mt-4 mb-2.5
- On desktop (lg:), this label appears at the top of the right column

#### Alt modes — two-column grid on mobile, stacked on desktop right column
- Mobile: grid grid-cols-2 gap-2.5
- Desktop: the two cards stack vertically in the right column with gap-3

Each alt card:
- Container: rounded-card border border-border bg-card-hover p-3.5 cursor-pointer flex flex-col transition-colors hover:border-brand-sage/25
- Wrap the entire card in a <Link> to the appropriate href
- Icon wrapper: w-7 h-7 rounded-btn bg-white/[0.04] flex items-center justify-center mb-2
  - Icon: size-4 text-muted
  - Nauka klasyczna: FileText from lucide-react
  - Katalog pytań: LayoutGrid from lucide-react
- h4: font-body text-body-sm font-medium text-primary
- p: font-body text-[11px] text-muted mt-1 leading-snug
  - Nauka klasyczna: "Pytania w losowej kolejności, bez algorytmu powtórek"
  - Katalog pytań: "Przeglądaj pytania i wyjaśnienia"
- Link label: font-body text-body-xs text-brand-sage mt-auto pt-2.5 font-medium
  - Nauka klasyczna: "Rozpocznij"
  - Katalog pytań: "Przeglądaj"

#### Knowledge card bar (mt-3)
- Container: flex items-center gap-2.5 px-3.5 py-3 rounded-[10px] border border-brand-gold/15 bg-brand-gold/[0.06] cursor-pointer transition-colors hover:border-brand-gold/30
- Wrap in <button> (or <Link> when wired) — for now onClick={() => { /* TODO: open knowledge card overlay */ }}
- Icon: BookOpen from lucide-react, size-[18px] text-brand-gold shrink-0
- Text block (flex-1 min-w-0):
  - h5: font-body text-body-sm font-medium text-primary — "Karta wiedzy"
  - span: font-body text-[11px] text-muted — "Teoria i kluczowe pojęcia"
- Chevron: ChevronRight from lucide-react, size-4 text-brand-gold shrink-0

### Desktop two-column layout (lg: only)
Wrap the body content below the header in:
<div className="lg:grid lg:grid-cols-2 lg:gap-4 lg:items-start">
  <div>{/* Left: hero card */}</div>
  <div className="flex flex-col gap-3">{/* Right: section label + alt cards stacked + knowledge bar */}</div>
</div>

On mobile (< lg) the content stays single-column stacked.

## Animation
- Overlay: animate-fade-in (already defined in tailwind config)
- Content: animate-slide-up (already defined in tailwind config)

## Critical constraints
- "use client" directive at the top
- Import cn from "@/lib/utils"
- All text in Polish
- No emoji anywhere, Lucide icons only
- The preset pills and custom input must have IDENTICAL height (h-7 = 28px)
- The entire dialog content MUST fit in viewport without scrolling on all breakpoints. Use compact spacing: p-3.5 on cards instead of p-5, text-body-sm instead of text-body-md for descriptions, mt-2.5 instead of mt-4 for section gaps.
- Export the component as a named export
```

---

## PROMPT 2 — Wire TopicCard to open the dialog

Dodaj do kontekstu: `features/subjects/components/TopicCard.tsx`, `features/subjects/components/TopicGrid.tsx`, `features/subjects/components/TopicSessionConfigDialog.tsx`

```
Modify TopicCard.tsx and TopicGrid.tsx to open the TopicSessionConfigDialog instead of navigating directly to a session.

### TopicGrid.tsx changes

TopicGrid needs to become a client component ("use client") because it now manages dialog state.

Add state:
- selectedTopic: TopicWithProgress | null — which topic's dialog is open

Pass to each TopicCard:
- onSelect: (topic: TopicWithProgress) => void — sets selectedTopic to that topic

Render the dialog once at the bottom of TopicGrid (outside the grid div):
<TopicSessionConfigDialog
  open={selectedTopic !== null}
  onOpenChange={(open) => { if (!open) setSelectedTopic(null); }}
  subjectId={subjectId}
  subjectShortName={subjectShortName}   // NEW PROP — add this to TopicGridProps
  topicId={selectedTopic?.id ?? ""}
  topicName={selectedTopic?.name ?? ""}
  totalQuestions={selectedTopic?.question_count ?? 0}
  answeredQuestions={selectedTopic?.answered_count ?? 0}
/>

### TopicCard.tsx changes

TopicCard changes from a Link to a button/div that calls onSelect.

New props:
type TopicCardProps = {
  topic: TopicWithProgress;
  subjectId: string;
  onSelect: (topic: TopicWithProgress) => void;
};

Replace the <Link> wrapper with a <button>:
<button
  type="button"
  onClick={() => onSelect(topic)}
  className={cn(
    "group block w-full rounded-card border border-border bg-card p-5 text-left",
    "transition-all duration-200 ease-out hover:border-brand-sage/30",
  )}
>
  {inner}
</button>

Remove the href variable entirely — it's no longer needed.

The disabled state (hasQuestions === false) stays the same — render a plain div with opacity-50, no onClick.

### SubjectDashboardPage changes

In app/(dashboard)/przedmioty/[subjectId]/page.tsx, pass subjectShortName to TopicGrid:
<TopicGrid topics={topics} subjectId={subject.id} subjectShortName={subject.short_name} />

### TopicGrid updated props

type TopicGridProps = {
  topics: TopicWithProgress[];
  subjectId: string;
  subjectShortName: string;
};

### Critical constraints
- TopicGrid becomes "use client" — move the Filter icon import to a client-safe import
- TopicCard is no longer a Link, it's a button — make sure keyboard accessibility works (Enter/Space triggers onClick)
- The sort button in TopicGrid header stays as-is (non-functional placeholder)
- Import TopicSessionConfigDialog at the top of TopicGrid
```

```

**Claude shared: CURSOR-PROMPTS-SESSION-CONFIG-DIALOG.md**

_[Artifact: CURSOR-PROMPTS-SESSION-CONFIG-DIALOG]_

Dwa atomic prompty, kolejność 1 → 2. Oto co każdy robi:

**Prompt 1** tworzy `TopicSessionConfigDialog.tsx` — kompletny komponent z Radix Dialog, dwoma layoutami (bottom sheet na mobile/tablet, centered modal na desktop z 2-kolumnowym gridem), pill'ami 10/25/50/∞ + custom inputem o identycznej wysokości h-7, kartą wiedzy na dole, i wszystkimi hrefami gotowymi do nawigacji. Cały content mieści się w jednym viewport bez scrolla — spacing jest celowo ściśnięty (p-3.5, text-body-sm, mt-2.5).

**Prompt 2** przerabia `TopicCard` z `<Link>` na `<button>` i zamienia `TopicGrid` w client component ze stanem `selectedTopic`. Dialog renderuje się raz na dole grida, nie raz per karta. Dodaje też `subjectShortName` do propsów żeby breadcrumb w dialogu miał co pokazać.

Do kontekstu w Cursorze dorzuć pliki wymienione na początku każdego prompta — to da Composerowi pełny obraz istniejącego kodu.

## Human

na telefonie spoko, na komputerze kasztan XD zobacz, ze na pc to się rozjezdza, one musza się konczyc w tej samej linii. znak nieskonczonosci - jakies gowno. naglowek wybierz tryb nauki - za maly. Karta wiedxy musi się wyswietlac wtedy, kiedy jest distepna - jak nie ma to ma jej nie byc i też ma się konczyc na tej samej dlugosci jedna i druga kolumna., zbuduj prompt naprawczy

[attachment: Zrzut ekranu 2026-04-13 o 22.47.07.png]

[attachment: IMG_4990.PNG]

## Assistant

Widzę problemy — na desktopie kolumny się rozjeżdżają, ∞ wygląda jak losowy znak z Worda, i nagłówek jest za drobny. Lecę z promptem naprawczym:

**Claude created `CURSOR-PROMPT-FIX-SESSION-DIALOG.md`**

```markdown
# CURSOR PROMPT — Fix TopicSessionConfigDialog

Dodaj do kontekstu: `features/subjects/components/TopicSessionConfigDialog.tsx`, `.cursorrules`, `tailwind.config.ts`

```
Fix the TopicSessionConfigDialog component. There are 5 issues to fix:

## Issue 1: Desktop columns must end at the same height

On desktop (lg: breakpoint), the two-column grid has misaligned bottoms — the left column (Inteligentna sesja hero card) and the right column (Nauka klasyczna + Katalog + optionally Karta wiedzy) end at different vertical positions. They MUST align.

Fix: Make the desktop grid use `lg:grid lg:grid-cols-2 lg:gap-4 lg:items-stretch` (items-stretch, NOT items-start). Then make the hero card (left column) use `h-full flex flex-col` so it stretches to match the right column height. The CTA button "Rozpocznij sesję" should be pushed to the bottom with `mt-auto` so it sits at the same level as the bottom of the right column. The right column wrapper should also be `flex flex-col` with the cards inside using `flex-1` or appropriate spacing so they distribute evenly.

Specifically for the right column, structure it as:
<div className="flex flex-col gap-3 lg:gap-3">
  <p className="section label">INNE TRYBY</p>
  <Link ... className="... flex-1 ...">Nauka klasyczna</Link>
  <Link ... className="... flex-1 ...">Katalog pytań</Link>
  {hasKnowledgeCard && <div>Karta wiedzy bar</div>}
</div>

And for the left column hero card, make sure the internal structure is:
<div className="... h-full flex flex-col">
  <div className="icon + title + description" />
  <div className="count pills row mt-3.5 pt-3 border-t ..." />
  <Link className="cta button mt-auto pt-3.5">Rozpocznij sesję</Link>   ← mt-auto pushes it down
</div>

## Issue 2: Infinity symbol looks terrible

The current "∞" character renders inconsistently across fonts and looks unprofessional. Replace it with the text "All" or better yet, a Polish-friendly label.

Change the ∞ pill to show "Wszystkie" as text. Since "Wszystkie" is too long for a pill, use a short version:
- Show "Wszystko" — nah, still long
- Best option: show "Max" as the pill label. Short, universal, clear.

So the pills row becomes: 10 | 25 | 50 | Max | [custom input]

The "Max" pill should be styled identically to the number pills (same h-7, rounded-pill, etc.) but slightly wider to fit the text — use px-3 instead of px-1.5. When active, same bg-brand-sage style.

When "Max" is selected, the final question count = totalQuestions.

## Issue 3: "Wybierz tryb nauki" heading is too small on desktop

Currently it's text-heading-sm (18px). On desktop (lg:), bump it up:
- Change to: font-heading text-heading-sm text-primary lg:text-heading-md

This makes it 18px on mobile (good, saves space) and 20px on desktop (proper visual weight).

## Issue 4: Karta wiedzy must be conditional

Add a new prop to TopicSessionConfigDialog:
  hasKnowledgeCard?: boolean;

Default to false. Only render the Karta wiedzy bar when hasKnowledgeCard is true.

When Karta wiedzy is NOT shown:
- On desktop, the right column has only 2 cards (Nauka klasyczna + Katalog). The flex-1 on each card will make them split the available height evenly, so the right column still matches the left column height via items-stretch.

When Karta wiedzy IS shown:
- It appears as the third item in the right column, and the alt cards (Nauka klasyczna, Katalog) should NOT use flex-1 anymore — instead give them natural height and let Karta wiedzy sit at the bottom. Use this logic:
  - If hasKnowledgeCard: alt cards have no flex-1, Karta wiedzy has mt-auto to push to bottom
  - If !hasKnowledgeCard: alt cards have flex-1 to fill the space

Implementation approach — in the right column wrapper:
{hasKnowledgeCard ? (
  <>
    <Link ...>Nauka klasyczna</Link>           {/* natural height */}
    <Link ...>Katalog pytań</Link>             {/* natural height */}
    <div className="mt-auto">Karta wiedzy</div> {/* pushed to bottom */}
  </>
) : (
  <>
    <Link ... className="... flex-1 ...">Nauka klasyczna</Link>    {/* fills space */}
    <Link ... className="... flex-1 ...">Katalog pytań</Link>      {/* fills space */}
  </>
)}

## Issue 5: Pass hasKnowledgeCard from TopicGrid

In TopicGrid.tsx, the TopicWithProgress type likely doesn't have knowledge_card info. For now, pass hasKnowledgeCard={false} as a hardcoded default in TopicGrid where the dialog is rendered. Add a TODO comment:
// TODO: load knowledge_card availability from topics table and pass here

Later we'll add a query to check if the topic has a non-null knowledge_card.

## Summary of all changes (checklist):
- [ ] Desktop grid: items-stretch instead of items-start
- [ ] Hero card: h-full flex flex-col, CTA has mt-auto
- [ ] Right column: flex flex-col, cards use flex-1 when no knowledge card, mt-auto on knowledge card when present
- [ ] Replace ∞ with "Max" pill (px-3, same height h-7)
- [ ] Heading: add lg:text-heading-md
- [ ] New prop hasKnowledgeCard?: boolean (default false)
- [ ] Conditional render of Karta wiedzy bar
- [ ] TopicGrid passes hasKnowledgeCard={false} with TODO comment
```

```

**Claude shared: CURSOR-PROMPT-FIX-SESSION-DIALOG.md**

_[Artifact: CURSOR-PROMPT-FIX-SESSION-DIALOG]_

Pięć fixów w jednym prompcie:

**Kolumny na desktopie** — root cause to `items-start` na gridzie. Zmiana na `items-stretch` + `h-full flex flex-col` na hero cardzie + `mt-auto` na CTA buttonie sprawia, że obie kolumny kończą się na tej samej linii. Prawa kolumna adaptuje się automatycznie — bez Karty wiedzy dwie karty dostają `flex-1` i wypełniają przestrzeń równo, z Kartą wiedzy karty mają naturalną wysokość a Karta dostaje `mt-auto` na dole.

**Symbol ∞ → "Max"** — krótkie, czytelne, uniwersalne. Ten sam pill styling, tylko `px-3` zamiast `px-1.5` żeby tekst się zmieścił.

**Nagłówek** — `lg:text-heading-md` daje 20px na desktopie (obecne 18px było za drobne przy szerokości 580px modala).

**Karta wiedzy warunkowa** — nowy prop `hasKnowledgeCard`, domyślnie `false`. Jak nie ma to nie ma — i layout się nie rozjeżdża, bo flex-1 na kartach alt modes kompensuje brakującą przestrzeń.

Wrzuć do Cursora razem z `TopicSessionConfigDialog.tsx` w kontekście. Powinien ogarnąć za jednym razem.
