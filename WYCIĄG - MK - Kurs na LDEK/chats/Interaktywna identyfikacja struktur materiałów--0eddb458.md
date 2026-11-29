# Interaktywna identyfikacja struktur materiałów

## Human

Mamy dwa zdjęcia z atlasu: 1) Zdjęcie panoramy
2) opis struktur, który nas oobchodzi. 

To idzie jako 1. stacja z materiałoznawstwa - panorama, rozpoznawanie struktur. Niby to wszystko mamy, ale robimy inaczej. Zdjęcie będzie statyysczne, natomiast dla użytkownika będą wyświetlać się numerki, albo nazwy stryktur, i trzeba będzie odpowiednio przyporządkować  numerek do struktury, albo strukturę do numerka. 




Nice to have:

[attachment: Zrzut ekranu 2026-04-12 o 18.48.01.png]

[attachment: Zrzut ekranu 2026-04-12 o 18.47.51.png]

## Assistant



## Human

Mamy dwa zdjęcia z atlasu: 1) Zdjęcie panoramy
2) opis struktur, który nas oobchodzi. 

To idzie jako 1. stacja z materiałoznawstwa - panorama, rozpoznawanie struktur. Niby to wszystko mamy, ale robimy inaczej. Zdjęcie będzie statyysczne, natomiast dla użytkownika będą wyświetlać się numerki, albo nazwy stryktur, i trzeba będzie odpowiednio przyporządkować  numerek do struktury, albo strukturę do numerka. Zabawa ta będzie mieć 2 opcje:
1) wybór a/b/c/d/e struktur
2) ręczne wpisanie struktury/numerka. Tu trzeba precyzyjnie określić silnik wpisywania, który będzie tolerował wpadki ortograficzne/literówki/znaki diakrytyczne


Nice to have: numerek, którego tyczy się pytanie mógłby być zaznaczony kółkiem na zdjęciu.


Przygotuj roadmapę implemementacji

[attachment: Zrzut ekranu 2026-04-12 o 18.48.01.png]

[attachment: Zrzut ekranu 2026-04-12 o 18.47.51.png]

## Assistant

_[Claude used view]_

Dobra Miłosz, ogarniam. To jest mega fajne zadanie — interaktywna stacja OPG z dwoma trybami quizu. Przejdźmy przez roadmapę krok po kroku.

Zanim napiszę plik, muszę sprawdzić skill do frontend designu, bo to będzie kluczowe dla komponentu:

_[Claude used view]_

**Claude created `ROADMAP-OPG-STATION.md`**

```markdown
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

```

_[Claude used bash_tool]_

**Claude shared: ROADMAP-OPG-STATION.md**

_[Artifact: ROADMAP-OPG-STATION]_

Roadmapa gotowa. Kilka kluczowych punktów, które warto ogarnąć od razu:

**Architektura danych** — osobna tabela `opg_structures` z 30 strukturami jako dane referencyjne (atlas), a pytania generujemy dynamicznie. Dzięki kolumnie `region` (maxilla/mandible/tmj/soft_tissue) dystraktory w MCQ będą z tego samego obszaru anatomicznego — żeby nie było za łatwo.

**Fuzzy matching** — trójstopniowy feedback: ✅ poprawnie, 🟡 blisko (2 dodatkowe próby), ❌ źle. Normalizacja polskich znaków (NFD + ręczny `ł→l`), ważony Levenshtein + token-level matching dla długich nazw typu „Zatoka szczękowa: ściana przyśrodkowa, dolna, tylno-boczna". Zero zewnętrznych bibliotek — cała logika w ~60 liniach.

**Nice to have z kółkiem** — pulsujący ring SVG na aktywnej strukturze, reszta numerków przyciemniona. OPG jest z natury ciemne → idealnie wpasowuje się w Wasz dark theme z `#002A27`.

**Biggest bottleneck**: ręczne zmapowanie (x%, y%) 30 numerków na zdjęciu. Mogę Ci od razu zbudować jednorazowy tool do klikania po zdjęciu, który wypluje JSONa ze współrzędnymi — chcesz?

Szacunek: ~8–11 dni roboczych z Cursorem. Na koniec roadmapy jest 7 decyzji do podjęcia (D1–D7) — rzuć okiem i powiedz jak gramy.

## Human

d1) wbijamy od razu jako stację na materiałoznawstwo
2) komfigurowane + własne
1. Oczywiście!
2. Do wyboru dla użytkownika. Czy test, czy wpisywanie i czy numerki-> nazwy, czy na odwrot czy mix
3. Jedno zdjecie, to jest ksiazkowe
4. d6, tak enter
5. d7 otoz to.


Potrzebujemy: skrypt do zmapowania, żeby od razu się zrobiło,
co ja musze do SQL wstawić
I jakie prompty z checklistą do cursora. Kompleksowy dokument nam trzeba towarzyszu

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

Zaczynam od trzech rzeczy: mapper tool, SQL, i guide do Cursora. Najpierw mapper:

_[Claude used visualize:read_me]_

Buduję mapper tool jako interaktywny artifact, a potem kompleksowy dokument implementacyjny.

**Claude created `opg-coordinate-mapper.jsx`**

```jsx
import { useState, useRef, useCallback, useEffect } from "react";

const STRUCTURES = [
  { number: 1, name: "Zęby" },
  { number: 2, name: "Wyrostek zębodołowy szczęki" },
  { number: 3, name: "Część zębodołowa żuchwy" },
  { number: 4, name: "Jama nosowa" },
  { number: 5, name: "Małżowina nosowa dolna" },
  { number: 6, name: "Przegroda nosa" },
  { number: 7, name: "Kolec nosowy przedni" },
  { number: 8, name: "Podniebienie twarde" },
  { number: 9, name: "Podniebienie miękkie" },
  { number: 10, name: "Powietrze pomiędzy podniebieniem a powierzchnią języka" },
  { number: 11, name: "Grzbiet języka" },
  { number: 12, name: "Dolny brzeg oczodołu" },
  { number: 13, name: "Zatoka szczękowa: ściana przyśrodkowa, dolna, tylno-boczna" },
  { number: 14, name: "Kość jarzmowa" },
  { number: 15, name: "Panewka stawu skroniowo-żuchwowego" },
  { number: 16, name: "Otwór słuchowy zewnętrzny" },
  { number: 17, name: "Płatek ucha" },
  { number: 18, name: "Tylna ściana nosogardzieli" },
  { number: 19, name: "Więzadło rylcowo-gnykowe, jeżeli jest uwapnione" },
  { number: 20, name: "Kręgosłup szyjny" },
  { number: 21, name: "Wyrostek kłykciowy" },
  { number: 22, name: "Wyrostek dziobiasty" },
  { number: 23, name: "Gałąź żuchwy" },
  { number: 24, name: "Kąt żuchwy" },
  { number: 25, name: "Trzon żuchwy" },
  { number: 26, name: "Otwór żuchwy" },
  { number: 27, name: "Kanał żuchwy" },
  { number: 28, name: "Otwór bródkowy" },
  { number: 29, name: "Otwór językowy" },
  { number: 30, name: "Kość gnykowa" },
];

export default function OPGMapper() {
  const [image, setImage] = useState(null);
  const [markers, setMarkers] = useState({});
  const [activeStructure, setActiveStructure] = useState(null);
  const [exportData, setExportData] = useState("");
  const imgRef = useRef(null);
  const containerRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
    }
  };

  const handleClick = useCallback(
    (e) => {
      if (!activeStructure || !imgRef.current) return;
      const rect = imgRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMarkers((prev) => ({
        ...prev,
        [activeStructure]: { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 },
      }));
      const currentIdx = STRUCTURES.findIndex((s) => s.number === activeStructure);
      if (currentIdx < STRUCTURES.length - 1) {
        setActiveStructure(STRUCTURES[currentIdx + 1].number);
      } else {
        setActiveStructure(null);
      }
    },
    [activeStructure]
  );

  const generateExport = () => {
    const sqlLines = Object.entries(markers)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([num, pos]) => {
        const s = STRUCTURES.find((st) => st.number === Number(num));
        const normalized = s.name
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\u0142/g, "l")
          .replace(/\s+/g, " ");
        return `  (gen_random_uuid(), 'opg_standard_01', ${num}, '${s.name}', '${normalized}', '{}', ${pos.x}, ${pos.y}, NULL, 1, now())`;
      });

    const sql = `INSERT INTO opg_structures (id, atlas_id, structure_number, name_pl, name_pl_normalized, accepted_aliases, pos_x_pct, pos_y_pct, region, difficulty, created_at)\nVALUES\n${sqlLines.join(",\n")}\nON CONFLICT (atlas_id, structure_number) DO UPDATE SET\n  pos_x_pct = EXCLUDED.pos_x_pct,\n  pos_y_pct = EXCLUDED.pos_y_pct;`;

    const json = Object.entries(markers)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([num, pos]) => {
        const s = STRUCTURES.find((st) => st.number === Number(num));
        return { number: Number(num), name: s.name, x: pos.x, y: pos.y };
      });

    setExportData(`-- SQL INSERT\n${sql}\n\n-- JSON\n${JSON.stringify(json, null, 2)}`);
  };

  const mappedCount = Object.keys(markers).length;
  const progress = Math.round((mappedCount / 30) * 100);

  return (
    <div style={{ fontFamily: "var(--font-sans)", color: "var(--color-text-primary)" }}>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 60%", minWidth: "300px" }}>
          {!image ? (
            <div
              style={{
                border: "2px dashed var(--color-border-secondary)",
                borderRadius: "var(--border-radius-lg)",
                padding: "3rem",
                textAlign: "center",
                background: "var(--color-background-secondary)",
              }}
            >
              <p style={{ fontSize: "14px", color: "var(--color-text-secondary)", margin: "0 0 12px" }}>
                Wrzuć zdjęcie OPG
              </p>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
            </div>
          ) : (
            <div
              ref={containerRef}
              style={{ position: "relative", cursor: activeStructure ? "crosshair" : "default" }}
            >
              <img
                ref={imgRef}
                src={image}
                alt="OPG"
                onClick={handleClick}
                style={{
                  width: "100%",
                  display: "block",
                  borderRadius: "var(--border-radius-md)",
                  border: "0.5px solid var(--color-border-tertiary)",
                }}
              />
              {Object.entries(markers).map(([num, pos]) => (
                <div
                  key={num}
                  style={{
                    position: "absolute",
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: "translate(-50%, -50%)",
                    width: Number(num) === activeStructure ? "28px" : "22px",
                    height: Number(num) === activeStructure ? "28px" : "22px",
                    borderRadius: "50%",
                    background: Number(num) === activeStructure ? "#C9A84C" : "rgba(201, 168, 76, 0.7)",
                    border: "2px solid #fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    fontWeight: "500",
                    color: "#fff",
                    pointerEvents: "none",
                    zIndex: Number(num) === activeStructure ? 10 : 1,
                  }}
                >
                  {num}
                </div>
              ))}
              {activeStructure && (
                <div
                  style={{
                    position: "absolute",
                    top: "8px",
                    left: "8px",
                    background: "rgba(0,42,39,0.85)",
                    color: "#C9A84C",
                    padding: "6px 12px",
                    borderRadius: "var(--border-radius-md)",
                    fontSize: "13px",
                    fontWeight: "500",
                    zIndex: 20,
                  }}
                >
                  Kliknij pozycję: #{activeStructure} — {STRUCTURES.find((s) => s.number === activeStructure)?.name}
                </div>
              )}
            </div>
          )}
        </div>

        <div style={{ flex: "0 0 280px" }}>
          <div
            style={{
              background: "var(--color-background-secondary)",
              borderRadius: "var(--border-radius-md)",
              padding: "12px",
              marginBottom: "12px",
            }}
          >
            <p style={{ fontSize: "13px", color: "var(--color-text-secondary)", margin: "0 0 4px" }}>Postęp</p>
            <p style={{ fontSize: "20px", fontWeight: "500", margin: "0" }}>
              {mappedCount}/30 ({progress}%)
            </p>
            <div
              style={{
                height: "4px",
                background: "var(--color-border-tertiary)",
                borderRadius: "2px",
                marginTop: "8px",
              }}
            >
              <div
                style={{
                  height: "4px",
                  width: `${progress}%`,
                  background: "#C9A84C",
                  borderRadius: "2px",
                  transition: "width 0.3s",
                }}
              />
            </div>
          </div>

          <div
            style={{
              maxHeight: "400px",
              overflowY: "auto",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-md)",
            }}
          >
            {STRUCTURES.map((s) => {
              const mapped = markers[s.number];
              const isActive = activeStructure === s.number;
              return (
                <div
                  key={s.number}
                  onClick={() => {
                    if (image) setActiveStructure(s.number);
                  }}
                  style={{
                    padding: "8px 12px",
                    fontSize: "12px",
                    cursor: image ? "pointer" : "default",
                    borderBottom: "0.5px solid var(--color-border-tertiary)",
                    background: isActive
                      ? "var(--color-background-info)"
                      : mapped
                      ? "var(--color-background-success)"
                      : "transparent",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>
                    <span style={{ fontWeight: "500", marginRight: "6px" }}>{s.number}.</span>
                    {s.name}
                  </span>
                  {mapped && (
                    <span style={{ fontSize: "10px", color: "var(--color-text-success)" }}>
                      {mapped.x}, {mapped.y}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
            <button
              onClick={() => {
                if (image) setActiveStructure(STRUCTURES[0].number);
              }}
              style={{ flex: 1, fontSize: "13px" }}
            >
              Start od #1
            </button>
            <button onClick={generateExport} style={{ flex: 1, fontSize: "13px" }} disabled={mappedCount === 0}>
              Eksportuj
            </button>
          </div>
          <button
            onClick={() => {
              setMarkers({});
              setActiveStructure(null);
              setExportData("");
            }}
            style={{ width: "100%", marginTop: "8px", fontSize: "13px" }}
          >
            Reset
          </button>
        </div>
      </div>

      {exportData && (
        <div style={{ marginTop: "16px" }}>
          <textarea
            readOnly
            value={exportData}
            style={{
              width: "100%",
              height: "300px",
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: "var(--border-radius-md)",
              padding: "12px",
              color: "var(--color-text-primary)",
              resize: "vertical",
            }}
          />
          <button
            onClick={() => navigator.clipboard?.writeText(exportData)}
            style={{ marginTop: "8px", fontSize: "13px" }}
          >
            Kopiuj do schowka
          </button>
        </div>
      )}
    </div>
  );
}

```

