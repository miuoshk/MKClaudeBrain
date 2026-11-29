# ANTARES Engine — Adaptive Neuro-Temporal Assessment & Retrieval Engine
## Technical Design Document v1.0
### Kurs na LDEK — Zenit Labs

---

## 1. FILOZOFIA

Obecny algorytm to FSRS z hardcoded proporcją 60/40 due/unseen. To jest jak GPS, który zna drogę, ale nie wie o korkach, pogodzie i tym, że kierowca zasnął.

ANTARES to system, który:
- **Wie CO student zapomniał** (retrievability per pytanie)
- **Wie GDZIE jest słaby** (topic/concept weakness)
- **Wie KIEDY się uczy najlepiej** (temporal patterns)
- **Wie JAK szybko się uczy** (learning velocity)
- **Wie CZY jest gotowy na egzamin** (exam readiness prediction)
- **Reaguje w CZASIE RZECZYWISTYM** (mid-session adaptation)

---

## 2. ARCHITEKTURA — 6 WARSTW

```
┌─────────────────────────────────────────────────┐
│  L6: FEEDBACK LAYER                             │
│  Exam readiness score, personalized insights,   │
│  radar chart, predictions, streaks              │
├─────────────────────────────────────────────────┤
│  L5: SESSION COMPOSER                           │
│  Builds optimal question sequence per session   │
│  Dynamic ratio, interleaving, difficulty curve  │
├─────────────────────────────────────────────────┤
│  L4: PRIORITY ENGINE                            │
│  Ranks every question by urgency score          │
│  Retrievability × weakness × difficulty fit     │
├─────────────────────────────────────────────────┤
│  L3: KNOWLEDGE STATE MODEL                      │
│  Per-question, per-topic, per-subject state     │
│  Leech detection, confidence calibration        │
├─────────────────────────────────────────────────┤
│  L2: FSRS CORE                                  │
│  ts-fsrs scheduler, retrievability calc,        │
│  next_review scheduling, card state machine     │
├─────────────────────────────────────────────────┤
│  L1: DATA LAYER                                 │
│  user_question_progress, session_answers,       │
│  topic_mastery_cache, learning_events           │
└─────────────────────────────────────────────────┘
```

---

## 3. L1: DATA LAYER — Nowe tabele i kolumny

### 3.1 Rozszerzenie `user_question_progress`

```sql
-- Nowe kolumny do istniejącej tabeli
ALTER TABLE user_question_progress
  ADD COLUMN IF NOT EXISTS correct_streak INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS wrong_streak INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS is_leech BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS leech_count INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS avg_time_seconds FLOAT,
  ADD COLUMN IF NOT EXISTS last_rating TEXT;
```

**correct_streak** — ile razy pod rząd poprawnie (resetuje się na błąd)
**wrong_streak** — ile razy pod rząd źle (resetuje się na poprawną)
**is_leech** — pytanie, które student odpowiada źle ≥3 razy pod rząd
**leech_count** — ile razy pytanie zostało oznaczone jako leech (historycznie)
**avg_time_seconds** — średni czas odpowiedzi (running average)
**last_rating** — ostatni FSRS rating (Again/Hard/Good/Easy)

### 3.2 Nowa tabela: `topic_mastery_cache`

Cache obliczany po każdej sesji. Unika kosztownych agregatów w runtime.

```sql
CREATE TABLE topic_mastery_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,

  -- Coverage
  total_questions INT DEFAULT 0,
  seen_questions INT DEFAULT 0,
  coverage_ratio FLOAT DEFAULT 0,        -- seen/total

  -- Accuracy
  total_answers INT DEFAULT 0,
  correct_answers INT DEFAULT 0,
  accuracy FLOAT DEFAULT 0,              -- correct/total

  -- Retrievability (avg across seen questions)
  avg_retrievability FLOAT DEFAULT 1.0,  -- 0..1, 1 = fresh

  -- Strength
  mastery_score FLOAT DEFAULT 0,         -- composite: coverage × accuracy × retrievability
  weakness_rank INT,                     -- 1 = weakest topic for this user

  -- Velocity
  questions_last_7d INT DEFAULT 0,
  accuracy_last_7d FLOAT,
  trend TEXT DEFAULT 'stable',           -- improving / stable / declining

  -- Leeches
  leech_count INT DEFAULT 0,

  -- Meta
  calculated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, topic_id)
);

CREATE INDEX idx_tmc_user ON topic_mastery_cache(user_id);
CREATE INDEX idx_tmc_weakness ON topic_mastery_cache(user_id, mastery_score ASC);

ALTER TABLE topic_mastery_cache ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users own topic_mastery SELECT"
  ON topic_mastery_cache FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own topic_mastery INSERT"
  ON topic_mastery_cache FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own topic_mastery UPDATE"
  ON topic_mastery_cache FOR UPDATE USING (auth.uid() = user_id);
```

