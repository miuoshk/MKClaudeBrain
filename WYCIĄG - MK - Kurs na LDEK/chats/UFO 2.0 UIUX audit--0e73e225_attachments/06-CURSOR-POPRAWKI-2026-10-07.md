# 06 — Poprawki po teście 07.10 (iPhone, iPad, Mac)

Stan: `main` @ `8090439` (07.10 13:36). Wdrożone K1–K11 z pliku 01. Kroków U (03) jeszcze nie ma.
Kolejność: **H0 dziś, bez czekania na resztę** → H1–H4 jednym PR-em → H5.

---

## H0 — HOTFIX: sesje nie zamykają się od 5 września

**Dowód (prod):**
- Ostatni PATCH `study_sessions` w `completeSession` zwraca **400** przy każdej sesji (edge logs z 07.10, 12:12–12:17 UTC: 4 sesje, 4 × 400).
- `session_answers.feedback_dwell_seconds` jest typu `real`. Od 05.09 17:20 (KROK 9.2: dwell dla wszystkich) ma ułamki — 188 036 wierszy.
- `completeSession.ts:191` liczy `sumDur = Σ(time_spent_seconds + feedback_dwell_seconds)`, czyli liczbę ułamkową. Potem `:232` wysyła ją do `study_sessions.duration_seconds`, które jest `integer` → PostgREST 400 → `return { ok: false }`. Błąd ginie po cichu w `scheduleServerSessionComplete` (`.catch(console.error)`, `comp.ok` nie jest sprawdzane).
- Odsetek zamkniętych sesji: 04.09 87%, 05.09 89%, **06.09 8%**, potem 0–3% dziennie.
- Od 05.09 nie zamknęło się **5 219** w pełni odpowiedzianych sesji, u **161** użytkowników.
- Skutki: XP, streak i `last_active_date` nie zapisują się w profilu. `session_insights`, gotowość i percentyl nie liczą się wcale (stąd pusta pigułka obok XP). `session_end` też nie trafia do learning_events.

```
HOTFIX, osobny PR, priorytet przed wszystkim innym.

1. features/session/api/completeSession.ts: duration_seconds musi być liczbą
   całkowitą. sumDur = Math.round(Σ(time_spent_seconds ?? 0) +
   Σ(feedback_dwell_seconds ?? 0)) || Math.round(durationSecondsFallback) || 0.
   To samo sprawdź dla każdej innej kolumny integer w tym update i w update
   profiles (xp, current_streak, longest_streak) — rg po typach w
   information_schema, nie zgaduj.
2. Błąd zamknięcia nie może ginąć po cichu:
   - scheduleServerSessionComplete: gdy comp.ok === false → console.error
     z message + jeden retry po 2 s; po drugim błędzie wyślij event
     'session_complete_failed' (istniejąca ścieżka learning_events,
     service_role) z message i sessionId.
   - completeSession: przy upSessRes.error loguj też upSessRes.error.code
     i .details.
3. Test jednostkowy: completeSession z odpowiedziami o dwell 2,37 i 4,81 →
   payload update ma duration_seconds jako integer. Test na typ: wyciągnij
   budowanie payloadu do czystej funkcji buildSessionCloseUpdate() i testuj ją.
4. Dowód po deployu: SELECT count(*) filter (where is_completed) / count(*)
   z study_sessions z ostatniej godziny (sesje z ≥ 1 odpowiedzią) — ma wrócić
   do ~85–90%. Edge logs: PATCH study_sessions 204, nie 400.
```

**Backfill — Twoja decyzja przed uruchomieniem.** Dostępne opcje:
- **Sesje (polecam):** dla 5 219 sesji ustawić `is_completed`, `completed_at` (= ostatnia odpowiedź), `duration_seconds`, `accuracy` i `xp_earned` (tą samą funkcją `computeSessionXp`). Dzięki temu statystyki i historia są spójne.
- **XP w profilach:** dopisać sumę `xp_earned` z backfillu, około 30–50 XP na sesję. Ludzie zobaczą skok XP. Uczciwie, bo to zarobili.
- **Streak:** **nie** odtwarzać wstecz. Logika streaka jest dzienna i przyrostowa, a rekonstrukcja dałaby dziwne serie. Ewentualnie jednorazowy komunikat w aplikacji.
- **Insighty i gotowość:** nie liczyć wstecz dla 5 tys. sesji. Przeliczą się przy następnej zamkniętej sesji.

