# Stan produkcji — ZAC-10 (Etiologia próchnicy, Kaczmarek)

Data startu: 2026-08-13. Sesja Cowork (chmura, `~/fabryka-ldek/`).

## Status: KOMPLETNE, SQL ZBIORCZY DOSTARCZONY — czeka WYŁĄCZNIE na decyzję o `registry.py add`

Cały rozdział 10 (`materialy/zac10.txt`, 8 podrozdziałów, 9584 słowa)
przerobiony na **84 pytania** w 4 turach. Miłosz przeprowadził ślepą
recenzję zbiorczego arkusza (osobna sesja/solver) i wkleił wynik: **100%
zgodności klucza na 82/84 rozwiązanych pytaniach, 0 rozbieżności** — żadne
pytanie nie zostało błędnie rozwiązane. Solver zgłosił 3 zastrzeżenia
techniczne (nie błędy klucza), wszystkie zdiagnozowane i naprawione — patrz
sekcja „Poprawki po ślepej recenzji" niżej.

**Po poprawkach wygenerowany i dostarczony Miłoszowi jeden zbiorczy SQL na
cały rozdział**: `wyniki/zac10-CALY-ROZDZIAL-final.sql` (`to_sql.py
--topic-id ZAC-10 --id-prefix zac-10 --schema ldew --batch-label
"e_zac_2026/caly-rozdzial"`, uruchomiony DOPIERO po `validate.py` na 84
gotowych pytaniach). Zweryfikowany programowo: 168 bloków `$S$` (84 trzony +
84 JSON-y opcji), 28 z nowymi liniami (= suma T-ZEST z 4 tur: 4+7+7+10), 0 z
84 bloków `$E$` z nową linią; 84 wiersze (`^    (`); nagłówek `-- BATCH:
e_zac_2026/caly-rozdzial · ZAC-10 · 84 pytania`.

**Dodatkowo, na wyraźne pytanie Miłosza „a jak tu z enterami?"**, sprawdzone
i potwierdzone (0 naruszeń), że wszystkie 28 bloków trzonów T-ZEST w tym SQL
mają: pustą linię przed `1)` oraz brak podwójnej pustej linii między kolejnymi
punktami 1–5 — to dokładnie te dwie reguły formatowania, które wyszły z
incydentu ZAC-09 (patrz `KARTA-TURY.md` / historia ZAC-09).

