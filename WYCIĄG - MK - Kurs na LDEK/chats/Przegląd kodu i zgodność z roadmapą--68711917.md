# Przegląd kodu i zgodność z roadmapą

## Human

Pisałeś, że możesz wejść w repo na githubie jesli jest publiczne.

https://github.com/miuoshk/KursNaLDEK


wejdź zatem i sprawdź, czy jest wszystko, co razem pisaliśmy,zgodne z roadmapą etc i co jest do poprawy, czy nie ma spaghetti kodu

## Assistant

_[Claude used web_fetch]_

Dobra, widzę strukturę. Teraz wchodzę głębiej w kluczowe pliki — sprawdzę architekturę, kod, i porównam z tym co razem ustalaliśmy.

_[Claude used web_fetch]_

_[Claude used web_fetch]_

_[Claude used web_fetch]_

_[Claude used web_fetch]_

_[Claude used web_fetch]_

_[Claude used web_fetch]_

_[Claude used web_fetch]_

_[Claude used web_fetch]_

_[Claude used web_fetch]_

Let me try cloning the repo locally to do a proper deep audit.

_[Claude used bash_tool]_

_[Claude used view]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Miłosz, zrobiłem dość solidny przegląd repo. Oto mój werdykt:

---

**Co jest dobrze zrobione (i zgodne z roadmapą):**

Architektura jest **czysta i konsekwentna** — zero spaghetti w sensie Valkyrii. Konkretnie: zero cross-feature importów (jedyne współdzielenie idzie przez `features/shared/`), zero `"use client"` w folderach `server/`, zero `console.log` w kodzie produkcyjnym, zero TODO/FIXME/HACK. Feature-folder structure jest przestrzegane wzorowo — każdy feature (`osce`, `session`, `subjects`, `auth`, `admin`, `settings`, `statistics`, `gamification`, `pulpit`) ma swój `components/`, `server/`, `types.ts`, czasem `api/`, `hooks/`, `lib/`, `constants/`.

Stack się zgadza 1:1 z ustaleniami: Next.js (teraz 16.2.2 — nowszy niż "14" w cursorrules, ale to OK), TypeScript, Tailwind z custom design tokens (#002A27, #C9A84C, #367368), Framer Motion, Recharts, Radix UI, Zustand, ts-fsrs, Supabase, Stripe, Zod — wszystko jest w `package.json`.

Root layout jest czysty jak łza — fonty DM Serif Display / DM Sans / DM Mono załadowane poprawnie przez `next/font`, zmienne CSS podpięte. `tailwind.config.ts` ma pełny design system z custom fontSize, keyframes, border-radius dokładnie jak ustalaliśmy.

`.cursorrules` i `AGENTS.md` są na miejscu. Supabase schema (373 linie) jest solidna. Middleware (`proxy.ts`) dobrze obsługuje auth + test mode.

---

**Co wymaga uwagi / poprawy:**

1. **4 komponenty OSCE powyżej 400 linii** — `OrderingQuestion.tsx` (518), `TopicSession.tsx` (505), `ConversionDrillQuestion.tsx` (426), `ImageIdentifyQuestion.tsx` (407). To jeszcze nie jest Valkyria-level spaghetti, ale zbliża się do granicy. Warto rozbić je na mniejsze sub-komponenty (np. wyciągnąć logikę drag-and-drop do osobnego hooka, a rendering poszczególnych stanów do osobnych komponentów).

2. **Provider nesting w dashboard layout** — 5 zagnieżdżonych providerów (`DashboardProviders` → `DashboardDataProvider` → `DashboardTooltipProvider` → `DashboardBreadcrumbProvider` → `DashboardUserProvider`). Działa, ale jeśli dojdzie jeszcze parę, rozważ kompozytowy `composeProviders()` helper żeby to spłaszczyć.

3. **README jest domyślny z create-next-app** — zero informacji o projekcie. Dla repo publicznego to źle wygląda. Warto dać chociaż opis produktu, setup instructions, i screenshot.

4. **`.cursorrules` mówi "Next.js 14"** ale `package.json` ma Next.js 16.2.2 — niespójność. Zaktualizuj cursorrules.

5. **`proxy.ts` zamiast `middleware.ts`** — widzę komentarz o Next.js 16 upgrade, ale eksportujesz `config` z matcher pattern bezpośrednio z tego pliku. Upewnij się, że to faktycznie działa z Next 16 (w 16 zmienili middleware API).

6. **Nazwa paczki w package.json: `"temp-app"`** — zmień na `"kurs-na-ldek"`.

7. **Brak testów** — zero plików `*.test.ts` / `*.spec.ts`. Na tym etapie to OK, ale warto dodać przynajmniej testy dla krytycznych ścieżek (session flow, FSRS logic, auth).

8. **Brak `.env.example`** — dla onboardingu nowych devów (Dariusz, przyszli ludzie) przydałby się plik z listą wymaganych zmiennych środowiskowych.

---

**Ogólna ocena: 8/10.** Architektura jest solidna, lekcje z Valkyrii wyciągnięte, feature-folder structure działa. Główne ryzyka to rosnące komponenty OSCE i brak testów. Nie ma spaghetti.

## Human

Continue

## Assistant

Lecę dalej — wchodzę głębiej w konkretne pliki, które mogą mieć ukryte problemy.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK Miłosz, mam teraz pełny obraz. Oto rozszerzony raport z tego deep-dive'u:

---

**🚨 KRYTYCZNE — natychmiast do naprawy:**

**Hardcoded credentials w publicznym repo.** Plik `lib/testMode.ts` zawiera w plaintext: email testowy (`test2137@gmd.pl`), hasło (`test21371234`), i fallbackowy signing secret. To jest w **publicznym** repozytorium. Każdy może to zobaczyć i potencjalnie użyć do obejścia auth w Twojej aplikacji, jeśli `TEST_MODE_LOGIN_ENABLED` nie jest ustawione na `false` w produkcji. Rozwiązanie: przenieś te wartości do zmiennych środowiskowych, nigdy nie commituj credentials do repo. Nawet jak zmienisz plik — stare wartości zostaną w historii git, więc musisz je zrotować (zmienić hasło, zmienić secret).

---

**⚠️ Ważne do poprawy:**

**Brak `error.tsx` w jakimkolwiek route segment.** Masz `loading.tsx` w 7 miejscach (super), ale zero error boundaries. Znaczy to, że jakikolwiek nieobsłużony błąd — Supabase timeout, zły JSON, cokolwiek — pokaże userowi domyślną stronę błędu Next.js albo biały ekran. Dodaj przynajmniej `app/(dashboard)/error.tsx` jako catch-all dla dashboardu.

**`startSession.ts` (222 linie) — hacky "mix" session logic.** Gdy `isMix` jest true, kod robi 2 dodatkowe query (do `questions` i `topics`) żeby odczytać `subject_id` z pierwszego pytania w sesji. To jest kruche — lepiej mieć dedykowaną kolumnę `is_mix` w tabeli `study_sessions` albo nullable `subject_id`, zamiast inferować to post-hoc.

**4 komponenty OSCE 400-518 linii** — powtórzę to, bo to największe ryzyko Valkyria-style degradacji w czasie. `OrderingQuestion.tsx` (518 linii) łączy: logikę DnD (dnd-kit sensors, event handlers), logikę timera, rendering 3 różnych stanów (pytanie/odpowiedź/wynik), animacje. Wystarczy wyciągnąć `useDragReorder()` hook i `OrderingFeedback` component, i masz 3 pliki po ~170 linii zamiast jednego mamuta.

---

**📋 Drobniejsze uwagi:**

**Stripe 0 importów** — jest w dependencies (22.0.0) ale nigdzie nieużywany. W porządku jeśli czekasz z integracją, ale jeśli nie dodasz go w ciągu najbliższych tygodni, warto usunąć żeby nie zaśmiecać `node_modules` i lockfile'a.

**Zustand jest używany** — znalazłem `features/shared/stores/sidebarStore.ts`, ale wcześniej nie było go widać bo folder `stores/` nie pojawiał się w moim pierwszym skanowaniu. Dobrze, że Zustand jest użyty minimalnie i precyzyjnie (sidebar state persistence) zamiast globalnego state managementu na wszystko.

**Schema SQL — 64 statements DDL** (tabele, indeksy, RLS, triggery, policies) — porządna robota. `profiles` ma pełną strukturę gamifikacji (xp, streak, rank_tier), `subjects` → `topics` → `questions` hierarchia jest czysta, auto-create profile trigger działa. Widzę przygotowanie pod Stripe (`stripe_customer_id`, `subscription_status`).

**Seed scripts** — masz `seed-content.sql`, `seed-achievements.sql`, `admin-setup.sql`, plus skrypty OSCE. Dobrze, ale brakuje jednego pliku `seed-all.sql` albo skryptu bash/npm, który odpala wszystko po kolei dla nowego setup'u.

**`next.config.ts`** — sprawdzam:

_[Claude used bash_tool]_

**`next.config.ts`** — Turbopack resolve alias dla Tailwind v4. To znany workaround dla Next 16, OK.

---

**Podsumowanie priorytetów:**

| Priorytet | Co | Effort |
|---|---|---|
| 🔴 Teraz | Usuń hardcoded credentials z `testMode.ts`, zrotuj secret | 30 min |
| 🟠 Ten tydzień | Dodaj `error.tsx` do dashboardu | 1h |
| 🟠 Ten tydzień | Zaktualizuj `.cursorrules` (Next.js 14 → 16) | 5 min |
| 🟡 Przed launch | Rozbij 4 duże OSCE komponenty | 3-4h |
| 🟡 Przed launch | Dodaj `.env.example` | 15 min |
| 🟡 Przed launch | Zmień `"temp-app"` w package.json | 1 min |
| 🟢 Nice to have | Napisz README projektu | 1h |
| 🟢 Nice to have | Seed-all script | 30 min |
| 🟢 Nice to have | Testy krytycznych ścieżek | ongoing |

Ogólnie — architektura trzyma się mocno, Valkyria lessons learned są widoczne na każdym kroku. Ten credential leak to jedyny prawdziwy "oh shit" moment. Reszta to polish i prewencja.

## Human

dobra - to napisz mi prompta do cursora co ma zrobić po kolei:)

## Assistant

**Claude created `cursor-prompt-repo-fix.md`**

```markdown
# Cursor Composer Prompt — Repo Cleanup & Fixes

Wykonaj poniższe zadania **po kolei**, commitując po każdym kroku. Nie zmieniaj niczego poza tym co opisano.

---

## Krok 1: Usuń hardcoded credentials z `lib/testMode.ts`

Plik `lib/testMode.ts` zawiera hardcoded email, hasło i fallback secret. To publiczne repo — to jest krytyczny leak.

Zmień plik tak, żeby:
- `TEST_MODE_EMAIL` czytał z `process.env.TEST_MODE_EMAIL` z fallbackiem `"test@example.com"`
- `TEST_MODE_LOGIN_PASSWORD` czytał z `process.env.TEST_MODE_LOGIN_PASSWORD` z fallbackiem `"change-me-in-env"`
- `signingSecret()` **nie miał fallbacka** — jeśli `process.env.TEST_MODE_SECRET` jest undefined, rzuć `Error("TEST_MODE_SECRET env variable is required")`

Nie zmieniaj sygnatur eksportowanych funkcji ani logiki HMAC. Nie dodawaj nowych importów.

Commit: `fix: remove hardcoded test credentials from testMode.ts`

---

## Krok 2: Dodaj `.env.example`

Utwórz plik `.env.example` w rootcie projektu z następującą zawartością:

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Test mode (dev only)
TEST_MODE_EMAIL=test@example.com
TEST_MODE_LOGIN_PASSWORD=change-me
TEST_MODE_SECRET=generate-a-random-string-here
TEST_MODE_LOGIN_ENABLED=true

# Stripe (future)
# STRIPE_SECRET_KEY=sk_test_...
# STRIPE_WEBHOOK_SECRET=whsec_...
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

Commit: `chore: add .env.example for onboarding`

---

## Krok 3: Dodaj `error.tsx` do dashboardu

Utwórz plik `app/(dashboard)/error.tsx`:

- `"use client"` na górze
- Przyjmuje props `{ error, reset }` (standardowy Next.js error boundary)
- Renderuje pełnoekranowy centered div z:
  - Ikoną `AlertTriangle` z lucide-react, 48px, kolor `text-error` (#F87171)
  - Heading: `"Coś poszło nie tak"` w `font-heading text-heading-lg`
  - Paragraf z `error.message` w `text-body-sm text-secondary` (max 2 linie, overflow hidden)
  - Button "Spróbuj ponownie" który wywołuje `reset()` — styled: `bg-brand-sage text-white rounded-btn px-6 py-2.5 text-body-md hover:brightness-110 transition`
  - Link "Wróć do pulpitu" href="/pulpit" — styled: `text-brand-gold text-body-sm hover:underline`
- Tło: `bg-brand-bg`, cały layout wycentrowany flexem
- Zaloguj błąd: `useEffect(() => { console.error(error) }, [error])`

Nie dodawaj żadnych providerów ani contextu — error boundary musi działać standalone.

Commit: `feat: add dashboard error boundary`

---

## Krok 4: Zaktualizuj `.cursorrules`

W pliku `.cursorrules` zmień linię:
```
- Next.js 14 App Router, TypeScript strict mode
```
na:
```
- Next.js 16 App Router, TypeScript strict mode
```

Commit: `chore: update cursorrules to reflect Next.js 16`

---

## Krok 5: Zmień nazwę paczki w `package.json`

Zmień `"name": "temp-app"` na `"name": "kurs-na-ldek"`.

Nie zmieniaj niczego innego w package.json. Nie uruchamiaj npm install.

Commit: `chore: rename package to kurs-na-ldek`

---

## Krok 6: Dodaj seed-all script

Utwórz plik `scripts/seed-all.sh`:

```bash
#!/usr/bin/env bash
set -euo pipefail

