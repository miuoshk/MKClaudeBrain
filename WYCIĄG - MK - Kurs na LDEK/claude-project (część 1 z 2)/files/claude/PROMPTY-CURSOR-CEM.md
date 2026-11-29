# Prompty do Cursora — krok po kroku

Towarzysz do `PLAN-CEM-IMPLEMENTACJA.md`. Tam jest **dlaczego**, tutaj jest
**co wkleić**.

---

## Jak tego używać

1. **Wrzuć `PLAN-CEM-IMPLEMENTACJA.md` do repo**, np. `docs/PLAN-CEM.md`, i zacommituj.
   Bez tego prompty odwołujące się do sekcji nie mają do czego się odwołać.
2. Wklejaj **jeden krok naraz**. Nigdy dwa. Cursor przy dużym zakresie zaczyna
   improwizować i „przy okazji" refaktoryzuje rzeczy, o które nie prosiłeś.
3. Po każdym kroku **wklej krok kontrolny**. To 30 sekund, a wyłapuje 90% wpadek.
4. Jeden krok = jeden commit / jeden PR. Jak coś pójdzie źle, cofasz jeden krok,
   a nie tydzień pracy.
5. Kroki oznaczone **[BRAMKA]** wymagają Twojej decyzji, zanim ruszysz dalej.
   Nie przeskakuj ich.

Kolejność: 0 → 1 → **[BRAMKA]** → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11 → 12 → 13 → 14 → 15.

---

## KROK 0 — otwarcie (wklej raz, na początku całej roboty)

```
Pracujemy nad aplikacją Kurs na LDEK/LDEW. Dokładam drugie źródło pytań:
oficjalną bazę CEM obok naszych pytań autorskich. Plan całości leży
w docs/PLAN-CEM.md — przeczytaj go teraz w całości, zanim cokolwiek napiszesz.

Zasady na całą tę robotę, obowiązują w każdym kolejnym zadaniu:

1. Jedno zadanie = jeden PR. Nie robisz nic poza zakresem, o który proszę.
   Jak zauważysz coś do poprawy obok — napisz mi to na końcu, nie poprawiaj sam.
2. Nie refaktoryzujesz „przy okazji". Nie zmieniasz formatowania plików,
   których nie dotyczy zadanie.
3. Nigdy nie zmieniasz wartości questions.id istniejącego pytania. To klucz obcy
   w user_question_progress i session_answers — zmiana kasuje historię FSRS
   użytkowników.
4. Nie zmieniasz definicji mastery_score ani exam_readiness_score.
5. Każda migracja SQL ma parę: up i down.
6. Zanim napiszesz kod dotykający tabeli, przeczytaj jej realną definicję
   w supabase-schema.sql. Nie zgaduj kolumn.
7. Jak czegoś nie wiesz — pytasz mnie. Nie zgadujesz. Dotyczy zwłaszcza
   nazw subject_id i tego, czy kolumna questions.difficulty istnieje.

Potwierdź jednym akapitem, co zrozumiałeś z planu, i czekaj na pierwsze zadanie.
Nie zaczynaj kodować.
```

---

## KROK 1 — rekonesans (nic nie zmienia, zbiera fakty)

```
Zadanie tylko do czytania. Nie zmieniaj ani jednego pliku.

Zbierz mi odpowiedzi na te pytania, każdą z odwołaniem do konkretnego pliku
i linii:

1. Czy tabela questions ma kolumnę `difficulty`? ARCHITECTURE.md ją wymienia,
   ale konwencje eksportu mówią, że została usunięta. Sprawdź
   supabase-schema.sql i najnowsze migracje. Który stan jest prawdziwy?
2. Wypisz wynik: SELECT id, name, product FROM subjects WHERE product = 'ldew'
   (albo znajdź to w seedach/migracjach, jeśli nie masz dostępu do bazy).
3. Wypisz WSZYSTKIE miejsca w kodzie, które czytają tabelę `topics`.
   Pełna lista ścieżek plików. Użyj rg, nie zgaduj z pamięci.
4. Wypisz wszystkie miejsca, które czytają tabelę `questions` przy budowaniu
   sesji lub katalogu.
5. Gdzie dokładnie żyje typ parametrów startSession i gdzie jest zapisywany
   study_sessions.mode?
6. Czy jest jakikolwiek mechanizm feature flag? Jak się nazywa konwencja?
7. Czy jest folder supabase/migrations i jaka jest konwencja nazywania plików?

Odpowiedz zwięźle, tabelką gdzie się da. Nie proponuj zmian.
```

