# OSCE P0 + P1 — Prompty do Cursora (Composer)

> Wykonuj PO KOLEI. Każdy prompt = osobna sesja Composera.
> Przed rozpoczęciem: upewnij się, że SQL z `osce-p0-p1-seed.sql` jest już wykonany w Supabase.

---

## PROMPT 0: Weryfikacja schematu (jednorazowy)

```
SKIP — schemat zweryfikowany z SUPABASE-DOCS.md:
- questions.text (treść pytania — NIE content)
- questions.correct_option_id (osobna kolumna, NIE w options JSONB)
- questions.options = [{"id":"a","text":"..."}] (bez is_correct)
- subjects.exam_tasks (NIE task_descriptions — kolumna już istniała)
- subjects.id / topics.id / questions.id = TEXT (NIE UUID)
- topics.knowledge_card = JSONB → użyj to_jsonb('markdown'::text)
```

> Ten prompt jest zbędny — schemat potwierdzony. Przejdź od razu do SQL.

---

## PROMPT 1: Typy TypeScript — nowe pola OSCE na subjects [P0]

```
W tabeli `subjects` dodałem nowe kolumny dla OSCE:
- exam_tasks: JSONB — JUŻ ISTNIAŁA, teraz wypełniona: [{task_number: number, description: string}]
- competencies: JSONB — NOWA: [{code: string, description: string}]
- pass_threshold: INTEGER — NOWA: próg zdawalności w % (60 dla OSCE)
- exam_info: JSONB — NOWA: {format: string, tip: string, source?: string}

Uwaga: subjects.id to TEXT (np. "chirurgia-2-stom"), NIE UUID.

Zaktualizuj typy TypeScript:

1. Znajdź typ/interface reprezentujący wiersz z tabeli `subjects`
   (prawdopodobnie w `features/osce/types.ts` lub `features/subjects/types.ts` lub globalnym `types/`)
2. Upewnij się że `exam_tasks` ma poprawny typ (może już istnieje jako any/unknown):
   ```ts
   exam_tasks: { task_number: number; description: string }[] | null;
   ```
3. Dodaj nowe pola:
   ```ts
   competencies: { code: string; description: string }[] | null;
   pass_threshold: number | null;
   exam_info: { format: string; tip: string; source?: string } | null;
   ```
4. Nie zmieniaj nic innego.
```

---

## PROMPT 2: Loader OSCE — zwracanie nowych pól [P0]

```
Otwórz `features/osce/server/loadOsceStations.ts`.

Ten loader pobiera stacje OSCE z Supabase (subjects WHERE product = 'osce') 
i grupuje je po exam_day.

Upewnij się, że SELECT w query zawiera nowe kolumny:
- exam_tasks
- competencies  
- pass_threshold
- exam_info

Jeśli loader buduje jakiś typ wyniku (np. mapuje wyniki na obiekty), 
dodaj te pola do zwracanego obiektu.

Nie zmieniaj logiki grupowania ani niczego innego — tylko rozszerz SELECT i mapping.
```

---

## PROMPT 3: Komponent "Zadania na stacji" — wyświetlanie exam_tasks [P0]

```
Znajdź komponent który renderuje sekcję "Zadania na stacji" na stronie tematu OSCE.
Prawdopodobnie jest w `features/osce/components/` — szukaj tekstu "Zadania na stacji" 
lub "Zadanie" w komponentach.

Aktualny problem: wyświetla "Zadanie :" z pustą treścią.

Popraw go:
1. Komponent powinien otrzymywać `exam_tasks` ze stacji (subjects) — 
   to jest array [{task_number, description}]
2. Jeśli exam_tasks jest null/empty → pokaż "Zadania zostaną wkrótce uzupełnione"
3. Jeśli dane są → renderuj:
   ```
   Zadanie 1: [opis z exam_tasks[0].description]
   Zadanie 2: [opis z exam_tasks[1].description]
   ```
4. Użyj istniejących klas stylu — pastelowy bg, border border-gold/20, padding.

Nie zmieniaj layoutu strony — tylko fix renderowania tej sekcji.
```

