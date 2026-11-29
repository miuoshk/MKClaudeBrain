# Migracje użytkowników i cursor

## Human

czy migracje uzytkownikow mozemy ruszac paralelnie ze zmianami co robi pan cursor?

## Assistant

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__claude_ai__conversation_search]_

Tak, możesz. Zakładam, że Cursor robi teraz H1–H5 albo K2.0. Jedyne miejsce, gdzie te dwie rzeczy mogą się zderzyć, to repo. Baza jest bezpieczna.

## Dlaczego to się nie gryzie

- **H1–H5 i K2.0 to sam frontend:** kółka, auto-scroll, padding, pigułka, etykieta „Czas”, typografia. Żaden z tych kroków nie zmienia schematu bazy ani logiki liczenia XP czy streaka.
- **Backfill to sam skrypt na danych:** czyta `study_sessions` i `session_answers`, zapisuje do `study_sessions` i `profiles`. Nie dotyka UI.
- **Warunki wstępne są spełnione:** H0 działa (sesje się zamykają, sprawdzone 07.10), a migracja 1b jest na produkcji (profile znowu przyjmują XP).

## Na co uważać

**1. Dwa zadania w jednym folderze to proszenie się o kłopoty**
Cursor pracuje na jednej gałęzi w jednym katalogu. Jeśli w tym samym oknie wkleisz backfill, gdy H1–H5 jest w połowie, oba zestawy zmian wylądują w jednym PR-ze. Rozwiązania:
- **Najprościej:** poczekaj, aż Cursor skończy bieżący PR, a backfill wklej w **nowym czacie na nowej gałęzi** od `main`.
- **Prawdziwie równolegle:** drugie okno Cursora na osobnym worktree (`git worktree add ../kursnaldek-backfill -b backfill main`).

**2. Skrypt importuje kod aplikacji**
Backfill importuje `computeSessionXp` i logikę dni z `nextStreakValues`, żeby nie kopiować wzorów. Odpalaj go więc z czystego `main`, a nie z gałęzi, na której Cursor coś rzeźbi. Jeśli bieżący krok Cursora dotyka któregoś z tych plików albo `supabase/migrations`, wtedy **nie** równolegle, tylko po kolei. H1–H5 i K2.0 ich nie ruszają.

**3. Wyścig z żywymi użytkownikami przy `--apply`**
To jedyne realne ryzyko po stronie bazy. Skrypt liczy XP z historii i **ustawia** wartość. Scenariusz problemu:
1. Skrypt policzy komuś XP = 5000.
2. W tej samej sekundzie ten ktoś kończy sesję i aplikacja podbija mu XP do 5010.
3. Skrypt zapisuje swoje 5000 i +10 przepada.

Dwie rzeczy sprawiają, że to drobiazg:
- **Pora:** `--apply` puszczaj późnym wieczorem albo w nocy, gdy prawie nikt się nie uczy.
- **Idempotencja leczy wyścig:** drugie uruchomienie przelicza wszystko od nowa z historii sesji, więc zgubione +10 wróci. Po `--apply` i tak puścimy jeszcze raz dry-run jako kontrolę. Ma pokazać 0 zmian, a jeśli coś pokaże, to dokładnie te złapane w wyścigu.

## Kolejność w praktyce

1. **Dry-run możesz puścić choćby teraz.** Tylko czyta, nic nie zmienia, więc na produkcji jest bezpieczny niezależnie od tego, co robi Cursor.
2. Raport podsyłasz mi. Sprawdzę, czy wychodzi około 5,2 tys. sesji, sensowne XP na osobę i lista „xp > wyliczone”.
3. `--apply` wieczorem, przy małym ruchu.
4. Ja sprawdzam wynik w bazie, Ty puszczasz drugi dry-run, który ma pokazać 0 zmian.

Jedna uwaga: liczbę osób w raporcie bierzemy z dry-runu, a nie z mojego wcześniejszego „około 161”. Po migracji 1b skrypt przelicza profile wszystkich użytkowników z jakąkolwiek sesją (XP zamrożone od czerwca), więc ta liczba będzie wyższa, rzędu kilkuset.

## Human

cursor na u3 się meczy xD

## Assistant

U3 to dobra wiadomość dla backfillu, bo to czysty refactor UI: `FeedbackPanel` przechodzi w `ExplanationView`. Nie dotyka `computeSessionXp`, `nextStreakValues`, `study_sessions` ani `profiles`, więc backfill może iść obok.

Jak to rozegrać, żeby się nie pogryzło:

- **Cursor niech dalej mieli U3 w swoim oknie.** Nie wklejaj mu nic w trakcie, bo przy dużym refactorze tylko go rozproszysz.
- **Backfill w osobnym worktree**, żeby nie zmieszał się z gałęzią U3:
  ```
  git worktree add ../kursnaldek-backfill -b backfill main
  ```
  Otwierasz ten folder w drugim oknie Cursora, wklejasz blok backfillu z H0 i odpalasz dry-run.
- **Dry-run możesz puścić od razu**, bo tylko czyta. `--apply` dopiero po moim OK do raportu, najlepiej później w nocy.

Co do tego, że U3 się męczy, to normalne: to największy krok z pliku 03, bo przenosi całą strukturę panelu do nowego komponentu. Sprawdź dwie rzeczy:

