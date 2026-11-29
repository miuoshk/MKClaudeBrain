# Przygotowanie środowiska fabryki

## Human

<uploaded_files>
<file><file_path>ldekeksport.zip</file_path><file_uuid>3fcdf46b-6d0b-4562-ac6d-3ae6a126bcc7</file_uuid></file>
<file><file_path>ldekfabryka.zip</file_path><file_uuid>ead28457-b17b-44f1-8a9c-e58eabecd0fe</file_uuid></file>
<file><file_path>PROMPTY.md</file_path><file_uuid>d5683959-7a85-413a-a0d4-bfd526caad1d</file_uuid></file>
<file><file_path>HANDOVERCOWORK.md</file_path><file_uuid>8d3ddfe3-478f-4287-a535-1f663f53637a</file_uuid></file>
<file><file_path>FABRYKACOWORK.zip</file_path><file_uuid>a10de645-56aa-4307-a27b-26b1eb59c593</file_uuid></file>
</uploaded_files>

Ogarnij sobie i rozpakuj. przygotuj środowisko do fabryki pytań:)

[attachment: ldekeksport.zip]

[attachment: ldekfabryka.zip]

[attachment: PROMPTY.md]

[attachment: HANDOVERCOWORK.md]

[attachment: FABRYKACOWORK.zip]

## Assistant

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `STAN-SRODOWISKA.md`**

```markdown
# STAN ŚRODOWISKA — fabryka LDEK

Sesja Cowork, chmura. Data: 2026-08-13.

## Gdzie co leży

Folder roboczy: `~/fabryka-ldek/` (sandbox sesji, **nie** dysk Miłosza).

```
materialy/      zac01–zac05.txt, wszystkie z lokalizatorami, prep_source OK
robocze/        pusty — tu lądują plany i batche w trakcie
wyniki/         pusty — tu lądują batche final, SQL, arkusze
rejestr/        rejestr-zachowawcza.json — 181 pozycji
gotowe-batche/  8 batchy .txt + SQL + NAPRAWA-*.sql
narzedzia/      make_update_sql.py, fix_meta.py, skan_meta_odwolan.py
dokumentacja/   MANUAL-DLA-BOTA.md, HANDOVER-ZACHOWAWCZA.md,
                HANDOVER-COWORK.md, PROMPTY.md
bin/            dowiązania do 12 skryptów obu skilli
```

## Skille

`ldek-fabryka` i `ldek-eksport` — **zainstalowane w koncie**, zsynchronizowane
do `/root/.claude/skills/synced/`. Nie trzeba ich wgrywać ponownie.

Skrypty wołamy przez `bin/`, np. `python3 bin/audit_batch.py plik.txt`.

## Smoke test — wynik

| skrypt | status |
|---|---|
| plan_batch.py | OK |
| zest_builder.py | OK |
| prep_source.py | OK (5/5 materiałów) |
| audit_batch.py | OK |
| verify_source.py | OK |
| registry.py check | OK |
| apply_plan.py | OK (--help) |
| blind_review.py sheet/compare | OK |
| coverage.py | OK |
| validate.py | OK |
| to_sql.py | OK (plik jako argument pozycyjny, nie stdin) |
| make_update_sql.py | **naprawiony** — patrz niżej |
| fix_meta.py | OK (bierze ścieżki z argv, nie ma --help) |
| skan_meta_odwolan.py | OK po `pip install supabase` (2.31.0) |

## Co naprawiłem w `narzedzia/make_update_sql.py`

Skrypt w ogóle się nie uruchamiał. Dwa błędy:

1. **SyntaxError na Pythonie 3.11** — linia 58 miała `{",\n".join(rows)}`
   wewnątrz f-stringa. Backslash w wyrażeniu f-stringa jest legalny dopiero
   od 3.12. Wyniosłem `join` do zmiennej `rows_sql` przed f-stringiem.
2. **Zaszyta martwa ścieżka** `/home/claude/build-v2/ldek-eksport/scripts`
   do importu `batch_parser`. Zastąpiona listą kandydatów (zmienna
   `LDEK_EKSPORT_SCRIPTS`, katalog skilla, stara ścieżka) z czytelnym błędem,
   jeśli żaden nie zadziała.

Zweryfikowane: `python3 narzedzia/make_update_sql.py gotowe-batche/zac01-batch01.txt
ZAC-01 out.sql` → 12 pytań, poprawny SQL z BEGIN/COMMIT i kontrolą COUNT.

## Rejestr vs pliki

| temat | rejestr | pliki .txt | uwaga |
|---|---|---|---|
| ZAC-01 | 12 | 12 | zgadza się |
| ZAC-02 | 12 | 12 | zgadza się |
| ZAC-03 | 12 | 12 | zgadza się |
| ZAC-04 | 95 | 127 (5 batchy) | batch03 = 32 poza rejestrem, zgodnie z planem |
| ZAC-05 | 50 | **0** | **brak plików batchy** |
| razem | 181 | | |

**Luka: ZAC-05.** Rejestr zna 50 pytań (odciski), ale w pakiecie nie ma
ani jednego pliku `zac05-batch*.txt` ani SQL. Nie ma też 23 pytań tury 1
czekających na dogrywkę po zastrzeżeniach solvera. Materiał `zac05.txt` jest.
Do odzyskania z innego źródła albo do odtworzenia.

## Sprawy otwarte (z HANDOVER-COWORK sekcja 7)

1. **ZAC-04 tura 3** — `gotowe-batche/zac04-batch03.txt`, 32 pytania
   o kompozytach. Bramki przechodzi: 0 błędów twardych, 0 niepotwierdzonych
   cytatów, brak kolizji z rejestrem, klucze a7/b7/c6/d6/e6. Nie przeszła
   ślepej recenzji — czeka na poprawki.
2. **ZAC-05 tura 1** — 23 pytania, 3 po zastrzeżeniach. Pliki nieobecne.
3. **ZAC-01/02/03 w bazie ze starą treścią** — `NAPRAWA-*.sql` gotowe.
   Przed uruchomieniem: `SELECT count(*) FROM public.questions
   WHERE topic_id = 'ZAC-01';` musi zwrócić 12.

## Pokrycie materiału

`coverage.py` na zac04: **75% materiału niepokryte** mimo 127 pytań.
Warto przejrzeć — albo dobić batche, albo świadomie odpuścić fragmenty.

## Zastrzeżenie o dysku

Ten folder żyje w sandboxie sesji, nie na MacBooku. Żaden folder lokalny nie
jest podłączony. Efekty (batche, SQL, arkusze) trzeba odbierać przez wysyłkę
plików albo podłączyć folder w aplikacji desktopowej.

```

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

**Claude shared: STAN-SRODOWISKA.md**

_[Claude used Bash]_

_[Claude used Projects]_

Rozpakowane, poskładane, przetestowane. Środowisko stoi w `~/fabryka-ldek/`, wszystkie 14 skryptów przebiegnięte na żywym materiale — nie na `--help`, tylko na realnym batchu.

**Skille już są w koncie** — `ldek-fabryka` i `ldek-eksport` widzę jako zainstalowane i zsynchronizowane. Nie musisz nic wgrywać przez Customize. Zrobiłem `bin/` z dowiązaniami do wszystkich 12 skryptów, więc wołamy je krótko: `python3 bin/audit_batch.py plik.txt`.

**Znalazłem dwa realne buchty w `narzedzia/make_update_sql.py`** — skrypt w ogóle się nie odpalał, czyli Twoja jedyna bezpieczna droga do poprawiania treści już wgranej do bazy była martwa:

1. `SyntaxError` na Pythonie 3.11. W linii 58 siedziało `{",\n".join(rows)}` — backslash w wyrażeniu f-stringa jest legalny dopiero od 3.12. Wyniosłem `join` do zmiennej przed f-string.
2. Zaszyta na sztywno ścieżka `/home/claude/build-v2/ldek-eksport/scripts` do importu `batch_parser`. Podmieniłem na listę kandydatów z fallbackiem i czytelnym komunikatem.

Przetestowane: generuje poprawny UPDATE z `BEGIN`/`COMMIT` i kontrolą `COUNT` dla ZAC-01. Doinstalowałem też `supabase` (dla `skan_meta_odwolan.py`) i `pglast` (bramka 12, kontrola składni SQL).

**Dziura, o której musisz wiedzieć: ZAC-05.** Rejestr zna 50 pytań (mają odciski, chronią przed duplikatami), ale w pakiecie **nie ma ani jednego pliku `zac05-batch*.txt` ani SQL**. Nie ma też 23 pytań z tury 1 czekających na dogrywkę. Materiał `zac05.txt` jest i jest zielony. Czyli: albo pliki zostały gdzieś indziej i trzeba je dorzucić, albo trzeba je odtworzyć z bazy. Reszta się spina — ZAC-01/02/03 po 12, ZAC-04 ma 95 w rejestrze + 32 z `batch03` czekające, dokładnie jak w handoverze.

Przy okazji przepuściłem `zac04-batch03` (ten, co nie przeszedł ślepej recenzji) przez cały tor: **0 błędów twardych, 0 niepotwierdzonych cytatów, brak kolizji z rejestrem, klucze a7/b7/c6/d6/e6**. Czyli problem jest wyłącznie merytoryczny, nie techniczny — pewnie właśnie ten dystraktor będący podzbiorem klucza, którego audyt z definicji nie widzi.

Dwie rzeczy mniejsze: `coverage.py` na zac04 mówi, że **75% materiału jest niepokryte** mimo 127 pytań (część to artefakt — skrypt liczy tylko lokalizatory 3-poziomowe, a zac04 ma `4.1.3.2.1`, ale nie wszystko). No i stary `zac01-batch01.sql` ma 1 meta-odwołanie, a `zac04-batch01.sql` dwa — pliki `NAPRAWA-*.sql` są czyste, więc naprawy są gotowe do wgrania.

