# Prompty do Cursora: etapy E2, E3 i E4

Wspólne zasady jak w `02-PROMPTY-CURSOR-E0-E1.md`. Kontrakt formatu: `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (skopiuj z paczki `01-KONTRAKT-ZENIT-MD-v2.md` w E2.1).

---

## E2.1 · Renderer ZENIT-MD v2 (dyrektywy)

```
Cel: jeden renderer dla czytnika, PDF i walidatora.
1. Skopiuj kontrakt do docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md.
2. npm i remark-directive. W features/shared/zenit/renderPipeline.ts dodaj remark-directive przed remarkZenit
   tylko dla format 'zenit-md-2' (notatki v1 bez zmian; test regresji na fixture W03).
3. features/shared/zenit/directives/*.ts – po jednym pliku na dyrektywę z §4.2 kontraktu.
   Każda zamienia węzeł na element hast z data-* (np. <zenit-rycina data-id>), które mapuje
   features/podrecznik/components/ChapterMarkdown.tsx na komponenty React.
   Sekcja: ::::sekcja{#a waga strony hasla} → <section id=a data-weight data-pages data-entries>.
   Inline :h[]{slug} → link do hasła; :lek[]{id} → link do karty leku; :przypis[]{url dostep}.
4. Rozszerz remarkZenit o callout [!LANCUCH] z listą numerowaną → data-steps (dla ChainStepper).
5. Słownik zakazany: scripts/podrecznik/lib/forbidden.ts (KONTRAKT §9) – eksportowany też do walidatora.
Testy: features/shared/zenit/directives.spec.ts – fixture CHS-03 (KONTRAKT §12) daje oczekiwane drzewo
(snapshot), każda dyrektywa ma test błędnych atrybutów (rzuca ZenitDirectiveError z kodem z §8).
Kryteria: notatki farmakologii renderują się identycznie (snapshot przed/po).
```

## E2.2 · Kompilator `part*.mjs` → ZENIT-MD v2

```
scripts/podrecznik/compile-chapters.ts (+ lib/compile/*.ts, każdy ≤ 150 linii):
CLI: npm run podrecznik:compile -- --subject chirurgia --topic CHS-03 [--force] [--dry-run]
1. Mapa temat → bloki wykładów: content/<przedmiot>/wyklad/MAP.json
   ({"CHS-03": ["C2#A", "C2#B"], …}). Wygeneruj ją skryptem z SPEC.md przedmiotów
   (sekcja mapowania temat ↔ rozdział) i daj do ręcznej korekty; brak tematu → błąd.
2. Dla każdego bloku: sekcja ::::sekcja{#slug(title)} + H2 + mapowanie typów slajdów wg KONTRAKT §13.
   Notatki slajdów wklejaj jako akapity z markerem <!-- NOTATKA --> (redakcja je przerabia).
3. Ryciny: każda rycina slajdu → wpis w content/ryciny/<przedmiot>/<id>.json z licencją wg podpisu
   (caption zawiera nazwisko z listy podręczników → 'unlicensed' + zastepcza z bullets;
    „schemat własny” → 'own'; CC BY/Wikimedia → 'cc_by'). Lista nazw podręczników w lib/bookNames.ts
   (Neville, Rahnama, Górska, Arabska, McDonald, Hupp, Majewski, Jańczuk, Karłowska, Proffit, Rosenstiel,
    Lindhe, Cohen, Okeson, Zarb, Sturdevant, Olczak-Kowalczyk, Netter).
   Schematy natywne (lancuch, schemat, algorytm, kroki, osCzasu, skala, przekroj, cykl, macierz) → SVG
   generowany z danych slajdu (lib/compile/svg/*.ts, paleta marki), licencja 'own'.
4. Algorytmy → content/<przedmiot>/algorytmy/<id>.json.
5. Esencja: kandydaci z slajdów 'podsumowanie' (maks. 8) + komentarz <!-- WYBIERZ 4–8 -->.
6. Wagi sekcji: z liczby pytań CEM powiązanych z hasłami sekcji (SELECT na concepts/question_concepts;
   questions tylko SELECT): ≥ 6 → 3, 2–5 → 2, inaczej 1.
7. Pytania: pretest 2, po 1 na sekcję, zamykające 3–5 – wybór z question_concepts hasła sekcji
   (preferuj source_exam CEM, unikaj pytań z ok. 40 spornych – lista w content/_sporne.json).
8. Frontmatter wg §2, source_hash = sha256 bloków.
Testy: fixture partAB.mjs → oczekiwany MD (snapshot); każdy typ slajdu z §13 ma test.
Kryteria: kompilacja CHS-03 z prawdziwych plików daje plik, który przechodzi walidator
z błędami WYŁĄCZNIE typu <!-- NOTATKA --> (do redakcji) i E-FIG-LICENSE (ryciny).
```

## E2.3 · Walidator, solver, import i publikacja rozdziałów

```
1. scripts/podrecznik/check-chapters.ts: wszystkie reguły z KONTRAKT §8 (kody E-*, W-*),
   wyjście czytelne + --json. npm run podrecznik:check [-- --subject x --topic y].
   Porównanie kotwic: z bazy (chapter_sections aktywne) albo git show HEAD:<plik>.
2. scripts/podrecznik/solver.ts: bramka G-SOLVER. Bierze 20 pytań tematu NIE osadzonych w rozdziale
   (SELECT), wywołuje model (ANTHROPIC_API_KEY z env; model w env PODRECZNIK_SOLVER_MODEL) z wyłącznie
   tekstem rozdziału jako kontekstem i promptem „odpowiadaj tylko na podstawie tekstu; brak → X”.
   Zapis: content/<przedmiot>/podrecznik/.solver/<TEMAT>.json {score, missed:[{questionId, why}]}.
   Score trafia do frontmatteru? NIE – do payloadu importu (solver_score).
3. scripts/podrecznik/import-chapters.ts: buduje payload wg KONTRAKT §10 (toc, sekcje z hashami,
   reading_seconds = słowa/200*60, entry_homes, anchor_redirects), wywołuje chapters_import_apply,
   --dry-run (domyślnie staging, --prod jawnie). Odmowa importu przy jakimkolwiek E-*.
   Status published dopuszczalny tylko gdy: recenzja expert ALBO (recenzja auto I solver ≥ 0,85).
4. scripts/podrecznik/import-figures.ts: content/ryciny → bucket storage 'podrecznik-ryciny'
   (utwórz w migracji storage albo przez dashboard – opisz w PR) + upsert do figures.
   Znak wodny: scripts/ryciny/watermark.ts (sharp, prawy dolny róg, „© Kurs na LDEK”, 35%).
5. scripts/podrecznik/publish-chapters.ts: zmiana statusu + POST na /api/admin/revalidate
   (Route Handler z sekretem REVALIDATE_SECRET) → revalidateTag(`chapter:${id}`, "max").
6. package.json: podrecznik:compile, :check, :solver, :import, :figures, :publish.
Kryteria: fixture CHS-03 przechodzi cały łańcuch na stagingu; testy walidatora dla każdego kodu.
```

## E2.4 · Czytnik rozdziału

```
Makiety M08–M10, M23, M26. Trasa: app/(dashboard)/przedmioty/[subjectId]/podrecznik/[topicId]/page.tsx.
Server:
- features/podrecznik/server/loadChapter.ts: notes kind='chapter', status='published', topic_id; md +
  sekcje (chapter_sections aktywne) w unstable_cache z tagiem `chapter:${id}` i kluczem content_hash.
  Przekierowania: ?s=<stara> → chapter_anchor_redirects → redirect na #nowa.
- loadChapterPersonal.ts (poza cache, w <Suspense>): note_progress, user_section_mastery,
  user_highlights.
Komponenty:
- ChapterReader (RSC): nagłówek, DepthSlider (client; Esencja/Rozdział/Pogłębienie, zapis depth_pref),
  spis z kropkami opanowania (kolor: szary 0, czerwony < 50%, złoty < 70%, zielony ≥ 70%),
  ChapterMarkdown, panel boczny (hasło, zakreślenia).
- SectionProgress (client): IntersectionObserver → saveSectionProgress (Server Action do note_progress,
  istniejący wzorzec features/notes/server/saveNoteProgress.ts).
- TermPopover (client): najechanie → mini-karta (fetch /api/podrecznik/haslo?slug, cache w pamięci),
  klik → panel boczny. Leki: karta z features/atlas (przez shared).
- InlineQuestion (client): ::pytanie; rola pretest zapisuje learning_events 'chapter_pretest'
  (nie aktualizuje opanowania), sekcja/zamykający – normalna odpowiedź przez istniejący zapis odpowiedzi
  sesji (sesja session_kind 'catalog' z topic_id; jeśli wymaga to zmian w features/session, zrób to
  przez features/shared i opisz w PR) + FSRS.
- ClosingTest: 3–5 pytań → closing_score, closing_at w note_progress, ekran wyniku (M16).
- FocusMode (client): ukrywa sidebar i panele, Esc wychodzi.
Tryb ciemny: tokeny z rebrandu (już w aplikacji).
Kryteria: LCP ≤ 1,5 s (mobile) na rozdziale 8 tys. słów; JS ≤ 90 kB gzip; Playwright scenariusze
głębokości, pretestu, postępu, trybu skupienia; axe bez błędów krytycznych.
```

## E2.5 · Rycina warstwowa i łańcuch

```
Makiety M11, M12. features/podrecznik/components/LayeredFigure/*:
- obraz <img> (WebP/AVIF z storage, srcset 1×/2×), warstwa pinezek i etykiet jako absolutnie
  pozycjonowane elementy (współrzędne 0–1 z figures.pins), nakładki SVG (overlays) przełączane pillami,
- tryby: podpisy | odkrywaj (klik → nazwa + opis + link do hasła) | test („Wskaż: X”, wynik, pomyłki →
  learning_events 'figure_quiz' z listą pinezek),
- dostępność: każda pinezka to button z aria-label, tryb test ma alternatywę listy (select),
- placeholder „zastępcza” dla rycin bez licencji: ramka z opisem tekstowym.
ChainStepper: [!LANCUCH] z listą → kroki z przyciskami Wstecz/Dalej, „Pokaż wszystko”.
Kryteria: Playwright: test ryciny 7/7, przełączanie nakładek; snapshot wizualny desktop/mobile.
```

## E2.6 · Mapa stomatologii i spis części

```
Makiety M07, M08.
- /podrecznik (globalnie, poza przedmiotem): app/(dashboard)/podrecznik/page.tsx – 10 części (stała
  konfiguracja wag LDEK w features/podrecznik/lib/ldekWeights.ts: zachowawcza+endo 46, dziecięca 29,
  chirurgia 25, protetyka 25, perio+błona 20, orto 20, ratunkowa 10, bioetyka 10, zdrowie publiczne 8,
  orzecznictwo 7; źródło Dz.U. 2021 poz. 828), liczba rozdziałów, opanowanie (średnia mastery haseł
  przedmiotu), rekomendacja = argmax(waga × (1 − opanowanie)).
- Spis części: rozdziały z kropkami wagi (z wag sekcji), pasek złożony z sekcji (user_section_mastery),
  filtry Wszystkie / Najczęściej na egzaminie / Moje słabe.
Kryteria: dane z jednej rundy zapytań (≤ 3 RPC), cache części treściowej, personalizacja w Suspense.
```

## E2.7 · Zgłoszenia i panel redakcji (kolejka, fabryka)

```
Makiety M28, M30.
- /admin/podrecznik/zgloszenia: content_reports open → podgląd akapitu (anchor + quote), akcje
  accepted/rejected/fixed z admin_response (service role, requireAdmin).
- /admin/podrecznik/rozdzialy: kanban statusów (szkic z kompilatora / redakcja / weryfikacja / solver /
  do akceptacji / opublikowane) – stan z plików content/ (manifest generowany przez podrecznik:check --json
  i commitowany jako content/_status.json) + z bazy; karta rozdziału: solver, licencje rycin, kotwice,
  zakazane słowa; „Pokaż różnice” = diff md z poprzednią opublikowaną wersją.
- Powiadomienie użytkownika o rozpatrzeniu zgłoszenia: reużyj mechanizmu error_reports
  (notification_read_at) albo dodaj analogiczną kolumnę w content_reports (osobna mini-migracja).
Kryteria: Miłosz akceptuje rozdział z panelu jednym kliknięciem (status published + revalidate).
```

---

## E3.1 · Link z wyjaśnienia UFO do sekcji

```
Makieta M20. features/shared/components/ufo/ExplanationView.tsx ma już UfoEntryChips
(QuestionEntriesProvider w app/(dashboard)/layout.tsx). Dodaj:
- server: features/podrecznik/server/loadQuestionSections.ts → RPC chapter_sections_for_questions
  dla pytań sesji (jedno wywołanie na sesję, w tym samym miejscu co loadQuestionEntries),
- UI: karta „Doczytaj w podręczniku: § N · tytuł · X min” z przyciskami „Otwórz §” i „Dodaj do planu
  na jutro” (zapis do learning_events 'plan_add_section').
Kryteria: pytanie bez rozdziału nie pokazuje karty; e2e: błędna odpowiedź → karta → przejście do #kotwicy.
```

## E3.2 · Plan dnia z czytaniem i słabe miejsca

```
Makieta M21. features/session/lib/dailyPlan.ts (buildDailyPlan, DailyPlanRationale):
- nowy typ pozycji 'read_section' {noteId, anchor, title, minutes, reason},
- reguła: sekcje z user_section_mastery < 0,5 i exposures ≥ 2, priorytet = waga LDEK części × (1 − mastery)
  × waga sekcji; Esencja zamiast pełnej sekcji, gdy mastery ≥ 0,6; maks. 2 sekcje dziennie,
- pozycje z 'plan_add_section' mają pierwszeństwo,
- testy w dailyPlan.spec.ts (nowe przypadki, stare bez zmian).
Słabe miejsca w marginesie czytnika (M10): znacznik przy akapicie sekcji z mastery < 0,5.
Eksperyment: daily_plan_experiment_variant już istnieje – nowa reguła tylko dla 'treatment'.
```

## E3.3 · Zakreślenia, notatki, fiszki własne, udostępnianie

```
Makieta M18. Migracja scripts/2027-01-xx-podrecznik-fiszki-wlasne.sql (+down) z paczki.
- HighlightLayer (client): zaznaczenie w sekcji → pasek akcji (Zakreśl, Fiszka, Notatka, Udostępnij §, Zgłoś).
  Offsety liczone względem tekstu sekcji (data-section), zapis user_highlights (RLS own, klient
  przeglądarkowy Supabase – polityki istnieją).
- Fiszka: Server Action tworzy flashcards {id: 'u-' + uuid bez myślników (małe litery), owner_id,
  card_type 'wlasna', subject_id, block_code = topic_id rozdziału, front = pierwsze zdanie zaznaczenia
  z luką na najdłuższym terminie z bazy haseł, back = [cytat], keywords = [termin]}, source_* .
  WAŻNE: wszystkie istniejące zapytania o fiszki treściowe (features/flashcards/**, subject-hub stats,
  karty w atlasie) dostają .is('owner_id', null); fiszki własne pokazuj w sesji kart użytkownika obok
  treściowych. Test regresji liczników kart.
- Udostępnij §: link /p/<noteSlug>#<anchor>; trasa publiczna app/p/[slug]/page.tsx renderuje podgląd
  akapitu (pierwsze 600 znaków sekcji + rycina) bez logowania, reszta za logowaniem; noindex.
Kryteria: RLS – użytkownik B nie widzi zakreśleń A (test na stagingu); liczniki kart treściowych bez zmian.
```

## E3.4 · Algorytmy i kalkulatory

```
Makiety M13, M14.
- AlgorithmTree (client): drzewo z JSON (q / opts / a), ścieżka wyboru, widok całości (SVG), zapis
  learning_events 'algorithm_path'.
- features/podrecznik/widgets/registry.ts: typ → komponent + walidacja presetu (zod).
  Pierwszy widget: 'dawka-max' – dane w content/_leki/dawki.json {lek, stezenie_proc, ml_ampulki,
  mg_kg, max_mg, min_wiek_lat, zrodlo_chpl, data_weryfikacji}. Obliczenia w lib (czyste, spec),
  zaokrąglenie w dół do 0,5 ampułki, ostrzeżenia (wiek, limit).
  Dane wypełnia redakcja z ChPL; bez data_weryfikacji widget pokazuje „dane w weryfikacji” i nie liczy.
- Ćwiczenia rachunkowe: 5 zadań generowanych z tych samych danych (losowa masa i lek).
Kryteria: spec obliczeń na 10 przypadkach brzegowych; e2e algorytmu.
```

## E3.5 · Etykieciarka i dziennik zmian

```
Makiety M29, M25 (część „Co się zmieniło”).
- /admin/podrecznik/ryciny/[id]: podgląd obrazu z pinezkami (przeciąganie, edycja etykiet, hasło),
  zapis do content/ryciny/<przedmiot>/<id>.json przez wygenerowanie patcha do pobrania (repo jest źródłem
  prawdy) ALBO bezpośrednio do figures na stagingu z eksportem JSON – wybierz pierwsze, opisz w PR.
  Pinezki startowe: plik <id>.pins.json przygotowany przez Claude (poza aplikacją).
- Dziennik zmian: przy imporcie rozdziału zapisuj do content/<przedmiot>/podrecznik/CHANGELOG.json
  (wersja, data, sekcje zmienione wg content_hash, opis z commitu). Czytnik pokazuje „Co się zmieniło
  od Twojej ostatniej wizyty” na podstawie note_progress.updated_at.
```

## E3.6 · Pomiar efektu

```
learning_experiment_configs 'podrecznik-v1' (z migracji). Bucket z resolveLearningExperiment.
Metryka główna: trafność na pierwszym podejściu do pytań powiązanych z hasłami, które użytkownik
przeczytał (sekcja w read_sections) vs grupa kontrolna bez dostępu do czytnika, okno 14 dni.
Skrypt scripts/evaluate-learning-experiment.mjs: dodaj tryb --experiment podrecznik-v1.
Guardraile: p95 wyszukiwania, puste wyniki, 5xx (panel z E1.7).
```

---

## E4.1 · Wektory (pgvector) i ścieżka awaryjna wyszukiwania

```
Migracja scripts/2026-12-xx-podrecznik-embeddings.sql (+down) z paczki (CREATE EXTENSION vector).
- scripts/podrecznik/embed.ts: dla haseł (summary + oneLiner + points) i sekcji (tekst sekcji pocięty
  na kawałki ≤ 1 200 znaków) liczy wektory dostawcą z env (EMBEDDINGS_PROVIDER=cohere,
  model embed-multilingual-v3.0, 1024 wymiary) tylko dla zmienionych content_hash.
- searchCore: gdy etapy leksykalne dadzą < 2 wyniki, osobny budżet 400 ms na embedding zapytania +
  podrecznik_semantic; UI pokazuje „szukam szerzej…” (loader) i oznacza takie wyniki.
Kryteria: golden set top-3 ≥ 95% z fallbackiem; p95 ścieżki leksykalnej bez zmian.
```

## E4.2 · Zapytaj podręcznik

```
Makieta M19. app/api/podrecznik/zapytaj/route.ts (POST, streaming):
1. pobierz do 8 fragmentów: podrecznik_search + podrecznik_semantic (sekcje i hasła),
2. model (ANTHROPIC_API_KEY, PODRECZNIK_ASK_MODEL) z system promptem: odpowiadaj wyłącznie z
   fragmentów, każde zdanie kończ przypisem [n], brak podstaw → zwróć dokładnie BRAK,
3. walidacja odpowiedzi po stronie serwera: każde zdanie ma [n] wskazujące istniejący fragment;
   inaczej odpowiedź odrzucona i zwrócone BRAK,
4. BRAK → komunikat „Nie ma tego w podręczniku” + zapis search_log surface 'zapytaj',
5. limit: 30 pytań dziennie na użytkownika (licznik w search_log), stop przy 429 od dostawcy.
Bramka przed włączeniem: scripts/podrecznik/ask-eval.ts – 200 pytań kontrolnych (150 z treści,
50 spoza), wymagane: trafność przypisów ≥ 95%, odmowa spoza treści ≥ 95%. Raport w PR.
```

## E4.3 · Audio Esencji

```
Makieta M24. scripts/podrecznik/tts.ts: essence_md (bez znaczników) → mp3 w storage
'podrecznik-audio/<noteId>/<content_hash>.mp3'; dostawca z env (TTS_PROVIDER; rekomendacja: Azure Neural
pl-PL, alternatywa ElevenLabs – decyzja Miłosza po odsłuchu 3 próbek). Na końcu nagrania jedno pytanie
z rola zamykajacy (tekst pytania, bez odpowiedzi).
UI: AudioPlayer (client) – prędkość 0,75–2×, ±15 s, kolejka (Esencje słabych sekcji), Media Session API.
```

## E4.4 · Offline (PWA)

```
Makieta M25. Service Worker (next-pwa nie – ręcznie, app/sw.ts budowany osobno albo Serwist; sprawdź
zgodność z Next 16.4.5 w docs w node_modules). Cache: rozdziały pobrane przez użytkownika (md + ryciny +
pytania osadzone), IndexedDB na odpowiedzi offline, synchronizacja po powrocie sieci (kolejka z
idempotentnym kluczem). Zarządzanie pobranymi w ustawieniach (rozmiar, usuń).
Kryteria: tryb samolotowy → otwarcie pobranego rozdziału, odpowiedź na pytanie, po powrocie sieci
odpowiedź zapisana raz.
```

## E4.5 · Test diagnostyczny i ścieżka

```
Makieta M22. 40 pytań proporcjonalnie do wag LDEK (ldekWeights.ts), wyłącznie CEM, bez pytań spornych.
Wynik per część → ścieżka: kolejność części i rozdziałów wg waga × luka, szacowany czas z reading_minutes.
Zapis wyniku w study_sessions (session_kind 'exam') + ścieżka w learning_events 'diagnostic_path'.
Ponowny test co 30 dni (przypomnienie na pulpicie).
```

## E4.6 · Mobile

```
Makieta M27. Przegląd wszystkich ekranów podręcznika na 390 px: dolna nawigacja, karta hasła jako
bottom sheet, rycina na pełną szerokość, test ryciny dotykiem, pasek akcji zaznaczenia nad klawiaturą.
Playwright mobile dla wszystkich scenariuszy E1–E4.
```
