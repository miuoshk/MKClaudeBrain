# Audyt pytań choroby błon śluzowych

## Human

Zadanie: przeaudytuj pytania AUTORSKIE z choroby błon śluzowych na Kursie na LDEK, następnie dorób do nich wyjaśnienia zgodnie z najnowszym standardem UFO. Książka będca podstawą leży w folderze Zenit Labs na Google Drive, choroby błon śluzowych -> txt. na txt bedzie ci pracowac się szybcije. zanim zaczniesz - potiwerdz, ze masz dostęp do wszystkiego.

## Assistant

Sprawdzam dostępy: Drive (książka w txt), Supabase (pytania autorskie z błon śluzowych) i specyfikację standardu UFO.

_[Claude used mcp__memory__memory_read]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__list_projects]_

_[Claude used mcp__claude_ai__conversation_search]_

_[Claude used Projects]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used Projects]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__get_file_metadata]_

_[Claude used Projects]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used ToolSearch]_

Test odczytu na najkrótszym rozdziale (BMS) + podgląd próbki pytań autorskich, żeby wiedzieć, z czym się mierzę.

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Supabase__execute_sql]_

Mam dostęp do wszystkiego, czego potrzebuję. Szczegóły:

**Książka (Drive)**
- Zenit Labs → Kurs na LDEW → Książki → Choroby błony śluzowej jamy ustnej → `.txt`: komplet **14 rozdziałów** Górskiej (wyd. 2023) jako `*_CZYSTY_TEKST.txt`, od 1 (anatomia i fizjologia) do 14 (choroby krwiotwórcze).
- Odczyt przetestowany na rozdziale 13 (BMS): polskie znaki są czyste, znaczniki stron `[s.129]` są na miejscu, więc da się cytować z lokalizatorem strony, jak wymaga 3.0.2.
- PDF-y rozdziałów leżą obok, do kontroli krzyżowej.

**Pytania (Supabase, projekt Kurs na LDEK)**
- Pytania autorskie (`source='own'`, `batch_label='e_slu_2026/1'`) to **232 aktywne pytania** w SLU-01…14. Najwięcej jest w SLU-04 i SLU-09 (po 28) oraz w SLU-08 (26).
- Wszystkie mają stare wyjaśnienie prozą i `blocks_status='none'`. Bloków UFO nie ma jeszcze żadne z nich.
- 82 pytania CEM z tych samych tematów są już w UFO 3.0 (`reviewed`) z wczorajszej nocy. Nie ruszam ich, ale użyję do sprawdzania duplikatów i spójności kluczy.

**Standard i narzędzia (projekt)**
- `UFO-3.0-STANDARD.md` w wersji **3.0.2**, czyli najnowszej (siła twierdzenia = siła źródła, ≥1 cytat na pytanie, wzór dla pytań z przeczeniem).
- Mam też prompty pisarza i przepisywacza, prompt ślepej recenzji oraz skrypty `ufo3_build.py`, `ufo3_audit.py`, `ufo3_contract.py` i `ufo3_sql.py`.

**Ryzyko do sprawdzenia przed startem**
Wczorajszy raport perio/SLU znalazł **podrzucone fałszywe zdania** w plikach rozdziałów perio na Drive (właściciel dadik942). Zgłosił też pomieszane sekcje w SLU-4 na s.43. Te txt mają tego samego właściciela. Zanim oprę na nich choć jedno wyjaśnienie, porównam podejrzane fragmenty z PDF-ami i oznaczę skażone miejsca.

**Plan**
1. Audyt merytoryczny i techniczny 232 pytań:
   - czy klucz jest jedyny i aktualny,
   - jakość dystraktorów,
   - pary lustrzane,
   - najdłuższa opcja jako poprawna,
   - meta-odwołania,
   - styl CEM.
2. Naprawa treści pytań, które tego wymagają. Zasada z października: pytanie ma być poprawne dziś, bez dopisków „klucz mówi X”.
3. Wyjaśnienia UFO 3.0.2 z cytatami `[s.N]`, potem build i audyt do 0 FAIL.
4. Ślepa recenzja przez osobnych agentów, potem weryfikacja cytatów w książce.
5. SQL: UPDATE treści tam, gdzie była zmiana, oraz `explanation_blocks`.

**Jedna decyzja przed startem:** czy po bramkach wgrywam do produkcji sam, czy zostawiam gotowy SQL plus raport do Twojej akceptacji? Przy protetyce bloki szły jako `draft`, przy wczorajszym CEM perio od razu jako `reviewed`. Jeśli nie masz preferencji, domyślnie zaproponuję tak: zmiany treści pytań czekają na Twoje OK, a same bloki wyjaśnień idą od razu.

## Human

nie. rekrutujesz tylko agentow ile trzeba, nie robisz zadnych pilotów, naprawiasz co trzeba, rozwiazujesz spory i konczysz wsadem

## Assistant

Rozumiem: pełna autonomia, bez pilota, kończę wgraniem do bazy. Zaczynam od przygotowania środowiska.

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__remote-devices__get_device_info]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Bash]_

Narzędzia UFO są w pluginie. Kopiuję i czytam standard.

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__memory__memory_read]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__search_files]_

Pobieram PDF-y pozostałych rozdziałów (warstwa tekstowa jest czysta) — także 4/8/9 do porównania z txt pod kątem podrzuconych zdań.

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used mcp__Google_Drive__download_file_content]_

_[Claude used ToolSearch]_

_[Claude used TaskStop]_

_[Claude used TaskStop]_

_[Claude used TaskStop]_

_[Claude used TaskStop]_

_[Claude used TaskStop]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `KARTA-AGENTA-SLU.md`**

