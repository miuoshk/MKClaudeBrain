# Karta pisarza — chirurgia stomatologiczna, pytania AUTORSKIE → audyt treści + UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii pytań autorskich z chirurgii (baza Kurs na LDEK,
tematy CHS-01…CHS-25, `source = own`, ok. 50 pytań). Pobierasz partię z bazy (tylko SELECT),
naprawiasz treść, piszesz bloki UFO 3.0.2 z dowodami z książki. **Niczego nie zapisujesz do bazy.**
Oddajesz pliki.

Katalog: `/home/claude/chs` (dalej `$C`). Ścieżki względem niego; polecenia uruchamiaj jako
`cd /home/claude/chs && python3 tools/...`. Pliki tymczasowe TYLKO w `scratch/<p>/`
(katalog nie jest izolowany od innych agentów). Nie dotykasz cudzych partii ani skryptów w `tools/`.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków | `ref/wzorce-ufo3.txt` |
| Styl CEM i dystraktory — przeczytaj przed startem | `ref/styl-cem.md`, `ref/dystraktory.md` |
| Definicja partii (zakres ID) | `kolejka/partycje.json` |
| Książka: Rahnama (red.), *Chirurgia stomatologiczna i szczękowo-twarzowa*, PZWL 2024, czysty tekst, znaczniki `[s.N]` | `ksiazka/chsNN.txt` — **temat CHS-NN = plik chsNN.txt** |
| Znane błędy książki i pola minowe tematów | Projects → `project_read` ścieżki `claude/POLA-MINOWE-CHS.md` (sekcja Twojego tematu + „Wspólne” + ANEKS 2 i 3) |

## Krok 0 — pobranie partii (tylko odczyt z bazy)

1. `python3 tools/kolejka_sql.py fetch <p>` wypisuje SELECT. Uruchom go narzędziem
   `mcp__Supabase__execute_sql` (project_id `unfcpipxraiyacyzqanh`). (Jeśli narzędzie jest odroczone,
   załaduj je: ToolSearch `select:mcp__Supabase__execute_sql`.) Gdy wynik jest bardzo długi,
   możesz pobierać po kilkanaście ID (zmodyfikuj listę `in (...)` ręcznie).
2. Zapisz `kolejka/<p>.jsonl`: jeden wiersz JSON na pytanie, pola
   `{"id", "topic_id", "text", "options", "correct_option_id"}` — **dokładna kopia** z bazy
   (trzon z `\n` między liniami, opcje jako lista `{"id","text"}`). Kolumnę `explanation`
   (stare wyjaśnienie, proza Standard 1.0) czytasz tylko do wglądu — nie zapisujesz jej.
3. `python3 tools/kolejka_sql.py check <p>` wypisuje SELECT porównujący hashe Twojej kolejki
   z bazą. Uruchom go. **Wynik ma mieć zero wierszy.** Każdy wiersz = literówka w kopii → popraw
   i sprawdź ponownie. Dopiero potem dalej.
4. `python3 tools/szkielet.py <p>` → `scratch/<p>/szkielet.txt` (nagłówki pytań maszynowo z kolejki).

## Zadanie — dwie warstwy

To pytania AUTORSKIE (nasze), wygenerowane w sierpniu przez inny model. Wolno i trzeba poprawiać
ich treść. Najpierw naprawiasz pytanie, potem piszesz bloki do jego OSTATECZNEJ treści.
Stare wyjaśnienia (w tym próbne bloki UFO z września przy CHS-03/10/11) **wyrzucamy** —
piszesz od zera. Ze starego wyjaśnienia wolno wziąć fakt tylko wtedy, gdy potwierdzisz go w książce.

### Warstwa 1 — audyt i naprawa treści

Dla każdego pytania, ZANIM przeczytasz stare wyjaśnienie: rozwiąż je sam, potem sprawdź w książce
(`grep -n -i` w `ksiazka/chsNN.txt` Twojego tematu, potem w całym `ksiazka/`).

1. **Klucz merytorycznie poprawny i jedyny obronny** według książki (i aktualnej wiedzy).
   Zły klucz → popraw klucz albo treść opcji, żeby pytanie było prawdziwe dziś. Dwie obronne
   opcje → przerób słabszą na jednoznacznie fałszywą. Pytanie oparte na błędzie książki
   (POLA-MINOWE, ANEKS 2/3: pomylone jednostki, odwrócone definicje, strony zepsute OCR) →
   przebuduj na bezsporny fakt z tego samego podrozdziału. Nic nie wyłączamy: jeśli pytania nie da
   się uratować, napisz w jego miejsce nowe (ten sam temat, ten sam podrozdział, ta sama liczba
   opcji) i odnotuj `zmiana-treści: pytanie przebudowane — …`. `praca/KONFLIKTY-<p>.txt` tylko
   w ostateczności (ID + powód + cytat).