> **[BRAMKA]** Przeczytaj odpowiedzi. Jeśli punkt 1 albo 2 wyszedł inaczej,
> niż zakłada plan — powiedz mi, poprawimy plan przed migracją.

---

## KROK 2 — Faza 0a: migracja schematu

SQL jest wklejony w całości, żeby Cursor go nie „poprawiał".

```
Zadanie: migracja schematu pod drugie źródło pytań. ZERO zmian w UI, zero zmian
w zachowaniu aplikacji. Po tym PR-ze użytkownik nie widzi żadnej różnicy.

Utwórz migrację supabase/migrations/<timestamp>_cem_source.sql z DOKŁADNIE
tą treścią. Nie optymalizuj, nie skracaj, nie zmieniaj nazw:

BEGIN;

CREATE TYPE public.question_source AS ENUM ('own', 'cem');

ALTER TABLE public.questions
  ADD COLUMN source              public.question_source NOT NULL DEFAULT 'own',
  ADD COLUMN first_seen_session  text,
  ADD COLUMN repeat_count        smallint NOT NULL DEFAULT 0,
  ADD COLUMN reserve_bucket      smallint,
  ADD COLUMN explanation_status  text NOT NULL DEFAULT 'reviewed';

ALTER TABLE public.questions
  ADD CONSTRAINT questions_explanation_status_chk
  CHECK (explanation_status IN ('missing', 'draft', 'reviewed'));

-- rzutowanie na bigint jest OBOWIĄZKOWE: hashtext() zwraca int4,
-- a abs(-2147483648) w int4 rzuca "integer out of range" i wywala migrację
UPDATE public.questions
SET reserve_bucket = (abs(hashtext(id)::bigint) % 100)::smallint
WHERE reserve_bucket IS NULL;

ALTER TABLE public.questions ALTER COLUMN reserve_bucket SET NOT NULL;

ALTER TABLE public.questions
  ADD COLUMN content_hash text
  GENERATED ALWAYS AS (
    md5(lower(regexp_replace(question_text, '[^[:alnum:]]+', '', 'g')))
  ) STORED;

CREATE INDEX questions_content_hash_idx ON public.questions (content_hash);
CREATE INDEX questions_topic_source_active_idx
  ON public.questions (topic_id, source, is_active);

CREATE TABLE public.cem_sessions (
  id              text PRIMARY KEY,
  product         text    NOT NULL,
  short_code      text    NOT NULL UNIQUE,
  label           text    NOT NULL,
  ordinal         integer,
  held_on         date,
  total_questions integer NOT NULL DEFAULT 0,
  is_published    boolean NOT NULL DEFAULT false,
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX cem_sessions_product_ordinal_idx
  ON public.cem_sessions (product, ordinal) WHERE ordinal IS NOT NULL;

ALTER TABLE public.questions
  ADD CONSTRAINT questions_first_seen_fk
  FOREIGN KEY (first_seen_session) REFERENCES public.cem_sessions(id);

ALTER TABLE public.questions
  ADD CONSTRAINT questions_source_coherence_chk
  CHECK (source = 'cem' OR first_seen_session IS NULL);

CREATE TABLE public.cem_question_occurrences (
  cem_session_id  text    NOT NULL REFERENCES public.cem_sessions(id) ON DELETE CASCADE,
  question_number integer NOT NULL,
  question_id     text    NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  PRIMARY KEY (cem_session_id, question_number)
);

CREATE INDEX cem_occ_question_idx ON public.cem_question_occurrences (question_id);

ALTER TABLE public.topics
  ADD COLUMN is_inbox           boolean NOT NULL DEFAULT false,
  ADD COLUMN question_count_cem integer NOT NULL DEFAULT 0;

ALTER TABLE public.profiles
  ADD COLUMN protect_cem_pool        boolean NOT NULL DEFAULT true,
  ADD COLUMN default_question_source text    NOT NULL DEFAULT 'all';

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_default_source_chk
  CHECK (default_question_source IN ('all', 'cem', 'own'));

ALTER TABLE public.topic_mastery_cache
  ADD COLUMN cem_total   integer NOT NULL DEFAULT 0,
  ADD COLUMN cem_seen    integer NOT NULL DEFAULT 0,
  ADD COLUMN cem_correct integer NOT NULL DEFAULT 0;

ALTER TABLE public.study_sessions
  ADD COLUMN source_filter text NOT NULL DEFAULT 'all';

COMMIT;

Napisz też migrację down, która to wszystko cofa w odwrotnej kolejności.

Ten SQL jest przetestowany na PostgreSQL 16. Jeśli coś się nie wykona,
zgłoś mi błąd — nie „napraw" go po swojemu.

Nie dotykaj w tym PR-ze żadnego pliku .ts ani .tsx.
```

