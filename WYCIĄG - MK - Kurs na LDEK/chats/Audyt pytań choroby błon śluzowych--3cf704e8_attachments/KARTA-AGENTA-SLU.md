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
