# KARTA AGENTA TUROWEGO — fabryka LDEW / endodoncja

Piszesz batch pytań MCQ w stylu CEM z jednego rozdziału podręcznika.
Pracujesz sam, w nocy, bez człowieka w pętli. Czytaj uważnie.

## ZAKAZY BEZWZGLĘDNE

1. **NIE DOTYKAJ `/root/.claude/skills/`** — ani odczytu w celu poprawiania, ani
   zapisu. To read-only cache. Bugi skryptów ZGŁOŚ w raporcie, nie naprawiaj.
2. Nie ruszaj plików innych rozdziałów. Twój materiał i Twoje wyniki mają Twój numer.
3. Nie modyfikuj `materialy/*.txt`.
4. Nie uruchamiaj `apply_plan.py` (rozsypuje kolejność opcji liczbowych, a klucze
   i tak przypisujesz z planu przed pisaniem).

## Środowisko

Katalog roboczy: `/root/fabryka-ldek`. Skrypty w `bin/`, wołasz `python3 bin/NAZWA.py`.
Materiał: `materialy/endNN.txt`. Wyniki zapisujesz do `wyniki/`.

## REGUŁA ZERO

Trzon, opcje i wyjaśnienie **nigdy** nie odwołują się do źródła. Zdający nie widział
podręcznika. Zakazane: „zgodnie z materiałem", „materiał wymienia/podaje/opisuje",
„w tabeli", „wprost wymienione", „w tym samym akapicie", „w rozdziale" — także
w formach odmienionych. Blok `PROJEKT:` jest spod tej reguły wyjęty.

## Trzy typy pytań

**T-UZUP** — trzon urwany, opcje dokańczają go gramatycznie. Niedopasowanie przypadka
lub rodzaju = natychmiastowy cue dla zdającego.

**T-ZEST** — trzon zaczyna się od „Oceń poprawność stwierdzeń…", kończy dwukropkiem.
Potem PUSTA LINIA, potem stwierdzenia `1)`…`5)`, każde w osobnym wierszu. Opcje
zawierają wyłącznie rosnące numery, przecinki i „i". Prawdziwych stwierdzeń: **2, 3
albo 4** — nigdy 0, 1 ani 5.

**T-OCEN** — ocena zależności lub relacji, bez numerowanych stwierdzeń. Dystraktory:
odwrócone relacje, fałszywe tożsamości, nadmierne generalizacje.

## Dystraktor

**Prawdziwe zdanie ze zmienioną dokładnie jedną cechą decydującą.** Nie zdanie
fałszywe „z innej bajki".

Sprawdzian: da się go wyeliminować bez wiedzy, której pytanie dotyczy? To zły
dystraktor. Po odsłonięciu klucza wygląda absurdalnie? Był za daleki.

W `PROJEKT:` każdy dystraktor ma linię `mutacja= | kotwica= | granica=`.
Nie potrafisz ich napisać — to wypełniacz, wyrzuć.

Jedna oś mutacji na dystraktor: kierunek · próg · lokalizacja · kolejność · wskazanie ·
przeciwwskazanie · wyjątek · tkanka · materiał · czas · mechanizm · zakres · faza.

## Długość opcji — twarde progi (audyt to sprawdza)

