# 03 — Unifikacja warstwy wyjaśnień + szablony „zawiera / pomija”

Prompty do Cursora, wklejane po kolei. Każdy krok = jeden PR. Kontekst kodu
sprawdzony na `main` (commit `60c86ad`, 27.09): `FeedbackPanel.tsx` 502 linie,
`StatementSetFeedback.tsx` 248, `explanationBlocks.ts` 569, `CatalogView.tsx` 816,
`AdminStructuredExplanationFields.tsx` 501 — wszystkie łamią limit 150 linii.
Stan bazy (prod, 06.10): bloki ma 67 / 18 856 pytań, wszystkie v2 `writer/draft`,
17 z komentarzami „Usuń/dodaj”, 0 `statement_set` (funkcje `statement_set` są
tylko na `ufo-staging`).

Kolejność: **U0 → U1 → U2 → U3 → U4 → U5 → U6 → U7**. U4 ma „szybką łatkę”,
która może iść od razu po U0, jeśli chcesz pozbyć się „Usuń” z ekranu jeszcze
dziś (sekcja U4, punkt 1).

Po każdym kroku wklej **Krok kontrolny** z `PROTOKOL-UFO.md` (diff --stat,
`npm test`, migracje, scheduler.spec bez zmian).

---

## U0 — otwarcie (wklej raz)

```
Unifikujemy warstwę wyjaśnień do standardu UFO 3.0. Zanim cokolwiek zrobisz:

1. Dodaj do repo i zacommituj (osobny commit „docs: UFO 3.0”):
   - docs/UFO-3.0.md            ← plik 02-STANDARD-UFO-3.0.md, który wkleję
   - docs/UFO-3.0-UNIFIKACJA.md ← ten plik
   - docs/ufo3-fixtures/poprawki-chs-ufo3.full.jsonl   ← wkleję
   - docs/ufo3-fixtures/poprawki-chs-ufo3.apply.jsonl  ← wkleję
   - docs/ufo3-fixtures/v2-z-prod.jsonl                ← wkleję
   Fixture'y są wspólne dla Pythona (fabryka), Zod i SQL — te same przypadki,
   te same werdykty.
2. Przeczytaj docs/UFO-3.0.md w całości, potem docs/PROTOKOL-UFO.md (decyzje
   D1–D14 dalej obowiązują, chyba że UFO-3.0 mówi inaczej — wtedy wygrywa 3.0).

Zasady na całą unifikację:
- Jeden krok = jeden PR, atomowe commity, feature-folder
  (features/{feature}/components|server|hooks|lib|api), zero importów między
  feature'ami poza features/shared/.
- Max 150 linii: każdy plik nowy i każdy plik, który ten krok rozbija. Plik
  legacy dotknięty tylko punktowo może zostać dłuższy do kroku, który go
  rozbija (U2: explanationBlocks.ts, U3: FeedbackPanel, CatalogView,
  SummaryAnswerStrip, U6: AdminStructuredExplanationFields).
- Nie zmieniasz questions.id, options, correct_option_id, FSRS, mastery,
  readiness, leech, confidenceToRating.
- Kontrakt v2 musi dalej przechodzić walidację i renderować się bajt w bajt jak
  dziś (dowód: md5(explanation) dla 67 pytań z blokami przed/po).
- Migracje: para up/down, apply_migration, najpierw branch ufo-staging, prod
  dopiero po moim OK.
- Lucide z strokeWidth={1.5}, zero emoji, tokeny kolorów z tailwind.config.ts /
  globals.css, teksty tylko przez messages/pl.json.

Potwierdź jednym akapitem, co zrozumiałeś, i czekaj na U1.
```

---

## U1 — kontrakt v3 w bazie

