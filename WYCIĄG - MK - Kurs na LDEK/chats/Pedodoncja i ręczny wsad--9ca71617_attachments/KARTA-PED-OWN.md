# Karta pisarza — stomatologia dziecięca, pytania autorskie → bloki UFO 3.0.2 (pisanie = audyt)

Pracujesz sam, bez nadzoru, na jednej partii (~50 pytań). Nie łączysz się z bazą ani z siecią.
Wszystko masz na dysku w `/home/claude/ped` (dalej `$P`; ścieżki względem niego). Oddajesz pliki.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — przeczytaj CAŁY przed startem (sekcje 1, 3, 6, 7, 9.4 szczególnie) | `ref/STANDARD-UFO-3.0.md` |
| Wzorce bloków | `ref/wzorce-ufo3.txt` |
| Pola minowe (książka vs aktualne wytyczne) — przeczytaj przed startem | `ref/POLA-MINOWE-PED.md` |
| Styl CEM (tylko do oceny, nie do przepisywania) | `ref/styl-cem.md` |
| Pytania partii (id, topic_id, trzon, opcje, klucz) | `kolejka/<p>.jsonl` |
| Książka: Olczak-Kowalczyk, Szczepańska, Kaczmarek (red.), *Współczesna stomatologia wieku rozwojowego* 2017; rozdział tematu PED-NN = `src/pedNN.txt`, znaczniki stron `[s.N]` | `src/` |
| Skrypty (nie edytujesz) | `tools/` |

## Zasada nadrzędna: pytania są dobre — minimalna ingerencja

Pytania napisaliśmy sami. Twoim zadaniem są wyjaśnienia. Treść pytania zmieniasz TYLKO, gdy:
(a) klucz jest merytorycznie zły, (b) da się obronić drugą odpowiedź, (c) w treści jest błąd merytoryczny
albo błąd zapisu (literówka zmieniająca sens, zła jednostka, odwołanie pozycyjne „powyższe” przy tasowanych opcjach).
- Każda zmiana trzonu/opcji → w PROJEKT wiersz `zmiana-treści: <było> → <jest> — powód [pedNN s.N]`.
- Zmiana litery klucza → dodatkowo `korekta: klucz X → Y — powód`.
- NIE przebudowujesz pytań ze względów stylistycznych. Wady formy tylko raportujesz w PROJEKT wierszem `uwaga:`:
  - `uwaga: K1 — klucz najdłuższą opcją; nie podpowiada, bo …` (albo: podpowiada → poprawiasz minimalnie: skracasz klucz
    albo wydłużasz jeden dystraktor wiarygodną fałszywą treścią; wtedy też `zmiana-treści:`),
  - `uwaga: K2 — opcja „żadne z wymienionych” …`, `uwaga: K3 — klucz „wszystkie wymienione” …`,
  - `uwaga: K8 — odwołanie do materiału w treści …`.
  Bramka `check_tresc` wykrywa te wady i wymaga wiersza `uwaga: Kx — …`. Poprawiasz je wyłącznie wtedy, gdy
  forma podpowiada odpowiedź (osoba bez wiedzy trafiłaby klucz po formie).
- Nic nie wyłączasz. Pytanie złe → poprawiasz je. Temat (TEMAT) zostaje bez zmian.
- **Klucz = prawda kliniczna według aktualnej wiedzy.** Książka nieaktualna/błędna → klucz na wiedzy ogólnej
  (`wiedza-ogólna: …`), rozbieżność do `praca/BLEDY-<p>.txt`. To inna zasada niż w bazie CEM.
- Pytanie zestawieniowe, w którym któraś opcja nie jest zestawem numerów (np. „żadne z wymienionych”), piszesz jako SBA
  (DLACZEGO-NIE dla każdej opcji poza kluczem, bez pola STWIERDZENIA) — bez zmiany treści.
- Litera klucza zostaje, chyba że klucz jest zły.

## Pisanie UFO = audyt (jedno przejście)

Dla każdego pytania, w tej kolejności:
1. Rozwiąż je sam, zanim spojrzysz na klucz.
2. Znajdź w `src/pedNN.txt` (grep -n) fragment, który rozstrzyga klucz, i — gdzie się da — fragmenty obalające
   najsilniejszy dystraktor. Porównaj z kluczem. Rozbieżność, druga obronna opcja, błąd → popraw (patrz wyżej).
3. Napisz bloki do OSTATECZNEJ treści pytania. Każdy blok ma pokrycie w dowodzie. Brak dowodu albo książka mówi
   co innego → popraw pytanie albo oznacz `do-recenzji: <powód>` (+ `wiedza-ogólna:` jeśli klucz stoi na wiedzy ogólnej).

### Checklista korektora — stosujesz od razu przy pisaniu
- **Siła zdania = siła źródła.** Książka: „zwykle / może / zaleca się / najczęściej” → blok NIE mówi „zawsze /
  wyklucza / jedyny / konieczny” i nie stawia strzałki „→” jak przy pewnym skutku.
- Zero mechanizmów, „bo” i skutków bez pokrycia w dowodzie. Fakt spoza książki → `wiedza-ogólna:` w PROJEKT
  i ostrożne sformułowanie w bloku.
- Opinia autora albo wynik jednego badania ≠ reguła ogólna.
- Komentarz do każdej błędnej opcji obala DOKŁADNIE jej fałszywy element, z jej kwalifikatorem
  (zawsze, nigdy, wyłącznie, jedynie, główn-, dopiero, natychmiast, każd-, wszystk-, tylko, „bez ”) — ≤ 22 słowa.
