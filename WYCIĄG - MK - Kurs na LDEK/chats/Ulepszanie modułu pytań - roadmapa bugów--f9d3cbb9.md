# Ulepszanie modułu pytań - roadmapa bugów

## Human

Rozpoczynamy usprawnianie modułu pytań, nadal.
1) Zobacz, że przerabiając przedmioty OSCE - Te pytania wyglądają obrzydliwie, są gdzieś wciśnięte pod belką ze wszystkim, podczas gdy tak wygląda sesja pytań z Mikrobiologii Jamy Ustnej (screeny powyżej).
2) Kończąc test zwykły, np. z mikrobiologii jamy ustnej - włącza się podsumowanie, następnie włącza się jeszcze raz test (ten sam), następnie włącza się jeszcze raz podsumowuanie, ale juz pokazuje, ze na otstanie pytanie się nie odpowiedziało. 
3) W panelu "Moje przedmioty" POstęp ogólny roku nie istnieje. Dodatkowo, warto zrobić nagłówki naprawdę większą czcionką 
4) Jak wejdziemy na mikrobiologię - to mamy pytania rozwiązane 83/43 XD co to znaczy? Czemu następna powtórka to brak danych? Przecież jest cały antares podpięty.
5) Jest kropka przy dzwonku powiadomień, ale nie ma tam żadnych
6) Pulpit wygląda źle. Za mało wykresów, jest to za mało "sexy" sekcja,a. jest w aplikacji de facto hero, coś co MUSI przyciągać uwagę, być czymś co ktoś wchodzi i ma takie WOW.


To tylko część bugów, które zauważyliśmy. W związku z tym, przygotuj roadmapę z promptami do cursora na naprawę tego stanu rzeczy

[attachment: Zrzut ekranu 2026-04-11 o 22.35.59.png]

[attachment: Zrzut ekranu 2026-04-11 o 22.24.22.png]

[attachment: Zrzut ekranu 2026-04-11 o 22.24.13.png]

[attachment: Zrzut ekranu 2026-04-11 o 22.24.03.png]

[attachment: Zrzut ekranu 2026-04-12 o 15.14.25.png]

[attachment: Zrzut ekranu 2026-04-12 o 15.15.41.png]

[attachment: Zrzut ekranu 2026-04-12 o 15.16.28.png]

## Assistant

Widzę te screeny i rozumiem frustrację — kilka z tych bugów to naprawdę fundamentalne rzeczy. Zanim przygotuję roadmapę, muszę zobaczyć aktualną strukturę plików, żeby prompty do Cursora były celne, a nie generic.

_[Claude used view]_

OK, mam tylko ARCHITECTURE.md w projekcie, ale znam strukturę na pamięć. Na podstawie screenów i architektury — przygotowuję pełną roadmapę z atomowymi promptami do Cursora.

Let me look at the remaining screenshots more carefully to make sure I capture everything.

_[Claude used view]_

_[Claude used view]_

Nie potrzebuję skilla docx — to będzie markdown z roadmapą. Tworzę dokument z atomowymi promptami do Cursora, pogrupowanymi w fazy naprawcze.

**Claude created `ROADMAP-BUGFIX-KWIECIEN-2026.md`**

```markdown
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

```

**Claude shared: ROADMAP-BUGFIX-KWIECIEN-2026.md**

_[Artifact: ROADMAP-BUGFIX-KWIECIEN-2026]_

Masz 16 atomowych promptów pogrupowanych w 6 faz. Kluczowe rzeczy:

**Faza 1 (zrób DZIŚ)** — 3 prompty na krytyczne bugi:
- **1.1** — double session/summary loop — to race condition, prawdopodobnie brak guarda na `isCompleting` + `revalidatePath` triggerujący re-render
- **1.2** — "83/43" to COUNT(\*) zamiast COUNT(DISTINCT question_id) — klasyk
- **1.3** — "Brak danych" powtórki to brakujący query na MIN(next_review)

**Faza 2** — OSCE UI ujednolicenie — wydzielenie shared `<QuestionCard />` i użycie tego samego layoutu co KNNP

**Faza 3** — "Moje przedmioty" — postęp roku nie agreguje danych, typografia za mała, OSCE w siatce KNNP

**Faza 4** — Dzwonek-widmo (pewnie hardcoded indicator)

**Faza 5** — Pulpit redesign w 5 krokach: hero stats → heatmapa aktywności → CTA powtórek → wykres postępu → słabe punkty

**Faza 6** — Polish: puste "Zadanie :", zbędny klik "Rozumiem, przejdź do pytań"