```
Zadanie: baza przyjmuje i renderuje bloki UFO 3.0. Zero zmian w UI.

0. Sprawdź na prod, czy explanation_blocks_valid zna questionType
   'statement_set' (pg_get_functiondef). Na prod NIE zna — najpierw wgraj
   scripts/20260909033000_ufo_statement_set.sql jako migrację (to, co jest już
   na ufo-staging). Pokaż diff definicji funkcji staging vs prod po wgraniu
   na prod (muszą być identyczne).

1. Migracja YYYYMMDDHHMMSS_ufo3_contract (up/down):
   a) explanation_blocks_valid: gałąź dla version = 3 zgodnie z docs/UFO-3.0.md
      sekcja 4 — oba typy, pola obowiązkowe, pivot ({option, criterion} dla SBA,
      {statement, criterion} dla statement_set), statements[].label (1–60),
      correction obowiązkowe ⇔ isTrue = false, distractors dla WSZYSTKICH opcji
      poza kluczem (SBA), brak distractors w statement_set, optionStatements
      zgodne z kluczem (zestaw klucza = prawdziwe), zestawy unikalne,
      statements 2–12 (nie 8 — pytania CEM mają do 12; podnieś też limit w gałęzi
      v2 statement_set z 20260909033000_ufo_statement_set.sql, bo dziś odrzuca
      9+), contrast 2–5 × 2–3, correct_option_id ∈ options, opcja zestawu nie wskazuje
      nieistniejącego stwierdzenia. Reguły treści T1–T9 na każdym stringu wg
      tabeli w docs/UFO-3.0.md sekcja 4 — w PG `\b` to backspace, granice słów
      tylko `\m` / `\M` / `\y` (sekcja 4.1). Gałąź version = 2 BEZ ZMIAN.
   b) render_explanation_blocks: dla version = 3 szablon z sekcji 5.5
      (Zasada na górze, „Co łatwo pomylić”, „Pozostałe odpowiedzi” z pivot
      pierwszym; dla statement_set werdykty `**n) label — prawda|fałsz.**
      rationale [correction]` i skróty opcji „Zawiera fałsz: … Pomija: …” —
      pozycje „n) label” łączone „; ”). Dla version = 2 render bez zmian.
   c) ufo_coverage: kolumna v3 (liczba pytań z explanation_blocks->>'version' = '3').

2. Testy SQL: scripts/tests/ufo3_valid.sql — każda linia z
   docs/ufo3-fixtures/poprawki-chs-ufo3.full.jsonl → true; wersja z
   v2-z-prod.jsonl z wymuszonym version=3 i questionType=single_best_answer →
   false (brak pivot / T4 / T6). Plus 10 przypadków ręcznych: brak label,
   correction przy prawdziwym, optionStatements niezgodne z tekstem opcji,
   pivot na kluczu, pivot na nieistniejącej opcji, „byłeś” w trap, „w tym
   podziale” w rationale, „Usuń 2)” w distractors, contrast 1 × 3, prosty
   cudzysłów. Oczekiwany wynik przy każdym.
   scripts/tests/ufo3_render.sql — dla 3 fixture'ów oczekiwany tekst 1:1
   (zapisz w docs/ufo3-fixtures/render/*.md i porównuj).

3. Dowód niezmienności v2: SELECT id, md5(render_explanation_blocks(
   explanation_blocks, options, correct_option_id)) dla 67 pytań z blokami,
   przed i po migracji — identyczne.

4. Wsad próbny na ufo-staging: node scripts/apply-blocks.mjs
   docs/ufo3-fixtures/poprawki-chs-ufo3.apply.jsonl --source writer
   (dry-run, potem --apply). SELECT left(explanation, 400) dla trzech id.

W PR: definicje funkcji, wyniki testów, dowód md5, raport apply.
```

---

## U2 — kontrakt v3 w TypeScript (rozbicie explanationBlocks.ts)

