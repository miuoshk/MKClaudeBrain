# Ekstrakcja pytań i standard 3.0

## Human

Jak długo zajmie wyekstrahowanie przez Ciebie pytań z suapabase do rzeczy zrobionych na LDEW + przepisanie wyjaśnień do standardu 3.0?

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used ToolSearch]_

Sprawdzam w bazie, ile tego realnie jest — bez liczby każda wycena to wróżenie z fusów.

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

**Krótko: samo wyciągnięcie z bazy to kwadrans. Przepisanie wyjaśnień to około 30–40 godzin czystej pracy modelu, czyli realnie 3–6 dni roboczych w kalendarzu przy pracy równoległej. Do tego dochodzi ślepa recenzja, która przy tej skali staje się prawdziwym wąskim gardłem.**

Sprawdziłem bazę. Zakres okazał się dużo większy, niż pewnie zakładasz.

## Ile tego jest

| Przedmiot LDEW | Pytań | Śr. długość wyjaśnienia |
|---|---:|---:|
| Chirurgia stomatologiczna | 2 349 (67 ma już szkic bloków) | 1 133 zn. |
| Stomatologia zachowawcza | 1 464 | 557 zn. |
| Stomatologia dziecięca | 1 060 | 623 zn. |
| Protetyka | 1 039 | 629 zn. |
| Ortodoncja | 759 | 539 zn. |
| Endodoncja | 644 | 631 zn. |
| Periodontologia | 383 | 692 zn. |
| Choroby błony śluzowej | 232 | 652 zn. |
| **Razem do przepisania** | **≈ 7 860** | |

Wszystkie pytania są aktywne i wszystkie mają jakieś wyjaśnienie (`no_expl = 0`). Poza tymi 67 szkicami z chirurgii nikt jeszcze nie ruszał `explanation_blocks`. Przy partiach po 50 daje to **około 158 partii**.

## Rozbicie czasu

**1. Ekstrakcja z Supabase do `kolejka/*.jsonl`: 10–15 minut.** To jeden SELECT na przedmiot plus skrypt dzielący na partie po 50. Kolumny `explanation_legacy`, `blocks_status` i `blocks_source` już istnieją, więc schemat jest gotowy na migrację.

**2. Przepisanie do UFO 3.0: pojedynczy strumień zajmie 30–40 h.** Skąd ta liczba:
- Jedno pytanie w UFO 3.0 to ZASADA, PIVOT, WYJAŚNIENIE, DLACZEGO-NIE dla każdej z 4 opcji i opcjonalnie PUŁAPKA/KONTRAST. To około 700–900 tokenów wyjścia. Mnożymy przez 7 860 pytań i wychodzi rząd **6–7 mln tokenów**.
- Do tego pętla `ufo3_build` → `ufo3_audit`, czyli maksymalnie 3 obiegi przy FAIL. Doliczam +25–30%.
- Chirurgia jest najcięższa. Ma prawie 30% wolumenu i dwa razy dłuższe wyjaśnienia, więc więcej trzeba skompresować w ZASADĘ ≤ 140 znaków i akapit ≤ 70 słów.

**3. Ten sam proces w kalendarzu:**
- **Tu w czacie, z 4–5 równoległymi agentami:** 3–6 dni. Ograniczają nie same agenty, tylko limity użycia na koncie, które co kilka godzin zatrzymają pracę. Mogę to puścić według karty „nocnej zmiany” z UFO 3.0: partia za partią, z wpisem do `RAPORT-NOCNY.md`.
- **Lokalnie przez API (`fabryka.py` + prompt caching na standardzie):** około 1–2 dni wall-clock przy 8–10 równoległych wywołaniach. To najszybsza i najbardziej przewidywalna droga przy tej skali. Koszt zależy od modelu, więc przed startem sprawdź aktualny cennik. Cache na standardzie i promptach tnie wejście drastycznie, a dominuje wyjście.

**4. Rzecz, która zje więcej czasu niż samo pisanie:**
- **TODO i KONFLIKTY.** Standard 3.0 zabrania dopisywania faktów spoza `dowód:`. Legacy pytania z bazy nie mają PROJEKT ani cytatów dowodowych, więc konwerter pracuje tylko na tym, co jest w trzonie, opcjach i starym wyjaśnieniu. Spodziewam się, że **10–25% pytań** trafi do `DO-UZUPELNIENIA` albo `KONFLIKTY`, czyli około 800–2000 sztuk wymagających materiału źródłowego albo człowieka.
- **Ślepa recenzja.** Przy 158 partiach nie da się zrecenzować wszystkiego jak w fabryce nowych pytań. Potrzebna jest decyzja: próbka, na przykład 1 partia na 5 plus 100% KONFLIKTÓW, albo recenzja pełna, która zajmie tygodnie.

## Co proponuję

- **Pilot: jedna partia 50 pytań z zachowawczej.** Zajmie mi około 30–45 minut. Po nim będziemy mieć realne liczby zamiast moich szacunków: tempo na pytanie, odsetek TODO i odsetek FAIL po audycie. Z tego wyliczę harmonogram co do dnia.
- **Kolejność według ruchu użytkowników, nie alfabetu.** Najpierw przedmioty, w których kursanci LDEW najczęściej czytają wyjaśnienia. Mogę to wyciągnąć z tabeli odpowiedzi, jeśli chcesz.
- **Chirurgię na koniec** albo osobnym strumieniem: jest największa i najcięższa, a 67 szkiców już tam leży do porównania.

Odpalić pilot na zachowawczej?

## Human

a czy Ty bys potrzebowal ksiazki tutaj podlaczonej czy nie ? xD

## Assistant

Krótko: **na start nie, ale do domknięcia całości tak.** I nie cała książka naraz, tylko rozdziały do konkretnych tematów.

## Bez książki da się zrobić większość

Każde pytanie w bazie ma już trzon, opcje, klucz i stare wyjaśnienie. To wystarczy, żeby:
- wyznaczyć PIVOT, czyli najsilniejszy dystraktor i kryterium, które go odcina,
- napisać ZASADĘ, WYJAŚNIENIE i DLACZEGO-NIE z faktów, które już są w starym wyjaśnieniu,
- przepuścić to przez `ufo3_audit.py`.

Szacuję, że **75–90% pytań** przejdzie w ten sposób bez źródła.

## Bez książki nie da się zrobić reszty

Standard 3.0 zabrania dopisywania faktów spoza dowodu, i to słusznie, bo inaczej model zaczyna halucynować „pewnym tonem”. Pytanie trafi więc do `DO-UZUPELNIENIA`, gdy:
- **stare wyjaśnienie nie tłumaczy, czemu dystraktor jest fałszywy**, tylko powtarza, że klucz jest dobry. To typowe w legacy: „Prawidłowa odpowiedź to C, ponieważ…” i koniec. A DLACZEGO-NIE wymaga komentarza do każdej opcji.
- **trzeba rozstrzygnąć, czy coś jest prawdą ogólną, czy tylko „według tego podręcznika”**. To punkt 6 ślepej recenzji.
- **klucz wygląda podejrzanie**. Bez źródła nie powiem, czy to błąd pytania, czy moja luka, więc pytanie idzie do KONFLIKTÓW.