Estymacja: ~6-8h z Cursorem. Zacznij od 1.1 bo double-loop to najbardziej irytujący bug z perspektywy usera. Pytaj jak będziesz leciał — mogę debugować konkretne pliki razem z Tobą.

## Human

Podsumowanie wszystkich zmian (PROMPT 1.1 + 1.2 + 1.3)
Commit: `0956836` — 8 plików, +142/-21 linii
1.1 — Session restart loop (6 plików)
PlikZmiana
`SessionStudyView.tsx`
`isCompleting` ref + sessionStorage `session_${id}_completed` flag
`useSessionStudyFlow.ts`
`finishingRef` guard zapobiegający podwójnemu `scheduleServerSessionComplete`
`sesja/[sessionId]/page.tsx`
Server-side redirect do `/podsumowanie` gdy `is_completed=true`
`SessionPageClient.tsx`
Client-side guard — sprawdza sessionStorage przed bootstrapem
`SessionSummaryClient.tsx`
Czyści flagi sessionStorage po wyświetleniu podsumowania
1.2 — "Pytania rozwiązane" 83/43 (2 pliki)
PlikZmiana
`loadSubjectDashboard.ts`
`uniqueAnswered` (COUNT DISTINCT) zamiast SUM(`times_answered`); accuracy nadal z totalAttempts
`loadGamification.ts`
`uniqueAnswered` dla PlayerCard; `totalAttempts` dla achievementów "setka"/"tysiac"
1.3 — "Następna powtórka" (2 pliki)
PlikZmiana
`loadSubjectDashboard.ts`
Rozszerzony UQP query o `next_review`/`state`; MIN(next_review) + dueCount w `SubjectStats`
`StatsRow.tsx`
`formatNextReview()` — "Dziś"/"Jutro"/"Za X dni"/data; subtitle z liczbą due; "Brak zaplanowanych" jako fallback

____

All changes are complete. Here's a summary of what was done:
Problem
The OSCE topic session (`TopicSession`) was rendered inside the standard dashboard layout — under a page header, back link, and an always-visible "Zadania na stacji" box — making questions feel cramped compared to the fullscreen KNNP session.
Solution
1. Fullscreen overlay for questions phase (`TopicSession.tsx`)
When the session enters the "questions" phase, it now renders a `fixed inset-0 z-50` overlay that takes over the entire viewport, identical to how `SessionStudyView` fills the screen via `DashboardContentArea`'s special handling.
2. Top bar matching SessionTopBar
The questions phase now has a sticky header with:
* Station name pill (rounded-pill bg-card) — matches the subject name pill in SessionTopBar
* Progress indicator ("Pytanie X / Y" + gold progress bar) — identical styling to SessionTopBar
* Session timer (mm:ss, tabular-nums) — counts up from session start
* Knowledge card button — moved from the floating corner into the top bar
* "Zakończ" link with X icon — mirrors "Zakończ sesję" in SessionTopBar
3. Collapsible exam tasks
"Zadania na stacji" is now a collapsible accordion inside the fullscreen view:
* Collapsed by default during questions (as requested)
* Click to expand/collapse with animated `ChevronDown` rotation
* `AnimatePresence` + `motion.div` for smooth height animation
* Uses the same visual tokens (ClipboardList icon, brand-gold heading)
4. Question content with animations
Questions now render with `AnimatePresence` + `motion.div` fade/slide transitions between questions (matching the `questionVariants` approach in `SessionQuestionContent`), inside a scrollable full-width area with proper padding (`px-4 pb-28 pt-6 sm:px-8`).
5. Intro and summary phases unchanged
These phases still render in the normal page flow (under the header/back link), since the fullscreen treatment is only needed during active answering.
Files changed
* `features/osce/components/TopicSession.tsx` — fullscreen layout, top bar, collapsible tasks, timer, animations
* `app/(dashboard)/osce/[stationId]/[topicId]/page.tsx` — passes `examTasks` prop to TopicSession
What was NOT changed
* No logic changes to `submitAnswer`, `completeSession`, or any answer handlers
* `SessionStudyView` and its components are untouched
* The OSCE `QuestionCard` remains its own self-contained component (it has fundamentally different behavior from the session `QuestionCard` — self-managed state, per-question timer, option shuffling, inline reveal)

All done. Here's a summary of the changes:
What changed
1. Rich summary for OSCE sessions (`features/osce/components/TopicSession.tsx`)
The `completeSession` call was already happening but its result was discarded. Now:
* The returned `SessionSummaryData` is captured in `completedSummary` state
* `durationSecondsFallback: timerSec` is passed so the server has accurate duration data
* When `completedSummary` is available, the summary phase renders the full rich layout:
   * `SummaryHero` — ring chart with %, time, avg per question, streak, new/review counts
   * `SummaryAnswerStrip` — colored circles showing session flow (correct/wrong/guessed)
   * `SummaryTopicBreakdown` — per-topic progress bars
   * `SummaryXpCard` — XP earned + streak