- **Czy dopisałeś zdanie o wyglądzie z K4** (Zasada serifem, czerwona krawędź „Twój wybór”, rytm 8 pt, „zmieniasz strukturę, nie styl”). Bez niego Cursor potrafi przestylować panel od zera i kręcić się w kółko.
- **Jeśli utknął w pętli** (poprawia, psuje `tsc`, znowu poprawia), zatrzymaj go i każ mu najpierw stworzyć `ExplanationView` obok starego panelu, a dopiero w drugim kroku podmienić użycia i usunąć `FeedbackPanel`. Dwa mniejsze kroki zamiast jednego wielkiego.

Jak skończy, podeślij screeny przed i po tego samego pytania, to sprawdzę, czy wygląd z K4 przeżył.

## Human

a przez Ciebie i twoja wtyczke do suapabase nie mozemy?

## Assistant

Możemy, i to jest nawet lepsza droga: jedna transakcja w SQL, zero Cursora, zero worktree. Jedyny haczyk to wzór na XP z `computeSessionXp`, który siedzi w kodzie aplikacji. Wezmę go z repo, przepiszę na SQL i sprawdzę na sesjach zamkniętych już po H0, czy wychodzi co do punktu to samo. Zaczynam od podglądu, który tylko czyta.

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used mcp__claude-code-remote__add_repo]_

_[Claude used ToolSearch]_

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__claude_ai__recent_chats]_

Sprawdziłem bazę i muszę się poprawić: **backfill jest już zrobiony.** W poprzednich dwóch odpowiedziach opierałem się na nieaktualnym stanie z wczoraj.

Co pokazuje produkcja:
- **Backfill przeszedł dziś o 19:19:** 5 219 sesji zamkniętych, 638 profili przeliczonych. Wpis jest w `maintenance_runs`.
- **Wiszących pełnych sesji od 05.09:** 0.
- **Ostatnia aktywność w profilach:** dziś, czyli profile znów żyją.

Nie ma więc czego odpalać, ani przez Cursora, ani przeze mnie. Cursor może spokojnie mielić U3.

Jeśli pod „migracjami” miałeś na myśli **wsad protetyki** (`01-protetyka-cem-insert.sql`, 252 pytania z CEM), to tak, mogę go wgrać sam przez Supabase:
- **Nie zależy od U3** ani od żadnego kroku Cursora, bo działa na obecnym schemacie.
- **238 pytań wejdzie aktywnych**, a 14 spornych wyłączonych do Twojej decyzji.
- **`03-ufo3-v3-po-U1.sql` dalej czeka** na U1 (z limitem 12 stwierdzeń) i U2.

To ten wsad, czy chodziło Ci o coś innego? Jeśli wsad, napisz „wgrywaj”. Przed wgraniem sprawdzę, czy ID `CEM-PRO-*` nie kolidują z tym, co już jest w bazie, a po wgraniu policzę, ile pytań faktycznie weszło.

## Human

chodzi mi o migracje zuytkownikow. mamy nowy rok, więc apka jest martwa. Wszystkich z parametrem stoma 3 trzeba bedzie przeniesc na stoma 4, stoma 2 na stoma 3, a stoma 1 na stoma 2 - wtedy tworzy nam się miejsce na stoma 1. podobnie ma się rzecz z lekarskim, tam jest latwiej bo tylko lek 1 trzeba przeniesc na lek2

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Teraz jasne, dzięki. Technicznie da się to zrobić równolegle z U3: to jeden UPDATE na `profiles` przeze mnie w Supabase, bez kodu i bez Cursora. Zanim go puszczę, sprawdziłem bazę i są trzy rzeczy, które musisz zdecydować, bo inaczej sporo ludzi wyląduje w pustej albo zamkniętej apce.

## Kogo dotyczy

| Teraz | Ludzi | Aktywni od 09.2026 | Po migracji |
|---|---|---|---|
| stoma 3 | 71 | 14 | stoma 4 |
| stoma 2 | 165 | 18 | stoma 3 |
| stoma 1 | 108 | 35 | stoma 2 |
| lek 1 | 327 | 121 | lek 2 |
| lek 2 | 14 | 0 | **?** (nie wspomniałeś) |
| LDEW | 10 | 6 | bez zmian |

## Trzy problemy

**1. Stoma 4 nie istnieje.** W bazie nie ma ani jednego przedmiotu z `year = 4`. 71 osób po przeniesieniu zobaczy pustą apkę. Lek 2 jest OK: przedmioty `lek-*` z roku 2 nie mają jeszcze tematów, ale wspólna fizjologia i mikrobiologia (`shared`) mają, więc ci ludzie dostaną 22 tematy.

**2. Paywall.** Dostęp jest per rok (`user_year_entitlements`). Prawie nikt nie ma wykupionego roku, na który go przenosimy:
- lek 1 → 2: **0 z 327** ma dostęp do roku 2;
- stoma 2 → 3: **6 ze 165**;
- stoma 1 → 2: **20 ze 108**.

Jeśli apka sprawdza dostęp po `current_year` (kodu nie widzę, bo repo nie jest podpięte do tej sesji), to po migracji prawie wszyscy trafią na paywall. Biznesowo to może być dokładnie to, czego chcesz („nowy rok = nowy zakup”), ale wtedy to jest de facto start sprzedaży i warto mieć gotowy mail albo baner, a nie żeby ludzie rano zobaczyli kłódkę bez słowa.

**3. Lek 2 → lek 3?** 14 osób na lek 2 (nikt aktywny). Przesuwamy ich na lek 3 czy zostawiamy?

## Jak to zrobię bezpiecznie