---

## KROK 3 — Faza 0b: funkcje i seed poczekalni

```
Zadanie: funkcje pomocnicze i seed tematów-poczekalni. Ciąg dalszy poprzedniego PR-a.

1. Migracja supabase/migrations/<timestamp>_cem_functions.sql, dokładnie ta treść:

-- CROSS JOIN LATERAL, a NIE podzapytanie z GROUP BY. Temat, który stracił
-- wszystkie pytania, wypadłby z GROUP BY i zachował stary licznik — a to jest
-- dokładnie przypadek poczekalni po zmapowaniu ostatniego pytania.
CREATE OR REPLACE FUNCTION public.refresh_topic_counts(p_topic_ids text[])
RETURNS void LANGUAGE sql SECURITY DEFINER AS $$
  UPDATE public.topics t
  SET question_count     = c.total,
      question_count_cem = c.cem
  FROM unnest(p_topic_ids) AS ids(topic_id)
  CROSS JOIN LATERAL (
    SELECT COUNT(*) FILTER (WHERE q.is_active)                      AS total,
           COUNT(*) FILTER (WHERE q.is_active AND q.source = 'cem') AS cem
    FROM public.questions q
    WHERE q.topic_id = ids.topic_id
  ) c
  WHERE t.id = ids.topic_id;
$$;

CREATE OR REPLACE FUNCTION public.refresh_cem_repeat_counts()
RETURNS void LANGUAGE sql SECURITY DEFINER AS $$
  UPDATE public.questions q
  SET repeat_count = COALESCE(o.n, 0)
  FROM (
    SELECT question_id, COUNT(*)::smallint AS n
    FROM public.cem_question_occurrences
    GROUP BY question_id
  ) o
  WHERE q.id = o.question_id AND q.repeat_count IS DISTINCT FROM o.n;
$$;

2. Seed poczekalni — po jednym temacie na przedmiot LDEW:

INSERT INTO public.topics (id, subject_id, display_order, name, question_count, is_inbox)
VALUES
  ('INBOX-PER', 'ldew-periodontologia',  -1, 'Do przypisania (CEM)', 0, true),
  ...
ON CONFLICT (id) DO UPDATE
  SET name = EXCLUDED.name, is_inbox = true, display_order = -1;

UWAGA: powyższa lista subject_id jest NIEPEŁNA i częściowo zgadywana.
Użyj realnych wartości, które znalazłeś w KROKU 1 (rekonesans). Prefiksy
tematów (PER, SLU, END, ZAC, ORT) weź z realnych topics.id — NIE wyprowadzaj
ich z subjects.id, bo się nie da (ldew-choroby-sluzowki → SLU).

3. Polityki RLS na obie nowe tabele:

ALTER TABLE public.cem_sessions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cem_question_occurrences  ENABLE ROW LEVEL SECURITY;

CREATE POLICY cem_sessions_read ON public.cem_sessions
  FOR SELECT TO authenticated USING (is_published = true);

CREATE POLICY cem_occ_read ON public.cem_question_occurrences
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM public.cem_sessions s
            WHERE s.id = cem_session_id AND s.is_published)
  );

Zapis do tych tabel wyłącznie przez service_role_key, tak jak reszta operacji
admina.

Nadal zero plików .ts/.tsx.
```

---

## KROK 4 — Faza 0c: wykluczenie poczekalni z aplikacji

To jedyny krok Fazy 0, który dotyka kodu. Najbardziej podatny na przeoczenie.

```
Zadanie: wyklucz tematy-poczekalnie (topics.is_inbox = true) ze WSZYSTKICH
miejsc w aplikacji.

To jest zadanie na kompletność, nie na kreatywność. Poczekalnia, która wycieknie
do UI albo do puli pytań ANTARES-a, pokaże studentowi pytania bez przypisanego
tematu — czyli chaos.

Procedura:
1. Odpal: rg -n "from\(['\"]topics['\"]\)|FROM topics|topic_id" --type ts --type tsx
2. Przejrzyj KAŻDE trafienie i zdecyduj, czy to miejsce ma widzieć poczekalnię.
3. Wszędzie, gdzie nie ma — dołóż warunek is_inbox = false.

Miejsca, które na pewno tego wymagają:
- katalog przedmiotów (cache) i loader przedmiotów dla product = 'ldew'
- siatka tematów na stronie przedmiotu
- features/session/server/buildAntaresInteligentnaSession.ts (pula kandydatów)
- features/session/lib/antares/recalculateTopicMastery.ts
- features/session/lib/antares/examReadiness.ts
- katalog pytań
- wszystkie agregaty liczące question_count po przedmiocie

W opisie PR-a wypisz TABELKĘ: plik | linia | czy dołożyłeś warunek | dlaczego.
Także dla miejsc, które ŚWIADOMIE zostawiłeś bez warunku — chcę widzieć,
że je rozważyłeś, a nie przeoczyłeś.

Napisz test, który sprawdza, że pytanie w temacie z is_inbox = true nie trafia
do wyniku buildAntaresInteligentnaSession.
```