**Claude shared: opg-coordinate-mapper.jsx**

_[Artifact: opg-coordinate-mapper]_

Mapper gotowy — wrzucasz OPG, klikasz "Start od #1", narzędzie prowadzi Cię przez wszystkie 30 struktur. Każde kliknięcie zapisuje (x%, y%) i przeskakuje do następnej. Na końcu "Eksportuj" → gotowy SQL INSERT + JSON.

Teraz lecę z głównym dokumentem:

**Claude created `OPG-IMPLEMENTATION-GUIDE.md`**

```markdown
# Implementacja stacji OPG — Kompletny przewodnik

> Stacja materiałoznawstwa: Rozpoznawanie struktur na panoramie
> Dokument do użycia z Cursorem (Composer) — prompty atomowe

---

## Spis treści

1. [SQL — schemat i seed](#1-sql)
2. [Fuzzy matching engine](#2-fuzzy-matching)
3. [Cursor prompts — kolejność i checklista](#3-cursor-prompts)
4. [Decyzje podjęte](#4-decyzje)

---

## 1. SQL

### 1.1 Migracja: nowe tabele

Wklej do Supabase SQL Editor lub zapisz jako `supabase-migrations-opg.sql`:

```sql
-- ============================================================
-- MIGRACJA: Stacja OPG — tabele + RLS
-- ============================================================

-- 1. Tabela atlasów (zdjęcia OPG)
CREATE TABLE IF NOT EXISTS opg_atlas_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL,
  source_attribution TEXT,
  width_px INT,
  height_px INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabela struktur (30 per atlas)
CREATE TABLE IF NOT EXISTS opg_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT NOT NULL REFERENCES opg_atlas_images(atlas_id),
  structure_number INT NOT NULL,
  name_pl TEXT NOT NULL,
  name_pl_normalized TEXT NOT NULL,
  accepted_aliases TEXT[] DEFAULT '{}',
  pos_x_pct NUMERIC(5,2) NOT NULL,
  pos_y_pct NUMERIC(5,2) NOT NULL,
  region TEXT CHECK (region IN ('maxilla', 'mandible', 'tmj', 'soft_tissue', 'nasal', 'other')),
  difficulty INT DEFAULT 1 CHECK (difficulty BETWEEN 1 AND 3),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_opg_atlas_number
  ON opg_structures(atlas_id, structure_number);

-- 3. RLS
ALTER TABLE opg_atlas_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE opg_structures ENABLE ROW LEVEL SECURITY;

-- Publiczny odczyt dla zalogowanych
CREATE POLICY "opg_atlas_select" ON opg_atlas_images
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "opg_structures_select" ON opg_structures
  FOR SELECT TO authenticated USING (true);

-- Admin: pełne CRUD
CREATE POLICY "opg_atlas_admin" ON opg_atlas_images
  FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));

CREATE POLICY "opg_structures_admin" ON opg_structures
  FOR ALL TO authenticated
  USING (EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin'));
```

### 1.2 Seed: atlas

```sql
INSERT INTO opg_atlas_images (atlas_id, image_url, source_attribution, width_px, height_px)
VALUES (
  'opg_standard_01',
  '/images/opg/opg_standard_01.webp',  -- ścieżka w /public lub URL Supabase Storage
  'Atlas radiologii stomatologicznej',
  1200,
  600
)
ON CONFLICT (atlas_id) DO NOTHING;
```

### 1.3 Seed: struktury

**Ten SQL wygeneruje Ci mapper tool** — po zmapowaniu 30 punktów kliknij "Eksportuj" i wklej gotowy INSERT tutaj.

Poniżej szablon z regionami i difficulty do ręcznego uzupełnienia po eksporcie z mappera:

```sql
-- Po eksporcie z mappera, dodaj region i difficulty ręcznie:
-- region: 'maxilla' | 'mandible' | 'tmj' | 'soft_tissue' | 'nasal' | 'other'
-- difficulty: 1 (łatwe) | 2 (średnie) | 3 (trudne)

-- MAPOWANIE REGIONÓW (cheatsheet):
--  1. Zęby                          → 'other' (ogólne), diff 1
--  2. Wyrostek zębodołowy szczęki   → 'maxilla', diff 1
--  3. Część zębodołowa żuchwy       → 'mandible', diff 1
--  4. Jama nosowa                   → 'nasal', diff 1
--  5. Małżowina nosowa dolna        → 'nasal', diff 2
--  6. Przegroda nosa                → 'nasal', diff 1
--  7. Kolec nosowy przedni          → 'nasal', diff 2
--  8. Podniebienie twarde           → 'maxilla', diff 1
--  9. Podniebienie miękkie          → 'soft_tissue', diff 2
-- 10. Powietrze podniebienie-język   → 'soft_tissue', diff 2
-- 11. Grzbiet języka                → 'soft_tissue', diff 2
-- 12. Dolny brzeg oczodołu          → 'maxilla', diff 1
-- 13. Zatoka szczękowa              → 'maxilla', diff 2
-- 14. Kość jarzmowa                 → 'maxilla', diff 1
-- 15. Panewka stawu skr-żuchw.      → 'tmj', diff 2
-- 16. Otwór słuchowy zewnętrzny     → 'tmj', diff 2
-- 17. Płatek ucha                   → 'soft_tissue', diff 3
-- 18. Tylna ściana nosogardzieli    → 'soft_tissue', diff 3
-- 19. Więzadło rylcowo-gnykowe      → 'soft_tissue', diff 3
-- 20. Kręgosłup szyjny              → 'other', diff 1
-- 21. Wyrostek kłykciowy            → 'tmj', diff 2
-- 22. Wyrostek dziobiasty           → 'mandible', diff 2
-- 23. Gałąź żuchwy                  → 'mandible', diff 1
-- 24. Kąt żuchwy                    → 'mandible', diff 1
-- 25. Trzon żuchwy                  → 'mandible', diff 1
-- 26. Otwór żuchwy                  → 'mandible', diff 2
-- 27. Kanał żuchwy                  → 'mandible', diff 2
-- 28. Otwór bródkowy                → 'mandible', diff 2
-- 29. Otwór językowy                → 'mandible', diff 3
-- 30. Kość gnykowa                  → 'other', diff 2

-- Po wygenerowaniu SQL z mappera, zaktualizuj region i difficulty
-- w każdym wierszu zgodnie z powyższą tabelą.
```

### 1.4 Dodanie typu pytania `opg_identify`

Sprawdź, czy w schemacie `question_type` jest enum czy text:

```sql
-- Jeśli question_type to TEXT z CHECK:
-- (nic nie trzeba robić, 'opg_identify' po prostu zadziała)

-- Jeśli question_type to ENUM:
ALTER TYPE question_type ADD VALUE IF NOT EXISTS 'opg_identify';
```

---

## 2. Fuzzy matching engine

### 2.1 Plik: `features/osce/lib/fuzzyMatch.ts`

```typescript
// ============================================================
// OPG Fuzzy Matching Engine
// Toleruje: brak diakrytyków, literówki, pominięcia
// ============================================================

export interface OPGStructure {
  structure_number: number;
  name_pl: string;
  name_pl_normalized: string;
  accepted_aliases: string[];
}

export interface FuzzyMatchResult {
  isCorrect: boolean;
  isClose: boolean;
  normalizedInput: string;
  matchedName: string | null;
  confidence: number; // 0–1
  correctedTypo: boolean;
}

/**
 * Normalizacja polskich znaków: lowercase, strip diakrytyków, ł→l
 */
export function normalizePolish(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // strip combining marks
    .replace(/\u0142/g, 'l')         // ł → l (NFD nie łapie)
    .replace(/\s+/g, ' ');           // collapse whitespace
}

/**
 * Levenshtein distance — standardowy DP
 */
export function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(
          dp[i - 1][j],     // deletion
          dp[i][j - 1],     // insertion
          dp[i - 1][j - 1]  // substitution
        );
      }
    }
  }
  return dp[m][n];
}

/**
 * Similarity ratio: 1 - (distance / max_length)
 */
function similarityRatio(a: string, b: string): number {
  const dist = levenshtein(a, b);
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - dist / maxLen;
}

/**
 * Token-level match: rozbij na słowa, policz ile pasuje
 */
function tokenMatch(input: string, target: string): number {
  const inputTokens = input.split(' ').filter(Boolean);
  const targetTokens = target.split(' ').filter(Boolean);

  if (targetTokens.length === 0) return 0;

  let matched = 0;
  for (const it of inputTokens) {
    for (const tt of targetTokens) {
      if (levenshtein(it, tt) <= 1) {
        matched++;
        break;
      }
    }
  }
  return matched / targetTokens.length;
}

/**
 * Główna funkcja fuzzy match
 *
 * Logika:
 * 1. Exact match na normalized → ✅ correct
 * 2. Exact match na aliasach → ✅ correct
 * 3. Levenshtein ≤ 1 → ✅ correct (typo corrected)
 * 4. Ratio ≥ 0.80 → ✅ correct (typo corrected)
 * 5. Ratio ≥ 0.65 OR tokenMatch ≥ 0.70 → 🟡 close
 * 6. Else → ❌ incorrect
 */