- **Kopia przed zmianą:** tabela `profiles_year_backup_2026_10` z `id` i starym `current_year`. Cofnięcie to jeden UPDATE.
- **Jedno polecenie z `CASE`**, a nie trzy po kolei. Przy trzech osobnych UPDATE-ach ktoś przeniesiony z 1 na 2 mógłby w kolejnym kroku polecieć dalej, na 3.
- **Pomijam 4 adminów** i LDEW.
- **Wszystko w jednej transakcji**, a po niej kontrola liczb: każda grupa ma się przesunąć dokładnie o jeden rok, bez strat.
- Trigger ochronny nie pilnuje `current_year`, więc nic mi tego po cichu nie cofnie.

## Czego potrzebuję od Ciebie

- **Stoma 3 → 4:** przenosimy już teraz (pusta apka do czasu dodania treści), czy wstrzymujemy tę grupę, aż wrzucimy przedmioty roku 4?
- **Paywall:** zostawiamy (kupują nowy rok), czy dajesz im przejściowy dostęp do nowego roku, np. na 14 dni?
- **Lek 2 → lek 3:** tak czy nie?

Jak odpowiesz, robię kopię, puszczam migrację i podsyłam liczby przed i po.

## Human

1. Oczywiście, dlatego trzeba założyć 4 rok
2. owszem xD
3. przesuwamy ich na lek3


Adminów jebać, bo my się dodamy gdzie chcemy. Stwórz też konto admina dla oleksyaleksandra2005@gmail.com - w sensie dodaj nam ją do panelu. Adminom daj w ogóle uprawnienia zebysmy nie musieli wykupywac ciagle lat studiow xD dzisiaj nie znalazlem kodu na stripe to musialem placic XDDDDD


* chcialbym w supabase rozdzielic jakos tak, ze mamy stoma, lekarski i lata oraz LDEW i LDEK ktore są nie wiem - zakladkami kierunkow?

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Trzy rzeczy robię od razu w bazie: migrację roczników, poszerzenie zakresu lat i konto admina dla Oli. Kopię zapasową kładę w schemacie `private`, żeby nie wystawała przez API.

_[Claude used mcp__Supabase__execute_sql]_

Migracja przeszła, liczby się zgadzają. Teraz zakres lat w dostępach i Ola.

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__execute_sql]_

Zrobione w bazie. Dwie rzeczy z Twojej listy wymagają kodu, a jedna decyzji.

## Co już działa

- **Migracja roczników** (w jednej transakcji):
  - stoma 1 → 2: 107 osób
  - stoma 2 → 3: 164
  - stoma 3 → 4: 71
  - lek 1 → 2: 327
  - lek 2 → 3: 14
  - Admini i LDEW bez zmian. Kopia starych lat leży w `private.profiles_year_backup_2026_10`, więc cofnięcie to jeden UPDATE.
- **Zakres lat w dostępach poszerzony z 1–3 na 1–6.** Wcześniej baza fizycznie odrzuciłaby zakup roku 4, nawet gdyby Stripe go sprzedał.
- **Ola jest adminem** i ma dostęp do panelu (sprawdziłem tą samą funkcją, której używa panel). Siedzi na stoma 3, bo przeszła migrację jako studentka, zanim dostała rolę.

## Admin bez płacenia: to musi zrobić Cursor

Sprawdziłem: żadna funkcja ani polityka w bazie nie czyta `user_year_entitlements`. Paywall siedzi w kodzie aplikacji, więc obejście też musi tam trafić. Prompt po U3, osobny PR:

```
Admin omija paywall roczny. Rola z profiles.role (server-side, nigdy z klienta).

1. Znajdź wszystkie miejsca, które sprawdzają dostęp do roku/przedmiotu
   na podstawie user_year_entitlements (gate stron, loadery sesji, guard
   startSession, UI kłódek, CTA zakupu).
2. Dodaj jedną funkcję hasYearAccess(profile, product, track, year) w
   jednym miejscu: role === 'admin' → true; w pozostałych przypadkach
   dotychczasowa logika. Podmień wszystkie wywołania na nią, żadnych
   rozsianych ifów.
3. Admin może przełączać kierunek, produkt i rok bez zakupu (selektor
   w ustawieniach pokazuje wszystkie opcje, bez checkoutu).
4. Rok 4+: usuń twarde ograniczenia do lat 1–3 (selektory, walidacje zod,
   onboarding, offer_key / mapowanie cen Stripe). Stomatologia 1–5,
   lekarski 1–6. Baza przyjmuje już year 1–6.
5. Testy: admin bez entitlementu ma dostęp; student bez entitlementu
   dalej widzi paywall; student z entitlementem bez zmian.
```

Dzisiejszą płatność możesz zwrócić sobie sam w panelu Stripe (Payments → płatność → Refund). Po wdrożeniu tego PR-a nie będziesz już musiał kupować lat.

## Rok 4 stomy: brakuje treści

71 osób jest już na stoma 4, ale rok 4 nie ma ani jednego przedmiotu. Do pełnego „założenia” roku potrzebne są trzy rzeczy:
- **Baza:** przedmioty z `year = 4`. To zrobię sam, ale potrzebuję listy przedmiotów z Waszego planu 4 roku na SUM. Nie chcę zgadywać nazw ani ID.
- **Kod:** punkt 4 z promptu wyżej.
- **Stripe:** produkt i cena „Rok 4 stomatologia” w panelu, żeby było co kupić.

Podeślesz listę przedmiotów (może być screen planu)?

## Podział w Supabase na „zakładki kierunków”

