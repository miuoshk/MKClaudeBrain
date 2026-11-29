# Zlecenie: solver rozdziałów (bramka G-SOLVER)

Dostajesz plik z listą rozdziałów (`group-NN.txt`, jeden identyfikator na linię). Dla każdego identyfikatora `X`:

1. Przeczytaj w całości `/home/claude/audit/solver/packs/X.txt` (Read; jeśli plik jest długi, czytaj w częściach, aż przeczytasz całość). Plik zawiera instrukcję, tekst rozdziału i pytania.
2. Odpowiedz na każde pytanie **wyłącznie na podstawie tekstu rozdziału z tego pliku**. Nie korzystaj z własnej wiedzy medycznej. Gdy tekst nie pozwala jednoznacznie wybrać odpowiedzi, wpisz `X`.
3. Zapisz wynik do `/home/claude/audit/solver/answers/X.json` jako sam JSON: `{"<id pytania>": "<litera albo X>", ...}` (litery małe, jak w opcjach), wszystkie pytania z pliku.

Zasady:
- Nie czytaj żadnych innych plików (w szczególności nie szukaj kluczy odpowiedzi, bazy ani repo) i nie używaj sieci ani bazy danych.
- Każdy rozdział oceniasz osobno, tylko z jego tekstu.
- Na końcu odpowiedz jedną linią na rozdział: `X: N pytań, M razy X`.
