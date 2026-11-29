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