**Jedyny otwarty punkt: `registry.py add` dla całego rozdziału (84 pytania)
WCIĄŻ NIE WYKONANY.** Próba wywołania została zablokowana przez klasyfikator
Claude Code auto mode („Permission for this action was denied by the Claude
Code auto mode classifier. Reason: Blocked by classifier.") — nie było to
odrzucenie merytoryczne, tylko techniczna blokada narzędzia. Miłosz na „tak,
dawaj sql" odpowiedział w kontekście pytania o SQL, ale nie padło jednoznaczne
potwierdzenie dla samego kroku `registry.py add` (zgodnie z CLAUDE.md: „Nie
dopisuj do rejestru przed potwierdzoną ślepą recenzją" — recenzja JEST
potwierdzona i zaliczona, więc formalnie droga wolna, ale krok wymaga
świadomego uruchomienia przez kolejną sesję, najlepiej z jawnym potwierdzeniem
Miłosza w danej chwili, na wypadek gdyby klasyfikator znów zablokował próbę
automatyczną). **Kolejna sesja: zapytaj Miłosza wprost „mogę odpalić
`registry.py add` dla ZAC-10 (84 pytania)?" i dopiero po „tak" spróbuj — jeśli
klasyfikator znowu zablokuje, zgłoś to Miłoszowi i zapytaj, jak chce to
obejść (ręczne uruchomienie przez niego, inny sposób).**

## Materiał źródłowy

`materialy/zac10-raw.txt` → `materialy/zac10.txt` (lokalizatory wstawione,
`prep_source.py` zaliczony: 8 lokalizatorów, 9584 słowa, 100% znaków
drukowalnych). 5 list śródtekstowych zamienionych z `1.` na `1)` (linie
5-9, 24-28, 73-78, 135-139, 142-144 pliku surowego). Dwa nagłówki wbudowane
w środek akapitu („Podatność powierzchni zęba", „Rola fluoru") wydzielone
na osobną linię z lokalizatorem — bez zmiany ani jednego słowa oryginału
(kontrola: 9576→9584 słów w `split()`, różnica = dokładnie 8 nowych
tokenów lokalizatorów).

Lokalizatory (schemat jednopoziomowy, jak w ZAC-09):

| Lokalizator | Tytuł | ~słów |
|---|---|---|
| 10.1 | Wprowadzenie | 713 |
| 10.2 | Ekologia jamy ustnej i próchnica | 503 |
| 10.3 | Płytka nazębna, płytka bakteryjna (dental plaque) | 2475 |
| 10.4 | Rola węglowodanów pochodzących z diety | 2294 |
| 10.5 | Podatność powierzchni zęba | 172 |
| 10.6 | Ślina – skład i funkcje | 2185 |
| 10.7 | Rola fluoru | 967 |
| 10.8 | Czas | 235 |

Uwaga: „Tabela 10.1"/„Tabela 10.2" (podpisy tabel w źródle) nie kolidują
z lokalizatorami — regex `verify_source.py` wymaga, by linia zaczynała się
od cyfry, a „Tabela..." zaczyna się od litery.

## Podział na tury

Reguła: 1 pytanie / 110 słów, max 30 pytań/tura, cięcie tylko na granicy
podrozdziału.

| Tura | Podrozdziały | pytań | Status |
|---|---|---|---|
| 1 | 10.1–10.2 | 11 (ZAC10-001–011) | ✅ recenzja zaliczona |
| 2 | 10.3 | 22 (ZAC10-012–033) | ✅ recenzja zaliczona (1 poprawka: ZAC10-017) |
| 3 | 10.4–10.5 | 21 (ZAC10-034–054) | ✅ recenzja zaliczona (1 poprawka: ZAC10-043) |
| 4 | 10.6–10.8 | 30 (ZAC10-055–084) | ✅ recenzja zaliczona (1 poprawka: ZAC10-057) |

## Poprawki po ślepej recenzji (2026-08-13, po wklejeniu wyniku recenzji)

Solver rozwiązał 82/84 pytań ze 100% zgodnością klucza (0 rozbieżności —
żaden klucz nie okazał się błędny). Zgłosił 3 zastrzeżenia treściowe:

1. **ZAC10-017 (Tura 2) — BRAK, „wszystkie A–E dają się obronić"**.
   Przyczyna: materiał źródłowy zawiera pozorną wewnętrzną sprzeczność —
   główny akapit [10.3] precyzyjnie definiuje początkowych kolonizatorów
   błonki jako S. sanguinis/S. oralis/S. mitis i wprost koryguje dawne
   przekonanie o roli S. mutans („udowodniono, że stanowią tylko 2%
   początkowej flory paciorkowców"), ale osobny akapit podsumowujący
   „Etapy powstawania płytki" luźno wymienia „S. sanguinis, S. oralis,
   S. mitis oraz S. mutans" razem jako uczestników początkowej kolonizacji.
   Pytanie w formie „nieprawidłowo wymienionym kolonizatorem jest:" zderza
   się z tym drugim akapitem i traci jednoznaczność. **Fix**: przeformułowano
   trzon, żeby testował wyłącznie jednoznaczny, dobrze udokumentowany fakt
   („bakterie, które przez wiele lat błędnie uważano za istotną część
   początkowej flory, a które stanowią tylko ok. 2%") zamiast porównania
   „poprawnie/niepoprawnie wymieniony" — ten sam klucz (C — S. mutans), te
   same dystraktory, bez odwoływania się do dwuznacznego zdania źródła.
2. **ZAC10-043 (Tura 3) — DWIE, „a i c obronne"**. Przyczyna: pytanie
   wymagało trójstopniowego uszeregowania (owoce → chleb → słodycze), ale
   źródło [10.4] jednoznacznie ustala tylko dwie wartości liczbowe (owoce
   ~5 min, słodycze 15–20 min) i jedno zdanie względne o chlebie „czas
   przebywania... jest na ogół krótszy" — bez jawnego wskazania, krótszy
   OD CZEGO (z kontekstu zdania to najpewniej „krótszy niż słodycze", nie
   ma podstawy do ustalenia pozycji chleba względem owoców). Solver miał
   rację: źródło nie rozstrzyga, czy chleb jest szybszy czy wolniejszy od
   owoców. **Fix**: pytanie przebudowane z rankingu 3 kategorii na
   pojedynczy, jednoznacznie udokumentowany fakt mechanizmu — „dlaczego
   chleb i krakersy opuszczają jamę ustną szybciej niż twarde słodycze"
   (klucz: twarda konsystencja wymaga energicznego żucia, stymulującego
   wydzielanie śliny — dosłowny cytat z [10.4]), bez porównania do owoców.
3. **ZAC10-057 (Tura 4) — NIEJASNE, „mucyny bogate w prolinę" myli dwa
   składniki w jeden**. Przyczyna: stwierdzenie 1 w T-ZEST brzmiało
   „Mucyny bogate w prolinę oraz woda...", co czyta się jako JEDEN składnik
   („mucyny bogate w prolinę"), podczas gdy tabela źródłowa [10.6] wymienia
   TRZY odrębne składniki funkcji lubrykacyjnej: mucyny / bogate w prolinę
   glikoproteiny / woda. **Fix**: dodano przecinek i słowo „glikoproteiny",
   żeby jednoznacznie rozdzielić trzy składniki: „Mucyny, bogate w prolinę
   glikoproteiny oraz woda...". Treść merytoryczna (prawda/fałsz, klucz)
   bez zmian — to była czysto redakcyjna niejednoznaczność.

Wszystkie trzy poprawki naniesione zarówno w plikach `robocze/` (drafty),
jak i `wyniki/zac10-turaN-final.txt` (już po permutacji) oraz w zbiorczym
`wyniki/zac10-CALY-ROZDZIAL-final.txt`. Po poprawkach ponownie
uruchomione: `audit_batch.py` (0 błędów twardych na wszystkich 3
dotkniętych turach + na zbiorczym pliku), `verify_source.py` (0
niepotwierdzonych cytatów), `registry.py check` (brak kolizji),
`validate.py` (gotowe do eksportu). SQL i arkusze przeregenerowane dla
tur 2, 3, 4, dla pliku zbiorczego (`.txt`, `.sql`, `-arkusz.md`).

## Tura 1 — ZAC10-001–011

T-UZUP 4, T-OCEN 3, T-ZEST 4. Klucze a=3 b=2 c=2 d=2 e=2. Zakres: 10.1
Wprowadzenie (czynniki próchnicy, teoria Millera, dowody bakteryjnej/
zakaźnej etiologii, korelacja S. mutans–PUW, fruktozemia) + 10.2 Ekologia
jamy ustnej (okna infekcyjności, kolonizacja błony śluzowej vs zęba,
gatunki pionierskie, adaptacja bakterii).

Pełen pipeline zrealizowany. Po drodze złapany i naprawiony brak linii „B:
KLUCZ" w PROJEKT dla ZAC10-007, który blokował remapowanie PROJEKT po
permutacji (apply_plan.py wymaga kompletu 5 liter A–E w PROJEKT, inaczej
pomija remapping po permutacji opcji — **sprawdzaj to przy KAŻDYM batchu
przed apply_plan**).

Pliki: `robocze/zac10-t1-batch01.txt`, `wyniki/zac10-tura1-final.txt/.sql/-arkusz.md`.

## Tura 2 — ZAC10-012–033

T-UZUP 9, T-OCEN 6, T-ZEST 7. Klucze a=5 b=5 c=4 d=4 e=4. Zakres: 10.3
Płytka nazębna (etapy powstawania, błonka nabyta, skład i struktura
płytki, początkowi kolonizatorzy, sukcesja tlenowo-beztlenowa, transport
cukru — PEP-PTS i transport aktywny, polisacharydy zewnątrz-/
wewnątrzkomórkowe, mechanizmy ochrony przed toksycznością cukru, pH
krytyczne dla poszczególnych tkanek zęba, kwasy końcowe metabolizmu).

Pipeline pełny, z dwiema rundami poprawek audytu (13 błędów twardych przy
pierwszym audycie — głównie odwołania do „materiału" w WYJAŚNIENIE, kilka
kluczy będących najdłuższą/najkrótszą opcją, jeden błąd niezgodności opisu
mutacji w PROJEKT C dla ZAC10-020 — poprawione na „podmiana pozycji 5 na
2, 4"). Przed permutacją wykryty i naprawiony (przez skrypt kontrolny)
brakujący wpis „D: KLUCZ" w PROJEKT dla ZAC10-021 — ten sam typ błędu co
w Turze 1. Po `verify_source.py` złapane i naprawione 2 cytaty z doklejoną
komentarzem poza cudzysłowem (ZAC10-012 fałsz 1, ZAC10-032 fałsz 1) —
parser bierze wszystko po lokalizatorze do końca „fałsz"-segmentu jako
cytat, więc komentarz musi być PRZED cudzysłowem albo w ogóle poza nim, nie
po nim w tym samym segmencie.

**Po ślepej recenzji naprawiono ZAC10-017** (patrz sekcja „Poprawki po
ślepej recenzji" wyżej) — przeformułowany trzon, bez zmiany klucza/opcji.

Pliki: `robocze/zac10-t2-batch01.txt`, `wyniki/zac10-tura2-final.txt/.sql/-arkusz.md`.

## Tura 3 — ZAC10-034–054

T-UZUP 8, T-OCEN 6, T-ZEST 7. Klucze a=5 b=4 c=4 d=4 e=4. Zakres: 10.4
Rola węglowodanów pochodzących z diety (krzywa Stephana i pH krytyczne,
eksperyment Kite'a 1950, badanie Hopewood House, laktoza/wapń/fosforany
mleka ludzkiego vs krowiego, badanie Vipeholm, klasyfikacja cukrów
fermentujących, próchnicotwórczość sacharozy, surowa vs gotowana skrobia,
cukry wewnętrzne/mleczne/NME, oral sugar clearance, mechanizm ochronny
mleka, Turku Sugar Study, retencyjne czynniki miejscowe, sorbitol vs
ksylitol, mieszanina skrobi i sacharozy, modyfikatory dietetyczne —
fosforany/sery/polifenole) + 10.5 Podatność powierzchni zęba (miejsca
retencyjne, kolonizacja bakteryjna guzków/bruzd/powierzchni stycznych/
korzenia/aparatów ortodontycznych).

Pierwszy audyt: 17 błędów twardych. Oprócz standardowych (klucz najdłuższą
opcją — ZAC10-034/041/044/049; niezgodny opis mutacji w PROJEKT dla
ZAC10-040) trafiły się dwa nowe typy problemów specyficzne dla T-ZEST:

1. **Błąd batchowy „pozycja N jest prawdziwa w zbyt małym odsetku pytań
   T-ZEST"** — `audit_batch.py` liczy, wśród pytań T-ZEST których KLUCZ
   da się sprowadzić do gołej listy liczb (czyli z pominięciem kluczy typu
   „wszystkie wymienione"/„tylko N"), jak często każda z pozycji 1–5 jest
   prawdziwa, i wymaga równomiernego rozkładu (odchylenie od średniej
   ≤ max(1.5, 0.35×średnia)). Przy pierwszym przebiegu `zest_builder.py`
   pozycja 3 wypadła prawdziwa tylko w 1 z 5 kwalifikujących się pytań —
   **to nie da się naprawić przestawianiem treści w obrębie jednego
   pytania** (przypisanie treści do numeru pozycji jest dowolne, ale ZBIÓR
   numerów, które mają być prawdziwe, jest wiążący z combo). Rozwiązanie:
   odpalić `zest_builder.py` ponownie z innym `--seed` dla tych samych
   pozycji/kluczy z planu, sprawdzić ręcznie rozkład nasycenia pozycji
   1–5 w wydruku „kontrola batcha", i dopiero gdy jest równomierny —
   przepisać dotknięte pytania (5 z 7: ZAC10-040/042/048/053/054) pod nowe
   kombinacje, zachowując oryginalne fakty źródłowe, tylko z innym
   przypisaniem do liter A–E i innym zestawem numerów pozycji true/false.
2. **„Wykręt" w uzasadnieniu fałszywości** — w ZAC10-053 stwierdzenie 1
   było w rzeczywistości PRAWDZIWE wobec źródła (nieudane próby dodawania
   fosforanów do sacharozy), a ja oznaczyłem je jako „fałsz" z komentarzem
   „stwierdzenie prawdziwe, ale nie należy do kombinacji" — audyt to łapie
   wprost („jeśli stwierdzenie jest prawdziwe wobec źródła, to maska jest
   zła, a nie stwierdzenie do wyłączenia z zestawu"). Fix: zastąpić treść
   pozycji 1 inną, faktycznie fałszywą treścią z tego samego wątku
   tematycznego (fosforany rzekomo skutecznie wiążące się z zębem) zamiast
   próbować „wytłumaczyć" prawdziwe stwierdzenie jako fałszywe.

Dodatkowo złapane i naprawione: dwie linie „dowód:" z elipsą `(...)`
łączącą nieciągłe fragmenty źródła (ZAC10-034, ZAC10-047) — CLAUDE.md
zakazuje elips w cytatach PROJEKT wprost; naprawa: znaleźć w źródle
faktycznie ciągły fragment obejmujący potrzebną treść zamiast sklejać
dwa oddalone zdania.

**Po ślepej recenzji naprawiono ZAC10-043** (patrz sekcja „Poprawki po
ślepej recenzji" wyżej) — pytanie przebudowane z niejednoznacznego
trójstopniowego rankingu na pojedynczy, jednoznaczny fakt mechanizmu,
klucz pozostał na literze A.

Weryfikacja formatowania SQL: 42 bloki `$S$` (21 trzonów + 21 JSON-ów
opcji), dokładnie 7 z nowymi liniami (= liczba pytań T-ZEST), 0 z 21
bloków `$E$` z nową linią.

Pliki: `robocze/zac10-t3-batch01.txt`, `wyniki/zac10-tura3-final.txt/.sql/-arkusz.md`.

## Tura 4 — ZAC10-055–084 (ostatnia tura rozdziału)

T-UZUP 12, T-OCEN 8, T-ZEST 10. Klucze a=6 b=6 c=6 d=6 e=6 (idealnie
zbalansowane). Zakres: 10.6 Ślina – skład i funkcje (dwuetapowe usuwanie
węglowodanów, klasyfikacja czynników antybakteryjnych nieimmunologiczne/
immunologiczne, tabela funkcji śliny, różnicowanie gruczołu podżuchwowego
i podjęzykowego, próchnica kwitnąca po radioterapii, bufory
dwuwęglanowo-fosforanowe, wartości liczbowe produkcji śliny, hiposaliwacja
vs kserostomia, mechanizm wzrostu wydzielania przy żuciu/mowie, ochronna
funkcja śliny wobec uzębienia, system ślinowej peroksydazy, mechanizmy
nieimmunologicznych czynników antybakteryjnych, nazwy przewodów
wyprowadzających, kategorie szybkości wydzielania, kontrast śliny
spoczynkowej/stymulowanej, kontrast przyusznicy i gruczołów podniebiennych,
leki jako przyczyna hiposaliwacji, przyczyny ogólnoustrojowe vs miejscowe,
zespół Sjögrena) + 10.7 Rola fluoru (mechanizmy przederupcyjne w
amelogenezie, miejscowy mechanizm hamowania demineralizacji, oddziaływanie
miejscowe na szkliwo, warunki powstawania CaF2, hamowanie wzrostu bakterii
płytki, zmiana poglądu endogenny→miejscowy, zawartość fluoru w warstwach
szkliwa, dynamika stężenia fluoru po pastowaniu, próg remineralizacji) +
10.8 Czas (dynamiczna równowaga de-/remineralizacji — kariostaza, wpływ
czynników modyfikujących na czas trwania próchnicy).

**Nowe ustalenie techniczne wykorzystane przy pisaniu**: `apply_plan.py`
liczy WŁASNY, niezależny docelowy rozkład kluczy (funkcje
`target_distribution()`/`assign()`, linie 1-90) i przelicza litery dla
wszystkich pytań „ruchomych" (nie-T-ZEST) niezależnie od tego, jaką literę
miały w draftcie — więc dla T-UZUP/T-OCEN literę klucza w draftcie można
dowolnie ustawić (np. zawsze A), bo i tak zostanie przestawiona. Dla
T-ZEST `apply_plan.py` jawnie pomija przestawianie (wykrywa po wzorcu
`^\s*\d\)\s`) — tam litera i treść muszą dokładnie odpowiadać
`zest_builder.py`.

**Pułapka, na którą warto uważać**: batch został najpierw napisany z
kluczem zawsze na literze A (zgodnie z powyższym ustaleniem) — ale
`audit_batch.py` w KROKU 4 (przed `apply_plan.py`) liczy realny rozkład
liter W DRAFCIE, nie docelowy, więc 22/30 pytań z kluczem „a" wywołało
twarde błędy (rozkład poza 15–25%, 9 identycznych kluczy pod rząd) —
**rozkład liter w draftcie musi już być zbalansowany, nawet jeśli
`apply_plan.py` i tak go przeliczy na nowo**. Naprawiono skryptem
zamieniającym parami literę A z docelową literą (tekst opcji + linia
PROJEKT), zaplanowanym ręcznie tak, by końcowy rozkład (uwzględniając
sztywne litery T-ZEST z `zest_builder.py`) wyszedł 6/6/6/6/6 bez 3
identycznych liter pod rząd.

**Pułapka narzędziowa przy pisaniu własnego skryptu zamieniającego
litery**: dzielenie pliku batcha po separatorze `"\n---\n"` zostawia
tzw. osierocony wiodący `\n` na początku KAŻDEGO bloku poza pierwszym
(bo prawdziwy separator w pliku to `"\n\n---\n\n"`, a `"\n---\n"` jest
tylko jego podłańcuchem) — jeśli potem szukasz `ID:` regexem z `^` bez
`re.MULTILINE`, dopasuje się TYLKO w pierwszym bloku, a wszystkie kolejne
zostaną po cichu pominięte (bez błędu, bez ostrzeżenia — `continue` w
pętli). Efekt: skrypt „się wykonał", ale zmienił tylko jedno pytanie z
szesnastu. Naprawa: albo `re.search(r"ID: ...")` bez `^`, albo
`re.MULTILINE`. **Zawsze zweryfikuj wynik takiego skryptu programowo**
(np. wypisz klucz każdego ID po operacji) zamiast ufać brakowi wyjątku.

**Wzorzec „długiej pułapki" dla pytań kontrastowych (T-OCEN)**:
`audit_batch.py` traktuje remis kluczowej opcji z najdłuższą jako TAKI SAM
twardy błąd jak unikalną przewagę („twardy błąd (także przy remisie: nadal
jest cue)") — więc przy pytaniach typu „który opis poprawnie kontrastuje
X i Y" (klucz musi opisać OBA elementy kontrastu, więc jest z natury
dłuższy niż jednozdaniowe dystraktory) jedynym skutecznym fixem jest
wydłużenie JEDNEGO dystraktora ponad długość klucza (nie skracanie klucza
— traci precyzję), zgodnie z regułą CLAUDE.md „jeśli klucz jest długi
przez samą nazwę/treść, wydłuż dystraktor". Dotknęło to 8 pytań w tej
turze (ZAC10-055/058/059/060/062/069/071/072/079/081) — każde naprawione
fabrykowanym, ale wiarygodnie brzmiącym rozwinięciem jednego dystraktora
(oznaczonym w PROJEKT jako „(długa pułapka)" gdzie dotyczyło).

**Po ślepej recenzji naprawiono ZAC10-057** (patrz sekcja „Poprawki po
ślepej recenzji" wyżej) — czysto redakcyjne doprecyzowanie stwierdzenia 1
w T-ZEST (rozdzielenie „mucyny" i „bogate w prolinę glikoproteiny" jako
odrębnych składników), bez zmiany prawda/fałsz ani klucza.

Weryfikacja formatowania SQL: 60 bloków `$S$` (30 trzonów + 30 JSON-ów
opcji), dokładnie 10 z nowymi liniami (= liczba pytań T-ZEST), 0 z 30
bloków `$E$` z nową linią.

Pliki: `robocze/zac10-t4-batch01.txt`, `wyniki/zac10-tura4-final.txt/.sql/-arkusz.md`.

## Zbiorczy arkusz i SQL na cały rozdział (DOSTARCZONE)

`wyniki/zac10-CALY-ROZDZIAL-final.txt` — konkatenacja czterech
`wyniki/zac10-turaN-final.txt` w kolejności tur (separator ujednolicony do
`\n\n---\n\n`), 84 pytania, ID 001–084 bez luk i duplikatów. Zawiera już
wszystkie 3 poprawki po recenzji. `audit_batch.py` 0 błędów twardych
(jedyne ostrzeżenie widoczne dopiero na złączonym zbiorze: powtórzone maski
prawda/fałsz między pytaniami T-ZEST z różnych tur — informacyjne, nie
błąd), `verify_source.py` 148/148 cytatów potwierdzonych, `registry.py
check` brak kolizji. Arkusz: `wyniki/zac10-CALY-ROZDZIAL-arkusz.md`.

**SQL zbiorczy wygenerowany i dostarczony Miłoszowi**:
`wyniki/zac10-CALY-ROZDZIAL-final.sql`, przez `to_sql.py --topic-id ZAC-10
--id-prefix zac-10 --schema ldew --batch-label "e_zac_2026/caly-rozdzial"`.
To JEDYNY SQL, którego Miłosz powinien użyć do importu tego rozdziału —
pliki per-tura (`zac10-turaN-final.sql`) NIE powinny być importowane osobno,
bo `to_sql.py` liczy nowe ID przy odpalaniu w Supabase i podwójny import
(per-tura + zbiorczy, albo zbiorczy uruchomiony dwa razy) stworzy duplikaty
— dokładnie ten sam mechanizm, co incydent ZAC-09.

Formatowanie SQL zweryfikowane dwuetapowo: (1) standardowa kontrola
`$S$`/`$E$` (0 z bloków WYJAŚNIENIE z nową linią, liczba trzonów T-ZEST z
nową linią = 28 = suma z 4 tur), (2) na wyraźne pytanie Miłosza „a jak tu z
enterami?" — kontrola pustej linii przed `1)` i braku podwójnej pustej linii
między punktami 1–5 we wszystkich 28 blokach T-ZEST: **0 naruszeń**.

## Wynik ślepej recenzji (dosłowny, wklejony przez Miłosza 2026-08-13)

`robocze/zac10-recenzja-odpowiedzi.txt` — 84 wiersze odpowiedzi solvera
(litera + pewność 1–5 + notatka), sprawdzone `blind_review.py compare`:
82/84 rozwiązanych, **100% zgodności klucza (0 rozbieżności)**, 3
zastrzeżenia treściowe (BRAK/DWIE/NIEJASNE) — wszystkie zdiagnozowane
i naprawione, patrz wyżej. Brak żadnych low-confidence trafień (wszystkie
odpowiedzi solvera miały pewność 4–5/5).

## Nawyk sprawdzony w Turze 1–2 — kontrola przed apply_plan

Przed każdym `apply_plan.py` warto odpalić szybki skrypt kontrolny, że
każde pytanie ma w bloku PROJEKT dokładnie 5 linii liter A–E (w tym jedną
„KLUCZ") — inaczej `apply_plan.py` po cichu pomija remapping tego pytania
po permutacji opcji i PROJEKT zostaje niespójny z widocznymi opcjami.
Ten błąd nie jest łapany przez `audit_batch.py` PRZED permutacją (bo wtedy
liczba liter jest kompletna), tylko PO niej.

## Nawyk sprawdzony w Turze 3 — saturacja pozycji w T-ZEST i zakaz wykrętów

Jeśli `audit_batch.py` zgłasza błąd batchowy o nierównomiernej saturacji
pozycji w T-ZEST, nie próbuj naprawiać go przestawianiem treści wewnątrz
pojedynczego pytania — zbiór prawdziwych numerów pozycji jest wiążący z
kombinacji `zest_builder.py`. Zamiast tego wygeneruj kombinacje ponownie
z innym `--seed` (te same pozycje/klucze z planu) i sprawdź w wydruku
narzędzia „kontrola batcha → saturacja pozycji", czy rozkład jest bliski
średniej, ZANIM przepiszesz pytania pod nowe kombinacje.

Przy T-ZEST nigdy nie tłumacz prawdziwego stwierdzenia jako „fałszywego,
bo nie wchodzi w skład kombinacji" — audyt to wykrywa jako wykręt. Każda
pozycja oznaczona jako fałszywa w kombinacji musi mieć treść, która jest
naprawdę fałszywa wobec źródła.

Cytaty w PROJEKT (`dowód:`, `granica:`, `fałsz: N — ...`) nie mogą zawierać
elipsy `(...)` łączącej nieciągłe fragmenty źródła — to prosta reguła z
CLAUDE.md, łatwa do przeoczenia przy budowaniu `dowód:` z kilku
rozproszonych faktów. Szukaj w źródle jednego ciągłego fragmentu zamiast
sklejać.

## Nawyk sprawdzony w Turze 4 — rozkład kluczy w draftcie i „długa pułapka"

`apply_plan.py` przelicza litery kluczy dla pytań nie-T-ZEST niezależnie
od drafta, ALE `audit_batch.py` w kroku 4 (przed apply_plan) i tak wymaga
zbalansowanego rozkładu W DRAFCIE — nie licz na to, że „apply_plan i tak
to naprawi", bo audyt na wcześniejszym kroku zablokuje przed dotarciem
tam. Planuj rozkład liter drafta ręcznie (uwzględniając sztywne litery
T-ZEST) tak, by już na starcie wyszło blisko 6/6/6/6/6 (przy 30 pytaniach)
bez 3 identycznych liter pod rząd.

Przy pisaniu pomocniczych skryptów operujących na blokach pytań (split po
`"---"`) pamiętaj, że separator w pliku to `"\n\n---\n\n"`, nie
`"\n---\n"` — dzielenie po krótszym wzorcu zostawia osierocony `\n` na
początku bloków 2+, co cicho psuje dopasowania regexów z `^` bez
`re.MULTILINE`. Zawsze zweryfikuj efekt takiego skryptu programowo (np.
wypisz stan po operacji dla wszystkich ID), zamiast ufać brakowi wyjątku.

Przy pytaniach T-OCEN typu „który opis poprawnie kontrastuje X i Y" klucz
jest z natury dłuższy niż jednozdaniowe dystraktory (musi opisać oba
elementy kontrastu) — `audit_batch.py` karze to jako twardy błąd nawet przy
remisie długości. Jedyny bezpieczny fix: wydłużyć jeden dystraktor ponad
długość klucza fabrykowanym, ale wiarygodnym rozwinięciem („długa
pułapka"), a nie skracać klucz kosztem precyzji merytorycznej.

## Nawyk sprawdzony po ślepej recenzji — czego szukać przy BRAK/DWIE/NIEJASNE

`blind_review.py compare` z plikiem odpowiedzi w formacie `ID | litera |
pewność | notatka` (litery spoza A–E, np. „-", są traktowane jako brak
odpowiedzi — flaga BRAK/DWIE/NIEJASNE trzeba więc czytać z kolumny notatki,
nie z rozbieżności klucza). Trzy zdiagnozowane w tej turze przypadki miały
wspólny mianownik: **żaden nie był błędem klucza** — wszystkie wynikały z
tego, że pytanie dawało się rozstrzygnąć na wiele sposobów z powodu (a)
niejednoznaczności w samym materiale źródłowym (dwa akapity różnie
opisujące to samo zjawisko — ZAC10-017), (b) wymuszenia porównania,
którego materiał wprost nie ustala (ranking 3 kategorii przy tylko 2
jednoznacznych wartościach liczbowych — ZAC10-043), (c) niejednoznacznego
sformułowania treści stwierdzenia mieszającego dwa odrębne elementy w
jeden (ZAC10-057). **Ogólna zasada**: przy BRAK/DWIE nie próbuj bronić
istniejącego sformułowania — sprawdź źródło pod kątem literalnej podstawy
dla KAŻDEGO elementu pytania (w tym relacji między dystraktorami, nie
tylko samego klucza), i jeśli materiał czegoś wprost nie rozstrzyga,
przebuduj pytanie tak, by testowało wyłącznie to, co jest jednoznacznie
udokumentowane.

## Konwencja ID/SQL dla tego tematu

`to_sql.py --topic-id ZAC-10 --id-prefix zac-10 --schema ldew
--batch-label "e_zac_2026/t10-turaN"` — analogicznie do ZAC-09
(`zac-09-NNN`), więc tu: `zac-10-NNN`. Dla zbiorczego pliku label
`"e_zac_2026/caly-rozdzial"` (patrz wyżej).

## Uwaga na przyszłość — ryzyko duplikatów (patrz incydent ZAC-09)

`to_sql.py` liczy nowe ID przy odpalaniu w Supabase (`MAX(id)+N`), nie przy
generowaniu pliku. **Rozdział 10 ma komplet 4 tur (84 pytania), przeszedł
ślepą recenzję ze 100% zgodnością klucza, ma 3 zdiagnozowane poprawki
treściowe naniesione, ma gotowy i dostarczony zbiorczy SQL
(`zac10-CALY-ROZDZIAL-final.sql`) i formatowanie zweryfikowane (enter-y w
T-ZEST, brak enter-ów w WYJAŚNIENIE). Jedyny brakujący krok:
`registry.py add` — zablokowany raz przez klasyfikator auto mode, wymaga
jawnego potwierdzenia Miłosza w danej sesji przed ponowną próbą.** Import do
Supabase: WYŁĄCZNIE `zac10-CALY-ROZDZIAL-final.sql`, dokładnie raz — nie
importować plików per-tura osobno.