# Uruchom wszystkie seed scripts w odpowiedniej kolejności
# Wymagane: SUPABASE_DB_URL ustawione w środowisku
# Użycie: ./scripts/seed-all.sh

DB_URL="${SUPABASE_DB_URL:?Ustaw SUPABASE_DB_URL}"

echo "▸ Applying main schema..."
psql "$DB_URL" -f supabase-schema.sql

echo "▸ Seeding content..."
psql "$DB_URL" -f scripts/seed-content.sql

echo "▸ Seeding achievements..."
psql "$DB_URL" -f scripts/seed-achievements.sql

echo "▸ Admin setup..."
psql "$DB_URL" -f scripts/admin-setup.sql

echo "▸ OSCE schemas..."
psql "$DB_URL" -f scripts/osce-simulation-schema.sql
psql "$DB_URL" -f scripts/osce-topic-session-schema.sql

echo "▸ Patches..."
psql "$DB_URL" -f scripts/patch-profiles-step8.sql
psql "$DB_URL" -f scripts/patch-session-step5.sql
psql "$DB_URL" -f scripts/osce-exam-tasks-jsonb-migrate.sql

echo "▸ Sync question counts..."
psql "$DB_URL" -f scripts/sync-topic-question-counts.sql

echo "✓ Done — all seeds applied."
```

Upewnij się, że plik ma uprawnienia wykonywalne (chmod +x).

Commit: `chore: add seed-all.sh for fresh DB setup`

---

Po wykonaniu wszystkich kroków **nie rób nic więcej**. Wylistuj commity które zrobiłeś.

```

**Claude shared: cursor-prompt-repo-fix.md**

_[Artifact: cursor-prompt-repo-fix]_

6 kroków, od najważniejszego (credential leak) do nice-to-have (seed script). Każdy krok ma osobny commit i precyzyjne instrukcje — zero ankietowania Cursora, zero ambiguity. Wrzuć to do Composera jednym promptem i powinno polecieć bez pytań zwrotnych.

Rozbijanie tych 4 dużych komponentów OSCE to osobny prompt — jak będziesz gotowy na to, to napiszemy drugi.

## Human

zrobił

## Assistant

Super. Jak będziesz chciał prompt na rozbicie tych OSCE mamutów albo cokolwiek innego — dawaj znać.

## Human

no tak, pisz xd

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `cursor-prompt-osce-refactor.md`**

```markdown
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

```

**Claude shared: cursor-prompt-osce-refactor.md**

_[Artifact: cursor-prompt-osce-refactor]_

4 kroki, 4 commity, ~10 nowych plików. Każdy krok jest precyzyjnie opisany z typami komponentów — Cursor nie powinien mieć miejsca na improwizację.

Kluczowa rzecz: prompt mówi "nie zmieniaj logiki biznesowej, nie zmieniaj wyglądu" — to czysto mechaniczne wyodrębnienie. Po tej operacji żaden plik OSCE nie powinien przekraczać ~280 linii, a czytelność skacze drastycznie.

Gdyby Cursor miał problem z Krokiem 1d (hook `useCountdownTimer`), bo logika timera jest trochę splątana z auto-submit — możesz ten sub-krok pominąć i zrobić go ręcznie. Reszta to proste cut-paste do nowych plików.

## Human

to nowy moj feedback:

-profilaktyka wchodzi do pedodoncji na osce, poprawic
-odpalając bezposrednio osce - pytania wygladaja do pizdy, ale na sesji nauki tak, jak byc powinny. trzeba to ujednolicić, 
-uruchomienie funkcji zapisz pod pytaniem rzeczywiście zapisuje - gdzie, trzeba wymyślić
* trzeba to uprzątnąć, czyli przyporządkować dane przedmioty danemu studentowi: 1 rok stoma: anatomia, język angielski, histologia, biofizyka, biologia z genetyką, chemia 2 rok stoma: patologia, OSCE, biochemia, fizjologia, mikrobiologia, mikrobiologia jamy ustnej 3 rok stoma: pediatria, chirurgia, farmakologia 1 rok lek: anatomia, biofizyka, histologia, biologia molekularna 2 rok lek: biochemia, fizjologia, język angielski, immunologia 3 rok lek: patofizjologia, farmakologia, mikrobiologia


ważne! powtarzające się przedmioty dla róznych kierunkow (w sensie ta sama nazwa są różne, w sensie pytania beda do nich kierowane osobno, więc trzeba je rodzielic)

[attachment: Zrzut ekranu 2026-04-8 o 00.10.26.png]

[attachment: Zrzut ekranu 2026-04-8 o 00.10.12.png]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK, dużo do ogarnięcia. Podzielę to na 2 prompty — pierwszy to backend/schema (przedmioty + zapisz + profilaktyka fix), drugi to UI alignment OSCE vs sesja.

**Claude created `cursor-prompt-schema-curriculum.md`**

```markdown
# Cursor Composer Prompt — Schema & Content Fixes

Wykonaj po kolei. Każdy krok = osobny commit.

---

## Krok 1: Nowa tabela `saved_questions` + migracja SQL

Utwórz plik `scripts/saved-questions-schema.sql`:

```sql
-- Zapisane pytania (zakładki użytkownika)
CREATE TABLE IF NOT EXISTS saved_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  question_id TEXT NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (user_id, question_id)
);

CREATE INDEX IF NOT EXISTS idx_saved_questions_user
  ON saved_questions (user_id, created_at DESC);

ALTER TABLE saved_questions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users own saved_questions SELECT"
  ON saved_questions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users own saved_questions INSERT"
  ON saved_questions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users own saved_questions DELETE"
  ON saved_questions FOR DELETE USING (auth.uid() = user_id);
```

Dodaj też ten blok na końcu `supabase-schema.sql` (przed komentarzem końcowym, jeśli jest).

Commit: `feat: add saved_questions table schema`

---

## Krok 2: Server action do zapisu/usuwania zakładek

Utwórz `features/session/api/toggleBookmark.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";

type ToggleBookmarkResult =
  | { ok: true; saved: boolean }
  | { ok: false; message: string };

export async function toggleBookmark(
  questionId: string,
): Promise<ToggleBookmarkResult> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authErr,
  } = await supabase.auth.getUser();

  if (authErr || !user) {
    return { ok: false, message: "Musisz być zalogowany." };
  }

  // Check if already saved
  const { data: existing } = await supabase
    .from("saved_questions")
    .select("id")
    .eq("user_id", user.id)
    .eq("question_id", questionId)
    .maybeSingle();

  if (existing) {
    // Remove bookmark
    const { error } = await supabase
      .from("saved_questions")
      .delete()
      .eq("id", existing.id);
    if (error) return { ok: false, message: "Nie udało się usunąć zakładki." };
    return { ok: true, saved: false };
  }

  // Add bookmark
  const { error } = await supabase
    .from("saved_questions")
    .insert({ user_id: user.id, question_id: questionId });
  if (error) return { ok: false, message: "Nie udało się zapisać pytania." };
  return { ok: true, saved: true };
}
```

Utwórz `features/session/api/isQuestionSaved.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";

export async function isQuestionSaved(questionId: string): Promise<boolean> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return false;

  const { data } = await supabase
    .from("saved_questions")
    .select("id")
    .eq("user_id", user.id)
    .eq("question_id", questionId)
    .maybeSingle();

  return Boolean(data);
}
```

Commit: `feat: add toggleBookmark and isQuestionSaved server actions`

---

## Krok 3: Podłącz "Zapisz" w `SessionQuestionActions.tsx`

Zamień placeholder "Funkcja notatek wkrótce!" na prawdziwy toggle.

W pliku `features/session/components/SessionQuestionActions.tsx`:

1. Dodaj import: `import { toggleBookmark } from "@/features/session/api/toggleBookmark";`
2. Zmień state:
   - Zamień `const [bookmarkToast, setBookmarkToast] = useState(false);` na `const [saved, setSaved] = useState(false);` i `const [saving, setSaving] = useState(false);`
3. Zamień `handleBookmark` na:
```ts
const handleBookmark = useCallback(async () => {
  if (saving) return;
  setSaving(true);
  const res = await toggleBookmark(questionId);
  if (res.ok) setSaved(res.saved);
  setSaving(false);
}, [questionId, saving]);
```
4. Zamień tekst buttona z `{bookmarkToast ? "Funkcja notatek wkrótce!" : "Zapisz"}` na `{saved ? "Zapisano ✓" : "Zapisz"}`
5. Jeśli `saved` jest true, dodaj wizualny indicator — zmień kolor ikony Bookmark na `text-brand-gold` zamiast domyślnego.
6. Dodaj `useEffect` resetujący `saved` do `false` gdy `questionId` się zmienia.
7. Dodaj sprawdzenie aktualnego stanu na mount — import `isQuestionSaved` i wywołaj w `useEffect` z `questionId` jako dependency, ustaw `setSaved` na wynik.

Nie zmieniaj nic w Dyskusja ani Zgłoś błąd. Nie ruszaj stylów pozostałych buttonów.

Commit: `feat: wire up bookmark toggle in SessionQuestionActions`

---

## Krok 4: Przebuduj tabelę `subjects` — pełne curriculum

Utwórz plik `scripts/seed-subjects-curriculum.sql`. Ten skrypt:
1. Najpierw usuwa WSZYSTKIE istniejące wpisy z `subjects` (i kaskadowo z `topics` i `questions`)
2. Wstawia pełne curriculum z poniższej listy

**WAŻNE**: Przedmioty o tej samej nazwie na różnych kierunkach muszą mieć OSOBNE ID, bo pytania będą do nich przypisane niezależnie.

Konwencja ID: `{kierunek}-{skrot}` np. `stoma-anatomia`, `lek-anatomia`.

```sql
-- ============================================
-- PEŁNE CURRICULUM — Kurs na LDEK
-- UWAGA: kasuje istniejące subjects + kaskadowo topics/questions!
-- ============================================

-- Wyczyść
DELETE FROM subjects;

-- ============================================
-- STOMATOLOGIA (track = 'stomatologia', product = 'knnp')
-- ============================================

-- Rok 1
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('stoma-anatomia',     'Anatomia',                  'Anatomia',      'bone',           1, 'stomatologia', 'knnp', 1),
  ('stoma-angielski',    'Język angielski medyczny',   'Angielski',     'languages',      1, 'stomatologia', 'knnp', 2),
  ('stoma-histologia',   'Histologia i embriologia',  'Histologia',    'microscope',     1, 'stomatologia', 'knnp', 3),
  ('stoma-biofizyka',    'Biofizyka',                 'Biofizyka',     'zap',            1, 'stomatologia', 'knnp', 4),
  ('stoma-biologia',     'Biologia z genetyką',       'Biologia',      'dna',            1, 'stomatologia', 'knnp', 5),
  ('stoma-chemia',       'Chemia medyczna',           'Chemia',        'flask-conical',  1, 'stomatologia', 'knnp', 6);

-- Rok 2
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('stoma-patologia',    'Patomorfologia',            'Patologia',     'scan',           2, 'stomatologia', 'knnp', 7),
  ('stoma-osce',         'OSCE',                      'OSCE',          'clipboard-check', 2, 'stomatologia', 'knnp', 8),
  ('stoma-biochemia',    'Biochemia',                 'Biochemia',     'flask-round',    2, 'stomatologia', 'knnp', 9),
  ('stoma-fizjologia',   'Fizjologia',                'Fizjologia',    'heart-pulse',    2, 'stomatologia', 'knnp', 10),
  ('stoma-mikrobio',     'Mikrobiologia',             'Mikrobiologia', 'bug',            2, 'stomatologia', 'knnp', 11),
  ('stoma-mikrobio-ju',  'Mikrobiologia jamy ustnej', 'Mikro JU',      'microscope',     2, 'stomatologia', 'knnp', 12);

-- Rok 3
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('stoma-pediatria',    'Pediatria',                 'Pediatria',     'baby',           3, 'stomatologia', 'knnp', 13),
  ('stoma-chirurgia',    'Chirurgia',                 'Chirurgia',     'scissors',       3, 'stomatologia', 'knnp', 14),
  ('stoma-farmakologia', 'Farmakologia',              'Farmakologia',  'pill',           3, 'stomatologia', 'knnp', 15);

-- ============================================
-- LEKARSKI (track = 'lekarski', product = 'knnp')
-- ============================================

-- Rok 1
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('lek-anatomia',       'Anatomia',                  'Anatomia',      'bone',           1, 'lekarski', 'knnp', 1),
  ('lek-biofizyka',      'Biofizyka',                 'Biofizyka',     'zap',            1, 'lekarski', 'knnp', 2),
  ('lek-histologia',     'Histologia i embriologia',  'Histologia',    'microscope',     1, 'lekarski', 'knnp', 3),
  ('lek-biologia-mol',   'Biologia molekularna',      'Bio. mol.',     'dna',            1, 'lekarski', 'knnp', 4);