### 3.3 Nowa tabela: `learning_events`

Event log do analityki i temporal patterns. Append-only.

```sql
CREATE TABLE learning_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,              -- 'session_start', 'session_end', 'answer', 'leech_hit'
  payload JSONB DEFAULT '{}',            -- event-specific data
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_le_user_time ON learning_events(user_id, created_at DESC);
CREATE INDEX idx_le_type ON learning_events(event_type, created_at DESC);

ALTER TABLE learning_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users own learning_events"
  ON learning_events FOR ALL USING (auth.uid() = user_id);
```

Przykładowe eventy:
```json
{"event_type": "answer", "payload": {"question_id": "mju-c04-001", "is_correct": true, "confidence": "na_pewno", "time_seconds": 12, "retrievability": 0.73}}
{"event_type": "session_end", "payload": {"session_id": "...", "accuracy": 0.82, "duration": 340, "questions": 25}}
{"event_type": "leech_hit", "payload": {"question_id": "bio-etc-003", "wrong_streak": 3}}
```

### 3.4 Rozszerzenie `profiles`

```sql
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS exam_date DATE,
  ADD COLUMN IF NOT EXISTS exam_readiness_score FLOAT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS preferred_session_length INT DEFAULT 25,
  ADD COLUMN IF NOT EXISTS avg_session_hour FLOAT,
  ADD COLUMN IF NOT EXISTS learning_velocity FLOAT DEFAULT 1.0;
```

---

## 4. L2: FSRS CORE — Rozszerzenia

### 4.1 Retrievability Calculation

Obecny ts-fsrs ma `get_retrievability()`. Używamy go do obliczenia P(zapamiętanie) dla każdego pytania w danym momencie.

```typescript
// features/session/lib/antares/retrievability.ts

import { fsrs, createEmptyCard, type Card, State } from "ts-fsrs";

const scheduler = fsrs({ request_retention: 0.9, maximum_interval: 365 });

export type RetrievabilityInput = {
  stability: number;
  difficulty_rating: number;
  elapsed_days: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  state: string;
  next_review: string | null;
  last_answered_at: string | null;
};

/**
 * Oblicza retrievability (0..1) — prawdopodobieństwo, że student
 * pamięta odpowiedź w tym momencie.
 *
 * 1.0 = właśnie się nauczył, 0.0 = kompletnie zapomniał
 * Threshold: 0.9 (request_retention) = moment, w którym planujemy powtórkę
 */
export function getRetrievability(input: RetrievabilityInput, now = new Date()): number {
  if (input.state === "new" || !input.last_answered_at) return 0;

  const card: Card = {
    due: input.next_review ? new Date(input.next_review) : now,
    stability: input.stability,
    difficulty: input.difficulty_rating,
    elapsed_days: input.elapsed_days,
    scheduled_days: input.scheduled_days,
    learning_steps: 0,
    reps: input.reps,
    lapses: input.lapses,
    state: stateFromString(input.state),
    last_review: new Date(input.last_answered_at),
  };

  return scheduler.get_retrievability(card, now) ?? 0;
}

function stateFromString(s: string): State {
  switch (s) {
    case "learning": return State.Learning;
    case "review": return State.Review;
    case "relearning": return State.Relearning;
    default: return State.New;
  }
}
```

### 4.2 Confidence Calibration

Student mówi "wiedziałem na pewno" ale odpowiada źle → overconfident.
Student mówi "nie wiedziałem" ale odpowiada dobrze → underconfident.

```typescript
// features/session/lib/antares/confidenceCalibration.ts

export type CalibrationData = {
  na_pewno_correct: number;   // ile razy "na pewno" + poprawna
  na_pewno_total: number;     // ile razy "na pewno" łącznie
  nie_wiedzialem_correct: number;
  nie_wiedzialem_total: number;
};

/**
 * Zwraca -1..1:
 *  -1 = student systematycznie przeszacowuje swoją wiedzę (overconfident)
 *   0 = dobrze skalibrowany
 *  +1 = student systematycznie niedoszacowuje (underconfident)
 */
export function calibrationScore(data: CalibrationData): number {
  const overconf =
    data.na_pewno_total > 0
      ? 1 - data.na_pewno_correct / data.na_pewno_total
      : 0;

  const underconf =
    data.nie_wiedzialem_total > 0
      ? data.nie_wiedzialem_correct / data.nie_wiedzialem_total
      : 0;

  return underconf - overconf; // -1 = overconf, +1 = underconf
}
```

---

## 5. L3: KNOWLEDGE STATE MODEL

### 5.1 Per-Question State

Rozszerzamy obecny `user_question_progress` o:

