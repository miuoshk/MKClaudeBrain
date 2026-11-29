# CURSOR PROMPT — Bugfixy i usprawnienia z testów produkcyjnych

Dodaj do kontekstu: .cursorrules, features/session/, features/statistics/, features/shared/components/, app/(dashboard)/

---

## KRYTYCZNE BUGI (napraw najpierw):

### BUG 1: Timer sesji = 0s

Timer nie działa. Czas sesji i średni czas na pytanie pokazują "0 s".

Sprawdź hook useTimer:
- Timer MUSI startować automatycznie gdy pytanie się załaduje
- Timer MUSI pauzować po kliknięciu "Sprawdź odpowiedź"
- Timer MUSI resetować się przy przejściu do następnego pytania
- Czas per pytanie MUSI być zapisywany w stanie sesji (answers[].timeSpentSeconds)
- Użyj `performance.now()` zamiast `setInterval` dla precyzji:

```typescript
const startTimeRef = useRef<number>(0)
const elapsedRef = useRef<number>(0)

function startTimer() {
  startTimeRef.current = performance.now()
}

function pauseTimer(): number {
  const elapsed = Math.round((performance.now() - startTimeRef.current) / 1000)
  elapsedRef.current = elapsed
  return elapsed
}
```

- W `submitAnswer`: przekazuj `timeSpentSeconds` z `pauseTimer()`
- W `completeSession`: `duration_seconds` = suma wszystkich `timeSpentSeconds`
- Formatowanie w SummaryHero:
  ```typescript
  function formatDuration(seconds: number): string {
    if (seconds < 60) return `${seconds} s`
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    if (min < 60) return sec > 0 ? `${min} min ${sec} s` : `${min} min`
    const h = Math.floor(min / 60)
    return `${h}h ${min % 60}m`
  }
  ```

### BUG 2: Podsumowanie ładuje się ~20 sekund

Strona podsumowania jest ZA WOLNA. Prawdopodobne przyczyny:

1. **completeSession robi za dużo zapytań sekwencyjnie** — zamień na `Promise.all`:
```typescript
const [sessionUpdate, profileUpdate, previousSession] = await Promise.all([
  supabase.from('study_sessions').update({...}).eq('id', sessionId),
  supabase.from('profiles').update({...}).eq('id', userId),
  supabase.from('study_sessions')
    .select('accuracy')
    .eq('user_id', userId)
    .eq('subject_id', subjectId)
    .eq('is_completed', true)
    .order('completed_at', { ascending: false })
    .limit(1)
    .single(),
])
```

2. **Strona podsumowania ponownie fetchuje dane z Supabase** — zamiast tego, przekaż dane przez URL state lub cache:
   - Opcja A: Po `completeSession()`, zapisz wynik w `sessionStorage` i redirect na podsumowanie — strona czyta z sessionStorage (natychmiastowe)
   - Opcja B: `completeSession()` zwraca `SessionSummaryData`, komponent redirectuje z danymi w stanie (useRouter + state)
   - Opcja A jest prostsza — zaimplementuj ją:

```typescript
// Po zakończeniu sesji:
const summaryData = await completeSession(sessionId, answers)
sessionStorage.setItem(`session-summary-${sessionId}`, JSON.stringify(summaryData))
router.push(`/sesja/${sessionId}/podsumowanie`)

// W podsumowaniu:
const cached = sessionStorage.getItem(`session-summary-${sessionId}`)
if (cached) {
  setSummaryData(JSON.parse(cached))
  // Nie rób dodatkowego fetcha z Supabase
} else {
  // Fallback: fetchuj z Supabase (wolniejsze, ale działa)
}
```

3. **Jeśli podsumowanie jest Server Component** — zamień na Client Component. Dane powinny być gotowe PRZED redirectem, nie fetchowane po.

### BUG 3: Ostatnie pytanie — brak "Zakończ sesję"

Gdy student odpowie na ostatnie pytanie (np. 10/10), przycisk nadal mówi "Następne pytanie →" zamiast "Zakończ sesję".

Fix w logice sesji:
```typescript
const isLastQuestion = currentIndex === questions.length - 1

// Przycisk na dole:
{isLastQuestion ? (
  <button onClick={handleCompleteSession}>
    Zakończ sesję
  </button>
) : (
  <button onClick={handleNextQuestion}>
    Następne pytanie →
  </button>
)}
```

Styl "Zakończ sesję": bg-success text-brand-bg (zielony zamiast złotego, żeby wyróżnić że to koniec).

### BUG 4: Konfiguracja liczby pytań nie działa

Na Subject Dashboard, segmented control "10 | 25 | 50 | Własna" jest statyczny — kliknięcie nie zmienia wartości.

Fix: Zamień SmartSessionCTA na client component ("use client") z lokalnym stanem:

