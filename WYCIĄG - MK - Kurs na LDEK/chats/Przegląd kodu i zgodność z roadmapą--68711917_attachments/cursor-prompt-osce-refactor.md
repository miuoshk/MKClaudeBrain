# Cursor Composer Prompt — Refaktoryzacja komponentów OSCE

Celem jest rozbicie 4 komponentów OSCE z 400-518 linii do ~200-250 linii każdy. Każdy krok to jeden commit. Nie zmieniaj logiki biznesowej, nie zmieniaj wyglądu, nie dodawaj nowych features. Czyste wyodrębnienie sub-komponentów i hooków.

Zasady:
- Wyodrębnione pliki trafiają do tego samego folderu `features/osce/components/` lub `features/osce/hooks/` albo `features/osce/lib/`
- Eksportuj typy razem z komponentem który je definiuje
- Nie duplikuj importów — wyodrębniony plik importuje to czego potrzebuje, rodzic importuje wyodrębniony plik
- Testy manualne: po każdym kroku aplikacja musi się kompilować (`npm run build`)

---

## Krok 1: OrderingQuestion.tsx (518 → ~280 linii)

Plik: `features/osce/components/OrderingQuestion.tsx`

### 1a) Wyodrębnij `features/osce/components/OrderingTimerBar.tsx`

Wytnij komponent `TimerBar` (linie ~71-99) wraz z typem `TimerBarProps` do osobnego pliku. Eksportuj jako named export `OrderingTimerBar`.

### 1b) Wyodrębnij `features/osce/components/OrderingCard.tsx`

Wytnij komponent `OrderingCard` wraz z typem `OrderingCardProps` do osobnego pliku. Ten plik importuje `cn`, `lucide-react` ikony (`ChevronDown`, `ChevronUp`, `GripVertical`), `motion` z framer-motion. Eksportuj jako named export.

### 1c) Wyodrębnij `features/osce/components/SortableOrderingRow.tsx`

Wytnij `SortableOrderingRow` wraz z typem `SortableRowProps` do osobnego pliku. Ten plik importuje `OrderingCard` z `./OrderingCard`, `useSortable` z `@dnd-kit/sortable`, `CSS` z `@dnd-kit/utilities`. Eksportuj jako named export.

### 1d) Wyodrębnij `features/osce/hooks/useCountdownTimer.ts`

Wyciągnij logikę timera z `OrderingQuestion` do hooka:

```ts
type UseCountdownTimerOptions = {
  totalSeconds: number | null;
  questionId: string;
  onTimeout: () => void;
};

type UseCountdownTimerReturn = {
  remaining: number;
  clearTimer: () => void;
};

export function useCountdownTimer(opts: UseCountdownTimerOptions): UseCountdownTimerReturn
```

Hook zarządza `remaining` state, `setInterval`, cleanup, i wywołuje `onTimeout` gdy czas dojdzie do 0. Przenieś logikę z `timerIntervalRef`, `clearTimer`, i efektów timera z `OrderingQuestion` do tego hooka.

W `OrderingQuestion` zamień cały blok timera na:
```ts
const { remaining, clearTimer } = useCountdownTimer({
  totalSeconds: timerTotal,
  questionId: question.id,
  onTimeout: () => { /* obecna logika auto-submit */ },
});
```

Po wyodrębnieniu `OrderingQuestion.tsx` powinien zawierać: typy eksportowe (`OrderingQuestionData`, `OrderingQuestionProps` itd.), helper `shuffleIds`, helper `positionStatuses`, i główny komponent `OrderingQuestion` — razem ~250-280 linii.

Commit: `refactor: extract sub-components and hook from OrderingQuestion`

---

## Krok 2: ConversionDrillQuestion.tsx (426 → ~250 linii)

Plik: `features/osce/components/ConversionDrillQuestion.tsx`

### 2a) Wyodrębnij `features/osce/lib/osceAudio.ts`

Wytnij `sharedAudioCtx`, `getAudioContext()`, `playDing()`, `playBuzz()` do osobnego pliku. Eksportuj wszystkie 3 funkcje jako named exports. Zmienna `sharedAudioCtx` zostaje prywatna w module (nie eksportuj).

### 2b) Wyodrębnij `features/osce/components/ConversionDrillSummaryPanel.tsx`

Wytnij blok renderingu `if (phase === "done")` (ostatnie ~55 linii renderingu karty podsumowania) do osobnego komponentu:

```tsx
type ConversionDrillSummaryPanelProps = {
  results: ConversionDrillRoundResult[];
  questions: ConversionDrillQuestionItem[];
  onContinue?: () => void;
};

export function ConversionDrillSummaryPanel(props: ConversionDrillSummaryPanelProps)
```

Komponent liczy `correct`, `averageMs`, `slowest` wewnętrznie z `results` i `questions` (przenieś tę logikę obliczeniową z głównego komponentu). Renderuje motion.div z kartą podsumowania dokładnie tak jak jest teraz.