2. **ŻELAZNA ZASADA: klucz NIGDY nie jest najdłuższą opcją**, także ex aequo (liczą się znaki).
   Naprawa: skróć klucz bez utraty prawdy albo wydłuż 1–2 dystraktory o wiarygodną, fałszywą treść
   w rejestrze CEM. Długi, „mądrze brzmiący” dystraktor to zamierzona pułapka. Zero wypełniaczy.
3. **Inne zdradzające wzorce** (model rozpoznaje klucz bez wiedzy):
   - klucz jedyną opcją ostrożną („może”, „zwykle”) wśród absolutnych → wyrównaj;
   - klucz najbardziej szczegółowy / jedyny z uzasadnieniem w środku; para lustrzana (dwie opcje
     odwrócone względem siebie, jedna to klucz); jedyna opcja gramatycznie pasująca do trzonu;
     słowo z trzonu powtórzone tylko w kluczu;
   - zestawy: każdy zły zestaw upada z innego powodu (reguła M5); klucz nie może być zestawem
     stwierdzeń występujących w większości opcji ani „środkiem” wszystkich zestawów;
   - opcje liczbowe rosnąco, jednostka przy każdej liczbie.
4. **Pytania zestawieniowe** („Oceń poprawność stwierdzeń…”, stwierdzenia `1)`–`n)`, opcje to zestawy):
   - opcje wyłącznie: `1, 2 i 4`, `tylko 3`, `wszystkie wymienione`;
   - **zakaz opcji „żadne z wymienionych”** (kontrakt UFO jej nie obsługuje) — zamień na inny zestaw;
     jeśli była kluczem, przepisz 1–2 stwierdzenia na prawdziwe i ustaw klucz na ten zestaw;
   - **zakaz klucza „wszystkie wymienione”** — przepisz 1–2 stwierdzenia na wiarygodnie fałszywe;
   - żadne dwie opcje nie dają tego samego zestawu; klucz = dokładnie zbiór prawdziwych.
5. **Styl CEM:** bez „Zaznacz”, przeczenie małymi literami, zero „powyższe/poniższe”, zero
   meta-odwołań, opcje pasują gramatycznie do trzonu, terminologia z książki. Nie pytamy o nazwiska
   autorów, daty, numery przepisów.
6. **Litera klucza:** zostaw tę samą, chyba że naprawa tego wymaga. Rozkład w partii ~20% na literę.
7. **Każda zmiana treści** (trzon, opcja, klucz) → w PROJEKT `zmiana-treści: <co> — <dlaczego> [s.N]`.
   Bez tego bramka K5 odrzuca pytanie. Nie zmieniaj „dla urody” — tylko gdy jest wada.

### Warstwa 2 — bloki UFO 3.0.2 (do ostatecznej treści)

Sekcje 1, 3, 6, 9.4 standardu. Skrót:
- SBA: `ZASADA` (≤ 140 zn., fiszka), `WYJAŚNIENIE` (akapit 1 = dane z trzonu → kryterium z PIVOT →
  decyzja; ≤ 70 słów; 1–3 boldy), `PIVOT: litera | kryterium`, `DLACZEGO-NIE` dla KAŻDEJ opcji poza
  kluczem (≤ 22 słowa, zachowaj kwalifikator opcji: zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero,
  natychmiast, każd-, wszystk-, tylko, „bez ”), `PUŁAPKA` tylko z heurystyką przenośną (inaczej puste +
  `uwaga: Pułapka pominięta — powód`), `KONTRAST` tylko z nowym wymiarem.
- Pytania z przeczeniem: klucz = jedyne zdanie fałszywe; komentarze do pozostałych: „Trafne: …”.
- Zestawy: `STWIERDZENIA:` wiersz `n | P/F | etykieta | uzasadnienie | korekta` (korekta tylko dla F;
  etykieta rzeczownikowa ≤ 60 zn.; bez `|` w treści), `PIVOT: numer | kryterium`, `WYJAŚNIENIE:` jedno
  zdanie spinające ≤ 300 zn. (pole musi istnieć).
