# Prompty do Cursora: etapy E0 i E1

Repo `kursnaldek` @ `617b892`, Next **16.4.5** (wg `package-lock.json`), React 19.2, Supabase `unfcpipxraiyacyzqanh`.
Każdy prompt wklejasz do Cursora w całości, jeden na raz, w kolejności. Po każdym: `npm run typecheck && npm run lint && npm test`, commit na gałęzi `podrecznik/<krok>`, PR.

**Wspólne zasady (dopisz do każdego promptu, jeśli Cursor zgubi kontekst):**

```
Zasady repo:
- Przeczytaj AGENTS.md. Next 16.4.5: przed pisaniem kodu z cache/route handlerami przeczytaj
  node_modules/next/dist/docs/01-app/02-guides/caching-without-cache-components.md,
  .../03-api-reference/04-functions/unstable_cache.md, .../revalidateTag.md, .../03-file-conventions/route.md.
- NIE włączamy cacheComponents. Zostajemy przy unstable_cache z tags + revalidateTag(tag, "max")
  (jednoargumentowe revalidateTag jest deprecated).
- Tabela questions: tylko SELECT. Żadnych UPDATE/DELETE/INSERT na questions.
- Migracje: plik w scripts/ z datą + plik -down.sql. Najpierw staging, nigdy prosto na produkcję.
- Każdy nowy plik w features/podrecznik/** ma ≤ 150 linii. Bez importów z innych feature'ów poza features/shared.
- Teksty UI w messages/* (i18n), nie na sztywno.
- Testy: node:test (dopisz plik do skryptu "test" w package.json), e2e: Playwright.
- Zero „AI slop” w copy UI: krótko, konkretnie, druga osoba.
```

Migracje SQL z tej paczki leżą w `migracje/`. Przetestowałem je na lokalnym Postgresie 16 z repliką schematu: up → testy RPC → down → ponowny up przechodzą.

---

## E0.1 · Dokumentacja Next 16 i staging

```
Cel: przygotować środowisko do modułu Podręcznik.

1. Uruchom `npm ci`. Przeczytaj pliki dokumentacji Next wymienione w „Zasadach repo” i zapisz
   w docs/podrecznik/NEXT16.md (≤ 60 linii) wnioski dla tego repo:
   - jak cache'ujemy dane z Supabase bez cacheComponents (unstable_cache + tags),
   - jak unieważniamy (revalidateTag(tag, "max") z Route Handlera admina albo Server Action),
   - że Route Handler GET z cookies/headers jest dynamiczny,
   - że w funkcji cache'owanej nie wolno czytać cookies()/headers().
2. Staging `ufo-staging` ma status MIGRATIONS_FAILED (docs/STAGING.md). Zdiagnozuj:
   - wypisz migracje z scripts/*.sql w kolejności dat, sprawdź, które są na stagingu (supabase migration list
     albo zapytanie do information_schema),
   - odtwórz brakujące tabele (m.in. flashcards, concept_entries) tak, żeby staging miał schemat produkcji
     dla tabel: subjects, topics, study_blocks, notes, note_progress, concepts, question_concepts,
     concept_entries, concept_links, concept_cards, flashcards, flashcard_reviews, user_concept_state,
     user_concept_attempts, learning_events, study_sessions, session_answers, learning_experiment_configs.
   - Na stagingu dane testowe: 2 przedmioty (ldew-chirurgia-stomatologiczna, ldew-periodontologia),
     ich tematy, 30 haseł perio z content/periodontologia/hasla (npm run hasla:import bez --prod).
3. Zaktualizuj docs/STAGING.md: jak odtworzyć staging od zera jednym skryptem (scripts/staging/rebuild.sh).

Kryteria akceptacji:
- docs/podrecznik/NEXT16.md istnieje,
- `npm run hasla:import -- --dry-run` na stagingu przechodzi bez błędów,
- STAGING.md opisuje odtworzenie stagingu.
```

## E0.2 · Edytor pytań nie kasuje powiązań haseł