---

## PROMPT 4: OSCE na stronie przedmiotów — przenieś wyżej [P0]

```
Otwórz `app/(dashboard)/przedmioty/page.tsx`.

Aktualnie sekcja "Egzamin praktyczny" z linkiem do OSCE jest NA DOLE strony, 
pod siatką KNNP. To jest błędna hierarchia — OSCE to egzamin i musi być prominentne.

Zmień kolejność renderowania:

1. NAD siatką przedmiotów KNNP dodaj sekcję OSCE:
   - Nagłówek: "Egzamin praktyczny OSCE" 
   - Podpis: "7 stacji · 14 zadań · próg zaliczenia: 60% na stację"
   - Duża karta (full width) z linkiem do /osce
   - W karcie: złota ikona (Lucide: `Stethoscope` lub `ClipboardCheck`), 
     tekst "Kurs na OSCE — Stacje, tematy i symulacje egzaminu praktycznego"
   - Pod tekstem: mały badge "Dzień 1: 3 stacje · Dzień 2: 4 stacje"

2. Styling: 
   - Karta: bg-[#002A27] border border-[#C9A84C]/30 rounded-2xl p-6
   - Nagłówek sekcji: text-[#C9A84C] font-serif text-xl
   - Ikona: text-[#C9A84C] w-8 h-8
   - Badge: bg-[#367368]/20 text-[#367368] text-xs px-3 py-1 rounded-full

3. Usuń starą sekcję "Egzamin praktyczny" z dołu strony (tę małą kartę).

4. Pomiędzy sekcją OSCE a siatką KNNP dodaj separator:
   nagłówek "Nauki podstawowe" (text-white/60 text-sm uppercase tracking-widest)
```

---

## PROMPT 5: Redesign strony OSCE — karty stacji z progress [P1]

```
Otwórz `app/(dashboard)/osce/page.tsx` i odpowiedni komponent listy stacji 
(prawdopodobnie w `features/osce/components/`).

Przeprojektuj stronę OSCE:

### Header strony
- Tytuł: "Kurs na OSCE"
- Podtytuł: "Egzamin praktyczny — [data egzaminu jeśli ustawiona w profilu]"
- Statystyki w jednej linii: "7 stacji · 14 zadań · próg: 60% na stację"
- Przycisk "Format egzaminu" (otwiera modal, zrobimy go w następnym prompcie)

### Karty stacji — nowy design
Każda karta stacji powinna zawierać:

1. **Numer stacji** — duży numerek w kółku (bg-[#C9A84C]/10 text-[#C9A84C])
2. **Nazwa stacji** — bold, text-white
3. **Krótka nazwa** — text-white/50 text-sm
4. **Dwa sloty zadań** — małe bloki wewnątrz karty:
   ```
   📋 Zadanie 1: [exam_tasks[0].description — truncate do 80 znaków]
   📋 Zadanie 2: [exam_tasks[1].description — truncate do 80 znaków]
   ```
   Styl: text-xs text-white/40, jeśli brak danych → "Wkrótce"
5. **Progress bar** — ile pytań przerobiono z tematu (% z question_count vs answered)
   Pasek: bg-[#367368]/20, fill: bg-[#367368]
6. **Competency badges** — jeśli competencies nie jest null:
   małe pilulki z kodami efektów: "C.U9" "C.U10" "D.U3" etc.
   Styl: bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] px-1.5 py-0.5 rounded

7. **Link "Otwórz stację →"** — text-[#C9A84C]

### Layout
- Podział na sekcje: "Dzień 1" (3 stacje) i "Dzień 2" (4 stacje)
- Nagłówki sekcji: text-[#C9A84C] font-serif text-lg
- Grid: 1 kolumna na mobile, 2 na md, 3 na lg (ale Day 2 ma 4 stacje → 
  ostatnia stacja niech zajmuje pełną szerokość lub będzie 2+2)
- Karty: bg-[#002A27] border border-[#367368]/20 rounded-xl p-5

### Tryb symulacji
- Na dole strony: przycisk "Tryb symulacji OSCE"
- Styl: border border-[#C9A84C]/30 text-[#C9A84C] rounded-xl px-6 py-3
- Aktywny (nie wyszarzony) — linkuje do /osce/symulacja (nawet jeśli ta strona 
  jeszcze nie istnieje, stworzymy ją w P3)

Dane bierz z loadera loadOsceStations — powinien zwracać nowe pola po prompcie 2.
```

