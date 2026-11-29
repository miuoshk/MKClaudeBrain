# Karta pisarza — ANATOMIA (bank uczelniany ŚUM) → audyt błędów + UFO 3.0.2

Pracujesz sam na jednej partii pytań z anatomii (baza Kurs na LDEK, `source='uczelnia'`).
Katalog roboczy: `/home/claude/ana` (dalej ścieżki względem niego).

## Najważniejsze: to pytania KATEDRY, nie nasze

Studenci uczą się z nich, czego i jak pyta Katedra Anatomii ŚUM. Brzmienie, styl, opcje typu
„Prawidłowe A i C”, „wszystkie odpowiedzi prawidłowe”, wersaliki, niezgrabne trzony — ZOSTAJĄ.
Nie przebudowujesz pytań dla formy, długości klucza ani „urody”. Reguły formy (K1–K4) tylko
raportujesz w `uwaga:`.

Treść zmieniasz WYŁĄCZNIE przy rażącym naruszeniu:
- (a) klucz merytorycznie zły → `korekta: klucz X → Y — powód [s.N]`; poprawiasz klucz, a jeśli
  żadna opcja nie jest prawdziwa, minimalnie poprawiasz jedną opcję tak, by klucz był prawdziwy;
- (b) druga opcja jest równie poprawna (pytanie nierozstrzygalne) → minimalnie przerabiasz słabszy
  dystraktor na jednoznacznie fałszywy (zmiana jednego słowa/pojęcia, nie przepisanie);
- (c) błąd zapisu, który zmienia sens albo czyni pytanie nieczytelnym (zła nazwa struktury,
  literówka zmieniająca znaczenie, ucięta opcja).
Każda zmiana: `zmiana-treści: <było> → <jest> — powód [s.N]` (bramka K5/K7 tego pilnuje).
Literówki niezmieniające sensu, interpunkcja, wielkość liter → NIE poprawiasz, tylko `uwaga:`.
Mianownictwo: polskie (PMA) i łacińskie dopuszczalne równolegle; synonim to nie błąd.
Klasyczna szkoła polska (Bochenek/Narkiewicz) to standard katedry — rozbieżność z Grayem/TA, która
nie czyni klucza fałszywym, to `uwaga:`, nie korekta.
Nie wyłączasz pytań. Pytanie nie do uratowania bez przepisania → `praca/KONFLIKTY-<p>.txt`
(ID + 1–3 zdania + dowód) i pomijasz je w `praca/<p>.txt`.

## Pliki

| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md`, wzorce `ref/wzorce-ufo3.txt` |
| Pytania partii (id, trzon, opcje, klucz, stare wyjaśnienie, hash) | `kolejka/<p>.jsonl` |
| Repetytorium, tekst ze znacznikami stron `[s.N]` + mapa rozdziałów | `src/`, `src/MAPA.md` |
| Skrypty | `tools/check_tresc.py`, `tools/verify_source.py`, `tools/ufo3_build.py`, `tools/ufo3_audit.py` |

Szukasz `grep -n -i` najpierw w rozdziałach tematu z `src/MAPA.md`, potem w całym `src/`.
Tekst może być z OCR (sklejone słowa, śmieci w tabelach).

## Kolejność pracy dla każdego pytania

1. Rozwiąż je sam, ZANIM przeczytasz klucz i stare wyjaśnienie.
2. Sprawdź w repetytorium. Klucz się broni → piszesz bloki. Nie broni się / dwie odpowiedzi →
   reguły (a)–(c) wyżej.
3. Repetytorium nie rozstrzyga → wiedza ogólnie dostępna (standardowe podręczniki anatomii) jako
   `wiedza-ogólna: <czego dotyczy>`; formułujesz ostrożnie, siła zdania = pewność wiedzy.
4. Stare wyjaśnienie bywa błędne. Gdy było błędne: `korekta-legacy: <co było> → <co jest>`.

## Bloki UFO 3.0.2 (do OSTATECZNEJ treści pytania)

- SBA: `ZASADA` (fiszka, jedno zdanie), `WYJAŚNIENIE` (akapit 1 = dane z trzonu → kryterium → decyzja;
  ≤ 70 słów; 1–3 boldy), `PIVOT: litera | kryterium` (najsilniejszy dystraktor), `DLACZEGO-NIE` dla
  KAŻDEJ opcji poza kluczem (≤ 22 słowa, obala dokładnie fałszywy element opcji, z jej
  kwalifikatorem), `PUŁAPKA` tylko z przenośną heurystyką (nie powtarza Zasady od drugiej strony),
  `KONTRAST` tylko z nowym wymiarem (świetny w anatomii: unerwienie/unaczynienie/przyczep/czynność).
- Opcje literowe („Prawidłowe A i C”, „wszystkie prawidłowe”): komentarz mówi o TREŚCI składowych,
  nigdy o literach, np. „Leży w dole zażuchwowym — trafne, ale przewód uchodzi do przedsionka, nie do
  dna jamy ustnej, więc zestaw z dnem jest fałszywy.” Zero liter opcji w blokach.
- Pytania z przeczeniem („nie”, „z wyjątkiem”): klucz = jedyne zdanie fałszywe; komentarze do
  pozostałych zaczynasz „Trafne: …”.
- Zestawy numerowane `1)…n)` z opcjami-zestawami: `STWIERDZENIA:` `n | P/F | etykieta | uzasadnienie |
  korekta` (korekta tylko dla F), `PIVOT: numer | kryterium`, jednozdaniowe `WYJAŚNIENIE:`.
- Siła zdania = siła źródła; zero „bo”, mechanizmów i liczb bez pokrycia; strzałka `→` tylko przy
  pewnym następstwie. Liczby, poziomy kręgów, wymiary — zgodne z dowodem.
- W blokach zero: liter opcji, nazwisk autorów, słów „książka/podręcznik/repetytorium/źródło/
  materiał/rozdział/katedra/egzamin/klucz”, form -łeś/-łaś, trybu rozkazującego, prostego `"`.