```
Błąd: features/admin/server/adminActions.ts, funkcja zapisu pytania (ok. linie 350–379).
Gdy "concept_ids" jest w changes, kod robi
  delete from question_concepts where question_id = X
i wstawia na nowo zaznaczone pojęcia jako relation 'primary', source 'manual', weight 1/n.
To kasuje powiązania pytania z hasłami (concepts.source = 'entry'; dziś 1015 wierszy, source 'manual',
relation primary/transfer, weight 0.15), a pierwsza edycja pytania w adminie je niszczy.
Dodatkowo features/admin/server/loadAdminTopicCatalog.ts (ok. linia 53) ładuje concepts bez filtra
source, więc hasła pojawiają się w adminie jako checkboxy pojęć.

Zadanie:
1. loadAdminTopicCatalog: ładuj tylko concepts.source IN ('topic-bootstrap','subtheme-bootstrap','manual')
   (bez 'entry'). Hasła mają własny proces (scripts/hasla), admin pytań ich nie edytuje.
2. adminActions: przy zmianie concept_ids kasuj i wstawiaj WYŁĄCZNIE wiersze, których concept
   ma source <> 'entry'. Najprościej: pobierz id pojęć-haseł powiązanych z pytaniem
   (join concepts, source='entry') i usuń tylko pozostałe:
   delete from question_concepts where question_id = X and concept_id not in (<id haseł>).
   Wagi 1/n licz tylko z pojęć nie-hasłowych.
3. Test w features/admin/lib/questionUpdatePayload.spec.ts (albo nowy plik spec obok adminActions):
   wydziel czystą funkcję planQuestionConceptSync(existing, selected) → { toDelete, toInsert }
   i przetestuj: hasła nigdy nie trafiają do toDelete; zaznaczenie pustej listy nie usuwa haseł.

Kryteria akceptacji:
- test z punktu 3 przechodzi,
- ręcznie na stagingu: edycja pytania z hasłami → liczba wierszy question_concepts dla haseł bez zmian.
```

## E0.3 · Migracja E0 i importer haseł jako „transfer”

```
Pliki: scripts/2026-11-16-podrecznik-e0.sql i -down.sql (skopiuj z paczki migracje/).
Migracja: record_concept_attempt bierze tylko question_concepts.is_active; powiązania pytań z hasłami
przechodzą z 'primary' na 'transfer' (kopia zmienionych wierszy w _podrecznik_e0_primary_backup dla down).

Zadanie:
1. Skopiuj oba pliki do scripts/. Uruchom na stagingu, potem kontrola z komentarza na końcu pliku.
2. Importer haseł: scripts/hasla/lib/entryPayload.ts linia ok. 129:
     questions.push({ id, relation: main.has(id) ? "primary" : "transfer" });
   zmień na zawsze "transfer". Zachowaj informację o pytaniach głównych w osobnym polu
   (main: boolean) – będzie potrzebna w E1.3 do checkQuestionId. Typ w linii ok. 32.
3. Zaktualizuj testy scripts/hasla/lib/*.spec.ts i docs/hasla/IMPORT.md (jedno zdanie: hasła wchodzą
   do question_concepts jako transfer, bo nie mogą zawyżać opanowania pojedynczego pytania).
4. features/session (mapSessionQuestion, conceptTransfer): sprawdź, czy coś zakładało, że hasła
   są 'primary'. Jeśli tak, dostosuj i dopisz test.

Kryteria akceptacji:
- po migracji na stagingu 0 wierszy primary dla concepts.source='entry',
- `npm run hasla:import -- --dry-run` nie proponuje zmiany relacji z powrotem na primary,
- npm test przechodzi.
Produkcję uruchamia Miłosz ręcznie po akceptacji stagingu.
```

## E0.4 · Granice modułów i feature Podręcznik

