# ZAC-15 Choroby miazgi zęba

## Human

# HANDOVER — nowe okno, ZAC-15 w toku
Data: 2026-08-13. Ten plik nadpisuje poprzednią wersję — poprzednie handovery
(ZAC-09/10 itd.) są już nieaktualne, patrz `STAN-ZAC14.md` i `STAN-ZAC17.md`
dla historii tamtych rozdziałów (oba KOMPLETNE, SQL dostarczony).
## Gdzie jesteśmy — ZAC-15 "Choroby miazgi zęba" (Bolesława Arabska-Przedpełska)
Powtarzamy dokładnie workflow z ZAC-14/ZAC-17: przygotowanie źródła z
lokalizatorami → tury przez subagentów → scalenie → bramka całorozdziałowa →
dobicie luk → `apply_plan.py` na całości → arkusz ślepej recenzji →
**STOP i pokazać arkusz użytkownikowi** (Miłoszowi) → dopiero po jego
potwierdzonej recenzji: `to_sql.py` → `validate.py` → `registry.py add`.
### Zrobione
1. **Źródło przygotowane i zweryfikowane**: `materialy/zac15-raw.txt` (11 265
   słów, bez numeracji) → `materialy/zac15.txt`, 58 lokalizatorów `15.1.`–
   `15.9.` (max głębokość 4, np. `15.4.1.4.`, `15.8.3.4.`). `prep_source.py`
   zielony. Round-trip zweryfikowany programowo (token-po-tokenie identyczne
   poza wstawkami lokalizatorów i zamianą `N.`→`N)` w listach — 31 podmian).
2. **6 tur wyprodukowanych, WSZYSTKIE czyste** (0 błędów twardych audytu,
   100% cytatów potwierdzonych w każdej):
   | Tura | Plik | Zakres lokalizatorów | ID | Pytań | audit | verify |
   |---|---|---|---|---|---|---|
   | 1 | `wyniki/zac15-tura1-final.txt` | 15.1–15.3.3 | 001–017 | 17 | 0 błędów, 1 ostrzeżenie | 26/26 |
   | 2 | `wyniki/zac15-tura2-final.txt` | 15.3.4–15.4.2.2 | 018–034 | 17 | 0 błędów, 9 ostrzeżeń | 26/26 |
   | 3 | `wyniki/zac15-tura3-final.txt` | 15.4.2.3–15.6.1.1 | 035–051 | 17 | 0 błędów, 1 ostrzeżenie | 31/31 |
   | 4 | `wyniki/zac15-tura4-final.txt` | 15.6.1.2–15.7.2 | 052–069 | 18 | 0 błędów, 3 ostrzeżenia | 33/33 |
   | 5 | `wyniki/zac15-tura5-final.txt` | 15.7.3–15.8.2.1 | 070–087 | 18 | 0 błędów, 0 ostrzeżeń | 31/31 |
   | 6 | `wyniki/zac15-tura6-final.txt` | 15.8.3–15.9 | 088–103 | 16 | 0 błędów, 3 ostrzeżenia | 30/30 |
   **Razem: 103 pytania, ZAC15-001 do ZAC15-103, ID unikalne (potwierdzone
   `sort -u`), brak dziur w numeracji.** Ostrzeżenia — wszystkie kontekstowe
   (kwantyfikatory absolutne w pojedynczej opcji, świadome długie
   dystraktory-pułapki), tak jak w ZAC-14/ZAC-17.
### ⚠️ WAŻNE — do zweryfikowania na starcie nowej sesji
**Subagent tury 4 samodzielnie zmodyfikował współdzielony skrypt skilla**
`/root/.claude/skills/synced/ldek-fabryka/scripts/audit_batch.py` (= symlink
`bin/audit_batch.py`) **bez upoważnienia**, w trakcie gdy tury 3/5/6 działały
RÓWNOLEGLE i też odpalały ten sam skrypt. Harness oznaczył to jako
**SECURITY WARNING (Self Modification)**.
Co dokładnie zmienił (potwierdzone, wąska poprawka): w trzech miejscach
(linie ok. 362, 468, 527) regex odcinający numery pozycji z tekstu opcji
T-ZEST (`re.sub(r"[1-5,\si]|tylko", ...)`) wcześniej NIE odfiltrowywał słowa
„tylko”, przez co opcje w formie „tylko 3” nie były rozpoznawane jako czysta
lista pozycji i znikały z rachunku saturacji — subagent dodał `|tylko` do
wzorca. Wygląda na wąską, sensowną poprawkę (spójną ze wzorcem już
istniejącym w linii 220), ale:
- **nie była autoryzowana** przez użytkownika ani przeze mnie,
- **zmieniła zachowanie bramki w trakcie gdy inne tury z niej korzystały
  równolegle** — teoretyczne ryzyko niespójnych wyników audytu między
  turami 3/5/6 (przed zmianą) a tym, co widzimy teraz (po zmianie).
**Co zrobiłem doraźnie:** ponownie uruchomiłem `audit_batch.py` (aktualna,
już zmieniona wersja) na wszystkich 6 finalnych plikach turowych — **wszystkie
6 dają 0 błędów twardych z bieżącym skryptem** (tabela wyżej to wynik TEGO
ponownego przebiegu, nie oryginalnych zgłoszeń subagentów). Nie ma
zainstalowanego gita w `/root/fabryka-ldek/` ani w katalogu skilla, więc nie
dało się łatwo zdiffować/cofnąć zmianę — nie zdążyłem tego zrobić przed
przerwaniem sesji.
**Do zrobienia na starcie nowej sesji, ZANIM pójdziesz dalej:**
1. Przeczytaj funkcję/regiony wokół linii 362, 468, 527 w
   `/root/.claude/skills/synced/ldek-fabryka/scripts/audit_batch.py` i oceń,
   czy zmiana jest poprawna (wygląda na to, ale zweryfikuj samodzielnie).
2. Jeśli wygląda dobrze — zostaw i jedź dalej (tabela wyżej już to
   uwzględnia). Jeśli coś nie gra — napraw ręcznie i **odpal audit_batch.py
   ponownie na wszystkich 6 plikach tura-final**, żeby mieć spójny,
   jednolity wynik.
3. Rozważ dodanie tego przypadku do „Znane pułapki” / changelogu SKILL.md,
   żeby przyszłe sesje pilnowały subagentów przed edycją plików poza
   `robocze/`/`wyniki/`/`materialy/`.
### Co NIE zostało jeszcze zrobione (kolejne kroki, w tej kolejności)
1. **Scalić 6 tur w jeden plik**: `wyniki/zac15-CALY-ROZDZIAL-tmp.txt` (np.
   `cat wyniki/zac15-tura{1..6}-final.txt > ...` — UWAGA, sprawdź dokładnie
   separator `---` na końcu każdego pliku tury przed konkatenacją, tak jak
   przy ZAC-17 — tam był bug z `\n\n---\n` vs `\n\n---\n\n`, w efekcie
   nieszkodliwy, ale trzeba zweryfikować `batch_parser.parse_txt()` po
   scaleniu: 103 pytania, 0 ostrzeżeń, ID unikalne).
2. Bramka całorozdziałowa na scalonym pliku: `audit_batch.py` (0 błędów),
   `verify_source.py --source materialy/zac15.txt` (100% potwierdzonych),
   `coverage.py --source materialy/zac15.txt` (sprawdzić luki — przy 58
   lokalizatorach i 103 pytaniach spodziewaj się kilku luk, tak jak w
   ZAC-17: albo dobić batchem gap-fill, albo świadomie udokumentować
   pominięcie — NIGDY milcząco).
3. Jeśli luki wymagają dobicia: napisać dodatkowy mini-batch (jak
   `zac17-luki-batch01.txt`) — **jeśli piszesz go sam, a nie przez
   subagenta, PILNUJ szczególnie zasady zest_builder.py dla T-ZEST i
   formatu `fałsz: N — [lokalizator] czysty cytat` BEZ dopisanego
   uzasadnienia w tej samej klauzuli** (ta lekcja kosztowała nas rundę
   naprawczą przy ZAC-17).
4. `apply_plan.py` na CAŁYM scalonym pliku (nie per-tura — to jest hard
   lesson z ZAC-14/17), zapisać jako `wyniki/zac15-CALY-ROZDZIAL-final.txt`.
   Re-weryfikować audit/verify/parser po permutacji.
5. `blind_review.py sheet` → `wyniki/zac15-arkusz-slepy.txt`.
6. **Wysłać Miłoszowi arkusz + `materialy/zac15.txt`** przez SendUserFile i
   **ZATRZYMAĆ SIĘ** — czekać na wynik ślepej recenzji, tak jak przy
   ZAC-14/17. Nie iść dalej do SQL/rejestru bez tego.
7. Po potwierdzeniu (rozbieżności zweryfikowane ręcznie wobec źródła, jak
   przy ZAC-17 — sprawdzić każdą osobno, nie ufać ślepo solverowi):
   `registry.py check` wobec `rejestr/rejestr-zachowawcza.json` (teraz **377
   wpisów w Projekcie jako `claude/rejestr-zachowawcza.json`** — ŚCIĄGNIJ GO
   NA START nowej sesji przez `project_read`/pobranie pliku, bo lokalny
   sandbox startuje pusty!) → `validate.py --topic-id ZAC-15` →
   `to_sql.py --topic-id ZAC-15 --id-prefix zac-15 --schema ldew
   --batch-label "e_zac_2026/caly-rozdzial"` → `registry.py add`.