Bez książki te pytania czekają na człowieka. Z książką domykam je sam przez `verify_source.py`, tak samo jak w fabryce.

## Plan

1. **Pilot na zachowawczej bez książki.** Wyjdzie realny odsetek TODO dla tego przedmiotu.
2. **Przy TODO ≤ 10%** reszta przedmiotu też idzie bez książki, a te nieliczne pytania domykasz Ty albo walidator.
3. **Przy TODO > 15%** podrzucasz rozdziały do tematów, które najbardziej się sypią, a nie całą książkę.

**Format książki:** `.txt` z lokalizatorami, czyli numeracją podrozdziałów albo znacznikami `[s.XXX]`. Zachowawczą już przerabialiśmy według tej procedury, więc materiały do ZAC-01…04 pewnie masz. Wystarczy wrzucić je tutaj jako załącznik albo podpiąć folder z komputera. Gołego PDF-a też przyjmę, tylko przed użyciem przepuszczę go przez `prep_source.py`.

**Uwaga do chirurgii:** średnio 1133 znaki na wyjaśnienie, więc stare wyjaśnienia są tam bogate. Podejrzewam, że chirurgia będzie miała **najmniej** TODO, mimo że jest największa.

Odpalam pilot bez książki?

## Assistant

_[Claude used prepare_session]_

## Human

to podpinam folder z protą. Nakurwiaj zatem wyjaśnienia w nowym standardzie, porozdzielaj sobie, zarekrutuj agentów i niech się dzieje. zanim zaczniemy. -czy z poprzednich czatów masz wsyztskie standardy ir zezy gotowe do działania?

## Assistant

Zanim kogokolwiek zarekrutuję, sprawdzam, co z UFO 3.0 faktycznie leży w projekcie i w folderze z protą, a czego brakuje.

_[Claude used Projects]_

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

_[Claude used mcp__remote-devices__device_bash]_

W folderze jest już katalog `wynik` z plikami UFO 3.0. Sprawdzam, co dokładnie zostało zrobione.

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Nie. Standardy są, ale część narzędzi nie. Gdybym teraz odpalił agentów, pracowaliby bez bramek, a tego nie chcemy.**

## Co jest gotowe

- **Standard UFO 3.0** (`UFO-3.0-STANDARD.md`) i **README fabryki** z formatem `batch.txt`, przepływem i bramkami. Oba leżą w projekcie.
- **Prompty.** PISARZ, RECENZJA-SLEPA i karta nocnej zmiany są w transkrypcie czatu „UFO 2.0 UI/UX audit”. Odzyskam je stamtąd.
- **Książka.** Majewski, wyd. 2 z 2024: 28 rozdziałów w `.txt` ze znacznikami `[s.N]` i numeracją podrozdziałów. Rozdziały pokrywają się 1:1 z tematami PRO-01…PRO-28, więc `verify_source` ma na czym pracować.
- **Wzorzec jakości.** W `Prota/wynik` jest dzisiejsza robota: 252 pytania CEM w UFO 3.0 z audytem 0 FAIL i ślepą recenzją. To najlepszy możliwy wzorzec dla agentów. Uwaga: **te 252 pytania nie są jeszcze w bazie**, w Supabase nie ma ani jednego `CEM-PRO-*`.

## Czego brakuje

1. **Skryptów fabryki 3.0**: `ufo3_contract.py`, `ufo3_build.py`, `ufo3_audit.py`, `ufo3_templates.py` i testów. Nie ma ich w projekcie ani w folderze Prota. Sesja, która robiła CEM, je miała, więc gdzieś leżą, pewnie w folderze `04-fabryka-ufo3` albo `ufo3` u Ciebie na Macu. Bez nich nie ma audytu (FAIL/WARN, C01–C08, E01–E14). Wtedy 7 agentów pisałoby każdy trochę po swojemu i rozjazd wyszedłby dopiero przy wsadzie.
2. **U1 nie wszedł do bazy.** Sprawdziłem: `explanation_blocks_valid` przyjmuje tylko `version = 2`. Bloki v3 da się dziś wyprodukować wyłącznie jako pliki. Do bazy trafią po U1 (Zod + SQL + `statementsMax` 8 → 12). Pisanie to nie blokuje, bo karta nocnej zmiany i tak zabrania agentom ruszać bazy, ale wsad czeka na Cursora.

## Zakres, gdy ruszymy

- **Protetyka LDEW: 1 039 pytań** w PRO-01…PRO-28, wszystkie z wyjaśnieniami w prozie, czyli strumień KONWERTER/PRZEPISYWACZ ze źródłem.
- Plan: około 21 partii po 50 i **7 agentów, po 4 tematy każdy**, pogrupowanych według rozdziałów książki, żeby każdy agent miał komplet źródeł. Ślepa recenzja na 10% losowo plus wszystkie KONFLIKTY.
- Czas: przy działających skryptach około 1 dnia roboczego w kalendarzu.

## Potrzebuję od Ciebie jednej rzeczy

**Podepnij folder ze skryptami UFO 3.0**, tym samym przyciskiem „Add folder”. Jeśli nie wiesz, gdzie leży, daj mi dostęp do `Downloads` albo `src`, a sam go znajdę.

Jeśli folderu nie ma, odtworzę skrypty z transkryptu i standardu. To około 1–2 h plus test na Twoich 252 pytaniach CEM: jeśli przejdą moją wersję audytu z 0 FAIL, mam pewność, że kontrakt się zgadza z tym, co już przeszło recenzję.

## Human

to? moze sobie zapiszesz w projekcie?

[attachment: 02-STANDARD-UFO-3.0.md]

[attachment: 04-fabryka-ufo3.zip]

## Assistant

Tak, to dokładnie ten brakujący pakiet. Rozpakowuję, odpalam testy i zapisuję go do projektu.

_[Claude used Bash]_

Testy przechodzą. Sprawdzam jeszcze, czy standard w projekcie jest tą samą wersją i jaki limit stwierdzeń ma kontrakt.

_[Claude used Projects]_

_[Claude used Bash]_

Standard w projekcie to ta sama wersja, README też już tam jest. Brakowało reszty pakietu, więc zapisuję prompty, skrypty, testy i wzorce.

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

Tak, to dokładnie brakujący element. Zapisałem cały pakiet w projekcie, więc w kolejnych oknach nie będziesz musiał go dorzucać.

## Co zrobiłem

