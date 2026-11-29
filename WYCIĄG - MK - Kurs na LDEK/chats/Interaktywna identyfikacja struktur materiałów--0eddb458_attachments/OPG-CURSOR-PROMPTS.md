# Stacja OPG — Prompty do Cursora (Composer)

> Zasada: jeden prompt → jeden plik. Kopiuj prompt, wklej do Composera, sprawdź checklistę, idź dalej.
> Zdjęcie OPG musi być w `/public/images/opg/opg_standard_01.webp` przed startem.

---

## PROMPT 1: Typy TypeScript

```
Utwórz plik features/osce/lib/opg/types.ts

Zdefiniuj i wyeksportuj następujące typy:

export interface OPGStructure {
  id: string
  atlas_id: string
  structure_number: number
  name_pl: string
  name_pl_normalized: string
  accepted_aliases: string[]
  pos_x_pct: number
  pos_y_pct: number
  region: 'maxilla' | 'mandible' | 'tmj' | 'soft_tissue' | 'nasal' | 'other' | null
}

export interface OPGAtlas {
  id: string
  atlas_id: string
  image_url: string
  source_attribution: string | null
  width_px: number | null
  height_px: number | null
}

export type OPGQuizMode = 'mcq' | 'text_input'
export type OPGQuizDirection = 'number_to_name' | 'name_to_number' | 'mix'

export interface OPGQuestion {
  id: string
  targetStructure: OPGStructure
  direction: 'number_to_name' | 'name_to_number'
  mode: 'mcq' | 'text_input'
  distractors?: OPGStructure[] // only for MCQ, 3-4 items
}

export interface OPGAnswer {
  questionId: string
  isCorrect: boolean
  isClose: boolean
  attempts: number
  userInput: string
  timeSpentMs: number
}

export interface OPGQuizConfig {
  mode: OPGQuizMode
  direction: OPGQuizDirection
  count: number
  atlasId: string
}

Nie twórz żadnych komponentów. Tylko typy.
```

✅ Checklista:
- [ ] Plik `features/osce/lib/opg/types.ts` istnieje
- [ ] Wszystkie interfejsy wyeksportowane
- [ ] Brak importów (pure types)
- [ ] Brak pola `difficulty` nigdzie

---

## PROMPT 2: Fuzzy matching engine

```
Utwórz plik features/osce/lib/opg/fuzzyMatch.ts

Importuj OPGStructure z './types'.

Zaimplementuj i wyeksportuj:

1. normalizePolish(str: string): string
   - lowercase
   - trim
   - .normalize('NFD') + strip combining marks (/[\u0300-\u036f]/g)
   - ł → l (replace \u0142)
   - collapse whitespace do single space

2. levenshtein(a: string, b: string): number
   - Standardowy algorytm DP, zwraca edit distance

3. interface FuzzyMatchResult {
     isCorrect: boolean
     isClose: boolean
     normalizedInput: string
     matchedName: string | null
     confidence: number // 0–1
     correctedTypo: boolean
   }

4. fuzzyMatchStructure(input: string, target: OPGStructure): FuzzyMatchResult
   
   Logika (w tej kolejności):
   a) Exact match na name_pl_normalized → isCorrect, confidence 1
   b) Exact match na którymkolwiek z accepted_aliases (znormalizowanych) → isCorrect
   c) Levenshtein distance ≤ 1 → isCorrect, correctedTypo: true
   d) Similarity ratio (1 - dist/maxLen) ≥ 0.80 → isCorrect, correctedTypo: true
   e) Token-level match (rozbij na słowa, porównaj z tolerancją dist ≤ 1 per token) ≥ 0.80 → isCorrect, correctedTypo: true
   f) Ratio ≥ 0.65 OR tokenMatch ≥ 0.60 → isClose (nie correct, daj drugą szansę)
   g) Else → incorrect

Nie używaj żadnych zewnętrznych bibliotek. Nie twórz komponentów React.
```

