# KROK B po rekonesansie — wersja 2

---

## ⚡ ROZSTRZYGNIĘTE 26.08.2026 — przyczyną był region funkcji

**Diagnoza potwierdzona empirycznie. Naprawa: jeden checkbox.**

Funkcje Vercela wykonywały się w `iad1` (Washington D.C.), a baza Supabase
stoi w `eu-central-1` (Frankfurt). Ścieżka od ostatniej odpowiedzi do zapisu
insightów zawiera ~40 SEKWENCYJNYCH round-tripów do bazy — przy ~100 ms RTT
przez Atlantyk daje to kilkanaście sekund czekania na footer. Replay z KROKU A
tego nie pokazał, bo mierzył trasę Mac(EU) → Supabase(EU), czyli ~2–5 ms na hop.

**Zastosowana zmiana:** Vercel → Settings → Functions → Function Regions →
Frankfurt `fra1` (eu-central-1) zaznaczony, `iad1` ODZNACZONY, redeploy.
**Efekt:** footer pojawia się natychmiast. Problem zamknięty.

**DLACZEGO JEDEN REGION, NIE KILKA** (Pro pozwala na 5 — nie korzystaj):
funkcje nie liczą lokalnie, tylko odpytują bazę kilkadziesiąt razy w łańcuchu.
Decyduje dystans funkcja↔baza, nie funkcja↔użytkownik. Jeden hop użytkownika
do Frankfurtu jest tani; czterdzieści hopów przez ocean nie. Zaznaczenie
dwóch regionów da losowo raz szybko, raz 15 s — najgorszy wariant do debugowania.

**INWARIANT NA PRZYSZŁOŚĆ:** region funkcji MUSI równać się regionowi bazy.
Przy migracji projektu, nowym projekcie Vercela lub zmianie regionu Supabase —
sprawdzić to jako pierwsze. Domyślny region Vercela to `iad1`, więc każdy nowy
projekt startuje z tym błędem.

**Co z resztą tego pliku:** B0 (pomiar) jest już bezprzedmiotowy. B2 (RPC,
zrównoleglanie awaitów) schodzi do priorytetu niskiego — problem zniknął bez
tego, a każda z tych zmian to ryzyko dla definicji metryk. **B1b i B1c warto
zrobić mimo wszystko** (patrz niżej): polling ma twardy sufit 8 s, więc gdy
baza kiedykolwiek zwolni pod obciążeniem, footer znowu zacznie pokazywać
timeout zamiast danych — region to naprawił dziś, nie zabezpieczył na jutro.

---

**Ten plik zastępuje KROK B z `PROMPT-CURSOR-REDESIGN-PODSUMOWANIA.md`.**
Rekonesans (KROK A) unieważnił jego założenia: pierwszy paint jest
natychmiastowy, LLM-a nie ma, N+1 pytań nie ma, warstwy klient/async/tło
w dużej mierze JUŻ istnieją. Problem to nie architektura ekranu, tylko
**czas do footera z wskazówkami** — i ten czas nie został jeszcze zmierzony
tam, gdzie powstaje: na platformie.

Nowa definicja celu: **footer insightów widoczny < 3 s (p50) / < 5 s (p95)
od ostatniej odpowiedzi, mierzone na produkcji.** Pierwszego paintu nie
ruszamy — jest dobry.

Kolejność: B0 (pomiar na platformie) → B1 (konfiguracja i polling) →
B2 (łańcuchy awaitów i RPC) → B3 (kontrola). B0 ma bramkę.

---

## KROK B0 — pomiar tam, gdzie boli [BRAMKA]

```
Zadanie: zmierz na PLATFORMIE to, czego replay z Maca nie mógł pokazać.
Rekonesans zmierzył odczyty Mac(EU) → Supabase(eu-central-1) = 2,4–3,1 s.
Użytkownik czeka ~15 s. Różnica siedzi w jednym z czterech miejsc i chcę
wiedzieć w którym, zanim cokolwiek przebudujemy.

1. TOPOLOGIA — sprawdź konfigurację, zero kodu:
   a) W jakim regionie wykonują się funkcje/server actions na Vercelu?
      (vercel.json / ustawienia projektu / nagłówek x-vercel-id z realnego
      requestu — on zawiera kod regionu). Supabase jest w eu-central-1.
      Jeśli funkcje są w iad1 (domyślny), KAŻDY z ~40 sekwencyjnych
      round-tripów do bazy kosztuje ~90–110 ms zamiast ~2–5 ms.
      Sama ta różnica wyjaśnia całe 15 sekund. To jest hipoteza nr 1.
   b) Runtime: node czy edge? Fluid compute włączony?
   c) Czy `after()` na obecnym planie/konfiguracji na pewno wykonuje się
      PO odpowiedzi, czy degraduje do wykonania w request-scope?
      Nie odpowiadaj spec-em Next 16 — pokaż w logach produkcyjnych
      timestamp zakończenia HTTP completeSession vs timestamp pierwszego
      zapytania z after(). Rekonesans sam to oflagował jako niezmierzone.

2. INSTRUMENTACJA — dodaj logi czasu (console.time albo jeden helper
   logSpan(nazwa, ms)), commit osobny, do zdjęcia po pomiarze:
   - submitAnswer (ostatni): total + suma awaitów
   - completeSession: total HTTP (od wejścia do return)
   - after(): od startu do UPDATE session_insights
   - polling: timestamp setInstantSummary → timestamp otrzymania insightów
   Loguj też liczbę prób pollingu i czy trafił timeout (20 × 400 ms = 8 s).

3. Odpal 3 realne sesje 10-pytaniowe przez przeglądarkę na deploymencie
   (preview z produkcyjną bazą albo produkcja — powiedz, którego użyłeś)
   i wklej tabelę: sesja | region | submitAnswer ms | completeSession ms |
   after() ms | polling: próby/timeout | czas do footera łącznie.
   Jedna z sesji ma być pierwszą po >15 min ciszy — chcę zobaczyć cold start
   osobno, nie uśredniony.

NIC nie optymalizuj. Jeden commit z logami, tabela, koniec.
```