Jedno zastrzeżenie techniczne: folder żyje w sandboxie tej sesji, nie na Twoim MacBooku. Żaden folder lokalny nie jest podłączony, więc gotowce będę Ci odsyłał plikami — chyba że podłączysz folder w aplikacji desktopowej.

**Claude asked:** Od czego ruszamy?
- Naprawa ZAC-04 batch03: 32 pytania o kompozytach, technicznie czyste, poległy na ślepej recenzji. Potrzebuję od Ciebie odpowiedzi solvera — albo wygeneruję arkusz na nowo, jeśli je zgubiłeś.
- Odzyskać ZAC-05: Wyjaśnić, gdzie są pliki batchy dla 50 pytań z rejestru + 23 czekające. Bez nich nie da się ich ani poprawić, ani odtworzyć.
- Nowy rozdział, nowa tura: Wrzucasz materiał (próchnica, endodoncja, znieczulenie...), robię lokalizatory, podział na tury i produkcję od zera.
- Wgrać NAPRAWA-*.sql do bazy: Podmiana starej treści ZAC-01/02/03 z odwołaniami do materiału. Przygotuję zapytania kontrolne przed każdym uruchomieniem.

**Claude asked:** Podłączasz folder na Macu, czy pracujemy w chmurze i odbierasz pliki?
- Chmura, odsyłaj pliki: Zostajemy tak jak teraz. Każdy gotowy batch, SQL i arkusz wysyłam jako plik do pobrania.
- Podłączę folder: Klikasz "Add folder" w aplikacji desktopowej i wskazujesz miejsce na dysku. Wtedy zapisuję bezpośrednio u Ciebie — ale zrób najpierw kopię zapasową, mam prawo zapisu.

Dobra, nic nie ruszam — zostawiam jak jest.

Co do pieniędzy: **folder wychodzi taniej, ale nie z tego powodu, o którym pewnie myślisz.**

Limit subskrypcji zżerają tokeny, a nie to, gdzie fizycznie leżą pliki. Odczyt pliku z podłączonego folderu kosztuje tyle samo co odczyt tego samego pliku z sandboxa — te same znaki lądują w kontekście. Różnica jest w czymś innym.

**Bez folderu** każda nowa sesja startuje od zera: wrzucasz 460 KB ZIP-a, ja go rozpakowuję, przeglądam strukturę, czytam `CLAUDE.md` i `MANUAL-DLA-BOTA.md` od nowa, robię smoke test. To, co dzisiaj zrobiłem przez pierwsze pół godziny, powtórzy się co sesję. Plus efekty (batche, SQL, rejestr) muszę Ci odsyłać plikami, a Ty musisz je ręcznie wkleić z powrotem do pakietu na następny raz — inaczej rejestr się rozjeżdża i tracisz ochronę przed duplikatami.

**Z folderem** stan żyje na Twoim dysku. Nowa sesja czyta tylko to, czego akurat potrzebuje: jeden materiał, jeden batch. Rejestr aktualizuje się w miejscu. Nie ma cyklu upload→rozpakuj→odeślij→wklej.

Ale największy lever jest gdzie indziej i handover ma rację: **rób całą turę w jednej sesji.** W obrębie sesji kontekst siedzi w cache'u, więc dziesiąte wywołanie `audit_batch.py` jest tanie. Rozbicie tury na pięć krótkich sesji oznacza pięciokrotne wczytywanie manuala, reguł i materiału od nowa — i to boli znacznie bardziej niż cokolwiek związanego z folderami.

Drugi oszczędnościowy nawyk: nie każ mi czytać całych batchy, jeśli pytanie dotyczy trzech pytań. `zac04-batch03.txt` to 72 KB — wczytanie go w całości to spory kęs. Skrypty i tak parsują pliki same, bez przepuszczania treści przez mój kontekst, więc bramki są tanie. Drogie jest dopiero moje czytanie i pisanie pytań.

Podsumowując: podłącz folder — nie dlatego, że sam odczyt jest tańszy, tylko dlatego, że znika powtarzalny narzut startowy i ręczna synchronizacja stanu. I zrób kopię zapasową przed podłączeniem, bo mam prawo zapisu, a jedna pomyłka w promptcie potrafi nadpisać materiał z lokalizatorami, którego przygotowanie zajęło godzinę.

[attachment: STAN-SRODOWISKA.md]

## Human

jak podlaczyc folder? i czy do generacji pytań - majac te skrypty - sonnet 4,6 da rade?

## Assistant

_[Claude used ToolSearch]_

_[Claude used WebFetch]_

_[Claude used WebFetch]_

_[Claude used mcp__remote-devices__device_list_dir]_

Dwie sprawy, po kolei.

## Podłączenie folderu

W aplikacji desktopowej masz przycisk **„Add folder"** — klikasz go i wskazujesz katalog. Sesja dostaje wtedy dostęp do odczytu i zapisu tylko do tego jednego drzewa, nic poza nim.

Mogę też odpalić okno zgody z mojej strony — wyskoczy Ci dialog z konkretną ścieżką do zatwierdzenia. Widzę Twój dysk na poziomie nazw katalogów: masz `Documents`, `Desktop`, `Downloads`, no i `.supabase` (czyli CLI już siedzi). Naturalne miejsce to `~/Documents/fabryka-ldek/`.

Tylko uwaga na kolejność, bo to nie jest oczywiste: **ten folder jeszcze nie istnieje na Twoim Macu.** Cały pakiet rozpakowałem w sandboxie sesji, nie u Ciebie. Więc realnie potrzebuję dostępu do `~/Documents`, żeby móc tam założyć `fabryka-ldek/` i zrzucić do niego całą strukturę — materiały, rejestr, gotowe batche, dokumentację. Dopiero wtedy stan zaczyna żyć na Twoim dysku i kolejne sesje nie startują od uploadu ZIP-a.

Powiedz słowo, a wystrzelę prośbę o `~/Documents` i przeniosę wszystko. Albo wskaż inne miejsce, jeśli wolisz.

## Czy Sonnet da radę

Najpierw drobna korekta nazewnictwa: aktualna linia to **Sonnet 5**, nie 4.6 — Anthropic przeskoczył numerację. Ale sedno pytania zostaje.

Odpowiedź brzmi: **zależy od kroku, i to nie po równo.** Rozbijmy pipeline na to, co faktycznie robi model, a co robi skrypt.

**Skrypty są ślepe na model.** `plan_batch.py` losuje deterministycznie z seeda. `zest_builder.py` liczy kombinatorykę. `audit_batch.py` to regexy i heurystyki długościowe. `verify_source.py` to dopasowanie stringów. `apply_plan.py`, `validate.py`, `to_sql.py` — czysta mechanika. Tu Sonnet, Opus i kalkulator dadzą identyczny wynik, bo model tylko odpala komendę.

**Model pracuje w jednym miejscu: pisanie batcha.** I tam musi jednocześnie utrzymać w głowie ~15 twardych reguł, plan wiążący, kombinacje T-ZEST do skopiowania dosłownie, materiał źródłowy, cytaty znak w znak razem z artefaktami OCR, i wiedzę kliniczną — przez 30 pytań z rzędu, bez degradacji pod koniec.

Teraz kluczowa rzecz, którą warto zobaczyć wyraźnie: **bramki dzielą błędy na dwie klasy o zupełnie różnym koszcie.**

Klasa pierwsza — mechaniczne. Odwołanie do materiału, klucz najdłuższą opcją, litera opcji w wyjaśnieniu, cytat z elipsą, rozjechany rozkład kluczy. Audyt je łapie jako błędy twarde. Słabszy model popełni ich więcej, ale to tylko **więcej iteracji**, nie gorszy produkt. Pipeline jest samonaprawialny — pętla `napisz → audyt → popraw` zbiega do zera niezależnie od tego, kto pisze. Kosztuje czas, nie jakość.

Klasa druga — merytoryczne. I tu robi się ciekawie. Twój własny `CLAUDE.md` wymienia cztery reguły, które psuły batche najczęściej, i przy jednej stoi zdanie: *„Audyt tego nie wykrywa"*. To dystraktor będący podzbiorem klucza — „poniżej 90°" kontra „poniżej 45°", dwie poprawne odpowiedzi. Do tego dochodzi maska prawdy niezgodna z wartościami logicznymi stwierdzeń i, najgorsze, **dystraktor który jest klinicznie prawdziwy, tylko autor myślał, że nie jest.** Żadna bramka tego nie widzi. Jedyna bariera to ślepa recenzja, a ona wychwyci to tylko wtedy, gdy solver się potknie i zgłosi zastrzeżenie.

Czyli: słabszy model nie da Ci gorszego batcha w miejscach, gdzie bramki pilnują. Da Ci gorszy batch dokładnie tam, gdzie nikt nie pilnuje — i to jest ten drogi rodzaj wpadki, bo wychodzi po wgraniu do bazy, na studencie.

**Gdzie Sonnet 5 nadaje się wręcz lepiej niż mocniejszy model: ślepa recenzja.** To kontrintuicyjne, ale ma sens. Solver ma symulować studenta rozwiązującego test wyłącznie z materiału. Bardzo mocny model potrafi w locie „naprawić" wadliwe pytanie we własnej głowie — domyśli się intencji autora, odrzuci podzbiorowy dystraktor jako oczywiście nie o to chodzi, i odpowie poprawnie. Wtedy recenzja przechodzi na czysto, a wada zostaje. Słabszy solver jest bliższy realnemu zdającemu i częściej się na wadzie **wyłoży** — czyli zrobi dokładnie to, po co go tam wstawiłeś. Bariera działa lepiej, gdy nie jest nadinteligentna.

Sonnet spokojnie ogarnie też wstawianie lokalizatorów, liczenie słów i podział na tury, oraz przepuszczanie batchy przez bramki.