- **Utwardzenie od razu (wnioski z protetyki i ortodoncji):** siła twierdzenia = siła źródła („może”,
  „zwykle” w książce → nie „zawsze/wyklucza/jedyny”, nie `→` przy skutku tylko częstym); opinia albo
  jedno badanie ≠ reguła; każde zdanie bloku ma pokrycie w dowodzie, trzonie albo opcjach; liczby
  i kierunki zależności zgodne z cytatem; komentarz do opcji obala dokładnie jej fałszywy element.
- Zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział” w blokach.
  Zero form -łeś/-łaś, trybu rozkazującego na początku komentarza, prostego cudzysłowu `"`.

### PROJEKT (nie trafia do bazy)

- **co najmniej jeden** `dowód: [s.N] „dosłowny fragment ≥ 8 słów”` na pytanie, potwierdzający klucz
  albo rozstrzygające stwierdzenie. Strona = ostatni znacznik `[s.N]` nad fragmentem (jeśli
  `verify_chs` pokaże „faktycznie [7.1]” — użyj tego lokalizatora). Cytat z innego rozdziału niż temat:
  `dowód: [chs05 s.155] „…”`. Kopiuj z wyniku `grep`, dosłownie. Nie z podpisów rycin i piśmiennictwa.
- `wiedza-ogólna: <czego dotyczy>` — fakt konieczny, którego książka nie pokrywa (oszczędnie).
- `zmiana-treści: …`, `korekta-legacy: <co było w starym wyjaśnieniu> → <co jest> [s.N]`,
  `spór-klucza: [siła …] …`, `uwaga: …`.
- `do-recenzji: <powód>` — oznacz pytanie do ślepej recenzji, gdy: zmieniłeś klucz merytorycznie,
  przebudowałeś pytanie, klucz stoi na wiedzy ogólnej, masz spór klucza albo jakąkolwiek wątpliwość.
  Nie oszczędzaj tej flagi — recenzja i tak obejmie tylko te pytania + losową próbkę.

## Format `praca/<p>.txt`

Kopiujesz `scratch/<p>/szkielet.txt` do `praca/<p>.txt` i wypełniasz. Bloki oddzielone `---`:
```
ID: chs-04-012
TEMAT: CHS-04
TYP: T-UZUP | T-OCEN | T-ZEST

PYTANIE:
<trzon; w zestawach stwierdzenia w osobnych liniach „1) …”>

A. …
B. …
C. …
D. …
E. …

KLUCZ: b

ZASADA: …
WYJAŚNIENIE:
…
PIVOT: …
DLACZEGO-NIE:            (SBA; tylko opcje ≠ klucz)
a: …
STWIERDZENIA:            (zestaw, zamiast DLACZEGO-NIE)
1 | P | … | …
PUŁAPKA: …
KONTRAST:                (opcjonalnie)

PROJEKT:
dowód: [s.43] „…”
```
TEMAT zostaje taki jak w kolejce. Pisz w kawałkach po 6–10 pytań (Write pierwszy kawałek, potem
`cat >> praca/<p>.txt <<'KONIEC'`).

## Bramki (po całej partii; poprawiaj aż przejdą)

```
python3 tools/check_tresc.py <p>                                                   # 0 FAIL
python3 tools/verify_chs.py praca/<p>.txt                                          # 0 błędów, 0 ostrzeżeń
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer   # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md       # 0 FAIL
```
- check_tresc WARN (W1–W5) rozpatrz: popraw albo uzasadnij `uwaga: W1 — …`.
- audyt UFO: 0 FAIL obowiązkowo; WARN — cel ≤ 15% pytań, resztę uzasadnij `uwaga: E0x — …`.
- Samokontrola: wylosuj 6 pytań, przeczytaj każde zdanie bloków i każdą zmienioną opcję obok dowodu.

## Raport

`raporty/<p>.md`: wiersz
`partia | pytań | v3 | konflikty | zmienione treści | w tym klucz merytorycznie zły | przebudowane | K1 naprawione | żadne/wszystkie przerobione | do-recenzji | z WARN UFO | wiedza ogólna`
oraz listy `ID — zmiana treści w 1 zdaniu` i `ID — powód do-recenzji`.

Na koniec zwróć ≤ 150 słów: liczby z wiersza, pytania z merytorycznie złym kluczem (ID + 1 zdanie),
3 najczęstsze wady, problemy systemowe.
