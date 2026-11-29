# Roadmapa napraw — Kurs na LDEK
## Kwiecień 2026 · Cursor Composer Prompty

> Każdy prompt to **atomowa** jednostka pracy — jeden prompt = jeden commit.  
> Kolejność ma znaczenie: fazy idą od krytycznych bugów po ulepszenia UX.

---

## FAZA 1: Krytyczne bugi funkcjonalne

### 1.1 — Double session/summary loop (PRIORYTET KRYTYCZNY)

**Problem:** Po ukończeniu sesji (np. Mikrobiologia JU) wyświetla się podsumowanie, następnie automatycznie restartuje się ta sama sesja, a potem pojawia się drugie podsumowanie z informacją, że na ostatnie pytanie nie odpowiedziano.

**Diagnoza:** Race condition w flow `completeSession` → prawdopodobnie `SessionStudyView` reaguje na zmianę stanu (np. `is_completed`) i ponownie triggeruje `startSession`, albo `scheduleServerSessionComplete` wywoływane jest podwójnie. Może też chodzić o `sessionStorage` cache, który nie jest czyszczony po zakończeniu sesji.

**Pliki do sprawdzenia:**
- `features/session/components/SessionStudyView.tsx` — logika zakończenia sesji
- `features/session/api/completeSession.ts` — server action
- `features/session/components/SessionSummaryClient.tsx` — redirect logic
- `app/(dashboard)/sesja/[sessionId]/page.tsx` — routing sesji
- `app/(dashboard)/sesja/[sessionId]/podsumowanie/page.tsx`

```
CURSOR PROMPT 1.1:

Mamy krytyczny bug: po zakończeniu sesji nauki (np. z Mikrobiologii JU) 
następuje taki cykl:
1. Pojawia się podsumowanie sesji (poprawnie)
2. Automatycznie restartuje się ta SAMA sesja (błąd)  
3. Pojawia się drugie podsumowanie, ale pokazuje że na ostatnie pytanie 
   nie odpowiedziano (błąd)

Sprawdź następujące pliki i znajdź przyczynę:
- features/session/components/SessionStudyView.tsx — czy po ostatniej 
  odpowiedzi i wywołaniu completeSession jest guard przed ponownym 
  wywołaniem? Czy useEffect nie triggeruje ponownie startSession?
- features/session/api/completeSession.ts — czy revalidatePath nie 
  powoduje re-renderowania strony sesji zamiast podsumowania?
- app/(dashboard)/sesja/[sessionId]/page.tsx — czy sprawdza 
  is_completed i redirectuje do /podsumowanie?

Napraw to tak:
1. W SessionStudyView dodaj flagę `isCompleting` (useRef) która 
   zapobiega podwójnemu wywołaniu completeSession
2. Po completeSession ustaw sessionStorage key np. 
   `session_${sessionId}_completed = true` i sprawdzaj to przed 
   jakimkolwiek re-renderem
3. W page.tsx sesji: jeśli sesja ma is_completed=true, natychmiast 
   redirect do /podsumowanie (server-side)
4. Wyczyść sessionStorage cache sesji po pomyślnym wyświetleniu 
   podsumowania

Nie zmieniaj UI — tylko logikę flow.
```

---

### 1.2 — Pytania rozwiązane "83/43" (nonsensowna metryka)

**Problem:** Na stronie przedmiotu Mikrobiologia JU widać "PYTANIA ROZWIĄZANE: 83 / 43" — pierwsza liczba jest większa od drugiej, co jest logicznie niemożliwe (nie można rozwiązać więcej pytań niż istnieje).

**Diagnoza:** `83` to prawdopodobnie łączna liczba odpowiedzi (wliczając powtórki tego samego pytania), a `43` to liczba pytań w przedmiocie. Metryka powinna pokazywać liczbę **unikatnych** pytań, na które użytkownik odpowiedział, nie łączną liczbę odpowiedzi.

**Pliki do sprawdzenia:**
- `features/subjects/` — loader danych przedmiotu
- `features/session/server/` — query do session_answers lub user_question_progress
- Komponent wyświetlający metrykę na stronie przedmiotu