```typescript
// features/session/lib/antares/questionState.ts

export type QuestionKnowledgeState = {
  questionId: string;
  topicId: string;

  // FSRS core
  stability: number;
  difficulty: number;
  state: "new" | "learning" | "review" | "relearning";
  nextReview: Date | null;
  retrievability: number;      // obliczony w runtime

  // Performance
  timesAnswered: number;
  timesCorrect: number;
  accuracy: number;            // timesCorrect / timesAnswered
  avgTimeSeconds: number;
  correctStreak: number;
  wrongStreak: number;

  // Leech
  isLeech: boolean;
  leechCount: number;

  // Priority (obliczony w runtime)
  urgencyScore: number;        // 0..1, wyższy = pilniejsze
};
```

### 5.2 Per-Topic State

Agregat z `topic_mastery_cache`:

```typescript
export type TopicKnowledgeState = {
  topicId: string;
  subjectId: string;
  topicName: string;

  // Coverage: ile z puli student widział
  totalQuestions: number;
  seenQuestions: number;
  coverageRatio: number;        // 0..1

  // Performance
  accuracy: number;             // 0..1
  avgRetrievability: number;    // 0..1, średnia across seen questions

  // Composite
  masteryScore: number;         // 0..1, formula poniżej
  weaknessRank: number;         // 1 = najsłabszy topic

  // Velocity
  trend: "improving" | "stable" | "declining";
  questionsLast7d: number;
  accuracyLast7d: number | null;

  // Problems
  leechCount: number;
};
```

**Mastery Score Formula:**

```
masteryScore = (coverage × 0.3) + (accuracy × 0.3) + (avgRetrievability × 0.4)
```

- **Coverage (30%)** — ile z pytań student widział. 0% = nie dotknął tematu.
- **Accuracy (30%)** — procent poprawnych odpowiedzi.
- **Retrievability (40%)** — najważniejszy: czy student TERAZ pamięta. Nawet 100% accuracy nie pomoże, jeśli retrievability spadło do 0.3.

### 5.3 Leech Detection

```typescript
// features/session/lib/antares/leechDetector.ts

export const LEECH_THRESHOLD = 3;      // wrong_streak >= 3
export const LEECH_RESET_STREAK = 2;   // correct_streak >= 2 → unmark leech

export function updateLeechStatus(
  wrongStreak: number,
  correctStreak: number,
  currentIsLeech: boolean,
  currentLeechCount: number,
): { isLeech: boolean; leechCount: number } {
  if (!currentIsLeech && wrongStreak >= LEECH_THRESHOLD) {
    return { isLeech: true, leechCount: currentLeechCount + 1 };
  }
  if (currentIsLeech && correctStreak >= LEECH_RESET_STREAK) {
    return { isLeech: false, leechCount: currentLeechCount };
  }
  return { isLeech: currentIsLeech, leechCount: currentLeechCount };
}
```

---

## 6. L4: PRIORITY ENGINE

Serce algorytmu. Każde pytanie w puli dostaje **urgency score** (0..1).
Sesja jest budowana z pytań posortowanych po urgency.

### 6.1 Urgency Score — Due Reviews

Dla pytań, które student już widział i mają `next_review`:

```typescript
// features/session/lib/antares/urgencyScore.ts

export type UrgencyInput = {
  retrievability: number;        // 0..1
  topicMasteryScore: number;     // 0..1
  isLeech: boolean;
  difficulty: "latwe" | "srednie" | "trudne";
  daysSinceLastReview: number;
  wrongStreak: number;
};

export function calculateDueUrgency(input: UrgencyInput): number {
  // Bazowy urgency: im niższy retrievability, tym pilniejsze
  // Sigmoid-like: szybko rośnie gdy R spada poniżej 0.7
  const retrievabilityUrgency = 1 - input.retrievability;

  // Boost za słaby topic: pytanie ze słabego topicu jest pilniejsze
  // topicMastery = 0.2 → boost = 0.8 × 0.3 = 0.24
  const weaknessBoost = (1 - input.topicMasteryScore) * 0.3;

  // Leech penalty: leechy dostają niższy priorytet (nie zasypujemy studenta)
  // ALE nie zerowy — student musi je w końcu opanować
  const leechFactor = input.isLeech ? 0.7 : 1.0;

  // Overdue boost: im dłużej po terminie, tym pilniejsze (cap na 1.5x)
  const overdueFactor = Math.min(1.5, 1.0 + input.daysSinceLastReview * 0.02);

  const raw = (retrievabilityUrgency + weaknessBoost) * leechFactor * overdueFactor;

  return Math.min(1.0, Math.max(0, raw));
}
```

### 6.2 Priority Score — New Questions

Dla pytań, których student jeszcze nie widział:

