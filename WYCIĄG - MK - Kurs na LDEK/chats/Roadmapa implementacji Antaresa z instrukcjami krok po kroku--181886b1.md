# Roadmapa implementacji Antaresa z instrukcjami krok po kroku

## Human

Tu napisałes program impemetnacji antaresa do aplikacji. Bardzo mi się podoba. Chciałbym, byś wygenerował mi na tej podstawie całą roadmpaę wraz z konkretnymi instrukcjami, co mam zrobić. Ja chcę robić jak najmniej - nie bede ingerował w twoje pomysły:) potrzebujemy promptów step by step do cursora, jeśli są potrzebne takie - to do SQL Supabase; po prostu mnie przeprowadź za rączkę i każ to wjebać.

* pytanie kontrolne - taski, które rozpsizesz beda jasne, skzola tokenów w cursorze na opusa, raczej najlepiej dać composera 2 fast i patrzec jak odjebie robotę, nie?

[attachment: ANTARES-design-document.md]

## Assistant

_[Claude used view]_

_[Claude used view]_

_[Claude used view]_

Dobra Miłosz, przeczytałem całość. Dokument jest naprawdę solidny — architektura jest czysta, warstwy mają sens, i co najważniejsze, nie powtarza błędów Valkyrii (żadnych monolitów, feature-folder structure, cache zamiast runtime agregatów).

Co do pytania kontrolnego: **Composer 2 z szybkim modelem (Sonnet) jest idealny na atomowe taski** — jeden plik, jedna funkcja, jasny scope. Ale dla tasków, które wymagają zrozumienia kontekstu wielu plików naraz (np. "rozszerz submitAnswer.ts o leech detection i learning_events logging, korzystając z typów z questionState.ts i leechDetector.ts"), lepiej dać **Opusa** albo przynajmniej Sonnet z dobrze opisanym kontekstem (`@file` references). Zasada: **im więcej plików musi ogarnąć, tym mądrzejszy model**. Poniżej oznaczam przy każdym tasku, co polecam.

Generuję Ci teraz pełną roadmapę jako dokument — z konkretnymi SQL-ami do wklejenia w Supabase i promptami do Cursora, krok po kroku.

_[Claude used view]_

**Claude created `ANTARES-implementation-roadmap.md`**

```markdown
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

```

**Claude shared: ANTARES-implementation-roadmap.md**

_[Artifact: ANTARES-implementation-roadmap]_

Masz pełną roadmapę — 24 taski, każdy z gotowym SQL-em lub promptem do Cursora, copy-paste i jedziemy.

Kilka kluczowych rzeczy:

**SQL-e (taski 1.1-1.4, 3.4)** — wklejasz dosłownie w Supabase SQL Editor, Run, gotowe. Zero myślenia.

**Prompts do Cursora** — każdy jest atomowy (jeden plik = jeden prompt), z dokładnym opisem typów, formul, i logiki. Cursor nie musi zgadywać. Dodawaj `@file` referencje które podaję przy każdym tasku — to daje Composerowi kontekst bez marnowania tokenów.

**Co do modeli**: oznaczyłem przy każdym tasku 🟢 Sonnet albo 🟡 Opus. Reguła: jeśli task to "stwórz nowy plik z opisaną logiką" → Sonnet śmiga. Jeśli task to "rozszerz istniejący plik, czytając 3 inne pliki jako kontekst" → Opus, bo musi zrozumieć relacje między plikami. W praktyce ~70% tasków to Sonnet, więc tokenów nie przepalisz.

**Kolejność jest ważna** — Faza 1 musi być przed 2 (bo SessionComposer potrzebuje topic_mastery_cache), Faza 2 przed 3 (bo insights korzystają z danych z composera), itd. W ramach fazy taski też idą po kolei (np. 1.5 retrievability.ts musi istnieć przed 1.8 submitAnswer rozszerzenie).

## Human

wykonałem wszystkie kroki do 5.4 wlacznie. Feedback:
Co się udało zrobić
Sesja nauki (ANTARES mid-session)
* Po każdej odpowiedzi w trybie inteligentna: `adaptRemainingQuestions` → zamiany trudności w „ogonie” sesji (`applyDifficultySwapsToRemaining` + `replaceQuestionsFromIndex`), bez blokowania nawigacji.
* `detectFatigue` + jednorazowy baner ze wskazówką (ref + zamknięcie), komunikaty po polsku, styl zgodny z UI.
Zamknięcie sesji (`completeSession`)
* Średnia godziny (`avg_session_hour`): EMA `0.8 / 0.2` przy zakończeniu sesji.
* Learning velocity: stosunek liczby zdarzeń `answer` z ostatnich 7 dni do okresu 7–14 dni wstecz, zapis w `profiles.learning_velocity`.
* Migracje SQL w repo (`avg_session_hour`, `learning_velocity`).
Ustawienia
* Sekcja „Kiedy masz egzamin?”: `input type="date"`, opcjonalnie, zapis `exam_date`, pod spodem „Do egzaminu: X dni” dla przyszłych dat, „Usuń datę”, design system.
ANTARES barrel
* `features/session/lib/antares/index.ts` z re-exportami wskazanych modułów.
Git
* Commit i push na `main` z podanym komunikatem (wraz z wcześniejszymi zmianami w tym commicie).
Czego się nie udało / ograniczenia
* Migracje na bazie — pliki SQL są w repozytorium, ale nie mam potwierdzenia, że zostały uruchomione w Supabase (produkcja / staging). Bez `ALTER` kolumny mogą nie istnieć.
* Testy automatyczne — nie było dedykowanego zestawu testów pod nowe metryki ani pod UI ustawień; `tsc` przechodził, ale brak pełnego pokrycia e2e/unit.
* Barrel `@/features/session/lib/antares` — plik jest, ale nie refaktorowałem istniejących importów w projekcie na skrót z `index.ts` (opcjonalna kosmetyka).
Co rekomenduję
1. Na Supabase — jednorazowo wykonać migracje (`avg_session_hour`, `learning_velocity`, ewentualnie `exam_date` jeśli baza starsza niż `complete-session-insights`).
2. Weryfikacja ręczna — jedna pełna sesja inteligentna + zamknięcie + sprawdzenie w `profiles` wartości `avg_session_hour`, `learning_velocity`, `exam_date`.
3. Produkcyjnie — rozważyć logowanie / alert przy błędzie zapisu metryk (teraz często tylko `console.error`, żeby nie psuć UX).
4. Importy — stopniowo przełączać `import { … } from "@/features/session/lib/antares"` tam, gdzie importuje się wiele symboli z ANTARES.
5. Dokumentacja — krótka notatka dla zespołu (np. w wewnętrznym wiki): co znaczy `learning_velocity`, jak liczone są okna 7 dni, po co `avg_session_hour`.

## Assistant

Świetna robota, Miłosz — core ANTARES jest w repo. Przejdźmy przez Twoje punkty:

**Migracje SQL** — to jest jedyna rzecz, która Cię blokuje przed testowaniem. Wklej to teraz w Supabase SQL Editor:

```sql
-- Jeśli jeszcze nie odpalałeś migracji z Fazy 1 (taski 1.1-1.4), odpal je najpierw.
-- Poniżej tylko te z Fazy 5, które mogły nie trafić na bazę:

ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS avg_session_hour FLOAT,
  ADD COLUMN IF NOT EXISTS learning_velocity FLOAT DEFAULT 1.0;

-- Jeśli exam_date też nie istnieje:
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS exam_date DATE;
```

`IF NOT EXISTS` sprawia, że możesz to odpalić wielokrotnie bez ryzyka — jeśli kolumna już jest, nic się nie stanie.

**Co do reszty rekomendacji** — zgadzam się ze wszystkimi, ale ustalmy priorytety:

1. **Migracje** → zrób teraz, 30 sekund w SQL Editor
2. **Weryfikacja ręczna** → jedna sesja inteligentna, zamknij, sprawdź w Supabase Table Editor czy `profiles` ma wartości w `avg_session_hour` i `learning_velocity`
3. **Barrel imports** → kosmetyka, rób stopniowo przy okazji, nie warto robić osobnego commita
4. **Logowanie błędów** → dopiero jak pójdziesz na produkcję z prawdziwymi userami, teraz `console.error` jest OK
5. **Dokumentacja** → zrobię Ci to jak będziesz chciał, powiedz kiedy

Chcesz teraz wchodzić w **Fazę 6 (UI)** — insights panel, radar chart, readiness widget? Czy najpierw przetestujesz core ręcznie?

## Human

To teraz jeszcze mój feedback, wymysl jak to zalatwic i jak to wymusic:
Klikając ostatnią opinie (wiedziałem nie wiedziałem) przy ostatnim pytaniu nie ma wyników, test się restartuje, w sensie wyniki mega długo się ładują, dopierojak się abortuje kolejny tekst to one wychodzą. W dashboardziej dopiero się odświeżą jak się chamsko odświeży strone

* wracam do przedmiotu. -pokazuje 0. dopiero na pulpicie pokazuje zaktualizowane. trzeba naprawic

* Nie mogę powtórzyć błędnych, nie klika sie

* przycisk zresetuj sesję dla userów, którzy chca wyzerować postep w danym przedmiocie/temacie
* podsumowanie się ŁADUJE 10 sekund. ono ma być dynamiczne, w tej samej sekundzie

wklejam row mojego profilu z profile z sql supabase: jako JSON
[{"idx":1,"id":"2c747bc7-6ce7-431f-a690-71dcf90fe9a6","display_name":"Miłosz Krysiak","avatar_initials":null,"current_year":2,"current_track":"stomatologia","current_product":"knnp","daily_goal":25,"xp":275,"current_streak":2,"longest_streak":2,"last_active_date":"2026-04-09","rank_tier":"praktykant","notifications_reviews":true,"notifications_weekly":false,"theme":"dark","stripe_customer_id":null,"subscription_status":"inactive","subscription_ends_at":null,"created_at":"2026-04-08 21:48:20.768334+00","updated_at":"2026-04-08 21:49:57.774+00","exam_date":null,"exam_readiness_score":0,"preferred_session_length":25,"avg_session_hour":20.3170555555556,"learning_velocity":20}]


Podsumowując: moduł testowy musi byc cukiereczkiem, nie może być lagów, musi być mega responsywny, ładować się od razu, tam userzy spedza najwiecej czasu

## Assistant

OK, widzę dokładnie co się dzieje. Masz jeden mega-problem (completeSession blokuje UI) i kilka pomniejszych bugów. Rozpiszę Ci to jako gotowe taski do odpalenia.

Ale najpierw — **learning_velocity = 20** to bug. Powinno być ~1.0 (ratio), a masz raw count. Naprawimy to w taskach poniżej.

Zacznijmy od diagnozy architektury problemu: completeSession robi teraz sekwencyjnie: update session → XP → recalculateTopicMastery (N queries per topic!) → insights → examReadiness → velocity → avg_hour. Każdy krok to roundtrip do Supabase. Przy 10 topiców to łatwo 20+ queries — stąd 10 sekund.

**Strategia naprawy: rozdzielamy na FAST PATH (instant) + BACKGROUND (fire-and-forget).**

---

## TASK FIX-1 — completeSession: fast path + background split
**Model:** 🟡 Opus
**To jest najważniejszy fix — rozwiązuje lag podsumowania**

**Prompt do Cursora:**

Referencje: `@completeSession.ts` `@recalculateTopicMastery.ts` `@sessionInsights.ts` `@examReadiness.ts`

```
KRYTYCZNY FIX WYDAJNOŚCI — completeSession jest za wolny (10s), blokuje UI.

Rozdziel completeSession na dwie fazy:

=== FAZA FAST (synchroniczna, <200ms) ===
To jest to, co MUSI się wykonać zanim zwrócimy response:
1. Update study_sessions (status = 'completed', end_time, etc.)
2. Oblicz BASIC stats z danych, które JUŻ MAMY w pamięci (nie z bazy!):
   - accuracy = correct_count / total z session_answers które już mamy
   - totalQuestions, correctAnswers — z lokalnego stanu
   - duration — end_time - start_time
3. Update XP w profiles (to jest szybkie, jeden UPDATE)
4. ZWRÓĆ RESPONSE od razu z tymi basic stats

=== FAZA BACKGROUND (fire-and-forget, po response) ===
Użyj Promise (NIE await — odpal i zapomnij, niech się wykonuje po zwróceniu response):

Promise.resolve().then(async () => {
  try {
    // Wszystko co jest ciężkie:
    await recalculateTopicMastery(supabase, userId, affectedTopicIds);
    // session insights (generateSessionInsights) 
    // exam readiness (calculateExamReadiness)
    // avg_session_hour update
    // learning_velocity update
    // learning_event "session_end"
    // antares_insights save to study_sessions
  } catch (err) {
    console.error("[ANTARES background]", err);
  }
});

Kluczowe: response do klienta MUSI wyjść PRZED ciężkimi obliczeniami.
Jeśli completeSession jest Server Action lub API route — zwróć response, a background niech leci.
Jeśli to jest w upsert-owej logice — przenieś ciężkie rzeczy za return statement.

NIE USUWAJ żadnej logiki ANTARES — tylko przenieś ją za response.
```

---

## TASK FIX-2 — Podsumowanie: optimistic rendering z client-side data
**Model:** 🟡 Opus
**Referencje:** `@useSessionStudyFlow` (lub hook sesji) + komponent podsumowania sesji

```
FIX: Podsumowanie sesji musi renderować się NATYCHMIAST z danych klienckich.

Znajdź komponent podsumowania sesji (SessionSummary / PostSessionView / cokolwiek renderuje wyniki po zakończeniu sesji).

OBECNY PROBLEM: Komponent czeka na response z completeSession (serwer) zanim cokolwiek pokaże.

NOWA LOGIKA:

1. Hook sesji (useSessionStudyFlow lub equivalent) MUSI trzymać w stanie lokalnym:
   - answers: tablica { questionId, isCorrect, confidence, timeSeconds, topicId }[]
   - startTime: Date

2. Gdy student klika ostatnią opinię:
   a) NATYCHMIAST oblicz stats na kliencie:
      const totalQuestions = answers.length
      const correctAnswers = answers.filter(a => a.isCorrect).length
      const accuracy = correctAnswers / totalQuestions
      const duration = Math.round((Date.now() - startTime) / 1000)
      const topicBreakdown = groupBy answers po topicId, oblicz accuracy per topic
   
   b) NATYCHMIAST przełącz widok na podsumowanie z tymi danymi (setState)
   
   c) W TLE wywołaj completeSession (fire-and-forget z perspektywy UI):
      completeSession(...).catch(err => console.error(err))
      NIE czekaj na response — UI już pokazuje wyniki

3. Komponent podsumowania MUSI akceptować dane jako props/state, NIE fetchować ich z serwera.

4. Upewnij się, że przejście do podsumowania NIE MOŻE się zrestartować / wrócić do pytań.
   Stan sesji po kliknięciu ostatniej opinii = "completed", i żadna logika nie może go cofnąć.
   Sprawdź czy nie ma race condition — np. callback z completeSession resetujący stan.

WAŻNE: Szukaj DOKŁADNIE tego buga — prawdopodobnie jest coś takiego:
- Student klika opinię → odpala się submitAnswer → odpala się completeSession
- completeSession trwa 10 sekund
- W tym czasie coś resetuje stan sesji (np. useEffect, router, albo callback)
- Dopiero abort/refresh przywraca wyniki

Znajdź ten race condition i napraw go. Kluczowe pytanie: co dokładnie resetuje stan sesji zanim wyniki się załadują?
```

---

## TASK FIX-3 — Revalidation: odświeżanie danych po sesji
**Model:** 🟢 Sonnet
**Referencje:** komponent dashboardu + komponent widoku przedmiotu

