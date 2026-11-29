# Cursor Composer Prompt — Markdown w OSCE, filtrowanie przedmiotów, gating

Wykonaj po kolei. Każdy krok = osobny commit.

---

## Krok 1: Przenieś `FormattedExplanation` do shared

Plik `features/session/components/FormattedExplanation.tsx` → skopiuj do `features/shared/components/FormattedExplanation.tsx`.

Zaktualizuj importy:
- `features/session/components/FeedbackPanel.tsx` — zmień import na `@/features/shared/components/FormattedExplanation`
- `features/session/components/CatalogView.tsx` — zmień import na `@/features/shared/components/FormattedExplanation`

Usuń stary plik `features/session/components/FormattedExplanation.tsx`.

Commit: `refactor: move FormattedExplanation to shared`

---

## Krok 2: Użyj `FormattedExplanation` we WSZYSTKICH komponentach OSCE

### 2a) `features/osce/components/QuestionCard.tsx`

Dodaj import:
```ts
import { FormattedExplanation } from "@/features/shared/components/FormattedExplanation";
```

Znajdź blok renderowania wyjaśnienia (pod `<p className="font-heading text-heading-sm text-brand-gold">Wyjaśnienie</p>`):
```tsx
<p className="mt-3 whitespace-pre-wrap font-body text-body-sm leading-relaxed text-secondary">
  {question.explanation}
</p>
```

Zamień na:
```tsx
<div className="mt-3">
  <FormattedExplanation text={question.explanation} />
</div>
```

### 2b) `features/osce/components/OrderingQuestion.tsx`

Ten sam pattern — znajdź `{question.explanation}` w bloku wyjaśnienia i zamień na `<FormattedExplanation text={question.explanation} />`. Dodaj import z shared.

### 2c) `features/osce/components/ImageIdentifyQuestion.tsx`

Znajdź `{h.explanation}` przy hotspotach. Tutaj wyjaśnienia są per-hotspot, więc zamień:
```tsx
{h.explanation}
```
na:
```tsx
<FormattedExplanation text={h.explanation} />
```

Dodaj import z shared.

### 2d) TopicSession — `markdownBlock` helper

W `features/osce/components/TopicSession.tsx` jest helper `markdownBlock` który renderuje ReactMarkdown. To jest OK dla kart wiedzy (knowledge cards), ale upewnij się, że wyjaśnienia pytań (które przechodzą przez QuestionCard/OrderingQuestion) też korzystają z `FormattedExplanation`. Nie trzeba nic zmieniać jeśli wyjaśnienia są renderowane przez sub-komponenty.

Commit: `fix: use FormattedExplanation for all OSCE explanations`

---

## Krok 3: Filtruj przedmioty po roku studenta

W pliku `features/subjects/server/loadKnnpSubjects.ts`:

Po pobraniu profilu masz `profile.current_year`. Przekaż go do `getCachedKnnpCatalog`.

W pliku `features/shared/server/knnpCatalogCache.ts`:

Zmień sygnaturę:
```ts
export const getCachedKnnpCatalog = cache(async (track?: string, maxYear?: number): Promise<KnnpCatalogRows> => {
```

Po `.eq("product", "knnp")` i opcjonalnym `.eq("track", track)`, dodaj:
```ts
if (maxYear != null) {
  query = query.lte("year", maxYear);
}
```

To sprawi, że student 2. roku zobaczy przedmioty z roku 1 i 2 (ale nie z 3).

W `loadKnnpSubjects.ts`, zmień wywołanie:
```ts
const catalog = await getCachedKnnpCatalog(track, profile.current_year);
```

⚠️ Sprawdź czy `getCachedKnnpCatalog` jest też wywoływane z dashboard layout (`app/(dashboard)/layout.tsx`). Jeśli tak — tam prawdopodobnie nie potrzebujesz filtrowania po roku (bo służy do innych celów np. due reviews). Zostaw to wywołanie bez `maxYear` lub z innym `maxYear` w zależności od kontekstu.

Commit: `feat: filter subjects by student year from profile`

---

## Krok 4: Grupuj przedmioty po roku w UI

W pliku `features/subjects/components/SubjectGrid.tsx`:

Zmień z flat grid na pogrupowany po roku:

