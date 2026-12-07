# Biofizyka (stoma + lekarski, rok 1): pytania UFO 3.0 i podręcznik – wydanie bez haseł (07.12.2026)

Darek / Claude Code. Źródło kanonu: Kubisz L. (red.), *Biofizyka*, wyd. I ze zmianami, PZWL 2026.

## Wynik na prod
- **Pytania:** 876 → 842 aktywnych po wyłączeniu 34 duplikatów (`is_active=false`, `duplicate_of`, wpis w `question_edits`, source `bfz-duplikaty-2026-12-07`); zostawał egzemplarz osadzony w rozdziale albo z większą liczbą odpowiedzi. 4 pary egzaminów 2025/2026 (c4-384/s3-365, inne-006/s2-376, s2-350/s2-383, s3-385/s3-389) zostawione obie. Liczniki `topics.question_count` przeliczone. Wszystkie pytania z wyjaśnieniami UFO 3.0 (v3).
- **Podręcznik:** 14 rozdziałów (C1–C4, S1–S3, W1, W3, W4, PET, W5, CSM, TERMO), `published`, 4 części (Ćwiczenia / Seminaria / Wykłady / CSM i biotermodynamika), 141 sekcji. md5(notes.md) = pliki repo 14/14.
- **Ryciny:** 97 wycinków z Kubisza (`lit-bfz-*`, licencja quote, published), 291 plików w `podrecznik-ryciny/biofizyka/` (@1x/@2x/@orig, rozmiar zgodny co do bajta).
- **Migracja prod `study_blocks_code_biofizyka`** (zgoda Darka 23:00): wzór kodu bloku poszerzony (nadzbiór, 315/315 istniejących pasuje) + 14 bloków BIOF-*. Plik: `docs/podrecznik/migracje/2026-12-07-study-blocks-biofizyka.sql`.
- Solver (agenci Sonnet, tylko tekst, bez kluczy): 14/14 ≥ 0,85 (C1 0,95 po uzupełnieniu, S1 0,85 – 3 pytania z wykresem). Wyniki w `.solver/`.

## Decyzje prowadzącego (Darek 07.12)
- Pytania bez pokrycia w Kubiszu zostają; odpowiedź „bliska prawdzie” zostaje, jeśli tak padło; duplikaty wyłączyć.
- Sprzeczność Kubisz vs aktualne źródła = **opcja A**: klucz wg Kubisza (egzamin), nota „podręcznik podaje X; ściślej Y” z przypisem. Wpisane: Tyndall f/f² (W3, S3), tworzenie par (S1), R₀ 1,2–1,4 fm (S1), UVC (S2), magnetyzacja (W5 – tu katedra sama ma klucz „suma/objętość”, więc klucz bez zmian).
- Hasła: recenzje Sonnet, pisanie Opus; dokończenie w kolejnym tygodniu (limit).

## Jak (import bez klucza serwisowego)
- Ryciny: renderowanie `uploadLiteratureFigures` z atrapą klienta (`/home/claude/bf/import/figs.ts`), pliki na dysk Darka mostem (zip), wgranie przez panel Storage (Darek), wiersze `figures` przez edytor SQL.
- Rozdziały: `buildPayload` → `chapters_import_apply` w 2 plikach SQL; Darek wybiera plik w polu doklejonym do edytora SQL, Claude klika Run. Pierwsza próba odbita przez FK `notes(subject_id, block_code)` → migracja study_blocks.
- Konektor GitHub działa na koncie dadik942-art bez dostępu do repo (404) – PR nie został otwarty z sesji.

## Repo
- Gałąź `biofizyka/podrecznik` (rozdziały, ryciny, solver, migracja, importer: kolejność BIOF-* z `topics.display_order`) – **czeka na PR do main** (otworzyć: https://github.com/miuoshk/KursNaLDEK/pull/new/biofizyka/podrecznik).
- Gałąź `biofizyka/hasla` = to samo + `content/biofizyka/hasla/` (634 hasła, 96 grup): zrobione C1–C4, S1 (napisane i zrecenzowane), S2 g1–2 (napisane). Zostało: 55 grup pisania, 57 recenzji, audyty pokrycia, zatwierdzenie, `hasla=` w sekcjach, import. Stan: `/home/claude/bf/STAN-HASLA.md` (sesja), decyzje: `DECYZJE-DLA-DARKA.md`.
- `CHANGELOG.json` rozdziałów nie powstał (import poza `podrecznik:import`).

## Zużycie
Porcja 20 agentów haseł = 3% limitu tygodniowego Ultra (Darek). Domknięcie wydania (duplikaty, noty, solver, import) – szacunek 4–7%.