```
FIX: Po zakończeniu sesji, dashboard i widok przedmiotu pokazują stale dane (0, stare wartości). User musi ręcznie odświeżyć stronę.

Znajdź:
1. Dashboard/Pulpit — komponent wyświetlający statystyki usera
2. Widok przedmiotu — komponent wyświetlający postęp w przedmiocie (ten co pokazuje 0)

NAPRAW:

Opcja A (jeśli używamy React Query / TanStack Query):
- Po zakończeniu sesji (w uchwytach "wróć do pulpitu" / "wróć do przedmiotu"):
  queryClient.invalidateQueries({ queryKey: ["dashboard"] })
  queryClient.invalidateQueries({ queryKey: ["subject", subjectId] })
  queryClient.invalidateQueries({ queryKey: ["user-stats"] })
  // invaliduj WSZYSTKIE klucze związane z danymi usera

Opcja B (jeśli NIE używamy React Query):
- W hooku/store dashboardu: dodaj refetch function
- Przy nawigacji z podsumowania do dashboardu → wywołaj refetch
- Użyj router events albo useEffect z zależnością od pathname

Opcja C (jeśli Server Components / Next.js App Router):
- Po zakończeniu sesji: revalidatePath("/dashboard")
- revalidatePath("/subjects/[subjectId]")
- Albo: router.refresh() przy nawigacji powrotnej

Najważniejsze: kiedy user klika "Wróć do pulpitu" albo "Wróć do przedmiotu" po sesji, dane MUSZĄ się odświeżyć. Nie mogą być cachowane z przed-sesji.
```

---

## TASK FIX-4 — "Powtórz błędne" nie działa
**Model:** 🟡 Opus
**Referencje:** komponent podsumowania sesji + startSession

```
BUG: Przycisk "Powtórz błędne" na ekranie podsumowania sesji nie reaguje na kliknięcie.

Debuguj:

1. Znajdź przycisk "Powtórz błędne" w kodzie (szukaj "błędn", "wrong", "incorrect", "retry")
2. Sprawdź:
   a) Czy ma onClick handler? Jeśli nie — dodaj
   b) Czy onClick jest async i czeka na coś co się nie kończy? (np. await na completeSession)
   c) Czy przycisk jest disabled warunkowo? (np. disabled={isLoading} — a isLoading nigdy nie wraca na false bo completeSession wisi)
   d) Czy jest pointer-events-none gdzieś w CSS/className?
   e) Czy jest overlay/loading spinner który blokuje kliknięcie?

Najprawdopodobniej problem: przycisk jest disabled={isLoading} albo jest pod loading overlay, a isLoading jest true bo czeka na completeSession (który trwa 10 sekund).

FIX: 
- Przycisk "Powtórz błędne" NIE powinien zależeć od loadingu completeSession
- Powinien brać listę wrongQuestionIds z lokalnego stanu (answers.filter(a => !a.isCorrect).map(a => a.questionId))
- Na kliknięcie: startSession z tymi konkretnymi questionIds (tryb "powtórka błędnych" / custom)
- Jeśli nie ma takiego trybu — stwórz go: startSession akceptuje opcjonalny param questionIds: string[], jeśli podany — użyj tych pytań zamiast losowania
```

---

## TASK FIX-5 — Reset progress w przedmiocie
**Model:** 🟢 Sonnet

**Najpierw SQL — Supabase SQL Editor:**

```sql
-- RPC function do resetowania postępu w przedmiocie
CREATE OR REPLACE FUNCTION reset_subject_progress(
  p_user_id UUID,
  p_subject_id TEXT
) RETURNS void AS $$
BEGIN
  -- Usuń progress pytań z tego przedmiotu
  DELETE FROM user_question_progress
  WHERE user_id = p_user_id
    AND question_id IN (
      SELECT q.id FROM questions q
      JOIN topics t ON q.topic_id = t.id
      WHERE t.subject_id = p_subject_id
    );

  -- Usuń topic mastery cache dla topiców z tego przedmiotu
  DELETE FROM topic_mastery_cache
  WHERE user_id = p_user_id
    AND topic_id IN (
      SELECT id FROM topics WHERE subject_id = p_subject_id
    );

  -- Opcjonalnie: log eventu
  INSERT INTO learning_events (user_id, event_type, payload)
  VALUES (p_user_id, 'progress_reset', jsonb_build_object('subject_id', p_subject_id));
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

**Potem Cursor prompt:**

```
Dodaj przycisk "Zresetuj postęp" w widoku przedmiotu.

1. Lokalizacja: w ustawieniach przedmiotu albo na dole listy topiców — gdziekolwiek jest sensownie, ale NIE jako prominentny przycisk (żeby user nie kliknął przypadkiem)

2. UX flow:
   - Kliknięcie → modal potwierdzenia:
     Tytuł: "Zresetuj postęp"
     Treść: "Czy na pewno chcesz wyzerować cały postęp w {subjectName}? Ta operacja jest nieodwracalna — usunięte zostaną wszystkie odpowiedzi, streaki i mastery."
     Przyciski: "Anuluj" (secondary) + "Zresetuj" (destructive, czerwony)
   - Po potwierdzeniu: supabase.rpc('reset_subject_progress', { p_user_id: userId, p_subject_id: subjectId })
   - Po sukcesie: toast "Postęp wyzerowany", refetch danych przedmiotu
   - Loading state na przycisku "Zresetuj" podczas operacji

3. Styl: przycisk outline/ghost z ikoną Trash2 z lucide-react, text-red-400 hover. Design system: bg #002A27, DM Sans.

4. Analogicznie: jeśli chcesz reset per topic — to samo ale z topic_id zamiast subject_id (opcjonalnie, na później).
```

---

## TASK FIX-6 — learning_velocity bug fix
**Model:** 🟢 Sonnet
**Referencje:** `@completeSession.ts`

```
BUG: learning_velocity w profiles jest 20 zamiast ~1.0. 

Problem: velocity jest liczona jako raw count zamiast ratio, albo dzielona przez 0/1 niepoprawnie.

Znajdź w completeSession.ts sekcję gdzie obliczane jest learning_velocity.

Poprawna logika:
1. thisWeekCount = COUNT z learning_events WHERE event_type = 'answer' AND user_id = userId AND created_at >= NOW() - INTERVAL '7 days'
2. lastWeekCount = COUNT z learning_events WHERE event_type = 'answer' AND user_id = userId AND created_at >= NOW() - INTERVAL '14 days' AND created_at < NOW() - INTERVAL '7 days'
3. velocity = lastWeekCount > 0 ? thisWeekCount / lastWeekCount : 1.0
4. Clamp: velocity = Math.min(5.0, Math.max(0.1, velocity)) — żeby nie było absurdalnych wartości

Upewnij się, że:
- Dzielisz przez lastWeekCount, NIE przez max(lastWeekCount, 1) jeśli lastWeek = 0 → default 1.0
- Wynik to RATIO (np. 1.2 = 20% więcej niż tydzień temu), NIE raw count
- Jeśli brak danych z ostatnich 14 dni → velocity = 1.0 (neutralne)

Update profiles SET learning_velocity = obliczona_wartość

Napraw też aktualną wartość — dodaj na końcu:
Jednorazowy fix nie jest potrzebny w kodzie — Miłosz odpalił SQL ręcznie.
```

**SQL do naprawy aktualnej wartości — Supabase SQL Editor:**

```sql
-- Fix: wyzeruj błędną velocity
UPDATE profiles 
SET learning_velocity = 1.0 
WHERE id = '2c747bc7-6ce7-431f-a690-71dcf90fe9a6';
```

---

**Kolejność robienia:**

1. **FIX-6** (30s, SQL) — napraw velocity w bazie
2. **FIX-1** (Cursor, Opus) — split completeSession na fast+background → **to rozwiązuje 80% problemów**
3. **FIX-2** (Cursor, Opus) — optimistic rendering podsumowania
4. **FIX-4** (Cursor, Opus) — "Powtórz błędne"
5. **FIX-3** (Cursor, Sonnet) — revalidation
6. **FIX-5** (SQL + Cursor) — reset progress

FIX-1 i FIX-2 razem powinny sprawić, że podsumowanie pojawia się w <200ms. Reszta to UX polish. Leć po kolei i dawaj znać jak idzie.

## Human

Kiedy chcę uruchomić powtórz błędne: Nie udało się uruchomić sesji
Nieprawidłowe parametry sesji.
system nadal nie daje pytań randomowo, tylko po kolei - zgodnie z tym co jest katalogowo. Musi wybierać losowo z danego działu i odhaczać w pamięci co zostało zrobione. jest fajny etap, ekran (generowanie podsumowania) - ale też trwa. z czego to wynika?
-musimy dodać przycisk wstecz na górnym panelu pasujący kompozycyjnie z resztą layoutu
* musimy odblokować osce
* klikam resetuj: nieprawidłowe dane
* kolor tła: #002A27
* kolor paska bocznego i górnego: #051615
* Kolor pól: #0a2322

dodatkowo wrzucam screena, sam zobacz jak to wygląda xd
daj takie taski żeby opus w cursorze się spisał

[attachment: Zrzut ekranu 2026-04-9 o 23.24.46.png]

## Assistant

Widzę screena — kolory są za jasne, karty nie mają głębi, ogólnie daleko od premium dark vibe. Plus masz kilka bugów do ubicia. Rozpiszę Ci to jako konkretne taski na Opusa — każdy z pełnym kontekstem, żeby Composer miał z czego robić.

---

## TASK A — Kolory i visual fix (CAŁY APP)
**Model:** 🟡 Opus
**Referencje:** `@globals.css` `@tailwind.config.ts` `@layout.tsx`

```
PILNA NAPRAWA KOLORÓW — cała aplikacja ma złe odcienie. Popraw design tokens GLOBALNIE:

1. W tailwind.config.ts i/lub globals.css, znajdź i zamień WSZYSTKIE definicje kolorów tła na:

   --background / bg-background: #002A27        ← główne tło contentu
   --sidebar / bg-sidebar: #051615              ← sidebar (lewy panel) i topbar (górny pasek)
   --card / bg-card: #0a2322                    ← karty, panele, boxy, inputy, wszelkie "podniesione" elementy
   --card-hover: #0d2b2a                        ← hover state kart
   --border: #163b39                            ← obramowania kart i dividerów

   Akcenty (te powinny być OK, ale sprawdź):
   --gold / primary: #C9A84C
   --sage / secondary: #367368
   --text-primary: #E8E0D0                      ← główny tekst (ciepła biel)
   --text-secondary: #8B9E8B                    ← drugorzędny tekst (przygaszony sage)
   --text-muted: #5a7a6a                        ← placeholdery, etykiety

2. Przeszukaj CAŁY PROJEKT i zamień wszelkie hardcoded kolory:
   - Szukaj: bg-[#, bg-emerald, bg-green, bg-teal, bg-slate, bg-gray, bg-zinc, bg-neutral, bg-stone
   - Wszystkie tła kart/paneli → bg-card
   - Wszystkie tła sidebara/topbara → bg-sidebar
   - Wszystkie tła stron → bg-background
   - border-[# → border-border

3. Karty statystyk (OPANOWANIE PRZEDMIOTU, PYTANIA ROZWIĄZANE, etc.) muszą mieć:
   - bg-card (#0a2322)
   - border border-border (#163b39)  
   - rounded-xl
   - Żadnego bg-gradient — flat, ciemne, eleganckie

4. Sidebar (lewy panel z ikonami): bg-sidebar (#051615), na całą wysokość
5. Topbar (górny pasek z breadcrumb i search): bg-sidebar (#051615)
6. Sekcja "Rozpocznij naukę" — karta "Inteligentna sesja": bg-card (#0a2322), border-gold/20 żeby się wyróżniała
7. Karty "Szybki przegląd" i "Katalog pytań": bg-card
8. Karty tematów na dole: bg-card

Nie zmieniaj logiki — tylko kolory i visual styling. Sprawdź KAŻDY komponent w features/ i components/.
```

---

## TASK B — Przycisk wstecz w topbarze
**Model:** 🟢 Sonnet
**Referencje:** `@Topbar` lub `@Header` lub `@layout.tsx` — komponent górnego paska

```
Dodaj przycisk "Wstecz" (Back) w lewej części topbara.

1. Lokalizacja: topbar, po lewej stronie, przed breadcrumb
2. Ikona: ChevronLeft z lucide-react, rozmiar 20px
3. Zachowanie: router.back() (z next/navigation useRouter)
4. Styl:
   - Przycisk ghost/icon-only
   - text-text-secondary hover:text-text-primary
   - transition-colors
   - rounded-lg p-1.5
   - NIE pokazuj go na głównym dashboardzie (/) — tylko gdy jest nawigacja wstecz (sprawdź window.history.length > 1 lub pathname !== "/")
5. Powinien wizualnie pasować do reszty topbara (bg-sidebar, ten sam sizing co ikony po prawej)

Font: DM Sans. Ikony: monoline Lucide, consistent z resztą.
```

---

## TASK C — "Powtórz błędne" — fix "Nieprawidłowe parametry sesji"
**Model:** 🟡 Opus
**Referencje:** `@startSession` `@useSessionStudyFlow` + komponent podsumowania sesji

```
BUG: Kliknięcie "Powtórz błędne" po sesji daje error "Nieprawidłowe parametry sesji".

DIAGNOZA — przejdź krok po kroku:

1. Znajdź przycisk "Powtórz błędne" w kodzie podsumowania sesji
2. Sprawdź jakie parametry przekazuje do startSession
3. Znajdź w startSession walidację, która rzuca "Nieprawidłowe parametry sesji" — jaki warunek failuje?

Prawdopodobne przyczyny:
a) startSession nie obsługuje trybu "powtórka błędnych" / nie akceptuje listy questionIds
b) Parametry mają złą strukturę (np. brak subjectId, topicId, albo mode jest undefined)
c) questionIds jest puste (bo nie zostały zebrane z sesji)

FIX:

1. W hooku sesji (useSessionStudyFlow lub equivalent) — po zakończeniu sesji, zapisz do stanu:
   wrongQuestionIds = answers.filter(a => !a.isCorrect).map(a => a.questionId)

2. W startSession — dodaj obsługę trybu z explicit questionIds:
   Jeśli parametr questionIds jest podany i niepusty:
   - Pomiń cały algorytm doboru pytań (ANTARES, losowanie, etc.)
   - Użyj DOKŁADNIE tych questionIds
   - Ustaw mode na "powtorka_blednych" lub cokolwiek pasuje do istniejących mode'ów
   - Resztę walidacji (subjectId etc.) weź z pierwszego pytania w liście (query do questions po id)

3. Przycisk "Powtórz błędne" → wywołaj startSession z { questionIds: wrongQuestionIds }
   - Jeśli wrongQuestionIds jest puste → przycisk powinien być disabled z tooltipem "Brak błędnych odpowiedzi"

4. Upewnij się, że walidacja w startSession NIE blokuje tego trybu — dodaj osobną ścieżkę walidacji dla questionIds mode.
```

---

## TASK D — Pytania idą po kolei zamiast losowo
**Model:** 🟡 Opus
**Referencje:** `@startSession` `@sessionComposer.ts`

```
BUG: Pytania w sesji są podawane w kolejności katalogowej (po ID/indeksie), zamiast losowo.

DIAGNOZA:
1. W startSession (tryb inteligentna) — SessionComposer zwraca questionIds
2. SessionComposer robi interleaveByTopic + applyDifficultyCurve — ale te algorytmy mogą zachowywać oryginalną kolejność jeśli jest tylko 1 topic

3. Sprawdź: jeśli student wybiera sesję z JEDNEGO tematu (topicId podany):
   - interleaveByTopic jest no-op (bo jest tylko 1 topic w mapie)
   - applyDifficultyCurve sortuje po difficulty, ale w ramach tej samej difficulty zachowuje kolejność z bazy

FIX:
1. W sessionComposer.ts — po skompletowaniu listy pytań, PRZED interleaving i difficulty curve, dodaj shuffle w ramach bloków:

   // Shuffle due questions o podobnym urgency (żeby nie były zawsze w tej samej kolejności)
   function shuffleWithinPriorityBands(questions: RankedQuestion[]): RankedQuestion[] {
     // Fisher-Yates shuffle, ale zachowaj relatywne grupy (top 30%, mid 40%, bottom 30%)
     // Albo prościej: dodaj mały random noise do score przed sortowaniem
     return questions.map(q => ({
       ...q,
       score: q.score + (Math.random() * 0.05) // ±5% noise
     })).sort((a, b) => b.score - a.score);
   }

2. W interleaveByTopic — gdy jest tylko 1 topic, zrób Fisher-Yates shuffle całej listy (zamiast return as-is)

3. W applyDifficultyCurve — w ramach bloków warmup/core/cooldown, shuffle pytania o tej samej difficulty

4. DODAJ FALLBACK: jeśli SessionComposer z jakiegoś powodu nie jest użyty (tryb szybki przegląd, albo inne tryby):
   - Znajdź gdzie pytania są pobierane z bazy
   - Dodaj .order('random()') do Supabase query, LUB Fisher-Yates shuffle po pobraniu

Upewnij się, że ŻADEN tryb sesji nie daje pytań w kolejności katalogowej.
```

---

## TASK E — Ekran "Generowanie podsumowania" — za wolno
**Model:** 🟡 Opus
**Referencje:** `@completeSession` `@useSessionStudyFlow` + komponent podsumowania

```
BUG: Po ostatniej odpowiedzi jest ekran "Generowanie podsumowania..." który trwa kilka sekund. Podsumowanie musi pojawić się NATYCHMIAST.

ARCHITEKTURA DOCELOWA:

1. Hook sesji MUSI trzymać w stanie lokalnym tablicę odpowiedzi:
   sessionAnswers: { questionId: string, topicId: string, isCorrect: boolean, confidence: string, timeSeconds: number }[]
   
   Każda odpowiedź jest pushowana do tej tablicy w momencie submitAnswer.

2. Gdy student klika ostatnią opinię (ostatnie pytanie w sesji):
   
   KROK 1 (INSTANT, 0ms):
   - Z sessionAnswers oblicz na KLIENCIE:
     totalQuestions = sessionAnswers.length
     correctAnswers = sessionAnswers.filter(a => a.isCorrect).length  
     accuracy = correctAnswers / totalQuestions
     duration = Math.round((Date.now() - sessionStartTime) / 1000)
     topicBreakdown = Object.groupBy po topicId → { correct, total, accuracy }
     wrongQuestionIds = sessionAnswers.filter(a => !a.isCorrect).map(a => a.questionId)
   
   - NATYCHMIAST przełącz stan na "completed" i renderuj podsumowanie z tymi danymi
   - ŻADNEGO loading spinnera, ŻADNEGO ekranu "Generowanie..."

   KROK 2 (BACKGROUND, fire-and-forget):
   - Odpal completeSession w tle:
     completeSession(...).then(serverInsights => {
       // Opcjonalnie: wzbogać podsumowanie o dane z serwera (ANTARES insights, exam readiness)
       // Ale TYLKO jako update istniejącego widoku, nie jako nowy loading
     }).catch(console.error)

3. USUŃ ekran "Generowanie podsumowania" / loading state między ostatnim pytaniem a podsumowaniem.
   Stan sesji przechodzi: "answering" → "completed" (natychmiast, bez pośredniego "loading").

4. RACE CONDITION FIX:
   Sprawdź czy nie ma czegoś co resetuje stan sesji w trakcie loading:
   - useEffect z zależnością od session data
   - Router redirect
   - Callback z completeSession który nadpisuje stan
   
   Stan "completed" musi być FINAL — nic go nie może cofnąć do "idle" ani "answering".

WAŻNE: Skasuj komponent/stan "Generowanie podsumowania". Nie chowaj go, nie skracaj — USUŃ. Podsumowanie renderuje się z danych klienckich, instant.
```

---

## TASK F — Odblokowanie OSCE
**Model:** 🟢 Sonnet

```
Znajdź w kodzie gdzie OSCE jest zablokowane/wyłączone.

Szukaj:
- "osce" (case insensitive) w całym projekcie
- "coming soon", "wkrótce", "disabled", "locked" w kontekście menu/nawigacji
- W sidebarze — ikona/link OSCE prawdopodobnie ma disabled state albo jest ukryta

Odblokuj:
- Usuń disabled/locked state
- Link powinien prowadzić do odpowiedniej strony (/osce lub equivalent)
- Jeśli strona OSCE nie istnieje — stwórz placeholder:
  app/(protected)/osce/page.tsx z prostym layoutem:
  Nagłówek "OSCE" 
  Tekst "Moduł OSCE w przygotowaniu"
  Styl consistent z resztą (bg-background, text-text-primary, DM Sans)

Upewnij się, że OSCE jest widoczne i klikalne w sidebarze.
```

---

## TASK G — "Resetuj postęp" — fix "Nieprawidłowe dane"
**Model:** 🟡 Opus
**Referencje:** komponent z przyciskiem "Resetuj" + Supabase RPC

```
BUG: Kliknięcie "Resetuj postęp" daje error "Nieprawidłowe dane".

DIAGNOZA:
1. Znajdź przycisk "Resetuj" i jego onClick handler
2. Sprawdź co jest wysyłane do Supabase — jakie parametry?
3. Sprawdź czy RPC function reset_subject_progress istnieje w Supabase (możliwe, że migracja SQL nie została odpalona)
4. Sprawdź czy parametry się zgadzają:
   - p_user_id musi być UUID (nie string "undefined")
   - p_subject_id musi być poprawnym subject ID z tabeli subjects

Prawdopodobne przyczyny:
a) RPC function nie istnieje na bazie → trzeba odpalić SQL z TASK FIX-5
b) userId jest undefined (auth nie jest poprawnie przekazane)
c) subjectId jest null/undefined (nie jest pobierane z kontekstu strony)
d) Walidacja client-side rzuca error zanim dotrze do Supabase