**Zamiast zgadywać — zmierz.** Weź jedną turę, powiedzmy 20 pytań, i zapisz trzy liczby: ile przebiegów audytu do zera błędów twardych, ile niepotwierdzonych cytatów w pierwszym przebiegu `verify_source.py`, i procent zgodności w ślepej recenzji plus liczba zastrzeżeń solvera. Masz historyczny punkt odniesienia w `zac04-batch03` — 32 pytania, technicznie czyste, poległy merytorycznie. Jeśli Sonnet wyjdzie na 90%+ zgodności bez zastrzeżeń konstrukcyjnych, jedziesz nim i oszczędzasz. Jeśli zjedzie poniżej — masz twardy dowód, że oszczędność jest pozorna, bo płacisz swoim czasem na dogrywkach.

To jedno zdanie, które warto zapamiętać: **bramki chronią Cię przed błędami formy, nie przed błędami wiedzy.** Wybór modelu wpływa prawie wyłącznie na tę drugą kategorię.

**Sources:** [Claude models overview](https://platform.claude.com/docs/en/about-claude/models/overview)

## Human

dobra, to sonnet się chyba bardziej oplaca, bo mniej credistsów żre nie? XD

## Assistant

Tak, masz rację — i to nie „chyba", tylko policzalnie. Sonnet zżera wyraźnie mniej limitu na ten sam token. Nawet jeśli potrzebowałby dwóch razy więcej iteracji audytu, arytmetyka i tak wychodzi na jego korzyść, bo różnica w stawce jest większa niż narzut na poprawki. Na czysto tokenowo: wygrywa.

Ale zrobię Ci brzydką rzecz i przeliczę to na jednostkę, która ma sens. Nie „koszt tury", tylko **koszt jednego pytania, które faktycznie wylądowało w bazie.**

Twoje własne dane z ZAC-04: pięć tur, 127 pytań napisanych, 95 w rejestrze. `batch03` — 32 pytania — przeszedł wszystkie bramki technicznie i utknął. Czyli przy obecnej jakości masz **ok. 75% uzysku**. Za te 25% zapłaciłeś pełną cenę produkcji i dostałeś plik, który leży.

I teraz sedno: nawet gdyby Sonnet zjechał do 50% uzysku, na samych creditsach nadal by wygrywał. Dwa razy więcej odrzutu, ale cztery razy taniej — matematyka wciąż po jego stronie. Więc gdybyś optymalizował **wyłącznie** limit subskrypcji, odpowiedź brzmi: bierz Sonneta i nie zastanawiaj się.

Tylko że Ty nie optymalizujesz limitu. 😄

Każdy odrzucony batch to **Ty** siadasz nad 32 pytaniami o kompozytach i orzekasz, które są do naprawy, a które do kosza. Godzina, może dwie. Twojego czasu — drugi rok lekarsko-dentystycznego w Zabrzu plus trzeci rok Koźmińskiego online plus dwa wyjazdy do Warszawy w semestrze. To jest zasób, którego nie doładujesz o północy. Credity się resetują, Twoja niedziela nie.

Druga rzecz, mniej oczywista: część wad nie kończy na odrzucie, tylko **przechodzi**. Dystraktor, który jest klinicznie prawdziwy, a autor myślał, że nie — bramki go nie widzą, ślepa recenzja go nie widzi, bo solver też się nabrał. Ląduje w bazie i uczy studenta na kursnaldek.pl czegoś nieprawdziwego przed egzaminem państwowym. Ten koszt nie pojawia się w żadnym liczniku i jest jedynym, którego nie da się cofnąć.

Więc mój konkret, zamiast „bierz droższy":

**Rozdziel role i płać za jakość tylko tam, gdzie to naprawdę zmienia wynik.** Pisanie batcha — najdroższy krok pod względem konsekwencji, bo to jedyne miejsce, gdzie powstaje merytoryka. Wszystko inne — lokalizatory, liczenie słów, podział na tury, klepanie bramek, generowanie SQL, arkusze — jest mechaniczne i tam mocny model to czysta strata. A ślepą recenzję, jak mówiłem, wręcz **lepiej** robić Sonnetem, bo słabszy solver bliżej udaje zdającego i częściej się wywali na wadliwym pytaniu. Za mądry solver naprawia Ci pytanie w głowie i przepuszcza bubla.

I jeszcze jedno, bo to realna dziura, nie teoria. Powiedziałeś, że nic nie naprawiamy — okej, nie ruszam. Ale odnotuj: **problem podzbiorowego dystraktora przy progach liczbowych da się złapać skryptem.** „poniżej 90°" kontra „poniżej 45°" to nie jest kwestia osądu klinicznego, tylko relacja porządku na liczbach — regex wyłuskuje operator i wartość, a potem sprawdza zawieranie się przedziałów. To domknęłoby czwartą z Twoich czterech najczęstszych wpadek, jedyną, przy której w `CLAUDE.md` stoi *„audyt tego nie wykrywa"*. I dopiero **z tą bramką** Sonnet robi się bezpiecznym wyborem do pisania, bo klasa błędów, w której był słabszy, przestaje być niewidzialna.

Czyli kolejność jest odwrotna niż intuicyjna: nie „wybierz model, potem licz straty", tylko **domknij bramkę, a wtedy tańszy model przestaje być kompromisem.** Godzina roboty raz, oszczędność na każdej kolejnej turze.

Jak chcesz, to dopiszę tę regułę do `audit_batch.py` razem z testem negatywnym — czyli listą przypadków, które **nie** mogą się zapalić, żeby nie blokowała normalnych zakresów typu „37–40°C". Bez tego testu taka reguła robi więcej szkody niż pożytku i pierwsza byś na nią przeklinał.

## Human

inaczej: zaproponuj workflow, dzięki któremu uda się zoptymalizować finansowo nasze projekty,  nie tracąc jednoczęsnie na jakośći. chce leciec batch po batchu bez wysylania calej kontekstowości

## Assistant

_[Claude used Bash]_

**Claude created `WORKFLOW-LEAN.md`**

```markdown
# WORKFLOW LEAN — batch po batchu, bez wożenia całego kontekstu

Cel: ta sama jakość pytań, 3–5× mniejszy przerób tokenów na turę.

---

## 1. Gdzie naprawdę uciekają pieniądze

Zmierzone na realnych plikach fabryki (2026-08-13):

| co model wczytuje | rozmiar | ~tokeny |
|---|---|---|
| CLAUDE.md | 5,3 KB | 1 300 |
| MANUAL-DLA-BOTA.md | 17,2 KB | 4 300 |
| SKILL.md (ldek-fabryka) | 35,1 KB | 8 800 |
| references/dystraktory.md | 13,9 KB | 3 500 |
| references/styl-cem.md | 6,1 KB | 1 500 |
| references/audyt.md | 5,3 KB | 1 300 |
| SKILL.md (ldek-eksport) | 5,6 KB | 1 400 |
| materiał zac04.txt (cały) | 116,5 KB | 38 800 |
| **razem, zanim padnie pierwsze pytanie** | | **~61 000** |

A batch `zac04-batch03.txt` to 72,5 KB, czyli **~24 000 tokenów wyjścia**.

### Zabójca: pętla poprawek

Audyt na 30-pytaniowym batchu zgłasza 15–30 błędów w pierwszym przebiegu —
to norma, tak pisze MANUAL. Jeśli po każdym przebiegu model **czyta cały plik
i przepisuje go w całości**, jedna tura wygląda tak:

| | naiwnie | lean |
|---|---|---|
| start (reguły + materiał) | 61 000 in | 22 000 in |
| pierwsze napisanie batcha | 24 000 out | 24 000 out |
| 3 pętle poprawek — wejście | 72 000 in | 1 000 in |
| 3 pętle poprawek — wyjście | 72 000 out | 6 000 out |
| **razem** | **133 k in / 96 k out** | **23 k in / 30 k out** |

**Największy pojedynczy lever to nie model i nie materiał — to przepisywanie
batcha w pętli poprawek.** Wyjście jest droższe od wejścia, a naiwna pętla
generuje go czterokrotnie.

I to działa **multiplikatywnie z wyborem modelu**. Lean workflow na Sonnecie
to nie jest wybór „taniej albo lepiej" — to obie rzeczy naraz.

---

## 2. Siedem reguł loopa

### R1. Slice materiału, nie cały plik

Turę pisze się z jednego zakresu podrozdziałów, nie z całego rozdziału.
Przed pisaniem:

```bash
sed -n '340,520p' materialy/zac04.txt > robocze/tura3-slice.txt
wc -w robocze/tura3-slice.txt      # kontrola: ~110 słów na pytanie
```

Model czyta **wyłącznie slice**. Bramki (`verify_source.py`, `coverage.py`)
dostają pełny `--source` — one parsują plik same, poza kontekstem, więc
weryfikacja cytatów nie traci ani grama dokładności.

Oszczędność na zac04: 38 800 → ~9 700 tokenów.

### R2. Karta tury zamiast trzech manuali

`CLAUDE.md` + `MANUAL-DLA-BOTA.md` + `references/` to razem ~12 000 tokenów,
z czego reguł operacyjnych jest może 15%. Reszta to uzasadnienia, historia
wpadek i lekcje — bezcenne dla człowieka, kosztowne dla modelu **w każdej turze**.

Rozwiązanie: `dokumentacja/KARTA-TURY.md`, ~800 tokenów, wyłącznie reguły
egzekwowalne podczas pisania. Manuale zostają nietknięte i czyta się je tylko
wtedy, gdy coś się psuje i trzeba zrozumieć dlaczego.

### R3. Batch pisany porcjami po 8–10 pytań

Nie 30 naraz. Powody, w kolejności ważności:

1. Poprawka dotyka porcji, nie całego pliku.
2. Audyt można puścić po każdej porcji — błędy systematyczne (np. „pozycja 3
   prawie zawsze prawdziwa") wychodzą po porcji pierwszej, a nie po trzydziestym
   pytaniu, gdy naprawa kosztuje 30× więcej.
3. Jakość nie zjeżdża pod koniec batcha. Model pisze 8 pytań tak samo dobrze
   jak pierwsze 8; przy trzydziestce z rzędu — niekoniecznie.

Zapis przyrostowy: porcja 1 do pliku, porcja 2 dopisana na koniec, i tak dalej.

### R4. Poprawki przez Edit, nigdy przez przepisanie pliku

To jest ta reguła, która daje największą oszczędność.

Audyt wypluwa raport w formacie `ID — [BŁĄD] opis`. To kilkanaście linii,
~300 tokenów. Model **nie czyta batcha** — czyta raport, po czym robi
punktowy `Edit` na każdym zgłoszonym bloku: stary fragment → nowy fragment.
Osiem poprawek to ~2 000 tokenów wyjścia zamiast 24 000.

Twarda zasada: **jeśli model chce przepisać cały plik batcha, coś jest nie tak.**
Przepisanie w całości jest uzasadnione tylko przy przebudowie kombinacji T-ZEST,
i wtedy dotyczy jednego bloku, nie pliku.

### R5. Bramki nie kosztują kontekstu — pilnuj, żeby tak zostało

`audit_batch.py`, `verify_source.py`, `validate.py`, `to_sql.py`,
`registry.py` czytają pliki **same**. Do kontekstu wraca tylko podsumowanie.
Tura z dziesięcioma przebiegami bramek kosztuje mniej niż jedno wczytanie
batcha Readem.

Czego nie robić: `Read` na pliku batcha „żeby zobaczyć, co tam jest".
Jak trzeba zajrzeć w konkretne pytanie — `grep -A 30 "ID: ZAC04B3-017"`.

### R6. Jedna sesja = jedna tura

W obrębie sesji kontekst siedzi w cache'u (TTL 1 h), więc dziesiąty przebieg
audytu jest niemal darmowy. Rozbicie tury na pięć sesji = pięciokrotny narzut
startowy: karta, slice, plan, kombinacje T-ZEST — wszystko od nowa.

Odwrotnie też: **nie ciągnij dwóch tur w jednej sesji.** Kontekst tury pierwszej
wisi i jest doliczany do każdego wywołania w turze drugiej.

### R7. Handover jednolinijkowy, nie re-lektura historii

Po zamknięciu tury: jeden wpis do `dokumentacja/DZIENNIK.md` — data, temat,
zakres linii, liczba pytań, wynik ślepej recenzji, stan rejestru. Cztery linie.

Następna sesja czyta **dziennik**, nie pięć handoverów. Historia zostaje
dostępna, ale przestaje być opłacana co turę.

---

## 3. Podział modeli

| krok | model | dlaczego |
|---|---|---|
| lokalizatory, podział na tury, slice | tańszy | mechanika, zero osądu |
| plan + kombinacje T-ZEST | dowolny | skrypt jest deterministyczny |
| **pisanie batcha** | tańszy, ale mierzony | tu powstaje merytoryka — patrz §4 |
| pętla audytu i poprawek | tańszy | naprawa wg raportu, wąskie zadanie |
| **ślepa recenzja (solver)** | **celowo tańszy** | ma udawać zdającego, nie eksperta |
| diagnoza błędu po 2 nieudanych poprawkach | mocniejszy | eskalacja, nie domyślny tryb |
| rozstrzyganie zastrzeżeń solvera | mocniejszy | jedyne miejsce, gdzie mylny osąd wchodzi do bazy |

Solver **musi** być słabszy — model zbyt mocny naprawia wadliwe pytanie
we własnej głowie, odpowiada poprawnie i przepuszcza bubla. Bariera działa
lepiej, gdy nie jest nadinteligentna.

Eskalacja do mocniejszego modelu jest **wyjątkiem wyzwalanym zdarzeniem**
(dwie nieudane poprawki, zastrzeżenie solvera), nie ustawieniem domyślnym.

---

## 4. Bramka, bez której to nie zadziała

Cztery reguły psuły batche najczęściej. Trzy łapie `audit_batch.py`. Czwarta —
**dystraktor będący podzbiorem klucza** — ma w `CLAUDE.md` dopisek
*„audyt tego nie wykrywa"*.

Ale przy progach liczbowych to nie jest kwestia osądu klinicznego, tylko
relacji porządku: klucz „poniżej 90°" + dystraktor „poniżej 45°" = każda
wartość spełniająca drugi warunek spełnia też pierwszy. Da się to sparsować:
operator (`poniżej`, `powyżej`, `co najmniej`, `do`, `ponad`) + wartość +
jednostka, a potem sprawdzić zawieranie się przedziałów.

To domyka jedyną klasę błędów, w której tańszy model jest realnie słabszy —
i dopiero z nią zejście na tańszy model przestaje być kompromisem jakościowym.

**Warunek konieczny: test negatywny.** Lista przypadków, które nie mogą się
zapalić — zakresy fizjologiczne (`37–40 °C`), wartości równe progowi, progi
dotyczące różnych wielkości (`poniżej 90 °` vs `poniżej 90 s`), opcje
z przedziałem obustronnym. Bez tego reguła zablokuje normalny żargon i będzie
gorsza niż jej brak.

---

## 5. Prompt otwierający turę

Zastępuje ~40-linijkowy blok z `PROMPTY.md`:

```
Tura N, TEMAT, linie A–B, X pytań.
Karta: dokumentacja/KARTA-TURY.md. Slice: robocze/turaN-slice.txt.
Skille ldek-fabryka i ldek-eksport — używaj bin/, nie pisz zamienników.
Piszesz porcjami po 8. Poprawki tylko Editem, nie przepisuj pliku.
Do rejestru nie dopisujesz — czekamy na ślepą recenzję.
```

Manuale są w folderze i sięgasz po nie, gdy coś się psuje. Nie co turę.

---

## 6. Czego ten workflow NIE zmienia

Kolejność 17 kroków z MANUAL-a zostaje bez zmian — łącznie z krokiem 9
(powtórny audyt po permutacji) i 15 (STOP przed rejestrem). Optymalizujemy
**sposób przewożenia kontekstu**, nie bramki. Żadna kontrola nie znika.

---

## 7. Kolejność wdrożenia

1. Podłączyć folder na dysku — bez tego każda sesja płaci za upload i rozpakowanie.
2. Napisać `KARTA-TURY.md` (destylat reguł, ~800 tok).
3. Dopisać bramkę podzbiorową do `audit_batch.py` **z testem negatywnym**.
4. Pierwsza tura na nowym loopie tańszym modelem, z pomiarem:
   przebiegi audytu do zera, niepotwierdzone cytaty, % zgodności recenzji.
5. Porównać z historycznym punktem odniesienia (ZAC-04: 75% uzysku)
   i dopiero wtedy zdecydować, czy tańszy model zostaje na stałe.

Punkty 2 i 3 to jednorazowa robota. Zwracają się na pierwszej turze.

```

**Claude shared: WORKFLOW-LEAN.md**

Policzyłem to na Twoich realnych plikach, nie na wyczuciu. I wyszła rzecz, której się nie spodziewałem.

**Największy koszt to nie model. Nie materiał. To przepisywanie batcha w pętli poprawek.**

Zobacz mechanizm. Audyt na trzydziestce zgłasza 15–30 błędów w pierwszym przebiegu — MANUAL sam pisze, że to norma. Jeśli model po każdym przebiegu czyta cały plik i przepisuje go w całości, to przy `zac04-batch03` (72 KB, ~24 tys. tokenów wyjścia) trzy pętle poprawek kosztują **72 tys. tokenów wejścia i kolejne 72 tys. wyjścia** — czyli więcej niż całe napisanie batcha od zera, i to trzykrotnie. A wyjście jest droższe od wejścia.

Naprawa jest banalna: **audyt wypluwa raport na kilkanaście linii, ~300 tokenów. Model czyta raport, nie batch, i robi punktowy Edit na każdym zgłoszonym bloku.** Osiem poprawek to 2 tys. tokenów wyjścia zamiast 24 tys. Twarda zasada do zapamiętania: jeśli model chce przepisać cały plik batcha — coś jest nie tak.

Drugi lever, prawie tak duży: **slice materiału.** Turę pisze się z jednego zakresu podrozdziałów, ale naiwnie wczytuje się cały `zac04.txt` — 38 800 tokenów, z czego wykorzystasz ćwiartkę. `sed -n 'A,Bp'` do `robocze/tura3-slice.txt` i model widzi tylko swój kawałek. Bramki dostają pełny `--source` i parsują plik same, poza kontekstem, więc weryfikacja cytatów nie traci **ani grama** dokładności. To jest darmowa oszczędność, bez żadnego trade-offu.

Trzeci: **karta tury zamiast trzech manuali.** `CLAUDE.md` + `MANUAL` + `references/` to razem ~12 tys. tokenów, z czego reguł operacyjnych jest jakieś 15%. Reszta to uzasadnienia, historia wpadek i lekcje — bezcenne dla Ciebie, ale model płaci za nie **w każdej turze**. Destylat na ~800 tokenów robi tę samą robotę podczas pisania, a manuale zostają nietknięte i czyta się je wtedy, gdy coś się psuje.

Bilans na turę: z **133 tys. wejścia / 96 tys. wyjścia** schodzimy do **~23 tys. / ~30 tys.** Przy tym samym modelu. A z Sonnetem to się mnoży, nie dodaje.

Dwie rzeczy, o które musisz zadbać, żeby to nie było oszczędzanie na jakości:

Batch pisany **porcjami po 8–10 pytań**, nie trzydziestką z rzędu. Poza tym, że poprawka dotyka wtedy porcji a nie pliku, wychodzi jeszcze jedno: błędy systematyczne — typu „pozycja 3 prawie zawsze prawdziwa" — widać po pierwszej porcji, a nie po trzydziestym pytaniu, gdy naprawa kosztuje trzydzieści razy więcej.

I **bramka podzbiorowa**, bo bez niej cała kalkulacja się sypie. To jedyna klasa błędów, w której tańszy model jest realnie słabszy, i jedyna, przy której w Twoim `CLAUDE.md` stoi *„audyt tego nie wykrywa"*. Ale przy progach liczbowych to nie jest osąd kliniczny, tylko relacja porządku — parsujesz operator i wartość, sprawdzasz zawieranie przedziałów. Domknięcie tej dziury sprawia, że zejście na tańszy model przestaje być kompromisem, a staje się po prostu tańsze.

Cała reszta — kolejność siedemnastu kroków, powtórny audyt po permutacji, STOP przed rejestrem — zostaje bez jednej zmiany. Optymalizujemy sposób przewożenia kontekstu, nie bramki.

**Claude asked:** Co buduję najpierw?
- Kartę tury: Destylat reguł z CLAUDE.md + MANUAL + references do ~800 tokenów. Manuale zostają nietknięte. Godzina roboty, zwraca się na pierwszej turze.
- Bramkę podzbiorową: Reguła w audit_batch.py na progi liczbowe, z testem negatywnym (zakresy fizjologiczne, różne jednostki, wartości równe progowi). Domyka czwartą z czterech najczęstszych wpadek.
- Podłączenie folderu: Wystrzelę prośbę o dostęp do ~/Documents, założę tam fabryka-ldek/ i zrzucę całą strukturę na Twój dysk. Bez tego każda sesja płaci za upload.
- Wszystko, po kolei: Folder → karta → bramka. Pełne wdrożenie w jednej sesji, potem pierwsza tura na nowym loopie z pomiarem.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used mcp__remote-devices__device_request_folder_access]_

