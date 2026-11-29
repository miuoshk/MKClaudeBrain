# 05 — Prompty zmian produktowych (po UFO 3.0)

Zmiany, które wpływają na to, **jak** platforma uczy, a nie tylko jak wygląda.
Każda ma: decyzję do podjęcia przez Ciebie, prompt do Cursora, metrykę i próg
sukcesu. Kolejność według wpływu na naukę i kosztu.

Korekta do mojego wcześniejszego audytu: pewność **jest** zbierana jawnie
(belka „Nie wiem / Trochę wiem / Na pewno” przed werdyktem, KROK 8, działa na
prod: 44,6k wpisów / 7 dni). „Błąd przy wysokiej pewności” w sesji 18-sekundowej
pochodził z kliknięć „Na pewno”, nie z czasu odpowiedzi. Propozycja „Wiem /
Strzelam” odpada — jest lepsza wersja. Zostaje to, co poniżej.

Stan wyjściowy (prod, 06.10): `adaptive-feedback-v1`, `memory-v2-rollout`,
`daily-plan-v1` — wszystkie `active=false`, 0%. `question_concepts`: 20 703
powiązań. Transfer pojęcia w trakcie sesji istnieje (`antares/conceptTransfer.ts`),
ale tylko w wariancie remedial eksperymentu, czyli dziś u nikogo.

| # | Zmiana | Koszt | Wpływ | Zależy od |
|---|---|---|---|---|
| P1 | „Utrwal” podaje bliźniaka zamiast tego samego pytania | M | wysoki | — |
| P2 | Macierz widoczności 3.0 (dawkowanie wyjaśnień) jako eksperyment 5% | S | wysoki | 03/U3, U5, wsad v3 |
| P3 | Sesja hiperkorekcji „Pewne, a błędne” | M | wysoki | — |
| P4 | Decyzja: trafienie bez pewności = Again? → **nie** (dane niżej) | — | — | — |
| P5 | Zgłoszenie błędu przypięte do bloku UFO | M | wysoki (jakość treści) | 03/U3 |
| P6 | Zasady jako fiszki | M | średni | wsad v3 |
| P7 | Pętla pivot ↔ klikalność w adminie | S | średni (jakość treści) | wsad v3 |
| P8 | Tempo bez czytania — sygnał i telemetria | S | niski/średni | — |
| P9 | Legenda „Jak czytać wyjaśnienia” | S | niski | 03/U3 |

---

## P1 — „Utrwal” z bliźniakami

**Problem.** `retryWrongStorage.ts` zapisuje ID błędnych pytań i „Utrwal”
podaje dokładnie te same pytania. Przy drugim podejściu (minuty po pierwszym)
user pamięta wyjaśnienie i układ opcji, a nie wiedzę — sprawdza rozpoznawanie
odpowiedzi.

Dane z prod (45 dni, odpowiedzi z oceną pewności): po błędzie to samo pytanie
zadane **w ciągu godziny** jest trafiane w 84–88%, a zadane **po ≥ 12 godzinach**
w 61–63%. Te ~23 p.p. różnicy to w dużej części pamięć odpowiedzi, nie wiedza.
„Utrwal” dziś mierzy głównie to pierwsze.

**Decyzja do podjęcia:** proporcja bliźniak / to samo pytanie. Propozycja:
bliźniak, jeśli istnieje i nie był widziany przez 14 dni; inaczej to samo
pytanie (z przetasowanymi opcjami, jak dziś).

