# Cursor Prompt — Sesja, progress, shuffle, OSCE sidebar

Wykonaj po kolei. Każdy krok = osobny commit. Nie dodawaj nowych features, nie zmieniaj wyglądu poza tym co opisano.

---

## Krok 1: Napraw zacinanie się na ostatnim pytaniu

Problem: Na ostatnim pytaniu sesji, po kliknięciu poziomu trudności (confidence), UI się zacina na kilka sekund, bo `handleConfidenceAndNext` robi `await submitAnswerWithRetry(payload)` (do 3 retries po 400-1200ms) synchronicznie, blokując UI. Brak jakiegokolwiek loading state.

Plik: `features/session/hooks/useSessionStudyFlow.ts`

### 1a) Dodaj loading state

W `features/session/components/SessionStudyView.tsx`:
- Dodaj state: `const [submitting, setSubmitting] = useState(false);`
- Owiń wywołanie `handleConfidenceAndNext` w loading:

```ts
const wrappedConfidenceAndNext = useCallback(
  async (c: Confidence) => {
    if (submitting) return;
    setSubmitting(true);
    await handleConfidenceAndNext(c);
    setSubmitting(false);
  },
  [handleConfidenceAndNext, submitting],
);
```

- Przekaż `wrappedConfidenceAndNext` zamiast `handleConfidenceAndNext` do `SessionQuestionContent` (prop `onConfidenceAndNext`)
- Przekaż `submitting` do `SessionQuestionContent` jako nowy prop `submitting`

### 1b) Zablokuj przyciski confidence gdy submitting

W `features/session/components/SessionQuestionContent.tsx`:
- Dodaj prop `submitting?: boolean`
- Przekaż go do komponentu confidence bar

W `features/session/components/SessionConfidenceBar.tsx`:
- Dodaj prop `disabled?: boolean`
- Na trzech przyciskach confidence ("Nie wiedziałem", "Trochę wiedziałem", "Wiedziałem na pewno") dodaj `disabled={disabled}`
- Gdy `disabled`, zmień tekst na spinner lub "Zapisywanie..." na środkowym przycisku

### 1c) Dodaj automatyczny timeout na ekran podsumowania

W `useSessionStudyFlow.ts`, w bloku `isLast`:

Zamiast czekać na `submitAnswerWithRetry` bez limitu czasu, dodaj race z timeoutem:

```ts
if (isLast) {
  s.completeCurrentAndGoNext(newAnswer);

  // Fire-and-forget submit, nawiguj natychmiast do podsumowania
  const allAnswers = [...s.answers, newAnswer];
  const summary = buildClientSessionSummary({ ... });
  pushSummaryAndNavigate(summary);

  // Submit w tle
  void submitAnswerWithRetry(payload).catch(() => {});
  scheduleServerSessionComplete(sessionId, sessionStart.current);
  return;
}
```

To znaczy: na ostatnim pytaniu zachowaj się tak samo jak na nie-ostatnim — fire-and-forget submit, nawiguj natychmiast. Nie czekaj na odpowiedź serwera. Summary jest budowane client-side.

Commit: `fix: prevent UI freeze on last question confidence selection`

---

## Krok 2: Obliczaj faktyczny progress przedmiotów

Problem: `mastery_percentage` jest hardcoded na `0` w `buildKnnpSubjectsList.ts`. Student widzi 0% mimo przerobienia 82% pytań.

### 2a) Pobierz dane postępu z `user_answers`

W `features/subjects/server/loadKnnpSubjects.ts`, po pobraniu katalogu, dodaj query na postęp:

```ts
// Policz unikalne pytania, na które user odpowiedział, per subject
const { data: progressRows } = await supabase
  .from("user_answers")
  .select("question_id, questions!inner(topic_id, topics!inner(subject_id))")
  .eq("user_id", user.id);
```

Jeśli tabela `user_answers` NIE ISTNIEJE, sprawdź czy istnieje inna tabela z odpowiedziami użytkownika (np. `session_answers`, `study_session_answers`). Sprawdź schemat:

```
grep -i "answer" supabase-schema.sql
```

Jeśli odpowiedzi są przechowywane inaczej (np. w `study_sessions.question_ids`), dostosuj query.

### 2b) Oblicz mastery per subject

Po pobraniu progressRows, policz unikalne `question_id` per `subject_id`:

```ts
const answeredPerSubject = new Map<string, Set<string>>();
for (const row of progressRows ?? []) {
  const subjectId = row.questions?.topics?.subject_id;
  if (!subjectId) continue;
  if (!answeredPerSubject.has(subjectId)) answeredPerSubject.set(subjectId, new Set());
  answeredPerSubject.get(subjectId)!.add(row.question_id);
}
```