✅ Checklista:
- [ ] Plik `features/osce/lib/opg/fuzzyMatch.ts` istnieje
- [ ] `normalizePolish('Kość jarzmowa')` → `'kosc jarzmowa'`
- [ ] `normalizePolish('Wyrostek zębodołowy')` → `'wyrostek zebodolowy'`
- [ ] `levenshtein('abc', 'abc')` → 0
- [ ] `levenshtein('abc', 'abd')` → 1
- [ ] Wyeksportowane: normalizePolish, levenshtein, fuzzyMatchStructure, FuzzyMatchResult

---

## PROMPT 3: Server loader

```
Utwórz plik features/osce/server/loadOPGData.ts

Dodaj "use server" na górze pliku.

Importuj createServerClient z '@/lib/supabase/server'.
Importuj typy OPGAtlas i OPGStructure z '../lib/opg/types'.

Dwie funkcje:

1. export async function loadOPGAtlas(atlasId: string): Promise<OPGAtlas | null>
   - const supabase = await createServerClient()
   - SELECT * FROM opg_atlas_images WHERE atlas_id = $atlasId
   - Zwróć pierwszy wiersz lub null

2. export async function loadOPGStructures(atlasId: string): Promise<OPGStructure[]>
   - const supabase = await createServerClient()
   - SELECT * FROM opg_structures WHERE atlas_id = $atlasId ORDER BY structure_number ASC
   - Zwróć tablicę

Wzoruj się na istniejącym loaderze features/osce/server/loadOsceStations.ts (sprawdź jak tam wygląda tworzenie klienta Supabase i obsługa błędów).

W przypadku błędu rzuć throw new Error z opisem.
```

✅ Checklista:
- [ ] Plik `features/osce/server/loadOPGData.ts` istnieje
- [ ] `"use server"` na górze
- [ ] Użycie `createServerClient` zgodne z resztą projektu
- [ ] loadOPGAtlas zwraca `OPGAtlas | null`
- [ ] loadOPGStructures zwraca `OPGStructure[]` posortowane po structure_number

---

## PROMPT 4: Generator pytań

```
Utwórz plik features/osce/lib/opg/generateQuestions.ts

Importuj OPGQuizConfig, OPGQuestion, OPGStructure z './types'.

Wyeksportuj funkcję:

export function generateOPGQuestions(
  config: OPGQuizConfig,
  structures: OPGStructure[]
): OPGQuestion[]

Logika:
1. Skopiuj i wymieszaj (shuffle) tablicę structures
2. Weź pierwsze config.count elementów (lub wszystkie jeśli count > length)
3. Dla każdej struktury utwórz OPGQuestion:
   a. id: crypto.randomUUID()
   b. direction:
      - config.direction === 'mix' → losuj 50/50 między 'number_to_name' i 'name_to_number'
      - inaczej: config.direction
   c. mode: config.mode
   d. Jeśli mode === 'mcq': dobierz 3 dystraktory
      - Najpierw szukaj struktur z tego samego regionu (target.region)
      - Jeśli za mało (< 3 z tego regionu), dobierz z reszty puli
      - Nigdy nie wybieraj samego targeta jako dystraktora
      - Shuffle dystraktory
4. Zwróć tablicę OPGQuestion[]

Helper: Fisher-Yates shuffle (zaimplementuj lokalnie, nie importuj bibliotek)
```

✅ Checklista:
- [ ] Plik istnieje
- [ ] Dystraktory preferują ten sam region
- [ ] Target nigdy nie jest dystraktorem
- [ ] Fisher-Yates shuffle zaimplementowany
- [ ] config.direction === 'mix' daje ~50/50 split
- [ ] Generuje unikalne id per pytanie
- [ ] Brak referencji do difficulty

---

## PROMPT 5: Hook useOPGQuiz

