# ANTARES — Roadmapa Implementacji
## Step-by-step: SQL + Cursor prompts | Zenit Labs

---

## ZASADY PRACY

**Workflow na każdy task:**
1. Przeczytaj opis taska
2. Jeśli jest SQL → wklej go w **Supabase SQL Editor** i kliknij Run
3. Jeśli jest Cursor prompt → wklej go w **Composer 2**, dodaj `@file` referencje które podaję, i odpal
4. Po każdym tasku: sprawdź czy nie ma błędów, commitnij: `git add -A && git commit -m "opis" && git push`

**Jaki model w Cursorze:**
- 🟢 `Sonnet` (fast) = taski z 1-2 plikami, proste utility functions
- 🟡 `Opus` = taski z 3+ plikami, integracje, refaktory z kontekstem

---

# ═══════════════════════════════════════
# FAZA 1 — FUNDAMENT (dzień 1-2)
# ═══════════════════════════════════════

## TASK 1.1 — Migracja SQL: rozszerzenie `user_question_progress`
**Gdzie:** Supabase SQL Editor
**Czas:** 2 min

Wklej i odpal:

```sql
-- ANTARES: rozszerzenie user_question_progress o streak tracking, leech detection, timing
ALTER TABLE user_question_progress
  ADD COLUMN IF NOT EXISTS correct_streak INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS wrong_streak INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS is_leech BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS leech_count INT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS avg_time_seconds FLOAT,
  ADD COLUMN IF NOT EXISTS last_rating TEXT;

-- Indeks na leechy — będziemy je często filtrować
CREATE INDEX IF NOT EXISTS idx_uqp_leech 
  ON user_question_progress(user_id, is_leech) 
  WHERE is_leech = true;
```

✅ **Sprawdź:** W Supabase → Table Editor → `user_question_progress` powinny być nowe kolumny.

---

## TASK 1.2 — Migracja SQL: tabela `topic_mastery_cache`
**Gdzie:** Supabase SQL Editor
**Czas:** 2 min

```sql
-- ANTARES: cache topic mastery — przeliczany po każdej sesji
CREATE TABLE IF NOT EXISTS topic_mastery_cache (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  topic_id TEXT REFERENCES topics(id) ON DELETE CASCADE,

  -- Coverage
  total_questions INT DEFAULT 0,
  seen_questions INT DEFAULT 0,
  coverage_ratio FLOAT DEFAULT 0,

  -- Accuracy
  total_answers INT DEFAULT 0,
  correct_answers INT DEFAULT 0,
  accuracy FLOAT DEFAULT 0,

  -- Retrievability
  avg_retrievability FLOAT DEFAULT 1.0,

  -- Composite
  mastery_score FLOAT DEFAULT 0,
  weakness_rank INT,

  -- Velocity
  questions_last_7d INT DEFAULT 0,
  accuracy_last_7d FLOAT,
  trend TEXT DEFAULT 'stable',

  -- Leeches
  leech_count INT DEFAULT 0,

  -- Meta
  calculated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, topic_id)
);

CREATE INDEX IF NOT EXISTS idx_tmc_user ON topic_mastery_cache(user_id);
CREATE INDEX IF NOT EXISTS idx_tmc_weakness ON topic_mastery_cache(user_id, mastery_score ASC);

ALTER TABLE topic_mastery_cache ENABLE ROW LEVEL SECURITY;

CREATE POLICY "tmc_select" ON topic_mastery_cache 
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "tmc_insert" ON topic_mastery_cache 
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "tmc_update" ON topic_mastery_cache 
  FOR UPDATE USING (auth.uid() = user_id);
```

---

## TASK 1.3 — Migracja SQL: tabela `learning_events`
**Gdzie:** Supabase SQL Editor
**Czas:** 2 min

```sql
-- ANTARES: event log — append-only, do analityki i temporal patterns
CREATE TABLE IF NOT EXISTS learning_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  payload JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_le_user_time ON learning_events(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_le_type ON learning_events(event_type, created_at DESC);

ALTER TABLE learning_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "le_own" ON learning_events 
  FOR ALL USING (auth.uid() = user_id);
```

---

## TASK 1.4 — Migracja SQL: rozszerzenie `profiles`
**Gdzie:** Supabase SQL Editor
**Czas:** 1 min

```sql
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS exam_date DATE,
  ADD COLUMN IF NOT EXISTS exam_readiness_score FLOAT DEFAULT 0,
  ADD COLUMN IF NOT EXISTS preferred_session_length INT DEFAULT 25,
  ADD COLUMN IF NOT EXISTS avg_session_hour FLOAT,
  ADD COLUMN IF NOT EXISTS learning_velocity FLOAT DEFAULT 1.0;
```