```
Cel: czyste granice przed dużym nowym modułem.

1. Przenieś getSubjectScopeIds z features/session/server/sharedSubjects.ts do
   features/shared/server/subjectScope.ts (reeksport ze starego miejsca na czas migracji).
   features/entries/lib/scope.ts importuje z nowego miejsca.
2. Utwórz features/shared/concepts/ i przenieś tam wspólne typy i mapery haseł używane przez
   entries i przyszły podrecznik (types.ts z features/entries/lib, questionEntryChips.ts).
   features/entries importuje z shared.
3. eslint.config: reguła no-restricted-imports (warn) zakazująca importu
   "@/features/*/**" z innego feature'a niż "shared" i własny. Dla features/podrecznik/** poziom "error"
   oraz max-lines: ["error", 150].
4. Szkielet: features/podrecznik/{lib,server,api,components,hooks,widgets}/index.ts (puste eksporty),
   docs/podrecznik/ARCHITEKTURA.md (skopiuj z paczki 00-README, sekcja „Architektura”).

Kryteria akceptacji:
- lint bez nowych błędów (ostrzeżenia dla istniejących naruszeń dozwolone, wypisz je w PR),
- npm test, typecheck zielone.
```

## E0.5 · Treść do repo

```
Cel: jedno źródło treści w repo.

1. Utwórz content/<przedmiot>/wyklad/ dla: chirurgia, zachowawcza, endodoncja, periodontologia,
   bloniaste, protetyka, ortodoncja, dziecieca. Miłosz wgra tam part*.mjs i deck.json z
   „Claude prezentacje/KursLDEW_zrodla/<PRZEDMIOT>/<WYKŁAD>/” (bez assets/ i out/).
   Struktura: content/chirurgia/wyklad/C1/partAB.mjs itd.
2. scripts/podrecznik/lib/subjects.ts: mapa katalog → subject_id → prefiks id rozdziału
   (chirurgia → ldew-chirurgia-stomatologiczna → "chir"; zachowawcza → ldew-stomatologia-zachowawcza → "zach";
    endodoncja → ldew-endodoncja → "endo"; periodontologia → ldew-periodontologia → "perio";
    bloniaste → ldew-choroby-sluzowki → "slu"; protetyka → ldew-protetyka → "prot";
    ortodoncja → ldew-ortodoncja → "orto"; dziecieca → ldew-stomatologia-dziecieca → "ped";
    ratunkowa → ldek-medycyna-ratunkowa → "mra"; bioetyka → ldek-bioetyka-prawo-medyczne → "bip";
    zdrowie-publiczne → ldek-zdrowie-publiczne → "zpu"; orzecznictwo → ldek-orzecznictwo → "orz").
3. scripts/podrecznik/lib/loadLectures.ts: dynamiczny import part*.mjs (Node ESM) i zwrot
   { lecture, blocks[], abbr, biblio } z walidacją zod pól z kit_v2/SCHEMA.md (§4–5).
   Test na fixture (scripts/podrecznik/fixtures/partAB.mjs, 1 blok, 6 typów slajdów).
4. .gitattributes: content/** text eol=lf.

Kryteria akceptacji: test loadLectures przechodzi; `node --import tsx scripts/podrecznik/list-lectures.ts`
wypisuje wykłady i liczby slajdów (porównaj z audytem: razem 6 300).
```

---

## E1.1 · Migracja schematu podręcznika

```
Pliki: scripts/2026-11-17-podrecznik.sql i -down.sql (z paczki migracje/).
Zawiera: study_blocks dla wszystkich tematów, notes jako rozdziały (kind/status/review_level…),
chapter_sections, chapter_anchor_redirects, concept_entries.card/search_text/question_count/card_count/
section_note_id/section_anchor, concept_links.diff, concepts.search_tokens + search_tsv (trigger),
user_highlights (RLS), content_reports (RLS), search_log, widok podrecznik_search_misses, figures,
RPC: podrecznik_search, chapter_sections_for_questions, user_section_mastery, chapters_import_apply,
wiersz learning_experiment_configs 'podrecznik-v1'.

Zadanie:
1. Skopiuj pliki do scripts/. Uruchom na stagingu.
2. npm run db:types (na stagingu, potem po produkcji) i commit lib/supabase/database.types.ts.
3. Dodaj scripts/podrecznik/migrations.spec.ts (uruchamiany ręcznie, nie w npm test): wykonuje
   na stagingu zapytania kontrolne: podrecznik_search('ianb'…) nie rzuca, chapters_import_apply
   na fixture z docs/podrecznik/KONTRAKT (§12) zwraca {"chapters":1,…}, a potem sprzątanie
   (status draft, nie publikujemy).
4. Notatki farmakologii działają bez zmian: features/notes/** czyta is_published jak dotąd.
   Dla rozdziałów (kind='chapter') źródłem prawdy jest status.

Kryteria akceptacji: migracja na stagingu bez błędów; strony notatek farmakologii działają; typy wygenerowane.
```

