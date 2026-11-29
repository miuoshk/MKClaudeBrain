# LDEK/LDEW course screens UX

## Human

to są ekrany z Kursu na LDEK/Kursu na LDEW. Mam zagwozdkę UX i ogól nie funkcjonalną. te pytania, które teraz są to pytania nasze - w sensie generowane przez fabrykę. natomiast dojdzie oficjalna baza CEM, więc jak to upchnac? zakladam, ze rozdzielnik bedzie na 3 karty: baza cem, pytania autorskie, oba

[attachment: Zrzut ekranu 20260821 o 00.54.50.png]

[attachment: Zrzut ekranu 20260821 o 00.54.46.png]

[attachment: Zrzut ekranu 20260821 o 00.54.38.png]

[attachment: Zrzut ekranu 20260821 o 00.54.28.png]

## Assistant

Dobra, siadam do tego jak do konsultacji produktowej, bo to jest ładny klasyk UX-owy: **pomyliły Ci się dwie osie**.

## Diagnoza w jednym zdaniu

„Inteligentna sesja / Nauka klasyczna / Katalog" to odpowiedź na pytanie **CO ROBIĘ**.
„CEM / autorskie / oba" to odpowiedź na pytanie **Z CZEGO**.

To są dwa niezależne wymiary. Jak wrzucisz źródło jako trzecią kartę obok trybów, to matematyka Cię zje:

```
              CEM      Autorskie   Oba
Inteligentna   ▢          ▢         ▢
Klasyczna      ▢          ▢         ▢
Katalog        ▢          ▢         ▢     → 9 stanów w jednym modalu
```

A dodatkowo „oba" jako osobna karta to zapaszek — bo „oba" to nie trzecia opcja, tylko **domyślny stan sumy dwóch pozostałych**. Zawsze kiedy w menu pojawia się „A / B / A+B", to znaczy, że to nie menu, tylko filtr wielokrotnego wyboru w przebraniu.

## Zasada, którą bym przyjął

> **Tryb = karta. Źródło = filtr. Egzamin = osobny byt.**

Trzy poziomy, każdy robi swoje:

**1. Źródło jako segmented control, nie jako karta**

Na stronie przedmiotu, pod nagłówkiem „Periodontologia", zanim jeszcze zejdziesz do „Rozpocznij naukę":

```
ŹRÓDŁO PYTAŃ    [ Wszystkie 424 ]  [ CEM 41 ]  [ Autorskie 383 ]
```

Klik przelicza wszystko poniżej: liczniki w kaflach działów, „Dostępnych pytań", pasek postępu. Stan zapamiętany per użytkownik (i domyślny w Ustawieniach). Modal działu dziedziczy wybór, z małym chipem do nadpisania — żeby nie trzeba było wychodzić.

Efekt: modal działu zostaje **dokładnie taki jak jest**. Zero nowej złożoności w miejscu, gdzie user podejmuje decyzję „ile pytań, w jakim trybie".

**2. CEM dostaje własną półkę — ale nie tam, gdzie chcesz ją wcisnąć**

Baza CEM ma cechę, której autorskie nie mają: **przynależność do konkretnej sesji**. To nie jest filtr, to jest osobny format nauki:

```
Sidebar:
  Pulpit
  Moje przedmioty
  Egzaminy CEM      ← nowe
  Statystyki
  ...
```

I tam: lista sesji (jesień 2023, wiosna 2023, …), tryb „na czas", 200 pytań mieszanych, wynik liczony jak na prawdziwym egzaminie, próg zaliczenia, porównanie z poprzednimi podejściami. **To** jest miejsce, gdzie CEM błyszczy i gdzie robi Ci marketing. Nie trzecia karteczka w modalu działu.

Czyli: te same pytania, dwa punkty wejścia. Po działach (jako filtr) do nauki, po sesjach (jako egzamin) do sprawdzania się. Standard w każdym dobrym qbanku.

**3. Metka na pytaniu**

W sesji i w Katalogu każde pytanie dostaje badge: `CEM · jesień 2021` albo `Autorskie`. To jest sygnał zaufania i jednocześnie cała nawigacja, jakiej user potrzebuje w locie. Bez tego filtr wisi w próżni.

## Pięć rzeczy, które Cię ugryzą za trzy miesiące, jak ich nie zaplanujesz teraz

**Postęp i mistrzostwo.** „0 / 30 pytań" — z czego? Jak dołożysz CEM do działu, licznik skoczy i user zobaczy spadek % opanowania bez własnej winy. To brutalnie demotywuje. Rozwiązanie: **licz postęp per źródło od pierwszego dnia**, nawet jeśli w UI pokazujesz sumę. `progress(topic, source)`, nie `progress(topic)`. Dopisanie tego później = migracja danych i płacz.

**Puste i chude stany.** Autorskie pokrywają sylabus równo, CEM nierówno — w „Diagnostyce obrazowej w periodontologii" możesz mieć 2 pytania CEM. Filtr „tylko CEM" na tym dziale nie może dać ślepego zaułka. Zamiast tego: *„W tym dziale mamy 2 pytania CEM. Uzupełnić autorskimi?"* + przełącznik. Nigdy pusty ekran.

**Ochrona puli CEM.** Pytania CEM są **skończone i cenne** — user je „spala". Jak algorytm inteligentnej sesji wrzuci mu wszystkie CEM-y w pierwszym tygodniu, to na dwa tygodnie przed egzaminem nie ma czym zrobić uczciwej próby generalnej. Ustawienie: `Chroń pulę CEM` → algorytm trzyma np. 30% w rezerwie i odblokowuje przy mistrzostwie >70% albo na żądanie. Dla ADHD-owego mózgu to dodatkowo mechanika nagrody: „to jeszcze przede mną".

**Powtarzalność.** Jeśli CEM recyklinguje pytania między sesjami (Ty wiesz lepiej niż ja, jak to teraz wygląda formalnie) — to `cem_repeat_count` jest najcenniejszym polem w całej bazie. Tag `Powtarzało się 3×` + filtr „tylko powtarzalne" to funkcja, za którą ludzie płacą. Deduplikacja przy imporcie, jedno pytanie kanoniczne + lista wystąpień.

**Statystyki per źródło.** *„Skuteczność: CEM 71% · Autorskie 64%"* — to nie ciekawostka, to **jedyny predyktor wyniku egzaminu**, jaki masz. Autorskie mierzą naukę, CEM mierzy gotowość. Rozdzielenie tego w Statystykach jest ważniejsze niż połowa reszty.

## Schemat bazy (żeby nie wracać)

```sql
source          enum('cem','own')   -- nie boolean, bo przyjdzie trzecie źródło
cem_session     text                -- '2021-jesien'
cem_number      int                 -- numer w arkuszu
canonical_id    uuid                -- grupa duplikatów
repeat_count    int                 -- ile razy wystąpiło
```

`source` jako enum, nie bool — bo prędzej czy później dojdzie „pytania od użytkowników", „z podręcznika X" albo licencjonowany zewnętrzny zestaw, i wtedy `is_cem = false` znaczy już nic.

## Kolejność wdrożenia

1. Migracja schematu + postęp per źródło (nudne, ale to fundament — zrób najpierw, nawet zanim masz plik od CEM).
2. Segmented control na stronie przedmiotu + badge na pytaniu. Dwa dni, zero zmian w modalu.
3. Puste/chude stany i ochrona puli.
4. „Egzaminy CEM" jako osobna sekcja — to jest feature na osobny release i osobny post marketingowy.

---

Jedna rzecz, której nie rozstrzygnę za Ciebie, bo to decyzja produktowa, nie UX-owa: czy **domyślnym** stanem filtra ma być „Wszystkie", czy „CEM". Jeśli Twoi userzy to ludzie 6 tygodni przed egzaminem — domyślny CEM. Jeśli uczą się przez semestr — „Wszystkie". Możesz to zresztą powiązać z licznikiem dni do egzaminu, który już masz w sidebarze („4 dni" 👀) — i to byłby naprawdę ładny detal.

Chcesz, żebym zrobił z tego mockup w stylu Twojego UI (ten segmented control + sekcja Egzaminy), żeby zobaczyć jak siada wizualnie?

## Human

tak, zrob mockupa

## Assistant

_[Claude used Skill]_

**Claude asked:** Statyczne makiety czy klikalny prototyp?
- Klikalny prototyp (polecam): Segmented control faktycznie przełącza źródło, liczniki się przeliczają, filtr w modalu działa. Zobaczysz mechanikę, nie tylko obrazek — a to jest właśnie ta część, o którą się spieramy.
- Statyczne makiety: Szybciej, czysto wizualnie. Każdy ekran w jednym stanie, bez interakcji.

**Claude asked:** Skąd mam wziąć style — czy mogę dostać kod?
- Odtwórz ze screenów: Zrekonstruuję paletę, typografię i spacing z tego, co widzę na zrzutach. Będzie bardzo blisko, ale nie co do piksela — kilka wartości zgadnę.
- Podepnę folder z repo: Klikniesz "Add folder" w aplikacji Claude i wskażesz projekt. Wyciągnę prawdziwe tokeny (kolory, fonty, radiusy, wysokości kontrolek) i makieta będzie 1:1 z produkcją.

## Human

w popularnym miedzyczasie - powiedz ktory screen dac i daj prompt do google stitch zeby też zrobil prototyp

## Assistant

Zabieram się za makietę. Odtwarzam paletę i typografię ze zrzutów — ciemny teal, złote akcenty, serif w nagłówkach.

_[Claude used Bash]_

_[Claude used SendUserMessage]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Skill]_

_[Claude used Artifact]_

_[Claude used SendUserMessage]_

_[Claude used Agent]_

Recenzja wyłapała kilka realnych rzeczy — poprawiam.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Artifact]_

Poprawione, ten sam link — odśwież: **https://claude.ai/code/artifact/244cfcf2-a6da-4888-849e-6dd74894fd24**

Co się zmieniło po drugim przejściu:

**Realne bugi w prototypie** — modal działu miał wspólny stan pigułek między „Inteligentną sesją" a „Nauką klasyczną", więc klikając 25 w jednej zapalałeś 25 w drugiej. W chudym modalu podpis „2 pytania CEM + 8 autorskich" nie przeliczał się po zmianie liczby pytań. Przy zmianie źródła zaznaczona pigułka mogła zostać wybrana i jednocześnie przekreślona. Wszystko trzy naprawione, plus pytania w sesji są teraz klikalne.

**Liczby, które się nie zgadzały** — karta trafności twierdziła „71% na 29 pytań", co arytmetycznie nie istnieje. Przy okazji przepiąłem ją na **Stomatologię zachowawczą**, bo pokazywanie skuteczności 64% dla przedmiotu, który na sąsiednim artboardzie ma 0% opanowania, było niespójne. Pod siatką działów doszła linijka „Pokazano 9 z 16 działów" — bez niej sumy z kafli nie schodziły się z licznikiem 383 w nagłówku.

**Merytoryka** — w pytaniu autorskim dystraktor E brzmiał „okostnowo-dziąsłowe", a to nazwa, której nie ma w nomenklaturze. Zmienione na **zębodołowo-dziąsłowe**, czyli realną grupę włókien. Klucze (D w pytaniu CEM, B w autorskim) są czyste, żaden dystraktor się nie broni jako druga poprawna.

**Czytelność** — podpisy niosące treść siedziały na 11.5px w kolorze o kontraście 2.4:1, czyli poniżej progu WCAG. Podniesione. Ekran przedmiotu przycinał ostatni rząd kafli, artboard urósł do 1560 px.

Jedyne, czego nie ruszyłem, choć recenzja proponowała: **kolejność pigułek `10 25 50 ∞ 5`** i skrót **„Periodont."** w breadcrumbie — bo tak masz w produkcji i makieta ma się zgadzać z tym, co już istnieje, a nie z tym, co ładniejsze.

## Human

oooo kuuuuuuuuuurwa.

## Assistant

Zakładam, że to to dobre „kurwa" 😄

Jak nie — mów, co nie siedzi, poprawię. A jak tak, to naturalne następne kroki są dwa:

1. **Migracja schematu** — `source`, `cem_session`, `canonical_id`, `repeat_count` i postęp per źródło. To zrobiłbym pierwsze, jeszcze zanim dostaniesz plik od CEM, bo dopisanie tego później to migracja danych i płacz.
2. **Import bazy CEM** — jak masz już arkusze w jakiejkolwiek formie (PDF, TXT, cokolwiek), mogę przepuścić je przez fabrykę/eksport i wypluć SQL zgodny z tym schematem, razem z deduplikacją powtarzalnych.

Co bierzemy?

## Human

Cursor będzie wiedział, jak zmieniać i robić na produkcji. 

