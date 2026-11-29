# Konfiguracja UFO

## Human

czy mamy już całkowicie skonfigurowany UFO i gotowy do dzialania

## Assistant

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Infrastruktura jest. Teraz pokrycie treścią i telemetria — to rozstrzyga, czy UFO „działa”, czy tylko „stoi”.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

Krótko: **silnik tak, paliwo nie.** Sprawdziłem to bezpośrednio na prodzie, nie z raportów Cursora.

## Co jest gotowe (infrastruktura — komplet)

Wszystko z KROKÓW 1–4, 8 i 9 siedzi na prodzie i działa: kolumny v2 (`explanation_blocks`, `explanation_legacy`, `blocks_status`, `blocks_source`), walidator `explanation_blocks_valid`, renderer w bazie plus oba triggery (render przy zapisie bloków i re-render przy zmianie `options`), RPC `apply_explanation_blocks` / `rollback_explanation_blocks`, podgląd dla admina, widoki `ufo_coverage` i `distractor_stats_90d` (matview wypełniony, z kolumnami first-attempt z PR #24). Samoocena przed werdyktem (KROK 8) realnie działa — `confidence_latency_ms` ma 44,6 tys. wpisów z ostatnich 7 dni. Dwell mierzony dla wszystkich (KROK 9.2) — 95 tys. wpisów.

Dla 67 pytań z blokami render w bazie jest 1:1 z `explanation`, legacy zachowane w 67/67. Mechanika nie gubi nic.

## Co NIE jest gotowe (treść i włącznik)

**Pokrycie: 67 z 18 856 pytań, czyli 0,36%.** To wyłącznie moje bloki z pisarza (CHS-03, CHS-10, CHS-11). **Wsad parsera chirurgii — 2349 pytań — nigdy nie poszedł na prod.** `blocks_source='parser'` = 0. Bramka po KROKU 6 została zamknięta 6 września, ale sam `apply-blocks.mjs --apply` na prodzie nie został odpalony. To jest największa luka: cała robota z parserem, inwariantem per sekcja i poprawkami 6b siedzi na branchu `ufo-staging`.

**Dawkowanie wyłączone.** `adaptive-feedback-v1` ma `active=false`, `rollout_percent=0`. 268 655 odpowiedzi z tygodnia, sto procent z wariantem `standard`. Student na 67 pytaniach widzi bloki (Zasada jako nagłówek, box „Twój wybór”, Pułapka — to elementy bazowe z KROKU 7b, niezależne od eksperymentu), ale logika concise/remedial nie startuje.

**Telemetria z KROKU 9.1 nie płynie.** Eventów `feedback_shown` i `feedback_expand` jest zero w 7 dniach. Albo kod nie jest na prodzie, albo jest gatowany eksperymentem. Bez tego po włączeniu 5% nie zmierzysz expand rate — a to jedna z pięciu metryk przejścia na 25%.

## Ciąg przyczynowy do „działa”

Wsad chirurgii na prod → 2349 + 67 pytań z blokami → `set-learning-experiment-rollout --percent 5` → sprawdzić, czy `feedback_shown` zaczyna lecieć → konwerter anatomii (1554 żywe pytania bez bloków), bo chirurgia nie ma ani jednego pytania z >100 odpowiedzi w 90 dni, więc 5% na niej daje bezpieczeństwo wdrożenia, ale zero danych.

Jednej rzeczy z bazy nie widzę: czy guardrail `hasBlocks` (10.2) i KROK 7 są zmergowane na prod w repo. To był warunek wsadu z bramki. Jeśli chcesz, mogę to sprawdzić przez Twojego MacBooka albo na wdrożonej apce w przeglądarce — powiedz gdzie leży repo.

Stan zapisałem w projekcie jako `STAN-UFO-2026-09-09.md`, żeby następne okno nie musiało tego odkrywać od zera.

## Human

Stan na teraz

[attachment: IMG_0752.png]

[attachment: IMG_0753.png]

[attachment: IMG_0754.png]

[attachment: IMG_0755.png]

[attachment: IMG_0756.png]

## Assistant

Screeny mówią więcej niż baza, bo pokazują, że stos UI z KROKÓW 7–11 realnie jest na prodzie. Przeszedłem je punkt po punkcie względem protokołu.

## Co widać, że weszło (zgodne ze spec)

Kolejność slotów po błędzie: werdykt → „Twoja odpowiedź: B · Poprawna: A” → Zasada → Twój wybór → mechanizm → Dlaczego nie pozostałe → Pułapka. To dokładnie KROK 11.2. Po poprawnej odpowiedzi linia „Twoja odpowiedź” znika (7c.8), a Twój wybór się nie renderuje. Zasada jest nagłówkiem panelu, złoto tylko na niej i na „Dalej” (11.9, 11.14). Kafle mają ikony i etykiety „✓ Poprawna” / „✕ Twoja odpowiedź” (11.3). Litery w pigułkach przy dystraktorach to litery ekranowe, sortowane po ekranie (7c.4–5). Pułapka ze złotą kreską, bez tła (7c.7). Werdykty stwierdzeń z ✓/✕ i kolorem w chs-11-015 (11.13) — pięć stwierdzeń skanuje się jednym spojrzeniem, tak jak miało być. Komunikat hypercorrection ma już nowe, prawdziwe brzmienie „Błąd przy wysokiej pewności — to pytanie wróci wkrótce” (11.1), a sam fakt, że się pokazuje, dowodzi, że pewność jest zbierana przed werdyktem (KROK 8 żyje). Belka „Dalej” przyklejona, rząd ikon pod nią w secondary (8b, 11.11), etykiety sekcji zwykłym zapisem (11.10).

## Co się rozjeżdża ze spec

Jedna rzecz istotna: **„Dlaczego nie pozostałe?” jest rozwinięte na wszystkich czterech screenach, także po poprawnej odpowiedzi w pytaniu 1.** Spec 7b.1c mówi: domyślnie zwinięte, niezależnie od eksperymentu; KROK 7.2 dopuszcza otwarcie tylko przy pewności „trochę” / „nie wiem”. Jeśli w pytaniu 1 kliknąłeś „Na pewno” i lista i tak była otwarta — to bug i cel „≤120 słów widocznych bez kliknięcia” pada. Jeśli kliknąłeś „Trochę wiem” — zachowanie poprawne. Powiedz, co kliknąłeś, albo sprawdź jednym pytaniem z „Na pewno”.

Drobne: odstęp między akapitami mechanizmu wygląda na ~14–16 px, spec mówi 6–8 px (12 dla zestawieniowych) — lepiej niż wcześniejsze 24, ale nie w normie (7c.6 / 11.15).

## Czego ze screenów nie da się ocenić

To iPad 820 px, więc trzy punkty mobilne są niewidoczne: zwijanie niewybranych kafli do jednej linii po werdykcie (11.8 — tu każda opcja i tak mieści się w jednej linii), mapa pytań zwinięta do „2 z 5” poniżej 640 px (11.5), belka pewności nad treścią na 390×844 (8b). Nie widać też dymka „?” z legendą przy pierwszym panelu z blokami (10.4) — podejrzewam, że nie wszedł. Kontrastu tabeli nie ma w tym zestawie (chs-11-021 ma tabelę — warto go trafić). Dostępność z 11.12 (kontrasty, 44 px, aria-live) — tylko DevTools.

## Zaktualizowany werdykt

Warunek bramki KROKU 6 od strony UI jest spełniony: FeedbackPanel v2 jest na prodzie. Jedyne, czego z bazy ani ze screenów nie zweryfikuję, to guardrail `hasBlocks` (10.2) — a on ma znaczenie dopiero w chwili włączenia 5%, nie przy samym wsadzie. Czyli ścieżka jest otwarta: wsad chirurgii przez `apply-blocks.mjs --apply` → potwierdzenie guardraila w repo → `--percent 5`. Przed rolloutem wolałbym mieć rozstrzygnięty accordion, bo jeśli lista jest zawsze otwarta, metryka `feedback_expand` będzie martwa od pierwszego dnia.

_[Claude used Projects]_

_[Claude used Projects]_

Stan w projekcie zaktualizowany o sekcję UI. Jedno pytanie do Ciebie, bo od niego zależy, czy mamy bug czy nie: **co kliknąłeś na pasku pewności w pytaniu 1 (chs-11-015, poprawna odpowiedź)?** Jeśli „Na pewno” — lista „Dlaczego nie pozostałe?” miała być zwinięta, a była otwarta.

## Human

<uploaded_files>
<file><file_path>UFO_04_Claude_standard_i_domkniecie.md</file_path><file_uuid>82580976-e523-4418-829b-5b044b2bf9c8</file_uuid></file>
</uploaded_files>

Wykonaj zadanie z załączonego Markdowna. Najpierw sprawdź rzeczywisty kontrakt UFO i importer w repozytorium, następnie przygotuj finalną instrukcję generatora, zgodne przykłady i niezbędne poprawki integracyjne.
Kontynuuj do uzyskania konkretnych plików i zweryfikowanego rezultatu. Zachowaj zaakceptowany interfejs. Bez skanów nie generuj treści medycznej z pamięci. Rozróżnij działający podgląd od sprawdzonego zapisu w bazie.
Na końcu podaj, co jest gotowe, co sprawdziłeś i co rzeczywiście blokuje publikację. Produkcji jeszcze nie publikuj.


Na razie taki prompcik od chatu gpt. prosba - bo bedziemy edytowac chirurgie - zebys wyjasnienia generowal wg ksiazki - w sensie zaciagasz sobie cala chirurgie z suapabase, edytujesz i zmieniasz. jasne?

poczekaj zanim wrzuce ci ksiazki

[attachment: UFO_04_Claude_standard_i_domkniecie.md]

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

Jasne. Czekam na książki. Zanim je wrzucisz, jedna rzecz, którą sprawdziłem od razu, bo zmienia plan:

**Prompt od GPT opisuje kontrakt, którego na prodzie nie ma.** Walidator `explanation_blocks_valid` w bazie dopuszcza dokładnie sześć kluczy: `version`, `correctReason`, `takeaway`, `distractors`, `trap`, `contrast`. Nie ma `statements`, `optionStatements`, `questionType: statement_set`, `correction`. Każdy rekord z tymi polami zostanie odrzucony przez constraint. To, co GPT nazywa „punktem wyjścia potwierdzonym w raportach”, to KROK 12 z protokołu — zaplanowany, nieistniejący. Pytania zestawieniowe idą dziś konwencją v2.2 (werdykty stwierdzeń jako akapity w `correctReason`, różnice zbiorów generowane mechanicznie w `distractors`) — i tak właśnie wyglądają na Twoich screenach.

Czyli robimy to tak:

- **Kontrakt: rzeczywisty v2 z bazy**, nie ten z promptu. Instrukcja generatora dostaje kształt potwierdzony przez `explanation_blocks_valid` i JSONL dla `apply_explanation_blocks`. Jeśli chcesz `statements` jako osobne pole — to jest zmiana schematu (KROK 12, Cursor), nie zadanie generatora.
- **Zasady redakcyjne z promptu GPT (sekcje 3–9) biorę w całości** — są dobre i pokrywają się z tym, co ustaliliśmy po recenzjach 1 i 2 (kwalifikatory opcji, strzałka tylko dla przyczyny, „zwykle” zamiast „zawsze”, brak diagnozowania myślenia studenta).
- **Kanon = książka, którą wrzucisz.** Zaciągam całą chirurgię z Supabase (2349 pytań, w tym 67 z blokami i 2282 z prozą Standard 1.0 w `explanation`), piszę bloki wg książki z lokalizatorami stron, wyjście: JSONL + raport redakcyjny per ID (gotowe / brak źródła / sprzeczność z kluczem). Zero treści medycznej z pamięci — pytanie bez pokrycia w skanie wypada z wsadu i ląduje w raporcie.
- **Repo:** nie mam go w tej sesji (brak podłączonego folderu). Do sprawdzenia importera i napisania `docs/ufo/generator-instructions.md` w repozytorium potrzebuję folderu z MacBooka — dorzuć go razem z książkami, albo powiedz, że dokumenty mają iść do Projektu i do Cursora osobno.
- **Baza:** nic nie zapisuję na prod. Testowy wsad tylko przez `apply_explanation_blocks` z `p_dry_run = true` albo na branchu `ufo-staging`.

Jedno pytanie do rozstrzygnięcia przy okazji książek: **wydanie i zakres**. Chirurgia w bazie to 25 tematów (CHS-01…25) — jeśli podręcznik nie pokrywa wszystkich, powiedz od razu, które tematy mają inny kanon, żebym nie mieszał źródeł w jednym batchu.

## Human

Są zrobione. Cursor zrobił.

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__list_branches]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Sprawdziłem w obu bazach zanim odpowiem — bo „Cursor zrobił” i „jest w bazie” to dwie różne rzeczy, a ten prompt GPT sam to przyznaje w punkcie 1 („część odbioru na lokalnych przykładach, pełny przepływ bazodanowy nie potwierdzony”).

**Stan faktyczny:**

- **Prod:** `explanation_blocks_valid` dalej zna tylko `version, correctReason, takeaway, distractors, trap, contrast`. Zero `statements`, `optionStatements`, `questionType`. Ostatnia migracja: `distractor_stats_first_attempt` z 8 września. 67 pytań z blokami, wszystkie v2 bez `statements`.
- **Branch `ufo-staging`:** ten sam walidator, ten sam brak. Status branchu: `MIGRATIONS_FAILED`. Jest tam 2349 pytań chirurgii z blokami parsera — czyli wsad testowy z KROKU 6 leży, ale nowego kontraktu też nie ma.

