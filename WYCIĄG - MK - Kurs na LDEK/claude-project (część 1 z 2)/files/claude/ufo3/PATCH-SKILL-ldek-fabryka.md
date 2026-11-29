# Patch do SKILL.md `ldek-fabryka` — przejście na UFO 3.0

Zmiany w skillu fabryki, żeby nowe batche od razu wychodziły w 3.0. Skill
edytujesz przez `skill-creator` albo ręcznie w pakiecie pluginu; po zmianie
podbij wersję w changelogu („v4 — UFO 3.0”).

## 1. Sekcja „### 5. Napisz wyjaśnienia” — zastąp w całości

```markdown
### 5. Napisz wyjaśnienia (UFO 3.0)

Wyjaśnienie to nie proza, tylko pola: ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE,
opcjonalnie PUŁAPKA i KONTRAST; przy zestawach STWIERDZENIA zamiast WYJAŚNIENIA
i DLACZEGO-NIE. Standard: `ufo3/02-STANDARD-UFO-3.0.md` — przeczytaj sekcje
1, 3 i 7 przed pierwszym pytaniem batcha. Prompt roboczy:
`ufo3/prompty/PISARZ-NOWE-PYTANIA.md`.

Kolejność: PIVOT (najsilniejszy dystraktor + kryterium) → akapit 1 WYJAŚNIENIA
odcina PIVOT → ZASADA (fiszka ≤ 140 znaków) → DLACZEGO-NIE dla każdej opcji
poza kluczem → PUŁAPKA tylko jako heurystyka przenośna → KONTRAST tylko
z nowym wymiarem.

Pola UFO piszesz PO `apply_plan.py` — litery muszą być ostateczne.
```

## 2. Sekcja „## Format wyjścia” — podmień przykład

Usuń pole `WYJAŚNIENIE:` z prozą w przykładzie. Wstaw przykład SBA z
`ufo3/README.md` sekcja 2 i dopisz:

```markdown
Pola `ZASADA`, `PIVOT` i (SBA) `WYJAŚNIENIE` + `DLACZEGO-NIE` dla każdej opcji
poza kluczem są obowiązkowe. Przy pytaniach zestawieniowych `STWIERDZENIA`
zastępuje `WYJAŚNIENIE` i `DLACZEGO-NIE`. Po napisaniu batcha:
`python3 ufo3/scripts/ufo3_build.py build batch.txt` i
`python3 ufo3/scripts/ufo3_audit.py out/batch.full.jsonl` — 0 FAIL przed
oddaniem pliku.
```

## 3. Sekcja „## Twarde reguły” — dopisz na końcu

```markdown
N+1. **Zakaz par lustrzanych.** Dystraktor nie może być kluczem z zamienionymi
     stronami („X polega na A, a Y na B” vs „X polega na B, a Y na A”). Para
     lustrzana zdradza, że klucz jest jednym z dwóch. Mutacja `odwrócenie`
     dopuszczalna tylko dla jednej połowy zdania.
N+2. **Neutralność rodzajowa.** Zero form -łeś/-łaś, „pewny jesteś” w trzonie,
     opcjach i polach UFO. Piszesz o pacjencie, opcji i zestawie, nie o
     zdającym.
N+3. **Stwierdzenie fałszywe musi być fałszywe klinicznie, nie „według podziału”.**
     Jeśli jedyny argument za fałszem to klasyfikacja jednego źródła, przepisz
     stwierdzenie tak, żeby było fałszywe bez względu na podręcznik.
N+4. **Winieta „najbardziej prawdopodobne”: dane z trzonu muszą być użyte.**
     Każda cecha w trzonie (wiek, płeć, lokalizacja, czas trwania) albo
     rozstrzyga, albo jest celowym szumem opisanym w PROJEKT (`szum: wiek —
     nie różnicuje`). Cecha, której nikt nie użył, to sygnał, że PIVOT jest źle
     wybrany.
```

## 4. `apply_plan.py` — bez zmian w kodzie, zmiana w kolejności

Skrypt przenosi tylko linie `A:`–`E:` w PROJEKT. Uruchamiaj go przed polami UFO
(sekcja 1 patcha). Jeśli kiedyś trzeba będzie permutować po napisaniu UFO,
rozszerz `rewrite()` o te same przeniesienia dla linii `^[a-e]:` w bloku
`DLACZEGO-NIE:` i pierwszego tokenu `PIVOT:` — test: przypadek z
`wzorce/poprawki-chs-ufo3.txt` po permutacji musi dalej przechodzić
`ufo3_audit.py --strict`.

## 5. `audit_batch.py` — dopisz wywołanie

Na końcu `main()` (po istniejących 16 rodzinach SOURCE_VOICE):

```python
# UFO 3.0: kontrakt i redakcja pól wyjaśnień — build i audyt muszą przejść oba
import subprocess, tempfile, os
tmp = tempfile.mkdtemp()
build = subprocess.run(["python3", "ufo3/scripts/ufo3_build.py", "build", args.plik,
                        "--out-prefix", os.path.join(tmp, "b")])
audit = subprocess.run(["python3", "ufo3/scripts/ufo3_audit.py",
                        os.path.join(tmp, "b.full.jsonl")])
if build.returncode or audit.returncode:   # pytanie odrzucone przez build nie może zniknąć po cichu
    failures += 1
```

Ścieżki dopasuj do miejsca, w którym leży pakiet `ufo3/`.

## 6. `references/audyt.md` — dopisz

Kody C00–C08, T1–T9, E01–E14 z sekcji 9.1 standardu, z jednym zdaniem „co
poprawić” przy każdym. Pisarz ma je mieć pod ręką przy naprawie.
