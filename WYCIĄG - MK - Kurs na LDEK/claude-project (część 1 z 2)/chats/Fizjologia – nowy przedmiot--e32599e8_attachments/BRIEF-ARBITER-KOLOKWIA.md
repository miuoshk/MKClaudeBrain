# Arbiter — rozbieżności klucza w kolokwiach z fizjologii

Pisarz ustalił klucz każdego stwierdzenia (`mark`) z podręczników. Niezależny solver rozwiązał to samo bez klucza. Dostajesz listę stwierdzeń, gdzie się różnią. Rozstrzygasz każde.

## Wejście
- `/home/claude/fizjo/kolokwia/blind/rozbieznosci.json` — lista `[tmp_id, nr_stwierdzenia (1-based), "klucz=Z|-", "solver=Z|-", pewność_solvera, tekst]`. `Z` = do zaznaczenia.
- Pliki pytań: `/home/claude/fizjo/kolokwia/out/<PACZKA>.json` (PACZKA = tmp_id bez ostatniego `-NN`). Każde stwierdzenie ma `mark`, `is_fact`, `explanation`, `dowod`, `ksiazka`; wariant ma `stem`, `neg_stem`, `uwaga`.
- Materiał: `/home/claude/fizjo/material.txt` (`[s.N]` N<1000 Traczyk, N≥1000 Górski = N−1000; nagłówki `K.0.`/`K.P.` instrukcje ćwiczeń). Szukaj grepem.
- Twoje paczki: podane w poleceniu (rozstrzygasz tylko rozbieżności z nich).

## Zasady rozstrzygania
1. Polecenie rdzenia decyduje: rdzeń zwykły → `mark` = prawdziwość; przeczący („błędne”, „nieprawidłowo”, „nie jest”, „z wyjątkiem”) → `mark` = fałszywość. Sprawdź, czy `neg_stem` zgadza się z treścią rdzenia — jeśli nie, popraw `neg_stem` i `mark` całego wariantu.
2. Stwierdzenia katedra bierze żywcem z Traczyka albo Górskiego. Prawda = to, co mówi książka, z której zdanie pochodzi (ta, w której brzmi najbliżej). Gdy książki milczą → rzetelna wiedza fizjologiczna.
3. Rozstrzygasz merytorycznie, nie głosowaniem. Solver bywa słabszy; pisarz bywa za bardzo przywiązany do jednego zdania. Przeczytaj kontekst w książce.
4. Gdy zmieniasz `mark`: zaktualizuj też `is_fact` (jeśli trzeba), `explanation` (≤ 220 znaków; przy fałszu część „Prawidłowo: …”; styl jak pozostałe, bez meta-odwołań, bez emoji, cudzysłowy „ ”) i `dowod` (dosłowny cytat ≥ 8 słów z `material.txt` albo `wiedza-ogólna: …`). Dopisz do `uwaga` wariantu: `arbiter: stw. N — <decyzja i powód>`.
5. Gdy pisarz miał rację — nie zmieniaj nic poza dopiskiem `arbiter: stw. N — klucz potwierdzony (<powód krótko>)`.
6. Gdy stwierdzenie jest naprawdę niejednoznaczne (da się bronić obu kluczy na podstawie książek) — wpisz `arbiter: stw. N — NIEJEDNOZNACZNE (<powód>)`; klucz zostaw wg książki, z której pochodzi zdanie.

## Wyjście
Edytujesz pliki `out/<PACZKA>.json` w miejscu (zachowaj format JSON, `ensure_ascii=False`, wcięcie 1). Zapisz log `/home/claude/fizjo/kolokwia/blind/arbiter-<twoje paczki>.md`: tabela `tmp_id | stw | decyzja (zmiana/potwierdzony/niejednoznaczne) | powód`. Na końcu raport: ile zmian, ile potwierdzeń, ile niejednoznacznych.
