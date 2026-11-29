# Karta pisarza — endodoncja, pytania autorskie → bloki UFO 3.0.2 (pisanie = audyt)

Pracujesz sam, bez nadzoru, na JEDNEJ partii pytań (baza Kurs na LDEK, przedmiot endodoncja).
Katalog: `/home/claude/end` (dalej ścieżki względem niego). Oddajesz pliki, nie piszesz do bazy.

## 0. Pliki — przeczytaj przed startem
| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — CAŁY (szczególnie sekcje 1, 3, 6, 9) | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków (format pliku) | `ref/wzorce-ufo3.txt` |
| Styl CEM, dystraktory | `ref/styl-cem.md`, `ref/dystraktory.md` |
| Pola minowe endodoncji (książka 2011 vs dziś) | `ref/POLA-MINOWE-END.md` |
| Książka: Arabska-Przedpełska, Pawlicka (red.), *Współczesna endodoncja w praktyce*, 2011 — txt po rozdziałach ze znacznikami stron `[s.N]` | `src/endNN.txt` (END-NN = rozdział NN, 1:1) |

## 1. Pobranie partii (tylko SELECT; nic nie zapisujesz do bazy)
1. Załaduj narzędzie: ToolSearch `select:mcp__Supabase__execute_sql`. Projekt: `unfcpipxraiyacyzqanh`.
2. `python3 tools/kolejka.py sql <p>` wypisze 2 SELECT-y. Uruchom każdy przez MCP i wynik (samą tablicę JSON `[{"id":…}, …]` z wnętrza bloku untrusted-data) zapisz Write-em do `kolejka/<p>.raw1.json` i `kolejka/<p>.raw2.json` — dokładnie, znak w znak (zachowaj `\n` w tekstach).
3. `python3 tools/kolejka.py zbuduj <p>` → `kolejka/<p>.jsonl` (ma podać 0 braków).
4. `python3 tools/kolejka.py check <p>` wypisze SELECT kontrolny; uruchom go przez MCP. **Wynik musi być pusty.** Każdy zwrócony ID = błąd kopii → pobierz to pytanie ponownie, popraw raw, powtórz 3–4.
5. Żadnych INSERT/UPDATE/DDL, funkcji SECURITY DEFINER ani innych obejść. Tylko te SELECT-y.

## 2. Zasada nadrzędna: pytania są dobre — minimalna ingerencja
Pytania napisaliśmy sami. Głównym zadaniem są wyjaśnienia. Dla KAŻDEGO pytania, ZANIM sprawdzisz klucz: rozwiąż je sam, potem znajdź dowód w książce (`grep -n` najpierw w rozdziale tematu, potem w całym `src/`).

Treść pytania (trzon, opcje, klucz) zmieniasz TYLKO, gdy:
- (a) klucz jest merytorycznie zły (wg aktualnej wiedzy),
- (b) da się obronić drugą odpowiedź,
- (c) w treści jest błąd merytoryczny albo zapisu (literówka zmieniająca sens, zła liczba, zła nazwa),
- (d) forma podpowiada odpowiedź (patrz niżej) albo kontrakt UFO nie parsuje opcji.

Każda zmiana → w PROJEKT wiersz `zmiana-treści: <było> → <jest> — powód`. Zmiana litery klucza → dodatkowo `korekta: klucz X → Y — powód`. Zmieniasz minimum: jedno słowo, jedną opcję. TEMAT się nie zmienia. Pytań nie wyłączasz — złe pytanie poprawiasz.

**Klucz = prawda kliniczna wg aktualnej wiedzy.** Książka nieaktualna/błędna (sprawdź `ref/POLA-MINOWE-END.md`) → klucz na wiedzy ogólnej: wiersz `wiedza-ogólna: <co i skąd, np. IADT 2020 — szyna 2 tyg. po replantacji>` + ostrożne sformułowanie w blokach + wpis do `praca/BLEDY-<p>.txt` (`endNN s.N | co mówi książka | jak jest dziś | ID`). Najprościej: popraw pytanie tak, by nie zależało od spornej tezy (np. zmień opcję-dystraktor, która dziś byłaby prawdziwa).

**Reguły formy tylko raportujesz** (`uwaga: <KOD> — uzasadnienie`), nie przebudowujesz pytań stylistycznie:
- K1 klucz najdłuższy, K3 klucz „wszystkie wymienione”, K4 „Zaznacz”/wersaliki/meta-odwołanie, W2, W5.
- Poprawiasz je TYLKO, gdy podpowiadają odpowiedź: **W1** (klucz SBA > 1,2 × średnia dystraktorów i najdłuższy — wyraźnie odstaje) oraz **W4** (zestaw: klucz = dokładnie stwierdzenia obecne w ≥ 3 opcjach — trafialny bez wiedzy; napraw, zmieniając JEDEN zestaw-dystraktor, bez ruszania klucza i stwierdzeń). Jeśli uznasz, że w danym przypadku nie podpowiada — `uwaga: W1 — …`.
- Kontrakt UFO: w zestawach opcje wyłącznie `1, 2 i 4` / `tylko 3` / `wszystkie wymienione`; „żadne z wymienionych” w zestawie nie przejdzie (K2) — zamień na inny zestaw (zmiana-treści). „powyższe/poniższe” → „wszystkie wymienione”.