To co potrzebujemy oprócz architektury to to, żeby przygotował placeholdery pod pytania z CEM. Bazę tematyczną mamy, dane przedmioty dzielimy na tematy wg książki. jak bedziemy zaciągać - będziemy dawać im etykietę który to był rok (zliczanie numerem egzaminu) jak również i nasze - dorzucanie do konkretnych tematów z książki. 

Więc - pisz proszę pełen plan implementacji do cursora, ja mu będę wrzucał, on ma robić :D

## Assistant

Zanim napiszę plan — muszę zobaczyć, jak wygląda Wasz obecny schemat, żeby nie wymyślać nazw tabel.

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

Mam wszystko, czego potrzebowałem: `ARCHITECTURE.md`, konwencje schematu i format ID z fabryki. Piszę plan.

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Dwa realne bugi w moim własnym planie — Postgres je potwierdził. Poprawiam.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

**Claude shared: PLAN-CEM.md**

_[Claude used Bash]_

_[Claude used Projects]_

Plan gotowy — plik wyżej, plus zapisany w Projekcie jako `claude/PLAN-CEM-IMPLEMENTACJA.md`, żebyś go miał w każdej następnej sesji.

**Pięć faz, każda z osobnym promptem do wklejenia.** Nie wklejaj dwóch naraz.

Wyciągnąłem realne nazwy z `ARCHITECTURE.md` i `ldek-eksport/references/schemat.md`, więc plan mówi o `topic_mastery_cache`, `buildAntaresInteligentnaSession.ts` i `refresh_topic_counts`, a nie o wymyślonych tabelach. Cursor dostaje ścieżki, nie ogólniki.

**Trzy decyzje, które warto, żebyś świadomie zaakceptował:**

**Pytania CEM dostają własną przestrzeń ID — `cem-23j-087`, nie `per-01-042`.** To jest sedno całej „placeholderowości". Wasze ID koduje temat, a pytanie z arkusza nie wie jeszcze, do którego tematu należy. Gdyby dostało ID tematowe, po zmapowaniu trzeba by je przenumerować — a `questions.id` jest kluczem obcym w `user_question_progress`. Przenumerowanie = skasowanie historii FSRS użytkowników. Przy ID opartym o arkusz `topic_id` to zwykły `UPDATE`, a powtórny import tego samego arkusza jest idempotentny za darmo.

**Poczekalnia zamiast `topic_id IS NULL`.** Jeden temat `INBOX-PER` na przedmiot, `is_inbox = true`, wykluczony ze wszystkiego poza panelem mapowania. Dzięki temu arkusz wjeżdża do bazy tego samego dnia, w którym go dostaniecie, i jest niewidoczny dla studenta.

**Powtarzalność przez tabelę wystąpień, nie duplikaty.** Jedno pytanie = jeden wiersz, N wystąpień w `cem_question_occurrences`. Stąd `repeat_count`, stąd badge „Powtarzało się 3×", stąd całe „Egzaminy CEM" jako `SELECT` po sesji.

**Postawiłem lokalnego Postgresa 16 i przepuściłem przez niego całą migrację** na makiecie Waszego schematu. Wyszły dwa bugi w moim własnym SQL-u:

`abs(hashtext(id))` **wywala migrację**, jeśli którykolwiek `id` zahashuje się na `-2147483648` — `abs()` w `int4` rzuca wtedy „integer out of range". Szansa mikroskopijna, skutek: migracja pada w połowie na losowym wierszu. Rzutowanie na `bigint` załatwia sprawę.

`refresh_topic_counts` napisany podzapytaniem z `GROUP BY` **nie zeruje** licznika tematu, który stracił wszystkie pytania — temat wypada z wyniku i zostaje ze starą liczbą. To jest dokładnie przypadek poczekalni po zmapowaniu ostatniego pytania, czyli najczęstsza operacja w tym module. Przepisane na `CROSS JOIN LATERAL`, przetestowane, zeruje poprawnie.

Obie pułapki są w checkliście §8, żeby Cursor ich nie odtworzył.

**Sekcja 9 to siedem pytań, na które musisz odpowiedzieć zanim ruszy Faza 0.** Najważniejsze dwa: czy `questions.difficulty` istnieje na produkcji (`ARCHITECTURE.md` mówi tak, konwencje eksportu mówią, że usunięta — sprzeczność), i **co z wyjaśnieniami**. CEM publikuje pytania i klucz, ale nie wyjaśnienia — a wyjaśnienie jest tym, za co studenci płacą. Dodałem `explanation_status` i przepływ `missing → draft → reviewed`, ale decyzja, czy serwować takie pytanie z adnotacją „w przygotowaniu", czy trzymać wyłączone, jest biznesowa, nie techniczna.

Zacznij od Fazy 0. Jest odwracalna, niewidoczna dla użytkownika i to ona decyduje, czy reszta będzie łatwa.

[attachment: PLAN-CEM.md]

## Human

a mozemy mu dawac prompty? napisz mi dokument z samymi promptami krok po kroku xD

## Assistant

Jasne, że możemy — Cursor lubi krótkie, zamknięte zadania. Robię dokument, gdzie każdy krok to jeden gotowy blok do skopiowania.

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR.md**

_[Claude used Projects]_