```
CURSOR PROMPT 1.2:

Bug: Na stronie szczegółów przedmiotu (np. Mikrobiologia JU) metryka 
"PYTANIA ROZWIĄZANE" pokazuje "83 / 43" — 83 odpowiedzi na 43 pytań, 
co jest nonsensem dla użytkownika.

Pierwsza liczba to prawdopodobnie COUNT(*) z session_answers (łącznie 
z powtórkami), a powinna być COUNT(DISTINCT question_id) z 
user_question_progress WHERE state != 'new' (lub analogicznie unikatne 
pytania na które user odpowiedział przynajmniej raz).

Znajdź komponent i loader odpowiedzialny za tę metrykę na stronie 
szczegółów przedmiotu (prawdopodobnie w features/subjects/ lub 
features/statistics/). 

Zmień query tak, żeby:
- Lewa liczba = COUNT(DISTINCT question_id) z user_question_progress 
  dla tego przedmiotu, gdzie użytkownik odpowiedział przynajmniej raz
- Prawa liczba = łączna liczba pytań w przedmiocie (z tabeli questions 
  przez topics)
- Wynik np. "28 / 43" — czytelne, logiczne

Sprawdź też czy ta sama wadliwa logika nie jest użyta w innych miejscach 
(pulpit, statystyki).
```

---

### 1.3 — "Następna powtórka: Brak danych" mimo podpiętego ANTARES

**Problem:** Na stronie Mikrobiologii JU (screenshot 7) karta "NASTĘPNA POWTÓRKA" pokazuje "Brak danych", mimo że ANTARES jest aktywny, FSRS zapisuje `next_review` w `user_question_progress`, i użytkownik ewidentnie odpowiadał na pytania.

**Diagnoza:** Query nie pobiera `MIN(next_review)` z `user_question_progress` dla pytań tego przedmiotu, albo pobiera ale nie formatuje daty.

```
CURSOR PROMPT 1.3:

Bug: Na stronie szczegółów przedmiotu karta "NASTĘPNA POWTÓRKA" zawsze 
pokazuje "Brak danych", mimo że user ma odpowiedzi i FSRS zapisuje 
next_review w user_question_progress.

Znajdź komponent i loader odpowiedzialny za tę kartę (prawdopodobnie 
w features/subjects/ — szukaj "powtórka", "review", "next_review").

Napraw query tak, żeby:
1. Pobrać MIN(next_review) z user_question_progress WHERE question_id 
   IN (SELECT id FROM questions WHERE topic_id IN 
   (SELECT id FROM topics WHERE subject_id = ?)) 
   AND user_id = auth.uid() 
   AND next_review IS NOT NULL
   AND state IN ('review', 'relearning')
2. Wyświetlić datę w formacie relatywnym:
   - "Dziś" jeśli next_review <= now()
   - "Jutro" jeśli next_review jest jutro
   - "Za X dni" jeśli w przyszłości
   - Datę bezwzględną jeśli > 7 dni
3. Jeśli brak rekordów z state review/relearning, pokazać 
   "Brak zaplanowanych" zamiast "Brak danych"
4. Dodać też liczbę pytań due (WHERE next_review <= now()) jako 
   subtitle, np. "Dziś · 5 pytań do powtórki"
```

---

## FAZA 2: UI sesji OSCE

### 2.1 — Sesja OSCE: pytania wciśnięte pod belkę

**Problem:** Pytania w sesji OSCE (screenshot 2 vs screenshot 5) wyglądają źle — są wciśnięte pod belkę z informacjami o stacji, mają mniejszy obszar roboczy niż sesja KNNP. Sesja KNNP (Mikrobiologia) zajmuje pełny ekran, ma czysty layout. OSCE wygląda jak afterthought.

**Diagnoza:** `TopicSession.tsx` w `features/osce/` prawdopodobnie używa innego layoutu niż `SessionStudyView.tsx` w `features/session/`. Powinny współdzielić ten sam komponent do renderowania pytań.

