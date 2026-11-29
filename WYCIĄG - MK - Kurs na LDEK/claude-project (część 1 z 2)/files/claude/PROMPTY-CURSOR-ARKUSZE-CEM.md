# Arkusze CEM — prompty do Cursora

Baza jest gotowa (migracje `cem_*` 01–11 z 06.11.2026: dedup v2/v3, import z wnioskowaniem przedmiotu, tryb arkusza, statystyki CEM). Prompty idą po kolei; każdy to jeden commit. Model: **Opus** dla P0, P3, P7; **Sonnet** dla reszty.

Wspólne zasady (wklejone na górze każdego promptu jako „Zasady projektu”):

```
ZASADY PROJEKTU (obowiązują bezwzględnie):
- Struktura feature-folder: features/{feature}/components|server|hooks|lib|api. Zero importów między featurami poza features/shared/.
- Max 150 linii na plik. Jeśli plik rośnie, dziel na mniejsze komponenty/hooki.
- UI tylko po polsku. Zero emoji. Ikony wyłącznie Lucide, strokeWidth={1.5}.
- Kolory: tło #002A27, złoto #C9A84C, szałwia #367368, sidebar/topbar #051615, karty #0a2322. Nagłówki DM Serif Display, tekst DM Sans. Bez DM Mono.
- Wyróżnik „ważne / często” = złota kropka ~10px #C9A84C (nie litera B).
- Wszystkie odczyty/zapisy arkuszy CEM idą przez RPC opisane niżej. Nie czytaj bezpośrednio tabel cem_exam_answers ani nie licz wyniku po stronie klienta.
- Walidacja odpowiedzi RPC przez Zod. Typy z `supabase gen types`.
- Atomowy commit na koniec, opis po polsku.
```

---

## Kontrakty RPC (ściąga dla Cursora — wklejaj do promptów P1–P7)

```
Student (authenticated):
- get_cem_exams_overview(p_product text default null) -> jsonb[]:
  { id, label, short_code, product, exam_kind ('ldek'|'ldep'|...), season ('wiosna'|'jesien'|null),
    held_on, year, is_published, duration_minutes, pass_threshold_pct, question_count, voided_count,
    has_access, attempts, best_pct (tylko symulacje), 
    last_result: (wynik jak niżej + study_session_id, mode) | null,
    in_progress: { study_session_id, mode, deadline_at, answered } | null }
  Posortowane od najnowszej sesji.

- start_cem_exam(p_cem_session_id text, p_mode 'egzamin'|'nauka') -> uuid (study_session_id)
  Wznawia niedokończone podejście w tym samym trybie zamiast tworzyć nowe.
  Błędy 42501: 'brak dostepu do produktu ...', 'arkusz niedostepny'.

- get_cem_exam_sheet(p_study_session_id uuid) -> jsonb:
  { study_session_id, mode, started_at, deadline_at (null w nauce), server_now, is_completed, result,
    exam: { id, label, short_code, exam_kind, season, held_on, duration_minutes, pass_threshold_pct },
    items: [{ number, question_id, text, options:[{id,text}], image_url, is_voided, selected, flagged,
              // tylko gdy podejście zakończone ALBO (nauka i pytanie już odpowiedziane):
              correct_option_id, official_key, is_correct, explanation, explanation_blocks,
              cem_stats: { pct: {a..e: % zdających}, difficulty_index, discrimination_index, rpbi } | null,
              cem_comments: string[] | null }] }
  Po przekroczeniu deadline_at + 60 s sam domyka podejście (is_completed=true, result wypełniony).

- save_cem_exam_answer(p_study_session_id, p_question_id, p_selected 'a'..'e'|null,
                       p_flagged bool|null, p_time_spent int, p_clear bool default false) -> jsonb
  p_selected=null nie zmienia odpowiedzi; p_flagged=null nie zmienia flagi; p_clear=true czyści odpowiedź (tylko symulacja).
  Symulacja zwraca { saved, selected }.
  Nauka zwraca { saved, selected, is_correct, correct_option_id, official_key, is_voided, explanation, explanation_blocks, cem_stats, cem_comments }
  i pierwsza odpowiedź jest ostateczna (kolejne są ignorowane).
  Błędy: 'czas minal', 'podejscie juz zakonczone'.

- submit_cem_exam(p_study_session_id) -> wynik (idempotentne):
  { scored, correct, pct, correct_official, pct_official, unanswered, voided, pass_threshold_pct, passed,
    by_subject:[{subject_id, subject_name, scored, correct, pct}], finished_at, timed_out }
  pct liczony wg aktualnego klucza; pct_official wg klucza CEM z tej sesji. Pytania unieważnione nie liczą się.

- widok v_question_cem_history (select, RLS): { question_id, times,
    sessions:[{session_id, short_code, label, exam_kind, season, held_on, ordinal, question_number, is_voided, difficulty_index}] }
  chronologicznie.

Admin/moderator:
- cem_session_readiness(p_cem_session_id text default null) -> jsonb[]:
  { id, label, ordinal, is_published, total_questions, numbered, legacy_unnumbered, in_inbox, inactive,
    explanation_missing, explanation_not_reviewed, no_official_key, voided, pending_dedup }
- cem_set_session_published(p_cem_session_id, p_publish bool, p_force bool default false) -> jsonb
  Bez p_force odmawia publikacji, gdy arkusz niekompletny (wyjątek z JSON-em gotowości w treści).
- tabela cem_dedup_candidates (select dla admina): { id, cem_session_id, question_number, incoming_question_id,
    existing_question_id, existing_source, similarity, reason ('fuzzy'|'non_cem_hit'), status, decided_by, decided_at }
- cem_resolve_dedup(p_candidate_id bigint, p_same bool) -> { status, przepiete, konflikty, klucze_do_recznego_sprawdzenia }
- cem_classify_question(p_question_id, p_topic_id, p_activate bool default false)
- cem_inbox_topic_suggestions(p_question_id, p_subject_id, p_limit) -> [{id, name, score}]
- import_cem_sheet_v2(p_cem_session_id, p_items jsonb, p_default_subject_id, p_fuzzy_threshold default 0.6)
  (import robimy skryptem, nie z UI — w panelu tylko podgląd wyniku)
```

