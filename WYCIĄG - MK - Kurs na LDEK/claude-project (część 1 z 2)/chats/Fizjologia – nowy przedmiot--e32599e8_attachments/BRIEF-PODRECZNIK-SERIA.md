# Seria rozdziałów podręcznika Fizjologii (stoma) — dodatek do BRIEF-PODRECZNIK.md

Przeczytaj w całości `/home/claude/fizjo/BRIEF-PODRECZNIK.md` i stosuj go, z poniższymi uzupełnieniami.

## Wzór
Pilot **PHYS-S5** jest już na `main` (PR #305): `content/fizjologia/podrecznik/PHYS-S5.md` + `content/ryciny/fizjologia/lit-phys-s5-*`. Przeczytaj go i trzymaj się tego samego układu, stylu, gęstości i konwencji (front matter, `status: draft`, `recenzja: auto`, `source_hash`, wagi sekcji z liczby pytań egzamin + kolokwium, pretest / pytanie sekcji / zamykające, tabele porównań bez `:::roznicowanie` i bez `hasla` — hasła powstaną później).
- `scripts/podrecznik/lib/subjects.ts` i `quoteSources.ts` mają już wpisy fizjologii — nie dubluj.
- Ryciny: `content/ryciny/fizjologia/lit-phys-<sN>-NN.webp/.json`, licencja `quote`, `opis` = co przedstawia, `podpis` = sama książka; cięte z PDF (200 dpi), bez podpisu i numeru ryciny z książki, bez przedruków z innych książek; sprawdź każdą wzrokowo.

## Pytania
Pytania są już na prodzie (Supabase `unfcpipxraiyacyzqanh`, tylko SELECT): egzamin w `PHYS-<sN>`, kolokwium w `PHYS-SEM-<sN>`, ćwiczenia w `PHYS-CX` (z `theme_label`). Tylko aktywne (`is_active`). Do mapowania sekcji możesz też czytać pliki fabryki `/home/claude/fizjo/egzamin/out/PHYS-<sN>-*.txt` i `/home/claude/fizjo/cx/out/*.txt`.

## Git
- Pracujesz w swoim worktree. Gałąź: `feat/fizjologia-pod-<sN>` (np. `feat/fizjologia-pod-s3`) od `origin/main`.
- Jeden commit (końcówka jak w briefie), potem `git push -u origin <gałąź>`. **Nie otwieraj PR** — zbiorczy PR robi główna sesja.
- Pliki pomocnicze trzymaj w `/tmp/pod-<sN>/` (nie we wspólnych nazwach w /tmp).

## Raport
Jak w briefie: ścieżki, sekcje z wagami i słowami, ryciny (+ strony), wynik walidacji (checkChapter jak w pilocie: `/tmp/harness/check.mts` jeśli istnieje, inaczej odtwórz), rozbieżności T vs G, otwarte sprawy, nazwa wypchniętej gałęzi.
