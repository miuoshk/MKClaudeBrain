# Farma pytań w UFO 3.0 — instrukcja startowa dla czatu

Wklej tę wiadomość razem z paczką `farma-ufo3.zip` (i materiałem źródłowym):

---

Rozpakuj `farma-ufo3.zip` do katalogu roboczego. Pracujemy w standardzie UFO 3.0.2.

1. Instrukcja fabryki to `farma-ufo3/ldek-fabryka-v4/SKILL.md`. **Zastępuje** wersję
   skilla `ldek-fabryka`, którą masz załadowaną — jeśli coś się różni, obowiązuje plik
   z paczki. Wszystkie skrypty uruchamiaj z `farma-ufo3/ldek-fabryka-v4/scripts/`
   (są tam stare narzędzia fabryki plus `ufo3_build.py`, `ufo3_audit.py`,
   `ufo3_contract.py`, `ufo3_templates.py`).
2. Przed pierwszym pytaniem przeczytaj `farma-ufo3/STANDARD-UFO-3.0.md` (sekcje 1, 3,
   6, 7, 9.4, 11) i 3 wzorce z `ldek-fabryka-v4/references/ufo3/wzorce-ufo3.txt`.
3. Wyjaśnienia piszesz wyłącznie jako pola UFO (WYJAŚNIENIE pierwsze, potem ZASADA,
   PIVOT, DLACZEGO-NIE albo STWIERDZENIA, opcjonalnie PUŁAPKA i KONTRAST) — nigdy prozą.
   Pola piszesz po `apply_plan.py`, bo odwołują się do liter.
4. Przed oddaniem batcha: `audit_batch.py` bez BŁĘDÓW, `verify_source.py` 0
   niepotwierdzonych, `ufo3_build.py build` buduje wszystkie pytania, `ufo3_audit.py`
   0 FAIL i WARN w najwyżej 15% pytań. Oddajesz `batch.txt`, `out/batch.full.jsonl`
   i raport audytu UFO.
5. SQL (etap 2) robisz według `farma-ufo3/ldek-eksport-v2/SKILL.md`, krok 2a:
   `to_sql.py --schema ldew` + `ufo3_sql.py`. Nie oddawaj SQL-a bez bloków UFO.
6. Zaczynamy od pilotażu 5 pytań — pokaż je, zanim pojedziesz dalej.

---

Gdy pluginy `ldek-fabryka` v4 i `ldek-eksport` v2 będą zainstalowane, paczka nie jest
potrzebna: nowy czat dostanie to samo ze skilli.