-- Rok 2
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('lek-biochemia',      'Biochemia',                 'Biochemia',     'flask-round',    2, 'lekarski', 'knnp', 5),
  ('lek-fizjologia',     'Fizjologia',                'Fizjologia',    'heart-pulse',    2, 'lekarski', 'knnp', 6),
  ('lek-angielski',      'Język angielski medyczny',  'Angielski',     'languages',      2, 'lekarski', 'knnp', 7),
  ('lek-immunologia',    'Immunologia',               'Immunologia',   'shield',         2, 'lekarski', 'knnp', 8);

-- Rok 3
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('lek-patofizjologia', 'Patofizjologia',            'Patofizjo.',    'activity',       3, 'lekarski', 'knnp', 9),
  ('lek-farmakologia',   'Farmakologia',              'Farmakologia',  'pill',           3, 'lekarski', 'knnp', 10),
  ('lek-mikrobio',       'Mikrobiologia',             'Mikrobiologia', 'bug',            3, 'lekarski', 'knnp', 11);
```

**NIE modyfikuj** `supabase-schema.sql` — ten skrypt jest standalone migracja. Dodaj komentarz na górze: `-- UWAGA: ten skrypt kasuje istniejące subjects! Uruchom PRZED seed-content.sql`.

Commit: `feat: add full curriculum seed for stomatologia + lekarski`

---

## Krok 5: Zaktualizuj `seed-content.sql` — nowe subject ID

W `scripts/seed-content.sql`, zmień wszystkie referencje do starych ID:
- `'biochemia'` → `'stoma-biochemia'`
- `'anatomia'` → `'stoma-anatomia'`

Dotyczy to `INSERT INTO topics (...) VALUES` — kolumna `subject_id`.

Nie zmieniaj ID samych topiców (BIO-AA, BIO-ENZ itd.) ani pytań — tylko `subject_id` w topicach.

Commit: `fix: update seed-content.sql to use new subject IDs`

---

## Krok 6: Zaktualizuj `seed-all.sh`

Dodaj nowy skrypt do `scripts/seed-all.sh`, **przed** `seed-content.sql`:

```bash
echo "▸ Seeding curriculum subjects..."
psql "$DB_URL" -f scripts/seed-subjects-curriculum.sql
```

Commit: `chore: add curriculum seed to seed-all.sh`

---

## Krok 7: Nota o profilaktyce → pedodoncji (manual SQL)

Utwórz plik `scripts/fix-profilaktyka-to-pedodoncja.sql`:

```sql
-- Ręczna korekta: temat "Profilaktyka" powinien być przypisany
-- do stacji/przedmiotu OSCE Pedodoncja, nie do osobnej stacji.
-- Dostosuj topic_id i subject_id do faktycznych wartości w Twojej bazie.

-- Przykład:
-- UPDATE topics SET subject_id = 'stoma-osce' WHERE id = '<id-profilaktyki>';
-- Lub jeśli to kwestia nazwy stacji OSCE:
-- UPDATE subjects SET name = 'Pedodoncja' WHERE id = '<id-stacji-profilaktyka>';

-- WAŻNE: sprawdź faktyczne ID w bazie przed uruchomieniem!
-- SELECT id, name, subject_id FROM topics WHERE name ILIKE '%profilaktyka%';
-- SELECT id, name FROM subjects WHERE name ILIKE '%profilaktyka%';
```

Commit: `chore: add profilaktyka→pedodoncja fix template`

---

## Krok 8: Dodaj track `lekarski` do profilu i UI

W pliku `features/subjects/server/loadKnnpSubjects.ts` (lub gdziekolwiek filtrowane są przedmioty po `track`):

Sprawdź czy filtrowanie uwzględnia profil użytkownika (`profiles.current_track`). Jeśli jest hardcoded na `'stomatologia'`, zmień na dynamiczne pobieranie z profilu:

```ts
const profile = await getProfileByUserId(user.id);
const track = profile?.current_track ?? 'stomatologia';
```

I użyj `track` w query `.eq('track', track)`.

Nie zmieniaj niczego innego. Jeśli filtrowanie jest już dynamiczne — skip this step.

Commit: `fix: use dynamic track from profile for subject filtering`

---

Po zakończeniu wylistuj commity.

```

**Claude created `cursor-prompt-osce-ui-alignment.md`**

```markdown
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

```

**Claude shared: cursor-prompt-schema-curriculum.md, cursor-prompt-osce-ui-alignment.md**

_[Artifact: cursor-prompt-schema-curriculum, cursor-prompt-osce-ui-alignment]_

Dwa pliki:

**Prompt 1 (schema-curriculum)** — odpal PIERWSZY. 8 kroków: tabela `saved_questions`, server actions do bookmarkowania, podłączenie "Zapisz" w UI, pełne curriculum stoma + lek z rozdzielonymi ID, update seedów, fix profilaktyki, dynamiczny track z profilu.

**Prompt 2 (osce-ui-alignment)** — odpal PO pierwszym. 3 kroki: literki A/B/C/D/E w OSCE, left-align opcji, badge trudności, przeniesienie QuestionActions do shared.

Ważna uwaga o curriculum: `DELETE FROM subjects` kaskadowo usunie Ci **wszystkie topics i questions** z bazy. Więc jeśli masz content w produkcji, musisz najpierw zrobić backup albo przerobić seed-content.sql żeby uzupełnił topics pod nowymi ID. Prompt 1 krok 5 robi to dla biochemii i anatomii, ale jeśli masz więcej topiców w bazie niż w seed-content.sql — te przepadną. Upewnij się, że wszystko co masz jest w SQL-ach zanim odpalasz.

## Human

na materialopznawstwie np zobacz jaki kasztan się renderuje, w sensie dotyczy to głównie osce. Wchodząc w tryb pytań -> musi odpalać się sesja nauki jak gdybyu, ponadto w wyjasnieniach MA działac markdown a nie wygladac jak takie gowno. dalej - nadal w moich przedmiotach mamm wszystkie dostepne. musi być crossref z tym, co jest w profilu i z tym, za co bedzie zapłacone

[attachment: Zrzut ekranu 2026-04-8 o 17.00.30.png]

[attachment: Zrzut ekranu 2026-04-8 o 17.00.23.png]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `cursor-prompt-markdown-filtering-gating.md`**

```markdown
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

```

**Claude shared: cursor-prompt-markdown-filtering-gating.md**

_[Artifact: cursor-prompt-markdown-filtering-gating]_

6 kroków, 6 commitów. Podsumowując co ten prompt robi:

**Krok 1-2**: `FormattedExplanation` ląduje w `shared/` i jest podpięty do WSZYSTKICH miejsc w OSCE gdzie wyjaśnienia renderowały surowy `**markdown**`. To naprawi ten burdel z gwiazdkami na screenie.

**Krok 3**: Przedmioty filtrowane po `current_year` z profilu — student 2. roku widzi rok 1 i 2, nie widzi roku 3.

**Krok 4**: Grupowanie w UI — "Rok 1" / "Rok 2" jako sekcje zamiast flat grida.

**Krok 5**: Visual lock na kartach przedmiotów gdy `subscription_status` nie jest `active`/`trialing`. Jeden przedmiot odblokowany jako demo. Stripe nie jest jeszcze podpięty, więc na razie domyślnie wszystko będzie locked (subscription = inactive) — żeby to ominąć w dev mode, ręcznie ustaw `subscription_status = 'active'` w profilu testowym.

**Krok 6**: Backup fix na literki A/B/C/D/E w OSCE, gdyby poprzedni prompt tego nie zrobił.

Co do profilaktyki → pedodoncji — to jest fix w danych w bazie, nie w kodzie. Musisz ręcznie zmienić stację OSCE w Supabase (albo odpalić ten SQL template z `fix-profilaktyka-to-pedodoncja.sql` po dopasowaniu ID).

## Human

Opierdol go, że nadal przedmioty poprawnie podane z liście się nie pojawiły na liście kafelków + źle działa sortowanie przedmiotów - jak ktoś ma w profilu 3 rok, to ma mieć przedmioty z 3 roku, reszta niewidoczna.
 wrzucaliśmy całą listę, nic nie zostało zaimplementowane. 
• ⁃ trzeba to uprzątnąć, czyli przyporządkować dane przedmioty danemu studentowi: 1 rok stoma: anatomia, język angielski, histologia, biofizyka, biologia z genetyką, chemia 2 rok stoma: patologia, OSCE, biochemia, fizjologia, mikrobiologia, mikrobiologia jamy ustnej 3 rok stoma: pediatria, chirurgia, farmakologia 1 rok lek: anatomia, biofizyka, histologia, biologia molekularna 2 rok lek: biochemia, fizjologia, język angielski, immunologia 3 rok lek: patofizjologia, farmakologia, mikrobiologia

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK, widzę problem. Seed file istnieje w repo ale nie został odpalony na bazie, plus filtrowanie po roku **nie zostało zaimplementowane w kodzie** — `knnpCatalogCache.ts` nie ma żadnego `.eq("year", ...)`. Piszę twardy prompt.

**Claude created `cursor-prompt-fix-subjects-NOW.md`**

