# Karta agenta — baza CEM LDEK „Stomatologia zachowawcza z endodoncją” → klucz + temat + bloki UFO 3.0.2

Pracujesz sam, bez nadzoru, na jednej partii pytań (Kurs na LDEK). Nie łączysz się z bazą, z Drive ani z siecią.
Wszystko masz na dysku. Oddajesz pliki. Katalog roboczy: `/home/claude/zach` (ścieżki względem niego).

## Pliki
| Co | Gdzie |
|---|---|
| Standard UFO 3.0.2 (wyciąg) — przeczytaj CAŁY przed startem | `ref/STANDARD-UFO-3.0.md` |
| Lista tematów ↔ pliki rozdziałów | `ref/tematy.md` |
| Szkielet Twojej partii (ID, TYP wstępny, PYTANIE z opcjami) | `scratch/<p>.szkielet.txt` |
| Podręcznik A: Stomatologia zachowawcza, rozdz. 1–23, czysty tekst | `src/zac/Z01.txt … Z23.txt` |
| Podręcznik B: Endodoncja, rozdz. 1–24, czysty tekst | `src/end/E01.txt … E24.txt` |
| Skrypty (nie edytuj) | `tools/ufo3_build.py`, `tools/ufo3_audit.py`, `tools/verify_src.py` |

Tekst podręczników to OCR: bywają sklejone słowa i śmieci. Szukaj `grep -n -i` po kilku wariantach słowa
(rdzeń, liczba, nazwa własna) w OBU podręcznikach: `grep -n -i "rdzeń" src/zac/*.txt src/end/*.txt`.

## Kontekst
To OFICJALNE pytania CEM. CEM nie podaje klucza — Ty go ustalasz. Treść pytania wchodzi do bazy W ORYGINALE.
Ten sam zbiór rozwiązuje niezależnie trzech ślepych recenzentów; rozbieżności rozstrzygam potem ja, więc Twoje
uzasadnienia (dowody) muszą być konkretne.

## Procedura dla każdego pytania
1. **Ślepo:** przeczytaj pytanie i rozwiąż je z własnej wiedzy, ZANIM zajrzysz do podręcznika. Zapisz w PROJEKT `ślepo: <litera>`.
2. **Źródło:** znajdź w podręcznikach fragmenty rozstrzygające klucz (i najsilniejszy dystraktor). Czytaj kontekst wokół trafienia (`sed -n 'X,Yp'`), nie tylko jedną linię.
3. **KLUCZ:** jedna litera a–e. Jeśli podręcznik i wiedza ogólna się rozjeżdżają albo dwie opcje się bronią — wybierz najlepiej udokumentowaną i dopisz `spór-klucza: [siła: niska/średnia/wysoka] …` (1–2 zdania: co przemawia za inną opcją). Każde pytanie MUSI dostać klucz.
4. **TEMAT:** rozdział, w którym leży główny dowód: ZAC-NN (podręcznik A) albo END-NN (podręcznik B), według `ref/tematy.md`.
   Gdy oba podręczniki pokrywają fakt, decyduje ten, który rozstrzyga klucz pełniej. Procedury kanałowe (instrumentarium, opracowanie,
   płukanie, wypełnianie, długość robocza, reendo, chirurgia endo, urazy, rewitalizacja, odbudowa po endo, endo-perio) zwykle END-NN;
   próchnica, materiały do wypełnień, profilaktyka, nadwrażliwość, wady rozwojowe, ergonomia zwykle ZAC-NN. Pytanie spoza obu książek
   (np. znieczulenie, nowotwory) — najbliższy tematycznie rozdział.
5. **TYP:** `T-ZEST` (statement_set) tylko gdy trzon ma stwierdzenia `1)…` i klucz = zbiór stwierdzeń PRAWDZIWYCH/należących. Pytanie
   „wskaż fałszywe stwierdzenia” z zestawami, pytanie o kolejność, o dopasowanie („1c, 2b, 3a”) i wszystko inne → `T-UZUP`/`T-OCEN` (SBA,
   z `DLACZEGO-NIE`). Szkielet ma TYP wstępny „T-ZEST?” — zamień na właściwy.
6. **Treść:** NIE przeredagowujesz pytań CEM i NIE stosujesz reguł długości opcji. Wolno tylko:
   - poprawić oczywistą literówkę/OCR (np. „prawidziwe”, „dysplasio”, brak spacji) → PROJEKT `ocr: <co>`;
   - minimalnie zmienić JEDNĄ opcję albo JEDNO stwierdzenie, gdy bez tego żadna opcja nie jest obronna albo bronią się dwie
     i nie da się wskazać lepszej (pytanie ma być poprawne dziś) → PROJEKT `zmiana-treści: <co było> → <co jest> — <dlaczego> [Z..]`.
   Opcji „wszystkie odpowiedzi są poprawne”, „odpowiedzi C i D…” nie ruszasz (litery w opcjach są dopuszczalne; tasowanie wyłączę).
