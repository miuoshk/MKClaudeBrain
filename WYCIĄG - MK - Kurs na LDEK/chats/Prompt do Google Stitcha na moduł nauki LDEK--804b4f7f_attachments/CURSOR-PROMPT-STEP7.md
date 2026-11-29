# CURSOR PROMPT — Krok 7: Gamifikacja (rangi, osiągnięcia, leaderboard, wyzwania)

Dodaj do kontekstu: .cursorrules, app/globals.css, lib/supabase/server.ts, features/session/

---

## BUGFIXY (zanim zaczniemy nowe):

1. **Czas sesji = 0s**: Timer nie zlicza czasu. Sprawdź hook useTimer — musi startować przy załadowaniu pytania i pauzować po kliknięciu "Sprawdź odpowiedź". Czas per pytanie powinien być przekazywany do submitAnswer. Łączny czas sesji = suma timeSpentSeconds ze wszystkich odpowiedzi. W SummaryHero formatuj: jeśli < 60s → "X s", jeśli < 3600s → "X min Y s", inaczej "Xh Ym".

2. **"1 dni" → poprawna odmiana**: Dodaj helper do formatowania streaka:
```typescript
function formatStreak(days: number): string {
  if (days === 1) return '1 dzień'
  if (days >= 2 && days <= 4) return `${days} dni`
  return `${days} dni`
}
```
Użyj go w SummaryXpCard, Sidebarze i TopBarze.

3. **"14 dni" w TopBarze jest hardcoded** — powinno brać current_streak z profilu użytkownika. Pobierz z Supabase w dashboard layout i przekaż do TopBar.

---

## CZĘŚĆ A: System rang i XP

### Plik: features/gamification/lib/ranks.ts

```typescript
export interface RankTier {
  id: string
  name: string
  minXp: number
  maxXp: number
  colorClass: string // klasa Tailwind na border/accent
}

export const RANK_TIERS: RankTier[] = [
  { id: 'praktykant', name: 'Praktykant', minXp: 0, maxXp: 500, colorClass: 'text-amber-600' },
  { id: 'asystent', name: 'Asystent', minXp: 500, maxXp: 1500, colorClass: 'text-slate-300' },
  { id: 'rezydent-1', name: 'Rezydent I°', minXp: 1500, maxXp: 3000, colorClass: 'text-brand-gold' },
  { id: 'rezydent-2', name: 'Rezydent II°', minXp: 3000, maxXp: 5000, colorClass: 'text-brand-gold' },
  { id: 'rezydent-3', name: 'Rezydent III°', minXp: 5000, maxXp: 8000, colorClass: 'text-brand-gold' },
  { id: 'specjalista', name: 'Specjalista', minXp: 8000, maxXp: 12000, colorClass: 'text-white' },
  { id: 'mistrz', name: 'Mistrz LDEK', minXp: 12000, maxXp: Infinity, colorClass: 'text-white' },
]

export function getCurrentRank(xp: number): RankTier {
  return RANK_TIERS.find(r => xp >= r.minXp && xp < r.maxXp) || RANK_TIERS[0]
}

export function getNextRank(xp: number): RankTier | null {
  const currentIndex = RANK_TIERS.findIndex(r => xp >= r.minXp && xp < r.maxXp)
  return currentIndex < RANK_TIERS.length - 1 ? RANK_TIERS[currentIndex + 1] : null
}

export function getXpProgress(xp: number): { current: number; needed: number; percent: number } {
  const rank = getCurrentRank(xp)
  const current = xp - rank.minXp
  const needed = rank.maxXp - rank.minXp
  return { current, needed, percent: Math.min((current / needed) * 100, 100) }
}
```

### Zasady zdobywania XP (powtórz w .cursorrules lub jako stałe):

```typescript
export const XP_RULES = {
  CORRECT_ANSWER: 5,
  CORRECT_HARD: 10,       // poprawna odpowiedź na trudne pytanie
  STREAK_5: 15,           // bonus za 5 poprawnych z rzędu w sesji
  SESSION_COMPLETE: 20,   // ukończenie sesji (min. 10 pytań)
  DAILY_ACTIVITY: 10,     // codzienna aktywność (streak)
  REVIEW_ON_TIME: 8,      // powtórka w terminie (FSRS)
}
```

---

## CZĘŚĆ B: Strona osiągnięć i rankingu (/osiagniecia)

### Pliki do stworzenia:

```
app/(dashboard)/osiagniecia/page.tsx                          — Strona gamifikacji
features/gamification/components/PlayerCard.tsx                — Karta gracza (hero)
features/gamification/components/RankProgressBar.tsx           — Pasek postępu do następnej rangi
features/gamification/components/RankTierTrack.tsx             — Ścieżka rang (wizualizacja)
features/gamification/components/AchievementsGrid.tsx          — Siatka osiągnięć
features/gamification/components/AchievementCard.tsx           — Pojedyncze osiągnięcie
features/gamification/components/LeaderboardTable.tsx          — Tabela rankingowa
features/gamification/components/DailyChallengeCard.tsx        — Karta wyzwania dnia
features/gamification/server/loadGamification.ts              — Loader danych
features/gamification/lib/achievements-config.ts              — Definicje osiągnięć
features/gamification/lib/ranks.ts                            — Rangi (jak wyżej)
features/gamification/types.ts                                — Typy
```

### PlayerCard (hero, pełna szerokość):

Karta: bg-brand-card-1 rounded-card p-6, border border-brand-gold/20

**Lewa kolumna:**
- Avatar (inicjały, 64px, bg-brand-accent-2 text-brand-gold font-mono text-xl)
- Imię: font-heading text-heading-md (np. "Marek Nowak")
- Ranga: font-body text-body-md (np. "Praktykant") w kolorze odpowiednim dla rangi
- RankProgressBar pod rangą:
  - Cienki pasek (6px), tło rgba(255,255,255,0.06), wypełnienie brand-gold
  - Pod paskiem: "60 / 500 XP do następnego poziomu" w text-body-xs text-muted font-mono

**Środkowa kolumna — statystyki lifetime (font-mono):**
- "60 pytań rozwiązanych" z ikoną MessageSquare
- "70% średnia trafność" z ikoną Target
- "1 dzień streak" z ikoną Flame (brand-gold)
- "4 min łączny czas nauki" z ikoną Clock

**Prawa kolumna:**
- Duża ikona/badge rangi — shield/tarcza, monoline, 80px
  - Na razie: duże kółko z inicjałami rangi (np. "P" dla Praktykant)
  - Border w kolorze rangi

### RankTierTrack (pod PlayerCard):

Pozioma ścieżka pokazująca wszystkie 7 rang jako punkty/kółka na linii:
- Osiągnięte: wypełnione, pełna opacity
- Obecna: większe kółko, pulsujące brand-gold
- Przyszłe: outline, opacity-40
- Między nimi: linia — wypełniona do obecnej rangi, outline reszta
- Pod każdym kółkiem: nazwa rangi w text-body-xs, opcjonalnie zakres XP

### AchievementsGrid:

Nagłówek: "Osiągnięcia" w font-heading text-heading-md
Podnagłówek: "X / Y odblokowanych" w text-body-sm text-muted

Grid: grid-cols-4 na xl, grid-cols-3 na md, grid-cols-2 na sm, gap-4

### AchievementCard:

Trzy stany:

**ODBLOKOWANE:**
- bg-brand-card-1 border border-brand-gold/30 rounded-card p-4
- Ikona: 32px, text-brand-gold, wycentrowana
- Tytuł: font-body text-body-sm font-semibold text-white
- Opis: text-body-xs text-secondary
- Data odblokowania: text-body-xs text-muted

**W TRAKCIE:**
- bg-brand-card-1 border border-[rgba(255,255,255,0.06)] rounded-card p-4
- Ikona: 32px, text-secondary
- Tytuł + opis jak wyżej ale nieco przygaszone
- Pasek postępu: "34 / 50" z thin progress bar

**ZABLOKOWANE:**
- bg-brand-card-1 border border-[rgba(255,255,255,0.06)] rounded-card p-4 opacity-50
- Ikona: Lock (lucide), 32px, text-muted
- Tytuł: widoczny
- Opis: "???" (ukryty)

### Definicje osiągnięć (features/gamification/lib/achievements-config.ts):

