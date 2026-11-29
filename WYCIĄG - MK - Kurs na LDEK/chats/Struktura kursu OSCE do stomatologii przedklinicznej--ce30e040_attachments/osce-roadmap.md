# KURS NA OSCE — ROADMAP IMPLEMENTACJI
## 14 kroków od zera do działającego produktu

---

## FAZA A: FUNDAMENT (7-14 kwietnia)

### Krok 1: Schema w Supabase
**Kto:** Miłosz
**Co:** Wklej `osce-schema-final.sql` do Supabase SQL Editor → Run
**Czas:** 5 minut
**Weryfikacja:** W Table Editor powinny pojawić się:
- 8 nowych subjects z `product = 'osce'`
- ~55 nowych topics pod nimi
- 2 nowe tabele: `osce_simulations`, `osce_station_results`
- Nowe kolumny na `questions`: question_type, timer_seconds, learning_outcome, correct_order
- Nowe kolumny na `topics`: knowledge_card
- Nowe kolumny na `subjects`: exam_tasks, exam_day

### Krok 2: Routing i nawigacja OSCE w aplikacji
**Kto:** Miłosz w Cursorze
**Co:** Dodaj routing dla OSCE w istniejącej strukturze Next.js
**Prompt do Cursora:**

```
Dodaj nową sekcję routingu dla "Kurs na OSCE" w aplikacji.

Struktura URL:
- /osce → lista stacji (7 stacji + 1 bonus)
- /osce/[stationId] → widok stacji z listą topików + info-box z exam_tasks
- /osce/[stationId]/[topicId] → sesja pytań z danego topiku
- /osce/symulacja → tryb symulacji OSCE (później)

Pliki do stworzenia (feature-folder structure):
- app/(dashboard)/osce/page.tsx — lista stacji
- app/(dashboard)/osce/[stationId]/page.tsx — widok stacji
- app/(dashboard)/osce/[stationId]/[topicId]/page.tsx — sesja pytań
- app/(dashboard)/osce/symulacja/page.tsx — placeholder

Stacje pobierz z Supabase: SELECT * FROM subjects WHERE product = 'osce' ORDER BY display_order
Topiki: SELECT * FROM topics WHERE subject_id = $stationId ORDER BY display_order

Użyj istniejącego layoutu (sidebar + topbar).
Dodaj "Kurs na OSCE" jako nową pozycję w sidebarze z ikoną 'clipboard-check'.
Grupuj stacje wizualnie: "Dzień 1" (exam_day = 1) i "Dzień 2" (exam_day = 2).
Każda stacja pokazuje info-box z exam_tasks na górze strony.

Design tokens: bg-brand-bg (#002A27), gold (#C9A84C), sage (#367368).
Font: DM Serif Display na nagłówkach, DM Sans na body.
Ikony: Lucide React, monoline.
```

**Czas:** 1-2h
**Weryfikacja:** Nawigacja działa, stacje ładują się z bazy, topiki wyświetlają się pod stacją

---

## FAZA B: SILNIK PYTAŃ (14-25 kwietnia)

### Krok 3: Komponent SingleChoiceQuestion (refactor/reuse z KNNP)
**Kto:** Miłosz w Cursorze
**Co:** Jeśli KNNP ma już komponent pytań — reuse. Jeśli nie — budujemy od zera.
**Prompt do Cursora:**

