# Skille

Źródłowe wersje skilli. Każde konto instaluje je z tego miejsca.

- `ldek-fabryka/`: generowanie pytań w stylu CEM
- `ldek-eksport/`: audyt techniczny + SQL do Supabase
- `hasla-fabryka/`: hasła atlasu z rozdziałów

## Instalacja

- **Claude Code na Macu (oba konta):** `onboarding/podepnij-mozg.sh` robi symlinki `~/.claude/skills/<skill>` → ten folder. Zmiana w repo działa od razu.
- **Czat / projekty claude.ai:** spakuj folder skilla do .zip i wgraj na każdym koncie (Settings → Capabilities → Skills). Po zmianie skilla wgraj ponownie na oba konta.

## Zasady

- Zmiana skilla = commit tutaj, potem ponowne wgranie .zip na konta claude.ai.
- Pliki `scripts/ufo3_*.py` są celowo w obu skillach (`ldek-fabryka` i `ldek-eksport`), bo każdy skill musi być samodzielną paczką. Zmieniasz jeden, kopiujesz do drugiego. Kontrola: `for f in skills/ldek-fabryka/scripts/ufo3_*.py; do cmp -s "$f" "skills/ldek-eksport/scripts/$(basename $f)" || echo "ROZJAZD: $f"; done`

## Brakujące skrypty (TODO)

Reguły w `20-kurs-na-ldek/fabryka-pytan.md` i w `ldek-fabryka/SKILL.md` odwołują się do skryptów, których jeszcze nie ma w repo:

- `make_update_sql.py`: **krytyczny**, jedyna poprawna droga do poprawiania wgranych pytań (`to_sql.py` robi wtedy duplikaty)
- `fabryka.py`: lokalny runner z prompt cachingiem
- `skan_meta_odwolan.py`: skaner meta-odwołań
- `extract.mjs`, `generate.mjs`: pipeline TS → SQL

Dopóki ich tu nie ma, konto bez dostępu do Maca ich nie użyje. `onboarding/podepnij-mozg.sh` szuka ich na dysku i wypisuje ścieżki. Docelowe miejsce: `skills/ldek-fabryka/scripts/` (lub `skills/ldek-eksport/scripts/` dla `make_update_sql.py`).