```
CURSOR PROMPT 2.1:

Sesja pytań OSCE (features/osce/components/TopicSession.tsx) wygląda 
znacznie gorzej niż sesja KNNP (features/session/components/
SessionStudyView.tsx). Pytania OSCE są wciśnięte pod belkę z zadaniami 
stacji, mają mniej przestrzeni.

Cel: sesja OSCE powinna mieć identyczny look & feel jak sesja KNNP — 
pełnoekranowy widok pytania, progress bar na górze, timer, czytelne 
opcje odpowiedzi.

Plan:
1. Sprawdź TopicSession.tsx — jak renderuje pytania. Prawdopodobnie 
   ma własny inline rendering zamiast używania komponentu współdzielonego
2. Wydziel z SessionStudyView komponent <QuestionCard /> (lub sprawdź 
   czy już istnieje) który renderuje: treść pytania, opcje A/B/C/D/E, 
   przycisk "Sprawdź odpowiedź", badge trudności, breadcrumb tematu
3. Użyj tego samego <QuestionCard /> zarówno w SessionStudyView jak 
   i w TopicSession
4. Belka "Zadania na stacji" w OSCE powinna być collapsible — domyślnie 
   zwinięta podczas odpowiadania na pytania, rozwinięta na wejściu
5. Zachowaj pełnoekranowy layout: topbar z nazwą stacji + progress + 
   timer, potem pytanie na pełnej szerokości

NIE zmieniaj logiki submitAnswer/completeSession — tylko warstwę 
prezentacji.
```

### 2.2 — Podsumowanie sesji OSCE: ujednolicenie z KNNP

**Problem:** Podsumowanie OSCE (screenshot 4) jest minimalistyczne — "3/3 prawidłowych (100%)" i lista pytań checkmarkami. Podsumowanie KNNP (screenshot 1) ma ring chart, statystyki (czas, średnia, seria, nowe pytania, powtórki), przebieg sesji, wyniki wg tematów, XP, streak.

```
CURSOR PROMPT 2.2:

Podsumowanie sesji OSCE (widoczne po zakończeniu TopicSession) jest 
minimalistyczne w porównaniu z podsumowaniem KNNP 
(SessionSummaryClient). 

OSCE summary pokazuje tylko "Wynik: 3/3 prawidłowych (100%)" + listę 
pytań. KNNP summary ma: ring chart z %, czas/średnia/seria/nowe/
powtórki, przebieg sesji (kolorowe kółka), wyniki wg tematów 
z progress barem, karta XP + streak.

Ujednolić:
1. TopicSession po zakończeniu powinien wywołać to samo 
   buildClientSessionSummary (lub analogiczne) i renderować 
   SessionSummaryClient (lub jego wariant)
2. Jeśli OSCE nie zapisuje study_sessions (bo to inny flow), to 
   przynajmniej zbuduj obiekt SessionSummaryData po stronie klienta 
   z danych które mamy (odpowiedzi, czas, wynik)
3. Zapewnij: ring chart, przebieg sesji (kolorowe kółka poprawna/
   błędna), wynik per temat, XP (jeśli OSCE nalicza XP)
4. Przyciski: "Następny topik" + "Wróć do stacji" (zamiast 
   "Rozpocznij kolejną sesję")

Nie łam istniejącego flow KNNP — rozszerz SessionSummaryClient o 
wariant OSCE lub stwórz shared komponent.
```

---

## FAZA 3: Strona "Moje przedmioty"

### 3.1 — Postęp ogólny roku + typografia nagłówków

**Problem:** 
- "POSTĘP OGÓLNY ROKU 2" pokazuje "0 / 73 liczba pytań" i "0%" — nawet gdy Mikrobiologia JU ma 100% Mistrzostwo i 83 odpowiedzi.
- Nagłówki ("Moje przedmioty", "Postęp ogólny roku 2") mają za małą czcionkę, nie wyróżniają się.