> **[BRAMKA]** Po tabeli decyduję, co z B1/B2 wchodzi. Jeśli pomiar pokaże
> region mismatch — B1a robimy NATYCHMIAST i mierzymy jeszcze raz, zanim
> w ogóle dotkniemy kodu z B2. Możliwe, że po samym B1 problem znika
> i B2 robimy w wersji minimalnej albo wcale.

---

## KROK B1 — konfiguracja i polling (tanie, odwracalne)

```
Zadanie: trzy poprawki, które nie dotykają logiki domenowej.

=== B1a. REGION ===
Jeśli B0 potwierdził mismatch: przypnij funkcje do regionu Supabase
(fra1 — Frankfurt, tam gdzie eu-central-1). W Next: export const
preferredRegion na odpowiednich route'ach/actions albo globalnie
w vercel.json. Pokaż diff konfiguracji i wynik ponownego pomiaru B0.3
po deployu. UWAGA: jeśli macie użytkowników poza EU, napisz mi to
w PR — decyzja o regionie to trade-off, chcę go podjąć świadomie,
ale baza i tak jest w EU, więc funkcje przy bazie to prawie na pewno
poprawny kierunek.

=== B1b. POLLING → coś, co nie strzela w sufit ===
Dziś: 400 ms × 20 prób = twardy sufit 8 s. Jeśli after() trwa 9 s,
użytkownik ZAWSZE dostaje timeout, choć dane pojawiają się sekundę później.
Zmień na: pierwsze próby co 300 ms przez 3 s, potem co 1000 ms, łącznie
do 30 s. Po wyczerpaniu — nie pusty footer, tylko przycisk "Odśwież
wskazówki" robiący jeszcze jedną próbę. Rozważ też (jedno zdanie w PR,
czy się da bez przebudowy): Supabase Realtime na session_insights zamiast
pollingu — subskrypcja na UPDATE tego jednego wiersza. Jeśli tak,
polling zostaje jako fallback.

=== B1c. WCZEŚNIEJSZY ZAPIS INSIGHTÓW ===
UPDATE session_insights jest dziś na SAMYM KOŃCU łańcucha after() —
polling czeka na mastery + readiness + percentyl, choć część wskazówek
(generateSessionInsights to czysty CPU na danych sesji) jest gotowa
dużo wcześniej. Podziel zapis na dwa:
  1) natychmiast po generateSessionInsights: zapisz wskazówki sesyjne
     (kalibracja, focus, leeche) — footer ma co pokazać po ~1 RT,
  2) po readiness: dopisz gotowość/deltę/percentyl UPDATE-em tego samego
     wiersza.
Footer renderuje to, co już jest, i doładowuje resztę — skeleton tylko
na brakujących polach, layout nie skacze. Jeśli klient dziś traktuje
insighty jako wszystko-albo-nic, popraw typ na pola opcjonalne.

CZEGO NIE ROBISZ: nie zmieniasz treści wskazówek, definicji readiness
ani niczego w mastery. Przesuwamy zapisy w czasie, nie wyniki.
```

---

## KROK B2 — łańcuchy awaitów i tłuste zapytania