```
Utwórz plik features/osce/components/opg/useOPGQuiz.ts

Import useState, useCallback z 'react'.
Import typów z '../../lib/opg/types'.
Import fuzzyMatchStructure, FuzzyMatchResult z '../../lib/opg/fuzzyMatch'.
Import generateOPGQuestions z '../../lib/opg/generateQuestions'.

Hook:

export function useOPGQuiz() {
  // Stan:
  // - questions: OPGQuestion[]
  // - currentIndex: number
  // - answers: OPGAnswer[]
  // - phase: 'question' | 'feedback' | 'summary'
  // - attemptsLeft: number (startuje od 2 przy każdym nowym pytaniu)
  // - questionStartTime: number (Date.now() przy starcie pytania)
  // - lastFeedback: { isCorrect: boolean, isClose: boolean, correctAnswer: string, correctedTypo: boolean } | null
  // - config: OPGQuizConfig | null

  // Akcje (useCallback):

  // initQuiz(config: OPGQuizConfig, structures: OPGStructure[])
  //   → generateOPGQuestions, reset stanu, phase='question', currentIndex=0, attemptsLeft=2

  // submitMcqAnswer(selectedStructureNumber: number)
  //   → sprawdź czy selectedStructureNumber === currentQuestion.targetStructure.structure_number
  //   → zapisz OPGAnswer, ustaw lastFeedback, phase='feedback'

  // submitTextAnswer(input: string)
  //   → wywołaj fuzzyMatchStructure(input, currentQuestion.targetStructure)
  //   → Jeśli isCorrect: zapisz OPGAnswer(isCorrect=true), phase='feedback'
  //   → Jeśli isClose && attemptsLeft > 0: zmniejsz attemptsLeft, ustaw feedback "blisko", NIE zmieniaj phase (zostań na 'question')
  //   → Jeśli !isCorrect || (isClose && attemptsLeft === 0): zapisz OPGAnswer(isCorrect=false), phase='feedback'

  // nextQuestion()
  //   → currentIndex++, attemptsLeft=2, questionStartTime=Date.now(), lastFeedback=null
  //   → Jeśli currentIndex >= questions.length: phase='summary'
  //   → Inaczej: phase='question'

  // getCurrentQuestion(): OPGQuestion | null
  //   → questions[currentIndex] lub null

  // getCorrectCount(): number
  //   → answers.filter(a => a.isCorrect).length

  // return { questions, currentIndex, answers, phase, attemptsLeft, lastFeedback, config,
  //          initQuiz, submitMcqAnswer, submitTextAnswer, nextQuestion,
  //          getCurrentQuestion, getCorrectCount }
}

Czas per pytanie: timeSpentMs = Date.now() - questionStartTime (zapisz w OPGAnswer).
```

✅ Checklista:
- [ ] Hook `useOPGQuiz` wyeksportowany
- [ ] initQuiz resetuje cały stan
- [ ] submitTextAnswer obsługuje 3 ścieżki: correct / close / incorrect
- [ ] attemptsLeft = 2 przy każdym nowym pytaniu, dekrementowany przy "blisko"
- [ ] nextQuestion przechodzi do 'summary' po ostatnim pytaniu
- [ ] timeSpentMs mierzony per pytanie
- [ ] Brak referencji do difficulty

---

## PROMPT 6: Komponent OPGImage

```
Utwórz plik features/osce/components/opg/OPGImage.tsx

"use client" na górze.

Import { motion } z 'framer-motion'.
Import OPGStructure z '../../lib/opg/types'.

Props:
  imageUrl: string
  structures: OPGStructure[]
  activeStructureNumber: number | null
  showNumbers: boolean  // false ukrywa WSZYSTKIE numerki

Komponent:

1. Kontener: position relative, width 100%
2. <img src={imageUrl}> — width 100%, display block, border-radius 8px
3. Jeśli showNumbers:
   Dla każdej struktury renderuj div z pozycją absolutną:
   - left: `${s.pos_x_pct}%`, top: `${s.pos_y_pct}%`
   - transform: translate(-50%, -50%)
   - Wyświetla structure_number

4. Aktywny numerek (structure_number === activeStructureNumber):
   - Użyj <motion.div> z animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}
   - Rozmiar: 28px × 28px, border-radius 50%
   - Background: rgba(0, 42, 39, 0.9)
   - Border: 2px solid #C9A84C
   - Color: #C9A84C
   - Font: 12px bold
   - z-index: 10

5. Nieaktywne numerki:
   - Rozmiar: 20px × 20px, border-radius 50%
   - Background: rgba(0, 42, 39, 0.6)
   - Border: 1px solid rgba(201, 168, 76, 0.3)
   - Color: rgba(201, 168, 76, 0.5)
   - Font: 10px
   - z-index: 1

6. showNumbers === false → nie renderuj żadnych overlayów, tylko zdjęcie

Nie twórz żadnych innych komponentów w tym pliku.
```