## E1.2 · Rdzenie wyszukiwania (wspólne dla importu i zapytań)

```
Plik: features/shared/lib/searchStems.ts (+ spec).
Funkcja searchStems(text: string): string[]
- wejście przepuść przez normalizePl (features/shared/lib/normalizePl.ts),
- tokeny [a-z0-9]{2,}, bez stop-słów (lista w pliku: co, to, jest, czy, jak, sie, na, po, w, z, a, i, o,
  od, do, dla, przy, oraz, lub, albo, jaki, jaka, jakie, czym, rozni, roznica, miedzy, vs),
- rdzeń = token obcięty do 6 znaków, jeśli dłuższy niż 6; tokeny 2–6 znaków bez zmian,
- skróty (pd, cal, bop, ianb, mronj) zostają w całości,
- unikalne, kolejność wejścia.
Testy: „Blokada nerwu zębodołowego dolnego” → ["blokad","nerwu","zebodo","dolneg"];
„czym różni się zapalenie dziąseł od zapalenia przyzębia” → ["zapale","dziase","przyze"];
„IANB” → ["ianb"]; pusty → [].

Kryteria: spec zielony; funkcja czysta, bez zależności od serwera.
```

## E1.3 · Importer haseł v2: karta odpowiedzi i indeks

```
Rozszerz scripts/hasla (import-entries.ts, lib/entryPayload.ts, lib/applyEntries.ts) i RPC wywołanie,
żeby przy imporcie hasła wyliczać i zapisywać (UPDATE po entries_import_apply, w tej samej sesji):
- concept_entries.card (jsonb) wg docs/podrecznik/KONTRAKT §11:
  oneLiner = pierwszy callout [!ZAPAMIETAJ] hasła (≤ 220 zn.; dłuższy → błąd checka),
  points = 3–5 punktów z sekcji „Najważniejsze” hasła albo z pierwszej listy (≤ 160 zn. każdy),
  chain = kroki pierwszego [!LANCUCH], simpler = [!ANALOGIA] albo null,
  pages, checkQuestionId = pierwsze aktywne z pytania_glowne (pole main z E0.3),
  related = do 4 relacji z powiazane (slug, name, relation),
  sectionNoteSlug/sectionAnchor = null (wypełni import rozdziałów).
- concept_entries.search_text = normalizePl(summary + nagłówki + aliasy),
- concepts.search_tokens = searchStems(name + aliasy + summary).join(" "),
- question_count = liczba aktywnych question_concepts hasła, card_count = liczba aktywnych concept_cards.
- concept_links.diff: jeśli w pliku hasła jest :::roznicowanie{a b} (KONTRAKT §6), zapisz diff
  dla relacji roznicuj w obu kierunkach.
Zmiany przez service role, w transakcji RPC tam, gdzie się da; inaczej w jednej sesji z rollbackiem
przy błędzie. --dry-run wypisuje diff kart, nic nie zapisuje.
check-entries: nowe reguły (oneLiner, długości punktów).

Testy: lib/cardBuilder.spec.ts na 3 hasłach-fixture (z [!LANCUCH], bez [!ANALOGIA], z :::roznicowanie).
Kryteria: dry-run na produkcji (tylko odczyt) wypisuje karty dla 528 haseł perio bez błędów;
na stagingu podrecznik_search zwraca card ≠ null.
```

## E1.4 · Parser zapytań i ranking (czyste funkcje)

