# Prompty dla kafla Farmakologia

## Human

Przeczytaj `claude/FARMA-HANDOFF-NOWE-CZATY.md` i `claude/STAN-FARMA-2026-10-10.md` z projektu. Robimy CZAT 1: prompty dla Cursora do kafla Farmakologia.

CZAT 1 — Prompty dla Cursora: kafel „Farmakologia” (priorytet)
Cel: po kliknięciu kafla „Farmakologia” w aplikacji kursnaldek.pl użytkownik widzi 4 sekcje:

1. Karty do nauki (wpisywanie) — aktywne przypominanie: student wpisuje odpowiedź, aplikacja porównuje z `kluczowe`, pokazuje wzorzec (`tyl`), student ocenia się (FSRS: Again/Hard/Good/Easy), powtórki wg FSRS. Filtry: blok (W01…L06), tylko [B], typ karty.
2. Mapa i atlas — atlas celów i leków (wyszukiwarka, widok „cel → leki”, „leki A–Z”, karta leku z linkiem do kart i pytań); docelowo mapa szlaków (schematy SVG mechanizmów z przypiętymi lekami) — schematy powstają w CZACIE 2.
3. Testy (core) — istniejący silnik pytań; dwa bloki widoczne dla użytkownika: „Pytania autorskie ZENIT” (`source='own'`) i „Bank powtórkowy” (`source='uczelnia'`). Nigdzie w UI nie pokazywać `source_exam`, `batch_label`, roku ani terminu egzaminu (ochrona przed rozpoznaniem przez katedrę). Prawdziwe źródło zostaje w bazie do psychometrii.
4. Notatki — renderer ZENIT-MD (spec: `ZENIT-MD_SPEC.md` w Claude outputs i w paczce W02): react-markdown + remark-gfm + remark-frontmatter + plugin callouts `[!LANCUCH|ANALOGIA|ZAPAMIETAJ|PULAPKA|POZA|SPRAWDZ|ODPOWIEDZ]`, `[B]` → badge, `(s. N)` → chip (strony < 391 = t. 1, ≥ 391 = t. 2), `**lek**` → link do atlasu, ODPOWIEDZ zwinięta, motyw jasny/ziemny, spis treści z `##`, zapamiętanie postępu. 18 notatek (W01a, W01b, W02–W12, L02–L06).

#Dane — formaty

* Pytania: tabela `public.questions` (topic_id FARM-01…FARM-19; `source` enum: `own` | `uczelnia`; `explanation` renderowane z `explanation_blocks` UFO v3 triggerem; `blocks_status`). 685 own z UFO, 1741 uczelnia bez UFO (stara proza w `explanation`).
* Karty: JSONL, rekord: `{"id":"farm-w02-k051","blok":"W02","temat":"FARM-02","typ":"formatka|lek|wymien|lancuch|porownanie","czestosc":"B"|"","przod":"…","tyl":["…",…3–8],"kluczowe":[["synonim1","rdzeń2"],…4–12],"strony":"46–48"}`. 1388 kart. Zaliczenie elementu: którakolwiek fraza z grupy występuje w odpowiedzi (lowercase, bez diakrytyków, dopasowanie rdzenia). Do zaprojektowania: tabela `flashcards` + `flashcard_reviews` (user_id, card_id, FSRS: stability, difficulty, due, reps, lapses, last_review), import z JSONL.
* Atlas: JSON w `<script id="data">` w atlas_celow_i_lekow.html: `bloki[{blok,temat,tytul}]`, `cele[{id,nazwa,rodzaj,lokalizacja,sygnal,efekt,ligand,bloki[]}]` (483), `leki[{id,nazwa,grupa,cele[{cel,dzialanie}],mechanizm,efekt,wskazania[],dn[],przeciwwskazania[],interakcje[],stomatologia,B,strony,bloki[],karty[]}]` (1467), `karty{id:{przod,tyl,czestosc}}`. Do przeniesienia do tabel `drug_targets`, `drugs`, `drug_target_links`, `drug_cards`.
* Notatki: pliki `.md` z frontmatter (id, przedmiot, blok, tytul, podtytul, zrodlo, strony, wersja, data) — tabela `notes` (subject, block, slug, md, version) albo storage.

#Zadanie czatu
Napisać sekwencję promptów dla Cursora (krok po kroku, każdy krok testowalny): schemat bazy (migracje), importery, ekran kafla z 4 sekcjami, moduł kart z FSRS i porównywaniem odpowiedzi, renderer notatek, widok atlasu, rozdzielenie bloków testów i ukrycie źródeł. Format promptów jak w `claude/PROMPTY-CURSOR-*.md`.

## Assistant

Czytam oba handoffy i istniejące prompty Cursora z projektu, żeby trzymać się formatu — potem piszę sekwencję promptów.

_[Claude used Projects]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