Wniosek: to, co Cursor zrobił, żyje w repozytorium (typy TS, parser `parse-statement-set-v1.ts`, `inspectExplanationBlocks`, edytor), ale **żadna migracja SQL z nowym kontraktem nie została zaaplikowana ani na prod, ani na staging**. Constraint w bazie odrzuci każdy rekord ze `statements`. Dokładnie ten rozjazd — TS mówi jedno, Postgres drugie — złapał audyt A.5 pięć dni temu w poprzedniej wersji bloków.

Żeby zrobić zadanie z Markdowna tak, jak jest napisane („sprawdź rzeczywisty kontrakt i importer w repozytorium”), potrzebuję samego repo. Bez niego mogę tylko zgadywać kształt `statements`, a instrukcja generatora oparta na zgadywaniu to dokładnie to, przed czym prompt ostrzega.

Dwie rzeczy do zrobienia z Twojej strony, potem lecę:

- **Podłącz folder z repo Kurs na LDEK** (Add folder w aplikacji) — odczytam typy, parser, fixture'y i migrację, której Cursor nie odpalił, i sprawdzę ją na branchu.
- **Wrzuć książki** ze wskazaniem wydania.

Jedno do rozstrzygnięcia od razu: czy pytania zestawieniowe w tym batchu chirurgii mają iść **nowym kontraktem `statements`** (wtedy najpierw migracja na branch → test → prod, a dopiero potem wsad), czy **konwencją v2.2** jak dziś w CHS-10/11 (wsad możliwy od razu, `statements` dopisujemy później mechanicznie z tego samego źródła w fabryce)? Drugie jest bezpieczniejsze i nie blokuje generowania na czas wdrożenia schemy; builder w fabryce ma jedną strukturę `STATEMENTS[qid]` i emituje dowolny z dwóch kształtów.

## Human

<uploaded_files>
<file><file_path>txt20260909T233314Z1001.zip</file_path><file_uuid>7e3407d6-373a-47d9-b367-01f42ef24d2d</file_uuid></file>
</uploaded_files>

Staging jest przygotowany. Pracuj według załączonego aktualnego UFO_HANDOFF.md oraz instrukcji redakcyjnej UFO.
Cel: przygotować i załadować nowe wyjaśnienia dla uzgodnionego batcha chirurgii, na podstawie dostarczonych podręczników. Nie rozszerzaj zakresu automatycznie na wszystkie pytania w bazie.
Środowisko docelowe: wyłącznie ufo-staging, ref slmeaosqkyqehcicwoja. Produkcji unfcpipxraiyacyzqanh nie ruszaj. Migracja jest już zastosowana — nie uruchamiaj jej ponownie, nie resetuj ani nie rób rebase brancha.
Użyj rzeczywistej ścieżki importu:

* SBA: wejście Standard 1.0 do parse-standard-v1.
* Zestawienia: jawne statements i optionStatements do parse-statement-set-v1.
* Wynik parsera: rekordy id/source/blocks/refs przekazywane do apply-blocks.
* „parser” oznacza pochodzenie techniczne danych; źródła podręcznikowe dokumentuj osobno.

Aktualizuj wyłącznie istniejące pytania. Zachowaj ich ID, klucze, trzony i opcje. Nie przepisuj syntetycznych przykładów TEST z handoffu do materiału medycznego.
Zacznij od maksymalnie 5 rzeczywistych wyjaśnień. Sprawdź pokrycie w źródłach, uruchom parser i dry-run, następnie zastosuj je na stagingu i odczytaj explanation_blocks oraz wygenerowane explanation.
Po pomyślnej kontroli kontynuuj uzgodniony batch bez kolejnych pytań o zgodę na paczki. Limit to 50 rekordów na RPC. Każda paczka ma przejść walidację, dry-run oraz kontrolę wyników zapisu.
Sprzeczne klucze, nieczytelne źródła i brak uzasadnienia kieruj do raportu redakcyjnego, bez zapisu danego rekordu. Nie dopisuj wiedzy z pamięci.
Zapisuj pliki wejściowe, wyniki parsera, raporty importu i listę ukończonych ID. Zachowaj możliwość wznowienia bez powtórnego przetwarzania ukończonych rekordów. Przy błędzie technicznym zatrzymaj zapis; kontynuuj niezależne przygotowanie lokalnych plików, jeśli jest możliwe.
Na końcu podaj: ile wyjaśnień przygotowano, zapisano i sprawdzono odczytem, ile pominięto i dlaczego oraz ile pozostało. To wsad do przeglądu na stagingu, bez publikacji produkcyjnej.

[attachment: txt20260909T233314Z1001.zip]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

_[Claude used SendUserMessage]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

**Claude created `content_sba.py`**

