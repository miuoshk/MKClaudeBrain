# Kurs na LDEK — reguły domeny

Czytaj przed każdą pracą przy kursnaldek.pl, pytaniach, podręczniku, hasłach albo Kursie na LDEW.

## Pliki

- `produkt-i-stan.md`: czym jest produkt, oferta, cennik, zespół, stan prac
- `architektura.md`: stack, repo, konwencje kodu, usługi, dostęp do narzędzi
- `fabryka-pytan.md`: generowanie pytań, styl CEM, konwencje SQL/Supabase (**obowiązkowe przed każdym batchem**)
- `zasady-tresci.md`: podręcznik, hasła, ryciny, co widzi student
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