```typescript
export function calculateNewQuestionPriority(input: {
  topicMasteryScore: number;       // mastery of the topic
  topicCoverageRatio: number;      // how much of the topic student has seen
  questionDifficulty: string;      // latwe/srednie/trudne
  studentAccuracyLast20: number;   // accuracy in last 20 questions
}): number {
  // Priorytet na tematy o niskim coverage (student powinien eksplorować)
  const coverageUrgency = 1 - input.topicCoverageRatio;

  // Adaptive difficulty: dobierz trudność do poziomu studenta
  // Student z accuracy 0.9 → preferuj "trudne"
  // Student z accuracy 0.5 → preferuj "łatwe"
  const diffMap = { latwe: 0.3, srednie: 0.6, trudne: 0.9 };
  const targetDiff = diffMap[input.questionDifficulty as keyof typeof diffMap] ?? 0.6;
  const difficultyFit = 1 - Math.abs(input.studentAccuracyLast20 - targetDiff);

  // Topic weakness: preferuj pytania ze słabych topiców
  const weaknessBoost = (1 - input.topicMasteryScore) * 0.4;

  return (coverageUrgency * 0.4 + difficultyFit * 0.3 + weaknessBoost * 0.3);
}
```

---

## 7. L5: SESSION COMPOSER

Orkiestrator. Bierze wynik Priority Engine i buduje optymalną sesję.

### 7.1 Session Composition Algorithm

```typescript
// features/session/lib/antares/sessionComposer.ts

export type SessionComposerInput = {
  userId: string;
  count: number;                      // ile pytań w sesji (np. 25)
  subjectId?: string;                 // null = mix z wszystkich
  topicId?: string;                   // null = wszystkie topics

  // Stan wiedzy (preloaded)
  dueQuestions: RankedQuestion[];     // posortowane po urgency DESC
  unseenQuestions: RankedQuestion[];  // posortowane po priority DESC
  leechQuestions: RankedQuestion[];   // leechy osobno
  topicMastery: Map<string, number>; // topicId → masteryScore

  // Profil studenta
  accuracyLast20: number;
  dailyGoal: number;
  examDate: Date | null;
};

export type RankedQuestion = {
  questionId: string;
  topicId: string;
  score: number;                      // urgency or priority
  isLeech: boolean;
  difficulty: string;
  retrievability?: number;
};

export type ComposedSession = {
  questionIds: string[];
  composition: {
    dueReviews: number;
    newQuestions: number;
    leeches: number;
  };
  metadata: {
    avgTopicMastery: number;
    estimatedDuration: number;       // seconds
    difficultyDistribution: { easy: number; medium: number; hard: number };
  };
};
```

### 7.2 Composition Logic — Pseudocode

```
FUNCTION composeSession(input):

  // === KROK 1: Oblicz dynamiczną proporcję ===
  dueCount = input.dueQuestions.length
  unseenCount = input.unseenQuestions.length
  totalPool = dueCount + unseenCount
  count = input.count

  IF totalPool == 0:
    RETURN empty session

  // Dynamiczna proporcja zamiast hardcoded 60/40
  // Im więcej zaległych, tym więcej powtórek
  dueRatio = dueCount / (totalPool + 1)

  // Exam pressure: jeśli egzamin jest blisko, więcej powtórek
  IF input.examDate != null:
    daysToExam = daysBetween(now, input.examDate)
    IF daysToExam < 14: dueRatio = min(0.95, dueRatio + 0.2)
    ELIF daysToExam < 30: dueRatio = min(0.90, dueRatio + 0.1)

  // Clamp
  dueRatio = clamp(dueRatio, 0.1, 0.95)

  nDue = round(count × dueRatio)
  nNew = count - nDue
  nLeech = min(3, input.leechQuestions.length)  // max 3 leechy per sesja

  // === KROK 2: Wybierz pytania ===
  selected = []

  // 2a) Due reviews — top N by urgency
  takeDue = input.dueQuestions.slice(0, nDue)

  // 2b) Leechy — wmiksuj max 3 (zabierają slot z due)
  IF nLeech > 0:
    takeLeeches = input.leechQuestions
      .filter(q => !takeDue.includes(q))
      .slice(0, nLeech)
    // Zamień ostatnie due na leechy
    takeDue = takeDue.slice(0, nDue - takeLeeches.length)
    takeDue = [...takeDue, ...takeLeeches]

  // 2c) New questions — top N by priority
  takeNew = input.unseenQuestions.slice(0, nNew)

  // 2d) Filler jeśli brakuje
  IF takeDue.length + takeNew.length < count:
    // Bierz więcej z drugiej puli
    ...

  selected = [...takeDue, ...takeNew]

  // === KROK 3: Interleaving ===
  // NIE dawaj 15 powtórek pod rząd, potem 10 nowych.
  // Przetasuj tak, żeby due i new były przeplatane.
  // NIE dawaj 2 pytań z tego samego topicu pod rząd.
  selected = interleaveByTopic(selected)

  // === KROK 4: Difficulty curve ===
  // Zaczynaj od łatwiejszych (rozgrzewka), trudniejsze w środku,
  // łatwiejsze na koniec (pozytywne zakończenie).
  selected = applyDifficultyCurve(selected)

  RETURN ComposedSession {
    questionIds: selected.map(q => q.questionId),
    composition: { dueReviews: takeDue.length, newQuestions: takeNew.length, leeches: nLeech },
    metadata: { ... }
  }
```