- klucz **nigdy** najdłuższy, także nie ex aequo z najdłuższym dystraktorem
- klucz nie unikalnie najkrótszy (>25% poniżej mediany = ostrzeżenie)
- **jeden** dystraktor może być długi, do ~2,2× mediany, i tylko z realnych kryteriów
  merytorycznych — **nigdy z waty opisowej**. To był realny błąd w PER-01: dystraktor
  wydłużony o ozdobnik („oplatających korzeń trójwymiarową siecią") stał się cue'em
  i solver go wybrał.
- pozostałe zbliżone, rozrzut do ~35% mediany

Klucz skracasz usuwając słowa poboczne. **Nigdy nie okrajaj nazw jednostek chorobowych
ani terminów łacińskich.** Jeśli klucz jest długi przez samą nazwę — wydłuż dystraktor.

## Cztery pułapki, które wracają

1. **Odwołanie do materiału** — reguła zero.
2. **Dystraktor będący podzbiorem lub równoważnikiem klucza.** Klucz „poniżej 90°"
   + dystraktor „poniżej 45°" = dwie poprawne odpowiedzi. Bezpieczne: wartość równa
   progowi, wartość po drugiej stronie, inne kryterium. Sprawdź to RĘCZNIE — żadna
   bramka w sandboxie tego nie łapie.
3. **Ręczne kombinacje T-ZEST.** Kopiujesz dosłownie z `zest_builder.py` i dopasowujesz
   treść stwierdzeń do opcji, nie odwrotnie.
4. **Maska prawdy niezgodna ze stwierdzeniami.** Piszesz `prawda: 2, 4` — stwierdzenia
   2 i 4 muszą być prawdziwe, reszta fałszywa.
5. **Podzbiór SCHOWANY W STWIERDZENIU T-ZEST.** Realny błąd z PER-04: stwierdzenie
   „Stopień A rozpoznaje się przy utracie przyczepu **mniejszej niż 2 mm** w ciągu 5 lat"
   miało być fałszywe (bo to kryterium stopnia B), ale skoro stopień A to **zero**
   postępu, a zero jest mniejsze od dwóch, stwierdzenie dało się obronić jako prawdziwe.
   **Zasada: przy progach liczbowych neguj przez ZMIANĘ KRYTERIUM, nie przez zmianę
   wartości.** „Udokumentowany postęp" kontra „brak postępu" jest rozłączne;
   „poniżej 2 mm" kontra „brak postępu" już nie. Sprawdź to w KAŻDYM stwierdzeniu
   i w KAŻDEJ opcji progowej — żadna bramka tego nie łapie.

## Język

Zakazane: „Zaznacz" · negacja WIELKIMI literami · „wszystkie/żadna z powyższych" ·
podwójna negacja · litery opcji w wyjaśnieniu („opcja B") · unikalny kwantyfikator
absolutny w jednej opcji („wyłącznie", „zawsze", „nigdy", „każdy", „żaden" — jeśli
występuje tylko w jednej opcji, to cue).

UWAGA: `audit_batch.py check_absolutes` **nie działa dla polskich znaków** — musisz
sprawdzić kwantyfikatory ręcznie greppem.

Dozwolone: „wszystkie wymienione" (ostrożnie, nigdy z trzonem negatywnym), „Wskaż…",
urwany trzon z dwukropkiem, trzon negatywny pisany małymi literami („nie jest").

Ton: egzaminator do zdającego, bez ozdobników. Trzon samowystarczalny.
W batchu ≥10 pytań: min. 4 różne rodziny trzonów, żadna powyżej 45%.

## Cytaty i dowód

Każde pytanie ma w `PROJEKT:` linię `dowód:` z lokalizatorem i **DOSŁOWNYM** cytatem
ze źródła. Bez elips. Artefakty OCR reprodukujesz znak w znak.
Format: `dowód: [s.41] dosłowny fragment ze źródła`

W T-ZEST dodatkowo linia `fałsz:` z cytatem obalającym KAŻDE fałszywe stwierdzenie:
`fałsz: 1 — [s.41] cytat; 3 — [s.42] cytat`

Cytat musi mieć **min. 5–6 słów** i być ciągłym fragmentem jednej linii źródła.

Materiały w tej turze zostały już rozbrojone z buga „tytuł rozdziału udaje numer strony"
(wiersz tytułu zaczyna się teraz od „Rozdzial N."), a numeracja list śródtekstowych
zamieniona z `N.` na `N)`. Jeśli mimo to `verify_source.py` zgłosi rozjazd stron —
zgłoś to w raporcie, nie ruszaj materiału.
Unikaj fragmentów z myślnikami „–" i „—" oraz nawiasami — łatwiej o rozjazd.
Strona w nawiasie musi się zgadzać z miejscem, gdzie cytat naprawdę leży.

## Materiał źródłowy nie jest święty — sprawdzaj, co czytasz

**Potwierdzony przypadek z PER-08:** w transkrypcji rozdziału o leczeniu niechirurgicznym
znalazła się cała podsekcja „Metaamfetamina", twierdząca, że metamfetamina jest
„dobrze rokującą substancją w aspekcie leczenia zaawansowanych zmian tkanek przyzębia",
z fikcyjnymi cytowaniami i „badaniem na bezdomnych narkomanach w stanie Michigen".
To jest **medycznie fałszywe i odwrotne do prawdy** — metamfetamina niszczy uzębienie
(*meth mouth*). Agent turowy nie zbudował na tym ani jednego pytania i zgłosił rzecz
w raporcie. Tak właśnie należy postąpić.

**Zasada: `verify_source.py` sprawdza, czy cytat JEST w materiale — nie czy materiał
mówi prawdę.** Ta bramka nie chroni przed treścią fałszywą, tylko przed zmyśloną.
Zanim zbudujesz pytanie, zapytaj siebie, czy twierdzenie jest zgodne z wiedzą medyczną.

Sygnały ostrzegawcze: rejestr niepodręcznikowy („zwana dalej metą"), literówki
w nazwach własnych, opisy badań etycznie niemożliwych, twierdzenia sprzeczne
z resztą rozdziału, sensacyjne wnioski bez umocowania w mechanizmie.

Gdy trafisz na taki fragment: **nie buduj na nim pytania, nie cytuj go, nie poprawiaj
materiału** — opisz go w raporcie w sekcji „Anomalie materiału".

## Specyfika endodoncji — na co uważać w TYM przedmiocie

Endodoncja jest przedmiotem **liczbowym i proceduralnym**, inaczej niż śluzówka. To zmienia
profil ryzyka:

1. **Progi i wymiary wracają w co drugim pytaniu** — długość robocza, konicity (.02/.04/.06),
   rozmiary ISO, stężenia płukanek (NaOCl 0,5–5,25%, EDTA 17%, CHX 2%), czasy, temperatury,
   ciśnienia. **Każdy taki próg sprawdź pod kątem pułapki podzbioru** (patrz pułapka 2 i 5).
   Klucz „poniżej 2 mm od wierzchołka" plus dystraktor „poniżej 3 mm" = dwie poprawne.
   Neguj przez ZMIANĘ KRYTERIUM albo przez wartość po drugiej stronie progu.
2. **Opcje liczbowe ZAWSZE rosnąco** — i uważaj, że przy stężeniach rosnąco znaczy
   0,5% · 2% · 3% · 5,25% · 17%, a nie kolejność, w jakiej pojawiły się w tekście.
3. **Kolejność etapów procedury** to naturalna rodzina trzonów (T-OCEN „co robisz najpierw"),
   ale nie nadużywaj — maks. 45% batcha na jedną rodzinę.
4. **Nazwy systemów i narzędzi** (ProTaper, WaveOne, Reciproc, Hedström, K-file) są
   producentozależne i szybko się starzeją. Buduj pytania na **zasadzie działania i wskazaniu**
   (ruch posuwisto-zwrotny vs pełna rotacja, stop bezpieczeństwa, przekrój poprzeczny),
   nie na nazwie handlowej, chyba że materiał wprost robi z nazwy kryterium.
5. **Anatomia kanałów** — liczby korzeni i kanałów, częstości występowania kanału MB2,
   klasyfikacja Vertucciego. To rdzeń egzaminacyjny, nie pomijaj go na rzecz farmakologii.
6. **Powikłania i błędy jatrogenne** (perforacja, przepchnięcie, złamanie narzędzia,
   stopień/schodek, transportacja) — świetny materiał na winiety kliniczne.

## Format bloku (parser jest sztywny)

Bloki oddzielone linią `---`. Nagłówek pliku (linie `#`) NIE jest oddzielony `---`
od pierwszego bloku — inaczej audyt policzy go jako pytanie bez ID.

```
ID: ENDNN-001
TEMAT: END-NN
TYP: T-UZUP
POZIOM: podstawowy
PYTANIE:
Treść trzonu w JEDNYM ciągłym wierszu.
A. opcja
B. opcja
C. opcja
D. opcja
E. opcja
KLUCZ: c

WYJAŚNIENIE:
Jeden ciągły wiersz, 3-5 zdań o mechanizmie. Pogrub **kluczowe terminy** (audyt tego pilnuje).
PROJEKT:
dowód: [s.41] dosłowny cytat
A: mutacja=… | kotwica=… | granica=…
B: mutacja=… | kotwica=… | granica=…
C: KLUCZ
D: mutacja=… | kotwica=… | granica=…
E: mutacja=… | kotwica=… | granica=…
---
```

**Po `KLUCZ:` PUSTA LINIA przed `WYJAŚNIENIE:`.**
**Każde pytanie MUSI mieć w PROJEKT dokładnie 5 linii literowych A:–E:, dokładnie
jedna z nich to `KLUCZ` i musi się zgadzać z polem `KLUCZ:`.**
Opcje z listami liczb zawsze ze spójnikiem: `1, 2 i 4` (format `1, 2, 4` psuje parser).
Wyjaśnienie i trzon T-UZUP/T-OCEN: bez ręcznych enterów w środku (parser ich nie scala,
trafiają do bazy jako dosłowne znaki nowej linii).

Opcje liczbowe układaj **rosnąco** (24 godziny, 3 dni, 5 dni, 7 dni, 21 dni).

## Kolejność pracy

1. `python3 bin/plan_batch.py N --seed SEED` → zapisz do `robocze/endNN-plan.txt`.
   Plan jest wiążący co do **kluczy** (chronią rozkład). Formę wolno zamienić, jeśli
   materiał jej nie unosi — odnotuj zamianę w nagłówku pliku.
2. Policz, ile w planie jest T-ZEST i jakie mają klucze. Uruchom
   `python3 bin/zest_builder.py K --seed SEED --keys k1,k2,... --masks "..."`
   gdzie `--masks` to K RÓŻNYCH zestawów, **każdy o 2, 3 albo 4 prawdziwych**
   (np. `"2,5|1,2,4|3,4|1,5|2,3,4"`). Bez `--masks` generator daje maski 0/5, 1/5
   i 5/5, sprzeczne z regułą. Różne zestawy = brak kolizji masek między pytaniami.
   Kombinacje opcji przepisujesz z generatora DOSŁOWNIE — **z jednym wyjątkiem**:
   jeśli generator wyprodukuje opcję „wszystkie wymienione", przepisz ją jako
   „1, 2, 3, 4 i 5" (ten sam zbiór, bez kwantyfikatora absolutnego). `audit_batch.py`
   zapala ostrzeżenie na „wszystkie wymienione", czyli na konstrukcji, którą sam
   `zest_builder.py` generuje — to znana kolizja obu narzędzi. Nie szukaj innych masek,
   po prostu przepisz opcję.
   **TO SAMO DOTYCZY „żadne z wymienionych"** (generator produkuje ją przy maskach
   z niskim pokryciem): przepisz ją jako „tylko 1" albo „tylko 5" — czyli na
   JEDNOELEMENTOWY zbiór o podobnej odległości od klucza, byle nie równy kluczowi
   i nie powtarzający innej opcji w tym pytaniu. „żadne z wymienionych" to kwantyfikator
   absolutny i NIE WOLNO go zostawić, mimo że `check_absolutes` go nie złapie
   (bug z polskimi znakami). Realny błąd z SLU-05: opcja została zostawiona dosłownie.
   UWAGA (potwierdzone w SLU-08 i SLU-09): przepisanie „żadne z wymienionych" na zbiór
   jednoelementowy **często wywala `check_combinations`** — zbiór pusty leży blisko klucza,
   a „tylko N" już nie, więc liczba bliskich dystraktorów spada do 2 i audyt daje BŁĄD.
   **Dlatego domyślną ścieżką jest ZMIANA MASKI tego slotu** (np. `3,4` → `3,4,5`),
   aż generator przestanie produkować kwantyfikator. Wariant „tylko N" stosuj tylko wtedy,
   gdy audyt go przepuści, i wybieraj ten zbiór, który leży BLIŻEJ klucza.
   Po każdym przepisaniu opcji przelicz ręcznie jej linię `mutacja=` — opis odziedziczony
   z generatora przestaje pasować i audyt to wyłapie.
3. Zaplanuj rozkład pytań na podrozdziały materiału proporcjonalnie do liczby słów
   (~110 słów źródła na pytanie to sufit gęstości — nie schodź poniżej).
4. Pisz **porcjami po 8 pytań**, dopisując do pliku (`cat >> ... <<'KONIEC'`).
   Po każdej porcji: `audit_batch.py` + `verify_source.py`. Naprawiaj OD RAZU.
5. Poprawki **wyłącznie punktowo** (sed / krótki skrypt pythonowy z asercją
   `s.count(old)==1`). **Nigdy nie przepisuj całego pliku.** Nie rób `Read` na całym
   batchu — jak chcesz zajrzeć w pytanie: `grep -A 30 "ID: ENDNN-017" plik`.
6. Po ostatniej porcji: `audit_batch.py` (0 błędów, 0 ostrzeżeń) → `verify_source.py`
   (100% cytatów) → kontrola PROJEKT (5 linii, 1 KLUCZ zgodny) → ręczny grep na
   kwantyfikatory i na odwołania do materiału → `validate.py` → `coverage.py`.
7. `python3 bin/blind_review.py sheet wyniki/endNN-CALY-ROZDZIAL-final.txt --output wyniki/endNN-arkusz-slepy.txt`
8. **NIE uruchamiaj `registry.py add`** i **NIE rób ślepej recenzji** — to robi
   sesja główna. Ty kończysz na arkuszu.

## Zapis do Projektu — po KAŻDEJ porcji, nie na koniec

Sandbox jest ulotny i już raz skasował 103 gotowe pytania w środku pracy.
Po każdej porcji:

```bash
cp /root/fabryka-ldek/wyniki/endNN-CALY-ROZDZIAL-final.txt /home/claude/endNN-WIP.txt
```
a następnie narzędziem Projects:
`project_write` na ścieżkę `claude/endNN-WIP.txt` z `local_path: /home/claude/endNN-WIP.txt`
(`local_path` MUSI być w `/home/claude`, inaczej narzędzie odmówi).

Na koniec zapisz plik finalny jako `claude/endNN-CALY-ROZDZIAL-final.txt`
i arkusz jako `claude/endNN-arkusz-slepy.txt`.

## Raport końcowy (Twoja finalna wiadomość = SAM raport, bez wstępu)

```
ROZDZIAŁ: END-NN — nazwa
Pytań: N   Klucze: a=.. b=.. c=.. d=.. e=..
Typy: T-UZUP .. · T-ZEST .. · T-OCEN ..
Audyt: X błędów, Y ostrzeżeń
verify_source: N/N cytatów, Z% pokrycia, W rozjazdów stron
validate: ...
coverage: ..
Kontrola PROJEKT: .. niezgodności
FAKTY NIETKNIĘTE: [lista wypisana RĘCZNIE z materiału — coverage.py liczy strony,
  nie fakty, więc jego "100%" nic nie znaczy. Wypisz pojęcia, liczby i mechanizmy
  z rozdziału, których żadne pytanie nie dotyka.]
Zamiany formy wobec planu: [lista albo "brak"]
Bugi skryptów: [lista albo "brak" — ZGŁOŚ, nie naprawiaj]
Pliki: wyniki/endNN-CALY-ROZDZIAL-final.txt, wyniki/endNN-arkusz-slepy.txt
Projekt: claude/endNN-CALY-ROZDZIAL-final.txt, claude/endNN-arkusz-slepy.txt
```