* Falls back to the old `TopicSessionSummary` while loading / if the call fails
2. OSCE-specific action buttons
Instead of "Rozpocznij kolejną sesję" (KNNP), the OSCE summary shows:
* "Następny topik" — gold primary button, links to next topic (if available)
* "Powtórz błędne (N)" — sage outline button, triggers retry flow
* "Wróć do stacji" — subtle text link
Retry resets `completedSummary` and `timerSec` for a clean retry cycle.
3. `SessionMode` type expansion (`features/session/types.ts`)
* Added `KnnpSessionMode = "inteligentna" | "przeglad" | "katalog"` (narrower, for KNNP-only contexts)
* Expanded `SessionMode = KnnpSessionMode | "osce_topic"` (broader, for display/summary)
* `sessionModeLabel` now returns `"OSCE"` for `osce_topic` mode
4. Type narrowing in KNNP-only code (no behavior changes)
Updated three files to use `KnnpSessionMode` instead of `SessionMode` where the narrow type is required:
* `features/session/components/SessionPageClient.tsx`
* `features/settings/components/StudyPreferencesSection.tsx` + `types.ts`
* `features/settings/server/loadSettings.ts`
What was NOT changed
* All existing KNNP summary components (`SummaryHero`, `SummaryAnswerStrip`, `SummaryTopicBreakdown`, `SummaryXpCard`, `SummaryActions`) are completely untouched
* `SessionSummaryClient` is untouched — OSCE uses the sub-components directly to avoid breadcrumb/sessionStorage side effects
* No logic changes to `submitAnswer`, `completeSession`, or `buildSessionSummary`
* TypeScript compiles cleanly with zero errors

## Assistant

Solidna robota — Faza 1 + Faza 2 zamknięte w jednym commicie i kilku follow-upach. Podsumowując stan:

**Zrobione:**
- ✅ 1.1 — Session restart loop (6 plików, ref guards + sessionStorage flags + server-side redirect)
- ✅ 1.2 — "83/43" → COUNT DISTINCT zamiast SUM(times_answered)
- ✅ 1.3 — "Następna powtórka" z formatowaniem relatywnym + due count
- ✅ 2.1 — OSCE fullscreen overlay z topbarem, timerem, collapsible zadania
- ✅ 2.2 — OSCE rich summary (SummaryHero, AnswerStrip, TopicBreakdown, XpCard) + typ `osce_topic`

**Zostało z roadmapy:**
- 🟠 3.1 — Postęp ogólny roku + typografia nagłówków
- 🟡 3.2 — Karty przedmiotów: stany "Wkrótce", OSCE w siatce, "Ostatnio: —"
- 🟡 4.1 — Notyfikacja-widmo przy dzwonku
- 🟡 6.1 — OSCE w filtrze KNNP
- 🟡 6.2 — Karta wiedzy friction (zbędny "Rozumiem")
- 🟠 6.3 — Puste "Zadanie :" labele
- 🔵 5.1-5.6 — Pulpit redesign (audit → hero stats → heatmapa → powtórki CTA → progress chart → słabe punkty)

Jak chcesz jechać dalej? Faza 3 (postęp roku + karty) to naturalny next step, albo jeśli chcesz szybkie wygrane to 4.1 + 6.2 + 6.3 to łącznie ~30 min i zamykają drobne irytacje. A może chcesz od razu wskakiwać w Fazę 5 (pulpit)?

## Human

