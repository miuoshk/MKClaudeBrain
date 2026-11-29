# Cursor Composer Prompt — Ujednolicenie wyglądu OSCE z Sesją nauki

Pytania w module OSCE (otwierane bezpośrednio przez `/osce/[stationId]/[topicId]`) wyglądają inaczej niż te same pytania w sesji nauki. Cel: OSCE single-choice ma wyglądać tak samo jak sesja nauki.

**Referencja**: Wzorcowy wygląd to ten z sesji nauki — plik `features/session/components/SessionQuestionOptions.tsx` i `features/session/components/QuestionCard.tsx`. Tam opcje mają:
- Literki A/B/C/D/E w kółku po lewej stronie
- Tekst wyrównany do lewej (`text-left`)
- Odpowiednia wysokość bez wymuszanego `min-h-[5.5rem]`
- Po sprawdzeniu: zielone/czerwone obramowanie + badge z pozycji trudności + wyjaśnienie

**Problem**: `features/osce/components/QuestionCard.tsx` ma opcje centered, bez literek, z `text-center`, `min-h-[5.5rem]`, `justify-center`.

---

## Krok 1: Ujednolicij styl opcji w OSCE QuestionCard

W pliku `features/osce/components/QuestionCard.tsx`:

### 1a) Dodaj literki A/B/C/D/E

Przed tekstem opcji dodaj badge z literą. Użyj indeksu z `shuffledOptions.map((opt, idx) => ...)`:

```tsx
const letter = String.fromCharCode(65 + idx); // A, B, C, D, E...
```

Dodaj element:
```tsx
<span className={cn(
  "flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-body-sm",
  // default
  "border-brand-sage/50 bg-brand-bg text-brand-sage",
  // revealed correct
  revealed && isCorrect && "border-success bg-success/15 text-success",
  // revealed selected wrong
  revealed && isSelected && !isCorrect && "border-error bg-error/15 text-error",
)}>
  {letter}
</span>
```

### 1b) Zmień layout opcji na left-aligned

Zmień `optionSurfaceClass`:
- Zamień `items-center justify-center text-center` na `items-center gap-3 text-left`
- Usuń `min-h-[5.5rem]`
- Dodaj `min-h-[3.5rem]`

Zmień wewnętrzny `<span>` z opcją tekstu:
- Zamień `<span className="w-full hyphens-auto break-words">{opt.text}</span>` na `<span className="flex-1 hyphens-auto break-words">{opt.text}</span>`

### 1c) Dodaj badge trudności (jeśli dane są dostępne)

Jeśli `question` ma pole `difficulty` lub `source_code`, dodaj je nad tekstem pytania — tak jak w sesji nauki (mały pill badge, np. `"Trudne"` w czerwonym, `"Łatwe"` w zielonym, `"Średnie"` w żółtym).

Jeśli typ `OsceQuestionCardQuestion` nie ma pola `difficulty`, dodaj je jako opcjonalne:
```ts
difficulty?: "latwe" | "srednie" | "trudne" | null;
```

i renderuj badge:
```tsx
{question.difficulty ? (
  <span className={cn(
    "inline-block rounded-pill px-3 py-1 font-body text-body-xs font-medium mb-4",
    question.difficulty === "latwe" && "border border-success/30 text-success",
    question.difficulty === "srednie" && "border border-warning/30 text-warning",
    question.difficulty === "trudne" && "border border-error/30 text-error",
  )}>
    {question.difficulty === "latwe" ? "Łatwe" : question.difficulty === "srednie" ? "Średnie" : "Trudne"}
  </span>
) : null}
```

Commit: `fix: align OSCE QuestionCard styling with Session view`

---

## Krok 2: Dodaj akcje pod pytaniem OSCE (Zgłoś błąd / Zapisz / Dyskusja)

Obecnie pytania OSCE nie mają sekcji `SessionQuestionActions` (Zgłoś błąd, Zapisz, Dyskusja). Dodaj ją.

W `features/osce/components/QuestionCard.tsx`, po bloku explanation (po `AnimatePresence`), dodaj:

```tsx
import { SessionQuestionActions } from "@/features/session/components/SessionQuestionActions";
```

I w renderze, pod sekcją wyjaśnienia (ale przed przyciskiem "Następne pytanie"):

```tsx
{revealed ? (
  <SessionQuestionActions questionId={question.id} questionText={question.text} />
) : null}
```

**UWAGA**: To jest cross-feature import (`osce` → `session`). To jedyny dopuszczalny wyjątek — alternatywnie przenieś `SessionQuestionActions` do `features/shared/components/QuestionActions.tsx` i importuj z shared zarówno w session jak i osce. Wybierz to drugie rozwiązanie (przenieś do shared), żeby zachować zasadę zero cross-feature imports.

Czyli:
1. Przenieś `features/session/components/SessionQuestionActions.tsx` → `features/shared/components/QuestionActions.tsx`
2. Zmień nazwę eksportu na `QuestionActions`
3. Zaktualizuj import w `features/session/components/SessionQuestionContent.tsx`
4. Dodaj import w `features/osce/components/QuestionCard.tsx`

Commit: `refactor: move QuestionActions to shared, add to OSCE QuestionCard`

---

## Krok 3: Ujednolicij styl opcji w pozostałych komponentach OSCE

Sprawdź czy `OrderingQuestion`, `ConversionDrillQuestion`, `ImageIdentifyQuestion` mają spójny styl z sesją. Te komponenty mają specyficzny UI (drag-and-drop, timer, hotspoty) więc nie trzeba ich zmieniać na identyczne z sesją — ale upewnij się, że:

- Fonty są spójne (`font-body text-body-md` lub `text-body-lg`)
- Border radius jest spójny (`rounded-card` na kartach, `rounded-btn` na buttonach)
- Kolory interaktywne są spójne (`border-brand-sage/50`, `hover:border-brand-gold`)

Jeśli wszystko jest spójne — skip this step. Jeśli znajdziesz niespójności — napraw je.

Commit (jeśli zmiany): `fix: normalize OSCE component styling consistency`

---

Po zakończeniu wylistuj commity i pokaż screenshot różnicy (before/after) jeśli to możliwe.