```
Zadanie: przycisk „Utrwal N błędne pytania” w podsumowaniu startuje sesję,
w której każde błędne pytanie jest zastąpione pytaniem-bliźniakiem z tym samym
pojęciem, gdy taki istnieje.

1. Serwer, nie klient: nowy endpoint/akcja startRetrySession(sessionId) w
   features/session/server/ — bierze błędne odpowiedzi z session_answers tej
   sesji (właściciel = user, sprawdzenie dostępu jak w startSession), dla
   każdego question_id szuka bliźniaka (session_answers nie ma user_id —
   łącz przez study_sessions.user_id):
   - wspólny concept_id w question_concepts (relation = 'primary' przed
     innymi, wyższy weight pierwszy),
   - is_active, ten sam track/rok co sesja, dostępny dla usera,
   - nie widziany przez usera przez 14 dni (session_answers),
   - nie jest już w tej sesji retry.
   Brak bliźniaka → to samo pytanie.
   Logikę wyboru wydziel do features/session/lib/retryTwinPicker.ts (czysta
   funkcja, testowalna) i użyj tej samej sharesConcept co
   antares/conceptTransfer.ts (przenieś ją do lib wspólnego, nie kopiuj).
2. Klient: SummaryActions → wywołuje startRetrySession zamiast
   persistRetryWrongIds; sessionStorage retry zostaje tylko jako fallback,
   gdy serwer zwróci błąd.
3. W sesji retry nad trzonem bliźniaka mała etykieta „To samo pojęcie,
   inne pytanie” (13 px, text-secondary, ikona Repeat2). Dla tego samego
   pytania bez etykiety.
4. Telemetria: session_answers.retry_kind ('twin' | 'same' | null) —
   migracja up/down.
5. Testy: retryTwinPicker.spec.ts — brak pojęć, jedno pojęcie wiele
   kandydatów, kandydat widziany 3 dni temu, kandydat nieaktywny, dwa błędne
   pytania z tym samym bliźniakiem (drugie dostaje inne albo same).

W PR: SQL pokazujący, ile błędnych pytań z ostatnich 7 dni miałoby bliźniaka
(odsetek pokrycia per przedmiot).
```

**Metryka:** trafność przy następnej powtórce FSRS tego samego pojęcia
(pytanie oryginalne, po ≥ 3 dniach): retry_kind = twin vs same. Próg: twin
≥ same; jeśli twin gorszy o > 3 p.p. po 2 tygodniach — wracamy do same.

---

## P2 — macierz widoczności 3.0 jako eksperyment

**Problem.** Dziś po poprawnej i pewnej odpowiedzi rozwija się pełne
wyjaśnienie — strata czasu przy pytaniach, które ktoś zna. Po błędzie część
ważnych bloków bywa pod zwiniętą listą.

**Decyzja:** włączamy `adaptive-feedback-v1` na 5% (D10 z protokołu, nigdy nie
uruchomione), ale z macierzą 3.0 (`02-STANDARD`, sekcja 5.2) zamiast starej
logiki wariantów. Treatment tylko dla pytań z blokami v3 (guardrail hasBlocks).

```
Zadanie: macierz widoczności UFO 3.0 jako wariant treatment eksperymentu
adaptive-feedback-v1.

1. features/shared/lib/ufo/visibility.ts (z 03/U3): dodaj tryb 'ufo3' =
   tabela z docs/UFO-3.0.md sekcja 5.2. Control = dzisiejsze zachowanie.
   resolveUfoVisibility dostaje variantKey z eksperymentu.
2. Guardrail (istnieje, KROK 10.2): treatment tylko gdy blocks.version = 3.
   Dla v2 i legacy zawsze control. feedback_variant w session_answers =
   'ufo3' dla treatment.
3. Przycisk „Pokaż wyjaśnienie” przy zwiniętym (poprawna + Na pewno):
   jeden wiersz 44 px, liczy się jako feedback_expand {section: 'full'}.
4. Eventy feedback_shown / feedback_expand: STAN 09.09 mówi, że na prod
   = 0 (KROK 9.1 nie emituje). Napraw najpierw — bez nich eksperyment nie
   ma metryk. Dowód: SELECT count(*) z learning_events po 1 dniu na
   stagingu.
5. Rollout: dopiero po wsadzie v3 ≥ 500 pytań żywych:
   node scripts/set-learning-experiment-rollout.mjs --experiment
   adaptive-feedback-v1 --percent 5 (sprawdź składnię w skrypcie).

Testy: visibility.spec — pełna tabela; guardrail — v2 zawsze control.
```

**Metryki** (docs/UFO-METRYKI.sql, rozszerz o wariant 'ufo3'):
(a) trafność przy następnej powtórce, (b) delta stability, (c) ponowny wybór
tego samego dystraktora, (d) feedback_expand rate, (e) mediana dwell.
Próg na 25%: (a) i (c) nie gorsze niż control o > 2 p.p., dwell przy
poprawnych pewnych spada ≥ 30%.

---

## P3 — sesja hiperkorekcji „Pewne, a błędne”

**Problem.** Błędy z wysoką pewnością są najlepiej zapamiętywane po korekcie
(efekt hiperkorekcji), ale tylko jeśli wracają szybko. Dziś trafiają do
zwykłej kolejki FSRS jako Again, wymieszane z resztą.