FIX:
1. Upewnij się, że onClick handler pobiera userId z auth (supabase.auth.getUser() albo z kontekstu sesji)
2. Upewnij się, że subjectId jest pobierany z parametrów strony / propsów / route params
3. Dodaj console.log PRZED wywołaniem RPC: console.log("Reset params:", { userId, subjectId })
4. Jeśli RPC nie istnieje — handler powinien ZAMIAST rpc() zrobić:
   - DELETE FROM user_question_progress WHERE user_id = userId AND question_id IN (SELECT id FROM questions WHERE topic_id IN (SELECT id FROM topics WHERE subject_id = subjectId))
   - DELETE FROM topic_mastery_cache WHERE user_id = userId AND topic_id IN (SELECT id FROM topics WHERE subject_id = subjectId)
   - Jako dwa osobne supabase.from().delete() calls
5. Po sukcesie: invaliduj/refetchuj dane przedmiotu
6. Error handling: jeśli się nie uda → toast z "Nie udało się zresetować postępu. Spróbuj ponownie." (nie techniczny error)
```

---

**Kolejność:**

1. **TASK A** (kolory) — rób PIERWSZY, bo zmienia cały look
2. **TASK E** (instant podsumowanie) — najważniejszy UX fix
3. **TASK C** (powtórz błędne) + **TASK D** (losowa kolejność)
4. **TASK G** (reset fix)
5. **TASK B** (back button) + **TASK F** (OSCE)

Każdy task to jeden prompt do Cursora. Commit po każdym. Leć!

## Human

Napisz checklistę do Cursora sprawdzającą, czy na pewno zostały prawidłowo zrealizowane założenia antaresa

## Assistant

Lecę — robię plik checklisty, który wkleisz do Cursora jako jeden prompt audytowy.

**Claude created `ANTARES-verification-checklist.md`**

```markdown
# ANTARES — Checklista weryfikacyjna
## Prompt audytowy do Cursora

---

Poniżej jest jeden wielki prompt. Wklej go do Cursor Composer (Opus), dodaj referencje do WSZYSTKICH plików ANTARES:

```
@features/session/lib/antares/index.ts
@features/session/lib/antares/retrievability.ts
@features/session/lib/antares/leechDetector.ts
@features/session/lib/antares/confidenceCalibration.ts
@features/session/lib/antares/urgencyScore.ts
@features/session/lib/antares/newQuestionPriority.ts
@features/session/lib/antares/sessionComposer.ts
@features/session/lib/antares/examReadiness.ts
@features/session/lib/antares/sessionInsights.ts
@features/session/lib/antares/midSessionAdapter.ts
@features/session/lib/antares/recalculateTopicMastery.ts
```

Plus pliki integracyjne:
```
@startSession (lub jak się nazywa)
@submitAnswer (lub jak się nazywa)
@completeSession (lub jak się nazywa)
@useSessionStudyFlow (lub hook sesji)
```

---

## PROMPT DO WKLEJENIA:

```
Przeprowadź PEŁNY AUDYT implementacji silnika ANTARES. Dla KAŻDEGO punktu poniżej:
- Sprawdź czy kod istnieje i jest poprawny
- Jeśli jest OK → napisz ✅ i krótko co znalazłeś
- Jeśli jest BUG lub BRAK → napisz ❌, opisz problem, i NAPRAW GO od razu
- Jeśli jest częściowo → napisz ⚠️, opisz co brakuje, i NAPRAW

NIE pytaj mnie o nic — sam znajdź pliki, sam napraw. Po audycie pokaż podsumowanie: ile ✅, ile ❌, ile ⚠️.

---

### L1: DATA LAYER

1. TABELA user_question_progress — czy ma kolumny:
   - correct_streak (INT DEFAULT 0)
   - wrong_streak (INT DEFAULT 0)
   - is_leech (BOOLEAN DEFAULT false)
   - leech_count (INT DEFAULT 0)
   - avg_time_seconds (FLOAT)
   - last_rating (TEXT)
   Sprawdź: czy gdziekolwiek w kodzie te kolumny są ODCZYTYWANE i ZAPISYWANE (nie tylko zdefiniowane)

2. TABELA topic_mastery_cache — czy istnieje typ/interface odpowiadający jej kolumnom:
   - user_id, topic_id
   - total_questions, seen_questions, coverage_ratio
   - total_answers, correct_answers, accuracy
   - avg_retrievability, mastery_score, weakness_rank
   - questions_last_7d, accuracy_last_7d, trend
   - leech_count, calculated_at
   Sprawdź: czy jest UPSERT do tej tabeli i czy jest SELECT z niej

3. TABELA learning_events — czy jest INSERT do niej z event_type:
   - "answer" (po każdej odpowiedzi)
   - "session_end" (po zakończeniu sesji)
   - "leech_hit" (gdy pytanie staje się leechem)
   Sprawdź: czy payload zawiera wymagane pola (question_id, is_correct, confidence, time_seconds, retrievability dla "answer")

4. TABELA profiles — czy ma i UŻYWA kolumny:
   - exam_date (DATE)
   - exam_readiness_score (FLOAT)
   - preferred_session_length (INT)
   - avg_session_hour (FLOAT)
   - learning_velocity (FLOAT)

---

### L2: FSRS CORE

5. retrievability.ts:
   - Czy importuje z "ts-fsrs" poprawnie?
   - Czy getRetrievability zwraca 0 dla state "new" lub brak last_answered_at?
   - Czy mapuje state string → State enum poprawnie? (learning, review, relearning, new)
   - Czy tworzy obiekt Card z WSZYSTKIMI wymaganymi polami ts-fsrs?
   - Czy scheduler ma request_retention: 0.9?

6. confidenceCalibration.ts:
   - Czy calibrationScore zwraca zakres -1..1?
   - Czy formula to: underconf - overconf?
   - Czy overconf = 1 - (na_pewno_correct / na_pewno_total)?
   - Czy obsługuje dzielenie przez 0 (total === 0)?

---

### L3: KNOWLEDGE STATE MODEL

7. leechDetector.ts:
   - LEECH_THRESHOLD === 3?
   - LEECH_RESET_STREAK === 2?
   - Czy updateLeechStatus:
     a) Oznacza leech gdy wrongStreak >= 3 I NIE jest jeszcze leechem?
     b) Resetuje leech gdy correctStreak >= 2 I JEST leechem?
     c) Inkrementuje leechCount TYLKO przy nowym oznaczeniu (nie przy każdym wrongStreak)?
     d) NIE dekrementuje leechCount przy resecie?

---

### L4: PRIORITY ENGINE

8. urgencyScore.ts:
   - Czy calculateDueUrgency zwraca zakres 0..1 (clamp)?
   - Czy retrievabilityUrgency = 1 - retrievability? (im niższy R, tym pilniejsze)
   - Czy weaknessBoost = (1 - topicMasteryScore) * 0.3?
   - Czy leechFactor = 0.7 dla leechów (depriorytetyzacja, NIE boost)?
   - Czy overdueFactor jest capped na 1.5?

9. newQuestionPriority.ts:
   - Czy coverageUrgency = 1 - topicCoverageRatio?
   - Czy difficultyFit używa mapy { latwe: 0.3, srednie: 0.6, trudne: 0.9 }?
   - Czy wagi to: coverage 0.4, difficultyFit 0.3, weakness 0.3?

---

### L5: SESSION COMPOSER

10. sessionComposer.ts — composeSession:
    - Czy dynamiczna proporcja due/new jest obliczana (NIE hardcoded 60/40)?
    - Czy exam pressure modyfikuje dueRatio? (<14 dni → +0.2, <30 dni → +0.1)
    - Czy dueRatio jest clampowany do [0.1, 0.95]?
    - Czy max 3 leechy per sesja?
    - Czy leechy zabierają sloty z due (nie dodają nowych)?

11. interleaveByTopic:
    - Czy zapobiega 2 pytaniom z tego samego topiku pod rząd?
    - Czy ma fallback gdy uniknięcie powtórki jest niemożliwe?
    - Czy SHUFFLUJE pytania gdy jest tylko 1 topic? (żeby nie szły po kolei)

12. applyDifficultyCurve:
    - Czy warmup = 20% (łatwe na początek)?
    - Czy core = 60% (nacisk na trudne)?
    - Czy cooldown = 20% (łatwe na koniec)?
    - Czy pomija krzywą dla <= 5 pytań?

---

### L5b: MID-SESSION ADAPTATION

13. midSessionAdapter.ts — adaptRemainingQuestions:
    - Czy wymaga minimum 5 odpowiedzi zanim zacznie adaptować?
    - Czy flow zone (70-85%) → brak zmian?
    - Czy < 50% → flaguje trudne do zamiany na łatwiejsze?
    - Czy > 90% → flaguje łatwe do zamiany na trudniejsze?

14. detectFatigue:
    - Czy wymaga minimum 15 odpowiedzi?
    - Czy porównuje first 10 vs last 10?
    - Czy accuracy drop > 0.2 LUB time increase > 1.5 → fatigued?
    - Czy suggestion jest po POLSKU?

---

### L6: FEEDBACK LAYER

15. examReadiness.ts:
    - Czy score = round(avgMastery * coveragePenalty * 100)?
    - Czy avgMastery jest WAŻONA liczbą pytań per topic (nie prosta średnia)?
    - Czy coveragePenalty = avgCoverage / 0.5 gdy coverage < 50%?
    - Czy verdict ma 4 progi: >=85 / >=70 / >=50 / <50?
    - Czy dailyRecommendation jest clampowane do [10, 100]?
    - Czy weakestTopics to top 3 najsłabsze?

16. sessionInsights.ts:
    - Czy generuje:
      a) accuracy, avgTimeSeconds?
      b) fastest/slowest question?
      c) topicAccuracy breakdown?
      d) leechesHit lista?
      e) retrievabilityGain?
      f) masteryDelta per topic?
      g) nextSessionFocus (topic z accuracy < 60%)?
      h) calibrationTip (overconfident/underconfident)?

---

### INTEGRACJA: submitAnswer

17. Czy submitAnswer po odpowiedzi:
    a) Aktualizuje correct_streak / wrong_streak w user_question_progress?
    b) Wywołuje updateLeechStatus i zapisuje is_leech, leech_count?
    c) Oblicza avg_time_seconds (running average: old * 0.7 + new * 0.3)?
    d) Zapisuje last_rating (FSRS rating)?
    e) Insertuje learning_event typu "answer" z payloadem?
    f) Insertuje learning_event "leech_hit" gdy pytanie WŁAŚNIE stało się leechem?
    g) Cały blok ANTARES jest w try-catch i NIE blokuje głównego flow?

---

### INTEGRACJA: startSession (tryb inteligentna)

18. Czy tryb "inteligentna" / "nauka":
    a) Pobiera due questions (next_review <= NOW)?
    b) Oblicza retrievability per pytanie?
    c) Pobiera topic mastery z topic_mastery_cache?
    d) Oblicza urgency score per due question?
    e) Pobiera unseen questions (brak wpisu w user_question_progress)?
    f) Oblicza priority score per unseen question?
    g) Pobiera leechy osobno (is_leech = true)?
    h) Oblicza accuracyLast20 (z session_answers, ostatnie 20)?
    i) Wywołuje composeSession z tymi danymi?
    j) Ma fallback na starą logikę jeśli composeSession zwróci pustą sesję?

19. Czy pytania są LOSOWE (nie po kolei katalogowej)?
    - Sprawdź: czy gdziekolwiek jest .order("id") lub brak shuffle
    - Musi być: random noise na score LUB Fisher-Yates shuffle w ramach grup LUB .order('random()') w query

---

### INTEGRACJA: completeSession

20. Czy completeSession:
    a) Zbiera affected topicIds z sesji?
    b) Wywołuje recalculateTopicMastery?
    c) Generuje SessionInsights?
    d) Oblicza ExamReadiness i updatuje profiles.exam_readiness_score?
    e) Oblicza avg_session_hour (EMA 0.8/0.2)?
    f) Oblicza learning_velocity (ratio thisWeek/lastWeek, NIE raw count)?
    g) Insertuje learning_event "session_end"?

21. Czy completeSession jest SZYBKI?
    a) Czy response do klienta wychodzi PRZED ciężkimi obliczeniami (topic mastery, insights, readiness)?
    b) Czy ciężkie obliczenia są w fire-and-forget Promise (nie await)?
    c) Jeśli NIE → NAPRAW: podziel na fast path (basic stats + XP) + background (ANTARES)

---

### INTEGRACJA: mid-session (useSessionStudyFlow lub equivalent)

22. Czy po każdej odpowiedzi w trakcie sesji:
    a) Wywołuje adaptRemainingQuestions?
    b) Realizuje zamiany trudności (_needsEasierSwap / _needsHarderSwap)?
    c) Wywołuje detectFatigue?
    d) Pokazuje jednorazowy baner fatigue (nie na każde pytanie)?

---

### INTEGRACJA: UI podsumowania

23. Czy podsumowanie sesji:
    a) Renderuje się NATYCHMIAST z danych klienckich (nie czeka na server response)?
    b) NIE ma ekranu "Generowanie podsumowania" / loading spinnera?
    c) Wyświetla: accuracy, total/correct, duration?
    d) Wyświetla topic breakdown?
    e) Ma przycisk "Powtórz błędne" który DZIAŁA (nie daje error)?
    f) Przycisk "Powtórz błędne" jest disabled gdy brak błędnych?

---

### recalculateTopicMastery

24. Czy recalculateTopicMastery:
    a) Dla każdego topicId oblicza: coverage, accuracy, avgRetrievability?
    b) masteryScore = coverage * 0.3 + accuracy * 0.3 + avgRetrievability * 0.4?
    c) Trend: improving (acc7d > accuracy + 0.05), declining (acc7d < accuracy - 0.05), stable?
    d) Upsert do topic_mastery_cache (onConflict: user_id, topic_id)?
    e) Przelicza weakness_rank (1 = najsłabszy)?
    f) Jest w try-catch (nie blokuje flow)?

---

### BARREL EXPORT

25. index.ts:
    - Czy re-exportuje WSZYSTKIE moduły ANTARES?
    - Czy żaden import w projekcie nie importuje bezpośrednio z pliku (np. from "./retrievability") zamiast z index?
    - (opcjonalne — jeśli bezpośrednie importy istnieją, to OK, ale zanotuj)

---

### EDGE CASES

26. Czy system obsługuje:
    a) Studenta z 0 odpowiedziami (nowy user) → composeSession powinien dać same unseen
    b) Studenta z 100% accuracy → powinien dostawać trudniejsze pytania
    c) Topic z 0 pytaniami → nie powinien crashować mastery calc
    d) Sesję z 1 pytaniem → nie powinien crashować difficulty curve ani fatigue
    e) Brak exam_date (null) → exam readiness powinien działać bez exam pressure
    f) Wszystkie pytania seen (brak unseen) → sesja powinna składać się z samych due
    g) Brak due pytań (wszystko fresh) → sesja powinna składać się z samych unseen

---

## FORMAT ODPOWIEDZI:

Po sprawdzeniu wszystkich 26 punktów (z podpunktami), pokaż:

### PODSUMOWANIE
- ✅ OK: X punktów
- ⚠️ Częściowe: Y punktów  
- ❌ Brak/Bug: Z punktów

### NAPRAWIONE W TYM AUDYCIE:
- Lista zmian które zrobiłeś

### WYMAGA RĘCZNEJ INTERWENCJI:
- Lista rzeczy które wymagają SQL migracji lub decyzji produktowej
```