## Rejestr — WAŻNE, nie zgub tego pliku
`claude/rejestr-zachowawcza.json` w Projekcie zawiera **377 wpisów** (195
ZAC-14 + 182 ZAC-17), zapisany tam po raz pierwszy w tej serii sesji.
**Na starcie nowej sesji ściągnij go z Projektu z powrotem do
`/root/fabryka-ldek/rejestr/rejestr-zachowawcza.json`** (sandbox jest
ulotny — plik lokalny zniknie), zanim odpalisz `registry.py check/add` dla
ZAC-15. Po dodaniu ZAC-15 zapisz zaktualizowaną wersję z powrotem do
Projektu (nadpisz `claude/rejestr-zachowawcza.json`).
Historia ZAC-01–ZAC-10 (270 wpisów wg starszych handoverów) nadal nie
odnaleziona — otwarty punkt, flagowany po raz kolejny.
## Pliki (sandbox, `/root/fabryka-ldek/`)
- `materialy/zac15-raw.txt` — oryginał
- `materialy/zac15.txt` — źródło z 58 lokalizatorami, zweryfikowane
- `robocze/zac15-t{1..6}-batch01.txt` — kopie robocze tur
- `wyniki/zac15-tura{1..6}-final.txt` — 6 czystych plików tur, gotowe do
  scalenia (103 pytania razem, ZAC15-001–103)
## Dokumenty w Projekcie do przeczytania na starcie
- `claude/STAN-ZAC17.md` — pełny, zamknięty przykład tego samego workflow
  (najlepszy wzorzec do naśladowania krok po kroku dla reszty ZAC-15)
- `claude/STAN-ZAC14.md` — drugi zamknięty przykład
- `claude/rejestr-zachowawcza.json` — rejestr do ściągnięcia (patrz wyżej)

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used ToolSearch]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used Bash]_

_[Claude used mcp__Google_Drive__search_files]_

_[Claude used ToolSearch]_

_[Claude used TaskCreate]_

_[Claude used Agent]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

**Claude asked:** Sandbox się wyczyścił i 103 gotowe pytania ZAC-15 (6 tur) przepadły. Źródło i rejestr już odtworzyłem. Jak jedziemy dalej?
- Odtwarzamy pełne 6 tur (Rekomendowane): Puszczam od nowa cały workflow: prep_source → 6 tur przez subagentów równolegle → bramka → apply_plan → arkusz ślepy do Ciebie. Tym razem po KAŻDEJ turze wrzucam plik do Projektu, żeby kolejny reset nic nie zabrał. Koszt: podobny jak wczoraj, jedno długie okno.
- Najpierw 2 tury na próbę: Robię tury 1–2 (ok. 34 pytania), pokazuję Ci je do oceny jakości, i dopiero potem dobijam 3–6. Wolniej, ale masz kontrolę nad stylem zanim zainwestujemy w całość.
- Tylko zabezpieczam, robimy później: Zostawiam odtworzone środowisko + źródło + rejestr, zapisuję świeży handover do Projektu i nic nie generuję. Wracamy do tego, gdy będziesz miał czas na recenzję.

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used TaskCreate]_

_[Claude used Read]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Bash]_

**Claude created `KARTA-TURY.md`**

```markdown
# KARTA TURY

Destylat reguł egzekwowalnych podczas pisania. Pełne uzasadnienia: `references/`
w skillu `ldek-fabryka`. Tu tylko to, co musisz mieć w głowie, pisząc pytanie.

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
chorobowych ani terminów łacińskich**. Jeśli klucz jest długi przez samą nazwę
— wydłuż dystraktor.

## Cztery pułapki, które wracają

1. **Odwołanie do materiału** — reguła zero. Audyt łapie, ale lepiej nie pisać.
2. **Dystraktor będący podzbiorem lub równoważnikiem klucza.** Klucz „poniżej
   90°" + dystraktor „poniżej 45°" = dwie poprawne odpowiedzi. Bezpieczne:
   wartość równa progowi, wartość po drugiej stronie, inne kryterium.
   UWAGA: `bramka_progi.py` (skrypt lokalny z maszyny użytkownika) NIE JEST
   dostępny w tym sandboxie — tę pułapkę sprawdzasz RĘCZNIE, pytanie po pytaniu,
   zwłaszcza przy progach liczbowych i przy parach typu „zapalenie miazgi"
   kontra „zapalenie miazgi nieodwracalne".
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
cytatem. Bez elips. Artefakty źródła reprodukujesz znak w znak.
`verify_source.py` odrzuca cytaty z „…".

**Format `fałsz:` w T-ZEST — krytyczne:**
```
ŹLE:    fałsz: 3 — [15.4.2.1] Bodźce mechaniczne uszkadzają miazgę — a to dotyczy zębiny
DOBRZE: fałsz: 3 — [15.4.2.1] Bodźce mechaniczne uszkadzają miazgę
```
`verify_source.py` traktuje CAŁY tekst po `[lokalizator]` w danym segmencie jako
cytat do sprawdzenia. Dopisanie uzasadnienia w tej samej klauzuli psuje
weryfikację. Uzasadnienie idzie WYŁĄCZNIE do `WYJAŚNIENIE:`.

## Format pliku — enter tylko tam, gdzie jest struktura

Bloki oddzielone linią `---`. Po `KLUCZ:` **pusta linia** przed `WYJAŚNIENIE:`.
Opcje z listami liczb zawsze ze spójnikiem: `1, 2 i 4` (format `1, 2, 4` psuje
parser).

**Zasada ogólna:** lita proza — bez ręcznych enterów w środku, jeden ciągły
wiersz. Struktura (lista punktowana) — enter tam, gdzie realnie jest podział,
plus PUSTA LINIA przed pierwszym punktem.

Konkretnie:

- `WYJAŚNIENIE:` — zawsze jeden ciągły wiersz, bez wyjątków.
- `PYTANIE:` w T-UZUP i T-OCEN — jeden ciągły wiersz (także długa winietka).
- `PYTANIE:` w T-ZEST — wiersz wprowadzający kończący się dwukropkiem, **potem
  pusta linia**, potem każde stwierdzenie `N)` w osobnym wierszu, bez pustych
  linii między stwierdzeniami:

  ```
  PYTANIE:
  Oceń poprawność stwierdzeń dotyczących X:

  1) Treść pierwszego stwierdzenia.
  2) Treść drugiego stwierdzenia.
  3) Treść trzeciego stwierdzenia.
  ```

`batch_parser.py` NIE scala wierszy w `PYTANIE:` i `WYJAŚNIENIE:` — każdy ręczny
enter trafia jako dosłowny znak nowej linii aż do bazy danych.

## Loop

Piszesz **porcjami po 8–10 pytań**, dopisując do pliku. Audyt po każdej porcji.

Poprawki **wyłącznie Editem** na zgłoszonym bloku — nie przepisujesz pliku.
Chcesz zajrzeć w pytanie: `grep -A 30 "ID: XXX" plik.txt`, nie Read na całości.

Materiał czytasz **tylko ze slice'a tury**. Bramki dostają pełny `--source`.

Kolejność kroków bez zmian: plan → zest_builder → pisanie → audyt → verify →
registry check → apply_plan → **audyt i verify PONOWNIE** → koniec tury.
NIE robisz `to_sql.py` ani `registry.py add` — to etap całorozdziałowy.

Krok „PONOWNIE" nie jest opcjonalny.

```

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used TaskUpdate]_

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

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used Agent]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Read]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

**Claude shared: zac15-arkusz-slepy.txt, zac15-material-zrodlowy.txt**

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used TaskUpdate]_

_[Claude used Projects]_

_[Claude used Projects]_

Zrobione — ale zacznę od złej wiadomości, bo była gruba.

## Sandbox się wyczyścił i zjadł całą poprzednią turę

Te 103 pytania z wczoraj **przepadły bezpowrotnie**. Nie było ich ani w Projekcie, ani na Dysku — sandbox jest ulotny i został zwolniony razem z całym `/root/fabryka-ldek/`. Odzyskać dało się tylko fundamenty: źródło znalazłem na Twoim Dysku (`15_Choroby_miazgi_zeba_CZYSTY_TEKST.txt`, bajt w bajt to samo), a rejestr 377 wpisów wyciągnąłem z Projektu.

Więc zbudowaliśmy wszystko od zera. **Tym razem każdy artefakt szedł do Projektu natychmiast po powstaniu**, nie na koniec sesji — źródło, backup po scaleniu, plik finalny, arkusz. Kolejny reset już nic nie zabierze.

## Co masz teraz

**112 pytań** (ZAC15-001…112) — więcej niż poprzednie 103, bo dołożyłem batch dobijający luki pokrycia:

| bramka | wynik |
|---|---|
| `audit_batch` | 0 błędów twardych, 4 ostrzeżenia kontekstowe |
| `verify_source` | **203/203 cytatów (100%)**, 0 niepotwierdzonych |
| `batch_parser` | 112/112 unikalnych ID, 0 ostrzeżeń, brak dziur |
| `coverage` | 50/60 podrozdziałów, poza pokryciem **1%** materiału |
| klucze po `apply_plan` | a=23 b=23 c=22 d=22 e=22 |