### 7.3 Interleaving Algorithm

```typescript
/**
 * Przeplata pytania tak, żeby:
 * 1) Nie ma 2 pytań z tego samego topiku pod rząd
 * 2) Due i new są wymieszane (nie blokami)
 * 3) Zachowuje relatywną kolejność (urgency/priority)
 */
export function interleaveByTopic(questions: RankedQuestion[]): RankedQuestion[] {
  const result: RankedQuestion[] = [];
  const queues = new Map<string, RankedQuestion[]>();

  // Grupuj po topicId
  for (const q of questions) {
    if (!queues.has(q.topicId)) queues.set(q.topicId, []);
    queues.get(q.topicId)!.push(q);
  }

  let lastTopicId = "";
  const topicKeys = [...queues.keys()];

  while (result.length < questions.length) {
    let placed = false;

    // Round-robin: bierz po jednym z każdego topiku
    for (const key of topicKeys) {
      if (key === lastTopicId) continue; // skip jeśli to samo co poprzednie
      const queue = queues.get(key);
      if (!queue || queue.length === 0) continue;

      result.push(queue.shift()!);
      lastTopicId = key;
      placed = true;
      break;
    }

    // Fallback: jeśli nie udało się uniknąć powtórki topiku
    if (!placed) {
      for (const key of topicKeys) {
        const queue = queues.get(key);
        if (!queue || queue.length === 0) continue;
        result.push(queue.shift()!);
        lastTopicId = key;
        break;
      }
    }
  }

  return result;
}
```

### 7.4 Difficulty Curve

```typescript
/**
 * "Warm-up → Challenge → Cool-down"
 * Pierwsze 20% = łatwiejsze pytania (rozgrzewka)
 * Środkowe 60% = mieszane, z naciskiem na trudniejsze
 * Ostatnie 20% = łatwiejsze (pozytywne zakończenie — spacing effect)
 */
export function applyDifficultyCurve(questions: RankedQuestion[]): RankedQuestion[] {
  const n = questions.length;
  if (n <= 5) return questions; // za krótkie na krzywą

  const warmup = Math.ceil(n * 0.2);
  const cooldown = Math.ceil(n * 0.2);

  const byDiff = (a: RankedQuestion, b: RankedQuestion) => {
    const order = { latwe: 0, srednie: 1, trudne: 2 };
    return (order[a.difficulty as keyof typeof order] ?? 1) -
           (order[b.difficulty as keyof typeof order] ?? 1);
  };

  const sorted = [...questions].sort(byDiff);
  const easy = sorted.filter(q => q.difficulty === "latwe");
  const medium = sorted.filter(q => q.difficulty === "srednie");
  const hard = sorted.filter(q => q.difficulty === "trudne");

  // Rozmieść: easy na początku i końcu, hard w środku
  const result: RankedQuestion[] = [];
  const easyPool = [...easy];
  const hardPool = [...hard];
  const medPool = [...medium];

  // Warmup: preferuj łatwe
  for (let i = 0; i < warmup && (easyPool.length || medPool.length); i++) {
    result.push(easyPool.shift() ?? medPool.shift()!);
  }

  // Core: mieszaj, preferuj trudne
  const core = [...hardPool, ...medPool, ...easyPool];
  for (let i = 0; i < n - warmup - cooldown && core.length; i++) {
    result.push(core.shift()!);
  }

  // Cooldown: co zostało (powinny być łatwiejsze)
  result.push(...core);

  return result;
}
```

---

## 8. L5b: MID-SESSION ADAPTATION

Algorytm reaguje NA ŻYWO podczas sesji.

### 8.1 Adaptive Difficulty Adjustment

```typescript
// features/session/lib/antares/midSessionAdapter.ts

export type SessionState = {
  answeredSoFar: { isCorrect: boolean; confidence: string; timeSeconds: number }[];
  remainingQuestions: RankedQuestion[];
};

/**
 * Po każdej odpowiedzi sprawdza, czy trzeba dostosować trudność
 * pozostałych pytań w sesji.
 */
export function adaptRemainingQuestions(state: SessionState): RankedQuestion[] {
  const last5 = state.answeredSoFar.slice(-5);
  if (last5.length < 5) return state.remainingQuestions; // za mało danych

  const recentAccuracy = last5.filter(a => a.isCorrect).length / last5.length;

  // Student w strefie flow (70-85% accuracy) → nie ruszaj
  if (recentAccuracy >= 0.7 && recentAccuracy <= 0.85) {
    return state.remainingQuestions;
  }

  // Za trudno (< 50% last 5) → zamień trudne na łatwiejsze
  if (recentAccuracy < 0.5) {
    return state.remainingQuestions.map(q => {
      if (q.difficulty === "trudne") {
        // Podmień na łatwiejsze z tego samego topiku (jeśli dostępne)
        // Lub po prostu oznacz do podmianki
        return { ...q, _needsEasierSwap: true } as any;
      }
      return q;
    });
  }

  // Za łatwo (> 90% last 5) → dodaj trudniejsze
  if (recentAccuracy > 0.9) {
    return state.remainingQuestions.map(q => {
      if (q.difficulty === "latwe") {
        return { ...q, _needsHarderSwap: true } as any;
      }
      return q;
    });
  }

  return state.remainingQuestions;
}
```