✅ Checklista:
- [ ] "use client" na górze
- [ ] Zdjęcie responsive (width 100%)
- [ ] Numerki pozycjonowane procentowo (pos_x_pct, pos_y_pct)
- [ ] Aktywny numerek pulsuje (Framer Motion)
- [ ] Nieaktywne numerki przyciemnione
- [ ] showNumbers=false ukrywa overlaye
- [ ] Brak hardcoded wymiarów zdjęcia

---

## PROMPT 7: Panel MCQ

```
Utwórz plik features/osce/components/opg/OPGMcqPanel.tsx

"use client" na górze.

Import { motion } z 'framer-motion'.
Import OPGQuestion, OPGStructure z '../../lib/opg/types'.

Props:
  question: OPGQuestion
  onAnswer: (selectedNumber: number) => void
  feedback: { isCorrect: boolean; correctAnswer: string } | null
  disabled: boolean

Komponent:

1. Przygotuj opcje:
   - options = [question.targetStructure, ...(question.distractors || [])]
   - Shuffle opcje (ale stabilnie per question.id — użyj question.id jako seed lub shuffle raz w useMemo)

2. Nagłówek zależy od direction:
   - 'number_to_name': "Struktura oznaczona numerem {N} to:"
   - 'name_to_number': "Wskaż numer struktury: {nazwa}"

3. Przyciski:
   - Renderuj opcje jako <motion.button>
   - Każdy przycisk wyświetla:
     * direction 'number_to_name' → nazwę struktury (name_pl)
     * direction 'name_to_number' → numer struktury (structure_number)
   - onClick → onAnswer(option.structure_number)
   - disabled={disabled}

4. Feedback (gdy feedback !== null):
   - Poprawna odpowiedź: tło #1a3a2a, border #367368
   - Błędna wybrana: tło #3a1a1a, border #c94c4c
   - Poprawna (jeśli user się pomylił): pokaż z tłem #1a3a2a

5. Styl przycisków (stan normalny):
   - width: 100%, padding: 12px 16px
   - background: rgba(54, 115, 104, 0.08)
   - border: 1px solid rgba(54, 115, 104, 0.2)
   - border-radius: 8px
   - color: inherit, text-align: left
   - cursor: pointer (disabled → default)
   - margin-bottom: 8px
   - Hover: background rgba(54, 115, 104, 0.15)

6. Animacja: stagger wejścia opcji (initial opacity 0, animate opacity 1, delay index * 0.05)
```

✅ Checklista:
- [ ] Oba kierunki (num→name, name→num) obsłużone
- [ ] Opcje w losowej kolejności
- [ ] Feedback: poprawna zielona, błędna czerwona
- [ ] disabled blokuje klikanie
- [ ] Stagger animacja wejścia

---

## PROMPT 8: Panel wpisywania

```
Utwórz plik features/osce/components/opg/OPGTextInputPanel.tsx

"use client" na górze.

Import { useState, useRef, useEffect } z 'react'.
Import OPGQuestion z '../../lib/opg/types'.

Props:
  question: OPGQuestion
  onAnswer: (input: string) => void
  feedback: { isCorrect: boolean; isClose: boolean; correctAnswer: string; correctedTypo: boolean } | null
  attemptsLeft: number
  disabled: boolean

Komponent:

1. Lokalny stan: inputValue (string), kontrolowany input

2. Nagłówek:
   - 'number_to_name': "Struktura nr {N} — wpisz nazwę:"
   - 'name_to_number': "Wpisz numer struktury: {nazwa}"

3. Input:
   - <input type="text"> — autofocus (useRef + useEffect)
   - value={inputValue}, onChange → setInputValue
   - onKeyDown: Enter → submit (jeśli inputValue.trim() nie jest pusty i !disabled)
   - placeholder: "Wpisz odpowiedź..."
   - Styl: width 100%, padding 12px, border-radius 8px, border 1px solid rgba(201,168,76,0.3)
   - Background: rgba(0,42,39,0.3)
   - Color: inherit

4. Przycisk "Sprawdź":
   - Pod inputem
   - onClick → onAnswer(inputValue.trim()), setInputValue('')
   - disabled={disabled || !inputValue.trim()}

5. Feedback (pod przyciskiem, gdy feedback !== null):
   - isCorrect && !correctedTypo:
     → Zielony tekst: "✓ Poprawnie!"
   - isCorrect && correctedTypo:
     → Zielony tekst: "✓ Poprawnie! (literówka skorygowana)"
     → Pod spodem: "Prawidłowa nazwa: {correctAnswer}"
   - isClose (attemptsLeft > 0):
     → Złoty/amber tekst: "○ Blisko! Spróbuj jeszcze raz ({attemptsLeft} próby)"
     → Input NIE jest disabled, user może pisać dalej
   - !isCorrect && !isClose:
     → Czerwony tekst: "✗ Niepoprawnie."
     → Pod spodem: "Prawidłowa odpowiedź: {correctAnswer}"

6. Gdy feedback.isClose → NIE czyść inputa (user poprawia odpowiedź)
   Gdy feedback.isCorrect lub (!isCorrect && !isClose) → input disabled

7. Reset inputValue do '' kiedy question.id się zmieni (useEffect z [question.id])
```