```tsx
import type { SubjectWithProgress } from "@/features/subjects/types";
import { SubjectCard } from "@/features/subjects/components/SubjectCard";

type SubjectGridProps = {
  subjects: SubjectWithProgress[];
};

export function SubjectGrid({ subjects }: SubjectGridProps) {
  // Grupuj po roku
  const years = [...new Set(subjects.map((s) => s.year))].sort((a, b) => a - b);

  return (
    <div className="space-y-10">
      {years.map((year) => {
        const yearSubjects = subjects.filter((s) => s.year === year);
        return (
          <section key={year}>
            <h2 className="mb-4 font-heading text-heading-sm text-secondary">
              Rok {year}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {yearSubjects.map((subject) => (
                <SubjectCard key={subject.id} subject={subject} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
```

Commit: `feat: group subjects by year in SubjectGrid`

---

## Krok 5: Dodaj visual gating dla subskrypcji

W pliku `features/subjects/components/SubjectCard.tsx`:

Dodaj prop `locked`:
```ts
type SubjectCardProps = {
  subject: SubjectWithProgress;
  locked?: boolean;
};
```

Jeśli `locked` jest `true`:
- Cały card ma opacity `opacity-60`
- Dodaj overlay z ikoną `Lock` z lucide-react i tekstem `"Dostępne w abonamencie"` w `text-body-xs text-muted`
- Kliknięcie nie nawiguje (nie owijaj w `<Link>`, lub dodaj `pointer-events-none`)
- Zachowaj obecny styl, ale dodaj `grayscale` filter na ikonie

W pliku `features/subjects/server/loadKnnpSubjects.ts`:

Pobierz `subscription_status` z profilu. Dodaj do wyniku:
```ts
const isSubscribed = profileRow?.subscription_status === 'active' ||
                     profileRow?.subscription_status === 'trialing';
```

Dodaj `isSubscribed` do `LoadKnnpSubjectsResult`:
```ts
| { ok: true; subjects: SubjectWithProgress[]; profile: ProfileForSubjects; totalQuestionCount: number; isSubscribed: boolean }
```

W `app/(dashboard)/przedmioty/page.tsx`, przekaż `isSubscribed` do `SubjectGrid`:
```tsx
<SubjectGrid subjects={subjects} isSubscribed={isSubscribed} />
```

W `SubjectGrid`, jeśli `!isSubscribed`, renderuj wszystkie karty z `locked={true}` — **OPRÓCZ** jednego bezpłatnego przedmiotu (np. pierwszego w roku 1) który jest odblokowany jako demo. Można to rozwiązać przez flagę `is_free_preview` w tabeli subjects, albo po prostu odblokować pierwszy przedmiot display_order=1:

```tsx
const isLocked = !isSubscribed && subject.display_order !== 1;
<SubjectCard key={subject.id} subject={subject} locked={isLocked} />
```

Commit: `feat: add subscription gating to subject cards`

---

## Krok 6: Upewnij się, że OSCE w dashboard używa tego samego stylu co sesja nauki

Zweryfikuj plik `app/(dashboard)/osce/[stationId]/[topicId]/page.tsx` — upewnij się, że page renderuje `TopicSession` wewnątrz tego samego layout co sesja nauki (sidebar + topbar).

Jeśli OSCE ma swój osobny layout który pomija sidebar — to jest OK (bo OSCE to tryb skupiony). Ale jeśli jest renderowane w ramach `(dashboard)/layout.tsx` — powinno wyglądać spójnie.

**Główny problem z screenshotów Miłosza**: OSCE QuestionCard nie miał letterek A/B/C/D/E i miał centered text. Jeśli Krok z poprzedniego prompta (cursor-prompt-osce-ui-alignment) został wykonany, to literki powinny być. Jeśli nie — wykonaj teraz:

W `features/osce/components/QuestionCard.tsx`, zmień rendering opcji:

Wewnątrz `.map((opt, idx) => ...)` dodaj:
```tsx
const letter = String.fromCharCode(65 + idx);
```

I zmień button content z:
```tsx
<span className="w-full hyphens-auto break-words">{opt.text}</span>
```
na:
```tsx
<span className={cn(
  "flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-body-sm",
  revealed && isCorrect ? "border-success bg-success/15 text-success" :
  revealed && isSelected && !isCorrect ? "border-error bg-error/15 text-error" :
  "border-brand-sage/50 bg-brand-bg text-brand-sage",
)}>
  {letter}
</span>
<span className="flex-1 hyphens-auto break-words text-left">{opt.text}</span>
```

Zmień `optionSurfaceClass` — zamień `items-center justify-center text-center` na `items-center gap-3 text-left`. Usuń `min-h-[5.5rem]`.

Commit: `fix: OSCE QuestionCard letter badges and left-aligned options`

---

Po zakończeniu wylistuj commity.