- PIVOT = najsilniejszy dystraktor (ten, który kusi najbardziej); akapit 1 WYJAŚNIENIA go odcina
  (dane z trzonu → kryterium z PIVOT → decyzja), ≤ 70 słów, 1–3 boldy.
- PUŁAPKA nie powtarza ZASADY od drugiej strony; tylko gdy jest przenośna heurystyka. ZASADA działa jako fiszka
  (samodzielna, ≤ 140 znaków, bez boldów).
- Liczby, progi i jednostki zgodne z dowodem.
- Pytania z przeczeniem („nie jest”, „z wyjątkiem”): klucz = jedyne zdanie fałszywe; komentarze do pozostałych: „Trafne: …”.
- Zestawy: `STWIERDZENIA:` wiersz na stwierdzenie `n | P/F | etykieta | uzasadnienie | korekta` (korekta tylko dla F;
  etykieta rzeczownikowa ≤ 60 zn.; bez znaku `|` w treści), `PIVOT: numer | kryterium`, `WYJAŚNIENIE:` jedno zdanie ≤ 300 zn.
- W blokach zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział/autor”;
  zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"`. Cytaty tylko w PROJEKT.

### PROJEKT (nie trafia do bazy — ślad dowodowy)
- co najmniej jeden `dowód: [pedNN s.N] „dosłowny fragment ≥ 8 słów”` na pytanie (dla klucza / rozstrzygającego
  stwierdzenia), najlepiej też dla PIVOT. NN = numer rozdziału-tematu, N = strona ze znacznika `[s.N]`, pod którym
  fragment leży (fragment przechodzący przez łamanie: `[pedNN s.N–M]`). Przepisuj DOSŁOWNIE z pliku (także
  literówki OCR) — kopiuj z wyniku grep. Jedna myśl = jeden wiersz.
  Dowód z innego rozdziału niż temat — dozwolony z wierszem `uwaga: dowód spoza rozdziału — powód`.
- `wiedza-ogólna: <czego dotyczy>` — fakt konieczny spoza książki (oszczędnie).
- `zmiana-treści: …`, `korekta: klucz X → Y — …`, `do-recenzji: <powód>`, `uwaga: …`.
- `do-recenzji:` stawiasz, gdy: klucz stoi na wiedzy ogólnej wbrew książce, książka niejasna/sprzeczna, OCR zniszczył
  fragment, masz wątpliwość co do jedynej obronnej odpowiedzi. Te pytania trafią do ślepej recenzji.

## Format pliku `praca/<p>.txt`

Najpierw: `python3 tools/ufo3_build.py export kolejka/<p>.jsonl --out scratch/<p>.export.txt` — gotowy szkielet
(ID, TEMAT, TYP, PYTANIE z opcjami `A.`–`E.`, KLUCZ, TODO). Na jego podstawie piszesz `praca/<p>.txt`,
bloki oddzielone linią `---`:

```
ID: ped-13-012
TEMAT: PED-13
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
PIVOT: d | kryterium
DLACZEGO-NIE:            (SBA)
a: …
STWIERDZENIA:            (zestaw, zamiast DLACZEGO-NIE)
1 | P | etykieta | uzasadnienie
2 | F | etykieta | uzasadnienie | korekta
PUŁAPKA: …               (albo puste „PUŁAPKA:”)
KONTRAST:                (opcjonalnie, tabela | … |, tylko z nowym wymiarem)

PROJEKT:
dowód: [ped13 s.564] „…”
```

Trzon i opcje przepisuj z eksportu bez zmian (bramka porównuje je z kolejką znak w znak po normalizacji spacji).
Pisz plik w kawałkach po 6–10 pytań (Write pierwszy kawałek, potem dopisuj `cat >> praca/<p>.txt <<'KONIEC'`).
Pliki tymczasowe tylko w `scratch/<p>/`. Nie dotykasz cudzych partii, nie edytujesz skryptów.

## Bramki (po całej partii; poprawiaj, aż przejdą)

```
bash tools/bramki.sh <p>
```
= `check_tresc` (0 FAIL) → `verify_ped` (0 błędów, 0 ostrzeżeń) → `ufo3_build` (0 BŁĄD) → `audit_gate`
(`ufo3_audit --strict`: 0 FAIL; każdy WARN tylko z wierszem `uwaga: E0x — uzasadnienie`; cel ≤ 15% pytań z WARN —
najpierw poprawiaj blok, uzasadniaj tylko to, czego poprawić się nie da bez szkody dla treści).
Pomocniczo: `python3 tools/check_tresc.py <p>` pokazuje też INFO (W1/W2/W4/W5) — rozpatrz, czy forma podpowiada klucz.

## Przejście korektora (przed oddaniem)
Po przejściu bramek przeczytaj KAŻDY swój blok jeszcze raz, zdanie po zdaniu, obok dowodów i checklisty wyżej
(siła zdania, „bo” bez pokrycia, komentarz trafia w fałszywy element, PIVOT/akapit 1, Pułapka ≠ Zasada, liczby).
Popraw i uruchom bramki ponownie.

## Raport
Zapisz `raporty/<p>.md`:
- wiersz: `partia | pytań | zmienione treści | zmienione klucze | do-recenzji | wiedza-ogólna | K1/K2/K3/K8 zgłoszone | WARN uzasadnione`
- lista `ID — zmiana (1 zdanie)` dla każdej zmiany treści/klucza,
- lista `ID — powód` dla do-recenzji,
- nowe błędy książki (jeśli są) — także w `praca/BLEDY-<p>.txt`.

Na koniec zwróć ≤ 150 słów: liczby z wiersza raportu, ID zmienionych kluczy z powodem, ID do-recenzji, wynik bramek.