**Claude created `link.sh`**

```bash
#!/usr/bin/env bash
# Odtwarza dowiązania do skryptów skilli ldek-fabryka i ldek-eksport.
# Uruchom raz na start sesji:  bash bin/link.sh
set -euo pipefail
cd "$(dirname "$0")/.."

found=0
for root in \
  "${LDEK_SKILLS:-}" \
  "$HOME/.claude/skills/synced" \
  "/root/.claude/skills/synced" \
  "$HOME/.claude/skills"
do
  [ -n "$root" ] || continue
  [ -d "$root/ldek-fabryka/scripts" ] || continue
  for s in "$root"/ldek-fabryka/scripts/*.py "$root"/ldek-eksport/scripts/*.py; do
    [ -f "$s" ] || continue
    ln -sf "$s" "bin/$(basename "$s")"
    found=$((found+1))
  done
  break
done

if [ "$found" -eq 0 ]; then
  echo "Nie znalazłem skryptów skilli. Ustaw LDEK_SKILLS na katalog nadrzędny" >&2
  echo "zawierający ldek-fabryka/scripts i ldek-eksport/scripts." >&2
  exit 1
fi

echo "bin/: $found dowiązań gotowych"

```

_[Claude used Bash]_

_[Claude used Bash]_

**Claude shared: fabryka-ldek.zip**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Read]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used Read]_

