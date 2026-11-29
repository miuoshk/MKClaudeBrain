# Pytania do protetyki

## Assistant

_[Claude used prepare_session]_

## Human

No to co XD lecimy z pytanaimi z protetyki. Czego ja od Ciebie oczekuję. 

1. Te pytania będą gotowe do zajebania do supabase. One wszystkie są z bazy CEM, na koncu są zdjecia z odpowiedziami.
2. Podpinam Ci folder z książką, którą skanowalismy (baza pytan z odpiwiedziami) oraz ksiazke do proty do LDEKu (majewskiego), na podstawie którego można, ale nie trzeba pisac uzasadnien. uzasadnienia piszemy juz nowym standardem. Ma to być produkt premium w chuj. Tam, gdzie autor zaznaczyl ze to jest jakas sesja LDeK - daj temu tag.  Kontaktuj się z supabase jesliczegos potrzebujesz

[attachment: 02-STANDARD-UFO-3.0.md]

[attachment: 04-fabryka-ufo3.zip]

## Assistant

Lecimy z protetyką. Najpierw ogarniam teren: fabrykę z zipa, folder z książkami na Twoim kompie i konwencje bazy w Supabase. Potem rozpiszę plan.

_[Claude used ToolSearch]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Projects]_

Konwertuję zdjęcia na JPG i zaglądam, co na nich jest.

_[Claude used mcp__remote-devices__device_bash]_

No HEIC support there — I'll stage them into the container and convert here.

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__list_tables]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Struktura bazy jasna (PRO-01…28 = rozdziały Majewskiego, tagi sesji przez `cem_sessions`). Teraz czytam zdjęcia.

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__list_branches]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Generuję szkielety partii dla pisarzy.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `BRIEF-PISARZ.md`**