```
CURSOR PROMPT 3.1:

Na stronie "Moje przedmioty" (app/(dashboard)/przedmioty/page.tsx):

BUG 1 — Postęp ogólny roku:
Sekcja "POSTĘP OGÓLNY ROKU 2" pokazuje "0 / 73" i "0%" mimo że 
user ma aktywność w Mikrobiologii JU (100% Mistrzostwo, 43 pytania 
z odpowiedziami). 

Sprawdź loader danych (prawdopodobnie features/subjects/server/
loadKnnpSubjects.ts lub features/shared/server/knnpCatalogCache.ts).

Postęp ogólny powinien agregować:
- Łączna liczba unikatnych pytań z odpowiedzią / łączna liczba pytań 
  we wszystkich przedmiotach roku
- Procent = (unikatne odpowiedzone / łącznie) × 100
- Progress bar podzielony na segmenty: Opanowane (zielony) / 
  Powtórki (złoty) / Do nauki (szary) — zgodnie z legendą która 
  już jest w UI

Prawdopodobnie query nie dołącza danych z user_question_progress 
lub nie filtruje prawidłowo po roku/tracku.

BUG 2 — Typografia:
Nagłówki na tej stronie są za małe. Zmień:
- "Moje przedmioty" → text-3xl font-bold (DM Serif Display)
- "Rok 2 · Stomatologia" pod nagłówkiem → text-lg text-sage-400
- "POSTĘP OGÓLNY ROKU 2" → text-sm uppercase tracking-widest 
  text-sage-400 (label style, to OK)
- Sekcja "Egzamin praktyczny" (jeśli jest na dole) → text-2xl 
  font-bold mt-12

Nie zmieniaj kart przedmiotów — tylko nagłówki sekcji.
```

### 3.2 — Karty przedmiotów: metryki i stany

**Problem:** Patomorfologia, Fizjologia, Mikrobiologia pokazują "0 pytań · 0 działów" — albo nie mają seedowanych danych, albo loader ich nie łączy. Biochemia ma "30 pytań · 6 działów" ale "0% Mistrzostwo" i "Ostatnio: —". OSCE jest w tej siatce jako karta, a powinien być oddzielną sekcją.

```
CURSOR PROMPT 3.2:

Na stronie "Moje przedmioty" są karty przedmiotów w siatce. 
Kilka problemów:

1. Przedmioty bez pytań (Patomorfologia, Fizjologia, Mikrobiologia) 
   pokazują "0 pytań · 0 działów". Jeśli to expected (nie ma jeszcze 
   contentu), to dodaj stan wizualny "Wkrótce" — zamiast "0 pytań · 
   0 działów" pokaż "Wkrótce dostępne" z ikoną kłódki lub zegarka, 
   i zablokuj przycisk "Otwórz" (disabled, tooltip "Treści w 
   przygotowaniu")

2. Karta "OSCE" jest w siatce przedmiotów KNNP. OSCE to oddzielny 
   moduł produktowy. Sprawdź czy query filtruje po 
   subjects.product = 'knnp' — jeśli nie, dodaj filtr. OSCE powinno 
   być w sekcji "Egzamin praktyczny" poniżej (którą widać na dole 
   screenu).

3. "Ostatnio: —" przy przedmiotach z aktywnością (np. Biochemia) — 
   sprawdź czy loader pobiera last session date. Powinno być 
   MAX(study_sessions.created_at) dla danego subject_id.

Nie ruszaj routingu ani API — tylko loader + UI kart.
```

---

## FAZA 4: Topbar i notyfikacje

### 4.1 — Notyfikacja-widmo przy dzwonku

**Problem:** Ikona dzwonka w topbar ma złotą kropkę (indicator nowych notyfikacji), ale po kliknięciu nie ma żadnych notyfikacji.

```
CURSOR PROMPT 4.1:

W topbar (prawdopodobnie features/shared/components/ — szukaj 
"Topbar", "NotificationBell", "bell", "notification") ikona dzwonka 
ma stale widoczną złotą kropkę (unread indicator) mimo braku 
notyfikacji.

Opcje naprawy (wybierz najprostszą):

A) Jeśli system notyfikacji nie jest jeszcze zaimplementowany:
   - Usuń kropkę/badge z dzwonka
   - Zostaw ikonę dzwonka ale bez indicatora
   - Opcjonalnie: po kliknięciu pokaż dropdown z "Brak nowych 
     powiadomień"

B) Jeśli jest tabela/logika notyfikacji:
   - Sprawdź query count notyfikacji — pewnie zwraca > 0 hardcoded 
     lub ma bug
   - Indicator powinien się pojawiać TYLKO gdy COUNT(*) z tabeli 
     notyfikacji WHERE read = false AND user_id = auth.uid() > 0

Zastosuj opcję A jeśli nie ma tabeli notifications w schemacie. 
Zastosuj B jeśli jest.
```