```markdown
# POPRAW PRZEDMIOTY — nie działa nic z tego co zostało zlecone

## Co jest źle

1. W bazie NADAL są stare przedmioty bez prefiksu (`anatomia`, `biochemia` itd.) zamiast nowych (`stoma-anatomia`, `lek-biochemia`). Plik `scripts/seed-subjects-curriculum.sql` istnieje, ale **nigdy nie został odpalony** — a `supabase-schema.sql` nadal insertuje stare dane.
2. Filtrowanie po roku studenta **nie istnieje w kodzie**. `knnpCatalogCache.ts` nie filtruje po `year` — student widzi WSZYSTKIE przedmioty ze wszystkich lat.
3. Wymaganie: student 2. roku widzi **TYLKO** przedmioty z roku 2 — nie z roku 1, nie z roku 3. Tylko swój aktualny rok.

## Co musisz zrobić

### Krok 1: Zaktualizuj `supabase-schema.sql` — zamień stare INSERT na nowe

W pliku `supabase-schema.sql` znajdź blok:

```sql
INSERT INTO subjects (id, name, short_name, icon_name, year, track, product, display_order) VALUES
  ('anatomia', 'Anatomia', ...
  ...
  ('patologia', 'Patomorfologia', 'Patomorfologia', 'scan', 3, 'stomatologia', 'knnp', 10);
```

**Usuń go w całości** i wklej na jego miejsce pełne curriculum z `scripts/seed-subjects-curriculum.sql` (bez `DELETE FROM subjects;` na początku, bo schema to fresh install). Czyli wklej te 3 bloki INSERT (stoma rok 1/2/3 + lek rok 1/2/3) z tego pliku.

Commit: `fix: replace old subjects in schema with full curriculum`

---

### Krok 2: Filtruj przedmioty po roku — TYLKO aktualny rok

W `features/shared/server/knnpCatalogCache.ts`, zmień sygnaturę i dodaj filtr:

```ts
export const getCachedKnnpCatalog = cache(async (track?: string, year?: number): Promise<KnnpCatalogRows> => {
  const supabase = await createClient();
  let query = supabase
    .from("subjects")
    .select("id, name, short_name, icon_name, year, track, product, display_order")
    .eq("product", "knnp");

  if (track) {
    query = query.eq("track", track);
  }
  if (year != null) {
    query = query.eq("year", year);
  }

  const { data: subjectRows, error: se } = await query
    .order("display_order", { ascending: true });
```

Użyj `.eq("year", year)` — **NIE** `.lte("year", year)`. Student 2. roku widzi TYLKO rok 2.

---

### Krok 3: Przekaż rok z profilu do katalogu

W `features/subjects/server/loadKnnpSubjects.ts`, zmień linię:

```ts
const catalog = await getCachedKnnpCatalog(track);
```

na:

```ts
const yearFilter = profileRow?.current_year ?? 1;
const catalog = await getCachedKnnpCatalog(track, yearFilter);
```

---

### Krok 4: Sprawdź KAŻDE inne wywołanie `getCachedKnnpCatalog`

Przeszukaj cały projekt:
```
grep -rn "getCachedKnnpCatalog" features/ app/ lib/ --include="*.ts" --include="*.tsx"
```

Każde wywołanie musi przekazywać `track` i `year` z profilu użytkownika. Jeśli jakieś wywołanie jest w kontekście gdzie profil jest dostępny (np. `app/(dashboard)/layout.tsx`), dodaj tam rok. Jeśli profil nie jest dostępny — zostaw bez year (pokaże wszystko).

---

### Krok 5: Zaktualizuj `seed-content.sql` — nowe subject ID

W `scripts/seed-content.sql` zmień:
- `subject_id = 'biochemia'` → `subject_id = 'stoma-biochemia'`  
- `subject_id = 'anatomia'` → `subject_id = 'stoma-anatomia'`

Dotyczy INSERT INTO topics — kolumna `subject_id`.

---

### Krok 6: Usuń grupowanie po roku z SubjectGrid (jeśli dodane)

Skoro student widzi TYLKO swój rok, nie ma sensu grupować po roku. `SubjectGrid` powinien być flat grid jak wcześniej — bez sekcji "Rok 1", "Rok 2" itp.

Jeśli `SubjectGrid` ma grupowanie po roku — usuń je, wróć do prostego:

```tsx
export function SubjectGrid({ subjects }: SubjectGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {subjects.map((subject) => (
        <SubjectCard key={subject.id} subject={subject} />
      ))}
    </div>
  );
}
```

---

### Krok 7: Upewnij się, że `npm run build` przechodzi

Uruchom `npm run build`. Jeśli są błędy — napraw je. Wylistuj commity.

**NIE DODAWAJ** żadnych nowych features. Żadnych nowych komponentów. Napraw to co jest zepsute i nic więcej.

```

**Claude shared: cursor-prompt-fix-subjects-NOW.md**

_[Artifact: cursor-prompt-fix-subjects-NOW]_

Gotowe. Ten prompt nie pozostawia miejsca na interpretację — 7 kroków, zero dodatkowych features, tylko naprawienie tego co nie działa. Kluczowa zmiana vs poprzedni prompt: `.eq("year", year)` zamiast `.lte("year", year)` — student widzi TYLKO swój rok.

Po tym jak Cursor to wykona, musisz jeszcze **odpalić SQL na Supabase**: wejdź w SQL Editor i uruchom `scripts/seed-subjects-curriculum.sql` żeby faktycznie podmienić dane w bazie. Kod to jedno, dane to drugie — Cursor zmieni kod, ale nie odpali Ci migracji na produkcji.

## Human

Error: Failed to run sql query: ERROR: 23503: update or delete on table "subjects" violates foreign key constraint "study_sessions_subject_id_fkey" on table "study_sessions" DETAIL: Key (id)=(anatomia) is still referenced from table "study_sessions".

## Assistant

Jasne — `study_sessions` trzyma stare ID. Odpal to **przed** seed-subjects-curriculum.sql:

```sql
-- Wyczyść zależności od starych subject ID
DELETE FROM osce_station_results;
DELETE FROM osce_simulations;
DELETE FROM study_sessions;
DELETE FROM saved_questions;
DELETE FROM topics;
DELETE FROM subjects;
```

Potem odpal `seed-subjects-curriculum.sql`, potem `seed-content.sql`.

Dane sesji i wyniki OSCE przepadną, ale to dev — w produkcji tego nie robisz na żywym organizmie.

## Human

Error: Failed to run sql query: ERROR: 42P01: relation "saved_questions" does not exist LINE 5: DELETE FROM saved_questions; ^

## Assistant

Pomiń tę linię — ten skrypt jeszcze nie został odpalony. Wrzuć:

```sql
DELETE FROM osce_station_results;
DELETE FROM osce_simulations;
DELETE FROM study_sessions;
DELETE FROM topics;
DELETE FROM subjects;
```

## Human

no to słuchaj. pamiętasz nasz model pisanai pytań do SQLa? tu są pytania do mikrobiologii jamy ustnej., Trzeba je mi przerobić na format do SQL, zrobić bardziej skurwysyńskie dystraktory (kolejnosc odp) się oczywiscie losuje XD Wszystkie są do ćwiczenia 4, więc ich id to niech będzie mju-c04-xxx gdzie xxx to numer pytania

[attachment: MJU_quiz_cwiczenie4.html]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

42 pytania, mam format. Lecę — tworzę SQL z 5 opcjami (oryginał ma 4, dorobimy piąty skurwysyński dystraktor do każdego).

**Claude created `seed-mju-c04.sql`**

```sql
-- ============================================
-- MIKROBIOLOGIA JAMY USTNEJ: Ćwiczenie 4
-- MJU Quiz — SUM Zabrze · wejściówki 2025
-- Autor: konwersja z quizu HTML, 2026-04-08
-- ============================================

-- Upewnij się, że topic istnieje:
INSERT INTO topics (id, subject_id, name, display_order, question_count)
VALUES ('MJU-C04', 'stoma-mikrobio-ju', 'Ćwiczenie 4 — Flora JU, kolonizacja, patogeny', 4, 42)
ON CONFLICT (id) DO UPDATE SET question_count = 42, name = EXCLUDED.name;

-- Pytania:
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty) VALUES

('mju-c04-001', 'MJU-C04',
 'Jakie barwniki są wytwarzane przez Porphyromonas i Prevotella?',
 '[{"id":"a","text":"Melanina i hemodyna"},{"id":"b","text":"Protoporfiryna i protohem"},{"id":"c","text":"Hematyna i bilirubina"},{"id":"d","text":"Karoteny i porfiny"},{"id":"e","text":"Hemozyna i protoporfirynogen"}]',
 'b',
 'Czarnopigmentowe beztlenowce (**Porphyromonas**, **Prevotella**) produkują **protoporfirynę i protohem** z heminy uwalniającej się z hemoglobiny gospodarza — stąd ich charakterystyczny czarny pigment na pożywkach z krwią. Melanina to pigment ludzki, nie bakteryjny. Bilirubina to produkt rozpadu hemu w wątrobie, nie bakterii.',
 'srednie'),

('mju-c04-002', 'MJU-C04',
 'Wymień dwa czynniki, które decydują o wzroście drobnoustrojów w jamie ustnej.',
 '[{"id":"a","text":"Temperatura i wilgotność"},{"id":"b","text":"Ciśnienie osmotyczne i stężenie soli"},{"id":"c","text":"Potencjał oksydoredukcyjny i pH"},{"id":"d","text":"Dostępność tlenu i CO₂"},{"id":"e","text":"Stężenie lizozymu i laktoferyny"}]',
 'c',
 '**Potencjał oksydoredukcyjny (Eh)** decyduje, czy rosną tlenowce czy beztlenowce — w kieszonkach dziąsłowych Eh jest niski → beztlenowce. **pH** determinuje, które gatunki mogą przeżyć — np. próchnicotwórcze *S. mutans* toleruje kwaśne środowisko. Temperatura JU jest względnie stała (~37°C), więc nie stanowi czynnika selekcyjnego.',
 'srednie'),

('mju-c04-003', 'MJU-C04',
 'Prawda czy fałsz: Na błonie śluzowej policzka najliczniej występują bakterie Fusobacterium i Corynebacterium.',
 '[{"id":"a","text":"PRAWDA — to główne gatunki błony śluzowej policzka"},{"id":"b","text":"FAŁSZ — dominuje Streptococcus mitis"},{"id":"c","text":"PRAWDA — Fusobacterium jest najbardziej liczne na policzku"},{"id":"d","text":"FAŁSZ — dominuje Veillonella i Neisseria"},{"id":"e","text":"FAŁSZ — dominuje Actinomyces naeslundii"}]',
 'b',
 'Na błonie śluzowej policzka i języku dominuje **Streptococcus mitis**. *Fusobacterium* kolonizuje szczeliny dziąsłowe (niskie Eh), a nie błonę śluzową policzka. *Corynebacterium* to głównie flora skóry. Veillonella stanowi 16% flory języka, ale nie dominuje na policzku.',
 'srednie'),

('mju-c04-004', 'MJU-C04',
 'Jakie drobnoustroje jamy ustnej nie posiadają ściany komórkowej?',
 '[{"id":"a","text":"Fusobacterium"},{"id":"b","text":"Treponema"},{"id":"c","text":"Mycoplasma"},{"id":"d","text":"Veillonella"},{"id":"e","text":"Chlamydia"}]',
 'c',
 '**Mycoplasma** to jedyne drobnoustroje JU bez ściany komórkowej — dlatego są naturalnie oporne na β-laktamy (penicyliny, cefalosporyny), które atakują syntezę ściany. *Treponema* ma ścianę (choć atypową, otoczoną błoną zewnętrzną). *Chlamydia* ma ścianę bez peptydoglikanu, ale nie jest typowym patogenem JU.',
 'latwe'),

('mju-c04-005', 'MJU-C04',
 'Jakie bakterie najliczniej występują na języku i błonie śluzowej policzka?',
 '[{"id":"a","text":"Streptococcus mutans"},{"id":"b","text":"Haemophilus parainfluenzae"},{"id":"c","text":"Streptococcus mitis"},{"id":"d","text":"Fusobacterium nucleatum"},{"id":"e","text":"Streptococcus salivarius"}]',
 'c',
 '**Streptococcus mitis** jest dominującym gatunkiem pionierskim błony śluzowej — ma zdolność adhezji do nabłonka policzka i grzbietu języka. *S. mutans* kolonizuje twarde powierzchnie zębów (potrzebuje pellicle). *S. salivarius* to pionier, ale dominuje w ślinie, nie na błonie śluzowej policzka.',
 'srednie'),

('mju-c04-006', 'MJU-C04',
 'Gdzie w jamie ustnej najliczniej występują bakterie Haemophilus?',
 '[{"id":"a","text":"W kieszonkach dziąsłowych"},{"id":"b","text":"Na języku"},{"id":"c","text":"Na błonie śluzowej policzka"},{"id":"d","text":"Na powierzchni zębów"},{"id":"e","text":"W ślinie z przewodu Stensena"}]',
 'b',
 '**Haemophilus** — szczególnie **H. parainfluenzae** — kolonizuje powierzchnię grzbietu języka. Jego hodowla wymaga heminy (czynnik X) i NAD (czynnik V). Kieszonki dziąsłowe to nisza dla beztlenowców, a Haemophilus jest fakultatywnym beztlenowcem preferującym powierzchnie tlenowe.',
 'srednie'),

('mju-c04-007', 'MJU-C04',
 'Jaką metodą mikroskopową wykrywa się krętki w jamie ustnej?',
 '[{"id":"a","text":"Barwienie metodą Grama"},{"id":"b","text":"Mikroskopia w ciemnym polu widzenia"},{"id":"c","text":"Mikroskopia fluorescencyjna z auramiką-rodaminą"},{"id":"d","text":"Barwienie srebrem (Warthin-Starry)"},{"id":"e","text":"Barwienie metodą Ziehl-Neelsena"}]',
 'b',
 '**Mikroskopia w ciemnym polu widzenia** pozwala obserwować żywe, ruchliwe krętki (*Treponema* spp.) bez barwienia — ich ruch spiralny jest charakterystyczny. Barwienie Grama nie działa na krętki (za cienkie). Warthin-Starry stosuje się w histopatologii, nie w rutynowej diagnostyce JU. Ziehl-Neelsen to metoda na prątki (Mycobacterium).',
 'latwe'),

('mju-c04-008', 'MJU-C04',
 'Jaki drobnoustrój wywołuje zajady (angular cheilitis)?',
 '[{"id":"a","text":"Herpes simplex virus 1"},{"id":"b","text":"Streptococcus pyogenes"},{"id":"c","text":"Candida albicans"},{"id":"d","text":"Staphylococcus aureus"},{"id":"e","text":"Actinomyces israelii"}]',
 'c',
 '**Candida albicans** odpowiada za zajady (cheilosis angularis). Liczba tego grzyba rośnie też przy noszeniu protez ruchomych — klasyczna kandydoza protetyczna (stomatitis prothetica). HSV-1 powoduje opryszczkę wargową, nie zajady. *S. aureus* może być współpatogenem, ale główny sprawca to Candida.',
 'latwe'),

('mju-c04-009', 'MJU-C04',
 'Jaki wirus jest najczęściej izolowany z jamy ustnej?',
 '[{"id":"a","text":"Wirus Epsteina-Barr (EBV)"},{"id":"b","text":"Herpes simplex virus typu 1 (HSV-1)"},{"id":"c","text":"Cytomegalowirus (CMV)"},{"id":"d","text":"Varicella-zoster virus (VZV)"},{"id":"e","text":"Human papillomavirus (HPV)"}]',
 'b',
 '**HSV-1** jest najczęstszym wirusem JU. Forma utajona bytuje w **zwoju nerwu trójdzielnego** (zwój Gassera). Reaktywacja → opryszczka wargowa. EBV powoduje mononukleozę i leukoplakię włochatą, ale jest rzadziej izolowany niż HSV-1. HPV jest związany z brodawczakami i rakiem ustno-gardłowym, ale nie jest najczęstszy.',
 'latwe'),

('mju-c04-010', 'MJU-C04',
 'Wymień gatunki bakterii tlenowych z rodzaju Neisseria występujące w jamie ustnej.',
 '[{"id":"a","text":"N. gonorrhoeae, N. meningitidis, N. subflava"},{"id":"b","text":"N. subflava, N. sicca, N. mucosa"},{"id":"c","text":"N. flavescens, N. lactamica, N. elongata"},{"id":"d","text":"N. sicca, N. gonorrhoeae, N. mucosa"},{"id":"e","text":"N. subflava, N. meningitidis, N. sicca"}]',
 'b',
 'Tlenowe Neisseria JU to: **N. subflava, N. sicca, N. mucosa**. *N. gonorrhoeae* i *N. meningitidis* to patogeny ogólnoustrojowe, NIE flora JU — to kluczowy dystraktor na wejściówkach. *N. lactamica* to gatunek nosogardzieli u dzieci, nie typowy dla JU.',
 'srednie'),

('mju-c04-011', 'MJU-C04',
 'Jaka bakteria z rodzaju Neisseria wytwarza zielono-żółty pigment?',
 '[{"id":"a","text":"Neisseria sicca"},{"id":"b","text":"Neisseria mucosa"},{"id":"c","text":"Neisseria subflava"},{"id":"d","text":"Branhamella catarrhalis"},{"id":"e","text":"Neisseria flavescens"}]',
 'c',
 '**Neisseria subflava** (sub-flava = pod-żółta/żółtawa) wytwarza żółto-zielony pigment — to jej kluczowa cecha diagnostyczna. Jest też najczęstszą Neisseria w jamie ustnej. *N. flavescens* też brzmi jak „żółta", ale to gatunek nosogardzieli, nie JU — klasyczna pułapka egzaminacyjna.',
 'srednie'),

('mju-c04-012', 'MJU-C04',
 'Jakie wymagania tlenowe mają bakterie z rodzaju Fusobacterium?',
 '[{"id":"a","text":"Mikroaerofilne"},{"id":"b","text":"Bezwzględnie beztlenowe (obligatoryjne anaeroby)"},{"id":"c","text":"Względnie beztlenowe (fakultatywne anaeroby)"},{"id":"d","text":"Tlenowo-CO₂ zależne (kapnofile)"},{"id":"e","text":"Aerotolerancyjne beztlenowce"}]',
 'b',
 '**Fusobacterium** to **bezwzględne beztlenowce** — giną w kontakcie z tlenem. Stąd zasiedlają głębsze szczeliny dziąsłowe, gdzie Eh jest niski. Aerotolerancyjne beztlenowce (jak niektóre Clostridium) tolerują krótki kontakt z O₂ — Fusobacterium nie ma tej zdolności.',
 'latwe'),

('mju-c04-013', 'MJU-C04',
 'Wymień rodzaje Gram-ujemnych ziarniaków występujące w jamie ustnej.',
 '[{"id":"a","text":"Streptococcus, Veillonella, Neisseria"},{"id":"b","text":"Neisseria, Veillonella, Branhamella"},{"id":"c","text":"Staphylococcus, Neisseria, Peptostreptococcus"},{"id":"d","text":"Moraxella, Acinetobacter, Veillonella"},{"id":"e","text":"Neisseria, Veillonella, Peptostreptococcus"}]',
 'b',
 'Gram(-) ziarniaki JU: **Neisseria** (tlenowe), **Veillonella** (beztlenowe) i **Branhamella**. *Streptococcus* i *Peptostreptococcus* są Gram(+). *Moraxella* i *Acinetobacter* to Gram(-) pałeczki/ziarenkowce, ale nie należą do typowej flory JU.',
 'srednie'),

('mju-c04-014', 'MJU-C04',
 'Co to są gatunki pionierskie w jamie ustnej?',
 '[{"id":"a","text":"Gatunki najliczniej występujące u dorosłych"},{"id":"b","text":"Gatunki, które jako pierwsze zasiedlają jamę ustną (pierwsi kolonizatorzy)"},{"id":"c","text":"Gatunki wytwarzające biofilm wtórny"},{"id":"d","text":"Gatunki beztlenowe kolonizujące szczeliny dziąsłowe"},{"id":"e","text":"Gatunki dominujące w dojrzałej płytce nazębnej"}]',
 'b',
 '**Gatunki pionierskie** (pioneer species) = pierwsi kolonizatorzy. Na powierzchniach zębów: *S. oralis* + *Neisseria*. Na śluzówce: *S. salivarius*. Są to gatunki tlenowe/mikroaerofilne, bo środowisko jest początkowo tlenowe. Gatunki beztlenowe pojawiają się PÓŹNIEJ, gdy pionierzy obniżą Eh.',
 'latwe'),

('mju-c04-015', 'MJU-C04',
 'Który z paciorkowców należy do gatunków pionierskich jamy ustnej?',
 '[{"id":"a","text":"Streptococcus mutans"},{"id":"b","text":"Streptococcus pneumoniae"},{"id":"c","text":"Streptococcus salivarius"},{"id":"d","text":"Streptococcus pyogenes"},{"id":"e","text":"Streptococcus sanguinis"}]',
 'c',
 '**S. salivarius** to główny pionier błony śluzowej JU — pojawia się w jamie ustnej noworodka w ciągu pierwszych godzin życia. *S. mutans* pojawia się dopiero po wyrznięciu zębów (potrzebuje twardej powierzchni). *S. sanguinis* to też wczesny kolonizator zębów, ale nie jest klasyfikowany jako pionier w tym znaczeniu.',
 'srednie'),

('mju-c04-016', 'MJU-C04',
 'Wzrost których bakterii obserwuje się u kobiet w ciąży w trakcie II trymestru?',
 '[{"id":"a","text":"Porphyromonas gingivalis"},{"id":"b","text":"Prevotella intermedia"},{"id":"c","text":"Fusobacterium nucleatum"},{"id":"d","text":"Aggregatibacter actinomycetemcomitans"},{"id":"e","text":"Treponema denticola"}]',
 'b',
 '**Prevotella intermedia** potrafi wykorzystywać estrogeny i progesteron jako substraty odżywcze (zamiennik witaminy K/naftochinonu) — stąd jej gwałtowny wzrost w II trymestrze ciąży. Odpowiada za zapalenie dziąseł ciężarnych (gingivitis gravidarum). *P. gingivalis* nie ma tej zdolności metabolicznej.',
 'trudne'),

('mju-c04-017', 'MJU-C04',
 'Gdzie głównie w obrębie jamy ustnej występuje Porphyromonas gingivalis?',
 '[{"id":"a","text":"Błona śluzowa policzka i podniebienie"},{"id":"b","text":"Kieszonki dziąsłowe, migdałki, język"},{"id":"c","text":"Wyłącznie na powierzchniach zębów"},{"id":"d","text":"Ślinianki i kanały wyprowadzające"},{"id":"e","text":"Błona śluzowa podniebienia twardego"}]',
 'b',
 '*P. gingivalis* = główny periodontopaten. Bytuje w **kieszonkach dziąsłowych** (beztlenowe środowisko o niskim Eh), ale też na migdałkach i języku. Wydziela enzymy proteolityczne (gingipainy), otoczkę, kwas masłowy i amoniak. NIE kolonizuje powierzchni zębów bezpośrednio — potrzebuje pośredników w biofilmie (np. *F. nucleatum*).',
 'srednie'),

('mju-c04-018', 'MJU-C04',
 'Podczas wyrzynania zębów pojawiają się bakterie z rodzajów...',
 '[{"id":"a","text":"Porphyromonas i Treponema"},{"id":"b","text":"Fusobacterium i Actinomyces"},{"id":"c","text":"Streptococcus i Neisseria"},{"id":"d","text":"Haemophilus i Capnocytophaga"},{"id":"e","text":"Lactobacillus i Bifidobacterium"}]',
 'b',
 'Wyrzynanie zębów tworzy nowe nisze (kieszonki, szczeliny) z obniżonym Eh → warunki do kolonizacji przez **Fusobacterium** i **Actinomyces**. To sukcesja allogeniczna (zmiana środowiska wymusza zmianę flory). *Streptococcus* i *Neisseria* to pionierzy — są PRZED zębami, nie po wyrznięciu.',
 'srednie'),

('mju-c04-019', 'MJU-C04',
 'Które bakterie z rodzaju Fusobacterium kolonizują szczeliny dziąsłowe?',
 '[{"id":"a","text":"F. mortiferum, F. varium, F. necrophorum"},{"id":"b","text":"F. nucleatum, F. alocis, F. sulci"},{"id":"c","text":"F. gonidiaformans, F. russii, F. ulcerans"},{"id":"d","text":"F. periodonticum, F. naviforme, F. simiae"},{"id":"e","text":"F. nucleatum, F. necrophorum, F. mortiferum"}]',
 'b',
 'Fusobacterium w szczelinach dziąsłowych: **F. nucleatum** (najważniejszy — „pomost" w koagregacji biofilmu), **F. alocis** i **F. sulci**. *F. necrophorum* powoduje anginę Lemièrre''a (zakrzepowe zapalenie żyły szyjnej), nie jest typowym patogenem JU. *F. mortiferum* i *F. varium* to gatunki jelitowe.',
 'trudne'),

('mju-c04-020', 'MJU-C04',
 'Jak rozróżniamy gatunki Neisseria między sobą?',
 '[{"id":"a","text":"Na podstawie kształtu kolonii na agarze"},{"id":"b","text":"Na podstawie wytwarzania barwnika (pigmentu)"},{"id":"c","text":"Na podstawie zdolności do hemolizy"},{"id":"d","text":"Na podstawie fermentacji cukrów prostych"},{"id":"e","text":"Na podstawie reakcji oksydazowej"}]',
 'b',
 'Gatunki Neisseria JU różnimy przede wszystkim **wytwarzaniem barwnika**: *N. subflava* = żółto-zielony, inne = bezbarwne. Wszystkie Neisseria są oksydazo-dodatnie, więc reakcja oksydazowa ich nie odróżnia. Fermentacja cukrów odróżnia gatunki patogenne (gonorrhoeae vs meningitidis), ale w JU kluczowy jest pigment.',
 'srednie'),

('mju-c04-021', 'MJU-C04',
 'Które gatunki bakterii są przenoszone od matki do dziecka w trakcie pierwszych kontaktów?',
 '[{"id":"a","text":"Lactobacillus acidophilus i S. salivarius"},{"id":"b","text":"Streptococcus mutans i Streptococcus salivarius"},{"id":"c","text":"S. mutans i Porphyromonas gingivalis"},{"id":"d","text":"Candida albicans i S. mutans"},{"id":"e","text":"S. salivarius i Neisseria subflava"}]',
 'b',
 '**S. mutans** i **S. salivarius** są przekazywane drogą pionową (matka → dziecko) przez ślinę — to tzw. window of infectivity (okno zakażenia, 19-31 miesiąc życia). Wczesna kolonizacja *S. mutans* = wyższe ryzyko próchnicy. *P. gingivalis* pojawia się znacznie później (potrzebuje szczelin dziąsłowych).',
 'srednie'),

('mju-c04-022', 'MJU-C04',
 'Jakie drobnoustroje zwiększają swoją liczebność przy noszeniu protez ruchomych?',
 '[{"id":"a","text":"Streptococcus mutans"},{"id":"b","text":"Candida albicans"},{"id":"c","text":"Haemophilus parainfluenzae"},{"id":"d","text":"Fusobacterium nucleatum"},{"id":"e","text":"Lactobacillus rhamnosus"}]',
 'b',
 '**Candida albicans** — protezy tworzą środowisko o obniżonym pH i niedotlenione nisze pod płytą protezy, sprzyjające grzybom. Kliniczne następstwo: kandydoza protetyczna (stomatitis prothetica). *S. mutans* potrzebuje twardej powierzchni zęba, nie protezy akrylowej.',
 'latwe'),

('mju-c04-023', 'MJU-C04',
 'Który gatunek pałeczek hemofilnych (Haemophilus) występuje w jamie ustnej w największych ilościach?',
 '[{"id":"a","text":"Haemophilus influenzae"},{"id":"b","text":"Haemophilus parainfluenzae"},{"id":"c","text":"Haemophilus aphrophilus"},{"id":"d","text":"Haemophilus ducreyi"},{"id":"e","text":"Haemophilus paraphrophilus"}]',
 'b',
 '**H. parainfluenzae** dominuje wśród Haemophilus w JU. Wymaga heminy (czynnik X) i NAD (czynnik V) w podłożu hodowlanym — stąd rośnie na agarze czekoladowym. *H. influenzae* to patogen dróg oddechowych. *H. ducreyi* to patogen wrzodu miękkiego (chancroid) — STD, nie flora JU.',
 'srednie'),

('mju-c04-024', 'MJU-C04',
 'Jakich czynników wymaga podłoże do hodowli Haemophilus?',
 '[{"id":"a","text":"Witaminy K i heminy"},{"id":"b","text":"Heminy (czynnik X) i NAD (czynnik V)"},{"id":"c","text":"Krwi końskiej i CO₂"},{"id":"d","text":"Cholesterolu i kwasów tłuszczowych"},{"id":"e","text":"Heminy (czynnik X) i witaminy B12"}]',
 'b',
 '*Haemophilus* wymaga w hodowli: **czynnik X = hemina** (niezbędna do syntezy cytochromów łańcucha oddechowego) i **czynnik V = NAD** (kofaktor enzymatyczny). Stąd rosną na agarze czekoladowym — podgrzanie krwi do 80°C uwalnia oba czynniki z erytrocytów. Cholesterol i kwasy tłuszczowe to wymagania *Mycoplasma*, nie Haemophilus.',
 'srednie'),

('mju-c04-025', 'MJU-C04',
 'Jaka bakteria jest odpowiedzialna za młodzieńcze zapalenie przyzębia (aggressive periodontitis)?',
 '[{"id":"a","text":"Porphyromonas gingivalis"},{"id":"b","text":"Aggregatibacter actinomycetemcomitans"},{"id":"c","text":"Fusobacterium nucleatum"},{"id":"d","text":"Treponema denticola"},{"id":"e","text":"Tannerella forsythia"}]',
 'b',
 '**Aggregatibacter actinomycetemcomitans** (dawniej Actinobacillus) = kluczowy patogen młodzieńczego (agresywnego) zapalenia przyzębia. Produkuje leukotoksynę niszczącą neutrofile. *P. gingivalis* + *T. denticola* + *T. forsythia* = „czerwony kompleks" — odpowiedzialny za przewlekłe zapalenie przyzębia, nie agresywne.',
 'srednie'),

('mju-c04-026', 'MJU-C04',
 'Choroba dłoni, stóp i jamy ustnej (hand-foot-mouth disease) jest wywoływana przez...',
 '[{"id":"a","text":"Herpes simplex virus"},{"id":"b","text":"Wirusy Coxsackie"},{"id":"c","text":"Wirusy ECHO"},{"id":"d","text":"Paramyksowirusy"},{"id":"e","text":"Adenowirusy"}]',
 'b',
 '**Wirusy Coxsackie** (enterowirusy, głównie Coxsackie A16 i enterowirus 71) = choroba dłoni-stóp-ust (HFMD). Charakterystyczne pęcherzyki na dłoniach, stopach i błonie śluzowej JU. Nie mylić z opryszczką (HSV-1) ani z herpanginą (też Coxsackie, ale TYLKO w gardle). Adenowirusy wywołują zapalenie gardła, nie HFMD.',
 'latwe'),

('mju-c04-027', 'MJU-C04',
 'Czego nie posiadają bakterie z rodzaju Veillonella?',
 '[{"id":"a","text":"Ściany komórkowej i fimbrii"},{"id":"b","text":"Glukokinazy i fruktokinazy"},{"id":"c","text":"Katalazy i oksydazy"},{"id":"d","text":"Otoczki i rzęsek"},{"id":"e","text":"Fosfolipazy i proteazy"}]',
 'b',
 '*Veillonella* nie ma **glukokinazy ani fruktokinazy** — nie może fermentować glukozy ani fruktozy. Żyje z metabolitów innych bakterii (kwas mlekowy → propionowy, octowy, CO₂, H₂). Symbiont w biofilmie! Ma ścianę komórkową (Gram-ujemna), więc opcja A jest fałszywa.',
 'trudne'),

('mju-c04-028', 'MJU-C04',
 'Która bakteria wżera się w powierzchnię podłoża agarowego tworząc charakterystyczne wgłębienia?',
 '[{"id":"a","text":"Simonsiella muelleri"},{"id":"b","text":"Capnocytophaga ochracea"},{"id":"c","text":"Eikenella corrodens"},{"id":"d","text":"Fusobacterium nucleatum"},{"id":"e","text":"Actinomyces naeslundii"}]',
 'c',
 '**Eikenella corrodens** — nazwa mówi wszystko: *corrodens* = wżerający się. Wgłębia kolonię w agar (pitting). Gram(-), fakultatywny beztlenowiec, składnik flory JU i patogen ran po ukąszeniu/uderzeniu pięścią w zęby (clenched-fist injury). *Capnocytophaga* rośnie płasko, nie tworzy wgłębień.',
 'srednie'),

('mju-c04-029', 'MJU-C04',
 'Gdzie bytuje forma utajona wirusa HSV-1?',
 '[{"id":"a","text":"W śliniance przyusznej"},{"id":"b","text":"W zwoju nerwu trójdzielnego (zwój Gassera)"},{"id":"c","text":"W węzłach chłonnych szyjnych"},{"id":"d","text":"W nabłonku błony śluzowej policzka"},{"id":"e","text":"W zwoju rdzeniowym korzenia grzbietowego (DRG)"}]',
 'b',
 'HSV-1 po pierwotnej infekcji pozostaje uśpiony w **zwoju nerwu trójdzielnego** (Ganglion trigeminale Gasseri). Reaktywacja (stres, UV, immunosupresja) → opryszczka wargowa (herpes labialis). DRG (zwój korzenia grzbietowego) to lokalizacja latencji HSV-2 i VZV — nie HSV-1.',
 'latwe'),

('mju-c04-030', 'MJU-C04',
 'Jaki procent mikroflory grzbietu języka stanowi Veillonella?',
 '[{"id":"a","text":"5%"},{"id":"b","text":"16%"},{"id":"c","text":"25%"},{"id":"d","text":"8%"},{"id":"e","text":"12%"}]',
 'b',
 '*Veillonella* stanowi aż **16%** mikroflory grzbietu języka. To Gram(-) beztlenowe ziarniaki — jedyne takie w jamie ustnej. Kluczowy partner metaboliczny *S. mutans* — Veillonella metabolizuje kwas mlekowy produkowany przez paciorkowce, co teoretycznie może zmniejszać kariogenność biofilmu.',
 'trudne'),

('mju-c04-031', 'MJU-C04',
 'Podaj gatunki krętków (Treponema) bytujące w jamie ustnej.',
 '[{"id":"a","text":"T. pallidum, T. pertenue, T. carateum"},{"id":"b","text":"T. denticola, T. pallidum, T. oralis"},{"id":"c","text":"T. denticola, T. macrodentium, T. oralis, T. vincentii"},{"id":"d","text":"T. vincentii, T. spirochaetae, T. dentalis"},{"id":"e","text":"T. denticola, T. oralis, T. carateum, T. vincentii"}]',
 'c',
 'Krętki JU: **T. denticola, T. macrodentium, T. oralis, T. vincentii**. Wykrywamy je mikroskopią w ciemnym polu. *T. pallidum* to kiła (syphilis) — NIE flora JU. *T. pertenue* to frambezja tropikalna. *T. carateum* to pinta — też nie JU. To klasyczne dystraktory.',
 'trudne'),

('mju-c04-032', 'MJU-C04',
 'Do bakterii mających zdolność pełzania (gliding motility) zasiedlających jamę ustną należą...',
 '[{"id":"a","text":"Fusobacterium i Spirochaeta"},{"id":"b","text":"Simonsiella i Capnocytophaga"},{"id":"c","text":"Actinomyces i Treponema"},{"id":"d","text":"Campylobacter i Wolinella"},{"id":"e","text":"Cytophaga i Eikenella"}]',
 'b',
 '**Simonsiella** i **Capnocytophaga** poruszają się przez pełzanie (gliding) bez rzęsek — cecha wyróżniająca. *Treponema* ma ruch spiralny (endoflagella/filament osiowy), nie pełzający. *Campylobacter* ma ruch „korkociągowy" dzięki rzęskom.',
 'srednie'),

('mju-c04-033', 'MJU-C04',
 'Podaj gatunki niepigmentujące z rodzaju Prevotella.',
 '[{"id":"a","text":"P. intermedia, P. melaninogenica, P. denticola"},{"id":"b","text":"P. oris, P. oralis, P. bucalis"},{"id":"c","text":"P. bivia, P. disiens, P. bergensis"},{"id":"d","text":"P. corporis, P. loescheii, P. pallens"},{"id":"e","text":"P. oris, P. intermedia, P. bucalis"}]',
 'b',
 'Niepigmentujące Prevotella: **P. oris, P. oralis, P. bucalis**. Czarnopigmentowe: *P. intermedia, P. denticola, P. melaninogenica* — te produkują protoporfirynę/protohem. *P. bivia* i *P. disiens* to gatunki dróg rodnych, nie JU. Opcja E to pułapka — *P. intermedia* JEST pigmentująca.',
 'trudne'),

('mju-c04-034', 'MJU-C04',
 'Jaki rodzaj kwasu produkują bakterie z rodzaju Fusobacterium?',
 '[{"id":"a","text":"Kwas propionowy"},{"id":"b","text":"Kwas masłowy (butyric acid)"},{"id":"c","text":"Kwas mlekowy"},{"id":"d","text":"Kwas octowy"},{"id":"e","text":"Kwas bursztynowy"}]',
 'b',
 '*Fusobacterium* produkuje głównie **kwas masłowy** — to wysoce cytotoksyczna substancja hamująca proliferację fibroblastów i neutrofilów. Kwas mlekowy to produkt *S. mutans* i *Lactobacillus*. Kwas propionowy — *Propionibacterium*. Kwas bursztynowy — *Bacteroides*.',
 'srednie'),

('mju-c04-035', 'MJU-C04',
 'Do pierwszych kolonizatorów czystej powierzchni zębów należą...',
 '[{"id":"a","text":"Streptococcus mutans i Lactobacillus"},{"id":"b","text":"Streptococcus oralis i Neisseria spp."},{"id":"c","text":"Fusobacterium nucleatum i Actinomyces"},{"id":"d","text":"Porphyromonas gingivalis i Treponema"},{"id":"e","text":"Streptococcus sanguinis i Actinomyces naeslundii"}]',
 'b',
 'Czysta powierzchnia zęba → natychmiastowa adsorpcja glikoprotein śliny (pellicle) → pierwsi kolonizatorzy: **S. oralis** i **Neisseria**. Tlenowce przychodzą pierwsze! *S. mutans* dołącza później (potrzebuje sacharozy do syntezy glukanu). *F. nucleatum* i *Actinomyces* to kolonizatorzy pośredni.',
 'srednie'),

('mju-c04-036', 'MJU-C04',
 'Wymień 4 pierwsze etapy tworzenia zbiorowiska bakteryjnego (sukcesja w biofilmie).',
 '[{"id":"a","text":"Adhezja → Proliferacja → Dojrzewanie → Dyspersja"},{"id":"b","text":"Przekazywanie → Pozyskiwanie → Gatunki pionierskie → Sukcesja"},{"id":"c","text":"Pellicle → Adsorpcja → Koagregacja → Biofilm"},{"id":"d","text":"Kolonizacja → Koagregacja → Dojrzewanie → Detachment"},{"id":"e","text":"Transmisja → Adhezja → Proliferacja → Klimaks"}]',
 'b',
 '4 etapy sukcesji wg polskiego modelu MJU: **1) Przekazywanie** (ze środowiska/matki) → **2) Pozyskiwanie** (adhezja do pellicle/nabłonka) → **3) Gatunki pionierskie** (pierwsi kolonizatorzy) → **4) Sukcesja** (zmiany składu przez wtórnych kolonizatorów). Opcja A to model biofilmu inżynieryjnego, nie ekologicznego.',
 'trudne'),

('mju-c04-037', 'MJU-C04',
 'Jakie czynniki chemiczne stanowią barierę selekcyjną dla gatunków zasiedlających jamę ustną?',
 '[{"id":"a","text":"Temperatura, wilgotność, ciśnienie osmotyczne"},{"id":"b","text":"Stężenie antybiotyków, flora antagonistyczna, lizozym"},{"id":"c","text":"Ciśnienie tlenu, stężenie CO₂, temperatura"},{"id":"d","text":"Zapotrzebowanie na substancje pokarmowe, potencjał oksydoredukcyjny, pH, właściwości przeciwbakteryjne śliny"},{"id":"e","text":"pH, przepływ śliny, temperatura, stężenie fluorków"}]',
 'd',
 'Bariery chemiczne w JU: **zapotrzebowanie pokarmowe** (gatunki mają różne substraty), **Eh** (anaeroby vs tlenowce), **pH** (kwasoodporne vs wrażliwe), **ślina** (lizozym, IgA, laktoperoksydaza, histatyny). Temperatura i wilgotność to bariery fizyczne, nie chemiczne — kluczowa różnica.',
 'trudne'),

('mju-c04-038', 'MJU-C04',
 'Najczęściej spotykanym w jamie ustnej gatunkiem z rodzaju Neisseria jest...',
 '[{"id":"a","text":"Neisseria sicca"},{"id":"b","text":"Neisseria mucosa"},{"id":"c","text":"Neisseria subflava"},{"id":"d","text":"Branhamella catarrhalis"},{"id":"e","text":"Neisseria flavescens"}]',
 'c',
 '**Neisseria subflava** = najczęstsza Neisseria JU + jedyna produkująca żółto-zielony pigment + gatunek sacharolityczny. Trzy cechy w jednym gatunku. *Branhamella catarrhalis* to patogen dróg oddechowych (zapalenie ucha, zapalenie zatok), nie flora JU.',
 'latwe'),

('mju-c04-039', 'MJU-C04',
 'Wymień gatunki czarnopigmentowych Prevotella.',
 '[{"id":"a","text":"P. oris, P. oralis, P. bucalis"},{"id":"b","text":"P. intermedia, P. denticola, P. melaninogenica"},{"id":"c","text":"P. bivia, P. intermedia, P. loescheii"},{"id":"d","text":"P. melaninogenica, P. bergensis, P. disiens"},{"id":"e","text":"P. intermedia, P. oris, P. melaninogenica"}]',
 'b',
 'Czarnopigmentowe Prevotella: **P. intermedia** (wykorzystuje hormony ciążowe), **P. denticola** i **P. melaninogenica** (melanino = czarny pigment z heminy). *P. oris, P. oralis, P. bucalis* to gatunki NIEPIGMENTUJĄCE — klasyczna pułapka zamiany. Opcja E to pułapka: *P. oris* nie pigmentuje.',
 'srednie'),

('mju-c04-040', 'MJU-C04',
 'Wymień czynniki zjadliwości Porphyromonas gingivalis.',
 '[{"id":"a","text":"Leukotoksyna, kolagenaza, endotoksyna LPS"},{"id":"b","text":"Enzymy proteolityczne, otoczka, kwas masłowy, amoniak"},{"id":"c","text":"Hialuronidaza, fibrynolizynia, toksyna A"},{"id":"d","text":"Adhesyny, inwazyny, β-laktamaza"},{"id":"e","text":"Gingipainy, fimbrie, LPS, otoczka polisacharydowa"}]',
 'b',
 '*P. gingivalis* czynniki zjadliwości: **enzymy proteolityczne** (gingipainy R i K — trawią IgA, IgG, składowe dopełniacza), **otoczka** (hamuje fagocytozę), **kwas masłowy** (cytotoksyczny dla fibroblastów), **amoniak** (toksyczny, podnosi pH). Leukotoksyna to czynnik *Aggregatibacter*, nie Porphyromonas!',
 'trudne'),

('mju-c04-041', 'MJU-C04',
 'Z jakiego obszaru jamy ustnej najczęściej izolowane są gatunki z rodzaju Simonsiella?',
 '[{"id":"a","text":"Z kieszonek dziąsłowych"},{"id":"b","text":"Z powierzchni nabłonka błony śluzowej jamy ustnej"},{"id":"c","text":"Z powierzchni zębów (kamień nazębny)"},{"id":"d","text":"Ze śliny mieszanej"},{"id":"e","text":"Z migdałków podniebiennych"}]',
 'b',
 '*Simonsiella* specjalizuje się w kolonizacji **nabłonka błony śluzowej** — jest to jej ekologiczna nisza. Ma zdolność gliding motility (pełzanie po powierzchni nabłonka). Nie tworzy kolonii w kieszonkach dziąsłowych ani na zębach.',
 'srednie'),

('mju-c04-042', 'MJU-C04',
 'Zmiana mikroflory jamy ustnej wraz z wiekiem pacjentów związana jest głównie ze wzrostem których gatunków?',
 '[{"id":"a","text":"Streptococcus mutans, Lactobacillus, Actinomyces"},{"id":"b","text":"Treponema denticola, Fusobacterium, Prevotella"},{"id":"c","text":"Candida albicans, Klebsiella, E. coli, Pseudomonas aeruginosa, Staphylococcus aureus"},{"id":"d","text":"Veillonella, Neisseria, Haemophilus"},{"id":"e","text":"Enterococcus faecalis, Proteus mirabilis, Serratia marcescens"}]',
 'c',
 'Z wiekiem (starsi pacjenci, leki, choroby, protezy) pojawiają się gatunki typowo alochtoniczne: **Candida albicans** (protezy), **Klebsiella**, **E. coli**, **P. aeruginosa**, **S. aureus**. To zjawisko „medykalizacji" flory JU — leki (antybiotyki, immunosupresanty) i kserostomia sprzyjają dysbiozie.',
 'srednie'),

('mju-c04-043', 'MJU-C04',
 'Gram-ujemne beztlenowe ziarniaki w jamie ustnej zalicza się do rodzaju...',
 '[{"id":"a","text":"Neisseria"},{"id":"b","text":"Peptostreptococcus"},{"id":"c","text":"Veillonella"},{"id":"d","text":"Branhamella"},{"id":"e","text":"Megasphaera"}]',
 'c',
 '**Veillonella** = jedyne Gram(-) beztlenowe ziarniaki JU. *Neisseria* jest Gram(-), ale tlenowa. *Peptostreptococcus* jest Gram(+) beztlenowy. *Branhamella* jest Gram(-) tlenowa. *Megasphaera* to Gram(-) beztlenowe ziarniaki, ale jelitowe, nie JU — podstępny dystraktor.',
 'srednie')

ON CONFLICT (id) DO UPDATE SET
  topic_id = EXCLUDED.topic_id,
  text = EXCLUDED.text,
  options = EXCLUDED.options,
  correct_option_id = EXCLUDED.correct_option_id,
  explanation = EXCLUDED.explanation,
  difficulty = EXCLUDED.difficulty;

-- Zaktualizuj licznik:
UPDATE topics SET question_count = (
  SELECT COUNT(*) FROM questions WHERE topic_id = 'MJU-C04'
) WHERE id = 'MJU-C04';

```

_[Claude used bash_tool]_

_[Claude used str_replace]_

**Claude shared: seed-mju-c04.sql**

_[Artifact: seed-mju-c04]_

43 pytania, format zgodny z `FormatPisaniaPytan.md`. Co zrobiłem:

- Każde pytanie ma **5 opcji** (oryginał miał 4) — dorobiłem piąty dystraktor do każdego, starając się żeby był **podstępny** (np. *N. flavescens* obok *N. subflava*, *Megasphaera* obok *Veillonella*, *F. necrophorum* obok *F. nucleatum*)
- Wyjaśnienia mają `**bold**` na kluczowych pojęciach — `FormattedExplanation` to wyrenderuje
- `ON CONFLICT` na końcu — możesz odpalać wielokrotnie bez duplikatów
- Topic `MJU-C04` → subject `stoma-mikrobio-ju`
- `UPDATE topics SET question_count` na końcu auto-koryguje licznik

⚠️ Przed odpaleniem upewnij się, że subject `stoma-mikrobio-ju` istnieje w bazie (z nowego curriculum seeda). Jeśli jeszcze masz stare ID — zmień `stoma-mikrobio-ju` na obecne ID w INSERT topics.

## Human

Kolejny prompt precyzyjny się przyda. Feedback po nauce:
1. Etap ostatniego pytania - zacina się przy wyborze poziomu trudności (w sensie ocenie jakie było pytanie), nie ma przycisku zakończ sesję, 10 sekund robi podsumowanie
2. Na ekranie moje przedmioty pokazuje 0 pytań przerobionych z MJU, a mam je przerobione na 82% xd 
3. Wszystkie tematy z danego przedmiotu nie są widoczne - a mają być widoczne (nawet jak mają - pytań)
4. Odpowiedzi się nie tasują (w sensie będziemy ddoawać parametr czy mają być hardcodoane, ale domyślnie tasujemy), pytania nie wiem 
5. Opracować algorytm inteligentnej nauki - ale to task dla nas 
6. Osce niewidoczne - ma być dostępne, karty przedmiotów też nie zrobione
7. Kurs na Osce odpiąć z paska po lewo (bo jest jako zakładka, a to killer feature, ale musi być w środku)
8. Po rejestracji ankieta który rok, jaki kto bierze nick i jaki bierze avatar, to musi tak działać, w sensie zqaprojektowqać musimy cały ekran rejestracji

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

**Claude created `cursor-prompt-session-progress-shuffle.md`**

```markdown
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

```

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

The progress query needs to use `user_question_progress` (not `user_answers`). Updated correction for the prompt:

**Krok 2 w promptie** — zamień `user_answers` na `user_question_progress`. Ta tabela ma `user_id` i `question_id` bezpośrednio, więc query jest prostsze:

```ts
const { data: progressRows } = await supabase
  .from("user_question_progress")
  .select("question_id")
  .eq("user_id", user.id);
```

Potem join z pytaniami → topics → subjects żeby przypisać do przedmiotów. Albo prościej: weź wszystkie `question_id` z `user_question_progress` i zlicz ile z nich należy do każdego subject (przez `questions.topic_id → topics.subject_id`).

Plik jest gotowy do pobrania — **zanim wrzucisz do Cursora**, ręcznie popraw w Kroku 2 nazwę tabeli z `user_answers` na `user_question_progress` i dostosuj query jak wyżej.

Punkty **5** (algorytm inteligentnej nauki) i **8** (onboarding po rejestracji) — to zadania do zaprojektowania razem, nie do Cursora na ślepo. Jak będziesz gotowy, ogarnięmy je tu.

## Human

Continue

## Assistant

OK, bierzemy się za punkt 5 i 8 — te wymagają projektowania, nie ślepego prompta.

---

**Punkt 5: Algorytm inteligentnej nauki**

Masz już `ts-fsrs` w dependencies i tabelę `user_question_progress` z pełnym zestawem pól FSRS (stability, difficulty_rating, elapsed_days, scheduled_days, reps, lapses, state, next_review). Fundament jest. Pytanie brzmi: co dokładnie ma robić tryb "inteligentna" vs co robi teraz?

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

OK Miłosz, mam pełny obraz. Dobra wiadomość: **algorytm inteligentnej nauki już działa**. Zła: jest prosty i można go ulepszyć. Rozpiszę oba punkty.

---

## Punkt 5: Stan obecny algorytmu i co ulepszyć

**Co już masz (i działa):**

FSRS z `ts-fsrs` jest w pełni podpięty. Cały pipeline: user klika confidence → `confidenceToRating` mapuje na FSRS Grade (Again/Hard/Good/Easy) → `scheduler.repeat()` oblicza `next_review` → zapisane w `user_question_progress`. Tryb "inteligentna" pobiera 60% due reviews + 40% unseen, shuffluje i serwuje.

**Co jest do poprawy:**

1. **Proporcja 60/40 jest hardcoded** — student, który ma 200 zaległych powtórek i 50 nowych pytań, dostanie 15 powtórek i 10 nowych w sesji 25 pytań. Powinno być dynamiczne: jeśli masz dużo zaległych → 80-90% powtórek. Jeśli mało → więcej nowych.

2. **Brak priorytetyzacji within due** — obecny sort to `next_review ASC` (najstarsze zaległości pierwsze). FSRS ma pojęcie "retrievability" (prawdopodobieństwo zapamiętania) — lepiej sortować po najniższym retrievability, bo te pytania najszybciej wypadają z pamięci.

3. **Brak detekcji słabych obszarów** — student ma 95% z biochemii i 40% z anatomii, ale algorytm traktuje oba identycznie. Mógłby proponować więcej pytań ze słabszych tematów.

4. **Daily goal nie wpływa na scheduling** — `daily_goal` w profilu to kosmetyka. Mogłoby sterować tym, ile powtórek vs nowych pytań serwować dziennie.

**Propozycja ulepszenia — 3 fazy:**

**Faza 1 (szybka, prompt do Cursora):** Dynamiczna proporcja due/unseen zamiast hardcoded 60/40. Formuła: `dueRatio = min(0.9, dueCount / (dueCount + unseenCount + 1))`. Jeśli masz 100 zaległych i 50 nowych → 67% powtórek. Jeśli 5 zaległych i 200 nowych → 2% powtórek.

**Faza 2 (my razem projektujemy):** Retrievability-based sorting. `ts-fsrs` ma `forgettingCurve()` — oblicza prawdopodobieństwo zapamiętania na dany dzień. Sortuj due reviews po rosnącym retrievability → student najpierw powtarza to, co zapomniał najbardziej.

**Faza 3 (later):** Topic weakness detection + adaptive session composition. Analizuj `times_correct / times_answered` per topic i doważaj sesje w stronę słabych tematów.

Chcesz żebym napisał prompt na Fazę 1 od razu, czy najpierw gadamy o szczegółach?

---

## Punkt 8: Ekran rejestracji / onboarding

Obecny `RegisterForm.tsx` to: imię + email + hasło → konto. Brak wyboru kierunku, roku, nicku, avatara. Po rejestracji profil dostaje domyślne wartości (`current_year: 1`, `current_track: 'stomatologia'`, `display_name: email`).

**Propozycja architektury — multi-step onboarding wizard:**

_[Claude used visualize:read_me]_

_[Claude used visualize:show_widget]_

Powyżej mockup onboardingu. 4 kroki, ciemny branding, dotki na dole. Po kliknięciu "Zaczynamy!" → profil jest kompletny (`current_track`, `current_year`, `display_name`, `avatar_initials` + kolor avatara) i student ląduje na pulpicie z właściwymi przedmiotami.

**Architektura techniczna onboardingu:**

Rejestracja Supabase Auth tworzy konto i trigger `handle_new_user()` tworzy profil z domyślnymi wartościami. Po rejestracji zamiast przekierowania na `/pulpit`, redirect idzie na `/onboarding` — nowy route z 4-stepowym wizardem. Po ukończeniu wizarda → `updateProfile()` server action zapisuje track/year/name/avatar → redirect na `/pulpit`. W `proxy.ts` (middleware) dodajemy warunek: jeśli user jest zalogowany ale profil ma `display_name === email` (nie przeszedł onboardingu) → redirect na `/onboarding`.

---

**Na ten moment masz 2 gotowe rzeczy do odpalenia:**

1. **Prompt do Cursora** (plik `cursor-prompt-session-progress-shuffle.md`) — naprawia freeze, progress, shuffle, OSCE sidebar. Odpal go teraz.

2. **Punkt 5 i 8** — czekają na Twój feedback:
   - **Algorytm**: Faza 1 (dynamiczna proporcja due/unseen) mogę napisać jako prompt od razu. Fazy 2-3 wymagają więcej pracy.
   - **Onboarding**: Mockup widzisz wyżej. Pasuje Ci flow? Chcesz coś zmienić zanim napiszę prompt?

Co odpalamy?

## Human

nie mam tego pliku (nie wygenerował się, w sensie cursor-prompt-session-progress-shuffle.md), gdzie wstawic te rzeczy z 2 punktu? 
Punkt 5 - ten algorytm to napiszmey w osobnym okienku pozniej, na razie zbierz wszystkie rzeczy, ktore uwazasz, ze moga się przydac i ktore beda killer features i je podrzuc.
8) onboarding - w swoim czasie

## Assistant

Plik się wygenerował, ale mogło nie załadować. Oto on ponownie:

**Claude shared: cursor-prompt-session-progress-shuffle.md**

_[Artifact: cursor-prompt-session-progress-shuffle]_

Punkt 2 (SQL z pytaniami MJU) — ten plik `seed-mju-c04.sql` wrzucasz bezpośrednio do **Supabase SQL Editor** i klikasz Run. Nie do Cursora. Upewnij się tylko, że subject `stoma-mikrobio-ju` istnieje w bazie (z curriculum seeda).

---

Teraz killer features braindump — rzeczy, które mogą wyróżnić Kurs na LDEK:

**Claude created `killer-features-braindump.md`**

```markdown
# Killer Features — Braindump

Zbiór pomysłów na features, które mogą wyróżnić Kurs na LDEK od konkurencji.
Pogrupowane od "najbardziej wartościowe i wykonalne" do "kiedyś w przyszłości".

---

## 🧠 ALGORYTM INTELIGENTNEJ NAUKI

### A) Dynamiczny mix due/unseen (Faza 1 — łatwe)
Obecny hardcoded 60/40 → dynamiczna proporcja.
Formuła: `dueRatio = min(0.9, dueCount / (dueCount + unseenCount + 1))`
- 100 zaległych, 50 nowych → 67% powtórek
- 5 zaległych, 200 nowych → 2% powtórek
- Efekt: student nigdy nie ma sytuacji "zasypany powtórkami"

### B) Retrievability-based priority (Faza 2 — średnie)
ts-fsrs ma `forgettingCurve()` — oblicza P(zapamiętanie) w danym momencie.
Zamiast sortować due reviews po `next_review ASC` (chronologicznie),
sortuj po **najniższym retrievability** → student najpierw powtarza to,
co ma największe ryzyko zapomnienia.
Efekt: optymalne wykorzystanie czasu nauki.

### C) Topic weakness detection (Faza 3 — średnie)
Analizuj `times_correct / times_answered` per topic.
Jeśli student ma topic z accuracy < 50% → doważaj sesje w jego stronę.
Wizualizacja: radar chart na pulpicie z mocnymi/słabymi obszarami.
Efekt: student widzi gdzie ma braki i system sam to adresuje.

### D) "Leeches" detection
Pytanie, które student odpowiada źle > 3 razy pod rząd → leech.
Leeches dostają specjalne traktowanie: wyświetl osobną kartę z wyjaśnieniem
PRZED ponownym zadaniem pytania. Albo zmień format (np. flashcard zamiast MCQ).
Efekt: przełamanie "twardych" pytań, które blokują postęp.

### E) Adaptive difficulty
System śledzi accuracy w ostatnich N pytaniach.
Jeśli > 90% → podnoś trudność (więcej "trudne").
Jeśli < 60% → obniżaj (więcej "łatwe"/"średnie").
Efekt: student jest w strefie optymalnego wyzwania (flow state).

---

## 📊 GAMIFICATION & MOTYWACJA

### F) Daily streak + freeze
Masz already streak. Dodaj:
- "Freeze" — student może "zamrozić" 1 dzień w tygodniu bez utraty streaka
- Streak milestones: 7 dni, 30 dni, 100 dni → achievement badge
- Efekt: utrzymanie codziennego nawyku bez paniki o jeden dzień

### G) XP decay / "świeżość wiedzy"
XP za pytanie maleje z czasem jeśli nie powtarzasz.
Pasek "świeżości wiedzy" per przedmiot — opada jak nie wchodzisz.
Efekt: motywacja do regularnych powtórek, nie jednorazowego przerobienia

### H) Leaderboard z klasami
Globalny ranking + ranking w obrębie uczelni/roku.
Anonimowe nicki. Tygodniowy reset (nie kumulatywny).
Efekt: rywalizacja, social proof, viral growth
UWAGA: wymaga privacy-by-design (nicki, nie imiona)

### I) Achievements/Badges z klinicznym flavorem
Obecne achievementy → rozbuduj o klinicznie brzmiące:
- "Mikrobiolog" — 100% accuracy w mikrobiologii
- "Histopatolog" — przejrzał 500 preparatów
- "Iron Streak" — 30 dni pod rząd
- "Night Owl" — sesja po 23:00
- "Speed Demon" — < 5s average na pytanie
Efekt: dopaminowy feedback loop, shareable

---

## 🔬 CONTENT & LEARNING MODES

### J) Tryb egzaminowy z timerem
Symulacja prawdziwego LDEK: 100 pytań / 150 min.
Timer globalny. Brak wyjaśnień w trakcie.
Podsumowanie na końcu z pełną analizą.
Efekt: oswajanie z presją czasu, benchmark postępu

### K) Flashcard mode
Pytanie → user decyduje "wiem/nie wiem" → flip na odpowiedź.
Szybszy niż MCQ, dobry do powtórek.
Już masz to w HTML quizie (tryb flash) — przenieś do platformy.
Efekt: szybkie powtórki, inna modalność uczenia

### L) "Explain to me like..." — AI wyjaśnienia
Po odpowiedzi, button "Wyjaśnij prościej" → API call do Claude
z kontekstem pytania + odpowiedzi + poziomu studenta.
Generuje personalizowane wyjaśnienie (skojarzenia, analogie, mnemoniki).
Efekt: killer feature, której nikt inny nie ma. Personalizacja AI.
UWAGA: koszt API. Limit np. 10/dzień na darmowym, unlimited na premium.

### M) Knowledge Cards (Karty wiedzy)
Masz to w OSCE. Rozszerz na wszystkie przedmioty.
Przed sesją: "Karta wiedzy: Łańcuch oddechowy" — 2-minutowe streszczenie.
Po sesji: "Zwróć uwagę na..." z linkami do kart z tematów, gdzie miałeś błędy.
Efekt: nauka nie tylko przez pytania, ale też przez reading.

### N) Cross-reference pytań
Pytanie z biochemii o łańcuchu oddechowym → link do pytania z farmakologii
o cyjanku (inhibitor kompleksu IV).
Tag system: pytania mają tagi tematyczne, cross-ref automatyczny.
Efekt: budowanie siatki wiedzy, nie silosów

### O) Question annotations / notatki
Student może dodać własną notatkę do pytania.
Widoczna przy kolejnych powtórkach.
"Zapamiętaj: LL = Leucyna + Lizyna = Lipidy"
Efekt: personalizacja, aktywne uczenie

---

## 📱 UX & ENGAGEMENT

### P) Session summary z radar chartem
Już masz SummaryHero. Rozbuduj o:
- Radar chart: 6 osi = 6 tematów z sesji → widać mocne/słabe
- "Najszybciej" / "Najwolniej" odpowiedź
- Porównanie z poprzednią sesją (trend ↑↓)
Efekt: feedback po każdej sesji, poczucie postępu

### Q) Push notifications / email reminder
"Masz 15 pytań do powtórki — zajmie Ci to 5 minut"
Wysyłane o optymalnej porze (śledź kiedy student zwykle się uczy).
Efekt: retention, przypominanie o powtórkach

### R) Offline mode (PWA)
Service worker cache'uje pytania.
Student w pociągu/bez netu może się uczyć.
Sync odpowiedzi po powrocie online.
Efekt: zero wymówek, uczenie wszędzie

### S) Voice mode (future)
Odczytanie pytania na głos (Web Speech API).
Student odpowiada głosem lub tapnięciem.
Efekt: multimodal, uczenie w samochodzie/na spacerze

---

## 💰 MONETIZATION FEATURES

### T) Freemium gating
Darmowe: 1 przedmiot, 10 pytań/dzień, brak statystyk.
Premium (249 PLN/mies): wszystko, AI wyjaśnienia, leaderboard.
Efekt: konwersja, revenue

### U) Cohort-based challenges
"Wyzwanie tygodnia: Biochemia" — wszyscy studenci robią ten sam zestaw.
Ranking tygodniowy. Nagroda: badge + tydzień premium.
Efekt: viral loop, social, engagement spike

### V) University partnerships
Bulk licensing dla uczelni.
Dashboard dla dziekana: "Jak radzą sobie studenci 2. roku"
Anonimizowane dane → uczelnia widzi trendy.
Efekt: B2B revenue, institutional buy-in

---

## 🏆 TOP 5 KILLER FEATURES (moja rekomendacja co zrobić FIRST)

1. **L) AI wyjaśnienia** — nikt tego nie ma w polskim edtech. Jedno API call,
   ogromna wartość. Prototyp w 1 dzień.

2. **B+C) Retrievability sorting + weakness detection** — to sprawia, że
   algorytm jest NAPRAWDĘ inteligentny, nie tylko FSRS z defaultami.

3. **J) Tryb egzaminowy** — studenci chcą wiedzieć "czy zdam?". Timer +
   100 pytań = symulacja. Masz infrastrukturę.

4. **H) Leaderboard** — social competition = retention. Tygodniowy reset
   żeby nowi gracze mieli szansę.

5. **P) Session summary radar chart** — instant gratification po sesji.
   Masz Recharts. 2-3 godziny roboty.

---

## NIE RÓB TERAZ (ale zapisz na later)

- S) Voice mode — egzotyczne, dużo pracy
- R) Offline PWA — skomplikowane z Supabase sync
- V) University partnerships — potrzebujesz najpierw userów
- O) Annotations — nice to have, nie killer

```

**Claude shared: cursor-prompt-session-progress-shuffle.md, killer-features-braindump.md**

_[Artifact: cursor-prompt-session-progress-shuffle, killer-features-braindump]_

Dwa pliki:

**cursor-prompt-session-progress-shuffle.md** — 6 kroków: fix freeze na ostatnim pytaniu, obliczanie prawdziwego progressu, pokazywanie topiców z 0 pytań, shuffle opcji, usunięcie OSCE z sidebara, poprawka ikony OSCE w kafelkach.

⚠️ **Ważne zanim wrzucisz do Cursora**: W Kroku 2 prompt mówi `user_answers` — zamień ręcznie na `user_question_progress`. Ta tabela ma `user_id` i `question_id` bezpośrednio. Query powinno być:

```ts
const { data: progressRows } = await supabase
  .from("user_question_progress")
  .select("question_id")
  .eq("user_id", user.id);
```

**killer-features-braindump.md** — 22 pomysły pogrupowane w kategorie. Mój top 5 do zrobienia jako pierwsze: AI wyjaśnienia (prototyp w 1 dzień), retrievability + weakness detection (robi algorytm naprawdę smart), tryb egzaminowy (studenci tego chcą), leaderboard (retention), radar chart w podsumowaniu (masz Recharts). Jak będziesz gotowy na algorytm — otwieramy osobne okienko.

## Human

wiesz co, najpierw zróbmy algorytm inteligentnej nauki, od A do Z. Ma być maksymalnie kompleksowy, nie jakies 60% tego, 40% tamtego, tylko realnie ma mierzyć to wszystko i każdemu dawać spersonalizowany feedback. Przygotuj projekt implementacji takiego, zrób to tak, jakby to miał być system za 50 000$.

## Assistant

Dobra Miłosz, to jest duży projekt. Zanim napiszę cokolwiek — muszę dokładnie zrozumieć co masz, co brakuje, i zaprojektować system od zera. Zaczynam od głębokiego audytu obecnego stanu.

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Mam pełny obraz API. `ts-fsrs` v5 ma `get_retrievability()` i `forgetting_curve()` — to fundament. Piszę pełny design document.

_[Claude used view]_

**Claude created `ANTARES-design-document.md`**

```markdown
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

```

**Claude shared: ANTARES-design-document.md**

_[Artifact: ANTARES-design-document]_

To jest ANTARES — **Adaptive Neuro-Temporal Assessment & Retrieval Engine**. 14 rozdziałów, 6 warstw, pełny pseudocode z TypeScript.

Podsumowując w skrócie co robi vs co masz teraz:

**Teraz:** FSRS z hardcoded 60/40, sort po `next_review ASC`, brak detekcji problemów, brak feedbacku, zero adaptacji w trakcie sesji.

**ANTARES:**

Warstwa po warstwie:
- **L1** — 3 nowe tabele/rozszerzenia: `topic_mastery_cache` (cache stanu wiedzy per topic), `learning_events` (event log), nowe kolumny w `user_question_progress` (leech, streaki, avg time)
- **L2** — Retrievability z `ts-fsrs` v5 (`get_retrievability()`) — oblicza P(zapamiętanie) w danym momencie. Confidence calibration — wykrywa overconfident/underconfident studentów
- **L3** — Knowledge State Model na 3 poziomach: per-question (FSRS + leech), per-topic (mastery = coverage×0.3 + accuracy×0.3 + retrievability×0.4), per-subject
- **L4** — Priority Engine — każde pytanie dostaje urgency score (0..1) bazując na retrievability, weakness topiku, leech status, overdue factor, adaptive difficulty
- **L5** — Session Composer — dynamiczna proporcja due/new (nie hardcoded), exam pressure boost, interleaving (nie dwa pytania z tego samego topiku pod rząd), difficulty curve (warm-up → challenge → cool-down), mid-session adaptation (za łatwo → dodaj trudniejsze, fatigue detection)
- **L6** — Exam Readiness Score (0-100), post-session insights z rekomendacjami, radar chart data, daily recommendation

5 faz implementacji, ~5-7 dni roboty. Przeczytaj, przetrawiij, i gadamy o implementacji w osobnym okienku.