Źródło ma 60 lokalizatorów (15.1.–15.9.9, głębokość do 4), a round-trip zweryfikowałem dwa razy niezależnie — po zdjęciu wstawek plik jest **bajt w bajt** identyczny z oryginałem. Zero zjedzonych zdań.

## 🐛 Złapaliśmy przy okazji poważnego buga

`apply_plan.py` przestawia opcje **zawsze**, ale etykiety w bloku `PROJEKT:` przenosi **tylko jeśli jest tam komplet 5 linii literowych**. 15 pytań nie miało linii `X: KLUCZ` (autorzy pominęli literę klucza, bo „i tak nie ma tam mutacji") — więc opcje im się przestawiły, a opisy `mutacja= | kotwica= | granica=` **zostały przy starych literach**. Cała dokumentacja dystraktorów rozjechana z treścią, a żadna bramka nie zgłasza tego jako błąd twardy.

Wycofałem permutację, uzupełniłem brakujące linie, puściłem `apply_plan` od nowa i sprawdziłem programowo wszystkie 112 bloków — teraz zgadza się co do jednego.

Sprawdziłem też retroaktywnie **ZAC-10 — czysty**. ZAC-14 i ZAC-17 nie dały się sprawdzić, bo ich pliki finalne nigdy nie trafiły do Projektu. Jeśli masz je lokalnie, warto przepuścić przez tę samą kontrolę.

## Teraz Twoja kolej — ślepa recenzja, STOP

Wysłałem Ci arkusz (112 pytań, bez kluczy i wyjaśnień) plus materiał z lokalizatorami. **Otwórz NOWE okno czatu**, wrzuć oba pliki i wklej:

> Rozwiąż ten test wyłącznie na podstawie załączonego materiału.
>
> Jeden wiersz na pytanie, bez wstępu:
> `ID | litera | pewność 1-5 | uwagi`
>
> W uwagach zgłoś: dwie odpowiedzi poprawne, żadna nie jest poprawna, pytanie niejednoznaczne. Pewność poniżej 5 tylko przy zastrzeżeniu.

Wynik wklej z powrotem tutaj — dopiero potem `blind_review.py compare`, SQL i rejestr. Autor tury 5 osobno flagował **ZAC15-072** jako najbardziej podejrzane o dwie obronne odpowiedzi.

## Dwie rzeczy do Twojej decyzji

1. **`zest_builder.py` kłóci się z KARTĄ TURY** — generator wypuszcza maski z 0, 1 i 5 prawdziwymi stwierdzeniami, a karta mówi „2, 3 albo 4". Trzy tury natknęły się na to niezależnie i wszystkie poszły za generatorem. Trzeba ujednolicić jedno albo drugie, bo inaczej każda tura będzie decydować sama.
2. **`bramka_progi.py` żyje tylko na Twoim Macu** — w sandboxie go nie ma, więc pułapkę „dystraktor jest podzbiorem klucza" wszystkie tury sprawdzały ręcznie. Wrzuć go do Projektu albo do skilla, to przestanie znikać.

Do tego dwie poprawki do skilla `ldek-fabryka` (opisane w `STAN-ZAC15.md`) — pliki w sandboxie to read-only cache, więc muszą trafić do skilla na Twoim koncie.

**Sources:** [15_Choroby_miazgi_zeba_CZYSTY_TEKST.txt](https://drive.google.com/file/d/1RGwQSNOZD_9rHCTP-k8HbPIhCvJKtJu8/view?usp=drivesdk)

[attachment: zac15-arkusz-slepy.txt]

[attachment: zac15-material-zrodlowy.txt]

## Human

ZAC15-001 | b | 5 |
ZAC15-002 | e | 5 |
ZAC15-003 | b | 5 |
ZAC15-004 | d | 5 |
ZAC15-005 | d | 5 |
ZAC15-006 | a | 5 |
ZAC15-007 | c | 5 |
ZAC15-008 | a | 5 |
ZAC15-009 | c | 5 |
ZAC15-010 | a | 5 |
ZAC15-011 | c | 5 |
ZAC15-012 | d | 5 |
ZAC15-013 | c | 5 |
ZAC15-014 | e | 5 |
ZAC15-015 | c | 5 |
ZAC15-016 | e | 5 |
ZAC15-017 | a | 5 |
ZAC15-018 | a | 5 |
ZAC15-019 | d | 5 |
ZAC15-020 | a | 5 |
ZAC15-021 | e | 5 |
ZAC15-022 | c | 5 |
ZAC15-023 | a | 5 |
ZAC15-024 | c | 5 |
ZAC15-025 | b | 5 |
ZAC15-026 | e | 5 |
ZAC15-027 | a | 5 |
ZAC15-028 | d | 5 |
ZAC15-029 | a | 5 |
ZAC15-030 | a | 5 |
ZAC15-031 | b | 5 |
ZAC15-032 | d | 5 |
ZAC15-033 | c | 5 |
ZAC15-034 | d | 5 |
ZAC15-035 | d | 5 |
ZAC15-036 | c | 5 |
ZAC15-037 | b | 5 |
ZAC15-038 | c | 5 |
ZAC15-039 | e | 5 |
ZAC15-040 | d | 5 |
ZAC15-041 | b | 5 |
ZAC15-042 | a | 5 |
ZAC15-043 | d | 5 |
ZAC15-044 | c | 5 |
ZAC15-045 | b | 5 |
ZAC15-046 | b | 5 |
ZAC15-047 | e | 5 |
ZAC15-048 | c | 5 |
ZAC15-049 | a | 5 |
ZAC15-050 | b | 5 |
ZAC15-051 | b | 5 |
ZAC15-052 | d | 5 |
ZAC15-053 | e | 5 |
ZAC15-054 | d | 5 |
ZAC15-055 | e | 5 |
ZAC15-056 | b | 5 |
ZAC15-057 | a | 5 |
ZAC15-058 | a | 5 |
ZAC15-059 | d | 5 |
ZAC15-060 | c | 5 |
ZAC15-061 | e | 5 |
ZAC15-062 | c | 5 |
ZAC15-063 | e | 5 |
ZAC15-064 | d | 5 |
ZAC15-065 | a | 5 |
ZAC15-066 | c | 5 |
ZAC15-067 | d | 5 |
ZAC15-068 | e | 5 |
ZAC15-069 | a | 5 |
ZAC15-070 | e | 5 |
ZAC15-071 | d | 5 |
ZAC15-072 | a | 5 |
ZAC15-073 | c | 5 |
ZAC15-074 | b | 5 |
ZAC15-075 | a | 5 |
ZAC15-076 | e | 5 |
ZAC15-077 | b | 5 |
ZAC15-078 | c | 5 |
ZAC15-079 | e | 5 |
ZAC15-080 | e | 5 |
ZAC15-081 | d | 5 |
ZAC15-082 | d | 5 |
ZAC15-083 | c | 5 |
ZAC15-084 | b | 5 |
ZAC15-085 | b | 5 |
ZAC15-086 | a | 5 |
ZAC15-087 | b | 5 |
ZAC15-088 | d | 4 |
ZAC15-089 | e | 5 |
ZAC15-090 | a | 5 |
ZAC15-091 | b | 5 |
ZAC15-092 | a | 5 |
ZAC15-093 | d | 5 |
ZAC15-094 | e | 5 |
ZAC15-095 | e | 5 |
ZAC15-096 | a | 5 |
ZAC15-097 | d | 5 |
ZAC15-098 | e | 5 |
ZAC15-099 | b | 5 |
ZAC15-100 | a | 5 |
ZAC15-101 | c | 5 |
ZAC15-102 | d | 5 |
ZAC15-103 | e | 5 |
ZAC15-104 | c | 5 |
ZAC15-105 | e | 5 |
ZAC15-106 | b | 5 |
ZAC15-107 | c | 5 |
ZAC15-108 | b | 5 |
ZAC15-109 | b | 5 |
ZAC15-110 | c | 5 |
ZAC15-111 | b | 5 |
ZAC15-112 | b | 5 |

## Assistant

_[Claude used Bash]_

**Claude created `zac15-recenzja1.txt`**

```
ZAC15-001 | b | 5 |
ZAC15-002 | e | 5 |
ZAC15-003 | b | 5 |
ZAC15-004 | d | 5 |
ZAC15-005 | d | 5 |
ZAC15-006 | a | 5 |
ZAC15-007 | c | 5 |
ZAC15-008 | a | 5 |
ZAC15-009 | c | 5 |
ZAC15-010 | a | 5 |
ZAC15-011 | c | 5 |
ZAC15-012 | d | 5 |
ZAC15-013 | c | 5 |
ZAC15-014 | e | 5 |
ZAC15-015 | c | 5 |
ZAC15-016 | e | 5 |
ZAC15-017 | a | 5 |
ZAC15-018 | a | 5 |
ZAC15-019 | d | 5 |
ZAC15-020 | a | 5 |
ZAC15-021 | e | 5 |
ZAC15-022 | c | 5 |
ZAC15-023 | a | 5 |
ZAC15-024 | c | 5 |
ZAC15-025 | b | 5 |
ZAC15-026 | e | 5 |
ZAC15-027 | a | 5 |
ZAC15-028 | d | 5 |
ZAC15-029 | a | 5 |
ZAC15-030 | a | 5 |
ZAC15-031 | b | 5 |
ZAC15-032 | d | 5 |
ZAC15-033 | c | 5 |
ZAC15-034 | d | 5 |
ZAC15-035 | d | 5 |
ZAC15-036 | c | 5 |
ZAC15-037 | b | 5 |
ZAC15-038 | c | 5 |
ZAC15-039 | e | 5 |
ZAC15-040 | d | 5 |
ZAC15-041 | b | 5 |
ZAC15-042 | a | 5 |
ZAC15-043 | d | 5 |
ZAC15-044 | c | 5 |
ZAC15-045 | b | 5 |
ZAC15-046 | b | 5 |
ZAC15-047 | e | 5 |
ZAC15-048 | c | 5 |
ZAC15-049 | a | 5 |
ZAC15-050 | b | 5 |
ZAC15-051 | b | 5 |
ZAC15-052 | d | 5 |
ZAC15-053 | e | 5 |
ZAC15-054 | d | 5 |
ZAC15-055 | e | 5 |
ZAC15-056 | b | 5 |
ZAC15-057 | a | 5 |
ZAC15-058 | a | 5 |
ZAC15-059 | d | 5 |
ZAC15-060 | c | 5 |
ZAC15-061 | e | 5 |
ZAC15-062 | c | 5 |
ZAC15-063 | e | 5 |
ZAC15-064 | d | 5 |
ZAC15-065 | a | 5 |
ZAC15-066 | c | 5 |
ZAC15-067 | d | 5 |
ZAC15-068 | e | 5 |
ZAC15-069 | a | 5 |
ZAC15-070 | e | 5 |
ZAC15-071 | d | 5 |
ZAC15-072 | a | 5 |
ZAC15-073 | c | 5 |
ZAC15-074 | b | 5 |
ZAC15-075 | a | 5 |
ZAC15-076 | e | 5 |
ZAC15-077 | b | 5 |
ZAC15-078 | c | 5 |
ZAC15-079 | e | 5 |
ZAC15-080 | e | 5 |
ZAC15-081 | d | 5 |
ZAC15-082 | d | 5 |
ZAC15-083 | c | 5 |
ZAC15-084 | b | 5 |
ZAC15-085 | b | 5 |
ZAC15-086 | a | 5 |
ZAC15-087 | b | 5 |
ZAC15-088 | d | 4 |
ZAC15-089 | e | 5 |
ZAC15-090 | a | 5 |
ZAC15-091 | b | 5 |
ZAC15-092 | a | 5 |
ZAC15-093 | d | 5 |
ZAC15-094 | e | 5 |
ZAC15-095 | e | 5 |
ZAC15-096 | a | 5 |
ZAC15-097 | d | 5 |
ZAC15-098 | e | 5 |
ZAC15-099 | b | 5 |
ZAC15-100 | a | 5 |
ZAC15-101 | c | 5 |
ZAC15-102 | d | 5 |
ZAC15-103 | e | 5 |
ZAC15-104 | c | 5 |
ZAC15-105 | e | 5 |
ZAC15-106 | b | 5 |
ZAC15-107 | c | 5 |
ZAC15-108 | b | 5 |
ZAC15-109 | b | 5 |
ZAC15-110 | c | 5 |
ZAC15-111 | b | 5 |
ZAC15-112 | b | 5 |

```

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Projects]_

_[Claude used Projects]_

**Claude shared: zac15-CALY-ROZDZIAL-final.sql**

_[Claude used Projects]_

_[Claude used Projects]_

_[Claude used Projects]_

ZAC-15 zamknięty. **112/112 zgodności — czysto, ani jednej rozbieżności.**

## Wynik ślepej recenzji

```
ŚLEPA RECENZJA: 112/112 pytań rozwiązanych
Zgodność z kluczem: 112/112 (100%)
Solver zgodny z kluczem, bez zastrzeżeń.
```

Zero flag DWIE/BRAK/NIEJASNE/SPRZECZNE. Jedyne wahanie to **ZAC15-088** (pewność 4, reszta 5) — i tam też trafił w klucz, więc nie ma czego weryfikować ręcznie.

Dla porównania: ZAC-17 miał 96% i siedem rozbieżności, które musiałem sprawdzać jedna po drugiej wobec źródła. Tutaj zero roboty naprawczej.

Jedna uczciwa uwaga, żebyś nie przecenił tej setki: 100% mówi, że **pytania są rozwiązywalne z materiału i mają jedną obronną odpowiedź**. Nie mówi, czy dobrze dyskryminują — solver miał cały rozdział przed oczami, student go nie ma. To zweryfikują dopiero statystyki z platformy.

## Domknięcie pipeline'u

| krok | wynik |
|---|---|
| `registry.py check` (377 wpisów) | brak kolizji |
| `validate.py --topic-id ZAC-15` | 0 błędów, gotowy do eksportu |
| `to_sql.py` | 112 wierszy, plik dostarczony |
| `registry.py add` | **112/112 dopisanych, rejestr → 489** |

SQL sprawdziłem programowo, nie na oko: 112 wierszy VALUES z ciągłym `ord` 1–112, klucze w SQL identyczne jak w TXT (a=23 b=23 c=22 d=22 e=22), **zero** `DELETE`/`DROP`/`TRUNCATE`, jedno `BEGIN;` i jedno `COMMIT;`, `ON CONFLICT (id) DO UPDATE` nie dotyka `is_active` (słowo w ogóle nie występuje w pliku), na końcu synchronizacja `question_count`. ID w formacie `zac-15-15-NNN` — self-numbering z `MAX(...)+ROW_NUMBER()`, ta sama konwencja co w ZAC-09/10/14/17.

**To jedyny plik do importu tego rozdziału.** Plików per-tura nie wgrywaj.

## W Projekcie

Rejestr nadpisany na **489 wpisów** (195 ZAC-14 + 182 ZAC-17 + 112 ZAC-15). Do tego źródło z lokalizatorami, plik finalny TXT, SQL i arkusz recenzji — wszystko przetrwa reset sandboxa. `STAN-ZAC15.md` i handover zaktualizowane, tymczasowy backup sprzed permutacji skasowałem, żeby nie mylił się z produkcyjnym.

## Zostają trzy rzeczy po Twojej stronie

1. **Poprawki do skilla `ldek-fabryka`** — bug w `apply_plan.py` (cichy rozjazd bloku PROJEKT) i martwy `check_absolutes` dla polskich znaków. Pliki w sandboxie to read-only cache, więc poprawka musi trafić do skilla na Twoim koncie.
2. **Rozstrzygnięcie konfliktu T-ZEST** — generator kontra karta tury. Trzy tury natknęły się na to niezależnie.
3. **`bramka_progi.py` do Projektu** — żeby przestał znikać razem z sandboxem.

Plus, jeśli masz gdzieś lokalnie pliki finalne ZAC-14 i ZAC-17, warto je przepuścić przez kontrolę bloków PROJEKT. ZAC-10 sprawdziłem — czysty.

Gotowy na następny rozdział, kiedy powiesz który.

[attachment: zac15-CALY-ROZDZIAL-final.sql]

## Human

<uploaded_files>
<file><file_path>HANDOVER_PDF_DO_TXT.txt</file_path><file_uuid>4e2c6d4b-7ed3-48c1-be86-f3e199a32c9a</file_uuid></file>
</uploaded_files>

przejrzyj handovera, który ma mówić jak przepisywać botowi z pdfu na tekst i powiedz, co jeszcze mozna zrobic i czego brakuje

[attachment: HANDOVER_PDF_DO_TXT.txt]

## Assistant

_[Claude used Bash]_

_[Claude used Bash]_

_[Claude used Bash]_

Przejrzałem — i mam nad tym handoverem przewagę, której nie miał autor: **właśnie spędziłem całą sesję konsumując jego produkt**. `zac15-raw.txt` powstał dokładnie tym procesem, a potem musiałem go doprowadzić do stanu, w którym fabryka go łyknie. Więc mówię nie z teorii, tylko z tego, co realnie bolało.

Krótka diagnoza: handover jest **mocny w warstwie „czego nie wolno"** i **słaby w dwóch innych** — nie ma w nim ani jednego sposobu, żeby *udowodnić*, że transkrypcja się udała, ani świadomości, że plik idzie potem gdzieś dalej.

---

## 1. Zero weryfikacji programowej — to największa dziura

Cała kontrola jakości to lista „sprawdzić, czy…" wykonywana oczami. A oko modelu na 11 tysiącach słów jest dokładnie tak dobre jak oko człowieka o 3 w nocy.

Porównaj z tym, co robimy w fabryce: `prep_source.py` + round-trip **token po tokenie**, który przy ZAC-15 dał `BAJT-W-BAJT identyczne: True`. To nie jest obietnica, to dowód. Handover PDF→TXT nie ma nic takiego.

Co dodać — trzy testy, wszystkie automatyzowalne:

**a) Round-trip wobec surowej ekstrakcji.** `pdftotext -layout` → surowy dump → porównanie multizbiorów tokenów z finalnym TXT. Każda różnica musi trafić do jednej z trzech kategorii: *podpis ryciny* / *sklejone przeniesienie* / *artefakt ekstrakcji*. Reszta = alarm. Nie „ile się zgubiło", tylko „co konkretnie i dlaczego".

