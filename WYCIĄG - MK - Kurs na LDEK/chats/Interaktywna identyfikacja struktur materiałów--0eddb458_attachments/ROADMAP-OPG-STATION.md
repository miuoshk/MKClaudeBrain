# Roadmapa: Stacja OPG — Interaktywne rozpoznawanie struktur na panoramie

> Stacja 1 z bloku OSCE / Materiałoznawstwo  
> Data: kwiecień 2026

---

## 0. Podsumowanie koncepcji

Użytkownik widzi **statyczne zdjęcie pantomograficzne** (OPG) z naniesionymi numerami 1–30. System losuje pytania w jednym z dwóch trybów:

| Tryb | Kierunek | Mechanika |
|------|----------|-----------|
| **MCQ** | numer → nazwa LUB nazwa → numer | Wybór z 4–5 opcji (a/b/c/d/e) |
| **Wpisywanie** | numer → nazwa LUB nazwa → numer | Pole tekstowe z fuzzy matchingiem |

**Nice to have**: pulsujące kółko na zdjęciu wskazujące, której struktury dotyczy pytanie.

---

## 1. Warstwa danych

### 1.1 Nowa tabela: `opg_structures`

```sql
CREATE TABLE opg_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT NOT NULL,           -- np. 'opg_standard_01'
  structure_number INT NOT NULL,    -- 1–30
  name_pl TEXT NOT NULL,            -- 'Wyrostek zębodołowy szczęki'
  name_pl_normalized TEXT NOT NULL, -- 'wyrostek zebodolowy szczeki' (bez diakrytyków, lowercase)
  accepted_aliases TEXT[] DEFAULT '{}', -- alternatywne nazwy akceptowane
  pos_x_pct NUMERIC(5,2) NOT NULL, -- pozycja X na zdjęciu (% szerokości)
  pos_y_pct NUMERIC(5,2) NOT NULL, -- pozycja Y na zdjęciu (% wysokości)
  region TEXT,                      -- 'maxilla' | 'mandible' | 'tmj' | 'soft_tissue' | 'other'
  difficulty INT DEFAULT 1,        -- 1 (łatwe) – 3 (trudne)
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Unikalna para: atlas + numer
CREATE UNIQUE INDEX idx_opg_atlas_number ON opg_structures(atlas_id, structure_number);
```

**Dlaczego osobna tabela, a nie `questions`?**  
Struktury OPG to dane referencyjne (atlas), nie pytania same w sobie. Pytania generujemy dynamicznie z puli struktur — MCQ dystraktory dobierane z tego samego regionu anatomicznego, co podnosi trudność i wartość dydaktyczną.

### 1.2 Rozszerzenie `questions` o typ `opg_identify`

W tabeli `questions` dodajemy nowy `question_type`:

```sql
ALTER TYPE question_type ADD VALUE IF NOT EXISTS 'opg_identify';
```

Kolumna `options` (JSONB) dla tego typu:

```jsonc
{
  "atlas_id": "opg_standard_01",
  "target_structure_number": 14,     // struktura, o którą pytamy
  "direction": "number_to_name",     // lub "name_to_number"
  "mode": "mcq",                     // lub "text_input"
  "distractors": [5, 22, 18, 30]     // numery struktur-dystraktorów (tylko MCQ)
}
```

### 1.3 Tabela `opg_atlas_images`

```sql
CREATE TABLE opg_atlas_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL,          -- URL do Supabase Storage
  source_attribution TEXT,          -- źródło zdjęcia
  width_px INT,
  height_px INT
);
```

### 1.4 Seed data

Plik: `scripts/seed-opg-structures.sql` — 30 wierszy z precyzyjnymi współrzędnymi odczytanymi ze zdjęcia. Współrzędne trzeba wyznaczyć ręcznie (patrz krok 3.1).

---

## 2. Fuzzy matching engine

Kluczowy element trybu „wpisywanie". Musi tolerować:
- Brak polskich znaków diakrytycznych (`ząb` = `zab`)
- Literówki (Levenshtein distance ≤ 2)
- Drobne pominięcia/nadmiary liter
- Case-insensitive
- Opcjonalnie: skróty (`w. zębodołowy` = `wyrostek zębodołowy`)

### 2.1 Plik: `features/osce/lib/fuzzyMatch.ts`