---

Koniec promptu do wklejenia.

```

**Claude shared: ANTARES-verification-checklist.md**

_[Artifact: ANTARES-verification-checklist]_

26 punktów, 80+ podpunktów — jeden prompt do Cursora na Opusie. Wklej go do Composera, dodaj `@file` referencje do wszystkich plików ANTARES + plików integracyjnych (startSession, submitAnswer, completeSession, hook sesji), i odpal. Opus przejdzie punkt po punkcie, oznaczy co jest OK / co brakuje / co jest bugiem, i naprawi na miejscu.

Ważne: odpal to **PO** taskach A-G z poprzedniej wiadomości, żeby audytować już naprawiony kod. Kolejność: najpierw fixy → potem audyt weryfikacyjny.

## Human

Feedback audytora:

## Assistant

Audyt wygląda czysto — 23/26 na zielono, 3 bugi naprawione in-place (urgencyScore, newQuestionPriority, examDate w inteligentnej sesji). Solidna robota.

Co do trzech otwartych punktów — oto decyzje:

**1. `questions_last_7d`** — napraw, bo to jedyna metryka velocity per topic. Wklej do Cursora:

```
W recalculateTopicMastery.ts — znajdź sekcję "Trend (last 7 days)" gdzie już pobierasz recentAnswers.

Masz już zmienną q7d (count odpowiedzi z 7 dni). Dodaj ją do upsert:

questions_last_7d: q7d

Powinno być tuż obok accuracy_last_7d w obiekcie upsert.

Następnie w completeSessionPostAntares.ts — znajdź hardcoded questionsLast7d: 0 i zamień na:
questionsLast7d: row.questions_last_7d ?? 0

(row to wiersz z topic_mastery_cache który tam pobierasz)
```

**2. `preferred_session_length`** — zostaw. Kolumna jest w bazie, kiedyś ją podepniesz pod UI settings ("Domyślna długość sesji: 10/25/50"). Nie usuwaj — zero kosztu utrzymania, a będzie potrzebna.

**3. Barrel imports** — zostaw. Tree shaking działa tak samo, a refaktor importów to czysty szum w diffie. Nie warto.

Czyli jedyny realny task to ten jednominutowy fix `questions_last_7d`. Reszta ANTARES jest kompletna. Co dalej — UI (Faza 6: radar chart, insights panel, readiness widget)?

## Human

patrz co mamy, jak wejdziemy w OSCE. trzeba to naprawić!

[attachment: Zrzut ekranu 2026-04-11 o 01.42.16.png]

## Assistant

Widzę — strona OSCE istnieje, ale nie ma stacji w bazie. Muszę zobaczyć jak to jest zbudowane, żeby wiedzieć czy to problem danych (brak seedów) czy kodu.

_[Claude used bash_tool]_

Nie mam dostępu do repo — dam Ci prompt diagnostyczny + fix do Cursora. Problem jest prawie na pewno: tabela stacji OSCE istnieje ale jest pusta, albo nie istnieje w ogóle.

**Model:** 🟡 Opus
**Referencje:** `@osce` (cały folder/page) + `@schema` lub `@migrations` jeśli masz

```
DIAGNOZA I FIX: Strona "Kurs na OSCE" pokazuje "Brak stacji do wyświetlenia".

KROK 1 — DIAGNOZA:
Znajdź stronę OSCE (prawdopodobnie app/(protected)/osce/page.tsx lub similar).
Sprawdź:
a) Z jakiej tabeli Supabase pobiera dane? (np. osce_stations, stations, osce_cases)
b) Jaka jest struktura tej tabeli? (kolumny, typy)
c) Czy tabela istnieje w schema?
d) Czy jest query — i czy ono w ogóle odpala się poprawnie?
e) Czy jest filtr (np. is_active = true, year = 2) który odcina wyniki?

KROK 2 — JEŚLI TABELA ISTNIEJE ALE JEST PUSTA:
Pokaż mi dokładną strukturę tabeli (CREATE TABLE statement lub typy TS) i napisz komentarz:
"Tabela [nazwa] istnieje ale jest pusta. Potrzebujesz seed data."

KROK 3 — JEŚLI TABELI NIE MA:
Stwórz tabelę osce_stations (lub jak powinna się nazywać na podstawie kodu strony) z sensowną strukturą:

CREATE TABLE osce_stations (
  id TEXT PRIMARY KEY,
  station_number INT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,              -- np. "periodontologia", "chirurgia", "protetyka"
  difficulty TEXT DEFAULT 'srednie',
  duration_minutes INT DEFAULT 5,
  year INT DEFAULT 2,          -- rok studiów
  track TEXT DEFAULT 'stomatologia',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE osce_stations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "osce_stations_read" ON osce_stations FOR SELECT USING (true);

Plus tabela na zadania w ramach stacji:

CREATE TABLE osce_tasks (
  id TEXT PRIMARY KEY,
  station_id TEXT REFERENCES osce_stations(id) ON DELETE CASCADE,
  task_number INT NOT NULL,
  instruction TEXT NOT NULL,    -- treść zadania/polecenia
  max_points INT DEFAULT 1,
  hints JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE osce_tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "osce_tasks_read" ON osce_tasks FOR SELECT USING (true);

KROK 4 — SEED DATA:
Wstaw przykładowe stacje (żeby strona nie była pusta):

INSERT INTO osce_stations (id, station_number, title, description, category, difficulty) VALUES
  ('osce-001', 1, 'Badanie periodontologiczne', 'Wykonaj badanie periodontologiczne pacjenta z podejrzeniem zapalenia przyzębia.', 'periodontologia', 'srednie'),
  ('osce-002', 2, 'Ekstrakcja zęba jednokorzeniowego', 'Przeprowadź ekstrakcję zęba 21 u pacjenta dorosłego.', 'chirurgia', 'srednie'),
  ('osce-003', 3, 'Badanie błony śluzowej jamy ustnej', 'Oceń stan błony śluzowej i opisz zmiany patologiczne.', 'patologia', 'latwe'),
  ('osce-004', 4, 'Wypełnienie kompozytowe klasy II', 'Wykonaj wypełnienie MOD na zębie 36.', 'stomatologia zachowawcza', 'trudne'),
  ('osce-005', 5, 'Komunikacja z pacjentem', 'Pacjent zgłasza się z bólem. Zbierz wywiad i zaplanuj postępowanie.', 'komunikacja', 'latwe');

KROK 5 — FIX STRONY:
Upewnij się, że:
a) Query na stacje NIE MA filtra, który odcina wszystkie wyniki (np. sprawdź czy nie filtruje po product = 'knnp' — OSCE to osobny produkt)
b) Tekst "Tryb symulacji OSCE — wkrótce" jest USUNIĘTY lub zamieniony na aktywną sekcję
c) Stacje renderują się jako klikalne karty (bg-card #0a2322, border #163b39, rounded-xl)
d) Każda karta stacji pokazuje: numer, tytuł, kategorię, difficulty badge
e) Kliknięcie karty prowadzi do strony stacji (np. /osce/[stationId])

KROK 6 — JEŚLI STRONA STACJI NIE ISTNIEJE:
Stwórz app/(protected)/osce/[stationId]/page.tsx:
- Pobierz stację po ID z osce_stations
- Pobierz zadania z osce_tasks WHERE station_id = stationId ORDER BY task_number
- Wyświetl: tytuł stacji, opis, listę zadań z checkboxami (student odznacza co zrobił)
- Styl: bg-background #002A27, karty bg-card #0a2322, gold #C9A84C akcenty, DM Sans

NIE zostawiaj pustej strony. Musi być coś widocznego i klikalnego.
```

Po wykonaniu tego prompta daj mi znać co Cursor znalazł — będę wiedział czy to był problem danych, schematu, czy query. Jeśli potrzebujesz prawdziwych stacji OSCE (nie placeholder), mogę Ci przygotować seed z realnymi stacjami egzaminacyjnymi dla stomatu.

## Human

Tak wypluł Cursor:
Diagnoza i Fix — podsumowanie
Przyczyna problemu
Strona OSCE pobiera dane z tabeli `subjects` z filtrem `.eq("product", "osce")`:
loadOsceStations.tsLines 12-16
const { data, error } = await supabase
.from("subjects")
.select("id, name, short_name, display_order, exam_day, exam_tasks, product")
.eq("product", "osce")
.order("display_order", { ascending: true });
Ale wszystkie seed data w `seed-subjects-curriculum.sql` mają `product = 'knnp'`. Zero wierszy z `product = 'osce'` = "Brak stacji do wyświetlenia".
Co NIE było potrzebne
* Nowa tabela — architektura jest dobrze zaprojektowana: stacje OSCE to `subjects` z `product = 'osce'`, tematy to `topics`, pytania to `questions`. Wszystko już istnieje.
* Nowa strona stacji — `app/(dashboard)/osce/[stationId]/page.tsx` i `app/(dashboard)/osce/[stationId]/[topicId]/page.tsx` już istnieją.
Co zrobiłem
1. Seed data — `scripts/seed-osce-stations.sql`:
* 10 stacji OSCE (5 na Dzień 1, 5 na Dzień 2) z `product = 'osce'`
* Każda stacja ma `exam_tasks` (4 zadania JSONB) i `exam_day` (1 lub 2)
* 20 tematów (2 per stacja)
* 60 pytań single_choice (3 per temat) — realne pytania stomatologiczne
* Wszystkie INSERT-y mają `ON CONFLICT DO UPDATE/NOTHING` — bezpieczne ponowne uruchomienie
Stacje: Periodontologia, Chirurgia, Patologia j.u., Stom. zachowawcza, Komunikacja, Protetyka, Endodoncja, Pedodoncja, Ortodoncja, Radiologia stom.
2. Ulepszona strona listy — `app/(dashboard)/osce/page.tsx`:
* Numer stacji (badge) widoczny na każdej karcie
* Licznik zadań egzaminacyjnych (z ikoną ClipboardList)
* Karty z `h-full` dla wyrównania w gridzie
* "Tryb symulacji OSCE" zamieniony z tekstu "wkrótce" na klikalny przycisk z obramowaniem
* `idx + 1` daje numer w ramach grupy (Dzień 1 / Dzień 2)
3. Dodano do `seed-all.sh` — nowy krok `seed-osce-stations.sql`.
Aby uruchomić
Wklej zawartość `scripts/seed-osce-stations.sql` do Supabase SQL Editor i uruchom, albo:
psql "$SUPABASE_DB_URL" -f scripts/seed-osce-stations.sql
Po tym strona `/osce` powinna wyświetlić 10 stacji w dwóch grupach (Dzień 1 / Dzień 2), każda klikalna z przejściem do tematów i pytań.



Ale przecież my stawialiśmy całe OSCE na podstawie tego dokumentu,.,

[attachment: OSCE WNMZ ŚUM.pdf]

## Assistant

Racja — Cursor wymyślił 10 stacji od czapy, a Twój dokument mówi jasno: **7 stacji, 2 zadania każda, konkretny podział na dni**. Trzeba to naprawić.

**SQL do wklejenia w Supabase SQL Editor** — zastępuje błędne seedy prawdziwą strukturą z Twojego PDF:

```sql
-- ============================================
-- OSCE WNMZ ŚUM — prawidłowe stacje z dokumentu
-- Najpierw czyścimy błędne seedy
-- ============================================

-- Usuń pytania, tematy i stacje OSCE (kaskadowo)
DELETE FROM questions WHERE topic_id IN (
  SELECT t.id FROM topics t 
  JOIN subjects s ON t.subject_id = s.id 
  WHERE s.product = 'osce'
);
DELETE FROM topics WHERE subject_id IN (
  SELECT id FROM subjects WHERE product = 'osce'
);
DELETE FROM subjects WHERE product = 'osce';