---

## KROK 5 — kontrola po Fazie 0

```
Zadanie kontrolne. Nie zmieniaj kodu, chyba że coś nie przejdzie.

Odpal i wklej mi surowe wyniki:

1. SELECT count(*) FROM questions WHERE source = 'own';
   -- musi być równe liczbie pytań sprzed migracji
2. SELECT count(*) FROM questions WHERE reserve_bucket IS NULL;
   -- musi być 0
3. SELECT min(reserve_bucket), max(reserve_bucket),
          round(100.0*count(*) FILTER (WHERE reserve_bucket >= 70)/count(*),1)
   FROM questions;
   -- ostatnia liczba ma być w okolicach 30
4. SELECT id, question_count, question_count_cem, is_inbox
   FROM topics WHERE is_inbox = true;
   -- wszystkie zera
5. Test zeroania licznika:
   - weź dowolny temat testowy, dodaj do niego 2 pytania
   - refresh_topic_counts(ARRAY['<ten temat>'])  → licznik = 2
   - przenieś oba pytania do innego tematu
   - refresh_topic_counts(ARRAY['<ten temat>'])  → licznik MUSI być 0
   Jeśli zostało 2 — funkcja jest napisana źle, popraw na CROSS JOIN LATERAL.

Potem, w aplikacji:
6. Otwórz siatkę przedmiotów. Czy liczby są IDENTYCZNE jak przed migracją?
7. Odpal sesję inteligentną od początku do końca. Czy działa bez zmian?
8. Screenshot siatki tematów jednego przedmiotu — czy poczekalnia jest niewidoczna?

Jeśli którykolwiek punkt nie przechodzi — napisz który i dlaczego, ZANIM
cokolwiek naprawisz.
```

> **[BRAMKA]** Dopiero po zielonej kontroli idź dalej. Faza 0 jest fundamentem —
> błąd tutaj rozlewa się na wszystko.

---

## KROK 6 — Faza 1a: import arkusza CEM

```
Zadanie: importer arkusza CEM do poczekalni. Wymaga wdrożonej Fazy 0.

Wejście: JSON, tablica obiektów
{ number: int, question_text: string, options: {a,b,c,d,e}, correct_option_id: 'a'..'e',
  explanation?: string }
plus metadane arkusza: cem_session_id, short_code, subject_id.

Logika, po kolei dla każdego pytania:

1. Policz odcisk: md5(lower(regexp_replace(question_text,'[^[:alnum:]]+','','g')))
2. Poszukaj istniejącego pytania o tym content_hash i is_active = true.
3. Zachowaj się wg wyniku — TRZY różne przypadki, nie dwa:

   BRAK TRAFIENIA
     → INSERT nowego pytania:
        id          = 'cem-{short_code}-{numer, 3 cyfry, LPAD}'
        topic_id    = poczekalnia przedmiotu (INBOX-XXX)
        source      = 'cem'
        first_seen_session = cem_session_id
        explanation_status = 'missing' gdy brak wyjaśnienia, inaczej 'draft'
        reserve_bucket = (abs(hashtext(id)::bigint) % 100)::smallint
     → INSERT wiersza do cem_question_occurrences

   TRAFIENIE, source = 'cem'
     → NIE wstawiaj pytania. Wstaw TYLKO occurrence.
       To jest pytanie powtórzone między sesjami. Duplikat wiersza w questions
       dałby dwie karty FSRS na jedną wiedzę.

   TRAFIENIE, source = 'own'
     → NIE podejmuj decyzji automatycznie. Wstaw pytanie CEM jako nowy wiersz
       (ono jest kanoniczne), a autorskie DODAJ DO RAPORTU kolizji.
       Człowiek zdecyduje, czy je wyłączyć.

4. ID pytania numerujesz Z ARKUSZA. Nie używaj ROW_NUMBER() ani CTE
   z self-numbering — numer w arkuszu jest daną, nie artefaktem.
5. Na końcu importu zawołaj refresh_topic_counts(<poczekalnia>)
   i refresh_cem_repeat_counts().
6. ON CONFLICT (id) DO UPDATE — ale NIGDY nie ustawiaj tam is_active.

Raport z importu: ile nowych, ile powtórzeń, lista kolizji z pytaniami autorskimi.

TEST OBOWIĄZKOWY: import tego samego arkusza dwa razy pod rząd musi dać
identyczny stan bazy. Żadnych duplikatów, repeat_count bez zmian. Napisz go.
```

