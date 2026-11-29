# Chirurgia stomatologiczna — baza CEM + wyjaśnienia UFO 3.0 dla pytań autorskich (raport końcowy)

Data: 2026-10-25 · Supabase `unfcpipxraiyacyzqanh` · przedmiot `ldew-chirurgia-stomatologiczna`, tematy CHS-01…CHS-25
Źródło merytoryczne: Rahnama (red.), *Chirurgia stomatologiczna i szczękowo-twarzowa* t.1, PZWL 2024 (txt po rozdziałach)

## 1. Stan w bazie (zapytanie kontrolne po wsadzie)

| | w pliku | w bazie z UFO v3 | brakuje |
|---|---|---|---|
| CEM (`source='cem'`, `source_exam` = Baza pytań LDEK (CEM) — chirurgia stomatologiczna) | 481 | 473 | 8 (plik CEM 037: CEM-CHS1-289…296) |
| Autorskie (`source='own'`) | 2349 | 2139 | 210 (own_A 026–045: chs-05-064…chs-06-067; own_B 013: chs-13-069…078) |

- Wszystkie wgrane paczki zweryfikowane `tools/weryfikuj_sql.py` (hash trzonu, opcji, klucz, temat, md5 takeaway i correctReason) → 0 rozjazdów.
- Liczniki `topics.question_count` dla CHS zgodne z liczbą aktywnych pytań (trigger).
- ID unikalne, numeracja ciągła w temacie (CEM dopisane na końcu tematów, `chs-TT-NNN`).
- **218 pytań w 22 plikach nie wgranych** — wywołania zatrzymał systemowy klasyfikator bezpieczeństwa (fałszywe alarmy na zwykłej treści klinicznej). Transakcje wycofane, baza nieuszkodzona. Pliki: `wsad/do_recznego/` (ownA_026…045.sql, ownB_013.sql, cem_037.sql) — do uruchomienia po kolei w SQL Editorze; każdy kończy się SELECT-em `ok` (10 / 10 / 8). Do czasu wgrania te 210 pytań autorskich mają stare wyjaśnienia, a 8 pytań CEM nie ma w bazie.

## 2. CEM (481 pytań)

- Parsowanie 2 PDF → 481 pytań, kody `CEM-CHS1-NNN` / `CEM-CHS2-NNN`, przypisanie do CHS-01…25.
- Rozwiązanie bez kluczy: pisarz + 100% ślepe rozwiązanie niezależnym solverem. Zgodność 444/481 (92%); 37 rozbieżności rozstrzygnięte przez dwóch rozjemców z książką. Zasada klucza: odpowiedź podręcznikowa; aktualny stan wiedzy opisany rzeczowo w blokach.
- Treść oryginalna; 26 minimalnych zmian (błędy parsera/OCR, zapis, jedna obronna odpowiedź) — każda z wierszem `zmiana-treści:` w pliku pracy. `disable_option_shuffle` dla opcji odwołujących się do liter i „wszystkie/żadne”.
- Pełna korekta bloków po próbce ślepej recenzji (7 korektorów).
- CEM-CHS2-121 był już w bazie jako chs-12-155 (bloki aktualne).

## 3. Pytania autorskie (2349)

- 67 pilotowych bloków z września napisane od nowa razem z resztą.
- Audyt = pisanie UFO z dowodem z książki (`dowód: [s.N] „…”`), bramki: check_tresc, verify_chs, build, `ufo3_audit --strict` (0 FAIL; WARN tylko z uzasadnieniem).
- 922 pytania ze zmienioną treścią (K1 — klucz nie najdłuższy, usunięte „żadne/wszystkie”, pary lustrzane, dwie obronne odpowiedzi, błędy książki). Stara wersja zapisana w `question_edits` (źródło `chs-audyt-ufo3-2026-10-25`).
- Ślepa recenzja: 273 pytania z flagą `do-recenzji` + 10% losowo z każdej partii (paczki ro1–ro10). Zgodność kluczy recenzenta z kluczem: 100% → bez eskalacji na rozdziały. Zarzuty do bloków rozpatrzone (poprawki pr1–pr9).
- Systemowa wada starego generatora: w ok. 1/3 pytań SBA obok klucza stała jego dokładna negacja — przerobione.

## 4. Do recenzji klinicznej (człowiek)

**CEM**
- Rozjemca 1: CEM-CHS1-013, 015, 019, 040, 063, 085, 093, 165, 176
- Rozjemca 2: CEM-CHS2-093, 085, 031, 083, 001, 009, 104; CEM-CHS1-272, 262, 317, 319
- Korektorzy: CEM-CHS1-299, 348, 288, 355; CEM-CHS2-022, 043
- CEM-CHS1-350: rozjemca proponował benzokaina → prokaina; pozostawiony oryginał (klucz podręcznikowy) — sprawdzić.
- **CEM-CHS1-155: wymaga ręcznego dodania RTG** (`cem/rtg155-000.png`).
- Część pytań onkologicznych CEM stoi na wiedzy ogólnej (transkrypcja rozdz. 10 nie zawiera kliniki raka jamy ustnej / TNM).

**Autorskie**
- chs-06: 13 pytań opartych na stronach zniszczonych przez OCR (s.285–287, 316–331)
- chs-04-105, chs-07-035, chs-07-066, chs-12-147, chs-13-190, chs-14-039, chs-14-150, chs-15-091, chs-15-094
- chs-17-027 (przebudowane nacięcie przyśrodkowe BSSO), chs-02-009 (HBV — przedział 1–4 tyg.), chs-25-021, chs-17-063, chs-23-003
- chs-11-019: usunięte stwierdzenie o predylekcji płciowej zespołu cichej zatoki (książka vs piśmiennictwo)
- CHS-25: stan prawny z 2024 — sprawdzić aktualność

## 5. Ryzyka

- Bloki pytań autorskich spoza próbki (~85%) przeszły tylko bramki automatyczne i dowód z książki, bez ślepej recenzji bloków; w próbkach ok. 30% pytań miało drobne wady bloków (zdanie mocniejsze niż książka, fakt bez pokrycia) — poprawione tylko w zrecenzowanych.
- Książka ma udokumentowane błędy (lista `ref/POLA-MINOWE-CHS.md`, ~70 pozycji) — na nich klucze nie stoją.

## 6. Pliki robocze

Katalog pracy: praca/ (bloki + PROJEKT z dowodami), out/ (JSONL), wsad/ (SQL), recenzja/, raporty/. Kopia: `Chir stom/_claude_praca/`.