---

## FAZA 5: Dashboard / Pulpit — redesign

### 5.1 — Audit obecnego stanu pulpitu

**Problem:** Pulpit jest pierwszą rzeczą, którą widzi zalogowany użytkownik. Musi być "WOW". Obecnie jest zbyt pusty, za mało wykresów, za mało informacji, nie przyciąga uwagi.

```
CURSOR PROMPT 5.1 (AUDIT):

Otwórz features/pulpit/ i app/(dashboard)/pulpit/page.tsx.
Wylistuj:
1. Jakie widgety/karty są aktualnie na pulpicie
2. Jakie dane ładuje loader (features/pulpit/server/ lub 
   features/shared/server/)
3. Jakie komponenty są w features/pulpit/components/

Wynik daj mi w komentarzu — nie zmieniaj jeszcze nic. Muszę zobaczyć 
co mamy żeby zaplanować redesign.
```

### 5.2 — Pulpit: Hero stats row

```
CURSOR PROMPT 5.2:

Na pulpicie (features/pulpit/) dodaj na samej górze sekcję "hero stats" 
— rząd 4 kart z kluczowymi metrykami:

1. **Łączny postęp** — kołowy wykres (ring chart) z procentem 
   opanowania wszystkich pytań. Dane z topic_mastery_cache lub 
   z agregatów user_question_progress. Kolor: gold (#C9A84C) na 
   ciemnym tle.

2. **Pytania dziś** — liczba pytań odpowiedzianych dzisiaj. 
   Dane: COUNT(*) z session_answers WHERE created_at >= today 
   i session_id w study_sessions usera. Pod liczbą: mały sparkline 
   z ostatnich 7 dni.

3. **Streak** — aktualna seria dni + ikona ognia. Liczba duża, 
   boldowana. Pod spodem: "Rekord: X dni". Kolor ognia: złoty 
   gradient.

4. **Ranga** — aktualny tier (np. "Praktykant") + progress bar do 
   następnej rangi. Dane z profiles.xp i getCurrentRank().

Style: karty mają bg-[#003D38]/50, border border-sage-800/30, 
rounded-2xl, padding p-6. Liczby duże (text-3xl DM Serif Display), 
labele małe (text-xs uppercase tracking-wider text-sage-400).

Użyj Recharts do ring chart i sparkline. Framer Motion na wejściu 
(fade up, stagger 100ms per karta).
```

### 5.3 — Pulpit: Wykres aktywności (heatmapa / activity chart)

```
CURSOR PROMPT 5.3:

Na pulpicie, pod hero stats, dodaj sekcję "Twoja aktywność" z wykresem 
aktywności w stylu GitHub contribution graph.

Dane: z learning_events lub study_sessions, pogrupowane po dniu, 
ostatnie 12 tygodni (84 dni). Każda komórka = 1 dzień, kolor 
intensywności zależy od liczby odpowiedzi:
- 0 = bg-[#002A27] (tło)
- 1-10 = bg-sage-900
- 11-25 = bg-sage-700  
- 26-50 = bg-sage-500
- 50+ = bg-gold (#C9A84C)

Layout: 7 rzędów (pon-nie) × 12 kolumn (tygodnie), etykiety dni 
po lewej (Pn, Śr, Pt), miesiące na górze. Tooltip na hover: 
"15 kwi — 23 pytania".

Buduj jako features/pulpit/components/ActivityHeatmap.tsx. 
Loader: features/pulpit/server/loadActivityData.ts — query z 
study_sessions WHERE user_id = auth.uid() AND created_at >= 
now() - interval '84 days', GROUP BY date(created_at), 
SUM(total_questions).

Pod heatmapą: tekst "X pytań w ostatnich 12 tygodniach" 
(text-sm text-sage-400).
```

### 5.4 — Pulpit: Powtórki due + szybki start

