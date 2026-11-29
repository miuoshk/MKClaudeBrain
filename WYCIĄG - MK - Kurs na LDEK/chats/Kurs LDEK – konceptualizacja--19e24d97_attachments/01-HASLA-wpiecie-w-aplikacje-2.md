# Hasła: jak wpiąć je w aplikację

Stan na 13.11.2026. Oparte na repo `miuoshk/KursNaLDEK` (commit `a4c077a`) i produkcyjnej bazie `unfcpipxraiyacyzqanh`. To jest specyfikacja do rozpisania na prompty dla Cursora, nie gotowe prompty.

## 1. Co użytkownik ma dostać

Scenariusz wzorcowy: student wciska Ctrl+K, wpisuje „GI", widzi na górze wyników „Wskaźnik dziąsłowy GI · Periodontologia", wciska Enter i ląduje na stronie hasła z opracowaną notatką, ryciną, powiązanymi hasłami oraz przyciskami „Karty" i „Pytania".

```
Ctrl+K „GI" ──► wyszukiwarka haseł ──► strona hasła
                                          │
              ┌────────────┬──────────────┼──────────────┬─────────────┐
           notatka       rycina     powiązane hasła     karty        pytania
                                    (BoP, PlI, SBI)    (FSRS)   (sesja z listy ID)
```

Drugie wejście to pytanie: po odpowiedzi panel wyjaśnienia pokazuje „Hasło: BoP", klik otwiera hasło w bocznym panelu, bez wychodzenia z sesji.

## 2. Co już jest w kodzie i w bazie

| Element | Stan | Wniosek |
|---|---|---|
| `concepts` (3 335 wierszy) | id, subject_id, topic_id, parent_id, slug, name, description, source | Tożsamość hasła. ANTARES już z niej korzysta. |
| `question_concepts` (20 703) | question_id, concept_id, relation, weight, reviewed_by | Gotowe „lustro" pytanie ↔ hasło. |
| `user_concept_state` (97 014) | opanowanie pojęcia per użytkownik | Opanowanie hasła bez nowej tabeli. |
| `conceptTransfer.ts` | po błędzie dobiera pytanie o tym samym `conceptId` | Drobniejsze hasła = trafniejsze pytanie siostrzane. |
| `notes`, `flashcards` | mają `subject_id`, `block_code`, `topic_id` | Działają dla każdego przedmiotu, nie tylko farmy. |
| Renderer ZENIT-MD (`features/notes`) | callouty, `[B]`, `(s. N)`, `**lek**` → link | Do ponownego użycia w haśle. |
| `CommandPalette.tsx` | szuka tylko w nawigacji i przedmiotach | Trzeba dodać hasła. |
| Atlas (`features/atlas`) | przyspawany do `drugs` / `drug_targets` | Nie ruszać; hasła dostają własny moduł. |
| `visibleHubSections.ts` | atlas widać, gdy `drugs > 0` lub `targets > 0` | Dodać warunek `entries > 0`. |
| Powłoki `ldek-*` → kanon `ldew-*` | `sharedSubjects.ts` | Treść zapisujemy raz, pod `ldew-periodontologia`. |

W klinice `concepts` to dziś 136 pojęć, po jednym na temat, bez opisów (chirurgia: 0). Hasła wchodzą jako dzieci tych pojęć (`parent_id` = pojęcie tematu), więc nic istniejącego nie znika.

## 3. Model danych

Zasada: `concepts` zostaje lekką osią (tożsamość, graf, ANTARES), treść idzie do osobnej tabeli czytanej tylko przez serwer po sprawdzeniu dostępu, tak jak notatki i karty.