---

## TASK 1.5 — Plik: `retrievability.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet
**Referencje:** żadne dodatkowe

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/retrievability.ts

Ten plik oblicza retrievability (prawdopodobieństwo zapamiętania) dla pojedynczego pytania na podstawie parametrów FSRS.

Importuj z "ts-fsrs": fsrs, type Card, State.

Stwórz instancję schedulera: fsrs({ request_retention: 0.9, maximum_interval: 365 })

Export type RetrievabilityInput:
- stability: number
- difficulty_rating: number
- elapsed_days: number
- scheduled_days: number
- reps: number
- lapses: number
- state: string ("new" | "learning" | "review" | "relearning")
- next_review: string | null
- last_answered_at: string | null

Export function getRetrievability(input: RetrievabilityInput, now = new Date()): number
- Jeśli state === "new" albo brak last_answered_at → return 0
- Stwórz obiekt Card z inputu (mapuj state string na State enum)
- Wywołaj scheduler.get_retrievability(card, now) i zwróć wynik (fallback 0)

Dodaj helper function stateFromString(s: string): State — mapowanie stringów na enum State.

Każda funkcja ma JSDoc z polskim opisem.
```

---

## TASK 1.6 — Plik: `leechDetector.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/leechDetector.ts

Leech = pytanie, które student odpowiada źle ≥3 razy pod rząd.
Leech jest resetowany, gdy student odpowie poprawnie ≥2 razy pod rząd.

Export constants:
- LEECH_THRESHOLD = 3
- LEECH_RESET_STREAK = 2

Export function updateLeechStatus(
  wrongStreak: number,
  correctStreak: number,
  currentIsLeech: boolean,
  currentLeechCount: number
): { isLeech: boolean; leechCount: number }

Logika:
- Jeśli NIE jest leech i wrongStreak >= LEECH_THRESHOLD → staje się leechem, leechCount++
- Jeśli JEST leech i correctStreak >= LEECH_RESET_STREAK → przestaje być leechem (leechCount bez zmian)
- W każdym innym wypadku → bez zmian

JSDoc po polsku.
```

---

## TASK 1.7 — Plik: `confidenceCalibration.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/confidenceCalibration.ts

Mierzy kalibrację pewności siebie studenta.

Export type CalibrationData:
- na_pewno_correct: number (ile razy "na pewno" + poprawna odpowiedź)
- na_pewno_total: number (ile razy "na pewno" łącznie)
- nie_wiedzialem_correct: number
- nie_wiedzialem_total: number

Export function calibrationScore(data: CalibrationData): number
Zwraca wartość od -1 do 1:
- -1 = overconfident (student mówi "na pewno" ale myli się)
- 0 = dobrze skalibrowany
- +1 = underconfident (student mówi "nie wiedziałem" ale ma rację)

Formula:
  overconf = na_pewno_total > 0 ? 1 - (na_pewno_correct / na_pewno_total) : 0
  underconf = nie_wiedzialem_total > 0 ? (nie_wiedzialem_correct / nie_wiedzialem_total) : 0
  return underconf - overconf

JSDoc po polsku.
```

---

## TASK 1.8 — Rozszerzenie `submitAnswer.ts` o ANTARES tracking
**Gdzie:** Cursor Composer 2
**Model:** 🟡 Opus (dotyka wiele plików)
**Referencje:** `@submitAnswer.ts` `@leechDetector.ts` `@retrievability.ts`

**Prompt do Cursora:**

```
Rozszerz istniejący plik submitAnswer (znajdź go w features/session/) o tracking danych ANTARES. Nie usuwaj istniejącej logiki — dodaj do niej.

Po istniejącym FSRS update i session_answer insert, dodaj następujące kroki:

1. STREAK UPDATE:
   - Jeśli odpowiedź poprawna: correct_streak++ , wrong_streak = 0
   - Jeśli niepoprawna: wrong_streak++ , correct_streak = 0

2. LEECH DETECTION:
   - Zaimportuj updateLeechStatus z ../lib/antares/leechDetector
   - Wywołaj updateLeechStatus z aktualnymi streaks + isLeech + leechCount z user_question_progress
   - Update user_question_progress: correct_streak, wrong_streak, is_leech, leech_count

3. AVG TIME UPDATE:
   - Jeśli jest time_seconds w danych odpowiedzi:
     running average: new_avg = old_avg ? (old_avg * 0.7 + time_seconds * 0.3) : time_seconds
   - Update avg_time_seconds w user_question_progress