export function fuzzyMatchStructure(
  input: string,
  target: OPGStructure
): FuzzyMatchResult {
  const normalizedInput = normalizePolish(input);
  const normalizedTarget = target.name_pl_normalized;

  // 1. Exact match
  if (normalizedInput === normalizedTarget) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: 1,
      correctedTypo: false,
    };
  }

  // 2. Alias match
  const normalizedAliases = target.accepted_aliases.map(normalizePolish);
  if (normalizedAliases.includes(normalizedInput)) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: 1,
      correctedTypo: false,
    };
  }

  // 3. Levenshtein distance
  const dist = levenshtein(normalizedInput, normalizedTarget);
  const ratio = similarityRatio(normalizedInput, normalizedTarget);
  const tokenScore = tokenMatch(normalizedInput, normalizedTarget);

  // Distance ≤ 1 → correct with typo
  if (dist <= 1) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: ratio,
      correctedTypo: true,
    };
  }

  // Ratio ≥ 0.80 → correct with typo
  if (ratio >= 0.80) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: ratio,
      correctedTypo: true,
    };
  }

  // Token match ≥ 0.80 → correct (wielowyrazowe nazwy)
  if (tokenScore >= 0.80) {
    return {
      isCorrect: true,
      isClose: false,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: tokenScore,
      correctedTypo: true,
    };
  }

  // Close: ratio ≥ 0.65 OR tokenMatch ≥ 0.60
  if (ratio >= 0.65 || tokenScore >= 0.60) {
    return {
      isCorrect: false,
      isClose: true,
      normalizedInput,
      matchedName: target.name_pl,
      confidence: Math.max(ratio, tokenScore),
      correctedTypo: false,
    };
  }

  // Incorrect
  return {
    isCorrect: false,
    isClose: false,
    normalizedInput,
    matchedName: null,
    confidence: Math.max(ratio, tokenScore),
    correctedTypo: false,
  };
}
```

---

## 3. Cursor prompts — atomowe, sekwencyjne

### Zasada: jeden prompt → jeden komponent/plik. Nigdy nie mieszaj.

Przed rozpoczęciem upewnij się że:
- [ ] Migracja SQL wykonana w Supabase
- [ ] Seed atlasu wykonany
- [ ] Współrzędne zmapowane i seed struktur wykonany
- [ ] Zdjęcie OPG uploadowane do `/public/images/opg/` lub Supabase Storage

---

### PROMPT 1: Typy TypeScript

```
Utwórz plik features/osce/lib/opg/types.ts

Zdefiniuj następujące typy:

interface OPGStructure {
  id: string
  atlas_id: string
  structure_number: number
  name_pl: string
  name_pl_normalized: string
  accepted_aliases: string[]
  pos_x_pct: number
  pos_y_pct: number
  region: 'maxilla' | 'mandible' | 'tmj' | 'soft_tissue' | 'nasal' | 'other' | null
  difficulty: number
}

interface OPGAtlas {
  id: string
  atlas_id: string
  image_url: string
  source_attribution: string | null
  width_px: number | null
  height_px: number | null
}

type OPGQuizMode = 'mcq' | 'text_input'
type OPGQuizDirection = 'number_to_name' | 'name_to_number' | 'mix'

interface OPGQuestion {
  id: string // random uuid
  targetStructure: OPGStructure
  direction: 'number_to_name' | 'name_to_number'
  mode: 'mcq' | 'text_input'
  distractors?: OPGStructure[] // only MCQ, 3-4 items
}

interface OPGAnswer {
  questionId: string
  isCorrect: boolean
  isClose: boolean
  attempts: number
  userInput: string
  timeSpentMs: number
}

interface OPGQuizConfig {
  mode: OPGQuizMode
  direction: OPGQuizDirection
  count: number // 10 | 20 | 30 | custom
  atlasId: string
}

Eksportuj wszystko. Nie twórz żadnych komponentów.
```

**Checklista:**
- [ ] Plik `features/osce/lib/opg/types.ts` istnieje
- [ ] Wszystkie interfejsy wyeksportowane
- [ ] Brak importów zewnętrznych (pure types)

---

### PROMPT 2: Fuzzy matching engine

```
Utwórz plik features/osce/lib/opg/fuzzyMatch.ts

Skopiuj implementację z dokumentu implementacyjnego (sekcja 2.1).
Zawiera:
- normalizePolish(str) — lowercase, strip diakrytyków, ł→l
- levenshtein(a, b) — standardowy DP
- fuzzyMatchStructure(input, target) — główna logika

Importuj typ OPGStructure z ./types

Nie twórz żadnych komponentów React.
```

**Checklista:**
- [ ] Plik `features/osce/lib/opg/fuzzyMatch.ts` istnieje
- [ ] `normalizePolish` poprawnie obsługuje ą, ę, ć, ś, ź, ż, ó, ł, ń
- [ ] Levenshtein zwraca poprawne wartości
- [ ] Eksportowane: normalizePolish, levenshtein, fuzzyMatchStructure, FuzzyMatchResult

---

### PROMPT 3: Loader danych OPG (server)

```
Utwórz plik features/osce/server/loadOPGData.ts

"use server" na górze.

Dwie funkcje:

1. loadOPGAtlas(atlasId: string): Promise<OPGAtlas | null>
   - Pobierz z tabeli opg_atlas_images WHERE atlas_id = atlasId
   - Użyj createServerClient z lib/supabase/server

2. loadOPGStructures(atlasId: string): Promise<OPGStructure[]>
   - Pobierz z tabeli opg_structures WHERE atlas_id = atlasId
   - ORDER BY structure_number ASC

Wzoruj się na istniejących loaderach w features/osce/server/loadOsceStations.ts
i features/subjects/server/loadKnnpSubjects.ts

Importuj typy z ../lib/opg/types
```

**Checklista:**
- [ ] Plik `features/osce/server/loadOPGData.ts` istnieje
- [ ] "use server" na górze
- [ ] Użycie `createServerClient` z `lib/supabase/server`
- [ ] Obie funkcje zwracają poprawne typy
- [ ] Error handling (np. `if (error) throw error`)

---

### PROMPT 4: Generator pytań MCQ

```
Utwórz plik features/osce/lib/opg/generateQuestions.ts

Funkcja: generateOPGQuestions(config: OPGQuizConfig, structures: OPGStructure[]): OPGQuestion[]

Logika:
1. Losuj `config.count` struktur z puli (lub weź wszystkie jeśli count >= structures.length)
2. Dla każdej struktury:
   a. Ustal direction:
      - Jeśli config.direction === 'mix' → losuj 50/50
      - Inaczej użyj config.direction
   b. Ustal mode: config.mode
   c. Jeśli MCQ: dobierz 3 dystraktory
      - Preferuj struktury z tego samego regionu
      - Nigdy nie powtarzaj dystraktora z poprzedniego pytania
      - Jeśli za mało z regionu, dobierz z całej puli
3. Shuffle kolejność pytań
4. Zwróć OPGQuestion[]

Importuj typy z ./types

Nie używaj żadnych hook-ów React. Pure function.
```

**Checklista:**
- [ ] Plik istnieje
- [ ] Dystraktory preferują ten sam region
- [ ] Brak powtórzeń dystraktorów w sąsiednich pytaniach
- [ ] Poprawna obsługa direction = 'mix'
- [ ] Generuje unikalne id (np. `crypto.randomUUID()`)

---

### PROMPT 5: Hook useOPGQuiz

```
Utwórz plik features/osce/components/opg/useOPGQuiz.ts

Hook React zarządzający stanem quizu OPG.

Stan:
- questions: OPGQuestion[]
- currentIndex: number
- answers: OPGAnswer[]
- phase: 'question' | 'feedback' | 'summary'
- attemptsLeft: number (2 dla trybu text_input przy "blisko")
- startTime: number (timestamp)
- config: OPGQuizConfig

Akcje:
- initQuiz(config, structures) → generuje pytania, resetuje stan
- submitMcqAnswer(selectedStructureNumber: number) → sprawdza, zapisuje OPGAnswer
- submitTextAnswer(input: string) → fuzzyMatchStructure, obsługuje "blisko"
- nextQuestion() → przejście do następnego pytania
- goToSummary() → phase = 'summary'
- getCurrentQuestion() → OPGQuestion | null

Logika "blisko" (tryb text_input):
- Jeśli fuzzyMatch.isClose && attemptsLeft > 0 → nie zapisuj odpowiedzi, zmniejsz attemptsLeft, zwróć feedback
- Jeśli attemptsLeft === 0 → zapisz jako incorrect

Importuj z ./types i ../lib/opg/fuzzyMatch i ../lib/opg/generateQuestions

Użyj useState i useCallback z React.
```

**Checklista:**
- [ ] Plik istnieje
- [ ] Stan zawiera wszystkie pola
- [ ] submitTextAnswer obsługuje 3 stany: correct, close, incorrect
- [ ] attemptsLeft resetowany do 2 przy każdym nowym pytaniu
- [ ] Czas mierzony per pytanie (timeSpentMs)
- [ ] nextQuestion automatycznie przechodzi do summary po ostatnim

---

### PROMPT 6: Komponent OPGImage

```
Utwórz plik features/osce/components/opg/OPGImage.tsx

Komponent wyświetlający zdjęcie OPG z overlayem numerków.

Props:
- imageUrl: string
- structures: OPGStructure[]
- activeStructureNumber: number | null — który numerek podświetlić
- showNumbers: boolean — czy pokazywać numerki (false w trybie name→number)