```
Zadanie: Zod = lustro SQL z U1. Przy okazji rozbijasz
features/shared/lib/explanationBlocks.ts (569 linii) na moduły ≤ 150 linii.

1. Nowy folder features/shared/lib/ufo/:
   - limits.ts       — EXPLANATION_BLOCKS_LIMITS (v2) + UFO3_LIMITS (docs/UFO-3.0.md sekcja 4);
                       statements: 12 w OBU (dziś v2 ma 8 — explanationBlocks.ts:20)
   - textRules.ts    — T1–T9 jako tablica { code, test(text) }, eksport
                       ufoTextIssues(text, where): string[]. KAŻDY regex z flagą u
                       i \p{L} zamiast \w/\b (JS \w jest ASCII: /\w+łeś\b/ NIE łapie
                       „miałeś”). Test: przypadki z testy/test_negatywy.py fabryki.
   - schemaV2.ts     — dzisiejsze schematy SBA i statement_set, bez zmian w zachowaniu
   - schemaV3.ts     — v3 obu typów + superRefine: pivot, label, correction,
                       optionStatements vs tekst opcji (parseOptionSet: „2, 4 i 5”,
                       „tylko 1”, „wszystkie wymienione”), unikalność zestawów
   - guards.ts       — isSbaBlocks, isStatementSetBlocks, isUfoV3, blocksVersion
   - contrast.ts     — contrastToMarkdown + contrastToCards (na < 640 px)
   - normalize.ts    — normalizeExplanationBlocks (v2 | v3 | null, warn zamiast wyjątku)
   - index.ts        — publiczne API
   explanationBlocks.ts zostaje jako cienki re-export (import paths w 20+ plikach
   się nie zmieniają) z komentarzem @deprecated.

2. Typy: ExplanationBlocksV3Sba, ExplanationBlocksV3StatementSet, unia
   ExplanationBlocks = V2 | V3.

3. Testy parity: features/shared/lib/ufo/schemaV3.spec.ts czyta
   docs/ufo3-fixtures/*.jsonl — te same werdykty co scripts/tests/ufo3_valid.sql
   i co fabryka (python ufo3_contract.py). Jedna tabela przypadków, trzy
   implementacje, zero rozjazdów.

4. explanationBlocks.spec.ts, statementSet.spec.ts, statementSetFlow.spec.ts
   przechodzą bez zmian treści.

W PR: drzewo plików z liczbą linii, wynik testów.
```

---

## U3 — jeden komponent wyjaśnienia: `ExplanationView`