```typescript
export const ACHIEVEMENTS = [
  // Kamienie milowe
  { id: 'pierwsza-sesja', name: 'Pierwsza sesja', description: 'Ukończ swoją pierwszą sesję nauki', icon: 'Rocket', category: 'milestones', targetValue: 1, xpReward: 25 },
  { id: 'setka', name: 'Setka', description: 'Odpowiedz na 100 pytań', icon: 'Hash', category: 'milestones', targetValue: 100, xpReward: 50 },
  { id: 'tysiac', name: 'Tysiąc pytań', description: 'Odpowiedz na 1000 pytań', icon: 'Trophy', category: 'milestones', targetValue: 1000, xpReward: 200 },
  { id: 'maraton', name: 'Maraton', description: 'Odpowiedz na 100 pytań w jednym dniu', icon: 'Zap', category: 'milestones', targetValue: 100, xpReward: 100 },

  // Trafność
  { id: 'perfekcyjna-sesja', name: 'Perfekcyjna sesja', description: 'Zdobądź 100% w sesji z minimum 25 pytań', icon: 'Star', category: 'accuracy', targetValue: 1, xpReward: 100 },
  { id: 'snajper', name: 'Snajper', description: 'Utrzymaj 90%+ trafność przez 7 kolejnych dni', icon: 'Target', category: 'accuracy', targetValue: 7, xpReward: 150 },

  // Regularność
  { id: 'tygodniowy-rytm', name: 'Tygodniowy rytm', description: 'Utrzymaj streak przez 7 dni', icon: 'Calendar', category: 'consistency', targetValue: 7, xpReward: 50 },
  { id: 'miesieczna-dyscyplina', name: 'Miesięczna dyscyplina', description: 'Utrzymaj streak przez 30 dni', icon: 'CalendarCheck', category: 'consistency', targetValue: 30, xpReward: 200 },
  { id: 'kwartalna-konsekwencja', name: 'Kwartalna konsekwencja', description: 'Utrzymaj streak przez 90 dni', icon: 'Award', category: 'consistency', targetValue: 90, xpReward: 500 },

  // Mistrzostwo
  { id: 'wszechstronny', name: 'Wszechstronny', description: 'Osiągnij 50% opanowania we wszystkich przedmiotach', icon: 'Globe', category: 'mastery', targetValue: 1, xpReward: 300 },

  // Specjalne
  { id: 'nocny-maratonczyk', name: 'Nocny maratończyk', description: 'Odpowiedz na 50 pytań po godzinie 22:00', icon: 'Moon', category: 'special', targetValue: 50, xpReward: 75 },
  { id: 'wczesny-ptak', name: 'Wczesny ptak', description: 'Ucz się przed godziną 6:00', icon: 'Sunrise', category: 'special', targetValue: 1, xpReward: 50 },
]
```

Wstaw te definicje do tabeli `achievements` w Supabase (wygeneruj INSERT INTO). Przy ładowaniu strony, dla każdego osiągnięcia sprawdź w `user_achievements` czy jest odblokowane / jaki postęp.

### LeaderboardTable:

Nagłówek: "Ranking — Nauki Podstawowe" w font-heading text-heading-md
Filtr: segmented pills "7 dni" | "30 dni" | "Wszystko" (domyślnie "30 dni")

**Na razie leaderboard będzie zawierał tylko obecnego użytkownika** (bo mamy jednego usera). Struktura tabeli:

Kolumny:
- Pozycja (#) — font-mono text-body-md
- Użytkownik — avatar inicjałów (24px) + imię, font-body text-body-md
- Poziom — nazwa rangi, kolorowana
- XP (okres) — font-mono text-body-sm text-brand-gold
- Trafność — font-mono, kolorowana (>75% green, 50-75% gold, <50% red)
- Streak — ikona Flame + liczba, font-mono

Top 3: specjalne tło:
- #1: rgba(201,168,76,0.08) (złoty tint)
- #2: rgba(192,192,192,0.06) (srebrny tint)  
- #3: rgba(205,127,50,0.06) (brązowy tint)

Wiersz obecnego użytkownika: border-l-[3px] border-brand-gold

Na przyszłość (nie implementuj teraz): kiedy będzie więcej użytkowników, pobierz top 20 i dołącz aktualnego usera na dole jeśli nie jest w top 20.

### DailyChallengeCard:

Nagłówek sekcji: "Wyzwania" w font-heading text-heading-md

Na razie pokaż 1-2 statyczne wyzwania (bez generowania dynamicznych):

Karta: bg-brand-card-1 rounded-card p-5 border border-[rgba(255,255,255,0.06)]
- Tytuł: "Wyzwanie dnia: Biochemia" w font-body text-body-md font-semibold
- Opis: "Odpowiedz na 15 pytań z biochemii z minimum 70% trafnością" w text-body-sm text-secondary
- Postęp: "0 / 15 pytań" z thin progress bar, font-mono text-body-xs
- Nagroda: pill "+50 XP" w bg-brand-gold/10 text-brand-gold rounded-pill px-2 py-0.5 text-body-xs
- Czas: "Pozostało: do końca dnia" w text-body-xs text-muted

Na razie wyzwania NIE muszą się automatycznie generować — hardcoded jest ok. Mechanizm generowania wyzwań dodamy później.

### Sidebar — aktywny link:

Pozycja "Streak i cel dzienny" w sidebarze zmień na "Osiągnięcia" z ikoną Award, linkuje do `/osiagniecia`.

---

## WAŻNE ZASADY:
- Wszystkie teksty po polsku z pełnymi ogonkami (ą, ę, ć, ś, ź, ż, ó, ł, ń)
- Żadnych emoji — tylko ikony z lucide-react
- Maksymalnie 150 linii na plik
- Fonty: font-heading, font-body, font-mono
- Animacje: achievement unlock powinno mieć subtelne scale-in (0.8 → 1, 300ms)
- Empty states z sensownymi komunikatami po polsku
- Leaderboard na razie z jednym userem — to jest ok