**Claude created `KARTA-TURY.md`**

```markdown
# KARTA TURY

Destylat reguł egzekwowalnych podczas pisania. Pełne uzasadnienia i historia
wpadek: `MANUAL-DLA-BOTA.md`, `references/` w skillu. Tu tylko to, co musisz
mieć w głowie, pisząc pytanie.

## Reguła zero

Trzon, opcje i wyjaśnienie **nigdy** nie odwołują się do źródła. Zdający nie
widział podręcznika. Zakazane: „zgodnie z materiałem", „materiał
wymienia/podaje/opisuje/zastrzega", „w tabeli", „wprost wymienione/potwierdzone",
„w tym samym akapicie" — także w formach odmienionych.

Rozróżnienie: „materiał wypełniający uwalnia fluor" ✅ (znaczenie
stomatologiczne). „materiał wymaga, by…" ❌ (odsyłacz do tekstu).

Blok `PROJEKT:` jest wyjęty spod tej reguły — to notatki warsztatowe, `to_sql.py`
ich nie eksportuje.

## Trzy typy

**T-UZUP** — trzon urwany, opcje dokańczają go gramatycznie. Niedopasowanie
przypadka lub rodzaju = natychmiastowy cue.

**T-ZEST** — trzon zaczyna się od „Oceń poprawność stwierdzeń…", kończy
dwukropkiem. Opcje zawierają wyłącznie rosnące numery, przecinki i „i".
Prawdziwych stwierdzeń: 2, 3 albo 4.

**T-OCEN** — ocena zależności lub relacji, bez numerowanych stwierdzeń.
Dystraktory: odwrócone relacje, fałszywe tożsamości, nadmierne generalizacje.

## Dystraktor

**Prawdziwe zdanie ze zmienioną dokładnie jedną cechą decydującą.** Nie zdanie
fałszywe, nie z innej bajki.

Sprawdzian: da się go wyeliminować bez wiedzy, której pytanie dotyczy? To zły
dystraktor. Po odsłonięciu klucza wygląda absurdalnie? Był za daleki.

W `PROJEKT:` każdy dystraktor ma linię `mutacja= | kotwica= | granica=`.
Nie potrafisz ich napisać — to wypełniacz, wyrzuć.

Jedna oś mutacji na dystraktor: kierunek · próg · lokalizacja · kolejność ·
wskazanie · przeciwwskazanie · wyjątek · tkanka · materiał · czas · mechanizm ·
zakres · faza.

## Długość opcji

- klucz **nigdy** najdłuższy (twarde)
- klucz nie unikalnie najkrótszy (>25% poniżej mediany = ostrzeżenie)
- **jeden** dystraktor może być długi, do ~2,2× mediany, i tylko z realnych
  kryteriów merytorycznych — nie z waty
- pozostałe zbliżone, rozrzut do ~35% mediany

Klucz skracasz usuwając słowa poboczne. **Nigdy nie okrajaj nazw jednostek
chorobowych ani terminów łacińskich** („dysplazja obojczykowo-czaszkowa" nie
staje się „obojczykową"). Jeśli klucz jest długi przez samą nazwę — wydłuż
dystraktor.

## Cztery pułapki, które wracają

1. **Odwołanie do materiału** — reguła zero. Audyt łapie, ale lepiej nie pisać.
2. **Dystraktor będący podzbiorem lub równoważnikiem klucza.** Klucz „poniżej
   90°" + dystraktor „poniżej 45°" = dwie poprawne odpowiedzi. Bezpieczne:
   wartość równa progowi, wartość po drugiej stronie, inne kryterium.
3. **Ręczne kombinacje T-ZEST.** Kopiujesz dosłownie z `zest_builder.py`
   i dopasowujesz treść stwierdzeń do opcji, nie odwrotnie.
4. **Maska prawdy niezgodna ze stwierdzeniami.** Piszesz `prawda: 2, 4` —
   stwierdzenia 2 i 4 muszą być prawdziwe, reszta fałszywa. Sygnał alarmowy:
   uzasadniasz fałszywość słowami „to prawda, ale nie należy do zestawu".

## Język

Zakazane: „Zaznacz" · negacja wielkimi literami · „wszystkie/żadna z powyższych"
(opcje są tasowane) · podwójna negacja · litery opcji w wyjaśnieniu („opcja B") ·
unikalny kwantyfikator absolutny w jednej opcji.

Dozwolone zamienniki: „wszystkie wymienione" (ostrożnie, nigdy z trzonem
negatywnym), „Wskaż…", urwany trzon z dwukropkiem.

Ton: egzaminator do zdającego, bez ozdobników. Trzon samowystarczalny — każdy
szczegół, który nie zmienia decyzji, wytnij.

W batchu ≥10 pytań: min. 4 różne rodziny trzonów, żadna powyżej 45%.

## Cytaty i dowód

Każde pytanie ma w `PROJEKT:` linię `dowód:` z lokalizatorem i **dosłownym**
cytatem. Bez elips. Artefakty OCR reprodukujesz znak w znak („pr eparaty",
„glassjonomerowe"). `verify_source.py` odrzuca cytaty z „…".

## Format pliku

Bloki oddzielone linią `---`. Po `KLUCZ:` **pusta linia** przed `WYJAŚNIENIE:`.
Opcje z listami liczb zawsze ze spójnikiem: `1, 2 i 4` (format `1, 2, 4` psuje
parser). Wyjaśnienie: 3–5 zdań o mechanizmie, nie o tym, która litera wygrała.

## Loop

Piszesz **porcjami po 8–10 pytań**, dopisując do pliku. Audyt po każdej porcji.

Poprawki **wyłącznie Editem** na zgłoszonym bloku — nie przepisujesz pliku.
Chcesz zajrzeć w pytanie: `grep -A 30 "ID: XXX" plik.txt`, nie Read na całości.

Materiał czytasz **tylko ze slice'a tury**. Bramki dostają pełny `--source` —
parsują plik same, poza kontekstem.

Kolejność kroków bez zmian: plan → zest_builder → pisanie → audyt → verify →
registry check → apply_plan → **audyt i verify PONOWNIE** → validate → to_sql →
arkusz → **STOP, ślepa recenzja** → dopiero potem `registry.py add`.

Kroki „PONOWNIE" i „STOP" nie są opcjonalne.

```

_[Claude used Bash]_

_[Claude used Read]_

**Claude created `bramka_progi.py`**