```python
# -*- coding: utf-8 -*-
# CHS-02 — SBA. Źródło: Rahnama M. (red.), Chirurgia stomatologiczna i szczękowo-twarzowa, T. 1, PZWL 2024,
# rozdz. 2 "Profilaktyka zakażeń..." (A. Wawrzyk), s. 7–28 (numery stron drukowane). Transkrypcja: CZYSTY_TEKST.
# Każdy wpis: correctReason, distractors (po id opcji), takeaway, opcjonalnie trap/contrast, evidence = [(strona, cytat)].

SBA = {
"chs-02-001": dict(
  correctReason="Biofilm powstaje w wolnych przestrzeniach zdegradowanych powierzchni gładkich i materiałów porowatych. Drobnoustroje w biofilmie mają zwiększoną inwazyjność i są **bardziej odporne na środki dezynfekcyjne** niż formy wolnożyjące. Dlatego biofilm jest trudny do usunięcia i groźny dla pacjentów i personelu.",
  distractors={
    "a":"Odwraca cechę: podręcznik przypisuje biofilmowi zwiększoną inwazyjność, nie mniejszą.",
    "c":"Wrażliwość nie jest równa: formy w biofilmie są bardziej odporne na dezynfekcję niż wolnożyjące.",
    "d":"Odwraca warunek: biofilm tworzy się w wolnych przestrzeniach powierzchni gładkich dopiero po ich zdegradowaniu (zszorstnieniu przez dezynfektanty) oraz w materiałach porowatych.",
    "e":"Drobnoustroje występują na powierzchniach biotycznych i abiotycznych; biofilm opisano właśnie na abiotycznych powierzchniach gabinetu.",
  },
  takeaway="Biofilm: większa inwazyjność i większa oporność na dezynfekcję niż formy wolnożyjące; powstaje w wolnych przestrzeniach porowatych i zdegradowanych powierzchni.",
  trap="Powtarzana dezynfekcja z czasem chropowaci gładką powierzchnię; zdegradowana powierzchnia gładka zachowuje się jak porowata i sprzyja biofilmowi.",
  evidence=[(7,"Mikroorganizmy tworzące biofilm charakteryzują się zwiększoną inwazyjnością i zdolnością do wywoływania groźnych infekcji, a ponadto są bardziej odporne na środki dezynfekcyjne niż drobnoustroje wolnożyjące."),
            (7,"w wyniku aplikacji środków dezynfekujących z czasem stają się one bardziej szorstkie i chropowate. Zarówno zdegradowane powierzchnie gładkie, jak i materiały porowate są łatwo zasiedlane")],
),
"chs-02-002": dict(
  correctReason="Bioaerozol z narzędzi szybkoobrotowych ma cząstki o średnicy 0,3–100 μm. Głównym problemem jest **frakcja wdychana 1–10 μm**, bo penetruje i osadza się w mniejszych kanałach powietrznych płuc, stąd jej duży potencjał przenoszenia infekcji.",
  distractors={
    "a":"Zakres leży poniżej dolnej granicy bioaerozolu (0,3 μm) i nie jest frakcją wskazaną jako problem.",
    "b":"Zakres poniżej 0,3 μm nie należy do opisanego bioaerozolu z narzędzi szybkoobrotowych.",
    "c":"Mieści się w bioaerozolu, ale frakcją osadzającą się w mniejszych kanałach płuc jest 1–10 μm.",
    "e":"Górna część zakresu bioaerozolu; podręcznik wskazuje jako główny problem frakcję 1–10 μm, nie 10–100 μm.",
  },
  takeaway="Frakcja wdychana 1–10 μm to główny problem bioaerozolu: penetruje i osadza się w mniejszych kanałach powietrznych płuc.",
  trap="Dwa różne zakresy: cały bioaerozol 0,3–100 μm i frakcja wdychana 1–10 μm; pytanie dotyczy tej drugiej.",
  evidence=[(12,"Cząstki w bioaerozolu mają średnicę 0,3–100 μm, przy czym frakcja o wielkości wdychanej od 1 do 10 μm jest głównym problemem ze względu na zdolność do penetracji i osadzania się w mniejszych kanałach powietrza w płucach.")],
),
"chs-02-004": dict(
  correctReason="Poziom ryzyka zależy od tego, czy element wyposażenia ingeruje w tkanki. Dźwignie ekstrakcyjne, kleszcze i raspatory należą do narzędzi **ingerujących w tkankę pacjenta**, razem ze skalpelem, nożyczkami i igłami, więc odpowiada im **wysoki** poziom ryzyka.",
  distractors={
    "b":"Poziom średni to narzędzia nieprzerywające ciągłości tkanek, czyli haki i retraktory; dźwignie i kleszcze ingerują w tkanki.",
    "c":"Poziom niski dotyczy powierzchni sprzętu i aparatury (unit, fizjodyspenser, laser), nie narzędzi.",
    "d":"Poziom minimalny to powierzchnie dotykowe ścian, podłóg i blatów oraz powierzchnie bezdotykowe.",
    "e":"Poziom średni definiuje brak przerwania ciągłości tkanek, nie jednorazowość; dźwignie, kleszcze i raspatory przerywają ciągłość tkanek.",
  },
  takeaway="Ryzyko rośnie z głębokością ingerencji: narzędzia w tkance = wysokie, haki i retraktory = średnie, powierzchnie aparatury = niskie, ściany i podłogi = minimalne.",
  contrast=[["Poziom","Przykład wyposażenia"],["Wysokie","skalpel, igły, dźwignie, kleszcze, raspatory"],["Średnie","haki, retraktory"],["Niskie","unit, fizjodyspenser, laser"],["Minimalne","ściany, podłogi, blaty"]],
  evidence=[(11,"Wysokie | Narzędzia ingerujące w tkankę pacjenta, m.in.: skalpel, nożyczki, igły iniekcyjne, igły do szycia, dźwignie ekstrakcyjne, kleszcze, raspatory / Średnie | Narzędzia nieprzerywające ciągłości tkanek, m.in.: haki, retraktory")],
),
"chs-02-005": dict(
  correctReason="Wśród zasad postępowania procedura sprzątania ma zawierać jedną **nadrzędną zasadę**: kolejność mycia pomieszczeń, z odrębnym sprzętem do pomieszczeń zabiegowych i pozostałych. Pozostałe punkty listy to osobne obowiązki gabinetu, nie treść procedury sprzątania.",
  distractors={
    "a":"Wyznaczenie osób odpowiedzialnych za nadzór to odrębny punkt zasad postępowania, nie zasada zawarta w procedurze sprzątania.",
    "b":"Wykaz preparatów do dezynfekcji to osobny element listy zasad, nie treść procedury sprzątania.",
    "c":"Dokumentowanie kontroli wewnętrznej wynika z rozporządzenia Ministra Zdrowia z 2010 r. i jest osobnym obowiązkiem.",
    "e":"Zamgławianie wykonuje się minimum raz dziennie i koniecznie na koniec dnia pracy; podręcznik nie wiąże go z chwilą przed pierwszym zabiegiem ani nie nazywa nadrzędną zasadą procedury sprzątania.",
  },
  takeaway="Procedura sprzątania: nadrzędna zasada to kolejność mycia pomieszczeń z osobnym sprzętem dla strefy zabiegowej i pozostałych.",
  trap="Wszystkie punkty listy zasad są obowiązkowe; pytanie dotyczy tego, co ma znaleźć się w samej procedurze sprzątania jako zasada nadrzędna.",
  evidence=[(13,"opracowanie procedury sprzątania, która zawiera nadrzędną zasadę kolejności mycia pomieszczeń za pomocą odrębnego sprzętu do pomieszczeń zabiegowych i pozostałych"),
            (13,"mycie i kompleksowa dezynfekcja gabinetu, np. przez zamgławianie minimum jeden raz dziennie oraz koniecznie na koniec dnia pracy")],
),
"chs-02-006": dict(
  correctReason="Podręcznik dzieli najczęstsze bakterie jamy ustnej na dwie grupy. Gram-ujemne: Fusobacterium, Prevotella intermedia, Porphyromonas gingivalis, Aggregatibacter. **Lactobacillus** należy do grupy Gram-dodatniej razem ze Streptococcus, Actinomyces i Bifidobacterium.",
  distractors={
    "a":"Aggregatibacter jest wymieniony wśród najczęstszych bakterii Gram-ujemnych jamy ustnej.",
    "b":"Fusobacterium należy do listy najczęstszych bakterii Gram-ujemnych.",
    "c":"Porphyromonas gingivalis należy do listy najczęstszych bakterii Gram-ujemnych.",
    "d":"Prevotella intermedia należy do listy najczęstszych bakterii Gram-ujemnych.",
  },
  takeaway="Gram-dodatnie jamy ustnej: Streptococcus, Actinomyces, Lactobacillus, Bifidobacterium; Gram-ujemne: Fusobacterium, Prevotella, Porphyromonas, Aggregatibacter.",
  trap="Pytanie z przeczeniem: szukasz rodzaju spoza listy Gram-ujemnych, a nie bakterii nieobecnej w jamie ustnej. Lactobacillus jest w jamie ustnej częsty, ale jako Gram-dodatni.",
  evidence=[(8,"Najczęściej występujące bakterie Gram-dodatnie to: Streptococcus, Actinomyces, Lactobacillus, Bifidobacterium. Natomiast najczęściej spotykanymi bakteriami Gram-ujemnymi są: Fusobacterium, Prevotella intermedia, Porphyromonas gingivalis, Aggregatibacter.")],
),
"chs-02-007": dict(
  correctReason="W tabeli porównawczej środków dezynfekcyjnych **działanie rezydualne** ma tylko chlorheksydyna; alkohole i czwartorzędowe związki amoniowe go nie mają. Spośród wymienionych cech tylko ta rozdziela chlorheksydynę od alkoholi.",
  distractors={
    "a":"Brak skuteczności wobec zarodników dotyczy wszystkich trzech grup środków, także alkoholi; nie różnicuje.",
    "b":"Działanie w 10 sekund to cecha alkoholi; chlorheksydyna działa z szybkością pośrednią.",
    "d":"Spadek aktywności po rozcieńczeniu poniżej 50% i w obecności białek to uwaga o alkoholach, nie o chlorheksydynie.",
    "e":"Dobre działanie wobec bakterii Gram-dodatnich mają zarówno alkohole, jak i chlorheksydyna; nie różnicuje.",
  },
  takeaway="Alkohole działają w 10 s bez efektu rezydualnego; chlorheksydyna działa wolniej, ale zostaje na powierzchni; zarodników nie niszczy żadna z tych grup.",
  contrast=[["Cecha","Alkohole","Chlorheksydyna"],["Szybkość działania","10 sekund","pośrednia"],["Działanie rezydualne","nie","tak"],["Zarodniki","brak działania","brak działania"],["Stężenie","60–80%","0,5–4%"]],
  evidence=[(14,"Szybkość działania | Szybko, 10 sekund | Pośrednio | Wolno / Działanie rezydualne | Nie | Tak | Nie / Zarodniki | - | - | -"),
            (14,"Aktywność spada gwałtownie po rozcieńczeniu poniżej 50% i obecności substancji organicznych, głównie białkowych")],
),
"chs-02-008": dict(
  correctReason="Zakażenie krzyżowe podręcznik definiuje przez **kierunek transmisji**: między pracownikiem ochrony zdrowia a pacjentem. Powstaje zwykle na skutek przeniesienia mikroorganizmów zewnątrzustrojowych na drugą osobę.",
  distractors={
    "a":"Namnożenie własnej mikroflory pacjenta w ranie nie jest transmisją między osobami.",
    "b":"Przeniesienie z powierzchni na personel to droga kontaktowa; zakażenie krzyżowe dotyczy transmisji między pracownikiem a pacjentem.",
    "c":"Kolonizacja powierzchni to zanieczyszczenie środowiska gabinetu, nie zakażenie osoby.",
    "d":"Przekazanie lekooporności między szczepami nie jest transmisją czynnika zakaźnego między ludźmi.",
  },
  takeaway="Zakażenie krzyżowe = transmisja czynników zakaźnych między pracownikiem ochrony zdrowia a pacjentem.",
  trap="Droga kontaktowa (dotykanie powierzchni) i zakażenie krzyżowe (człowiek–człowiek) to w podręczniku dwie różne pozycje listy dróg szerzenia.",
  evidence=[(12,"Jeżeli pomiędzy pracownikami służby zdrowia a pacjentem dojdzie do transmisji czynników zakażnych, mówi się wówczas o „zakażeniu krzyżowym”, które powstaje zwykle na skutek przeniesienia mikroorganizmów zewnątrzustrojowych na drugą osobę.")],
),
"chs-02-009": dict(
  correctReason="Według tabeli przeżywalności na powierzchniach suchych HBV z krwi zachowuje zakaźność **do 1 miesiąca**. Plama sprzed trzech tygodni mieści się w tym oknie, więc powierzchnia nadal jest potencjalnie zakaźna.",
  distractors={
    "a":"7 dni to maksymalna przeżywalność HIV, nie HBV.",
    "c":"4 miesiące dotyczą prątka gruźlicy.",
    "d":"7 miesięcy dotyczy MRSA przenoszonego przez ręce.",
    "e":"12 miesięcy nie odpowiada żadnemu drobnoustrojowi z tabeli; HBV przeżywa do 1 miesiąca.",
  },
  takeaway="Na suchej powierzchni: HIV 7 dni, HBV 1 miesiąc, prątek gruźlicy 4 miesiące, MRSA 7 miesięcy.",
  contrast=[["Drobnoustrój","Maksymalna przeżywalność"],["HIV","7 dni"],["HBV","1 miesiąc"],["Mycobacterium tuberculosis","4 miesiące"],["MRSA","7 miesięcy"]],
  evidence=[(11,"Krew | HBV | 1 miesiąc / Krew | HIV | 7 dni / Droga powietrzno-kropelkowa | Mycobacterium tuberculosis | 4 miesiące / Ręce | MRSA | 7 miesięcy")],
),
"chs-02-011": dict(
  correctReason="Aerozol staje się coraz większym problemem, bo rośnie liczba pacjentów z **ustno-nosową kolonizacją MRSA**. Aerozol z narzędzi szybkoobrotowych rozpyla florę jamy ustnej na dużą odległość, więc kolonizacja jamy ustnej i nosa lekoopornym gronkowcem przekłada się wprost na zakaźność aerozolu.",
  distractors={
    "b":"Prątki gruźlicy figurują wśród drobnoustrojów gabinetu, ale podręcznik nie wiąże narastania problemu aerozolu z ich nosicielstwem.",
    "c":"HBV szerzy się drogą inokulacji, nie aerozolem.",
    "d":"Candida występuje w jamie ustnej, ale nie jest wskazana jako przyczyna narastania problemu aerozolu.",
    "e":"HSV-1 przenosi się drogą inokulacji; podręcznik nie wiąże go z aerozolem.",
  },
  takeaway="Rosnąca ustno-nosowa kolonizacja MRSA czyni bioaerozol z narzędzi szybkoobrotowych coraz groźniejszym.",
  evidence=[(12,"W chirurgii stomatologicznej aerozol staje się coraz większym problemem, ponieważ wzrasta liczba pacjentów z ustno-nosową kolonizacją metycylino-odpornego Staphylococcus aureus."),
            (10,"HBV, HCV, HDV | Zapalenie wątroby | Inokulacja / Herpes simplex virus, HSV-1 oraz HSV-2 | Opryszczka jamy ustnej i skóry | Inokulacja")],
),
"chs-02-012": dict(
  correctReason="Porowate powierzchnie abiotyczne (fartuchy tekstylne, drewno, skorodowany metal) są skolonizowane w ilości **10–10 000 jtk/100 cm²**. Rozpiętość jest większa niż na gładkich powierzchniach sali szpitalnej (260–1085 jtk/100 cm²), bo wolne przestrzenie ułatwiają zasiedlanie.",
  distractors={
    "a":"Zakres 0,1–10 leży poniżej dolnej granicy podanej dla powierzchni porowatych.",
    "b":"Zakres 1–1000 nie sięga górnej granicy 10 000 jtk/100 cm².",
    "d":"Zakres 100–100 000 przekracza górną granicę o rząd wielkości.",
    "e":"Zakres 1000–1 000 000 nie odpowiada wartościom z podręcznika.",
  },
  takeaway="Powierzchnie porowate: 10–10 000 jtk/100 cm²; gładkie w sali szpitalnej: od 260 (tace) do 1085 (klamki) jtk/100 cm².",
  evidence=[(7,"porowate powierzchnie abiotyczne, tj. fartuchy tekstylne, elementy drewniane i skorodowany metal w gabinecie chirurgii stomatologicznej są skolonizowane przez drobnoustroje w ilości 10–10 000 jtk/100 cm²"),
            (7,"zanieczyszczenie mikrobiologiczne gładkich powierzchni w sali szpitalnej mieści się w zakresie od 260 jtk/100 cm² (tace) do 1085 jtk/100 cm² (klamki)")],
),
"chs-02-015": dict(
  correctReason="Rola powietrza ma dwa człony, które trzeba rozdzielić: **nie sprzyja** rozwojowi drobnoustrojów, a jednocześnie jest **głównym czynnikiem ich przenoszenia** między organizmami żywymi oraz między organizmami a materią abiotyczną.",
  distractors={
    "b":"Przypisuje powietrzu sprzyjanie rozwojowi drobnoustrojów, czemu podręcznik zaprzecza.",
    "c":"Pomija przenoszenie na materię abiotyczną, które podręcznik wymienia wprost.",
    "d":"Odwraca oba człony: powietrze nie sprzyja rozwojowi, ale przenosi.",
    "e":"Wentylacja usuwa cząstki zakaźne, ale powietrze gabinetu nie jest jałowe; w badaniach stwierdzano około 100 jtk/1 m³.",
  },
  takeaway="Powietrze nie hoduje drobnoustrojów, ale je przenosi: między ludźmi oraz z ludzi na powierzchnie.",
  evidence=[(9,"Powietrze nie jest środowiskiem sprzyjającym rozwojowi mikroorganizmów, ale jest głównym czynnikiem przenoszenia drobnoustrojów pomiędzy organizmami żywymi i organizmami żywymi a materią abiotyczną. Liczba drobnoustrojów w powietrzu badanym w gabinecie chirurgii stomatologicznej kształtuje się na poziomie 100 jtk/1 m³")],
),
"chs-02-017": dict(
  correctReason="Badanie dwóch zdrowych pacjentek w trakcie leczenia implantologicznego wykazało, że **skład mikroflory i liczba patogenów** były u każdej inne. Różnice dotyczyły śliny, powierzchni zębów i tymczasowych śrub gojących.",
  distractors={
    "a":"Skład mikroflory również był odmienny, nie tylko liczba patogenów.",
    "c":"Liczba patogenów również była odmienna, nie taka sama.",
    "d":"Mikroflora śliny różniła się między pacjentkami, podobnie jak mikroflora zębów i śrub gojących.",
    "e":"Zestawy gatunków na śrubach gojących różniły się od zębów i śliny oraz między pacjentkami; składy się nie pokrywały.",
  },
  takeaway="Każdy pacjent ma własny skład mikroflory i własną liczbę patogenów, dlatego każdy zabieg wykonuje się w warunkach aseptycznych.",
  evidence=[(8,"Wykazali oni, że każda pacjentka ma inny skład mikroflory i inną liczbę patogenów. Ponadto różnią się skład śliny, powierzchni zębów, a także wprowadzonych tymczasowo śrub gojących (tab. 2.2).")],
),
"chs-02-018": dict(
  correctReason="Postępowanie po zakłuciu ma stałą kolejność: **nie tamować** krwawienia, umyć ranę wodą z mydłem, osuszyć i jak najszybciej założyć jałowy opatrunek. Środek antyseptyczny jest tylko alternatywą bez dowodów na większą skuteczność.",
  distractors={
    "b":"Uciskanie odwraca pierwszą zasadę: ranie pozwala się krwawić, krwi się nie tamuje.",
    "c":"Antyseptyk to alternatywa dla wody z mydłem, ale nie ma doniesień potwierdzających jego wyższą skuteczność.",
    "d":"Osuszoną ranę zabezpiecza się jałowym opatrunkiem jak najszybciej, a zgłoszenie do Inspektora Sanitarnego następuje do 24 godzin, nie po dniu pracy.",
    "e":"0,9% NaCl służy do płukania oczu, a preparat do odkażania błon śluzowych do płukania ust; nie są to procedury dla rany kłutej skóry.",
  },
  takeaway="Zakłucie: krwawić, myć wodą z mydłem, osuszyć, jałowy opatrunek; wpis do książki zakłuć i zgłoszenie do 24 godzin.",
  trap="Płyny do oczu (woda, 0,9% NaCl) i do ust (preparat do błon śluzowych) nie wchodzą do zaopatrzenia rany kłutej skóry.",
  evidence=[(19,"dopuścić, aby rana krwawiła, nie tamować krwi, - umyć ranę wodą z mydłem, - alternatywnie można przemyć ranę środkiem antyseptycznym, jednak nie ma doniesień naukowych, które potwierdzają, iż można uzyskać tym sposobem lepszą skuteczność, - osuszoną ranę należy jak najszybciej zabezpieczyć jałowym opatrunkiem."),
            (19,"Lekarz ma prawny obowiązek zgłaszania wystąpienia lub podejrzenia wystąpienia zdarzeń niepożądanych do właściwego Inspektora Sanitarnego do 24 godzin.")],
),
"chs-02-019": dict(
  correctReason="Chirurgiczne przygotowanie rąk stosuje się **wyłącznie na rękach już czystych i suchych**. Najpierw zmywa się widoczne zabrudzenia mydłem i czyści paznokcie przyrządem pod bieżącą wodą, dopiero potem odkaża dezynfektantem antybakteryjnym przez minimum 60 sekund.",
  distractors={
    "a":"Szczoteczki podręcznik nie zaleca; paznokcie czyści się przyrządem do czyszczenia paznokci.",
    "b":"Dezynfektant nakłada się na ręce czyste i suche, nie wilgotne.",
    "c":"Czas minimum 60 sekund dotyczy samej procedury przygotowania rąk; jałowy fartuch zakłada się po niej, przed rękawicami.",
    "e":"Minimum to 60 sekund; podręcznik nie przewiduje skrócenia procedury dla zabiegów ambulatoryjnych.",
  },
  takeaway="Chirurgiczne przygotowanie rąk: tylko na czystych i suchych rękach, bez szczoteczki, minimum 60 sekund.",
  trap="Mycie mydłem usuwa brud, dezynfekcja zabija drobnoustroje; to dwa etapy, a drugi wymaga suchej skóry.",
  evidence=[(16,"Następnie przy użyciu przyrządu do czyszczenia paznokci (nie zaleca się szczoteczki) powinien umyć je pod bieżącą wodą. Kolejnym krokiem jest odkażanie rąk za pomocą dezynfektanta antybakteryjnego. Zastosowanie techniki chirurgicznego przygotowania rąk jest możliwe jedynie w przypadku, gdy ręce są już czyste i suche. Czas trwania procedury chirurgicznego przygotowania rąk powinien wynosić minimum 60 sekund"),
            (16,"Zakładanie rękawic chirurgicznych jałowych musi być poprzedzone chirurgicznym przygotowaniem rąk. Rękawice powinny być zakładane po ubraniu jałowego chirurgicznego fartucha.")],
),
"chs-02-022": dict(
  correctReason="Zamkniętego worka lub pojemnika z odpadami **nie otwiera się ponownie**; to jedna z zasad postępowania z odpadami medycznymi. Pozostałe cztery opisy są zgodne z listą zasad.",
  distractors={
    "a":"Zgodne z zasadami: pojemniki i worki zapełnia się najwyżej do 2/3 objętości, tak aby dało się je bezpiecznie zamknąć.",
    "b":"Zgodne z zasadami: odpady o ostrych końcach trafiają do pojemników jednorazowych, odpornych na przebicie, przekłucie i wilgoć.",
    "c":"Zgodne z zasadami: wysoce zakaźne odpady przechowuje się w miejscu powstawania nie dłużej niż 24 godziny.",
    "e":"Zgodne z zasadami: odpady inne niż niebezpieczne zalicza się do odpadów komunalnych.",
  },
  takeaway="Odpady: do 2/3 objętości, ostre do pojemników odpornych na przebicie, zamkniętego worka nie otwierać, wysoce zakaźne do 24 godzin w miejscu powstania.",
  trap="Pytanie o zasadę niezgodną: cztery opisy są prawdziwe, a fałszywy jest ten, który pozwala otworzyć zamknięty worek.",
  evidence=[(21,"pojemniki lub worki można zapełnić najwyżej do 2/3 objętości w sposób umożliwiający ich bezpieczne zamknięcie, - odpady o ostrych końcach należy wrzucać do pojemników jednorazowych, odpornych na przebicie, przekłucie lub wilgoć, - ponownie nie należy otwierać zamkniętego pojemnika lub worka, w którym magazynuje się odpady, - odpady inne niż niebezpieczne należy zaliczać do odpadów komunalnych, - wysoce zakaźne odpady medyczne mogą być przechowywane w miejscu ich powstawania nie dłużej niż 24 godziny")],
),
"chs-02-023": dict(
  correctReason="Obie procedury mają wspólne etapy: preparat, odczekanie czasu podanego przez producenta, przepłukanie wodą, wykonanie co najmniej raz dziennie i na koniec dnia. Różnica leży w sposobie kontaktu preparatu z powierzchnią: do spluwaczki preparat się **wlewa i szczotkuje**, w układzie ssącym preparat jest **zasysany** po 200 ml wody.",
  distractors={
    "a":"Czas podany przez producenta obowiązuje w obu procedurach.",
    "b":"Przepłukanie wodą kończy obie procedury, także dezynfekcję spluwaczki.",
    "c":"Obie procedury wykonuje się minimum raz dziennie i bezwzględnie na koniec dnia pracy.",
    "d":"Zassanie 200 ml wody dotyczy tylko ślinociągu i ssaka; do spluwaczki preparat się wlewa.",
  },
  takeaway="Ssak i ślinociąg: 200 ml wody, zassanie preparatu, czas, płukanie; spluwaczka: wlanie preparatu, szczotkowanie, czas, płukanie.",
  contrast=[["Etap","Ssak i ślinociąg","Spluwaczka"],["Początek","zassanie 200 ml wody","wlanie preparatu"],["Preparat","zasysany","wyszczotkowany"],["Zakończenie","przepłukanie wodą","przepłukanie wodą"]],
  evidence=[(20,"Dezynfekcja ślinociągu i ssaka powinna być wykonywana w następujących etapach: - zassać do ślinociągu 200 ml wody, - zassać środek dezynfekcyjny, - pozostawić węża z dezynfektantem na czas polecany przez producenta preparatu, - przepłukać narzędzia wodą. Dezynfekcja spluwaczki polega na wlaniu do niej odpowiedniej ilości preparatu dezynfekcyjnego, wyszczotkowaniu, pozostawieniu środka w czasie polecanym przez producenta, a następnie przepłukaniu wodą."),
            (20,"Procedurę dezynfekcji tych elementów wyposażenia należy stosować minimum jeden raz dziennie i bezwzględnie na koniec dnia pracy.")],
),
"chs-02-024": dict(
  correctReason="Na czas pracy urządzeń szybkoobrotowych pacjent dostaje **okulary ochronne**, bo narzędzia o dużej prędkości obrotowej rozpryskują ciecz, która może trafić do oka. Pozostałe elementy przygotowania (serweta, płukanie przed i po zabiegu, preparaty z lizozymem) mają odrębne funkcje i nie zastępują się nawzajem.",
  distractors={
    "a":"Serweta zabezpiecza odzież i daje jałowe pole pracy; płukanie środkiem aseptycznym wykonuje się niezależnie od niej.",
    "b":"Płukanie jamy ustnej zaleca się przed zabiegiem i po nim.",
    "c":"Roztwory 0,2% chlorheksydyny, nadmanganianu potasu i preparaty ziołowe podręcznik wymienia równorzędnie jako najczęściej stosowane, bez hierarchii.",
    "d":"Lizozym w preparatach do dezynfekcji błon śluzowych działa przeciwdrobnoustrojowo.",
  },
  takeaway="Przygotowanie pacjenta: jałowa serweta, płukanie przed i po zabiegu (0,2% chlorheksydyna, nadmanganian potasu, zioła, lizozym), okulary przy narzędziach szybkoobrotowych.",
  evidence=[(19,"Przed zabiegiem i po nim lekarz powinien polecić pacjentowi, aby przepłukał jamę ustną środkiem aseptycznym. Najczęściej wykorzystuje się do tego celu roztwory na bazie 0,2% chlorheksydyny, nadmanganianu potasu lub preparaty na bazie ziół. Można również stosować środki do dezynfekcji błon śluzowych i ran, które zawierają lizozym działający przeciwdrobnoustrojowo. Na czas zabiegu, podczas którego będą używane urządzenia szybkoobrotowe, należy zabezpieczyć pacjentowi oczy za pomocą okularów.")],
),
"chs-02-025": dict(
  correctReason="Po wizycie pacjenta powierzchnie zmywalne dezynfekuje się preparatem biobójczym (wiruso-, bakterio-, prątko- i grzybobójczym), a miejsca trudno dostępne **przeciera chusteczkami** nasączonymi środkiem. Spryskiwania się nie zaleca; dopuszczalny jest jedynie spryskiwacz tworzący pianę. Po czasie podanym przez producenta powierzchnię się myje.",
  distractors={
    "a":"Spryskiwania powierzchni podręcznik nie zaleca; wyjątkiem jest spryskiwacz tworzący pianę.",
    "c":"Zamgławianie całego gabinetu wykonuje się raz dziennie, nie po każdym pacjencie.",
    "d":"Woda dejonizowana służy do płukania wierteł po dezynfekcji, nie do odkażania powierzchni.",
    "e":"Po odczekaniu czasu producenta powierzchnię się myje; preparatu nie zostawia się do końca dnia.",
  },
  takeaway="Powierzchnie po pacjencie: przetrzeć preparatem biobójczym, trudno dostępne chusteczką, odczekać czas producenta, umyć; bez spryskiwania.",
  evidence=[(15,"Nie zaleca się spryskiwania powierzchni, można zastosować jedynie spryskiwacz tworzący pianę. Należy przecierać miejsca trudnodostępne chusteczkami nasączonymi środkiem biobójczym. Po zastosowaniu preparatu biobójczego trzeba chwilę odczekać, zapewniając skuteczność biobójczą, która jest określona przez producenta."),
            (15,"zdezynfekowaniu powierzchni przygotowanym preparatem, - odczekaniu czasu, który określił producent preparatu, - umyciu powierzchni")],
),
"chs-02-027": dict(
  correctReason="Materiał zakaźny w oku wymaga **obfitego przepłukania czystą wodą lub 0,9% NaCl**. To postępowanie miejscowe, niezależne od późniejszego wpisu do książki zakłuć i zgłoszenia do Inspektora Sanitarnego.",
  distractors={
    "a":"Antyseptyk do ran skóry to alternatywa przy skaleczeniu skórnym, nie przy ekspozycji oka.",
    "b":"0,2% chlorheksydyna służy do płukania jamy ustnej pacjenta przed zabiegiem i po nim, nie do oka.",
    "d":"Oko trzeba obficie przepłukać; pozostawienie bez płukania jest odwrotnością zalecenia.",
    "e":"Zgłoszenie do Inspektora Sanitarnego następuje do 24 godzin i nie zastępuje natychmiastowego płukania oka.",
  },
  takeaway="Ekspozycja oka: obficie woda lub 0,9% NaCl; ust: wypluć i przepłukać preparatem do błon śluzowych; skóra: krwawić, mydło, jałowy opatrunek.",
  contrast=[["Miejsce ekspozycji","Postępowanie miejscowe"],["Rana kłuta","krwawić, woda z mydłem, jałowy opatrunek"],["Oko","obfite płukanie wodą lub 0,9% NaCl"],["Usta","wypluć, przepłukać preparatem do błon śluzowych"]],
  evidence=[(19,"Jeśli materiał zakaźny dostanie się do oczu, należy je obficie przepłukać czystą wodą lub roztworem 0,9% NaCl. W przypadku dostania się materiału zakaźnego do ust, trzeba go natychmiast wypluć i przepłukać jamę ustną preparatem, który jest używany do odkażania błon śluzowych.")],
),
"chs-02-029": dict(
  correctReason="Łańcuch czasowy odpadów: wysoce zakaźne w miejscu powstawania **do 24 godzin**, wstępne magazynowanie na terenie placówki **maksymalnie 72 godziny**, potem chłodnia w wyznaczonym pomieszczeniu do 30 dni, a następnie utylizacja.",
  distractors={
    "a":"12 godzin nie odpowiada żadnemu limitowi z podręcznika.",
    "b":"24 godziny to limit dla wysoce zakaźnych odpadów w miejscu ich powstawania, nie dla wstępnego magazynowania.",
    "c":"48 godzin nie występuje wśród limitów podanych w podręczniku.",
    "e":"96 godzin przekracza dopuszczalne 72 godziny.",
  },
  takeaway="24 h w miejscu powstania (wysoce zakaźne), 72 h wstępnego magazynowania, 30 dni w chłodni, potem utylizacja.",
  evidence=[(21,"wysoce zakaźne odpady medyczne mogą być przechowywane w miejscu ich powstawania nie dłużej niż 24 godziny, - przechowywanie odpadów na terenie placówki należy skrócić do niezbędnego minimum; wstępne magazynowanie może trwać maksymalnie 72 godziny, a następnie odpady powinny trafić do chłodni w pomieszczeniu specjalnie przeznaczonym do tego celu; po maksymalnie 30 dniach przechowywania w warunkach chłodniczych odpady muszą zostać zutylizowane.")],
),
"chs-02-031": dict(
  correctReason="Kolejność jest stała: **dezynfekcja** w naczyniu przez czas podany przez producenta, **płukanie** wodą dejonizowaną lub myjka ultradźwiękowa, osuszenie i kontrola czystości, pakiet, **sterylizacja**. Wyjaławianie zawsze poprzedza wstępna dezynfekcja i oczyszczenie z resztek organicznych, bo cząstki organiczne sprzyjają rozwojowi mikroorganizmów.",
  distractors={
    "a":"Dezynfekcja jest pierwszym etapem, nie następuje po sterylizacji.",
    "b":"Etapu dezynfekcji nie wolno pominąć: proces wyjaławiania zawsze poprzedza wstępna dezynfekcja i dokładne oczyszczenie.",
    "d":"Po myjce narzędzia trzeba osuszyć, zapakować i wysterylizować; przechowywanie luzem pomija sterylizację.",
    "e":"Czas dezynfekcji określa producent preparatu, a narzędzia osusza się i pakuje przed sterylizacją.",
  },
  takeaway="Wiertła: dezynfekcja, płukanie lub myjka ultradźwiękowa, osuszenie i kontrola, pakiet, autoklaw; nigdy sterylizacja brudnego narzędzia.",
  evidence=[(20,"Po użyciu należy włożyć brudne wiertła do naczynia ze środkiem dezynfekcyjnym. - Pozostawić narzędzia w naczyniu zgodnie z zaleceniami producenta preparatu. - Po tym czasie wypłukać wiertła w wodzie dejonizowanej lub umieścić je w myjce ultradźwiękowej. - Narzędzia osuszyć i sprawdzić, czy są czyste, zapakować w pakiety. - Wysterylizować narzędzia."),
            (20,"Należy pamiętać, aby proces wyjaławiania zawsze był poprzedzony wstępną sterylizacją i dokładnym oczyszczeniem oraz umyciem z resztek organicznych")],
),
"chs-02-032": dict(
  correctReason="SARS-CoV-2 wnika do komórek przez receptory **ACE2**, licznie obecne w gruczołach ślinowych. Przy gorszej odporności zajmuje dolne drogi oddechowe: w pneumocytach, gdzie ACE2 jest bardzo dużo, intensywnie się namnaża i **niszczy je**, co upośledza zaopatrzenie organizmu w tlen.",
  distractors={
    "b":"Receptory ACE2 występują w gruczołach ślinowych licznie, nie śladowo.",
    "c":"Wirus niszczy pneumocyty; podręcznik wiąże niedotlenienie z ich niszczeniem, nie z obrzękiem ściany pęcherzyków.",
    "d":"Dolne drogi oddechowe wirus zajmuje przy gorszej odporności chorego, nie przy lepszej.",
    "e":"Wnikanie przez receptory ACE2 poprzedza namnażanie w komórkach nosa i gardła, nie odwrotnie.",
  },
  takeaway="ACE2 (ślinianki, nos i gardło, pneumocyty): wnikanie, a przy słabszej odporności niszczenie pneumocytów i niedotlenienie.",
  evidence=[(22,"Wirus SARS-CoV-2 wykorzystuje receptory ACE2 (enzym konwertujący angiotensynę typu II; Angiotensin-converting enzyme 2) występujące licznie w gruczołach ślinowych, przez które wnika do komórek w obrębie nosa i/lub gardła oraz szybko się namnaża, atakując kolejne komórki. Proces chorobowy może zakończyć się na początkowym etapie zakażenia, jednak przy gorszej odporności chorego wirus może zajmować także dolne drogi oddechowe. W pneumocytach, gdzie obecność receptorów ACE2 jest bardzo duża, dochodzi do intensywnego namnażania się wirusa i ich niszczenia, co wiąże się z upośledzeniem zaopatrzenia w tlen całego organizmu.")],
),
"chs-02-034": dict(
  correctReason="Kryterium jest **pilność**: zabiegi bez możliwości odroczenia dotyczą bólu, zapalenia, zropienia, urazów i podejrzenia nowotworu. Usunięcie zęba zatrzymanego wywołującego silne dolegliwości bólowe lub stan zapalny jest wprost na tej liście.",
  distractors={
    "b":"Usunięcie zęba ze wskazań ortodontycznych to procedura planowa, wymieniona wśród odraczanych do zniesienia stanu pandemii.",
    "c":"Zabiegi implantologiczne należą do procedur planowych, które mogą być odroczone.",
    "d":"Zabiegi augmentacyjne należą do procedur planowych, które mogą być odroczone.",
    "e":"Na liście zabiegów bez odroczenia są torbiele w przypadkach zropienia; torbiel bez cech zropienia tego warunku nie spełnia.",
  },
  takeaway="W pandemii bez odroczenia: ząb przyczynowy, nacięcie ropnia, bolesny lub zapalny ząb zatrzymany, zropiałe torbiele, urazy, biopsja przy podejrzeniu nowotworu.",
  evidence=[(23,"usunięcie zęba przyczynowego, - wewnątrz- i zewnątrzustne nacięcie ropnia, - usunięcie zęba zatrzymanego będącego przyczyną silnych dolegliwości bólowych lub stanu zapalnego, - zabiegi leczenia torbieli i innych zmian zębopochodnych w przypadkach zropienia"),
            (24,"Natomiast procedury planowe, m.in. zabiegi implantologiczne i augmentacyjne oraz usunięcie zęba ze wskazań ortodontycznych, mogą być odroczone do czasu zniesienia stanu pandemii.")],
),
"chs-02-035": dict(
  correctReason="Odzież ochronną z tkaniny pierze się w pralce w temperaturze **minimum 60°C przez co najmniej 40 minut**; sprzęt wielorazowy dezynfekuje się skutecznym środkiem biobójczym.",
  distractors={
    "b":"Podręcznik podaje jedną parę parametrów: 60°C i 40 minut; 70°C przez 20 minut nie jest wymaganym minimum.",
    "c":"80°C przez 25 minut nie odpowiada podanym parametrom minimalnym.",
    "d":"90°C przez 30 minut nie odpowiada podanym parametrom minimalnym.",
    "e":"95°C przez 15 minut nie odpowiada podanym parametrom minimalnym.",
  },
  takeaway="Tkaninowa odzież ochronna w pandemii: pralka, minimum 60°C, co najmniej 40 minut.",
  evidence=[(25,"Odzież ochronną wykonaną z tkaniny należy prać w pralce w temperaturze minimum 60°C przez co najmniej 40 minut, a sprzęt wielorazowego użytku należy zdezynfekować skutecznym środkiem biobójczym.")],
),
"chs-02-038": dict(
  correctReason="Kolejność zakładania: **dezynfekcja rąk, fartuch jednorazowy z długim rękawem, maseczka FFP2 z maską chirurgiczną, okulary ochronne i przyłbica, rękawice** zakrywające nadgarstki i mankiety fartucha. Rękawice są ostatnie, bo mają objąć mankiety; dwóch par nie zaleca się.",
  distractors={
    "a":"Maski przed fartuchem odwracają drugi i trzeci etap; fartuch zakłada się przed maskami.",
    "c":"Dezynfekcja rąk jest pierwsza, przed fartuchem; ochrona oczu idzie po maskach, nie przed nimi.",
    "d":"Maski zakłada się przed ochroną oczu, nie po niej.",
    "e":"Rękawice są ostatnie, po ochronie oczu, bo zakrywają mankiety fartucha.",
  },
  takeaway="Ręce, fartuch, maski, oczy, rękawice; zdejmowanie zaczyna się od dezynfekcji rękawic i nowej pary przed zdjęciem fartucha.",
  trap="Zdejmowanie nie jest lustrzanym odbiciem zakładania: po zdjęciu rękawic i dezynfekcji rąk zakłada się nową parę, dopiero potem zdejmuje fartuch.",
  evidence=[(25,"Etapy zakładania środków ochrony osobistej: - dezynfekcja rąk, - ubranie jednorazowego fartucha z długim rękawem, - założenie maseczki FFP2 i maski chirurgicznej (maski są jednorazowego użytku), - założenie okularów ochronnych i przyłbicy, - ubranie rękawic jednorazowych, zakrywając nadgarstki i mankiety fartucha (nie jest zalecane zakładanie dwóch par rękawic)."),
            (25,"Etapy zdejmowania środków ochrony osobistej: - dezynfekcja rękawic, - ostrożne zdjęcie rękawic, - dezynfekcja rąk, - założenie nowej pary rękawic, - zdejmowanie fartucha")],
),
"chs-02-039": dict(
  correctReason="Na powierzchniach zanieczyszczonych śliną wirus zachowuje zakaźność około **2 dni w temperaturze pokojowej** i **do 28 dni w 4°C**; chłód wydłuża przetrwanie. Nie wchłania się przez skórę, ale nieumyte ręce przenoszą go w okolicę ust i nosa.",
  distractors={
    "a":"Odwraca wartości: 28 dni dotyczy 4°C, około 2 dni temperatury pokojowej.",
    "b":"Przetrwanie zależy od temperatury: około 2 dni w pokojowej kontra 28 dni w 4°C.",
    "c":"Wirus nie wchłania się przez skórę; ryzyko wynika z przeniesienia rękami na błony śluzowe ust i nosa.",
    "d":"Kontakt z wydzielinami chorego niesie duże ryzyko, a wirus przetrwa na powierzchni dni, nie godziny.",
  },
  takeaway="SARS-CoV-2 na powierzchni: około 2 dni w temperaturze pokojowej, do 28 dni w 4°C; nie przez skórę, lecz z rąk na usta i nos.",
  evidence=[(23,"SARS-CoV-2 nie wchłania się przez skórę, jednak istnieje duże ryzyko zakażenia przez kontakt z wydzielinami chorego, ponieważ wirus może zostać mimowolnie przeniesiony z nieumytych rąk w okolicę ust czy nosa. Na powierzchniach zanieczyszczonych, np. śliną osób chorych, wirus zachowuje zdolność do zakażenia w temperaturze pokojowej około 2 dni, a w temperaturze 4°C do 28 dni.")],
),
"chs-02-040": dict(
  correctReason="Dwa zabiegi trzeba rozdzielić według pilności. Nacięcie ropnia i usunięcie zęba przyczynowego są na liście procedur **bez możliwości odroczenia**; augmentacja wyrostka to procedura planowa, którą **odracza się** do zniesienia stanu pandemii.",
  distractors={
    "a":"Ropień z silnym bólem wymaga pilnej interwencji i nie podlega odroczeniu.",
    "b":"Augmentacja jest procedurą planową; w pandemii świadczenia ogranicza się do pilnych.",
    "d":"Odwraca pilność: ropień jest pilny, augmentacja planowa.",
    "e":"Teleporada służy ocenie, czy procedurę można odroczyć; przy ropniu i silnym bólu zabieg jest pilny, a odroczenie o 14 dni dotyczy wątpliwości w kontroli epidemiologicznej, nie stanów ostrych.",
  },
  takeaway="W pandemii pilne (ropień, ząb przyczynowy) wykonuje się, planowe (augmentacja, implanty) odracza, nawet u tego samego pacjenta.",
  evidence=[(23,"Kontakt z pacjentem rozpoczyna się wówczas od teleporady w celu określenia problemu zdrowotnego i oceny konieczności wykonania procedury leczniczej lub jej odroczenia. Podczas oceny należy uwzględnić stany wymagające doraźnej pomocy w tzw. stanie ostrym"),
            (23,"usunięcie zęba przyczynowego, - wewnątrz- i zewnątrzustne nacięcie ropnia"),
            (24,"procedury planowe, m.in. zabiegi implantologiczne i augmentacyjne oraz usunięcie zęba ze wskazań ortodontycznych, mogą być odroczone do czasu zniesienia stanu pandemii")],
),
"chs-02-042": dict(
  correctReason="Bliski kontakt z pacjentem z COVID-19 **bez właściwych zabezpieczeń** wyklucza z pracy: osoba pozostaje **14 dni na kwarantannie** i ocenia swój stan zdrowia. Brak objawów nie zmienia zasady, bo wstępna ocena nie wykrywa nosicieli bezobjawowych.",
  distractors={
    "a":"Maska założona po fakcie nie znosi konsekwencji kontaktu bez zabezpieczeń; obowiązuje kwarantanna.",
    "c":"Personel po takim kontakcie nie może pozostać w gabinecie i pracy, także poza salą zabiegową.",
    "d":"Kwarantanna zaczyna się od kontaktu, nie od pojawienia się objawów.",
    "e":"Podręcznik podaje 14 dni; wykrywalność RNA wirusa w kale do 30. dnia choroby nie wyznacza długości kwarantanny.",
  },
  takeaway="Kontakt z COVID-19 bez zabezpieczeń = 14 dni kwarantanny z oceną stanu zdrowia, niezależnie od objawów.",
  evidence=[(23,"Bliski kontakt z pacjentem z COVID-19 bez właściwych zabezpieczeń powoduje, iż personel nie może pozostać w gabinecie i pracy. Osoby te powinny przez 14 dni od kontaktu pozostać na kwarantannie i dokonywać oceny swojego stanu zdrowia."),
            (22,"RNA wirusa SARS-CoV-2 wykryto nie tylko w wymazach z jamy nosowo-gardłowej lub gardła i w ślinie, lecz także w moczu i kale pobranych od pacjentów z COVID-19 w okresie od 8. do 30. dnia choroby")],
),
"chs-02-043": dict(
  correctReason="Procedury z narzędziami rotacyjnymi chłodzonymi wodno-powietrznie wytwarzają **znacznie więcej aerozolu** niż mówienie, kaszel czy kichanie. Cząstki wirusa stwierdzano w powietrzu sali zabiegowej w odległości **2,0–4,8 m** od pacjenta.",
  distractors={
    "a":"Odwraca proporcję: procedury chirurgiczne przewyższają mówienie i kichanie pod względem wytwarzania aerozolu.",
    "c":"Największe rozpylanie daje właśnie chłodzenie wodno-powietrzne narzędzi rotacyjnych, nie narzędzia ręczne.",
    "d":"Cząstki sięgają 2,0–4,8 m od pacjenta, nie 0,5 m.",
    "e":"Zanieczyszczenie korytarza aerozolem z sali jest możliwe teoretycznie, ale nie jest uznawane za duże ryzyko.",
  },
  takeaway="Narzędzia rotacyjne z chłodzeniem wodno-powietrznym = największy aerozol; cząstki SARS-CoV-2 do 2,0–4,8 m od pacjenta.",
  evidence=[(23,"Największe rozpylanie aerozolu następuje podczas wykonywania procedur chirurgicznych z zastosowaniem narzędzi rotacyjnych z chłodzeniem wodno-powietrznym. [...] ryzyko wytworzenia aerozoli jest znacznie większe niż podczas mówienia, kaszlu czy kichania. Cząstki SARS-CoV-2 są obecne w powietrzu w sali zabiegowej w odległości do 2,0–4,8 m od pacjenta z COVID-19."),
            (24,"Istnieje teoretyczna możliwość zanieczyszczenia powietrza na korytarzu aerozolem z sali zabiegowej, jednak nie jest to uznawane za duże ryzyko.")],
),
"chs-02-044": dict(
  correctReason="Maskę wymienia się na nową, gdy uległa **zabrudzeniu lub jest wilgotna** od wydychanego powietrza; maska dotknięta brudną powierzchnią nie nadaje się do użytku. Maska i pozostałe środki ochrony osobistej są zmieniane po każdej opiece nad pacjentem.",
  distractors={
    "a":"Zawilgocenie jest wskazaniem do wymiany; nie czeka się do końca dyżuru.",
    "b":"Maski dotkniętej brudną powierzchnią nie używa się; spryskiwanie jej nie jest przewidziane.",
    "c":"Po opiece nad pacjentem zmienia się maskę i wszystkie pozostałe środki ochrony osobistej.",
    "d":"Wspólne posiłki bez zachowania odległości niosą bardzo duże ryzyko zakażenia.",
  },
  takeaway="Maska: nowa przy zabrudzeniu, zawilgoceniu lub dotknięciu brudnej powierzchni; wszystkie środki ochrony po każdym pacjencie; wspólne posiłki = duże ryzyko.",
  evidence=[(25,"Osoby stosujące maski powinny pamiętać, aby wymieniać je na nowe, gdy uległy zabrudzeniu lub są wilgotne od wydychanego powietrza. Maska nie powinna być użyta, jeżeli została dotknięta brudnymi powierzchniami z jakiegokolwiek powodu. Maska medyczna i wszystkie pozostałe środki ochrony osobistej powinny być zmieniane po każdej opiece nad pacjentem."),
            (25,"ryzyko zakażenia wirusem podczas spożywania posiłków w pomieszczeniu socjalnym, w którym przebywa jednocześnie kilka osób, bez zachowania bezpiecznej odległości od siebie, jest bardzo duże")],
),
}

```

