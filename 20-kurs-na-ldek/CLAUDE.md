# Kurs na LDEK — reguły domeny

Czytaj przed każdą pracą przy kursnaldek.pl, pytaniach, podręczniku, hasłach albo Kursie na LDEW.

## Pliki

- **`gdzie-co-lezy.md`: mapa źródeł (kontrakt podręcznika, fabryka haseł, UFO, ryciny). Czytaj najpierw.**
- `wiedza-projektu/`: lustro dokumentów z projektu claude.ai "Kurs na LDEK" (karty agentów, prompty, narzędzia, raporty)
- `produkt-i-stan.md`: czym jest produkt, oferta, cennik, zespół, stan prac
- `architektura.md`: stack, repo, konwencje kodu, usługi, dostęp do narzędzi
- `fabryka-pytan.md`: generowanie pytań, styl CEM, konwencje SQL/Supabase (**obowiązkowe przed każdym batchem**)
- `zasady-tresci.md`: podręcznik, hasła, ryciny, co widzi student
- `ryciny-svg/`: standard schematów SVG + pakiet narzędzi (`SCHEMATY-SVG.md` czytaj przed rysowaniem)
- `kit-v2/`: jak powstały wykłady LDEW i ich schematy (builder kit_v2, INSTRUKCJA kursu z gramatyką schematów §8)
- `kurs-na-ldew.md`: gałąź LDEW i kursnaldew.pl
- `przedmioty/*.md`: ustalenia per przedmiot (biochemia, fizjologia, anatomia, farmakologia, kliniczne)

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
10. Przy poprawkach platformy: pracuj bezpośrednio na repo (branch + PR), nie przez patche ani prompty do Cursora. Merge dopiero po zielonych testach i po tym, jak Miłosz zobaczy zmianę (wyjątek: P3 ujednolicenia, gdzie ma zgodę na autonomiczny merge po zielonych testach).
11. Rozdział podręcznika = format ZENIT-MD v2 z `KursNaLDEK/docs/podrecznik/KONTRAKT-ZENIT-MD-v2.md`; kończy się `npm run podrecznik:check` bez błędów. Hasła = fabryka z `skills/hasla-fabryka/fabryka-hasel/ORKIESTRACJA.md` (ten mózg), nigdy z pamięci.