```
Zadanie: skróć łańcuch sekwencyjnych round-tripów. Wchodzi w grę TYLKO to,
co B0 pokazał jako istotne — nie rób wszystkiego "bo było w promptcie".
Kolejność wg zmierzonego kosztu.

=== B2a. completeSession przed odpowiedzią: ~10 RT → 1–2 RT ===
Blok completeSession.ts:38–221 to sekwencja: session → access → Promise.all
(count/answers/profile) → UPDATE-y → buildSessionSummary (który CZYTA
study_sessions DRUGI RAZ i robi własne Promise.all). Zbij odczyty w jedną
funkcję SQL (RPC complete_session_reads albo widok) zwracającą jednym
strzałem: sesję, dostęp, odpowiedzi, profil, previousAccuracy, pytania
z pojęciami. UPDATE-y (session, profile XP/streak) — drugi strzał,
też może być jeden RPC. buildSessionSummary przestaje czytać bazę
samodzielnie — dostaje dane w argumencie. Sygnatury publiczne bez zmian.

=== B2b. recalculateTopicMastery: dwie znane szpile ===
1) session_answers 7 dni z .in(session_id, [446 UUID]) = 396 ms przez
   PostgREST vs 136 ms w Postgresie. Przenieś do RPC z JOIN-em:
   session_answers ⋈ study_sessions WHERE user_id = $1
   AND completed_at > now() - interval '7 days' — bez tablicy UUID
   w URL-u. Sprawdź przy okazji (jedno zdanie w PR), czy session_answers
   ma user_id — jeśli ma, JOIN w ogóle zbędny.
2) Pobieranie WSZYSTKICH study_sessions.id usera (rekonesans: 101/446 id)
   tylko po to, żeby budować te IN-y — po przejściu na RPC z JOIN-em
   ten SELECT znika. Usuń go.
Definicje mastery zostają co do bita — patrz test w B3.

=== B2c. readiness: wszystkie completed_at → jeden agregat ===
completeSessionPostAntares.ts:359–363 ściąga wszystkie completed_at
usera, żeby policzyć daysActive. Zamień na SELECT count(DISTINCT
date_trunc('day', completed_at)) — jedna liczba zamiast tysięcy wierszy
rosnących z każdym dniem używania apki. To samo sprawdź dla
questions_answered_total.

=== B2d. submitAnswer: 13 sekwencyjnych awaitów ===
Ścieżka z rekonesansu ma wyraźne grupy niezależnych odczytów
(study_sessions / access / questions / poprzednie odpowiedzi / UQP) —
zrównoleglij w Promise.all to, co od siebie nie zależy. Zapisy (INSERT
odpowiedzi → FSRS RPC → finalize) zostają sekwencyjne, jeśli kolejność
ma znaczenie — ustal to i napisz w PR, nie zgaduj. To dotyczy KAŻDEGO
pytania w sesji, nie tylko ostatniego — zysk × 10.

=== B2e. getTranslations/getUser na każdej akcji ===
Zmierz (jest w logach z B0), ile kosztują. Jeśli >50 ms na akcję —
sprawdź, czy createClient+getUser da się wywołać raz i przekazywać;
jeśli to architektura server actions wymusza per-call, odpuść i napisz
dlaczego. Nie przebudowuj auth dla 20 ms.

CZEGO NIE RUSZASZ: definicje mastery_score, readiness, FSRS, ANTARES,
treści wskazówek, revalidatePath (zmierzony koszt najpierw — jeśli drogi,
zgłoś, zdecydujemy osobno).
```

---

## KROK B3 — kontrola

```
Zadanie kontrolne. Wyniki, nie opisy.

1. Powtórz pomiar B0.3 (3 sesje, w tym jedna po cold starcie) na wersji
   po zmianach. Tabela przed/po obok siebie. Cel: footer < 3 s p50,
   < 5 s p95, cold start < 8 s.
2. Test zgodności co do bita: dla testowego usera z realną historią —
   mastery_score, avg_retrievability, weakness_rank wszystkich tematów
   oraz exam_readiness_score liczone starą i nową ścieżką na TYCH SAMYCH
   danych. Zero różnic. Zapytaniem, nie deklaracją.
3. XP i streak po sesji: identyczne wartości przed/po zmianie.
4. Wyjątek rzucony w after() → podsumowanie i footer degradują się
   z wdziękiem: wskazówki sesyjne z B1c są (zapisane przed wyjątkiem?
   pokaż), przycisk "Odśwież" działa, ekran się nie wywala.
5. Polling: zasymuluj after() trwający 12 s (sleep w dev) — footer
   dostaje dane po ~12 s zamiast wiecznego timeoutu po 8 s.
6. Logi czasu z B0: zdjęte albo za flagą DEBUG — nie zostawiamy
   console.time na produkcji.
7. Sesja KNNP i OSCE: przechodzi, wyniki bez zmian.
```

---

## Prompt awaryjny — "szybciej, ale inaczej"

```
Stop. Porównaj mastery_score, weakness_rank, exam_readiness_score, XP
i streak testowego użytkownika przed i po Twojej zmianie, przy identycznej
historii. Jakakolwiek różnica = zmieniłeś definicję, nie wydajność.
Wypisz którą i cofnij. Optymalizacja zmienia wyłącznie CZAS, nigdy WYNIK.
```

---

## Notatka do KROKU C (redesign)

KROK C z pierwotnego pliku zostaje w mocy z jedną korektą: sekcja
o "warstwach" jest już w dużej mierze zaimplementowana (instant summary
z pamięci klienta + polling insightów), więc KROK C buduje na istniejącym
mechanizmie — wariant micro/weak/good, hierarchia CTA, podział pojęć,
lista pytań, delta gotowości. Do tego dochodzi jedno: footer wskazówek
po B1c renderuje się progresywnie (najpierw wskazówki sesyjne, potem
gotowość) — zaprojektuj skeleton tych dwóch pól tak, żeby layout nie
skakał.
