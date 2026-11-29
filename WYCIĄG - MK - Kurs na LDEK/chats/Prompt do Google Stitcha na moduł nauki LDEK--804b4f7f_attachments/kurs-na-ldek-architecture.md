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