-- ============================================
-- 7 STACJI — dokładnie jak w dokumencie OSCE WNMZ ŚUM
-- ============================================

-- DZIEŃ 1 — 3 stacje (6 zadań)
INSERT INTO subjects (id, name, short_name, display_order, exam_day, exam_tasks, product) VALUES
(
  'osce-s1-pedodoncja-komunikacja',
  'Pedodoncja + Komunikacja z pacjentem',
  'Pedo + Komunikacja',
  1, 1,
  '[
    {"nr": 1, "opis": "Zadanie z pedodoncji — procedury z e-learningu (gotowce)"},
    {"nr": 2, "opis": "Komunikacja z pacjentem — konspekt z psychologii z 1. roku, jedyna stacja z odpowiedziami do wyboru"}
  ]'::jsonb,
  'osce'
),
(
  'osce-s2-morfologia',
  'Morfologia zębów',
  'Morfologia',
  2, 1,
  '[
    {"nr": 1, "opis": "Rozpoznaj ząb (wskaż) + cechy charakterystyczne, liczba korzeni"},
    {"nr": 2, "opis": "Panorama (OPG) — obowiązuje interpretacja zdjęcia pantomograficznego"}
  ]'::jsonb,
  'osce'
),
(
  'osce-s3-zachowawcza-endo',
  'Stomatologia zachowawcza + Endodoncja',
  'Zachowawcza + Endo',
  3, 1,
  '[
    {"nr": 1, "opis": "Zadanie ze stomatologii zachowawczej — np. wypełnienie, lakowanie"},
    {"nr": 2, "opis": "Zadanie z endodoncji — np. zestawienie narzędzi do zabiegu"}
  ]'::jsonb,
  'osce'
),

-- DZIEŃ 2 — 4 stacje (8 zadań)
(
  'osce-s4-chirurgia',
  'Chirurgia stomatologiczna',
  'Chirurgia',
  4, 2,
  '[
    {"nr": 1, "opis": "Dobór kleszczy i narzędzi chirurgicznych"},
    {"nr": 2, "opis": "Zadanie praktyczne z chirurgii stomatologicznej"}
  ]'::jsonb,
  'osce'
),
(
  'osce-s5-protetyka',
  'Protetyka',
  'Protetyka',
  5, 2,
  '[
    {"nr": 1, "opis": "Zadanie z protetyki — prowadzi dr Aleksandra Czelakowska (Bytom)"},
    {"nr": 2, "opis": "Zadanie praktyczne z protetyki"}
  ]'::jsonb,
  'osce'
),
(
  'osce-s6-periodontologia',
  'Periodontologia',
  'Perio',
  6, 2,
  '[
    {"nr": 1, "opis": "Zadanie z periodontologii — badanie periodontologiczne"},
    {"nr": 2, "opis": "Zadanie praktyczne z periodontologii"}
  ]'::jsonb,
  'osce'
),
(
  'osce-s7-materialoznawstwo',
  'Materiałoznawstwo',
  'Materiałoznawstwo',
  7, 2,
  '[
    {"nr": 1, "opis": "Zadanie z materiałoznawstwa stomatologicznego"},
    {"nr": 2, "opis": "Zadanie praktyczne z materiałoznawstwa"}
  ]'::jsonb,
  'osce'
);

-- ============================================
-- TEMATY — 2 per stacja (odpowiadają 2 zadaniom)
-- ============================================

INSERT INTO topics (id, subject_id, name, display_order) VALUES
-- Stacja 1
('osce-t-pedo', 'osce-s1-pedodoncja-komunikacja', 'Pedodoncja — procedury kliniczne', 1),
('osce-t-komunikacja', 'osce-s1-pedodoncja-komunikacja', 'Komunikacja z pacjentem', 2),
-- Stacja 2
('osce-t-morfologia-rozpoznawanie', 'osce-s2-morfologia', 'Rozpoznawanie zębów i cechy charakterystyczne', 1),
('osce-t-morfologia-opg', 'osce-s2-morfologia', 'Panorama (OPG) — interpretacja', 2),
-- Stacja 3
('osce-t-zachowawcza', 'osce-s3-zachowawcza-endo', 'Stomatologia zachowawcza', 1),
('osce-t-endodoncja', 'osce-s3-zachowawcza-endo', 'Endodoncja', 2),
-- Stacja 4
('osce-t-chirurgia-kleszcze', 'osce-s4-chirurgia', 'Dobór kleszczy i narzędzi', 1),
('osce-t-chirurgia-praktyka', 'osce-s4-chirurgia', 'Zabiegi chirurgiczne', 2),
-- Stacja 5
('osce-t-protetyka-1', 'osce-s5-protetyka', 'Protetyka — teoria i procedury', 1),
('osce-t-protetyka-2', 'osce-s5-protetyka', 'Protetyka — zadania praktyczne', 2),
-- Stacja 6
('osce-t-perio-badanie', 'osce-s6-periodontologia', 'Badanie periodontologiczne', 1),
('osce-t-perio-praktyka', 'osce-s6-periodontologia', 'Periodontologia — procedury', 2),
-- Stacja 7
('osce-t-material-teoria', 'osce-s7-materialoznawstwo', 'Materiałoznawstwo — właściwości materiałów', 1),
('osce-t-material-praktyka', 'osce-s7-materialoznawstwo', 'Materiałoznawstwo — zastosowanie kliniczne', 2);
```

Wklej to w Supabase SQL Editor i odpal. Po tym na stronie `/osce` powinny być **dokładnie 7 stacji** podzielonych na Dzień 1 (3) i Dzień 2 (4), zgodnie z Twoim dokumentem.

Pytania do stacji na razie nie dodaję — bo z PDF wynika, że lista pytań i zagadnień dopiero czeka na akceptację od Pani Dziekan. Jak dostaniesz tę listę, wrzuć mi ją i zrobię pełny seed z pytaniami. Struktura (topics + questions) jest gotowa, żeby je przyjąć.

## Human

Error: Failed to run sql query: ERROR: 23502: null value in column "year" of relation "subjects" violates not-null constraint DETAIL: Failing row contains (osce-s1-pedodoncja-komunikacja, Pedodoncja + Komunikacja z pacjentem, Pedo + Komunikacja, book-open, null, stomatologia, osce, 1, 2026-04-10 23:54:33.760016+00, [{"nr": 1, "opis": "Zadanie z pedodoncji — procedury z e-learn..., 1).


Co poprawić?

## Assistant

Dodaj `year` do INSERT-ów. Zamień linię z kolumnami na:

```sql
INSERT INTO subjects (id, name, short_name, display_order, exam_day, exam_tasks, product, year) VALUES
```

I do każdego wiersza dodaj `2` na końcu (przed zamknięciem nawiasu) — bo OSCE jest na 2. roku. Np. pierwszy wiersz:

```sql
(
  'osce-s1-pedodoncja-komunikacja',
  'Pedodoncja + Komunikacja z pacjentem',
  'Pedo + Komunikacja',
  1, 1,
  '[...]'::jsonb,
  'osce',
  2
),
```

Tak samo dla pozostałych 6 stacji — wszędzie `2` na końcu.

## Human

to zrób to dla calosci

## Assistant

```sql
-- ============================================
-- OSCE WNMZ ŚUM — prawidłowe stacje z dokumentu
-- ============================================

DELETE FROM questions WHERE topic_id IN (
  SELECT t.id FROM topics t 
  JOIN subjects s ON t.subject_id = s.id 
  WHERE s.product = 'osce'
);
DELETE FROM topics WHERE subject_id IN (
  SELECT id FROM subjects WHERE product = 'osce'
);
DELETE FROM subjects WHERE product = 'osce';

-- DZIEŃ 1 — 3 stacje
INSERT INTO subjects (id, name, short_name, display_order, exam_day, exam_tasks, product, year) VALUES
(
  'osce-s1-pedodoncja-komunikacja',
  'Pedodoncja + Komunikacja z pacjentem',
  'Pedo + Komunikacja',
  1, 1,
  '[{"nr": 1, "opis": "Zadanie z pedodoncji — procedury z e-learningu (gotowce)"}, {"nr": 2, "opis": "Komunikacja z pacjentem — konspekt z psychologii z 1. roku, jedyna stacja z odpowiedziami do wyboru"}]'::jsonb,
  'osce', 2
),
(
  'osce-s2-morfologia',
  'Morfologia zębów',
  'Morfologia',
  2, 1,
  '[{"nr": 1, "opis": "Rozpoznaj ząb (wskaż) + cechy charakterystyczne, liczba korzeni"}, {"nr": 2, "opis": "Panorama (OPG) — interpretacja zdjęcia pantomograficznego"}]'::jsonb,
  'osce', 2
),
(
  'osce-s3-zachowawcza-endo',
  'Stomatologia zachowawcza + Endodoncja',
  'Zachowawcza + Endo',
  3, 1,
  '[{"nr": 1, "opis": "Zadanie ze stomatologii zachowawczej — np. wypełnienie, lakowanie"}, {"nr": 2, "opis": "Zadanie z endodoncji — np. zestawienie narzędzi do zabiegu"}]'::jsonb,
  'osce', 2
),

-- DZIEŃ 2 — 4 stacje
(
  'osce-s4-chirurgia',
  'Chirurgia stomatologiczna',
  'Chirurgia',
  4, 2,
  '[{"nr": 1, "opis": "Dobór kleszczy i narzędzi chirurgicznych"}, {"nr": 2, "opis": "Zadanie praktyczne z chirurgii stomatologicznej"}]'::jsonb,
  'osce', 2
),
(
  'osce-s5-protetyka',
  'Protetyka',
  'Protetyka',
  5, 2,
  '[{"nr": 1, "opis": "Zadanie z protetyki — prowadzi dr Aleksandra Czelakowska (Bytom)"}, {"nr": 2, "opis": "Zadanie praktyczne z protetyki"}]'::jsonb,
  'osce', 2
),
(
  'osce-s6-periodontologia',
  'Periodontologia',
  'Perio',
  6, 2,
  '[{"nr": 1, "opis": "Zadanie z periodontologii — badanie periodontologiczne"}, {"nr": 2, "opis": "Zadanie praktyczne z periodontologii"}]'::jsonb,
  'osce', 2
),
(
  'osce-s7-materialoznawstwo',
  'Materiałoznawstwo',
  'Materiałoznawstwo',
  7, 2,
  '[{"nr": 1, "opis": "Zadanie z materiałoznawstwa stomatologicznego"}, {"nr": 2, "opis": "Zadanie praktyczne z materiałoznawstwa"}]'::jsonb,
  'osce', 2
);

-- TEMATY — 2 per stacja
INSERT INTO topics (id, subject_id, name, display_order) VALUES
('osce-t-pedo', 'osce-s1-pedodoncja-komunikacja', 'Pedodoncja — procedury kliniczne', 1),
('osce-t-komunikacja', 'osce-s1-pedodoncja-komunikacja', 'Komunikacja z pacjentem', 2),
('osce-t-morfologia-rozpoznawanie', 'osce-s2-morfologia', 'Rozpoznawanie zębów i cechy charakterystyczne', 1),
('osce-t-morfologia-opg', 'osce-s2-morfologia', 'Panorama (OPG) — interpretacja', 2),
('osce-t-zachowawcza', 'osce-s3-zachowawcza-endo', 'Stomatologia zachowawcza', 1),
('osce-t-endodoncja', 'osce-s3-zachowawcza-endo', 'Endodoncja', 2),
('osce-t-chirurgia-kleszcze', 'osce-s4-chirurgia', 'Dobór kleszczy i narzędzi', 1),
('osce-t-chirurgia-praktyka', 'osce-s4-chirurgia', 'Zabiegi chirurgiczne', 2),
('osce-t-protetyka-1', 'osce-s5-protetyka', 'Protetyka — teoria i procedury', 1),
('osce-t-protetyka-2', 'osce-s5-protetyka', 'Protetyka — zadania praktyczne', 2),
('osce-t-perio-badanie', 'osce-s6-periodontologia', 'Badanie periodontologiczne', 1),
('osce-t-perio-praktyka', 'osce-s6-periodontologia', 'Periodontologia — procedury', 2),
('osce-t-material-teoria', 'osce-s7-materialoznawstwo', 'Materiałoznawstwo — właściwości materiałów', 1),
('osce-t-material-praktyka', 'osce-s7-materialoznawstwo', 'Materiałoznawstwo — zastosowanie kliniczne', 2);
```

Wklej całość w Supabase SQL Editor, odpal, odśwież `/osce`.

## Human

a co cursorowi odpisac? xD

## Assistant

```
Seed OSCE został naprawiony ręcznie w Supabase. Teraz jest 7 stacji (nie 10), dokładnie jak w dokumencie OSCE WNMZ ŚUM:

Dzień 1 (3 stacje): Pedodoncja + Komunikacja, Morfologia zębów, Zachowawcza + Endo
Dzień 2 (4 stacje): Chirurgia, Protetyka, Periodontologia, Materiałoznawstwo

Każda stacja ma 2 zadania w kolumnie exam_tasks (JSONB). Stacje mają product = 'osce', year = 2.

Usuń plik scripts/seed-osce-stations.sql który stworzyłeś (miał błędne 10 stacji). Nie twórz nowego — seedy są już w bazie.

Sprawdź stronę /osce i upewnij się, że:
1. Wyświetla 7 stacji podzielonych na Dzień 1 (3) i Dzień 2 (4)
2. Każda karta stacji pokazuje: numer stacji, nazwę, liczbę zadań (2), badge dnia
3. Kliknięcie karty prowadzi do strony stacji z tematami
4. "Tryb symulacji OSCE — wkrótce" — zostaw jako disabled przycisk na razie
5. Kolory: bg-background #002A27, karty bg-card #0a2322, border #163b39, gold #C9A84C na akcenty
```

## Human

https://claude.ai/share/6de41329-18f3-4572-9eff-ce104b399959

My o tym gadalismy:) wszystko się poszlo jebac xd

## Assistant

_[Claude used conversation_search]_

OK, widzę pełny kontekst — w tamtej rozmowie zbudowaliśmy całą architekturę OSCE (schema, routing, roadmapę 14 kroków, bank pytań). Cursor pewnie nadpisał lub pomieszał to co było. Daj mu to:

```
KONTEKST: Moduł OSCE był już wcześniej zbudowany — schema, routing, strony, seedy pytań. Potem został przypadkowo nadpisany błędnymi seedami (10 stacji zamiast 7). Baza została naprawiona ręcznie — teraz jest 7 prawidłowych stacji z product = 'osce'.

ZADANIE: Sprawdź i napraw cały moduł OSCE, żeby działał end-to-end.

ARCHITEKTURA (ta jest PRAWIDŁOWA, nie zmieniaj):
- OSCE to product = 'osce' w tabeli subjects (tak samo jak KNNP ma product = 'knnp')
- Stacje OSCE = subjects WHERE product = 'osce' (7 stacji, 2 zadania każda)
- Tematy = topics pod tymi subjects (2 per stacja)  
- Pytania = questions pod topics (standardowe single_choice)
- Taski egzaminowe = pole exam_tasks (JSONB) na subjects — info kontekstowe, nie osobna tabela
- exam_day na subjects = 1 lub 2 (podział na dni egzaminu)
- Stacje w bazie mają ID w formacie: osce-s1-pedodoncja-komunikacja, osce-s2-morfologia, etc.
- Tematy mają ID: osce-t-pedo, osce-t-komunikacja, osce-t-morfologia-rozpoznawanie, etc.

SPRAWDŹ I NAPRAW:

1. STRONA LISTY STACJI — app/(dashboard)/osce/page.tsx:
   - Query: subjects WHERE product = 'osce' ORDER BY display_order
   - Grupuj wizualnie: "Dzień 1" (exam_day = 1, 3 stacje) i "Dzień 2" (exam_day = 2, 4 stacje)
   - Każda stacja = klikalna karta z: numerem stacji, nazwą, liczbą zadań (z exam_tasks), badge dnia
   - Na dole: "Tryb symulacji OSCE — wkrótce" jako disabled przycisk
   - Kolory: bg-background #002A27, karty bg-card #0a2322, border #163b39, gold #C9A84C