```
Stwórz komponent QuestionCard do wyświetlania pytań OSCE.

Props:
- question: { id, text, options: [{id, text}], correct_option_id, explanation, image_url?, question_type, timer_seconds? }
- onAnswer: (questionId, selectedOptionId, isCorrect) => void

Zachowanie:
1. Wyświetl tekst pytania (opcjonalnie z obrazem powyżej)
2. Wyświetl opcje jako klikalne karty (nie radio buttons)
3. Po kliknięciu: zaznacz wybraną, pokaż prawidłową (zielona) i błędną (czerwona)
4. Pokaż explanation pod opcjami — jedno wyjaśnienie dla całego pytania
5. Przycisk "Następne pytanie" na dole
6. Opcje wyświetlaj w losowej kolejności (shuffle przy renderze)
7. Wszystkie opcje muszą mieć podobną wizualną wagę — ten sam font size, padding, max-width

Ważne: odpowiedzi muszą być RÓWNEJ DŁUGOŚCI wizualnie.
Nie styluj prawidłowej odpowiedzi inaczej PRZED wybraniem (żadnego bolda, dłuższego tekstu).

Jeśli timer_seconds != null → pokaż TimerBar na górze (countdown).
Po upływie czasu → auto-submit bez odpowiedzi (counted as wrong).

Plik: features/osce/components/QuestionCard.tsx
Użyj Tailwind, Lucide icons, Framer Motion na animacje (fade-in explanation).
Design: ciemne tło (#002A27), karty opcji z border sage (#367368), prawidłowa → green, błędna → red.
```

**Czas:** 2-3h
**Weryfikacja:** Komponent renderuje pytanie, reaguje na klik, pokazuje feedback

### Krok 4: Komponent OrderingQuestion
**Kto:** Miłosz w Cursorze
**Co:** Drag & drop ordering — kluczowe dla sekwencji proceduralnych (technika adhezji, opracowanie kanału, etc.)
**Prompt do Cursora:**

```
Stwórz komponent OrderingQuestion do pytań typu "ułóż w kolejności".

Zależność: zainstaluj @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
(npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities)

Props:
- question: { id, text, options: [{id, text}], correct_order: string[], explanation, timer_seconds? }
- onAnswer: (questionId, userOrder: string[], isCorrect) => void

Zachowanie:
1. Wyświetl tekst pytania (np. "Ułóż etapy techniki total-etch w prawidłowej kolejności")
2. Wyświetl opcje jako draggable cards w losowej kolejności
3. Student przeciąga karty do właściwej kolejności
4. Przycisk "Sprawdź" → porównaj userOrder z correct_order
5. Pokaż feedback: prawidłowe pozycje (zielone), błędne (czerwone z animacją wskazującą właściwe miejsce)
6. Pokaż explanation

Na MOBILE: zamiast drag & drop → tap-to-reorder (tap kartę → przesuwa się w górę/dół strzałkami).
Musi działać na telefonie bez frustracji.

Plik: features/osce/components/OrderingQuestion.tsx
Design: karty z numeracją (1, 2, 3...), ciemne tło, gold accent na hover.
```

**Czas:** 3-4h (drag & drop na mobile jest hardest part)
**Weryfikacja:** Drag działa na desktop, tap-reorder działa na mobile

### Krok 5: Komponent ImageIdentifyQuestion (OPG)
**Kto:** Miłosz w Cursorze
**Co:** Interaktywne OPG z hotspotami — student klika/tapuje struktury
**Prompt do Cursora:**

```
Stwórz komponent ImageIdentifyQuestion do pytań na zdjęciach (OPG).

Props:
- question: {
    id, text, image_url,
    hotspots: [{ id, x_percent, y_percent, radius_percent, correct_label, explanation }],
    question_type: 'image_identify',
    mode: 'identify' | 'label'
  }
- onAnswer: (questionId, answers: {hotspotId, userLabel}[], score) => void

Dwa tryby:
A) mode='identify': strzałka/numer wskazuje strukturę → student wybiera nazwę z listy dropdown
B) mode='label': student klika w odpowiedni region na obrazie → musi trafić w hotspot

Zachowanie:
1. Wyświetl obraz (pinch-to-zoom na mobile — użyj CSS transform + touch events)
2. Overlayuj hotspoty jako pulsujące kółka (opcjonalnie z numerami jak w atlasie)
3. Student odpowiada per hotspot
4. Po sprawdzeniu: zielone = prawidłowe, czerwone = błędne
5. Explanation per hotspot

KRYTYCZNE DLA MOBILE:
- Pinch-to-zoom MUSI działać płynnie
- Hotspoty muszą być wystarczająco duże do tapnięcia palcem (min 44x44px equivalent)
- Double-tap to zoom as fallback

Plik: features/osce/components/ImageIdentifyQuestion.tsx
Dodatkowy hook: hooks/usePinchZoom.ts
```

