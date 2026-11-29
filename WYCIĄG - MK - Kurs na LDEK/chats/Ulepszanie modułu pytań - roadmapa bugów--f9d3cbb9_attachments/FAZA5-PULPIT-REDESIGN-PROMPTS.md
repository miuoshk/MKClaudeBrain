# Faza 5 — Pulpit Redesign (zaktualizowane po audycie)

> Bazuje na audycie z 5.1: istniejące komponenty PulpitDashboard, 
> PulpitTodayCards, PulpitQuickStart, PulpitRecentSessions + loader loadPulpit.ts

---

## PROMPT 5.2 — Przebudowa Today Cards → Hero Stats Row

**Kontekst:** `PulpitTodayCards.tsx` ma 3 karty (cel dzienny ring SVG, streak, 
zaległe powtórki). Dane już są w loaderze. Problem: wygląda generycznie, 
za mało "wow", brak XP/rangi.

```
Przebuduj PulpitTodayCards.tsx — zmień z siatki 3-kolumnowej na rząd 
4 kart "hero stats". Dane, które już masz w PulpitData, rozszerz o 
xp i rankTier z profiles.

KROK 1 — Rozszerz loader (features/pulpit/server/loadPulpit.ts):
Dodaj do query profiles pola: xp, rank_tier
Dodaj do typu PulpitData: xp: number, rankTier: string

KROK 2 — Przebuduj PulpitTodayCards na 4 karty w siatce 
grid-cols-2 lg:grid-cols-4 gap-4:

Karta 1 — "Cel dzienny" (to co jest, ale lepiej):
- Ring chart SVG zostaje, ale większy (120×120 zamiast obecnego)
- Wewnątrz ringa: liczba questionsToday / dailyGoal (text-2xl bold)
- Pod ringiem: progress text "X / Y pytań" (text-sm text-sage-400)
- Ring kolor: gold (#C9A84C) na stroke, bg stroke sage-800/30
- Jeśli cel osiągnięty (>=100%): ring pełny + mała ikona CheckCircle 
  w kolorze gold

Karta 2 — "Streak" (rozbuduj obecną):
- Duża liczba current_streak (text-4xl font-display font-bold)
- Ikona Flame obok, kolor: 
  streak=0 → sage-600 (wygasły)
  streak 1-6 → gold 
  streak 7+ → gradient gold→orange (użyj CSS gradient na tekście)
- Pod spodem: "Rekord: {longest_streak} dni" (text-xs text-sage-500)
- Jeśli streak=0: tekst "Zacznij nową serię!" zamiast "0 dni"

Karta 3 — "Powtórki" (rozbuduj obecną):
- Duża liczba dueReviews (text-4xl font-display)
- Kolor liczby: 
  0 → sage-500 (spokojny)
  1-10 → gold
  11+ → amber/czerwonawy (#E5A855)
- Jeśli > 0: przycisk "Powtórz" (mały, gold outline) pod liczbą
- Jeśli = 0: tekst "Na bieżąco!" + ikona CheckCircle sage

Karta 4 — "Ranga" (NOWA):
- Nazwa rangi (text-lg font-bold, kolor gold)
- Progress bar do następnej rangi (cienki, 4px, gold na sage-800)
- Pod barem: "X / Y XP" do następnego poziomu (text-xs text-sage-500)
- Użyj getCurrentRank() i getXpProgress() z 
  features/gamification/lib/ranks.ts

KROK 3 — Styling kart:
Każda karta: bg-card (czyli bg-[#003D38]/50 lub co jest w design 
tokens), border border-sage-800/30, rounded-2xl, p-5
Label na górze: text-xs uppercase tracking-widest text-sage-400 
mb-3 (np. "CEL DZIENNY", "STREAK", "POWTÓRKI", "RANGA")

KROK 4 — Animacja wejścia (Framer Motion):
Wrap karty w motion.div z: 
initial={{ opacity: 0, y: 12 }}, animate={{ opacity: 1, y: 0 }}
transition: stagger 80ms per karta (użyj index * 0.08 delay)

Nie zmieniaj PulpitDashboard.tsx — tylko PulpitTodayCards i loader.
```

---

## PROMPT 5.3 — Activity Heatmap (nowy komponent)

**Kontekst:** Brak wykresu aktywności. Loader nie pobiera danych historycznych 
per dzień. Trzeba dodać i loader i komponent.

