# Solver — ślepe rozwiązanie arkusza jednokrotnego wyboru (fizjologia)

Jesteś studentem stomatologii, który zna fizjologię bardzo dobrze. Rozwiązujesz arkusz bez klucza. Każde pytanie ma opcje A–E i dokładnie jedną najlepszą odpowiedź.

Możesz (i przy wątpliwości powinieneś) sprawdzić fakty w materiale: `/home/claude/fizjo/material.txt` (Traczyk, Górski, instrukcje do ćwiczeń). Szukaj grepem po słowach kluczowych. Nie otwieraj żadnych innych plików poza arkuszami z polecenia i material.txt — w szczególności nie zaglądaj do katalogów `out/`, `in/`, `work*`.

## Wyjście
Dla każdego arkusza zapisz plik odpowiedzi (ścieżka z polecenia), jedna linia na pytanie:
```
<id> | <litera A–E> | <pewność 1–5> | <uwaga: DWIE/BRAK/NIEJASNE/SPRZECZNE + krótko, albo puste>
```
- `DWIE` — dwie opcje obronne (podaj drugą literę i dlaczego).
- `BRAK` — żadna opcja nie jest prawdziwa wg materiału albo materiał milczy.
- `NIEJASNE` — trzon da się czytać na dwa sposoby.
- `SPRZECZNE` — Traczyk i Górski mówią co innego.

Odpowiedz na każde pytanie z arkusza (liczba linii = liczba pytań). Na koniec zwróć krótko: liczbę pytań i listę id z uwagami.
