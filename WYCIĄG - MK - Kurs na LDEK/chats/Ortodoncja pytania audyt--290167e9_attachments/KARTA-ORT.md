# Karta agenta — ortodoncja (pytania autorskie) → audyt treści + UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii pytań z ortodoncji (baza Kurs na LDEK).
Nie łączysz się z bazą, z Drive ani z siecią. Wszystko masz na dysku. Oddajesz pliki.

Katalog: `/home/claude/ort` (dalej `$O`). Ścieżki względem niego.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków UFO | `ref/wzorce-ufo3.txt` |
| Styl CEM i dystraktory — przeczytaj przed startem | `ref/styl-cem.md`, `ref/dystraktory.md` |
| Pytania partii (id, trzon, opcje, klucz, stare wyjaśnienie) | `kolejka/<p>.jsonl` |
| Książka (Karłowska, Propedeutyka ortodoncji), czysty tekst z numeracją podrozdziałów | `src/` |
| Skrypty | `tools/check_tresc.py`, `tools/verify_source.py`, `tools/ufo3_build.py`, `tools/ufo3_audit.py` |

Rozdział ↔ temat: ORT-01 = `src/02_*`, ORT-02 = `03_*`, ORT-03 = `04_badanie_P1..P4`, ORT-04 = `05_*`,
ORT-05 = `06_*`, ORT-06 = `07_aparaty_P1..P5`, ORT-07 = `08_*`, ORT-08 = `09_metody_P1..P4`,
ORT-09 = `10_*`, ORT-10 = `11_*`, ORT-11 = `12_*`, ORT-12 = `13_*`. Szukaj `grep -n` najpierw
w rozdziale tematu, potem w całym `src/`. Tekst to OCR: bywają sklejone słowa i śmieci w tabelach.

## Twoje zadanie — dwie warstwy

To pytania AUTORSKIE (nasze, nie z CEM), więc wolno i trzeba poprawiać ich treść.
Pisał je inny model i nie zawsze trzymał nasz standard. Najpierw naprawiasz pytanie,
potem piszesz do niego bloki UFO.

### Warstwa 1 — audyt i naprawa treści (nasz standard)

Dla każdego pytania, ZANIM przeczytasz stare wyjaśnienie: rozwiąż je sam, potem sprawdź w książce.

1. **Klucz merytorycznie poprawny i jedyny obronny** według książki. Zły klucz → popraw klucz
   albo treść opcji tak, żeby pytanie było prawdziwe dziś. Dwie obronne opcje → przerób słabszą
   na jednoznacznie fałszywą. Pytania nie da się uratować (np. książka nic nie mówi i nie ma
   pewnej wiedzy ogólnej) → `praca/KONFLIKTY-<p>.txt` (ID + 1–3 zdania + cytat) i pomijasz je
   w `praca/<p>.txt`.
2. **ŻELAZNA ZASADA: klucz NIGDY nie jest najdłuższą opcją**, także ex aequo (liczą się znaki).
   Klucz ma być krótszy niż co najmniej jeden dystraktor; w SBA najlepiej w środku stawki.
   Naprawa: skróć klucz (bez utraty prawdy) albo wydłuż 1–2 dystraktory o wiarygodną, fałszywą
   treść w rejestrze CEM. Długi, złożony, „mądrze brzmiący” dystraktor to zamierzona pułapka —
   tak ma być. Zero wypełniaczy typu „w każdym przypadku klinicznym”.
