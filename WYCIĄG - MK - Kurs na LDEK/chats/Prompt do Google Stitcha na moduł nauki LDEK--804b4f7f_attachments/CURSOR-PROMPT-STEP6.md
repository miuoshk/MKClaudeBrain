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