```typescript
"use client"

const [questionCount, setQuestionCount] = useState(10)
const [mode, setMode] = useState<'nauka' | 'egzamin' | 'powtorka'>('nauka')
const [timeLimit, setTimeLimit] = useState(false)

// Przycisk "Rozpocznij sesję" buduje URL dynamicznie:
const sessionUrl = `/sesja/new?subject=${subjectId}&mode=${mode}&count=${questionCount}${timeLimit ? '&timer=1' : ''}`
```

Segmented pills:
- Aktywny pill: bg-brand-gold text-brand-bg rounded-pill px-3 py-1 font-medium
- Nieaktywny: bg-brand-card-1 text-secondary rounded-pill px-3 py-1 hover:text-white cursor-pointer transition-colors
- Kliknięcie zmienia stan

Jeśli jest mniej pytań w bazie niż wybrana liczba — pokaż info: "Dostępnych pytań: X" pod segmented control w text-body-xs text-muted.

---

## PUSTE EKRANY (napraw):

### Ekran "Pulpit" — pusty

Strona `/` (Pulpit) pokazuje tylko "Witaj w panelu głównym." — to placeholder. Zamiast tego, zbuduj mini-dashboard:

Plik: `app/(dashboard)/pulpit/page.tsx` (server component)

Zmień redirect w `app/(dashboard)/page.tsx` z `/przedmioty` na `/pulpit`.

Treść Pulpitu:

**Nagłówek**: "Witaj, {imię}!" w font-heading text-heading-lg
**Podnagłówek**: "Oto Twoje podsumowanie na dziś." w text-body-md text-secondary

**Rząd 1 — 3 karty (grid-cols-3):**

Karta 1: "CEL DZIENNY"
- Kołowy progress ring (64px): pytania_dziś / cel_dzienny (np. "9 / 25")
- Pod spodem: "pytań dzisiaj" w text-body-xs text-muted
- Jeśli cel osiągnięty: ring w kolorze success, tekst "Cel osiągnięty!" w text-success

Karta 2: "STREAK"  
- Duża liczba z ikoną Flame: "1 dzień" w font-mono text-2xl text-brand-gold
- Pod spodem: "Najdłuższy: X dni" w text-body-xs text-muted

Karta 3: "ZALEGŁE POWTÓRKI"
- Liczba pytań z next_review <= NOW() w font-mono text-2xl
- Jeśli > 0: text-warning + przycisk "Powtórz teraz →" (link do /sesja/new?mode=powtorka)
- Jeśli 0: text-success + "Brak zaległości!"

**Rząd 2 — "Szybki start" (pełna szerokość):**

Karta: bg-brand-card-1 rounded-card p-6, border-l-[3px] border-brand-gold
- "Kontynuuj naukę" w font-heading text-heading-md
- Ostatnio używany przedmiot: "Biochemia — 40% opanowania" z mini progress bar
- Przycisk "Rozpocznij sesję →" — bg-brand-gold text-brand-bg

**Rząd 3 — "Ostatnie sesje" (lista 3 ostatnich):**

Nagłówek: "Ostatnie sesje" w font-heading text-heading-sm

Każdy wiersz: bg-brand-card-1 rounded-card p-4
- Lewa: nazwa przedmiotu + tryb + data (np. "Biochemia · Nauka · dzisiaj")
- Środek: "67%" w font-mono, kolorowane (success/gold/error)
- Prawa: "9 pytań · 4 min" w text-body-xs text-muted

Jeśli brak sesji: "Nie masz jeszcze żadnych sesji. Rozpocznij naukę!" z CTA.

---

### Ekran "Sesja nauki" — pusty

Strona `/sesja` (bez /new i bez ID) pokazuje "Tryb nauki wkrótce." — to placeholder.

Zamień na ekran wyboru sesji:

Plik: `app/(dashboard)/sesja/page.tsx`

- Nagłówek: "Sesja nauki" w font-heading text-heading-xl
- Podnagłówek: "Wybierz przedmiot i rozpocznij" w text-body-md text-secondary

- Lista przedmiotów (pobierz z Supabase, product='knnp'):
  Każdy jako karta bg-brand-card-1 rounded-card p-5 z:
  - Nazwa przedmiotu
  - Mini stats: "X pytań · Y% opanowania"
  - Przycisk "Rozpocznij →"
  - Link do: `/przedmioty/{id}` (tam jest SmartSessionCTA z konfiguracją)

- Lub: "Szybka sesja — wszystkie przedmioty" — karta z border-brand-gold
  - "Algorytm dobierze pytania z różnych przedmiotów"
  - Przycisk → `/sesja/new?mode=nauka&count=10` (bez subject = mix)

---

## NAWIGACJA W SESJI (nowe feature):

### Nawigacja strzałkami i swipe

W widoku pytania (sesja nauki), dodaj:

1. **Strzałki klawiatury:**
```typescript
useEffect(() => {
  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft' && currentIndex > 0 && !isShowingFeedback) {
      goToPreviousQuestion()
    }
    if (e.key === 'ArrowRight' && canGoNext) {
      handleNextQuestion()
    }
    // Skróty klawiaturowe dla odpowiedzi:
    if (['1','2','3','4','5'].includes(e.key) && !isShowingFeedback) {
      const optionIndex = parseInt(e.key) - 1
      if (questions[currentIndex].options[optionIndex]) {
        selectOption(questions[currentIndex].options[optionIndex].id)
      }
    }
    if (e.key === 'Enter' && selectedOptionId && !isShowingFeedback) {
      checkAnswer()
    }
  }
  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [currentIndex, isShowingFeedback, selectedOptionId])
```

2. **Swipe na mobile (opcjonalnie — jeśli czas pozwala):**
Użyj Framer Motion `drag` prop:
```typescript
<motion.div
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  onDragEnd={(_, info) => {
    if (info.offset.x < -100 && canGoNext) handleNextQuestion()
    if (info.offset.x > 100 && currentIndex > 0) goToPreviousQuestion()
  }}
>
```

3. **Cofanie do poprzedniego pytania:**
- Przycisk "← Poprzednie" po lewej stronie sticky bottom bar
- Widoczny tylko jeśli currentIndex > 0
- Cofnięcie pokazuje pytanie z już zaznaczoną odpowiedzią i feedbackiem (read-only — nie można zmienić odpowiedzi po sprawdzeniu)
- Styl: text link, text-secondary hover:text-white, ikona ChevronLeft

4. **Dot indicators** (opcjonalnie):
Pod sticky bottom bar, rząd małych kropek — jedna per pytanie:
- Zielona: poprawna
- Czerwona: błędna  
- Złota: bieżące pytanie
- Szara: jeszcze nie odpowiedziane
- Kliknięcie na kropkę → skok do tego pytania (read-only jeśli już odpowiedziane)

---

## STATYSTYKI — BRAKUJĄCY RADAR CHART:

Radar chart "Opanowanie dziedzin" jest pusty lub nie renderuje się. Sprawdź:

1. Czy `SubjectRadarChart` importuje z `recharts`:
```typescript
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts'
```

2. Czy dane są w formacie:
```typescript
const data = [
  { subject: 'Biochemia', mastery: 40 },
  { subject: 'Anatomia', mastery: 0 },
  // ... reszta przedmiotów
]
```

3. Jeśli mastery = 0 dla wszystkich przedmiotów, radar powinien nadal renderować siatkę z etykietami i wypełnieniem na 0. NIE ukrywaj wykresu gdy brak danych — pokaż pustą siatkę z komunikatem "Odpowiadaj na pytania, aby widzieć postęp".

4. Upewnij się że `ResponsiveContainer` ma `width="100%"` i `height={300}`.

5. Na screenie widać radar z 2 osiami (Biochemia, Anatomia) — to ok bo mamy dane tylko z tych 2. Ale on nie renderuje kształtu. Sprawdź czy `Radar` component ma prawidłowy `dataKey`:
```typescript
<Radar
  name="Opanowanie"
  dataKey="mastery"
  stroke="#C9A84C"
  fill="#C9A84C"
  fillOpacity={0.15}
/>
```

---

## DROBNE POPRAWKI:

1. **"Sesja zakończona · 9 pytań"** — jeśli student wybrał 10 pytań ale odpowiedział na 9 (bo kliknął "Zakończ sesję" wcześniej), podsumowanie powinno mówić "9 z 10 pytań" a nie "9 pytań". Formatka: `{answered} z {total} pytań` jeśli answered < total, inaczej `{total} pytań`.

2. **Sidebar: "Sesja nauki"** link powinien prowadzić do `/sesja` (ekran wyboru), nie do pustej strony.

3. **Sidebar: "Pulpit"** link powinien prowadzić do `/pulpit`.

4. **"Poprzednia sesja: 70% (-3%)"** — to dobrze działa! Zachowaj.

5. **Odpowiedzi w przebiegu sesji**: Kwadraty 1-9 zamiast 1-10 na screenie — to dlatego że student odpowiedział na 9 z 10. Upewnij się że kwadrat 10 (nieodpowiedziane) jest szary z tekstem "—" lub "10" w przyciemnionej wersji.

6. **"Nowe pytania: 0" w podsumowaniu** — to poprawne jeśli student odpowiedział na te same pytania co w poprzedniej sesji (FSRS oznaczyło je jako 'review'). Ale sprawdź czy logika poprawnie liczy nowe vs powtórki.

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Performance: żadnych sekwencyjnych zapytań do Supabase — używaj Promise.all
- Animacje: Framer Motion, importuj z 'framer-motion'
- Keyboard shortcuts: nie koliduj z domyślnymi skrótami przeglądarki