```
Zadanie: krótka sesja z pytań, na które user odpowiedział błędnie z pewnością
„Na pewno” w ostatnich 14 dniach i jeszcze nie odpowiedział na nie poprawnie.

1. Serwer: loadHypercorrectionQueue(userId) — session_answers (user przez
   join study_sessions) where
   is_correct = false and confidence = 'na_pewno' and answered_at > now() -
   14 days, bez późniejszej poprawnej odpowiedzi na to pytanie (albo na
   bliźniaka z P1 — jeśli P1 weszło). Max 10, najstarsze pierwsze.
   Pytania ukryte dla przedmiotu (isExplanationHiddenForSubject) — pomiń.
2. Nowy tryb sesji 'hiperkorekcja' (sessionModeLabel.ts, typy). Zwykły
   przepływ: wybór → pewność → werdykt → panel. FSRS jak w inteligentnej.
3. Wejścia: (a) karta na pulpicie „Pewne, a błędne: N” gdy N ≥ 3; (b) w
   podsumowaniu sesji, gdy w tej sesji był ≥ 1 błąd z „Na pewno” —
   secondary CTA „Wróć do pewnych błędów (N)” obok „Utrwal”.
4. Copy neutralne: tytuł trybu „Pewne, a błędne”, opis „Pytania, w których
   pewność rozminęła się z odpowiedzią. Najszybciej się z nich uczysz.”
   (zweryfikuj w pl.json — bez form rodzajowych).
5. Telemetria: study_sessions.mode = 'hiperkorekcja'.
```

**Metryka:** trafność przy następnej odpowiedzi po ≥ 12 h na pytania
z kolejki vs błędy „Na pewno” bez tej sesji. Baseline z P4: 61,8%. Próg:
≥ +5 p.p. po 3 tygodniach; poniżej — wyłączamy tryb.

---

## P4 — decyzja: trafienie bez pewności = Again?

Dziś `confidenceToRating`: poprawnie + „Nie wiem” → **Hard** (karta rośnie,
tylko wolniej), „Trochę wiem” → Good, „Na pewno” → Easy, każdy błąd → Again.
STANDARD 1.0 (7.1) zakładał Again dla trafienia bez pewności („trafiony strzał
≠ wiedza”). To zmiana FSRS — Cursor ma zakaz ruszania jej bez Twojej decyzji.

**Dane z prod (06.10, 45 dni, następna odpowiedź na to samo pytanie po ≥ 12 h):**

| Pierwsza odpowiedź | n | Trafność następnej |
|---|---|---|
| błąd + „Na pewno” | 2 765 | 61,8% |
| błąd + „Trochę wiem” | 2 904 | 63,1% |
| błąd + „Nie wiem” | 9 666 | 61,0% |
| poprawnie + „Nie wiem” | 5 430 | **78,5%** |
| poprawnie + „Trochę wiem” | 16 194 | 79,4% |
| poprawnie + „Na pewno” | 53 670 | 85,5% |

**Rekomendacja: zostaje Hard.** Trafienie bez pewności zachowuje się prawie jak
„Trochę wiem” (−0,9 p.p.), a nie jak błąd (+17 p.p. nad błędami). Again
cofałby kartę, która w 78% przypadków jest potem trafiana. Za to „Trochę wiem”
i „Nie wiem” przy poprawnej dają niemal ten sam wynik, a dostają różne oceny
(Good vs Hard) — to kandydat do kalibracji w memory-v2, nie teraz.

Dwie obserwacje uboczne:
- **Błąd z „Na pewno” nie wraca lepiej niż inne błędy** (61,8% vs 61,0–63,1%).
  Efektu hiperkorekcji w danych na razie nie widać — to jest baseline dla P3:
  sesja hiperkorekcji ma sens tylko, jeśli podniesie ten wynik.
- Komunikat w sesji zostaje: „Trafione bez pewności — pytanie wróci szybciej
  niż przy pewnej odpowiedzi.” (Hard < Easy, prawda).

Zapytanie do powtórzenia za miesiąc (zmień okno i próg odstępu):