- **Standard** (`02-STANDARD-UFO-3.0.md`): w projekcie już była identyczna wersja (`UFO-3.0-STANDARD.md`), tak samo README fabryki. Nie dublowałem ich.
- **Dograłem do `claude/ufo3/`:**
  - `scripts/`: `ufo3_contract.py`, `ufo3_build.py`, `ufo3_audit.py`, `ufo3_templates.py`
  - `prompty/`: KONWERTER-LEGACY, PRZEPISYWACZ-BAZA, PISARZ-NOWE-PYTANIA, RECENZJA-SLEPA, KARTA-NOCNEJ-ZMIANY-UFO3
  - `testy/` i `wzorce/` (3 pytania CHS jako wzorzec) oraz `PATCH-SKILL-ldek-fabryka.md`
- **Testy:** odpaliłem `run_tests.sh` i skończyły się „WSZYSTKO OK”: selftest, wzorce przechodzą `--strict`, 25 przypadków negatywnych łapanych.

## Stan gotowości do protetyki

| Element | Status |
|---|---|
| Standard + prompty | gotowe |
| Skrypty build/audit + testy | gotowe, przetestowane |
| Książka (Majewski, 28 rozdz. z `[s.N]`) | gotowe, w folderze Prota |
| Wzorzec jakości (252 CEM z dziś) | gotowe |
| Wsad do bazy | **zablokowany do U1**, bo walidator przyjmuje tylko `version 2`. Produkujemy pliki, wsad później |

## Jedna rzecz do świadomości

- **Kontrakt ma limit 8 stwierdzeń** (`statementsMax: 8`).
- W CEM było 15 pytań z 9–12 stwierdzeniami. Raport z tamtej sesji mówi, że ten limit trzeba podnieść do 12 przy U1, a w paczce jeszcze go nie podniesiono.
- W legacy protetyce pewnie się to nie zdarzy. Jeśli jednak trafi się pytanie z ponad 8 stwierdzeniami, agent dostanie fałszywy FAIL C03. Takie przypadki odłożę do osobnej listy, zamiast męczyć je w pętli.

Wszystko jest gotowe do startu, z 1 039 pytaniami protetyki w kolejce: 7 agentów po 4 tematy, wyniki do `Prota/wynik-ufo3/`. Ruszam?

## Human

tak odpisal inny czat "Tak, zmieniłem limit na 12. Nie było powodu odkładać tego do U1, a fałszywe FAIL-e w pętli to strata czasu agenta.
Co zmieniłem:

* Fabryka (`ufo3_contract.py`): `statementsMax` 8 → 12. Błąd C03 pokazuje teraz zakres z konfiguracji, a nie wpisane na sztywno „2–8”.
* Audyt (`ufo3_audit.py`): nowy WARN E15. Przy 9–12 stwierdzeniach etykieta stwierdzenia powinna mieć do 40 znaków. Inaczej linie „Uznane za prawdziwe: …; Pominięte: …” robią się nieczytelne.
* Testy: 12 stwierdzeń przechodzi, 13 dostaje C03, długa etykieta przy 9+ dostaje E15. Cały zestaw: WSZYSTKO OK.
* Standard (02): limit 2–12, nota o łamaniu chipów do drugiego rzędu, E15 w tabeli bramek, wpis w changelogu (3.0.1).
* Prompty Cursora (03): U1 i U2 każą podnieść limit do 12 w bazie i w Zod, także dla starych bloków v2. Dziś aplikacja odrzuca 9+ stwierdzeń w obu miejscach (`explanationBlocks.ts:20` i funkcja SQL ze stagingu). U4 każe chipom zestawu łamać się do dwóch rzędów na telefonie.

Wszystko wgrane do projektu (`claude/ufo3/…`, `UFO-3.0-STANDARD.md`, `UFO-3.0-UNIFIKACJA-SZABLONY.md`). Nowy zip masz w plikach.
Uwaga: fabryka przyjmie teraz 12 stwierdzeń, ale baza i aplikacja jeszcze nie (do kroku U1/U2). Do tego czasu pytania z 9+ stwierdzeniami możesz produkować i audytować, ale do wsadu (`apply-blocks.mjs`) wejdą dopiero po U1. Twoja osobna lista na te przypadki dalej ma sens, tylko jako kolejka „czeka na U1”, a nie „nie przechodzi”."



To powiedz mi czy mozna dzialac i dopiero jak dam zielone swiatlo to ruszymy z reworkiem protetyki?

## Assistant

Zanim powiem „tak”, sprawdzam, czy wersja z limitem 12 rzeczywiście jest w projekcie i czy testy przechodzą.

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

Tak, wszystko jest gotowe do startu. **Nic nie ruszam, dopóki nie dasz zielonego światła.**

## Co sprawdziłem po zmianie z drugiego czatu

- **W projekcie jest już wersja 3.0.1:**
  - `statementsMax` wynosi 12, a komunikat C03 bierze zakres z konfiguracji.
  - Doszło ostrzeżenie E15: przy 9 i więcej stwierdzeniach etykieta stwierdzenia nie powinna przekraczać 40 znaków.
  - Są 3 nowe testy.
- **U siebie podmieniłem lokalną kopię skryptów na tę wersję i odpaliłem testy:** 28 przypadków, „WSZYSTKO OK”. Agenci dostaną dokładnie to, co leży w projekcie.
- **Moja osobna lista dla pytań z 9–12 stwierdzeniami** nie jest już kolejką „nie przechodzi”. Te pytania przejdą audyt normalnie, tylko w raporcie dostaną znacznik „czeka na U1”.

## Co się stanie po Twoim „jedziemy”

1. **Eksport:** 1 039 pytań protetyki z Supabase, tylko odczyt, podzielone na partie po 50 według tematów PRO-01…PRO-28.
2. **7 agentów po 4 tematy.** Każdy ma swoje rozdziały Majewskiego i pracuje według karty nocnej zmiany: build → audyt → maks. 3 obiegi poprawek.
3. **Ślepa recenzja:** 10% losowo plus wszystko, co trafi do KONFLIKTÓW.
4. **Wynik w `Prota/wynik-ufo3/`:** pliki `.full.jsonl` i `.apply.jsonl`, raport nocny, `DO-UZUPELNIENIA`, `KONFLIKTY`, lista „czeka na U1”.
5. **Zero zapisów do bazy.** Wsad dopiero po U1 i Twojej akceptacji.

Szacunkowo zajmie to około jednego dnia roboczego. Daj znak, kiedy startujemy.

## Human

Czy ja bede mogl nie wiem, pojechac do dziewczyny z komputerem i się nic nie wyjebie czy ciagle musi byc na kablu i na wifi? xD

## Assistant

Spokojnie, jedź. Wystarczy, że przed startem jedną rzecz zrobimy w odpowiedniej kolejności.

## Co od czego zależy