```
Zadanie: jedno źródło UI wyjaśnień dla sesji, podsumowania, katalogu i podglądu
admina. Dziś podsumowanie (SummaryAnswerStrip.tsx:113-121) renderuje tekst
z bazy przez markdownBlock bez klasy — stąd szary 15 px, uppercase
„WYJAŚNIENIE”, kursywa i Zasada na dole. Ma wyglądać i działać jak w sesji.

1. features/shared/components/ufo/ (każdy plik ≤ 150 linii):
   - ExplanationView.tsx     — kompozycja slotów w stałej kolejności z
                               docs/UFO-3.0.md sekcja 5.1; props: blocks,
                               options (w kolejności ekranowej), correctOptionId,
                               selectedOptionId, isCorrect, confidence, mode
                               ('session' | 'summary' | 'catalog' | 'admin'),
                               onExpand?
   - UfoPrinciple.tsx        — Zasada (serif, jedyny złoty element)
   - UfoYourChoice.tsx       — SBA: pigułka z literą ekranową + tekst opcji +
                               distractors[selected]; statement_set: StatementSetDiff
   - UfoReason.tsx           — correctReason
   - UfoStatementVerdicts.tsx— lista werdyktów z label, rationale, correction
   - UfoTrap.tsx             — „Co łatwo pomylić”, złota kreska 2 px
   - UfoContrast.tsx         — tabela ≥ 640 px, karty < 640 px (contrastToCards)
   - UfoRemaining.tsx        — <details>, pivot pierwszy, dalej kolejność ekranowa
   - UfoLegacyProse.tsx      — pytania bez bloków: ta sama typografia co sloty
   - (typografia: features/shared/lib/ufo/typography.ts z kroku 01/K2 — jedna
                               stała UFO_PROSE; jeśli K2 jeszcze nie wszedł, utwórz
                               ją tam, nie w components/)
   - StatementSetDiff.tsx, StatementChips.tsx — patrz U4
2. Logika widoczności w features/shared/lib/ufo/visibility.ts:
   resolveUfoVisibility({ isCorrect, confidence, mode, variant }) → mapa slot →
   'open' | 'collapsed' | 'hidden'. Na razie odwzorowuje DZISIEJSZE zachowanie
   (warianty concise/standard/remedial z adaptiveFeedback.ts) + reguła
   „wszystko otwarte nad zwiniętym”. Macierz 3.0 (sekcja 5.2) wchodzi w kroku
   produktowym P2 za flagą — tu tylko przygotuj tabelę w teście.
   visibility.spec.ts: pełna tabela wynik × pewność × tryb.
3. FeedbackPanel.tsx → ≤ 150 linii: werdykt, linia statusu pewności, linia
   „Poprawna odpowiedź” TYLKO gdy trzon jest zwinięty (sessionQuestionCollapse),
   telemetria, potem <ExplanationView mode="session" />.
   StatementSetFeedback.tsx usuwasz — jego treść żyje w slotach.
4. Podsumowanie: sessionSummaryBuilder.ts dokłada explanationBlocks
   (z isExplanationHiddenForSubject jak dziś — dla ukrytych przedmiotów nic),
   summaryTypes.ts dostaje pole, SummaryAnswerStrip renderuje
   <ExplanationView mode="summary" confidence={a.confidence} />.
   Usuń uppercase/tracking-widest z etykiety.
5. Katalog (CatalogView.tsx): <ExplanationView mode="catalog" /> bez wyboru
   użytkownika (Twój wybór ukryty, Pozostałe zwinięte jak wszędzie). Przy okazji rozbij
   CatalogView na pliki ≤ 150 linii — bez zmiany zachowania.
6. Admin: podgląd w AdminStructuredExplanationFields → ExplanationView
   mode="admin" (zamiast samego RPC preview tekstu; RPC zostaje do porównania).

Testy: snapshot ExplanationView dla 3 fixture'ów × 4 tryby × {poprawnie,
błąd}. FeedbackPanel.spec.tsx przechodzi (popraw tylko selektory, jeśli
data-feedback-section się nie zmienił — nie zmieniaj ich).
Screenshoty: sesja i podsumowanie dla chs-10-014 (błąd) na 390 × 844, 820 × 1180
i 1440 × 900 — mają wyglądać identycznie poza szerokością.
```

---

## U4 — szablony „zawiera / pomija” i chipy zestawu