2. STRONA STACJI — app/(dashboard)/osce/[stationId]/page.tsx:
   - Pobierz stację: subjects WHERE id = stationId
   - Na górze: info-box z exam_tasks (wypisz zadania egzaminowe jako listę)
   - Pod spodem: lista topików (topics WHERE subject_id = stationId ORDER BY display_order)
   - Każdy topik = karta z nazwą, liczbą pytań, przyciskiem "Ćwicz"
   - Kliknięcie "Ćwicz" → /osce/[stationId]/[topicId]

3. STRONA PYTAŃ — app/(dashboard)/osce/[stationId]/[topicId]/page.tsx:
   - Pobierz pytania: questions WHERE topic_id = topicId AND is_active = true
   - Użyj ISTNIEJĄCEGO komponentu pytań z KNNP (tego samego flow co sesja nauki)
   - Jeśli brak pytań w topiku → komunikat "Pytania w przygotowaniu" zamiast błędu

4. SIDEBAR:
   - "Kurs na OSCE" musi być widoczny i klikalny w sidebarze
   - Ikona: ClipboardCheck z lucide-react
   - Link: /osce
   - NIE może być disabled/locked

5. PLIKI DO USUNIĘCIA (jeśli istnieją):
   - scripts/seed-osce-stations.sql (ten z błędnymi 10 stacjami)
   - Cokolwiek co hardcoduje 10 stacji lub stacje z innymi ID niż podane wyżej

6. NIE TWÓRZ nowych tabel (osce_stations, osce_tasks etc.) — wszystko siedzi w subjects/topics/questions.

7. Upewnij się, że loadOsceStations (lub equivalent) filtruje po product = 'osce' i NIE ma dodatkowych filtrów, które mogłyby odciąć wyniki.
```

Jak Cursor to ogarnie, będziesz miał działający flow: lista stacji → stacja z topikami → pytania. Pytań w topikach na razie nie ma (pusty seed), ale struktura będzie gotowa — jak dostaniesz listę zagadnień od Dziekan, wrzucisz mi i zrobię pełny bank.

## Human

zanim to zrobimy - tak wyglada to teraz

[attachment: Zrzut ekranu 2026-04-11 o 02.03.36.png]

## Assistant

Wygląda dobrze — 7 stacji, podział na dni, prawidłowe nazwy. Jedyny bug: **numeracja w Dzień 2 restartuje od 1** zamiast kontynuować od 4. Powinno być 4, 5, 6, 7 — bo na egzaminie to stacje 4-7.

Quick fix do Cursora:

```
Na stronie /osce — numeracja stacji w Dzień 2 restartuje od 1. Powinna kontynuować globalnie: Dzień 1 ma stacje 1,2,3 a Dzień 2 ma stacje 4,5,6,7. Użyj display_order z bazy jako numer stacji zamiast idx + 1 w ramach grupy.
```

Poza tym struktura jest OK. Co dalej?

## Human

wklejam to, a Ty wygeneruj parę pytań pod każdą stacje zeby zobaczyc jak to dziala:) Przecież pisalismy caly silnik pod osce w tym rozpoznawanie obrazów. + czy dobrym pomysłem jest to, żeby poprosić Claude w cursorze zeby zrobil dokumentacje wszystkiego co mamy i na czym stoimy i jak to dziala?

## Assistant

Co do dokumentacji — **tak, zrób to**. Daj Cursorowi na koniec dnia taki prompt i niech wygeneruje `docs/ARCHITECTURE.md`. Przyda się Tobie, Dariuszowi, Laurze, i przyszłym devom. Ale rób to PO fixach, nie teraz — bo dokumentacja stale kodu jest bezwartościowa.

A teraz pytania — 3 per topic, 42 łącznie:

```sql
-- ============================================
-- OSCE — SEED PYTAŃ (3 per temat, 42 łącznie)
-- Realne pytania stomatologiczne do testowania flow
-- ============================================

-- ==========================================
-- STACJA 1: Pedodoncja + Komunikacja
-- ==========================================

-- Topic: Pedodoncja
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, is_active) VALUES
(
  'osce-q-pedo-001',
  'osce-t-pedo',
  'Który materiał jest zalecany do wypełnienia ubytku w zębie mlecznym z rozpoznaną próchnicą głęboką, gdy planowane jest utrzymanie żywotności miazgi?',
  '[{"id":"a","text":"Amalgamat srebrowy"},{"id":"b","text":"Cement glasjonomerowy (GIC)"},{"id":"c","text":"Kompozyt światłoutwardzalny"},{"id":"d","text":"Cement cynkowo-fosforanowy"}]'::jsonb,
  'b',
  'Cement glasjonomerowy (GIC) jest materiałem z wyboru w zębach mlecznych — uwalnia fluor, wiąże chemicznie ze strukturami zęba i jest mniej wrażliwy na wilgoć niż kompozyt. W próchicy głębokiej z zachowaną żywotnością miazgi stosujemy podkład z Ca(OH)₂ + GIC jako wypełnienie ostateczne.',
  'srednie', true
),
(
  'osce-q-pedo-002',
  'osce-t-pedo',
  'Lakowanie zębów mlecznych — w którym przypadku jest PRZECIWWSKAZANE?',
  '[{"id":"a","text":"Ząb świeżo wyrznięty z głęboką bruzdą"},{"id":"b","text":"Ząb z próchnicą początkową (białą plamą) na powierzchni gładkiej"},{"id":"c","text":"Ząb z przebarwieniem bruzdy, ale bez kawitacji"},{"id":"d","text":"Ząb z ubytkiem kawitacyjnym w bruździe"}]'::jsonb,
  'd',
  'Lakowanie jest zabiegiem PROFILAKTYCZNYM — stosujemy je na zdrowe bruzdy lub z próchnicą początkową (bez kawitacji). Ubytek kawitacyjny wymaga opracowania i wypełnienia, nie lakowania. Zalakowanie ubytku zamknęłoby bakterie pod lakiem.',
  'latwe', true
),
(
  'osce-q-pedo-003',
  'osce-t-pedo',
  'Dziecko 4-letnie przychodzi na pierwszą wizytę. Które podejście jest zgodne z metodą tell-show-do?',
  '[{"id":"a","text":"Natychmiast rozpocząć zabieg, żeby dziecko nie zdążyło się przestraszyć"},{"id":"b","text":"Opowiedzieć co będziemy robić, pokazać narzędzie, wykonać zabieg"},{"id":"c","text":"Podać premedykację farmakologiczną przed każdym zabiegiem"},{"id":"d","text":"Pozwolić rodzicowi trzymać dziecko siłą na fotelu"}]'::jsonb,
  'b',
  'Tell-show-do to złoty standard komunikacji z dzieckiem: 1) TELL — opisz procedurę językiem zrozumiałym dla dziecka, 2) SHOW — pokaż narzędzie w bezpieczny sposób, 3) DO — wykonaj zabieg. Buduje zaufanie i redukuje lęk.',
  'latwe', true
),

-- Topic: Komunikacja z pacjentem
(
  'osce-q-komun-001',
  'osce-t-komunikacja',
  'Pacjent mówi: "Boję się, że będzie bolało." Która odpowiedź jest przykładem aktywnego słuchania z parafrazowaniem?',
  '[{"id":"a","text":"Nie ma się czego bać, to nic nie boli."},{"id":"b","text":"Rozumiem, że odczuwa Pan lęk przed bólem. Opowiem Panu, jak zadbamy o Pana komfort."},{"id":"c","text":"Proszę się nie martwić, jestem dobrym dentystą."},{"id":"d","text":"Wszyscy się boją, to normalne."}]'::jsonb,
  'b',
  'Aktywne słuchanie z parafrazowaniem: powtarzamy treść emocjonalną wypowiedzi pacjenta własnymi słowami ("Rozumiem, że odczuwa Pan lęk"), a następnie adresujemy potrzebę (informacja o komforcie). Odpowiedzi a, c, d to minimalizowanie lub bagatelizowanie emocji pacjenta.',
  'latwe', true
),
(
  'osce-q-komun-002',
  'osce-t-komunikacja',
  'Który element NIE należy do struktury wywiadu lekarskiego wg konspektu z psychologii?',
  '[{"id":"a","text":"Pytania otwarte na początku wywiadu"},{"id":"b","text":"Pytania zamknięte do doprecyzowania"},{"id":"c","text":"Diagnoza i plan leczenia podane przed zebraniem wywiadu"},{"id":"d","text":"Podsumowanie i upewnienie się, że pacjent zrozumiał"}]'::jsonb,
  'c',
  'Struktura wywiadu: pytania otwarte → pytania zamknięte (doprecyzowanie) → podsumowanie → plan. Diagnoza i plan leczenia MUSZĄ być podane PO zebraniu pełnego wywiadu, nigdy przed — inaczej ryzykujemy confirmation bias.',
  'srednie', true
),
(
  'osce-q-komun-003',
  'osce-t-komunikacja',
  'Pacjentka odmawia leczenia kanałowego i chce ekstrakcję zdrowego zęba. Jaki jest prawidłowy tok postępowania?',
  '[{"id":"a","text":"Wykonać ekstrakcję — pacjent ma prawo decydować"},{"id":"b","text":"Odmówić i odesłać do innego lekarza"},{"id":"c","text":"Wyjaśnić konsekwencje obu opcji, upewnić się, że pacjentka rozumie, udokumentować świadomą decyzję"},{"id":"d","text":"Wykonać leczenie kanałowe bez zgody, bo to medycznie właściwe"}]'::jsonb,
  'c',
  'Autonomia pacjenta + informed consent: lekarz ma OBOWIĄZEK przedstawić opcje, wyjaśnić konsekwencje i upewnić się, że pacjent podejmuje świadomą decyzję. Nie można leczyć bez zgody (d), ale też nie wykonujemy zabiegu bez świadomej zgody i dokumentacji (a).',
  'srednie', true
),

-- ==========================================
-- STACJA 2: Morfologia zębów
-- ==========================================

-- Topic: Rozpoznawanie zębów
(
  'osce-q-morf-001',
  'osce-t-morfologia-rozpoznawanie',
  'Ząb o numerze 36 w systemie FDI — co to za ząb?',
  '[{"id":"a","text":"Górny prawy kieł stały"},{"id":"b","text":"Dolny lewy pierwszy trzonowiec stały"},{"id":"c","text":"Dolny prawy drugi przedtrzonowiec stały"},{"id":"d","text":"Górny lewy pierwszy trzonowiec stały"}]'::jsonb,
  'b',
  'System FDI: pierwsza cyfra = kwadrant (3 = dolny lewy), druga cyfra = ząb (6 = pierwszy trzonowiec). Czyli 36 = dolny lewy pierwszy trzonowiec stały (M1).',
  'latwe', true
),
(
  'osce-q-morf-002',
  'osce-t-morfologia-rozpoznawanie',
  'Ile korzeni ma typowo ząb 26 (górny lewy pierwszy trzonowiec)?',
  '[{"id":"a","text":"1 korzeń"},{"id":"b","text":"2 korzenie"},{"id":"c","text":"3 korzenie"},{"id":"d","text":"4 korzenie"}]'::jsonb,
  'c',
  'Górne trzonowce (zęby 16, 26) mają typowo 3 korzenie: mezjalno-policzkowy (MB), dystalno-policzkowy (DB) i podniebienny (P). Korzeń podniebienny jest najdłuższy. Uwaga: MB często ma 2 kanały (MB1 i MB2).',
  'latwe', true
),
(
  'osce-q-morf-003',
  'osce-t-morfologia-rozpoznawanie',
  'Która cecha jest CHARAKTERYSTYCZNA dla kła górnego stałego?',
  '[{"id":"a","text":"Korona szersza mezjalno-dystalnie niż policzkowo-językowo"},{"id":"b","text":"Najdłuższy korzeń spośród wszystkich zębów, wyraźny guzek kłowy"},{"id":"c","text":"Dwa korzenie rozstawione mezjalno-dystalnie"},{"id":"d","text":"Korona z 5 guzkami"}]'::jsonb,
  'b',
  'Kieł górny (13, 23) ma NAJDŁUŻSZY korzeń ze wszystkich zębów w jamie ustnej. Cechą charakterystyczną jest wyraźny guzek kłowy (cuspis) i romboidalny kształt korony od strony wargowej. Ma jeden korzeń.',
  'latwe', true
),

-- Topic: OPG
(
  'osce-q-opg-001',
  'osce-t-morfologia-opg',
  'Na zdjęciu panoramicznym (OPG) — która struktura jest widoczna jako linijne przejaśnienie biegnące przez trzony żuchwy?',
  '[{"id":"a","text":"Kanał przysieczny (canalis incisivus)"},{"id":"b","text":"Kanał żuchwy (canalis mandibulae) z nerwem zębodołowym dolnym"},{"id":"c","text":"Szew podniebienny pośrodkowy"},{"id":"d","text":"Wyrostek rylcowaty kości skroniowej"}]'::jsonb,
  'b',
  'Kanał żuchwy (canalis mandibulae) jest widoczny na OPG jako linijne przejaśnienie otoczone cienkimi liniami zaciemnienia (cortex). Biegnie od otworu żuchwowego do otworu bródkowego. Zawiera n. alveolaris inferior, a. i v. alveolaris inferior.',
  'srednie', true
),
(
  'osce-q-opg-002',
  'osce-t-morfologia-opg',
  'Na OPG widoczne jest okrągłe przejaśnienie przy wierzchołku zęba 46 z wyraźną obwódką zaciemnienia. Co to najprawdopodobniej jest?',
  '[{"id":"a","text":"Torbiel korzeniowa (cystis radicularis)"},{"id":"b","text":"Prawidłowy otwór bródkowy"},{"id":"c","text":"Zębiniak (odontoma)"},{"id":"d","text":"Zapalenie szpiku kości (osteomyelitis)"}]'::jsonb,
  'a',
  'Torbiel korzeniowa: okrągłe, dobrze odgraniczone przejaśnienie przy wierzchołku zęba z martwą miazgą, otoczone wyraźną linią zaciemnienia (cortex). Otwór bródkowy jest przy 34/44 (nie 46), zębiniak to zaciemnienie (nie przejaśnienie), osteomyelitis daje nieregularne przejaśnienia.',
  'srednie', true
),
(
  'osce-q-opg-003',
  'osce-t-morfologia-opg',
  'Które struktury anatomiczne na OPG mogą być mylnie interpretowane jako patologia?',
  '[{"id":"a","text":"Otwór bródkowy i dno zatoki szczękowej"},{"id":"b","text":"Korona zęba i korzeń zęba"},{"id":"c","text":"Trzony żuchwy"},{"id":"d","text":"Wyrostki zębodołowe"}]'::jsonb,
  'a',
  'Otwór bródkowy (foramen mentale) na OPG wygląda jak okrągłe przejaśnienie przy wierzchołkach przedtrzonowców dolnych — bywa mylony z torbielą lub ogniskiem zapalnym. Dno zatoki szczękowej (sinus maxillaris) może imitować patologię w okolicy wierzchołków górnych trzonowców.',
  'srednie', true
),

-- ==========================================
-- STACJA 3: Zachowawcza + Endodoncja
-- ==========================================