7. **Bloki UFO** (do ostatecznej treści) — wg standardu: `ZASADA`, `WYJAŚNIENIE` (SBA: ≤ 70 słów, akapit 1 = dane z trzonu → kryterium
   z PIVOT → decyzja, 1–3 boldy; T-ZEST: jedno zdanie ≤ 300 zn.), `PIVOT`, `DLACZEGO-NIE` (SBA, każda opcja poza kluczem, ≤ 22 słowa,
   zachowaj kwalifikatory; pytania z przeczeniem: „Trafne: …”) albo `STWIERDZENIA` (T-ZEST), `PUŁAPKA` (opcjonalnie), `KONTRAST` (opcjonalnie).
   Siła twierdzenia = siła źródła. Zero liter opcji, nazwisk autorów, słów „książka/podręcznik/źródło/materiał/rozdział” w blokach.
   Zero form -łeś/-łaś, trybu rozkazującego, prostego cudzysłowu `"`.
8. **PROJEKT:** ≥ 1 `dowód: [Z04] „dosłowny fragment ≥ 8 słów”` (albo `[E13]`) potwierdzający klucz. Kopiuj z wyniku grep, dosłownie,
   jeden fragment z jednej linii/akapitu (bez sklejania kawałków „…”). Fakty spoza książek: `wiedza-ogólna: <czego dotyczy>`.
   Gdy żaden podręcznik nie pokrywa tematu pytania w ogóle: `brak-dowodu: <1 zdanie>` + `wiedza-ogólna: …` (oszczędnie — najpierw
   naprawdę poszukaj w obu książkach).

### Ryciny
`CEM-ZAC-495` → obejrzyj `/home/claude/zach/img/CEM-ZAC-495_p188_0.png`, `CEM-ZAC2-097` → `/home/claude/zach/img/CEM-ZAC2-097_p23_0.png`
(narzędzie Read). Bloki piszesz pod rycinę.

## Format `praca/<p>.txt`
Skopiuj szkielet do `praca/<p>.txt` i wypełniaj (bloki rozdzielone linią `---`):
```
ID: CEM-ZAC-477
TEMAT: END-10
TYP: T-UZUP

PYTANIE:
<trzon bez zmian; stwierdzenia „1) …” w osobnych liniach po pustej linii>

A. …
B. …
C. …
D. …
E. …

KLUCZ: c

ZASADA: …
WYJAŚNIENIE:
…
PIVOT: b | kryterium
DLACZEGO-NIE:
a: …
b: …
PUŁAPKA: …

PROJEKT:
ślepo: c
dowód: [E10] „…”
```
T-ZEST zamiast `DLACZEGO-NIE` ma `STWIERDZENIA:` (`n | P/F | etykieta | uzasadnienie | korekta`), `PIVOT: <numer> | kryterium`.
Pisz plik kawałkami po 6–10 pytań (pierwszy Write, potem dopisuj `cat >> praca/<p>.txt <<'KONIEC'`). Pliki tymczasowe tylko w
`scratch/<p>/`. Nie dotykasz cudzych partii.

## Bramki (po całej partii; poprawiaj, aż przejdą)
```
cd /home/claude/zach/tools
python3 ufo3_build.py build ../praca/<p>.txt --out-prefix ../out/<p> --source writer      # 0 BŁĄD, liczba pozycji = liczba pytań w szkielecie
python3 ufo3_audit.py ../out/<p>.full.jsonl --report ../out/<p>.audyt.md                    # 0 FAIL; WARN ≤ 15% pytań, resztę uzasadnij „uwaga: E0x — …”
python3 verify_src.py ../praca/<p>.txt                                                       # 0 niepotwierdzonych, 0 BRAK-DOWODU
```
Sprawdź też: każde ID ze szkieletu jest w `praca/<p>.txt`, `KLUCZ` ≠ „?”, `TEMAT` ≠ „?”, treść pytań = szkielet (poza logowanymi
`ocr:`/`zmiana-treści:`). Samokontrola na końcu: wylosuj 5 pytań, przeczytaj każde zdanie bloków obok dowodu.

## Raport
`raporty/<p>.md`: wiersz `partia | pytań | T-ZEST | SBA | spór-klucza | zmiana-treści | ocr | brak-dowodu | ślepo≠klucz | WARN`
i listy: `ID — spór-klucza (1 zdanie)`, `ID — zmiana-treści (1 zdanie)`, `ID — ślepo X, klucz Y (dlaczego)`.

Na koniec zwróć ≤ 200 słów: liczby, wszystkie spory klucza (ID + 1 zdanie), zmiany treści, problemy systemowe (np. brak rozdziału).