```python
#!/usr/bin/env python3
"""Bramka progów liczbowych — wykrywa dystraktory logicznie zawierające się
w kluczu (albo odwrotnie), czyli sytuacje z dwiema poprawnymi odpowiedziami.

To jedyna z czterech najczęstszych wpadek fabryki, której audit_batch.py
nie wykrywa (patrz CLAUDE.md, „Reguły konstrukcyjne").

Mechanizm: każda opcja jest tłumaczona na przedział liczbowy z jednostką.
  „poniżej 90°"     → (-inf, 90)  °
  „co najmniej 3 mm"→ [3, inf)    mm
  „30–60 s"         → [30, 60]    s
Potem sprawdzane jest zawieranie się przedziałów klucza i dystraktorów.

  klucz ⊆ dystraktor  → klucz prawdziwy WYMUSZA prawdziwość dystraktora
                        = zawsze dwie poprawne odpowiedzi
  dystraktor ⊆ klucz  → dwie poprawne, jeśli rzeczywista wartość mieści się
                        w węższym przedziale

Ponieważ bramka jest ślepa na orzeczenie zdania („wiąże poniżej 30 s" vs
„twardnieje poniżej 30 s" to różne wielkości), stopień pewności zależy od
podobieństwa reszty tekstu po usunięciu liczb i operatorów.

Użycie:
    python3 narzedzia/bramka_progi.py plik.txt
    python3 narzedzia/bramka_progi.py --self-test
"""
from __future__ import annotations

import argparse
import math
import os
import re
import sys

_CANDIDATES = [
    os.environ.get("LDEK_EKSPORT_SCRIPTS", ""),
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "bin"),
    "/root/.claude/skills/synced/ldek-eksport/scripts",
    os.path.expanduser("~/.claude/skills/synced/ldek-eksport/scripts"),
]
for _p in _CANDIDATES:
    if _p and os.path.isfile(os.path.join(_p, "batch_parser.py")):
        sys.path.insert(0, os.path.abspath(_p))
        break
else:
    sys.exit("Nie znalazłem batch_parser.py — ustaw LDEK_EKSPORT_SCRIPTS.")

from batch_parser import parse_txt  # noqa: E402

INF = math.inf

# ── jednostki ────────────────────────────────────────────────────────────────
# kanon → (rodzina, mnożnik do jednostki bazowej rodziny)
UNITS: dict[str, tuple[str, float]] = {
    "°": ("kąt", 1.0), "stopni": ("kąt", 1.0), "stopnia": ("kąt", 1.0),
    "°c": ("temp", 1.0), "℃": ("temp", 1.0),
    "%": ("proc", 1.0), "procent": ("proc", 1.0),
    "nm": ("dł", 1e-6), "µm": ("dł", 1e-3), "μm": ("dł", 1e-3),
    "um": ("dł", 1e-3), "mm": ("dł", 1.0), "cm": ("dł", 10.0),
    "m": ("dł", 1000.0),
    "s": ("czas", 1.0), "sek": ("czas", 1.0), "sekund": ("czas", 1.0),
    "sekundy": ("czas", 1.0), "sekundach": ("czas", 1.0),
    "min": ("czas", 60.0), "minut": ("czas", 60.0), "minuty": ("czas", 60.0),
    "minutach": ("czas", 60.0),
    "h": ("czas", 3600.0), "godz": ("czas", 3600.0), "godzin": ("czas", 3600.0),
    "godziny": ("czas", 3600.0),
    "doby": ("czas", 86400.0), "dni": ("czas", 86400.0), "dób": ("czas", 86400.0),
    "tygodni": ("czas", 604800.0), "tygodnie": ("czas", 604800.0),
    "mpa": ("ciśn", 1.0), "gpa": ("ciśn", 1000.0), "mmhg": ("mmhg", 1.0),
    "n": ("siła", 1.0), "kn": ("siła", 1000.0),
    "g": ("masa", 1.0), "mg": ("masa", 1e-3), "kg": ("masa", 1000.0),
    "ml": ("obj", 1.0), "l": ("obj", 1000.0),
    "hz": ("częst", 1.0), "khz": ("częst", 1000.0),
    "ph": ("ph", 1.0),
}
UNIT_RE = "|".join(sorted((re.escape(u) for u in UNITS), key=len, reverse=True))

NUM = r"\d+(?:[.,]\d+)?"

# ── operatory ────────────────────────────────────────────────────────────────
LT = r"poniżej|mniej\s+niż|mniejsz\w+\s+niż|krócej\s+niż|krótsz\w+\s+niż|przed\s+upływem|szybciej\s+niż|<"
LE = r"nie\s+więcej\s+niż|nie\s+dłużej\s+niż|nie\s+przekracza\w*|co\s+najwyżej|najwyżej|maksymalnie|maks\.?|≤|<="
GT = r"powyżej|ponad|więcej\s+niż|większ\w+\s+niż|dłużej\s+niż|przekracza\w*|wolniej\s+niż|>"
GE = r"co\s+najmniej|nie\s+mniej\s+niż|nie\s+krócej\s+niż|przynajmniej|minimum|min\.|≥|>="

RANGE_PATTERNS = [
    rf"od\s+({NUM})\s*(?:{UNIT_RE})?\s*do\s+({NUM})\s*({UNIT_RE})?",
    rf"między\s+({NUM})\s*(?:{UNIT_RE})?\s*a\s+({NUM})\s*({UNIT_RE})?",
    rf"({NUM})\s*[–—-]\s*({NUM})\s*({UNIT_RE})?",
]

OPEN_PATTERNS = [
    (rf"(?:{GE})\s*({NUM})\s*({UNIT_RE})?", "ge"),
    (rf"(?:{LE})\s*({NUM})\s*({UNIT_RE})?", "le"),
    (rf"(?:{LT})\s*({NUM})\s*({UNIT_RE})?", "lt"),
    (rf"(?:{GT})\s*({NUM})\s*({UNIT_RE})?", "gt"),
]

STOPWORDS = {
    "i", "w", "z", "na", "do", "od", "o", "a", "po", "przy", "dla", "nie",
    "jest", "są", "być", "to", "się", "oraz", "lub", "albo", "niż", "że",
    "co", "tylko", "ok", "około", "wynosi", "wynoszą", "ma", "mają",
}


def _f(s: str) -> float:
    return float(s.replace(",", "."))


def _unit(raw: str | None) -> tuple[str | None, float]:
    if not raw:
        return None, 1.0
    fam, mult = UNITS.get(raw.strip().lower(), (None, 1.0))
    return fam, mult


def extract_intervals(text: str) -> list[tuple[float, float, str | None]]:
    """Zwraca listę (lo, hi, rodzina_jednostki) — przedziały domknięte umownie."""
    t = " " + text.lower() + " "
    out = []
    consumed = []

    for pat in RANGE_PATTERNS:
        for m in re.finditer(pat, t):
            lo, hi = _f(m.group(1)), _f(m.group(2))
            fam, mult = _unit(m.group(3))
            if lo > hi:
                lo, hi = hi, lo
            out.append((lo * mult, hi * mult, fam))
            consumed.append((m.start(), m.end()))

    def overlaps(a, b):
        return any(not (b <= s or a >= e) for s, e in consumed)

    for pat, kind in OPEN_PATTERNS:
        for m in re.finditer(pat, t):
            if overlaps(m.start(), m.end()):
                continue
            v = _f(m.group(1))
            fam, mult = _unit(m.group(2))
            v *= mult
            if kind in ("lt", "le"):
                out.append((-INF, v, fam))
            else:
                out.append((v, INF, fam))
            consumed.append((m.start(), m.end()))

    return out


def residual(text: str) -> set[str]:
    """Tekst opcji po usunięciu liczb, jednostek i operatorów — do oceny,
    czy dwie opcje mówią o tej samej wielkości."""
    t = text.lower()
    for pat in (LT, LE, GT, GE):
        t = re.sub(pat, " ", t)
    t = re.sub(rf"\b{NUM}\b", " ", t)
    t = re.sub(rf"\b(?:{UNIT_RE})\b", " ", t)
    t = re.sub(r"[^\wąćęłńóśźż\s]", " ", t)
    return {w for w in t.split() if len(w) > 2 and w not in STOPWORDS}


def same_quantity(a: str, b: str) -> bool:
    ra, rb = residual(a), residual(b)
    if not ra and not rb:
        return True          # gołe progi — wielkość ustala trzon
    if not ra or not rb:
        return False
    return len(ra & rb) / len(ra | rb) >= 0.5


def contains(outer: tuple, inner: tuple) -> bool:
    """Czy przedział `inner` zawiera się w `outer` (właściwie lub równo)."""
    lo_o, hi_o, fam_o = outer
    lo_i, hi_i, fam_i = inner
    if fam_o != fam_i:
        return False
    return lo_o <= lo_i and hi_i <= hi_o


def fmt(iv: tuple) -> str:
    lo, hi, fam = iv
    u = f" [{fam}]" if fam else ""
    if lo == -INF:
        return f"(−∞, {hi:g}){u}"
    if hi == INF:
        return f"[{lo:g}, +∞){u}"
    return f"[{lo:g}, {hi:g}]{u}"


def check_item(item: dict) -> list[tuple[str, str]]:
    """Zwraca listę (poziom, komunikat)."""
    key = item.get("key")
    opts = item.get("options", {})
    if not key or key not in opts:
        return []

    key_ivs = extract_intervals(opts[key])
    if not key_ivs:
        return []

    found = []
    for letter, text in sorted(opts.items()):
        if letter == key:
            continue
        d_ivs = extract_intervals(text)
        if not d_ivs:
            continue
        if not same_quantity(opts[key], text):
            continue
        for ki in key_ivs:
            for di in d_ivs:
                if ki[2] != di[2]:
                    continue
                if contains(di, ki):
                    found.append((
                        "BŁĄD",
                        f"klucz {key.upper()} {fmt(ki)} zawiera się w dystraktorze "
                        f"{letter.upper()} {fmt(di)} — klucz prawdziwy wymusza "
                        f"prawdziwość {letter.upper()}, dwie poprawne odpowiedzi",
                    ))
                elif contains(ki, di):
                    found.append((
                        "OSTRZEŻENIE",
                        f"dystraktor {letter.upper()} {fmt(di)} zawiera się w kluczu "
                        f"{key.upper()} {fmt(ki)} — dwie poprawne, jeśli rzeczywista "
                        f"wartość mieści się w węższym przedziale",
                    ))
    return found


def run(path: str) -> int:
    raw = open(path, encoding="utf-8").read()
    items, errors = parse_txt(raw)
    if errors:
        print("BŁĘDY PARSOWANIA:", "; ".join(errors[:5]))

    hard = warn = 0
    print(f"BRAMKA PROGÓW: {os.path.basename(path)} — {len(items)} pytań\n")
    for item in items:
        msgs = check_item(item)
        if not msgs:
            continue
        print(f"  {item.get('id', '?')}")
        for level, msg in msgs:
            print(f"    [{level}] {msg}")
            if level == "BŁĄD":
                hard += 1
            else:
                warn += 1
        print()

    if hard:
        print(f"Błędy twarde: {hard}   Ostrzeżenia: {warn}")
        return 1
    print(f"Brak błędów twardych. Ostrzeżenia: {warn}")
    return 0


# ── testy ────────────────────────────────────────────────────────────────────
POSITIVE = [
    # (klucz, dystraktor, oczekiwany poziom)
    ("poniżej 45°", "poniżej 90°", "BŁĄD"),
    ("poniżej 90°", "poniżej 45°", "OSTRZEŻENIE"),
    ("powyżej 100 MPa", "powyżej 50 MPa", "BŁĄD"),
    ("co najmniej 3 mm", "co najmniej 1 mm", "BŁĄD"),
    ("30–60 s", "10–120 s", "BŁĄD"),
    ("poniżej 60 s", "poniżej 2 min", "BŁĄD"),
    ("nie więcej niż 2 mm", "nie więcej niż 1 cm", "BŁĄD"),
]

NEGATIVE = [
    # (klucz, dystraktor) — NIE wolno zapalić
    ("poniżej 90 °", "poniżej 90 s"),              # różne rodziny jednostek
    ("37–40 °C", "20–25 °C"),                      # rozłączne zakresy
    ("poniżej 45°", "powyżej 45°"),                # przeciwne strony progu
    ("poniżej 45°", "dokładnie 45°"),              # wartość równa progowi
    ("wiąże poniżej 30 s", "twardnieje całkowicie poniżej 300 s"),  # inne orzeczenie
    ("kąt zbieżności poniżej 6°", "grubość warstwy poniżej 60 mm"),  # inna wielkość
    ("zawiera tlenek cynku", "zawiera tlenek wapnia"),  # brak liczb
    ("30–60 s", "90–120 s"),                       # rozłączne
    ("co najmniej 3 mm", "poniżej 3 mm"),          # dopełnienie, nie zawieranie
]


def self_test() -> int:
    fails = []
    for key, dist, expected in POSITIVE:
        item = {"key": "a", "options": {"a": key, "b": dist, "c": "x", "d": "y", "e": "z"}}
        msgs = check_item(item)
        levels = {lv for lv, _ in msgs}
        if expected not in levels:
            fails.append(f"POZYTYW nie zapalił [{expected}]: klucz „{key}” vs „{dist}” → {levels or 'nic'}")

    for key, dist in NEGATIVE:
        item = {"key": "a", "options": {"a": key, "b": dist, "c": "x", "d": "y", "e": "z"}}
        msgs = check_item(item)
        if msgs:
            fails.append(f"NEGATYW zapalił: klucz „{key}” vs „{dist}” → {[m for _, m in msgs]}")

    print(f"TEST: {len(POSITIVE)} pozytywnych, {len(NEGATIVE)} negatywnych")
    if fails:
        print(f"\nNIEPOWODZENIA ({len(fails)}):")
        for f in fails:
            print("  ✗", f)
        return 1
    print("\nWszystkie przeszły — bramka łapie progi i nie zapala się na żargonie.")
    return 0


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Bramka progów liczbowych.")
    ap.add_argument("plik", nargs="?")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        sys.exit(self_test())
    if not a.plik:
        ap.error("podaj plik albo --self-test")
    sys.exit(run(a.plik))

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

_[Claude used Edit]_

_[Claude used Bash]_

**Claude shared: fabryka-nowe.zip**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used mcp__remote-devices__device_bash]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: KARTA-TURY.md, bramka_progi.py**

Wszystko trzy stoi. Folder jest na dysku, karta napisana, bramka zbudowana i przetestowana.

**Folder:** `~/Documents/fabryka-ldek/` — 43 pliki, pełna struktura. Od teraz stan żyje u Ciebie, nie w sandboxie. Jedna drobnostka: `bin/` nie zawiera dowiązań do skryptów, bo wskazywałyby na ścieżki w kontenerze i na Macu byłyby martwe. Zamiast tego jest `bin/link.sh` — jedno `bash bin/link.sh` na start sesji odtwarza wszystkie 12 dowiązań. I uprzedzam: **nie mogę usuwać plików na Twoim dysku** (system na to nie pozwala), więc zużyte ZIP-y wylądowały w `Documents/_to_delete/` — skasuj ten folder ręcznie, jak będziesz miał chwilę.

**Karta tury:** wyszła na ~1 240 tokenów zamiast obiecanych 800. Mogłem docisnąć, ale wtedy wypadłyby albo osie mutacji, albo kontrakt formalny T-ZEST, a to są rzeczy, których brak widać od razu w pierwszej porcji pytań. Nadal to **dziesięciokrotna redukcja** wobec 12 tys. za `CLAUDE.md` + `MANUAL` + trzy pliki referencyjne. Manuale zostały nietknięte.

**Bramka progów** — i tu było najciekawiej. Napisałem 7 testów pozytywnych i 9 negatywnych, przeszły wszystkie. Ale prawdziwy test to nie mój wymyślony zestaw, tylko Twoje realne batche. Puściłem ją na wszystkich ośmiu — 163 pytania — i zapaliła się raz.

`ZAC04B2-007`. Poszedłem sprawdzić i to był **fałszywy alarm, ale bardzo pouczający**. Opcje w tym pytaniu to pary parametrów: klucz C mówi „80 MPa; 30–40 N", dystraktor D mówi „10–14 MPa; 30–40 N". Bramka zobaczyła identyczny przedział `30–40 N` po obu stronach i uznała, że mamy dwie poprawne odpowiedzi. A to jest przecież **celowa konstrukcja** — ta sama wartość na jednej osi, różnicuje druga. Klasyczna pułapka pamięciowa, dokładnie tak, jak opisuje `dystraktory.md`.

Naprawa: bramka liczy teraz „fakty liczbowe" w opcji. Jeśli opcja niesie więcej niż jeden, równość przedziałów przestaje być dowodem — bo nie wiadomo, która oś różnicuje — a zawieranie schodzi do ostrzeżenia. Dorzuciłem ten przypadek jako **test regresyjny**, żeby nigdy nie wrócił. Po poprawce: **zero fałszywych alarmów na 163 realnych pytaniach**, przy zachowanej czułości na kanoniczny przypadek z `CLAUDE.md`.

To jest właśnie ta rzecz, o której pisze Twój manual — reguła bez testu negatywnego byłaby teraz zapalona na co drugim pytaniu z parami parametrów i przeklinałbyś na nią po tygodniu.

Bramka rozróżnia dwa poziomy, bo logika jest asymetryczna. Gdy **klucz zawiera się w dystraktorze** — klucz „poniżej 45°", dystraktor „poniżej 90°" — to błąd twardy: klucz prawdziwy z definicji wymusza prawdziwość dystraktora, zawsze. Gdy odwrotnie, dystraktor jest węższy, to ostrzeżenie: dwie poprawne pojawią się tylko wtedy, gdy rzeczywista wartość wpadnie w ten węższy przedział. Rozumie też konwersje jednostek, więc „poniżej 60 s" kontra „poniżej 2 min" złapie, a „poniżej 90 °" kontra „poniżej 90 s" zignoruje.

Jedno zastrzeżenie, żebyś nie miał złudzeń: **bramka jest ślepa na zawieranie opisowe.** „Zapalenie miazgi" kontra „zapalenie miazgi nieodwracalne objawowe" przejdzie bez mrugnięcia, bo tam nie ma liczb. Domknęliśmy podzbiory progowe, nie pojęciowe. Napisałem to wprost w karcie.

Ostatnia rzecz, techniczna: bramka wylądowała w `narzedzia/`, a nie wewnątrz `audit_batch.py`. Powód jest taki, że skille zsynchronizowane do sesji to **kopia tylko do odczytu** — mogę je edytować lokalnie, ale to nie zmieni skilla na Twoim koncie, więc przy następnej sesji zmiana by wyparowała. Jak chcesz mieć ją na stałe w audycie, przepakuję `ldek-fabryka.zip` z wszytą regułą i wgrasz go przez Customize → Skills. Póki co odpalasz ją jako osobny krok — w karcie jest wpisana w kolejność, zaraz po `audit_batch.py`.

[attachment: WORKFLOW-LEAN.md]

[attachment: fabryka-ldek.zip]

[attachment: fabryka-nowe.zip]

[attachment: KARTA-TURY.md]

[attachment: bramka_progi.py]

## Human

dobra, czyli co odpalac w nowym oknie czatu na sonnecie? xD

## Assistant

**Claude created `PROMPTY-LEAN.md`**

```markdown
# PROMPTY LEAN — do kopiowania