4. LAST RATING:
   - Zapisz FSRS rating (Again/Hard/Good/Easy) w last_rating

5. LEARNING EVENT LOG:
   - Insert do tabeli learning_events:
     event_type: "answer"
     payload: { question_id, is_correct, confidence, time_seconds, retrievability (oblicz z getRetrievability) }

6. LEECH EVENT (warunkowy):
   - Jeśli leech status się właśnie zmienił na true → dodatkowy insert do learning_events:
     event_type: "leech_hit"
     payload: { question_id, wrong_streak }

Wszystkie operacje bazodanowe powinny być w jednym try-catch. Logi ANTARES to "nice to have" — jeśli się nie powiodą, nie blokuj głównego flow (catch → console.error, nie throw).
```

---

## TASK 1.9 — Plik: `recalculateTopicMastery.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟡 Opus (złożona logika z wieloma queries)
**Referencje:** `@retrievability.ts`

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/recalculateTopicMastery.ts

Przelicza topic_mastery_cache po zakończonej sesji.

Import getRetrievability z ./retrievability
Import SupabaseClient z @supabase/supabase-js

Export async function recalculateTopicMastery(
  supabase: SupabaseClient,
  userId: string,
  affectedTopicIds: string[]
): Promise<void>

Dla każdego topicId z affectedTopicIds:

1. Pobierz total_questions z tabeli questions (count, where topic_id = topicId, is_active = true)

2. Pobierz user_question_progress rows dla tego topicu:
   - JOIN lub subquery: question_id IN (select id from questions where topic_id = topicId)

3. Oblicz:
   - seen = ile rows w progress
   - coverage = seen / totalQuestions
   - totalAnswered = sum times_answered
   - totalCorrect = sum times_correct
   - accuracy = totalCorrect / totalAnswered
   - avgRetrievability = średnia getRetrievability() po wszystkich seen pytaniach
   - masteryScore = coverage * 0.3 + accuracy * 0.3 + avgRetrievability * 0.4

4. Trend (last 7 days):
   - Pobierz session_answers z ostatnich 7 dni dla pytań z tego topicu
   - Oblicz accuracy_last_7d
   - Jeśli acc7d > accuracy + 0.05 → "improving"
   - Jeśli acc7d < accuracy - 0.05 → "declining"
   - Else → "stable"

5. Leech count = ile progress rows ma is_leech = true

6. Upsert do topic_mastery_cache (onConflict: user_id, topic_id)

Po przetworzeniu wszystkich topiców — przelicz weakness_rank:
- Pobierz wszystkie topic_mastery_cache dla userId, posortuj po mastery_score ASC
- Update weakness_rank = index + 1 dla każdego

Wrap w try-catch, loguj błędy ale nie blokuj.
JSDoc po polsku.
```

---

## TASK 1.10 — Rozszerzenie `completeSession.ts` o ANTARES hooks
**Gdzie:** Cursor Composer 2
**Model:** 🟡 Opus
**Referencje:** `@completeSession.ts` `@recalculateTopicMastery.ts`

**Prompt do Cursora:**

```
Rozszerz istniejący plik completeSession (znajdź go w features/session/) o ANTARES post-session processing.

Po istniejącej logice (update study_sessions, XP), dodaj:

1. ZBIERZ AFFECTED TOPICS:
   - Z session_answers tej sesji, pobierz unikalne topic_id (przez JOIN z questions)
   - To będą topicIds do przeliczenia

2. RECALCULATE TOPIC MASTERY:
   - Import recalculateTopicMastery z ../lib/antares/recalculateTopicMastery
   - Wywołaj recalculateTopicMastery(supabase, userId, affectedTopicIds)

3. LEARNING EVENT — SESSION END:
   - Insert do learning_events:
     event_type: "session_end"
     payload: { session_id, accuracy, duration_seconds, total_questions, correct_answers }

Cały blok ANTARES wrap w try-catch — nie blokuj głównego flow.
```

---

## ✅ CHECKPOINT FAZY 1

Po wykonaniu tasków 1.1-1.10:
- Baza danych ma nowe kolumny i tabele
- Każda odpowiedź trackuje streaki, leechy, czas, logi
- Po każdej sesji przeliczane jest topic mastery
- Cała logika ANTARES jest fire-and-forget (nie psuje istniejącego flow)

**Commit:**
```bash
git add -A && git commit -m "ANTARES Faza 1: fundament — data layer, leech detection, topic mastery cache" && git push
```

---

# ═══════════════════════════════════════
# FAZA 2 — PRIORITY ENGINE (dzień 3-4)
# ═══════════════════════════════════════

## TASK 2.1 — Plik: `urgencyScore.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/urgencyScore.ts

