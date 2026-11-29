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