```typescript
// Algorytm:
// 1. Normalizacja inputu: lowercase → strip diakrytyków → trim
// 2. Exact match na name_pl_normalized → ✅ correct
// 3. Exact match na accepted_aliases (znormalizowane) → ✅ correct
// 4. Levenshtein distance na name_pl_normalized:
//    - distance ≤ 1 → ✅ correct (z flagą "typo corrected")
//    - distance ≤ 3 AND ratio ≥ 0.80 → ✅ correct (z flagą)
//    - distance ≤ 5 AND ratio ≥ 0.70 → 🟡 "blisko, spróbuj jeszcze raz"
//    - else → ❌ incorrect
// 5. Token-level matching (rozbicie na słowa, porównanie zestawów):
//    - ≥80% tokenów pasuje → ✅ correct
//    - przydatne dla dłuższych nazw jak "Zatoka szczękowa: ściana przyśrodkowa, dolna, tylno-boczna"

export interface FuzzyMatchResult {
  isCorrect: boolean;
  isClose: boolean;        // "blisko" — daj drugą szansę
  normalizedInput: string;
  matchedName: string | null;
  confidence: number;      // 0–1
  correctedTypo: boolean;
}

export function fuzzyMatchStructure(
  input: string,
  target: OPGStructure
): FuzzyMatchResult;
```

### 2.2 Normalizacja polskich znaków

```typescript
function normalizePolish(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // strip combining marks
    .replace(/\u0142/g, 'l')          // ł → l (nie łapie się na NFD)
    .replace(/\s+/g, ' ');            // collapse whitespace
}
```

### 2.3 Levenshtein z wagami

Standardowy Levenshtein, ale z obniżonym kosztem (0.5 zamiast 1.0) dla:
- Zamiana sąsiednich klawiszy (transpozycja: `sz` ↔ `zs`)
- Pominięcie/dodanie spacji w nazwie wielowyrazowej

Biblioteka: **nie potrzebujemy zewnętrznej** — Levenshtein to ~20 linii kodu, a wagi wymagają customowej implementacji.

### 2.4 Testy jednostkowe: `features/osce/lib/__tests__/fuzzyMatch.test.ts`

Przypadki testowe:

| Input użytkownika | Target | Oczekiwany wynik |
|---|---|---|
| `wyrostek zebodolowy szczeki` | Wyrostek zębodołowy szczęki | ✅ correct |
| `wyrostek zębodołowy szczęki` | Wyrostek zębodołowy szczęki | ✅ correct (exact) |
| `wyrostek zebodolowy szczęki` | Wyrostek zębodołowy szczęki | ✅ correct |
| `wyrostke zebodolowy` | Wyrostek zębodołowy szczęki | 🟡 close (brak „szczęki") |
| `kosc jarzmowa` | Kość jarzmowa | ✅ correct |
| `kość gnykowa` | Kość gnykowa | ✅ correct (exact) |
| `otwor zuchwy` | Otwór żuchwy | ✅ correct |
| `otwór brodkowy` | Otwór bródkowy | ✅ correct (distance=1) |
| `podniebienie` | Podniebienie twarde | 🟡 close (niepełne) |
| `jama nosowa` | Jama nosowa | ✅ correct |
| `coś totalnie innego` | * | ❌ incorrect |

---

## 3. Warstwa UI

### 3.1 Mapowanie współrzędnych — jednorazowe narzędzie

**Problem**: Musimy znać (x%, y%) każdego numerka na zdjęciu OPG.

**Rozwiązanie**: Prosty helper tool (React artifact lub skrypt) — klikasz na zdjęcie, wyświetla współrzędne procentowe. Wynik → JSON → seed SQL.

Plik: `scripts/opg-coordinate-mapper.html` — jednorazowy tool, nie część produkcji.

### 3.2 Komponent: `OPGQuizView`

Ścieżka: `features/osce/components/opg/OPGQuizView.tsx`

```
features/osce/components/opg/
├── OPGQuizView.tsx          — główny kontener stacji
├── OPGImage.tsx             — zdjęcie z overlayem numerków/kółek
├── OPGHighlightCircle.tsx   — pulsujące kółko na aktywnej strukturze
├── OPGMcqPanel.tsx          — panel z opcjami a/b/c/d/e
├── OPGTextInputPanel.tsx    — pole tekstowe z feedbackiem fuzzy
├── OPGQuizProgress.tsx      — pasek postępu (np. 7/30)
├── OPGResultsSummary.tsx    — podsumowanie po zakończeniu
└── useOPGQuiz.ts            — hook zarządzający stanem quizu
```

### 3.3 `OPGImage.tsx` — serce wizualne

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   Zdjęcie OPG (statyczne, aspect-ratio preserved)       │
│                                                         │
│      ┌──┐                                               │
│      │14│  ← zwykły numerek (opacity 0.5)               │
│      └──┘                                               │
│                    ╭────╮                                │
│                    │ 23 │  ← aktywny numerek             │
│                    ╰────╯     (pulsujące kółko,          │
│                               ring animation,            │
│                               złoty border)              │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

Technicznie:
- Zdjęcie jako `<img>` w kontenerze `relative`
- Numerki jako `absolute` positioned divs z `left: {pos_x_pct}%`, `top: {pos_y_pct}%`
- Aktywny numerek: Framer Motion `animate` z pulsem (scale 1 → 1.15 → 1, loop)
- Kółko: SVG `<circle>` z `stroke-dasharray` animation (jak ping na radarze)
- Na mobile: pinch-to-zoom na zdjęciu (`usePinchZoom` — hook już istnieje w projekcie!)

### 3.4 `OPGMcqPanel.tsx` — tryb wielokrotnego wyboru

Pytanie w jednym z dwóch kierunków:

**Kierunek: numer → nazwa**
> „Struktura oznaczona numerem **14** to:"
> - a) Kość jarzmowa ✅
> - b) Małżowina nosowa dolna
> - c) Kość gnykowa
> - d) Wyrostek dziobiasty