Masz — 16 kroków, każdy to jeden blok w ``` do zaznaczenia i wklejenia. Też w Projekcie, jako `claude/PROMPTY-CURSOR-CEM.md`.

**Jedno musisz zrobić ręcznie, zanim zaczniesz:** wrzuć `PLAN-CEM-IMPLEMENTACJA.md` do repo jako `docs/PLAN-CEM.md` i zacommituj. Kilka promptów odwołuje się do sekcji planu, a Cursor czyta pliki z repo, nie z Twojej głowy.

**Trzy rzeczy, które celowo wsadziłem między kroki:**

**Kroki kontrolne po każdej fazie** — nie proszą o opis, tylko o surowe wyniki zapytań i screeny. Cursor, jak każdy model, ma tendencję do pisania „zaimplementowałem i przetestowałem", kiedy nie przetestował. Krok kontrolny kończy się zdaniem *„punkty bez dowodu traktuję jako niezrobione"* i to zdanie robi więcej roboty niż połowa reszty dokumentu.

**Dwie [BRAMKI]** — po rekonesansie i po Fazie 0. Tam się zatrzymujesz i patrzysz, czy rzeczywistość zgadza się z planem. Najważniejsza jest ta pierwsza: jeśli okaże się, że `questions.difficulty` jednak istnieje albo `subject_id` wyglądają inaczej, poprawimy plan **zanim** wejdzie migracja, a nie po.

**Prompty awaryjne** na końcu. Ten na rozjechane liczniki ma gotową diagnostykę SQL — wklejasz i od razu widzisz, które tematy kłamią. Ten na „wyszedłeś poza zakres" jest najczęściej potrzebny, bo agenty kochają refaktoryzować przy okazji.

**Podzieliłem fazy na po dwa kroki** (migracja osobno od funkcji, filtr osobno od badge'y). Nie z pedanterii — Cursor przy dużym zakresie zaczyna improwizować mniej więcej w połowie zadania i zostawia po sobie połowicznie zrobione rzeczy w plikach, których nie sprawdzasz. Mniejszy zakres to mniejsza powierzchnia na wpadkę i łatwiejsze cofanie.

Krok 2 i 3 mają cały SQL wklejony dosłownie, z komentarzami *dlaczego akurat tak* — plus zdanie „ten SQL jest przetestowany na PostgreSQL 16, jeśli się nie wykona to zgłoś błąd, nie napraw go po swojemu". Bez tego jest realna szansa, że Cursor „ulepszy" `CROSS JOIN LATERAL` z powrotem na `GROUP BY`, bo tak ładniej wygląda — i wrócimy do buga, który wczoraj znalazłem.

[attachment: PROMPTY-CURSOR.md]

## Human

feedback krok1:

## Human

[Request interrupted by user]

## Human

feedback krok1:

Stan na produkcji (projekt **Kurs na LDEK**, `unfcpipxraiyacyzqanh`) i na `rg` w repo. Nic nie zmieniałem.
### 1. `questions.difficulty`
**Na produkcji kolumny nie ma.** `information_schema.columns` dla `public.questions` zwraca pustkę przy `column_name = 'difficulty'`. Pełna lista kolumn w prod: `id`, `topic_id`, `text`, `options`, `correct_option_id`, `explanation`, `source_exam`, `source_code`, `image_url`, `is_active`, `created_at`, `question_type`, `timer_seconds`, `learning_outcome`, `correct_order`, `hotspots`, `drill_questions`, `identify_mode`, `theme_label`, `subtheme_label`, `batch_label`, `disable_option_shuffle`, `tracks`.
| Źródło | Co mówi | Gdzie |
|---|---|---|
| Produkcja | kolumny **nie ma** | `information_schema` (query teraz) |
| `FormatPisaniaPytan.md` | „**NIE ISTNIEJE** w schemacie” | linia 26 |
| `supabase-schema.sql` | nadal `difficulty TEXT DEFAULT 'srednie'` + indeks | linie 168, 184 |
| `docs/ARCHITECTURE.md` | wymienia `difficulty` | linia 141 |
| `docs/SUPABASE.md` | wymienia `difficulty` | linia 140 |
| `docs/KodyPrzedmiotow.md` | wymienia `difficulty` | linia 161 |
| Migracje w repo | **brak** `DROP COLUMN difficulty` | `rg` po `*.sql` — zero trafień |
Prawdziwy stan: **kolumna usunięta na produkcji**, dump i część docs są nieaktualne. W repo nie ma migracji, która to dokumentuje. `difficulty_rating` na `user_question_progress` to FSRS, nie ta kolumna.
### 2. `subjects` gdzie `product = 'ldew'`
Query na produkcji, zgodne z seedem `scripts/2026-08-04-ldew-clinical-subjects-periodontologia.sql` linie 8–20 i tabelą w `FormatPisaniaPytan-LDEW.md` linie 17–30:
| `id` | `name` | `product` |
|---|---|---|
| `ldew-stomatologia-zachowawcza` | Stomatologia zachowawcza | ldew |
| `ldew-endodoncja` | Endodoncja | ldew |
| `ldew-periodontologia` | Periodontologia | ldew |
| `ldew-choroby-sluzowki` | Choroby błony śluzowej jamy ustnej | ldew |
| `ldew-stomatologia-dziecieca` | Stomatologia dziecięca | ldew |
| `ldew-ortodoncja` | Ortodoncja | ldew |
| `ldew-protetyka` | Protetyka stomatologiczna | ldew |
| `ldew-chirurgia-stomatologiczna` | Chirurgia stomatologiczna | ldew |
| `ldew-chirurgia-szczekowo-twarzowa` | Chirurgia szczękowo-twarzowa | ldew |
| `ldew-radiologia` | Radiologia stomatologiczna | ldew |
| `ldew-zdrowie-publiczne` | Zdrowie publiczne | ldew |
| `ldew-orzecznictwo` | Orzecznictwo | ldew |
Jest 12 przedmiotów. W planie CEM seed poczekalni ma 5 i zgaduje m.in. `ldew-zachowawcza` — na produkcji ID to `ldew-stomatologia-zachowawcza`.
### 3. Odczyty tabeli `topics`
**A. `.from("topics")` — aplikacja (`features/`, `lib/`)**
| Plik | Linie |
|---|---|
| `features/shared/server/knnpCatalogCache.ts` | 71 |
| `features/subjects/server/loadSubjectDashboard.ts` | 65 |
| `features/subjects/server/loadKnnpSubjects.ts` | nie pyta sam — woła cache z wiersza wyżej |
| `features/session/api/startSession.ts` | 148, 271, 494 |
| `features/session/server/questionSelection.ts` | 25 |
| `features/session/server/resolveStudySessionTopicId.ts` | 16 |
| `features/session/server/completeSessionPostAntares.ts` | 323, 353 |
| `lib/content/fetchThemeLabelQuestions.ts` | 17 |
| `features/osce/server/loadOsceStation.ts` | 23 |
| `features/osce/server/loadOsceStations.ts` | 46 |
| `features/osce/server/loadTopicSessionData.ts` | 27 |
| `features/osce/server/fetchSimulationStationQuestions.ts` | 43 |
| `features/statistics/server/masteryFromUqp.ts` | 27 |
| `features/admin/server/loadAdminTopicCatalog.ts` | 35 |
| `features/admin/server/loadAdminQuestions.ts` | 110 |
| `features/admin/server/loadAdminReports.ts` | 96 |
| `features/admin/server/adminActions.ts` | 389 |
`recalculateTopicMastery.ts` i `examReadiness.ts` **nie** czytają `topics`.
**B. Join/embed `topics(...)` przy `questions` (też odczyt `topics`)**
| Plik | Linie |
|---|---|
| `features/session/server/loadQuestionsByIdsOrdered.ts` | 25 |
| `features/session/api/loadSessionQuestions.ts` | 87, 113 |
| `features/session/server/sessionSummaryBuilder.ts` | 93 |
| `features/saved/server/loadSavedQuestions.ts` | 32 |
| `features/admin/server/loadAdminQuestions.ts` | 104 |
| `features/admin/server/loadAdminQuestionDetail.ts` | 52 |
| `features/admin/server/loadAdminDiscussions.ts` | 98 |
| `features/admin/server/loadAdminReports.ts` | 134 |
**C. Zapis, nie SELECT:** `features/admin/server/syncTopicQuestionCount.ts:20` (`.update`).
**D. Skrypty** (`.from("topics")`):  
`scripts/export-topic-questions.mjs`, `scripts/normalize-question-list-format.mjs`, `scripts/strip-option-parentheses.mjs`, `scripts/biofizyka-fix-katex-render.mjs`, `scripts/biofizyka-audit-katex-polish.mjs`, `scripts/audit-anatomia-migration.mjs`, `scripts/migrate-anatomia-apply.mjs`, `scripts/insert-anatlek-e2026-1.mjs`, `scripts/insert-anatlek-r2026-1.mjs`, `scripts/insert-hislek-e2026-1.mjs`, `scripts/insert-far-e2026-1.mjs`, `scripts/insert-zaksto-e2026-1.mjs`.
W `app/` zero `.from("topics")`.
### 4. `questions` przy budowie sesji / katalogu
Siatka przedmiotów/tematów **nie** czyta `questions` — licznik idzie z `topics.question_count` (`knnpCatalogCache.ts`, `loadSubjectDashboard.ts`). Pytania ładują się przy starcie sesji (w tym tryb `katalog`).
| Rola | Plik | Linie |
|---|---|---|
| Pula ID po tematach | `lib/content/fetchActiveQuestionsForTopics.ts` | 22 |
| Pula po `theme_label` | `lib/content/fetchThemeLabelQuestions.ts` | 48 |
| Start sesji (resolve subject) | `features/session/api/startSession.ts` | 142, 489 |
| Ładowanie treści kolejki | `features/session/server/loadQuestionsByIdsOrdered.ts` | 23 |
| Pula ANTARES | `features/session/server/buildAntaresInteligentnaSession.ts` | 87 |
| Meta ANTARES | `features/session/server/fetchSessionQuestionMeta.ts` | 70 |
| Reload istniejącej sesji | `features/session/api/loadSessionQuestions.ts` | 85, 111 |
| Mix due/new (przez helper wyżej) | `features/session/server/sessionQuestionMix.ts` | 3, 77 (`rpc due_review_question_ids`) |
| Wybór puli (przez helper) | `features/session/server/questionSelection.ts` | 4, 60 |
| Katalog zapisanych | `features/saved/server/loadSavedQuestions.ts` | 32 (embed) |
| OSCE temat | `features/osce/server/loadTopicSessionData.ts` | 33 |
| OSCE stacje | `features/osce/server/loadOsceStations.ts` | 65 |
| OSCE symulacja | `features/osce/server/fetchSimulationStationQuestions.ts` | 60 |
### 5. `startSession` i `study_sessions.mode`
Typ parametrów nie jest osobnym `export type`. Żyje jako Zod w `features/session/api/startSession.ts` linie 50–60; sygnatura to `input: z.infer<typeof schema>` (linia 74). Pola: `subjectId?`, `mode: "inteligentna" \| "przeglad" \| "katalog"`, `count`, `topicId?`, `questionIds?`, `focusQuestionId?`, `focus?: "due"`. Unia trybów UI: `KnnpSessionMode` w `features/session/types.ts` linia 1. Wywołanie: `features/session/components/SessionPageClient.tsx` linie 90–99.
Zapis `study_sessions.mode`:
| Miejsce | Co wpisuje |
|---|---|
| `startSession.ts:162` i `:171` (retry / explicit IDs) | `inteligentna` → `"nauka"`, inaczej `"egzamin"` |
| `startSession.ts:501` i `:510` (normalny start) | to samo |
| `startSession.ts:473–483` | tryb `katalog` **nie insertuje** wiersza |
| `features/osce/server/createOsceTopicSession.ts:46` | `"osce_topic"` |
Kolumna w docs: `docs/SUPABASE.md` linia 176 (`'nauka' / 'egzamin'`).
### 6. Feature flagi
**Nie ma.** `rg` po `FEATURE_`, `featureFlag`, `feature_flags`, LaunchDarkly/Unleash/GrowthBook/PostHog — zero. Zmienne `NEXT_PUBLIC_*` w kodzie to tylko `NEXT_PUBLIC_SUPABASE_URL` i `NEXT_PUBLIC_SUPABASE_ANON_KEY` (`lib/supabase/client.ts:5–6`, `server.ts:8–9`, `docs/ARCHITECTURE.md:429–430`). Brak konwencji `NEXT_PUBLIC_FEATURE_*`.
### 7. `supabase/migrations`
**Folderu nie ma** (glob `supabase/migrations/**` = 0). Nie ma też par up/down.
Dwie konwencje w repo:
| Wzorzec | Przykład | Gdzie opisane |
|---|---|---|
| Root, stare: `supabase-migrations-<nazwa>.sql` | `supabase-migrations-antares.sql` linia 1 | `docs/ARCHITECTURE.md` linie 86, 433 |
| Bieżące: `scripts/YYYY-MM-DD-kebab-case.sql` | `scripts/2026-08-13-histologia-theme-2026.sql` | `docs/ARCHITECTURE.md` linia 83 (`scripts/` = seedy i migracje) |
Aplikowanie: ręcznie przez Dashboard / CLI (`docs/ARCHITECTURE.md` linia 433). Klientów Supabase trzyma `lib/supabase/`, nie folder `supabase/`.

## Assistant

Rekonesans wywrócił kilka rzeczy w planie — najważniejsze, że kolumna nazywa się `text`, nie `question_text`. Przepisuję migrację i sprawdzam ją na realnym zestawie kolumn.

_[Claude used Bash]_

_[Claude used Bash]_

SQL v2 przechodzi na realnym zestawie kolumn. Piszę dokument z poprawkami.

_[Claude used Bash]_

**Claude shared: POPRAWKI-PO-REKONESANSIE.md**

_[Claude used Projects]_

Świetny rekonesans — dokładnie po to była ta bramka. Wywrócił pięć założeń, a jedno znalezisko może zmienić projekt, więc **nie wklejaj jeszcze KROKU 2.**

**Najpierw KROK 1B — nowy, jest w dokumencie na górze.**

W `questions` **już są kolumny `source_exam` i `source_code`**. To potencjalnie ten sam koncept, który zamierzam dodać jako `source` + `first_seen_session`. Jeśli `source_exam` trzyma nazwę egzaminu, z którego pochodzi pytanie, to dokładanie drugiego mechanizmu obok byłoby budowaniem równoległej prawdy w jednej tabeli — czyli tego, przed czym cały ten plan miał chronić. KROK 1B to siedem zapytań, które to rozstrzygają, plus gotowa interpretacja trzech możliwych odpowiedzi. Wklej i przyślij mi wynik.

**Reszta poprawek, w kolejności ważności:**

**Kolumna nazywa się `text`, nie `question_text`.** Cała moja migracja by się nie wykonała. Poprawione, plus wymuszone cudzysłowy wokół `"text"`, bo to jednocześnie nazwa typu — przetestowałem na Postgresie z realnym zestawem 23 kolumn z produkcji i generowana kolumna `content_hash` na `"text"` działa.

**Jest RPC `due_review_question_ids`** wołane z `sessionQuestionMix.ts`. To funkcja **w bazie**, więc filtr poczekalni dołożony w TypeScripcie jej nie dotyczy — trzeba zmienić samą definicję SQL. To jest dokładnie ten rodzaj miejsca, którego grep po `.ts` nie pokaże jako zapytania, a przez które pytania bez tematu wyciekłyby do powtórek.

**`syncTopicQuestionCount.ts` już aktualizuje `question_count`.** Gdyby został, nadpisywałby licznik i zostawiał `question_count_cem` nieaktualny — cichy rozjazd, który wyjdzie dopiero na froncie. Krok 3 v2 każe mu wołać nowe RPC zamiast własnego `.update`.

**12 przedmiotów LDEW, nie 5**, i `ldew-stomatologia-zachowawcza`, nie `ldew-zachowawcza` — dokładnie ta zgadywanka, którą oznaczyłem w planie. Zamiast poprawiać listę ręcznie **wywaliłem listę w ogóle**: seed poczekalni generuje się teraz `INSERT ... SELECT` z `subjects WHERE product = 'ldew'`. Sprawdzone: 12 wierszy, idempotentne, nie dotyka knnp ani osce, i będzie działać dla przedmiotów, które dojdą w przyszłości.

**Lista plików do KROKU 4 urosła z 6 do 25** — i, co ważniejsze, **nie wszędzie filtr jest pożądany**. Admin musi widzieć poczekalnię, bo tam się mapuje pytania. Rozbiłem to na trzy sekcje: gdzie dołożyć, gdzie świadomie nie dokładać, i osobno ten RPC.

**Feature flag trzeba założyć, nie użyć** — w repo nie ma żadnego mechanizmu. Wsadziłem minimalny `lib/featureFlags.ts` z ostrzeżeniem, że `NEXT_PUBLIC_*` są wstrzykiwane przy buildzie, więc zmiana flagi to redeploy, nie kill switch.

**Bonus:** kazałem Cursorowi przy okazji migracji usunąć `difficulty` z `supabase-schema.sql` i trzech plików docs. To jedyny wyjątek od zasady „nic poza zakresem" — dokumentacja kłamiąca o schemacie jest przyczyną dokładnie tego zamieszania, które właśnie mieliśmy, i póki tam siedzi, następny agent (albo Ty za pół roku) znowu na to wejdzie.

[attachment: POPRAWKI-PO-REKONESANSIE.md]

## Human

Surowy stan z produkcji (`unfcpipxraiyacyzqanh`) i `rg`. Nic nie zmieniałem.
### 1. `source_exam` — GROUP BY (LIMIT 30)
| source_exam | count |
|---|---|
| `null` | 8273 |
| `Egzamin anatomia LEK SUM 2021 (ANATLEK e2021-1)` | 210 |
| `Fizjologia LEK ćwiczenia SUM 2020 (FIZLEK m2020-1)` | 101 |
| `FARMA SUM 2025 lek-dent I termin` | 100 |
| `Egzamin Anatomia, Termin II 24/25 (UMS Zabrze)` | 100 |
| `Egzamin anatomia LEK SUM 2026 (ANATLEK e2026-1)` | 100 |
| `Egzamin farmakologia STOMA SUM 2026 (FARSTO e2026-1)` | 100 |
| `Egzamin farmakologia LEK SUM 2026 (FARLEK e2026-1)` | 100 |
| `LDEK 2020 sesja 1` | 99 |
| `Egzamin Anatomia, Termin I 21/22 (UMS Zabrze)` | 99 |
| `FARMA SUM 2021 stomatologia` | 99 |
| `MediClearn (ZAKLEK mediclearn)` | 99 |
| `FARMA SUM 2021 LEKARSKI` | 98 |
| `Egzamin Anatomia, Termin II 23/24 (UMS Zabrze)` | 97 |
| `FARMA SUM 2018 stomatologia` | 97 |
| `FARMA SUM 2024 stomatologia` | 97 |
| `FARMA SUM 2023 stomatologia` | 96 |
| `Zaliczenie anatomia LEK SUM 2024 (ANATLEK r2024-1)` | 96 |
| `FARMA SUM 2020 LEKARSKI` | 96 |
| `FARMA SUM 2022 LEKARSKI` | 95 |
| `FARMA SUM 2019 stomatologia` | 95 |
| `Egzamin Anatomia, Termin I 24/25 (UMS Zabrze)` | 95 |
| `Egzamin Anatomia, Termin II 22/23 (UMS Zabrze)` | 94 |
| `LDEK 2017 sesja 1` | 94 |
| `Egzamin Anatomia, Termin I 22/23 (UMS Zabrze)` | 93 |
| `Egzamin Anatomia, Termin I 23/24 (UMS Zabrze)` | 93 |
| `LDEK 2019 sesja 2` | 92 |
| `Egzamin SUM 2018 (ZAKSTO z2018-1)` | 90 |
| `Egzamin anatomia LEK SUM 2019 (ANATLEK e2019-1)` | 89 |
| `FARMA SUM 2022 stomatologia` | 88 |
Wartości `ILIKE 'LDEK%'` (osobne zapytanie): **854** pytań, 14 etykiet typu `LDEK 2020 sesja 1` … `LDEK 2023 sesja 3`. `LDEW` / `CEM` w `source_exam` — zero.
### 2. `source_code` — GROUP BY (LIMIT 30)
| source_code | count |
|---|---|
| `null` | 8758 |
| `BIOFIZLEK-e2025-1` | 70 |
| `1` … `28` (pojedyncze numery) | po 14 każde |
Reszta to kody typu `ANATSTO-386`, `HISLEK-e2023-1-282`, `ZAKSTO-843` — rozproszone, więc nie wchodzą w top 30.
### 3. NOT NULL
```
source_exam IS NOT NULL  →  5433
source_code IS NOT NULL  →  4948
total questions          → 13706
```
### 4. Przykłady (5 wierszy)
| id | topic_id | source_exam | source_code | batch_label |
|---|---|---|---|---|
| `ana-cza-043` | `ANA-CZA` | `Egzamin anatomia STOMA SUM 2025 (ANATSTO e2025-1)` | `ANATSTO-386` | `e_anat_sto_2025/1` |
| `eng-u1-169` | `ENG-U1` | `null` | `169` | `e_eng_u1` |
| `eng-u1-170` | `ENG-U1` | `null` | `170` | `e_eng_u1` |
| `eng-u1-171` | `ENG-U1` | `null` | `171` | `e_eng_u1` |
| `ana-zal-033` | `ANA-ZAL` | `Zaliczenie anatomia LEK SUM 2025 (ANATLEK r2025-1)` | `ANATLEK-33` | `r_anat_2025/1` |
Dla porównania etykieta LDEK (inne 5): `HIST-01-001` … `HIST-01-005` mają `source_exam = 'LDEK 2023 sesja 1'` / `'LDEK 2022 sesja 1'` i `source_code = 'HISLEK-e2023-1-282'` itd., `batch_label = null`.
### 5. Gdzie kod czyta / zapisuje
**Czytane (runtime):**
| Plik | Linie | Co |
|---|---|---|
| `features/admin/server/loadAdminQuestionDetail.ts` | 52, 93–94 | SELECT obu kolumn do edytora admina |
| `features/session/server/loadQuestionsByIdsOrdered.ts` | 25 | SELECT **tylko** `source_code` |
| `features/session/api/loadSessionQuestions.ts` | 87, 113 | SELECT **tylko** `source_code` |
| `features/session/lib/mapSessionQuestion.ts` | 10, 36 | mapuje `source_code` → `SessionQuestion.sourceCode` |
| `features/session/types.ts` | 23 | pole `sourceCode` na typie sesji |
| `features/notifications/lib/questionEditFieldLabel.ts` | 11–12 | etykieta pola w notyfikacji o edycji |
| `messages/pl.json` | 776–777 | `"termin egzaminu"` / `"numer pytania"` (to samo `en`/`uk`/`ru`) |
| `features/admin/components/AdminQuestionEditsTable.tsx` | 36–37 | etykiety w tabeli historii edycji |
`source_exam` **nie jest** brane w zapytaniach sesji. Student nigdy go nie dostaje.
**Zapisywane (runtime):**
| Plik | Linie |
|---|---|
| `features/admin/server/adminActions.ts` | 161–162 (zod), 196–197 (diff), 281–282 (UPDATE) |
| `features/admin/components/AdminQuestionEditor.tsx` | 35–36, 53–54, 223–224, 432–449 |
**Zapisywane (importy, nie UI):** `scripts/insert-anatlek-e2026-1.mjs:82–84`, `insert-anatlek-r2026-1.mjs:146–148`, `insert-far-e2026-1.mjs:88–90`, `insert-zaksto-e2026-1.mjs:71–73`, `insert-hislek-e2026-1.mjs:88–90`, `scripts/ts-to-sql.mjs:192–224`, `scripts/export-topic-questions.mjs:91–116`, `scripts/phum-gen-backup.mjs` / `phum-gen-restore.mjs`, plus payloady w `exports/*.json` i `exports/*.sql` (setki/tysiące linii INSERT).
Definicja w docs: `FormatPisaniaPytan.md:18–19`, `docs/SUPABASE.md`, `supabase-schema.sql:169–170`.
### 6. Czy UI to pokazuje studentowi?
**Nie.** `sourceCode` ląduje na obiekcie sesji i nigdzie dalej nie jest renderowane (`rg` po `features/session` i `features/shared` — tylko typ + mapper). `source_exam` w ogóle nie wchodzi do sesji.
Jedyny widok to **panel admina**: dwa pola tekstowe „Termin egzaminu (source_exam)” i „Numer pytania (source_code)”, placeholdery `np. LDEK wiosna 2024` i `np. 12` (`AdminQuestionEditor.tsx:432–449`). Student po edycji może dostać notyfikację ze słowami „termin egzaminu” / „numer pytania”, bez wartości.
### 7. Pozostałe kolumny — po zdaniu
- **`batch_label`** — kod wsadu fabryki (`e_per_2026/1`, `e_zac_2026/caly-rozdzial`); czytany/edytowany tylko w adminie (`loadAdminQuestionDetail`, `AdminQuestionEditor`, `adminActions`), student i ANTARES tego nie filtrują.
- **`theme_label`** — dwa znaczenia w jednych danych: rok kafelka wirtualnego (`2025`/`2026`, filtr puli w `fetchThemeLabelQuestions.ts:51` + `virtualThemeTopics.ts`) albo szeroki temat anatomiczny (`Ośrodkowy układ nerwowy`); poza tym admin.
- **`subtheme_label`** — węższy opis treści (`Nerka`, `Opłucna`); tylko admin (`AdminTopicAssignmentFields.tsx:174`), nikt w sesji tego nie czyta.
- **`tracks`** — tablica kierunku (`stomatologia`/`lekarski`); `NULL` = oba; filtruje pulę pytań w `questionTracksOrFilter` (`fetchActiveQuestionsForTopics.ts:29`, `loadQuestionsByIdsOrdered.ts:30`, `buildAntaresInteligentnaSession.ts:91`). Lustro tej samej idei jest też na `topics.tracks`.
---
**Wprost:** `source_exam` trzyma właśnie informację „z jakiego egzaminu pochodzi to pytanie” — wolny tekst nazwy źródła. Są tam i kolokwia uczelniane (SUM anatomia, FARMA, MediClearn), i etykiety `LDEK 2023 sesja 1`. To ten sam *sens* co sesja CEM, ale nie ten sam *model*: jedna luźna etykieta na wiersz, bez FK, bez powtórzeń, bez enumu `own`/`cem`, i już zajęta przez 5433 pytań KNNP. `source_code` to numer/kod w tym źródle, nie pochodzenie.

## Assistant

To zmienia projekt — i to na lepsze. Sprawdzam kilka rzeczy na bazie, zanim napiszę poprawkę.

_[Claude used Bash]_

_[Claude used Bash]_

Werdykt jest jednoznaczny i zmienia jedną decyzję w planie. Piszę poprawkę.

_[Claude used Bash]_

**Claude shared: POPRAWKA-2-SOURCE-EXAM.md**

_[Claude used Projects]_

Bramka spełniła swoje zadanie — dobrze, że nie odpaliliśmy migracji.

**Werdykt: `source_exam` to ten sam sens, inny model.** Wolny tekst zamiast FK, bez enumu, bez powtórzeń — ale znaczy dokładnie „skąd pochodzi to pytanie". Gdybyśmy dołożyli `source` obok i zostawili tamto własnemu życiu, mielibyśmy dwie prawdy o tym samym w jednej tabeli. Czyli to, przed czym cały plan miał chronić. Więc **nie dokładamy drugiego konceptu — normalizujemy istniejący i backfillujemy z tego, co już jest.**

**Trzy rzeczy z tego wynikają, każda zmienia migrację:**

**Enum ma trzy wartości, nie dwie.** W bazie są trzy pochodzenia: fabryka (8273), CEM (854), kolokwia uczelniane (4579 — SUM, UMS, MediClearn). Przy dwóch wartościach te 4579 musiałoby wylądować w `own`, a to jest **kłamstwo widoczne w UI**, bo segment nazywa się „Autorskie". Trzecia wartość kosztuje jedno słowo w migracji. Dla LDEW nic się nie zmienia — te przedmioty mają zero uczelnianych, więc filtr zostaje trzysegmentowy. Dla KNNP dostajesz przy okazji gotowy mechanizm na „Egzaminy uczelniane”.

**Masz już 854 pytania CEM — ale to nie są całe arkusze.** 854 na 14 etykiet to średnio **61 na sesję**, a arkusz ma ~200. To fragmenty. Konsekwencja: **Faza 4 „rozwiąż cały arkusz na czas" na tych danych nie zadziała** — zadziała tylko próba generalna z losowej puli. Dlatego backfillowane sesje wchodzą z `is_published = false` i lista „Egzaminy CEM" będzie pusta do pierwszego prawdziwego arkusza. To poprawne zachowanie, nie bug, i napisałem to wprost w prompcie, żeby nikt tego nie „naprawił".

Realna wartość backfillu jest inna, ale też duża: **dostajesz prawdziwe dane CEM do przetestowania całego mechanizmu** — filtra, badge'y, rezerwy, statystyk — zanim przyjdzie pierwszy arkusz LDEW. Plus przestajesz kłamać o pochodzeniu 5433 pytań.

**`source_code` nie nadaje się na numer pytania w arkuszu.** `HISLEK-e2023-1-282` — arkusz ma 200 pytań, więc 282 to licznik wewnętrzny, nie pozycja. Gdzie indziej to gołe `169`. Dlatego `question_number` staje się nullowalny, a klucz główny przenosi się na `(sesja, pytanie)` z unikalnością numeru wymuszoną tylko tam, gdzie numer w ogóle jest. Bez tego backfill by się nie wykonał.

**Przetestowałem regex na Twoich realnych etykietach.** `Egzamin anatomia LEK SUM 2021` poprawnie **nie** łapie się jako CEM, mimo że zawiera „LEK" — to była realna pułapka. `LDEK 2024 sesja 1` i `LDEW 2024 sesja 1` dają różne `short_code` (`d24s1` / `w24s1`), bo pierwsza wersja skracania dawała kolizję na kolumnie UNIQUE. Cały backfill przeszedł na makiecie z Twoimi danymi, razem z raportem duplikatów, który poprawnie wyłapał to samo pytanie w dwóch sesjach.

**I jedno ostrzeżenie, które podkreśliłem w prompcie trzy razy:** raport duplikatów ma być **raportem, nie akcją**. To samo pytanie w LDEK 2020 i LDEK 2023 to dziś dwa wiersze, każdy z własną historią FSRS u użytkowników. Automatyczne scalenie kasuje komuś postęp. Decyzję podejmiesz Ty, jak zobaczysz skalę.

[attachment: POPRAWKA-2-SOURCE-EXAM.md]

## Human

no to moge dostac prompty? xD

## Assistant

Masz rację, że trzy dokumenty to za dużo. Robię jeden scalony — i najpierw domykam kanoniczny SQL, żeby wkleić zweryfikowaną wersję.

_[Claude used Bash]_

Kolejność kroków była zła — backfill woła funkcję, która powstaje krok później. Poprawiam sekwencję i weryfikuję.

_[Claude used Bash]_

Wszystko zielone. Składam jeden dokument, wstrzykując do niego dokładnie ten SQL, który przeszedł testy.

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

Jeden plik, 16 kroków, od góry do dołu. **Poprzednie trzy dokumenty z promptami są nieaktualne — nie wracaj do nich**, wszystko jest tutaj już poprawione. `PLAN-CEM-IMPLEMENTACJA.md` zostaje, ale jako uzasadnienia, nie instrukcje.

Zaczynasz od **KROKU 2**. Kroki 0, 1 i 1B masz odhaczone w tabelce na górze.

**Przy składaniu wyszedł jeszcze jeden bug — w kolejności kroków.** Backfill wołał `refresh_cem_repeat_counts()`, a ta funkcja powstawała krok *później*. Odpalony w kolejności z poprzedniego dokumentu wywaliłby się na ostatniej linii, po wykonaniu trzech `UPDATE` na produkcji. Nowa kolejność w Fazie 0 jest sztywna i napisana wprost na górze pliku: **migracja → funkcje → poczekalnie → backfill**. Przepuściłem całą sekwencję w tej kolejności przez Postgresa, od pustej bazy, i wyszło: `own 3 / cem 2 / uczelnia 1`, 12 poczekalni, 3 komentarze na kolumnach, kontrola „source_exam + own = 0" zielona, drugi przebieg backfillu nic nie zmienia.

SQL w krokach 2, 3 i 4 nie jest przepisany ręcznie — **wstrzyknąłem do dokumentu dokładnie te pliki, które przeszły test**. Zero szans na literówkę między testem a tym, co wkleisz.

**Trzy rzeczy, które doszły przy scalaniu, a których nie było w żadnym poprzednim dokumencie:**

W KROKU 11 dopisałem ostrzeżenie, że `own` w zapytaniach to `source = 'own'`, a **nie** `source <> 'cem'`. To wygląda na drobiazg, ale przy trójwartościowym enumie ta druga wersja wrzuca 4579 pytań uczelnianych pod etykietę „Autorskie" — czyli dokładnie to kłamstwo, przed którym trzecia wartość miała chronić.

W KROKU 12 badge musi umieć pokazać pytanie **bez numeru** — backfillowane mają `question_number = NULL`, bo `source_code` nie jest pozycją w arkuszu. Napisałem wprost: „nie wymyślaj numeru". Bez tego dostaniesz w badge'u `nr null` albo, gorzej, halucynowaną liczbę.

W KROKU 7 dołożyłem `tracks`. Import, który je pominie, wyprodukuje pytania **niewidoczne dla połowy użytkowników**, bo `tracks` filtruje pulę w dwóch miejscach silnika. To był mój brak w pierwotnym planie — wyszedł dopiero z rekonesansu.

Leć z KROKIEM 2. Jak wróci wynik kontroli z KROKU 6, przyślij — chcę zobaczyć, czy rozkład `own/cem/uczelnia` zgadza się z przewidywaniem 8273/854/4579.

## Human

Surowe wyniki z produkcji (`unfcpipxraiyacyzqanh`). Kod nie był ruszany.
**1.** `SELECT source, count(*) FROM questions GROUP BY 1;`
| source | count |
|---|---|
| own | 8273 |
| uczelnia | 4579 |
| cem | 854 |
**2.** `SELECT count(*) FROM questions WHERE reserve_bucket IS NULL;`
```
0
```
**3.** `min / max / % >= 70`
```
0 | 99 | 30.3
```
**4.** `SELECT count(*) FROM topics WHERE is_inbox;`
```
0
```
**Nie przechodzi.** Oczekiwane 12. Seed `scripts/2026-08-21-cem-inbox-topics.sql` nie został nałożony (zostawiony celowo, żeby kafelki poczekalni nie weszły do siatki przed filtrem `is_inbox = false`).
**5.** `SELECT id, question_count, question_count_cem FROM topics WHERE is_inbox;`
```
[]
```
**Nie przechodzi** — konsekwencja pkt 4: nie ma wierszy do sprawdzenia zer.
**6.** Test zerowania (transakcja + `ROLLBACK`; leftover: 0 tematów, 0 pytań)
```
after_insert | __ctrl-src | 2 | 0
after_move   | __ctrl-dst | 2 | 0
after_move   | __ctrl-src | 0 | 0
```
Przechodzi. `refresh_topic_counts` ma `CROSS JOIN LATERAL`, nie `GROUP BY`.
---
**7–10 — aplikacja**
Nie mam przeglądarki ani screenshotu produkcji. Poniżej stan z bazy i kodu, nie klikniętej sesji.
**7. Siatka przedmiotów.** `SUM(topics.question_count) = 13666` = liczba aktywnych pytań. Backfill zmienił `source`, nie `topic_id`. Przy 0 poczekalniach filtr `is_inbox = false` w `knnpCatalogCache` nic nie odcina. Liczby powinny być identyczne jak przed migracją.
**8. Sesja inteligentna.** Brak filtra po `source`. Filtr `is_inbox = false` przy 0 inboxach nie zmienia puli. Behawioralnie jak wcześniej — nie odpalałem sesji w UI.
**9. Screenshot poczekalni.** Nie zrobiłem. Przy `is_inbox = 0` kafelka nie ma czego ukrywać. W kodzie studenckim filtr jest (`loadSubjectDashboard`, `knnpCatalogCache`).
**10. KNNP + etykieta LDEK.** Wszystkie 854 `source = 'cem'` siedzą na tematach `product = 'knnp'` (846 aktywnych z `source_exam` w formacie LDEK/LDEW/LEK). Sesja nie filtruje po `source` — te pytania dalej wchodzą do puli. Zmieniło się `source`, nie widoczność.
---
**Nie naprawiam pkt 4/5 w tej turze** — najpierw raport, jak prosiłeś. Naprawa to nałożenie istniejącego seedu inbox (nie zmiana kodu). Po seedzie trzeba sprawdzić pkt 9 na żywo: kafelka poczekalni nie może pojawić się u studenta. Chcesz, żebym nałożył seed?

## Assistant

Rozkład zgadza się co do sztuki — 8273 / 4579 / 854, dokładnie przewidywane liczby. Ale raport odsłonił coś, czego nie przewidziałem, więc najpierw łatam dokument.

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

**8273 / 4579 / 854 — co do sztuki.** Rezerwa 30,3%, licznik zeruje się poprawnie, kontrola „source_exam + own = 0" zielona. Faza 0 stoi.

**Tak, niech nałoży seed — i to właśnie teraz, dokładnie dlatego, że jest pusty.**

Cursor wstrzymał się „żeby kafelki nie weszły przed filtrem", ale sam w punktach 7 i 9 pisze, że filtr już w kodzie jest. Więc powód odpadł. A pusta poczekalnia to **darmowy kanarek**: nie ma w niej ani jednego pytania, więc nie może nic wyciec — może się co najwyżej pokazać pusty kafelek. Jeśli gdziekolwiek w UI studenta wyskoczy „Do przypisania (CEM)", masz dziurę w KROKU 5 znalezioną za zero ryzyka. Jak nałożysz seed dopiero razem z pierwszym arkuszem, ten sam test kosztuje 200 pytań wyciekających do sesji.

**Ale najpierw jedno pytanie kontrolne**, bo Cursor wymienił tylko dwa pliki z filtrem, a lista miała piętnaście plus RPC. Wklej to przed seedem:

```
Zanim nałożysz seed poczekalni — potwierdź, że KROK 5 jest skończony.

1. Wypisz tabelkę: wszystkie miejsca z listy KROKU 5, przy każdym czy filtr
   is_inbox = false jest już w kodzie (plik:linia) czy nie.
2. Osobno i wprost: czy funkcja SQL due_review_question_ids została zmieniona?
   Pokaż jej aktualną definicję (pg_get_functiondef). Filtr w TypeScripcie
   jej nie dotyczy — jeśli jej nie ruszałeś, to jest dziura.
3. Dopiero po tym nałóż scripts/2026-08-21-cem-inbox-topics.sql
   i pokaż SELECT count(*) FROM topics WHERE is_inbox;  -- ma być 12.
4. Potem wejdź w UI jako student i przejrzyj siatkę tematów wszystkich
   12 przedmiotów LDEW. Kafelek "Do przypisania (CEM)" nie może się pojawić
   nigdzie. Jeśli nie masz jak kliknąć — powiedz, a nie zgaduj.
```

Punkty 7–10 Cursor uczciwie oznaczył jako wywnioskowane z bazy, nie zaobserwowane — to dobra postawa i nie mam o to pretensji, ale **punkt 9 trzeba naprawdę kliknąć**, bo to jedyny, którego nie da się wywnioskować z SQL-a.

---

**Teraz rzecz, której nie przewidziałem, a raport ją odsłonił.** Zaktualizowałem plik z promptami, podmień.

Te 854 pytania CEM siedzą **na tematach `product = 'knnp'`**. Gdy w KROKU 14 wejdzie ochrona puli CEM, zadziała globalnie — i studenci KNNP z dnia na dzień stracą dostęp do **~256 pytań**, które widzieli wczoraj. Nie dlatego, że ktoś tak chciał, tylko dlatego, że zaprojektowałem rezerwę pod bazę LDEW, a backfill właśnie oznaczył jako CEM materiał zupełnie innego produktu.

I nie ma dla czego ich rezerwować — KNNP nie ma żadnej próby generalnej, na którą miałyby czekać.

Dopisałem **warunek zerowy**: rezerwa działa tylko wtedy, gdy dla danego produktu istnieje choć jeden **opublikowany** arkusz. Backfillowane sesje mają `is_published = false`, więc dla KNNP rezerwa jest wyłączona sama z siebie — i włączy się automatycznie w dniu, w którym zaimportujecie pierwszy pełny arkusz. Zero konfiguracji, zero pamiętania. Plus test w KROKU 16: pula dostępna studentowi KNNP przed i po musi być identyczna, pokazana zapytaniem, nie deklaracją.

To jest dokładnie ta klasa błędu, o którą chodziło w kroku kontrolnym — nie wyszedłby z żadnego testu jednostkowego, tylko z wiadomości od wkurzonego studenta za trzy tygodnie.

## Human

No tak, ale mi chodzi o to, żeby dotyczyło to tylko modułów Kursu na LDEK, Kursu an LDEW i żeby nei tykać KNNP . no bo co ma biochemia czy histologia do pytan z CEMu? xD w sensie nie wiem, warto mieć dwa moduły do wszystkeigo, np. gdybysmy chcieli z anatomii generować swoje pytania, ale just saying

## Assistant

Dobre pytanie i trafna intuicja — ale z jednym niuansem, który zmienia uzasadnienie. Łatam dokument.

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

Masz rację co do wniosku, ale **jedno założenie muszę Ci sprostować**, bo to zmienia uzasadnienie.

**Histologia ma z CEM-em bardzo dużo wspólnego — i to nie przypadek.** Te 854 pytania na tematach KNNP mają etykietę `LDEK 2023 sesja 1`, `LDEK 2017 sesja 1` i tak dalej. To **naprawdę są pytania z arkuszy LDEK**, wykorzystane jako materiał do przedmiotów podstawowych. Ktoś kiedyś świadomie wziął pytania z historii egzaminu i wsadził je do histologii, bo tam pasowały merytorycznie. Etykieta nie kłamie, backfill oznaczył je poprawnie.

Więc to nie jest tak, że biochemia nie ma nic do CEM-u. To jest tak, że **student biochemii nie ma po co widzieć segmentu „CEM"** — bo w KNNP ta oś go nie interesuje, on się uczy do kolokwium, a nie do egzaminu państwowego.

I to jest inna sprawa niż to, czy dane są prawdziwe.

Stąd zasada, którą wpisałem na górę dokumentu: **dane globalne, funkcja per produkt.**

Kolumna `source` zostaje na wszystkich pytaniach i wszędzie mówi prawdę. Kosztuje zero, jest już wypełniona, i w KNNP jest faktograficznie poprawna. Ale **cała funkcjonalność** — filtr, badge, rezerwa, rozbicie statystyk, sekcja Egzaminy CEM — włącza się wyłącznie przy `product` w `('ldek','ldew')`. W KNNP i OSCE nie zmienia się dosłownie nic.

I to jest dokładnie to Twoje „just saying": gdybyście za rok zaczęli pisać własne pytania do anatomii i chcieli je odróżnić od tych z kolokwiów SUM — **funkcja włącza się jedną stałą w `CEM_PRODUCTS`, bez migracji, bez backfillu, bez dotykania danych.** Dane już tam czekają, poprawnie oznaczone. Właśnie po to warto było zrobić backfill globalnie, a bramkę postawić wyżej.

**Co się zmieniło w dokumencie:**

KROK 10 dostał drugą część — `lib/products.ts` z `isCemProduct()`. Bramkujemy po **`subjects.product`**, nie po `profiles.current_product`, bo produkt przedmiotu jest jednoznaczny, a `current_product` to preferencja użytkownika i może się rozjechać.

Przy okazji kazałem Cursorowi sprawdzić jedną sprzeczność, którą właśnie zauważyłem w dokumentacji: `ARCHITECTURE.md` twierdzi, że `profiles.current_product` przyjmuje `'knnp'/'ldek'`, a `subjects.product` przyjmuje `'knnp'/'osce'/'ldew'`. **`ldek` kontra `ldew` — te dwa zbiory się nie składają.** Zanim oprzemy na tym bramkę, muszę wiedzieć, co jest naprawdę w bazie, bo jak wartości się nie pokrywają, to bramka albo przepuści KNNP, albo zablokuje LDEW.

W KROKU 14 warunek zerowy rozbił się na dwa: bramka produktowa (dla KNNP cała gałąź martwa) i „jest dla czego rezerwować" (nawet w LDEW rezerwa czeka na pierwszy opublikowany arkusz). Dołożyłem też walidację serwerową — `?src=cem` dopisane do URL-a w module KNNP ma być ignorowane, a nie honorowane.

KROK 11 dostał doprecyzowanie, że w KNNP filtra **ma po prostu nie być** — nie wyszarzony, nie z podpisem „niedostępne w tym module", tylko nieobecny.

KROK 16 ma nowy punkt 5c: wejdź w dowolny przedmiot KNNP i pokaż screen, na którym nie ma segmentu, badge'a, rozbicia statystyk ani pozycji w sidebarze.

## Human

No dobra. Ale zobacz. My mamy 2 typy kursów. Dzieciaków, którzy uczą się na anatomii do egzaminu - pierdoli jakiś cem i LDEK. Oni chcą mieć bazę od uczelni z egzaminów na poprzednich latach (my na tej operujemy, nowych nie dajemy). 

Drugi typ - to jest to co chce żebyśmy zrobili, czyli przystaosowanie całego kursu na LDEK

## Assistant

To zmienia obraz — i moja bramka produktowa jest za tępa. Sprawdzam jedną rzecz w danych, zanim to przebuduję.

_[Claude used Bash]_

_[Claude used Bash]_

Wyszła luka: w KNNP te 854 pytania LDEK nie należą ani do „uczelnianych", ani do „autorskich". Poprawiam na zbiór źródeł zamiast pojedynczego.

_[Claude used Bash]_

Model się broni — segmenty się sumują, inwariant trzyma. Wpinam to w dokument.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

To co opisałeś **wywala moją bramkę produktową do kosza** — i dobrze, bo była leniwa.

Ja pomyślałem „KNNP nie potrzebuje tej funkcji, wyłączmy ją tam". A Ty właśnie powiedziałeś, że **KNNP potrzebuje dokładnie tej samej funkcji, tylko z inną osią**:

> „Oni chcą mieć bazę od uczelni z egzaminów na poprzednich latach."

To jest **ten sam filtr**. Student anatomii chce oddzielić „pytania, które realnie były na egzaminie" od reszty. Student przed LDEW chce oddzielić CEM od reszty. Jedno i drugie to jedno pytanie: *pokaż mi tylko to, co naprawdę padło*. Różni się wyłącznie tym, **co dla danego produktu znaczy „naprawdę padło"**.

Stąd nowe pojęcie w planie — **źródło referencyjne produktu**:

| produkt | źródła referencyjne | etykieta segmentu |
|---|---|---|
| `ldek`, `ldew` | `{cem}` | „CEM" |
| `knnp` | `{uczelnia, cem}` | „Z egzaminów" |
| `osce` | `{}` | brak filtra |

**Zwróć uwagę, że KNNP bierze OBA.** To nie przypadek — to naprawia dziurę, którą przy okazji znalazłem. Gdyby KNNP brał tylko `uczelnia`, te 854 pytania z etykietą LDEK nie należałyby **do żadnego segmentu**: ani referencyjne, ani autorskie. Wypadłyby z filtra bez śladu i nikt by nie zauważył, bo w „Wszystkie" nadal by były. Sprawdziłem to na bazie — przy zbiorze `{uczelnia, cem}` liczniki sumują się co do jednego: referencyjne + autorskie = wszystkie, dla obu produktów.

I to jest odpowiedź na Twoje „just saying": **trzecia oś już tam czeka.** W dniu, w którym zaczniecie pisać własne pytania do anatomii, segment „Autorskie" w KNNP zacznie się sam wypełniać. Nic nie trzeba włączać, nie ma migracji, nie ma backfillu — bo `source` już siedzi poprawnie na wszystkich 13706 pytaniach.

**Jedna rzecz zostaje wyłącznie CEM-owa i to jest świadome:** rezerwa puli i sekcja „Egzaminy CEM". Rezerwa istnieje po to, żeby zostawić materiał na próbę generalną **z całego arkusza** — a kolokwium uczelniane nie ma formatu arkusza, który da się odtworzyć na czas. Więc filtr działa w trzech produktach, rezerwa w dwóch. Napisałem to w dokumencie wprost, żeby nie wyglądało na niekonsekwencję.

**Doszedł KROK 4B**, wchodzi po backfillu, przed resztą. Przemianowuje `question_count_cem` → `question_count_ref` i `cem_*` → `ref_*` w cache'u mastery, i wprowadza funkcję SQL `reference_sources(product)`. Robimy to teraz, bo **nic jeszcze tych kolumn nie czyta** — za dwa tygodnie ta sama zmiana kosztowałaby przejście po całym UI.

Jest tam też **test parytetu**, na którym mi zależy: mapa produkt→źródła istnieje w dwóch miejscach (funkcja SQL i stała w TS), a dwie definicje tej samej rzeczy rozjadą się w ciągu miesiąca, jeśli nic ich nie pilnuje. Test porównuje jedno z drugim dla każdego produktu z bazy.

I na koniec **jedno zapytanie, które chcę zobaczyć przed KROKIEM 4B** — rozkład `source` per produkt. Jeśli okaże się, że KNNP jest w 95% uczelniany, to segment „Autorskie" będzie tam pusty i cały filtr nic nie daje. Wtedy zrobimy `knnp: []` i wrócimy do tego, jak dojdą wasze autorskie. Dane rozstrzygną, nie przeczucie.

## Human

Jeszcze raz. Mamy pytania na KNNP. Tam jest podział na lata studiów. Tam dobrze mieć infrastrukture, ale nie wrzucać jej na live.

Jest też kurs na LDEK i kurs na LDEW. Tam insfreastruktuea musi być i działać. KNNP i te egzaminy To dwa różne kursy, pod jedną platformą, ale dwa różne. Mamy zrobiony krok 5 chyba z twojego planu. Więc przygotuj to tak żeby nie wywalić workflow na przedmioty

## Assistant

Rozumiem — i to jest ważne rozróżnienie, którego nie zrobiłem: **infrastruktura ≠ rollout**. Patchuję.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

Teraz łapię — i to jest rozróżnienie, którego wcześniej nie zrobiłem. Mieszałem **infrastrukturę** z **rolloutem**.

W kodzie są teraz dwa osobne pojęcia, których nie wolno mylić:

**`referenceSources(product)`** — infrastruktura. Zdefiniowana dla KNNP też. Liczniki się liczą, `source` jest wypełniony, `ref_*` w cache mastery zbiera dane od pierwszego dnia.

**`isSourceFilterLive(product)`** — rollout. Dziś zawiera wyłącznie `['ldek', 'ldew']`.

Efekt: KNNP ma wszystko policzone w tle i **ani jednego nowego piksela na ekranie**. Włączenie później to dopisanie `'knnp'` do jednej listy i deploy. Bez migracji, bez przeliczania — i, co ważniejsze, **statystyki studenta nie startują wtedy od zera**, tylko od razu pokazują całą jego historię. Gdybym policzył `ref_*` dopiero w dniu włączenia, każdy dostałby wyzerowaną kartę.

**Doszła sekcja „Nienaruszalne — workflow na przedmioty"** — sześć inwariantów, każdy do potwierdzenia zapytaniem albo screenem, nie zdaniem. Wklejasz raz po KROKU 4B i drugi raz po KROKU 13.

Piąty inwariant jest celowo odwrotny do reszty: liczniki dla KNNP **mają** być policzone. Jeśli punkty 1–5 przechodzą, a szósty daje zero, to znaczy, że Cursor zrobił za dużo i wyłączył też infrastrukturę.

**I jedna pułapka, którą znalazłem przy okazji — trafia dokładnie w to, o co prosiłeś.**

Karta przedmiotu pokazuje **„383 pytania · 16 działów"**. Ten drugi licznik to `COUNT` po tematach. Poczekalnia **jest tematem**. W momencie nałożenia seeda periodontologia zrobi się „17 działów", jeśli to zliczanie nie ma warunku `is_inbox = false`.

I to jest inne miejsce w kodzie niż `SELECT` listy tematów — lista może już filtrować poprawnie (KROK 5 to załatwił), a licznik nie, bo to osobne zapytanie albo `.length` na innej tablicy. Kafelka nie zobaczysz, ale liczba się zmieni na wszystkich dwunastu przedmiotach LDEW naraz.

Dlatego **wydzieliłem zaległy seed jako KROK 3b** z osobnym promptem, który każe najpierw znaleźć każde miejsce liczące działy, zrobić snapshot liczników **przed**, nałożyć seed, i porównać **po**. Plus potwierdzić, że RPC `due_review_question_ids` faktycznie został zmieniony — bo z KROKU 5 nie wiem, czy Cursor go dotknął, a filtr w TypeScripcie tej funkcji nie dotyczy.

Kolejność od teraz: **3b → 4B → sekcja z inwariantami → 6**.

## Human

Surowe wyniki z produkcji. Kod nie był ruszany.
**1.** `SELECT source, count(*) FROM questions GROUP BY 1;`
| source | count |
|---|---|
| own | 8917 |
| uczelnia | 4579 |
| cem | 854 |
**2.** `SELECT count(*) FROM questions WHERE reserve_bucket IS NULL;`
```
0
```
**3.** `min / max / % >= 70`
```
0 | 99 | 33.4
```
W okolicach 30. Wcześniej było 30.3; skok przez nowe `own` (inne `id` → inny `hashtext`).
**4.** `SELECT count(*) FROM topics WHERE is_inbox;`
```
0
```
**Nie przechodzi.** Oczekiwane 12. Seed `scripts/2026-08-21-cem-inbox-topics.sql` nadal nie jest nałożony (front na `main` nie ma jeszcze filtra `is_inbox`).
**5.** `SELECT id, question_count, question_count_ref FROM topics WHERE is_inbox;`
```
[]
```
**Nie przechodzi** — konsekwencja pkt 4.
**6.** Test zerowania (`BEGIN` + `ROLLBACK`; leftover 0/0)
```
after_insert | __ctrl-src | 2 | 0
after_move   | __ctrl-dst | 2 | 0
after_move   | __ctrl-src | 0 | 0
```
Przechodzi. Funkcja ma `CROSS JOIN LATERAL`, nie `GROUP BY`.
---
**7–10 — aplikacja**
Nie mam jak kliknąć UI. Nie zgaduję screenshotów.
**7.** `SUM(topics.question_count) = 14310` = liczba aktywnych. Formuła siatki ta sama. Bezwzględne liczby **nie** są identyczne z pierwszym pomiarem migracji (`own` 8273 → 8917) — doszła treść fabryki, nie przesunięcie `topic_id`.
**8.** Sesji inteligentnej nie odpalałem. W kodzie studenckim nie ma filtra po `source`; przy 0 inboxach pula się nie zmienia.
**9.** Screena nie ma. Przy `is_inbox = 0` kafelka poczekalni nie istnieje.
**10.** 846 aktywnych `cem` na tematach `product = 'knnp'`. Sesja nie filtruje po `source` — etykieta LDEK zmieniła `source`, nie widoczność. Nie odpalałem sesji w UI.
---
Pkt 4 i 5 padają z tego samego powodu co ostatnio. Nie nakładam seedu w tej turze.

## Assistant

Coś nie gra z rozkładem rezerwy — 33,4% przy 14 350 wierszach to nie jest szum. Sprawdzam.

_[Claude used Bash]_

Znalazłem. To nie jest szum — **8,9 sigma, i praktycznie wszystkie 644 nowe pytania wpadły do rezerwy.** Łatam to strukturalnie.

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

**Cursor ma rację, że nie nakłada seeda** — a jego uzasadnienie jest lepsze niż moje. Filtr `is_inbox` nie jest na `main`, więc dwanaście pustych kafelków weszłoby studentom na produkcję. Kolejność jest odwrotna niż napisałem: **najpierw merge KROKU 5 na main, potem seed.** Zaktualizowałem to w KROKU 3b.

Ale w tym raporcie jest coś, czego Cursor nie zgłosił jako problemu, bo brzmiało niegroźnie.

**„W okolicach 30. Wcześniej było 30,3; skok przez nowe `own`" — to nie jest wyjaśnienie, to jest bug.**

Przy 14 350 wierszach odchylenie standardowe dla proporcji 30% wynosi **0,38 punktu procentowego**. Obserwowane 33,4% to **8,9 sigma**. Prawdopodobieństwo, że to przypadek: rząd 10⁻¹⁹. Losowy hash tak nie skacze.

Policzyłem, gdzie to poszło: w rezerwie było ~4152 pytań, teraz ~4792. Przyrost **640**. Nowych pytań: **644**. Czyli **praktycznie każde nowe pytanie dostaje bucket ≥ 70**.

I to jest **mój błąd projektowy**, nie Cursora. Napisałem `reserve_bucket` jako jednorazowy `UPDATE` w migracji i nie dałem kolumnie żadnego mechanizmu, który pilnowałby jej przy kolejnych insertach. Zadziałało raz, na istniejących danych, i cicho przestało działać przy pierwszym nowym wsadzie z fabryki.

Dziś to nieszkodliwe, bo rezerwa dotyczy tylko `source = 'cem'`, a te 644 to `own`. Ale **mechanizm jest zepsuty i przy pierwszym imporcie arkusza CEM zepsułby rzecz, dla której w ogóle istnieje.**

**Naprawiam u źródła, nie łatką.** `reserve_bucket` staje się kolumną **generowaną**:

```sql
ADD COLUMN reserve_bucket smallint
GENERATED ALWAYS AS ((abs(hashtext(id)::bigint) % 100)::smallint) STORED;
```

Sprawdziłem, że to przejdzie: `hashtext` jest oznaczony jako `IMMUTABLE` (`pg_proc.provolatile = 'i'`), więc Postgres pozwala go użyć w wyrażeniu generującym. Przetestowałem lokalnie — insert **bez** podania kolumny przechodzi i liczy się sam, a próba nadpisania kończy się błędem `column can only be updated to DEFAULT`.

Czyli od tej migracji **żadna ścieżka importu nie jest w stanie wstawić złej wartości**, nawet jeśli o kolumnie nie wie. To jest różnica między „pamiętajmy, żeby wszędzie to liczyć" a „nie da się tego zrobić źle".

Jedna konsekwencja, którą trzeba obsłużyć: jeśli któryś skrypt fabryki **wstawia** tę kolumnę, po zmianie zacznie się wywalać. To zamierzone — głośna awaria zamiast cicho złego bucketa — ale w prompcie jest `rg`, który to znajdzie, i polecenie usunięcia. Zmieniłem też KROK 7, żeby importer CEM jej nie ustawiał.

Wrzuciłem to jako **4B-B**, w tym samym PR-ze co źródła referencyjne, bo obie zmiany dotyczą kolumn, których jeszcze nic nie czyta. Za dwa tygodnie ta sama poprawka kosztowałaby przejście po całym UI.

W prompcie jest też zapytanie rozstrzygające — `WHERE reserve_bucket IS DISTINCT FROM (wzór)` — które powie dokładnie, ile wierszy jest krzywych i kto je wstawił. Chcę zobaczyć jego wynik, bo to potwierdzi diagnozę albo pokaże, że przyczyna jest inna niż zakładam.

## Human

### Diagnostyka (przed zmianą)
**1. niezgodne**
```
637
```
**2. wartości niezgodnych**
| reserve_bucket | count |
|---|---|
| 90 | 637 |
**3. kto wstawił**
| batch_label | source | count |
|---|---|---|
| e_end_2026/1 | own | 637 |
Wstawione `2026-08-21 08:29 UTC`, tematy `END-01`…`END-24`. Sztywne `90` (rezerwa ≥ 70), nie hash.
**4. DEFAULT / trigger**
```
column_default: null
is_nullable: NO
```
```
tgname: questions_refresh_topic_count
```
Brak DEFAULT. Jedyny trigger to licznik tematu — nie bucket.
**5. `rg -n "reserve_bucket"` (sql/js/ts/py)**
```
scripts/2026-08-21-cem-source.sql:9:   ADD COLUMN reserve_bucket smallint
scripts/2026-08-21-cem-source.sql:17: SET reserve_bucket = (abs(hashtext(id)::bigint) % 100)::smallint
scripts/2026-08-21-cem-source.sql:18: WHERE reserve_bucket IS NULL;
scripts/2026-08-21-cem-source.sql:20: ALTER COLUMN reserve_bucket SET NOT NULL
scripts/2026-08-21-cem-source-down.sql:43: DROP COLUMN reserve_bucket
```
W repo i w fabryce (`to_sql.py`, `build-far-e2026-1.py`, `export-topic-questions.mjs`) **żaden INSERT nie wymienia tej kolumny**. Nie było czego wycinać z generatorów.
637 wierszy weszło poza gitem: po `SET NOT NULL` bez DEFAULT insert musiał podać wartość, więc wsad endodoncji dostał placeholdera `90`. `hashtext` jest `IMMUTABLE` (`provolatile = 'i'`).
---
### Migracja
Nałożone: `scripts/2026-08-21-reserve-bucket-generated.sql`  
Down: `scripts/2026-08-21-reserve-bucket-generated-down.sql`
### Po migracji
```
niezgodne: 0
% >= 70:   30.3
```
Insert **bez** kolumny (dodałem `explanation` — jest `NOT NULL`; reszta jak w teście):
```
__test-gen-001 | reserve_bucket=46 | wzor=46
```
`ROLLBACK` — leftover 0.
Insert **z** `reserve_bucket=90`:
```
ERROR: 428C9: cannot insert a non-DEFAULT value into column "reserve_bucket"
DETAIL: Column "reserve_bucket" is a generated column.
```
To zamierzone. Kolejny wsad endodoncji z jawnym `90` wywali się głośno — trzeba usunąć tę kolumnę z INSERT-a, nie z generatora w repo (go tam nie ma).

## Assistant

Diagnoza potwierdzona co do wiersza — i przyczyna jest po mojej stronie. Ale w punkcie 4 jest coś, czego nie zauważyliśmy.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md, ldek-eksport.skill**

_[Claude used Projects]_

Diagnoza trafiona co do wiersza: **637 pytań, wszystkie `reserve_bucket = 90`, batch `e_end_2026/1`.** Endodoncja.

I łańcuch przyczynowy jest teraz w całości widoczny, a zaczyna się u mnie:

**ja dałem `SET NOT NULL` bez `DEFAULT`** → insert musiał podać wartość → generator SQL-a zobaczył wymaganą kolumnę i wpisał stałą `90` → cały wsad wylądował w rezerwie puli → cisza, bo `90 ≥ 70` to poprawna wartość, tylko nieprawdziwa.

Zwróć uwagę na najgorszy element tego łańcucha: **placeholder w kolumnie sterującej algorytmem nie boli od razu.** Gdyby to była kolumna z treścią, ktoś by zauważył w pierwszej sesji. Ta wyszła dopiero z rozkładu statystycznego, trzy dni później, przy okazji zupełnie innej kontroli. Po migracji jest 0 niezgodnych i 30,3% — czyli dokładnie wartość sprzed wsadu endodoncji.

**Ale najciekawszy jest punkt 4 raportu, którego żaden z nas nie skomentował.**

Jest trigger `questions_refresh_topic_count`. Cursor odnotował go jako „nie bucket" i słusznie odłożył — ale to znaczy, że **licznik tematów jest utrzymywany triggerem**, a my przez cały czas mówiliśmy o `syncTopicQuestionCount.ts` i o ręcznym `UPDATE` w batchach. To trzecia ścieżka, o której nie wiedziałem.

I ona ma **dokładnie ten sam problem, który już raz złapaliśmy**: jeśli trigger ustawia tylko `question_count`, to każdy insert, update i delete pytania odświeża jeden licznik i zostawia `question_count_ref` w tyle. Cicho, przy każdej operacji, w nieskończoność.

Dodatkowo mam podejrzenie, którego nie da się rozstrzygnąć bez definicji: czy trigger łapie **`UPDATE topic_id`**. To jest operacja panelu mapowania — przeniesienie pytania z poczekalni do tematu — i musi przeliczyć **oba** tematy, stary i nowy. Trigger napisany naiwnie przeliczy tylko ten z `NEW`.

Stąd **KROK 4B-C** w dokumencie: pokaż definicję, odpowiedz na trzy pytania, przeprowadź test empiryczny w transakcji z `ROLLBACK`. Kończy się zdaniem „nie zakładaj, że trigger to załatwia — pokaż, że załatwia".

---

**Druga rzecz w załączniku: zaktualizowany skill `ldek-eksport`.**

Ten `90` nie wziął się z repo — Cursor sprawdził, w generatorach tej kolumny nie ma. Wziął się z sesji fabryki, która **generowała SQL patrząc na schemat** i posłusznie wypełniła wszystko, co `NOT NULL`. Czyli następny wsad endodoncji zrobiłby to samo, a teraz dodatkowo **wywali się głośno** na kolumnie generowanej.

Więc naprawiłem to u źródła, w dokumencie, który czytają agenci fabryki:

`references/schemat.md` dostał tabelę nowych kolumn z zaznaczeniem, których **nie wolno** wstawiać, sekcję o kolumnach generowanych z opisem tej konkretnej awarii jako przestrogą, oraz poprawiony rozdział o liczniku — bo instrukcja „każdy batch kończy `UPDATE topics SET question_count`" jest teraz **nieaktualna i szkodliwa**, zostawia `question_count_ref` w tyle. Ma być `SELECT refresh_topic_counts(ARRAY[...])`.

W `SKILL.md` doszły cztery wiersze do tabeli „rzeczy, które psują produkcję po cichu", w tym ten, na którym najbardziej mi zależy:

> **Nigdy nie wypełniaj kolumny placeholderem, bo jest `NOT NULL`** — tak 637 pytań endodoncji trafiło do rezerwy puli.

To jest instrukcja przeciwko odruchowi, który każdy model ma wbudowany: schemat wymaga wartości, więc coś tam wpiszmy. Bez tego zdania kolejna sesja fabryki zrobi to samo przy następnej kolumnie, którą dołożymy.

Skill jest spakowany jako `.skill` — jeśli Twoja konfiguracja na to pozwala, powinieneś mieć opcję zapisania go na konto. Nie mam sygnału, czy się zapisał, więc sprawdź sam.

[attachment: ldek-eksport.skill]

## Human

Podsumowanie:

Pełna tabela werdyktów jest w [kontroli CEM / KNNP](/Users/miuoshk/.cursor/projects/Users-miuoshk-Documents-Cursor-kursnaldek/canvases/cem-qa-rezerwa-knnp.canvas.tsx) — możesz otworzyć ją obok czatu. Screenów z zalogowanej sesji studenta tu nie zrobię (brak logowania). Poniżej twarde wyniki z produkcji i z kodu.
**1. Sesja z filtrem CEM.** W bazie **nie ma jeszcze takiej sesji**. Wszystkie 98 149 wierszy `study_sessions` mają `source_filter = 'all'`. Zapytanie, które to rozstrzygnie po pierwszej sesji:
```sql
SELECT ss.id, q.source, count(*)
FROM session_answers sa
JOIN questions q ON q.id = sa.question_id
JOIN study_sessions ss ON ss.id = sa.session_id
WHERE ss.source_filter = 'reference'
GROUP BY 1, 2
ORDER BY 1, 3 DESC;
```
Silnik przy `reference` + ldek/ldew robi `.in("source", ['cem'])`, więc po pierwszej sesji ten SELECT powinien zwrócić wyłącznie `cem`.
**2. „Wszystkie” + `protect_cem_pool = true`.** Live tego nie testuje. Jest **0 opublikowanych arkuszy** (14 nieopublikowanych), więc `isCemReserveUnlocked` jest true globalnie. LDEW ma **0 pytań CEM**. Composer w teście: przy opublikowanym arkuszu wycina nowe CEM z `reserve_bucket >= 70`, due zostawia.
**3. `exam_date` za 10 dni.** Tak. `0 ≤ days ≤ 14` → rezerwa odblokowana. Daleki egzamin przy niskim mastery i filtrze `all` → zablokowana.
**4. `protect_cem_pool = false`.** Tak. `filterUnseenHoldingCemReserve` wraca od razu — rezerwa jest w puli.
**5. `mastery_score`.** Identyczny wzór co w HEAD:
`coverage * 0.3 + accuracy * 0.3 + avgRetrievability * 0.4`
Diff dokłada tylko `ref_*` obok. Definicji nie ruszałem.
**5b. KNNP.** Widoczne **10 759** (to samo co rano). Zarezerwowane CEM: **272**. Gdyby rezerwa poszła w KNNP, pula spadłaby do **10 487**. `isCemReserveUnlocked({ product: "knnp" }) === true`, więc te 272 zostają.
**5c / 5d.** `isSourceFilterLive('knnp'|'osce')` jest false. Segment, badge, karta trafności i filtr arkusza w katalogu nie montują się. Pozycji „Egzaminy CEM” nie ma w sidebarze studenta (Faza 4 nienapisana). Screena z przeglądarki nie mam.
**5e. Liczniki KNNP w tle — nie zera.** `reference_sources('knnp') = {uczelnia,cem}`. 75/160 tematów ma `question_count_ref > 0`, suma **5 404**.
| topic_id | question_count | question_count_ref |
|---|---|---|
| ANA-CZA | 81 | 81 |
| ANA-MIE | 36 | 36 |
| FARM-02 | 68 | 68 |
| FARM-09 | 76 | 76 |
| HIST-05 | 41 | 41 |
| HIST-11 | 48 | 48 |
| HIST-12 | 67 | 67 |
| HIST-13 | 68 | 68 |
| HIST-14 | 132 | 132 |
| HIST-15 | 65 | 65 |
**6. `topic_mastery_cache.ref_*`.** Kolumny są, wartości jeszcze nie: **18 119 wierszy, `max(ref_total)=0`**. Upsert jest tylko po `completeSession`. Kod nie był na produkcji przy żadnym zakończeniu sesji. KNNP user `0b63ffa3-…`: ANA-CZA i reszta anatomii — `0, 0, 0`. LDEW user `a0bb968f-…`: MJU-ZAL `mastery_score=0.8485`, `ref_*=0` (LDEW nie ma CEM, więc po przeliczeniu `ref_total` i tak zostanie 0).
**7. Karta statystyk.** Jest w kodzie lokalnym (przedmiot + `/statystyki`), dwa wiersze, bez trzeciego procentu, tylko przy ldek/ldew. Na produkcji jej jeszcze nie ma — screenu z live UI nie pokażę.

## Assistant

Trzy rzeczy w tym raporcie wymagają reakcji. Sprawdzam jedną z nich na bazie.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

Faza 3 wygląda solidnie — `mastery_score` nietknięty, KNNP dalej ma swoje 10 759 pytań, liczniki referencyjne liczą się w tle (5404 na 75 tematach). Ale w raporcie są trzy rzeczy, które trzeba załatwić **zanim** to pójdzie na produkcję.

**1. „`isCemReserveUnlocked` jest true globalnie" — to słowo mnie niepokoi.**

Dziś wynik jest poprawny, bo opublikowanych arkuszy jest zero, więc rezerwa nie działa nigdzie. Ale to znaczy, że **błąd zasięgu byłby dziś niewidoczny**. Sprawdzenie „czy jest opublikowany arkusz" musi mieć `WHERE product = <produkt przedmiotu>`. Jeśli go nie ma, to w dniu, w którym opublikujecie pierwszy arkusz LDEW, rezerwa włączy się **również w KNNP** i zabierze tamtym studentom te 272 pytania.

Dodałem punkt 5f do kontroli: ustaw tymczasowo `is_published = true` na jednym arkuszu w transakcji z `ROLLBACK` i policz pulę KNNP jeszcze raz. Ma zostać 10 759. To jedyny sposób, żeby dziś zobaczyć błąd, który ujawni się dopiero za miesiąc.

**2. 18 119 wierszy cache'u z `ref_* = 0` — i to nie jest „jeszcze się nie policzyło".**

`recalculateTopicMastery` odpala się przy `completeSession`. Więc gdybyście wypuścili kartę trafności teraz, użytkownik z setkami odpowiedzi na anatomii zobaczyłby **„0 z 0 pytań"** — i zobaczyłby to do czasu, aż sam ukończy kolejną sesję w tym temacie. Dla funkcji, której cały pitch brzmi *„Twoja trafność na pytaniach z egzaminu przewiduje wynik"*, start od zer jest gorszy niż brak funkcji.

Stąd **KROK 15b** — jednorazowy backfill `ref_seen` i `ref_correct` z `session_answers`. Napisałem i przetestowałem SQL lokalnie: liczy tylko pytania referencyjne, pomija autorskie, `ref_seen` liczy różne pytania, `ref_correct` poprawne odpowiedzi. W prompcie jest wymóg **parytetu z kodem** — jeśli `recalculateTopicMastery` liczy `ref_correct` inaczej niż backfill, użytkownikom skoczy procent po pierwszej sesji i nikt nie będzie wiedział dlaczego.

**3. `ref_total` wywalam z tabeli.**

To była moja pomyłka projektowa. `ref_total` = „ile pytań referencyjnych ma ten temat" — czyli wielkość **tematu**, nie użytkownika. A wylądowała w cache'u **per użytkownik**, gdzie aktualizuje się dopiero po zakończeniu sesji. Efekt: mianownik do trafności byłby nieaktualny prawie zawsze.

Sprawdziłem na bazie — to dokładnie `topics.question_count_ref`, wartość w wartość. Więc: `DROP COLUMN ref_total`, mianownik czytamy z `topics`. Jedno źródło prawdy, o jedną klasę nieaktualności mniej.

---

**I jedna rzecz do wiadomości, nie do naprawy.**

LDEW ma **0 pytań CEM**. Dopisałem do KROKU 11 warunek: filtr nie renderuje się, gdy przedmiot ma zero pytań referencyjnych — bo martwy segment „CEM 0" tylko myli.

Konsekwencja: **po wdrożeniu Fazy 2 nie zobaczysz w LDEW żadnej zmiany, dopóki nie wejdzie pierwszy arkusz.** To jest poprawne zachowanie — filtr pojawi się sam w dniu importu — ale chcę, żebyś o tym wiedział, zanim wejdziesz na produkcję i pomyślisz, że coś nie działa.

**Ciekawostka z Twoich liczb, przyda się przy decyzji o KNNP:** 75 tematów ma `question_count_ref > 0`, a w tabelce, którą pokazałeś, wszystkie mają `question_count_ref == question_count`. Czyli tematy KNNP są zero-jedynkowe: albo w całości z egzaminów, albo w całości autorskie. Filtr na poziomie **tematu** będzie tam więc bezużyteczny (zawsze wszystko albo nic), ale na poziomie **przedmiotu** — sensowny. Warto to sprawdzić na pełnych danych, zanim dopiszesz `'knnp'` do `SOURCE_FILTER_LIVE`.

## Human

dobra, to co mu wrzucic? bo ja caly poprzedni plan zrealizowalem

## Assistant

Zgubiliśmy się obaj w tym, co jest zrobione, a co wisi — bo część rzeczy dołożyłem po drodze. Robię jeden prompt domykający.

_[Claude used Bash]_

**Claude shared: PROMPTY-CURSOR-v2.md**

_[Claude used Projects]_

**KROK 16b, na samym końcu pliku.** To jest ten jeden prompt do wklejenia.

Nie zrealizowałeś całego planu — zrealizowałeś **główną ścieżkę**, ale po drodze dokładałem rzeczy z Twoich raportów i pięć z nich zostało po bokach. Zebrałem je w jedno, w jedynej kolejności, w jakiej są bezpieczne, każda z bramką:

**Trigger `questions_refresh_topic_count`** — wyszedł przy diagnostyce bucketa i nikt go nigdy nie sprawdził. Idzie pierwszy, bo cała reszta stoi na tych licznikach. Najważniejsze pytanie: czy łapie `UPDATE topic_id` i przelicza **oba** tematy — to jest operacja panelu mapowania.

**Zasięg bramki rezerwy** — Twoje „true globalnie". Test w transakcji z `ROLLBACK`: publikujesz arkusz i patrzysz, czy pula KNNP zostaje na 10 759.

**`DROP COLUMN ref_total`** — mój błąd projektowy, wielkość tematu w cache'u per użytkownik.

**Merge KROKU 5 na main → dopiero potem seed poczekalni.** Ze snapshotem liczby działów przed i po, bo `COUNT` po tematach to inne miejsce niż `SELECT` listy i łatwo je przeoczyć.

**Backfill `ref_*`** na końcu, bo wymaga punktu 3.

---

**A teraz rzecz ważniejsza niż te pięć punktów: po domknięciu piłka jest po Twojej stronie.**

LDEW ma **zero pytań CEM**. Fazy 0–3 są gotowe i szczelne, ale przy zerowej bazie **nie ma czego pokazać** — filtr się nie wyrenderuje (i dobrze, tak go zaprojektowałem), karta trafności nie ma CEM-owego słupka, rezerwa nie ma czego rezerwować, sekcja Egzaminy CEM byłaby pusta.

Kroki 7–9 (import + panel mapowania) **nie dadzą się przetestować bez arkusza**. Cursor może je napisać na sucho, ale pierwszy prawdziwy test to dzień, w którym wrzucisz plik.

Więc następne pytanie do rozstrzygnięcia nie jest techniczne, tylko Twoje: **skąd bierzesz arkusze i w jakiej formie?** PDF, skan, tekst, z kluczami czy bez. Od tego zależy, czy KROK 7 zaczyna się od parsera, czy od importera — i to jest jedyne z siedmiu pytań otwartych z pierwotnego planu, które nadal blokuje realną robotę.

Jak dasz mi próbkę jednego arkusza, mogę od razu napisać parser i przepuścić go przez fabrykę na wyjaśnienia.

[attachment: PROMPTY-CURSOR-v2.md]

## Human

To z książki. Pierwsze 10 z zachowawczej. Mają swoje sygnatury z jakiej sesji to było brane + dorzucam klucz. Musisz mi zbindować do SQL oraz napisać wyjaśnienia

[attachment: IMG_4622.jpeg]

[attachment: IMG_4621.jpeg]

[attachment: IMG_4620.jpeg]

[attachment: IMG_4619.jpeg]

## Assistant

To nie jest zwykły arkusz — legenda na stronie 4 zmienia zasady gry. Najpierw sprawdzam format wejściowy fabryki.

_[Claude used Bash]_

_[Claude used Bash]_

Legenda z książki zmienia jedną rzecz fundamentalnie. Najpierw robię batch w formacie fabryki i przepuszczam go przez Wasz walidator.

_[Claude used Bash]_

Walidator czysty. Generuję SQL skryptem (nie ręcznie) i sprawdzam go na bazie.

_[Claude used Bash]_

Mój błąd w generatorze — normalizacja cudzysłowów zjadła strukturę JSON-a. Poprawiam.

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: cem-ldep08w.sql, RAPORT-IMPORT-LDEP08W.md, zach-ldep08w.txt, gen_cem_sql.py**

Gotowe — 10 pytań, wyjaśnienia napisane, SQL przetestowany na Postgresie (idempotentny, JSONB z kluczami `a`–`e`, `reserve_bucket` liczy się sam). Walidator fabryki przeszedł czysto. Wszystkie dziesięć kluczy zgadza się z tabelą ze zdjęcia.

**Ale przeczytaj raport, zanim to wgrasz — bo strona 4 wywraca jedno nasze założenie.**

Legenda oznaczeń mówi coś, czego nie dało się przewidzieć:

- **`LDEP`** = Lekarsko-Dentystyczny Egzamin Państwowy → **to jest CEM**
- **`LDEKc`** = Egzamin Końcowy udostępniony przez CEM → **to jest CEM**
- **`LDEK`** = **Learning Digital Effective Knowledge** → **to NIE jest CEM**
- **`LEK`** = **Learning Effective Knowledge** → **to NIE jest CEM**

W tej książce `LDEK` to **nazwa własna zestawu autorskiego**, nie egzamin państwowy. Gdybyś zaimportował pytania z tym kodem jako `source = 'cem'`, pokazywałbyś studentom **cudze pytania autorskie pod etykietą „oficjalny arkusz CEM"**.

Dwie konsekwencje. Pierwsza: cała wartość segmentu „CEM" polega na tym, że tam naprawdę są pytania z egzaminu — jedno podrzucone psuje to dla całej bazy. Druga, poważniejsza: pytania LDEP i LDEKc to zadania **udostępniane przez CEM**, a pytania z kodem `LEK`/`LDEK` są własnością intelektualną autora książki. Przepisanie ich do komercyjnego kursu to zupełnie inna sytuacja prawna. **Rekomendacja: bierzemy wyłącznie `LEP`, `LDEP` i `LDEKc`.**

Twoje pierwsze dziesięć to `LDEP-W-08`, czyli czysty egzamin państwowy z września 2008. Bezpieczne.

**Dwie rzeczy jeszcze z tej samej strony**, które trzeba wbudować w importer: klucz może zawierać **`X`** — oznacza pytanie anulowane albo bez wskazanej poprawnej odpowiedzi. Takie musi wejść jako nieaktywne albo nie wchodzić wcale; nigdy nie zgadujemy klucza. I druga: **książka numeruje zadania w obrębie przedmiotu**, nie według pozycji w arkuszu. Numeru z oryginalnego arkusza po prostu nie ma. Dlatego `question_number` idzie jako `NULL`, a numer książkowy ląduje w `source_code`.

Z tego wynika rzecz, którą warto sobie ustawić w głowie już teraz: **z tej książki nie odtworzysz całego arkusza.** Dostajesz bank pytań, nie egzamin. Sesja wchodzi z `is_published = false` i „Egzaminy CEM" jej nie pokażą. Na tryb „rozwiąż 200 pytań na czas" potrzebujesz oryginalnych arkuszy CEM z ciągłą numeracją.

**Trzy miejsca do Twojej walidacji** (wyjaśnienia mają status `draft`): w zadaniu 1 dopisałem, że AHA w 2021 wycofało klindamycynę z profilaktyki IZW — to jedyne zdanie w całym batchu, którego nie da się wyprowadzić z samego pytania, potwierdź je. W zadaniu 10 stwierdzenie o podgrzanych roztworach NaOCl jest merytorycznie nieprecyzyjne; napisałem wyjaśnienie zgodnie z kluczem, ale tę nieścisłość zaznaczyłem wprost — zdecyduj, czy taka uwaga ma zostać w produkcie. W zadaniu 3 książka ma literówkę *sparii* zamiast *spatii*; poprawiłem.

`gen_cem_sql.py` w załączniku to **miniatura importera z KROKU 7** — czyta format fabryki, dokłada metadane CEM, generuje SQL deterministycznie. Cursor może go wziąć jako punkt wyjścia zamiast pisać od zera.

Przy kolejnych partiach potrzebuję trzech rzeczy: **kod z nagłówka każdego zadania**, treści i wycinek klucza. Kod jest najważniejszy — to on decyduje, czy pytanie w ogóle wchodzi jako CEM.

[attachment: cem-ldep08w.sql]

[attachment: RAPORT-IMPORT-LDEP08W.md]

[attachment: zach-ldep08w.txt]

[attachment: gen_cem_sql.py]