### 8.2 Fatigue Detection

```typescript
/**
 * Jeśli czas odpowiedzi rośnie → student się męczy.
 * Jeśli accuracy spada w ostatnich 10 pytaniach vs pierwsze 10 → fatigue.
 */
export function detectFatigue(answers: SessionState["answeredSoFar"]): {
  isFatigued: boolean;
  suggestion: string | null;
} {
  if (answers.length < 15) return { isFatigued: false, suggestion: null };

  const first10 = answers.slice(0, 10);
  const last10 = answers.slice(-10);

  const accFirst = first10.filter(a => a.isCorrect).length / 10;
  const accLast = last10.filter(a => a.isCorrect).length / 10;
  const timeFirst = first10.reduce((s, a) => s + a.timeSeconds, 0) / 10;
  const timeLast = last10.reduce((s, a) => s + a.timeSeconds, 0) / 10;

  const accuracyDrop = accFirst - accLast;
  const timeIncrease = timeLast / timeFirst;

  if (accuracyDrop > 0.2 || timeIncrease > 1.5) {
    return {
      isFatigued: true,
      suggestion: "Twoja skuteczność spada — rozważ przerwę. Lepiej 2 krótkie sesje niż 1 długa.",
    };
  }

  return { isFatigued: false, suggestion: null };
}
```

---

## 9. L6: FEEDBACK LAYER

### 9.1 Exam Readiness Score

```typescript
// features/session/lib/antares/examReadiness.ts

export type ExamReadinessInput = {
  topicStates: TopicKnowledgeState[];  // wszystkie topics z egzaminu
  examDate: Date | null;
  questionsAnsweredTotal: number;
  daysActive: number;
};

/**
 * Zwraca 0..100: "prawdopodobieństwo zdania egzaminu"
 * Bazuje na:
 * - Coverage (czy student widział wystarczająco pytań)
 * - Mastery (czy opanował materiał)
 * - Trend (czy się poprawia czy stoi)
 */
export function calculateExamReadiness(input: ExamReadinessInput): {
  score: number;           // 0..100
  verdict: string;         // "Zdasz z marszu" / "Dobrze rokuje" / "Dużo do nadrobienia"
  weakestTopics: string[]; // top 3 najsłabsze
  estimatedReadyDate: Date | null;
  dailyRecommendation: number; // ile pytań dziennie żeby zdążyć
} {
  if (input.topicStates.length === 0) {
    return {
      score: 0,
      verdict: "Brak danych — zacznij naukę!",
      weakestTopics: [],
      estimatedReadyDate: null,
      dailyRecommendation: 25,
    };
  }

  // Średni mastery across all topics (ważony liczbą pytań w topiku)
  let totalWeight = 0;
  let weightedMastery = 0;
  for (const t of input.topicStates) {
    const w = t.totalQuestions || 1;
    weightedMastery += t.masteryScore * w;
    totalWeight += w;
  }
  const avgMastery = totalWeight > 0 ? weightedMastery / totalWeight : 0;

  // Coverage penalty: jeśli nie widziałeś >50% pytań, readiness spada
  const avgCoverage = input.topicStates.reduce((s, t) => s + t.coverageRatio, 0) / input.topicStates.length;
  const coveragePenalty = avgCoverage < 0.5 ? avgCoverage / 0.5 : 1.0;

  const score = Math.round(avgMastery * coveragePenalty * 100);

  // Top 3 najsłabsze
  const sorted = [...input.topicStates].sort((a, b) => a.masteryScore - b.masteryScore);
  const weakestTopics = sorted.slice(0, 3).map(t => t.topicId);

  // Verdict
  let verdict: string;
  if (score >= 85) verdict = "Zdasz z marszu — utrzymuj powtórki";
  else if (score >= 70) verdict = "Dobrze rokuje — skup się na słabych obszarach";
  else if (score >= 50) verdict = "W połowie drogi — regularność jest kluczem";
  else verdict = "Dużo do nadrobienia — zacznij od podstaw";

  // Estimated ready date (linear extrapolation, naiwne ale użyteczne)
  const velocityPerDay = input.daysActive > 0
    ? input.questionsAnsweredTotal / input.daysActive
    : 0;
  const totalQuestions = input.topicStates.reduce((s, t) => s + t.totalQuestions, 0);
  const remaining = totalQuestions - input.topicStates.reduce((s, t) => s + t.seenQuestions, 0);
  const daysNeeded = velocityPerDay > 0 ? Math.ceil(remaining / velocityPerDay) : null;
  const estimatedReadyDate = daysNeeded != null ? addDays(new Date(), daysNeeded) : null;

  // Daily recommendation
  let dailyRecommendation = 25;
  if (input.examDate) {
    const daysLeft = daysBetween(new Date(), input.examDate);
    if (daysLeft > 0) {
      dailyRecommendation = Math.max(10, Math.min(100, Math.ceil(remaining / daysLeft)));
    }
  }

  return { score, verdict, weakestTopics, estimatedReadyDate, dailyRecommendation };
}
```