- **Ja i agenci pracujemy w chmurze Anthropic, a nie na Twoim Macu.** Ta sesja działa dalej, nawet jak zamkniesz laptopa, stracisz WiFi albo wyładuje się bateria.
- **Supabase też jest w chmurze.** Eksport pytań idzie bezpośrednio stamtąd, bez udziału Twojego komputera.
- **Książka jest jedynym słabym punktem.** Rozdziały Majewskiego leżą w `Downloads/Prota` na Twoim Macu. Do nich sięgam przez most do Twojego komputera. Jeśli Mac zaśnie, most się zrywa, a agent w połowie partii zostaje bez źródła.

## Rozwiązanie

Pierwszy krok po zielonym świetle: kopiuję całą książkę z Twojego folderu do chmury. To 28 plików `.txt`, około 1,5 MB, więc zajmie mniej niż minutę. Od tego momentu wszystko, czego potrzebuję, jest po mojej stronie.

**Zasada jest prosta:** dajesz zielone światło, czekasz na moją wiadomość „książka skopiowana, możesz zamykać”, i dopiero wtedy zamykasz klapę.

## Gdzie znajdziesz wyniki

- **W projekcie Kurs na LDEK:** raport, KONFLIKTY i DO-UZUPEŁNIENIA. Dostępne z telefonu.
- **W tym czacie jako pliki:** `.full.jsonl` i `.apply.jsonl` do pobrania z dowolnego urządzenia.
- **W `Prota/wynik-ufo3/` na Macu:** dopiero gdy otworzysz go z działającą aplikacją Claude. Dopiszę je tam wtedy, i to jest jedyna rzecz, która na Ciebie poczeka.

Mac nie musi być na kablu ani na WiFi. Musi tylko nie spać przez tę pierwszą minutę.

## Human

no to co. skopiuj XD i daj znac jak bedziemy gotowi na wielki skok

## Assistant

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

Pliki poszły. Sprawdzam, czy wszystkie dotarły w całości, i robię kopię zapasową w miejscu, które przetrwa ewentualny restart.

_[Claude used Bash]_

Skopiowane, **możesz zamykać laptopa i jechać.**

## Co jest po mojej stronie

- **Książka:** wszystkie 28 rozdziałów Majewskiego, 404 znaczniki stron `[s.N]`, czyli komplet lokalizatorów dla `verify_source`.
- **Wzorzec z CEM:** 10 partii z PROJEKT i dowodami, 10 raportów ślepej recenzji, raport i 252 bloki v3. Agenci dostaną to jako punkt odniesienia jakości.
- **Pakiet fabryki 3.0.1:** skrypty po aktualizacji do limitu 12, testy przechodzą.
- **Kopia zapasowa:** wszystko spakowane w drugim miejscu na wypadek restartu środowiska.

Z Twojego Maca nie potrzebuję już nic. Baza jest w chmurze, książka u mnie.

## Stan

**Gotowi do wielkiego skoku.** Nic nie ruszyłem: ani eksportu z bazy, ani agentów. Startuję dopiero na Twoje „jedziemy”.

Możesz je napisać z telefonu, od dziewczyny, skądkolwiek. Wyniki w `Prota/wynik-ufo3/` dopiszę, kiedy następnym razem otworzysz Maca z aplikacją Claude. Do tego czasu wszystko będzie w projekcie i w plikach w czacie.

## Human

no to co XD rozpoczynamy wielki skok?

## Assistant

Ruszamy. Najpierw wyciągam z bazy 1 039 pytań i dzielę je na partie. Potem odpalam agentów.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Mam już wszystkie materiały. Piszę jedną kartę dla agentów, żeby wszyscy pracowali według identycznych zasad.

**Claude created `KARTA-AGENTA-PRO.md`**

```markdown
# Karta agenta — protetyka LDEW → UFO 3.0

Przepisujesz wyjaśnienia istniejących pytań z protetyki (baza `ldew-protetyka`)
do standardu UFO 3.0. Pracujesz sam, bez nadzoru, partia po partii. Nie masz
dostępu do bazy i nie próbujesz go zdobyć. Oddajesz pliki.

Katalog roboczy: `/home/claude/prota` (dalej: `$P`). Wszystkie ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard (czytasz CAŁY przed pierwszą partią) | `STANDARD-UFO-3.0.md` |
| Prompt bazowy (czytasz) | `fabryka/prompty/PRZEPISYWACZ-BAZA.md` |
| Skrypty | `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py` |
| Źródło: Majewski, Współczesna protetyka stomatologiczna, wyd. 2 (2024) | `zrodla/` — rozdział N = temat PRO-NN (plik zaczyna się od `N_`), znaczniki stron `[s.NNN]` |
| Wzorzec jakości (CEM protetyka, po ślepej recenzji) | `wzorzec-cem/partie/p01.txt` … — przeczytaj min. 6 pytań (3 zestawy, 3 SBA) przed startem |
| Twoje partie wejściowe | `kolejka/<partia>.jsonl` (lista w poleceniu) |

## Tryb pracy: konwerter ze źródłem

Każde pytanie ma stare wyjaśnienie prozą (bez komentarzy do dystraktorów).
Robisz z niego pełne v3. Różnica względem czystego konwertera: **masz książkę**,
więc brakujące elementy (komentarz do dystraktora, korekta fałszywego
stwierdzenia, kryterium PIVOT) dopisujesz ze źródła, nie zostawiasz TODO.

Reguła faktów:
- Fakt ze starego wyjaśnienia, trzonu albo opcji — wolno użyć.
- Fakt nowy (spoza tych trzech) — wolno tylko z cytatem w PROJEKT:
  `dowód: [s.NNN] „dosłowny fragment z książki”` (fragment ≥ 8 słów, przepisany
  dosłownie z `zrodla/`, strona = ostatni znacznik `[s.N]` nad fragmentem).
- **Każde pytanie ma co najmniej jeden wiersz `dowód:`** potwierdzający klucz
  (albo rozstrzygające stwierdzenie). Szukaj grepem w rozdziale tematu, potem
  w całym `zrodla/`.
- Stare wyjaśnienie zawiera fakt sprzeczny z książką → nie przenosisz go,
  piszesz zgodnie z książką i dodajesz w PROJEKT `korekta-legacy: <co było> → <co jest> [s.N]`.
- Brak pokrycia w książce dla czegoś, co jest konieczne → `dowód: wiedza ogólna — <czego dotyczy>`
  (oszczędnie; recenzent kliniczny przejrzy wszystkie takie wiersze).

## Kolejność na partię

1. `python3 fabryka/scripts/ufo3_build.py export kolejka/<p>.jsonl --out praca/<p>.txt`
2. Dla każdego pytania (nie ruszasz ID, PYTANIE, opcji, KLUCZ):
   - rozwiąż pytanie sam, zanim przeczytasz stare wyjaśnienie; zapamiętaj najsilniejszy dystraktor → PIVOT;
   - znajdź w książce fragment rozstrzygający → `dowód:`;
   - SBA: ZASADA, WYJAŚNIENIE (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów, 1–3 boldy),
     PIVOT `litera | kryterium`, DLACZEGO-NIE dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, zachowaj kwalifikator opcji),
     PUŁAPKA tylko gdy jest heurystyka przenośna, KONTRAST tylko z nowym wymiarem;
   - zestawy (`STWIERDZENIA`): `n | P/F | etykieta | uzasadnienie | korekta` — P/F wynika z zestawu klucza
     (klucz = dokładnie stwierdzenia prawdziwe), korekta obowiązkowa dla każdego F, zakazana dla P;
     etykieta rzeczownikowa ≤ 60 znaków (≤ 40 przy 9+ stwierdzeniach); PIVOT `numer | kryterium`;
   - usuń wiersz `źródło: eksport z bazy (UFO 2.x)` z PROJEKT, wpisz `dowód:`.
3. `python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/` → 0 niepotwierdzonych
   (popraw cytat na dosłowny albo zmień na `wiedza ogólna`).
4. `python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer`
5. `python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --report out/<p>.audyt.md`
   - FAIL > 0 → popraw, wróć do 4 (max 3 obiegi; potem pytanie do `praca/NIE-PRZESZLO.txt` z kodem).
   - WARN: popraw wszystko, co da się poprawić bez psucia treści. Cel: ≤ 15% pytań z WARN.
     Nie poprawione WARN uzasadnij w PROJEKT (`uwaga: E05 — …`).
6. Samokontrola: wylosuj 5 pytań z partii, przeczytaj każde zdanie bloków i sprawdź, czy ma pokrycie
   (stare wyjaśnienie / trzon / dowód). Zdanie bez pokrycia → popraw.
7. Dopisz wiersz do `raporty/<twoja-nazwa>.md`:
   `partia | pytań | v3 pełne | konflikty | NIE-PRZESZŁO | z WARN | korekty-legacy | wiedza ogólna | uwagi`.

## Konflikty (nie obchodzisz ich w blokach)

Pytanie trafia do `praca/KONFLIKTY-<twoja-nazwa>.txt` (ID + 1–3 zdania + cytat z książki), gdy:
- klucz jest sprzeczny z książką albo obronna jest też inna opcja;
- stwierdzenie w zestawie jest sporne (prawda/fałsz zależy od podręcznika);
- trzon jest nierozstrzygalny (np. odwołuje się do ryciny).

Jeśli klucz broni się uczciwie, mimo słabości — pisz bloki pod klucz i dodaj w PROJEKT
`spór-klucza: [siła: niska/średnia/wysoka] …`, a pytanie dopisz też do KONFLIKTY z dopiskiem „(bloki napisane)”.
Jeśli klucz nie broni się — bloków NIE piszesz, usuwasz pytanie z `praca/<p>.txt` do `praca/KONFLIKTY-…txt`
(pełny blok pytania), żeby nie blokowało buildu.

## Zakazy (audyt część łapie, resztę pilnujesz sam)

- T1–T9 ze standardu (litery opcji w treści, `#`, emoji, meta-odwołania, -łeś/-łaś, tryb rozkazujący,
  „wszystkie z powyższych”, prosty cudzysłów `"`, `TODO`).