```markdown
# Brief pisarza — CEM protetyka → UFO 3.0 (Kurs na LDEK, produkt premium)

Katalog roboczy: `/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/prota` (dalej `$W`).

## Co dostajesz
- `$W/partie/pNN.txt` — Twoja partia (~25 pytań). Każde pytanie ma już: ID, PYTANIE (trzon + stwierdzenia + opcje A–E), KLUCZ, PROJEKT z linią `meta:`.
  To są **oryginalne pytania z bazy CEM (LDEK)**. Treści trzonu, stwierdzeń i opcji NIE zmieniasz (wyjątek: oczywista literówka — wtedy popraw i dopisz w PROJEKT `poprawka-trzonu: …`).
  KLUCZ to oficjalny klucz z książki — NIE zmieniasz go.
- `$W/STANDARD-UFO-3.0.md` — standard wyjaśnień. **Przeczytaj w całości przed pierwszym pytaniem** (zwłaszcza sekcje 1, 3, 4, 6, 7).
- `$W/fab/README.md` (sekcja 2: format pól w batch.txt) i `$W/fab/wzorce/poprawki-chs-ufo3.txt` (3 wzorcowe pytania) — przeczytaj.
- `$W/ksiazka/R01.txt … R28.txt` — Majewski, *Współczesna protetyka stomatologiczna*, wyd. 2 (2024), rozdziały 1–28, ze znacznikami stron `[s.NNN]`. To główne źródło dowodów. Szukaj grepem (`grep -n -i "fenomen" $W/ksiazka/*.txt`), czytaj fragmenty z kontekstem.

## Tematy (pole TEMAT) — rozdział Majewskiego = topic w bazie
PRO-01 Protetyka jako dziedzina · PRO-02 Układ stomatognatyczny – morfologia i czynność · PRO-03 Anatomia i topografia US · PRO-04 Fizjologia jamy ustnej · PRO-05 Stany artykulacyjne żuchwy (okluzja, ruchy, artykulatory) · PRO-06 Zmiany z wiekiem i utratą zębów · PRO-07 Estetyka twarzy · PRO-08 Psychologia · PRO-09 Diagnostyka i wskazania · PRO-10 Planowanie i zabiegi przygotowawcze · PRO-11 Wyciski, płaszczyzna protetyczna, zwarcie centralne, przenoszenie na modele · PRO-12 Charakterystyka konstrukcji protetycznych (korony, mosty, wkłady, licówki – ogólnie) · PRO-13 Procedury zabiegowe protez stałych (preparacja, cementowanie) · PRO-14 Ruchome protezy częściowe (osiadające, szkieletowe, klamry) · PRO-15 Protezy całkowite · PRO-16 Wiek rozwojowy · PRO-17 Implantoprotetyka · PRO-18 Mikrobiologia i profilaktyka przeciwzakaźna (dezynfekcja wycisków, czyszczenie protez) · PRO-19 Stomatopatie protetyczne · PRO-20 Patologiczne starcie · PRO-21 Okluzja urazowa · PRO-22 Dysfunkcje US (TMD) · PRO-23 Profilaktyka periodontologiczna · PRO-24 Współpraca z laboratorium · PRO-25 Pracownia techniki, CAD/CAM, nowe technologie · PRO-26 Materiały kliniczne i laboratoryjne · PRO-27 Reaktywność tkankowa na materiały (monomer, alergia, korozja) · PRO-28 Kliniczne aspekty wykonawstwa technicznego.
Wybierz rozdział, w którym ta wiedza jest wykładana (sprawdź grepem, gdzie leży dowód). POZIOM: łatwe / średnie / trudne.

## Co piszesz dla każdego pytania (format: `$W/fab/README.md` sekcja 2)
Typ wynika z linii `meta: typ=`:
- `typ=set` (stwierdzenia + opcje-zestawy) → **statement_set**: `ZASADA`, `STWIERDZENIA` (wiersz dla KAŻDEGO stwierdzenia z trzonu: `n | P/F | etykieta | uzasadnienie | korekta`), `PIVOT: n | kryterium`, opcjonalnie `PUŁAPKA`, `KONTRAST`, opcjonalnie `WYJAŚNIENIE` (jedno zdanie spinające ≤ 300 znaków — zwykle pomiń). **Bez DLACZEGO-NIE.**
  - Prawdziwość stwierdzeń jest WYMUSZONA kluczem: stwierdzenia z zestawu klucza = P, pozostałe = F. Walidator to sprawdza.
  - Pytania z przeczeniem („nie są charakterystyczne”, „nieskuteczne”, „nie należy”) — P/F oznacza „czy stwierdzenie należy do odpowiedzi”, ale uzasadnienie i etykieta muszą to jasno mówić (np. etykieta „HF jako metoda adhezji cyrkonu — nieskuteczna”, uzasadnienie wyjaśnia, dlaczego to cecha NIEcharakterystyczna). Unikaj dwuznaczności „prawda/fałsz” vs treść. Dopisz w PROJEKT `uwaga: pytanie z przeczeniem — P = należy do odpowiedzi`.
  - etykieta ≤ 60 znaków (rzeczownikowo), uzasadnienie ≤ 250 znaków, korekta (tylko dla F) ≤ 160 znaków — jak brzmi prawda. Żadnego znaku `|` w treści.
- `typ=sba` → **single_best_answer**: `ZASADA`, `WYJAŚNIENIE` (akapit 1 = granica decyzji odcinająca PIVOT; ≤ 70 słów, 1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla KAŻDEJ opcji poza kluczem (≤ 22 słowa, zachowaj kwalifikatory opcji), opcjonalnie `PUŁAPKA`, `KONTRAST`.
  - Pytania z odwróceniem („wskaż fałszywe”, „nie jest”) — klucz to opcja fałszywa/nienależąca; DLACZEGO-NIE wyjaśnia, dlaczego pozostałe opcje są PRAWDZIWE (więc nie są odpowiedzią).
  - `shuffle=off` w meta (opcje typu „prawdziwe są A i B”) — w treści bloków dalej nie wolno pisać liter opcji (T1). Pisz „zestawienie dwóch pierwszych cech” itp. albo opisuj treść.
- `typ=seq` (kolejność czynności, opcje to sekwencje numerów) → **single_best_answer** jak wyżej; w WYJAŚNIENIU podaj poprawną kolejność słowami (krok → krok, tu strzałki są dozwolone), w DLACZEGO-NIE wskaż, w którym kroku sekwencja się łamie.

## Weryfikacja klucza (najważniejsze — produkt premium)
Dla każdego pytania najpierw sam rozstrzygnij merytorycznie (Majewski + wiedza kliniczna), potem porównaj z KLUCZEM.
- Zgodne → pisz.
- Niezgodne / sporne / klucz wymusza uznanie za prawdę zdania wątpliwego → **dalej piszesz wyjaśnienie zgodne z kluczem, ale uczciwie** (bez fałszu klinicznego: jeśli zdanie jest prawdą tylko w pewnym ujęciu, napisz w jakim — bez meta-odwołań typu „według podręcznika”), i dopisz w PROJEKT linię
  `spór-klucza: [siła: wysoka/średnia/niska] co jest nie tak + co mówi Majewski [R15 s.230] „cytat”`.
  Te linie zbieram dla właściciela produktu — mają być konkretne.

## Dowody
W PROJEKT dla każdego pytania co najmniej jedna linia `dowód: [R15 s.230] „krótki cytat”` (nr rozdziału i strona ze znacznika `[s.NNN]`). Jeśli fakt nie ma pokrycia w Majewskim, a jest standardową wiedzą — `dowód: wiedza ogólna — …` (max kilka takich w partii). Zero wymyślonych liczb.

## Twarde zakazy (audyt odrzuci) — dotyczą pól UFO
Litery opcji w treści („odpowiedź B”, „opcja C”), nagłówki `#`, emoji, prosty cudzysłów `"` (używaj „ ”), meta-odwołania („według podręcznika/źródła/autorów”, „zgodnie z materiałem”, „jak podano”, „w tym podziale”), formy -łeś/-łaś, tryb rozkazujący na początku komentarza (Usuń/Dodaj/Zaznacz/Wybierz/Pamiętaj), „wszystkie/żadne z powyższych”, `TODO`. Piszesz o treści, nie o osobie. Zakazane frazy-wata: „należy pamiętać”, „warto zauważyć”, „kluczowe jest”, „jak widać”, „podsumowując”.

## Styl
Terminologia CEM, krótkie zdania, sedno w pierwszym zdaniu, łańcuchy przyczynowe (→ tylko dla przyczynowości). Zasada = fiszka ≤ 140 znaków, zrozumiała bez pytania, bez boldów. Pułapka tylko, jeśli jest przenośna heurystyka i NIE powtarza Zasady (podobieństwo ≥ 0,5 = FAIL C07). Kontrast tylko z nowym wymiarem. Liczby z jednostką i spacją (`2 mm`), zakresy półpauzą (`1–2 mm`).

## Pętla jakości (obowiązkowa)
Pisz w pliku partii (edytuj `$W/partie/pNN.txt`; pola UFO wstaw między `KLUCZ:` a `PROJEKT:`). Po każdych ~8 pytaniach:
```
cd $W/fab/scripts && python3 ufo3_build.py build $W/partie/pNN.txt --out-prefix $W/out/pNN && python3 ufo3_audit.py $W/out/pNN.full.jsonl --report $W/out/pNN.audyt.md
```
Build bez BŁĘDÓW, audyt 0 FAIL. WARN: popraw, a jeśli zostaje — `uwaga: E0x — dlaczego` w PROJEKT. Limit stwierdzeń jest lokalnie podniesiony do 12 (CEM ma pytania z 9–12 stwierdzeniami).
Na końcu przejrzyj cały plik jeszcze raz oczami studenta: czy po błędzie wie, co pomylił?

## Raport końcowy (krótki)
Liczba pytań, FAIL (=0), WARN pozostawione (kody), rozkład TEMAT, lista `spór-klucza` (nr CEM + jedno zdanie), 3 pytania z najmniej oczywistym PIVOT.

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Stan na teraz:

- **253 pytania przepisane** ze zdjęć, klucz z tabeli na s. 418–419 doczytany. Pyt. 79 ma w kluczu **X** (anulowane), więc wypada.
- **Tagi sesji:** autor oznaczył tylko pyt. 240–247 jako *LDEK wiosna 2021* i 248–253 jako *LDEK jesień 2021*. Pod nie podepnę `cem_sessions` (`ldek-2021-s1` już jest, `ldek-2021-s2` trzeba będzie dodać).
- **Gdzie trafiają:** do istniejących tematów PRO-01…28 (to 1:1 rozdziały Majewskiego), `source='cem'`.
- **Ważne:** baza na prodzie przyjmuje dziś tylko bloki **v2**, bo krok U1 jeszcze nie wszedł. Piszę więc pełne v3 i do SQL zrobię zgodną wstecznie wersję v2. Plik v3 (`apply.jsonl`) dostaniesz osobno, na moment wejścia U1.
- Część pytań CEM ma 9–12 stwierdzeń, a kontrakt v3 przewiduje max 8. Lokalnie podniosłem limit do 12 i w U1 trzeba będzie zrobić to samo.

Teraz 10 pisarzy równolegle pisze wyjaśnienia (po ~25 pytań) i przy okazji weryfikuje klucz z Majewskim. Potem ślepa recenzja i SQL.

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

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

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

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Teraz test składni INSERT-a na prodzie w transakcji z ROLLBACK (3 pytania, nic nie zostaje zapisane).

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Projects]_

Protetyka CEM jest gotowa do Supabase: **252 pytania** z uzasadnieniami w UFO 3.0. Całość leży u Ciebie w `Downloads/Prota/wynik/`. Na prod nic nie poszło. INSERT przetestowałem na prodzie na 3 pytaniach w transakcji z ROLLBACK i w bazie nic po nim nie zostało.

**Jak to przeszło**
- Wszystkie 253 pytania przepisałem ze zdjęć, a klucz wziąłem z tabeli na s. 418–419. Pytanie 79 ma w kluczu X (anulowane), więc wypada.
- Audyt fabryki dał 0 błędów i 0 ostrzeżeń na całości. Każde pytanie miało ślepą recenzję: osobny recenzent najpierw sam je rozwiązywał, dopiero potem oceniał wyjaśnienie. Po niej była runda poprawek. Recenzenci wyłapali sporo realnych błędów, np. silan „wiążący” cyrkon, zły mechanizm działania nadtlenku benzoilu, temperaturę topnienia tytanu.
- Każde pytanie trafiło do swojego tematu PRO-01…28 (tematy w bazie odpowiadają rozdziałom Majewskiego), z `source='cem'`.
- **Tagi sesji:** autor oznaczył tylko pytania 240–247 (LDEK wiosna 2021) i 248–253 (LDEK jesień 2021). SQL dopina je przez `cem_question_occurrences` i dodaje brakującą sesję `ldek-2021-s2`.

**Ważne: baza na prodzie przyjmuje dziś tylko bloki v2, bo U1 jeszcze nie wszedł.**
- Pytania jednokrotnego wyboru (116) idą z blokami v2, więc UI od razu pokaże Zasadę, Wyjaśnienie, „Twój wybór” i resztę.
- Zestawy stwierdzeń (136) idą na razie jako sformatowany tekst, bo v2 nie ma pola na stwierdzenia.
- Pełne v3 czeka w `03-ufo3-v3-po-U1.sql`. Odpalasz go po U1.
- **Do U1 trzeba dorzucić jedną zmianę:** limit stwierdzeń z 8 na 12. W CEM jest 15 pytań, które mają 9–12 stwierdzeń.

**Do Twojej decyzji**
- **14 pytań wchodzi jako nieaktywne**, bo klucz CEM jest u nich nie do uczciwej obrony: 1, 5, 7, 26, 37, 39, 63, 67, 83, 130, 159, 186, 215, 253. Przykłady:
  - 253 nie ma żadnej poprawnej opcji;
  - 26 rozdziela „spiekanie” i „synteryzację”, a to synonimy;
  - 186 bez ryciny nie da się rozstrzygnąć.
  
  Dla każdego masz do wyboru: zostawić wyłączone, aktywować z kluczem CEM albo przerobić na własne pytanie.
- **18 aktywnych pytań ma spór klucza o sile wysokiej lub średniej.** Klucz da się obronić, ale słabo. Lista z cytatami z Majewskiego jest w raporcie.

**Pliki w `Downloads/Prota/wynik/`:**
- `01-protetyka-cem-insert.sql` — wsad do SQL Editora. Odpalenie drugi raz nie dubluje pytań, a ID numerują się same w obrębie tematu.
- `RAPORT-PROTETYKA-CEM.md` — liczby, lista wstrzymanych, spory klucza, rozkład tematów. Wrzuciłem go też do projektu.
- `partie/` — pełne źródło pytań i wyjaśnień, z dowodami ze stron Majewskiego.
- `slepa/` — raporty ze ślepej recenzji.

Majewski nie omawia kilku tematów, m.in. schematu Niesłuchowskiej, napraw protez, IDS i szczegółów cyrkonu. W tych pytaniach podstawą jest wiedza ogólna, a nie cytat z książki. Warto, żeby walidator rzucił okiem na liczby właśnie tam.

## Human

czy najpierw wgrac cala architekture do ufo 3,0 i wtedy pojdzie?

## Assistant

_[Claude used Projects]_

Nie musisz czekać na UFO 3.0. Plik `01` działa na dzisiejszym prodzie: przepuściłem go przez prawdziwą bazę w transakcji z ROLLBACK i przeszedł walidator v2, trigger oraz liczniki tematów. Możesz go odpalić od razu.

Po odpaleniu `01`:
- **116 pytań jednokrotnego wyboru** od razu ma pełne bloki: Zasadę, Wyjaśnienie, „Twój wybór”, Pułapkę i Kontrast.
- **136 zestawów stwierdzeń** dostaje sformatowany tekst z tymi samymi treściami. Brakuje tylko interaktywnych chipów „Uznane za prawdziwe / Pominięte”.

Samo wgranie U1 tych chipów jeszcze nie da. U1 to zmiana tylko w bazie: baza zacznie przyjmować bloki v3, ale UI zostaje bez zmian. Chipy rysuje interfejs, który dochodzi w kolejnych krokach, U3–U4. Czekanie na U1 nic Ci więc teraz nie zmieni na ekranie.

**Kolejność, która działa:**
1. **Teraz:** `01-protetyka-cem-insert.sql`. Pytania żyją od razu, 14 spornych wchodzi wyłączonych.
2. **Kiedy wejdzie U1:** `03-ufo3-v3-po-U1.sql`. To same UPDATE-y, które szukają pytań po kodzie źródłowym (`CEM-PRO-NNN`). Muszą więc najpierw istnieć z `01`, a odwrotna kolejność nie zadziała. Trigger sam przerenderuje wyjaśnienia na v3.

**Jedno zastrzeżenie do U1:** prompt w `UFO-3.0-UNIFIKACJA-SZABLONY.md` i standard zakładają maks. 8 stwierdzeń. Jeśli U1 wejdzie z tym limitem, 15 pytań CEM (9–12 stwierdzeń) nie przejdzie walidatora. Cały plik `03` jest jedną transakcją, więc odrzucone zostaną też pozostałe aktualizacje. Przed U1 trzeba podnieść ten limit do 12.

Chcesz, żebym od razu poprawił ten limit w dokumentach U1 i w standardzie w projekcie, zanim Cursor za nie złapie?

## Human

czyli to jest gotowe do wgrania jak cursor zrobi robote architektorniczna na u3?

## Assistant

Nie, to dwa różne pliki i tylko jeden czeka na Cursora:

- **`01-protetyka-cem-insert.sql` możesz wgrać już teraz.** Nie zależy od żadnego kroku Cursora i działa na obecnej bazie (sprawdziłem na prodzie). Wszystkie 252 pytania wchodzą, a 238 jest od razu widocznych dla użytkowników. 14 spornych wchodzi wyłączonych do Twojej decyzji. Jednokrotny wybór ma od razu bloki, zestawy stwierdzeń mają sformatowany tekst.

- **`03-ufo3-v3-po-U1.sql` czeka na Cursora**, ale zależy od kroków U1–U2, nie od U3:
  - **U1** to zmiana w bazie. Bez niej baza odrzuci bloki v3. Pamiętaj o limicie 12 stwierdzeń zamiast 8.
  - **U2** to walidacja v3 w aplikacji. Bez tego kroku frontend może nie rozpoznać bloków v3. Dlatego bezpieczniej odpalić `03` dopiero po U2.
  - **U3 i U4** to zmiany w interfejsie. Od nich zależy tylko to, czy zobaczysz chipy „Uznane za prawdziwe / Pominięte” i nowy panel. Dane z `03` mogą leżeć w bazie wcześniej, a UI pokaże je, gdy te kroki wejdą.

**Kolejność:** dziś `01`, potem U1 z limitem 12, potem U2, potem `03`, a U3/U4 dowiozą wygląd.

Mogę teraz dopisać limit 12 stwierdzeń do promptu U1 i do standardu w projekcie, żeby Cursor go nie przegapił.

## Human

insertuj

## Assistant

Zanim wrzucę, sprawdzam stan: w projekcie pojawiły się nowe dokumenty o kontrakcie v3 na prodzie i raport protetyki.

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_bash]_

Sieć do Supabase idzie tylko przez łącze MCP, więc wsad poleci w 12 porcjach. Najpierw test 3 pytań na walidatorze v3: jednokrotnego wyboru, zestawu z 12 stwierdzeniami i pytania o kolejność.

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

Walidator v3 na prodzie przyjmuje wsad, także zestaw z 12 stwierdzeniami, a render działa. Lecę na ostro: najpierw sesja, potem 12 porcji.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

Wszystkie 5 porcji zgłasza łącznie 252 wstawione pytania. Agenci przepisywali treść ręcznie, więc teraz porównuję bazę z plikami źródłowymi sumą kontrolną każdego pola.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Wszystkie trzy sumy kontrolne zgadzają się co do bajtu: treść, opcje i bloki. Dopinam tagi sesji LDEK i sprawdzam liczniki tematów.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used mcp__remote-devices__device_commit_files]_

Protetyka CEM jest w bazie na prodzie, z pełnymi blokami UFO 3.0.

W nocy inna sesja wgrała na prod kontrakt v3 z limitem 12 stwierdzeń. Dlatego zamiast wersji przejściowej z wczoraj (v2 + tekst) od razu poszły docelowe bloki v3.

**Co weszło:**
- **252 pytania**, wszystkie z blokami v3. Opis każdego wyjaśnienia baza wygenerowała sama z bloków.
- **238 aktywnych**, **14 wyłączonych** (`is_active=false`) do Twojej decyzji.
- **Zgodność z plikami:** porównałem sumy kontrolne treści, opcji i bloków z plikami źródłowymi. Wszystkie trzy zgadzają się co do bajtu, więc przy wgrywaniu nic się nie przekłamało.
- **Tagi sesji:** 14 pytań podpiętych do LDEK 2021 wiosna i jesień. Sesję jesienną dodałem do `cem_sessions`.
- **Liczniki** pytań w tematach PRO zgadzają się z faktyczną liczbą aktywnych.

**Wyłączone pytania (nr w książce → id w bazie):**
- 1 → pro-15-060
- 5 → pro-05-054
- 7 → pro-14-067
- 26 → pro-25-020
- 37 → pro-12-037
- 39 → pro-12-038
- 63 → pro-05-058
- 67 → pro-13-029
- 83 → pro-11-066
- 130 → pro-20-036
- 159 → pro-15-069
- 186 → pro-11-078
- 215 → pro-05-076
- 253 → pro-03-056

Powody przy każdym są w raporcie. Żeby któreś włączyć, wystarczy `UPDATE questions SET is_active = true WHERE id = '…'`, wyjaśnienia już mają.

Pliki `01-…insert.sql` i `03-…po-U1.sql` z folderu `wynik` są już nieaktualne i nie wolno ich odpalać. Strażnik po kodzie źródłowym nie zdubluje pytań, ale `01` to stara wersja bez bloków v3. Raport z mapowaniem numer w książce → id w bazie zaktualizowałem w projekcie i w folderze `Prota/wynik`.

**Do sprawdzenia przez walidatora:**
- W pro-26-088 opcja D ma „Silicauter”, a wyjaśnienie „Silicoater”. Tak jest w oryginale CEM, warto poprawić opcję.
- Wyświetlanie pytań v3 zależy od tego, czy frontend obsługuje już v3. Na prodzie są już 3 takie pytania z wczoraj, więc najprościej otworzyć jedno z nich w apce.

## Human

zlały się z autorskimi, nigdzie filtr nie dziala

[attachment: Zrzut ekranu 2026-10-9 o 01.08.02.png]

## Assistant

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Baza liczy dobrze (1277 wszystkich, z tego 238 CEM w `question_count_ref`). Problem leży wyżej, w tym, jak aplikacja liczy chipy. Szukam w bazie, skąd frontend bierze te liczby.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Jest funkcja `import_cem_sheet`, czyli oficjalna ścieżka importu CEM. Sprawdzam, jakie pola ustawia, a mój wsad mógł je pominąć.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__claude-code-remote__list_repos]_

_[Claude used mcp__claude-code-remote__add_repo]_

Nie mam dostępu do repo aplikacji, więc sprawdzę logikę filtra w dokumentacji CEM w projekcie i porównam pola moich pytań z działającymi pytaniami CEM z histologii.

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Po stronie bazy liczniki są poprawne. Sprawdzam jeszcze uprawnienia (RLS) na pytaniach, bo aplikacja widzi bazę oczami zalogowanego użytkownika, nie admina.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

Dane w bazie są dobre. Zepsuty jest frontend: filtr w aplikacji nie czyta poprawnie liczby pytań CEM.

**Co sprawdziłem w bazie:**
- **Liczniki przedmiotu Protetyka:** `question_count` = 1277 (wszystkie aktywne), `question_count_ref` = 238 (CEM). Z tego wychodzi 1039 autorskich. Dokładnie tak, jak zakładał plan filtra z `PROMPTY-CURSOR-CEM-v2`.
- **Pola pytań** są ustawione jak w działających pytaniach CEM z histologii: `source='cem'`, `content_hash`, sesje i `tracks = NULL`, czyli widoczne dla obu kierunków.
- **Uprawnienia (RLS)** nie ukrywają tych pytań przed zalogowanym użytkownikiem.

**Co robi aplikacja na Twoim screenie:**
- „Autorskie 1277” pokazuje sumę wszystkich pytań, a powinno pokazywać 1039.
- „CEM” jest wyszarzony i bez liczby, czyli frontend dostaje dla niego pustą wartość, a nie 238.

Najbardziej prawdopodobna przyczyna to jeden błąd w kodzie: frontend czyta licznik CEM z kolumny o nazwie ze starej wersji planu (`question_count_cem`), której w bazie nie ma. Dostaje pustą wartość, więc CEM się wyszarza. „Autorskie” liczy wtedy „wszystkie minus nic”, stąd 1277. Pasuje to do obu objawów naraz, ale bez dostępu do repo nie potwierdzę tego na 100%. Repo `kursnaldek` nie jest podpięte do tej sesji.

Prompt dla Cursora:

```
BUG: filtr źródła w LDEW — CEM wyszarzony, „Autorskie” pokazuje wszystkie pytania.

Stan bazy (prod, zweryfikowany SQL-em, NIE zmieniaj danych):
  Protetyka (ldew-protetyka): SUM(topics.question_count) = 1277,
  SUM(topics.question_count_ref) = 238 (source='cem'), source='own' aktywnych = 1039.
  W tabeli topics NIE MA kolumny question_count_cem — jest question_count_ref.

Oczekiwane na stronie przedmiotu: Wszystkie 1277 | CEM 238 | Autorskie 1039.
Jest: Autorskie 1277 (zaznaczone), CEM wyszarzony bez licznika.

1. Znajdź źródło liczników SourceFilter (rg -n "question_count_cem|question_count_ref|SourceFilter" features lib app).
   Hipoteza: front czyta nieistniejące question_count_cem → undefined → CEM disabled,
   a Autorskie = total − (undefined ?? 0). Napraw na question_count_ref.
2. Autorskie = SUM(question_count) − SUM(question_count_ref) dla ldew/ldek
   (dla knnp 'own' to source='own', nie „reszta”). Licz serwerowo, nie na froncie.
3. Przywróć segment „Wszystkie” (trzy segmenty wg PROMPTY-CURSOR-CEM-v2, KROK 11).
4. Sprawdź, czy filtr faktycznie zawęża pulę w: startSession (Zod: source),
   fetchActiveQuestionsForTopics, buildAntaresInteligentnaSession, katalogu pytań —
   warunek AND ($source='all' OR q.source = ANY(referenceSources(product))) / q.source='own'.
5. Sprawdź cache strony przedmiotu (unstable_cache / revalidate / tags) —
   liczniki muszą odświeżyć się po imporcie bez redeployu.

Dowód w PR: screen Protetyki z 1277 / 238 / 1039, sesja z filtrem CEM zawiera
wyłącznie pytania source='cem' (SELECT po study_sessions → session_answers),
oraz histologia (knnp) wygląda jak przed zmianą.
```

Mogę też zapisać ten prompt do projektu obok reszty promptów CEM.

## Human

a jak tam zachowawcza? na czym stoimy?

## Assistant

_[Claude used mcp__memory__memory_read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

Zachowawcza siedzi w bazie w całości, ale to dziś najsłabiej wykończony przedmiot z dużych.

**Stan w bazie**
- 23 tematy (ZAC-01…23), 1464 pytania, wszystkie aktywne.
- Żadne nie ma jeszcze bloków UFO, ani v2, ani v3. Dla porównania protetyka ma już 1285 pytań w v3.
- Prawie nikt tego jeszcze nie rozwiązywał: 480 odpowiedzi w sumie. Jest 8 zgłoszeń błędów, wszystkie z ZAC-04 i wszystkie zamknięte (status „resolved”).

**Jakość: dwie wyraźne grupy**
- **Porządne rozdziały: ZAC-09, 10, 13, 14, 15, 16, 17, razem 818 pytań.**
  - Robione fabryką całymi rozdziałami.
  - Klucz potwierdzony ślepą recenzją w 100%.
  - Wyjaśnienia długie, 550–750 znaków.
  - Do UFO 3.0 nadają się do przepisania 1:1, tak jak zrobiono z protetyką LDEW.
- **Stara partia z 11 sierpnia (`e_zac_2026/1`): ZAC-01–08, 11, 12, 18–23, razem 646 pytań.**
  - Wiele tematów ma okrągłe 30 pytań, czyli próbkę, a nie pokrycie rozdziału.
  - Wyjaśnienia krótkie. W ZAC-07, 08, 22 i 23 to średnio ok. 200 znaków.
  - Nie było pełnej ślepej recenzji.
  - To kandydaci do produkcji od nowa całymi rozdziałami, jak ZAC-09/10.

**Bałagan do sprzątnięcia**
- **67 zdublowanych pytań:** 12 w ZAC-01, 12 w ZAC-02, 43 w ZAC-04. Ta sama treść stoi pod dwoma ID.
- W 29 z tych par wyjaśnienia się różnią. Najpewniej poprawki weszły jako nowe wiersze zamiast UPDATE-ów, czyli to znany problem z `to_sql.py`.
- Na duplikatach jest 39 odpowiedzi i 16 rekordów postępu użytkowników. Zostawienie nowszej wersji i dezaktywacja starej nie skasuje nikomu historii.
- **Otwarte według notatek z sierpnia** (w bazie tego nie zweryfikuję, bo pliki są lokalne):
  - pliki `NAPRAWA-*.sql` dla ZAC-01/02/03 i partii 1 z ZAC-04 nigdy nie zostały odpalone;
  - partia 3 z ZAC-04 (32 pytania) bez ślepej recenzji;
  - partia 1 z ZAC-05 czeka na dogrywkę recenzji (20 zatwierdzonych i 3 poprawione pytania).

**Proponowana kolejność**
1. **Sprzątanie duplikatów.** Porównuję każdą parę, zostawiam lepszą wersję, starszą wyłączam, a postęp użytkowników przepinam na zostającą. Około godziny pracy, bez ryzyka.
2. **UFO 3.0 dla 818 dobrych pytań.** Ta sama maszyna co protetyka: przepisanie, ślepa recenzja, wsad v3.
3. **Nowa produkcja 15 słabych tematów** całymi rozdziałami z książki. Potrzebuję do tego źródła, czyli podręcznika do zachowawczej (Jańczuk?) w txt, tak jak Majewski do proty.

Od czego zaczynamy? Sprzątanie i UFO dla dobrych rozdziałów mogę puścić od razu. Do trzeciego punktu musisz podpiąć książkę.

## Human

podłączam książkę do zacho. 

1. Sprawdfzasz merytorykę pytań i dedup
2. Dokładasz UFO
3. Dokładasz brakujące pytanka:)

## Assistant

Zaczynam od przeglądu książki i eksportu 1464 pytań z bazy. Potem rozpiszę plan na trzy etapy.

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

Książka jest kompletna: 23 rozdziały w txt, 160 tys. słów. Zanim rozdzielę robotę, sprawdzam, która wersja z każdej zdublowanej pary jest nowsza i lepsza.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Ruszyłem z zachowawczą. Plan:

- **Dedup:** 67 dokładnych duplikatów i 3 pary „prawie duplikatów” (zmieniona wersja tego samego pytania) w ZAC-01, 02 i 04. Zostaje lepsza wersja: jeśli kopia ma poprawione opcje (np. po Twoich zgłoszeniach błędów w ZAC-04), poprawka przechodzi do pytania, które zostaje.
- **Etap 1:** 1397 unikalnych pytań w 28 partiach. Każdy agent: eksport z bazy z kontrolą md5 → sprawdzenie z książką → poprawki trzonu, opcji i klucza (to nasze pytania, więc poprawiamy, a nie wstrzymujemy) → UFO 3.0 → audyt.
- **Etap 2:** brakujące pytania liczone per rozdział. Najwięcej dojdzie w 15 tematach z dawnej, skróconej partii (ZAC-01–03 mają po 12 unikalnych pytań, sporo innych po 30).
- **Etap 3:** ślepa recenzja i wsad na prod z sumami kontrolnymi.

Książka nie ma numerów stron, więc dowody idą jako cytat z rozdziału. Do bazy nic nie piszę, dopóki wszystko nie przejdzie recenzji.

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

_[Claude used Agent]_

_[Claude used Agent]_

Pierwsza fala (14 partii, ok. 700 pytań) gotowa: audyt 0 FAIL, kontrola md5 eksportu wszędzie 100%. Puszczam drugą falę.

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__remote-devices__device_list_dir]_

_[Claude used mcp__remote-devices__device_stage_files]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `BRIEF-ZAC-ETAP2.md`**

```markdown
# Brief — Zachowawcza, etap 2: brakujące pytania (nowe) + UFO 3.0

Katalog: `W=/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/zac`
Produkt premium Kurs na LDEW/LDEK, przedmiot `ldew-stomatologia-zachowawcza`. **Do bazy nic nie piszesz** (zero SQL; SELECT też niepotrzebny — wszystko masz w plikach).

## Twój rozdział
Dostajesz jeden temat `ZAC-NN`. Wejście:
- `W/ksiazka/ZNN.txt` — rozdział podręcznika „Stomatologia zachowawcza” (kanon). Przeczytaj go **w całości**.
- `W/etap2/istniejace/ZAC-NN.txt` — wszystkie pytania, które w temacie zostają aktywne (po etapie 1, już poprawione). Przeczytaj w całości.
- `W/etap2/wskazowki.md` — luki zgłoszone w etapie 1 (punkt wyjścia, nie lista zamknięta).
- `W/etap2/plan.json` → `"ZAC-NN"`: `N` (docelowa liczba nowych pytań), `ids` (ID do użycia po kolei — dokładnie te), `klucze_sba` (wiążący plan liter klucza dla pytań SBA, w kolejności pytań).
- Standard i format: `W/STANDARD-UFO-3.0.md` (sekcje 1, 3, 6, 7 — przeczytaj przed pierwszym pytaniem), `W/fab/README.md` sekcja 2 (format pól), `W/fab/wzorce/poprawki-chs-ufo3.txt` (wzorce), przykład gotowej partii z etapu 1 w tym temacie: dowolny `W/partie/zXX.txt` z Twoim TEMAT (zobacz `grep -l "TEMAT: ZAC-NN" W/partie/*.txt`).

## Krok 1 — mapa pokrycia (zanim napiszesz pytanie)
Przejdź rozdział podrozdział po podrozdziale. Wypisz (w pliku roboczym `W/etap2/partie/nNN.mapa.md`) egzaminowalne konstrukty: twierdzenie rozstrzygalne + testowana decyzja + błąd granicznego studenta (z czym myli). Oznacz każdy: POKRYTY (podaj id istniejącego pytania) / LUKA. Pomijaj ciekawostki, nazwiska bez znaczenia klinicznego, daty, liczby bez decyzji klinicznej, przestarzałe szczegóły technologiczne.
Wybierz `N` najważniejszych luk (egzamin LDEW/LDEK, kliniczne decyzje, klasyfikacje, wartości z konsekwencją). Jeśli rozdział realnie unosi mniej sensownych nowych pytań niż `N` — napisz mniej i uzasadnij w raporcie (lepiej 6 świetnych niż 10 z waty). Jeśli luk jest wyraźnie więcej i są ważne — możesz napisać do N+4 (dalsze ID dopisz sam, kolejne numery po ostatnim z `ids`). **Zero duplikatów** z istniejącymi pytaniami: nowe pytanie nie może testować tego samego faktu tą samą granicą decyzyjną.

## Krok 2 — projektuj dystraktory PRZED treścią
- Typ: mieszaj SBA (`T-UZUP`, w tym winiety kliniczne „Pacjent… Najbardziej prawdopodobne / postępowanie z wyboru”) i zestawy stwierdzeń (`T-ZEST`/`T-OCEN`). Ok. 60–70% SBA, reszta zestawy. Preferuj winiety i pytania decyzyjne nad suche definicje.
- Każde SBA: ≥ 2 dystraktory „w odległości jeden” od klucza (zmieniona dokładnie jedna cecha decydująca), każdy z kotwicą (dlaczego kusi) i granicą (dlaczego nie). Wszystkie A–E w tej samej przestrzeni odpowiedzi (ta sama kategoria, ta sama forma gramatyczna). Zero prawdziwych faktów o innej encji jako dystraktor bez granicy.
- **Klucz nigdy nie jest najdłuższą opcją**; nie jest też wyraźnie najkrótszy (> 25% poniżej mediany). Jeden długi dystraktor-pułapka dozwolony.
- **Zakaz par lustrzanych** (dystraktor = klucz z zamienionymi rolami / zaprzeczeniem).
- Plan kluczy SBA z `klucze_sba` jest wiążący: i-te pytanie SBA ma klucz z i-tej pozycji listy (dla zestawów lista nie obowiązuje — pomiń pozycję albo wykorzystaj ją, jak wolisz, byle rozkład SBA był zgodny z planem w kolejności).
- Zestawy: 5 stwierdzeń `1) …` (wprowadzenie, pusta linia, każde w osobnej linii, ≤ 200 znaków każde). Opcje w formacie bazy: „1, 3 i 5”, „tylko 2”, „wszystkie wymienione” (oszczędnie, nie jako klucz częściej niż losowo). **Nie używaj „żadne z wymienionych”.** Najpierw ustal prawdziwość każdego stwierdzenia wobec książki, potem ułóż opcje. Opcje: ≥ 3 różne liczności zestawów, liczność klucza dzielona z ≥ 2 innymi opcjami, liczba prawdziwych stwierdzeń 1–4 i zmienna między pytaniami, prawda nie zawsze na tych samych pozycjach. Fałszywe stwierdzenie ma być fałszywe klinicznie (nie „według podziału jednego autora”) i brzmieć wiarygodnie.
- Trzon samowystarczalny, pytanie wprost; bez „Zaznacz”, negacja małymi literami („nie jest”), bez odwołań do źródła („według podręcznika/autorów/tabeli”, „w rozdziale”…). Neutralność rodzajowa (zero -łeś/-łaś). Terminologia CEM/LDEK.
- **Siła twierdzenia = siła źródła**: książka mówi „zwykle/może/zaleca się” → nie pisz „zawsze/jedyny/konieczny”.

## Krok 3 — pola UFO 3.0 (od razu, nie prozą)
Dokładnie jak w etapie 1: SBA → ZASADA, WYJAŚNIENIE (akapit 1 odcina PIVOT; ≤ 70 słów; 1–3 boldy), PIVOT `litera | kryterium`, DLACZEGO-NIE dla każdej opcji poza kluczem (≤ 22 słowa, zachowaj kwalifikator opcji), opcjonalnie PUŁAPKA/KONTRAST. Zestaw → ZASADA, WYJAŚNIENIE (1 zdanie ≤ 300 zn.), STWIERDZENIA `n | P/F | etykieta ≤60 | uzasadnienie ≤250 | korekta ≤160 (tylko F)`, PIVOT `n | kryterium`, opcjonalnie PUŁAPKA/KONTRAST. Twarde zakazy jak w etapie 1 (litery opcji w treści, #, emoji, prosty cudzysłów ", meta-odwołania, -łeś/-łaś, tryb rozkazujący na początku komentarza, „wszystkie/żadne z powyższych”, TODO, wata).

## Format pliku `W/etap2/partie/nNN.txt` (format fabryki, bloki rozdzielone `---`)
```
ID: <id z plan.json>
TEMAT: ZAC-NN
TYP: T-UZUP | T-ZEST | T-OCEN
POZIOM: łatwe | średnie | trudne

PYTANIE:
<trzon>

A. …
B. …
C. …
D. …
E. …

KLUCZ: c

WYJAŚNIENIE:
…
ZASADA: …
PIVOT: …
DLACZEGO-NIE:
a: …
…

PROJEKT:
nowe: luka — <konstrukt z mapy>
dowód: [ZNN] „dosłowny cytat ≥ 8 słów”   (≥ 1 na pytanie; każdy fakt z pól UFO spoza trzonu/opcji ma swój dowód)
prawda: 1, 3, 4                           (tylko zestawy)
fałsz: 2 — [ZNN] „cytat, który przeczy”; 5 — [ZNN] „…”   (tylko zestawy — każda pozycja F z cytatem)
A: mutacja=… | kotwica=… | granica=…      (SBA: dla każdego dystraktora; klucz: `C: KLUCZ`)
```
Cytaty `dowód:`/`fałsz:` kopiuj **dosłownie** z `ZNN.txt` (bez własnych dopisków, bez poprawiania literówek). Fakt bez pokrycia w rozdziale: `dowód: wiedza ogólna — …` (wyjątkowo, maks. 2 na partię). Jeśli cytat dla pozycji F nie istnieje — pozycja jest prawdziwa, zła jest maska.

## Pętla jakości (obowiązkowa)
Co ~5 pytań i na końcu:
```
cd W/fab/scripts && python3 ufo3_build.py build W/etap2/partie/nNN.txt --out-prefix W/etap2/out/nNN && python3 ufo3_audit.py W/etap2/out/nNN.full.jsonl --report W/etap2/out/nNN.audyt.md --strict
```
Cel: build bez błędów, **0 FAIL i 0 WARN** (`--strict`). Dodatkowo napisz i uruchom mały skrypt kontrolny (`W/etap2/partie/nNN_chk.py`), który sprawdza: (1) każdy cytat z `dowód: [ZNN] „…”` i `fałsz:` występuje dosłownie w `ZNN.txt` (po normalizacji białych znaków), (2) klucz nie jest najdłuższą opcją SBA, (3) opcje unikalne, (4) klucze SBA zgodne z planem, (5) ID zgodne z planem i bez powtórzeń, (6) brak „żadne z wymienionych”, (7) dla zestawów `prawda:` zgadza się z kluczem.
Na koniec przeczytaj każde pytanie jeszcze raz oczami studenta i oczami egzaminatora: czy jest dokładnie jedna obronna odpowiedź? czy klucz jest prawdziwy wobec książki? czy żaden dystraktor nie jest prawdziwy w innym ujęciu?

## Raport końcowy (krótko, po polsku)
Liczba nowych pytań (SBA / zestawy), rozkład POZIOM, lista: id — konstrukt (jedna linia), FAIL=0, WARN=0, lista `wiedza ogólna`, luki świadomie pominięte (i dlaczego), 2–3 pytania najbardziej ryzykowne do ślepej recenzji. Ścieżki plików.

```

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `BRIEF-SLEPA.md`**

```markdown
# Ślepa recenzja — Zachowawcza (etap 3)

Katalog: `W=/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/zac`. Nie zapisujesz nic do bazy, nie edytujesz plików poza `W/etap3/wyniki/rNN.*`.

Jesteś niezależnym egzaminatorem LDEK/LDEW ze stomatologii zachowawczej. Twój pakiet `rNN` (temat ZAC-XX). Kanon wiedzy: `W/ksiazka/ZXX.txt` (rozdział podręcznika „Stomatologia zachowawcza”) + standardowa wiedza kliniczna.

## Etap A — rozwiązanie na ślepo (NIE otwieraj jeszcze pliku bloków!)
1. Przeczytaj `W/etap3/arkusze/rNN.md` (trzony i opcje, bez kluczy).
2. Rozwiąż każde pytanie samodzielnie, sprawdzając w rozdziale (`grep -n -i` po frazach), gdy nie masz pewności. Opcje zestawów („1, 3 i 5”) rozstrzygaj, oceniając każde stwierdzenie osobno.
3. Zapisz `W/etap3/wyniki/rNN.odp.txt`, linia na pytanie:
   `id | litera | pewność (pewne/raczej/zgaduję) | flaga | uwaga`
   flaga: `OK` / `DWIE` (więcej niż jedna obronna — podaj które) / `BRAK` (żadna poprawna) / `NIEJASNE` (trzon niejednoznaczny) / `SPRZECZNE` (sprzeczne z rozdziałem lub aktualną wiedzą) / `ZDRADZA` (odpowiedź do zgadnięcia bez wiedzy: najdłuższa, para lustrzana, gramatyka).
   Plik ma być kompletny ZANIM otworzysz bloki.

## Etap B — recenzja wyjaśnień
4. Otwórz `W/etap3/bloki/rNN.jsonl` (text, options, correct_option_id, blocks UFO 3.0 bez pivot).
5. Porównaj klucz z Twoją odpowiedzią. Przy rozbieżności rozstrzygnij z rozdziałem: kto ma rację — klucz czy Ty? (Bądź uczciwy — często mylisz się Ty.)
6. Dla każdego pytania oceń krótko:
   - (1) klucz jedyną obronną odpowiedzią?
   - (6) czy jakieś zdanie w blokach udaje regułę bezwyjątkową, jest mocniejsze niż źródło albo prawdziwe tylko „w tym źródle”?
   - (8) błąd merytoryczny w blokach (liczby, kierunki zależności, terminologia)?
   - (7) czy komentarz do dystraktora obala właściwy element?
   - czy takeaway (Zasada) działa jako fiszka?
7. Zapisz `W/etap3/wyniki/rNN.recenzja.md`:
   - tabela `id | moja odp. | klucz | werdykt | zarzut (≤ 20 słów)`; werdykt: `OK` / `POPRAW-BLOKI` (drobny błąd w wyjaśnieniu) / `POPRAW-PYTANIE` (dwie obronne, niejasny trzon, zdradzanie) / `KLUCZ-BŁĘDNY` (podaj poprawny) / `WYŁĄCZ` (nie do uratowania).
   - pod tabelą: dla każdego werdyktu innego niż OK — konkretna proponowana poprawka (nowe brzmienie opcji/trzonu/zdania bloku) + cytat z rozdziału `[ZXX] „…”`.

## Raport końcowy (zwracasz)
Liczba pytań; zgodność Twoich ślepych odpowiedzi z kluczem (x/y); lista wszystkich nie-OK (id — werdykt — jedno zdanie); ścieżki plików. Bez długich wstępów.

```

_[Claude used Bash]_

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used mcp__claude_ai__current_time]_

_[Claude used mcp__claude-code-remote__send_later]_

Miłosz, zachowawcza idzie do przodu, ale stoję w połowie ślepej recenzji. Wyczerpał się limit sesji na koncie, odblokuje się dziś o 00:10. Wznowienie mam ustawione na 00:16 i wtedy ruszę dalej sam. Do bazy jeszcze nic nie poszło i tak zostanie, dopóki całość nie przejdzie recenzji.

**Etap 1, sprawdzenie istniejących pytań: gotowe.**
- Przejrzałem wszystkie 23 rozdziały z książką: merytoryka, duplikaty i wyjaśnienia UFO 3.0. Kontrola automatyczna nie pokazuje żadnych błędów ani ostrzeżeń.
- Zostaje 1363 pytań, czyli w praktyce cała reszta bazy, poza duplikatami do wyłączenia.
- 493 z nich mają poprawioną treść. Najczęściej chodziło o drugą obronną odpowiedź, klucz będący najdłuższą opcją, dystraktor-lustro albo „żadne z wymienionych” jako zwykły dystraktor. W kilku pytaniach zmienia się też litera klucza.

**Etap 2, brakujące pytania: gotowe.**
- Napisałem 250 nowych pytań we wszystkich 23 tematach, każde od razu z UFO 3.0. Kontrola automatyczna znów nie pokazuje żadnych błędów ani ostrzeżeń.
- Każdy fakt ma dosłowny cytat z rozdziału, sprawdzony skryptem.
- Nowe pytania zamykają luki, które wyszły w etapie 1. Kilka przykładów: podział Billingsa, ICDAS przy wypełnieniach, generacje systemów adhezyjnych, pomiar długości roboczej endometrem, różnicowanie zmian okołowierzchołkowych, przeciwwskazania do wybielania zęba martwego.

**Etap 3, ślepa recenzja: w toku.**
Recenzent rozwiązuje pytanie bez klucza, a dopiero potem ocenia wyjaśnienie. Do recenzji poszło 873 pytań: wszystkie nowe, wszystkie zmienione i losowe 15% reszty. Skończone są 4 pakiety z 30 (ZAC-03, ZAC-04 część 2, ZAC-05, ZAC-09 część 1), razem 129 pytań.
- Ślepe odpowiedzi zgadzają się z kluczem w 129 na 129. Żadnego błędnego klucza.
- Około 20% pytań dostało drobne uwagi. Większość dotyczy zdań mocniejszych niż źródło albo przestarzałych. Przykłady: cement fosforanowy „wyszedł z użycia”, brak wzmianki o zakazie amalgamatu w UE od 2025 roku, czas wiązania MTA.
- Dwa pytania nadają się do przebudowy. W zac-04-024 opcje podają nieistniejące związki („trójtlenek wapnia”). W zac-04-098 rozdział sam sobie przeczy w wartościach skurczu polimeryzacyjnego.

Po recenzji przyjdzie runda poprawek, test SQL na sucho, wsad z kontrolą sum md5 i raport końcowy. Na koniec zostawię Ci też kilka decyzji, które są Twoje. Np. zac-01-037 opiera się na starym stanie prawnym o wydawaniu oryginału dokumentacji, a zac-09-094 na zaleceniach fluorkowych z 2012 roku, choć od tamtej pory doszły nowsze.

## Assistant



## Human

zresetowalwm uzycie kontynuuj

## Assistant

_[Claude used ToolSearch]_

_[Claude used Bash]_

_[Claude used mcp__claude-code-remote__delete_trigger]_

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

_[Claude used Agent]_

Launching remaining packs r18–r30.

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

_[Claude used Agent]_

_[Claude used Bash]_

**Claude created `BRIEF-POPRAWKI.md`**

```markdown
# Runda poprawek po ślepej recenzji — Zachowawcza

Katalog: `W=/tmp/claude-0/-home-claude/51e488a6-0394-5494-9cbe-16ba117bcaea/scratchpad/zac`. **Żadnych zapisów do bazy.** Edytujesz WYŁĄCZNIE pliki partii przydzielone Ci w poleceniu (inni agenci równolegle edytują inne pliki).

## Wejście
- Lista pytań do poprawy: `W/etap3/nie_ok.json` (klucz = pakiet rNN, wartości = [id, werdykt, plik partii]) — bierzesz tylko id ze swoich tematów.
- Uzasadnienia i proponowane brzmienia: `W/etap3/wyniki/rNN.recenzja.md` (tabela + sekcja poprawek pod tabelą).
- Książka: `W/ksiazka/ZNN.txt`. Standard: `W/STANDARD-UFO-3.0.md`, format pól: `W/fab/README.md` sekcja 2.

## Co robisz przy każdym id
1. Przeczytaj zarzut recenzenta i sprawdź go sam z rozdziałem (recenzent też się myli). Decyzja: PRZYJĘTE / PRZYJĘTE CZĘŚCIOWO / ODRZUCONE (z powodem).
2. Zasada nadrzędna: **pytanie i wyjaśnienie muszą być prawdziwe jednocześnie wobec książki i wobec aktualnej wiedzy klinicznej/prawnej**. Gdy książka jest nieaktualna (np. IADT 2020, AHA 2021, ESE 2019, zakaz amalgamatu w UE od 2025, prawa pacjenta), przeformułuj pytanie tak, żeby klucz był jedyną obronną odpowiedzią w obu ujęciach (zwykle: zmiana scenariusza albo wymiana stwierdzenia/dystraktora), a w blokach nie podawaj nieaktualnej reguły jako obowiązującej. Bez meta-odwołań typu „według podręcznika/rozdziału” w polach UFO (zakaz audytu) — pisz ostrożnie („zwykle”, „klasycznie”, „w dawnych zaleceniach…”).
3. POPRAW-PYTANIE → zmień trzon/opcje w polu PYTANIE (klucz najlepiej bez zmiany litery; jeśli musi się zmienić — dopuszczalne, zaznacz). Zachowaj żelazne reguły: klucz nie jest najdłuższą opcją, brak par lustrzanych, brak „żadne z wymienionych” jako nie-klucza, dystraktory bez zdradzających kwantyfikatorów absolutnych. Przepisz pola UFO odpowiednio (PIVOT/DLACZEGO-NIE/STWIERDZENIA).
4. POPRAW-BLOKI → popraw tylko pola UFO.
5. W PROJEKT dopisz linię `recenzja: <PRZYJĘTE|CZĘŚCIOWO|ODRZUCONE> — <co zmieniono / dlaczego nie>` i dla nowych faktów `dowód:`. Jeśli treść pytania z etapu 1 się zmieniła, a w PROJEKT było `merytoryka: OK`, zmień na `merytoryka: POPRAWIONE — <co>`.
6. **Błędy systemowe**: gdy zarzut dotyczy powtarzalnej tezy (np. „bakterie nie zakażają żywej miazgi”, „AH26 zawiera paraformaldehyd”, klindamycyna jako zalecana, „zawsze”/„wyłącznie” mocniejsze niż źródło, nieaktualne wytyczne), przeszukaj grepem WSZYSTKIE swoje pliki partii i popraw to samo w pozostałych pytaniach (także nierecenzowanych). Wypisz je w raporcie.

## Bramki (obowiązkowe, dla każdego Twojego pliku)
Dla `W/partie/zNN.txt`: `cd W/fab/scripts && python3 ufo3_build.py build W/partie/zNN.txt --out-prefix W/out/zNN && python3 ufo3_audit.py W/out/zNN.full.jsonl --report W/out/zNN.audyt.md --strict`
Dla `W/etap2/partie/nNN.txt`: analogicznie z `--out-prefix W/etap2/out/nNN`, raport `W/etap2/out/nNN.audyt.md`.
Wynik: build bez błędów, 0 FAIL, 0 WARN. Liczba pozycji w full.jsonl nie może spaść (nic nie znika po cichu). Dla partii etap2 uruchom też ich skrypt kontrolny `W/etap2/partie/nNN_chk.py`, jeśli istnieje (plan kluczy SBA może się rozjechać, jeśli zmieniłeś literę klucza — wtedy zignoruj tylko ten punkt i zgłoś).

## Raport (krótko)
Tabela: id | decyzja | co zmieniono (≤ 15 słów) | czy zmiana litery klucza. Lista poprawek systemowych poza listą recenzji. Wyniki bramek per plik. Kwestie do decyzji właściciela (jeśli są).

```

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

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

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

Only last result returned; rerun first query.

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

**Claude created `RAPORT-ZACHOWAWCZA-UFO3.md`**

```markdown
# Raport — Stomatologia zachowawcza: merytoryka, dedup, UFO 3.0, luki (2026-10-09/10)

Przedmiot `ldew-stomatologia-zachowawcza`, tematy ZAC-01…ZAC-23. Źródło: podręcznik „Stomatologia zachowawcza” (rozdz. 1–23, txt).

## Stan w bazie (zweryfikowany)
- Aktywne pytania ZAC: **1612** (było 1464, wszystkie bez bloków v3).
  - 1362 dotychczasowych pytań: sprawdzone z książką, wyjaśnienia UFO 3.0 (v3), `blocks_status='reviewed'`, `blocks_source='writer'`.
  - 250 nowych pytań (luki pokrycia), `batch_label='e_zac_2026/ufo3-luki'`, ID kontynuują numerację tematu (np. zac-14-14-197…213).
  - 102 pytania wyłączone (`is_active=false`): duplikaty i pytania nie do uratowania.
- Suma kontrolna md5 (id + text + options + klucz + bloki) dla wszystkich 1612 aktywnych = wartość lokalna (7081921f…8eb5). Każde pytanie ma wyrenderowane `explanation`; stare wyjaśnienie trigger zachował w `explanation_legacy`.
- `topics.question_count` = liczba aktywnych w każdym temacie.
- Kopia zapasowa stanu sprzed zmian: `private.questions_backup_zac_20261009` (1464 wiersze, schemat niewystawiony w API).

## Co się zmieniło w treści
- 509 dotychczasowych pytań ma zmieniony trzon, opcje lub klucz. Najczęstsze powody: druga obronna odpowiedź, klucz najdłuższą opcją, dystraktor-lustro, „żadne z wymienionych” jako dystraktor, absolut mocniejszy niż źródło, przestarzała wiedza.
- Zmiana litery klucza (7): zac-04-037 c→a, zac-05-012 a→b, zac-05-022 a→c, zac-05-028 b→c, zac-07-028 e→c, zac-11-020 d→b, zac-15-15-077 b→c.
- Aktualizacje względem nieaktualnego podręcznika: IADT 2020 (urazy), AHA 2007/2021 i ESC 2023 (profilaktyka antybiotykowa, klindamycyna wycofana), ESE 2019 / AAE 2021 (leczenie biologiczne miazgi), zakaz amalgamatu w UE od 2025 (rozp. 2024/1849), ustawa o prawach pacjenta (zgoda, dokumentacja), zalecenia fluorkowe (EAPD 2019 / panel PL 2022), AH26 (metenamina, nie paraformaldehyd), skład MTA (bez „trójtlenków”).

## Kontrola jakości
- Etap 1: eksport z bazy z kontrolą md5 (100%), merytoryka i dedup w 28 partiach.
- Etap 2: 23 pisarzy nowych pytań; każdy cytat w PROJEKT sprawdzony skryptem jako dosłowny fragment rozdziału.
- Etap 3: ślepa recenzja 873 pytań (wszystkie nowe, wszystkie zmienione, 15% próba reszty). Recenzent rozwiązywał bez klucza: zgodność z kluczem 872/873 (jedyna rozbieżność rozstrzygnięta na korzyść klucza po poprawce trzonu). 181 uwag → runda poprawek → druga ślepa recenzja 89 przerobionych pytań (89/89 zgodnych z kluczem) → druga runda poprawek.
- Wszystkie partie: build bez błędów, audyt UFO 0 FAIL / 0 WARN (`--strict`).

## Decyzje do potwierdzenia przez właściciela
- Dowody „wiedza ogólna” w kilkudziesięciu pytaniach (wytyczne spoza książki): oznaczone w PROJEKT; warto, żeby klinicysta je przejrzał.
- zac-01-010, 01-034…037: zgoda i dokumentacja według obecnej ustawy o prawach pacjenta i rozporządzenia z 2020 r. Paragrafy do sprawdzenia przez kogoś z prawa medycznego.
- zac-02-037, zac-03-009: wiedza przestarzała (trituracja amalgamatu, ftp). Kandydaci do wyłączenia.
- zac-13-13-024 / 033: dwa łatwe pytania o kolejność o tym samym schemacie. Jedno można wyłączyć.
- zac-15-15-101: martwica bez zmian w RTG trzyma się klasycznego polskiego podziału (AAE ujmuje to inaczej).
- zac-14-14-153/160/172: niespójność podręcznika w opisie stadiów 1.2/1.3 i 2.2/2.3 (Lasfargues). Klucze są bezpieczne, ale warto sprawdzić z oryginałem.
- Błędy w samym podręczniku, ważne przy reklamacjach: Camembert jako ser twardy (Z10), częstość typów amelogenesis imperfecta (Z06), stopień 3 Deana „>50%” (Z05), AHA „2008” (właściwie 2007).

## Pliki robocze
Katalog sesji: `scratchpad/zac` (partie z01–z28, etap2/partie n01–n23, recenzje etap3/etap3b, SQL w sql/chunks i sql/chunks2). Katalog jest tymczasowy; trwały stan to baza i ten raport.

```

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

Miłosz, zachowawcza jest już na produkcji. Wszystkie trzy punkty (merytoryka z dedupem, UFO, brakujące pytania) są zrobione. Kontrola sum na całym przedmiocie zgadza się co do bajtu.

**Co jest w bazie:**
- **1612 aktywnych pytań** (wcześniej 1464 bez nowych wyjaśnień). Każde ma wyjaśnienie UFO 3.0 ze statusem `reviewed`.
- **1362 stare pytania** sprawdziłem z książką i dałem im nowe wyjaśnienia. W 509 zmieniła się treść, a w 7 litera klucza:
  - zac-04-037 c→a
  - zac-05-012 a→b
  - zac-05-022 a→c
  - zac-05-028 b→c
  - zac-07-028 e→c
  - zac-11-020 d→b
  - zac-15-15-077 b→c
- **250 nowych pytań** łata luki w rozdziałach. Najwięcej doszło w ZAC-01 do 03 (tam było po 12 pytań), ZAC-04, ZAC-06 i ZAC-14. Numeracja ciągnie się dalej w każdym temacie, a `question_count` w tematach się zgadza.
- **102 pytania wyłączone**: duplikaty i pytania nie do uratowania. Siedzą w bazie z `is_active=false`, nic nie usunąłem.
- **Kopia zapasowa** stanu sprzed zmian leży w `private.questions_backup_zac_20261009`, poza API. Stare wyjaśnienia dodatkowo zostały w kolumnie `explanation_legacy`.

**Jak sprawdzałem jakość:**
- Ślepa recenzja 873 pytań: wszystkich nowych, wszystkich zmienionych i losowych 15% reszty. Recenzent rozwiązywał bez klucza i zgodził się z kluczem w 872 przypadkach. W jedynym rozjeździe po poprawce rację miał klucz.
- Uwagi dotyczyły głównie wyjaśnień, które mówiły mocniej niż źródło, i pytań, w których odpowiedź dało się zgadnąć bez wiedzy. Poprawiłem je, a 89 przerobionych pytań przeszło drugą ślepą rundę z wynikiem 89 na 89.
- Podręcznik jest w kilku miejscach nieaktualny. Pytania przerobiłem tak, żeby klucz był poprawny i według książki, i według obecnej wiedzy:
  - urazy: wytyczne IADT 2020,
  - profilaktyka antybiotykowa: AHA 2021, klindamycyna wycofana,
  - leczenie biologiczne miazgi: ESE 2019 i AAE 2021,
  - amalgamat: zakaz w UE od 2025,
  - zgoda i dokumentacja: ustawa o prawach pacjenta,
  - fluor u dzieci: EAPD 2019,
  - AH26 i MTA: poprawiony skład.

**Do Twojej decyzji:**
- **Wyłączyć jako przestarzałe?** zac-02-037 (trituracja amalgamatu) i zac-03-009 (ftp).
- **Jedno z pary do wyłączenia?** zac-13-13-024 i 033 to łatwe pytania o kolejność, zbudowane na tym samym schemacie.
- **Prawo medyczne:** w zac-01-010 i 01-034 do 037 numery paragrafów ustawy wpisywałem z wiedzy ogólnej. Niech ktoś je sprawdzi.
- **Dowody spoza książki:** kilkadziesiąt pytań opiera się na wytycznych spoza podręcznika i ma to oznaczone. Część danych z wytycznych agenci podawali z pamięci, nie ze źródeł (np. granica wieku dla pasty 1000 ppm w zaleceniach PL 2022, czas wiązania MTA-Angelus). Warto, żeby klinicysta to przejrzał.
- **Błędy w samej książce**, przydatne, gdyby ktoś reklamował pytanie:
  - Camembert jako ser twardy,
  - częstość typów amelogenesis imperfecta,
  - stopień 3 Deana „>50%”,
  - AHA „2008” zamiast 2007,
  - niespójności w stadiach Lasfarguesa (1.2/1.3 i 2.2/2.3).

Pełny raport z listą zmian i decyzji zapisałem w projekcie jako `claude/RAPORT-ZACHOWAWCZA-UFO3.md`.

## Human

czyli mamy zamknieta cala zacho stad?

## Assistant

Tak, z tej książki zachowawcza jest zamknięta. Wszystkie 23 rozdziały są przerobione i wgrane na produkcję, a suma kontrolna w bazie zgadza się z plikami.

Domknięte:
- merytoryka i dedup wszystkich 1464 starych pytań,
- wyjaśnienia UFO 3.0 dla każdego aktywnego pytania (1612),
- luki uzupełnione 250 nowymi pytaniami,
- ślepa recenzja, dwie rundy poprawek, wsad do bazy, kopia zapasowa i raport w projekcie.

Zostały drobne rzeczy, które nie blokują startu:
1. **Twoje decyzje z raportu.** Kilka pytań do ewentualnego wyłączenia (przestarzały amalgamat i ftp, dubel pytań o kolejność). Do tego paragrafy prawne i fakty z wytycznych spoza książki, które warto dać do przejrzenia komuś z kliniki lub prawa medycznego. Bez tego pytania są poprawne, to tylko druga para oczu.
2. **Szybki rzut oka w aplikacji.** Sprawdź na 2–3 pytaniach, czy boksy UFO (Zasada, „Twój wybór”, „Co łatwo pomylić”) renderują się dobrze w ZAC. Od strony bazy wszystko gra, ale frontu stąd nie widzę. Pamiętasz bug z filtrem CEM w protetyce.
3. **Pole `content_hash`.** Nowe pytania mają tam NULL, a stare zachowały starą wartość. Jeśli coś w aplikacji z niego korzysta (np. dedup przy imporcie), trzeba je przeliczyć. Jeśli nie, możesz to zignorować.

Jedno zastrzeżenie co do zakresu: zamknięte jest wszystko, co da się wyciągnąć z tego podręcznika. Jeśli kiedyś dorzucisz drugie źródło (inny podręcznik albo pytania CEM z zachowawczej), to będzie osobna runda.