**Kierunek: nazwa → numer**
> „Wskaż numer odpowiadający strukturze: **Otwór bródkowy**"
> - a) 28 ✅
> - b) 26
> - c) 29
> - d) 3

Generowanie dystraktorów:
1. Preferuj struktury z tego samego `region` (np. mandible)
2. Preferuj podobny `difficulty`
3. Nigdy nie powtarzaj dystraktora w sąsiednich pytaniach
4. 4 opcje domyślnie (a/b/c/d), opcjonalnie 5

### 3.5 `OPGTextInputPanel.tsx` — tryb wpisywania

```
┌──────────────────────────────────────────────┐
│  Struktura nr 14 — wpisz nazwę:              │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ kosc jarz█                             │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  [Sprawdź]                                   │
│                                              │
│  ─── po odpowiedzi ───                       │
│                                              │
│  ✅ Poprawnie! (literówka skorygowana)       │
│  Prawidłowa nazwa: Kość jarzmowa             │
│                                              │
│  ─── lub ───                                 │
│                                              │
│  🟡 Blisko! Spróbuj jeszcze raz (1/2)       │
│                                              │
│  ─── lub ───                                 │
│                                              │
│  ❌ Niepoprawnie.                            │
│  Prawidłowa odpowiedź: Kość jarzmowa         │
└──────────────────────────────────────────────┘
```

Mechanika:
- Max **2 próby** w trybie "blisko" (🟡), potem → ❌ i pokazujemy odpowiedź
- Enter = Sprawdź
- Po odpowiedzi (poprawna/błędna): auto-przejście po 2s lub klik "Dalej"
- Brak autocomplete / podpowiedzi — to quiz, nie wyszukiwarka

### 3.6 `useOPGQuiz.ts` — hook stanu

```typescript
interface OPGQuizState {
  structures: OPGStructure[];       // pełna pula 30 struktur
  questions: OPGQuestion[];         // wygenerowane pytania (subset/all)
  currentIndex: number;
  mode: 'mcq' | 'text_input';
  direction: 'number_to_name' | 'name_to_number';
  answers: OPGAnswer[];             // historia odpowiedzi
  attemptsLeft: number;             // dla trybu wpisywania (2 próby przy 🟡)
  phase: 'question' | 'feedback' | 'summary';
}
```

---

## 4. Integracja z istniejącym flow OSCE

### 4.1 Gdzie w nawigacji?

```
/osce
  └── /osce/opg          ← nowa trasa
       ├── page.tsx       — wybór trybu (MCQ / wpisywanie / mix) + start
       └── [sessionId]/
            ├── page.tsx  — aktywny quiz
            └── podsumowanie/page.tsx — wyniki
```

Alternatywnie: stacja OPG jako jedna ze stacji w istniejącej symulacji OSCE (`OSCESimulation.tsx`), ale myślę, że na start lepiej jako standalone — łatwiej iterować, a potem wpinamy do symulacji.

### 4.2 Zapis wyników

Dwie opcje:

**Opcja A (rekomendowana na start)**: Użycie istniejącego flow `study_sessions` + `session_answers`:
- `startSession` z `mode: 'osce_opg'`
- Pytania generowane dynamicznie z `opg_structures`, wstawiane do `questions` jako `opg_identify`
- `submitAnswer` → normalny zapis, FSRS opcjonalnie

