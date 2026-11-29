# Prompty do Cursora — kafel „Farmakologia” (v1.2, 10.10.2026; aneks: mapa ciała)

Sekwencja dla Cursor Composer. Jeden krok = jeden PR. Kroki **[BRAMKA]** wymagają Twojej decyzji przed pójściem dalej. Każdy krok kończy się dowodem (wynik SQL, output testu albo screen), nie deklaracją.

Kontekst: `claude/FARMA-HANDOFF-NOWE-CZATY.md` (CZAT 1), `claude/STAN-FARMA-2026-10-10.md`, `ZENIT-MD_SPEC.md` (w paczce W02).

---

## Gdzie jesteś

| Krok | Co | Model w Cursorze | Stan |
|---|---|---|---|
| 0 | Rekonesans (tylko odczyt) | Opus | zrobione → `docs/REKONESANS-FARMA.md` |
| 1 | Ukrycie źródeł pytań w UI i w payloadzie (+ dopisek) | Opus | **← w toku** |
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
| 16 | Mapa A: migracja + import mapy ciała (aneks) | Sonnet | |
| 17 | Mapa B: komponent `<BodyMap>` (aneks) | Opus | |
| 18 | Mapa C: Studio w aplikacji (aneks) | Sonnet | |
| 19 | Mapa D: testy akceptacyjne (aneks) | Sonnet | |

Kolejność ma powód: **KROK 1 idzie pierwszy, bo dotyczy tego, co jest na produkcji już dziś.** 1741 pytań `source='uczelnia'` z farmakologii jest aktywnych, a każdy zalogowany student może wyciągnąć `source_exam` („FARMA SUM 2025 lek-dent I termin”) prostym zapytaniem z konsoli przeglądarki. Reszta to nowe funkcje; to jest dziura.

Najkrótsza ścieżka do czegoś użytecznego na wejściówkę W02 (12–16.10): KROKI 2 → 3 → 4 → 6 → 8 → 9 (notatki). Karty (10–12) zaraz potem.

---

## Poprawki po KROKU 0 (v1.1, 10.10 12:10)

Rekonesans (`docs/REKONESANS-FARMA.md`) zmienił siedem rzeczy. Kroki niżej są już poprawione — ta lista mówi tylko, co i dlaczego.

| # | Ustalenie z rekonesansu | Skutek | Gdzie poprawione |
|---|---|---|---|
| 1 | `SessionQuestion.sourceCode` wraca z `startSession` / `loadSessionQuestions` i **ląduje w `sessionStorage`** | usunięcie z payloadu nie czyści starych wpisów w przeglądarkach | KROK 1, dopisek pkt 1 |
| 2 | Kafelek rocznika („2026”): id `farmakologia-THEME-2026` jest w propsach, `href` i URL `/sesja/new`; 200 pytań z `theme_label='2026'` | rok egzaminu już widoczny dla studenta | KROK 1, dopisek pkt 2 |
| 3 | Kafelki rocznika są w 5 przedmiotach; w **biofizyce** zawierają wyłącznie pytania autorskie (2025: 70, 2026: 69) | reguła „ukryj rok” nie może być ślepa — ukrywamy tylko kafelek z pytaniami `uczelnia` (farmakologia, anatomia, histologia, choroby zakaźne) | KROK 1, dopisek pkt 2 |
| 4 | Katalog pokazuje powłoki `stoma-farmakologia` / `lek-farmakologia`, nie `farmakologia`; `hasYearAccess` zamienia `track = shared` na stomatologię | hub i dostęp muszą znać id z URL-a (powłoka) i id treści (`farmakologia`) — to dwa różne id | KROK 4, KROK 6 |
| 5 | `.eq("theme_label")` jest używane w filtrze kafelka rocznika | zamknięcie `theme_label` grantem wywali kafelek — zostaje w grancie | KROK 1B |
| 6 | `src=reference/own` **już** zawęża tryb inteligentny i przegląd dla knnp; **katalogu nie** | `SUBJECTS_WITH_SPLIT_TESTS` niepotrzebne do sesji; trzeba dołożyć filtr w katalogu | KROK 7 |
| 7 | Testy: `node --test`, brak vitest; brakuje `remark-frontmatter`, `rehype-slug`, `github-slugger`, `isomorphic-dompurify`; ts-fsrs 5.4.1, wrapper 0.9/365, scheduler domyślnie 3650 bez fuzz | testy pisane pod `node --test`; frontmatter i sanitizacja SVG przeniesione do importera (mniej zależności w runtime); parametry FSRS kart podane jawnie | KROKI 3, 4, 8, 9, 10, 11 |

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

### KROK 1 — dopisek po rekonesansie (ten sam PR)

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
   z source = 'uczelnia'. Kafelek z samymi pytaniami 'own' zostaje
   (biofizyka 2025 i 2026 — tam „2026” to nasza partia pytań, nie rok
   egzaminu). Stan dziś (z bazy):
     farmakologia 2026  — 200 uczelnia            → ukryj
     anatomia 2026      — 143 uczelnia            → ukryj
     histologia 2026    — 60 uczelnia + 58 own    → ukryj
     stoma-zakazne 2026 — 41 uczelnia             → ukryj
     biofizyka 2025, 2026 — tylko own             → zostaje

   Implementacja:
   - liczysz to na SERWERZE w loaderze siatki tematów (EXISTS po questions
     z theme_label i source='uczelnia'), nie na kliencie; ukryty kafelek
     nie trafia do propsów w żadnej postaci (ani id, ani etykieta, ani href)
   - liczniki działów na karcie przedmiotu nie obejmują ukrytego kafelka;
     snapshot „N działów” przed/po dla farmakologii, anatomii, histologii,
     stoma-zakazne i biofizyki
   - startSession / loadSessionQuestions: topicId albo themeLabel ukrytego
     kafelka od nie-admina → odmowa z komunikatem „Nieprawidłowy temat”
     (stary link z historii przeglądarki nie może otworzyć sesji)
   - pytania z theme_label='2026' NADAL są w swoich tematach FARM-xx
     i w sesjach — znika tylko kafelek-zbiorczy z rokiem
   - admin widzi kafelki jak dotąd
   - danych w bazie nie zmieniaj