---

## KROK 7 — Faza 1b: panel mapowania

```
Zadanie: panel /admin/cem/inbox do przypisywania pytań CEM do tematów.

To narzędzie robocze, nie produkt. Ma być szybkie, nie ładne.

Widok:
- wybór przedmiotu
- lista pytań z topic_id danej poczekalni, po jednym na ekranie
- treść pytania + pięć opcji (skrótowo, żeby dało się rozpoznać temat)
- oznaczenie: numer w arkuszu i sesja
- dropdown z tematami przedmiotu (is_inbox = false, ORDER BY display_order)
- podpowiedź: trzy najlepiej pasujące tematy z punktacją

Podpowiedź tematu: ts_rank na to_tsvector('simple', question_text) przeciwko
topics.name + topics.knowledge_card. Prosto. ŻADNYCH embeddingów w tej wersji.

Obsługa klawiatury — to jest wymóg, nie ozdoba. Przy 200 pytaniach na arkusz
to różnica między dwiema godzinami a dwudziestoma minutami:
- klawisze 1-9 → przypisz do N-tego tematu z listy
- Enter → zapisz i przejdź do następnego
- S → pomiń
- Backspace → cofnij ostatnie przypisanie

Zapis:
  UPDATE questions SET topic_id = $nowy WHERE id = $id;
  SELECT refresh_topic_counts(ARRAY[$nowy, $poczekalnia]);

UWAGA: refresh MUSI objąć OBA tematy. Zapomnienie o poczekalni to najczęstszy
błąd w tym miejscu — licznik poczekalni zostanie zawyżony na zawsze.

Dostęp: ROTA_OWNER_IDS, tak jak reszta admina.
```

---

## KROK 8 — kontrola po Fazie 1

```
Zadanie kontrolne. Pokaż mi wyniki, nie opis.

1. Zaimportuj testowy arkusz (10 pytań). Wklej raport.
2. Zaimportuj TEN SAM arkusz drugi raz. Pokaż, że nic się nie zmieniło:
   SELECT count(*) FROM questions WHERE source='cem';
   SELECT question_id, count(*) FROM cem_question_occurrences GROUP BY 1;
3. Zaimportuj drugi arkusz, w którym 3 pytania są kopiami z pierwszego.
   Pokaż, że powstały tylko nowe pytania, a powtórzonym repeat_count = 2.
4. SELECT id, repeat_count FROM questions WHERE repeat_count > 1;
5. Sprawdź, że pytania z poczekalni NIE pojawiają się:
   - w sesji inteligentnej
   - w nauce klasycznej
   - w katalogu pytań
   Pokaż zapytania, którymi to sprawdziłeś.
6. Zmapuj 5 pytań przez panel. Pokaż liczniki OBU tematów przed i po.
7. Przejdź 20 pytań w panelu bez użycia myszy. Powiedz, ile to zajęło.
```

---

## KROK 9 — Faza 2a: filtr źródła

```
Zadanie: filtr źródła pytań w UI. Wymaga Faz 0 i 1.

Makieta pokazująca docelowe zachowanie (klikalna, przełącz segmenty i patrz,
co się przelicza):
https://claude.ai/code/artifact/244cfcf2-a6da-4888-849e-6dd74894fd24

ZASADA NADRZĘDNA, przeczytaj dwa razy:
Źródło to FILTR, nie tryb nauki. NIE dodajesz czwartej karty obok
"Inteligentna sesja / Nauka klasyczna / Katalog pytań". Modal działu zostaje
strukturalnie taki sam — dochodzi jeden pasek, nic więcej. Jeśli kusi Cię
zrobienie z tego kafla albo zakładki, wróć do tego akapitu.

Zakres:
1. Typ: export type QuestionSource = 'all' | 'cem' | 'own';
2. Stan: Zustand z persist (macie ten wzorzec), plus odczyt z URL ?src=cem.
   URL wygrywa nad store'em przy pierwszym renderze. Wartość początkowa
   z profiles.default_question_source.
3. Komponent SourceFilter na Radix ToggleGroup. Trzy segmenty, każdy
   z licznikiem: "Wszystkie 424 | CEM 41 | Autorskie 383".
   Liczniki liczone SERWEROWO z topics.question_count i question_count_cem
   zagregowanych po przedmiocie. Licznik, który kłamie, jest gorszy niż
   brak licznika — nie licz go na froncie.
4. Podpięcie:
   - strona przedmiotu: filtr pod H1, przelicza kafle tematów, "Dostępnych
     pytań" i karty statystyk
   - modal działu: pasek "Źródło pytań" z podpisem "dziedziczone ze strony
     przedmiotu" + możliwość nadpisania lokalnie
   - katalog pytań: filtr źródła + filtr sesji CEM + "tylko powtarzalne"
   - startSession: nowy parametr source, zapisywany do study_sessions.source_filter
   - ustawienia: default_question_source i protect_cem_pool

Całość za flagą NEXT_PUBLIC_FEATURE_CEM_SOURCE. Przy false wszystko wygląda
i działa jak przed zmianą.
```