Table Editor ma rozwijaną listę schematów na górze i to jest najbliższe zakładkom, jakie Supabase oferuje. Propozycja:
- **Schemat `panel`** z widokami tylko do przeglądania: `stoma_profile`, `stoma_przedmioty`, `lek_profile`, `lek_przedmioty`, `ldew_profile`, `ldek_profile` itd. Każdy filtruje te same tabele, z rocznikiem jako kolumną do sortowania.
- **Dane zostają w jednym miejscu.** Rozbicie fizycznych tabel na kierunki rozwaliłoby aplikację, a widoki niczego nie ruszają.
- **Schemat `panel` nie jest wystawiony przez API**, więc nikt z zewnątrz tego nie zobaczy.

Mam to postawić?

## Human

na 4 rok stomy daj okulistyke i choroby wewnetrzne. Karoline Babiarska daj z powrotem na 1 rok leku bo to wykupiła xD

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Gotowe:

- **Karolina Babiarska wróciła na lek 1.** Rok 1 kupiła dziś o 19:23, a migracja przesunęła ją razem z resztą.
- **Rok 4 stomy ma dwa przedmioty:** Okulistyka (`stoma-okulistyka`) i Choroby wewnętrzne (`stoma-interna`). Ikony dobrałem z tych, które apka już zna (`scan-face`, `heart-rate`), żeby nic się nie wysypało. Przedmioty są jeszcze bez tematów i pytań, więc rok 4 na razie pokaże dwa puste kafle, dopóki nie wrzucimy treści.

## Karolina nie jest jedyna

Jej przypadek pokazuje dziurę w założeniu migracji: kto zarejestrował się albo kupił dostęp **już w nowym roku akademickim**, ten od razu wybrał właściwy rok, a my go przesunęliśmy o jeden za daleko. Sprawdziłem, kto pasuje do tego wzorca:

- **15 osób ze stomy** odpaliło darmowy test roku 2 między 15.09 a 07.10. Najpewniej to obecni drugoroczni, a teraz siedzą na roku 3.
- **Poza Karoliną nikt więcej** nie kupił płatnego dostępu w tym okresie.

Proponuję cofnąć tych 15 na stoma 2. To ta sama logika co u Karoliny. Cofam?

Granicę 15.09 przyjąłem jako start „nowego roku” dla zakupów. Jeśli u Was rekrutacja na platformę ruszyła wcześniej albo później, podaj datę, to przeliczę.

## Human

chuj z nimi na razie. a co chciales postawic?

## Assistant

Schemat `panel` w Supabase z gotowymi widokami pogrupowanymi po kierunkach. W Table Editorze na górze jest rozwijana lista schematów (`public`, `auth`…). Dochodzi do niej `panel`, a w nim lista widoków, które działają jak zakładki.

## Jak by to wyglądało

```
panel
├── stoma_studenci       ← kto, rok, dostęp do którego roku, ostatnia aktywność, XP
├── stoma_przedmioty     ← rok, przedmiot, ile tematów, ile pytań (aktywnych/wyłączonych)
├── lek_studenci
├── lek_przedmioty
├── ldew_studenci
├── ldew_przedmioty
├── ldek_studenci        ← dziś puste, gotowe na start LDEK
├── ldek_przedmioty
└── podsumowanie         ← jedna tabelka: kierunek × rok → ilu ludzi, ilu aktywnych, ilu płacących, ile pytań
```

Przykład `stoma_studenci`:

| imię | email | rok | ma dostęp do roku | typ | ostatnio aktywny | XP |
|---|---|---|---|---|---|---|
| … | … | 3 | 3 | paid | 2026-10-08 | 6195 |

## Dlaczego widoki, a nie osobne tabele

- **Zero ryzyka dla apki.** Widok to zapisane zapytanie. Dane dalej siedzą w `profiles`, `subjects` i `user_year_entitlements`, a aplikacja niczego nie zauważy.
- **Zawsze aktualne.** Każde otwarcie pokazuje stan na teraz, nic nie trzeba synchronizować.
- **Sortujesz i filtrujesz po roczniku** jak w normalnej tabeli, np. „stoma rok 4, bez dostępu”, czyli lista ludzi do maila sprzedażowego.
- **Bezpieczne.** Schemat `panel` nie jest wystawiony przez API, więc widzisz go tylko Ty w dashboardzie Supabase, a nie użytkownicy apki.

## Czego to NIE robi

- **Nie edytujesz przez to danych.** Widoki są do przeglądania. Zmiany roku, ról czy dostępów dalej robimy na właściwych tabelach (albo ja przez wtyczkę).
- **Nie zmienia panelu admina w apce.** Jeśli chcesz takie zakładki kierunków w panelu na kursnaldek.pl, to osobny prompt dla Cursora.

Stawiać?

## Human

stawiac!

## Assistant

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Stoi. W dashboardzie Supabase wejdź w Table Editor, na górze w rozwijanej liście schematów wybierz **`panel`** i masz zakładki. Jeśli `panel` się nie pojawi, odśwież stronę.

## Co jest w środku

- **`podsumowanie`**: kierunek × rok, czyli ilu ludzi, ilu aktywnych w ostatnich 30 dniach, ilu płacących, ilu na teście, ilu bez dostępu i ile aktywnych pytań mają w swoim roku (razem z przedmiotami wspólnymi). Bez adminów.
- **`stoma_studenci`, `lek_studenci`, `ldew_studenci`, `ldek_studenci`**: imię, nick, email, rok, dostęp do bieżącego roku (typ, od kiedy), ostatnia aktywność, XP, streak, liczba odpowiedzi.
- **`stoma_przedmioty`, `lek_przedmioty`, `ldew_przedmioty`, `ldek_przedmioty`**: rok, przedmiot, liczba tematów, pytań i pytań aktywnych. Wspólne przedmioty (`shared`) pokazują się i na stomie, i na lekarskim.
- **`_studenci`, `_przedmioty`**: wszystko naraz, bez filtra kierunku. Na nich stoją pozostałe widoki.