### 9.2 Post-Session Insights

```typescript
export type SessionInsights = {
  // Performance
  accuracy: number;
  avgTimeSeconds: number;
  fastestQuestion: { id: string; time: number } | null;
  slowestQuestion: { id: string; time: number } | null;

  // Topic breakdown
  topicAccuracy: Map<string, { correct: number; total: number; accuracy: number }>;

  // ANTARES-specific
  leechesHit: string[];           // IDs pytań, które okazały się leechami
  retrievabilityGain: number;     // o ile wzrósł avg retrievability
  masteryDelta: Map<string, number>; // topicId → zmiana mastery po sesji

  // Recommendations
  nextSessionFocus: string | null;  // "Skup się na: Łańcuch oddechowy (42% accuracy)"
  fatigueWarning: string | null;
  calibrationTip: string | null;    // "Wydajesz się pewny, ale 30% 'na pewno' było błędnych"
};
```

---

## 10. TOPIC MASTERY CACHE — Recalculation

Po każdej zakończonej sesji:

```typescript
// features/session/lib/antares/recalculateTopicMastery.ts

export async function recalculateTopicMastery(
  supabase: SupabaseClient,
  userId: string,
  affectedTopicIds: string[],
): Promise<void> {
  const now = new Date();

  for (const topicId of affectedTopicIds) {
    // 1. Total questions in topic
    const { count: totalQ } = await supabase
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq("topic_id", topicId)
      .eq("is_active", true);

    // 2. User's progress on this topic
    const { data: progressRows } = await supabase
      .from("user_question_progress")
      .select("*")
      .eq("user_id", userId)
      .in("question_id",
        supabase.from("questions").select("id").eq("topic_id", topicId)
      );

    // ... lub lepiej: JOIN w SQL
    // Tutaj uprościmy i zrobimy to w kodzie:

    const seen = progressRows?.length ?? 0;
    const coverage = totalQ && totalQ > 0 ? seen / totalQ : 0;

    // 3. Accuracy
    const totalAnswered = progressRows?.reduce((s, r) => s + (r.times_answered ?? 0), 0) ?? 0;
    const totalCorrect = progressRows?.reduce((s, r) => s + (r.times_correct ?? 0), 0) ?? 0;
    const accuracy = totalAnswered > 0 ? totalCorrect / totalAnswered : 0;

    // 4. Avg retrievability
    let sumR = 0;
    for (const row of progressRows ?? []) {
      sumR += getRetrievability(row as any, now);
    }
    const avgR = seen > 0 ? sumR / seen : 1.0;

    // 5. Mastery score
    const mastery = coverage * 0.3 + accuracy * 0.3 + avgR * 0.4;

    // 6. Trend (last 7 days)
    const sevenDaysAgo = new Date(now.getTime() - 7 * 86400000);
    const { data: recentAnswers } = await supabase
      .from("session_answers")
      .select("is_correct, answered_at")
      .in("question_id",
        (progressRows ?? []).map(r => r.question_id)
      )
      .gte("answered_at", sevenDaysAgo.toISOString());

    const q7d = recentAnswers?.length ?? 0;
    const acc7d = q7d > 0
      ? (recentAnswers?.filter(a => a.is_correct).length ?? 0) / q7d
      : null;

    let trend: string = "stable";
    if (acc7d !== null && accuracy > 0) {
      if (acc7d > accuracy + 0.05) trend = "improving";
      else if (acc7d < accuracy - 0.05) trend = "declining";
    }

    // 7. Leech count
    const leeches = progressRows?.filter(r => r.is_leech).length ?? 0;

    // 8. Upsert
    await supabase
      .from("topic_mastery_cache")
      .upsert({
        user_id: userId,
        topic_id: topicId,
        total_questions: totalQ ?? 0,
        seen_questions: seen,
        coverage_ratio: coverage,
        total_answers: totalAnswered,
        correct_answers: totalCorrect,
        accuracy,
        avg_retrievability: avgR,
        mastery_score: mastery,
        questions_last_7d: q7d,
        accuracy_last_7d: acc7d,
        trend,
        leech_count: leeches,
        calculated_at: now.toISOString(),
      }, { onConflict: "user_id,topic_id" });
  }

  // 9. Recalculate weakness ranks
  const { data: allTopics } = await supabase
    .from("topic_mastery_cache")
    .select("topic_id, mastery_score")
    .eq("user_id", userId)
    .order("mastery_score", { ascending: true });

  if (allTopics) {
    for (let i = 0; i < allTopics.length; i++) {
      await supabase
        .from("topic_mastery_cache")
        .update({ weakness_rank: i + 1 })
        .eq("user_id", userId)
        .eq("topic_id", allTopics[i].topic_id);
    }
  }
}
```