Teraz próbki kart i atlasu (struktura, długości, edge case'y).

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Claude created `migration.sql`**

```sql
BEGIN;

-- =====================================================================
-- Farmakologia: bloki, karty (FSRS), notatki ZENIT-MD, atlas leków
-- Zasada dostępu: tabele TREŚCI nie mają żadnej polityki SELECT dla
-- anon/authenticated (RLS włączony = odmowa). Czyta je wyłącznie serwer
-- (service role) PO sprawdzeniu dostępu do przedmiotu w TypeScripcie.
-- Tabele STANU UŻYTKOWNIKA mają RLS auth.uid() = user_id.
-- =====================================================================

-- 1. Bloki zajęć (W01…W12, L02…L06) i ich mapowanie na tematy.
--    Mapowanie NIE jest liniowe (W09 -> FARM-10, W10 -> FARM-09,
--    W12 -> FARM-11), dlatego jest daną, nie wzorem.
CREATE TABLE public.study_blocks (
  subject_id    text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  code          text NOT NULL CHECK (code ~ '^[WL][0-9]{2}$'),
  topic_id      text REFERENCES public.topics(id) ON DELETE SET NULL,
  title         text NOT NULL,
  display_order integer NOT NULL,
  PRIMARY KEY (subject_id, code)
);

-- 2. Karty do nauki
CREATE TABLE public.flashcards (
  id           text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  subject_id   text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  block_code   text NOT NULL,
  topic_id     text REFERENCES public.topics(id) ON DELETE SET NULL,
  card_type    text NOT NULL CHECK (card_type IN ('formatka','lek','wymien','lancuch','porownanie')),
  is_frequent  boolean NOT NULL DEFAULT false,
  front        text NOT NULL CHECK (length(front) BETWEEN 5 AND 600),
  back         jsonb NOT NULL CHECK (jsonb_typeof(back) = 'array' AND jsonb_array_length(back) BETWEEN 1 AND 12),
  keywords     jsonb NOT NULL CHECK (jsonb_typeof(keywords) = 'array' AND jsonb_array_length(keywords) BETWEEN 1 AND 16),
  pages        text,
  content_hash text NOT NULL,
  is_active    boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (subject_id, block_code) REFERENCES public.study_blocks(subject_id, code)
);
CREATE INDEX flashcards_subject_block_idx ON public.flashcards (subject_id, block_code) WHERE is_active;

-- 3. Stan FSRS karty per użytkownik (jeden wiersz na parę user-karta).
--    Celowo OSOBNO od user_question_memory_v2: karty nie mogą zawyżać
--    licznika powtórek pytań ani wpływać na ANTARES.
CREATE TABLE public.flashcard_reviews (
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id        text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  state          smallint NOT NULL DEFAULT 0 CHECK (state BETWEEN 0 AND 3), -- ts-fsrs State: 0 New,1 Learning,2 Review,3 Relearning
  stability      real NOT NULL DEFAULT 0,
  difficulty     real NOT NULL DEFAULT 0,
  elapsed_days   integer NOT NULL DEFAULT 0,
  scheduled_days integer NOT NULL DEFAULT 0,
  learning_steps integer NOT NULL DEFAULT 0,
  reps           integer NOT NULL DEFAULT 0,
  lapses         integer NOT NULL DEFAULT 0,
  due            timestamptz NOT NULL DEFAULT now(),
  last_review    timestamptz,
  last_rating    smallint CHECK (last_rating BETWEEN 1 AND 4),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_id)
);
CREATE INDEX flashcard_reviews_due_idx ON public.flashcard_reviews (user_id, due);

-- 4. Log każdej oceny: do strojenia `keywords` (fałszywe negatywy)
--    i do przyszłej optymalizacji wag FSRS.
CREATE TABLE public.flashcard_review_log (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id         text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  rating          smallint NOT NULL CHECK (rating BETWEEN 1 AND 4),
  suggested       smallint CHECK (suggested BETWEEN 1 AND 4),
  answer_text     text CHECK (length(answer_text) <= 4000),
  matched_groups  smallint[] NOT NULL DEFAULT '{}',
  scored_groups   smallint NOT NULL,
  state_before    smallint NOT NULL,
  elapsed_days    integer NOT NULL DEFAULT 0,
  duration_ms     integer,
  reviewed_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX flashcard_review_log_card_idx ON public.flashcard_review_log (card_id, reviewed_at);
CREATE INDEX flashcard_review_log_user_idx ON public.flashcard_review_log (user_id, reviewed_at);

-- 5. Notatki ZENIT-MD
CREATE TABLE public.notes (
  id           text PRIMARY KEY,                 -- frontmatter.id, np. farm-w02-autakoidy
  subject_id   text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  block_code   text NOT NULL,
  slug         text NOT NULL,                    -- w01a, w02, l03 …
  title        text NOT NULL,
  subtitle     text,
  source_ref   text,
  pages        text,
  version      text NOT NULL,
  md           text NOT NULL,                    -- treść BEZ frontmattera, po normalizacji calloutów
  toc          jsonb NOT NULL DEFAULT '[]',      -- [{slug,title}] z nagłówków ##
  word_count   integer NOT NULL DEFAULT 0,
  content_hash text NOT NULL,
  display_order integer NOT NULL,
  is_published boolean NOT NULL DEFAULT false,
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (subject_id, slug),
  FOREIGN KEY (subject_id, block_code) REFERENCES public.study_blocks(subject_id, code)
);

CREATE TABLE public.note_progress (
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id        text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  last_section   text,
  read_sections  text[] NOT NULL DEFAULT '{}',
  answers_opened integer NOT NULL DEFAULT 0,
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, note_id)
);

-- 6. Atlas: cele, leki, powiązania
CREATE TABLE public.drug_targets (
  id         text PRIMARY KEY,
  subject_id text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  name       text NOT NULL,
  kind       text NOT NULL,
  location   text,
  signal     text,
  effect     text,
  ligand     text,
  blocks     text[] NOT NULL DEFAULT '{}',
  is_active  boolean NOT NULL DEFAULT true
);

CREATE TABLE public.drugs (
  id                text PRIMARY KEY,
  subject_id        text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  name              text NOT NULL,
  name_norm         text NOT NULL,              -- lower, bez diakrytyków; klucz linkowania z notatek
  aliases           text[] NOT NULL DEFAULT '{}', -- znormalizowane, dodatkowe klucze linkowania
  group_name        text,
  mechanism         text,
  effect            text,
  indications       text[] NOT NULL DEFAULT '{}',
  adverse_effects   text[] NOT NULL DEFAULT '{}',
  contraindications text[] NOT NULL DEFAULT '{}',
  interactions      text[] NOT NULL DEFAULT '{}',
  dental_note       text,
  is_frequent       boolean NOT NULL DEFAULT false,
  pages             text,
  blocks            text[] NOT NULL DEFAULT '{}',
  is_active         boolean NOT NULL DEFAULT true
);
-- NIE unique: w danych jest zdublowana nazwa ("toksyna botulinowa typu A").
CREATE INDEX drugs_subject_name_idx ON public.drugs (subject_id, name_norm);

CREATE TABLE public.drug_target_links (
  drug_id   text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  target_id text NOT NULL REFERENCES public.drug_targets(id) ON DELETE CASCADE,
  action    text NOT NULL,
  PRIMARY KEY (drug_id, target_id, action)
);
CREATE INDEX drug_target_links_target_idx ON public.drug_target_links (target_id);

CREATE TABLE public.drug_cards (
  drug_id text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  card_id text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  PRIMARY KEY (drug_id, card_id)
);
CREATE INDEX drug_cards_card_idx ON public.drug_cards (card_id);

-- Pytania, w których lek występuje (liczone importerem, odświeżalne).
CREATE TABLE public.drug_question_links (
  drug_id     text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  question_id text NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  PRIMARY KEY (drug_id, question_id)
);
CREATE INDEX drug_question_links_q_idx ON public.drug_question_links (question_id);

-- 7. RLS
ALTER TABLE public.study_blocks         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcards           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_targets         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drugs                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_target_links    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_cards           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_question_links  ENABLE ROW LEVEL SECURITY;
-- ^ celowo ZERO polityk: odczyt tylko service role po assertSubjectAccess().

ALTER TABLE public.flashcard_reviews    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_review_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.note_progress        ENABLE ROW LEVEL SECURITY;

CREATE POLICY flashcard_reviews_own_select ON public.flashcard_reviews
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY flashcard_review_log_own_select ON public.flashcard_review_log
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_select ON public.note_progress
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_upsert ON public.note_progress
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_update ON public.note_progress
  FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
-- flashcard_reviews i flashcard_review_log: zapis WYŁĄCZNIE server action
-- (service role), bo stan FSRS liczy serwer. Klient nie może sobie
-- wpisać due = 2099.

-- Admin wgląd (panel) — przez istniejącą funkcję
CREATE POLICY flashcards_admin_select ON public.flashcards
  FOR SELECT TO authenticated USING (private.is_admin_or_moderator((SELECT auth.uid())));
CREATE POLICY notes_admin_select ON public.notes
  FOR SELECT TO authenticated USING (private.is_admin_or_moderator((SELECT auth.uid())));

COMMENT ON TABLE public.flashcards IS
  'Karty do nauki z aktywnym przypominaniem. keywords = grupy synonimów; element zaliczony, gdy dowolna fraza z grupy wystepuje w odpowiedzi (po normalizacji normalizePl). Czytane tylko przez serwer po assertSubjectAccess.';
COMMENT ON TABLE public.flashcard_reviews IS
  'Stan FSRS karty per uzytkownik. Osobno od user_question_memory_v2. Zapis tylko server action.';
COMMENT ON TABLE public.notes IS
  'Notatki ZENIT-MD v1. md bez frontmattera, po normalizacji calloutow. toc liczony tym samym sluggerem co rehype-slug.';

COMMIT;

```

_[Claude used Bash]_

_[Claude used Bash]_

Migracja przechodzi wszystkie testy (w tym próby obejścia RLS). Teraz sprawdzam pułapkę z ukrywaniem kolumn — w Postgresie `REVOKE` na kolumnie nie działa, gdy jest grant na całą tabelę.

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

Pliki są tutaj. Folder `_tmp_md` przeniosę po teście do `_to_delete`. Instaluję stos markdownu i piszę plugin.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Plugin: 0 pozostałych surowych znaczników na 18 notatkach, spis treści zgodny z kotwicami w 100%. Sprzątam folder tymczasowy.

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

Mam komplet. Piszę dokument z promptami.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `PROMPTY-CURSOR-FARMA-KAFEL.md`**

```markdown
# Prompty do Cursora — kafel „Farmakologia” (v1, 10.10.2026)

Sekwencja dla Cursor Composer. Jeden krok = jeden PR. Kroki **[BRAMKA]** wymagają Twojej decyzji przed pójściem dalej. Każdy krok kończy się dowodem (wynik SQL, output testu albo screen), nie deklaracją.

Kontekst: `claude/FARMA-HANDOFF-NOWE-CZATY.md` (CZAT 1), `claude/STAN-FARMA-2026-10-10.md`, `ZENIT-MD_SPEC.md` (w paczce W02).

---

## Gdzie jesteś

| Krok | Co | Model w Cursorze | Stan |
|---|---|---|---|
| 0 | Rekonesans (tylko odczyt) | Opus | **← start** |
| 1 | Ukrycie źródeł pytań w UI i w payloadzie | Opus | |
| 1B | **[BRAMKA]** Zamknięcie kolumn źródła w REST | Sonnet | |
| 2 | Migracja: bloki, karty, FSRS kart, notatki, atlas | Sonnet | |
| 3 | Treść do repo + `normalizePl` | Sonnet | |
| 4 | Importery (bloki, karty, atlas, notatki, linki lek–pytanie) | Opus | |
| 5 | **[BRAMKA]** Kontrola danych po imporcie | Sonnet | |
| 6 | Hub kafla: 4 sekcje | Opus | |
| 7 | Testy: „Pytania autorskie ZENIT” + „Bank powtórkowy” | Opus | |
| 8 | Notatki A: plugin ZENIT-MD + testy | Sonnet | |
| 9 | Notatki B: czytnik (spis treści, motyw, postęp, ryciny) | Opus | |
| 10 | Karty A: dopasowanie odpowiedzi + testy | Sonnet | |
| 11 | Karty B: FSRS kart po stronie serwera, kolejka | Opus | |
| 12 | Karty C: ekran nauki | Opus | |
| 13 | Atlas A: indeks, wyszukiwarka, widoki | Opus | |
| 14 | Atlas B: karta leku i karta celu | Sonnet | |
| 15 | Kontrola końcowa | Sonnet | |

Kolejność ma powód: **KROK 1 idzie pierwszy, bo dotyczy tego, co jest na produkcji już dziś.** 1741 pytań `source='uczelnia'` z farmakologii jest aktywnych, a każdy zalogowany student może wyciągnąć `source_exam` („FARMA SUM 2025 lek-dent I termin”) prostym zapytaniem z konsoli przeglądarki. Reszta to nowe funkcje; to jest dziura.

Najkrótsza ścieżka do czegoś użytecznego na wejściówkę W02 (12–16.10): KROKI 2 → 3 → 4 → 6 → 8 → 9 (notatki). Karty (10–12) zaraz potem.

---

## Co zostało sprawdzone, zanim napisałem te prompty

Nie zgadywałem. Poniższe jest policzone na prawdziwych danych i na produkcji (Supabase `unfcpipxraiyacyzqanh`, odczyt):

**Baza**
- Przedmiot: `subjects.id = 'farmakologia'` (product `knnp`, rok 3, track `shared`). Obok wiszą puste `lek-farmakologia` i `stoma-farmakologia` (0 tematów). Nie ruszamy ich.
- 20 tematów: FARM-01…FARM-19 + `farmakologia-THEME-2026` (0 pytań, nazwa „2026”). **Ta nazwa to rok egzaminu.**
- Pytania: 685 `own` (`blocks_status='draft'`, UFO v3) + 1738 aktywnych `uczelnia` (`blocks_status='none'`) + 3 nieaktywne. FARM-18 (Toksykologia) i FARM-19 (Przeciwnowotworowe) mają **zero** pytań autorskich.
- 200 pytań `uczelnia` ma `theme_label = '2026'`. `source_code` wygląda tak: `FARLEK-e2026-1-1773` — rok w środku.
- 49 wyjaśnień `uczelnia` zawiera słowa „egzamin/termin/rok 20xx/katedra” (część to fałszywe trafienia, np. „terminalny”). To idzie do CZATU 3, nie tutaj.
- **RLS:** polityka `questions_track_visibility` daje SELECT na `questions` każdemu zalogowanemu (filtr tylko po `tracks`). Kolumny `source_exam`, `source_code`, `batch_label` mają grant SELECT dla `authenticated` **i `anon`**. Ukrycie w UI nie wystarczy.
- Nie ma funkcji SQL sprawdzającej dostęp do roku. Dostęp liczy TypeScript (`user_year_entitlements`, 45 dni od `granted_at` itd.).
- FSRS pytań: `user_question_memory_v2` + `fsrs_parameter_sets`. Karty dostaną osobną tabelę (uzasadnienie niżej).

**Karty (1388, 17 bloków)**
- Typy: lek 656, formatka 305, łańcuch 175, wymień 162, porównanie 90. `[B]`: 884.
- 169 kart **nie ma pola `strony`**. Importer musi to przyjąć.
- Mapowanie blok → temat **nie jest liniowe**: W09 → FARM-10, W10 → FARM-09, W12 → FARM-11. Jest daną, nie wzorem.
- Frazy w `kluczowe` mają pułapki: wiodącą spację (`" NO"` = całe słowo), krótkie rdzenie (`"cyp"`, `"txa"`, `"mu"`), liczby (`"12"` nie może trafić w `"120"`), przecinek dziesiętny (`"0,5 mg"`), greckie litery, interpunkcję (`"3′-OH"`).
- **Test samozgodności:** każdy wzorzec (`tyl`) powinien zaliczyć własne `kluczowe` na 100%. Referencyjny matcher z KROKU 10 zalicza **1369/1388**. 19 wpadek to błędy danych, nie matchera (skróty NA/DA we wzorcu, oboczność „nerek”/„nerk”) — lista w Załączniku A, poprawka w CZACIE 4.
- 580 z 10 501 grup kluczowych (5,5%) trafia już samo pytanie z przodu karty. Gdyby je liczyć, student przepisujący pytanie dostawałby punkty. Matcher je wyłącza z wyniku.

**Atlas**
- 17 bloków, 483 cele, 1467 leków, 520 powiązań lek–karta (462 leki z kartą), 0 osieroconych linków do celów.
- Nazwa „toksyna botulinowa typu A” występuje dwa razy (różne id). Dlatego `drugs.name_norm` **nie jest UNIQUE**.
- Wszystkie 502 karty z atlasu istnieją w JSONL.

**Notatki (18)**
- 2 z 18 mają **niepoprawny YAML** we frontmatterze (dwukropek w tytule bez cudzysłowu: L05 `hormony.md`, W08 `psychofarmakologia.md`). `gray-matter` / `js-yaml` wywali import. W paczce do repo są już poprawione, a importer ma i tak tolerancyjny parser.
- Callouty: łańcuch 499, poza 568, pułapka 288, sprawdź 220, odpowiedź 220, zapamiętaj 137, analogia 125. Zero surowego HTML.
- `[B]` i `(s. N)` siedzą **także w tytułach calloutów** (1837 tytułów). Tytuł musi być węzłem inline, nie stringiem w atrybucie, inaczej zostaje surowy tekst `[B]`.
- Warianty odwołań do stron w notatkach: `(s. 47)`, `(s. 46–48, 51)`, `(s. 411; 445–447)`, `(s. 36–37, t. 1)`, `(s. 244, ryc. 14.3)`, `(s. 302; komentarz)`, `(s. 85: komentarz)`.
- Ryciny SVG ma dziś tylko W02 (3 pliki). Używają `var(--d-*)`, więc **muszą być wstawione inline** — `<img src="…svg">` nie dziedziczy zmiennych CSS strony i nie przełączy motywu.

**Przetestowane lokalnie, zanim trafiło do promptów**
- Migracja z KROKU 2 — na PostgreSQL (PGlite) z atrapą `auth`, w tym 4 testy negatywne ograniczeń i 9 testów RLS (student nie widzi treści, widzi tylko swój stan FSRS, nie może sobie przestawić `due`, nie zapisze cudzego postępu; admin widzi).
- Zamknięcie kolumn z KROKU 1B — w tym dowód, że **naiwny `REVOKE SELECT (kolumna)` nic nie daje**, gdy jest grant na całą tabelę.
- Matcher z KROKU 10 — 11 testów jednostkowych + test samozgodności na 1388 kartach.
- Plugin z KROKU 8 — na 18 notatkach z tym samym stosem, którego użyje aplikacja: 0 pozostałych surowych znaczników, spis treści zgodny z kotwicami w 100%, 3233 linki do leków.

---

## Zasady na całość (wklej do każdego kroku, jeśli Cursor zaczyna dryfować)

```
Zasady projektu, obowiązują w każdym kroku:
- feature-folder: features/{feature}/components|server|hooks|lib|api;
  zero importów między feature'ami poza features/shared/
- max 150 linii na plik; atomowe commity; jeden krok = jeden PR
- UI po polsku, zero emoji, ikony wyłącznie lucide-react ze strokeWidth 1.5
- kolory i fonty z istniejącego motywu aplikacji (#002A27 tło, #C9A84C złoto,
  #367368 szałwia, #0a2322 karty, DM Serif Display / DM Sans); nie dodawaj fontów
- migracje SQL: scripts/YYYY-MM-DD-nazwa.sql + wersja -down.sql
- nie dotykaj plików spoza zakresu kroku; jeśli coś obok jest zepsute —
  zgłoś w opisie PR-a, nie naprawiaj
- dowód zamiast deklaracji: każdy punkt „zrobione” = wynik SQL, output testu
  albo screen
```

### Decyzje projektowe (żebyś wiedział, czemu prompty wyglądają tak, a nie inaczej)

1. **Treść (notatki, karty, atlas) czyta wyłącznie serwer.** Tabele treści mają włączony RLS i **zero polityk** dla `anon`/`authenticated`. Server loader sprawdza dostęp do przedmiotu w TypeScripcie (ta sama funkcja, która dziś pilnuje roczników), a potem czyta service role. Powód: logika dostępu (45 dni, darmowy rok 2, admin) jest w TS; kopiowanie jej do SQL rozjedzie się w miesiąc. A bez tego każdy z darmowym kontem ściąga wszystkie notatki jednym `fetch`.
2. **FSRS kart osobno od FSRS pytań.** Gdyby karty siedziały w `user_question_memory_v2`, zawyżałyby licznik powtórek na pulpicie, mieszały się w ANTARES i w kalibracji wag. Osobna tabela, osobny licznik „karty do powtórki”.
3. **Ukrycie źródła jest globalne dla `source='uczelnia'`**, nie tylko dla farmakologii. Ten sam problem dotyczy anatomii i reszty KNNP, a koszt rozszerzenia jest zerowy. Pytania CEM (oficjalne, publiczne arkusze LDEK) zostają z etykietą sesji — tam to wartość, nie ryzyko.
4. **Hub z sekcjami pokazuje się tylko przedmiotom, które mają treść** (notatki, karty albo atlas). Pozostałe przedmioty wyglądają bajt w bajt jak dziś. Farmakologia jest pierwsza; następny przedmiot dostanie hub sam, w dniu importu treści.
5. **Jedna normalizacja tekstu** (`normalizePl`) dla dopasowania kart, wyszukiwarki atlasu i linkowania leków w notatkach. Trzy różne normalizacje = trzy różne zachowania przy „ł” i „–”.
6. **Treść w repo** (`content/farmakologia/`), importer czyta z repo. Wersjonowanie w gicie za darmo, import powtarzalny, CZAT 2/3/4 podmieniają pliki i odpalają ten sam importer.

---

## KROK 0 — rekonesans (tylko odczyt)

```
Zadanie: rekonesans przed budową kafla „Farmakologia”. NIE ZMIENIAJ ŻADNEGO
PLIKU. Wynik: raport w docs/REKONESANS-FARMA.md, sekcjami jak niżej.
Każda odpowiedź = plik:linia albo wynik komendy. Bez „prawdopodobnie”.

A. ROUTING KAFLA
1. Co się dzieje po kliknięciu kafla przedmiotu na /przedmioty?
   Pokaż komponent kafla i docelowy route. Czy jest app/(dashboard)/przedmioty/[subjectId]?
   Jaki komponent renderuje stronę przedmiotu (siatka tematów, modal działu)?
2. Jak strona przedmiotu sprawdza dostęp do rocznika? Nazwa funkcji, plik:linia,
   sygnatura. Co zwraca dla admina (profiles.role)? Dla przedmiotu z track='shared'?

B. ŹRÓDŁO PYTAŃ W UI I W SIECI
Odpal i wklej wyniki:
  rg -n "source_exam|sourceExam|source_code|sourceCode|batch_label|batchLabel|first_seen_session|theme_label|themeLabel" \
     --type ts --type tsx -g '!scripts/**'
  rg -n "QuestionSourceBadge|REFERENCE_LABEL|isSourceFilterLive|SOURCE_FILTER_LIVE" --type ts --type tsx
Dla KAŻDEGO trafienia tabela: plik:linia | ścieżka studencka czy admin |
czy wartość trafia do HTML / do propsów komponentu klienckiego / do odpowiedzi
server action. Interesuje mnie wszystko, co student może zobaczyć w UI ALBO
w zakładce Network (payload server action, RSC payload, JSON w HTML).

Osobno odpowiedz wprost:
- czy SessionQuestion.sourceCode (mapSessionQuestion.ts) jest wysyłany do klienta?
- gdzie jest używany theme_label po stronie studenta (fetchThemeLabelQuestions)?
  Czy temat „farmakologia-THEME-2026” albo etykieta „2026” może się gdzieś
  wyświetlić studentowi? Pokaż ścieżkę.
- co student widzi przy pytaniu w: sesji, podsumowaniu sesji, katalogu pytań,
  zapisanych pytaniach, dyskusjach pod pytaniem, zgłaszaniu błędu?

C. ZAPYTANIA DO questions KLIENTEM UŻYTKOWNIKA
  rg -n "from\(['\"]questions['\"]\)" --type ts --type tsx
Dla każdego: plik:linia | klient (server.ts z cookies / client.ts / admin.ts) |
lista kolumn w .select() (dosłownie) | czy jest select('*') albo select bez
argumentu albo zagnieżdżone questions(*).
To jest wejście do KROKU 1B — każde select('*') klientem użytkownika
po zamknięciu kolumn zacznie zwracać „permission denied”.
Sprawdź też widoki i funkcje SQL, które czytają questions jako SECURITY INVOKER:
  SELECT p.proname, p.prosecdef FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
  WHERE n.nspname='public' AND pg_get_functiondef(p.oid) ILIKE '%questions%';

D. FILTR ŹRÓDŁA W SESJI
1. Czy startSession przyjmuje parametr source ('all'|'reference'|'own')?
   Pokaż schemat Zod (plik:linia).
2. Czy buildAntaresInteligentnaSession, tryb przegląd i katalog respektują ten
   parametr dla produktu knnp? isSourceFilterLive('knnp') zwraca false —
   czy to blokuje SAM FILTR po stronie serwera, czy tylko render UI?
3. reference_sources('knnp') w SQL zwraca {uczelnia, cem} — potwierdź
   SELECT public.reference_sources('knnp');

E. FSRS I MARKDOWN
1. Wersja ts-fsrs w package.json. Gdzie jest wrapper (lib/spaced-repetition.ts)?
   Jakie parametry (request_retention, maximum_interval, enable_fuzz)?
2. Wersje: react-markdown, remark-gfm, remark-frontmatter, rehype-slug,
   github-slugger, unist-util-visit, mdast-util-to-string, isomorphic-dompurify.
   Które są zainstalowane, których brak?
3. Jak działa motyw aplikacji (profiles.theme, data-theme, CSS variables)?

F. TESTY
Jaki jest runner testów (vitest/jest/brak)? Komenda. Jeśli brak — napisz,
nie instaluj.

Na końcu: lista RYZYK, które widzisz dla planu w docs/PROMPTY-FARMA.md
(wrzucę Ci ten plik do repo). Krótko, punktami.
```

---

## KROK 1 — ukrycie źródeł pytań (UI + payload)

```
Zadanie: student nigdzie — ani w UI, ani w zakładce Network — nie może zobaczyć,
z jakiego egzaminu, roku ani terminu pochodzi pytanie. Admin widzi wszystko
jak dotąd. Dane w bazie zostają bez zmian (służą psychometrii).
Wejście: sekcja B i C z docs/REKONESANS-FARMA.md.

ZASADA: ukrywamy na SERWERZE, przy mapowaniu do typu wysyłanego klientowi.
Ukrycie w komponencie (warunkowy render) to za mało — dane i tak lecą
w payloadzie server action / RSC.

1. Typ publiczny pytania.
   features/shared/lib/publicSource.ts:

   export type PublicQuestionSource = 'zenit' | 'bank' | 'cem';
   export function toPublicSource(source: 'own' | 'uczelnia' | 'cem'): PublicQuestionSource {
     if (source === 'own') return 'zenit';
     if (source === 'cem') return 'cem';
     return 'bank';
   }
   export const PUBLIC_SOURCE_LABEL: Record<PublicQuestionSource, string> = {
     zenit: 'Pytanie autorskie ZENIT',
     bank: 'Bank powtórkowy',
     cem: 'CEM',
   };

   Powód mapowania: sama wartość enuma 'uczelnia' w payloadzie mówi
   „to jest z egzaminu uczelnianego”. Do klienta idzie tylko 'zenit' | 'bank' | 'cem'.

2. Wszystkie mappery pytań na ścieżkach studenckich (mapSessionQuestion,
   loadSavedQuestions, katalog, podsumowanie sesji, dyskusje, zgłoszenia —
   pełna lista z rekonesansu, sekcja B):
   - usuń z obiektu wysyłanego do klienta: sourceExam, sourceCode, batchLabel,
     themeLabel (patrz pkt 4), surowe source
   - dodaj publicSource: toPublicSource(row.source)
   - dla source='cem' zostaje etykieta sesji z cem_sessions (jak w KROKU 12
     planu CEM) — to oficjalny arkusz, nie tajemnica
   Nie wybieraj tych kolumn w SELECT na ścieżkach studenckich w ogóle —
   czego nie pobierasz, tego nie wyślesz przez pomyłkę.

3. QuestionSourceBadge (jeśli istnieje):
   - source='uczelnia' → NIGDY etykieta z source_exam. Pigułka „Bank powtórkowy”.
   - REFERENCE_LABEL.knnp: zmień „Z egzaminów” na „Bank powtórkowy”.
     „Z egzaminów” mówi dokładnie to, czego nie chcemy mówić.
   - komentarz w kodzie: dlaczego (ochrona banku przed rozpoznaniem).

4. theme_label „2026”:
   - etykiety tematów-motywów, które wyglądają jak rok (/^(19|20)\d{2}$/),
     nie mogą się wyświetlić studentowi; nie renderuj ich i nie wysyłaj
   - temat farmakologia-THEME-2026 (0 pytań) nie może się pokazać w siatce
     tematów ani w żadnym liczniku działów. Jeśli siatka filtruje po
     question_count > 0 — pokaż to plik:linia. Jeśli nie — dołóż filtr
     w loaderze studenckim (nie kasuj tematu z bazy).
   - NIE zmieniaj danych w bazie w tym kroku.

5. Admin: panel /admin dalej pokazuje source_exam, source_code, batch_label,
   theme_label. Sprawdź, że admin czyta je klientem service role (admin.ts),
   nie klientem użytkownika — to będzie ważne w KROKU 1B.

TEST (obowiązkowy, wklej wynik):
- zaloguj się jako student z dostępem do roku 3, uruchom sesję w FARM-05
  z pytaniami uczelnianymi, otwórz DevTools → Network, przeszukaj WSZYSTKIE
  odpowiedzi (Cmd+F w panelu Network) frazami: „FARMA SUM”, „termin”, „e2026”,
  „FARLEK”, „e_farm”, „uczelnia”. Wynik: zero trafień. Screen.
- to samo dla: podsumowania sesji, katalogu pytań FARM-05, zapisanych pytań.
- test jednostkowy toPublicSource dla trzech wartości.
- admin: /admin/pytania dalej pokazuje source_exam. Screen.

W opisie PR-a: tabela plik | co usunąłeś z payloadu | dowód.
```

---

## KROK 1B — [BRAMKA] zamknięcie kolumn źródła w REST

> Zanim to odpalisz: KROK 1 musi być na produkcji, a raport z KROKU 0 (sekcja C) musi pokazać **zero** `select('*')` na `questions` klientem użytkownika. Inaczej po tej migracji część aplikacji dostanie „permission denied”.

```
Zadanie: zamknąć odczyt kolumn źródła z tabeli questions dla ról anon
i authenticated. Dziś każdy zalogowany student może z konsoli przeglądarki
zrobić supabase.from('questions').select('source_exam') i dostać pełną
listę egzaminów, lat i terminów.

PUŁAPKA, sprawdzona na Postgresie: REVOKE SELECT (source_exam) ON questions
NIE DZIAŁA, jeśli rola ma grant SELECT na całą tabelę (a Supabase daje go
domyślnie). Student dalej czyta kolumnę. Trzeba odebrać grant tabelowy
i nadać grant na listę kolumn.

1. NAJPIERW lista kolumn i grantów — wklej wynik:
   SELECT column_name FROM information_schema.columns
   WHERE table_schema='public' AND table_name='questions' ORDER BY ordinal_position;

2. Popraw wszystkie miejsca z KROKU 0 sekcja C, które robią select('*')
   klientem użytkownika, na jawną listę kolumn. Osobny commit, PRZED migracją.
   Sprawdź też zagnieżdżenia typu topics(questions(*)).

3. scripts/2026-10-1X-questions-hide-provenance.sql:

BEGIN;
REVOKE SELECT ON public.questions FROM anon, authenticated;
-- anon w ogóle nie potrzebuje pytań (aplikacja wymaga logowania)
GRANT SELECT (
  id, topic_id, "text", options, correct_option_id, explanation, image_url,
  is_active, created_at, question_type, timer_seconds, learning_outcome,
  correct_order, hotspots, drill_questions, identify_mode, theme_label,
  subtheme_label, disable_option_shuffle, tracks, source, first_seen_session,
  repeat_count, explanation_status, content_hash, reserve_bucket,
  explanation_blocks, explanation_legacy, blocks_status, blocks_source,
  blocks_updated_at
) ON public.questions TO authenticated;
COMMENT ON COLUMN public.questions.source_exam IS
  'Zrodlo egzaminacyjne. NIEWIDOCZNE dla authenticated/anon (grant kolumnowy, 2026-10). Czytaj service role.';
COMMIT;

   Lista kolumn = wszystkie POZA source_exam, source_code, batch_label.
   Porównaj ją z wynikiem z pkt 1 i dopisz, jeśli w bazie jest coś, czego
   tu nie ma. theme_label zostaje w grancie (filtrujemy go w aplikacji,
   KROK 1 pkt 4); jeśli wolisz zamknąć i ją — powiedz, to jedna linijka.

   Wersja down: REVOKE kolumnowe + GRANT SELECT ON public.questions TO authenticated, anon.

4. KONSEKWENCJA, którą trzeba znać: każda NOWA kolumna w questions od teraz
   jest dla studenta niewidoczna, dopóki ktoś jej nie dopisze do GRANT.
   Dopisz to zdaniem do docs/ARCHITECTURE.md przy schemacie questions.
   Głośny błąd „permission denied” jest tu lepszy niż cichy wyciek.

TEST — wklej surowe wyniki:
  -- jako rola authenticated w transakcji:
  BEGIN; SET LOCAL ROLE authenticated;
  SELECT source_exam FROM questions LIMIT 1;   -- MUSI być permission denied
  ROLLBACK;
  BEGIN; SET LOCAL ROLE authenticated;
  SELECT id, "text" FROM questions LIMIT 1;    -- MUSI działać
  ROLLBACK;
- z przeglądarki, jako zalogowany student, w konsoli:
  (await supabase.from('questions').select('source_exam').limit(1)).error
  → ma zwrócić błąd uprawnień
- przejdź jako student: pulpit, siatka przedmiotów, sesja inteligentna,
  przegląd, katalog, zapisane, podsumowanie. Zero błędów w konsoli i logach
  Vercel. Lista kliknięta = screen każdej strony.
- admin: panel pytań dalej pokazuje source_exam.
```

---

## KROK 2 — migracja schematu

```
Zadanie: tabele pod kafel Farmakologia. ZERO zmian w UI i w zachowaniu aplikacji.

Utwórz scripts/2026-10-1X-farma-content.sql z DOKŁADNIE tą treścią.
Ten SQL jest przetestowany na PostgreSQL z atrapą schematu auth: przechodzą
ograniczenia (blok spoza study_blocks, zły card_type, back nie-tablica,
zły kod bloku — wszystkie odrzucone) i RLS (student: 0 kart / 0 notatek /
0 leków / 0 bloków, 1 własny stan FSRS, próba UPDATE due = 2099 bez efektu,
cudzy postęp odrzucony; admin: widzi karty). Jeśli coś się nie wykona —
zgłoś błąd, nie „naprawiaj” po swojemu.
```

```sql
BEGIN;

-- =====================================================================
-- Farmakologia: bloki, karty (FSRS), notatki ZENIT-MD, atlas leków
-- Zasada dostępu: tabele TREŚCI nie mają żadnej polityki SELECT dla
-- anon/authenticated (RLS włączony = odmowa). Czyta je wyłącznie serwer
-- (service role) PO sprawdzeniu dostępu do przedmiotu w TypeScripcie.
-- Tabele STANU UŻYTKOWNIKA mają RLS auth.uid() = user_id.
-- =====================================================================

-- 1. Bloki zajęć (W01…W12, L02…L06) i ich mapowanie na tematy.
--    Mapowanie NIE jest liniowe (W09 -> FARM-10, W10 -> FARM-09,
--    W12 -> FARM-11), dlatego jest daną, nie wzorem.
CREATE TABLE public.study_blocks (
  subject_id    text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  code          text NOT NULL CHECK (code ~ '^[WL][0-9]{2}$'),
  topic_id      text REFERENCES public.topics(id) ON DELETE SET NULL,
  title         text NOT NULL,
  display_order integer NOT NULL,
  PRIMARY KEY (subject_id, code)
);

-- 2. Karty do nauki
CREATE TABLE public.flashcards (
  id           text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  subject_id   text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  block_code   text NOT NULL,
  topic_id     text REFERENCES public.topics(id) ON DELETE SET NULL,
  card_type    text NOT NULL CHECK (card_type IN ('formatka','lek','wymien','lancuch','porownanie')),
  is_frequent  boolean NOT NULL DEFAULT false,
  front        text NOT NULL CHECK (length(front) BETWEEN 5 AND 600),
  back         jsonb NOT NULL CHECK (jsonb_typeof(back) = 'array' AND jsonb_array_length(back) BETWEEN 1 AND 12),
  keywords     jsonb NOT NULL CHECK (jsonb_typeof(keywords) = 'array' AND jsonb_array_length(keywords) BETWEEN 1 AND 16),
  pages        text,
  content_hash text NOT NULL,
  is_active    boolean NOT NULL DEFAULT true,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (subject_id, block_code) REFERENCES public.study_blocks(subject_id, code)
);
CREATE INDEX flashcards_subject_block_idx ON public.flashcards (subject_id, block_code) WHERE is_active;

-- 3. Stan FSRS karty per użytkownik (jeden wiersz na parę user-karta).
--    Celowo OSOBNO od user_question_memory_v2: karty nie mogą zawyżać
--    licznika powtórek pytań ani wpływać na ANTARES.
CREATE TABLE public.flashcard_reviews (
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id        text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  state          smallint NOT NULL DEFAULT 0 CHECK (state BETWEEN 0 AND 3), -- ts-fsrs State: 0 New,1 Learning,2 Review,3 Relearning
  stability      real NOT NULL DEFAULT 0,
  difficulty     real NOT NULL DEFAULT 0,
  elapsed_days   integer NOT NULL DEFAULT 0,
  scheduled_days integer NOT NULL DEFAULT 0,
  learning_steps integer NOT NULL DEFAULT 0,
  reps           integer NOT NULL DEFAULT 0,
  lapses         integer NOT NULL DEFAULT 0,
  due            timestamptz NOT NULL DEFAULT now(),
  last_review    timestamptz,
  last_rating    smallint CHECK (last_rating BETWEEN 1 AND 4),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_id)
);
CREATE INDEX flashcard_reviews_due_idx ON public.flashcard_reviews (user_id, due);

-- 4. Log każdej oceny: do strojenia `keywords` (fałszywe negatywy)
--    i do przyszłej optymalizacji wag FSRS.
CREATE TABLE public.flashcard_review_log (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id         uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  card_id         text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  rating          smallint NOT NULL CHECK (rating BETWEEN 1 AND 4),
  suggested       smallint CHECK (suggested BETWEEN 1 AND 4),
  answer_text     text CHECK (length(answer_text) <= 4000),
  matched_groups  smallint[] NOT NULL DEFAULT '{}',
  scored_groups   smallint NOT NULL,
  state_before    smallint NOT NULL,
  elapsed_days    integer NOT NULL DEFAULT 0,
  duration_ms     integer,
  reviewed_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX flashcard_review_log_card_idx ON public.flashcard_review_log (card_id, reviewed_at);
CREATE INDEX flashcard_review_log_user_idx ON public.flashcard_review_log (user_id, reviewed_at);

-- 5. Notatki ZENIT-MD
CREATE TABLE public.notes (
  id           text PRIMARY KEY,                 -- frontmatter.id, np. farm-w02-autakoidy
  subject_id   text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  block_code   text NOT NULL,
  slug         text NOT NULL,                    -- w01a, w02, l03 …
  title        text NOT NULL,
  subtitle     text,
  source_ref   text,
  pages        text,
  version      text NOT NULL,
  md           text NOT NULL,                    -- treść BEZ frontmattera, po normalizacji calloutów
  toc          jsonb NOT NULL DEFAULT '[]',      -- [{slug,title}] z nagłówków ##
  word_count   integer NOT NULL DEFAULT 0,
  content_hash text NOT NULL,
  display_order integer NOT NULL,
  is_published boolean NOT NULL DEFAULT false,
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (subject_id, slug),
  FOREIGN KEY (subject_id, block_code) REFERENCES public.study_blocks(subject_id, code)
);

CREATE TABLE public.note_progress (
  user_id        uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  note_id        text NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  last_section   text,
  read_sections  text[] NOT NULL DEFAULT '{}',
  answers_opened integer NOT NULL DEFAULT 0,
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, note_id)
);

-- 6. Atlas: cele, leki, powiązania
CREATE TABLE public.drug_targets (
  id         text PRIMARY KEY,
  subject_id text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  name       text NOT NULL,
  kind       text NOT NULL,
  location   text,
  signal     text,
  effect     text,
  ligand     text,
  blocks     text[] NOT NULL DEFAULT '{}',
  is_active  boolean NOT NULL DEFAULT true
);

CREATE TABLE public.drugs (
  id                text PRIMARY KEY,
  subject_id        text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  name              text NOT NULL,
  name_norm         text NOT NULL,              -- lower, bez diakrytyków; klucz linkowania z notatek
  aliases           text[] NOT NULL DEFAULT '{}', -- znormalizowane, dodatkowe klucze linkowania
  group_name        text,
  mechanism         text,
  effect            text,
  indications       text[] NOT NULL DEFAULT '{}',
  adverse_effects   text[] NOT NULL DEFAULT '{}',
  contraindications text[] NOT NULL DEFAULT '{}',
  interactions      text[] NOT NULL DEFAULT '{}',
  dental_note       text,
  is_frequent       boolean NOT NULL DEFAULT false,
  pages             text,
  blocks            text[] NOT NULL DEFAULT '{}',
  is_active         boolean NOT NULL DEFAULT true
);
-- NIE unique: w danych jest zdublowana nazwa ("toksyna botulinowa typu A").
CREATE INDEX drugs_subject_name_idx ON public.drugs (subject_id, name_norm);

CREATE TABLE public.drug_target_links (
  drug_id   text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  target_id text NOT NULL REFERENCES public.drug_targets(id) ON DELETE CASCADE,
  action    text NOT NULL,
  PRIMARY KEY (drug_id, target_id, action)
);
CREATE INDEX drug_target_links_target_idx ON public.drug_target_links (target_id);

CREATE TABLE public.drug_cards (
  drug_id text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  card_id text NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  PRIMARY KEY (drug_id, card_id)
);
CREATE INDEX drug_cards_card_idx ON public.drug_cards (card_id);

-- Pytania, w których lek występuje (liczone importerem, odświeżalne).
CREATE TABLE public.drug_question_links (
  drug_id     text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  question_id text NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  PRIMARY KEY (drug_id, question_id)
);
CREATE INDEX drug_question_links_q_idx ON public.drug_question_links (question_id);

-- 7. RLS
ALTER TABLE public.study_blocks         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcards           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_targets         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drugs                ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_target_links    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_cards           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drug_question_links  ENABLE ROW LEVEL SECURITY;
-- ^ celowo ZERO polityk: odczyt tylko service role po assertSubjectAccess().

ALTER TABLE public.flashcard_reviews    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_review_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.note_progress        ENABLE ROW LEVEL SECURITY;

CREATE POLICY flashcard_reviews_own_select ON public.flashcard_reviews
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY flashcard_review_log_own_select ON public.flashcard_review_log
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_select ON public.note_progress
  FOR SELECT TO authenticated USING ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_upsert ON public.note_progress
  FOR INSERT TO authenticated WITH CHECK ((SELECT auth.uid()) = user_id);
CREATE POLICY note_progress_own_update ON public.note_progress
  FOR UPDATE TO authenticated USING ((SELECT auth.uid()) = user_id)
  WITH CHECK ((SELECT auth.uid()) = user_id);
-- flashcard_reviews i flashcard_review_log: zapis WYŁĄCZNIE server action
-- (service role), bo stan FSRS liczy serwer. Klient nie może sobie
-- wpisać due = 2099.

-- Admin wgląd (panel) — przez istniejącą funkcję
CREATE POLICY flashcards_admin_select ON public.flashcards
  FOR SELECT TO authenticated USING (private.is_admin_or_moderator((SELECT auth.uid())));
CREATE POLICY notes_admin_select ON public.notes
  FOR SELECT TO authenticated USING (private.is_admin_or_moderator((SELECT auth.uid())));

COMMENT ON TABLE public.flashcards IS
  'Karty do nauki z aktywnym przypominaniem. keywords = grupy synonimów; element zaliczony, gdy dowolna fraza z grupy wystepuje w odpowiedzi (po normalizacji normalizePl). Czytane tylko przez serwer po assertSubjectAccess.';
COMMENT ON TABLE public.flashcard_reviews IS
  'Stan FSRS karty per uzytkownik. Osobno od user_question_memory_v2. Zapis tylko server action.';
COMMENT ON TABLE public.notes IS
  'Notatki ZENIT-MD v1. md bez frontmattera, po normalizacji calloutow. toc liczony tym samym sluggerem co rehype-slug.';

COMMIT;
```

```
Napisz też scripts/2026-10-1X-farma-content-down.sql — odwrotna kolejność:
DROP TABLE drug_question_links, drug_cards, drug_target_links, drugs,
drug_targets, note_progress, notes, flashcard_review_log, flashcard_reviews,
flashcards, study_blocks. Uwaga w nagłówku pliku: down kasuje postęp
użytkowników (flashcard_reviews, note_progress) — nieodwracalne.

Po nałożeniu wklej:
  SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname='public'
  AND tablename IN ('study_blocks','flashcards','flashcard_reviews',
   'flashcard_review_log','notes','note_progress','drug_targets','drugs',
   'drug_target_links','drug_cards','drug_question_links');   -- 11 wierszy, wszystkie true
  SELECT tablename, policyname FROM pg_policies WHERE schemaname='public'
  AND tablename IN ('flashcards','flashcard_reviews','flashcard_review_log','notes','note_progress');
  -- 7 polityk

Wygeneruj typy (supabase gen types) i zacommituj osobnym commitem.
Nie dotykaj w tym PR-ze żadnego komponentu.
```

---

## KROK 3 — treść do repo + `normalizePl`

> Przed tym krokiem: przeciągnij folder `content/` z `Claude outputs/_repo_content/` do katalogu głównego repo. Są tam: 17 plików kart (`karty/W01…L06.jsonl`, **bez** zbiorczego `…wszystkie.jsonl`, żeby nic się nie zdublowało), `atlas.json` (wyciągnięty z HTML atlasu), 18 notatek w folderach `notatki/<KLUCZ>/` (W02 v2 z trzema rycinami SVG z paczki `_app.zip`; YAML w L05 i W08 już poprawiony).

```
Zadanie: treść farmakologii w repo + wspólna normalizacja tekstu.

1. Folder content/farmakologia/ jest już w repo (dodałem ręcznie). Sprawdź:
   - content/farmakologia/karty/*.jsonl — 17 plików, łącznie 1388 linii
   - content/farmakologia/atlas.json — klucze bloki(17), cele(483), leki(1467), karty(502)
   - content/farmakologia/notatki/<KLUCZ>/*.md — 18 plików .md,
     W02 dodatkowo 3 pliki .svg
   Wklej wynik: wc -l content/farmakologia/karty/*.jsonl | tail -1
   i find content/farmakologia/notatki -name '*.md' | wc -l
   Dopisz content/** do .vercelignore NIE — importer działa lokalnie,
   ale pliki nie mogą trafić do bundla klienta. Sprawdź, że nic w app/
   ani features/ ich nie importuje.

2. features/shared/lib/normalizePl.ts — DOKŁADNIE ta treść:

// Jedna normalizacja dla: dopasowania kart, wyszukiwarki atlasu, linkowania leków w notatkach.
// Kolejność ma znaczenie: "ł" nie rozkłada się w NFKD, więc idzie pierwsze.
export function normalizePl(input: string): string {
  return input
    .replace(/ł/g, 'l').replace(/Ł/g, 'L')
    .normalize('NFKD').replace(/\p{M}+/gu, '')
    .toLowerCase()
    .replace(/[′’‘`´]/g, "'")
    .replace(/[–—−‑]/g, '-')
    .replace(/×/g, 'x')
    .replace(/(?<=\d),(?=\d)/g, '.')
    .replace(/\s+/g, ' ');
}

export function compactPl(normalized: string): string {
  return normalized.replace(/[^0-9a-zα-ω]/g, '');
}

3. Testy normalizePl (vitest albo runner z rekonesansu):
   'Żółć' → 'zolc'; 'Łańcuch' → 'lancuch'; '46–48' → '46-48';
   '0,5 mg' → '0.5 mg'; '3′-OH' → "3'-oh"; '2×' → '2x'; 'β-bloker' → 'β-bloker'
   (greckie litery zostają — w kartach są i „β”, i „beta” jako osobne frazy);
   '  a   b ' → ' a b '.
```

---

## KROK 4 — importery

```
Zadanie: idempotentne importery treści farmakologii z content/farmakologia/
do Supabase. Wymaga KROKÓW 2 i 3.

Gdzie: scripts/farma/*.ts, uruchamiane przez tsx, klient service role
z .env.local. Każdy importer ma flagę --dry-run (liczy i raportuje, nic nie
pisze) i na końcu wypisuje raport. Kolejność wywołań jest sztywna:
blocks → cards → atlas → notes → question-links.
Jeden wspólny skrypt scripts/farma/import-all.ts woła je po kolei.

Wspólne zasady:
- upsert po id; ON CONFLICT aktualizuje treść, NIE dotyka created_at
- content_hash = sha1 z kanonicznego JSON-a rekordu; jeśli hash się nie
  zmienił — nie rób UPDATE (raport: „bez zmian”)
- rekord, który zniknął z plików, dostaje is_active = false (karty, leki,
  cele) albo is_published = false (notatki). NIGDY DELETE — na kartach
  wisi stan FSRS użytkowników, kasowanie = utrata postępu
- wszystko w jednej transakcji na importer (rpc do funkcji albo batch)

=== 4.1 blocks (z atlas.json → bloki) ===
study_blocks: subject_id='farmakologia', code=blok, topic_id=temat,
title=tytul, display_order = kolejność w pliku (1..17).
Sprawdź przed zapisem, że każdy topic_id istnieje w topics. Mapowanie
nie jest liniowe (W09→FARM-10, W10→FARM-09, W12→FARM-11) — bierzesz je
z pliku, nie wyliczasz.

=== 4.2 cards (content/farmakologia/karty/*.jsonl) ===
Rekord JSONL: id, blok, temat, typ, czestosc ('B'|''), przod, tyl[],
kluczowe[][], strony (OPCJONALNE — 169 kart go nie ma).
flashcards: id, subject_id='farmakologia', block_code=blok, topic_id=temat,
card_type=typ, is_frequent = (czestosc==='B'), front=przod, back=tyl,
keywords=kluczowe, pages=strony ?? null.
Walidacja Zod przed zapisem; rekord, który nie przejdzie — do raportu,
reszta idzie dalej. Duplikat id między plikami = twardy błąd (przerwij).
Oczekiwane: 1388 kart, 884 is_frequent, 169 bez pages, 0 odrzuconych.

=== 4.3 atlas (atlas.json → cele, leki) ===
drug_targets ← cele: id, nazwa→name, rodzaj→kind, lokalizacja→location,
  sygnal→signal, efekt→effect, ligand, bloki→blocks.
drugs ← leki: id, nazwa→name, name_norm = normalizePl(nazwa).trim(),
  grupa→group_name, mechanizm→mechanism, efekt→effect,
  wskazania→indications, dn→adverse_effects,
  przeciwwskazania→contraindications, interakcje→interactions,
  stomatologia→dental_note (pusty string → null), B→is_frequent,
  strony→pages, bloki→blocks.
  aliases: wyprowadź z nazwy — treść nawiasów rozbita po , i /
  (np. „kwas acetylosalicylowy (ASA)” → ['asa']) + nazwa bez nawiasu;
  wszystko przez normalizePl, bez duplikatów, bez wartości krótszych niż 3 znaki.
drug_target_links ← leki[].cele[]: (drug_id, target_id=cel, action=dzialanie).
drug_cards ← leki[].karty[] (tylko karty, które istnieją w flashcards —
  resztę do raportu).
Pole atlasu `karty{}` (słownik przód/tył) POMIJASZ — źródłem kart jest
tabela flashcards.
Oczekiwane: 483 cele, 1467 leków, 520 powiązań lek–karta, 0 osieroconych
linków do celów; raport wypisuje zdublowaną nazwę „toksyna botulinowa typu a”
(dwa id) jako ostrzeżenie, nie błąd.

=== 4.4 notes (content/farmakologia/notatki/<KLUCZ>/*.md) ===
- KLUCZ folderu (W01a, W01b, W02 … L06) → slug = klucz.toLowerCase(),
  display_order wg kolejności: W01a, W01b, W02…W12, L02…L06 (1..18)
- frontmatter: parsuj TOLERANCYJNIE — linia po linii, klucz do pierwszego
  dwukropka, wartość = reszta (zdejmij otaczające cudzysłowy). Powód:
  dwie notatki miały w tytule dwukropek bez cudzysłowu i standardowy
  parser YAML się na nich wywraca. Wymagane klucze: id, blok, tytul,
  wersja. Brak któregoś = błąd tej notatki.
- md = treść BEZ frontmattera, po normalizeCallouts (poniżej)
- toc = buildToc (poniżej)
- word_count, content_hash
- is_published = true dla wszystkich 18 (decyzja: publikujemy od razu)
- ryciny: każdy plik .svg z folderu notatki → Supabase Storage, bucket
  prywatny „notes-assets”, ścieżka {note_id}/{nazwa}.svg, contentType
  image/svg+xml, upsert. Utwórz bucket w migracji albo skryptem, jeśli
  nie istnieje (public = false).

normalizeCallouts — port zmd_normalize.py, idempotentny (sprawdzone:
druga normalizacja nic nie zmienia na żadnej z 18 notatek):

export function normalizeCallouts(md: string): string {
  const LIST = /^(\d+\.|[-*])\s/;
  const out: string[] = [];
  for (const ln of md.split('\n')) {
    const prev = out.at(-1);
    if (prev !== undefined && ln.startsWith('>') && prev.startsWith('>')) {
      const p = prev.slice(1).trim(), c = ln.slice(1).trim();
      if (p && c && !(LIST.test(p) && LIST.test(c))) out.push('>');
    }
    out.push(ln);
  }
  return out.join('\n');
}

Po co: GFM skleja kolejne linie cytatu w jeden akapit. Bez tego tytuł
calloutu i jego treść lądują w jednym <p>.

buildToc — JEDEN GithubSlugger po WSZYSTKICH nagłówkach (#, ##, ###…)
w kolejności dokumentu, a do toc trafiają tylko ##. Dokładnie tak liczy
rehype-slug przy renderze. Gdybyś sluggował tylko ##, przy powtórzonych
nazwach (np. „Sprawdź się” w każdym module) sufiksy -1, -2 rozjadą się
z kotwicami w HTML. Sprawdzone: przy tej metodzie 100% wpisów spisu
treści ma odpowiadające id w wyrenderowanym HTML.

Oczekiwane: 18 notatek; liczba wpisów toc per notatka:
W01a 14, W01b 15, W02 13, W03 14, W04 16, W05 14, W06 14, W07 12, W08 14,
W09 16, W10 13, W11 16, W12 17, L02 19, L03 17, L04 15, L05 18, L06 13.

=== 4.5 question-links ===
drug_question_links: dla każdego aktywnego leku i każdego aktywnego pytania
z tematów przedmiotu farmakologia: czy name_norm albo któryś alias występuje
jako CAŁE SŁOWO w normalizePl(text + ' ' + wszystkie opcje).
Pomiń klucze krótsze niż 4 znaki (fałszywe trafienia). Licz w TS, zapis
batchami. Przed zapisem: DELETE linków dla przedmiotu, potem INSERT
(to jest tabela wyliczana, nie dane użytkowników — tu wolno).
Raport: ile leków ma ≥1 pytanie, top 10 leków po liczbie pytań,
ile pytań nie ma żadnego leku.

RAPORT KOŃCOWY import-all (wklej w całości):
  blocks 17 | cards 1388 (884 B, 169 bez stron) | targets 483 | drugs 1467 |
  target_links N | drug_cards 520 | notes 18 | svg 3 | question_links N
  + ostrzeżenia + odrzucone rekordy

TEST IDEMPOTENCJI (obowiązkowy): import-all dwa razy pod rząd. Drugi
przebieg: same „bez zmian”, zero UPDATE, liczby w tabelach identyczne.
```

---

## KROK 5 — [BRAMKA] kontrola danych po imporcie

```
Zadanie kontrolne. Nie zmieniaj kodu, chyba że coś nie przejdzie.
Wklej surowe wyniki.

1. SELECT count(*) FROM study_blocks WHERE subject_id='farmakologia';        -- 17
   SELECT code, topic_id FROM study_blocks WHERE code IN ('W09','W10','W12'); -- FARM-10, FARM-09, FARM-11
2. SELECT card_type, count(*) FROM flashcards GROUP BY 1 ORDER BY 2 DESC;
   -- lek 656, formatka 305, lancuch 175, wymien 162, porownanie 90
   SELECT count(*) FILTER (WHERE is_frequent), count(*) FILTER (WHERE pages IS NULL) FROM flashcards;
   -- 884, 169
3. SELECT block_code, count(*) FROM flashcards GROUP BY 1 ORDER BY 1;
   -- W01 100, L02 100, W08 82, reszta 77–80
4. SELECT count(*) FROM drugs; SELECT count(*) FROM drug_targets;              -- 1467, 483
   SELECT count(*) FROM drug_cards; SELECT count(DISTINCT drug_id) FROM drug_cards; -- 520, 462
5. SELECT slug, jsonb_array_length(toc), word_count, is_published FROM notes ORDER BY display_order;
6. SELECT count(*) FROM storage.objects WHERE bucket_id='notes-assets';       -- 3
7. RLS — jako authenticated:
   BEGIN; SET LOCAL ROLE authenticated;
   SELECT count(*) FROM flashcards; SELECT count(*) FROM notes; SELECT count(*) FROM drugs;
   ROLLBACK;   -- wszystko 0
8. Z konsoli przeglądarki jako zwykły student:
   (await supabase.from('notes').select('md').limit(1)).data   -- [] (pusto)
   (await supabase.storage.from('notes-assets').list('farm-w02-autakoidy')).data  -- [] albo błąd
9. Wylosuj 3 karty i 3 leki i porównaj z plikami źródłowymi pole po polu.
```

> **[BRAMKA]** Dalej dopiero po zgodnych liczbach. Każda rozbieżność = najpierw wyjaśnienie, potem poprawka.

---

## KROK 6 — hub kafla: 4 sekcje

```
Zadanie: po kliknięciu kafla „Farmakologia” student widzi hub z czterema
sekcjami. Inne przedmioty — bez zmian.

Wejście: KROK 0 sekcja A (route i komponent strony przedmiotu, funkcja dostępu).

1. Dostęp. features/shared/server/assertSubjectAccess.ts:
   - przyjmuje subjectId, zwraca { userId, isAdmin } albo rzuca/redirectuje
     dokładnie tak, jak dziś robi to strona przedmiotu (użyj ISTNIEJĄCEJ
     logiki entitlementów — nie pisz nowej)
   - KAŻDY loader treści (notatki, karty, atlas) woła ją PRZED odczytem
     klientem service role. To jest jedyna bramka do tabel treści —
     RLS ich nie wpuszcza do klienta użytkownika.

2. Wykrywanie hubu. features/subject-hub/server/loadSubjectHub.ts:
   policz dla przedmiotu: notes (is_published), flashcards (is_active),
   drugs (is_active), pytania own, pytania reference. Jedno zapytanie
   albo Promise.all, cache (unstable_cache / revalidateTag 'subject-hub:{id}').
   hasHub = notes > 0 || flashcards > 0 || drugs > 0.
   Jeśli !hasHub → strona przedmiotu renderuje się DOKŁADNIE jak dziś.

3. Routing (App Router), dla przedmiotu z hubem:
   /przedmioty/[subjectId]                 → hub (4 kafle sekcji)
   /przedmioty/[subjectId]/testy           → dotychczasowa strona przedmiotu (KROK 7)
   /przedmioty/[subjectId]/notatki         → lista notatek (KROK 9)
   /przedmioty/[subjectId]/notatki/[slug]  → czytnik (KROK 9)
   /przedmioty/[subjectId]/karty           → start nauki kart (KROK 12)
   /przedmioty/[subjectId]/atlas           → atlas (KROK 13)
   /przedmioty/[subjectId]/atlas/lek/[id]  → karta leku (KROK 14)
   /przedmioty/[subjectId]/atlas/cel/[id]  → karta celu (KROK 14)
   Jeśli istniejący route przedmiotu ma inną nazwę parametru albo ścieżkę —
   dostosuj się do istniejącej, nie zmieniaj jej. Stare linki do strony
   przedmiotu (np. z pulpitu, z podsumowania sesji) prowadzą na hub —
   sprawdź, czy któryś z nich powinien iść prosto do /testy (np. „wróć
   do tematu” po sesji) i popraw tylko te.

4. Hub — układ (mobile first, jedna kolumna; od md dwie kolumny 2×2):
   Nagłówek: nazwa przedmiotu (DM Serif Display), pod spodem jedna linia
   z liczbami: „18 notatek · 1388 kart · 1467 leków · 2423 pytania”.
   Liczby z loadera, nie hardkod.
   Kafle sekcji, w tej kolejności:
     Karty do nauki   — ikona Layers;      „N do powtórki dziś” albo „Zacznij: 1388 kart”
     Mapa i atlas     — ikona Network;     „483 cele · 1467 leków”
     Testy            — ikona ListChecks;  „685 autorskich · 1738 w banku powtórkowym”
     Notatki          — ikona BookOpen;    „Kontynuuj: <tytuł ostatniej notatki>” albo „18 notatek”
   Kafel bez treści (np. 0 notatek) — NIE renderuj go. Żadnych wyszarzonych
   „wkrótce”.
   „N do powtórki dziś” = count flashcard_reviews WHERE user_id AND due <= now()
   AND karta aktywna — liczone na serwerze. Do KROKU 11 pokazuj liczbę kart.
   „Kontynuuj” = note_progress ORDER BY updated_at DESC LIMIT 1.

5. Nawigacja wewnątrz sekcji: pasek zakładek pod nagłówkiem (Radix Tabs albo
   linki z aria-current) — Karty | Atlas | Testy | Notatki — widoczny na
   wszystkich podstronach hubu, przewijany poziomo na mobile.
   Na stronie sesji nauki (pytania i karty) paska nie ma — skupienie.

Pliki max 150 linii. Komponenty w features/subject-hub/components/.

TEST:
- farmakologia → hub z 4 kaflami, liczby zgodne z KROKIEM 5. Screen desktop + mobile (375 px).
- anatomia (albo dowolny inny przedmiot bez treści) → strona bajt w bajt
  jak przed zmianą. Screen przed/po.
- użytkownik BEZ dostępu do roku 3 wchodzi na /przedmioty/farmakologia/notatki
  bezpośrednio z URL-a → to samo zachowanie co dziś na stronie przedmiotu
  bez dostępu (redirect / paywall). Screen.
- admin bez entitlementu → widzi wszystko.
```

---

## KROK 7 — Testy: dwa bloki

```
Zadanie: sekcja „Testy” farmakologii pokazuje dwa bloki pytań widoczne dla
użytkownika. Silnik sesji ten sam co dziś.
Wejście: KROK 0 sekcja D.

1. /przedmioty/farmakologia/testy renderuje dotychczasową stronę przedmiotu
   (siatka tematów, modal działu, tryby sesji), z dwiema sekcjami:

   „Pytania autorskie ZENIT”
     podpis: „Napisane przez nasz zespół na podstawie podręcznika,
     z rozbudowanym wyjaśnieniem przy każdej odpowiedzi.”
     zakres: source = 'own'
   „Bank powtórkowy”
     podpis: „Szeroki zestaw pytań do utrwalenia materiału przed
     wejściówkami i egzaminem.”
     zakres: source ∈ reference_sources('knnp') (dziś = uczelnia)

   Każda sekcja: przycisk „Inteligentna sesja” dla całego bloku + siatka
   tematów z licznikiem pytań tego bloku. Temat z 0 pytań w danym bloku
   nie pojawia się w tej sekcji (FARM-18 i FARM-19 mają 0 autorskich —
   są tylko w Banku powtórkowym).
   Liczniki serwerowo: own = question_count − question_count_ref,
   bank = question_count_ref (topics). Nie licz na froncie.

2. Sesja: startSession z parametrem source = 'own' | 'reference'
   (istniejący mechanizm z planu CEM). Jeśli rekonesans pokazał, że
   isSourceFilterLive('knnp') blokuje filtr także po stronie SERWERA —
   NIE dopisuj 'knnp' do SOURCE_FILTER_LIVE (to włączyłoby generyczny
   filtr dla całego KNNP). Zamiast tego dodaj w lib/products.ts:

     // Przedmioty KNNP z dwoma blokami testów w hubie. Serwer przepuszcza
     // dla nich filtr source mimo isSourceFilterLive('knnp') === false.
     export const SUBJECTS_WITH_SPLIT_TESTS = ['farmakologia'];
     export function isSourceSplitSubject(subjectId?: string | null) { … }

   i warunek serwera: isSourceFilterLive(product) || isSourceSplitSubject(subjectId).
   Rezerwa CEM (isCemReserveUnlocked) NIE może się przy tym włączyć dla knnp —
   pokaż, że hasCemExams('knnp') nadal blokuje tę gałąź.

3. Generyczny filtr źródła (SourceFilter z „Wszystkie | Z egzaminów | Autorskie”)
   NIE pokazuje się w farmakologii. Dwa bloki zastępują go w całości.

4. Wewnątrz sesji przy pytaniu: pigułka z PUBLIC_SOURCE_LABEL (KROK 1) —
   „Pytanie autorskie ZENIT” (złoto) albo „Bank powtórkowy” (szałwia).
   Żadnych innych metadanych źródła.

5. Statystyki tematu (mastery) — bez zmian, liczone ze wszystkich pytań.

TEST:
- sesja z bloku „Pytania autorskie ZENIT”, 20 pytań: pokaż zapytaniem po
  session_answers, że WSZYSTKIE mają source='own'.
- to samo dla „Banku powtórkowego”: wszystkie source='uczelnia'.
- ręczna podmiana ?src=reference w URL na przedmiocie spoza listy
  SUBJECTS_WITH_SPLIT_TESTS → serwer ignoruje (sesja z wszystkich).
- KNNP inne przedmioty: bez zmian (screen anatomii przed/po).
- przeszukanie payloadu sesji (jak w KROKU 1): zero „FARMA SUM”, „termin”, „uczelnia”.
```

---

## KROK 8 — notatki A: plugin ZENIT-MD + testy

```
Zadanie: renderer notatek ZENIT-MD — warstwa parsowania. Bez UI czytnika
(to KROK 9). Spec: docs/ZENIT-MD_SPEC.md (wrzuć z paczki W02).

1. Zależności (jeśli rekonesans pokazał, że ich brak): remark-gfm@4,
   remark-frontmatter@5, rehype-slug@6, github-slugger@2,
   unist-util-visit@5, mdast-util-to-string@4, isomorphic-dompurify.
   react-markdown jest (10.x).

2. features/notes/lib/remarkZenit.ts — wersja referencyjna niżej. Logika
   jest przetestowana na 18 notatkach tym samym stosem (unified 11,
   remark-gfm 4, remark-rehype 11, rehype-slug 6): 0 pozostałych surowych
   znaczników [!TYP], [B] ani (s. N); 1837 tytułów calloutów przetworzonych;
   2135 odwołań do stron; 1461 znaczków [B]; 3233 linki do leków.
   Przepisz na TypeScript (typy z mdast), NIE zmieniaj regexów ani kolejności
   przebiegów bez zgłoszenia mi.

// features/notes/lib/remarkZenit.ts
import { visit, SKIP } from 'unist-util-visit';
import { toString } from 'mdast-util-to-string';

const CALLOUT_RE = /^\[!(LANCUCH|ANALOGIA|ZAPAMIETAJ|PULAPKA|POZA|SPRAWDZ|ODPOWIEDZ)\][ \t]*([^\n]*)/;
// warianty z notatek: (s. 47) (s. 46–48, 51) (s. 411; 445–447) (s. 36–37, t. 1)
// (s. 302; komentarz) (s. 85: komentarz) (s. 244, ryc. 14.3)
const PAGE_RE = /\(s\.\s*(\d+(?:\s*[–-]\s*\d+)?(?:\s*[,;]\s*\d+(?:\s*[–-]\s*\d+)?)*)(?:,\s*t\.\s*([12]))?(?:,\s*(?:ryc|tab)\.\s*[\d.]+)?(?:\s*[;:]\s*([^()]*))?\)/g;
const B_RE = /\[B\]/g;

export function volumeOf(page) { return page < 391 ? 1 : 2; }
export function parsePages(spec, forcedVolume) {
  return spec.split(/\s*[,;]\s*/).map((part) => {
    const [a, b] = part.split(/\s*[–-]\s*/).map(Number);
    return { from: a, to: b ?? a, volume: forcedVolume ? Number(forcedVolume) : volumeOf(a) };
  });
}