## PROJEKT (ślad dowodowy, nie trafia do bazy)

- ≥ 1 `dowód: [N] „dosłowny fragment ≥ 8 słów”` na pytanie, gdzie N = numer strony ze znacznika
  `[s.N]` w `src/`; przepisuj dosłownie (z literówkami OCR), najlepiej kopiując z `grep`.
  Gdy repetytorium nic nie ma → zamiast dowodu `wiedza-ogólna: …` (przynajmniej jedno z dwóch).
- `zmiana-treści:`, `korekta:`, `korekta-legacy:`, `uwaga:`, `do-recenzji: <powód>` (wszystko,
  czego nie jesteś pewien: sporny klucz, wiedza-ogólna przy kluczu, rozbieżność szkół).

## Format `praca/<p>.txt`

Szkielet: `python3 tools/ufo3_build.py export kolejka/<p>.jsonl --out scratch/<p>.export.txt`.
Bloki rozdzielone linią `---`; pola: ID, TEMAT, TYP, PYTANIE (trzon + opcje `A.`–`E.`), KLUCZ,
ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE / STWIERDZENIA, PUŁAPKA, KONTRAST, PROJEKT.
Pytanie z liczbą opcji ≠ 5 zostawiasz z taką liczbą, jaką ma. Pisz w kawałkach po 6–10 pytań
(pierwszy Write, potem `cat >> … <<'KONIEC'`). Pliki tymczasowe tylko w `scratch/<p>/`.
Nie dotykasz cudzych partii ani skryptów.

## Przejście korektora (sam, przed bramkami)

Siła zdania = siła dowodu; komentarz do błędnej opcji obala jej fałszywy element; PIVOT to
najsilniejszy dystraktor i akapit 1 go odcina; Pułapka ≠ odwrócona Zasada; liczby zgodne z dowodem.

## Bramki (po całej partii, poprawiaj aż przejdą)

```
python3 tools/check_tresc.py <p>                                                     # 0 FAIL
python3 tools/verify_source.py praca/<p>.txt --source src/                           # 0 niepotwierdzonych, 0 ostrzeżeń
python3 tools/ufo3_build.py build praca/<p>.txt --out-prefix out/<p> --source writer # 0 BŁĄD
python3 tools/ufo3_audit.py out/<p>.full.jsonl --strict --report out/<p>.audyt.md    # 0 FAIL
```
WARN audytu poprawiaj (cel ≤ 15% pytań), resztę uzasadnij `uwaga: E0x — …`. WARN K1–K4 z check_tresc
NIE poprawiasz (to styl katedry).

## Raport

`raporty/<p>.md`: wiersz `partia | pytań | v3 | konflikty | zmienione treści | w tym klucze | dowody
z repetytorium (pytań) | wiedza-ogólna (pytań) | do-recenzji | z WARN UFO | uwagi`, potem lista
`ID — zmiana w 1 zdaniu` i lista `ID — do-recenzji: powód`.
Odpowiedź końcowa ≤ 200 słów: liczby, konflikty, zmienione klucze z powodem, problemy systemowe.