```
Dodaj na pulpit sekcję "Twoja aktywność" z heatmapą w stylu GitHub 
contributions — siatka kwadratów, każdy = 1 dzień.

KROK 1 — Nowy loader: features/pulpit/server/loadActivityHeatmap.ts

Query:
SELECT 
  DATE(sa.created_at AT TIME ZONE 'Europe/Warsaw') as day,
  COUNT(*) as count
FROM session_answers sa
JOIN study_sessions ss ON sa.session_id = ss.id
WHERE ss.user_id = $userId
  AND sa.created_at >= NOW() - INTERVAL '91 days'
GROUP BY day
ORDER BY day ASC

Zwróć: Array<{ day: string (YYYY-MM-DD), count: number }>

Dodaj wywołanie tego loadera w loadPulpit.ts i dodaj pole 
activityDays: Array<{day: string, count: number}> do PulpitData.

KROK 2 — Nowy komponent: features/pulpit/components/ActivityHeatmap.tsx

Layout: 
- Nagłówek sekcji: "Twoja aktywność" (text-xl font-display font-bold)
- Siatka: 13 kolumn (tygodnie) × 7 rzędów (pon-nie)
- Kierunek: najstarszy tydzień po lewej, dziś po prawej
- Etykiety dni po lewej: "Pn", "Śr", "Pt" (co drugi dzień, 
  text-[10px] text-sage-500)
- Etykiety miesięcy na górze (text-[10px] text-sage-500)

Kolory komórek (kwadrat 14×14px, rounded-sm, gap-[3px]):
- count=0: bg-[#002A27] (tło bazowe)
- count 1-5: bg-sage-800
- count 6-15: bg-sage-600
- count 16-30: bg-[#367368] (sage brand)
- count 31+: bg-[#C9A84C] (gold)

Tooltip na hover (użyj Radix Tooltip bo już jest w dependencies):
"15 kwi 2026 — 23 pytania" lub "15 kwi 2026 — brak aktywności"

Pod heatmapą:
- Lewa strona: "X pytań w ostatnich 13 tygodniach" (text-sm sage-400)
- Prawa strona: legenda — 5 kwadracików od ciemnego do gold z labelem 
  "Mniej" ... "Więcej"

KROK 3 — Dodaj do PulpitDashboard.tsx:
Wstaw <ActivityHeatmap> po sekcji Today Cards (hero stats), 
przed Quick Start. Wrap w div z mt-10.

Jeśli activityDays jest pusty (nowy user), pokaż placeholder:
"Zacznij rozwiązywać pytania, a tu pojawi się Twoja mapa aktywności."
(text-sm text-sage-500, text-center, py-12)
```

---

## PROMPT 5.4 — Quick Start → Powtórki CTA + kontynuacja

**Kontekst:** `PulpitQuickStart.tsx` pokazuje ostatni przedmiot z mastery 
i CTA. Ale brakuje wyraźnego CTA do powtórek i jest za prosty.

```
Przebuduj PulpitQuickStart.tsx na sekcję "Rozpocznij naukę" z dwoma 
wariantami obok siebie (grid-cols-1 md:grid-cols-2 gap-4):

KARTA LEWA — "Powtórki na dziś" (priorytetowa):
- Jeśli dueReviews > 0:
  - Nagłówek: "Powtórki na dziś" (text-lg font-bold)
  - Duża liczba: "{dueReviews} pytań" (text-3xl font-display gold)
  - Opis: "Algorytm ANTARES zaplanował te powtórki na podstawie 
    Twojego tempa nauki" (text-sm text-sage-400)
  - Przycisk: "Rozpocznij powtórkę" (bg-gold text-bg-primary 
    font-semibold rounded-xl py-3 px-6, pełna szerokość na mobile)
  - Link prowadzi do: /sesja/new?subjectId={lastSubjectId}&mode=inteligentna
    (lub do przedmiotu z najwyższym due count — jeśli mamy tę daną)
  - Lekki border glow: ring-1 ring-gold/20 shadow-[0_0_20px_rgba(201,168,76,0.08)]

- Jeśli dueReviews === 0:
  - Nagłówek: "Powtórki" 
  - Ikona CheckCircle (sage-500) + tekst "Jesteś na bieżąco!" (text-lg)
  - Mniejszy tekst: "Następna powtórka pojawi się po kolejnych sesjach" 
    (text-sm sage-400)
  - Brak glow, normalne tło karty

KARTA PRAWA — "Kontynuuj naukę" (to co jest teraz, ale lepiej):
- Jeśli lastSubjectId istnieje:
  - Nagłówek: "Kontynuuj" (text-lg font-bold)
  - Nazwa przedmiotu: lastSubjectName (text-xl font-display)
  - Progress bar mastery (cienki, gold na sage-800)
  - Label: "{lastSubjectMasteryPct}% opanowania" (text-sm sage-400)
  - Przycisk: "Rozpocznij sesję" (outline gold, rounded-xl)
  - Link: /przedmioty/{lastSubjectId} (do strony przedmiotu)

- Jeśli brak historii:
  - Tekst: "Wybierz przedmiot i zacznij swoją pierwszą sesję!"
  - Przycisk: "Przeglądaj przedmioty" → /przedmioty

Obie karty: bg-card, border-sage-800/30, rounded-2xl, p-6.
Karta powtórek ma wyższy wizualny priorytet gdy due > 0 (glow).

Nie dodawaj nowych danych do loadera — wszystko co potrzeba już 
jest w PulpitData (dueReviews, lastSubjectId, lastSubjectName, 
lastSubjectMasteryPct).
```