3. Rozszerz test z KROKU 1:
   - w Network szukaj też „THEME-2026” i „2026”
   - DevTools → Application → Session Storage po starcie sesji: zero sourceCode
   - screeny siatek pięciu przedmiotów z listy (kafelek jest / nie ma)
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

   UWAGA NA ADMINA I MODERATORA. Grant kolumnowy dotyczy roli authenticated
   niezależnie od polityk RLS — admin zalogowany zwykłym klientem też straci
   odczyt source_exam. Znajdź w features/admin/** każde miejsce, które:
   - czyta source_exam / source_code / batch_label klientem użytkownika,
   - robi UPDATE/INSERT na questions z .select() po zapisie (RETURNING *),
   - filtruje UPDATE po tych kolumnach (WHERE też wymaga prawa SELECT).
   Każde takie miejsce przełącz na klienta service role (lib/supabase/admin.ts)
   PO sprawdzeniu roli (is_admin_or_moderator / profiles.role) — tak jak
   reszta operacji admina. Tabela w PR: plik:linia | co robiło | na co zmienione.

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
   tu nie ma. theme_label MUSI zostać w grancie: kafelek rocznika filtruje
   po niej (.eq("theme_label")), a filtr w WHERE też wymaga prawa SELECT —
   zamknięcie wywali kafelek nawet bez kolumny w select().
   source_code jest dziś w jawnym select() sesji — ta migracja jest
   bezpieczna DOPIERO, gdy KROK 1 (który ją stamtąd wycina) jest na
   produkcji. Potwierdź rg, że żaden select studencki jej już nie zawiera.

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
   Importer działa lokalnie, aplikacja czyta treść z bazy. Pliki z content/
   nie mogą trafić do bundla: sprawdź, że nic w app/ ani features/ ich nie
   importuje (rg -n "content/farmakologia" app features → zero trafień).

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

3. Testy normalizePl — runner projektu to `node --test` (npm test), bez
   vitest i jest. NIE instaluj vitest. Napisz test tak, jak są napisane
   istniejące testy w repo (to samo rozszerzenie, ten sam sposób ładowania
   TypeScriptu — jeśli istniejące testy są .ts, sprawdź w package.json,
   czym są uruchamiane: tsx / --experimental-strip-types). Przypadki:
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
- ryciny: każdy plik .svg z folderu notatki → SANITIZACJA W IMPORTERZE
  (dompurify + jsdom jako devDependencies, profil USE_PROFILES: {svg: true,
  svgFilters: true}; po sanitizacji sprawdź, że zostały atrybuty style
  z var(--d-*) — jeśli DOMPurify je wyciął, dodaj ALLOWED_ATTR: ['style'])
  → Supabase Storage, bucket prywatny „notes-assets”, ścieżka
  {note_id}/{nazwa}.svg, contentType image/svg+xml, upsert. Utwórz bucket
  skryptem, jeśli nie istnieje (public = false).
  Powód: sanitizacja w importerze zamiast w runtime = brak jsdom
  w funkcjach Vercela (zimny start) i jedna kontrola zamiast tysiąca.
  Zapisuje tylko service role, więc w buckecie są wyłącznie pliki
  po sanitizacji.

SUBJECT_ID TREŚCI. Wszystkie importery zapisują subject_id = 'farmakologia'
(wiersz track='shared', w którym siedzą tematy FARM-xx). Studenci wchodzą
przez powłoki stoma-farmakologia / lek-farmakologia — mapowanie powłoka →
id treści robi aplikacja (KROK 6), nie importer. Nie duplikuj treści
pod powłokami.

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

0. DWA ID, NIE MYL ICH (z rekonesansu):
   - routeSubjectId — to, co jest w URL i w katalogu: stoma-farmakologia
     albo lek-farmakologia (powłoki). Po nim sprawdzasz DOSTĘP.
   - contentSubjectId — 'farmakologia' (track='shared'), pod nim leżą
     tematy FARM-xx, pytania i cała nowa treść. Po nim CZYTASZ treść.
   Znajdź w kodzie istniejące mapowanie powłoka → przedmiot shared (tak
   dziś strona powłoki pokazuje tematy FARM-xx) i wyciągnij je do
   features/shared/server/resolveContentSubject.ts:
     resolveContentSubject(routeSubjectId) → { routeSubjectId, contentSubjectId }
   Dla przedmiotów bez powłoki oba id są równe. Nie zakładaj nazewnictwa
   „stoma-”/„lek-” w kodzie — bierz mapowanie z tego samego źródła co dziś.

1. Dostęp. features/shared/server/assertSubjectAccess.ts:
   - przyjmuje routeSubjectId, woła resolveContentSubject, sprawdza dostęp
     ISTNIEJĄCYM hasYearAccess dla routeSubjectId (powłoki, z jej trackiem)
     — nie dla 'farmakologia'. Powód: hasYearAccess zamienia track='shared'
     na stomatologię; student lekarski wchodzący przez lek-farmakologia
     sprawdzany po 'farmakologia' dostałby test stomatologiczny zamiast
     swojego. Zwraca { userId, isAdmin, routeSubjectId, contentSubjectId }
     albo redirectuje dokładnie tak, jak dziś strona przedmiotu bez dostępu.
   - admin: bez entitlementu (jak w hasYearAccess)
   - KAŻDY loader treści (notatki, karty, atlas) woła ją PRZED odczytem
     klientem service role i czyta po contentSubjectId. To jest jedyna
     bramka do tabel treści — RLS ich nie wpuszcza do klienta użytkownika.
   - TEST w PR-ze: student stomatologii z rokiem 3 → wchodzi; student
     lekarski z rokiem 3 przez lek-farmakologia → wchodzi; student
     stomatologii z rokiem 2 → odmowa; ten sam student na
     /przedmioty/lek-farmakologia/notatki (podmiana URL) → odmowa,
     jeśli nie ma lekarskiego roku 3.

2. Wykrywanie hubu. features/subject-hub/server/loadSubjectHub.ts:
   policz dla contentSubjectId: notes (is_published), flashcards (is_active),
   drugs (is_active), pytania own, pytania reference. Jedno zapytanie
   albo Promise.all, cache (unstable_cache / revalidateTag 'subject-hub:{id}').
   hasHub = notes > 0 || flashcards > 0 || drugs > 0.
   Jeśli !hasHub → strona przedmiotu renderuje się DOKŁADNIE jak dziś.

3. Routing (App Router), dla przedmiotu z hubem. [subjectId] = routeSubjectId
   (powłoka z katalogu: stoma-farmakologia / lek-farmakologia). Wszędzie
   w dalszych krokach „/przedmioty/farmakologia/…” znaczy
   „/przedmioty/{routeSubjectId}/…” — nigdy nie hardkoduj 'farmakologia'
   w ścieżce ani linkach (DrugLink, linki z kart, z atlasu).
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
   (istniejący mechanizm z planu CEM). Rekonesans potwierdził, że dla knnp
   serwer JUŻ respektuje src=reference / src=own w trybie inteligentnym
   i w przeglądzie (isSourceFilterLive('knnp') = false gasi tylko UI).
   NIE dopisuj 'knnp' do SOURCE_FILTER_LIVE — to włączyłoby generyczny
   filtr w całym KNNP.

   BRAKUJE filtra w trybie KATALOG — dołóż go (ta sama semantyka:
   'reference' → source = ANY(reference_sources(product)), 'own' →
   source = 'own'). Inaczej „Katalog pytań” w bloku „Pytania autorskie
   ZENIT” pokaże też Bank powtórkowy.

   Rezerwa CEM (isCemReserveUnlocked) NIE może się włączyć dla knnp —
   pokaż, że hasCemExams('knnp') nadal blokuje tę gałąź.

   Przedmiot w sesji: przekazujesz routeSubjectId (powłokę) tam, gdzie
   dziś przekazuje go strona przedmiotu — nie zmieniaj tego, co startSession
   dostaje dla powłok.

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
- katalog z bloku „Pytania autorskie ZENIT” FARM-05: wszystkie pytania
  source='own' (zapytanie po id z widoku).
- KNNP inne przedmioty: bez zmian (screen anatomii przed/po).
- przeszukanie payloadu sesji (jak w KROKU 1): zero „FARMA SUM”, „termin”, „uczelnia”.
```

---

## KROK 8 — notatki A: plugin ZENIT-MD + testy

```
Zadanie: renderer notatek ZENIT-MD — warstwa parsowania. Bez UI czytnika
(to KROK 9). Spec: docs/ZENIT-MD_SPEC.md (wrzuć z paczki W02).

1. Zależności. Rekonesans: brakuje rehype-slug, github-slugger
   (i remark-frontmatter, isomorphic-dompurify — ich NIE instaluj, patrz niżej).
   Doinstaluj: rehype-slug@6, github-slugger@2, oraz jeśli brak:
   unist-util-visit@5, mdast-util-to-string@4. remark-gfm i react-markdown są.
   - remark-frontmatter niepotrzebny: notes.md w bazie jest już BEZ
     frontmattera (zdejmuje go importer z KROKU 4). W testach na plikach
     z content/ zdejmij frontmatter tą samą funkcją, której używa importer.
   - isomorphic-dompurify niepotrzebny: SVG są sanitizowane w importerze.
   Testy: node --test (npm test), jak w KROKU 3.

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
   remarkPlugins: [remarkGfm, [remarkZenit, {drugIndex, normalize: normalizePl}]]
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
- Serwer: pobiera plik z bucketu notes-assets ({note_id}/{plik}) service role
  i wstawia przez dangerouslySetInnerHTML w <figure> z <figcaption>{podpis}
  </figcaption>. Pliki w buckecie są JUŻ po sanitizacji (importer, KROK 4)
  i zapisuje je wyłącznie service role — runtime nie sanitizuje drugi raz.
  Nazwę pliku z markdownu waliduj (/^[a-z0-9_-]+\.svg$/), zanim zbudujesz
  ścieżkę — żadnego „../”. Cache po content_hash notatki.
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
   - ts-fsrs 5.4.1, WŁASNA instancja dla kart, parametry jawnie:
       fsrs(generatorParameters({ request_retention: 0.9, maximum_interval: 365,
                                 enable_fuzz: true, enable_short_term: true }))
     Rekonesans: wrapper pytań ma 0.9/365, a scheduler domyślnie 3650 i bez
     fuzz. Dla kart świadomie:
       maximum_interval 365 — horyzont to egzamin z farmakologii w tym roku
         akademickim; interwał dłuższy niż rok nic studentowi nie daje
       enable_fuzz true — student wprowadza po ~20 nowych kart dziennie;
         bez rozrzutu karty z jednego dnia wracają co do jednej tego samego
         dnia i robią się „ściany” powtórek
     NIE zmieniaj parametrów schedulera pytań — to osobna sprawa.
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

---

## Aneks — Mapa ciała (KROKI 16–19, 10.10.2026)

Źródło: czat wykonawczy „Mapa ciała + ilustracje premium” (handoff `claude/MAPA-HANDOFF-ILUSTRACJE.md`, raporty `claude/mapa/RAPORT-PARTIA-0…4.md`). Gotowy prototyp działa jako artifact „Mapa ciała” (`https://claude.ai/artifact/Go1FhmuH3Z5ZUKybLwJhMy`). Silnik referencyjny: `claude/mapa/partia2/mapa.js` + `claude/mapa/brand/mapa_template.html` (szablon w stylu platformy).

**Te kroki idą PO KROKACH 13–14 (atlas).** Mapa czyta te same tabele `drug_targets` / `drugs` / `drug_target_links` i jest czwartym widokiem atlasu — tym, dla którego KROK 13 zostawił miejsce w typie `AtlasView`.

### Co jest gotowe (policzone, nie deklarowane)

- **30 węzłów:** 1 × L1 (sylwetka), 19 × L2 (narządy i układy), 10 × L3 (komórki, synapsy, ząb, ślinianki, bakteria, HIV). **176 hotspotów.**
- **Pokrycie atlasu:** 489 z 491 celów jest przypiętych do ≥1 hotspotu.
  - Leki [B]: **555/555 osiągalne ze schematów L2–L3**.
  - Wszystkie leki z celami: 1405/1487 na schematach L2–L3; resztę widać w listach narządów na L1.
- **Kontrola Studio dla każdego węzła:** 30/30 bez uwag. Sprawdzane:
  - warstwy;
  - zero literałów koloru poza `#base`;
  - atrybucja;
  - każdy cel w atlasie z ≥1 lekiem;
  - brak nachodzących napisów;
  - kotwica wewnątrz kształtu (`isPointInFill` / `isPointInStroke`);
  - `data-otworz` wskazuje istniejący węzeł;
  - węzeł ma rodzica.
- **Recenzja merytoryczna:** każda partia przeszła recenzję świeżego agenta. Poprawki są naniesione, a uwagi otwarte wypisane w raportach partii.
- **Atlas:** w trakcie prac poprawiony i rozszerzony (wersja 8: 491 celów, 1487 leków). **Plik `content/farmakologia/atlas.json` w repo jest nieaktualny** — podmień go na nowy z paczki niżej, zanim odpalisz importer z KROKU 4 (liczby w KROKU 5 zmienią się na: cele 491, leki 1487).

### Paczka do repo

Na komputerze: `Claude outputs/_repo_content/farmakologia/`. Przeciągnij do `content/farmakologia/`:
```
content/farmakologia/atlas.json        ← podmiana (wersja 8)
content/farmakologia/mapa/mapa.json    ← drzewo węzłów, hotspoty, cele wirtualne, tkanki
content/farmakologia/mapa/svg/*.svg    ← 30 plików, kontrakt SVG v1.1
content/farmakologia/mapa/LICENCJA.md  ← atrybucja Servier
```

**`mapa.json` (wersja 1.2)**:
```jsonc
{
  "wersja": "1.2",
  "atrybucja": "Servier Medical Art (Servier), CC BY 4.0, …",
  "wezly": [{
    "id": "serce", "poziom": 2, "rodzice": ["cialo"], "tytul": "Serce · układ przewodzący",
    "krotko": "Serce", "svg": "svg/serce.svg", "atrybucja": "servier" | "wlasna",
    "intro": {"h": "…", "p": "…", "lancuch": "…"}, "quiz": "Gdzie w sercu działa {lek}?",
    "kolejnosc": 2,
    "hotspoty": [{"id": "sr-hs-sa", "nazwa": "…", "cele": ["kanal-hcn", "kanal-na-bramkowany-napieciem@antyarytmiczne"],
                  "typ": null | "tkanka", "otworz": null | "<id węzła>"}]
  }],
  "cele_wirtualne": {"receptor-m3@atropina+butylobromek-hioscyny": {
      "nazwa": "…", "cel_bazowy": "receptor-m3", "filtr": "atropina+butylobromek-hioscyny",
      "leki": [{"lek": "atropina", "dzialanie": "antagonista"}]}},
  "tkanki": {"tk-szkliwo": {"nazwa": "…", "opis": "…", "leki": ["fluorek-sodu", …]}},
  "pokrycie": {…}
}
```

**Cel wirtualny** (`cel@filtr`) to ten sam cel z atlasu, ograniczony do leków, które działają w danej tkance. Przykład: M₃ w żołądku to tylko atropina i butylobromek hioscyny, a nie 48 leków z listy M₃. Listy leków są **już rozwiązane** w `cele_wirtualne` — importer ich nie liczy, tylko przepisuje. Rozwiązuje je skrypt mapy po stronie treści. Jeśli zmienisz atlas, odśwież paczkę z czatu mapy, nie poprawiaj ręcznie.

**Rozmiar.** Najcięższe pliki SVG: hepatocyt i sylwetka (ok. 1,1 MB), nadnercza 0,9 MB, patogeny 0,8 MB. Całość po gzip ok. 2,9 MB. Ładowanie leniwe, węzeł po węźle (KROK 17). **Nie wkładaj SVG do bundla.**

---

## KROK 16 — migracja + import mapy

```
Zadanie: tabele i importer mapy ciała. Wymaga KROKÓW 2–5 (atlas w bazie,
z podmienionym atlas.json z aneksu). ZERO zmian w UI.

1. scripts/2026-10-1X-body-map.sql (+ -down.sql):

BEGIN;
CREATE TABLE public.body_map_nodes (
  id            text PRIMARY KEY CHECK (id ~ '^[a-z0-9-]+$'),
  subject_id    text NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  level         smallint NOT NULL CHECK (level BETWEEN 1 AND 3),
  parents       text[] NOT NULL DEFAULT '{}',   -- pierwszy rodzic = ścieżka okruszków
  title         text NOT NULL,
  short_title   text NOT NULL,
  svg_path      text NOT NULL,                  -- ścieżka w buckecie body-map
  svg_hash      text NOT NULL,
  attribution   text NOT NULL CHECK (attribution IN ('servier','wlasna')),
  intro         jsonb NOT NULL,                 -- {h,p,lancuch}
  quiz_template text NOT NULL,                  -- zawiera {lek}
  display_order integer NOT NULL,
  is_active     boolean NOT NULL DEFAULT true
);
CREATE TABLE public.body_map_hotspots (
  id        text PRIMARY KEY,                   -- id z SVG, np. sr-hs-sa
  node_id   text NOT NULL REFERENCES public.body_map_nodes(id) ON DELETE CASCADE,
  name      text NOT NULL,
  kind      text CHECK (kind IN ('tkanka')),
  opens     text REFERENCES public.body_map_nodes(id),
  targets   text[] NOT NULL                     -- surowe id z data-cel (z @filtrem)
);
-- Rozwiązane powiązania hotspot → lek. Jedno źródło prawdy dla trybu leku,
-- quizu i panelu. Liczone importerem, odświeżalne (tu wolno DELETE+INSERT).
CREATE TABLE public.body_map_hotspot_drugs (
  hotspot_id text NOT NULL REFERENCES public.body_map_hotspots(id) ON DELETE CASCADE,
  target_key text NOT NULL,                     -- 'receptor-m3@atropina+…' albo 'tk-szkliwo' albo id celu
  drug_id    text NOT NULL REFERENCES public.drugs(id) ON DELETE CASCADE,
  action     text NOT NULL DEFAULT '',
  PRIMARY KEY (hotspot_id, target_key, drug_id)
);
CREATE INDEX body_map_hotspot_drugs_drug_idx ON public.body_map_hotspot_drugs (drug_id);
CREATE TABLE public.body_map_tissues (
  id text PRIMARY KEY CHECK (id ~ '^tk-'), name text NOT NULL, description text,
  drug_ids text[] NOT NULL
);
-- Studio w aplikacji: recenzja i pinezki. Wspólna tabela z autorem i datą,
-- NIE localStorage (wymóg z handoffu).
CREATE TABLE public.body_map_reviews (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  node_id     text NOT NULL REFERENCES public.body_map_nodes(id) ON DELETE CASCADE,
  hotspot_id  text REFERENCES public.body_map_hotspots(id) ON DELETE CASCADE,
  author_id   uuid NOT NULL REFERENCES auth.users(id),
  status      text NOT NULL CHECK (status IN ('ok','uwaga','blad')),
  comment     text CHECK (length(comment) <= 2000),
  pin_x       real, pin_y real,                 -- współrzędne viewBox węzła (pinezka)
  svg_hash    text NOT NULL,                    -- recenzja dotyczy tej wersji pliku
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz, resolved_by uuid REFERENCES auth.users(id)
);
ALTER TABLE public.body_map_nodes          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_hotspots       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_hotspot_drugs  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_tissues        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.body_map_reviews        ENABLE ROW LEVEL SECURITY;
-- treść: zero polityk (czyta serwer po assertSubjectAccess), jak w KROKU 2
CREATE POLICY body_map_reviews_staff ON public.body_map_reviews
  FOR ALL TO authenticated
  USING (private.is_admin_or_moderator((SELECT auth.uid())))
  WITH CHECK (private.is_admin_or_moderator((SELECT auth.uid())) AND author_id = (SELECT auth.uid()));
COMMIT;

2. scripts/farma/import-map.ts (dopisz do import-all PO atlasie):
   - waliduje mapa.json Zod-em
   - SVG: sanitizacja DOMPurify (jsdom, devDependency) profilem svg+svgFilters
     z ALLOWED_ATTR uzupełnionym o: class, data-cel, data-typ, data-otworz,
     data-nazwa, data-hs, data-schemat, data-poziom, data-wersja, data-baza,
     data-atrybucja, tabindex, role, aria-label, clip-path, mask, fill-rule,
     clip-rule, transform. Po sanitizacji sprawdź, że liczba <g class="hs …">
     i <circle class="anc"> się nie zmieniła — jeśli DOMPurify coś wyciął,
     importer przerywa (cicho zgubiony hotspot = zepsuta mapa).
   - upload do PRYWATNEGO bucketu body-map: {node_id}.svg, contentType
     image/svg+xml, upsert; svg_hash = sha1 pliku po sanitizacji
   - body_map_nodes, body_map_hotspots (id hotspotu z SVG), body_map_tissues
   - body_map_hotspot_drugs: dla każdego hotspotu i każdego target_key:
       tk-…        → tkanki[tk].leki (action '')
       cel@filtr   → cele_wirtualne[cel@filtr].leki
       zwykły cel  → drug_target_links WHERE target_id = cel AND drug is_active
     Lek, którego nie ma w drugs → do raportu (nie błąd krytyczny)
   - każdy targets[] musi istnieć: zwykły w drug_targets, wirtualny w
     cele_wirtualne, tkanka w tkanki — inaczej TWARDY błąd
   - opens musi wskazywać węzeł; węzeł L2/L3 musi mieć ≥1 rodzica; każdy
     rodzic musi mieć hotspot z opens = ten węzeł (inaczej węzeł nieosiągalny)
   - rekord, który zniknął z pliku → is_active = false (węzły); hotspoty
     i powiązania można przeliczyć od zera

RAPORT (wklej): nodes 30 | hotspots 176 | virtual targets 97 | tissues 8 |
hotspot_drug rows N | leki [B] osiągalne ze schematów L2–L3: 555/555 |
bucket body-map: 30 plików, łączny rozmiar.
Test idempotencji: drugi przebieg = „bez zmian”.
```

---

## KROK 17 — komponent `<BodyMap>`

```
Zadanie: widok „Mapa” w atlasie (/przedmioty/[subjectId]/atlas?widok=mapa)
z komponentem <BodyMap>. Wymaga KROKÓW 13 i 16.
Referencja zachowania: artifact „Mapa ciała” i silnik
claude/mapa/partia2/mapa.js — przenieś LOGIKĘ, nie styl kodu. Komponenty
w features/body-map/{components,server,hooks,lib}; max 150 linii na plik.

DANE
- features/body-map/server/loadMapTree.ts (assertSubjectAccess → service
  role): węzły (id, level, parents, title, short_title, intro, quiz_template,
  svg_hash, attribution) + hotspoty (id, node_id, name, kind, opens) +
  dla trybu leku: Map<drug_id, hotspot_id[]> z body_map_hotspot_drugs.
  Lekki JSON, cache po svg_hash-ach (revalidateTag 'body-map:farmakologia').
- SVG węzła: route handler /api/body-map/[subjectId]/[nodeId] → assertSubjectAccess
  → pobranie z bucketu service role → odpowiedź text/svg+xml, Cache-Control
  private, max-age=86400, ETag = svg_hash. Klient pobiera fetch-em PRZY
  WEJŚCIU w węzeł i prefetchuje dzieci bieżącego węzła (hotspoty z opens).
  NIE <img>: SVG wstawiasz INLINE (dangerouslySetInnerHTML po sanitizacji
  z importera), bo hotspoty muszą być klikalne, a kolory warstw idą z
  var(--d-*) — tak jak ryciny w notatkach (KROK 9).
- Panel hotspotu: leki pobierane na żądanie (server action
  getHotspotDrugs(hotspotId) → body_map_hotspot_drugs + drugs, [B] najpierw,
  potem alfabetycznie; tkanka: opis + leki). Klik w lek → karta leku (KROK 14).

NAWIGACJA (semantyczny zoom, jak w prototypie)
- klik w hotspot z data-otworz: tween viewBox do bboxa hotspotu (≈400 ms,
  ease-out cubic), potem crossfade (≈200 ms) do SVG dziecka startującego
  z ciasnego kadru (środek 40% viewBoxa) i rozwinięcie do pełnego
- okruszki „Człowiek › Wątroba › Hepatocyt” + „Wstecz” (animacja odwrotna:
  rodzic startuje z kadru na hotspot dziecka)
- stan w URL: ?wezel=hepatocyt (głęboki link; odświeżenie = ten sam węzeł,
  ścieżka z pierwszego rodzica)
- zoom: kółko (wokół kursora), szczypanie dwoma palcami, przeciąganie,
  przyciski + / − / „Cały widok”; zoom ograniczony do 1/8 viewBoxa;
  przeciąganie nie odpala kliknięcia (próg 4 px)
- prefers-reduced-motion: bez tweenów i crossfade, natychmiastowa podmiana
- węzeł, którego pobranie się nie udało: komunikat „Nie udało się wczytać
  ilustracji” + „Spróbuj ponownie”, okruszki działają

TRYBY (przełącznik w nagłówku mapy)
- Nauka: klik w hotspot → panel (intro węzła, gdy nic nie wybrane; po
  wyborze: nazwa, cele z rozwijanymi listami leków, „Wejdź głębiej” jeśli
  opens)
- Lek: pole z podpowiedziami (normalizePl po nazwie i aliasach, jak
  wyszukiwarka atlasu) → podświetlenie hotspotów z tym lekiem na bieżącym
  poziomie; hotspot z opens podświetla się, jeśli lek jest gdziekolwiek
  w jego poddrzewie; lista „Gdzie działa” (węzeł › hotspot) ze skokiem
- Quiz: „Gdzie działa {lek}?” na bieżącym węźle (losuj lek [B] z hotspotów
  węzła; poprawne = każdy hotspot z tym lekiem) + wariant „ścieżka” od L1
  (punkt za każdy dobry poziom). Wyniki quizu NIE idą do FSRS ani do
  statystyk pytań.
- Studio: tylko admin/moderator (patrz KROK 18)

PUSTE STANY
- hotspot bez leków po filtrach aktywności (lek wyłączony z atlasu) →
  panel „Brak aktywnych leków dla tego miejsca”, hotspot dalej klikalny
- węzeł is_active = false → link z rodzica nie renderuje się jako „wejdź
  głębiej”; bezpośredni URL → powrót do rodzica z toastem

ATRYBUCJA (wymóg licencji CC BY 4.0)
- pod każdym węzłem z attribution = 'servier' stała stopka:
  „Ilustracja bazowa: Servier Medical Art (Servier), licencja CC BY 4.0.
   Zmiany: wycięcie, kompozycja, warstwy interaktywne i podpisy.”
  z linkami do https://smart.servier.com i licencji. Nie w tooltipie,
  nie zwinięta — zawsze widoczna. Węzeł 'wlasna' — bez stopki Servier.

WYGLĄD (identyfikacja Kurs na LDEK — ta sama co aplikacja i prezentacje)
- Chrome mapy (nagłówek, okruszki, panel, przyciski, chipy) = istniejące
  tokeny aplikacji z @theme w app/globals.css. NIE dodawaj nowych kolorów
  ani fontów. Fonty: DM Serif Display (tylko tytuły: nazwa węzła w panelu,
  pytanie quizu; waga 400, bez sztucznego bolda) + DM Sans (cała reszta,
  także etykiety w SVG). Ikony Lucide 1.5 px, zero emoji.
- Mapowanie ról (prototyp → aplikacja): tło #002A27, karta/panel #0A2322,
  tekst #E8E0D0, tekst pomocniczy #A6B9AB, linie #1E4541, aktywny tryb
  i CTA złote #C9A84C z tekstem #241A05, linki/okruszki #D9B45B, [B] =
  złoty chip (tekst #D9B45B, tło #2A3A27).
- PLANSZA Z RYCINĄ jest ZAWSZE BIAŁA (#FFFFFF), także w ciemnym motywie
  aplikacji — biała karta w zielonej ramie (ta sama zasada co w
  prezentacjach: rycina = białe tło, ciemnozielony tekst). Ilustracje
  Servier są malowane pod białe tło; na ciemnej zieleni tracą kontrast.
- Tokeny planszy (--d-*) skopiuj 1:1 z claude/mapa/brand/mapa_template.html do
  features/body-map/styles/body-map.css, zawężone do .body-map — NIE
  zmieniają się z motywem: --d-bg #FFFFFF, --d-ink #002A27 (podpisy),
  --d-ink2 #367368 (podtytuły, linie prowadzące), --d-cap #647E75,
  --d-hit #C9A84C (wypełnienie podświetlenia, krycie .36),
  --d-hit-line #8A6A1C (obrys podświetlenia — ciemniejsze złoto, bo
  #C9A84C na bieli ma za mały kontrast), reszta --d-* jak w pliku.
- Jeśli aplikacja ma motyw jasny: chrome jasny = tło #F4F0E8, karta
  #FFFFFF, tekst #002A27, pomocniczy #5E776E, linie #DDD5C4, aktywny tryb
  #002A27 z tekstem #F4F0E8, [B] tekst #7A5C14 na #F3E7C4. Plansza bez
  zmian. Podstawa ilustracji (#base) ma kolory oryginalne i NIE zmienia
  się z motywem.
- Nad tytułem mapy eyebrow „FARMAKOLOGIA” (caps, letterspacing .18em,
  złoty) — ten sam komponent Eyebrow co na stronie, jeśli już istnieje.

DOSTĘPNOŚĆ
- hotspoty mają tabindex=0, role=button, aria-label (z pliku) → Tab
  przechodzi po hotspotach w kolejności z SVG, Enter/Spacja = klik,
  Escape = wróć poziom wyżej, aria-live w panelu
- focus po wejściu do dziecka trafia na pierwszy hotspot; po powrocie —
  na hotspot, z którego się weszło

Z KARTY LEKU (KROK 14): przycisk „Pokaż na mapie”, gdy lek ma ≥1 wiersz
w body_map_hotspot_drugs → mapa w trybie leku z tym lekiem.
```

---

## KROK 18 — Studio w aplikacji

```
Zadanie: tryb Studio mapy dla admina i moderatora. Recenzja zapisuje się
do public.body_map_reviews (autor, data, wersja pliku), nie do localStorage.

1. Kontrole automatyczne bieżącego węzła (port funkcji checks() z
   prototypu, liczone w przeglądarce na wstawionym SVG):
   - warstwy base / hotspots / labels / pins
   - zero literałów koloru poza #base (fill/stroke inne niż var(--…),
     none, currentColor w warstwach interaktywnych)
   - atrybucja dla data-baza="servier"
   - każdy data-cel ma ≥1 lek (z loadMapTree)
   - nachodzące napisy (getBBox, tolerancja 1 px)
   - kotwica circle.anc wewnątrz kształtu swojego hotspotu:
     isPointInFill dla .ov-f, isPointInStroke dla .ov-s, punkt przeliczony
     przez getCTM() kształtu; dopasowanie kotwicy po data-hs
   - data-otworz wskazuje aktywny węzeł; węzeł L2/L3 ma rodzica
   Wynik: lista hotspotów z OK / UWAGA / BŁĄD.
2. Zakładka „Całe drzewo”: % celów atlasu przypiętych do hotspotów,
   leki [B] osiągalne ze schematów L2–L3 (dziś 555/555), lista celów
   z lekami [B] bez miejsca.
3. Recenzja ręczna: przy każdym hotspocie status (OK / uwaga / błąd)
   + komentarz; pinezka = klik w ilustrację z wciśniętym Alt zapisuje
   pin_x/pin_y w układzie viewBox. Zapis server action → body_map_reviews
   (author_id z sesji, svg_hash bieżącego pliku). Recenzje do starszego
   svg_hash wyświetlają się wyszarzone z dopiskiem „dotyczy poprzedniej
   wersji ilustracji”.
4. Lista otwartych uwag (resolved_at IS NULL) na stronie /admin/mapa
   z filtrem po węźle i „Oznacz jako rozwiązane”.
Student nie widzi przełącznika Studio, a server actions Studio odrzucają
nie-admina (test).
```

---

## KROK 19 — testy akceptacyjne mapy

```
Zadanie kontrolne. Dowody, nie opis. Playwright (jest w projekcie albo
uruchom testy lokalnie skryptem, bez dodawania zależności do produkcji).

1. KOTWICA W KSZTAŁCIE — dla WSZYSTKICH 30 węzłów: wejdź w węzeł, uruchom
   kontrole Studio, oczekiwane 0 błędów. Wklej tabelę węzeł | hotspoty | błędy.
2. NAWIGACJA: Człowiek › Wątroba › Hepatocyt i Człowiek › Mózg ›
   Synapsa DA klikami; okruszki poprawne; „Wstecz” wraca o poziom;
   odświeżenie na ?wezel=hepatocyt otwiera hepatocyt z pełnymi okruszkami.
3. TELEFON 375 px (emulacja dotyku): szczypanie przybliża ilustrację, nie
   stronę; przeciąganie przesuwa; tap w hotspot otwiera panel; brak
   poziomego przewijania strony (document.scrollingElement.scrollWidth
   ≤ 375). Screen L1 i jednego L3.
4. KLAWIATURA: od L1 tylko Tab/Enter dojdź do synapsy GABA i otwórz panel
   receptora GABA-A; Escape wraca do mózgu; focus wraca na hotspot
   „kora mózgu”. Nagranie albo seria screenów.
5. WYGLĄD: screen węzła serce w motywie aplikacji (i jasnym, jeśli
   istnieje) — chrome w tokenach aplikacji, plansza biała w obu,
   podświetlenie hotspotu złote z ciemnozłotym obrysem, #base bez zmian,
   fonty DM Serif Display / DM Sans (DevTools → Computed → font-family).
6. TRYB LEKU: „lewodopa” → podświetlone mózg (L1), jądra podstawy (L2),
   dekarboksylaza DOPA i D₂ (L3 synapsa DA); lista „Gdzie działa” zawiera
   te miejsca. „propranolol” → serce i synapsa adrenergiczna.
7. ATRYBUCJA: na każdym z 29 węzłów 'servier' stopka CC BY widoczna (synapsa
   adrenergiczna to rysunek własny — bez stopki). Zapytanie po body_map_nodes + screen dwóch węzłów.
8. LENIWE ŁADOWANIE: pierwsze wejście na mapę pobiera wyłącznie
   cialo.svg (Network); wejście w węzeł pobiera jego plik; druga wizyta
   w tym samym węźle — 304 albo z cache. Rozmiar transferu L1 (gzip).
9. DOSTĘP: student bez roku 3 → /api/body-map/… zwraca 403/redirect;
   (await supabase.from('body_map_nodes').select('id')).data → [].
10. WYDAJNOŚĆ (Fast 4G, mobile): TTFB i LCP widoku mapy, czas od kliknięcia
    „wejdź głębiej” do pełnego węzła dziecka (cel < 800 ms z cache).
```

**Pułapki mapy (dopisz do Załącznika B):**

| Pułapka | Gdzie | Co robić |
|---|---|---|
| `<img src="x.svg">` — hotspoty nieklikalne, tokeny `--d-*` nie działają | 17 | SVG inline po sanitizacji z importera |
| DOMPurify wycina `data-*`, `tabindex`, `role`, `mask` | 16 | jawne ALLOWED_ATTR + test liczby hotspotów po sanitizacji |
| Cel wirtualny `cel@filtr` traktowany jak id celu | 16, 17 | rozwiązany w `body_map_hotspot_drugs`; klient nie parsuje `@` |
| Kliknięcie po przeciągnięciu otwiera hotspot | 17 | próg 4 px, flaga `moved` jak w prototypie |
| Pinch-zoom przybliża całą stronę zamiast ilustracji | 17 | `touch-action: none` na kontenerze SVG + własna obsługa wskaźników |
| Ten sam lek w 40 hotspotach zalewa listę „Gdzie działa” | 17 | grupowanie po węźle, L1 zwinięte |
| Recenzje Studio w localStorage giną i są niewspólne | 18 | `body_map_reviews` z autorem i `svg_hash` |
| Atrybucja w tooltipie albo tylko na L1 | 17 | stała stopka przy każdym węźle Servier |
