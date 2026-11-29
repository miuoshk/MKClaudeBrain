# 2026-10-21 — start bazy wiedzy na Drive

## Decyzje

- W projekcie Kurs na LDEK jedynym folderem Google Drive dla Claude jest `Zenit Labs` (właściciel dadik942@gmail.com). Baza wiedzy żyje w `Zenit Labs/00_Baza Wiedzy`.
- Drive jest **jedynym źródłem prawdy** dla wiedzy projektowej i skilli. Pliki w projekcie claude.ai i zainstalowane pluginy są odbiciem Drive'a, nie osobnymi wersjami.
- Rozdział: baza wiedzy = „jak i dlaczego” (reguły, decyzje, architektura, skille, prompty). Materiał roboczy (PDF-y źródłowe, batche, eksporty SQL, prezentacje) zostaje w folderach produktowych `Kurs na LDEK`, `Kurs na LDEW`, `Kurs na Nauki Podstawowe`, `Prezentacje`.
- Istniejących folderów w Zenit Labs na razie nie przenosimy ani nie reorganizujemy; ewentualnie później.
- Skille trzymane jako surowe pliki (`.md`, `.py`), nie Google Docs, żeby dało się je wgrać z powrotem 1:1.
- Nazewnictwo: dokumenty stałe bez daty; wpisy dziennika i raporty z datą na początku (`RRRR-MM-DD_nazwa.md`).
- Nic nie jest kasowane. Stare wersje idą do `99_Archiwum`.
- Folder jest współdzielony — trafiają tu wyłącznie sprawy firmy, nic prywatnego ani spoza Zenit Labs.

## Ustalenie: dryf wersji skilli

Zainstalowany plugin (z którego Claude korzysta w czatach) zawiera **nieaktualne** wersje:

| Skill | Plugin | Aktualna (projekt claude.ai, 2026-10-09) |
|---|---|---|
| ldek-fabryka | v3.1 (2026-08-11), wyjaśnienia prozą | **v4 — UFO 3.0** |
| ldek-eksport | v1, bez kroku UFO | **v2 — krok 2a `ufo3_sql.py`** |

Skrypty `ufo3_*.py` nie były w pluginie wcale. Skutek: czat korzystający z pluginu generuje batch bez pól UFO 3.0, a eksport nie dokleja bloków v3.

Na Drive w `05_Skills` leży **paczka kanoniczna**: SKILL.md v4/v2 + bazowe skrypty z pluginu (zgodne — `to_sql.py` obsługuje `--schema ldew`) + skrypty UFO 3.0. Plik referencyjny standardu: `references/ufo3/STANDARD-UFO-3.0.md` (z `claude/UFO-3.0-STANDARD.md`).

**Do zrobienia:** zaktualizować zainstalowany plugin do paczki z Drive. Brakuje jeszcze `references/ufo3/wzorce-ufo3.txt` (SKILL v4 się do niego odwołuje, w projekcie nie ma pliku o tej nazwie).