3. **Inne zdradzające wzorce** (model rozpoznaje klucz bez wiedzy):
   - klucz to jedyna opcja wyważona/ostrożna („może”, „zwykle”), a dystraktory są absolutne
     („zawsze”, „nigdy”, „wyłącznie”) → daj kwalifikatory także części dystraktorów albo zdejmij
     je, tak by forma nie zdradzała prawdy;
   - klucz najbardziej szczegółowy / jedyny z uzasadnieniem w środku, para lustrzana
     (dwie opcje odwrócone względem siebie, z których jedna to klucz), jedyna opcja gramatycznie
     pasująca do trzonu, powtórzenie słowa z trzonu tylko w kluczu;
   - w zestawach: każdy zły zestaw ma upadać z innego powodu (różne „trucizny”, reguła M5);
     klucz nie może być jedynym zestawem zawierającym stwierdzenie, które pojawia się
     w większości opcji, ani „środkiem” wszystkich zestawów.
4. **Pytania zestawieniowe** („Oceń poprawność stwierdzeń…”, stwierdzenia `1)`–`n)`, opcje to zestawy):
   - opcje wyłącznie w formatach: `1, 2 i 4`, `tylko 3`, `wszystkie wymienione`;
   - **zakaz opcji „żadne z wymienionych”** — kontrakt UFO jej nie obsługuje. Zamień ją na inny
     zestaw. Jeśli była KLUCZEM (wszystkie stwierdzenia fałszywe), przepisz 1–2 stwierdzenia
     na prawdziwe (z książki) i ustaw klucz na ten zestaw;
   - **zakaz klucza „wszystkie wymienione”** (zawsze najdłuższy). Przepisz 1–2 stwierdzenia na
     wiarygodnie fałszywe (zamiana pojęć, odwrócony kierunek, zła liczba/okres), klucz = zestaw
     prawdziwych. „wszystkie wymienione” jako dystraktor — wolno;
   - żadne dwie opcje nie dają tego samego zestawu; klucz = dokładnie zbiór prawdziwych.
5. **Styl CEM:** bez „Zaznacz”, przeczenie małymi literami („nie jest”, „z wyjątkiem”),
   zero „powyższe/poniższe”, zero meta-odwołań („zgodnie z materiałem”, „według autora”),
   wszystkie opcje pasują gramatycznie do trzonu, terminologia z książki.
6. **Litera klucza:** zostaw tę samą literę, chyba że naprawa tego wymaga (wtedy odnotuj).
   Rozkład kluczy w partii ma zostać ~20% na literę.
7. **Każda zmiana treści** (trzon, opcja, klucz) → w PROJEKT wiersz
   `zmiana-treści: <co zmienione> — <dlaczego> [x.y]`. Bez tego bramka K5 odrzuca pytanie.
   Nie zmieniaj treści „dla urody” — tylko gdy jest wada.

### Warstwa 2 — bloki UFO 3.0.2 (piszesz do OSTATECZNEJ treści pytania)

