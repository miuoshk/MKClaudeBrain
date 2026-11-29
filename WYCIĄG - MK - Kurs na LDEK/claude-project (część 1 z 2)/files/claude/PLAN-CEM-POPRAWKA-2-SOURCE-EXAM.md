# Poprawka 2 — werdykt w sprawie `source_exam`

**Zastępuje §3 i §4 z `POPRAWKI-PO-REKONESANSIE.md`.** Reszta tamtego dokumentu
(lista plików do KROKU 4, feature flagi, adnotacje) zostaje bez zmian.

---

## 1. Werdykt: nie dokładamy drugiego konceptu, normalizujemy istniejący

`source_exam` trzyma dokładnie ten sens co moja planowana kolumna: „skąd
pochodzi to pytanie". Różnica jest w modelu, nie w znaczeniu — wolny tekst
bez FK, bez enumu, bez powtórzeń.

Gdybyśmy dołożyli `source` + `first_seen_session` obok i zostawili `source_exam`
własnemu życiu, mielibyśmy **dwie prawdy o tym samym** w jednej tabeli.
Dokładnie to, przed czym cały ten plan miał chronić.

Więc: **zostawiamy `source_exam` jako etykietę-audyt, dokładamy strukturę obok,
i backfillujemy ją z tego, co już jest.**

### Trzy rzeczy, które z tego wynikają

**A. Enum ma trzy wartości, nie dwie.**

W bazie są trzy różne pochodzenia, nie dwa:

| wartość | co to jest | ile |
|---|---|---:|
| `own` | napisane przez fabrykę, `source_exam IS NULL` | 8273 |
| `cem` | oficjalny arkusz, etykieta `LDEK/LDEW/LEK RRRR sesja N` | 854 |
| `uczelnia` | kolokwia i egzaminy uczelniane (SUM, UMS, MediClearn) | 4579 |

Przy dwuwartościowym enumie 4579 pytań uczelnianych musiałoby wylądować
w `own` — a to jest **kłamstwo widoczne w UI**, bo etykieta w filtrze brzmi
„Autorskie". Trzecia wartość kosztuje jedno słowo w migracji i jeden `WHERE`
w backfillu.

Dla LDEW nic to nie zmienia: przedmioty LDEW mają zero pytań uczelnianych,
więc filtr zostaje trzysegmentowy `Wszystkie / CEM / Autorskie`.
Dla KNNP dostajecie za darmo gotowy mechanizm na `Egzaminy uczelniane`.

**B. Masz już 854 pytania CEM w bazie — ale to nie są całe arkusze.**

854 pytań na 14 etykiet to **średnio 61 na sesję**. Prawdziwy arkusz ma ~200.
To są fragmenty, nie kompletne arkusze.