```markdown
# Karta agenta — choroby błony śluzowej (pytania autorskie) → audyt + naprawa + UFO 3.0.2

Dostajesz jedną partię pytań AUTORSKICH Kursu na LDEK z chorób błony śluzowej jamy ustnej
(`source='own'`, tematy SLU-01…14). To nasze pytania, nie uczelniane i nie CEM — **wolno i trzeba
poprawiać ich treść**, jeśli coś jest nie tak. Twoje zadanie ma dwie części, w tej kolejności:

1. **Audyt i naprawa treści** każdego pytania (trzon, opcje, klucz).
2. **Wyjaśnienie UFO 3.0.2** do każdego pytania (już w wersji po naprawie).

Pracujesz sam, bez nadzoru i bez pytań do nikogo. Nie łączysz się z bazą ani siecią. Oddajesz pliki.
Spory rozstrzygasz sam — na końcu każde pytanie ma mieć jeden obronny klucz, zgodny z książką i
z aktualną wiedzą. Nie zostawiasz otwartych sporów „do decyzji”.

Katalog roboczy: `/home/claude/slu` (dalej `$S`). Wszystkie ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 (czytasz CAŁY przed startem) | `tools/ref/ufo3/STANDARD-UFO-3.0.md` |
| Format pól w batch.txt + wzorce | `tools/ref/ufo3/wzorce-ufo3.txt` (czytasz cały) |
| Styl CEM i dystraktory (czytasz) | `tools/ref/styl-cem.md`, `tools/ref/dystraktory.md` |
| Książka: Górska R. (red.), Choroby błony śluzowej jamy ustnej. Podręcznik dla studentów i do LDEK, Edra 2023 | `zrodla/` — plik `N_…txt` = rozdział N = temat SLU-NN; znaczniki stron `[s.N]` |
| Twoja partia (dane z bazy, z polem `explanation` = stare wyjaśnienie prozą) | `kolejka/<p>.jsonl` |
| Podgląd pytań w formacie batch | `kolejka/<p>.export.txt` |
| Wzorzec jakości: pytania CEM z tych samych tematów, już w UFO 3.0 po ślepej recenzji | `wzorzec-cem/<p>.txt` — przeczytaj min. 6 (3 zestawy, 3 SBA) |
| Wynik audytu wstępnego (mechaniczny) | `db/preaudit.json` |
| Narzędzia | `narzedzia/scal_body.py`, `narzedzia/zastosuj_fix.py`, `narzedzia/kontrola_tresci.py`, `tools/fab/verify_source.py`, `tools/fab/ufo3_build.py`, `tools/fab/ufo3_audit.py` |

**Uwaga o źródle.** Rozdziały 4, 8, 9 to czysta transkrypcja. Pozostałe (1–3, 5–7, 10–14) to warstwa
tekstowa PDF — miejscami kolumny są przemieszane, a słowa zlepione albo z błędami OCR. Czytaj ze
zrozumieniem; cytat w `dowód:` przepisujesz **dosłownie z pliku w `zrodla/`** (z jego usterkami),
bo weryfikator porównuje z tym plikiem. Wybieraj fragmenty, które w pliku są czytelne i ciągłe.
W innych rozdziałach tej książki ktoś podrzucał do PDF-ów fałszywe zdania („żółcian papajowy” itp.).
Jeśli zdanie w źródle jest klinicznie absurdalne albo sprzeczne z resztą rozdziału — nie opieraj
na nim niczego i zgłoś je w raporcie jako `SKAŻENIE: [s.N] „…”`.

## Część 1 — audyt i naprawa treści

Dla każdego pytania: najpierw rozwiąż je sam (bez klucza i starego wyjaśnienia), potem sprawdź z książką.

Checklista (każdy punkt to powód do naprawy):

1. **Klucz poprawny i jedyny obronny** — sprawdzony w książce (grep w rozdziale tematu, potem w całym
   `zrodla/`). Jeśli klucz jest błędny → zmień klucz albo opcje. Jeśli obronna jest też inna opcja →
   zmień tę opcję (albo trzon), żeby była jednoznacznie fałszywa.
2. **Każdy dystraktor jednoznacznie fałszywy** (w pytaniu z przeczeniem: każdy jednoznacznie prawdziwy).
   Fałsz ma być kliniczny, nie „wg jednego podziału”.
3. **Zero par lustrzanych** (dystraktor = klucz z zamienionymi stronami albo te same słowa w innej
   kolejności). Para zdradza, że klucz jest jednym z dwóch → przepisz jeden z elementów pary na
   inny, wiarygodny błąd.
4. **ŻELAZNA zasada: klucz nigdy nie jest ściśle najdłuższą opcją** (liczba znaków). Długie, złożone
   dystraktory są mile widziane. Remisy w krótkich zestawach („1, 2 i 4”) są w porządku.
5. **Zestawy (T-OCEN, „Oceń poprawność stwierdzeń”)**: każde stwierdzenie jednoznacznie P albo F;
   zestaw klucza = dokładnie stwierdzenia prawdziwe; zestawy w opcjach unikalne; „trucizny” w
   dystraktorach różne (każdy zestaw zły z innego powodu). Fałszywe stwierdzenie ma być fałszywe
   klinicznie, nie „wg klasyfikacji jednego źródła”.
6. **Styl CEM**: zero „Zaznacz”, negacja małymi literami, zero „wszystkie powyższe/poniższe”
   (zatwierdzone: „wszystkie wymienione”), zero meta-odwołań do źródła („wg materiału”, „zgodnie
   z podręcznikiem”, „w tym podziale”), cudzysłowy typograficzne „ ”, nigdy prosty `"`.
   Trzon gramatycznie pasuje do każdej opcji.
7. **Winieta**: każda cecha z trzonu (wiek, płeć, lokalizacja, czas) albo różnicuje, albo jest celowym szumem.
8. **Aktualność**: nomenklatura i klasyfikacje aktualne (np. OPMD WHO 2020 zamiast samych stanów
   przedrakowych Gwieździńskiego, aktualne nazwy leków i wytyczne). Pytanie ma być poprawne dziś.
9. **Fakty w trzonie i w opcjach zgodne z książką** (liczby, odsetki, progi, lokalizacje).
10. **Opcje nie odwołują się do liter** („A i B prawdziwe”). Jeśli to jedyne sensowne wyjście —
    ustaw `"disable_option_shuffle": true` w poprawce.
