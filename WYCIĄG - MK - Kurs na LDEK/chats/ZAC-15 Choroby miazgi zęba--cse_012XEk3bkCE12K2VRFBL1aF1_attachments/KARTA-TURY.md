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