✅ Checklista:
- [ ] Enter submits
- [ ] Autofocus na inpucie (useRef + focus())
- [ ] 3 stany feedbacku: correct, close, incorrect
- [ ] Przy "blisko" input zostaje aktywny, wartość nie jest czyszczona
- [ ] Input czyści się przy zmianie pytania (question.id)
- [ ] Przycisk "Sprawdź" disabled gdy puste pole

---

## PROMPT 9: Progress bar + Podsumowanie

```
Utwórz DWA pliki:

=== PLIK 1: features/osce/components/opg/OPGQuizProgress.tsx ===

"use client" na górze.

Props:
  currentIndex: number
  totalQuestions: number
  correctCount: number

Renderuj:
- Kontener: flex, justify-between, align-center, margin-bottom 16px
- Lewa strona: "{currentIndex + 1}/{totalQuestions}"
- Prawa strona: "{correctCount} poprawnych" (kolor zielony jeśli > 0)
- Pod spodem: progress bar
  - Tło: rgba(201,168,76, 0.15)
  - Wypełnienie: #C9A84C, width = ((currentIndex) / totalQuestions) * 100 + '%'
  - Height: 4px, border-radius: 2px
  - Transition: width 0.3s ease

=== PLIK 2: features/osce/components/opg/OPGResultsSummary.tsx ===

"use client" na górze.

Import OPGAnswer, OPGQuestion z '../../lib/opg/types'.

Props:
  answers: OPGAnswer[]
  questions: OPGQuestion[]
  onRetry: () => void
  onRetryWrong: () => void
  onBack: () => void

Renderuj:

1. Hero: duża liczba wyniku procentowego
   - Math.round((correct / total) * 100) + '%'
   - Pod spodem: "{correct} z {total} poprawnych"
   - Kolor liczby: >=80% złoty (#C9A84C), >=50% biały, <50% czerwony

2. Lista pytań:
   - Dla każdego answer (po indeksie łącz z questions):
   - Ikona: ✓ (zielona) lub ✗ (czerwona)
   - Tekst: "Nr {structure_number} — {name_pl}"
   - Jeśli błędne: pokaż "Twoja odpowiedź: {userInput}"

3. Trzy przyciski:
   a. "Powtórz quiz" → onRetry (styl: border złoty, pełna szerokość)
   b. "Powtórz błędne ({wrongCount})" → onRetryWrong
      - disabled jeśli wrongCount === 0
   c. "Wróć do przedmiotów" → onBack (styl: subtle, text only)

Styl: ciemny theme — tło #002A27, złoty #C9A84C, sage #367368
```