```
Zadanie: koniec „Usuń / Dodaj” w całej aplikacji.

1. SZYBKA ŁATKA (może iść osobnym PR od razu): 17 pytań na prod ma w
   distractors teksty „Usuń X; dodaj Y.” (SBA v2.2). Do czasu przepisania
   danych zamieniaj je przy renderze:
   features/shared/lib/ufo/legacyDistractorCopy.ts
     „Usuń A; dodaj B.” → „Zawiera fałsz: A. Pomija: B.”
     „Usuń A.”          → „Zawiera fałsz: A.”
     „Dodaj B.”         → „Pomija: B.”
   Tylko gdy tekst zaczyna się od /^(Usuń|Dodaj) \d+\)/. Test na wszystkich 17
   przypadkach (SELECT z prod, zapisz jako fixture). W „Twój wybór” ta sama
   funkcja. Gdy dane zostaną przepisane (strumień B fabryki), plik usuwasz.

2. features/shared/lib/ufo/copy.ts — szablony z docs/UFO-3.0.md sekcja 5.3,
   1:1 z fabryką (ufo3_templates.py). Funkcje: joinItems („; ”), setDiff,
   yourChoiceLines, optionSummary. Test copy.spec.ts = te same 4 przypadki co
   selftest w Pythonie (wkleję oczekiwane teksty) — identyczny wynik znak
   w znak, łącznie z „ — ” i „; ” między pozycjami.

3. messages/pl.json: dodaj klucze z sekcji 10 standardu, usuń
   feedbackRemoveFromSet, feedbackAddToSet, feedbackRemoveMark, feedbackAddMark,
   feedbackSetDiff (rg, żeby nic ich nie używało).

4. StatementChips.tsx — rząd chipów 1…n dla zestawu, do 12 (flex-wrap, gap 6 px —
   przy 9+ na 375 px łamie się do dwóch rzędów, tak ma być; rozmiar 32 px, obszar
   klikalny 44 px, tap = przewiń do werdyktu stwierdzenia, jak dziś
   scrollToStatement):
   - prawdziwe w zestawie: wypełnienie success/15, obramowanie success/40, ✓
   - fałszywe w zestawie: error/15, obramowanie error, numer przekreślony, ✕
   - prawdziwe pominięte: obramowanie success przerywane, bez wypełnienia
   - fałszywe poza zestawem: border-border, text-secondary
   Każdy chip ma aria-label z pełnym stanem („3 — uznane za prawdziwe, fałsz”).
   Kształt i ikona niosą stan, kolor jest dodatkiem (daltonizm).

5. StatementSetDiff.tsx — w „Twój wybór”: rząd chipów zestawu użytkownika +
   linie z yourChoiceLines (najpierw „Uznane za prawdziwe”, potem
   „Pominięte”). W „Pozostałych odpowiedziach” przy każdej opcji: pigułka
   z literą ekranową + tekst opcji + optionSummary.

6. Dla pytań SBA, których opcje są zestawami numerów (detekcja: wszystkie
   opcje przechodzą parseOptionSet i trzon ma stwierdzenia „n)”), a bloki to
   v2 z akapitami **n) … — prawda|fałsz.** — zbuduj w locie statement_set
   do UI (parser już jest: scripts/lib/parseStatementSetV1.ts — przenieś
   wspólną część do features/shared/lib/ufo/). Wtedy 17 pytań dostaje chipy
   jeszcze przed przepisaniem danych, a łatka z punktu 1 zostaje tylko jako
   fallback.

Screenshoty 390 px i 820 px: chs-11-027 z wyborem „2, 3 i 5” (fałsz w zestawie
+ pominięta prawda), chs-11-018 z wyborem „1, 2 i 5”.
```

---

## U5 — sloty, kolejność i statusy pewności

```
Zadanie: kolejność slotów 3.0 i uczciwe komunikaty pewności.

1. Kolejność w ExplanationView = docs/UFO-3.0.md 5.1: Zasada → Twój wybór →
   Wyjaśnienie → Co łatwo pomylić → Kontrast → Pozostałe odpowiedzi (zawsze
   ostatnie, zwinięte). Dziś Kontrast i Pułapka stoją POD zwiniętą listą —
   po zmianie żaden widoczny blok nie stoi pod zwiniętym.
2. Linie statusu pod werdyktem (5.4). Najpierw przeczytaj
   confidenceToRating (features/session/lib/memory/scheduler.ts:127) i wypisz
   w PR tabelę wynik × pewność → rating. Stan 06.10: błąd → Again, poprawnie +
   nie_wiedzialem → Hard, + troche → Good, + na_pewno → Easy. Komunikaty:
   - błąd + na_pewno → feedbackHypercorrection — zmień tekst w pl.json
     z „Błąd przy wysokiej pewności.” na „Błąd przy wysokiej pewności — to
     pytanie wróci wkrótce.” (Again — prawda)
   - poprawnie + nie_wiedzialem → feedbackLuckyGuess „Trafione bez pewności —
     pytanie wróci szybciej niż przy pewnej odpowiedzi.” (Hard < Easy — prawda)
   - poprawnie + troche → bez linii
   Test: tekst linii zależy od wyniku confidenceToRating, nie od stałej — jeśli
   ktoś zmieni mapowanie, test ma paść.
   Styl: ikona Lucide (AlertTriangle dla błędu, CircleHelp dla trafienia),
   14 px, font-medium, kolor primary (nie secondary — to ważna informacja),
   bez tła.
3. „Trafienie bez wiedzy” w podsumowaniu (summaryLuckyGuess) → „Trafione bez
   pewności” — spójnie z linią w sesji.
4. Pivot w UfoRemaining: pierwsza pozycja listy, bez żadnego oznaczenia
   (użytkownik nie musi wiedzieć, że to pivot).

Test: visibility.spec + snapshot kolejności data-feedback-section dla każdego
wariantu.
```