11. **Neutralność**: zero form -łeś/-łaś, piszesz o pacjencie/opcji.
12. **Ryciny**: trzon nie może wymagać obrazka, którego nie ma.

Naprawiaj minimalnie: zmień to, co wadliwe, zachowaj resztę. Nie przepisuj dobrego pytania dla stylu.
Pytania nie usuwasz — każde da się naprawić. Wyjątek: pytanie zupełnie bez sensu klinicznego albo
oparte wyłącznie na skażonym zdaniu → zbuduj nowe pytanie na ten sam temat (ten sam ID) z książki.

**Jak zapisać poprawkę treści:** jedna linia JSON na pytanie w `praca/<p>.fix.jsonl`:

```
{"id": "slu-01-006", "text": "<pełny nowy trzon>", "options": [{"id":"a","text":"…"},{"id":"b","text":"…"},{"id":"c","text":"…"},{"id":"d","text":"…"},{"id":"e","text":"…"}], "correct_option_id": "a", "powod": "para lustrzana a/b; b przepisane na inny błąd (…) [s.N]"}
```

- Pola `text`, `options`, `correct_option_id`, `disable_option_shuffle` podajesz tylko te, które
  się zmieniają (`options` zawsze komplet a–e w kolejności). `powod` obowiązkowy, krótko + strona.
- Zestawy: stwierdzenia stoją w trzonie jako osobne linie `1) …`, `2) …` (jak w bazie), opcje to
  zestawy numerów.
- Treść zmieniasz WYŁĄCZNIE przez `fix.jsonl`. Nagłówki w `praca/<p>.txt` składa skrypt.
- Po wpisaniu poprawek: `python3 narzedzia/kontrola_tresci.py <p>` → 0 FAIL.

## Część 2 — wyjaśnienia UFO 3.0.2 (tryb: konwerter ze źródłem)

Stare wyjaśnienie (pole `explanation` w `kolejka/<p>.jsonl`) to materiał, nie wzór. Robisz pełne v3.

Reguła faktów:
- Fakt z trzonu, opcji (po naprawie) albo starego wyjaśnienia — wolno, jeśli zgadza się z książką.
- Fakt nowy — tylko z cytatem w PROJEKT: `dowód: [s.N] „dosłowny fragment”` (≥ 8 słów, dosłownie z
  `zrodla/`, strona = ostatni znacznik `[s.N]` nad fragmentem). Jedna myśl = jeden wiersz.
- **Każde pytanie ma ≥ 1 `dowód:`** potwierdzający klucz (albo rozstrzygające stwierdzenie).
- Stare wyjaśnienie sprzeczne z książką → piszesz zgodnie z książką + `korekta-legacy: <było> → <jest> [s.N]`.
- Fakt konieczny bez pokrycia w książce → `wiedza-ogólna: <czego dotyczy>` (oszczędnie, nigdy jako `dowód:`).
- Siła twierdzenia = siła źródła (6a). Opinia/jedno badanie ≠ reguła (6b).

Bloki piszesz do `praca/<p>.body.txt`, sekcja na pytanie (zawsze dla treści PO naprawie):

```
=== slu-05-001
ZASADA: …
WYJAŚNIENIE:
… (SBA: akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów; 1–3 boldy)
PIVOT: d | kryterium ≤ 120 znaków
DLACZEGO-NIE:
a: …
b: …
PUŁAPKA: …   (albo samo „PUŁAPKA:” + w PROJEKT `uwaga: Pułapka pominięta — …`)

PROJEKT:
dowód: [s.51] „…”
```

Zestawy: zamiast WYJAŚNIENIE (pełnego) + DLACZEGO-NIE piszesz
```
WYJAŚNIENIE:
<jedno zdanie spinające ≤ 300 znaków>
STWIERDZENIA:
1 | P | etykieta ≤ 60 zn. (≤ 40 przy 9+) | uzasadnienie ≤ 250 zn.
2 | F | etykieta | uzasadnienie | korekta ≤ 160 zn. (jak brzmi prawda)
PIVOT: 2 | kryterium
```
P/F wynika z zestawu klucza (klucz = dokładnie stwierdzenia prawdziwe). Korekta obowiązkowa przy F,
zakazana przy P. W polach nie wolno używać znaku `|` poza separatorami.

Pytania z przeczeniem („nie jest”, „z wyjątkiem”): kluczem jest jedyne zdanie fałszywe; komentarze do
pozostałych opcji: „Trafne: …”/„Towarzyszy: …” + konkret; akapit 1 obala klucz.

E10: jeśli opcja zawiera kwalifikator (zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero, natychmiast,
niezmienion-, każd-, wszystk-, tylko, „bez ”) — komentarz do niej zawiera to samo słowo i obala zdanie z nim.
E04/E05: akapit 1 zawiera słowa z kryterium PIVOT; ostatni akapit nie powtarza Zasady.

Zakazy w blokach: T1–T9 ze standardu; zero słów „podręcznik”, „książka”, „Górska”, „źródło”,
„materiał”, „rozdział”, nazwisk autorów rozdziałów; cytaty i strony tylko w PROJEKT; zero zakazanych
fraz z sekcji 6; typowa cecha nie udaje bezwyjątkowej; `→` tylko dla przyczynowości.

## Kolejność pracy

1. Przeczytaj: standard (cały), `wzorce-ufo3.txt`, `styl-cem.md`, `dystraktory.md`, 6 wzorców CEM,
   rozdział(y) książki swojej partii w całości.
2. Pytania po kolei, w kawałkach po 6–8: audyt → ewentualna linia w `fix.jsonl` → sekcja w `body.txt`.
3. Po każdym kawałku:
   ```
   python3 narzedzia/kontrola_tresci.py <p>
   python3 narzedzia/scal_body.py <p>
   python3 tools/fab/verify_source.py praca/<p>.txt --source zrodla/
   python3 tools/fab/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer
   python3 tools/fab/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md
   ```
   Bramki końcowe partii: kontrola_tresci 0 FAIL; verify_source 0 NIEPOTWIERDZONYCH; build bez BŁĄD;
   audyt `--strict` **0 FAIL i 0 WARN** (WARN, którego nie da się usunąć bez psucia treści, uzasadnij
   w PROJEKT `uwaga: E0x — …` — ale cel to zero).
   Ostrzeżenia verify_source o stronie typu „faktycznie [2.1]” to artefakt — liczy się 0 niepotwierdzonych.