```sql
with a as (
  select s.user_id, sa.question_id, sa.is_correct, sa.confidence, sa.answered_at,
         lead(sa.is_correct) over (partition by s.user_id, sa.question_id order by sa.answered_at) as next_correct,
         lead(sa.answered_at) over (partition by s.user_id, sa.question_id order by sa.answered_at) as next_at
  from session_answers sa join study_sessions s on s.id = sa.session_id
  where sa.answered_at > now() - interval '45 days' and sa.confidence is not null
)
select confidence, is_correct,
       count(*) filter (where next_at - answered_at >= interval '12 hours') as n_next_12h,
       round(avg(next_correct::int) filter (where next_at - answered_at >= interval '12 hours'), 3) as p_next_12h,
       count(*) filter (where next_at - answered_at < interval '1 hour') as n_next_1h,
       round(avg(next_correct::int) filter (where next_at - answered_at < interval '1 hour'), 3) as p_next_1h
from a group by 1, 2 order by 2, 1;
```

---

## P5 — zgłoszenie błędu przypięte do bloku UFO

**Problem.** Zgłoszenia są ogólne („błąd w pytaniu”), a ten audyt znalazł
błędy w konkretnych blokach (komentarz do opcji E, Zasada, stwierdzenie 3).
Bez wskazania bloku każda poprawka zaczyna się od szukania.

```
Zadanie: ReportErrorDialog pyta, GDZIE jest błąd, i zapisuje to strukturalnie.

1. Pierwszy krok dialogu: wybór miejsca (radio, jedno kliknięcie):
   Treść pytania · Klucz odpowiedzi · Zasada · Wyjaśnienie · Komentarz do
   opcji [lista liter ekranowych] · Co łatwo pomylić · Kontrast · Inne.
   Drugi krok: opis (opcjonalny przy „Klucz”, wymagany przy „Inne”).
2. error_reports: kolumny block ('stem' | 'key' | 'takeaway' |
   'correctReason' | 'distractor' | 'trap' | 'contrast' | 'statement' |
   'other'), block_ref (id opcji z bazy albo id stwierdzenia — NIE litera
   ekranowa; mapuj przez useSessionOptionOrder). Migracja up/down.
3. Wejście kontekstowe: długie przytrzymanie / prawy klik na sekcji panelu
   → „Zgłoś błąd w tym miejscu” z wypełnionym block. Ikona flagi w rzędzie
   akcji jak dziś.
4. Admin: lista zgłoszeń z filtrem po block, sortowanie po liczbie zgłoszeń
   na pytanie; podgląd pytania otwiera edytor UFO (03/U6) na wskazanym
   polu.
5. Powiadomienie dla zgłaszającego po poprawce (loadReportNotifications —
   istnieje), neutralnie rodzajowo: „Poprawiono: {blok} w zgłoszonym
   pytaniu. Dzięki za zgłoszenie.”
```

**Metryka:** mediana czasu od zgłoszenia do poprawki; odsetek zgłoszeń
z block ≠ other. Próg: ≥ 70% zgłoszeń z konkretnym blokiem.

---

## P6 — Zasady jako fiszki

**Pomysł.** Zasada w 3.0 jest projektowana jako fiszka (≤ 140 znaków, wzór
`A → B`). To gotowa talia powtórek, która kosztuje sekundy, a nie minutę na
pytanie.

```
Zadanie: tryb „Zasady” — szybkie powtórki z Zasad pytań, które user już
widział.

1. Źródło: takeaway z bloków v3 pytań z session_answers usera (ostatnie
   60 dni), priorytet: błędne > trafione bez pewności > reszta.
2. Karta: przód = część przed „→” (albo pierwsza połowa zdania, jeśli brak
   strzałki — wtedy karta tylko w trybie „przeczytaj”), tył = całość. Tap
   = odwróć, potem „Wiem / Nie wiem” (2 przyciski, 44 px).
3. Nie wpływa na FSRS pytań (osobny prosty harmonogram Leitnera w
   localStorage albo tabela takeaway_reviews — wybierz i uzasadnij).
4. Wejście: podsumowanie sesji → „Zasady z tej sesji (N)” jako link tekstowy;
   pulpit → karta tygodniowa.
5. Typografia: DM Serif Display 22 px na karcie, wyśrodkowane, max 28ch.
```

**Metryka:** odsetek userów, którzy przejrzeli ≥ 1 talię w tygodniu;
korelacja z trafnością przy następnej powtórce pytań, których Zasady
powtórzyli. Bez progu twardego — to eksperyment jakościowy na 2 tygodnie.

---

## P7 — pętla pivot ↔ klikalność w adminie

