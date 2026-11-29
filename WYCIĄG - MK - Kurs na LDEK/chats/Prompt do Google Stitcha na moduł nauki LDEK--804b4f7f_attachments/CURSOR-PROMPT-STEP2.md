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
