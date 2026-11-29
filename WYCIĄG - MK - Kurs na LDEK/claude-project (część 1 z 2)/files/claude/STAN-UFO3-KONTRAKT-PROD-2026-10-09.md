# UFO 3.0: kontrakt v3 na produkcji (2026-10-09)

## Co jest w bazie
- Migracja `ufo3_contract` (plik: `claude/ufo3/sql/20261008_ufo3_contract.sql`) wgrana na prod `unfcpipxraiyacyzqanh` i staging `slmeaosqkyqehcicwoja`.
- `explanation_blocks_valid` i `render_explanation_blocks` to dyspozytory: `version: 3` trafia do `*_v3`, cała reszta do `*_v2`. Constraint `questions_explanation_blocks_chk` i triggery są bez zmian (ten sam OID).
- Limit stwierdzeń: 12, zarówno w v2, jak i w v3.
- Render v3 zaczyna od „**Poprawna odpowiedź:**”, tak jak v2. Kolejne sekcje: Zasada, Wyjaśnienie, werdykty stwierdzeń, Co łatwo pomylić, tabela, Pozostałe odpowiedzi (pivot jako pierwszy).

## Weryfikacja
- 67 pytań v2 na prodzie: md5 renderu przed i po migracji identyczne (`c7beec35…`).
- Na stagingu 39 przypadków testowych daje oczekiwany wynik. Zapis z błędnymi blokami blokuje constraint.
- Wgrane 3 poprawione pytania (chs-10-014, chs-11-011, chs-11-027) przez `apply_explanation_blocks(..., 'writer', false)`, ze statusem draft. W `question_edits` są 3 wpisy, więc można je cofnąć.
- Stan bazy: 64 pytania v2 i 3 pytania v3. Wszystkie przechodzą walidację, `explanation` zgadza się z renderem.

## Otwarte
- W repo leży starsza wersja SQL dla v3 od Cursora (`ufo3_blocks_valid` / `ufo3_render`, limit 8, render bez linii „Poprawna odpowiedź”). Nie odpalać jej na prodzie. W repo trzeba ją zastąpić plikiem z projektu.
- Na stagingu zostały obie wersje (repo + moja nałożona). Funkcjonalnie działa, ale jest tam bałagan.
- chs-10-014: przedział wieku (58 lat jako kryterium różnicujące) nadal DO WERYFIKACJI w źródle. Jeśli się nie potwierdzi, wiek wypada z Wyjaśnienia i z pivot.
- Standard 5.5 trzeba zaktualizować o linię „Poprawna odpowiedź” nad Zasadą.