Oblicza urgency score (0..1) dla pytań, które student już widział (due reviews).

Export type UrgencyInput:
- retrievability: number (0..1)
- topicMasteryScore: number (0..1)
- isLeech: boolean
- difficulty: "latwe" | "srednie" | "trudne"
- daysSinceLastReview: number
- wrongStreak: number

Export function calculateDueUrgency(input: UrgencyInput): number

Formula:
1. retrievabilityUrgency = 1 - retrievability (im niższy R, tym pilniejsze)
2. weaknessBoost = (1 - topicMasteryScore) * 0.3 (słaby topic → boost)
3. leechFactor = isLeech ? 0.7 : 1.0 (leechy lekko depriorytetyzowane — nie zasypujemy studenta)
4. overdueFactor = min(1.5, 1.0 + daysSinceLastReview * 0.02) (im dłużej overdue, tym pilniejsze)
5. raw = (retrievabilityUrgency + weaknessBoost) * leechFactor * overdueFactor
6. return clamp(raw, 0, 1)

JSDoc po polsku.
```

---

## TASK 2.2 — Plik: `newQuestionPriority.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/newQuestionPriority.ts

Oblicza priority score (0..1) dla nowych pytań (unseen).

Export function calculateNewQuestionPriority(input: {
  topicMasteryScore: number,
  topicCoverageRatio: number,
  questionDifficulty: string,      // "latwe" | "srednie" | "trudne"
  studentAccuracyLast20: number    // accuracy w ostatnich 20 pytaniach
}): number

Formula:
1. coverageUrgency = 1 - topicCoverageRatio (topic z niskim coverage → priorytet na eksplorację)
2. difficultyFit:
   - diffMap = { latwe: 0.3, srednie: 0.6, trudne: 0.9 }
   - targetDiff = diffMap[questionDifficulty] ?? 0.6
   - difficultyFit = 1 - abs(studentAccuracyLast20 - targetDiff)
3. weaknessBoost = (1 - topicMasteryScore) * 0.4
4. return coverageUrgency * 0.4 + difficultyFit * 0.3 + weaknessBoost * 0.3

JSDoc po polsku.
```

---

## TASK 2.3 — Plik: `sessionComposer.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟡 Opus (najważniejszy plik ANTARES — złożona logika)
**Referencje:** `@urgencyScore.ts` `@newQuestionPriority.ts`

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/sessionComposer.ts

To jest serce ANTARES — buduje optymalną sesję z pytań.

Export types:

RankedQuestion = {
  questionId: string
  topicId: string
  score: number
  isLeech: boolean
  difficulty: string
  retrievability?: number
}

SessionComposerInput = {
  userId: string
  count: number                   // ile pytań w sesji (np. 25)
  subjectId?: string
  topicId?: string
  dueQuestions: RankedQuestion[]  // posortowane po urgency DESC
  unseenQuestions: RankedQuestion[] // posortowane po priority DESC
  leechQuestions: RankedQuestion[]
  topicMastery: Map<string, number>
  accuracyLast20: number
  dailyGoal: number
  examDate: Date | null
}

ComposedSession = {
  questionIds: string[]
  composition: { dueReviews: number; newQuestions: number; leeches: number }
  metadata: {
    avgTopicMastery: number
    estimatedDuration: number
    difficultyDistribution: { easy: number; medium: number; hard: number }
  }
}

Export function composeSession(input: SessionComposerInput): ComposedSession

Algorytm:

KROK 1 — Dynamiczna proporcja due/new:
- dueRatio = dueCount / (totalPool + 1)
- Exam pressure: jeśli examDate !== null:
  - < 14 dni do egzaminu → dueRatio = min(0.95, dueRatio + 0.2)
  - < 30 dni → dueRatio = min(0.90, dueRatio + 0.1)
- Clamp dueRatio do [0.1, 0.95]
- nDue = round(count × dueRatio), nNew = count - nDue
- nLeech = min(3, leechQuestions.length)

KROK 2 — Selekcja:
- takeDue = dueQuestions.slice(0, nDue)
- Jeśli są leechy: weź max 3 leechy (te, które NIE są już w takeDue), zamień ostatnie due na leechy
- takeNew = unseenQuestions.slice(0, nNew)
- Jeśli łącznie za mało → dobierz z drugiej puli