---

## P0 — Rozpoznanie (Opus, bez zmian w kodzie)

```
[ZASADY PROJEKTU]

Zadanie: rozpoznanie przed budową zakładki „Arkusze CEM”. NIE zmieniaj kodu w tym kroku.

Znajdź i wypisz ścieżki + krótki opis (2–3 zdania) dla:
1. Komponentu, który renderuje pojedyncze pytanie z opcjami a–e w zwykłej sesji nauki (i jak obsługuje image_url, LaTeX/KaTeX, markdown).
2. Komponentu, który renderuje wyjaśnienie: explanation_blocks (UFO) i fallback explanation.
3. Runnera sesji (stan, Zustand?, timer, nawigacja), z rozróżnieniem trybów nauka/egzamin (study_sessions.mode, session_kind).
4. Funkcji/utila sprawdzającego dostęp ucznia do produktu/roku (user_year_entitlements, profiles.current_product) i bramek płatności.
5. Nawigacji (sidebar/topbar) i miejsca, gdzie dodaje się nową zakładkę w produkcie LDEK.
6. Wszystkich miejsc, które listują tematy (topics) lub sesje (study_sessions) albo liczą statystyki z nich:
   historia sesji, pulpit, statystyki, leaderboard, ANTARES. Zaznacz, czy filtrują topics.is_inbox
   i czy przetrwają nowy session_kind = 'cem_exam' z subject_id = null.
7. Miejsca generowania typów Supabase (database.types.ts lub podobne) i komendy, którą je odświeżamy.
8. Istniejących elementów UI, które pokazują źródło pytania (autorskie / CEM / uczelnia), np. odznaka albo filtr.

Wynik: plik docs/cem-arkusze-rozpoznanie.md z tymi ośmioma sekcjami i listą komponentów do REUŻYCIA
w kolejnych krokach. Nie twórz nowych komponentów, jeśli istniejący da się użyć przez propsy.
```

## P1 — Typy i warstwa danych (Sonnet)

