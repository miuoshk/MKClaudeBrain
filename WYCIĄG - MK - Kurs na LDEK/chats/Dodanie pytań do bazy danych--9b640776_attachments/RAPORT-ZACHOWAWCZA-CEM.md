# CEM zachowawcza → Kurs na LDEK — raport wsadu

Data: 2026-10-11 · źródło: baza pytań LDEK (CEM), stomatologia zachowawcza, pyt. 1–476 (txt) + klucz s. 411–413 · uzasadnienia: UFO 3.0, dowody z podręcznika „Stomatologia zachowawcza” (rozdz. 1–23)

## Status

**SQL gotowy, w bazie jeszcze nic nie ma.** Test na prodzie (3 pytania, transakcja wycofana) przeszedł: walidator v3 przyjął bloki, trigger wyrenderował `explanation`, numeracja ID poprawna. Wsadu przez konektor nie dało się dokończyć, trzeba go odpalić w SQL Editorze (niżej).

## Liczby

- Pytań: **475** (pyt. 19 ma w kluczu X = unieważnione przez CEM, pominięte).
- Klucz z txt porównany z tabelą klucza w książce: **475/475 zgodny**.
- Aktywne: **463**; wstrzymane (`is_active=false`): **12** — wszystkie z powodu ryciny.
- Typy: 356 SBA (w tym pytania o kolejność i 4 pytania „wskaż fałszywe” z opcjami-zestawami zapisane jako SBA: 289, 346, 433, 469), 119 zestawów stwierdzeń.
- Bramki na całości: build 0 błędów, `ufo3_audit.py --strict` 0 FAIL / 0 WARN, `verify_zac.py` — każdy cytat w PROJEKT znaleziony dosłownie w podanym rozdziale, każde pytanie ma ≥ 1 potwierdzony dowód.
- Ślepa recenzja: **100%** (10 recenzentów rozwiązywało bez klucza, potem oceniało bloki), runda poprawek, **druga ślepa recenzja** 26 pytań ze zmienioną treścią/kluczem, druga runda poprawek.
- Pułapka w 432 pytaniach; wiersz `wiedza-ogólna` (książka nie pokrywa wprost części faktu) w 205 — warto, żeby klinicysta przejrzał zwłaszcza: Vertucci, balanced force, technika antykrzywiznowa, bikuspidacja/premolaryzacja, Gow-Gates, symbole ISO.

## Pliki (Downloads/zacho-cem/)

- `sql/chunk01.sql … chunk12.sql` — wsad w 12 kawałkach (po ~40 pytań). Każdy jest jednym INSERT-em, idempotentny (strażnik po `source_code` CEM-ZAC-NNN), self-numbering ID w tematach ZAC (prefiksy jak w bazie, np. `zac-17-17-NNN`), `source='cem'`, `batch_label='cem_zac_ldek_2026/1'`, bloki v3 (trigger renderuje `explanation`).
- `sql/01-zachowawcza-cem-insert.sql` — to samo w jednym pliku z `BEGIN/COMMIT` i `refresh_topic_counts` (1 MB — SQL Editor może się przy nim dławić, bezpieczniej chunki).
- `partie/z01–z10.txt` — źródło w formacie fabryki z PROJEKT: dowody [ZNN] „cytat”, naprawy OCR, spory klucza, decyzje recenzji.
- `slepa/` — arkusze, odpowiedzi recenzentów (etap 1) i recenzje.
- `ALL.full.jsonl` — finalne bloki.

**Jak wgrać:** SQL Editor → wklej i uruchom `chunk01.sql`, potem kolejne do `chunk12.sql` → na koniec `select refresh_topic_counts(array(select distinct topic_id from questions where source_code like 'CEM-ZAC-%'));`. Kontrola: `select count(*), count(*) filter (where is_active) from questions where source_code like 'CEM-ZAC-%';` → 475 / 463. Ponowne uruchomienie chunka nic nie zdubluje.