---

## PROMPT 6: Modal "Format egzaminu OSCE" [P1]

```
Stwórz komponent `features/osce/components/OSCEExamFormatModal.tsx`.

To jest modal (Radix UI Dialog) z informacjami o formacie egzaminu OSCE.
Otwierany przyciskiem "Format egzaminu" na stronie /osce.

### Treść modalu:

**Nagłówek**: "Format egzaminu OSCE — WNMZ ŚUM"

**Sekcje** (nie bullet pointy — czytelne bloki z ikonami):

1. 📅 Struktura
   "Egzamin trwa 2 dni. 7 stacji, na każdej 2 zadania (14 zadań łącznie)."

2. ✅ Zaliczenie  
   "Próg zaliczenia: min. 60% z obu zadań łącznie na każdej stacji. 
    Nie ma oceny — tylko zaliczenie / niezaliczenie."

3. 🚫 Bez błędu kardynalnego
   "Nie ma błędu kardynalnego ani punktu krytycznego. 
    Spadnie narzędzie — podnosisz, egzamin leci dalej."

4. ✍️ Forma odpowiedzi
   "Nie zdajemy ustnie — tylko pokazujemy lub piszemy. 
    Wyjątek: stacja Komunikacja (odpowiedzi do wyboru)."

5. ⏱️ Czas
   "Na kartce podany konkretny czas na zadanie. 
    Sygnał dźwiękowy — nie można go przekroczyć."

6. 🎥 Nagrywanie
   "Całość jest nagrywana. VAR działa na naszą korzyść."

7. 👥 Organizacja
   "Zdajemy w grupach 8-osobowych. 
    Po kolei 8 osób wchodzi na egzamin, reszta czeka."

8. 🔄 Poprawy
   "Poprawia się tylko niezaliczoną stację, nie cały egzamin. 
    Pierwszy tydzień września."

### Styling:
- Dialog: max-w-lg bg-[#002A27] border border-[#367368]/30 rounded-2xl
- Każda sekcja: flex gap-3, ikona w kółku bg-[#367368]/10 text-[#367368] w-8 h-8
- Tekst tytułu sekcji: font-medium text-white text-sm
- Tekst opisu: text-white/60 text-xs
- Close button: prawy górny róg, Lucide X
- Uwaga: NIE używaj emoji — użyj ikon Lucide: Calendar, CheckCircle, Ban, 
  PenTool, Clock, Video, Users, RefreshCw
```

---

## PROMPT 7: Strona stacji — widok z kontekstem egzaminacyjnym [P1]