**Claude created `content_ss.py`**

```python
# -*- coding: utf-8 -*-
# CHS-02 — zestawienia (statement_set). Źródło: Rahnama T. 1, rozdz. 2, s. 7–28.
# statements: (numer, isTrue, rationale, correction|None). Tekst stwierdzenia bierze builder z trzonu 1:1.

SS = {
"chs-02-003": dict(
  statements=[
    (1, True,  "Podręcznik definiuje inokulację jako wstrzyknięcie.", None),
    (2, True,  "Inhalacja obejmuje drogę kropelkową lub przez aerozol.", None),
    (3, True,  "W tabeli dróg przenoszenia HBV, HCV i HDV mają wpisaną inokulację.", None),
    (4, False, "Wirus grypy ma w tabeli wpisaną inhalację, nie inokulację.", "Zakażenie wirusem grypy szerzy się w gabinecie drogą inhalacji."),
    (5, False, "Kontakt oznacza dotykanie zanieczyszczonych powierzchni; wstrzyknięcie to inokulacja.", "Kontakt jako droga szerzenia oznacza dotykanie zanieczyszczonych powierzchni."),
  ],
  takeaway="Trzy drogi w gabinecie: inhalacja (kropelki i aerozol), inokulacja (wstrzyknięcie), kontakt (dotyk powierzchni); wirusy zapalenia wątroby przez inokulację, grypa przez inhalację.",
  trap="Inokulacja i kontakt różnią się mechanizmem: wstrzyknięcie przez skórę kontra dotknięcie zanieczyszczonej powierzchni.",
  evidence=[(11,"inhalacja (droga kropelkowa lub przez aerozol), - inokulacja (wstrzyknięcie), - kontakt (dotykanie powierzchni)."),
            (10,"HBV, HCV, HDV | Zapalenie wątroby | Inokulacja / Wirus grypy | Grypa | Inhalacja")],
),
"chs-02-010": dict(
  statements=[
    (1, False, "Nieprawidłowe stężenie może sprawić, że środek nie będzie skuteczny biobójczo.", "Nieprawidłowe przygotowanie stężenia roztworu roboczego może pozbawić preparat skuteczności biobójczej."),
    (2, False, "UV odkaża tylko niewielką objętość powietrza i powierzchnie oświetlone bezpośrednio; całą kubaturę obejmuje jedynie zamgławianie.", "Odkażanie powietrza promieniowaniem ultrafioletowym obejmuje tylko niewielką objętość powietrza i powierzchnie oświetlone bezpośrednio."),
    (3, True,  "Tabela środków dezynfekcyjnych podaje dla alkoholi stężenie 60–80%.", None),
    (4, True,  "Metody dezynfekcji mają być skuteczne, czyli cechować się dużą zdolnością penetracji, i nie zwiększać chropowatości powierzchni.", None),
    (5, False, "Chemicznie odkaża się najczęściej powierzchnie; powietrze odkaża się zwykle metodą fizyczną, promieniowaniem UV.", "W gabinetach opieki ambulatoryjnej powietrze odkaża się zwykle metodą fizyczną, promieniowaniem ultrafioletowym."),
  ],
  takeaway="Powierzchnie odkaża się chemicznie (alkohole 60–80%, chlorowce, czwartorzędowe sole amoniowe), powietrze fizycznie UV; całą kubaturę naraz obejmuje tylko zamgławianie.",
  trap="UV działa miejscowo; jedyną metodą na całą kubaturę pomieszczenia jest fumigacja, np. nadtlenkiem wodoru.",
  evidence=[(13,"Metody dezynfekcji należy dobierać w taki sposób, aby były skuteczne, czyli charakteryzowały się dużą zdolnością penetracji. [...] W gabinetach opieki ambulatoryjnej najczęściej stosuje się chemiczne metody odkażania powierzchni [...] Nieprawidłowe przygotowanie stężeń może powodować, że środek nie będzie skuteczny biobójczo. Powietrze jest zwykle odkażane metodą fizyczną przy użyciu promieniowania ultrafioletowego, ale UV pozwala tylko na miejscowe odkażanie niewielkiej objętości powietrza i małych powierzchni, na które promieniowanie pada bezpośrednio. Jednoczesne odkażanie powierzchni, wyposażenia i powietrza w całej kubaturze pomieszczenia jest możliwe jedynie przy zastosowaniu metod fumigacji"),
            (14,"Stężenie | 60–80% | 0,5–4% | Różne, w zależności od preparatu")],
),
"chs-02-013": dict(
  statements=[
    (1, True,  "Kropelki powyżej 100 μm szybko osadzają się pod wpływem własnego ciężaru i od razu zanieczyszczają powierzchnie.", None),
    (2, False, "Cząstki poniżej 100 μm unoszą się i pozostają w powietrzu wiele godzin, nie minut.", "Cząstki o średnicy mniejszej niż 100 μm unoszą się w powietrzu wiele godzin."),
    (3, False, "Dla cząstek powyżej 100 μm wnikanie drogą oddechową jest mało prawdopodobne; możliwe jest dla cząstek poniżej 100 μm.", "Wnikanie drogą oddechową cząstek o średnicy większej niż 100 μm jest mało prawdopodobne."),
    (4, True,  "Najczęściej groźny aerozol tworzy się podczas pracy ze skalerem ultradźwiękowym.", None),
    (5, True,  "Sprawna wentylacja mechaniczna usuwa cząstki zakaźne z gabinetu.", None),
  ],
  takeaway="Granica 100 μm: większe kropelki opadają w minuty i zanieczyszczają powierzchnie, mniejsze unoszą się godzinami i mogą być wdychane.",
  evidence=[(12,"Kropelki, które mają średnicę większą od 100 μm, szybko osadzają się na powierzchniach pod wpływem własnego ciężaru i natychmiast je zanieczyszczają. Natomiast cząstki o wielkości mniejszej niż 100 μm unoszą się i pozostają w powietrzu wiele godzin [...] Najczęściej groźny aerozol tworzy się podczas pracy ze skalerem ultradźwiękowym. Z uwagi na to bardzo ważne jest, aby w gabinecie sprawnie działała wentylacja mechaniczna, która usuwa cząstki zakaźne."),
            (12,"Wnikanie drogą oddechową | Mało prawdopodobne | Możliwe")],
),
"chs-02-014": dict(
  statements=[
    (1, False, "Procedura sprzątania wymaga odrębnego sprzętu do pomieszczeń zabiegowych i pozostałych.", "Do sprzątania pomieszczeń zabiegowych i pozostałych używa się odrębnego sprzętu."),
    (2, True,  "Kolejność mycia pomieszczeń jest nadrzędną zasadą procedury sprzątania.", None),
    (3, False, "Nadzór nad sterylizatorami obejmuje przeglądy techniczne oraz regularną konserwację.", "Nadzór nad sterylizatorami obejmuje przeglądy techniczne oraz regularną konserwację."),
    (4, True,  "Kompleksową dezynfekcję przez zamgławianie wykonuje się minimum raz dziennie i koniecznie na koniec dnia pracy.", None),
    (5, False, "Zakres kontroli wewnętrznej ma odpowiadać charakterowi udzielanych świadczeń zdrowotnych.", "Zakres kontroli wewnętrznej powinien odpowiadać charakterowi udzielanych świadczeń zdrowotnych."),
  ],
  takeaway="Osobny sprzęt i kolejność mycia, przeglądy i konserwacja sterylizatorów, zamgławianie na koniec dnia, kontrola wewnętrzna dopasowana do świadczeń.",
  evidence=[(13,"opracowanie wykazu urządzeń specjalistycznych (w tym sterylizatorów) i zgodny z prawem nadzór nad nimi, w szczególności realizacja przeglądów technicznych oraz regularna konserwacja [...] opracowanie procedury sprzątania, która zawiera nadrzędną zasadę kolejności mycia pomieszczeń za pomocą odrębnego sprzętu do pomieszczeń zabiegowych i pozostałych [...] zamgławianie minimum jeden raz dziennie oraz koniecznie na koniec dnia pracy [...] Ich zakres powinien odpowiadać charakterowi udzielanych świadczeń zdrowotnych")],
),
"chs-02-016": dict(
  statements=[
    (1, True,  "Waporyzowany nadtlenek wodoru działa wiruso-, bakterio-, grzybo- i sporobójczo.", None),
    (2, True,  "Nadtlenek wodoru rozkłada się na tlen i parę wodną.", None),
    (3, True,  "W optymalnych dawkach i czasie narażenia VHP oddziałuje głównie z mikroorganizmami i nie powoduje chropowacenia powierzchni.", None),
    (4, False, "Zamgławianie nadtlenkiem wodoru jest szybkie i przyjazne dla środowiska oraz ludzi, bo produkty rozkładu to tlen i para wodna.", "Zamgławianie nadtlenkiem wodoru jest metodą przyjazną dla środowiska i dla ludzi."),
    (5, True,  "Legionella pneumophila jest wymieniona wśród bakterii wysoce wrażliwych na dekontaminację VHP.", None),
  ],
  takeaway="Waporyzowany nadtlenek wodoru: pełne spektrum łącznie z zarodnikami, nie chropowaci powierzchni, rozkłada się na tlen i wodę, obejmuje całą kubaturę.",
  evidence=[(13,"Metoda ta jest szybka i jednocześnie przyjazna dla środowiska oraz ludzi, ponieważ nadtlenek rozkłada się na tlen i parę wodną."),
            (14,"Waporyzowany nadtlenek wodoru (Vaporized Hydrogen Peroxide — VHP) wykazuje szerokie spektrum działania wiruso-, bakterio-, grzybo- i sporobójczego [...] nie niszczy odkażanej powierzchni, tj. nie powoduje, że staje się ona bardziej chropowata. Wysoką wrażliwość na dekontaminację VHP wykazują gatunki patogennych bakterii, takie jak: Bacillus anthracis, Enterococcus faecium, Escherichia coli, Legionella pneumophila")],
),
"chs-02-020": dict(
  statements=[
    (1, False, "Spluwaczkę dezynfekuje się przez aspirowanie preparatu biobójczego; spryskiwania powierzchni podręcznik nie zaleca.", "Spluwaczkę dezynfekuje się przez aspirowanie preparatu biobójczego."),
    (2, False, "Kubki i chusteczki przy unicie opadają cząstki bioaerozolu, dlatego chusteczki podaje pacjentowi personel medyczny.", "Chusteczki higieniczne podaje pacjentowi personel medyczny."),
    (3, True,  "Przyrządy jednokrotnego użycia po wizycie trafiają do pojemnika na odpady medyczne.", None),
    (4, True,  "Po wizycie dezynfekuje się także klamki, fotele zabiegowe, sprzęt medyczny i inne miejsca, których dotykał pacjent.", None),
    (5, True,  "Cały gabinet myje się i dezynfekuje, najlepiej przez zamgławianie, raz dziennie.", None),
  ],
  takeaway="Spluwaczka przez aspirację preparatu, chusteczki z ręki personelu, jednorazówki do odpadów medycznych, dezynfekcja wszystkiego, czego dotykał pacjent, zamgławianie raz dziennie.",
  evidence=[(15,"Spluwaczka powinna być dezynfekowana poprzez aspirowanie preparatu biobójczego. Częstym źródłem zakażeń są jednorazowe kubki do płukania jamy ustnej oraz papierowe chusteczki higieniczne [...] Chusteczki powinny być podawane pacjentowi przez personel medyczny."),
            (15,"przyrządy jednokrotnego użycia powinny być wrzucone do pojemnika przeznaczonego na odpady medyczne. [...] Ważne jest, aby równocześnie dezynfekować także klamki, fotele zabiegowe, sprzęt medyczny i pozostałe miejsca, których dotykał pacjent. Nie zaleca się spryskiwania powierzchni [...] cały gabinet należy umyć i zdezynfekować najlepiej przez zamgławianie raz dziennie.")],
),
"chs-02-021": dict(
  statements=[
    (1, False, "Rękawice nie zastępują higieny rąk; dezynfekcja rąk obowiązuje niezależnie od nich.", "Rękawice nie zastępują higieny rąk personelu."),
    (2, True,  "Po kontakcie z pacjentem lub jego otoczeniem drobnoustroje żyją na rękach personelu od 2 do 60 minut.", None),
    (3, False, "Jałowe rękawice zakłada się po ubraniu jałowego fartucha chirurgicznego, a przed nimi wykonuje się chirurgiczne przygotowanie rąk.", "Jałowe rękawice chirurgiczne zakłada się po ubraniu jałowego fartucha chirurgicznego."),
    (4, False, "Ręce lub rękawice personelu mogą ulec skażeniu nawet podczas dotykania skóry pacjenta lub wykonywania „czystych” procedur.", "Ręce lub rękawice personelu mogą ulec skażeniu nawet podczas dotykania skóry pacjenta lub wykonywania „czystych” procedur."),
    (5, True,  "Rękawice zmienia się za każdym razem, kiedy lekarz odchodzi od unitu i pacjenta.", None),
  ],
  takeaway="Rękawice nie zastępują dezynfekcji rąk; drobnoustroje żyją na rękach 2–60 minut; kolejność: przygotowanie rąk, fartuch, rękawice.",
  evidence=[(16,"Na rękach personelu, po kontakcie z pacjentem lub jego otoczeniem, drobnoustroje żyją od 2 do 60 minut. [...] ręce lub rękawice personelu pracowników ochrony zdrowia mogą być skażone nawet podczas dotykania skóry pacjentów lub wykonywania „czystych” medycznych procedur."),
            (16,"Zakładanie rękawic chirurgicznych jałowych musi być poprzedzone chirurgicznym przygotowaniem rąk. Rękawice powinny być zakładane po ubraniu jałowego chirurgicznego fartucha. Należy pamiętać, że rękawice nie zastąpią higieny rąk."),
            (19,"Rękawice należy zmieniać za każdym razem, kiedy lekarz odchodzi od unitu i pacjenta.")],
),
"chs-02-026": dict(
  statements=[
    (1, True,  "Narzędzia sterylizuje się w opakowaniach ułatwiających zachowanie jałowości (pakiet).", None),
    (2, True,  "Proces sterylizacji kontroluje się wskaźnikami chemicznymi i biologicznymi.", None),
    (3, False, "Opakowania ze sterylnymi narzędziami układa się tak, aby nie leżały warstwowo.", "Pakiety z jałowymi narzędziami układa się tak, aby nie leżały warstwowo."),
    (4, True,  "Sterylne narzędzia przechowuje się w zamkniętych pojemnikach lub szufladach na wysokości nie mniejszej niż 30 cm od podłogi.", None),
    (5, True,  "Na pakietach umieszcza się datę sterylizacji lub datę ważności.", None),
  ],
  takeaway="Sterylne pakiety: kontrola wskaźnikami chemicznymi i biologicznymi, zamknięte pojemniki minimum 30 cm nad podłogą, bez układania warstwowego, z datą.",
  evidence=[(20,"Narzędzia trzeba sterylizować w opakowaniach ułatwiających zachowanie jałowości (pakiet). Proces sterylizacji należy kontrolować za pomocą wskaźników chemicznych i biologicznych. [...] najlepiej w zamkniętych pojemnikach lub szufladach na wysokości nie mniejszej niż 30 cm od podłogi. Opakowania ze sterylnymi narzędziami trzeba układać w taki sposób, aby nie leżały warstwowo. Na pakietach umieszcza się datę sterylizacji lub datę ważności.")],
),
"chs-02-028": dict(
  statements=[
    (1, False, "Odpady zakaźne (18 01 02, 18 01 03) gromadzi się w workach koloru czerwonego; żółte są dla chemikaliów niebezpiecznych i cytostatyków.", "Odpady zakaźne gromadzi się w workach z folii polietylenowej koloru czerwonego."),
    (2, False, "Worki na odpady zakaźne mają być nieprzezroczyste.", "Worki na odpady zakaźne mają być nieprzezroczyste."),
    (3, True,  "Wypełniony i zamknięty worek na odpady zakaźne umieszcza się w drugim worku spełniającym te same wymagania.", None),
    (4, False, "Chemikalia zawierające substancje niebezpieczne (18 01 06) gromadzi się w workach koloru żółtego.", "Chemikalia zawierające substancje niebezpieczne gromadzi się w workach koloru żółtego."),
    (5, True,  "Odpady inne niż niebezpieczne gromadzi się w workach innego koloru niż żółty i czerwony.", None),
  ],
  takeaway="Czerwony = zakaźne (nieprzezroczysty, podwójny worek), żółty = niebezpieczne chemikalia i cytostatyki, inny kolor = odpady inne niż niebezpieczne.",
  evidence=[(21,"18 01 03 | [...] Odpady zakaźne [...] | Worki jednorazowego użycia z folii polietylenowej koloru czerwonego, nieprzezroczyste, z możliwością jednokrotnego zamknięcia, które po wypełnieniu i zamknięciu są umieszczane w drugim worku spełniającym te same wymagania"),
            (21,"18 01 06 | Chemikalia, w tym odczynniki chemiczne zawierające substancje niebezpieczne | [...] | Worki jednorazowego użycia z folii polietylenowej koloru żółtego, nieprzezroczyste"),
            (21,"18 01 04 | Inne odpady niż wymienione w 18 01 03 | Odpady inne niż niebezpieczne [...] | Worki jednorazowego użycia z folii polietylenowej innego koloru niż żółty i czerwony")],
),
"chs-02-030": dict(
  statements=[
    (1, True,  "Personel nie nosi biżuterii, paznokcie mają być czyste i obcięte, bez lakieru i tipsów.", None),
    (2, True,  "Odzież ochronna chirurga i asysty to fartuch jednorazowy, maseczka, okulary ochronne i rękawice jednorazowe.", None),
    (3, False, "Fartuchy wielorazowego użycia pierze się w specjalnie przeznaczonej do tego pralni.", "Fartuchy wielorazowego użycia pierze się w specjalnie przeznaczonej do tego pralni."),
    (4, True,  "Zdarzenia niepożądane dokumentuje się w książce zakłuć i zranień w celu przedstawienia Inspekcji Sanitarnej.", None),
    (5, False, "Jednorazowe środki ochrony osobistej usuwa się zgodnie z przepisami dla odpadów medycznych.", "Jednorazowe środki ochrony osobistej usuwa się zgodnie z przepisami dla odpadów medycznych."),
  ],
  takeaway="Bez biżuterii i tipsów; fartuch, maseczka, okulary, rękawice; wielorazowe do specjalnej pralni, jednorazowe do odpadów medycznych; zdarzenia do książki zakłuć.",
  evidence=[(19,"W pracy personel medyczny nie powinien nosić biżuterii, paznokcie powinny być czyste i obcięte (bez lakieru oraz tipsów). Chirurg wraz z osobami asystującymi w trakcie zabiegów powinni mieć na sobie odzież ochronną (fartuch jednorazowy, maseczkę, okulary ochronne i rękawice jednorazowe). [...] Fartuchy wielorazowego użycia powinny być prane w specjalnie przeznaczonej do tego celu pralni. Jednorazowe środki ochrony osobistej należy usunąć zgodnie z przepisami prawnymi obowiązującymi dla odpadów medycznych."),
            (19,"Wszystkie zdarzenia niepożądane dokumentuje się w książce zakłóć i zranień w celu przedstawienia Inspekcji Sanitarnej")],
),
"chs-02-033": dict(
  statements=[
    (1, True,  "Na pojemniku umieszcza się znak ostrzegający przed zagrożeniem biologicznym i napis „materiał zakaźny dla ludzi”.", None),
    (2, True,  "Numer księgi rejestrowej wytwórcy odpadów jest jednym z wymaganych elementów oznakowania.", None),
    (3, False, "Odnotowuje się zarówno datę i godzinę otwarcia, jak i datę i godzinę zamknięcia worka lub pojemnika.", "Odnotowuje się datę i godzinę otwarcia oraz datę i godzinę zamknięcia pojemnika."),
    (4, False, "Wytwórcę identyfikuje numer REGON, nie NIP.", "Wytwórcę odpadów medycznych identyfikuje się numerem REGON."),
    (5, True,  "Nazwa wytwórcy odpadów medycznych należy do wymaganych elementów oznakowania.", None),
  ],
  takeaway="Oznakowanie: znak zagrożenia biologicznego z napisem, kod odpadu, nazwa, REGON i numer księgi rejestrowej wytwórcy, data i godzina otwarcia oraz zamknięcia.",
  evidence=[(22,"znak ostrzegający przed zagrożeniem biologicznym i poniżej umieszczony napis: „materiał zakaźny dla ludzi”, - kod odpadów medycznych w nim przechowywanych, - nazwa wytwórcy odpadów medycznych, - numer REGON wytwórcy odpadów medycznych, - numer księgi rejestrowej wytwórcy odpadów medycznych, - data i godzina otwarcia (rozpoczęcia użytkowania), - data i godzina zamknięcia worka, pojemnika.")],
),
"chs-02-036": dict(
  statements=[
    (1, False, "Wstępna ocena nie pozwala zidentyfikować bezobjawowych nosicieli; służy wykryciu osób z objawami lub kontaktem.", "Wstępna ocena stanu zdrowia nie pozwala zidentyfikować bezobjawowych nosicieli wirusa."),
    (2, False, "Pacjentów z podejrzeniem COVID-19 nie kohortuje się z potencjalnie zdrowymi.", "Pacjentów z podejrzeniem zakażenia nie kohortuje się z osobami potencjalnie zdrowymi."),
    (3, False, "Osoby z podejrzeniem lub potwierdzeniem zakażenia umieszcza się, jeśli to możliwe, na końcu listy zabiegów danego dnia.", "Osoby z podejrzeniem lub potwierdzeniem zakażenia umieszcza się na końcu listy zabiegów chirurgicznych danego dnia."),
    (4, True,  "Kontrola epidemiologiczna w izolowanym pomieszczeniu to bezdotykowy pomiar temperatury i obowiązkowa deklaracja epidemiologiczna.", None),
    (5, True,  "Przy wątpliwościach wizytę odracza się o 14 dni; wyjątkiem jest stan bezpośredniego zagrożenia zdrowia lub życia.", None),
  ],
  takeaway="Kontrola: temperatura bezdotykowo i deklaracja; wątpliwość = odroczenie o 14 dni poza stanem zagrożenia; podejrzani na koniec listy, bez kohortowania.",
  evidence=[(24,"Wstępna ocena nie pozwala na zidentyfikowanie osób, które są bezobjawowymi nosicielami wirusa. [...] Pacjenci, co do których istnieją podejrzenia, że są chorzy na COVID-19, nie powinni być kohortowani z potencjalnie zdrowymi. Osoby z podejrzeniem lub potwierdzeniem COVID-19, jeśli jest to możliwe, należy umieścić na końcu listy zabiegów chirurgicznych wykonywanych danego dnia. [...] Kontrola składa się z dwóch elementów: bezdotykowego pomiaru temperatury ciała i wypełnienia obowiązkowej deklaracji epidemiologicznej (wywiad). W przypadku pojawienia się wątpliwości dotyczących wyników powyższej kontroli, wizytę należy odroczyć na 14 dni. Wyjątek stanowi stan bezpośredniego zagrożenia zdrowia lub życia pacjenta.")],
),
"chs-02-037": dict(
  statements=[
    (1, True,  "Wentylacja ma umożliwiać kilkakrotną wymianę powietrza w ciągu godziny.", None),
    (2, True,  "Powietrze wymienia się podczas wizyty i po opuszczeniu gabinetu przez pacjenta.", None),
    (3, True,  "Po wyjściu pacjenta wymienia się na sterylne końcówki do turbiny, mikrosilnika, skalera i dmuchawki wodno-powietrznej.", None),
    (4, True,  "ECDC rekomenduje widoczne ostrzeżenia o noszeniu masek, dezynfekcji rąk i dystansie minimum 1,5 m.", None),
    (5, False, "Wyłączenie wentylacji powoduje stagnację powietrza; miejscowe rozrzedzanie zapewnia wentylacja włączona.", "Włączona wentylacja zapewnia miejscowe rozrzedzanie powietrza, a jej wyłączenie powoduje stagnację."),
  ],
  takeaway="Wentylacja włączona (kilka wymian na godzinę, w trakcie i po wizycie), sterylne końcówki po każdym pacjencie, ostrzeżenia o maskach, rękach i 1,5 m.",
  evidence=[(24,"ECDC rekomenduje, aby w pomieszczeniach placówek służby zdrowia umieścić w widocznym miejscu ostrzeżenia informujące o konieczności noszenia masek, dezynfekcji rąk i zachowania dystansu minimum 1,5 m od drugiej osoby. [...] W pomieszczeniach niezbędna jest sprawna wentylacja, która umożliwia kilkakrotną wymianę powietrza w ciągu godziny. Jeśli wentylacja pozostanie włączona, zapewnia miejscowe rozrzedzanie powietrza. Powietrze powinno się wymieniać zarówno podczas wizyty, jak i po opuszczeniu gabinetu przez pacjenta. Wyłączenie wentylacji w sali zabiegowej powoduje stagnację powietrza. [...] Koniecznie należy wymienić na sterylne końcówki do turbiny, mikrosilnika, skalera i dmuchawki wodno-powietrznej.")],
),
"chs-02-041": dict(
  statements=[
    (1, True,  "Przy zapobieganiu zakażeniu SARS-CoV-2 istotna jest wystarczająca skuteczność wirusobójcza preparatu wobec wirusów osłonkowych.", None),
    (2, False, "WHO rekomenduje do dezynfekcji rąk preparaty zawierające minimum 70% alkoholu, nie 40%.", "Do dezynfekcji powierzchni rąk zaleca się preparaty zawierające minimum 70% alkoholu."),
    (3, True,  "WHO wskazuje jako alternatywę częste mycie rąk wodą z detergentem.", None),
    (4, False, "Urządzenia do dezynfekcji fumigacyjnej rozpylają środek przy dużej prędkości turbiny, co daje małe cząstki aerozolu.", "Urządzenia do dezynfekcji fumigacyjnej rozpylają środek biobójczy przy dużej prędkości turbiny, wytwarzając małe cząstki aerozolu."),
    (5, False, "Klinikom dentystycznym poleca się zwłaszcza nadtlenek wodoru i podchloryn.", "Klinikom dentystycznym poleca się zwłaszcza nadtlenek wodoru i podchloryn."),
  ],
  takeaway="Ręce: minimum 70% alkohol lub mycie z detergentem; preparat musi działać na wirusy osłonkowe; fumigacja drobnym aerozolem, nadtlenek wodoru i podchloryn.",
  evidence=[(26,"Światowa Organizacja Zdrowia (WHO) do dezynfekcji powierzchni rąk rekomenduje preparaty zawierające minimum 70% alkohol lub ich częste mycie wodą z detergentem. W przypadku zapobiegania zakażeniu SARS-CoV-2 istotne jest określenie, czy dany preparat ma wystarczającą skuteczność wirusobójczą skierowaną przeciw wirusom osłonkowym. Do dekontaminacji powietrza i powierzchni zaleca się stosowanie specjalnych urządzeń do automatycznej dezynfekcji fumigacyjnej, które rozpylają środek biobójczy przy dużej prędkości turbiny, co pozwala na wytwarzanie małych cząstek aerozolu. Klinikom dentystycznym poleca się zwłaszcza substancje biobójcze w postaci nadtlenku wodoru i podchlorynu.")],
),
}

```