```sql
-- 3.1 concepts: pola potrzebne do wyszukiwania i oznaczeń
alter table public.concepts
  add column if not exists kind text,                 -- wskaznik | rozpoznanie | zabieg | material | klasyfikacja | struktura | narzedzie | lek | pojecie
  add column if not exists aliases text[] not null default '{}',  -- znormalizowane: 'gi', 'gingival index'
  add column if not exists name_norm text,            -- normalizePl(name)
  add column if not exists is_frequent boolean not null default false,
  add column if not exists cem_hits integer not null default 0;   -- ile wystąpień w arkuszach CEM
-- + rozszerzyć CHECK concepts_source_chk o wartość 'entry'
create extension if not exists pg_trgm;
create index if not exists concepts_name_trgm on public.concepts using gin (name_norm gin_trgm_ops);
create index if not exists concepts_aliases_gin on public.concepts using gin (aliases);

-- 3.2 treść hasła
create table if not exists public.concept_entries (
  concept_id   uuid primary key references public.concepts(id) on delete cascade,
  summary      text not null,          -- „w jednym zdaniu", idzie też do wyników wyszukiwania
  md           text not null,          -- ZENIT-MD, bez frontmattera
  pages        text,                   -- strony podręcznika
  source_ref   text,
  status       text not null default 'draft' check (status in ('draft','reviewed','published')),
  reviewed_by  uuid, reviewed_at timestamptz,
  version      text not null,
  content_hash text not null,
  updated_at   timestamptz not null default now()
);

-- 3.3 powiązania między hasłami
create table if not exists public.concept_links (
  from_id  uuid not null references public.concepts(id) on delete cascade,
  to_id    uuid not null references public.concepts(id) on delete cascade,
  relation text not null check (relation in ('roznicuj','para','leczenie','powiklanie','klasyfikacja','czesc','zob')),
  note     text,
  primary key (from_id, to_id, relation)
);

-- 3.4 karty hasła (karty zostają w flashcards)
create table if not exists public.concept_cards (
  concept_id   uuid not null references public.concepts(id) on delete cascade,
  flashcard_id text not null references public.flashcards(id) on delete cascade,
  primary key (concept_id, flashcard_id)
);
```

Pytania: bez nowej tabeli, przez `question_concepts`. Dozwolone wartości `relation` trzeba odczytać z migracji `scripts/2026-08-25-learning-concepts.sql`; w bazie są dziś dwie.

Do sprawdzenia w rekonesansie Cursora, zanim cokolwiek powstanie:

- czy `flashcards.id` jest typu text (tak wynika z typów TS) i czy `block_code` może przyjąć kod tematu (`PER-05`),
- jak `user_concept_state` zachowa się, gdy pytanie dostanie hasło obok pojęcia tematu (dwa wpisy na jedno pytanie),
- polityki RLS na `concepts`: nowe kolumny nie mogą wyciec poza przedmioty użytkownika.

## 4. Wyszukiwarka (Ctrl+K)

Nowa akcja serwerowa `searchEntries(query)` w `features/entries/server/`, wołana z `CommandPalette` z opóźnieniem ok. 150 ms. Wyniki haseł stoją nad nawigacją i przedmiotami.

Kolejność dopasowania (zapytanie po `normalizePl`):

1. alias równy zapytaniu (`'gi' = any(aliases)`),
2. nazwa zaczyna się od zapytania,
3. tylko gdy zapytanie ma co najmniej 3 znaki: nazwa zawiera zapytanie albo podobieństwo trigramowe powyżej 0,3.

Przy remisie wyżej idą hasła z `is_frequent`, potem z większym `cem_hits`. Zakres to przedmioty, do których użytkownik ma dostęp (ta sama logika co `loadSearchableSubjects`, rozszerzona przez `getSubjectScopeIds`). Limit 8 wyników.

Dwie pułapki:

- Skróty dwuliterowe bywają wieloznaczne nawet w jednym przedmiocie (PI to wskaźnik płytki Silnessa i Löego, ale też wskaźnik periodontologiczny Russella). Wynik zawsze pokazuje przedmiot i pełną nazwę, a przy kolizji aliasu listę wszystkich trafień zamiast jednego.
- Zapytania krótsze niż 3 znaki dopasowujemy wyłącznie po aliasie. Inaczej „gi" trafiłoby w każde „gingivitis" i „chirurgia".