```
Otwórz komponent widoku stacji OSCE — to strona wyświetlana po kliknięciu 
"Otwórz stację" z listy OSCE. Prawdopodobnie w `features/osce/components/` 
lub routowana przez `app/(dashboard)/osce/[stationId]/` lub similar.

Aktualnie ten widok pokazuje:
- Nazwę stacji
- "Zadania na stacji" (puste — fixowane w prompcie 3)
- "Karta wiedzy" (lub "Brak karty wiedzy")
- Listę tematów

Dodaj nowe sekcje MIĘDZY "Zadania na stacji" a "Karta wiedzy":

### 1. Sekcja "Efekty kształcenia"
Jeśli station.competencies nie jest null, pokaż:
- Nagłówek: "Efekty kształcenia sprawdzane na tej stacji" (text-[#C9A84C] text-sm font-medium)
- Lista efektów w gridzie (2 kolumny):
  Każdy efekt: mały blok z kodem (bold, text-[#C9A84C]) i opisem (text-white/50 text-xs)
  Np: "C.U10 — Dobrać właściwe narzędzia do zabiegu stomatologicznego"
- Styl bloku: bg-[#367368]/5 border border-[#367368]/10 rounded-lg p-3

### 2. Sekcja "Informacje egzaminacyjne"  
Jeśli station.exam_info nie jest null:
- Mały blok info z ikoną Info (Lucide)
- "Format: [exam_info.format]"
- "💡 [exam_info.tip]" (highlight tip text-[#C9A84C]/80)
- Jeśli exam_info.source istnieje: "Źródło: [source]" (text-white/30 text-xs)
- Styl: bg-[#C9A84C]/5 border border-[#C9A84C]/10 rounded-lg p-4

### 3. Próg zaliczenia
- Mały badge pod nazwą stacji: "Próg zaliczenia: 60%"
- Styl: bg-[#367368]/10 text-[#367368] text-xs px-2 py-1 rounded-full

Nie zmieniaj reszty layoutu stacji — tylko dodaj te sekcje.
```

---

## PROMPT 8: Podsumowanie sesji OSCE — próg 60% [P1]

```
Znajdź komponent podsumowania sesji OSCE. Prawdopodobnie jest w 
`features/osce/components/TopicSession.tsx` lub w ogólnym 
`features/session/components/SessionSummaryClient.tsx` — szukaj 
komponentu renderującego "Podsumowanie" z wynikiem procentowym.

Aktualny widok podsumowania OSCE (screenshot reference):
- Kółko z wynikiem procentowym (np. 100%)
- "Poprawnych odpowiedzi"
- Statystyki (czas, seria, nowe pytania, powtórki)
- "Przebieg sesji" (kolorowe kwadraty)
- XP i streak

Dodaj element OSCE-specific:

### Banner ZDANE/NIEZDANE
Po wyniku procentowym, PRZED "Przebieg sesji", dodaj banner:

Jeśli wynik >= 60%:
- Zielony banner: bg-green-500/10 border border-green-500/20 rounded-lg p-3
- Ikona: CheckCircle (Lucide) text-green-400
- Tekst: "STACJA ZALICZONA" (font-bold text-green-400 text-sm)
- Podtekst: "Wynik [X]% — próg zaliczenia: 60%" (text-green-400/60 text-xs)

Jeśli wynik < 60%:
- Czerwony banner: bg-red-500/10 border border-red-500/20 rounded-lg p-3
- Ikona: XCircle (Lucide) text-red-400
- Tekst: "STACJA NIEZALICZONA" (font-bold text-red-400 text-sm)
- Podtekst: "Wynik [X]% — brakuje [60-X]% do zaliczenia" (text-red-400/60 text-xs)

### Warunek wyświetlania
Ten banner powinien się pojawiać TYLKO dla sesji OSCE 
(sprawdź czy sesja/stacja ma product === 'osce' lub mode === 'osce' 
— zależy jak to jest w kodzie).

Nie zmieniaj istniejącego layoutu podsumowania — tylko dodaj ten banner.
```

---

## PROMPT 9: Sidebar — badge OSCE z countdown [P1]

