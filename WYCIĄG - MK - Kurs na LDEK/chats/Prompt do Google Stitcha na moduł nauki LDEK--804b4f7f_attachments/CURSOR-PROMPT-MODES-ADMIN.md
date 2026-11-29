# CURSOR PROMPT — Fixy + 3 tryby sesji + dyskusje + konsola admina

Dodaj do kontekstu: .cursorrules, app/(dashboard)/layout.tsx, features/session/, features/shared/components/Sidebar.tsx, app/globals.css

---

## BUGFIXY KRYTYCZNE (najpierw):

### BUG 1: Feedback po sesji nie działa w nowym layoucie

Strona podsumowania (`/sesja/[sessionId]/podsumowanie`) nie renderuje się poprawnie po redesignie. Problem prawdopodobnie polega na tym, że layout ukrywa sidebar/topbar dla KAŻDEGO route pod `/sesja/`, ale podsumowanie POWINNO mieć normalny layout z sidebar.

Fix w `app/(dashboard)/layout.tsx`:

```typescript
// Ukryj sidebar TYLKO gdy jesteśmy w AKTYWNEJ sesji (nie podsumowaniu)
const isActiveSession = pathname?.match(/^\/sesja\/[^/]+$/) && !pathname?.includes('/podsumowanie')
```

To sprawi że:
- `/sesja/abc123` → full-screen (bez sidebara) ✓
- `/sesja/abc123/podsumowanie` → normalny layout z sidebarem ✓
- `/pulpit`, `/przedmioty`, etc. → normalny layout ✓

Sprawdź też czy strona podsumowania poprawnie czyta dane z sessionStorage. Dodaj console.log do debugowania:
```typescript
useEffect(() => {
  const key = `summary-${params.sessionId}`
  const cached = sessionStorage.getItem(key)
  console.log('Summary cache key:', key, 'found:', !!cached)
  if (cached) setData(JSON.parse(cached))
}, [])
```

### BUG 2: Ikona "Sesja nauki" nadal w sidebarze

USUŃ całkowicie pozycję "Sesja nauki" z Sidebar.tsx. Sidebar ma mieć DOKŁADNIE te pozycje:

```typescript
const navItems = [
  { href: '/pulpit', label: 'Pulpit', icon: LayoutDashboard },
  { href: '/przedmioty', label: 'Moje przedmioty', icon: BookOpen },
  { href: '/statystyki', label: 'Statystyki', icon: BarChart3 },
  { href: '/osiagniecia', label: 'Osiągnięcia', icon: Award },
  { href: '/ustawienia', label: 'Ustawienia', icon: Settings },
]
```

Usuń import ikony Brain/sesji i jakąkolwiek referencję do `/sesja` w sidebarze.

### BUG 3: Usuń badge trudności pytań

Zarzucamy motyw trudności. Student nie potrzebuje wiedzieć czy pytanie jest "łatwe" czy "trudne" — to rozpraszające i nikomu nie pomaga.

Zmiany:
1. W `QuestionCard` / widoku pytania: **USUŃ** badge "Łatwe" / "Średnie" / "Trudne" nad pytaniem
2. Zostaw TYLKO nazwę tematu nad pytaniem (np. "Łańcuch oddechowy i fosforylacja oksydacyjna")
3. W `SubjectDashboard` / `TopicCard`: nie pokazuj trudności
4. W bazie zostawiamy kolumnę `difficulty` (przyda się algorytmowi), ale nie wyświetlamy jej nigdzie w UI
5. W `SmartSessionCTA`: nie wspominaj o trudności w opisie
6. W seed data: zostawiamy wartości difficulty — algorytm ich użyje wewnętrznie

---

## CZĘŚĆ A: 3 TRYBY SESJI NAUKI

Zamiast obecnego podziału (nauka/egzamin/powtórka), wprowadzamy 3 wyraźne tryby z innym UX:

### Tryb 1: "Inteligentna sesja" (tryb = 'inteligentna')

To jest flagowy tryb — algorytm FSRS dobiera pytania.