---

## KROK 10 — Faza 2b: badge i stany chude

```
Zadanie: badge źródła na pytaniu + obsługa stanów chudych. Ciąg dalszy Fazy 2.

CZĘŚĆ 1 — badge

Komponent QuestionSourceBadge, renderowany nad trzonem pytania w sesji
i przy każdym wierszu katalogu:

  pytanie CEM   → złota pigułka: "CEM · Jesień 2021 · nr 87"
                  + druga pigułka "Powtarzało się 3×", TYLKO gdy repeat_count > 1
  pytanie własne → miętowa pigułka: "Autorskie"

Sesję i numer bierz z first_seen_session (PIERWSZE wystąpienie, nie ostatnie)
i z cem_question_occurrences.

CZĘŚĆ 2 — stany chude

To nie jest opcjonalne. Pokrycie bazy CEM jest nierówne: są działy z dwoma
pytaniami CEM. Bez tego filtr prowadzi w ślepy zaułek i użytkownik ląduje
na pustym ekranie.

Trzy reguły:

1. Dostępnych < 5 przy filtrze CEM → pasek informacyjny w modalu działu:
   "W tym dziale mamy tylko N pytań CEM" + przełącznik "Uzupełnij autorskimi",
   DOMYŚLNIE WŁĄCZONY. Po włączeniu skład sesji to N pytań CEM + reszta autorskich,
   i napisz to wprost pod pigułkami: "Skład sesji: 2 pytania CEM + 8 autorskich".
2. Pigułka liczby pytań większa niż dostępna pula → wyszarzona i przekreślona,
   NIE ukryta. Użytkownik ma widzieć, dlaczego nie może wybrać 50.
   Jednocześnie: jeśli aktualnie wybrana liczba stała się niedostępna,
   przestaw wybór na ∞. Nie zostawiaj stanu "nic nie zaznaczone".
3. Dostępnych = 0 → kafel tematu wyszarzony, podpis "Brak pytań CEM",
   przycisk nieaktywny. Nigdy pustego ekranu po kliknięciu.

Pokaż mi screeny trzech stanów: pełnego, chudego (2 pytania) i pustego.
```

---

## KROK 11 — kontrola po Fazie 2

```
Zadanie kontrolne, głównie klikane. Pokaż screeny.

1. Przełącz filtr na stronie przedmiotu. Czy przeliczają się WSZYSTKIE liczby:
   kafle tematów, "Dostępnych pytań", karty statystyk, licznik przy segmencie?
   Jeśli którakolwiek liczba została stara — to jest bug.
2. Ustaw filtr na CEM, przeładuj stronę. Czy filtr przeżył?
3. Skopiuj URL, otwórz w nowej karcie. Czy filtr się zgadza?
4. Wejdź w dział z małą liczbą pytań CEM. Czy pokazał się pasek z przełącznikiem?
   Przełącz go w obie strony — czy skład sesji i treść przycisku się zmieniają?
5. Wybierz 50 pytań, przełącz źródło na CEM (gdzie jest ich mniej niż 50).
   Czy pigułka 50 się przekreśliła I czy wybór przeskoczył na coś dostępnego?
6. Wejdź w dział z 0 pytań CEM przy filtrze CEM. Czy da się wystartować pustą
   sesję? Nie powinno.
7. Znajdź pytanie z repeat_count > 1. Czy badge pokazuje pierwsze wystąpienie
   i czy jest pigułka "Powtarzało się"?
8. Ustaw NEXT_PUBLIC_FEATURE_CEM_SOURCE=false. Czy aplikacja wygląda dokładnie
   jak przed Fazą 2?
```

---