```
CURSOR PROMPT 5.4:

Na pulpicie dodaj sekcję "Powtórki na dziś" — karta zachęcająca 
do powtórek.

Dane: getDueReviewCount (lib/dashboard/) — ile pytań ma 
next_review <= now().

UI:
- Jeśli due > 0: karta z akcentem złotym, tekst "X pytań czeka 
  na powtórkę", przycisk "Rozpocznij powtórkę" (złoty, pełny)
  + rozbicie per przedmiot (max 3 przedmioty z największą liczbą 
  due, reszta "+Y więcej")
- Jeśli due == 0: karta zielonawa, tekst "Jesteś na bieżąco! 
  Następna powtórka za [czas]" + ikona checkmark

Umieść to po sekcji hero stats, przed heatmapą. Karta powinna 
mieć wyższy visual priority niż reszta — lekki glow border 
(box-shadow z gold/10) gdy due > 0.

Przycisk "Rozpocznij powtórkę" linkuje do sesji tryb inteligentna 
z preselected przedmiotem z najwyższym due count.
```

### 5.5 — Pulpit: Wykres postępu w czasie

```
CURSOR PROMPT 5.5:

Na pulpicie dodaj wykres liniowy "Postęp w czasie" — Recharts 
AreaChart.

Dane: z topic_mastery_cache lub study_sessions, agregowane 
tygodniowo. Oś X = tygodnie (ostatnie 8-12), oś Y = procent 
opanowania (0-100%). Linia: gold (#C9A84C), fill pod linią: 
gradient gold → transparent.

Jeśli za mało danych (< 2 tygodnie), pokaż placeholder: 
"Zbieramy dane o Twoim postępie. Wróć za kilka dni!"

Loader: features/pulpit/server/loadProgressHistory.ts
Komponent: features/pulpit/components/ProgressChart.tsx

Recharts config: 
- ResponsiveContainer height={250}
- AreaChart z gradientem
- XAxis: format "Tydz. X" lub daty
- YAxis: 0-100%, gridLines sage-800/20
- Tooltip: "Tydzień 3 — 45% opanowania"
- Bez legendy (tylko jedna seria)
```

### 5.6 — Pulpit: Sekcja "Słabe punkty"

```
CURSOR PROMPT 5.6:

Na pulpicie dodaj sekcję "Twoje słabe punkty" — top 5 tematów 
z najniższym mastery_score z topic_mastery_cache.

Dane: SELECT topics.name, subjects.name, tmc.mastery_score, 
tmc.weakness_rank FROM topic_mastery_cache tmc 
JOIN topics ON ... JOIN subjects ON ... 
WHERE user_id = auth.uid() 
ORDER BY tmc.weakness_rank ASC LIMIT 5

UI: lista z progress barem per temat:
- Nazwa tematu (bold) + nazwa przedmiotu (text-sage-400, mniejsza)
- Progress bar (mastery_score 0-100%), kolor: 
  <30% = czerwonawy, 30-60% = złoty, 60%+ = sage/zielony
- Przycisk "Ćwicz" obok każdego → link do sesji z tego tematu

Jeśli brak danych w topic_mastery_cache, pokaż: "Odpowiedz na 
kilka pytań, a pokażemy Ci co warto powtórzyć."

Komponent: features/pulpit/components/WeakPoints.tsx
```

---

## FAZA 6: Spójność i polish

### 6.1 — Weryfikacja OSCE w filtrze przedmiotów

```
CURSOR PROMPT 6.1:

Sprawdź features/subjects/server/loadKnnpSubjects.ts i 
features/shared/server/knnpCatalogCache.ts.

Na stronie "Moje przedmioty" karta "OSCE" pojawia się w siatce 
razem z przedmiotami KNNP (Patomorfologia, Biochemia itd.). 
OSCE powinno być odfiltrowane z tej siatki.

Upewnij się że:
1. Query przedmiotów KNNP filtruje: WHERE product = 'knnp'
2. OSCE (product = 'osce') NIE pojawia się w siatce KNNP
3. Sekcja "Egzamin praktyczny" poniżej siatki ładuje OSCE 
   oddzielnym query

Jeśli karta OSCE pojawia się bo brakuje filtra product — dodaj go. 
Jeśli pojawia się bo jakiś subject ma product = 'knnp' a 
name = 'OSCE' — to jest błąd w seed data, popraw seed SQL.
```