```
Backfill (osobny PR, skrypt w scripts/, najpierw --dry-run na ufo-staging,
potem prod partiami po 500, raport przed/po):
scripts/backfill-session-completion.mjs [--apply] [--with-profile-xp]
- wybór: study_sessions, started_at >= '2026-09-05 15:00+00', is_completed =
  false, liczba session_answers >= total_questions > 0;
- per sesja: completed_at = max(answered_at), duration_seconds =
  round(Σ time_spent + Σ dwell), accuracy = correct/answered, xp_earned =
  computeSessionXp (import z kodu aplikacji, nie kopiuj wzoru);
- --with-profile-xp: profiles.xp += Σ xp_earned per user (service_role,
  w jednej transakcji per user); streak i last_active_date BEZ ZMIAN;
- raport: liczba sesji, userów, suma XP, 10 przykładowych wierszy.
```

---

## H1 — kółka nawigacji: znaczki wystają poza okrąg

Dziś (`SessionProgressSquares.tsx:75-90`) ✓/✕ ma 10 px i jest przyklejony `absolute bottom-0 right-0` do kółka 28 px. Na iPhonie i iPadzie wystaje poza okrąg i wygląda na błąd renderu. W kółku 28 px nie zmieszczą się jednocześnie numer i znaczek.

**Decyzja:** w odpowiedzianym kółku ikona zastępuje numer. Numer zostaje w aria-label i w tooltipie. Kształt niesie stan, więc kolor jest tylko dodatkiem.

```
SessionProgressSquares + lib/sessionProgressSquare.ts:
1. Usuń absolutnie pozycjonowane Check/X (linie ~75-90) i zmienną mark.
2. Zawartość kółka:
   - nieodpowiedziane: numer (11 px, tabular-nums), obrys 1 px inset;
   - poprawne: <Check strokeWidth={2.25} className="size-[14px]" />,
     tło bg-success, ikona text-brand-bg;
   - błędne: <X strokeWidth={2.25} className="size-[14px]" />, bg-error,
     text-brand-bg;
   - aktualne: + ring-2 ring-inset ring-brand-gold (jak dziś) — przy
     aktualnym odpowiedzianym ikona zostaje.
   Wszystko wycentrowane flexem w kółku 28 px, nic poza jego obrysem.
3. aria-label bez zmian (numer + stan + „aktualne”), title={`Pytanie ${n}`}
   na urządzeniach z hoverem.
4. Test: snapshot 4 stanów; test, że żaden element dziecka nie ma klasy
   absolute (regresja).
Screenshoty: iPhone 390 i iPad 820, sesja z 2 błędnymi, 1 poprawną,
aktualnym na 4.
```

---

## H2 — telefon: bez auto-scrolla do wyjaśnienia

Dziś (`SessionQuestionContent.tsx:154-168`) po werdykcie widok przewija się do `[data-session-verdict]`, jeśli werdykt jest poza ekranem. Na telefonie jest poza ekranem prawie zawsze, więc skok następuje przy każdym pytaniu. Najważniejsza informacja zwrotna znika wtedy z widoku: zielony klucz obok czerwonego wyboru. Do tego skok rozbija koncentrację, bo oko traci punkt zaczepienia.

**Decyzja:** zero automatycznego przewijania po werdykcie. Zamiast tego pojawia się mała pigułka „Wyjaśnienie ↓” nad belką „Dalej”. Tap w nią przewija do panelu, a sama znika, gdy panel wejdzie w ekran.

```
1. SessionQuestionContent.tsx: przy isShowingFeedback → tylko
   verdict.focus({ preventScroll: true }), BEZ scrollSessionScroller.
   Przejście do następnego pytania (scroll na górę karty) zostaje bez zmian.
2. Nowy komponent features/session/components/ExplanationJumpPill.tsx
   (≤ 60 linii): widoczny, gdy isShowingFeedback i panel
   [data-feedback-panel] jest poniżej widocznego obszaru
   (IntersectionObserver na scrollerze, threshold 0). Pozycja: nad
   SessionBottomBar, wyśrodkowany, 36 px wysokości (obszar klikalny 44),
   tło bg-card, obrys border, tekst 14 px „Wyjaśnienie” + ChevronDown 16 px.
   Tap → scrollSessionScroller do panelu (smooth, offset topbar).
   Znika (opacity 150 ms), gdy panel przecina viewport. Reduced motion →
   bez animacji.
3. Klawiatura: Enter dalej robi „Dalej”; nowy skrót W (wyjaśnienie)
   przewija do panelu — dopisz do SessionShortcutHelp.
4. Desktop/iPad, gdy panel mieści się w ekranie: pigułka się nie pokazuje
   (IntersectionObserver to załatwia).
5. Aktualizuj docs/PROTOKOL-UFO.md: KROK 8b.3 i 11.12 (scroll na werdykt)
   → „fokus bez przewijania + pigułka”.
Gif iPhone 390 × 844: błędna odpowiedź → pigułka → tap → panel → Dalej.
```

---

## H3 — podsumowanie od krawędzi do krawędzi zaraz po sesji

