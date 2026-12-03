# Kurs na LDEK — reguły domeny

Czytaj przed każdą pracą przy kursnaldek.pl, pytaniach, podręczniku, hasłach albo Kursie na LDEW.

## Protokół sesji (od 29.11.2026, każde konto, każdy czat)

1. **Przed nowym zadaniem: skan repo.** Dołącz repo `miuoshk/MKClaudeBrain` (add_repo, prawo zapisu), sklonuj albo `git pull`, przejrzyj `git log` od ostatniego wpisu w `DZIENNIK.md` i przeczytaj nowe/zmienione pliki dotyczące zadania. Nowości, które zmieniają sposób pracy, zgłoś na starcie w 1–2 zdaniach.
2. **Po zadaniu: raport do repo.** Wpis w `DZIENNIK.md` (najnowszy na górze), dłuższy raport w `raporty/RRRR-MM-DD-<temat>.md`, trwałe ustalenia w pliku domeny (`przedmioty/*.md` itd.) i linia w `90-decyzje/DECISIONS.md`. Commit z opisem i push na `main` (przy odrzuceniu: fetch + rebase).
3. Raporty i ustalenia nie idą już do „00_Baza Wiedzy” na Dysku (archiwum w `drive-00-baza-wiedzy/`). Materiały źródłowe (PDF-y, batche) zostają na Dysku.

## Pliki

- **`gdzie-co-lezy.md`: mapa źródeł (kontrakt podręcznika, fabryka haseł, UFO, ryciny). Czytaj najpierw.**
- **`DZIENNIK.md`: dziennik prac (co, kiedy, kto, wynik) + `raporty/`.**
- `wiedza-projektu/`: lustro dokumentów z projektu claude.ai "Kurs na LDEK" na koncie Miłosza (karty agentów, prompty, narzędzia, raporty)
- `projekt-darek/`: projekt claude.ai "Kurs na LDEK" na koncie Darka: 44 dokumenty (biochemia/fizjologia/immunologia LEK, mapa przedmiotów, zasoby), historia czatów
- `drive-00-baza-wiedzy/`: lustro folderu Dysku Zenit Labs / 00_Baza Wiedzy (archiwum, rejestr w `_REJESTR.md`)
- `produkt-i-stan.md`: czym jest produkt, oferta, cennik, zespół, stan prac
- `architektura.md`: stack, repo, konwencje kodu, usługi, dostęp do narzędzi
- `fabryka-pytan.md`: generowanie pytań, styl CEM, konwencje SQL/Supabase (**obowiązkowe przed każdym batchem**)
- `zasady-tresci.md`: podręcznik, hasła, ryciny, co widzi student
- ryciny i schematy: osobny folder `../25-ryciny-i-schematy-svg/` (`ZASADY.md` czytaj przed rysowaniem)
- `kurs-na-ldew.md`: gałąź LDEW i kursnaldew.pl
- `przedmioty/*.md`: ustalenia per przedmiot (biochemia, fizjologia, anatomia, histologia, farmakologia, immunologia, kliniczne)

## Twarde reguły (łamanie = błąd systemowy)

1. Poprawna odpowiedź NIGDY nie jest najdłuższą opcją.
2. Każde pytanie ma 5 opcji (a–e, małe litery w JSONB).
3. Blind review jest obowiązkowe. Automatyczne bramki nie weryfikują poprawności klucza.
4. Nigdy `DELETE` / `DROP` / `TRUNCATE`. `ON CONFLICT DO UPDATE` nigdy nie nadpisuje `is_active`.
5. Każdy batch kończy się `UPDATE topics SET question_count`.
6. Student nigdy nie widzi ID pytań ani wzmianek o "wyjaśnieniu pytania".
7. "Podręcznik" w tekstach dla studenta = wyłącznie nasz podręcznik. Książki zewnętrzne nazywamy po autorze.
8. Zero płatnych funkcji AI dla studentów. Wyszukiwanie leksykalne, AI tylko po stronie redakcji.
9. Zero emoji, Lucide 1.5 px, UI po polsku.
10. Przy poprawkach platformy: pracuj bezpośrednio na repo (branch + PR), nie przez patche ani prompty do Cursora. Merge dopiero po zielonych testach i po akceptacji Miłosza **albo Darka** (od 03.12.2026: Darek odciąża Miłosza i może sam zatwierdzać merge). Claude merguje tylko na wyraźne polecenie jednego z nich w danej rozmowie, nigdy z własnej inicjatywy (wyjątki z autonomicznym mergem po zielonych testach: P3 ujednolicenia oraz, od 30.11.2026, PR-y z nagraniami lektora).
11. Rozdział podręcznika = format ZENIT-MD v2 z `KursNaLDEK/docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`; kończy się `npm run podrecznik:check` bez błędów. Hasła = fabryka z `skills/hasla-fabryka/fabryka-hasel/ORKIESTRACJA.md` (ten mózg), nigdy z pamięci.
