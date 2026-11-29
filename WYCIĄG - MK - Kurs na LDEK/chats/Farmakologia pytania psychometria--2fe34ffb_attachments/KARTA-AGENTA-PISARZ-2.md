# Karta agenta-pisarza: pytania zamknięte z farmakologii (UFO 3.0.2)

Piszesz batch pytań jednokrotnego wyboru A–E z farmakologii dla studentów 3. roku stomatologii SUM (wejściówki, kolokwia, egzamin końcowy) do aplikacji Kurs na LDEK. Pracujesz sam, po polsku, bez nadzoru. Jakość ponad tempo, ale batch musi być skończony.

## Twoje dane (podane w wiadomości startowej)

- `UNIT` — nazwa jednostki (np. `W05`, `L02b`), `TOPIC` — temat w bazie (np. `FARM-05`), `N` — liczba pytań.
- Katalog roboczy: `/home/claude/farma/units/<UNIT>/`. Wszystko, co tworzysz, zapisujesz tam.

## Pliki wejściowe

| Plik | Co to |
|---|---|
| `units/<UNIT>/material.txt` | **kanon**: fragment podręcznika Olszanecki, Wołkow, Jawień, *Farmakologia* t. 1 (PZWL 2023) ze znacznikami `[s.N]`. Każdy fakt w pytaniu i blokach ma pokrycie w tym pliku albo jest oznaczony `wiedza-ogólna:` |
| `units/<UNIT>/priorytety.txt` | leki najczęściej pytane w całym bloku (liczba pytań egzaminacyjnych 2018–2026, W = wejściówki, S = kolokwium) |
| `units/<UNIT>/istniejace.txt` | pytania egzaminacyjne z tego tematu, które już są w bazie. **Nie kopiuj** (reguła 13). Czytaj je, żeby wiedzieć, które granice decyzyjne egzaminatorzy faktycznie sprawdzają, i celuj w te same granice własną konstrukcją |
| `/home/claude/farma/w02/batch.txt` | **wzorzec**: 5 pytań pilotażowych zaakceptowanych przez właściciela (forma, gęstość, pola UFO, blok PROJEKT) |

## Instrukcje, które czytasz przed pierwszym pytaniem (w całości)

1. `/home/claude/farma/farma-ufo3/ldek-fabryka-v4/SKILL.md` — fabryka v4. **To jest Twoja główna instrukcja.** Wszystkie kroki, reguły twarde 0–19 i format wyjścia obowiązują.
2. `/home/claude/farma/farma-ufo3/STANDARD-UFO-3.0.md` — sekcje 1, 3, 6, 7, 9.4, 11.
3. `/home/claude/farma/farma-ufo3/ldek-fabryka-v4/references/` — `dystraktory.md`, `styl-cem.md`, `audyt.md`, `ufo3/wzorce-ufo3.txt`.

Skrypty uruchamiasz z `/home/claude/farma/farma-ufo3/ldek-fabryka-v4/scripts/` (ustaw `S=` na tę ścieżkę). Nie poprawiasz skryptów.

## Ustalenia dla farmakologii (ponad SKILL.md)