Renderowanie:
1. Kontener relative
2. <img> ze zdjęciem OPG, width: 100%, aspect-ratio preserved
3. Dla każdej struktury: absolute positioned div na pozycji (pos_x_pct%, pos_y_pct%)
4. Aktywny numerek: pulsujący ring (Framer Motion animate, scale 1→1.15→1, loop)
   - Złoty border (#C9A84C)
   - Większy (28px vs 22px)
5. Nieaktywne numerki: opacity 0.4, mniejsze
6. Na mobile: obsługa usePinchZoom (hook istnieje w hooks/usePinchZoom)

Styl numerków:
- Background: rgba(0, 42, 39, 0.85) — dark bg
- Color: #C9A84C — gold text
- Border: 2px solid #C9A84C (aktywny) lub transparent (nieaktywny)
- Border-radius: 50%
- Font: DM Sans, 11px, bold
- Transform: translate(-50%, -50%)

Użyj Framer Motion do animacji pulsowania aktywnego numerka.
Import { motion } from 'framer-motion'

Nie twórz żadnych innych komponentów w tym pliku.
```

**Checklista:**
- [ ] Zdjęcie responsive (width: 100%)
- [ ] Numerki pozycjonowane procentowo
- [ ] Aktywny numerek pulsuje (Framer Motion)
- [ ] Nieaktywne numerki przyciemnione
- [ ] showNumbers=false ukrywa wszystkie numerki
- [ ] Brak hardcoded rozmiarów zdjęcia

---

### PROMPT 7: Komponent OPGMcqPanel

```
Utwórz plik features/osce/components/opg/OPGMcqPanel.tsx

Panel z opcjami a/b/c/d dla trybu MCQ.

Props:
- question: OPGQuestion
- onAnswer: (selectedNumber: number) => void
- feedback: { isCorrect: boolean; correctAnswer: string } | null
- disabled: boolean

Renderowanie:

Kierunek number_to_name:
- Nagłówek: "Struktura oznaczona numerem {N} to:"
- 4 przyciski z nazwami (target + 3 dystraktory), losowa kolejność

Kierunek name_to_number:
- Nagłówek: "Wskaż numer odpowiadający strukturze: {nazwa}"
- 4 przyciski z numerami

Po wybraniu (feedback !== null):
- Poprawna odpowiedź: zielone tło, checkmark
- Błędna: czerwone tło na wybranej + zielone na poprawnej
- disabled=true blokuje klikanie

Styl:
- Przyciski: pełna szerokość, padding 12px 16px, border-radius: var(--border-radius-md)
- Odstęp: gap 8px
- Font: DM Sans, 14px
- Hover: background sage (#367368) z opacity 0.1
- Active correct: bg #1a4a3a, color gold
- Active incorrect: bg #4a1a1a, color #ff6b6b

Użyj komponentu <motion.button> z Framer Motion do animacji feedbacku.
```

**Checklista:**
- [ ] Obsługa obu kierunków (num→name, name→num)
- [ ] Opcje w losowej kolejności
- [ ] Feedback wizualny (poprawna zielona, błędna czerwona)
- [ ] disabled blokuje klikanie po odpowiedzi
- [ ] Animacja wejścia opcji

---

### PROMPT 8: Komponent OPGTextInputPanel

```
Utwórz plik features/osce/components/opg/OPGTextInputPanel.tsx

Panel z polem tekstowym do wpisywania odpowiedzi.

Props:
- question: OPGQuestion
- onAnswer: (input: string) => void
- feedback: FuzzyMatchResult | null
- attemptsLeft: number
- disabled: boolean

Renderowanie:

Kierunek number_to_name:
- Nagłówek: "Struktura nr {N} — wpisz nazwę:"

Kierunek name_to_number:
- Nagłówek: "Wpisz numer struktury: {nazwa}"

Input:
- <input type="text"> autofocus
- Enter = submit
- Przycisk "Sprawdź" obok inputa

Feedback (pod inputem):
- ✅ isCorrect && !correctedTypo: "Poprawnie!"
- ✅ isCorrect && correctedTypo: "Poprawnie! (literówka skorygowana)\nPrawidłowa nazwa: {name}"
- 🟡 isClose: "Blisko! Spróbuj jeszcze raz ({attemptsLeft} próby)"
- ❌ !isCorrect && !isClose: "Niepoprawnie.\nPrawidłowa odpowiedź: {name}"

Styl:
- Input: width 100%, padding 12px, border-radius var(--border-radius-md)
- Feedback z odpowiednim kolorem (gold/green/amber/red)
- Po odpowiedzi correct/incorrect: auto-focus na input czyści się dla next question

Nie importuj fuzzyMatch tutaj — logika matchingu jest w hooku useOPGQuiz.
```

**Checklista:**
- [ ] Enter submits
- [ ] Autofocus na inpucie
- [ ] 3 stany feedbacku: correct, close, incorrect
- [ ] attemptsLeft wyświetlane przy "blisko"
- [ ] Input czyści się przy nowym pytaniu

---

### PROMPT 9: OPGQuizProgress + OPGResultsSummary

```
Utwórz dwa pliki:

1. features/osce/components/opg/OPGQuizProgress.tsx

Props:
- currentIndex: number
- totalQuestions: number
- correctCount: number

Renderowanie:
- Pasek postępu (progress bar)
- Tekst: "{current}/{total}" po lewej, "{correct} poprawnych" po prawej
- Styl: złoty pasek na ciemnym tle

2. features/osce/components/opg/OPGResultsSummary.tsx

Props:
- answers: OPGAnswer[]
- questions: OPGQuestion[]
- config: OPGQuizConfig
- onRetry: () => void
- onRetryWrong: () => void
- onBack: () => void

Renderowanie:
- Hero: wynik procentowy (duża liczba)
- Lista pytań: poprawne (zielone) vs błędne (czerwone) z nazwami struktur
- 3 przyciski:
  a. "Powtórz quiz" → onRetry
  b. "Powtórz błędne" → onRetryWrong (disabled jeśli 100%)
  c. "Wróć" → onBack

Styl zgodny z designem KNNP: dark bg #002A27, gold #C9A84C, sage #367368
```

**Checklista:**
- [ ] Progress bar animowany (transition width)
- [ ] Summary pokazuje wynik %
- [ ] Lista pytań z feedbackiem
- [ ] 3 przyciski akcji
- [ ] "Powtórz błędne" disabled przy 100%

---

### PROMPT 10: OPGQuizView — główny kontener

```
Utwórz plik features/osce/components/opg/OPGQuizView.tsx

Główny komponent quizu OPG łączący wszystko.

Props:
- atlas: OPGAtlas
- structures: OPGStructure[]
- initialConfig: OPGQuizConfig

Logika:
1. Użyj hooka useOPGQuiz
2. initQuiz przy mount
3. Renderuj na podstawie phase:

phase === 'question':
  - Layout: OPGImage po lewej (60%), panel po prawej (40%)
  - Na mobile: OPGImage na górze, panel na dole
  - OPGQuizProgress na górze
  - Panel: OPGMcqPanel lub OPGTextInputPanel w zależności od mode
  - OPGImage z activeStructureNumber = current question target
  - showNumbers: true jeśli direction === 'number_to_name', false jeśli 'name_to_number'

phase === 'feedback':
  - Ten sam layout, ale panel pokazuje feedback
  - Po 2 sekundach (lub klik "Dalej") → nextQuestion

phase === 'summary':
  - OPGResultsSummary na pełną szerokość

Responsywność:
- Desktop: flex-row
- Mobile (< 768px): flex-column
- OPGImage: max-height 50vh na mobile

Importuj wszystkie komponenty z tego folderu.
```

**Checklista:**
- [ ] Poprawna integracja z useOPGQuiz
- [ ] Layout responsive (desktop vs mobile)
- [ ] Przełączanie MCQ / TextInput na podstawie mode
- [ ] showNumbers zależne od direction
- [ ] Auto-transition po feedbacku
- [ ] Summary po ostatnim pytaniu

---

### PROMPT 11: Ekran konfiguracji + routing

```
Utwórz dwa pliki:

1. features/osce/components/opg/OPGConfigScreen.tsx

Ekran startowy: użytkownik wybiera konfigurację quizu.

Props:
- onStart: (config: OPGQuizConfig) => void

Formularz:
- Tryb: [MCQ] [Wpisywanie] — dwa przyciski toggle
- Kierunek: [Numerki → Nazwy] [Nazwy → Numerki] [Mix] — trzy przyciski
- Ilość pytań: [10] [20] [30] [Własne: input number]
- Przycisk "Start" (złoty, prominent)

Styl: karty z ikonami, ciemny theme (#002A27)
atlasId hardcoded na 'opg_standard_01'

2. app/(dashboard)/przedmioty/opg/page.tsx

Server component:
- loadOPGAtlas('opg_standard_01')
- loadOPGStructures('opg_standard_01')
- Renderuj OPGConfigScreen + OPGQuizView
- Stan config zarządzany przez client wrapper

Utwórz też: app/(dashboard)/przedmioty/opg/OPGPageClient.tsx
Client component łączący ConfigScreen i QuizView.
Logika:
- showQuiz = false → OPGConfigScreen
- showQuiz = true → OPGQuizView
- onStart: setConfig, setShowQuiz(true)
- onBack (z summary): setShowQuiz(false)
```

**Checklista:**
- [ ] Routing: `/przedmioty/opg` działa
- [ ] Config screen z 3 opcjami (mode, direction, count)
- [ ] Custom count input
- [ ] Server component ładuje dane z Supabase
- [ ] Client wrapper zarządza przejściem config → quiz → summary

---

### PROMPT 12 (opcjonalny): Integracja z FSRS

```
Jeśli chcemy FSRS na strukturach OPG:

1. W tabeli questions dodaj pytania typu 'opg_identify' per struktura
   - Generuj pytania raz, wstaw do questions z topic_id stacji materiałoznawstwa

2. Po odpowiedzi w OPGQuizView:
   - Wywołaj submitAnswer z features/session/api/submitAnswer.ts
   - Przekaż questionId, isCorrect, confidence (z fuzzyMatch.confidence), timeSpent

3. W loadOPGStructures dodaj join z user_question_progress
   - Pobierz next_review, is_leech per strukturę
   - Priorytetyzuj due/leech w generateOPGQuestions

To jest enhancement na Fazę 8 — na start quiz działa standalone bez FSRS.
```

---

## 4. Decyzje podjęte

| # | Decyzja | Wybór |
|---|---------|-------|
| D1 | Standalone czy stacja w symulacji? | Stacja materiałoznawstwa, route `/przedmioty/opg` |
| D2 | Ilość pytań | Konfigurowalne: 10/20/30/custom |
| D3 | FSRS | Tak, ale w Fazie 8 (opcjonalny prompt 12) |
| D4 | Kierunek pytania | Do wyboru: num→name, name→num, mix |
| D5 | Jedno czy wiele zdjęć | Jedno (atlas_id = 'opg_standard_01'), architektura gotowa na wiele |
| D6 | Enter = sprawdź | Tak, Enter + przycisk "Sprawdź" |
| D7 | Próby przy "blisko" | 2 próby, potem ❌ |

---

## Kolejność pracy

```
DZIEŃ 1: Dane
  → Mapper tool: zmapuj 30 struktur
  → SQL: migracja + seed atlas + seed struktur
  → Upload zdjęcia OPG

DZIEŃ 2: Engine
  → Prompt 1: types.ts
  → Prompt 2: fuzzyMatch.ts (skopiuj z doc)
  → Prompt 3: loadOPGData.ts
  → Prompt 4: generateQuestions.ts

DZIEŃ 3: UI (statyczne)
  → Prompt 5: useOPGQuiz hook
  → Prompt 6: OPGImage.tsx
  → Prompt 7: OPGMcqPanel.tsx

DZIEŃ 4: UI (interaktywne)
  → Prompt 8: OPGTextInputPanel.tsx
  → Prompt 9: OPGQuizProgress + OPGResultsSummary
  → Prompt 10: OPGQuizView.tsx

DZIEŃ 5: Integracja
  → Prompt 11: ConfigScreen + routing
  → Testy end-to-end
  → Fix bugs z Cursorom

DZIEŃ 6+ (nice to have):
  → Prompt 12: FSRS
  → Animacje, confetti, sound effects
  → Statystyki "najczęściej mylone struktury"
```

```

**Claude shared: OPG-IMPLEMENTATION-GUIDE.md**

_[Artifact: OPG-IMPLEMENTATION-GUIDE]_

Wszystko gotowe. Masz trzy rzeczy:

**1. Mapper tool** (`opg-coordinate-mapper.jsx`) — otwórz go tutaj w Claude, wrzuć zdjęcie OPG, kliknij "Start od #1" i klikaj po kolei pozycje 30 struktur na zdjęciu. Na końcu "Eksportuj" daje gotowy SQL INSERT + JSON.

**2. Implementation guide** (`OPG-IMPLEMENTATION-GUIDE.md`) — cały pakiet:

SQL (3 skrypty):
- Migracja: tabele `opg_atlas_images` + `opg_structures` z RLS
- Seed atlasu
- Seed struktur (wklejasz output z mappera + dodajesz `region` i `difficulty` z cheatsheet)

Fuzzy matching engine — gotowy do skopiowania `fuzzyMatch.ts` z pełną logiką normalizacji polskich znaków, Levenshteinem i token-level matchingiem.

12 atomowych promptów do Cursora z checklistami — każdy prompt = jeden plik, zero mieszania. Kolejność:
1. Types → 2. Fuzzy match → 3. Server loader → 4. Question generator → 5. useOPGQuiz hook → 6. OPGImage → 7. MCQ panel → 8. Text input panel → 9. Progress + Summary → 10. Quiz kontener → 11. Config + routing → 12. FSRS (opcjonalnie)

**Twój immediate next step**: otwórz mapper, zmapuj 30 punktów, eksportuj SQL, uzupełnij regiony/difficulty z cheatsheet, odpal migrację w Supabase. Potem lecimy z promptami do Cursora.

## Human

mapper - nie widac zdj

[attachment: Zrzut ekranu 2026-04-12 o 19.18.56.png]

## Assistant

Problem z blob URL w sandboxie. Zmieniam na base64 — zadziała:

_[Claude used view]_

_[Claude used str_replace]_

**Claude shared: opg-coordinate-mapper.jsx**

_[Artifact: opg-coordinate-mapper]_

Fix: zamiana `URL.createObjectURL` na `FileReader.readAsDataURL`. Blob URL-e nie działają w sandboxie artefaktów, data URL-e tak. Wrzuć zdjęcie jeszcze raz — teraz powinno się wyświetlić.

## Human

1) wklejenie sstacji OPG" Error: Failed to run sql query: ERROR: 42703: column "role" does not exist
2) my nie mamy nigdzie TRUDNOŚCI w aplikacji. W ogóle zapamiętaj to i wypierdol ją z SQL, jak również i z logiki w cursorze. 
3) mapping: 
4) co to znaczy seed atlasu? tego screena mam nazwac jakos i wkleic gdzies?

## Assistant

Okej, ogarniam po kolei:

**Ad 1) RLS error** — Twoja tabela `profiles` nie ma kolumny `role`. Wywalamy admin policies, zostawiamy tylko publiczny SELECT dla zalogowanych.

**Ad 2) Difficulty** — wylatuję z SQL i z całej logiki. Zapamiętane.

**Ad 3) Mapping** — super, masz dane, wkleję je do gotowego SQLa poniżej.

**Ad 4) Seed atlasu** — to po prostu jeden INSERT, który mówi bazie: "istnieje zdjęcie OPG o id `opg_standard_01`, leży pod taką ścieżką". Potem struktury referencjonują to zdjęcie. Praktycznie: zdjęcie OPG wrzucasz do `/public/images/opg/` w repo, a INSERT mówi bazie gdzie je szukać.

Lecę z poprawionym SQLem — jeden plik, kopiujesz, wklejasz do Supabase SQL Editor i odpalasz:

_[Claude used memory_user_edits]_

**Claude created `supabase-migration-opg.sql`**

```sql
-- ============================================================
-- MIGRACJA: Stacja OPG — tabele + RLS + seed
-- Wklej CAŁY ten plik do Supabase SQL Editor i odpal.
-- ============================================================

-- 1. Tabela atlasów (referencja do zdjęcia OPG)
CREATE TABLE IF NOT EXISTS opg_atlas_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL,
  source_attribution TEXT,
  width_px INT,
  height_px INT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabela struktur (30 per atlas)
CREATE TABLE IF NOT EXISTS opg_structures (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  atlas_id TEXT NOT NULL REFERENCES opg_atlas_images(atlas_id),
  structure_number INT NOT NULL,
  name_pl TEXT NOT NULL,
  name_pl_normalized TEXT NOT NULL,
  accepted_aliases TEXT[] DEFAULT '{}',
  pos_x_pct NUMERIC(5,2) NOT NULL,
  pos_y_pct NUMERIC(5,2) NOT NULL,
  region TEXT CHECK (region IN ('maxilla', 'mandible', 'tmj', 'soft_tissue', 'nasal', 'other')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_opg_atlas_number
  ON opg_structures(atlas_id, structure_number);

-- 3. RLS — publiczny odczyt dla zalogowanych (jak subjects/topics/questions)
ALTER TABLE opg_atlas_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE opg_structures ENABLE ROW LEVEL SECURITY;

CREATE POLICY "opg_atlas_select" ON opg_atlas_images
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "opg_structures_select" ON opg_structures
  FOR SELECT TO authenticated USING (true);

-- 4. Seed: atlas (referencja do zdjęcia)
INSERT INTO opg_atlas_images (atlas_id, image_url, source_attribution, width_px, height_px)
VALUES (
  'opg_standard_01',
  '/images/opg/opg_standard_01.webp',
  'Atlas radiologii stomatologicznej',
  NULL,
  NULL
)
ON CONFLICT (atlas_id) DO NOTHING;

-- 5. Seed: 30 struktur z zmapowanymi współrzędnymi
INSERT INTO opg_structures (id, atlas_id, structure_number, name_pl, name_pl_normalized, accepted_aliases, pos_x_pct, pos_y_pct, region, created_at)
VALUES
  (gen_random_uuid(), 'opg_standard_01', 1,  'Zęby', 'zeby', '{}', 55.20, 97.23, 'other', now()),
  (gen_random_uuid(), 'opg_standard_01', 2,  'Wyrostek zębodołowy szczęki', 'wyrostek zebodolowy szczeki', '{}', 49.49, 46.93, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 3,  'Część zębodołowa żuchwy', 'czesc zebodolowa zuchwy', '{}', 48.17, 80.05, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 4,  'Jama nosowa', 'jama nosowa', '{}', 45.97, 23.00, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 5,  'Małżowina nosowa dolna', 'malzowina nosowa dolna', '{}', 55.20, 28.22, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 6,  'Przegroda nosa', 'przegroda nosa', '{}', 50.07, 29.14, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 7,  'Kolec nosowy przedni', 'kolec nosowy przedni', '{}', 49.63, 37.42, 'nasal', now()),
  (gen_random_uuid(), 'opg_standard_01', 8,  'Podniebienie twarde', 'podniebienie twarde', '{}', 38.07, 38.65, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 9,  'Podniebienie miękkie', 'podniebienie miekkie', '{}', 13.91, 49.69, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 10, 'Powietrze pomiędzy podniebieniem a powierzchnią języka', 'powietrze pomiedzy podniebieniem a powierzchnia jezyka', '{}', 30.01, 40.49, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 11, 'Grzbiet języka', 'grzbiet jezyka', '{}', 74.08, 46.62, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 12, 'Dolny brzeg oczodołu', 'dolny brzeg oczodolu', '{}', 64.42, 21.16, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 13, 'Zatoka szczękowa: ściana przyśrodkowa, dolna, tylno-boczna', 'zatoka szczekowa: sciana przysrodkowa, dolna, tylno-boczna', '{}', 34.41, 31.29, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 14, 'Kość jarzmowa', 'kosc jarzmowa', '{}', 70.28, 26.99, 'maxilla', now()),
  (gen_random_uuid(), 'opg_standard_01', 15, 'Panewka stawu skroniowo-żuchwowego', 'panewka stawu skroniowo-zuchwowego', '{}', 91.22, 22.08, 'tmj', now()),
  (gen_random_uuid(), 'opg_standard_01', 16, 'Otwór słuchowy zewnętrzny', 'otwor sluchowy zewnetrzny', '{}', 1.46, 17.18, 'tmj', now()),
  (gen_random_uuid(), 'opg_standard_01', 17, 'Płatek ucha', 'platek ucha', '{}', 4.83, 54.60, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 18, 'Tylna ściana nosogardzieli', 'tylna sciana nosogardzieli', '{}', 12.59, 31.59, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 19, 'Więzadło rylcowo-gnykowe, jeżeli jest uwapnione', 'wiezadlo rylcowo-gnykowe, jezeli jest uwapnione', '{}', 94.44, 62.57, 'soft_tissue', now()),
  (gen_random_uuid(), 'opg_standard_01', 20, 'Kręgosłup szyjny', 'kregoslup szyjny', '{}', 98.24, 56.13, 'other', now()),
  (gen_random_uuid(), 'opg_standard_01', 21, 'Wyrostek kłykciowy', 'wyrostek klykciowy', '{}', 91.22, 30.67, 'tmj', now()),
  (gen_random_uuid(), 'opg_standard_01', 22, 'Wyrostek dziobiasty', 'wyrostek dziobiasty', '{}', 20.06, 42.02, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 23, 'Gałąź żuchwy', 'galaz zuchwy', '{}', 13.76, 61.34, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 24, 'Kąt żuchwy', 'kat zuchwy', '{}', 10.83, 74.53, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 25, 'Trzon żuchwy', 'trzon zuchwy', '{}', 24.16, 77.60, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 26, 'Otwór żuchwy', 'otwor zuchwy', '{}', 90.04, 61.96, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 27, 'Kanał żuchwy', 'kanal zuchwy', '{}', 79.36, 71.47, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 28, 'Otwór bródkowy', 'otwor brodkowy', '{}', 35.14, 84.96, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 29, 'Otwór językowy', 'otwor jezykowy', '{}', 32.36, 79.44, 'mandible', now()),
  (gen_random_uuid(), 'opg_standard_01', 30, 'Kość gnykowa', 'kosc gnykowa', '{}', 18.16, 89.87, 'other', now())
ON CONFLICT (atlas_id, structure_number) DO UPDATE SET
  pos_x_pct = EXCLUDED.pos_x_pct,
  pos_y_pct = EXCLUDED.pos_y_pct,
  region = EXCLUDED.region;

```

**Claude shared: supabase-migration-opg.sql**

_[Artifact: supabase-migration-opg]_

Jeden plik SQL, kopiujesz do Supabase SQL Editor, odpalasz — gotowe. Zmiany vs. poprzednio:

- **Bez `difficulty`** — kolumna nie istnieje, wylatuje z całej logiki
- **Bez `profiles.role`** — RLS jest tylko publiczny SELECT dla authenticated (jak subjects/topics)
- **Admin CRUD** robisz przez service role key (admin.ts) — nie potrzebujemy osobnych polis
- **Seed atlasu wbudowany** — ten INSERT mówi bazie "zdjęcie OPG leży pod `/images/opg/opg_standard_01.webp`". Zdjęcie OPG wrzuć do `/public/images/opg/` w repo (lub do Supabase Storage i zmień URL)
- **Twoje współrzędne z mappera** już wklejone z regionami

Po odpaleniu SQLa powinieneś zobaczyć w Supabase dwie nowe tabele: `opg_atlas_images` (1 wiersz) i `opg_structures` (30 wierszy). Sprawdź w Table Editor czy wszystko jest, a potem lecimy z promptami do Cursora.

## Human

wszystko jest, dawaj prompty wuja

## Assistant

**Claude created `OPG-CURSOR-PROMPTS.md`**

```markdown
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

```

**Claude shared: OPG-CURSOR-PROMPTS.md**

_[Artifact: OPG-CURSOR-PROMPTS]_

12 promptów, gotowe do kopiowania. Każdy prompt = jeden plik, zero mieszania.

**Dzień 1 masz za sobą** — dane w Supabase, 30 struktur zmapowanych.

**Dzień 2 (engine)** — prompty 1–4: types → fuzzy match → server loader → generator pytań. Same pliki logiki, zero UI.

**Dzień 3 (UI core)** — prompty 5–7: hook stanu → OPGImage z pulsującymi numerkami → panel MCQ.

**Dzień 4 (UI complete)** — prompty 8–10: panel wpisywania z fuzzy → progress bar + podsumowanie → główny kontener łączący wszystko.

**Dzień 5 (integration)** — prompty 11–12: ekran konfiguracji (tryb/kierunek/ilość) → routing `/przedmioty/opg` z server component.

Jedno co musisz zrobić przed startem promptów: wrzuć zdjęcie OPG do `/public/images/opg/opg_standard_01.webp` w repo. Leć od promptu 1 — każdy kolejny buduje na poprzednim.

## Human

Czy my możemy jakoś z supabase wyciagnac też dokumentacje btw? XD

## Assistant

Zależy co masz na myśli:

**Dokumentację Supabase (docs.supabase.com)** — tak, mogę po prostu wyszukać i pobrać co trzeba przez web search/fetch. Jeśli potrzebujesz czegoś konkretnego (np. jak działa RLS, jak ustawić Storage, API reference) to pytaj i wyciągam.

**Schemat Twojego projektu Supabase** — nie mam bezpośredniego połączenia z Twoją instancją. Ale masz dwa wyjścia:

1. **Zrzut schematu CLI** — jeśli masz `supabase` CLI zainstalowane:
```bash
supabase db dump --schema public > schema-dump.sql
```
Wrzucasz mi ten plik i mam pełny obraz.

2. **SQL z dashboardu** — w Supabase Dashboard → SQL Editor:
```sql
SELECT table_name, column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public'
ORDER BY table_name, ordinal_position;
```
Wynik kopiujesz mi jako tekst.

3. **Twój `supabase-schema.sql`** — masz go w repo (`KursNaLDEK`), ale w project files widzę tylko `ARCHITECTURE.md`. Jak wrzucisz `supabase-schema.sql`, to będę mieć wszystko czarno na białym i mogę walidować migracje OPG pod kątem kompatybilności z istniejącymi tabelami.

Tak swoją drogą — warto byłoby to zrobić przed odpaleniem migracji OPG, żebym mógł sprawdzić np. czy `profiles` rzeczywiście ma kolumnę `role` (bo z Twoich recent updates wiem, że **nie ma** — więc RLS policy z `profiles.role = 'admin'` trzeba zamienić na inny mechanizm). Chcesz wrzucić schemat?

## Human

Wiesz co,mnie obchodzi zrozumienie tego, co mamy, wrzucenie tego do repo, zrozumienie architektury, tego jak wrzucamy pytania etc, po prostu wyciagniecie calej dolumetnacji z supabase xd

## Assistant

A, rozumiem — chcesz wyciągnąć cały stan Twojego Supabase jako dokumentację do repo. Nie mam bezpośredniego dostępu do Twojej instancji, ale dam Ci zestaw SQLek do wklejenia w Supabase Dashboard → SQL Editor. Wyniki wrzucasz mi tutaj i składam z tego pełną dokumentację.

Odpal te po kolei:

**Query 1 — Wszystkie tabele z kolumnami:**
```sql
SELECT 
  t.table_name,
  c.column_name,
  c.data_type,
  c.udt_name,
  c.is_nullable,
  c.column_default,
  c.character_maximum_length
FROM information_schema.tables t
JOIN information_schema.columns c 
  ON t.table_name = c.table_name AND t.table_schema = c.table_schema
WHERE t.table_schema = 'public' 
  AND t.table_type = 'BASE TABLE'
ORDER BY t.table_name, c.ordinal_position;
```

**Query 2 — Enumy i custom types:**
```sql
SELECT t.typname AS enum_name, e.enumlabel AS value
FROM pg_type t
JOIN pg_enum e ON t.oid = e.enumtypid
ORDER BY t.typname, e.enumsortorder;
```