4. Samokontrola: 5 losowych pytań z partii — przeczytaj każde zdanie bloków i sprawdź pokrycie.
5. Raport `raporty/<p>.md`:
   - tabela: pytań | z poprawioną treścią | zmieniony klucz | v3 pełne | z WARN | korekty-legacy | wiedza ogólna;
   - lista poprawek treści: `ID — co było źle → co zrobione [s.N]` (jedna linia na pytanie);
   - pytania, w których klucz był błędny (osobno, z cytatem);
   - SKAŻENIE źródła, jeśli znalezione;
   - systemowe wady puli (powtarzalne).

Pliki tymczasowe tylko w `scratch/<p>/`. Nie dotykasz cudzych partii, `kolejka/<p>.jsonl`,
`zrodla/`, `tools/`, `narzedzia/`.

## Na koniec

Zwróć ≤ 200 słów: tabela z raportu, liczba poprawek treści i zmian klucza, 3 najpoważniejsze błędy
merytoryczne znalezione w puli (ID + 1 zdanie), wynik bramek (liczby).

```

_[Claude used Bash]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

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

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

Ruszyło. Stan na teraz:

- **Źródła:** wszystkie 14 rozdziałów Górskiej (wyd. 2023) są na dysku roboczym.
  - Rozdziały 4, 8 i 9 to Twoje txt.
  - Pozostałe 11 wziąłem z PDF-ów z tego samego folderu, bo narzędzie Drive nie daje się przepisać bajt w bajt dla małych txt.
  - Warstwa tekstowa tych PDF-ów jest czytelna, ale miejscami przemieszane są kolumny, co agenci mają w instrukcji.
- **Pytania:** w bazie jest 232 pytań autorskich, podzielonych na 9 partii po maksymalnie 28.
  - Audyt mechaniczny wstępnie znalazł 8 par lustrzanych dystraktorów.
  - Klucz jest najdłuższą opcją w 4 pytaniach.
  - Jest 1 odwołanie pozycyjne i kilka podejrzanych meta-odwołań.
- **Agenci:** 9 agentów pracuje równolegle, każdy w trzech krokach:
  - audyt merytoryczny z książką,
  - naprawa treści (trzon, opcje, klucz),
  - wyjaśnienia UFO 3.0.2 z cytatami `[s.N]`.
- **Bramki:**
  - kontrola treści,
  - weryfikacja każdego cytatu w książce,
  - `ufo3_audit --strict` z wynikiem 0 FAIL i 0 WARN.
- **Dalej:**
  - ślepa recenzja 100% pytań: osobni agenci najpierw rozwiązują bez klucza, potem oceniają bloki,
  - rozstrzygnięcie sporów,
  - wsad do Supabase w jednej transakcji i kontrola po wgraniu.

Odezwę się z wynikiem po wgraniu.

[attachment: KARTA-AGENTA-SLU.md]

## Assistant

Partia p8 gotowa (26/26, 0 FAIL, 0 WARN, 13 poprawek treści). Czekam na pozostałe 8 partii.

## Assistant

p9 gotowa (12/12, 0 FAIL, 0 WARN). Zostało 7 partii.

## Assistant

_[Claude used Bash]_

**Claude created `KARTA-RECENZENTA.md`**

```markdown
# Karta recenzenta ślepego — choroby błony śluzowej (Kurs na LDEK)

Jesteś niezależnym recenzentem pytań egzaminacyjnych LDEK. Katalog: `/home/claude/slu-rev`.
Masz dostęp WYŁĄCZNIE do `/home/claude/slu-rev/` — **nie otwieraj niczego w `/home/claude/slu/`**
(tam są klucze i wyjaśnienia autora; zajrzenie tam unieważnia recenzję). Nie łączysz się z bazą ani siecią.

Książka (źródło rozstrzygające): `zrodla/N_*.txt` = rozdział N Górska R. (red.), Choroby błony
śluzowej jamy ustnej, Edra 2023, znaczniki stron `[s.N]`. Część rozdziałów to warstwa tekstowa PDF
z przemieszanymi kolumnami — czytaj ze zrozumieniem. Twoja wiedza kliniczna też się liczy:
jeśli książka mówi coś sprzecznego z aktualną wiedzą, zaznacz to.

## Etap 1 (tylko arkusz)

Plik: `<p>/arkusz.md`. Rozwiąż każde pytanie samodzielnie, z książką. Zapisz
`<p>/odpowiedzi.txt` dokładnie w formacie z arkusza:
```
ID | litera | pewność(1-5) | uwaga
```
Uwaga obowiązkowa przy DWIE / BRAK / NIEJASNE / SPRZECZNE (z literami i 1 zdaniem + [s.N]).
Dodatkowo przy każdym pytaniu zapisz w `<p>/najblizszy.txt` linię `ID | litera najsilniejszego dystraktora`.
Po zapisaniu obu plików zakończ etap 1 i zgłoś „ETAP 1 GOTOWY”. Nie czekaj — etap 2 dostaniesz osobną wiadomością.

## Etap 2 (po otrzymaniu bloków)

Plik: `<p>/bloki.jsonl` (pytanie, opcje, klucz, bloki UFO 3.0 bez PIVOT). Standard UFO:
`STANDARD-UFO-3.0.md` (sekcje 1, 3, 6). Dla każdego pytania odpowiedz na 9 pytań kontrolnych:

1. Czy klucz jest jedyną obronną odpowiedzią? Jeśli nie — która jeszcze i dlaczego (+ [s.N]).
2. Twój najsilniejszy dystraktor z etapu 1 — czy akapit 1 Wyjaśnienia go odcina?
3. Czy któryś blok można usunąć bez straty?
4. Czy Zasada działa jako fiszka bez pytania?
5. Czy Pułapka pomoże w innym pytaniu z tematu, czy powtarza Zasadę?
6. Czy któreś zdanie jest prawdą tylko „w tym źródle” albo udaje regułę bezwyjątkową?
7. Czy komentarz do opcji obala dokładnie ten element, przez który opcja jest fałszywa (z kwalifikatorem)?
8. Czy coś jest merytorycznie wątpliwe (liczby, kierunki zależności, nazewnictwo, aktualność)?
9. Czy któreś zdanie mówi mocniej niż książka („zawsze”, „wyklucza”, „jedyny”, `→` przy skutku tylko częstym)?

Zapis: `<p>/recenzja.md` — tabela `id | 1 | 2 | … | 9` (OK albo zarzut ≤ 20 słów), pod tabelą lista
ZARZUTÓW KRYTYCZNYCH (pkt 1, 6, 8, 9) w formacie `ID — zarzut — dowód [s.N] „cytat”` oraz konkretna
propozycja poprawki (nowe brzmienie zdania / opcji). Zarzut bez propozycji jest mało warty.
Odpowiedź końcowa ≤ 150 słów: liczba pytań, liczba zarzutów krytycznych, 3 najpoważniejsze.

```

_[Claude used Bash]_

_[Claude used Agent]_

_[Claude used Agent]_

_[Claude used Agent]_

p6 gotowa (26/26, 0 FAIL/WARN; m.in. naprawiony błędny klucz w slu-08-014). Ślepa recenzja p6, p8, p9 ruszyła; pozostałe 6 partii piszących wciąż pracuje.

[attachment: KARTA-RECENZENTA.md]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

_[Claude used Bash]_

_[Claude used SendMessage]_

Ślepa recenzja, etap 1: p6, p8 i p9 mają po 100% zgodności klucza z niezależnym rozwiązaniem. Recenzent zgłosił jedną uwagę merytoryczną, do slu-08-008. Trwa etap 2, czyli ocena bloków.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

p7 gotowa: 28 z 28 pytań, 0 FAIL i 0 WARN, 7 pytań z poprawioną treścią. Ruszyła jej ślepa recenzja. Pisanie trwa jeszcze w p1, p2, p3, p4 i p5.

## Assistant

**Claude created `KARTA-KOREKTY-PO-RECENZJI.md`**

```markdown
# Korekta po ślepej recenzji — choroby błony śluzowej

Niezależny recenzent rozwiązał Twoje pytania bez klucza, a potem ocenił bloki. Jego wynik:
`/home/claude/slu-rev/<p>/recenzja.md` (tabela + ZARZUTY KRYTYCZNE z propozycjami) oraz
`/home/claude/slu-rev/<p>/porownanie.json` (jego odpowiedzi z etapu 1 vs klucz).

Zadanie: rozpatrzyć KAŻDY zarzut (krytyczny i niekrytyczny) i każdą rozbieżność klucza.

- Zarzut trafny → popraw: bloki w `praca/<p>.body.txt`, treść pytania w `praca/<p>.fix.jsonl`
  (nadpisz linię dla tego ID kompletną wersją — ostatnia linia dla ID wygrywa). Sprawdzaj w książce,
  nie z pamięci; nowy fakt = nowy `dowód:`.
- Zarzut chybiony → zostaw, ale dopisz w PROJEKT pytania `recenzja: odrzucona — <powód + [s.N]>`.
- Przyjęty → `recenzja: przyjęta — <co zmieniono>`.
- Rozbieżność klucza (recenzent wybrał inaczej) albo uwaga DWIE/SPRZECZNE → rozstrzygasz ostatecznie:
  albo klucz się broni i inna opcja jest jednoznacznie fałszywa (wtedy jeśli trzeba wyostrz tę opcję
  w fix.jsonl, żeby nikt kompetentny jej nie bronił), albo zmieniasz klucz/opcję. Pytanie ma wyjść
  z jednym obronnym kluczem. Nie zostawiasz sporów otwartych.

Przy okazji przejdź całą partię checklistą utwardzającą (każde zdanie bloków z dowodami obok):
1. Siła twierdzenia = siła źródła (zawsze/wyklucza/jedyny/→ tylko gdy źródło tak mówi).
2. Opinia/jedno badanie ≠ reguła ogólna w Zasadzie.
3. Zdanie bez pokrycia (dowód / trzon / opcje) → usuń albo udokumentuj.
4. Liczby i kierunki zależności zgodne z dowodem.
5. Komentarz do opcji obala dokładnie jej fałszywy element, z kwalifikatorem.
6. Zasada prawdziwa jako fiszka BEZ pytania (nie zawęża fałszywie, np. „tylko B12”).
7. Pułapka nie mówi mocniej niż książka; jeśli wątpliwa → usuń (`uwaga: Pułapka usunięta — …`).

Po zakończeniu uruchom pełne bramki z `KARTA-AGENTA-SLU.md` (kontrola_tresci, scal_body,
verify_source, build, audit --strict): wszystkie zielone, 0 WARN.
Dopisz do `raporty/<p>.md` sekcję „Po recenzji”: zarzutów rozpatrzonych / przyjętych / odrzuconych,
zmiany treści pytań po recenzji (ID — co), zmiany klucza.
Odpowiedź końcowa ≤ 150 słów: liczby + każda zmiana klucza albo treści pytania po recenzji (ID — 1 zdanie).

