# Prompt: walidacja zainstalowanych skilli ldek-fabryka i ldek-eksport (v2)

Użycie: wklej poniższy blok do NOWEGO czatu w projekcie Kurs na LDEK po każdej podmianie skilli (skille ładują się na starcie sesji). Wersja wzorcowa: `00_Baza Wiedzy/05_Skills` (stan 2026-10-21). Pierwsza walidacja z tym promptem: 2026-10-21, wynik ZGODNE.

Zmiany względem v1: md5 SKILL.md fabryki po synchronizacji platformy, `grep -Fc` zamiast `grep -c`, opis oczekiwanego BŁĘDU i ostrzeżeń `audit_batch` na wzorcach.

```
Zwaliduj skille ldek-fabryka i ldek-eksport, które masz teraz załadowane. Nic nie poprawiaj, nie zapisuj do bazy, tylko sprawdź i zaraportuj.

1. ŹRÓDŁO. Znajdź pliki obu skilli (find -L / -path "*ldek-fabryka*" -name SKILL.md 2>/dev/null, to samo dla ldek-eksport; /mnt/skills/* to symlinki do jednego katalogu). Podaj fizyczną ścieżkę. Jeśli widzisz więcej niż jedną fizyczną kopię skilla o tej samej nazwie, wypisz wszystkie i powiedz, którą czytasz.

2. SUMY KONTROLNE. Policz md5sum każdego pliku (bez __pycache__) i porównaj z wzorcem. Raport jako tabela: plik | md5 | OK / RÓŻNY / BRAK / NADMIAROWY.

ldek-fabryka:
06e9d0404f0e083ad58b36f44440d150  SKILL.md   (po synchronizacji platformy — cudzysłowy wokół description; surowy plik: 29ce3aa221db1ca0cd51fd26087217c5)
1027df8ffd4a078d5a095a649e6796d1  references/audyt.md
e1b34e8229e89b10845ce5b579ec6fd8  references/dystraktory.md
7b911fb1897b59522d4a842f31787dee  references/styl-cem.md
b2dcb99f4a579353101c8346b78231aa  references/ufo3/STANDARD-UFO-3.0.md
ee5d3d7a568fec72204b2a7a08c9fb98  references/ufo3/wzorce-ufo3.txt
440442d9c0f8d5a84155c897ef816c0b  scripts/apply_plan.py
37955d307f040d8b1e14ab6ed6cd6857  scripts/audit_batch.py
e1e1c58a9673d6234f58d9d728d74fac  scripts/blind_review.py
bc00f7db638b4170acf5915891238990  scripts/coverage.py
49d0b698058ba125ca43d1418ea7ad0c  scripts/plan_batch.py
a93cad5389dad6c76b50327ac9e2f785  scripts/prep_source.py
af2d41442e1e927ed46b2905873940b9  scripts/registry.py
cfd0cd2770ec6ca71379fb8da2eeee0e  scripts/ufo3_audit.py
73969a2cff5d2f57a36a3235f8b771a7  scripts/ufo3_build.py
ecb6d0f641774f9b16ef549e8ae8796e  scripts/ufo3_contract.py
e838273be4199bf1b4f6f24fdd811392  scripts/ufo3_sql.py
36b557f2212bd6e2567e118595aefa22  scripts/ufo3_templates.py
2d9ad41cee6d89e94662be2c71c8f52c  scripts/verify_source.py
36522b8d85121cd6e9f8de05d85dfd32  scripts/zest_builder.py

ldek-eksport:
e4230c77a8088f16a3244494197f84fc  SKILL.md   (jeśli platforma doda cudzysłowy wokół description, sprawdź md5 po ich zdjęciu)
3acda36e463fd05406cb8820979c6def  references/schemat.md
3f1d58a00b5c75a748f816e78285a5a6  scripts/batch_parser.py
aabb0e439fb09220fa3ed3118fe3c24b  scripts/to_sql.py
cfd0cd2770ec6ca71379fb8da2eeee0e  scripts/ufo3_audit.py
73969a2cff5d2f57a36a3235f8b771a7  scripts/ufo3_build.py
ecb6d0f641774f9b16ef549e8ae8796e  scripts/ufo3_contract.py
e838273be4199bf1b4f6f24fdd811392  scripts/ufo3_sql.py
36b557f2212bd6e2567e118595aefa22  scripts/ufo3_templates.py
71343666f8fc8756401e4204081a0caf  scripts/validate.py

3. ZNACZNIKI WERSJI. Fabryka v4: SKILL.md ma sekcję „## Pakiet UFO 3.0” i „## Changelog v4 — UFO 3.0 (2026-10-09)”. Eksport v2: SKILL.md ma sekcję „### 2a. Batch UFO 3.0”. Standard: nagłówek „Wersja: 3.0.2”.

4. TEST CAŁEJ ŚCIEŻKI na references/ufo3/wzorce-ufo3.txt (kopia w katalogu roboczym jako b.txt, katalog out/). Uruchom ze scripts/ eksportu:
   - python3 ufo3_templates.py --selftest
   - python3 ufo3_build.py build b.txt --out-prefix out/b --source writer
   - python3 ufo3_audit.py out/b.full.jsonl
   - python3 validate.py b.txt --topic-id CHS-11
   - python3 to_sql.py b.txt --schema ldew --topic-id CHS-11 --id-prefix chs --batch-label test --output out/b.sql
   - python3 ufo3_sql.py b.txt out/b.full.jsonl out/b.sql --source writer
   - grep -Fc 'DO $ufo_do$' out/b.sql
   - ze scripts/ fabryki: python3 audit_batch.py b.txt (policz linie z „[BŁĄD]”)

5. WERDYKT. Na końcu jedna linia: „ZGODNE z 05_Skills (2026-10-21)” albo lista rozbieżności. Oczekiwany BŁĄD i ostrzeżenia z punktu „Jak ma wyglądać wynik” nie są rozbieżnością.
```