```
[ZASADY PROJEKTU]
[KONTRAKTY RPC]

Kontekst: docs/cem-arkusze-rozpoznanie.md.

1. Odśwież typy Supabase (komenda z rozpoznania).
2. Utwórz features/cem-exams/ z podfolderami components, server, hooks, lib.
3. features/cem-exams/lib/schemas.ts: schematy Zod dla wszystkich odpowiedzi RPC z kontraktów
   (ExamOverviewItem, ExamSheet, SheetItem, SaveAnswerResult, ExamResult, SubjectBreakdown) + typy z z.infer.
4. features/cem-exams/server/: server actions (albo route handlers, zgodnie z konwencją projektu) –
   getExamsOverview, startExam, getExamSheet, saveAnswer, submitExam. Każda: klient Supabase z sesją użytkownika,
   parse przez Zod, błędy mapowane na polskie komunikaty:
     'brak dostepu do produktu' -> „Ten arkusz jest dostępny w pakiecie LDEK.”
     'arkusz niedostepny' -> „Arkusz nie jest jeszcze opublikowany.”
     'czas minal' -> „Czas na rozwiązanie arkusza minął.”
     'podejscie juz zakonczone' -> „To podejście jest już zakończone.”
5. features/cem-exams/lib/format.ts: formatExamLabel(item) –
   jeśli season jest ustawione: „LDEK 2025 wiosna” / „LDEP 2012 jesień” (exam_kind wielkimi literami, sezon z polskimi znakami),
   w przeciwnym razie item.label. Plus formatDuration(min) -> „4 h” / „3 h 30 min”.
6. Testy jednostkowe dla schematów i formatterów (konwencja testów z repo).
```

## P2 — Zakładka „Arkusze CEM”: lista (Sonnet)

```
[ZASADY PROJEKTU]
[KONTRAKTY RPC]

Zbuduj stronę listy arkuszy dla produktu LDEK, trasa zgodna z konwencją z rozpoznania (np. /ldek/arkusze).
Dodaj pozycję „Arkusze CEM” do nawigacji LDEK (ikona Lucide FileText albo ClipboardList).

Dane: getExamsOverview('ldek').

Układ:
- Nagłówek „Arkusze CEM”, podtytuł „Prawdziwe egzaminy z poprzednich sesji. Symulacja na czas albo spokojna nauka pytanie po pytaniu.”
- Grupy po roku (year malejąco). W grupie karty sesji (#0a2322, zaokrąglenie jak inne karty w aplikacji).
- Karta: formatExamLabel, liczba pytań („200 pytań”, a jeśli voided_count > 0 to „· 3 unieważnione”),
  czas (formatDuration), próg („próg 56%”).
  Stan użytkownika:
    * in_progress -> pasek postępu answered/question_count + przycisk „Wróć do arkusza” (tryb z in_progress.mode);
      dla symulacji pokaż pozostały czas liczony z deadline_at.
    * attempts > 0 -> najlepszy wynik symulacji (best_pct) z oznaczeniem zdany/niezdany względem progu
      (zdany: szałwia #367368, niezdany: stonowana czerwień spójna z resztą UI) + link „Zobacz ostatni wynik”.
    * brak -> „Nierozwiązany”.
  Akcje: „Symulacja” (primary, złoto) i „Nauka” (secondary). Klik -> startExam(id, mode) -> przejście do runnera.
- has_access = false -> karta wyszarzona, zamiast akcji CTA do zakupu pakietu (użyj istniejącej bramki płatności z rozpoznania).
- Admin widzi także nieopublikowane (is_published=false) z etykietą „Szkic”.
- Pusty stan: „Arkusze pojawią się tu wkrótce.”
- Skeleton podczas ładowania, bez layout shiftu.
Karty i grupy jako osobne komponenty (limit 150 linii).
```

## P3 — Runner arkusza: symulacja i nauka (Opus)