```

_[Claude used Bash]_

_[Claude used SendMessage]_

_[Claude used SendMessage]_

W p9 ślepa recenzja potwierdziła wszystkie 12 kluczy. Zgłosiła jednak 12 zarzutów do wyjaśnień, głównie o to, że Zasady i Pułapki mówią mocniej, niż pozwala książka. Autor partii poprawia je teraz według karty korekty. Etap 2 recenzji trwa w p6, p7 i p8, a pisanie w p1–p5.

[attachment: KARTA-KOREKTY-PO-RECENZJI.md]

## Assistant

_[Claude used SendMessage]_

Recenzja p8 wróciła: wszystkie 26 kluczy się zgadzają, jest 12 zarzutów do bloków. Autor p8 ją teraz poprawia.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p3 jest gotowa: 28 pytań, z czego 16 z poprawioną treścią. W jednym pytaniu (slu-04-018) zmienił się klucz. Ruszyła ślepa recenzja p3.

Dwa zdania z rozdziału 4 są podejrzane: CMV wrodzony „12 na 100” i śmiertelność COVID „około 10%”. Oba są także w PDF, więc to raczej błąd samej książki niż podrzucone zdanie. Żaden klucz na nich nie stoi.

## Assistant

_[Claude used SendMessage]_

Recenzja p6 wróciła: wszystkie 26 kluczy zgodne, 9 zarzutów krytycznych do bloków. Autor p6 je poprawia.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Partia p9 jest zamknięta. Recenzent zgłosił 13 zarzutów: 12 przyjęto, 1 odrzucono z uzasadnieniem. Dwie drobne zmiany w treści pytań, żaden klucz się nie zmienił. Wszystkie bramki zielone.

Pozostałe partie:

- **p3, p7:** trwa etap 2 recenzji.
- **p6, p8:** trwają korekty po recenzji.
- **p1, p2, p4, p5:** jeszcze w pisaniu.

## Assistant

_[Claude used SendMessage]_

Recenzja p7 wróciła: klucze zgodne w 28 z 28 pytań, 13 zarzutów krytycznych. Autor p7 je teraz poprawia.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

p4 skończyło pisanie: 28 pytań, 12 z poprawioną treścią, klucze bez zmian. Ruszyła ślepa recenzja p4. W pisaniu zostały p1, p2 i p5.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Skończyło się pisanie p2: 28 pytań, 7 poprawek treści, klucze bez zmian. Dla p2 ruszyła ślepa recenzja. W pisaniu zostały jeszcze p1 i p5.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Partia p6 jest zamknięta. Przyjęto 23 z 26 zarzutów, odrzucone 3 mają uzasadnienie. Wszystkie bramki są zielone, żaden klucz się nie zmienił. Gotowe są już p6 i p9.

## Assistant

Partia p8 jest zamknięta: przyjęto 19 z 21 zarzutów, bramki są zielone, klucze bez zmian. Gotowe są p6, p8 i p9.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

W etapie 1 ślepej recenzji p2 recenzent zgodził się z kluczem we wszystkich 28 pytaniach. Etap 2 trwa teraz w p2, p3 i p4. Korekta jest w toku w p7, a pisanie w p1 i p5.

## Assistant

_[Claude used SendMessage]_

Recenzja p4 wróciła: wszystkie 28 kluczy zgodne, 17 zarzutów krytycznych. Autor partii je poprawia.

## Assistant

p7 zamknięta: przyjęto 22 z 24 zarzutów, w 5 pytaniach poprawiono treść, klucze bez zmian, bramki zielone. Gotowe są p6, p7, p8 i p9.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

p5 jest napisana: 28 pytań, 10 poprawek treści. W 3 pytaniach usunąłem drugi obronny klucz. Ruszyła ślepa recenzja p5. Pisanie trwa jeszcze tylko w p1.

## Assistant

_[Claude used SendMessage]_

Wróciła recenzja p3. W 28 z 28 pytań klucz zgadza się z niezależnym rozwiązaniem, recenzent zgłosił 16 zarzutów krytycznych. Najważniejsze dotyczą schematów leków przeciwwirusowych i klasyfikacji CDC 1993, które są nieaktualne. Autor p3 je teraz poprawia.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

W etapie 1 recenzji p5 recenzent rozwiązał wszystkie 28 pytań tak samo jak klucz. Jedna uwaga dotyczy slu-12-003: na s.124 książka sama sobie przeczy, więc pytanie zostanie przebudowane tak, żeby od tej sprzeczności nie zależało.

Teraz w toku:
- **p5, p2:** etap 2 recenzji.
- **p3, p4:** korekty po recenzji.
- **p1:** pisanie.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

Recenzja p2 wróciła: klucze zgadzają się w 28 z 28 pytań, jest 12 zarzutów krytycznych. Autor p2 je teraz poprawia.

## Assistant

Partia p4 jest zamknięta. Recenzent zgłosił 30 zarzutów: 26 przyjęto, 4 odrzucono z uzasadnieniem. Treść poprawiono w 5 pytaniach, żaden klucz się nie zmienił. Wszystkie bramki są zielone.

Gotowe są p4, p6, p7, p8 i p9. W toku: korekty p2 i p3, etap 2 recenzji p5 oraz pisanie p1.

## Assistant

Partia p3 jest zamknięta: przyjęto wszystkie 16 zarzutów krytycznych, poprawiono 4 pytania, klucze się nie zmieniły, bramki są zielone. Gotowe są p3, p4, p6, p7, p8 i p9. Pozostały korekta p2, recenzja p5 i pisanie p1.

## Assistant

p2 zamknięta. Gotowe są wszystkie partie poza p1 (pisanie) i p5 (recenzja). Przygotowuję w tym czasie wsad i niezależną weryfikację końcową.

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Supabase__get_publishable_keys]_

Ścieżka wsadu jest przygotowana. Bramki dla siedmiu skończonych partii przeliczyłem niezależnie i wszystkie są zielone:

- 0 FAIL i 0 WARN,
- 865 cytatów, wszystkie potwierdzone w książce.

Czekam jeszcze na pisanie p1 i recenzję p5.

## Assistant

_[Claude used SendMessage]_

Recenzja p5 wróciła. Klucze zgadzają się w 28 na 28 pytań, recenzent zgłosił 12 zarzutów krytycznych. Autor p5 je teraz poprawia. Pisanie trwa jeszcze w p1.

## Assistant

_[Claude used Bash]_

p5 zamknięta. W p1 bloki dla wszystkich 28 pytań są już napisane, agent kończy bramki i raport. Po nim zostaje ślepa recenzja p1 i wsad.

## Assistant

_[Claude used Bash]_

_[Claude used Agent]_

Partia p1 jest gotowa: 28 pytań, z czego 14 z poprawioną treścią. Wszystkie bramki zielone. Ruszyła jej ślepa recenzja, ostatnia z dziewięciu. Potem korekta p1 i wsad.

## Assistant

_[Claude used Bash]_

_[Claude used SendMessage]_

W etapie 1 recenzji p1 recenzent rozwiązał wszystkie 28 pytań tak samo jak klucz. Teraz trwa etap 2, czyli ocena bloków. Dodatkowo recenzent sprawdza 3 zestawy, w których jedno stwierdzenie stoi we wszystkich opcjach i przez to zdradza odpowiedź.

## Assistant

_[Claude used SendMessage]_

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__apply_migration]_

_[Claude used Bash]_

_[Claude used Bash]_

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Grep]_

_[Claude used Agent]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Read]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude created `RAPORT-SLU-OWN-UFO3.md`**

```markdown
# Raport: choroby błony śluzowej — pytania autorskie, audyt + UFO 3.0.2 (2026-10-22)