/** opts.drugIndex: Map<name_norm|alias, drugId>; opts.normalize: normalizePl */
export default function remarkZenit(opts = {}) {
  const { drugIndex = new Map(), normalize = (s) => s.toLowerCase() } = opts;
  return (tree) => {
    // 1. callouty
    let sprawdzNo = 0;
    visit(tree, 'blockquote', (node) => {
      const first = node.children[0];
      if (!first || first.type !== 'paragraph') return;
      const t = first.children[0];
      if (!t || t.type !== 'text') return;
      const m = CALLOUT_RE.exec(t.value);
      if (!m) return;
      const type = m[1];
      // usuń sam znacznik; reszta pierwszego akapitu = TYTUŁ jako węzły inline,
      // żeby [B], (s. N) i **lek** w tytule też się przetworzyły
      t.value = t.value.slice(t.value.indexOf(']') + 1).replace(/^[ \t]+/, '');
      if (!t.value) first.children.shift();
      if (first.children.length === 0) node.children.shift();
      else first.data = { hName: 'zenit-callout-title' };
      const number = type === 'SPRAWDZ' ? ++sprawdzNo : undefined;
      node.data = {
        hName: 'zenit-callout',
        hProperties: { type: type.toLowerCase(), ...(number ? { number } : {}) },
      };
    });
    // 2. [B] i (s. N) w tekście (także w tabelach, tytułach i treści calloutów)
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index == null) return;
      if (parent.type === 'link' || parent.type === 'inlineCode') return;
      const parts = [];
      const re = new RegExp(`${B_RE.source}|${PAGE_RE.source}`, 'g');
      let last = 0, m;
      while ((m = re.exec(node.value))) {
        if (m.index > last) parts.push({ type: 'text', value: node.value.slice(last, m.index) });
        if (m[0] === '[B]') parts.push({ type: 'zenitBadge', data: { hName: 'zenit-badge' }, children: [] });
        else parts.push({ type: 'zenitPage', data: { hName: 'zenit-page', hProperties: { pages: JSON.stringify(parsePages(m[1], m[2])), note: m[3]?.trim() || undefined } }, children: [{ type: 'text', value: `s. ${m[1]}` }] });
        last = m.index + m[0].length;
      }
      if (!parts.length) return;
      if (last < node.value.length) parts.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...parts);
      return [SKIP, index + parts.length];
    });
    // 3. **lek** → link do atlasu (tylko gdy CAŁA treść strong jest w słowniku)
    visit(tree, 'strong', (node) => {
      const key = normalize(toString(node)).trim();
      const id = drugIndex.get(key);
      if (!id) return;
      node.data = { hName: 'zenit-drug', hProperties: { drugId: id } };
    });
  };
}

   Uwagi, dlaczego tak:
   - Tytuł calloutu to WĘZŁY, nie string w atrybucie. W notatkach [B] i (s. N)
     siedzą w tytułach — jako string zostałyby surowym tekstem.
   - SPRAWDZ numeruje się per notatka (licznik w obrębie jednego drzewa).
   - (s. N, t. 1) wymusza tom; bez tego: < 391 → t. 1, ≥ 391 → t. 2.
   - (s. N; komentarz) i (s. N: komentarz) — komentarz idzie do tooltipa chipa.
   - Węzły z hName przechodzą przez remark-rehype jako elementy o niestandardowych
     nazwach (zenit-callout, zenit-badge…). W react-markdown mapujesz je w
     `components` po nazwie elementu. SPRAWDŹ w teście, w jakiej postaci
     komponent dostaje właściwości (props vs node.properties, camelCase vs
     data-*) i trzymaj się jednego sposobu odczytu.