Sprawdziłem dostęp: `anon` i `authenticated` nie mają wstępu do schematu, więc z apki ani z API nikt tego nie zobaczy.

## Co od razu widać w `podsumowanie`

| Kierunek, rok | Ludzi | Aktywni 30 dni | Z dostępem | Aktywne pytania |
|---|---|---|---|---|
| lek 1 | 1 (Karolina) | 0 | 1 płatny | 4 195 |
| lek 2 | 326 | 42 | 0 | 1 493 |
| lek 3 | 14 | 0 | 0 | 1 738 |
| stoma 1 | 0 | – | – | – |
| stoma 2 | 107 | 11 | 19 na teście | 2 645 |
| stoma 3 | 163 | 9 | 5 płatnych | 2 619 |
| stoma 4 | 71 | 1 | 0 | **0** |
| LDEW 1 | 8 | 5 | 6 płatnych | 7 930 |

Wnioski:
- **Lek 2 to Twój największy rynek:** 326 osób, 42 aktywne w ostatnim miesiącu, zero z dostępem, a baza ma dla nich 1 493 pytania. To pierwsza grupa do maila sprzedażowego.
- **Stoma 4 ma 71 osób i 0 pytań.** Okulistyka i interna to na razie puste kafle. Zanim ruszy tam sprzedaż, potrzebna jest treść.
- **Stoma 1 jest pusta, tak jak chciałeś.** Miejsce na nowy rocznik czeka.

## Human

Czy my możemy to jakoś ładnie zaprezentować w panelu admina? Co sądzisz? XD

## Assistant

Tak, i uważam, że warto. Widoki w Supabase są dla Ciebie przy biurku, a panel w apce to narzędzie, które masz w telefonie między zajęciami: rzut oka, ilu ludzi jest na danym roczniku, kto ma dostęp, gdzie brakuje pytań. Do tego to realne narzędzie sprzedażowe, bo od razu widać, do kogo wysłać maila.

Jedno zastrzeżenie: to robota dla Cursora, nie dla mnie przez wtyczkę. Repo nie jest podpięte do tej sesji, a panel to kod aplikacji.

## Jak bym to ułożył

**Strona `/admin/kierunki`**
- **Zakładki na górze:** Stomatologia · Lekarski · LDEW · LDEK.
- **Pod nimi chipy lat:** Wszystkie · 1 · 2 · 3 · 4 · 5 (lekarski do 6). Puste roczniki wyszarzone, ale klikalne.

**Pasek KPI dla wybranego kierunku i roku** (4 kafle):
- Studenci
- Aktywni w ostatnich 30 dniach
- Z dostępem (płatni / test)
- Aktywne pytania, na czerwono przy zerze, jak dziś na stoma 4

**Dwie sekcje pod spodem:**
- **Studenci:** tabela z imieniem, rokiem, statusem dostępu (pigułka: płatny / test / brak), ostatnią aktywnością i XP. Filtry: „bez dostępu”, „aktywni, ale bez dostępu” (najgorętsi do sprzedaży), „nieaktywni 30+ dni”. Przycisk **Eksport CSV** z mailami pod kampanię.
- **Treść:** przedmioty rocznika z liczbą tematów i pytań i paskiem pokrycia. Od razu widać, że okulistyka i interna stoją na zerze.

**Akcje admina na wierszu studenta** (to jest mięso, którego Supabase nie da wygodnie):
- zmień rok,
- nadaj dostęp testowy na N dni,
- nadaj rolę admina.

Każda akcja z potwierdzeniem i wpisem do logu: kto, komu i kiedy.

## Jak to podpiąć bezpiecznie

- **Nie przez schemat `panel`.** Specjalnie nie jest wystawiony przez API i tak powinno zostać.
- **Dane przez serwer:** server components albo server actions, które najpierw sprawdzają `role = 'admin'` w `profiles`, a dopiero potem czytają dane kluczem serwisowym. Logika zapytań może być skopiowana 1:1 z widoków, które dziś postawiłem.
- **Maile tylko dla adminów.** To dane osobowe, więc eksport CSV też tylko z sesji admina, z wpisem do logu (RODO).

## Kiedy

Nie przed U3–U4. Kolejność, którą bym wziął:
1. Cursor kończy U3.
2. PR z bypassem paywalla dla adminów i obsługą lat 4+ (prompt masz wyżej). Bez niego nawet Ola nie wejdzie na rok 4 bez płacenia.
3. Panel kierunków jako osobny PR, najlepiej w dwóch krokach: najpierw tylko podgląd (zakładki, KPI, tabele), potem akcje i eksport.

Napisać Ci gotowy prompt dla Cursora na ten panel, rozbity na te dwa kroki?

## Human

to napisz mi ladny prompcik do wklejenia

## Assistant

Dwa prompty, każdy jako osobny PR. Pierwszy wklej po skończeniu U3 i PR-a z bypassem dla adminów, drugi dopiero po obejrzeniu screenów z pierwszego.

## Krok 1: podgląd (bez akcji)