KROK 3 — Interleaving (export osobno jako interleaveByTopic):
- Nie dawaj 2 pytań z tego samego topicu pod rząd
- Round-robin po topicach
- Fallback: jeśli nie da się uniknąć — pozwól na powtórkę

KROK 4 — Difficulty curve (export osobno jako applyDifficultyCurve):
- Warm-up (pierwsze 20%): preferuj łatwe
- Core (środkowe 60%): mieszane, nacisk na trudne
- Cool-down (ostatnie 20%): łatwiejsze (pozytywne zakończenie)
- Jeśli <= 5 pytań: pomiń krzywą

Oblicz metadata:
- avgTopicMastery: średnia z topicMastery values dla topiców w sesji
- estimatedDuration: count * 15 (sekundy, estimate)
- difficultyDistribution: policz easy/medium/hard w finalnej liście

JSDoc po polsku dla każdej funkcji.
```

---

## TASK 2.4 — Podpięcie SessionComposer do startSession
**Gdzie:** Cursor Composer 2
**Model:** 🟡 Opus (integracja z istniejącym kodem)
**Referencje:** `@startSession.ts` (lub jak się nazywa plik startujący sesję) `@sessionComposer.ts` `@urgencyScore.ts` `@newQuestionPriority.ts` `@retrievability.ts`

**Prompt do Cursora:**

```
Znajdź plik, który startuje sesję nauki (prawdopodobnie startSession.ts albo useSessionStudyFlow.ts — szukaj gdzie jest mode "inteligentna" i obecny hardcoded mix 60/40 due/unseen, lub funkcja mixNaukaQuestionIds).

Zamień obecną logikę doboru pytań na ANTARES SessionComposer. Zachowaj inne tryby (powtórka, nowe, etc.) bez zmian — zmieniamy TYLKO tryb "inteligentna" / "nauka".

Nowa logika dla trybu inteligentna:

1. POBIERZ DUE QUESTIONS:
   - Z user_question_progress WHERE user_id = userId AND next_review <= NOW()
   - Filtruj po subjectId/topicId jeśli podane
   - Dla każdego: oblicz retrievability (getRetrievability), pobierz topicMastery z topic_mastery_cache
   - Oblicz urgency score (calculateDueUrgency)
   - Posortuj po urgency DESC

2. POBIERZ UNSEEN QUESTIONS:
   - Questions, które NIE mają wpisu w user_question_progress dla tego usera
   - Filtruj po subjectId/topicId
   - Oblicz priority (calculateNewQuestionPriority)
   - Posortuj po priority DESC

3. POBIERZ LEECHY:
   - Z user_question_progress WHERE is_leech = true
   - To podzbiór due, ale traktuj osobno

4. ACCURACY LAST 20:
   - Z session_answers, ostatnie 20 odpowiedzi usera, oblicz accuracy

5. COMPOSE:
   - Wywołaj composeSession z tymi danymi
   - Zwróć questionIds z ComposedSession

Jeśli SessionComposer zwróci pustą sesję (brak pytań) — fallback na obecną logikę.
```

---

## ✅ CHECKPOINT FAZY 2

Po tasków 2.1-2.4:
- Sesja "inteligentna" używa ANTARES zamiast hardcoded 60/40
- Pytania są rankowane po urgency/priority
- Sesja ma interleaving i difficulty curve
- Leechy są wmiksowane (max 3)

**Commit:**
```bash
git add -A && git commit -m "ANTARES Faza 2: Priority Engine + SessionComposer — dynamiczny dobór pytań" && git push
```

---

# ═══════════════════════════════════════
# FAZA 3 — FEEDBACK LAYER (dzień 5)
# ═══════════════════════════════════════

## TASK 3.1 — Plik: `examReadiness.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/examReadiness.ts

Oblicza exam readiness score — "prawdopodobieństwo zdania egzaminu".

Export type TopicKnowledgeState (potrzebne do inputu):
  topicId, subjectId, topicName: string
  totalQuestions, seenQuestions: number
  coverageRatio, accuracy, avgRetrievability, masteryScore: number
  weaknessRank: number
  trend: "improving" | "stable" | "declining"
  questionsLast7d: number
  accuracyLast7d: number | null
  leechCount: number

Export type ExamReadinessInput:
  topicStates: TopicKnowledgeState[]
  examDate: Date | null
  questionsAnsweredTotal: number
  daysActive: number