W głównym `ConversionDrillQuestion`, zamień blok `if (phase === "done")` na:
```tsx
if (phase === "done") {
  return <ConversionDrillSummaryPanel results={list} questions={questions} onContinue={onContinueAfterDrill} />;
}
```

Po wyodrębnieniu `ConversionDrillQuestion.tsx` powinien mieć ~250 linii: typy, helpery (`monotonicNow`, `shuffleOptions`), stałe, i główny komponent.

Commit: `refactor: extract audio helpers and summary panel from ConversionDrillQuestion`

---

## Krok 3: TopicSession.tsx (505 → ~250 linii)

Plik: `features/osce/components/TopicSession.tsx`

### 3a) Wyodrębnij `features/osce/components/TopicSessionSummary.tsx`

Wytnij cały blok renderingu fazy `"summary"` (karta z wynikiem, lista wyników, przyciski "Powtórz błędne" / "Następny topik" / "Wróć do stacji") do osobnego komponentu:

```tsx
type TopicSessionSummaryProps = {
  results: ResultRow[];
  onRetryWrong: () => void;
  hasWrong: boolean;
  nextTopicHref: string | null;
  stationHref: string;
};

export function TopicSessionSummary(props: TopicSessionSummaryProps)
```

Komponent liczy `correctCount` i `pct` wewnętrznie. Przenieś typ `ResultRow` do tego pliku i eksportuj go (główny `TopicSession` importuje typ z tego pliku).

### 3b) Wyodrębnij `features/osce/components/KnowledgeOverlay.tsx`

Wytnij blok `{showKnowledgeOverlay ? ... : null}` (modal z kartą wiedzy) do osobnego komponentu:

```tsx
type KnowledgeOverlayProps = {
  knowledgeCard: string | null;
  onClose: () => void;
};

export function KnowledgeOverlay(props: KnowledgeOverlayProps)
```

Przenieś helper `markdownBlock` do tego komponentu (będzie użyty i tu i w intro, ale zduplikowanie małego helpera renderującego ReactMarkdown jest OK — albo wyciągnij go do `features/osce/lib/markdownBlock.tsx` jeśli wolisz DRY).

### 3c) Wyodrębnij `features/osce/components/TopicSessionIntro.tsx`

Wytnij `introBlock` do komponentu:

```tsx
type TopicSessionIntroProps = {
  knowledgeCard: string | null;
  onStart: () => void;
};

export function TopicSessionIntro(props: TopicSessionIntroProps)
```

Po wyodrębnieniu `TopicSession.tsx` powinien mieć ~250 linii: props, state, callbacki (handleSingleAnswer, handleOrderingAnswer itd.), i główny return z dispatchem do pod-komponentów.

Commit: `refactor: extract summary, intro, and knowledge overlay from TopicSession`

---

## Krok 4: ImageIdentifyQuestion.tsx (407 → ~260 linii)

Plik: `features/osce/components/ImageIdentifyQuestion.tsx`

### 4a) Wyodrębnij `features/osce/components/ImageHotspotOverlay.tsx`

Wytnij rendering overlaya z hotspotami (piny na obrazie, numbering, kolory correct/wrong) do osobnego komponentu:

```tsx
type ImageHotspotOverlayProps = {
  hotspots: ImageIdentifyHotspot[];
  wrapperSize: { w: number; h: number };
  checked: boolean;
  identifySelections: Record<string, string>;
  labelOutcome: Record<string, boolean>;
  mode: "identify" | "label";
  labelStep: number;
};

export function ImageHotspotOverlay(props: ImageHotspotOverlayProps)
```

Ten komponent renderuje absolutnie pozycjonowane elementy na obrazie (piny, numery, kolory).

### 4b) Wyodrębnij `features/osce/components/ImageIdentifyForm.tsx`

Wytnij rendering formularza odpowiedzi (selecty/inputy dla mode "identify" i "label") do osobnego komponentu:

```tsx
type ImageIdentifyFormProps = {
  hotspots: ImageIdentifyHotspot[];
  mode: "identify" | "label";
  labelOptions: string[];
  identifySelections: Record<string, string>;
  labelStep: number;
  labelOutcome: Record<string, boolean>;
  checked: boolean;
  onIdentifyChange: (hotspotId: string, value: string) => void;
  onLabelSelect: (value: string) => void;
  onCheck: () => void;
};

export function ImageIdentifyForm(props: ImageIdentifyFormProps)
```

Po wyodrębnieniu `ImageIdentifyQuestion.tsx` powinien mieć ~260 linii: typy eksportowe, helper functions, główny komponent z state management i image/pinch-zoom container.

Commit: `refactor: extract hotspot overlay and form from ImageIdentifyQuestion`

---

## Po zakończeniu

Uruchom `npm run build` i upewnij się, że kompilacja przechodzi bez błędów. Wylistuj:
1. Nowe pliki które powstały
2. Liczbę linii każdego zmienionego/nowego pliku
3. Commity które zrobiłeś