## Wstrzymane — wymagają ryciny (is_active=false)

58, 80, 102, 112, 136, 164, 188, 202, 226, 266, 286, 319. Ryciny są na zdjęciach w `Downloads/zacho` (np. 58 → IMG_6193, 80 → IMG_6196, 266 → IMG_6215, 319 → IMG_6220). Po wgraniu ryciny w adminie (`question-images`) wystarczy `is_active=true`. Bloki są napisane wprost pod rycinę zgodną z kluczem (recenzenci sprawdzili 80, 266, 319 na zdjęciach — zgodne).

## Zmiany klucza (5)

Zgodnie z zasadą „pytanie ma być poprawne dziś” — tam, gdzie klucz CEM przeczył podręcznikowi i nie dało się tego naprawić jedną zmianą treści:

- **14**: c → d — małe obnażenie próchnicowe jest wskazaniem do pokrycia bezpośredniego [Z17]; stw. 5 fałszywe.
- **69**: d → e — igłę Lentulo na głębokość DR − 0,5–1 mm wprowadza się już na wolnych obrotach [Z17].
- **99**: a → b — ubytek do połączenia szkliwno-zębinowego to Si/Sta 3.1, a 3.2 sięga połączenia szkliwno-cementowego [Z14].
- **119**: b → c — „3 rozmiary ponad pilnik początkowy” to reguła step back, nie definicja MAF [Z17].
- **470**: c → e — 0,01–0,1 µm to zakres mikrofili, mikrohybrydy to mikrofile + minifile (tab. 4.3) [Z4].

## Zmiany treści przy zachowanym kluczu CEM (21 pytań)

8, 9, 16, 22, 25, 30, 81, 104, 134, 197, 229, 251, 255, 264, 265, 289, 305, 318, 398, 416, 471. Każda zmiana: jedna opcja albo jedno stwierdzenie, tak żeby klucz CEM był jedyną obronną odpowiedzią. Szczegóły z cytatami: linie `treść-zmieniona:` w `partie/*.txt`. Najważniejsze: 81 (NiTi maszynowe pracują obrotem), 104 (perhydrol → nadboran sodu), 197 (opcja D: 15% kwas cytrynowy jest w zakresie), 264 (antyseptyczne leczenie → martwa miazga), 265 (cukrzyca/endoprotezy → IZW / immunosupresja, AHA/ESC), 471 (OptiDam → OpalDam).

## Spory klucza średnie (aktywne, klucz broni się słabo)

7 (kieł prawy/lewy vs „kieł szczęki”), 63, 66 (każdy wymieniony cukier jest fermentowany), 72 (cukrzyca a osłona antybiotykowa — podręcznik vs AHA/ESC), 89, 121 (resekcja vs reendo wg ESE), 161, 209, 241 (pokrycie bezpośrednie przy obnażeniu próchnicowym — niespójność rozdz. 15 i 17). Opis w liniach `spór-klucza:`.

## Inne uwagi

- **Naprawy OCR**: tekst z txt miał literówki, dopiski z marginesów (np. „Dziecięco - 302 p.”, „ZANATALT87 Wohl miesz. 53g”) i kawałki sąsiednich pytań w opcjach (183, 191, 192, 299, 320, 382). Poprawione bez zmiany sensu, każda większa naprawa w `ocr:`. Pyt. 457: stw. 3 było nieczytelne, odtworzone.
- **Dublety treści w CEM** (różne dystraktory, zostawione): 013/046, 035/048, 040/043, 114/128, 386/433, 413/420, 140/177/200/259 (pH płytki 30–60 min).
- **Błędy w podręczniku** ważne przy reklamacjach: rozdz. 9 „1,1%, czyli 5000 ppm” (1,1% NaF ≈ 5000 ppm F⁻, nie 1,1% F); rozdz. 10 wodorowęglany w μmol zamiast mmol/l.