```
features/podrecznik/lib/parseQuery.ts (+ spec):
parseQuery(raw) → { intent: 'lookup'|'compare'|'question', q: string (normalizePl), terms: string[],
                    sides?: [string, string] }
- zdejmij frazy pytające z początku: „co to jest”, „czym jest”, „co to”, „jak”, „dlaczego”, „ile”, „kiedy”,
  „wyjaśnij”, „definicja” (po normalizacji),
- compare, gdy pasuje: „X czy Y”, „X vs Y”, „X versus Y”, „X kontra Y”, „X a Y” (tylko gdy obie strony ≥ 3 zn.),
  „różnica między X a Y”, „czym różni się X od Y”, „X i Y różnice”; sides = znormalizowane X, Y,
- question, gdy zostało ≥ 5 tokenów po zdjęciu fraz (zapytanie opisowe),
- terms = searchStems(q).
features/podrecznik/lib/rankHints.ts: funkcje pomocnicze do UI (np. który etap trafił → etykieta „alias”,
„literówka poprawiona”), bez rankingu (ranking jest w SQL).

Golden set: scripts/podrecznik/golden-set.json – 100 zapytań {q, subject, expectSlug | expectIntent}
(80 perio + 20 chirurgia), w tym 15 porównań, 15 z literówkami, 10 skrótów, 10 opisowych.
Spec parseQuery na 40 przypadkach z golden setu (intent i sides).
Kryteria: spec zielony.
```

## E1.5 · Rdzeń wyszukiwania i Route Handler

```
Pliki:
- features/podrecznik/server/scopeCache.ts: zakres przedmiotów użytkownika.
  Auth przez supabase.auth.getClaims() (lokalna weryfikacja JWT; sprawdź w @supabase/supabase-js
  wersję z package.json, że getClaims istnieje; jeśli nie, zostaw getUser i zapisz to w PR).
  Wynik getSubjectScopeIds + canonical subject (getCanonicalContentSubjectId) w unstable_cache
  z kluczem [userId, profileVersion] i tag `scope:${userId}`, revalidate 300.
- features/podrecznik/server/searchCore.ts: wywołanie RPC podrecznik_search przez createAdminClient
  (service role) po sprawdzeniu dostępu; compare = 2 wywołania z lim 1 równolegle (Promise.all),
  potem concept_links roznicuj z diff w obie strony; brak diff → tabela z card.points obu haseł
  z flagą derived: true.
- features/podrecznik/server/logSearch.ts: insert do search_log (fire-and-forget, nie blokuje odpowiedzi;
  błędy tylko console.error).
- app/api/podrecznik/szukaj/route.ts: GET ?q=&subject=&limit= →
  { intent, results[], compare?, latencyMs }. Walidacja zod, limit ≤ 8, q ≤ 120 znaków,
  401 bez sesji, 403 bez dostępu do przedmiotu. Nagłówek Server-Timing: auth, scope, rpc.
- app/api/podrecznik/klik/route.ts: POST {logId, slug} → update search_log.clicked_slug.

Testy: searchCore z mockiem klienta (kolejność wywołań, compare, brak wyników → intent zachowany);
route: 401/403/400.
Pomiar na stagingu: skrypt scripts/podrecznik/bench-search.ts – 100 zapytań z golden setu,
p50/p95 z Server-Timing. Cel p95 ≤ 150 ms (serwer). Wynik w PR.
Kryteria: testy zielone; p95 w PR; top-1 na golden secie ≥ 90% (skrypt
scripts/podrecznik-search.spec.ts, uruchamiany ręcznie na stagingu).
```

## E1.6 · UI wersji 1: szukaj, karta, porównanie, brak

