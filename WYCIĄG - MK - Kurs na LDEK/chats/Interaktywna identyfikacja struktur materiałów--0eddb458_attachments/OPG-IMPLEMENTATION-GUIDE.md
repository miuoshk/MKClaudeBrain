# Implementacja stacji OPG — Kompletny przewodnik

> Stacja materiałoznawstwa: Rozpoznawanie struktur na panoramie
> Dokument do użycia z Cursorem (Composer) — prompty atomowe

---

## Spis treści

1. [SQL — schemat i seed](#1-sql)
2. [Fuzzy matching engine](#2-fuzzy-matching)
3. [Cursor prompts — kolejność i checklista](#3-cursor-prompts)
4. [Decyzje podjęte](#4-decyzje)

---

## 1. SQL

### 1.1 Migracja: nowe tabele

Wklej do Supabase SQL Editor lub zapisz jako `supabase-migrations-opg.sql`:

```sql
-- ============================================================
-- MIGRACJA: Stacja OPG — tabele + RLS
-- ============================================================

-- 1. Tabela atlasów (zdjęcia OPG)
CREATE TABLE IF NOT EXISTS opg_atlas_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL,
  source_attribution TEXT,
  width_px INT,
  height_px INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabela struktur (30 per atlas)
CREATE TABLE IF NOT EXISTS opg_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT NOT NULL REFERENCES opg_atlas_images(atlas_id),
  structure_number INT NOT NULL,
  name_pl TEXT NOT NULL,
  name_pl_normalized TEXT NOT NULL,
  accepted_aliases TEXT[] DEFAULT '{}',
  pos_x_pct NUMERIC(5,2) NOT NULL,
  pos_y_pct NUMERIC(5,2) NOT NULL,
  region TEXT CHECK (region IN ('maxilla', 'mandible', 'tmj', 'soft_tissue', 'nasal', 'other')),
  difficulty INT DEFAULT 1 CHECK (difficulty BETWEEN 1 AND 3),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_opg_atlas_number
  ON opg_structures(atlas_id, structure_number);

-- 3. RLS
ALTER TABLE opg_atlas_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE opg_structures ENABLE ROW LEVEL SECURITY;

-- Publiczny odczyt dla zalogowanych
CREATE POLICY "opg_atlas_select" ON opg_atlas_images
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "opg_structures_select" ON opg_structures
  FOR SELECT TO authenticated USING (true);

-- Admin: pełne CRUD
CREATE POLICY "opg_atlas_admin" ON opg_atlas_images
  FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "opg_structures_admin" ON opg_structures
  FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));
```

### 1.2 Seed: atlas

```sql
INSERT INTO opg_atlas_images (atlas_id, image_url, source_attribution, width_px, height_px)
VALUES (
  'opg_standard_01',
  '/images/opg/opg_standard_01.webp',  -- ścieżka w /public lub URL Supabase Storage
  'Atlas radiologii stomatologicznej',
  1200,
  600
)
ON CONFLICT (atlas_id) DO NOTHING;
```

### 1.3 Seed: struktury

**Ten SQL wygeneruje Ci mapper tool** — po zmapowaniu 30 punktów kliknij "Eksportuj" i wklej gotowy INSERT tutaj.

Poniżej szablon z regionami i difficulty do ręcznego uzupełnienia po eksporcie z mappera:

```sql
-- Po eksporcie z mappera, dodaj region i difficulty ręcznie:
-- region: 'maxilla' | 'mandible' | 'tmj' | 'soft_tissue' | 'nasal' | 'other'
-- difficulty: 1 (łatwe) | 2 (średnie) | 3 (trudne)

-- MAPOWANIE REGIONÓW (cheatsheet):
--  1. Zęby                          → 'other' (ogólne), diff 1
--  2. Wyrostek zębodołowy szczęki   → 'maxilla', diff 1
--  3. Część zębodołowa żuchwy       → 'mandible', diff 1
--  4. Jama nosowa                   → 'nasal', diff 1
--  5. Małżowina nosowa dolna        → 'nasal', diff 2
--  6. Przegroda nosa                → 'nasal', diff 1
--  7. Kolec nosowy przedni          → 'nasal', diff 2
--  8. Podniebienie twarde           → 'maxilla', diff 1
--  9. Podniebienie miękkie          → 'soft_tissue', diff 2
-- 10. Powietrze podniebienie-język   → 'soft_tissue', diff 2
-- 11. Grzbiet języka                → 'soft_tissue', diff 2
-- 12. Dolny brzeg oczodołu          → 'maxilla', diff 1
-- 13. Zatoka szczękowa              → 'maxilla', diff 2
-- 14. Kość jarzmowa                 → 'maxilla', diff 1
-- 15. Panewka stawu skr-żuchw.      → 'tmj', diff 2
-- 16. Otwór słuchowy zewnętrzny     → 'tmj', diff 2
-- 17. Płatek ucha                   → 'soft_tissue', diff 3
-- 18. Tylna ściana nosogardzieli    → 'soft_tissue', diff 3
-- 19. Więzadło rylcowo-gnykowe      → 'soft_tissue', diff 3
-- 20. Kręgosłup szyjny              → 'other', diff 1
-- 21. Wyrostek kłykciowy            → 'tmj', diff 2
-- 22. Wyrostek dziobiasty           → 'mandible', diff 2
-- 23. Gałąź żuchwy                  → 'mandible', diff 1
-- 24. Kąt żuchwy                    → 'mandible', diff 1
-- 25. Trzon żuchwy                  → 'mandible', diff 1
-- 26. Otwór żuchwy                  → 'mandible', diff 2
-- 27. Kanał żuchwy                  → 'mandible', diff 2
-- 28. Otwór bródkowy                → 'mandible', diff 2
-- 29. Otwór językowy                → 'mandible', diff 3
-- 30. Kość gnykowa                  → 'other', diff 2

-- Po wygenerowaniu SQL z mappera, zaktualizuj region i difficulty
-- w każdym wierszu zgodnie z powyższą tabelą.
```

### 1.4 Dodanie typu pytania `opg_identify`

Sprawdź, czy w schemacie `question_type` jest enum czy text:

```sql
-- Jeśli question_type to TEXT z CHECK:
-- (nic nie trzeba robić, 'opg_identify' po prostu zadziała)

-- Jeśli question_type to ENUM:
ALTER TYPE question_type ADD VALUE IF NOT EXISTS 'opg_identify';
```

---

## 2. Fuzzy matching engine

### 2.1 Plik: `features/osce/lib/fuzzyMatch.ts`

```typescript
// ============================================================
// OPG Fuzzy Matching Engine
// Toleruje: brak diakrytyków, literówki, pominięcia
// ============================================================

export interface OPGStructure {
  structure_number: number;
  name_pl: string;
  name_pl_normalized: string;
  accepted_aliases: string[];
}

export interface FuzzyMatchResult {
  isCorrect: boolean;
  isClose: boolean;
  normalizedInput: string;
  matchedName: string | null;
  confidence: number; // 0–1
  correctedTypo: boolean;
}

/**
 * Normalizacja polskich znaków: lowercase, strip diakrytyków, ł→l
 */
export function normalizePolish(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip combining marks
    .replace(/\u0142/g, 'l')         // ł → l (NFD nie łapie)
    .replace(/\s+/g, ' ');           // collapse whitespace
}

/**
 * Levenshtein distance — standardowy DP
 */
export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],     // deletion
          dp[i][j - 1],     // insertion
          dp[i - 1][j - 1]  // substitution
        );
      }
    }
  }
  return dp[m][n];
}

/**
 * Similarity ratio: 1 - (distance / max_length)
 */
function similarityRatio(a: string, b: string): number {
  const dist = levenshtein(a, b);
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - dist / maxLen;
}

/**
 * Token-level match: rozbij na słowa, policz ile pasuje
 */
function tokenMatch(input: string, target: string): number {
  const inputTokens = input.split(' ').filter(Boolean);
  const targetTokens = target.split(' ').filter(Boolean);

  if (targetTokens.length === 0) return 0;

  let matched = 0;
  for (const it of inputTokens) {
    for (const tt of targetTokens) {
      if (levenshtein(it, tt) <= 1) {
        matched++;
        break;
      }
    }
  }
  return matched / targetTokens.length;
}

/**
 * Główna funkcja fuzzy match
 *
 * Logika:
 * 1. Exact match na normalized → ✅ correct
 * 2. Exact match na aliasach → ✅ correct
 * 3. Levenshtein ≤ 1 → ✅ correct (typo corrected)
 * 4. Ratio ≥ 0.80 → ✅ correct (typo corrected)
 * 5. Ratio ≥ 0.65 OR tokenMatch ≥ 0.70 → 🟡 close
 * 6. Else → ❌ incorrect
 */
export function fuzzyMatchStructure(
  input: string,
  target: OPGStructure
): FuzzyMatchResult {
  const normalizedInput = normalizePolish(input);
  const normalizedTarget = target.name_pl_normalized;

  // 1. Exact match
  if (normalizedInput === normalizedTarget) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: 1,
      correctedTypo: false,
    };
  }

  // 2. Alias match
  const normalizedAliases = target.accepted_aliases.map(normalizePolish);
  if (normalizedAliases.includes(normalizedInput)) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: 1,
      correctedTypo: false,
    };
  }

  // 3. Levenshtein distance
  const dist = levenshtein(normalizedInput, normalizedTarget);
  const ratio = similarityRatio(normalizedInput, normalizedTarget);
  const tokenScore = tokenMatch(normalizedInput, normalizedTarget);

  // Distance ≤ 1 → correct with typo
  if (dist <= 1) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: ratio,
      correctedTypo: true,
    };
  }

  // Ratio ≥ 0.80 → correct with typo
  if (ratio >= 0.80) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: ratio,
      correctedTypo: true,
    };
  }

  // Token match ≥ 0.80 → correct (wielowyrazowe nazwy)
  if (tokenScore >= 0.80) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: tokenScore,
      correctedTypo: true,
    };
  }

  // Close: ratio ≥ 0.65 OR tokenMatch ≥ 0.60
  if (ratio >= 0.65 || tokenScore >= 0.60) {
    return {
      isCorrect: false,
      isClose: true,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: Math.max(ratio, tokenScore),
      correctedTypo: false,
    };
  }

  // Incorrect
  return {
    isCorrect: false,
    isClose: false,
    normalizedInput,
    matchedName: null,
    confidence: Math.max(ratio, tokenScore),
    correctedTypo: false,
  };
}
```

---

## 3. Cursor prompts — atomowe, sekwencyjne

### Zasada: jeden prompt → jeden komponent/plik. Nigdy nie mieszaj.

Przed rozpoczęciem upewnij się że:
- [ ] Migracja SQL wykonana w Supabase
- [ ] Seed atlasu wykonany
- [ ] Współrzędne zmapowane i seed struktur wykonany
- [ ] Zdjęcie OPG uploadowane do `/public/images/opg/` lub Supabase Storage

---

### PROMPT 1: Typy TypeScript

```
Utwórz plik features/osce/lib/opg/types.ts

Zdefiniuj następujące typy:

interface OPGStructure {
  id: string
  atlas_id: string
  structure_number: number
  name_pl: string
  name_pl_normalized: string
  accepted_aliases: string[]
  pos_x_pct: number
  pos_y_pct: number
  region: 'maxilla' | 'mandible' | 'tmj' | 'soft_tissue' | 'nasal' | 'other' | null
  difficulty: number
}

interface OPGAtlas {
  id: string
  atlas_id: string
  image_url: string
  source_attribution: string | null
  width_px: number | null
  height_px: number | null
}

type OPGQuizMode = 'mcq' | 'text_input'
type OPGQuizDirection = 'number_to_name' | 'name_to_number' | 'mix'

interface OPGQuestion {
  id: string // random uuid
  targetStructure: OPGStructure
  direction: 'number_to_name' | 'name_to_number'
  mode: 'mcq' | 'text_input'
  distractors?: OPGStructure[] // only MCQ, 3-4 items
}

interface OPGAnswer {
  questionId: string
  isCorrect: boolean
  isClose: boolean
  attempts: number
  userInput: string
  timeSpentMs: number
}

interface OPGQuizConfig {
  mode: OPGQuizMode
  direction: OPGQuizDirection
  count: number // 10 | 20 | 30 | custom
  atlasId: string
}

Eksportuj wszystko. Nie twórz żadnych komponentów.
```

**Checklista:**
- [ ] Plik `features/osce/lib/opg/types.ts` istnieje
- [ ] Wszystkie interfejsy wyeksportowane
- [ ] Brak importów zewnętrznych (pure types)

---

### PROMPT 2: Fuzzy matching engine

```
Utwórz plik features/osce/lib/opg/fuzzyMatch.ts

Skopiuj implementację z dokumentu implementacyjnego (sekcja 2.1).
Zawiera:
- normalizePolish(str) — lowercase, strip diakrytyków, ł→l
- levenshtein(a, b) — standardowy DP
- fuzzyMatchStructure(input, target) — główna logika

Importuj typ OPGStructure z ./types

Nie twórz żadnych komponentów React.
```

**Checklista:**
- [ ] Plik `features/osce/lib/opg/fuzzyMatch.ts` istnieje
- [ ] `normalizePolish` poprawnie obsługuje ą, ę, ć, ś, ź, ż, ó, ł, ń
- [ ] Levenshtein zwraca poprawne wartości
- [ ] Eksportowane: normalizePolish, levenshtein, fuzzyMatchStructure, FuzzyMatchResult

---

### PROMPT 3: Loader danych OPG (server)

```
Utwórz plik features/osce/server/loadOPGData.ts

"use server" na górze.

Dwie funkcje:

1. loadOPGAtlas(atlasId: string): Promise<OPGAtlas | null>
   - Pobierz z tabeli opg_atlas_images WHERE atlas_id = atlasId
   - Użyj createServerClient z lib/supabase/server

2. loadOPGStructures(atlasId: string): Promise<OPGStructure[]>
   - Pobierz z tabeli opg_structures WHERE atlas_id = atlasId
   - ORDER BY structure_number ASC

Wzoruj się na istniejących loaderach w features/osce/server/loadOsceStations.ts
i features/subjects/server/loadKnnpSubjects.ts

Importuj typy z ../lib/opg/types
```

**Checklista:**
- [ ] Plik `features/osce/server/loadOPGData.ts` istnieje
- [ ] "use server" na górze
- [ ] Użycie `createServerClient` z `lib/supabase/server`
- [ ] Obie funkcje zwracają poprawne typy
- [ ] Error handling (np. `if (error) throw error`)

---

### PROMPT 4: Generator pytań MCQ

```
Utwórz plik features/osce/lib/opg/generateQuestions.ts

Funkcja: generateOPGQuestions(config: OPGQuizConfig, structures: OPGStructure[]): OPGQuestion[]

Logika:
1. Losuj `config.count` struktur z puli (lub weź wszystkie jeśli count >= structures.length)
2. Dla każdej struktury:
   a. Ustal direction:
      - Jeśli config.direction === 'mix' → losuj 50/50
      - Inaczej użyj config.direction
   b. Ustal mode: config.mode
   c. Jeśli MCQ: dobierz 3 dystraktory
      - Preferuj struktury z tego samego regionu
      - Nigdy nie powtarzaj dystraktora z poprzedniego pytania
      - Jeśli za mało z regionu, dobierz z całej puli
3. Shuffle kolejność pytań
4. Zwróć OPGQuestion[]

Importuj typy z ./types

Nie używaj żadnych hook-ów React. Pure function.
```

**Checklista:**
- [ ] Plik istnieje
- [ ] Dystraktory preferują ten sam region
- [ ] Brak powtórzeń dystraktorów w sąsiednich pytaniach
- [ ] Poprawna obsługa direction = 'mix'
- [ ] Generuje unikalne id (np. `crypto.randomUUID()`)

---

### PROMPT 5: Hook useOPGQuiz

```
Utwórz plik features/osce/components/opg/useOPGQuiz.ts

Hook React zarządzający stanem quizu OPG.

Stan:
- questions: OPGQuestion[]
- currentIndex: number
- answers: OPGAnswer[]
- phase: 'question' | 'feedback' | 'summary'
- attemptsLeft: number (2 dla trybu text_input przy "blisko")
- startTime: number (timestamp)
- config: OPGQuizConfig

Akcje:
- initQuiz(config, structures) → generuje pytania, resetuje stan
- submitMcqAnswer(selectedStructureNumber: number) → sprawdza, zapisuje OPGAnswer
- submitTextAnswer(input: string) → fuzzyMatchStructure, obsługuje "blisko"
- nextQuestion() → przejście do następnego pytania
- goToSummary() → phase = 'summary'
- getCurrentQuestion() → OPGQuestion | null

Logika "blisko" (tryb text_input):
- Jeśli fuzzyMatch.isClose && attemptsLeft > 0 → nie zapisuj odpowiedzi, zmniejsz attemptsLeft, zwróć feedback
- Jeśli attemptsLeft === 0 → zapisz jako incorrect

Importuj z ./types i ../lib/opg/fuzzyMatch i ../lib/opg/generateQuestions

Użyj useState i useCallback z React.
```

**Checklista:**
- [ ] Plik istnieje
- [ ] Stan zawiera wszystkie pola
- [ ] submitTextAnswer obsługuje 3 stany: correct, close, incorrect
- [ ] attemptsLeft resetowany do 2 przy każdym nowym pytaniu
- [ ] Czas mierzony per pytanie (timeSpentMs)
- [ ] nextQuestion automatycznie przechodzi do summary po ostatnim

---

### PROMPT 6: Komponent OPGImage

```
Utwórz plik features/osce/components/opg/OPGImage.tsx

Komponent wyświetlający zdjęcie OPG z overlayem numerków.

Props:
- imageUrl: string
- structures: OPGStructure[]
- activeStructureNumber: number | null — który numerek podświetlić
- showNumbers: boolean — czy pokazywać numerki (false w trybie name→number)

Renderowanie:
1. Kontener relative
2. <img> ze zdjęciem OPG, width: 100%, aspect-ratio preserved
3. Dla każdej struktury: absolute positioned div na pozycji (pos_x_pct%, pos_y_pct%)
4. Aktywny numerek: pulsujący ring (Framer Motion animate, scale 1→1.15→1, loop)
   - Złoty border (#C9A84C)
   - Większy (28px vs 22px)
5. Nieaktywne numerki: opacity 0.4, mniejsze
6. Na mobile: obsługa usePinchZoom (hook istnieje w hooks/usePinchZoom)

Styl numerków:
- Background: rgba(0, 42, 39, 0.85) — dark bg
- Color: #C9A84C — gold text
- Border: 2px solid #C9A84C (aktywny) lub transparent (nieaktywny)
- Border-radius: 50%
- Font: DM Sans, 11px, bold
- Transform: translate(-50%, -50%)

Użyj Framer Motion do animacji pulsowania aktywnego numerka.
Import { motion } from 'framer-motion'

Nie twórz żadnych innych komponentów w tym pliku.
```

**Checklista:**
- [ ] Zdjęcie responsive (width: 100%)
- [ ] Numerki pozycjonowane procentowo
- [ ] Aktywny numerek pulsuje (Framer Motion)
- [ ] Nieaktywne numerki przyciemnione
- [ ] showNumbers=false ukrywa wszystkie numerki
- [ ] Brak hardcoded rozmiarów zdjęcia

---

### PROMPT 7: Komponent OPGMcqPanel

```
Utwórz plik features/osce/components/opg/OPGMcqPanel.tsx

Panel z opcjami a/b/c/d dla trybu MCQ.

Props:
- question: OPGQuestion
- onAnswer: (selectedNumber: number) => void
- feedback: { isCorrect: boolean; correctAnswer: string } | null
- disabled: boolean

Renderowanie:

Kierunek number_to_name:
- Nagłówek: "Struktura oznaczona numerem {N} to:"
- 4 przyciski z nazwami (target + 3 dystraktory), losowa kolejność

Kierunek name_to_number:
- Nagłówek: "Wskaż numer odpowiadający strukturze: {nazwa}"
- 4 przyciski z numerami

Po wybraniu (feedback !== null):
- Poprawna odpowiedź: zielone tło, checkmark
- Błędna: czerwone tło na wybranej + zielone na poprawnej
- disabled=true blokuje klikanie

Styl:
- Przyciski: pełna szerokość, padding 12px 16px, border-radius: var(--border-radius-md)
- Odstęp: gap 8px
- Font: DM Sans, 14px
- Hover: background sage (#367368) z opacity 0.1
- Active correct: bg #1a4a3a, color gold
- Active incorrect: bg #4a1a1a, color #ff6b6b

Użyj komponentu <motion.button> z Framer Motion do animacji feedbacku.
```

**Checklista:**
- [ ] Obsługa obu kierunków (num→name, name→num)
- [ ] Opcje w losowej kolejności
- [ ] Feedback wizualny (poprawna zielona, błędna czerwona)
- [ ] disabled blokuje klikanie po odpowiedzi
- [ ] Animacja wejścia opcji

---

### PROMPT 8: Komponent OPGTextInputPanel

```
Utwórz plik features/osce/components/opg/OPGTextInputPanel.tsx

Panel z polem tekstowym do wpisywania odpowiedzi.

Props:
- question: OPGQuestion
- onAnswer: (input: string) => void
- feedback: FuzzyMatchResult | null
- attemptsLeft: number
- disabled: boolean

Renderowanie:

Kierunek number_to_name:
- Nagłówek: "Struktura nr {N} — wpisz nazwę:"

Kierunek name_to_number:
- Nagłówek: "Wpisz numer struktury: {nazwa}"

Input:
- <input type="text"> autofocus
- Enter = submit
- Przycisk "Sprawdź" obok inputa

Feedback (pod inputem):
- ✅ isCorrect && !correctedTypo: "Poprawnie!"
- ✅ isCorrect && correctedTypo: "Poprawnie! (literówka skorygowana)\nPrawidłowa nazwa: {name}"
- 🟡 isClose: "Blisko! Spróbuj jeszcze raz ({attemptsLeft} próby)"
- ❌ !isCorrect && !isClose: "Niepoprawnie.\nPrawidłowa odpowiedź: {name}"

Styl:
- Input: width 100%, padding 12px, border-radius var(--border-radius-md)
- Feedback z odpowiednim kolorem (gold/green/amber/red)
- Po odpowiedzi correct/incorrect: auto-focus na input czyści się dla next question

Nie importuj fuzzyMatch tutaj — logika matchingu jest w hooku useOPGQuiz.
```

**Checklista:**
- [ ] Enter submits
- [ ] Autofocus na inpucie
- [ ] 3 stany feedbacku: correct, close, incorrect
- [ ] attemptsLeft wyświetlane przy "blisko"
- [ ] Input czyści się przy nowym pytaniu

---

### PROMPT 9: OPGQuizProgress + OPGResultsSummary

```
Utwórz dwa pliki:

1. features/osce/components/opg/OPGQuizProgress.tsx

Props:
- currentIndex: number
- totalQuestions: number
- correctCount: number

Renderowanie:
- Pasek postępu (progress bar)
- Tekst: "{current}/{total}" po lewej, "{correct} poprawnych" po prawej
- Styl: złoty pasek na ciemnym tle

2. features/osce/components/opg/OPGResultsSummary.tsx

Props:
- answers: OPGAnswer[]
- questions: OPGQuestion[]
- config: OPGQuizConfig
- onRetry: () => void
- onRetryWrong: () => void
- onBack: () => void

Renderowanie:
- Hero: wynik procentowy (duża liczba)
- Lista pytań: poprawne (zielone) vs błędne (czerwone) z nazwami struktur
- 3 przyciski:
  a. "Powtórz quiz" → onRetry
  b. "Powtórz błędne" → onRetryWrong (disabled jeśli 100%)
  c. "Wróć" → onBack

Styl zgodny z designem KNNP: dark bg #002A27, gold #C9A84C, sage #367368
```

**Checklista:**
- [ ] Progress bar animowany (transition width)
- [ ] Summary pokazuje wynik %
- [ ] Lista pytań z feedbackiem
- [ ] 3 przyciski akcji
- [ ] "Powtórz błędne" disabled przy 100%

---

### PROMPT 10: OPGQuizView — główny kontener

```
Utwórz plik features/osce/components/opg/OPGQuizView.tsx

Główny komponent quizu OPG łączący wszystko.

Props:
- atlas: OPGAtlas
- structures: OPGStructure[]
- initialConfig: OPGQuizConfig

Logika:
1. Użyj hooka useOPGQuiz
2. initQuiz przy mount
3. Renderuj na podstawie phase:

phase === 'question':
  - Layout: OPGImage po lewej (60%), panel po prawej (40%)
  - Na mobile: OPGImage na górze, panel na dole
  - OPGQuizProgress na górze
  - Panel: OPGMcqPanel lub OPGTextInputPanel w zależności od mode
  - OPGImage z activeStructureNumber = current question target
  - showNumbers: true jeśli direction === 'number_to_name', false jeśli 'name_to_number'

phase === 'feedback':
  - Ten sam layout, ale panel pokazuje feedback
  - Po 2 sekundach (lub klik "Dalej") → nextQuestion

phase === 'summary':
  - OPGResultsSummary na pełną szerokość

Responsywność:
- Desktop: flex-row
- Mobile (< 768px): flex-column
- OPGImage: max-height 50vh na mobile

Importuj wszystkie komponenty z tego folderu.
```

**Checklista:**
- [ ] Poprawna integracja z useOPGQuiz
- [ ] Layout responsive (desktop vs mobile)
- [ ] Przełączanie MCQ / TextInput na podstawie mode
- [ ] showNumbers zależne od direction
- [ ] Auto-transition po feedbacku
- [ ] Summary po ostatnim pytaniu

---

### PROMPT 11: Ekran konfiguracji + routing

```
Utwórz dwa pliki:

1. features/osce/components/opg/OPGConfigScreen.tsx

Ekran startowy: użytkownik wybiera konfigurację quizu.

Props:
- onStart: (config: OPGQuizConfig) => void

Formularz:
- Tryb: [MCQ] [Wpisywanie] — dwa przyciski toggle
- Kierunek: [Numerki → Nazwy] [Nazwy → Numerki] [Mix] — trzy przyciski
- Ilość pytań: [10] [20] [30] [Własne: input number]
- Przycisk "Start" (złoty, prominent)

Styl: karty z ikonami, ciemny theme (#002A27)
atlasId hardcoded na 'opg_standard_01'

2. app/(dashboard)/przedmioty/opg/page.tsx

Server component:
- loadOPGAtlas('opg_standard_01')
- loadOPGStructures('opg_standard_01')
- Renderuj OPGConfigScreen + OPGQuizView
- Stan config zarządzany przez client wrapper

Utwórz też: app/(dashboard)/przedmioty/opg/OPGPageClient.tsx
Client component łączący ConfigScreen i QuizView.
Logika:
- showQuiz = false → OPGConfigScreen
- showQuiz = true → OPGQuizView
- onStart: setConfig, setShowQuiz(true)
- onBack (z summary): setShowQuiz(false)
```

**Checklista:**
- [ ] Routing: `/przedmioty/opg` działa
- [ ] Config screen z 3 opcjami (mode, direction, count)
- [ ] Custom count input
- [ ] Server component ładuje dane z Supabase
- [ ] Client wrapper zarządza przejściem config → quiz → summary

---

### PROMPT 12 (opcjonalny): Integracja z FSRS

```
Jeśli chcemy FSRS na strukturach OPG:

1. W tabeli questions dodaj pytania typu 'opg_identify' per struktura
   - Generuj pytania raz, wstaw do questions z topic_id stacji materiałoznawstwa

2. Po odpowiedzi w OPGQuizView:
   - Wywołaj submitAnswer z features/session/api/submitAnswer.ts
   - Przekaż questionId, isCorrect, confidence (z fuzzyMatch.confidence), timeSpent

3. W loadOPGStructures dodaj join z user_question_progress
   - Pobierz next_review, is_leech per strukturę
   - Priorytetyzuj due/leech w generateOPGQuestions

To jest enhancement na Fazę 8 — na start quiz działa standalone bez FSRS.
```

---

## 4. Decyzje podjęte

| # | Decyzja | Wybór |
|---|---------|-------|
| D1 | Standalone czy stacja w symulacji? | Stacja materiałoznawstwa, route `/przedmioty/opg` |
| D2 | Ilość pytań | Konfigurowalne: 10/20/30/custom |
| D3 | FSRS | Tak, ale w Fazie 8 (opcjonalny prompt 12) |
| D4 | Kierunek pytania | Do wyboru: num→name, name→num, mix |
| D5 | Jedno czy wiele zdjęć | Jedno (atlas_id = 'opg_standard_01'), architektura gotowa na wiele |
| D6 | Enter = sprawdź | Tak, Enter + przycisk "Sprawdź" |
| D7 | Próby przy "blisko" | 2 próby, potem ❌ |

---

## Kolejność pracy

```
DZIEŃ 1: Dane
  → Mapper tool: zmapuj 30 struktur
  → SQL: migracja + seed atlas + seed struktur
  → Upload zdjęcia OPG

DZIEŃ 2: Engine
  → Prompt 1: types.ts
  → Prompt 2: fuzzyMatch.ts (skopiuj z doc)
  → Prompt 3: loadOPGData.ts
  → Prompt 4: generateQuestions.ts

DZIEŃ 3: UI (statyczne)
  → Prompt 5: useOPGQuiz hook
  → Prompt 6: OPGImage.tsx
  → Prompt 7: OPGMcqPanel.tsx

DZIEŃ 4: UI (interaktywne)
  → Prompt 8: OPGTextInputPanel.tsx
  → Prompt 9: OPGQuizProgress + OPGResultsSummary
  → Prompt 10: OPGQuizView.tsx

DZIEŃ 5: Integracja
  → Prompt 11: ConfigScreen + routing
  → Testy end-to-end
  → Fix bugs z Cursorom

DZIEŃ 6+ (nice to have):
  → Prompt 12: FSRS
  → Animacje, confetti, sound effects
  → Statystyki "najczęściej mylone struktury"
```