### 2c) Przekaż do buildKnnpSubjectsList

Zmień sygnaturę `buildKnnpSubjectsList`:

```ts
export function buildKnnpSubjectsList(
  catalog: KnnpCatalogRows,
  answeredPerSubject?: Map<string, Set<string>>,
)
```

Wewnątrz, zamiast `mastery_percentage: 0`:

```ts
const answered = answeredPerSubject?.get(row.id)?.size ?? 0;
const mastery_percentage = questionCount > 0
  ? Math.round((answered / questionCount) * 100)
  : 0;
```

Commit: `feat: calculate real mastery percentage from user answers`

---

## Krok 3: Pokaż WSZYSTKIE tematy — nawet te z 0 pytań

Problem: Tematy z `question_count = 0` nie pojawiają się (albo nie istnieją w bazie).

Plik: `features/subjects/components/TopicCard.tsx`

Upewnij się, że `TopicCard` renderuje się nawet gdy `topic.question_count === 0`. Jeśli pytań jest 0, pokaż wizualnie:
- Tekst "Brak pytań" w kolorze `text-muted`
- Przycisk "Rozpocznij" ma być `disabled` i `opacity-50`
- Badge "Wkrótce" obok nazwy tematu w kolorze `text-brand-gold text-body-xs`

NIE filtruj topiców w `TopicGrid` ani `loadSubjectDashboard` po `question_count`. Wszystkie mają być widoczne.

Commit: `fix: show all topics including those with 0 questions`

---

## Krok 4: Shuffluj opcje odpowiedzi w sesji nauki

Problem: Opcje A-E są zawsze w tej samej kolejności. Muszą być losowane.

### 4a) Dodaj shuffle do mapowania pytań

W `features/session/lib/mapSessionQuestion.ts`, dodaj shuffle opcji:

```ts
function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
```

W `mapRowToSessionQuestion`, po zbudowaniu `options`, zamień:
```ts
options,
```
na:
```ts
options: shuffleArray(options),
```

To shuffluje opcje na etapie ładowania pytań. `correctOptionId` jest przechowywane osobno (nie zależy od kolejności), więc logika sprawdzania poprawności nie jest naruszona.

### 4b) NIE shuffluj pytań jeśli mode === "katalog"

W `startSession.ts`, pytania w trybie katalogu nie powinny być shufflowane (zachowaj obecne zachowanie). W trybie "inteligentna" i "przeglad" pytania już SĄ shufflowane — to OK.

Commit: `feat: shuffle answer options in session questions`

---

## Krok 5: Usuń OSCE z paska bocznego

Problem: "Kurs na OSCE" jest osobną zakładką w sidebarze. Ma być dostępne WEWNĄTRZ "Moje przedmioty" jako normalny przedmiot (card), nie osobna nawigacja.

W `features/shared/components/SidebarPanel.tsx`, usuń blok:

```tsx
<SidebarLink
  href="/osce"
  label="Kurs na OSCE"
  icon={ClipboardCheck}
  collapsed={collapsed && !mobile}
/>
```

Usuń też import `ClipboardCheck` z lucide-react jeśli nie jest używany nigdzie indziej w tym pliku.

Commit: `fix: remove OSCE from sidebar navigation`

---

## Krok 6: Upewnij się, że OSCE jest widoczne jako karta przedmiotu

Problem: OSCE (`stoma-osce`) powinno pojawić się jako karta w "Moje przedmioty" na roku 2 stomatologii.

Sprawdź:
1. Czy `stoma-osce` istnieje w `scripts/seed-subjects-curriculum.sql` — TAK, jest (`year: 2, track: stomatologia`)
2. Czy `knnpCatalogCache.ts` filtruje po `year` — jeśli student ma `current_year = 2`, to OSCE powinno być widoczne
3. Czy `SubjectCard` prawidłowo renderuje card dla OSCE — sprawdź czy `icon_name: 'clipboard-check'` jest zmapowany w `features/subjects/iconMap.ts`

W `features/subjects/iconMap.ts`, upewnij się, że `clipboard-check` jest zmapowany na `ClipboardCheck` z lucide-react. Jeśli nie — dodaj:

```ts
"clipboard-check": ClipboardCheck,
```

I dodaj import `ClipboardCheck` z lucide-react.

Kliknięcie karty OSCE powinno nawigować do `/przedmioty/stoma-osce` (tak jak każdy inny przedmiot) — nie do `/osce`. Widok przedmiotu wyświetli tematy OSCE (stacje) jako TopicCards.

Commit: `fix: ensure OSCE subject card renders with correct icon`

---

Po zakończeniu uruchom `npm run build` i wylistuj commity.