**Zachowanie:**
- Algorytm wybiera pytania: 60% zaległe powtórki (next_review <= NOW()), 40% nowe
- Jeśli brak zaległych → 100% nowych
- Jeśli brak nowych → 100% zaległych
- Po każdej odpowiedzi: wyjaśnienie + confidence rating (3 przyciski → następne pytanie)
- Confidence wpływa na FSRS scheduling (kiedy następna powtórka)
- Pełne wyjaśnienia po każdym pytaniu
- Timer na widoku (opcjonalny, informacyjny — nie limit)

**UI na Subject Dashboard (SmartSessionCTA):**
- Nagłówek: "Inteligentna sesja" w font-heading
- Opis: "Algorytm dobierze pytania i zaplanuje powtórki na podstawie Twojej wiedzy"
- Konfiguracja: wybór liczby pytań (10/25/50)
- Przycisk: "Rozpocznij →" (bg-brand-gold)

### Tryb 2: "Szybki przegląd" (tryb = 'przeglad')

Tryb z Valkyrii — przelatywanie pytań, szybki feedback, sam sortujesz co wiesz a co nie.

**Zachowanie:**
- Pytania losowe z wybranego przedmiotu/tematu (bez algorytmu FSRS)
- Po odpowiedzi: krótkie wyjaśnienie (widoczne), ale BEZ confidence ratingu
- Nie zapisuje do FSRS (nie wpływa na harmonogram powtórek)
- ZAPISUJE do user_question_progress: times_answered++, times_correct++ (dla statystyk)
- Szybsze przejście: odpowiedz → pokaż poprawną → klik gdziekolwiek lub Enter → następne
- Timer widoczny

**UI na Subject Dashboard:**
- Przycisk obok "Inteligentna sesja": "Szybki przegląd" (outline button, mniejszy)
- Albo: w SmartSessionCTA sekcja "TRYB" z dwoma opcjami: "Inteligentna" | "Szybki przegląd"

### Tryb 3: "Katalog pytań" (tryb = 'katalog')

Przeglądanie WSZYSTKICH pytań z tematu/przedmiotu — jak encyklopedia.

**Zachowanie:**
- Pokazuje pytanie + WSZYSTKIE opcje + wyjaśnienie OD RAZU (bez interakcji odpowiadania)
- Student przegląda pytania jak fiszki
- Nawigacja: ← → strzałkami, lista pytań z boku lub na dole
- NIE zapisuje nic do bazy (czyste przeglądanie)
- Przydatne przed egzaminem do szybkiego powtórzenia materiału

**UI:**
- Na Subject Dashboard lub stronie tematu: link "Przeglądaj wszystkie pytania" (tekst link, text-secondary)
- Osobny layout: pytanie po lewej, wyjaśnienie po prawej (desktop) lub pod spodem (mobile)
- Lista pytań z boku: numery 1-N, kolorowane (zielone jeśli kiedyś odpowiedział poprawnie, szare jeśli nie)

### Implementacja w startSession:

```typescript
// features/session/api/startSession.ts
export async function startSession(params: {
  subjectId?: string
  topicId?: string
  mode: 'inteligentna' | 'przeglad' | 'katalog'
  count: number
}) {
  if (params.mode === 'inteligentna') {
    // Obecna logika FSRS — zaległe + nowe
    return selectQuestionsWithFSRS(params)
  }

  if (params.mode === 'przeglad') {
    // Losowe pytania z przedmiotu, bez FSRS
    return selectRandomQuestions(params)
  }

  if (params.mode === 'katalog') {
    // WSZYSTKIE pytania z tematu/przedmiotu, po kolei (display_order)
    return selectAllQuestionsOrdered(params)
  }
}
```

### URL scheme:
```
/sesja/new?subject=biochemia&mode=inteligentna&count=25
/sesja/new?subject=biochemia&mode=przeglad&count=10
/sesja/new?subject=biochemia&topic=BIO-ETC&mode=katalog
```

### SmartSessionCTA — redesign:

Na Subject Dashboard, zamiast jednego CTA, pokaż sekcję z 3 opcjami:

```
Sekcja: "Rozpocznij naukę" (font-heading text-heading-md)

┌─────────────────────────────────────────────────┐
│ ★ INTELIGENTNA SESJA                            │
│ Algorytm dobierze pytania i zaplanuje powtórki  │
│                                                 │
│ Liczba pytań: [10] [25] [50]                    │
│                                                 │
│ [Rozpocznij sesję →]                  (gold bg) │
└─────────────────────────────────────────────────┘

┌──────────────────────┐  ┌──────────────────────┐
│ Szybki przegląd      │  │ Katalog pytań        │
│ Przelatuj pytania    │  │ Przeglądaj wszystkie │
│ bez algorytmu        │  │ pytania i wyjaśnienia│
│                      │  │                      │
│ [Rozpocznij →]       │  │ [Przeglądaj →]       │
│ (sage outline btn)   │  │ (text link)          │
└──────────────────────┘  └──────────────────────┘
```

Inteligentna sesja: duża karta, border-l-[3px] border-brand-gold, bg-brand-card-1
Szybki przegląd + Katalog: dwie mniejsze karty obok siebie (grid-cols-2), bg-brand-card-1, border-[var(--border-subtle)]

---

## CZĘŚĆ B: DYSKUSJA POD PYTANIAMI + ZGŁASZANIE BŁĘDÓW

### Pod każdym pytaniem (w FeedbackPanel, po sprawdzeniu):

Dodaj sekcję akcji po wyjaśnieniu:

```
[💬 Dyskusja (3)]    [🚩 Zgłoś błąd]    [🔖 Zapisz]
```

(Ikony z lucide, nie emoji: MessageCircle, Flag, Bookmark)

Layout: flex items-center gap-6, mt-4, text-body-sm text-muted

### Dyskusja — panel rozwijany:

Po kliknięciu "Dyskusja" — rozwija się panel pod wyjaśnieniem:

```
features/session/components/DiscussionPanel.tsx
features/session/components/DiscussionComment.tsx
features/session/api/loadDiscussion.ts
features/session/api/postComment.ts
```

**Panel:**
- Animacja: slide-down (Framer Motion, height auto)
- Formularz na górze: textarea (bg-brand-bg, border, rounded-btn, placeholder "Dodaj komentarz...")
  + przycisk "Wyślij" (bg-brand-sage text-white rounded-btn px-4 py-2)
- Lista komentarzy pod spodem (sortowane od najnowszych)

**Komentarz:**
- Avatar inicjałów (24px) + imię + data ("2 godz. temu", "wczoraj")
- Treść komentarza
- Przycisk "▲ X" (upvote, text-muted, hover:text-brand-gold)
- Jeśli własny komentarz: przycisk "Usuń" (text-muted hover:text-error)

**Baza:** Tabela `question_discussions` już istnieje w schemacie. Sprawdź RLS.

### Zgłaszanie błędów — dialog:

Po kliknięciu "Zgłoś błąd" — otwiera się dialog (Radix Dialog):

```
features/session/components/ReportErrorDialog.tsx
features/session/api/reportError.ts
```

**Dialog:**
- Tytuł: "Zgłoś błąd w pytaniu" w font-heading text-heading-sm
- Tekst pytania (skrócony, read-only, text-secondary)
- Kategoria błędu (select):
  - "Błędna poprawna odpowiedź"
  - "Błąd w treści pytania"
  - "Błąd w wyjaśnieniu"
  - "Nieaktualne informacje"
  - "Inne"
- Textarea: "Opisz problem" (wymagane, min 10 znaków)
- Przyciski: "Anuluj" (outline) + "Wyślij zgłoszenie" (bg-brand-gold)

**Baza:** Stwórz nową tabelę:

```sql
CREATE TABLE error_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id TEXT REFERENCES questions(id),
  user_id UUID REFERENCES profiles(id),
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending | reviewed | resolved | rejected
  admin_response TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

ALTER TABLE error_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can create reports"
  ON error_reports FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own reports"
  ON error_reports FOR SELECT USING (auth.uid() = user_id);
```

### Zapisz do notatek (placeholder):

Po kliknięciu "Zapisz" — na razie toast "Funkcja notatek wkrótce!". Implementacja w przyszłości.

---

## CZĘŚĆ C: KONSOLA ADMINA

### Route: `/admin` (osobna grupa route)

Dostępna TYLKO dla adminów. Sprawdzenie: profile.role = 'admin' (dodaj kolumnę do profiles jeśli brak).