```
Panel admina: strona „Kierunki” (krok 1/2 — tylko podgląd, zero akcji zapisu).

KONTEKST
Chcę w panelu admina widzieć studentów i treść pogrupowane po kierunkach
i latach. Te same dane są już w Supabase jako widoki w schemacie `panel`
(stoma_studenci, lek_przedmioty, podsumowanie…), ale ten schemat NIE jest
wystawiony przez API i ma tak zostać. Nie używaj go. Odtwórz logikę
zapytań w kodzie serwera.

DANE (public)
- profiles: id, full_name, nick, role ('student'|'admin'|'moderator'),
  current_product ('knnp'|'ldew'|'ldek'), current_track ('stomatologia'|
  'lekarski'), current_year (int), last_active_date (date), xp,
  current_streak, questions_answered_total
- auth.users: email, created_at
- user_year_entitlements: user_id, product, track, year, access_type
  ('paid'|'free_test'), active (bool), granted_at, access_days.
  Dostęp „do bieżącego roku” = wiersz z user_id, track = current_track,
  year = current_year, product = current_product (lub product null),
  biorąc najpierw active = true, potem najnowszy granted_at.
- subjects: id, name, short_name, icon_name, year, track ('stomatologia'|
  'lekarski'|'shared'), product, display_order
- topics: id, subject_id; questions: id, topic_id, is_active
  Przedmioty `shared` należą i do stomatologii, i do lekarskiego.

BEZPIECZEŃSTWO
1. Najpierw sprawdź, jak działa obecny panel admina (routing, guard roli,
   klient Supabase po stronie serwera) i użyj dokładnie tego wzorca.
2. Guard po stronie serwera: profiles.role = 'admin' (albo istniejąca
   funkcja/guard w repo). Bez tego redirect, a dane nie wychodzą z serwera.
3. Odczyt kluczem serwisowym wyłącznie w server components / server
   actions, nigdy w kliencie. Email nie trafia do żadnego endpointu
   dostępnego bez roli admin.

STRONA /admin/kierunki
1. Zakładki: Stomatologia · Lekarski · LDEW · LDEK.
   Stomatologia/Lekarski = product 'knnp' + track. LDEW/LDEK = product.
2. Chipy lat pod zakładkami: Wszystkie · 1–5 (stoma), 1–6 (lek),
   1 (LDEW/LDEK). Rocznik z 0 studentów — chip wyszarzony, ale klikalny.
   Stan zakładki i roku w URL (?k=stoma&rok=3), żeby dało się linkować.
3. Pasek KPI (4 kafle) dla wybranego kierunku i roku, bez adminów:
   - Studenci
   - Aktywni 30 dni (last_active_date >= dziś − 30)
   - Z dostępem: płatni / test (dwie liczby w jednym kaflu)
   - Aktywne pytania w roczniku (z przedmiotami shared). Przy 0 kafel
     w kolorze ostrzegawczym z podpisem „brak treści”.
4. Sekcja „Studenci” — tabela:
   imię (nick pod spodem drobniej), email, rok, dostęp (pigułka:
   Płatny / Test / Brak; przy teście ile dni zostało, jeśli da się
   policzyć z granted_at + access_days), ostatnio aktywny (względnie:
   „dziś”, „3 dni temu”, „—”), XP.
   Filtry (pigułki nad tabelą, jeden aktywny naraz):
   Wszyscy · Bez dostępu · Aktywni bez dostępu · Nieaktywni 30+ dni.
   Wyszukiwarka po imieniu/nicku/emailu. Sortowanie po kolumnach.
   Paginacja albo wirtualizacja (lekarski rok 2 ma ponad 300 osób).
5. Sekcja „Treść” — lista przedmiotów rocznika (display_order):
   ikona, nazwa, tematy, pytania aktywne / wszystkie, cienki pasek
   aktywne/wszystkie. Przedmiot z 0 pytań wyraźnie oznaczony.
6. Liczenie pytań jednym zapytaniem z GROUP BY po subject_id,
   bez N+1 po przedmiotach.

WYGLĄD
- Ten sam system co reszta apki po krokach K (tokeny kolorów, skala
  typografii z globals.css, rytm 8 pt). Żadnych nowych kolorów na sztywno.
- Mobile first: na iPhonie zakładki przewijane poziomo, KPI w siatce 2×2,
  tabela studentów jako karty (imię, pigułka dostępu, ostatnio aktywny),
  bez poziomego scrolla strony.
- Puste stany po ludzku: „Brak studentów na tym roku”, „Ten rocznik nie
  ma jeszcze pytań”.

DOWÓD W PR
- Screeny: desktop i iPhone dla Stomatologia rok 4 (71 osób, 0 pytań,
  kafel ostrzegawczy) i Lekarski rok 2 (~326 osób, filtr „Aktywni bez
  dostępu”).
- Liczby z KPI zgodne z tym, co podam z Supabase (podsumowanie).
- Test: zalogowany student na /admin/kierunki → redirect, dane nie wyciekają.
- tsc --noEmit i lint czyste.
```

## Krok 2: akcje i eksport

Ten wklej dopiero, gdy dam znać, że w bazie stoi tabela logu. Załóżę ją przez Supabase, kiedy dojdziesz do tego kroku.

