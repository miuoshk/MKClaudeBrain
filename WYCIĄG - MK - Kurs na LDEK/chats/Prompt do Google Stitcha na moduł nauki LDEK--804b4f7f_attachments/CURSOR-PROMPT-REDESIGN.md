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