## KROK 12 — Faza 3a: ANTARES respektuje źródło

```
Zadanie: silnik doboru pytań respektuje filtr źródła i chroni pulę CEM.
Wymaga Faz 0-2.

1. features/session/server/buildAntaresInteligentnaSession.ts
   Do zapytań budujących pulę kandydatów (due / new / leech) dołóż:
     AND ($source = 'all' OR q.source = $source::question_source)
     AND t.is_inbox = false

   urgencyScore.ts i newQuestionPriority.ts ZOSTAJĄ BEZ ZMIAN. Filtr zawęża
   pulę, nie zmienia rankingu. To jest ważne: gdybyś zmienił ranking, trzeba by
   rekalibrować całą heurystykę i nie dałoby się odróżnić, co poprawiło wynik.

2. features/session/lib/antares/sessionComposer.ts — ochrona rezerwy.
   Przy budowie puli nowych (niewidzianych) pytań, gdy profiles.protect_cem_pool
   jest true i wybrane źródło NIE jest 'cem':
     odfiltruj pytania gdzie source = 'cem' AND reserve_bucket >= 70

   Rezerwa jest odblokowana, gdy zachodzi którykolwiek z warunków:
     - użytkownik jawnie wybrał filtr 'cem' (świadoma decyzja, nie blokujemy)
     - mastery_score tematu > 0.7
     - do profiles.exam_date zostało <= 14 dni

   Te trzy warunki zamknij w JEDNEJ nazwanej funkcji isCemReserveUnlocked().
   Nie rozsypuj trzech if-ów po composerze — za pół roku nikt nie będzie
   wiedział, gdzie ich szukać.

3. Zapisuj wybrane źródło do study_sessions.source_filter przy starcie sesji.

NIE dotykaj examReadiness.ts. Dodaj tam tylko komentarz:
// TODO: gdy baza CEM przekroczy ~150 pytań na przedmiot, rozważyć
// readiness = 0.6 * mastery_ogólne + 0.4 * trafność_CEM.
// Przy 41 pytaniach próbka jest za mała, żeby cokolwiek znaczyła.
```

---

## KROK 13 — Faza 3b: statystyki per źródło

```
Zadanie: rozbicie trafności na CEM i autorskie.

1. features/session/lib/antares/recalculateTopicMastery.ts — dolicz trzy pola
   do topic_mastery_cache:
     cem_total   = liczba aktywnych pytań CEM w temacie
     cem_seen    = liczba RÓŻNYCH pytań CEM, na które user odpowiedział
     cem_correct = liczba poprawnych odpowiedzi na pytania CEM

   mastery_score, avg_retrievability i weakness_rank licz DALEJ ze wszystkiego.
   Nie zmieniaj ich definicji. Wycinek CEM jest OBOK, nie ZAMIAST.

2. UI statystyk — karta "Trafność według źródła":

     CEM        72%   18 z 25 pytań
     Autorskie  64%   154 z 241 pytań

     Pula CEM: wykorzystano 25 z 96 pytań · 29 chronionych

   Pod kartą umieść dosłownie ten podpis:
   "Trafność na pytaniach CEM przewiduje wynik egzaminu. Trafność na autorskich
   mierzy, ile już umiesz. To dwie różne rzeczy i dlatego nie sumujemy ich
   w jedną liczbę."

   Autorskie liczysz jako całość minus CEM. Nie dodawaj osobnych liczników
   do bazy.

3. Nie sumuj tych dwóch procentów w jedną liczbę nigdzie w UI.
```

---

## KROK 14 — kontrola po Fazie 3

```
Zadanie kontrolne.

1. Odpal sesję z filtrem CEM. Czy WSZYSTKIE pytania w sesji mają source='cem'?
   Pokaż zapytanie po session_answers.
2. Odpal sesję z filtrem "wszystkie" przy protect_cem_pool = true.
   Czy w wynikach nie ma ani jednego pytania z reserve_bucket >= 70?
3. Ustaw exam_date na za 10 dni. Odpal sesję ponownie. Czy rezerwa się odblokowała?
4. Ustaw protect_cem_pool = false. Czy rezerwa jest dostępna?
5. Porównaj mastery_score tego samego tematu przed i po tym PR-ze
   przy tych samych danych. MUSI być identyczny. Jeśli się zmienił,
   zmieniłeś definicję — cofnij.
6. Pokaż wynik: SELECT topic_id, cem_total, cem_seen, cem_correct
   FROM topic_mastery_cache WHERE user_id = '<testowy>';
7. Screen karty statystyk.
```

---

## KROK 15 — Faza 4: Egzaminy CEM