**Query 3 — Foreign keys:**
```sql
SELECT
  tc.table_name,
  kcu.column_name,
  ccu.table_name AS foreign_table,
  ccu.column_name AS foreign_column
FROM information_schema.table_constraints tc
JOIN information_schema.key_column_usage kcu 
  ON tc.constraint_name = kcu.constraint_name
JOIN information_schema.constraint_column_usage ccu 
  ON tc.constraint_name = ccu.constraint_name
WHERE tc.constraint_type = 'FOREIGN KEY' 
  AND tc.table_schema = 'public'
ORDER BY tc.table_name;
```

**Query 4 — Indexy:**
```sql
SELECT indexname, tablename, indexdef
FROM pg_indexes
WHERE schemaname = 'public'
ORDER BY tablename, indexname;
```

**Query 5 — RLS policies:**
```sql
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;
```

**Query 6 — Triggery:**
```sql
SELECT trigger_name, event_object_table, event_manipulation, action_statement
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table;
```

**Query 7 — Funkcje:**
```sql
SELECT routine_name, routine_type, data_type AS return_type
FROM information_schema.routines
WHERE routine_schema = 'public'
ORDER BY routine_name;
```

**Query 8 — Ile wierszy w każdej tabeli (orientacyjnie):**
```sql
SELECT relname AS table_name, n_live_tup AS row_count
FROM pg_stat_user_tables
WHERE schemaname = 'public'
ORDER BY n_live_tup DESC;
```

Wyniki z tych 8 queries wrzuć mi tutaj (mogą być jako tekst/CSV, cokolwiek skopiujesz z dashboardu), a ja złożę z tego kompletny `SUPABASE-SCHEMA-DOCS.md` do repo — z diagramami relacji, opisami tabel, mapą RLS, i checklist jak wrzucać pytania.

## Human

Q6 puste 
Q7: | routine_name           | routine_type | return_type |
| ---------------------- | ------------ | ----------- |
| handle_new_user        | FUNCTION     | trigger     |
| reset_subject_progress | FUNCTION     | void        |

Q8:

| table_name              | row_count |
| ----------------------- | --------- |
| session_answers         | 235       |
| learning_events         | 184       |
| user_question_progress  | 108       |
| questions               | 95        |
| study_sessions          | 40        |
| subjects                | 33        |
| opg_structures          | 30        |
| topics                  | 26        |
| achievements            | 12        |
| profiles                | 2         |
| opg_atlas_images        | 1         |
| question_discussions    | 1         |
| osce_station_results    | 0         |
| topic_mastery_cache     | 0         |
| daily_challenges        | 0         |
| user_challenge_progress | 0         |
| user_achievements       | 0         |
| osce_simulations        | 0         |



Cała reszta w kolejnosci zalaczona jako pliki.

Opraw to, zbinduj to, przygotuj uniweralne rzeczy. Co do wytłumaczeń do pytań - my też muismy miec opcje markdowna do pisanai wytłumaczeń do Supabase. pogrubienia, kursywy, schematy, tabele,e wszystko musi być.

Więc niech to też bedzie (jak juz nie ma to zrob najpierw dokumentacje, pozniej wstawie), zrób mapowanie przedmiotów, tematów, cały manual tego jak konstruować pytania i całe wytłumaczenie - w tym i dla nietechnicznych ludzi.

Dodaj też instruckje jak edytować zjebane pytania i gdzie je naprawiac w supabase - musimy miec ultimate manual do tego

[attachment: Supabase Snippet Seed curriculum subjects for medical tracks.csv]

[attachment: Supabase Snippet Seed curriculum subjects for medical tracks-2.csv]

[attachment: Supabase Snippet Seed curriculum subjects for medical tracks-3.csv]

[attachment: Supabase Snippet Seed curriculum subjects for medical tracks-4.csv]

[attachment: Supabase Snippet Seed curriculum subjects for medical tracks-5.csv]

## Assistant

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used bash_tool]_

_[Claude used view]_

Ogarniam — to będzie potwór dokumentu. Mam wszystkie dane, teraz składam.

**Claude created `SUPABASE-DOCS.md`**

```markdown
# Kurs na LDEK — Dokumentacja bazy danych Supabase

> Wygenerowane automatycznie ze schematu produkcyjnego  
> Ostatnia aktualizacja: kwiecień 2026

---

## Spis treści

1. [Mapa tabel i relacji](#1-mapa-tabel-i-relacji)
2. [Tabele — szczegółowy opis](#2-tabele)
3. [Hierarchia treści: Przedmioty → Tematy → Pytania](#3-hierarchia-tresci)
4. [Manual: Jak dodawać pytania](#4-manual-dodawanie-pytan)
5. [Formatowanie wyjaśnień (Markdown)](#5-formatowanie-wyjasnien)
6. [Manual: Jak naprawiać pytania](#6-naprawianie-pytan)
7. [Bezpieczeństwo (RLS)](#7-rls)
8. [Funkcje i triggery](#8-funkcje-triggery)
9. [Indexy](#9-indexy)
10. [Statystyki bazy](#10-statystyki)

---

## 1. Mapa tabel i relacji

```
auth.users (Supabase Auth)
  └── profiles (1:1, trigger: handle_new_user)
       ├── study_sessions (1:N)
       │    └── session_answers (1:N)
       ├── user_question_progress (1:N)
       ├── learning_events (1:N)
       ├── topic_mastery_cache (1:N)
       ├── user_achievements (1:N)
       ├── user_challenge_progress (1:N)
       ├── osce_simulations (1:N)
       │    └── osce_station_results (1:N)
       └── question_discussions (1:N)

subjects ← [product: knnp/osce]
  ├── topics (1:N)
  │    └── questions (1:N)
  ├── daily_challenges (1:N)
  ├── study_sessions (FK subject_id)
  └── osce_station_results (FK subject_id)

achievements
  └── user_achievements (1:N)

opg_atlas_images
  └── opg_structures (1:N, FK atlas_id)
```

**Kierunek czytania**: `subjects` → `topics` → `questions` to hierarchia treści.
Wszystkie dane użytkownika (postęp, sesje, odpowiedzi) łączą się z `profiles` przez `user_id`.

---

## 2. Tabele

### 2.1 `profiles` — Profil użytkownika

Tworzony automatycznie przez trigger `handle_new_user` po rejestracji.

| Kolumna | Typ | Nullable | Default | Opis |
|---------|-----|----------|---------|------|
| `id` | uuid | NIE | — | = auth.users.id |
| `display_name` | text | NIE | — | Imię/nick |
| `avatar_initials` | text | TAK | — | Np. "MK" |
| `current_year` | int | TAK | 1 | Rok studiów (1-5) |
| `current_track` | text | TAK | 'stomatologia' | 'stomatologia' / 'lekarski' |
| `current_product` | text | TAK | 'knnp' | 'knnp' / 'ldek' |
| `daily_goal` | int | TAK | 25 | Cel dzienny pytań |
| `xp` | int | TAK | 0 | Suma punktów XP |
| `current_streak` | int | TAK | 0 | Dni z rzędu |
| `longest_streak` | int | TAK | 0 | Rekordowy streak |
| `last_active_date` | date | TAK | — | Ostatnia aktywność |
| `rank_tier` | text | TAK | 'praktykant' | Ranga gracza |
| `exam_date` | date | TAK | — | Planowana data egzaminu |
| `exam_readiness_score` | float | TAK | 0 | Gotowość 0–100 |
| `preferred_session_length` | int | TAK | 25 | Preferowana długość sesji |
| `avg_session_hour` | float | TAK | — | Średnia pora nauki |
| `learning_velocity` | float | TAK | 1.0 | Szybkość uczenia się |
| `stripe_customer_id` | text | TAK | — | Stripe ID |
| `subscription_status` | text | TAK | 'inactive' | Status subskrypcji |
| `subscription_ends_at` | timestamptz | TAK | — | Koniec subskrypcji |
| `notifications_reviews` | bool | TAK | true | Powiadomienia o powtórkach |
| `notifications_weekly` | bool | TAK | false | Tygodniowe podsumowanie |
| `theme` | text | TAK | 'dark' | Motyw |

**⚠️ WAŻNE**: Tabela `profiles` NIE ma kolumny `role`. Nie ma mechanizmu admin na poziomie bazy — admin operations wykonywane są przez service_role_key w server actions.

---

### 2.2 `subjects` — Przedmioty / stacje

| Kolumna | Typ | Nullable | Default | Opis |
|---------|-----|----------|---------|------|
| `id` | text | NIE | — | ID tekstowe, np. `"anatomia-1-stom"` |
| `name` | text | NIE | — | Pełna nazwa |
| `short_name` | text | NIE | — | Skrócona nazwa |
| `icon_name` | text | TAK | 'book-open' | Ikona Lucide |
| `year` | int | NIE | — | Rok studiów (1-5) |
| `track` | text | NIE | 'stomatologia' | 'stomatologia' / 'lekarski' |
| `product` | text | NIE | 'knnp' | 'knnp' / 'osce' |
| `display_order` | int | TAK | 0 | Kolejność wyświetlania |
| `exam_tasks` | jsonb | TAK | — | Opis zadań egzaminacyjnych (OSCE) |
| `exam_day` | int | TAK | — | Dzień egzaminu (OSCE: 1 lub 2) |

**Kluczowe filtry:**
- KNNP (nauki podstawowe): `WHERE product = 'knnp' AND track = 'stomatologia' AND year = 1`
- OSCE (egzamin praktyczny): `WHERE product = 'osce'`

---

### 2.3 `topics` — Tematy w przedmiocie

| Kolumna | Typ | Nullable | Default | Opis |
|---------|-----|----------|---------|------|
| `id` | text | NIE | — | ID tekstowe, np. `"anat-1-stom-kości"` |
| `subject_id` | text | TAK | — | FK → subjects.id |
| `name` | text | NIE | — | Nazwa tematu |
| `display_order` | int | TAK | 0 | Kolejność |
| `question_count` | int | TAK | 0 | Liczba pytań (cache) |
| `knowledge_card` | jsonb | TAK | — | Fiszka wiedzy (markdown) |

---

### 2.4 `questions` — Pytania ⭐

To jest **najważniejsza tabela** z perspektywy tworzenia treści.

| Kolumna | Typ | Nullable | Default | Opis |
|---------|-----|----------|---------|------|
| `id` | text | NIE | — | ID tekstowe, np. `"anat-1-stom-q001"` |
| `topic_id` | text | TAK | — | FK → topics.id |
| `text` | text | NIE | — | Treść pytania |
| `options` | jsonb | NIE | — | Opcje odpowiedzi (patrz format niżej) |
| `correct_option_id` | text | NIE | — | ID poprawnej opcji |
| `explanation` | text | NIE | — | Wyjaśnienie (**obsługuje Markdown!**) |
| `difficulty` | text | TAK | 'srednie' | 'latwe' / 'srednie' / 'trudne' |
| `source_exam` | text | TAK | — | Źródło, np. "LDEK 2024 jesień" |
| `source_code` | text | TAK | — | Kod źródłowy pytania |
| `image_url` | text | TAK | — | URL obrazka |
| `is_active` | bool | TAK | true | Czy pytanie jest aktywne |
| `question_type` | text | TAK | 'single_choice' | Typ: 'single_choice', 'ordering', 'image_identify', 'conversion_drill', 'opg_identify' |
| `timer_seconds` | int | TAK | — | Limit czasu (OSCE) |
| `learning_outcome` | text | TAK | — | Efekt kształcenia |
| `correct_order` | jsonb | TAK | — | Poprawna kolejność (ordering) |
| `hotspots` | jsonb | TAK | — | Hotspoty (image_identify) |
| `drill_questions` | jsonb | TAK | — | Sub-pytania (conversion_drill) |
| `identify_mode` | text | TAK | — | Tryb identyfikacji |

#### Format `options` (JSONB):

```json
[
  { "id": "a", "text": "Odpowiedź A" },
  { "id": "b", "text": "Odpowiedź B" },
  { "id": "c", "text": "Odpowiedź C" },
  { "id": "d", "text": "Odpowiedź D" },
  { "id": "e", "text": "Odpowiedź E" }
]
```

Minimalna ilość opcji: 4. Opcja `"e"` jest opcjonalna.

---

### 2.5 `study_sessions` — Sesje nauki

| Kolumna | Typ | Nullable | Default | Opis |
|---------|-----|----------|---------|------|
| `id` | uuid | NIE | auto | — |
| `user_id` | uuid | TAK | — | FK → profiles.id |
| `subject_id` | text | TAK | — | FK → subjects.id |
| `mode` | text | NIE | — | 'nauka' / 'egzamin' |
| `total_questions` | int | NIE | — | Ile pytań w sesji |
| `correct_answers` | int | TAK | 0 | Ile poprawnych |
| `accuracy` | float | TAK | — | Trafność % |
| `duration_seconds` | int | TAK | — | Czas trwania |
| `xp_earned` | int | TAK | 0 | Zdobyte XP |
| `is_completed` | bool | TAK | false | Czy ukończona |
| `question_ids` | jsonb | TAK | '[]' | Lista ID pytań |
| `antares_insights` | jsonb | TAK | — | Insighty ANTARES |

---

### 2.6 `session_answers` — Odpowiedzi w sesji

| Kolumna | Typ | Nullable | Default | Opis |
|---------|-----|----------|---------|------|
| `id` | uuid | NIE | auto | — |
| `session_id` | uuid | TAK | — | FK → study_sessions.id |
| `question_id` | text | TAK | — | FK → questions.id |
| `selected_option_id` | text | NIE | — | Wybrana opcja |
| `is_correct` | bool | NIE | — | Czy poprawna |
| `confidence` | text | TAK | — | 'nie_wiedzialem' / 'troche' / 'na_pewno' |
| `time_spent_seconds` | int | TAK | — | Czas na pytanie |
| `question_order` | int | TAK | — | Kolejność w sesji |
| `is_first_exposure` | bool | TAK | true | Czy pierwszy raz widziane |

**Unique constraint**: `(session_id, question_id)` — jedno pytanie = jedna odpowiedź w sesji.

---

### 2.7 `user_question_progress` — Stan FSRS per pytanie

| Kolumna | Typ | Nullable | Default | Opis |
|---------|-----|----------|---------|------|
| `id` | uuid | NIE | auto | — |
| `user_id` | uuid | TAK | — | FK → profiles.id |
| `question_id` | text | TAK | — | FK → questions.id |
| `stability` | float | TAK | 0 | FSRS: stabilność |
| `difficulty_rating` | float | TAK | 0.3 | FSRS: trudność |
| `elapsed_days` | int | TAK | 0 | Dni od ostatniej powtórki |
| `scheduled_days` | int | TAK | 0 | Zaplanowany interwał |
| `reps` | int | TAK | 0 | Liczba powtórek |
| `lapses` | int | TAK | 0 | Liczba zapomień |
| `state` | text | TAK | 'new' | 'new' / 'learning' / 'review' / 'relearning' |
| `next_review` | timestamptz | TAK | — | Kiedy następna powtórka |
| `times_answered` | int | TAK | 0 | Ile razy odpowiadano |
| `times_correct` | int | TAK | 0 | Ile razy poprawnie |
| `correct_streak` | int | TAK | 0 | Seria poprawnych z rzędu |
| `wrong_streak` | int | TAK | 0 | Seria błędnych z rzędu |
| `is_leech` | bool | TAK | false | Czy to "pijawka" (≥3 błędy z rzędu) |
| `leech_count` | int | TAK | 0 | Ile razy oznaczono jako leech |

**Unique constraint**: `(user_id, question_id)` — jeden rekord per pytanie per user.

---

### 2.8 Pozostałe tabele (skrót)

| Tabela | Rola | Główne kolumny |
|--------|------|----------------|
| `learning_events` | Log zdarzeń ANTARES | user_id, event_type, payload (jsonb) |
| `topic_mastery_cache` | Cache opanowania tematu | user_id, topic_id, mastery_score, weakness_rank, trend |
| `achievements` | Definicje osiągnięć (12 wierszy) | id, name, description, target_value, xp_reward |
| `user_achievements` | Postęp osiągnięć per user | user_id, achievement_id, progress, unlocked |
| `daily_challenges` | Wyzwania dzienne | subject_id, challenge_date, target_questions |
| `user_challenge_progress` | Postęp wyzwań per user | user_id, challenge_id, completed |
| `osce_simulations` | Symulacje OSCE | user_id, exam_day, total_score_percent, passed |
| `osce_station_results` | Wyniki stacji OSCE | simulation_id, subject_id, score_percent, passed |
| `question_discussions` | Dyskusje pod pytaniami | question_id, user_id, content, upvotes |
| `opg_atlas_images` | Atlasy OPG (1 wiersz) | atlas_id, image_url |
| `opg_structures` | Struktury na panoramie (30 wierszy) | atlas_id, structure_number, name_pl, pos_x_pct, pos_y_pct |

---

## 3. Hierarchia treści

```
SUBJECTS (33 wiersze)
  │
  ├── KNNP × stomatologia (rok 1, 2, 3)
  │    Przykłady: Anatomia, Biofizyka, Biochemia, Histologia...
  │
  ├── KNNP × lekarski (rok 1, 2, 3)
  │    Przykłady: Anatomia, Biofizyka, Biochemia, Histologia...
  │
  └── OSCE (exam_day = 1 lub 2)
       Stacje egzaminu praktycznego

