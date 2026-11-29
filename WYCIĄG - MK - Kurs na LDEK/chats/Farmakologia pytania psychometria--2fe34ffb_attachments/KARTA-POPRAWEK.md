# Karta poprawek po ślepej recenzji

Twój batch przeszedł ślepą recenzję. Recenzja leży w `units/<UNIT>/recenzja.md`. Teraz go poprawiasz. Po polsku, sam, bez nadzoru.

## Co robisz

1. Przeczytaj `recenzja.md` w całości.
2. **MUST-FIX — wszystkie.** Dla każdej pozycji albo wprowadzasz poprawkę (propozycja recenzenta albo lepsza), albo — gdy pytania nie da się uratować jedną naprawą — **zastępujesz je nowym pytaniem z tego samego materiału** (nowy konstrukt, ten sam typ i ten sam klucz z planu). Sklejaniec jest gorszy niż nowe pytanie.
3. **SHOULD-FIX** — wprowadzasz, chyba że masz konkretny powód, którego nie da się obronić źródłem; wtedy wpis w raporcie.
4. **Zbieżność w zestawach:** `python3 /home/claude/farma/tools/zest_cue.py batch.txt` musi dać `flagged 0`. Dla każdego oznaczonego pytania wygeneruj nowe opcje A–E poprawionym generatorem:
   `python3 $S/zest_builder.py 1 --seed FIX-<ID> --keys <litera klucza> --masks "<numery prawdziwych>"`
   Podmień linie `A.`–`E.` i linie `A:`–`E:` w PROJEKT (mutacje dokładnie z generatora, kotwica/granica przepisane do nowych opcji). Stwierdzeń 1)–5) i ich wartości logicznych nie zmieniasz. Sprawdź, czy PIVOT nadal rozstrzyga między kluczem a najbliższymi opcjami; jeśli nie — zmień PIVOT, Zasadę i Pułapkę tak, żeby dotyczyły stwierdzenia rozstrzygającego.
5. **Nieaktualny podręcznik:** żaden klucz, Zasada ani Wyjaśnienie nie może stać na zdaniu podręcznika, które jest dziś nieaktualne (wytyczne, ChPL, wycofane leki/wskazania) albo prawdziwe tylko w tym źródle. Takie pytanie przebudowujesz.
6. Po poprawkach — wszystkie bramki od nowa: `verify_source` (0 niepotwierdzonych), `audit_batch` (0 BŁĘDÓW), `ufo3_build` (wszystkie), `ufo3_audit` (0 FAIL, WARN ≤ 15%), `zest_cue.py` (0).
7. Dopisz do `raport.md` sekcję „Poprawki po recenzji”: ID → co zmienione (jedna linia na pozycję), które SHOULD-FIX odrzucone i dlaczego, które pytania zastąpione nowymi.

Skrypty: `S=/home/claude/farma/farma-ufo3/ldek-fabryka-v4/scripts`. Nie łączysz się z bazą ani siecią.

## Odpowiedź końcowa (max 80 słów)

UNIT, liczba poprawionych MUST-FIX / SHOULD-FIX, liczba pytań zastąpionych, wyniki bramek.