Konsekwencja, ważna: **Faza 4 („rozwiąż cały arkusz na czas") nie zadziała na
tych danych.** Zadziała tylko „Próba generalna" (losowe pytania z całej puli CEM).
Dlatego backfillowane sesje wchodzą z `is_published = false` — mechanizm
je zna, ale nie pokazuje ich jako arkuszy do rozwiązania.

Realna wartość backfillu jest inna i też duża: **dostajesz prawdziwe dane CEM
do przetestowania całego mechanizmu** — filtra, badge'y, rezerwy, statystyk —
jeszcze zanim przyjdzie pierwszy arkusz LDEW.

**C. `source_code` NIE nadaje się na numer pytania w arkuszu.**

`HISLEK-e2023-1-282` — arkusz ma 200 pytań, więc 282 nie jest pozycją w arkuszu,
tylko wewnętrznym licznikiem. Gdzie indziej to gołe `169`.

Dlatego `cem_question_occurrences.question_number` **musi być nullowalny**,
a klucz główny przenosi się na `(cem_session_id, question_id)`.
Numery uzupełnimy przy imporcie prawdziwych arkuszy, gdzie numer jest daną.

---

## 2. KROK 2 v3 — zmiany wobec v2

Bierzesz migrację z `POPRAWKI-PO-REKONESANSIE.md` §3 i robisz **dwie zmiany**:

**Zmiana 1 — enum:**

```sql
CREATE TYPE public.question_source AS ENUM ('own', 'cem', 'uczelnia');
```

**Zmiana 2 — tabela wystąpień. Zastąp cały blok `CREATE TABLE
cem_question_occurrences` tym:**

```sql
-- question_number jest NULLOWALNY, bo dla pytań backfillowanych z source_exam
-- nie znamy pozycji w arkuszu (source_code trzyma licznik wewnętrzny,
-- nie numer). Klucz główny na (sesja, pytanie); unikalność numeru
-- wymuszona tylko tam, gdzie numer w ogóle jest.
CREATE TABLE public.cem_question_occurrences (
  cem_session_id  text    NOT NULL REFERENCES public.cem_sessions(id) ON DELETE CASCADE,
  question_id     text    NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  question_number integer,
  PRIMARY KEY (cem_session_id, question_id)
);

CREATE UNIQUE INDEX cem_occ_session_number_idx
  ON public.cem_question_occurrences (cem_session_id, question_number)
  WHERE question_number IS NOT NULL;

CREATE INDEX cem_occ_question_idx ON public.cem_question_occurrences (question_id);
```

**Dopisz też na końcu migracji, przed `COMMIT`, komentarze rozdzielające
oba koncepty — inaczej za pół roku ktoś (albo Ty) znowu na to wejdzie:**

```sql
COMMENT ON COLUMN public.questions.source IS
  'Rodzaj pochodzenia: own (fabryka) | cem (oficjalny arkusz) | uczelnia (kolokwium). Źródło prawdy dla filtrów i statystyk.';
COMMENT ON COLUMN public.questions.source_exam IS
  'Historyczna etykieta źródła, wolny tekst. Zostaje jako ślad audytowy i dla pytań uczelnianych. Dla source = cem miarodajne jest first_seen_session -> cem_sessions.';
COMMENT ON COLUMN public.questions.source_code IS
  'Kod/licznik w źródle. NIE jest numerem pytania w arkuszu — nie parsuj z niego cem_question_occurrences.question_number.';
```

---

## 3. KROK 2.5 — NOWY: backfill istniejących danych

Wklej po KROKU 2 (migracja), przed KROKIEM 3 (funkcje i poczekalnie).

```
Zadanie: backfill kolumny source z istniejącej etykiety source_exam.
Wymaga wdrożonej migracji z KROKU 2 (z trójwartościowym enumem).

Kontekst: kolumna source_exam trzyma ten sam sens co nowa kolumna source,
tylko jako wolny tekst. Normalizujemy to, zamiast trzymać dwie prawdy.

Utwórz scripts/2026-08-21-cem-backfill.sql:

BEGIN;

-- 1. sesje CEM wyprowadzone z etykiet
INSERT INTO public.cem_sessions (id, product, short_code, label, is_published)
SELECT DISTINCT
  lower((regexp_match(q.source_exam,'^(LDEK|LDEW|LEK)'))[1]) || '-' ||
    (regexp_match(q.source_exam,'([0-9]{4})'))[1] || '-s' ||
    (regexp_match(q.source_exam,'sesja ([0-9]+)'))[1],
  lower((regexp_match(q.source_exam,'^(LDEK|LDEW|LEK)'))[1]),
  CASE (regexp_match(q.source_exam,'^(LDEK|LDEW|LEK)'))[1]
       WHEN 'LDEK' THEN 'd' WHEN 'LDEW' THEN 'w' ELSE 'l' END ||
    right((regexp_match(q.source_exam,'([0-9]{4})'))[1],2) || 's' ||
    (regexp_match(q.source_exam,'sesja ([0-9]+)'))[1],
  q.source_exam,
  false
FROM public.questions q
WHERE q.source_exam ~ '^(LDEK|LDEW|LEK) [0-9]{4} sesja [0-9]+$'
ON CONFLICT (id) DO NOTHING;

-- 2. pytania CEM
UPDATE public.questions q
SET source = 'cem', first_seen_session = s.id
FROM public.cem_sessions s
WHERE q.source_exam = s.label
  AND q.source_exam ~ '^(LDEK|LDEW|LEK) [0-9]{4} sesja [0-9]+$';

-- 3. pytania uczelniane — wszystko inne z niepustą etykietą
UPDATE public.questions
SET source = 'uczelnia'
WHERE source_exam IS NOT NULL
  AND source_exam !~ '^(LDEK|LDEW|LEK) [0-9]{4} sesja [0-9]+$';

-- 4. wystąpienia, BEZ numeru — patrz uwaga niżej
INSERT INTO public.cem_question_occurrences (cem_session_id, question_id, question_number)
SELECT q.first_seen_session, q.id, NULL
FROM public.questions q
WHERE q.source = 'cem' AND q.first_seen_session IS NOT NULL
ON CONFLICT DO NOTHING;

SELECT public.refresh_cem_repeat_counts();

COMMIT;

Regex i parsowanie są przetestowane na PostgreSQL 16 na etykietach z Twojego
rekonesansu: 'LDEK 2020 sesja 1' i 'LDEW 2024 sesja 1' dają różne short_code
(d20s1, w24s1), a 'Egzamin anatomia LEK SUM 2021 (ANATLEK e2021-1)' poprawnie
NIE łapie się jako CEM, mimo że zawiera słowo LEK.

TRZY RZECZY, KTÓRYCH NIE ROBISZ:

1. NIE parsuj question_number z source_code. HISLEK-e2023-1-282 to licznik
   wewnętrzny, nie pozycja w arkuszu (arkusz ma ~200 pytań). Zostaw NULL.
2. NIE kasuj source_exam ani source_code. Zostają jako ślad audytowy
   i jako jedyne źródło informacji dla pytań uczelnianych.
3. NIE scalaj automatycznie duplikatów, które ten backfill ujawni.
   To samo pytanie w LDEK 2020 i LDEK 2023 to dziś DWA wiersze, każdy
   z własną historią FSRS u użytkowników. Scalenie ich kasuje komuś postęp.
   Ma być RAPORT, nie akcja.

PO backfillu odpal i wklej mi wyniki:

  SELECT source, count(*) FROM questions GROUP BY 1 ORDER BY 2 DESC;
  -- oczekiwane mniej więcej: own 8273, uczelnia 4579, cem 854

  SELECT count(*) FROM cem_sessions;
  -- oczekiwane 14

  SELECT s.label, count(*) FROM questions q
  JOIN cem_sessions s ON s.id = q.first_seen_session
  GROUP BY 1 ORDER BY 1;

  SELECT count(*) FROM questions
  WHERE source_exam IS NOT NULL AND source = 'own';
  -- MUSI być 0; jeśli nie, regex coś przepuścił

RAPORT DUPLIKATÓW — osobne zapytanie, wynik wklej mi w całości:

  SELECT content_hash, count(*) AS wystapien,
         array_agg(id ORDER BY id) AS pytania,
         array_agg(DISTINCT first_seen_session) AS sesje
  FROM questions
  WHERE source = 'cem' AND is_active
  GROUP BY content_hash
  HAVING count(*) > 1
  ORDER BY 2 DESC;

To pokaże, ile pytań CEM realnie się powtarza między sesjami. Nic z tym
nie rób — to jest dana wejściowa do decyzji, którą podejmę ja.
```

---

## 4. Co to zmienia dalej

**Badge (KROK 10).** `source_code` jest **już** zaciągany do sesji jako
`SessionQuestion.sourceCode` (`mapSessionQuestion.ts:36`, `types.ts:23`)
i nigdzie nie renderowany. Możesz go użyć w badge'u bez dokładania zapytania.
Etykietę sesji bierz z `cem_sessions.label` przez `first_seen_session`,
a nie z `source_exam` — dla `cem` to `cem_sessions` jest miarodajne.

**Filtr UI (KROK 9).** Zostaje trzysegmentowy. `own` w zapytaniu to
`source = 'own'`, **nie** `source <> 'cem'` — inaczej pytania uczelniane
wpadną pod etykietę „Autorskie".

**Statystyki (KROK 13).** Bez zmian dla LDEW. Dla KNNP wyjdzie trzeci słupek —
zdecydujcie później, czy go pokazywać.

**Faza 4 (KROK 15).** Backfillowane sesje mają `is_published = false`,
bo to fragmenty (~61 pytań), nie arkusze. Lista „Egzaminy CEM" będzie pusta
do czasu zaimportowania pierwszego kompletnego arkusza. To jest poprawne
zachowanie, nie bug — dopisz to w opisie PR-a, żeby nikt tego nie „naprawił".

**Import (KROK 6).** Nowe pytania CEM dostają `tracks` zgodnie z przedmiotem
(`{stomatologia}` dla LDEW). `tracks = NULL` znaczy „oba kierunki" i filtruje
pulę w `fetchActiveQuestionsForTopics.ts:29` oraz
`buildAntaresInteligentnaSession.ts:91` — pominięcie tego da pytania niewidoczne
dla połowy użytkowników.

---

## 5. Otwarte pytania — stan aktualny

Zamknięte: `difficulty`, `subject_id`, konwencja migracji, feature flagi,
`source_exam` / `source_code`.

Nadal otwarte:

1. **Format arkusza CEM na wejściu** — PDF, skan, tekst? Z kluczami?
2. **Czy backfillowane sesje mają kiedyś zostać uzupełnione do pełnych arkuszy**,
   czy zostają jako luźna pula? Decyduje o tym, czy `is_published` kiedyś
   przejdzie na `true`.
3. **Co zrobić z duplikatami**, które pokaże raport z KROKU 2.5 — scalać
   ręcznie czy zostawić i tylko oznaczać?
4. **Czy pytanie CEM może należeć do dwóch tematów** — plan zakłada 1:1.
5. **Próg zaliczenia i liczba pytań w arkuszu LDEW** — do Fazy 4.
6. **Co z pytaniami CEM bez wyjaśnienia** — serwować z adnotacją, czy wyłączyć?
