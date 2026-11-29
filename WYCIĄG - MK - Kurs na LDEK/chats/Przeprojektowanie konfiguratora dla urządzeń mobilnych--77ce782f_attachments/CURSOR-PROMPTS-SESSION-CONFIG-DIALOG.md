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