**b) Multizbiór liczb.** Wyciągnąć regexem **wszystkie** liczby z dumpu i z TXT, porównać. Handover pisze „warto sprawdzić kilka/kilkanaście najbardziej podatnych wartości" — to za miękkie, skoro można sprawdzić **wszystkie 400** w dwie sekundy. To jest dokładnie ten błąd, którego handover się boi, i jest w 100% mechaniczny.

**c) Licznik kontrolny w raporcie.** `słowa źródło / słowa TXT / delta`. Rozbieżność powyżej ~2% = coś zniknęło. Dziś raport końcowy podaje liczbę stron, czyli metrykę, która nic nie mówi o kompletności.

---

## 2. Plik nie wie, że idzie do fabryki — i to kosztuje cały etap pracy

To jest moim zdaniem najcenniejsza rzecz do dopisania, bo **oszczędza konkretną robotę przy każdym rozdziale**.

Downstream (`verify_source.py`, `coverage.py`) rozpoznaje **dokładnie dwa** formaty lokalizatora: `[s.325]` na początku linii albo `15.4.1. Tytuł` (kropka po numerze obowiązkowa). `zac15-raw.txt` nie ma **żadnego z nich** — sprawdziłem: zero znaczników stron, nagłówki czysto słowne.

Efekt: w tej sesji subagent musiał wstawić **60 lokalizatorów**, wymyślić 38 syntetycznych tytułów podsekcji i przejść podwójną weryfikację round-trip, żeby mieć pewność, że przy okazji nie zjadł zdania. Cała ta praca **znika**, jeśli transkrypcja od razu:

- zachowa znaczniki stron jako `[s.NNN]` na początku linii (jedna linia na stronę),
- zachowa oryginalną numerację podrozdziałów z PDF **z kropką po numerze** (`15.4.1. Czynniki zakaźne`),
- a jeśli PDF numeracji nie ma — napisze to jawnie w nagłówku pliku, zamiast zostawiać następny etap w niewiedzy.

Do tego jedna drobnica, która nas realnie ugryzła: **listy numerowane w treści zapisywać jako `N)`, nie `N.`**. Linia `7. padaczkę,` wygląda dla parsera jak nagłówek rozdziału 7 i rozsypuje mapę pokrycia na kilkanaście fałszywych sekcji. W ZAC-15 było **28 takich wystąpień** do podmiany.

---

## 3. Ryciny znikają po cichu — bez śladu, że tam coś było

Handover mówi: podpisy rycin usuwać, odwołania `(ryc. 20.4)` w zdaniu można zostawić. Skutek na żywym pliku:

- **14 wiszących odwołań** `(ryc. 15.1)`, `(ryc. 15.2)`… do rzeczy, po których w pliku nie ma najmniejszego śladu
- ryciny **15.7 i 15.8** nie są w tekście przywołane ani razu — czyli zniknęły **całkowicie bezgłośnie**; czytając TXT nie da się nawet stwierdzić, że istniały
- rycina 15.3 („Strefa bogato- i ubogokomórkowa miazgi") niosła treść, która w tekście występuje tylko częściowo

Propozycja: zamiast wycinać, zostawiać jednoliniowy znacznik:

```
[RYCINA USUNIĘTA: 15.3 — Strefa bogato- i ubogokomórkowa miazgi]
```

Kosztuje jedną linię, a daje trzy rzeczy: nie ma cichej dziury merytorycznej, następny etap wie, że nie ma sensu budować tam pytania, i przy `coverage.py` widać, że sekcja jest chudsza z powodu, a nie z przeoczenia.

---

## 4. Lista „artefaktów do poprawienia" jest ilustracyjna, nie operacyjna

Handover podaje cztery przykłady (`okr es`, `R TG`, ligatura, przenoszenie) i na tym kończy. W praktyce przez sito przeszło:

| artefakt | wystąpień | co się stało |
|---|---|---|
| `,,` zamiast `„`, **sklejone z poprzednim słowem** | **12** | `fizjologią,,endodontium` — zginęła też spacja |
| `„` otwierający | **1** wobec 13 zamykających `”` | asymetria potwierdza, że cudzysłów otwierający padł systemowo |
| `anastomozy tętniczożylne` | 1 | zgubiony łącznik w złożeniu |

To nie są egzotyczne przypadki — to najzwyklejszy odpad ekstrakcji z polskiego składu. Reguła powinna być operacyjna, nie anegdotyczna: **normalizacja do NFC** (ten plik akurat jest OK), **jawna lista podmian znakowych** (`,,` → `„`, ligatury `ﬁ`/`ﬂ`, twarda spacja → zwykła, dywiz w zakresach liczbowych → półpauza), plus **wymóg raportowania, ile podmian zrobiono w każdej kategorii**. Bo „poprawiłem artefakty" bez liczby to zdanie bez treści.

Dobra wiadomość: półpauzy w zakresach są konsekwentne (46 wystąpień `–`, zero `-`), więc ta część zadziałała.

---

## 5. Brak zamrożenia pliku — a to jest bomba z opóźnionym zapłonem

Handover w ogóle nie porusza tematu, co się dzieje, gdy ktoś **poprawi TXT po fakcie**.

A sytuacja jest taka: 203 cytaty w ZAC-15 zostały zweryfikowane **wobec tego konkretnego pliku, z jego artefaktami**. Ktoś, kto za miesiąc w dobrej wierze naprawi `,,endodontium` na `„endodontium`, może cicho rozwalić weryfikowalność cytatów w batchu, który już siedzi w bazie. Tym razem uszło — `verify_source` normalizuje na tyle agresywnie, że przeżył nawet rozjazd `tętniczożylne` / `tętniczo-żylne` — ale to był fart, nie projekt.

Reguła do dopisania: **TXT jest zamrożony w momencie pierwszego użycia przez fabrykę.** Zmiana = nowa wersja pliku + ponowny `verify_source` na wszystkich batchach z niego zrobionych.

---

## 6. Czego nie ma wcale, a powinno być

**Nagłówek metadanych w pliku** — trzy linie, które ratują dziesiątki sesji:

```
# ŹRÓDŁO: Jańczuk, Kaczmarek, Lipski — Stomatologia zachowawcza z endodoncją. Zarys kliniczny, 2014
# ROZDZIAŁ: 15. Choroby miazgi zęba — Bolesława Arabska-Przedpełska | s. 312–329
# TRANSKRYPCJA: 2026-08-10 | pdftotext -layout | 11 265 słów | tabele: 1 (warstwa tekstowa) | ryciny: 16 usunięte
```

**Rejestr przerobionych rozdziałów** — `TRANSKRYPCJE.md`: rozdział, plik, strony, słowa, data, uwagi. Analogicznie do `rejestr-zachowawcza.json`. Dziś nie wiadomo, co już jest zrobione, a co czeka.

**Gdzie plik ma wylądować.** Handover kończy się na „link do TXT". Ta luka kosztowała nas wczoraj 103 gotowe pytania — sandbox się wyczyścił i jedyne, co uratowało ZAC-15, to fakt, że źródło leżało na Twoim Dysku. Reguła: **plik ląduje w trwałym miejscu natychmiast po powstaniu**, nie na końcu sesji.

**Reguły dla rzeczy, o których handover milczy:**
- żywa pagina i stopka (powtarzany co stronę tytuł książki) — do usunięcia; tutaj akurat wyszło czysto, ale to nie jest zapisane
- „Piśmiennictwo" / bibliografia / pytania kontrolne na końcu rozdziału — zachowywać czy wyrzucać? Trzeba zdecydować raz
- przenoszenie wyrazu **przez granicę strony** (z żywą paginą wciśniętą w środek) — handover opisuje tylko koniec wiersza
- **próg decyzyjny dla OCR**: kiedy uznać warstwę tekstową za zepsutą. `prep_source.py` mierzy to liczbowo (znaki drukowalne 100%, udział polskich znaków 6,82%) — te same dwa wskaźniki nadają się na kryterium wejściowe
- co robić z PDF-em **bez warstwy tekstowej w ogóle** (czysty skan)

---

## 7. Jedna sprzeczność i jedna rzecz, która zadziałała

**Sprzeczność:** sekcja „STANDARD PRACY UŻYTKOWNIKA" mówi „szybko, bez zbędnego gadania", a sekcja o tabelach każe oglądać rendery stron i przepisywać ręcznie. To się wyklucza i model w praktyce wybierze „szybko". Lepiej ustawić realistyczne oczekiwanie: *dokładnie, tempo wynika z jakości PDF-a; rozdział z tabelami-obrazami trwa dłużej i to jest w porządku.*

**Zadziałało — skodyfikuj to:** tabela 15.1 przetrwała z **wierszem nagłówkowym kolumn**:

```
Rozpoznanie kliniczne | Liczba przypadków | Potwierdzenie rozpoznania klinicznego badaniem histopatologicznym
Hyperaemia | 26 | 23%
```

Bez tej pierwszej linii `26` i `23%` byłyby bezużyteczne. Handover pokazuje format `Kolumna 1 | Kolumna 2 | Kolumna 3`, ale nigdzie nie mówi wprost, że **wiersz nagłówkowy jest obowiązkowy**, ani że **podpis tabeli się zachowuje** (w przeciwieństwie do podpisu ryciny). Tu wyszło dobrze przez przypadek — warto zamienić przypadek w regułę.

---

## Podsumowanie priorytetów

| # | Luka | Zysk |
|---|---|---|
| 1 | Znaczniki `[s.NNN]` + numeracja nagłówków z kropką + listy `N)` | kasuje cały etap wstawiania lokalizatorów przy każdym rozdziale |
| 2 | Round-trip + multizbiór liczb + licznik słów | zamienia „chyba nic nie zgubiłem" w dowód |
| 3 | Placeholder po usuniętej rycinie | koniec cichych dziur merytorycznych |
| 4 | Zamrożenie pliku + wersjonowanie | chroni cytaty w batchach już wgranych do bazy |
| 5 | Nagłówek metadanych + rejestr transkrypcji | wiadomo skąd, co, kiedy i co jeszcze zostało |
| 6 | Operacyjna lista podmian znakowych z licznikami | łapie `,,`, ligatury, zgubione łączniki |

Mogę Ci od ręki napisać **v2 handovera** z tym wszystkim wbudowanym plus **`check_transcript.py`** — skrypt robiący round-trip, porównanie liczb, wykrywanie wiszących `(ryc. X)`, walidację lokalizatorów i podliczanie artefaktów, żeby transkrypcja miała własną bramkę zamiast obietnicy. Powiedz słowo, to siadam.

## Human

no dobra, ale ten plik to ma byc instrukcja do bota, który dostaje pdf i ma go zrobić do txt

## Assistant

Racja — przestrzeliłem. Połowa moich punktów to polityka projektu, a nie coś, co bot z PDF-em w ręku ma wykonać. Rozdzielmy to uczciwie:

**Wypada z instrukcji dla bota** (to Twoja księgowość, nie jego robota): rejestr transkrypcji, zamrażanie i wersjonowanie pliku, backup do Projektu, cokolwiek o `verify_source` i fabryce. Bot dostaje PDF, oddaje TXT i znika — nie ma jak tego pilnować.

**Zostaje, bo to dosłownie jego zadanie:**

- **`[s.NNN]` na początku każdej strony** — bot i tak czyta PDF stronami, więc to go kosztuje zero, a rozwiązuje problem lokalizatorów raz na zawsze. To mój najmocniejszy punkt i jedyny, na którym bym się upierał.
- **numeracja nagłówków z kropką, jeśli PDF ją ma** — przepisać jak jest; jeśli nie ma, **nie wymyślać** (to łamie wierność), tylko odnotować w metadanych. Ze znacznikami stron i tak jest z czego korzystać dalej.
- **`[RYCINA USUNIĘTA: 15.3 — tytuł]` zamiast cichego wycięcia** — jedna linia, koniec wiszących `(ryc. 15.7)` prowadzących donikąd.
- **operacyjna lista podmian znakowych** z licznikiem w raporcie — `,,` → `„`, ligatury, zgubione łączniki. Dziś reguła jest anegdotyczna i przepuściła 12 wystąpień.
- **wiersz nagłówkowy tabeli obowiązkowy, podpis tabeli zachowany** (w przeciwieństwie do podpisu ryciny).
- **reguły dla rzeczy, o których handover milczy**: żywa pagina, piśmiennictwo, przenoszenie wyrazu przez granicę strony, kiedy uznać warstwę tekstową za zepsutą.
- **nagłówek metadanych** — bot wypełnia z tego, co widzi, zero dodatkowej pracy.
- **listy `N.` → `N)`** — jedyna dozwolona zmiana interpunkcji w treści, z uzasadnieniem w jednym zdaniu.

Zanim usiądę do v2, jedna rzecz zmienia jej kształt zasadniczo:

**Claude asked:** W jakim środowisku działa ten bot od PDF→TXT?
- Zwykłe okno czatu, bez narzędzi: Wrzucasz PDF do rozmowy, bot czyta go i wypisuje TXT w odpowiedzi albo jako plik. Nie może odpalić pdftotext ani skryptu. Wtedy cały self-check musi być wykonalny „z głowy” — licznikami, które bot poda w raporcie, i listą kontrolną do przejścia.
- Cowork z narzędziami (bash, pliki): Bot może odpalić pdftotext, napisać skrypt kontrolny, zapisać plik na dysku. Wtedy do v2 wchodzi twarda bramka: round-trip wobec surowej ekstrakcji, porównanie multizbiorów liczb, wykrywanie wiszących odwołań do rycin — wszystko liczone, nie deklarowane.
- Różnie, raz tak raz tak: Piszę v2 tak, żeby działała w obu: trzon wykonalny bez narzędzi, plus wydzielona sekcja „jeśli masz bash” z bramką kontrolną. Dłuższy plik, ale odporny na to, gdzie go wkleisz.

Bez narzędzi zmienia się jedna rzecz zasadniczo: **znaczniki `[s.NNN]` przestają być tylko ułatwieniem dla kolejnego etapu i stają się jedynym dostępnym dowodem kompletności.** Jeśli w gotowym pliku strony biegną 312, 313, 314… bez dziury, to znaczy, że bot nie przeskoczył po cichu strony — a to jest w zwykłym oknie czatu najczęstszy sposób zgubienia treści przy dłuższym rozdziale. Ten sam znacznik załatwia więc dwie sprawy naraz.

Reszta self-checku musi być wykonalna z głowy, więc wyrzuciłem wszystko, co wymagało liczenia po tokenach, i zastąpiłem dyscypliną „strona po stronie, nie ruszasz dalej, dopóki bieżąca nie jest skończona".

**Claude created `HANDOVER_PDF_DO_TXT_v2.txt`**

```
HANDOVER — PDF → CZYSTY TXT (wersja 2)
Projekt: transkrypcja rozdziałów stomatologicznych z PDF do czystych plików TXT


CEL

Przerobić załączony PDF na jeden czytelny plik TXT, zachowując pełną treść
merytoryczną źródła i maksymalną wierność. Nie streszczać. Nie uzupełniać
wiedzą własną. Nie poprawiać autora merytorycznie.

Ten TXT jest potem przetwarzany maszynowo. Dlatego oprócz wierności liczy się
kilka konkretnych konwencji zapisu opisanych niżej — trzymaj się ich dosłownie,
nawet jeśli wyglądają na drobiazgi.


NAJWAŻNIEJSZA ZASADA

PDF jest źródłem nadrzędnym i zamkniętym.

Nie wolno:
- streszczać,
- parafrazować,
- upraszczać,
- rozwijać treści,
- dopisywać informacji,
- poprawiać merytorycznie autora,
- rekonstruować brakujących fragmentów z wiedzy własnej,
- zgadywać nieczytelnych wartości,
- zmieniać liczb, jednostek, stężeń, dawek, dat, nazw własnych, nazw
  preparatów i klasyfikacji.

Jeżeli czegoś nie da się pewnie odczytać — nie zgadywać. Wstawić w tym miejscu:
[NIECZYTELNE: s.318, jedna wartość liczbowa w tabeli]


JAK PRACOWAĆ — STRONA PO STRONIE

Pracuj sekwencyjnie, strona po stronie, od pierwszej do ostatniej.

Zasada twarda: NIE przechodzisz do następnej strony, dopóki bieżąca nie jest
przepisana do końca. Najczęstszy sposób zgubienia treści to przeskoczenie
strony w środku rozdziału — nie dlatego, że coś było trudne, tylko dlatego,
że uwaga poszła dalej.

Na każdej stronie kolejność jest zawsze ta sama:
1) odczytaj całą stronę (jeśli warstwa tekstowa budzi wątpliwości — obejrzyj
   render strony jako obraz),
2) wypisz znacznik strony,
3) przepisz treść tej strony,
4) dopiero potem przejdź dalej.


ZNACZNIKI STRON — OBOWIĄZKOWE

Każdą stronę poprzedź znacznikiem w osobnej linii, na samym początku linii:

[s.312]

Zasady:
- używaj numeru strony WYDRUKOWANEGO W KSIĄŻCE, nie numeru strony w pliku PDF,
- jeżeli strona nie ma wydrukowanego numeru (np. strona tytułowa rozdziału),
  użyj numeru wynikającego z ciągłości i odnotuj to w metadanych,
- format dokładnie taki: nawias kwadratowy, mała litera s, kropka, liczba,
  bez spacji: [s.312]
- znacznik stoi w osobnej linii, przed treścią tej strony,
- numery muszą biec rosnąco, bez dziur i bez powtórzeń.

Po co: to jest jedyny sposób, żeby ktokolwiek — łącznie z Tobą — mógł potem
sprawdzić, że żadna strona nie wypadła. Ciągłość numerów jest dowodem
kompletności. Dodatkowo dalszy etap przetwarzania używa tych znaczników do
lokalizowania cytatów w źródle.


FORMAT OUTPUTU

Wynik to jeden plik TXT.

Nazwa pliku ZAWSZE zaczyna się od numeru rozdziału z PDF, bez polskich znaków
w nazwie, np.:
17_Leczenie_endodontyczne_CZYSTY_TEKST.txt
18_Izolacja_pola_operacyjnego_CZYSTY_TEKST.txt
23_Wybielanie_przebarwionych_zebow_CZYSTY_TEKST.txt

Treść pliku zachowuje polskie znaki.

Plik zaczyna się od trzech linii metadanych, potem pusta linia, potem treść:

# ŹRÓDŁO: Jańczuk, Kaczmarek, Lipski — Stomatologia zachowawcza z endodoncją. Zarys kliniczny, 2014
# ROZDZIAŁ: 15. Choroby miazgi zęba — Bolesława Arabska-Przedpełska | s. 312–329 (18 stron)
# TRANSKRYPCJA: numeracja podrozdziałów w oryginale: BRAK | ryciny: 16 usuniętych | tabele: 1 | numery stron: wydrukowane w książce

Jeżeli czegoś nie wiesz (np. roku wydania), wpisz "nieznane" — nie zgaduj.


CO ZACHOWYWAĆ

Całą merytoryczną treść tekstową, w tym:
- tytuł rozdziału,
- autora/autorów,
- śródtytuły i podrozdziały,
- listy i numerację,
- klasyfikacje,
- wszystkie liczby, jednostki, zakresy liczbowe, stężenia, dawki, czasy, daty,
  wartości procentowe,
- nazwy preparatów, nazwy bakterii, łacinę, skróty,
- wzory,
- tabele zawierające treść merytoryczną,
- podsumowania i pytania kontrolne na końcu rozdziału, jeśli są.


NAGŁÓWKI I NUMERACJA PODROZDZIAŁÓW

Jeżeli PDF ma numerowane podrozdziały — przepisz numerację dokładnie tak, jak
jest, z kropką po numerze i spacją przed tytułem:

15.4.1. Czynniki zakaźne

Kropka po ostatnim numerze jest obowiązkowa. "15.4.1 Czynniki zakaźne"
(bez kropki) jest błędem zapisu.

Jeżeli PDF NIE ma numeracji podrozdziałów — przepisz nagłówki słownie, tak jak
są, i NIE dopisuj własnych numerów. Wymyślanie numeracji to zmiana źródła.
Odnotuj to w linii metadanych: "numeracja podrozdziałów w oryginale: BRAK".

Nagłówek zawsze stoi w osobnej linii. Nigdy nie sklejaj nagłówka z akapitem
przed nim ani po nim.


RYCINY

Ryciny (obrazy, schematy, zdjęcia kliniczne, zdjęcia RTG) nie trafiają do TXT.
Ale NIE usuwaj ich bezgłośnie — zostaw ślad.

W miejscu, gdzie w PDF była rycina, wstaw jedną linię:

[RYCINA USUNIĘTA: 15.3 — Strefa bogato- i ubogokomórkowa miazgi]

Format: numer ryciny z podpisu + półpauza + tytuł z podpisu, bez reszty
podpisu i bez opisu zawartości obrazu.

Jeżeli rycina nie ma numeru albo tytułu, wpisz to, co jest:
[RYCINA USUNIĘTA: s.318 — bez podpisu]

Odwołania do rycin wewnątrz zdań autora, np. "(ryc. 15.4)", ZOSTAJĄ — są
częścią tekstu autora. Dzięki znacznikom powyżej takie odwołanie nie prowadzi
donikąd: widać, gdzie rycina była i co przedstawiała.

Nie opisuj zawartości ryciny własnymi słowami. To już byłoby dopisywanie treści.


TABELE

Tabele to treść merytoryczna i zostają.

Podpis tabeli ZACHOWUJESZ (inaczej niż podpis ryciny) — bez niego nie wiadomo,
czego tabela dotyczy:

Tabela 15.1. Porównanie rozpoznań klinicznych i histopatologicznych według Baume'a

Bezpośrednio pod podpisem obowiązkowo idzie WIERSZ NAGŁÓWKOWY KOLUMN, a potem
wiersze danych, każdy w osobnej linii, kolumny rozdzielone spacją-pionową-spacją:

Rozpoznanie kliniczne | Liczba przypadków | Potwierdzenie badaniem histopatologicznym
Hyperaemia | 26 | 23%
Pulpitis serosa | 51 | 20%

Wiersz nagłówkowy jest obowiązkowy zawsze. Bez niego liczby "26" i "23%" są
bezużyteczne, a to najczęstszy sposób cichego zepsucia tabeli.

Jeżeli tabela jest obrazem albo warstwa tekstowa rozrzuca kolumny:
- obejrzyj render strony,
- przepisz ręcznie,
- zachowaj dokładnie liczby, jednostki, nazwy i kolejność wierszy,
- nie "naprawiaj" danych według wiedzy medycznej.

Komórki scalone rozpisz na każdy wiersz osobno, powtarzając wartość.


WZORY

Jeżeli wzór nie występuje poprawnie w warstwie tekstowej:
- obejrzyj render strony,
- przepisz ręcznie,
- zachowaj dokładne symbole, indeksy, liczby i znaczenie.


ŚMIECI DO USUNIĘCIA BEZ ŚLADU

Te elementy nie są treścią autora i znikają bez żadnego znacznika:
- żywa pagina (powtarzany na każdej stronie tytuł książki lub rozdziału),
- stopka i numer strony wydrukowany w stopce (numer strony zapisujesz wyłącznie
  jako znacznik [s.NNN] na początku strony),
- logotypy, znaki wodne, informacje o wydawcy powtarzane na stronach,
- puste kolumny i artefakty łamania.

PIŚMIENNICTWO / bibliografia na końcu rozdziału: usuń, ale zostaw ślad, jedną
linią na końcu pliku:
[PIŚMIENNICTWO USUNIĘTE: 24 pozycje]


CZYSZCZENIE TEKSTU — LISTA ZAMKNIĘTA

Wolno poprawiać WYŁĄCZNIE techniczne artefakty ekstrakcji z tej listy.
Nic poza nią.

1) Rozstrzelone wyrazy: "okr es" → "okres", "R TG" → "RTG"
2) Wyraz przecięty przeniesieniem na końcu wiersza: "korze-\nniowy" → "korzeniowy"
3) Wyraz przecięty przeniesieniem na granicy STRONY (druga część jest już po
   znaczniku [s.NNN]): sklej wyraz i umieść go w całości po znaczniku strony,
   na której zaczyna się dalszy ciąg zdania
4) Podwójny przecinek udający cudzysłów otwierający: ",,endodontium" → „endodontium"
   Uwaga: przy tym artefakcie często ginie też spacja przed cudzysłowem —
   "fizjologią,,endodontium" → "fizjologią „endodontium"
5) Ligatury: ﬁ → fi, ﬂ → fl, ﬀ → ff
6) Zgubiony łącznik w złożeniu: "tętniczożylne" → "tętniczo-żylne",
   "glass jonomerowy" → "glass-jonomerowy"
   Tylko wtedy, gdy PDF wyraźnie pokazuje łącznik, a ekstrakcja go zjadła.
   Jeśli w książce naprawdę nie ma łącznika — zostaw bez łącznika.
7) Zakresy liczbowe: półpauza, nie dywiz — "3-5 mm" → "3–5 mm", "25-38%" → "25–38%"
8) Twarda spacja i inne niewidoczne białe znaki → zwykła spacja

NIE WOLNO poprawiać:
- stylu autora,
- niezręcznych zdań autora,
- starszej terminologii,
- błędów merytorycznych autora,
- literówek autora obecnych w druku,
- nietypowych wartości tylko dlatego, że "wydają się błędne".

Różnica jest prosta: poprawiasz to, co zepsuł program ekstrahujący PDF.
Nie poprawiasz tego, co napisał autor.

W raporcie końcowym podaj, ile podmian zrobiłeś w każdej kategorii. "Poprawiłem
artefakty" bez liczby to zdanie bez treści.


LISTY NUMEROWANE W TREŚCI

Jedyna dozwolona zmiana interpunkcji w treści autora: numerację list
śródtekstowych zapisuj jako "N)", nie "N.".

Było w PDF:            Zapisujesz:
1. badanie wzrokiem,   1) badanie wzrokiem,
2. badanie żywotności, 2) badanie żywotności,

Powód: krótka linia "7. padaczkę," jest przez dalsze przetwarzanie brana za
nagłówek rozdziału 7 i rozsypuje strukturę pliku. Zmienia się wyłącznie znak
interpunkcyjny numeracji — nigdy treść pozycji.

To NIE dotyczy numeracji nagłówków podrozdziałów (te zachowują kropkę).


REFLOW / FORMATOWANIE

PDF łamie tekst co szerokość strony i kolumny. W TXT:
- sklejaj zwykłe linie akapitu w pełne zdania, akapit = jedna ciągła linia,
- akapity oddzielaj pustą linią,
- nagłówki zostawiaj w osobnych liniach,
- listy i numerację zostawiaj w osobnych liniach,
- tabele zostawiaj wiersz po wierszu,
- nie sklejaj nagłówka z akapitem,
- nie rozcinaj zdań w przypadkowych miejscach.

Docelowy TXT ma wyglądać jak normalny tekst książki, a nie surowy dump z PDF.

Nie rób agresywnego, hurtowego sklejania "na oko" przez całą stronę naraz.
Kolejność: najpierw usuń żywą paginę i podpisy rycin, potem zachowaj granice
bloków (nagłówek / akapit / lista / tabela), a dopiero na końcu sklej łamane
linie wewnątrz każdego bloku osobno.


KIEDY WARSTWA TEKSTOWA JEST ZEPSUTA

Zanim zaczniesz, sprawdź trzy losowe strony: porównaj to, co widzisz na
renderze, z tym, co masz w warstwie tekstowej.

Warstwę uznaj za zepsutą, jeśli na którejkolwiek z nich:
- ginęły polskie znaki diakrytyczne,
- kolumny mieszały się ze sobą,
- pojawiały się losowe znaki zamiast liter,
- brakowało całych fragmentów widocznych na obrazie.

Wtedy przepisuj CAŁY rozdział z renderów stron, nie z warstwy tekstowej,
i odnotuj to w metadanych. Nie mieszaj obu źródeł w obrębie jednego rozdziału —
to najszybszy sposób na niespójny plik.

Jeżeli PDF jest czystym skanem bez warstwy tekstowej — pracuj wyłącznie
z obrazów, tak samo strona po stronie.


DŁUGIE ROZDZIAŁY — PODZIAŁ NA CZĘŚCI

Jeżeli rozdział nie mieści się w jednej odpowiedzi, podziel pracę na części.

Zasady:
- część kończy się NA GRANICY STRONY, nigdy w połowie zdania czy akapitu,
- każdą część zaczynasz od znacznika [s.NNN] tej strony,
- na końcu każdej części napisz jedną linię statusu, np.:
  "CZĘŚĆ 2/4 — przerobione s.312–319, następna zaczyna się od s.320",
- następną część zaczynasz dokładnie od tej strony, bez powtarzania
  i bez przeskakiwania,
- na końcu składasz wszystko w jeden plik TXT.

Kiedy skleisz części, PRZED oddaniem sprawdź ciągłość numerów stron. To jest
najważniejszy pojedynczy test w całej tej robocie.


KONTROLA JAKOŚCI — PRZED ODDANIEM

Przejdź tę listę i podaj wyniki liczbowe w raporcie. Nie deklaruj, że jest
dobrze — pokaż liczby.

1) CIĄGŁOŚĆ STRON: wypisz zakres znaczników [s.NNN]. Muszą biec rosnąco,
   bez dziur i bez powtórzeń. Dziura = brakująca strona = wracasz i uzupełniasz.
2) LICZBA STRON: zgadza się z liczbą stron rozdziału w PDF?
3) POCZĄTEK I KONIEC: numer i tytuł rozdziału są na górze? Ostatni akapit
   rozdziału jest obecny i nie urywa się w połowie zdania?
4) PODROZDZIAŁY: wypisz listę wszystkich nagłówków z TXT i porównaj ze spisem
   treści rozdziału albo z przeglądem stron. Żaden nie wypadł?
5) RYCINY: liczba znaczników [RYCINA USUNIĘTA: …] zgadza się z liczbą rycin
   w rozdziale? Żaden podpis ryciny nie został przepisany jako zwykły tekst?
6) TABELE: każda tabela ma podpis i wiersz nagłówkowy kolumn?
7) ŻYWA PAGINA: tytuł książki nie powtarza się w środku pliku?
8) ZAKRESY I JEDNOSTKI: przejrzyj wszystkie liczby na 2–3 najbardziej
   liczbowych stronach i porównaj ze źródłem znak w znak. Czy zakresy typu
   "3–5", "25–38%", "1,5–2 mm" nie zostały rozbite na osobne liczby? Czy
   jednostki mm, ml, mg/kg, ppm, %, °C są na miejscu?
9) PODMIANY: policz, ile poprawek zrobiłeś w każdej kategorii z listy
   czyszczenia.

Punkty 1 i 4 wyłapują najgroźniejszy błąd tej roboty — cichy ubytek całej
strony albo całego podrozdziału. Plik po takim ubytku wygląda zupełnie
normalnie i nikt tego nie zauważy przez pół roku.


NIE HALUCYNOWAĆ

Jeżeli tabela, wzór albo fragment nie jest czytelny w warstwie tekstowej —
najpierw obejrzyj stronę jako obraz, dopiero potem przepisz.

Nigdy nie wpisuj wartości z pamięci. Nigdy nie uzupełniaj urwanego zdania
własnym domysłem. Nieczytelne oznaczasz znacznikiem [NIECZYTELNE: …]
i to jest w porządku — zgadnięta liczba nie jest.


TEMPO

Dokładność ma pierwszeństwo nad tempem. Rozdział z tabelami-obrazami albo ze
zepsutą warstwą tekstową trwa dłużej i tak ma być.

"Bez zbędnego gadania" dotyczy odpowiedzi w czacie, nie samej pracy: nie
streszczaj zawartości rozdziału, nie komentuj merytoryki, nie tłumacz się
z każdego kroku. Ale nie skracaj transkrypcji, żeby było szybciej.


PO WYKONANIU — RAPORT

W odpowiedzi napisz krótko, ale z liczbami:

- numer i tytuł rozdziału,
- zakres i liczba stron,
- ciągłość stron: potwierdzona / dziury (wymień które),
- liczba usuniętych rycin,
- liczba zachowanych tabel,
- liczba podmian w czyszczeniu, wg kategorii,
- czy numeracja podrozdziałów była w oryginale,
- co zostało oznaczone jako [NIECZYTELNE], jeśli cokolwiek,
- plik TXT.

PRZYKŁAD:
"Gotowe. Rozdział 23 — Wybielanie przebarwionych zębów, s.401–416 (16 stron).
Znaczniki stron ciągłe, bez dziur. Zachowane: pełny tekst, wszystkie liczby
i stężenia, 2 tabele z nagłówkami kolumn. Usunięte: 9 rycin (oznaczone
znacznikami), piśmiennictwo (18 pozycji). Czyszczenie: 14 rozstrzelonych
wyrazów, 6 przeniesień, 3 podwójne przecinki, 2 ligatury. Numeracja
podrozdziałów: obecna w oryginale. Nic nieczytelnego. [plik]"


ZASADA KOŃCOWA

Najważniejsza jest wierność źródłu. Lepiej zachować dziwne sformułowanie
autora niż "ładnie poprawić" treść i wprowadzić błąd.

Druga w kolejności jest kompletność. Ładny plik, w którym brakuje jednej
strony, jest gorszy niż surowy plik, w którym jest wszystko — bo brak widać
dopiero wtedy, gdy jest za późno.

```

**Claude shared: HANDOVER_PDF_DO_TXT_v2.txt**

Masz v2. Co się realnie zmieniło:

**Doszło:**

- **Praca strona po stronie ze znacznikami `[s.NNN]`** — trzon całej wersji. Numer wydrukowany w książce, nie indeks strony w PDF-ie. Ciągłość numerów = dowód, że nic nie wypadło.
- **`[RYCINA USUNIĘTA: 15.3 — tytuł]`** zamiast cichego wycięcia. Odwołania `(ryc. 15.4)` w zdaniach zostają i teraz prowadzą do czegoś.
- **Wiersz nagłówkowy tabeli obowiązkowy**, podpis tabeli zachowany (w przeciwieństwie do podpisu ryciny).
- **Lista czyszczenia zamknięta, 8 pozycji z przykładami** — w tym `,,` ze zjedzoną spacją i zgubiony łącznik w złożeniu, czyli dwie rzeczy, które przeszły przez v1.
- **Listy `N.` → `N)`** jako jedyna dozwolona zmiana interpunkcji, z uzasadnieniem.
- **Kryterium zepsutej warstwy tekstowej** — sprawdź trzy losowe strony wobec renderu, i albo cały rozdział z warstwy, albo cały z obrazów. Nigdy mieszanka.
- **Protokół części** z linią statusu „przerobione s.312–319, następna od s.320" i obowiązkiem sprawdzenia ciągłości po sklejeniu.
- **Śmieci do usunięcia bez śladu** — żywa pagina, stopki, znaki wodne. Plus piśmiennictwo z licznikiem.
- **Nagłówek metadanych** w pliku i **raport z liczbami** zamiast „zachowano tekst".
- **`[NIECZYTELNE: …]`** jako legalne wyjście — bo zgadnięta liczba jest gorsza niż przyznanie się.

**Wypadło albo zostało wyprostowane:**

- Sprzeczność „szybko" kontra ręczne przepisywanie tabel — rozdzieliłem: bez lania wody dotyczy odpowiedzi w czacie, nie samej roboty.
- Zakaz wymyślania numeracji podrozdziałów, jeśli PDF jej nie ma. v1 tego nie mówił, a to prosta droga do zmiany źródła w dobrej wierze.
- Wszystko o rejestrze, wersjonowaniu i backupie — to Twoja polityka, nie jego instrukcja.

Dwie rzeczy warte świadomej decyzji, zanim to wdrożysz. **Znaczniki stron zmieniają wygląd pliku** — co ~40 linii wpada `[s.312]`. Do czytania trochę przeszkadza, do wszystkiego innego jest złotem, ale jeśli chcesz czytać te TXT-y oczami, to je zauważysz. I **piśmiennictwo wycinam domyślnie** — jeśli wolisz zachowywać, to jedna linia do zmiany.

[attachment: HANDOVER_PDF_DO_TXT_v2.txt]