-- Topic: Stomatologia zachowawcza
(
  'osce-q-zach-001',
  'osce-t-zachowawcza',
  'W technice adhezyjnej — jaka jest prawidłowa kolejność etapów przy zastosowaniu systemu wytrawiającego (etch-and-rinse)?',
  '[{"id":"a","text":"Primer → wytrawianie → bonding → polimeryzacja"},{"id":"b","text":"Wytrawianie kwasem fosforowym → płukanie → osuszenie → primer → bonding → polimeryzacja"},{"id":"c","text":"Bonding → wytrawianie → primer → polimeryzacja"},{"id":"d","text":"Wytrawianie → bonding → polimeryzacja (bez primera)"}]'::jsonb,
  'b',
  'Technika etch-and-rinse (3 kroki): 1) Wytrawianie 37% H₃PO₄ (15-30s szkliwo, 15s zębina), 2) Płukanie + delikatne osuszenie (moist bonding!), 3) Primer (infiltracja kolagenu), 4) Bonding (żywica adhezyjna), 5) Polimeryzacja. Kluczowe: zębina NIE może być przesuszona.',
  'srednie', true
),
(
  'osce-q-zach-002',
  'osce-t-zachowawcza',
  'Ubytek klasy II wg Blacka obejmuje:',
  '[{"id":"a","text":"Powierzchnię żującą trzonowców i przedtrzonowców"},{"id":"b","text":"Powierzchnię stykową (aproksymalną) trzonowców i przedtrzonowców"},{"id":"c","text":"Powierzchnię szyjkową wszystkich zębów"},{"id":"d","text":"Brzeg sieczny lub guzek kłowy"}]'::jsonb,
  'b',
  'Klasyfikacja Blacka: I — bruzdy i zagłębienia, II — powierzchnie stykowe zębów bocznych (trzonowce/przedtrzonowce), III — powierzchnie stykowe zębów przednich BEZ brzegu siecznego, IV — powierzchnie stykowe zębów przednich Z brzegiem siecznym, V — powierzchnie szyjkowe.',
  'latwe', true
),
(
  'osce-q-zach-003',
  'osce-t-zachowawcza',
  'Które stwierdzenie o compositach (żywicach kompozytowych) jest PRAWDZIWE?',
  '[{"id":"a","text":"Wiążą chemicznie z tkankami zęba bez potrzeby systemu adhezyjnego"},{"id":"b","text":"Skurcz polimeryzacyjny jest ich główną wadą — może powodować mikroprzeciek"},{"id":"c","text":"Są bardziej odporne na ściskanie niż amalgamat"},{"id":"d","text":"Nie wymagają ochrony przed wilgocią podczas aplikacji"}]'::jsonb,
  'b',
  'Skurcz polimeryzacyjny (1.5-5% objętości) to fundamentalna wada kompozytów. Powoduje naprężenia na granicy ząb-wypełnienie → mikroprzeciek → wtórna próchnica. Dlatego stosujemy technikę warstwową (incremental) i flow composite jako pierwszą warstwę (stress-breaker).',
  'srednie', true
),

-- Topic: Endodoncja
(
  'osce-q-endo-001',
  'osce-t-endodoncja',
  'Jaka jest prawidłowa kolejność narzędzi w technice crown-down (korona-wierzchołek)?',
  '[{"id":"a","text":"Zaczynamy od najcieńszego pilnika, kończymy na najgrubszym"},{"id":"b","text":"Zaczynamy od najgrubszego narzędzia (otwory kanałowe), stopniowo schodzimy do wierzchołka cieńszymi"},{"id":"c","text":"Używamy jednego rozmiaru pilnika na całej długości"},{"id":"d","text":"Zaczynamy od Gates-Glidden na wierzchołku, potem pilniki ręczne koronowo"}]'::jsonb,
  'b',
  'Crown-down: opracowujemy od korony do wierzchołka. Najpierw otwory kanałowe (Gates-Glidden lub narzędzia rotacyjne o większej średnicy), potem schodzimy do wierzchołka coraz cieńszymi narzędziami. Zalety: mniej wpychania debris za wierzchołek, lepsze płukanie, prostszy dostęp.',
  'srednie', true
),
(
  'osce-q-endo-002',
  'osce-t-endodoncja',
  'Roztwór NaOCl (podchloryn sodu) stosowany do irygacji kanałów korzeniowych działa poprzez:',
  '[{"id":"a","text":"Rozpuszczanie tkanek nieorganicznych (hydroksyapatyt)"},{"id":"b","text":"Rozpuszczanie tkanek organicznych (resztki miazgi, kolagen) + działanie bakteriobójcze"},{"id":"c","text":"Wyłącznie działanie bakteriobójcze bez wpływu na tkanki"},{"id":"d","text":"Poszerzanie kanału korzeniowego chemicznie"}]'::jsonb,
  'b',
  'NaOCl to złoty standard irygacji endodontycznej. Rozpuszcza tkankę organiczną (nekrotyczna miazga, kolagen zębiny) i ma silne działanie bakteriobójcze. NIE rozpuszcza tkanek nieorganicznych — do tego stosujemy EDTA (kwas edetynowy, chelatuje Ca²⁺ z warstwy mazistej).',
  'srednie', true
),
(
  'osce-q-endo-003',
  'osce-t-endodoncja',
  'Długość robocza kanału korzeniowego powinna kończyć się:',
  '[{"id":"a","text":"Dokładnie na wierzchołku radiologicznym (apex)"},{"id":"b","text":"0.5-1.0 mm przed wierzchołkiem radiologicznym (przewężenie fizjologiczne)"},{"id":"c","text":"2-3 mm przed wierzchołkiem"},{"id":"d","text":"Za wierzchołkiem — narzędzie powinno wychodzić poza apex"}]'::jsonb,
  'b',
  'Długość robocza = 0.5-1.0 mm przed wierzchołkiem RTG, co odpowiada przewężeniu fizjologicznemu (constriction apicalis). To najwęższe miejsce kanału i optymalna granica opracowania. Przekroczenie → ból, krwawienie, przepchnięcie materiału za wierzchołek.',
  'latwe', true
),

-- ==========================================
-- STACJA 4: Chirurgia stomatologiczna
-- ==========================================

-- Topic: Dobór kleszczy i narzędzi
(
  'osce-q-chir-kl-001',
  'osce-t-chirurgia-kleszcze',
  'Do ekstrakcji górnego trzonowca (np. zęba 16) stosujemy kleszcze:',
  '[{"id":"a","text":"Kleszcze do dolnych trzonowców (z dziobem na furkację)"},{"id":"b","text":"Kleszcze do górnych trzonowców — lewe lub prawe (z wyrostkiem na furkację od strony policzkowej)"},{"id":"c","text":"Kleszcze uniwersalne do zębów przednich"},{"id":"d","text":"Kleszcze bayonetowe (bagnetowe)"}]'::jsonb,
  'b',
  'Górne trzonowce: kleszcze z wyrostkiem (szpicem) trafiającym w furkację od strony policzkowej. Są LEWE i PRAWE — bo furkacja jest asymetryczna (2 korzenie policzkowe, 1 podniebienny). Bayonetowe są do korzeni i zębów górnych przednich. Kleszcze do dolnych mają dzioby symetryczne.',
  'srednie', true
),
(
  'osce-q-chir-kl-002',
  'osce-t-chirurgia-kleszcze',
  'Dźwignia prosta (Beina) stosowana jest przede wszystkim do:',
  '[{"id":"a","text":"Przecinania więzadeł ozębnowych i luksacji zęba"},{"id":"b","text":"Szycia rany po ekstrakcji"},{"id":"c","text":"Nacięcia błony śluzowej"},{"id":"d","text":"Kiretażu zębodołu po ekstrakcji"}]'::jsonb,
  'a',
  'Dźwignia prosta (Beina): wprowadzamy w szczelinę ozębnową, obrót — przecinamy włókna ozębnej i luksujemy ząb. To pierwszy krok przed nałożeniem kleszczy. Punkt podparcia: KOŚĆ zębodołu (nigdy ząb sąsiedni!).',
  'latwe', true
),
(
  'osce-q-chir-kl-003',
  'osce-t-chirurgia-kleszcze',
  'Które narzędzie służy do kiretażu zębodołu po ekstrakcji?',
  '[{"id":"a","text":"Dźwignia Cryer"},{"id":"b","text":"Łyżeczka kostna (kireta zębodołowa)"},{"id":"c","text":"Kleszcze hemostatyczne"},{"id":"d","text":"Raspator"}]'::jsonb,
  'b',
  'Łyżeczka kostna (kireta zębodołowa, Volkmann): do usuwania ziarniny zapalnej, resztek woreczka zębowego i fragmentów kości z zębodołu po ekstrakcji. Raspator służy do odwarstwiania okostnej, dźwignia Cryer do korzeni dolnych trzonowców.',
  'latwe', true
),

-- Topic: Zabiegi chirurgiczne
(
  'osce-q-chir-pr-001',
  'osce-t-chirurgia-praktyka',
  'Znieczulenie nasiękowe (infiltracyjne) w okolicy zęba 21 — gdzie podajemy anestetyk?',
  '[{"id":"a","text":"W fałd przejściowy od strony przedsionka, na wysokości wierzchołka korzenia"},{"id":"b","text":"W otwór przysieczny od strony podniebienia"},{"id":"c","text":"W trzon żuchwy od strony językowej"},{"id":"d","text":"W okolicę otworu żuchwowego"}]'::jsonb,
  'a',
  'Znieczulenie nasiękowe: igła w fałd przejściowy (fornix vestibuli), kąt 45° do kości, na wysokości wierzchołka korzenia zęba. Ząb 21 = górny lewy jedynka — kość szczęki w odcinku przednim jest cienka, więc anestetyk łatwo przenika do wierzchołka.',
  'latwe', true
),
(
  'osce-q-chir-pr-002',
  'osce-t-chirurgia-praktyka',
  'Znieczulenie przewodowe nerwu zębodołowego dolnego — punkt wkłucia to:',
  '[{"id":"a","text":"Trójkąt zatrzonowcowy, 1 cm powyżej płaszczyzny żującej trzonowców dolnych"},{"id":"b","text":"Fałd przejściowy przy zębie 36"},{"id":"c","text":"Brodawka przysieczna"},{"id":"d","text":"Guzek żuchwowy od strony zewnętrznej"}]'::jsonb,
  'a',
  'Znieczulenie przewodowe n. alveolaris inferior (Halsted): punkt wkłucia w trójkącie zatrzonowcowym (trigonum retromolare), ok. 1 cm powyżej płaszczyzny żującej dolnych trzonowców, igłę prowadzi się ku tyłowi w kierunku otworu żuchwowego (foramen mandibulae). Zniecza: zęby dolne, warga dolna, bródka.',
  'srednie', true
),
(
  'osce-q-chir-pr-003',
  'osce-t-chirurgia-praktyka',
  'Po ekstrakcji zęba pacjent powinien:',
  '[{"id":"a","text":"Intensywnie płukać jamę ustną roztworem soli przez 24h"},{"id":"b","text":"Przygryzać gazik przez 30 min, unikać płukania przez 24h, nie pluć, dieta miękka"},{"id":"c","text":"Natychmiast jeść gorące posiłki, żeby uniknąć obrzęku"},{"id":"d","text":"Ssać zębodół, żeby usunąć resztki skrzepu"}]'::jsonb,
  'b',
  'Zalecenia pozabiegowe: gazik 30 min (ucisk hemostatyczny), nie płukać 24h (ochrona skrzepu!), nie pluć, nie ssać przez słomkę, dieta miękka letnia, od 2. dnia delikatne płukanie chlorheksydyną. Skrzep = naturalna ochrona zębodołu. Jego utrata → dry socket (alveolitis sicca).',
  'latwe', true
),

-- ==========================================
-- STACJA 5: Protetyka
-- ==========================================

-- Topic: Protetyka teoria
(
  'osce-q-prot1-001',
  'osce-t-protetyka-1',
  'Który typ uzupełnienia protetycznego jest wskazany przy braku pojedynczego zęba z zachowanymi zdrowymi zębami filarowymi?',
  '[{"id":"a","text":"Proteza całkowita"},{"id":"b","text":"Most tradycyjny (3-punktowy) lub implant z koroną"},{"id":"c","text":"Proteza szkieletowa"},{"id":"d","text":"Szyna relaksacyjna"}]'::jsonb,
  'b',
  'Brak pojedynczego zęba z zdrowymi filarami: most tradycyjny (szlifowanie filarów!) lub implant z koroną (oszczędza filary). Implant jest preferowany, bo nie wymaga szlifowania zdrowych zębów. Proteza szkieletowa/całkowita — przy rozleglejszych brakach.',
  'latwe', true
),
(
  'osce-q-prot1-002',
  'osce-t-protetyka-1',
  'Okluzja centralna to:',
  '[{"id":"a","text":"Kontakt zębów przy maksymalnym otwarciu ust"},{"id":"b","text":"Maksymalne zaguzkowywanie zębów przeciwstawnych — niezależne od pozycji stawowej"},{"id":"c","text":"Wysunięcie żuchwy do przodu"},{"id":"d","text":"Boczny ruch żuchwy"}]'::jsonb,
  'b',
  'Okluzja centralna (intercuspidation, ICP): pozycja maksymalnego zaguzkowywania — największa liczba kontaktów między zębami górnymi i dolnymi. Może, ale nie musi pokrywać się z relacją centralną (CR = pozycja stawowa). Protruzja = wysunięcie, lateroruzja = ruch boczny.',
  'srednie', true
),
(
  'osce-q-prot1-003',
  'osce-t-protetyka-1',
  'Co to jest klasa I wg Kennedy'ego?',
  '[{"id":"a","text":"Brak obustronny odcinka bocznego — braki dystalne obustronne (free-end)"},{"id":"b","text":"Brak jednostronny odcinka bocznego"},{"id":"c","text":"Brak w odcinku przednim"},{"id":"d","text":"Brak pojedynczego zęba w łuku"}]'::jsonb,
  'a',
  'Klasyfikacja Kennedy: I — braki dystalne obustronne (free-end bilateral), II — brak dystalny jednostronny, III — brak skrzydłowy (zęby po obu stronach luki), IV — brak w odcinku przednim przekraczający linię pośrodkową. Klasa I to najtrudniejsze protetycznie — brak podparcia dystalnego.',
  'srednie', true
),

-- Topic: Protetyka praktyka
(
  'osce-q-prot2-001',
  'osce-t-protetyka-2',
  'Masa alginatowa do wycisków — jaki jest jej główny ogranicznik?',
  '[{"id":"a","text":"Nie można jej polimeryzować lampą"},{"id":"b","text":"Jest niestabilna wymiarowo — wysycha (synereza) lub pęcznieje (imbibicja), wycisk trzeba odlać natychmiast"},{"id":"c","text":"Jest toksyczna dla pacjenta"},{"id":"d","text":"Wymaga specjalnej łyżki metalowej"}]'::jsonb,
  'b',
  'Alginian jest hydrokoloidem nieodwracalnym. Główna wada: niestabilność wymiarowa — na powietrzu traci wodę (synereza → skurcz), w wodzie absorbuje (imbibicja → pęcznienie). Wycisk alginatowy trzeba odlać w ciągu 10-15 minut! Precyzyjne wyciski: silikony/polieter.',
  'srednie', true
),
(
  'osce-q-prot2-002',
  'osce-t-protetyka-2',
  'Przy cementowaniu koron protetycznych — która cecha cementu glasjonomerowego jest ZALETĄ?',
  '[{"id":"a","text":"Estetyka — jest całkowicie przezroczysty"},{"id":"b","text":"Wiązanie chemiczne ze strukturami zęba + uwalnianie fluorków"},{"id":"c","text":"Wytrzymałość na ściskanie wyższa niż ceramika"},{"id":"d","text":"Nie wymaga osuszenia powierzchni zęba"}]'::jsonb,
  'b',
  'Cement GIC: wiąże chemicznie z Ca²⁺ szkliwa i zębiny (chelacja grup karboksylowych), uwalnia jony fluorkowe (działanie przeciwpróchnicowe), ma akceptowalną biokompatybilność z miazgą. Wady: niska wytrzymałość, wrażliwość na wilgoć w pierwszych minutach wiązania.',
  'srednie', true
),
(
  'osce-q-prot2-003',
  'osce-t-protetyka-2',
  'Łyżka wyciskowa indywidualna (custom tray) jest stosowana, gdy:',
  '[{"id":"a","text":"Potrzebujemy wycisk orientacyjny do modelu studyjnego"},{"id":"b","text":"Wymagana jest maksymalna precyzja — wyciski czynnościowe lub pod stałe uzupełnienia"},{"id":"c","text":"Pacjent ma silny odruch wymiotny i potrzebuje mniejszej łyżki"},{"id":"d","text":"Stosujemy alginat zamiast silikonu"}]'::jsonb,
  'b',
  'Łyżka indywidualna: precyzyjna, dopasowana do łuku pacjenta, zapewnia równomierną grubość masy wyciskowej (2-3 mm). Stosowana przy wyciskach czynnościowych (proteza całkowita), wyciskach pod stałe uzupełnienia (korony/mosty) i w implantoprotetyce.',
  'srednie', true
),

