# Brief — typ pytania kolokwiowego `true_false_multi` (kursnaldek.pl)

Repo: `/home/claude/kursnaldek`, gałąź **`feat/fizjologia-stoma`** (już istnieje, jesteś na niej; nie przełączaj gałęzi, nie pushuj, nie mergeuj — commity lokalne).
Przeczytaj `AGENTS.md` (Next.js w tej wersji ma zmiany — dokumentacja w `node_modules/next/dist/docs/`). Najpierw `npm ci` (node_modules nie ma).
Konwencje: feature folders `features/{feature}/components|server|hooks|lib|api`, max ~150 linii na nowy plik, UI po polsku, ikony tylko Lucide 1.5px, zero emoji, istniejące tokeny/klasy (Kurs na LDEK brand 1.0), atomowe commity z końcówką:
```
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01KwMbpyfPdoHyAcRLCdd7vU
```

## Co budujemy
Pytanie kolokwiowe z fizjologii: rdzeń + 5 stwierdzeń (może być 4–6, nie zakładaj sztywno 5). Student zaznacza te, które uważa za prawdziwe; może odznaczać; zatwierdza przyciskiem „Zatwierdź” na dole. Niezaznaczone = „uważam za fałsz” (puste pole nie istnieje). Punktacja: 1 pkt za każde stwierdzenie ocenione dobrze (prawdziwe zaznaczone, fałszywe niezaznaczone). Max = liczba stwierdzeń.

## Model danych (bez łamania 29k `single_choice`)
- `questions.question_type = 'true_false_multi'` (kolumna istnieje, text).
- `questions.options` jsonb: `[{ "id":"a", "text":"…", "is_true": true, "explanation":"…" }, …]`.
- `questions.correct_option_id` = posortowane id prawdziwych połączone przecinkiem, np. `"a,c,d"`; gdy żadne nie jest prawdziwe: `"-"`.
- `questions.explanation` = krótkie zdanie spinające (może być puste); `explanation_blocks` = NULL dla tego typu (constraint UFO zostaje nietknięty).
- `questions.disable_option_shuffle` = false (tasowanie stwierdzeń OK).
- Migracja **tylko ADD** (plik w `supabase/migrations/2026112800xxxx_true_false_multi.sql` + rollback w `supabase/rollbacks/…down.sql` jak sąsiednie):
  - `session_answers.partial_score smallint null`, `session_answers.partial_max smallint null`;
  - `topics.pool text null` z CHECK `pool in ('kolokwium','egzamin','cwiczenia')` (NULL = dotychczasowe zachowanie).
  - Nie uruchamiaj migracji na bazie — zrobi to orkiestrator. Zaktualizuj `lib/supabase/database.types.ts` ręcznie o nowe kolumny.

## Zmiany w kodzie
1. **Typy** (`features/session/types.ts`): `SessionQuestion.questionType?: "single_choice" | "true_false_multi"`; opcje mogą mieć `isTrue?: boolean`, `explanation?: string`. `SessionAnswer` dostaje `partialScore?: number; partialMax?: number`.
2. **Ładowanie**: wszędzie, gdzie select pobiera pytania do sesji (szukaj `correct_option_id` w `features/session/**`, `features/**/server`), dociągnij `question_type`. `mapRowToSessionQuestion` przenosi `questionType`, a dla TF multi mapuje `is_true`→`isTrue`, `explanation`. Uwaga na `presentStudentQuestion`/payload studenta: dla TF multi `isTrue`/`explanation` mogą jechać do klienta tak samo jak dziś `correctOptionId` (klient i tak zna klucz po odpowiedzi — zachowaj obecny poziom ekspozycji, nie zwiększaj go bardziej niż trzeba).
3. **Ocena** — czysta funkcja w `features/session/lib/trueFalseMulti.ts` (+ spec): `encodeSelection(ids[])` → `"a,c"` albo `"-"`, `scoreSelection(options, selectionString)` → `{ score, max, isCorrect /* score===max */, perStatement:[{id, selected, isTrue, ok}] }`.
4. **Serwer** `features/session/api/submitAnswer.ts`: jeśli pytanie to TF multi — `selectedOptionId` to zakodowana selekcja; walidacja (tylko istniejące id albo `"-"`), `isCorrect = score===max`, zapis `partial_score`/`partial_max` w `session_answers`. FSRS dalej z `isCorrect`. Reszta ścieżki bez zmian. Zwracany `stored` też działa dla TF.
5. **UI sesji**: nowy komponent `features/session/components/TrueFalseMultiQuestion.tsx` (+ ewentualnie `TrueFalseMultiFeedback.tsx`):
   - przed zatwierdzeniem: lista stwierdzeń jako przełączane wiersze (checkbox, klawiatura: cyfry 1–6 przełączają, Enter zatwierdza), licznik „Zaznaczono N”, przycisk „Zatwierdź” w dolnym pasku (wepnij w istniejący `SessionBottomBar`/przepływ potwierdzania w miejscu, gdzie dziś single_choice zatwierdza wybór — przejrzyj `SessionStudyView`, `SessionQuestionContent`, `SessionPageClient`);
   - po zatwierdzeniu: przy każdym stwierdzeniu znacznik „Prawda/Fałsz”, czy ocena była trafna, i `explanation` stwierdzenia; nagłówek wyniku „4/5 pkt”. `FeedbackPanel` dla TF multi pokazuje ten widok zamiast boksów UFO.
   - samoocena pewności: zostaw tak jak dla single_choice (jeśli tryb jej używa).
   - Katalog (`CatalogQuestionCard`) i podsumowanie sesji (`SummaryAnswerStrip` itd.) nie mogą się wysypać na TF multi: w katalogu pokaż stwierdzenia z oznaczeniem P/F; w podsumowaniu traktuj `isCorrect` jak dziś, a jeśli to łatwe — pokaż `x/5`.
6. **Rozdział pul (twardy)**: pytania z tematów o `topics.pool='kolokwium'` (i każde pytanie `true_false_multi`) **nigdy** nie trafiają do zwykłych sesji przedmiotu ani powtórek; trafiają tylko do sesji, których zakres to wyłącznie tematy kolokwiowe (np. tryb kolosa `kolos_scopes` z `topic_ids` kolokwiowymi albo wybór samych tematów kolokwiowych). Analogicznie sesja z samych tematów kolokwiowych nie dociąga pytań spoza nich. Znajdź miejsce doboru puli (`features/session/api/startSession.ts`, `features/session/server/kolosScope.ts`, ANTARES/dailyPlan/przegląd) i dodaj filtr. Test jednostkowy, który pilnuje, że pule się nie mieszają.
   - `topics.pool='cwiczenia'` (zaliczenie ćwiczeń) — też poza zwykłymi sesjami egzaminacyjnymi przedmiotu; dostępne, gdy student wybierze te tematy.
7. Statystyki/mastery nie muszą rozumieć punktów cząstkowych w tej iteracji — wystarczy, że nic się nie wysypuje.

## Definicja „gotowe”
- `npm run typecheck`, `npm run lint` (bez nowych błędów), `npm test` zielone (nowe spec-e dla `trueFalseMulti.ts` i filtra pul).
- Jeśli jest podgląd komponentów (np. `StatementSetPreviewClient`, fixtures) — dodaj fixture TF multi.
- Raport końcowy: lista commitów, plików, co zostało niezrobione/ryzyka, dokładny SQL migracji.