### 6.2 — Cleanup stanu "Karta wiedzy: Brak"

```
CURSOR PROMPT 6.2:

W sesji OSCE (features/osce/components/TopicSession.tsx), przed 
pytaniami wyświetla się sekcja "Karta wiedzy" z tekstem "Brak karty 
wiedzy dla tego tematu. Możesz od razu przejść do pytań." i przycisk 
"Rozumiem, przejdź do pytań".

Jeśli karta wiedzy nie istnieje (topics.knowledge_card IS NULL), 
nie pokazuj tej sekcji W OGÓLE — od razu pokaż pytania. Dodatkowy 
klik "Rozumiem" to friction bez wartości.

Warunek: jeśli knowledge_card jest null/empty → skip, jeśli jest → 
pokaż. Nie wymuszaj potwierdzenia.
```

### 6.3 — Stacje OSCE: "Zadanie :" puste labele

```
CURSOR PROMPT 6.3:

Na screenie OSCE widać belkę "Zadania na stacji" z dwoma pozycjami:
- "Zadanie :"
- "Zadanie :"
Oba bez treści po dwukropku.

Sprawdź features/osce/components/ — komponent który renderuje 
zadania stacji. Prawdopodobnie dane z topics lub subjects 
nie zawierają pola z opisem zadań, albo pole jest null/undefined 
a template wstawia "Zadanie : ${undefined}".

Jeśli pole jest puste: nie renderuj tej sekcji. 
Jeśli dane mają się tam znaleźć: sprawdź seed data i uzupełnij.
```

---

## Kolejność wykonania

| # | Prompt | Priorytet | Estymowany czas |
|---|--------|-----------|-----------------|
| 1.1 | Double session loop | 🔴 KRYTYCZNY | 30-45 min |
| 1.2 | Metryka 83/43 | 🔴 KRYTYCZNY | 15-20 min |
| 1.3 | Brak danych powtórki | 🟠 WYSOKI | 20-30 min |
| 6.3 | Puste "Zadanie :" OSCE | 🟠 WYSOKI | 10-15 min |
| 6.2 | Karta wiedzy friction | 🟡 ŚREDNI | 10 min |
| 3.1 | Postęp roku + typografia | 🟠 WYSOKI | 25-35 min |
| 3.2 | Karty przedmiotów states | 🟡 ŚREDNI | 20-30 min |
| 4.1 | Notyfikacja-widmo | 🟡 ŚREDNI | 10 min |
| 6.1 | OSCE w filtrze KNNP | 🟡 ŚREDNI | 15 min |
| 2.1 | OSCE session UI | 🟡 ŚREDNI | 45-60 min |
| 2.2 | OSCE summary ujednolicenie | 🟡 ŚREDNI | 30-45 min |
| 5.1 | Pulpit audit | 🔵 PLANOWANIE | 10 min |
| 5.2 | Pulpit hero stats | 🔵 ENHANCEMENT | 40-50 min |
| 5.3 | Activity heatmap | 🔵 ENHANCEMENT | 35-45 min |
| 5.4 | Powtórki due CTA | 🔵 ENHANCEMENT | 25-30 min |
| 5.5 | Progress chart | 🔵 ENHANCEMENT | 30-40 min |
| 5.6 | Słabe punkty | 🔵 ENHANCEMENT | 25-30 min |

**Łączny czas estymowany: ~6-8h pracy z Cursorem**

---

## Zasady pracy

1. **Jeden prompt = jeden commit** — `git add -A && git commit -m "fix: opis" && git push`
2. **Testuj po każdym prompcie** — otwórz stronę, sprawdź czy fix działa, nie popsuło reszty
3. **Faza 1 najpierw** — dopóki double-session i 83/43 nie są naprawione, nie ruszaj niczego innego
4. **Prompt 5.1 (audit) przed 5.2-5.6** — musisz wiedzieć co jest na pulpicie zanim zaczniesz dodawać
5. **Nie modyfikuj ANTARES** — te bugi nie dotyczą silnika, tylko warstwy prezentacji i query