**Czas:** 4-5h (pinch-to-zoom + hotspoty to poważna robota)
**Weryfikacja:** Panorama wyświetla się, zoom działa, hotspoty klikalne na telefonie

### Krok 6: Komponent ConversionDrillQuestion (speed mode)
**Kto:** Miłosz w Cursorze
**Co:** Speed drill na konwersje oznaczeń (FDI ↔ Haderup ↔ Zsigmondi)
**Prompt do Cursora:**

```
Stwórz komponent ConversionDrillQuestion — tryb szybkich odpowiedzi z timerem.

Props:
- question: { id, text, options: [{id, text}], correct_option_id, timer_seconds: 10 }
- onAnswer: callback
- onTimeout: callback (auto-fail)

Zachowanie:
1. Duży, czytelny tekst pytania: "Ząb 36 (FDI) → Haderup?"
2. 4 opcje jako duże przyciski (cały width, łatwe do tapnięcia)
3. Timer bar na górze (10 sekund, czerwienieje poniżej 3s)
4. Po odpowiedzi: NATYCHMIASTOWY feedback (flash green/red) → auto-next po 1.5s
5. Bez explanation w tym trybie — czysty drill, szybkość buduje automatyzm
6. Na końcu serii: podsumowanie (X/Y prawidłowych, średni czas, najwolniejsze pytanie)

Ten tryb ma budować AUTOMATYZM — jak nauka tabliczki mnożenia.
Feeling: szybki, game-like, satysfakcjonujący.

Plik: features/osce/components/ConversionDrillQuestion.tsx
Sound effects: opcjonalny "ding" na prawidłową, "buzz" na błędną (użyj Web Audio API, krótkie).
```

**Czas:** 2-3h
**Weryfikacja:** Speed drill działa, timer odlicza, auto-next po odpowiedzi

---

## FAZA C: SESJA NAUKI (25 kwiecień - 5 maj)

### Krok 7: Knowledge Cards na topikach
**Kto:** Claude (ja) generuję content → Miłosz wkleja do Supabase
**Co:** Dla każdego topiku — zwięzła karta wiedzy (markdown) wyświetlana PRZED pytaniami
**Deliverable:** UPDATE statements na topics.knowledge_card
**Czas:** 2-3 wieczory (ja generuję, Ty/Katarzyna walidujecie)

### Krok 8: Komponent TopicSession — flow nauki
**Kto:** Miłosz w Cursorze
**Co:** Wrapper łączący knowledge card → pytania → podsumowanie
**Prompt do Cursora:**

```
Stwórz komponent TopicSession — pełny flow nauki z jednego topiku OSCE.

Flow:
1. INTRO: Wyświetl knowledge_card z topiku (markdown → rendered HTML)
   - Przycisk "Rozumiem, przejdź do pytań"
   - Student może wrócić do karty w trakcie sesji (ikonka książki w rogu)

2. PYTANIA: Pobierz pytania z Supabase WHERE topic_id = X AND is_active = true
   - Renderuj odpowiedni komponent wg question_type:
     → 'single_choice' → QuestionCard
     → 'ordering' → OrderingQuestion
     → 'image_identify' → ImageIdentifyQuestion
     → 'conversion_drill' → ConversionDrillQuestion
   - Graduated difficulty: najpierw 'łatwe', potem 'średnie', potem 'trudne'
   - Progress bar na górze (pytanie X z Y)

3. PODSUMOWANIE: Po ostatnim pytaniu
   - Wynik: X/Y prawidłowych (procent)
   - Lista pytań z oznaczeniem ✓/✗
   - Przycisk "Powtórz błędne" (filtruje tylko pytania z błędną odpowiedzią)
   - Przycisk "Następny topik" / "Wróć do stacji"

Zapisz wyniki do session_answers (istniejąca tabela KNNP — reuse).
Zintegruj z FSRS: pytania z błędną odpowiedzią → krótszy interwał powtórki.

Plik: features/osce/components/TopicSession.tsx
```