TOPICS (26 wierszy) — tematy w ramach przedmiotu
  │
  Przykład: Anatomia → "Kości czaszki", "Mięśnie głowy", "Unaczynienie"

QUESTIONS (95 wierszy) — pytania w ramach tematu
  │
  Przykład: "Kości czaszki" → "Ile kości tworzy czaszkę mózgową?"
```

### Konwencja ID

```
Subjects:  {skrót}-{rok}-{track}        → "anatomia-1-stom"
Topics:    {subject_id}-{skrót-tematu}   → "anatomia-1-stom-kości"
Questions: {topic_id}-q{NNN}             → "anatomia-1-stom-kości-q001"
```

### Jak znaleźć pytania dla danego przedmiotu

```sql
-- Wszystkie pytania z Anatomii, rok 1, stomatologia:
SELECT q.*
FROM questions q
JOIN topics t ON q.topic_id = t.id
JOIN subjects s ON t.subject_id = s.id
WHERE s.id = 'anatomia-1-stom'
  AND q.is_active = true
ORDER BY t.display_order, q.id;
```

---

## 4. Manual: Jak dodawać pytania

### 4.1 Krok po kroku (Supabase Dashboard)

#### Krok 1: Upewnij się, że temat istnieje

Idź do: **Table Editor → topics**

Znajdź temat, do którego chcesz dodać pytanie. Jeśli nie istnieje:

```sql
INSERT INTO topics (id, subject_id, name, display_order, question_count)
VALUES (
  'biochemia-1-stom-aminokwasy',     -- id (tekst, bez spacji, kebab-case)
  'biochemia-1-stom',                 -- subject_id (musi istnieć w subjects)
  'Aminokwasy i peptydy',            -- name (widoczna dla użytkownika)
  1,                                   -- display_order
  0                                    -- question_count (zaktualizuj po dodaniu pytań)
);
```

#### Krok 2: Dodaj pytanie

Idź do: **Table Editor → questions → Insert Row**

Lub użyj SQL:

```sql
INSERT INTO questions (
  id, topic_id, text, options, correct_option_id, explanation,
  difficulty, source_exam, is_active, question_type
) VALUES (
  'biochemia-1-stom-aminokwasy-q001',
  'biochemia-1-stom-aminokwasy',
  'Który z poniższych aminokwasów jest aminokwasem egzogennym (niezbędnym)?',
  '[
    {"id": "a", "text": "Alanina"},
    {"id": "b", "text": "Leucyna"},
    {"id": "c", "text": "Kwas glutaminowy"},
    {"id": "d", "text": "Seryna"}
  ]'::jsonb,
  'b',
  'Leucyna jest jednym z 9 aminokwasów egzogennych (niezbędnych), których organizm nie jest w stanie syntetyzować samodzielnie.

**Aminokwasy egzogenne** to: His, Ile, Leu, Lys, Met, Phe, Thr, Trp, Val.

Zapamiętaj mnemonik: **„Fachowy Lit Wie, Że Metylowanie To Trudna Historia"**

| Skrót | Aminokwas |
|-------|-----------|
| Phe   | Fenyloalanina |
| Leu   | Leucyna |
| Val   | Walina |
| Lys   | Lizyna |
| Met   | Metionina |
| Thr   | Treonina |
| Trp   | Tryptofan |
| His   | Histydyna |
| Ile   | Izoleucyna |',
  'srednie',
  'LDEK 2024 wiosna',
  true,
  'single_choice'
);
```

#### Krok 3: Zaktualizuj question_count w temacie

```sql
UPDATE topics
SET question_count = (
  SELECT COUNT(*) FROM questions WHERE topic_id = 'biochemia-1-stom-aminokwasy' AND is_active = true
)
WHERE id = 'biochemia-1-stom-aminokwasy';
```

### 4.2 Dodawanie wielu pytań naraz (batch)

```sql
INSERT INTO questions (id, topic_id, text, options, correct_option_id, explanation, difficulty, question_type) VALUES
('topic-q001', 'topic-id', 'Treść pytania 1?', '[{"id":"a","text":"..."},{"id":"b","text":"..."},{"id":"c","text":"..."},{"id":"d","text":"..."}]'::jsonb, 'b', 'Wyjaśnienie 1', 'latwe', 'single_choice'),
('topic-q002', 'topic-id', 'Treść pytania 2?', '[{"id":"a","text":"..."},{"id":"b","text":"..."},{"id":"c","text":"..."},{"id":"d","text":"..."}]'::jsonb, 'c', 'Wyjaśnienie 2', 'srednie', 'single_choice'),
('topic-q003', 'topic-id', 'Treść pytania 3?', '[{"id":"a","text":"..."},{"id":"b","text":"..."},{"id":"c","text":"..."},{"id":"d","text":"..."}]'::jsonb, 'a', 'Wyjaśnienie 3', 'trudne', 'single_choice');
```

### 4.3 Checklist — zanim klikniesz "Save"

- [ ] `id` jest unikalny i w formacie `{topic_id}-q{NNN}`
- [ ] `topic_id` wskazuje na istniejący temat
- [ ] `text` — treść pytania jest jasna i jednoznaczna
- [ ] `options` — minimum 4 opcje, każda ma `id` i `text`
- [ ] `correct_option_id` — zgadza się z jednym z `id` w options
- [ ] `explanation` — jest wypełnione, zawiera wyjaśnienie poprawnej odpowiedzi
- [ ] `difficulty` — to jeden z: `latwe`, `srednie`, `trudne`
- [ ] `is_active` = `true`
- [ ] `question_type` = `single_choice` (chyba że OSCE)
- [ ] Po dodaniu → zaktualizuj `question_count` w topics

---

## 5. Formatowanie wyjaśnień (Markdown)

Pole `explanation` w tabeli `questions` renderuje się przez `react-markdown`. Obsługuje pełny Markdown.

### Co możesz użyć:

#### Pogrubienie i kursywa

```markdown
**Ważne pojęcie** — pogrubienie
*Dodatkowa informacja* — kursywa
***Bardzo ważne*** — pogrubienie + kursywa
```

#### Listy

```markdown
Aminokwasy egzogenne:
- Histydyna
- Izoleucyna
- Leucyna

Kolejność etapów:
1. Inicjacja
2. Elongacja
3. Terminacja
```

#### Tabele

```markdown
| Enzym | Funkcja | Lokalizacja |
|-------|---------|-------------|
| Amylaza | Trawienie skrobi | Jama ustna, trzustka |
| Pepsyna | Trawienie białek | Żołądek |
| Lipaza | Trawienie tłuszczów | Trzustka |
```

#### Nagłówki (w ramach wyjaśnienia)

```markdown
## Mechanizm działania

Tekst wyjaśnienia...

## Znaczenie kliniczne

Tekst...
```

#### Kod / wzory chemiczne

```markdown
Wzór sumaryczny glukozy: `C₆H₁₂O₆`