- Zero nazwisk autorów i słów „podręcznik”, „książka”, „Majewski”, „źródło”, „materiał”, „rozdział” w blokach.
  Cytaty i strony tylko w PROJEKT.
- Zero zakazanych fraz z sekcji 6 standardu („należy pamiętać”, „warto zauważyć”, „kluczowe jest”…).
- Typowa cecha nie udaje bezwyjątkowej. Strzałka `→` tylko dla przyczynowości.
- Nie zmieniasz treści pytań w bazie. Wady treści (literówki, sporne brzmienie) → PROJEKT
  `treść: <wada> | propozycja: <nowe brzmienie>`.
- Nie dotykasz cudzych partii ani plików innych agentów. Nie edytujesz skryptów w `fabryka/`.

## Na koniec

Zwróć krótko (≤ 200 słów): tabelę partii z raportu, liczbę konfliktów z 3 najważniejszymi,
5 najczęstszych WARN, i wszystko, co Twoim zdaniem jest systemowym problemem całej puli
(np. powtarzalna wada starych wyjaśnień albo pytań).

```

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskUpdate]_

Skok rozpoczęty 🚀 Wyciągnąłem z bazy 1 039 pytań protetyki i podzieliłem je na 36 partii według tematów PRO-01…PRO-28.

Zanim wypuszczę całą eskadrę, jeden agent robi **pilot na PRO-01 i PRO-02** (30 pytań, ~30–40 min). Sprawdzę jego wyniki jak recenzent: czy dowody z Majewskiego są prawdziwe, czy PIVOT trafia i czy bloki nie leją wody. Jeśli coś wymaga poprawy, poprawiam kartę agenta raz, a nie 7 razy po fakcie. Potem rusza reszta: 7 agentów na 1 009 pytań.

Możesz już spokojnie siedzieć u dziewczyny, nic tu od Ciebie nie zależy.

_[Claude used Agent]_

Pilot przeszedł wszystkie bramki. Zanim puszczę resztę, czytam jego pracę osobiście jako recenzent.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Piszę wspólne narzędzie do scalania bloków z eksportem (technika pilota) i testuję je na jego partii.

_[Claude used Bash]_

Narzędzie działa i daje bloki identyczne z wynikiem pilota. Aktualizuję kartę.

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Pilot zaliczony:** 30 z 30 pytań w pełnym v3, 0 FAIL, 0 WARN, 0 zmyślonych cytatów. Przeczytałem jego pracę jako recenzent i trzyma poziom wzorca CEM. Po drodze sam wyłapał parę lustrzaną w opcjach (pro-02-013) i jedną nieprawdę w starym wyjaśnieniu (pro-02-024).

Na podstawie pilota wprowadziłem 8 poprawek do karty agenta. Najważniejsza: bloki trafiają do osobnego pliku i skrypt dokleja je do treści z bazy, więc agent fizycznie nie może zepsuć pytania, opcji ani klucza.

Tempo w pilocie: ok. 4–5 minut na pytanie. Dlatego zamiast 7 agentów puszczam **12**, po 80–90 pytań na każdego. Szacunkowo skończą w ciągu 6–7 godzin, czyli rano wszystko będzie gotowe. Odezwę się przy wynikach albo gdy coś się wysypie.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Wszyscy 12 agentów skończyli. Zanim im uwierzę, sam przepuszczam całość przez bramki: kompletność ID, audyt `--strict` i weryfikację cytatów.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Produkcja skończona szybciej, niż szacowałem.** 12 agentów uwinęło się w ~40 minut zamiast 6 godzin.

Sprawdziłem ich robotę od zera, nie wierząc na słowo:
- **1 037 z 1 039 pytań w pełnym v3**, audyt `--strict`: 0 FAIL, 0 WARN.
- **Treść pytań, opcji i kluczy nietknięta.** Porównałem każde pytanie z eksportem z bazy.
- **5 130 cytatów z Majewskiego, 0 zmyślonych.** Strona się zgadza w 5 121, w 8 wypada na przełomie stron, w żadnym nie jest zła.
- **Wyłapane i poprawione:** jedno meta-odwołanie („Rozdział jest wyraźny…”) w pro-04-003.

**2 pytania wstrzymane bez bloków, bo błąd siedzi w samym pytaniu, a nie w wyjaśnieniu:**
- **pro-26-056:** książka podaje, że tytan jest „4× lżejszy od Cr-Co, 2× od złota”. Fizycznie to bzdura (gęstość Ti ≈ 4,5, Cr-Co ≈ 8,5, złoto ≈ 19), a klucz opiera się na tym błędzie.
- **pro-26-060:** opis szeregu napięciowego w książce jest sprzeczny sam ze sobą, więc bronią się dwie odpowiedzi.

Teraz **ślepa recenzja**: 114 pytań (10% losowo od każdego agenta + wszystkie 12 ze sporem klucza), 6 recenzentów. Każdy najpierw rozwiązuje pytania bez klucza, dopiero potem widzi wyjaśnienia.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Recenzja wróciła. Zanim zdecyduję, co dalej, liczę dwie rzeczy: zgodność kluczy oraz w ilu pytaniach najsilniejszy dystraktor wskazany przez recenzenta pokrywa się z PIVOT agenta.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `KARTA-KOREKTORA-PRO.md`**

```markdown
# Karta korektora — protetyka UFO 3.0, przejście utwardzające