Export function calculateExamReadiness(input): object z:
  score: number (0..100)
  verdict: string — "Zdasz z marszu" (>=85) / "Dobrze rokuje" (>=70) / "W połowie drogi" (>=50) / "Dużo do nadrobienia" (<50) / "Brak danych" (0 topics)
  weakestTopics: string[] — top 3 najsłabsze topicId
  estimatedReadyDate: Date | null — linear extrapolation: remaining questions / velocity per day
  dailyRecommendation: number — ile pytań dziennie żeby zdążyć (clamp 10-100, default 25)

Formula na score:
  avgMastery = weighted average mastery (wagi = totalQuestions per topic)
  coveragePenalty = avgCoverage < 0.5 ? (avgCoverage / 0.5) : 1.0
  score = round(avgMastery * coveragePenalty * 100)

JSDoc po polsku.
```

---

## TASK 3.2 — Plik: `sessionInsights.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/sessionInsights.ts

Generuje post-session insights.

Export type SessionInsights:
  accuracy: number
  avgTimeSeconds: number
  fastestQuestion: { id: string; time: number } | null
  slowestQuestion: { id: string; time: number } | null
  topicAccuracy: Map<string, { correct: number; total: number; accuracy: number }>
  leechesHit: string[]
  retrievabilityGain: number
  masteryDelta: Map<string, number>
  nextSessionFocus: string | null
  fatigueWarning: string | null
  calibrationTip: string | null

Export type SessionAnswerData:
  questionId: string
  topicId: string
  isCorrect: boolean
  confidence: string
  timeSeconds: number
  retrievabilityBefore: number
  retrievabilityAfter: number

Export function generateSessionInsights(
  answers: SessionAnswerData[],
  calibration: CalibrationData,
  masteryBefore: Map<string, number>,
  masteryAfter: Map<string, number>
): SessionInsights

Logika:
- accuracy = correct / total
- avgTimeSeconds = avg of timeSeconds
- fastest/slowest = min/max by timeSeconds
- topicAccuracy = group by topicId, count correct/total
- leechesHit = filtruj answers z questionId których isLeech stało się true (przekaż jako param)
- retrievabilityGain = avg(retrievabilityAfter) - avg(retrievabilityBefore)
- masteryDelta = map(topicId → masteryAfter - masteryBefore)
- nextSessionFocus: topic z najniższą accuracy (jeśli < 60%): "Skup się na: {topicName} ({accuracy}%)"
- fatigueWarning: null (będzie osobno w midSessionAdapter)
- calibrationTip: jeśli calibrationScore < -0.3 → "Wydajesz się pewny, ale {pct}% 'na pewno' było błędnych"; jeśli > 0.3 → "Nie doceniasz się — {pct}% odpowiedzi 'nie wiedziałem' było poprawnych"

Import calibrationScore z ./confidenceCalibration

JSDoc po polsku.
```

---

## TASK 3.3 — Rozszerzenie `completeSession.ts` o insights + readiness
**Gdzie:** Cursor Composer 2
**Model:** 🟡 Opus
**Referencje:** `@completeSession.ts` `@sessionInsights.ts` `@examReadiness.ts` `@confidenceCalibration.ts`

**Prompt do Cursora:**

```
Rozszerz completeSession.ts (ten, który już rozszerzyliśmy w Fazie 1) o:

1. GENERATE SESSION INSIGHTS:
   - Po recalculateTopicMastery, zbierz dane o odpowiedziach z tej sesji (session_answers + user_question_progress)
   - Oblicz CalibrationData (z session_answers, zlicz na_pewno/nie_wiedzialem × correct/incorrect)
   - Porównaj masteryBefore i masteryAfter (topic_mastery_cache sprzed i po recalculate)
   - Wywołaj generateSessionInsights
   - Zapisz insights jako JSON w study_sessions (dodaj kolumnę jeśli nie istnieje — albo zapisz jako osobny learning_event typu "session_insights")

2. UPDATE EXAM READINESS:
   - Pobierz wszystkie topic_mastery_cache dla usera → jako TopicKnowledgeState[]
   - Pobierz examDate, questionsAnsweredTotal, daysActive z profilu
   - Wywołaj calculateExamReadiness
   - Update profiles SET exam_readiness_score = score

Zwróć insights w response completeSession (żeby UI mógł je wyświetlić).
```

---

## TASK 3.4 — SQL: kolumna na insights w study_sessions (opcjonalne)
**Gdzie:** Supabase SQL Editor

```sql
-- Opcjonalnie: kolumna na insights w study_sessions
ALTER TABLE study_sessions
  ADD COLUMN IF NOT EXISTS antares_insights JSONB;