```
Panel admina „Kierunki” — krok 2/2: akcje na studencie + eksport CSV.

WARUNEK: w bazie jest tabela public.admin_audit_log (zakłada ją Claude
przez Supabase, nie twórz migracji). Kolumny: id, admin_id, target_user_id,
action, payload jsonb, created_at.

AKCJE (menu „⋯” na wierszu/karcie studenta, każda w modalu z potwierdzeniem)
1. Zmień rok: select z dozwolonym zakresem (stoma 1–5, lek 1–6, LDEW/LDEK 1).
   Update profiles.current_year.
2. Nadaj dostęp testowy: liczba dni (domyślnie 14), rok domyślnie bieżący
   studenta. Upsert w user_year_entitlements po (user_id, track, year):
   access_type 'free_test', active true, access_days N, product z profilu,
   granted_at now(). Jeśli istnieje aktywny 'paid' — NIE nadpisuj, pokaż
   komunikat „Student ma już płatny dostęp”.
3. Nadaj / odbierz rolę admina. Nie da się odebrać roli samemu sobie.
   Przy nadawaniu w modalu dodatkowe potwierdzenie (wpisanie nicku).

Każda akcja:
- server action z guardem role = 'admin' (sprawdzany przy każdym wywołaniu,
  nie tylko przy renderze strony);
- zapis kluczem serwisowym (trigger protect_profile_privileged_columns
  przepuszcza service_role);
- wpis do admin_audit_log: kto, komu, co, stara i nowa wartość w payload;
- po sukcesie toast + odświeżenie danych (revalidatePath); po błędzie
  toast z treścią błędu, bez cichego połykania.

EKSPORT CSV
- Przycisk „Eksport CSV” nad tabelą studentów. Eksportuje DOKŁADNIE to,
  co jest aktualnie przefiltrowane (kierunek, rok, filtr, wyszukiwarka).
- Kolumny: imię, nick, email, kierunek, rok, dostęp, ostatnio aktywny.
- UTF-8 z BOM (polskie znaki w Excelu), separator średnik.
- Generowany w server action (guard admin), każdy eksport = wpis do
  admin_audit_log z action 'export_csv' i liczbą wierszy (bez maili
  w logu).
- Nazwa pliku: kierunki-<kierunek>-rok<N>-<filtr>-<RRRR-MM-DD>.csv

ZAKŁADKA „LOG” (na końcu strony)
- Ostatnie 50 wpisów admin_audit_log: kiedy, kto, komu, co.

DOWÓD W PR
- Nagranie lub screeny: nadanie testu 14 dni studentowi stoma 4,
  zmiana roku, próba nadania testu komuś z płatnym dostępem (blokada).
- Wpisy w logu po każdej akcji.
- Test: student wywołujący server action bezpośrednio → odmowa.
- tsc --noEmit i lint czyste.
```

Po kroku 1 podeślij mi screeny, a ja porównam liczby z KPI z tym, co jest w bazie.

## Human

tak to u mnie wyglada poki co (zanim robimy zmiany)

[attachment: Zrzut ekranu 2026-10-9 o 00.43.59.png]

[attachment: Zrzut ekranu 2026-10-9 o 00.43.51.png]

[attachment: Zrzut ekranu 2026-10-9 o 00.43.46.png]

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Dobrze, że to pokazałeś, bo zmienia plan. Panel ma już sporo z tego, co chciałem budować od zera: filtry kierunku i roku, segmenty, role, bany, historię zmian. Moich dwóch promptów **nie wklejaj**. Zamiast nowej strony trzeba poprawić i rozbudować to, co już jest. Przy okazji screeny wyłapały trzy błędy, które sprawdziłem w bazie.

## Co jest źle (potwierdzone w bazie)

**1. LDEW wpada do „STOMA rok 1”.**
Anna Kim, Liudmyla Isachenko i Halina Popowa to kursantki LDEW (`current_product = 'ldew'`), a panel pokazuje je jako STOMA 1. Panel w ogóle nie patrzy na produkt, tylko na kierunek i rok. Dlatego „1 STOMA” w segmentach ma 11 osób, choć na prawdziwym roku 1 stomy nie ma dziś nikogo.

**2. „Subskrypcja” czyta stare pole, a nie realne dostępy.**
Kolumna i kafel „475 z aktywną subskrypcją” biorą `profiles.subscription_status`, a sprzedaż od dawna działa na `user_year_entitlements`. Skutki:
- **LDEW-owcy, którzy zapłacili**, mają w panelu „inactive”, choć mają aktywny płatny dostęp.
- **Jan Kuchno (LEK 2)** ma „inactive”, a ma opłacony rok 1, czyli dostęp do starego roku, ale nie do bieżącego. Panel tego rozróżnienia nie pokazuje w ogóle, a po migracji to najważniejsza informacja: kto ma dostęp do roku, na którym teraz jest.
- **475** to liczba z martwego pola, nie liczba płacących.

**3. %Total w segmentach ma liczebności roczników na sztywno** (LEK 288, STOMA 120). Stąd absurdy po migracji: 113%, 135%. Jedna liczba na kierunek nie ma sensu, bo każdy rocznik ma inną liczebność.

Do tego dwie drobnostki:
- **Chipy lat kończą się na 4**, a stoma ma 5 lat, lekarski 6.
- **Licznik „Rok 2 · 435”** sumuje oba kierunki niezależnie od wybranego kierunku.

## Prompt do wklejenia (zamiast poprzednich dwóch)