_[Claude used Bash]_

**Claude created `build.py`**

```python
# -*- coding: utf-8 -*-
"""Buduje wejścia do parserów repo (parse-standard-v1 / parse-statement-set-v1) z content_*.py
i waliduje lokalnie tym samym zestawem reguł, co explanation_blocks_valid na stagingu."""
import json, re, sys
from content_sba import SBA
from content_ss import SS

Q = {q["id"]: q for q in json.load(open("chs02_questions.json", encoding="utf-8"))}
LIM = dict(correctReason=900, takeaway=200, trap=350, distractor=350, cell=80,
           stText=200, stRationale=350, stCorrection=200)
LETTER_RE = re.compile(r"(odpowied[źz]|opcj[aięe]|wariant)\s*[A-F]\b")
HEAD_RE = re.compile(r"(^|\n)#{1,6}\s")

def text_ok(s, where, errs):
    if LETTER_RE.search(s): errs.append(f"{where}: litera opcji")
    if HEAD_RE.search(s): errs.append(f"{where}: nagłówek #")
    for ch in s:
        cp = ord(ch)
        if 0x2600 <= cp <= 0x27BF or 0x1F300 <= cp <= 0x1FAFF: errs.append(f"{where}: emoji U+{cp:X}")
    if not s.strip(): errs.append(f"{where}: pusty")

def numbers_in(opt_text):
    return sorted(set(int(n) for n in re.findall(r"\d+", opt_text)))

def build_sba(qid, c):
    q = Q[qid]; errs = []
    opts = {o["id"]: o["text"] for o in q["options"]}
    key = q["correct_option_id"]
    cr = c["correctReason"]; text_ok(cr, "correctReason", errs)
    if len(cr) > LIM["correctReason"]: errs.append(f"correctReason {len(cr)}>900")
    tk = c["takeaway"]; text_ok(tk, "takeaway", errs)
    if len(tk) > LIM["takeaway"]: errs.append(f"takeaway {len(tk)}>200")
    if set(c["distractors"]) != set(opts) - {key}:
        errs.append(f"distractors {sorted(c['distractors'])} != {sorted(set(opts)-{key})}")
    for k, v in c["distractors"].items():
        text_ok(v, f"distractor {k}", errs)
        if len(v) > LIM["distractor"]: errs.append(f"distractor {k} {len(v)}>350")
    trap = c.get("trap")
    if trap:
        text_ok(trap, "trap", errs)
        if len(trap) > LIM["trap"]: errs.append(f"trap {len(trap)}>350")
    contrast = c.get("contrast")
    if contrast:
        if not (1 <= len(contrast) <= 5): errs.append("contrast rows")
        for row in contrast:
            if not (1 <= len(row) <= 3): errs.append("contrast cols")
            for cell in row:
                text_ok(cell, "contrast cell", errs)
                if len(cell) > LIM["cell"]: errs.append(f"contrast cell {len(cell)}>80")
    # Standard 1.0 markdown for parse-standard-v1
    lines = [f"**Poprawna odpowiedź:** {opts[key]}", "", cr, "", "**Dlaczego nie pozostałe?**", ""]
    for o in q["options"]:
        if o["id"] == key: continue
        lines.append(f"- *{o['text']}* — {c['distractors'][o['id']]}")
    if contrast:
        lines.append("")
        lines.append("| " + " | ".join(contrast[0]) + " |")
        lines.append("| " + " | ".join("---" for _ in contrast[0]) + " |")
        for row in contrast[1:]:
            lines.append("| " + " | ".join(row) + " |")
    if trap:
        lines += ["", f"> **Pułapka:** {trap}"]
    lines += ["", f"> **Zasada:** {tk}"]
    rec = {"id": qid, "correct_option_id": key, "options": q["options"], "explanation": "\n".join(lines)}
    return rec, errs

STMT_RE = re.compile(r"^\s*(\d+)\)\s+(.+?)\s*$", re.M)

def build_ss(qid, c):
    q = Q[qid]; errs = []
    key = q["correct_option_id"]
    stem_stmts = {int(n): t for n, t in STMT_RE.findall(q["text"])}
    statements = []
    truth = {}
    for n, is_true, rationale, correction in c["statements"]:
        if n not in stem_stmts: errs.append(f"stwierdzenie {n} nie występuje w trzonie"); continue
        text = stem_stmts[n]
        st = {"id": f"s{n}", "number": n, "text": text, "isTrue": is_true, "rationale": rationale}
        if is_true and correction: errs.append(f"s{n}: correction przy prawdzie")
        if not is_true and correction: st["correction"] = correction
        for fld, lim in (("text", LIM["stText"]), ("rationale", LIM["stRationale"])):
            text_ok(st[fld], f"s{n}.{fld}", errs)
            if len(st[fld]) > lim: errs.append(f"s{n}.{fld} {len(st[fld])}>{lim}")
        if "correction" in st:
            text_ok(st["correction"], f"s{n}.correction", errs)
            if len(st["correction"]) > LIM["stCorrection"]: errs.append(f"s{n}.correction >200")
        statements.append(st); truth[n] = is_true
    if set(truth) != set(stem_stmts): errs.append(f"pokrycie stwierdzeń {sorted(truth)} vs trzon {sorted(stem_stmts)}")
    if not (2 <= len(statements) <= 8): errs.append("liczba stwierdzeń")
    opt_st = {}
    for o in q["options"]:
        nums = numbers_in(o["text"])
        if not nums: errs.append(f"opcja {o['id']} bez numerów: {o['text']}")
        opt_st[o["id"]] = [f"s{n}" for n in nums]
    true_set = sorted(f"s{n}" for n, v in truth.items() if v)
    matches = [oid for oid, ids in opt_st.items() if sorted(ids) == true_set]
    if matches != [key]:
        errs.append(f"SPRZECZNOŚĆ: zbiór prawdziwych {true_set} pasuje do {matches}, klucz={key}")
    tk = c["takeaway"]; text_ok(tk, "takeaway", errs)
    if len(tk) > LIM["takeaway"]: errs.append(f"takeaway {len(tk)}>200")
    rec = {"id": qid, "questionType": "statement_set", "correct_option_id": key, "options": q["options"],
           "takeaway": tk, "statements": statements, "optionStatements": opt_st}
    if c.get("trap"):
        text_ok(c["trap"], "trap", errs); rec["trap"] = c["trap"]
    return rec, errs

def main(ids=None):
    import os
    os.makedirs("out", exist_ok=True)
    sba_rows, ss_rows, evidence, problems = [], [], {}, {}
    for qid, c in SBA.items():
        if ids and qid not in ids: continue
        rec, errs = build_sba(qid, c)
        (problems if errs else {}).update({qid: errs} if errs else {})
        if not errs: sba_rows.append(rec)
        evidence[qid] = {"type": "sba", "pages": sorted({p for p, _ in c["evidence"]}), "quotes": c["evidence"]}
    for qid, c in SS.items():
        if ids and qid not in ids: continue
        rec, errs = build_ss(qid, c)
        if errs: problems[qid] = errs
        else: ss_rows.append(rec)
        evidence[qid] = {"type": "statement_set", "pages": sorted({p for p, _ in c["evidence"]}), "quotes": c["evidence"]}
    suffix = "-pilot" if ids else ""
    with open(f"out/chs02-sba-input{suffix}.jsonl", "w", encoding="utf-8") as f:
        for r in sorted(sba_rows, key=lambda r: r["id"]): f.write(json.dumps(r, ensure_ascii=False) + "\n")
    with open(f"out/chs02-ss-input{suffix}.jsonl", "w", encoding="utf-8") as f:
        for r in sorted(ss_rows, key=lambda r: r["id"]): f.write(json.dumps(r, ensure_ascii=False) + "\n")
    json.dump(evidence, open("out/chs02-evidence.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    covered = set(SBA) | set(SS)
    missing = sorted(set(Q) - covered)
    print(f"SBA ok {len(sba_rows)} / SS ok {len(ss_rows)} / problemy {len(problems)} / bez treści {len(missing)} {missing}")
    for k, v in problems.items(): print(" !!", k, v)
    return problems

if __name__ == "__main__":
    ids = set(sys.argv[1].split(",")) if len(sys.argv) > 1 else None
    main(ids)

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

## Human

[Request interrupted by user]

## Human

Dobra, wstrzymujemy sie. Jakie sa błędy?

## Assistant

Zatrzymane. Nic nie zostało zapisane — na stagingu był tylko dry-run (`p_dry_run = true`), baza nietknięta.

**Błędów merytorycznych w dry-runie: zero.** 5/5 rekordów pilotażu (3 SBA: chs-02-001, -004, -022; 2 zestawienia: -003, -028) dostało `status: preview`, `reason: null`, render wygenerowany. Parsery: 3/3 i 2/2 zaakceptowane, wszystkie flagi (verdict_mismatch, unmatched, too_long, unparsed) = 0. Lokalny walidator całego batcha 44/44 bez problemów, w tym zgodność zbioru prawdziwych stwierdzeń z kluczem w każdym z 14 zestawień.

**Błędy techniczne / odstępstwa od zadania — trzy:**

- **`apply-blocks.mjs` nie da się uruchomić** — ani VM na Twoim MacBooku, ani mój kontener nie mają wyjścia HTTPS do `*.supabase.co` (proxy zwraca 403 na CONNECT; npm przechodzi). Zamiast skryptu wywołałem ten sam RPC `apply_explanation_blocks(batch, 'parser', dry_run)` przez MCP, z dosłownym JSON-em wyprodukowanym przez parsery. Funkcjonalnie to ta sama ścieżka (skrypt jest cienkim wrapperem na `supabase.rpc`), ale raport `scripts/out/apply-*.md` nie powstaje automatycznie — musiałbym go złożyć ręcznie z wyniku RPC.
- **`npx tsx` w repo nie działa w VM** — `node_modules/esbuild` jest zbudowany pod darwin-arm64, a VM to Linux aarch64. Obszedłem to instalując `tsx` w `$HOME/tsxenv` (poza repo). Parsery z repo działają bez zmian w kodzie.
- **W zipie nie było `UFO_HANDOFF.md` ani „instrukcji redakcyjnej UFO”** — tylko 25 txt-ów z książki. Handoff znalazłem w repo (`Documents/Cursor/kursnaldek/UFO_HANDOFF.md`, wersja z niezacommitowanymi zmianami z 2026-09-10). Za instrukcję redakcyjną przyjąłem sekcje 3–9 promptu GPT z poprzedniej wiadomości plus zasady z `PROTOKOL-UFO.md`. Jeśli masz osobny plik — nie widziałem go.

**Drobiazgi po mojej stronie:**

- `chs02-evidence.json` został nadpisany wersją z 5 pozycji przy budowie pilotażu — do odtworzenia jedną komendą przed raportem końcowym.
- Nagłówek transkrypcji rozdziału 2 mówi **T. 1**, nie T. 2 (rozdział 9 o zatokach był T. 2). Zapisuję w raporcie jako źródło T. 1, s. 7–28.
- W chs-02-028 stwierdzenie 5 ma `rationale` niemal równe treści stwierdzenia — słabe, do poprawy przed apply.

**Założenie, które zrobiłem sam:** batch = CHS-02 (44 pytania), bo „uzgodniony batch” nie był nigdzie doprecyzowany. Jeśli chodziło o inny temat — powiedz, treść dla CHS-02 i tak zostaje w plikach.

Co dalej — czekam na Twoją decyzję: (a) apply pilotażu 5 na staging przez RPC i odczyt, (b) najpierw inny temat, (c) coś w kontrakcie/stylu do zmiany zanim cokolwiek wejdzie.