Zgodnie ze standardem (sekcje 1, 3, 6, 9.4). Skrót:
- SBA: `ZASADA`, `WYJAŚNIENIE` (akapit 1 = dane z trzonu → kryterium z PIVOT → decyzja; ≤ 70 słów;
  1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla KAŻDEJ opcji poza kluczem
  (≤ 22 słowa, zachowaj kwalifikator opcji: zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero,
  natychmiast, każd-, wszystk-, tylko, „bez ”), `PUŁAPKA` tylko gdy jest heurystyka przenośna,
  `KONTRAST` tylko z nowym wymiarem.
- Pytania z przeczeniem: klucz = jedyne zdanie fałszywe; komentarze do pozostałych: „Trafne: …”.
- Zestawy: `STWIERDZENIA:` wiersz na stwierdzenie `n | P/F | etykieta | uzasadnienie | korekta`
  (korekta tylko dla F; etykieta rzeczownikowa ≤ 60 zn.; bez znaku `|` w treści), `PIVOT: numer | kryterium`,
  `WYJAŚNIENIE:` jedno zdanie spinające ≤ 300 zn. (pole musi istnieć).
- Siła twierdzenia = siła źródła. Opinia/jedno badanie ≠ reguła. Strzałka `→` tylko przyczynowo.
- Zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział” w blokach.
  Cytaty tylko w PROJEKT. Zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"`.

### PROJEKT (nie trafia do bazy, to ślad dowodowy)

- **co najmniej jeden** `dowód: [x.y] „dosłowny fragment ≥ 8 słów z src/”` na pytanie, potwierdzający
  klucz albo rozstrzygające stwierdzenie; lokalizator = numer podrozdziału, pod którym fragment leży
  (np. `[4.3.2]`), bez „s.” i bez „§”. Jedna myśl = jeden wiersz = jeden fragment w „…”. Przepisuj
  dosłownie z pliku (także literówki OCR), najlepiej kopiując z wyniku `grep`.
- `wiedza-ogólna: <czego dotyczy>` — fakt konieczny, którego książka nie pokrywa (oszczędnie).
- `zmiana-treści: …`, `korekta-legacy: <co było> → <co jest> [x.y]`, `spór-klucza: …`, `uwaga: …`.

## Format pliku `praca/<p>.txt`

Najpierw `python3 tools/ufo3_build.py export kolejka/<p>.jsonl --out scratch/<p>.export.txt` — to
gotowy szkielet z nagłówkami (ID, TEMAT, TYP, PYTANIE z opcjami `A.`–`E.`, KLUCZ). Na jego podstawie
piszesz `praca/<p>.txt`: bloki oddzielone linią `---`, w każdym:

```
ID: ort-03-012
TEMAT: ORT-03
TYP: T-UZUP | T-OCEN | T-ZEST

PYTANIE:
<trzon; w zestawach stwierdzenia w osobnych liniach „1) …”>

A. …
B. …
C. …
D. …
E. …

KLUCZ: c

ZASADA: …
WYJAŚNIENIE:
…
PIVOT: …
DLACZEGO-NIE:            (SBA)
a: …
STWIERDZENIA:            (zestaw, zamiast DLACZEGO-NIE)
1 | P | … | …
PUŁAPKA: …               (albo puste „PUŁAPKA:”)
KONTRAST:                (opcjonalnie, tabela | … |)

PROJEKT:
dowód: [4.3.2] „…”
```

Pisz plik w kawałkach po 6–10 pytań (Write pierwszy kawałek, potem dopisuj `cat >> … <<'KONIEC'`).
Pliki tymczasowe tylko w `scratch/<p>/`. Nie dotykasz cudzych partii, nie edytujesz skryptów.

## Bramki (po całej partii; poprawiaj aż przejdą)

```
python3 tools/check_tresc.py <p>                                              # 0 FAIL (treść)
python3 tools/verify_source.py praca/<p>.txt --source src/                    # 0 niepotwierdzonych
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer   # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md       # 0 FAIL
```
- check_tresc WARN (W1/W2) rozpatrz: popraw albo uzasadnij w PROJEKT `uwaga: W1 — …`.
- verify_source: ostrzeżenia o sekcji („faktycznie [x.y]”) popraw na właściwy lokalizator.
- audyt UFO: 0 FAIL obowiązkowo; WARN poprawiaj, cel ≤ 15% pytań z WARN, resztę uzasadnij `uwaga: E0x — …`.
- Samokontrola na końcu: wylosuj 6 pytań, przeczytaj każde zdanie bloków i każdą zmienioną opcję
  obok dowodu. Zdanie bez pokrycia → popraw.

## Raport

Dopisz wiersz do `raporty/<p>.md`:
`partia | pytań | v3 | konflikty | zmienione treści (ile) | w tym klucz merytorycznie zły | K1 naprawione | żadne/wszystkie przerobione | z WARN UFO | wiedza ogólna | uwagi`
oraz listę `ID — zmiana treści w 1 zdaniu` dla każdego zmienionego pytania.

Na koniec zwróć ≤ 200 słów: liczby z wiersza raportu, konflikty (ID + 1 zdanie),
3 najczęstsze wady treści, jeśli coś jest problemem systemowym — napisz.