-- ==========================================
-- STACJA 6: Periodontologia
-- ==========================================

-- Topic: Badanie periodontologiczne
(
  'osce-q-perio-b-001',
  'osce-t-perio-badanie',
  'Sondowanie kieszonek dziąsłowych — prawidłowa siła nacisku sondy to:',
  '[{"id":"a","text":"Mocno, aż pacjent poczuje ból — wtedy wiemy, że dotarliśmy do dna kieszonki"},{"id":"b","text":"Około 20-25 g (0.2-0.25 N) — delikatny nacisk, sonda schodzi pod własnym ciężarem"},{"id":"c","text":"Siła nie ma znaczenia — ważna jest tylko głębokość odczytu"},{"id":"d","text":"Maksymalnie mocno, żeby przebić nabłonek kieszonki"}]'::jsonb,
  'b',
  'Sondowanie: siła 20-25 g (~0.25 N). Sonda powinna schodzić niemal pod własnym ciężarem. Za mocno → fałszywe pogłębienie (penetracja nabłonka), za słabo → niedoszacowanie. Test kalibracji: naciśnij sondą na paznokieć — nie powinno boleć ani blednąć.',
  'latwe', true
),
(
  'osce-q-perio-b-002',
  'osce-t-perio-badanie',
  'BOP (Bleeding on Probing) — co oznacza krwawienie przy sondowaniu?',
  '[{"id":"a","text":"Pacjent ma hemofilię"},{"id":"b","text":"Aktywne zapalenie w kieszonce — naciek zapalny narusza nabłonek kieszonki"},{"id":"c","text":"Sonda jest zbyt ostra i uszkadza zdrowe dziąsło"},{"id":"d","text":"Pacjent powinien intensywniej szczotkować zęby w tym miejscu"}]'::jsonb,
  'b',
  'BOP jest najczulszym klinicznym markerem aktywnego zapalenia przyzębia. Krwawienie = naciek zapalny w ścianie kieszonki (rozszerzone naczynia, owrzodzenie nabłonka). Brak BOP = 98% pewności braku aktywnego zapalenia (wysoka ujemna wartość predykcyjna).',
  'latwe', true
),
(
  'osce-q-perio-b-003',
  'osce-t-perio-badanie',
  'Głębokość sondowania (PPD) 5 mm z BOP (+) — jakie jest rozpoznanie?',
  '[{"id":"a","text":"Zdrowe przyzębie"},{"id":"b","text":"Zapalenie dziąseł (gingivitis) — bo nie ma utraty przyczepu"},{"id":"c","text":"Zapalenie przyzębia (periodontitis) — kieszonka patologiczna z aktywnym zapaleniem"},{"id":"d","text":"Recesja dziąsłowa"}]'::jsonb,
  'c',
  'PPD ≥ 4 mm + BOP = kieszonka patologiczna z aktywnym zapaleniem = periodontitis (jeśli potwierdzona utrata przyczepu/kości na RTG). Gingivitis: PPD ≤ 3 mm, BOP (+), bez utraty przyczepu. Kluczowe: PPD 5 mm + BOP to sygnał, że trzeba interweniować (SRP).',
  'srednie', true
),

-- Topic: Periodontologia procedury
(
  'osce-q-perio-p-001',
  'osce-t-perio-praktyka',
  'SRP (Scaling and Root Planing) — jaki jest cel wygładzania korzeni?',
  '[{"id":"a","text":"Estetyczne wygładzenie widocznej powierzchni korzenia"},{"id":"b","text":"Usunięcie kamienia poddziąsłowego i zainfekowanego cementu korzeniowego, stworzenie biologicznie kompatybilnej powierzchni"},{"id":"c","text":"Poszerzenie kieszonki, żeby ułatwić higienę pacjentowi"},{"id":"d","text":"Pobranie próbki do badania mikrobiologicznego"}]'::jsonb,
  'b',
  'SRP = scaling (usunięcie kamienia nad- i poddziąsłowego) + root planing (wygładzenie korzenia — usunięcie zainfekowanego cementu z endotoksynami LPS). Cel: biologicznie czysta powierzchnia korzenia, do której mogą przylegać komórki nabłonka i tkanki łącznej (nowy przyczep).',
  'srednie', true
),
(
  'osce-q-perio-p-002',
  'osce-t-perio-praktyka',
  'Skaler ultradźwiękowy vs. kireta Graceya — kiedy preferujemy kiretę?',
  '[{"id":"a","text":"Zawsze — skaler jest przestarzały"},{"id":"b","text":"W głębokich kieszonkach (>5 mm) i przy pracy w okolicy furkacji — precyzyjne opracowanie"},{"id":"c","text":"Tylko do usuwania kamienia naddziąsłowego"},{"id":"d","text":"Nigdy — skaler jest skuteczniejszy we wszystkich sytuacjach"}]'::jsonb,
  'b',
  'Kireta Graceya: narzędzie ręczne, precyzyjne, specyficzne dla danej powierzchni zęba (np. 11/12 = mezjalna, 13/14 = dystalna). Idealna do głębokich kieszonek i furkacji. Skaler ultradźwiękowy: szybszy, lepszy do kamienia masywnego i naddziąsłowego, ale mniej precyzyjny poddziąsłowo.',
  'srednie', true
),
(
  'osce-q-perio-p-003',
  'osce-t-perio-praktyka',
  'Chlorheksydyna 0.1-0.2% jako płukanka — jak długo stosujemy po zabiegu periodontologicznym?',
  '[{"id":"a","text":"Dożywotnio — zastępuje szczotkowanie"},{"id":"b","text":"7-14 dni — krótkookresowo, bo przy dłuższym stosowaniu barwi zęby i zmienia smak"},{"id":"c","text":"1 dzień — tylko w dniu zabiegu"},{"id":"d","text":"6 miesięcy — do następnej wizyty kontrolnej"}]'::jsonb,
  'b',
  'Chlorheksydyna (CHX): złoty standard antyseptyki jamy ustnej. Stosujemy 7-14 dni po SRP/zabiegach chirurgicznych. Dłuższe stosowanie → przebarwienia zębów i języka, zaburzenia smaku, złuszczanie nabłonka. NIE zastępuje mechanicznej higieny (szczotkowanie + nici).',
  'latwe', true
),

-- ==========================================
-- STACJA 7: Materiałoznawstwo
-- ==========================================

-- Topic: Właściwości materiałów
(
  'osce-q-mat-t-001',
  'osce-t-material-teoria',
  'Która właściwość odróżnia ceramikę od kompozytu jako materiału odtwórczego?',
  '[{"id":"a","text":"Ceramika jest elastyczna, kompozyt jest kruchy"},{"id":"b","text":"Ceramika ma wyższą biozgodność, odporność na ścieranie zbliżoną do szkliwa i stabilność koloru, ale jest krucha"},{"id":"c","text":"Kompozyt jest droższy od ceramiki"},{"id":"d","text":"Ceramika wiąże się chemicznie z zębiną bez adhezji"}]'::jsonb,
  'b',
  'Ceramika stomatologiczna: wytrzymałość na ściskanie, odporność na ścieranie zbliżona do szkliwa (nie ściera nadmiernie antagonistów), stabilność koloru, biozgodność, estetyka. Główna wada: kruchość (podatność na pęknięcia). Kompozyt: elastyczniejszy, łatwiejszy w naprawie, ale ściera się i barwi z czasem.',
  'srednie', true
),
(
  'osce-q-mat-t-002',
  'osce-t-material-teoria',
  'Amalgamat srebrowy — dlaczego jest wycofywany z użycia w wielu krajach?',
  '[{"id":"a","text":"Jest zbyt drogi"},{"id":"b","text":"Zawiera rtęć (Hg) — obawy środowiskowe i zdrowotne, plus nieestetyczny"},{"id":"c","text":"Jest zbyt miękki do wypełnień"},{"id":"d","text":"Nie da się go umieścić w ubytku"}]'::jsonb,
  'b',
  'Amalgamat: stop Ag-Sn-Cu-Zn + rtęć (Hg). Konwencja z Minamaty (2017) → stopniowe wycofywanie ze względu na Hg (toksyczność środowiskowa, bioakumulacja). Wady kliniczne: nieestetyczny (kolor metaliczny), nie wiąże adhezyjnie, wymaga retencji mechanicznej (podcinki).',
  'latwe', true
),
(
  'osce-q-mat-t-003',
  'osce-t-material-teoria',
  'Silikony addycyjne (poliwinylosiloksany, PVS) vs. silikony kondensacyjne — kluczowa różnica:',
  '[{"id":"a","text":"PVS są tańsze"},{"id":"b","text":"PVS nie wydzielają produktów ubocznych → brak skurczu, stabilność wymiarowa, wycisk można odlać nawet po dniach"},{"id":"c","text":"Kondensacyjne mają lepszą precyzję"},{"id":"d","text":"Nie ma istotnych różnic klinicznych"}]'::jsonb,
  'b',
  'Silikony A (addycyjne, PVS): reakcja bez produktów ubocznych → minimalna zmiana wymiarowa → wycisk stabilny nawet po tygodniu. Silikony C (kondensacyjne): wydzielają alkohol etylowy → skurcz → wycisk trzeba odlać w ciągu 1h. PVS = standard w protetyce precyzyjnej.',
  'srednie', true
),

-- Topic: Materiałoznawstwo zastosowanie kliniczne
(
  'osce-q-mat-p-001',
  'osce-t-material-praktyka',
  'Pacjent z rozległym ubytkiem MOD na zębie 36 — który materiał jest NAJBARDZIEJ wskazany?',
  '[{"id":"a","text":"Cement tlenkowo-cynkowy (ZOE) jako wypełnienie ostateczne"},{"id":"b","text":"Wkład/nakład ceramiczny (inlay/onlay) lub kompozyt z włóknem"},{"id":"c","text":"Amalgamat bez podkładu"},{"id":"d","text":"Cement glasjonomerowy jako jedyne wypełnienie"}]'::jsonb,
  'b',
  'Rozległy ubytek MOD na trzonowcu: duży nacisk żucia, cienkie ściany. Kompozyt direct > ryzyko pęknięcia ścian. Wkład/nakład ceramiczny lub kompozytowy (CAD/CAM): obejmuje osłabione guzki, wytrzymałość, estetyka. GIC za słaby mechanicznie na tę lokalizację, ZOE to materiał tymczasowy.',
  'trudne', true
),
(
  'osce-q-mat-p-002',
  'osce-t-material-praktyka',
  'MTA (Mineral Trioxide Aggregate) — główne zastosowanie kliniczne:',
  '[{"id":"a","text":"Wypełnienie ostateczne ubytków klasy I"},{"id":"b","text":"Pokrycie bezpośrednie miazgi, zamykanie perforacji, apeksyfikacja"},{"id":"c","text":"Cementowanie koron protetycznych"},{"id":"d","text":"Wybielanie zębów"}]'::jsonb,
  'b',
  'MTA: bioceramika na bazie cementu portlandzkiego. Właściwości: biokompatybilność, stymulacja cementogenezy, uszczelnienie nawet w obecności krwi/wilgoci. Zastosowania: bezpośrednie pokrycie miazgi, apeksyfikacja (niezakończony rozwój korzenia), zamykanie perforacji, retrogradowe wypełnienia.',
  'srednie', true
),
(
  'osce-q-mat-p-003',
  'osce-t-material-praktyka',
  'Podkład z Ca(OH)₂ (wodorotlenek wapnia) pod wypełnienie — po co go stosujemy?',
  '[{"id":"a","text":"Dla estetyki — jest biały i maskuje przebarwienia"},{"id":"b","text":"Ochrona miazgi: alkalizacja (pH 12), stymulacja dentynogenezy, działanie bakteriobójcze"},{"id":"c","text":"Żeby wypełnienie lepiej trzymało się w ubytku"},{"id":"d","text":"Wyłącznie jako izolacja termiczna"}]'::jsonb,
  'b',
  'Ca(OH)₂: pH ~12 → silne działanie bakteriobójcze + stymulacja odontoblastów do wytwarzania zębiny reparacyjnej (mostek zębinowy). Stosujemy w próchnicy głębokiej (blisko miazgi) jako podkład ochronny. Wady: rozpuszcza się z czasem, niska wytrzymałość mechaniczna — zawsze przykrywamy GIC lub innym materiałem.',
  'latwe', true
);
```

Wklej całość w Supabase SQL Editor i odpal. 42 pytania, 3 per topic, klinicznie poprawne. Możesz testować cały flow.

Co do dokumentacji — prompt do Cursora na koniec (jak skończysz fixy):

```
Wygeneruj plik docs/ARCHITECTURE.md opisujący aktualny stan aplikacji Kurs na LDEK.

Struktura dokumentu:
1. Stack technologiczny (Next.js, Supabase, Vercel, etc.)
2. Struktura folderów (feature-folder pattern)
3. Schema bazy danych — tabele, relacje, kluczowe kolumny
4. Moduły produktowe: KNNP, OSCE, ich relacja w bazie (product field)
5. ANTARES engine — lista plików, co robi każdy, jak się łączą
6. Flow sesji nauki: startSession → submitAnswer → completeSession
7. Gamifikacja: XP, streak, rangi
8. Auth i RLS: jak działa autoryzacja
9. Deploy: git push → Vercel auto-deploy

Pisz zwięźle. Nie powtarzaj kodu — linkuj do plików. Format: markdown z anchor links. Język: polski.
```

## Human

w aplikacji nie ma pytan, ktore zrobiles - w sensie wchodze w osce a tam zero

## Assistant

Pewnie INSERT się wysypał (brakujący NOT NULL column) albo strona OSCE filtruje pytania inaczej. Daj Cursorowi:

```
Pytania OSCE nie wyświetlają się mimo INSERT do tabeli questions. Zdiagnozuj:

1. Sprawdź w Supabase czy pytania istnieją: SELECT count(*) FROM questions WHERE id LIKE 'osce-q-%';

2. Jeśli 0 → INSERT się nie powiódł. Sprawdź schemat tabeli questions:
   SELECT column_name, is_nullable, column_default FROM information_schema.columns WHERE table_name = 'questions' ORDER BY ordinal_position;
   
   Pokaż mi wynik — prawdopodobnie brakuje wymaganych kolumn (np. subject_id, question_type, created_at, is_active) w moich INSERT-ach.

3. Jeśli pytania ISTNIEJĄ (count > 0) → problem jest w renderowaniu. Sprawdź:
   a) Stronę stacji /osce/[stationId] — jak pobiera topiki i pytania?
   b) Czy jest filtr na questions, który odcina wyniki (np. question_type, product, year)?
   c) Czy komponent wyświetla liczbę pytań per topik? Skąd bierze tę liczbę?

4. Pokaż mi DOKŁADNE query które strona OSCE wykonuje żeby pobrać pytania dla topiku.

Nie naprawiaj jeszcze nic — najpierw pokaż mi diagnostykę.
```

Wklej output tutaj — zobaczę czy problem jest w seedzie (brakujące kolumny) czy w kodzie (złe query) i dam Ci poprawiony SQL.

## Human



## Assistant

Cursor dobrze zdiagnozował. Zrób po kolei w Supabase SQL Editor:

**Krok 1 — sprawdź czy pytania są:**
```sql
SELECT count(*) FROM questions WHERE id LIKE 'osce-q-%';
```

Jeśli **0** → wklej ponownie cały INSERT z pytaniami (ten duży SQL co Ci dałem). Jeśli dostaniesz error — wklej treść errora tutaj.

Jeśli **42** → pytania są, problem to `question_count`. Odpal krok 2.

**Krok 2 — zsynchronizuj question_count:**
```sql
UPDATE topics t
SET question_count = (
  SELECT count(*) 
  FROM questions q 
  WHERE q.topic_id = t.id 
    AND q.is_active = true
)
WHERE t.id LIKE 'osce-t-%';
```

Po tym odśwież `/osce` — powinny być widoczne liczby pytań przy topikach i po wejściu w topik powinny się ładować pytania.