---

## 11. INTEGRATION POINTS — Gdzie podpiąć ANTARES

### 11.1 startSession.ts (mode === "inteligentna")

**Teraz:** hardcoded 60/40 mix
**Po:** SessionComposer z pełnym priority ranking

### 11.2 submitAnswer.ts (po każdej odpowiedzi)

**Teraz:** FSRS update + session_answer insert
**Po:** + leech detection + learning_event log + correct/wrong streak update

### 11.3 completeSession.ts (po zakończeniu sesji)

**Teraz:** update study_sessions, XP
**Po:** + recalculateTopicMastery + exam readiness update + generate SessionInsights

### 11.4 Pulpit / Dashboard

**Teraz:** prosty widget z ogólnymi statystykami
**Po:** exam readiness score, radar chart z topic mastery, trend arrows, daily recommendation

### 11.5 Sesja nauki — mid-session

**Teraz:** brak adaptacji
**Po:** po każdej odpowiedzi sprawdź adaptive difficulty + fatigue

---

## 12. FAZY IMPLEMENTACJI

### FAZA 1 — Fundament (1-2 dni)
- [ ] Migracja SQL: nowe kolumny w user_question_progress
- [ ] Migracja SQL: topic_mastery_cache, learning_events
- [ ] retrievability.ts — obliczanie P(zapamiętanie)
- [ ] leechDetector.ts
- [ ] Rozszerzenie submitAnswer.ts o leech + streak tracking
- [ ] Rozszerzenie completeSession.ts o recalculateTopicMastery

### FAZA 2 — Priority Engine (1-2 dni)
- [ ] urgencyScore.ts — ranking due reviews
- [ ] calculateNewQuestionPriority.ts — ranking new questions
- [ ] Zamiana mixNaukaQuestionIds na SessionComposer
- [ ] Interleaving + difficulty curve
- [ ] Test: sesja z nowym composorom

### FAZA 3 — Feedback (1 dzień)
- [ ] examReadiness.ts — obliczanie readiness score
- [ ] SessionInsights — post-session analytics
- [ ] Confidence calibration
- [ ] Podpięcie pod pulpit (readiness widget)
- [ ] Podpięcie pod podsumowanie sesji (insights)

### FAZA 4 — Mid-Session Adaptation (1 dzień)
- [ ] midSessionAdapter.ts — adaptive difficulty
- [ ] fatigue detection
- [ ] UI: fatigue warning toast w SessionStudyView
- [ ] Podpięcie do useSessionStudyFlow

### FAZA 5 — Polish (1 dzień)
- [ ] Temporal patterns (avg_session_hour)
- [ ] Learning velocity tracking
- [ ] Exam date picker w profilu
- [ ] Daily recommendation na pulpicie

---

## 13. METRYKI SUKCESU

Jak mierzymy, czy ANTARES działa:

| Metryka | Baseline (obecny) | Target |
|---------|-------------------|--------|
| Avg session accuracy | ? | Stabilna ~75-85% (zona flow) |
| Leech resolution rate | 0% (brak detekcji) | >50% leechów resolved w 7 dni |
| User retention (7-day) | ? | +20% vs obecny |
| Retrievability at review | ? | >0.85 avg (student powtarza zanim zapomni) |
| Topic coverage uniformity | ? | σ < 0.15 (student nie pomija tematów) |
| Exam readiness growth/week | ? | +3-5 pp/tydzień przy regularnej nauce |

---

## 14. CO TO DAJE STUDENTOWI

### Bez ANTARES (teraz):
"Mam 200 pytań. Zrobię 25. Losowe. Może trafię na to, co powinienem powtórzyć, może nie. Na koniec 72%. Nie wiem, czy to dobrze."

### Z ANTARES:
"Mam sesję 25 pytań. 14 to powtórki z biochemii, bo zapominam łańcuch oddechowy. 8 to nowe z mikrobiologii, bo ledwo ruszyłem ten temat. 3 to 'leechy' — pytania, które ciągle mylę. Na koniec: 78%, moja mikrobiologia wzrosła z 35% do 42%, mam 2 leechy do przejrzenia jutro, a do egzaminu potrzebuję jeszcze ~120 dni przy 25 pytaniach dziennie. Jutro system poleci mi skup na aminokwasach, bo mój retrievability tam spadł poniżej 70%."