```
Makiety: PDF „Podręcznik Kurs na LDEK”, makiety M01–M06, M17; prototyp na kanwie (plansza Chirurgia).
Kolory i typografia: tokeny z rebrandu (te same co w atlasie haseł).

Trasy:
- app/(dashboard)/przedmioty/[subjectId]/podrecznik/page.tsx – start: duże pole szukania,
  5 gotowych zapytań (z najczęstszych haseł przedmiotu: is_frequent desc, cem_hits desc),
  „Kontynuuj czytanie” (ukryte, dopóki nie ma rozdziałów), „Twoje słabe miejsca” (3 hasła z najniższym
  mastery_score, exposures ≥ 2), „Najczęściej na egzaminie” (top 4 cem_hits).
- .../podrecznik/szukaj/page.tsx?q= – karta odpowiedzi albo porównanie albo „brak”; linkowalna.
Komponenty (features/podrecznik/components):
- SearchBox (client): debounce 120 ms, AbortController, ↑↓ Enter Esc, Ctrl/Cmd+K focus,
  lista podpowiedzi z typem (Hasło, Porównanie, Kalkulator, Sekcja, Rozdział, Pytania), „Wykryto porównanie”.
- AnswerCard (RSC): chip rodzaju, chip wagi („Na egzaminie: wysoko · ×n” z cem_hits), oneLiner w zielonym polu,
  punkty, łańcuch (chips ze strzałkami), SimplerToggle (client) gdy simpler ≠ null,
  „Sprawdź się” z checkQuestionId: osadzone pytanie z bazy (reużyj komponentów opcji z features/session,
  przez features/shared – jeśli trzeba, przenieś je do shared), odpowiedź zapisuje learning_events
  event_type 'podrecznik_check' (payload: concept_id, question_id, correct),
  przyciski: „N pytań z tematu” (link /sesja/new?pytania=… – istniejący startSession), „N karty do powtórek”,
  „Czytaj w rozdziale” (ukryte, dopóki section_anchor = null), panel Powiązane, Źródło + wersja, „Zgłoś błąd”.
- CompareTable (RSC): tabela diff z flagą „pytają o to”, filtr Wszystkie/Pytają/Reszta (client), oneLiner
  porównania = pierwsze zdania oneLinerów obu haseł.
- NoResult: komunikat + najbliższe hasła z trigramu (podrecznik_search z q skróconym do pierwszego tokenu).
- ContentReportDialog (client): kategorie z content_reports, insert przez Server Action (RLS own).
Hub: sekcja 'podrecznik' w features/subject-hub/lib/visibleHubSections.ts (dodaj do SUBJECT_SECTIONS
w features/shared/lib/subjectPaths.ts) widoczna, gdy hub.entries > 0 ORAZ flaga podrecznik-v1
dla użytkownika (experimentBucket z features/session/server/resolveLearningExperiment.ts,
rollout_percent z learning_experiment_configs, admini zawsze).
Paleta Ctrl+K w dashboardzie: wyniki podręcznika przez /api/podrecznik/szukaj (zostaw searchPaletteEntries
jako fallback, jeśli flaga wyłączona).

Kryteria akceptacji:
- Playwright (desktop + mobile): wpisanie „ianb”, „artykaina czy lidokaina”, literówki „lidokajna”,
  „xyz123” → właściwy ekran; axe bez błędów krytycznych,
- JS strony karty ≤ 90 kB gzip (next build output w PR),
- copy w messages/pl.json, zero tekstu na sztywno.
```

## E1.7 · Testy, pomiar, rollout 10%

```
1. Playwright: e2e/podrecznik.spec.ts (desktop, mobile) – scenariusze z E1.6 + Ctrl+K + „Zgłoś błąd”.
2. Lighthouse CI dla /podrecznik/szukaj?q=ianb (mobile): LCP ≤ 1,5 s, CLS ≤ 0,05.
3. Panel admina (prosty, RSC): /admin/podrecznik/wyszukiwanie – p50/p95 latency_ms z search_log
   (7 dni), odsetek result_count=0, top 50 z podrecznik_search_misses z akcją „Dodaj alias”
   (generuje patch do content/…/hasla/<slug>.md jako PR-ready diff do skopiowania; NIE zapisuje do bazy).
4. Rollout: learning_experiment_configs 'podrecznik-v1' rollout_percent 10, active true (SQL w PR,
   uruchamia Miłosz). Guardraile z kolumny guardrails sprawdzane w panelu: p95 > 150 ms,
   puste > 8%, 5xx > 1% → czerwony baner.
Kryteria: e2e zielone w CI; panel pokazuje dane ze stagingu.
```