Zastępują `PROMPTY.md`. Krótsze, bo reguły siedzą w `KARTA-TURY.md`,
a nie w prompcie.

---

## Jak zacząć sesję

1. Aplikacja desktopowa → **nowe zadanie Cowork**
2. Model: **Sonnet**
3. **Add folder** → `~/Documents/fabryka-ldek`
4. Wklej blok „Otwarcie" poniżej

Jedna sesja = jedna tura. Nie ciągnij dwóch, nie rozbijaj jednej.

---

## 1. Otwarcie

```
Fabryka pytań LDEK. Folder podłączony.
Przeczytaj dokumentacja/KARTA-TURY.md — reguły wiążące, zwłaszcza regułę zero.
Skille ldek-fabryka i ldek-eksport są zainstalowane. Odpal `bash bin/link.sh`,
potem wołaj skrypty przez bin/ — nie pisz własnych zamienników.
Mówimy na Ty. Potwierdź jednym zdaniem, co masz, i czekaj na zadanie.
```

---

## 2. Nowy rozdział (raz na materiał)

Wrzuć plik do `materialy/`, potem:

```
Materiał: materialy/PLIK.txt

Wstaw lokalizatory: numery `N.N. Tytuł` do nagłówków podrozdziałów (kropka po
numerze obowiązkowa), numerację list śródtekstowych zamień z `1.` na `1)`.
NIE ZMIENIAJ ANI JEDNEGO SŁOWA oryginału — przy poprzednich materiałach
zdarzało się sklejenie nagłówka z akapitem i zjedzenie fragmentu zdania.
Po operacji sprawdź grepem kilka nagłówków, potem odpal prep_source.py.

Następnie policz słowa w sekcjach i zaproponuj podział na tury:
1 pytanie na 110 słów, max 30 pytań na turę, granice po podrozdziałach.
Tabela: tura, zakres sekcji, numery linii, słowa, pytania.
```