---

## U6 — edytor admina pod v3

```
Zadanie: admin pisze i poprawia bloki v3 bez zgadywania.

1. AdminStructuredExplanationFields.tsx (501 linii) → folder
   features/admin/components/ufo/ z plikami ≤ 150 linii.
2. Pola v3: PIVOT (select spośród dystraktorów albo stwierdzeń + pole
   kryterium z licznikiem 120), label i correction przy stwierdzeniach
   (correction aktywne tylko przy „fałsz”), DLACZEGO-NIE z wymaganym polem
   dla każdej opcji poza kluczem.
3. Podpowiedzi na żywo pod polami (bez blokowania zapisu, poza regułami
   kontraktu): T1–T9 z textRules.ts, długości redakcyjne (Zasada 140,
   Wyjaśnienie 70 słów, dystraktor 22 słowa), podobieństwo Zasada ↔ Pułapka
   (port funkcji overlap z ufo3_audit.py: rdzenie 5-znakowe słów ≥ 4 liter,
   współczynnik nakładania; ≥ 0,5 = C07, blokuje zapis v3 — baza tego nie
   liczy, więc admin jest tu jedyną bramką; 0,35–0,5 = ostrzeżenie).
4. Przycisk „Przenieś do v3” przy blokach v2: ustawia version 3, dokłada puste
   pivot, label, correction i brakujące distractors, zaznacza je na czerwono.
   Zapis możliwy dopiero, gdy walidator v3 przechodzi.
5. Podgląd = ExplanationView mode="admin" z przełącznikiem „jak po błędzie /
   jak po poprawnej” i wyborem opcji.

Gif: przeniesienie chs-10-004 z v2 do v3, uzupełnienie pivot, zapis, podgląd.
```

---

## U7 — sprzątanie i dowody

```
Zadanie: domknięcie unifikacji.

1. rg -n "markdownBlock\(" features — każde miejsce, które renderuje
   wyjaśnienie, idzie przez ExplanationView albo UfoLegacyProse. Lista
   plik:linia przed/po.
2. Usuń martwe: StatementSetFeedback.tsx, zduplikowany SectionLabel
   (FeedbackPanel i StatementSetFeedback) i UFO_PROSE — jedna wersja
   w features/shared/components/ufo/ i features/shared/lib/ufo/.
3. Word/schowek/eksport: biorą explanation z bazy (D1) — sprawdź jednym
   eksportem pytania v3, że render 5.5 wygląda poprawnie w Wordzie.
4. Raport w PR: liczba linii plików z tej roboty (wszystkie ≤ 150),
   npm test, screenshoty z U3 i U4 po finalnym merge.
```

---

## Dane: co robi fabryka równolegle (nie Cursor)

| Strumień | Kiedy | Wejście → wyjście |
|---|---|---|
| B: 17 zestawieniowych | po U1 na stagingu | `ufo3_build.py export` → przepisywacz → v3 `statement_set` → `apply-blocks.mjs` |
| A: 50 pozostałych draftów (67 − 17) | po U1 | jak wyżej, SBA |
| poprawki merytoryczne | po U1 | `wzorce/poprawki-chs-ufo3.apply.jsonl` (chs-10-014, chs-11-011, chs-11-027) |
| treść chs-11-018 (stwierdzenie 3) i chs-10-004 (para lustrzana) | po Twojej decyzji | osobny UPDATE treści, nie bloki |