**Opcja B (docelowa)**: Zapis do `osce_simulations` + `osce_station_results` jako stacja w ramach pełnej symulacji OSCE.

Na start idziemy z **Opcja A** — standalone quiz z pełnym flow sesji.

### 4.3 FSRS / ANTARES

Pytania OPG mogą (i powinny) korzystać z FSRS:
- Każda struktura = pytanie w `user_question_progress`
- Jeśli user źle odpowie na „Kość jarzmowa" 3× → leech → system priorytetyzuje
- `topic_mastery_cache` per stacja OPG

---

## 5. Plan implementacji — fazy

### Faza 1: Fundament danych (1–2 dni)

| # | Zadanie | Pliki |
|---|---------|-------|
| 1.1 | Narzędzie do mapowania współrzędnych (jednorazowy React artifact) | `scripts/opg-coordinate-mapper.html` |
| 1.2 | Zmapowanie 30 struktur (x%, y%) na zdjęciu | dane → JSON |
| 1.3 | SQL: tabela `opg_structures` + seed 30 wierszy | `scripts/seed-opg-structures.sql` |
| 1.4 | SQL: tabela `opg_atlas_images` + seed | j.w. |
| 1.5 | Upload zdjęcia OPG do Supabase Storage | Supabase Dashboard |
| 1.6 | RLS na nowych tabelach | `supabase-migrations-opg.sql` |

### Faza 2: Fuzzy matching engine (1 dzień)

| # | Zadanie | Pliki |
|---|---------|-------|
| 2.1 | `normalizePolish()` — normalizacja stringów | `features/osce/lib/fuzzyMatch.ts` |
| 2.2 | `weightedLevenshtein()` — Levenshtein z wagami | j.w. |
| 2.3 | `tokenMatch()` — porównanie na poziomie słów | j.w. |
| 2.4 | `fuzzyMatchStructure()` — główna funkcja | j.w. |
| 2.5 | Testy jednostkowe (≥15 przypadków) | `__tests__/fuzzyMatch.test.ts` |

### Faza 3: Komponent OPGImage z highlight (1–2 dni)

| # | Zadanie | Pliki |
|---|---------|-------|
| 3.1 | `OPGImage.tsx` — zdjęcie z overlay numerków | `features/osce/components/opg/` |
| 3.2 | `OPGHighlightCircle.tsx` — pulsujący ring | j.w. |
| 3.3 | Responsywność (pinch-to-zoom na mobile) | hook `usePinchZoom` (istnieje) |
| 3.4 | Ciemnienie nieaktywnych numerków | CSS / Framer Motion |

### Faza 4: Tryb MCQ (1 dzień)

| # | Zadanie | Pliki |
|---|---------|-------|
| 4.1 | Generator pytań MCQ + dystraktorów | `features/osce/lib/opg/generateMcqQuestion.ts` |
| 4.2 | `OPGMcqPanel.tsx` — panel z opcjami | `features/osce/components/opg/` |
| 4.3 | Feedback (poprawna/błędna + animacja) | j.w. |
| 4.4 | Oba kierunki: num→name i name→num | j.w. |

### Faza 5: Tryb wpisywania (1 dzień)

| # | Zadanie | Pliki |
|---|---------|-------|
| 5.1 | `OPGTextInputPanel.tsx` — pole + przycisk | `features/osce/components/opg/` |
| 5.2 | Integracja z fuzzy matchingiem | j.w. |
| 5.3 | Logika 2 prób przy "blisko" | j.w. |
| 5.4 | Feedback z korektą literówki | j.w. |

### Faza 6: Quiz flow + hook (1 dzień)

| # | Zadanie | Pliki |
|---|---------|-------|
| 6.1 | `useOPGQuiz.ts` — pełny stan quizu | `features/osce/components/opg/` |
| 6.2 | `OPGQuizView.tsx` — kontener łączący image + panel | j.w. |
| 6.3 | `OPGQuizProgress.tsx` — pasek postępu | j.w. |
| 6.4 | `OPGResultsSummary.tsx` — podsumowanie | j.w. |
| 6.5 | Ekran startowy: wybór trybu i ilości pytań | j.w. |

### Faza 7: Integracja z sesją (1 dzień)