## 5. Trasy i moduł

Nowy folder `features/entries/` (components, server, lib), bez importów z `features/atlas` i `features/notes`. Wspólne klocki (`PageRef`, renderer ZENIT-MD) przenieść do `features/shared/`.

| Trasa | Zawartość |
|---|---|
| `/przedmioty/[subjectId]/atlas` | Dla przedmiotu z hasłami: wyszukiwarka, widok „wg tematów" i „A–Z", filtr „bardzo często pytane". Farma zostaje przy swoim atlasie. |
| `/przedmioty/[subjectId]/atlas/haslo/[slug]` | Strona hasła. |

Strona hasła, od góry:

- nagłówek: nazwa, aliasy, złota kropka, chip tematu, chip stron,
- „W jednym zdaniu" (`summary`),
- treść `md` w rendererze ZENIT-MD; `**termin**` staje się linkiem, gdy cały termin jest w indeksie haseł (ta sama zasada co dziś dla leków),
- rycina, jeśli jest,
- „Powiązane hasła" pogrupowane po relacji,
- „Ucz się": „Karty (N)" → istniejąca sesja kart z parametrem `?karty=`, „Pytania (M)" → istniejący tryb sesji z jawną listą `questionIds`. Przy N = 0 lub M = 0 przycisku nie ma.

Źródeł pytań (`source_exam`, rok, termin) nie pokazujemy nigdzie, tak jak w farmie.

## 6. Pozostałe miejsca wpięcia

- **Hub przedmiotu:** `loadSubjectHub` liczy hasła, `visibleHubSections` pokazuje kafel atlasu przy `entries > 0`. Kafel: „N haseł · M tematów".
- **Panel wyjaśnienia (UFO):** pod „Zasadą" chipy haseł przypiętych do pytania. Klik otwiera hasło w panelu bocznym.
- **Notatki:** `remarkZenit` dostaje indeks haseł obok indeksu leków, więc pogrubiony termin w notatce prowadzi do hasła.
- **Panel admina, widok „Lustro":** per temat liczba haseł bez pytań (zlecenie dla fabryki pytań) i pytań bez hasła (zlecenie dla treści).

## 7. Treść i import

Hasła żyją w repo jako pliki `content/<przedmiot>/hasla/<id>.md` z frontmatterem (wzór: `hasla/per-gi.md` w tym folderze). Importer `scripts/hasla/import-entries.ts` trzyma się zasad z farmy:

- upsert po id, `content_hash`, bez UPDATE gdy treść się nie zmieniła,
- nigdy DELETE: hasło, które zniknęło z plików, dostaje `is_active = false`,
- `--dry-run` z raportem,
- twardy błąd przy zdublowanym id, ostrzeżenie przy zdublowanym aliasie.

Kolejność importu: hasła → powiązania → karty → linki do pytań. Powiązanie do hasła, którego jeszcze nie ma, trafia do raportu i nie przerywa importu.

## 8. Kolejność prac dla Cursora

1. Rekonesans (punkty z sekcji 3) i raport, bez zmian w kodzie.
2. Migracja z sekcji 3 na stagingu.
3. Importer i import jednego hasła (GI) jako test.
4. Strona hasła.
5. `searchEntries` i wyniki w palecie: test „gi" → Wskaźnik dziąsłowy GI na pierwszym miejscu.
6. Lista haseł w atlasie przedmiotu i kafel w hubie.
7. Chipy haseł w panelu wyjaśnienia.
8. Linki z notatek i widok „Lustro" w adminie.

Kroki 1–5 dają scenariusz „wpisuję GI i dostaję hasło". Reszta może wejść później.

## 9. Czego ta wersja nie obejmuje

- Scalenia atlasu leków z hasłami (lek jako hasło typu `lek`). Do zrobienia po pilocie.
- Mapy jamy ustnej z punktami prowadzącymi do haseł.
- Jasnego motywu i kuleczek z porównania layoutu. To osobny wątek.
