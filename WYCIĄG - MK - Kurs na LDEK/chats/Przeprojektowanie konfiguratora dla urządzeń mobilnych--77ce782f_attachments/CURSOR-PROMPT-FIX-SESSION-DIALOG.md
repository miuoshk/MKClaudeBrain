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