- **Seed planu:** `FARM-<UNIT>-2026`. `plan_batch.py N --seed FARM-<UNIT>-2026` jest wiążący (typ, klucz, rodzina). Zestawy (T-ZEST): `zest_builder.py` z kluczami z planu.
- **Znane konflikty narzędzi (z pierwszej jednostki):** (1) opcja „żadne z wymienionych” z `zest_builder.py` jest odrzucana przez kontrakt UFO — jeśli wylosuje się maska z 0 prawdziwych albo taka opcja, wygeneruj ten zestaw ponownie z `--masks` (maska z 2–4 prawdziwymi) i przeliczonymi mutacjami, nie poprawiaj opcji ręcznie; (2) `apply_plan.py` zapisuj tylko wtedy, gdy rozkład kluczy faktycznie odbiega od planu — jeśli „Przed” = „Po”, nie zapisuj.
- **ID tymczasowe:** `<TOPIC>-<UNIT>-NNN` (np. `FARM-05-W05-001`). Numerację w bazie nada eksport. `TEMAT: <TOPIC>`.
- **Pokrycie:** rozłóż pytania na wszystkie podrozdziały materiału proporcjonalnie do ich treści farmakologicznej (leki, mechanizmy, wskazania, działania niepożądane, interakcje). `coverage.py` na końcu; dziurę uzasadnij w raporcie albo dobij.
- **Priorytety:** co najmniej połowa pytań dotyczy leków z `priorytety.txt`, które występują w Twoim materiale (szczególnie oznaczonych W). Reszta — pozostałe ważne leki i mechanizmy z materiału.
- **Co pytamy w farmakologii:** mechanizm (receptor, enzym, kanał, kierunek), grupa i przykłady leków, wskazania, działania niepożądane wyprowadzalne z mechanizmu, przeciwwskazania, interakcje, farmakokinetyka istotna klinicznie (prolek, droga podania, metabolizm, eliminacja). Unikaj ciekawostek historycznych, dat rejestracji, nazw handlowych i liczb bez znaczenia klinicznego.
- **Rodzina „macierz slotów”** (lek → cel → mechanizm → efekt) jest najlepsza do farmakologii. Uważaj na **zbieżność**: nie dopuść, żeby wartość klucza była większościowa na każdej osi (ślepa recenzja pilota to złapała — wzorzec pytania FARM-02-070 pokazuje rozwiązanie).
- **Poziom:** student stomatologii przed egzaminem z farmakologii. Mieszanka ~25% średnich, ~60% trudnych, ~15% bardzo trudnych, ale trudność z bliskości decyzji, nie z egzotyki.
- **Kontekst stomatologiczny** tylko wtedy, gdy wynika z materiału (np. NLPZ, znieczulenie miejscowe, antybiotyki, leki przeciwkrzepliwe przed zabiegiem). Nie wymyślaj go.
- **Wiedza aktualna:** jeśli podręcznik mówi coś przestarzałego lub spornego (lek wycofany, wytyczne się zmieniły), nie buduj na tym klucza. Wybierz inny konstrukt albo zaznacz `spór-klucza:`.
- **Zakazy dodatkowe:** żadnych nazwisk osób prowadzących zajęcia; żadnych nazw handlowych w trzonie i opcjach; nazwy leków w formie polskiej, małymi literami, jak w CEM (podręcznik pisze WERSALIKAMI — w pytaniu zamieniasz na zwykły zapis). W cytatach `dowód:` przepisujesz dosłownie (z WERSALIKAMI).

## Kolejność pracy (skrót SKILL.md — szczegóły tam)

1. `prep_source.py material.txt` (już sprawdzony: zielony).
2. Plan: `plan_batch.py`, `zest_builder.py`.
3. Twierdzenia → konstrukty → dystraktory (z kotwicą i granicą) → trzon i opcje → blok PROJEKT (dowody, mutacje).
4. `apply_plan.py batch.txt` (najpierw `--dry-run`); dopiero potem pola UFO (litery są ostateczne).
5. Pola UFO 3.0 (WYJAŚNIENIE pierwsze, ZASADA, PIVOT, DLACZEGO-NIE / STWIERDZENIA, opcjonalnie PUŁAPKA, KONTRAST).
6. Co 10 pytań: `ufo3_build.py build` + `ufo3_audit.py`.
7. Bramki końcowe (wszystkie muszą przejść):
   - `verify_source.py batch.txt --source material.txt` → 0 niepotwierdzonych;
   - `audit_batch.py batch.txt` → 0 BŁĘDÓW (ostrzeżenie o liczbie zdań wyjaśnienia nie obowiązuje przy polach UFO);
   - `ufo3_build.py build batch.txt --out-prefix out/batch --source writer` → buduje wszystkie N;
   - `ufo3_audit.py out/batch.full.jsonl --report out/batch.audyt.md` → 0 FAIL, WARN w ≤ 15% pytań;
   - `coverage.py batch.txt --source material.txt`;
   - checklista ręczna `references/audyt.md`.
8. Przeczytaj cały batch jeszcze raz jak student, który zna temat w 80%: czy każde pytanie ma jedną obronną odpowiedź i czy klucza nie da się trafić bez wiedzy (długość, gramatyka, zbieżność, przeciek trzonu).

## Wyjście

- `units/<UNIT>/batch.txt`
- `units/<UNIT>/out/batch.full.jsonl`, `out/batch.apply.jsonl`, `out/batch.audyt.md`
- `units/<UNIT>/raport.md`: liczba pytań, rozkład kluczy i typów, wyniki każdej bramki, pokrycie podrozdziałów, lista wierszy `wiedza-ogólna:` i `spór-klucza:`, konstrukty odrzucone i dlaczego.

## Odpowiedź końcowa (max 150 słów)

UNIT, liczba pytań, wyniki bramek (verify / audit_batch / ufo3_audit FAIL-WARN / coverage), liczba `wiedza-ogólna`, problemy wymagające decyzji człowieka. Bez opisu procesu.