---

## PROMPT 5.5 — Wykres postępu w czasie (nowy komponent)

**Kontekst:** Brak wykresów na pulpicie. Recharts jest w dependencies. 
Potrzebujemy danych historycznych o postępie.

```
Dodaj na pulpit wykres "Twój postęp" — Recharts AreaChart pokazujący 
procent opanowania w czasie.

KROK 1 — Rozszerz loader lub dodaj nowy:
features/pulpit/server/loadProgressHistory.ts

Query — pobierz dane z study_sessions (jako proxy postępu):
SELECT 
  DATE(completed_at AT TIME ZONE 'Europe/Warsaw') as day,
  AVG(accuracy) as avg_accuracy,
  SUM(correct_answers) as correct,
  SUM(total_questions) as total
FROM study_sessions
WHERE user_id = $userId
  AND is_completed = true
  AND completed_at >= NOW() - INTERVAL '60 days'
GROUP BY day
ORDER BY day ASC

Zwróć: Array<{ day: string, avgAccuracy: number (0-100), 
totalQuestions: number }>

Dodaj do PulpitData jako progressHistory.

KROK 2 — Nowy komponent: features/pulpit/components/ProgressChart.tsx

Recharts AreaChart:
- ResponsiveContainer width="100%" height={220}
- AreaChart z danymi progressHistory
- XAxis: dataKey="day", format do "DD.MM" lub "DD MMM", 
  tick text-[10px] fill sage-500, axisLine=false, tickLine=false
- YAxis: domain [0, 100], unit "%", hide=true (labels zbędne, 
  mamy tooltip)
- Area: 
  dataKey="avgAccuracy"
  stroke="#C9A84C" strokeWidth={2}
  fill="url(#goldGradient)" (gradient od gold/30 do transparent)
- CartesianGrid: strokeDasharray="3 3" stroke="rgba(54,115,104,0.15)"
- Tooltip: custom — "15 kwi — Trafność: 78%, 12 pytań" 
  (bg-card border-sage-700 rounded-lg p-3 text-sm)
- Brak legendy

Gradient SVG w <defs>:
<linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0%" stopColor="#C9A84C" stopOpacity={0.3}/>
  <stop offset="100%" stopColor="#C9A84C" stopOpacity={0}/>
</linearGradient>

Nagłówek sekcji: "Twój postęp" (text-xl font-display font-bold)
Prawa strona nagłówka: dropdown "Ostatnie 30 dni" / "Ostatnie 60 dni" 
(prosty select z Radix lub natywny, text-sm) — filtruj dane kliencko

Jeśli < 3 data pointy: placeholder "Rozwiąż jeszcze kilka sesji, 
a pokażemy Ci wykres postępu." (text-sm sage-500 text-center py-16)

KROK 3 — Dodaj do PulpitDashboard.tsx:
Po ActivityHeatmap, przed RecentSessions. Wrap w div z mt-10.
```

---

## PROMPT 5.6 — Sekcja "Słabe punkty" (nowy komponent)

**Kontekst:** topic_mastery_cache ma weakness_rank i mastery_score per topic 
per user. Dane są dostępne ale nie wyciągane na pulpit.