```sql
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'student';
-- Ustaw siebie jako admina:
UPDATE profiles SET role = 'admin' WHERE id = 'TWOJE_USER_ID';
```

```
app/(admin)/layout.tsx                 — Admin layout (inny sidebar)
app/(admin)/admin/page.tsx             — Dashboard admina
app/(admin)/admin/pytania/page.tsx     — Zarządzanie pytaniami
app/(admin)/admin/bledy/page.tsx       — Zgłoszone błędy
app/(admin)/admin/uzytkownicy/page.tsx — Lista użytkowników (później)
features/admin/components/...
features/admin/server/...
```

### Admin layout:

- Osobny sidebar z pozycjami: Dashboard, Pytania, Zgłoszenia błędów, Użytkownicy
- Branding: "Kurs na LDEK — Admin" w font-heading, text-brand-gold
- Guard: jeśli profile.role !== 'admin' → redirect na /pulpit

### Admin Dashboard (app/(admin)/admin/page.tsx):

Karty z metrykami:
- Łączna liczba pytań (COUNT z questions)
- Łączna liczba użytkowników (COUNT z profiles)
- Zgłoszenia do rozpatrzenia (COUNT z error_reports WHERE status = 'pending')
- Sesje dzisiaj (COUNT z study_sessions WHERE started_at > TODAY)
- Najaktywniejszy użytkownik (TOP 1 z study_sessions GROUP BY user_id)

### Zarządzanie pytaniami (app/(admin)/admin/pytania/page.tsx):

Tabela z pytaniami:
- Kolumny: ID, Temat, Tekst (skrócony), Trudność, Aktywne, Odpowiedzi, Trafność, Akcje
- Filtry: przedmiot (select), temat (select), status (aktywne/nieaktywne)
- Wyszukiwarka (po tekście pytania)
- Sortowanie: po ID, po trafności, po liczbie odpowiedzi
- Paginacja (20 per strona)

Akcje per pytanie:
- "Edytuj" → dialog z formularzem edycji (wszystkie pola)
- "Dezaktywuj" → ustawia is_active = false (pytanie nie pojawia się w sesjach)
- "Podgląd" → dialog z pełnym widokiem pytania + wyjaśnienie + statystyki (ile razy odpowiedziane, % poprawnych)

### Zgłoszenia błędów (app/(admin)/admin/bledy/page.tsx):

Tabela:
- Kolumny: Data, Pytanie (ID + skrót), Kategoria, Status, Użytkownik, Akcje
- Filtry: status (pending/reviewed/resolved/rejected)
- Sortowanie: domyślnie pending na górze, od najstarszych

Akcje per zgłoszenie:
- "Rozpatrz" → dialog:
  - Podgląd pytania + treść zgłoszenia
  - Textarea: "Odpowiedź admina"
  - Przyciski: "Odrzuć" | "Rozwiązane" | "Edytuj pytanie"
  - "Edytuj pytanie" → otwiera formularz edycji pytania z pre-fillem

### Guard admina:

W `app/(admin)/layout.tsx`:
```typescript
const supabase = await createClient()
const { data: { user } } = await supabase.auth.getUser()
const { data: profile } = await supabase.from('profiles').select('role').eq('id', user?.id).single()

if (profile?.role !== 'admin') {
  redirect('/pulpit')
}
```

RLS dla tabel admina:
```sql
-- Admin może czytać i edytować WSZYSTKIE pytania
CREATE POLICY "Admin full access questions"
  ON questions FOR ALL USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Admin może czytać WSZYSTKIE error reports
CREATE POLICY "Admin read all reports"
  ON error_reports FOR SELECT USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Admin może aktualizować error reports
CREATE POLICY "Admin update reports"
  ON error_reports FOR UPDATE USING (
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );
```

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji w UI — tylko ikony z lucide-react
- Max 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Admin panel: może być prostszy wizualnie (nie musi być premium), ale musi być FUNKCJONALNY
- Dyskusje: lazy load (fetchuj komentarze dopiero gdy student kliknie "Dyskusja")
- Error reports: walidacja Zod na frontendzie i backendzie
- 3 tryby sesji: jasne rozróżnienie w UI, wspólny widok pytania (różni się tylko flow)