**Czas:** 3-4h
**Weryfikacja:** Pełny flow: karta → pytania → wynik → powtórka błędnych

### Krok 9: Bank pytań — generowanie + import
**Kto:** Claude generuje → Katarzyna/Laura walidują → Miłosz importuje
**Co:** Pytania dla wszystkich topików ze wszystkich stacji
**Deliverable:** INSERT statements do Supabase (JSON w options, explanation, correct_option_id)
**Kolejność generowania:**
1. Materiałoznawstwo + Prota (mamy pełny sylabus) — ~100 pytań
2. Zachowawcza + Endo (mamy sylabus) — ~80 pytań
3. Profilaktyka / Pedodoncja (mamy sylabus) — ~50 pytań
4. Morfologia — oznaczanie zębów, konwersje (mogę generować setki permutacji) — ~60 pytań
5. Komunikacja — scenariusze (potrzebny konspekt z psychologii) — ~30 pytań
6. Periodontologia (potrzebny sylabus) — ~40 pytań
7. Chirurgia (potrzebny sylabus) — ~40 pytań
8. OPG — hotspoty na panoramach (potrzebne zdjęcia) — ~20 pytań
**Łącznie: ~420 pytań**
**Czas:** 2-3 tygodnie (generowanie jest szybkie, walidacja jest bottleneck)

---

## FAZA D: OPG INTERAKTYWNE (5-16 maja)

### Krok 10: Przygotowanie materiałów OPG
**Kto:** Miłosz
**Co:**
- Zeskanuj panoramę z atlasu Różyło-Kalinowskiej w wysokiej rozdzielczości (lub zdobądź OPG z Adobe Stock)
- Potrzebujemy 5-10 różnych panoram (różne warianty anatomiczne, różni pacjenci)
- Dla każdej: oznacz hotspoty (x%, y%) dla 30 struktur — można w prostym narzędziu (nawet w Figmie: nałóż obraz, połóż pinezki, zapisz koordynaty)
**Czas:** 2-3h per panorama, łącznie ~15-20h (rozłożone na tydzień)

### Krok 11: Atlas OPG — tryb nauki
**Kto:** Miłosz w Cursorze
**Co:** Osobny widok "Atlas OPG" — student przegląda panoramy w trybie eksploracji
**Prompt do Cursora:**

```
Stwórz komponent OPGAtlas — interaktywny atlas panoram stomatologicznych.

Widok:
- Lista panoram do wyboru (thumbnails)
- Po wybraniu: pełnoekranowy widok panoramy z hotspotami
- Hotspoty wyświetlone jako numerowane pulsujące kółka
- Po tapnięciu hotspotu: popup z nazwą struktury + krótki opis + znaczenie kliniczne
- Toggle: "Pokaż wszystkie nazwy" / "Ukryj nazwy" (tryb nauki vs tryb sprawdzania)
- Pinch-to-zoom na mobile

Dane: pobierz z questions WHERE question_type = 'image_identify' AND topic_id = 'osce-morf-opg-struktury'
Alternatywnie: osobna tabela/JSONB z hotspotami per panorama.

Plik: features/osce/components/OPGAtlas.tsx
Routing: /osce/atlas
```

**Czas:** 4-5h
**Weryfikacja:** Panorama z hotspotami, popup z info, zoom działa

---

## FAZA E: SYMULACJA OSCE (16-30 maja, po Mockup Day)

### Krok 12: Mockup Day (16 maja) — kalibracja
**Kto:** Miłosz + ekipa
**Co:**
- Idź na Mockup Day, sfotografuj WSZYSTKO
- Zanotuj: jakie pytania padały, jaki format, ile czasu na task, co zaskoczyło
- Po powrocie: prześlij mi materiały → kalibru pytania (dodaj nowe, popraw istniejące, dostosuj difficulty)
**Czas:** 1 dzień + 1 wieczór na debrief