```

---

## ✅ CHECKPOINT FAZY 3

Po taskach 3.1-3.4:
- Po każdej sesji generowane są bogate insights
- Exam readiness score jest aktualizowany w profilu
- Dane gotowe do wyświetlenia w UI (radar chart, insights panel, readiness widget)

**Commit:**
```bash
git add -A && git commit -m "ANTARES Faza 3: Feedback Layer — exam readiness, session insights, confidence calibration" && git push
```

---

# ═══════════════════════════════════════
# FAZA 4 — MID-SESSION ADAPTATION (dzień 6)
# ═══════════════════════════════════════

## TASK 4.1 — Plik: `midSessionAdapter.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/midSessionAdapter.ts

Adaptuje sesję w czasie rzeczywistym na podstawie wyników studenta.

Export type SessionState:
  answeredSoFar: { isCorrect: boolean; confidence: string; timeSeconds: number }[]
  remainingQuestions: RankedQuestion[] (import z sessionComposer)

--- ADAPTIVE DIFFICULTY ---

Export function adaptRemainingQuestions(state: SessionState): RankedQuestion[]

Logika:
- Weź last 5 odpowiedzi. Jeśli < 5 → return remaining bez zmian.
- recentAccuracy = accuracy z last 5
- Flow zone (0.7 - 0.85): nie ruszaj
- Za trudno (< 0.5): pytania z difficulty "trudne" dostaną flagę _needsEasierSwap = true
- Za łatwo (> 0.9): pytania z difficulty "latwe" dostaną flagę _needsHarderSwap = true

--- FATIGUE DETECTION ---

Export function detectFatigue(answers: SessionState["answeredSoFar"]): { isFatigued: boolean; suggestion: string | null }

Logika:
- Jeśli < 15 odpowiedzi → nie fatigued
- Porównaj first 10 vs last 10:
  accuracyDrop = accFirst - accLast
  timeIncrease = avgTimeLast / avgTimeFirst
- Jeśli accuracyDrop > 0.2 LUB timeIncrease > 1.5 → fatigued
  suggestion: "Twoja skuteczność spada — rozważ przerwę. Lepiej 2 krótkie sesje niż 1 długa."

JSDoc po polsku.
```

---

## TASK 4.2 — Podpięcie mid-session adaptation do session flow
**Gdzie:** Cursor Composer 2
**Model:** 🟡 Opus
**Referencje:** `@midSessionAdapter.ts` `@useSessionStudyFlow` (lub hook zarządzający sesją)

**Prompt do Cursora:**

```
Znajdź hook/komponent zarządzający flow sesji nauki (prawdopodobnie useSessionStudyFlow.ts lub SessionStudyView.tsx).

Podepnij ANTARES mid-session adaptation:

1. Po KAŻDEJ odpowiedzi (tam gdzie teraz jest FSRS update):
   - Wywołaj adaptRemainingQuestions z aktualnym SessionState
   - Jeśli są pytania z _needsEasierSwap lub _needsHarderSwap:
     - Spróbuj zamienić je na pytania o odpowiedniej trudności z puli (jeśli dostępna)
     - Jeśli brak zamienników → zostaw jak jest
   - Wywołaj detectFatigue
   - Jeśli isFatigued → ustaw stan (np. showFatigueWarning = true, fatigueMessage = suggestion)

2. W KOMPONENCIE sesji (SessionStudyView lub equivalent):
   - Jeśli showFatigueWarning === true → pokaż toast/banner z fatigueMessage
   - Toast powinien się pojawić raz (nie na każde pytanie po wykryciu fatigue)
   - Student może go zamknąć i kontynuować

Nie psuj istniejącej logiki nawigacji pytań. Adaptation jest non-blocking.
```

---

## ✅ CHECKPOINT FAZY 4

Po taskach 4.1-4.2:
- Sesja dynamicznie dostosowuje trudność w oparciu o wyniki
- Fatigue detection ostrzega studenta, gdy skuteczność spada

**Commit:**
```bash
git add -A && git commit -m "ANTARES Faza 4: Mid-Session Adaptation — adaptive difficulty + fatigue detection" && git push
```

---

# ═══════════════════════════════════════
# FAZA 5 — POLISH & EXTRAS (dzień 7)
# ═══════════════════════════════════════

## TASK 5.1 — Temporal patterns: avg_session_hour
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet
**Referencje:** `@completeSession.ts`

**Prompt do Cursora:**

```
W completeSession.ts, po sekcji ANTARES, dodaj update avg_session_hour w profiles:

1. Weź aktualną godzinę sesji (hour of day, np. 14.5 = 14:30)
2. Pobierz obecne avg_session_hour z profiles
3. Oblicz running average: new_avg = old ? old * 0.8 + currentHour * 0.2 : currentHour
4. Update profiles SET avg_session_hour = new_avg

To daje nam temporal pattern — wiemy, kiedy student się uczy najchętniej.
```

---

## TASK 5.2 — Learning velocity tracking
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet
**Referencje:** `@completeSession.ts`

**Prompt do Cursora:**

```
W completeSession.ts, dodaj obliczanie learning_velocity:

1. Pobierz z learning_events ile eventów typu "answer" user miał w ostatnich 7 dniach (count)
2. Pobierz ile miał 7-14 dni temu (count)
3. velocity = thisWeek / max(lastWeek, 1)
   - > 1.0 = student przyspiesza
   - = 1.0 = stabilne tempo
   - < 1.0 = zwalnia
4. Update profiles SET learning_velocity = velocity
```

---

## TASK 5.3 — Exam date picker w profilu
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Znajdź komponent profilu/ustawień użytkownika (prawdopodobnie w features/profile/ lub features/settings/).

Dodaj pole "Data egzaminu" (exam_date):
- Date picker component (użyj natywnego input type="date" albo Radix UI DatePicker jeśli jest dostępny)
- Label: "Kiedy masz egzamin?"
- Opcjonalne — student może zostawić puste
- Po wybraniu daty → update profiles SET exam_date = selected_date
- Wyświetl pod pickerem: "Do egzaminu: X dni" (jeśli data jest w przyszłości)

Styluj zgodnie z design systemem: bg #002A27, gold #C9A84C, sage #367368, fonty DM Sans.
```

---

## TASK 5.4 — Barrel export: `features/session/lib/antares/index.ts`
**Gdzie:** Cursor Composer 2
**Model:** 🟢 Sonnet

**Prompt do Cursora:**

```
Stwórz plik: features/session/lib/antares/index.ts

Barrel export — re-exportuj wszystko z plików ANTARES:

export * from './retrievability'
export * from './leechDetector'
export * from './confidenceCalibration'
export * from './urgencyScore'
export * from './newQuestionPriority'
export * from './sessionComposer'
export * from './examReadiness'
export * from './sessionInsights'
export * from './midSessionAdapter'
export * from './recalculateTopicMastery'
```

---

## ✅ CHECKPOINT FAZY 5

**Final commit:**
```bash
git add -A && git commit -m "ANTARES Faza 5: Polish — temporal patterns, velocity, exam date, barrel exports" && git push
```

---

# ═══════════════════════════════════════
# OPCJONALNA FAZA 6 — UI (po Fazie 5)
# ═══════════════════════════════════════

Te taski dotyczą UI i zależą od tego, jak daleko jest reszta komponentów. Możesz je robić kiedy chcesz.

## TASK 6.1 — Post-session insights panel
Wyświetl SessionInsights po zakończeniu sesji: accuracy, topic breakdown, leechy, calibration tip, next session focus.

## TASK 6.2 — Radar chart (topic mastery)
Recharts RadarChart z topic mastery scores. Dane z topic_mastery_cache.

## TASK 6.3 — Exam readiness widget na dashboardzie
Duży numerek (0-100), verdict, 3 najsłabsze topiki, daily recommendation.

## TASK 6.4 — Trend arrows na liście topiców
Ikonki ↑ / → / ↓ przy każdym topiku w liście (z trend field).

## TASK 6.5 — Leech review mode
Oddzielny tryb sesji: "Powtórz leechy" — bierze tylko pytania z is_leech = true.

---

# PODSUMOWANIE

| Faza | Taski | Czas | Co daje |
|------|-------|------|---------|
| 1 — Fundament | 1.1-1.10 | 1-2 dni | Data layer, leech detection, topic mastery cache |
| 2 — Priority Engine | 2.1-2.4 | 1-2 dni | Dynamiczny dobór pytań, interleaving, difficulty curve |
| 3 — Feedback | 3.1-3.4 | 1 dzień | Exam readiness, session insights, calibration |
| 4 — Mid-Session | 4.1-4.2 | 1 dzień | Adaptive difficulty, fatigue detection |
| 5 — Polish | 5.1-5.4 | 0.5 dnia | Temporal patterns, velocity, exam date, exports |
| 6 — UI (opcja) | 6.1-6.5 | 2-3 dni | Wizualizacja danych ANTARES |

**Łącznie core (Fazy 1-5): ~5-7 dni roboczych**
**Z UI (Faza 6): +2-3 dni**