Tutaj audyt po 5.1
Oto pełny audit pulpitu:
1. Widgety / karty na pulpicie
Układ: pionowy stack (`space-y-10`) z czterema sekcjami:
#SekcjaKomponentOpis
1
Header
inline w `PulpitDashboard`
"Witaj, {name}!" + "Oto Twoje podsumowanie na dziś."
2
Today Cards
`PulpitTodayCards`
Siatka 3-kolumnowa: Cel dzienny (ring SVG z progress `questionsToday/dailyGoal`), Streak (ikona Flame + current/longest), Zaległe powtórki (count + link "Powtórz teraz")
3
Quick Start
`PulpitQuickStart`
"Kontynuuj naukę" — pokazuje ostatni przedmiot z progress barem mastery + CTA "Rozpocznij sesję". Jeśli brak historii, fallback "Rozpocznij pierwszą sesję z listy przedmiotów."
4
Recent Sessions
`PulpitRecentSessions`
"Ostatnie sesje" — lista max 3 ostatnich ukończonych sesji (przedmiot, tryb, data, accuracy, czas, liczba pytań)
2. Dane z loadera (`loadPulpit.ts`)
Loader zwraca `PulpitData` z tymi polami:
PoleŹródłoOpis
`displayName`
`profiles` via `greetingName()`
Imię do powitania
`dailyGoal`
`profiles.daily_goal` (default 25)
Cel dzienny pytań
`questionsToday`
`session_answers` (filtr: Warsaw timezone, dziś) via `countSessionAnswersTodayWarsaw()`
Ile pytań user odpowiedział dziś
`currentStreak`
`profiles.current_streak`
Aktualny streak
`longestStreak`
`profiles.longest_streak`
Najdłuższy streak
`dueReviews`
`user_question_progress` WHERE `next_review <= NOW()`
Zaległe powtórki FSRS
`lastSubjectId`
`study_sessions[0].subject_id`
ID ostatniego przedmiotu
`lastSubjectName`
`study_sessions[0] → subjects.name`
Nazwa ostatniego przedmiotu
`lastSubjectMasteryPct`
`user_question_progress` (correct/answered) dla pytań ostatniego przedmiotu
Mastery % do quick-start
`recentSessions[]`
`study_sessions` (top 3, `is_completed=true`, DESC by `completed_at`) join `subjects.name`
id, subjectName, mode, completedAt, accuracy, totalQuestions, durationSeconds
Helper `countSessionAnswersTodayWarsaw` pobiera `session_answers` z ostatnich ~50h i filtruje po dacie Warsaw (porównanie `YYYY-MM-DD`).
3. Komponenty w `features/pulpit/components/`
PlikTypPropsRola
`PulpitDashboard.tsx`
Server-friendly wrapper
`{ data: PulpitData }`
Orkiestruje layout: header + 3 sekcje poniżej
`PulpitTodayCards.tsx`
Client-ready (SVG ring)
`{ data: PulpitData }`
Trzy karty: cel dzienny (SVG ring), streak, zaległe powtórki
`PulpitQuickStart.tsx`
Stateless
`{ data: PulpitData }`
Karta "Kontynuuj naukę" z progress barem + CTA button
`PulpitRecentSessions.tsx`
Stateless
`{ sessions: PulpitRecentSession[] }`
Lista ostatnich 3 sesji (importuje `formatSessionDuration` i `sessionModeLabel`)
Brak tu: wykresu aktywności tygodniowej, wizualizacji XP/levelu, rozkładu przedmiotów, nadchodzących powtórek wg przedmiotu — gdyby redesign miał to uwzględnić.

## Assistant

Dobra, teraz widzę dokładnie co mamy i czego brakuje. Audit zmienia plan — część rzeczy z 5.2 już istnieje (Today Cards mają ring, streak, due), ale w prymitywnej formie. Zamiast dodawać obok, trzeba **przebudować** istniejące komponenty i **dołożyć** brakujące sekcje.

Aktualizuję prompty pod realny stan kodu:

**Claude created `FAZA5-PULPIT-REDESIGN-PROMPTS.md`**

```markdown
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

```

**Claude shared: FAZA5-PULPIT-REDESIGN-PROMPTS.md**

_[Artifact: FAZA5-PULPIT-REDESIGN-PROMPTS]_

Zaktualizowałem prompty Fazy 5 pod realne dane z audytu. Kluczowe zmiany vs oryginalna roadmapa:

**5.2** nie tworzy nowego komponentu — **przebudowuje** istniejący `PulpitTodayCards` z 3 kart na 4 (dodając rangę). Ring SVG zostaje ale się powiększa, streak i powtórki dostają visual states (kolor zależy od wartości).

**5.4** nie jest osobną sekcją powtórek — **przebudowuje** `PulpitQuickStart` na split layout: karta powtórek (z glow gdy due > 0) + karta kontynuacji. Zero nowych danych w loaderze, wszystko już jest w `PulpitData`.

**5.3 i 5.5** wymagają nowych loaderów — to jedyne prompty z nowymi query do Supabase.

**5.7** dodałem jako finisher — header z porą dnia + ułożenie całego layoutu we właściwej kolejności po tym jak wszystkie sekcje istnieją.

Sugerowana kolejność: **5.2 → 5.4 → 5.7** najpierw (instant wow, istniejące dane), potem **5.3 → 5.5 → 5.6** (nowe loadery). Commituj po każdym, testuj wizualnie po 5.2 i 5.7.