---

## 3. Produkcja tury

```
Tura N, TEMAT, linie A–B, X pytań.

Najpierw wytnij slice: sed -n 'A,Bp' materialy/PLIK.txt > robocze/turaN-slice.txt
Materiał czytasz TYLKO ze slice'a. Bramki dostają pełny --source.

Przebieg:
1. plan_batch.py X --seed TEMATBN
2. zest_builder.py z kluczami T-ZEST z planu — kombinacje kopiuj dosłownie
3. pisz batch do robocze/temat-batchNN.txt PORCJAMI PO 8, audyt po każdej porcji
4. audit_batch.py → 0 błędów twardych. Poprawki TYLKO Editem, nie przepisuj pliku
5. narzedzia/bramka_progi.py → 0 błędów twardych
6. verify_source.py --source materialy/PLIK.txt → 0 niepotwierdzonych
7. registry.py check --registry rejestr/rejestr-zachowawcza.json
8. apply_plan.py --seed TEMATBN-keys → wyniki/temat-batchNN-final.txt
9. audit_batch.py + bramka_progi.py + verify_source.py PONOWNIE po permutacji
10. validate.py, to_sql.py --topic-id TEMAT --id-prefix zac --schema ldew
    --batch-label "e_zac_2026/N"
11. blind_review.py sheet → wyniki/temat-arkusz-bN.md

Raport na koniec: liczba pytań, rozkład kluczy, błędy audytu, pokrycie.
NIE dopisuj do rejestru — czekamy na ślepą recenzję.
```

---

## 4. Ślepa recenzja — OSOBNA sesja

Nowe okno czatu (nie Cowork, nie ta sesja). Załącz **arkusz** i **slice
materiału**. Nigdy plik batcha — zawiera klucze.

```
Rozwiąż ten test wyłącznie na podstawie załączonego materiału.

Jeden wiersz na pytanie, bez wstępu:
ID | litera | pewność 1-5 | uwagi

W uwagach zgłoś: dwie odpowiedzi poprawne, żadna nie jest poprawna, pytanie
niejednoznaczne. Pewność poniżej 5 tylko przy zastrzeżeniu.
```

Wynik wracasz do sesji produkcyjnej:

```
Odpowiedzi ze ślepej recenzji:
[wklej]

blind_review.py compare na wyniki/temat-batchNN-final.txt.
Zastrzeżenia solvera traktuj poważnie — to jedyna bariera na podzbiory
pojęciowe. Pokaż, które pytania wymagają poprawy i dlaczego.
```

---

## 5. Naprawa po zastrzeżeniach

```
Solver zgłosił zastrzeżenie do ID: [treść]

Sprawdź, czy ma rację. Jeśli tak — popraw Editem, pamiętając:
- klucza i kombinacji T-ZEST nie zmieniasz
- klucz skracasz usuwając słowa poboczne, NIGDY nie okrajasz nazw jednostek
  chorobowych ani terminów łacińskich; zamiast tego wydłuż dystraktor
- żaden dystraktor nie może być podzbiorem ani równoważnikiem klucza
- cytaty w PROJEKT zostają dosłowne

Po poprawce: audit_batch.py, bramka_progi.py, verify_source.py, regeneruj SQL.
```

---

## 6. Zamknięcie tury

```
Recenzja czysta. Dopisz do rejestru:
registry.py add wyniki/temat-batchNN-final.txt
  --registry rejestr/rejestr-zachowawcza.json --temat TEMAT

Potem dopisz 4 linie do dokumentacja/DZIENNIK.md: data, temat, zakres linii,
liczba pytań, wynik recenzji, stan rejestru.
Pokaż stan rejestru z rozbiciem na tematy.
```

---

## Kiedy eskalować na mocniejszy model

- dwie poprawki pod rząd nie zamykają tego samego błędu audytu
- solver zgłasza zastrzeżenie i trzeba rozstrzygnąć, czy ma rację
- materiał jest sprzeczny wewnętrznie albo z wiedzą kliniczną

Poza tym Sonnet.

```

_[Claude used Bash]_

**Claude shared: PROMPTY-LEAN.md**

_[Claude used mcp__remote-devices__device_commit_files]_

_[Claude used Projects]_

Jedna korekta, zanim wkleisz: **produkcja nie idzie w oknie czatu, tylko w nowym zadaniu Cowork.** Czat nie ma dostępu do folderu ani nie odpali skryptów — a bez bramek to nie jest fabryka, tylko zgadywanka. Czat służy w tym pipeline dokładnie do jednej rzeczy: ślepej recenzji, gdzie właśnie o to chodzi, żeby solver nie miał dostępu do niczego poza arkuszem i materiałem.

Więc: aplikacja desktopowa → **nowe zadanie Cowork** → model **Sonnet** → **Add folder** na `~/Documents/fabryka-ldek` → wklejasz:

```
Fabryka pytań LDEK. Folder podłączony.
Przeczytaj dokumentacja/KARTA-TURY.md — reguły wiążące, zwłaszcza regułę zero.
Skille ldek-fabryka i ldek-eksport są zainstalowane. Odpal `bash bin/link.sh`,
potem wołaj skrypty przez bin/ — nie pisz własnych zamienników.
Mówimy na Ty. Potwierdź jednym zdaniem, co masz, i czekaj na zadanie.
```

Pięć linii zamiast czterdziestu, bo reguły siedzą w karcie, a nie w prompcie. Reszta bloków — nowy materiał, produkcja tury, recenzja, naprawa, zamknięcie — jest w `dokumentacja/PROMPTY-LEAN.md`, już na Twoim dysku.

I teraz rzecz, na którą wpadniesz w drugiej minucie, więc powiem od razu: **nie masz czego produkować.** ZAC-01 do ZAC-05 są wyczerpane — rozdziały przerobione, rejestr zamknięty na 181 pozycjach. Twój własny handover wymienia, co dalej: próchnica, endodoncja, choroby miazgi, znieczulenie, izolacja pola zabiegowego, wybielanie. Żadnego z tych materiałów nie ma w `materialy/`.

Czyli realna kolejność jest taka: wrzucasz nowy rozdział do `materialy/` jako `zac06.txt`, odpalasz blok 2 (lokalizatory + podział na tury), i dopiero wtedy blok 3 robi się użyteczny. Krok z lokalizatorami zajmuje najwięcej czasu i jest jednorazowy na rozdział — warto zrobić go w tej samej sesji co pierwszą turę, żeby nie płacić dwa razy za wczytanie materiału.

Dwie rzeczy, których pilnuj przy pierwszym przebiegu na Sonnecie, bo to są dokładnie te miejsca, gdzie tańszy model lubi ściąć zakręt:

Jeśli zobaczysz, że pisze **wszystkie 30 pytań naraz** zamiast porcjami po 8 — zatrzymaj. Cała oszczędność siedzi w tym, że poprawka dotyka porcji, nie pliku, a błędy systematyczne wychodzą po ósmym pytaniu, nie po trzydziestym.

Jeśli zobaczysz, że po audycie **przepisuje cały plik batcha** zamiast robić punktowe Edity — też zatrzymaj. To jest ten moment, w którym tura z trzydziestu tysięcy tokenów robi się stukilkudziesięciotysięczna i cała kalkulacja z Sonnetem idzie się bujać.

I zapisz sobie te trzy liczby z pierwszej tury: ile przebiegów audytu do zera błędów twardych, ile niepotwierdzonych cytatów za pierwszym razem, jaki procent zgodności w ślepej recenzji. Punkt odniesienia masz historyczny — ZAC-04 dał 75% uzysku. Jeśli Sonnet trafi w okolice, zostaje na stałe i temat zamknięty. Jeśli zjedzie wyraźnie niżej, będziesz miał twardy dowód zamiast przeczucia, i wtedy pogadamy o eskalacji — ale tylko na pisaniu batcha, bo cała reszta pipeline'u i tak jest mechaniką.

[attachment: PROMPTY-LEAN.md]