```
Otwórz komponent Sidebar — prawdopodobnie `features/shared/components/Sidebar.tsx` 
lub w `app/(dashboard)/layout.tsx`.

Dodaj przy linku do OSCE (w menu bocznym lub na stronie przedmiotów) 
mały badge z countdown do egzaminu:

1. Znajdź link "Moje przedmioty" w sidebarze
2. Pod nim (lub obok) dodaj mały link do OSCE z countdown:
   - Tekst: "OSCE" 
   - Badge: "[X] dni" (jeśli profil ma exam_date)
   - Styl badge: bg-[#C9A84C]/10 text-[#C9A84C] text-[10px] px-1.5 py-0.5 rounded-full
   
3. Obliczanie countdown:
   ```ts
   const daysUntilExam = Math.ceil(
     (new Date(profile.exam_date).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
   );
   ```
   Jeśli exam_date nie ustawione → nie pokazuj badge

Nie rób dużych zmian w sidebarze — tylko dodaj ten element.
```

---

## PROMPT 10: Knowledge card — fallback dla OSCE [P0]

```
Znajdź komponent renderujący "Karta wiedzy" na stronie tematu OSCE.
Szukaj tekstu "Karta wiedzy" lub "Brak karty wiedzy" w features/osce/components/.

Aktualnie gdy knowledge_card jest null, wyświetla:
"Brak karty wiedzy dla tego tematu. Możesz od razu przejść do pytań."

Popraw fallback:

1. Jeśli knowledge_card NIE jest null:
   - Renderuj jak dotychczas (react-markdown)
   - Dodaj na dole: przycisk "Rozumiem, przejdź do pytań" 
     (bg-[#C9A84C] text-[#002A27] font-medium rounded-lg px-6 py-2.5)

2. Jeśli knowledge_card JEST null:
   - Zamiast smutnego "Brak karty wiedzy" pokaż:
   - Ikona BookOpen (Lucide) w kółku bg-[#367368]/10
   - Tekst: "Karta wiedzy jest w przygotowaniu"
   - Podtekst: "W międzyczasie możesz przećwiczyć pytania — 
     to najlepszy sposób nauki."
   - Przycisk: "Przejdź do pytań →" 
     (bg-[#C9A84C] text-[#002A27] font-medium rounded-lg px-6 py-2.5)
   
   Styl kontenera: bg-[#367368]/5 border border-[#367368]/10 rounded-xl p-6 
   text-center

Nie zmieniaj nic innego w layoucie.
```

---

## Kolejność wykonania — checklist

1. [ ] **PROMPT 0** — sprawdź schemat questions (jednorazowo, nie w Composerze)
2. [ ] **Odpal SQL** `osce-p0-p1-seed.sql` w Supabase Dashboard
3. [ ] **Zweryfikuj** SELECT-ami z końca SQL-a czy dane weszły
4. [ ] **PROMPT 1** — typy TS (nowe pola subjects)
5. [ ] **PROMPT 2** — loader OSCE (SELECT nowych pól)
6. [ ] **PROMPT 3** — fix "Zadanie :" → wyświetlanie exam_tasks
7. [ ] **PROMPT 10** — fix "Brak karty wiedzy" → ładniejszy fallback
8. [ ] **PROMPT 4** — przenieś OSCE nad KNNP na stronie przedmiotów
9. [ ] **PROMPT 5** — redesign strony OSCE (karty stacji z progress)
10. [ ] **PROMPT 6** — modal Format egzaminu
11. [ ] **PROMPT 7** — widok stacji z kontekstem egzaminacyjnym
12. [ ] **PROMPT 8** — banner ZDANE/NIEZDANE w podsumowaniu
13. [ ] **PROMPT 9** — badge OSCE z countdown w sidebarze
14. [ ] `git add -A && git commit -m "OSCE P0+P1: full redesign" && git push`

---

## Troubleshooting

**SQL nie wchodzi (kolumny nie istnieją):**
→ Prawdopodobnie tabela questions ma inne nazwy kolumn. Użyj PROMPT 0 żeby sprawdzić i popraw SQL.

**exam_tasks się nie wyświetlają:**
→ Sprawdź czy loader (PROMPT 2) faktycznie selectuje te pola. Zrób console.log na danych stacji.

**Competency badges nie pokazują się:**
→ Sprawdź czy competencies JSONB wchodzi jako array. Może potrzeba JSON.parse() jeśli Supabase zwraca string.

**Progress bar stacji zawsze 0%:**
→ Progress zależy od user_question_progress. Jeśli nie masz odpowiedzi na pytania OSCE, progress będzie 0 — to normalne.