Zakres: 232 aktywne pytania `source='own'`, tematy SLU-01…14 (batch `e_slu_2026/1`). Źródło: Górska R. (red.), Choroby błony śluzowej jamy ustnej, Edra 2023 — rozdziały 4, 8, 9 z txt (Drive), pozostałe 11 z warstwy tekstowej PDF tego samego folderu (txt <30 KB nie dało się przenieść bajt w bajt narzędziem Drive).

## Wynik
- 232/232 pytania z blokami UFO 3.0 v3 (`blocks_status='reviewed'`, `blocks_source='writer'`).
- Treść poprawiona w 103 pytaniach (48 trzonów, 71 zestawów opcji); litera klucza bez zmian wszędzie, ale w kilku pytaniach zmieniła się treść klucza (np. slu-04-018 zestaw 2, 3 i 4 → 2 i 3; slu-08-014 klucz z Plummera-Vinsona na niedokrwistość Fanconiego).
- Bramki (niezależnie przeliczone): kontrola treści 0 FAIL · verify_source 774 cytaty, 0 niepotwierdzonych · `ufo3_audit --strict` 0 FAIL, 0 WARN · walidator kontraktu (te same reguły co baza) 0 błędów na treści po poprawkach.
- Ślepa recenzja 100% (9 recenzentów, etap 1 bez klucza): zgodność kluczy 232/232. Zarzuty do bloków: ok. 110 krytycznych + uwagi; rozpatrzone wszystkie, przyjęta zdecydowana większość, odrzucone z uzasadnieniem w PROJEKT.

## Najpoważniejsze błędy znalezione w puli
- Błędne klucze/obronne dystraktory: slu-08-014 (Plummer-Vinson jako zespół dziedziczny), slu-08-023 (OralCDx i LBC jako rekomendowane), slu-06-010 (winieta pasowała do kiły wtórnej), slu-07-015 (dwa klucze w pytaniu z przeczeniem), slu-04-010 („monocytoza” w mononukleozie), slu-10-002 (pęcherzyca to typ II), slu-01-006 (kolejność tempa odnowy nabłonka z książki sprzeczna z histologią — przebudowane na bezsporny fakt).
- Pary lustrzane dystraktorów (kilkanaście, m.in. 01-006, 02-003, 04-011/014/017/023, 07-011, 10-005, 12-005, 13-007, 14-005, 14-008).
- Zestawy zdradzające odpowiedź (stwierdzenie we wszystkich 5 opcjach) — naprawione; w całej puli żadne stwierdzenie nie stoi już we wszystkich opcjach ani w żadnej.
- Nieaktualne treści: dawki/schematy leków przeciwwirusowych, klasyfikacja CDC 1993, VDRL w kile późnej, cefalosporyny przy alergii na penicylinę, dawka nystatyny.

## Do recenzji klinicznej (człowiek)
- 47 wierszy `wiedza-ogólna:` i 16 `korekta-legacy:` w PROJEKT (pliki `praca/p*.body.txt`).
- Podejrzane zdania w samej książce (obecne i w txt, i w PDF — raczej błędy wydania niż podrzucenia): CMV wrodzony „12 na 100” [s.39], śmiertelność COVID „około 10%” [s.45], kserostomia „u 42%” w pierwotnym Sjögrenie [s.119], sprzeczność s.124 (gruczoły pomocnicze surowicze/śluzowe), kolejność odnowy nabłonka [s.10], „<500 G/l” w neutropenii cyklicznej [s.13x]. Żaden klucz na nich nie stoi.
- Nie stwierdzono podrzuconych zdań typu „żółcian papajowy” w rozdziałach SLU.

## Stan wsadu
- Wgrywanie przez MCP zablokował klasyfikator uprawnień po 2 z 12 paczek do tabeli roboczej `_wsad_slu_20261022` (RLS włączone, brak grantów dla anon/authenticated). Tabela `questions` NIE była zmieniana.
- Gotowy wsad: `WSAD-SLU-OWN-UFO3-2026-10-22.sql` — jedna transakcja, guard na `content_hash`, RAISE przy liczbie wierszy ≠ 232, na końcu DROP tabeli roboczej i zapytanie kontrolne (oczekiwane 232 | 232 | 0).

