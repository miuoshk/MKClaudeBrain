# Gdzie co leży: mapa źródeł Kursu na LDEK

Czytaj, zanim zaczniesz pisać podręcznik, hasła, pytania albo wyjaśnienia. Tu nie ma reguł, tylko adresy. Reguły są w plikach, na które wskazuje mapa.

Trzy miejsca, w tej kolejności ważności:

1. **Repo aplikacji `miuoshk/KursNaLDEK`**: kod, treść (`content/`), dokumentacja wykonawcza (`docs/`). To jest prawda o tym, co działa na produkcji.
2. **To repo (`MKClaudeBrain`)**: reguły, decyzje, skille, lustro wiedzy z projektu claude.ai (`wiedza-projektu/`).
3. **Mac Miłosza**: książki źródłowe i surowe pliki (PDF-y, Valkyria, arkusze). Ścieżki w `architektura.md`. Bez połączonego Maca poproś o folder albo paczkę.

## Podręcznik (moduł "Podręcznik", rozdziały ZENIT-MD v2)

| Co | Gdzie (repo KursNaLDEK) |
|---|---|
| **Kontrakt formatu rozdziału (wiążący)** | `docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md` (kopia: `wiedza-projektu/podrecznik/01-KONTRAKT-ZENIT-MD-v2.md`) |
| Kolejność wdrożenia, architektura, decyzje | `docs/podrecznik/00-README.md`, `ARCHITEKTURA.md` |
| Jak napełniamy podręcznik (agenci redaktor/weryfikator) | `docs/podrecznik/04-FABRYKA-TRESCI.md` |
| Redakcja premium rozdziału (co wolno, czego nie) | `docs/podrecznik/05-REDAKCJA-PREMIUM.md` |
| Widok przedmiotu: Pytania + Podręcznik | `docs/podrecznik/PLAN-PRZEDMIOT-V2.md` |
| Farmakologia w ZENIT-MD 2 | `docs/podrecznik/PLAN-FARMAKOLOGIA-ZENIT-MD-2.md` |
| Schemat slajdów kit_v2 (wejście kompilatora) | `docs/podrecznik/KIT_V2_SCHEMA.md` |
| Next 16: zasady cache/route handlerów | `docs/podrecznik/NEXT16.md` + `AGENTS.md` (czytaj `node_modules/next/dist/docs`) |
| Prompt startowy nowego czatu wdrożeniowego | `docs/podrecznik/START-NOWY-CZAT.md` |
| Ryciny: wytyczne GPT, zamówienia, harvester zdjęć | `docs/podrecznik/ryciny/` (`WYTYCZNE-GPT-RYCINY.md`, `ZAMOWIENIA/`, `HARVEST/`) |
| Schematy SVG własne: standard, biblioteka `zsvg.py`, QA, briefy (ten mózg) | `25-ryciny-i-schematy-svg/` (`ZASADY.md`, `zsvg/`) |
| Wykłady LDEW: builder kit_v2, INSTRUKCJA kursu, standardy rund (kopia; oryginał i 38 wykładów na Macu w `~/Downloads/Claude prezentacje/KursLDEW_zrodla/`) | `25-ryciny-i-schematy-svg/kit-v2/` |
| Migracje schematu podręcznika (+ down) | `docs/podrecznik/migracje/` |
| Rozdziały (źródło prawdy treści) | `content/<przedmiot>/podrecznik/<TEMAT>.md` (+ `.solver/`) |
| Skrypty | `scripts/podrecznik/`; komendy npm: `podrecznik:compile`, `:check` (walidator, bramki E-/W-), `:solver` (bramka ≥ 0,85), `:import`, `:publish`, `:figures`, `:link`, `:term-links`, `:schematy`, `:prepare`, `:pull`, `:digest` |

Minimum przed rozdziałem: kontrakt + 04-FABRYKA-TRESCI + 05-REDAKCJA-PREMIUM + `zasady-tresci.md` + plik przedmiotu z `przedmioty/`. Rozdział kończy się `npm run podrecznik:check` bez błędów.

## Hasła (Atlas)

| Co | Gdzie |
|---|---|
| **Fabryka haseł (źródło prawdy)** | ten mózg: `skills/hasla-fabryka/fabryka-hasel/`: `ORKIESTRACJA.md` (kroki 0–8), `KONTRAKT.md`, `briefy/1–4`, `skrypty/fabryka.py`, `sql/pytania.sql`, `zrodla.md`, `wzory/` (wzorce PER). Kopia w KursNaLDEK `docs/hasla/fabryka/` |
| Kontrakt treści hasła i karty | KursNaLDEK `docs/hasla/04-KONTRAKT-TRESCI-HASEL.md`, `docs/hasla/KONTRAKT.md` |
| Import i wpięcie w aplikację | KursNaLDEK `docs/hasla/IMPORT.md`, `docs/hasla/01-HASLA-wpiecie-w-aplikacje.md` |
| Hasła (treść) | KursNaLDEK `content/<przedmiot>/hasla/<TEMAT>/*.md` |
| Skrypty | KursNaLDEK `scripts/hasla/`; npm: `hasla:check`, `hasla:cards`, `hasla:import`, `hasla:publish`, `hasla:scal`, `hasla:zastepstwa` |

Kopie fabryki na Macu (`~/Desktop/kurw na ldek koncept/fabryka-hasel/`) i w KursNaLDEK są historyczne. Prawda: `skills/hasla-fabryka/fabryka-hasel/` w tym mózgu.

## Pytania i wyjaśnienia (UFO)

| Co | Gdzie |
|---|---|
| Reguły fabryki (obowiązkowe przed batchem) | `fabryka-pytan.md` (to repo) |
| Skille i skrypty | `skills/ldek-fabryka`, `skills/ldek-eksport`, runner `narzedzia/fabryka.py` (+ `narzedzia/OPTYMALIZACJA-KOSZTOW.md`) (to repo) |
| Standard UFO 3.0.2 | `skills/ldek-fabryka/references/ufo3/STANDARD-UFO-3.0.md`; w aplikacji `docs/UFO-3.0.md`, `docs/UFO-3.0-UNIFIKACJA.md`, `docs/PROTOKOL-UFO.md` |
| Karty agentów UFO3 (przepisywanie, utwardzanie, ślepa recenzja, nocna zmiana) | `wiedza-projektu/ufo3/` (to repo) |
| Fixture'y testów UFO3 | KursNaLDEK `docs/ufo3-fixtures/` |
| Narzędzia i migracje arkuszy CEM | `wiedza-projektu/cem/` (to repo) |
| Stan i briefy przedmiotów | KursNaLDEK `docs/anatomia/STAN-ANATOMIA.md`, `docs/fizjologia/` (briefy egzamin/kolokwia/CX/arbiter/solver) |

## Marka i ryciny UI

- Design System "Kurs na LDEK": artefakt `claude.ai/artifact/88fehjM845vW114RJwz3nJ`. Rebrand: KursNaLDEK `docs/rebranding.md`.
- Ryciny UI (SVG w stylu rytu): KursNaLDEK `docs/ryciny/` (`INDEKS.md`, `BRAKI.md`, `wg-paczek/`).
- `wiedza-projektu/BRANDBOOK-KURS-NA-LDEK.md` i `docs/GRAFIKA.md` to stara marka (zastąpione 26.11.2026). Nie używaj.

## Lustro wiedzy projektu claude.ai

`wiedza-projektu/` = kopia dokumentów z projektu "Kurs na LDEK" (stan 29.11.2026), ścieżki jak w projekcie bez prefiksu `claude/`. Indeks i status kopii: `wiedza-projektu/README.md`.