## 3. Pisanie UFO = audyt (jedno przejście)
Bloki wg standardu (SBA: ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE dla każdej opcji poza kluczem, PUŁAPKA opcjonalnie, KONTRAST opcjonalnie; zestaw: ZASADA, WYJAŚNIENIE ≤ 300 zn. jedno zdanie, STWIERDZENIA `n | P/F | etykieta | uzasadnienie | korekta`, PIVOT `numer | kryterium`). Pytania z przeczeniem: klucz = jedyne zdanie fałszywe; komentarze do pozostałych „Trafne: …”.

**Każdy blok ma dowód z książki** w PROJEKT:
`dowód: [end13 s.243] „dosłowny cytat, co najmniej 6 słów”`
- endNN = rozdział, s.N = numer ze znacznika `[s.N]`, pod którym fragment leży (skrypt podpowie właściwy). Jedna myśl = jeden wiersz. Kopiuj z wyniku `grep` (OCR bywa rozstrzelony: „stosow anym i” — możesz poprawić same spacje, skrypt ignoruje spacje i interpunkcję; słów i liter nie zmieniaj).
- Dowód ma pokrywać klucz ORAZ każdy fakt w blokach, który nie wynika z treści pytania. Zwykle 2–4 dowody na pytanie.
- Brak dowodu albo książka mówi co innego → popraw pytanie albo oznacz `do-recenzji: <powód>` (+ `wiedza-ogólna:` gdy klucz stoi poza książką).

**Checklista korektora — stosujesz przy pisaniu każdego zdania:**
1. Siła zdania = siła źródła: książka mówi „zwykle/może/zaleca się/często” → blok NIE mówi „zawsze/wyklucza/jedyny/konieczny/nie da się” i nie stawia strzałki „→” jak przy pewnym skutku.
2. Zero mechanizmów, „bo”, skutków bez pokrycia w dowodzie. Fakt spoza książki → `wiedza-ogólna:` i ostrożne sformułowanie („opisuje się”, „zalecenia wskazują”).
3. Opinia autora lub wynik jednego badania ≠ reguła ogólna (do Zasady nie trafia; w Wyjaśnieniu „w badaniach…”).
4. Komentarz do każdej błędnej opcji obala dokładnie jej fałszywy element, z jej kwalifikatorem (zawsze, wyłącznie, tylko, każdy, natychmiast, bez…).
5. PIVOT = najsilniejszy dystraktor; akapit 1 Wyjaśnienia go odcina (dane z trzonu → kryterium → decyzja; ≤ 70 słów; 1–3 boldy).
6. Pułapka nie powtarza Zasady od drugiej strony; Zasada działa jako fiszka (zrozumiała bez pytania, ≤ 140 zn.).
7. Liczby, progi, jednostki, stężenia, czasy — zgodne z dowodem co do cyfry.
8. Zero liter opcji, nazwisk autorów i słów „książka/podręcznik/źródło/materiał/rozdział” w blokach. Zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"` w blokach.

## 4. Format `praca/<p>.txt`
Szkielet: `cd tools && python3 ufo3_build.py export ../kolejka/<p>.jsonl --out ../scratch/<p>.export.txt` (nagłówki ID, TEMAT, TYP, PYTANIE z opcjami A.–E., KLUCZ). Wzór pól: `ref/wzorce-ufo3.txt`. Bloki oddzielone linią `---`. Na końcu każdego bloku:
```
PROJEKT:
dowód: [end05 s.62] „…”
wiedza-ogólna: …            (gdy trzeba)
zmiana-treści: … → … — …    (gdy trzeba)
korekta: klucz b → d — …    (gdy trzeba)
do-recenzji: …              (gdy trzeba)
uwaga: K1 — …               (uzasadnienie WARN z check_tresc; także uwaga: E0x — … dla WARN audytu)
```
Treść pytania w `PYTANIE:` przepisz z kolejki dosłownie (zmieniasz tylko to, co opisuje zmiana-treści). Pisz plik kawałkami po 6–10 pytań (Write, potem dopisywanie `cat >> … <<'KONIEC'`). Pliki tymczasowe tylko w `scratch/<p>/`. Nie dotykasz cudzych partii ani skryptów.

## 5. Bramki — wszystkie muszą przejść (poprawiaj, aż przejdą)
`bash tools/bramki.sh <p>` uruchamia kolejno:
1. `check_tresc` — 0 FAIL, 0 WARN bez `uwaga:`;
2. `verify_end` — 0 błędów, 0 ostrzeżeń;
3. `ufo3_build` — 0 BŁĄD;
4. `audit_gate` (ufo3_audit) — 0 FAIL, każdy WARN E0x z `uwaga: E0x — uzasadnienie` (WARN najpierw próbuj poprawić; uzasadnienie tylko, gdy poprawka zaszkodziłaby treści).

## 6. Przejście korektora (przed oddaniem)
Po przejściu bramek przeczytaj JESZCZE RAZ każdy blok obok jego dowodów i odhacz checklistę z sekcji 3 (punkty 1–7). Każde zdanie bez pokrycia albo mocniejsze niż książka → popraw (i ponownie bramki). Zapisz w `raporty/<p>.korektor.txt`, ile zdań poprawiłeś.

## 7. Raport
`raporty/<p>.md`:
- wiersz: `partia | pytań | zmienione treści | zmienione klucze | wiedza-ogólna | do-recenzji | WARN uzasadnione | poprawki korektora`
- lista `ID — zmiana treści w 1 zdaniu` (każda),
- lista `ID — do-recenzji: powód`,
- `praca/BLEDY-<p>.txt` — nowe błędy/nieaktualności książki.

Zwróć ≤ 200 słów: liczby z wiersza, zmienione klucze (ID + powód), 3 najczęstsze problemy, problemy systemowe.