Pierwsze przejście (inni agenci) napisało bloki UFO 3.0 dla 1 037 pytań. Wszystkie
przechodzą audyt `--strict`, wszystkie cytaty są prawdziwe. Ślepa recenzja 114 pytań
pokazała jednak wadę systemową: w ok. 20% pytań **blok mówi mocniej niż źródło**.
Twoje zadanie: przeczytać każde pytanie swoich partii i to naprawić. Nie piszesz od
nowa — korygujesz.

Katalog: `/home/claude/prota`. Nie łączysz się z bazą ani siecią.

## Pliki

- Standard: `STANDARD-UFO-3.0.md` (przeczytaj sekcje 1, 3, 6).
- Bloki do korekty: `praca/<p>.body.txt` (sekcje `=== <id>`). **Edytujesz tylko body.**
- Treść pytań (do wglądu): `praca/<p>.txt`; stare wyjaśnienia: `kolejka/<p>.jsonl`.
- Książka: `zrodla/` (rozdział N = PRO-NN, znaczniki `[s.N]`).
- Uwagi ślepej recenzji: `slepa/r1-recenzja.md` … `r6-recenzja.md` — zrób `grep` po ID swoich
  partii. Każdą uwagę dla Twojego pytania rozpatrz: wprowadź albo odrzuć z powodem
  w PROJEKT (`recenzja: przyjęta/odrzucona — …`).
- Skrypty: `narzedzia/scal_body.py`, `fabryka/scripts/ufo3_build.py`, `ufo3_audit.py`, `verify_source.py`.

## Checklista na każde pytanie (czytasz bloki zdanie po zdaniu, z dowodami obok)

1. **Siła twierdzenia = siła źródła.** Źródło mówi „może”, „często”, „zwykle”, „najkorzystniejsza”,
   „zaleca się” → blok nie mówi „zawsze”, „wyklucza”, „jedyny”, „konieczna”, „nie da się”, ani nie
   stawia strzałki `→` jak przy pewnym skutku. Popraw na siłę źródła.
2. **Opinia albo badanie własne autora ≠ reguła.** Odsetki z jednego badania, oceny („mała
   przydatność”), autorskie podziały i nazewnictwo inne niż powszechne → w bloku forma
   „w obserwacjach klinicznych…”, „w tym badaniu…”, „opisuje się…”, nigdy jako prawo ogólne
   w Zasadzie. (Zakaz T4 nadal obowiązuje: bez „według autora/podręcznika”.)
3. **Zdanie bez pokrycia** (mechanizm, skutek, „bo”, którego nie ma w dowodzie, trzonie, opcjach
   ani w książce) → usuń albo dodaj prawdziwy `dowód:`. Sprawdzaj w książce, nie z pamięci.
4. **Kierunek i liczby.** Każda liczba i każdy kierunek zależności zgodne z dowodem. Liczby
   z dystraktorów nie mieszają się z innymi badaniami.
5. **Komentarz do opcji obala dokładnie jej fałszywy element** (z kwalifikatorem). Komentarz,
   który obala coś, co w opcji jest prawdą, albo „wzmacnia” dystraktor — popraw.
6. **Klucz jedyny obronny?** Jeśli inna opcja broni się źródłem → nie obchodź tego w blokach:
   dopisz `spór-klucza: [siła …]` + `treść: … | propozycja: …` w PROJEKT i zgłoś w raporcie.
   Jeśli klucz NIE broni się wcale → usuń sekcję z body i przenieś pytanie do
   `praca/KONFLIKTY-<twoja-nazwa>.txt` (ID + opis + cytat).
7. **PIVOT i akapit 1.** Rozwiąż pytanie sam. Jeśli Twój najsilniejszy dystraktor ≠ PIVOT i jest
   wyraźnie bardziej kuszący — zmień PIVOT i akapit 1 tak, żeby go odcinał. Jeśli to kwestia gustu
   — zostaw.
8. **Pułapka/Zasada.** Pułapka, która jest Zasadą od drugiej strony albo regułą bezwyjątkową
   bez pokrycia → usuń (`uwaga: Pułapka usunięta — …`). Zasada-wyliczanka → fiszka.

Nie poprawiaj na siłę. Pytanie bez wad zostaw bez zmian.

## Po każdej partii

```
python3 narzedzia/scal_body.py <p>
python3 fabryka/scripts/verify_source.py praca/<p>.txt --source zrodla/      # 0 niepotwierdzonych
python3 fabryka/scripts/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
python3 fabryka/scripts/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md   # 0 FAIL, 0 WARN
```
(verify_source uruchamiaj osobnym poleceniem — bywa wolny. Pliki tymczasowe tylko w `scratch/<twoja-nazwa>/`.)

Dopisz do `raporty/korekta-<twoja-nazwa>.md` wiersz:
`partia | pytań | poprawione | p1 siła | p2 opinia | p3 bez pokrycia | p4 liczby | p5 komentarz | p6 spór/konflikt | p7 pivot | p8 pułapka | uwagi recenzji przyjęte/odrzucone`.

## Na koniec

Zwróć ≤ 150 słów: tabela partii, nowe spory/konflikty (ID + 1 zdanie), 3 najczęstsze typy poprawek.