Screen 2 z iPhone'a i screen 2 z iPada pokazują ten sam problem. Hero, „Przebieg sesji” i lista dotykają krawędzi ekranu, a na iPadzie „Wróć do przedmiotu” jest ucięte z prawej. Przyczyna: `SessionStudyView.tsx:389-391` renderuje `<SessionSummaryClient>` bez wrappera. `SessionSummaryClient` (`:253`) ma tylko `mx-auto max-w-4xl`, bez poziomego paddingu, bo na trasie `/sesja/[id]/podsumowanie` padding daje shell. Po odświeżeniu strony (wejście przez trasę) wszystko jest OK, dlatego to raz działa, a raz nie.

```
1. SessionSummaryClient: przenieś padding do komponentu — root:
   px-4 sm:px-6 lg:px-8, pt-6 md:pt-8 — niezależnie od rodzica. Usuń
   padding z wrappera trasy podsumowania, żeby nie był podwójny (sprawdź
   app/(dashboard)/sesja/[sessionId]/podsumowanie/).
2. Sprawdź, że fixed footer (:277) ma ten sam padding poziomy.
3. Screenshoty: to samo podsumowanie (a) zaraz po ostatnim „Dalej”, (b) po
   odświeżeniu strony — iPhone 390, iPad 820 — mają wyglądać identycznie.
```

---

## H4 — pusta pigułka obok XP nadal wisi

`READINESS_SKELETON_MAX_MS = 4000` i flaga `readinessSkeletonExpired` istnieją, ale `setReadinessSkeletonExpired(true)` nie jest nigdzie wywoływane (`SessionSummaryClient.tsx:44,70`). Timer nie został podpięty, więc skeleton wisi, dopóki nie przyjdą insighty. Przez H0 insighty nie przychodzą nigdy.

```
SessionSummaryClient: useEffect — gdy insightsLoading przechodzi na true,
setTimeout(READINESS_SKELETON_MAX_MS) → setReadinessSkeletonExpired(true);
cleanup clearTimeout. Test (fake timers): po 4 s skeleton znika bez
przyjścia insightów.
```

---

## H5 — „Czas” w podsumowaniu

Sesja z iPada (14:16:48–14:17:16, czyli 28 s w realu) pokazuje „Czas: 1 s”. Dziś `duration_seconds` w bazie to suma `time_spent_seconds`, czyli tylko czasu do kliknięcia odpowiedzi. Czytanie wyjaśnień do tego czasu się nie wlicza. Po H0 `completeSession` doliczy też dwell, więc wartość zrobi się realna. Etykieta i tak powinna mówić, co mierzy.

```
SummaryHero: „Czas” → „Czas sesji” = duration_seconds po zamknięciu (z dwell).
„Średnio na pytanie” → „Średnio na odpowiedź” = Σ time_spent / liczba
odpowiedzi (czas decyzji). Tooltip na obu: jedno zdanie, co liczą.
Formatowanie: < 60 s → „N s”, inaczej „M min S s” (formatSessionDuration).
```

---

## H6 — poza Cursorem (dane)

- **Chirurgia LDEW nadal w starym formacie z emoji** (✅ ⚠️ 💡, „Dlaczego nie pozostałe?”, „Haczyk”). Na prod: 2 282 pytania CHS bez bloków, parser (KROK 6) dalej nie poszedł. Jeden wsad parsera ujednolici wygląd 2 349 pytań naraz. To największy efekt wizualny przy najmniejszej pracy. Warunek: najpierw U1 (kontrakt w bazie), potem `apply-blocks.mjs` partiami.
- **Do sprawdzenia w źródle (merytoryka):**
  - Wiązka stożkowa: Zasada „mniej artefaktów od metalu” — w literaturze CBCT bywa opisywana jako **bardziej** podatna na artefakty od metalu (utwardzanie wiązki, rozproszenie). Zostawić tylko, jeśli źródło LDEW mówi to wprost.
  - Zespół cichej zatoki: stwierdzenie 5 „częściej u mężczyzn — prawda”. Opisy kliniczne zwykle podają brak przewagi płci. Sprawdzić w źródle, inaczej klucz pytania jest wadliwy.
  - Caldwell-Luc: Zasada i „Co łatwo pomylić” mówią to samo (dwa okna, 2–3 cm i 15 mm). To przypadek C07, poprawić przy przepisywaniu do 3.0.
- **Glif w Zasadzie:** „+” i „=” w Zasadzie (Q1, zębopochodne zapalenie) renderują się cieńszą, jaśniejszą czcionką niż słowa. Sprawdź w Safari Web Inspector → Computed → Fonts, czy DM Serif Display ma te znaki w ładowanym subsecie. Jeśli nie, `next/font` z `subsets: ["latin","latin-ext"]` i pełnym zestawem albo `font-feature-settings`. Niezależnie od tego standard 3.0 zniechęca do Zasad w formie wyliczanki z „+”.