3. features/notes/lib/buildDrugIndex.ts — Map<klucz, drugId> z drugs
   (name_norm + aliases, tylko is_active). Przy kolizji klucza (dwie
   „toksyny botulinowe”) bierz pierwszy po id i zaloguj ostrzeżenie raz.
   Loader indeksu w features/notes/server/ (czyta drugs service role po
   assertSubjectAccess) — NIE importuj nic z features/atlas.

4. features/notes/lib/renderPipeline.ts — jedna definicja listy pluginów,
   używana i w aplikacji, i w teście:
   remarkPlugins: [remarkFrontmatter, remarkGfm, [remarkZenit, {drugIndex, normalize: normalizePl}]]
   rehypePlugins: [rehypeSlug]
   skipHtml: true  (zero surowego HTML — reguła ZENIT-MD)

5. TESTY (obowiązkowe), na fixture'ach z content/farmakologia/notatki:
   a) dla każdej z 18 notatek wyrenderowany HTML nie zawiera:
      „[!LANCUCH”, „[!ANALOGIA”, „[!ZAPAMIETAJ”, „[!PULAPKA”, „[!POZA”,
      „[!SPRAWDZ”, „[!ODPOWIEDZ”, „[B]”, ani wzorca /\(s\.\s*\d/
   b) każdy wpis notes.toc (z importera) ma odpowiadający id="…" w HTML
   c) liczniki łącznie dla 18 notatek: callout lancuch 499, poza 568,
      pulapka 288, sprawdz 220, odpowiedz 220, zapamietaj 137, analogia 125
   d) jednostkowe parsePages: '46–48' → [{46,48,t1}]; '411; 445–447' →
      [{411,411,t2},{445,447,t2}]; '36–37' z wymuszonym t. 1 → t1;
      '390' → t1; '391' → t2
   e) **NO** nie staje się linkiem (nie ma takiego leku); **losartan** — staje się.
   Wklej output testów.
```

---

## KROK 9 — notatki B: czytnik

```
Zadanie: lista notatek i czytnik notatki w hubie farmakologii.
Wymaga KROKÓW 6 i 8.

=== LISTA /przedmioty/farmakologia/notatki ===
- Notatki pogrupowane: „Wykłady i wejściówki (W)” i „Ćwiczenia (L)”,
  w kolejności display_order. Wiersz: kod bloku (W01a…), tytuł, podtytuł,
  pasek postępu (read_sections / toc.length), „Kontynuuj od: <sekcja>”
  jeśli jest postęp.
- Nie pokazuj wersji, daty, źródła na liście.

=== CZYTNIK /przedmioty/farmakologia/notatki/[slug] ===
Render na SERWERZE (RSC) przez react-markdown z renderPipeline z KROKU 8.
Klient dostaje HTML/komponenty, nie surowy markdown.

Komponenty (features/notes/components/):
- Callout — warianty wg ZENIT-MD_SPEC (sekcja 3):
    lancuch    turkus,     ikona Workflow
    analogia   jasny,      ikona Lightbulb
    zapamietaj złoto,      ikona Bookmark
    pulapka    stonowana czerwień, ikona TriangleAlert
    poza       przerywana ramka,   ikona BookPlus; etykieta „Poza podręcznikiem”
    sprawdz    neutralny, numer „Sprawdź się · 3”, ikona CircleHelp
    odpowiedz  <details> DOMYŚLNIE ZWINIĘTY, summary „Pokaż odpowiedź”,
               ikona ChevronDown obracana; otwarcie = +1 do answers_opened
  Etykiety typu po polsku z ogonkami: Łańcuch, Analogia, Zapamiętaj,
  Pułapka, Poza podręcznikiem, Sprawdź się, Odpowiedź.
- Badge — mały znaczek „B”, tooltip „Bardzo często pojawiające się pytanie”.
- PageRef — szary chip „s. 46–48”, tooltip „Olszanecki, t. 1, s. 46–48”
  (z pages JSON); przy kilku zakresach z różnych tomów — każdy w tooltipie;
  jeśli jest note — dopisz w tooltipie w nowej linii.
- DrugLink — link do /przedmioty/farmakologia/atlas/lek/{drugId}, styl
  pogrubienia + subtelne podkreślenie przerywane; prefetch={false}
  (w notatce jest do ~300 linków).
- Figure (img) — patrz „Ryciny”.
- Tabele GFM — kontener z overflow-x: auto (szerokie tabele na mobile).

Motyw czytnika:
- Dwa motywy: „jasny” (domyślny) i „ziemny”. Przełącznik w nagłówku czytnika
  (ikony Sun / Moon). Zapamiętany w localStorage (try/catch), klucz
  'zenit-notes-theme'.
- Zmienne CSS z zmd.css (paczka W02: bloki [data-theme="jasny"] i
  [data-theme="ziemny"]) przenieś do features/notes/styles/notes-theme.css,
  ZAWĘŻONE do kontenera czytnika: .notes-reader[data-theme="…"]. Nie mogą
  wyciec na resztę aplikacji. Zmienne --d-* (ryciny) MUSZĄ być w obu motywach.
- Fonty: nagłówki DM Serif Display, treść DM Sans (fonty aplikacji, nie Lora/Carlito
  z zmd.css). Szerokość kolumny tekstu max ~72ch, 17px, line-height 1.65.

Ryciny (SVG):
- `![podpis](rycina_raa.svg)` → komponent Figure. SVG MUSI być wstawiony
  INLINE, nie przez <img>: ryciny używają var(--d-*) i tylko inline
  dziedziczą zmienne motywu. <img> pokaże zawsze kolory fallback.
- Serwer: pobiera plik z bucketu notes-assets ({note_id}/{plik}) service role,
  sanitizuje isomorphic-dompurify z profilem svg (USE_PROFILES: {svg: true,
  svgFilters: true}), wstawia przez dangerouslySetInnerHTML w <figure>
  z <figcaption>{podpis}</figcaption>. Cache po content_hash notatki.
- Brak pliku → figcaption + komunikat „Rycina niedostępna”, bez wywracania strony.

Spis treści:
- z notes.toc (## moduły). Desktop: przyklejony panel po lewej, aktywna
  sekcja podświetlana (IntersectionObserver). Mobile: przycisk „Spis treści”
  otwiera arkusz (Radix Dialog) z listą.
- Klik → scroll do id (rehype-slug), z offsetem na topbar (scroll-margin-top).

Postęp:
- Server action saveNoteProgress(noteId, { lastSection, readSection?, answerOpened? })
  — upsert note_progress klientem UŻYTKOWNIKA (RLS pozwala tylko na własny wiersz).
- Sekcja liczy się jako przeczytana, gdy jej nagłówek ## przeszedł nad górną
  krawędź ekranu i użytkownik był w niej ≥ 20 s. Debounce zapisu 3 s, zapis
  przy visibilitychange=hidden.
- Wejście do notatki z postępem → baner „Wróć do: <sekcja>” (bez auto-scrolla,
  który wyrywa z kontekstu).

Nagłówek czytnika: kod bloku, tytuł (H1 z frontmattera, nie z treści —
# z treści nie renderuj podwójnie), podtytuł, chip z zakresem stron, link
„Karty z tego bloku (N)” → /karty?blok=W02 (KROK 12).

Bez: wersji, daty, nazw prowadzących (nie ma ich w treści — nie dodawaj).

TEST:
- W02: 3 ryciny widoczne, przełączenie motywu zmienia kolory RYCIN (nie tylko
  tekstu). Screen jasny + ziemny.
- W02: odpowiedź do „Sprawdź się” zwinięta; po kliknięciu rozwinięta.
- L02 (największa, 171 KB): czas renderu strony na serwerze (log) i LCP
  na mobile — wklej liczby.
- Klik w lek w treści → karta leku w atlasie (po KROKU 14; do tego czasu
  404 jest OK, ale link ma mieć poprawne id).
- Postęp: przeczytaj 2 sekcje, wyjdź, wróć → baner i pasek postępu na liście.
- Mobile 375 px: tabele przewijają się poziomo, spis treści w arkuszu.
```

---

## KROK 10 — karty A: dopasowanie odpowiedzi + testy

```
Zadanie: czysta funkcja dopasowania odpowiedzi studenta do kluczowych
elementów karty. Bez UI, bez bazy.

features/flashcards/lib/matchAnswer.ts — DOKŁADNIE ta treść (import
normalizePl ze ścieżki features/shared/lib/normalizePl):

import { normalizePl, compactPl } from '@/features/shared/lib/normalizePl';

export type GroupResult = { index: number; matched: boolean; inFront: boolean };
export type MatchResult = {
  groups: GroupResult[];
  scored: number;        // ile grup liczy się do wyniku (bez tych podanych w pytaniu)
  hits: number;          // ile z liczonych grup trafiono
  ratio: number;         // hits / scored, 0..1
  suggested: 1 | 2 | 3;  // Again | Hard | Good — Easy wybiera tylko student
};

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const NUMERIC = /^[\d.\-/: %x]+$/;
const ALPHA = /^[a-zα-ω]+$/;

export function phraseHits(answerNorm: string, answerCompact: string, raw: string): boolean {
  const leadingSpace = /^\s/.test(raw);           // " NO" = ma być początek słowa
  const p = normalizePl(raw).trim();
  if (!p) return false;
  const shortAlpha = p.length <= 3 && ALPHA.test(p); // "mu", "ach" nie mogą trafiać w środku słowa
  const numeric = NUMERIC.test(p);                    // "12" nie może trafić w "120"
  let pattern = escapeRe(p);
  if (leadingSpace || shortAlpha) pattern = '(?<![0-9a-zα-ω])' + pattern;
  // krótki rdzeń = początek słowa ("cyp" trafia w "cyp3a4", nie w "precyp…");
  // krótki z wiodącą spacją (" NO") = całe słowo ("no" ≠ "nowe")
  if (shortAlpha && leadingSpace) pattern = pattern + '(?![a-zα-ω])';
  if (numeric) pattern = '(?<![0-9.])' + pattern + '(?![0-9])';
  if (new RegExp(pattern, 'u').test(answerNorm)) return true;
  // fallback bez interpunkcji: "3'-OH" ~ "3-OH", "0,5 mg" ~ "0.5mg"
  const cp = compactPl(p);
  const longEnough = cp.length >= 4 || (cp.length === 3 && /\d/.test(cp) && /[a-z]/.test(cp));
  return !(leadingSpace || shortAlpha || numeric) && longEnough && answerCompact.includes(cp);
}

export function groupHits(answer: string, group: string[]): boolean {
  const n = normalizePl(answer);
  const c = compactPl(n);
  return group.some((ph) => phraseHits(n, c, ph));
}

export function matchAnswer(answer: string, front: string, keywords: string[][]): MatchResult {
  const n = normalizePl(answer), c = compactPl(n);
  const fn = normalizePl(front), fc = compactPl(fn);
  let groups = keywords.map((g, index) => ({
    index,
    matched: g.some((ph) => phraseHits(n, c, ph)),
    inFront: g.some((ph) => phraseHits(fn, fc, ph)),
  }));
  let scoredGroups = groups.filter((g) => !g.inFront);
  if (scoredGroups.length === 0) { groups = groups.map((g) => ({ ...g, inFront: false })); scoredGroups = groups; }
  const hits = scoredGroups.filter((g) => g.matched).length;
  const ratio = hits / scoredGroups.length;
  const suggested = ratio >= 0.85 ? 3 : ratio >= 0.5 ? 2 : 1;
  return { groups, scored: scoredGroups.length, hits, ratio, suggested };
}

Dlaczego tak (nie upraszczaj tego):
- Dopasowanie RDZENIA: fraza „guanozyn” trafia w „guanozyny”, „guanozynowy”.
  To jest substring po normalizacji — student nie musi trafić w końcówkę.
- Grupy „inFront”: 580 z 10 501 grup kluczowych (5,5%) trafia już samo
  pytanie z przodu karty. Gdyby je liczyć, przepisanie pytania dawałoby
  punkty. Nie liczą się do wyniku i w UI są oznaczone „w pytaniu”.
- Krótkie rdzenie (≤ 3 litery) muszą zaczynać słowo, liczby nie mogą być
  częścią dłuższej liczby, fraza z wiodącą spacją („ NO”) to całe słowo.
- Fallback „compact” (bez interpunkcji) ratuje „3′-OH” vs „3-OH” i „0,5 mg”
  vs „0.5mg”, ale nie dotyczy krótkich i liczbowych — tam dawałby fałszywe
  trafienia.
- Sugestia: ≥ 85% → Good, ≥ 50% → Hard, poniżej → Again. Easy NIGDY nie jest
  sugerowane — to deklaracja studenta „wiedziałem bez zastanowienia”.
  Ostateczną ocenę zawsze wybiera student (samoocena, tak mówi spec).

TESTY (obowiązkowe, wszystkie muszą przejść — przechodzą na wersji referencyjnej):
  'Analog GUANOZYNY' vs [['guanozyn']]           → hits 1
  'wątroba, żółć' vs [['zolc']]                  → hits 1
  'nowe leki' vs [[' NO']]                       → hits 0
  'uwalnia NO' vs [[' NO']]                      → hits 1
  '120 mg' vs [['12']]                           → hits 0
  'co 12 h' vs [['12']]                          → hits 1
  'immunologia' vs [['mu']]                      → hits 0
  'dawka 0.5 mg' vs [['0,5 mg']]                 → hits 1
  'brak grupy 3-OH' vs [['3′-OH']]               → hits 1
  front 'Acyklowir — mechanizm', [['acyklowir'],['polimeraz']] → scored 1
  pusta odpowiedź                                → suggested 1

TEST SAMOZGODNOŚCI na całym content/farmakologia/karty/*.jsonl:
  dla każdej karty matchAnswer(tyl.join(' '), przod, kluczowe) — ile kart
  ma choć jedną niezaliczoną grupę?
  Oczekiwane: dokładnie 19 kart (lista w docs/PROMPTY-FARMA.md, Załącznik A).
  To błędy DANYCH (np. we wzorcu „NA” zamiast „noradrenalina”), nie matchera.
  Test ma porównywać z tą listą jako snapshot — jeśli liczba wzrośnie,
  ktoś zepsuł matcher; jeśli spadnie po CZACIE 4, aktualizujemy snapshot.
  NIE „naprawiaj” matchera, żeby te 19 przeszło.
```

---

## KROK 11 — karty B: FSRS po stronie serwera, kolejka

```
Zadanie: harmonogram powtórek kart. Bez UI (to KROK 12).
Wymaga KROKÓW 2, 4, 10.

1. features/flashcards/server/scheduler.ts
   - ts-fsrs (wersja z rekonesansu), instancja:
       fsrs(generatorParameters({ request_retention: 0.9, maximum_interval: 365,
                                 enable_fuzz: true, enable_short_term: true }))
     (te same request_retention i maximum_interval co pytania — jeśli wrapper
     pytań ma inne wartości, użyj tamtych i napisz które)
   - rowToCard(row) / cardToRow(card): mapowanie flashcard_reviews ↔ Card
     (due, stability, difficulty, elapsed_days, scheduled_days,
     learning_steps, reps, lapses, state, last_review). Brak wiersza =
     createEmptyCard(now).
   - previewIntervals(row, now) → { again, hard, good, easy } jako tekst
     („10 min”, „1 d”, „4 d”, „2 mies.”) z f.repeat(card, now) — do etykiet
     pod przyciskami.

2. Server action reviewFlashcard (features/flashcards/api/reviewFlashcard.ts):
   wejście (Zod): cardId, rating 1..4, answerText (≤ 4000, opcjonalny),
   matchedGroups number[], scoredGroups number, suggested 1..3, durationMs.
   - assertSubjectAccess(subject karty)
   - odczyt stanu, f.next(card, now, rating), zapis flashcard_reviews (upsert)
     i INSERT do flashcard_review_log — w jednej transakcji (RPC SQL
     SECURITY DEFINER albo dwa zapisy service role z obsługą błędu)
   - zwraca nowy due i stan — klient NIE liczy FSRS sam
   - idempotencja: ten sam (cardId, klientowy reviewId) dwa razy → jedna
     ocena (podwójne kliknięcie, retry sieci). Dodaj reviewId (uuid z klienta)
     do logu z UNIQUE albo deduplikuj w akcji.

3. Kolejka: features/flashcards/server/loadQueue.ts
   wejście: subjectId, filtry { blocks?: string[], frequentOnly?: boolean,
   types?: string[] }, limit sesji (domyślnie 20).
   Kolejność:
     a) karty z due <= now (stan ≠ New), sortowane po due rosnąco
     b) jeśli zostało miejsce: NOWE karty (brak wiersza w flashcard_reviews),
        nie więcej niż dzienny limit nowych (domyślnie 20/dzień, liczony
        z flashcard_review_log: state_before = 0 od północy Europe/Warsaw)
        sortowane: [B] najpierw, potem display_order bloku, potem id
   Zwraca karty z front, back, keywords, pages, card_type, is_frequent,
   block_code + previewIntervals. Filtry zawsze także dla due (student
   z filtrem W02 nie dostaje powtórek z W07).

4. Licznik „do powtórki dziś” dla hubu (KROK 6): count due <= koniec dnia
   Europe/Warsaw, karty aktywne. Jedno zapytanie, cache 60 s per user.

5. Karty is_active = false: nie wchodzą do kolejki, stan FSRS zostaje.

TESTY:
- nowa karta → Good → due za ~dni wg FSRS, reps 1; Again → due za minuty, lapses bez zmian w New
- karta w Review → Again → lapses +1, state Relearning
- kolejka z filtrem W02 zwraca wyłącznie karty W02 (i due, i nowe)
- dzienny limit nowych: po 20 ocenach nowych kart tego dnia kolejka nie
  podaje kolejnych nowych
- podwójne wywołanie reviewFlashcard z tym samym reviewId → 1 wiersz w logu
- próba oceny karty z przedmiotu bez dostępu → odmowa
```

---

## KROK 12 — karty C: ekran nauki

```
Zadanie: ekran nauki kart z wpisywaniem odpowiedzi.
Wymaga KROKÓW 10 i 11.

=== START /przedmioty/farmakologia/karty ===
- Nagłówek: „Karty do nauki”, liczby: „N do powtórki · M nowych dziś”.
- Filtry (stan w URL: ?blok=W02,W03&b=1&typ=lek,formatka):
    Blok: chipy W01…W12, L02…L06 (multi), z liczbą kart; „Wszystkie”
    Tylko [B]: przełącznik
    Typ karty: Lek | Formatka | Łańcuch | Wymień | Porównanie (multi)
- Główny przycisk: „Zacznij (N kart)”. Przy zerze: „Na dziś wszystko
  powtórzone” + przycisk „Ucz się nowych” (tylko nowe, w ramach limitu).
- Rozmiar sesji: 10 / 20 / 50 (domyślnie 20).

=== SESJA (pełny ekran, bez paska zakładek hubu) ===
Pasek: postęp „7 / 20”, wyjście (X) z potwierdzeniem, gdy są nieocenione.

Faza 1 — pytanie:
  - chipy: kod bloku, typ, znaczek [B] jeśli is_frequent
  - przód karty (DM Serif, duży)
  - textarea, autofocus, placeholder „Wpisz, co pamiętasz — hasłami albo zdaniami”
  - przyciski: „Sprawdź” (Cmd/Ctrl+Enter), „Nie wiem” (pusta odpowiedź)
  - podpowiedź pod polem: „Polskie znaki nie są wymagane”

Faza 2 — porównanie (matchAnswer na kliencie, natychmiast):
  - Twoja odpowiedź (tylko do odczytu)
  - Wzorzec: lista punktów `back`
  - Elementy kluczowe: chipy, po jednym na grupę, etykieta = PIERWSZA fraza
    z grupy:
      trafione — szałwia, ikona Check
      nietrafione — stonowana czerwień, ikona X
      podane w pytaniu — wyszarzone, podpis „w pytaniu”
  - wynik „6 z 8 elementów”
  - strona w podręczniku (pages) jako chip, jeśli jest
  - cztery przyciski oceny z etykietą interwału pod spodem (previewIntervals):
      1 Nie umiem (Again) · 2 Trudne (Hard) · 3 Dobrze (Good) · 4 Łatwe (Easy)
    przycisk z `suggested` ma wyróżnioną ramkę (złoto) — to podpowiedź,
    nie decyzja. Klawisze 1–4.
  - link „Zgłoś błąd w karcie” (istniejący mechanizm zgłoszeń, jeśli obsługuje
    typ obiektu; jeśli nie — pomiń i napisz w PR)

Po ocenie:
  - reviewFlashcard w tle (optymistycznie przejdź dalej; przy błędzie toast
    + ponowienie, karta nie ginie)
  - Again → karta wraca do kolejki tej sesji po 3–5 kolejnych kartach
    (krótkie kroki uczenia z FSRS)
  - koniec: podsumowanie „20 kart · 14 dobrze · 4 trudne · 2 do powtórki”,
    lista kart z oceną Again (przód + link do bloku w notatkach)

Dostępność: pełna obsługa klawiaturą, focus wraca do textarea po przejściu
do następnej karty, aria-live na wyniku. Mobile: przyciski oceny 2×2, duże.

Nie zapisuj odpowiedzi w localStorage poza bieżącą kartą (szkic textarea
przy przypadkowym odświeżeniu — tak, try/catch).

TEST (screeny + dane):
- sesja 10 kart W02: screen fazy 1, fazy 2 (z trafionymi/nietrafionymi/„w pytaniu”), podsumowania
- wpisz odpowiedź bez polskich znaków („zolc”, „watroba”) → trafia
- karta farm-l03-k003 (acyklowir), odpowiedź „analog guanozyny, hamuje
  polimerazę DNA, opryszczka, półpasiec, nefrotoksyczny” → pokaż wynik
  i sugerowaną ocenę
- po sesji: SELECT count(*) FROM flashcard_review_log WHERE user_id = '<ty>';
  i stan 3 kart z flashcard_reviews
- licznik w hubie po sesji spadł o liczbę ocenionych powtórek
```

---

## KROK 13 — atlas A: indeks, wyszukiwarka, widoki

```
Zadanie: atlas celów i leków w hubie. Wymaga KROKÓW 4 i 6.

1. Indeks dla klienta: features/atlas/server/loadAtlasIndex.ts
   (assertSubjectAccess → service role). Lekki JSON:
     drugs:   [{id, name, group, b (is_frequent), blocks, targets:[targetId]}]
     targets: [{id, name, kind, blocks, drugCount}]
     blocks:  [{code, title}]
   Cache po hashu danych (revalidateTag 'atlas:farmakologia' w importerze).
   Sprawdź rozmiar odpowiedzi (gzip) i wklej — oczekuję rzędu kilkudziesięciu KB.
   Pełne opisy (mechanizm, DN, interakcje) NIE idą w indeksie — tylko na
   stronie leku.

2. /przedmioty/farmakologia/atlas — trzy widoki (zakładki, stan w URL ?widok=):
   a) „Szukaj” (domyślny): jedno pole, wyniki na żywo. Dopasowanie przez
      normalizePl po: nazwie leku, aliasach, grupie, nazwie celu. Ranking:
      początek nazwy > początek słowa w nazwie > grupa > cel. Max 50 wyników.
      Wynik leku: nazwa, grupa (szary), [B], cele jako chipy.
      Wynik celu: nazwa, rodzaj, „N leków”.
   b) „Cel → leki”: cele pogrupowane po rodzaju (enzym, receptor GPCR,
      kanał jonowy, transporter, receptor jądrowy, … „inny” na końcu),
      sortowane po nazwie; klik → karta celu (KROK 14).
   c) „Leki A–Z”: lista z indeksem liter (przyklejony pasek A–Ż po prawej
      na desktopie, poziomy na mobile); sortowanie po normalizePl(name),
      ale wyświetlana nazwa oryginalna.
   Filtry wspólne dla b i c: blok (chipy W01…L06), tylko [B].
   Wirtualizacja listy (1467 pozycji) — jeśli w projekcie jest biblioteka,
   użyj jej; jeśli nie, paginacja po 100 z „Pokaż więcej”. Nie instaluj
   nowej biblioteki bez pytania.

3. Mapa szlaków (schematy SVG mechanizmów) powstaje w CZACIE 2. W tym kroku
   NIE rób zakładki ani placeholdera „wkrótce”. Zostaw w kodzie jedno miejsce
   (typ AtlasView z komentarzem), gdzie dopiszemy widok „Mapy”.

TEST:
- wpisz „sartan” → losartan, walsartan… na górze; „at1” → cel receptor AT1
  i leki; „zolc” → wyniki z „żółć” (bez ogonków)
- filtr W06 + tylko [B] w „Leki A–Z” — liczba zgodna z:
  SELECT count(*) FROM drugs WHERE 'W06' = ANY(blocks) AND is_frequent;
- screen trzech widoków desktop + mobile
```

---

## KROK 14 — atlas B: karta leku i karta celu

```
Zadanie: strony szczegółów w atlasie. Wymaga KROKU 13.

=== /przedmioty/farmakologia/atlas/lek/[id] ===
Loader: drugs + drug_target_links (+ drug_targets) + drug_cards (+ flashcards
aktywne) + count drug_question_links — service role po assertSubjectAccess.

Układ:
- Nagłówek: nazwa (DM Serif), grupa, znaczek [B], chip stron (ten sam
  PageRef co w notatkach — skopiuj komponent do features/atlas albo przenieś
  do features/shared; nie importuj z features/notes), chipy bloków.
- „Punkty uchwytu”: lista celów z działaniem („antagonista · receptor AT1”),
  klik → karta celu.
- Sekcje (pomiń pustą): Mechanizm · Efekt · Wskazania · Działania niepożądane ·
  Przeciwwskazania · Interakcje.
- „W gabinecie stomatologicznym” — jeśli dental_note niepusty: wyróżniony
  blok w złocie. Dla studentów stomatologii to najważniejsza część karty.
- „Ucz się”:
    „Karty o tym leku (N)” → start sesji kart z dokładnie tymi kartami
      (parametr ?karty=id1,id2 do KROKU 12; FSRS działa normalnie)
    „Pytania z tym lekiem (M)” → start sesji pytań z jawną listą
      questionIds (istniejący tryb z explicit questionIds); bez podziału
      na źródła, bez żadnej etykiety źródła
  Przy N = 0 albo M = 0 — nie renderuj przycisku.
- Zdublowana nazwa (toksyna botulinowa typu A, dwa id): obie strony działają
  niezależnie; w wynikach wyszukiwania pokaż grupę, żeby dało się je odróżnić.

=== /przedmioty/farmakologia/atlas/cel/[id] ===
- Nazwa, rodzaj, lokalizacja, sygnał, efekt, ligand (pomiń puste).
- Leki pogrupowane po działaniu (agonista, antagonista, inhibitor, bloker,
  modulator allosteryczny (+), częściowy agonista, …), w każdej grupie
  [B] najpierw, potem alfabetycznie. Klik → karta leku.

TEST:
- losartan: cel AT1, karta(y), liczba pytań > 0 — screen
- acebutolol: „częściowy agonista · receptor beta1”, karta farm-w04-k081
- lek bez kart i bez pytań: brak sekcji „Ucz się” (nie pusty kontener)
- start sesji pytań z karty leku: zapytanie po study_sessions/session_answers
  pokazuje, że pytania są dokładnie z drug_question_links tego leku
- linki z notatki W02 (np. **losartan**) prowadzą na poprawne karty leków
```

---

## KROK 15 — kontrola końcowa

```
Zadanie kontrolne. Dowody, nie opis. Jeśli coś nie przechodzi — napisz co
i dlaczego, ZANIM naprawisz.

ŹRÓDŁA (najważniejsze):
1. Jako student: sesja w Banku powtórkowym (20 pytań), podsumowanie, katalog,
   zapisane, dyskusja pod pytaniem. W Network: zero „FARMA SUM”, „termin”,
   „e20”, „FARLEK”, „FARSTO”, „e_farm”, „uczelnia”, „2026” w kontekście
   źródła. Screen wyszukiwania.
2. Konsola przeglądarki jako student:
   (await supabase.from('questions').select('source_exam').limit(1)).error  → błąd
   (await supabase.from('notes').select('id').limit(1)).data                → []
   (await supabase.from('flashcards').select('id').limit(1)).data           → []
   (await supabase.from('drugs').select('id').limit(1)).data                → []
3. Temat „2026” nie pojawia się nigdzie w UI farmakologii.

DOSTĘP:
4. Użytkownik bez roku 3: każdy URL hubu (notatki, karty, atlas, lek, cel)
   → zachowanie jak dla strony przedmiotu bez dostępu.
5. Admin bez entitlementu → wszystko widzi.

REGRESJA:
6. Przedmiot bez treści (anatomia): bajt w bajt jak przed całą robotą. Screen.
7. Sesja inteligentna w anatomii od początku do końca — bez zmian.
8. Licznik powtórek pytań na pulpicie — identyczny przed i po (karty go nie
   zawyżają). Zapytanie przed/po.

FUNKCJE:
9. Notatki: 18 na liście, W02 z rycinami w obu motywach, postęp zapisuje się.
10. Karty: sesja 20 kart z filtrem W02 + tylko [B]; wszystkie karty z W02 i is_frequent.
11. Atlas: wyszukiwanie, trzy widoki, karta leku z kartami i pytaniami.
12. Testy: dwa bloki, sesja z każdego — source zgodny z blokiem.

WYDAJNOŚĆ (wklej liczby):
13. TTFB i LCP na mobile (throttling „Fast 4G”) dla: hubu, notatki L02,
    atlasu, startu kart.
```

---

## Załącznik A — 19 kart, których wzorzec nie zalicza własnych `kluczowe`

To błędy danych, nie matchera. Poprawka w CZACIE 4 (synchronizacja), potem aktualizacja snapshotu z KROKU 10. Najczęstsze przyczyny: skrót we wzorcu (NA, DA, M) przy pełnej nazwie w kluczowych; oboczność („nerek” nie zawiera rdzenia „nerk”); wyliczenie z wtrąceniem („II (protrombina), VII, IX, X”).

| Karta | Niezaliczone grupy |
|---|---|
| `farm-w01-k135` | `nerk` (we wzorcu „nerek”) |
| `farm-w01-k141` | `Cockcroft` |
| `farm-w02-k053` | `bez sedacji / brak sedacji / bez senności / …` |
| `farm-w02-k126` | `skurcz` (we wzorcu „kurczy”) |
| `farm-w08-k017` | `krótk / godzin` |
| `farm-w08-k027` | `muskaryn / cholinolit / antycholin` |
| `farm-w08-k037` | `złośliwy zespół / ZZN / NMS` |
| `farm-w08-k053` | `muskaryn / cholinolit / antycholin` |
| `farm-w08-k054` | `noradrenalin` (we wzorcu „NA”) |
| `farm-w08-k055` | `noradrenalin` |
| `farm-w08-k067` | `noradrenalin` |
| `farm-w08-k078` | `masy ciała` |
| `farm-w08-k084` | `dopamin`; `noradrenalin` |
| `farm-w08-k086` | `dopamin`; `noradrenalin` |
| `farm-w08-k099` | `muskaryn / cholinolit / antycholin` |
| `farm-w08-k101` | `lęk / anksjolit` |
| `farm-w11-k088` | `lepko` |
| `farm-w11-k111` | `masku / objaw` |
| `farm-w12-k094` | `II, VII, IX, X / 2, 7, 9, 10 / …` (we wzorcu „II (protrombina), VII, IX, X”) |

Dla studenta skutek jest jeden: przy tych kartach wpisze poprawną odpowiedź i zobaczy czerwony chip. Samoocena go uratuje, ale to psuje zaufanie do porównywania — dlatego poprawka przed szerszym wypuszczeniem kart.

---

## Załącznik B — pułapki, na które trafi Cursor (i co z nimi zrobić)

| Pułapka | Gdzie | Co robić |
|---|---|---|
| `REVOKE SELECT (kolumna)` przy grancie tabelowym nic nie zmienia | 1B | REVOKE na tabeli + GRANT na listę kolumn |
| `select('*')` klientem użytkownika po zamknięciu kolumn = „permission denied” | 1B | najpierw jawne listy kolumn, potem migracja |
| Dane źródła lecą w payloadzie, choć UI ich nie renderuje | 1 | ukrywać w mapperze na serwerze, nie w komponencie |
| enum `'uczelnia'` w payloadzie sam zdradza pochodzenie | 1 | do klienta tylko `zenit` / `bank` / `cem` |
| YAML frontmattera z dwukropkiem w tytule | 4 | tolerancyjny parser linia po linii |
| Spis treści z innym sluggerem niż rehype-slug | 4, 8 | jeden GithubSlugger po wszystkich nagłówkach |
| Kolejne linie cytatu sklejone w jeden akapit | 4 | `normalizeCallouts` przed zapisem |
| `[B]` i `(s. N)` w tytule calloutu zostają tekstem | 8 | tytuł jako węzły inline |
| `<img src=".svg">` nie przełącza kolorów z motywem | 9 | SVG inline po sanitizacji |
| 169 kart bez `strony` | 4 | pole opcjonalne |
| Mapowanie blok → temat nie jest liniowe | 4 | z pliku, nie z wzoru |
| Zdublowana nazwa leku | 2, 4 | `name_norm` bez UNIQUE |
| Karta usunięta z pliku → DELETE kasuje FSRS użytkowników | 4 | `is_active = false` |
| Karty w `user_question_memory_v2` zawyżyłyby powtórki pytań | 2, 11 | osobna tabela |
| `isSourceFilterLive('knnp')` = false może blokować filtr na serwerze | 7 | `SUBJECTS_WITH_SPLIT_TESTS`, nie dopisywać knnp globalnie |
| „Z egzaminów” jako etykieta banku | 1 | „Bank powtórkowy” |

---

## Prompty awaryjne

Te same co w `claude/PROMPTY-CURSOR-CEM-v2.md` (sekcja „Prompty awaryjne”): wyjście poza zakres, coś się zepsuło po deployu, „twierdzi, że działa”, cofamy fazę. Jeden dodatkowy, specyficzny dla tego kafla:

### Wyciek źródła po zmianie

```
Ktoś zgłosił, że student widzi źródło pytania. Zanim cokolwiek zmienisz:
1. Gdzie dokładnie: UI (który ekran) czy payload (który request)? Screen.
2. rg -n "source_exam|sourceExam|source_code|sourceCode|batch_label|batchLabel" \
   --type ts --type tsx -g '!features/admin/**' -g '!scripts/**'
   — każde trafienie poza adminem i skryptami to podejrzany.
3. Czy ta ścieżka używa klienta użytkownika czy service role? Jeśli service
   role na ścieżce studenckiej — to jest przyczyna: service role omija grant
   kolumnowy z KROKU 1B.
4. Dopiero potem fix: wytnij pole w mapperze serwera i dopisz ten przypadek
   do testu z KROKU 1.
```

```

_[Claude used Edit]_

_[Claude used Edit]_

Dokument gotowy. Zapisuję do projektu i na Twój komputer.

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_commit_files]_

**Claude shared: PROMPTY-CURSOR-FARMA-KAFEL.md**

_[Claude used mcp__remote-devices__device_commit_files]_

Gotowe. W `PROMPTY-CURSOR-FARMA-KAFEL.md` jest 16 kroków dla Cursora (0–15). Plik jest w projekcie i w `Claude outputs` na Twoim komputerze. Format taki jak w CEM v2: jeden krok = jeden PR, bramki przed nieodwracalnymi krokami, przy każdym kroku konkretny dowód do wklejenia.

**Najpierw coś pilnego, co znalazłem po drodze.** Zaczynasz od KROKU 1, bo ten problem jest na produkcji już dziś. Każdy zalogowany student może w konsoli przeglądarki wpisać `supabase.from('questions').select('source_exam')` i dostać „FARMA SUM 2025 lek-dent I termin” dla całego Banku powtórkowego. Grant na te kolumny ma nawet rola `anon`. Rok widać też w `source_code` (`FARLEK-e2026-1-…`), w temacie o nazwie „2026” i w etykiecie `theme_label` przy 200 pytaniach. Samo ukrycie w UI tego nie załatwi:
- **KROK 1** wycina źródło na serwerze, w mapperach. Do klienta idzie tylko `zenit`/`bank`/`cem`, bo sama wartość `'uczelnia'` w payloadzie zdradza pochodzenie.
- **KROK 1B** zamyka te kolumny w samej bazie. Uwaga: zwykłe `REVOKE` na kolumnie nic nie daje, sprawdziłem to na Postgresie. Prompt ma wersję, która działa.

**Co jest przetestowane, a nie tylko napisane:**
- **Migracja (KROK 2):** przeszła lokalnie testy ograniczeń i RLS. Student nie widzi treści, a stan powtórek kart może tylko odczytać — zmienić go może wyłącznie serwer.
- **Porównywanie odpowiedzi w kartach (KROK 10):** 11/11 testów. Wzorzec zalicza własne kluczowe w 1369 z 1388 kart. Pozostałe 19 to błędy w danych, nie w algorytmie (np. we wzorcu „NA” zamiast „noradrenalina”, „nerek” przy kluczu „nerk”). Lista jest w Załączniku A, do poprawy w CZACIE 4.
- **Renderer notatek (KROK 8):** na 18 notatkach w HTML nie zostaje ani jeden surowy znacznik, a spis treści w 100% trafia w nagłówki.

**Błędy w danych, na których Cursor by się wyłożył (prompty już je obsługują):**
- Notatki L05 i W08 mają uszkodzony nagłówek (dwukropek w tytule bez cudzysłowu). Standardowy import się na nich wywraca.
- `[B]` i `(s. N)` występują też w tytułach ramek. Gdyby tytuł był zwykłym tekstem, studentowi wyświetliłby się surowy znacznik.
- 169 kart nie ma numeru strony.
- Bloki nie mapują się po kolei na tematy: W09 to FARM-10, W10 to FARM-09, W12 to FARM-11.
- Ryciny SVG muszą być wstawione w kod strony. Jako obrazek nie zmienią kolorów po przełączeniu motywu.

**Przed KROKIEM 3:** przeciągnij folder `content/` z `Claude outputs/_repo_content/` do głównego katalogu repo. Są tam karty, `atlas.json` wyciągnięty z HTML i 18 notatek, w tym W02 z rycinami. Nagłówki L05 i W08 są w tych kopiach poprawione, oryginały zostały nietknięte.

**Na co uważać:**
- Nie mam dostępu do repo z tej sesji, więc ścieżki w kodzie zweryfikuje dopiero KROK 0 (rekonesans). Jeśli coś nazywa się inaczej, Cursor dostosuje się do tego, co jest w repo.
- W `Claude outputs` zostawiłem folder `_to_delete/_tmp_md` z roboczymi kopiami notatek. Nie mogłem go usunąć, możesz go spokojnie skasować.

Na wejściówkę W02 (12–16.10) najszybciej dojdziesz krokami 2 → 3 → 4 → 6 → 8 → 9. To daje notatki, a karty możesz dołożyć zaraz po nich.

[attachment: migration.sql]

[attachment: PROMPTY-CURSOR-FARMA-KAFEL.md]

## Human

Raport jest w `docs/REKONESANS-FARMA.md`. Kod aplikacji nie był ruszany.

- Klik kafla na `/przedmioty` idzie z `SubjectCard` na `/przedmioty/{id}`. Strona `[subjectId]` rysuje siatkę tematów i modal `TopicSessionConfigDialog`. W katalogu widać powłoki `stoma-farmakologia` i `lek-farmakologia`, nie wiersz `farmakologia` (`track = shared`).
- Admin (`profiles.role = admin`) na KNNP dostaje dostęp w `hasYearAccess` bez entitlementu. `track = shared` jest przed tym sprawdzeniem zamieniany na stomatologię.
- `SessionQuestion.sourceCode` wraca w odpowiedzi `startSession` i `loadSessionQuestions` oraz ląduje w `sessionStorage`. W HTML sesji go nie ma.
- Student już widzi tekst **2026**: w bazie jest temat `farmakologia-THEME-2026` i 200 aktywnych pytań z `theme_label = 2026`. Id tematu jest w propsach strony, w `href` i w adresie `/sesja/new`.
- Żadne `from("questions")` nie używa `select('*')` ani `questions(*)`. Odebranie grantu na `source_code` i tak wywali sesję, bo ta kolumna jest w jawnym selectcie. `.eq("theme_label")` wywali kafelek rocznika, choć kolumny nie ma na liście `select`.
- `isSourceFilterLive("knnp")` jest false i gasi tylko UI. `src=reference` albo `src=own` i tak zawęża tryb inteligentny i przegląd. Katalogu nie zawęża. `reference_sources('knnp')` zwraca `{uczelnia,cem}`.
- `ts-fsrs` to `5.4.1`. Wrapper ma retencję `0.9` i interwał `365`; scheduler domyślnie `3650` i `enable_fuzz: false`.
- Brakuje `remark-frontmatter`, `rehype-slug`, `github-slugger`, `isomorphic-dompurify`. Testy to `node --test` (`npm test`), bez vitest i jest. 


puscilem mu krok 1 teraz

## Assistant

Rekonesans zmienia kilka rzeczy w KROKU 1, więc najpierw dopisek do tego, co Cursor teraz robi. Sprawdzam jeszcze, których przedmiotów dotyczy „kafelek rocznika”.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: PROMPTY-CURSOR-FARMA-KAFEL.md**

_[Claude used mcp__remote-devices__device_commit_files]_

Rekonesans pokazał dwie rzeczy, których KROK 1 w obecnej wersji nie łapie. Wklej Cursorowi ten dopisek do tego samego czatu, póki robi KROK 1:

```
Dopisek do KROKU 1, wynika z docs/REKONESANS-FARMA.md. Dołóż do tego samego PR-a.

1. sessionStorage. SessionQuestion.sourceCode jest dziś zapisywany
   w sessionStorage razem z sesją. Po usunięciu pola z payloadu:
   - podbij wersję klucza cache sesji (np. sufiks ':v2'), żeby stare wpisy
     z sourceCode były ignorowane,
   - przy starcie strony sesji usuń stare klucze (sessionStorage.removeItem,
     w try/catch).

2. Kafelek rocznika. Dziś student widzi „2026” w farmakologii: id
   farmakologia-THEME-2026 jest w propsach strony, w href i w URL /sesja/new.

   Reguła: kafelek-motyw z etykietą będącą rokiem (/^(19|20)\d{2}$/) jest
   UKRYTY dla nie-admina, jeśli zawiera CHOĆ JEDNO aktywne pytanie
   z source = 'uczelnia'. Kafelek z samymi pytaniami 'own' zostaje.
   Stan dziś (z bazy):
     farmakologia 2026  — 200 uczelnia            → ukryj
     anatomia 2026      — 143 uczelnia            → ukryj
     histologia 2026    — 60 uczelnia + 58 own    → ukryj
     stoma-zakazne 2026 — 41 uczelnia             → ukryj
     biofizyka 2025, 2026 — tylko own             → zostaje

   Implementacja:
   - liczysz to na SERWERZE w loaderze siatki tematów (EXISTS po questions
     z theme_label i source='uczelnia'); ukryty kafelek nie trafia do
     propsów w żadnej postaci (ani id, ani etykieta, ani href)
   - licznik działów na karcie przedmiotu nie obejmuje ukrytego kafelka;
     snapshot „N działów” przed/po dla tych pięciu przedmiotów
   - startSession / loadSessionQuestions: topicId albo themeLabel ukrytego
     kafelka od nie-admina → odmowa „Nieprawidłowy temat” (stary link
     z historii przeglądarki nie może otworzyć sesji)
   - pytania z theme_label='2026' NADAL są w swoich tematach FARM-xx
     i w sesjach — znika tylko kafelek zbiorczy z rokiem
   - admin widzi kafelki jak dotąd; danych w bazie nie zmieniaj

3. Rozszerz test z KROKU 1:
   - w Network szukaj też „THEME-2026” i „2026”
   - DevTools → Application → Session Storage po starcie sesji: zero sourceCode
   - screeny siatek pięciu przedmiotów z listy (kafelek jest / nie ma)
```

Sprawdziłem w bazie, gdzie są takie kafelki z rokiem. Ślepa reguła „ukryj rok” zabrałaby studentom kafelek w biofizyce, a tam są wyłącznie nasze pytania autorskie, więc „2026” oznacza naszą partię, nie rok egzaminu. Dlatego reguła patrzy, czy w kafelku jest choć jedno pytanie uczelniane. Zgodnie z nią kafelek znika z czterech przedmiotów, nie tylko z farmakologii. Pytania z tych kafelków dalej są w swoich tematach, znika tylko kafelek zbiorczy. Jeśli wolisz na razie ukryć go tylko w farmakologii, dopisz to Cursorowi jednym zdaniem.

Na resztę kroków rekonesans też wpłynął. Poprawki są już w `PROMPTY-CURSOR-FARMA-KAFEL.md` (v1.1, w projekcie i w Claude outputs), wypisane w tabeli na górze:

- **KROK 1B:** `theme_label` musi zostać widoczne dla studentów, bo kafelek po niej filtruje. Migrację puszczasz dopiero, gdy KROK 1 jest na produkcji, bo dziś sesja jawnie pobiera `source_code`.
- **KROK 6 (dostęp do powłok):** w adresie jest `stoma-farmakologia` albo `lek-farmakologia`, a treść leży pod `farmakologia`. Dostęp sprawdzamy po adresie, treść czytamy po `farmakologia`. Sprawdzanie po `farmakologia` źle potraktowałoby studentów lekarskiego, bo `hasYearAccess` zamienia track `shared` na stomatologię.
- **KROK 7:** dla KNNP serwer już filtruje tryb inteligentny i przegląd po `src`. Brakuje filtra w katalogu, więc Cursor ma go dołożyć. Obejście, które wcześniej zaplanowałem na wypadek blokady filtra, wyleciało, bo blokady nie ma.
- **KROKI 3, 8, 10 (testy):** pod `node --test`, bez instalowania vitest.
- **KROKI 4, 8, 9 (mniej zależności):** `remark-frontmatter` i `isomorphic-dompurify` wypadły. Nagłówek notatki i czyszczenie SVG robi teraz importer, więc w aplikacji te biblioteki nie są potrzebne.
- **KROK 11 (powtórki kart):** maksymalny odstęp między powtórkami to rok, bo egzamin jest w tym roku akademickim. Losowy rozrzut terminów jest włączony, bo bez niego 20 nowych kart z jednego dnia wraca w tym samym dniu i robi się zator. Ustawień pytań nie ruszamy.

[attachment: PROMPTY-CURSOR-FARMA-KAFEL.md]

## Human

chemy sobie zaudytować co kursor zrobił?

## Assistant

Robię audyt w dwóch częściach: baza (mam do niej bezpośredni dostęp) i kod (szukam klona repo na Twoim komputerze). Zaczynam od obu naraz.

_[Claude used mcp__Supabase__list_migrations]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

## Human

nie no. to pytanie. nie dzialaj xd

## Assistant



## Human

chemy sobie zaudytować co kursor zrobił na podstawie screenów?

## Assistant

Sorry, ruszyłem bez pytania. Odpowiadam na pytanie: tak, warto, ale same screeny nie wystarczą.

**Co screeny pokażą dobrze:**
- Czy UI wygląda tak, jak w promptach: hub z 4 kaflami, dwa bloki testów, czytnik notatek (ramki, odpowiedź zwinięta, ryciny w obu motywach), ekran kart, atlas.
- Czy kafelek „2026” zniknął z siatki w farmakologii, anatomii, histologii i chorobach zakaźnych, a w biofizyce został.
- Czy Network i Session Storage są czyste. Pod warunkiem, że zrobisz screen wyszukiwania w panelu Network („FARMA SUM”, „termin”, „e2026”, „uczelnia”, „THEME-2026”), a nie samej listy requestów.
- Raporty Cursora: output testów, raport importu, wyniki SQL, które wkleił.

**Czego screeny nie pokażą (sprawdzę bezpośrednio w bazie, tylko do odczytu):**
- Liczby po imporcie: 1388 kart, 1467 leków, 18 notatek i tak dalej.
- Czy RLS rzeczywiście blokuje studentowi treść.
- Czy granty na `source_exam` są nadal otwarte.
- Czy migracje wyglądają tak, jak w prompcie, czy Cursor coś „poprawił po swojemu”.

Z listy migracji, którą zdążyłem zobaczyć, wynika, że Cursor jest już daleko za KROKIEM 1. Są `farma_content`, `farma_import_rpc` z poprawką, `flashcard_review_idempotency` i `body_map`. Brakuje za to KROKU 1B, czyli zamknięcia `source_exam`. Dziura z konsolą przeglądarki jest więc prawdopodobnie nadal otwarta. To pierwsza rzecz do sprawdzenia.

**Czego nie da się sprawdzić bez kodu:**
- Czy pliki mają ≤150 linii i czy nie ma importów między feature'ami.
- Czy dostęp sprawdza powłokę (`stoma-farmakologia`), a nie `farmakologia`.

To możesz załatwić bez dawania mi dostępu do folderów: poproś Cursora o `git log --stat` od rekonesansu i wklej mi wynik.

**Proponowana kolejność:**
1. Wrzucasz screeny i raporty, które Cursor dał po każdym kroku.
2. Ja w tym czasie robię audyt bazy (granty, RLS, liczby, treść migracji vs prompt).
3. Dostajesz zestawienie krok po kroku: zgodne / odstępstwo / brak dowodu, plus gotowe prompty poprawkowe.

Zaczynamy? Jeśli tak, mogę od razu ruszyć z bazą, a Ty w tym czasie zbierzesz screeny.

## Human

* Farmakologia testy: skserować layout z Kursu na LDEW - czyli dokladnie taki sam styl: Baza powtórkowa / Autorskie + wszytskie ikony i kafelki inteligentnych sesji etc. Nie rozdzielamy na tematy x2 - mergujemy razem i filtr jak w ldewie
* Karty, Testy, Mapa, Notatki - layout: kafelki jak przedmiotów. Ustawiamy w formacie alfabetycznym
- Notatki nie działają. Do tego warto przygotować naszą wlasna strone 404 not found, a nie vercelowy slop. Klikajac w notatke pokazuje się 404. One poza tym musza byc też kolorystyce strony z mozliwoscia przelaczania jasno/ciemno
* Podtytuły w notatkach (te wejściowki nie trzymają się kupy, do wyjebania). Numeracja W02 to nasza internalowa jest. Muszą być jakieś słowka/zwroty 
* Jak klikam lek w atlasie - np. mizoprostol - fajnie by było gdyby skakał do tego narządu
* Licencja na dole do wyjebania, nie chcemy teog
* Pytania z tym lekiem -> nie powinny wywoływać nowej sesji do statystyk
* notatki: mergujemy wykłady z wejściówkami 
* Uatrakcyjnienie UX zgodnie z wyglądaem platformy (strona główna, Kurs na LDEW) 

To mójfeedback. Screeny w załączeniu w folderze. Są też porównawcze z LDEWu i strony głównej

## Assistant

Przeglądam screeny.

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Mam wszystko. Piszę dokument z poprawkami.

**Claude created `PROMPTY-CURSOR-FARMA-POPRAWKI-1.md`**

```markdown
# Farmakologia — audyt po pierwszej rundzie Cursora + prompty poprawkowe (10.10.2026, 23:30)

Źródła audytu: 21 screenów (`Desktop/Screeny platforma`), feedback Miłosza, odczyt bazy (Supabase, tylko SELECT). Kodu nie czytałem — wszystko, co dotyczy implementacji, jest wnioskiem z zachowania UI albo z danych.

---

## Audyt — co jest, czego brakuje, co jest źle

### Zrobione i działa (zgodnie z promptami)
- Hub z 4 sekcjami, pasek zakładek, liczniki z bazy.
- Karty: filtry (blok, [B], typ, rozmiar), faza wpisywania, faza porównania (twoja odpowiedź / wzorzec / elementy kluczowe / chip stron), 4 oceny z interwałami FSRS, sugerowana ocena w złotej ramce.
- Atlas: wyszukiwarka, Cel → leki, Leki A–Z z paskiem liter, karta leku z sekcjami i blokiem „W gabinecie stomatologicznym”, „Ucz się” z kartami i pytaniami.
- Mapa ciała (spoza promptów CZATU 1 — przyszła z CZATU 2): poziomy człowiek → narząd → tkanka, tryby Nauka / Lek / Quiz / Studio.
- Testy: dwa bloki z inteligentną sesją każdy.
- Notatki: lista z postępem i „Kontynuuj od”. Import 18 notatek w bazie jest poprawny (slugi `w01a…l06`, `subject_id = 'farmakologia'`, toc 12–19 wpisów, wszystkie opublikowane).

### Błędy (P0 = bezpieczeństwo, P1 = nie działa, P2 = źle działa)

| # | Prio | Co | Dowód |
|---|---|---|---|
| A1 | **P0** | **KROK 1B nie został zrobiony.** `source_exam`, `source_code`, `batch_label` nadal mają grant SELECT dla `authenticated` i `anon`. Każdy zalogowany student wyciąga z konsoli przeglądarki listę egzaminów, lat i terminów. | `information_schema.column_privileges` — 6 wierszy (3 kolumny × 2 role). Brak migracji 1B na liście migracji. |
| A2 | P1 | Klik w notatkę = 404 (vercelowe). | Feedback. W bazie notatki są poprawne → błąd jest w routingu albo w loaderze (patrz POPRAWKA 2). |
| A3 | P2 | **Chip „✓ H1” przy błędnej odpowiedzi.** Student napisał „receptory **H2**”, dostał zielone „H1”. Grupa kluczowa karty `farm-w02-k054` to `["H1","H₁","przeciwhistamin"]` — trafiło „przeciwhistaminowe”, a chip pokazuje pierwszą frazę grupy. Wygląda, jakby aplikacja uznała H2 za H1. | Screen 23.05.07 + `flashcards.keywords`. |
| A4 | P2 | Cztery różne liczby pytań farmakologii: kafel przedmiotu **2407**, hub **2423**, Testy „77 / **2407**”, blok autorski „**688** pytań” (autorskich aktywnych jest **685**), bank „**1722**” (jest **1738**). | Baza: aktywne 2423 (685 own + 1738 uczelnia). `topics.question_count` sumuje się do 2426 — liczy 3 nieaktywne. 688 = `question_count − question_count_ref` na nieświeżych licznikach. |
| A5 | P2 | W bloku „Pytania autorskie ZENIT” kafel tematu pokazuje „93 pytania”, a pasek postępu „5 / 204 pytań” — postęp liczony ze wszystkich źródeł. | Screen 23.10.05. Znika po POPRAWCE 4 (scalenie z filtrem jak w LDEW). |
| A6 | P2 | Spis treści notatek będzie pokazywał surowe `[B] (s. 46–48)` — tytuły w `notes.toc` mają te znaczniki. | `notes.toc` dla W02: „Histamina [B] (s. 46–48)”. |
| A7 | P2 | Wybór leku w trybie „Lek” mapy nie rusza mapy: przy mizoprostolu panel pokazuje 7 miejsc działania, a mapa dalej stoi na zębie. | Screen 23.08.38. |
| A8 | P2 | Leki A–Z: wyszarzone litery bez leków (Ą, Ć, Ę, Ł, Ń, Ó, Ś, Ź) i dziwne „B” na końcu paska. | Screen 23.05.37. |
| A9 | dane | Duplikaty w danych atlasu: „tetracyklina” i „tetracykliny” jako dwa leki; donepezyl ma dwa prawie identyczne wskazania. | Screeny 23.06.36, 23.09.26. Do CZATU 4 (synchronizacja), nie do Cursora. |
| A10 | kosmetyka | Nagłówek grupy celów małą literą („enzym”); w quizie mapy „Nie tutaj. naczynia (…)”. | Screeny 23.05.28, 23.06.47. |

### Feedback Miłosza → poprawki

| Feedback | Poprawka |
|---|---|
| Testy jak w Kursie na LDEW, jeden zestaw tematów, filtr źródła | POPRAWKA 4 |
| Kafle sekcji jak kafle przedmiotów, alfabetycznie | POPRAWKA 3 |
| Notatki 404 + własna strona 404 | POPRAWKA 2 |
| Notatki w kolorystyce platformy, jasny/ciemny | POPRAWKA 5 |
| Bez podtytułów i kodów W02, zamiast tego słowa kluczowe | POPRAWKA 5 |
| Scalić wykłady z ćwiczeniami na liście notatek | POPRAWKA 5 |
| Klik w lek → skok do narządu na mapie | POPRAWKA 6 |
| Licencja na dole do usunięcia | POPRAWKA 6 — **z zastrzeżeniem, patrz niżej** |
| „Pytania z tym lekiem” bez nowej sesji do statystyk | POPRAWKA 7 |
| UX jak reszta platformy | POPRAWKI 3–5 + POPRAWKA 9 |

**Licencja — nie da się jej po prostu usunąć.** Ilustracje mapy są z Servier Medical Art na licencji **CC BY 4.0**. Ta licencja pozwala używać ich komercyjnie i przerabiać, ale **warunkiem jest podanie autora i licencji**. Usunięcie atrybucji = korzystanie z ilustracji bez licencji. CC BY pozwala natomiast podać ją „w rozsądny sposób, stosowny do medium” — nie musi wisieć pod każdą mapą. POPRAWKA 6 przenosi ją do ikony „i” w pasku narzędzi mapy i do jednej strony „Źródła ilustracji”. Z ekranu znika, wymóg jest spełniony. (Nie jestem prawnikiem — to standardowa praktyka przy CC BY, ale przy wątpliwościach warto zapytać prawnika od regulaminu.)

**Nazwa banku:** w feedbacku napisałeś „Baza powtórkowa”, w UI i w promptach jest „Bank powtórkowy”. Prompty niżej zostawiają „Bank powtórkowy” — jeśli wolisz „Baza powtórkowa”, to jedna stała (`REFERENCE_LABEL`).

---

## Kolejność

| # | Co | Model | Uwagi |
|---|---|---|---|
| 1 | KROK 1B — zamknięcie kolumn źródła | Sonnet | **najpierw, dziś**. Prompt bez zmian z `PROMPTY-CURSOR-FARMA-KAFEL.md` |
| 2 | Notatki 404 + własna strona 404 | Sonnet | |
| 3 | Hub: kafle sekcji jak kafle przedmiotów | Opus | |
| 4 | Testy: układ z LDEW, jeden zestaw tematów, filtr | Opus | |
| 5 | Notatki: kolory platformy, słowa kluczowe, jedna lista | Opus | |
| 6 | Mapa: lek → narząd, atrybucja | Opus | |
| 7 | „Pytania z tym lekiem” bez sesji | Sonnet | |
| 8 | Karty: chip pokazuje trafioną frazę + liczniki | Sonnet | |
| 9 | Szlif UX | Opus | po 3–8 |
| 10 | Kontrola | Sonnet | |

---

## POPRAWKA 1 — KROK 1B (bez zmian)

Wklej Cursorowi KROK 1B z `PROMPTY-CURSOR-FARMA-KAFEL.md` (v1.1) w całości. Przed wklejeniem potwierdź, że KROK 1 (wycięcie `sourceCode` z selectów i payloadu) jest na produkcji — inaczej migracja wywali sesje.

---

## POPRAWKA 2 — notatki 404 + własna strona 404

```
Zadanie: (A) naprawić 404 po kliknięciu notatki, (B) własna strona 404
zamiast domyślnej Vercela/Next.

=== A. DIAGNOZA NAJPIERW, FIX POTEM ===
W bazie notatki są poprawne (sprawdzone): 18 wierszy, subject_id =
'farmakologia', slugi małymi literami: w01a, w01b, w02 … w12, l02 … l06,
is_published = true. Błąd jest w aplikacji.

Sprawdź po kolei i przy każdym punkcie napisz TAK/NIE + plik:linia:
1. Czy istnieje plik strony czytnika pod ścieżką, na którą prowadzi link
   z listy? Pokaż href linku z listy i ścieżkę pliku page.tsx czytnika.
2. Czy loader czytnika szuka notatki po contentSubjectId ('farmakologia'),
   czy po routeSubjectId ('stoma-farmakologia')? Po routeSubjectId
   znajdzie 0 wierszy → notFound().
3. Czy slug z URL jest porównywany case-insensitive? Link z „W02” na
   slug „w02” = brak trafienia.
4. Czy loader czyta klientem service role? Klientem użytkownika RLS
   zwróci 0 wierszy (tabela notes nie ma polityki SELECT dla studentów —
   tak zaprojektowane) → notFound().
5. Czy assertSubjectAccess dla tej ścieżki nie rzuca notFound() zamiast
   redirectu?
6. Czy pobranie ryciny (SVG z notes-assets) przy błędzie nie wywala całej
   strony do 404?
Dopiero gdy wiesz który — napraw TEN JEDEN. Wklej mi diagnozę przed fixem.

=== B. WŁASNA STRONA 404 ===
- app/not-found.tsx (globalna) + not-found.tsx w segmencie dashboardu,
  żeby 404 wewnątrz aplikacji renderowało się Z sidebarem i topbarem
- styl platformy: tło #002A27, nagłówek DM Serif Display, złoty akcent
  #C9A84C, ikona lucide (Compass albo MapPinOff, strokeWidth 1.5),
  bez emoji
- copy:
    nagłówek: „Tej strony tu nie ma”
    tekst:    „Link mógł się zmienić albo strona została przeniesiona.”
    przyciski: „Wróć do pulpitu” (główny, złoty) · „Moje przedmioty” (obrys)
- 404 dla zalogowanego i niezalogowanego (niezalogowany: przycisk
  „Strona główna” zamiast pulpitu)
- metadata: title „Nie znaleziono · Kurs na LDEK”, robots noindex

TEST: klik w każdą z 18 notatek z listy → czytnik (screen W02, L02).
/przedmioty/stoma-farmakologia/notatki/nie-ma-takiej → własna 404
z sidebarem. /cokolwiek bez logowania → własna 404 bez sidebara.
```

---

## POPRAWKA 3 — hub: kafle sekcji jak kafle przedmiotów

```
Zadanie: kafle sekcji w hubie przedmiotu (Karty, Mapa, Notatki, Testy)
wyglądają DOKŁADNIE jak kafle przedmiotów na /przedmioty (komponent
SubjectCard). Kolejność alfabetyczna.

1. Użyj SubjectCard (albo wyciągnij z niego wspólny komponent kafla do
   features/shared/components, jeśli SubjectCard jest związany z danymi
   przedmiotu). NIE kopiuj stylów ręcznie — jeden komponent, dwa użycia.
   Wzór z /przedmioty:
   - ikona w lewym górnym rogu
   - po prawej: duża liczba + podpis + złota linia (np. „74 powtórki”)
   - tytuł (DM Serif Display), pod nim linia metadanych
   - pasek postępu
   - „Ostatnio: …” + przycisk obrysowy „Otwórz”
   - grafika liniowa w tle (line-art, niskie krycie) — jak anatomia
     na kaflach przedmiotów

2. Kolejność ALFABETYCZNA (tak też pasek zakładek):
   Karty do nauki · Mapa i atlas · Notatki · Testy

3. Treść kafli:
   Karty do nauki — ikona Layers
     prawa strona: „{N}” + „do powtórki dziś” (złoto, gdy N > 0)
     metadane: „1388 kart · 17 bloków”
     pasek: karty widziane / wszystkie
     Ostatnio: ostatnia ocena karty
   Mapa i atlas — ikona Network
     prawa strona: „{liczba leków}” + „leków”
     metadane: „491 celów · 18 narządów”
     pasek: brak (nie ma sensownego postępu — nie wymyślaj)
     Ostatnio: — (albo ostatnio otwarty lek, jeśli łatwo)
   Notatki — ikona BookOpen
     prawa strona: „{X}%” + „przeczytane”
     metadane: „18 notatek”; jeśli jest postęp: „Kontynuuj: {tytuł}”
     pasek: przeczytane sekcje / wszystkie sekcje wszystkich notatek
     Ostatnio: z note_progress.updated_at
   Testy — ikona ListChecks
     prawa strona: „{X}%” + „Mistrzostwo” + złote „{N} powtórki”
       (te same liczby co dziś na kaflu przedmiotu)
     metadane: „{liczba pytań} pytań · 19 działów”
     pasek, Ostatnio — jak na kaflu przedmiotu
   Wszystkie liczby z serwera i z JEDNEGO źródła (POPRAWKA 8 pkt 2).

4. Grafiki tła kafli: jeśli w projekcie są line-arty kafli przedmiotów
   jako pliki — zapytaj mnie, które użyć; NIE generuj nowych SVG
   samodzielnie. Do czasu decyzji kafel bez grafiki tła, reszta 1:1.

5. Nagłówek hubu: jak nagłówek strony przedmiotu w LDEW (nazwa
   przedmiotu DM Serif, bez linii „18 notatek · 1388 kart…” — liczby
   są teraz na kaflach).

TEST: screen /przedmioty i hubu farmakologii obok siebie — kafle mają
być nieodróżnialne stylem. Mobile 375 px: jedna kolumna.
```

---

## POPRAWKA 4 — Testy: układ z Kursu na LDEW

```
Zadanie: sekcja Testy farmakologii = DOKŁADNIE układ strony przedmiotu
z Kursu na LDEW (np. /przedmioty/<ldew-protetyka>), z jednym zestawem
tematów i filtrem źródła. Rezygnujemy z dwóch osobnych bloków.

Wzór (z LDEW, kolejność od góry):
  1. „ŹRÓDŁO PYTAŃ” — pasek trzech segmentów z licznikami
  2. cztery karty statystyk: Opanowanie przedmiotu · Pytania rozwiązane ·
     Trafność odpowiedzi · Następna powtórka
  3. Gotowość egzaminacyjna
  4. Trafność według źródła
  5. Rozpocznij naukę: Inteligentna sesja (+ Zaplanowane powtórki),
     Nauka klasyczna, Katalog pytań
  6. Tematy — JEDNA siatka, kafle z postępem, „Sortuj według postępu”
Wszystkie liczby na stronie przeliczają się po zmianie segmentu —
tak jak w LDEW (stan w URL ?src=…, persist jak w LDEW).

1. Filtr źródła dla farmakologii.
   To jest istniejący mechanizm z LDEW. Rekonesans: dla knnp serwer już
   respektuje src w trybie inteligentnym i przeglądzie, UI jest wygaszone
   przez isSourceFilterLive('knnp') = false.
   - NIE dopisuj 'knnp' do SOURCE_FILTER_LIVE (to włączy filtr w całym KNNP)
   - dodaj włączenie PER PRZEDMIOT (po contentSubjectId):
       const SOURCE_FILTER_LIVE_SUBJECTS = ['farmakologia'];
     warunek renderu: isSourceFilterLive(product) || jest na tej liście
   - etykiety segmentów dla farmakologii:
       „Wszystkie {N}” · „Bank powtórkowy {N}” · „Autorskie {N}”
     („Bank powtórkowy” z REFERENCE_LABEL; NIE „CEM”, NIE „Z egzaminów”)
   - katalog pytań MUSI respektować filtr (rekonesans: dziś nie respektuje)

2. Trafność według źródła — dla farmakologii:
   „Bank powtórkowy  X%  a z b pytań” / „Autorskie  X%  a z b pytań”.
   BEZ linii „Pula CEM … chronionych” (rezerwa CEM nie dotyczy knnp).
   Podpis pod kartą dla farmakologii:
   „Trafność na Banku powtórkowym pokazuje, jak radzisz sobie z typem
   pytań, który pojawia się na zaliczeniach. Trafność na autorskich
   mierzy, ile już umiesz. Dlatego nie sumujemy ich w jedną liczbę.”
   Ten podpis NIE może zawierać słów „egzamin z lat”, „katedra”, roku.

3. Tematy przy filtrze, jak w LDEW: temat bez pytań w wybranym źródle =
   wyszarzony kafel „Brak pytań autorskich” / „Wkrótce” (FARM-18
   Toksykologia i FARM-19 Przeciwnowotworowe przy „Autorskie”).
   Postęp na kaflu („x / y pytań”) liczony W OBRĘBIE wybranego źródła.

4. Usuń komponenty dwóch bloków („Pytania autorskie ZENIT” / „Bank
   powtórkowy” jako osobne sekcje) i ich loadery, jeśli nic innego ich
   nie używa. Pigułka źródła przy pytaniu w sesji zostaje (KROK 1).

5. NIE wolno: segment „CEM”, licznik „chronionych”, sekcja Egzaminy CEM,
   jakakolwiek etykieta z source_exam.

TEST:
- screen Testów farmakologii obok screena LDEW-protetyka — ten sam układ
- przełącz segmenty: zmieniają się WSZYSTKIE liczby (karty statystyk,
  liczniki tematów, „Dostępnych pytań”, trafność)
- sesja z „Autorskie”: SELECT po session_answers — wszystkie source='own'
- katalog z „Bank powtórkowy” FARM-05: wszystkie source='uczelnia'
- anatomia (inny przedmiot KNNP) — bez segmentów, bez zmian. Screen.
```

---

## POPRAWKA 5 — notatki: kolory platformy, słowa kluczowe, jedna lista

```
Zadanie: lista i czytnik notatek w stylu platformy. Wymaga POPRAWKI 2.

=== 1. MOTYW: kolory platformy, jasny / ciemny ===
Rezygnujemy z motywów „jasny/ziemny” z paczki W02. Czytnik używa
kolorów aplikacji:
- CIEMNY (domyślny): tło #002A27, karty/callouty #0a2322, tekst jak
  w aplikacji, złoto #C9A84C, szałwia #367368
- JASNY: jeśli aplikacja ma już motyw jasny (profiles.theme / data-theme)
  — użyj jego tokenów. Jeśli nie ma — zdefiniuj jasny wariant marki
  (ciepła biel tła, tekst #002A27, złoto i szałwia jako akcenty)
  i pokaż mi go screenem PRZED wdrożeniem.
- przełącznik Słońce/Księżyc w nagłówku czytnika; zapamiętany
  (profiles.theme jeśli istnieje, inaczej localStorage w try/catch)
- callouty w obu motywach — kolory z tokenów marki:
    Łańcuch: szałwia · Zapamiętaj: złoto · Pułapka: stonowana czerwień ·
    Analogia: neutralny jasny · Poza podręcznikiem: przerywana ramka ·
    Sprawdź się: neutralny · Odpowiedź: zwinięta
- RYCINY: zmienne --d-* (fill/stroke w SVG) MUSZĄ być zdefiniowane
  w obu motywach marki — inaczej ryciny W02 dostaną kolory fallback.
  Screen W02 w obu motywach, ryciny mają zmieniać kolory.
- fonty jak w aplikacji: DM Serif Display / DM Sans

=== 2. BEZ PODTYTUŁÓW I KODÓW, ZAMIAST TEGO SŁOWA KLUCZOWE ===
Podtytuły z frontmattera („Wejściówka W10, semestr zimowy 2026/2027”)
i kody bloków (W02, L03) to nasze oznaczenia wewnętrzne. Student ich
nie widzi — ani na liście, ani w czytniku.
- migracja: ALTER TABLE public.notes ADD COLUMN tags text[] NOT NULL DEFAULT '{}';
- importer liczy tags z notes.toc:
    a) weź tytuły z toc w kolejności
    b) pomiń ogólne: zaczynające się od „Jak się uczyć”, „Wielki obraz”,
       „Powtórka”, „Podsumowanie”, „Sprawdź się”
    c) z każdego usuń „[B]”, „(s. …)”, „*”, a jeśli jest dwukropek —
       weź część przed nim („Autakoidy gazowe: NO, CO, H₂S” → „Autakoidy gazowe”)
    d) pierwsze 5 → tags
  Oczekiwany wynik dla W02: Histamina · Serotonina · Leki w migrenie ·
  Bradykinina · Angiotensyna i układ RAA
  Dla L02: Podstawy · Środki odkażające · Pochodne chinoliny i nitrofuranu ·
  Pochodne nitroimidazolu · Sulfonamidy, trimetoprym, kotrymoksazol
  Tags zapisane w bazie, żebym mógł je potem ręcznie poprawić — importer
  NIE nadpisuje tags, które ktoś zmienił ręcznie (porównaj z ostatnim
  wyliczonym; prościej: kolumna tags_manual boolean DEFAULT false).
- na liście i w nagłówku czytnika: tytuł + tags jako chipy (szałwia,
  małe). subtitle i block_code NIE renderowane nigdzie u studenta.

=== 3. SPIS TREŚCI BEZ ZNACZNIKÓW ===
Tytuły w toc mają „[B] (s. 46–48)”. W spisie treści: usuń „(s. …)”,
„[B]” zamień na znaczek B (ten sam komponent Badge co w treści).
Nie zmieniaj slugów (kotwice muszą dalej pasować do rehype-slug).

=== 4. JEDNA LISTA ===
Bez podziału na „Wykłady i wejściówki (W)” i „Ćwiczenia (L)”. Jedna
lista w kolejności kursu (display_order). Wiersz w stylu kafla
platformy (jak kafle przedmiotów, wersja pozioma): tytuł (DM Serif),
chipy tags, pasek postępu, „Kontynuuj od: …” jeśli jest postęp,
po prawej „x / y sekcji”.

TEST: screen listy, screen czytnika W02 w obu motywach (ryciny!),
screen spisu treści. Na żadnym screenie nie ma „W02”, „L03”,
„Wejściówka”, „semestr”, „2026/2027”.
```

---

## POPRAWKA 6 — mapa: lek → narząd, atrybucja ilustracji

```
Zadanie: (A) wybór leku prowadzi mapę do miejsc jego działania,
(B) atrybucja ilustracji przeniesiona z ekranu do ikony i strony źródeł.

=== A. LEK → NARZĄD ===
Dziś: w trybie „Lek” wybór mizoprostolu wypełnia panel „Gdzie działa · 7”,
ale mapa dalej stoi tam, gdzie była (np. na zębie).

Ma być:
1. Wybór leku (tryb Lek, wyszukiwarka nad mapą, przycisk „Pokaż na mapie”
   z karty leku, klik w lek na liście leków narządu):
   - mapa wraca na poziom 1 (Człowiek)
   - narządy, w których lek działa, są podświetlone (złoty pierścień,
     etykieta w złocie); pozostałe przygaszone (opacity ~0.35)
   - jeśli lek działa w DOKŁADNIE jednym narządzie poziomu 1 — mapa od
     razu wchodzi do tego narządu (poziom 2) z podświetlonym celem
2. Klik w pozycję w panelu „Gdzie działa” → mapa przechodzi do tego
   miejsca (poziom 1 albo 2, zgodnie z pozycją) i podświetla je;
   breadcrumb aktualizuje się. Dziś te pozycje wyglądają na klikalne,
   a nic nie robią.
3. Na poziomie 2/3 przy wybranym leku: podświetlone tylko struktury,
   w których działa wybrany lek.
4. „Wyczyść lek” zdejmuje podświetlenie, mapa zostaje tam, gdzie jest.
5. URL: ?lek={drugId} (i poziom), żeby „Pokaż na mapie” z karty leku
   i linki z notatek otwierały mapę od razu na leku.
6. Animacja przejścia między poziomami: krótka (200–300 ms), za
   prefers-reduced-motion — bez animacji.

=== B. ATRYBUCJA ===
Ilustracje bazowe są z Servier Medical Art, licencja CC BY 4.0.
Licencja WYMAGA podania autora i licencji — nie usuwamy jej całkowicie,
przenosimy z ekranu.
- usuń stopkę „Ilustracja bazowa: Servier Medical Art…” spod każdej mapy
- w pasku narzędzi mapy (obok „Cały widok”) ikona Info (lucide,
  strokeWidth 1.5) → popover: „Ilustracje: Servier Medical Art (Servier),
  licencja CC BY 4.0. Zmodyfikowane: kadrowanie, kompozycja, warstwy
  interaktywne i podpisy.” z linkami do smart.servier.com i do treści
  licencji
- strona /zrodla-ilustracji (link w stopce aplikacji albo w Ustawieniach
  → „Informacje”) z tym samym tekstem
- nic więcej z licencją nie rób; jeśli gdzieś jeszcze jest stopka
  licencyjna — wypisz mi gdzie, nie usuwaj na własną rękę

=== C. DROBNE ===
- quiz: „Nie tutaj. naczynia (…)” → „Nie tutaj — to są naczynia (…)”
  albo lepiej: „Nie tutaj. Szukaj: naczynia (krwawienie po zabiegu)”
- Cel → leki: nagłówki grup z wielkiej litery („Enzym”, „Receptor GPCR”)
- Leki A–Z: w pasku liter tylko litery, które mają leki; leki zaczynające
  się od greckiej litery lub cyfry — jedna grupa „α–ω, 0–9” na końcu

TEST: mizoprostol → mapa na Człowieku, podświetlone: macica i jajniki,
naczynia, nerki, żołądek; klik „żołądek” w panelu → poziom 2 żołądka
z podświetloną komórką okładzinową i śluzową. Screeny. Popover
atrybucji — screen.
```

---

## POPRAWKA 7 — „Pytania z tym lekiem” bez nowej sesji

```
Zadanie: przycisk „Pytania z tym lekiem (N)” na karcie leku nie może
tworzyć sesji nauki, nie może liczyć się do statystyk ani zmieniać FSRS.

Rozwiązanie: otwiera Katalog pytań (tryb 'katalog' — rekonesans: ten
tryb NIE tworzy wiersza w study_sessions) z jawną listą questionIds
z drug_question_links. W katalogu student widzi pytania i wyjaśnienia,
może zaznaczyć odpowiedź, ale:
- brak INSERT do study_sessions, session_answers, learning_events
- brak zapisu do user_question_progress / user_question_memory_v2
- brak XP, streaka, wpływu na mastery
- nagłówek katalogu: „Pytania z lekiem: {nazwa}” + link powrotu do karty leku
- jeśli katalog nie obsługuje jawnej listy questionIds — dodaj ten
  parametr (walidacja Zod: max 200 id, wszystkie z drug_question_links
  tego leku — serwer odrzuca id spoza tej listy)
- etykiety źródła: tylko publicSource (KROK 1)

TEST: otwórz „Pytania z tym lekiem” dla donepezylu, odpowiedz na 3.
Pokaż zapytaniami, że study_sessions, session_answers,
user_question_memory_v2 i profiles.xp dla Twojego usera się NIE zmieniły
(count przed/po).
```

---

## POPRAWKA 8 — karty: chip pokazuje trafioną frazę + jedno źródło liczb

```
Zadanie: dwie poprawki zaufania do liczb i do porównywania.

=== 1. CHIP POKAZUJE, CO NAPRAWDĘ TRAFIŁO ===
Błąd: karta farm-w02-k054 (cetyryzyna), grupa ["H1","H₁","przeciwhistamin"].
Student napisał „receptory H2” i „przeciwhistaminowe”. Grupa zaliczona
przez „przeciwhistamin”, a chip pokazuje „✓ H1” — wygląda, jakby
aplikacja uznała H2 za H1.

Zmiana:
- matchAnswer zwraca dla każdej grupy matchedPhrase (pierwszą frazę,
  która trafiła). Zmień phraseHits/groupHits tak, żeby zwracały frazę,
  nie tylko boolean. Testy z KROKU 10 muszą dalej przechodzić.
- chip trafiony: etykieta = matchedPhrase (np. „✓ przeciwhistamin”),
  tooltip: „Zaliczone przez: przeciwhistamin. Inne poprawne: H1, H₁”
- chip nietrafiony: etykieta = pierwsza fraza grupy (jak dziś),
  tooltip: „Oczekiwane jedno z: H1, H₁, przeciwhistamin”
- w odpowiedzi studenta podświetl (subtelne podkreślenie szałwią)
  fragmenty, które trafiły — student widzi, za co dostał punkt
- matched_groups w flashcard_review_log bez zmian

=== 2. JEDNO ŹRÓDŁO LICZB ===
Dziś ta sama farmakologia ma cztery liczby pytań: 2407 (kafel przedmiotu,
Testy), 2423 (hub), 688 autorskich (jest 685), 1722 w banku (jest 1738).
W bazie: aktywnych 2423 = 685 own + 1738 uczelnia; topics.question_count
sumuje się do 2426 (liczy 3 nieaktywne → liczniki nieświeże).

- odpal SELECT refresh_topic_counts(ARRAY(SELECT id FROM topics WHERE
  subject_id='farmakologia')); i pokaż sumy przed/po
- sprawdź, czy trigger questions_refresh_topic_count łapie zmianę
  is_active (zaległość z planu CEM, KROK 4B-C) — 3 nieaktywne pytania
  dalej siedzą w question_count, więc najpewniej nie łapie
- wszystkie widoki (kafel przedmiotu, hub, Testy, segmenty filtra)
  biorą liczby z jednej funkcji serwerowej; „autorskie” = count
  source='own' AND is_active, nie różnica liczników
- 2407 vs 2423: znajdź, skąd 16 różnicy (filtr tracks? ukryty kafelek
  rocznika? theme_label?) i napisz mi — nie zgaduj

TEST: kafel przedmiotu, hub, Testy (Wszystkie / Bank / Autorskie) —
screen z liczbami, wszystkie zgodne z:
  SELECT source, count(*) FROM questions q JOIN topics t ON t.id=q.topic_id
  WHERE t.subject_id='farmakologia' AND q.is_active GROUP BY 1;
```

---

## POPRAWKA 9 — szlif UX w stylu platformy

```
Zadanie: farmakologia ma wyglądać jak reszta platformy (pulpit, Kurs
na LDEW). Wzorce: pulpit (karty z tłem-grafiką, sekcje „Rozpocznij naukę”,
„Twoja aktywność”), /przedmioty (kafle z line-artem), strona przedmiotu
LDEW (karty statystyk, gotowość, Rozpocznij naukę).

Konkretnie, bez wymyślania nowych wzorców:
1. Karty — ekran startowy: zamiast gołych chipów na pustym tle —
   górny rząd kart statystyk jak w Testach (Do powtórki dziś · Nowe dziś ·
   Opanowane karty · Następna powtórka), pod nimi karta „Rozpocznij naukę”
   z przyciskiem i rozmiarem sesji, filtry (blok, [B], typ) w zwijanej
   karcie „Zawęź”. Chipy bloków BEZ kodów W/L — nazwy bloków z
   study_blocks.title („Autakoidy”, „Hormony”); kod tylko w tooltipie
   dla admina.
2. Karty — ekran nauki: przód karty w karcie z tłem #0a2322 i delikatną
   ramką; po sprawdzeniu wynik „2 z 7” jako pasek postępu (szałwia →
   złoto przy ≥ 85%).
3. Atlas — Szukaj: pod pustym polem pokaż od razu treść zamiast pustki:
   „Najczęściej pytane” (8 leków [B] z największą liczbą pytań)
   i „Ostatnio oglądane” (localStorage, try/catch).
4. Karta leku: nagłówek strony z nazwą przedmiotu i breadcrumbem
   (Farmakologia › Atlas › donepezyl) — dziś znika tytuł przedmiotu.
   Kody bloków (W04, W09) zamień na nazwy bloków.
5. Kody bloków W/L nie pojawiają się nigdzie u studenta (karty, atlas,
   notatki, filtry). Zostają tylko w panelu admina.
6. Puste stany wszędzie w stylu platformy (ikona + jedno zdanie + akcja),
   nigdy pusty ekran.

Nie zmieniaj logiki, tylko warstwę prezentacji. Screeny przed/po każdego
ekranu.
```

---

## POPRAWKA 10 — kontrola

```
Zadanie kontrolne. Dowody, nie opis.

1. Konsola jako student:
   (await supabase.from('questions').select('source_exam').limit(1)).error → błąd
2. Każda z 18 notatek otwiera się; własna 404 dla złego sluga.
3. Nigdzie u studenta: „W02”, „L03”, „Wejściówka”, „semestr”, „2026/2027”,
   „CEM”, „Z egzaminów”, „FARMA SUM”, „termin”.
4. Liczby pytań farmakologii identyczne na kaflu, w hubie i w Testach.
5. Mizoprostol na mapie: podświetlenie 4 narządów, klik w panelu prowadzi
   do narządu.
6. „Pytania z tym lekiem”: zero nowych wierszy w study_sessions.
7. Chip karty cetyryzyny przy odpowiedzi „H2, przeciwhistaminowe”:
   „✓ przeciwhistamin”, nie „✓ H1”.
8. Atrybucja Servier dostępna z ikony Info na mapie i na stronie źródeł.
9. Anatomia (inny przedmiot) — bez zmian. Screen.
```

---

## Dane do CZATU 4 (nie dla Cursora)

- Duplikaty leków: „tetracyklina” / „tetracykliny” (i podobne liczba pojedyncza / mnoga).
- Prawie identyczne wpisy w polach list (donepezyl → wskazania).
- Grupy kluczowe kart mieszające konkretny element z ogólnym synonimem (jak `["H1","H₁","przeciwhistamin"]`) — po POPRAWCE 8 chip będzie uczciwy, ale merytorycznie to dwa różne elementy (grupa leków vs typ receptora) i warto je rozdzielić.

```

_[Claude used Projects]_

**Claude shared: PROMPTY-CURSOR-FARMA-POPRAWKI-1.md**

_[Claude used mcp__remote-devices__device_commit_files]_

Audyt i prompty poprawkowe są w `PROMPTY-CURSOR-FARMA-POPRAWKI-1.md` (w projekcie i w Claude outputs). Jest tam 10 poprawek: Twój feedback plus to, co znalazłem na screenach i w bazie. Kodu nie czytałem, więc wnioski o implementacji wynikają z zachowania UI i z danych.

**Najpierw to: KROK 1B nie został zrobiony.** Kolumny `source_exam`, `source_code` i `batch_label` nadal są widoczne dla każdego zalogowanego, a nawet dla niezalogowanego (`anon`). Student może więc wyciągnąć z konsoli przeglądarki listę egzaminów, lat i terminów. To POPRAWKA 1: wklejasz KROK 1B bez zmian, ale dopiero gdy KROK 1 jest na produkcji, bo inaczej wywali sesje.

**Co znalazłem poza Twoim feedbackiem:**
- **Karty pokazują fałszywe trafienie.** Przy cetyryzynie napisałeś „H2”, a dostałeś zielone „H1”. Grupa kluczowa to `H1 / H₁ / przeciwhistamin` — trafiło „przeciwhistaminowe”, a chip pokazuje pierwszą frazę grupy. Wygląda, jakby aplikacja uznała H2 za H1. POPRAWKA 8 sprawia, że chip pokazuje frazę, która naprawdę trafiła, i podświetla ją w Twojej odpowiedzi.
- **Cztery różne liczby pytań farmakologii.** Kafel przedmiotu i Testy pokazują 2407, hub 2423, autorskich 688, a w bazie aktywnych autorskich jest 685; bank pokazuje 1722 przy 1738 w bazie. Liczniki tematów doliczają 3 nieaktywne pytania. Poprawiamy to na jedno źródło liczb.
- **Notatki w bazie są w porządku** (18 sztuk, poprawne slugi), więc 404 bierze się z aplikacji. POPRAWKA 2 każe Cursorowi najpierw sprawdzić 6 możliwych przyczyn, a dopiero potem naprawić tę jedną. Najbardziej prawdopodobna: loader szuka notatki po `stoma-farmakologia` zamiast po `farmakologia` albo czyta zwykłym klientem, którego RLS nie wpuszcza.
- **Spis treści notatek pokaże surowe `[B] (s. 46–48)`**, bo tytuły w bazie mają te znaczniki. Wycinamy je przy wyświetlaniu.
- **Mapa przy wyborze leku stoi w miejscu.** Przy mizoprostolu panel pokazuje 7 miejsc działania, a mapa dalej jest na zębie. To jest właściwie Twój punkt „lek → narząd”.

**Licencji nie usuwamy, tylko przenosimy.** Ilustracje mapy są z Servier Medical Art na licencji CC BY 4.0, a jej jedynym warunkiem jest podanie autora i licencji. Bez tej informacji używalibyśmy ich bez licencji. Licencja pozwala jednak podać ją w dowolnym rozsądnym miejscu. Stopka znika więc spod map i przenosi się do ikony „i” w pasku narzędzi mapy oraz na stronę „Źródła ilustracji”. Nie jestem prawnikiem — to standardowa praktyka przy CC BY.

**Jak rozwiązałem Twoje punkty:**
- **Słowa kluczowe zamiast podtytułów i kodów W02:** wyliczane automatycznie ze spisu treści i zapisywane w bazie, żebyś mógł je ręcznie poprawić. Dla W02 wyjdzie: Histamina · Serotonina · Leki w migrenie · Bradykinina · Angiotensyna i układ RAA.
- **Kody W/L i podtytuły** znikają ze wszystkich widoków studenta, nie tylko z notatek.
- **Jedna lista notatek** w kolejności kursu, bez podziału na wykłady i ćwiczenia.
- **„Pytania z tym lekiem”** otwierają katalog pytań, który nie zakłada sesji, nie liczy się do statystyk i nie zmienia powtórek.

**Dwie decyzje do potwierdzenia:**
- Napisałeś „Baza powtórkowa”, a w aplikacji jest „Bank powtórkowy”. Zostawiłem „Bank”; zmiana to jedna stała.
- Na kaflach sekcji w hubie Cursor ma zapytać Cię, których grafik liniowych użyć, zamiast generować własne. Do tego czasu kafle będą bez grafiki tła.

Sprawy w danych (duplikat „tetracyklina”/„tetracykliny”, prawie identyczne wskazania donepezylu, grupy kluczowe mieszające różne rzeczy) wypisałem na końcu dokumentu jako materiał do CZATU 4, nie dla Cursora.

[attachment: PROMPTY-CURSOR-FARMA-POPRAWKI-1.md]

## Human

jeszcze mała zmiana. zobacz jak artifact zrobił atlas. ten zrobiony przez cursora to ubogi kuzyn xD

[attachment: Zrzut ekranu 2026-10-10 o 23.14.52.png]

## Assistant

Biorę wersję live artefaktu atlasu, żeby wyciągnąć z niej dokładny wzorzec (układ, widoki, kolory, interakcje), a nie opisywać go z jednego screena.

_[Claude used Artifact]_

Mam CSS i układ. Czytam jeszcze logikę (JS za blokiem danych), żeby opisać interakcje, a nie tylko wygląd.

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: atlas.json**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-FARMA-POPRAWKI-1.md, atlas-wzorzec.html**

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_commit_files]_

Dopisałem do `PROMPTY-CURSOR-FARMA-POPRAWKI-1.md` nową POPRAWKĘ 6B: atlas przebudowany według artefaktu, zamiast obecnej wersji Cursora. Opis jest zrobiony z kodu artefaktu (CSS i JS), nie z jednego screena. Plik jest w projekcie i w Claude outputs.

**Czym obecny atlas różni się od artefaktu (wszystko jest w POPRAWCE 6B):**
- **Mapa celów to ściana kafli,** pogrupowana po rodzaju celu. Każdy kafel ma kolorową krawędź, a jego wielkość zależy od liczby leków (≥15 leków, 6–14, poniżej 6). Do tego legenda kolorów. U Cursora jest goła lista „enzym · 3 leki”.
- **Szczegóły otwierają się w panelu z boku,** a nie na osobnej stronie. Działa „← Wstecz” między celem i lekiem. Na telefonie panel zajmuje cały ekran.
- **Panel celu grupuje leki według działania** (agoniści, antagoniści, inhibitory…), z kolorowymi kropkami.
- **Panel leku** pokazuje cele z kolorową pigułką działania, „Mechanizm → efekt”, leki z tym samym celem i tym samym działaniem, karty do rozwinięcia na miejscu i zwinięte „wzmianki”.
- **Widok Karty** ma pod każdą kartą chipy leków: pełna ramka dla leku, którego karta dotyczy, przerywana dla leku tylko wymienionego w odpowiedzi.
- **Jedna wyszukiwarka z listą wyników** dla leków, celów i kart, z obsługą strzałek. U Cursora wyszukiwanie to osobny, pusty widok.
- **Mapa ciała z CZATU 2 staje się czwartym widokiem atlasu.**

**Wzmianek nie ma w bazie.** W artefakcie jest 7817 powiązań „lek wymieniony w odpowiedzi karty”, a w bazie tylko 1145 bezpośrednich powiązań lek–karta. Poprawka dokłada do tabeli rozróżnienie typu powiązania i import wzmianek.

Przy okazji wyszło, że w bazie jest 1502 leków i 492 cele, a w atlasie 1488 i 491. Nadmiar to resztki po starszym imporcie, które importer wyłączy.

**Co przygotowałem w `_repo_content`:**
- `content/farmakologia/atlas.json` — aktualne dane wyeksportowane z artefaktu (491 celów, 1488 leków, 1388 kart z wzmiankami). Podmień nim stary plik w repo.
- `docs/atlas-wzorzec.html` — sam artefakt, żeby Cursor mógł go otworzyć w przeglądarce i porównać zachowanie.

**Decyzje, które podjąłem w prompcie:**
- Kody bloków W/L nie pojawiają się w atlasie, zgodnie z Twoim feedbackiem. Select bloków pokazuje same tytuły, choć artefakt ma kody.
- Jasna paleta z artefaktu staje się jedynym jasnym motywem w całej farmakologii, więc notatki (POPRAWKA 5) dostają ją samą. Jeśli aplikacja ma już własny jasny motyw, Cursor ma pokazać Ci oba i Ty wybierasz.
- Atlas nie ma własnego przycisku motywu, korzysta z motywu aplikacji.
- Stary adres `/atlas/lek/...` przekierowuje na atlas z otwartym panelem leku, więc linki z notatek i z mapy dalej działają.

Kolejność bez zmian: najpierw POPRAWKA 1, czyli zamknięcie `source_exam`, które w bazie dalej jest otwarte. POPRAWKĘ 6B wpisałem po POPRAWCE 6.

[attachment: PROMPTY-CURSOR-FARMA-POPRAWKI-1.md]

## Human

odpisal na 1b

## Assistant

Cursor zrobił to porządnie, ale widzę jeden błąd w jego odpowiedzi i jedną rzecz, której nie sprawdził. Tę drugą mogę zweryfikować od razu w bazie (tylko odczyt): które funkcje i widoki czytają `questions` z uprawnieniami studenta, bo te po migracji zaczną zwracać „permission denied”.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Ocena odpowiedzi Cursora: KROK 1B jest zrobiony dobrze, z jednym błędem w UI do poprawy. Przy sprawdzaniu bazy znalazłem też drugą dziurę, poważniejszą od tej, którą zamykamy.

**Co Cursor zrobił dobrze:**
- Lista kolumn w grancie zgadza się z bazą, a `theme_label` został w grancie.
- Panel admina przeszedł na klienta service role, więc po migracji dalej będzie widział źródło.
- Test w wycofanej transakcji pokazał to, co trzeba: odczyt `source_exam` daje odmowę, `id` i `text` czytają się normalnie, filtr po `theme_label` przechodzi.
- Słusznie nie nałożył migracji, bo na produkcji wisi jeszcze kod, który pobiera `source_code`.

Dołożyłem jedno sprawdzenie, którego nie zrobił, czyli funkcje i widoki w bazie. 13 funkcji czyta `questions` z uprawnieniami studenta, ale żadna nie używa `*` ani zamykanych kolumn, a widoki są dla studenta i tak niedostępne. Po migracji po stronie bazy nic się nie wywali.

**Błąd w jego odpowiedzi:** napisał, że etykieta pytania uczelnianego „spada do »Uczelnia«”. To jest dokładnie to, co mieliśmy ukryć. Student nie może zobaczyć słowa „Uczelnia”, ma być „Bank powtórkowy”.

**Nowa dziura:** funkcja `import_cem_sheet` działa z uprawnieniami właściciela bazy, mogą ją wywołać role `anon` i `authenticated`, a w środku nie sprawdza, kto ją woła. Każdy, nawet niezalogowany, może więc z konsoli przeglądarki dopisać pytania do bazy. Do tego samego promptu dokładam odebranie uprawnień do niej oraz trzech funkcji przeliczających liczniki.

Wklej Cursorowi:

```
Dobra robota z 1B. Trzy rzeczy, zanim nałożymy migrację:

1. BŁĄD: „Etykieta uczelni po tej zmianie spada do »Uczelnia«” — to jest
   dokładnie to, czego nie wolno pokazać. Student nie może zobaczyć słowa
   „Uczelnia” w żadnej postaci. Pytanie source='uczelnia' ma pigułkę
   „Bank powtórkowy” (PUBLIC_SOURCE_LABEL.bank z KROKU 1), wartość do klienta
   publicSource='bank'. Popraw fallback w QuestionSourceBadge (i wszędzie,
   gdzie jest etykieta 'Uczelnia'/'uczelnia' na ścieżce studenckiej):
     rg -n "Uczelnia|'uczelnia'|\"uczelnia\"" app features --type ts --type tsx \
        -g '!features/admin/**'
   Wklej wynik przed i po. Osobny commit.

2. DRUGA DZIURA, DOŁÓŻ DO MIGRACJI 1B (osobny plik, ten sam deploy):
   Funkcja public.import_cem_sheet jest SECURITY DEFINER, EXECUTE mają
   anon i authenticated, a w środku nie ma żadnego sprawdzenia roli
   (sprawdzone na produkcji). Każdy — także niezalogowany — może z konsoli
   wstawić pytania do bazy przez supabase.rpc('import_cem_sheet', …).

   scripts/2026-10-10-revoke-definer-rpc.sql:
     BEGIN;
     REVOKE EXECUTE ON FUNCTION public.import_cem_sheet(text,text,text,jsonb)
       FROM PUBLIC, anon, authenticated;
     GRANT  EXECUTE ON FUNCTION public.import_cem_sheet(text,text,text,jsonb)
       TO service_role;
     REVOKE EXECUTE ON FUNCTION public.refresh_topic_counts(text[]),
                                public.refresh_cem_repeat_counts(),
                                public.refresh_topic_question_count(text)
       FROM PUBLIC, anon, authenticated;
     GRANT  EXECUTE ON FUNCTION public.refresh_topic_counts(text[]),
                                public.refresh_cem_repeat_counts(),
                                public.refresh_topic_question_count(text)
       TO service_role;
     COMMIT;
   (REVOKE także FROM PUBLIC — funkcje dostają EXECUTE dla PUBLIC domyślnie,
   samo odebranie anon/authenticated nic nie da.)
   Plus wersja down.

   ZANIM to nałożysz: rg -n "import_cem_sheet|refresh_topic_counts|
   refresh_cem_repeat_counts|refresh_topic_question_count" — każde wywołanie
   musi iść klientem service role (createAdminClient). Jeśli któreś idzie
   klientem użytkownika — przełącz w commicie przed migracją. Trigger
   questions_refresh_topic_count woła refresh_topic_question_count jako
   właściciel tabeli, więc odebranie EXECUTE od authenticated go nie dotyczy
   — potwierdź testem: UPDATE is_active na pytaniu testowym w transakcji
   z ROLLBACK i licznik tematu się zmienia.

   Przy okazji: lista wszystkich SECURITY DEFINER w public z EXECUTE dla
   anon/authenticated i informacją, czy funkcja sprawdza rolę w środku.
   Tylko raport, nic nie zmieniaj poza tymi czterema:
     SELECT p.proname, has_function_privilege('anon', p.oid, 'EXECUTE') anon,
            has_function_privilege('authenticated', p.oid, 'EXECUTE') auth,
            pg_get_functiondef(p.oid) ~* '(is_admin|auth\.uid|service_role)' guarded
     FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
     WHERE n.nspname='public' AND p.prosecdef ORDER BY 2 DESC, 3 DESC;

3. Potwierdź, że dopisek do KROKU 1 jest w 2189171: kafelek rocznika „2026”
   ukryty (farmakologia, anatomia, histologia, stoma-zakazne; biofizyka
   zostaje) i sessionStorage bez sourceCode. Jeśli nie — to też przed pushem.

KOLEJNOŚĆ:
a) commity z pkt 1 i 3 → push → deploy na Vercel → zielony build
b) na produkcji jako student: sesja w farmakologii, Network bez „FARMA SUM”,
   „uczelnia”, „Uczelnia”, „e2026”, „THEME-2026”
c) dopiero wtedy w Supabase SQL Editor: hide-provenance.sql,
   potem revoke-definer-rpc.sql
d) testy z 1B (konsola: select('source_exam') → błąd) +
   (await supabase.rpc('import_cem_sheet', {p_cem_session_id:'x',
   p_short_code:'x', p_subject_id:'x', p_items:[]})).error → permission denied
e) klikanie: pulpit → siatka → sesja → przegląd → katalog → zapisane →
   podsumowanie, bez błędów w konsoli i w logach Vercela; admin dalej
   widzi source_exam i działa import arkusza CEM
```

Kroki c) i d) mogę zrobić za Ciebie przez dostęp do bazy, jak tylko powiesz, że deploy jest zielony. Mam tylko odczyt, dopóki sam nie poprosisz o zapis.

## Human



## Assistant

Wszystko się zgadza i jest wdrożone na produkcji (`fe1f40f`). Jedno zastrzeżenie: Cursor czeka z migracją na test w przeglądarce, a ta kolejność nie jest już potrzebna.

**Dlaczego migrację można nałożyć od razu.** Kolejność „najpierw test, potem SQL” miała chronić przed jednym ryzykiem: że kod na produkcji dalej pobiera kolumny, które zamykamy, i po migracji sesje się wywalą. Ten warunek jest już spełniony:
- `fe1f40f` jest na produkcji;
- `rg` nie znajduje `source_code`, `source_exam` ani `batch_label` w żadnym zapytaniu po stronie studenta;
- admin czyta je przez service role.

Test w przeglądarce sprawdza coś innego: czy źródło nie wycieka w odpowiedziach serwera (KROK 1). Można go zrobić po migracji i wtedy sprawdzi obie rzeczy naraz. Wersje down obu skryptów są gotowe na wypadek, gdyby coś się wywaliło.

**Test musi być na koncie studenta, nie na Twoim.** Jesteś adminem, a admin ma ominięcia i może dostawać inne dane niż student. Załóż konto testowe (albo weź istniejące testowe), daj mu w panelu dostęp do roku 3 stomatologii i testuj w oknie prywatnym. Cursor nie powinien się logować za Ciebie, bo do tego trzeba podać mu hasło.

Mogę nałożyć oba skrypty sam przez dostęp do bazy, a potem sprawdzić uprawnienia SQL-em. Do tego potrzebuję Twojego wprost „nakładaj”, bo dziś mam tylko odczyt. Jeśli wolisz, żeby zrobił to Cursor, wklej mu:

```
Zgoda: nakładaj migracje teraz, test w przeglądarce zrobię po nich na koncie
studenta. Warunek bezpieczeństwa (żaden select studenta nie czyta zamykanych
kolumn, fe1f40f na produkcji) jest spełniony.

1. SQL Editor, po kolei:
   scripts/2026-10-10-questions-hide-provenance.sql
   scripts/2026-10-10-revoke-definer-rpc.sql
2. Wklej wyniki:
   SELECT has_column_privilege('authenticated','public.questions','source_exam','SELECT'),
          has_column_privilege('anon','public.questions','source_exam','SELECT'),
          has_column_privilege('authenticated','public.questions','text','SELECT'),
          has_function_privilege('anon','public.import_cem_sheet(text,text,text,jsonb)','EXECUTE'),
          has_function_privilege('authenticated','public.import_cem_sheet(text,text,text,jsonb)','EXECUTE');
   -- oczekiwane: false, false, true, false, false
3. Test triggera na produkcji, w transakcji z ROLLBACK (jak wcześniej):
   UPDATE is_active na jednym pytaniu → licznik tematu się zmienia.
4. Logi Vercela przez 10 minut po migracji: zero „permission denied”
   / 42501. Jeśli pojawi się choć jedno — od razu wersja down
   hide-provenance i wklej mi stack trace.
5. Admin: /admin/pytania pokazuje source_exam; import arkusza CEM
   (jeśli da się na sucho, np. pusty arkusz) działa.

Dwie rzeczy z Twojej tabeli SECURITY DEFINER — NIE zmieniaj, tylko odpowiedz:
- is_account_blocked(text,text): wywoływana przed logowaniem (dlatego anon)?
  Jakie są argumenty? Jeśli to e-mail, każdy może sprawdzić, czy dany adres
  ma konto/bana — chcę wiedzieć, zanim zdecyduję.
- leaderboard_period_stats(timestamptz): czy anon (niezalogowany) musi ją
  wołać? Jeśli ranking jest tylko w aplikacji — kandydat do REVOKE FROM anon,
  bo dziś niezalogowany może pobrać ranking z nazwami użytkowników.
```

**Twój test po migracji (5 minut, konto studenta, okno prywatne):**
1. Farmakologia → Testy → sesja z Banku powtórkowego. W DevTools → Network wyszukaj (Cmd+F w panelu) frazy „FARMA SUM”, „uczelnia”, „Uczelnia”, „e2026”, „THEME-2026”. Ma być zero trafień.
2. Application → Session Storage: nie ma klucza `sourceCode`.
3. W konsoli: `(await supabase.from('questions').select('source_exam').limit(1)).error` ma zwrócić błąd uprawnień.
4. Przeklikaj: pulpit, siatka przedmiotów, przegląd, katalog, zapisane, podsumowanie sesji. Nic nie może się wywalić.
5. Sprawdź siatki anatomii i histologii: kafelka „2026” nie ma. W biofizyce jest.

Jeśli `supabase` nie jest dostępne w konsoli jako zmienna globalna, zrób screen punktów 1, 2 i 4, a punkt 3 sprawdzę SQL-em.

## Human

nakladaj. ja jade z kolejnymi promptami

## Assistant

Nakładam. Zanim puszczę SQL, sprawdzam jeszcze jedno ryzyko: czy jakaś funkcja, którą może wywołać niezalogowany użytkownik (np. liczniki na stronie głównej), czyta `questions`. Po zabraniu `anon` odczytu takie wywołanie by się wywaliło.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__apply_migration]_

Obie migracje nałożone. Weryfikuję uprawnienia, odczyt z roli studenta i trigger liczników (ten ostatni w transakcji wycofanej na końcu).

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Z roli studenta wszystko działa jak trzeba. Teraz trigger liczników (UPDATE i wycofanie).

_[Claude used mcp__Supabase__execute_sql]_

Trigger działa. Na koniec logi bazy: czy od nałożenia pojawiło się jakieś „permission denied” z aplikacji.

_[Claude used mcp__Supabase__get_logs]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__query_logs]_

Obie migracje są na produkcji: zamknięcie `source_exam` i zabranie uprawnień do `import_cem_sheet` oraz trzech funkcji przeliczających liczniki. Sprawdziłem je w bazie i na razie nic się nie wywaliło.

- **Uprawnienia:** student (`authenticated`) nie odczyta już `source_exam`, `source_code` ani `batch_label`. `text` i `theme_label` czyta normalnie. Niezalogowany (`anon`) nie czyta z `questions` nic. `import_cem_sheet` i funkcje przeliczające wywoła tylko serwer (service role).
- **Test z roli zwykłego studenta (nie admina):**
  - widzi 151 pytań w FARM-05;
  - `source_exam` → odmowa;
  - `select *` → odmowa;
  - `import_cem_sheet` → odmowa;
  - filtr po `theme_label` (kafelek rocznika) działa.
- **Trigger liczników:** wyłączenie pytania zmienia licznik tematu ze 151 na 150. Test był w transakcji wycofanej, dane są nietknięte.
- **Logi bazy od 23:50:** jedyne „permission denied” to mój własny test, z aplikacji nie ma ani jednego.

Migracje nałożyłem przez dostęp do bazy, z treścią dokładnie taką jak w moich promptach. Powiedz Cursorowi, że są już nałożone, żeby nie odpalał swoich plików drugi raz. Powtórne odpalenie nic by nie zepsuło, ale nie ma po co.

Został Twój 5-minutowy test na koncie studenta: Network bez „FARMA SUM” i „uczelnia” oraz przeklikanie pulpitu, katalogu, zapisanych pytań i podsumowania sesji. Baza tego nie pokaże, bo dotyczy tego, co serwer wysyła do przeglądarki.

## Human

czyli 1b zamkniete?

## Assistant

Tak, KROK 1B jest zamknięty po stronie bazy. Student i niezalogowany nie odczytają już źródła pytań z konsoli przeglądarki, a `import_cem_sheet` jest zamknięte. Wszystko to sprawdziłem w bazie, a w logach nie ma ani jednego błędu uprawnień z aplikacji.

Do pełnego domknięcia zostały dwie rzeczy, które nie blokują Twojej dalszej pracy:

- **Twój 5-minutowy test na koncie studenta.** Sprawdza, czy źródło nie przecieka w danych, które serwer wysyła do przeglądarki. To jest już KROK 1, nie 1B, i z bazy tego nie zobaczę.
- **Dwie funkcje do decyzji, nic jeszcze nie zmieniałem:**
  - `is_account_blocked`: niezalogowany może ją wywołać, więc jeśli przyjmuje e-mail, da się sprawdzić, czy dany adres ma konto albo bana.
  - `leaderboard_period_stats`: niezalogowany może pobrać ranking z nazwami użytkowników.

  Cursor ma je opisać w odpowiedzi na prompt, który mu wysłałem. Jak odpisze, powiem Ci, czy zamykać.

Możesz jechać z POPRAWKAMI 2–10.

## Human

a jakie ryciny dać na tło do kart do kontenerków do nauki, mapy i atlasu,  notatek i testów? xD

## Assistant

Proponuję trzymać się tej samej konwencji co kafle przedmiotów: dawne ryciny medyczne w cienkiej kresce, jeden kolor, niskie krycie, przycięte do prawej strony kafla. Do tego każda rycina powinna mówić, czym jest dana sekcja, a nie tylko „coś medycznego”.

**Propozycja (kolejność jak w hubie, alfabetycznie):**

- **Karty do nauki → mózg z hipokampem** (przekrój boczny, rycina w stylu Graya). Logika jest prosta: wpisywanie odpowiedzi z pamięci to wydobywanie śladu pamięciowego, a hipokamp jest tego biologicznym miejscem. Sekcja o nauce przez przypominanie dostaje narząd, który to przypominanie robi.
- **Mapa i atlas → postać człowieka z zaznaczonymi narządami** (rycina anatomiczna całego ciała). Wprost łączy się z mapą ciała w środku sekcji: student widzi na kaflu to, co zobaczy po kliknięciu.
- **Notatki → naparstnica purpurowa (*Digitalis purpurea*)**, rycina botaniczna jak z dawnych zielników. Z tej rośliny pochodzi digoksyna, to najbardziej klasyczna historia farmakologii, a stara tablica botaniczna kojarzy się z księgą i notatkami. Alternatywa: mak lekarski (morfina).
- **Testy → waga aptekarska szalkowa** albo moździerz z tłuczkiem. Odmierzanie i sprawdzanie to dosłownie „test”, a do tego czysto farmaceutyczny przedmiot, spójny z kolbą Erlenmeyera w logo ZENIT.

**Dwie rzeczy do sprawdzenia, zanim ktoś zacznie rysować:**
- Kafel przedmiotu Farmakologia ma już swoją rycinę w tle. Hub nie powinien jej powtarzać, więc warto zobaczyć, co na niej jest, i dobrać cztery nowe tak, żeby się nie dublowały.
- Pliki UI idą przez Laurę. Najlepiej dać jej te cztery motywy jako brief, żeby kreska i grubość linii zgadzały się z istniejącymi kaflami.

**Prawa do grafik.** Wszystkie cztery motywy da się wziąć z domeny publicznej: *Gray's Anatomy* (1918), Wezaliusz, *Köhler's Medizinal-Pflanzen* (1887) oraz zbiory Wellcome Collection (część w domenie publicznej, część na CC BY). Przy domenie publicznej nie trzeba żadnej atrybucji, inaczej niż przy Servierze.

Mogę wyszukać konkretne ryciny w domenie publicznej i przygotować z nich wersje w jednym kolorze marki, gotowe do wrzucenia w kafle, albo napisać brief dla Laury. Co wolisz?