| # | Zadanie | Pliki |
|---|---------|-------|
| 7.1 | Server action: `startOPGSession` | `features/osce/api/` |
| 7.2 | Server action: `submitOPGAnswer` | j.w. |
| 7.3 | Routing: `/osce/opg`, `/osce/opg/[sessionId]` | `app/(dashboard)/osce/opg/` |
| 7.4 | Zapis do `study_sessions` + `session_answers` | j.w. |
| 7.5 | FSRS update per struktura (opcjonalnie) | `persistUserProgressFsrs` |

### Faza 8: Polish & nice-to-have (1–2 dni)

| # | Zadanie |
|---|---------|
| 8.1 | Animacje: wejście pytania, feedback transitions, confetti na 100% |
| 8.2 | Tryb mieszany: MCQ + wpisywanie w jednej sesji |
| 8.3 | Statystyki: które struktury user myli najczęściej |
| 8.4 | Dark mode fine-tuning (zdjęcie OPG jest z natury ciemne — pasuje idealnie) |
| 8.5 | Sound effects (opcjonalnie, toggle w ustawieniach) |

---

## 6. Szacowanie czasu

| Faza | Czas (Cursor + Claude) | Zależności |
|------|------------------------|------------|
| 1. Fundament danych | 1–2 dni | Ręczne mapowanie współrzędnych |
| 2. Fuzzy matching | 1 dzień | — |
| 3. OPGImage + highlight | 1–2 dni | Faza 1 (współrzędne) |
| 4. Tryb MCQ | 1 dzień | Faza 3 |
| 5. Tryb wpisywania | 1 dzień | Faza 2 + 3 |
| 6. Quiz flow | 1 dzień | Faza 4 + 5 |
| 7. Integracja z sesją | 1 dzień | Faza 6 |
| 8. Polish | 1–2 dni | Faza 7 |
| **Razem** | **~8–11 dni** | |

Fazy 2 i 3 mogą iść równolegle. Fazy 4 i 5 też.

---

## 7. Decyzje do podjęcia

| # | Pytanie | Rekomendacja |
|---|---------|--------------|
| D1 | Standalone `/osce/opg` czy od razu jako stacja w `OSCESimulation`? | **Standalone na start**, wpięcie w symulację w Fazie 8+ |
| D2 | Ile pytań w jednej sesji? Wszystkie 30 czy konfigurowalne? | **Konfigurowalne**: 10 / 20 / 30 |
| D3 | Czy FSRS na strukturach OPG? | **Tak** — to pamięciówka, idealny case dla spaced repetition |
| D4 | Kierunek pytania: losowy czy konfigurowalny? | **Losowy mix** domyślnie, z opcją "tylko num→name" lub "tylko name→num" |
| D5 | Zdjęcie OPG: jedno czy docelowo wiele różnych panoram? | **Jedno na start** (stąd `atlas_id`), architektura gotowa na wiele |
| D6 | Tryb wpisywania: Enter = sprawdź, czy dodatkowy przycisk? | **Oba** — Enter + przycisk "Sprawdź" |
| D7 | Ile prób w trybie "blisko" (🟡)? | **2 próby**, potem ❌ |

---

## 8. Ryzyka i mitygacje

| Ryzyko | Prawdopodobieństwo | Mitygacja |
|--------|-------------------|-----------|
| Współrzędne numerków nie trafią precyzyjnie po przeskalowaniu zdjęcia | Średnie | Narzędzie mapowania + testowanie na różnych rozdzielczościach; współrzędne w %, nie px |
| Fuzzy matching zbyt liberalny (akceptuje bzdury) | Niskie | Testy jednostkowe + ręczny tuning thresholdów na 30 strukturach |
| Fuzzy matching zbyt rygorystyczny (odrzuca poprawne odpowiedzi z literówką) | Średnie | `accepted_aliases` jako safety net + feedback "blisko" zamiast od razu ❌ |
| Zdjęcie OPG ciężkie (duży plik, wolne ładowanie) | Niskie | WebP/AVIF + progressive loading + Supabase CDN |
| Pinch-to-zoom nie działa dobrze z overlayem numerków | Średnie | CSS `transform-origin` na kontenerze, nie na poszczególnych elementach |

---

## 9. Skalowanie na przyszłość

To samo podejście (obraz + numerowane struktury + fuzzy quiz) można zastosować do:
- **Zdjęć zębowych wewnątrzustnych** (zdjęcia zębowe, zgryzowe)
- **CBCT** (przekroje)
- **Zdjęć klinicznych** (rozpoznawanie zmian na błonie śluzowej)
- **Anatomii głowy i szyi** (zdjęcia preparatów, MRI, CT)

Architektura `opg_atlas_images` + `opg_structures` jest generyczna — `atlas_id` rozróżnia różne atlasy.