```
[ZASADY PROJEKTU]
[KONTRAKTY RPC]

Zbuduj runner arkusza: trasa /ldek/arkusze/[studySessionId]. Dane startowe: getExamSheet(studySessionId).
Jeśli is_completed -> redirect do strony wyniku (P4).

REUŻYJ komponentu pytania i komponentu wyjaśnienia z rozpoznania (props, nie kopia). Opcje NIE są tasowane
(kolejność jak na arkuszu CEM) — jeśli istniejący komponent tasuje, dodaj prop wyłączający.

Wspólne:
- Nagłówek: formatExamLabel, „Pytanie 37 z 200”.
- Nawigator numerów (siatka 1–N, zwijana na mobile do szuflady): stany — bez odpowiedzi, odpowiedziane,
  oflagowane (złota kropka), bieżące. W nauce dodatkowo poprawne/błędne po odpowiedzi.
- Klawiatura: A–E wybór, ←/→ poprzednie/następne, F flaga.
- Pytanie z is_voided: plakietka „Pytanie unieważnione przez CEM — nie liczy się do wyniku”.
- Pomiar czasu na pytanie: liczony lokalnie, wysyłany jako p_time_spent przy zmianie pytania/odpowiedzi.

Tryb SYMULACJA (mode='egzamin'):
- Timer liczony od deadline_at z korektą o różnicę server_now vs Date.now() przy ładowaniu (nie ufaj zegarowi klienta).
  Ostatnie 10 min: timer w złocie. Przy 0: automatyczne submitExam i przejście do wyniku.
- Bez feedbacku. Odpowiedź można zmieniać i czyścić (p_clear). Flaga przez p_flagged.
- Zapis optymistyczny: UI od razu, saveAnswer w tle, kolejka z ponowieniem przy błędzie sieci,
  wskaźnik „Zapisano / Zapisywanie… / Brak połączenia”. Brak localStorage jako źródła prawdy — stan jest w bazie.
- Przycisk „Zakończ arkusz”: modal z liczbą pytań bez odpowiedzi i oflagowanych, potwierdzenie -> submitExam.
- Odświeżenie strony / powrót z listy wznawia dokładnie ten sam stan (getExamSheet).

Tryb NAUKA (mode='nauka'):
- Brak timera. Po wyborze opcji saveAnswer zwraca feedback: zaznacz poprawną/błędną, pokaż wyjaśnienie (explanation_blocks,
  fallback explanation) komponentem z rozpoznania. Odpowiedzi nie da się zmienić.
- Jeśli official_key != correct_option_id: pod wyjaśnieniem dyskretna notka
  „W kluczu CEM tej sesji: odpowiedź X. Odpowiedź zaktualizowana zgodnie z obecnym stanem wiedzy.” (X wielką literą).
  Notka jest poza wyjaśnieniem — samego wyjaśnienia nie zmieniaj.
- Jeśli cem_stats.pct istnieje: pod opcjami cienkie paski „X% zdających wybrało tę odpowiedź” (poprawna w szałwii, reszta stonowana),
  plus jedna linia „Na egzaminie poprawnie odpowiedziało N%” (difficulty_index × 100). Bez rpbi i discrimination_index w UI ucznia.
- cem_comments (uwagi zdających o niezgodności z aktualną wiedzą) NIE pokazujemy uczniom — tylko adminowi w P7.
- „Zakończ naukę” -> submitExam -> wynik.

Stan runnera w hooku features/cem-exams/hooks/useExamRunner.ts (lub kilku hookach), komponenty: ExamHeader, ExamTimer,
QuestionNavigator, ExamQuestion (cienka nakładka na istniejący komponent), SaveIndicator, FinishDialog.
Sprawdź działanie na mobile (360px) i desktopie.
```

## P4 — Wynik i przegląd (Sonnet)

```
[ZASADY PROJEKTU]
[KONTRAKTY RPC]

Trasa /ldek/arkusze/[studySessionId]/wynik. Dane: getExamSheet (is_completed=true -> items zawierają klucze i wyjaśnienia,
result wypełniony).

- Karta wyniku: duży procent (DM Serif Display), „Zdany” / „Niezdany” względem pass_threshold_pct,
  „X z Y pytań”, liczba bez odpowiedzi, liczba unieważnionych. Jeśli timed_out: „Arkusz zakończony automatycznie po upływie czasu.”
- Jeśli pct_official różni się od pct: druga linia „Wg klucza CEM z tej sesji: Z%”, z tooltipem wyjaśniającym,
  że część kluczy zaktualizowaliśmy do obecnej wiedzy.
- Rozbicie per przedmiot (by_subject): poziome paski, sortowanie od najsłabszego. Recharts tylko jeśli projekt już go używa w podobnych miejscach.
- Lista przeglądu: filtry „Wszystkie / Błędne / Bez odpowiedzi / Oflagowane”. Element listy rozwija pytanie
  z zaznaczoną odpowiedzią użytkownika, poprawną, notką o kluczu CEM (jak w P3) i wyjaśnieniem.
- Akcje: „Rozwiąż ponownie” (startExam w tym samym trybie), „Wróć do arkuszy”.
- Jeśli w aplikacji jest mechanizm „zapisz pytanie” (saved_questions) albo „zgłoś błąd” (error_reports) — podepnij go w przeglądzie.
```