```
Panel admina: poprawki i rozbudowa istniejących stron Dashboard i
Użytkownicy. Bez nowej strony. Rozbudowujemy to, co jest.

KONTEKST — trzy błędy potwierdzone na danych prod (09.10):
a) Panel ignoruje profiles.current_product. Kursanci LDEW (product 'ldew',
   track 'stomatologia', year 1) wyświetlają się jako „STOMA rok 1”.
b) Kolumna „Subskrypcja”, status „Brak płatności” i kafel „475 z aktywną
   subskrypcją” czytają profiles.subscription_status — martwe pole.
   Źródłem prawdy o dostępie jest user_year_entitlements (product, track,
   year, access_type 'paid'|'free_test', active, granted_at, access_days).
   Przykład: płacący kursanci LDEW mają w panelu „inactive”.
c) Segmenty liczą %Total z liczebności roczników na sztywno (LEK 288,
   STOMA 120) → 113%, 135% po migracji roczników z 08.10.

1. JEDNA DEFINICJA DOSTĘPU (wspólny helper serwerowy, użyty wszędzie)
   - „Dostęp do bieżącego roku” = wiersz user_year_entitlements z
     user_id, product = current_product (lub null), track = current_track,
     year = current_year, active = true. Gdy jest kilka — najpierw paid.
   - Statusy: Płatny · Test (z liczbą dni do końca, jeśli access_days
     jest ustawione: granted_at + access_days − dziś) · Tylko stary rok
     (ma aktywny entitlement, ale na inny rok niż current_year) · Brak.
   - Admin: pigułka „Admin”, bez statusu płatności.
   - Jeśli w repo jest już funkcja sprawdzająca dostęp do roku (paywall),
     użyj jej zamiast pisać drugą.
   - subscription_status nie jest nigdzie czytany w panelu.

2. PRODUKT JAKO PIERWSZY POZIOM (Użytkownicy + Dashboard)
   - Nad filtrem kierunku: PRODUKT: Wszystkie · KNNP · LDEW · LDEK.
   - KNNP → filtry KIERUNEK (Stomatologia/Lekarski) i ROK jak dziś.
     LDEW/LDEK → ukryj kierunek, rok tylko 1.
   - Chipy lat: stoma 1–5, lekarski 1–6. Rocznik z 0 osób wyszarzony,
     ale klikalny.
   - Liczniki na chipach liczone z uwzględnieniem pozostałych aktywnych
     filtrów (rok 2 przy „Lekarski” pokazuje tylko lekarski).
   - Kolumna „Kierunek” w tabeli: STOMA / LEK / LDEW / LDEK (LDEW to
     produkt, nie stoma).

3. TABELA UŻYTKOWNIKÓW
   - Zamiast „Subskrypcja” + „Status”: jedna kolumna „Dostęp” ze statusem
     z pkt 1. Ban zostaje osobną pigułką, jeśli konto jest zbanowane.
   - Nowy filtr DOSTĘP: Wszyscy · Płatny · Test · Tylko stary rok · Brak ·
     Aktywni bez dostępu (aktywność ≤ 30 dni i status Brak/Tylko stary rok).
   - Stan wszystkich filtrów w URL (?produkt=knnp&kierunek=lek&rok=2&
     dostep=brak), żeby dało się linkować.

4. DASHBOARD
   - Kafel „Użytkownicy”: podtytuł zamiast „475 z aktywną subskrypcją”
     → „N z dostępem do bieżącego roku” (definicja z pkt 1, bez adminów).
   - Segmenty: wiersz = produkt + kierunek + rok, wszystkie istniejące
     roczniki, także puste (1 STOMA = 0 — ma być widać, że czeka na
     nowy rocznik). Kolumny:
     Liczba · % wszystkich · Akt. 30d · Z dostępem (płatni / test) ·
     Bez dostępu · Aktywne pytania w roczniku · Śr. testów/user.
     „Aktywne pytania” = questions.is_active przez topics → subjects z
     tym samym product, year i track (albo track 'shared' dla KNNP).
     Przy 0 pytań — wartość w kolorze ostrzegawczym.
   - Usuń %Total z liczebnościami na sztywno. Jeśli chcesz zostawić
     penetrację rocznika, dodaj w ustawieniach admina tabelkę „liczebność
     rocznika” (produkt, kierunek, rok, liczba) i licz z niej; bez danych
     kolumna pokazuje „—”.
   - Liczenie pytań jednym zapytaniem z GROUP BY, bez N+1.

5. BEZPIECZEŃSTWO (bez zmian w zasadach)
   - Wszystko po stronie serwera, z obecnym guardem roli admin.
     Nie używaj schematu `panel` z bazy — nie jest wystawiony przez API.

DOWÓD W PR — screeny desktop + iPhone:
   - Użytkownicy, filtr LDEW: Anna Kim, Liudmyla Isachenko, Halina Popowa
     widoczne jako LDEW z dostępem „Płatny”.
   - Lekarski rok 2 + „Aktywni bez dostępu”.
   - Jan Kuchno (LEK 2) ze statusem „Tylko stary rok”.
   - Segmenty: 1 STOMA = 0, 4 STOMA = 71 z 0 pytań na ostrzegawczo,
     LDEW osobnym wierszem, brak wartości > 100%.
   - tsc --noEmit i lint czyste.
```

## Co z akcjami

Panel ma już zmianę ról, bany, odbiór dostępu i Historię zmian, więc osobna tabela logu nie jest potrzebna. Po tym PR-ze wystarczy mały drugi prompt z dwiema nowymi akcjami w tym samym menu: **zmień rok** i **nadaj test na N dni**, plus eksport CSV, wszystko logowane do istniejącej Historii zmian. Napiszę go, jak zobaczę, co wyszło z tego.

Kolejność bez zmian: najpierw Cursor kończy U3, potem PR z bypassem dla adminów i latami 4+, a dopiero potem ten panel.
