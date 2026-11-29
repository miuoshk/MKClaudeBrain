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