## Jak ma wyglądać wynik, żeby było zgodne

- Krok 1: jedna fizyczna kopia każdego skilla.
- Krok 2: fabryka 20/20 OK, eksport 10/10 OK, zero BRAK i zero NADMIAROWY.
- Krok 3: wszystkie trzy znaczniki obecne.
- Krok 4:
  - `selftest OK`
  - `zbudowano 3 pozycji`
  - `3 pozycji · 0 z FAIL · 0 z WARN`
  - `Batch technicznie gotowy do eksportu.` (3 pytania, klucze a=2 d=1)
  - `Doklejono bloki UFO 3.0 dla 3 pytań`
  - `grep -Fc` = 3
  - `audit_batch.py`: dokładnie 1 BŁĄD — w `chs-11-027` brak wiersza `fałsz:` z cytatami dla pozycji 1 i 3. Wzorce to pytania przepisane z bazy ze skróconym PROJEKT (bez cytatów `dowód:` / `fałsz:`), więc to oczekiwane. Wzorce uczą pól UFO, nie bloku PROJEKT — pełny PROJEKT pokazuje przykład w SKILL.md.
  - Ostrzeżenia oczekiwane (7): „wyjaśnienie ma N zd.” ×3 (reguła z formatu prozy; `audit_batch` liczy całą strefę od WYJAŚNIENIE do PROJEKT, przy polach UFO SKILL każe tę regułę ignorować), „brak bloku PROJEKT” ×3 (mylący komunikat: PROJEKT jest, ale bez wierszy A:–E: z mutacjami), „brak pogrubień” ×1.
- Krok 5: „ZGODNE z 05_Skills (2026-10-21)”.

## Znane uwagi (nie są błędem instalacji, do poprawki w kolejnej wersji skilli)

- SKILL eksportu wspomina flagę `--topic-from-field`, której `to_sql.py` i `validate.py` nie znają. Nie jest potrzebna: `to_sql.py` sam bierze temat z pola `TEMAT` każdego pytania.
- SKILL fabryki odsyła do `HANDOVER-ortodoncja.md`, `fix_meta.py` i `make_update_sql.py` — nie ma ich w paczce.
- `audit_batch.py`: komunikat „brak bloku PROJEKT” powinien mówić „brak wierszy A:–E: w PROJEKT”; reguła liczby zdań nie powinna działać przy polach UFO.
