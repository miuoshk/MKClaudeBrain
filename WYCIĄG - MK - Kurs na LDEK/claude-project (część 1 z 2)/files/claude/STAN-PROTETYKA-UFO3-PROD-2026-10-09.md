# Protetyka LDEW: UFO 3.0 na produkcji (2026-10-09, ok. 01:10)

## Co jest w bazie (`unfcpipxraiyacyzqanh`, subject `ldew-protetyka`)

- 1 291 pytań. 1 285 ma bloki v3, 6 nie ma żadnych bloków.
- 1 033 pytania legacy (pro-NN-NNN) z wsadu `protetyka-ufo3.apply.jsonl`:
  - bloki w bazie są identyczne z plikiem;
  - status `draft`, źródło `writer`;
  - stare wyjaśnienie leży w `explanation_legacy` (1033 z 1033 zgodne z eksportem sprzed wsadu);
  - render zaczyna się od „**Poprawna odpowiedź:**”.
- 252 pytania CEM-PRO (z osobnej sesji CEM) mają v3. 238 jest aktywnych, 14 wstrzymanych (`is_active = false`).
- 6 pytań wstrzymanych bez bloków jest aktywnych i ma stare wyjaśnienia: pro-05-020, pro-09-052, pro-09-069, pro-26-016, pro-26-056, pro-26-060. Decyzje i propozycje są w `RAPORT-PROTETYKA-UFO3.md`.

## Wsad

- Dry-run: 1033 preview, 0 rejected (21 partii po 50). Apply: 1033 applied, 0 rejected.
- Raport zapisu: `scripts/out/apply-2026-10-08T230754276Z.md` (repo).
- Rollback: `node scripts/rollback-blocks.mjs --from-report <raport>`.
- Staging nie ma tych pytań ani kontraktu v3.

## Otwarte

- Status `draft` → `reviewed`/`published`: zależy od tego, jak admin i UI traktują draft.
- 11 sporów klucza i 28 propozycji zmian treści z raportu czeka na decyzję.
- 23 wiersze „wiedza ogólna” i lista błędów w podręczniku czekają na walidatora klinicznego.
- PIVOT do korekty z `distractor_stats_90d`, gdy przedmiot zbierze odpowiedzi.
- Proces jest gotowy do powtórzenia na kolejnym przedmiocie: `claude/ufo3/KARTA-AGENTA-PRZEPISYWANIE.md`, `KARTA-KOREKTORA-UTWARDZANIE.md`, `narzedzia/scal_body.py`.
