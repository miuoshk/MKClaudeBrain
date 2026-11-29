# Skille

Źródłowe wersje skilli. Każde konto instaluje je z tego miejsca.

- `ldek-fabryka/`: generowanie pytań w stylu CEM
- `ldek-eksport/`: audyt techniczny + SQL do Supabase
- `hasla-fabryka/`: hasła atlasu z rozdziałów
- `diagram-design/`: diagramy i wykresy w pełnym brandingu (dodany 29.11.2026, 1:1 z kontem 1)
- `anatomia-konstrukcji/`: izometryczne, interaktywne ryciny SVG wyjaśniające mechanizmy (dodany 29.11.2026, 1:1 z kontem 1)

## Instalacja

- **Claude Code na Macu (oba konta):** `onboarding/podepnij-mozg.sh` robi symlinki `~/.claude/skills/<skill>` → ten folder. Zmiana w repo działa od razu.
- **Czat / projekty claude.ai:** spakuj folder skilla do .zip i wgraj na każdym koncie (Settings → Capabilities → Skills). Po zmianie skilla wgraj ponownie na oba konta.

## Zasady

- Zmiana skilla = commit tutaj, potem ponowne wgranie .zip na konta claude.ai.
- Pliki `scripts/ufo3_*.py` są celowo w obu skillach (`ldek-fabryka` i `ldek-eksport`), bo każdy skill musi być samodzielną paczką. Zmieniasz jeden, kopiujesz do drugiego. Kontrola: `for f in skills/ldek-fabryka/scripts/ufo3_*.py; do cmp -s "$f" "skills/ldek-eksport/scripts/$(basename $f)" || echo "ROZJAZD: $f"; done`

## Skrypty pipeline'u (przepięte 29.11.2026)

- `ldek-eksport/scripts/make_update_sql.py`: poprawianie już wgranych pytań (UPDATE po pozycji w temacie). Jedyna poprawna droga, `to_sql.py` robiłby duplikaty. Wersja z `Documents/Codex/LDEK-Fabryka` (korzysta z `clean`/`dollar_quoted` z `to_sql.py`, więc poprawnie cytuje LaTeX z `$E$`).
- `ldek-fabryka/scripts/skan_meta_odwolan.py`: skaner meta-odwołań w bazie (wymaga `SUPABASE_URL` i `SUPABASE_KEY` w zmiennych środowiskowych, nigdy w repo).
- `ldek-fabryka/scripts/fix_meta.py`: naprawa meta-odwołań w batchu.
- `../narzedzia/fabryka.py`: lokalny runner fabryki pytań z prompt cachingiem (opis: `narzedzia/OPTYMALIZACJA-KOSZTOW.md`). Kod z repo, dane robocze w `$FABRYKA_DIR` (domyślnie `~/fabryka-ldek-praca`).
- `hasla-fabryka/fabryka-hasel/`: cała fabryka haseł (orkiestracja, briefy, kontrakt, skrypt `fabryka.py`, wzory PER-05).

Nadal brak: `extract.mjs`, `generate.mjs` (pipeline TS → SQL). Spotlight nie znalazł ich na Macu i nie ma ich w repo `KursNaLDEK` (sprawdzone 29.11.2026). Reguły pipeline'u są w `20-kurs-na-ldek/fabryka-pytan.md`, przy następnym imporcie TS skrypt trzeba napisać od nowa według nich.

Stare kopie na Macu (`~/Documents/Codex/LDEK-Fabryka`, `~/Documents/fabryka-ldek`, `~/Downloads/fabryka`, `~/Downloads/pkg`, `~/Desktop/kurw na ldek koncept/fabryka-hasel`) są historyczne. Nie edytuj ich, pracuj na repo.