### Krok 13: Tryb Symulacja OSCE
**Kto:** Miłosz w Cursorze
**Co:** Full mock exam — odwzorowanie prawdziwego OSCE
**Prompt do Cursora:**

```
Stwórz komponent OSCESimulation — tryb symulacji egzaminu OSCE.

Flow:
1. Wybór dnia: "Dzień 1 (3 stacje)" lub "Dzień 2 (4 stacje)"
2. Briefing: "Za chwilę rozpoczniesz symulację OSCE. Każda stacja ma 2 zadania. Próg zaliczenia: 60% z obu tasków łącznie. Czas jest ograniczony. Powodzenia!"
3. Stacja po stacji w kolejności display_order:
   - Wyświetl exam_tasks jako info (co Cię czeka)
   - Timer na całą stację (czas z prawdziwego egzaminu — do ustalenia po Mockup Day)
   - Pytania z losowo wybranych topików tej stacji
   - Po zakończeniu stacji → krótki feedback (zaliczona/niezaliczona)
   - Auto-przejście do następnej stacji
4. Podsumowanie końcowe:
   - Tabela wyników per stacja (%, zaliczona/nie)
   - Ogólny wynik
   - "Zdany" / "Niezdany" z animacją
   - Przycisk "Powtórz niezaliczone stacje"

Zapisz do osce_simulations + osce_station_results.
Pokaż historię symulacji na /osce/symulacja (lista prób z datami i wynikami).

Plik: features/osce/components/OSCESimulation.tsx
Routing: /osce/symulacja/[day]
```

**Czas:** 5-6h
**Weryfikacja:** Pełna symulacja od początku do końca, wyniki zapisują się w bazie

### Krok 14: Polish + launch
**Kto:** Miłosz + Laura (UI review) + Katarzyna (content review)
**Co:**
- Final content review — wszystkie pytania zwalidowane
- Mobile testing — wszystkie komponenty na telefonie
- Performance — lazy loading obrazów OPG, skeleton loading
- Udostępnienie dla roku — share link / dodanie do istniejących kont
**Czas:** 3-5 dni
**Launch:** koniec maja / początek czerwca (przed 1-2.06 gdy jest dziecięca!)

---

## TIMELINE WIZUALNY

```
Kwiecień
├── 7-14  ──── FAZA A: Schema + routing [Krok 1-2]
├── 14-25 ──── FAZA B: Silnik pytań [Krok 3-6]
│                       4 komponenty pytań
├── 25-30 ──── FAZA C start: Knowledge cards [Krok 7]

Maj
├── 1-5   ──── FAZA C: TopicSession + bank pytań [Krok 8-9]
├── 5-16  ──── FAZA D: OPG materiały + atlas [Krok 10-11]
├── 16    ──── MOCKUP DAY [Krok 12]
├── 17-25 ──── FAZA E: Kalibracja + symulacja [Krok 13]
├── 25-31 ──── Polish + launch [Krok 14]

Czerwiec
├── 1-2   ──── Dziecięca (ćwiczenia pod egzamin)
├── ???   ──── EGZAMIN OSCE 🎯
```

---

## BRAKUJĄCE MATERIAŁY — CHECKLIST

- [ ] Sylabus periodontologia
- [ ] Sylabus chirurgia stomatologiczna
- [ ] Konspekt z psychologii 1. rok (komunikacja)
- [ ] Skan panoramy OPG z atlasu (wysoka rozdzielczość)
- [ ] Zdjęcia narzędzi ze stanowisk (telefon)
- [ ] E-learning gotowce z dziecięcej
- [ ] Decyzja: kto waliduje content (Katarzyna? Laura? ktoś z roku?)
- [ ] Po Mockup Day: zdjęcia + debrief ze stanowisk