Dopiero gdy Fazy 0–3 są na produkcji i pooddychały tydzień.

```
Zadanie: tryb "Egzaminy CEM" — całe arkusze rozwiązywane na czas.
Wymaga Faz 0-3 na produkcji.

Przeczytaj sekcję 7 planu w docs/PLAN-CEM.md.

Wzoruj się na module OSCE — macie tam gotowy wzorzec sesji z timerem
i progiem zdawalności (osce_simulations, osce_station_results, OSCESimulation.tsx).
Nie wymyślaj tego od zera.

Zakres:
1. Pozycja "Egzaminy CEM" w sidebarze → trasa /egzaminy
2. Lista arkuszy z cem_sessions WHERE is_published, z wynikiem ostatniego podejścia
3. Karta "Próba generalna": 200 losowych pytań z całej bazy CEM,
   Z REZERWĄ WŁĄCZNIE — to jest to, po co rezerwa istnieje
4. Tryb sesji 'egzamin': pytania jednego arkusza w kolejności question_number,
   timer, BEZ natychmiastowego feedbacku, wynik dopiero na końcu
5. skipFsrs: true — dokładnie jak w trybie 'przeglad'. Egzamin próbny to POMIAR,
   nie nauka; nie może rozjechać harmonogramu powtórek. To jest krytyczne.
6. Tabela cem_attempts (user_id, cem_session_id, started_at, finished_at,
   correct_count, total, passed) — na wzór osce_simulations

Próg zaliczenia i liczbę pytań w arkuszu wezmę Ci z realnych danych LDEW,
zapytaj mnie o nie przed implementacją punktu 6.
```

---

## Prompty awaryjne

Wklej, kiedy coś idzie nie tak.

### Cursor zaczął robić rzeczy spoza zakresu

```
Stop. Wyszedłeś poza zakres zadania. Wypisz mi listę wszystkich plików,
które zmieniłeś, i przy każdym jedno zdanie: czy ta zmiana należała
do zadania, o które prosiłem. Potem cofnij wszystko, co nie należało.
Nie tłumacz, dlaczego to była dobra zmiana — ma być osobny PR albo wcale.
```

### Coś się zepsuło po deployu

```
Coś się zepsuło. Zanim cokolwiek naprawisz:
1. Wypisz DOKŁADNY objaw — co widzi użytkownik, jaki błąd w logach.
2. Wypisz trzy najbardziej prawdopodobne przyczyny, uszeregowane.
3. Dla każdej: jednym zapytaniem albo jedną komendą sprawdź, czy to ona.
4. Dopiero potem proponuj fix.

Nie zgaduj i nie "napraw na wszelki wypadek" trzech rzeczy naraz —
wtedy nie wiadomo, która pomogła.
```

### Liczniki się rozjechały

```
Liczniki pytań się nie zgadzają. Diagnostyka, po kolei:

SELECT t.id, t.question_count AS w_tabeli,
       (SELECT count(*) FROM questions q
        WHERE q.topic_id = t.id AND q.is_active) AS naprawde,
       t.question_count_cem AS cem_w_tabeli,
       (SELECT count(*) FROM questions q
        WHERE q.topic_id = t.id AND q.is_active AND q.source='cem') AS cem_naprawde
FROM topics t
WHERE t.question_count <> (SELECT count(*) FROM questions q
                           WHERE q.topic_id = t.id AND q.is_active);

Wklej wynik. Potem: SELECT refresh_topic_counts(ARRAY(SELECT id FROM topics));
i pokaż, czy tabela jest pusta po ponownym odpaleniu diagnostyki.

Jeśli po refreshu dalej się rozjeżdża — funkcja refresh_topic_counts jest
napisana źle. Sprawdź, czy używa CROSS JOIN LATERAL, a nie podzapytania
z GROUP BY.
```

### Chcesz cofnąć fazę

```
Cofamy ostatnią fazę. Procedura:
1. Wypisz, które migracje wchodzą w skład tej fazy.
2. Pokaż mi ich migracje down i powiedz, czy któraś jest destrukcyjna
   (czy cofnięcie kasuje dane, których nie da się odtworzyć).
3. NIE odpalaj nic, dopóki nie potwierdzę.
```

### Cursor twierdzi, że coś działa, a nie masz pewności

```
Nie chcę opisu, chcę dowód. Dla każdego punktu, który uznałeś za zrobiony,
pokaż mi JEDNO z trzech:
- wynik zapytania SQL, wklejony surowo
- output testu, który przechodzi
- screenshot

Punkty bez dowodu traktuję jako niezrobione.
```