✅ Checklista:
- [ ] Oba pliki istnieją
- [ ] Progress bar animowany (transition)
- [ ] Wynik procentowy wyróżniony (duży font)
- [ ] Lista pytań z ikonami ✓/✗
- [ ] "Powtórz błędne" disabled przy 100%
- [ ] Kolory zgodne z design systemem (#002A27, #C9A84C, #367368)

---

## PROMPT 10: OPGQuizView — główny kontener

```
Utwórz plik features/osce/components/opg/OPGQuizView.tsx

"use client" na górze.

Import wszystkich komponentów z tego folderu:
- useOPGQuiz z './useOPGQuiz'
- OPGImage z './OPGImage'
- OPGMcqPanel z './OPGMcqPanel'
- OPGTextInputPanel z './OPGTextInputPanel'
- OPGQuizProgress z './OPGQuizProgress'
- OPGResultsSummary z './OPGResultsSummary'

Import typów z '../../lib/opg/types'.

Props:
  atlas: OPGAtlas
  structures: OPGStructure[]
  initialConfig: OPGQuizConfig
  onBack: () => void

Komponent:

1. Wywołaj const quiz = useOPGQuiz()
2. useEffect na mount: quiz.initQuiz(initialConfig, structures)

3. Renderuj na podstawie quiz.phase:

--- phase === 'question' lub 'feedback': ---

Layout (flex):
- Desktop (min-width 768px): flex-row, gap 24px
  - Lewa kolumna (flex 3): OPGImage
  - Prawa kolumna (flex 2): panel
- Mobile: flex-column

Góra: <OPGQuizProgress>

OPGImage:
  imageUrl = atlas.image_url
  structures = structures
  activeStructureNumber = currentQuestion?.targetStructure.structure_number ?? null
  showNumbers = currentQuestion?.direction === 'number_to_name'

Panel (prawa kolumna):
  Jeśli currentQuestion.mode === 'mcq':
    <OPGMcqPanel
      question={currentQuestion}
      onAnswer={quiz.submitMcqAnswer}
      feedback={quiz.phase === 'feedback' ? { isCorrect: quiz.lastFeedback.isCorrect, correctAnswer: quiz.lastFeedback.correctAnswer } : null}
      disabled={quiz.phase === 'feedback'}
    />
  Jeśli currentQuestion.mode === 'text_input':
    <OPGTextInputPanel
      question={currentQuestion}
      onAnswer={quiz.submitTextAnswer}
      feedback={quiz.lastFeedback}
      attemptsLeft={quiz.attemptsLeft}
      disabled={quiz.phase === 'feedback' && !quiz.lastFeedback?.isClose}
    />

Jeśli phase === 'feedback' && !lastFeedback?.isClose:
  Przycisk "Dalej →" → quiz.nextQuestion()
  Albo: auto-transition po 2s (setTimeout w useEffect)

--- phase === 'summary': ---

<OPGResultsSummary
  answers={quiz.answers}
  questions={quiz.questions}
  onRetry={() => quiz.initQuiz(initialConfig, structures)}
  onRetryWrong={() => { /* TODO: filter wrong, reinit */ }}
  onBack={onBack}
/>
```

✅ Checklista:
- [ ] initQuiz wywoływany na mount
- [ ] Layout responsive (flex-row desktop, flex-column mobile)
- [ ] Przełączanie MCQ / TextInput na podstawie mode
- [ ] showNumbers = true tylko dla direction 'number_to_name'
- [ ] Przycisk "Dalej" pojawia się w phase 'feedback'
- [ ] Summary renderowany w phase 'summary'
- [ ] onBack przekazany do summary

---

## PROMPT 11: Ekran konfiguracji

```
Utwórz plik features/osce/components/opg/OPGConfigScreen.tsx

"use client" na górze.

Import { useState } z 'react'.
Import OPGQuizConfig z '../../lib/opg/types'.

Props:
  onStart: (config: OPGQuizConfig) => void

Komponent — formularz wyboru ustawień quizu:

1. Tryb odpowiedzi:
   - Dwa przyciski-karty: "Test (a/b/c/d)" | "Wpisywanie"
   - Stan: selectedMode: 'mcq' | 'text_input'
   - Aktywny przycisk: border #C9A84C, background rgba(201,168,76,0.1)
   - Nieaktywny: border rgba(54,115,104,0.2)

2. Kierunek pytania:
   - Trzy przyciski: "Numerki → Nazwy" | "Nazwy → Numerki" | "Mix"
   - Stan: selectedDirection: 'number_to_name' | 'name_to_number' | 'mix'

3. Ilość pytań:
   - Cztery przyciski: "10" | "20" | "30" | "Własne"
   - Stan: selectedCount: number
   - Jeśli "Własne" aktywne → pokaż <input type="number" min={1} max={30}>

4. Przycisk START:
   - Pełna szerokość, duży (padding 16px)
   - Background: #C9A84C, color: #002A27, font-weight bold
   - Border-radius: 12px
   - onClick → onStart({ mode: selectedMode, direction: selectedDirection, count: selectedCount, atlasId: 'opg_standard_01' })

Styl: dark theme, sekcje oddzielone gap 24px
Nagłówki sekcji: 14px, uppercase, letter-spacing 1px, color rgba(201,168,76,0.6)
```

✅ Checklista:
- [ ] 3 sekcje: tryb, kierunek, ilość
- [ ] Toggle-buttons z wizualnym feedbackiem (active vs inactive)
- [ ] Custom count input pojawia się po wybraniu "Własne"
- [ ] Przycisk START generuje OPGQuizConfig
- [ ] atlasId hardcoded na 'opg_standard_01'

---

## PROMPT 12: Routing + client wrapper

```
Utwórz TRZY pliki:

=== PLIK 1: features/osce/components/opg/index.ts ===

Barrel export:
export { default as OPGConfigScreen } from './OPGConfigScreen'
export { default as OPGQuizView } from './OPGQuizView'

(Dostosuj default/named exporty do tego co wygenerowały poprzednie prompty)

=== PLIK 2: app/(dashboard)/przedmioty/opg/OPGPageClient.tsx ===

"use client" na górze.

Import { useState } z 'react'.
Import OPGQuizConfig, OPGAtlas, OPGStructure z '@/features/osce/lib/opg/types'.
Import OPGConfigScreen z '@/features/osce/components/opg/OPGConfigScreen'.
Import OPGQuizView z '@/features/osce/components/opg/OPGQuizView'.
Import { useRouter } z 'next/navigation'.

Props:
  atlas: OPGAtlas
  structures: OPGStructure[]

Komponent:
- Stan: config: OPGQuizConfig | null (startuje jako null)
- const router = useRouter()

- Jeśli config === null:
  → <OPGConfigScreen onStart={(c) => setConfig(c)} />

- Jeśli config !== null:
  → <OPGQuizView
      atlas={atlas}
      structures={structures}
      initialConfig={config}
      onBack={() => setConfig(null)}
    />

=== PLIK 3: app/(dashboard)/przedmioty/opg/page.tsx ===

Server component (BEZ "use client").

Import loadOPGAtlas, loadOPGStructures z '@/features/osce/server/loadOPGData'.
Import OPGPageClient z './OPGPageClient'.

export default async function OPGPage() {
  const atlas = await loadOPGAtlas('opg_standard_01')
  const structures = await loadOPGStructures('opg_standard_01')

  if (!atlas) {
    return <div>Atlas OPG nie znaleziony.</div>
  }

  return <OPGPageClient atlas={atlas} structures={structures} />
}
```

✅ Checklista:
- [ ] Route `/przedmioty/opg` działa
- [ ] Server component ładuje dane z Supabase
- [ ] Client wrapper przełącza config screen ↔ quiz
- [ ] onBack wraca do config screen (nie do innej strony)
- [ ] Barrel export nie powoduje circular imports

---

## Kolejność na timeline

```
DZIEŃ 1 (dane — DONE ✅):
  ✅ Mapper: zmapowane 30 struktur
  ✅ SQL: migracja + seed odpalony

DZIEŃ 2 (engine):
  → Prompt 1: types.ts
  → Prompt 2: fuzzyMatch.ts
  → Prompt 3: loadOPGData.ts
  → Prompt 4: generateQuestions.ts

DZIEŃ 3 (UI core):
  → Prompt 5: useOPGQuiz hook
  → Prompt 6: OPGImage.tsx
  → Prompt 7: OPGMcqPanel.tsx

DZIEŃ 4 (UI complete):
  → Prompt 8: OPGTextInputPanel.tsx
  → Prompt 9: Progress + Summary
  → Prompt 10: OPGQuizView.tsx

DZIEŃ 5 (integration):
  → Prompt 11: ConfigScreen
  → Prompt 12: Routing + wrapper
  → Testy E2E, bugfixing
```
