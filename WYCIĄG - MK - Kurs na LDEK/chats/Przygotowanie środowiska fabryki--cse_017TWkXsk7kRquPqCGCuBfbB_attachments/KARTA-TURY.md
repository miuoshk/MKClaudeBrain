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

Kolejność kroków bez zmian: plan → zest_builder → pisanie → audyt →
**`narzedzia/bramka_progi.py`** → verify → registry check → apply_plan →
**audyt i verify PONOWNIE** → validate → to_sql → arkusz →
**STOP, ślepa recenzja** → dopiero potem `registry.py add`.

`bramka_progi.py` łapie pułapkę nr 2 (dystraktor zawierający się w kluczu przy
progach liczbowych). Nie zwalnia z ręcznego sprawdzenia zawierania opisowego —
„zapalenie miazgi" kontra „zapalenie miazgi nieodwracalne" bramka przepuści.

Kroki „PONOWNIE" i „STOP" nie są opcjonalne.