```

_[Claude used Bash]_

_[Claude used Bash]_

**Wynik ślepej recenzji (114 pytań, 6 recenzentów):**
- **Klucze:** recenzenci rozwiązali 105 z 114 zgodnie z kluczem. W 9 rozbieżnościach książka w większości przyznała rację kluczowi, nie recenzentowi.
- **Ogólna ocena wszystkich sześciu:** „dobra”. Bloki są zakotwiczone w źródle, kwalifikatory zachowane, Zasady działają jak fiszki.
- **Wada systemowa:** w ~20% pytań wyjaśnienie mówi mocniej niż źródło. „Może” zamienia się w „zawsze”, a wynik jednego badania autora (np. „89%”) albo jego opinia (np. „mała przydatność klasyfikacji Newtona”) jest podawana jak prawo ogólne. To nie są zmyślone fakty, tylko przesadzona siła twierdzeń. Na egzaminie właśnie to potrafi zaszkodzić.

Nie puszczam tego w takim stanie. Odpalam **drugie przejście**: 12 nowych agentów-korektorów czyta wszystkie 1 037 pytań zdanie po zdaniu, z dowodami obok, i wyrównuje siłę każdego twierdzenia do źródła. Przy okazji wdrażają ~90 konkretnych poprawek zaproponowanych przez recenzentów. Wersja sprzed korekty jest zachowana, więc w razie czego da się porównać albo cofnąć.

Szacunkowo ~40 min.

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Korekta skończona. Robię ostatnią, niezależną bramkę: przebudowuję wszystko od zera z plików body, żeby wynik nie zależał od tego, co agenci zostawili w `out/`.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Wszystko jest czyste. Zanim zamknę temat, sam czytam kilka losowych pytań po korekcie i porównuję je z wersją sprzed korekty.

_[Claude used Bash]_

Korekty trzymają poziom: zdania są ostrożniejsze, bez utraty sensu, a zbędne akapity wypadły. Zbieram wszystkie decyzje, które zostają dla Ciebie, w jeden raport.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

The Mac was awake, so the files went straight to its folder. Now I'm writing the report and both agent cards into the project.

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

**Claude shared: RAPORT-PROTETYKA-UFO3.md, protetyka-ufo3.apply.jsonl**

Protetyka jest skończona: **1 033 z 1 039 pytań ma pełne wyjaśnienia w UFO 3.0** i są gotowe do wgrania. Do bazy jeszcze nic nie poszło, bo baza na razie przyjmuje tylko wersję 2. Wgranie czeka na U1.

**Jakość:**
- Ostateczny audyt `--strict`: 0 FAIL, 0 WARN.
- 5 292 cytaty z Majewskiego, żaden nie jest zmyślony. Strona zgadza się w 99,8%, reszta wypada na przełomie stron.
- Treść pytań, opcji i kluczy jest nietknięta. Porównałem każde pytanie z eksportem z bazy.

**Jak to szło:** pilot na 30 pytaniach, potem 12 agentów pisało wyjaśnienia. Ślepa recenzja 114 losowych pytań dała ocenę „dobra”, ale w ok. 20% wyjaśnienia mówiły mocniej niż książka. Przykład: „może” zamienione w „zawsze”, albo wynik jednego badania autora podany jak reguła. Dlatego 12 kolejnych agentów przeczytało całość drugi raz i poprawiło 608 pytań. Na koniec sam przebudowałem wszystko od zera i powtórzyłem wszystkie kontrole.

**Na Ciebie czeka:**
- **6 pytań bez wyjaśnień, bo ich klucz się nie broni.** W 4 przypadkach powodem jest błąd w samej książce:
  - pro-26-056: proporcje masy tytanu są zamienione;
  - pro-26-016: książka mówi, że przy polerowaniu ścierniwo jest miększe od materiału, co przeczy materiałoznawstwu;
  - pro-09-052 i pro-09-069: zamienione definicje powierzchni górno- i dolnokątowej.

  Do tego pro-26-060 (książka sama sobie przeczy przy szeregu napięciowym) i pro-05-020 (w trzonie brakuje słowa „wszystkich”). Te 6 pytań zostaje na razie ze starymi wyjaśnieniami.
- **11 słabych kluczy:** wyjaśnienia są napisane pod klucz, ale inna opcja też ma oparcie w książce. Warto, żeby walidator przejrzał te pytania.
- **28 propozycji zmiany treści pytań:** głównie pary opcji, które są lustrzanym odbiciem klucza, i przesadne „najczęściej” w trzonie.
- **Dla walidatora klinicznego:** 23 fakty spoza książki do sprawdzenia przez człowieka i lista kolejnych błędów merytorycznych w Majewskim.

Całość jest opisana w pliku `RAPORT-PROTETYKA-UFO3.md`, tam są wszystkie listy z cytatami. Wsad to `protetyka-ufo3.apply.jsonl`. Oba pliki są w projekcie i w `Prota/wynik-ufo3` na Twoim Macu.

**PIVOT:** czyli wskazany w wyjaśnieniu najsilniejszy dystraktor. Zgadza się z wyborem recenzentów w 64%. Danych o kliknięciach jeszcze nie ma, bo w całej protetyce LDEW jest tylko 20 błędnych odpowiedzi. Gdy kursanci zaczną odpowiadać, pętla danych z fabryki sama go poprawi.

**Następny krok:** wdrożyć U1 przez Cursora, potem zrobić próbne wgranie (`apply-blocks.mjs` w trybie dry-run) na `ufo-staging` i obejrzeć 10 pytań na telefonie. Obie karty agentów zapisałem w projekcie, więc ten sam proces można od razu powtórzyć na kolejnym przedmiocie.

[attachment: KARTA-AGENTA-PRO.md]

[attachment: KARTA-KOREKTORA-PRO.md]

## Human

czyli mamy je wgrane na supabase?

## Assistant

Z mojej strony nic jeszcze nie poszło do bazy. Widzę jednak w projekcie nowy dokument o kontrakcie v3 na prodzie, więc sprawdzam, czy U1 nie wszedł w międzyczasie.

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

**Nie, protetyka nie jest jeszcze w Supabase.** Celowo nic nie wgrałem, bo zapis na produkcję wymaga Twojej decyzji.

## Co się zmieniło

Inny czat wdrożył wczoraj ok. północy kontrakt v3 na prod i na staging (dokument `STAN-UFO3-KONTRAKT-PROD-2026-10-09` w projekcie). Baza przyjmuje już `version: 3`, limit stwierdzeń jest podniesiony do 12, render tekstowy działa. Do tej pory w v3 siedzą tylko 3 pytania testowe z chirurgii.

## Co sprawdziłem przed chwilą

- **Protetyka w bazie:** 0 pytań z nowymi blokami.
- **Prawdziwy walidator produkcji na próbce:** puściłem 5 pytań (najdłuższe i losowe, oba typy) przez `explanation_blocks_valid` i `render_explanation_blocks`. Wszystkie dostały `ok = true` i poprawny render. To był sam odczyt, nic nie zapisałem.

## Co zostało do wgrania

1. **Decyzja:** dajesz zielone światło na zapis 1 033 pytań na prod. Legacy zostaje w `explanation_legacy`, więc rollback jest możliwy.
2. **Sposób wgrania.** Przepychanie 2,5 MB przez czat byłoby wolne i ryzykowne, więc są dwie realne drogi:
   - **Ty lokalnie:** `node scripts/apply-blocks.mjs protetyka-ufo3.apply.jsonl --source writer`, najpierw dry-run, potem `--apply`. Plik leży już w `Prota/wynik-ufo3`.
   - **Ja:** dzielę wsad na ~20 plików SQL wywołujących `apply_explanation_blocks(..., 'writer', true)`, czyli najpierw dry-run, i odpalam je po kolei. Potrzebuję tylko Twojego „wgrywaj”.
3. **Jedna niewiadoma: czy aplikacja (Zod, krok U2) już renderuje v3.** Baza je przyjmie, ale jeśli front ich nie zna, kursant zobaczy tekstowy fallback zamiast ładnych bloków. Najszybszy test: otwórz w apce jedno z 3 testowych pytań v3 (chs-10-014, chs-11-011, chs-11-027) i zobacz, jak wygląda wyjaśnienie.

Wgrywać teraz moją drogą, czy wolisz zrobić to sam skryptem?

## Human

wgrywaj wszystko. ja dałem ze swojej strony cala architekture i UI/UX

## Assistant

Wgrywam. Najpierw sprawdzam, czego dokładnie oczekuje funkcja wsadowa w bazie, żeby nie zgadywać formatu.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

Generator wsadu zablokowała ochrona przed wgraniem na produkcję bez próby. To słuszne: najpierw zrobię dry-run całości, a zapis dopiero wtedy, gdy próba wyjdzie czysta.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

**Do bazy nie poszło jeszcze nic i z tej sesji tego nie dokończę.** Powód jest techniczny, a nie merytoryczny.

## Co się stało

- **Przez czat da się wysłać do bazy tylko tekst, który model przepisze znak po znaku.** Przy 2,8 MB polskiego tekstu oznacza to ok. 1 000 wyjaśnień przepisywanych ręcznie.
- **Zabezpieczenie zatrzymało tę metodę w połowie.** Słusznie: przy takim przepisywaniu pojedyncza literówka albo zgubiona półpauza mogłaby trafić na prod niezauważona.
- **To, co zdążyło przejść, wyszło czysto.** Dry-run na prawdziwym walidatorze produkcji objął 6 paczek, czyli 150 pytań: 150 z 150 przyjętych, 0 odrzuceń. Do tego wcześniejsza próbka 5 pytań. Format i zawartość są zgodne z bazą, problemem jest tylko sposób transportu.

## Jak to wgrać: bajt w bajt, ok. 2 minuty

Plik `protetyka-ufo3.apply.jsonl` leży już na Twoim Macu w `Downloads/Prota/wynik-ufo3/`. W repo `kursnaldek` masz skrypt `apply-blocks.mjs` (z `.env` z kluczem service role), zrobiony dokładnie do tego:

```bash
cd ~/ścieżka/do/kursnaldek
node scripts/apply-blocks.mjs ~/Downloads/Prota/wynik-ufo3/protetyka-ufo3.apply.jsonl --source writer
# dry-run: oczekiwane 1033 × preview, 0 × rejected
node scripts/apply-blocks.mjs ~/Downloads/Prota/wynik-ufo3/protetyka-ufo3.apply.jsonl --source writer --apply
```

Skrypt sam dzieli wsad na paczki po 50, czyli limit funkcji w bazie. Stare wyjaśnienia trigger odłoży do `explanation_legacy`, a każda zmiana zapisze się w `question_edits`.

Jeśli wolisz, wklej to Cursorowi jednym zdaniem: „uruchom apply-blocks.mjs na tym pliku, najpierw dry-run, potem --apply, pokaż raport”.

## Co zrobię, gdy dasz znać „wgrane”

Sprawdzę z bazy, czy wszystkie 1 033 pytania mają v3 i czy bloki w bazie są identyczne z plikiem. Upewnię się też, że 6 wstrzymanych pytań zostało nietkniętych. To czysty odczyt, więc mogę go zrobić od razu.

## Human

Wsad protetyki UFO 3.0 jest na produkcji (`unfcpipxraiyacyzqanh`). Staging nie ma tych pytań ani kontraktu v3, więc tam dry-run nie mógł dać 1033 podglądów.

**Dry-run:** 1033 preview, 0 rejected (21 partii po 50).

**Zapis (`--apply`, source `writer`):** 1033 applied, 0 rejected.

W bazie pytania `pro-NN-NNN` mają teraz 1285 bloków v3. Sześć wstrzymanych zostało bez bloków: `pro-05-020`, `pro-09-052`, `pro-09-069`, `pro-26-016`, `pro-26-056`, `pro-26-060`.

Raport zapisu: `scripts/out/apply-2026-10-08T230754276Z.md`. Cofnięcie: `node scripts/rollback-blocks.mjs --from-report` z tym plikiem.

## Assistant

Zrobione z Twojej strony. Teraz moja niezależna weryfikacja: ściągam z bazy wszystkie bloki protetyki i porównuję je z plikiem pole po polu.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

Sprawdziłem w bazie: **protetyka w UFO 3.0 jest na produkcji i wszystko się zgadza.**

- **Bloki 1 033 pytań są identyczne z plikiem.** Porównałem każde pytanie, różnic jest 0.
- **Stare wyjaśnienia nie zginęły.** Wszystkie 1 033 leżą w `explanation_legacy` i każde jest dokładnie tym tekstem, który wyciągnąłem z bazy przed przepisywaniem. Rollback ma więc z czego odtworzyć stan.
- **Render tekstowy jest poprawny** we wszystkich 1 033 pytaniach i zaczyna się od „**Poprawna odpowiedź:**”, zgodnie z kontraktem.
- **6 wstrzymanych pytań jest nietkniętych:** bez bloków, nadal aktywne, ze starymi wyjaśnieniami.
- **Liczba 1 285, którą widziałeś, się zgadza:** to 1 033 nasze plus 252 pytania CEM z wcześniejszej sesji. Z tych CEM 238 jest aktywnych, a 14 czeka wstrzymanych na Twoją decyzję.

Jedno do sprawdzenia: wszystkie nowe bloki mają status `draft`. Tak ustawia je funkcja wsadowa. Jeśli aplikacja albo panel admina pokazuje tylko statusy `reviewed` lub `published`, kursanci nowych wyjaśnień nie zobaczą. Najszybciej sprawdzisz to, otwierając w apce dowolne pytanie `pro-…`.

Stan zapisałem w projekcie (`STAN-PROTETYKA-UFO3-PROD-2026-10-09.md`). Z kolejnym przedmiotem pójdzie szybciej, bo obie karty agentów i narzędzie do scalania są już gotowe.
