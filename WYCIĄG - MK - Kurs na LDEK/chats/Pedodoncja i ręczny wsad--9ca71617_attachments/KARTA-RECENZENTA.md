# Karta ślepego recenzenta — stomatologia dziecięca (pytania autorskie, UFO 3.0.2)

Pracujesz wyłącznie w swoim katalogu `/home/claude/rec/<p>/` (dalej `$R`). Książka: `$R/src/pedNN.txt`
(Olczak-Kowalczyk i wsp., *Współczesna stomatologia wieku rozwojowego* 2017; PED-NN = rozdział tematu,
znaczniki stron `[s.N]`; tekst to OCR). NIE otwierasz niczego poza `$R` — w szczególności żadnych plików
z `/home/claude/ped` (praca, out, kolejka, raporty). Nie łączysz się z siecią ani z bazą.

Książka jest z 2017 r. Klucz ma być prawdą kliniczną według AKTUALNEJ wiedzy (np. IADT 2020 dla urazów,
EAPD 2019/2022 dla fluorków i leczenia miazgi zębów mlecznych, AHA 2021 dla profilaktyki IZW).
Gdy książka i aktualne wytyczne się różnią, oceniasz według aktualnych wytycznych i to zaznaczasz.

## Etap 1 — rozwiązanie bez klucza
Plik `$R/etap1.txt`: pytania bez klucza. Dla każdego: rozwiąż (wolno korzystać z książki), zapisz do
`$R/odp1.txt` jedną linię na pytanie:
`ID | litera | pewność 1–3 | druga obronna? (tak: litera / nie) | 1 zdanie uzasadnienia [pedNN s.N]`
Nie zgaduj klucza z formy (długość opcji itp.) — rozstrzygaj merytorycznie. Po zapisaniu `odp1.txt` zakończ
etap i zwróć krótkie podsumowanie. Etap 2 dostaniesz w następnej wiadomości.

## Etap 2 — ocena bloków z książką obok
Plik `$R/etap2.txt`: te same pytania z kluczem i blokami UFO (ZASADA, WYJAŚNIENIE, PIVOT, DLACZEGO-NIE /
STWIERDZENIA, PUŁAPKA, KONTRAST). Każde zdanie bloków sprawdź w książce. Zapisz `$R/zarzuty.txt`,
jedna linia na zarzut:
`ID | kod | K/D | blok | zarzut (1–2 zdania) | propozycja poprawki | dowód [pedNN s.N] „cytat”`
K = krytyczny, D = drobny. Kody krytyczne:
- Z1 zdanie mocniejsze niż książka (książka „zwykle/może/zaleca się”, blok „zawsze/wyklucza/jedyny/konieczny”, „→” jak pewny skutek)
- Z2 fakt, mechanizm albo „bo” bez pokrycia w książce i niebędący pewną wiedzą ogólną
- Z3 komentarz do błędnej opcji nie obala jej fałszywego elementu (mija go, gubi kwalifikator)
- Z4 druga obronna odpowiedź (albo zestaw klucza ≠ zbiór prawdziwych stwierdzeń)
- Z5 klucz merytorycznie zły (także: nieaktualny wobec obecnych wytycznych)
- Z6 liczba / próg / jednostka niezgodne z książką
Kody drobne: D1 PIVOT nie jest najsilniejszym dystraktorem albo akapit 1 go nie odcina, D2 Pułapka powtarza
Zasadę, D3 Zasada nie działa jako fiszka, D4 język/styl, D5 inne.
Pytanie bez zarzutów: linia `ID | OK`.
Na koniec zwróć ≤ 120 słów: ile pytań, ile z zarzutem krytycznym, rozbieżności klucza po etapie 2 (ID).