```
Dodaj na pulpit sekcję "Twoje słabe punkty" — top 5 tematów 
z najniższym mastery.

KROK 1 — Rozszerz loader (loadPulpit.ts lub nowy plik):

Query:
SELECT 
  t.id as topic_id,
  t.name as topic_name,
  s.name as subject_name,
  s.id as subject_id,
  tmc.mastery_score
FROM topic_mastery_cache tmc
JOIN topics t ON tmc.topic_id = t.id
JOIN subjects s ON t.subject_id = s.id
WHERE tmc.user_id = $userId
  AND tmc.mastery_score < 80
ORDER BY tmc.mastery_score ASC
LIMIT 5

Zwróć: Array<{ topicId, topicName, subjectName, subjectId, 
masteryScore: number (0-100) }>

Dodaj do PulpitData jako weakPoints.

KROK 2 — Nowy komponent: features/pulpit/components/WeakPoints.tsx

Layout:
- Nagłówek: "Słabe punkty" (text-xl font-display font-bold)
- Pod nagłówkiem: "Tematy, które warto powtórzyć" (text-sm sage-400)

Lista (max 5, flex flex-col gap-3):
Każdy item to karta (bg-card rounded-xl p-4 flex items-center gap-4):
- Lewa strona:
  - Nazwa tematu (text-sm font-semibold text-sage-100)
  - Nazwa przedmiotu (text-xs text-sage-500)
- Środek (flex-1):
  - Progress bar (h-2 rounded-full):
    Tło: bg-sage-800
    Wypełnienie: 
      < 30% → bg-red-400/70
      30-60% → bg-amber-400/70 (gold-ish)  
      60-80% → bg-sage-400
    Szerokość: {masteryScore}%
  - Pod barem: "{masteryScore}%" (text-xs text-sage-500)
- Prawa strona:
  - Przycisk "Ćwicz" (text-xs px-3 py-1.5 rounded-lg 
    bg-sage-800 hover:bg-sage-700 text-sage-200 transition)
  - Link do: /przedmioty/{subjectId}?topic={topicId} 
    (lub bezpośrednio do sesji z tego tematu jeśli routing to wspiera)

Jeśli weakPoints jest pusty (nowy user lub wszystko >80%):
- Wariant A (nowy user): "Odpowiedz na kilka pytań, a pokażemy Ci 
  co warto powtórzyć." + ikona BookOpen
- Wariant B (wszystko opanowane): "Świetna robota! Nie masz 
  słabych punktów." + ikona Trophy (gold)

KROK 3 — Dodaj do PulpitDashboard.tsx:
Po ProgressChart, przed RecentSessions. 

KROK 4 — RecentSessions na koniec:
PulpitRecentSessions zostaje na samym dole — to najniższy priorytet 
informacyjny. Opcjonalnie zmień nagłówek na "Historia sesji" 
i dodaj link "Zobacz wszystkie →" do /statystyki.
```

---

## PROMPT 5.7 — Header + layout finalny

**Kontekst:** Header jest plain text "Witaj, {name}!". Layout to prosty 
`space-y-10`. Trzeba dać temu polish.

```
Ostatni krok redesignu pulpitu — popraw header i uporządkuj layout 
w PulpitDashboard.tsx.

HEADER:
Zmień z prostego "Witaj, {name}!" na:
- Lewa strona:
  - "Witaj, {name}!" (text-2xl md:text-3xl font-display font-bold)
  - Pod spodem dynamiczny tekst zależny od pory dnia:
    6-12: "Dzień dobry! Gotowy na nowe wyzwania?"
    12-18: "Jak leci? Czas na trochę nauki."
    18-22: "Dobry wieczór! Wieczorna sesja?"
    22-6: "Nocna sowa? Nie zapomnij o śnie!"
    (text-sm text-sage-400)
- Prawa strona (hidden na mobile, widoczna md+):
  - Data: "Niedziela, 12 kwietnia 2026" (text-sm text-sage-500)
  - Pod datą: "Rok 2 · Stomatologia" (text-xs text-sage-600)

LAYOUT (kolejność sekcji w PulpitDashboard):
1. Header (mb-8)
2. Hero Stats Row (PulpitTodayCards) — 4 karty
3. Quick Start (powtórki CTA + kontynuuj) — 2 karty obok siebie
4. Activity Heatmap
5. Progress Chart
6. Weak Points
7. Recent Sessions (historia)

Każda sekcja oddzielona gap: space-y-8 (zmniejsz z 10).

Animacja: cały PulpitDashboard wrap w motion.div z 
initial={{ opacity: 0 }}, animate={{ opacity: 1 }},
transition={{ duration: 0.3 }}. Poszczególne sekcje NIE mają 
osobnych animacji (poza hero stats które mają stagger z 5.2).

Nie zmieniaj żadnej logiki danych — tylko layout i header.
```

---

## Kolejność wykonania Fazy 5

| # | Prompt | Zależności | Estymowany czas |
|---|--------|-----------|-----------------|
| 5.2 | Hero Stats Row | rozszerzenie loadera o xp/rank | 35-45 min |
| 5.4 | Quick Start redesign | brak (dane już w loaderze) | 20-25 min |
| 5.3 | Activity Heatmap | nowy loader + komponent | 40-50 min |
| 5.5 | Progress Chart | nowy loader + Recharts | 35-45 min |
| 5.6 | Słabe punkty | query topic_mastery_cache | 25-30 min |
| 5.7 | Header + layout | po wszystkich powyżej | 15-20 min |

**Łączny czas: ~3-3.5h**

Rób 5.2 → 5.4 → 5.7 najpierw (to daje natychmiastowy visual impact 
z istniejącymi danymi), potem 5.3 → 5.5 → 5.6 (nowe loadery + komponenty).

Commituj po każdym prompcie. Testuj wizualnie po 5.2 i po 5.7.