```
Zadanie: widok admina „Jakość wyjaśnień” — gdzie treść nie trafia w błąd
studentów.

1. Tabela pytań v3 z ≥ 50 pierwszymi próbami (distractor_stats_90d.
   n_first_total), kolumny: id, temat, pivot.option, najczęściej klikany
   dystraktor (pct_of_wrong_first), zgodność (✓/✕), martwe dystraktory
   (< 3% pierwszych prób), liczba zgłoszeń (P5).
2. Filtry: tylko niezgodne pivot, tylko z martwymi dystraktorami.
3. Eksport CSV dla fabryki (te same kolumny) — wejście do strumienia
   przepisań (README fabryki, sekcja 6).
4. SQL z README fabryki jako widok public.ufo_pivot_mismatch (SELECT tylko
   dla service_role i admina; anon/authenticated bez dostępu).
```

---

## P8 — tempo bez czytania

**Obserwacja.** Sesja z zatok: 5 pytań w 18 s (≈ 4 s na pytanie, 1 s na
niektóre), wszystkie z pewnością. Przy takim tempie odpowiedzi nie mówią nic
o wiedzy, a zapisują się do FSRS i gotowości. To też wzorzec scrapowania
(PLAN-ZABEZPIECZENIE, etap 3).

```
Zadanie: wykrywać serie odpowiedzi szybszych, niż da się przeczytać pytanie.

1. features/session/lib/readingFloor.ts: minimalny czas czytania =
   (słowa trzonu + opcji) / 6 słów na sekundę, min 2 s. Porównuj
   z session_answers.time_spent_seconds (już jest). Odpowiedź poniżej
   progu = flag too_fast (kolumna session_answers.too_fast boolean,
   migracja).
2. Tydzień telemetrii BEZ komunikatu. Belkę (3 kolejne too_fast → cicha
   belka nad pytaniem, bez blokowania) włączamy razem z pkt 3 i dopiero
   wtedy z tekstem „Tempo poniżej czasu czytania — te odpowiedzi nie liczą
   się do gotowości do egzaminu.” Tekst nie może obiecywać czegoś, czego
   kod jeszcze nie robi (standard 3.0, zasada 1.8).
3. Odpowiedzi too_fast: FSRS jak dziś (nie zmieniamy harmonogramu), ale
   wyłączone z examReadiness i z distractor_stats (zanieczyszczają
   klikalność dystraktorów, na której stoi P7).
4. Admin: liczba too_fast per user / 24 h → wejście do limitu tempa
   z planu zabezpieczeń.
```

**Decyzja do podjęcia:** czy pkt 3 (wyłączenie z gotowości) wchodzi od razu,
czy po tygodniu samej telemetrii. Propozycja: tydzień telemetrii, potem
decyzja na danych (jaki odsetek odpowiedzi to too_fast).

---

## P9 — legenda „Jak czytać wyjaśnienia”

```
Zadanie: jednorazowa legenda przy pierwszym panelu z blokami v3 (KROK 10.4
protokołu, nie wszedł).

1. Mała ikona „?” (CircleHelp, 18 px) przy etykiecie „Zasada”; przy
   pierwszym panelu v3 u usera — dymek otwarty automatycznie raz
   (flaga w profiles.preferences albo localStorage z try/catch).
2. Treść (pl.json, neutralnie):
   „Zasada — jedna rzecz do zapamiętania. Twój wybór — w którym miejscu
   wybrana odpowiedź mija się z prawdą. Wyjaśnienie — dlaczego tak jest. Co
   łatwo pomylić — reguła na kolejne pytania z tematu. Pozostałe odpowiedzi —
   komentarze do reszty opcji, do rozwinięcia.”
3. Zamknięcie: tap poza, Esc, przycisk „Jasne”. Fokus wraca do „Dalej”.
```

---

## Kolejność wdrożenia i bramki

1. **P4** — rozstrzygnięte danymi: bez zmian w FSRS.
2. **P1** — największy zysk przy najmniejszym ryzyku; nie zależy od wsadu.
3. **P5** — zanim pójdzie duży wsad v3, żeby zgłoszenia od razu trafiały
   w bloki.
4. **P2** — po wsadzie v3 ≥ 500 żywych pytań i naprawionych eventach.
5. **P3, P8** — równolegle.
6. **P6, P7, P9** — po tygodniu danych z P2.

Każdy krok produktowy: PR z testami, migracje na `ufo-staging` najpierw,
po tygodniu na 5% — wyniki z `UFO-METRYKI.sql` wklejone do
`claude/STAN-UFO-<data>.md` w projekcie.