## P5 — Adnotacja „Pojawiło się na egzaminie” w całej aplikacji (Sonnet)

```
[ZASADY PROJEKTU]

Cel: pod każdym pytaniem z bazy CEM, które wystąpiło na egzaminie, pokazać, na których sesjach.

1. features/shared/cem-history/ :
   - hook/loader pobierający z widoku v_question_cem_history dla listy question_id (jedno zapytanie na sesję nauki,
     .in('question_id', ids), cache po stronie klienta zgodnie z konwencją projektu).
   - komponent CemHistoryBadge({ history }) :
     tekst „Pojawiło się na: LDEK 2019 jesień, LDEK 2023 wiosna” (formatowanie jak formatExamLabel — przenieś
     formatter do features/shared, a features/cem-exams niech go importuje stamtąd).
     Przy times >= 2: złota kropka przed tekstem i dopisek „· pytanie powtarzalne”.
     Powyżej 3 sesji: pierwsze 3 + „i X innych” rozwijane po kliknięciu.
     Mały, stonowany tekst, nie konkuruje z wyjaśnieniem.
2. Wstaw CemHistoryBadge pod wyjaśnieniem w zwykłym runnerze sesji (po odpowiedzi) i w miejscach przeglądu pytań
   (zapisane pytania, przegląd sesji) — lista miejsc z rozpoznania.
   W trakcie aktywnej SYMULACJI arkusza CEM badge się nie pokazuje.
3. Badge pokazuj tylko dla pytań source='cem'.
```

## P6 — Higiena: poczekalnie, nowy rodzaj sesji, duplikaty (Sonnet)

```
[ZASADY PROJEKTU]

Kontekst: baza dostała
- tematy-poczekalnie topics.is_inbox = true (id 'INBOX--{subject_id}', nazwa „Poczekalnia CEM”) na nowe pytania z arkuszy,
- session_kind = 'cem_exam' w study_sessions (subject_id = null, odpowiedzi w osobnej tabeli cem_exam_answers, NIE w session_answers),
- questions.duplicate_of (wskaźnik na pytanie główne) i questions.content_hash_v2.

Na podstawie sekcji 6 z docs/cem-arkusze-rozpoznanie.md:
1. Wszędzie, gdzie listujemy tematy uczniowi (drzewo przedmiot→temat, wybór tematów do sesji, statystyki per temat),
   wyklucz is_inbox = true. Admin może je widzieć tylko w panelu CEM (P7).
2. Historia sesji / pulpit / statystyki: sesje 'cem_exam' albo pokaż jako osobny typ „Arkusz CEM” z linkiem do wyniku
   (/ldek/arkusze/[id]/wynik), albo wyklucz — tam, gdzie metryka bazuje na session_answers, wyklucz (nie mają tam wierszy).
   Upewnij się, że nic nie wywraca się na subject_id = null.
3. Dobór pytań do zwykłych sesji: pytania z duplicate_of IS NOT NULL i is_active = false już są wyłączone; dla aktywnych
   pytań autorskich/uczelnianych z duplicate_of ustawionym na pytanie CEM — nie losuj obu w jednej sesji (preferuj CEM).
4. Filtr źródła w konfiguracji sesji (jeśli istnieje): dodaj opcję „Tylko pytania z egzaminów” (questions.first_seen_session
   IS NOT NULL lub istnieje wpis w v_question_cem_history) i „Pytania powtarzalne” (repeat_count >= 2).
   Jeśli konfiguracja sesji tego nie przewiduje, NIE przebudowuj jej — zostaw TODO w docs/cem-arkusze-rozpoznanie.md.
```

## P7 — Panel admina CEM (Opus)