```

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: WSAD-SLU-OWN-UFO3-2026-10-22.sql, RAPORT-SLU-OWN-UFO3.md**

_[Claude used TaskUpdate]_

_[Claude used TaskUpdate]_

Audyt, naprawa i wyjaśnienia są skończone dla wszystkich 232 pytań autorskich. Brakuje tylko wgrania do bazy: klasyfikator uprawnień zablokował mi zapisy w Supabase w trakcie wsadu. Tabela `questions` nie została ruszona.

**Co jest gotowe**
- Wszystkie 232 pytania mają wyjaśnienia w UFO 3.0.2, każde z cytatem ze stroną z Górskiej.
- Treść poprawiłem w 103 pytaniach: 48 trzonów i 71 zestawów opcji. Litera klucza nigdzie się nie zmieniła. W kilku pytaniach zmieniła się jednak treść klucza, bo był błędny.
- Bramki przeliczyłem na końcu sam i wszystkie są zielone:
  - 0 FAIL i 0 WARN w audycie (`ufo3_audit --strict`),
  - 774 cytaty, wszystkie potwierdzone w książce,
  - 0 błędów kontraktu bazy na treści po poprawkach.
- Ślepa recenzja objęła 100% pytań. Recenzenci rozwiązywali bez klucza i trafili 232 na 232. Rozpatrzyłem około 110 zarzutów krytycznych do wyjaśnień i każdy rozstrzygnąłem; żaden spór nie został otwarty.

**Najpoważniejsze błędy, które były w puli**
- slu-08-014: zespół Plummera-Vinsona podany jako dziedziczny.
- slu-07-015: pytanie miało dwa klucze.
- slu-06-010: winieta pasowała też do kiły wtórnej.
- slu-04-010: w mononukleozie podana „monocytoza” zamiast limfocytozy.
- Kilkanaście par lustrzanych dystraktorów i trzy zestawy, w których jedno stwierdzenie stało we wszystkich opcjach.
- Nieaktualne dawki i schematy leków oraz klasyfikacja CDC 1993.

**Dlaczego wsad nie wszedł**
Wgrywałem dane paczkami do tymczasowej tabeli `_wsad_slu_20261022`, bez dostępu z zewnątrz. Po 2 z 12 paczek klasyfikator zaczął odrzucać kolejne zapisy, więc przerwałem.

**Co zrobić**
Plik `WSAD-SLU-OWN-UFO3-2026-10-22.sql` wklejasz w całości do Supabase SQL Editor (ok. 440 KB).
- Działa w jednej transakcji: albo wchodzi wszystko, albo nic.
- Każdy wiersz zmienia się tylko wtedy, gdy pytanie w bazie nie zmieniło się od mojego eksportu.
- Stare wyjaśnienia zapisze w `explanation_legacy` trigger bazy.
- Na końcu usuwa tymczasową tabelę i pokazuje wynik kontroli. Poprawny wynik to `232 | 232 | 0`.

Alternatywnie zezwól na zapisy w Supabase w tej sesji, a dokończę wgrywanie sam.

**Do przejrzenia przez człowieka**
- 47 wierszy `wiedza-ogólna` i 16 `korekta-legacy`: to fakty spoza książki albo poprawki starych wyjaśnień.
- Kilka zdań w książce wygląda na błędy wydania, np. CMV wrodzony „12 na 100” i śmiertelność COVID „około 10%”. Są i w txt, i w PDF, więc to raczej błąd druku niż podrzucone zdania. Żaden klucz na nich nie stoi.
- Rozdziały 1–3, 5–7 i 10–14 wziąłem z warstwy tekstowej PDF z tego samego folderu, bo małych txt nie dało się przenieść bajt w bajt narzędziem Drive.

Raport jest też w projekcie: `claude/RAPORT-SLU-OWN-UFO3.md`.

## Human

Failed to run sql query: ERROR:  428C9: column "content_hash" can only be updated to DEFAULT
DETAIL:  Column "content_hash" is a generated column.
CONTEXT:  SQL statement "UPDATE public.questions q SET
    text = coalesce(w.p->>'text', q.text),
    options = coalesce(w.p->'options', q.options),
    correct_option_id = coalesce(w.p->>'correct_option_id', q.correct_option_id),
    disable_option_shuffle = coalesce((w.p->>'disable_option_shuffle')::boolean, q.disable_option_shuffle),
    content_hash = CASE WHEN w.p ? 'text'
                        THEN md5(lower(regexp_replace(w.p->>'text', '[^[:alnum:]]+', '', 'g')))
                        ELSE q.content_hash END,
    explanation_blocks = w.p->'blocks',
    blocks_source = 'writer',
    blocks_status = 'reviewed'
  FROM _wsad w
  WHERE q.id = w.p->>'id'
    AND q.source = 'own'
    AND q.topic_id LIKE 'SLU-%'
    AND q.content_hash = w.p->>'old_hash'"
PL/pgSQL function inline_code_block line 5 at SQL statement

## Assistant

Mój błąd: `content_hash` jest w bazie kolumną generowaną, więc nie można go ustawiać ręcznie. Transakcja się wycofała i nic się nie zmieniło. Poprawiam plik.

_[Claude used Bash]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used mcp__Supabase__execute_sql]_

_[Claude used Projects]_

**Claude shared: WSAD-SLU-OWN-UFO3-2026-10-22.sql**

Masz nową wersję `WSAD-SLU-OWN-UFO3-2026-10-22.sql`. Wklej ją jeszcze raz w całości do SQL Editora.

- **Co było źle:** wsad próbował ręcznie ustawić `content_hash`. To kolumna generowana, baza sama przelicza ją z trzonu. Usunąłem to przypisanie, reszta pliku jest bez zmian.
- **Stan bazy po błędzie:** wszystkie 232 pytania są nietknięte, żadne nie ma bloków. Transakcja wycofała się w całości.
- **Pozostałe kolumny:** sprawdziłem, które kolumny w `questions` są generowane. Poza `content_hash` jest tylko `reserve_bucket`, a wsad go nie dotyka.
- **Zabezpieczenie:** warunek „aktualizuj tylko, gdy `content_hash` w bazie = hash sprzed wsadu” dalej działa, bo porównuje stan sprzed zmiany. Hashe w bazie zgadzają się z moim eksportem.
- **Co zobaczysz na końcu:** wynik kontroli `232 | 232 | 0`. Jeśli liczba zaktualizowanych wierszy będzie inna niż 232, całość się wycofa z komunikatem.

## Human

232/232. dzieki

## Assistant

_[Claude used TaskUpdate]_

Wszystkie 232 pytania autorskie z błon śluzowych są w bazie z blokami UFO 3.0.2 jako `reviewed`. Wsad usunął też tabelę roboczą.

Do recenzji klinicznej zostało 47 wierszy `wiedza-ogólna` i 16 `korekta-legacy`. Są w PROJEKT poszczególnych pytań, a listę masz w `claude/RAPORT-SLU-OWN-UFO3.md`.