Reakcja: `ATP → ADP + Pi + energia`
```

#### Wyróżnienia

```markdown
> 💡 **Wskazówka kliniczna**: Niedobór witaminy B12 prowadzi do anemii megaloblastycznej.
```

### Pełny przykład wyjaśnienia

```markdown
Leucyna jest aminokwasem egzogennym — organizm **nie potrafi** jej zsyntetyzować samodzielnie i musi ją pozyskiwać z diety.

## Aminokwasy egzogenne (niezbędne)

Jest ich **9** u dorosłych:

| Skrót | Nazwa | Grupa |
|-------|-------|-------|
| His | Histydyna | Zasadowy |
| Ile | Izoleucyna | BCAA |
| **Leu** | **Leucyna** | **BCAA** |
| Lys | Lizyna | Zasadowy |
| Met | Metionina | Siarkowy |
| Phe | Fenyloalanina | Aromatyczny |
| Thr | Treonina | Hydroksylowy |
| Trp | Tryptofan | Aromatyczny |
| Val | Walina | BCAA |

> 💡 **Mnemonik**: **„Fachowy Lit Wie, Że Metylowanie To Trudna Historia"**
> (Phe, Leu, Val, Lys, Met, Thr, Trp, His, Ile)

## Dlaczego nie pozostałe opcje?

- **Alanina** — aminokwas endogenny, syntetyzowany z pirogronianu
- **Kwas glutaminowy** — endogenny, kluczowy w transaminacji
- **Seryna** — endogenny, powstaje z 3-fosfoglicerynianu

## Znaczenie kliniczne

Leucyna jest najsilniejszym stymulatorem szlaku **mTOR**, co ma znaczenie w:
1. Regulacji syntezy białek mięśniowych
2. Terapii żywieniowej pacjentów z sarkopenią
3. Suplementacji sportowej (BCAA)
```

---

## 6. Manual: Jak naprawiać pytania

### 6.1 Znajdź pytanie

**W Supabase Dashboard:** Table Editor → questions → użyj filtrów:
- Szukaj po `id` jeśli znasz
- Filtruj po `topic_id` żeby zobaczyć wszystkie pytania z tematu
- Filtruj po `is_active = true` żeby widzieć tylko aktywne

**Albo SQL:**
```sql
-- Szukaj po fragmencie tekstu:
SELECT id, text, correct_option_id, difficulty
FROM questions
WHERE text ILIKE '%leucyna%';

-- Szukaj po ID:
SELECT * FROM questions WHERE id = 'biochemia-1-stom-aminokwasy-q001';
```

### 6.2 Napraw treść pytania

```sql
UPDATE questions
SET text = 'Poprawiona treść pytania?'
WHERE id = 'biochemia-1-stom-aminokwasy-q001';
```

### 6.3 Napraw opcje odpowiedzi

```sql
UPDATE questions
SET options = '[
  {"id": "a", "text": "Poprawiona opcja A"},
  {"id": "b", "text": "Poprawiona opcja B"},
  {"id": "c", "text": "Poprawiona opcja C"},
  {"id": "d", "text": "Poprawiona opcja D"}
]'::jsonb
WHERE id = 'biochemia-1-stom-aminokwasy-q001';
```

### 6.4 Zmień poprawną odpowiedź

```sql
UPDATE questions
SET correct_option_id = 'c'  -- zmień na poprawny ID
WHERE id = 'biochemia-1-stom-aminokwasy-q001';
```

### 6.5 Napraw wyjaśnienie

```sql
UPDATE questions
SET explanation = 'Nowe, poprawione wyjaśnienie z **markdownem** i tabelami.

| Kolumna 1 | Kolumna 2 |
|-----------|-----------|
| Wartość   | Opis      |'
WHERE id = 'biochemia-1-stom-aminokwasy-q001';
```

### 6.6 Dezaktywuj wadliwe pytanie (zamiast usuwać!)

**Nigdy nie usuwaj pytań** — mógłby się zepsuć postęp użytkowników. Zamiast tego:

```sql
UPDATE questions
SET is_active = false
WHERE id = 'biochemia-1-stom-aminokwasy-q001';
```

Pytanie zniknie z puli, ale dane historyczne (odpowiedzi, postęp FSRS) zostają nienaruszone.

### 6.7 Resetowanie postępu po naprawie

Jeśli pytanie było błędne i użytkownicy na nim stracili punkty, możesz wyczyścić ich postęp na tym pytaniu:

```sql
-- Usuń postęp FSRS dla jednego pytania (wszystkich userów):
DELETE FROM user_question_progress
WHERE question_id = 'biochemia-1-stom-aminokwasy-q001';
```

⚠️ **Uwaga**: to jest operacja destrukcyjna. Używaj ostrożnie.

### 6.8 Najczęstsze błędy i jak je naprawić

| Problem | Diagnoza | Rozwiązanie |
|---------|----------|-------------|
| Pytanie nie wyświetla się | `is_active = false` lub brak `topic_id` | Sprawdź i popraw |
| Żadna odpowiedź nie jest poprawna | `correct_option_id` nie pasuje do `options` | Porównaj ID opcji z correct_option_id |
| Wyjaśnienie nie renderuje się | Błąd Markdown (np. niezamknięta tabela) | Sprawdź składnię MD |
| Pytanie pojawia się podwójnie | Duplikat ID | Znajdź i usuń duplikat |
| Zły przedmiot | Błędny `topic_id` | UPDATE topic_id na poprawny |
| Obrazek nie ładuje się | Błędny `image_url` | Sprawdź URL, re-upload |

### 6.9 Weryfikacja spójności danych

```sql
-- Pytania z brakującym tematem:
SELECT q.id, q.topic_id
FROM questions q
LEFT JOIN topics t ON q.topic_id = t.id
WHERE t.id IS NULL;

-- Tematy z zerowym question_count ale z pytaniami:
SELECT t.id, t.question_count,
  (SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id AND q.is_active = true) AS actual
FROM topics t
WHERE t.question_count != (SELECT COUNT(*) FROM questions q WHERE q.topic_id = t.id AND q.is_active = true);

-- Pytania z opcjami, w których nie ma correct_option_id:
SELECT q.id, q.correct_option_id, q.options
FROM questions q
WHERE NOT EXISTS (
  SELECT 1 FROM jsonb_array_elements(q.options) opt
  WHERE opt->>'id' = q.correct_option_id
);
```

---

## 7. Bezpieczeństwo (RLS)

RLS jest włączony na **wszystkich** tabelach. Podsumowanie reguł:

| Tabela | SELECT | INSERT | UPDATE | DELETE |
|--------|--------|--------|--------|--------|
| `profiles` | own (uid=id) | trigger only | own | — |
| `subjects` | all authenticated | — | — | — |
| `topics` | all authenticated | — | — | — |
| `questions` | all authenticated | — | — | — |
| `achievements` | all authenticated | — | — | — |
| `study_sessions` | own | own | own | — |
| `session_answers` | own (via session) | own (via session) | own (via session) | — |
| `user_question_progress` | own | own | own | — |
| `learning_events` | own | own | own | — |
| `topic_mastery_cache` | own | own | own | — |
| `user_achievements` | own | own | own | — |
| `osce_simulations` | own | own | own | — |
| `osce_station_results` | own (via simulation) | own (via simulation) | — | — |
| `question_discussions` | all authenticated | own | own | — |
| `opg_atlas_images` | all authenticated | — | — | — |
| `opg_structures` | all authenticated | — | — | — |

**"own"** = `auth.uid() = user_id`
**"own (via session/simulation)"** = subquery sprawdza czy parent należy do usera

**Jak dodawać/edytować pytania jako admin?** Użyj `SUPABASE_SERVICE_ROLE_KEY` (w server actions) — pomija RLS. Dashboard Supabase też pomija RLS.

---

## 8. Funkcje i triggery

| Nazwa | Typ | Opis |
|-------|-----|------|
| `handle_new_user()` | FUNCTION → trigger | Po INSERT na auth.users tworzy wiersz w profiles z display_name i avatar_initials |
| `reset_subject_progress()` | FUNCTION → void | Resetuje postęp użytkownika dla danego przedmiotu |

Brak dodatkowych triggerów — logika biznesowa jest w Next.js server actions.

---

## 9. Indexy

Poza primary keys, kluczowe indexy:

| Index | Tabela | Kolumny | Cel |
|-------|--------|---------|-----|
| `idx_questions_topic` | questions | topic_id | Szybkie filtrowanie po temacie |
| `idx_questions_difficulty` | questions | difficulty | Filtrowanie po trudności |
| `idx_questions_type` | questions | question_type | Filtrowanie po typie |
| `idx_uqp_next_review` | user_question_progress | (user_id, next_review) | Znajdowanie pytań do powtórki |
| `idx_uqp_leech` | user_question_progress | (user_id, is_leech) WHERE is_leech=true | Szybkie znajdowanie pijawek |
| `idx_uqp_state` | user_question_progress | (user_id, state) | Filtrowanie po stanie FSRS |
| `idx_le_user_time` | learning_events | (user_id, created_at DESC) | Historia zdarzeń |
| `idx_tmc_weakness` | topic_mastery_cache | (user_id, mastery_score) | Ranking słabych tematów |
| `idx_session_answers_session` | session_answers | session_id | Odpowiedzi z sesji |
| `idx_subjects_product` | subjects | product | KNNP vs OSCE |
| `idx_opg_atlas_number` | opg_structures | (atlas_id, structure_number) UNIQUE | Unikalność struktury w atlasie |

---

## 10. Statystyki bazy (stan na kwiecień 2026)

| Tabela | Wierszy | Komentarz |
|--------|---------|-----------|
| session_answers | 235 | Odpowiedzi |
| learning_events | 184 | Zdarzenia ANTARES |
| user_question_progress | 108 | Postęp FSRS |
| questions | 95 | Pytania |
| study_sessions | 40 | Sesje nauki |
| subjects | 33 | Przedmioty |
| opg_structures | 30 | Struktury OPG |
| topics | 26 | Tematy |
| achievements | 12 | Osiągnięcia |
| profiles | 2 | Użytkownicy |
| opg_atlas_images | 1 | Atlas OPG |
| question_discussions | 1 | Dyskusje |

Tabele z 0 wierszy: osce_station_results, topic_mastery_cache, daily_challenges, user_challenge_progress, user_achievements, osce_simulations.

```

**Claude shared: SUPABASE-DOCS.md**

_[Artifact: SUPABASE-DOCS]_

Dokument gotowy — wrzuć go do repo jako `SUPABASE-DOCS.md`. Oto co jest w środku i co wynikło z analizy:

**Kluczowe odkrycie**: `profiles` nie ma kolumny `role`. To znaczy, że w moim wcześniejszym SQL do OPG, policy `opg_structures_admin` z `WHERE profiles.role = 'admin'` jest do wyrzucenia. W praktyce admin operations (dodawanie pytań, edycja) idą przez Supabase Dashboard albo service_role_key w server actions — i tak to działa poprawnie.

**Co jest w dokumencie**:

Sekcja 1–2 — pełna mapa 18 tabel z kolumnami, typami, relacjami, FK. Wszystko z Twojego produkcyjnego schematu.

Sekcja 3 — hierarchia treści `subjects → topics → questions` z konwencją nazewnictwa ID (`anatomia-1-stom-kości-q001`).

Sekcja 4 — krok-po-krok jak dodawać pytania. SQL gotowy do wklejenia, z checklistą walidacji (czy `correct_option_id` pasuje do `options`, etc.). Batch insert dla wielu pytań naraz.

Sekcja 5 — pełny reference na Markdown w wyjaśnieniach: pogrubienia, kursywa, tabele, nagłówki, listy, wzory chemiczne, bloki cytatu. Z gotowym przykładem wyjaśnienia na pytanie o aminokwasy (tabela, mnemonik, wyjaśnienie dystraktorów, znaczenie kliniczne).

Sekcja 6 — jak naprawiać pytania. Każdy scenariusz osobno: zmiana treści, opcji, poprawnej odpowiedzi, wyjaśnienia, dezaktywacja (zamiast usuwania!), reset postępu FSRS. Na końcu 3 query do weryfikacji spójności danych — wyłapują m.in. pytania z `correct_option_id` którego nie ma w `options`.

Sekcja 7–10 — RLS, indexy, triggery, statystyki. Kasia i Laura mogą korzystać z sekcji 4–6 bez wiedzy technicznej — wystarczy Supabase Dashboard Table Editor.