```
[ZASADY PROJEKTU]
[KONTRAKTY RPC]

Trasa w istniejącym panelu admina: /admin/cem. Dostęp: role admin/moderator (tak jak reszta panelu).

Zakładki:
1. „Sesje” — tabela z cem_session_readiness(): label, numbered/total_questions, in_inbox, inactive,
   explanation_missing, explanation_not_reviewed, no_official_key, voided, pending_dedup, legacy_unnumbered, status.
   Kolorowanie: zielono gdy 0, złoto gdy > 0. Edycja metadanych sesji w modalu (season, held_on, duration_minutes,
   pass_threshold_pct, exam_kind, source_url) — update na cem_sessions (RLS admina już jest).
   Przycisk „Opublikuj” -> cem_set_session_published(id, true); przy odmowie pokaż listę braków z treści błędu
   i dodatkowy przycisk „Opublikuj mimo to” (p_force = true) z potwierdzeniem. „Wycofaj” -> p_publish=false.
2. „Duplikaty” — kolejka cem_dedup_candidates where status='pending', filtr po sesji.
   Widok porównania obok siebie: pytanie przychodzące (z arkusza) vs istniejące — rdzeń, opcje, klucz, źródło,
   podobieństwo w %. Różnice w tekście podświetlone (diff słów). Przyciski „To samo pytanie” / „Różne pytania”
   -> cem_resolve_dedup. Jeśli wynik zawiera klucze_do_recznego_sprawdzenia > 0 — toast z ostrzeżeniem.
   Skróty klawiszowe S / R i auto-przejście do następnej pary.
   reason='non_cem_hit' oznacz jako „Pokrywa się z pytaniem autorskim/uczelnianym”.
3. „Poczekalnia” — pytania z tematów is_inbox, filtr po przedmiocie i sesji.
   Dla każdego: treść, opcje, klucz, 3 podpowiedzi tematu z cem_inbox_topic_suggestions(question_id, subject_id, 3)
   + select ze wszystkimi tematami przedmiotu. „Przypisz” -> cem_classify_question(id, topic, false).
   Checkbox „Aktywuj od razu” (p_activate) domyślnie odznaczony — aktywujemy dopiero po UFO i review.
   Zaznaczanie wielu i masowe przypisanie do jednego tematu.
4. W widoku pytania (Duplikaty i Poczekalnia) pokaż cem_stats z cem_question_occurrences (rozkład %, trudność, moc różnicująca)
   i cem_comments — to sygnał dla redakcji, że klucz może być nieaktualny.
Każda zakładka w osobnych komponentach, limit 150 linii.
```

## P8 (opcjonalnie, po decyzji) — wyniki arkusza w ANTARES/FSRS

```
Decyzja do podjęcia przed promptem: czy odpowiedzi z arkuszy zasilają FSRS.
Rekomendacja: tak, ale tylko z trybu symulacji, jednorazowo po submitExam, jako first exposure dla pytań,
których uczeń wcześniej nie widział. Implementacja: po udanym submit wywołać istniejący pipeline przetwarzania odpowiedzi
(z rozpoznania, sekcja 3) dla cem_exam_answers tego podejścia, z session_kind='cem_exam' w zdarzeniach learning_events.
Plus: profiles.protect_cem_pool = true ukrywa w zwykłych sesjach pytania z arkuszy, których uczeń jeszcze nie rozwiązał w symulacji.
```

---

## Format pliku arkusza do importu (dla parsera / dla mnie, gdy wrzucisz pliki)

Jeden plik JSON na sesję:

```json
{
  "cem_session_id": "ldek-2025-s1",
  "items": [
    {
      "number": 1,
      "text": "Rdzeń pytania dokładnie jak na arkuszu",
      "options": [{"id": "a", "text": "..."}, {"id": "b", "text": "..."}, {"id": "c", "text": "..."}, {"id": "d", "text": "..."}, {"id": "e", "text": "..."}],
      "correct_option_id": "c",
      "subject_id": "ldew-protetyka",
      "is_voided": false,
      "image_url": null
    }
  ]
}
```

- `correct_option_id` to litera **z arkusza** — baza sama przetłumaczy ją na literę w istniejącym pytaniu, jeśli CEM przetasował opcje.
- `subject_id` per pozycja: arkusz LDEK jest ułożony blokami przedmiotów, więc parser przypisuje przedmiot po zakresach numerów. Kliniczne banki CEM siedzą dziś pod `ldew-*`, niezabiegowe pod `ldek-*`.
- Pytania unieważnione: `"is_voided": true`, klucz może być pusty.
- Wywołanie: `select public.import_cem_sheet_v2('ldek-2025-s1', '<items>'::jsonb);`
- Nowe pytania lądują w „Poczekalni CEM” danego przedmiotu jako **nieaktywne**, z `explanation_status='missing'` → kolejka do UFO i blind review.
